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

  // ../tmp/pf-build-phaser-shim-PUmzd1/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-PUmzd1/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/ExpeditionAudio.ts
  var ExpeditionAudio = class {
    audio;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.55,
        muteStorageKey: "charting_the_divide_mute",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      try {
        const result = await this.audio.load({
          wilderness: "assets/audio/wilderness_bgm.mp3"
        });
        this.bgmLoaded = result.loaded.includes("wilderness");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("wilderness", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    toggleMute() {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    getCtx() {
      if (this.audio.isMuted()) return null;
      this.audio.unlock();
      if (!this.audio.context || !this.audio.sfxGain) return null;
      return { ctx: this.audio.context, out: this.audio.sfxGain };
    }
    /** Crisp parchment page turn */
    playPageTurn() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.16);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * 0.45;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(3200, now + 0.14);
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.16);
      src.connect(filter).connect(gain).connect(out);
      src.start(now);
    }
    /** Dry quill nib scratching across linen parchment */
    playQuillSketch() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      for (let stroke = 0; stroke < 2; stroke++) {
        const start = now + stroke * 0.085;
        const len = Math.floor(ctx.sampleRate * 0.07);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const env = Math.sin(i / len * Math.PI);
          data[i] = (Math.random() * 2 - 1) * env * 0.38;
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const filter = ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime(2400 + stroke * 400, start);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.24, start);
        gain.gain.exponentialRampToValueAtTime(1e-3, start + 0.07);
        src.connect(filter).connect(gain).connect(out);
        src.start(start);
      }
    }
    /** Gentle wooden canoe paddle dip & splash */
    playPaddleSplash() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.24);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 1.5) * 0.5;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.exponentialRampToValueAtTime(280, now + 0.22);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.24);
      src.connect(filter).connect(gain).connect(out);
      src.start(now);
    }
    /** Warm campfire crackle & hearth chord */
    playCampfire() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      for (let i = 0; i < 5; i++) {
        const t = now + i * 0.065 + Math.random() * 0.03;
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(750 + Math.random() * 900, t);
        osc.frequency.exponentialRampToValueAtTime(180, t + 0.03);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.035);
        osc.connect(gain).connect(out);
        osc.start(t);
        osc.stop(t + 0.04);
      }
      [293.66, 440].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(1e-3, now + idx * 0.05);
        gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.05 + 0.06);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.55);
        osc.connect(gain).connect(out);
        osc.start(now + idx * 0.05);
        osc.stop(now + 0.58);
      });
    }
    /** Warm discovery or peaceful trade chime */
    playDiscoveryChime() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const t = now + i * 0.075;
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(1e-3, t);
        gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.36);
        osc.connect(gain).connect(out);
        osc.start(t);
        osc.stop(t + 0.38);
      });
    }
    /** Brass compass / sextant click */
    playCompassClick() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.04);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.045);
      osc.connect(gain).connect(out);
      osc.start(now);
      osc.stop(now + 0.05);
    }
    /** Caution / setback tone */
    playSetback() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      [246.94, 196].forEach((freq, i) => {
        const t = now + i * 0.11;
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, t);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 600;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.24);
        osc.connect(filter).connect(gain).connect(out);
        osc.start(t);
        osc.stop(t + 0.26);
      });
    }
    /** Pacific victory fanfare */
    playVictoryFanfare() {
      const g = this.getCtx();
      if (!g) return;
      const { ctx, out } = g;
      const now = ctx.currentTime;
      const notes = [392, 493.88, 587.33, 783.99];
      notes.forEach((freq, i) => {
        const t = now + i * 0.11;
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(1e-3, t);
        gain.gain.linearRampToValueAtTime(0.2, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.65);
        osc.connect(gain).connect(out);
        osc.start(t);
        osc.stop(t + 0.68);
      });
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/data/expeditionData.ts
  var SNOW_DEADLINE_DAY = 135;
  function formatExpeditionDate(day) {
    const startMs = Date.UTC(1804, 4, 14);
    const current = new Date(startMs + (day - 1) * 864e5);
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ];
    const monthIdx = current.getUTCMonth();
    const label = `${months[monthIdx]} ${current.getUTCDate()}, ${current.getUTCFullYear()}`;
    let season = "Spring";
    if (monthIdx >= 5 && monthIdx <= 7) season = "Summer";
    else if (monthIdx >= 8 && monthIdx <= 10) season = "Autumn";
    else if (monthIdx === 11 || monthIdx <= 1) season = "Winter";
    return { label, season };
  }
  var INITIAL_BOTANICALS = [
    {
      id: "coneflower",
      commonName: "Prairie Coneflower & Wild Sage",
      latinName: "Ratibida columnifera",
      location: "Lower Missouri River Valley",
      spritePath: "assets/sprites/flora_coneflower.png",
      notes: "Golden drooping petals around a dark conical disk; prized by Plains healers for soothing infusions.",
      collected: false
    },
    {
      id: "bitterroot",
      commonName: "Western Bitterroot",
      latinName: "Lewisia rediviva",
      location: "Bitterroot Mountain Meadows",
      spritePath: "assets/sprites/botanical_plate.png",
      notes: "Rose-pink blossom springing from rocky alpine soil; its starchy root sustains mountain travelers.",
      collected: false
    }
  ];
  var INITIAL_WILDLIFE = [
    {
      id: "prairie_dog",
      commonName: "Black-Tailed Prairie Dog",
      latinName: "Cynomys ludovicianus",
      location: "Muddy Riverbanks of the Plains",
      spritePath: "assets/sprites/prairie_dog.png",
      notes: "Elusive burrowing rodent that barks sharp alarms before diving down earthen tunnels along the bank.",
      sketched: false
    },
    {
      id: "bighorn_sheep",
      commonName: "Rocky Mountain Bighorn",
      latinName: "Ovis canadensis",
      location: "Bitterroot Crest & Divide Cliffs",
      spritePath: "assets/sprites/bighorn_sheep.png",
      notes: "Sure-footed alpine ram with heavy spiraled horns, navigating icy talus slopes above the timberline.",
      sketched: false
    }
  ];
  var EXPEDITION_STAGES = [
    {
      id: "st_louis",
      index: 0,
      name: "St. Louis River Camp",
      subtitle: "Lower Missouri Outfitting",
      x: 1730,
      y: 855,
      travelDays: 0,
      transport: "canoe",
      eventType: "departure",
      floraId: "coneflower",
      journalEntry: "May 1804 \u2014 Dugout canoes loaded with iron tools, trade beads, sextant, and leather field journals. We push northwest up the Missouri watershed."
    },
    {
      id: "platte_fork",
      index: 1,
      name: "Platte Confluence",
      subtitle: "Hydrological Fork & Muddy Banks",
      x: 1745,
      y: 625,
      travelDays: 14,
      transport: "canoe",
      eventType: "fork",
      wildlifeId: "prairie_dog",
      journalEntry: "At the broad confluence where sandbars choke the western tributary, careful soundings reveal the true navigable Missouri channel.",
      forkBranches: [
        {
          id: "platte_west",
          name: "West Braided Channel",
          isMainstem: false,
          clues: {
            current: "Rapid surface eddies, only knee-deep across shifting shoals",
            sediment: "Coarse pale river sand rolling along the bed",
            temperature: "Warm, sun-heated shallows (68\xB0F)",
            angle: "Enters sharply from due west at nearly 90\xB0",
            ecology: "Sparse sandbar willows, few beaver lodges"
          },
          guideHint: "Sandbars this shallow will ground loaded keelboats within a league.",
          wrongPenaltyDays: 7,
          wrongPenaltyRations: 6,
          outcomeText: "Our keels scrape endlessly across shifting sandbars! We lose 7 days and 6 rations poling back to the main confluence."
        },
        {
          id: "missouri_north",
          name: "Northwest Deep Channel",
          isMainstem: true,
          clues: {
            current: "Steady, deep central current carrying drifted timber",
            sediment: "Fine dark alluvial silt suspended evenly in the flow",
            temperature: "Cooler deep-channel water (59\xB0F)",
            angle: "Continues the broad valley trend northwestward",
            ecology: "Dense cottonwood stands and active beaver cuttings"
          },
          guideHint: "A deep timber-carrying channel with cottonwoods marks the true Missouri mainstem.",
          wrongPenaltyDays: 0,
          wrongPenaltyRations: 0,
          outcomeText: "Soundings hold deep and steady! You ink the true Missouri bend cleanly into your watershed ledger."
        }
      ]
    },
    {
      id: "plains_villages",
      index: 2,
      name: "Knife River Earthlodges",
      subtitle: "Plains Diplomacy & Interpreter",
      x: 1665,
      y: 360,
      travelDays: 18,
      transport: "canoe",
      eventType: "diplomacy",
      journalEntry: "Plains nations welcome our party beside the Knife River. Taya, a skilled Shoshone interpreter, joins our expedition to guide us toward her mountain homeland.",
      campfireStory: "Around the cottonwood embers, Plains elders draw the great westward bends of the river in charcoal on tanned hide, warning that early snow seals the Bitterroot crest.",
      tradeOffers: [
        {
          id: "plains_guide",
          title: "Plains River Pilot",
          description: "Hire a local pilot to read snags & sandbars (-3 days on next legs, sharpens clues).",
          costType: "beads",
          costAmount: 2,
          rewardType: "guide",
          rewardAmount: 1
        },
        {
          id: "plains_rations",
          title: "Dried Corn & Pemmican",
          description: "Exchange iron awls for 14 days of durable trail rations.",
          costType: "iron",
          costAmount: 1,
          rewardType: "rations",
          rewardAmount: 14
        }
      ]
    },
    {
      id: "marias_fork",
      index: 3,
      name: "Marias River Fork",
      subtitle: "Spring Flood & Watershed Riddle",
      x: 1455,
      y: 295,
      travelDays: 16,
      transport: "canoe",
      eventType: "flood",
      journalEntry: "A sudden spring snowmelt flood surges across the riverbank before we must solve the great northern fork riddle.",
      forkBranches: [
        {
          id: "marias_north",
          name: "North Silty Fork",
          isMainstem: false,
          clues: {
            current: "Sluggish, meandering bends cutting through clay banks",
            sediment: "Thick, milky prairie mud matching the lower river",
            temperature: "Milder prairie runoff (56\xB0F)",
            angle: "Turns northward away from the distant snowy peaks",
            ecology: "Muddy flats with sparse scrub brush"
          },
          guideHint: 'Taya notes: "Prairie mud deceives the eye \u2014 mountain rivers run clear over stone."',
          wrongPenaltyDays: 9,
          wrongPenaltyRations: 7,
          outcomeText: "Days later the northern branch dwindles into dry prairie coulees! Backtracking costs 9 precious days and 7 rations."
        },
        {
          id: "missouri_south",
          name: "South Cobble-Bed Fork",
          isMainstem: true,
          clues: {
            current: "Swift, forceful rapids tumbling over rounded river cobbles",
            sediment: "Remarkably clear, translucent glacial snowmelt",
            temperature: "Icy mountain chill (44\xB0F)",
            angle: "Points straight southwest toward the Rocky Mountain spine",
            ecology: "Fragrant pine driftwood washed down from alpine canyons"
          },
          guideHint: 'Taya confirms: "Cold clear water over smooth stones flows straight from the Great Falls."',
          wrongPenaltyDays: 0,
          wrongPenaltyRations: 0,
          outcomeText: "Brilliant hydrological deduction! The clear snowmelt leads straight toward the thunder of Great Falls."
        }
      ]
    },
    {
      id: "great_falls",
      index: 4,
      name: "Great Falls Portage",
      subtitle: "Insect Swarms & Celestial Bearing",
      x: 1245,
      y: 380,
      travelDays: 14,
      transport: "canoe",
      eventType: "insects",
      celestialTargetDeg: 47,
      celestialStarName: "Polaris (North Star)",
      journalEntry: "Five thundering cataracts force an overland portage through buzzing clouds of biting river gnats. A clear night lets us fix our latitude by sextant."
    },
    {
      id: "three_forks",
      index: 5,
      name: "Three Forks of the Missouri",
      subtitle: "Headwaters Watershed Split",
      x: 1085,
      y: 505,
      travelDays: 14,
      transport: "canoe",
      eventType: "fork",
      journalEntry: "Three gleaming mountain rivers converge in a wide valley. Choosing the westernmost headwater determines whether we reach Shoshone Pass before autumn.",
      forkBranches: [
        {
          id: "eastern_fork",
          name: "Southeast Canyon Branch",
          isMainstem: false,
          clues: {
            current: "Narrow cascade tumbling out of steep eastern granite gorges",
            sediment: "Fine mica flakes from eastern cliffs",
            temperature: "Cold (45\xB0F)",
            angle: "Curves sharply southeast away from the Continental Divide",
            ecology: "Steep sheer cliffs with no pack-horse trail"
          },
          guideHint: 'Taya shakes her head: "That gorge climbs back toward the plains, not the Divide."',
          wrongPenaltyDays: 8,
          wrongPenaltyRations: 6,
          outcomeText: "Box canyons block our canoes! Retracing our course to Three Forks costs 8 days and 6 rations."
        },
        {
          id: "jefferson_west",
          name: "West Valley Headwater",
          isMainstem: true,
          clues: {
            current: "Broadest volume of the three, winding through willow bottoms",
            sediment: "Clean mountain gravel with beaver-dammed side sloughs",
            temperature: "Crisp snowmelt (46\xB0F)",
            angle: "Leads directly west toward the saddle of the Continental Divide",
            ecology: "Fresh moccasin prints and horse tracks along the willow bank"
          },
          guideHint: 'Taya smiles: "I recognize these willow flats \u2014 my people camp just beyond the western ridge!"',
          wrongPenaltyDays: 0,
          wrongPenaltyRations: 0,
          outcomeText: "We follow the true western headwater right into the foothills of Shoshone Pass!"
        }
      ]
    },
    {
      id: "shoshone_pass",
      index: 6,
      name: "Shoshone Pass",
      subtitle: "Diplomacy & Winter Horse Trade",
      x: 915,
      y: 430,
      travelDays: 12,
      transport: "horse",
      eventType: "diplomacy",
      journalEntry: "Taya translates peacefully with the Shoshone band at the foot of the Divide. Without sturdy winter horses, crossing the Bitterroot Mountains will be perilous.",
      campfireStory: "Sharing a warm ceremonial meal by the pine-log fire builds deep trust. Shoshone elders share the hidden ridge trail over the snowy Bitterroot crest.",
      tradeOffers: [
        {
          id: "shoshone_horses",
          title: "Winter Pack Horses (4)",
          description: "Essential for crossing the Bitterroot Mountains quickly before snow seals the pass.",
          costType: "iron",
          costAmount: 2,
          rewardType: "horses",
          rewardAmount: 4
        },
        {
          id: "shoshone_guide",
          title: "Bitterroot Ridge Guide",
          description: "Trade glass beads for an experienced Plateau mountain guide (-4 days over the Divide).",
          costType: "beads",
          costAmount: 2,
          rewardType: "guide",
          rewardAmount: 1
        },
        {
          id: "shoshone_rations",
          title: "Dried Salmon & Camas",
          description: "Trade beads for 12 days of high-energy mountain rations.",
          costType: "beads",
          costAmount: 1,
          rewardType: "rations",
          rewardAmount: 12
        }
      ]
    },
    {
      id: "bitterroot_crest",
      index: 7,
      name: "Bitterroot Crest",
      subtitle: "Continental Divide & Alpine Flora",
      x: 750,
      y: 470,
      travelDays: 15,
      transport: "horse",
      eventType: "mountain_pass",
      floraId: "bitterroot",
      wildlifeId: "bighorn_sheep",
      journalEntry: "High on the Continental Divide, streams finally flow westward! Crisp mountain air carries the first chill of approaching winter."
    },
    {
      id: "columbia_gorge",
      index: 8,
      name: "Columbia Gorge",
      subtitle: "Westward Rapids & Celestial Fix",
      x: 510,
      y: 510,
      travelDays: 14,
      transport: "canoe",
      eventType: "celestial",
      celestialTargetDeg: 46,
      celestialStarName: "Solar Noon Meridian",
      journalEntry: "Plateau canoe-builders help us carve fresh cedar dugouts. Shooting the emerald rapids of the Columbia, salt-scented sea mist greets us on the wind."
    },
    {
      id: "pacific_coast",
      index: 9,
      name: "Pacific Coast",
      subtitle: "Ocean in View!",
      x: 265,
      y: 475,
      travelDays: 10,
      transport: "canoe",
      eventType: "pacific",
      journalEntry: "The rolling slate-blue Pacific stretches to the horizon! Our leather field journal holds the first continuous watershed map from St. Louis to the sea."
    }
  ];

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    callbacks;
    mapBg;
    routeGraphics;
    rippleGraphics;
    partySprite;
    compassSprite;
    waypointMarkers = [];
    floodOverlay;
    interactiveGroup;
    snowParticles = [];
    snowGraphics;
    currentState = null;
    pulseTime = 0;
    activeMinigameType = null;
    minigameSpawnTimer = 0;
    resizeHandler;
    // Map logical bounds match watershed_map.png (2048x1024)
    MAP_W = 2048;
    MAP_H = 1024;
    constructor() {
      super({ key: "MapScene" });
    }
    init(data) {
      if (data?.callbacks) {
        this.callbacks = data.callbacks;
      }
      this.waypointMarkers = [];
      this.snowParticles = [];
      this.pulseTime = 0;
      this.activeMinigameType = null;
      this.minigameSpawnTimer = 0;
    }
    preload() {
      this.load.image("watershed_map", "assets/backgrounds/watershed_map.png");
      this.load.image("canoe_party", "assets/sprites/canoe_party.png");
      this.load.image("horse_party", "assets/sprites/horse_party.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
      this.load.image("prairie_dog", "assets/sprites/prairie_dog.png");
      this.load.image("supply_crate", "assets/sprites/supply_crate.png");
      this.load.image("campfire", "assets/sprites/campfire.png");
    }
    create() {
      this.mapBg = this.add.image(this.MAP_W / 2, this.MAP_H / 2, "watershed_map");
      this.mapBg.setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(2);
      this.rippleGraphics = this.add.graphics().setDepth(3);
      this.floodOverlay = this.add.rectangle(this.MAP_W / 2, this.MAP_H / 2, this.MAP_W, this.MAP_H, 3891312, 0).setDepth(4);
      this.createWaypoints();
      const startStage = EXPEDITION_STAGES[0];
      this.partySprite = this.add.image(startStage.x, startStage.y, "canoe_party").setDepth(8).setScale(0.36);
      this.interactiveGroup = this.add.container(0, 0).setDepth(12);
      this.compassSprite = this.add.image(88, this.scale.height - 88, "compass_rose").setScrollFactor(0).setDepth(18).setScale(0.38).setAlpha(0.85);
      this.snowGraphics = this.add.graphics().setScrollFactor(0).setDepth(16);
      for (let i = 0; i < 45; i++) {
        this.snowParticles.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          vx: -18 - Math.random() * 24,
          vy: 28 + Math.random() * 38,
          r: 1.5 + Math.random() * 2.5
        });
      }
      this.cameras.main.setBounds(0, 0, this.MAP_W, this.MAP_H);
      this.layoutCamera(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.drawRoutes();
      this.callbacks?.onReady();
    }
    createWaypoints() {
      EXPEDITION_STAGES.forEach((stage) => {
        const container = this.add.container(stage.x, stage.y).setDepth(5);
        const ring = this.add.circle(0, 0, 22, 16248021, 0.9);
        ring.setStrokeStyle(3, 6044964, 0.9);
        const dot = this.add.circle(0, 0, 9, 9127187, 1);
        const shortLabel = stage.id === "three_forks" ? "Three Forks" : stage.id === "st_louis" ? "St. Louis" : stage.name;
        const labelOffsetY = stage.index % 2 === 0 ? 34 : -34;
        const label = this.add.text(0, labelOffsetY, shortLabel, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: "17px",
          fontStyle: "bold",
          color: "#2b1d12",
          backgroundColor: "rgba(247, 236, 213, 0.9)",
          padding: { x: 7, y: 2 }
        }).setOrigin(0.5);
        container.add([ring, dot, label]);
        ring.setInteractive({ useHandCursor: true });
        ring.on("pointerdown", () => {
          this.callbacks?.onSelectStage(stage.index);
        });
        this.waypointMarkers.push({ container, ring, dot, label, index: stage.index });
      });
    }
    layoutCamera(width, height) {
      if (!this.cameras?.main) return;
      const coverZoom = Math.max(width / this.MAP_W, height / this.MAP_H);
      const targetZoom = Math.max(coverZoom * 1.12, width < 900 ? 0.62 : 0.84);
      this.cameras.main.setZoom(targetZoom);
      if (this.compassSprite) {
        const compact = height < 460 || width < 880;
        this.compassSprite.setScale(compact ? 0.22 : 0.34);
        this.compassSprite.setPosition(compact ? 48 : 80, height - (compact ? 48 : 80));
      }
      if (this.currentState && this.currentState.screen === "playing") {
        const stage = EXPEDITION_STAGES[this.currentState.stageIndex] ?? EXPEDITION_STAGES[0];
        this.cameras.main.centerOn(stage.x + 120, stage.y + 80);
      } else {
        this.cameras.main.centerOn(1220, 510);
      }
    }
    syncState(state) {
      const prevStageIdx = this.currentState?.stageIndex ?? 0;
      this.currentState = state;
      const stage = EXPEDITION_STAGES[state.stageIndex] ?? EXPEDITION_STAGES[0];
      const desiredKey = state.transport === "horse" ? "horse_party" : "canoe_party";
      if (this.partySprite && this.partySprite.texture.key !== desiredKey) {
        this.partySprite.setTexture(desiredKey);
        this.partySprite.setScale(desiredKey === "horse_party" ? 0.32 : 0.36);
      }
      if (this.partySprite) {
        if (prevStageIdx !== state.stageIndex) {
          this.tweens.add({
            targets: this.partySprite,
            x: stage.x,
            y: stage.y - 12,
            duration: 850,
            ease: "Sine.easeInOut"
          });
        } else if (!state.traveling) {
          this.partySprite.setPosition(stage.x, stage.y - 12);
        }
      }
      if (this.cameras?.main && state.screen === "playing") {
        const focusX = import_phaser.default.Math.Clamp(stage.x + 120, 320, this.MAP_W - 320);
        const focusY = import_phaser.default.Math.Clamp(stage.y + 80, 220, this.MAP_H - 220);
        this.cameras.main.pan(focusX, focusY, 750, "Sine.easeInOut", true);
      }
      this.waypointMarkers.forEach((m) => {
        const isCurrent = m.index === state.stageIndex;
        const isNext = m.index === state.stageIndex + 1 && state.stageCompleted;
        const isCharted = m.index <= state.stageIndex;
        if (isCurrent) {
          m.ring.setFillStyle(16770984, 0.96);
          m.ring.setStrokeStyle(4, 9057046, 1);
          m.dot.setFillStyle(9057046, 1);
        } else if (isNext) {
          m.ring.setFillStyle(14282960, 0.95);
          m.ring.setStrokeStyle(4, 2911039, 1);
          m.dot.setFillStyle(2911039, 1);
        } else if (isCharted) {
          m.ring.setFillStyle(15720642, 0.9);
          m.ring.setStrokeStyle(3, 6044964, 0.9);
          m.dot.setFillStyle(6044964, 1);
        } else {
          m.ring.setFillStyle(16116694, 0.68);
          m.ring.setStrokeStyle(2, 8086346, 0.7);
          m.dot.setFillStyle(10126443, 0.8);
        }
      });
      const mgType = state.activeMinigame?.type ?? null;
      if (mgType !== this.activeMinigameType) {
        this.activeMinigameType = mgType;
        this.clearInteractiveMinigame();
        if (mgType === "flood") {
          this.spawnFloodCrates(stage.x, stage.y);
        } else if (mgType === "insects") {
          this.spawnInsectSwarms(stage.x, stage.y);
        } else if (mgType === "sketch_rodent") {
          this.spawnPrairieDog(stage.x, stage.y);
        }
      }
      this.drawRoutes();
    }
    clearInteractiveMinigame() {
      if (!this.interactiveGroup) return;
      this.interactiveGroup.removeAll(true);
      if (this.floodOverlay) {
        this.tweens.add({ targets: this.floodOverlay, alpha: 0, duration: 300 });
      }
    }
    spawnFloodCrates(cx, cy) {
      this.tweens.add({ targets: this.floodOverlay, alpha: 0.24, duration: 350 });
      const offsets = [
        { dx: -170, dy: -65 },
        { dx: -70, dy: -115 },
        { dx: 75, dy: -90 },
        { dx: -145, dy: 65 },
        { dx: 85, dy: 70 }
      ];
      offsets.forEach((off, idx) => {
        const crate = this.add.image(cx + off.dx, cy + off.dy, "supply_crate").setScale(0.28).setInteractive({ useHandCursor: true });
        this.tweens.add({
          targets: crate,
          y: crate.y + 16,
          angle: idx % 2 === 0 ? 8 : -8,
          duration: 700 + idx * 90,
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut"
        });
        crate.once("pointerdown", () => {
          this.tweens.add({
            targets: crate,
            scale: 0.05,
            alpha: 0,
            duration: 180,
            onComplete: () => crate.destroy()
          });
          this.callbacks?.onMinigameHit("crate");
        });
        this.interactiveGroup.add(crate);
      });
    }
    spawnInsectSwarms(cx, cy) {
      const offsets = [
        { dx: -160, dy: -85 },
        { dx: -40, dy: -120 },
        { dx: 110, dy: -75 },
        { dx: -120, dy: 55 },
        { dx: 90, dy: 65 }
      ];
      offsets.forEach((off, idx) => {
        const swarm = this.add.container(cx + off.dx, cy + off.dy);
        const aura = this.add.circle(0, 0, 36, 2892825, 0.34);
        aura.setStrokeStyle(2, 6048306, 0.7);
        swarm.add(aura);
        for (let b = 0; b < 9; b++) {
          const ang = b / 9 * Math.PI * 2;
          const rad = 10 + b % 3 * 7;
          const bug = this.add.circle(Math.cos(ang) * rad, Math.sin(ang) * rad, 3, 1709069, 0.92);
          swarm.add(bug);
        }
        aura.setInteractive({ useHandCursor: true });
        this.tweens.add({
          targets: swarm,
          x: swarm.x + (idx % 2 === 0 ? 22 : -22),
          y: swarm.y + 14,
          duration: 520 + idx * 80,
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut"
        });
        aura.once("pointerdown", () => {
          this.tweens.add({
            targets: swarm,
            scale: 1.5,
            alpha: 0,
            duration: 200,
            onComplete: () => swarm.destroy()
          });
          this.callbacks?.onMinigameHit("insect");
        });
        this.interactiveGroup.add(swarm);
      });
    }
    spawnPrairieDog(cx, cy) {
      const spots = [
        { dx: -155, dy: -55 },
        { dx: -60, dy: 80 },
        { dx: 95, dy: -75 },
        { dx: -175, dy: 45 }
      ];
      const spot = spots[Math.floor(Math.random() * spots.length)];
      const dog = this.add.image(cx + spot.dx, cy + spot.dy, "prairie_dog").setScale(0.32).setInteractive({ useHandCursor: true });
      const ring = this.add.circle(cx + spot.dx, cy + spot.dy, 48, 16248021, 0.28).setStrokeStyle(3, 9063199, 0.85);
      this.tweens.add({
        targets: dog,
        y: dog.y - 10,
        duration: 420,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      dog.once("pointerdown", () => {
        dog.destroy();
        ring.destroy();
        this.callbacks?.onMinigameHit("rodent");
        if (this.currentState?.activeMinigame?.type === "sketch_rodent") {
          this.time.delayedCall(260, () => {
            if (this.activeMinigameType === "sketch_rodent") {
              this.spawnPrairieDog(cx, cy);
            }
          });
        }
      });
      this.interactiveGroup.add([ring, dog]);
    }
    drawRoutes() {
      if (!this.routeGraphics) return;
      this.routeGraphics.clear();
      const currentIdx = this.currentState?.stageIndex ?? 0;
      for (let i = 0; i < EXPEDITION_STAGES.length - 1; i++) {
        const a = EXPEDITION_STAGES[i];
        const b = EXPEDITION_STAGES[i + 1];
        const charted = i < currentIdx;
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2 + (i % 2 === 0 ? -24 : 24);
        const curve = new import_phaser.default.Curves.QuadraticBezier(
          new import_phaser.default.Math.Vector2(a.x, a.y),
          new import_phaser.default.Math.Vector2(midX, midY),
          new import_phaser.default.Math.Vector2(b.x, b.y)
        );
        if (charted) {
          this.routeGraphics.lineStyle(5, 6106647, 0.88);
          curve.draw(this.routeGraphics, 24);
        } else {
          this.routeGraphics.lineStyle(3, 7296833, 0.48);
          const pts = curve.getPoints(20);
          for (let p = 0; p < pts.length - 1; p += 2) {
            this.routeGraphics.beginPath();
            this.routeGraphics.moveTo(pts[p].x, pts[p].y);
            this.routeGraphics.lineTo(pts[p + 1].x, pts[p + 1].y);
            this.routeGraphics.strokePath();
          }
        }
      }
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      this.pulseTime += dt;
      if (this.currentState?.screen === "title" && this.cameras?.main) {
        const driftX = 1160 + Math.sin(this.pulseTime * 0.22) * 180;
        const driftY = 510 + Math.cos(this.pulseTime * 0.17) * 45;
        this.cameras.main.centerOn(driftX, driftY);
      }
      if (this.partySprite && this.rippleGraphics) {
        const bob = Math.sin(this.pulseTime * 3.1) * 3;
        this.partySprite.setAngle(bob * 0.9);
        this.rippleGraphics.clear();
        const rippleR = 18 + this.pulseTime * 22 % 26;
        const rippleAlpha = Math.max(0, 0.55 - (rippleR - 18) / 48);
        this.rippleGraphics.lineStyle(2, 4549501, rippleAlpha);
        this.rippleGraphics.strokeCircle(this.partySprite.x, this.partySprite.y + 8, rippleR);
      }
      if (this.currentState?.screen === "playing" && this.currentState.stageCompleted) {
        const nextMarker = this.waypointMarkers[this.currentState.stageIndex + 1];
        if (nextMarker) {
          const s = 1 + Math.sin(this.pulseTime * 4.5) * 0.1;
          nextMarker.ring.setScale(s);
        }
      }
      if (this.compassSprite) {
        this.compassSprite.setAngle(Math.sin(this.pulseTime * 0.5) * 4);
      }
      if (this.snowGraphics) {
        this.snowGraphics.clear();
        const day = this.currentState?.day ?? 1;
        const snowIntensity = import_phaser.default.Math.Clamp((day - 95) / (SNOW_DEADLINE_DAY - 95), 0, 1);
        if (snowIntensity > 0.05) {
          const w = this.scale.width;
          const h = this.scale.height;
          const count = Math.floor(this.snowParticles.length * snowIntensity);
          this.snowGraphics.fillStyle(16777215, 0.45 + snowIntensity * 0.4);
          for (let i = 0; i < count; i++) {
            const p = this.snowParticles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (p.x < 0) p.x += w;
            if (p.y > h) {
              p.y -= h;
              p.x = Math.random() * w;
            }
            this.snowGraphics.fillCircle(p.x, p.y, p.r);
          }
        }
      }
      if (this.activeMinigameType === "sketch_rodent" && this.interactiveGroup.length === 0) {
        this.minigameSpawnTimer += dt;
        if (this.minigameSpawnTimer > 0.4) {
          this.minigameSpawnTimer = 0;
          const stage = EXPEDITION_STAGES[this.currentState?.stageIndex ?? 1];
          this.spawnPrairieDog(stage.x, stage.y);
        }
      }
    }
  };

  // src/ui/JournalUI.ts
  var JournalUI = class {
    root;
    cb;
    lastRenderHash = "";
    selectedBranchId = null;
    sextantAngle = 22;
    constructor(root, callbacks) {
      this.root = root;
      this.cb = callbacks;
    }
    render(state, force = false) {
      const hash = JSON.stringify({
        screen: state.screen,
        stageIndex: state.stageIndex,
        day: state.day,
        rations: state.rations,
        morale: state.morale,
        trust: state.trust,
        iron: state.ironTools,
        beads: state.tradeBeads,
        canoes: state.canoes,
        horses: state.horses,
        guide: state.hasLocalGuide,
        acc: state.journalAccuracy,
        completed: state.stageCompleted,
        journalOpen: state.journalOpen,
        journalTab: state.journalTab,
        unread: state.unreadJournalCount,
        banner: state.statusBanner,
        mg: state.activeMinigame ? `${state.activeMinigame.type}:${state.activeMinigame.progress}:${Math.ceil(state.activeMinigame.timeRemaining)}` : null,
        muted: state.muted,
        selectedBranch: this.selectedBranchId,
        sextant: this.sextantAngle,
        botCount: state.botanicals.filter((b) => b.collected).length,
        wildCount: state.wildlife.filter((w) => w.sketched).length,
        celCount: state.celestialReadings.length,
        camp: state.campfireSharedAtStage[EXPEDITION_STAGES[state.stageIndex]?.id ?? ""],
        trades: Object.keys(state.tradesCompleted).length,
        forkDone: state.forkResolvedAtStage[EXPEDITION_STAGES[state.stageIndex]?.id ?? ""]
      });
      if (!force && hash === this.lastRenderHash) return;
      this.lastRenderHash = hash;
      if (state.screen === "title") {
        this.renderTitle(state);
        return;
      }
      if (state.screen === "victory" || state.screen === "gameover") {
        this.renderEndScreen(state);
        return;
      }
      this.renderPlaying(state);
    }
    renderTitle(state) {
      this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-folio">
          <div class="title-seal">
            <img src="assets/sprites/compass_rose.png" alt="Compass Rose" />
          </div>
          <div class="title-kicker">1804 \u2013 1805 \xB7 Field Cartography Expedition</div>
          <h1 class="title-heading">Charting the Divide</h1>
          <p class="title-sub">
            Navigate the Missouri watershed by hydrological clues, press western flora, sketch elusive wildlife, and trade peacefully with Plains &amp; Plateau nations before winter snows close the Bitterroot Pass.
          </p>
          <div class="title-actions">
            <button id="btn-start" class="btn-primary btn-lg">Begin Expedition</button>
            <button id="btn-title-mute" class="btn-secondary">${state.muted ? "\u{1F507} Sound Off" : "\u{1F50A} Sound On"}</button>
          </div>
        </div>
      </div>
    `;
      this.root.querySelector("#btn-start")?.addEventListener("click", () => this.cb.onStart());
      this.root.querySelector("#btn-title-mute")?.addEventListener("click", () => this.cb.onToggleMute());
    }
    renderPlaying(state) {
      const stage = EXPEDITION_STAGES[state.stageIndex] ?? EXPEDITION_STAGES[0];
      const dateInfo = formatExpeditionDate(state.day);
      const daysToSnow = Math.max(0, SNOW_DEADLINE_DAY - state.day);
      const snowUrgent = daysToSnow <= 28 && state.stageIndex < 7;
      const transportBadge = state.horses > 0 ? `\u{1F40E} ${state.horses} Horses` : `\u{1F6F6} ${state.canoes} Canoes`;
      this.root.innerHTML = `
      <div class="hud-layer">
        <header class="hud-bar">
          <div class="hud-group">
            <div class="hud-pill hud-date ${snowUrgent ? "hud-urgent" : ""}">
              <span class="hud-label">${dateInfo.season}</span>
              <strong>${dateInfo.label}</strong>
              ${state.stageIndex < 7 ? `<span class="hud-snow">\u2744 ${daysToSnow}d to Snow</span>` : '<span class="hud-snow-safe">\u2713 Divide Cleared</span>'}
            </div>
            <div class="hud-pill" title="Expedition Rations">
              <span class="hud-label">Rations</span>
              <strong>${state.rations}d</strong>
            </div>
            <div class="hud-pill" title="Crew Morale">
              <span class="hud-label">Morale</span>
              <strong>${state.morale}%</strong>
            </div>
            <div class="hud-pill" title="Diplomatic Trust">
              <span class="hud-label">Trust</span>
              <strong>${state.trust}</strong>
            </div>
            <div class="hud-pill hud-goods">
              <span>${transportBadge}</span>
              <span>\u2692 ${state.ironTools}</span>
              <span>\u{1F4FF} ${state.tradeBeads}</span>
            </div>
          </div>
          <div class="hud-actions">
            <button id="btn-journal" class="btn-journal">
              \u{1F4D6} Journal ${state.unreadJournalCount > 0 ? `<span class="badge">${state.unreadJournalCount}</span>` : ""}
            </button>
            <button id="btn-mute" class="btn-icon" aria-label="Toggle Sound">${state.muted ? "\u{1F507}" : "\u{1F50A}"}</button>
          </div>
        </header>

        ${state.statusBanner ? `<div class="status-toast">${state.statusBanner}</div>` : ""}

        ${state.activeMinigame ? this.renderMinigameBanner(state) : this.renderStageDrawer(state, stage)}

        ${state.journalOpen ? this.renderJournalModal(state) : ""}
      </div>
    `;
      this.bindPlayingEvents(state, stage);
    }
    renderMinigameBanner(state) {
      const mg = state.activeMinigame;
      if (mg.type === "celestial") {
        const stage = EXPEDITION_STAGES[state.stageIndex];
        const target = stage.celestialTargetDeg ?? 46;
        const diff = Math.abs(this.sextantAngle - target);
        const aligned = diff <= 3;
        return `
        <section class="folio-card celestial-card">
          <div class="folio-header">
            <div>
              <div class="folio-kicker">Celestial Navigation \xB7 ${stage.celestialStarName ?? "Polaris"}</div>
              <h2>Align the Brass Sextant</h2>
            </div>
            <span class="pill-tag">Target: ${target}\xB0 N</span>
          </div>
          <p class="folio-text">Adjust the sextant arc until the brass vernier matches the star's elevation (${target}\xB0 N) to lock our watershed coordinates.</p>
          <div class="sextant-controls">
            <button id="btn-sex-minus" class="btn-secondary">\u22125\xB0</button>
            <input id="sextant-slider" type="range" min="15" max="75" value="${this.sextantAngle}" />
            <button id="btn-sex-plus" class="btn-secondary">+5\xB0</button>
            <strong class="sextant-readout ${aligned ? "aligned" : ""}">${this.sextantAngle}\xB0 N</strong>
          </div>
          <div class="folio-footer">
            <button id="btn-sex-lock" class="btn-primary">${aligned ? "\u2713 Lock Exact Bearing" : "Record Bearing"}</button>
          </div>
        </section>
      `;
      }
      const pct = Math.min(100, Math.round(mg.progress / mg.target * 100));
      return `
      <section class="minigame-bar">
        <div class="mg-info">
          <strong>${mg.title}</strong>
          <span>${mg.instruction}</span>
        </div>
        <div class="mg-meter">
          <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
          <span class="mg-count">${mg.progress}/${mg.target} \xB7 ${Math.max(0, Math.ceil(mg.timeRemaining))}s</span>
        </div>
        ${mg.type === "insects" ? `<button id="btn-smudge" class="btn-secondary btn-sm">Burn Sage Smudge (1d)</button>` : ""}
      </section>
    `;
    }
    renderStageDrawer(state, stage) {
      const nextStage = EXPEDITION_STAGES[state.stageIndex + 1];
      const forkDone = !!state.forkResolvedAtStage[stage.id];
      const campDone = !!state.campfireSharedAtStage[stage.id];
      const flora = stage.floraId ? state.botanicals.find((b) => b.id === stage.floraId) : null;
      const wildlife = stage.wildlifeId ? state.wildlife.find((w) => w.id === stage.wildlifeId) : null;
      let bodyHtml = "";
      if (stage.forkBranches && !forkDone) {
        if (!this.selectedBranchId || !stage.forkBranches.some((b) => b.id === this.selectedBranchId)) {
          this.selectedBranchId = stage.forkBranches[0].id;
        }
        const inspected = stage.forkBranches.find((b) => b.id === this.selectedBranchId) ?? stage.forkBranches[0];
        bodyHtml = `
        <div class="fork-tabs">
          ${stage.forkBranches.map(
          (b) => `
              <button class="fork-tab ${b.id === inspected.id ? "active" : ""}" data-branch="${b.id}">
                ${b.name}
              </button>
            `
        ).join("")}
        </div>
        <div class="clue-grid">
          <div><span class="clue-key">Current:</span> ${inspected.clues.current}</div>
          <div><span class="clue-key">Sediment:</span> ${inspected.clues.sediment}</div>
          <div><span class="clue-key">Water Temp:</span> ${inspected.clues.temperature}</div>
          <div><span class="clue-key">Channel Angle:</span> ${inspected.clues.angle}</div>
          <div class="clue-wide"><span class="clue-key">Bank Ecology:</span> ${inspected.clues.ecology}</div>
        </div>
        <div class="guide-note">
          <img src="assets/sprites/guide_portrait.png" alt="Shoshone Guide" />
          <p><strong>Taya's Field Insight:</strong> ${inspected.guideHint}</p>
        </div>
        <div class="folio-footer">
          <button id="btn-choose-branch" class="btn-primary">Chart &amp; Take ${inspected.name}</button>
        </div>
      `;
      } else if (stage.eventType === "diplomacy" && stage.tradeOffers) {
        bodyHtml = `
        <div class="guide-note">
          <img src="assets/sprites/guide_portrait.png" alt="Shoshone Interpreter" />
          <p>${stage.journalEntry}</p>
        </div>
        <div class="trade-grid">
          ${stage.tradeOffers.map((offer) => {
          const done = !!state.tradesCompleted[offer.id];
          const have = offer.costType === "iron" ? state.ironTools : state.tradeBeads;
          const canAfford = !done && have >= offer.costAmount;
          const costLabel = offer.costType === "iron" ? `\u2692 ${offer.costAmount} Iron` : `\u{1F4FF} ${offer.costAmount} Beads`;
          return `
                <div class="trade-item ${done ? "done" : ""}">
                  <div>
                    <strong>${offer.title}</strong>
                    <div class="trade-desc">${offer.description}</div>
                  </div>
                  <button class="btn-secondary btn-sm btn-trade" data-offer="${offer.id}" ${canAfford ? "" : "disabled"}>
                    ${done ? "\u2713 Traded" : costLabel}
                  </button>
                </div>
              `;
        }).join("")}
        </div>
        <div class="folio-footer">
          <button id="btn-campfire" class="btn-secondary" ${campDone ? "disabled" : ""}>
            ${campDone ? "\u{1F525} Meal Shared (+Trust)" : "\u{1F525} Share Campfire Meal (-2 Rations, +Trust & Morale)"}
          </button>
          ${nextStage ? `<button id="btn-advance" class="btn-primary">Depart for ${nextStage.name} \u2192</button>` : ""}
        </div>
      `;
      } else {
        const actions = [];
        if (flora && !flora.collected) {
          actions.push(`<button id="btn-flora" class="btn-secondary">\u{1F33F} Press ${flora.commonName}</button>`);
        }
        if (wildlife && !wildlife.sketched) {
          if (wildlife.id === "prairie_dog") {
            actions.push(`<button id="btn-sketch-rodent" class="btn-secondary">\u270F Sketch Burrowing Prairie Dog</button>`);
          } else {
            actions.push(`<button id="btn-sketch-wildlife" class="btn-secondary">\u270F Sketch ${wildlife.commonName}</button>`);
          }
        }
        if (stage.celestialTargetDeg && !state.celestialReadings.some((r) => r.stageName === stage.name)) {
          actions.push(`<button id="btn-celestial" class="btn-secondary">\u{1F9ED} Take Sextant Reading</button>`);
        }
        if (state.stageCompleted && nextStage) {
          const estDays = Math.max(
            6,
            nextStage.travelDays - (state.hasLocalGuide ? 3 : 0) - (nextStage.transport === "horse" && state.horses >= 4 ? 4 : 0)
          );
          actions.push(`<button id="btn-advance" class="btn-primary">Travel to ${nextStage.name} (~${estDays}d) \u2192</button>`);
        }
        bodyHtml = `
        <p class="folio-text">${stage.journalEntry}</p>
        <div class="folio-footer">${actions.join("")}</div>
      `;
      }
      return `
      <section class="folio-card">
        <div class="folio-header">
          <div>
            <div class="folio-kicker">Stage ${stage.index + 1} of ${EXPEDITION_STAGES.length} \xB7 ${stage.subtitle}</div>
            <h2>${stage.name}</h2>
          </div>
          <span class="pill-tag">Map Accuracy ${state.journalAccuracy}%</span>
        </div>
        ${bodyHtml}
      </section>
    `;
    }
    renderJournalModal(state) {
      const tab = state.journalTab;
      let content = "";
      if (tab === "watershed") {
        content = `
        <div class="journal-list">
          ${EXPEDITION_STAGES.filter((s) => s.index <= state.stageIndex).map(
          (s) => `
              <div class="journal-entry-row">
                <strong>${s.index + 1}. ${s.name}</strong> <em>(${s.subtitle})</em>
                <p>${s.journalEntry}</p>
              </div>
            `
        ).join("")}
        </div>
      `;
      } else if (tab === "botanical") {
        content = `
        <div class="plate-grid">
          ${state.botanicals.map(
          (b) => `
              <div class="plate-card ${b.collected ? "unlocked" : "locked"}">
                ${b.collected ? `<img src="${b.spritePath}" alt="${b.commonName}" />` : `<div class="plate-placeholder">Unpressed Specimen</div>`}
                <strong>${b.collected ? b.commonName : "Undiscovered Flora"}</strong>
                <em>${b.collected ? b.latinName : b.location}</em>
                <p>${b.collected ? b.notes : "Press specimens along riverbanks and alpine meadows to add them here."}</p>
              </div>
            `
        ).join("")}
        </div>
      `;
      } else if (tab === "wildlife") {
        content = `
        <div class="plate-grid">
          ${state.wildlife.map(
          (w) => `
              <div class="plate-card ${w.sketched ? "unlocked" : "locked"}">
                ${w.sketched ? `<img src="${w.spritePath}" alt="${w.commonName}" />` : `<div class="plate-placeholder">Uncharted Fauna</div>`}
                <strong>${w.sketched ? w.commonName : "Elusive Wildlife"}</strong>
                <em>${w.sketched ? w.latinName : w.location}</em>
                <p>${w.sketched ? w.notes : "Spot and sketch western fauna along riverbanks and passes."}</p>
              </div>
            `
        ).join("")}
        </div>
      `;
      } else {
        content = `
        <div class="journal-list">
          <div class="journal-entry-row">
            <strong>Diplomatic Standing &amp; Trust: ${state.trust} / 100</strong>
            <p>Iron Tools: ${state.ironTools} \xB7 Glass Trade Beads: ${state.tradeBeads} \xB7 Canoes: ${state.canoes} \xB7 Winter Horses: ${state.horses}</p>
          </div>
          ${state.celestialReadings.length === 0 ? `<p class="muted-note">No celestial sextant bearings logged yet. Take readings at Great Falls and the Columbia Gorge to boost map accuracy.</p>` : state.celestialReadings.map(
          (r) => `
                    <div class="journal-entry-row">
                      <strong>${r.stageName} \u2014 ${r.starName}</strong>
                      <p>Recorded Latitude: ${r.latitude} (+${r.accuracyBonus}% Cartographic Accuracy)</p>
                    </div>
                  `
        ).join("")}
        </div>
      `;
      }
      return `
      <div class="journal-overlay" id="journal-backdrop">
        <div class="leather-journal">
          <div class="journal-top">
            <div>
              <div class="folio-kicker">Leather Field Journal \xB7 Accuracy ${state.journalAccuracy}%</div>
              <h2>Watershed &amp; Naturalist Ledger</h2>
            </div>
            <button id="btn-close-journal" class="btn-secondary btn-sm">\u2715 Close</button>
          </div>
          <nav class="journal-tabs">
            <button class="jtab ${tab === "watershed" ? "active" : ""}" data-tab="watershed">Watershed</button>
            <button class="jtab ${tab === "botanical" ? "active" : ""}" data-tab="botanical">Botanical (${state.botanicals.filter((b) => b.collected).length}/${state.botanicals.length})</button>
            <button class="jtab ${tab === "wildlife" ? "active" : ""}" data-tab="wildlife">Wildlife (${state.wildlife.filter((w) => w.sketched).length}/${state.wildlife.length})</button>
            <button class="jtab ${tab === "celestial" ? "active" : ""}" data-tab="celestial">Celestial &amp; Trade</button>
          </nav>
          <div class="journal-body">${content}</div>
        </div>
      </div>
    `;
    }
    renderEndScreen(state) {
      const isWin = state.screen === "victory";
      const dateInfo = formatExpeditionDate(state.day);
      const specimens = state.botanicals.filter((b) => b.collected).length + state.wildlife.filter((w) => w.sketched).length;
      const rank = state.score >= 850 ? "Master Royal Cartographer" : state.score >= 650 ? "Chief Watershed Naturalist" : "Frontier Surveyor";
      this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-folio end-folio">
          <div class="title-kicker">${isWin ? "Expedition Complete \xB7 " + dateInfo.label : "Expedition Halted \xB7 " + dateInfo.label}</div>
          <h1 class="title-heading">${isWin ? "Ocean in View!" : "Stranded in the Wild"}</h1>
          <p class="title-sub">
            ${isWin ? "Your party reached the Pacific Coast with a complete watershed chart from St. Louis over the Continental Divide." : state.failureReason}
          </p>
          <div class="summary-stats">
            <div><span>Days Elapsed</span><strong>${state.day}</strong></div>
            <div><span>Map Accuracy</span><strong>${state.journalAccuracy}%</strong></div>
            <div><span>Specimens</span><strong>${specimens} / 4</strong></div>
            <div><span>Trust</span><strong>${state.trust}</strong></div>
            <div><span>Score</span><strong>${state.score}</strong></div>
            <div><span>Rank</span><strong>${isWin ? rank : "Expedition Lost"}</strong></div>
          </div>
          <div class="title-actions">
            <button id="btn-restart" class="btn-primary btn-lg">${isWin ? "Chart New Expedition" : "Restart Expedition"}</button>
          </div>
        </div>
      </div>
    `;
      this.root.querySelector("#btn-restart")?.addEventListener("click", () => this.cb.onRestart());
    }
    bindPlayingEvents(state, stage) {
      this.root.querySelector("#btn-journal")?.addEventListener("click", () => this.cb.onOpenJournal());
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => this.cb.onToggleMute());
      this.root.querySelector("#btn-close-journal")?.addEventListener("click", () => this.cb.onCloseJournal());
      this.root.querySelector("#journal-backdrop")?.addEventListener("click", (e) => {
        if (e.target.id === "journal-backdrop") {
          this.cb.onCloseJournal();
        }
      });
      this.root.querySelectorAll(".jtab").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.dataset.tab;
          this.cb.onOpenJournal(tab);
        });
      });
      this.root.querySelectorAll(".fork-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.selectedBranchId = btn.dataset.branch ?? null;
          this.render(state, true);
        });
      });
      this.root.querySelector("#btn-choose-branch")?.addEventListener("click", () => {
        const branch = stage.forkBranches?.find((b) => b.id === this.selectedBranchId) ?? stage.forkBranches?.[0];
        if (branch) {
          this.selectedBranchId = null;
          this.cb.onChooseFork(branch);
        }
      });
      this.root.querySelectorAll(".btn-trade").forEach((btn) => {
        btn.addEventListener("click", () => {
          const offer = stage.tradeOffers?.find((o) => o.id === btn.dataset.offer);
          if (offer) this.cb.onTrade(offer);
        });
      });
      this.root.querySelector("#btn-campfire")?.addEventListener("click", () => this.cb.onShareCampfire());
      this.root.querySelector("#btn-flora")?.addEventListener("click", () => {
        if (stage.floraId) this.cb.onPressFlora(stage.floraId);
      });
      this.root.querySelector("#btn-sketch-rodent")?.addEventListener("click", () => {
        this.cb.onStartMinigame("sketch_rodent");
      });
      this.root.querySelector("#btn-sketch-wildlife")?.addEventListener("click", () => {
        if (stage.wildlifeId) this.cb.onSketchWildlife(stage.wildlifeId);
      });
      this.root.querySelector("#btn-celestial")?.addEventListener("click", () => {
        this.sextantAngle = 26;
        this.cb.onStartMinigame("celestial");
      });
      this.root.querySelector("#btn-smudge")?.addEventListener("click", () => {
        this.cb.onSkipInsectsWithSmoke();
      });
      this.root.querySelector("#btn-advance")?.addEventListener("click", () => this.cb.onAdvanceStage());
      const slider = this.root.querySelector("#sextant-slider");
      if (slider) {
        slider.addEventListener("input", () => {
          this.sextantAngle = Number(slider.value);
          this.render(state, true);
        });
      }
      this.root.querySelector("#btn-sex-minus")?.addEventListener("click", () => {
        this.sextantAngle = Math.max(15, this.sextantAngle - 5);
        this.render(state, true);
      });
      this.root.querySelector("#btn-sex-plus")?.addEventListener("click", () => {
        this.sextantAngle = Math.min(75, this.sextantAngle + 5);
        this.render(state, true);
      });
      this.root.querySelector("#btn-sex-lock")?.addEventListener("click", () => {
        const target = stage.celestialTargetDeg ?? 46;
        const diff = Math.abs(this.sextantAngle - target);
        const bonus = diff <= 3 ? 12 : diff <= 8 ? 7 : 3;
        this.cb.onCompleteCelestial(bonus, `${this.sextantAngle}\xB0 14' N`);
      });
    }
  };

  // src/main.ts
  var ChartingTheDivideApp = class {
    state;
    audio;
    ui;
    phaserGame;
    mapScene = null;
    paused = false;
    bannerTimer = null;
    minigameInterval = null;
    constructor() {
      this.audio = new ExpeditionAudio();
      this.state = this.createInitialState("title");
      const uiRoot = document.getElementById("ui-root");
      if (!uiRoot) {
        throw new Error("Missing #ui-root container");
      }
      this.ui = new JournalUI(uiRoot, {
        onStart: () => this.startExpedition(),
        onRestart: () => this.restartExpedition(),
        onToggleMute: () => this.toggleMute(),
        onOpenJournal: (tab) => this.openJournal(tab),
        onCloseJournal: () => this.closeJournal(),
        onChooseFork: (branch) => this.chooseFork(branch),
        onTrade: (offer) => this.executeTrade(offer),
        onShareCampfire: () => this.shareCampfire(),
        onPressFlora: (floraId) => this.pressFlora(floraId),
        onSketchWildlife: (wildlifeId) => this.sketchWildlife(wildlifeId),
        onStartMinigame: (type) => this.startMinigame(type),
        onCompleteCelestial: (bonus, lat) => this.completeCelestial(bonus, lat),
        onSkipInsectsWithSmoke: () => this.skipInsectsWithSmoke(),
        onAdvanceStage: () => this.advanceToNextStage()
      });
      this.bindGlobalKeys();
      this.registerWindowHandle();
    }
    async boot() {
      try {
        await document.fonts.ready;
      } catch {
      }
      void this.audio.preload();
      const scene = new MapScene();
      this.mapScene = scene;
      this.phaserGame = new import_phaser2.default.Game({
        type: import_phaser2.default.AUTO,
        parent: "game-container",
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#e8d8b7",
        render: {
          antialias: true,
          mipmapFilter: "LINEAR_MIPMAP_LINEAR"
        },
        scale: {
          mode: import_phaser2.default.Scale.RESIZE,
          autoCenter: import_phaser2.default.Scale.NO_CENTER
        },
        scene: []
      });
      this.phaserGame.scene.add("MapScene", scene, true, {
        callbacks: {
          onSelectStage: (stageIndex) => this.handleMapStageClick(stageIndex),
          onMinigameHit: (kind) => this.handleMinigameHit(kind),
          onReady: () => {
            this.syncAll();
          }
        }
      });
      this.phaserGame.events.once("ready", () => {
        const canvas = this.phaserGame.canvas;
        if (canvas) {
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      });
      this.minigameInterval = window.setInterval(() => {
        if (!this.paused && this.state.screen === "playing" && this.state.activeMinigame) {
          this.stepMinigame(0.1);
        }
      }, 100);
      this.ui.render(this.state, true);
    }
    createInitialState(screen) {
      const start = EXPEDITION_STAGES[0];
      return {
        screen,
        stageIndex: 0,
        day: 1,
        snowDeadlineDay: SNOW_DEADLINE_DAY,
        rations: 48,
        morale: 85,
        trust: 30,
        ironTools: 4,
        tradeBeads: 5,
        canoes: 3,
        horses: 0,
        hasLocalGuide: false,
        transport: "canoe",
        journalAccuracy: 55,
        score: 100,
        lives: 3,
        player: { x: start.x, y: start.y },
        traveling: false,
        stageCompleted: true,
        journalOpen: false,
        journalTab: "watershed",
        unreadJournalCount: 0,
        chartedStages: [start.id],
        botanicals: INITIAL_BOTANICALS.map((b) => ({ ...b })),
        wildlife: INITIAL_WILDLIFE.map((w) => ({ ...w })),
        celestialReadings: [],
        activeMinigame: null,
        statusBanner: "",
        failureReason: "",
        campfireSharedAtStage: {},
        tradesCompleted: {},
        forkResolvedAtStage: {},
        muted: this.audio.isMuted()
      };
    }
    bindGlobalKeys() {
      window.addEventListener("keydown", (e) => {
        if (this.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.startExpedition();
          return;
        }
        if (this.state.screen !== "playing") return;
        if (e.key === "j" || e.key === "J") {
          if (this.state.journalOpen) this.closeJournal();
          else this.openJournal();
        } else if (e.key === "Escape" && this.state.journalOpen) {
          this.closeJournal();
        }
      });
    }
    registerWindowHandle() {
      window.game = {
        state: this.state,
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds / 0.1));
          for (let i = 0; i < steps; i++) {
            this.stepMinigame(seconds / steps);
          }
          this.syncAll();
        },
        pause: () => {
          this.paused = true;
        },
        resume: () => {
          this.paused = false;
        },
        startExpedition: () => this.startExpedition(),
        restartExpedition: () => this.restartExpedition(),
        openJournal: (tab) => this.openJournal(tab),
        closeJournal: () => this.closeJournal(),
        advanceToNextStage: () => this.advanceToNextStage()
      };
    }
    startExpedition() {
      this.audio.unlockAndStartBgm();
      this.audio.playPageTurn();
      this.state = this.createInitialState("playing");
      if (window.game) window.game.state = this.state;
      this.setBanner("Outfitted at St. Louis! Press a specimen or depart upriver.");
      this.syncAll();
    }
    restartExpedition() {
      this.audio.unlockAndStartBgm();
      this.audio.playPageTurn();
      this.state = this.createInitialState("playing");
      if (window.game) window.game.state = this.state;
      this.setBanner("A fresh leather journal awaits at St. Louis.");
      this.syncAll();
    }
    toggleMute() {
      this.state.muted = this.audio.toggleMute();
      this.ui.render(this.state, true);
    }
    openJournal(tab) {
      this.audio.playPageTurn();
      this.state.journalOpen = true;
      if (tab) this.state.journalTab = tab;
      this.state.unreadJournalCount = 0;
      this.ui.render(this.state, true);
    }
    closeJournal() {
      this.audio.playPageTurn();
      this.state.journalOpen = false;
      this.ui.render(this.state, true);
    }
    setBanner(text) {
      this.state.statusBanner = text;
      if (this.bannerTimer !== null) {
        window.clearTimeout(this.bannerTimer);
      }
      this.bannerTimer = window.setTimeout(() => {
        this.state.statusBanner = "";
        this.ui.render(this.state);
      }, 4600);
    }
    handleMapStageClick(stageIndex) {
      if (this.state.screen !== "playing" || this.state.activeMinigame || this.state.journalOpen) return;
      if (stageIndex === this.state.stageIndex + 1 && this.state.stageCompleted) {
        this.advanceToNextStage();
      }
    }
    advanceToNextStage() {
      if (this.state.screen !== "playing" || !this.state.stageCompleted || this.state.activeMinigame) return;
      const nextIdx = this.state.stageIndex + 1;
      const nextStage = EXPEDITION_STAGES[nextIdx];
      if (!nextStage) return;
      this.audio.playPaddleSplash();
      let daysCost = nextStage.travelDays;
      if (this.state.hasLocalGuide) {
        daysCost = Math.max(6, daysCost - 3);
      }
      if (nextStage.transport === "horse") {
        if (this.state.horses >= 4) {
          daysCost = Math.max(7, daysCost - 4);
        } else {
          daysCost += 10;
          this.state.morale = Math.max(0, this.state.morale - 12);
          this.setBanner("Hauling packs over the mountain pass without winter horses exhausts the crew!");
        }
      }
      const rationsCost = Math.max(4, Math.round(daysCost * 0.42));
      this.state.day += daysCost;
      this.state.rations = Math.max(0, this.state.rations - rationsCost);
      this.state.stageIndex = nextIdx;
      this.state.transport = nextStage.transport;
      this.state.player = { x: nextStage.x, y: nextStage.y };
      this.state.chartedStages.push(nextStage.id);
      this.state.score += 60;
      this.state.unreadJournalCount += 1;
      if (nextStage.id === "bitterroot_crest" && this.state.day > SNOW_DEADLINE_DAY) {
        this.triggerGameOver(
          "Early winter blizzards sealed the Bitterroot Mountains before our expedition crossed the Continental Divide."
        );
        return;
      }
      if (this.checkFailureConditions()) return;
      if (nextStage.eventType === "pacific") {
        this.state.stageCompleted = true;
        this.state.score += this.state.journalAccuracy * 4 + this.state.trust * 2 + this.state.rations * 3 + this.state.morale * 2;
        this.state.screen = "victory";
        this.audio.playVictoryFanfare();
        this.syncAll();
        return;
      }
      if (nextStage.eventType === "flood") {
        this.state.stageCompleted = false;
        this.startMinigame("flood");
        this.setBanner("Sudden Spring Flood! Tap the floating crates to secure our rations & canoes!");
      } else if (nextStage.eventType === "insects") {
        this.state.stageCompleted = false;
        this.startMinigame("insects");
        this.setBanner("Swarms of biting river insects! Tap the swarms to disperse them or light sage smudge.");
      } else if (nextStage.forkBranches && nextStage.forkBranches.length > 0) {
        this.state.stageCompleted = false;
        this.setBanner(`Reached ${nextStage.name}. Inspect the hydrological clues to choose the mainstem.`);
      } else {
        this.state.stageCompleted = true;
        this.setBanner(`Arrived at ${nextStage.name} (${daysCost} days, -${rationsCost} rations).`);
      }
      this.syncAll();
    }
    chooseFork(branch) {
      const stage = EXPEDITION_STAGES[this.state.stageIndex];
      if (!stage) return;
      if (branch.isMainstem) {
        this.audio.playDiscoveryChime();
        this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 9);
        this.state.morale = Math.min(100, this.state.morale + 6);
        this.state.score += 90;
        this.state.forkResolvedAtStage[stage.id] = true;
        this.state.stageCompleted = true;
        this.setBanner(branch.outcomeText);
      } else {
        this.audio.playSetback();
        this.state.day += branch.wrongPenaltyDays;
        this.state.rations = Math.max(0, this.state.rations - branch.wrongPenaltyRations);
        this.state.morale = Math.max(0, this.state.morale - 8);
        this.state.journalAccuracy = Math.max(20, this.state.journalAccuracy - 4);
        this.state.forkResolvedAtStage[stage.id] = true;
        this.state.stageCompleted = true;
        this.setBanner(branch.outcomeText);
        if (this.checkFailureConditions()) return;
      }
      this.syncAll();
    }
    executeTrade(offer) {
      if (this.state.tradesCompleted[offer.id]) return;
      if (offer.costType === "iron") {
        if (this.state.ironTools < offer.costAmount) return;
        this.state.ironTools -= offer.costAmount;
      } else {
        if (this.state.tradeBeads < offer.costAmount) return;
        this.state.tradeBeads -= offer.costAmount;
      }
      this.state.tradesCompleted[offer.id] = true;
      this.state.trust = Math.min(100, this.state.trust + 10);
      this.state.score += 55;
      this.audio.playDiscoveryChime();
      if (offer.rewardType === "horses") {
        this.state.horses += offer.rewardAmount;
        this.state.lives = Math.max(this.state.canoes, this.state.horses);
        this.state.transport = "horse";
        this.setBanner(`Traded peacefully for ${offer.rewardAmount} sturdy winter horses!`);
      } else if (offer.rewardType === "guide") {
        this.state.hasLocalGuide = true;
        this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 6);
        this.setBanner("A skilled local guide joins our party, speeding travel and sharpening our maps!");
      } else if (offer.rewardType === "rations") {
        this.state.rations += offer.rewardAmount;
        this.setBanner(`Added +${offer.rewardAmount} days of provisions to our packs.`);
      }
      this.syncAll();
    }
    shareCampfire() {
      const stage = EXPEDITION_STAGES[this.state.stageIndex];
      if (!stage || this.state.campfireSharedAtStage[stage.id]) return;
      this.audio.playCampfire();
      this.state.campfireSharedAtStage[stage.id] = true;
      this.state.rations = Math.max(1, this.state.rations - 2);
      this.state.trust = Math.min(100, this.state.trust + 16);
      this.state.morale = Math.min(100, this.state.morale + 14);
      this.state.score += 50;
      this.setBanner(stage.campfireStory ?? "Shared a warm ceremonial meal around the fire (+16 Trust, +14% Morale).");
      this.syncAll();
    }
    pressFlora(floraId) {
      const entry = this.state.botanicals.find((b) => b.id === floraId);
      if (!entry || entry.collected) return;
      this.audio.playQuillSketch();
      entry.collected = true;
      this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 7);
      this.state.morale = Math.min(100, this.state.morale + 4);
      this.state.score += 65;
      this.state.unreadJournalCount += 1;
      this.setBanner(`Pressed ${entry.commonName} (${entry.latinName}) into the Field Journal!`);
      this.syncAll();
    }
    sketchWildlife(wildlifeId) {
      const entry = this.state.wildlife.find((w) => w.id === wildlifeId);
      if (!entry || entry.sketched) return;
      this.audio.playQuillSketch();
      entry.sketched = true;
      this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + 8);
      this.state.morale = Math.min(100, this.state.morale + 5);
      this.state.score += 75;
      this.state.unreadJournalCount += 1;
      this.setBanner(`Sketched ${entry.commonName} into your Wildlife Ledger!`);
      this.syncAll();
    }
    startMinigame(type) {
      if (type === "flood") {
        this.state.activeMinigame = {
          type: "flood",
          title: "Sudden Spring Flood!",
          instruction: "Tap the 5 drifting supply crates on the river before floodwaters sweep them away.",
          progress: 0,
          target: 5,
          timeRemaining: 14,
          maxTime: 14
        };
      } else if (type === "insects") {
        this.state.activeMinigame = {
          type: "insects",
          title: "Biting Insect Swarm!",
          instruction: "Tap all 5 buzzing swarms on the map to disperse them, or burn sage smudge.",
          progress: 0,
          target: 5,
          timeRemaining: 14,
          maxTime: 14
        };
      } else if (type === "sketch_rodent") {
        this.state.activeMinigame = {
          type: "sketch_rodent",
          title: "Sketch the Burrowing Prairie Dog",
          instruction: "Tap the elusive prairie dog 3 times along the muddy bank to complete your sketch!",
          progress: 0,
          target: 3,
          timeRemaining: 15,
          maxTime: 15
        };
      } else if (type === "celestial") {
        this.audio.playCompassClick();
        this.state.activeMinigame = {
          type: "celestial",
          title: "Celestial Sextant Reading",
          instruction: "Align the brass vernier with the target latitude.",
          progress: 0,
          target: 1,
          timeRemaining: 99,
          maxTime: 99
        };
      }
      this.syncAll();
    }
    handleMinigameHit(kind) {
      const mg = this.state.activeMinigame;
      if (!mg) return;
      if (kind === "crate" && mg.type === "flood") {
        this.audio.playPaddleSplash();
        mg.progress += 1;
        if (mg.progress >= mg.target) {
          this.finishMinigame(true);
        } else {
          this.ui.render(this.state);
        }
      } else if (kind === "insect" && mg.type === "insects") {
        this.audio.playCompassClick();
        mg.progress += 1;
        if (mg.progress >= mg.target) {
          this.finishMinigame(true);
        } else {
          this.ui.render(this.state);
        }
      } else if (kind === "rodent" && mg.type === "sketch_rodent") {
        this.audio.playQuillSketch();
        mg.progress += 1;
        if (mg.progress >= mg.target) {
          this.finishMinigame(true);
        } else {
          this.ui.render(this.state);
        }
      }
    }
    skipInsectsWithSmoke() {
      const mg = this.state.activeMinigame;
      if (!mg || mg.type !== "insects") return;
      this.audio.playCampfire();
      this.state.day += 1;
      this.state.activeMinigame = null;
      this.state.stageCompleted = true;
      this.setBanner("Thick sage smudge fires drive off the gnats (+1 day, crew morale spared!).");
      this.syncAll();
    }
    completeCelestial(accuracyBonus, readingLat) {
      const stage = EXPEDITION_STAGES[this.state.stageIndex];
      this.audio.playDiscoveryChime();
      this.state.activeMinigame = null;
      this.state.journalAccuracy = Math.min(100, this.state.journalAccuracy + accuracyBonus);
      this.state.score += accuracyBonus * 6;
      this.state.unreadJournalCount += 1;
      this.state.celestialReadings.push({
        stageName: stage.name,
        starName: stage.celestialStarName ?? "Polaris",
        latitude: readingLat,
        accuracyBonus
      });
      this.setBanner(`Logged celestial fix ${readingLat} (+${accuracyBonus}% Map Accuracy).`);
      this.syncAll();
    }
    stepMinigame(dt) {
      const mg = this.state.activeMinigame;
      if (!mg || mg.type === "celestial") return;
      mg.timeRemaining = Math.max(0, mg.timeRemaining - dt);
      if (mg.timeRemaining <= 0) {
        this.finishMinigame(false);
      } else {
        this.ui.render(this.state);
      }
    }
    finishMinigame(success) {
      const mg = this.state.activeMinigame;
      if (!mg) return;
      const missed = Math.max(0, mg.target - mg.progress);
      this.state.activeMinigame = null;
      if (mg.type === "flood") {
        if (success) {
          this.audio.playDiscoveryChime();
          this.state.morale = Math.min(100, this.state.morale + 5);
          this.state.score += 80;
          this.setBanner("All supply crates and canoes secured against the spring flood!");
        } else {
          this.audio.playSetback();
          const lostRations = missed * 3;
          this.state.rations = Math.max(0, this.state.rations - lostRations);
          if (missed >= 3 && this.state.canoes > 1) {
            this.state.canoes -= 1;
            this.state.lives = Math.max(this.state.canoes, this.state.horses);
          }
          this.setBanner(`Floodwaters swept away ${missed} crates (-${lostRations} rations). Now inspect the Marias Fork!`);
        }
        this.state.stageCompleted = !!this.state.forkResolvedAtStage[EXPEDITION_STAGES[this.state.stageIndex].id];
      } else if (mg.type === "insects") {
        if (success) {
          this.audio.playDiscoveryChime();
          this.state.score += 70;
          this.setBanner("Swarms dispersed! Crew morale holds steady at Great Falls.");
        } else {
          this.audio.playSetback();
          const moraleLoss = missed * 4;
          this.state.morale = Math.max(0, this.state.morale - moraleLoss);
          this.setBanner(`Biting insects exhausted the crew (-${moraleLoss}% morale).`);
        }
        this.state.stageCompleted = true;
      } else if (mg.type === "sketch_rodent") {
        if (success) {
          this.sketchWildlife("prairie_dog");
        } else {
          this.audio.playSetback();
          this.setBanner("The prairie dog ducked deep into its burrow \u2014 try sketching again or continue upriver.");
        }
      }
      if (!this.checkFailureConditions()) {
        this.syncAll();
      }
    }
    checkFailureConditions() {
      if (this.state.rations <= 0) {
        this.triggerGameOver("Our expedition exhausted its last rations far from the Pacific Coast.");
        return true;
      }
      if (this.state.morale <= 0) {
        this.triggerGameOver("Exhaustion and low spirits forced the expedition to turn back toward St. Louis.");
        return true;
      }
      return false;
    }
    triggerGameOver(reason) {
      this.audio.playSetback();
      this.state.screen = "gameover";
      this.state.failureReason = reason;
      this.state.activeMinigame = null;
      this.syncAll();
    }
    syncAll() {
      this.mapScene?.syncState(this.state);
      this.ui.render(this.state, true);
    }
  };
  var app = new ChartingTheDivideApp();
  void app.boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVBVbXpkMS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8vRXhwZWRpdGlvbkF1ZGlvLnRzIiwgIi4uL3NyYy9kYXRhL2V4cGVkaXRpb25EYXRhLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL3VpL0pvdXJuYWxVSS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBFeHBlZGl0aW9uQXVkaW8gfSBmcm9tICcuL2F1ZGlvL0V4cGVkaXRpb25BdWRpbyc7XG5pbXBvcnQge1xuICBFWFBFRElUSU9OX1NUQUdFUyxcbiAgSU5JVElBTF9CT1RBTklDQUxTLFxuICBJTklUSUFMX1dJTERMSUZFLFxuICBTTk9XX0RFQURMSU5FX0RBWSxcbn0gZnJvbSAnLi9kYXRhL2V4cGVkaXRpb25EYXRhJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHR5cGUgeyBFeHBlZGl0aW9uU3RhdGUsIEZvcmtCcmFuY2gsIFRyYWRlT2ZmZXIgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEpvdXJuYWxVSSB9IGZyb20gJy4vdWkvSm91cm5hbFVJJztcblxuY2xhc3MgQ2hhcnRpbmdUaGVEaXZpZGVBcHAge1xuICBwdWJsaWMgc3RhdGU6IEV4cGVkaXRpb25TdGF0ZTtcbiAgcHJpdmF0ZSBhdWRpbzogRXhwZWRpdGlvbkF1ZGlvO1xuICBwcml2YXRlIHVpOiBKb3VybmFsVUk7XG4gIHByaXZhdGUgcGhhc2VyR2FtZSE6IFBoYXNlci5HYW1lO1xuICBwcml2YXRlIG1hcFNjZW5lOiBNYXBTY2VuZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJhbm5lclRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtaW5pZ2FtZUludGVydmFsOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gbmV3IEV4cGVkaXRpb25BdWRpbygpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcblxuICAgIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gICAgaWYgKCF1aVJvb3QpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignTWlzc2luZyAjdWktcm9vdCBjb250YWluZXInKTtcbiAgICB9XG5cbiAgICB0aGlzLnVpID0gbmV3IEpvdXJuYWxVSSh1aVJvb3QsIHtcbiAgICAgIG9uU3RhcnQ6ICgpID0+IHRoaXMuc3RhcnRFeHBlZGl0aW9uKCksXG4gICAgICBvblJlc3RhcnQ6ICgpID0+IHRoaXMucmVzdGFydEV4cGVkaXRpb24oKSxcbiAgICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdGhpcy50b2dnbGVNdXRlKCksXG4gICAgICBvbk9wZW5Kb3VybmFsOiAodGFiKSA9PiB0aGlzLm9wZW5Kb3VybmFsKHRhYiksXG4gICAgICBvbkNsb3NlSm91cm5hbDogKCkgPT4gdGhpcy5jbG9zZUpvdXJuYWwoKSxcbiAgICAgIG9uQ2hvb3NlRm9yazogKGJyYW5jaCkgPT4gdGhpcy5jaG9vc2VGb3JrKGJyYW5jaCksXG4gICAgICBvblRyYWRlOiAob2ZmZXIpID0+IHRoaXMuZXhlY3V0ZVRyYWRlKG9mZmVyKSxcbiAgICAgIG9uU2hhcmVDYW1wZmlyZTogKCkgPT4gdGhpcy5zaGFyZUNhbXBmaXJlKCksXG4gICAgICBvblByZXNzRmxvcmE6IChmbG9yYUlkKSA9PiB0aGlzLnByZXNzRmxvcmEoZmxvcmFJZCksXG4gICAgICBvblNrZXRjaFdpbGRsaWZlOiAod2lsZGxpZmVJZCkgPT4gdGhpcy5za2V0Y2hXaWxkbGlmZSh3aWxkbGlmZUlkKSxcbiAgICAgIG9uU3RhcnRNaW5pZ2FtZTogKHR5cGUpID0+IHRoaXMuc3RhcnRNaW5pZ2FtZSh0eXBlKSxcbiAgICAgIG9uQ29tcGxldGVDZWxlc3RpYWw6IChib251cywgbGF0KSA9PiB0aGlzLmNvbXBsZXRlQ2VsZXN0aWFsKGJvbnVzLCBsYXQpLFxuICAgICAgb25Ta2lwSW5zZWN0c1dpdGhTbW9rZTogKCkgPT4gdGhpcy5za2lwSW5zZWN0c1dpdGhTbW9rZSgpLFxuICAgICAgb25BZHZhbmNlU3RhZ2U6ICgpID0+IHRoaXMuYWR2YW5jZVRvTmV4dFN0YWdlKCksXG4gICAgfSk7XG5cbiAgICB0aGlzLmJpbmRHbG9iYWxLZXlzKCk7XG4gICAgdGhpcy5yZWdpc3RlcldpbmRvd0hhbmRsZSgpO1xuICB9XG5cbiAgYXN5bmMgYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsYmFjayBpZiBmb250cyBBUEkgdW5hdmFpbGFibGVcbiAgICB9XG5cbiAgICB2b2lkIHRoaXMuYXVkaW8ucHJlbG9hZCgpO1xuXG4gICAgY29uc3Qgc2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgICB0aGlzLm1hcFNjZW5lID0gc2NlbmU7XG5cbiAgICB0aGlzLnBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyNlOGQ4YjcnLFxuICAgICAgcmVuZGVyOiB7XG4gICAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgfSxcbiAgICAgIHNjYWxlOiB7XG4gICAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgICB9LFxuICAgICAgc2NlbmU6IFtdLFxuICAgIH0pO1xuXG4gICAgdGhpcy5waGFzZXJHYW1lLnNjZW5lLmFkZCgnTWFwU2NlbmUnLCBzY2VuZSwgdHJ1ZSwge1xuICAgICAgY2FsbGJhY2tzOiB7XG4gICAgICAgIG9uU2VsZWN0U3RhZ2U6IChzdGFnZUluZGV4OiBudW1iZXIpID0+IHRoaXMuaGFuZGxlTWFwU3RhZ2VDbGljayhzdGFnZUluZGV4KSxcbiAgICAgICAgb25NaW5pZ2FtZUhpdDogKGtpbmQ6ICdjcmF0ZScgfCAnaW5zZWN0JyB8ICdyb2RlbnQnKSA9PiB0aGlzLmhhbmRsZU1pbmlnYW1lSGl0KGtpbmQpLFxuICAgICAgICBvblJlYWR5OiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgLy8gR3VhcmQgV2ViR0wgY29udGV4dCBsb3NzXG4gICAgdGhpcy5waGFzZXJHYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICAgIGNvbnN0IGNhbnZhcyA9IHRoaXMucGhhc2VyR2FtZS5jYW52YXM7XG4gICAgICBpZiAoY2FudmFzKSB7XG4gICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gRml4ZWQgdGljayBmb3IgbWluaWdhbWUgdGltZXJzICgxMCBIeiBVSSBzbW9vdGhuZXNzKVxuICAgIHRoaXMubWluaWdhbWVJbnRlcnZhbCA9IHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMucGF1c2VkICYmIHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy5zdGF0ZS5hY3RpdmVNaW5pZ2FtZSkge1xuICAgICAgICB0aGlzLnN0ZXBNaW5pZ2FtZSgwLjEpO1xuICAgICAgfVxuICAgIH0sIDEwMCk7XG5cbiAgICB0aGlzLnVpLnJlbmRlcih0aGlzLnN0YXRlLCB0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKHNjcmVlbjogRXhwZWRpdGlvblN0YXRlWydzY3JlZW4nXSk6IEV4cGVkaXRpb25TdGF0ZSB7XG4gICAgY29uc3Qgc3RhcnQgPSBFWFBFRElUSU9OX1NUQUdFU1swXTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuLFxuICAgICAgc3RhZ2VJbmRleDogMCxcbiAgICAgIGRheTogMSxcbiAgICAgIHNub3dEZWFkbGluZURheTogU05PV19ERUFETElORV9EQVksXG4gICAgICByYXRpb25zOiA0OCxcbiAgICAgIG1vcmFsZTogODUsXG4gICAgICB0cnVzdDogMzAsXG4gICAgICBpcm9uVG9vbHM6IDQsXG4gICAgICB0cmFkZUJlYWRzOiA1LFxuICAgICAgY2Fub2VzOiAzLFxuICAgICAgaG9yc2VzOiAwLFxuICAgICAgaGFzTG9jYWxHdWlkZTogZmFsc2UsXG4gICAgICB0cmFuc3BvcnQ6ICdjYW5vZScsXG4gICAgICBqb3VybmFsQWNjdXJhY3k6IDU1LFxuICAgICAgc2NvcmU6IDEwMCxcbiAgICAgIGxpdmVzOiAzLFxuICAgICAgcGxheWVyOiB7IHg6IHN0YXJ0LngsIHk6IHN0YXJ0LnkgfSxcbiAgICAgIHRyYXZlbGluZzogZmFsc2UsXG4gICAgICBzdGFnZUNvbXBsZXRlZDogdHJ1ZSxcbiAgICAgIGpvdXJuYWxPcGVuOiBmYWxzZSxcbiAgICAgIGpvdXJuYWxUYWI6ICd3YXRlcnNoZWQnLFxuICAgICAgdW5yZWFkSm91cm5hbENvdW50OiAwLFxuICAgICAgY2hhcnRlZFN0YWdlczogW3N0YXJ0LmlkXSxcbiAgICAgIGJvdGFuaWNhbHM6IElOSVRJQUxfQk9UQU5JQ0FMUy5tYXAoKGIpID0+ICh7IC4uLmIgfSkpLFxuICAgICAgd2lsZGxpZmU6IElOSVRJQUxfV0lMRExJRkUubWFwKCh3KSA9PiAoeyAuLi53IH0pKSxcbiAgICAgIGNlbGVzdGlhbFJlYWRpbmdzOiBbXSxcbiAgICAgIGFjdGl2ZU1pbmlnYW1lOiBudWxsLFxuICAgICAgc3RhdHVzQmFubmVyOiAnJyxcbiAgICAgIGZhaWx1cmVSZWFzb246ICcnLFxuICAgICAgY2FtcGZpcmVTaGFyZWRBdFN0YWdlOiB7fSxcbiAgICAgIHRyYWRlc0NvbXBsZXRlZDoge30sXG4gICAgICBmb3JrUmVzb2x2ZWRBdFN0YWdlOiB7fSxcbiAgICAgIG11dGVkOiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kR2xvYmFsS2V5cygpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zdGFydEV4cGVkaXRpb24oKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChlLmtleSA9PT0gJ2onIHx8IGUua2V5ID09PSAnSicpIHtcbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuam91cm5hbE9wZW4pIHRoaXMuY2xvc2VKb3VybmFsKCk7XG4gICAgICAgIGVsc2UgdGhpcy5vcGVuSm91cm5hbCgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgJiYgdGhpcy5zdGF0ZS5qb3VybmFsT3Blbikge1xuICAgICAgICB0aGlzLmNsb3NlSm91cm5hbCgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlcldpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB0aGlzLnN0YXRlLFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzIC8gMC4xKSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc3RlcE1pbmlnYW1lKHNlY29uZHMgLyBzdGVwcyk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0RXhwZWRpdGlvbjogKCkgPT4gdGhpcy5zdGFydEV4cGVkaXRpb24oKSxcbiAgICAgIHJlc3RhcnRFeHBlZGl0aW9uOiAoKSA9PiB0aGlzLnJlc3RhcnRFeHBlZGl0aW9uKCksXG4gICAgICBvcGVuSm91cm5hbDogKHRhYikgPT4gdGhpcy5vcGVuSm91cm5hbCh0YWIpLFxuICAgICAgY2xvc2VKb3VybmFsOiAoKSA9PiB0aGlzLmNsb3NlSm91cm5hbCgpLFxuICAgICAgYWR2YW5jZVRvTmV4dFN0YWdlOiAoKSA9PiB0aGlzLmFkdmFuY2VUb05leHRTdGFnZSgpLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc3RhcnRFeHBlZGl0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlQYWdlVHVybigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIGlmICh3aW5kb3cuZ2FtZSkgd2luZG93LmdhbWUuc3RhdGUgPSB0aGlzLnN0YXRlO1xuICAgIHRoaXMuc2V0QmFubmVyKCdPdXRmaXR0ZWQgYXQgU3QuIExvdWlzISBQcmVzcyBhIHNwZWNpbWVuIG9yIGRlcGFydCB1cHJpdmVyLicpO1xuICAgIHRoaXMuc3luY0FsbCgpO1xuICB9XG5cbiAgcHVibGljIHJlc3RhcnRFeHBlZGl0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlQYWdlVHVybigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIGlmICh3aW5kb3cuZ2FtZSkgd2luZG93LmdhbWUuc3RhdGUgPSB0aGlzLnN0YXRlO1xuICAgIHRoaXMuc2V0QmFubmVyKCdBIGZyZXNoIGxlYXRoZXIgam91cm5hbCBhd2FpdHMgYXQgU3QuIExvdWlzLicpO1xuICAgIHRoaXMuc3luY0FsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB0b2dnbGVNdXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUubXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICB0aGlzLnVpLnJlbmRlcih0aGlzLnN0YXRlLCB0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuSm91cm5hbCh0YWI/OiBFeHBlZGl0aW9uU3RhdGVbJ2pvdXJuYWxUYWInXSk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVBhZ2VUdXJuKCk7XG4gICAgdGhpcy5zdGF0ZS5qb3VybmFsT3BlbiA9IHRydWU7XG4gICAgaWYgKHRhYikgdGhpcy5zdGF0ZS5qb3VybmFsVGFiID0gdGFiO1xuICAgIHRoaXMuc3RhdGUudW5yZWFkSm91cm5hbENvdW50ID0gMDtcbiAgICB0aGlzLnVpLnJlbmRlcih0aGlzLnN0YXRlLCB0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyBjbG9zZUpvdXJuYWwoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5UGFnZVR1cm4oKTtcbiAgICB0aGlzLnN0YXRlLmpvdXJuYWxPcGVuID0gZmFsc2U7XG4gICAgdGhpcy51aS5yZW5kZXIodGhpcy5zdGF0ZSwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHNldEJhbm5lcih0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnN0YXR1c0Jhbm5lciA9IHRleHQ7XG4gICAgaWYgKHRoaXMuYmFubmVyVGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5iYW5uZXJUaW1lcik7XG4gICAgfVxuICAgIHRoaXMuYmFubmVyVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnN0YXRlLnN0YXR1c0Jhbm5lciA9ICcnO1xuICAgICAgdGhpcy51aS5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gICAgfSwgNDYwMCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZU1hcFN0YWdlQ2xpY2soc3RhZ2VJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVNaW5pZ2FtZSB8fCB0aGlzLnN0YXRlLmpvdXJuYWxPcGVuKSByZXR1cm47XG4gICAgaWYgKHN0YWdlSW5kZXggPT09IHRoaXMuc3RhdGUuc3RhZ2VJbmRleCArIDEgJiYgdGhpcy5zdGF0ZS5zdGFnZUNvbXBsZXRlZCkge1xuICAgICAgdGhpcy5hZHZhbmNlVG9OZXh0U3RhZ2UoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVRvTmV4dFN0YWdlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8ICF0aGlzLnN0YXRlLnN0YWdlQ29tcGxldGVkIHx8IHRoaXMuc3RhdGUuYWN0aXZlTWluaWdhbWUpIHJldHVybjtcbiAgICBjb25zdCBuZXh0SWR4ID0gdGhpcy5zdGF0ZS5zdGFnZUluZGV4ICsgMTtcbiAgICBjb25zdCBuZXh0U3RhZ2UgPSBFWFBFRElUSU9OX1NUQUdFU1tuZXh0SWR4XTtcbiAgICBpZiAoIW5leHRTdGFnZSkgcmV0dXJuO1xuXG4gICAgdGhpcy5hdWRpby5wbGF5UGFkZGxlU3BsYXNoKCk7XG5cbiAgICBsZXQgZGF5c0Nvc3QgPSBuZXh0U3RhZ2UudHJhdmVsRGF5cztcbiAgICBpZiAodGhpcy5zdGF0ZS5oYXNMb2NhbEd1aWRlKSB7XG4gICAgICBkYXlzQ29zdCA9IE1hdGgubWF4KDYsIGRheXNDb3N0IC0gMyk7XG4gICAgfVxuICAgIGlmIChuZXh0U3RhZ2UudHJhbnNwb3J0ID09PSAnaG9yc2UnKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5ob3JzZXMgPj0gNCkge1xuICAgICAgICBkYXlzQ29zdCA9IE1hdGgubWF4KDcsIGRheXNDb3N0IC0gNCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkYXlzQ29zdCArPSAxMDtcbiAgICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLm1vcmFsZSAtIDEyKTtcbiAgICAgICAgdGhpcy5zZXRCYW5uZXIoJ0hhdWxpbmcgcGFja3Mgb3ZlciB0aGUgbW91bnRhaW4gcGFzcyB3aXRob3V0IHdpbnRlciBob3JzZXMgZXhoYXVzdHMgdGhlIGNyZXchJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcmF0aW9uc0Nvc3QgPSBNYXRoLm1heCg0LCBNYXRoLnJvdW5kKGRheXNDb3N0ICogMC40MikpO1xuICAgIHRoaXMuc3RhdGUuZGF5ICs9IGRheXNDb3N0O1xuICAgIHRoaXMuc3RhdGUucmF0aW9ucyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUucmF0aW9ucyAtIHJhdGlvbnNDb3N0KTtcbiAgICB0aGlzLnN0YXRlLnN0YWdlSW5kZXggPSBuZXh0SWR4O1xuICAgIHRoaXMuc3RhdGUudHJhbnNwb3J0ID0gbmV4dFN0YWdlLnRyYW5zcG9ydDtcbiAgICB0aGlzLnN0YXRlLnBsYXllciA9IHsgeDogbmV4dFN0YWdlLngsIHk6IG5leHRTdGFnZS55IH07XG4gICAgdGhpcy5zdGF0ZS5jaGFydGVkU3RhZ2VzLnB1c2gobmV4dFN0YWdlLmlkKTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDYwO1xuICAgIHRoaXMuc3RhdGUudW5yZWFkSm91cm5hbENvdW50ICs9IDE7XG5cbiAgICAvLyBDaGVjayBCaXR0ZXJyb290IFNub3cgV2luZG93IGF0IFN0YWdlIDcgKEJpdHRlcnJvb3QgQ3Jlc3QpXG4gICAgaWYgKG5leHRTdGFnZS5pZCA9PT0gJ2JpdHRlcnJvb3RfY3Jlc3QnICYmIHRoaXMuc3RhdGUuZGF5ID4gU05PV19ERUFETElORV9EQVkpIHtcbiAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKFxuICAgICAgICAnRWFybHkgd2ludGVyIGJsaXp6YXJkcyBzZWFsZWQgdGhlIEJpdHRlcnJvb3QgTW91bnRhaW5zIGJlZm9yZSBvdXIgZXhwZWRpdGlvbiBjcm9zc2VkIHRoZSBDb250aW5lbnRhbCBEaXZpZGUuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBSYXRpb25zIC8gTW9yYWxlIGZhaWx1cmVcbiAgICBpZiAodGhpcy5jaGVja0ZhaWx1cmVDb25kaXRpb25zKCkpIHJldHVybjtcblxuICAgIC8vIENoZWNrIFBhY2lmaWMgVmljdG9yeVxuICAgIGlmIChuZXh0U3RhZ2UuZXZlbnRUeXBlID09PSAncGFjaWZpYycpIHtcbiAgICAgIHRoaXMuc3RhdGUuc3RhZ2VDb21wbGV0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPVxuICAgICAgICB0aGlzLnN0YXRlLmpvdXJuYWxBY2N1cmFjeSAqIDQgK1xuICAgICAgICB0aGlzLnN0YXRlLnRydXN0ICogMiArXG4gICAgICAgIHRoaXMuc3RhdGUucmF0aW9ucyAqIDMgK1xuICAgICAgICB0aGlzLnN0YXRlLm1vcmFsZSAqIDI7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuYXVkaW8ucGxheVZpY3RvcnlGYW5mYXJlKCk7XG4gICAgICB0aGlzLnN5bmNBbGwoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUcmlnZ2VyIHN0YWdlLXNwZWNpZmljIGhhemFyZHMgb3IgcmVxdWlyZW1lbnRzXG4gICAgaWYgKG5leHRTdGFnZS5ldmVudFR5cGUgPT09ICdmbG9vZCcpIHtcbiAgICAgIHRoaXMuc3RhdGUuc3RhZ2VDb21wbGV0ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhcnRNaW5pZ2FtZSgnZmxvb2QnKTtcbiAgICAgIHRoaXMuc2V0QmFubmVyKCdTdWRkZW4gU3ByaW5nIEZsb29kISBUYXAgdGhlIGZsb2F0aW5nIGNyYXRlcyB0byBzZWN1cmUgb3VyIHJhdGlvbnMgJiBjYW5vZXMhJyk7XG4gICAgfSBlbHNlIGlmIChuZXh0U3RhZ2UuZXZlbnRUeXBlID09PSAnaW5zZWN0cycpIHtcbiAgICAgIHRoaXMuc3RhdGUuc3RhZ2VDb21wbGV0ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhcnRNaW5pZ2FtZSgnaW5zZWN0cycpO1xuICAgICAgdGhpcy5zZXRCYW5uZXIoJ1N3YXJtcyBvZiBiaXRpbmcgcml2ZXIgaW5zZWN0cyEgVGFwIHRoZSBzd2FybXMgdG8gZGlzcGVyc2UgdGhlbSBvciBsaWdodCBzYWdlIHNtdWRnZS4nKTtcbiAgICB9IGVsc2UgaWYgKG5leHRTdGFnZS5mb3JrQnJhbmNoZXMgJiYgbmV4dFN0YWdlLmZvcmtCcmFuY2hlcy5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLnN0YXRlLnN0YWdlQ29tcGxldGVkID0gZmFsc2U7XG4gICAgICB0aGlzLnNldEJhbm5lcihgUmVhY2hlZCAke25leHRTdGFnZS5uYW1lfS4gSW5zcGVjdCB0aGUgaHlkcm9sb2dpY2FsIGNsdWVzIHRvIGNob29zZSB0aGUgbWFpbnN0ZW0uYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUuc3RhZ2VDb21wbGV0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zZXRCYW5uZXIoYEFycml2ZWQgYXQgJHtuZXh0U3RhZ2UubmFtZX0gKCR7ZGF5c0Nvc3R9IGRheXMsIC0ke3JhdGlvbnNDb3N0fSByYXRpb25zKS5gKTtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hvb3NlRm9yayhicmFuY2g6IEZvcmtCcmFuY2gpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFnZSA9IEVYUEVESVRJT05fU1RBR0VTW3RoaXMuc3RhdGUuc3RhZ2VJbmRleF07XG4gICAgaWYgKCFzdGFnZSkgcmV0dXJuO1xuXG4gICAgaWYgKGJyYW5jaC5pc01haW5zdGVtKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlEaXNjb3ZlcnlDaGltZSgpO1xuICAgICAgdGhpcy5zdGF0ZS5qb3VybmFsQWNjdXJhY3kgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuam91cm5hbEFjY3VyYWN5ICsgOSk7XG4gICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyA2KTtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gOTA7XG4gICAgICB0aGlzLnN0YXRlLmZvcmtSZXNvbHZlZEF0U3RhZ2Vbc3RhZ2UuaWRdID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhdGUuc3RhZ2VDb21wbGV0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zZXRCYW5uZXIoYnJhbmNoLm91dGNvbWVUZXh0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2V0YmFjaygpO1xuICAgICAgdGhpcy5zdGF0ZS5kYXkgKz0gYnJhbmNoLndyb25nUGVuYWx0eURheXM7XG4gICAgICB0aGlzLnN0YXRlLnJhdGlvbnMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnJhdGlvbnMgLSBicmFuY2gud3JvbmdQZW5hbHR5UmF0aW9ucyk7XG4gICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUubW9yYWxlIC0gOCk7XG4gICAgICB0aGlzLnN0YXRlLmpvdXJuYWxBY2N1cmFjeSA9IE1hdGgubWF4KDIwLCB0aGlzLnN0YXRlLmpvdXJuYWxBY2N1cmFjeSAtIDQpO1xuICAgICAgdGhpcy5zdGF0ZS5mb3JrUmVzb2x2ZWRBdFN0YWdlW3N0YWdlLmlkXSA9IHRydWU7XG4gICAgICB0aGlzLnN0YXRlLnN0YWdlQ29tcGxldGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2V0QmFubmVyKGJyYW5jaC5vdXRjb21lVGV4dCk7XG4gICAgICBpZiAodGhpcy5jaGVja0ZhaWx1cmVDb25kaXRpb25zKCkpIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZVRyYWRlKG9mZmVyOiBUcmFkZU9mZmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUudHJhZGVzQ29tcGxldGVkW29mZmVyLmlkXSkgcmV0dXJuO1xuICAgIGlmIChvZmZlci5jb3N0VHlwZSA9PT0gJ2lyb24nKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5pcm9uVG9vbHMgPCBvZmZlci5jb3N0QW1vdW50KSByZXR1cm47XG4gICAgICB0aGlzLnN0YXRlLmlyb25Ub29scyAtPSBvZmZlci5jb3N0QW1vdW50O1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS50cmFkZUJlYWRzIDwgb2ZmZXIuY29zdEFtb3VudCkgcmV0dXJuO1xuICAgICAgdGhpcy5zdGF0ZS50cmFkZUJlYWRzIC09IG9mZmVyLmNvc3RBbW91bnQ7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS50cmFkZXNDb21wbGV0ZWRbb2ZmZXIuaWRdID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLnRydXN0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnRydXN0ICsgMTApO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gNTU7XG4gICAgdGhpcy5hdWRpby5wbGF5RGlzY292ZXJ5Q2hpbWUoKTtcblxuICAgIGlmIChvZmZlci5yZXdhcmRUeXBlID09PSAnaG9yc2VzJykge1xuICAgICAgdGhpcy5zdGF0ZS5ob3JzZXMgKz0gb2ZmZXIucmV3YXJkQW1vdW50O1xuICAgICAgdGhpcy5zdGF0ZS5saXZlcyA9IE1hdGgubWF4KHRoaXMuc3RhdGUuY2Fub2VzLCB0aGlzLnN0YXRlLmhvcnNlcyk7XG4gICAgICB0aGlzLnN0YXRlLnRyYW5zcG9ydCA9ICdob3JzZSc7XG4gICAgICB0aGlzLnNldEJhbm5lcihgVHJhZGVkIHBlYWNlZnVsbHkgZm9yICR7b2ZmZXIucmV3YXJkQW1vdW50fSBzdHVyZHkgd2ludGVyIGhvcnNlcyFgKTtcbiAgICB9IGVsc2UgaWYgKG9mZmVyLnJld2FyZFR5cGUgPT09ICdndWlkZScpIHtcbiAgICAgIHRoaXMuc3RhdGUuaGFzTG9jYWxHdWlkZSA9IHRydWU7XG4gICAgICB0aGlzLnN0YXRlLmpvdXJuYWxBY2N1cmFjeSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5qb3VybmFsQWNjdXJhY3kgKyA2KTtcbiAgICAgIHRoaXMuc2V0QmFubmVyKCdBIHNraWxsZWQgbG9jYWwgZ3VpZGUgam9pbnMgb3VyIHBhcnR5LCBzcGVlZGluZyB0cmF2ZWwgYW5kIHNoYXJwZW5pbmcgb3VyIG1hcHMhJyk7XG4gICAgfSBlbHNlIGlmIChvZmZlci5yZXdhcmRUeXBlID09PSAncmF0aW9ucycpIHtcbiAgICAgIHRoaXMuc3RhdGUucmF0aW9ucyArPSBvZmZlci5yZXdhcmRBbW91bnQ7XG4gICAgICB0aGlzLnNldEJhbm5lcihgQWRkZWQgKyR7b2ZmZXIucmV3YXJkQW1vdW50fSBkYXlzIG9mIHByb3Zpc2lvbnMgdG8gb3VyIHBhY2tzLmApO1xuICAgIH1cblxuICAgIHRoaXMuc3luY0FsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaGFyZUNhbXBmaXJlKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YWdlID0gRVhQRURJVElPTl9TVEFHRVNbdGhpcy5zdGF0ZS5zdGFnZUluZGV4XTtcbiAgICBpZiAoIXN0YWdlIHx8IHRoaXMuc3RhdGUuY2FtcGZpcmVTaGFyZWRBdFN0YWdlW3N0YWdlLmlkXSkgcmV0dXJuO1xuXG4gICAgdGhpcy5hdWRpby5wbGF5Q2FtcGZpcmUoKTtcbiAgICB0aGlzLnN0YXRlLmNhbXBmaXJlU2hhcmVkQXRTdGFnZVtzdGFnZS5pZF0gPSB0cnVlO1xuICAgIHRoaXMuc3RhdGUucmF0aW9ucyA9IE1hdGgubWF4KDEsIHRoaXMuc3RhdGUucmF0aW9ucyAtIDIpO1xuICAgIHRoaXMuc3RhdGUudHJ1c3QgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUudHJ1c3QgKyAxNik7XG4gICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgMTQpO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gNTA7XG4gICAgdGhpcy5zZXRCYW5uZXIoc3RhZ2UuY2FtcGZpcmVTdG9yeSA/PyAnU2hhcmVkIGEgd2FybSBjZXJlbW9uaWFsIG1lYWwgYXJvdW5kIHRoZSBmaXJlICgrMTYgVHJ1c3QsICsxNCUgTW9yYWxlKS4nKTtcbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgcHJlc3NGbG9yYShmbG9yYUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3RhdGUuYm90YW5pY2Fscy5maW5kKChiKSA9PiBiLmlkID09PSBmbG9yYUlkKTtcbiAgICBpZiAoIWVudHJ5IHx8IGVudHJ5LmNvbGxlY3RlZCkgcmV0dXJuO1xuXG4gICAgdGhpcy5hdWRpby5wbGF5UXVpbGxTa2V0Y2goKTtcbiAgICBlbnRyeS5jb2xsZWN0ZWQgPSB0cnVlO1xuICAgIHRoaXMuc3RhdGUuam91cm5hbEFjY3VyYWN5ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmpvdXJuYWxBY2N1cmFjeSArIDcpO1xuICAgIHRoaXMuc3RhdGUubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLm1vcmFsZSArIDQpO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gNjU7XG4gICAgdGhpcy5zdGF0ZS51bnJlYWRKb3VybmFsQ291bnQgKz0gMTtcbiAgICB0aGlzLnNldEJhbm5lcihgUHJlc3NlZCAke2VudHJ5LmNvbW1vbk5hbWV9ICgke2VudHJ5LmxhdGluTmFtZX0pIGludG8gdGhlIEZpZWxkIEpvdXJuYWwhYCk7XG4gICAgdGhpcy5zeW5jQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIHNrZXRjaFdpbGRsaWZlKHdpbGRsaWZlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5zdGF0ZS53aWxkbGlmZS5maW5kKCh3KSA9PiB3LmlkID09PSB3aWxkbGlmZUlkKTtcbiAgICBpZiAoIWVudHJ5IHx8IGVudHJ5LnNrZXRjaGVkKSByZXR1cm47XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbFNrZXRjaCgpO1xuICAgIGVudHJ5LnNrZXRjaGVkID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLmpvdXJuYWxBY2N1cmFjeSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5qb3VybmFsQWNjdXJhY3kgKyA4KTtcbiAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyA1KTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDc1O1xuICAgIHRoaXMuc3RhdGUudW5yZWFkSm91cm5hbENvdW50ICs9IDE7XG4gICAgdGhpcy5zZXRCYW5uZXIoYFNrZXRjaGVkICR7ZW50cnkuY29tbW9uTmFtZX0gaW50byB5b3VyIFdpbGRsaWZlIExlZGdlciFgKTtcbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRNaW5pZ2FtZSh0eXBlOiAnZmxvb2QnIHwgJ2luc2VjdHMnIHwgJ3NrZXRjaF9yb2RlbnQnIHwgJ2NlbGVzdGlhbCcpOiB2b2lkIHtcbiAgICBpZiAodHlwZSA9PT0gJ2Zsb29kJykge1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVNaW5pZ2FtZSA9IHtcbiAgICAgICAgdHlwZTogJ2Zsb29kJyxcbiAgICAgICAgdGl0bGU6ICdTdWRkZW4gU3ByaW5nIEZsb29kIScsXG4gICAgICAgIGluc3RydWN0aW9uOiAnVGFwIHRoZSA1IGRyaWZ0aW5nIHN1cHBseSBjcmF0ZXMgb24gdGhlIHJpdmVyIGJlZm9yZSBmbG9vZHdhdGVycyBzd2VlcCB0aGVtIGF3YXkuJyxcbiAgICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICAgIHRhcmdldDogNSxcbiAgICAgICAgdGltZVJlbWFpbmluZzogMTQsXG4gICAgICAgIG1heFRpbWU6IDE0LFxuICAgICAgfTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdpbnNlY3RzJykge1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVNaW5pZ2FtZSA9IHtcbiAgICAgICAgdHlwZTogJ2luc2VjdHMnLFxuICAgICAgICB0aXRsZTogJ0JpdGluZyBJbnNlY3QgU3dhcm0hJyxcbiAgICAgICAgaW5zdHJ1Y3Rpb246ICdUYXAgYWxsIDUgYnV6emluZyBzd2FybXMgb24gdGhlIG1hcCB0byBkaXNwZXJzZSB0aGVtLCBvciBidXJuIHNhZ2Ugc211ZGdlLicsXG4gICAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgICB0YXJnZXQ6IDUsXG4gICAgICAgIHRpbWVSZW1haW5pbmc6IDE0LFxuICAgICAgICBtYXhUaW1lOiAxNCxcbiAgICAgIH07XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSAnc2tldGNoX3JvZGVudCcpIHtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlTWluaWdhbWUgPSB7XG4gICAgICAgIHR5cGU6ICdza2V0Y2hfcm9kZW50JyxcbiAgICAgICAgdGl0bGU6ICdTa2V0Y2ggdGhlIEJ1cnJvd2luZyBQcmFpcmllIERvZycsXG4gICAgICAgIGluc3RydWN0aW9uOiAnVGFwIHRoZSBlbHVzaXZlIHByYWlyaWUgZG9nIDMgdGltZXMgYWxvbmcgdGhlIG11ZGR5IGJhbmsgdG8gY29tcGxldGUgeW91ciBza2V0Y2ghJyxcbiAgICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICAgIHRhcmdldDogMyxcbiAgICAgICAgdGltZVJlbWFpbmluZzogMTUsXG4gICAgICAgIG1heFRpbWU6IDE1LFxuICAgICAgfTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdjZWxlc3RpYWwnKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDb21wYXNzQ2xpY2soKTtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlTWluaWdhbWUgPSB7XG4gICAgICAgIHR5cGU6ICdjZWxlc3RpYWwnLFxuICAgICAgICB0aXRsZTogJ0NlbGVzdGlhbCBTZXh0YW50IFJlYWRpbmcnLFxuICAgICAgICBpbnN0cnVjdGlvbjogJ0FsaWduIHRoZSBicmFzcyB2ZXJuaWVyIHdpdGggdGhlIHRhcmdldCBsYXRpdHVkZS4nLFxuICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgdGFyZ2V0OiAxLFxuICAgICAgICB0aW1lUmVtYWluaW5nOiA5OSxcbiAgICAgICAgbWF4VGltZTogOTksXG4gICAgICB9O1xuICAgIH1cbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTWluaWdhbWVIaXQoa2luZDogJ2NyYXRlJyB8ICdpbnNlY3QnIHwgJ3JvZGVudCcpOiB2b2lkIHtcbiAgICBjb25zdCBtZyA9IHRoaXMuc3RhdGUuYWN0aXZlTWluaWdhbWU7XG4gICAgaWYgKCFtZykgcmV0dXJuO1xuXG4gICAgaWYgKGtpbmQgPT09ICdjcmF0ZScgJiYgbWcudHlwZSA9PT0gJ2Zsb29kJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5UGFkZGxlU3BsYXNoKCk7XG4gICAgICBtZy5wcm9ncmVzcyArPSAxO1xuICAgICAgaWYgKG1nLnByb2dyZXNzID49IG1nLnRhcmdldCkge1xuICAgICAgICB0aGlzLmZpbmlzaE1pbmlnYW1lKHRydWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy51aS5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kID09PSAnaW5zZWN0JyAmJiBtZy50eXBlID09PSAnaW5zZWN0cycpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNvbXBhc3NDbGljaygpO1xuICAgICAgbWcucHJvZ3Jlc3MgKz0gMTtcbiAgICAgIGlmIChtZy5wcm9ncmVzcyA+PSBtZy50YXJnZXQpIHtcbiAgICAgICAgdGhpcy5maW5pc2hNaW5pZ2FtZSh0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMudWkucmVuZGVyKHRoaXMuc3RhdGUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ3JvZGVudCcgJiYgbWcudHlwZSA9PT0gJ3NrZXRjaF9yb2RlbnQnKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbFNrZXRjaCgpO1xuICAgICAgbWcucHJvZ3Jlc3MgKz0gMTtcbiAgICAgIGlmIChtZy5wcm9ncmVzcyA+PSBtZy50YXJnZXQpIHtcbiAgICAgICAgdGhpcy5maW5pc2hNaW5pZ2FtZSh0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMudWkucmVuZGVyKHRoaXMuc3RhdGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2tpcEluc2VjdHNXaXRoU21va2UoKTogdm9pZCB7XG4gICAgY29uc3QgbWcgPSB0aGlzLnN0YXRlLmFjdGl2ZU1pbmlnYW1lO1xuICAgIGlmICghbWcgfHwgbWcudHlwZSAhPT0gJ2luc2VjdHMnKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5Q2FtcGZpcmUoKTtcbiAgICB0aGlzLnN0YXRlLmRheSArPSAxO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlTWluaWdhbWUgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUuc3RhZ2VDb21wbGV0ZWQgPSB0cnVlO1xuICAgIHRoaXMuc2V0QmFubmVyKCdUaGljayBzYWdlIHNtdWRnZSBmaXJlcyBkcml2ZSBvZmYgdGhlIGduYXRzICgrMSBkYXksIGNyZXcgbW9yYWxlIHNwYXJlZCEpLicpO1xuICAgIHRoaXMuc3luY0FsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wbGV0ZUNlbGVzdGlhbChhY2N1cmFjeUJvbnVzOiBudW1iZXIsIHJlYWRpbmdMYXQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHN0YWdlID0gRVhQRURJVElPTl9TVEFHRVNbdGhpcy5zdGF0ZS5zdGFnZUluZGV4XTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlEaXNjb3ZlcnlDaGltZSgpO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlTWluaWdhbWUgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUuam91cm5hbEFjY3VyYWN5ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmpvdXJuYWxBY2N1cmFjeSArIGFjY3VyYWN5Qm9udXMpO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gYWNjdXJhY3lCb251cyAqIDY7XG4gICAgdGhpcy5zdGF0ZS51bnJlYWRKb3VybmFsQ291bnQgKz0gMTtcbiAgICB0aGlzLnN0YXRlLmNlbGVzdGlhbFJlYWRpbmdzLnB1c2goe1xuICAgICAgc3RhZ2VOYW1lOiBzdGFnZS5uYW1lLFxuICAgICAgc3Rhck5hbWU6IHN0YWdlLmNlbGVzdGlhbFN0YXJOYW1lID8/ICdQb2xhcmlzJyxcbiAgICAgIGxhdGl0dWRlOiByZWFkaW5nTGF0LFxuICAgICAgYWNjdXJhY3lCb251cyxcbiAgICB9KTtcbiAgICB0aGlzLnNldEJhbm5lcihgTG9nZ2VkIGNlbGVzdGlhbCBmaXggJHtyZWFkaW5nTGF0fSAoKyR7YWNjdXJhY3lCb251c30lIE1hcCBBY2N1cmFjeSkuYCk7XG4gICAgdGhpcy5zeW5jQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIHN0ZXBNaW5pZ2FtZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbWcgPSB0aGlzLnN0YXRlLmFjdGl2ZU1pbmlnYW1lO1xuICAgIGlmICghbWcgfHwgbWcudHlwZSA9PT0gJ2NlbGVzdGlhbCcpIHJldHVybjtcbiAgICBtZy50aW1lUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgbWcudGltZVJlbWFpbmluZyAtIGR0KTtcbiAgICBpZiAobWcudGltZVJlbWFpbmluZyA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaE1pbmlnYW1lKGZhbHNlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy51aS5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hNaW5pZ2FtZShzdWNjZXNzOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgbWcgPSB0aGlzLnN0YXRlLmFjdGl2ZU1pbmlnYW1lO1xuICAgIGlmICghbWcpIHJldHVybjtcbiAgICBjb25zdCBtaXNzZWQgPSBNYXRoLm1heCgwLCBtZy50YXJnZXQgLSBtZy5wcm9ncmVzcyk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVNaW5pZ2FtZSA9IG51bGw7XG5cbiAgICBpZiAobWcudHlwZSA9PT0gJ2Zsb29kJykge1xuICAgICAgaWYgKHN1Y2Nlc3MpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5RGlzY292ZXJ5Q2hpbWUoKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgNSk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gODA7XG4gICAgICAgIHRoaXMuc2V0QmFubmVyKCdBbGwgc3VwcGx5IGNyYXRlcyBhbmQgY2Fub2VzIHNlY3VyZWQgYWdhaW5zdCB0aGUgc3ByaW5nIGZsb29kIScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2V0YmFjaygpO1xuICAgICAgICBjb25zdCBsb3N0UmF0aW9ucyA9IG1pc3NlZCAqIDM7XG4gICAgICAgIHRoaXMuc3RhdGUucmF0aW9ucyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUucmF0aW9ucyAtIGxvc3RSYXRpb25zKTtcbiAgICAgICAgaWYgKG1pc3NlZCA+PSAzICYmIHRoaXMuc3RhdGUuY2Fub2VzID4gMSkge1xuICAgICAgICAgIHRoaXMuc3RhdGUuY2Fub2VzIC09IDE7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5saXZlcyA9IE1hdGgubWF4KHRoaXMuc3RhdGUuY2Fub2VzLCB0aGlzLnN0YXRlLmhvcnNlcyk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zZXRCYW5uZXIoYEZsb29kd2F0ZXJzIHN3ZXB0IGF3YXkgJHttaXNzZWR9IGNyYXRlcyAoLSR7bG9zdFJhdGlvbnN9IHJhdGlvbnMpLiBOb3cgaW5zcGVjdCB0aGUgTWFyaWFzIEZvcmshYCk7XG4gICAgICB9XG4gICAgICAvLyBGb3JrIHN0aWxsIG5lZWRzIHJlc29sdXRpb24gb24gTWFyaWFzIHN0YWdlXG4gICAgICB0aGlzLnN0YXRlLnN0YWdlQ29tcGxldGVkID0gISF0aGlzLnN0YXRlLmZvcmtSZXNvbHZlZEF0U3RhZ2VbRVhQRURJVElPTl9TVEFHRVNbdGhpcy5zdGF0ZS5zdGFnZUluZGV4XS5pZF07XG4gICAgfSBlbHNlIGlmIChtZy50eXBlID09PSAnaW5zZWN0cycpIHtcbiAgICAgIGlmIChzdWNjZXNzKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheURpc2NvdmVyeUNoaW1lKCk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gNzA7XG4gICAgICAgIHRoaXMuc2V0QmFubmVyKCdTd2FybXMgZGlzcGVyc2VkISBDcmV3IG1vcmFsZSBob2xkcyBzdGVhZHkgYXQgR3JlYXQgRmFsbHMuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZXRiYWNrKCk7XG4gICAgICAgIGNvbnN0IG1vcmFsZUxvc3MgPSBtaXNzZWQgKiA0O1xuICAgICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUubW9yYWxlIC0gbW9yYWxlTG9zcyk7XG4gICAgICAgIHRoaXMuc2V0QmFubmVyKGBCaXRpbmcgaW5zZWN0cyBleGhhdXN0ZWQgdGhlIGNyZXcgKC0ke21vcmFsZUxvc3N9JSBtb3JhbGUpLmApO1xuICAgICAgfVxuICAgICAgdGhpcy5zdGF0ZS5zdGFnZUNvbXBsZXRlZCA9IHRydWU7XG4gICAgfSBlbHNlIGlmIChtZy50eXBlID09PSAnc2tldGNoX3JvZGVudCcpIHtcbiAgICAgIGlmIChzdWNjZXNzKSB7XG4gICAgICAgIHRoaXMuc2tldGNoV2lsZGxpZmUoJ3ByYWlyaWVfZG9nJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZXRiYWNrKCk7XG4gICAgICAgIHRoaXMuc2V0QmFubmVyKCdUaGUgcHJhaXJpZSBkb2cgZHVja2VkIGRlZXAgaW50byBpdHMgYnVycm93IFx1MjAxNCB0cnkgc2tldGNoaW5nIGFnYWluIG9yIGNvbnRpbnVlIHVwcml2ZXIuJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmNoZWNrRmFpbHVyZUNvbmRpdGlvbnMoKSkge1xuICAgICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0ZhaWx1cmVDb25kaXRpb25zKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnJhdGlvbnMgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoJ091ciBleHBlZGl0aW9uIGV4aGF1c3RlZCBpdHMgbGFzdCByYXRpb25zIGZhciBmcm9tIHRoZSBQYWNpZmljIENvYXN0LicpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLm1vcmFsZSA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcignRXhoYXVzdGlvbiBhbmQgbG93IHNwaXJpdHMgZm9yY2VkIHRoZSBleHBlZGl0aW9uIHRvIHR1cm4gYmFjayB0b3dhcmQgU3QuIExvdWlzLicpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckdhbWVPdmVyKHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2V0YmFjaygpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLmZhaWx1cmVSZWFzb24gPSByZWFzb247XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVNaW5pZ2FtZSA9IG51bGw7XG4gICAgdGhpcy5zeW5jQWxsKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNBbGwoKTogdm9pZCB7XG4gICAgdGhpcy5tYXBTY2VuZT8uc3luY1N0YXRlKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMudWkucmVuZGVyKHRoaXMuc3RhdGUsIHRydWUpO1xuICB9XG59XG5cbmNvbnN0IGFwcCA9IG5ldyBDaGFydGluZ1RoZURpdmlkZUFwcCgpO1xudm9pZCBhcHAuYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEV4cGVkaXRpb25BdWRpbyB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBiZ21Mb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zMixcbiAgICAgIHNmeFZvbHVtZTogMC41NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY2hhcnRpbmdfdGhlX2RpdmlkZV9tdXRlJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNTUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICB3aWxkZXJuZXNzOiAnYXNzZXRzL2F1ZGlvL3dpbGRlcm5lc3NfYmdtLm1wMycsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuYmdtTG9hZGVkID0gcmVzdWx0LmxvYWRlZC5pbmNsdWRlcygnd2lsZGVybmVzcycpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5iZ21Mb2FkZWQgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICh0aGlzLmJnbUxvYWRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCd3aWxkZXJuZXNzJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRDdHgoKTogeyBjdHg6IEF1ZGlvQ29udGV4dDsgb3V0OiBHYWluTm9kZSB9IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm4gbnVsbDtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5hdWRpby5jb250ZXh0IHx8ICF0aGlzLmF1ZGlvLnNmeEdhaW4pIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGN0eDogdGhpcy5hdWRpby5jb250ZXh0LCBvdXQ6IHRoaXMuYXVkaW8uc2Z4R2FpbiB9O1xuICB9XG5cbiAgLyoqIENyaXNwIHBhcmNobWVudCBwYWdlIHR1cm4gKi9cbiAgcGxheVBhZ2VUdXJuKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghZykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGc7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IGxlbiA9IE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiAwLjE2KTtcbiAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgY29uc3QgdCA9IGkgLyBsZW47XG4gICAgICBkYXRhW2ldID0gKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBNYXRoLnNpbih0ICogTWF0aC5QSSkgKiAwLjQ1O1xuICAgIH1cbiAgICBjb25zdCBzcmMgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgc3JjLmJ1ZmZlciA9IGJ1ZjtcblxuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxNjAwLCBub3cpO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgzMjAwLCBub3cgKyAwLjE0KTtcbiAgICBmaWx0ZXIuUS52YWx1ZSA9IDEuNDtcblxuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjMyLCBub3cgKyAwLjA0KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4xNik7XG5cbiAgICBzcmMuY29ubmVjdChmaWx0ZXIpLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgIHNyYy5zdGFydChub3cpO1xuICB9XG5cbiAgLyoqIERyeSBxdWlsbCBuaWIgc2NyYXRjaGluZyBhY3Jvc3MgbGluZW4gcGFyY2htZW50ICovXG4gIHBsYXlRdWlsbFNrZXRjaCgpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWcpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBnO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBmb3IgKGxldCBzdHJva2UgPSAwOyBzdHJva2UgPCAyOyBzdHJva2UrKykge1xuICAgICAgY29uc3Qgc3RhcnQgPSBub3cgKyBzdHJva2UgKiAwLjA4NTtcbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiAwLjA3KTtcbiAgICAgIGNvbnN0IGJ1ZiA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgbGVuLCBjdHguc2FtcGxlUmF0ZSk7XG4gICAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICBjb25zdCBlbnYgPSBNYXRoLnNpbigoaSAvIGxlbikgKiBNYXRoLlBJKTtcbiAgICAgICAgZGF0YVtpXSA9IChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogZW52ICogMC4zODtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNyYy5idWZmZXIgPSBidWY7XG5cbiAgICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICAgIGZpbHRlci50eXBlID0gJ2hpZ2hwYXNzJztcbiAgICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMjQwMCArIHN0cm9rZSAqIDQwMCwgc3RhcnQpO1xuXG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjI0LCBzdGFydCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQgKyAwLjA3KTtcblxuICAgICAgc3JjLmNvbm5lY3QoZmlsdGVyKS5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICAgIHNyYy5zdGFydChzdGFydCk7XG4gICAgfVxuICB9XG5cbiAgLyoqIEdlbnRsZSB3b29kZW4gY2Fub2UgcGFkZGxlIGRpcCAmIHNwbGFzaCAqL1xuICBwbGF5UGFkZGxlU3BsYXNoKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghZykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGc7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IGxlbiA9IE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiAwLjI0KTtcbiAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgY29uc3QgdCA9IGkgLyBsZW47XG4gICAgICBkYXRhW2ldID0gKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBNYXRoLnBvdygxIC0gdCwgMS41KSAqIDAuNTtcbiAgICB9XG4gICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIHNyYy5idWZmZXIgPSBidWY7XG5cbiAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg5NTAsIG5vdyk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDI4MCwgbm93ICsgMC4yMik7XG5cbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4zMiwgbm93KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4yNCk7XG5cbiAgICBzcmMuY29ubmVjdChmaWx0ZXIpLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgIHNyYy5zdGFydChub3cpO1xuICB9XG5cbiAgLyoqIFdhcm0gY2FtcGZpcmUgY3JhY2tsZSAmIGhlYXJ0aCBjaG9yZCAqL1xuICBwbGF5Q2FtcGZpcmUoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFnKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gZztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBTb2Z0IGVtYmVycyBjcmFja2xlIHBvcHNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgICAgY29uc3QgdCA9IG5vdyArIGkgKiAwLjA2NSArIE1hdGgucmFuZG9tKCkgKiAwLjAzO1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNzUwICsgTWF0aC5yYW5kb20oKSAqIDkwMCwgdCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMTgwLCB0ICsgMC4wMyk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE0LCB0KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4wMzUpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KHQpO1xuICAgICAgb3NjLnN0b3AodCArIDAuMDQpO1xuICAgIH1cblxuICAgIC8vIFdhcm0gYWNvdXN0aWMgZmlmdGhcbiAgICBbMjkzLjY2LCA0NDAuMF0uZm9yRWFjaCgoZnJlcSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIG5vdyArIGlkeCAqIDAuMDUpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGlkeCAqIDAuMDUpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTQsIG5vdyArIGlkeCAqIDAuMDUgKyAwLjA2KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjU1KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpZHggKiAwLjA1KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIDAuNTgpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqIFdhcm0gZGlzY292ZXJ5IG9yIHBlYWNlZnVsIHRyYWRlIGNoaW1lICovXG4gIHBsYXlEaXNjb3ZlcnlDaGltZSgpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWcpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBnO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBub3RlcyA9IFs1MjMuMjUsIDY1OS4yNSwgNzgzLjk5XTtcbiAgICBub3Rlcy5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCB0ID0gbm93ICsgaSAqIDAuMDc1O1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgdCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgdCk7XG4gICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xOCwgdCArIDAuMDIpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjM2KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjM4KTtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKiBCcmFzcyBjb21wYXNzIC8gc2V4dGFudCBjbGljayAqL1xuICBwbGF5Q29tcGFzc0NsaWNrKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghZykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGc7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxMTgwLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg1MjAsIG5vdyArIDAuMDQpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE4LCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjA0NSk7XG4gICAgb3NjLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMDUpO1xuICB9XG5cbiAgLyoqIENhdXRpb24gLyBzZXRiYWNrIHRvbmUgKi9cbiAgcGxheVNldGJhY2soKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFnKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gZztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgWzI0Ni45NCwgMTk2LjBdLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IHQgPSBub3cgKyBpICogMC4xMTtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnZhbHVlID0gNjAwO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xMiwgdCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMjQpO1xuICAgICAgb3NjLmNvbm5lY3QoZmlsdGVyKS5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjI2KTtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKiBQYWNpZmljIHZpY3RvcnkgZmFuZmFyZSAqL1xuICBwbGF5VmljdG9yeUZhbmZhcmUoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFnKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gZztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgbm90ZXMgPSBbMzkyLjAsIDQ5My44OCwgNTg3LjMzLCA3ODMuOTldO1xuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IHQgPSBub3cgKyBpICogMC4xMTtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMiwgdCArIDAuMDMpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjY1KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjY4KTtcbiAgICB9KTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEJvdGFuaWNhbEVudHJ5LCBTZWFzb24sIFN0YWdlRGVmaW5pdGlvbiwgV2lsZGxpZmVFbnRyeSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNOT1dfREVBRExJTkVfREFZID0gMTM1OyAvLyBMYXRlIFNlcHRlbWJlciBzbm93cyBjbG9zZSBCaXR0ZXJyb290IFBhc3NcblxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdEV4cGVkaXRpb25EYXRlKGRheTogbnVtYmVyKTogeyBsYWJlbDogc3RyaW5nOyBzZWFzb246IFNlYXNvbiB9IHtcbiAgLy8gRGF5IDEgPSBNYXkgMTQsIDE4MDRcbiAgY29uc3Qgc3RhcnRNcyA9IERhdGUuVVRDKDE4MDQsIDQsIDE0KTtcbiAgY29uc3QgY3VycmVudCA9IG5ldyBEYXRlKHN0YXJ0TXMgKyAoZGF5IC0gMSkgKiA4NjQwMDAwMCk7XG4gIGNvbnN0IG1vbnRocyA9IFtcbiAgICAnSmFuJywgJ0ZlYicsICdNYXInLCAnQXByJywgJ01heScsICdKdW4nLFxuICAgICdKdWwnLCAnQXVnJywgJ1NlcCcsICdPY3QnLCAnTm92JywgJ0RlYycsXG4gIF07XG4gIGNvbnN0IG1vbnRoSWR4ID0gY3VycmVudC5nZXRVVENNb250aCgpO1xuICBjb25zdCBsYWJlbCA9IGAke21vbnRoc1ttb250aElkeF19ICR7Y3VycmVudC5nZXRVVENEYXRlKCl9LCAke2N1cnJlbnQuZ2V0VVRDRnVsbFllYXIoKX1gO1xuICBsZXQgc2Vhc29uOiBTZWFzb24gPSAnU3ByaW5nJztcbiAgaWYgKG1vbnRoSWR4ID49IDUgJiYgbW9udGhJZHggPD0gNykgc2Vhc29uID0gJ1N1bW1lcic7XG4gIGVsc2UgaWYgKG1vbnRoSWR4ID49IDggJiYgbW9udGhJZHggPD0gMTApIHNlYXNvbiA9ICdBdXR1bW4nO1xuICBlbHNlIGlmIChtb250aElkeCA9PT0gMTEgfHwgbW9udGhJZHggPD0gMSkgc2Vhc29uID0gJ1dpbnRlcic7XG4gIHJldHVybiB7IGxhYmVsLCBzZWFzb24gfTtcbn1cblxuZXhwb3J0IGNvbnN0IElOSVRJQUxfQk9UQU5JQ0FMUzogQm90YW5pY2FsRW50cnlbXSA9IFtcbiAge1xuICAgIGlkOiAnY29uZWZsb3dlcicsXG4gICAgY29tbW9uTmFtZTogJ1ByYWlyaWUgQ29uZWZsb3dlciAmIFdpbGQgU2FnZScsXG4gICAgbGF0aW5OYW1lOiAnUmF0aWJpZGEgY29sdW1uaWZlcmEnLFxuICAgIGxvY2F0aW9uOiAnTG93ZXIgTWlzc291cmkgUml2ZXIgVmFsbGV5JyxcbiAgICBzcHJpdGVQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZmxvcmFfY29uZWZsb3dlci5wbmcnLFxuICAgIG5vdGVzOiAnR29sZGVuIGRyb29waW5nIHBldGFscyBhcm91bmQgYSBkYXJrIGNvbmljYWwgZGlzazsgcHJpemVkIGJ5IFBsYWlucyBoZWFsZXJzIGZvciBzb290aGluZyBpbmZ1c2lvbnMuJyxcbiAgICBjb2xsZWN0ZWQ6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiaXR0ZXJyb290JyxcbiAgICBjb21tb25OYW1lOiAnV2VzdGVybiBCaXR0ZXJyb290JyxcbiAgICBsYXRpbk5hbWU6ICdMZXdpc2lhIHJlZGl2aXZhJyxcbiAgICBsb2NhdGlvbjogJ0JpdHRlcnJvb3QgTW91bnRhaW4gTWVhZG93cycsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2JvdGFuaWNhbF9wbGF0ZS5wbmcnLFxuICAgIG5vdGVzOiAnUm9zZS1waW5rIGJsb3Nzb20gc3ByaW5naW5nIGZyb20gcm9ja3kgYWxwaW5lIHNvaWw7IGl0cyBzdGFyY2h5IHJvb3Qgc3VzdGFpbnMgbW91bnRhaW4gdHJhdmVsZXJzLicsXG4gICAgY29sbGVjdGVkOiBmYWxzZSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBJTklUSUFMX1dJTERMSUZFOiBXaWxkbGlmZUVudHJ5W10gPSBbXG4gIHtcbiAgICBpZDogJ3ByYWlyaWVfZG9nJyxcbiAgICBjb21tb25OYW1lOiAnQmxhY2stVGFpbGVkIFByYWlyaWUgRG9nJyxcbiAgICBsYXRpbk5hbWU6ICdDeW5vbXlzIGx1ZG92aWNpYW51cycsXG4gICAgbG9jYXRpb246ICdNdWRkeSBSaXZlcmJhbmtzIG9mIHRoZSBQbGFpbnMnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9wcmFpcmllX2RvZy5wbmcnLFxuICAgIG5vdGVzOiAnRWx1c2l2ZSBidXJyb3dpbmcgcm9kZW50IHRoYXQgYmFya3Mgc2hhcnAgYWxhcm1zIGJlZm9yZSBkaXZpbmcgZG93biBlYXJ0aGVuIHR1bm5lbHMgYWxvbmcgdGhlIGJhbmsuJyxcbiAgICBza2V0Y2hlZDogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JpZ2hvcm5fc2hlZXAnLFxuICAgIGNvbW1vbk5hbWU6ICdSb2NreSBNb3VudGFpbiBCaWdob3JuJyxcbiAgICBsYXRpbk5hbWU6ICdPdmlzIGNhbmFkZW5zaXMnLFxuICAgIGxvY2F0aW9uOiAnQml0dGVycm9vdCBDcmVzdCAmIERpdmlkZSBDbGlmZnMnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9iaWdob3JuX3NoZWVwLnBuZycsXG4gICAgbm90ZXM6ICdTdXJlLWZvb3RlZCBhbHBpbmUgcmFtIHdpdGggaGVhdnkgc3BpcmFsZWQgaG9ybnMsIG5hdmlnYXRpbmcgaWN5IHRhbHVzIHNsb3BlcyBhYm92ZSB0aGUgdGltYmVybGluZS4nLFxuICAgIHNrZXRjaGVkOiBmYWxzZSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBFWFBFRElUSU9OX1NUQUdFUzogU3RhZ2VEZWZpbml0aW9uW10gPSBbXG4gIHtcbiAgICBpZDogJ3N0X2xvdWlzJyxcbiAgICBpbmRleDogMCxcbiAgICBuYW1lOiAnU3QuIExvdWlzIFJpdmVyIENhbXAnLFxuICAgIHN1YnRpdGxlOiAnTG93ZXIgTWlzc291cmkgT3V0Zml0dGluZycsXG4gICAgeDogMTczMCxcbiAgICB5OiA4NTUsXG4gICAgdHJhdmVsRGF5czogMCxcbiAgICB0cmFuc3BvcnQ6ICdjYW5vZScsXG4gICAgZXZlbnRUeXBlOiAnZGVwYXJ0dXJlJyxcbiAgICBmbG9yYUlkOiAnY29uZWZsb3dlcicsXG4gICAgam91cm5hbEVudHJ5OiAnTWF5IDE4MDQgXHUyMDE0IER1Z291dCBjYW5vZXMgbG9hZGVkIHdpdGggaXJvbiB0b29scywgdHJhZGUgYmVhZHMsIHNleHRhbnQsIGFuZCBsZWF0aGVyIGZpZWxkIGpvdXJuYWxzLiBXZSBwdXNoIG5vcnRod2VzdCB1cCB0aGUgTWlzc291cmkgd2F0ZXJzaGVkLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BsYXR0ZV9mb3JrJyxcbiAgICBpbmRleDogMSxcbiAgICBuYW1lOiAnUGxhdHRlIENvbmZsdWVuY2UnLFxuICAgIHN1YnRpdGxlOiAnSHlkcm9sb2dpY2FsIEZvcmsgJiBNdWRkeSBCYW5rcycsXG4gICAgeDogMTc0NSxcbiAgICB5OiA2MjUsXG4gICAgdHJhdmVsRGF5czogMTQsXG4gICAgdHJhbnNwb3J0OiAnY2Fub2UnLFxuICAgIGV2ZW50VHlwZTogJ2ZvcmsnLFxuICAgIHdpbGRsaWZlSWQ6ICdwcmFpcmllX2RvZycsXG4gICAgam91cm5hbEVudHJ5OiAnQXQgdGhlIGJyb2FkIGNvbmZsdWVuY2Ugd2hlcmUgc2FuZGJhcnMgY2hva2UgdGhlIHdlc3Rlcm4gdHJpYnV0YXJ5LCBjYXJlZnVsIHNvdW5kaW5ncyByZXZlYWwgdGhlIHRydWUgbmF2aWdhYmxlIE1pc3NvdXJpIGNoYW5uZWwuJyxcbiAgICBmb3JrQnJhbmNoZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwbGF0dGVfd2VzdCcsXG4gICAgICAgIG5hbWU6ICdXZXN0IEJyYWlkZWQgQ2hhbm5lbCcsXG4gICAgICAgIGlzTWFpbnN0ZW06IGZhbHNlLFxuICAgICAgICBjbHVlczoge1xuICAgICAgICAgIGN1cnJlbnQ6ICdSYXBpZCBzdXJmYWNlIGVkZGllcywgb25seSBrbmVlLWRlZXAgYWNyb3NzIHNoaWZ0aW5nIHNob2FscycsXG4gICAgICAgICAgc2VkaW1lbnQ6ICdDb2Fyc2UgcGFsZSByaXZlciBzYW5kIHJvbGxpbmcgYWxvbmcgdGhlIGJlZCcsXG4gICAgICAgICAgdGVtcGVyYXR1cmU6ICdXYXJtLCBzdW4taGVhdGVkIHNoYWxsb3dzICg2OFx1MDBCMEYpJyxcbiAgICAgICAgICBhbmdsZTogJ0VudGVycyBzaGFycGx5IGZyb20gZHVlIHdlc3QgYXQgbmVhcmx5IDkwXHUwMEIwJyxcbiAgICAgICAgICBlY29sb2d5OiAnU3BhcnNlIHNhbmRiYXIgd2lsbG93cywgZmV3IGJlYXZlciBsb2RnZXMnLFxuICAgICAgICB9LFxuICAgICAgICBndWlkZUhpbnQ6ICdTYW5kYmFycyB0aGlzIHNoYWxsb3cgd2lsbCBncm91bmQgbG9hZGVkIGtlZWxib2F0cyB3aXRoaW4gYSBsZWFndWUuJyxcbiAgICAgICAgd3JvbmdQZW5hbHR5RGF5czogNyxcbiAgICAgICAgd3JvbmdQZW5hbHR5UmF0aW9uczogNixcbiAgICAgICAgb3V0Y29tZVRleHQ6ICdPdXIga2VlbHMgc2NyYXBlIGVuZGxlc3NseSBhY3Jvc3Mgc2hpZnRpbmcgc2FuZGJhcnMhIFdlIGxvc2UgNyBkYXlzIGFuZCA2IHJhdGlvbnMgcG9saW5nIGJhY2sgdG8gdGhlIG1haW4gY29uZmx1ZW5jZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtaXNzb3VyaV9ub3J0aCcsXG4gICAgICAgIG5hbWU6ICdOb3J0aHdlc3QgRGVlcCBDaGFubmVsJyxcbiAgICAgICAgaXNNYWluc3RlbTogdHJ1ZSxcbiAgICAgICAgY2x1ZXM6IHtcbiAgICAgICAgICBjdXJyZW50OiAnU3RlYWR5LCBkZWVwIGNlbnRyYWwgY3VycmVudCBjYXJyeWluZyBkcmlmdGVkIHRpbWJlcicsXG4gICAgICAgICAgc2VkaW1lbnQ6ICdGaW5lIGRhcmsgYWxsdXZpYWwgc2lsdCBzdXNwZW5kZWQgZXZlbmx5IGluIHRoZSBmbG93JyxcbiAgICAgICAgICB0ZW1wZXJhdHVyZTogJ0Nvb2xlciBkZWVwLWNoYW5uZWwgd2F0ZXIgKDU5XHUwMEIwRiknLFxuICAgICAgICAgIGFuZ2xlOiAnQ29udGludWVzIHRoZSBicm9hZCB2YWxsZXkgdHJlbmQgbm9ydGh3ZXN0d2FyZCcsXG4gICAgICAgICAgZWNvbG9neTogJ0RlbnNlIGNvdHRvbndvb2Qgc3RhbmRzIGFuZCBhY3RpdmUgYmVhdmVyIGN1dHRpbmdzJyxcbiAgICAgICAgfSxcbiAgICAgICAgZ3VpZGVIaW50OiAnQSBkZWVwIHRpbWJlci1jYXJyeWluZyBjaGFubmVsIHdpdGggY290dG9ud29vZHMgbWFya3MgdGhlIHRydWUgTWlzc291cmkgbWFpbnN0ZW0uJyxcbiAgICAgICAgd3JvbmdQZW5hbHR5RGF5czogMCxcbiAgICAgICAgd3JvbmdQZW5hbHR5UmF0aW9uczogMCxcbiAgICAgICAgb3V0Y29tZVRleHQ6ICdTb3VuZGluZ3MgaG9sZCBkZWVwIGFuZCBzdGVhZHkhIFlvdSBpbmsgdGhlIHRydWUgTWlzc291cmkgYmVuZCBjbGVhbmx5IGludG8geW91ciB3YXRlcnNoZWQgbGVkZ2VyLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BsYWluc192aWxsYWdlcycsXG4gICAgaW5kZXg6IDIsXG4gICAgbmFtZTogJ0tuaWZlIFJpdmVyIEVhcnRobG9kZ2VzJyxcbiAgICBzdWJ0aXRsZTogJ1BsYWlucyBEaXBsb21hY3kgJiBJbnRlcnByZXRlcicsXG4gICAgeDogMTY2NSxcbiAgICB5OiAzNjAsXG4gICAgdHJhdmVsRGF5czogMTgsXG4gICAgdHJhbnNwb3J0OiAnY2Fub2UnLFxuICAgIGV2ZW50VHlwZTogJ2RpcGxvbWFjeScsXG4gICAgam91cm5hbEVudHJ5OiAnUGxhaW5zIG5hdGlvbnMgd2VsY29tZSBvdXIgcGFydHkgYmVzaWRlIHRoZSBLbmlmZSBSaXZlci4gVGF5YSwgYSBza2lsbGVkIFNob3Nob25lIGludGVycHJldGVyLCBqb2lucyBvdXIgZXhwZWRpdGlvbiB0byBndWlkZSB1cyB0b3dhcmQgaGVyIG1vdW50YWluIGhvbWVsYW5kLicsXG4gICAgY2FtcGZpcmVTdG9yeTogJ0Fyb3VuZCB0aGUgY290dG9ud29vZCBlbWJlcnMsIFBsYWlucyBlbGRlcnMgZHJhdyB0aGUgZ3JlYXQgd2VzdHdhcmQgYmVuZHMgb2YgdGhlIHJpdmVyIGluIGNoYXJjb2FsIG9uIHRhbm5lZCBoaWRlLCB3YXJuaW5nIHRoYXQgZWFybHkgc25vdyBzZWFscyB0aGUgQml0dGVycm9vdCBjcmVzdC4nLFxuICAgIHRyYWRlT2ZmZXJzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncGxhaW5zX2d1aWRlJyxcbiAgICAgICAgdGl0bGU6ICdQbGFpbnMgUml2ZXIgUGlsb3QnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0hpcmUgYSBsb2NhbCBwaWxvdCB0byByZWFkIHNuYWdzICYgc2FuZGJhcnMgKC0zIGRheXMgb24gbmV4dCBsZWdzLCBzaGFycGVucyBjbHVlcykuJyxcbiAgICAgICAgY29zdFR5cGU6ICdiZWFkcycsXG4gICAgICAgIGNvc3RBbW91bnQ6IDIsXG4gICAgICAgIHJld2FyZFR5cGU6ICdndWlkZScsXG4gICAgICAgIHJld2FyZEFtb3VudDogMSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncGxhaW5zX3JhdGlvbnMnLFxuICAgICAgICB0aXRsZTogJ0RyaWVkIENvcm4gJiBQZW1taWNhbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRXhjaGFuZ2UgaXJvbiBhd2xzIGZvciAxNCBkYXlzIG9mIGR1cmFibGUgdHJhaWwgcmF0aW9ucy4nLFxuICAgICAgICBjb3N0VHlwZTogJ2lyb24nLFxuICAgICAgICBjb3N0QW1vdW50OiAxLFxuICAgICAgICByZXdhcmRUeXBlOiAncmF0aW9ucycsXG4gICAgICAgIHJld2FyZEFtb3VudDogMTQsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hcmlhc19mb3JrJyxcbiAgICBpbmRleDogMyxcbiAgICBuYW1lOiAnTWFyaWFzIFJpdmVyIEZvcmsnLFxuICAgIHN1YnRpdGxlOiAnU3ByaW5nIEZsb29kICYgV2F0ZXJzaGVkIFJpZGRsZScsXG4gICAgeDogMTQ1NSxcbiAgICB5OiAyOTUsXG4gICAgdHJhdmVsRGF5czogMTYsXG4gICAgdHJhbnNwb3J0OiAnY2Fub2UnLFxuICAgIGV2ZW50VHlwZTogJ2Zsb29kJyxcbiAgICBqb3VybmFsRW50cnk6ICdBIHN1ZGRlbiBzcHJpbmcgc25vd21lbHQgZmxvb2Qgc3VyZ2VzIGFjcm9zcyB0aGUgcml2ZXJiYW5rIGJlZm9yZSB3ZSBtdXN0IHNvbHZlIHRoZSBncmVhdCBub3J0aGVybiBmb3JrIHJpZGRsZS4nLFxuICAgIGZvcmtCcmFuY2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ21hcmlhc19ub3J0aCcsXG4gICAgICAgIG5hbWU6ICdOb3J0aCBTaWx0eSBGb3JrJyxcbiAgICAgICAgaXNNYWluc3RlbTogZmFsc2UsXG4gICAgICAgIGNsdWVzOiB7XG4gICAgICAgICAgY3VycmVudDogJ1NsdWdnaXNoLCBtZWFuZGVyaW5nIGJlbmRzIGN1dHRpbmcgdGhyb3VnaCBjbGF5IGJhbmtzJyxcbiAgICAgICAgICBzZWRpbWVudDogJ1RoaWNrLCBtaWxreSBwcmFpcmllIG11ZCBtYXRjaGluZyB0aGUgbG93ZXIgcml2ZXInLFxuICAgICAgICAgIHRlbXBlcmF0dXJlOiAnTWlsZGVyIHByYWlyaWUgcnVub2ZmICg1Nlx1MDBCMEYpJyxcbiAgICAgICAgICBhbmdsZTogJ1R1cm5zIG5vcnRod2FyZCBhd2F5IGZyb20gdGhlIGRpc3RhbnQgc25vd3kgcGVha3MnLFxuICAgICAgICAgIGVjb2xvZ3k6ICdNdWRkeSBmbGF0cyB3aXRoIHNwYXJzZSBzY3J1YiBicnVzaCcsXG4gICAgICAgIH0sXG4gICAgICAgIGd1aWRlSGludDogJ1RheWEgbm90ZXM6IFwiUHJhaXJpZSBtdWQgZGVjZWl2ZXMgdGhlIGV5ZSBcdTIwMTQgbW91bnRhaW4gcml2ZXJzIHJ1biBjbGVhciBvdmVyIHN0b25lLlwiJyxcbiAgICAgICAgd3JvbmdQZW5hbHR5RGF5czogOSxcbiAgICAgICAgd3JvbmdQZW5hbHR5UmF0aW9uczogNyxcbiAgICAgICAgb3V0Y29tZVRleHQ6ICdEYXlzIGxhdGVyIHRoZSBub3J0aGVybiBicmFuY2ggZHdpbmRsZXMgaW50byBkcnkgcHJhaXJpZSBjb3VsZWVzISBCYWNrdHJhY2tpbmcgY29zdHMgOSBwcmVjaW91cyBkYXlzIGFuZCA3IHJhdGlvbnMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWlzc291cmlfc291dGgnLFxuICAgICAgICBuYW1lOiAnU291dGggQ29iYmxlLUJlZCBGb3JrJyxcbiAgICAgICAgaXNNYWluc3RlbTogdHJ1ZSxcbiAgICAgICAgY2x1ZXM6IHtcbiAgICAgICAgICBjdXJyZW50OiAnU3dpZnQsIGZvcmNlZnVsIHJhcGlkcyB0dW1ibGluZyBvdmVyIHJvdW5kZWQgcml2ZXIgY29iYmxlcycsXG4gICAgICAgICAgc2VkaW1lbnQ6ICdSZW1hcmthYmx5IGNsZWFyLCB0cmFuc2x1Y2VudCBnbGFjaWFsIHNub3dtZWx0JyxcbiAgICAgICAgICB0ZW1wZXJhdHVyZTogJ0ljeSBtb3VudGFpbiBjaGlsbCAoNDRcdTAwQjBGKScsXG4gICAgICAgICAgYW5nbGU6ICdQb2ludHMgc3RyYWlnaHQgc291dGh3ZXN0IHRvd2FyZCB0aGUgUm9ja3kgTW91bnRhaW4gc3BpbmUnLFxuICAgICAgICAgIGVjb2xvZ3k6ICdGcmFncmFudCBwaW5lIGRyaWZ0d29vZCB3YXNoZWQgZG93biBmcm9tIGFscGluZSBjYW55b25zJyxcbiAgICAgICAgfSxcbiAgICAgICAgZ3VpZGVIaW50OiAnVGF5YSBjb25maXJtczogXCJDb2xkIGNsZWFyIHdhdGVyIG92ZXIgc21vb3RoIHN0b25lcyBmbG93cyBzdHJhaWdodCBmcm9tIHRoZSBHcmVhdCBGYWxscy5cIicsXG4gICAgICAgIHdyb25nUGVuYWx0eURheXM6IDAsXG4gICAgICAgIHdyb25nUGVuYWx0eVJhdGlvbnM6IDAsXG4gICAgICAgIG91dGNvbWVUZXh0OiAnQnJpbGxpYW50IGh5ZHJvbG9naWNhbCBkZWR1Y3Rpb24hIFRoZSBjbGVhciBzbm93bWVsdCBsZWFkcyBzdHJhaWdodCB0b3dhcmQgdGhlIHRodW5kZXIgb2YgR3JlYXQgRmFsbHMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3JlYXRfZmFsbHMnLFxuICAgIGluZGV4OiA0LFxuICAgIG5hbWU6ICdHcmVhdCBGYWxscyBQb3J0YWdlJyxcbiAgICBzdWJ0aXRsZTogJ0luc2VjdCBTd2FybXMgJiBDZWxlc3RpYWwgQmVhcmluZycsXG4gICAgeDogMTI0NSxcbiAgICB5OiAzODAsXG4gICAgdHJhdmVsRGF5czogMTQsXG4gICAgdHJhbnNwb3J0OiAnY2Fub2UnLFxuICAgIGV2ZW50VHlwZTogJ2luc2VjdHMnLFxuICAgIGNlbGVzdGlhbFRhcmdldERlZzogNDcsXG4gICAgY2VsZXN0aWFsU3Rhck5hbWU6ICdQb2xhcmlzIChOb3J0aCBTdGFyKScsXG4gICAgam91cm5hbEVudHJ5OiAnRml2ZSB0aHVuZGVyaW5nIGNhdGFyYWN0cyBmb3JjZSBhbiBvdmVybGFuZCBwb3J0YWdlIHRocm91Z2ggYnV6emluZyBjbG91ZHMgb2YgYml0aW5nIHJpdmVyIGduYXRzLiBBIGNsZWFyIG5pZ2h0IGxldHMgdXMgZml4IG91ciBsYXRpdHVkZSBieSBzZXh0YW50LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RocmVlX2ZvcmtzJyxcbiAgICBpbmRleDogNSxcbiAgICBuYW1lOiAnVGhyZWUgRm9ya3Mgb2YgdGhlIE1pc3NvdXJpJyxcbiAgICBzdWJ0aXRsZTogJ0hlYWR3YXRlcnMgV2F0ZXJzaGVkIFNwbGl0JyxcbiAgICB4OiAxMDg1LFxuICAgIHk6IDUwNSxcbiAgICB0cmF2ZWxEYXlzOiAxNCxcbiAgICB0cmFuc3BvcnQ6ICdjYW5vZScsXG4gICAgZXZlbnRUeXBlOiAnZm9yaycsXG4gICAgam91cm5hbEVudHJ5OiAnVGhyZWUgZ2xlYW1pbmcgbW91bnRhaW4gcml2ZXJzIGNvbnZlcmdlIGluIGEgd2lkZSB2YWxsZXkuIENob29zaW5nIHRoZSB3ZXN0ZXJubW9zdCBoZWFkd2F0ZXIgZGV0ZXJtaW5lcyB3aGV0aGVyIHdlIHJlYWNoIFNob3Nob25lIFBhc3MgYmVmb3JlIGF1dHVtbi4nLFxuICAgIGZvcmtCcmFuY2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2Vhc3Rlcm5fZm9yaycsXG4gICAgICAgIG5hbWU6ICdTb3V0aGVhc3QgQ2FueW9uIEJyYW5jaCcsXG4gICAgICAgIGlzTWFpbnN0ZW06IGZhbHNlLFxuICAgICAgICBjbHVlczoge1xuICAgICAgICAgIGN1cnJlbnQ6ICdOYXJyb3cgY2FzY2FkZSB0dW1ibGluZyBvdXQgb2Ygc3RlZXAgZWFzdGVybiBncmFuaXRlIGdvcmdlcycsXG4gICAgICAgICAgc2VkaW1lbnQ6ICdGaW5lIG1pY2EgZmxha2VzIGZyb20gZWFzdGVybiBjbGlmZnMnLFxuICAgICAgICAgIHRlbXBlcmF0dXJlOiAnQ29sZCAoNDVcdTAwQjBGKScsXG4gICAgICAgICAgYW5nbGU6ICdDdXJ2ZXMgc2hhcnBseSBzb3V0aGVhc3QgYXdheSBmcm9tIHRoZSBDb250aW5lbnRhbCBEaXZpZGUnLFxuICAgICAgICAgIGVjb2xvZ3k6ICdTdGVlcCBzaGVlciBjbGlmZnMgd2l0aCBubyBwYWNrLWhvcnNlIHRyYWlsJyxcbiAgICAgICAgfSxcbiAgICAgICAgZ3VpZGVIaW50OiAnVGF5YSBzaGFrZXMgaGVyIGhlYWQ6IFwiVGhhdCBnb3JnZSBjbGltYnMgYmFjayB0b3dhcmQgdGhlIHBsYWlucywgbm90IHRoZSBEaXZpZGUuXCInLFxuICAgICAgICB3cm9uZ1BlbmFsdHlEYXlzOiA4LFxuICAgICAgICB3cm9uZ1BlbmFsdHlSYXRpb25zOiA2LFxuICAgICAgICBvdXRjb21lVGV4dDogJ0JveCBjYW55b25zIGJsb2NrIG91ciBjYW5vZXMhIFJldHJhY2luZyBvdXIgY291cnNlIHRvIFRocmVlIEZvcmtzIGNvc3RzIDggZGF5cyBhbmQgNiByYXRpb25zLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2plZmZlcnNvbl93ZXN0JyxcbiAgICAgICAgbmFtZTogJ1dlc3QgVmFsbGV5IEhlYWR3YXRlcicsXG4gICAgICAgIGlzTWFpbnN0ZW06IHRydWUsXG4gICAgICAgIGNsdWVzOiB7XG4gICAgICAgICAgY3VycmVudDogJ0Jyb2FkZXN0IHZvbHVtZSBvZiB0aGUgdGhyZWUsIHdpbmRpbmcgdGhyb3VnaCB3aWxsb3cgYm90dG9tcycsXG4gICAgICAgICAgc2VkaW1lbnQ6ICdDbGVhbiBtb3VudGFpbiBncmF2ZWwgd2l0aCBiZWF2ZXItZGFtbWVkIHNpZGUgc2xvdWdocycsXG4gICAgICAgICAgdGVtcGVyYXR1cmU6ICdDcmlzcCBzbm93bWVsdCAoNDZcdTAwQjBGKScsXG4gICAgICAgICAgYW5nbGU6ICdMZWFkcyBkaXJlY3RseSB3ZXN0IHRvd2FyZCB0aGUgc2FkZGxlIG9mIHRoZSBDb250aW5lbnRhbCBEaXZpZGUnLFxuICAgICAgICAgIGVjb2xvZ3k6ICdGcmVzaCBtb2NjYXNpbiBwcmludHMgYW5kIGhvcnNlIHRyYWNrcyBhbG9uZyB0aGUgd2lsbG93IGJhbmsnLFxuICAgICAgICB9LFxuICAgICAgICBndWlkZUhpbnQ6ICdUYXlhIHNtaWxlczogXCJJIHJlY29nbml6ZSB0aGVzZSB3aWxsb3cgZmxhdHMgXHUyMDE0IG15IHBlb3BsZSBjYW1wIGp1c3QgYmV5b25kIHRoZSB3ZXN0ZXJuIHJpZGdlIVwiJyxcbiAgICAgICAgd3JvbmdQZW5hbHR5RGF5czogMCxcbiAgICAgICAgd3JvbmdQZW5hbHR5UmF0aW9uczogMCxcbiAgICAgICAgb3V0Y29tZVRleHQ6ICdXZSBmb2xsb3cgdGhlIHRydWUgd2VzdGVybiBoZWFkd2F0ZXIgcmlnaHQgaW50byB0aGUgZm9vdGhpbGxzIG9mIFNob3Nob25lIFBhc3MhJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2hvc2hvbmVfcGFzcycsXG4gICAgaW5kZXg6IDYsXG4gICAgbmFtZTogJ1Nob3Nob25lIFBhc3MnLFxuICAgIHN1YnRpdGxlOiAnRGlwbG9tYWN5ICYgV2ludGVyIEhvcnNlIFRyYWRlJyxcbiAgICB4OiA5MTUsXG4gICAgeTogNDMwLFxuICAgIHRyYXZlbERheXM6IDEyLFxuICAgIHRyYW5zcG9ydDogJ2hvcnNlJyxcbiAgICBldmVudFR5cGU6ICdkaXBsb21hY3knLFxuICAgIGpvdXJuYWxFbnRyeTogJ1RheWEgdHJhbnNsYXRlcyBwZWFjZWZ1bGx5IHdpdGggdGhlIFNob3Nob25lIGJhbmQgYXQgdGhlIGZvb3Qgb2YgdGhlIERpdmlkZS4gV2l0aG91dCBzdHVyZHkgd2ludGVyIGhvcnNlcywgY3Jvc3NpbmcgdGhlIEJpdHRlcnJvb3QgTW91bnRhaW5zIHdpbGwgYmUgcGVyaWxvdXMuJyxcbiAgICBjYW1wZmlyZVN0b3J5OiAnU2hhcmluZyBhIHdhcm0gY2VyZW1vbmlhbCBtZWFsIGJ5IHRoZSBwaW5lLWxvZyBmaXJlIGJ1aWxkcyBkZWVwIHRydXN0LiBTaG9zaG9uZSBlbGRlcnMgc2hhcmUgdGhlIGhpZGRlbiByaWRnZSB0cmFpbCBvdmVyIHRoZSBzbm93eSBCaXR0ZXJyb290IGNyZXN0LicsXG4gICAgdHJhZGVPZmZlcnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzaG9zaG9uZV9ob3JzZXMnLFxuICAgICAgICB0aXRsZTogJ1dpbnRlciBQYWNrIEhvcnNlcyAoNCknLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0Vzc2VudGlhbCBmb3IgY3Jvc3NpbmcgdGhlIEJpdHRlcnJvb3QgTW91bnRhaW5zIHF1aWNrbHkgYmVmb3JlIHNub3cgc2VhbHMgdGhlIHBhc3MuJyxcbiAgICAgICAgY29zdFR5cGU6ICdpcm9uJyxcbiAgICAgICAgY29zdEFtb3VudDogMixcbiAgICAgICAgcmV3YXJkVHlwZTogJ2hvcnNlcycsXG4gICAgICAgIHJld2FyZEFtb3VudDogNCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2hvc2hvbmVfZ3VpZGUnLFxuICAgICAgICB0aXRsZTogJ0JpdHRlcnJvb3QgUmlkZ2UgR3VpZGUnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1RyYWRlIGdsYXNzIGJlYWRzIGZvciBhbiBleHBlcmllbmNlZCBQbGF0ZWF1IG1vdW50YWluIGd1aWRlICgtNCBkYXlzIG92ZXIgdGhlIERpdmlkZSkuJyxcbiAgICAgICAgY29zdFR5cGU6ICdiZWFkcycsXG4gICAgICAgIGNvc3RBbW91bnQ6IDIsXG4gICAgICAgIHJld2FyZFR5cGU6ICdndWlkZScsXG4gICAgICAgIHJld2FyZEFtb3VudDogMSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2hvc2hvbmVfcmF0aW9ucycsXG4gICAgICAgIHRpdGxlOiAnRHJpZWQgU2FsbW9uICYgQ2FtYXMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1RyYWRlIGJlYWRzIGZvciAxMiBkYXlzIG9mIGhpZ2gtZW5lcmd5IG1vdW50YWluIHJhdGlvbnMuJyxcbiAgICAgICAgY29zdFR5cGU6ICdiZWFkcycsXG4gICAgICAgIGNvc3RBbW91bnQ6IDEsXG4gICAgICAgIHJld2FyZFR5cGU6ICdyYXRpb25zJyxcbiAgICAgICAgcmV3YXJkQW1vdW50OiAxMixcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYml0dGVycm9vdF9jcmVzdCcsXG4gICAgaW5kZXg6IDcsXG4gICAgbmFtZTogJ0JpdHRlcnJvb3QgQ3Jlc3QnLFxuICAgIHN1YnRpdGxlOiAnQ29udGluZW50YWwgRGl2aWRlICYgQWxwaW5lIEZsb3JhJyxcbiAgICB4OiA3NTAsXG4gICAgeTogNDcwLFxuICAgIHRyYXZlbERheXM6IDE1LFxuICAgIHRyYW5zcG9ydDogJ2hvcnNlJyxcbiAgICBldmVudFR5cGU6ICdtb3VudGFpbl9wYXNzJyxcbiAgICBmbG9yYUlkOiAnYml0dGVycm9vdCcsXG4gICAgd2lsZGxpZmVJZDogJ2JpZ2hvcm5fc2hlZXAnLFxuICAgIGpvdXJuYWxFbnRyeTogJ0hpZ2ggb24gdGhlIENvbnRpbmVudGFsIERpdmlkZSwgc3RyZWFtcyBmaW5hbGx5IGZsb3cgd2VzdHdhcmQhIENyaXNwIG1vdW50YWluIGFpciBjYXJyaWVzIHRoZSBmaXJzdCBjaGlsbCBvZiBhcHByb2FjaGluZyB3aW50ZXIuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29sdW1iaWFfZ29yZ2UnLFxuICAgIGluZGV4OiA4LFxuICAgIG5hbWU6ICdDb2x1bWJpYSBHb3JnZScsXG4gICAgc3VidGl0bGU6ICdXZXN0d2FyZCBSYXBpZHMgJiBDZWxlc3RpYWwgRml4JyxcbiAgICB4OiA1MTAsXG4gICAgeTogNTEwLFxuICAgIHRyYXZlbERheXM6IDE0LFxuICAgIHRyYW5zcG9ydDogJ2Nhbm9lJyxcbiAgICBldmVudFR5cGU6ICdjZWxlc3RpYWwnLFxuICAgIGNlbGVzdGlhbFRhcmdldERlZzogNDYsXG4gICAgY2VsZXN0aWFsU3Rhck5hbWU6ICdTb2xhciBOb29uIE1lcmlkaWFuJyxcbiAgICBqb3VybmFsRW50cnk6ICdQbGF0ZWF1IGNhbm9lLWJ1aWxkZXJzIGhlbHAgdXMgY2FydmUgZnJlc2ggY2VkYXIgZHVnb3V0cy4gU2hvb3RpbmcgdGhlIGVtZXJhbGQgcmFwaWRzIG9mIHRoZSBDb2x1bWJpYSwgc2FsdC1zY2VudGVkIHNlYSBtaXN0IGdyZWV0cyB1cyBvbiB0aGUgd2luZC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwYWNpZmljX2NvYXN0JyxcbiAgICBpbmRleDogOSxcbiAgICBuYW1lOiAnUGFjaWZpYyBDb2FzdCcsXG4gICAgc3VidGl0bGU6ICdPY2VhbiBpbiBWaWV3IScsXG4gICAgeDogMjY1LFxuICAgIHk6IDQ3NSxcbiAgICB0cmF2ZWxEYXlzOiAxMCxcbiAgICB0cmFuc3BvcnQ6ICdjYW5vZScsXG4gICAgZXZlbnRUeXBlOiAncGFjaWZpYycsXG4gICAgam91cm5hbEVudHJ5OiAnVGhlIHJvbGxpbmcgc2xhdGUtYmx1ZSBQYWNpZmljIHN0cmV0Y2hlcyB0byB0aGUgaG9yaXpvbiEgT3VyIGxlYXRoZXIgZmllbGQgam91cm5hbCBob2xkcyB0aGUgZmlyc3QgY29udGludW91cyB3YXRlcnNoZWQgbWFwIGZyb20gU3QuIExvdWlzIHRvIHRoZSBzZWEuJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgRVhQRURJVElPTl9TVEFHRVMsIFNOT1dfREVBRExJTkVfREFZIH0gZnJvbSAnLi4vZGF0YS9leHBlZGl0aW9uRGF0YSc7XG5pbXBvcnQgdHlwZSB7IEV4cGVkaXRpb25TdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBNYXBTY2VuZUNhbGxiYWNrcyB7XG4gIG9uU2VsZWN0U3RhZ2U6IChzdGFnZUluZGV4OiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uTWluaWdhbWVIaXQ6IChraW5kOiAnY3JhdGUnIHwgJ2luc2VjdCcgfCAncm9kZW50JykgPT4gdm9pZDtcbiAgb25SZWFkeTogKCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBjYWxsYmFja3MhOiBNYXBTY2VuZUNhbGxiYWNrcztcbiAgcHJpdmF0ZSBtYXBCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJpcHBsZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBhcnR5U3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNvbXBhc3NTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgd2F5cG9pbnRNYXJrZXJzOiBBcnJheTx7XG4gICAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICAgIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gICAgZG90OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICAgIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgICBpbmRleDogbnVtYmVyO1xuICB9PiA9IFtdO1xuXG4gIHByaXZhdGUgZmxvb2RPdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBpbnRlcmFjdGl2ZUdyb3VwITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBzbm93UGFydGljbGVzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyByOiBudW1iZXIgfT4gPSBbXTtcbiAgcHJpdmF0ZSBzbm93R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBjdXJyZW50U3RhdGU6IEV4cGVkaXRpb25TdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG4gIHByaXZhdGUgYWN0aXZlTWluaWdhbWVUeXBlOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtaW5pZ2FtZVNwYXduVGltZXIgPSAwO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgLy8gTWFwIGxvZ2ljYWwgYm91bmRzIG1hdGNoIHdhdGVyc2hlZF9tYXAucG5nICgyMDQ4eDEwMjQpXG4gIHByaXZhdGUgcmVhZG9ubHkgTUFQX1cgPSAyMDQ4O1xuICBwcml2YXRlIHJlYWRvbmx5IE1BUF9IID0gMTAyNDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIGluaXQoZGF0YT86IHsgY2FsbGJhY2tzPzogTWFwU2NlbmVDYWxsYmFja3MgfSk6IHZvaWQge1xuICAgIGlmIChkYXRhPy5jYWxsYmFja3MpIHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzID0gZGF0YS5jYWxsYmFja3M7XG4gICAgfVxuICAgIHRoaXMud2F5cG9pbnRNYXJrZXJzID0gW107XG4gICAgdGhpcy5zbm93UGFydGljbGVzID0gW107XG4gICAgdGhpcy5wdWxzZVRpbWUgPSAwO1xuICAgIHRoaXMuYWN0aXZlTWluaWdhbWVUeXBlID0gbnVsbDtcbiAgICB0aGlzLm1pbmlnYW1lU3Bhd25UaW1lciA9IDA7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2F0ZXJzaGVkX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvd2F0ZXJzaGVkX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Nhbm9lX3BhcnR5JywgJ2Fzc2V0cy9zcHJpdGVzL2Nhbm9lX3BhcnR5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaG9yc2VfcGFydHknLCAnYXNzZXRzL3Nwcml0ZXMvaG9yc2VfcGFydHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb21wYXNzX3Jvc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY29tcGFzc19yb3NlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHJhaXJpZV9kb2cnLCAnYXNzZXRzL3Nwcml0ZXMvcHJhaXJpZV9kb2cucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdXBwbHlfY3JhdGUnLCAnYXNzZXRzL3Nwcml0ZXMvc3VwcGx5X2NyYXRlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FtcGZpcmUnLCAnYXNzZXRzL3Nwcml0ZXMvY2FtcGZpcmUucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gRnVsbCB3YXRlcnNoZWQgd2F0ZXJjb2xvciBtYXBcbiAgICB0aGlzLm1hcEJnID0gdGhpcy5hZGQuaW1hZ2UodGhpcy5NQVBfVyAvIDIsIHRoaXMuTUFQX0ggLyAyLCAnd2F0ZXJzaGVkX21hcCcpO1xuICAgIHRoaXMubWFwQmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgYW5pbWF0ZWQgaW5rIHJvdXRlICYgcmlwcGxlcyBsYXllclxuICAgIHRoaXMucm91dGVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5yaXBwbGVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyBGbG9vZCB0aW50IG92ZXJsYXkgKGhpZGRlbiB1bmxlc3MgZmxvb2QgZXZlbnQgYWN0aXZlKVxuICAgIHRoaXMuZmxvb2RPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUodGhpcy5NQVBfVyAvIDIsIHRoaXMuTUFQX0ggLyAyLCB0aGlzLk1BUF9XLCB0aGlzLk1BUF9ILCAweDNiNjA3MCwgMClcbiAgICAgIC5zZXREZXB0aCg0KTtcblxuICAgIC8vIENyZWF0ZSB3YXlwb2ludCBtZWRhbGxpb25zIGFsb25nIHRoZSB3YXRlcnNoZWRcbiAgICB0aGlzLmNyZWF0ZVdheXBvaW50cygpO1xuXG4gICAgLy8gRXhwZWRpdGlvbiBwYXJ0eSB0b2tlbiAoc3RhcnRzIGF0IFN0LiBMb3VpcylcbiAgICBjb25zdCBzdGFydFN0YWdlID0gRVhQRURJVElPTl9TVEFHRVNbMF07XG4gICAgdGhpcy5wYXJ0eVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2Uoc3RhcnRTdGFnZS54LCBzdGFydFN0YWdlLnksICdjYW5vZV9wYXJ0eScpXG4gICAgICAuc2V0RGVwdGgoOClcbiAgICAgIC5zZXRTY2FsZSgwLjM2KTtcblxuICAgIC8vIEludGVyYWN0aXZlIG9uLW1hcCBtaW5pZ2FtZSBvYmplY3RzIGNvbnRhaW5lciAoY3JhdGVzLCBpbnNlY3RzLCBwcmFpcmllIGRvZ3MpXG4gICAgdGhpcy5pbnRlcmFjdGl2ZUdyb3VwID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEyKTtcblxuICAgIC8vIERlY29yYXRpdmUgd2F0ZXJjb2xvciBjb21wYXNzIHJvc2UgcGlubmVkIGluIGJvdHRvbS1sZWZ0IG9mIHNjcmVlbiAoc2Nyb2xsRmFjdG9yIDApXG4gICAgdGhpcy5jb21wYXNzU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSg4OCwgdGhpcy5zY2FsZS5oZWlnaHQgLSA4OCwgJ2NvbXBhc3Nfcm9zZScpXG4gICAgICAuc2V0U2Nyb2xsRmFjdG9yKDApXG4gICAgICAuc2V0RGVwdGgoMTgpXG4gICAgICAuc2V0U2NhbGUoMC4zOClcbiAgICAgIC5zZXRBbHBoYSgwLjg1KTtcblxuICAgIC8vIFNub3cvd2VhdGhlciBvdmVybGF5IGdyYXBoaWNzIGluIHNjcmVlbiBzcGFjZVxuICAgIHRoaXMuc25vd0dyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXRTY3JvbGxGYWN0b3IoMCkuc2V0RGVwdGgoMTYpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDU7IGkrKykge1xuICAgICAgdGhpcy5zbm93UGFydGljbGVzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogMTQwMCxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSAqIDkwMCxcbiAgICAgICAgdng6IC0xOCAtIE1hdGgucmFuZG9tKCkgKiAyNCxcbiAgICAgICAgdnk6IDI4ICsgTWF0aC5yYW5kb20oKSAqIDM4LFxuICAgICAgICByOiAxLjUgKyBNYXRoLnJhbmRvbSgpICogMi41LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQ2FtZXJhIGJvdW5kcyAmIGluaXRpYWwgbGF5b3V0XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIHRoaXMuTUFQX1csIHRoaXMuTUFQX0gpO1xuICAgIHRoaXMubGF5b3V0Q2FtZXJhKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcblxuICAgIC8vIFNhZmUgcmVzaXplIGxpc3RlbmVyIHdpdGggc2h1dGRvd24gY2xlYW51cFxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRDYW1lcmEoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuZHJhd1JvdXRlcygpO1xuICAgIHRoaXMuY2FsbGJhY2tzPy5vblJlYWR5KCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVdheXBvaW50cygpOiB2b2lkIHtcbiAgICBFWFBFRElUSU9OX1NUQUdFUy5mb3JFYWNoKChzdGFnZSkgPT4ge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHN0YWdlLngsIHN0YWdlLnkpLnNldERlcHRoKDUpO1xuXG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDIyLCAweGY3ZWNkNSwgMC45KTtcbiAgICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHg1YzNkMjQsIDAuOSk7XG5cbiAgICAgIGNvbnN0IGRvdCA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA5LCAweDhiNDUxMywgMSk7XG5cbiAgICAgIGNvbnN0IHNob3J0TGFiZWwgPVxuICAgICAgICBzdGFnZS5pZCA9PT0gJ3RocmVlX2ZvcmtzJ1xuICAgICAgICAgID8gJ1RocmVlIEZvcmtzJ1xuICAgICAgICAgIDogc3RhZ2UuaWQgPT09ICdzdF9sb3VpcydcbiAgICAgICAgICA/ICdTdC4gTG91aXMnXG4gICAgICAgICAgOiBzdGFnZS5uYW1lO1xuICAgICAgY29uc3QgbGFiZWxPZmZzZXRZID0gc3RhZ2UuaW5kZXggJSAyID09PSAwID8gMzQgOiAtMzQ7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIGxhYmVsT2Zmc2V0WSwgc2hvcnRMYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE3cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzJiMWQxMicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDcsIDIzNiwgMjEzLCAwLjkpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDcsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyaW5nLCBkb3QsIGxhYmVsXSk7XG5cbiAgICAgIHJpbmcuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgcmluZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vblNlbGVjdFN0YWdlKHN0YWdlLmluZGV4KTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLndheXBvaW50TWFya2Vycy5wdXNoKHsgY29udGFpbmVyLCByaW5nLCBkb3QsIGxhYmVsLCBpbmRleDogc3RhZ2UuaW5kZXggfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dENhbWVyYSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5jYW1lcmFzPy5tYWluKSByZXR1cm47XG4gICAgLy8gWm9vbSBzbyB0aGUgbWFwIGZpbGxzIHRoZSB2aWV3cG9ydCBuaWNlbHkgd2l0aCByb29tIGZvciBleHBsb3JhdGlvblxuICAgIGNvbnN0IGNvdmVyWm9vbSA9IE1hdGgubWF4KHdpZHRoIC8gdGhpcy5NQVBfVywgaGVpZ2h0IC8gdGhpcy5NQVBfSCk7XG4gICAgY29uc3QgdGFyZ2V0Wm9vbSA9IE1hdGgubWF4KGNvdmVyWm9vbSAqIDEuMTIsIHdpZHRoIDwgOTAwID8gMC42MiA6IDAuODQpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFpvb20odGFyZ2V0Wm9vbSk7XG5cbiAgICBpZiAodGhpcy5jb21wYXNzU3ByaXRlKSB7XG4gICAgICBjb25zdCBjb21wYWN0ID0gaGVpZ2h0IDwgNDYwIHx8IHdpZHRoIDwgODgwO1xuICAgICAgdGhpcy5jb21wYXNzU3ByaXRlLnNldFNjYWxlKGNvbXBhY3QgPyAwLjIyIDogMC4zNCk7XG4gICAgICB0aGlzLmNvbXBhc3NTcHJpdGUuc2V0UG9zaXRpb24oY29tcGFjdCA/IDQ4IDogODAsIGhlaWdodCAtIChjb21wYWN0ID8gNDggOiA4MCkpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmN1cnJlbnRTdGF0ZSAmJiB0aGlzLmN1cnJlbnRTdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3Qgc3RhZ2UgPSBFWFBFRElUSU9OX1NUQUdFU1t0aGlzLmN1cnJlbnRTdGF0ZS5zdGFnZUluZGV4XSA/PyBFWFBFRElUSU9OX1NUQUdFU1swXTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLmNlbnRlck9uKHN0YWdlLnggKyAxMjAsIHN0YWdlLnkgKyA4MCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFRpdGxlIHNjcmVlbiBmcmFtaW5nOiBzaG93IE1pc3NvdXJpIHRvIE1vdW50YWluc1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uY2VudGVyT24oMTIyMCwgNTEwKTtcbiAgICB9XG4gIH1cblxuICBzeW5jU3RhdGUoc3RhdGU6IEV4cGVkaXRpb25TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHByZXZTdGFnZUlkeCA9IHRoaXMuY3VycmVudFN0YXRlPy5zdGFnZUluZGV4ID8/IDA7XG4gICAgdGhpcy5jdXJyZW50U3RhdGUgPSBzdGF0ZTtcblxuICAgIGNvbnN0IHN0YWdlID0gRVhQRURJVElPTl9TVEFHRVNbc3RhdGUuc3RhZ2VJbmRleF0gPz8gRVhQRURJVElPTl9TVEFHRVNbMF07XG5cbiAgICAvLyBTd2FwIGNhbm9lIHZzIGhvcnNlIHNwcml0ZSBiYXNlZCBvbiB0cmFuc3BvcnRcbiAgICBjb25zdCBkZXNpcmVkS2V5ID0gc3RhdGUudHJhbnNwb3J0ID09PSAnaG9yc2UnID8gJ2hvcnNlX3BhcnR5JyA6ICdjYW5vZV9wYXJ0eSc7XG4gICAgaWYgKHRoaXMucGFydHlTcHJpdGUgJiYgdGhpcy5wYXJ0eVNwcml0ZS50ZXh0dXJlLmtleSAhPT0gZGVzaXJlZEtleSkge1xuICAgICAgdGhpcy5wYXJ0eVNwcml0ZS5zZXRUZXh0dXJlKGRlc2lyZWRLZXkpO1xuICAgICAgdGhpcy5wYXJ0eVNwcml0ZS5zZXRTY2FsZShkZXNpcmVkS2V5ID09PSAnaG9yc2VfcGFydHknID8gMC4zMiA6IDAuMzYpO1xuICAgIH1cblxuICAgIC8vIFNtb290aGx5IG1vdmUgcGFydHkgJiBwYW4gY2FtZXJhIHdoZW4gc3RhZ2UgY2hhbmdlc1xuICAgIGlmICh0aGlzLnBhcnR5U3ByaXRlKSB7XG4gICAgICBpZiAocHJldlN0YWdlSWR4ICE9PSBzdGF0ZS5zdGFnZUluZGV4KSB7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdGhpcy5wYXJ0eVNwcml0ZSxcbiAgICAgICAgICB4OiBzdGFnZS54LFxuICAgICAgICAgIHk6IHN0YWdlLnkgLSAxMixcbiAgICAgICAgICBkdXJhdGlvbjogODUwLFxuICAgICAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIGlmICghc3RhdGUudHJhdmVsaW5nKSB7XG4gICAgICAgIHRoaXMucGFydHlTcHJpdGUuc2V0UG9zaXRpb24oc3RhZ2UueCwgc3RhZ2UueSAtIDEyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5jYW1lcmFzPy5tYWluICYmIHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBjb25zdCBmb2N1c1ggPSBQaGFzZXIuTWF0aC5DbGFtcChzdGFnZS54ICsgMTIwLCAzMjAsIHRoaXMuTUFQX1cgLSAzMjApO1xuICAgICAgY29uc3QgZm9jdXNZID0gUGhhc2VyLk1hdGguQ2xhbXAoc3RhZ2UueSArIDgwLCAyMjAsIHRoaXMuTUFQX0ggLSAyMjApO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4ucGFuKGZvY3VzWCwgZm9jdXNZLCA3NTAsICdTaW5lLmVhc2VJbk91dCcsIHRydWUpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSB3YXlwb2ludCBzdHlsZXNcbiAgICB0aGlzLndheXBvaW50TWFya2Vycy5mb3JFYWNoKChtKSA9PiB7XG4gICAgICBjb25zdCBpc0N1cnJlbnQgPSBtLmluZGV4ID09PSBzdGF0ZS5zdGFnZUluZGV4O1xuICAgICAgY29uc3QgaXNOZXh0ID0gbS5pbmRleCA9PT0gc3RhdGUuc3RhZ2VJbmRleCArIDEgJiYgc3RhdGUuc3RhZ2VDb21wbGV0ZWQ7XG4gICAgICBjb25zdCBpc0NoYXJ0ZWQgPSBtLmluZGV4IDw9IHN0YXRlLnN0YWdlSW5kZXg7XG5cbiAgICAgIGlmIChpc0N1cnJlbnQpIHtcbiAgICAgICAgbS5yaW5nLnNldEZpbGxTdHlsZSgweGZmZTdhOCwgMC45Nik7XG4gICAgICAgIG0ucmluZy5zZXRTdHJva2VTdHlsZSg0LCAweDhhMzMxNiwgMSk7XG4gICAgICAgIG0uZG90LnNldEZpbGxTdHlsZSgweDhhMzMxNiwgMSk7XG4gICAgICB9IGVsc2UgaWYgKGlzTmV4dCkge1xuICAgICAgICBtLnJpbmcuc2V0RmlsbFN0eWxlKDB4ZDlmMGQwLCAwLjk1KTtcbiAgICAgICAgbS5yaW5nLnNldFN0cm9rZVN0eWxlKDQsIDB4MmM2YjNmLCAxKTtcbiAgICAgICAgbS5kb3Quc2V0RmlsbFN0eWxlKDB4MmM2YjNmLCAxKTtcbiAgICAgIH0gZWxzZSBpZiAoaXNDaGFydGVkKSB7XG4gICAgICAgIG0ucmluZy5zZXRGaWxsU3R5bGUoMHhlZmUwYzIsIDAuOSk7XG4gICAgICAgIG0ucmluZy5zZXRTdHJva2VTdHlsZSgzLCAweDVjM2QyNCwgMC45KTtcbiAgICAgICAgbS5kb3Quc2V0RmlsbFN0eWxlKDB4NWMzZDI0LCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG0ucmluZy5zZXRGaWxsU3R5bGUoMHhmNWViZDYsIDAuNjgpO1xuICAgICAgICBtLnJpbmcuc2V0U3Ryb2tlU3R5bGUoMiwgMHg3YjYzNGEsIDAuNyk7XG4gICAgICAgIG0uZG90LnNldEZpbGxTdHlsZSgweDlhODQ2YiwgMC44KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIE1hbmFnZSBpbnRlcmFjdGl2ZSBvbi1tYXAgbWluaWdhbWVzIChmbG9vZCBjcmF0ZXMsIGluc2VjdCBzd2FybXMsIHByYWlyaWUgZG9nIGJ1cnJvd3MpXG4gICAgY29uc3QgbWdUeXBlID0gc3RhdGUuYWN0aXZlTWluaWdhbWU/LnR5cGUgPz8gbnVsbDtcbiAgICBpZiAobWdUeXBlICE9PSB0aGlzLmFjdGl2ZU1pbmlnYW1lVHlwZSkge1xuICAgICAgdGhpcy5hY3RpdmVNaW5pZ2FtZVR5cGUgPSBtZ1R5cGU7XG4gICAgICB0aGlzLmNsZWFySW50ZXJhY3RpdmVNaW5pZ2FtZSgpO1xuICAgICAgaWYgKG1nVHlwZSA9PT0gJ2Zsb29kJykge1xuICAgICAgICB0aGlzLnNwYXduRmxvb2RDcmF0ZXMoc3RhZ2UueCwgc3RhZ2UueSk7XG4gICAgICB9IGVsc2UgaWYgKG1nVHlwZSA9PT0gJ2luc2VjdHMnKSB7XG4gICAgICAgIHRoaXMuc3Bhd25JbnNlY3RTd2FybXMoc3RhZ2UueCwgc3RhZ2UueSk7XG4gICAgICB9IGVsc2UgaWYgKG1nVHlwZSA9PT0gJ3NrZXRjaF9yb2RlbnQnKSB7XG4gICAgICAgIHRoaXMuc3Bhd25QcmFpcmllRG9nKHN0YWdlLngsIHN0YWdlLnkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZHJhd1JvdXRlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckludGVyYWN0aXZlTWluaWdhbWUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmludGVyYWN0aXZlR3JvdXApIHJldHVybjtcbiAgICB0aGlzLmludGVyYWN0aXZlR3JvdXAucmVtb3ZlQWxsKHRydWUpO1xuICAgIGlmICh0aGlzLmZsb29kT3ZlcmxheSkge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogdGhpcy5mbG9vZE92ZXJsYXksIGFscGhhOiAwLCBkdXJhdGlvbjogMzAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9vZENyYXRlcyhjeDogbnVtYmVyLCBjeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogdGhpcy5mbG9vZE92ZXJsYXksIGFscGhhOiAwLjI0LCBkdXJhdGlvbjogMzUwIH0pO1xuICAgIGNvbnN0IG9mZnNldHMgPSBbXG4gICAgICB7IGR4OiAtMTcwLCBkeTogLTY1IH0sXG4gICAgICB7IGR4OiAtNzAsIGR5OiAtMTE1IH0sXG4gICAgICB7IGR4OiA3NSwgZHk6IC05MCB9LFxuICAgICAgeyBkeDogLTE0NSwgZHk6IDY1IH0sXG4gICAgICB7IGR4OiA4NSwgZHk6IDcwIH0sXG4gICAgXTtcbiAgICBvZmZzZXRzLmZvckVhY2goKG9mZiwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBjcmF0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShjeCArIG9mZi5keCwgY3kgKyBvZmYuZHksICdzdXBwbHlfY3JhdGUnKVxuICAgICAgICAuc2V0U2NhbGUoMC4yOClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogY3JhdGUsXG4gICAgICAgIHk6IGNyYXRlLnkgKyAxNixcbiAgICAgICAgYW5nbGU6IGlkeCAlIDIgPT09IDAgPyA4IDogLTgsXG4gICAgICAgIGR1cmF0aW9uOiA3MDAgKyBpZHggKiA5MCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgcmVwZWF0OiAtMSxcbiAgICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgIH0pO1xuXG4gICAgICBjcmF0ZS5vbmNlKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBjcmF0ZSxcbiAgICAgICAgICBzY2FsZTogMC4wNSxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogMTgwLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGNyYXRlLmRlc3Ryb3koKSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vbk1pbmlnYW1lSGl0KCdjcmF0ZScpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuaW50ZXJhY3RpdmVHcm91cC5hZGQoY3JhdGUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkluc2VjdFN3YXJtcyhjeDogbnVtYmVyLCBjeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgb2Zmc2V0cyA9IFtcbiAgICAgIHsgZHg6IC0xNjAsIGR5OiAtODUgfSxcbiAgICAgIHsgZHg6IC00MCwgZHk6IC0xMjAgfSxcbiAgICAgIHsgZHg6IDExMCwgZHk6IC03NSB9LFxuICAgICAgeyBkeDogLTEyMCwgZHk6IDU1IH0sXG4gICAgICB7IGR4OiA5MCwgZHk6IDY1IH0sXG4gICAgXTtcbiAgICBvZmZzZXRzLmZvckVhY2goKG9mZiwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBzd2FybSA9IHRoaXMuYWRkLmNvbnRhaW5lcihjeCArIG9mZi5keCwgY3kgKyBvZmYuZHkpO1xuICAgICAgY29uc3QgYXVyYSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzNiwgMHgyYzI0MTksIDAuMzQpO1xuICAgICAgYXVyYS5zZXRTdHJva2VTdHlsZSgyLCAweDVjNGEzMiwgMC43KTtcbiAgICAgIHN3YXJtLmFkZChhdXJhKTtcblxuICAgICAgZm9yIChsZXQgYiA9IDA7IGIgPCA5OyBiKyspIHtcbiAgICAgICAgY29uc3QgYW5nID0gKGIgLyA5KSAqIE1hdGguUEkgKiAyO1xuICAgICAgICBjb25zdCByYWQgPSAxMCArIChiICUgMykgKiA3O1xuICAgICAgICBjb25zdCBidWcgPSB0aGlzLmFkZC5jaXJjbGUoTWF0aC5jb3MoYW5nKSAqIHJhZCwgTWF0aC5zaW4oYW5nKSAqIHJhZCwgMywgMHgxYTE0MGQsIDAuOTIpO1xuICAgICAgICBzd2FybS5hZGQoYnVnKTtcbiAgICAgIH1cblxuICAgICAgYXVyYS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBzd2FybSxcbiAgICAgICAgeDogc3dhcm0ueCArIChpZHggJSAyID09PSAwID8gMjIgOiAtMjIpLFxuICAgICAgICB5OiBzd2FybS55ICsgMTQsXG4gICAgICAgIGR1cmF0aW9uOiA1MjAgKyBpZHggKiA4MCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgcmVwZWF0OiAtMSxcbiAgICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgIH0pO1xuXG4gICAgICBhdXJhLm9uY2UoJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHN3YXJtLFxuICAgICAgICAgIHNjYWxlOiAxLjUsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgZHVyYXRpb246IDIwMCxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBzd2FybS5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcz8ub25NaW5pZ2FtZUhpdCgnaW5zZWN0Jyk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5pbnRlcmFjdGl2ZUdyb3VwLmFkZChzd2FybSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUHJhaXJpZURvZyhjeDogbnVtYmVyLCBjeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3BvdHMgPSBbXG4gICAgICB7IGR4OiAtMTU1LCBkeTogLTU1IH0sXG4gICAgICB7IGR4OiAtNjAsIGR5OiA4MCB9LFxuICAgICAgeyBkeDogOTUsIGR5OiAtNzUgfSxcbiAgICAgIHsgZHg6IC0xNzUsIGR5OiA0NSB9LFxuICAgIF07XG4gICAgY29uc3Qgc3BvdCA9IHNwb3RzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHNwb3RzLmxlbmd0aCldO1xuICAgIGNvbnN0IGRvZyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoY3ggKyBzcG90LmR4LCBjeSArIHNwb3QuZHksICdwcmFpcmllX2RvZycpXG4gICAgICAuc2V0U2NhbGUoMC4zMilcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoY3ggKyBzcG90LmR4LCBjeSArIHNwb3QuZHksIDQ4LCAweGY3ZWNkNSwgMC4yOClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweDhhNGIxZiwgMC44NSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZG9nLFxuICAgICAgeTogZG9nLnkgLSAxMCxcbiAgICAgIGR1cmF0aW9uOiA0MjAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICBkb2cub25jZSgncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBkb2cuZGVzdHJveSgpO1xuICAgICAgcmluZy5kZXN0cm95KCk7XG4gICAgICB0aGlzLmNhbGxiYWNrcz8ub25NaW5pZ2FtZUhpdCgncm9kZW50Jyk7XG4gICAgICBpZiAodGhpcy5jdXJyZW50U3RhdGU/LmFjdGl2ZU1pbmlnYW1lPy50eXBlID09PSAnc2tldGNoX3JvZGVudCcpIHtcbiAgICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDI2MCwgKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLmFjdGl2ZU1pbmlnYW1lVHlwZSA9PT0gJ3NrZXRjaF9yb2RlbnQnKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduUHJhaXJpZURvZyhjeCwgY3kpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmludGVyYWN0aXZlR3JvdXAuYWRkKFtyaW5nLCBkb2ddKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JvdXRlcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucm91dGVHcmFwaGljcykgcmV0dXJuO1xuICAgIHRoaXMucm91dGVHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgY29uc3QgY3VycmVudElkeCA9IHRoaXMuY3VycmVudFN0YXRlPy5zdGFnZUluZGV4ID8/IDA7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IEVYUEVESVRJT05fU1RBR0VTLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3QgYSA9IEVYUEVESVRJT05fU1RBR0VTW2ldO1xuICAgICAgY29uc3QgYiA9IEVYUEVESVRJT05fU1RBR0VTW2kgKyAxXTtcbiAgICAgIGNvbnN0IGNoYXJ0ZWQgPSBpIDwgY3VycmVudElkeDtcblxuICAgICAgLy8gU3VidGxlIGhhbmQtZHJhd24gY3VydmVkIG1pZHBvaW50XG4gICAgICBjb25zdCBtaWRYID0gKGEueCArIGIueCkgLyAyO1xuICAgICAgY29uc3QgbWlkWSA9IChhLnkgKyBiLnkpIC8gMiArIChpICUgMiA9PT0gMCA/IC0yNCA6IDI0KTtcbiAgICAgIGNvbnN0IGN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihhLngsIGEueSksXG4gICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKG1pZFgsIG1pZFkpLFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihiLngsIGIueSlcbiAgICAgICk7XG5cbiAgICAgIGlmIChjaGFydGVkKSB7XG4gICAgICAgIC8vIFJpY2ggc2VwaWEgaW5rIHNvbGlkIHJvdXRlXG4gICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUoNSwgMHg1ZDJlMTcsIDAuODgpO1xuICAgICAgICBjdXJ2ZS5kcmF3KHRoaXMucm91dGVHcmFwaGljcywgMjQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gRmFpbnQgZGFzaGVkIHVuY2hhcnRlZCBjYXJ0b2dyYXBoZXIncyBwcm9qZWN0aW9uXG4gICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUoMywgMHg2ZjU3NDEsIDAuNDgpO1xuICAgICAgICBjb25zdCBwdHMgPSBjdXJ2ZS5nZXRQb2ludHMoMjApO1xuICAgICAgICBmb3IgKGxldCBwID0gMDsgcCA8IHB0cy5sZW5ndGggLSAxOyBwICs9IDIpIHtcbiAgICAgICAgICB0aGlzLnJvdXRlR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLm1vdmVUbyhwdHNbcF0ueCwgcHRzW3BdLnkpO1xuICAgICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lVG8ocHRzW3AgKyAxXS54LCBwdHNbcCArIDFdLnkpO1xuICAgICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gZGVsdGEgLyAxMDAwO1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIGlkbGUgdGl0bGUgcGFuXG4gICAgaWYgKHRoaXMuY3VycmVudFN0YXRlPy5zY3JlZW4gPT09ICd0aXRsZScgJiYgdGhpcy5jYW1lcmFzPy5tYWluKSB7XG4gICAgICBjb25zdCBkcmlmdFggPSAxMTYwICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAwLjIyKSAqIDE4MDtcbiAgICAgIGNvbnN0IGRyaWZ0WSA9IDUxMCArIE1hdGguY29zKHRoaXMucHVsc2VUaW1lICogMC4xNykgKiA0NTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLmNlbnRlck9uKGRyaWZ0WCwgZHJpZnRZKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgcGFydHkgdG9rZW4gYm9iYmluZyAmIHJpdmVyIHJpcHBsZSByaW5nc1xuICAgIGlmICh0aGlzLnBhcnR5U3ByaXRlICYmIHRoaXMucmlwcGxlR3JhcGhpY3MpIHtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogMy4xKSAqIDM7XG4gICAgICB0aGlzLnBhcnR5U3ByaXRlLnNldEFuZ2xlKGJvYiAqIDAuOSk7XG5cbiAgICAgIHRoaXMucmlwcGxlR3JhcGhpY3MuY2xlYXIoKTtcbiAgICAgIGNvbnN0IHJpcHBsZVIgPSAxOCArICgodGhpcy5wdWxzZVRpbWUgKiAyMikgJSAyNik7XG4gICAgICBjb25zdCByaXBwbGVBbHBoYSA9IE1hdGgubWF4KDAsIDAuNTUgLSAocmlwcGxlUiAtIDE4KSAvIDQ4KTtcbiAgICAgIHRoaXMucmlwcGxlR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4NDU2YjdkLCByaXBwbGVBbHBoYSk7XG4gICAgICB0aGlzLnJpcHBsZUdyYXBoaWNzLnN0cm9rZUNpcmNsZSh0aGlzLnBhcnR5U3ByaXRlLngsIHRoaXMucGFydHlTcHJpdGUueSArIDgsIHJpcHBsZVIpO1xuICAgIH1cblxuICAgIC8vIFB1bHNlIHRoZSBuZXh0IHJlYWNoYWJsZSB3YXlwb2ludCByaW5nXG4gICAgaWYgKHRoaXMuY3VycmVudFN0YXRlPy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLmN1cnJlbnRTdGF0ZS5zdGFnZUNvbXBsZXRlZCkge1xuICAgICAgY29uc3QgbmV4dE1hcmtlciA9IHRoaXMud2F5cG9pbnRNYXJrZXJzW3RoaXMuY3VycmVudFN0YXRlLnN0YWdlSW5kZXggKyAxXTtcbiAgICAgIGlmIChuZXh0TWFya2VyKSB7XG4gICAgICAgIGNvbnN0IHMgPSAxICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiA0LjUpICogMC4xO1xuICAgICAgICBuZXh0TWFya2VyLnJpbmcuc2V0U2NhbGUocyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2xvdyBjb21wYXNzIHJvc2Ugcm90YXRpb25cbiAgICBpZiAodGhpcy5jb21wYXNzU3ByaXRlKSB7XG4gICAgICB0aGlzLmNvbXBhc3NTcHJpdGUuc2V0QW5nbGUoTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAwLjUpICogNCk7XG4gICAgfVxuXG4gICAgLy8gU25vdyBmbHVycmllcyBhcyBCaXR0ZXJyb290IHdpbnRlciBzbm93IHdpbmRvdyBhcHByb2FjaGVzIChEYXkgPj0gOTUpXG4gICAgaWYgKHRoaXMuc25vd0dyYXBoaWNzKSB7XG4gICAgICB0aGlzLnNub3dHcmFwaGljcy5jbGVhcigpO1xuICAgICAgY29uc3QgZGF5ID0gdGhpcy5jdXJyZW50U3RhdGU/LmRheSA/PyAxO1xuICAgICAgY29uc3Qgc25vd0ludGVuc2l0eSA9IFBoYXNlci5NYXRoLkNsYW1wKChkYXkgLSA5NSkgLyAoU05PV19ERUFETElORV9EQVkgLSA5NSksIDAsIDEpO1xuICAgICAgaWYgKHNub3dJbnRlbnNpdHkgPiAwLjA1KSB7XG4gICAgICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgICAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gTWF0aC5mbG9vcih0aGlzLnNub3dQYXJ0aWNsZXMubGVuZ3RoICogc25vd0ludGVuc2l0eSk7XG4gICAgICAgIHRoaXMuc25vd0dyYXBoaWNzLmZpbGxTdHlsZSgweGZmZmZmZiwgMC40NSArIHNub3dJbnRlbnNpdHkgKiAwLjQpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBwID0gdGhpcy5zbm93UGFydGljbGVzW2ldO1xuICAgICAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICAgICAgcC55ICs9IHAudnkgKiBkdDtcbiAgICAgICAgICBpZiAocC54IDwgMCkgcC54ICs9IHc7XG4gICAgICAgICAgaWYgKHAueSA+IGgpIHtcbiAgICAgICAgICAgIHAueSAtPSBoO1xuICAgICAgICAgICAgcC54ID0gTWF0aC5yYW5kb20oKSAqIHc7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuc25vd0dyYXBoaWNzLmZpbGxDaXJjbGUocC54LCBwLnksIHAucik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNaW5pZ2FtZSBnZW50bGUgcmVzcGF3biBzYWZldHkgZm9yIHByYWlyaWUgZG9nIGlmIG5lZWRlZFxuICAgIGlmICh0aGlzLmFjdGl2ZU1pbmlnYW1lVHlwZSA9PT0gJ3NrZXRjaF9yb2RlbnQnICYmIHRoaXMuaW50ZXJhY3RpdmVHcm91cC5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMubWluaWdhbWVTcGF3blRpbWVyICs9IGR0O1xuICAgICAgaWYgKHRoaXMubWluaWdhbWVTcGF3blRpbWVyID4gMC40KSB7XG4gICAgICAgIHRoaXMubWluaWdhbWVTcGF3blRpbWVyID0gMDtcbiAgICAgICAgY29uc3Qgc3RhZ2UgPSBFWFBFRElUSU9OX1NUQUdFU1t0aGlzLmN1cnJlbnRTdGF0ZT8uc3RhZ2VJbmRleCA/PyAxXTtcbiAgICAgICAgdGhpcy5zcGF3blByYWlyaWVEb2coc3RhZ2UueCwgc3RhZ2UueSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgRVhQRURJVElPTl9TVEFHRVMsIGZvcm1hdEV4cGVkaXRpb25EYXRlLCBTTk9XX0RFQURMSU5FX0RBWSB9IGZyb20gJy4uL2RhdGEvZXhwZWRpdGlvbkRhdGEnO1xuaW1wb3J0IHR5cGUgeyBFeHBlZGl0aW9uU3RhdGUsIEZvcmtCcmFuY2gsIFN0YWdlRGVmaW5pdGlvbiwgVHJhZGVPZmZlciB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBKb3VybmFsVUlDYWxsYmFja3Mge1xuICBvblN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbiAgb25PcGVuSm91cm5hbDogKHRhYj86IEV4cGVkaXRpb25TdGF0ZVsnam91cm5hbFRhYiddKSA9PiB2b2lkO1xuICBvbkNsb3NlSm91cm5hbDogKCkgPT4gdm9pZDtcbiAgb25DaG9vc2VGb3JrOiAoYnJhbmNoOiBGb3JrQnJhbmNoKSA9PiB2b2lkO1xuICBvblRyYWRlOiAob2ZmZXI6IFRyYWRlT2ZmZXIpID0+IHZvaWQ7XG4gIG9uU2hhcmVDYW1wZmlyZTogKCkgPT4gdm9pZDtcbiAgb25QcmVzc0Zsb3JhOiAoZmxvcmFJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblNrZXRjaFdpbGRsaWZlOiAod2lsZGxpZmVJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblN0YXJ0TWluaWdhbWU6ICh0eXBlOiAnZmxvb2QnIHwgJ2luc2VjdHMnIHwgJ3NrZXRjaF9yb2RlbnQnIHwgJ2NlbGVzdGlhbCcpID0+IHZvaWQ7XG4gIG9uQ29tcGxldGVDZWxlc3RpYWw6IChhY2N1cmFjeUJvbnVzOiBudW1iZXIsIHJlYWRpbmdMYXQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25Ta2lwSW5zZWN0c1dpdGhTbW9rZTogKCkgPT4gdm9pZDtcbiAgb25BZHZhbmNlU3RhZ2U6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBKb3VybmFsVUkge1xuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNiOiBKb3VybmFsVUlDYWxsYmFja3M7XG4gIHByaXZhdGUgbGFzdFJlbmRlckhhc2ggPSAnJztcbiAgcHJpdmF0ZSBzZWxlY3RlZEJyYW5jaElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZXh0YW50QW5nbGUgPSAyMjtcblxuICBjb25zdHJ1Y3Rvcihyb290OiBIVE1MRWxlbWVudCwgY2FsbGJhY2tzOiBKb3VybmFsVUlDYWxsYmFja3MpIHtcbiAgICB0aGlzLnJvb3QgPSByb290O1xuICAgIHRoaXMuY2IgPSBjYWxsYmFja3M7XG4gIH1cblxuICByZW5kZXIoc3RhdGU6IEV4cGVkaXRpb25TdGF0ZSwgZm9yY2UgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IGhhc2ggPSBKU09OLnN0cmluZ2lmeSh7XG4gICAgICBzY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICAgIHN0YWdlSW5kZXg6IHN0YXRlLnN0YWdlSW5kZXgsXG4gICAgICBkYXk6IHN0YXRlLmRheSxcbiAgICAgIHJhdGlvbnM6IHN0YXRlLnJhdGlvbnMsXG4gICAgICBtb3JhbGU6IHN0YXRlLm1vcmFsZSxcbiAgICAgIHRydXN0OiBzdGF0ZS50cnVzdCxcbiAgICAgIGlyb246IHN0YXRlLmlyb25Ub29scyxcbiAgICAgIGJlYWRzOiBzdGF0ZS50cmFkZUJlYWRzLFxuICAgICAgY2Fub2VzOiBzdGF0ZS5jYW5vZXMsXG4gICAgICBob3JzZXM6IHN0YXRlLmhvcnNlcyxcbiAgICAgIGd1aWRlOiBzdGF0ZS5oYXNMb2NhbEd1aWRlLFxuICAgICAgYWNjOiBzdGF0ZS5qb3VybmFsQWNjdXJhY3ksXG4gICAgICBjb21wbGV0ZWQ6IHN0YXRlLnN0YWdlQ29tcGxldGVkLFxuICAgICAgam91cm5hbE9wZW46IHN0YXRlLmpvdXJuYWxPcGVuLFxuICAgICAgam91cm5hbFRhYjogc3RhdGUuam91cm5hbFRhYixcbiAgICAgIHVucmVhZDogc3RhdGUudW5yZWFkSm91cm5hbENvdW50LFxuICAgICAgYmFubmVyOiBzdGF0ZS5zdGF0dXNCYW5uZXIsXG4gICAgICBtZzogc3RhdGUuYWN0aXZlTWluaWdhbWVcbiAgICAgICAgPyBgJHtzdGF0ZS5hY3RpdmVNaW5pZ2FtZS50eXBlfToke3N0YXRlLmFjdGl2ZU1pbmlnYW1lLnByb2dyZXNzfToke01hdGguY2VpbChzdGF0ZS5hY3RpdmVNaW5pZ2FtZS50aW1lUmVtYWluaW5nKX1gXG4gICAgICAgIDogbnVsbCxcbiAgICAgIG11dGVkOiBzdGF0ZS5tdXRlZCxcbiAgICAgIHNlbGVjdGVkQnJhbmNoOiB0aGlzLnNlbGVjdGVkQnJhbmNoSWQsXG4gICAgICBzZXh0YW50OiB0aGlzLnNleHRhbnRBbmdsZSxcbiAgICAgIGJvdENvdW50OiBzdGF0ZS5ib3RhbmljYWxzLmZpbHRlcigoYikgPT4gYi5jb2xsZWN0ZWQpLmxlbmd0aCxcbiAgICAgIHdpbGRDb3VudDogc3RhdGUud2lsZGxpZmUuZmlsdGVyKCh3KSA9PiB3LnNrZXRjaGVkKS5sZW5ndGgsXG4gICAgICBjZWxDb3VudDogc3RhdGUuY2VsZXN0aWFsUmVhZGluZ3MubGVuZ3RoLFxuICAgICAgY2FtcDogc3RhdGUuY2FtcGZpcmVTaGFyZWRBdFN0YWdlW0VYUEVESVRJT05fU1RBR0VTW3N0YXRlLnN0YWdlSW5kZXhdPy5pZCA/PyAnJ10sXG4gICAgICB0cmFkZXM6IE9iamVjdC5rZXlzKHN0YXRlLnRyYWRlc0NvbXBsZXRlZCkubGVuZ3RoLFxuICAgICAgZm9ya0RvbmU6IHN0YXRlLmZvcmtSZXNvbHZlZEF0U3RhZ2VbRVhQRURJVElPTl9TVEFHRVNbc3RhdGUuc3RhZ2VJbmRleF0/LmlkID8/ICcnXSxcbiAgICB9KTtcblxuICAgIGlmICghZm9yY2UgJiYgaGFzaCA9PT0gdGhpcy5sYXN0UmVuZGVySGFzaCkgcmV0dXJuO1xuICAgIHRoaXMubGFzdFJlbmRlckhhc2ggPSBoYXNoO1xuXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5yZW5kZXJUaXRsZShzdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5yZW5kZXJFbmRTY3JlZW4oc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMucmVuZGVyUGxheWluZyhzdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpdGxlKHN0YXRlOiBFeHBlZGl0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1mb2xpb1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1zZWFsXCI+XG4gICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2NvbXBhc3Nfcm9zZS5wbmdcIiBhbHQ9XCJDb21wYXNzIFJvc2VcIiAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1raWNrZXJcIj4xODA0IFx1MjAxMyAxODA1IFx1MDBCNyBGaWVsZCBDYXJ0b2dyYXBoeSBFeHBlZGl0aW9uPC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwidGl0bGUtaGVhZGluZ1wiPkNoYXJ0aW5nIHRoZSBEaXZpZGU8L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3ViXCI+XG4gICAgICAgICAgICBOYXZpZ2F0ZSB0aGUgTWlzc291cmkgd2F0ZXJzaGVkIGJ5IGh5ZHJvbG9naWNhbCBjbHVlcywgcHJlc3Mgd2VzdGVybiBmbG9yYSwgc2tldGNoIGVsdXNpdmUgd2lsZGxpZmUsIGFuZCB0cmFkZSBwZWFjZWZ1bGx5IHdpdGggUGxhaW5zICZhbXA7IFBsYXRlYXUgbmF0aW9ucyBiZWZvcmUgd2ludGVyIHNub3dzIGNsb3NlIHRoZSBCaXR0ZXJyb290IFBhc3MuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXN0YXJ0XCIgY2xhc3M9XCJidG4tcHJpbWFyeSBidG4tbGdcIj5CZWdpbiBFeHBlZGl0aW9uPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXRpdGxlLW11dGVcIiBjbGFzcz1cImJ0bi1zZWNvbmRhcnlcIj4ke3N0YXRlLm11dGVkID8gJ1x1RDgzRFx1REQwNyBTb3VuZCBPZmYnIDogJ1x1RDgzRFx1REQwQSBTb3VuZCBPbid9PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXN0YXJ0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblN0YXJ0KCkpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXRpdGxlLW11dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlTXV0ZSgpKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUGxheWluZyhzdGF0ZTogRXhwZWRpdGlvblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhZ2UgPSBFWFBFRElUSU9OX1NUQUdFU1tzdGF0ZS5zdGFnZUluZGV4XSA/PyBFWFBFRElUSU9OX1NUQUdFU1swXTtcbiAgICBjb25zdCBkYXRlSW5mbyA9IGZvcm1hdEV4cGVkaXRpb25EYXRlKHN0YXRlLmRheSk7XG4gICAgY29uc3QgZGF5c1RvU25vdyA9IE1hdGgubWF4KDAsIFNOT1dfREVBRExJTkVfREFZIC0gc3RhdGUuZGF5KTtcbiAgICBjb25zdCBzbm93VXJnZW50ID0gZGF5c1RvU25vdyA8PSAyOCAmJiBzdGF0ZS5zdGFnZUluZGV4IDwgNztcblxuICAgIGNvbnN0IHRyYW5zcG9ydEJhZGdlID1cbiAgICAgIHN0YXRlLmhvcnNlcyA+IDBcbiAgICAgICAgPyBgXHVEODNEXHVEQzBFICR7c3RhdGUuaG9yc2VzfSBIb3JzZXNgXG4gICAgICAgIDogYFx1RDgzRFx1REVGNiAke3N0YXRlLmNhbm9lc30gQ2Fub2VzYDtcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaHVkLWxheWVyXCI+XG4gICAgICAgIDxoZWFkZXIgY2xhc3M9XCJodWQtYmFyXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ncm91cFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1waWxsIGh1ZC1kYXRlICR7c25vd1VyZ2VudCA/ICdodWQtdXJnZW50JyA6ICcnfVwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1sYWJlbFwiPiR7ZGF0ZUluZm8uc2Vhc29ufTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke2RhdGVJbmZvLmxhYmVsfTwvc3Ryb25nPlxuICAgICAgICAgICAgICAke3N0YXRlLnN0YWdlSW5kZXggPCA3ID8gYDxzcGFuIGNsYXNzPVwiaHVkLXNub3dcIj5cdTI3NDQgJHtkYXlzVG9Tbm93fWQgdG8gU25vdzwvc3Bhbj5gIDogJzxzcGFuIGNsYXNzPVwiaHVkLXNub3ctc2FmZVwiPlx1MjcxMyBEaXZpZGUgQ2xlYXJlZDwvc3Bhbj4nfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLXBpbGxcIiB0aXRsZT1cIkV4cGVkaXRpb24gUmF0aW9uc1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1sYWJlbFwiPlJhdGlvbnM8L3NwYW4+XG4gICAgICAgICAgICAgIDxzdHJvbmc+JHtzdGF0ZS5yYXRpb25zfWQ8L3N0cm9uZz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1waWxsXCIgdGl0bGU9XCJDcmV3IE1vcmFsZVwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1sYWJlbFwiPk1vcmFsZTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke3N0YXRlLm1vcmFsZX0lPC9zdHJvbmc+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcGlsbFwiIHRpdGxlPVwiRGlwbG9tYXRpYyBUcnVzdFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1sYWJlbFwiPlRydXN0PC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPiR7c3RhdGUudHJ1c3R9PC9zdHJvbmc+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcGlsbCBodWQtZ29vZHNcIj5cbiAgICAgICAgICAgICAgPHNwYW4+JHt0cmFuc3BvcnRCYWRnZX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPlx1MjY5MiAke3N0YXRlLmlyb25Ub29sc308L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPlx1RDgzRFx1RENGRiAke3N0YXRlLnRyYWRlQmVhZHN9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWpvdXJuYWxcIiBjbGFzcz1cImJ0bi1qb3VybmFsXCI+XG4gICAgICAgICAgICAgIFx1RDgzRFx1RENENiBKb3VybmFsICR7c3RhdGUudW5yZWFkSm91cm5hbENvdW50ID4gMCA/IGA8c3BhbiBjbGFzcz1cImJhZGdlXCI+JHtzdGF0ZS51bnJlYWRKb3VybmFsQ291bnR9PC9zcGFuPmAgOiAnJ31cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1tdXRlXCIgY2xhc3M9XCJidG4taWNvblwiIGFyaWEtbGFiZWw9XCJUb2dnbGUgU291bmRcIj4ke3N0YXRlLm11dGVkID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJ308L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9oZWFkZXI+XG5cbiAgICAgICAgJHtzdGF0ZS5zdGF0dXNCYW5uZXIgPyBgPGRpdiBjbGFzcz1cInN0YXR1cy10b2FzdFwiPiR7c3RhdGUuc3RhdHVzQmFubmVyfTwvZGl2PmAgOiAnJ31cblxuICAgICAgICAke3N0YXRlLmFjdGl2ZU1pbmlnYW1lID8gdGhpcy5yZW5kZXJNaW5pZ2FtZUJhbm5lcihzdGF0ZSkgOiB0aGlzLnJlbmRlclN0YWdlRHJhd2VyKHN0YXRlLCBzdGFnZSl9XG5cbiAgICAgICAgJHtzdGF0ZS5qb3VybmFsT3BlbiA/IHRoaXMucmVuZGVySm91cm5hbE1vZGFsKHN0YXRlKSA6ICcnfVxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuYmluZFBsYXlpbmdFdmVudHMoc3RhdGUsIHN0YWdlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWluaWdhbWVCYW5uZXIoc3RhdGU6IEV4cGVkaXRpb25TdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgbWcgPSBzdGF0ZS5hY3RpdmVNaW5pZ2FtZSE7XG4gICAgaWYgKG1nLnR5cGUgPT09ICdjZWxlc3RpYWwnKSB7XG4gICAgICBjb25zdCBzdGFnZSA9IEVYUEVESVRJT05fU1RBR0VTW3N0YXRlLnN0YWdlSW5kZXhdO1xuICAgICAgY29uc3QgdGFyZ2V0ID0gc3RhZ2UuY2VsZXN0aWFsVGFyZ2V0RGVnID8/IDQ2O1xuICAgICAgY29uc3QgZGlmZiA9IE1hdGguYWJzKHRoaXMuc2V4dGFudEFuZ2xlIC0gdGFyZ2V0KTtcbiAgICAgIGNvbnN0IGFsaWduZWQgPSBkaWZmIDw9IDM7XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiZm9saW8tY2FyZCBjZWxlc3RpYWwtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmb2xpby1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmb2xpby1raWNrZXJcIj5DZWxlc3RpYWwgTmF2aWdhdGlvbiBcdTAwQjcgJHtzdGFnZS5jZWxlc3RpYWxTdGFyTmFtZSA/PyAnUG9sYXJpcyd9PC9kaXY+XG4gICAgICAgICAgICAgIDxoMj5BbGlnbiB0aGUgQnJhc3MgU2V4dGFudDwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGlsbC10YWdcIj5UYXJnZXQ6ICR7dGFyZ2V0fVx1MDBCMCBOPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiZm9saW8tdGV4dFwiPkFkanVzdCB0aGUgc2V4dGFudCBhcmMgdW50aWwgdGhlIGJyYXNzIHZlcm5pZXIgbWF0Y2hlcyB0aGUgc3RhcidzIGVsZXZhdGlvbiAoJHt0YXJnZXR9XHUwMEIwIE4pIHRvIGxvY2sgb3VyIHdhdGVyc2hlZCBjb29yZGluYXRlcy48L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNleHRhbnQtY29udHJvbHNcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tc2V4LW1pbnVzXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCI+XHUyMjEyNVx1MDBCMDwvYnV0dG9uPlxuICAgICAgICAgICAgPGlucHV0IGlkPVwic2V4dGFudC1zbGlkZXJcIiB0eXBlPVwicmFuZ2VcIiBtaW49XCIxNVwiIG1heD1cIjc1XCIgdmFsdWU9XCIke3RoaXMuc2V4dGFudEFuZ2xlfVwiIC8+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXNleC1wbHVzXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCI+KzVcdTAwQjA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxzdHJvbmcgY2xhc3M9XCJzZXh0YW50LXJlYWRvdXQgJHthbGlnbmVkID8gJ2FsaWduZWQnIDogJyd9XCI+JHt0aGlzLnNleHRhbnRBbmdsZX1cdTAwQjAgTjwvc3Ryb25nPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmb2xpby1mb290ZXJcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tc2V4LWxvY2tcIiBjbGFzcz1cImJ0bi1wcmltYXJ5XCI+JHthbGlnbmVkID8gJ1x1MjcxMyBMb2NrIEV4YWN0IEJlYXJpbmcnIDogJ1JlY29yZCBCZWFyaW5nJ308L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgYDtcbiAgICB9XG5cbiAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKG1nLnByb2dyZXNzIC8gbWcudGFyZ2V0KSAqIDEwMCkpO1xuICAgIHJldHVybiBgXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cIm1pbmlnYW1lLWJhclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWctaW5mb1wiPlxuICAgICAgICAgIDxzdHJvbmc+JHttZy50aXRsZX08L3N0cm9uZz5cbiAgICAgICAgICA8c3Bhbj4ke21nLmluc3RydWN0aW9ufTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZy1tZXRlclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZy1wcm9ncmVzcy10cmFja1wiPjxkaXYgY2xhc3M9XCJtZy1wcm9ncmVzcy1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3BjdH0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZy1jb3VudFwiPiR7bWcucHJvZ3Jlc3N9LyR7bWcudGFyZ2V0fSBcdTAwQjcgJHtNYXRoLm1heCgwLCBNYXRoLmNlaWwobWcudGltZVJlbWFpbmluZykpfXM8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICAke1xuICAgICAgICAgIG1nLnR5cGUgPT09ICdpbnNlY3RzJ1xuICAgICAgICAgICAgPyBgPGJ1dHRvbiBpZD1cImJ0bi1zbXVkZ2VcIiBjbGFzcz1cImJ0bi1zZWNvbmRhcnkgYnRuLXNtXCI+QnVybiBTYWdlIFNtdWRnZSAoMWQpPC9idXR0b24+YFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICA8L3NlY3Rpb24+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RhZ2VEcmF3ZXIoc3RhdGU6IEV4cGVkaXRpb25TdGF0ZSwgc3RhZ2U6IFN0YWdlRGVmaW5pdGlvbik6IHN0cmluZyB7XG4gICAgY29uc3QgbmV4dFN0YWdlID0gRVhQRURJVElPTl9TVEFHRVNbc3RhdGUuc3RhZ2VJbmRleCArIDFdO1xuICAgIGNvbnN0IGZvcmtEb25lID0gISFzdGF0ZS5mb3JrUmVzb2x2ZWRBdFN0YWdlW3N0YWdlLmlkXTtcbiAgICBjb25zdCBjYW1wRG9uZSA9ICEhc3RhdGUuY2FtcGZpcmVTaGFyZWRBdFN0YWdlW3N0YWdlLmlkXTtcbiAgICBjb25zdCBmbG9yYSA9IHN0YWdlLmZsb3JhSWQgPyBzdGF0ZS5ib3RhbmljYWxzLmZpbmQoKGIpID0+IGIuaWQgPT09IHN0YWdlLmZsb3JhSWQpIDogbnVsbDtcbiAgICBjb25zdCB3aWxkbGlmZSA9IHN0YWdlLndpbGRsaWZlSWQgPyBzdGF0ZS53aWxkbGlmZS5maW5kKCh3KSA9PiB3LmlkID09PSBzdGFnZS53aWxkbGlmZUlkKSA6IG51bGw7XG5cbiAgICBsZXQgYm9keUh0bWwgPSAnJztcblxuICAgIC8vIDEuIFJpdmVyIEZvcmsgSHlkcm9sb2dpY2FsIERlZHVjdGlvblxuICAgIGlmIChzdGFnZS5mb3JrQnJhbmNoZXMgJiYgIWZvcmtEb25lKSB7XG4gICAgICBpZiAoIXRoaXMuc2VsZWN0ZWRCcmFuY2hJZCB8fCAhc3RhZ2UuZm9ya0JyYW5jaGVzLnNvbWUoKGIpID0+IGIuaWQgPT09IHRoaXMuc2VsZWN0ZWRCcmFuY2hJZCkpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZEJyYW5jaElkID0gc3RhZ2UuZm9ya0JyYW5jaGVzWzBdLmlkO1xuICAgICAgfVxuICAgICAgY29uc3QgaW5zcGVjdGVkID0gc3RhZ2UuZm9ya0JyYW5jaGVzLmZpbmQoKGIpID0+IGIuaWQgPT09IHRoaXMuc2VsZWN0ZWRCcmFuY2hJZCkgPz8gc3RhZ2UuZm9ya0JyYW5jaGVzWzBdO1xuXG4gICAgICBib2R5SHRtbCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImZvcmstdGFic1wiPlxuICAgICAgICAgICR7c3RhZ2UuZm9ya0JyYW5jaGVzXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAoYikgPT4gYFxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiZm9yay10YWIgJHtiLmlkID09PSBpbnNwZWN0ZWQuaWQgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtYnJhbmNoPVwiJHtiLmlkfVwiPlxuICAgICAgICAgICAgICAgICR7Yi5uYW1lfVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIGBcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjbHVlLWdyaWRcIj5cbiAgICAgICAgICA8ZGl2PjxzcGFuIGNsYXNzPVwiY2x1ZS1rZXlcIj5DdXJyZW50Ojwvc3Bhbj4gJHtpbnNwZWN0ZWQuY2x1ZXMuY3VycmVudH08L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzcGFuIGNsYXNzPVwiY2x1ZS1rZXlcIj5TZWRpbWVudDo8L3NwYW4+ICR7aW5zcGVjdGVkLmNsdWVzLnNlZGltZW50fTwvZGl2PlxuICAgICAgICAgIDxkaXY+PHNwYW4gY2xhc3M9XCJjbHVlLWtleVwiPldhdGVyIFRlbXA6PC9zcGFuPiAke2luc3BlY3RlZC5jbHVlcy50ZW1wZXJhdHVyZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2PjxzcGFuIGNsYXNzPVwiY2x1ZS1rZXlcIj5DaGFubmVsIEFuZ2xlOjwvc3Bhbj4gJHtpbnNwZWN0ZWQuY2x1ZXMuYW5nbGV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNsdWUtd2lkZVwiPjxzcGFuIGNsYXNzPVwiY2x1ZS1rZXlcIj5CYW5rIEVjb2xvZ3k6PC9zcGFuPiAke2luc3BlY3RlZC5jbHVlcy5lY29sb2d5fTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImd1aWRlLW5vdGVcIj5cbiAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2d1aWRlX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIlNob3Nob25lIEd1aWRlXCIgLz5cbiAgICAgICAgICA8cD48c3Ryb25nPlRheWEncyBGaWVsZCBJbnNpZ2h0Ojwvc3Ryb25nPiAke2luc3BlY3RlZC5ndWlkZUhpbnR9PC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImZvbGlvLWZvb3RlclwiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tY2hvb3NlLWJyYW5jaFwiIGNsYXNzPVwiYnRuLXByaW1hcnlcIj5DaGFydCAmYW1wOyBUYWtlICR7aW5zcGVjdGVkLm5hbWV9PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2UgaWYgKHN0YWdlLmV2ZW50VHlwZSA9PT0gJ2RpcGxvbWFjeScgJiYgc3RhZ2UudHJhZGVPZmZlcnMpIHtcbiAgICAgIC8vIDIuIERpcGxvbWFjeSwgVHJhZGUgJiBDZXJlbW9uaWFsIENhbXBmaXJlXG4gICAgICBib2R5SHRtbCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImd1aWRlLW5vdGVcIj5cbiAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2d1aWRlX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIlNob3Nob25lIEludGVycHJldGVyXCIgLz5cbiAgICAgICAgICA8cD4ke3N0YWdlLmpvdXJuYWxFbnRyeX08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidHJhZGUtZ3JpZFwiPlxuICAgICAgICAgICR7c3RhZ2UudHJhZGVPZmZlcnNcbiAgICAgICAgICAgIC5tYXAoKG9mZmVyKSA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IGRvbmUgPSAhIXN0YXRlLnRyYWRlc0NvbXBsZXRlZFtvZmZlci5pZF07XG4gICAgICAgICAgICAgIGNvbnN0IGhhdmUgPSBvZmZlci5jb3N0VHlwZSA9PT0gJ2lyb24nID8gc3RhdGUuaXJvblRvb2xzIDogc3RhdGUudHJhZGVCZWFkcztcbiAgICAgICAgICAgICAgY29uc3QgY2FuQWZmb3JkID0gIWRvbmUgJiYgaGF2ZSA+PSBvZmZlci5jb3N0QW1vdW50O1xuICAgICAgICAgICAgICBjb25zdCBjb3N0TGFiZWwgPSBvZmZlci5jb3N0VHlwZSA9PT0gJ2lyb24nID8gYFx1MjY5MiAke29mZmVyLmNvc3RBbW91bnR9IElyb25gIDogYFx1RDgzRFx1RENGRiAke29mZmVyLmNvc3RBbW91bnR9IEJlYWRzYDtcbiAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhZGUtaXRlbSAke2RvbmUgPyAnZG9uZScgOiAnJ31cIj5cbiAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgIDxzdHJvbmc+JHtvZmZlci50aXRsZX08L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRyYWRlLWRlc2NcIj4ke29mZmVyLmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXNlY29uZGFyeSBidG4tc20gYnRuLXRyYWRlXCIgZGF0YS1vZmZlcj1cIiR7b2ZmZXIuaWR9XCIgJHtjYW5BZmZvcmQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgICAgICAgICAke2RvbmUgPyAnXHUyNzEzIFRyYWRlZCcgOiBjb3N0TGFiZWx9XG4gICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgYDtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZm9saW8tZm9vdGVyXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jYW1wZmlyZVwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiICR7Y2FtcERvbmUgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgJHtjYW1wRG9uZSA/ICdcdUQ4M0RcdUREMjUgTWVhbCBTaGFyZWQgKCtUcnVzdCknIDogJ1x1RDgzRFx1REQyNSBTaGFyZSBDYW1wZmlyZSBNZWFsICgtMiBSYXRpb25zLCArVHJ1c3QgJiBNb3JhbGUpJ31cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAke25leHRTdGFnZSA/IGA8YnV0dG9uIGlkPVwiYnRuLWFkdmFuY2VcIiBjbGFzcz1cImJ0bi1wcmltYXJ5XCI+RGVwYXJ0IGZvciAke25leHRTdGFnZS5uYW1lfSBcdTIxOTI8L2J1dHRvbj5gIDogJyd9XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gMy4gU3RhbmRhcmQgc3RhZ2UgLyBGaWVsZHdvcmsgYWN0aW9ucyAoZmxvcmEsIHdpbGRsaWZlLCBzZXh0YW50LCB0cmF2ZWwpXG4gICAgICBjb25zdCBhY3Rpb25zOiBzdHJpbmdbXSA9IFtdO1xuXG4gICAgICBpZiAoZmxvcmEgJiYgIWZsb3JhLmNvbGxlY3RlZCkge1xuICAgICAgICBhY3Rpb25zLnB1c2goYDxidXR0b24gaWQ9XCJidG4tZmxvcmFcIiBjbGFzcz1cImJ0bi1zZWNvbmRhcnlcIj5cdUQ4M0NcdURGM0YgUHJlc3MgJHtmbG9yYS5jb21tb25OYW1lfTwvYnV0dG9uPmApO1xuICAgICAgfVxuICAgICAgaWYgKHdpbGRsaWZlICYmICF3aWxkbGlmZS5za2V0Y2hlZCkge1xuICAgICAgICBpZiAod2lsZGxpZmUuaWQgPT09ICdwcmFpcmllX2RvZycpIHtcbiAgICAgICAgICBhY3Rpb25zLnB1c2goYDxidXR0b24gaWQ9XCJidG4tc2tldGNoLXJvZGVudFwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiPlx1MjcwRiBTa2V0Y2ggQnVycm93aW5nIFByYWlyaWUgRG9nPC9idXR0b24+YCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYWN0aW9ucy5wdXNoKGA8YnV0dG9uIGlkPVwiYnRuLXNrZXRjaC13aWxkbGlmZVwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiPlx1MjcwRiBTa2V0Y2ggJHt3aWxkbGlmZS5jb21tb25OYW1lfTwvYnV0dG9uPmApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoc3RhZ2UuY2VsZXN0aWFsVGFyZ2V0RGVnICYmICFzdGF0ZS5jZWxlc3RpYWxSZWFkaW5ncy5zb21lKChyKSA9PiByLnN0YWdlTmFtZSA9PT0gc3RhZ2UubmFtZSkpIHtcbiAgICAgICAgYWN0aW9ucy5wdXNoKGA8YnV0dG9uIGlkPVwiYnRuLWNlbGVzdGlhbFwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiPlx1RDgzRVx1RERFRCBUYWtlIFNleHRhbnQgUmVhZGluZzwvYnV0dG9uPmApO1xuICAgICAgfVxuXG4gICAgICBpZiAoc3RhdGUuc3RhZ2VDb21wbGV0ZWQgJiYgbmV4dFN0YWdlKSB7XG4gICAgICAgIGNvbnN0IGVzdERheXMgPSBNYXRoLm1heChcbiAgICAgICAgICA2LFxuICAgICAgICAgIG5leHRTdGFnZS50cmF2ZWxEYXlzIC0gKHN0YXRlLmhhc0xvY2FsR3VpZGUgPyAzIDogMCkgLSAobmV4dFN0YWdlLnRyYW5zcG9ydCA9PT0gJ2hvcnNlJyAmJiBzdGF0ZS5ob3JzZXMgPj0gNCA/IDQgOiAwKVxuICAgICAgICApO1xuICAgICAgICBhY3Rpb25zLnB1c2goYDxidXR0b24gaWQ9XCJidG4tYWR2YW5jZVwiIGNsYXNzPVwiYnRuLXByaW1hcnlcIj5UcmF2ZWwgdG8gJHtuZXh0U3RhZ2UubmFtZX0gKH4ke2VzdERheXN9ZCkgXHUyMTkyPC9idXR0b24+YCk7XG4gICAgICB9XG5cbiAgICAgIGJvZHlIdG1sID0gYFxuICAgICAgICA8cCBjbGFzcz1cImZvbGlvLXRleHRcIj4ke3N0YWdlLmpvdXJuYWxFbnRyeX08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJmb2xpby1mb290ZXJcIj4ke2FjdGlvbnMuam9pbignJyl9PC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIHJldHVybiBgXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImZvbGlvLWNhcmRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImZvbGlvLWhlYWRlclwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZm9saW8ta2lja2VyXCI+U3RhZ2UgJHtzdGFnZS5pbmRleCArIDF9IG9mICR7RVhQRURJVElPTl9TVEFHRVMubGVuZ3RofSBcdTAwQjcgJHtzdGFnZS5zdWJ0aXRsZX08L2Rpdj5cbiAgICAgICAgICAgIDxoMj4ke3N0YWdlLm5hbWV9PC9oMj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInBpbGwtdGFnXCI+TWFwIEFjY3VyYWN5ICR7c3RhdGUuam91cm5hbEFjY3VyYWN5fSU8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICAke2JvZHlIdG1sfVxuICAgICAgPC9zZWN0aW9uPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckpvdXJuYWxNb2RhbChzdGF0ZTogRXhwZWRpdGlvblN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCB0YWIgPSBzdGF0ZS5qb3VybmFsVGFiO1xuICAgIGxldCBjb250ZW50ID0gJyc7XG5cbiAgICBpZiAodGFiID09PSAnd2F0ZXJzaGVkJykge1xuICAgICAgY29udGVudCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImpvdXJuYWwtbGlzdFwiPlxuICAgICAgICAgICR7RVhQRURJVElPTl9TVEFHRVMuZmlsdGVyKChzKSA9PiBzLmluZGV4IDw9IHN0YXRlLnN0YWdlSW5kZXgpXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAocykgPT4gYFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiam91cm5hbC1lbnRyeS1yb3dcIj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPiR7cy5pbmRleCArIDF9LiAke3MubmFtZX08L3N0cm9uZz4gPGVtPigke3Muc3VidGl0bGV9KTwvZW0+XG4gICAgICAgICAgICAgICAgPHA+JHtzLmpvdXJuYWxFbnRyeX08L3A+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgYFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfSBlbHNlIGlmICh0YWIgPT09ICdib3RhbmljYWwnKSB7XG4gICAgICBjb250ZW50ID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicGxhdGUtZ3JpZFwiPlxuICAgICAgICAgICR7c3RhdGUuYm90YW5pY2Fsc1xuICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgKGIpID0+IGBcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBsYXRlLWNhcmQgJHtiLmNvbGxlY3RlZCA/ICd1bmxvY2tlZCcgOiAnbG9ja2VkJ31cIj5cbiAgICAgICAgICAgICAgICAke2IuY29sbGVjdGVkID8gYDxpbWcgc3JjPVwiJHtiLnNwcml0ZVBhdGh9XCIgYWx0PVwiJHtiLmNvbW1vbk5hbWV9XCIgLz5gIDogYDxkaXYgY2xhc3M9XCJwbGF0ZS1wbGFjZWhvbGRlclwiPlVucHJlc3NlZCBTcGVjaW1lbjwvZGl2PmB9XG4gICAgICAgICAgICAgICAgPHN0cm9uZz4ke2IuY29sbGVjdGVkID8gYi5jb21tb25OYW1lIDogJ1VuZGlzY292ZXJlZCBGbG9yYSd9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPGVtPiR7Yi5jb2xsZWN0ZWQgPyBiLmxhdGluTmFtZSA6IGIubG9jYXRpb259PC9lbT5cbiAgICAgICAgICAgICAgICA8cD4ke2IuY29sbGVjdGVkID8gYi5ub3RlcyA6ICdQcmVzcyBzcGVjaW1lbnMgYWxvbmcgcml2ZXJiYW5rcyBhbmQgYWxwaW5lIG1lYWRvd3MgdG8gYWRkIHRoZW0gaGVyZS4nfTwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICBgXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2UgaWYgKHRhYiA9PT0gJ3dpbGRsaWZlJykge1xuICAgICAgY29udGVudCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInBsYXRlLWdyaWRcIj5cbiAgICAgICAgICAke3N0YXRlLndpbGRsaWZlXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAodykgPT4gYFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGxhdGUtY2FyZCAke3cuc2tldGNoZWQgPyAndW5sb2NrZWQnIDogJ2xvY2tlZCd9XCI+XG4gICAgICAgICAgICAgICAgJHt3LnNrZXRjaGVkID8gYDxpbWcgc3JjPVwiJHt3LnNwcml0ZVBhdGh9XCIgYWx0PVwiJHt3LmNvbW1vbk5hbWV9XCIgLz5gIDogYDxkaXYgY2xhc3M9XCJwbGF0ZS1wbGFjZWhvbGRlclwiPlVuY2hhcnRlZCBGYXVuYTwvZGl2PmB9XG4gICAgICAgICAgICAgICAgPHN0cm9uZz4ke3cuc2tldGNoZWQgPyB3LmNvbW1vbk5hbWUgOiAnRWx1c2l2ZSBXaWxkbGlmZSd9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPGVtPiR7dy5za2V0Y2hlZCA/IHcubGF0aW5OYW1lIDogdy5sb2NhdGlvbn08L2VtPlxuICAgICAgICAgICAgICAgIDxwPiR7dy5za2V0Y2hlZCA/IHcubm90ZXMgOiAnU3BvdCBhbmQgc2tldGNoIHdlc3Rlcm4gZmF1bmEgYWxvbmcgcml2ZXJiYW5rcyBhbmQgcGFzc2VzLid9PC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIGBcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb250ZW50ID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiam91cm5hbC1saXN0XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImpvdXJuYWwtZW50cnktcm93XCI+XG4gICAgICAgICAgICA8c3Ryb25nPkRpcGxvbWF0aWMgU3RhbmRpbmcgJmFtcDsgVHJ1c3Q6ICR7c3RhdGUudHJ1c3R9IC8gMTAwPC9zdHJvbmc+XG4gICAgICAgICAgICA8cD5Jcm9uIFRvb2xzOiAke3N0YXRlLmlyb25Ub29sc30gXHUwMEI3IEdsYXNzIFRyYWRlIEJlYWRzOiAke3N0YXRlLnRyYWRlQmVhZHN9IFx1MDBCNyBDYW5vZXM6ICR7c3RhdGUuY2Fub2VzfSBcdTAwQjcgV2ludGVyIEhvcnNlczogJHtzdGF0ZS5ob3JzZXN9PC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICR7XG4gICAgICAgICAgICBzdGF0ZS5jZWxlc3RpYWxSZWFkaW5ncy5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgPyBgPHAgY2xhc3M9XCJtdXRlZC1ub3RlXCI+Tm8gY2VsZXN0aWFsIHNleHRhbnQgYmVhcmluZ3MgbG9nZ2VkIHlldC4gVGFrZSByZWFkaW5ncyBhdCBHcmVhdCBGYWxscyBhbmQgdGhlIENvbHVtYmlhIEdvcmdlIHRvIGJvb3N0IG1hcCBhY2N1cmFjeS48L3A+YFxuICAgICAgICAgICAgICA6IHN0YXRlLmNlbGVzdGlhbFJlYWRpbmdzXG4gICAgICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgICAgICAocikgPT4gYFxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiam91cm5hbC1lbnRyeS1yb3dcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPiR7ci5zdGFnZU5hbWV9IFx1MjAxNCAke3Iuc3Rhck5hbWV9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgICAgICAgPHA+UmVjb3JkZWQgTGF0aXR1ZGU6ICR7ci5sYXRpdHVkZX0gKCske3IuYWNjdXJhY3lCb251c30lIENhcnRvZ3JhcGhpYyBBY2N1cmFjeSk8L3A+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgYFxuICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgLmpvaW4oJycpXG4gICAgICAgICAgfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJqb3VybmFsLW92ZXJsYXlcIiBpZD1cImpvdXJuYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImxlYXRoZXItam91cm5hbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJqb3VybmFsLXRvcFwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZvbGlvLWtpY2tlclwiPkxlYXRoZXIgRmllbGQgSm91cm5hbCBcdTAwQjcgQWNjdXJhY3kgJHtzdGF0ZS5qb3VybmFsQWNjdXJhY3l9JTwvZGl2PlxuICAgICAgICAgICAgICA8aDI+V2F0ZXJzaGVkICZhbXA7IE5hdHVyYWxpc3QgTGVkZ2VyPC9oMj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jbG9zZS1qb3VybmFsXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5IGJ0bi1zbVwiPlx1MjcxNSBDbG9zZTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxuYXYgY2xhc3M9XCJqb3VybmFsLXRhYnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJqdGFiICR7dGFiID09PSAnd2F0ZXJzaGVkJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS10YWI9XCJ3YXRlcnNoZWRcIj5XYXRlcnNoZWQ8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJqdGFiICR7dGFiID09PSAnYm90YW5pY2FsJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS10YWI9XCJib3RhbmljYWxcIj5Cb3RhbmljYWwgKCR7c3RhdGUuYm90YW5pY2Fscy5maWx0ZXIoKGIpID0+IGIuY29sbGVjdGVkKS5sZW5ndGh9LyR7c3RhdGUuYm90YW5pY2Fscy5sZW5ndGh9KTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImp0YWIgJHt0YWIgPT09ICd3aWxkbGlmZScgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdGFiPVwid2lsZGxpZmVcIj5XaWxkbGlmZSAoJHtzdGF0ZS53aWxkbGlmZS5maWx0ZXIoKHcpID0+IHcuc2tldGNoZWQpLmxlbmd0aH0vJHtzdGF0ZS53aWxkbGlmZS5sZW5ndGh9KTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImp0YWIgJHt0YWIgPT09ICdjZWxlc3RpYWwnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXRhYj1cImNlbGVzdGlhbFwiPkNlbGVzdGlhbCAmYW1wOyBUcmFkZTwvYnV0dG9uPlxuICAgICAgICAgIDwvbmF2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJqb3VybmFsLWJvZHlcIj4ke2NvbnRlbnR9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kU2NyZWVuKHN0YXRlOiBFeHBlZGl0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBpc1dpbiA9IHN0YXRlLnNjcmVlbiA9PT0gJ3ZpY3RvcnknO1xuICAgIGNvbnN0IGRhdGVJbmZvID0gZm9ybWF0RXhwZWRpdGlvbkRhdGUoc3RhdGUuZGF5KTtcbiAgICBjb25zdCBzcGVjaW1lbnMgPVxuICAgICAgc3RhdGUuYm90YW5pY2Fscy5maWx0ZXIoKGIpID0+IGIuY29sbGVjdGVkKS5sZW5ndGggK1xuICAgICAgc3RhdGUud2lsZGxpZmUuZmlsdGVyKCh3KSA9PiB3LnNrZXRjaGVkKS5sZW5ndGg7XG5cbiAgICBjb25zdCByYW5rID1cbiAgICAgIHN0YXRlLnNjb3JlID49IDg1MFxuICAgICAgICA/ICdNYXN0ZXIgUm95YWwgQ2FydG9ncmFwaGVyJ1xuICAgICAgICA6IHN0YXRlLnNjb3JlID49IDY1MFxuICAgICAgICA/ICdDaGllZiBXYXRlcnNoZWQgTmF0dXJhbGlzdCdcbiAgICAgICAgOiAnRnJvbnRpZXIgU3VydmV5b3InO1xuXG4gICAgdGhpcy5yb290LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1iYWNrZHJvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtZm9saW8gZW5kLWZvbGlvXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWtpY2tlclwiPiR7aXNXaW4gPyAnRXhwZWRpdGlvbiBDb21wbGV0ZSBcdTAwQjcgJyArIGRhdGVJbmZvLmxhYmVsIDogJ0V4cGVkaXRpb24gSGFsdGVkIFx1MDBCNyAnICsgZGF0ZUluZm8ubGFiZWx9PC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwidGl0bGUtaGVhZGluZ1wiPiR7aXNXaW4gPyAnT2NlYW4gaW4gVmlldyEnIDogJ1N0cmFuZGVkIGluIHRoZSBXaWxkJ308L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3ViXCI+XG4gICAgICAgICAgICAke1xuICAgICAgICAgICAgICBpc1dpblxuICAgICAgICAgICAgICAgID8gJ1lvdXIgcGFydHkgcmVhY2hlZCB0aGUgUGFjaWZpYyBDb2FzdCB3aXRoIGEgY29tcGxldGUgd2F0ZXJzaGVkIGNoYXJ0IGZyb20gU3QuIExvdWlzIG92ZXIgdGhlIENvbnRpbmVudGFsIERpdmlkZS4nXG4gICAgICAgICAgICAgICAgOiBzdGF0ZS5mYWlsdXJlUmVhc29uXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRzXCI+XG4gICAgICAgICAgICA8ZGl2PjxzcGFuPkRheXMgRWxhcHNlZDwvc3Bhbj48c3Ryb25nPiR7c3RhdGUuZGF5fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdj48c3Bhbj5NYXAgQWNjdXJhY3k8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLmpvdXJuYWxBY2N1cmFjeX0lPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2PjxzcGFuPlNwZWNpbWVuczwvc3Bhbj48c3Ryb25nPiR7c3BlY2ltZW5zfSAvIDQ8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXY+PHNwYW4+VHJ1c3Q8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnRydXN0fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdj48c3Bhbj5TY29yZTwvc3Bhbj48c3Ryb25nPiR7c3RhdGUuc2NvcmV9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2PjxzcGFuPlJhbms8L3NwYW4+PHN0cm9uZz4ke2lzV2luID8gcmFuayA6ICdFeHBlZGl0aW9uIExvc3QnfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXJlc3RhcnRcIiBjbGFzcz1cImJ0bi1wcmltYXJ5IGJ0bi1sZ1wiPiR7aXNXaW4gPyAnQ2hhcnQgTmV3IEV4cGVkaXRpb24nIDogJ1Jlc3RhcnQgRXhwZWRpdGlvbid9PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXJlc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uUmVzdGFydCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFBsYXlpbmdFdmVudHMoc3RhdGU6IEV4cGVkaXRpb25TdGF0ZSwgc3RhZ2U6IFN0YWdlRGVmaW5pdGlvbik6IHZvaWQge1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLWpvdXJuYWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uT3BlbkpvdXJuYWwoKSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tbXV0ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCkpO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLWNsb3NlLWpvdXJuYWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uQ2xvc2VKb3VybmFsKCkpO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNqb3VybmFsLWJhY2tkcm9wJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmICgoZS50YXJnZXQgYXMgSFRNTEVsZW1lbnQpLmlkID09PSAnam91cm5hbC1iYWNrZHJvcCcpIHtcbiAgICAgICAgdGhpcy5jYi5vbkNsb3NlSm91cm5hbCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuanRhYicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0YWIgPSBidG4uZGF0YXNldC50YWIgYXMgRXhwZWRpdGlvblN0YXRlWydqb3VybmFsVGFiJ107XG4gICAgICAgIHRoaXMuY2Iub25PcGVuSm91cm5hbCh0YWIpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5mb3JrLXRhYicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNlbGVjdGVkQnJhbmNoSWQgPSBidG4uZGF0YXNldC5icmFuY2ggPz8gbnVsbDtcbiAgICAgICAgdGhpcy5yZW5kZXIoc3RhdGUsIHRydWUpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1jaG9vc2UtYnJhbmNoJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgYnJhbmNoID0gc3RhZ2UuZm9ya0JyYW5jaGVzPy5maW5kKChiKSA9PiBiLmlkID09PSB0aGlzLnNlbGVjdGVkQnJhbmNoSWQpID8/IHN0YWdlLmZvcmtCcmFuY2hlcz8uWzBdO1xuICAgICAgaWYgKGJyYW5jaCkge1xuICAgICAgICB0aGlzLnNlbGVjdGVkQnJhbmNoSWQgPSBudWxsO1xuICAgICAgICB0aGlzLmNiLm9uQ2hvb3NlRm9yayhicmFuY2gpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuYnRuLXRyYWRlJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG9mZmVyID0gc3RhZ2UudHJhZGVPZmZlcnM/LmZpbmQoKG8pID0+IG8uaWQgPT09IGJ0bi5kYXRhc2V0Lm9mZmVyKTtcbiAgICAgICAgaWYgKG9mZmVyKSB0aGlzLmNiLm9uVHJhZGUob2ZmZXIpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1jYW1wZmlyZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25TaGFyZUNhbXBmaXJlKCkpO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tZmxvcmEnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoc3RhZ2UuZmxvcmFJZCkgdGhpcy5jYi5vblByZXNzRmxvcmEoc3RhZ2UuZmxvcmFJZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1za2V0Y2gtcm9kZW50Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblN0YXJ0TWluaWdhbWUoJ3NrZXRjaF9yb2RlbnQnKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXNrZXRjaC13aWxkbGlmZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmIChzdGFnZS53aWxkbGlmZUlkKSB0aGlzLmNiLm9uU2tldGNoV2lsZGxpZmUoc3RhZ2Uud2lsZGxpZmVJZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1jZWxlc3RpYWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNleHRhbnRBbmdsZSA9IDI2O1xuICAgICAgdGhpcy5jYi5vblN0YXJ0TWluaWdhbWUoJ2NlbGVzdGlhbCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tc211ZGdlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblNraXBJbnNlY3RzV2l0aFNtb2tlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1hZHZhbmNlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vbkFkdmFuY2VTdGFnZSgpKTtcblxuICAgIC8vIFNleHRhbnQgc2xpZGVyICYgYnV0dG9uc1xuICAgIGNvbnN0IHNsaWRlciA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yPEhUTUxJbnB1dEVsZW1lbnQ+KCcjc2V4dGFudC1zbGlkZXInKTtcbiAgICBpZiAoc2xpZGVyKSB7XG4gICAgICBzbGlkZXIuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2V4dGFudEFuZ2xlID0gTnVtYmVyKHNsaWRlci52YWx1ZSk7XG4gICAgICAgIHRoaXMucmVuZGVyKHN0YXRlLCB0cnVlKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1zZXgtbWludXMnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNleHRhbnRBbmdsZSA9IE1hdGgubWF4KDE1LCB0aGlzLnNleHRhbnRBbmdsZSAtIDUpO1xuICAgICAgdGhpcy5yZW5kZXIoc3RhdGUsIHRydWUpO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXNleC1wbHVzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZXh0YW50QW5nbGUgPSBNYXRoLm1pbig3NSwgdGhpcy5zZXh0YW50QW5nbGUgKyA1KTtcbiAgICAgIHRoaXMucmVuZGVyKHN0YXRlLCB0cnVlKTtcbiAgICB9KTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1zZXgtbG9jaycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IHN0YWdlLmNlbGVzdGlhbFRhcmdldERlZyA/PyA0NjtcbiAgICAgIGNvbnN0IGRpZmYgPSBNYXRoLmFicyh0aGlzLnNleHRhbnRBbmdsZSAtIHRhcmdldCk7XG4gICAgICBjb25zdCBib251cyA9IGRpZmYgPD0gMyA/IDEyIDogZGlmZiA8PSA4ID8gNyA6IDM7XG4gICAgICB0aGlzLmNiLm9uQ29tcGxldGVDZWxlc3RpYWwoYm9udXMsIGAke3RoaXMuc2V4dGFudEFuZ2xlfVx1MDBCMCAxNCcgTmApO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEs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
