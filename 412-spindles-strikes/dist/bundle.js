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

  // ../tmp/pf-build-phaser-shim-fN3hkw/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-fN3hkw/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/events.ts
  var TEN_HOUR_PETITION = {
    id: "ten_hour_petition",
    build: ({ workdayHours }) => ({
      id: "ten_hour_petition",
      category: "petition",
      tagText: "Worker Petition",
      title: "Petition for the 10-Hour Workday",
      body: `Over eighty weavers from the Millbrook boardinghouses have signed a crisp linen petition. "Thirteen hours beside clattering spindles leaves neither time for evening lectures nor rest," their spokeswoman declares. Currently the shift bell rings for ${workdayHours} hours.`,
      choices: [
        {
          id: "enact_10h",
          label: "Mediate & Enact the 10-Hour Workday",
          effectSummary: "Sets workday to 10h \xB7 Unrest -22% \xB7 Builds lasting labor peace",
          tone: "mediate"
        },
        {
          id: "compromise_11h",
          label: "Compromise at 11 Hours & Tea Stipend (-$25)",
          effectSummary: "Sets workday to 11h \xB7 -$25 funds \xB7 Unrest -11%",
          tone: "neutral"
        },
        {
          id: "reject_fine",
          label: "Dismiss Petition & Post Production Fines",
          effectSummary: "Keeps current hours \xB7 +$20 fines \xB7 Unrest +16% \xB7 Risks rent strike",
          tone: "crackdown"
        }
      ]
    })
  };
  var TURNOUT_WALKOUT = {
    id: "turnout_walkout",
    build: ({ workdayHours }) => ({
      id: "turnout_walkout",
      category: "turnout",
      tagText: "Mill Turn-Out!",
      title: "Weavers Stage a Courtyard Turn-Out",
      body: `Exhausted by high loom speeds and ${workdayHours}-hour shifts, dozens of mill workers have stepped away from their bobbins and marched into the cobblestone courtyard singing labor hymns. Cloth output has halted until you respond.`,
      choices: [
        {
          id: "mediate_turnout",
          label: "Mediate: Raise Wages & Shorten Shift by 1 Hour",
          effectSummary: "Ends walkout immediately \xB7 Lowers hours & improves wages \xB7 Unrest -24%",
          tone: "mediate"
        },
        {
          id: "bonus_turnout",
          label: "Offer One-Time Relief Bonus (-$45)",
          effectSummary: "Ends walkout \xB7 -$45 treasury \xB7 Unrest -14%",
          tone: "neutral"
        },
        {
          id: "crackdown_turnout",
          label: "Crack Down: Fine Strike Leaders & Enforce Quotas",
          effectSummary: "+$25 fines \xB7 Forces looms back on \xB7 Unrest +18% \xB7 Triggers Rent Strike!",
          tone: "crackdown"
        }
      ]
    })
  };
  var RENT_STRIKE_SITIN = {
    id: "rent_strike_sitin",
    build: () => ({
      id: "rent_strike_sitin",
      category: "turnout",
      tagText: "Escalation \xB7 Sit-In",
      title: "Boardinghouse Rent Strike & Sit-In",
      body: `Word of your fines against strike leaders has swept through the rowhouses. Boarders have locked the dining hall doors, refusing boardinghouse rent and organizing a sit-in across the lane.`,
      choices: [
        {
          id: "waive_fines",
          label: "Repeal Fines & Upgrade Boardinghouse Fare (-$40)",
          effectSummary: "Ends sit-in \xB7 Upgrades housing \xB7 -$40 funds \xB7 Unrest -25%",
          tone: "mediate"
        },
        {
          id: "hold_firm",
          label: "Withhold Pantry Supplies & Hold Firm",
          effectSummary: "Sit-in continues 2 days (-35% output) \xB7 Unrest +14%",
          tone: "crackdown"
        }
      ]
    })
  };
  var LEGISLATIVE_INQUIRY = {
    id: "legislative_inquiry",
    build: ({ workdayHours, loomWear, housingTier }) => {
      const humane = workdayHours <= 11 && housingTier >= 1 && loomWear < 55;
      return {
        id: "legislative_inquiry",
        category: "inquiry",
        tagText: "State Inquiry",
        title: "Legislative Factory-Hour Inquiry Arrives",
        body: humane ? `A Massachusetts state committee has arrived to inspect Millbrook's ledgers, loom floor, and boardinghouses. Finding humane ${workdayHours}-hour shifts and well-kept quarters, the commissioners nod in approval.` : `State legislators have arrived in Millbrook following worker petitions! They scrutinize your ${workdayHours}-hour workday, ${Math.round(loomWear)}% loom wear, and boardinghouse conditions with grave concern.`,
        choices: humane ? [
          {
            id: "accept_commendation",
            label: "Accept State Commendation & Civic Grant (+$55)",
            effectSummary: "+$55 treasury \xB7 Unrest -12% \xB7 Boosts town standing",
            tone: "mediate"
          }
        ] : [
          {
            id: "reform_pledge",
            label: "Pledge Reform: Cut Workday to 11h & Repair Looms (-$30)",
            effectSummary: "Sets hours <= 11h \xB7 -$30 funds \xB7 Loom wear -25% \xB7 Unrest -14%",
            tone: "mediate"
          },
          {
            id: "pay_penalty",
            label: "Pay State Labor Penalty (-$60) & Keep Operations",
            effectSummary: "-$60 treasury \xB7 Unrest +6%",
            tone: "crackdown"
          }
        ]
      };
    }
  };
  var RIVER_DROUGHT = {
    id: "river_drought",
    build: () => ({
      id: "river_drought",
      category: "event",
      tagText: "River Event",
      title: "Autumn River Drought Lowers the Canal",
      body: `Three dry weeks upstream have dropped the river level along the millrace. The oak waterwheel turns sluggishly, capping water power for the next 3 days.`,
      choices: [
        {
          id: "adapt_drought",
          label: "Ease Loom Pace & Let Workers Rest",
          effectSummary: "Water flow capped for 3 days \xB7 Unrest -6% \xB7 Less loom wear",
          tone: "mediate"
        },
        {
          id: "dredge_canal",
          label: "Hire Canal Dredgers (-$35) to Clear Sluice",
          effectSummary: "-$35 funds \xB7 Shortens drought to 1 day",
          tone: "neutral"
        }
      ]
    })
  };
  var COTTON_MARKET_BOOM = {
    id: "market_boom",
    build: () => ({
      id: "market_boom",
      category: "event",
      tagText: "Boston Market",
      title: "Boston Textile Merchants Raise Cloth Prices",
      body: `Coastal schooners bound for Boston and Providence are paying a premium for fine woven cotton! Cloth sells for +30% per bolt for the next 3 days.`,
      choices: [
        {
          id: "share_boom",
          label: "Share a Small Bonus with Weavers (-$20)",
          effectSummary: "+30% cloth price (3d) \xB7 -$20 funds \xB7 Unrest -10%",
          tone: "mediate"
        },
        {
          id: "pocket_boom",
          label: "Keep Full Profits for the Mill Ledger",
          effectSummary: "+30% cloth price (3d) \xB7 Unrest +4%",
          tone: "neutral"
        }
      ]
    })
  };
  var COTTON_MARKET_SLUMP = {
    id: "market_slump",
    build: () => ({
      id: "market_slump",
      category: "event",
      tagText: "Boston Market",
      title: "Imported Calico Triggers a Market Slump",
      body: `A glut of imported cloth at the Boston wharves has pushed wholesale prices down by 25% for the next 3 days. Mill owners across the valley are tempted to cut wages.`,
      choices: [
        {
          id: "absorb_slump",
          label: "Absorb the Slump & Protect Worker Wages",
          effectSummary: "-25% cloth price (3d) \xB7 Unrest -6%",
          tone: "mediate"
        },
        {
          id: "cut_wages_slump",
          label: "Trim Wages One Tier to Guard Margins",
          effectSummary: "-25% cloth price (3d) \xB7 Lowers wage tier \xB7 Unrest +12%",
          tone: "crackdown"
        }
      ]
    })
  };
  var EARLY_FROST = {
    id: "early_frost",
    build: () => ({
      id: "early_frost",
      category: "event",
      tagText: "Weather Event",
      title: "Early October Frost Chills the Rowhouses",
      body: `A sharp New England frost has swept down the valley overnight. The boardinghouse stoves require extra cordwood and warm stew to keep the mill workers healthy.`,
      choices: [
        {
          id: "extra_wood",
          label: "Stock Extra Cordwood & Warm Broth (-$28)",
          effectSummary: "-$28 funds \xB7 Unrest -8% \xB7 Prevents frost unrest",
          tone: "mediate"
        },
        {
          id: "ration_coal",
          label: "Ration Hearth Wood for 3 Days",
          effectSummary: "Saves funds \xB7 Frost chills boardinghouses (+3.5 unrest/day for 3d)",
          tone: "crackdown"
        }
      ]
    })
  };

  // src/sim/simulation.ts
  var MAX_DAYS = 21;
  var QUOTA_BOLTS = 150;
  var BASE_CLOTH_PRICE = 8.5;
  var SECONDS_PER_DAY = 8.5;
  var SHIFT_START_HOUR = 5;
  var BASE_BOLTS_PER_DAY = 9;
  var MILL_OVERHEAD_PER_DAY = 8;
  var FLOW_MULT = [0.62, 0.95, 1.28, 1.58];
  var FLOW_WEAR = [2.2, 5.2, 9.8, 15.8];
  var FLOW_UNREST = [-2, 0.5, 4.2, 8.5];
  var HOURS_UNREST = {
    10: -5.5,
    11: -2,
    12: 2,
    13: 6
  };
  var WAGE_COST = [18, 27, 36];
  var WAGE_UNREST = [6.5, -1.5, -6];
  var HOUSING_COST = [8, 18, 30];
  var HOUSING_UNREST = [5.5, -1.5, -5.5];
  var MillSimulation = class extends eventemitter3_default {
    screen = "title";
    day = 1;
    hour = SHIFT_START_HOUR;
    paused = false;
    speedMultiplier = 1;
    funds = 260;
    clothBolts = 0;
    unrest = 22;
    loomWear = 8;
    waterFlow = 1;
    workdayHours = 13;
    wageTier = 1;
    housingTier = 1;
    strikeActive = false;
    strikeDaysLeft = 0;
    rentStrikeActive = false;
    rentStrikeDaysLeft = 0;
    droughtDaysLeft = 0;
    frostDaysLeft = 0;
    marketDaysLeft = 0;
    marketPriceMult = 1;
    activeModal = null;
    endSummary = null;
    petitionsMediated = 0;
    crackdownsUsed = 0;
    tenHourPetitionShown = false;
    inquiryShown = false;
    lastTurnoutDay = -3;
    lastRandomEventDay = 1;
    totalHoursLogged = 0;
    daysLogged = 0;
    partialBolts = 0;
    prevInShift = true;
    eventRngSeed = 1836;
    emitAccum = 0;
    reset(startPlaying = false) {
      this.screen = startPlaying ? "playing" : "title";
      this.day = 1;
      this.hour = SHIFT_START_HOUR;
      this.paused = false;
      this.speedMultiplier = 1;
      this.funds = 260;
      this.clothBolts = 0;
      this.unrest = 22;
      this.loomWear = 8;
      this.waterFlow = 1;
      this.workdayHours = 13;
      this.wageTier = 1;
      this.housingTier = 1;
      this.strikeActive = false;
      this.strikeDaysLeft = 0;
      this.rentStrikeActive = false;
      this.rentStrikeDaysLeft = 0;
      this.droughtDaysLeft = 0;
      this.frostDaysLeft = 0;
      this.marketDaysLeft = 0;
      this.marketPriceMult = 1;
      this.activeModal = null;
      this.endSummary = null;
      this.petitionsMediated = 0;
      this.crackdownsUsed = 0;
      this.tenHourPetitionShown = false;
      this.inquiryShown = false;
      this.lastTurnoutDay = -3;
      this.lastRandomEventDay = 1;
      this.totalHoursLogged = 0;
      this.daysLogged = 0;
      this.partialBolts = 0;
      this.prevInShift = true;
      this.eventRngSeed = 1836;
      this.emitAccum = 0;
      this.emit("state-change", this.getSnapshot());
    }
    startGame() {
      if (this.screen === "playing") return;
      this.reset(true);
      this.emit("sfx", "bell");
      this.emit("toast", "Autumn Term begins! Weave 150 bolts in 21 days while keeping labor peace.");
    }
    setWaterFlow(level) {
      if (this.waterFlow === level) return;
      this.waterFlow = level;
      this.emit("sfx", "click");
      this.emit("state-change", this.getSnapshot());
    }
    setWorkdayHours(hours) {
      if (this.workdayHours === hours) return;
      this.workdayHours = hours;
      this.emit("sfx", "click");
      if (hours === 10) {
        this.emit("toast", "10-Hour Workday enacted \u2014 workers cheer the shorter shift!");
      }
      this.emit("state-change", this.getSnapshot());
    }
    setWageTier(tier) {
      if (this.wageTier === tier) return;
      this.wageTier = tier;
      this.emit("sfx", "click");
      this.emit("state-change", this.getSnapshot());
    }
    setHousingTier(tier) {
      if (this.housingTier === tier) return;
      this.housingTier = tier;
      this.emit("sfx", "click");
      this.emit("state-change", this.getSnapshot());
    }
    togglePause() {
      if (this.screen !== "playing" || this.activeModal) return;
      this.paused = !this.paused;
      this.emit("sfx", "click");
      this.emit("state-change", this.getSnapshot());
    }
    toggleSpeed() {
      if (this.screen !== "playing") return;
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("sfx", "click");
      this.emit("state-change", this.getSnapshot());
    }
    repairLooms() {
      if (this.screen !== "playing" || this.activeModal) return false;
      if (this.loomWear <= 5 || this.funds < 25) return false;
      this.funds -= 25;
      this.loomWear = Math.max(0, this.loomWear - 35);
      this.emit("sfx", "repair");
      this.emit("toast", "Millwrights oiled the spindles and tightened drive belts (-35% wear).");
      this.emit("state-change", this.getSnapshot());
      return true;
    }
    getEffectiveWaterFlow() {
      return this.droughtDaysLeft > 0 ? Math.min(this.waterFlow, 1) : this.waterFlow;
    }
    isInShift() {
      const endHour = SHIFT_START_HOUR + this.workdayHours;
      return this.hour >= SHIFT_START_HOUR && this.hour < endHour;
    }
    getDailyBoltsEstimate() {
      const effFlow = this.getEffectiveWaterFlow();
      const wearPenalty = this.loomWear >= 75 ? 0.65 : this.loomWear >= 50 ? 0.84 : 1;
      const strikeMult = this.strikeActive ? 0 : this.rentStrikeActive ? 0.65 : 1;
      const hoursMult = this.workdayHours / 11.5;
      return BASE_BOLTS_PER_DAY * FLOW_MULT[effFlow] * hoursMult * wearPenalty * strikeMult;
    }
    getDailyNetEstimate() {
      const bolts = this.getDailyBoltsEstimate();
      const revenue = bolts * BASE_CLOTH_PRICE * this.marketPriceMult;
      const expenses = WAGE_COST[this.wageTier] + HOUSING_COST[this.housingTier] + MILL_OVERHEAD_PER_DAY;
      return revenue - expenses;
    }
    step(dtSeconds) {
      if (this.screen !== "playing" || this.paused || this.activeModal) return;
      const clampedDt = Math.min(dtSeconds, 0.1) * this.speedMultiplier;
      const dayFraction = clampedDt / SECONDS_PER_DAY;
      const hoursDelta = dayFraction * 24;
      this.hour += hoursDelta;
      const nowInShift = this.isInShift();
      if (nowInShift && !this.prevInShift) {
        this.emit("shift-bell", "start");
        this.emit("sfx", "bell");
      } else if (!nowInShift && this.prevInShift) {
        this.emit("shift-bell", "end");
      }
      this.prevInShift = nowInShift;
      if (nowInShift && !this.strikeActive) {
        const boltsPerShiftHour = this.getDailyBoltsEstimate() / this.workdayHours;
        const produced = boltsPerShiftHour * hoursDelta;
        this.partialBolts += produced;
        if (this.partialBolts >= 1) {
          const whole = Math.floor(this.partialBolts);
          this.partialBolts -= whole;
          this.clothBolts += whole;
          const sale = whole * BASE_CLOTH_PRICE * this.marketPriceMult;
          this.funds += sale;
          this.emit("bolt-woven", whole);
        }
      }
      const effFlow = this.getEffectiveWaterFlow();
      if (nowInShift && !this.strikeActive) {
        this.loomWear = Math.min(100, this.loomWear + FLOW_WEAR[effFlow] * (hoursDelta / this.workdayHours));
      }
      const dailyUnrestDelta = FLOW_UNREST[effFlow] + HOURS_UNREST[this.workdayHours] + WAGE_UNREST[this.wageTier] + HOUSING_UNREST[this.housingTier] + (this.loomWear >= 70 ? 2.5 : 0) + (this.frostDaysLeft > 0 ? 3.5 : 0);
      this.unrest = Math.max(0, Math.min(100, this.unrest + dailyUnrestDelta * dayFraction));
      if (this.hour >= 24) {
        this.hour -= 24;
        this.onEndOfDay();
      }
      this.emitAccum += clampedDt;
      if (this.emitAccum >= 0.12) {
        this.emitAccum = 0;
        this.emit("state-change", this.getSnapshot());
      }
    }
    onEndOfDay() {
      const dailyCost = WAGE_COST[this.wageTier] + HOUSING_COST[this.housingTier] + MILL_OVERHEAD_PER_DAY;
      this.funds -= dailyCost;
      this.totalHoursLogged += this.workdayHours;
      this.daysLogged += 1;
      if (this.strikeDaysLeft > 0) {
        this.strikeDaysLeft -= 1;
        if (this.strikeDaysLeft === 0) {
          this.strikeActive = false;
          this.emit("toast", "Workers have returned to the mill floor.");
        }
      }
      if (this.rentStrikeDaysLeft > 0) {
        this.rentStrikeDaysLeft -= 1;
        if (this.rentStrikeDaysLeft === 0) {
          this.rentStrikeActive = false;
          this.emit("toast", "The boardinghouse sit-in has dispersed.");
        }
      }
      if (this.droughtDaysLeft > 0) {
        this.droughtDaysLeft -= 1;
        if (this.droughtDaysLeft === 0) {
          this.emit("toast", "Autumn rains restored the canal water flow!");
        }
      }
      if (this.frostDaysLeft > 0) {
        this.frostDaysLeft -= 1;
      }
      if (this.marketDaysLeft > 0) {
        this.marketDaysLeft -= 1;
        if (this.marketDaysLeft === 0) {
          this.marketPriceMult = 1;
          this.emit("toast", "Boston cloth prices returned to normal.");
        }
      }
      if (this.funds < -120) {
        this.finishGame(
          false,
          "Mill Insolvency",
          "Heavy debts forced the Millbrook Textile Company to close its sluice gates before the end of the season."
        );
        return;
      }
      if (this.unrest >= 98) {
        this.finishGame(
          false,
          "Town-Wide General Turn-Out",
          "Unchecked fatigue and harsh mill policies sparked a town-wide general strike. The spindles stand silent across Millbrook."
        );
        return;
      }
      if (this.day >= MAX_DAYS) {
        if (this.clothBolts >= QUOTA_BOLTS && this.funds >= 0) {
          const avgHours = this.daysLogged > 0 ? this.totalHoursLogged / this.daysLogged : this.workdayHours;
          if (this.workdayHours === 10 && this.unrest <= 35 && this.crackdownsUsed === 0) {
            this.finishGame(
              true,
              "Model Mill Town of New England",
              `You met the ${QUOTA_BOLTS}-bolt quota, kept the ledger solvent, and enacted the historic 10-hour workday through peaceful mediation.`
            );
          } else if (this.unrest <= 60) {
            this.finishGame(
              true,
              "Balanced Town Mediator",
              `Millbrook completed its autumn term with ${this.clothBolts} bolts woven and $${Math.round(this.funds)} in treasury while keeping labor tensions manageable (avg ${avgHours.toFixed(1)}h shift).`
            );
          } else {
            this.finishGame(
              true,
              "Profit Over Peace",
              `You met the ${QUOTA_BOLTS}-bolt quota, yet bitter unrest and crackdowns have left Millbrook's boardinghouses restless for spring.`
            );
          }
        } else {
          this.finishGame(
            false,
            "Autumn Quota Missed",
            `By Day 21, Millbrook wove ${this.clothBolts} of the ${QUOTA_BOLTS} required cloth bolts (Treasury: $${Math.round(this.funds)}). Boston merchants cancelled next season's contract.`
          );
        }
        return;
      }
      this.day += 1;
      this.emit("sfx", "coin");
      this.checkTriggers();
      this.emit("state-change", this.getSnapshot());
    }
    nextRand() {
      this.eventRngSeed = this.eventRngSeed * 1664525 + 1013904223 >>> 0;
      return this.eventRngSeed / 4294967296;
    }
    checkTriggers() {
      const ctx = {
        workdayHours: this.workdayHours,
        unrest: this.unrest,
        loomWear: this.loomWear,
        housingTier: this.housingTier,
        wageTier: this.wageTier,
        funds: this.funds
      };
      if (this.unrest >= 68 && !this.strikeActive && this.day - this.lastTurnoutDay >= 4) {
        this.lastTurnoutDay = this.day;
        this.strikeActive = true;
        this.strikeDaysLeft = 2;
        this.openModal(TURNOUT_WALKOUT.build(ctx), "strike");
        return;
      }
      if (this.day === 5 && !this.tenHourPetitionShown && this.workdayHours > 10) {
        this.tenHourPetitionShown = true;
        this.openModal(TEN_HOUR_PETITION.build(ctx), "event");
        return;
      }
      if (this.day === 13 && !this.inquiryShown) {
        this.inquiryShown = true;
        this.openModal(LEGISLATIVE_INQUIRY.build(ctx), "event");
        return;
      }
      if (this.day - this.lastRandomEventDay >= 3 && (this.day === 3 || this.day === 8 || this.day === 11 || this.day === 16 || this.day === 18)) {
        this.lastRandomEventDay = this.day;
        const roll = this.nextRand();
        if (this.day === 8 || roll < 0.3 && this.droughtDaysLeft === 0) {
          this.openModal(RIVER_DROUGHT.build(ctx), "event");
        } else if (roll < 0.55) {
          this.openModal(COTTON_MARKET_BOOM.build(ctx), "event");
        } else if (roll < 0.78) {
          this.openModal(COTTON_MARKET_SLUMP.build(ctx), "event");
        } else {
          this.openModal(EARLY_FROST.build(ctx), "event");
        }
      }
    }
    openModal(modal, sfxKey) {
      this.activeModal = modal;
      this.emit("sfx", sfxKey);
      this.emit("modal-open", modal);
      this.emit("state-change", this.getSnapshot());
    }
    resolveModal(choiceId) {
      if (!this.activeModal) return;
      const modalId = this.activeModal.id;
      this.activeModal = null;
      let triggerRentStrike = false;
      if (modalId === "ten_hour_petition") {
        if (choiceId === "enact_10h") {
          this.workdayHours = 10;
          this.unrest = Math.max(0, this.unrest - 22);
          this.petitionsMediated += 1;
          this.emit("toast", "10-Hour Workday signed into the Millbrook charter!");
        } else if (choiceId === "compromise_11h") {
          this.workdayHours = Math.min(this.workdayHours, 11);
          this.funds -= 25;
          this.unrest = Math.max(0, this.unrest - 11);
          this.petitionsMediated += 1;
          this.emit("toast", "Workday reduced to 11 hours with an afternoon tea stipend.");
        } else {
          this.funds += 20;
          this.unrest = Math.min(100, this.unrest + 16);
          this.crackdownsUsed += 1;
          this.emit("toast", "Petition rejected \u2014 resentment brews in the boardinghouses.");
          if (this.unrest >= 55) triggerRentStrike = true;
        }
      } else if (modalId === "turnout_walkout") {
        if (choiceId === "mediate_turnout") {
          this.strikeActive = false;
          this.strikeDaysLeft = 0;
          this.workdayHours = Math.max(10, this.workdayHours - 1);
          this.wageTier = Math.min(2, this.wageTier + 1);
          this.unrest = Math.max(0, this.unrest - 24);
          this.petitionsMediated += 1;
          this.emit("toast", "Turn-out peacefully resolved! Workers return to the looms.");
        } else if (choiceId === "bonus_turnout") {
          this.strikeActive = false;
          this.strikeDaysLeft = 0;
          this.funds -= 45;
          this.unrest = Math.max(0, this.unrest - 14);
          this.petitionsMediated += 1;
          this.emit("toast", "Relief bonus paid; the weavers resume their shifts.");
        } else {
          this.strikeActive = false;
          this.strikeDaysLeft = 0;
          this.funds += 25;
          this.unrest = Math.min(100, this.unrest + 18);
          this.crackdownsUsed += 1;
          triggerRentStrike = true;
        }
      } else if (modalId === "rent_strike_sitin") {
        if (choiceId === "waive_fines") {
          this.rentStrikeActive = false;
          this.rentStrikeDaysLeft = 0;
          this.funds -= 40;
          this.housingTier = Math.min(2, this.housingTier + 1);
          this.unrest = Math.max(0, this.unrest - 25);
          this.petitionsMediated += 1;
          this.emit("toast", "Fines repealed & boardinghouse fare upgraded. Sit-in ended!");
        } else {
          this.rentStrikeActive = true;
          this.rentStrikeDaysLeft = 2;
          this.unrest = Math.min(100, this.unrest + 14);
          this.crackdownsUsed += 1;
          this.emit("toast", "Boardinghouse sit-in continues (-35% mill output for 2 days).");
        }
      } else if (modalId === "legislative_inquiry") {
        if (choiceId === "accept_commendation") {
          this.funds += 55;
          this.unrest = Math.max(0, this.unrest - 12);
          this.petitionsMediated += 1;
          this.emit("toast", "State commendation awarded (+$55 civic grant)!");
        } else if (choiceId === "reform_pledge") {
          this.workdayHours = Math.min(this.workdayHours, 11);
          this.funds -= 30;
          this.loomWear = Math.max(0, this.loomWear - 25);
          this.unrest = Math.max(0, this.unrest - 14);
          this.petitionsMediated += 1;
          this.emit("toast", "Reform pledge filed with the state legislature.");
        } else {
          this.funds -= 60;
          this.unrest = Math.min(100, this.unrest + 6);
          this.crackdownsUsed += 1;
          this.emit("toast", "Paid $60 state labor penalty.");
        }
      } else if (modalId === "river_drought") {
        if (choiceId === "adapt_drought") {
          this.droughtDaysLeft = 3;
          this.unrest = Math.max(0, this.unrest - 6);
          this.emit("toast", "River drought caps waterwheel speed for 3 days.");
        } else {
          this.funds -= 35;
          this.droughtDaysLeft = 1;
          this.emit("toast", "Canal dredgers cleared the sluice \u2014 drought limited to 1 day.");
        }
      } else if (modalId === "market_boom") {
        this.marketDaysLeft = 3;
        this.marketPriceMult = 1.3;
        if (choiceId === "share_boom") {
          this.funds -= 20;
          this.unrest = Math.max(0, this.unrest - 10);
          this.emit("toast", "Boston boom (+30% cloth price) \u2014 weavers appreciate the bonus!");
        } else {
          this.unrest = Math.min(100, this.unrest + 4);
          this.emit("toast", "Boston boom active (+30% cloth price for 3 days).");
        }
      } else if (modalId === "market_slump") {
        this.marketDaysLeft = 3;
        this.marketPriceMult = 0.75;
        if (choiceId === "absorb_slump") {
          this.unrest = Math.max(0, this.unrest - 6);
          this.emit("toast", "Wages protected through the Boston market slump.");
        } else {
          this.wageTier = Math.max(0, this.wageTier - 1);
          this.unrest = Math.min(100, this.unrest + 12);
          this.crackdownsUsed += 1;
          this.emit("toast", "Wages trimmed during the slump \u2014 unrest rises.");
        }
      } else if (modalId === "early_frost") {
        if (choiceId === "extra_wood") {
          this.funds -= 28;
          this.unrest = Math.max(0, this.unrest - 8);
          this.emit("toast", "Warm hearths and hot stew keep spirits bright!");
        } else {
          this.frostDaysLeft = 3;
          this.emit("toast", "Rationed wood leaves boardinghouses chilly for 3 days.");
        }
      }
      this.emit("sfx", "click");
      if (triggerRentStrike) {
        this.rentStrikeActive = true;
        this.rentStrikeDaysLeft = 2;
        this.openModal(
          RENT_STRIKE_SITIN.build({
            workdayHours: this.workdayHours,
            unrest: this.unrest,
            loomWear: this.loomWear,
            housingTier: this.housingTier,
            wageTier: this.wageTier,
            funds: this.funds
          }),
          "strike"
        );
        return;
      }
      this.emit("state-change", this.getSnapshot());
    }
    finishGame(victory, verdictTitle, verdictBody) {
      this.screen = "gameover";
      this.activeModal = null;
      const avgHours = this.daysLogged > 0 ? this.totalHoursLogged / this.daysLogged : this.workdayHours;
      this.endSummary = {
        victory,
        verdictTitle,
        verdictBody,
        daysCompleted: this.day,
        clothBolts: this.clothBolts,
        quotaBolts: QUOTA_BOLTS,
        funds: Math.round(this.funds),
        unrest: Math.round(this.unrest),
        avgWorkdayHours: Number(avgHours.toFixed(1)),
        petitionsMediated: this.petitionsMediated,
        crackdownsUsed: this.crackdownsUsed,
        tenHourEnacted: this.workdayHours === 10
      };
      this.emit("sfx", victory ? "bell" : "strike");
      this.emit("game-end", this.endSummary);
      this.emit("state-change", this.getSnapshot());
    }
    getSnapshot() {
      const score = Math.max(
        0,
        Math.round(this.clothBolts * 10 + Math.max(0, this.funds) + (100 - this.unrest) * 2)
      );
      return {
        screen: this.screen,
        day: this.day,
        maxDays: MAX_DAYS,
        hour: this.hour,
        inShift: this.isInShift(),
        paused: this.paused,
        speedMultiplier: this.speedMultiplier,
        funds: Math.round(this.funds),
        clothBolts: this.clothBolts,
        quotaBolts: QUOTA_BOLTS,
        clothPrice: Number((BASE_CLOTH_PRICE * this.marketPriceMult).toFixed(2)),
        dailyNetEstimate: Math.round(this.getDailyNetEstimate()),
        dailyBoltsEstimate: Number(this.getDailyBoltsEstimate().toFixed(1)),
        unrest: Math.round(this.unrest),
        loomWear: Math.round(this.loomWear),
        waterFlow: this.waterFlow,
        effectiveWaterFlow: this.getEffectiveWaterFlow(),
        workdayHours: this.workdayHours,
        wageTier: this.wageTier,
        housingTier: this.housingTier,
        strikeActive: this.strikeActive,
        strikeDaysLeft: this.strikeDaysLeft,
        rentStrikeActive: this.rentStrikeActive,
        rentStrikeDaysLeft: this.rentStrikeDaysLeft,
        droughtDaysLeft: this.droughtDaysLeft,
        frostDaysLeft: this.frostDaysLeft,
        marketDaysLeft: this.marketDaysLeft,
        marketPriceMult: this.marketPriceMult,
        activeModal: this.activeModal,
        endSummary: this.endSummary,
        score
      };
    }
  };

  // src/scenes/MillTownScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var WORLD_W = 2048;
  var WORLD_H = 1024;
  var MillTownScene = class extends import_phaser.default.Scene {
    sim;
    onHighlightCard;
    waterwheel;
    looms = [];
    loomBaseY = [];
    boardinghouses = [];
    workers = [];
    ripples = [];
    smokePuffs = [];
    protestBanner;
    protestBannerText;
    duskOverlay;
    floatingTexts = [];
    simTime = 0;
    smokeTimer = 0;
    loomSfxTimer = 0;
    resizeHandler;
    constructor() {
      super("MillTownScene");
    }
    bindSimulation(sim, onHighlightCard) {
      this.sim = sim;
      this.onHighlightCard = onHighlightCard;
    }
    preload() {
      this.load.image("bg_town", "assets/backgrounds/mill_town_bg.png");
      this.load.image("mill_building", "assets/sprites/mill_building.png");
      this.load.image("waterwheel", "assets/sprites/waterwheel.png");
      this.load.image("loom", "assets/sprites/loom.png");
      this.load.image("boardinghouse", "assets/sprites/boardinghouse.png");
      this.load.image("worker", "assets/sprites/worker.png");
      this.load.image("worker_protest", "assets/sprites/worker_protest.png");
    }
    create() {
      this.looms = [];
      this.loomBaseY = [];
      this.boardinghouses = [];
      this.workers = [];
      this.ripples = [];
      this.smokePuffs = [];
      this.floatingTexts = [];
      this.simTime = 0;
      this.smokeTimer = 0;
      this.loomSfxTimer = 0;
      const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, "bg_town").setOrigin(0.5);
      bg.setDisplaySize(WORLD_W, WORLD_H);
      bg.setDepth(0);
      for (let i = 0; i < 28; i++) {
        const lane = i < 18 ? "river" : "canal";
        const w = lane === "river" ? import_phaser.default.Math.Between(16, 36) : import_phaser.default.Math.Between(10, 20);
        const h = lane === "river" ? 5 : 4;
        const gfx = this.add.ellipse(0, 0, w, h, 14676471, lane === "river" ? 0.36 : 0.48);
        gfx.setRotation(-1.12);
        gfx.setDepth(2);
        this.ripples.push({
          gfx,
          t: Math.random(),
          speed: 0.08 + Math.random() * 0.06,
          lane
        });
      }
      this.waterwheel = this.add.image(555, 558, "waterwheel").setOrigin(0.5).setScale(0.72).setDepth(12).setInteractive({ useHandCursor: true });
      this.waterwheel.on("pointerdown", () => {
        this.pulseSprite(this.waterwheel);
        this.onHighlightCard?.("card-flow");
      });
      const mill = this.add.image(880, 485, "mill_building").setOrigin(0.5).setScale(0.95).setDepth(10).setInteractive({ useHandCursor: true });
      mill.on("pointerdown", () => {
        this.pulseSprite(mill);
        this.onHighlightCard?.("card-hours");
      });
      const loomPositions = [
        [795, 455],
        [885, 435],
        [975, 415],
        [815, 555],
        [905, 535],
        [995, 515]
      ];
      for (const [lx, ly] of loomPositions) {
        const loom = this.add.image(lx, ly, "loom").setOrigin(0.5, 0.7).setScale(0.32).setDepth(14 + Math.round(ly / 50)).setInteractive({ useHandCursor: true });
        loom.on("pointerdown", () => {
          this.pulseSprite(loom);
          this.onHighlightCard?.("card-flow");
        });
        this.looms.push(loom);
        this.loomBaseY.push(ly);
      }
      const housePositions = [
        [1650, 275],
        [1655, 520],
        [1655, 765]
      ];
      for (const [hx, hy] of housePositions) {
        const house = this.add.image(hx, hy, "boardinghouse").setOrigin(0.5, 0.65).setScale(0.72).setDepth(15 + Math.round(hy / 60)).setInteractive({ useHandCursor: true });
        house.on("pointerdown", () => {
          this.pulseSprite(house);
          this.onHighlightCard?.("card-housing");
        });
        this.boardinghouses.push(house);
      }
      const protestSpots = [
        [1155, 450],
        [1215, 495],
        [1175, 550],
        [1245, 540],
        [1130, 600],
        [1200, 625],
        [1265, 600],
        [1310, 520],
        [1285, 455],
        [1225, 420]
      ];
      const workSpots = [
        [815, 480],
        [905, 460],
        [995, 440],
        [835, 580],
        [925, 560],
        [1015, 540],
        [1070, 515],
        [1110, 575],
        [760, 525],
        [1045, 470]
      ];
      for (let i = 0; i < 10; i++) {
        const house = housePositions[i % housePositions.length];
        const homeX = house[0] - 115 + i % 3 * 26;
        const homeY = house[1] + 55 + i * 17 % 36;
        const baseScale = 0.34;
        const sprite = this.add.image(homeX, homeY, "worker").setOrigin(0.5, 0.92).setScale(baseScale).setDepth(30);
        this.workers.push({
          sprite,
          homeX,
          homeY,
          workX: workSpots[i][0],
          workY: workSpots[i][1],
          protestX: protestSpots[i][0],
          protestY: protestSpots[i][1],
          phase: i * 0.7,
          speed: 95 + i % 4 * 14,
          baseScale
        });
      }
      const bannerBg = this.add.rectangle(0, 0, 260, 42, 9385252, 0.94).setStrokeStyle(3, 14662250);
      this.protestBannerText = this.add.text(0, 0, "TURN-OUT: 10 HOURS!", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#fff6e8"
      }).setOrigin(0.5);
      this.protestBanner = this.add.container(1215, 375, [bannerBg, this.protestBannerText]);
      this.protestBanner.setDepth(55);
      this.protestBanner.setVisible(false);
      this.duskOverlay = this.add.rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 2759734, 0).setDepth(60);
      if (this.sim) {
        this.sim.on("bolt-woven", this.onBoltWoven, this);
      }
      this.fitCamera();
      this.resizeHandler = () => this.fitCamera();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        if (this.sim) {
          this.sim.off("bolt-woven", this.onBoltWoven, this);
        }
      });
    }
    fitCamera() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width || window.innerWidth;
      const vh = this.scale.height || window.innerHeight;
      const scaleX = vw / WORLD_W;
      const scaleY = vh / WORLD_H;
      const zoom = Math.max(scaleX, scaleY);
      cam.setZoom(zoom);
      cam.centerOn(WORLD_W * 0.52, WORLD_H * 0.51);
    }
    pulseSprite(target) {
      const sx = target.scaleX;
      const sy = target.scaleY;
      this.tweens.add({
        targets: target,
        scaleX: sx * 1.05,
        scaleY: sy * 1.05,
        duration: 90,
        yoyo: true,
        ease: "Quad.easeOut"
      });
    }
    onBoltWoven(count) {
      if (!this.scene.isActive()) return;
      const x = 900 + import_phaser.default.Math.Between(-75, 75);
      const y = 430 + import_phaser.default.Math.Between(-25, 25);
      const price = Math.round(count * this.sim.getSnapshot().clothPrice);
      const txt = this.add.text(x, y, `+${count} Bolt \xB7 +$${price}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "22px",
        fontStyle: "bold",
        color: "#fff6de",
        stroke: "#3a2210",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(70);
      this.floatingTexts.push({ text: txt, vy: -38, life: 1.1 });
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.1);
      this.simTime += dt;
      if (this.sim) {
        this.sim.step(dt);
      }
      const snap = this.sim?.getSnapshot();
      const isPlaying = snap?.screen === "playing";
      const effFlow = snap ? snap.effectiveWaterFlow : 1;
      const inShift = snap ? snap.inShift : true;
      const protesting = snap ? snap.strikeActive || snap.rentStrikeActive : false;
      const loomsRunning = (!snap || inShift && !snap.strikeActive) && (!snap || !snap.paused);
      const flowFactor = [0.55, 1, 1.55, 2.15][effFlow] ?? 1;
      for (const r of this.ripples) {
        const rate = r.speed * (r.lane === "canal" ? flowFactor : 0.85 + flowFactor * 0.25);
        r.t = (r.t + dt * rate) % 1;
        if (r.lane === "river") {
          const baseX = 530 - r.t * 430;
          const baseY = 20 + r.t * 980;
          const jitter = Math.sin(r.t * 14 + r.speed * 40) * 48;
          r.gfx.setPosition(baseX + jitter, baseY);
        } else {
          const baseX = 765 - r.t * 420;
          const baseY = 20 + r.t * 980;
          r.gfx.setPosition(baseX, baseY);
        }
        r.gfx.setAlpha(snap && snap.droughtDaysLeft > 0 ? 0.18 : r.lane === "canal" ? 0.5 : 0.34);
      }
      if (this.waterwheel && (!snap || !snap.paused)) {
        const wheelSpeed = (snap?.droughtDaysLeft ? 0.45 : 1) * flowFactor * 1.15;
        this.waterwheel.rotation += dt * wheelSpeed;
      }
      for (let i = 0; i < this.looms.length; i++) {
        const loom = this.looms[i];
        if (loomsRunning) {
          const freq = 9 + effFlow * 5;
          const amp = 1.6 + effFlow * 0.8;
          loom.y = this.loomBaseY[i] + Math.sin(this.simTime * freq + i * 1.4) * amp;
          if (snap && snap.loomWear >= 65) {
            loom.setTint(16760739);
          } else {
            loom.clearTint();
          }
        } else {
          loom.y = this.loomBaseY[i];
          loom.clearTint();
        }
      }
      if (isPlaying && loomsRunning && !snap.activeModal) {
        this.loomSfxTimer += dt * flowFactor;
        if (this.loomSfxTimer >= 2.2) {
          this.loomSfxTimer = 0;
          this.sim.emit("sfx", "loom");
        }
      }
      this.smokeTimer += dt;
      if (this.smokeTimer >= 0.35) {
        this.smokeTimer = 0;
        const housingGood = !snap || snap.housingTier >= 1;
        if (housingGood && this.boardinghouses.length > 0) {
          const bh = this.boardinghouses[Math.floor(Math.random() * this.boardinghouses.length)];
          const puff = this.add.circle(bh.x - 18, bh.y - 110, 7, 16183524, 0.42).setDepth(45);
          this.smokePuffs.push({
            gfx: puff,
            x: puff.x,
            y: puff.y,
            vx: 10 + Math.random() * 8,
            vy: -22 - Math.random() * 10,
            life: 0,
            maxLife: 2.2
          });
        }
        if (snap && snap.loomWear >= 55 && loomsRunning) {
          const l = this.looms[Math.floor(Math.random() * this.looms.length)];
          const puff = this.add.circle(l.x, l.y - 25, 6, 6048318, 0.5).setDepth(45);
          this.smokePuffs.push({
            gfx: puff,
            x: puff.x,
            y: puff.y,
            vx: (Math.random() - 0.5) * 14,
            vy: -28,
            life: 0,
            maxLife: 1.4
          });
        }
      }
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const p = this.smokePuffs[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.gfx.destroy();
          this.smokePuffs.splice(i, 1);
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const frac = p.life / p.maxLife;
          p.gfx.setPosition(p.x, p.y);
          p.gfx.setScale(1 + frac * 1.4);
          p.gfx.setAlpha(0.45 * (1 - frac));
        }
      }
      const wantProtest = protesting;
      const wantWork = !wantProtest && inShift;
      for (const w of this.workers) {
        const targetX = wantProtest ? w.protestX : wantWork ? w.workX : w.homeX;
        const targetY = wantProtest ? w.protestY : wantWork ? w.workY : w.homeY;
        const dx = targetX - w.sprite.x;
        const dy = targetY - w.sprite.y;
        const dist = Math.hypot(dx, dy);
        const desiredTex = wantProtest ? "worker_protest" : "worker";
        if (w.sprite.texture.key !== desiredTex) {
          w.sprite.setTexture(desiredTex);
        }
        if (dist > 4) {
          const step = Math.min(dist, w.speed * dt * (snap?.speedMultiplier ?? 1));
          w.sprite.x += dx / dist * step;
          w.sprite.y += dy / dist * step;
          w.sprite.setFlipX(dx < -2);
          const bob = Math.abs(Math.sin(this.simTime * 8 + w.phase)) * 3;
          w.sprite.setScale(w.baseScale, w.baseScale * (1 + bob * 0.012));
        } else {
          if (wantProtest) {
            const chantBob = Math.abs(Math.sin(this.simTime * 5.5 + w.phase)) * 0.04;
            w.sprite.setScale(w.baseScale, w.baseScale * (1 + chantBob));
          } else {
            w.sprite.setScale(w.baseScale);
          }
        }
        w.sprite.setDepth(20 + Math.round(w.sprite.y / 25));
      }
      if (this.protestBanner) {
        this.protestBanner.setVisible(wantProtest);
        if (wantProtest) {
          this.protestBannerText.setText(
            snap?.rentStrikeActive ? "RENT STRIKE \xB7 SIT-IN!" : "TURN-OUT: 10 HOURS!"
          );
          this.protestBanner.y = 375 + Math.sin(this.simTime * 3.5) * 4;
        }
      }
      if (this.duskOverlay && snap) {
        const h = snap.hour;
        let alpha = 0;
        if (h < 6) alpha = (6 - h) * 0.045;
        else if (h > 18) alpha = Math.min(0.28, (h - 18) * 0.045);
        this.duskOverlay.setAlpha(alpha);
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.life -= dt;
        if (ft.life <= 0) {
          ft.text.destroy();
          this.floatingTexts.splice(i, 1);
        } else {
          ft.text.y += ft.vy * dt;
          ft.text.setAlpha(Math.min(1, ft.life * 1.4));
        }
      }
    }
  };

  // src/ui/hud.ts
  var FLOW_LABELS = ["Low", "Steady", "Brisk", "Max"];
  var WAGE_LABELS = ["$1.50/d", "$2.25/d", "$3.00/d"];
  var HOUSING_LABELS = ["Spartan \xB7 $8/d", "Decent \xB7 $18/d", "Warm \xB7 $30/d"];
  var HudController = class {
    sim;
    onToggleMute;
    titleOverlay = document.getElementById("title-overlay");
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    modalOverlay = document.getElementById("modal-overlay");
    modalContent = document.getElementById("modal-content");
    elFunds = document.getElementById("hud-funds");
    elNet = document.getElementById("hud-net");
    elBolts = document.getElementById("hud-bolts");
    elRate = document.getElementById("hud-rate");
    elDay = document.getElementById("hud-day");
    elTime = document.getElementById("hud-time");
    elClockHand = document.getElementById("clock-hand");
    elClockArc = document.getElementById("clock-shift-arc");
    elUnrestLabel = document.getElementById("hud-unrest-label");
    elUnrestBar = document.getElementById("hud-unrest-bar");
    elWearLabel = document.getElementById("hud-wear-label");
    elWearBar = document.getElementById("hud-wear-bar");
    elBanner = document.getElementById("active-banner");
    elToastBox = document.getElementById("toast-box");
    elMetaFlow = document.getElementById("meta-flow");
    elMetaHours = document.getElementById("meta-hours");
    elMetaWages = document.getElementById("meta-wages");
    elMetaHousing = document.getElementById("meta-housing");
    btnStart = document.getElementById("btn-start");
    btnPause = document.getElementById("btn-pause");
    btnSpeed = document.getElementById("btn-speed");
    btnMute = document.getElementById("btn-mute");
    btnRepair = document.getElementById("btn-repair");
    toastTimeout = null;
    renderedModalId = null;
    renderedEndSummary = false;
    constructor(sim, onStartAudio, onToggleMute) {
      this.sim = sim;
      this.onToggleMute = onToggleMute;
      const startHandler = () => {
        onStartAudio();
        this.sim.startGame();
      };
      this.btnStart.addEventListener("click", startHandler);
      this.titleOverlay.addEventListener("click", (ev) => {
        if (ev.target === this.titleOverlay) startHandler();
      });
      this.btnPause.addEventListener("click", () => {
        onStartAudio();
        this.sim.togglePause();
      });
      this.btnSpeed.addEventListener("click", () => {
        onStartAudio();
        this.sim.toggleSpeed();
      });
      this.btnMute.addEventListener("click", () => {
        onStartAudio();
        const muted = this.onToggleMute();
        this.btnMute.textContent = muted ? "\u2715" : "\u266A";
      });
      this.btnRepair.addEventListener("click", () => {
        onStartAudio();
        this.sim.repairLooms();
      });
      document.querySelectorAll(".seg-row").forEach((row) => {
        const ctrl = row.dataset.control;
        row.querySelectorAll(".seg-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            onStartAudio();
            const val = Number(btn.dataset.val);
            if (ctrl === "waterFlow") this.sim.setWaterFlow(val);
            else if (ctrl === "workdayHours") this.sim.setWorkdayHours(val);
            else if (ctrl === "wageTier") this.sim.setWageTier(val);
            else if (ctrl === "housingTier") this.sim.setHousingTier(val);
          });
        });
      });
      this.sim.on("state-change", (snap) => this.render(snap));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.render(this.sim.getSnapshot());
    }
    highlightCard(cardId) {
      const el = document.getElementById(cardId);
      if (!el) return;
      el.classList.add("highlight");
      window.setTimeout(() => el.classList.remove("highlight"), 900);
    }
    showToast(msg) {
      this.elToastBox.innerHTML = `<div class="toast-pill">${msg}</div>`;
      if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
      this.toastTimeout = window.setTimeout(() => {
        this.elToastBox.innerHTML = "";
      }, 3600);
    }
    formatHour(h) {
      const whole = Math.floor(h) % 24;
      const ampm = whole >= 12 ? "PM" : "AM";
      const h12 = whole % 12 === 0 ? 12 : whole % 12;
      return `${h12}:00 ${ampm}`;
    }
    updateClockDial(hour, workdayHours) {
      const angleDeg = hour / 24 * 360;
      const rad = (angleDeg - 90) * Math.PI / 180;
      const x2 = 24 + Math.cos(rad) * 14.5;
      const y2 = 24 + Math.sin(rad) * 14.5;
      this.elClockHand.setAttribute("x2", x2.toFixed(1));
      this.elClockHand.setAttribute("y2", y2.toFixed(1));
      const startAngle = (5 / 24 * 360 - 90) * (Math.PI / 180);
      const endAngle = ((5 + workdayHours) / 24 * 360 - 90) * (Math.PI / 180);
      const r = 19;
      const sx = 24 + Math.cos(startAngle) * r;
      const sy = 24 + Math.sin(startAngle) * r;
      const ex = 24 + Math.cos(endAngle) * r;
      const ey = 24 + Math.sin(endAngle) * r;
      const largeArc = workdayHours > 12 ? 1 : 0;
      this.elClockArc.setAttribute(
        "d",
        `M24,24 L${sx.toFixed(1)},${sy.toFixed(1)} A${r},${r} 0 ${largeArc},1 ${ex.toFixed(1)},${ey.toFixed(1)} Z`
      );
    }
    render(snap) {
      const playing = snap.screen === "playing";
      const isTitle = snap.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.hudBottom.classList.toggle("hidden", isTitle);
      this.elFunds.textContent = `$${snap.funds}`;
      this.elFunds.className = `stat-value ${snap.funds < 30 ? "stat-negative" : ""}`;
      const netSign = snap.dailyNetEstimate >= 0 ? "+" : "";
      this.elNet.textContent = `${netSign}$${snap.dailyNetEstimate} / day`;
      this.elNet.className = `stat-sub ${snap.dailyNetEstimate >= 0 ? "stat-positive" : "stat-negative"}`;
      this.elBolts.textContent = `${snap.clothBolts} / ${snap.quotaBolts}`;
      this.elRate.textContent = `${snap.dailyBoltsEstimate} bolts/d \xB7 $${snap.clothPrice.toFixed(2)}`;
      this.elDay.textContent = `Day ${snap.day} / ${snap.maxDays}`;
      this.elTime.textContent = `${this.formatHour(snap.hour)} \xB7 ${snap.inShift ? "Shift" : "Rest"}`;
      this.updateClockDial(snap.hour, snap.workdayHours);
      this.btnPause.textContent = snap.paused ? "\u25B6" : "||";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
      this.btnSpeed.classList.toggle("active", snap.speedMultiplier === 2);
      const unrestStatus = snap.strikeActive ? "Turn-Out!" : snap.rentStrikeActive ? "Sit-In!" : snap.unrest >= 65 ? "Restless" : snap.unrest >= 38 ? "Weary" : "Calm";
      this.elUnrestLabel.textContent = `${unrestStatus} ${snap.unrest}%`;
      this.elUnrestBar.style.width = `${snap.unrest}%`;
      this.elUnrestBar.style.backgroundColor = snap.unrest >= 65 ? "#a62b22" : snap.unrest >= 38 ? "#c97a22" : "#3c6b47";
      this.elWearLabel.textContent = `${snap.loomWear}%`;
      this.elWearBar.style.width = `${snap.loomWear}%`;
      this.elWearBar.style.backgroundColor = snap.loomWear >= 65 ? "#a62b22" : snap.loomWear >= 40 ? "#c97a22" : "#3b586b";
      const statuses = [];
      let isWarn = false;
      if (snap.strikeActive) {
        statuses.push(`Turn-Out Walkout (${snap.strikeDaysLeft}d)`);
        isWarn = true;
      }
      if (snap.rentStrikeActive) {
        statuses.push(`Boardinghouse Sit-In (-35% output, ${snap.rentStrikeDaysLeft}d)`);
        isWarn = true;
      }
      if (snap.droughtDaysLeft > 0) {
        statuses.push(`River Drought: Waterwheel Capped (${snap.droughtDaysLeft}d)`);
        isWarn = true;
      }
      if (snap.frostDaysLeft > 0) {
        statuses.push(`October Frost (${snap.frostDaysLeft}d)`);
        isWarn = true;
      }
      if (snap.marketDaysLeft > 0) {
        const pct = Math.round((snap.marketPriceMult - 1) * 100);
        statuses.push(`Boston Cloth Market ${pct > 0 ? "+" : ""}${pct}% (${snap.marketDaysLeft}d)`);
      }
      if (statuses.length > 0 && playing) {
        this.elBanner.textContent = statuses.join("  \xB7  ");
        this.elBanner.className = `active-banner visible ${isWarn ? "" : "info"}`;
      } else {
        this.elBanner.className = "active-banner";
      }
      this.elMetaFlow.textContent = snap.droughtDaysLeft > 0 ? `Drought Cap \xB7 ${snap.dailyBoltsEstimate}/d` : `${FLOW_LABELS[snap.waterFlow]} \xB7 ${snap.dailyBoltsEstimate}/d`;
      this.elMetaHours.textContent = snap.workdayHours === 10 ? "10h Charter" : `${snap.workdayHours}h Shift`;
      this.elMetaWages.textContent = WAGE_LABELS[snap.wageTier];
      this.elMetaHousing.textContent = HOUSING_LABELS[snap.housingTier];
      this.syncSegmented("waterFlow", snap.waterFlow);
      this.syncSegmented("workdayHours", snap.workdayHours);
      this.syncSegmented("wageTier", snap.wageTier);
      this.syncSegmented("housingTier", snap.housingTier);
      this.btnRepair.disabled = !playing || snap.loomWear <= 5 || snap.funds < 25;
      this.btnRepair.classList.toggle("urgent", snap.loomWear >= 55 && snap.funds >= 25);
      if (snap.screen === "gameover" && snap.endSummary) {
        if (!this.renderedEndSummary) {
          this.renderedEndSummary = true;
          this.renderedModalId = null;
          this.renderEndSummary(snap.endSummary);
        }
        this.modalOverlay.classList.add("visible");
      } else if (snap.activeModal) {
        this.renderedEndSummary = false;
        if (this.renderedModalId !== snap.activeModal.id) {
          this.renderedModalId = snap.activeModal.id;
          this.renderActiveModal(snap.activeModal);
        }
        this.modalOverlay.classList.add("visible");
      } else {
        this.renderedModalId = null;
        this.renderedEndSummary = false;
        this.modalOverlay.classList.remove("visible");
      }
    }
    syncSegmented(control, activeVal) {
      const row = document.querySelector(`.seg-row[data-control="${control}"]`);
      if (!row) return;
      row.querySelectorAll(".seg-btn").forEach((btn) => {
        const val = Number(btn.dataset.val);
        const selected = val === activeVal;
        btn.classList.toggle("selected", selected);
        btn.classList.remove("safe", "warn");
        if (selected) {
          if (control === "workdayHours" && val === 10) btn.classList.add("safe");
          if (control === "workdayHours" && val === 13) btn.classList.add("warn");
          if (control === "waterFlow" && val === 3) btn.classList.add("warn");
        }
      });
    }
    renderActiveModal(modal) {
      const tagClass = modal.category === "event" ? "event" : modal.category === "inquiry" ? "inquiry" : "";
      const choicesHtml = modal.choices.map(
        (c) => `
      <button class="choice-btn ${c.tone}" data-choice="${c.id}">
        <span class="choice-label">${c.label}</span>
        <span class="choice-effect">${c.effectSummary}</span>
      </button>
    `
      ).join("");
      this.modalContent.innerHTML = `
      <div class="broadsheet-tag ${tagClass}">${modal.tagText}</div>
      <h2 class="broadsheet-title">${modal.title}</h2>
      <p class="broadsheet-body">${modal.body}</p>
      <div class="choice-list">${choicesHtml}</div>
    `;
      this.modalContent.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.choice;
          if (id) this.sim.resolveModal(id);
        });
      });
    }
    renderEndSummary(summary) {
      const tagClass = summary.victory ? "event" : "";
      this.modalContent.innerHTML = `
      <div class="broadsheet-tag ${tagClass}">${summary.victory ? "Autumn Term Complete" : "Mill Ledger Closed"}</div>
      <h2 class="broadsheet-title">${summary.verdictTitle}</h2>
      <p class="broadsheet-body">${summary.verdictBody}</p>
      <div class="summary-grid">
        <div class="summary-cell">
          <span>Cloth Woven</span>
          <strong>${summary.clothBolts} / ${summary.quotaBolts} bolts</strong>
        </div>
        <div class="summary-cell">
          <span>Final Treasury</span>
          <strong>$${summary.funds}</strong>
        </div>
        <div class="summary-cell">
          <span>Avg. Workday</span>
          <strong>${summary.avgWorkdayHours} hours</strong>
        </div>
        <div class="summary-cell">
          <span>Petitions / Crackdowns</span>
          <strong>${summary.petitionsMediated} / ${summary.crackdownsUsed}</strong>
        </div>
      </div>
      <div style="text-align:center;">
        <button class="primary-btn" id="btn-replay">Begin New Term</button>
      </div>
    `;
      const replay = document.getElementById("btn-replay");
      replay?.addEventListener("click", () => {
        this.sim.startGame();
      });
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => {
      });
    }
    const audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.55,
      muteStorageKey: "spindles_strikes_muted",
      defaultSfxMinGapMs: 70
    });
    let audioStarted = false;
    let audioLoaded = false;
    const ensureAudio = () => {
      audio.unlock();
      if (!audioStarted) {
        audioStarted = true;
        if (audioLoaded) {
          audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
        }
      }
    };
    audio.load({
      bgm: "assets/audio/bgm_milltown.mp3",
      bell: "assets/audio/sfx_bell.wav",
      click: "assets/audio/sfx_click.wav",
      loom: "assets/audio/sfx_loom.wav",
      coin: "assets/audio/sfx_coin.wav",
      event: "assets/audio/sfx_event.wav",
      strike: "assets/audio/sfx_strike.wav",
      repair: "assets/audio/sfx_repair.wav"
    }).then(() => {
      audioLoaded = true;
      if (audioStarted) {
        audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }).catch(() => {
    });
    const sim = new MillSimulation();
    const scene = new MillTownScene();
    const hud = new HudController(sim, ensureAudio, () => audio.toggleMute());
    scene.bindSimulation(sim, (cardId) => hud.highlightCard(cardId));
    sim.on("sfx", (key) => {
      if (!audioStarted || !audioLoaded) return;
      if (key === "loom") {
        audio.playSfx("loom", { volume: 0.24, jitter: 0.08, minGapMs: 450 });
      } else {
        audio.playSfx(key, { volume: 0.55, jitter: 0.04 });
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#231912",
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
    const handle = {
      get state() {
        const snap = sim.getSnapshot();
        return {
          screen: snap.screen,
          score: snap.score,
          lives: Math.max(0, 100 - snap.unrest),
          day: snap.day,
          funds: snap.funds,
          clothBolts: snap.clothBolts,
          unrest: snap.unrest,
          loomWear: snap.loomWear,
          workdayHours: snap.workdayHours,
          waterFlow: snap.waterFlow,
          strikeActive: snap.strikeActive,
          rentStrikeActive: snap.rentStrikeActive,
          modalOpen: snap.activeModal !== null,
          player: { x: 880, y: 485 }
        };
      },
      sim(seconds) {
        const stepDt = 1 / 30;
        let remaining = Math.max(0, seconds);
        while (remaining > 0) {
          const dt = Math.min(stepDt, remaining);
          sim.step(dt);
          remaining -= dt;
        }
        sim.emit("state-change", sim.getSnapshot());
      },
      pause() {
        sim.paused = true;
        sim.emit("state-change", sim.getSnapshot());
      },
      resume() {
        sim.paused = false;
        sim.emit("state-change", sim.getSnapshot());
      },
      start() {
        sim.startGame();
      },
      reset() {
        sim.reset(true);
      },
      chooseModalOption(index) {
        const modal = sim.activeModal;
        if (modal && modal.choices[index]) {
          sim.resolveModal(modal.choices[index].id);
        }
      }
    };
    window.game = handle;
    window.addEventListener("keydown", (e) => {
      if (sim.screen === "title" && (e.code === "Enter" || e.code === "Space")) {
        e.preventDefault();
        ensureAudio();
        sim.startGame();
        return;
      }
      if (e.code === "Space" && sim.screen === "playing" && !sim.activeModal) {
        e.preventDefault();
        sim.togglePause();
      } else if (e.key === "1" && sim.screen === "playing") {
        sim.speedMultiplier = 1;
        sim.emit("state-change", sim.getSnapshot());
      } else if (e.key === "2" && sim.screen === "playing") {
        sim.speedMultiplier = 2;
        sim.emit("state-change", sim.getSnapshot());
      }
    });
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWZOM2hrdy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS9ldmVudHMudHMiLCAiLi4vc3JjL3NpbS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWlsbFRvd25TY2VuZS50cyIsICIuLi9zcmMvdWkvaHVkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBjcmVhdGVBdWRpbyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgTWlsbFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IE1pbGxUb3duU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NaWxsVG93blNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL2h1ZCc7XG5pbXBvcnQgdHlwZSB7IEdhbWVIYW5kbGUgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBjdXN0b20gU3BlY3RyYWwgT0ZMIGZvbnRzIGJlZm9yZSByZW5kZXJpbmcgUGhhc2VyIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5LmNhdGNoKCgpID0+IHt9KTtcbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICBzZnhWb2x1bWU6IDAuNTUsXG4gICAgbXV0ZVN0b3JhZ2VLZXk6ICdzcGluZGxlc19zdHJpa2VzX211dGVkJyxcbiAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDcwLFxuICB9KTtcblxuICBsZXQgYXVkaW9TdGFydGVkID0gZmFsc2U7XG4gIGxldCBhdWRpb0xvYWRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0IGVuc3VyZUF1ZGlvID0gKCk6IHZvaWQgPT4ge1xuICAgIGF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghYXVkaW9TdGFydGVkKSB7XG4gICAgICBhdWRpb1N0YXJ0ZWQgPSB0cnVlO1xuICAgICAgaWYgKGF1ZGlvTG9hZGVkKSB7XG4gICAgICAgIGF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgYXVkaW9cbiAgICAubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX21pbGx0b3duLm1wMycsXG4gICAgICBiZWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9iZWxsLndhdicsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIGxvb206ICdhc3NldHMvYXVkaW8vc2Z4X2xvb20ud2F2JyxcbiAgICAgIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgICAgIGV2ZW50OiAnYXNzZXRzL2F1ZGlvL3NmeF9ldmVudC53YXYnLFxuICAgICAgc3RyaWtlOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdHJpa2Uud2F2JyxcbiAgICAgIHJlcGFpcjogJ2Fzc2V0cy9hdWRpby9zZnhfcmVwYWlyLndhdicsXG4gICAgfSlcbiAgICAudGhlbigoKSA9PiB7XG4gICAgICBhdWRpb0xvYWRlZCA9IHRydWU7XG4gICAgICBpZiAoYXVkaW9TdGFydGVkKSB7XG4gICAgICAgIGF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgIH1cbiAgICB9KVxuICAgIC5jYXRjaCgoKSA9PiB7fSk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IE1pbGxTaW11bGF0aW9uKCk7XG4gIGNvbnN0IHNjZW5lID0gbmV3IE1pbGxUb3duU2NlbmUoKTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGVuc3VyZUF1ZGlvLCAoKSA9PiBhdWRpby50b2dnbGVNdXRlKCkpO1xuICBzY2VuZS5iaW5kU2ltdWxhdGlvbihzaW0sIChjYXJkSWQpID0+IGh1ZC5oaWdobGlnaHRDYXJkKGNhcmRJZCkpO1xuXG4gIHNpbS5vbignc2Z4JywgKGtleTogc3RyaW5nKSA9PiB7XG4gICAgaWYgKCFhdWRpb1N0YXJ0ZWQgfHwgIWF1ZGlvTG9hZGVkKSByZXR1cm47XG4gICAgaWYgKGtleSA9PT0gJ2xvb20nKSB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdsb29tJywgeyB2b2x1bWU6IDAuMjQsIGppdHRlcjogMC4wOCwgbWluR2FwTXM6IDQ1MCB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXVkaW8ucGxheVNmeChrZXksIHsgdm9sdW1lOiAwLjU1LCBqaXR0ZXI6IDAuMDQgfSk7XG4gICAgfVxuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzIzMTkxMicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBmLWluc3BlY3QgJiBwZi1wbGF5dGVzdFxuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzbmFwLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCAxMDAgLSBzbmFwLnVucmVzdCksXG4gICAgICAgIGRheTogc25hcC5kYXksXG4gICAgICAgIGZ1bmRzOiBzbmFwLmZ1bmRzLFxuICAgICAgICBjbG90aEJvbHRzOiBzbmFwLmNsb3RoQm9sdHMsXG4gICAgICAgIHVucmVzdDogc25hcC51bnJlc3QsXG4gICAgICAgIGxvb21XZWFyOiBzbmFwLmxvb21XZWFyLFxuICAgICAgICB3b3JrZGF5SG91cnM6IHNuYXAud29ya2RheUhvdXJzLFxuICAgICAgICB3YXRlckZsb3c6IHNuYXAud2F0ZXJGbG93LFxuICAgICAgICBzdHJpa2VBY3RpdmU6IHNuYXAuc3RyaWtlQWN0aXZlLFxuICAgICAgICByZW50U3RyaWtlQWN0aXZlOiBzbmFwLnJlbnRTdHJpa2VBY3RpdmUsXG4gICAgICAgIG1vZGFsT3Blbjogc25hcC5hY3RpdmVNb2RhbCAhPT0gbnVsbCxcbiAgICAgICAgcGxheWVyOiB7IHg6IDg4MCwgeTogNDg1IH0sXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgICAgY29uc3Qgc3RlcER0ID0gMSAvIDMwO1xuICAgICAgbGV0IHJlbWFpbmluZyA9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICAgICAgd2hpbGUgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgY29uc3QgZHQgPSBNYXRoLm1pbihzdGVwRHQsIHJlbWFpbmluZyk7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgICAgcmVtYWluaW5nIC09IGR0O1xuICAgICAgfVxuICAgICAgc2ltLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIHBhdXNlKCk6IHZvaWQge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICBzaW0uZW1pdCgnc3RhdGUtY2hhbmdlJywgc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0sXG4gICAgcmVzdW1lKCk6IHZvaWQge1xuICAgICAgc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgc2ltLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIHN0YXJ0KCk6IHZvaWQge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgcmVzZXQoKTogdm9pZCB7XG4gICAgICBzaW0ucmVzZXQodHJ1ZSk7XG4gICAgfSxcbiAgICBjaG9vc2VNb2RhbE9wdGlvbihpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgICBjb25zdCBtb2RhbCA9IHNpbS5hY3RpdmVNb2RhbDtcbiAgICAgIGlmIChtb2RhbCAmJiBtb2RhbC5jaG9pY2VzW2luZGV4XSkge1xuICAgICAgICBzaW0ucmVzb2x2ZU1vZGFsKG1vZGFsLmNob2ljZXNbaW5kZXhdLmlkKTtcbiAgICAgIH1cbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBlcmdvbm9taWNzIChFbnRlci9TcGFjZSBvbiB0aXRsZSA9IHN0YXJ0LCBTcGFjZSA9IHBhdXNlLCAxLzIgPSBzcGVlZClcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmIChzaW0uc2NyZWVuID09PSAndGl0bGUnICYmIChlLmNvZGUgPT09ICdFbnRlcicgfHwgZS5jb2RlID09PSAnU3BhY2UnKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgZW5zdXJlQXVkaW8oKTtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJyAmJiBzaW0uc2NyZWVuID09PSAncGxheWluZycgJiYgIXNpbS5hY3RpdmVNb2RhbCkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzEnICYmIHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgc2ltLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgICBzaW0uZW1pdCgnc3RhdGUtY2hhbmdlJywgc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcyJyAmJiBzaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHNpbS5zcGVlZE11bHRpcGxpZXIgPSAyO1xuICAgICAgc2ltLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9XG4gIH0pO1xufVxuXG5ib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHR5cGUgeyBBY3RpdmVNb2RhbCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBFdmVudFRlbXBsYXRlIHtcbiAgaWQ6IHN0cmluZztcbiAgYnVpbGQ6IChjdHg6IHtcbiAgICB3b3JrZGF5SG91cnM6IG51bWJlcjtcbiAgICB1bnJlc3Q6IG51bWJlcjtcbiAgICBsb29tV2VhcjogbnVtYmVyO1xuICAgIGhvdXNpbmdUaWVyOiBudW1iZXI7XG4gICAgd2FnZVRpZXI6IG51bWJlcjtcbiAgICBmdW5kczogbnVtYmVyO1xuICB9KSA9PiBBY3RpdmVNb2RhbDtcbn1cblxuZXhwb3J0IGNvbnN0IFRFTl9IT1VSX1BFVElUSU9OOiBFdmVudFRlbXBsYXRlID0ge1xuICBpZDogJ3Rlbl9ob3VyX3BldGl0aW9uJyxcbiAgYnVpbGQ6ICh7IHdvcmtkYXlIb3VycyB9KSA9PiAoe1xuICAgIGlkOiAndGVuX2hvdXJfcGV0aXRpb24nLFxuICAgIGNhdGVnb3J5OiAncGV0aXRpb24nLFxuICAgIHRhZ1RleHQ6ICdXb3JrZXIgUGV0aXRpb24nLFxuICAgIHRpdGxlOiAnUGV0aXRpb24gZm9yIHRoZSAxMC1Ib3VyIFdvcmtkYXknLFxuICAgIGJvZHk6IGBPdmVyIGVpZ2h0eSB3ZWF2ZXJzIGZyb20gdGhlIE1pbGxicm9vayBib2FyZGluZ2hvdXNlcyBoYXZlIHNpZ25lZCBhIGNyaXNwIGxpbmVuIHBldGl0aW9uLiBcIlRoaXJ0ZWVuIGhvdXJzIGJlc2lkZSBjbGF0dGVyaW5nIHNwaW5kbGVzIGxlYXZlcyBuZWl0aGVyIHRpbWUgZm9yIGV2ZW5pbmcgbGVjdHVyZXMgbm9yIHJlc3QsXCIgdGhlaXIgc3Bva2Vzd29tYW4gZGVjbGFyZXMuIEN1cnJlbnRseSB0aGUgc2hpZnQgYmVsbCByaW5ncyBmb3IgJHt3b3JrZGF5SG91cnN9IGhvdXJzLmAsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2VuYWN0XzEwaCcsXG4gICAgICAgIGxhYmVsOiAnTWVkaWF0ZSAmIEVuYWN0IHRoZSAxMC1Ib3VyIFdvcmtkYXknLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnU2V0cyB3b3JrZGF5IHRvIDEwaCBcdTAwQjcgVW5yZXN0IC0yMiUgXHUwMEI3IEJ1aWxkcyBsYXN0aW5nIGxhYm9yIHBlYWNlJyxcbiAgICAgICAgdG9uZTogJ21lZGlhdGUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21wcm9taXNlXzExaCcsXG4gICAgICAgIGxhYmVsOiAnQ29tcHJvbWlzZSBhdCAxMSBIb3VycyAmIFRlYSBTdGlwZW5kICgtJDI1KScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdTZXRzIHdvcmtkYXkgdG8gMTFoIFx1MDBCNyAtJDI1IGZ1bmRzIFx1MDBCNyBVbnJlc3QgLTExJScsXG4gICAgICAgIHRvbmU6ICduZXV0cmFsJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncmVqZWN0X2ZpbmUnLFxuICAgICAgICBsYWJlbDogJ0Rpc21pc3MgUGV0aXRpb24gJiBQb3N0IFByb2R1Y3Rpb24gRmluZXMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnS2VlcHMgY3VycmVudCBob3VycyBcdTAwQjcgKyQyMCBmaW5lcyBcdTAwQjcgVW5yZXN0ICsxNiUgXHUwMEI3IFJpc2tzIHJlbnQgc3RyaWtlJyxcbiAgICAgICAgdG9uZTogJ2NyYWNrZG93bicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0pLFxufTtcblxuZXhwb3J0IGNvbnN0IFRVUk5PVVRfV0FMS09VVDogRXZlbnRUZW1wbGF0ZSA9IHtcbiAgaWQ6ICd0dXJub3V0X3dhbGtvdXQnLFxuICBidWlsZDogKHsgd29ya2RheUhvdXJzIH0pID0+ICh7XG4gICAgaWQ6ICd0dXJub3V0X3dhbGtvdXQnLFxuICAgIGNhdGVnb3J5OiAndHVybm91dCcsXG4gICAgdGFnVGV4dDogJ01pbGwgVHVybi1PdXQhJyxcbiAgICB0aXRsZTogJ1dlYXZlcnMgU3RhZ2UgYSBDb3VydHlhcmQgVHVybi1PdXQnLFxuICAgIGJvZHk6IGBFeGhhdXN0ZWQgYnkgaGlnaCBsb29tIHNwZWVkcyBhbmQgJHt3b3JrZGF5SG91cnN9LWhvdXIgc2hpZnRzLCBkb3plbnMgb2YgbWlsbCB3b3JrZXJzIGhhdmUgc3RlcHBlZCBhd2F5IGZyb20gdGhlaXIgYm9iYmlucyBhbmQgbWFyY2hlZCBpbnRvIHRoZSBjb2JibGVzdG9uZSBjb3VydHlhcmQgc2luZ2luZyBsYWJvciBoeW1ucy4gQ2xvdGggb3V0cHV0IGhhcyBoYWx0ZWQgdW50aWwgeW91IHJlc3BvbmQuYCxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWVkaWF0ZV90dXJub3V0JyxcbiAgICAgICAgbGFiZWw6ICdNZWRpYXRlOiBSYWlzZSBXYWdlcyAmIFNob3J0ZW4gU2hpZnQgYnkgMSBIb3VyJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0VuZHMgd2Fsa291dCBpbW1lZGlhdGVseSBcdTAwQjcgTG93ZXJzIGhvdXJzICYgaW1wcm92ZXMgd2FnZXMgXHUwMEI3IFVucmVzdCAtMjQlJyxcbiAgICAgICAgdG9uZTogJ21lZGlhdGUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdib251c190dXJub3V0JyxcbiAgICAgICAgbGFiZWw6ICdPZmZlciBPbmUtVGltZSBSZWxpZWYgQm9udXMgKC0kNDUpJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0VuZHMgd2Fsa291dCBcdTAwQjcgLSQ0NSB0cmVhc3VyeSBcdTAwQjcgVW5yZXN0IC0xNCUnLFxuICAgICAgICB0b25lOiAnbmV1dHJhbCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NyYWNrZG93bl90dXJub3V0JyxcbiAgICAgICAgbGFiZWw6ICdDcmFjayBEb3duOiBGaW5lIFN0cmlrZSBMZWFkZXJzICYgRW5mb3JjZSBRdW90YXMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKyQyNSBmaW5lcyBcdTAwQjcgRm9yY2VzIGxvb21zIGJhY2sgb24gXHUwMEI3IFVucmVzdCArMTglIFx1MDBCNyBUcmlnZ2VycyBSZW50IFN0cmlrZSEnLFxuICAgICAgICB0b25lOiAnY3JhY2tkb3duJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSksXG59O1xuXG5leHBvcnQgY29uc3QgUkVOVF9TVFJJS0VfU0lUSU46IEV2ZW50VGVtcGxhdGUgPSB7XG4gIGlkOiAncmVudF9zdHJpa2Vfc2l0aW4nLFxuICBidWlsZDogKCkgPT4gKHtcbiAgICBpZDogJ3JlbnRfc3RyaWtlX3NpdGluJyxcbiAgICBjYXRlZ29yeTogJ3R1cm5vdXQnLFxuICAgIHRhZ1RleHQ6ICdFc2NhbGF0aW9uIFx1MDBCNyBTaXQtSW4nLFxuICAgIHRpdGxlOiAnQm9hcmRpbmdob3VzZSBSZW50IFN0cmlrZSAmIFNpdC1JbicsXG4gICAgYm9keTogYFdvcmQgb2YgeW91ciBmaW5lcyBhZ2FpbnN0IHN0cmlrZSBsZWFkZXJzIGhhcyBzd2VwdCB0aHJvdWdoIHRoZSByb3dob3VzZXMuIEJvYXJkZXJzIGhhdmUgbG9ja2VkIHRoZSBkaW5pbmcgaGFsbCBkb29ycywgcmVmdXNpbmcgYm9hcmRpbmdob3VzZSByZW50IGFuZCBvcmdhbml6aW5nIGEgc2l0LWluIGFjcm9zcyB0aGUgbGFuZS5gLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3YWl2ZV9maW5lcycsXG4gICAgICAgIGxhYmVsOiAnUmVwZWFsIEZpbmVzICYgVXBncmFkZSBCb2FyZGluZ2hvdXNlIEZhcmUgKC0kNDApJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0VuZHMgc2l0LWluIFx1MDBCNyBVcGdyYWRlcyBob3VzaW5nIFx1MDBCNyAtJDQwIGZ1bmRzIFx1MDBCNyBVbnJlc3QgLTI1JScsXG4gICAgICAgIHRvbmU6ICdtZWRpYXRlJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaG9sZF9maXJtJyxcbiAgICAgICAgbGFiZWw6ICdXaXRoaG9sZCBQYW50cnkgU3VwcGxpZXMgJiBIb2xkIEZpcm0nLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnU2l0LWluIGNvbnRpbnVlcyAyIGRheXMgKC0zNSUgb3V0cHV0KSBcdTAwQjcgVW5yZXN0ICsxNCUnLFxuICAgICAgICB0b25lOiAnY3JhY2tkb3duJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSksXG59O1xuXG5leHBvcnQgY29uc3QgTEVHSVNMQVRJVkVfSU5RVUlSWTogRXZlbnRUZW1wbGF0ZSA9IHtcbiAgaWQ6ICdsZWdpc2xhdGl2ZV9pbnF1aXJ5JyxcbiAgYnVpbGQ6ICh7IHdvcmtkYXlIb3VycywgbG9vbVdlYXIsIGhvdXNpbmdUaWVyIH0pID0+IHtcbiAgICBjb25zdCBodW1hbmUgPSB3b3JrZGF5SG91cnMgPD0gMTEgJiYgaG91c2luZ1RpZXIgPj0gMSAmJiBsb29tV2VhciA8IDU1O1xuICAgIHJldHVybiB7XG4gICAgICBpZDogJ2xlZ2lzbGF0aXZlX2lucXVpcnknLFxuICAgICAgY2F0ZWdvcnk6ICdpbnF1aXJ5JyxcbiAgICAgIHRhZ1RleHQ6ICdTdGF0ZSBJbnF1aXJ5JyxcbiAgICAgIHRpdGxlOiAnTGVnaXNsYXRpdmUgRmFjdG9yeS1Ib3VyIElucXVpcnkgQXJyaXZlcycsXG4gICAgICBib2R5OiBodW1hbmVcbiAgICAgICAgPyBgQSBNYXNzYWNodXNldHRzIHN0YXRlIGNvbW1pdHRlZSBoYXMgYXJyaXZlZCB0byBpbnNwZWN0IE1pbGxicm9vaydzIGxlZGdlcnMsIGxvb20gZmxvb3IsIGFuZCBib2FyZGluZ2hvdXNlcy4gRmluZGluZyBodW1hbmUgJHt3b3JrZGF5SG91cnN9LWhvdXIgc2hpZnRzIGFuZCB3ZWxsLWtlcHQgcXVhcnRlcnMsIHRoZSBjb21taXNzaW9uZXJzIG5vZCBpbiBhcHByb3ZhbC5gXG4gICAgICAgIDogYFN0YXRlIGxlZ2lzbGF0b3JzIGhhdmUgYXJyaXZlZCBpbiBNaWxsYnJvb2sgZm9sbG93aW5nIHdvcmtlciBwZXRpdGlvbnMhIFRoZXkgc2NydXRpbml6ZSB5b3VyICR7d29ya2RheUhvdXJzfS1ob3VyIHdvcmtkYXksICR7TWF0aC5yb3VuZChsb29tV2Vhcil9JSBsb29tIHdlYXIsIGFuZCBib2FyZGluZ2hvdXNlIGNvbmRpdGlvbnMgd2l0aCBncmF2ZSBjb25jZXJuLmAsXG4gICAgICBjaG9pY2VzOiBodW1hbmVcbiAgICAgICAgPyBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGlkOiAnYWNjZXB0X2NvbW1lbmRhdGlvbicsXG4gICAgICAgICAgICAgIGxhYmVsOiAnQWNjZXB0IFN0YXRlIENvbW1lbmRhdGlvbiAmIENpdmljIEdyYW50ICgrJDU1KScsXG4gICAgICAgICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrJDU1IHRyZWFzdXJ5IFx1MDBCNyBVbnJlc3QgLTEyJSBcdTAwQjcgQm9vc3RzIHRvd24gc3RhbmRpbmcnLFxuICAgICAgICAgICAgICB0b25lOiAnbWVkaWF0ZScsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIF1cbiAgICAgICAgOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGlkOiAncmVmb3JtX3BsZWRnZScsXG4gICAgICAgICAgICAgIGxhYmVsOiAnUGxlZGdlIFJlZm9ybTogQ3V0IFdvcmtkYXkgdG8gMTFoICYgUmVwYWlyIExvb21zICgtJDMwKScsXG4gICAgICAgICAgICAgIGVmZmVjdFN1bW1hcnk6ICdTZXRzIGhvdXJzIDw9IDExaCBcdTAwQjcgLSQzMCBmdW5kcyBcdTAwQjcgTG9vbSB3ZWFyIC0yNSUgXHUwMEI3IFVucmVzdCAtMTQlJyxcbiAgICAgICAgICAgICAgdG9uZTogJ21lZGlhdGUnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgaWQ6ICdwYXlfcGVuYWx0eScsXG4gICAgICAgICAgICAgIGxhYmVsOiAnUGF5IFN0YXRlIExhYm9yIFBlbmFsdHkgKC0kNjApICYgS2VlcCBPcGVyYXRpb25zJyxcbiAgICAgICAgICAgICAgZWZmZWN0U3VtbWFyeTogJy0kNjAgdHJlYXN1cnkgXHUwMEI3IFVucmVzdCArNiUnLFxuICAgICAgICAgICAgICB0b25lOiAnY3JhY2tkb3duJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgXSxcbiAgICB9O1xuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFJJVkVSX0RST1VHSFQ6IEV2ZW50VGVtcGxhdGUgPSB7XG4gIGlkOiAncml2ZXJfZHJvdWdodCcsXG4gIGJ1aWxkOiAoKSA9PiAoe1xuICAgIGlkOiAncml2ZXJfZHJvdWdodCcsXG4gICAgY2F0ZWdvcnk6ICdldmVudCcsXG4gICAgdGFnVGV4dDogJ1JpdmVyIEV2ZW50JyxcbiAgICB0aXRsZTogJ0F1dHVtbiBSaXZlciBEcm91Z2h0IExvd2VycyB0aGUgQ2FuYWwnLFxuICAgIGJvZHk6IGBUaHJlZSBkcnkgd2Vla3MgdXBzdHJlYW0gaGF2ZSBkcm9wcGVkIHRoZSByaXZlciBsZXZlbCBhbG9uZyB0aGUgbWlsbHJhY2UuIFRoZSBvYWsgd2F0ZXJ3aGVlbCB0dXJucyBzbHVnZ2lzaGx5LCBjYXBwaW5nIHdhdGVyIHBvd2VyIGZvciB0aGUgbmV4dCAzIGRheXMuYCxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWRhcHRfZHJvdWdodCcsXG4gICAgICAgIGxhYmVsOiAnRWFzZSBMb29tIFBhY2UgJiBMZXQgV29ya2VycyBSZXN0JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1dhdGVyIGZsb3cgY2FwcGVkIGZvciAzIGRheXMgXHUwMEI3IFVucmVzdCAtNiUgXHUwMEI3IExlc3MgbG9vbSB3ZWFyJyxcbiAgICAgICAgdG9uZTogJ21lZGlhdGUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkcmVkZ2VfY2FuYWwnLFxuICAgICAgICBsYWJlbDogJ0hpcmUgQ2FuYWwgRHJlZGdlcnMgKC0kMzUpIHRvIENsZWFyIFNsdWljZScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICctJDM1IGZ1bmRzIFx1MDBCNyBTaG9ydGVucyBkcm91Z2h0IHRvIDEgZGF5JyxcbiAgICAgICAgdG9uZTogJ25ldXRyYWwnLFxuICAgICAgfSxcbiAgICBdLFxuICB9KSxcbn07XG5cbmV4cG9ydCBjb25zdCBDT1RUT05fTUFSS0VUX0JPT006IEV2ZW50VGVtcGxhdGUgPSB7XG4gIGlkOiAnbWFya2V0X2Jvb20nLFxuICBidWlsZDogKCkgPT4gKHtcbiAgICBpZDogJ21hcmtldF9ib29tJyxcbiAgICBjYXRlZ29yeTogJ2V2ZW50JyxcbiAgICB0YWdUZXh0OiAnQm9zdG9uIE1hcmtldCcsXG4gICAgdGl0bGU6ICdCb3N0b24gVGV4dGlsZSBNZXJjaGFudHMgUmFpc2UgQ2xvdGggUHJpY2VzJyxcbiAgICBib2R5OiBgQ29hc3RhbCBzY2hvb25lcnMgYm91bmQgZm9yIEJvc3RvbiBhbmQgUHJvdmlkZW5jZSBhcmUgcGF5aW5nIGEgcHJlbWl1bSBmb3IgZmluZSB3b3ZlbiBjb3R0b24hIENsb3RoIHNlbGxzIGZvciArMzAlIHBlciBib2x0IGZvciB0aGUgbmV4dCAzIGRheXMuYCxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2hhcmVfYm9vbScsXG4gICAgICAgIGxhYmVsOiAnU2hhcmUgYSBTbWFsbCBCb251cyB3aXRoIFdlYXZlcnMgKC0kMjApJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJyszMCUgY2xvdGggcHJpY2UgKDNkKSBcdTAwQjcgLSQyMCBmdW5kcyBcdTAwQjcgVW5yZXN0IC0xMCUnLFxuICAgICAgICB0b25lOiAnbWVkaWF0ZScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3BvY2tldF9ib29tJyxcbiAgICAgICAgbGFiZWw6ICdLZWVwIEZ1bGwgUHJvZml0cyBmb3IgdGhlIE1pbGwgTGVkZ2VyJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJyszMCUgY2xvdGggcHJpY2UgKDNkKSBcdTAwQjcgVW5yZXN0ICs0JScsXG4gICAgICAgIHRvbmU6ICduZXV0cmFsJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSksXG59O1xuXG5leHBvcnQgY29uc3QgQ09UVE9OX01BUktFVF9TTFVNUDogRXZlbnRUZW1wbGF0ZSA9IHtcbiAgaWQ6ICdtYXJrZXRfc2x1bXAnLFxuICBidWlsZDogKCkgPT4gKHtcbiAgICBpZDogJ21hcmtldF9zbHVtcCcsXG4gICAgY2F0ZWdvcnk6ICdldmVudCcsXG4gICAgdGFnVGV4dDogJ0Jvc3RvbiBNYXJrZXQnLFxuICAgIHRpdGxlOiAnSW1wb3J0ZWQgQ2FsaWNvIFRyaWdnZXJzIGEgTWFya2V0IFNsdW1wJyxcbiAgICBib2R5OiBgQSBnbHV0IG9mIGltcG9ydGVkIGNsb3RoIGF0IHRoZSBCb3N0b24gd2hhcnZlcyBoYXMgcHVzaGVkIHdob2xlc2FsZSBwcmljZXMgZG93biBieSAyNSUgZm9yIHRoZSBuZXh0IDMgZGF5cy4gTWlsbCBvd25lcnMgYWNyb3NzIHRoZSB2YWxsZXkgYXJlIHRlbXB0ZWQgdG8gY3V0IHdhZ2VzLmAsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2Fic29yYl9zbHVtcCcsXG4gICAgICAgIGxhYmVsOiAnQWJzb3JiIHRoZSBTbHVtcCAmIFByb3RlY3QgV29ya2VyIFdhZ2VzJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJy0yNSUgY2xvdGggcHJpY2UgKDNkKSBcdTAwQjcgVW5yZXN0IC02JScsXG4gICAgICAgIHRvbmU6ICdtZWRpYXRlJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY3V0X3dhZ2VzX3NsdW1wJyxcbiAgICAgICAgbGFiZWw6ICdUcmltIFdhZ2VzIE9uZSBUaWVyIHRvIEd1YXJkIE1hcmdpbnMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnLTI1JSBjbG90aCBwcmljZSAoM2QpIFx1MDBCNyBMb3dlcnMgd2FnZSB0aWVyIFx1MDBCNyBVbnJlc3QgKzEyJScsXG4gICAgICAgIHRvbmU6ICdjcmFja2Rvd24nLFxuICAgICAgfSxcbiAgICBdLFxuICB9KSxcbn07XG5cbmV4cG9ydCBjb25zdCBFQVJMWV9GUk9TVDogRXZlbnRUZW1wbGF0ZSA9IHtcbiAgaWQ6ICdlYXJseV9mcm9zdCcsXG4gIGJ1aWxkOiAoKSA9PiAoe1xuICAgIGlkOiAnZWFybHlfZnJvc3QnLFxuICAgIGNhdGVnb3J5OiAnZXZlbnQnLFxuICAgIHRhZ1RleHQ6ICdXZWF0aGVyIEV2ZW50JyxcbiAgICB0aXRsZTogJ0Vhcmx5IE9jdG9iZXIgRnJvc3QgQ2hpbGxzIHRoZSBSb3dob3VzZXMnLFxuICAgIGJvZHk6IGBBIHNoYXJwIE5ldyBFbmdsYW5kIGZyb3N0IGhhcyBzd2VwdCBkb3duIHRoZSB2YWxsZXkgb3Zlcm5pZ2h0LiBUaGUgYm9hcmRpbmdob3VzZSBzdG92ZXMgcmVxdWlyZSBleHRyYSBjb3Jkd29vZCBhbmQgd2FybSBzdGV3IHRvIGtlZXAgdGhlIG1pbGwgd29ya2VycyBoZWFsdGh5LmAsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2V4dHJhX3dvb2QnLFxuICAgICAgICBsYWJlbDogJ1N0b2NrIEV4dHJhIENvcmR3b29kICYgV2FybSBCcm90aCAoLSQyOCknLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnLSQyOCBmdW5kcyBcdTAwQjcgVW5yZXN0IC04JSBcdTAwQjcgUHJldmVudHMgZnJvc3QgdW5yZXN0JyxcbiAgICAgICAgdG9uZTogJ21lZGlhdGUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyYXRpb25fY29hbCcsXG4gICAgICAgIGxhYmVsOiAnUmF0aW9uIEhlYXJ0aCBXb29kIGZvciAzIERheXMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnU2F2ZXMgZnVuZHMgXHUwMEI3IEZyb3N0IGNoaWxscyBib2FyZGluZ2hvdXNlcyAoKzMuNSB1bnJlc3QvZGF5IGZvciAzZCknLFxuICAgICAgICB0b25lOiAnY3JhY2tkb3duJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSksXG59O1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZU1vZGFsLFxuICBFbmRTdW1tYXJ5LFxuICBIb3VzaW5nVGllcixcbiAgU2NyZWVuU3RhdGUsXG4gIFNpbVNuYXBzaG90LFxuICBXYWdlVGllcixcbiAgV2F0ZXJGbG93TGV2ZWwsXG4gIFdvcmtkYXlIb3Vycyxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgQ09UVE9OX01BUktFVF9CT09NLFxuICBDT1RUT05fTUFSS0VUX1NMVU1QLFxuICBFQVJMWV9GUk9TVCxcbiAgTEVHSVNMQVRJVkVfSU5RVUlSWSxcbiAgUkVOVF9TVFJJS0VfU0lUSU4sXG4gIFJJVkVSX0RST1VHSFQsXG4gIFRFTl9IT1VSX1BFVElUSU9OLFxuICBUVVJOT1VUX1dBTEtPVVQsXG59IGZyb20gJy4uL2RhdGEvZXZlbnRzJztcblxuY29uc3QgTUFYX0RBWVMgPSAyMTtcbmNvbnN0IFFVT1RBX0JPTFRTID0gMTUwO1xuY29uc3QgQkFTRV9DTE9USF9QUklDRSA9IDguNTtcbmNvbnN0IFNFQ09ORFNfUEVSX0RBWSA9IDguNTtcbmNvbnN0IFNISUZUX1NUQVJUX0hPVVIgPSA1O1xuY29uc3QgQkFTRV9CT0xUU19QRVJfREFZID0gOS4wO1xuY29uc3QgTUlMTF9PVkVSSEVBRF9QRVJfREFZID0gODtcblxuY29uc3QgRkxPV19NVUxUID0gWzAuNjIsIDAuOTUsIDEuMjgsIDEuNThdIGFzIGNvbnN0O1xuY29uc3QgRkxPV19XRUFSID0gWzIuMiwgNS4yLCA5LjgsIDE1LjhdIGFzIGNvbnN0O1xuY29uc3QgRkxPV19VTlJFU1QgPSBbLTIuMCwgMC41LCA0LjIsIDguNV0gYXMgY29uc3Q7XG5cbmNvbnN0IEhPVVJTX1VOUkVTVDogUmVjb3JkPFdvcmtkYXlIb3VycywgbnVtYmVyPiA9IHtcbiAgMTA6IC01LjUsXG4gIDExOiAtMi4wLFxuICAxMjogMi4wLFxuICAxMzogNi4wLFxufTtcblxuY29uc3QgV0FHRV9DT1NUID0gWzE4LCAyNywgMzZdIGFzIGNvbnN0O1xuY29uc3QgV0FHRV9VTlJFU1QgPSBbNi41LCAtMS41LCAtNi4wXSBhcyBjb25zdDtcblxuY29uc3QgSE9VU0lOR19DT1NUID0gWzgsIDE4LCAzMF0gYXMgY29uc3Q7XG5jb25zdCBIT1VTSU5HX1VOUkVTVCA9IFs1LjUsIC0xLjUsIC01LjVdIGFzIGNvbnN0O1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gICdzdGF0ZS1jaGFuZ2UnOiAoc25hcDogU2ltU25hcHNob3QpID0+IHZvaWQ7XG4gICdzaGlmdC1iZWxsJzogKHR5cGU6ICdzdGFydCcgfCAnZW5kJykgPT4gdm9pZDtcbiAgJ2JvbHQtd292ZW4nOiAoY291bnQ6IG51bWJlcikgPT4gdm9pZDtcbiAgJ21vZGFsLW9wZW4nOiAobW9kYWw6IEFjdGl2ZU1vZGFsKSA9PiB2b2lkO1xuICAndG9hc3QnOiAobWVzc2FnZTogc3RyaW5nKSA9PiB2b2lkO1xuICAnc2Z4JzogKGtleTogc3RyaW5nKSA9PiB2b2lkO1xuICAnZ2FtZS1lbmQnOiAoc3VtbWFyeTogRW5kU3VtbWFyeSkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIE1pbGxTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBkYXkgPSAxO1xuICBwdWJsaWMgaG91ciA9IFNISUZUX1NUQVJUX0hPVVI7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcbiAgcHVibGljIHNwZWVkTXVsdGlwbGllcjogMSB8IDIgPSAxO1xuXG4gIHB1YmxpYyBmdW5kcyA9IDI2MDtcbiAgcHVibGljIGNsb3RoQm9sdHMgPSAwO1xuICBwdWJsaWMgdW5yZXN0ID0gMjI7XG4gIHB1YmxpYyBsb29tV2VhciA9IDg7XG5cbiAgcHVibGljIHdhdGVyRmxvdzogV2F0ZXJGbG93TGV2ZWwgPSAxO1xuICBwdWJsaWMgd29ya2RheUhvdXJzOiBXb3JrZGF5SG91cnMgPSAxMztcbiAgcHVibGljIHdhZ2VUaWVyOiBXYWdlVGllciA9IDE7XG4gIHB1YmxpYyBob3VzaW5nVGllcjogSG91c2luZ1RpZXIgPSAxO1xuXG4gIHB1YmxpYyBzdHJpa2VBY3RpdmUgPSBmYWxzZTtcbiAgcHVibGljIHN0cmlrZURheXNMZWZ0ID0gMDtcbiAgcHVibGljIHJlbnRTdHJpa2VBY3RpdmUgPSBmYWxzZTtcbiAgcHVibGljIHJlbnRTdHJpa2VEYXlzTGVmdCA9IDA7XG4gIHB1YmxpYyBkcm91Z2h0RGF5c0xlZnQgPSAwO1xuICBwdWJsaWMgZnJvc3REYXlzTGVmdCA9IDA7XG4gIHB1YmxpYyBtYXJrZXREYXlzTGVmdCA9IDA7XG4gIHB1YmxpYyBtYXJrZXRQcmljZU11bHQgPSAxO1xuXG4gIHB1YmxpYyBhY3RpdmVNb2RhbDogQWN0aXZlTW9kYWwgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGVuZFN1bW1hcnk6IEVuZFN1bW1hcnkgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHBldGl0aW9uc01lZGlhdGVkID0gMDtcbiAgcHJpdmF0ZSBjcmFja2Rvd25zVXNlZCA9IDA7XG4gIHByaXZhdGUgdGVuSG91clBldGl0aW9uU2hvd24gPSBmYWxzZTtcbiAgcHJpdmF0ZSBpbnF1aXJ5U2hvd24gPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0VHVybm91dERheSA9IC0zO1xuICBwcml2YXRlIGxhc3RSYW5kb21FdmVudERheSA9IDE7XG4gIHByaXZhdGUgdG90YWxIb3Vyc0xvZ2dlZCA9IDA7XG4gIHByaXZhdGUgZGF5c0xvZ2dlZCA9IDA7XG4gIHByaXZhdGUgcGFydGlhbEJvbHRzID0gMDtcbiAgcHJpdmF0ZSBwcmV2SW5TaGlmdCA9IHRydWU7XG4gIHByaXZhdGUgZXZlbnRSbmdTZWVkID0gMTgzNjtcbiAgcHJpdmF0ZSBlbWl0QWNjdW0gPSAwO1xuXG4gIHB1YmxpYyByZXNldChzdGFydFBsYXlpbmcgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gc3RhcnRQbGF5aW5nID8gJ3BsYXlpbmcnIDogJ3RpdGxlJztcbiAgICB0aGlzLmRheSA9IDE7XG4gICAgdGhpcy5ob3VyID0gU0hJRlRfU1RBUlRfSE9VUjtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gMTtcblxuICAgIHRoaXMuZnVuZHMgPSAyNjA7XG4gICAgdGhpcy5jbG90aEJvbHRzID0gMDtcbiAgICB0aGlzLnVucmVzdCA9IDIyO1xuICAgIHRoaXMubG9vbVdlYXIgPSA4O1xuXG4gICAgdGhpcy53YXRlckZsb3cgPSAxO1xuICAgIHRoaXMud29ya2RheUhvdXJzID0gMTM7XG4gICAgdGhpcy53YWdlVGllciA9IDE7XG4gICAgdGhpcy5ob3VzaW5nVGllciA9IDE7XG5cbiAgICB0aGlzLnN0cmlrZUFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuc3RyaWtlRGF5c0xlZnQgPSAwO1xuICAgIHRoaXMucmVudFN0cmlrZUFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMucmVudFN0cmlrZURheXNMZWZ0ID0gMDtcbiAgICB0aGlzLmRyb3VnaHREYXlzTGVmdCA9IDA7XG4gICAgdGhpcy5mcm9zdERheXNMZWZ0ID0gMDtcbiAgICB0aGlzLm1hcmtldERheXNMZWZ0ID0gMDtcbiAgICB0aGlzLm1hcmtldFByaWNlTXVsdCA9IDE7XG5cbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmVuZFN1bW1hcnkgPSBudWxsO1xuXG4gICAgdGhpcy5wZXRpdGlvbnNNZWRpYXRlZCA9IDA7XG4gICAgdGhpcy5jcmFja2Rvd25zVXNlZCA9IDA7XG4gICAgdGhpcy50ZW5Ib3VyUGV0aXRpb25TaG93biA9IGZhbHNlO1xuICAgIHRoaXMuaW5xdWlyeVNob3duID0gZmFsc2U7XG4gICAgdGhpcy5sYXN0VHVybm91dERheSA9IC0zO1xuICAgIHRoaXMubGFzdFJhbmRvbUV2ZW50RGF5ID0gMTtcbiAgICB0aGlzLnRvdGFsSG91cnNMb2dnZWQgPSAwO1xuICAgIHRoaXMuZGF5c0xvZ2dlZCA9IDA7XG4gICAgdGhpcy5wYXJ0aWFsQm9sdHMgPSAwO1xuICAgIHRoaXMucHJldkluU2hpZnQgPSB0cnVlO1xuICAgIHRoaXMuZXZlbnRSbmdTZWVkID0gMTgzNjtcbiAgICB0aGlzLmVtaXRBY2N1bSA9IDA7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5yZXNldCh0cnVlKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdiZWxsJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdBdXR1bW4gVGVybSBiZWdpbnMhIFdlYXZlIDE1MCBib2x0cyBpbiAyMSBkYXlzIHdoaWxlIGtlZXBpbmcgbGFib3IgcGVhY2UuJyk7XG4gIH1cblxuICBwdWJsaWMgc2V0V2F0ZXJGbG93KGxldmVsOiBXYXRlckZsb3dMZXZlbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLndhdGVyRmxvdyA9PT0gbGV2ZWwpIHJldHVybjtcbiAgICB0aGlzLndhdGVyRmxvdyA9IGxldmVsO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2UnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNldFdvcmtkYXlIb3Vycyhob3VyczogV29ya2RheUhvdXJzKTogdm9pZCB7XG4gICAgaWYgKHRoaXMud29ya2RheUhvdXJzID09PSBob3VycykgcmV0dXJuO1xuICAgIHRoaXMud29ya2RheUhvdXJzID0gaG91cnM7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICBpZiAoaG91cnMgPT09IDEwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJzEwLUhvdXIgV29ya2RheSBlbmFjdGVkIFx1MjAxNCB3b3JrZXJzIGNoZWVyIHRoZSBzaG9ydGVyIHNoaWZ0IScpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgc2V0V2FnZVRpZXIodGllcjogV2FnZVRpZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy53YWdlVGllciA9PT0gdGllcikgcmV0dXJuO1xuICAgIHRoaXMud2FnZVRpZXIgPSB0aWVyO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2UnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNldEhvdXNpbmdUaWVyKHRpZXI6IEhvdXNpbmdUaWVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaG91c2luZ1RpZXIgPT09IHRpZXIpIHJldHVybjtcbiAgICB0aGlzLmhvdXNpbmdUaWVyID0gdGllcjtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmFjdGl2ZU1vZGFsKSByZXR1cm47XG4gICAgdGhpcy5wYXVzZWQgPSAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlU3BlZWQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IHRoaXMuc3BlZWRNdWx0aXBsaWVyID09PSAxID8gMiA6IDE7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgcmVwYWlyTG9vbXMoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hY3RpdmVNb2RhbCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmxvb21XZWFyIDw9IDUgfHwgdGhpcy5mdW5kcyA8IDI1KSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5mdW5kcyAtPSAyNTtcbiAgICB0aGlzLmxvb21XZWFyID0gTWF0aC5tYXgoMCwgdGhpcy5sb29tV2VhciAtIDM1KTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdyZXBhaXInKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ01pbGx3cmlnaHRzIG9pbGVkIHRoZSBzcGluZGxlcyBhbmQgdGlnaHRlbmVkIGRyaXZlIGJlbHRzICgtMzUlIHdlYXIpLicpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRFZmZlY3RpdmVXYXRlckZsb3coKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5kcm91Z2h0RGF5c0xlZnQgPiAwID8gTWF0aC5taW4odGhpcy53YXRlckZsb3csIDEpIDogdGhpcy53YXRlckZsb3c7XG4gIH1cblxuICBwdWJsaWMgaXNJblNoaWZ0KCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGVuZEhvdXIgPSBTSElGVF9TVEFSVF9IT1VSICsgdGhpcy53b3JrZGF5SG91cnM7XG4gICAgcmV0dXJuIHRoaXMuaG91ciA+PSBTSElGVF9TVEFSVF9IT1VSICYmIHRoaXMuaG91ciA8IGVuZEhvdXI7XG4gIH1cblxuICBwdWJsaWMgZ2V0RGFpbHlCb2x0c0VzdGltYXRlKCk6IG51bWJlciB7XG4gICAgY29uc3QgZWZmRmxvdyA9IHRoaXMuZ2V0RWZmZWN0aXZlV2F0ZXJGbG93KCk7XG4gICAgY29uc3Qgd2VhclBlbmFsdHkgPSB0aGlzLmxvb21XZWFyID49IDc1ID8gMC42NSA6IHRoaXMubG9vbVdlYXIgPj0gNTAgPyAwLjg0IDogMS4wO1xuICAgIGNvbnN0IHN0cmlrZU11bHQgPSB0aGlzLnN0cmlrZUFjdGl2ZSA/IDAuMCA6IHRoaXMucmVudFN0cmlrZUFjdGl2ZSA/IDAuNjUgOiAxLjA7XG4gICAgY29uc3QgaG91cnNNdWx0ID0gdGhpcy53b3JrZGF5SG91cnMgLyAxMS41O1xuICAgIHJldHVybiBCQVNFX0JPTFRTX1BFUl9EQVkgKiBGTE9XX01VTFRbZWZmRmxvd10gKiBob3Vyc011bHQgKiB3ZWFyUGVuYWx0eSAqIHN0cmlrZU11bHQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0RGFpbHlOZXRFc3RpbWF0ZSgpOiBudW1iZXIge1xuICAgIGNvbnN0IGJvbHRzID0gdGhpcy5nZXREYWlseUJvbHRzRXN0aW1hdGUoKTtcbiAgICBjb25zdCByZXZlbnVlID0gYm9sdHMgKiBCQVNFX0NMT1RIX1BSSUNFICogdGhpcy5tYXJrZXRQcmljZU11bHQ7XG4gICAgY29uc3QgZXhwZW5zZXMgPSBXQUdFX0NPU1RbdGhpcy53YWdlVGllcl0gKyBIT1VTSU5HX0NPU1RbdGhpcy5ob3VzaW5nVGllcl0gKyBNSUxMX09WRVJIRUFEX1BFUl9EQVk7XG4gICAgcmV0dXJuIHJldmVudWUgLSBleHBlbnNlcztcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5hY3RpdmVNb2RhbCkgcmV0dXJuO1xuICAgIGNvbnN0IGNsYW1wZWREdCA9IE1hdGgubWluKGR0U2Vjb25kcywgMC4xKSAqIHRoaXMuc3BlZWRNdWx0aXBsaWVyO1xuICAgIGNvbnN0IGRheUZyYWN0aW9uID0gY2xhbXBlZER0IC8gU0VDT05EU19QRVJfREFZO1xuICAgIGNvbnN0IGhvdXJzRGVsdGEgPSBkYXlGcmFjdGlvbiAqIDI0O1xuXG4gICAgdGhpcy5ob3VyICs9IGhvdXJzRGVsdGE7XG5cbiAgICBjb25zdCBub3dJblNoaWZ0ID0gdGhpcy5pc0luU2hpZnQoKTtcbiAgICBpZiAobm93SW5TaGlmdCAmJiAhdGhpcy5wcmV2SW5TaGlmdCkge1xuICAgICAgdGhpcy5lbWl0KCdzaGlmdC1iZWxsJywgJ3N0YXJ0Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdiZWxsJyk7XG4gICAgfSBlbHNlIGlmICghbm93SW5TaGlmdCAmJiB0aGlzLnByZXZJblNoaWZ0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3NoaWZ0LWJlbGwnLCAnZW5kJyk7XG4gICAgfVxuICAgIHRoaXMucHJldkluU2hpZnQgPSBub3dJblNoaWZ0O1xuXG4gICAgLy8gQ29udGludW91cyBjbG90aCB3ZWF2aW5nIGR1cmluZyBhY3RpdmUgc2hpZnRcbiAgICBpZiAobm93SW5TaGlmdCAmJiAhdGhpcy5zdHJpa2VBY3RpdmUpIHtcbiAgICAgIGNvbnN0IGJvbHRzUGVyU2hpZnRIb3VyID0gdGhpcy5nZXREYWlseUJvbHRzRXN0aW1hdGUoKSAvIHRoaXMud29ya2RheUhvdXJzO1xuICAgICAgY29uc3QgcHJvZHVjZWQgPSBib2x0c1BlclNoaWZ0SG91ciAqIGhvdXJzRGVsdGE7XG4gICAgICB0aGlzLnBhcnRpYWxCb2x0cyArPSBwcm9kdWNlZDtcbiAgICAgIGlmICh0aGlzLnBhcnRpYWxCb2x0cyA+PSAxKSB7XG4gICAgICAgIGNvbnN0IHdob2xlID0gTWF0aC5mbG9vcih0aGlzLnBhcnRpYWxCb2x0cyk7XG4gICAgICAgIHRoaXMucGFydGlhbEJvbHRzIC09IHdob2xlO1xuICAgICAgICB0aGlzLmNsb3RoQm9sdHMgKz0gd2hvbGU7XG4gICAgICAgIGNvbnN0IHNhbGUgPSB3aG9sZSAqIEJBU0VfQ0xPVEhfUFJJQ0UgKiB0aGlzLm1hcmtldFByaWNlTXVsdDtcbiAgICAgICAgdGhpcy5mdW5kcyArPSBzYWxlO1xuICAgICAgICB0aGlzLmVtaXQoJ2JvbHQtd292ZW4nLCB3aG9sZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ29udGludW91cyB3ZWFyICYgdW5yZXN0IGRyaWZ0XG4gICAgY29uc3QgZWZmRmxvdyA9IHRoaXMuZ2V0RWZmZWN0aXZlV2F0ZXJGbG93KCk7XG4gICAgaWYgKG5vd0luU2hpZnQgJiYgIXRoaXMuc3RyaWtlQWN0aXZlKSB7XG4gICAgICB0aGlzLmxvb21XZWFyID0gTWF0aC5taW4oMTAwLCB0aGlzLmxvb21XZWFyICsgRkxPV19XRUFSW2VmZkZsb3ddICogKGhvdXJzRGVsdGEgLyB0aGlzLndvcmtkYXlIb3VycykpO1xuICAgIH1cblxuICAgIGNvbnN0IGRhaWx5VW5yZXN0RGVsdGEgPVxuICAgICAgRkxPV19VTlJFU1RbZWZmRmxvd10gK1xuICAgICAgSE9VUlNfVU5SRVNUW3RoaXMud29ya2RheUhvdXJzXSArXG4gICAgICBXQUdFX1VOUkVTVFt0aGlzLndhZ2VUaWVyXSArXG4gICAgICBIT1VTSU5HX1VOUkVTVFt0aGlzLmhvdXNpbmdUaWVyXSArXG4gICAgICAodGhpcy5sb29tV2VhciA+PSA3MCA/IDIuNSA6IDApICtcbiAgICAgICh0aGlzLmZyb3N0RGF5c0xlZnQgPiAwID8gMy41IDogMCk7XG5cbiAgICB0aGlzLnVucmVzdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy51bnJlc3QgKyBkYWlseVVucmVzdERlbHRhICogZGF5RnJhY3Rpb24pKTtcblxuICAgIC8vIERheSByb2xsb3ZlclxuICAgIGlmICh0aGlzLmhvdXIgPj0gMjQpIHtcbiAgICAgIHRoaXMuaG91ciAtPSAyNDtcbiAgICAgIHRoaXMub25FbmRPZkRheSgpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdEFjY3VtICs9IGNsYW1wZWREdDtcbiAgICBpZiAodGhpcy5lbWl0QWNjdW0gPj0gMC4xMikge1xuICAgICAgdGhpcy5lbWl0QWNjdW0gPSAwO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2UnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25FbmRPZkRheSgpOiB2b2lkIHtcbiAgICAvLyBQYXkgZGFpbHkgcGF5cm9sbCwgYm9hcmRpbmdob3VzZSB1cGtlZXAgJiBtaWxsIG92ZXJoZWFkXG4gICAgY29uc3QgZGFpbHlDb3N0ID0gV0FHRV9DT1NUW3RoaXMud2FnZVRpZXJdICsgSE9VU0lOR19DT1NUW3RoaXMuaG91c2luZ1RpZXJdICsgTUlMTF9PVkVSSEVBRF9QRVJfREFZO1xuICAgIHRoaXMuZnVuZHMgLT0gZGFpbHlDb3N0O1xuXG4gICAgdGhpcy50b3RhbEhvdXJzTG9nZ2VkICs9IHRoaXMud29ya2RheUhvdXJzO1xuICAgIHRoaXMuZGF5c0xvZ2dlZCArPSAxO1xuXG4gICAgLy8gVGljayBkb3duIHN0YXR1cyB0aW1lcnNcbiAgICBpZiAodGhpcy5zdHJpa2VEYXlzTGVmdCA+IDApIHtcbiAgICAgIHRoaXMuc3RyaWtlRGF5c0xlZnQgLT0gMTtcbiAgICAgIGlmICh0aGlzLnN0cmlrZURheXNMZWZ0ID09PSAwKSB7XG4gICAgICAgIHRoaXMuc3RyaWtlQWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnV29ya2VycyBoYXZlIHJldHVybmVkIHRvIHRoZSBtaWxsIGZsb29yLicpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5yZW50U3RyaWtlRGF5c0xlZnQgPiAwKSB7XG4gICAgICB0aGlzLnJlbnRTdHJpa2VEYXlzTGVmdCAtPSAxO1xuICAgICAgaWYgKHRoaXMucmVudFN0cmlrZURheXNMZWZ0ID09PSAwKSB7XG4gICAgICAgIHRoaXMucmVudFN0cmlrZUFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1RoZSBib2FyZGluZ2hvdXNlIHNpdC1pbiBoYXMgZGlzcGVyc2VkLicpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5kcm91Z2h0RGF5c0xlZnQgPiAwKSB7XG4gICAgICB0aGlzLmRyb3VnaHREYXlzTGVmdCAtPSAxO1xuICAgICAgaWYgKHRoaXMuZHJvdWdodERheXNMZWZ0ID09PSAwKSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQXV0dW1uIHJhaW5zIHJlc3RvcmVkIHRoZSBjYW5hbCB3YXRlciBmbG93IScpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5mcm9zdERheXNMZWZ0ID4gMCkge1xuICAgICAgdGhpcy5mcm9zdERheXNMZWZ0IC09IDE7XG4gICAgfVxuICAgIGlmICh0aGlzLm1hcmtldERheXNMZWZ0ID4gMCkge1xuICAgICAgdGhpcy5tYXJrZXREYXlzTGVmdCAtPSAxO1xuICAgICAgaWYgKHRoaXMubWFya2V0RGF5c0xlZnQgPT09IDApIHtcbiAgICAgICAgdGhpcy5tYXJrZXRQcmljZU11bHQgPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0Jvc3RvbiBjbG90aCBwcmljZXMgcmV0dXJuZWQgdG8gbm9ybWFsLicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENoZWNrIGxvc3MgY29uZGl0aW9ucyBmaXJzdFxuICAgIGlmICh0aGlzLmZ1bmRzIDwgLTEyMCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgJ01pbGwgSW5zb2x2ZW5jeScsXG4gICAgICAgICdIZWF2eSBkZWJ0cyBmb3JjZWQgdGhlIE1pbGxicm9vayBUZXh0aWxlIENvbXBhbnkgdG8gY2xvc2UgaXRzIHNsdWljZSBnYXRlcyBiZWZvcmUgdGhlIGVuZCBvZiB0aGUgc2Vhc29uLidcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudW5yZXN0ID49IDk4KSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAnVG93bi1XaWRlIEdlbmVyYWwgVHVybi1PdXQnLFxuICAgICAgICAnVW5jaGVja2VkIGZhdGlndWUgYW5kIGhhcnNoIG1pbGwgcG9saWNpZXMgc3BhcmtlZCBhIHRvd24td2lkZSBnZW5lcmFsIHN0cmlrZS4gVGhlIHNwaW5kbGVzIHN0YW5kIHNpbGVudCBhY3Jvc3MgTWlsbGJyb29rLidcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgc2Vhc29uIGNvbXBsZXRpb25cbiAgICBpZiAodGhpcy5kYXkgPj0gTUFYX0RBWVMpIHtcbiAgICAgIGlmICh0aGlzLmNsb3RoQm9sdHMgPj0gUVVPVEFfQk9MVFMgJiYgdGhpcy5mdW5kcyA+PSAwKSB7XG4gICAgICAgIGNvbnN0IGF2Z0hvdXJzID0gdGhpcy5kYXlzTG9nZ2VkID4gMCA/IHRoaXMudG90YWxIb3Vyc0xvZ2dlZCAvIHRoaXMuZGF5c0xvZ2dlZCA6IHRoaXMud29ya2RheUhvdXJzO1xuICAgICAgICBpZiAodGhpcy53b3JrZGF5SG91cnMgPT09IDEwICYmIHRoaXMudW5yZXN0IDw9IDM1ICYmIHRoaXMuY3JhY2tkb3duc1VzZWQgPT09IDApIHtcbiAgICAgICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICAgICB0cnVlLFxuICAgICAgICAgICAgJ01vZGVsIE1pbGwgVG93biBvZiBOZXcgRW5nbGFuZCcsXG4gICAgICAgICAgICBgWW91IG1ldCB0aGUgJHtRVU9UQV9CT0xUU30tYm9sdCBxdW90YSwga2VwdCB0aGUgbGVkZ2VyIHNvbHZlbnQsIGFuZCBlbmFjdGVkIHRoZSBoaXN0b3JpYyAxMC1ob3VyIHdvcmtkYXkgdGhyb3VnaCBwZWFjZWZ1bCBtZWRpYXRpb24uYFxuICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy51bnJlc3QgPD0gNjApIHtcbiAgICAgICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICAgICB0cnVlLFxuICAgICAgICAgICAgJ0JhbGFuY2VkIFRvd24gTWVkaWF0b3InLFxuICAgICAgICAgICAgYE1pbGxicm9vayBjb21wbGV0ZWQgaXRzIGF1dHVtbiB0ZXJtIHdpdGggJHt0aGlzLmNsb3RoQm9sdHN9IGJvbHRzIHdvdmVuIGFuZCAkJHtNYXRoLnJvdW5kKHRoaXMuZnVuZHMpfSBpbiB0cmVhc3VyeSB3aGlsZSBrZWVwaW5nIGxhYm9yIHRlbnNpb25zIG1hbmFnZWFibGUgKGF2ZyAke2F2Z0hvdXJzLnRvRml4ZWQoMSl9aCBzaGlmdCkuYFxuICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICAgICdQcm9maXQgT3ZlciBQZWFjZScsXG4gICAgICAgICAgICBgWW91IG1ldCB0aGUgJHtRVU9UQV9CT0xUU30tYm9sdCBxdW90YSwgeWV0IGJpdHRlciB1bnJlc3QgYW5kIGNyYWNrZG93bnMgaGF2ZSBsZWZ0IE1pbGxicm9vaydzIGJvYXJkaW5naG91c2VzIHJlc3RsZXNzIGZvciBzcHJpbmcuYFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAnQXV0dW1uIFF1b3RhIE1pc3NlZCcsXG4gICAgICAgICAgYEJ5IERheSAyMSwgTWlsbGJyb29rIHdvdmUgJHt0aGlzLmNsb3RoQm9sdHN9IG9mIHRoZSAke1FVT1RBX0JPTFRTfSByZXF1aXJlZCBjbG90aCBib2x0cyAoVHJlYXN1cnk6ICQke01hdGgucm91bmQodGhpcy5mdW5kcyl9KS4gQm9zdG9uIG1lcmNoYW50cyBjYW5jZWxsZWQgbmV4dCBzZWFzb24ncyBjb250cmFjdC5gXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5kYXkgKz0gMTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5jaGVja1RyaWdnZXJzKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2UnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIC8vIERldGVybWluaXN0aWMgTENHIGZvciByZXByb2R1Y2libGUgcGxheXRlc3RpbmdcbiAgICB0aGlzLmV2ZW50Um5nU2VlZCA9ICh0aGlzLmV2ZW50Um5nU2VlZCAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ldmVudFJuZ1NlZWQgLyA0Mjk0OTY3Mjk2O1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1RyaWdnZXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHtcbiAgICAgIHdvcmtkYXlIb3VyczogdGhpcy53b3JrZGF5SG91cnMsXG4gICAgICB1bnJlc3Q6IHRoaXMudW5yZXN0LFxuICAgICAgbG9vbVdlYXI6IHRoaXMubG9vbVdlYXIsXG4gICAgICBob3VzaW5nVGllcjogdGhpcy5ob3VzaW5nVGllcixcbiAgICAgIHdhZ2VUaWVyOiB0aGlzLndhZ2VUaWVyLFxuICAgICAgZnVuZHM6IHRoaXMuZnVuZHMsXG4gICAgfTtcblxuICAgIC8vIDEuIEhpZ2ggdW5yZXN0IHRyaWdnZXJzIGEgQ291cnR5YXJkIFR1cm4tT3V0IVxuICAgIGlmICh0aGlzLnVucmVzdCA+PSA2OCAmJiAhdGhpcy5zdHJpa2VBY3RpdmUgJiYgdGhpcy5kYXkgLSB0aGlzLmxhc3RUdXJub3V0RGF5ID49IDQpIHtcbiAgICAgIHRoaXMubGFzdFR1cm5vdXREYXkgPSB0aGlzLmRheTtcbiAgICAgIHRoaXMuc3RyaWtlQWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RyaWtlRGF5c0xlZnQgPSAyO1xuICAgICAgdGhpcy5vcGVuTW9kYWwoVFVSTk9VVF9XQUxLT1VULmJ1aWxkKGN0eCksICdzdHJpa2UnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAyLiBEYXkgNTogSGlzdG9yaWMgMTAtSG91ciBXb3JrZGF5IFBldGl0aW9uIChpZiBzdGlsbCA+IDEwaClcbiAgICBpZiAodGhpcy5kYXkgPT09IDUgJiYgIXRoaXMudGVuSG91clBldGl0aW9uU2hvd24gJiYgdGhpcy53b3JrZGF5SG91cnMgPiAxMCkge1xuICAgICAgdGhpcy50ZW5Ib3VyUGV0aXRpb25TaG93biA9IHRydWU7XG4gICAgICB0aGlzLm9wZW5Nb2RhbChURU5fSE9VUl9QRVRJVElPTi5idWlsZChjdHgpLCAnZXZlbnQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAzLiBEYXkgMTM6IExlZ2lzbGF0aXZlIEZhY3RvcnktSG91ciBJbnF1aXJ5XG4gICAgaWYgKHRoaXMuZGF5ID09PSAxMyAmJiAhdGhpcy5pbnF1aXJ5U2hvd24pIHtcbiAgICAgIHRoaXMuaW5xdWlyeVNob3duID0gdHJ1ZTtcbiAgICAgIHRoaXMub3Blbk1vZGFsKExFR0lTTEFUSVZFX0lOUVVJUlkuYnVpbGQoY3R4KSwgJ2V2ZW50Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNC4gUGVyaW9kaWMgSGlzdG9yaWNhbCBFdmVudHMgKERheXMgMywgOCwgMTEsIDE2LCAxOSlcbiAgICBpZiAodGhpcy5kYXkgLSB0aGlzLmxhc3RSYW5kb21FdmVudERheSA+PSAzICYmICh0aGlzLmRheSA9PT0gMyB8fCB0aGlzLmRheSA9PT0gOCB8fCB0aGlzLmRheSA9PT0gMTEgfHwgdGhpcy5kYXkgPT09IDE2IHx8IHRoaXMuZGF5ID09PSAxOCkpIHtcbiAgICAgIHRoaXMubGFzdFJhbmRvbUV2ZW50RGF5ID0gdGhpcy5kYXk7XG4gICAgICBjb25zdCByb2xsID0gdGhpcy5uZXh0UmFuZCgpO1xuICAgICAgaWYgKHRoaXMuZGF5ID09PSA4IHx8IChyb2xsIDwgMC4zMCAmJiB0aGlzLmRyb3VnaHREYXlzTGVmdCA9PT0gMCkpIHtcbiAgICAgICAgdGhpcy5vcGVuTW9kYWwoUklWRVJfRFJPVUdIVC5idWlsZChjdHgpLCAnZXZlbnQnKTtcbiAgICAgIH0gZWxzZSBpZiAocm9sbCA8IDAuNTUpIHtcbiAgICAgICAgdGhpcy5vcGVuTW9kYWwoQ09UVE9OX01BUktFVF9CT09NLmJ1aWxkKGN0eCksICdldmVudCcpO1xuICAgICAgfSBlbHNlIGlmIChyb2xsIDwgMC43OCkge1xuICAgICAgICB0aGlzLm9wZW5Nb2RhbChDT1RUT05fTUFSS0VUX1NMVU1QLmJ1aWxkKGN0eCksICdldmVudCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5vcGVuTW9kYWwoRUFSTFlfRlJPU1QuYnVpbGQoY3R4KSwgJ2V2ZW50Jyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvcGVuTW9kYWwobW9kYWw6IEFjdGl2ZU1vZGFsLCBzZnhLZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSBtb2RhbDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsIHNmeEtleSk7XG4gICAgdGhpcy5lbWl0KCdtb2RhbC1vcGVuJywgbW9kYWwpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlTW9kYWwoY2hvaWNlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVNb2RhbCkgcmV0dXJuO1xuICAgIGNvbnN0IG1vZGFsSWQgPSB0aGlzLmFjdGl2ZU1vZGFsLmlkO1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSBudWxsO1xuXG4gICAgbGV0IHRyaWdnZXJSZW50U3RyaWtlID0gZmFsc2U7XG5cbiAgICBpZiAobW9kYWxJZCA9PT0gJ3Rlbl9ob3VyX3BldGl0aW9uJykge1xuICAgICAgaWYgKGNob2ljZUlkID09PSAnZW5hY3RfMTBoJykge1xuICAgICAgICB0aGlzLndvcmtkYXlIb3VycyA9IDEwO1xuICAgICAgICB0aGlzLnVucmVzdCA9IE1hdGgubWF4KDAsIHRoaXMudW5yZXN0IC0gMjIpO1xuICAgICAgICB0aGlzLnBldGl0aW9uc01lZGlhdGVkICs9IDE7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnMTAtSG91ciBXb3JrZGF5IHNpZ25lZCBpbnRvIHRoZSBNaWxsYnJvb2sgY2hhcnRlciEnKTtcbiAgICAgIH0gZWxzZSBpZiAoY2hvaWNlSWQgPT09ICdjb21wcm9taXNlXzExaCcpIHtcbiAgICAgICAgdGhpcy53b3JrZGF5SG91cnMgPSBNYXRoLm1pbih0aGlzLndvcmtkYXlIb3VycywgMTEpIGFzIFdvcmtkYXlIb3VycztcbiAgICAgICAgdGhpcy5mdW5kcyAtPSAyNTtcbiAgICAgICAgdGhpcy51bnJlc3QgPSBNYXRoLm1heCgwLCB0aGlzLnVucmVzdCAtIDExKTtcbiAgICAgICAgdGhpcy5wZXRpdGlvbnNNZWRpYXRlZCArPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1dvcmtkYXkgcmVkdWNlZCB0byAxMSBob3VycyB3aXRoIGFuIGFmdGVybm9vbiB0ZWEgc3RpcGVuZC4nKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZnVuZHMgKz0gMjA7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnVucmVzdCArIDE2KTtcbiAgICAgICAgdGhpcy5jcmFja2Rvd25zVXNlZCArPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1BldGl0aW9uIHJlamVjdGVkIFx1MjAxNCByZXNlbnRtZW50IGJyZXdzIGluIHRoZSBib2FyZGluZ2hvdXNlcy4nKTtcbiAgICAgICAgaWYgKHRoaXMudW5yZXN0ID49IDU1KSB0cmlnZ2VyUmVudFN0cmlrZSA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChtb2RhbElkID09PSAndHVybm91dF93YWxrb3V0Jykge1xuICAgICAgaWYgKGNob2ljZUlkID09PSAnbWVkaWF0ZV90dXJub3V0Jykge1xuICAgICAgICB0aGlzLnN0cmlrZUFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLnN0cmlrZURheXNMZWZ0ID0gMDtcbiAgICAgICAgdGhpcy53b3JrZGF5SG91cnMgPSBNYXRoLm1heCgxMCwgdGhpcy53b3JrZGF5SG91cnMgLSAxKSBhcyBXb3JrZGF5SG91cnM7XG4gICAgICAgIHRoaXMud2FnZVRpZXIgPSBNYXRoLm1pbigyLCB0aGlzLndhZ2VUaWVyICsgMSkgYXMgV2FnZVRpZXI7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSAyNCk7XG4gICAgICAgIHRoaXMucGV0aXRpb25zTWVkaWF0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdUdXJuLW91dCBwZWFjZWZ1bGx5IHJlc29sdmVkISBXb3JrZXJzIHJldHVybiB0byB0aGUgbG9vbXMuJyk7XG4gICAgICB9IGVsc2UgaWYgKGNob2ljZUlkID09PSAnYm9udXNfdHVybm91dCcpIHtcbiAgICAgICAgdGhpcy5zdHJpa2VBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdHJpa2VEYXlzTGVmdCA9IDA7XG4gICAgICAgIHRoaXMuZnVuZHMgLT0gNDU7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSAxNCk7XG4gICAgICAgIHRoaXMucGV0aXRpb25zTWVkaWF0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdSZWxpZWYgYm9udXMgcGFpZDsgdGhlIHdlYXZlcnMgcmVzdW1lIHRoZWlyIHNoaWZ0cy4nKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RyaWtlQWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuc3RyaWtlRGF5c0xlZnQgPSAwO1xuICAgICAgICB0aGlzLmZ1bmRzICs9IDI1O1xuICAgICAgICB0aGlzLnVucmVzdCA9IE1hdGgubWluKDEwMCwgdGhpcy51bnJlc3QgKyAxOCk7XG4gICAgICAgIHRoaXMuY3JhY2tkb3duc1VzZWQgKz0gMTtcbiAgICAgICAgdHJpZ2dlclJlbnRTdHJpa2UgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobW9kYWxJZCA9PT0gJ3JlbnRfc3RyaWtlX3NpdGluJykge1xuICAgICAgaWYgKGNob2ljZUlkID09PSAnd2FpdmVfZmluZXMnKSB7XG4gICAgICAgIHRoaXMucmVudFN0cmlrZUFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLnJlbnRTdHJpa2VEYXlzTGVmdCA9IDA7XG4gICAgICAgIHRoaXMuZnVuZHMgLT0gNDA7XG4gICAgICAgIHRoaXMuaG91c2luZ1RpZXIgPSBNYXRoLm1pbigyLCB0aGlzLmhvdXNpbmdUaWVyICsgMSkgYXMgSG91c2luZ1RpZXI7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSAyNSk7XG4gICAgICAgIHRoaXMucGV0aXRpb25zTWVkaWF0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdGaW5lcyByZXBlYWxlZCAmIGJvYXJkaW5naG91c2UgZmFyZSB1cGdyYWRlZC4gU2l0LWluIGVuZGVkIScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5yZW50U3RyaWtlQWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5yZW50U3RyaWtlRGF5c0xlZnQgPSAyO1xuICAgICAgICB0aGlzLnVucmVzdCA9IE1hdGgubWluKDEwMCwgdGhpcy51bnJlc3QgKyAxNCk7XG4gICAgICAgIHRoaXMuY3JhY2tkb3duc1VzZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdCb2FyZGluZ2hvdXNlIHNpdC1pbiBjb250aW51ZXMgKC0zNSUgbWlsbCBvdXRwdXQgZm9yIDIgZGF5cykuJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChtb2RhbElkID09PSAnbGVnaXNsYXRpdmVfaW5xdWlyeScpIHtcbiAgICAgIGlmIChjaG9pY2VJZCA9PT0gJ2FjY2VwdF9jb21tZW5kYXRpb24nKSB7XG4gICAgICAgIHRoaXMuZnVuZHMgKz0gNTU7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSAxMik7XG4gICAgICAgIHRoaXMucGV0aXRpb25zTWVkaWF0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdTdGF0ZSBjb21tZW5kYXRpb24gYXdhcmRlZCAoKyQ1NSBjaXZpYyBncmFudCkhJyk7XG4gICAgICB9IGVsc2UgaWYgKGNob2ljZUlkID09PSAncmVmb3JtX3BsZWRnZScpIHtcbiAgICAgICAgdGhpcy53b3JrZGF5SG91cnMgPSBNYXRoLm1pbih0aGlzLndvcmtkYXlIb3VycywgMTEpIGFzIFdvcmtkYXlIb3VycztcbiAgICAgICAgdGhpcy5mdW5kcyAtPSAzMDtcbiAgICAgICAgdGhpcy5sb29tV2VhciA9IE1hdGgubWF4KDAsIHRoaXMubG9vbVdlYXIgLSAyNSk7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSAxNCk7XG4gICAgICAgIHRoaXMucGV0aXRpb25zTWVkaWF0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdSZWZvcm0gcGxlZGdlIGZpbGVkIHdpdGggdGhlIHN0YXRlIGxlZ2lzbGF0dXJlLicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5mdW5kcyAtPSA2MDtcbiAgICAgICAgdGhpcy51bnJlc3QgPSBNYXRoLm1pbigxMDAsIHRoaXMudW5yZXN0ICsgNik7XG4gICAgICAgIHRoaXMuY3JhY2tkb3duc1VzZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdQYWlkICQ2MCBzdGF0ZSBsYWJvciBwZW5hbHR5LicpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobW9kYWxJZCA9PT0gJ3JpdmVyX2Ryb3VnaHQnKSB7XG4gICAgICBpZiAoY2hvaWNlSWQgPT09ICdhZGFwdF9kcm91Z2h0Jykge1xuICAgICAgICB0aGlzLmRyb3VnaHREYXlzTGVmdCA9IDM7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSA2KTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdSaXZlciBkcm91Z2h0IGNhcHMgd2F0ZXJ3aGVlbCBzcGVlZCBmb3IgMyBkYXlzLicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5mdW5kcyAtPSAzNTtcbiAgICAgICAgdGhpcy5kcm91Z2h0RGF5c0xlZnQgPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0NhbmFsIGRyZWRnZXJzIGNsZWFyZWQgdGhlIHNsdWljZSBcdTIwMTQgZHJvdWdodCBsaW1pdGVkIHRvIDEgZGF5LicpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobW9kYWxJZCA9PT0gJ21hcmtldF9ib29tJykge1xuICAgICAgdGhpcy5tYXJrZXREYXlzTGVmdCA9IDM7XG4gICAgICB0aGlzLm1hcmtldFByaWNlTXVsdCA9IDEuMztcbiAgICAgIGlmIChjaG9pY2VJZCA9PT0gJ3NoYXJlX2Jvb20nKSB7XG4gICAgICAgIHRoaXMuZnVuZHMgLT0gMjA7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSAxMCk7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQm9zdG9uIGJvb20gKCszMCUgY2xvdGggcHJpY2UpIFx1MjAxNCB3ZWF2ZXJzIGFwcHJlY2lhdGUgdGhlIGJvbnVzIScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy51bnJlc3QgPSBNYXRoLm1pbigxMDAsIHRoaXMudW5yZXN0ICsgNCk7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQm9zdG9uIGJvb20gYWN0aXZlICgrMzAlIGNsb3RoIHByaWNlIGZvciAzIGRheXMpLicpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobW9kYWxJZCA9PT0gJ21hcmtldF9zbHVtcCcpIHtcbiAgICAgIHRoaXMubWFya2V0RGF5c0xlZnQgPSAzO1xuICAgICAgdGhpcy5tYXJrZXRQcmljZU11bHQgPSAwLjc1O1xuICAgICAgaWYgKGNob2ljZUlkID09PSAnYWJzb3JiX3NsdW1wJykge1xuICAgICAgICB0aGlzLnVucmVzdCA9IE1hdGgubWF4KDAsIHRoaXMudW5yZXN0IC0gNik7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnV2FnZXMgcHJvdGVjdGVkIHRocm91Z2ggdGhlIEJvc3RvbiBtYXJrZXQgc2x1bXAuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLndhZ2VUaWVyID0gTWF0aC5tYXgoMCwgdGhpcy53YWdlVGllciAtIDEpIGFzIFdhZ2VUaWVyO1xuICAgICAgICB0aGlzLnVucmVzdCA9IE1hdGgubWluKDEwMCwgdGhpcy51bnJlc3QgKyAxMik7XG4gICAgICAgIHRoaXMuY3JhY2tkb3duc1VzZWQgKz0gMTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdXYWdlcyB0cmltbWVkIGR1cmluZyB0aGUgc2x1bXAgXHUyMDE0IHVucmVzdCByaXNlcy4nKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG1vZGFsSWQgPT09ICdlYXJseV9mcm9zdCcpIHtcbiAgICAgIGlmIChjaG9pY2VJZCA9PT0gJ2V4dHJhX3dvb2QnKSB7XG4gICAgICAgIHRoaXMuZnVuZHMgLT0gMjg7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3QgLSA4KTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdXYXJtIGhlYXJ0aHMgYW5kIGhvdCBzdGV3IGtlZXAgc3Bpcml0cyBicmlnaHQhJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmZyb3N0RGF5c0xlZnQgPSAzO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1JhdGlvbmVkIHdvb2QgbGVhdmVzIGJvYXJkaW5naG91c2VzIGNoaWxseSBmb3IgMyBkYXlzLicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG5cbiAgICBpZiAodHJpZ2dlclJlbnRTdHJpa2UpIHtcbiAgICAgIHRoaXMucmVudFN0cmlrZUFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLnJlbnRTdHJpa2VEYXlzTGVmdCA9IDI7XG4gICAgICB0aGlzLm9wZW5Nb2RhbChcbiAgICAgICAgUkVOVF9TVFJJS0VfU0lUSU4uYnVpbGQoe1xuICAgICAgICAgIHdvcmtkYXlIb3VyczogdGhpcy53b3JrZGF5SG91cnMsXG4gICAgICAgICAgdW5yZXN0OiB0aGlzLnVucmVzdCxcbiAgICAgICAgICBsb29tV2VhcjogdGhpcy5sb29tV2VhcixcbiAgICAgICAgICBob3VzaW5nVGllcjogdGhpcy5ob3VzaW5nVGllcixcbiAgICAgICAgICB3YWdlVGllcjogdGhpcy53YWdlVGllcixcbiAgICAgICAgICBmdW5kczogdGhpcy5mdW5kcyxcbiAgICAgICAgfSksXG4gICAgICAgICdzdHJpa2UnXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoR2FtZSh2aWN0b3J5OiBib29sZWFuLCB2ZXJkaWN0VGl0bGU6IHN0cmluZywgdmVyZGljdEJvZHk6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbnVsbDtcbiAgICBjb25zdCBhdmdIb3VycyA9IHRoaXMuZGF5c0xvZ2dlZCA+IDAgPyB0aGlzLnRvdGFsSG91cnNMb2dnZWQgLyB0aGlzLmRheXNMb2dnZWQgOiB0aGlzLndvcmtkYXlIb3VycztcbiAgICB0aGlzLmVuZFN1bW1hcnkgPSB7XG4gICAgICB2aWN0b3J5LFxuICAgICAgdmVyZGljdFRpdGxlLFxuICAgICAgdmVyZGljdEJvZHksXG4gICAgICBkYXlzQ29tcGxldGVkOiB0aGlzLmRheSxcbiAgICAgIGNsb3RoQm9sdHM6IHRoaXMuY2xvdGhCb2x0cyxcbiAgICAgIHF1b3RhQm9sdHM6IFFVT1RBX0JPTFRTLFxuICAgICAgZnVuZHM6IE1hdGgucm91bmQodGhpcy5mdW5kcyksXG4gICAgICB1bnJlc3Q6IE1hdGgucm91bmQodGhpcy51bnJlc3QpLFxuICAgICAgYXZnV29ya2RheUhvdXJzOiBOdW1iZXIoYXZnSG91cnMudG9GaXhlZCgxKSksXG4gICAgICBwZXRpdGlvbnNNZWRpYXRlZDogdGhpcy5wZXRpdGlvbnNNZWRpYXRlZCxcbiAgICAgIGNyYWNrZG93bnNVc2VkOiB0aGlzLmNyYWNrZG93bnNVc2VkLFxuICAgICAgdGVuSG91ckVuYWN0ZWQ6IHRoaXMud29ya2RheUhvdXJzID09PSAxMCxcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgdmljdG9yeSA/ICdiZWxsJyA6ICdzdHJpa2UnKTtcbiAgICB0aGlzLmVtaXQoJ2dhbWUtZW5kJywgdGhpcy5lbmRTdW1tYXJ5KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogU2ltU25hcHNob3Qge1xuICAgIGNvbnN0IHNjb3JlID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5yb3VuZCh0aGlzLmNsb3RoQm9sdHMgKiAxMCArIE1hdGgubWF4KDAsIHRoaXMuZnVuZHMpICsgKDEwMCAtIHRoaXMudW5yZXN0KSAqIDIpXG4gICAgKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIGRheTogdGhpcy5kYXksXG4gICAgICBtYXhEYXlzOiBNQVhfREFZUyxcbiAgICAgIGhvdXI6IHRoaXMuaG91cixcbiAgICAgIGluU2hpZnQ6IHRoaXMuaXNJblNoaWZ0KCksXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiB0aGlzLnNwZWVkTXVsdGlwbGllcixcbiAgICAgIGZ1bmRzOiBNYXRoLnJvdW5kKHRoaXMuZnVuZHMpLFxuICAgICAgY2xvdGhCb2x0czogdGhpcy5jbG90aEJvbHRzLFxuICAgICAgcXVvdGFCb2x0czogUVVPVEFfQk9MVFMsXG4gICAgICBjbG90aFByaWNlOiBOdW1iZXIoKEJBU0VfQ0xPVEhfUFJJQ0UgKiB0aGlzLm1hcmtldFByaWNlTXVsdCkudG9GaXhlZCgyKSksXG4gICAgICBkYWlseU5ldEVzdGltYXRlOiBNYXRoLnJvdW5kKHRoaXMuZ2V0RGFpbHlOZXRFc3RpbWF0ZSgpKSxcbiAgICAgIGRhaWx5Qm9sdHNFc3RpbWF0ZTogTnVtYmVyKHRoaXMuZ2V0RGFpbHlCb2x0c0VzdGltYXRlKCkudG9GaXhlZCgxKSksXG4gICAgICB1bnJlc3Q6IE1hdGgucm91bmQodGhpcy51bnJlc3QpLFxuICAgICAgbG9vbVdlYXI6IE1hdGgucm91bmQodGhpcy5sb29tV2VhciksXG4gICAgICB3YXRlckZsb3c6IHRoaXMud2F0ZXJGbG93LFxuICAgICAgZWZmZWN0aXZlV2F0ZXJGbG93OiB0aGlzLmdldEVmZmVjdGl2ZVdhdGVyRmxvdygpLFxuICAgICAgd29ya2RheUhvdXJzOiB0aGlzLndvcmtkYXlIb3VycyxcbiAgICAgIHdhZ2VUaWVyOiB0aGlzLndhZ2VUaWVyLFxuICAgICAgaG91c2luZ1RpZXI6IHRoaXMuaG91c2luZ1RpZXIsXG4gICAgICBzdHJpa2VBY3RpdmU6IHRoaXMuc3RyaWtlQWN0aXZlLFxuICAgICAgc3RyaWtlRGF5c0xlZnQ6IHRoaXMuc3RyaWtlRGF5c0xlZnQsXG4gICAgICByZW50U3RyaWtlQWN0aXZlOiB0aGlzLnJlbnRTdHJpa2VBY3RpdmUsXG4gICAgICByZW50U3RyaWtlRGF5c0xlZnQ6IHRoaXMucmVudFN0cmlrZURheXNMZWZ0LFxuICAgICAgZHJvdWdodERheXNMZWZ0OiB0aGlzLmRyb3VnaHREYXlzTGVmdCxcbiAgICAgIGZyb3N0RGF5c0xlZnQ6IHRoaXMuZnJvc3REYXlzTGVmdCxcbiAgICAgIG1hcmtldERheXNMZWZ0OiB0aGlzLm1hcmtldERheXNMZWZ0LFxuICAgICAgbWFya2V0UHJpY2VNdWx0OiB0aGlzLm1hcmtldFByaWNlTXVsdCxcbiAgICAgIGFjdGl2ZU1vZGFsOiB0aGlzLmFjdGl2ZU1vZGFsLFxuICAgICAgZW5kU3VtbWFyeTogdGhpcy5lbmRTdW1tYXJ5LFxuICAgICAgc2NvcmUsXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB0eXBlIHsgTWlsbFNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW0vc2ltdWxhdGlvbic7XG5cbmludGVyZmFjZSBXb3JrZXJBZ2VudCB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBob21lWDogbnVtYmVyO1xuICBob21lWTogbnVtYmVyO1xuICB3b3JrWDogbnVtYmVyO1xuICB3b3JrWTogbnVtYmVyO1xuICBwcm90ZXN0WDogbnVtYmVyO1xuICBwcm90ZXN0WTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFJpcHBsZU1vdGUge1xuICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICB0OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGxhbmU6ICdyaXZlcicgfCAnY2FuYWwnO1xufVxuXG5pbnRlcmZhY2UgU21va2VQdWZmIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmNvbnN0IFdPUkxEX1cgPSAyMDQ4O1xuY29uc3QgV09STERfSCA9IDEwMjQ7XG5cbmV4cG9ydCBjbGFzcyBNaWxsVG93blNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBNaWxsU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBvbkhpZ2hsaWdodENhcmQ/OiAoY2FyZElkOiBzdHJpbmcpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSB3YXRlcndoZWVsITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGxvb21zOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIGxvb21CYXNlWTogbnVtYmVyW10gPSBbXTtcbiAgcHJpdmF0ZSBib2FyZGluZ2hvdXNlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSB3b3JrZXJzOiBXb3JrZXJBZ2VudFtdID0gW107XG4gIHByaXZhdGUgcmlwcGxlczogUmlwcGxlTW90ZVtdID0gW107XG4gIHByaXZhdGUgc21va2VQdWZmczogU21va2VQdWZmW10gPSBbXTtcbiAgcHJpdmF0ZSBwcm90ZXN0QmFubmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBwcm90ZXN0QmFubmVyVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGR1c2tPdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBmbG9hdGluZ1RleHRzOiBBcnJheTx7IHRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0OyB2eTogbnVtYmVyOyBsaWZlOiBudW1iZXIgfT4gPSBbXTtcblxuICBwcml2YXRlIHNpbVRpbWUgPSAwO1xuICBwcml2YXRlIHNtb2tlVGltZXIgPSAwO1xuICBwcml2YXRlIGxvb21TZnhUaW1lciA9IDA7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ01pbGxUb3duU2NlbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltdWxhdGlvbihzaW06IE1pbGxTaW11bGF0aW9uLCBvbkhpZ2hsaWdodENhcmQ/OiAoY2FyZElkOiBzdHJpbmcpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uSGlnaGxpZ2h0Q2FyZCA9IG9uSGlnaGxpZ2h0Q2FyZDtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfdG93bicsICdhc3NldHMvYmFja2dyb3VuZHMvbWlsbF90b3duX2JnLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWlsbF9idWlsZGluZycsICdhc3NldHMvc3ByaXRlcy9taWxsX2J1aWxkaW5nLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2F0ZXJ3aGVlbCcsICdhc3NldHMvc3ByaXRlcy93YXRlcndoZWVsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbG9vbScsICdhc3NldHMvc3ByaXRlcy9sb29tLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYm9hcmRpbmdob3VzZScsICdhc3NldHMvc3ByaXRlcy9ib2FyZGluZ2hvdXNlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd29ya2VyJywgJ2Fzc2V0cy9zcHJpdGVzL3dvcmtlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dvcmtlcl9wcm90ZXN0JywgJ2Fzc2V0cy9zcHJpdGVzL3dvcmtlcl9wcm90ZXN0LnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmxvb21zID0gW107XG4gICAgdGhpcy5sb29tQmFzZVkgPSBbXTtcbiAgICB0aGlzLmJvYXJkaW5naG91c2VzID0gW107XG4gICAgdGhpcy53b3JrZXJzID0gW107XG4gICAgdGhpcy5yaXBwbGVzID0gW107XG4gICAgdGhpcy5zbW9rZVB1ZmZzID0gW107XG4gICAgdGhpcy5mbG9hdGluZ1RleHRzID0gW107XG4gICAgdGhpcy5zaW1UaW1lID0gMDtcbiAgICB0aGlzLnNtb2tlVGltZXIgPSAwO1xuICAgIHRoaXMubG9vbVNmeFRpbWVyID0gMDtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgdGVycmFpbiBtYXBcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmltYWdlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgJ2JnX3Rvd24nKS5zZXRPcmlnaW4oMC41KTtcbiAgICBiZy5zZXREaXNwbGF5U2l6ZShXT1JMRF9XLCBXT1JMRF9IKTtcbiAgICBiZy5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIEFuaW1hdGVkIHJpdmVyICYgY2FuYWwgd2F0ZXIgcmlwcGxlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjg7IGkrKykge1xuICAgICAgY29uc3QgbGFuZSA9IGkgPCAxOCA/ICdyaXZlcicgOiAnY2FuYWwnO1xuICAgICAgY29uc3QgdyA9IGxhbmUgPT09ICdyaXZlcicgPyBQaGFzZXIuTWF0aC5CZXR3ZWVuKDE2LCAzNikgOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDEwLCAyMCk7XG4gICAgICBjb25zdCBoID0gbGFuZSA9PT0gJ3JpdmVyJyA/IDUgOiA0O1xuICAgICAgY29uc3QgZ2Z4ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCAwLCB3LCBoLCAweGRmZjFmNywgbGFuZSA9PT0gJ3JpdmVyJyA/IDAuMzYgOiAwLjQ4KTtcbiAgICAgIGdmeC5zZXRSb3RhdGlvbigtMS4xMik7XG4gICAgICBnZnguc2V0RGVwdGgoMik7XG4gICAgICB0aGlzLnJpcHBsZXMucHVzaCh7XG4gICAgICAgIGdmeCxcbiAgICAgICAgdDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgc3BlZWQ6IDAuMDggKyBNYXRoLnJhbmRvbSgpICogMC4wNixcbiAgICAgICAgbGFuZSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDMuIFdhdGVyd2hlZWwgbW91bnRlZCBpbiB0aGUgc3RvbmUgbWlsbHJhY2UgY2FuYWwgYmVzaWRlIHRoZSBzbHVpY2UgZ2F0ZVxuICAgIHRoaXMud2F0ZXJ3aGVlbCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoNTU1LCA1NTgsICd3YXRlcndoZWVsJylcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldFNjYWxlKDAuNzIpXG4gICAgICAuc2V0RGVwdGgoMTIpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgdGhpcy53YXRlcndoZWVsLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMucHVsc2VTcHJpdGUodGhpcy53YXRlcndoZWVsKTtcbiAgICAgIHRoaXMub25IaWdobGlnaHRDYXJkPy4oJ2NhcmQtZmxvdycpO1xuICAgIH0pO1xuXG4gICAgLy8gNC4gUmVkIEJyaWNrIE1pbGwgQnVpbGRpbmcgKGN1dGF3YXkgaW50ZXJpb3IpIHJpZ2h0IG5leHQgdG8gdGhlIGNhbmFsXG4gICAgY29uc3QgbWlsbCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoODgwLCA0ODUsICdtaWxsX2J1aWxkaW5nJylcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldFNjYWxlKDAuOTUpXG4gICAgICAuc2V0RGVwdGgoMTApXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgbWlsbC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnB1bHNlU3ByaXRlKG1pbGwpO1xuICAgICAgdGhpcy5vbkhpZ2hsaWdodENhcmQ/LignY2FyZC1ob3VycycpO1xuICAgIH0pO1xuXG4gICAgLy8gNS4gU2l4IFBvd2VyIExvb21zIGluc2lkZSB0aGUgY3V0YXdheSBvYWsgbWlsbCBmbG9vclxuICAgIGNvbnN0IGxvb21Qb3NpdGlvbnM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgICAgWzc5NSwgNDU1XSxcbiAgICAgIFs4ODUsIDQzNV0sXG4gICAgICBbOTc1LCA0MTVdLFxuICAgICAgWzgxNSwgNTU1XSxcbiAgICAgIFs5MDUsIDUzNV0sXG4gICAgICBbOTk1LCA1MTVdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbbHgsIGx5XSBvZiBsb29tUG9zaXRpb25zKSB7XG4gICAgICBjb25zdCBsb29tID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGx4LCBseSwgJ2xvb20nKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC43KVxuICAgICAgICAuc2V0U2NhbGUoMC4zMilcbiAgICAgICAgLnNldERlcHRoKDE0ICsgTWF0aC5yb3VuZChseSAvIDUwKSlcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGxvb20ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnB1bHNlU3ByaXRlKGxvb20pO1xuICAgICAgICB0aGlzLm9uSGlnaGxpZ2h0Q2FyZD8uKCdjYXJkLWZsb3cnKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5sb29tcy5wdXNoKGxvb20pO1xuICAgICAgdGhpcy5sb29tQmFzZVkucHVzaChseSk7XG4gICAgfVxuXG4gICAgLy8gNi4gVGhyZWUgV29ya2VyIEJvYXJkaW5naG91c2VzIG5lYXRseSBwbGFjZWQgb24gdGhlIDMgcmlnaHQtc2lkZSBncmFzcyBwbG90c1xuICAgIGNvbnN0IGhvdXNlUG9zaXRpb25zOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICAgIFsxNjUwLCAyNzVdLFxuICAgICAgWzE2NTUsIDUyMF0sXG4gICAgICBbMTY1NSwgNzY1XSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgW2h4LCBoeV0gb2YgaG91c2VQb3NpdGlvbnMpIHtcbiAgICAgIGNvbnN0IGhvdXNlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGh4LCBoeSwgJ2JvYXJkaW5naG91c2UnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC42NSlcbiAgICAgICAgLnNldFNjYWxlKDAuNzIpXG4gICAgICAgIC5zZXREZXB0aCgxNSArIE1hdGgucm91bmQoaHkgLyA2MCkpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBob3VzZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMucHVsc2VTcHJpdGUoaG91c2UpO1xuICAgICAgICB0aGlzLm9uSGlnaGxpZ2h0Q2FyZD8uKCdjYXJkLWhvdXNpbmcnKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5ib2FyZGluZ2hvdXNlcy5wdXNoKGhvdXNlKTtcbiAgICB9XG5cbiAgICAvLyA3LiBUZW4gTWlsbCBXb3JrZXJzIHdhbGtpbmcgYmV0d2VlbiBib2FyZGluZ2hvdXNlcywgbG9vbXMsIGFuZCBjb3VydHlhcmQgcHJvdGVzdHNcbiAgICBjb25zdCBwcm90ZXN0U3BvdHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgICAgWzExNTUsIDQ1MF0sXG4gICAgICBbMTIxNSwgNDk1XSxcbiAgICAgIFsxMTc1LCA1NTBdLFxuICAgICAgWzEyNDUsIDU0MF0sXG4gICAgICBbMTEzMCwgNjAwXSxcbiAgICAgIFsxMjAwLCA2MjVdLFxuICAgICAgWzEyNjUsIDYwMF0sXG4gICAgICBbMTMxMCwgNTIwXSxcbiAgICAgIFsxMjg1LCA0NTVdLFxuICAgICAgWzEyMjUsIDQyMF0sXG4gICAgXTtcbiAgICBjb25zdCB3b3JrU3BvdHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgICAgWzgxNSwgNDgwXSxcbiAgICAgIFs5MDUsIDQ2MF0sXG4gICAgICBbOTk1LCA0NDBdLFxuICAgICAgWzgzNSwgNTgwXSxcbiAgICAgIFs5MjUsIDU2MF0sXG4gICAgICBbMTAxNSwgNTQwXSxcbiAgICAgIFsxMDcwLCA1MTVdLFxuICAgICAgWzExMTAsIDU3NV0sXG4gICAgICBbNzYwLCA1MjVdLFxuICAgICAgWzEwNDUsIDQ3MF0sXG4gICAgXTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTA7IGkrKykge1xuICAgICAgY29uc3QgaG91c2UgPSBob3VzZVBvc2l0aW9uc1tpICUgaG91c2VQb3NpdGlvbnMubGVuZ3RoXTtcbiAgICAgIGNvbnN0IGhvbWVYID0gaG91c2VbMF0gLSAxMTUgKyAoaSAlIDMpICogMjY7XG4gICAgICBjb25zdCBob21lWSA9IGhvdXNlWzFdICsgNTUgKyAoKGkgKiAxNykgJSAzNik7XG4gICAgICBjb25zdCBiYXNlU2NhbGUgPSAwLjM0O1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGhvbWVYLCBob21lWSwgJ3dvcmtlcicpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjkyKVxuICAgICAgICAuc2V0U2NhbGUoYmFzZVNjYWxlKVxuICAgICAgICAuc2V0RGVwdGgoMzApO1xuXG4gICAgICB0aGlzLndvcmtlcnMucHVzaCh7XG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgaG9tZVgsXG4gICAgICAgIGhvbWVZLFxuICAgICAgICB3b3JrWDogd29ya1Nwb3RzW2ldWzBdLFxuICAgICAgICB3b3JrWTogd29ya1Nwb3RzW2ldWzFdLFxuICAgICAgICBwcm90ZXN0WDogcHJvdGVzdFNwb3RzW2ldWzBdLFxuICAgICAgICBwcm90ZXN0WTogcHJvdGVzdFNwb3RzW2ldWzFdLFxuICAgICAgICBwaGFzZTogaSAqIDAuNyxcbiAgICAgICAgc3BlZWQ6IDk1ICsgKGkgJSA0KSAqIDE0LFxuICAgICAgICBiYXNlU2NhbGUsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA4LiBDb3VydHlhcmQgUHJvdGVzdCBCYW5uZXIgKHZpc2libGUgZHVyaW5nIFR1cm4tT3V0IG9yIFJlbnQgU3RyaWtlKVxuICAgIGNvbnN0IGJhbm5lckJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDI2MCwgNDIsIDB4OGYzNTI0LCAwLjk0KS5zZXRTdHJva2VTdHlsZSgzLCAweGRmYmE2YSk7XG4gICAgdGhpcy5wcm90ZXN0QmFubmVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnVFVSTi1PVVQ6IDEwIEhPVVJTIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY2ZTgnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLnByb3Rlc3RCYW5uZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMTIxNSwgMzc1LCBbYmFubmVyQmcsIHRoaXMucHJvdGVzdEJhbm5lclRleHRdKTtcbiAgICB0aGlzLnByb3Rlc3RCYW5uZXIuc2V0RGVwdGgoNTUpO1xuICAgIHRoaXMucHJvdGVzdEJhbm5lci5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIDkuIFN1YnRsZSB3YXJtIGRhd24vZHVzayBsaWdodGluZyB0aW50IG92ZXIgdGhlIHRvd25cbiAgICB0aGlzLmR1c2tPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoV09STERfVyAvIDIsIFdPUkxEX0ggLyAyLCBXT1JMRF9XLCBXT1JMRF9ILCAweDJhMWMzNiwgMClcbiAgICAgIC5zZXREZXB0aCg2MCk7XG5cbiAgICAvLyBMaXN0ZW4gdG8gY2xvdGggYm9sdCBldmVudHMgZm9yIGZsb2F0aW5nICsxIEJvbHQgLyArJCBjYWxsb3V0c1xuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zaW0ub24oJ2JvbHQtd292ZW4nLCB0aGlzLm9uQm9sdFdvdmVuLCB0aGlzKTtcbiAgICB9XG5cbiAgICAvLyBSZXNwb25zaXZlIGNhbWVyYSBmcmFtaW5nXG4gICAgdGhpcy5maXRDYW1lcmEoKTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLmZpdENhbWVyYSgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICAgIHRoaXMuc2ltLm9mZignYm9sdC13b3ZlbicsIHRoaXMub25Cb2x0V292ZW4sIHRoaXMpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmaXRDYW1lcmEoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGggfHwgd2luZG93LmlubmVyV2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodCB8fCB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgLy8gQ292ZXItZml0IHNsaWdodGx5IHpvb21lZCBzbyB0aGUgZnVsbCB0b3duIGNvdXJ0eWFyZCwgY2FuYWwsIGFuZCBib2FyZGluZ2hvdXNlcyBzdGF5IGZyYW1lZCBjbGVhbmx5XG4gICAgY29uc3Qgc2NhbGVYID0gdncgLyBXT1JMRF9XO1xuICAgIGNvbnN0IHNjYWxlWSA9IHZoIC8gV09STERfSDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIGNhbS5jZW50ZXJPbihXT1JMRF9XICogMC41MiwgV09STERfSCAqIDAuNTEpO1xuICB9XG5cbiAgcHJpdmF0ZSBwdWxzZVNwcml0ZSh0YXJnZXQ6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSk6IHZvaWQge1xuICAgIGNvbnN0IHN4ID0gdGFyZ2V0LnNjYWxlWDtcbiAgICBjb25zdCBzeSA9IHRhcmdldC5zY2FsZVk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRhcmdldCxcbiAgICAgIHNjYWxlWDogc3ggKiAxLjA1LFxuICAgICAgc2NhbGVZOiBzeSAqIDEuMDUsXG4gICAgICBkdXJhdGlvbjogOTAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIG9uQm9sdFdvdmVuKGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2NlbmUuaXNBY3RpdmUoKSkgcmV0dXJuO1xuICAgIGNvbnN0IHggPSA5MDAgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC03NSwgNzUpO1xuICAgIGNvbnN0IHkgPSA0MzAgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0yNSwgMjUpO1xuICAgIGNvbnN0IHByaWNlID0gTWF0aC5yb3VuZChjb3VudCAqIHRoaXMuc2ltLmdldFNuYXBzaG90KCkuY2xvdGhQcmljZSk7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIGArJHtjb3VudH0gQm9sdCBcdTAwQjcgKyQke3ByaWNlfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY2ZGUnLFxuICAgICAgICBzdHJva2U6ICcjM2EyMjEwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDcwKTtcbiAgICB0aGlzLmZsb2F0aW5nVGV4dHMucHVzaCh7IHRleHQ6IHR4dCwgdnk6IC0zOCwgbGlmZTogMS4xIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuc2ltVGltZSArPSBkdDtcblxuICAgIC8vIFN0ZXAgc2ltdWxhdGlvbiBpZiBhY3RpdmVcbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIH1cblxuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbT8uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzbmFwPy5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBjb25zdCBlZmZGbG93ID0gc25hcCA/IHNuYXAuZWZmZWN0aXZlV2F0ZXJGbG93IDogMTtcbiAgICBjb25zdCBpblNoaWZ0ID0gc25hcCA/IHNuYXAuaW5TaGlmdCA6IHRydWU7XG4gICAgY29uc3QgcHJvdGVzdGluZyA9IHNuYXAgPyBzbmFwLnN0cmlrZUFjdGl2ZSB8fCBzbmFwLnJlbnRTdHJpa2VBY3RpdmUgOiBmYWxzZTtcbiAgICBjb25zdCBsb29tc1J1bm5pbmcgPSAoIXNuYXAgfHwgKGluU2hpZnQgJiYgIXNuYXAuc3RyaWtlQWN0aXZlKSkgJiYgKCFzbmFwIHx8ICFzbmFwLnBhdXNlZCk7XG4gICAgY29uc3QgZmxvd0ZhY3RvciA9IFswLjU1LCAxLjAsIDEuNTUsIDIuMTVdW2VmZkZsb3ddID8/IDEuMDtcblxuICAgIC8vIDEuIEFuaW1hdGUgcml2ZXIgJiBjYW5hbCByaXBwbGVzIGZsb3dpbmcgdG9wLXJpZ2h0IHRvIGJvdHRvbS1sZWZ0IGFsb25nIHRoZSBkaWFnb25hbCBjaGFubmVsXG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMucmlwcGxlcykge1xuICAgICAgY29uc3QgcmF0ZSA9IHIuc3BlZWQgKiAoci5sYW5lID09PSAnY2FuYWwnID8gZmxvd0ZhY3RvciA6IDAuODUgKyBmbG93RmFjdG9yICogMC4yNSk7XG4gICAgICByLnQgPSAoci50ICsgZHQgKiByYXRlKSAlIDE7XG4gICAgICBpZiAoci5sYW5lID09PSAncml2ZXInKSB7XG4gICAgICAgIGNvbnN0IGJhc2VYID0gNTMwIC0gci50ICogNDMwO1xuICAgICAgICBjb25zdCBiYXNlWSA9IDIwICsgci50ICogOTgwO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBNYXRoLnNpbihyLnQgKiAxNCArIHIuc3BlZWQgKiA0MCkgKiA0ODtcbiAgICAgICAgci5nZnguc2V0UG9zaXRpb24oYmFzZVggKyBqaXR0ZXIsIGJhc2VZKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGJhc2VYID0gNzY1IC0gci50ICogNDIwO1xuICAgICAgICBjb25zdCBiYXNlWSA9IDIwICsgci50ICogOTgwO1xuICAgICAgICByLmdmeC5zZXRQb3NpdGlvbihiYXNlWCwgYmFzZVkpO1xuICAgICAgfVxuICAgICAgci5nZnguc2V0QWxwaGEoc25hcCAmJiBzbmFwLmRyb3VnaHREYXlzTGVmdCA+IDAgPyAwLjE4IDogci5sYW5lID09PSAnY2FuYWwnID8gMC41IDogMC4zNCk7XG4gICAgfVxuXG4gICAgLy8gMi4gUm90YXRlIHdhdGVyd2hlZWwgc21vb3RobHlcbiAgICBpZiAodGhpcy53YXRlcndoZWVsICYmICghc25hcCB8fCAhc25hcC5wYXVzZWQpKSB7XG4gICAgICBjb25zdCB3aGVlbFNwZWVkID0gKHNuYXA/LmRyb3VnaHREYXlzTGVmdCA/IDAuNDUgOiAxLjApICogZmxvd0ZhY3RvciAqIDEuMTU7XG4gICAgICB0aGlzLndhdGVyd2hlZWwucm90YXRpb24gKz0gZHQgKiB3aGVlbFNwZWVkO1xuICAgIH1cblxuICAgIC8vIDMuIEFuaW1hdGUgbG9vbXMgKHJoeXRobWljIHNodXR0bGUgY2xhY2sgdmlicmF0aW9uKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5sb29tcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgbG9vbSA9IHRoaXMubG9vbXNbaV07XG4gICAgICBpZiAobG9vbXNSdW5uaW5nKSB7XG4gICAgICAgIGNvbnN0IGZyZXEgPSA5ICsgZWZmRmxvdyAqIDU7XG4gICAgICAgIGNvbnN0IGFtcCA9IDEuNiArIGVmZkZsb3cgKiAwLjg7XG4gICAgICAgIGxvb20ueSA9IHRoaXMubG9vbUJhc2VZW2ldICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogZnJlcSArIGkgKiAxLjQpICogYW1wO1xuICAgICAgICBpZiAoc25hcCAmJiBzbmFwLmxvb21XZWFyID49IDY1KSB7XG4gICAgICAgICAgbG9vbS5zZXRUaW50KDB4ZmZiZmEzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBsb29tLmNsZWFyVGludCgpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsb29tLnkgPSB0aGlzLmxvb21CYXNlWVtpXTtcbiAgICAgICAgbG9vbS5jbGVhclRpbnQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgcGVyaW9kaWMgbG9vbSBjbGFjayBhdWRpbyB3aGVuIHBsYXlpbmcgYW5kIHJ1bm5pbmdcbiAgICBpZiAoaXNQbGF5aW5nICYmIGxvb21zUnVubmluZyAmJiAhc25hcC5hY3RpdmVNb2RhbCkge1xuICAgICAgdGhpcy5sb29tU2Z4VGltZXIgKz0gZHQgKiBmbG93RmFjdG9yO1xuICAgICAgaWYgKHRoaXMubG9vbVNmeFRpbWVyID49IDIuMikge1xuICAgICAgICB0aGlzLmxvb21TZnhUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuc2ltLmVtaXQoJ3NmeCcsICdsb29tJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gU21va2UgcHVmZnMgZnJvbSBib2FyZGluZ2hvdXNlIGNoaW1uZXlzIChjb3p5IHdoaXRlIHdoZW4gd2VsbC1rZXB0KSAmIGhvdCBsb29tcyAoZGFyayBncmF5IHdoZW4gd29ybilcbiAgICB0aGlzLnNtb2tlVGltZXIgKz0gZHQ7XG4gICAgaWYgKHRoaXMuc21va2VUaW1lciA+PSAwLjM1KSB7XG4gICAgICB0aGlzLnNtb2tlVGltZXIgPSAwO1xuICAgICAgY29uc3QgaG91c2luZ0dvb2QgPSAhc25hcCB8fCBzbmFwLmhvdXNpbmdUaWVyID49IDE7XG4gICAgICBpZiAoaG91c2luZ0dvb2QgJiYgdGhpcy5ib2FyZGluZ2hvdXNlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IGJoID0gdGhpcy5ib2FyZGluZ2hvdXNlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiB0aGlzLmJvYXJkaW5naG91c2VzLmxlbmd0aCldO1xuICAgICAgICBjb25zdCBwdWZmID0gdGhpcy5hZGQuY2lyY2xlKGJoLnggLSAxOCwgYmgueSAtIDExMCwgNywgMHhmNmYwZTQsIDAuNDIpLnNldERlcHRoKDQ1KTtcbiAgICAgICAgdGhpcy5zbW9rZVB1ZmZzLnB1c2goe1xuICAgICAgICAgIGdmeDogcHVmZixcbiAgICAgICAgICB4OiBwdWZmLngsXG4gICAgICAgICAgeTogcHVmZi55LFxuICAgICAgICAgIHZ4OiAxMCArIE1hdGgucmFuZG9tKCkgKiA4LFxuICAgICAgICAgIHZ5OiAtMjIgLSBNYXRoLnJhbmRvbSgpICogMTAsXG4gICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICBtYXhMaWZlOiAyLjIsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgaWYgKHNuYXAgJiYgc25hcC5sb29tV2VhciA+PSA1NSAmJiBsb29tc1J1bm5pbmcpIHtcbiAgICAgICAgY29uc3QgbCA9IHRoaXMubG9vbXNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogdGhpcy5sb29tcy5sZW5ndGgpXTtcbiAgICAgICAgY29uc3QgcHVmZiA9IHRoaXMuYWRkLmNpcmNsZShsLngsIGwueSAtIDI1LCA2LCAweDVjNGEzZSwgMC41KS5zZXREZXB0aCg0NSk7XG4gICAgICAgIHRoaXMuc21va2VQdWZmcy5wdXNoKHtcbiAgICAgICAgICBnZng6IHB1ZmYsXG4gICAgICAgICAgeDogcHVmZi54LFxuICAgICAgICAgIHk6IHB1ZmYueSxcbiAgICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTQsXG4gICAgICAgICAgdnk6IC0yOCxcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IDEuNCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc21va2VQdWZmcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMuc21va2VQdWZmc1tpXTtcbiAgICAgIHAubGlmZSArPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPj0gcC5tYXhMaWZlKSB7XG4gICAgICAgIHAuZ2Z4LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zbW9rZVB1ZmZzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgICAgIGNvbnN0IGZyYWMgPSBwLmxpZmUgLyBwLm1heExpZmU7XG4gICAgICAgIHAuZ2Z4LnNldFBvc2l0aW9uKHAueCwgcC55KTtcbiAgICAgICAgcC5nZnguc2V0U2NhbGUoMSArIGZyYWMgKiAxLjQpO1xuICAgICAgICBwLmdmeC5zZXRBbHBoYSgwLjQ1ICogKDEgLSBmcmFjKSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gTW92ZSBtaWxsIHdvcmtlcnMgYmV0d2VlbiBib2FyZGluZ2hvdXNlcywgbWlsbCBsb29tcywgYW5kIGNvdXJ0eWFyZCBwcm90ZXN0c1xuICAgIGNvbnN0IHdhbnRQcm90ZXN0ID0gcHJvdGVzdGluZztcbiAgICBjb25zdCB3YW50V29yayA9ICF3YW50UHJvdGVzdCAmJiBpblNoaWZ0O1xuXG4gICAgZm9yIChjb25zdCB3IG9mIHRoaXMud29ya2Vycykge1xuICAgICAgY29uc3QgdGFyZ2V0WCA9IHdhbnRQcm90ZXN0ID8gdy5wcm90ZXN0WCA6IHdhbnRXb3JrID8gdy53b3JrWCA6IHcuaG9tZVg7XG4gICAgICBjb25zdCB0YXJnZXRZID0gd2FudFByb3Rlc3QgPyB3LnByb3Rlc3RZIDogd2FudFdvcmsgPyB3LndvcmtZIDogdy5ob21lWTtcblxuICAgICAgY29uc3QgZHggPSB0YXJnZXRYIC0gdy5zcHJpdGUueDtcbiAgICAgIGNvbnN0IGR5ID0gdGFyZ2V0WSAtIHcuc3ByaXRlLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuXG4gICAgICBjb25zdCBkZXNpcmVkVGV4ID0gd2FudFByb3Rlc3QgPyAnd29ya2VyX3Byb3Rlc3QnIDogJ3dvcmtlcic7XG4gICAgICBpZiAody5zcHJpdGUudGV4dHVyZS5rZXkgIT09IGRlc2lyZWRUZXgpIHtcbiAgICAgICAgdy5zcHJpdGUuc2V0VGV4dHVyZShkZXNpcmVkVGV4KTtcbiAgICAgIH1cblxuICAgICAgaWYgKGRpc3QgPiA0KSB7XG4gICAgICAgIGNvbnN0IHN0ZXAgPSBNYXRoLm1pbihkaXN0LCB3LnNwZWVkICogZHQgKiAoc25hcD8uc3BlZWRNdWx0aXBsaWVyID8/IDEpKTtcbiAgICAgICAgdy5zcHJpdGUueCArPSAoZHggLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgIHcuc3ByaXRlLnkgKz0gKGR5IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgICB3LnNwcml0ZS5zZXRGbGlwWChkeCA8IC0yKTtcbiAgICAgICAgY29uc3QgYm9iID0gTWF0aC5hYnMoTWF0aC5zaW4odGhpcy5zaW1UaW1lICogOCArIHcucGhhc2UpKSAqIDM7XG4gICAgICAgIHcuc3ByaXRlLnNldFNjYWxlKHcuYmFzZVNjYWxlLCB3LmJhc2VTY2FsZSAqICgxICsgYm9iICogMC4wMTIpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmICh3YW50UHJvdGVzdCkge1xuICAgICAgICAgIGNvbnN0IGNoYW50Qm9iID0gTWF0aC5hYnMoTWF0aC5zaW4odGhpcy5zaW1UaW1lICogNS41ICsgdy5waGFzZSkpICogMC4wNDtcbiAgICAgICAgICB3LnNwcml0ZS5zZXRTY2FsZSh3LmJhc2VTY2FsZSwgdy5iYXNlU2NhbGUgKiAoMSArIGNoYW50Qm9iKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdy5zcHJpdGUuc2V0U2NhbGUody5iYXNlU2NhbGUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB3LnNwcml0ZS5zZXREZXB0aCgyMCArIE1hdGgucm91bmQody5zcHJpdGUueSAvIDI1KSk7XG4gICAgfVxuXG4gICAgLy8gNi4gUHJvdGVzdCBiYW5uZXIgdmlzaWJpbGl0eVxuICAgIGlmICh0aGlzLnByb3Rlc3RCYW5uZXIpIHtcbiAgICAgIHRoaXMucHJvdGVzdEJhbm5lci5zZXRWaXNpYmxlKHdhbnRQcm90ZXN0KTtcbiAgICAgIGlmICh3YW50UHJvdGVzdCkge1xuICAgICAgICB0aGlzLnByb3Rlc3RCYW5uZXJUZXh0LnNldFRleHQoXG4gICAgICAgICAgc25hcD8ucmVudFN0cmlrZUFjdGl2ZSA/ICdSRU5UIFNUUklLRSBcdTAwQjcgU0lULUlOIScgOiAnVFVSTi1PVVQ6IDEwIEhPVVJTISdcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5wcm90ZXN0QmFubmVyLnkgPSAzNzUgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAzLjUpICogNDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBEdXNrIC8gZGF3biB3YXJtIHRpbnQgdGllZCB0byBjbG9ja3dvcmsgaG91clxuICAgIGlmICh0aGlzLmR1c2tPdmVybGF5ICYmIHNuYXApIHtcbiAgICAgIGNvbnN0IGggPSBzbmFwLmhvdXI7XG4gICAgICBsZXQgYWxwaGEgPSAwO1xuICAgICAgaWYgKGggPCA2KSBhbHBoYSA9ICg2IC0gaCkgKiAwLjA0NTtcbiAgICAgIGVsc2UgaWYgKGggPiAxOCkgYWxwaGEgPSBNYXRoLm1pbigwLjI4LCAoaCAtIDE4KSAqIDAuMDQ1KTtcbiAgICAgIHRoaXMuZHVza092ZXJsYXkuc2V0QWxwaGEoYWxwaGEpO1xuICAgIH1cblxuICAgIC8vIDguIEZsb2F0aW5nIGNsb3RoIGJvbHQgcG9wdXBzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZmxvYXRpbmdUZXh0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgZnQgPSB0aGlzLmZsb2F0aW5nVGV4dHNbaV07XG4gICAgICBmdC5saWZlIC09IGR0O1xuICAgICAgaWYgKGZ0LmxpZmUgPD0gMCkge1xuICAgICAgICBmdC50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5mbG9hdGluZ1RleHRzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGZ0LnRleHQueSArPSBmdC52eSAqIGR0O1xuICAgICAgICBmdC50ZXh0LnNldEFscGhhKE1hdGgubWluKDEsIGZ0LmxpZmUgKiAxLjQpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEFjdGl2ZU1vZGFsLCBFbmRTdW1tYXJ5LCBIb3VzaW5nVGllciwgU2ltU25hcHNob3QsIFdhZ2VUaWVyLCBXYXRlckZsb3dMZXZlbCwgV29ya2RheUhvdXJzIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBNaWxsU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcblxuY29uc3QgRkxPV19MQUJFTFMgPSBbJ0xvdycsICdTdGVhZHknLCAnQnJpc2snLCAnTWF4J10gYXMgY29uc3Q7XG5jb25zdCBXQUdFX0xBQkVMUyA9IFsnJDEuNTAvZCcsICckMi4yNS9kJywgJyQzLjAwL2QnXSBhcyBjb25zdDtcbmNvbnN0IEhPVVNJTkdfTEFCRUxTID0gWydTcGFydGFuIFx1MDBCNyAkOC9kJywgJ0RlY2VudCBcdTAwQjcgJDE4L2QnLCAnV2FybSBcdTAwQjcgJDMwL2QnXSBhcyBjb25zdDtcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogTWlsbFNpbXVsYXRpb247XG4gIHByaXZhdGUgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgaHVkQm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20nKSE7XG4gIHByaXZhdGUgbW9kYWxPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgbW9kYWxDb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWNvbnRlbnQnKSE7XG5cbiAgcHJpdmF0ZSBlbEZ1bmRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mdW5kcycpITtcbiAgcHJpdmF0ZSBlbE5ldCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbmV0JykhO1xuICBwcml2YXRlIGVsQm9sdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvbHRzJykhO1xuICBwcml2YXRlIGVsUmF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcmF0ZScpITtcbiAgcHJpdmF0ZSBlbERheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF5JykhO1xuICBwcml2YXRlIGVsVGltZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZScpITtcbiAgcHJpdmF0ZSBlbENsb2NrSGFuZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbG9jay1oYW5kJykhO1xuICBwcml2YXRlIGVsQ2xvY2tBcmMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xvY2stc2hpZnQtYXJjJykhO1xuICBwcml2YXRlIGVsVW5yZXN0TGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXVucmVzdC1sYWJlbCcpITtcbiAgcHJpdmF0ZSBlbFVucmVzdEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdW5yZXN0LWJhcicpITtcbiAgcHJpdmF0ZSBlbFdlYXJMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2Vhci1sYWJlbCcpITtcbiAgcHJpdmF0ZSBlbFdlYXJCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXdlYXItYmFyJykhO1xuICBwcml2YXRlIGVsQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdGl2ZS1iYW5uZXInKSE7XG4gIHByaXZhdGUgZWxUb2FzdEJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1ib3gnKSE7XG5cbiAgcHJpdmF0ZSBlbE1ldGFGbG93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGEtZmxvdycpITtcbiAgcHJpdmF0ZSBlbE1ldGFIb3VycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZXRhLWhvdXJzJykhO1xuICBwcml2YXRlIGVsTWV0YVdhZ2VzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGEtd2FnZXMnKSE7XG4gIHByaXZhdGUgZWxNZXRhSG91c2luZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZXRhLWhvdXNpbmcnKSE7XG5cbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVwYWlyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXBhaXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRvYXN0VGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmVuZGVyZWRNb2RhbElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZW5kZXJlZEVuZFN1bW1hcnkgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihzaW06IE1pbGxTaW11bGF0aW9uLCBvblN0YXJ0QXVkaW86ICgpID0+IHZvaWQsIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbikge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25Ub2dnbGVNdXRlID0gb25Ub2dnbGVNdXRlO1xuXG4gICAgY29uc3Qgc3RhcnRIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgb25TdGFydEF1ZGlvKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICB9O1xuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHN0YXJ0SGFuZGxlcik7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXYpID0+IHtcbiAgICAgIGlmIChldi50YXJnZXQgPT09IHRoaXMudGl0bGVPdmVybGF5KSBzdGFydEhhbmRsZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBvblN0YXJ0QXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgb25TdGFydEF1ZGlvKCk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVTcGVlZCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgb25TdGFydEF1ZGlvKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdTI3MTUnIDogJ1x1MjY2QSc7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlcGFpci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIG9uU3RhcnRBdWRpbygpO1xuICAgICAgdGhpcy5zaW0ucmVwYWlyTG9vbXMoKTtcbiAgICB9KTtcblxuICAgIC8vIFNlZ21lbnRlZCBtYW5hZ2VtZW50IGNvbnRyb2xzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJy5zZWctcm93JykuZm9yRWFjaCgocm93KSA9PiB7XG4gICAgICBjb25zdCBjdHJsID0gcm93LmRhdGFzZXQuY29udHJvbDtcbiAgICAgIHJvdy5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnNlZy1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIG9uU3RhcnRBdWRpbygpO1xuICAgICAgICAgIGNvbnN0IHZhbCA9IE51bWJlcihidG4uZGF0YXNldC52YWwpO1xuICAgICAgICAgIGlmIChjdHJsID09PSAnd2F0ZXJGbG93JykgdGhpcy5zaW0uc2V0V2F0ZXJGbG93KHZhbCBhcyBXYXRlckZsb3dMZXZlbCk7XG4gICAgICAgICAgZWxzZSBpZiAoY3RybCA9PT0gJ3dvcmtkYXlIb3VycycpIHRoaXMuc2ltLnNldFdvcmtkYXlIb3Vycyh2YWwgYXMgV29ya2RheUhvdXJzKTtcbiAgICAgICAgICBlbHNlIGlmIChjdHJsID09PSAnd2FnZVRpZXInKSB0aGlzLnNpbS5zZXRXYWdlVGllcih2YWwgYXMgV2FnZVRpZXIpO1xuICAgICAgICAgIGVsc2UgaWYgKGN0cmwgPT09ICdob3VzaW5nVGllcicpIHRoaXMuc2ltLnNldEhvdXNpbmdUaWVyKHZhbCBhcyBIb3VzaW5nVGllcik7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBCaW5kIHNpbXVsYXRpb24gZXZlbnRzXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlLWNoYW5nZScsIChzbmFwKSA9PiB0aGlzLnJlbmRlcihzbmFwKSk7XG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZykgPT4gdGhpcy5zaG93VG9hc3QobXNnKSk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgaGlnaGxpZ2h0Q2FyZChjYXJkSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoY2FyZElkKTtcbiAgICBpZiAoIWVsKSByZXR1cm47XG4gICAgZWwuY2xhc3NMaXN0LmFkZCgnaGlnaGxpZ2h0Jyk7XG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4gZWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlnaGxpZ2h0JyksIDkwMCk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbFRvYXN0Qm94LmlubmVySFRNTCA9IGA8ZGl2IGNsYXNzPVwidG9hc3QtcGlsbFwiPiR7bXNnfTwvZGl2PmA7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lb3V0ICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lb3V0KTtcbiAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuZWxUb2FzdEJveC5pbm5lckhUTUwgPSAnJztcbiAgICB9LCAzNjAwKTtcbiAgfVxuXG4gIHByaXZhdGUgZm9ybWF0SG91cihoOiBudW1iZXIpOiBzdHJpbmcge1xuICAgIGNvbnN0IHdob2xlID0gTWF0aC5mbG9vcihoKSAlIDI0O1xuICAgIGNvbnN0IGFtcG0gPSB3aG9sZSA+PSAxMiA/ICdQTScgOiAnQU0nO1xuICAgIGNvbnN0IGgxMiA9IHdob2xlICUgMTIgPT09IDAgPyAxMiA6IHdob2xlICUgMTI7XG4gICAgcmV0dXJuIGAke2gxMn06MDAgJHthbXBtfWA7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNsb2NrRGlhbChob3VyOiBudW1iZXIsIHdvcmtkYXlIb3VyczogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gMjQtaG91ciBjbG9ja3dvcmsgZGlhbDogMGggYXQgdG9wLCBjbG9ja3dpc2VcbiAgICBjb25zdCBhbmdsZURlZyA9IChob3VyIC8gMjQpICogMzYwO1xuICAgIGNvbnN0IHJhZCA9ICgoYW5nbGVEZWcgLSA5MCkgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICBjb25zdCB4MiA9IDI0ICsgTWF0aC5jb3MocmFkKSAqIDE0LjU7XG4gICAgY29uc3QgeTIgPSAyNCArIE1hdGguc2luKHJhZCkgKiAxNC41O1xuICAgIHRoaXMuZWxDbG9ja0hhbmQuc2V0QXR0cmlidXRlKCd4MicsIHgyLnRvRml4ZWQoMSkpO1xuICAgIHRoaXMuZWxDbG9ja0hhbmQuc2V0QXR0cmlidXRlKCd5MicsIHkyLnRvRml4ZWQoMSkpO1xuXG4gICAgLy8gV29ya2RheSBzaGlmdCBhcmMgZnJvbSA1OjAwIEFNIHRvIDUrd29ya2RheUhvdXJzXG4gICAgY29uc3Qgc3RhcnRBbmdsZSA9ICgoNSAvIDI0KSAqIDM2MCAtIDkwKSAqIChNYXRoLlBJIC8gMTgwKTtcbiAgICBjb25zdCBlbmRBbmdsZSA9ICgoKDUgKyB3b3JrZGF5SG91cnMpIC8gMjQpICogMzYwIC0gOTApICogKE1hdGguUEkgLyAxODApO1xuICAgIGNvbnN0IHIgPSAxOTtcbiAgICBjb25zdCBzeCA9IDI0ICsgTWF0aC5jb3Moc3RhcnRBbmdsZSkgKiByO1xuICAgIGNvbnN0IHN5ID0gMjQgKyBNYXRoLnNpbihzdGFydEFuZ2xlKSAqIHI7XG4gICAgY29uc3QgZXggPSAyNCArIE1hdGguY29zKGVuZEFuZ2xlKSAqIHI7XG4gICAgY29uc3QgZXkgPSAyNCArIE1hdGguc2luKGVuZEFuZ2xlKSAqIHI7XG4gICAgY29uc3QgbGFyZ2VBcmMgPSB3b3JrZGF5SG91cnMgPiAxMiA/IDEgOiAwO1xuICAgIHRoaXMuZWxDbG9ja0FyYy5zZXRBdHRyaWJ1dGUoXG4gICAgICAnZCcsXG4gICAgICBgTTI0LDI0IEwke3N4LnRvRml4ZWQoMSl9LCR7c3kudG9GaXhlZCgxKX0gQSR7cn0sJHtyfSAwICR7bGFyZ2VBcmN9LDEgJHtleC50b0ZpeGVkKDEpfSwke2V5LnRvRml4ZWQoMSl9IFpgXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgcGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuXG4gICAgLy8gTGVkZ2VyIG51bWJlcnNcbiAgICB0aGlzLmVsRnVuZHMudGV4dENvbnRlbnQgPSBgJCR7c25hcC5mdW5kc31gO1xuICAgIHRoaXMuZWxGdW5kcy5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke3NuYXAuZnVuZHMgPCAzMCA/ICdzdGF0LW5lZ2F0aXZlJyA6ICcnfWA7XG4gICAgY29uc3QgbmV0U2lnbiA9IHNuYXAuZGFpbHlOZXRFc3RpbWF0ZSA+PSAwID8gJysnIDogJyc7XG4gICAgdGhpcy5lbE5ldC50ZXh0Q29udGVudCA9IGAke25ldFNpZ259JCR7c25hcC5kYWlseU5ldEVzdGltYXRlfSAvIGRheWA7XG4gICAgdGhpcy5lbE5ldC5jbGFzc05hbWUgPSBgc3RhdC1zdWIgJHtzbmFwLmRhaWx5TmV0RXN0aW1hdGUgPj0gMCA/ICdzdGF0LXBvc2l0aXZlJyA6ICdzdGF0LW5lZ2F0aXZlJ31gO1xuXG4gICAgdGhpcy5lbEJvbHRzLnRleHRDb250ZW50ID0gYCR7c25hcC5jbG90aEJvbHRzfSAvICR7c25hcC5xdW90YUJvbHRzfWA7XG4gICAgdGhpcy5lbFJhdGUudGV4dENvbnRlbnQgPSBgJHtzbmFwLmRhaWx5Qm9sdHNFc3RpbWF0ZX0gYm9sdHMvZCBcdTAwQjcgJCR7c25hcC5jbG90aFByaWNlLnRvRml4ZWQoMil9YDtcblxuICAgIC8vIENsb2Nrd29yayBkaWFsXG4gICAgdGhpcy5lbERheS50ZXh0Q29udGVudCA9IGBEYXkgJHtzbmFwLmRheX0gLyAke3NuYXAubWF4RGF5c31gO1xuICAgIHRoaXMuZWxUaW1lLnRleHRDb250ZW50ID0gYCR7dGhpcy5mb3JtYXRIb3VyKHNuYXAuaG91cil9IFx1MDBCNyAke3NuYXAuaW5TaGlmdCA/ICdTaGlmdCcgOiAnUmVzdCd9YDtcbiAgICB0aGlzLnVwZGF0ZUNsb2NrRGlhbChzbmFwLmhvdXIsIHNuYXAud29ya2RheUhvdXJzKTtcbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gc25hcC5wYXVzZWQgPyAnXHUyNUI2JyA6ICd8fCc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3BlZWRNdWx0aXBsaWVyfXhgO1xuICAgIHRoaXMuYnRuU3BlZWQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5zcGVlZE11bHRpcGxpZXIgPT09IDIpO1xuXG4gICAgLy8gVW5yZXN0ICYgTG9vbSBXZWFyIG1ldGVyc1xuICAgIGNvbnN0IHVucmVzdFN0YXR1cyA9XG4gICAgICBzbmFwLnN0cmlrZUFjdGl2ZVxuICAgICAgICA/ICdUdXJuLU91dCEnXG4gICAgICAgIDogc25hcC5yZW50U3RyaWtlQWN0aXZlXG4gICAgICAgICAgPyAnU2l0LUluISdcbiAgICAgICAgICA6IHNuYXAudW5yZXN0ID49IDY1XG4gICAgICAgICAgICA/ICdSZXN0bGVzcydcbiAgICAgICAgICAgIDogc25hcC51bnJlc3QgPj0gMzhcbiAgICAgICAgICAgICAgPyAnV2VhcnknXG4gICAgICAgICAgICAgIDogJ0NhbG0nO1xuICAgIHRoaXMuZWxVbnJlc3RMYWJlbC50ZXh0Q29udGVudCA9IGAke3VucmVzdFN0YXR1c30gJHtzbmFwLnVucmVzdH0lYDtcbiAgICB0aGlzLmVsVW5yZXN0QmFyLnN0eWxlLndpZHRoID0gYCR7c25hcC51bnJlc3R9JWA7XG4gICAgdGhpcy5lbFVucmVzdEJhci5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgc25hcC51bnJlc3QgPj0gNjUgPyAnI2E2MmIyMicgOiBzbmFwLnVucmVzdCA+PSAzOCA/ICcjYzk3YTIyJyA6ICcjM2M2YjQ3JztcblxuICAgIHRoaXMuZWxXZWFyTGFiZWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLmxvb21XZWFyfSVgO1xuICAgIHRoaXMuZWxXZWFyQmFyLnN0eWxlLndpZHRoID0gYCR7c25hcC5sb29tV2Vhcn0lYDtcbiAgICB0aGlzLmVsV2VhckJhci5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgc25hcC5sb29tV2VhciA+PSA2NSA/ICcjYTYyYjIyJyA6IHNuYXAubG9vbVdlYXIgPj0gNDAgPyAnI2M5N2EyMicgOiAnIzNiNTg2Yic7XG5cbiAgICAvLyBBY3RpdmUgc3RhdHVzIGJhbm5lciAoRHJvdWdodCAvIFN0cmlrZSAvIE1hcmtldClcbiAgICBjb25zdCBzdGF0dXNlczogc3RyaW5nW10gPSBbXTtcbiAgICBsZXQgaXNXYXJuID0gZmFsc2U7XG4gICAgaWYgKHNuYXAuc3RyaWtlQWN0aXZlKSB7XG4gICAgICBzdGF0dXNlcy5wdXNoKGBUdXJuLU91dCBXYWxrb3V0ICgke3NuYXAuc3RyaWtlRGF5c0xlZnR9ZClgKTtcbiAgICAgIGlzV2FybiA9IHRydWU7XG4gICAgfVxuICAgIGlmIChzbmFwLnJlbnRTdHJpa2VBY3RpdmUpIHtcbiAgICAgIHN0YXR1c2VzLnB1c2goYEJvYXJkaW5naG91c2UgU2l0LUluICgtMzUlIG91dHB1dCwgJHtzbmFwLnJlbnRTdHJpa2VEYXlzTGVmdH1kKWApO1xuICAgICAgaXNXYXJuID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHNuYXAuZHJvdWdodERheXNMZWZ0ID4gMCkge1xuICAgICAgc3RhdHVzZXMucHVzaChgUml2ZXIgRHJvdWdodDogV2F0ZXJ3aGVlbCBDYXBwZWQgKCR7c25hcC5kcm91Z2h0RGF5c0xlZnR9ZClgKTtcbiAgICAgIGlzV2FybiA9IHRydWU7XG4gICAgfVxuICAgIGlmIChzbmFwLmZyb3N0RGF5c0xlZnQgPiAwKSB7XG4gICAgICBzdGF0dXNlcy5wdXNoKGBPY3RvYmVyIEZyb3N0ICgke3NuYXAuZnJvc3REYXlzTGVmdH1kKWApO1xuICAgICAgaXNXYXJuID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHNuYXAubWFya2V0RGF5c0xlZnQgPiAwKSB7XG4gICAgICBjb25zdCBwY3QgPSBNYXRoLnJvdW5kKChzbmFwLm1hcmtldFByaWNlTXVsdCAtIDEpICogMTAwKTtcbiAgICAgIHN0YXR1c2VzLnB1c2goYEJvc3RvbiBDbG90aCBNYXJrZXQgJHtwY3QgPiAwID8gJysnIDogJyd9JHtwY3R9JSAoJHtzbmFwLm1hcmtldERheXNMZWZ0fWQpYCk7XG4gICAgfVxuXG4gICAgaWYgKHN0YXR1c2VzLmxlbmd0aCA+IDAgJiYgcGxheWluZykge1xuICAgICAgdGhpcy5lbEJhbm5lci50ZXh0Q29udGVudCA9IHN0YXR1c2VzLmpvaW4oJyAgXHUwMEI3ICAnKTtcbiAgICAgIHRoaXMuZWxCYW5uZXIuY2xhc3NOYW1lID0gYGFjdGl2ZS1iYW5uZXIgdmlzaWJsZSAke2lzV2FybiA/ICcnIDogJ2luZm8nfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxCYW5uZXIuY2xhc3NOYW1lID0gJ2FjdGl2ZS1iYW5uZXInO1xuICAgIH1cblxuICAgIC8vIEJvdHRvbSBtYW5hZ2VtZW50IGNhcmRzXG4gICAgdGhpcy5lbE1ldGFGbG93LnRleHRDb250ZW50ID1cbiAgICAgIHNuYXAuZHJvdWdodERheXNMZWZ0ID4gMFxuICAgICAgICA/IGBEcm91Z2h0IENhcCBcdTAwQjcgJHtzbmFwLmRhaWx5Qm9sdHNFc3RpbWF0ZX0vZGBcbiAgICAgICAgOiBgJHtGTE9XX0xBQkVMU1tzbmFwLndhdGVyRmxvd119IFx1MDBCNyAke3NuYXAuZGFpbHlCb2x0c0VzdGltYXRlfS9kYDtcbiAgICB0aGlzLmVsTWV0YUhvdXJzLnRleHRDb250ZW50ID1cbiAgICAgIHNuYXAud29ya2RheUhvdXJzID09PSAxMCA/ICcxMGggQ2hhcnRlcicgOiBgJHtzbmFwLndvcmtkYXlIb3Vyc31oIFNoaWZ0YDtcbiAgICB0aGlzLmVsTWV0YVdhZ2VzLnRleHRDb250ZW50ID0gV0FHRV9MQUJFTFNbc25hcC53YWdlVGllcl07XG4gICAgdGhpcy5lbE1ldGFIb3VzaW5nLnRleHRDb250ZW50ID0gSE9VU0lOR19MQUJFTFNbc25hcC5ob3VzaW5nVGllcl07XG5cbiAgICB0aGlzLnN5bmNTZWdtZW50ZWQoJ3dhdGVyRmxvdycsIHNuYXAud2F0ZXJGbG93KTtcbiAgICB0aGlzLnN5bmNTZWdtZW50ZWQoJ3dvcmtkYXlIb3VycycsIHNuYXAud29ya2RheUhvdXJzKTtcbiAgICB0aGlzLnN5bmNTZWdtZW50ZWQoJ3dhZ2VUaWVyJywgc25hcC53YWdlVGllcik7XG4gICAgdGhpcy5zeW5jU2VnbWVudGVkKCdob3VzaW5nVGllcicsIHNuYXAuaG91c2luZ1RpZXIpO1xuXG4gICAgdGhpcy5idG5SZXBhaXIuZGlzYWJsZWQgPSAhcGxheWluZyB8fCBzbmFwLmxvb21XZWFyIDw9IDUgfHwgc25hcC5mdW5kcyA8IDI1O1xuICAgIHRoaXMuYnRuUmVwYWlyLmNsYXNzTGlzdC50b2dnbGUoJ3VyZ2VudCcsIHNuYXAubG9vbVdlYXIgPj0gNTUgJiYgc25hcC5mdW5kcyA+PSAyNSk7XG5cbiAgICAvLyBNb2RhbHMgKEFjdGl2ZSBQZXRpdGlvbi9FdmVudCBvciBHYW1lIEVuZCBTdW1tYXJ5KVxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiBzbmFwLmVuZFN1bW1hcnkpIHtcbiAgICAgIGlmICghdGhpcy5yZW5kZXJlZEVuZFN1bW1hcnkpIHtcbiAgICAgICAgdGhpcy5yZW5kZXJlZEVuZFN1bW1hcnkgPSB0cnVlO1xuICAgICAgICB0aGlzLnJlbmRlcmVkTW9kYWxJZCA9IG51bGw7XG4gICAgICAgIHRoaXMucmVuZGVyRW5kU3VtbWFyeShzbmFwLmVuZFN1bW1hcnkpO1xuICAgICAgfVxuICAgICAgdGhpcy5tb2RhbE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIH0gZWxzZSBpZiAoc25hcC5hY3RpdmVNb2RhbCkge1xuICAgICAgdGhpcy5yZW5kZXJlZEVuZFN1bW1hcnkgPSBmYWxzZTtcbiAgICAgIGlmICh0aGlzLnJlbmRlcmVkTW9kYWxJZCAhPT0gc25hcC5hY3RpdmVNb2RhbC5pZCkge1xuICAgICAgICB0aGlzLnJlbmRlcmVkTW9kYWxJZCA9IHNuYXAuYWN0aXZlTW9kYWwuaWQ7XG4gICAgICAgIHRoaXMucmVuZGVyQWN0aXZlTW9kYWwoc25hcC5hY3RpdmVNb2RhbCk7XG4gICAgICB9XG4gICAgICB0aGlzLm1vZGFsT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmVuZGVyZWRNb2RhbElkID0gbnVsbDtcbiAgICAgIHRoaXMucmVuZGVyZWRFbmRTdW1tYXJ5ID0gZmFsc2U7XG4gICAgICB0aGlzLm1vZGFsT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU2VnbWVudGVkKGNvbnRyb2w6IHN0cmluZywgYWN0aXZlVmFsOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByb3cgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PihgLnNlZy1yb3dbZGF0YS1jb250cm9sPVwiJHtjb250cm9sfVwiXWApO1xuICAgIGlmICghcm93KSByZXR1cm47XG4gICAgcm93LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuc2VnLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgY29uc3QgdmFsID0gTnVtYmVyKGJ0bi5kYXRhc2V0LnZhbCk7XG4gICAgICBjb25zdCBzZWxlY3RlZCA9IHZhbCA9PT0gYWN0aXZlVmFsO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgc2VsZWN0ZWQpO1xuICAgICAgYnRuLmNsYXNzTGlzdC5yZW1vdmUoJ3NhZmUnLCAnd2FybicpO1xuICAgICAgaWYgKHNlbGVjdGVkKSB7XG4gICAgICAgIGlmIChjb250cm9sID09PSAnd29ya2RheUhvdXJzJyAmJiB2YWwgPT09IDEwKSBidG4uY2xhc3NMaXN0LmFkZCgnc2FmZScpO1xuICAgICAgICBpZiAoY29udHJvbCA9PT0gJ3dvcmtkYXlIb3VycycgJiYgdmFsID09PSAxMykgYnRuLmNsYXNzTGlzdC5hZGQoJ3dhcm4nKTtcbiAgICAgICAgaWYgKGNvbnRyb2wgPT09ICd3YXRlckZsb3cnICYmIHZhbCA9PT0gMykgYnRuLmNsYXNzTGlzdC5hZGQoJ3dhcm4nKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWN0aXZlTW9kYWwobW9kYWw6IEFjdGl2ZU1vZGFsKTogdm9pZCB7XG4gICAgY29uc3QgdGFnQ2xhc3MgPVxuICAgICAgbW9kYWwuY2F0ZWdvcnkgPT09ICdldmVudCcgPyAnZXZlbnQnIDogbW9kYWwuY2F0ZWdvcnkgPT09ICdpbnF1aXJ5JyA/ICdpbnF1aXJ5JyA6ICcnO1xuICAgIGNvbnN0IGNob2ljZXNIdG1sID0gbW9kYWwuY2hvaWNlc1xuICAgICAgLm1hcChcbiAgICAgICAgKGMpID0+IGBcbiAgICAgIDxidXR0b24gY2xhc3M9XCJjaG9pY2UtYnRuICR7Yy50b25lfVwiIGRhdGEtY2hvaWNlPVwiJHtjLmlkfVwiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1sYWJlbFwiPiR7Yy5sYWJlbH08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLWVmZmVjdFwiPiR7Yy5lZmZlY3RTdW1tYXJ5fTwvc3Bhbj5cbiAgICAgIDwvYnV0dG9uPlxuICAgIGBcbiAgICAgIClcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJicm9hZHNoZWV0LXRhZyAke3RhZ0NsYXNzfVwiPiR7bW9kYWwudGFnVGV4dH08L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cImJyb2Fkc2hlZXQtdGl0bGVcIj4ke21vZGFsLnRpdGxlfTwvaDI+XG4gICAgICA8cCBjbGFzcz1cImJyb2Fkc2hlZXQtYm9keVwiPiR7bW9kYWwuYm9keX08L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLWxpc3RcIj4ke2Nob2ljZXNIdG1sfTwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLmNob2ljZS1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBidG4uZGF0YXNldC5jaG9pY2U7XG4gICAgICAgIGlmIChpZCkgdGhpcy5zaW0ucmVzb2x2ZU1vZGFsKGlkKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFbmRTdW1tYXJ5KHN1bW1hcnk6IEVuZFN1bW1hcnkpOiB2b2lkIHtcbiAgICBjb25zdCB0YWdDbGFzcyA9IHN1bW1hcnkudmljdG9yeSA/ICdldmVudCcgOiAnJztcbiAgICB0aGlzLm1vZGFsQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiYnJvYWRzaGVldC10YWcgJHt0YWdDbGFzc31cIj4ke3N1bW1hcnkudmljdG9yeSA/ICdBdXR1bW4gVGVybSBDb21wbGV0ZScgOiAnTWlsbCBMZWRnZXIgQ2xvc2VkJ308L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cImJyb2Fkc2hlZXQtdGl0bGVcIj4ke3N1bW1hcnkudmVyZGljdFRpdGxlfTwvaDI+XG4gICAgICA8cCBjbGFzcz1cImJyb2Fkc2hlZXQtYm9keVwiPiR7c3VtbWFyeS52ZXJkaWN0Qm9keX08L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ncmlkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj5cbiAgICAgICAgICA8c3Bhbj5DbG90aCBXb3Zlbjwvc3Bhbj5cbiAgICAgICAgICA8c3Ryb25nPiR7c3VtbWFyeS5jbG90aEJvbHRzfSAvICR7c3VtbWFyeS5xdW90YUJvbHRzfSBib2x0czwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPlxuICAgICAgICAgIDxzcGFuPkZpbmFsIFRyZWFzdXJ5PC9zcGFuPlxuICAgICAgICAgIDxzdHJvbmc+JCR7c3VtbWFyeS5mdW5kc308L3N0cm9uZz5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj5cbiAgICAgICAgICA8c3Bhbj5BdmcuIFdvcmtkYXk8L3NwYW4+XG4gICAgICAgICAgPHN0cm9uZz4ke3N1bW1hcnkuYXZnV29ya2RheUhvdXJzfSBob3Vyczwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPlxuICAgICAgICAgIDxzcGFuPlBldGl0aW9ucyAvIENyYWNrZG93bnM8L3NwYW4+XG4gICAgICAgICAgPHN0cm9uZz4ke3N1bW1hcnkucGV0aXRpb25zTWVkaWF0ZWR9IC8gJHtzdW1tYXJ5LmNyYWNrZG93bnNVc2VkfTwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBzdHlsZT1cInRleHQtYWxpZ246Y2VudGVyO1wiPlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwicHJpbWFyeS1idG5cIiBpZD1cImJ0bi1yZXBsYXlcIj5CZWdpbiBOZXcgVGVybTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IHJlcGxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5Jyk7XG4gICAgcmVwbGF5Py5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxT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O0FBQUEsTUFDaEI7QUFBQSxNQUNBLGtCQUFrQixPQUFxQjtBQUNyQyxjQUFNLFFBQVEsSUFBSTtBQUNsQixZQUFJLFNBQVMsTUFBTSxRQUFRLEtBQUssR0FBRztBQUNqQyxjQUFJLGFBQWEsTUFBTSxRQUFRLEtBQUssRUFBRSxFQUFFO0FBQUEsUUFDMUM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFdBQU8sT0FBTztBQUdkLFdBQU8saUJBQWlCLFdBQVcsQ0FBQyxNQUFNO0FBQ3hDLFVBQUksSUFBSSxXQUFXLFlBQVksRUFBRSxTQUFTLFdBQVcsRUFBRSxTQUFTLFVBQVU7QUFDeEUsVUFBRSxlQUFlO0FBQ2pCLG9CQUFZO0FBQ1osWUFBSSxVQUFVO0FBQ2Q7QUFBQSxNQUNGO0FBQ0EsVUFBSSxFQUFFLFNBQVMsV0FBVyxJQUFJLFdBQVcsYUFBYSxDQUFDLElBQUksYUFBYTtBQUN0RSxVQUFFLGVBQWU7QUFDakIsWUFBSSxZQUFZO0FBQUEsTUFDbEIsV0FBVyxFQUFFLFFBQVEsT0FBTyxJQUFJLFdBQVcsV0FBVztBQUNwRCxZQUFJLGtCQUFrQjtBQUN0QixZQUFJLEtBQUssZ0JBQWdCLElBQUksWUFBWSxDQUFDO0FBQUEsTUFDNUMsV0FBVyxFQUFFLFFBQVEsT0FBTyxJQUFJLFdBQVcsV0FBVztBQUNwRCxZQUFJLGtCQUFrQjtBQUN0QixZQUFJLEtBQUssZ0JBQWdCLElBQUksWUFBWSxDQUFDO0FBQUEsTUFDNUM7QUFBQSxJQUNGLENBQUM7QUFBQSxFQUNIO0FBRUEsWUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
