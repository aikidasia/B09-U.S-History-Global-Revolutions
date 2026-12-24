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

  // ../tmp/pf-build-phaser-shim-1ocbBg/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-1ocbBg/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio.ts
  var TRACKS = {
    bgm: "assets/audio/bgm_colony.mp3",
    quill: "assets/audio/sfx_quill.wav",
    hammer: "assets/audio/sfx_hammer.wav",
    coin: "assets/audio/sfx_coin.wav",
    wind: "assets/audio/sfx_wind.wav",
    inkblot: "assets/audio/sfx_inkblot.wav",
    chime: "assets/audio/sfx_chime.wav",
    alert: "assets/audio/sfx_alert.wav"
  };
  var ColonyAudio = class {
    manager;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "winter_colony_ledger_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async unlockAndStart() {
      try {
        await this.manager.unlock();
        if (!this.loaded) {
          if (!this.loadingPromise) {
            this.loadingPromise = this.manager.load(TRACKS).then(() => {
              this.loaded = true;
            });
          }
          await this.loadingPromise;
        }
        if (!this.bgmStarted && this.loaded) {
          this.bgmStarted = true;
          this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
        }
      } catch {
      }
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    playKey(key, opts) {
      if (!this.loaded) return;
      this.manager.playSfx(key, opts);
    }
    playQuill() {
      this.playKey("quill", { volume: 0.65, jitter: 0.08 });
    }
    playHammer() {
      this.playKey("hammer", { volume: 0.62, jitter: 0.06 });
    }
    playCoin() {
      this.playKey("coin", { volume: 0.58, jitter: 0.06 });
    }
    playWind() {
      this.playKey("wind", { volume: 0.68, jitter: 0.04 });
    }
    playInkBlot() {
      this.playKey("inkblot", { volume: 0.8, jitter: 0.05 });
    }
    playChime() {
      this.playKey("chime", { volume: 0.62, jitter: 0.03 });
    }
    playAlert() {
      this.playKey("alert", { volume: 0.7, jitter: 0.04 });
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/scenes/ColonyScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var WORLD_W = 2048;
  var WORLD_H = 1024;
  var FORT_POS = { x: 845, y: 455 };
  var STATION_COORDS = {
    farming: { x: 820, y: 785, label: "Cornfield" },
    shelter: { x: 575, y: 555, label: "Well & Palisade" },
    diplomacy: { x: 1125, y: 315, label: "Trade Camp" },
    gold: { x: 1125, y: 715, label: "Charter Depot" }
  };
  var SCOUT_WOODS_POS = { x: 1380, y: 205 };
  var ColonyScene = class extends import_phaser.default.Scene {
    bgAutumn;
    bgWinter;
    fortSprite;
    hearthGlow;
    councilGlow;
    frostVignette;
    stations = {};
    settlers = [];
    particles = [];
    pestBurstTimer = 0;
    currentSeason = "spring";
    targetWinterAlpha = 0;
    currentState = null;
    onStationClick;
    onReady;
    resizeHandler;
    constructor() {
      super({ key: "ColonyScene" });
    }
    setCallbacks(onStationClick, onReady) {
      this.onStationClick = onStationClick;
      this.onReady = onReady;
    }
    preload() {
      this.load.image("bg_autumn", "assets/backgrounds/clearing_autumn.png");
      this.load.image("bg_winter", "assets/backgrounds/clearing_winter.png");
      this.load.image("fort_palisade", "assets/sprites/fort_palisade.png");
      this.load.image("cornfield", "assets/sprites/cornfield.png");
      this.load.image("water_well", "assets/sprites/water_well.png");
      this.load.image("trading_post", "assets/sprites/trading_post.png");
      this.load.image("gold_panning", "assets/sprites/gold_panning.png");
      this.load.image("settler_token", "assets/sprites/settler_token.png");
    }
    create() {
      this.stations = {};
      this.settlers = [];
      this.particles = [];
      this.pestBurstTimer = 0;
      this.ensureParticleTextures();
      this.bgAutumn = this.add.image(WORLD_W / 2, WORLD_H / 2, "bg_autumn").setDepth(0);
      this.bgWinter = this.add.image(WORLD_W / 2, WORLD_H / 2, "bg_winter").setDepth(1).setAlpha(0);
      this.fortSprite = this.add.image(FORT_POS.x, FORT_POS.y, "fort_palisade").setScale(0.76).setDepth(5).setInteractive({ useHandCursor: true });
      this.fortSprite.on("pointerdown", () => this.onStationClick?.("shelter"));
      this.hearthGlow = this.add.circle(FORT_POS.x, FORT_POS.y + 8, 42, 16751931, 0.32).setDepth(6).setBlendMode(import_phaser.default.BlendModes.ADD);
      this.createStation("farming", "cornfield", 0.56);
      this.createStation("shelter", "water_well", 0.68);
      this.createStation("diplomacy", "trading_post", 0.56);
      this.createStation("gold", "gold_panning", 0.54);
      this.councilGlow = this.add.circle(STATION_COORDS.diplomacy.x - 4, STATION_COORDS.diplomacy.y + 8, 30, 16747563, 0.28).setDepth(6).setBlendMode(import_phaser.default.BlendModes.ADD);
      this.frostVignette = this.add.rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 10208488, 0).setDepth(24);
      this.seedAmbientParticles();
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
      if (this.currentState) {
        this.syncState(this.currentState);
      }
      this.onReady?.();
    }
    ensureParticleTextures() {
      if (!this.textures.exists("p_snow")) {
        const c = this.textures.createCanvas("p_snow", 16, 16);
        if (c) {
          const ctx = c.getContext();
          const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 7);
          grad.addColorStop(0, "rgba(255,255,255,0.95)");
          grad.addColorStop(1, "rgba(220,238,255,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 16, 16);
          c.refresh();
        }
      }
      if (!this.textures.exists("p_leaf")) {
        const c = this.textures.createCanvas("p_leaf", 16, 16);
        if (c) {
          const ctx = c.getContext();
          ctx.fillStyle = "#c85a1c";
          ctx.beginPath();
          ctx.ellipse(8, 8, 6, 3.5, 0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#6e2c0b";
          ctx.lineWidth = 1;
          ctx.stroke();
          c.refresh();
        }
      }
      if (!this.textures.exists("p_pest")) {
        const c = this.textures.createCanvas("p_pest", 12, 12);
        if (c) {
          const ctx = c.getContext();
          ctx.fillStyle = "#24180f";
          ctx.beginPath();
          ctx.ellipse(6, 6, 4.5, 2.2, -0.3, 0, Math.PI * 2);
          ctx.fill();
          c.refresh();
        }
      }
    }
    createStation(key, texture, scale) {
      const cfg = STATION_COORDS[key];
      const ring = this.add.circle(cfg.x, cfg.y, 115, 16180930, 0).setStrokeStyle(4, 16113585, 0).setDepth(4);
      const sprite = this.add.image(cfg.x, cfg.y, texture).setScale(scale).setDepth(5).setInteractive({ useHandCursor: true });
      const badgeBg = this.add.graphics().setDepth(18);
      const badgeText = this.add.text(cfg.x, cfg.y + 112, `${cfg.label} (0)`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#2a1d13",
        align: "center"
      }).setOrigin(0.5).setDepth(19);
      const visual = {
        key,
        label: cfg.label,
        x: cfg.x,
        y: cfg.y,
        sprite,
        baseScale: scale,
        badgeBg,
        badgeText,
        ring
      };
      sprite.on("pointerover", () => {
        ring.setStrokeStyle(4, 16773319, 0.85);
        this.tweens.add({
          targets: sprite,
          scale: scale * 1.05,
          duration: 130,
          ease: "Sine.easeOut"
        });
      });
      sprite.on("pointerout", () => {
        ring.setStrokeStyle(4, 16773319, 0);
        this.tweens.add({
          targets: sprite,
          scale,
          duration: 130,
          ease: "Sine.easeOut"
        });
      });
      sprite.on("pointerdown", () => {
        this.onStationClick?.(key);
      });
      this.stations[key] = visual;
      this.redrawStationBadge(visual, 0, false);
    }
    redrawStationBadge(st, workers, frozen) {
      const label = frozen ? `${st.label} (Frozen)` : `${st.label}: ${workers}`;
      st.badgeText.setText(label);
      st.badgeText.setColor(frozen ? "#223e59" : "#2a1d13");
      const padX = 14;
      const w = st.badgeText.width + padX * 2;
      const h = 32;
      st.badgeBg.clear();
      st.badgeBg.fillStyle(frozen ? 14543348 : 16050123, 0.92);
      st.badgeBg.lineStyle(2.5, frozen ? 3561848 : 7031595, 0.95);
      st.badgeBg.fillRoundedRect(st.x - w / 2, st.y + 112 - h / 2, w, h, 7);
      st.badgeBg.strokeRoundedRect(st.x - w / 2, st.y + 112 - h / 2, w, h, 7);
    }
    updateCameraLayout() {
      const cam = this.cameras?.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      if (vw <= 0 || vh <= 0) return;
      const isPortrait = vw <= 720 && vh > vw;
      const isPlaying = this.currentState?.screen === "playing";
      let visibleW = vw;
      let visibleH = vh;
      let ledgerW = 0;
      if (isPlaying && !isPortrait) {
        ledgerW = Math.max(320, Math.min(455, vw * (vh <= 460 ? 0.46 : 0.38))) + 14;
        visibleW = Math.max(260, vw - ledgerW);
      } else if (isPlaying && isPortrait) {
        visibleH = Math.max(200, vh * 0.44);
      }
      const focusW = 1080;
      const focusH = 850;
      const zoomToFitFocus = Math.min(visibleW / focusW, visibleH / focusH);
      const minCoverZoom = Math.max(vw / WORLD_W, vh / WORLD_H);
      const zoom = Math.max(minCoverZoom, Math.min(1.12, zoomToFitFocus));
      cam.setZoom(zoom);
      const centerWorldX = 915;
      const centerWorldY = 540;
      const offsetScreenX = isPlaying && !isPortrait ? ledgerW * 0.5 : 0;
      const offsetScreenY = isPlaying && isPortrait ? (vh - visibleH) * 0.42 : 0;
      const targetCenterX = centerWorldX + offsetScreenX / zoom;
      const targetCenterY = centerWorldY + offsetScreenY / zoom;
      const clampedX = import_phaser.default.Math.Clamp(
        targetCenterX,
        vw / (2 * zoom),
        Math.max(vw / (2 * zoom), WORLD_W - vw / (2 * zoom))
      );
      const clampedY = import_phaser.default.Math.Clamp(
        targetCenterY,
        vh / (2 * zoom),
        Math.max(vh / (2 * zoom), WORLD_H - vh / (2 * zoom))
      );
      cam.centerOn(clampedX, clampedY);
    }
    syncState(state2) {
      this.currentState = state2;
      if (!this.bgAutumn || !this.bgWinter) return;
      this.currentSeason = state2.season;
      if (state2.season === "spring") {
        this.targetWinterAlpha = 0;
        this.bgAutumn.setTint(14215368);
      } else if (state2.season === "summer") {
        this.targetWinterAlpha = 0;
        this.bgAutumn.setTint(16052432);
      } else if (state2.season === "autumn") {
        this.targetWinterAlpha = 0.08;
        this.bgAutumn.clearTint();
      } else {
        this.targetWinterAlpha = 1;
        this.bgAutumn.clearTint();
      }
      const farmSt = this.stations.farming;
      if (farmSt) {
        if (state2.season === "winter") {
          farmSt.sprite.setTint(10139596);
        } else {
          farmSt.sprite.clearTint();
        }
        this.redrawStationBadge(farmSt, state2.labor.farming, state2.season === "winter");
      }
      if (this.stations.shelter) {
        this.redrawStationBadge(this.stations.shelter, state2.labor.shelter, false);
      }
      if (this.stations.diplomacy) {
        this.redrawStationBadge(this.stations.diplomacy, state2.labor.diplomacy, false);
      }
      if (this.stations.gold) {
        this.redrawStationBadge(this.stations.gold, state2.labor.gold, false);
      }
      if (state2.meters.shelter < 35) {
        this.fortSprite.setTint(13149324);
      } else {
        this.fortSprite.clearTint();
      }
      this.rebuildSettlerAgents(state2);
      this.updateCameraLayout();
    }
    rebuildSettlerAgents(state2) {
      const assignments = [];
      for (let i = 0; i < state2.labor.farming; i++) assignments.push("farming");
      for (let i = 0; i < state2.labor.shelter; i++) assignments.push("shelter");
      for (let i = 0; i < state2.labor.diplomacy; i++) assignments.push("diplomacy");
      for (let i = 0; i < state2.labor.gold; i++) assignments.push("gold");
      if (state2.season === "winter" && state2.scoutingActive) {
        assignments.push("scout", "scout");
      }
      while (assignments.length < state2.settlers) {
        assignments.push("idle");
      }
      while (this.settlers.length > assignments.length) {
        const removed = this.settlers.pop();
        removed?.sprite.destroy();
      }
      while (this.settlers.length < assignments.length) {
        const sp = this.add.image(FORT_POS.x, FORT_POS.y + 40, "settler_token").setScale(0.18).setDepth(12);
        this.settlers.push({
          sprite: sp,
          task: "idle",
          homeX: FORT_POS.x,
          homeY: FORT_POS.y + 50,
          targetX: FORT_POS.x,
          targetY: FORT_POS.y + 50,
          progress: Math.random(),
          dir: Math.random() > 0.5 ? 1 : -1,
          speed: 0.14 + Math.random() * 0.08,
          phase: Math.random() * Math.PI * 2
        });
      }
      assignments.forEach((task, idx) => {
        const agent = this.settlers[idx];
        agent.task = task;
        const spreadAngle = idx * 2.399 % (Math.PI * 2);
        const spreadR = 26 + idx % 3 * 14;
        agent.homeX = FORT_POS.x + Math.cos(spreadAngle) * 28;
        agent.homeY = FORT_POS.y + 72 + Math.sin(spreadAngle) * 16;
        if (task === "idle") {
          agent.targetX = FORT_POS.x + Math.cos(spreadAngle) * 58;
          agent.targetY = FORT_POS.y + 10 + Math.sin(spreadAngle) * 44;
        } else if (task === "scout") {
          agent.targetX = SCOUT_WOODS_POS.x + Math.cos(spreadAngle) * 40;
          agent.targetY = SCOUT_WOODS_POS.y + Math.sin(spreadAngle) * 30;
        } else {
          const dest = STATION_COORDS[task];
          agent.targetX = dest.x + Math.cos(spreadAngle) * spreadR;
          agent.targetY = dest.y + Math.sin(spreadAngle) * spreadR;
        }
      });
    }
    playTurnFeedback(report) {
      const { deltas, events } = report;
      if (deltas.food !== 0) {
        const sign = deltas.food > 0 ? "+" : "";
        this.spawnFloatText(
          STATION_COORDS.farming.x,
          STATION_COORDS.farming.y - 45,
          `${sign}${deltas.food} Food`,
          deltas.food > 0 ? "#2b5e24" : "#9b1f18"
        );
      }
      if (deltas.shelter !== 0) {
        const sign = deltas.shelter > 0 ? "+" : "";
        this.spawnFloatText(
          STATION_COORDS.shelter.x,
          STATION_COORDS.shelter.y - 45,
          `${sign}${deltas.shelter} Shelter`,
          deltas.shelter > 0 ? "#3b5878" : "#9b1f18"
        );
      }
      if (deltas.diplomacy > 0) {
        this.spawnFloatText(
          STATION_COORDS.diplomacy.x,
          STATION_COORDS.diplomacy.y - 45,
          `+${deltas.diplomacy} Diplomacy`,
          "#6e345d"
        );
      }
      if (deltas.profit > 0) {
        this.spawnFloatText(
          STATION_COORDS.gold.x,
          STATION_COORDS.gold.y - 45,
          `+${deltas.profit} Profit`,
          "#8c610d"
        );
      }
      for (const ev of events) {
        if (ev.visualEffect === "pest_swarm") {
          this.pestBurstTimer = 3.2;
          this.spawnPestSwarm();
        } else if (ev.visualEffect === "freeze") {
          this.cameras.main.shake(260, 3e-3);
        } else if (ev.visualEffect === "starving") {
          this.cameras.main.shake(320, 45e-4);
        }
      }
    }
    spawnFloatText(x, y, text, color) {
      const label = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "24px",
        fontStyle: "bold",
        color,
        backgroundColor: "rgba(247, 237, 214, 0.92)",
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5).setDepth(30);
      this.tweens.add({
        targets: label,
        y: y - 58,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => label.destroy()
      });
    }
    seedAmbientParticles() {
      for (let i = 0; i < 36; i++) {
        const sp = this.add.image(Math.random() * WORLD_W, Math.random() * WORLD_H, "p_leaf").setDepth(22).setAlpha(0.75);
        this.particles.push({
          sprite: sp,
          vx: 14 + Math.random() * 22,
          vy: 12 + Math.random() * 18,
          rotSpeed: (Math.random() - 0.5) * 2.2,
          life: Math.random() * 5,
          maxLife: 5 + Math.random() * 4,
          kind: "leaf"
        });
      }
    }
    spawnPestSwarm() {
      const cx = STATION_COORDS.farming.x;
      const cy = STATION_COORDS.farming.y;
      for (let i = 0; i < 22; i++) {
        const sp = this.add.image(cx + (Math.random() - 0.5) * 240, cy + (Math.random() - 0.5) * 200, "p_pest").setDepth(25).setScale(1.2);
        this.particles.push({
          sprite: sp,
          vx: (Math.random() - 0.5) * 140,
          vy: (Math.random() - 0.5) * 120,
          rotSpeed: 6,
          life: 0,
          maxLife: 2.8 + Math.random() * 0.8,
          kind: "pest"
        });
      }
    }
    stepSimulation(dtSeconds) {
      const dt = Math.min(0.1, Math.max(0, dtSeconds));
      const time = this.time.now * 1e-3;
      if (this.bgWinter) {
        const diff = this.targetWinterAlpha - this.bgWinter.alpha;
        this.bgWinter.alpha += diff * Math.min(1, dt * 2.4);
      }
      if (this.frostVignette) {
        const targetFrost = this.currentSeason === "winter" ? 0.14 : 0;
        this.frostVignette.alpha += (targetFrost - this.frostVignette.alpha) * Math.min(1, dt * 2);
      }
      if (this.hearthGlow) {
        const pulse = 0.28 + Math.sin(time * 7.5) * 0.06 + Math.sin(time * 13.1) * 0.04;
        this.hearthGlow.setAlpha(pulse);
        this.hearthGlow.setScale(0.95 + Math.sin(time * 6.2) * 0.08);
      }
      if (this.councilGlow) {
        const pulse = 0.24 + Math.cos(time * 6.4) * 0.05;
        this.councilGlow.setAlpha(pulse);
      }
      for (const agent of this.settlers) {
        agent.progress += agent.dir * agent.speed * dt;
        if (agent.progress >= 1) {
          agent.progress = 1;
          agent.dir = -1;
        } else if (agent.progress <= 0) {
          agent.progress = 0;
          agent.dir = 1;
        }
        const easeT = 0.5 - 0.5 * Math.cos(agent.progress * Math.PI);
        const x = import_phaser.default.Math.Linear(agent.homeX, agent.targetX, easeT);
        const y = import_phaser.default.Math.Linear(agent.homeY, agent.targetY, easeT);
        const bob = Math.sin(time * 9 + agent.phase) * 2.5;
        const dx = (agent.targetX - agent.homeX) * agent.dir;
        const dy = (agent.targetY - agent.homeY) * agent.dir;
        const angle = Math.atan2(dy, dx) + Math.PI / 2;
        agent.sprite.setPosition(x, y + bob);
        agent.sprite.setRotation(angle);
      }
      if (this.pestBurstTimer > 0) {
        this.pestBurstTimer = Math.max(0, this.pestBurstTimer - dt);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        if (p.kind === "pest") {
          p.life += dt;
          const cx = STATION_COORDS.farming.x;
          const cy = STATION_COORDS.farming.y;
          p.vx += (cx - p.sprite.x) * 1.6 * dt + (Math.random() - 0.5) * 260 * dt;
          p.vy += (cy - p.sprite.y) * 1.6 * dt + (Math.random() - 0.5) * 260 * dt;
          p.sprite.x += p.vx * dt;
          p.sprite.y += p.vy * dt;
          p.sprite.alpha = Math.max(0, 1 - p.life / p.maxLife);
          if (p.life >= p.maxLife) {
            p.sprite.destroy();
            this.particles.splice(i, 1);
          }
          continue;
        }
        const wantWinter = this.currentSeason === "winter";
        if (wantWinter && p.sprite.texture.key !== "p_snow") {
          p.sprite.setTexture("p_snow");
          p.sprite.setScale(0.75 + Math.random() * 0.85);
          p.vx = -38 - Math.random() * 48;
          p.vy = 48 + Math.random() * 55;
        } else if (!wantWinter && p.sprite.texture.key !== "p_leaf") {
          p.sprite.setTexture("p_leaf");
          p.sprite.setScale(0.7 + Math.random() * 0.5);
          p.vx = 14 + Math.random() * 20;
          p.vy = 14 + Math.random() * 18;
        }
        p.sprite.x += p.vx * dt;
        p.sprite.y += p.vy * dt;
        p.sprite.rotation += p.rotSpeed * dt;
        p.sprite.alpha = wantWinter ? 0.82 : this.currentSeason === "autumn" ? 0.72 : 0.28;
        if (p.sprite.x > WORLD_W + 20) p.sprite.x = -16;
        if (p.sprite.x < -20) p.sprite.x = WORLD_W + 16;
        if (p.sprite.y > WORLD_H + 20) p.sprite.y = -16;
      }
    }
    update(_time, delta) {
      this.stepSimulation(delta / 1e3);
    }
  };

  // src/simulation.ts
  var TOTAL_MONTHS = 12;
  var CHARTER_TARGET = 60;
  var SCOUT_WORKERS = 2;
  var MONTHS = [
    { label: "April 1609", season: "spring" },
    { label: "May 1609", season: "spring" },
    { label: "June 1609", season: "spring" },
    { label: "July 1609", season: "summer" },
    { label: "August 1609", season: "summer" },
    { label: "September 1609", season: "summer" },
    { label: "October 1609", season: "autumn" },
    { label: "November 1609", season: "autumn" },
    { label: "December 1609", season: "autumn" },
    { label: "January 1610", season: "winter" },
    { label: "February 1610", season: "winter" },
    { label: "March 1610", season: "winter" }
  ];
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  function getDiplomacyTier(diplomacy) {
    if (diplomacy >= 80) return "Winter Alliance";
    if (diplomacy >= 55) return "Trading Partners";
    if (diplomacy >= 30) return "Wary Neighbors";
    return "Strained Ties";
  }
  function getAssignedCount(state2) {
    const base = state2.labor.farming + state2.labor.shelter + state2.labor.diplomacy + state2.labor.gold;
    return base + (state2.season === "winter" && state2.scoutingActive ? SCOUT_WORKERS : 0);
  }
  function getIdleCount(state2) {
    return Math.max(0, state2.settlers - getAssignedCount(state2));
  }
  function createInitialState() {
    return {
      screen: "title",
      monthIndex: 0,
      totalMonths: TOTAL_MONTHS,
      season: MONTHS[0].season,
      monthLabel: MONTHS[0].label,
      settlers: 12,
      initialSettlers: 12,
      meters: {
        food: 48,
        water: 62,
        shelter: 48,
        health: 82,
        diplomacy: 28,
        profit: 12
      },
      labor: {
        farming: 4,
        shelter: 2,
        diplomacy: 2,
        gold: 4
      },
      emergencyRationing: false,
      scoutingActive: false,
      inkBlotCount: 0,
      starvingMonths: 0,
      victory: false,
      score: 0,
      lastReport: null,
      chronicle: "April 1609: Timber palisade raised by the river clearing. Investors demand gold, yet planting corn and building trade alliances before winter is vital.",
      chronicleSeverity: "normal"
    };
  }
  function rebalanceLaborToSettlers(state2) {
    if (state2.season === "winter") {
      state2.labor.farming = 0;
    }
    if (state2.season !== "winter" || state2.settlers < SCOUT_WORKERS) {
      state2.scoutingActive = false;
    }
    const order = ["gold", "diplomacy", "farming", "shelter"];
    let excess = getAssignedCount(state2) - state2.settlers;
    while (excess > 0) {
      let trimmed = false;
      for (const key of order) {
        if (state2.labor[key] > 0 && excess > 0) {
          state2.labor[key] -= 1;
          excess -= 1;
          trimmed = true;
        }
      }
      if (!trimmed && state2.scoutingActive) {
        state2.scoutingActive = false;
        excess = getAssignedCount(state2) - state2.settlers;
      } else if (!trimmed) {
        break;
      }
    }
  }
  function adjustLabor(state2, task, delta) {
    if (state2.screen !== "playing") return false;
    if (task === "farming" && state2.season === "winter") return false;
    if (delta > 0) {
      const idle = getIdleCount(state2);
      if (idle <= 0) return false;
      state2.labor[task] += 1;
      return true;
    }
    if (delta < 0) {
      if (state2.labor[task] <= 0) return false;
      state2.labor[task] -= 1;
      return true;
    }
    return false;
  }
  function setLaborCount(state2, task, count) {
    if (state2.screen !== "playing") return false;
    if (task === "farming" && state2.season === "winter") return false;
    const target = Math.max(0, Math.floor(count));
    const maxAllowed = state2.labor[task] + getIdleCount(state2);
    const clamped = Math.min(target, maxAllowed);
    if (clamped === state2.labor[task]) return false;
    state2.labor[task] = clamped;
    return true;
  }
  function toggleEmergencyRationing(state2) {
    if (state2.screen !== "playing" || state2.season !== "winter") return false;
    state2.emergencyRationing = !state2.emergencyRationing;
    return true;
  }
  function toggleScoutingParty(state2) {
    if (state2.screen !== "playing" || state2.season !== "winter") return false;
    if (state2.scoutingActive) {
      state2.scoutingActive = false;
      return true;
    }
    if (state2.settlers < SCOUT_WORKERS) return false;
    let need = SCOUT_WORKERS - getIdleCount(state2);
    const borrowOrder = ["gold", "diplomacy", "shelter"];
    for (const key of borrowOrder) {
      while (need > 0 && state2.labor[key] > 0) {
        state2.labor[key] -= 1;
        need -= 1;
      }
    }
    if (getIdleCount(state2) < SCOUT_WORKERS) return false;
    state2.scoutingActive = true;
    return true;
  }
  function projectMonthlyDeltas(state2) {
    const { season, settlers, labor, meters, emergencyRationing, scoutingActive } = state2;
    const farmRate = season === "spring" ? 6 : season === "summer" ? 8 : season === "autumn" ? 5 : 0;
    const waterPenalty = meters.water < 25 ? 0.65 : 1;
    const farmFood = Math.round(labor.farming * farmRate * waterPenalty);
    const tradeFood = meters.diplomacy >= 55 ? Math.round(labor.diplomacy * 2.5 + 3) : 0;
    const rationFactor = season === "winter" && emergencyRationing ? 0.55 : 1;
    const foodConsumed = Math.round(settlers * 2.7 * rationFactor);
    const scoutFood = season === "winter" && scoutingActive ? 15 : 0;
    const scoutShelter = season === "winter" && scoutingActive ? 13 : 0;
    const foodDelta = farmFood + tradeFood + scoutFood - foodConsumed;
    const waterGain = labor.shelter * 4 + (season === "spring" ? 4 : 0);
    const waterUse = Math.round(settlers * 1.15 + labor.gold * 1.2 + (season === "summer" ? 4 : 0));
    const waterDelta = waterGain - waterUse;
    const shelterGain = labor.shelter * 4 + scoutShelter;
    const shelterWear = season === "winter" ? 18 : season === "autumn" ? 8 : 5;
    const shelterDelta = shelterGain - shelterWear;
    const diplomacyGain = labor.diplomacy * 5;
    const diplomacyDrift = labor.diplomacy === 0 && meters.diplomacy > 25 ? -3 : 0;
    const diplomacyDelta = diplomacyGain + diplomacyDrift;
    const profitGain = labor.gold * 6;
    const profitDelta = profitGain;
    let healthDelta = 0;
    const projectedFood = meters.food + foodDelta;
    const projectedWater = meters.water + waterDelta;
    const projectedShelter = meters.shelter + shelterDelta;
    if (projectedFood <= 0) healthDelta -= 18;
    else if (projectedFood < 18) healthDelta -= 7;
    else if (projectedFood >= 45) healthDelta += 4;
    if (projectedWater < 20) healthDelta -= 8;
    if (season === "winter" && projectedShelter < 45) healthDelta -= 10;
    if (season === "winter" && emergencyRationing) healthDelta -= 8;
    if (meters.diplomacy >= 80) healthDelta += 3;
    return {
      food: foodDelta,
      water: waterDelta,
      shelter: shelterDelta,
      health: healthDelta,
      diplomacy: diplomacyDelta,
      profit: profitDelta
    };
  }
  function getStarvingTimeWarning(state2) {
    if (state2.season === "spring" || state2.season === "summer") {
      if (state2.labor.gold > state2.labor.farming && state2.meters.food < 75) {
        return "Historical Warning: Prioritizing gold over corn planting risks a 1609 Starving Time!";
      }
    }
    if (state2.season === "autumn" && state2.meters.food < 65) {
      return "Autumn Warning: Winter halts all farming\u2014stockpile corn and repair the palisade now!";
    }
    if (state2.season === "winter" && state2.meters.shelter < 45) {
      return "Frost Warning: Low palisade & firewood leaves settlers exposed to sudden freezes!";
    }
    return null;
  }
  function computeScore(state2) {
    const m = state2.meters;
    const survivalScore = state2.settlers * 85;
    const resourceScore = m.food * 2 + m.water + m.shelter * 2 + m.health * 2 + m.diplomacy * 3 + Math.min(100, m.profit) * 3;
    const inkPenalty = state2.inkBlotCount * 35;
    const victoryBonus = state2.victory ? 400 : 0;
    return Math.max(0, Math.round(survivalScore + resourceScore + victoryBonus - inkPenalty));
  }
  function advanceMonth(state2) {
    const currentMonth = MONTHS[state2.monthIndex];
    const baseDeltas = projectMonthlyDeltas(state2);
    const events = [];
    let foodMod = 0;
    let waterMod = 0;
    let shelterMod = 0;
    let healthMod = 0;
    let diplomacyMod = 0;
    let profitMod = 0;
    let settlersLost = 0;
    if (state2.monthIndex === 4 || state2.monthIndex === 6) {
      const mitigated = state2.meters.diplomacy >= 55 || state2.meters.shelter >= 65;
      const loss = mitigated ? 7 : 16;
      foodMod -= loss;
      events.push({
        id: "pest_swarm",
        title: mitigated ? "Pest Swarm Contained" : "Locust & Weevil Swarm!",
        detail: mitigated ? `Tight granaries and trade preservation lore limited crop loss to -${loss} Food.` : `Pests raided the corn stores (-${loss} Food). Stronger shelter or Indigenous storage tips help!`,
        severity: mitigated ? "warn" : "crisis",
        inkBlots: mitigated ? 0 : 1,
        sfx: mitigated ? "alert" : "inkblot",
        visualEffect: "pest_swarm"
      });
    }
    if (state2.monthIndex === 7) {
      const projectedProfit = state2.meters.profit + baseDeltas.profit;
      if (projectedProfit < 35) {
        healthMod -= 7;
        events.push({
          id: "charter_penalty",
          title: "Charter Supply Ship Penalty",
          detail: "Investors rebuked low timber & gold shipments (-7 Morale). Assign charter labor when food is secure.",
          severity: "crisis",
          inkBlots: 1,
          sfx: "inkblot"
        });
      } else {
        foodMod += 8;
        shelterMod += 6;
        events.push({
          id: "charter_bonus",
          title: "Charter Vessel Resupply",
          detail: "Satisfied with colonial timber & ore, the ship left salt pork and iron nails (+8 Food, +6 Shelter).",
          severity: "good",
          inkBlots: 0,
          sfx: "coin"
        });
      }
    }
    if ((state2.monthIndex === 5 || state2.monthIndex === 10) && state2.meters.diplomacy >= 55) {
      const strongAlly = state2.meters.diplomacy >= 80;
      const bonusFood = strongAlly ? 18 : 10;
      const bonusShelter = strongAlly ? 10 : 4;
      foodMod += bonusFood;
      shelterMod += bonusShelter;
      events.push({
        id: "trade_alliance",
        title: strongAlly ? "Winter Alliance Aid" : "Peaceful Maize Exchange",
        detail: strongAlly ? `Allied nations shared dried flint corn, furs, and winter lore (+${bonusFood} Food, +${bonusShelter} Shelter).` : `Trading partners bartered baskets of corn and cedar bark (+${bonusFood} Food, +${bonusShelter} Shelter).`,
        severity: "good",
        inkBlots: 0,
        sfx: "chime",
        visualEffect: "trade_gift"
      });
    }
    if (state2.monthIndex === 9 || state2.monthIndex === 10) {
      const projShelter = state2.meters.shelter + baseDeltas.shelter + shelterMod;
      const allianceShield = state2.meters.diplomacy >= 80 ? 12 : 0;
      const effectiveShelter = projShelter + allianceShield;
      if (effectiveShelter < 52) {
        healthMod -= 14;
        shelterMod -= 6;
        events.push({
          id: "deep_freeze",
          title: "Sudden Freezing Temperatures!",
          detail: "A brutal coastal gale froze the creek and pierced weak palisade walls (-14 Health, -6 Shelter).",
          severity: "crisis",
          inkBlots: 2,
          sfx: "wind",
          visualEffect: "freeze"
        });
      } else {
        shelterMod -= 5;
        events.push({
          id: "winter_gale",
          title: "Bitter Frost Weathered",
          detail: "Thick timber walls and hearth fires kept the freezing gale at bay (-5 Shelter wear).",
          severity: "warn",
          inkBlots: 0,
          sfx: "wind",
          visualEffect: "freeze"
        });
      }
    }
    if (state2.season === "winter" && state2.scoutingActive) {
      const risky = state2.meters.shelter < 45 && state2.meters.health < 55;
      if (risky) {
        settlersLost += 1;
        healthMod -= 6;
        events.push({
          id: "scout_frostbite",
          title: "Scouting Party Caught in Squall",
          detail: "Scouts hauled back firewood and game, but 1 colonist succumbed to severe frostbite in the deep woods.",
          severity: "crisis",
          inkBlots: 1,
          sfx: "inkblot",
          visualEffect: "scout_return"
        });
      } else {
        events.push({
          id: "scout_success",
          title: "Scouts Returned with Firewood & Game",
          detail: "Your woodland scouts returned safely with cedar logs (+12 Shelter) and winter forage (+14 Food).",
          severity: "good",
          inkBlots: 0,
          sfx: "hammer",
          visualEffect: "scout_return"
        });
      }
    }
    const totalDeltas = {
      food: baseDeltas.food + foodMod,
      water: baseDeltas.water + waterMod,
      shelter: baseDeltas.shelter + shelterMod,
      health: baseDeltas.health + healthMod,
      diplomacy: baseDeltas.diplomacy + diplomacyMod,
      profit: baseDeltas.profit + profitMod
    };
    state2.meters.food = clamp(state2.meters.food + totalDeltas.food, 0, 120);
    state2.meters.water = clamp(state2.meters.water + totalDeltas.water, 0, 100);
    state2.meters.shelter = clamp(state2.meters.shelter + totalDeltas.shelter, 0, 100);
    state2.meters.health = clamp(state2.meters.health + totalDeltas.health, 0, 100);
    state2.meters.diplomacy = clamp(state2.meters.diplomacy + totalDeltas.diplomacy, 0, 100);
    state2.meters.profit = clamp(state2.meters.profit + totalDeltas.profit, 0, 120);
    if (state2.meters.food === 0) {
      state2.starvingMonths += 1;
      const starvLoss = state2.meters.health < 35 ? 3 : 2;
      settlersLost += starvLoss;
      events.push({
        id: "starving_time",
        title: "1609 Starving Time!",
        detail: `Granaries stand empty. ${starvLoss} settlers perished from hunger\u2014redirect labor to food or trade immediately!`,
        severity: "crisis",
        inkBlots: 2,
        sfx: "inkblot",
        visualEffect: "starving"
      });
    } else if (state2.meters.health <= 15) {
      settlersLost += 2;
      events.push({
        id: "sickness",
        title: "Winter Sickness & Exhaustion",
        detail: "Critically low health claimed 2 colonists. Restore water, shelter, and rations.",
        severity: "crisis",
        inkBlots: 1,
        sfx: "inkblot"
      });
    }
    state2.settlers = Math.max(0, state2.settlers - settlersLost);
    const addedBlots = events.reduce((acc, ev) => acc + ev.inkBlots, 0);
    if (addedBlots > 0) {
      state2.inkBlotCount = Math.min(8, state2.inkBlotCount + addedBlots);
    } else if (state2.meters.food >= 35 && state2.meters.health >= 65 && state2.inkBlotCount > 0) {
      state2.inkBlotCount = Math.max(0, state2.inkBlotCount - 1);
    }
    const finishedYear = state2.monthIndex >= TOTAL_MONTHS - 1;
    if (state2.settlers <= 0) {
      state2.screen = "gameover";
      state2.victory = false;
    } else if (finishedYear) {
      state2.screen = "gameover";
      state2.victory = true;
    } else {
      state2.monthIndex += 1;
      const nextMonth = MONTHS[state2.monthIndex];
      const enteredWinter = state2.season !== "winter" && nextMonth.season === "winter";
      state2.season = nextMonth.season;
      state2.monthLabel = nextMonth.label;
      if (enteredWinter) {
        const freed = state2.labor.farming;
        state2.labor.farming = 0;
        state2.labor.shelter += Math.ceil(freed * 0.6);
        state2.labor.diplomacy += Math.floor(freed * 0.4);
        events.push({
          id: "winter_arrives",
          title: "Winter Descends \u2014 Fields Frozen",
          detail: "Soil is frozen solid; corn farming halts. Emergency Rationing and Deep-Woods Scouting are now unlocked!",
          severity: "warn",
          inkBlots: 0,
          sfx: "wind",
          visualEffect: "freeze"
        });
      }
      rebalanceLaborToSettlers(state2);
    }
    let summaryText = `${currentMonth.label} settled cleanly. Stores updated for ${state2.monthLabel}.`;
    let severity = "normal";
    if (events.length > 0) {
      const primary = events.find((e) => e.severity === "crisis") ?? events.find((e) => e.severity === "warn") ?? events[0];
      summaryText = `${primary.title} ${primary.detail}`;
      severity = primary.severity;
    } else if (totalDeltas.food > 8 && totalDeltas.shelter >= 0) {
      summaryText = `${currentMonth.label}: Strong harvest and steady timber work kept the settlement thriving.`;
      severity = "good";
    }
    state2.chronicle = summaryText;
    state2.chronicleSeverity = severity === "crisis" ? "warn" : severity;
    state2.score = computeScore(state2);
    const report = {
      monthIndex: currentMonth ? state2.monthIndex : 0,
      monthLabel: currentMonth.label,
      season: currentMonth.season,
      deltas: totalDeltas,
      settlersLost,
      events,
      summaryText,
      severity
    };
    state2.lastReport = report;
    return report;
  }

  // src/ui/LedgerUI.ts
  var METERS = [
    { key: "food", label: "Food (Corn)", max: 120, fillClass: "fill-food", dangerBelow: 22 },
    { key: "water", label: "Fresh Water", max: 100, fillClass: "fill-water", dangerBelow: 25 },
    { key: "shelter", label: "Shelter / Fort", max: 100, fillClass: "fill-shelter", dangerBelow: 40 },
    { key: "health", label: "Health / Morale", max: 100, fillClass: "fill-health", dangerBelow: 35 },
    { key: "diplomacy", label: "Trade Diplomacy", max: 100, fillClass: "fill-diplomacy", dangerBelow: 18 },
    { key: "profit", label: "Charter Profit", max: 100, fillClass: "fill-profit", dangerBelow: -1 }
  ];
  var TASK_SPECS = [
    {
      key: "farming",
      name: "Corn & Staple Farming",
      desc: (s) => s.season === "winter" ? "Soil frozen \u2014 farming halted until Spring" : s.season === "summer" ? "Peak harvest (+8 Food / settler)" : s.season === "spring" ? "Spring planting (+6 Food / settler)" : "Late harvest (+5 Food / settler)"
    },
    {
      key: "shelter",
      name: "Water & Palisade",
      desc: () => "Draws Fresh Water (+4) & fortifies Shelter (+4)"
    },
    {
      key: "diplomacy",
      name: "Trade Diplomacy",
      desc: (s) => s.meters.diplomacy >= 55 ? "Builds Alliance (+5) & barters Maize (+2.5 Food)" : "Builds standing (+5); 55+ unlocks Maize trade"
    },
    {
      key: "gold",
      name: "Gold & Timber Charter",
      desc: () => "Charter Profit (+6), uses water; yields no food"
    }
  ];
  var INK_BLOT_SLOTS = [
    { left: "-18px", top: "-14px", size: 88, rot: 12 },
    { right: "-22px", top: "42px", size: 96, rot: -24 },
    { left: "-24px", bottom: "92px", size: 92, rot: 48 },
    { right: "-18px", bottom: "-18px", size: 108, rot: -15 },
    { left: "38%", top: "-28px", size: 74, rot: 80 },
    { right: "-26px", top: "48%", size: 86, rot: 33 },
    { left: "-22px", top: "44%", size: 84, rot: -42 },
    { left: "22%", bottom: "-26px", size: 94, rot: 19 }
  ];
  var INK_SVG_PATH = "M49,8 C60,6 68,17 76,19 C86,22 94,30 90,41 C87,49 95,58 91,68 C87,79 74,80 67,87 C58,95 45,93 36,87 C26,81 13,82 10,70 C7,59 15,51 11,41 C7,29 17,19 28,17 C36,15 41,9 49,8 Z";
  var LedgerUI = class {
    cb;
    topRibbon;
    ledgerPanel;
    titleModal;
    helpModal;
    endModal;
    seasonBadge;
    dateLabel;
    turnLabel;
    settlersLabel;
    unassignedLabel;
    diplomacyTierEl;
    laborSummaryEl;
    metersGrid;
    laborList;
    winterBox;
    btnRationing;
    btnScouting;
    chronicleBox;
    inkStainLabel;
    btnMute;
    btnEndTurn;
    inkBlotLayer;
    inkBlotEls = [];
    bestRecordLine;
    endEyebrow;
    endTitle;
    endLead;
    endStats;
    endRecordLine;
    highlightedTask = null;
    highlightTimer = null;
    constructor(callbacks) {
      this.cb = callbacks;
      this.topRibbon = document.getElementById("top-ribbon");
      this.ledgerPanel = document.getElementById("ledger-panel");
      this.titleModal = document.getElementById("title-modal");
      this.helpModal = document.getElementById("help-modal");
      this.endModal = document.getElementById("end-modal");
      this.seasonBadge = document.getElementById("season-badge");
      this.dateLabel = document.getElementById("date-label");
      this.turnLabel = document.getElementById("turn-label");
      this.settlersLabel = document.getElementById("settlers-label");
      this.unassignedLabel = document.getElementById("unassigned-label");
      this.diplomacyTierEl = document.getElementById("diplomacy-tier");
      this.laborSummaryEl = document.getElementById("labor-summary");
      this.metersGrid = document.getElementById("meters-grid");
      this.laborList = document.getElementById("labor-list");
      this.winterBox = document.getElementById("winter-box");
      this.btnRationing = document.getElementById("btn-rationing");
      this.btnScouting = document.getElementById("btn-scouting");
      this.chronicleBox = document.getElementById("chronicle-box");
      this.inkStainLabel = document.getElementById("ink-stain-label");
      this.btnMute = document.getElementById("btn-mute");
      this.btnEndTurn = document.getElementById("btn-end-turn");
      this.inkBlotLayer = document.getElementById("ink-blot-layer");
      this.bestRecordLine = document.getElementById("best-record-line");
      this.endEyebrow = document.getElementById("end-eyebrow");
      this.endTitle = document.getElementById("end-title");
      this.endLead = document.getElementById("end-lead");
      this.endStats = document.getElementById("end-stats");
      this.endRecordLine = document.getElementById("end-record-line");
      this.buildInkBlots();
      this.bindStaticButtons();
    }
    buildInkBlots() {
      this.inkBlotLayer.innerHTML = "";
      this.inkBlotEls = [];
      const ns = "http://www.w3.org/2000/svg";
      for (const slot of INK_BLOT_SLOTS) {
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.setAttribute("width", String(slot.size));
        svg.setAttribute("height", String(slot.size));
        svg.classList.add("ink-blot-svg");
        if (slot.left !== void 0) svg.style.left = slot.left;
        if (slot.right !== void 0) svg.style.right = slot.right;
        if (slot.top !== void 0) svg.style.top = slot.top;
        if (slot.bottom !== void 0) svg.style.bottom = slot.bottom;
        svg.style.rotate = `${slot.rot}deg`;
        const p1 = document.createElementNS(ns, "path");
        p1.setAttribute("d", INK_SVG_PATH);
        p1.setAttribute("fill", "#19120e");
        svg.appendChild(p1);
        const drops = [
          { cx: 14, cy: 14, r: 5 },
          { cx: 88, cy: 18, r: 4 },
          { cx: 84, cy: 86, r: 5.5 }
        ];
        for (const d of drops) {
          const c = document.createElementNS(ns, "circle");
          c.setAttribute("cx", String(d.cx));
          c.setAttribute("cy", String(d.cy));
          c.setAttribute("r", String(d.r));
          c.setAttribute("fill", "#19120e");
          svg.appendChild(c);
        }
        this.inkBlotLayer.appendChild(svg);
        this.inkBlotEls.push(svg);
      }
    }
    bindStaticButtons() {
      const btnStart = document.getElementById("btn-start");
      const btnRestart = document.getElementById("btn-restart");
      const btnHelp = document.getElementById("btn-help");
      const btnCloseHelp = document.getElementById("btn-close-help");
      btnStart.addEventListener("click", () => this.cb.onStart());
      btnRestart.addEventListener("click", () => this.cb.onRestart());
      this.btnEndTurn.addEventListener("click", () => this.cb.onEndTurn());
      this.btnRationing.addEventListener("click", () => this.cb.onToggleRationing());
      this.btnScouting.addEventListener("click", () => this.cb.onToggleScouting());
      this.btnMute.addEventListener("click", () => this.cb.onToggleMute());
      btnHelp.addEventListener("click", () => {
        this.helpModal.classList.remove("hidden");
      });
      btnCloseHelp.addEventListener("click", () => {
        this.helpModal.classList.add("hidden");
      });
    }
    setMutedLabel(muted) {
      this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
    }
    setLifetimeRecord(record2) {
      if (record2.runsPlayed > 0) {
        this.bestRecordLine.textContent = `Best Ledger Score: ${record2.bestScore}  \u2022  Winters Survived: ${record2.victories} / ${record2.runsPlayed}`;
      } else {
        this.bestRecordLine.textContent = "";
      }
    }
    highlightTask(task) {
      this.highlightedTask = task;
      if (this.highlightTimer !== null) {
        window.clearTimeout(this.highlightTimer);
      }
      this.highlightTimer = window.setTimeout(() => {
        this.highlightedTask = null;
        const rows = this.laborList.querySelectorAll(".labor-row");
        rows.forEach((r) => r.classList.remove("highlighted"));
      }, 900);
    }
    render(state2, record2) {
      this.setLifetimeRecord(record2);
      if (state2.screen === "title") {
        this.titleModal.classList.remove("hidden");
        this.endModal.classList.add("hidden");
        this.ledgerPanel.classList.add("hidden");
        this.topRibbon.style.display = "none";
        return;
      }
      this.titleModal.classList.add("hidden");
      this.topRibbon.style.display = "flex";
      this.ledgerPanel.classList.remove("hidden");
      this.seasonBadge.textContent = state2.season.toUpperCase();
      this.seasonBadge.className = `season-badge ${state2.season}`;
      this.dateLabel.textContent = state2.monthLabel;
      this.turnLabel.textContent = `Month ${state2.monthIndex + 1} / ${state2.totalMonths}`;
      this.settlersLabel.textContent = `${state2.settlers} Settler${state2.settlers === 1 ? "" : "s"}`;
      const idle = getIdleCount(state2);
      const assigned = getAssignedCount(state2);
      this.unassignedLabel.textContent = `Idle: ${idle}`;
      this.laborSummaryEl.textContent = `${assigned} / ${state2.settlers} Assigned`;
      this.diplomacyTierEl.textContent = getDiplomacyTier(state2.meters.diplomacy);
      this.inkBlotEls.forEach((el, idx) => {
        el.classList.toggle("active", idx < state2.inkBlotCount);
      });
      this.inkStainLabel.textContent = state2.inkBlotCount === 0 ? "Parchment Clean" : state2.inkBlotCount <= 2 ? "Ink Smudged" : state2.inkBlotCount <= 5 ? "Blotted in Crisis" : "Heavily Stained!";
      const deltas = projectMonthlyDeltas(state2);
      this.metersGrid.innerHTML = "";
      for (const spec of METERS) {
        const val = state2.meters[spec.key];
        const delta = deltas[spec.key];
        const pct = Math.max(0, Math.min(100, val / spec.max * 100));
        const critical = spec.dangerBelow >= 0 && val <= spec.dangerBelow;
        const card = document.createElement("div");
        card.className = `meter-card${critical ? " critical" : ""}`;
        const deltaSign = delta > 0 ? `+${delta}` : delta < 0 ? `${delta}` : "0";
        const deltaClass = delta > 0 ? "pos" : delta < 0 ? "neg" : "flat";
        card.innerHTML = `
        <div class="meter-top">
          <span class="meter-label">${spec.label}</span>
          <span class="meter-nums">
            <span class="meter-val">${val}</span>
            <span class="meter-delta ${deltaClass}">(${deltaSign})</span>
          </span>
        </div>
        <div class="meter-track">
          <div class="meter-fill ${spec.fillClass}" style="width: ${pct}%"></div>
        </div>
      `;
        this.metersGrid.appendChild(card);
      }
      this.laborList.innerHTML = "";
      for (const task of TASK_SPECS) {
        const frozen = task.key === "farming" && state2.season === "winter";
        const count = state2.labor[task.key];
        const row = document.createElement("div");
        row.className = `labor-row${frozen ? " frozen" : ""}${this.highlightedTask === task.key ? " highlighted" : ""}`;
        const info = document.createElement("div");
        info.className = "labor-info";
        info.innerHTML = `
        <div class="labor-name">${task.name}</div>
        <div class="labor-desc">${task.desc(state2)}</div>
      `;
        const controls = document.createElement("div");
        controls.className = "labor-controls";
        const btnMinus = document.createElement("button");
        btnMinus.type = "button";
        btnMinus.className = "step-btn";
        btnMinus.textContent = "\u2212";
        btnMinus.setAttribute("aria-label", `Remove settler from ${task.name}`);
        btnMinus.disabled = frozen || count <= 0 || state2.screen !== "playing";
        btnMinus.addEventListener("click", () => this.cb.onAdjustLabor(task.key, -1));
        const countEl = document.createElement("span");
        countEl.className = "worker-count";
        countEl.textContent = String(count);
        const btnPlus = document.createElement("button");
        btnPlus.type = "button";
        btnPlus.className = "step-btn";
        btnPlus.textContent = "+";
        btnPlus.setAttribute("aria-label", `Assign settler to ${task.name}`);
        btnPlus.disabled = frozen || idle <= 0 || state2.screen !== "playing";
        btnPlus.addEventListener("click", () => this.cb.onAdjustLabor(task.key, 1));
        controls.append(btnMinus, countEl, btnPlus);
        row.append(info, controls);
        this.laborList.appendChild(row);
      }
      if (state2.season === "winter") {
        this.winterBox.classList.remove("hidden");
        this.btnRationing.textContent = state2.emergencyRationing ? "Active" : "Off";
        this.btnRationing.classList.toggle("active", state2.emergencyRationing);
        this.btnRationing.disabled = state2.screen !== "playing";
        this.btnScouting.textContent = state2.scoutingActive ? "Dispatched" : "Send (2)";
        this.btnScouting.classList.toggle("active", state2.scoutingActive);
        this.btnScouting.disabled = state2.screen !== "playing" || !state2.scoutingActive && state2.settlers < SCOUT_WORKERS;
      } else {
        this.winterBox.classList.add("hidden");
      }
      const warning = getStarvingTimeWarning(state2);
      if (warning) {
        this.chronicleBox.textContent = `${warning} \u2014 ${state2.chronicle}`;
        this.chronicleBox.className = "chronicle-box warn";
      } else {
        this.chronicleBox.textContent = state2.chronicle;
        this.chronicleBox.className = `chronicle-box${state2.chronicleSeverity === "warn" ? " warn" : state2.chronicleSeverity === "good" ? " good" : ""}`;
      }
      this.btnEndTurn.textContent = state2.monthIndex === state2.totalMonths - 1 ? "Sign Final Winter Ledger" : `Sign Ledger & End ${state2.monthLabel.split(" ")[0]}`;
      if (state2.screen === "gameover") {
        this.renderEndModal(state2, record2);
        this.endModal.classList.remove("hidden");
      } else {
        this.endModal.classList.add("hidden");
      }
    }
    renderEndModal(state2, record2) {
      const charterMet = state2.meters.profit >= CHARTER_TARGET;
      const allianceMet = state2.meters.diplomacy >= 55;
      if (state2.victory) {
        this.endEyebrow.textContent = "Spring Thaw \u2022 March 1610";
        this.endTitle.textContent = charterMet && allianceMet ? "Colony Thrived Through Winter!" : "Winter Endured!";
        this.endLead.textContent = charterMet && allianceMet ? `With ${state2.settlers} settlers alive, a flourishing trade alliance, and ${state2.meters.profit} Charter Profit, your settlement stands secure for the coming year.` : `You brought ${state2.settlers} settlers alive through the bitter Atlantic winter. ${!charterMet ? "Investors hoped for 60+ Charter Profit, " : ""}${!allianceMet ? "stronger Indigenous trade ties would ease future winters, " : ""}yet the settlement endures!`;
      } else {
        this.endEyebrow.textContent = "Settlement Lost \u2022 Ledger Stained";
        this.endTitle.textContent = "The Colony Perished";
        this.endLead.textContent = state2.starvingMonths > 0 ? "Empty granaries reproduced the 1609 Starving Time. Plant staple corn in Spring & Summer and build peaceful trade alliances before winter freezes the earth." : "Harsh frost, sickness, and exhausted stores claimed the settlement. Keep water, palisade shelter, and winter diplomacy strong.";
      }
      this.endStats.innerHTML = `
      <div class="stat-box"><div class="k">Settlers</div><div class="v">${state2.settlers} / ${state2.initialSettlers}</div></div>
      <div class="stat-box"><div class="k">Charter Profit</div><div class="v">${state2.meters.profit}</div></div>
      <div class="stat-box"><div class="k">Ledger Score</div><div class="v">${state2.score}</div></div>
    `;
      this.endRecordLine.textContent = `Best Ledger Score: ${record2.bestScore}  \u2022  Winters Survived: ${record2.victories} / ${record2.runsPlayed}`;
    }
  };

  // src/main.ts
  var RECORD_STORAGE_KEY = "winter_colony_ledger_record_v1";
  var DEFAULT_RECORD = {
    bestScore: 0,
    victories: 0,
    runsPlayed: 0
  };
  var state = createInitialState();
  var record = { ...DEFAULT_RECORD };
  var audio = new ColonyAudio();
  var colonyScene = null;
  var ui = null;
  var phaserGame = null;
  var paused = false;
  function syncAll() {
    colonyScene?.syncState(state);
    ui?.render(state, record);
    updateWindowHandle();
  }
  function updateWindowHandle() {
    if (!window.game) return;
    window.game.state = {
      screen: state.screen,
      score: state.score,
      lives: state.settlers,
      month: state.monthIndex + 1,
      season: state.season,
      settlers: state.settlers,
      meters: { ...state.meters },
      inkBlotCount: state.inkBlotCount,
      victory: state.victory,
      player: { x: 960, y: 455 }
    };
  }
  async function hydrateRecord() {
    try {
      const loaded = await loadState(RECORD_STORAGE_KEY, DEFAULT_RECORD);
      if (loaded && typeof loaded === "object") {
        record = {
          bestScore: Number.isFinite(loaded.bestScore) ? Number(loaded.bestScore) : 0,
          victories: Number.isFinite(loaded.victories) ? Number(loaded.victories) : 0,
          runsPlayed: Number.isFinite(loaded.runsPlayed) ? Number(loaded.runsPlayed) : 0
        };
        ui?.setLifetimeRecord(record);
      }
    } catch {
    }
  }
  async function persistRecordOnEnd() {
    record = {
      bestScore: Math.max(record.bestScore, state.score),
      victories: record.victories + (state.victory ? 1 : 0),
      runsPlayed: record.runsPlayed + 1
    };
    try {
      await saveState(RECORD_STORAGE_KEY, record);
    } catch {
    }
  }
  function handleStartGame() {
    void audio.unlockAndStart();
    audio.playQuill();
    state = createInitialState();
    state.screen = "playing";
    syncAll();
  }
  function handleRestartGame() {
    void audio.unlockAndStart();
    audio.playQuill();
    state = createInitialState();
    state.screen = "playing";
    syncAll();
  }
  function handleAdjustLabor(task, delta) {
    if (adjustLabor(state, task, delta)) {
      void audio.unlockAndStart();
      audio.playQuill();
      syncAll();
    }
  }
  function handleStationClick(task) {
    if (state.screen !== "playing") return;
    ui?.highlightTask(task);
    if (adjustLabor(state, task, 1)) {
      void audio.unlockAndStart();
      audio.playQuill();
      syncAll();
    } else {
      audio.playQuill();
    }
  }
  function handleToggleRationing() {
    if (toggleEmergencyRationing(state)) {
      void audio.unlockAndStart();
      audio.playQuill();
      syncAll();
    }
  }
  function handleToggleScouting() {
    if (toggleScoutingParty(state)) {
      void audio.unlockAndStart();
      audio.playQuill();
      syncAll();
    }
  }
  function handleEndTurn() {
    if (state.screen !== "playing") return;
    void audio.unlockAndStart();
    const report = advanceMonth(state);
    colonyScene?.playTurnFeedback(report);
    const hasInkBlot = report.events.some((e) => e.inkBlots > 0);
    const hasFreeze = report.events.some((e) => e.sfx === "wind");
    const hasChime = report.events.some((e) => e.sfx === "chime");
    const hasCoin = report.events.some((e) => e.sfx === "coin");
    const hasAlert = report.events.some((e) => e.sfx === "alert");
    if (hasInkBlot) {
      audio.playInkBlot();
    } else if (hasFreeze || state.season === "winter") {
      audio.playWind();
    } else if (hasChime) {
      audio.playChime();
    } else if (hasCoin || state.labor.gold >= 3) {
      audio.playCoin();
    } else if (hasAlert) {
      audio.playAlert();
    } else {
      audio.playHammer();
    }
    const postScreen = state.screen;
    if (postScreen === "gameover") {
      if (state.victory) {
        audio.playChime();
      } else {
        audio.playInkBlot();
      }
      void persistRecordOnEnd().then(() => ui?.render(state, record));
    }
    syncAll();
  }
  function handleToggleMute() {
    void audio.unlockAndStart();
    const muted = audio.toggleMute();
    ui?.setMutedLabel(muted);
  }
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    ui = new LedgerUI({
      onStart: handleStartGame,
      onRestart: handleRestartGame,
      onAdjustLabor: handleAdjustLabor,
      onToggleRationing: handleToggleRationing,
      onToggleScouting: handleToggleScouting,
      onEndTurn: handleEndTurn,
      onToggleMute: handleToggleMute
    });
    ui.setMutedLabel(audio.isMuted());
    colonyScene = new ColonyScene();
    colonyScene.setCallbacks(handleStationClick, () => {
      syncAll();
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#231911",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        powerPreference: "default"
      },
      scene: [colonyScene]
    };
    phaserGame = new import_phaser2.default.Game(config);
    const container = document.getElementById("game-container");
    container?.addEventListener(
      "webglcontextlost",
      (ev) => {
        ev.preventDefault();
      },
      false
    );
    window.addEventListener("keydown", (ev) => {
      if (ev.code === "KeyM") {
        handleToggleMute();
      } else if (ev.code === "Enter" || ev.code === "Space") {
        if (state.screen === "title") {
          ev.preventDefault();
          handleStartGame();
        }
      }
    });
    window.game = {
      state: {
        screen: state.screen,
        score: state.score,
        lives: state.settlers,
        month: state.monthIndex + 1,
        season: state.season,
        settlers: state.settlers,
        meters: { ...state.meters },
        inkBlotCount: state.inkBlotCount,
        victory: state.victory,
        player: { x: 960, y: 455 }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 30));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          colonyScene?.stepSimulation(dt);
        }
      },
      pause() {
        paused = true;
        phaserGame?.scene.pause("ColonyScene");
      },
      resume() {
        if (!paused) return;
        paused = false;
        phaserGame?.scene.resume("ColonyScene");
      },
      startGame() {
        handleStartGame();
      },
      advanceTurn() {
        handleEndTurn();
      },
      setAllocation(task, count) {
        if (setLaborCount(state, task, count)) {
          syncAll();
        }
      },
      toggleRationing() {
        handleToggleRationing();
      },
      toggleScouting() {
        handleToggleScouting();
      }
    };
    void hydrateRecord();
    syncAll();
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTFvY2JCZy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9Db2xvbnlTY2VuZS50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvTGVkZ2VyVUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IENvbG9ueUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBDb2xvbnlTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0NvbG9ueVNjZW5lJztcbmltcG9ydCB7XG4gIGFkanVzdExhYm9yLFxuICBhZHZhbmNlTW9udGgsXG4gIGNyZWF0ZUluaXRpYWxTdGF0ZSxcbiAgc2V0TGFib3JDb3VudCxcbiAgdG9nZ2xlRW1lcmdlbmN5UmF0aW9uaW5nLFxuICB0b2dnbGVTY291dGluZ1BhcnR5LFxufSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBDb2xvbnlTdGF0ZSwgTGlmZXRpbWVSZWNvcmQsIFRhc2tLZXkgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IExlZGdlclVJIH0gZnJvbSAnLi91aS9MZWRnZXJVSSc7XG5cbmNvbnN0IFJFQ09SRF9TVE9SQUdFX0tFWSA9ICd3aW50ZXJfY29sb255X2xlZGdlcl9yZWNvcmRfdjEnO1xuY29uc3QgREVGQVVMVF9SRUNPUkQ6IExpZmV0aW1lUmVjb3JkID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIHZpY3RvcmllczogMCxcbiAgcnVuc1BsYXllZDogMCxcbn07XG5cbmxldCBzdGF0ZTogQ29sb255U3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbmxldCByZWNvcmQ6IExpZmV0aW1lUmVjb3JkID0geyAuLi5ERUZBVUxUX1JFQ09SRCB9O1xuY29uc3QgYXVkaW8gPSBuZXcgQ29sb255QXVkaW8oKTtcbmxldCBjb2xvbnlTY2VuZTogQ29sb255U2NlbmUgfCBudWxsID0gbnVsbDtcbmxldCB1aTogTGVkZ2VyVUkgfCBudWxsID0gbnVsbDtcbmxldCBwaGFzZXJHYW1lOiBQaGFzZXIuR2FtZSB8IG51bGwgPSBudWxsO1xubGV0IHBhdXNlZCA9IGZhbHNlO1xuXG5mdW5jdGlvbiBzeW5jQWxsKCk6IHZvaWQge1xuICBjb2xvbnlTY2VuZT8uc3luY1N0YXRlKHN0YXRlKTtcbiAgdWk/LnJlbmRlcihzdGF0ZSwgcmVjb3JkKTtcbiAgdXBkYXRlV2luZG93SGFuZGxlKCk7XG59XG5cbmZ1bmN0aW9uIHVwZGF0ZVdpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgaWYgKCF3aW5kb3cuZ2FtZSkgcmV0dXJuO1xuICB3aW5kb3cuZ2FtZS5zdGF0ZSA9IHtcbiAgICBzY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICBzY29yZTogc3RhdGUuc2NvcmUsXG4gICAgbGl2ZXM6IHN0YXRlLnNldHRsZXJzLFxuICAgIG1vbnRoOiBzdGF0ZS5tb250aEluZGV4ICsgMSxcbiAgICBzZWFzb246IHN0YXRlLnNlYXNvbixcbiAgICBzZXR0bGVyczogc3RhdGUuc2V0dGxlcnMsXG4gICAgbWV0ZXJzOiB7IC4uLnN0YXRlLm1ldGVycyB9LFxuICAgIGlua0Jsb3RDb3VudDogc3RhdGUuaW5rQmxvdENvdW50LFxuICAgIHZpY3Rvcnk6IHN0YXRlLnZpY3RvcnksXG4gICAgcGxheWVyOiB7IHg6IDk2MCwgeTogNDU1IH0sXG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGh5ZHJhdGVSZWNvcmQoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZFN0YXRlPFBhcnRpYWw8TGlmZXRpbWVSZWNvcmQ+PihSRUNPUkRfU1RPUkFHRV9LRVksIERFRkFVTFRfUkVDT1JEKTtcbiAgICBpZiAobG9hZGVkICYmIHR5cGVvZiBsb2FkZWQgPT09ICdvYmplY3QnKSB7XG4gICAgICByZWNvcmQgPSB7XG4gICAgICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5iZXN0U2NvcmUpID8gTnVtYmVyKGxvYWRlZC5iZXN0U2NvcmUpIDogMCxcbiAgICAgICAgdmljdG9yaWVzOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLnZpY3RvcmllcykgPyBOdW1iZXIobG9hZGVkLnZpY3RvcmllcykgOiAwLFxuICAgICAgICBydW5zUGxheWVkOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLnJ1bnNQbGF5ZWQpID8gTnVtYmVyKGxvYWRlZC5ydW5zUGxheWVkKSA6IDAsXG4gICAgICB9O1xuICAgICAgdWk/LnNldExpZmV0aW1lUmVjb3JkKHJlY29yZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBGYWxsYmFjayB0byBkZWZhdWx0cyBpZiBzdG9yYWdlIHVuYXZhaWxhYmxlXG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdFJlY29yZE9uRW5kKCk6IFByb21pc2U8dm9pZD4ge1xuICByZWNvcmQgPSB7XG4gICAgYmVzdFNjb3JlOiBNYXRoLm1heChyZWNvcmQuYmVzdFNjb3JlLCBzdGF0ZS5zY29yZSksXG4gICAgdmljdG9yaWVzOiByZWNvcmQudmljdG9yaWVzICsgKHN0YXRlLnZpY3RvcnkgPyAxIDogMCksXG4gICAgcnVuc1BsYXllZDogcmVjb3JkLnJ1bnNQbGF5ZWQgKyAxLFxuICB9O1xuICB0cnkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShSRUNPUkRfU1RPUkFHRV9LRVksIHJlY29yZCk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBzdG9yYWdlIHF1b3RhIGVycm9yc1xuICB9XG59XG5cbmZ1bmN0aW9uIGhhbmRsZVN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICBhdWRpby5wbGF5UXVpbGwoKTtcbiAgc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICBzeW5jQWxsKCk7XG59XG5cbmZ1bmN0aW9uIGhhbmRsZVJlc3RhcnRHYW1lKCk6IHZvaWQge1xuICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gIGF1ZGlvLnBsYXlRdWlsbCgpO1xuICBzdGF0ZSA9IGNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICBzdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gIHN5bmNBbGwoKTtcbn1cblxuZnVuY3Rpb24gaGFuZGxlQWRqdXN0TGFib3IodGFzazogVGFza0tleSwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICBpZiAoYWRqdXN0TGFib3Ioc3RhdGUsIHRhc2ssIGRlbHRhKSkge1xuICAgIHZvaWQgYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICBhdWRpby5wbGF5UXVpbGwoKTtcbiAgICBzeW5jQWxsKCk7XG4gIH1cbn1cblxuZnVuY3Rpb24gaGFuZGxlU3RhdGlvbkNsaWNrKHRhc2s6IFRhc2tLZXkpOiB2b2lkIHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gIHVpPy5oaWdobGlnaHRUYXNrKHRhc2spO1xuICBpZiAoYWRqdXN0TGFib3Ioc3RhdGUsIHRhc2ssIDEpKSB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIGF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgIHN5bmNBbGwoKTtcbiAgfSBlbHNlIHtcbiAgICBhdWRpby5wbGF5UXVpbGwoKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBoYW5kbGVUb2dnbGVSYXRpb25pbmcoKTogdm9pZCB7XG4gIGlmICh0b2dnbGVFbWVyZ2VuY3lSYXRpb25pbmcoc3RhdGUpKSB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIGF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgIHN5bmNBbGwoKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBoYW5kbGVUb2dnbGVTY291dGluZygpOiB2b2lkIHtcbiAgaWYgKHRvZ2dsZVNjb3V0aW5nUGFydHkoc3RhdGUpKSB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIGF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgIHN5bmNBbGwoKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBoYW5kbGVFbmRUdXJuKCk6IHZvaWQge1xuICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuXG4gIGNvbnN0IHJlcG9ydCA9IGFkdmFuY2VNb250aChzdGF0ZSk7XG4gIGNvbG9ueVNjZW5lPy5wbGF5VHVybkZlZWRiYWNrKHJlcG9ydCk7XG5cbiAgLy8gUGxheSBjcmlzcCBjb250ZXh0dWFsIHNvdW5kIGVmZmVjdHNcbiAgY29uc3QgaGFzSW5rQmxvdCA9IHJlcG9ydC5ldmVudHMuc29tZSgoZSkgPT4gZS5pbmtCbG90cyA+IDApO1xuICBjb25zdCBoYXNGcmVlemUgPSByZXBvcnQuZXZlbnRzLnNvbWUoKGUpID0+IGUuc2Z4ID09PSAnd2luZCcpO1xuICBjb25zdCBoYXNDaGltZSA9IHJlcG9ydC5ldmVudHMuc29tZSgoZSkgPT4gZS5zZnggPT09ICdjaGltZScpO1xuICBjb25zdCBoYXNDb2luID0gcmVwb3J0LmV2ZW50cy5zb21lKChlKSA9PiBlLnNmeCA9PT0gJ2NvaW4nKTtcbiAgY29uc3QgaGFzQWxlcnQgPSByZXBvcnQuZXZlbnRzLnNvbWUoKGUpID0+IGUuc2Z4ID09PSAnYWxlcnQnKTtcblxuICBpZiAoaGFzSW5rQmxvdCkge1xuICAgIGF1ZGlvLnBsYXlJbmtCbG90KCk7XG4gIH0gZWxzZSBpZiAoaGFzRnJlZXplIHx8IHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpIHtcbiAgICBhdWRpby5wbGF5V2luZCgpO1xuICB9IGVsc2UgaWYgKGhhc0NoaW1lKSB7XG4gICAgYXVkaW8ucGxheUNoaW1lKCk7XG4gIH0gZWxzZSBpZiAoaGFzQ29pbiB8fCBzdGF0ZS5sYWJvci5nb2xkID49IDMpIHtcbiAgICBhdWRpby5wbGF5Q29pbigpO1xuICB9IGVsc2UgaWYgKGhhc0FsZXJ0KSB7XG4gICAgYXVkaW8ucGxheUFsZXJ0KCk7XG4gIH0gZWxzZSB7XG4gICAgYXVkaW8ucGxheUhhbW1lcigpO1xuICB9XG5cbiAgY29uc3QgcG9zdFNjcmVlbjogc3RyaW5nID0gc3RhdGUuc2NyZWVuO1xuICBpZiAocG9zdFNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgIGlmIChzdGF0ZS52aWN0b3J5KSB7XG4gICAgICBhdWRpby5wbGF5Q2hpbWUoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXVkaW8ucGxheUlua0Jsb3QoKTtcbiAgICB9XG4gICAgdm9pZCBwZXJzaXN0UmVjb3JkT25FbmQoKS50aGVuKCgpID0+IHVpPy5yZW5kZXIoc3RhdGUsIHJlY29yZCkpO1xuICB9XG5cbiAgc3luY0FsbCgpO1xufVxuXG5mdW5jdGlvbiBoYW5kbGVUb2dnbGVNdXRlKCk6IHZvaWQge1xuICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gIGNvbnN0IG11dGVkID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICB1aT8uc2V0TXV0ZWRMYWJlbChtdXRlZCk7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIGJ1bmRsZWQgU3BlY3RyYWwgT0ZMIGZvbnRzIGJlZm9yZSBmaXJzdCBjYW52YXMgdGV4dCBkcmF3XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIENvbnRpbnVlIGV2ZW4gaWYgZm9udCByZWFkaW5lc3MgcmVqZWN0c1xuICB9XG5cbiAgdWkgPSBuZXcgTGVkZ2VyVUkoe1xuICAgIG9uU3RhcnQ6IGhhbmRsZVN0YXJ0R2FtZSxcbiAgICBvblJlc3RhcnQ6IGhhbmRsZVJlc3RhcnRHYW1lLFxuICAgIG9uQWRqdXN0TGFib3I6IGhhbmRsZUFkanVzdExhYm9yLFxuICAgIG9uVG9nZ2xlUmF0aW9uaW5nOiBoYW5kbGVUb2dnbGVSYXRpb25pbmcsXG4gICAgb25Ub2dnbGVTY291dGluZzogaGFuZGxlVG9nZ2xlU2NvdXRpbmcsXG4gICAgb25FbmRUdXJuOiBoYW5kbGVFbmRUdXJuLFxuICAgIG9uVG9nZ2xlTXV0ZTogaGFuZGxlVG9nZ2xlTXV0ZSxcbiAgfSk7XG4gIHVpLnNldE11dGVkTGFiZWwoYXVkaW8uaXNNdXRlZCgpKTtcblxuICBjb2xvbnlTY2VuZSA9IG5ldyBDb2xvbnlTY2VuZSgpO1xuICBjb2xvbnlTY2VuZS5zZXRDYWxsYmFja3MoaGFuZGxlU3RhdGlvbkNsaWNrLCAoKSA9PiB7XG4gICAgc3luY0FsbCgpO1xuICB9KTtcblxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyMzE5MTEnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIHBvd2VyUHJlZmVyZW5jZTogJ2RlZmF1bHQnLFxuICAgIH0sXG4gICAgc2NlbmU6IFtjb2xvbnlTY2VuZV0sXG4gIH07XG5cbiAgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jb250YWluZXInKTtcbiAgY29udGFpbmVyPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd3ZWJnbGNvbnRleHRsb3N0JyxcbiAgICAoZXYpID0+IHtcbiAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSxcbiAgICBmYWxzZVxuICApO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldikgPT4ge1xuICAgIGlmIChldi5jb2RlID09PSAnS2V5TScpIHtcbiAgICAgIGhhbmRsZVRvZ2dsZU11dGUoKTtcbiAgICB9IGVsc2UgaWYgKGV2LmNvZGUgPT09ICdFbnRlcicgfHwgZXYuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBoYW5kbGVTdGFydEdhbWUoKTtcbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiB7XG4gICAgICBzY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzdGF0ZS5zY29yZSxcbiAgICAgIGxpdmVzOiBzdGF0ZS5zZXR0bGVycyxcbiAgICAgIG1vbnRoOiBzdGF0ZS5tb250aEluZGV4ICsgMSxcbiAgICAgIHNlYXNvbjogc3RhdGUuc2Vhc29uLFxuICAgICAgc2V0dGxlcnM6IHN0YXRlLnNldHRsZXJzLFxuICAgICAgbWV0ZXJzOiB7IC4uLnN0YXRlLm1ldGVycyB9LFxuICAgICAgaW5rQmxvdENvdW50OiBzdGF0ZS5pbmtCbG90Q291bnQsXG4gICAgICB2aWN0b3J5OiBzdGF0ZS52aWN0b3J5LFxuICAgICAgcGxheWVyOiB7IHg6IDk2MCwgeTogNDU1IH0sXG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDMwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBjb2xvbnlTY2VuZT8uc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKTogdm9pZCB7XG4gICAgICBwYXVzZWQgPSB0cnVlO1xuICAgICAgcGhhc2VyR2FtZT8uc2NlbmUucGF1c2UoJ0NvbG9ueVNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKTogdm9pZCB7XG4gICAgICBpZiAoIXBhdXNlZCkgcmV0dXJuO1xuICAgICAgcGF1c2VkID0gZmFsc2U7XG4gICAgICBwaGFzZXJHYW1lPy5zY2VuZS5yZXN1bWUoJ0NvbG9ueVNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgICBoYW5kbGVTdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIGFkdmFuY2VUdXJuKCk6IHZvaWQge1xuICAgICAgaGFuZGxlRW5kVHVybigpO1xuICAgIH0sXG4gICAgc2V0QWxsb2NhdGlvbih0YXNrOiBUYXNrS2V5LCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgICBpZiAoc2V0TGFib3JDb3VudChzdGF0ZSwgdGFzaywgY291bnQpKSB7XG4gICAgICAgIHN5bmNBbGwoKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHRvZ2dsZVJhdGlvbmluZygpOiB2b2lkIHtcbiAgICAgIGhhbmRsZVRvZ2dsZVJhdGlvbmluZygpO1xuICAgIH0sXG4gICAgdG9nZ2xlU2NvdXRpbmcoKTogdm9pZCB7XG4gICAgICBoYW5kbGVUb2dnbGVTY291dGluZygpO1xuICAgIH0sXG4gIH07XG5cbiAgdm9pZCBoeWRyYXRlUmVjb3JkKCk7XG4gIHN5bmNBbGwoKTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fY29sb255Lm1wMycsXG4gIHF1aWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9xdWlsbC53YXYnLFxuICBoYW1tZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2hhbW1lci53YXYnLFxuICBjb2luOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2luLndhdicsXG4gIHdpbmQ6ICdhc3NldHMvYXVkaW8vc2Z4X3dpbmQud2F2JyxcbiAgaW5rYmxvdDogJ2Fzc2V0cy9hdWRpby9zZnhfaW5rYmxvdC53YXYnLFxuICBjaGltZTogJ2Fzc2V0cy9hdWRpby9zZnhfY2hpbWUud2F2JyxcbiAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQ29sb255QXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3dpbnRlcl9jb2xvbnlfbGVkZ2VyX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyB1bmxvY2tBbmRTdGFydCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgICBpZiAoIXRoaXMubG9hZGluZ1Byb21pc2UpIHtcbiAgICAgICAgICB0aGlzLmxvYWRpbmdQcm9taXNlID0gdGhpcy5tYW5hZ2VyLmxvYWQoVFJBQ0tTKS50aGVuKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBhd2FpdCB0aGlzLmxvYWRpbmdQcm9taXNlO1xuICAgICAgfVxuICAgICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQgJiYgdGhpcy5sb2FkZWQpIHtcbiAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdXRvcGxheSBlcnJvcnMgaW4gaGVhZGxlc3MgY29udGV4dHNcbiAgICB9XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5S2V5KGtleToga2V5b2YgdHlwZW9mIFRSQUNLUywgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIG9wdHMpO1xuICB9XG5cbiAgcGxheVF1aWxsKCk6IHZvaWQge1xuICAgIHRoaXMucGxheUtleSgncXVpbGwnLCB7IHZvbHVtZTogMC42NSwgaml0dGVyOiAwLjA4IH0pO1xuICB9XG5cbiAgcGxheUhhbW1lcigpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlLZXkoJ2hhbW1lcicsIHsgdm9sdW1lOiAwLjYyLCBqaXR0ZXI6IDAuMDYgfSk7XG4gIH1cblxuICBwbGF5Q29pbigpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlLZXkoJ2NvaW4nLCB7IHZvbHVtZTogMC41OCwgaml0dGVyOiAwLjA2IH0pO1xuICB9XG5cbiAgcGxheVdpbmQoKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5S2V5KCd3aW5kJywgeyB2b2x1bWU6IDAuNjgsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHBsYXlJbmtCbG90KCk6IHZvaWQge1xuICAgIHRoaXMucGxheUtleSgnaW5rYmxvdCcsIHsgdm9sdW1lOiAwLjgsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHBsYXlDaGltZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlLZXkoJ2NoaW1lJywgeyB2b2x1bWU6IDAuNjIsIGppdHRlcjogMC4wMyB9KTtcbiAgfVxuXG4gIHBsYXlBbGVydCgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlLZXkoJ2FsZXJ0JywgeyB2b2x1bWU6IDAuNywgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBDb2xvbnlTdGF0ZSwgU2Vhc29uLCBUYXNrS2V5LCBUdXJuUmVwb3J0IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgU3RhdGlvblZpc3VhbCB7XG4gIGtleTogVGFza0tleTtcbiAgbGFiZWw6IHN0cmluZztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICByaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xufVxuXG5pbnRlcmZhY2UgU2V0dGxlckFnZW50IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHRhc2s6IFRhc2tLZXkgfCAnc2NvdXQnIHwgJ2lkbGUnO1xuICBob21lWDogbnVtYmVyO1xuICBob21lWTogbnVtYmVyO1xuICB0YXJnZXRYOiBudW1iZXI7XG4gIHRhcmdldFk6IG51bWJlcjtcbiAgcHJvZ3Jlc3M6IG51bWJlcjtcbiAgZGlyOiAxIHwgLTE7XG4gIHNwZWVkOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBXZWF0aGVyUGFydGljbGUge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgcm90U3BlZWQ6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIGtpbmQ6ICdsZWFmJyB8ICdzbm93JyB8ICdwb2xsZW4nIHwgJ3Blc3QnIHwgJ2VtYmVyJztcbn1cblxuY29uc3QgV09STERfVyA9IDIwNDg7XG5jb25zdCBXT1JMRF9IID0gMTAyNDtcblxuLy8gQ29vcmRpbmF0ZXMgY2FyZWZ1bGx5IG1hdGNoZWQgdG8gdGhlIGNsZWFyaW5nICYgcGF0aHMgb2YgY2xlYXJpbmdfYXV0dW1uLnBuZyAvIGNsZWFyaW5nX3dpbnRlci5wbmdcbmNvbnN0IEZPUlRfUE9TID0geyB4OiA4NDUsIHk6IDQ1NSB9O1xuY29uc3QgU1RBVElPTl9DT09SRFM6IFJlY29yZDxUYXNrS2V5LCB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBsYWJlbDogc3RyaW5nIH0+ID0ge1xuICBmYXJtaW5nOiB7IHg6IDgyMCwgeTogNzg1LCBsYWJlbDogJ0Nvcm5maWVsZCcgfSxcbiAgc2hlbHRlcjogeyB4OiA1NzUsIHk6IDU1NSwgbGFiZWw6ICdXZWxsICYgUGFsaXNhZGUnIH0sXG4gIGRpcGxvbWFjeTogeyB4OiAxMTI1LCB5OiAzMTUsIGxhYmVsOiAnVHJhZGUgQ2FtcCcgfSxcbiAgZ29sZDogeyB4OiAxMTI1LCB5OiA3MTUsIGxhYmVsOiAnQ2hhcnRlciBEZXBvdCcgfSxcbn07XG5jb25zdCBTQ09VVF9XT09EU19QT1MgPSB7IHg6IDEzODAsIHk6IDIwNSB9O1xuXG5leHBvcnQgY2xhc3MgQ29sb255U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGJnQXV0dW1uITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGJnV2ludGVyITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGZvcnRTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgaGVhcnRoR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgY291bmNpbEdsb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwcml2YXRlIGZyb3N0VmlnbmV0dGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuXG4gIHByaXZhdGUgc3RhdGlvbnM6IFBhcnRpYWw8UmVjb3JkPFRhc2tLZXksIFN0YXRpb25WaXN1YWw+PiA9IHt9O1xuICBwcml2YXRlIHNldHRsZXJzOiBTZXR0bGVyQWdlbnRbXSA9IFtdO1xuICBwcml2YXRlIHBhcnRpY2xlczogV2VhdGhlclBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBwZXN0QnVyc3RUaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSBjdXJyZW50U2Vhc29uOiBTZWFzb24gPSAnc3ByaW5nJztcbiAgcHJpdmF0ZSB0YXJnZXRXaW50ZXJBbHBoYSA9IDA7XG4gIHByaXZhdGUgY3VycmVudFN0YXRlOiBDb2xvbnlTdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uU3RhdGlvbkNsaWNrPzogKHRhc2s6IFRhc2tLZXkpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZWFkeT86ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0NvbG9ueVNjZW5lJyB9KTtcbiAgfVxuXG4gIHNldENhbGxiYWNrcyhvblN0YXRpb25DbGljazogKHRhc2s6IFRhc2tLZXkpID0+IHZvaWQsIG9uUmVhZHk6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLm9uU3RhdGlvbkNsaWNrID0gb25TdGF0aW9uQ2xpY2s7XG4gICAgdGhpcy5vblJlYWR5ID0gb25SZWFkeTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19hdXR1bW4nLCAnYXNzZXRzL2JhY2tncm91bmRzL2NsZWFyaW5nX2F1dHVtbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3dpbnRlcicsICdhc3NldHMvYmFja2dyb3VuZHMvY2xlYXJpbmdfd2ludGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZm9ydF9wYWxpc2FkZScsICdhc3NldHMvc3ByaXRlcy9mb3J0X3BhbGlzYWRlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY29ybmZpZWxkJywgJ2Fzc2V0cy9zcHJpdGVzL2Nvcm5maWVsZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dhdGVyX3dlbGwnLCAnYXNzZXRzL3Nwcml0ZXMvd2F0ZXJfd2VsbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RyYWRpbmdfcG9zdCcsICdhc3NldHMvc3ByaXRlcy90cmFkaW5nX3Bvc3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdnb2xkX3Bhbm5pbmcnLCAnYXNzZXRzL3Nwcml0ZXMvZ29sZF9wYW5uaW5nLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2V0dGxlcl90b2tlbicsICdhc3NldHMvc3ByaXRlcy9zZXR0bGVyX3Rva2VuLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGlvbnMgPSB7fTtcbiAgICB0aGlzLnNldHRsZXJzID0gW107XG4gICAgdGhpcy5wYXJ0aWNsZXMgPSBbXTtcbiAgICB0aGlzLnBlc3RCdXJzdFRpbWVyID0gMDtcblxuICAgIHRoaXMuZW5zdXJlUGFydGljbGVUZXh0dXJlcygpO1xuXG4gICAgLy8gTGF5ZXJlZCB0ZXJyYWluIGJhY2tkcm9wc1xuICAgIHRoaXMuYmdBdXR1bW4gPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIsICdiZ19hdXR1bW4nKS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmJnV2ludGVyID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIsICdiZ193aW50ZXInKVxuICAgICAgLnNldERlcHRoKDEpXG4gICAgICAuc2V0QWxwaGEoMCk7XG5cbiAgICAvLyBTdWJ0bGUgZ3JvdW5kIHNoYWRvd3MgJiB3YXJtIGhlYXJ0aCBnbG93c1xuICAgIHRoaXMuZm9ydFNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoRk9SVF9QT1MueCwgRk9SVF9QT1MueSwgJ2ZvcnRfcGFsaXNhZGUnKVxuICAgICAgLnNldFNjYWxlKDAuNzYpXG4gICAgICAuc2V0RGVwdGgoNSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5mb3J0U3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25TdGF0aW9uQ2xpY2s/Lignc2hlbHRlcicpKTtcblxuICAgIHRoaXMuaGVhcnRoR2xvdyA9IHRoaXMuYWRkXG4gICAgICAuY2lyY2xlKEZPUlRfUE9TLngsIEZPUlRfUE9TLnkgKyA4LCA0MiwgMHhmZjlkM2IsIDAuMzIpXG4gICAgICAuc2V0RGVwdGgoNilcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcblxuICAgIC8vIEludGVyYWN0aXZlIHdvcmsgc3RhdGlvbnNcbiAgICB0aGlzLmNyZWF0ZVN0YXRpb24oJ2Zhcm1pbmcnLCAnY29ybmZpZWxkJywgMC41Nik7XG4gICAgdGhpcy5jcmVhdGVTdGF0aW9uKCdzaGVsdGVyJywgJ3dhdGVyX3dlbGwnLCAwLjY4KTtcbiAgICB0aGlzLmNyZWF0ZVN0YXRpb24oJ2RpcGxvbWFjeScsICd0cmFkaW5nX3Bvc3QnLCAwLjU2KTtcbiAgICB0aGlzLmNyZWF0ZVN0YXRpb24oJ2dvbGQnLCAnZ29sZF9wYW5uaW5nJywgMC41NCk7XG5cbiAgICB0aGlzLmNvdW5jaWxHbG93ID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoU1RBVElPTl9DT09SRFMuZGlwbG9tYWN5LnggLSA0LCBTVEFUSU9OX0NPT1JEUy5kaXBsb21hY3kueSArIDgsIDMwLCAweGZmOGMyYiwgMC4yOClcbiAgICAgIC5zZXREZXB0aCg2KVxuICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpO1xuXG4gICAgLy8gU3VidGxlIHdpbnRlciBmcm9zdCB0aW50IG92ZXJsYXlcbiAgICB0aGlzLmZyb3N0VmlnbmV0dGUgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIsIFdPUkxEX1csIFdPUkxEX0gsIDB4OWJjNGU4LCAwKVxuICAgICAgLnNldERlcHRoKDI0KTtcblxuICAgIC8vIFNwYXduIGFtYmllbnQgd2VhdGhlciBwYXJ0aWNsZXNcbiAgICB0aGlzLnNlZWRBbWJpZW50UGFydGljbGVzKCk7XG5cbiAgICAvLyBSZXNwb25zaXZlIGNhbWVyYSBmcmFtaW5nXG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBpZiAodGhpcy5jdXJyZW50U3RhdGUpIHtcbiAgICAgIHRoaXMuc3luY1N0YXRlKHRoaXMuY3VycmVudFN0YXRlKTtcbiAgICB9XG5cbiAgICB0aGlzLm9uUmVhZHk/LigpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVQYXJ0aWNsZVRleHR1cmVzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3Bfc25vdycpKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3Bfc25vdycsIDE2LCAxNik7XG4gICAgICBpZiAoYykge1xuICAgICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg4LCA4LCAxLCA4LCA4LCA3KTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI1NSwyNTUsMC45NSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjIwLDIzOCwyNTUsMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAxNiwgMTYpO1xuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncF9sZWFmJykpIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygncF9sZWFmJywgMTYsIDE2KTtcbiAgICAgIGlmIChjKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNjODVhMWMnO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5lbGxpcHNlKDgsIDgsIDYsIDMuNSwgMC40LCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjNmUyYzBiJztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgYy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3BfcGVzdCcpKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3BfcGVzdCcsIDEyLCAxMik7XG4gICAgICBpZiAoYykge1xuICAgICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjMjQxODBmJztcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguZWxsaXBzZSg2LCA2LCA0LjUsIDIuMiwgLTAuMywgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVN0YXRpb24oa2V5OiBUYXNrS2V5LCB0ZXh0dXJlOiBzdHJpbmcsIHNjYWxlOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBTVEFUSU9OX0NPT1JEU1trZXldO1xuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZShjZmcueCwgY2ZnLnksIDExNSwgMHhmNmU2YzIsIDApXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoNCwgMHhmNWRmYjEsIDAuMClcbiAgICAgIC5zZXREZXB0aCg0KTtcblxuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoY2ZnLngsIGNmZy55LCB0ZXh0dXJlKVxuICAgICAgLnNldFNjYWxlKHNjYWxlKVxuICAgICAgLnNldERlcHRoKDUpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTgpO1xuICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjZmcueCwgY2ZnLnkgKyAxMTIsIGAke2NmZy5sYWJlbH0gKDApYCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzJhMWQxMycsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxOSk7XG5cbiAgICBjb25zdCB2aXN1YWw6IFN0YXRpb25WaXN1YWwgPSB7XG4gICAgICBrZXksXG4gICAgICBsYWJlbDogY2ZnLmxhYmVsLFxuICAgICAgeDogY2ZnLngsXG4gICAgICB5OiBjZmcueSxcbiAgICAgIHNwcml0ZSxcbiAgICAgIGJhc2VTY2FsZTogc2NhbGUsXG4gICAgICBiYWRnZUJnLFxuICAgICAgYmFkZ2VUZXh0LFxuICAgICAgcmluZyxcbiAgICB9O1xuXG4gICAgc3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoNCwgMHhmZmYwYzcsIDAuODUpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICBzY2FsZTogc2NhbGUgKiAxLjA1LFxuICAgICAgICBkdXJhdGlvbjogMTMwLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgc3ByaXRlLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgcmluZy5zZXRTdHJva2VTdHlsZSg0LCAweGZmZjBjNywgMCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBzcHJpdGUsXG4gICAgICAgIHNjYWxlLFxuICAgICAgICBkdXJhdGlvbjogMTMwLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMub25TdGF0aW9uQ2xpY2s/LihrZXkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zdGF0aW9uc1trZXldID0gdmlzdWFsO1xuICAgIHRoaXMucmVkcmF3U3RhdGlvbkJhZGdlKHZpc3VhbCwgMCwgZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdTdGF0aW9uQmFkZ2Uoc3Q6IFN0YXRpb25WaXN1YWwsIHdvcmtlcnM6IG51bWJlciwgZnJvemVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWwgPSBmcm96ZW4gPyBgJHtzdC5sYWJlbH0gKEZyb3plbilgIDogYCR7c3QubGFiZWx9OiAke3dvcmtlcnN9YDtcbiAgICBzdC5iYWRnZVRleHQuc2V0VGV4dChsYWJlbCk7XG4gICAgc3QuYmFkZ2VUZXh0LnNldENvbG9yKGZyb3plbiA/ICcjMjIzZTU5JyA6ICcjMmExZDEzJyk7XG4gICAgY29uc3QgcGFkWCA9IDE0O1xuICAgIGNvbnN0IHcgPSBzdC5iYWRnZVRleHQud2lkdGggKyBwYWRYICogMjtcbiAgICBjb25zdCBoID0gMzI7XG4gICAgc3QuYmFkZ2VCZy5jbGVhcigpO1xuICAgIHN0LmJhZGdlQmcuZmlsbFN0eWxlKGZyb3plbiA/IDB4ZGRlOWY0IDogMHhmNGU3Y2IsIDAuOTIpO1xuICAgIHN0LmJhZGdlQmcubGluZVN0eWxlKDIuNSwgZnJvemVuID8gMHgzNjU5NzggOiAweDZiNGIyYiwgMC45NSk7XG4gICAgc3QuYmFkZ2VCZy5maWxsUm91bmRlZFJlY3Qoc3QueCAtIHcgLyAyLCBzdC55ICsgMTEyIC0gaCAvIDIsIHcsIGgsIDcpO1xuICAgIHN0LmJhZGdlQmcuc3Ryb2tlUm91bmRlZFJlY3Qoc3QueCAtIHcgLyAyLCBzdC55ICsgMTEyIC0gaCAvIDIsIHcsIGgsIDcpO1xuICB9XG5cbiAgdXBkYXRlQ2FtZXJhTGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcz8ubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGlmICh2dyA8PSAwIHx8IHZoIDw9IDApIHJldHVybjtcblxuICAgIGNvbnN0IGlzUG9ydHJhaXQgPSB2dyA8PSA3MjAgJiYgdmggPiB2dztcbiAgICBjb25zdCBpc1BsYXlpbmcgPSB0aGlzLmN1cnJlbnRTdGF0ZT8uc2NyZWVuID09PSAncGxheWluZyc7XG5cbiAgICAvLyBEZXRlcm1pbmUgdmlzaWJsZSBkaW9yYW1hIHN1Yi1yZWN0IHNvIHRoZSBzZXR0bGVtZW50IGNlbnRlcnMgY2xlYW5seSBiZXNpZGUgdGhlIGxlZGdlclxuICAgIGxldCB2aXNpYmxlVyA9IHZ3O1xuICAgIGxldCB2aXNpYmxlSCA9IHZoO1xuICAgIGxldCBsZWRnZXJXID0gMDtcblxuICAgIGlmIChpc1BsYXlpbmcgJiYgIWlzUG9ydHJhaXQpIHtcbiAgICAgIGxlZGdlclcgPSBNYXRoLm1heCgzMjAsIE1hdGgubWluKDQ1NSwgdncgKiAodmggPD0gNDYwID8gMC40NiA6IDAuMzgpKSkgKyAxNDtcbiAgICAgIHZpc2libGVXID0gTWF0aC5tYXgoMjYwLCB2dyAtIGxlZGdlclcpO1xuICAgIH0gZWxzZSBpZiAoaXNQbGF5aW5nICYmIGlzUG9ydHJhaXQpIHtcbiAgICAgIHZpc2libGVIID0gTWF0aC5tYXgoMjAwLCB2aCAqIDAuNDQpO1xuICAgIH1cblxuICAgIC8vIEZvY3VzIGJveCBjb3ZlcnMgdGhlIHNldHRsZW1lbnQgY2xlYXJpbmcgKHg6IDQyMC4uMTQyMCwgeTogMTUwLi45NDApXG4gICAgY29uc3QgZm9jdXNXID0gMTA4MDtcbiAgICBjb25zdCBmb2N1c0ggPSA4NTA7XG4gICAgY29uc3Qgem9vbVRvRml0Rm9jdXMgPSBNYXRoLm1pbih2aXNpYmxlVyAvIGZvY3VzVywgdmlzaWJsZUggLyBmb2N1c0gpO1xuICAgIGNvbnN0IG1pbkNvdmVyWm9vbSA9IE1hdGgubWF4KHZ3IC8gV09STERfVywgdmggLyBXT1JMRF9IKTtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgobWluQ292ZXJab29tLCBNYXRoLm1pbigxLjEyLCB6b29tVG9GaXRGb2N1cykpO1xuXG4gICAgY2FtLnNldFpvb20oem9vbSk7XG5cbiAgICBjb25zdCBjZW50ZXJXb3JsZFggPSA5MTU7XG4gICAgY29uc3QgY2VudGVyV29ybGRZID0gNTQwO1xuXG4gICAgLy8gU2hpZnQgY2FtZXJhIHNjcm9sbCBzbyBjZW50ZXJXb3JsZCBhcHBlYXJzIGluIHRoZSBjZW50ZXIgb2YgdGhlIHZpc2libGUgZGlvcmFtYSBhcmVhXG4gICAgY29uc3Qgb2Zmc2V0U2NyZWVuWCA9IGlzUGxheWluZyAmJiAhaXNQb3J0cmFpdCA/IGxlZGdlclcgKiAwLjUgOiAwO1xuICAgIGNvbnN0IG9mZnNldFNjcmVlblkgPSBpc1BsYXlpbmcgJiYgaXNQb3J0cmFpdCA/ICh2aCAtIHZpc2libGVIKSAqIDAuNDIgOiAwO1xuXG4gICAgY29uc3QgdGFyZ2V0Q2VudGVyWCA9IGNlbnRlcldvcmxkWCArIG9mZnNldFNjcmVlblggLyB6b29tO1xuICAgIGNvbnN0IHRhcmdldENlbnRlclkgPSBjZW50ZXJXb3JsZFkgKyBvZmZzZXRTY3JlZW5ZIC8gem9vbTtcblxuICAgIGNvbnN0IGNsYW1wZWRYID0gUGhhc2VyLk1hdGguQ2xhbXAoXG4gICAgICB0YXJnZXRDZW50ZXJYLFxuICAgICAgdncgLyAoMiAqIHpvb20pLFxuICAgICAgTWF0aC5tYXgodncgLyAoMiAqIHpvb20pLCBXT1JMRF9XIC0gdncgLyAoMiAqIHpvb20pKVxuICAgICk7XG4gICAgY29uc3QgY2xhbXBlZFkgPSBQaGFzZXIuTWF0aC5DbGFtcChcbiAgICAgIHRhcmdldENlbnRlclksXG4gICAgICB2aCAvICgyICogem9vbSksXG4gICAgICBNYXRoLm1heCh2aCAvICgyICogem9vbSksIFdPUkxEX0ggLSB2aCAvICgyICogem9vbSkpXG4gICAgKTtcblxuICAgIGNhbS5jZW50ZXJPbihjbGFtcGVkWCwgY2xhbXBlZFkpO1xuICB9XG5cbiAgc3luY1N0YXRlKHN0YXRlOiBDb2xvbnlTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFN0YXRlID0gc3RhdGU7XG4gICAgaWYgKCF0aGlzLmJnQXV0dW1uIHx8ICF0aGlzLmJnV2ludGVyKSByZXR1cm47XG5cbiAgICB0aGlzLmN1cnJlbnRTZWFzb24gPSBzdGF0ZS5zZWFzb247XG5cbiAgICAvLyBTZWFzb25hbCB2aXN1YWwgc2hpZnRcbiAgICBpZiAoc3RhdGUuc2Vhc29uID09PSAnc3ByaW5nJykge1xuICAgICAgdGhpcy50YXJnZXRXaW50ZXJBbHBoYSA9IDA7XG4gICAgICB0aGlzLmJnQXV0dW1uLnNldFRpbnQoMHhkOGU4YzgpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2Vhc29uID09PSAnc3VtbWVyJykge1xuICAgICAgdGhpcy50YXJnZXRXaW50ZXJBbHBoYSA9IDA7XG4gICAgICB0aGlzLmJnQXV0dW1uLnNldFRpbnQoMHhmNGYwZDApO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2Vhc29uID09PSAnYXV0dW1uJykge1xuICAgICAgdGhpcy50YXJnZXRXaW50ZXJBbHBoYSA9IDAuMDg7XG4gICAgICB0aGlzLmJnQXV0dW1uLmNsZWFyVGludCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRhcmdldFdpbnRlckFscGhhID0gMTtcbiAgICAgIHRoaXMuYmdBdXR1bW4uY2xlYXJUaW50KCk7XG4gICAgfVxuXG4gICAgLy8gQ29ybmZpZWxkIGZyb3plbiB0aW50IGluIHdpbnRlclxuICAgIGNvbnN0IGZhcm1TdCA9IHRoaXMuc3RhdGlvbnMuZmFybWluZztcbiAgICBpZiAoZmFybVN0KSB7XG4gICAgICBpZiAoc3RhdGUuc2Vhc29uID09PSAnd2ludGVyJykge1xuICAgICAgICBmYXJtU3Quc3ByaXRlLnNldFRpbnQoMHg5YWI3Y2MpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZmFybVN0LnNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucmVkcmF3U3RhdGlvbkJhZGdlKGZhcm1TdCwgc3RhdGUubGFib3IuZmFybWluZywgc3RhdGUuc2Vhc29uID09PSAnd2ludGVyJyk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGlvbnMuc2hlbHRlcikge1xuICAgICAgdGhpcy5yZWRyYXdTdGF0aW9uQmFkZ2UodGhpcy5zdGF0aW9ucy5zaGVsdGVyLCBzdGF0ZS5sYWJvci5zaGVsdGVyLCBmYWxzZSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRpb25zLmRpcGxvbWFjeSkge1xuICAgICAgdGhpcy5yZWRyYXdTdGF0aW9uQmFkZ2UodGhpcy5zdGF0aW9ucy5kaXBsb21hY3ksIHN0YXRlLmxhYm9yLmRpcGxvbWFjeSwgZmFsc2UpO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0aW9ucy5nb2xkKSB7XG4gICAgICB0aGlzLnJlZHJhd1N0YXRpb25CYWRnZSh0aGlzLnN0YXRpb25zLmdvbGQsIHN0YXRlLmxhYm9yLmdvbGQsIGZhbHNlKTtcbiAgICB9XG5cbiAgICAvLyBGb3J0IHZpc3VhbCB3ZWFyIHRpbnQgd2hlbiBzaGVsdGVyIGlzIGNyaXRpY2FsbHkgbG93XG4gICAgaWYgKHN0YXRlLm1ldGVycy5zaGVsdGVyIDwgMzUpIHtcbiAgICAgIHRoaXMuZm9ydFNwcml0ZS5zZXRUaW50KDB4YzhhNDhjKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5mb3J0U3ByaXRlLmNsZWFyVGludCgpO1xuICAgIH1cblxuICAgIHRoaXMucmVidWlsZFNldHRsZXJBZ2VudHMoc3RhdGUpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gIH1cblxuICBwcml2YXRlIHJlYnVpbGRTZXR0bGVyQWdlbnRzKHN0YXRlOiBDb2xvbnlTdGF0ZSk6IHZvaWQge1xuICAgIC8vIEJ1aWxkIGRlc2lyZWQgYXNzaWdubWVudCBsaXN0XG4gICAgY29uc3QgYXNzaWdubWVudHM6IEFycmF5PFRhc2tLZXkgfCAnc2NvdXQnIHwgJ2lkbGUnPiA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RhdGUubGFib3IuZmFybWluZzsgaSsrKSBhc3NpZ25tZW50cy5wdXNoKCdmYXJtaW5nJyk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGF0ZS5sYWJvci5zaGVsdGVyOyBpKyspIGFzc2lnbm1lbnRzLnB1c2goJ3NoZWx0ZXInKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0YXRlLmxhYm9yLmRpcGxvbWFjeTsgaSsrKSBhc3NpZ25tZW50cy5wdXNoKCdkaXBsb21hY3knKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0YXRlLmxhYm9yLmdvbGQ7IGkrKykgYXNzaWdubWVudHMucHVzaCgnZ29sZCcpO1xuICAgIGlmIChzdGF0ZS5zZWFzb24gPT09ICd3aW50ZXInICYmIHN0YXRlLnNjb3V0aW5nQWN0aXZlKSB7XG4gICAgICBhc3NpZ25tZW50cy5wdXNoKCdzY291dCcsICdzY291dCcpO1xuICAgIH1cbiAgICB3aGlsZSAoYXNzaWdubWVudHMubGVuZ3RoIDwgc3RhdGUuc2V0dGxlcnMpIHtcbiAgICAgIGFzc2lnbm1lbnRzLnB1c2goJ2lkbGUnKTtcbiAgICB9XG5cbiAgICAvLyBUcmltIGV4dHJhIHNwcml0ZXNcbiAgICB3aGlsZSAodGhpcy5zZXR0bGVycy5sZW5ndGggPiBhc3NpZ25tZW50cy5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IHJlbW92ZWQgPSB0aGlzLnNldHRsZXJzLnBvcCgpO1xuICAgICAgcmVtb3ZlZD8uc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICAvLyBDcmVhdGUgbWlzc2luZyBzcHJpdGVzXG4gICAgd2hpbGUgKHRoaXMuc2V0dGxlcnMubGVuZ3RoIDwgYXNzaWdubWVudHMubGVuZ3RoKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShGT1JUX1BPUy54LCBGT1JUX1BPUy55ICsgNDAsICdzZXR0bGVyX3Rva2VuJylcbiAgICAgICAgLnNldFNjYWxlKDAuMTgpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG4gICAgICB0aGlzLnNldHRsZXJzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHNwLFxuICAgICAgICB0YXNrOiAnaWRsZScsXG4gICAgICAgIGhvbWVYOiBGT1JUX1BPUy54LFxuICAgICAgICBob21lWTogRk9SVF9QT1MueSArIDUwLFxuICAgICAgICB0YXJnZXRYOiBGT1JUX1BPUy54LFxuICAgICAgICB0YXJnZXRZOiBGT1JUX1BPUy55ICsgNTAsXG4gICAgICAgIHByb2dyZXNzOiBNYXRoLnJhbmRvbSgpLFxuICAgICAgICBkaXI6IE1hdGgucmFuZG9tKCkgPiAwLjUgPyAxIDogLTEsXG4gICAgICAgIHNwZWVkOiAwLjE0ICsgTWF0aC5yYW5kb20oKSAqIDAuMDgsXG4gICAgICAgIHBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgZGVzdGluYXRpb25zXG4gICAgYXNzaWdubWVudHMuZm9yRWFjaCgodGFzaywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBhZ2VudCA9IHRoaXMuc2V0dGxlcnNbaWR4XTtcbiAgICAgIGFnZW50LnRhc2sgPSB0YXNrO1xuICAgICAgY29uc3Qgc3ByZWFkQW5nbGUgPSAoaWR4ICogMi4zOTkpICUgKE1hdGguUEkgKiAyKTtcbiAgICAgIGNvbnN0IHNwcmVhZFIgPSAyNiArIChpZHggJSAzKSAqIDE0O1xuICAgICAgYWdlbnQuaG9tZVggPSBGT1JUX1BPUy54ICsgTWF0aC5jb3Moc3ByZWFkQW5nbGUpICogMjg7XG4gICAgICBhZ2VudC5ob21lWSA9IEZPUlRfUE9TLnkgKyA3MiArIE1hdGguc2luKHNwcmVhZEFuZ2xlKSAqIDE2O1xuXG4gICAgICBpZiAodGFzayA9PT0gJ2lkbGUnKSB7XG4gICAgICAgIGFnZW50LnRhcmdldFggPSBGT1JUX1BPUy54ICsgTWF0aC5jb3Moc3ByZWFkQW5nbGUpICogNTg7XG4gICAgICAgIGFnZW50LnRhcmdldFkgPSBGT1JUX1BPUy55ICsgMTAgKyBNYXRoLnNpbihzcHJlYWRBbmdsZSkgKiA0NDtcbiAgICAgIH0gZWxzZSBpZiAodGFzayA9PT0gJ3Njb3V0Jykge1xuICAgICAgICBhZ2VudC50YXJnZXRYID0gU0NPVVRfV09PRFNfUE9TLnggKyBNYXRoLmNvcyhzcHJlYWRBbmdsZSkgKiA0MDtcbiAgICAgICAgYWdlbnQudGFyZ2V0WSA9IFNDT1VUX1dPT0RTX1BPUy55ICsgTWF0aC5zaW4oc3ByZWFkQW5nbGUpICogMzA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkZXN0ID0gU1RBVElPTl9DT09SRFNbdGFza107XG4gICAgICAgIGFnZW50LnRhcmdldFggPSBkZXN0LnggKyBNYXRoLmNvcyhzcHJlYWRBbmdsZSkgKiBzcHJlYWRSO1xuICAgICAgICBhZ2VudC50YXJnZXRZID0gZGVzdC55ICsgTWF0aC5zaW4oc3ByZWFkQW5nbGUpICogc3ByZWFkUjtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHBsYXlUdXJuRmVlZGJhY2socmVwb3J0OiBUdXJuUmVwb3J0KTogdm9pZCB7XG4gICAgLy8gU3Bhd24gZmxvYXRpbmcgcGFyY2htZW50IGNhbGxvdXRzIG92ZXIgcmVsZXZhbnQgc3RhdGlvbnNcbiAgICBjb25zdCB7IGRlbHRhcywgZXZlbnRzIH0gPSByZXBvcnQ7XG4gICAgaWYgKGRlbHRhcy5mb29kICE9PSAwKSB7XG4gICAgICBjb25zdCBzaWduID0gZGVsdGFzLmZvb2QgPiAwID8gJysnIDogJyc7XG4gICAgICB0aGlzLnNwYXduRmxvYXRUZXh0KFxuICAgICAgICBTVEFUSU9OX0NPT1JEUy5mYXJtaW5nLngsXG4gICAgICAgIFNUQVRJT05fQ09PUkRTLmZhcm1pbmcueSAtIDQ1LFxuICAgICAgICBgJHtzaWdufSR7ZGVsdGFzLmZvb2R9IEZvb2RgLFxuICAgICAgICBkZWx0YXMuZm9vZCA+IDAgPyAnIzJiNWUyNCcgOiAnIzliMWYxOCdcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChkZWx0YXMuc2hlbHRlciAhPT0gMCkge1xuICAgICAgY29uc3Qgc2lnbiA9IGRlbHRhcy5zaGVsdGVyID4gMCA/ICcrJyA6ICcnO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0VGV4dChcbiAgICAgICAgU1RBVElPTl9DT09SRFMuc2hlbHRlci54LFxuICAgICAgICBTVEFUSU9OX0NPT1JEUy5zaGVsdGVyLnkgLSA0NSxcbiAgICAgICAgYCR7c2lnbn0ke2RlbHRhcy5zaGVsdGVyfSBTaGVsdGVyYCxcbiAgICAgICAgZGVsdGFzLnNoZWx0ZXIgPiAwID8gJyMzYjU4NzgnIDogJyM5YjFmMTgnXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoZGVsdGFzLmRpcGxvbWFjeSA+IDApIHtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdFRleHQoXG4gICAgICAgIFNUQVRJT05fQ09PUkRTLmRpcGxvbWFjeS54LFxuICAgICAgICBTVEFUSU9OX0NPT1JEUy5kaXBsb21hY3kueSAtIDQ1LFxuICAgICAgICBgKyR7ZGVsdGFzLmRpcGxvbWFjeX0gRGlwbG9tYWN5YCxcbiAgICAgICAgJyM2ZTM0NWQnXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoZGVsdGFzLnByb2ZpdCA+IDApIHtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdFRleHQoXG4gICAgICAgIFNUQVRJT05fQ09PUkRTLmdvbGQueCxcbiAgICAgICAgU1RBVElPTl9DT09SRFMuZ29sZC55IC0gNDUsXG4gICAgICAgIGArJHtkZWx0YXMucHJvZml0fSBQcm9maXRgLFxuICAgICAgICAnIzhjNjEwZCdcbiAgICAgICk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBldiBvZiBldmVudHMpIHtcbiAgICAgIGlmIChldi52aXN1YWxFZmZlY3QgPT09ICdwZXN0X3N3YXJtJykge1xuICAgICAgICB0aGlzLnBlc3RCdXJzdFRpbWVyID0gMy4yO1xuICAgICAgICB0aGlzLnNwYXduUGVzdFN3YXJtKCk7XG4gICAgICB9IGVsc2UgaWYgKGV2LnZpc3VhbEVmZmVjdCA9PT0gJ2ZyZWV6ZScpIHtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjYwLCAwLjAwMyk7XG4gICAgICB9IGVsc2UgaWYgKGV2LnZpc3VhbEVmZmVjdCA9PT0gJ3N0YXJ2aW5nJykge1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgzMjAsIDAuMDA0NSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0VGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NywgMjM3LCAyMTQsIDAuOTIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiA0IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMzApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGxhYmVsLFxuICAgICAgeTogeSAtIDU4LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTQ1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGxhYmVsLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZEFtYmllbnRQYXJ0aWNsZXMoKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzNjsgaSsrKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShNYXRoLnJhbmRvbSgpICogV09STERfVywgTWF0aC5yYW5kb20oKSAqIFdPUkxEX0gsICdwX2xlYWYnKVxuICAgICAgICAuc2V0RGVwdGgoMjIpXG4gICAgICAgIC5zZXRBbHBoYSgwLjc1KTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHNwLFxuICAgICAgICB2eDogMTQgKyBNYXRoLnJhbmRvbSgpICogMjIsXG4gICAgICAgIHZ5OiAxMiArIE1hdGgucmFuZG9tKCkgKiAxOCxcbiAgICAgICAgcm90U3BlZWQ6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDIuMixcbiAgICAgICAgbGlmZTogTWF0aC5yYW5kb20oKSAqIDUsXG4gICAgICAgIG1heExpZmU6IDUgKyBNYXRoLnJhbmRvbSgpICogNCxcbiAgICAgICAga2luZDogJ2xlYWYnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blBlc3RTd2FybSgpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IFNUQVRJT05fQ09PUkRTLmZhcm1pbmcueDtcbiAgICBjb25zdCBjeSA9IFNUQVRJT05fQ09PUkRTLmZhcm1pbmcueTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDIyOyBpKyspIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGN4ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjQwLCBjeSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDIwMCwgJ3BfcGVzdCcpXG4gICAgICAgIC5zZXREZXB0aCgyNSlcbiAgICAgICAgLnNldFNjYWxlKDEuMik7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzcCxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE0MCxcbiAgICAgICAgdnk6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEyMCxcbiAgICAgICAgcm90U3BlZWQ6IDYsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDIuOCArIE1hdGgucmFuZG9tKCkgKiAwLjgsXG4gICAgICAgIGtpbmQ6ICdwZXN0JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHN0ZXBTaW11bGF0aW9uKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIE1hdGgubWF4KDAsIGR0U2Vjb25kcykpO1xuICAgIGNvbnN0IHRpbWUgPSB0aGlzLnRpbWUubm93ICogMC4wMDE7XG5cbiAgICAvLyBTbW9vdGggc2Vhc29uYWwgY3Jvc3MtZmFkZVxuICAgIGlmICh0aGlzLmJnV2ludGVyKSB7XG4gICAgICBjb25zdCBkaWZmID0gdGhpcy50YXJnZXRXaW50ZXJBbHBoYSAtIHRoaXMuYmdXaW50ZXIuYWxwaGE7XG4gICAgICB0aGlzLmJnV2ludGVyLmFscGhhICs9IGRpZmYgKiBNYXRoLm1pbigxLCBkdCAqIDIuNCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHdpbnRlciBmcm9zdCB2aWduZXR0ZVxuICAgIGlmICh0aGlzLmZyb3N0VmlnbmV0dGUpIHtcbiAgICAgIGNvbnN0IHRhcmdldEZyb3N0ID0gdGhpcy5jdXJyZW50U2Vhc29uID09PSAnd2ludGVyJyA/IDAuMTQgOiAwO1xuICAgICAgdGhpcy5mcm9zdFZpZ25ldHRlLmFscGhhICs9ICh0YXJnZXRGcm9zdCAtIHRoaXMuZnJvc3RWaWduZXR0ZS5hbHBoYSkgKiBNYXRoLm1pbigxLCBkdCAqIDIpO1xuICAgIH1cblxuICAgIC8vIEZsaWNrZXJpbmcgaGVhcnRoICYgY291bmNpbCBmaXJlc1xuICAgIGlmICh0aGlzLmhlYXJ0aEdsb3cpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC4yOCArIE1hdGguc2luKHRpbWUgKiA3LjUpICogMC4wNiArIE1hdGguc2luKHRpbWUgKiAxMy4xKSAqIDAuMDQ7XG4gICAgICB0aGlzLmhlYXJ0aEdsb3cuc2V0QWxwaGEocHVsc2UpO1xuICAgICAgdGhpcy5oZWFydGhHbG93LnNldFNjYWxlKDAuOTUgKyBNYXRoLnNpbih0aW1lICogNi4yKSAqIDAuMDgpO1xuICAgIH1cbiAgICBpZiAodGhpcy5jb3VuY2lsR2xvdykge1xuICAgICAgY29uc3QgcHVsc2UgPSAwLjI0ICsgTWF0aC5jb3ModGltZSAqIDYuNCkgKiAwLjA1O1xuICAgICAgdGhpcy5jb3VuY2lsR2xvdy5zZXRBbHBoYShwdWxzZSk7XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZSBzZXR0bGVycyB3YWxraW5nIGJldHdlZW4gZm9ydCBhbmQgYXNzaWduZWQgd29yayBzdGF0aW9uc1xuICAgIGZvciAoY29uc3QgYWdlbnQgb2YgdGhpcy5zZXR0bGVycykge1xuICAgICAgYWdlbnQucHJvZ3Jlc3MgKz0gYWdlbnQuZGlyICogYWdlbnQuc3BlZWQgKiBkdDtcbiAgICAgIGlmIChhZ2VudC5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIGFnZW50LnByb2dyZXNzID0gMTtcbiAgICAgICAgYWdlbnQuZGlyID0gLTE7XG4gICAgICB9IGVsc2UgaWYgKGFnZW50LnByb2dyZXNzIDw9IDApIHtcbiAgICAgICAgYWdlbnQucHJvZ3Jlc3MgPSAwO1xuICAgICAgICBhZ2VudC5kaXIgPSAxO1xuICAgICAgfVxuICAgICAgY29uc3QgZWFzZVQgPSAwLjUgLSAwLjUgKiBNYXRoLmNvcyhhZ2VudC5wcm9ncmVzcyAqIE1hdGguUEkpO1xuICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihhZ2VudC5ob21lWCwgYWdlbnQudGFyZ2V0WCwgZWFzZVQpO1xuICAgICAgY29uc3QgeSA9IFBoYXNlci5NYXRoLkxpbmVhcihhZ2VudC5ob21lWSwgYWdlbnQudGFyZ2V0WSwgZWFzZVQpO1xuICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGltZSAqIDkgKyBhZ2VudC5waGFzZSkgKiAyLjU7XG5cbiAgICAgIGNvbnN0IGR4ID0gKGFnZW50LnRhcmdldFggLSBhZ2VudC5ob21lWCkgKiBhZ2VudC5kaXI7XG4gICAgICBjb25zdCBkeSA9IChhZ2VudC50YXJnZXRZIC0gYWdlbnQuaG9tZVkpICogYWdlbnQuZGlyO1xuICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKGR5LCBkeCkgKyBNYXRoLlBJIC8gMjtcblxuICAgICAgYWdlbnQuc3ByaXRlLnNldFBvc2l0aW9uKHgsIHkgKyBib2IpO1xuICAgICAgYWdlbnQuc3ByaXRlLnNldFJvdGF0aW9uKGFuZ2xlKTtcbiAgICB9XG5cbiAgICAvLyBBbWJpZW50ICYgaGF6YXJkIHBhcnRpY2xlc1xuICAgIGlmICh0aGlzLnBlc3RCdXJzdFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5wZXN0QnVyc3RUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMucGVzdEJ1cnN0VGltZXIgLSBkdCk7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wYXJ0aWNsZXNbaV07XG4gICAgICBpZiAocC5raW5kID09PSAncGVzdCcpIHtcbiAgICAgICAgcC5saWZlICs9IGR0O1xuICAgICAgICBjb25zdCBjeCA9IFNUQVRJT05fQ09PUkRTLmZhcm1pbmcueDtcbiAgICAgICAgY29uc3QgY3kgPSBTVEFUSU9OX0NPT1JEUy5mYXJtaW5nLnk7XG4gICAgICAgIHAudnggKz0gKGN4IC0gcC5zcHJpdGUueCkgKiAxLjYgKiBkdCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI2MCAqIGR0O1xuICAgICAgICBwLnZ5ICs9IChjeSAtIHAuc3ByaXRlLnkpICogMS42ICogZHQgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyNjAgKiBkdDtcbiAgICAgICAgcC5zcHJpdGUueCArPSBwLnZ4ICogZHQ7XG4gICAgICAgIHAuc3ByaXRlLnkgKz0gcC52eSAqIGR0O1xuICAgICAgICBwLnNwcml0ZS5hbHBoYSA9IE1hdGgubWF4KDAsIDEgLSBwLmxpZmUgLyBwLm1heExpZmUpO1xuICAgICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLnBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIFN3aXRjaCBhbWJpZW50IHRleHR1cmUgYnkgc2Vhc29uXG4gICAgICBjb25zdCB3YW50V2ludGVyID0gdGhpcy5jdXJyZW50U2Vhc29uID09PSAnd2ludGVyJztcbiAgICAgIGlmICh3YW50V2ludGVyICYmIHAuc3ByaXRlLnRleHR1cmUua2V5ICE9PSAncF9zbm93Jykge1xuICAgICAgICBwLnNwcml0ZS5zZXRUZXh0dXJlKCdwX3Nub3cnKTtcbiAgICAgICAgcC5zcHJpdGUuc2V0U2NhbGUoMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjg1KTtcbiAgICAgICAgcC52eCA9IC0zOCAtIE1hdGgucmFuZG9tKCkgKiA0ODtcbiAgICAgICAgcC52eSA9IDQ4ICsgTWF0aC5yYW5kb20oKSAqIDU1O1xuICAgICAgfSBlbHNlIGlmICghd2FudFdpbnRlciAmJiBwLnNwcml0ZS50ZXh0dXJlLmtleSAhPT0gJ3BfbGVhZicpIHtcbiAgICAgICAgcC5zcHJpdGUuc2V0VGV4dHVyZSgncF9sZWFmJyk7XG4gICAgICAgIHAuc3ByaXRlLnNldFNjYWxlKDAuNyArIE1hdGgucmFuZG9tKCkgKiAwLjUpO1xuICAgICAgICBwLnZ4ID0gMTQgKyBNYXRoLnJhbmRvbSgpICogMjA7XG4gICAgICAgIHAudnkgPSAxNCArIE1hdGgucmFuZG9tKCkgKiAxODtcbiAgICAgIH1cblxuICAgICAgcC5zcHJpdGUueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnNwcml0ZS55ICs9IHAudnkgKiBkdDtcbiAgICAgIHAuc3ByaXRlLnJvdGF0aW9uICs9IHAucm90U3BlZWQgKiBkdDtcbiAgICAgIHAuc3ByaXRlLmFscGhhID0gd2FudFdpbnRlclxuICAgICAgICA/IDAuODJcbiAgICAgICAgOiB0aGlzLmN1cnJlbnRTZWFzb24gPT09ICdhdXR1bW4nXG4gICAgICAgICAgPyAwLjcyXG4gICAgICAgICAgOiAwLjI4O1xuXG4gICAgICBpZiAocC5zcHJpdGUueCA+IFdPUkxEX1cgKyAyMCkgcC5zcHJpdGUueCA9IC0xNjtcbiAgICAgIGlmIChwLnNwcml0ZS54IDwgLTIwKSBwLnNwcml0ZS54ID0gV09STERfVyArIDE2O1xuICAgICAgaWYgKHAuc3ByaXRlLnkgPiBXT1JMRF9IICsgMjApIHAuc3ByaXRlLnkgPSAtMTY7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGRlbHRhIC8gMTAwMCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7XG4gIENvbG9ueU1ldGVycyxcbiAgQ29sb255U3RhdGUsXG4gIEhhemFyZEV2ZW50LFxuICBMYWJvckFsbG9jYXRpb24sXG4gIE1ldGVyRGVsdGFzLFxuICBTZWFzb24sXG4gIFRhc2tLZXksXG4gIFR1cm5SZXBvcnQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVE9UQUxfTU9OVEhTID0gMTI7XG5leHBvcnQgY29uc3QgQ0hBUlRFUl9UQVJHRVQgPSA2MDtcbmV4cG9ydCBjb25zdCBTQ09VVF9XT1JLRVJTID0gMjtcblxuY29uc3QgTU9OVEhTOiBBcnJheTx7IGxhYmVsOiBzdHJpbmc7IHNlYXNvbjogU2Vhc29uIH0+ID0gW1xuICB7IGxhYmVsOiAnQXByaWwgMTYwOScsIHNlYXNvbjogJ3NwcmluZycgfSxcbiAgeyBsYWJlbDogJ01heSAxNjA5Jywgc2Vhc29uOiAnc3ByaW5nJyB9LFxuICB7IGxhYmVsOiAnSnVuZSAxNjA5Jywgc2Vhc29uOiAnc3ByaW5nJyB9LFxuICB7IGxhYmVsOiAnSnVseSAxNjA5Jywgc2Vhc29uOiAnc3VtbWVyJyB9LFxuICB7IGxhYmVsOiAnQXVndXN0IDE2MDknLCBzZWFzb246ICdzdW1tZXInIH0sXG4gIHsgbGFiZWw6ICdTZXB0ZW1iZXIgMTYwOScsIHNlYXNvbjogJ3N1bW1lcicgfSxcbiAgeyBsYWJlbDogJ09jdG9iZXIgMTYwOScsIHNlYXNvbjogJ2F1dHVtbicgfSxcbiAgeyBsYWJlbDogJ05vdmVtYmVyIDE2MDknLCBzZWFzb246ICdhdXR1bW4nIH0sXG4gIHsgbGFiZWw6ICdEZWNlbWJlciAxNjA5Jywgc2Vhc29uOiAnYXV0dW1uJyB9LFxuICB7IGxhYmVsOiAnSmFudWFyeSAxNjEwJywgc2Vhc29uOiAnd2ludGVyJyB9LFxuICB7IGxhYmVsOiAnRmVicnVhcnkgMTYxMCcsIHNlYXNvbjogJ3dpbnRlcicgfSxcbiAgeyBsYWJlbDogJ01hcmNoIDE2MTAnLCBzZWFzb246ICd3aW50ZXInIH0sXG5dO1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgTWF0aC5yb3VuZCh2KSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0RGlwbG9tYWN5VGllcihkaXBsb21hY3k6IG51bWJlcik6IHN0cmluZyB7XG4gIGlmIChkaXBsb21hY3kgPj0gODApIHJldHVybiAnV2ludGVyIEFsbGlhbmNlJztcbiAgaWYgKGRpcGxvbWFjeSA+PSA1NSkgcmV0dXJuICdUcmFkaW5nIFBhcnRuZXJzJztcbiAgaWYgKGRpcGxvbWFjeSA+PSAzMCkgcmV0dXJuICdXYXJ5IE5laWdoYm9ycyc7XG4gIHJldHVybiAnU3RyYWluZWQgVGllcyc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRBc3NpZ25lZENvdW50KHN0YXRlOiBDb2xvbnlTdGF0ZSk6IG51bWJlciB7XG4gIGNvbnN0IGJhc2UgPVxuICAgIHN0YXRlLmxhYm9yLmZhcm1pbmcgK1xuICAgIHN0YXRlLmxhYm9yLnNoZWx0ZXIgK1xuICAgIHN0YXRlLmxhYm9yLmRpcGxvbWFjeSArXG4gICAgc3RhdGUubGFib3IuZ29sZDtcbiAgcmV0dXJuIGJhc2UgKyAoc3RhdGUuc2Vhc29uID09PSAnd2ludGVyJyAmJiBzdGF0ZS5zY291dGluZ0FjdGl2ZSA/IFNDT1VUX1dPUktFUlMgOiAwKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldElkbGVDb3VudChzdGF0ZTogQ29sb255U3RhdGUpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgoMCwgc3RhdGUuc2V0dGxlcnMgLSBnZXRBc3NpZ25lZENvdW50KHN0YXRlKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoKTogQ29sb255U3RhdGUge1xuICByZXR1cm4ge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBtb250aEluZGV4OiAwLFxuICAgIHRvdGFsTW9udGhzOiBUT1RBTF9NT05USFMsXG4gICAgc2Vhc29uOiBNT05USFNbMF0uc2Vhc29uLFxuICAgIG1vbnRoTGFiZWw6IE1PTlRIU1swXS5sYWJlbCxcbiAgICBzZXR0bGVyczogMTIsXG4gICAgaW5pdGlhbFNldHRsZXJzOiAxMixcbiAgICBtZXRlcnM6IHtcbiAgICAgIGZvb2Q6IDQ4LFxuICAgICAgd2F0ZXI6IDYyLFxuICAgICAgc2hlbHRlcjogNDgsXG4gICAgICBoZWFsdGg6IDgyLFxuICAgICAgZGlwbG9tYWN5OiAyOCxcbiAgICAgIHByb2ZpdDogMTIsXG4gICAgfSxcbiAgICBsYWJvcjoge1xuICAgICAgZmFybWluZzogNCxcbiAgICAgIHNoZWx0ZXI6IDIsXG4gICAgICBkaXBsb21hY3k6IDIsXG4gICAgICBnb2xkOiA0LFxuICAgIH0sXG4gICAgZW1lcmdlbmN5UmF0aW9uaW5nOiBmYWxzZSxcbiAgICBzY291dGluZ0FjdGl2ZTogZmFsc2UsXG4gICAgaW5rQmxvdENvdW50OiAwLFxuICAgIHN0YXJ2aW5nTW9udGhzOiAwLFxuICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgIHNjb3JlOiAwLFxuICAgIGxhc3RSZXBvcnQ6IG51bGwsXG4gICAgY2hyb25pY2xlOlxuICAgICAgJ0FwcmlsIDE2MDk6IFRpbWJlciBwYWxpc2FkZSByYWlzZWQgYnkgdGhlIHJpdmVyIGNsZWFyaW5nLiBJbnZlc3RvcnMgZGVtYW5kIGdvbGQsIHlldCBwbGFudGluZyBjb3JuIGFuZCBidWlsZGluZyB0cmFkZSBhbGxpYW5jZXMgYmVmb3JlIHdpbnRlciBpcyB2aXRhbC4nLFxuICAgIGNocm9uaWNsZVNldmVyaXR5OiAnbm9ybWFsJyxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlYmFsYW5jZUxhYm9yVG9TZXR0bGVycyhzdGF0ZTogQ29sb255U3RhdGUpOiB2b2lkIHtcbiAgaWYgKHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpIHtcbiAgICBzdGF0ZS5sYWJvci5mYXJtaW5nID0gMDtcbiAgfVxuICBpZiAoc3RhdGUuc2Vhc29uICE9PSAnd2ludGVyJyB8fCBzdGF0ZS5zZXR0bGVycyA8IFNDT1VUX1dPUktFUlMpIHtcbiAgICBzdGF0ZS5zY291dGluZ0FjdGl2ZSA9IGZhbHNlO1xuICB9XG4gIGNvbnN0IG9yZGVyOiBUYXNrS2V5W10gPSBbJ2dvbGQnLCAnZGlwbG9tYWN5JywgJ2Zhcm1pbmcnLCAnc2hlbHRlciddO1xuICBsZXQgZXhjZXNzID0gZ2V0QXNzaWduZWRDb3VudChzdGF0ZSkgLSBzdGF0ZS5zZXR0bGVycztcbiAgd2hpbGUgKGV4Y2VzcyA+IDApIHtcbiAgICBsZXQgdHJpbW1lZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIG9yZGVyKSB7XG4gICAgICBpZiAoc3RhdGUubGFib3Jba2V5XSA+IDAgJiYgZXhjZXNzID4gMCkge1xuICAgICAgICBzdGF0ZS5sYWJvcltrZXldIC09IDE7XG4gICAgICAgIGV4Y2VzcyAtPSAxO1xuICAgICAgICB0cmltbWVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCF0cmltbWVkICYmIHN0YXRlLnNjb3V0aW5nQWN0aXZlKSB7XG4gICAgICBzdGF0ZS5zY291dGluZ0FjdGl2ZSA9IGZhbHNlO1xuICAgICAgZXhjZXNzID0gZ2V0QXNzaWduZWRDb3VudChzdGF0ZSkgLSBzdGF0ZS5zZXR0bGVycztcbiAgICB9IGVsc2UgaWYgKCF0cmltbWVkKSB7XG4gICAgICBicmVhaztcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkanVzdExhYm9yKHN0YXRlOiBDb2xvbnlTdGF0ZSwgdGFzazogVGFza0tleSwgZGVsdGE6IG51bWJlcik6IGJvb2xlYW4ge1xuICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgaWYgKHRhc2sgPT09ICdmYXJtaW5nJyAmJiBzdGF0ZS5zZWFzb24gPT09ICd3aW50ZXInKSByZXR1cm4gZmFsc2U7XG4gIGlmIChkZWx0YSA+IDApIHtcbiAgICBjb25zdCBpZGxlID0gZ2V0SWRsZUNvdW50KHN0YXRlKTtcbiAgICBpZiAoaWRsZSA8PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgc3RhdGUubGFib3JbdGFza10gKz0gMTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBpZiAoZGVsdGEgPCAwKSB7XG4gICAgaWYgKHN0YXRlLmxhYm9yW3Rhc2tdIDw9IDApIHJldHVybiBmYWxzZTtcbiAgICBzdGF0ZS5sYWJvclt0YXNrXSAtPSAxO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIHJldHVybiBmYWxzZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldExhYm9yQ291bnQoc3RhdGU6IENvbG9ueVN0YXRlLCB0YXNrOiBUYXNrS2V5LCBjb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICBpZiAodGFzayA9PT0gJ2Zhcm1pbmcnICYmIHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpIHJldHVybiBmYWxzZTtcbiAgY29uc3QgdGFyZ2V0ID0gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihjb3VudCkpO1xuICBjb25zdCBtYXhBbGxvd2VkID0gc3RhdGUubGFib3JbdGFza10gKyBnZXRJZGxlQ291bnQoc3RhdGUpO1xuICBjb25zdCBjbGFtcGVkID0gTWF0aC5taW4odGFyZ2V0LCBtYXhBbGxvd2VkKTtcbiAgaWYgKGNsYW1wZWQgPT09IHN0YXRlLmxhYm9yW3Rhc2tdKSByZXR1cm4gZmFsc2U7XG4gIHN0YXRlLmxhYm9yW3Rhc2tdID0gY2xhbXBlZDtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0b2dnbGVFbWVyZ2VuY3lSYXRpb25pbmcoc3RhdGU6IENvbG9ueVN0YXRlKTogYm9vbGVhbiB7XG4gIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzdGF0ZS5zZWFzb24gIT09ICd3aW50ZXInKSByZXR1cm4gZmFsc2U7XG4gIHN0YXRlLmVtZXJnZW5jeVJhdGlvbmluZyA9ICFzdGF0ZS5lbWVyZ2VuY3lSYXRpb25pbmc7XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdG9nZ2xlU2NvdXRpbmdQYXJ0eShzdGF0ZTogQ29sb255U3RhdGUpOiBib29sZWFuIHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHN0YXRlLnNlYXNvbiAhPT0gJ3dpbnRlcicpIHJldHVybiBmYWxzZTtcbiAgaWYgKHN0YXRlLnNjb3V0aW5nQWN0aXZlKSB7XG4gICAgc3RhdGUuc2NvdXRpbmdBY3RpdmUgPSBmYWxzZTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBpZiAoc3RhdGUuc2V0dGxlcnMgPCBTQ09VVF9XT1JLRVJTKSByZXR1cm4gZmFsc2U7XG4gIC8vIEZyZWUgdXAgaWRsZSB3b3JrZXJzIGlmIG5lZWRlZCBieSBib3Jyb3dpbmcgZnJvbSBnb2xkIG9yIGRpcGxvbWFjeVxuICBsZXQgbmVlZCA9IFNDT1VUX1dPUktFUlMgLSBnZXRJZGxlQ291bnQoc3RhdGUpO1xuICBjb25zdCBib3Jyb3dPcmRlcjogVGFza0tleVtdID0gWydnb2xkJywgJ2RpcGxvbWFjeScsICdzaGVsdGVyJ107XG4gIGZvciAoY29uc3Qga2V5IG9mIGJvcnJvd09yZGVyKSB7XG4gICAgd2hpbGUgKG5lZWQgPiAwICYmIHN0YXRlLmxhYm9yW2tleV0gPiAwKSB7XG4gICAgICBzdGF0ZS5sYWJvcltrZXldIC09IDE7XG4gICAgICBuZWVkIC09IDE7XG4gICAgfVxuICB9XG4gIGlmIChnZXRJZGxlQ291bnQoc3RhdGUpIDwgU0NPVVRfV09SS0VSUykgcmV0dXJuIGZhbHNlO1xuICBzdGF0ZS5zY291dGluZ0FjdGl2ZSA9IHRydWU7XG4gIHJldHVybiB0cnVlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcHJvamVjdE1vbnRobHlEZWx0YXMoc3RhdGU6IENvbG9ueVN0YXRlKTogTWV0ZXJEZWx0YXMge1xuICBjb25zdCB7IHNlYXNvbiwgc2V0dGxlcnMsIGxhYm9yLCBtZXRlcnMsIGVtZXJnZW5jeVJhdGlvbmluZywgc2NvdXRpbmdBY3RpdmUgfSA9IHN0YXRlO1xuXG4gIC8vIEZhcm1pbmcgeWllbGQgZGVwZW5kcyBvbiBzZWFzb24gYW5kIHdhdGVyIGF2YWlsYWJpbGl0eVxuICBjb25zdCBmYXJtUmF0ZSA9XG4gICAgc2Vhc29uID09PSAnc3ByaW5nJyA/IDYgOiBzZWFzb24gPT09ICdzdW1tZXInID8gOCA6IHNlYXNvbiA9PT0gJ2F1dHVtbicgPyA1IDogMDtcbiAgY29uc3Qgd2F0ZXJQZW5hbHR5ID0gbWV0ZXJzLndhdGVyIDwgMjUgPyAwLjY1IDogMTtcbiAgY29uc3QgZmFybUZvb2QgPSBNYXRoLnJvdW5kKGxhYm9yLmZhcm1pbmcgKiBmYXJtUmF0ZSAqIHdhdGVyUGVuYWx0eSk7XG5cbiAgLy8gRGlwbG9tYWN5IGZvb2QgYmFydGVyIGJvbnVzIG9uY2UgVHJhZGluZyBQYXJ0bmVycyAoNTUrKVxuICBjb25zdCB0cmFkZUZvb2QgPSBtZXRlcnMuZGlwbG9tYWN5ID49IDU1ID8gTWF0aC5yb3VuZChsYWJvci5kaXBsb21hY3kgKiAyLjUgKyAzKSA6IDA7XG5cbiAgLy8gRm9vZCBjb25zdW1wdGlvblxuICBjb25zdCByYXRpb25GYWN0b3IgPSBzZWFzb24gPT09ICd3aW50ZXInICYmIGVtZXJnZW5jeVJhdGlvbmluZyA/IDAuNTUgOiAxLjA7XG4gIGNvbnN0IGZvb2RDb25zdW1lZCA9IE1hdGgucm91bmQoc2V0dGxlcnMgKiAyLjcgKiByYXRpb25GYWN0b3IpO1xuXG4gIC8vIFNjb3V0aW5nIGV4cGVjdGVkIGJhc2VsaW5lIGZvcmFnZVxuICBjb25zdCBzY291dEZvb2QgPSBzZWFzb24gPT09ICd3aW50ZXInICYmIHNjb3V0aW5nQWN0aXZlID8gMTUgOiAwO1xuICBjb25zdCBzY291dFNoZWx0ZXIgPSBzZWFzb24gPT09ICd3aW50ZXInICYmIHNjb3V0aW5nQWN0aXZlID8gMTMgOiAwO1xuXG4gIGNvbnN0IGZvb2REZWx0YSA9IGZhcm1Gb29kICsgdHJhZGVGb29kICsgc2NvdXRGb29kIC0gZm9vZENvbnN1bWVkO1xuXG4gIC8vIEZyZXNoIFdhdGVyXG4gIGNvbnN0IHdhdGVyR2FpbiA9IGxhYm9yLnNoZWx0ZXIgKiA0ICsgKHNlYXNvbiA9PT0gJ3NwcmluZycgPyA0IDogMCk7XG4gIGNvbnN0IHdhdGVyVXNlID0gTWF0aC5yb3VuZChzZXR0bGVycyAqIDEuMTUgKyBsYWJvci5nb2xkICogMS4yICsgKHNlYXNvbiA9PT0gJ3N1bW1lcicgPyA0IDogMCkpO1xuICBjb25zdCB3YXRlckRlbHRhID0gd2F0ZXJHYWluIC0gd2F0ZXJVc2U7XG5cbiAgLy8gU2hlbHRlciAvIFBhbGlzYWRlXG4gIGNvbnN0IHNoZWx0ZXJHYWluID0gbGFib3Iuc2hlbHRlciAqIDQgKyBzY291dFNoZWx0ZXI7XG4gIGNvbnN0IHNoZWx0ZXJXZWFyID0gc2Vhc29uID09PSAnd2ludGVyJyA/IDE4IDogc2Vhc29uID09PSAnYXV0dW1uJyA/IDggOiA1O1xuICBjb25zdCBzaGVsdGVyRGVsdGEgPSBzaGVsdGVyR2FpbiAtIHNoZWx0ZXJXZWFyO1xuXG4gIC8vIFRyYWRlIERpcGxvbWFjeVxuICBjb25zdCBkaXBsb21hY3lHYWluID0gbGFib3IuZGlwbG9tYWN5ICogNTtcbiAgY29uc3QgZGlwbG9tYWN5RHJpZnQgPSBsYWJvci5kaXBsb21hY3kgPT09IDAgJiYgbWV0ZXJzLmRpcGxvbWFjeSA+IDI1ID8gLTMgOiAwO1xuICBjb25zdCBkaXBsb21hY3lEZWx0YSA9IGRpcGxvbWFjeUdhaW4gKyBkaXBsb21hY3lEcmlmdDtcblxuICAvLyBDaGFydGVyIFByb2ZpdFxuICBjb25zdCBwcm9maXRHYWluID0gbGFib3IuZ29sZCAqIDY7XG4gIGNvbnN0IHByb2ZpdERlbHRhID0gcHJvZml0R2FpbjtcblxuICAvLyBIZWFsdGggJiBNb3JhbGUgZXN0aW1hdGVcbiAgbGV0IGhlYWx0aERlbHRhID0gMDtcbiAgY29uc3QgcHJvamVjdGVkRm9vZCA9IG1ldGVycy5mb29kICsgZm9vZERlbHRhO1xuICBjb25zdCBwcm9qZWN0ZWRXYXRlciA9IG1ldGVycy53YXRlciArIHdhdGVyRGVsdGE7XG4gIGNvbnN0IHByb2plY3RlZFNoZWx0ZXIgPSBtZXRlcnMuc2hlbHRlciArIHNoZWx0ZXJEZWx0YTtcblxuICBpZiAocHJvamVjdGVkRm9vZCA8PSAwKSBoZWFsdGhEZWx0YSAtPSAxODtcbiAgZWxzZSBpZiAocHJvamVjdGVkRm9vZCA8IDE4KSBoZWFsdGhEZWx0YSAtPSA3O1xuICBlbHNlIGlmIChwcm9qZWN0ZWRGb29kID49IDQ1KSBoZWFsdGhEZWx0YSArPSA0O1xuXG4gIGlmIChwcm9qZWN0ZWRXYXRlciA8IDIwKSBoZWFsdGhEZWx0YSAtPSA4O1xuICBpZiAoc2Vhc29uID09PSAnd2ludGVyJyAmJiBwcm9qZWN0ZWRTaGVsdGVyIDwgNDUpIGhlYWx0aERlbHRhIC09IDEwO1xuICBpZiAoc2Vhc29uID09PSAnd2ludGVyJyAmJiBlbWVyZ2VuY3lSYXRpb25pbmcpIGhlYWx0aERlbHRhIC09IDg7XG4gIGlmIChtZXRlcnMuZGlwbG9tYWN5ID49IDgwKSBoZWFsdGhEZWx0YSArPSAzO1xuXG4gIHJldHVybiB7XG4gICAgZm9vZDogZm9vZERlbHRhLFxuICAgIHdhdGVyOiB3YXRlckRlbHRhLFxuICAgIHNoZWx0ZXI6IHNoZWx0ZXJEZWx0YSxcbiAgICBoZWFsdGg6IGhlYWx0aERlbHRhLFxuICAgIGRpcGxvbWFjeTogZGlwbG9tYWN5RGVsdGEsXG4gICAgcHJvZml0OiBwcm9maXREZWx0YSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFN0YXJ2aW5nVGltZVdhcm5pbmcoc3RhdGU6IENvbG9ueVN0YXRlKTogc3RyaW5nIHwgbnVsbCB7XG4gIGlmIChzdGF0ZS5zZWFzb24gPT09ICdzcHJpbmcnIHx8IHN0YXRlLnNlYXNvbiA9PT0gJ3N1bW1lcicpIHtcbiAgICBpZiAoc3RhdGUubGFib3IuZ29sZCA+IHN0YXRlLmxhYm9yLmZhcm1pbmcgJiYgc3RhdGUubWV0ZXJzLmZvb2QgPCA3NSkge1xuICAgICAgcmV0dXJuICdIaXN0b3JpY2FsIFdhcm5pbmc6IFByaW9yaXRpemluZyBnb2xkIG92ZXIgY29ybiBwbGFudGluZyByaXNrcyBhIDE2MDkgU3RhcnZpbmcgVGltZSEnO1xuICAgIH1cbiAgfVxuICBpZiAoc3RhdGUuc2Vhc29uID09PSAnYXV0dW1uJyAmJiBzdGF0ZS5tZXRlcnMuZm9vZCA8IDY1KSB7XG4gICAgcmV0dXJuICdBdXR1bW4gV2FybmluZzogV2ludGVyIGhhbHRzIGFsbCBmYXJtaW5nXHUyMDE0c3RvY2twaWxlIGNvcm4gYW5kIHJlcGFpciB0aGUgcGFsaXNhZGUgbm93ISc7XG4gIH1cbiAgaWYgKHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicgJiYgc3RhdGUubWV0ZXJzLnNoZWx0ZXIgPCA0NSkge1xuICAgIHJldHVybiAnRnJvc3QgV2FybmluZzogTG93IHBhbGlzYWRlICYgZmlyZXdvb2QgbGVhdmVzIHNldHRsZXJzIGV4cG9zZWQgdG8gc3VkZGVuIGZyZWV6ZXMhJztcbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVTY29yZShzdGF0ZTogQ29sb255U3RhdGUpOiBudW1iZXIge1xuICBjb25zdCBtID0gc3RhdGUubWV0ZXJzO1xuICBjb25zdCBzdXJ2aXZhbFNjb3JlID0gc3RhdGUuc2V0dGxlcnMgKiA4NTtcbiAgY29uc3QgcmVzb3VyY2VTY29yZSA9XG4gICAgbS5mb29kICogMiArIG0ud2F0ZXIgKyBtLnNoZWx0ZXIgKiAyICsgbS5oZWFsdGggKiAyICsgbS5kaXBsb21hY3kgKiAzICsgTWF0aC5taW4oMTAwLCBtLnByb2ZpdCkgKiAzO1xuICBjb25zdCBpbmtQZW5hbHR5ID0gc3RhdGUuaW5rQmxvdENvdW50ICogMzU7XG4gIGNvbnN0IHZpY3RvcnlCb251cyA9IHN0YXRlLnZpY3RvcnkgPyA0MDAgOiAwO1xuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzdXJ2aXZhbFNjb3JlICsgcmVzb3VyY2VTY29yZSArIHZpY3RvcnlCb251cyAtIGlua1BlbmFsdHkpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkdmFuY2VNb250aChzdGF0ZTogQ29sb255U3RhdGUpOiBUdXJuUmVwb3J0IHtcbiAgY29uc3QgY3VycmVudE1vbnRoID0gTU9OVEhTW3N0YXRlLm1vbnRoSW5kZXhdO1xuICBjb25zdCBiYXNlRGVsdGFzID0gcHJvamVjdE1vbnRobHlEZWx0YXMoc3RhdGUpO1xuICBjb25zdCBldmVudHM6IEhhemFyZEV2ZW50W10gPSBbXTtcblxuICBsZXQgZm9vZE1vZCA9IDA7XG4gIGxldCB3YXRlck1vZCA9IDA7XG4gIGxldCBzaGVsdGVyTW9kID0gMDtcbiAgbGV0IGhlYWx0aE1vZCA9IDA7XG4gIGxldCBkaXBsb21hY3lNb2QgPSAwO1xuICBsZXQgcHJvZml0TW9kID0gMDtcbiAgbGV0IHNldHRsZXJzTG9zdCA9IDA7XG5cbiAgLy8gRGV0ZXJtaW5pc3RpYyBzZWFzb25hbCAmIGhpc3RvcmljYWwgZXZlbnRzIHRpZWQgdG8gY29sb255IHN0YXRlXG4gIC8vIDEuIFBlc3QgU3dhcm0gaW4gQXVndXN0IChtb250aEluZGV4IDQpIG9yIE9jdG9iZXIgKG1vbnRoSW5kZXggNilcbiAgaWYgKHN0YXRlLm1vbnRoSW5kZXggPT09IDQgfHwgc3RhdGUubW9udGhJbmRleCA9PT0gNikge1xuICAgIGNvbnN0IG1pdGlnYXRlZCA9IHN0YXRlLm1ldGVycy5kaXBsb21hY3kgPj0gNTUgfHwgc3RhdGUubWV0ZXJzLnNoZWx0ZXIgPj0gNjU7XG4gICAgY29uc3QgbG9zcyA9IG1pdGlnYXRlZCA/IDcgOiAxNjtcbiAgICBmb29kTW9kIC09IGxvc3M7XG4gICAgZXZlbnRzLnB1c2goe1xuICAgICAgaWQ6ICdwZXN0X3N3YXJtJyxcbiAgICAgIHRpdGxlOiBtaXRpZ2F0ZWQgPyAnUGVzdCBTd2FybSBDb250YWluZWQnIDogJ0xvY3VzdCAmIFdlZXZpbCBTd2FybSEnLFxuICAgICAgZGV0YWlsOiBtaXRpZ2F0ZWRcbiAgICAgICAgPyBgVGlnaHQgZ3JhbmFyaWVzIGFuZCB0cmFkZSBwcmVzZXJ2YXRpb24gbG9yZSBsaW1pdGVkIGNyb3AgbG9zcyB0byAtJHtsb3NzfSBGb29kLmBcbiAgICAgICAgOiBgUGVzdHMgcmFpZGVkIHRoZSBjb3JuIHN0b3JlcyAoLSR7bG9zc30gRm9vZCkuIFN0cm9uZ2VyIHNoZWx0ZXIgb3IgSW5kaWdlbm91cyBzdG9yYWdlIHRpcHMgaGVscCFgLFxuICAgICAgc2V2ZXJpdHk6IG1pdGlnYXRlZCA/ICd3YXJuJyA6ICdjcmlzaXMnLFxuICAgICAgaW5rQmxvdHM6IG1pdGlnYXRlZCA/IDAgOiAxLFxuICAgICAgc2Z4OiBtaXRpZ2F0ZWQgPyAnYWxlcnQnIDogJ2lua2Jsb3QnLFxuICAgICAgdmlzdWFsRWZmZWN0OiAncGVzdF9zd2FybScsXG4gICAgfSk7XG4gIH1cblxuICAvLyAyLiBBdXR1bW4gQ2hhcnRlciBJbnNwZWN0aW9uIChOb3ZlbWJlciwgbW9udGhJbmRleCA3KVxuICBpZiAoc3RhdGUubW9udGhJbmRleCA9PT0gNykge1xuICAgIGNvbnN0IHByb2plY3RlZFByb2ZpdCA9IHN0YXRlLm1ldGVycy5wcm9maXQgKyBiYXNlRGVsdGFzLnByb2ZpdDtcbiAgICBpZiAocHJvamVjdGVkUHJvZml0IDwgMzUpIHtcbiAgICAgIGhlYWx0aE1vZCAtPSA3O1xuICAgICAgZXZlbnRzLnB1c2goe1xuICAgICAgICBpZDogJ2NoYXJ0ZXJfcGVuYWx0eScsXG4gICAgICAgIHRpdGxlOiAnQ2hhcnRlciBTdXBwbHkgU2hpcCBQZW5hbHR5JyxcbiAgICAgICAgZGV0YWlsOlxuICAgICAgICAgICdJbnZlc3RvcnMgcmVidWtlZCBsb3cgdGltYmVyICYgZ29sZCBzaGlwbWVudHMgKC03IE1vcmFsZSkuIEFzc2lnbiBjaGFydGVyIGxhYm9yIHdoZW4gZm9vZCBpcyBzZWN1cmUuJyxcbiAgICAgICAgc2V2ZXJpdHk6ICdjcmlzaXMnLFxuICAgICAgICBpbmtCbG90czogMSxcbiAgICAgICAgc2Z4OiAnaW5rYmxvdCcsXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgZm9vZE1vZCArPSA4O1xuICAgICAgc2hlbHRlck1vZCArPSA2O1xuICAgICAgZXZlbnRzLnB1c2goe1xuICAgICAgICBpZDogJ2NoYXJ0ZXJfYm9udXMnLFxuICAgICAgICB0aXRsZTogJ0NoYXJ0ZXIgVmVzc2VsIFJlc3VwcGx5JyxcbiAgICAgICAgZGV0YWlsOlxuICAgICAgICAgICdTYXRpc2ZpZWQgd2l0aCBjb2xvbmlhbCB0aW1iZXIgJiBvcmUsIHRoZSBzaGlwIGxlZnQgc2FsdCBwb3JrIGFuZCBpcm9uIG5haWxzICgrOCBGb29kLCArNiBTaGVsdGVyKS4nLFxuICAgICAgICBzZXZlcml0eTogJ2dvb2QnLFxuICAgICAgICBpbmtCbG90czogMCxcbiAgICAgICAgc2Z4OiAnY29pbicsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICAvLyAzLiBSZXNwZWN0ZnVsIFRyYWRlIEFsbGlhbmNlIGdpZnQgKFNlcHRlbWJlciBvciBGZWJydWFyeSlcbiAgaWYgKChzdGF0ZS5tb250aEluZGV4ID09PSA1IHx8IHN0YXRlLm1vbnRoSW5kZXggPT09IDEwKSAmJiBzdGF0ZS5tZXRlcnMuZGlwbG9tYWN5ID49IDU1KSB7XG4gICAgY29uc3Qgc3Ryb25nQWxseSA9IHN0YXRlLm1ldGVycy5kaXBsb21hY3kgPj0gODA7XG4gICAgY29uc3QgYm9udXNGb29kID0gc3Ryb25nQWxseSA/IDE4IDogMTA7XG4gICAgY29uc3QgYm9udXNTaGVsdGVyID0gc3Ryb25nQWxseSA/IDEwIDogNDtcbiAgICBmb29kTW9kICs9IGJvbnVzRm9vZDtcbiAgICBzaGVsdGVyTW9kICs9IGJvbnVzU2hlbHRlcjtcbiAgICBldmVudHMucHVzaCh7XG4gICAgICBpZDogJ3RyYWRlX2FsbGlhbmNlJyxcbiAgICAgIHRpdGxlOiBzdHJvbmdBbGx5ID8gJ1dpbnRlciBBbGxpYW5jZSBBaWQnIDogJ1BlYWNlZnVsIE1haXplIEV4Y2hhbmdlJyxcbiAgICAgIGRldGFpbDogc3Ryb25nQWxseVxuICAgICAgICA/IGBBbGxpZWQgbmF0aW9ucyBzaGFyZWQgZHJpZWQgZmxpbnQgY29ybiwgZnVycywgYW5kIHdpbnRlciBsb3JlICgrJHtib251c0Zvb2R9IEZvb2QsICske2JvbnVzU2hlbHRlcn0gU2hlbHRlcikuYFxuICAgICAgICA6IGBUcmFkaW5nIHBhcnRuZXJzIGJhcnRlcmVkIGJhc2tldHMgb2YgY29ybiBhbmQgY2VkYXIgYmFyayAoKyR7Ym9udXNGb29kfSBGb29kLCArJHtib251c1NoZWx0ZXJ9IFNoZWx0ZXIpLmAsXG4gICAgICBzZXZlcml0eTogJ2dvb2QnLFxuICAgICAgaW5rQmxvdHM6IDAsXG4gICAgICBzZng6ICdjaGltZScsXG4gICAgICB2aXN1YWxFZmZlY3Q6ICd0cmFkZV9naWZ0JyxcbiAgICB9KTtcbiAgfVxuXG4gIC8vIDQuIFdpbnRlciBTdWRkZW4gRnJlZXppbmcgVGVtcGVyYXR1cmVzIChKYW51YXJ5ICYgRmVicnVhcnksIG1vbnRoSW5kZXggOSAmIDEwKVxuICBpZiAoc3RhdGUubW9udGhJbmRleCA9PT0gOSB8fCBzdGF0ZS5tb250aEluZGV4ID09PSAxMCkge1xuICAgIGNvbnN0IHByb2pTaGVsdGVyID0gc3RhdGUubWV0ZXJzLnNoZWx0ZXIgKyBiYXNlRGVsdGFzLnNoZWx0ZXIgKyBzaGVsdGVyTW9kO1xuICAgIGNvbnN0IGFsbGlhbmNlU2hpZWxkID0gc3RhdGUubWV0ZXJzLmRpcGxvbWFjeSA+PSA4MCA/IDEyIDogMDtcbiAgICBjb25zdCBlZmZlY3RpdmVTaGVsdGVyID0gcHJvalNoZWx0ZXIgKyBhbGxpYW5jZVNoaWVsZDtcbiAgICBpZiAoZWZmZWN0aXZlU2hlbHRlciA8IDUyKSB7XG4gICAgICBoZWFsdGhNb2QgLT0gMTQ7XG4gICAgICBzaGVsdGVyTW9kIC09IDY7XG4gICAgICBldmVudHMucHVzaCh7XG4gICAgICAgIGlkOiAnZGVlcF9mcmVlemUnLFxuICAgICAgICB0aXRsZTogJ1N1ZGRlbiBGcmVlemluZyBUZW1wZXJhdHVyZXMhJyxcbiAgICAgICAgZGV0YWlsOlxuICAgICAgICAgICdBIGJydXRhbCBjb2FzdGFsIGdhbGUgZnJvemUgdGhlIGNyZWVrIGFuZCBwaWVyY2VkIHdlYWsgcGFsaXNhZGUgd2FsbHMgKC0xNCBIZWFsdGgsIC02IFNoZWx0ZXIpLicsXG4gICAgICAgIHNldmVyaXR5OiAnY3Jpc2lzJyxcbiAgICAgICAgaW5rQmxvdHM6IDIsXG4gICAgICAgIHNmeDogJ3dpbmQnLFxuICAgICAgICB2aXN1YWxFZmZlY3Q6ICdmcmVlemUnLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNoZWx0ZXJNb2QgLT0gNTtcbiAgICAgIGV2ZW50cy5wdXNoKHtcbiAgICAgICAgaWQ6ICd3aW50ZXJfZ2FsZScsXG4gICAgICAgIHRpdGxlOiAnQml0dGVyIEZyb3N0IFdlYXRoZXJlZCcsXG4gICAgICAgIGRldGFpbDpcbiAgICAgICAgICAnVGhpY2sgdGltYmVyIHdhbGxzIGFuZCBoZWFydGggZmlyZXMga2VwdCB0aGUgZnJlZXppbmcgZ2FsZSBhdCBiYXkgKC01IFNoZWx0ZXIgd2VhcikuJyxcbiAgICAgICAgc2V2ZXJpdHk6ICd3YXJuJyxcbiAgICAgICAgaW5rQmxvdHM6IDAsXG4gICAgICAgIHNmeDogJ3dpbmQnLFxuICAgICAgICB2aXN1YWxFZmZlY3Q6ICdmcmVlemUnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgLy8gNS4gV2ludGVyIERlZXAtV29vZHMgU2NvdXRpbmcgUGFydHkgb3V0Y29tZVxuICBpZiAoc3RhdGUuc2Vhc29uID09PSAnd2ludGVyJyAmJiBzdGF0ZS5zY291dGluZ0FjdGl2ZSkge1xuICAgIGNvbnN0IHJpc2t5ID0gc3RhdGUubWV0ZXJzLnNoZWx0ZXIgPCA0NSAmJiBzdGF0ZS5tZXRlcnMuaGVhbHRoIDwgNTU7XG4gICAgaWYgKHJpc2t5KSB7XG4gICAgICBzZXR0bGVyc0xvc3QgKz0gMTtcbiAgICAgIGhlYWx0aE1vZCAtPSA2O1xuICAgICAgZXZlbnRzLnB1c2goe1xuICAgICAgICBpZDogJ3Njb3V0X2Zyb3N0Yml0ZScsXG4gICAgICAgIHRpdGxlOiAnU2NvdXRpbmcgUGFydHkgQ2F1Z2h0IGluIFNxdWFsbCcsXG4gICAgICAgIGRldGFpbDpcbiAgICAgICAgICAnU2NvdXRzIGhhdWxlZCBiYWNrIGZpcmV3b29kIGFuZCBnYW1lLCBidXQgMSBjb2xvbmlzdCBzdWNjdW1iZWQgdG8gc2V2ZXJlIGZyb3N0Yml0ZSBpbiB0aGUgZGVlcCB3b29kcy4nLFxuICAgICAgICBzZXZlcml0eTogJ2NyaXNpcycsXG4gICAgICAgIGlua0Jsb3RzOiAxLFxuICAgICAgICBzZng6ICdpbmtibG90JyxcbiAgICAgICAgdmlzdWFsRWZmZWN0OiAnc2NvdXRfcmV0dXJuJyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBldmVudHMucHVzaCh7XG4gICAgICAgIGlkOiAnc2NvdXRfc3VjY2VzcycsXG4gICAgICAgIHRpdGxlOiAnU2NvdXRzIFJldHVybmVkIHdpdGggRmlyZXdvb2QgJiBHYW1lJyxcbiAgICAgICAgZGV0YWlsOlxuICAgICAgICAgICdZb3VyIHdvb2RsYW5kIHNjb3V0cyByZXR1cm5lZCBzYWZlbHkgd2l0aCBjZWRhciBsb2dzICgrMTIgU2hlbHRlcikgYW5kIHdpbnRlciBmb3JhZ2UgKCsxNCBGb29kKS4nLFxuICAgICAgICBzZXZlcml0eTogJ2dvb2QnLFxuICAgICAgICBpbmtCbG90czogMCxcbiAgICAgICAgc2Z4OiAnaGFtbWVyJyxcbiAgICAgICAgdmlzdWFsRWZmZWN0OiAnc2NvdXRfcmV0dXJuJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIC8vIEFwcGx5IGFsbCBkZWx0YXNcbiAgY29uc3QgdG90YWxEZWx0YXM6IE1ldGVyRGVsdGFzID0ge1xuICAgIGZvb2Q6IGJhc2VEZWx0YXMuZm9vZCArIGZvb2RNb2QsXG4gICAgd2F0ZXI6IGJhc2VEZWx0YXMud2F0ZXIgKyB3YXRlck1vZCxcbiAgICBzaGVsdGVyOiBiYXNlRGVsdGFzLnNoZWx0ZXIgKyBzaGVsdGVyTW9kLFxuICAgIGhlYWx0aDogYmFzZURlbHRhcy5oZWFsdGggKyBoZWFsdGhNb2QsXG4gICAgZGlwbG9tYWN5OiBiYXNlRGVsdGFzLmRpcGxvbWFjeSArIGRpcGxvbWFjeU1vZCxcbiAgICBwcm9maXQ6IGJhc2VEZWx0YXMucHJvZml0ICsgcHJvZml0TW9kLFxuICB9O1xuXG4gIHN0YXRlLm1ldGVycy5mb29kID0gY2xhbXAoc3RhdGUubWV0ZXJzLmZvb2QgKyB0b3RhbERlbHRhcy5mb29kLCAwLCAxMjApO1xuICBzdGF0ZS5tZXRlcnMud2F0ZXIgPSBjbGFtcChzdGF0ZS5tZXRlcnMud2F0ZXIgKyB0b3RhbERlbHRhcy53YXRlciwgMCwgMTAwKTtcbiAgc3RhdGUubWV0ZXJzLnNoZWx0ZXIgPSBjbGFtcChzdGF0ZS5tZXRlcnMuc2hlbHRlciArIHRvdGFsRGVsdGFzLnNoZWx0ZXIsIDAsIDEwMCk7XG4gIHN0YXRlLm1ldGVycy5oZWFsdGggPSBjbGFtcChzdGF0ZS5tZXRlcnMuaGVhbHRoICsgdG90YWxEZWx0YXMuaGVhbHRoLCAwLCAxMDApO1xuICBzdGF0ZS5tZXRlcnMuZGlwbG9tYWN5ID0gY2xhbXAoc3RhdGUubWV0ZXJzLmRpcGxvbWFjeSArIHRvdGFsRGVsdGFzLmRpcGxvbWFjeSwgMCwgMTAwKTtcbiAgc3RhdGUubWV0ZXJzLnByb2ZpdCA9IGNsYW1wKHN0YXRlLm1ldGVycy5wcm9maXQgKyB0b3RhbERlbHRhcy5wcm9maXQsIDAsIDEyMCk7XG5cbiAgLy8gNi4gU3RhcnZpbmcgVGltZSAmIENvbGxhcHNlIENoZWNrc1xuICBpZiAoc3RhdGUubWV0ZXJzLmZvb2QgPT09IDApIHtcbiAgICBzdGF0ZS5zdGFydmluZ01vbnRocyArPSAxO1xuICAgIGNvbnN0IHN0YXJ2TG9zcyA9IHN0YXRlLm1ldGVycy5oZWFsdGggPCAzNSA/IDMgOiAyO1xuICAgIHNldHRsZXJzTG9zdCArPSBzdGFydkxvc3M7XG4gICAgZXZlbnRzLnB1c2goe1xuICAgICAgaWQ6ICdzdGFydmluZ190aW1lJyxcbiAgICAgIHRpdGxlOiAnMTYwOSBTdGFydmluZyBUaW1lIScsXG4gICAgICBkZXRhaWw6IGBHcmFuYXJpZXMgc3RhbmQgZW1wdHkuICR7c3RhcnZMb3NzfSBzZXR0bGVycyBwZXJpc2hlZCBmcm9tIGh1bmdlclx1MjAxNHJlZGlyZWN0IGxhYm9yIHRvIGZvb2Qgb3IgdHJhZGUgaW1tZWRpYXRlbHkhYCxcbiAgICAgIHNldmVyaXR5OiAnY3Jpc2lzJyxcbiAgICAgIGlua0Jsb3RzOiAyLFxuICAgICAgc2Z4OiAnaW5rYmxvdCcsXG4gICAgICB2aXN1YWxFZmZlY3Q6ICdzdGFydmluZycsXG4gICAgfSk7XG4gIH0gZWxzZSBpZiAoc3RhdGUubWV0ZXJzLmhlYWx0aCA8PSAxNSkge1xuICAgIHNldHRsZXJzTG9zdCArPSAyO1xuICAgIGV2ZW50cy5wdXNoKHtcbiAgICAgIGlkOiAnc2lja25lc3MnLFxuICAgICAgdGl0bGU6ICdXaW50ZXIgU2lja25lc3MgJiBFeGhhdXN0aW9uJyxcbiAgICAgIGRldGFpbDogJ0NyaXRpY2FsbHkgbG93IGhlYWx0aCBjbGFpbWVkIDIgY29sb25pc3RzLiBSZXN0b3JlIHdhdGVyLCBzaGVsdGVyLCBhbmQgcmF0aW9ucy4nLFxuICAgICAgc2V2ZXJpdHk6ICdjcmlzaXMnLFxuICAgICAgaW5rQmxvdHM6IDEsXG4gICAgICBzZng6ICdpbmtibG90JyxcbiAgICB9KTtcbiAgfVxuXG4gIHN0YXRlLnNldHRsZXJzID0gTWF0aC5tYXgoMCwgc3RhdGUuc2V0dGxlcnMgLSBzZXR0bGVyc0xvc3QpO1xuXG4gIC8vIFVwZGF0ZSBpbmsgYmxvdHNcbiAgY29uc3QgYWRkZWRCbG90cyA9IGV2ZW50cy5yZWR1Y2UoKGFjYywgZXYpID0+IGFjYyArIGV2Lmlua0Jsb3RzLCAwKTtcbiAgaWYgKGFkZGVkQmxvdHMgPiAwKSB7XG4gICAgc3RhdGUuaW5rQmxvdENvdW50ID0gTWF0aC5taW4oOCwgc3RhdGUuaW5rQmxvdENvdW50ICsgYWRkZWRCbG90cyk7XG4gIH0gZWxzZSBpZiAoc3RhdGUubWV0ZXJzLmZvb2QgPj0gMzUgJiYgc3RhdGUubWV0ZXJzLmhlYWx0aCA+PSA2NSAmJiBzdGF0ZS5pbmtCbG90Q291bnQgPiAwKSB7XG4gICAgLy8gSW5rIGdlbnRseSBkcmllcy9yZWNlZGVzIGJ5IDEgd2hlbiBjb2xvbnkgdGhyaXZlc1xuICAgIHN0YXRlLmlua0Jsb3RDb3VudCA9IE1hdGgubWF4KDAsIHN0YXRlLmlua0Jsb3RDb3VudCAtIDEpO1xuICB9XG5cbiAgLy8gQWR2YW5jZSBjYWxlbmRhciBvciBjb25jbHVkZSBnYW1lXG4gIGNvbnN0IGZpbmlzaGVkWWVhciA9IHN0YXRlLm1vbnRoSW5kZXggPj0gVE9UQUxfTU9OVEhTIC0gMTtcbiAgaWYgKHN0YXRlLnNldHRsZXJzIDw9IDApIHtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgfSBlbHNlIGlmIChmaW5pc2hlZFllYXIpIHtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHN0YXRlLnZpY3RvcnkgPSB0cnVlO1xuICB9IGVsc2Uge1xuICAgIHN0YXRlLm1vbnRoSW5kZXggKz0gMTtcbiAgICBjb25zdCBuZXh0TW9udGggPSBNT05USFNbc3RhdGUubW9udGhJbmRleF07XG4gICAgY29uc3QgZW50ZXJlZFdpbnRlciA9IHN0YXRlLnNlYXNvbiAhPT0gJ3dpbnRlcicgJiYgbmV4dE1vbnRoLnNlYXNvbiA9PT0gJ3dpbnRlcic7XG4gICAgc3RhdGUuc2Vhc29uID0gbmV4dE1vbnRoLnNlYXNvbjtcbiAgICBzdGF0ZS5tb250aExhYmVsID0gbmV4dE1vbnRoLmxhYmVsO1xuXG4gICAgaWYgKGVudGVyZWRXaW50ZXIpIHtcbiAgICAgIC8vIEZhcm1pbmcgaGFsdHMgaW4gd2ludGVyOyBhdXRvbWF0aWNhbGx5IHJlYXNzaWduIGZhcm1lcnMgdG8gc2hlbHRlciAmIGRpcGxvbWFjeVxuICAgICAgY29uc3QgZnJlZWQgPSBzdGF0ZS5sYWJvci5mYXJtaW5nO1xuICAgICAgc3RhdGUubGFib3IuZmFybWluZyA9IDA7XG4gICAgICBzdGF0ZS5sYWJvci5zaGVsdGVyICs9IE1hdGguY2VpbChmcmVlZCAqIDAuNik7XG4gICAgICBzdGF0ZS5sYWJvci5kaXBsb21hY3kgKz0gTWF0aC5mbG9vcihmcmVlZCAqIDAuNCk7XG4gICAgICBldmVudHMucHVzaCh7XG4gICAgICAgIGlkOiAnd2ludGVyX2Fycml2ZXMnLFxuICAgICAgICB0aXRsZTogJ1dpbnRlciBEZXNjZW5kcyBcdTIwMTQgRmllbGRzIEZyb3plbicsXG4gICAgICAgIGRldGFpbDpcbiAgICAgICAgICAnU29pbCBpcyBmcm96ZW4gc29saWQ7IGNvcm4gZmFybWluZyBoYWx0cy4gRW1lcmdlbmN5IFJhdGlvbmluZyBhbmQgRGVlcC1Xb29kcyBTY291dGluZyBhcmUgbm93IHVubG9ja2VkIScsXG4gICAgICAgIHNldmVyaXR5OiAnd2FybicsXG4gICAgICAgIGlua0Jsb3RzOiAwLFxuICAgICAgICBzZng6ICd3aW5kJyxcbiAgICAgICAgdmlzdWFsRWZmZWN0OiAnZnJlZXplJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICByZWJhbGFuY2VMYWJvclRvU2V0dGxlcnMoc3RhdGUpO1xuICB9XG5cbiAgLy8gQnVpbGQgY2hyb25pY2xlIHRleHRcbiAgbGV0IHN1bW1hcnlUZXh0ID0gYCR7Y3VycmVudE1vbnRoLmxhYmVsfSBzZXR0bGVkIGNsZWFubHkuIFN0b3JlcyB1cGRhdGVkIGZvciAke3N0YXRlLm1vbnRoTGFiZWx9LmA7XG4gIGxldCBzZXZlcml0eTogVHVyblJlcG9ydFsnc2V2ZXJpdHknXSA9ICdub3JtYWwnO1xuICBpZiAoZXZlbnRzLmxlbmd0aCA+IDApIHtcbiAgICBjb25zdCBwcmltYXJ5ID1cbiAgICAgIGV2ZW50cy5maW5kKChlKSA9PiBlLnNldmVyaXR5ID09PSAnY3Jpc2lzJykgPz9cbiAgICAgIGV2ZW50cy5maW5kKChlKSA9PiBlLnNldmVyaXR5ID09PSAnd2FybicpID8/XG4gICAgICBldmVudHNbMF07XG4gICAgc3VtbWFyeVRleHQgPSBgJHtwcmltYXJ5LnRpdGxlfSAke3ByaW1hcnkuZGV0YWlsfWA7XG4gICAgc2V2ZXJpdHkgPSBwcmltYXJ5LnNldmVyaXR5O1xuICB9IGVsc2UgaWYgKHRvdGFsRGVsdGFzLmZvb2QgPiA4ICYmIHRvdGFsRGVsdGFzLnNoZWx0ZXIgPj0gMCkge1xuICAgIHN1bW1hcnlUZXh0ID0gYCR7Y3VycmVudE1vbnRoLmxhYmVsfTogU3Ryb25nIGhhcnZlc3QgYW5kIHN0ZWFkeSB0aW1iZXIgd29yayBrZXB0IHRoZSBzZXR0bGVtZW50IHRocml2aW5nLmA7XG4gICAgc2V2ZXJpdHkgPSAnZ29vZCc7XG4gIH1cblxuICBzdGF0ZS5jaHJvbmljbGUgPSBzdW1tYXJ5VGV4dDtcbiAgc3RhdGUuY2hyb25pY2xlU2V2ZXJpdHkgPSBzZXZlcml0eSA9PT0gJ2NyaXNpcycgPyAnd2FybicgOiBzZXZlcml0eTtcbiAgc3RhdGUuc2NvcmUgPSBjb21wdXRlU2NvcmUoc3RhdGUpO1xuXG4gIGNvbnN0IHJlcG9ydDogVHVyblJlcG9ydCA9IHtcbiAgICBtb250aEluZGV4OiBjdXJyZW50TW9udGggPyBzdGF0ZS5tb250aEluZGV4IDogMCxcbiAgICBtb250aExhYmVsOiBjdXJyZW50TW9udGgubGFiZWwsXG4gICAgc2Vhc29uOiBjdXJyZW50TW9udGguc2Vhc29uLFxuICAgIGRlbHRhczogdG90YWxEZWx0YXMsXG4gICAgc2V0dGxlcnNMb3N0LFxuICAgIGV2ZW50cyxcbiAgICBzdW1tYXJ5VGV4dCxcbiAgICBzZXZlcml0eSxcbiAgfTtcbiAgc3RhdGUubGFzdFJlcG9ydCA9IHJlcG9ydDtcbiAgcmV0dXJuIHJlcG9ydDtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IENvbG9ueVN0YXRlLCBMaWZldGltZVJlY29yZCwgVGFza0tleSB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIENIQVJURVJfVEFSR0VULFxuICBnZXRBc3NpZ25lZENvdW50LFxuICBnZXREaXBsb21hY3lUaWVyLFxuICBnZXRJZGxlQ291bnQsXG4gIGdldFN0YXJ2aW5nVGltZVdhcm5pbmcsXG4gIHByb2plY3RNb250aGx5RGVsdGFzLFxuICBTQ09VVF9XT1JLRVJTLFxufSBmcm9tICcuLi9zaW11bGF0aW9uJztcblxuaW50ZXJmYWNlIExlZGdlckNhbGxiYWNrcyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25BZGp1c3RMYWJvcjogKHRhc2s6IFRhc2tLZXksIGRlbHRhOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlUmF0aW9uaW5nOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVNjb3V0aW5nOiAoKSA9PiB2b2lkO1xuICBvbkVuZFR1cm46ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIE1ldGVyU3BlYyB7XG4gIGtleToga2V5b2YgQ29sb255U3RhdGVbJ21ldGVycyddO1xuICBsYWJlbDogc3RyaW5nO1xuICBtYXg6IG51bWJlcjtcbiAgZmlsbENsYXNzOiBzdHJpbmc7XG4gIGRhbmdlckJlbG93OiBudW1iZXI7XG59XG5cbmNvbnN0IE1FVEVSUzogTWV0ZXJTcGVjW10gPSBbXG4gIHsga2V5OiAnZm9vZCcsIGxhYmVsOiAnRm9vZCAoQ29ybiknLCBtYXg6IDEyMCwgZmlsbENsYXNzOiAnZmlsbC1mb29kJywgZGFuZ2VyQmVsb3c6IDIyIH0sXG4gIHsga2V5OiAnd2F0ZXInLCBsYWJlbDogJ0ZyZXNoIFdhdGVyJywgbWF4OiAxMDAsIGZpbGxDbGFzczogJ2ZpbGwtd2F0ZXInLCBkYW5nZXJCZWxvdzogMjUgfSxcbiAgeyBrZXk6ICdzaGVsdGVyJywgbGFiZWw6ICdTaGVsdGVyIC8gRm9ydCcsIG1heDogMTAwLCBmaWxsQ2xhc3M6ICdmaWxsLXNoZWx0ZXInLCBkYW5nZXJCZWxvdzogNDAgfSxcbiAgeyBrZXk6ICdoZWFsdGgnLCBsYWJlbDogJ0hlYWx0aCAvIE1vcmFsZScsIG1heDogMTAwLCBmaWxsQ2xhc3M6ICdmaWxsLWhlYWx0aCcsIGRhbmdlckJlbG93OiAzNSB9LFxuICB7IGtleTogJ2RpcGxvbWFjeScsIGxhYmVsOiAnVHJhZGUgRGlwbG9tYWN5JywgbWF4OiAxMDAsIGZpbGxDbGFzczogJ2ZpbGwtZGlwbG9tYWN5JywgZGFuZ2VyQmVsb3c6IDE4IH0sXG4gIHsga2V5OiAncHJvZml0JywgbGFiZWw6ICdDaGFydGVyIFByb2ZpdCcsIG1heDogMTAwLCBmaWxsQ2xhc3M6ICdmaWxsLXByb2ZpdCcsIGRhbmdlckJlbG93OiAtMSB9LFxuXTtcblxuY29uc3QgVEFTS19TUEVDUzogQXJyYXk8eyBrZXk6IFRhc2tLZXk7IG5hbWU6IHN0cmluZzsgZGVzYzogKHN0YXRlOiBDb2xvbnlTdGF0ZSkgPT4gc3RyaW5nIH0+ID0gW1xuICB7XG4gICAga2V5OiAnZmFybWluZycsXG4gICAgbmFtZTogJ0Nvcm4gJiBTdGFwbGUgRmFybWluZycsXG4gICAgZGVzYzogKHMpID0+XG4gICAgICBzLnNlYXNvbiA9PT0gJ3dpbnRlcidcbiAgICAgICAgPyAnU29pbCBmcm96ZW4gXHUyMDE0IGZhcm1pbmcgaGFsdGVkIHVudGlsIFNwcmluZydcbiAgICAgICAgOiBzLnNlYXNvbiA9PT0gJ3N1bW1lcidcbiAgICAgICAgICA/ICdQZWFrIGhhcnZlc3QgKCs4IEZvb2QgLyBzZXR0bGVyKSdcbiAgICAgICAgICA6IHMuc2Vhc29uID09PSAnc3ByaW5nJ1xuICAgICAgICAgICAgPyAnU3ByaW5nIHBsYW50aW5nICgrNiBGb29kIC8gc2V0dGxlciknXG4gICAgICAgICAgICA6ICdMYXRlIGhhcnZlc3QgKCs1IEZvb2QgLyBzZXR0bGVyKScsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdzaGVsdGVyJyxcbiAgICBuYW1lOiAnV2F0ZXIgJiBQYWxpc2FkZScsXG4gICAgZGVzYzogKCkgPT4gJ0RyYXdzIEZyZXNoIFdhdGVyICgrNCkgJiBmb3J0aWZpZXMgU2hlbHRlciAoKzQpJyxcbiAgfSxcbiAge1xuICAgIGtleTogJ2RpcGxvbWFjeScsXG4gICAgbmFtZTogJ1RyYWRlIERpcGxvbWFjeScsXG4gICAgZGVzYzogKHMpID0+XG4gICAgICBzLm1ldGVycy5kaXBsb21hY3kgPj0gNTVcbiAgICAgICAgPyAnQnVpbGRzIEFsbGlhbmNlICgrNSkgJiBiYXJ0ZXJzIE1haXplICgrMi41IEZvb2QpJ1xuICAgICAgICA6ICdCdWlsZHMgc3RhbmRpbmcgKCs1KTsgNTUrIHVubG9ja3MgTWFpemUgdHJhZGUnLFxuICB9LFxuICB7XG4gICAga2V5OiAnZ29sZCcsXG4gICAgbmFtZTogJ0dvbGQgJiBUaW1iZXIgQ2hhcnRlcicsXG4gICAgZGVzYzogKCkgPT4gJ0NoYXJ0ZXIgUHJvZml0ICgrNiksIHVzZXMgd2F0ZXI7IHlpZWxkcyBubyBmb29kJyxcbiAgfSxcbl07XG5cbi8vIDggb3JnYW5pYyBpbmstYmxvdCBwb3NpdGlvbnMgYW5jaG9yZWQgYXJvdW5kIHRoZSBwYXJjaG1lbnQgZWRnZXMgc28gdGhleSBzdGFpbiB3aXRob3V0IG9ic2N1cmluZyBjb250cm9sc1xuY29uc3QgSU5LX0JMT1RfU0xPVFMgPSBbXG4gIHsgbGVmdDogJy0xOHB4JywgdG9wOiAnLTE0cHgnLCBzaXplOiA4OCwgcm90OiAxMiB9LFxuICB7IHJpZ2h0OiAnLTIycHgnLCB0b3A6ICc0MnB4Jywgc2l6ZTogOTYsIHJvdDogLTI0IH0sXG4gIHsgbGVmdDogJy0yNHB4JywgYm90dG9tOiAnOTJweCcsIHNpemU6IDkyLCByb3Q6IDQ4IH0sXG4gIHsgcmlnaHQ6ICctMThweCcsIGJvdHRvbTogJy0xOHB4Jywgc2l6ZTogMTA4LCByb3Q6IC0xNSB9LFxuICB7IGxlZnQ6ICczOCUnLCB0b3A6ICctMjhweCcsIHNpemU6IDc0LCByb3Q6IDgwIH0sXG4gIHsgcmlnaHQ6ICctMjZweCcsIHRvcDogJzQ4JScsIHNpemU6IDg2LCByb3Q6IDMzIH0sXG4gIHsgbGVmdDogJy0yMnB4JywgdG9wOiAnNDQlJywgc2l6ZTogODQsIHJvdDogLTQyIH0sXG4gIHsgbGVmdDogJzIyJScsIGJvdHRvbTogJy0yNnB4Jywgc2l6ZTogOTQsIHJvdDogMTkgfSxcbl07XG5cbmNvbnN0IElOS19TVkdfUEFUSCA9XG4gICdNNDksOCBDNjAsNiA2OCwxNyA3NiwxOSBDODYsMjIgOTQsMzAgOTAsNDEgQzg3LDQ5IDk1LDU4IDkxLDY4IEM4Nyw3OSA3NCw4MCA2Nyw4NyBDNTgsOTUgNDUsOTMgMzYsODcgQzI2LDgxIDEzLDgyIDEwLDcwIEM3LDU5IDE1LDUxIDExLDQxIEM3LDI5IDE3LDE5IDI4LDE3IEMzNiwxNSA0MSw5IDQ5LDggWic7XG5cbmV4cG9ydCBjbGFzcyBMZWRnZXJVSSB7XG4gIHByaXZhdGUgY2I6IExlZGdlckNhbGxiYWNrcztcbiAgcHJpdmF0ZSB0b3BSaWJib246IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGxlZGdlclBhbmVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0aXRsZU1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBoZWxwTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZE1vZGFsOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIHNlYXNvbkJhZGdlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkYXRlTGFiZWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHR1cm5MYWJlbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2V0dGxlcnNMYWJlbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdW5hc3NpZ25lZExhYmVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaXBsb21hY3lUaWVyRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGxhYm9yU3VtbWFyeUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRlcnNHcmlkOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBsYWJvckxpc3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHdpbnRlckJveDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmF0aW9uaW5nOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TY291dGluZzogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY2hyb25pY2xlQm94OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBpbmtTdGFpbkxhYmVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5FbmRUdXJuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBpbmtCbG90TGF5ZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGlua0Jsb3RFbHM6IFNWR1NWR0VsZW1lbnRbXSA9IFtdO1xuXG4gIHByaXZhdGUgYmVzdFJlY29yZExpbmU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZEV5ZWJyb3c6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZFRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRMZWFkOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRTdGF0czogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kUmVjb3JkTGluZTogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBoaWdobGlnaHRlZFRhc2s6IFRhc2tLZXkgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBoaWdobGlnaHRUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBMZWRnZXJDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2FsbGJhY2tzO1xuXG4gICAgdGhpcy50b3BSaWJib24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLXJpYmJvbicpITtcbiAgICB0aGlzLmxlZGdlclBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1wYW5lbCcpITtcbiAgICB0aGlzLnRpdGxlTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbW9kYWwnKSE7XG4gICAgdGhpcy5oZWxwTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1tb2RhbCcpITtcbiAgICB0aGlzLmVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcblxuICAgIHRoaXMuc2Vhc29uQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLWJhZGdlJykhO1xuICAgIHRoaXMuZGF0ZUxhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhdGUtbGFiZWwnKSE7XG4gICAgdGhpcy50dXJuTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHVybi1sYWJlbCcpITtcbiAgICB0aGlzLnNldHRsZXJzTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2V0dGxlcnMtbGFiZWwnKSE7XG4gICAgdGhpcy51bmFzc2lnbmVkTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndW5hc3NpZ25lZC1sYWJlbCcpITtcbiAgICB0aGlzLmRpcGxvbWFjeVRpZXJFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXBsb21hY3ktdGllcicpITtcbiAgICB0aGlzLmxhYm9yU3VtbWFyeUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xhYm9yLXN1bW1hcnknKSE7XG4gICAgdGhpcy5tZXRlcnNHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGVycy1ncmlkJykhO1xuICAgIHRoaXMubGFib3JMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xhYm9yLWxpc3QnKSE7XG4gICAgdGhpcy53aW50ZXJCb3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2ludGVyLWJveCcpITtcbiAgICB0aGlzLmJ0blJhdGlvbmluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmF0aW9uaW5nJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5TY291dGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2NvdXRpbmcnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmNocm9uaWNsZUJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaHJvbmljbGUtYm94JykhO1xuICAgIHRoaXMuaW5rU3RhaW5MYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbmstc3RhaW4tbGFiZWwnKSE7XG4gICAgdGhpcy5idG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5FbmRUdXJuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtdHVybicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuaW5rQmxvdExheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luay1ibG90LWxheWVyJykhO1xuXG4gICAgdGhpcy5iZXN0UmVjb3JkTGluZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiZXN0LXJlY29yZC1saW5lJykhO1xuICAgIHRoaXMuZW5kRXllYnJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZXllYnJvdycpITtcbiAgICB0aGlzLmVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgICB0aGlzLmVuZExlYWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWxlYWQnKSE7XG4gICAgdGhpcy5lbmRTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdHMnKSE7XG4gICAgdGhpcy5lbmRSZWNvcmRMaW5lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1yZWNvcmQtbGluZScpITtcblxuICAgIHRoaXMuYnVpbGRJbmtCbG90cygpO1xuICAgIHRoaXMuYmluZFN0YXRpY0J1dHRvbnMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRJbmtCbG90cygpOiB2b2lkIHtcbiAgICB0aGlzLmlua0Jsb3RMYXllci5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLmlua0Jsb3RFbHMgPSBbXTtcbiAgICBjb25zdCBucyA9ICdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zyc7XG5cbiAgICBmb3IgKGNvbnN0IHNsb3Qgb2YgSU5LX0JMT1RfU0xPVFMpIHtcbiAgICAgIGNvbnN0IHN2ZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhucywgJ3N2ZycpO1xuICAgICAgc3ZnLnNldEF0dHJpYnV0ZSgndmlld0JveCcsICcwIDAgMTAwIDEwMCcpO1xuICAgICAgc3ZnLnNldEF0dHJpYnV0ZSgnd2lkdGgnLCBTdHJpbmcoc2xvdC5zaXplKSk7XG4gICAgICBzdmcuc2V0QXR0cmlidXRlKCdoZWlnaHQnLCBTdHJpbmcoc2xvdC5zaXplKSk7XG4gICAgICBzdmcuY2xhc3NMaXN0LmFkZCgnaW5rLWJsb3Qtc3ZnJyk7XG4gICAgICBpZiAoc2xvdC5sZWZ0ICE9PSB1bmRlZmluZWQpIHN2Zy5zdHlsZS5sZWZ0ID0gc2xvdC5sZWZ0O1xuICAgICAgaWYgKHNsb3QucmlnaHQgIT09IHVuZGVmaW5lZCkgc3ZnLnN0eWxlLnJpZ2h0ID0gc2xvdC5yaWdodDtcbiAgICAgIGlmIChzbG90LnRvcCAhPT0gdW5kZWZpbmVkKSBzdmcuc3R5bGUudG9wID0gc2xvdC50b3A7XG4gICAgICBpZiAoc2xvdC5ib3R0b20gIT09IHVuZGVmaW5lZCkgc3ZnLnN0eWxlLmJvdHRvbSA9IHNsb3QuYm90dG9tO1xuICAgICAgc3ZnLnN0eWxlLnJvdGF0ZSA9IGAke3Nsb3Qucm90fWRlZ2A7XG5cbiAgICAgIGNvbnN0IHAxID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5zLCAncGF0aCcpO1xuICAgICAgcDEuc2V0QXR0cmlidXRlKCdkJywgSU5LX1NWR19QQVRIKTtcbiAgICAgIHAxLnNldEF0dHJpYnV0ZSgnZmlsbCcsICcjMTkxMjBlJyk7XG4gICAgICBzdmcuYXBwZW5kQ2hpbGQocDEpO1xuXG4gICAgICAvLyBTYXRlbGxpdGUgaW5rIGRyb3BsZXRzXG4gICAgICBjb25zdCBkcm9wcyA9IFtcbiAgICAgICAgeyBjeDogMTQsIGN5OiAxNCwgcjogNSB9LFxuICAgICAgICB7IGN4OiA4OCwgY3k6IDE4LCByOiA0IH0sXG4gICAgICAgIHsgY3g6IDg0LCBjeTogODYsIHI6IDUuNSB9LFxuICAgICAgXTtcbiAgICAgIGZvciAoY29uc3QgZCBvZiBkcm9wcykge1xuICAgICAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5zLCAnY2lyY2xlJyk7XG4gICAgICAgIGMuc2V0QXR0cmlidXRlKCdjeCcsIFN0cmluZyhkLmN4KSk7XG4gICAgICAgIGMuc2V0QXR0cmlidXRlKCdjeScsIFN0cmluZyhkLmN5KSk7XG4gICAgICAgIGMuc2V0QXR0cmlidXRlKCdyJywgU3RyaW5nKGQucikpO1xuICAgICAgICBjLnNldEF0dHJpYnV0ZSgnZmlsbCcsICcjMTkxMjBlJyk7XG4gICAgICAgIHN2Zy5hcHBlbmRDaGlsZChjKTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5pbmtCbG90TGF5ZXIuYXBwZW5kQ2hpbGQoc3ZnKTtcbiAgICAgIHRoaXMuaW5rQmxvdEVscy5wdXNoKHN2Zyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU3RhdGljQnV0dG9ucygpOiB2b2lkIHtcbiAgICBjb25zdCBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICBjb25zdCBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgY29uc3QgYnRuSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIGNvbnN0IGJ0bkNsb3NlSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uU3RhcnQoKSk7XG4gICAgYnRuUmVzdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25SZXN0YXJ0KCkpO1xuICAgIHRoaXMuYnRuRW5kVHVybi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25FbmRUdXJuKCkpO1xuICAgIHRoaXMuYnRuUmF0aW9uaW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblRvZ2dsZVJhdGlvbmluZygpKTtcbiAgICB0aGlzLmJ0blNjb3V0aW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblRvZ2dsZVNjb3V0aW5nKCkpO1xuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCkpO1xuXG4gICAgYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuICAgIGJ0bkNsb3NlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuICB9XG5cbiAgc2V0TXV0ZWRMYWJlbChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gIH1cblxuICBzZXRMaWZldGltZVJlY29yZChyZWNvcmQ6IExpZmV0aW1lUmVjb3JkKTogdm9pZCB7XG4gICAgaWYgKHJlY29yZC5ydW5zUGxheWVkID4gMCkge1xuICAgICAgdGhpcy5iZXN0UmVjb3JkTGluZS50ZXh0Q29udGVudCA9IGBCZXN0IExlZGdlciBTY29yZTogJHtyZWNvcmQuYmVzdFNjb3JlfSAgXHUyMDIyICBXaW50ZXJzIFN1cnZpdmVkOiAke3JlY29yZC52aWN0b3JpZXN9IC8gJHtyZWNvcmQucnVuc1BsYXllZH1gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJlc3RSZWNvcmRMaW5lLnRleHRDb250ZW50ID0gJyc7XG4gICAgfVxuICB9XG5cbiAgaGlnaGxpZ2h0VGFzayh0YXNrOiBUYXNrS2V5KTogdm9pZCB7XG4gICAgdGhpcy5oaWdobGlnaHRlZFRhc2sgPSB0YXNrO1xuICAgIGlmICh0aGlzLmhpZ2hsaWdodFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuaGlnaGxpZ2h0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLmhpZ2hsaWdodFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5oaWdobGlnaHRlZFRhc2sgPSBudWxsO1xuICAgICAgY29uc3Qgcm93cyA9IHRoaXMubGFib3JMaXN0LnF1ZXJ5U2VsZWN0b3JBbGwoJy5sYWJvci1yb3cnKTtcbiAgICAgIHJvd3MuZm9yRWFjaCgocikgPT4gci5jbGFzc0xpc3QucmVtb3ZlKCdoaWdobGlnaHRlZCcpKTtcbiAgICB9LCA5MDApO1xuICB9XG5cbiAgcmVuZGVyKHN0YXRlOiBDb2xvbnlTdGF0ZSwgcmVjb3JkOiBMaWZldGltZVJlY29yZCk6IHZvaWQge1xuICAgIHRoaXMuc2V0TGlmZXRpbWVSZWNvcmQocmVjb3JkKTtcblxuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubGVkZ2VyUGFuZWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRvcFJpYmJvbi5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnRvcFJpYmJvbi5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgIHRoaXMubGVkZ2VyUGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICAvLyBUb3AgUmliYm9uXG4gICAgdGhpcy5zZWFzb25CYWRnZS50ZXh0Q29udGVudCA9IHN0YXRlLnNlYXNvbi50b1VwcGVyQ2FzZSgpO1xuICAgIHRoaXMuc2Vhc29uQmFkZ2UuY2xhc3NOYW1lID0gYHNlYXNvbi1iYWRnZSAke3N0YXRlLnNlYXNvbn1gO1xuICAgIHRoaXMuZGF0ZUxhYmVsLnRleHRDb250ZW50ID0gc3RhdGUubW9udGhMYWJlbDtcbiAgICB0aGlzLnR1cm5MYWJlbC50ZXh0Q29udGVudCA9IGBNb250aCAke3N0YXRlLm1vbnRoSW5kZXggKyAxfSAvICR7c3RhdGUudG90YWxNb250aHN9YDtcbiAgICB0aGlzLnNldHRsZXJzTGFiZWwudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5zZXR0bGVyc30gU2V0dGxlciR7c3RhdGUuc2V0dGxlcnMgPT09IDEgPyAnJyA6ICdzJ31gO1xuXG4gICAgY29uc3QgaWRsZSA9IGdldElkbGVDb3VudChzdGF0ZSk7XG4gICAgY29uc3QgYXNzaWduZWQgPSBnZXRBc3NpZ25lZENvdW50KHN0YXRlKTtcbiAgICB0aGlzLnVuYXNzaWduZWRMYWJlbC50ZXh0Q29udGVudCA9IGBJZGxlOiAke2lkbGV9YDtcbiAgICB0aGlzLmxhYm9yU3VtbWFyeUVsLnRleHRDb250ZW50ID0gYCR7YXNzaWduZWR9IC8gJHtzdGF0ZS5zZXR0bGVyc30gQXNzaWduZWRgO1xuICAgIHRoaXMuZGlwbG9tYWN5VGllckVsLnRleHRDb250ZW50ID0gZ2V0RGlwbG9tYWN5VGllcihzdGF0ZS5tZXRlcnMuZGlwbG9tYWN5KTtcblxuICAgIC8vIEluayBCbG90cyBvbiBwYXJjaG1lbnQgZWRnZXNcbiAgICB0aGlzLmlua0Jsb3RFbHMuZm9yRWFjaCgoZWwsIGlkeCkgPT4ge1xuICAgICAgZWwuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgaWR4IDwgc3RhdGUuaW5rQmxvdENvdW50KTtcbiAgICB9KTtcbiAgICB0aGlzLmlua1N0YWluTGFiZWwudGV4dENvbnRlbnQgPVxuICAgICAgc3RhdGUuaW5rQmxvdENvdW50ID09PSAwXG4gICAgICAgID8gJ1BhcmNobWVudCBDbGVhbidcbiAgICAgICAgOiBzdGF0ZS5pbmtCbG90Q291bnQgPD0gMlxuICAgICAgICAgID8gJ0luayBTbXVkZ2VkJ1xuICAgICAgICAgIDogc3RhdGUuaW5rQmxvdENvdW50IDw9IDVcbiAgICAgICAgICAgID8gJ0Jsb3R0ZWQgaW4gQ3Jpc2lzJ1xuICAgICAgICAgICAgOiAnSGVhdmlseSBTdGFpbmVkISc7XG5cbiAgICAvLyBTdXBwbHkgTWV0ZXJzIHdpdGggbGl2ZSBwcm9qZWN0ZWQgZGVsdGFzXG4gICAgY29uc3QgZGVsdGFzID0gcHJvamVjdE1vbnRobHlEZWx0YXMoc3RhdGUpO1xuICAgIHRoaXMubWV0ZXJzR3JpZC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IHNwZWMgb2YgTUVURVJTKSB7XG4gICAgICBjb25zdCB2YWwgPSBzdGF0ZS5tZXRlcnNbc3BlYy5rZXldO1xuICAgICAgY29uc3QgZGVsdGEgPSBkZWx0YXNbc3BlYy5rZXldO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCAodmFsIC8gc3BlYy5tYXgpICogMTAwKSk7XG4gICAgICBjb25zdCBjcml0aWNhbCA9IHNwZWMuZGFuZ2VyQmVsb3cgPj0gMCAmJiB2YWwgPD0gc3BlYy5kYW5nZXJCZWxvdztcblxuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgbWV0ZXItY2FyZCR7Y3JpdGljYWwgPyAnIGNyaXRpY2FsJyA6ICcnfWA7XG5cbiAgICAgIGNvbnN0IGRlbHRhU2lnbiA9IGRlbHRhID4gMCA/IGArJHtkZWx0YX1gIDogZGVsdGEgPCAwID8gYCR7ZGVsdGF9YCA6ICcwJztcbiAgICAgIGNvbnN0IGRlbHRhQ2xhc3MgPSBkZWx0YSA+IDAgPyAncG9zJyA6IGRlbHRhIDwgMCA/ICduZWcnIDogJ2ZsYXQnO1xuXG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWV0ZXItbGFiZWxcIj4ke3NwZWMubGFiZWx9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWV0ZXItbnVtc1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRlci12YWxcIj4ke3ZhbH08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLWRlbHRhICR7ZGVsdGFDbGFzc31cIj4oJHtkZWx0YVNpZ259KTwvc3Bhbj5cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItZmlsbCAke3NwZWMuZmlsbENsYXNzfVwiIHN0eWxlPVwid2lkdGg6ICR7cGN0fSVcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5tZXRlcnNHcmlkLmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cblxuICAgIC8vIExhYm9yIEFsbG9jYXRpb24gUm93c1xuICAgIHRoaXMubGFib3JMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgdGFzayBvZiBUQVNLX1NQRUNTKSB7XG4gICAgICBjb25zdCBmcm96ZW4gPSB0YXNrLmtleSA9PT0gJ2Zhcm1pbmcnICYmIHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcic7XG4gICAgICBjb25zdCBjb3VudCA9IHN0YXRlLmxhYm9yW3Rhc2sua2V5XTtcblxuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gYGxhYm9yLXJvdyR7ZnJvemVuID8gJyBmcm96ZW4nIDogJyd9JHt0aGlzLmhpZ2hsaWdodGVkVGFzayA9PT0gdGFzay5rZXkgPyAnIGhpZ2hsaWdodGVkJyA6ICcnfWA7XG5cbiAgICAgIGNvbnN0IGluZm8gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGluZm8uY2xhc3NOYW1lID0gJ2xhYm9yLWluZm8nO1xuICAgICAgaW5mby5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJsYWJvci1uYW1lXCI+JHt0YXNrLm5hbWV9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJsYWJvci1kZXNjXCI+JHt0YXNrLmRlc2Moc3RhdGUpfTwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgY29udHJvbHMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNvbnRyb2xzLmNsYXNzTmFtZSA9ICdsYWJvci1jb250cm9scyc7XG5cbiAgICAgIGNvbnN0IGJ0bk1pbnVzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG5NaW51cy50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG5NaW51cy5jbGFzc05hbWUgPSAnc3RlcC1idG4nO1xuICAgICAgYnRuTWludXMudGV4dENvbnRlbnQgPSAnXHUyMjEyJztcbiAgICAgIGJ0bk1pbnVzLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIGBSZW1vdmUgc2V0dGxlciBmcm9tICR7dGFzay5uYW1lfWApO1xuICAgICAgYnRuTWludXMuZGlzYWJsZWQgPSBmcm96ZW4gfHwgY291bnQgPD0gMCB8fCBzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJztcbiAgICAgIGJ0bk1pbnVzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vbkFkanVzdExhYm9yKHRhc2sua2V5LCAtMSkpO1xuXG4gICAgICBjb25zdCBjb3VudEVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgY291bnRFbC5jbGFzc05hbWUgPSAnd29ya2VyLWNvdW50JztcbiAgICAgIGNvdW50RWwudGV4dENvbnRlbnQgPSBTdHJpbmcoY291bnQpO1xuXG4gICAgICBjb25zdCBidG5QbHVzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG5QbHVzLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0blBsdXMuY2xhc3NOYW1lID0gJ3N0ZXAtYnRuJztcbiAgICAgIGJ0blBsdXMudGV4dENvbnRlbnQgPSAnKyc7XG4gICAgICBidG5QbHVzLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsIGBBc3NpZ24gc2V0dGxlciB0byAke3Rhc2submFtZX1gKTtcbiAgICAgIGJ0blBsdXMuZGlzYWJsZWQgPSBmcm96ZW4gfHwgaWRsZSA8PSAwIHx8IHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnO1xuICAgICAgYnRuUGx1cy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25BZGp1c3RMYWJvcih0YXNrLmtleSwgMSkpO1xuXG4gICAgICBjb250cm9scy5hcHBlbmQoYnRuTWludXMsIGNvdW50RWwsIGJ0blBsdXMpO1xuICAgICAgcm93LmFwcGVuZChpbmZvLCBjb250cm9scyk7XG4gICAgICB0aGlzLmxhYm9yTGlzdC5hcHBlbmRDaGlsZChyb3cpO1xuICAgIH1cblxuICAgIC8vIFdpbnRlciBEZWNyZWVzIHBhbmVsXG4gICAgaWYgKHN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpIHtcbiAgICAgIHRoaXMud2ludGVyQm94LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5idG5SYXRpb25pbmcudGV4dENvbnRlbnQgPSBzdGF0ZS5lbWVyZ2VuY3lSYXRpb25pbmcgPyAnQWN0aXZlJyA6ICdPZmYnO1xuICAgICAgdGhpcy5idG5SYXRpb25pbmcuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3RhdGUuZW1lcmdlbmN5UmF0aW9uaW5nKTtcbiAgICAgIHRoaXMuYnRuUmF0aW9uaW5nLmRpc2FibGVkID0gc3RhdGUuc2NyZWVuICE9PSAncGxheWluZyc7XG5cbiAgICAgIHRoaXMuYnRuU2NvdXRpbmcudGV4dENvbnRlbnQgPSBzdGF0ZS5zY291dGluZ0FjdGl2ZSA/ICdEaXNwYXRjaGVkJyA6ICdTZW5kICgyKSc7XG4gICAgICB0aGlzLmJ0blNjb3V0aW5nLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHN0YXRlLnNjb3V0aW5nQWN0aXZlKTtcbiAgICAgIHRoaXMuYnRuU2NvdXRpbmcuZGlzYWJsZWQgPVxuICAgICAgICBzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAoIXN0YXRlLnNjb3V0aW5nQWN0aXZlICYmIHN0YXRlLnNldHRsZXJzIDwgU0NPVVRfV09SS0VSUyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMud2ludGVyQm94LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIENocm9uaWNsZSAmIFByb2FjdGl2ZSBXYXJuaW5nXG4gICAgY29uc3Qgd2FybmluZyA9IGdldFN0YXJ2aW5nVGltZVdhcm5pbmcoc3RhdGUpO1xuICAgIGlmICh3YXJuaW5nKSB7XG4gICAgICB0aGlzLmNocm9uaWNsZUJveC50ZXh0Q29udGVudCA9IGAke3dhcm5pbmd9IFx1MjAxNCAke3N0YXRlLmNocm9uaWNsZX1gO1xuICAgICAgdGhpcy5jaHJvbmljbGVCb3guY2xhc3NOYW1lID0gJ2Nocm9uaWNsZS1ib3ggd2Fybic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY2hyb25pY2xlQm94LnRleHRDb250ZW50ID0gc3RhdGUuY2hyb25pY2xlO1xuICAgICAgdGhpcy5jaHJvbmljbGVCb3guY2xhc3NOYW1lID0gYGNocm9uaWNsZS1ib3gke1xuICAgICAgICBzdGF0ZS5jaHJvbmljbGVTZXZlcml0eSA9PT0gJ3dhcm4nXG4gICAgICAgICAgPyAnIHdhcm4nXG4gICAgICAgICAgOiBzdGF0ZS5jaHJvbmljbGVTZXZlcml0eSA9PT0gJ2dvb2QnXG4gICAgICAgICAgICA/ICcgZ29vZCdcbiAgICAgICAgICAgIDogJydcbiAgICAgIH1gO1xuICAgIH1cblxuICAgIC8vIENUQSBjb3B5XG4gICAgdGhpcy5idG5FbmRUdXJuLnRleHRDb250ZW50ID1cbiAgICAgIHN0YXRlLm1vbnRoSW5kZXggPT09IHN0YXRlLnRvdGFsTW9udGhzIC0gMVxuICAgICAgICA/ICdTaWduIEZpbmFsIFdpbnRlciBMZWRnZXInXG4gICAgICAgIDogYFNpZ24gTGVkZ2VyICYgRW5kICR7c3RhdGUubW9udGhMYWJlbC5zcGxpdCgnICcpWzBdfWA7XG5cbiAgICAvLyBFbmQgTW9kYWxcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnJlbmRlckVuZE1vZGFsKHN0YXRlLCByZWNvcmQpO1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZE1vZGFsKHN0YXRlOiBDb2xvbnlTdGF0ZSwgcmVjb3JkOiBMaWZldGltZVJlY29yZCk6IHZvaWQge1xuICAgIGNvbnN0IGNoYXJ0ZXJNZXQgPSBzdGF0ZS5tZXRlcnMucHJvZml0ID49IENIQVJURVJfVEFSR0VUO1xuICAgIGNvbnN0IGFsbGlhbmNlTWV0ID0gc3RhdGUubWV0ZXJzLmRpcGxvbWFjeSA+PSA1NTtcblxuICAgIGlmIChzdGF0ZS52aWN0b3J5KSB7XG4gICAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSAnU3ByaW5nIFRoYXcgXHUyMDIyIE1hcmNoIDE2MTAnO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgIGNoYXJ0ZXJNZXQgJiYgYWxsaWFuY2VNZXQgPyAnQ29sb255IFRocml2ZWQgVGhyb3VnaCBXaW50ZXIhJyA6ICdXaW50ZXIgRW5kdXJlZCEnO1xuICAgICAgdGhpcy5lbmRMZWFkLnRleHRDb250ZW50ID1cbiAgICAgICAgY2hhcnRlck1ldCAmJiBhbGxpYW5jZU1ldFxuICAgICAgICAgID8gYFdpdGggJHtzdGF0ZS5zZXR0bGVyc30gc2V0dGxlcnMgYWxpdmUsIGEgZmxvdXJpc2hpbmcgdHJhZGUgYWxsaWFuY2UsIGFuZCAke3N0YXRlLm1ldGVycy5wcm9maXR9IENoYXJ0ZXIgUHJvZml0LCB5b3VyIHNldHRsZW1lbnQgc3RhbmRzIHNlY3VyZSBmb3IgdGhlIGNvbWluZyB5ZWFyLmBcbiAgICAgICAgICA6IGBZb3UgYnJvdWdodCAke3N0YXRlLnNldHRsZXJzfSBzZXR0bGVycyBhbGl2ZSB0aHJvdWdoIHRoZSBiaXR0ZXIgQXRsYW50aWMgd2ludGVyLiAke1xuICAgICAgICAgICAgICAhY2hhcnRlck1ldCA/ICdJbnZlc3RvcnMgaG9wZWQgZm9yIDYwKyBDaGFydGVyIFByb2ZpdCwgJyA6ICcnXG4gICAgICAgICAgICB9JHshYWxsaWFuY2VNZXQgPyAnc3Ryb25nZXIgSW5kaWdlbm91cyB0cmFkZSB0aWVzIHdvdWxkIGVhc2UgZnV0dXJlIHdpbnRlcnMsICcgOiAnJ315ZXQgdGhlIHNldHRsZW1lbnQgZW5kdXJlcyFgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSAnU2V0dGxlbWVudCBMb3N0IFx1MjAyMiBMZWRnZXIgU3RhaW5lZCc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ1RoZSBDb2xvbnkgUGVyaXNoZWQnO1xuICAgICAgdGhpcy5lbmRMZWFkLnRleHRDb250ZW50ID1cbiAgICAgICAgc3RhdGUuc3RhcnZpbmdNb250aHMgPiAwXG4gICAgICAgICAgPyAnRW1wdHkgZ3JhbmFyaWVzIHJlcHJvZHVjZWQgdGhlIDE2MDkgU3RhcnZpbmcgVGltZS4gUGxhbnQgc3RhcGxlIGNvcm4gaW4gU3ByaW5nICYgU3VtbWVyIGFuZCBidWlsZCBwZWFjZWZ1bCB0cmFkZSBhbGxpYW5jZXMgYmVmb3JlIHdpbnRlciBmcmVlemVzIHRoZSBlYXJ0aC4nXG4gICAgICAgICAgOiAnSGFyc2ggZnJvc3QsIHNpY2tuZXNzLCBhbmQgZXhoYXVzdGVkIHN0b3JlcyBjbGFpbWVkIHRoZSBzZXR0bGVtZW50LiBLZWVwIHdhdGVyLCBwYWxpc2FkZSBzaGVsdGVyLCBhbmQgd2ludGVyIGRpcGxvbWFjeSBzdHJvbmcuJztcbiAgICB9XG5cbiAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxkaXYgY2xhc3M9XCJrXCI+U2V0dGxlcnM8L2Rpdj48ZGl2IGNsYXNzPVwidlwiPiR7c3RhdGUuc2V0dGxlcnN9IC8gJHtzdGF0ZS5pbml0aWFsU2V0dGxlcnN9PC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48ZGl2IGNsYXNzPVwia1wiPkNoYXJ0ZXIgUHJvZml0PC9kaXY+PGRpdiBjbGFzcz1cInZcIj4ke3N0YXRlLm1ldGVycy5wcm9maXR9PC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48ZGl2IGNsYXNzPVwia1wiPkxlZGdlciBTY29yZTwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHtzdGF0ZS5zY29yZX08L2Rpdj48L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMuZW5kUmVjb3JkTGluZS50ZXh0Q29udGVudCA9IGBCZXN0IExlZGdlciBTY29yZTogJHtyZWNvcmQuYmVzdFNjb3JlfSAgXHUyMDIyICBXaW50ZXJzIFN1cnZpdmVkOiAke3JlY29yZC52aWN0b3JpZXN9IC8gJHtyZWNvcmQucnVuc1BsYXllZH1gO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixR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QUMxRCxlQUFXO0FBQUEsTUFDVDtBQUFBLE1BQ0EsQ0FBQyxPQUFPO0FBQ04sV0FBRyxlQUFlO0FBQUEsTUFDcEI7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUdBLFdBQU8saUJBQWlCLFdBQVcsQ0FBQyxPQUFPO0FBQ3pDLFVBQUksR0FBRyxTQUFTLFFBQVE7QUFDdEIseUJBQWlCO0FBQUEsTUFDbkIsV0FBVyxHQUFHLFNBQVMsV0FBVyxHQUFHLFNBQVMsU0FBUztBQUNyRCxZQUFJLE1BQU0sV0FBVyxTQUFTO0FBQzVCLGFBQUcsZUFBZTtBQUNsQiwwQkFBZ0I7QUFBQSxRQUNsQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLE9BQU87QUFBQSxRQUNMLFFBQVEsTUFBTTtBQUFBLFFBQ2QsT0FBTyxNQUFNO0FBQUEsUUFDYixPQUFPLE1BQU07QUFBQSxRQUNiLE9BQU8sTUFBTSxhQUFhO0FBQUEsUUFDMUIsUUFBUSxNQUFNO0FBQUEsUUFDZCxVQUFVLE1BQU07QUFBQSxRQUNoQixRQUFRLEVBQUUsR0FBRyxNQUFNLE9BQU87QUFBQSxRQUMxQixjQUFjLE1BQU07QUFBQSxRQUNwQixTQUFTLE1BQU07QUFBQSxRQUNmLFFBQVEsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsTUFDM0I7QUFBQSxNQUNBLElBQUksU0FBdUI7QUFDekIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsdUJBQWEsZUFBZSxFQUFFO0FBQUEsUUFDaEM7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFjO0FBQ1osaUJBQVM7QUFDVCxvQkFBWSxNQUFNLE1BQU0sYUFBYTtBQUFBLE1BQ3ZDO0FBQUEsTUFDQSxTQUFlO0FBQ2IsWUFBSSxDQUFDLE9BQVE7QUFDYixpQkFBUztBQUNULG9CQUFZLE1BQU0sT0FBTyxhQUFhO0FBQUEsTUFDeEM7QUFBQSxNQUNBLFlBQWtCO0FBQ2hCLHdCQUFnQjtBQUFBLE1BQ2xCO0FBQUEsTUFDQSxjQUFvQjtBQUNsQixzQkFBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxjQUFjLE1BQWUsT0FBcUI7QUFDaEQsWUFBSSxjQUFjLE9BQU8sTUFBTSxLQUFLLEdBQUc7QUFDckMsa0JBQVE7QUFBQSxRQUNWO0FBQUEsTUFDRjtBQUFBLE1BQ0Esa0JBQXdCO0FBQ3RCLDhCQUFzQjtBQUFBLE1BQ3hCO0FBQUEsTUFDQSxpQkFBdUI7QUFDckIsNkJBQXFCO0FBQUEsTUFDdkI7QUFBQSxJQUNGO0FBRUEsU0FBSyxjQUFjO0FBQ25CLFlBQVE7QUFBQSxFQUNWO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJzdGF0ZSIsICJzdGF0ZSIsICJyZWNvcmQiLCAic3RhdGUiLCAiUGhhc2VyIl0KfQo=
