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

  // ../tmp/pf-build-phaser-shim-i4Z2bC/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-i4Z2bC/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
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
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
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
    bgm: "assets/audio/frontier_ragtime.mp3",
    dynamite: "assets/audio/sfx_dynamite.wav",
    shovel: "assets/audio/sfx_shovel.wav",
    hammer: "assets/audio/sfx_hammer.wav",
    wrench: "assets/audio/sfx_wrench.wav",
    whistle: "assets/audio/sfx_whistle.wav",
    dial: "assets/audio/sfx_dial_click.wav",
    golden_spike: "assets/audio/sfx_golden_spike.wav",
    avalanche: "assets/audio/sfx_avalanche.wav",
    bonus: "assets/audio/sfx_bonus.wav",
    ui: "assets/audio/sfx_ui.wav"
  };
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "golden_spike_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load(TRACKS);
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.mgr.unlock();
      this.mgr.playSfx(key, {
        volume: opts?.volume ?? 0.8,
        rate: opts?.rate ?? 1,
        jitter: opts?.jitter ?? 0.04
      });
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/ui.ts
  function formatClock(totalMinutes) {
    const norm = (totalMinutes % 1440 + 1440) % 1440;
    let h = Math.floor(norm / 60);
    const m = norm % 60;
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;
    return `${h}:${m.toString().padStart(2, "0")} ${ampm}`;
  }
  function formatElapsed(sec) {
    const total = Math.max(0, Math.floor(sec));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }
  var GameUI = class {
    callbacks;
    topHud;
    bottomHud;
    titleOverlay;
    dialOverlay;
    endOverlay;
    alertBanner;
    alertHideTimeout = null;
    cpProgText;
    cpProgFill;
    upProgText;
    upProgFill;
    moraleVal;
    scoreVal;
    zonesVal;
    btnPause;
    btnMute;
    btnDispatchCp;
    btnDispatchUp;
    cpSupplySub;
    upSupplySub;
    countDynamite;
    countTimber;
    btnOpenDials;
    dialBtnSub;
    toolButtons = /* @__PURE__ */ new Map();
    dialsGrid;
    dialStatusText;
    titleBestRecord;
    endEyebrow;
    endHeading;
    endDesc;
    endScore;
    endTime;
    endBest;
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.topHud = document.getElementById("top-hud");
      this.bottomHud = document.getElementById("bottom-hud");
      this.titleOverlay = document.getElementById("title-overlay");
      this.dialOverlay = document.getElementById("dial-overlay");
      this.endOverlay = document.getElementById("end-overlay");
      this.alertBanner = document.getElementById("alert-banner");
      this.cpProgText = document.getElementById("cp-progress-text");
      this.cpProgFill = document.getElementById("cp-progress-fill");
      this.upProgText = document.getElementById("up-progress-text");
      this.upProgFill = document.getElementById("up-progress-fill");
      this.moraleVal = document.getElementById("morale-val");
      this.scoreVal = document.getElementById("score-val");
      this.zonesVal = document.getElementById("zones-val");
      this.btnPause = document.getElementById("btn-pause");
      this.btnMute = document.getElementById("btn-mute");
      this.btnDispatchCp = document.getElementById("btn-dispatch-cp");
      this.btnDispatchUp = document.getElementById("btn-dispatch-up");
      this.cpSupplySub = document.getElementById("cp-supply-sub");
      this.upSupplySub = document.getElementById("up-supply-sub");
      this.countDynamite = document.getElementById("count-dynamite");
      this.countTimber = document.getElementById("count-timber");
      this.btnOpenDials = document.getElementById("btn-open-dials");
      this.dialBtnSub = document.getElementById("dial-btn-sub");
      this.dialsGrid = document.getElementById("dials-grid");
      this.dialStatusText = document.getElementById("dial-status-text");
      this.titleBestRecord = document.getElementById("title-best-record");
      this.endEyebrow = document.getElementById("end-eyebrow");
      this.endHeading = document.getElementById("end-heading");
      this.endDesc = document.getElementById("end-desc");
      this.endScore = document.getElementById("end-score");
      this.endTime = document.getElementById("end-time");
      this.endBest = document.getElementById("end-best");
      this.bindEvents();
    }
    bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        this.callbacks.onStart();
      });
      document.getElementById("btn-restart-game").addEventListener("click", () => {
        this.callbacks.onRestart();
      });
      this.btnDispatchCp.addEventListener("click", () => this.callbacks.onDispatch("cp"));
      this.btnDispatchUp.addEventListener("click", () => this.callbacks.onDispatch("up"));
      this.btnPause.addEventListener("click", () => this.callbacks.onTogglePause());
      this.btnMute.addEventListener("click", () => this.callbacks.onToggleMute());
      this.btnOpenDials.addEventListener("click", () => this.callbacks.onToggleDials(true));
      document.getElementById("btn-close-dials").addEventListener("click", () => this.callbacks.onToggleDials(false));
      document.getElementById("btn-done-dials").addEventListener("click", () => this.callbacks.onToggleDials(false));
      const tools = ["dynamite", "shovel", "snowshed", "gauge"];
      for (const t of tools) {
        const btn = document.getElementById(`tool-${t}`);
        if (btn) {
          this.toolButtons.set(t, btn);
          btn.addEventListener("click", () => {
            this.callbacks.onSelectTool(t);
          });
        }
      }
    }
    setRecords(records) {
      if (records.bestScore > 0) {
        const fastText = records.fastestWinSec !== null ? ` \u2022 Fastest Golden Spike: ${formatElapsed(records.fastestWinSec)}` : "";
        this.titleBestRecord.textContent = `Best Survey Score: ${records.bestScore}${fastText}`;
      } else {
        this.titleBestRecord.textContent = "Tip: Click obstacles directly on the map or pick a tool below.";
      }
    }
    setMuteState(muted) {
      this.btnMute.textContent = muted ? "MUTE" : "SFX";
    }
    showAlert(message, variant = "info", durationMs = 4200) {
      this.alertBanner.textContent = message;
      this.alertBanner.className = `alert-banner visible ${variant === "info" ? "" : variant}`;
      if (this.alertHideTimeout !== null) {
        window.clearTimeout(this.alertHideTimeout);
      }
      this.alertHideTimeout = window.setTimeout(() => {
        this.alertBanner.classList.remove("visible");
      }, durationMs);
    }
    sync(state, dials, cooldowns, records) {
      const isPlayingOrPaused = state.screen === "playing" || state.screen === "paused";
      this.titleOverlay.classList.toggle("hud-hidden", state.screen !== "title");
      this.topHud.classList.toggle("hud-hidden", !isPlayingOrPaused);
      this.bottomHud.classList.toggle("hud-hidden", !isPlayingOrPaused);
      this.dialOverlay.classList.toggle("hud-hidden", !state.dialsOpen || !isPlayingOrPaused);
      const isEnded = state.screen === "victory" || state.screen === "gameover";
      this.endOverlay.classList.toggle("hud-hidden", !isEnded);
      if (isEnded) {
        if (state.screen === "victory") {
          this.endEyebrow.textContent = "Promontory Summit \u2014 May 10, 1869";
          this.endHeading.textContent = "Golden Spike Driven!";
          this.endDesc.textContent = "Central Pacific and Union Pacific have joined rails across the continent, and all four American time zones run on standardized 1-hour railroad time!";
        } else {
          this.endEyebrow.textContent = "Dispatch Halted";
          this.endHeading.textContent = "Survey Morale Depleted";
          this.endDesc.textContent = "Too many stalled trains and mountain setbacks halted construction. Clear snowdrifts, fix crooked gauges, and use siding switches to keep supplies moving!";
        }
        this.endScore.textContent = String(state.score);
        this.endTime.textContent = formatElapsed(state.elapsedSec);
        this.endBest.textContent = String(Math.max(records.bestScore, state.score));
      }
      const cpPct = Math.round(state.cpBuilt / state.totalSegmentsPerLine * 100);
      const upPct = Math.round(state.upBuilt / state.totalSegmentsPerLine * 100);
      this.cpProgText.textContent = `${state.cpBuilt}/${state.totalSegmentsPerLine}`;
      this.cpProgFill.style.width = `${cpPct}%`;
      this.upProgText.textContent = `${state.upBuilt}/${state.totalSegmentsPerLine}`;
      this.upProgFill.style.width = `${upPct}%`;
      this.moraleVal.textContent = `${Math.round(state.morale)}%`;
      this.moraleVal.classList.toggle("low", state.morale <= 30);
      this.scoreVal.textContent = String(state.score);
      this.zonesVal.textContent = `${state.unifiedZones}/4`;
      this.btnPause.textContent = state.screen === "paused" ? "PLAY" : "II";
      this.btnDispatchCp.disabled = cooldowns.cp > 0 || state.cpBuilt === 0;
      this.btnDispatchUp.disabled = cooldowns.up > 0 || state.upBuilt === 0;
      this.cpSupplySub.textContent = cooldowns.cp > 0 ? `Ready: ${Math.ceil(cooldowns.cp)}s` : `Crew: ${Math.round(state.cpSupply)}%`;
      this.upSupplySub.textContent = cooldowns.up > 0 ? `Ready: ${Math.ceil(cooldowns.up)}s` : `Crew: ${Math.round(state.upSupply)}%`;
      this.countDynamite.textContent = `x${state.dynamite}`;
      this.countTimber.textContent = `x${state.timber}`;
      for (const [tool, btn] of this.toolButtons.entries()) {
        btn.classList.toggle("active", state.activeTool === tool);
      }
      const urgentDials = !state.allZonesUnified && state.cpBuilt + state.upBuilt >= 10;
      this.btnOpenDials.classList.toggle("urgent", urgentDials);
      this.btnOpenDials.classList.toggle("unified", state.allZonesUnified);
      this.dialBtnSub.textContent = state.allZonesUnified ? "Standardized!" : `${state.unifiedZones}/4 Unified`;
      if (state.dialsOpen) {
        this.renderDials(dials);
      }
    }
    renderDials(dials) {
      const unified = dials.filter((d) => d.locked).length;
      this.dialStatusText.textContent = unified === 4 ? "All 4 National Time Zones Unified! (+25% Train Speed & Safe Timetables)" : `${unified} of 4 National Time Zones Unified \u2014 Match each clock to its 1-hour meridian`;
      this.dialsGrid.innerHTML = "";
      for (const dial of dials) {
        const card = document.createElement("div");
        card.className = `dial-card${dial.locked ? " locked" : ""}`;
        const normMin = (dial.currentMinutes % 720 + 720) % 720;
        const minAngle = normMin % 60 * 6;
        const hourAngle = normMin / 60 * 30;
        card.innerHTML = `
        <div class="dial-zone-name">${dial.label}</div>
        <div class="dial-city">${dial.city}</div>
        <svg class="watch-svg" viewBox="0 0 100 100" aria-label="${dial.label} clock">
          <circle cx="50" cy="50" r="46" fill="#2b1a0e" stroke="${dial.locked ? "#4ade80" : "#d4a446"}" stroke-width="5"/>
          <circle cx="50" cy="50" r="39" fill="#f7ebd2" stroke="#8c6520" stroke-width="2"/>
          ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
          (deg) => `<line x1="50" y1="14" x2="50" y2="${deg % 90 === 0 ? 21 : 18}" stroke="#3a2212" stroke-width="${deg % 90 === 0 ? 2.5 : 1.3}" transform="rotate(${deg} 50 50)"/>`
        ).join("")}
          <line x1="50" y1="50" x2="50" y2="27" stroke="#26140a" stroke-width="4" stroke-linecap="round" transform="rotate(${hourAngle} 50 50)"/>
          <line x1="50" y1="50" x2="50" y2="18" stroke="${dial.locked ? "#15803d" : "#a82e24"}" stroke-width="2.5" stroke-linecap="round" transform="rotate(${minAngle} 50 50)"/>
          <circle cx="50" cy="50" r="4" fill="#b88428"/>
        </svg>
        <div class="dial-readout">${formatClock(dial.currentMinutes)}</div>
        <div class="dial-target">${dial.locked ? "LOCKED MERIDIAN" : `Target: ${formatClock(dial.targetMinutes)}`}</div>
      `;
        const controls = document.createElement("div");
        controls.className = "dial-controls";
        const steps = [
          { label: "-15m", delta: -15 },
          { label: "+15m", delta: 15 },
          { label: "-1m", delta: -1 },
          { label: "+1m", delta: 1 }
        ];
        for (const s of steps) {
          const btn = document.createElement("button");
          btn.className = "dial-step-btn";
          btn.textContent = s.label;
          btn.disabled = dial.locked;
          btn.addEventListener("click", () => this.callbacks.onAdjustDial(dial.id, s.delta));
          controls.appendChild(btn);
        }
        const snapBtn = document.createElement("button");
        snapBtn.className = "dial-snap-btn";
        snapBtn.textContent = dial.locked ? "Unified \u2713" : "Align Meridian";
        snapBtn.disabled = dial.locked;
        snapBtn.addEventListener("click", () => this.callbacks.onSnapDial(dial.id));
        controls.appendChild(snapBtn);
        card.appendChild(controls);
        this.dialsGrid.appendChild(card);
      }
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/config.ts
  var WORLD_WIDTH = 1280;
  var WORLD_HEIGHT = 720;
  var PROMONTORY_POS = { x: 640, y: 356 };
  var CP_WAYPOINTS = [
    { x: 112, y: 392 },
    // 0: Sacramento Depot
    { x: 170, y: 378 },
    // 1: Auburn
    { x: 228, y: 354 },
    // 2: Colfax
    { x: 286, y: 332 },
    // 3: Blue Canyon (Sierra)
    { x: 344, y: 318 },
    // 4: Donner Pass (Sierra)
    { x: 400, y: 336 },
    // 5: Truckee (Sierra)
    { x: 454, y: 364 },
    // 6: Reno
    { x: 506, y: 374 },
    // 7: Winnemucca
    { x: 556, y: 368 },
    // 8: Elko
    { x: 600, y: 360 },
    // 9: Kelton
    { x: 640, y: 356 }
    // 10: Promontory Summit
  ];
  var UP_WAYPOINTS = [
    { x: 1168, y: 396 },
    // 0: Omaha Depot
    { x: 1112, y: 382 },
    // 1: Fremont
    { x: 1054, y: 370 },
    // 2: Kearney
    { x: 996, y: 362 },
    // 3: North Platte
    { x: 938, y: 354 },
    // 4: Julesburg
    { x: 882, y: 346 },
    // 5: Cheyenne
    { x: 826, y: 356 },
    // 6: Laramie
    { x: 774, y: 366 },
    // 7: Rawlins
    { x: 724, y: 364 },
    // 8: Green River
    { x: 680, y: 360 },
    // 9: Ogden
    { x: 640, y: 356 }
    // 10: Promontory Summit
  ];
  var CP_STATIONS = {
    1: "Auburn",
    3: "Donner Pass",
    5: "Truckee",
    7: "Winnemucca"
  };
  var UP_STATIONS = {
    2: "Kearney",
    4: "Cheyenne",
    6: "Laramie",
    8: "Ogden"
  };
  var CP_MOUNTAIN_SEGMENTS = /* @__PURE__ */ new Set([1, 2, 3, 4, 5]);
  var CP_INITIAL_GRANITE = /* @__PURE__ */ new Set([2, 4, 5]);
  var CP_SWITCH_SEGMENT = 3;
  var UP_SWITCH_SEGMENT = 4;
  var BONUS_EVENT_TEMPLATES = [
    { title: "Pioneer Harvest Fair!", bonusMorale: 10, bonusScore: 150 },
    { title: "Immigrant Heritage Day!", bonusMorale: 12, bonusScore: 175 },
    { title: "Presidential Inspection Train!", bonusMorale: 15, bonusScore: 220 }
  ];
  function createInitialDials() {
    return [
      {
        id: "pacific",
        label: "Pacific (PT)",
        city: "Sacramento",
        currentMinutes: 8 * 60 + 43,
        // 8:43 chaotic local sun-time
        targetMinutes: 9 * 60,
        // 9:00
        locked: false
      },
      {
        id: "mountain",
        label: "Mountain (MT)",
        city: "Promontory",
        currentMinutes: 9 * 60 + 52,
        // 9:52
        targetMinutes: 10 * 60,
        // 10:00
        locked: false
      },
      {
        id: "central",
        label: "Central (CT)",
        city: "Omaha",
        currentMinutes: 11 * 60 + 19,
        // 11:19
        targetMinutes: 11 * 60,
        // 11:00
        locked: false
      },
      {
        id: "eastern",
        label: "Eastern (ET)",
        city: "New York",
        currentMinutes: 12 * 60 + 14,
        // 12:14
        targetMinutes: 12 * 60,
        // 12:00
        locked: false
      }
    ];
  }
  var GAME_BALANCE = {
    initialMorale: 100,
    initialSupply: 68,
    initialDynamite: 5,
    initialTimber: 6,
    snowshedTimberCost: 2,
    dynamiteCost: 1,
    supplyTrainCooldownSec: 5.5,
    crewBuildRatePerSec: 0.14,
    // ~7s per segment when supplied
    crewSupplyDrainPerSec: 4.2,
    trainSpeedSegPerSec: 1.55,
    unifiedSpeedMultiplier: 1.25,
    blastingDurationSec: 1.1,
    shovelingDurationSec: 0.7,
    avalancheIntervalSec: 16.5,
    gaugeIssueIntervalSec: 20,
    bonusEventIntervalSec: 24,
    timetableWarningIntervalSec: 22
  };

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    hooks;
    // Simulation state
    screenMode = "title";
    score = 0;
    morale = GAME_BALANCE.initialMorale;
    elapsedSec = 0;
    cpSupply = GAME_BALANCE.initialSupply;
    upSupply = GAME_BALANCE.initialSupply;
    dynamite = GAME_BALANCE.initialDynamite;
    timber = GAME_BALANCE.initialTimber;
    activeTool = "auto";
    cpSwitchOpen = true;
    upSwitchOpen = true;
    dialsOpen = false;
    dials = createInitialDials();
    cpCooldown = 0;
    upCooldown = 0;
    blizzardTimer = 0;
    nextAvalancheTimer = 11;
    nextGaugeTimer = 15;
    nextBonusTimer = 18;
    nextTimetableWarnTimer = 24;
    nextTrainId = 1;
    nextBonusId = 1;
    uiSyncAccum = 0;
    segments = [];
    trains = [];
    activeBonus = null;
    pointerWorld = { x: PROMONTORY_POS.x, y: PROMONTORY_POS.y };
    // Display objects
    mapBg;
    trackGfx;
    overlayGfx;
    segmentSprites = /* @__PURE__ */ new Map();
    trainSprites = /* @__PURE__ */ new Map();
    cpSwitchBadge;
    upSwitchBadge;
    cpSwitchLabel;
    upSwitchLabel;
    cpSwitchBg;
    upSwitchBg;
    bonusBannerContainer;
    bonusBannerText;
    bonusTimerText;
    callouts = [];
    puffs = [];
    snowFlakes = [];
    steamEmitAccum = 0;
    onResizeBound;
    constructor() {
      super({ key: "MapScene" });
    }
    setHooks(hooks) {
      this.hooks = hooks;
    }
    preload() {
      this.load.image("transcontinental_map", "assets/backgrounds/transcontinental_map.png");
      this.load.image("loco_cp", "assets/sprites/loco_cp.png");
      this.load.image("loco_up", "assets/sprites/loco_up.png");
      this.load.image("depot", "assets/sprites/depot.png");
      this.load.image("granite_rock", "assets/sprites/granite_rock.png");
      this.load.image("snowdrift", "assets/sprites/snowdrift.png");
      this.load.image("snowshed", "assets/sprites/snowshed.png");
      this.load.image("promontory_arch", "assets/sprites/promontory_arch.png");
    }
    create() {
      this.segmentSprites.clear();
      this.trainSprites.clear();
      this.callouts = [];
      this.puffs = [];
      this.snowFlakes = [];
      this.mapBg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "transcontinental_map");
      this.mapBg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      this.mapBg.setDepth(0);
      const frameGfx = this.add.graphics().setDepth(1);
      frameGfx.lineStyle(4, 9200928, 0.55);
      frameGfx.strokeRect(8, 8, WORLD_WIDTH - 16, WORLD_HEIGHT - 16);
      this.trackGfx = this.add.graphics().setDepth(3);
      this.overlayGfx = this.add.graphics().setDepth(16);
      this.createMapLabel(112, 468, "SACRAMENTO", "#fff3d6");
      this.createMapLabel(344, 244, "SIERRA NEVADA", "#eef6ff");
      this.createMapLabel(640, 272, "PROMONTORY SUMMIT", "#ffe599");
      this.createMapLabel(960, 266, "GREAT PLAINS", "#fff3d6");
      this.createMapLabel(1168, 468, "OMAHA", "#fff3d6");
      const cpDepot = this.add.image(CP_WAYPOINTS[0].x, CP_WAYPOINTS[0].y, "depot").setDepth(6);
      cpDepot.setScale(0.36);
      cpDepot.setInteractive({ useHandCursor: true });
      cpDepot.on("pointerdown", () => {
        if (this.screenMode === "playing") this.dispatchTrain("cp");
      });
      const upDepot = this.add.image(UP_WAYPOINTS[0].x, UP_WAYPOINTS[0].y, "depot").setDepth(6);
      upDepot.setScale(0.36).setFlipX(true);
      upDepot.setInteractive({ useHandCursor: true });
      upDepot.on("pointerdown", () => {
        if (this.screenMode === "playing") this.dispatchTrain("up");
      });
      const promontory = this.add.image(PROMONTORY_POS.x, PROMONTORY_POS.y, "promontory_arch").setDepth(6);
      promontory.setScale(0.42);
      this.createSwitchControls();
      this.bonusBannerContainer = this.add.container(0, 0).setDepth(22).setVisible(false);
      const bBg = this.add.rectangle(0, 0, 178, 40, 3875597, 0.94).setStrokeStyle(2, 15911790);
      this.bonusBannerText = this.add.text(0, -8, "", {
        fontFamily: "Spectral, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#fef08a"
      }).setOrigin(0.5);
      this.bonusTimerText = this.add.text(0, 9, "", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.bonusBannerContainer.add([bBg, this.bonusBannerText, this.bonusTimerText]);
      for (let i = 0; i < 42; i++) {
        this.snowFlakes.push({
          x: import_phaser.default.Math.Between(140, 520),
          y: import_phaser.default.Math.Between(180, 520),
          vx: import_phaser.default.Math.FloatBetween(-28, -10),
          vy: import_phaser.default.Math.FloatBetween(35, 70),
          r: import_phaser.default.Math.FloatBetween(1.8, 3.6)
        });
      }
      this.resetSimulation("title");
      this.input.on("pointermove", (pointer) => {
        this.pointerWorld.x = pointer.worldX;
        this.pointerWorld.y = pointer.worldY;
      });
      this.input.on("pointerdown", (pointer) => {
        this.pointerWorld.x = pointer.worldX;
        this.pointerWorld.y = pointer.worldY;
        if (this.screenMode !== "playing" || this.dialsOpen) return;
        this.handleMapClick(pointer.worldX, pointer.worldY);
      });
      this.updateCameraLayout();
      this.onResizeBound = () => this.updateCameraLayout();
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
    }
    createMapLabel(x, y, text, color) {
      this.add.text(x, y, text, {
        fontFamily: "Spectral, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        stroke: "#24140a",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(5);
    }
    createSwitchControls() {
      const cpPt = CP_WAYPOINTS[CP_SWITCH_SEGMENT];
      this.cpSwitchBg = this.add.circle(0, 0, 17, 1993530, 0.95).setStrokeStyle(2.5, 15911790);
      this.cpSwitchLabel = this.add.text(0, 0, "GO", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#ffffff"
      }).setOrigin(0.5);
      const cpCap = this.add.text(0, 24, "CP Switch", {
        fontFamily: "Spectral, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fff4d2",
        stroke: "#201107",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.cpSwitchBadge = this.add.container(cpPt.x, cpPt.y + 44, [this.cpSwitchBg, this.cpSwitchLabel, cpCap]).setDepth(18);
      this.cpSwitchBg.setInteractive({ useHandCursor: true }).on("pointerdown", (_p, _x, _y, event) => {
        event.stopPropagation();
        if (this.screenMode !== "playing") return;
        this.cpSwitchOpen = !this.cpSwitchOpen;
        this.updateSwitchVisuals();
        this.hooks.audio.playSfx("ui");
        this.spawnCallout(cpPt.x, cpPt.y + 18, this.cpSwitchOpen ? "CP Siding: GO" : "CP Siding: HOLD", this.cpSwitchOpen ? "#86efac" : "#fde047");
      });
      const upPt = UP_WAYPOINTS[UP_SWITCH_SEGMENT];
      this.upSwitchBg = this.add.circle(0, 0, 17, 1993530, 0.95).setStrokeStyle(2.5, 15911790);
      this.upSwitchLabel = this.add.text(0, 0, "GO", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#ffffff"
      }).setOrigin(0.5);
      const upCap = this.add.text(0, 24, "UP Switch", {
        fontFamily: "Spectral, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fff4d2",
        stroke: "#201107",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.upSwitchBadge = this.add.container(upPt.x, upPt.y + 44, [this.upSwitchBg, this.upSwitchLabel, upCap]).setDepth(18);
      this.upSwitchBg.setInteractive({ useHandCursor: true }).on("pointerdown", (_p, _x, _y, event) => {
        event.stopPropagation();
        if (this.screenMode !== "playing") return;
        this.upSwitchOpen = !this.upSwitchOpen;
        this.updateSwitchVisuals();
        this.hooks.audio.playSfx("ui");
        this.spawnCallout(upPt.x, upPt.y + 18, this.upSwitchOpen ? "UP Siding: GO" : "UP Siding: HOLD", this.upSwitchOpen ? "#86efac" : "#fde047");
      });
    }
    updateSwitchVisuals() {
      this.cpSwitchBg.setFillStyle(this.cpSwitchOpen ? 1993530 : 11817737, 0.95);
      this.cpSwitchLabel.setText(this.cpSwitchOpen ? "GO" : "HOLD");
      this.upSwitchBg.setFillStyle(this.upSwitchOpen ? 1993530 : 11817737, 0.95);
      this.upSwitchLabel.setText(this.upSwitchOpen ? "GO" : "HOLD");
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const scaleX = vw / WORLD_WIDTH;
      const scaleY = vh / WORLD_HEIGHT;
      const zoom = Math.max(scaleX, scaleY) * 0.96;
      const fitZoom = Math.min(scaleX, scaleY);
      const chosenZoom = vw / vh > 1.55 ? Math.max(fitZoom, Math.min(zoom, scaleX * 1.02)) : fitZoom;
      cam.setZoom(chosenZoom);
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
    }
    resetSimulation(mode) {
      for (const pair of this.segmentSprites.values()) {
        pair.rock?.destroy();
        pair.snow?.destroy();
        pair.shed?.destroy();
      }
      this.segmentSprites.clear();
      for (const sp of this.trainSprites.values()) {
        sp.destroy();
      }
      this.trainSprites.clear();
      for (const c of this.callouts) c.text.destroy();
      this.callouts = [];
      for (const p of this.puffs) p.circle.destroy();
      this.puffs = [];
      this.screenMode = mode;
      this.score = 0;
      this.morale = GAME_BALANCE.initialMorale;
      this.elapsedSec = 0;
      this.cpSupply = GAME_BALANCE.initialSupply;
      this.upSupply = GAME_BALANCE.initialSupply;
      this.dynamite = GAME_BALANCE.initialDynamite;
      this.timber = GAME_BALANCE.initialTimber;
      this.activeTool = "auto";
      this.cpSwitchOpen = true;
      this.upSwitchOpen = true;
      this.dialsOpen = false;
      this.dials = createInitialDials();
      this.cpCooldown = 0;
      this.upCooldown = 0;
      this.blizzardTimer = 0;
      this.nextAvalancheTimer = 11;
      this.nextGaugeTimer = 15;
      this.nextBonusTimer = 17;
      this.nextTimetableWarnTimer = 26;
      this.trains = [];
      this.activeBonus = null;
      this.bonusBannerContainer?.setVisible(false);
      this.segments = [];
      this.buildLineSegments("cp", CP_WAYPOINTS);
      this.buildLineSegments("up", UP_WAYPOINTS);
      const cpFirst = this.getSegment("cp", 0);
      const upFirst = this.getSegment("up", 0);
      if (cpFirst) {
        cpFirst.built = true;
        cpFirst.buildProgress = 1;
      }
      if (upFirst) {
        upFirst.built = true;
        upFirst.buildProgress = 1;
      }
      this.syncSegmentSprites();
      this.updateSwitchVisuals();
      this.redrawWorld();
      this.emitUISync();
    }
    buildLineSegments(line, pts) {
      const stations = line === "cp" ? CP_STATIONS : UP_STATIONS;
      for (let i = 0; i < pts.length - 1; i++) {
        const start = pts[i];
        const end = pts[i + 1];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const seg = {
          id: `${line}_${i}`,
          line,
          index: i,
          start,
          end,
          mid: { x: (start.x + end.x) * 0.5, y: (start.y + end.y) * 0.5 },
          angle: Math.atan2(dy, dx),
          length: Math.hypot(dx, dy),
          isMountain: line === "cp" && CP_MOUNTAIN_SEGMENTS.has(i),
          built: false,
          buildProgress: 0,
          hasGranite: line === "cp" && CP_INITIAL_GRANITE.has(i),
          blastingTimer: 0,
          hasSnow: false,
          shovelingTimer: 0,
          hasSnowshed: false,
          badGauge: false,
          stationName: stations[i]
        };
        this.segments.push(seg);
      }
    }
    getSegment(line, index) {
      return this.segments.find((s) => s.line === line && s.index === index);
    }
    getBuiltCount(line) {
      return this.segments.filter((s) => s.line === line && s.built).length;
    }
    syncSegmentSprites() {
      for (const seg of this.segments) {
        let entry = this.segmentSprites.get(seg.id);
        if (!entry) {
          entry = {};
          this.segmentSprites.set(seg.id, entry);
        }
        if (seg.hasGranite) {
          if (!entry.rock) {
            entry.rock = this.add.image(seg.mid.x, seg.mid.y, "granite_rock").setDepth(9).setScale(0.24);
          }
          entry.rock.setVisible(true);
        } else if (entry.rock) {
          entry.rock.setVisible(false);
        }
        if (seg.hasSnow) {
          if (!entry.snow) {
            entry.snow = this.add.image(seg.mid.x, seg.mid.y, "snowdrift").setDepth(11).setScale(0.24);
          }
          entry.snow.setVisible(true);
        } else if (entry.snow) {
          entry.snow.setVisible(false);
        }
        if (seg.hasSnowshed) {
          if (!entry.shed) {
            entry.shed = this.add.image(seg.mid.x, seg.mid.y, "snowshed").setDepth(8).setScale(0.25).setRotation(seg.angle);
          }
          entry.shed.setVisible(true);
        } else if (entry.shed) {
          entry.shed.setVisible(false);
        }
      }
    }
    startGame() {
      this.hooks.audio.unlockAndStartBgm();
      this.hooks.audio.playSfx("whistle", { volume: 0.7 });
      this.resetSimulation("playing");
      this.hooks.onAlert("Survey underway! Click granite to blast, and send supply trains to both crews.", "info", 5200);
    }
    restartGame() {
      this.hooks.audio.unlockAndStartBgm();
      this.hooks.audio.playSfx("whistle", { volume: 0.7 });
      this.resetSimulation("playing");
      this.hooks.onAlert("New survey launched! Link Sacramento & Omaha and unify the 4 time zones.", "info", 4800);
    }
    togglePause() {
      if (this.screenMode === "playing") {
        this.screenMode = "paused";
        this.hooks.audio.playSfx("ui");
        this.emitUISync();
      } else if (this.screenMode === "paused") {
        this.screenMode = "playing";
        this.hooks.audio.playSfx("ui");
        this.emitUISync();
      }
    }
    selectTool(tool) {
      this.activeTool = this.activeTool === tool ? "auto" : tool;
      this.hooks.audio.playSfx("ui");
      if (this.activeTool === "snowshed") {
        this.hooks.onAlert("Snowshed Tool active: Click any built Sierra mountain segment (2 Timber).", "info", 3400);
      }
      this.emitUISync();
    }
    setDialsOpen(open) {
      if (this.screenMode !== "playing" && this.screenMode !== "paused") return;
      this.dialsOpen = open;
      this.hooks.audio.playSfx("dial");
      this.emitUISync();
    }
    adjustDial(id, deltaMinutes) {
      const dial = this.dials.find((d) => d.id === id);
      if (!dial || dial.locked) return;
      dial.currentMinutes = ((dial.currentMinutes + deltaMinutes) % 1440 + 1440) % 1440;
      this.hooks.audio.playSfx("dial");
      this.checkDialLock(dial);
      this.emitUISync();
    }
    snapDial(id) {
      const dial = this.dials.find((d) => d.id === id);
      if (!dial || dial.locked) return;
      dial.currentMinutes = dial.targetMinutes;
      this.hooks.audio.playSfx("dial");
      this.checkDialLock(dial);
      this.emitUISync();
    }
    alignAllDials() {
      for (const d of this.dials) {
        if (!d.locked) {
          d.currentMinutes = d.targetMinutes;
          this.checkDialLock(d);
        }
      }
      this.emitUISync();
    }
    checkDialLock(dial) {
      if (dial.currentMinutes === dial.targetMinutes && !dial.locked) {
        dial.locked = true;
        this.score += 75;
        this.hooks.audio.playSfx("bonus", { volume: 0.7 });
        const allLocked = this.dials.every((d) => d.locked);
        if (allLocked) {
          this.score += 200;
          this.morale = Math.min(100, this.morale + 15);
          this.hooks.audio.playSfx("golden_spike", { volume: 0.85 });
          this.hooks.onAlert("All 4 National Time Zones Unified! +25% train speed & safe timetables!", "bonus", 5500);
          this.checkVictory();
        }
      }
    }
    dispatchTrain(line) {
      if (this.screenMode !== "playing") return false;
      if (line === "cp" && this.cpCooldown > 0) return false;
      if (line === "up" && this.upCooldown > 0) return false;
      if (this.getBuiltCount(line) === 0) return false;
      const startPt = line === "cp" ? CP_WAYPOINTS[0] : UP_WAYPOINTS[0];
      const nextPt = line === "cp" ? CP_WAYPOINTS[1] : UP_WAYPOINTS[1];
      const train = {
        id: this.nextTrainId++,
        line,
        progress: 0.05,
        speed: GAME_BALANCE.trainSpeedSegPerSec,
        state: "running",
        stallTimer: 0,
        delivered: false,
        x: startPt.x,
        y: startPt.y,
        angle: Math.atan2(nextPt.y - startPt.y, nextPt.x - startPt.x)
      };
      this.trains.push(train);
      const spriteKey = line === "cp" ? "loco_cp" : "loco_up";
      const sp = this.add.image(train.x, train.y, spriteKey).setDepth(13).setScale(0.24);
      this.trainSprites.set(train.id, sp);
      if (line === "cp") this.cpCooldown = GAME_BALANCE.supplyTrainCooldownSec;
      else this.upCooldown = GAME_BALANCE.supplyTrainCooldownSec;
      this.hooks.audio.playSfx("whistle", { volume: 0.65 });
      this.spawnCallout(startPt.x, startPt.y - 34, line === "cp" ? "CP Supply Dispatched!" : "UP Supply Dispatched!", "#fde68a");
      this.emitUISync();
      return true;
    }
    handleMapClick(wx, wy) {
      let nearest = null;
      let bestDist = 48;
      for (const seg of this.segments) {
        const d = import_phaser.default.Math.Distance.Between(wx, wy, seg.mid.x, seg.mid.y);
        if (d < bestDist) {
          bestDist = d;
          nearest = seg;
        }
      }
      if (!nearest) return;
      if (this.activeTool === "snowshed") {
        if (nearest.isMountain && nearest.built && !nearest.hasSnowshed && !nearest.hasSnow) {
          if (this.timber >= GAME_BALANCE.snowshedTimberCost) {
            this.timber -= GAME_BALANCE.snowshedTimberCost;
            nearest.hasSnowshed = true;
            this.score += 45;
            this.hooks.audio.playSfx("hammer");
            this.syncSegmentSprites();
            this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, "Timber Snowshed Built! +45", "#a7f3d0");
            this.emitUISync();
          } else {
            this.hooks.onAlert("Need 2 Timber! Send a Union Pacific supply train for more timber.", "danger", 3200);
          }
          return;
        }
      }
      if (nearest.hasGranite && nearest.blastingTimer <= 0 && (this.activeTool === "auto" || this.activeTool === "dynamite")) {
        if (this.dynamite >= GAME_BALANCE.dynamiteCost) {
          this.dynamite -= GAME_BALANCE.dynamiteCost;
          nearest.blastingTimer = GAME_BALANCE.blastingDurationSec;
          this.hooks.audio.playSfx("ui");
          this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, "Fuse Lit!", "#fb923c");
          this.emitUISync();
        } else {
          this.hooks.onAlert("Out of Dynamite! Send a Central Pacific supply train to restock.", "danger", 3200);
        }
        return;
      }
      if (nearest.hasSnow && nearest.shovelingTimer <= 0 && (this.activeTool === "auto" || this.activeTool === "shovel")) {
        nearest.shovelingTimer = GAME_BALANCE.shovelingDurationSec;
        this.hooks.audio.playSfx("shovel");
        this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, "Clearing Snow...", "#bae6fd");
        this.emitUISync();
        return;
      }
      if (nearest.badGauge && (this.activeTool === "auto" || this.activeTool === "gauge")) {
        nearest.badGauge = false;
        this.score += 35;
        this.hooks.audio.playSfx("wrench");
        this.spawnCallout(nearest.mid.x, nearest.mid.y - 24, `4'8.5" Standard Gauge! +35`, "#86efac");
        this.emitUISync();
        return;
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      if (this.screenMode === "playing") {
        this.stepSimulation(dt);
      } else {
        this.updateVisualEffects(dt);
        this.redrawWorld();
      }
    }
    stepSimulation(dt) {
      if (this.screenMode !== "playing") return;
      this.elapsedSec += dt;
      this.cpCooldown = Math.max(0, this.cpCooldown - dt);
      this.upCooldown = Math.max(0, this.upCooldown - dt);
      for (const seg of this.segments) {
        if (seg.blastingTimer > 0) {
          seg.blastingTimer -= dt;
          if (seg.blastingTimer <= 0) {
            seg.blastingTimer = 0;
            seg.hasGranite = false;
            this.score += 50;
            this.hooks.audio.playSfx("dynamite");
            this.cameras.main?.shake(220, 8e-3);
            this.spawnExplosionParticles(seg.mid.x, seg.mid.y, 16347926);
            this.spawnCallout(seg.mid.x, seg.mid.y - 26, "Granite Blasted! +50", "#fdba74");
            this.syncSegmentSprites();
          }
        }
        if (seg.shovelingTimer > 0) {
          seg.shovelingTimer -= dt;
          if (seg.shovelingTimer <= 0) {
            seg.shovelingTimer = 0;
            seg.hasSnow = false;
            this.score += 25;
            this.spawnExplosionParticles(seg.mid.x, seg.mid.y, 14742270);
            this.spawnCallout(seg.mid.x, seg.mid.y - 24, "Track Cleared! +25", "#bae6fd");
            this.syncSegmentSprites();
          }
        }
      }
      this.advanceCrew("cp", dt);
      this.advanceCrew("up", dt);
      this.updateTrains(dt);
      if (this.blizzardTimer > 0) {
        this.blizzardTimer = Math.max(0, this.blizzardTimer - dt);
      }
      this.nextAvalancheTimer -= dt;
      if (this.nextAvalancheTimer <= 0) {
        this.nextAvalancheTimer = GAME_BALANCE.avalancheIntervalSec;
        this.triggerAvalanche();
      }
      this.nextGaugeTimer -= dt;
      if (this.nextGaugeTimer <= 0) {
        this.nextGaugeTimer = GAME_BALANCE.gaugeIssueIntervalSec;
        this.triggerGaugeIssue();
      }
      if (this.activeBonus) {
        this.activeBonus.timeRemaining -= dt;
        if (this.activeBonus.timeRemaining <= 0) {
          this.activeBonus = null;
          this.bonusBannerContainer.setVisible(false);
        } else {
          this.bonusTimerText.setText(`${Math.ceil(this.activeBonus.timeRemaining)}s \u2014 Send Train!`);
        }
      } else {
        this.nextBonusTimer -= dt;
        if (this.nextBonusTimer <= 0) {
          this.nextBonusTimer = GAME_BALANCE.bonusEventIntervalSec;
          this.triggerBonusEvent();
        }
      }
      const allUnified = this.dials.every((d) => d.locked);
      if (!allUnified && this.getBuiltCount("cp") + this.getBuiltCount("up") >= 8) {
        this.nextTimetableWarnTimer -= dt;
        if (this.nextTimetableWarnTimer <= 0) {
          this.nextTimetableWarnTimer = GAME_BALANCE.timetableWarningIntervalSec;
          this.morale = Math.max(0, this.morale - 6);
          this.hooks.onAlert("Timetable Conflict! Open Brass Time-Zone Dials [T] to unify sun-times! (-6 Morale)", "danger", 5e3);
        }
      }
      if (this.morale <= 0) {
        this.screenMode = "gameover";
        this.dialsOpen = false;
        this.hooks.onGameEnded(false, this.score, this.elapsedSec);
        this.emitUISync();
        return;
      }
      this.checkVictory();
      this.updateVisualEffects(dt);
      this.redrawWorld();
      this.uiSyncAccum += dt;
      if (this.uiSyncAccum >= 0.12) {
        this.uiSyncAccum = 0;
        this.emitUISync();
      }
    }
    advanceCrew(line, dt) {
      const nextSeg = this.segments.find((s) => s.line === line && !s.built);
      if (!nextSeg) return;
      if (nextSeg.hasGranite) return;
      const supply = line === "cp" ? this.cpSupply : this.upSupply;
      if (supply <= 1) return;
      const rate = GAME_BALANCE.crewBuildRatePerSec * (line === "up" ? 1.08 : 1);
      nextSeg.buildProgress += rate * dt;
      const drain = GAME_BALANCE.crewSupplyDrainPerSec * dt;
      if (line === "cp") this.cpSupply = Math.max(0, this.cpSupply - drain);
      else this.upSupply = Math.max(0, this.upSupply - drain);
      if (nextSeg.buildProgress >= 1) {
        nextSeg.buildProgress = 1;
        nextSeg.built = true;
        this.score += 60;
        this.hooks.audio.playSfx("hammer", { volume: 0.65 });
        const tag = line === "cp" ? "CP Track Laid! +60" : "UP Track Laid! +60";
        this.spawnCallout(nextSeg.mid.x, nextSeg.mid.y - 20, tag, "#fde68a");
        this.emitUISync();
      }
    }
    updateTrains(dt) {
      const speedMult = this.dials.every((d) => d.locked) ? GAME_BALANCE.unifiedSpeedMultiplier : 1;
      for (let i = this.trains.length - 1; i >= 0; i--) {
        const tr = this.trains[i];
        const builtCount = this.getBuiltCount(tr.line);
        const switchSeg = tr.line === "cp" ? CP_SWITCH_SEGMENT : UP_SWITCH_SEGMENT;
        const switchOpen = tr.line === "cp" ? this.cpSwitchOpen : this.upSwitchOpen;
        const segIdx = Math.min(Math.floor(tr.progress), Math.max(0, builtCount - 1));
        const curSeg = this.getSegment(tr.line, segIdx);
        if (!tr.delivered && !switchOpen && tr.progress >= switchSeg - 0.18 && tr.progress <= switchSeg + 0.12) {
          tr.state = "holding";
        } else if (curSeg && (curSeg.hasSnow || curSeg.badGauge)) {
          if (tr.state !== "stalled") {
            tr.state = "stalled";
            tr.stallTimer = 0;
            this.hooks.onAlert(
              curSeg.hasSnow ? "Supply train stalled by avalanche! Click snowdrift to clear!" : "Train stalled on crooked gauge! Click to standardize!",
              "danger",
              4e3
            );
          }
          tr.stallTimer += dt;
          if (tr.stallTimer >= 3.2) {
            tr.stallTimer = 0;
            this.morale = Math.max(0, this.morale - 7);
            this.spawnCallout(tr.x, tr.y - 22, "Train Stalled! -7 Morale", "#fca5a5");
          }
        } else {
          tr.state = tr.delivered ? "returning" : "running";
        }
        if (tr.state === "running") {
          tr.progress += tr.speed * speedMult * dt;
          if (this.activeBonus && !this.activeBonus.completed && this.activeBonus.line === tr.line && Math.abs(tr.progress - (this.activeBonus.segmentIndex + 0.5)) < 0.45) {
            this.activeBonus.completed = true;
            this.morale = Math.min(100, this.morale + 12);
            this.score += 175;
            this.dynamite += 1;
            this.timber += 2;
            this.hooks.audio.playSfx("bonus");
            this.spawnCallout(tr.x, tr.y - 28, `${this.activeBonus.title} +175!`, "#fef08a");
            this.hooks.onAlert(`${this.activeBonus.title} completed at ${this.activeBonus.stationName}! +12 Morale, +2 Timber, +1 Dynamite`, "bonus", 4500);
            this.activeBonus = null;
            this.bonusBannerContainer.setVisible(false);
          }
          if (tr.progress >= builtCount - 0.05) {
            tr.progress = Math.max(0.05, builtCount - 0.05);
            tr.delivered = true;
            tr.state = "returning";
            if (tr.line === "cp") {
              this.cpSupply = Math.min(100, this.cpSupply + 46);
              this.dynamite = Math.min(12, this.dynamite + 1);
              this.timber = Math.min(14, this.timber + 1);
            } else {
              this.upSupply = Math.min(100, this.upSupply + 46);
              this.timber = Math.min(14, this.timber + 2);
            }
            this.morale = Math.min(100, this.morale + 3);
            this.score += 40;
            this.hooks.audio.playSfx("bonus", { volume: 0.5 });
            this.spawnCallout(tr.x, tr.y - 26, "Supplies Delivered! +40", "#86efac");
          }
        } else if (tr.state === "returning") {
          tr.progress -= tr.speed * speedMult * 1.15 * dt;
          if (tr.progress <= 0.05) {
            this.trainSprites.get(tr.id)?.destroy();
            this.trainSprites.delete(tr.id);
            this.trains.splice(i, 1);
            continue;
          }
        }
        const pts = tr.line === "cp" ? CP_WAYPOINTS : UP_WAYPOINTS;
        const idx = Math.max(0, Math.min(pts.length - 2, Math.floor(tr.progress)));
        const frac = import_phaser.default.Math.Clamp(tr.progress - idx, 0, 1);
        const a = pts[idx];
        const b = pts[idx + 1];
        tr.x = import_phaser.default.Math.Linear(a.x, b.x, frac);
        tr.y = import_phaser.default.Math.Linear(a.y, b.y, frac);
        tr.angle = Math.atan2(b.y - a.y, b.x - a.x);
        const sp = this.trainSprites.get(tr.id);
        if (sp) {
          sp.setPosition(tr.x, tr.y);
          const baseRot = tr.line === "cp" ? tr.angle : tr.angle - Math.PI;
          sp.setRotation(tr.delivered ? baseRot + Math.PI : baseRot);
          if (tr.state === "stalled") {
            sp.setTint(16751001);
          } else if (tr.state === "holding") {
            sp.setTint(16638023);
          } else {
            sp.clearTint();
          }
        }
      }
    }
    triggerAvalanche() {
      const candidates = this.segments.filter((s) => s.isMountain && s.built && !s.hasSnow);
      if (candidates.length === 0) return;
      const target = candidates[Math.floor(Math.random() * candidates.length)];
      this.blizzardTimer = 5.5;
      this.hooks.audio.playSfx("avalanche", { volume: 0.75 });
      this.cameras.main?.shake(260, 6e-3);
      if (target.hasSnowshed) {
        this.score += 35;
        this.spawnExplosionParticles(target.mid.x, target.mid.y, 14742270);
        this.spawnCallout(target.mid.x, target.mid.y - 26, "Snowshed Deflected Avalanche! +35", "#a7f3d0");
        this.hooks.onAlert("Sierra Blizzard! Your Timber Snowshed deflected the avalanche harmlessly! (+35)", "bonus", 4200);
      } else {
        target.hasSnow = true;
        this.syncSegmentSprites();
        this.spawnExplosionParticles(target.mid.x, target.mid.y, 16777215);
        this.hooks.onAlert("Avalanche in the Sierra Nevada! Click the snowdrift to clear tracks!", "danger", 4500);
      }
    }
    triggerGaugeIssue() {
      const candidates = this.segments.filter((s) => s.built && s.index > 0 && !s.badGauge && !s.hasSnow);
      if (candidates.length === 0) return;
      const target = candidates[Math.floor(Math.random() * candidates.length)];
      target.badGauge = true;
      this.hooks.audio.playSfx("ui");
      this.hooks.onAlert(`Mismatched rail gauge reported! Click the amber segment to standardize to 4' 8.5".`, "danger", 4400);
    }
    triggerBonusEvent() {
      const candidates = this.segments.filter((s) => s.built && s.stationName && !s.hasSnow);
      if (candidates.length === 0) return;
      const seg = candidates[Math.floor(Math.random() * candidates.length)];
      const tpl = BONUS_EVENT_TEMPLATES[Math.floor(Math.random() * BONUS_EVENT_TEMPLATES.length)];
      this.activeBonus = {
        id: this.nextBonusId++,
        line: seg.line,
        segmentIndex: seg.index,
        title: tpl.title,
        stationName: seg.stationName,
        timeRemaining: 18,
        maxTime: 18,
        completed: false
      };
      this.bonusBannerContainer.setPosition(seg.mid.x, seg.mid.y - 46).setVisible(true);
      this.bonusBannerText.setText(`${tpl.title}`);
      this.bonusTimerText.setText(`18s \u2014 Send ${seg.line.toUpperCase()} Train!`);
      this.hooks.audio.playSfx("bonus", { volume: 0.65 });
      this.hooks.onAlert(`${tpl.title} at ${seg.stationName}! Send a ${seg.line === "cp" ? "Central Pacific" : "Union Pacific"} train on time!`, "bonus", 5e3);
    }
    checkVictory() {
      if (this.screenMode !== "playing") return;
      const cpDone = this.getBuiltCount("cp") >= 10;
      const upDone = this.getBuiltCount("up") >= 10;
      const zonesDone = this.dials.every((d) => d.locked);
      if (cpDone && upDone && !zonesDone) {
        if (!this.dialsOpen) {
          this.hooks.onAlert("Rails joined at Promontory Summit! Unify all 4 Time Zones [T] to drive the Golden Spike!", "bonus", 5e3);
        }
        return;
      }
      if (cpDone && upDone && zonesDone) {
        this.screenMode = "victory";
        this.dialsOpen = false;
        this.score += 500 + Math.round(this.morale * 5);
        this.hooks.audio.playSfx("golden_spike", { volume: 1 });
        this.spawnExplosionParticles(PROMONTORY_POS.x, PROMONTORY_POS.y, 16436245);
        this.spawnExplosionParticles(PROMONTORY_POS.x, PROMONTORY_POS.y, 16707722);
        this.hooks.onGameEnded(true, this.score, this.elapsedSec);
        this.emitUISync();
      }
    }
    spawnCallout(x, y, msg, color) {
      const t = this.add.text(x, y, msg, {
        fontFamily: "Spectral, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color,
        stroke: "#1e1007",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(24);
      this.callouts.push({ text: t, age: 0, maxAge: 1.45 });
    }
    spawnExplosionParticles(x, y, color) {
      for (let i = 0; i < 16; i++) {
        const ang = Math.PI * 2 * i / 16 + import_phaser.default.Math.FloatBetween(-0.2, 0.2);
        const spd = import_phaser.default.Math.FloatBetween(35, 110);
        const c = this.add.circle(x, y, import_phaser.default.Math.FloatBetween(3, 6.5), color, 0.95).setDepth(20);
        this.puffs.push({
          circle: c,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          age: 0,
          maxAge: import_phaser.default.Math.FloatBetween(0.45, 0.8)
        });
      }
    }
    updateVisualEffects(dt) {
      this.steamEmitAccum += dt;
      if (this.steamEmitAccum >= 0.16) {
        this.steamEmitAccum = 0;
        for (const tr of this.trains) {
          if (tr.state === "running" || tr.state === "returning") {
            const c = this.add.circle(tr.x, tr.y - 4, 4.5, 16119284, 0.65).setDepth(14);
            this.puffs.push({
              circle: c,
              vx: import_phaser.default.Math.FloatBetween(-8, 8),
              vy: import_phaser.default.Math.FloatBetween(-24, -14),
              age: 0,
              maxAge: 0.75
            });
          }
        }
      }
      for (let i = this.puffs.length - 1; i >= 0; i--) {
        const p = this.puffs[i];
        p.age += dt;
        if (p.age >= p.maxAge) {
          p.circle.destroy();
          this.puffs.splice(i, 1);
          continue;
        }
        p.circle.x += p.vx * dt;
        p.circle.y += p.vy * dt;
        const frac = p.age / p.maxAge;
        p.circle.setAlpha(0.75 * (1 - frac));
        p.circle.setScale(1 + frac * 1.1);
      }
      for (let i = this.callouts.length - 1; i >= 0; i--) {
        const c = this.callouts[i];
        c.age += dt;
        if (c.age >= c.maxAge) {
          c.text.destroy();
          this.callouts.splice(i, 1);
          continue;
        }
        c.text.y -= 24 * dt;
        c.text.setAlpha(1 - c.age / c.maxAge);
      }
      if (this.blizzardTimer > 0) {
        for (const f of this.snowFlakes) {
          f.x += f.vx * dt;
          f.y += f.vy * dt;
          if (f.y > 530) f.y = 175;
          if (f.x < 130) f.x = 530;
        }
      }
    }
    redrawWorld() {
      this.trackGfx.clear();
      this.overlayGfx.clear();
      const pulse = 0.5 + 0.5 * Math.sin(this.time.now * 8e-3);
      for (const seg of this.segments) {
        const dx = seg.end.x - seg.start.x;
        const dy = seg.end.y - seg.start.y;
        const len = seg.length;
        const nx = -dy / len;
        const ny = dx / len;
        if (!seg.built) {
          const steps = 6;
          this.trackGfx.lineStyle(3, seg.line === "cp" ? 12071463 : 2448020, 0.42);
          for (let k = 0; k < steps; k += 2) {
            const t0 = k / steps;
            const t1 = Math.min(1, (k + 1) / steps);
            this.trackGfx.lineBetween(
              seg.start.x + dx * t0,
              seg.start.y + dy * t0,
              seg.start.x + dx * t1,
              seg.start.y + dy * t1
            );
          }
          if (seg.buildProgress > 0.01) {
            const px = seg.start.x + dx * seg.buildProgress;
            const py = seg.start.y + dy * seg.buildProgress;
            this.trackGfx.lineStyle(7, 6043679, 0.9);
            this.trackGfx.lineBetween(seg.start.x, seg.start.y, px, py);
            this.trackGfx.lineStyle(2.5, 15911790, 0.95);
            this.trackGfx.lineBetween(seg.start.x, seg.start.y, px, py);
          }
        } else {
          this.trackGfx.lineStyle(13, 4864040, 0.55);
          this.trackGfx.lineBetween(seg.start.x, seg.start.y, seg.end.x, seg.end.y);
          const tieCount = Math.max(4, Math.floor(len / 9));
          this.trackGfx.lineStyle(2.5, 3875603, 0.95);
          for (let t = 1; t < tieCount; t++) {
            const f = t / tieCount;
            const tx = seg.start.x + dx * f;
            const ty = seg.start.y + dy * f;
            this.trackGfx.lineBetween(tx - nx * 6.5, ty - ny * 6.5, tx + nx * 6.5, ty + ny * 6.5);
          }
          const railColor = seg.badGauge ? pulse > 0.5 ? 15680580 : 16096779 : 14412542;
          const railSpread = seg.badGauge ? 5.2 : 3.2;
          this.trackGfx.lineStyle(2, railColor, 0.95);
          this.trackGfx.lineBetween(
            seg.start.x + nx * railSpread,
            seg.start.y + ny * railSpread,
            seg.end.x + nx * (seg.badGauge ? 2 : railSpread),
            seg.end.y + ny * (seg.badGauge ? 2 : railSpread)
          );
          this.trackGfx.lineBetween(
            seg.start.x - nx * railSpread,
            seg.start.y - ny * railSpread,
            seg.end.x - nx * (seg.badGauge ? 6.2 : railSpread),
            seg.end.y - ny * (seg.badGauge ? 6.2 : railSpread)
          );
        }
        if (seg.stationName) {
          this.trackGfx.fillStyle(15911790, 0.95);
          this.trackGfx.fillCircle(seg.mid.x, seg.mid.y - 16, 4.5);
          this.trackGfx.lineStyle(1.5, 2758672, 1);
          this.trackGfx.strokeCircle(seg.mid.x, seg.mid.y - 16, 4.5);
        }
        if (seg.hasGranite) {
          this.overlayGfx.lineStyle(2.5, seg.blastingTimer > 0 ? 16347926 : 16436245, 0.55 + pulse * 0.45);
          this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 24 + pulse * 4);
        } else if (seg.hasSnow) {
          this.overlayGfx.lineStyle(2.5, 3718648, 0.6 + pulse * 0.4);
          this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 24 + pulse * 4);
        } else if (seg.badGauge) {
          this.overlayGfx.lineStyle(3, 15680580, 0.65 + pulse * 0.35);
          this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 22 + pulse * 4);
        } else if (this.activeTool === "snowshed" && seg.isMountain && seg.built && !seg.hasSnowshed) {
          this.overlayGfx.lineStyle(2.5, 4906624, 0.65 + pulse * 0.35);
          this.overlayGfx.strokeCircle(seg.mid.x, seg.mid.y, 22);
        }
      }
      for (const line of ["cp", "up"]) {
        const frontier = this.segments.find((s) => s.line === line && !s.built);
        if (frontier) {
          const cx = frontier.start.x + (frontier.end.x - frontier.start.x) * frontier.buildProgress;
          const cy = frontier.start.y + (frontier.end.y - frontier.start.y) * frontier.buildProgress;
          const color = line === "cp" ? 16281969 : 6333946;
          this.overlayGfx.fillStyle(color, 0.85);
          this.overlayGfx.fillCircle(cx, cy, 7 + pulse * 2.5);
          this.overlayGfx.lineStyle(2, 16777215, 0.9);
          this.overlayGfx.strokeCircle(cx, cy, 7 + pulse * 2.5);
        }
      }
      if (this.blizzardTimer > 0) {
        const alpha = Math.min(1, this.blizzardTimer / 1.5);
        this.overlayGfx.fillStyle(14742270, 0.16 * alpha);
        this.overlayGfx.fillRect(140, 175, 390, 355);
        this.overlayGfx.fillStyle(16777215, 0.8 * alpha);
        for (const f of this.snowFlakes) {
          this.overlayGfx.fillCircle(f.x, f.y, f.r);
        }
      }
    }
    getStateSnapshot() {
      const unifiedZones = this.dials.filter((d) => d.locked).length;
      return {
        screen: this.screenMode,
        score: this.score,
        lives: Math.max(0, Math.ceil(this.morale / 25)),
        morale: Math.round(this.morale),
        elapsedSec: Math.round(this.elapsedSec * 10) / 10,
        cpBuilt: this.getBuiltCount("cp"),
        upBuilt: this.getBuiltCount("up"),
        totalSegmentsPerLine: 10,
        cpSupply: Math.round(this.cpSupply),
        upSupply: Math.round(this.upSupply),
        dynamite: this.dynamite,
        timber: this.timber,
        activeTool: this.activeTool,
        cpSwitchOpen: this.cpSwitchOpen,
        upSwitchOpen: this.upSwitchOpen,
        unifiedZones,
        allZonesUnified: unifiedZones === 4,
        dialsOpen: this.dialsOpen,
        blizzardActive: this.blizzardTimer > 0,
        activeTrains: this.trains.length,
        activeBonus: this.activeBonus ? this.activeBonus.title : null,
        player: {
          x: Math.round(this.pointerWorld.x),
          y: Math.round(this.pointerWorld.y),
          tool: this.activeTool
        }
      };
    }
    emitUISync() {
      if (!this.hooks) return;
      this.hooks.onSyncUI(this.getStateSnapshot(), this.dials, {
        cp: this.cpCooldown,
        up: this.upCooldown
      });
    }
  };

  // src/main.ts
  var DEFAULT_RECORDS = {
    bestScore: 0,
    fastestWinSec: null,
    victories: 0
  };
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const loadedRaw = await loadState("golden_spike_records", DEFAULT_RECORDS);
    const records = {
      bestScore: Number.isFinite(loadedRaw?.bestScore) ? Number(loadedRaw.bestScore) : 0,
      fastestWinSec: loadedRaw?.fastestWinSec !== null && Number.isFinite(loadedRaw?.fastestWinSec) ? Number(loadedRaw.fastestWinSec) : null,
      victories: Number.isFinite(loadedRaw?.victories) ? Number(loadedRaw.victories) : 0
    };
    const audio = new GameAudio();
    void audio.init();
    const mapScene = new MapScene();
    const ui = new GameUI({
      onStart: () => mapScene.startGame(),
      onRestart: () => mapScene.restartGame(),
      onDispatch: (line) => {
        mapScene.dispatchTrain(line);
      },
      onSelectTool: (tool) => mapScene.selectTool(tool),
      onToggleDials: (open) => mapScene.setDialsOpen(open),
      onAdjustDial: (id, delta) => mapScene.adjustDial(id, delta),
      onSnapDial: (id) => mapScene.snapDial(id),
      onTogglePause: () => mapScene.togglePause(),
      onToggleMute: () => {
        const muted = audio.toggleMute();
        ui.setMuteState(muted);
      }
    });
    ui.setRecords(records);
    ui.setMuteState(audio.isMuted());
    mapScene.setHooks({
      audio,
      onSyncUI: (state, dials, cooldowns) => {
        ui.sync(state, dials, cooldowns, records);
      },
      onAlert: (msg, variant = "info", durationMs) => {
        ui.showAlert(msg, variant, durationMs);
      },
      onGameEnded: (victory, score, elapsedSec) => {
        if (score > records.bestScore) {
          records.bestScore = score;
        }
        if (victory) {
          records.victories += 1;
          if (records.fastestWinSec === null || elapsedSec < records.fastestWinSec) {
            records.fastestWinSec = Math.round(elapsedSec);
          }
        }
        ui.setRecords(records);
        void saveState("golden_spike_records", records);
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1c120c",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (ev) => {
      const key = ev.key.toLowerCase();
      const snap = mapScene.getStateSnapshot();
      if (snap.screen === "title" && (key === "enter" || key === " ")) {
        ev.preventDefault();
        mapScene.startGame();
        return;
      }
      if (snap.screen !== "playing" && snap.screen !== "paused") return;
      if (key === "1") mapScene.selectTool("dynamite");
      else if (key === "2") mapScene.selectTool("shovel");
      else if (key === "3") mapScene.selectTool("snowshed");
      else if (key === "4") mapScene.selectTool("gauge");
      else if (key === "q") mapScene.dispatchTrain("cp");
      else if (key === "e") mapScene.dispatchTrain("up");
      else if (key === "t") mapScene.setDialsOpen(!snap.dialsOpen);
      else if (key === "escape" && snap.dialsOpen) mapScene.setDialsOpen(false);
      else if (key === " ") {
        ev.preventDefault();
        mapScene.togglePause();
      } else if (key === "m") {
        const muted = audio.toggleMute();
        ui.setMuteState(muted);
      }
    });
    registerAutoSave(() => ({ golden_spike_records: records }), { intervalMs: 15e3 });
    window.game = {
      get state() {
        return mapScene.getStateSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 30));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          mapScene.stepSimulation(dt);
        }
      },
      pause() {
        if (mapScene.getStateSnapshot().screen === "playing") {
          mapScene.togglePause();
        }
      },
      resume() {
        if (mapScene.getStateSnapshot().screen === "paused") {
          mapScene.togglePause();
        }
      },
      start() {
        mapScene.startGame();
      },
      restart() {
        mapScene.restartGame();
      },
      dispatchTrain(line) {
        return mapScene.dispatchTrain(line);
      },
      openDials(open) {
        mapScene.setDialsOpen(open);
      },
      alignAllDials() {
        mapScene.alignAllDials();
      },
      selectTool(tool) {
        mapScene.selectTool(tool);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWk0WjJiQy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2NvbmZpZy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBHYW1lVUkgfSBmcm9tICcuL3VpJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgU2F2ZWRSZWNvcmRzIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IERFRkFVTFRfUkVDT1JEUzogU2F2ZWRSZWNvcmRzID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIGZhc3Rlc3RXaW5TZWM6IG51bGwsXG4gIHZpY3RvcmllczogMCxcbn07XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBPRkwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBDYW52YXMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGV2ZW4gaWYgZm9udHMgY2hlY2sgcmVqZWN0c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGxvYWRlZFJhdyA9IGF3YWl0IGxvYWRTdGF0ZTxQYXJ0aWFsPFNhdmVkUmVjb3Jkcz4+KCdnb2xkZW5fc3Bpa2VfcmVjb3JkcycsIERFRkFVTFRfUkVDT1JEUyk7XG4gIGNvbnN0IHJlY29yZHM6IFNhdmVkUmVjb3JkcyA9IHtcbiAgICBiZXN0U2NvcmU6IE51bWJlci5pc0Zpbml0ZShsb2FkZWRSYXc/LmJlc3RTY29yZSkgPyBOdW1iZXIobG9hZGVkUmF3LmJlc3RTY29yZSkgOiAwLFxuICAgIGZhc3Rlc3RXaW5TZWM6XG4gICAgICBsb2FkZWRSYXc/LmZhc3Rlc3RXaW5TZWMgIT09IG51bGwgJiYgTnVtYmVyLmlzRmluaXRlKGxvYWRlZFJhdz8uZmFzdGVzdFdpblNlYylcbiAgICAgICAgPyBOdW1iZXIobG9hZGVkUmF3LmZhc3Rlc3RXaW5TZWMpXG4gICAgICAgIDogbnVsbCxcbiAgICB2aWN0b3JpZXM6IE51bWJlci5pc0Zpbml0ZShsb2FkZWRSYXc/LnZpY3RvcmllcykgPyBOdW1iZXIobG9hZGVkUmF3LnZpY3RvcmllcykgOiAwLFxuICB9O1xuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICB2b2lkIGF1ZGlvLmluaXQoKTtcblxuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuXG4gIGNvbnN0IHVpID0gbmV3IEdhbWVVSSh7XG4gICAgb25TdGFydDogKCkgPT4gbWFwU2NlbmUuc3RhcnRHYW1lKCksXG4gICAgb25SZXN0YXJ0OiAoKSA9PiBtYXBTY2VuZS5yZXN0YXJ0R2FtZSgpLFxuICAgIG9uRGlzcGF0Y2g6IChsaW5lKSA9PiB7XG4gICAgICBtYXBTY2VuZS5kaXNwYXRjaFRyYWluKGxpbmUpO1xuICAgIH0sXG4gICAgb25TZWxlY3RUb29sOiAodG9vbCkgPT4gbWFwU2NlbmUuc2VsZWN0VG9vbCh0b29sKSxcbiAgICBvblRvZ2dsZURpYWxzOiAob3BlbikgPT4gbWFwU2NlbmUuc2V0RGlhbHNPcGVuKG9wZW4pLFxuICAgIG9uQWRqdXN0RGlhbDogKGlkLCBkZWx0YSkgPT4gbWFwU2NlbmUuYWRqdXN0RGlhbChpZCwgZGVsdGEpLFxuICAgIG9uU25hcERpYWw6IChpZCkgPT4gbWFwU2NlbmUuc25hcERpYWwoaWQpLFxuICAgIG9uVG9nZ2xlUGF1c2U6ICgpID0+IG1hcFNjZW5lLnRvZ2dsZVBhdXNlKCksXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHVpLnNldE11dGVTdGF0ZShtdXRlZCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgdWkuc2V0UmVjb3JkcyhyZWNvcmRzKTtcbiAgdWkuc2V0TXV0ZVN0YXRlKGF1ZGlvLmlzTXV0ZWQoKSk7XG5cbiAgbWFwU2NlbmUuc2V0SG9va3Moe1xuICAgIGF1ZGlvLFxuICAgIG9uU3luY1VJOiAoc3RhdGUsIGRpYWxzLCBjb29sZG93bnMpID0+IHtcbiAgICAgIHVpLnN5bmMoc3RhdGUsIGRpYWxzLCBjb29sZG93bnMsIHJlY29yZHMpO1xuICAgIH0sXG4gICAgb25BbGVydDogKG1zZywgdmFyaWFudCA9ICdpbmZvJywgZHVyYXRpb25NcykgPT4ge1xuICAgICAgdWkuc2hvd0FsZXJ0KG1zZywgdmFyaWFudCwgZHVyYXRpb25Ncyk7XG4gICAgfSxcbiAgICBvbkdhbWVFbmRlZDogKHZpY3RvcnksIHNjb3JlLCBlbGFwc2VkU2VjKSA9PiB7XG4gICAgICBpZiAoc2NvcmUgPiByZWNvcmRzLmJlc3RTY29yZSkge1xuICAgICAgICByZWNvcmRzLmJlc3RTY29yZSA9IHNjb3JlO1xuICAgICAgfVxuICAgICAgaWYgKHZpY3RvcnkpIHtcbiAgICAgICAgcmVjb3Jkcy52aWN0b3JpZXMgKz0gMTtcbiAgICAgICAgaWYgKHJlY29yZHMuZmFzdGVzdFdpblNlYyA9PT0gbnVsbCB8fCBlbGFwc2VkU2VjIDwgcmVjb3Jkcy5mYXN0ZXN0V2luU2VjKSB7XG4gICAgICAgICAgcmVjb3Jkcy5mYXN0ZXN0V2luU2VjID0gTWF0aC5yb3VuZChlbGFwc2VkU2VjKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdWkuc2V0UmVjb3JkcyhyZWNvcmRzKTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKCdnb2xkZW5fc3Bpa2VfcmVjb3JkcycsIHJlY29yZHMpO1xuICAgIH0sXG4gIH0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYzEyMGMnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIFdlYkdMIGNvbnRleHQgbG9zcyByZWNvdmVyeSBzYWZlZ3VhcmRcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzICgxLTQgdG9vbHMsIFEvRSBkaXNwYXRjaCwgVCB0aW1lLXpvbmUgZGlhbHMsIFNwYWNlIHBhdXNlLCBNIG11dGUpXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGV2KSA9PiB7XG4gICAgY29uc3Qga2V5ID0gZXYua2V5LnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3Qgc25hcCA9IG1hcFNjZW5lLmdldFN0YXRlU25hcHNob3QoKTtcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGtleSA9PT0gJ2VudGVyJyB8fCBrZXkgPT09ICcgJykpIHtcbiAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBtYXBTY2VuZS5zdGFydEdhbWUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycgJiYgc25hcC5zY3JlZW4gIT09ICdwYXVzZWQnKSByZXR1cm47XG5cbiAgICBpZiAoa2V5ID09PSAnMScpIG1hcFNjZW5lLnNlbGVjdFRvb2woJ2R5bmFtaXRlJyk7XG4gICAgZWxzZSBpZiAoa2V5ID09PSAnMicpIG1hcFNjZW5lLnNlbGVjdFRvb2woJ3Nob3ZlbCcpO1xuICAgIGVsc2UgaWYgKGtleSA9PT0gJzMnKSBtYXBTY2VuZS5zZWxlY3RUb29sKCdzbm93c2hlZCcpO1xuICAgIGVsc2UgaWYgKGtleSA9PT0gJzQnKSBtYXBTY2VuZS5zZWxlY3RUb29sKCdnYXVnZScpO1xuICAgIGVsc2UgaWYgKGtleSA9PT0gJ3EnKSBtYXBTY2VuZS5kaXNwYXRjaFRyYWluKCdjcCcpO1xuICAgIGVsc2UgaWYgKGtleSA9PT0gJ2UnKSBtYXBTY2VuZS5kaXNwYXRjaFRyYWluKCd1cCcpO1xuICAgIGVsc2UgaWYgKGtleSA9PT0gJ3QnKSBtYXBTY2VuZS5zZXREaWFsc09wZW4oIXNuYXAuZGlhbHNPcGVuKTtcbiAgICBlbHNlIGlmIChrZXkgPT09ICdlc2NhcGUnICYmIHNuYXAuZGlhbHNPcGVuKSBtYXBTY2VuZS5zZXREaWFsc09wZW4oZmFsc2UpO1xuICAgIGVsc2UgaWYgKGtleSA9PT0gJyAnKSB7XG4gICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgbWFwU2NlbmUudG9nZ2xlUGF1c2UoKTtcbiAgICB9IGVsc2UgaWYgKGtleSA9PT0gJ20nKSB7XG4gICAgICBjb25zdCBtdXRlZCA9IGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHVpLnNldE11dGVTdGF0ZShtdXRlZCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBBdXRvLXNhdmUgbGlmZXRpbWUgcmVjb3JkcyBvbiB0YWIgY2xvc2VcbiAgcmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiAoeyBnb2xkZW5fc3Bpa2VfcmVjb3JkczogcmVjb3JkcyB9KSwgeyBpbnRlcnZhbE1zOiAxNTAwMCB9KTtcblxuICAvLyBFeHBvc2UgdHlwZWQgd2luZG93LmdhbWUgaGFuZGxlIGZvciBkZXRlcm1pbmlzdGljIHBsYXl0ZXN0aW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBtYXBTY2VuZS5nZXRTdGF0ZVNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDMwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBtYXBTY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGlmIChtYXBTY2VuZS5nZXRTdGF0ZVNuYXBzaG90KCkuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgbWFwU2NlbmUudG9nZ2xlUGF1c2UoKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGlmIChtYXBTY2VuZS5nZXRTdGF0ZVNuYXBzaG90KCkuc2NyZWVuID09PSAncGF1c2VkJykge1xuICAgICAgICBtYXBTY2VuZS50b2dnbGVQYXVzZSgpO1xuICAgICAgfVxuICAgIH0sXG4gICAgc3RhcnQoKSB7XG4gICAgICBtYXBTY2VuZS5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBtYXBTY2VuZS5yZXN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hUcmFpbihsaW5lKSB7XG4gICAgICByZXR1cm4gbWFwU2NlbmUuZGlzcGF0Y2hUcmFpbihsaW5lKTtcbiAgICB9LFxuICAgIG9wZW5EaWFscyhvcGVuKSB7XG4gICAgICBtYXBTY2VuZS5zZXREaWFsc09wZW4ob3Blbik7XG4gICAgfSxcbiAgICBhbGlnbkFsbERpYWxzKCkge1xuICAgICAgbWFwU2NlbmUuYWxpZ25BbGxEaWFscygpO1xuICAgIH0sXG4gICAgc2VsZWN0VG9vbCh0b29sKSB7XG4gICAgICBtYXBTY2VuZS5zZWxlY3RUb29sKHRvb2wpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdkeW5hbWl0ZSdcbiAgfCAnc2hvdmVsJ1xuICB8ICdoYW1tZXInXG4gIHwgJ3dyZW5jaCdcbiAgfCAnd2hpc3RsZSdcbiAgfCAnZGlhbCdcbiAgfCAnZ29sZGVuX3NwaWtlJ1xuICB8ICdhdmFsYW5jaGUnXG4gIHwgJ2JvbnVzJ1xuICB8ICd1aSc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2Zyb250aWVyX3JhZ3RpbWUubXAzJyxcbiAgZHluYW1pdGU6ICdhc3NldHMvYXVkaW8vc2Z4X2R5bmFtaXRlLndhdicsXG4gIHNob3ZlbDogJ2Fzc2V0cy9hdWRpby9zZnhfc2hvdmVsLndhdicsXG4gIGhhbW1lcjogJ2Fzc2V0cy9hdWRpby9zZnhfaGFtbWVyLndhdicsXG4gIHdyZW5jaDogJ2Fzc2V0cy9hdWRpby9zZnhfd3JlbmNoLndhdicsXG4gIHdoaXN0bGU6ICdhc3NldHMvYXVkaW8vc2Z4X3doaXN0bGUud2F2JyxcbiAgZGlhbDogJ2Fzc2V0cy9hdWRpby9zZnhfZGlhbF9jbGljay53YXYnLFxuICBnb2xkZW5fc3Bpa2U6ICdhc3NldHMvYXVkaW8vc2Z4X2dvbGRlbl9zcGlrZS53YXYnLFxuICBhdmFsYW5jaGU6ICdhc3NldHMvYXVkaW8vc2Z4X2F2YWxhbmNoZS53YXYnLFxuICBib251czogJ2Fzc2V0cy9hdWRpby9zZnhfYm9udXMud2F2JyxcbiAgdWk6ICdhc3NldHMvYXVkaW8vc2Z4X3VpLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2dvbGRlbl9zcGlrZV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoVFJBQ0tTKTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChrZXk6IFNmeEtleSwgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyByYXRlPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCB7XG4gICAgICB2b2x1bWU6IG9wdHM/LnZvbHVtZSA/PyAwLjgsXG4gICAgICByYXRlOiBvcHRzPy5yYXRlID8/IDEsXG4gICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA0LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEdhbWVTdGF0ZVNuYXBzaG90LCBMaW5lSWQsIFNhdmVkUmVjb3JkcywgVGltZVpvbmVEaWFsLCBUb29sSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25EaXNwYXRjaDogKGxpbmU6IExpbmVJZCkgPT4gdm9pZDtcbiAgb25TZWxlY3RUb29sOiAodG9vbDogVG9vbElkKSA9PiB2b2lkO1xuICBvblRvZ2dsZURpYWxzOiAob3BlbjogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25BZGp1c3REaWFsOiAoaWQ6IFRpbWVab25lRGlhbFsnaWQnXSwgZGVsdGFNaW51dGVzOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uU25hcERpYWw6IChpZDogVGltZVpvbmVEaWFsWydpZCddKSA9PiB2b2lkO1xuICBvblRvZ2dsZVBhdXNlOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGZvcm1hdENsb2NrKHRvdGFsTWludXRlczogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3Qgbm9ybSA9ICgodG90YWxNaW51dGVzICUgMTQ0MCkgKyAxNDQwKSAlIDE0NDA7XG4gIGxldCBoID0gTWF0aC5mbG9vcihub3JtIC8gNjApO1xuICBjb25zdCBtID0gbm9ybSAlIDYwO1xuICBjb25zdCBhbXBtID0gaCA+PSAxMiA/ICdQTScgOiAnQU0nO1xuICBoID0gaCAlIDEyO1xuICBpZiAoaCA9PT0gMCkgaCA9IDEyO1xuICByZXR1cm4gYCR7aH06JHttLnRvU3RyaW5nKCkucGFkU3RhcnQoMiwgJzAnKX0gJHthbXBtfWA7XG59XG5cbmZ1bmN0aW9uIGZvcm1hdEVsYXBzZWQoc2VjOiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCB0b3RhbCA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3Ioc2VjKSk7XG4gIGNvbnN0IG0gPSBNYXRoLmZsb29yKHRvdGFsIC8gNjApO1xuICBjb25zdCBzID0gdG90YWwgJSA2MDtcbiAgcmV0dXJuIGAke219OiR7cy50b1N0cmluZygpLnBhZFN0YXJ0KDIsICcwJyl9YDtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVVSSB7XG4gIHByaXZhdGUgY2FsbGJhY2tzOiBVSUNhbGxiYWNrcztcbiAgcHJpdmF0ZSB0b3BIdWQ6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJvdHRvbUh1ZDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaWFsT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYWxlcnRCYW5uZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGFsZXJ0SGlkZVRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgY3BQcm9nVGV4dDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY3BQcm9nRmlsbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdXBQcm9nVGV4dDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdXBQcm9nRmlsbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbW9yYWxlVmFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzY29yZVZhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgem9uZXNWYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0blBhdXNlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGJ0bkRpc3BhdGNoQ3A6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkRpc3BhdGNoVXA6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGNwU3VwcGx5U3ViOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB1cFN1cHBseVN1YjogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBjb3VudER5bmFtaXRlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjb3VudFRpbWJlcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuT3BlbkRpYWxzOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBkaWFsQnRuU3ViOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0b29sQnV0dG9uczogTWFwPFRvb2xJZCwgSFRNTEJ1dHRvbkVsZW1lbnQ+ID0gbmV3IE1hcCgpO1xuXG4gIHByaXZhdGUgZGlhbHNHcmlkOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaWFsU3RhdHVzVGV4dDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVCZXN0UmVjb3JkOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGVuZEV5ZWJyb3c6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZEhlYWRpbmc6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZERlc2M6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZFNjb3JlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRUaW1lOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRCZXN0OiBIVE1MRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihjYWxsYmFja3M6IFVJQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG5cbiAgICB0aGlzLnRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICAgIHRoaXMuYm90dG9tSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1odWQnKSE7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLmRpYWxPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpYWwtb3ZlcmxheScpITtcbiAgICB0aGlzLmVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG4gICAgdGhpcy5hbGVydEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGVydC1iYW5uZXInKSE7XG5cbiAgICB0aGlzLmNwUHJvZ1RleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3AtcHJvZ3Jlc3MtdGV4dCcpITtcbiAgICB0aGlzLmNwUHJvZ0ZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3AtcHJvZ3Jlc3MtZmlsbCcpITtcbiAgICB0aGlzLnVwUHJvZ1RleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXAtcHJvZ3Jlc3MtdGV4dCcpITtcbiAgICB0aGlzLnVwUHJvZ0ZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXAtcHJvZ3Jlc3MtZmlsbCcpITtcbiAgICB0aGlzLm1vcmFsZVZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb3JhbGUtdmFsJykhO1xuICAgIHRoaXMuc2NvcmVWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NvcmUtdmFsJykhO1xuICAgIHRoaXMuem9uZXNWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnem9uZXMtdmFsJykhO1xuICAgIHRoaXMuYnRuUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLmJ0bkRpc3BhdGNoQ3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRpc3BhdGNoLWNwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5EaXNwYXRjaFVwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kaXNwYXRjaC11cCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuY3BTdXBwbHlTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Atc3VwcGx5LXN1YicpITtcbiAgICB0aGlzLnVwU3VwcGx5U3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VwLXN1cHBseS1zdWInKSE7XG5cbiAgICB0aGlzLmNvdW50RHluYW1pdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY291bnQtZHluYW1pdGUnKSE7XG4gICAgdGhpcy5jb3VudFRpbWJlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3VudC10aW1iZXInKSE7XG4gICAgdGhpcy5idG5PcGVuRGlhbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW9wZW4tZGlhbHMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmRpYWxCdG5TdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlhbC1idG4tc3ViJykhO1xuXG4gICAgdGhpcy5kaWFsc0dyaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlhbHMtZ3JpZCcpITtcbiAgICB0aGlzLmRpYWxTdGF0dXNUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpYWwtc3RhdHVzLXRleHQnKSE7XG4gICAgdGhpcy50aXRsZUJlc3RSZWNvcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdC1yZWNvcmQnKSE7XG5cbiAgICB0aGlzLmVuZEV5ZWJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWV5ZWJyb3cnKSE7XG4gICAgdGhpcy5lbmRIZWFkaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1oZWFkaW5nJykhO1xuICAgIHRoaXMuZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgICB0aGlzLmVuZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zY29yZScpITtcbiAgICB0aGlzLmVuZFRpbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpbWUnKSE7XG4gICAgdGhpcy5lbmRCZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1iZXN0JykhO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWdhbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc3RhcnQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRGlzcGF0Y2hDcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRGlzcGF0Y2goJ2NwJykpO1xuICAgIHRoaXMuYnRuRGlzcGF0Y2hVcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRGlzcGF0Y2goJ3VwJykpO1xuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZVBhdXNlKCkpO1xuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlTXV0ZSgpKTtcblxuICAgIHRoaXMuYnRuT3BlbkRpYWxzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVEaWFscyh0cnVlKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1kaWFscycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlRGlhbHMoZmFsc2UpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRvbmUtZGlhbHMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZURpYWxzKGZhbHNlKSk7XG5cbiAgICBjb25zdCB0b29sczogVG9vbElkW10gPSBbJ2R5bmFtaXRlJywgJ3Nob3ZlbCcsICdzbm93c2hlZCcsICdnYXVnZSddO1xuICAgIGZvciAoY29uc3QgdCBvZiB0b29scykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYHRvb2wtJHt0fWApIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmIChidG4pIHtcbiAgICAgICAgdGhpcy50b29sQnV0dG9ucy5zZXQodCwgYnRuKTtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2VsZWN0VG9vbCh0KTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFJlY29yZHMocmVjb3JkczogU2F2ZWRSZWNvcmRzKTogdm9pZCB7XG4gICAgaWYgKHJlY29yZHMuYmVzdFNjb3JlID4gMCkge1xuICAgICAgY29uc3QgZmFzdFRleHQgPSByZWNvcmRzLmZhc3Rlc3RXaW5TZWMgIT09IG51bGwgPyBgIFx1MjAyMiBGYXN0ZXN0IEdvbGRlbiBTcGlrZTogJHtmb3JtYXRFbGFwc2VkKHJlY29yZHMuZmFzdGVzdFdpblNlYyl9YCA6ICcnO1xuICAgICAgdGhpcy50aXRsZUJlc3RSZWNvcmQudGV4dENvbnRlbnQgPSBgQmVzdCBTdXJ2ZXkgU2NvcmU6ICR7cmVjb3Jkcy5iZXN0U2NvcmV9JHtmYXN0VGV4dH1gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpdGxlQmVzdFJlY29yZC50ZXh0Q29udGVudCA9ICdUaXA6IENsaWNrIG9ic3RhY2xlcyBkaXJlY3RseSBvbiB0aGUgbWFwIG9yIHBpY2sgYSB0b29sIGJlbG93Lic7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldE11dGVTdGF0ZShtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ01VVEUnIDogJ1NGWCc7XG4gIH1cblxuICBwdWJsaWMgc2hvd0FsZXJ0KG1lc3NhZ2U6IHN0cmluZywgdmFyaWFudDogJ2luZm8nIHwgJ2RhbmdlcicgfCAnYm9udXMnID0gJ2luZm8nLCBkdXJhdGlvbk1zID0gNDIwMCk6IHZvaWQge1xuICAgIHRoaXMuYWxlcnRCYW5uZXIudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NOYW1lID0gYGFsZXJ0LWJhbm5lciB2aXNpYmxlICR7dmFyaWFudCA9PT0gJ2luZm8nID8gJycgOiB2YXJpYW50fWA7XG4gICAgaWYgKHRoaXMuYWxlcnRIaWRlVGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmFsZXJ0SGlkZVRpbWVvdXQpO1xuICAgIH1cbiAgICB0aGlzLmFsZXJ0SGlkZVRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCBkdXJhdGlvbk1zKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jKFxuICAgIHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgICBkaWFsczogVGltZVpvbmVEaWFsW10sXG4gICAgY29vbGRvd25zOiB7IGNwOiBudW1iZXI7IHVwOiBudW1iZXIgfSxcbiAgICByZWNvcmRzOiBTYXZlZFJlY29yZHMsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZ09yUGF1c2VkID0gc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgfHwgc3RhdGUuc2NyZWVuID09PSAncGF1c2VkJztcblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCBzdGF0ZS5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCAhaXNQbGF5aW5nT3JQYXVzZWQpO1xuICAgIHRoaXMuYm90dG9tSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCAhaXNQbGF5aW5nT3JQYXVzZWQpO1xuICAgIHRoaXMuZGlhbE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFzdGF0ZS5kaWFsc09wZW4gfHwgIWlzUGxheWluZ09yUGF1c2VkKTtcblxuICAgIGNvbnN0IGlzRW5kZWQgPSBzdGF0ZS5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCAhaXNFbmRlZCk7XG5cbiAgICBpZiAoaXNFbmRlZCkge1xuICAgICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICAgIHRoaXMuZW5kRXllYnJvdy50ZXh0Q29udGVudCA9ICdQcm9tb250b3J5IFN1bW1pdCBcdTIwMTQgTWF5IDEwLCAxODY5JztcbiAgICAgICAgdGhpcy5lbmRIZWFkaW5nLnRleHRDb250ZW50ID0gJ0dvbGRlbiBTcGlrZSBEcml2ZW4hJztcbiAgICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgICAnQ2VudHJhbCBQYWNpZmljIGFuZCBVbmlvbiBQYWNpZmljIGhhdmUgam9pbmVkIHJhaWxzIGFjcm9zcyB0aGUgY29udGluZW50LCBhbmQgYWxsIGZvdXIgQW1lcmljYW4gdGltZSB6b25lcyBydW4gb24gc3RhbmRhcmRpemVkIDEtaG91ciByYWlscm9hZCB0aW1lISc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSAnRGlzcGF0Y2ggSGFsdGVkJztcbiAgICAgICAgdGhpcy5lbmRIZWFkaW5nLnRleHRDb250ZW50ID0gJ1N1cnZleSBNb3JhbGUgRGVwbGV0ZWQnO1xuICAgICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdUb28gbWFueSBzdGFsbGVkIHRyYWlucyBhbmQgbW91bnRhaW4gc2V0YmFja3MgaGFsdGVkIGNvbnN0cnVjdGlvbi4gQ2xlYXIgc25vd2RyaWZ0cywgZml4IGNyb29rZWQgZ2F1Z2VzLCBhbmQgdXNlIHNpZGluZyBzd2l0Y2hlcyB0byBrZWVwIHN1cHBsaWVzIG1vdmluZyEnO1xuICAgICAgfVxuICAgICAgdGhpcy5lbmRTY29yZS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5zY29yZSk7XG4gICAgICB0aGlzLmVuZFRpbWUudGV4dENvbnRlbnQgPSBmb3JtYXRFbGFwc2VkKHN0YXRlLmVsYXBzZWRTZWMpO1xuICAgICAgdGhpcy5lbmRCZXN0LnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGgubWF4KHJlY29yZHMuYmVzdFNjb3JlLCBzdGF0ZS5zY29yZSkpO1xuICAgIH1cblxuICAgIC8vIFByb2dyZXNzIEJhcnNcbiAgICBjb25zdCBjcFBjdCA9IE1hdGgucm91bmQoKHN0YXRlLmNwQnVpbHQgLyBzdGF0ZS50b3RhbFNlZ21lbnRzUGVyTGluZSkgKiAxMDApO1xuICAgIGNvbnN0IHVwUGN0ID0gTWF0aC5yb3VuZCgoc3RhdGUudXBCdWlsdCAvIHN0YXRlLnRvdGFsU2VnbWVudHNQZXJMaW5lKSAqIDEwMCk7XG4gICAgdGhpcy5jcFByb2dUZXh0LnRleHRDb250ZW50ID0gYCR7c3RhdGUuY3BCdWlsdH0vJHtzdGF0ZS50b3RhbFNlZ21lbnRzUGVyTGluZX1gO1xuICAgIHRoaXMuY3BQcm9nRmlsbC5zdHlsZS53aWR0aCA9IGAke2NwUGN0fSVgO1xuICAgIHRoaXMudXBQcm9nVGV4dC50ZXh0Q29udGVudCA9IGAke3N0YXRlLnVwQnVpbHR9LyR7c3RhdGUudG90YWxTZWdtZW50c1BlckxpbmV9YDtcbiAgICB0aGlzLnVwUHJvZ0ZpbGwuc3R5bGUud2lkdGggPSBgJHt1cFBjdH0lYDtcblxuICAgIC8vIENlbnRlciBTdGF0c1xuICAgIHRoaXMubW9yYWxlVmFsLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzdGF0ZS5tb3JhbGUpfSVgO1xuICAgIHRoaXMubW9yYWxlVmFsLmNsYXNzTGlzdC50b2dnbGUoJ2xvdycsIHN0YXRlLm1vcmFsZSA8PSAzMCk7XG4gICAgdGhpcy5zY29yZVZhbC50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5zY29yZSk7XG4gICAgdGhpcy56b25lc1ZhbC50ZXh0Q29udGVudCA9IGAke3N0YXRlLnVuaWZpZWRab25lc30vNGA7XG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHN0YXRlLnNjcmVlbiA9PT0gJ3BhdXNlZCcgPyAnUExBWScgOiAnSUknO1xuXG4gICAgLy8gRGlzcGF0Y2ggQnV0dG9uc1xuICAgIHRoaXMuYnRuRGlzcGF0Y2hDcC5kaXNhYmxlZCA9IGNvb2xkb3ducy5jcCA+IDAgfHwgc3RhdGUuY3BCdWlsdCA9PT0gMDtcbiAgICB0aGlzLmJ0bkRpc3BhdGNoVXAuZGlzYWJsZWQgPSBjb29sZG93bnMudXAgPiAwIHx8IHN0YXRlLnVwQnVpbHQgPT09IDA7XG4gICAgdGhpcy5jcFN1cHBseVN1Yi50ZXh0Q29udGVudCA9XG4gICAgICBjb29sZG93bnMuY3AgPiAwID8gYFJlYWR5OiAke01hdGguY2VpbChjb29sZG93bnMuY3ApfXNgIDogYENyZXc6ICR7TWF0aC5yb3VuZChzdGF0ZS5jcFN1cHBseSl9JWA7XG4gICAgdGhpcy51cFN1cHBseVN1Yi50ZXh0Q29udGVudCA9XG4gICAgICBjb29sZG93bnMudXAgPiAwID8gYFJlYWR5OiAke01hdGguY2VpbChjb29sZG93bnMudXApfXNgIDogYENyZXc6ICR7TWF0aC5yb3VuZChzdGF0ZS51cFN1cHBseSl9JWA7XG5cbiAgICAvLyBSZXNvdXJjZXMgJiBUb29sc1xuICAgIHRoaXMuY291bnREeW5hbWl0ZS50ZXh0Q29udGVudCA9IGB4JHtzdGF0ZS5keW5hbWl0ZX1gO1xuICAgIHRoaXMuY291bnRUaW1iZXIudGV4dENvbnRlbnQgPSBgeCR7c3RhdGUudGltYmVyfWA7XG5cbiAgICBmb3IgKGNvbnN0IFt0b29sLCBidG5dIG9mIHRoaXMudG9vbEJ1dHRvbnMuZW50cmllcygpKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3RhdGUuYWN0aXZlVG9vbCA9PT0gdG9vbCk7XG4gICAgfVxuXG4gICAgLy8gRGlhbCB0b2dnbGUgYnV0dG9uXG4gICAgY29uc3QgdXJnZW50RGlhbHMgPSAhc3RhdGUuYWxsWm9uZXNVbmlmaWVkICYmIChzdGF0ZS5jcEJ1aWx0ICsgc3RhdGUudXBCdWlsdCA+PSAxMCk7XG4gICAgdGhpcy5idG5PcGVuRGlhbHMuY2xhc3NMaXN0LnRvZ2dsZSgndXJnZW50JywgdXJnZW50RGlhbHMpO1xuICAgIHRoaXMuYnRuT3BlbkRpYWxzLmNsYXNzTGlzdC50b2dnbGUoJ3VuaWZpZWQnLCBzdGF0ZS5hbGxab25lc1VuaWZpZWQpO1xuICAgIHRoaXMuZGlhbEJ0blN1Yi50ZXh0Q29udGVudCA9IHN0YXRlLmFsbFpvbmVzVW5pZmllZCA/ICdTdGFuZGFyZGl6ZWQhJyA6IGAke3N0YXRlLnVuaWZpZWRab25lc30vNCBVbmlmaWVkYDtcblxuICAgIGlmIChzdGF0ZS5kaWFsc09wZW4pIHtcbiAgICAgIHRoaXMucmVuZGVyRGlhbHMoZGlhbHMpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZW5kZXJEaWFscyhkaWFsczogVGltZVpvbmVEaWFsW10pOiB2b2lkIHtcbiAgICBjb25zdCB1bmlmaWVkID0gZGlhbHMuZmlsdGVyKChkKSA9PiBkLmxvY2tlZCkubGVuZ3RoO1xuICAgIHRoaXMuZGlhbFN0YXR1c1RleHQudGV4dENvbnRlbnQgPVxuICAgICAgdW5pZmllZCA9PT0gNFxuICAgICAgICA/ICdBbGwgNCBOYXRpb25hbCBUaW1lIFpvbmVzIFVuaWZpZWQhICgrMjUlIFRyYWluIFNwZWVkICYgU2FmZSBUaW1ldGFibGVzKSdcbiAgICAgICAgOiBgJHt1bmlmaWVkfSBvZiA0IE5hdGlvbmFsIFRpbWUgWm9uZXMgVW5pZmllZCBcdTIwMTQgTWF0Y2ggZWFjaCBjbG9jayB0byBpdHMgMS1ob3VyIG1lcmlkaWFuYDtcblxuICAgIHRoaXMuZGlhbHNHcmlkLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZGlhbCBvZiBkaWFscykge1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgZGlhbC1jYXJkJHtkaWFsLmxvY2tlZCA/ICcgbG9ja2VkJyA6ICcnfWA7XG5cbiAgICAgIGNvbnN0IG5vcm1NaW4gPSAoKGRpYWwuY3VycmVudE1pbnV0ZXMgJSA3MjApICsgNzIwKSAlIDcyMDtcbiAgICAgIGNvbnN0IG1pbkFuZ2xlID0gKG5vcm1NaW4gJSA2MCkgKiA2O1xuICAgICAgY29uc3QgaG91ckFuZ2xlID0gKG5vcm1NaW4gLyA2MCkgKiAzMDtcblxuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJkaWFsLXpvbmUtbmFtZVwiPiR7ZGlhbC5sYWJlbH08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRpYWwtY2l0eVwiPiR7ZGlhbC5jaXR5fTwvZGl2PlxuICAgICAgICA8c3ZnIGNsYXNzPVwid2F0Y2gtc3ZnXCIgdmlld0JveD1cIjAgMCAxMDAgMTAwXCIgYXJpYS1sYWJlbD1cIiR7ZGlhbC5sYWJlbH0gY2xvY2tcIj5cbiAgICAgICAgICA8Y2lyY2xlIGN4PVwiNTBcIiBjeT1cIjUwXCIgcj1cIjQ2XCIgZmlsbD1cIiMyYjFhMGVcIiBzdHJva2U9XCIke2RpYWwubG9ja2VkID8gJyM0YWRlODAnIDogJyNkNGE0NDYnfVwiIHN0cm9rZS13aWR0aD1cIjVcIi8+XG4gICAgICAgICAgPGNpcmNsZSBjeD1cIjUwXCIgY3k9XCI1MFwiIHI9XCIzOVwiIGZpbGw9XCIjZjdlYmQyXCIgc3Ryb2tlPVwiIzhjNjUyMFwiIHN0cm9rZS13aWR0aD1cIjJcIi8+XG4gICAgICAgICAgJHtbMCwgMzAsIDYwLCA5MCwgMTIwLCAxNTAsIDE4MCwgMjEwLCAyNDAsIDI3MCwgMzAwLCAzMzBdXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAoZGVnKSA9PlxuICAgICAgICAgICAgICAgIGA8bGluZSB4MT1cIjUwXCIgeTE9XCIxNFwiIHgyPVwiNTBcIiB5Mj1cIiR7ZGVnICUgOTAgPT09IDAgPyAyMSA6IDE4fVwiIHN0cm9rZT1cIiMzYTIyMTJcIiBzdHJva2Utd2lkdGg9XCIke2RlZyAlIDkwID09PSAwID8gMi41IDogMS4zfVwiIHRyYW5zZm9ybT1cInJvdGF0ZSgke2RlZ30gNTAgNTApXCIvPmAsXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgPGxpbmUgeDE9XCI1MFwiIHkxPVwiNTBcIiB4Mj1cIjUwXCIgeTI9XCIyN1wiIHN0cm9rZT1cIiMyNjE0MGFcIiBzdHJva2Utd2lkdGg9XCI0XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHRyYW5zZm9ybT1cInJvdGF0ZSgke2hvdXJBbmdsZX0gNTAgNTApXCIvPlxuICAgICAgICAgIDxsaW5lIHgxPVwiNTBcIiB5MT1cIjUwXCIgeDI9XCI1MFwiIHkyPVwiMThcIiBzdHJva2U9XCIke2RpYWwubG9ja2VkID8gJyMxNTgwM2QnIDogJyNhODJlMjQnfVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiB0cmFuc2Zvcm09XCJyb3RhdGUoJHttaW5BbmdsZX0gNTAgNTApXCIvPlxuICAgICAgICAgIDxjaXJjbGUgY3g9XCI1MFwiIGN5PVwiNTBcIiByPVwiNFwiIGZpbGw9XCIjYjg4NDI4XCIvPlxuICAgICAgICA8L3N2Zz5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRpYWwtcmVhZG91dFwiPiR7Zm9ybWF0Q2xvY2soZGlhbC5jdXJyZW50TWludXRlcyl9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkaWFsLXRhcmdldFwiPiR7ZGlhbC5sb2NrZWQgPyAnTE9DS0VEIE1FUklESUFOJyA6IGBUYXJnZXQ6ICR7Zm9ybWF0Q2xvY2soZGlhbC50YXJnZXRNaW51dGVzKX1gfTwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgY29udHJvbHMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNvbnRyb2xzLmNsYXNzTmFtZSA9ICdkaWFsLWNvbnRyb2xzJztcblxuICAgICAgY29uc3Qgc3RlcHM6IEFycmF5PHsgbGFiZWw6IHN0cmluZzsgZGVsdGE6IG51bWJlciB9PiA9IFtcbiAgICAgICAgeyBsYWJlbDogJy0xNW0nLCBkZWx0YTogLTE1IH0sXG4gICAgICAgIHsgbGFiZWw6ICcrMTVtJywgZGVsdGE6IDE1IH0sXG4gICAgICAgIHsgbGFiZWw6ICctMW0nLCBkZWx0YTogLTEgfSxcbiAgICAgICAgeyBsYWJlbDogJysxbScsIGRlbHRhOiAxIH0sXG4gICAgICBdO1xuXG4gICAgICBmb3IgKGNvbnN0IHMgb2Ygc3RlcHMpIHtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSAnZGlhbC1zdGVwLWJ0bic7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IHMubGFiZWw7XG4gICAgICAgIGJ0bi5kaXNhYmxlZCA9IGRpYWwubG9ja2VkO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vbkFkanVzdERpYWwoZGlhbC5pZCwgcy5kZWx0YSkpO1xuICAgICAgICBjb250cm9scy5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzbmFwQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBzbmFwQnRuLmNsYXNzTmFtZSA9ICdkaWFsLXNuYXAtYnRuJztcbiAgICAgIHNuYXBCdG4udGV4dENvbnRlbnQgPSBkaWFsLmxvY2tlZCA/ICdVbmlmaWVkIFx1MjcxMycgOiAnQWxpZ24gTWVyaWRpYW4nO1xuICAgICAgc25hcEJ0bi5kaXNhYmxlZCA9IGRpYWwubG9ja2VkO1xuICAgICAgc25hcEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uU25hcERpYWwoZGlhbC5pZCkpO1xuICAgICAgY29udHJvbHMuYXBwZW5kQ2hpbGQoc25hcEJ0bik7XG5cbiAgICAgIGNhcmQuYXBwZW5kQ2hpbGQoY29udHJvbHMpO1xuICAgICAgdGhpcy5kaWFsc0dyaWQuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQk9OVVNfRVZFTlRfVEVNUExBVEVTLFxuICBDUF9JTklUSUFMX0dSQU5JVEUsXG4gIENQX01PVU5UQUlOX1NFR01FTlRTLFxuICBDUF9TVEFUSU9OUyxcbiAgQ1BfU1dJVENIX1NFR01FTlQsXG4gIENQX1dBWVBPSU5UUyxcbiAgY3JlYXRlSW5pdGlhbERpYWxzLFxuICBHQU1FX0JBTEFOQ0UsXG4gIFBST01PTlRPUllfUE9TLFxuICBVUF9TVEFUSU9OUyxcbiAgVVBfU1dJVENIX1NFR01FTlQsXG4gIFVQX1dBWVBPSU5UUyxcbiAgV09STERfSEVJR0hULFxuICBXT1JMRF9XSURUSCxcbn0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCB7XG4gIEJvbnVzRXZlbnQsXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBMaW5lSWQsXG4gIFNjcmVlbk1vZGUsXG4gIFRpbWVab25lRGlhbCxcbiAgVG9vbElkLFxuICBUcmFja1NlZ21lbnQsXG4gIFRyYWluRW50aXR5LFxuICBWZWMyLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2NlbmVIb29rcyB7XG4gIGF1ZGlvOiBHYW1lQXVkaW87XG4gIG9uU3luY1VJOiAoc3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90LCBkaWFsczogVGltZVpvbmVEaWFsW10sIGNvb2xkb3duczogeyBjcDogbnVtYmVyOyB1cDogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIG9uQWxlcnQ6IChtc2c6IHN0cmluZywgdmFyaWFudD86ICdpbmZvJyB8ICdkYW5nZXInIHwgJ2JvbnVzJywgZHVyYXRpb25Ncz86IG51bWJlcikgPT4gdm9pZDtcbiAgb25HYW1lRW5kZWQ6ICh2aWN0b3J5OiBib29sZWFuLCBzY29yZTogbnVtYmVyLCBlbGFwc2VkU2VjOiBudW1iZXIpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ0NhbGxvdXQge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYWdlOiBudW1iZXI7XG4gIG1heEFnZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU3RlYW1QdWZmIHtcbiAgY2lyY2xlOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBhZ2U6IG51bWJlcjtcbiAgbWF4QWdlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgaG9va3MhOiBTY2VuZUhvb2tzO1xuXG4gIC8vIFNpbXVsYXRpb24gc3RhdGVcbiAgcHJpdmF0ZSBzY3JlZW5Nb2RlOiBTY3JlZW5Nb2RlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgbW9yYWxlID0gR0FNRV9CQUxBTkNFLmluaXRpYWxNb3JhbGU7XG4gIHByaXZhdGUgZWxhcHNlZFNlYyA9IDA7XG4gIHByaXZhdGUgY3BTdXBwbHkgPSBHQU1FX0JBTEFOQ0UuaW5pdGlhbFN1cHBseTtcbiAgcHJpdmF0ZSB1cFN1cHBseSA9IEdBTUVfQkFMQU5DRS5pbml0aWFsU3VwcGx5O1xuICBwcml2YXRlIGR5bmFtaXRlID0gR0FNRV9CQUxBTkNFLmluaXRpYWxEeW5hbWl0ZTtcbiAgcHJpdmF0ZSB0aW1iZXIgPSBHQU1FX0JBTEFOQ0UuaW5pdGlhbFRpbWJlcjtcbiAgcHJpdmF0ZSBhY3RpdmVUb29sOiBUb29sSWQgPSAnYXV0byc7XG4gIHByaXZhdGUgY3BTd2l0Y2hPcGVuID0gdHJ1ZTtcbiAgcHJpdmF0ZSB1cFN3aXRjaE9wZW4gPSB0cnVlO1xuICBwcml2YXRlIGRpYWxzT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGRpYWxzOiBUaW1lWm9uZURpYWxbXSA9IGNyZWF0ZUluaXRpYWxEaWFscygpO1xuICBwcml2YXRlIGNwQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHVwQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIGJsaXp6YXJkVGltZXIgPSAwO1xuICBwcml2YXRlIG5leHRBdmFsYW5jaGVUaW1lciA9IDExO1xuICBwcml2YXRlIG5leHRHYXVnZVRpbWVyID0gMTU7XG4gIHByaXZhdGUgbmV4dEJvbnVzVGltZXIgPSAxODtcbiAgcHJpdmF0ZSBuZXh0VGltZXRhYmxlV2FyblRpbWVyID0gMjQ7XG4gIHByaXZhdGUgbmV4dFRyYWluSWQgPSAxO1xuICBwcml2YXRlIG5leHRCb251c0lkID0gMTtcbiAgcHJpdmF0ZSB1aVN5bmNBY2N1bSA9IDA7XG5cbiAgcHJpdmF0ZSBzZWdtZW50czogVHJhY2tTZWdtZW50W10gPSBbXTtcbiAgcHJpdmF0ZSB0cmFpbnM6IFRyYWluRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBhY3RpdmVCb251czogQm9udXNFdmVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBvaW50ZXJXb3JsZDogVmVjMiA9IHsgeDogUFJPTU9OVE9SWV9QT1MueCwgeTogUFJPTU9OVE9SWV9QT1MueSB9O1xuXG4gIC8vIERpc3BsYXkgb2JqZWN0c1xuICBwcml2YXRlIG1hcEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRyYWNrR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG92ZXJsYXlHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2VnbWVudFNwcml0ZXM6IE1hcDxzdHJpbmcsIHsgcm9jaz86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTsgc25vdz86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTsgc2hlZD86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB9PiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSB0cmFpblNwcml0ZXM6IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgY3BTd2l0Y2hCYWRnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgdXBTd2l0Y2hCYWRnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgY3BTd2l0Y2hMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHVwU3dpdGNoTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjcFN3aXRjaEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgcHJpdmF0ZSB1cFN3aXRjaEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgcHJpdmF0ZSBib251c0Jhbm5lckNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYm9udXNCYW5uZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYm9udXNUaW1lclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIGNhbGxvdXRzOiBGbG9hdGluZ0NhbGxvdXRbXSA9IFtdO1xuICBwcml2YXRlIHB1ZmZzOiBTdGVhbVB1ZmZbXSA9IFtdO1xuICBwcml2YXRlIHNub3dGbGFrZXM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHZ4OiBudW1iZXI7IHZ5OiBudW1iZXI7IHI6IG51bWJlciB9PiA9IFtdO1xuICBwcml2YXRlIHN0ZWFtRW1pdEFjY3VtID0gMDtcblxuICBwcml2YXRlIG9uUmVzaXplQm91bmQ/OiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHNldEhvb2tzKGhvb2tzOiBTY2VuZUhvb2tzKTogdm9pZCB7XG4gICAgdGhpcy5ob29rcyA9IGhvb2tzO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0cmFuc2NvbnRpbmVudGFsX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvdHJhbnNjb250aW5lbnRhbF9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsb2NvX2NwJywgJ2Fzc2V0cy9zcHJpdGVzL2xvY29fY3AucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsb2NvX3VwJywgJ2Fzc2V0cy9zcHJpdGVzL2xvY29fdXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkZXBvdCcsICdhc3NldHMvc3ByaXRlcy9kZXBvdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dyYW5pdGVfcm9jaycsICdhc3NldHMvc3ByaXRlcy9ncmFuaXRlX3JvY2sucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzbm93ZHJpZnQnLCAnYXNzZXRzL3Nwcml0ZXMvc25vd2RyaWZ0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc25vd3NoZWQnLCAnYXNzZXRzL3Nwcml0ZXMvc25vd3NoZWQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwcm9tb250b3J5X2FyY2gnLCAnYXNzZXRzL3Nwcml0ZXMvcHJvbW9udG9yeV9hcmNoLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBSZXNldCBjb2xsZWN0aW9ucyBvbiBjcmVhdGUvcmVzdGFydFxuICAgIHRoaXMuc2VnbWVudFNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnRyYWluU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuY2FsbG91dHMgPSBbXTtcbiAgICB0aGlzLnB1ZmZzID0gW107XG4gICAgdGhpcy5zbm93Rmxha2VzID0gW107XG5cbiAgICAvLyBCYWNrZ3JvdW5kIG1hcCBmaXR0ZWQgdG8gbG9naWNhbCAxMjgweDcyMCB3b3JsZFxuICAgIHRoaXMubWFwQmcgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIsICd0cmFuc2NvbnRpbmVudGFsX21hcCcpO1xuICAgIHRoaXMubWFwQmcuc2V0RGlzcGxheVNpemUoV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG4gICAgdGhpcy5tYXBCZy5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSB2aW50YWdlIHZpZ25ldHRlIGJvcmRlciBncmFwaGljc1xuICAgIGNvbnN0IGZyYW1lR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxKTtcbiAgICBmcmFtZUdmeC5saW5lU3R5bGUoNCwgMHg4YzY1MjAsIDAuNTUpO1xuICAgIGZyYW1lR2Z4LnN0cm9rZVJlY3QoOCwgOCwgV09STERfV0lEVEggLSAxNiwgV09STERfSEVJR0hUIC0gMTYpO1xuXG4gICAgLy8gVHJhY2sgJiBvdmVybGF5IGdyYXBoaWNzIGxheWVyc1xuICAgIHRoaXMudHJhY2tHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMub3ZlcmxheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTYpO1xuXG4gICAgLy8gUmVnaW9uIGNhcnRvZ3JhcGhpYyBsYWJlbHMgKHN1YnRsZSB2aW50YWdlIGluayBvbiBtYXApXG4gICAgdGhpcy5jcmVhdGVNYXBMYWJlbCgxMTIsIDQ2OCwgJ1NBQ1JBTUVOVE8nLCAnI2ZmZjNkNicpO1xuICAgIHRoaXMuY3JlYXRlTWFwTGFiZWwoMzQ0LCAyNDQsICdTSUVSUkEgTkVWQURBJywgJyNlZWY2ZmYnKTtcbiAgICB0aGlzLmNyZWF0ZU1hcExhYmVsKDY0MCwgMjcyLCAnUFJPTU9OVE9SWSBTVU1NSVQnLCAnI2ZmZTU5OScpO1xuICAgIHRoaXMuY3JlYXRlTWFwTGFiZWwoOTYwLCAyNjYsICdHUkVBVCBQTEFJTlMnLCAnI2ZmZjNkNicpO1xuICAgIHRoaXMuY3JlYXRlTWFwTGFiZWwoMTE2OCwgNDY4LCAnT01BSEEnLCAnI2ZmZjNkNicpO1xuXG4gICAgLy8gRGVwb3RzIChjbGlja2FibGUgdG8gZGlzcGF0Y2ggc3VwcGx5IHRyYWlucyEpXG4gICAgY29uc3QgY3BEZXBvdCA9IHRoaXMuYWRkLmltYWdlKENQX1dBWVBPSU5UU1swXS54LCBDUF9XQVlQT0lOVFNbMF0ueSwgJ2RlcG90Jykuc2V0RGVwdGgoNik7XG4gICAgY3BEZXBvdC5zZXRTY2FsZSgwLjM2KTtcbiAgICBjcERlcG90LnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjcERlcG90Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgPT09ICdwbGF5aW5nJykgdGhpcy5kaXNwYXRjaFRyYWluKCdjcCcpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgdXBEZXBvdCA9IHRoaXMuYWRkLmltYWdlKFVQX1dBWVBPSU5UU1swXS54LCBVUF9XQVlQT0lOVFNbMF0ueSwgJ2RlcG90Jykuc2V0RGVwdGgoNik7XG4gICAgdXBEZXBvdC5zZXRTY2FsZSgwLjM2KS5zZXRGbGlwWCh0cnVlKTtcbiAgICB1cERlcG90LnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB1cERlcG90Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgPT09ICdwbGF5aW5nJykgdGhpcy5kaXNwYXRjaFRyYWluKCd1cCcpO1xuICAgIH0pO1xuXG4gICAgLy8gUHJvbW9udG9yeSBTdW1taXQgR29sZGVuIFNwaWtlIFBhdmlsaW9uXG4gICAgY29uc3QgcHJvbW9udG9yeSA9IHRoaXMuYWRkLmltYWdlKFBST01PTlRPUllfUE9TLngsIFBST01PTlRPUllfUE9TLnksICdwcm9tb250b3J5X2FyY2gnKS5zZXREZXB0aCg2KTtcbiAgICBwcm9tb250b3J5LnNldFNjYWxlKDAuNDIpO1xuXG4gICAgLy8gU2lkaW5nIFN3aXRjaGVzIChjbGlja2FibGUgdG8gaG9sZC9yZWxlYXNlIHN1cHBseSB0cmFpbnMgZm9yIHBhY2luZylcbiAgICB0aGlzLmNyZWF0ZVN3aXRjaENvbnRyb2xzKCk7XG5cbiAgICAvLyBCb251cyBFdmVudCBmbG9hdGluZyBtYXAgYmFubmVyXG4gICAgdGhpcy5ib251c0Jhbm5lckNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgyMikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgY29uc3QgYkJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDE3OCwgNDAsIDB4M2IyMzBkLCAwLjk0KS5zZXRTdHJva2VTdHlsZSgyLCAweGYyY2I2ZSk7XG4gICAgdGhpcy5ib251c0Jhbm5lclRleHQgPSB0aGlzLmFkZC50ZXh0KDAsIC04LCAnJywge1xuICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBzZXJpZicsXG4gICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICBjb2xvcjogJyNmZWYwOGEnLFxuICAgIH0pLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuYm9udXNUaW1lclRleHQgPSB0aGlzLmFkZC50ZXh0KDAsIDksICcnLCB7XG4gICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgfSkuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5ib251c0Jhbm5lckNvbnRhaW5lci5hZGQoW2JCZywgdGhpcy5ib251c0Jhbm5lclRleHQsIHRoaXMuYm9udXNUaW1lclRleHRdKTtcblxuICAgIC8vIEluaXRpYWxpemUgc25vdyBwYXJ0aWNsZXMgcG9vbCBmb3IgU2llcnJhIGJsaXp6YXJkc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDI7IGkrKykge1xuICAgICAgdGhpcy5zbm93Rmxha2VzLnB1c2goe1xuICAgICAgICB4OiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDE0MCwgNTIwKSxcbiAgICAgICAgeTogUGhhc2VyLk1hdGguQmV0d2VlbigxODAsIDUyMCksXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTI4LCAtMTApLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDM1LCA3MCksXG4gICAgICAgIHI6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxLjgsIDMuNiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCdWlsZCBpbml0aWFsIHNpbXVsYXRpb24gc3RhdGVcbiAgICB0aGlzLnJlc2V0U2ltdWxhdGlvbigndGl0bGUnKTtcblxuICAgIC8vIE1hcCBjbGljay90YXAgaGFuZGxlciBmb3Igb2JzdGFjbGVzLCBnYXVnZXMsIGFuZCBzbm93c2hlZHNcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5wb2ludGVyV29ybGQueCA9IHBvaW50ZXIud29ybGRYO1xuICAgICAgdGhpcy5wb2ludGVyV29ybGQueSA9IHBvaW50ZXIud29ybGRZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkLnggPSBwb2ludGVyLndvcmxkWDtcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkLnkgPSBwb2ludGVyLndvcmxkWTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbk1vZGUgIT09ICdwbGF5aW5nJyB8fCB0aGlzLmRpYWxzT3BlbikgcmV0dXJuO1xuICAgICAgdGhpcy5oYW5kbGVNYXBDbGljayhwb2ludGVyLndvcmxkWCwgcG9pbnRlci53b3JsZFkpO1xuICAgIH0pO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKCkgPT4gdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTWFwTGFiZWwoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMyNDE0MGEnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVN3aXRjaENvbnRyb2xzKCk6IHZvaWQge1xuICAgIGNvbnN0IGNwUHQgPSBDUF9XQVlQT0lOVFNbQ1BfU1dJVENIX1NFR01FTlRdO1xuICAgIHRoaXMuY3BTd2l0Y2hCZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNywgMHgxZTZiM2EsIDAuOTUpLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmMmNiNmUpO1xuICAgIHRoaXMuY3BTd2l0Y2hMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnR08nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnN0IGNwQ2FwID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDI0LCAnQ1AgU3dpdGNoJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjRkMicsXG4gICAgICAgIHN0cm9rZTogJyMyMDExMDcnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5jcFN3aXRjaEJhZGdlID0gdGhpcy5hZGQuY29udGFpbmVyKGNwUHQueCwgY3BQdC55ICsgNDQsIFt0aGlzLmNwU3dpdGNoQmcsIHRoaXMuY3BTd2l0Y2hMYWJlbCwgY3BDYXBdKS5zZXREZXB0aCgxOCk7XG4gICAgdGhpcy5jcFN3aXRjaEJnLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KS5vbigncG9pbnRlcmRvd24nLCAoX3A6IHVua25vd24sIF94OiB1bmtub3duLCBfeTogdW5rbm93biwgZXZlbnQ6IFBoYXNlci5UeXBlcy5JbnB1dC5FdmVudERhdGEpID0+IHtcbiAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuTW9kZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLmNwU3dpdGNoT3BlbiA9ICF0aGlzLmNwU3dpdGNoT3BlbjtcbiAgICAgIHRoaXMudXBkYXRlU3dpdGNoVmlzdWFscygpO1xuICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgICAgdGhpcy5zcGF3bkNhbGxvdXQoY3BQdC54LCBjcFB0LnkgKyAxOCwgdGhpcy5jcFN3aXRjaE9wZW4gPyAnQ1AgU2lkaW5nOiBHTycgOiAnQ1AgU2lkaW5nOiBIT0xEJywgdGhpcy5jcFN3aXRjaE9wZW4gPyAnIzg2ZWZhYycgOiAnI2ZkZTA0NycpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgdXBQdCA9IFVQX1dBWVBPSU5UU1tVUF9TV0lUQ0hfU0VHTUVOVF07XG4gICAgdGhpcy51cFN3aXRjaEJnID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE3LCAweDFlNmIzYSwgMC45NSkuc2V0U3Ryb2tlU3R5bGUoMi41LCAweGYyY2I2ZSk7XG4gICAgdGhpcy51cFN3aXRjaExhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdHTycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29uc3QgdXBDYXAgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMjQsICdVUCBTd2l0Y2gnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmNGQyJyxcbiAgICAgICAgc3Ryb2tlOiAnIzIwMTEwNycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLnVwU3dpdGNoQmFkZ2UgPSB0aGlzLmFkZC5jb250YWluZXIodXBQdC54LCB1cFB0LnkgKyA0NCwgW3RoaXMudXBTd2l0Y2hCZywgdGhpcy51cFN3aXRjaExhYmVsLCB1cENhcF0pLnNldERlcHRoKDE4KTtcbiAgICB0aGlzLnVwU3dpdGNoQmcuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pLm9uKCdwb2ludGVyZG93bicsIChfcDogdW5rbm93biwgX3g6IHVua25vd24sIF95OiB1bmtub3duLCBldmVudDogUGhhc2VyLlR5cGVzLklucHV0LkV2ZW50RGF0YSkgPT4ge1xuICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW5Nb2RlICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMudXBTd2l0Y2hPcGVuID0gIXRoaXMudXBTd2l0Y2hPcGVuO1xuICAgICAgdGhpcy51cGRhdGVTd2l0Y2hWaXN1YWxzKCk7XG4gICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3VpJyk7XG4gICAgICB0aGlzLnNwYXduQ2FsbG91dCh1cFB0LngsIHVwUHQueSArIDE4LCB0aGlzLnVwU3dpdGNoT3BlbiA/ICdVUCBTaWRpbmc6IEdPJyA6ICdVUCBTaWRpbmc6IEhPTEQnLCB0aGlzLnVwU3dpdGNoT3BlbiA/ICcjODZlZmFjJyA6ICcjZmRlMDQ3Jyk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVN3aXRjaFZpc3VhbHMoKTogdm9pZCB7XG4gICAgdGhpcy5jcFN3aXRjaEJnLnNldEZpbGxTdHlsZSh0aGlzLmNwU3dpdGNoT3BlbiA/IDB4MWU2YjNhIDogMHhiNDUzMDksIDAuOTUpO1xuICAgIHRoaXMuY3BTd2l0Y2hMYWJlbC5zZXRUZXh0KHRoaXMuY3BTd2l0Y2hPcGVuID8gJ0dPJyA6ICdIT0xEJyk7XG4gICAgdGhpcy51cFN3aXRjaEJnLnNldEZpbGxTdHlsZSh0aGlzLnVwU3dpdGNoT3BlbiA/IDB4MWU2YjNhIDogMHhiNDUzMDksIDAuOTUpO1xuICAgIHRoaXMudXBTd2l0Y2hMYWJlbC5zZXRUZXh0KHRoaXMudXBTd2l0Y2hPcGVuID8gJ0dPJyA6ICdIT0xEJyk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUxheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gRml0IDEyODB4NzIwIHdvcmxkIGNsZWFubHkgaW5zaWRlIHZpZXdwb3J0IHdoaWxlIHByZXNlcnZpbmcgZnVsbCBjb3JyaWRvciB2aXNpYmlsaXR5XG4gICAgY29uc3Qgc2NhbGVYID0gdncgLyBXT1JMRF9XSURUSDtcbiAgICBjb25zdCBzY2FsZVkgPSB2aCAvIFdPUkxEX0hFSUdIVDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpICogMC45NjtcbiAgICBjb25zdCBmaXRab29tID0gTWF0aC5taW4oc2NhbGVYLCBzY2FsZVkpO1xuICAgIC8vIEJsZW5kIHNvIHdlIGRvbid0IGNyb3AgZGVwb3RzIGhvcml6b250YWxseSBvbiBuYXJyb3cgc2NyZWVucywgbm9yIGxlYXZlIGh1Z2UgbGV0dGVyYm94ZXNcbiAgICBjb25zdCBjaG9zZW5ab29tID0gdncgLyB2aCA+IDEuNTUgPyBNYXRoLm1heChmaXRab29tLCBNYXRoLm1pbih6b29tLCBzY2FsZVggKiAxLjAyKSkgOiBmaXRab29tO1xuXG4gICAgY2FtLnNldFpvb20oY2hvc2VuWm9vbSk7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMik7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRTaW11bGF0aW9uKG1vZGU6IFNjcmVlbk1vZGUpOiB2b2lkIHtcbiAgICAvLyBDbGVhciBleGlzdGluZyBzcHJpdGVzXG4gICAgZm9yIChjb25zdCBwYWlyIG9mIHRoaXMuc2VnbWVudFNwcml0ZXMudmFsdWVzKCkpIHtcbiAgICAgIHBhaXIucm9jaz8uZGVzdHJveSgpO1xuICAgICAgcGFpci5zbm93Py5kZXN0cm95KCk7XG4gICAgICBwYWlyLnNoZWQ/LmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5zZWdtZW50U3ByaXRlcy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLnRyYWluU3ByaXRlcy52YWx1ZXMoKSkge1xuICAgICAgc3AuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLnRyYWluU3ByaXRlcy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2FsbG91dHMpIGMudGV4dC5kZXN0cm95KCk7XG4gICAgdGhpcy5jYWxsb3V0cyA9IFtdO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnB1ZmZzKSBwLmNpcmNsZS5kZXN0cm95KCk7XG4gICAgdGhpcy5wdWZmcyA9IFtdO1xuXG4gICAgdGhpcy5zY3JlZW5Nb2RlID0gbW9kZTtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLm1vcmFsZSA9IEdBTUVfQkFMQU5DRS5pbml0aWFsTW9yYWxlO1xuICAgIHRoaXMuZWxhcHNlZFNlYyA9IDA7XG4gICAgdGhpcy5jcFN1cHBseSA9IEdBTUVfQkFMQU5DRS5pbml0aWFsU3VwcGx5O1xuICAgIHRoaXMudXBTdXBwbHkgPSBHQU1FX0JBTEFOQ0UuaW5pdGlhbFN1cHBseTtcbiAgICB0aGlzLmR5bmFtaXRlID0gR0FNRV9CQUxBTkNFLmluaXRpYWxEeW5hbWl0ZTtcbiAgICB0aGlzLnRpbWJlciA9IEdBTUVfQkFMQU5DRS5pbml0aWFsVGltYmVyO1xuICAgIHRoaXMuYWN0aXZlVG9vbCA9ICdhdXRvJztcbiAgICB0aGlzLmNwU3dpdGNoT3BlbiA9IHRydWU7XG4gICAgdGhpcy51cFN3aXRjaE9wZW4gPSB0cnVlO1xuICAgIHRoaXMuZGlhbHNPcGVuID0gZmFsc2U7XG4gICAgdGhpcy5kaWFscyA9IGNyZWF0ZUluaXRpYWxEaWFscygpO1xuICAgIHRoaXMuY3BDb29sZG93biA9IDA7XG4gICAgdGhpcy51cENvb2xkb3duID0gMDtcbiAgICB0aGlzLmJsaXp6YXJkVGltZXIgPSAwO1xuICAgIHRoaXMubmV4dEF2YWxhbmNoZVRpbWVyID0gMTE7XG4gICAgdGhpcy5uZXh0R2F1Z2VUaW1lciA9IDE1O1xuICAgIHRoaXMubmV4dEJvbnVzVGltZXIgPSAxNztcbiAgICB0aGlzLm5leHRUaW1ldGFibGVXYXJuVGltZXIgPSAyNjtcbiAgICB0aGlzLnRyYWlucyA9IFtdO1xuICAgIHRoaXMuYWN0aXZlQm9udXMgPSBudWxsO1xuICAgIHRoaXMuYm9udXNCYW5uZXJDb250YWluZXI/LnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5zZWdtZW50cyA9IFtdO1xuICAgIHRoaXMuYnVpbGRMaW5lU2VnbWVudHMoJ2NwJywgQ1BfV0FZUE9JTlRTKTtcbiAgICB0aGlzLmJ1aWxkTGluZVNlZ21lbnRzKCd1cCcsIFVQX1dBWVBPSU5UUyk7XG5cbiAgICAvLyBHaXZlIGVhY2ggc2lkZSAxIGJ1aWx0IHN0YXJ0ZXIgc2VnbWVudCBzbyBwbGF5ZXIgY2FuIGltbWVkaWF0ZWx5IGRpc3BhdGNoIHN1cHBseSB0cmFpbnMhXG4gICAgY29uc3QgY3BGaXJzdCA9IHRoaXMuZ2V0U2VnbWVudCgnY3AnLCAwKTtcbiAgICBjb25zdCB1cEZpcnN0ID0gdGhpcy5nZXRTZWdtZW50KCd1cCcsIDApO1xuICAgIGlmIChjcEZpcnN0KSB7XG4gICAgICBjcEZpcnN0LmJ1aWx0ID0gdHJ1ZTtcbiAgICAgIGNwRmlyc3QuYnVpbGRQcm9ncmVzcyA9IDE7XG4gICAgfVxuICAgIGlmICh1cEZpcnN0KSB7XG4gICAgICB1cEZpcnN0LmJ1aWx0ID0gdHJ1ZTtcbiAgICAgIHVwRmlyc3QuYnVpbGRQcm9ncmVzcyA9IDE7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jU2VnbWVudFNwcml0ZXMoKTtcbiAgICB0aGlzLnVwZGF0ZVN3aXRjaFZpc3VhbHMoKTtcbiAgICB0aGlzLnJlZHJhd1dvcmxkKCk7XG4gICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkTGluZVNlZ21lbnRzKGxpbmU6IExpbmVJZCwgcHRzOiBWZWMyW10pOiB2b2lkIHtcbiAgICBjb25zdCBzdGF0aW9ucyA9IGxpbmUgPT09ICdjcCcgPyBDUF9TVEFUSU9OUyA6IFVQX1NUQVRJT05TO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3Qgc3RhcnQgPSBwdHNbaV07XG4gICAgICBjb25zdCBlbmQgPSBwdHNbaSArIDFdO1xuICAgICAgY29uc3QgZHggPSBlbmQueCAtIHN0YXJ0Lng7XG4gICAgICBjb25zdCBkeSA9IGVuZC55IC0gc3RhcnQueTtcbiAgICAgIGNvbnN0IHNlZzogVHJhY2tTZWdtZW50ID0ge1xuICAgICAgICBpZDogYCR7bGluZX1fJHtpfWAsXG4gICAgICAgIGxpbmUsXG4gICAgICAgIGluZGV4OiBpLFxuICAgICAgICBzdGFydCxcbiAgICAgICAgZW5kLFxuICAgICAgICBtaWQ6IHsgeDogKHN0YXJ0LnggKyBlbmQueCkgKiAwLjUsIHk6IChzdGFydC55ICsgZW5kLnkpICogMC41IH0sXG4gICAgICAgIGFuZ2xlOiBNYXRoLmF0YW4yKGR5LCBkeCksXG4gICAgICAgIGxlbmd0aDogTWF0aC5oeXBvdChkeCwgZHkpLFxuICAgICAgICBpc01vdW50YWluOiBsaW5lID09PSAnY3AnICYmIENQX01PVU5UQUlOX1NFR01FTlRTLmhhcyhpKSxcbiAgICAgICAgYnVpbHQ6IGZhbHNlLFxuICAgICAgICBidWlsZFByb2dyZXNzOiAwLFxuICAgICAgICBoYXNHcmFuaXRlOiBsaW5lID09PSAnY3AnICYmIENQX0lOSVRJQUxfR1JBTklURS5oYXMoaSksXG4gICAgICAgIGJsYXN0aW5nVGltZXI6IDAsXG4gICAgICAgIGhhc1Nub3c6IGZhbHNlLFxuICAgICAgICBzaG92ZWxpbmdUaW1lcjogMCxcbiAgICAgICAgaGFzU25vd3NoZWQ6IGZhbHNlLFxuICAgICAgICBiYWRHYXVnZTogZmFsc2UsXG4gICAgICAgIHN0YXRpb25OYW1lOiBzdGF0aW9uc1tpXSxcbiAgICAgIH07XG4gICAgICB0aGlzLnNlZ21lbnRzLnB1c2goc2VnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldFNlZ21lbnQobGluZTogTGluZUlkLCBpbmRleDogbnVtYmVyKTogVHJhY2tTZWdtZW50IHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gdGhpcy5zZWdtZW50cy5maW5kKChzKSA9PiBzLmxpbmUgPT09IGxpbmUgJiYgcy5pbmRleCA9PT0gaW5kZXgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRCdWlsdENvdW50KGxpbmU6IExpbmVJZCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuc2VnbWVudHMuZmlsdGVyKChzKSA9PiBzLmxpbmUgPT09IGxpbmUgJiYgcy5idWlsdCkubGVuZ3RoO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU2VnbWVudFNwcml0ZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzZWcgb2YgdGhpcy5zZWdtZW50cykge1xuICAgICAgbGV0IGVudHJ5ID0gdGhpcy5zZWdtZW50U3ByaXRlcy5nZXQoc2VnLmlkKTtcbiAgICAgIGlmICghZW50cnkpIHtcbiAgICAgICAgZW50cnkgPSB7fTtcbiAgICAgICAgdGhpcy5zZWdtZW50U3ByaXRlcy5zZXQoc2VnLmlkLCBlbnRyeSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEdyYW5pdGUgcm9ja2ZhY2VcbiAgICAgIGlmIChzZWcuaGFzR3Jhbml0ZSkge1xuICAgICAgICBpZiAoIWVudHJ5LnJvY2spIHtcbiAgICAgICAgICBlbnRyeS5yb2NrID0gdGhpcy5hZGQuaW1hZ2Uoc2VnLm1pZC54LCBzZWcubWlkLnksICdncmFuaXRlX3JvY2snKS5zZXREZXB0aCg5KS5zZXRTY2FsZSgwLjI0KTtcbiAgICAgICAgfVxuICAgICAgICBlbnRyeS5yb2NrLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKGVudHJ5LnJvY2spIHtcbiAgICAgICAgZW50cnkucm9jay5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cblxuICAgICAgLy8gU25vd2RyaWZ0XG4gICAgICBpZiAoc2VnLmhhc1Nub3cpIHtcbiAgICAgICAgaWYgKCFlbnRyeS5zbm93KSB7XG4gICAgICAgICAgZW50cnkuc25vdyA9IHRoaXMuYWRkLmltYWdlKHNlZy5taWQueCwgc2VnLm1pZC55LCAnc25vd2RyaWZ0Jykuc2V0RGVwdGgoMTEpLnNldFNjYWxlKDAuMjQpO1xuICAgICAgICB9XG4gICAgICAgIGVudHJ5LnNub3cuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAoZW50cnkuc25vdykge1xuICAgICAgICBlbnRyeS5zbm93LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuXG4gICAgICAvLyBUaW1iZXIgc25vd3NoZWRcbiAgICAgIGlmIChzZWcuaGFzU25vd3NoZWQpIHtcbiAgICAgICAgaWYgKCFlbnRyeS5zaGVkKSB7XG4gICAgICAgICAgZW50cnkuc2hlZCA9IHRoaXMuYWRkLmltYWdlKHNlZy5taWQueCwgc2VnLm1pZC55LCAnc25vd3NoZWQnKS5zZXREZXB0aCg4KS5zZXRTY2FsZSgwLjI1KS5zZXRSb3RhdGlvbihzZWcuYW5nbGUpO1xuICAgICAgICB9XG4gICAgICAgIGVudHJ5LnNoZWQuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAoZW50cnkuc2hlZCkge1xuICAgICAgICBlbnRyeS5zaGVkLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5ob29rcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnd2hpc3RsZScsIHsgdm9sdW1lOiAwLjcgfSk7XG4gICAgdGhpcy5yZXNldFNpbXVsYXRpb24oJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmhvb2tzLm9uQWxlcnQoJ1N1cnZleSB1bmRlcndheSEgQ2xpY2sgZ3Jhbml0ZSB0byBibGFzdCwgYW5kIHNlbmQgc3VwcGx5IHRyYWlucyB0byBib3RoIGNyZXdzLicsICdpbmZvJywgNTIwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5ob29rcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnd2hpc3RsZScsIHsgdm9sdW1lOiAwLjcgfSk7XG4gICAgdGhpcy5yZXNldFNpbXVsYXRpb24oJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmhvb2tzLm9uQWxlcnQoJ05ldyBzdXJ2ZXkgbGF1bmNoZWQhIExpbmsgU2FjcmFtZW50byAmIE9tYWhhIGFuZCB1bmlmeSB0aGUgNCB0aW1lIHpvbmVzLicsICdpbmZvJywgNDgwMCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuTW9kZSA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnNjcmVlbk1vZGUgPSAncGF1c2VkJztcbiAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuZW1pdFVJU3luYygpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW5Nb2RlID09PSAncGF1c2VkJykge1xuICAgICAgdGhpcy5zY3JlZW5Nb2RlID0gJ3BsYXlpbmcnO1xuICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCd1aScpO1xuICAgICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNlbGVjdFRvb2wodG9vbDogVG9vbElkKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVUb29sID0gdGhpcy5hY3RpdmVUb29sID09PSB0b29sID8gJ2F1dG8nIDogdG9vbDtcbiAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3VpJyk7XG4gICAgaWYgKHRoaXMuYWN0aXZlVG9vbCA9PT0gJ3Nub3dzaGVkJykge1xuICAgICAgdGhpcy5ob29rcy5vbkFsZXJ0KCdTbm93c2hlZCBUb29sIGFjdGl2ZTogQ2xpY2sgYW55IGJ1aWx0IFNpZXJyYSBtb3VudGFpbiBzZWdtZW50ICgyIFRpbWJlcikuJywgJ2luZm8nLCAzNDAwKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0RGlhbHNPcGVuKG9wZW46IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5Nb2RlICE9PSAncGxheWluZycgJiYgdGhpcy5zY3JlZW5Nb2RlICE9PSAncGF1c2VkJykgcmV0dXJuO1xuICAgIHRoaXMuZGlhbHNPcGVuID0gb3BlbjtcbiAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2RpYWwnKTtcbiAgICB0aGlzLmVtaXRVSVN5bmMoKTtcbiAgfVxuXG4gIHB1YmxpYyBhZGp1c3REaWFsKGlkOiBUaW1lWm9uZURpYWxbJ2lkJ10sIGRlbHRhTWludXRlczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZGlhbCA9IHRoaXMuZGlhbHMuZmluZCgoZCkgPT4gZC5pZCA9PT0gaWQpO1xuICAgIGlmICghZGlhbCB8fCBkaWFsLmxvY2tlZCkgcmV0dXJuO1xuICAgIGRpYWwuY3VycmVudE1pbnV0ZXMgPSAoKGRpYWwuY3VycmVudE1pbnV0ZXMgKyBkZWx0YU1pbnV0ZXMpICUgMTQ0MCArIDE0NDApICUgMTQ0MDtcbiAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2RpYWwnKTtcbiAgICB0aGlzLmNoZWNrRGlhbExvY2soZGlhbCk7XG4gICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gIH1cblxuICBwdWJsaWMgc25hcERpYWwoaWQ6IFRpbWVab25lRGlhbFsnaWQnXSk6IHZvaWQge1xuICAgIGNvbnN0IGRpYWwgPSB0aGlzLmRpYWxzLmZpbmQoKGQpID0+IGQuaWQgPT09IGlkKTtcbiAgICBpZiAoIWRpYWwgfHwgZGlhbC5sb2NrZWQpIHJldHVybjtcbiAgICBkaWFsLmN1cnJlbnRNaW51dGVzID0gZGlhbC50YXJnZXRNaW51dGVzO1xuICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnZGlhbCcpO1xuICAgIHRoaXMuY2hlY2tEaWFsTG9jayhkaWFsKTtcbiAgICB0aGlzLmVtaXRVSVN5bmMoKTtcbiAgfVxuXG4gIHB1YmxpYyBhbGlnbkFsbERpYWxzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRpYWxzKSB7XG4gICAgICBpZiAoIWQubG9ja2VkKSB7XG4gICAgICAgIGQuY3VycmVudE1pbnV0ZXMgPSBkLnRhcmdldE1pbnV0ZXM7XG4gICAgICAgIHRoaXMuY2hlY2tEaWFsTG9jayhkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRGlhbExvY2soZGlhbDogVGltZVpvbmVEaWFsKTogdm9pZCB7XG4gICAgaWYgKGRpYWwuY3VycmVudE1pbnV0ZXMgPT09IGRpYWwudGFyZ2V0TWludXRlcyAmJiAhZGlhbC5sb2NrZWQpIHtcbiAgICAgIGRpYWwubG9ja2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gNzU7XG4gICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2JvbnVzJywgeyB2b2x1bWU6IDAuNyB9KTtcbiAgICAgIGNvbnN0IGFsbExvY2tlZCA9IHRoaXMuZGlhbHMuZXZlcnkoKGQpID0+IGQubG9ja2VkKTtcbiAgICAgIGlmIChhbGxMb2NrZWQpIHtcbiAgICAgICAgdGhpcy5zY29yZSArPSAyMDA7XG4gICAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDE1KTtcbiAgICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdnb2xkZW5fc3Bpa2UnLCB7IHZvbHVtZTogMC44NSB9KTtcbiAgICAgICAgdGhpcy5ob29rcy5vbkFsZXJ0KCdBbGwgNCBOYXRpb25hbCBUaW1lIFpvbmVzIFVuaWZpZWQhICsyNSUgdHJhaW4gc3BlZWQgJiBzYWZlIHRpbWV0YWJsZXMhJywgJ2JvbnVzJywgNTUwMCk7XG4gICAgICAgIHRoaXMuY2hlY2tWaWN0b3J5KCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoVHJhaW4obGluZTogTGluZUlkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuTW9kZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKGxpbmUgPT09ICdjcCcgJiYgdGhpcy5jcENvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChsaW5lID09PSAndXAnICYmIHRoaXMudXBDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5nZXRCdWlsdENvdW50KGxpbmUpID09PSAwKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBzdGFydFB0ID0gbGluZSA9PT0gJ2NwJyA/IENQX1dBWVBPSU5UU1swXSA6IFVQX1dBWVBPSU5UU1swXTtcbiAgICBjb25zdCBuZXh0UHQgPSBsaW5lID09PSAnY3AnID8gQ1BfV0FZUE9JTlRTWzFdIDogVVBfV0FZUE9JTlRTWzFdO1xuICAgIGNvbnN0IHRyYWluOiBUcmFpbkVudGl0eSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRUcmFpbklkKyssXG4gICAgICBsaW5lLFxuICAgICAgcHJvZ3Jlc3M6IDAuMDUsXG4gICAgICBzcGVlZDogR0FNRV9CQUxBTkNFLnRyYWluU3BlZWRTZWdQZXJTZWMsXG4gICAgICBzdGF0ZTogJ3J1bm5pbmcnLFxuICAgICAgc3RhbGxUaW1lcjogMCxcbiAgICAgIGRlbGl2ZXJlZDogZmFsc2UsXG4gICAgICB4OiBzdGFydFB0LngsXG4gICAgICB5OiBzdGFydFB0LnksXG4gICAgICBhbmdsZTogTWF0aC5hdGFuMihuZXh0UHQueSAtIHN0YXJ0UHQueSwgbmV4dFB0LnggLSBzdGFydFB0LngpLFxuICAgIH07XG4gICAgdGhpcy50cmFpbnMucHVzaCh0cmFpbik7XG5cbiAgICBjb25zdCBzcHJpdGVLZXkgPSBsaW5lID09PSAnY3AnID8gJ2xvY29fY3AnIDogJ2xvY29fdXAnO1xuICAgIGNvbnN0IHNwID0gdGhpcy5hZGQuaW1hZ2UodHJhaW4ueCwgdHJhaW4ueSwgc3ByaXRlS2V5KS5zZXREZXB0aCgxMykuc2V0U2NhbGUoMC4yNCk7XG4gICAgdGhpcy50cmFpblNwcml0ZXMuc2V0KHRyYWluLmlkLCBzcCk7XG5cbiAgICBpZiAobGluZSA9PT0gJ2NwJykgdGhpcy5jcENvb2xkb3duID0gR0FNRV9CQUxBTkNFLnN1cHBseVRyYWluQ29vbGRvd25TZWM7XG4gICAgZWxzZSB0aGlzLnVwQ29vbGRvd24gPSBHQU1FX0JBTEFOQ0Uuc3VwcGx5VHJhaW5Db29sZG93blNlYztcblxuICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnd2hpc3RsZScsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICAgIHRoaXMuc3Bhd25DYWxsb3V0KHN0YXJ0UHQueCwgc3RhcnRQdC55IC0gMzQsIGxpbmUgPT09ICdjcCcgPyAnQ1AgU3VwcGx5IERpc3BhdGNoZWQhJyA6ICdVUCBTdXBwbHkgRGlzcGF0Y2hlZCEnLCAnI2ZkZTY4YScpO1xuICAgIHRoaXMuZW1pdFVJU3luYygpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVNYXBDbGljayh3eDogbnVtYmVyLCB3eTogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gRmluZCBuZWFyZXN0IHNlZ21lbnQgd2l0aGluIHRhcCByYWRpdXNcbiAgICBsZXQgbmVhcmVzdDogVHJhY2tTZWdtZW50IHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REaXN0ID0gNDg7XG4gICAgZm9yIChjb25zdCBzZWcgb2YgdGhpcy5zZWdtZW50cykge1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4od3gsIHd5LCBzZWcubWlkLngsIHNlZy5taWQueSk7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgbmVhcmVzdCA9IHNlZztcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCFuZWFyZXN0KSByZXR1cm47XG5cbiAgICAvLyAxLiBTbm93c2hlZCBwbGFjZW1lbnQgaWYgc25vd3NoZWQgdG9vbCBleHBsaWNpdGx5IHNlbGVjdGVkXG4gICAgaWYgKHRoaXMuYWN0aXZlVG9vbCA9PT0gJ3Nub3dzaGVkJykge1xuICAgICAgaWYgKG5lYXJlc3QuaXNNb3VudGFpbiAmJiBuZWFyZXN0LmJ1aWx0ICYmICFuZWFyZXN0Lmhhc1Nub3dzaGVkICYmICFuZWFyZXN0Lmhhc1Nub3cpIHtcbiAgICAgICAgaWYgKHRoaXMudGltYmVyID49IEdBTUVfQkFMQU5DRS5zbm93c2hlZFRpbWJlckNvc3QpIHtcbiAgICAgICAgICB0aGlzLnRpbWJlciAtPSBHQU1FX0JBTEFOQ0Uuc25vd3NoZWRUaW1iZXJDb3N0O1xuICAgICAgICAgIG5lYXJlc3QuaGFzU25vd3NoZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gNDU7XG4gICAgICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdoYW1tZXInKTtcbiAgICAgICAgICB0aGlzLnN5bmNTZWdtZW50U3ByaXRlcygpO1xuICAgICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KG5lYXJlc3QubWlkLngsIG5lYXJlc3QubWlkLnkgLSAyNCwgJ1RpbWJlciBTbm93c2hlZCBCdWlsdCEgKzQ1JywgJyNhN2YzZDAnKTtcbiAgICAgICAgICB0aGlzLmVtaXRVSVN5bmMoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmhvb2tzLm9uQWxlcnQoJ05lZWQgMiBUaW1iZXIhIFNlbmQgYSBVbmlvbiBQYWNpZmljIHN1cHBseSB0cmFpbiBmb3IgbW9yZSB0aW1iZXIuJywgJ2RhbmdlcicsIDMyMDApO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBTbWFydC1jbGljayBvciBtYXRjaGluZyB0b29sIGZvciBHcmFuaXRlIEJsYXN0aW5nXG4gICAgaWYgKG5lYXJlc3QuaGFzR3Jhbml0ZSAmJiBuZWFyZXN0LmJsYXN0aW5nVGltZXIgPD0gMCAmJiAodGhpcy5hY3RpdmVUb29sID09PSAnYXV0bycgfHwgdGhpcy5hY3RpdmVUb29sID09PSAnZHluYW1pdGUnKSkge1xuICAgICAgaWYgKHRoaXMuZHluYW1pdGUgPj0gR0FNRV9CQUxBTkNFLmR5bmFtaXRlQ29zdCkge1xuICAgICAgICB0aGlzLmR5bmFtaXRlIC09IEdBTUVfQkFMQU5DRS5keW5hbWl0ZUNvc3Q7XG4gICAgICAgIG5lYXJlc3QuYmxhc3RpbmdUaW1lciA9IEdBTUVfQkFMQU5DRS5ibGFzdGluZ0R1cmF0aW9uU2VjO1xuICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3VpJyk7XG4gICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KG5lYXJlc3QubWlkLngsIG5lYXJlc3QubWlkLnkgLSAyNCwgJ0Z1c2UgTGl0IScsICcjZmI5MjNjJyk7XG4gICAgICAgIHRoaXMuZW1pdFVJU3luYygpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5ob29rcy5vbkFsZXJ0KCdPdXQgb2YgRHluYW1pdGUhIFNlbmQgYSBDZW50cmFsIFBhY2lmaWMgc3VwcGx5IHRyYWluIHRvIHJlc3RvY2suJywgJ2RhbmdlcicsIDMyMDApO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDMuIFNtYXJ0LWNsaWNrIG9yIG1hdGNoaW5nIHRvb2wgZm9yIEF2YWxhbmNoZSBTbm93ZHJpZnQgY2xlYXJhbmNlXG4gICAgaWYgKG5lYXJlc3QuaGFzU25vdyAmJiBuZWFyZXN0LnNob3ZlbGluZ1RpbWVyIDw9IDAgJiYgKHRoaXMuYWN0aXZlVG9vbCA9PT0gJ2F1dG8nIHx8IHRoaXMuYWN0aXZlVG9vbCA9PT0gJ3Nob3ZlbCcpKSB7XG4gICAgICBuZWFyZXN0LnNob3ZlbGluZ1RpbWVyID0gR0FNRV9CQUxBTkNFLnNob3ZlbGluZ0R1cmF0aW9uU2VjO1xuICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdzaG92ZWwnKTtcbiAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KG5lYXJlc3QubWlkLngsIG5lYXJlc3QubWlkLnkgLSAyNCwgJ0NsZWFyaW5nIFNub3cuLi4nLCAnI2JhZTZmZCcpO1xuICAgICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNC4gU21hcnQtY2xpY2sgb3IgbWF0Y2hpbmcgdG9vbCBmb3IgUmFpbC1HYXVnZSBTdGFuZGFyZGl6YXRpb25cbiAgICBpZiAobmVhcmVzdC5iYWRHYXVnZSAmJiAodGhpcy5hY3RpdmVUb29sID09PSAnYXV0bycgfHwgdGhpcy5hY3RpdmVUb29sID09PSAnZ2F1Z2UnKSkge1xuICAgICAgbmVhcmVzdC5iYWRHYXVnZSA9IGZhbHNlO1xuICAgICAgdGhpcy5zY29yZSArPSAzNTtcbiAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnd3JlbmNoJyk7XG4gICAgICB0aGlzLnNwYXduQ2FsbG91dChuZWFyZXN0Lm1pZC54LCBuZWFyZXN0Lm1pZC55IC0gMjQsICc0XFwnOC41XCIgU3RhbmRhcmQgR2F1Z2UhICszNScsICcjODZlZmFjJyk7XG4gICAgICB0aGlzLmVtaXRVSVN5bmMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgaWYgKHRoaXMuc2NyZWVuTW9kZSA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gR2VudGxlIGlkbGUgYW5pbWF0aW9ucyBvbiB0aXRsZS92aWN0b3J5XG4gICAgICB0aGlzLnVwZGF0ZVZpc3VhbEVmZmVjdHMoZHQpO1xuICAgICAgdGhpcy5yZWRyYXdXb3JsZCgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuTW9kZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICB0aGlzLmVsYXBzZWRTZWMgKz0gZHQ7XG4gICAgdGhpcy5jcENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5jcENvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMudXBDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMudXBDb29sZG93biAtIGR0KTtcblxuICAgIC8vIDEuIEFkdmFuY2UgYWN0aXZlIGR5bmFtaXRlIGZ1c2VzICYgc25vdyBzaG92ZWxpbmdcbiAgICBmb3IgKGNvbnN0IHNlZyBvZiB0aGlzLnNlZ21lbnRzKSB7XG4gICAgICBpZiAoc2VnLmJsYXN0aW5nVGltZXIgPiAwKSB7XG4gICAgICAgIHNlZy5ibGFzdGluZ1RpbWVyIC09IGR0O1xuICAgICAgICBpZiAoc2VnLmJsYXN0aW5nVGltZXIgPD0gMCkge1xuICAgICAgICAgIHNlZy5ibGFzdGluZ1RpbWVyID0gMDtcbiAgICAgICAgICBzZWcuaGFzR3Jhbml0ZSA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gNTA7XG4gICAgICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdkeW5hbWl0ZScpO1xuICAgICAgICAgIHRoaXMuY2FtZXJhcy5tYWluPy5zaGFrZSgyMjAsIDAuMDA4KTtcbiAgICAgICAgICB0aGlzLnNwYXduRXhwbG9zaW9uUGFydGljbGVzKHNlZy5taWQueCwgc2VnLm1pZC55LCAweGY5NzMxNik7XG4gICAgICAgICAgdGhpcy5zcGF3bkNhbGxvdXQoc2VnLm1pZC54LCBzZWcubWlkLnkgLSAyNiwgJ0dyYW5pdGUgQmxhc3RlZCEgKzUwJywgJyNmZGJhNzQnKTtcbiAgICAgICAgICB0aGlzLnN5bmNTZWdtZW50U3ByaXRlcygpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChzZWcuc2hvdmVsaW5nVGltZXIgPiAwKSB7XG4gICAgICAgIHNlZy5zaG92ZWxpbmdUaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKHNlZy5zaG92ZWxpbmdUaW1lciA8PSAwKSB7XG4gICAgICAgICAgc2VnLnNob3ZlbGluZ1RpbWVyID0gMDtcbiAgICAgICAgICBzZWcuaGFzU25vdyA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMjU7XG4gICAgICAgICAgdGhpcy5zcGF3bkV4cGxvc2lvblBhcnRpY2xlcyhzZWcubWlkLngsIHNlZy5taWQueSwgMHhlMGYyZmUpO1xuICAgICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KHNlZy5taWQueCwgc2VnLm1pZC55IC0gMjQsICdUcmFjayBDbGVhcmVkISArMjUnLCAnI2JhZTZmZCcpO1xuICAgICAgICAgIHRoaXMuc3luY1NlZ21lbnRTcHJpdGVzKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBDcmV3IHRyYWNrIGNvbnN0cnVjdGlvbiBvbiBib3RoIGxpbmVzXG4gICAgdGhpcy5hZHZhbmNlQ3JldygnY3AnLCBkdCk7XG4gICAgdGhpcy5hZHZhbmNlQ3JldygndXAnLCBkdCk7XG5cbiAgICAvLyAzLiBTdXBwbHkgdHJhaW5zIG1vdmVtZW50ICYgcGFjaW5nXG4gICAgdGhpcy51cGRhdGVUcmFpbnMoZHQpO1xuXG4gICAgLy8gNC4gUGVyaW9kaWMgU2llcnJhIE5ldmFkYSBBdmFsYW5jaGVzIC8gQmxpenphcmRzXG4gICAgaWYgKHRoaXMuYmxpenphcmRUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYmxpenphcmRUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuYmxpenphcmRUaW1lciAtIGR0KTtcbiAgICB9XG4gICAgdGhpcy5uZXh0QXZhbGFuY2hlVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMubmV4dEF2YWxhbmNoZVRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMubmV4dEF2YWxhbmNoZVRpbWVyID0gR0FNRV9CQUxBTkNFLmF2YWxhbmNoZUludGVydmFsU2VjO1xuICAgICAgdGhpcy50cmlnZ2VyQXZhbGFuY2hlKCk7XG4gICAgfVxuXG4gICAgLy8gNS4gUGVyaW9kaWMgUmFpbC1HYXVnZSBTdGFuZGFyZGl6YXRpb24gaXNzdWVzXG4gICAgdGhpcy5uZXh0R2F1Z2VUaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5uZXh0R2F1Z2VUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLm5leHRHYXVnZVRpbWVyID0gR0FNRV9CQUxBTkNFLmdhdWdlSXNzdWVJbnRlcnZhbFNlYztcbiAgICAgIHRoaXMudHJpZ2dlckdhdWdlSXNzdWUoKTtcbiAgICB9XG5cbiAgICAvLyA2LiBQZXJpb2RpYyBTdGF0aW9uIEJvbnVzIEV2ZW50c1xuICAgIGlmICh0aGlzLmFjdGl2ZUJvbnVzKSB7XG4gICAgICB0aGlzLmFjdGl2ZUJvbnVzLnRpbWVSZW1haW5pbmcgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5hY3RpdmVCb251cy50aW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgdGhpcy5hY3RpdmVCb251cyA9IG51bGw7XG4gICAgICAgIHRoaXMuYm9udXNCYW5uZXJDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmJvbnVzVGltZXJUZXh0LnNldFRleHQoYCR7TWF0aC5jZWlsKHRoaXMuYWN0aXZlQm9udXMudGltZVJlbWFpbmluZyl9cyBcdTIwMTQgU2VuZCBUcmFpbiFgKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5uZXh0Qm9udXNUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLm5leHRCb251c1RpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5uZXh0Qm9udXNUaW1lciA9IEdBTUVfQkFMQU5DRS5ib251c0V2ZW50SW50ZXJ2YWxTZWM7XG4gICAgICAgIHRoaXMudHJpZ2dlckJvbnVzRXZlbnQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBDaGFvdGljIFN1bi1UaW1lIFRpbWV0YWJsZSBXYXJuaW5nICh1bnRpbCBhbGwgNCB6b25lcyB1bmlmaWVkKVxuICAgIGNvbnN0IGFsbFVuaWZpZWQgPSB0aGlzLmRpYWxzLmV2ZXJ5KChkKSA9PiBkLmxvY2tlZCk7XG4gICAgaWYgKCFhbGxVbmlmaWVkICYmIHRoaXMuZ2V0QnVpbHRDb3VudCgnY3AnKSArIHRoaXMuZ2V0QnVpbHRDb3VudCgndXAnKSA+PSA4KSB7XG4gICAgICB0aGlzLm5leHRUaW1ldGFibGVXYXJuVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5uZXh0VGltZXRhYmxlV2FyblRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5uZXh0VGltZXRhYmxlV2FyblRpbWVyID0gR0FNRV9CQUxBTkNFLnRpbWV0YWJsZVdhcm5pbmdJbnRlcnZhbFNlYztcbiAgICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLm1vcmFsZSAtIDYpO1xuICAgICAgICB0aGlzLmhvb2tzLm9uQWxlcnQoJ1RpbWV0YWJsZSBDb25mbGljdCEgT3BlbiBCcmFzcyBUaW1lLVpvbmUgRGlhbHMgW1RdIHRvIHVuaWZ5IHN1bi10aW1lcyEgKC02IE1vcmFsZSknLCAnZGFuZ2VyJywgNTAwMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOC4gQ2hlY2sgTG9zcyAvIFZpY3RvcnlcbiAgICBpZiAodGhpcy5tb3JhbGUgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW5Nb2RlID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZGlhbHNPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLmhvb2tzLm9uR2FtZUVuZGVkKGZhbHNlLCB0aGlzLnNjb3JlLCB0aGlzLmVsYXBzZWRTZWMpO1xuICAgICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5jaGVja1ZpY3RvcnkoKTtcblxuICAgIC8vIDkuIFZpc3VhbCB1cGRhdGVzXG4gICAgdGhpcy51cGRhdGVWaXN1YWxFZmZlY3RzKGR0KTtcbiAgICB0aGlzLnJlZHJhd1dvcmxkKCk7XG5cbiAgICB0aGlzLnVpU3luY0FjY3VtICs9IGR0O1xuICAgIGlmICh0aGlzLnVpU3luY0FjY3VtID49IDAuMTIpIHtcbiAgICAgIHRoaXMudWlTeW5jQWNjdW0gPSAwO1xuICAgICAgdGhpcy5lbWl0VUlTeW5jKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlQ3JldyhsaW5lOiBMaW5lSWQsIGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBuZXh0U2VnID0gdGhpcy5zZWdtZW50cy5maW5kKChzKSA9PiBzLmxpbmUgPT09IGxpbmUgJiYgIXMuYnVpbHQpO1xuICAgIGlmICghbmV4dFNlZykgcmV0dXJuO1xuXG4gICAgLy8gR3Jhbml0ZSBibG9ja3MgQ2VudHJhbCBQYWNpZmljIGNyZXcgdW50aWwgYmxhc3RlZFxuICAgIGlmIChuZXh0U2VnLmhhc0dyYW5pdGUpIHJldHVybjtcblxuICAgIGNvbnN0IHN1cHBseSA9IGxpbmUgPT09ICdjcCcgPyB0aGlzLmNwU3VwcGx5IDogdGhpcy51cFN1cHBseTtcbiAgICBpZiAoc3VwcGx5IDw9IDEpIHJldHVybjtcblxuICAgIC8vIExheSB0cmFjayFcbiAgICBjb25zdCByYXRlID0gR0FNRV9CQUxBTkNFLmNyZXdCdWlsZFJhdGVQZXJTZWMgKiAobGluZSA9PT0gJ3VwJyA/IDEuMDggOiAxLjApO1xuICAgIG5leHRTZWcuYnVpbGRQcm9ncmVzcyArPSByYXRlICogZHQ7XG4gICAgY29uc3QgZHJhaW4gPSBHQU1FX0JBTEFOQ0UuY3Jld1N1cHBseURyYWluUGVyU2VjICogZHQ7XG4gICAgaWYgKGxpbmUgPT09ICdjcCcpIHRoaXMuY3BTdXBwbHkgPSBNYXRoLm1heCgwLCB0aGlzLmNwU3VwcGx5IC0gZHJhaW4pO1xuICAgIGVsc2UgdGhpcy51cFN1cHBseSA9IE1hdGgubWF4KDAsIHRoaXMudXBTdXBwbHkgLSBkcmFpbik7XG5cbiAgICBpZiAobmV4dFNlZy5idWlsZFByb2dyZXNzID49IDEpIHtcbiAgICAgIG5leHRTZWcuYnVpbGRQcm9ncmVzcyA9IDE7XG4gICAgICBuZXh0U2VnLmJ1aWx0ID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gNjA7XG4gICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2hhbW1lcicsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICAgICAgY29uc3QgdGFnID0gbGluZSA9PT0gJ2NwJyA/ICdDUCBUcmFjayBMYWlkISArNjAnIDogJ1VQIFRyYWNrIExhaWQhICs2MCc7XG4gICAgICB0aGlzLnNwYXduQ2FsbG91dChuZXh0U2VnLm1pZC54LCBuZXh0U2VnLm1pZC55IC0gMjAsIHRhZywgJyNmZGU2OGEnKTtcbiAgICAgIHRoaXMuZW1pdFVJU3luYygpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlVHJhaW5zKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzcGVlZE11bHQgPSB0aGlzLmRpYWxzLmV2ZXJ5KChkKSA9PiBkLmxvY2tlZCkgPyBHQU1FX0JBTEFOQ0UudW5pZmllZFNwZWVkTXVsdGlwbGllciA6IDEuMDtcblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnRyYWlucy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgdHIgPSB0aGlzLnRyYWluc1tpXTtcbiAgICAgIGNvbnN0IGJ1aWx0Q291bnQgPSB0aGlzLmdldEJ1aWx0Q291bnQodHIubGluZSk7XG4gICAgICBjb25zdCBzd2l0Y2hTZWcgPSB0ci5saW5lID09PSAnY3AnID8gQ1BfU1dJVENIX1NFR01FTlQgOiBVUF9TV0lUQ0hfU0VHTUVOVDtcbiAgICAgIGNvbnN0IHN3aXRjaE9wZW4gPSB0ci5saW5lID09PSAnY3AnID8gdGhpcy5jcFN3aXRjaE9wZW4gOiB0aGlzLnVwU3dpdGNoT3BlbjtcblxuICAgICAgY29uc3Qgc2VnSWR4ID0gTWF0aC5taW4oTWF0aC5mbG9vcih0ci5wcm9ncmVzcyksIE1hdGgubWF4KDAsIGJ1aWx0Q291bnQgLSAxKSk7XG4gICAgICBjb25zdCBjdXJTZWcgPSB0aGlzLmdldFNlZ21lbnQodHIubGluZSwgc2VnSWR4KTtcblxuICAgICAgLy8gQ2hlY2sgc2lkaW5nIGhvbGQgc3dpdGNoIChvbmx5IG9uIG91dGJvdW5kIHRyaXApXG4gICAgICBpZiAoIXRyLmRlbGl2ZXJlZCAmJiAhc3dpdGNoT3BlbiAmJiB0ci5wcm9ncmVzcyA+PSBzd2l0Y2hTZWcgLSAwLjE4ICYmIHRyLnByb2dyZXNzIDw9IHN3aXRjaFNlZyArIDAuMTIpIHtcbiAgICAgICAgdHIuc3RhdGUgPSAnaG9sZGluZyc7XG4gICAgICB9IGVsc2UgaWYgKGN1clNlZyAmJiAoY3VyU2VnLmhhc1Nub3cgfHwgY3VyU2VnLmJhZEdhdWdlKSkge1xuICAgICAgICAvLyBTdGFsbGVkIG9uIHNub3dkcmlmdCBvciBjcm9va2VkIGdhdWdlIVxuICAgICAgICBpZiAodHIuc3RhdGUgIT09ICdzdGFsbGVkJykge1xuICAgICAgICAgIHRyLnN0YXRlID0gJ3N0YWxsZWQnO1xuICAgICAgICAgIHRyLnN0YWxsVGltZXIgPSAwO1xuICAgICAgICAgIHRoaXMuaG9va3Mub25BbGVydChcbiAgICAgICAgICAgIGN1clNlZy5oYXNTbm93ID8gJ1N1cHBseSB0cmFpbiBzdGFsbGVkIGJ5IGF2YWxhbmNoZSEgQ2xpY2sgc25vd2RyaWZ0IHRvIGNsZWFyIScgOiAnVHJhaW4gc3RhbGxlZCBvbiBjcm9va2VkIGdhdWdlISBDbGljayB0byBzdGFuZGFyZGl6ZSEnLFxuICAgICAgICAgICAgJ2RhbmdlcicsXG4gICAgICAgICAgICA0MDAwLFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgICAgdHIuc3RhbGxUaW1lciArPSBkdDtcbiAgICAgICAgaWYgKHRyLnN0YWxsVGltZXIgPj0gMy4yKSB7XG4gICAgICAgICAgdHIuc3RhbGxUaW1lciA9IDA7XG4gICAgICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLm1vcmFsZSAtIDcpO1xuICAgICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KHRyLngsIHRyLnkgLSAyMiwgJ1RyYWluIFN0YWxsZWQhIC03IE1vcmFsZScsICcjZmNhNWE1Jyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRyLnN0YXRlID0gdHIuZGVsaXZlcmVkID8gJ3JldHVybmluZycgOiAncnVubmluZyc7XG4gICAgICB9XG5cbiAgICAgIGlmICh0ci5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICAgIHRyLnByb2dyZXNzICs9IHRyLnNwZWVkICogc3BlZWRNdWx0ICogZHQ7XG5cbiAgICAgICAgLy8gQ2hlY2sgYWN0aXZlIGJvbnVzIGV2ZW50IGRlbGl2ZXJ5IVxuICAgICAgICBpZiAoXG4gICAgICAgICAgdGhpcy5hY3RpdmVCb251cyAmJlxuICAgICAgICAgICF0aGlzLmFjdGl2ZUJvbnVzLmNvbXBsZXRlZCAmJlxuICAgICAgICAgIHRoaXMuYWN0aXZlQm9udXMubGluZSA9PT0gdHIubGluZSAmJlxuICAgICAgICAgIE1hdGguYWJzKHRyLnByb2dyZXNzIC0gKHRoaXMuYWN0aXZlQm9udXMuc2VnbWVudEluZGV4ICsgMC41KSkgPCAwLjQ1XG4gICAgICAgICkge1xuICAgICAgICAgIHRoaXMuYWN0aXZlQm9udXMuY29tcGxldGVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb3JhbGUgKyAxMik7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSAxNzU7XG4gICAgICAgICAgdGhpcy5keW5hbWl0ZSArPSAxO1xuICAgICAgICAgIHRoaXMudGltYmVyICs9IDI7XG4gICAgICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdib251cycpO1xuICAgICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KHRyLngsIHRyLnkgLSAyOCwgYCR7dGhpcy5hY3RpdmVCb251cy50aXRsZX0gKzE3NSFgLCAnI2ZlZjA4YScpO1xuICAgICAgICAgIHRoaXMuaG9va3Mub25BbGVydChgJHt0aGlzLmFjdGl2ZUJvbnVzLnRpdGxlfSBjb21wbGV0ZWQgYXQgJHt0aGlzLmFjdGl2ZUJvbnVzLnN0YXRpb25OYW1lfSEgKzEyIE1vcmFsZSwgKzIgVGltYmVyLCArMSBEeW5hbWl0ZWAsICdib251cycsIDQ1MDApO1xuICAgICAgICAgIHRoaXMuYWN0aXZlQm9udXMgPSBudWxsO1xuICAgICAgICAgIHRoaXMuYm9udXNCYW5uZXJDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBSZWFjaGVkIGZyb250aWVyIGNyZXcgY2FtcCAtPiBkZWxpdmVyIHN1cHBsaWVzIVxuICAgICAgICBpZiAodHIucHJvZ3Jlc3MgPj0gYnVpbHRDb3VudCAtIDAuMDUpIHtcbiAgICAgICAgICB0ci5wcm9ncmVzcyA9IE1hdGgubWF4KDAuMDUsIGJ1aWx0Q291bnQgLSAwLjA1KTtcbiAgICAgICAgICB0ci5kZWxpdmVyZWQgPSB0cnVlO1xuICAgICAgICAgIHRyLnN0YXRlID0gJ3JldHVybmluZyc7XG4gICAgICAgICAgaWYgKHRyLmxpbmUgPT09ICdjcCcpIHtcbiAgICAgICAgICAgIHRoaXMuY3BTdXBwbHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuY3BTdXBwbHkgKyA0Nik7XG4gICAgICAgICAgICB0aGlzLmR5bmFtaXRlID0gTWF0aC5taW4oMTIsIHRoaXMuZHluYW1pdGUgKyAxKTtcbiAgICAgICAgICAgIHRoaXMudGltYmVyID0gTWF0aC5taW4oMTQsIHRoaXMudGltYmVyICsgMSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudXBTdXBwbHkgPSBNYXRoLm1pbigxMDAsIHRoaXMudXBTdXBwbHkgKyA0Nik7XG4gICAgICAgICAgICB0aGlzLnRpbWJlciA9IE1hdGgubWluKDE0LCB0aGlzLnRpbWJlciArIDIpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb3JhbGUgKyAzKTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDQwO1xuICAgICAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnYm9udXMnLCB7IHZvbHVtZTogMC41IH0pO1xuICAgICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KHRyLngsIHRyLnkgLSAyNiwgJ1N1cHBsaWVzIERlbGl2ZXJlZCEgKzQwJywgJyM4NmVmYWMnKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0ci5zdGF0ZSA9PT0gJ3JldHVybmluZycpIHtcbiAgICAgICAgdHIucHJvZ3Jlc3MgLT0gdHIuc3BlZWQgKiBzcGVlZE11bHQgKiAxLjE1ICogZHQ7XG4gICAgICAgIGlmICh0ci5wcm9ncmVzcyA8PSAwLjA1KSB7XG4gICAgICAgICAgdGhpcy50cmFpblNwcml0ZXMuZ2V0KHRyLmlkKT8uZGVzdHJveSgpO1xuICAgICAgICAgIHRoaXMudHJhaW5TcHJpdGVzLmRlbGV0ZSh0ci5pZCk7XG4gICAgICAgICAgdGhpcy50cmFpbnMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIENvbXB1dGUgd29ybGQgcG9zaXRpb24gJiBvcmllbnRhdGlvbiBhbG9uZyB3YXlwb2ludHNcbiAgICAgIGNvbnN0IHB0cyA9IHRyLmxpbmUgPT09ICdjcCcgPyBDUF9XQVlQT0lOVFMgOiBVUF9XQVlQT0lOVFM7XG4gICAgICBjb25zdCBpZHggPSBNYXRoLm1heCgwLCBNYXRoLm1pbihwdHMubGVuZ3RoIC0gMiwgTWF0aC5mbG9vcih0ci5wcm9ncmVzcykpKTtcbiAgICAgIGNvbnN0IGZyYWMgPSBQaGFzZXIuTWF0aC5DbGFtcCh0ci5wcm9ncmVzcyAtIGlkeCwgMCwgMSk7XG4gICAgICBjb25zdCBhID0gcHRzW2lkeF07XG4gICAgICBjb25zdCBiID0gcHRzW2lkeCArIDFdO1xuICAgICAgdHIueCA9IFBoYXNlci5NYXRoLkxpbmVhcihhLngsIGIueCwgZnJhYyk7XG4gICAgICB0ci55ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueSwgYi55LCBmcmFjKTtcbiAgICAgIHRyLmFuZ2xlID0gTWF0aC5hdGFuMihiLnkgLSBhLnksIGIueCAtIGEueCk7XG5cbiAgICAgIGNvbnN0IHNwID0gdGhpcy50cmFpblNwcml0ZXMuZ2V0KHRyLmlkKTtcbiAgICAgIGlmIChzcCkge1xuICAgICAgICBzcC5zZXRQb3NpdGlvbih0ci54LCB0ci55KTtcbiAgICAgICAgLy8gbG9jb19jcCBmYWNlcyByaWdodCAoMCByYWQpOyBsb2NvX3VwIGZhY2VzIGxlZnQgKFBJIHJhZClcbiAgICAgICAgY29uc3QgYmFzZVJvdCA9IHRyLmxpbmUgPT09ICdjcCcgPyB0ci5hbmdsZSA6IHRyLmFuZ2xlIC0gTWF0aC5QSTtcbiAgICAgICAgc3Auc2V0Um90YXRpb24odHIuZGVsaXZlcmVkID8gYmFzZVJvdCArIE1hdGguUEkgOiBiYXNlUm90KTtcbiAgICAgICAgaWYgKHRyLnN0YXRlID09PSAnc3RhbGxlZCcpIHtcbiAgICAgICAgICBzcC5zZXRUaW50KDB4ZmY5OTk5KTtcbiAgICAgICAgfSBlbHNlIGlmICh0ci5zdGF0ZSA9PT0gJ2hvbGRpbmcnKSB7XG4gICAgICAgICAgc3Auc2V0VGludCgweGZkZTA0Nyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc3AuY2xlYXJUaW50KCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJBdmFsYW5jaGUoKTogdm9pZCB7XG4gICAgY29uc3QgY2FuZGlkYXRlcyA9IHRoaXMuc2VnbWVudHMuZmlsdGVyKChzKSA9PiBzLmlzTW91bnRhaW4gJiYgcy5idWlsdCAmJiAhcy5oYXNTbm93KTtcbiAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGNvbnN0IHRhcmdldCA9IGNhbmRpZGF0ZXNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogY2FuZGlkYXRlcy5sZW5ndGgpXTtcbiAgICB0aGlzLmJsaXp6YXJkVGltZXIgPSA1LjU7XG4gICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdhdmFsYW5jaGUnLCB7IHZvbHVtZTogMC43NSB9KTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbj8uc2hha2UoMjYwLCAwLjAwNik7XG5cbiAgICBpZiAodGFyZ2V0Lmhhc1Nub3dzaGVkKSB7XG4gICAgICAvLyBEZWZsZWN0ZWQgaGFybWxlc3NseSFcbiAgICAgIHRoaXMuc2NvcmUgKz0gMzU7XG4gICAgICB0aGlzLnNwYXduRXhwbG9zaW9uUGFydGljbGVzKHRhcmdldC5taWQueCwgdGFyZ2V0Lm1pZC55LCAweGUwZjJmZSk7XG4gICAgICB0aGlzLnNwYXduQ2FsbG91dCh0YXJnZXQubWlkLngsIHRhcmdldC5taWQueSAtIDI2LCAnU25vd3NoZWQgRGVmbGVjdGVkIEF2YWxhbmNoZSEgKzM1JywgJyNhN2YzZDAnKTtcbiAgICAgIHRoaXMuaG9va3Mub25BbGVydCgnU2llcnJhIEJsaXp6YXJkISBZb3VyIFRpbWJlciBTbm93c2hlZCBkZWZsZWN0ZWQgdGhlIGF2YWxhbmNoZSBoYXJtbGVzc2x5ISAoKzM1KScsICdib251cycsIDQyMDApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0YXJnZXQuaGFzU25vdyA9IHRydWU7XG4gICAgICB0aGlzLnN5bmNTZWdtZW50U3ByaXRlcygpO1xuICAgICAgdGhpcy5zcGF3bkV4cGxvc2lvblBhcnRpY2xlcyh0YXJnZXQubWlkLngsIHRhcmdldC5taWQueSwgMHhmZmZmZmYpO1xuICAgICAgdGhpcy5ob29rcy5vbkFsZXJ0KCdBdmFsYW5jaGUgaW4gdGhlIFNpZXJyYSBOZXZhZGEhIENsaWNrIHRoZSBzbm93ZHJpZnQgdG8gY2xlYXIgdHJhY2tzIScsICdkYW5nZXInLCA0NTAwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJHYXVnZUlzc3VlKCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSB0aGlzLnNlZ21lbnRzLmZpbHRlcigocykgPT4gcy5idWlsdCAmJiBzLmluZGV4ID4gMCAmJiAhcy5iYWRHYXVnZSAmJiAhcy5oYXNTbm93KTtcbiAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCB0YXJnZXQgPSBjYW5kaWRhdGVzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGNhbmRpZGF0ZXMubGVuZ3RoKV07XG4gICAgdGFyZ2V0LmJhZEdhdWdlID0gdHJ1ZTtcbiAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3VpJyk7XG4gICAgdGhpcy5ob29rcy5vbkFsZXJ0KCdNaXNtYXRjaGVkIHJhaWwgZ2F1Z2UgcmVwb3J0ZWQhIENsaWNrIHRoZSBhbWJlciBzZWdtZW50IHRvIHN0YW5kYXJkaXplIHRvIDRcXCcgOC41XCIuJywgJ2RhbmdlcicsIDQ0MDApO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQm9udXNFdmVudCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gdGhpcy5zZWdtZW50cy5maWx0ZXIoKHMpID0+IHMuYnVpbHQgJiYgcy5zdGF0aW9uTmFtZSAmJiAhcy5oYXNTbm93KTtcbiAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCBzZWcgPSBjYW5kaWRhdGVzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGNhbmRpZGF0ZXMubGVuZ3RoKV07XG4gICAgY29uc3QgdHBsID0gQk9OVVNfRVZFTlRfVEVNUExBVEVTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIEJPTlVTX0VWRU5UX1RFTVBMQVRFUy5sZW5ndGgpXTtcbiAgICB0aGlzLmFjdGl2ZUJvbnVzID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dEJvbnVzSWQrKyxcbiAgICAgIGxpbmU6IHNlZy5saW5lLFxuICAgICAgc2VnbWVudEluZGV4OiBzZWcuaW5kZXgsXG4gICAgICB0aXRsZTogdHBsLnRpdGxlLFxuICAgICAgc3RhdGlvbk5hbWU6IHNlZy5zdGF0aW9uTmFtZSEsXG4gICAgICB0aW1lUmVtYWluaW5nOiAxOCxcbiAgICAgIG1heFRpbWU6IDE4LFxuICAgICAgY29tcGxldGVkOiBmYWxzZSxcbiAgICB9O1xuICAgIHRoaXMuYm9udXNCYW5uZXJDb250YWluZXIuc2V0UG9zaXRpb24oc2VnLm1pZC54LCBzZWcubWlkLnkgLSA0Nikuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLmJvbnVzQmFubmVyVGV4dC5zZXRUZXh0KGAke3RwbC50aXRsZX1gKTtcbiAgICB0aGlzLmJvbnVzVGltZXJUZXh0LnNldFRleHQoYDE4cyBcdTIwMTQgU2VuZCAke3NlZy5saW5lLnRvVXBwZXJDYXNlKCl9IFRyYWluIWApO1xuICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnYm9udXMnLCB7IHZvbHVtZTogMC42NSB9KTtcbiAgICB0aGlzLmhvb2tzLm9uQWxlcnQoYCR7dHBsLnRpdGxlfSBhdCAke3NlZy5zdGF0aW9uTmFtZX0hIFNlbmQgYSAke3NlZy5saW5lID09PSAnY3AnID8gJ0NlbnRyYWwgUGFjaWZpYycgOiAnVW5pb24gUGFjaWZpYyd9IHRyYWluIG9uIHRpbWUhYCwgJ2JvbnVzJywgNTAwMCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrVmljdG9yeSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5Nb2RlICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBjcERvbmUgPSB0aGlzLmdldEJ1aWx0Q291bnQoJ2NwJykgPj0gMTA7XG4gICAgY29uc3QgdXBEb25lID0gdGhpcy5nZXRCdWlsdENvdW50KCd1cCcpID49IDEwO1xuICAgIGNvbnN0IHpvbmVzRG9uZSA9IHRoaXMuZGlhbHMuZXZlcnkoKGQpID0+IGQubG9ja2VkKTtcblxuICAgIGlmIChjcERvbmUgJiYgdXBEb25lICYmICF6b25lc0RvbmUpIHtcbiAgICAgIC8vIEdlbnRseSBwcm9tcHQgcGxheWVyIHRvIGZpbmlzaCB0aGUgdGltZS16b25lIHVuaWZpY2F0aW9uIVxuICAgICAgaWYgKCF0aGlzLmRpYWxzT3Blbikge1xuICAgICAgICB0aGlzLmhvb2tzLm9uQWxlcnQoJ1JhaWxzIGpvaW5lZCBhdCBQcm9tb250b3J5IFN1bW1pdCEgVW5pZnkgYWxsIDQgVGltZSBab25lcyBbVF0gdG8gZHJpdmUgdGhlIEdvbGRlbiBTcGlrZSEnLCAnYm9udXMnLCA1MDAwKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoY3BEb25lICYmIHVwRG9uZSAmJiB6b25lc0RvbmUpIHtcbiAgICAgIHRoaXMuc2NyZWVuTW9kZSA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuZGlhbHNPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLnNjb3JlICs9IDUwMCArIE1hdGgucm91bmQodGhpcy5tb3JhbGUgKiA1KTtcbiAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnZ29sZGVuX3NwaWtlJywgeyB2b2x1bWU6IDEuMCB9KTtcbiAgICAgIHRoaXMuc3Bhd25FeHBsb3Npb25QYXJ0aWNsZXMoUFJPTU9OVE9SWV9QT1MueCwgUFJPTU9OVE9SWV9QT1MueSwgMHhmYWNjMTUpO1xuICAgICAgdGhpcy5zcGF3bkV4cGxvc2lvblBhcnRpY2xlcyhQUk9NT05UT1JZX1BPUy54LCBQUk9NT05UT1JZX1BPUy55LCAweGZlZjA4YSk7XG4gICAgICB0aGlzLmhvb2tzLm9uR2FtZUVuZGVkKHRydWUsIHRoaXMuc2NvcmUsIHRoaXMuZWxhcHNlZFNlYyk7XG4gICAgICB0aGlzLmVtaXRVSVN5bmMoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ2FsbG91dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbXNnOiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1zZywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMWUxMDA3JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI0KTtcbiAgICB0aGlzLmNhbGxvdXRzLnB1c2goeyB0ZXh0OiB0LCBhZ2U6IDAsIG1heEFnZTogMS40NSB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25FeHBsb3Npb25QYXJ0aWNsZXMoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvbG9yOiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChNYXRoLlBJICogMiAqIGkpIC8gMTYgKyBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTAuMiwgMC4yKTtcbiAgICAgIGNvbnN0IHNwZCA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigzNSwgMTEwKTtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDMsIDYuNSksIGNvbG9yLCAwLjk1KS5zZXREZXB0aCgyMCk7XG4gICAgICB0aGlzLnB1ZmZzLnB1c2goe1xuICAgICAgICBjaXJjbGU6IGMsXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nKSAqIHNwZCxcbiAgICAgICAgYWdlOiAwLFxuICAgICAgICBtYXhBZ2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjQ1LCAwLjgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVWaXN1YWxFZmZlY3RzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBFbWl0IGxvY29tb3RpdmUgc3RlYW0gcHVmZnNcbiAgICB0aGlzLnN0ZWFtRW1pdEFjY3VtICs9IGR0O1xuICAgIGlmICh0aGlzLnN0ZWFtRW1pdEFjY3VtID49IDAuMTYpIHtcbiAgICAgIHRoaXMuc3RlYW1FbWl0QWNjdW0gPSAwO1xuICAgICAgZm9yIChjb25zdCB0ciBvZiB0aGlzLnRyYWlucykge1xuICAgICAgICBpZiAodHIuc3RhdGUgPT09ICdydW5uaW5nJyB8fCB0ci5zdGF0ZSA9PT0gJ3JldHVybmluZycpIHtcbiAgICAgICAgICBjb25zdCBjID0gdGhpcy5hZGQuY2lyY2xlKHRyLngsIHRyLnkgLSA0LCA0LjUsIDB4ZjVmNWY0LCAwLjY1KS5zZXREZXB0aCgxNCk7XG4gICAgICAgICAgdGhpcy5wdWZmcy5wdXNoKHtcbiAgICAgICAgICAgIGNpcmNsZTogYyxcbiAgICAgICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTgsIDgpLFxuICAgICAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMjQsIC0xNCksXG4gICAgICAgICAgICBhZ2U6IDAsXG4gICAgICAgICAgICBtYXhBZ2U6IDAuNzUsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5wdWZmcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMucHVmZnNbaV07XG4gICAgICBwLmFnZSArPSBkdDtcbiAgICAgIGlmIChwLmFnZSA+PSBwLm1heEFnZSkge1xuICAgICAgICBwLmNpcmNsZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucHVmZnMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAuY2lyY2xlLnggKz0gcC52eCAqIGR0O1xuICAgICAgcC5jaXJjbGUueSArPSBwLnZ5ICogZHQ7XG4gICAgICBjb25zdCBmcmFjID0gcC5hZ2UgLyBwLm1heEFnZTtcbiAgICAgIHAuY2lyY2xlLnNldEFscGhhKDAuNzUgKiAoMSAtIGZyYWMpKTtcbiAgICAgIHAuY2lyY2xlLnNldFNjYWxlKDEgKyBmcmFjICogMS4xKTtcbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5jYWxsb3V0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY2FsbG91dHNbaV07XG4gICAgICBjLmFnZSArPSBkdDtcbiAgICAgIGlmIChjLmFnZSA+PSBjLm1heEFnZSkge1xuICAgICAgICBjLnRleHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNhbGxvdXRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjLnRleHQueSAtPSAyNCAqIGR0O1xuICAgICAgYy50ZXh0LnNldEFscGhhKDEgLSBjLmFnZSAvIGMubWF4QWdlKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgYmxpenphcmQgc25vdyBmbGFrZXNcbiAgICBpZiAodGhpcy5ibGl6emFyZFRpbWVyID4gMCkge1xuICAgICAgZm9yIChjb25zdCBmIG9mIHRoaXMuc25vd0ZsYWtlcykge1xuICAgICAgICBmLnggKz0gZi52eCAqIGR0O1xuICAgICAgICBmLnkgKz0gZi52eSAqIGR0O1xuICAgICAgICBpZiAoZi55ID4gNTMwKSBmLnkgPSAxNzU7XG4gICAgICAgIGlmIChmLnggPCAxMzApIGYueCA9IDUzMDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1dvcmxkKCk6IHZvaWQge1xuICAgIHRoaXMudHJhY2tHZnguY2xlYXIoKTtcbiAgICB0aGlzLm92ZXJsYXlHZnguY2xlYXIoKTtcblxuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy50aW1lLm5vdyAqIDAuMDA4KTtcblxuICAgIGZvciAoY29uc3Qgc2VnIG9mIHRoaXMuc2VnbWVudHMpIHtcbiAgICAgIGNvbnN0IGR4ID0gc2VnLmVuZC54IC0gc2VnLnN0YXJ0Lng7XG4gICAgICBjb25zdCBkeSA9IHNlZy5lbmQueSAtIHNlZy5zdGFydC55O1xuICAgICAgY29uc3QgbGVuID0gc2VnLmxlbmd0aDtcbiAgICAgIGNvbnN0IG54ID0gLWR5IC8gbGVuO1xuICAgICAgY29uc3QgbnkgPSBkeCAvIGxlbjtcblxuICAgICAgaWYgKCFzZWcuYnVpbHQpIHtcbiAgICAgICAgLy8gU3VydmV5ZWQgYmx1ZXByaW50IGRhc2hlZCByb3V0ZVxuICAgICAgICBjb25zdCBzdGVwcyA9IDY7XG4gICAgICAgIHRoaXMudHJhY2tHZngubGluZVN0eWxlKDMsIHNlZy5saW5lID09PSAnY3AnID8gMHhiODMyMjcgOiAweDI1NWE5NCwgMC40Mik7XG4gICAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgc3RlcHM7IGsgKz0gMikge1xuICAgICAgICAgIGNvbnN0IHQwID0gayAvIHN0ZXBzO1xuICAgICAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgKGsgKyAxKSAvIHN0ZXBzKTtcbiAgICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVCZXR3ZWVuKFxuICAgICAgICAgICAgc2VnLnN0YXJ0LnggKyBkeCAqIHQwLFxuICAgICAgICAgICAgc2VnLnN0YXJ0LnkgKyBkeSAqIHQwLFxuICAgICAgICAgICAgc2VnLnN0YXJ0LnggKyBkeCAqIHQxLFxuICAgICAgICAgICAgc2VnLnN0YXJ0LnkgKyBkeSAqIHQxLFxuICAgICAgICAgICk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBQYXJ0aWFsIGJ1aWxkIHByb2dyZXNzIGJhciBvbiBmcm9udGllciBzZWdtZW50XG4gICAgICAgIGlmIChzZWcuYnVpbGRQcm9ncmVzcyA+IDAuMDEpIHtcbiAgICAgICAgICBjb25zdCBweCA9IHNlZy5zdGFydC54ICsgZHggKiBzZWcuYnVpbGRQcm9ncmVzcztcbiAgICAgICAgICBjb25zdCBweSA9IHNlZy5zdGFydC55ICsgZHkgKiBzZWcuYnVpbGRQcm9ncmVzcztcbiAgICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVTdHlsZSg3LCAweDVjMzgxZiwgMC45KTtcbiAgICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVCZXR3ZWVuKHNlZy5zdGFydC54LCBzZWcuc3RhcnQueSwgcHgsIHB5KTtcbiAgICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZjJjYjZlLCAwLjk1KTtcbiAgICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVCZXR3ZWVuKHNlZy5zdGFydC54LCBzZWcuc3RhcnQueSwgcHgsIHB5KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gQnVpbHQgcmFpbHJvYWQgdHJhY2s6IGdyYXZlbCBiYWxsYXN0LCB3b29kZW4gdGllcywgdHdpbiBzdGVlbCByYWlsc1xuICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVTdHlsZSgxMywgMHg0YTM4MjgsIDAuNTUpO1xuICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVCZXR3ZWVuKHNlZy5zdGFydC54LCBzZWcuc3RhcnQueSwgc2VnLmVuZC54LCBzZWcuZW5kLnkpO1xuXG4gICAgICAgIC8vIFdvb2RlbiB0aWVzXG4gICAgICAgIGNvbnN0IHRpZUNvdW50ID0gTWF0aC5tYXgoNCwgTWF0aC5mbG9vcihsZW4gLyA5KSk7XG4gICAgICAgIHRoaXMudHJhY2tHZngubGluZVN0eWxlKDIuNSwgMHgzYjIzMTMsIDAuOTUpO1xuICAgICAgICBmb3IgKGxldCB0ID0gMTsgdCA8IHRpZUNvdW50OyB0KyspIHtcbiAgICAgICAgICBjb25zdCBmID0gdCAvIHRpZUNvdW50O1xuICAgICAgICAgIGNvbnN0IHR4ID0gc2VnLnN0YXJ0LnggKyBkeCAqIGY7XG4gICAgICAgICAgY29uc3QgdHkgPSBzZWcuc3RhcnQueSArIGR5ICogZjtcbiAgICAgICAgICB0aGlzLnRyYWNrR2Z4LmxpbmVCZXR3ZWVuKHR4IC0gbnggKiA2LjUsIHR5IC0gbnkgKiA2LjUsIHR4ICsgbnggKiA2LjUsIHR5ICsgbnkgKiA2LjUpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU3RlZWwgcmFpbHMgKGNyb29rZWQgYW1iZXItcmVkIGlmIGJhZEdhdWdlISlcbiAgICAgICAgY29uc3QgcmFpbENvbG9yID0gc2VnLmJhZEdhdWdlID8gKHB1bHNlID4gMC41ID8gMHhlZjQ0NDQgOiAweGY1OWUwYikgOiAweGRiZWFmZTtcbiAgICAgICAgY29uc3QgcmFpbFNwcmVhZCA9IHNlZy5iYWRHYXVnZSA/IDUuMiA6IDMuMjtcbiAgICAgICAgdGhpcy50cmFja0dmeC5saW5lU3R5bGUoMiwgcmFpbENvbG9yLCAwLjk1KTtcbiAgICAgICAgdGhpcy50cmFja0dmeC5saW5lQmV0d2VlbihcbiAgICAgICAgICBzZWcuc3RhcnQueCArIG54ICogcmFpbFNwcmVhZCxcbiAgICAgICAgICBzZWcuc3RhcnQueSArIG55ICogcmFpbFNwcmVhZCxcbiAgICAgICAgICBzZWcuZW5kLnggKyBueCAqIChzZWcuYmFkR2F1Z2UgPyAyLjAgOiByYWlsU3ByZWFkKSxcbiAgICAgICAgICBzZWcuZW5kLnkgKyBueSAqIChzZWcuYmFkR2F1Z2UgPyAyLjAgOiByYWlsU3ByZWFkKSxcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy50cmFja0dmeC5saW5lQmV0d2VlbihcbiAgICAgICAgICBzZWcuc3RhcnQueCAtIG54ICogcmFpbFNwcmVhZCxcbiAgICAgICAgICBzZWcuc3RhcnQueSAtIG55ICogcmFpbFNwcmVhZCxcbiAgICAgICAgICBzZWcuZW5kLnggLSBueCAqIChzZWcuYmFkR2F1Z2UgPyA2LjIgOiByYWlsU3ByZWFkKSxcbiAgICAgICAgICBzZWcuZW5kLnkgLSBueSAqIChzZWcuYmFkR2F1Z2UgPyA2LjIgOiByYWlsU3ByZWFkKSxcbiAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgLy8gU3RhdGlvbiBtYXJrZXIgZG90XG4gICAgICBpZiAoc2VnLnN0YXRpb25OYW1lKSB7XG4gICAgICAgIHRoaXMudHJhY2tHZnguZmlsbFN0eWxlKDB4ZjJjYjZlLCAwLjk1KTtcbiAgICAgICAgdGhpcy50cmFja0dmeC5maWxsQ2lyY2xlKHNlZy5taWQueCwgc2VnLm1pZC55IC0gMTYsIDQuNSk7XG4gICAgICAgIHRoaXMudHJhY2tHZngubGluZVN0eWxlKDEuNSwgMHgyYTE4MTAsIDEpO1xuICAgICAgICB0aGlzLnRyYWNrR2Z4LnN0cm9rZUNpcmNsZShzZWcubWlkLngsIHNlZy5taWQueSAtIDE2LCA0LjUpO1xuICAgICAgfVxuXG4gICAgICAvLyBJbnRlcmFjdGl2ZSBvYnN0YWNsZSAvIHRvb2wgY2FsbG91dCByaW5ncyBvbiBvdmVybGF5R2Z4XG4gICAgICBpZiAoc2VnLmhhc0dyYW5pdGUpIHtcbiAgICAgICAgdGhpcy5vdmVybGF5R2Z4LmxpbmVTdHlsZSgyLjUsIHNlZy5ibGFzdGluZ1RpbWVyID4gMCA/IDB4Zjk3MzE2IDogMHhmYWNjMTUsIDAuNTUgKyBwdWxzZSAqIDAuNDUpO1xuICAgICAgICB0aGlzLm92ZXJsYXlHZnguc3Ryb2tlQ2lyY2xlKHNlZy5taWQueCwgc2VnLm1pZC55LCAyNCArIHB1bHNlICogNCk7XG4gICAgICB9IGVsc2UgaWYgKHNlZy5oYXNTbm93KSB7XG4gICAgICAgIHRoaXMub3ZlcmxheUdmeC5saW5lU3R5bGUoMi41LCAweDM4YmRmOCwgMC42ICsgcHVsc2UgKiAwLjQpO1xuICAgICAgICB0aGlzLm92ZXJsYXlHZnguc3Ryb2tlQ2lyY2xlKHNlZy5taWQueCwgc2VnLm1pZC55LCAyNCArIHB1bHNlICogNCk7XG4gICAgICB9IGVsc2UgaWYgKHNlZy5iYWRHYXVnZSkge1xuICAgICAgICB0aGlzLm92ZXJsYXlHZngubGluZVN0eWxlKDMsIDB4ZWY0NDQ0LCAwLjY1ICsgcHVsc2UgKiAwLjM1KTtcbiAgICAgICAgdGhpcy5vdmVybGF5R2Z4LnN0cm9rZUNpcmNsZShzZWcubWlkLngsIHNlZy5taWQueSwgMjIgKyBwdWxzZSAqIDQpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVRvb2wgPT09ICdzbm93c2hlZCcgJiYgc2VnLmlzTW91bnRhaW4gJiYgc2VnLmJ1aWx0ICYmICFzZWcuaGFzU25vd3NoZWQpIHtcbiAgICAgICAgLy8gSGlnaGxpZ2h0IGVsaWdpYmxlIFNpZXJyYSBzZWdtZW50cyBmb3Igc25vd3NoZWQgY29uc3RydWN0aW9uXG4gICAgICAgIHRoaXMub3ZlcmxheUdmeC5saW5lU3R5bGUoMi41LCAweDRhZGU4MCwgMC42NSArIHB1bHNlICogMC4zNSk7XG4gICAgICAgIHRoaXMub3ZlcmxheUdmeC5zdHJva2VDaXJjbGUoc2VnLm1pZC54LCBzZWcubWlkLnksIDIyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgQ3JldyBDYW1wIGxhbnRlcm4gYmVhY29ucyBhdCB0aGUgZnJvbnRpZXIgb2YgZWFjaCBsaW5lXG4gICAgZm9yIChjb25zdCBsaW5lIG9mIFsnY3AnLCAndXAnXSBhcyBMaW5lSWRbXSkge1xuICAgICAgY29uc3QgZnJvbnRpZXIgPSB0aGlzLnNlZ21lbnRzLmZpbmQoKHMpID0+IHMubGluZSA9PT0gbGluZSAmJiAhcy5idWlsdCk7XG4gICAgICBpZiAoZnJvbnRpZXIpIHtcbiAgICAgICAgY29uc3QgY3ggPSBmcm9udGllci5zdGFydC54ICsgKGZyb250aWVyLmVuZC54IC0gZnJvbnRpZXIuc3RhcnQueCkgKiBmcm9udGllci5idWlsZFByb2dyZXNzO1xuICAgICAgICBjb25zdCBjeSA9IGZyb250aWVyLnN0YXJ0LnkgKyAoZnJvbnRpZXIuZW5kLnkgLSBmcm9udGllci5zdGFydC55KSAqIGZyb250aWVyLmJ1aWxkUHJvZ3Jlc3M7XG4gICAgICAgIGNvbnN0IGNvbG9yID0gbGluZSA9PT0gJ2NwJyA/IDB4Zjg3MTcxIDogMHg2MGE1ZmE7XG4gICAgICAgIHRoaXMub3ZlcmxheUdmeC5maWxsU3R5bGUoY29sb3IsIDAuODUpO1xuICAgICAgICB0aGlzLm92ZXJsYXlHZnguZmlsbENpcmNsZShjeCwgY3ksIDcgKyBwdWxzZSAqIDIuNSk7XG4gICAgICAgIHRoaXMub3ZlcmxheUdmeC5saW5lU3R5bGUoMiwgMHhmZmZmZmYsIDAuOSk7XG4gICAgICAgIHRoaXMub3ZlcmxheUdmeC5zdHJva2VDaXJjbGUoY3gsIGN5LCA3ICsgcHVsc2UgKiAyLjUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEJsaXp6YXJkIHNub3dmYWxsIG92ZXJsYXkgb3ZlciBTaWVycmEgTmV2YWRhXG4gICAgaWYgKHRoaXMuYmxpenphcmRUaW1lciA+IDApIHtcbiAgICAgIGNvbnN0IGFscGhhID0gTWF0aC5taW4oMSwgdGhpcy5ibGl6emFyZFRpbWVyIC8gMS41KTtcbiAgICAgIHRoaXMub3ZlcmxheUdmeC5maWxsU3R5bGUoMHhlMGYyZmUsIDAuMTYgKiBhbHBoYSk7XG4gICAgICB0aGlzLm92ZXJsYXlHZnguZmlsbFJlY3QoMTQwLCAxNzUsIDM5MCwgMzU1KTtcbiAgICAgIHRoaXMub3ZlcmxheUdmeC5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOCAqIGFscGhhKTtcbiAgICAgIGZvciAoY29uc3QgZiBvZiB0aGlzLnNub3dGbGFrZXMpIHtcbiAgICAgICAgdGhpcy5vdmVybGF5R2Z4LmZpbGxDaXJjbGUoZi54LCBmLnksIGYucik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFN0YXRlU25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IHVuaWZpZWRab25lcyA9IHRoaXMuZGlhbHMuZmlsdGVyKChkKSA9PiBkLmxvY2tlZCkubGVuZ3RoO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuTW9kZSxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbCh0aGlzLm1vcmFsZSAvIDI1KSksXG4gICAgICBtb3JhbGU6IE1hdGgucm91bmQodGhpcy5tb3JhbGUpLFxuICAgICAgZWxhcHNlZFNlYzogTWF0aC5yb3VuZCh0aGlzLmVsYXBzZWRTZWMgKiAxMCkgLyAxMCxcbiAgICAgIGNwQnVpbHQ6IHRoaXMuZ2V0QnVpbHRDb3VudCgnY3AnKSxcbiAgICAgIHVwQnVpbHQ6IHRoaXMuZ2V0QnVpbHRDb3VudCgndXAnKSxcbiAgICAgIHRvdGFsU2VnbWVudHNQZXJMaW5lOiAxMCxcbiAgICAgIGNwU3VwcGx5OiBNYXRoLnJvdW5kKHRoaXMuY3BTdXBwbHkpLFxuICAgICAgdXBTdXBwbHk6IE1hdGgucm91bmQodGhpcy51cFN1cHBseSksXG4gICAgICBkeW5hbWl0ZTogdGhpcy5keW5hbWl0ZSxcbiAgICAgIHRpbWJlcjogdGhpcy50aW1iZXIsXG4gICAgICBhY3RpdmVUb29sOiB0aGlzLmFjdGl2ZVRvb2wsXG4gICAgICBjcFN3aXRjaE9wZW46IHRoaXMuY3BTd2l0Y2hPcGVuLFxuICAgICAgdXBTd2l0Y2hPcGVuOiB0aGlzLnVwU3dpdGNoT3BlbixcbiAgICAgIHVuaWZpZWRab25lcyxcbiAgICAgIGFsbFpvbmVzVW5pZmllZDogdW5pZmllZFpvbmVzID09PSA0LFxuICAgICAgZGlhbHNPcGVuOiB0aGlzLmRpYWxzT3BlbixcbiAgICAgIGJsaXp6YXJkQWN0aXZlOiB0aGlzLmJsaXp6YXJkVGltZXIgPiAwLFxuICAgICAgYWN0aXZlVHJhaW5zOiB0aGlzLnRyYWlucy5sZW5ndGgsXG4gICAgICBhY3RpdmVCb251czogdGhpcy5hY3RpdmVCb251cyA/IHRoaXMuYWN0aXZlQm9udXMudGl0bGUgOiBudWxsLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5wb2ludGVyV29ybGQueCksXG4gICAgICAgIHk6IE1hdGgucm91bmQodGhpcy5wb2ludGVyV29ybGQueSksXG4gICAgICAgIHRvb2w6IHRoaXMuYWN0aXZlVG9vbCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFVJU3luYygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaG9va3MpIHJldHVybjtcbiAgICB0aGlzLmhvb2tzLm9uU3luY1VJKHRoaXMuZ2V0U3RhdGVTbmFwc2hvdCgpLCB0aGlzLmRpYWxzLCB7XG4gICAgICBjcDogdGhpcy5jcENvb2xkb3duLFxuICAgICAgdXA6IHRoaXMudXBDb29sZG93bixcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFRpbWVab25lRGlhbCwgVmVjMiB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSAxMjgwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDcyMDtcblxuZXhwb3J0IGNvbnN0IFBST01PTlRPUllfUE9TOiBWZWMyID0geyB4OiA2NDAsIHk6IDM1NiB9O1xuXG4vLyBDZW50cmFsIFBhY2lmaWMgcm91dGU6IFNhY3JhbWVudG8gKFdlc3QpIC0+IFNpZXJyYSBOZXZhZGEgLT4gUHJvbW9udG9yeSBTdW1taXRcbmV4cG9ydCBjb25zdCBDUF9XQVlQT0lOVFM6IFZlYzJbXSA9IFtcbiAgeyB4OiAxMTIsIHk6IDM5MiB9LCAvLyAwOiBTYWNyYW1lbnRvIERlcG90XG4gIHsgeDogMTcwLCB5OiAzNzggfSwgLy8gMTogQXVidXJuXG4gIHsgeDogMjI4LCB5OiAzNTQgfSwgLy8gMjogQ29sZmF4XG4gIHsgeDogMjg2LCB5OiAzMzIgfSwgLy8gMzogQmx1ZSBDYW55b24gKFNpZXJyYSlcbiAgeyB4OiAzNDQsIHk6IDMxOCB9LCAvLyA0OiBEb25uZXIgUGFzcyAoU2llcnJhKVxuICB7IHg6IDQwMCwgeTogMzM2IH0sIC8vIDU6IFRydWNrZWUgKFNpZXJyYSlcbiAgeyB4OiA0NTQsIHk6IDM2NCB9LCAvLyA2OiBSZW5vXG4gIHsgeDogNTA2LCB5OiAzNzQgfSwgLy8gNzogV2lubmVtdWNjYVxuICB7IHg6IDU1NiwgeTogMzY4IH0sIC8vIDg6IEVsa29cbiAgeyB4OiA2MDAsIHk6IDM2MCB9LCAvLyA5OiBLZWx0b25cbiAgeyB4OiA2NDAsIHk6IDM1NiB9LCAvLyAxMDogUHJvbW9udG9yeSBTdW1taXRcbl07XG5cbi8vIFVuaW9uIFBhY2lmaWMgcm91dGU6IE9tYWhhIChFYXN0KSAtPiBHcmVhdCBQbGFpbnMgLT4gUHJvbW9udG9yeSBTdW1taXRcbmV4cG9ydCBjb25zdCBVUF9XQVlQT0lOVFM6IFZlYzJbXSA9IFtcbiAgeyB4OiAxMTY4LCB5OiAzOTYgfSwgLy8gMDogT21haGEgRGVwb3RcbiAgeyB4OiAxMTEyLCB5OiAzODIgfSwgLy8gMTogRnJlbW9udFxuICB7IHg6IDEwNTQsIHk6IDM3MCB9LCAvLyAyOiBLZWFybmV5XG4gIHsgeDogOTk2LCB5OiAzNjIgfSwgIC8vIDM6IE5vcnRoIFBsYXR0ZVxuICB7IHg6IDkzOCwgeTogMzU0IH0sICAvLyA0OiBKdWxlc2J1cmdcbiAgeyB4OiA4ODIsIHk6IDM0NiB9LCAgLy8gNTogQ2hleWVubmVcbiAgeyB4OiA4MjYsIHk6IDM1NiB9LCAgLy8gNjogTGFyYW1pZVxuICB7IHg6IDc3NCwgeTogMzY2IH0sICAvLyA3OiBSYXdsaW5zXG4gIHsgeDogNzI0LCB5OiAzNjQgfSwgIC8vIDg6IEdyZWVuIFJpdmVyXG4gIHsgeDogNjgwLCB5OiAzNjAgfSwgIC8vIDk6IE9nZGVuXG4gIHsgeDogNjQwLCB5OiAzNTYgfSwgIC8vIDEwOiBQcm9tb250b3J5IFN1bW1pdFxuXTtcblxuZXhwb3J0IGNvbnN0IENQX1NUQVRJT05TOiBSZWNvcmQ8bnVtYmVyLCBzdHJpbmc+ID0ge1xuICAxOiAnQXVidXJuJyxcbiAgMzogJ0Rvbm5lciBQYXNzJyxcbiAgNTogJ1RydWNrZWUnLFxuICA3OiAnV2lubmVtdWNjYScsXG59O1xuXG5leHBvcnQgY29uc3QgVVBfU1RBVElPTlM6IFJlY29yZDxudW1iZXIsIHN0cmluZz4gPSB7XG4gIDI6ICdLZWFybmV5JyxcbiAgNDogJ0NoZXllbm5lJyxcbiAgNjogJ0xhcmFtaWUnLFxuICA4OiAnT2dkZW4nLFxufTtcblxuLy8gU2VnbWVudHMgb24gQ2VudHJhbCBQYWNpZmljIHRoYXQgc2l0IGluIFNpZXJyYSBOZXZhZGEgYXZhbGFuY2hlL2dyYW5pdGUgdGVycml0b3J5XG5leHBvcnQgY29uc3QgQ1BfTU9VTlRBSU5fU0VHTUVOVFMgPSBuZXcgU2V0PG51bWJlcj4oWzEsIDIsIDMsIDQsIDVdKTtcbmV4cG9ydCBjb25zdCBDUF9JTklUSUFMX0dSQU5JVEUgPSBuZXcgU2V0PG51bWJlcj4oWzIsIDQsIDVdKTtcblxuLy8gTWlkLWxpbmUgc2lkaW5nIHN3aXRjaCBzZWdtZW50IGluZGV4XG5leHBvcnQgY29uc3QgQ1BfU1dJVENIX1NFR01FTlQgPSAzO1xuZXhwb3J0IGNvbnN0IFVQX1NXSVRDSF9TRUdNRU5UID0gNDtcblxuZXhwb3J0IGNvbnN0IEJPTlVTX0VWRU5UX1RFTVBMQVRFUyA9IFtcbiAgeyB0aXRsZTogJ1Bpb25lZXIgSGFydmVzdCBGYWlyIScsIGJvbnVzTW9yYWxlOiAxMCwgYm9udXNTY29yZTogMTUwIH0sXG4gIHsgdGl0bGU6ICdJbW1pZ3JhbnQgSGVyaXRhZ2UgRGF5IScsIGJvbnVzTW9yYWxlOiAxMiwgYm9udXNTY29yZTogMTc1IH0sXG4gIHsgdGl0bGU6ICdQcmVzaWRlbnRpYWwgSW5zcGVjdGlvbiBUcmFpbiEnLCBib251c01vcmFsZTogMTUsIGJvbnVzU2NvcmU6IDIyMCB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxEaWFscygpOiBUaW1lWm9uZURpYWxbXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6ICdwYWNpZmljJyxcbiAgICAgIGxhYmVsOiAnUGFjaWZpYyAoUFQpJyxcbiAgICAgIGNpdHk6ICdTYWNyYW1lbnRvJyxcbiAgICAgIGN1cnJlbnRNaW51dGVzOiA4ICogNjAgKyA0MywgLy8gODo0MyBjaGFvdGljIGxvY2FsIHN1bi10aW1lXG4gICAgICB0YXJnZXRNaW51dGVzOiA5ICogNjAsICAgICAgIC8vIDk6MDBcbiAgICAgIGxvY2tlZDogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ21vdW50YWluJyxcbiAgICAgIGxhYmVsOiAnTW91bnRhaW4gKE1UKScsXG4gICAgICBjaXR5OiAnUHJvbW9udG9yeScsXG4gICAgICBjdXJyZW50TWludXRlczogOSAqIDYwICsgNTIsIC8vIDk6NTJcbiAgICAgIHRhcmdldE1pbnV0ZXM6IDEwICogNjAsICAgICAgLy8gMTA6MDBcbiAgICAgIGxvY2tlZDogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2NlbnRyYWwnLFxuICAgICAgbGFiZWw6ICdDZW50cmFsIChDVCknLFxuICAgICAgY2l0eTogJ09tYWhhJyxcbiAgICAgIGN1cnJlbnRNaW51dGVzOiAxMSAqIDYwICsgMTksIC8vIDExOjE5XG4gICAgICB0YXJnZXRNaW51dGVzOiAxMSAqIDYwLCAgICAgICAvLyAxMTowMFxuICAgICAgbG9ja2VkOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnZWFzdGVybicsXG4gICAgICBsYWJlbDogJ0Vhc3Rlcm4gKEVUKScsXG4gICAgICBjaXR5OiAnTmV3IFlvcmsnLFxuICAgICAgY3VycmVudE1pbnV0ZXM6IDEyICogNjAgKyAxNCwgLy8gMTI6MTRcbiAgICAgIHRhcmdldE1pbnV0ZXM6IDEyICogNjAsICAgICAgIC8vIDEyOjAwXG4gICAgICBsb2NrZWQ6IGZhbHNlLFxuICAgIH0sXG4gIF07XG59XG5cbmV4cG9ydCBjb25zdCBHQU1FX0JBTEFOQ0UgPSB7XG4gIGluaXRpYWxNb3JhbGU6IDEwMCxcbiAgaW5pdGlhbFN1cHBseTogNjgsXG4gIGluaXRpYWxEeW5hbWl0ZTogNSxcbiAgaW5pdGlhbFRpbWJlcjogNixcbiAgc25vd3NoZWRUaW1iZXJDb3N0OiAyLFxuICBkeW5hbWl0ZUNvc3Q6IDEsXG4gIHN1cHBseVRyYWluQ29vbGRvd25TZWM6IDUuNSxcbiAgY3Jld0J1aWxkUmF0ZVBlclNlYzogMC4xNCwgICAgICAvLyB+N3MgcGVyIHNlZ21lbnQgd2hlbiBzdXBwbGllZFxuICBjcmV3U3VwcGx5RHJhaW5QZXJTZWM6IDQuMixcbiAgdHJhaW5TcGVlZFNlZ1BlclNlYzogMS41NSxcbiAgdW5pZmllZFNwZWVkTXVsdGlwbGllcjogMS4yNSxcbiAgYmxhc3RpbmdEdXJhdGlvblNlYzogMS4xLFxuICBzaG92ZWxpbmdEdXJhdGlvblNlYzogMC43LFxuICBhdmFsYW5jaGVJbnRlcnZhbFNlYzogMTYuNSxcbiAgZ2F1Z2VJc3N1ZUludGVydmFsU2VjOiAyMC4wLFxuICBib251c0V2ZW50SW50ZXJ2YWxTZWM6IDI0LjAsXG4gIHRpbWV0YWJsZVdhcm5pbmdJbnRlcnZhbFNlYzogMjIuMCxcbn07XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNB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QUFFckIsTUFBTSxpQkFBdUIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBRzlDLE1BQU0sZUFBdUI7QUFBQSxJQUNsQyxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQTtBQUFBLElBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBO0FBQUEsSUFDakIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUE7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQTtBQUFBLElBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBO0FBQUEsSUFDakIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUE7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQTtBQUFBLElBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBO0FBQUEsSUFDakIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUE7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQTtBQUFBLElBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBO0FBQUEsRUFDbkI7QUFHTyxNQUFNLGVBQXVCO0FBQUEsSUFDbEMsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUE7QUFBQSxJQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQTtBQUFBLElBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBO0FBQUEsSUFDbEIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUE7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQTtBQUFBLElBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBO0FBQUEsSUFDakIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUE7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQTtBQUFBLElBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFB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
