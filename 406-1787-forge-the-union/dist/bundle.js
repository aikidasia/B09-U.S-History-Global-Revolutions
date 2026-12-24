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

  // ../tmp/pf-build-phaser-shim-E1zNli/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-E1zNli/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/soundController.ts
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "forge_union_1787_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm_hall: "assets/audio/bgm_hall.mp3",
        gavel: "assets/audio/sfx_gavel.wav",
        quill: "assets/audio/sfx_quill.wav",
        recess_bell: "assets/audio/sfx_recess_bell.wav",
        murmur: "assets/audio/sfx_murmur.wav",
        fanfare: "assets/audio/sfx_fanfare.wav",
        warning: "assets/audio/sfx_warning.wav",
        click: "assets/audio/sfx_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm_hall", { loop: true, volume: 0.32, fadeMs: 900 });
      }
    }
    play(key, volume = 0.72) {
      this.audio.unlock();
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/HallScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/conventionData.ts
  var HALL_WIDTH = 2048;
  var HALL_HEIGHT = 1024;
  var LANDMARKS = {
    podium: {
      id: "podium",
      label: "Speaker's Podium",
      x: 1024,
      y: 355,
      interactRadius: 150
    },
    draftTable: {
      id: "draft_table",
      label: "Draft Committee Table",
      x: 1024,
      y: 780,
      interactRadius: 165
    },
    entrance: {
      x: 1024,
      y: 955
    }
  };
  var POWER_META = {
    taxation: {
      label: "Taxation & Revenue",
      shortDesc: "Authority to levy tariffs, excise duties, and fund the national treasury.",
      federalWeight: 20
    },
    commerce: {
      label: "Interstate & Foreign Commerce",
      shortDesc: "Uniform trade rules, ports, and treaties across state borders.",
      federalWeight: 20
    },
    defense: {
      label: "National Defense & Militia",
      shortDesc: "Standing defense, navy, and calling forth state militias in crisis.",
      federalWeight: 20
    },
    courts: {
      label: "Federal Judiciary & Courts",
      shortDesc: "Supreme tribunal to resolve interstate disputes and uphold treaties.",
      federalWeight: 16
    },
    currency: {
      label: "Currency & Public Credit",
      shortDesc: "Coining money, paying war debts, and curbing paper inflation.",
      federalWeight: 14
    },
    elections: {
      label: "Local Elections & Police",
      shortDesc: "Everyday civic governance, county courts, and local voting rules.",
      federalWeight: 10
    }
  };
  function createInitialDraft() {
    return {
      chamberMode: "virginia",
      housePopWeight: 85,
      senateEqualWeight: 30,
      powers: {
        taxation: "state",
        commerce: "state",
        defense: "shared",
        courts: "state",
        currency: "state",
        elections: "state"
      },
      checks: {
        presidentialVeto: true,
        judicialReview: false,
        senateConfirmation: false,
        houseRevenueOrigin: true
      }
    };
  }
  function createInitialDelegations() {
    const raw = [
      // LEFT WING — POPULOUS STATES (6)
      {
        id: "va",
        abbr: "VA",
        name: "Virginia",
        bloc: "populous",
        deskX: 480,
        deskY: 465,
        preferences: {
          repLean: 0.9,
          preferredPowers: {
            taxation: "federal",
            commerce: "federal",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1.2,
          profileNote: "Author of the Virginia Plan. Wants population-based House and strong national structure with balanced checks."
        }
      },
      {
        id: "pa",
        abbr: "PA",
        name: "Pennsylvania",
        bloc: "populous",
        deskX: 735,
        deskY: 475,
        preferences: {
          repLean: 0.85,
          preferredPowers: {
            taxation: "federal",
            commerce: "federal",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "shared"
          },
          checksWeight: 1.1,
          profileNote: "Host state of the Convention. Pushes for proportional representation, sound national credit, and federal courts."
        }
      },
      {
        id: "ma",
        abbr: "MA",
        name: "Massachusetts",
        bloc: "populous",
        deskX: 430,
        deskY: 645,
        preferences: {
          repLean: 0.75,
          preferredPowers: {
            taxation: "federal",
            commerce: "federal",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1.3,
          profileNote: "Maritime powerhouse. Demands uniform federal commerce, strong checks & balances, and House revenue origination."
        }
      },
      {
        id: "ny",
        abbr: "NY",
        name: "New York",
        bloc: "populous",
        deskX: 725,
        deskY: 655,
        preferences: {
          repLean: 0.45,
          preferredPowers: {
            taxation: "shared",
            commerce: "federal",
            defense: "federal",
            courts: "shared",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1.1,
          profileNote: "Divided commercial delegation. Values strong commerce and credit, but wary of losing state tax autonomy."
        }
      },
      {
        id: "nc",
        abbr: "NC",
        name: "North Carolina",
        bloc: "populous",
        deskX: 410,
        deskY: 830,
        preferences: {
          repLean: 0.65,
          preferredPowers: {
            taxation: "shared",
            commerce: "shared",
            defense: "federal",
            courts: "shared",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 0.9,
          profileNote: "Growing populous state. Favors population weight in Congress while reserving local elections and shared taxes."
        }
      },
      {
        id: "sc",
        abbr: "SC",
        name: "South Carolina",
        bloc: "populous",
        deskX: 715,
        deskY: 840,
        preferences: {
          repLean: 0.55,
          preferredPowers: {
            taxation: "shared",
            commerce: "shared",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1,
          profileNote: "Export-driven coastal state. Seeks federal defense and courts while guarding local state prerogatives."
        }
      },
      // RIGHT WING — SMALL / EQUAL-STATE BLOC (6)
      {
        id: "nj",
        abbr: "NJ",
        name: "New Jersey",
        bloc: "small",
        deskX: 1315,
        deskY: 475,
        preferences: {
          repLean: -0.95,
          preferredPowers: {
            taxation: "shared",
            commerce: "federal",
            defense: "federal",
            courts: "shared",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1,
          profileNote: "Champion of the New Jersey Plan. Will walk out unless small states receive equal standing in the Senate."
        }
      },
      {
        id: "de",
        abbr: "DE",
        name: "Delaware",
        bloc: "small",
        deskX: 1570,
        deskY: 465,
        preferences: {
          repLean: -0.9,
          preferredPowers: {
            taxation: "federal",
            commerce: "federal",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1,
          profileNote: "Under strict instructions to secure equal Senate votes. Once protected, eager to ratify a strong federal union."
        }
      },
      {
        id: "ct",
        abbr: "CT",
        name: "Connecticut",
        bloc: "small",
        deskX: 1325,
        deskY: 655,
        preferences: {
          repLean: -0.45,
          preferredPowers: {
            taxation: "shared",
            commerce: "federal",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1.3,
          profileNote: "Architect of the Great Compromise. Strongly rewards a bicameral Congress blending House population and equal Senate."
        }
      },
      {
        id: "md",
        abbr: "MD",
        name: "Maryland",
        bloc: "small",
        deskX: 1620,
        deskY: 645,
        preferences: {
          repLean: -0.6,
          preferredPowers: {
            taxation: "shared",
            commerce: "federal",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1.15,
          profileNote: "Chesapeake moderate. Despises backroom lobbying; rewards balanced bicameral federalism and independent courts."
        }
      },
      {
        id: "nh",
        abbr: "NH",
        name: "New Hampshire",
        bloc: "small",
        deskX: 1335,
        deskY: 840,
        preferences: {
          repLean: -0.7,
          preferredPowers: {
            taxation: "shared",
            commerce: "federal",
            defense: "federal",
            courts: "shared",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 1,
          profileNote: "Frugal northern delegation. Insists on equal Senate protection and shared taxation before backing ratification."
        }
      },
      {
        id: "ga",
        abbr: "GA",
        name: "Georgia",
        bloc: "small",
        deskX: 1640,
        deskY: 830,
        preferences: {
          repLean: -0.5,
          preferredPowers: {
            taxation: "shared",
            commerce: "shared",
            defense: "federal",
            courts: "federal",
            currency: "federal",
            elections: "state"
          },
          checksWeight: 0.9,
          profileNote: "Exposed frontier state. Needs federal defense urgently and backs a fair bicameral compromise."
        }
      }
    ];
    return raw.map((d) => ({
      ...d,
      approval: d.bloc === "populous" ? 54 : 36,
      tension: d.bloc === "small" ? 34 : 20,
      walkedOut: false,
      caucusCooldown: 0,
      approvalBonus: 0
    }));
  }

  // src/scenes/HallScene.ts
  var HallScene = class extends import_phaser.default.Scene {
    cb;
    mediator;
    mediatorShadow;
    lobbyistSprite;
    lobbyistShadow;
    lobbyistLabel;
    desks = /* @__PURE__ */ new Map();
    ambientCandles = [];
    interactPrompt;
    interactPromptText;
    targetPoint = null;
    moveMarker;
    cursors;
    wasd;
    animMeta = {};
    currentMediatorAnim = "mediator_idle";
    currentLobbyistAnim = "lobbyist_idle";
    elapsed = 0;
    uiSyncAccum = 0;
    boundResizeHandler;
    constructor() {
      super({ key: "HallScene" });
    }
    configure(callbacks) {
      this.cb = callbacks;
    }
    preload() {
      this.load.image("hall_floor", "assets/backgrounds/hall_floor.png");
      this.load.image("desk_mahogany", "assets/sprites/desk_mahogany.png");
      this.load.image("podium_speaker", "assets/sprites/podium_speaker.png");
      this.load.image("draft_table", "assets/sprites/draft_table.png");
      this.load.pack("mediator_idle_pack", "assets/mediator_idle/pack.json");
      this.load.pack("mediator_walk_pack", "assets/mediator_walk/pack.json");
      this.load.pack("delegate_populous_idle_pack", "assets/delegate_populous_idle/pack.json");
      this.load.pack("delegate_small_idle_pack", "assets/delegate_small_idle/pack.json");
      this.load.pack("lobbyist_idle_pack", "assets/lobbyist_idle/pack.json");
      this.load.pack("lobbyist_walk_pack", "assets/lobbyist_walk/pack.json");
    }
    create() {
      this.desks.clear();
      this.ambientCandles = [];
      this.targetPoint = null;
      this.elapsed = 0;
      this.uiSyncAccum = 0;
      const animNames = [
        "mediator_idle",
        "mediator_walk",
        "delegate_populous_idle",
        "delegate_small_idle",
        "lobbyist_idle",
        "lobbyist_walk"
      ];
      for (const key of animNames) {
        const json = this.cache.json.get(`${key}__anims`);
        this.animMeta[key] = {
          origin: json?.origin ?? [0.5, 0.98],
          cycleSeconds: json?.cycleSeconds,
          strideHeights: json?.strideHeights
        };
      }
      const bg = this.add.image(HALL_WIDTH / 2, HALL_HEIGHT / 2, "hall_floor");
      bg.setDisplaySize(HALL_WIDTH, HALL_HEIGHT);
      bg.setDepth(0);
      const sconcePositions = [
        [125, 515],
        [355, 345],
        [530, 215],
        [755, 115],
        [1300, 115],
        [1520, 215],
        [1700, 345],
        [1925, 515]
      ];
      for (const [sx, sy] of sconcePositions) {
        const halo = this.add.circle(sx, sy, 68, 16758861, 0.13);
        halo.setBlendMode(import_phaser.default.BlendModes.ADD);
        halo.setDepth(2e3);
        this.ambientCandles.push(halo);
      }
      const podium = this.add.image(LANDMARKS.podium.x, LANDMARKS.podium.y, "podium_speaker");
      podium.setScale(0.46);
      podium.setOrigin(0.5, 0.8);
      podium.setDepth(LANDMARKS.podium.y);
      podium.setInteractive({ useHandCursor: true });
      podium.on("pointerdown", () => this.walkToAndInteract(LANDMARKS.podium.x, LANDMARKS.podium.y + 68, () => {
        this.cb.onPlaySfx("gavel");
        this.cb.onOpenModal({ kind: "podium" });
      }));
      this.createLandmarkLabel(LANDMARKS.podium.x, LANDMARKS.podium.y - 84, "Speaker's Podium (Roll Call)");
      const draftTable = this.add.image(LANDMARKS.draftTable.x, LANDMARKS.draftTable.y, "draft_table");
      draftTable.setScale(0.52);
      draftTable.setOrigin(0.5, 0.65);
      draftTable.setDepth(LANDMARKS.draftTable.y);
      draftTable.setInteractive({ useHandCursor: true });
      draftTable.on(
        "pointerdown",
        () => this.walkToAndInteract(LANDMARKS.draftTable.x, LANDMARKS.draftTable.y - 78, () => {
          this.cb.onPlaySfx("quill");
          this.cb.onOpenModal({ kind: "draft", tab: "representation" });
        })
      );
      const draftCandle = this.add.circle(LANDMARKS.draftTable.x + 28, LANDMARKS.draftTable.y - 26, 70, 16762470, 0.16);
      draftCandle.setBlendMode(import_phaser.default.BlendModes.ADD);
      draftCandle.setDepth(2e3);
      this.ambientCandles.push(draftCandle);
      this.createLandmarkLabel(LANDMARKS.draftTable.x, LANDMARKS.draftTable.y + 62, "Draft Committee Table");
      for (const st of this.cb.sim.states) {
        this.createStateDesk(st);
      }
      this.moveMarker = this.add.circle(0, 0, 18, 15253099, 0.28);
      this.moveMarker.setStrokeStyle(2.5, 15253099, 0.9);
      this.moveMarker.setVisible(false);
      this.moveMarker.setDepth(15);
      const startX = this.cb.sim.playerPos.x;
      const startY = this.cb.sim.playerPos.y;
      this.mediatorShadow = this.add.ellipse(startX, startY + 2, 46, 16, 1444356, 0.42);
      this.mediatorShadow.setDepth(startY - 1);
      this.mediator = this.add.sprite(startX, startY, "mediator_idle__f000");
      this.applyAnimOrigin(this.mediator, "mediator_idle");
      this.mediator.play("mediator_idle");
      this.mediator.setDepth(startY);
      this.lobbyistShadow = this.add.ellipse(LANDMARKS.entrance.x, LANDMARKS.entrance.y, 44, 16, 1444356, 0.4);
      this.lobbyistShadow.setVisible(false);
      this.lobbyistSprite = this.add.sprite(LANDMARKS.entrance.x, LANDMARKS.entrance.y, "lobbyist_idle__f000");
      this.applyAnimOrigin(this.lobbyistSprite, "lobbyist_idle");
      this.lobbyistSprite.play("lobbyist_idle");
      this.lobbyistSprite.setVisible(false);
      this.lobbyistSprite.setInteractive({ useHandCursor: true });
      this.lobbyistSprite.on("pointerdown", () => {
        if (this.cb.sim.activeCrisis?.type === "lobbyist") {
          this.walkToAndInteract(this.lobbyistSprite.x, this.lobbyistSprite.y + 24, () => {
            this.cb.onPlaySfx("murmur");
          });
        }
      });
      this.lobbyistLabel = this.add.text(0, 0, "OUTSIDE LOBBYIST", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffd98a",
        backgroundColor: "#22130ce6",
        padding: { x: 7, y: 3 }
      });
      this.lobbyistLabel.setOrigin(0.5, 1);
      this.lobbyistLabel.setVisible(false);
      this.lobbyistLabel.setDepth(2100);
      const promptBg = this.add.rectangle(0, 0, 220, 30, 2233100, 0.92).setStrokeStyle(1.5, 13212229);
      this.interactPromptText = this.add.text(0, 0, "Press E to Interact", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f8ecd2"
      }).setOrigin(0.5);
      this.interactPrompt = this.add.container(0, 0, [promptBg, this.interactPromptText]);
      this.interactPrompt.setDepth(2200);
      this.interactPrompt.setVisible(false);
      this.input.on("pointerdown", (pointer, currentlyOver) => {
        this.cb.onFirstGesture();
        if (this.cb.sim.screen !== "playing" || this.cb.isModalOpen()) return;
        if (currentlyOver.length > 0) return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const clampedX = import_phaser.default.Math.Clamp(worldPt.x, 220, HALL_WIDTH - 220);
        const clampedY = import_phaser.default.Math.Clamp(worldPt.y, 385, HALL_HEIGHT - 60);
        this.targetPoint = { x: clampedX, y: clampedY };
        this.moveMarker.setPosition(clampedX, clampedY);
        this.moveMarker.setVisible(true);
      });
      if (this.input.keyboard) {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = {
          W: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          A: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          S: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          D: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          E: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E),
          SPACE: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE)
        };
      }
      this.cameras.main.setBounds(0, 0, HALL_WIDTH, HALL_HEIGHT);
      this.applyCameraLayout(this.scale.width, this.scale.height);
      this.boundResizeHandler = (gameSize) => {
        this.applyCameraLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundResizeHandler);
      this.events.once("shutdown", () => {
        if (this.boundResizeHandler) {
          this.scale.off("resize", this.boundResizeHandler);
          this.boundResizeHandler = void 0;
        }
      });
      this.cb.onSceneReady();
    }
    createLandmarkLabel(x, y, label) {
      const txt = this.add.text(x, y, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#f8ecd2",
        backgroundColor: "#22130cd9",
        padding: { x: 9, y: 4 }
      });
      txt.setOrigin(0.5);
      txt.setDepth(1950);
    }
    createStateDesk(st) {
      const desk = this.add.image(st.deskX, st.deskY, "desk_mahogany");
      desk.setScale(0.46);
      desk.setOrigin(0.5, 0.72);
      desk.setDepth(st.deskY);
      desk.setInteractive({ useHandCursor: true });
      const animKey = st.bloc === "populous" ? "delegate_populous_idle" : "delegate_small_idle";
      const delegate = this.add.sprite(st.deskX, st.deskY - 14, `${animKey}__f000`);
      this.applyAnimOrigin(delegate, animKey);
      delegate.play(animKey);
      delegate.setDepth(st.deskY - 6);
      delegate.anims.setProgress(Math.random());
      delegate.setInteractive({ useHandCursor: true });
      const onClickDesk = () => {
        const standX = st.bloc === "populous" ? st.deskX + 78 : st.deskX - 78;
        const standY = st.deskY + 18;
        this.walkToAndInteract(standX, standY, () => {
          this.cb.onPlaySfx("click");
          this.cb.onOpenModal({ kind: "caucus", stateId: st.id });
        });
      };
      desk.on("pointerdown", onClickDesk);
      delegate.on("pointerdown", onClickDesk);
      const candleHalo = this.add.circle(st.deskX + 16, st.deskY - 24, 46, 16760405, 0.13);
      candleHalo.setBlendMode(import_phaser.default.BlendModes.ADD);
      candleHalo.setDepth(1900);
      this.ambientCandles.push(candleHalo);
      const tensionRing = this.add.circle(st.deskX, st.deskY + 8, 56, 12925755, 0);
      tensionRing.setStrokeStyle(3.5, 15227471, 0.9);
      tensionRing.setVisible(false);
      tensionRing.setDepth(st.deskY - 20);
      const badgeY = st.deskY - 122;
      const badgeBg = this.add.rectangle(st.deskX, badgeY, 108, 34, 2233100, 0.9);
      badgeBg.setStrokeStyle(1.5, st.bloc === "populous" ? 12933979 : 6005619);
      badgeBg.setDepth(2020);
      const badgeText = this.add.text(st.deskX, badgeY - 6, `${st.abbr} ${Math.round(st.approval)}%`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f8ecd2"
      });
      badgeText.setOrigin(0.5);
      badgeText.setDepth(2025);
      const barBg = this.add.rectangle(st.deskX, badgeY + 10, 90, 5, 4534563, 1);
      barBg.setDepth(2022);
      const statusBarFill = this.add.rectangle(st.deskX - 45, badgeY + 10, 45, 5, 4827246, 1);
      statusBarFill.setOrigin(0, 0.5);
      statusBarFill.setDepth(2024);
      this.desks.set(st.id, {
        stateId: st.id,
        desk,
        delegate,
        candleHalo,
        badgeBg,
        badgeText,
        statusBarFill,
        tensionRing
      });
    }
    applyAnimOrigin(sprite, animKey) {
      const meta = this.animMeta[animKey];
      const [ox, oy] = meta?.origin ?? [0.5, 0.98];
      sprite.setOrigin(ox, oy);
      sprite.setScale(1);
    }
    walkToAndInteract(x, y, action) {
      this.cb.onFirstGesture();
      if (this.cb.sim.screen !== "playing" || this.cb.isModalOpen()) return;
      this.targetPoint = { x, y, action };
      this.moveMarker.setPosition(x, y);
      this.moveMarker.setVisible(true);
    }
    applyCameraLayout(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam) return;
      const fitZoomX = viewW / HALL_WIDTH;
      const fitZoomY = viewH / HALL_HEIGHT;
      const baseZoom = Math.max(fitZoomX, fitZoomY * 0.94);
      const zoom = import_phaser.default.Math.Clamp(baseZoom, 0.42, 1.05);
      cam.setZoom(zoom);
      cam.centerOn(HALL_WIDTH / 2, HALL_HEIGHT * 0.54);
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.elapsed += dt;
      for (let i = 0; i < this.ambientCandles.length; i++) {
        const c = this.ambientCandles[i];
        const pulse = 0.11 + 0.045 * Math.sin(this.elapsed * 5.2 + i * 1.7);
        c.setAlpha(pulse);
      }
      if (this.cb.sim.screen !== "playing") {
        this.interactPrompt.setVisible(false);
        return;
      }
      const events = this.cb.sim.step(dt);
      if (events.walkoutState) {
        this.cb.onPlaySfx("warning");
        this.cameras.main.shake(220, 4e-3);
        this.cb.onStateChanged();
      } else if (events.crisisSpawned) {
        this.cb.onPlaySfx("murmur");
        if (events.crisisSpawned.type === "lobbyist") {
          this.lobbyistSprite.setPosition(LANDMARKS.entrance.x, LANDMARKS.entrance.y);
        }
        this.cb.onStateChanged();
      } else if (events.crisisExpired) {
        this.cb.onPlaySfx("warning");
        this.cb.onStateChanged();
      }
      if (!this.cb.isModalOpen()) {
        this.updateMediatorMovement(dt);
        this.updateInteractPrompt();
      } else {
        this.setMediatorAnim("mediator_idle", 0);
        this.interactPrompt.setVisible(false);
      }
      this.updateLobbyistVisual(dt);
      this.syncDeskVisuals();
      this.uiSyncAccum += dt;
      if (this.uiSyncAccum >= 0.25) {
        this.uiSyncAccum = 0;
        this.cb.onStateChanged();
      }
    }
    updateMediatorMovement(dt) {
      const speed = 250;
      let vx = 0;
      let vy = 0;
      if (this.cursors?.left.isDown || this.wasd?.A.isDown) vx -= 1;
      if (this.cursors?.right.isDown || this.wasd?.D.isDown) vx += 1;
      if (this.cursors?.up.isDown || this.wasd?.W.isDown) vy -= 1;
      if (this.cursors?.down.isDown || this.wasd?.S.isDown) vy += 1;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads?.[0];
      if (pad) {
        if (Math.abs(pad.axes[0]) > 0.2) vx += pad.axes[0];
        if (Math.abs(pad.axes[1]) > 0.2) vy += pad.axes[1];
      }
      if (vx !== 0 || vy !== 0) {
        this.targetPoint = null;
        this.moveMarker.setVisible(false);
        const len = Math.hypot(vx, vy);
        vx = vx / len * speed;
        vy = vy / len * speed;
      } else if (this.targetPoint) {
        const dx = this.targetPoint.x - this.mediator.x;
        const dy = this.targetPoint.y - this.mediator.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 16) {
          const action = this.targetPoint.action;
          this.targetPoint = null;
          this.moveMarker.setVisible(false);
          if (action) action();
        } else {
          vx = dx / dist * speed;
          vy = dy / dist * speed;
        }
      }
      const moving = Math.abs(vx) > 2 || Math.abs(vy) > 2;
      if (moving) {
        this.mediator.x = import_phaser.default.Math.Clamp(this.mediator.x + vx * dt, 220, HALL_WIDTH - 220);
        this.mediator.y = import_phaser.default.Math.Clamp(this.mediator.y + vy * dt, 385, HALL_HEIGHT - 56);
        this.mediator.setFlipX(vx < -8);
        this.setMediatorAnim("mediator_walk", Math.hypot(vx, vy));
      } else {
        this.setMediatorAnim("mediator_idle", 0);
      }
      this.mediator.setDepth(this.mediator.y);
      this.mediatorShadow.setPosition(this.mediator.x, this.mediator.y + 2);
      this.mediatorShadow.setDepth(this.mediator.y - 1);
      this.cb.sim.playerPos = {
        x: Math.round(this.mediator.x),
        y: Math.round(this.mediator.y),
        moving
      };
      if (this.wasd?.E && import_phaser.default.Input.Keyboard.JustDown(this.wasd.E) || this.wasd?.SPACE && import_phaser.default.Input.Keyboard.JustDown(this.wasd.SPACE)) {
        const nearest = this.findNearestInteractable();
        if (nearest) nearest.action();
      }
    }
    setMediatorAnim(animKey, speedPx) {
      if (this.currentMediatorAnim !== animKey) {
        this.currentMediatorAnim = animKey;
        this.applyAnimOrigin(this.mediator, animKey);
        this.mediator.play(animKey);
      }
      if (animKey === "mediator_walk") {
        const meta = this.animMeta.mediator_walk;
        const cycle = meta?.cycleSeconds ?? 0.8;
        const stride = meta?.strideHeights ?? 0.9;
        const rate = import_phaser.default.Math.Clamp(speedPx * cycle / (stride * 104), 0.7, 1.8);
        this.mediator.anims.timeScale = rate;
      } else {
        this.mediator.anims.timeScale = 1;
      }
    }
    findNearestInteractable() {
      const px = this.mediator.x;
      const py = this.mediator.y;
      let best = null;
      const dDraft = import_phaser.default.Math.Distance.Between(px, py, LANDMARKS.draftTable.x, LANDMARKS.draftTable.y);
      if (dDraft < LANDMARKS.draftTable.interactRadius) {
        best = {
          label: "Draft Committee Table",
          x: LANDMARKS.draftTable.x,
          y: LANDMARKS.draftTable.y - 90,
          dist: dDraft,
          action: () => {
            this.cb.onPlaySfx("quill");
            this.cb.onOpenModal({ kind: "draft", tab: "representation" });
          }
        };
      }
      const dPod = import_phaser.default.Math.Distance.Between(px, py, LANDMARKS.podium.x, LANDMARKS.podium.y);
      if (dPod < LANDMARKS.podium.interactRadius && (!best || dPod < best.dist)) {
        best = {
          label: "Speaker's Podium",
          x: LANDMARKS.podium.x,
          y: LANDMARKS.podium.y - 115,
          dist: dPod,
          action: () => {
            this.cb.onPlaySfx("gavel");
            this.cb.onOpenModal({ kind: "podium" });
          }
        };
      }
      for (const st of this.cb.sim.states) {
        const dist = import_phaser.default.Math.Distance.Between(px, py, st.deskX, st.deskY);
        if (dist < 135 && (!best || dist < best.dist)) {
          best = {
            label: `${st.name} Desk`,
            x: st.deskX,
            y: st.deskY - 154,
            dist,
            action: () => {
              this.cb.onPlaySfx("click");
              this.cb.onOpenModal({ kind: "caucus", stateId: st.id });
            }
          };
        }
      }
      return best;
    }
    updateInteractPrompt() {
      const nearest = this.findNearestInteractable();
      if (!nearest) {
        this.interactPrompt.setVisible(false);
        return;
      }
      const isTouch = window.matchMedia?.("(pointer: coarse)").matches;
      this.interactPromptText.setText(isTouch ? `Tap ${nearest.label}` : `[E] ${nearest.label}`);
      this.interactPrompt.setPosition(nearest.x, nearest.y);
      this.interactPrompt.setVisible(true);
    }
    updateLobbyistVisual(dt) {
      const crisis = this.cb.sim.activeCrisis;
      if (!crisis || crisis.type !== "lobbyist") {
        this.lobbyistSprite.setVisible(false);
        this.lobbyistShadow.setVisible(false);
        this.lobbyistLabel.setVisible(false);
        return;
      }
      const target = this.cb.sim.states.find((s) => s.id === crisis.targetStateId);
      if (!target) return;
      this.lobbyistSprite.setVisible(true);
      this.lobbyistShadow.setVisible(true);
      this.lobbyistLabel.setVisible(true);
      const destX = target.bloc === "populous" ? target.deskX + 86 : target.deskX - 86;
      const destY = target.deskY + 14;
      const dx = destX - this.lobbyistSprite.x;
      const dy = destY - this.lobbyistSprite.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 14) {
        const speed = 115;
        this.lobbyistSprite.x += dx / dist * speed * dt;
        this.lobbyistSprite.y += dy / dist * speed * dt;
        this.lobbyistSprite.setFlipX(dx < -5);
        if (this.currentLobbyistAnim !== "lobbyist_walk") {
          this.currentLobbyistAnim = "lobbyist_walk";
          this.applyAnimOrigin(this.lobbyistSprite, "lobbyist_walk");
          this.lobbyistSprite.play("lobbyist_walk");
        }
      } else if (this.currentLobbyistAnim !== "lobbyist_idle") {
        this.currentLobbyistAnim = "lobbyist_idle";
        this.applyAnimOrigin(this.lobbyistSprite, "lobbyist_idle");
        this.lobbyistSprite.play("lobbyist_idle");
      }
      this.lobbyistSprite.setDepth(this.lobbyistSprite.y);
      this.lobbyistShadow.setPosition(this.lobbyistSprite.x, this.lobbyistSprite.y + 2);
      this.lobbyistShadow.setDepth(this.lobbyistSprite.y - 1);
      this.lobbyistLabel.setPosition(this.lobbyistSprite.x, this.lobbyistSprite.y - 108);
    }
    syncDeskVisuals() {
      const crisis = this.cb.sim.activeCrisis;
      for (const st of this.cb.sim.states) {
        const vis = this.desks.get(st.id);
        if (!vis) continue;
        if (st.walkedOut) {
          vis.delegate.setVisible(false);
          vis.desk.setAlpha(0.55);
          vis.badgeText.setText(`${st.abbr} WALKED`);
          vis.badgeText.setColor("#ff9a92");
          vis.statusBarFill.setDisplaySize(0, 5);
          vis.tensionRing.setVisible(false);
          continue;
        }
        vis.delegate.setVisible(true);
        vis.desk.setAlpha(1);
        const pct = Math.round(st.approval);
        const supports = pct >= 62;
        vis.badgeText.setText(`${st.abbr} ${pct}%${supports ? " \u2713" : ""}`);
        vis.badgeText.setColor(supports ? "#8be8a8" : "#f8ecd2");
        vis.statusBarFill.setDisplaySize(Math.max(2, pct / 100 * 90), 5);
        vis.statusBarFill.setFillStyle(supports ? 4827246 : pct >= 45 ? 14263361 : 12925755);
        const isCrisisTarget = crisis?.targetStateId === st.id;
        const highTension = st.tension >= 65;
        if (isCrisisTarget || highTension) {
          vis.tensionRing.setVisible(true);
          const pulse = 0.45 + 0.45 * Math.sin(this.elapsed * 6.5);
          vis.tensionRing.setStrokeStyle(3.5, isCrisisTarget ? 15909198 : 15227471, pulse);
          vis.tensionRing.setScale(0.96 + 0.08 * Math.sin(this.elapsed * 5));
        } else {
          vis.tensionRing.setVisible(false);
        }
      }
    }
  };

  // src/sim/constitutionSim.ts
  var SUPPORT_THRESHOLD = 62;
  var WORKABILITY_THRESHOLD = 70;
  var REQUIRED_STATES = 9;
  var MAX_WALKOUTS = 4;
  var ConstitutionSim = class {
    screen = "title";
    outcome = "none";
    day = 1;
    maxDays = 100;
    score = 0;
    draft = createInitialDraft();
    states = createInitialDelegations();
    activeCrisis = null;
    recessCooldown = 0;
    recessActiveTimer = 0;
    toast = "";
    toastTimer = 0;
    dayAccum = 0;
    crisisTimer = 14;
    crisisSeq = 0;
    paused = false;
    playerPos = {
      x: LANDMARKS.draftTable.x,
      y: LANDMARKS.draftTable.y - 105,
      moving: false
    };
    constructor() {
      this.recomputeAllApprovals(true);
    }
    reset(startPlaying) {
      this.screen = startPlaying ? "playing" : "title";
      this.outcome = "none";
      this.day = 1;
      this.score = 0;
      this.draft = createInitialDraft();
      this.states = createInitialDelegations();
      this.activeCrisis = null;
      this.recessCooldown = 0;
      this.recessActiveTimer = 0;
      this.dayAccum = 0;
      this.crisisTimer = 12;
      this.crisisSeq = 0;
      this.paused = false;
      this.playerPos = { x: LANDMARKS.draftTable.x, y: LANDMARKS.draftTable.y - 105, moving: false };
      this.recomputeAllApprovals(true);
      this.setToast(
        startPlaying ? "Session convened! Visit the Draft Table or State Desks to forge a 9-state compromise." : "",
        5
      );
    }
    setPaused(p) {
      this.paused = p;
    }
    isPaused() {
      return this.paused;
    }
    setToast(message, duration = 4.2) {
      this.toast = message;
      this.toastTimer = duration;
    }
    setChamberMode(mode) {
      this.draft.chamberMode = mode;
      if (mode === "virginia") {
        this.draft.housePopWeight = 90;
        this.draft.senateEqualWeight = 15;
      } else if (mode === "new_jersey") {
        this.draft.housePopWeight = 15;
        this.draft.senateEqualWeight = 95;
      } else {
        this.draft.housePopWeight = 85;
        this.draft.senateEqualWeight = 95;
      }
      this.recomputeAllApprovals(false);
    }
    setHousePopWeight(weight) {
      this.draft.housePopWeight = Math.max(0, Math.min(100, Math.round(weight)));
      this.recomputeAllApprovals(false);
    }
    setSenateEqualWeight(weight) {
      this.draft.senateEqualWeight = Math.max(0, Math.min(100, Math.round(weight)));
      this.recomputeAllApprovals(false);
    }
    setPowerOwner(key, owner) {
      this.draft.powers[key] = owner;
      this.recomputeAllApprovals(false);
    }
    toggleCheck(key) {
      this.draft.checks[key] = !this.draft.checks[key];
      this.recomputeAllApprovals(false);
    }
    /** Computes the target approval (0..100) for a single state based on the current draft. */
    evaluateStateTarget(state) {
      const reasons = [];
      const { chamberMode, housePopWeight, senateEqualWeight, powers, checks } = this.draft;
      let repScore = 20;
      const isPop = state.bloc === "populous";
      if (chamberMode === "bicameral") {
        const houseFit = isPop ? housePopWeight / 100 : 1 - Math.abs(housePopWeight - 75) / 100;
        const senateFit = isPop ? 0.55 + (100 - senateEqualWeight) / 250 : senateEqualWeight / 100;
        const isGreatCompromise = housePopWeight >= 65 && senateEqualWeight >= 75;
        repScore = 22 + houseFit * 11 + senateFit * 11 + (isGreatCompromise ? 5 : 0);
        if (isGreatCompromise) {
          reasons.push("Supports the bicameral Great Compromise (House by population, equal Senate).");
        } else if (!isPop && senateEqualWeight < 70) {
          reasons.push("Demands equal state votes in the Senate to protect small states.");
        } else if (isPop && housePopWeight < 65) {
          reasons.push("Wants stronger population weighting in the House of Representatives.");
        }
      } else if (chamberMode === "virginia") {
        if (isPop) {
          repScore = 30 + housePopWeight / 100 * 12;
          reasons.push("Welcomes Virginia Plan population weight, though small states are furious.");
        } else {
          repScore = 8 + (100 - housePopWeight) / 100 * 12;
          reasons.push("Threatens walkout over unicameral population plan (wants equal Senate!).");
        }
      } else {
        if (!isPop) {
          repScore = 32 + senateEqualWeight / 100 * 10;
          reasons.push("Approves New Jersey equal-state protection, though large states resist.");
        } else {
          repScore = 10 + housePopWeight / 100 * 12;
          reasons.push("Opposes unicameral equal-state voting; demands a population-based House.");
        }
      }
      let powerPoints = 0;
      let mismatches = 0;
      const keys = Object.keys(POWER_META);
      for (const k of keys) {
        const chosen = powers[k];
        const ideal = state.preferences.preferredPowers[k];
        if (chosen === ideal) {
          powerPoints += 6;
        } else if (chosen === "shared" || ideal === "shared") {
          powerPoints += 3.5;
        } else {
          powerPoints += 1;
          mismatches++;
          if (mismatches <= 2) {
            const wantText = ideal === "federal" ? "Federal" : "State-reserved";
            reasons.push(`Prefers ${POWER_META[k].label} to be ${wantText}.`);
          }
        }
      }
      const activeChecks = (checks.presidentialVeto ? 1 : 0) + (checks.judicialReview ? 1 : 0) + (checks.senateConfirmation ? 1 : 0) + (checks.houseRevenueOrigin ? 1 : 0);
      const checksPoints = Math.min(20, activeChecks / 4 * 18 * state.preferences.checksWeight);
      if (activeChecks < 3) {
        reasons.push("Wants stronger 3-branch checks & balances in the Institutional Architecture.");
      } else {
        reasons.push("Encouraged by clear separation of Legislative, Executive, and Judicial checks.");
      }
      const total = Math.max(
        5,
        Math.min(100, Math.round(repScore + powerPoints + checksPoints + state.approvalBonus))
      );
      return { target: total, reasons };
    }
    recomputeAllApprovals(snapImmediate) {
      for (const st of this.states) {
        if (st.walkedOut) continue;
        const { target } = this.evaluateStateTarget(st);
        if (snapImmediate) {
          st.approval = target;
        } else {
          st.approval = Math.round(st.approval + (target - st.approval) * 0.72);
        }
      }
      this.updateScore();
    }
    getMetrics() {
      let supportingStates = 0;
      let activeStates = 0;
      let walkedOutStates = 0;
      for (const st of this.states) {
        if (st.walkedOut) {
          walkedOutStates++;
        } else {
          activeStates++;
          if (st.approval >= SUPPORT_THRESHOLD) {
            supportingStates++;
          }
        }
      }
      let fedSum = 0;
      let weightSum = 0;
      for (const k of Object.keys(POWER_META)) {
        const w = POWER_META[k].federalWeight;
        weightSum += w;
        const owner = this.draft.powers[k];
        if (owner === "federal") fedSum += w;
        else if (owner === "shared") fedSum += w * 0.55;
      }
      const federalBalance = Math.round(fedSum / weightSum * 100);
      const c = this.draft.checks;
      const checksCount = (c.presidentialVeto ? 1 : 0) + (c.judicialReview ? 1 : 0) + (c.senateConfirmation ? 1 : 0) + (c.houseRevenueOrigin ? 1 : 0);
      const checksScore = checksCount * 25;
      let workability = 0;
      if (this.draft.chamberMode === "bicameral") workability += 26;
      else workability += 14;
      if (this.draft.powers.defense === "federal") workability += 14;
      else if (this.draft.powers.defense === "shared") workability += 8;
      if (this.draft.powers.commerce === "federal") workability += 12;
      else if (this.draft.powers.commerce === "shared") workability += 7;
      if (this.draft.powers.taxation !== "state") workability += 10;
      if (this.draft.powers.courts !== "state") workability += 8;
      if (this.draft.powers.currency === "federal") workability += 6;
      if (this.draft.powers.elections !== "federal") workability += 4;
      workability += Math.round(checksScore * 0.2);
      workability = Math.max(0, Math.min(100, workability));
      const canRatify = this.screen === "playing" && supportingStates >= REQUIRED_STATES && workability >= WORKABILITY_THRESHOLD && walkedOutStates < MAX_WALKOUTS;
      return {
        supportingStates,
        activeStates,
        walkedOutStates,
        workability,
        federalBalance,
        checksScore,
        canRatify
      };
    }
    updateScore() {
      const m = this.getMetrics();
      const avgApproval = this.states.reduce((acc, s) => acc + (s.walkedOut ? 0 : s.approval), 0) / Math.max(1, m.activeStates);
      this.score = Math.max(
        0,
        Math.round(
          m.supportingStates * 120 + m.workability * 4 + avgApproval * 3 - m.walkedOutStates * 180 + Math.max(0, this.maxDays - this.day) * 2
        )
      );
    }
    caucusWithState(stateId) {
      const st = this.states.find((s) => s.id === stateId);
      if (!st || st.walkedOut) {
        return { ok: false, message: "This delegation has already walked out of the hall." };
      }
      if (st.caucusCooldown > 0) {
        return {
          ok: false,
          message: `${st.name} needs ${Math.ceil(st.caucusCooldown)}s before another private caucus.`
        };
      }
      st.approvalBonus = Math.min(22, st.approvalBonus + 7);
      st.tension = Math.max(0, st.tension - 18);
      st.caucusCooldown = 14;
      this.recomputeAllApprovals(false);
      const msg = `Shared draft notes with ${st.name}: +7% support, -18% tension.`;
      this.setToast(msg);
      return { ok: true, message: msg };
    }
    /** Tactical Action 1: Temporary Recess to cool tempers and broker backroom deals */
    triggerRecess() {
      if (this.screen !== "playing") return { ok: false, message: "Session not active." };
      if (this.recessCooldown > 0) {
        return {
          ok: false,
          message: `Recess bell available in ${Math.ceil(this.recessCooldown)}s.`
        };
      }
      this.recessCooldown = 26;
      this.recessActiveTimer = 6;
      const active = this.states.filter((s) => !s.walkedOut);
      const tensest = [...active].sort((a, b) => b.tension - a.tension).slice(0, 2);
      for (const st of active) {
        st.tension = Math.max(0, st.tension - 28);
      }
      for (const st of tensest) {
        st.approvalBonus = Math.min(22, st.approvalBonus + 6);
        st.tension = Math.max(0, st.tension - 10);
      }
      this.recomputeAllApprovals(false);
      const names = tensest.map((s) => s.name).join(" & ");
      const msg = `Temporary Recess! Backroom talks calmed the hall and eased ${names}.`;
      this.setToast(msg, 4.8);
      return { ok: true, message: msg };
    }
    /** Tactical Action 2: Break Deadlock (Leak Elite Interference OR Trade Minor Power) */
    resolveDeadlock(choice) {
      if (!this.activeCrisis || this.activeCrisis.type !== "deadlock") {
        return { ok: false, message: "No active deadlock to resolve." };
      }
      const target = this.states.find((s) => s.id === this.activeCrisis.targetStateId);
      this.activeCrisis = null;
      this.crisisTimer = 22;
      if (choice === "leak_press") {
        for (const st of this.states) {
          if (st.walkedOut) continue;
          if (st.id === target?.id || st.bloc === "small") {
            st.approvalBonus = Math.min(24, st.approvalBonus + 9);
            st.tension = Math.max(0, st.tension - 12);
          } else {
            st.tension = Math.min(95, st.tension + 7);
          }
        }
        this.recomputeAllApprovals(false);
        const msg = `Leaked elite interference to the Philadelphia press! Public pressure broke the deadlock.`;
        this.setToast(msg, 5);
        return { ok: true, message: msg };
      } else {
        this.draft.powers.elections = "state";
        if (target && !target.walkedOut) {
          target.approvalBonus = Math.min(24, target.approvalBonus + 14);
          target.tension = Math.max(0, target.tension - 24);
        }
        for (const st of this.states) {
          if (!st.walkedOut) st.tension = Math.max(0, st.tension - 10);
        }
        this.recomputeAllApprovals(false);
        const msg = `Traded local election oversight to states\u2014deadlock broken and tensions cooled!`;
        this.setToast(msg, 5);
        return { ok: true, message: msg };
      }
    }
    /** Tactical Action 3: Outside Lobbyist (Bar All Visitors OR Grant Economic Favor) */
    resolveLobbyist(choice) {
      if (!this.activeCrisis || this.activeCrisis.type !== "lobbyist") {
        return { ok: false, message: "No outside lobbyist in the hall." };
      }
      const target = this.states.find((s) => s.id === this.activeCrisis.targetStateId);
      this.activeCrisis = null;
      this.crisisTimer = 24;
      if (choice === "bar_visitors") {
        for (const st of this.states) {
          if (st.walkedOut) continue;
          if (["md", "va", "ct", "ma", "de"].includes(st.id)) {
            st.approvalBonus = Math.min(24, st.approvalBonus + 7);
          }
          st.tension = Math.max(0, st.tension - 10);
        }
        this.recomputeAllApprovals(false);
        const msg = `Doors bolted! Outside visitors barred\u2014delegates applaud convention integrity.`;
        this.setToast(msg, 5);
        return { ok: true, message: msg };
      } else {
        if (target && !target.walkedOut) {
          target.approvalBonus = Math.min(24, target.approvalBonus + 18);
          target.tension = Math.max(0, target.tension - 16);
        }
        const ally = this.states.find(
          (s) => !s.walkedOut && s.id !== target?.id && s.approval < SUPPORT_THRESHOLD
        );
        if (ally) {
          ally.approvalBonus = Math.min(24, ally.approvalBonus + 10);
        }
        for (const st of this.states) {
          if (!st.walkedOut && ["md", "va"].includes(st.id) && st.id !== target?.id) {
            st.tension = Math.min(95, st.tension + 11);
          }
        }
        this.recomputeAllApprovals(false);
        const msg = `Granted commercial charter favor to allied lobbyists\u2014secured insider backing for ${target?.name ?? "the bloc"}!`;
        this.setToast(msg, 5);
        return { ok: true, message: msg };
      }
    }
    callRatificationVote() {
      const m = this.getMetrics();
      if (!m.canRatify) {
        const needStates = Math.max(0, REQUIRED_STATES - m.supportingStates);
        const needWork = Math.max(0, WORKABILITY_THRESHOLD - m.workability);
        const msg = needStates > 0 ? `Need ${needStates} more supporting state${needStates > 1 ? "s" : ""} (9 required) to ratify.` : `Constitution workability is ${m.workability}% (need ${WORKABILITY_THRESHOLD}%+ \u2014 add federal powers & 3-branch checks).`;
        this.setToast(msg, 4.5);
        return { ok: false, message: msg };
      }
      this.screen = "gameover";
      this.outcome = "ratified";
      this.activeCrisis = null;
      this.updateScore();
      this.score += 500;
      return {
        ok: true,
        message: `Ratified by ${m.supportingStates} of ${m.activeStates} states! The Federal Union endures.`
      };
    }
    /** Advance simulation deterministically by dt seconds */
    step(dt) {
      const events = {};
      if (this.toastTimer > 0) {
        this.toastTimer = Math.max(0, this.toastTimer - dt);
        if (this.toastTimer === 0) this.toast = "";
      }
      if (this.screen !== "playing" || this.paused) return events;
      if (this.recessCooldown > 0) {
        this.recessCooldown = Math.max(0, this.recessCooldown - dt);
      }
      if (this.recessActiveTimer > 0) {
        this.recessActiveTimer = Math.max(0, this.recessActiveTimer - dt);
      }
      this.dayAccum += dt;
      if (this.dayAccum >= 3.2) {
        const days = Math.floor(this.dayAccum / 3.2);
        this.dayAccum -= days * 3.2;
        this.day = Math.min(this.maxDays, this.day + days);
        if (this.day >= this.maxDays) {
          this.screen = "gameover";
          this.outcome = "dissolved_time";
          this.updateScore();
          return events;
        }
      }
      const recessDamping = this.recessActiveTimer > 0 ? 0.1 : 1;
      for (const st of this.states) {
        if (st.walkedOut) continue;
        if (st.caucusCooldown > 0) {
          st.caucusCooldown = Math.max(0, st.caucusCooldown - dt);
        }
        const { target } = this.evaluateStateTarget(st);
        if (Math.abs(target - st.approval) > 0.2) {
          st.approval += (target - st.approval) * Math.min(1, dt * 1.4);
        }
        if (st.approval < 48) {
          const rate = (50 - st.approval) * 0.085 * recessDamping;
          st.tension = Math.min(100, st.tension + rate * dt);
        } else if (st.approval >= 64) {
          st.tension = Math.max(0, st.tension - 2.2 * dt);
        } else {
          st.tension = Math.min(100, st.tension + 0.35 * recessDamping * dt);
        }
        if (this.activeCrisis && this.activeCrisis.targetStateId === st.id) {
          st.tension = Math.min(100, st.tension + 1.8 * recessDamping * dt);
        }
        if (st.tension >= 100) {
          st.walkedOut = true;
          st.approval = 0;
          events.walkoutState = st;
          this.setToast(`${st.name} walked out of Independence Hall!`, 5);
          const m = this.getMetrics();
          if (m.walkedOutStates >= MAX_WALKOUTS) {
            this.screen = "gameover";
            this.outcome = "dissolved_walkout";
            this.activeCrisis = null;
            this.updateScore();
            return events;
          }
        }
      }
      if (this.activeCrisis) {
        this.activeCrisis.timeRemaining -= dt;
        if (this.activeCrisis.timeRemaining <= 0) {
          const target = this.states.find((s) => s.id === this.activeCrisis.targetStateId);
          if (target && !target.walkedOut) {
            target.tension = Math.min(98, target.tension + 14);
            target.approvalBonus = Math.max(-12, target.approvalBonus - 5);
          }
          this.activeCrisis = null;
          this.crisisTimer = 18;
          events.crisisExpired = true;
          this.setToast("Crisis went unaddressed\u2014tempers flared on the floor!", 4);
        }
      } else {
        this.crisisTimer -= dt;
        if (this.crisisTimer <= 0) {
          const crisis = this.spawnNextCrisis();
          if (crisis) {
            this.activeCrisis = crisis;
            events.crisisSpawned = crisis;
          }
          this.crisisTimer = 24;
        }
      }
      this.updateScore();
      return events;
    }
    spawnNextCrisis() {
      const active = this.states.filter((s) => !s.walkedOut);
      if (active.length === 0) return null;
      const sorted = [...active].sort((a, b) => a.approval - b.approval);
      const target = sorted[Math.min(sorted.length - 1, this.crisisSeq % Math.min(4, sorted.length))];
      const isLobbyist = this.crisisSeq % 2 === 1;
      this.crisisSeq++;
      if (isLobbyist) {
        return {
          id: `crisis_${this.crisisSeq}`,
          type: "lobbyist",
          targetStateId: target.id,
          title: `Outside Lobbyist Approaching ${target.name}`,
          description: `A merchant financier slipped past the corridor guards to sway ${target.name}. Bar all outside visitors or grant a special economic favor?`,
          timeRemaining: 28
        };
      }
      return {
        id: `crisis_${this.crisisSeq}`,
        type: "deadlock",
        targetStateId: target.id,
        title: `Committee Deadlock at ${target.name}'s Desk`,
        description: `Obstructionist elites have deadlocked ${target.name}'s vote! Leak their interference to the local press or trade a minor power allocation to break the tie.`,
        timeRemaining: 28
      };
    }
    getSnapshot() {
      const metrics = this.getMetrics();
      return {
        screen: this.screen,
        score: this.score,
        lives: Math.max(0, MAX_WALKOUTS - metrics.walkedOutStates),
        outcome: this.outcome,
        day: this.day,
        maxDays: this.maxDays,
        recessCooldown: this.recessCooldown,
        recessActiveTimer: this.recessActiveTimer,
        draft: {
          ...this.draft,
          powers: { ...this.draft.powers },
          checks: { ...this.draft.checks }
        },
        states: this.states.map((s) => ({ ...s })),
        metrics,
        activeCrisis: this.activeCrisis ? { ...this.activeCrisis } : null,
        player: { ...this.playerPos },
        toast: this.toast
      };
    }
  };

  // src/ui/OverlayUI.ts
  var OverlayUI = class {
    root;
    sim;
    sound;
    currentModal = null;
    sceneReady = false;
    constructor(root, sim, sound) {
      this.root = root;
      this.sim = sim;
      this.sound = sound;
      this.render();
    }
    setSceneReady(ready) {
      this.sceneReady = ready;
      this.render();
    }
    openModal(modal) {
      this.currentModal = modal;
      this.sim.setPaused(modal !== null);
      this.render();
    }
    closeModal() {
      this.currentModal = null;
      this.sim.setPaused(false);
      this.render();
    }
    render() {
      const snap = this.sim.getSnapshot();
      if (snap.screen === "title") {
        this.renderTitleScreen();
        return;
      }
      if (snap.screen === "gameover") {
        this.renderGameOverScreen();
        return;
      }
      const m = snap.metrics;
      const isTouch = window.matchMedia?.("(pointer: coarse)").matches;
      const recessReady = snap.recessCooldown <= 0;
      const supportClass = m.supportingStates >= 9 ? "good" : m.supportingStates >= 6 ? "warn" : "danger";
      const workClass = m.workability >= 70 ? "good" : m.workability >= 50 ? "warn" : "danger";
      const quorumClass = snap.lives <= 1 ? "danger" : snap.lives <= 2 ? "warn" : "good";
      if (this.currentModal) {
        this.root.innerHTML = this.renderModal();
        this.bindEvents();
        return;
      }
      let html = `
      <div class="hud-top">
        <div class="hud-group">
          <div class="hud-pill" title="9+ supporting states required for ratification">
            <div>
              <span class="hud-pill-label">Ratification Tally</span>
              <span class="hud-pill-value ${supportClass}">${m.supportingStates} / 9 States</span>
            </div>
          </div>
          <div class="hud-pill" title="Structural soundness of Federalism & Separation of Powers (70%+ required)">
            <div>
              <span class="hud-pill-label">Workability</span>
              <span class="hud-pill-value ${workClass}">${m.workability}%</span>
            </div>
          </div>
          <div class="hud-pill" title="Walkouts dissolve the Union if 4+ states leave">
            <div>
              <span class="hud-pill-label">Delegations</span>
              <span class="hud-pill-value ${quorumClass}">${m.activeStates}/12 Active</span>
            </div>
          </div>
          <div class="hud-pill">
            <div>
              <span class="hud-pill-label">Summer 1787</span>
              <span class="hud-pill-value">Day ${snap.day}/${snap.maxDays}</span>
            </div>
          </div>
        </div>

        <div class="hud-group">
          <button class="hud-icon-btn" data-action="open-draft">Draft Table</button>
          <button class="hud-icon-btn" data-action="open-podium">Roll Call</button>
          <button class="hud-icon-btn" data-action="trigger-recess" ${recessReady ? "" : "disabled"}>
            ${recessReady ? "Call Recess" : `Recess (${Math.ceil(snap.recessCooldown)}s)`}
          </button>
          ${m.canRatify ? `<button class="hud-icon-btn ready-glow" data-action="ratify-now">Ratify Constitution</button>` : ""}
          <button class="hud-icon-btn" data-action="toggle-mute" aria-label="Toggle Audio">
            ${this.sound.isMuted() ? "Unmute" : "Sound On"}
          </button>
        </div>
      </div>

      <div class="hud-mid-alerts">
        ${this.renderCrisisBanner()}
        ${snap.toast ? `<div class="toast-bar">${this.escapeHtml(snap.toast)}</div>` : ""}
      </div>

      <div class="hud-bottom">
        <div class="floor-hint">
          ${isTouch ? "Tap any State Desk, Draft Committee Table, or Speaker's Podium to walk and negotiate." : "Move with WASD / Arrows or click any State Desk, Draft Table, or Speaker's Podium. Press E nearby to interact."}
        </div>
        <div class="floor-actions"></div>
      </div>
    `;
      this.root.innerHTML = html;
      this.bindEvents();
    }
    renderTitleScreen() {
      this.root.innerHTML = `
      <div class="title-backdrop" data-action="start-game">
        <div class="title-plaque">
          <div class="title-kicker">Independence Hall &bull; Philadelphia, Summer 1787</div>
          <h1 class="title-heading">1787: Forge the Union</h1>
          <p class="title-subtitle">
            Behind locked doors, populous and small states are on the brink of walking out.
            Walk the assembly floor, broker the Great Compromise, balance federal and state powers, and secure 9+ states to ratify the Constitution.
          </p>
          <div class="title-pillars">
            <div class="title-pillar">
              <strong>Great Compromise</strong>
              Blend population weight (House) with equal state votes (Senate).
            </div>
            <div class="title-pillar">
              <strong>Federalism &amp; Checks</strong>
              Allocate enumerated vs. reserved powers and balance 3 branches.
            </div>
            <div class="title-pillar">
              <strong>Floor Mediation</strong>
              Call recesses, break deadlocks, and stop outside lobbyists.
            </div>
          </div>
          <button class="btn-primary" id="start-btn" data-action="start-game">Start Convention</button>
        </div>
      </div>
    `;
      this.bindEvents();
    }
    renderGameOverScreen() {
      const snap = this.sim.getSnapshot();
      const won = snap.outcome === "ratified";
      const title = won ? "Constitution Ratified!" : "The Union Dissolved";
      const subtitle = won ? `By securing ${snap.metrics.supportingStates} states behind a workable bicameral framework on Day ${snap.day}, you forged a lasting federal republic.` : snap.outcome === "dissolved_walkout" ? "Too many rival delegations walked out of Independence Hall, breaking quorum before 9 states could ratify." : "The sweltering summer of 1787 ended in deadlock before a workable Constitution could be ratified.";
      this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-plaque end-plaque">
          <div class="title-kicker">${won ? "Philadelphia Convention Triumph" : "Convention Adjourned Without Union"}</div>
          <h1 class="title-heading">${title}</h1>
          <p class="title-subtitle">${subtitle}</p>
          <div class="end-stats">
            <div class="end-stat">
              <strong>${snap.metrics.supportingStates} / 12</strong>
              <span>States Supporting</span>
            </div>
            <div class="end-stat">
              <strong>${snap.metrics.workability}%</strong>
              <span>Workability</span>
            </div>
            <div class="end-stat">
              <strong>${snap.score}</strong>
              <span>Convention Score</span>
            </div>
          </div>
          <button class="btn-primary" data-action="restart-game">Convene Again</button>
        </div>
      </div>
    `;
      this.bindEvents();
    }
    renderCrisisBanner() {
      const crisis = this.sim.activeCrisis;
      if (!crisis) return "";
      const secs = Math.max(0, Math.ceil(crisis.timeRemaining));
      if (crisis.type === "deadlock") {
        return `
        <div class="crisis-banner">
          <div class="crisis-text">
            <strong>${this.escapeHtml(crisis.title)} (${secs}s)</strong>
            ${this.escapeHtml(crisis.description)}
          </div>
          <div class="crisis-actions">
            <button class="btn-brass btn-crimson" data-action="deadlock-leak">Leak Elite Interference</button>
            <button class="btn-brass" data-action="deadlock-trade">Trade Minor Power</button>
          </div>
        </div>
      `;
      }
      return `
      <div class="crisis-banner lobbyist">
        <div class="crisis-text">
          <strong>${this.escapeHtml(crisis.title)} (${secs}s)</strong>
          ${this.escapeHtml(crisis.description)}
        </div>
        <div class="crisis-actions">
          <button class="btn-brass btn-forest" data-action="lobbyist-bar">Bar Outside Visitors</button>
          <button class="btn-brass" data-action="lobbyist-favor">Grant Economic Favor</button>
        </div>
      </div>
    `;
    }
    renderModal() {
      if (!this.currentModal) return "";
      if (this.currentModal.kind === "draft") {
        return this.renderDraftModal(this.currentModal.tab);
      }
      if (this.currentModal.kind === "caucus") {
        return this.renderCaucusModal(this.currentModal.stateId);
      }
      return this.renderPodiumModal();
    }
    renderDraftModal(tab) {
      const m = this.sim.getMetrics();
      let body = "";
      if (tab === "representation") {
        const d = this.sim.draft;
        body = `
        <p style="margin:0 0 12px 0;font-size:14px;color:var(--ink-muted);">
          Populous states (VA, PA, MA, NY, NC, SC) demand population-based seats. Small states (NJ, DE, CT, MD, NH, GA) demand equal state votes. Blend both into a Bicameral Congress!
        </p>
        <div class="option-grid">
          <button class="choice-card ${d.chamberMode === "virginia" ? "selected" : ""}" data-chamber="virginia">
            <strong>Virginia Plan (Unicameral)</strong>
            <span>Representation strictly by population. Pleases large states; risks small-state walkouts.</span>
          </button>
          <button class="choice-card ${d.chamberMode === "new_jersey" ? "selected" : ""}" data-chamber="new_jersey">
            <strong>New Jersey Plan (Unicameral)</strong>
            <span>Equal vote per state. Protects small states; angers populous delegations.</span>
          </button>
          <button class="choice-card ${d.chamberMode === "bicameral" ? "selected" : ""}" data-chamber="bicameral">
            <strong>Bicameral Great Compromise</strong>
            <span>Two chambers: House weighted by population + Senate with equal state votes.</span>
          </button>
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <strong>House of Representatives Formula</strong>
            <span>${d.housePopWeight}% Population / ${100 - d.housePopWeight}% State Quota</span>
          </div>
          <input type="range" min="0" max="100" step="5" value="${d.housePopWeight}" data-slider="house" />
        </div>

        ${d.chamberMode === "bicameral" ? `
          <div class="slider-row">
            <div class="slider-header">
              <strong>Senate Formula</strong>
              <span>${d.senateEqualWeight}% Equal per State / ${100 - d.senateEqualWeight}% Population</span>
            </div>
            <input type="range" min="0" max="100" step="5" value="${d.senateEqualWeight}" data-slider="senate" />
          </div>
        ` : ""}
      `;
      } else if (tab === "powers") {
        const keys = Object.keys(POWER_META);
        const rows = keys.map((k) => {
          const meta = POWER_META[k];
          const cur = this.sim.draft.powers[k];
          return `
            <div class="power-row">
              <div class="power-info">
                <strong>${meta.label}</strong>
                <small>${meta.shortDesc}</small>
              </div>
              <div class="seg-group">
                <button class="seg-btn ${cur === "federal" ? "active" : ""}" data-power="${k}" data-owner="federal">Federal</button>
                <button class="seg-btn ${cur === "shared" ? "active" : ""}" data-power="${k}" data-owner="shared">Shared</button>
                <button class="seg-btn ${cur === "state" ? "active" : ""}" data-power="${k}" data-owner="state">State</button>
              </div>
            </div>
          `;
        }).join("");
        body = `
        <p style="margin:0 0 10px 0;font-size:14px;color:var(--ink-muted);">
          Allocate enumerated national powers vs. reserved state powers. Federalism Balance: <strong>${m.federalBalance}% Federal</strong> &bull; Workability: <strong>${m.workability}%</strong>.
        </p>
        <div class="power-list">${rows}</div>
      `;
      } else {
        const c = this.sim.draft.checks;
        body = `
        <div class="diagram-wrap">
          ${this.renderArchitectureSvg()}
        </div>
        <div class="checks-grid">
          <button class="check-toggle ${c.presidentialVeto ? "on" : ""}" data-check="presidentialVeto">
            <span class="check-box">${c.presidentialVeto ? "\u2713" : ""}</span>
            <div><strong>Presidential Veto &amp; 2/3 Override</strong><br/><small>Executive checks Congress; supermajority checks Executive.</small></div>
          </button>
          <button class="check-toggle ${c.judicialReview ? "on" : ""}" data-check="judicialReview">
            <span class="check-box">${c.judicialReview ? "\u2713" : ""}</span>
            <div><strong>Independent Judiciary &amp; Review</strong><br/><small>Supreme Court enforces constitutional limits across branches.</small></div>
          </button>
          <button class="check-toggle ${c.senateConfirmation ? "on" : ""}" data-check="senateConfirmation">
            <span class="check-box">${c.senateConfirmation ? "\u2713" : ""}</span>
            <div><strong>Senate Advice &amp; Impeachment</strong><br/><small>Senate confirms treaties/judges and tries impeachments.</small></div>
          </button>
          <button class="check-toggle ${c.houseRevenueOrigin ? "on" : ""}" data-check="houseRevenueOrigin">
            <span class="check-box">${c.houseRevenueOrigin ? "\u2713" : ""}</span>
            <div><strong>House Revenue Origination</strong><br/><small>Tax bills originate in the population-elected House.</small></div>
          </button>
        </div>
      `;
      }
      return `
      <div class="modal-overlay" data-overlay="backdrop">
        <div class="parchment-modal">
          <div class="modal-header">
            <div>
              <h2 class="modal-title">Draft Committee Workbench</h2>
              <div class="modal-subtitle">Supporting States: ${m.supportingStates}/9 &bull; Workability: ${m.workability}% (70%+ needed)</div>
            </div>
            <button class="modal-close" data-action="close-modal" aria-label="Close">\u2715</button>
          </div>
          <div class="modal-tabs">
            <button class="tab-btn ${tab === "representation" ? "active" : ""}" data-tab="representation">1. Representation</button>
            <button class="tab-btn ${tab === "powers" ? "active" : ""}" data-tab="powers">2. Federal vs. State Powers</button>
            <button class="tab-btn ${tab === "separation" ? "active" : ""}" data-tab="separation">3. Separation of Powers</button>
          </div>
          <div class="modal-body">${body}</div>
          <div class="modal-footer">
            <span style="font-size:13px;color:var(--ink-muted);">Changes update delegate approval immediately on the hall floor.</span>
            <div style="display:flex;gap:8px;">
              ${m.canRatify ? `<button class="btn-brass btn-forest" data-action="ratify-now">Call Ratification Vote</button>` : ""}
              <button class="btn-brass" data-action="close-modal">Return to Floor</button>
            </div>
          </div>
        </div>
      </div>
    `;
    }
    renderArchitectureSvg() {
      const d = this.sim.draft;
      const c = d.checks;
      const activeStroke = "#24583a";
      const inactiveStroke = "#bba88a";
      const chamberLabel = d.chamberMode === "bicameral" ? `House (${d.housePopWeight}% Pop) + Senate (${d.senateEqualWeight}% Eq)` : d.chamberMode === "virginia" ? "Unicameral (Virginia Pop)" : "Unicameral (NJ Equal)";
      return `
      <svg viewBox="0 0 760 215" role="img" aria-label="Constitutional Separation of Powers Architecture Diagram">
        <defs>
          <marker id="arrOn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${activeStroke}" />
          </marker>
          <marker id="arrOff" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${inactiveStroke}" />
          </marker>
        </defs>

        <!-- Branch Boxes -->
        <rect x="20" y="24" width="215" height="82" rx="8" fill="#efe0bc" stroke="#3b2014" stroke-width="2" />
        <text x="127" y="48" text-anchor="middle" font-weight="700" font-size="15" fill="#22130c">LEGISLATIVE (Congress)</text>
        <text x="127" y="68" text-anchor="middle" font-size="11.5" fill="#4f3928">${chamberLabel}</text>
        <text x="127" y="88" text-anchor="middle" font-size="11" fill="${c.houseRevenueOrigin ? activeStroke : "#8c735b"}">${c.houseRevenueOrigin ? "\u2713 House Revenue Origin" : "\u25CB Open Revenue Bills"}</text>

        <rect x="272" y="24" width="215" height="82" rx="8" fill="#efe0bc" stroke="#3b2014" stroke-width="2" />
        <text x="379" y="48" text-anchor="middle" font-weight="700" font-size="15" fill="#22130c">EXECUTIVE (President)</text>
        <text x="379" y="68" text-anchor="middle" font-size="11.5" fill="#4f3928">Enforces Laws &amp; Defense</text>
        <text x="379" y="88" text-anchor="middle" font-size="11" fill="${c.presidentialVeto ? activeStroke : "#8c735b"}">${c.presidentialVeto ? "\u2713 Veto &amp; 2/3 Override" : "\u25CB No Veto Check"}</text>

        <rect x="524" y="24" width="215" height="82" rx="8" fill="#efe0bc" stroke="#3b2014" stroke-width="2" />
        <text x="631" y="48" text-anchor="middle" font-weight="700" font-size="15" fill="#22130c">JUDICIAL (Courts)</text>
        <text x="631" y="68" text-anchor="middle" font-size="11.5" fill="#4f3928">Supreme Court &amp; Tribunals</text>
        <text x="631" y="88" text-anchor="middle" font-size="11" fill="${c.judicialReview ? activeStroke : "#8c735b"}">${c.judicialReview ? "\u2713 Judicial Review Active" : "\u25CB Advisory Courts Only"}</text>

        <!-- Check Arrows -->
        <line x1="236" y1="52" x2="270" y2="52" stroke="${c.senateConfirmation ? activeStroke : inactiveStroke}" stroke-width="2.5" marker-end="url(#${c.senateConfirmation ? "arrOn" : "arrOff"})" />
        <line x1="270" y1="78" x2="236" y2="78" stroke="${c.presidentialVeto ? activeStroke : inactiveStroke}" stroke-width="2.5" marker-end="url(#${c.presidentialVeto ? "arrOn" : "arrOff"})" />
        <line x1="488" y1="65" x2="522" y2="65" stroke="${c.judicialReview ? activeStroke : inactiveStroke}" stroke-width="2.5" marker-start="url(#${c.judicialReview ? "arrOn" : "arrOff"})" marker-end="url(#${c.judicialReview ? "arrOn" : "arrOff"})" />

        <!-- Federalism Foundation Bar -->
        <rect x="20" y="138" width="719" height="58" rx="8" fill="#e5d2ab" stroke="#8a622a" stroke-width="1.8" />
        <text x="380" y="160" text-anchor="middle" font-weight="700" font-size="13.5" fill="#22130c">
          FEDERALISM DIVISION: Enumerated National Powers vs. Reserved State Powers
        </text>
        <text x="380" y="182" text-anchor="middle" font-size="12" fill="#473322">
          Tax: ${d.powers.taxation.toUpperCase()} &bull; Commerce: ${d.powers.commerce.toUpperCase()} &bull; Defense: ${d.powers.defense.toUpperCase()} &bull; Courts: ${d.powers.courts.toUpperCase()} &bull; Elections: ${d.powers.elections.toUpperCase()}
        </text>
      </svg>
    `;
    }
    renderCaucusModal(stateId) {
      const st = this.sim.states.find((s) => s.id === stateId);
      if (!st) return "";
      const { reasons } = this.sim.evaluateStateTarget(st);
      const supports = !st.walkedOut && st.approval >= 62;
      const canCaucus = !st.walkedOut && st.caucusCooldown <= 0;
      return `
      <div class="modal-overlay" data-overlay="backdrop">
        <div class="parchment-modal compact">
          <div class="modal-header">
            <div>
              <h2 class="modal-title">${st.name} Delegation (${st.abbr})</h2>
              <div class="modal-subtitle">${st.bloc === "populous" ? "Populous State Bloc" : "Small / Equal-State Bloc"} &bull; ${st.walkedOut ? "WALKED OUT" : supports ? "Supports Ratification" : "Undecided / Opposed"}</div>
            </div>
            <button class="modal-close" data-action="close-modal" aria-label="Close">\u2715</button>
          </div>
          <div class="modal-body">
            <p style="margin:0 0 12px 0;font-size:14px;color:var(--ink-muted);">${st.preferences.profileNote}</p>
            <div class="caucus-stat-row">
              <div class="caucus-box">
                <strong>Approval: ${Math.round(st.approval)}%</strong>
                <div class="meter-track"><div class="meter-fill approval" style="width:${Math.round(st.approval)}%"></div></div>
                <small>Needs 62%+ to vote YES</small>
              </div>
              <div class="caucus-box">
                <strong>Tension: ${Math.round(st.tension)}%</strong>
                <div class="meter-track"><div class="meter-fill tension" style="width:${Math.round(st.tension)}%"></div></div>
                <small>Walks out at 100% tension</small>
              </div>
            </div>
            <strong style="display:block;margin-bottom:6px;font-size:14px;">Delegation Position on Current Draft:</strong>
            <ul class="reason-list">
              ${reasons.map((r) => `<li>${this.escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>
          <div class="modal-footer">
            <button class="btn-brass" data-action="open-draft">Edit Draft Clauses</button>
            <button class="btn-primary" data-action="caucus-pitch" data-state="${st.id}" ${canCaucus ? "" : "disabled"}>
              ${st.walkedOut ? "Delegation Absent" : canCaucus ? "Pitch Draft Notes (+7%)" : `Cooldown (${Math.ceil(st.caucusCooldown)}s)`}
            </button>
          </div>
        </div>
      </div>
    `;
    }
    renderPodiumModal() {
      const m = this.sim.getMetrics();
      const cards = this.sim.states.map((st) => {
        const yes = !st.walkedOut && st.approval >= 62;
        const cls = st.walkedOut ? "walked" : yes ? "yes" : "";
        return `
          <div class="tally-card ${cls}">
            <div class="tally-head">
              <span>${st.name}</span>
              <span class="badge ${st.bloc === "populous" ? "badge-pop" : "badge-small"}">${st.bloc === "populous" ? "Large" : "Small"}</span>
            </div>
            <div style="font-size:12.5px;margin-bottom:2px;">
              ${st.walkedOut ? '<strong style="color:var(--crimson);">WALKED OUT</strong>' : `Support: <strong>${Math.round(st.approval)}%</strong> ${yes ? "(YES)" : "(NO)"}`}
            </div>
            <div class="meter-track"><div class="meter-fill approval" style="width:${st.walkedOut ? 0 : Math.round(st.approval)}%"></div></div>
            <div style="font-size:11.5px;color:var(--ink-muted);">Tension: ${Math.round(st.tension)}%</div>
          </div>
        `;
      }).join("");
      return `
      <div class="modal-overlay" data-overlay="backdrop">
        <div class="parchment-modal">
          <div class="modal-header">
            <div>
              <h2 class="modal-title">Speaker's Podium &mdash; State Roll-Call Tally</h2>
              <div class="modal-subtitle">${m.supportingStates} / 9 States Supporting &bull; Workability ${m.workability}% &bull; ${m.activeStates} Active Delegations</div>
            </div>
            <button class="modal-close" data-action="close-modal" aria-label="Close">\u2715</button>
          </div>
          <div class="modal-body">
            <div class="tally-grid">${cards}</div>
          </div>
          <div class="modal-footer">
            <button class="btn-brass" data-action="trigger-recess" ${this.sim.recessCooldown <= 0 ? "" : "disabled"}>
              ${this.sim.recessCooldown <= 0 ? "Gavel Temporary Recess" : `Recess (${Math.ceil(this.sim.recessCooldown)}s)`}
            </button>
            <div style="display:flex;gap:8px;">
              <button class="btn-brass" data-action="close-modal">Close</button>
              <button class="btn-primary" data-action="ratify-now" ${m.canRatify ? "" : "disabled"}>
                ${m.canRatify ? "Gavel Ratification Vote!" : "Need 9 States & 70% Workability"}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    }
    bindEvents() {
      this.root.querySelectorAll("[data-action]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          this.sound.unlockAndStartBgm();
          const act = el.dataset.action;
          if (act === "start-game" || act === "restart-game") {
            this.sound.play("gavel");
            this.currentModal = null;
            this.sim.reset(true);
            this.render();
          } else if (act === "open-draft") {
            this.sound.play("quill");
            this.openModal({ kind: "draft", tab: "representation" });
          } else if (act === "open-podium") {
            this.sound.play("gavel");
            this.openModal({ kind: "podium" });
          } else if (act === "close-modal") {
            this.sound.play("click");
            this.closeModal();
          } else if (act === "toggle-mute") {
            this.sound.toggleMute();
            this.render();
          } else if (act === "trigger-recess") {
            const res = this.sim.triggerRecess();
            if (res.ok) this.sound.play("recess_bell");
            this.render();
          } else if (act === "ratify-now") {
            const res = this.sim.callRatificationVote();
            if (res.ok) {
              this.currentModal = null;
              this.sound.play("fanfare");
            } else {
              this.sound.play("warning");
            }
            this.render();
          } else if (act === "caucus-pitch" && el.dataset.state) {
            const res = this.sim.caucusWithState(el.dataset.state);
            this.sound.play(res.ok ? "quill" : "click");
            this.render();
          } else if (act === "deadlock-leak") {
            this.sim.resolveDeadlock("leak_press");
            this.sound.play("murmur");
            this.render();
          } else if (act === "deadlock-trade") {
            this.sim.resolveDeadlock("trade_power");
            this.sound.play("quill");
            this.render();
          } else if (act === "lobbyist-bar") {
            this.sim.resolveLobbyist("bar_visitors");
            this.sound.play("gavel");
            this.render();
          } else if (act === "lobbyist-favor") {
            this.sim.resolveLobbyist("grant_favor");
            this.sound.play("quill");
            this.render();
          }
        });
      });
      const backdrop = this.root.querySelector('[data-overlay="backdrop"]');
      backdrop?.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          this.sound.play("click");
          this.closeModal();
        }
      });
      this.root.querySelectorAll("[data-tab]").forEach((el) => {
        el.addEventListener("click", () => {
          this.sound.play("click");
          const tab = el.dataset.tab;
          this.currentModal = { kind: "draft", tab };
          this.render();
        });
      });
      this.root.querySelectorAll("[data-chamber]").forEach((el) => {
        el.addEventListener("click", () => {
          this.sound.play("quill");
          this.sim.setChamberMode(el.dataset.chamber);
          this.render();
        });
      });
      this.root.querySelectorAll("[data-slider]").forEach((input) => {
        input.addEventListener("input", () => {
          const val = Number(input.value);
          if (input.dataset.slider === "house") this.sim.setHousePopWeight(val);
          else this.sim.setSenateEqualWeight(val);
          this.render();
        });
      });
      this.root.querySelectorAll("[data-power]").forEach((el) => {
        el.addEventListener("click", () => {
          this.sound.play("quill");
          this.sim.setPowerOwner(el.dataset.power, el.dataset.owner);
          this.render();
        });
      });
      this.root.querySelectorAll("[data-check]").forEach((el) => {
        el.addEventListener("click", () => {
          this.sound.play("click");
          this.sim.toggleCheck(el.dataset.check);
          this.render();
        });
      });
    }
    escapeHtml(str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new ConstitutionSim();
    const sound = new SoundController();
    void sound.preload();
    const uiLayer = document.getElementById("ui-layer");
    if (!uiLayer) throw new Error("Missing #ui-layer");
    const overlay = new OverlayUI(uiLayer, sim, sound);
    const hallScene = new HallScene();
    hallScene.configure({
      sim,
      onStateChanged: () => overlay.render(),
      onOpenModal: (modal) => overlay.openModal(modal),
      onPlaySfx: (key) => sound.play(key),
      onFirstGesture: () => sound.unlockAndStartBgm(),
      onSceneReady: () => overlay.setSceneReady(true),
      isModalOpen: () => overlay.currentModal !== null
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "phaser-container",
      backgroundColor: "#1a0f0a",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [hallScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const handle = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const stepDt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(stepDt);
        }
        overlay.render();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startNewGame() {
        sound.unlockAndStartBgm();
        overlay.closeModal();
        sim.reset(true);
        overlay.render();
      },
      openDraft(tab = "representation") {
        overlay.openModal({ kind: "draft", tab });
      },
      openCaucus(stateId) {
        overlay.openModal({ kind: "caucus", stateId });
      },
      openPodium() {
        overlay.openModal({ kind: "podium" });
      },
      closeModal() {
        overlay.closeModal();
      },
      callRatificationVote() {
        sim.callRatificationVote();
        overlay.render();
      },
      triggerRecess() {
        sim.triggerRecess();
        overlay.render();
      }
    };
    window.game = handle;
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.currentModal) {
        sound.play("click");
        overlay.closeModal();
      }
    });
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUUxek5saS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8vc291bmRDb250cm9sbGVyLnRzIiwgIi4uL3NyYy9zY2VuZXMvSGFsbFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2NvbnZlbnRpb25EYXRhLnRzIiwgIi4uL3NyYy9zaW0vY29uc3RpdHV0aW9uU2ltLnRzIiwgIi4uL3NyYy91aS9PdmVybGF5VUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpby9zb3VuZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgSGFsbFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvSGFsbFNjZW5lJztcbmltcG9ydCB7IENvbnN0aXR1dGlvblNpbSB9IGZyb20gJy4vc2ltL2NvbnN0aXR1dGlvblNpbSc7XG5pbXBvcnQgeyBPdmVybGF5VUkgfSBmcm9tICcuL3VpL092ZXJsYXlVSSc7XG5pbXBvcnQgeyBHYW1lSGFuZGxlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gRW5zdXJlIG9mZmxpbmUgU3BlY3RyYWwgZm9udHMgYXJlIHJlYWR5IGJlZm9yZSBkcmF3aW5nIENhbnZhcy9ET00gdGV4dFxuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmUgZm9udCByZWFkaW5lc3MgZXJyb3JzXG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgQ29uc3RpdHV0aW9uU2ltKCk7XG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuICB2b2lkIHNvdW5kLnByZWxvYWQoKTtcblxuICBjb25zdCB1aUxheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLWxheWVyJyk7XG4gIGlmICghdWlMYXllcikgdGhyb3cgbmV3IEVycm9yKCdNaXNzaW5nICN1aS1sYXllcicpO1xuICBjb25zdCBvdmVybGF5ID0gbmV3IE92ZXJsYXlVSSh1aUxheWVyLCBzaW0sIHNvdW5kKTtcblxuICBjb25zdCBoYWxsU2NlbmUgPSBuZXcgSGFsbFNjZW5lKCk7XG4gIGhhbGxTY2VuZS5jb25maWd1cmUoe1xuICAgIHNpbSxcbiAgICBvblN0YXRlQ2hhbmdlZDogKCkgPT4gb3ZlcmxheS5yZW5kZXIoKSxcbiAgICBvbk9wZW5Nb2RhbDogKG1vZGFsKSA9PiBvdmVybGF5Lm9wZW5Nb2RhbChtb2RhbCksXG4gICAgb25QbGF5U2Z4OiAoa2V5KSA9PiBzb3VuZC5wbGF5KGtleSksXG4gICAgb25GaXJzdEdlc3R1cmU6ICgpID0+IHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCksXG4gICAgb25TY2VuZVJlYWR5OiAoKSA9PiBvdmVybGF5LnNldFNjZW5lUmVhZHkodHJ1ZSksXG4gICAgaXNNb2RhbE9wZW46ICgpID0+IG92ZXJsYXkuY3VycmVudE1vZGFsICE9PSBudWxsLFxuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdwaGFzZXItY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWEwZjBhJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgfSxcbiAgICBzY2VuZTogW2hhbGxTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgc3RhdGUgaW5zcGVjdGlvblxuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IHN0ZXBEdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChzdGVwRHQpO1xuICAgICAgfVxuICAgICAgb3ZlcmxheS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnROZXdHYW1lKCkge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIG92ZXJsYXkuY2xvc2VNb2RhbCgpO1xuICAgICAgc2ltLnJlc2V0KHRydWUpO1xuICAgICAgb3ZlcmxheS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIG9wZW5EcmFmdCh0YWIgPSAncmVwcmVzZW50YXRpb24nKSB7XG4gICAgICBvdmVybGF5Lm9wZW5Nb2RhbCh7IGtpbmQ6ICdkcmFmdCcsIHRhYiB9KTtcbiAgICB9LFxuICAgIG9wZW5DYXVjdXMoc3RhdGVJZDogc3RyaW5nKSB7XG4gICAgICBvdmVybGF5Lm9wZW5Nb2RhbCh7IGtpbmQ6ICdjYXVjdXMnLCBzdGF0ZUlkIH0pO1xuICAgIH0sXG4gICAgb3BlblBvZGl1bSgpIHtcbiAgICAgIG92ZXJsYXkub3Blbk1vZGFsKHsga2luZDogJ3BvZGl1bScgfSk7XG4gICAgfSxcbiAgICBjbG9zZU1vZGFsKCkge1xuICAgICAgb3ZlcmxheS5jbG9zZU1vZGFsKCk7XG4gICAgfSxcbiAgICBjYWxsUmF0aWZpY2F0aW9uVm90ZSgpIHtcbiAgICAgIHNpbS5jYWxsUmF0aWZpY2F0aW9uVm90ZSgpO1xuICAgICAgb3ZlcmxheS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIHRyaWdnZXJSZWNlc3MoKSB7XG4gICAgICBzaW0udHJpZ2dlclJlY2VzcygpO1xuICAgICAgb3ZlcmxheS5yZW5kZXIoKTtcbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xuXG4gIC8vIEVzY2FwZSBrZXkgY2xvc2VzIG9wZW4gbW9kYWxcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgJiYgb3ZlcmxheS5jdXJyZW50TW9kYWwpIHtcbiAgICAgIHNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICBvdmVybGF5LmNsb3NlTW9kYWwoKTtcbiAgICB9XG4gIH0pO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnZ2F2ZWwnXG4gIHwgJ3F1aWxsJ1xuICB8ICdyZWNlc3NfYmVsbCdcbiAgfCAnbXVybXVyJ1xuICB8ICdmYW5mYXJlJ1xuICB8ICd3YXJuaW5nJ1xuICB8ICdjbGljayc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2ZvcmdlX3VuaW9uXzE3ODdfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtX2hhbGw6ICdhc3NldHMvYXVkaW8vYmdtX2hhbGwubXAzJyxcbiAgICAgIGdhdmVsOiAnYXNzZXRzL2F1ZGlvL3NmeF9nYXZlbC53YXYnLFxuICAgICAgcXVpbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3F1aWxsLndhdicsXG4gICAgICByZWNlc3NfYmVsbDogJ2Fzc2V0cy9hdWRpby9zZnhfcmVjZXNzX2JlbGwud2F2JyxcbiAgICAgIG11cm11cjogJ2Fzc2V0cy9hdWRpby9zZnhfbXVybXVyLndhdicsXG4gICAgICBmYW5mYXJlOiAnYXNzZXRzL2F1ZGlvL3NmeF9mYW5mYXJlLndhdicsXG4gICAgICB3YXJuaW5nOiAnYXNzZXRzL2F1ZGlvL3NmeF93YXJuaW5nLndhdicsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ21faGFsbCcsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjMyLCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheShrZXk6IFNmeEtleSwgdm9sdW1lID0gMC43Mik6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgSEFMTF9IRUlHSFQsIEhBTExfV0lEVEgsIExBTkRNQVJLUyB9IGZyb20gJy4uL2RhdGEvY29udmVudGlvbkRhdGEnO1xuaW1wb3J0IHsgQ29uc3RpdHV0aW9uU2ltIH0gZnJvbSAnLi4vc2ltL2NvbnN0aXR1dGlvblNpbSc7XG5pbXBvcnQgeyBNb2RhbFR5cGUsIFN0YXRlRGVsZWdhdGlvbiB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEFuaW1NZXRhIHtcbiAgb3JpZ2luOiBbbnVtYmVyLCBudW1iZXJdO1xuICBjeWNsZVNlY29uZHM/OiBudW1iZXI7XG4gIHN0cmlkZUhlaWdodHM/OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBEZXNrVmlzdWFsIHtcbiAgc3RhdGVJZDogc3RyaW5nO1xuICBkZXNrOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGRlbGVnYXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBjYW5kbGVIYWxvOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBiYWRnZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0dXNCYXJGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICB0ZW5zaW9uUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBIYWxsU2NlbmVDYWxsYmFja3Mge1xuICBzaW06IENvbnN0aXR1dGlvblNpbTtcbiAgb25TdGF0ZUNoYW5nZWQ6ICgpID0+IHZvaWQ7XG4gIG9uT3Blbk1vZGFsOiAobW9kYWw6IE1vZGFsVHlwZSkgPT4gdm9pZDtcbiAgb25QbGF5U2Z4OiAoXG4gICAga2V5OiAnZ2F2ZWwnIHwgJ3F1aWxsJyB8ICdyZWNlc3NfYmVsbCcgfCAnbXVybXVyJyB8ICdmYW5mYXJlJyB8ICd3YXJuaW5nJyB8ICdjbGljaydcbiAgKSA9PiB2b2lkO1xuICBvbkZpcnN0R2VzdHVyZTogKCkgPT4gdm9pZDtcbiAgb25TY2VuZVJlYWR5OiAoKSA9PiB2b2lkO1xuICBpc01vZGFsT3BlbjogKCkgPT4gYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIEhhbGxTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgY2IhOiBIYWxsU2NlbmVDYWxsYmFja3M7XG5cbiAgcHJpdmF0ZSBtZWRpYXRvciE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgbWVkaWF0b3JTaGFkb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgcHJpdmF0ZSBsb2JieWlzdFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgbG9iYnlpc3RTaGFkb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgcHJpdmF0ZSBsb2JieWlzdExhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBkZXNrczogTWFwPHN0cmluZywgRGVza1Zpc3VhbD4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgYW1iaWVudENhbmRsZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmNbXSA9IFtdO1xuICBwcml2YXRlIGludGVyYWN0UHJvbXB0ITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBpbnRlcmFjdFByb21wdFRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIHRhcmdldFBvaW50OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBhY3Rpb24/OiAoKSA9PiB2b2lkIH0gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtb3ZlTWFya2VyITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcblxuICBwcml2YXRlIGN1cnNvcnM/OiBQaGFzZXIuVHlwZXMuSW5wdXQuS2V5Ym9hcmQuQ3Vyc29yS2V5cztcbiAgcHJpdmF0ZSB3YXNkPzoge1xuICAgIFc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgQTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBTOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgRTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBTUEFDRTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgfTtcblxuICBwcml2YXRlIGFuaW1NZXRhOiBSZWNvcmQ8c3RyaW5nLCBBbmltTWV0YT4gPSB7fTtcbiAgcHJpdmF0ZSBjdXJyZW50TWVkaWF0b3JBbmltOiAnbWVkaWF0b3JfaWRsZScgfCAnbWVkaWF0b3Jfd2FsaycgPSAnbWVkaWF0b3JfaWRsZSc7XG4gIHByaXZhdGUgY3VycmVudExvYmJ5aXN0QW5pbTogJ2xvYmJ5aXN0X2lkbGUnIHwgJ2xvYmJ5aXN0X3dhbGsnID0gJ2xvYmJ5aXN0X2lkbGUnO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHVpU3luY0FjY3VtID0gMDtcbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdIYWxsU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGNvbmZpZ3VyZShjYWxsYmFja3M6IEhhbGxTY2VuZUNhbGxiYWNrcyk6IHZvaWQge1xuICAgIHRoaXMuY2IgPSBjYWxsYmFja3M7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hhbGxfZmxvb3InLCAnYXNzZXRzL2JhY2tncm91bmRzL2hhbGxfZmxvb3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkZXNrX21haG9nYW55JywgJ2Fzc2V0cy9zcHJpdGVzL2Rlc2tfbWFob2dhbnkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwb2RpdW1fc3BlYWtlcicsICdhc3NldHMvc3ByaXRlcy9wb2RpdW1fc3BlYWtlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2RyYWZ0X3RhYmxlJywgJ2Fzc2V0cy9zcHJpdGVzL2RyYWZ0X3RhYmxlLnBuZycpO1xuXG4gICAgLy8gTG9hZCB2aWRlby1hbmltYXRlZCBjaGFyYWN0ZXIgZnJhbWUgcGFja3NcbiAgICB0aGlzLmxvYWQucGFjaygnbWVkaWF0b3JfaWRsZV9wYWNrJywgJ2Fzc2V0cy9tZWRpYXRvcl9pZGxlL3BhY2suanNvbicpO1xuICAgIHRoaXMubG9hZC5wYWNrKCdtZWRpYXRvcl93YWxrX3BhY2snLCAnYXNzZXRzL21lZGlhdG9yX3dhbGsvcGFjay5qc29uJyk7XG4gICAgdGhpcy5sb2FkLnBhY2soJ2RlbGVnYXRlX3BvcHVsb3VzX2lkbGVfcGFjaycsICdhc3NldHMvZGVsZWdhdGVfcG9wdWxvdXNfaWRsZS9wYWNrLmpzb24nKTtcbiAgICB0aGlzLmxvYWQucGFjaygnZGVsZWdhdGVfc21hbGxfaWRsZV9wYWNrJywgJ2Fzc2V0cy9kZWxlZ2F0ZV9zbWFsbF9pZGxlL3BhY2suanNvbicpO1xuICAgIHRoaXMubG9hZC5wYWNrKCdsb2JieWlzdF9pZGxlX3BhY2snLCAnYXNzZXRzL2xvYmJ5aXN0X2lkbGUvcGFjay5qc29uJyk7XG4gICAgdGhpcy5sb2FkLnBhY2soJ2xvYmJ5aXN0X3dhbGtfcGFjaycsICdhc3NldHMvbG9iYnlpc3Rfd2Fsay9wYWNrLmpzb24nKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5kZXNrcy5jbGVhcigpO1xuICAgIHRoaXMuYW1iaWVudENhbmRsZXMgPSBbXTtcbiAgICB0aGlzLnRhcmdldFBvaW50ID0gbnVsbDtcbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICAgIHRoaXMudWlTeW5jQWNjdW0gPSAwO1xuXG4gICAgLy8gUGFyc2UgYW5pbWF0aW9uIG9yaWdpbnMgJiBnYWl0IG1ldGFkYXRhIGZyb20gYW5pbWF0aW9uLmpzb25cbiAgICBjb25zdCBhbmltTmFtZXMgPSBbXG4gICAgICAnbWVkaWF0b3JfaWRsZScsXG4gICAgICAnbWVkaWF0b3Jfd2FsaycsXG4gICAgICAnZGVsZWdhdGVfcG9wdWxvdXNfaWRsZScsXG4gICAgICAnZGVsZWdhdGVfc21hbGxfaWRsZScsXG4gICAgICAnbG9iYnlpc3RfaWRsZScsXG4gICAgICAnbG9iYnlpc3Rfd2FsaycsXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBhbmltTmFtZXMpIHtcbiAgICAgIGNvbnN0IGpzb24gPSB0aGlzLmNhY2hlLmpzb24uZ2V0KGAke2tleX1fX2FuaW1zYCkgYXNcbiAgICAgICAgfCB7IG9yaWdpbj86IFtudW1iZXIsIG51bWJlcl07IGN5Y2xlU2Vjb25kcz86IG51bWJlcjsgc3RyaWRlSGVpZ2h0cz86IG51bWJlciB9XG4gICAgICAgIHwgdW5kZWZpbmVkO1xuICAgICAgdGhpcy5hbmltTWV0YVtrZXldID0ge1xuICAgICAgICBvcmlnaW46IGpzb24/Lm9yaWdpbiA/PyBbMC41LCAwLjk4XSxcbiAgICAgICAgY3ljbGVTZWNvbmRzOiBqc29uPy5jeWNsZVNlY29uZHMsXG4gICAgICAgIHN0cmlkZUhlaWdodHM6IGpzb24/LnN0cmlkZUhlaWdodHMsXG4gICAgICB9O1xuICAgIH1cblxuICAgIC8vIDEuIEJhY2tncm91bmQgSGFsbCBGbG9vclxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoSEFMTF9XSURUSCAvIDIsIEhBTExfSEVJR0hUIC8gMiwgJ2hhbGxfZmxvb3InKTtcbiAgICBiZy5zZXREaXNwbGF5U2l6ZShIQUxMX1dJRFRILCBIQUxMX0hFSUdIVCk7XG4gICAgYmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBjYW5kbGVsaWdodCBnbG93IGhhbG9zIGFsb25nIHdhbGwgc2NvbmNlc1xuICAgIGNvbnN0IHNjb25jZVBvc2l0aW9ucyA9IFtcbiAgICAgIFsxMjUsIDUxNV0sXG4gICAgICBbMzU1LCAzNDVdLFxuICAgICAgWzUzMCwgMjE1XSxcbiAgICAgIFs3NTUsIDExNV0sXG4gICAgICBbMTMwMCwgMTE1XSxcbiAgICAgIFsxNTIwLCAyMTVdLFxuICAgICAgWzE3MDAsIDM0NV0sXG4gICAgICBbMTkyNSwgNTE1XSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgW3N4LCBzeV0gb2Ygc2NvbmNlUG9zaXRpb25zKSB7XG4gICAgICBjb25zdCBoYWxvID0gdGhpcy5hZGQuY2lyY2xlKHN4LCBzeSwgNjgsIDB4ZmZiODRkLCAwLjEzKTtcbiAgICAgIGhhbG8uc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERCk7XG4gICAgICBoYWxvLnNldERlcHRoKDIwMDApO1xuICAgICAgdGhpcy5hbWJpZW50Q2FuZGxlcy5wdXNoKGhhbG8pO1xuICAgIH1cblxuICAgIC8vIDIuIFNwZWFrZXIncyBQb2RpdW0gKG9uIHJhaXNlZCBjZW50ZXIgZGFpcylcbiAgICBjb25zdCBwb2RpdW0gPSB0aGlzLmFkZC5pbWFnZShMQU5ETUFSS1MucG9kaXVtLngsIExBTkRNQVJLUy5wb2RpdW0ueSwgJ3BvZGl1bV9zcGVha2VyJyk7XG4gICAgcG9kaXVtLnNldFNjYWxlKDAuNDYpO1xuICAgIHBvZGl1bS5zZXRPcmlnaW4oMC41LCAwLjgpO1xuICAgIHBvZGl1bS5zZXREZXB0aChMQU5ETUFSS1MucG9kaXVtLnkpO1xuICAgIHBvZGl1bS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgcG9kaXVtLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMud2Fsa1RvQW5kSW50ZXJhY3QoTEFORE1BUktTLnBvZGl1bS54LCBMQU5ETUFSS1MucG9kaXVtLnkgKyA2OCwgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblBsYXlTZngoJ2dhdmVsJyk7XG4gICAgICB0aGlzLmNiLm9uT3Blbk1vZGFsKHsga2luZDogJ3BvZGl1bScgfSk7XG4gICAgfSkpO1xuXG4gICAgdGhpcy5jcmVhdGVMYW5kbWFya0xhYmVsKExBTkRNQVJLUy5wb2RpdW0ueCwgTEFORE1BUktTLnBvZGl1bS55IC0gODQsIFwiU3BlYWtlcidzIFBvZGl1bSAoUm9sbCBDYWxsKVwiKTtcblxuICAgIC8vIDMuIERyYWZ0IENvbW1pdHRlZSBUYWJsZSAoQ2VudGVyIEFpc2xlKVxuICAgIGNvbnN0IGRyYWZ0VGFibGUgPSB0aGlzLmFkZC5pbWFnZShMQU5ETUFSS1MuZHJhZnRUYWJsZS54LCBMQU5ETUFSS1MuZHJhZnRUYWJsZS55LCAnZHJhZnRfdGFibGUnKTtcbiAgICBkcmFmdFRhYmxlLnNldFNjYWxlKDAuNTIpO1xuICAgIGRyYWZ0VGFibGUuc2V0T3JpZ2luKDAuNSwgMC42NSk7XG4gICAgZHJhZnRUYWJsZS5zZXREZXB0aChMQU5ETUFSS1MuZHJhZnRUYWJsZS55KTtcbiAgICBkcmFmdFRhYmxlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBkcmFmdFRhYmxlLm9uKCdwb2ludGVyZG93bicsICgpID0+XG4gICAgICB0aGlzLndhbGtUb0FuZEludGVyYWN0KExBTkRNQVJLUy5kcmFmdFRhYmxlLngsIExBTkRNQVJLUy5kcmFmdFRhYmxlLnkgLSA3OCwgKCkgPT4ge1xuICAgICAgICB0aGlzLmNiLm9uUGxheVNmeCgncXVpbGwnKTtcbiAgICAgICAgdGhpcy5jYi5vbk9wZW5Nb2RhbCh7IGtpbmQ6ICdkcmFmdCcsIHRhYjogJ3JlcHJlc2VudGF0aW9uJyB9KTtcbiAgICAgIH0pXG4gICAgKTtcblxuICAgIGNvbnN0IGRyYWZ0Q2FuZGxlID0gdGhpcy5hZGQuY2lyY2xlKExBTkRNQVJLUy5kcmFmdFRhYmxlLnggKyAyOCwgTEFORE1BUktTLmRyYWZ0VGFibGUueSAtIDI2LCA3MCwgMHhmZmM2NjYsIDAuMTYpO1xuICAgIGRyYWZ0Q2FuZGxlLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpO1xuICAgIGRyYWZ0Q2FuZGxlLnNldERlcHRoKDIwMDApO1xuICAgIHRoaXMuYW1iaWVudENhbmRsZXMucHVzaChkcmFmdENhbmRsZSk7XG5cbiAgICB0aGlzLmNyZWF0ZUxhbmRtYXJrTGFiZWwoTEFORE1BUktTLmRyYWZ0VGFibGUueCwgTEFORE1BUktTLmRyYWZ0VGFibGUueSArIDYyLCAnRHJhZnQgQ29tbWl0dGVlIFRhYmxlJyk7XG5cbiAgICAvLyA0LiBUd2VsdmUgU3RhdGUgRGVsZWdhdGlvbiBEZXNrcyAmIEFuaW1hdGVkIERlbGVnYXRlc1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5jYi5zaW0uc3RhdGVzKSB7XG4gICAgICB0aGlzLmNyZWF0ZVN0YXRlRGVzayhzdCk7XG4gICAgfVxuXG4gICAgLy8gNS4gV2FsayBkZXN0aW5hdGlvbiByaW5nXG4gICAgdGhpcy5tb3ZlTWFya2VyID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE4LCAweGU4YmU2YiwgMC4yOCk7XG4gICAgdGhpcy5tb3ZlTWFya2VyLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhlOGJlNmIsIDAuOSk7XG4gICAgdGhpcy5tb3ZlTWFya2VyLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMubW92ZU1hcmtlci5zZXREZXB0aCgxNSk7XG5cbiAgICAvLyA2LiBQbGF5ZXIgTWVkaWF0b3IgKEFuaW1hdGVkKVxuICAgIGNvbnN0IHN0YXJ0WCA9IHRoaXMuY2Iuc2ltLnBsYXllclBvcy54O1xuICAgIGNvbnN0IHN0YXJ0WSA9IHRoaXMuY2Iuc2ltLnBsYXllclBvcy55O1xuICAgIHRoaXMubWVkaWF0b3JTaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKHN0YXJ0WCwgc3RhcnRZICsgMiwgNDYsIDE2LCAweDE2MGEwNCwgMC40Mik7XG4gICAgdGhpcy5tZWRpYXRvclNoYWRvdy5zZXREZXB0aChzdGFydFkgLSAxKTtcblxuICAgIHRoaXMubWVkaWF0b3IgPSB0aGlzLmFkZC5zcHJpdGUoc3RhcnRYLCBzdGFydFksICdtZWRpYXRvcl9pZGxlX19mMDAwJyk7XG4gICAgdGhpcy5hcHBseUFuaW1PcmlnaW4odGhpcy5tZWRpYXRvciwgJ21lZGlhdG9yX2lkbGUnKTtcbiAgICB0aGlzLm1lZGlhdG9yLnBsYXkoJ21lZGlhdG9yX2lkbGUnKTtcbiAgICB0aGlzLm1lZGlhdG9yLnNldERlcHRoKHN0YXJ0WSk7XG5cbiAgICAvLyA3LiBSb2FtaW5nIE91dHNpZGUgTG9iYnlpc3QgKEhpZGRlbiB1bnRpbCBsb2JieWlzdCBjcmlzaXMgYWN0aXZhdGVzKVxuICAgIHRoaXMubG9iYnlpc3RTaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKExBTkRNQVJLUy5lbnRyYW5jZS54LCBMQU5ETUFSS1MuZW50cmFuY2UueSwgNDQsIDE2LCAweDE2MGEwNCwgMC40KTtcbiAgICB0aGlzLmxvYmJ5aXN0U2hhZG93LnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5sb2JieWlzdFNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZShMQU5ETUFSS1MuZW50cmFuY2UueCwgTEFORE1BUktTLmVudHJhbmNlLnksICdsb2JieWlzdF9pZGxlX19mMDAwJyk7XG4gICAgdGhpcy5hcHBseUFuaW1PcmlnaW4odGhpcy5sb2JieWlzdFNwcml0ZSwgJ2xvYmJ5aXN0X2lkbGUnKTtcbiAgICB0aGlzLmxvYmJ5aXN0U3ByaXRlLnBsYXkoJ2xvYmJ5aXN0X2lkbGUnKTtcbiAgICB0aGlzLmxvYmJ5aXN0U3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMubG9iYnlpc3RTcHJpdGUuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMubG9iYnlpc3RTcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuY2Iuc2ltLmFjdGl2ZUNyaXNpcz8udHlwZSA9PT0gJ2xvYmJ5aXN0Jykge1xuICAgICAgICB0aGlzLndhbGtUb0FuZEludGVyYWN0KHRoaXMubG9iYnlpc3RTcHJpdGUueCwgdGhpcy5sb2JieWlzdFNwcml0ZS55ICsgMjQsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmNiLm9uUGxheVNmeCgnbXVybXVyJyk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5sb2JieWlzdExhYmVsID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnT1VUU0lERSBMT0JCWUlTVCcsIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgY29sb3I6ICcjZmZkOThhJyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyMyMjEzMGNlNicsXG4gICAgICBwYWRkaW5nOiB7IHg6IDcsIHk6IDMgfSxcbiAgICB9KTtcbiAgICB0aGlzLmxvYmJ5aXN0TGFiZWwuc2V0T3JpZ2luKDAuNSwgMSk7XG4gICAgdGhpcy5sb2JieWlzdExhYmVsLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMubG9iYnlpc3RMYWJlbC5zZXREZXB0aCgyMTAwKTtcblxuICAgIC8vIDguIFByb3hpbWl0eSBJbnRlcmFjdCBQcm9tcHRcbiAgICBjb25zdCBwcm9tcHRCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCAyMjAsIDMwLCAweDIyMTMwYywgMC45Mikuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGM5OWE0NSk7XG4gICAgdGhpcy5pbnRlcmFjdFByb21wdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1ByZXNzIEUgdG8gSW50ZXJhY3QnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjhlY2QyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5pbnRlcmFjdFByb21wdCA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwLCBbcHJvbXB0QmcsIHRoaXMuaW50ZXJhY3RQcm9tcHRUZXh0XSk7XG4gICAgdGhpcy5pbnRlcmFjdFByb21wdC5zZXREZXB0aCgyMjAwKTtcbiAgICB0aGlzLmludGVyYWN0UHJvbXB0LnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gOS4gRmxvb3IgY2xpY2stdG8td2FsayAoZm9yIGVtcHR5IGZsb29yIHRhcHMpXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIHRoaXMuY2Iub25GaXJzdEdlc3R1cmUoKTtcbiAgICAgIGlmICh0aGlzLmNiLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmNiLmlzTW9kYWxPcGVuKCkpIHJldHVybjtcbiAgICAgIGlmIChjdXJyZW50bHlPdmVyLmxlbmd0aCA+IDApIHJldHVybjtcbiAgICAgIGNvbnN0IHdvcmxkUHQgPSB0aGlzLmNhbWVyYXMubWFpbi5nZXRXb3JsZFBvaW50KHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgIGNvbnN0IGNsYW1wZWRYID0gUGhhc2VyLk1hdGguQ2xhbXAod29ybGRQdC54LCAyMjAsIEhBTExfV0lEVEggLSAyMjApO1xuICAgICAgY29uc3QgY2xhbXBlZFkgPSBQaGFzZXIuTWF0aC5DbGFtcCh3b3JsZFB0LnksIDM4NSwgSEFMTF9IRUlHSFQgLSA2MCk7XG4gICAgICB0aGlzLnRhcmdldFBvaW50ID0geyB4OiBjbGFtcGVkWCwgeTogY2xhbXBlZFkgfTtcbiAgICAgIHRoaXMubW92ZU1hcmtlci5zZXRQb3NpdGlvbihjbGFtcGVkWCwgY2xhbXBlZFkpO1xuICAgICAgdGhpcy5tb3ZlTWFya2VyLnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICAvLyAxMC4gS2V5Ym9hcmQgQ29udHJvbHNcbiAgICBpZiAodGhpcy5pbnB1dC5rZXlib2FyZCkge1xuICAgICAgdGhpcy5jdXJzb3JzID0gdGhpcy5pbnB1dC5rZXlib2FyZC5jcmVhdGVDdXJzb3JLZXlzKCk7XG4gICAgICB0aGlzLndhc2QgPSB7XG4gICAgICAgIFc6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XKSxcbiAgICAgICAgQTogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkEpLFxuICAgICAgICBTOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUyksXG4gICAgICAgIEQ6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5EKSxcbiAgICAgICAgRTogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkUpLFxuICAgICAgICBTUEFDRTogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgLy8gMTEuIFJlc3BvbnNpdmUgQ2FtZXJhIEZyYW1pbmdcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCb3VuZHMoMCwgMCwgSEFMTF9XSURUSCwgSEFMTF9IRUlHSFQpO1xuICAgIHRoaXMuYXBwbHlDYW1lcmFMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMuYXBwbHlDYW1lcmFMYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJvdW5kUmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIpO1xuICAgICAgICB0aGlzLmJvdW5kUmVzaXplSGFuZGxlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuY2Iub25TY2VuZVJlYWR5KCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUxhbmRtYXJrTGFiZWwoeDogbnVtYmVyLCB5OiBudW1iZXIsIGxhYmVsOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZC50ZXh0KHgsIHksIGxhYmVsLCB7XG4gICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIGNvbG9yOiAnI2Y4ZWNkMicsXG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjIxMzBjZDknLFxuICAgICAgcGFkZGluZzogeyB4OiA5LCB5OiA0IH0sXG4gICAgfSk7XG4gICAgdHh0LnNldE9yaWdpbigwLjUpO1xuICAgIHR4dC5zZXREZXB0aCgxOTUwKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU3RhdGVEZXNrKHN0OiBTdGF0ZURlbGVnYXRpb24pOiB2b2lkIHtcbiAgICBjb25zdCBkZXNrID0gdGhpcy5hZGQuaW1hZ2Uoc3QuZGVza1gsIHN0LmRlc2tZLCAnZGVza19tYWhvZ2FueScpO1xuICAgIGRlc2suc2V0U2NhbGUoMC40Nik7XG4gICAgZGVzay5zZXRPcmlnaW4oMC41LCAwLjcyKTtcbiAgICBkZXNrLnNldERlcHRoKHN0LmRlc2tZKTtcbiAgICBkZXNrLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIGNvbnN0IGFuaW1LZXkgPSBzdC5ibG9jID09PSAncG9wdWxvdXMnID8gJ2RlbGVnYXRlX3BvcHVsb3VzX2lkbGUnIDogJ2RlbGVnYXRlX3NtYWxsX2lkbGUnO1xuICAgIGNvbnN0IGRlbGVnYXRlID0gdGhpcy5hZGQuc3ByaXRlKHN0LmRlc2tYLCBzdC5kZXNrWSAtIDE0LCBgJHthbmltS2V5fV9fZjAwMGApO1xuICAgIHRoaXMuYXBwbHlBbmltT3JpZ2luKGRlbGVnYXRlLCBhbmltS2V5KTtcbiAgICBkZWxlZ2F0ZS5wbGF5KGFuaW1LZXkpO1xuICAgIGRlbGVnYXRlLnNldERlcHRoKHN0LmRlc2tZIC0gNik7XG4gICAgLy8gT2Zmc2V0IGluaXRpYWwgZnJhbWUgc2xpZ2h0bHkgc28gZGVsZWdhdGVzIGFyZW4ndCBzeW5jZWQgaWRlbnRpY2FsbHlcbiAgICBkZWxlZ2F0ZS5hbmltcy5zZXRQcm9ncmVzcyhNYXRoLnJhbmRvbSgpKTtcbiAgICBkZWxlZ2F0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBjb25zdCBvbkNsaWNrRGVzayA9ICgpID0+IHtcbiAgICAgIGNvbnN0IHN0YW5kWCA9IHN0LmJsb2MgPT09ICdwb3B1bG91cycgPyBzdC5kZXNrWCArIDc4IDogc3QuZGVza1ggLSA3ODtcbiAgICAgIGNvbnN0IHN0YW5kWSA9IHN0LmRlc2tZICsgMTg7XG4gICAgICB0aGlzLndhbGtUb0FuZEludGVyYWN0KHN0YW5kWCwgc3RhbmRZLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuY2Iub25QbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLmNiLm9uT3Blbk1vZGFsKHsga2luZDogJ2NhdWN1cycsIHN0YXRlSWQ6IHN0LmlkIH0pO1xuICAgICAgfSk7XG4gICAgfTtcbiAgICBkZXNrLm9uKCdwb2ludGVyZG93bicsIG9uQ2xpY2tEZXNrKTtcbiAgICBkZWxlZ2F0ZS5vbigncG9pbnRlcmRvd24nLCBvbkNsaWNrRGVzayk7XG5cbiAgICBjb25zdCBjYW5kbGVIYWxvID0gdGhpcy5hZGQuY2lyY2xlKHN0LmRlc2tYICsgMTYsIHN0LmRlc2tZIC0gMjQsIDQ2LCAweGZmYmU1NSwgMC4xMyk7XG4gICAgY2FuZGxlSGFsby5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICBjYW5kbGVIYWxvLnNldERlcHRoKDE5MDApO1xuICAgIHRoaXMuYW1iaWVudENhbmRsZXMucHVzaChjYW5kbGVIYWxvKTtcblxuICAgIC8vIFRlbnNpb24gLyBDcmlzaXMgd2FybmluZyByaW5nIHVuZGVyIGRlc2tcbiAgICBjb25zdCB0ZW5zaW9uUmluZyA9IHRoaXMuYWRkLmNpcmNsZShzdC5kZXNrWCwgc3QuZGVza1kgKyA4LCA1NiwgMHhjNTNiM2IsIDAuMCk7XG4gICAgdGVuc2lvblJpbmcuc2V0U3Ryb2tlU3R5bGUoMy41LCAweGU4NWE0ZiwgMC45KTtcbiAgICB0ZW5zaW9uUmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0ZW5zaW9uUmluZy5zZXREZXB0aChzdC5kZXNrWSAtIDIwKTtcblxuICAgIC8vIENyaXNwIG92ZXJoZWFkIG5hbWVwbGF0ZSArIGFwcHJvdmFsIGJhclxuICAgIGNvbnN0IGJhZGdlWSA9IHN0LmRlc2tZIC0gMTIyO1xuICAgIGNvbnN0IGJhZGdlQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoc3QuZGVza1gsIGJhZGdlWSwgMTA4LCAzNCwgMHgyMjEzMGMsIDAuOSk7XG4gICAgYmFkZ2VCZy5zZXRTdHJva2VTdHlsZSgxLjUsIHN0LmJsb2MgPT09ICdwb3B1bG91cycgPyAweGM1NWI1YiA6IDB4NWJhMzczKTtcbiAgICBiYWRnZUJnLnNldERlcHRoKDIwMjApO1xuXG4gICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGQudGV4dChzdC5kZXNrWCwgYmFkZ2VZIC0gNiwgYCR7c3QuYWJicn0gJHtNYXRoLnJvdW5kKHN0LmFwcHJvdmFsKX0lYCwge1xuICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICBjb2xvcjogJyNmOGVjZDInLFxuICAgIH0pO1xuICAgIGJhZGdlVGV4dC5zZXRPcmlnaW4oMC41KTtcbiAgICBiYWRnZVRleHQuc2V0RGVwdGgoMjAyNSk7XG5cbiAgICBjb25zdCBiYXJCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZShzdC5kZXNrWCwgYmFkZ2VZICsgMTAsIDkwLCA1LCAweDQ1MzEyMywgMSk7XG4gICAgYmFyQmcuc2V0RGVwdGgoMjAyMik7XG4gICAgY29uc3Qgc3RhdHVzQmFyRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZShzdC5kZXNrWCAtIDQ1LCBiYWRnZVkgKyAxMCwgNDUsIDUsIDB4NDlhODZlLCAxKTtcbiAgICBzdGF0dXNCYXJGaWxsLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIHN0YXR1c0JhckZpbGwuc2V0RGVwdGgoMjAyNCk7XG5cbiAgICB0aGlzLmRlc2tzLnNldChzdC5pZCwge1xuICAgICAgc3RhdGVJZDogc3QuaWQsXG4gICAgICBkZXNrLFxuICAgICAgZGVsZWdhdGUsXG4gICAgICBjYW5kbGVIYWxvLFxuICAgICAgYmFkZ2VCZyxcbiAgICAgIGJhZGdlVGV4dCxcbiAgICAgIHN0YXR1c0JhckZpbGwsXG4gICAgICB0ZW5zaW9uUmluZyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlBbmltT3JpZ2luKHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSwgYW5pbUtleTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGFbYW5pbUtleV07XG4gICAgY29uc3QgW294LCBveV0gPSBtZXRhPy5vcmlnaW4gPz8gWzAuNSwgMC45OF07XG4gICAgc3ByaXRlLnNldE9yaWdpbihveCwgb3kpO1xuICAgIHNwcml0ZS5zZXRTY2FsZSgxKTtcbiAgfVxuXG4gIHByaXZhdGUgd2Fsa1RvQW5kSW50ZXJhY3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIGFjdGlvbjogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuY2Iub25GaXJzdEdlc3R1cmUoKTtcbiAgICBpZiAodGhpcy5jYi5zaW0uc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5jYi5pc01vZGFsT3BlbigpKSByZXR1cm47XG4gICAgdGhpcy50YXJnZXRQb2ludCA9IHsgeCwgeSwgYWN0aW9uIH07XG4gICAgdGhpcy5tb3ZlTWFya2VyLnNldFBvc2l0aW9uKHgsIHkpO1xuICAgIHRoaXMubW92ZU1hcmtlci5zZXRWaXNpYmxlKHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseUNhbWVyYUxheW91dCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICAvLyBGcmFtZSB0aGUgZnVsbCBJbmRlcGVuZGVuY2UgSGFsbCBjb21mb3J0YWJseSB3aGlsZSBrZWVwaW5nIGNoYXJhY3RlcnMgcmVhZGFibGUgb24gcGhvbmVzXG4gICAgY29uc3QgZml0Wm9vbVggPSB2aWV3VyAvIEhBTExfV0lEVEg7XG4gICAgY29uc3QgZml0Wm9vbVkgPSB2aWV3SCAvIEhBTExfSEVJR0hUO1xuICAgIGNvbnN0IGJhc2Vab29tID0gTWF0aC5tYXgoZml0Wm9vbVgsIGZpdFpvb21ZICogMC45NCk7XG4gICAgY29uc3Qgem9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKGJhc2Vab29tLCAwLjQyLCAxLjA1KTtcbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgICBjYW0uY2VudGVyT24oSEFMTF9XSURUSCAvIDIsIEhBTExfSEVJR0hUICogMC41NCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgLy8gRmxpY2tlciBjYW5kbGVsaWdodCBoYWxvcyB3YXJtbHkgZXZlbiBvbiB0aXRsZSBzY3JlZW5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuYW1iaWVudENhbmRsZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmFtYmllbnRDYW5kbGVzW2ldO1xuICAgICAgY29uc3QgcHVsc2UgPSAwLjExICsgMC4wNDUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1LjIgKyBpICogMS43KTtcbiAgICAgIGMuc2V0QWxwaGEocHVsc2UpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNiLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5pbnRlcmFjdFByb21wdC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHNpbXVsYXRpb25cbiAgICBjb25zdCBldmVudHMgPSB0aGlzLmNiLnNpbS5zdGVwKGR0KTtcbiAgICBpZiAoZXZlbnRzLndhbGtvdXRTdGF0ZSkge1xuICAgICAgdGhpcy5jYi5vblBsYXlTZngoJ3dhcm5pbmcnKTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDIyMCwgMC4wMDQpO1xuICAgICAgdGhpcy5jYi5vblN0YXRlQ2hhbmdlZCgpO1xuICAgIH0gZWxzZSBpZiAoZXZlbnRzLmNyaXNpc1NwYXduZWQpIHtcbiAgICAgIHRoaXMuY2Iub25QbGF5U2Z4KCdtdXJtdXInKTtcbiAgICAgIGlmIChldmVudHMuY3Jpc2lzU3Bhd25lZC50eXBlID09PSAnbG9iYnlpc3QnKSB7XG4gICAgICAgIHRoaXMubG9iYnlpc3RTcHJpdGUuc2V0UG9zaXRpb24oTEFORE1BUktTLmVudHJhbmNlLngsIExBTkRNQVJLUy5lbnRyYW5jZS55KTtcbiAgICAgIH1cbiAgICAgIHRoaXMuY2Iub25TdGF0ZUNoYW5nZWQoKTtcbiAgICB9IGVsc2UgaWYgKGV2ZW50cy5jcmlzaXNFeHBpcmVkKSB7XG4gICAgICB0aGlzLmNiLm9uUGxheVNmeCgnd2FybmluZycpO1xuICAgICAgdGhpcy5jYi5vblN0YXRlQ2hhbmdlZCgpO1xuICAgIH1cblxuICAgIC8vIEhhbmRsZSBtZWRpYXRvciBtb3ZlbWVudCAod2hlbiBtb2RhbCBpcyBjbG9zZWQpXG4gICAgaWYgKCF0aGlzLmNiLmlzTW9kYWxPcGVuKCkpIHtcbiAgICAgIHRoaXMudXBkYXRlTWVkaWF0b3JNb3ZlbWVudChkdCk7XG4gICAgICB0aGlzLnVwZGF0ZUludGVyYWN0UHJvbXB0KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2V0TWVkaWF0b3JBbmltKCdtZWRpYXRvcl9pZGxlJywgMCk7XG4gICAgICB0aGlzLmludGVyYWN0UHJvbXB0LnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBsb2JieWlzdCB2aXN1YWxcbiAgICB0aGlzLnVwZGF0ZUxvYmJ5aXN0VmlzdWFsKGR0KTtcblxuICAgIC8vIFN5bmMgZGVzayB2aXN1YWxzIHdpdGggZGVsZWdhdGlvbiBzdGF0ZXNcbiAgICB0aGlzLnN5bmNEZXNrVmlzdWFscygpO1xuXG4gICAgLy8gUGVyaW9kaWMgSFVEIHN5bmMgKDRIeikgc28gdGltZXJzIGFuZCBzbW9vdGggYmFycyBzdGF5IGNyaXNwIHdpdGhvdXQgRE9NIHRocmFzaGluZ1xuICAgIHRoaXMudWlTeW5jQWNjdW0gKz0gZHQ7XG4gICAgaWYgKHRoaXMudWlTeW5jQWNjdW0gPj0gMC4yNSkge1xuICAgICAgdGhpcy51aVN5bmNBY2N1bSA9IDA7XG4gICAgICB0aGlzLmNiLm9uU3RhdGVDaGFuZ2VkKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNZWRpYXRvck1vdmVtZW50KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzcGVlZCA9IDI1MDtcbiAgICBsZXQgdnggPSAwO1xuICAgIGxldCB2eSA9IDA7XG5cbiAgICBpZiAodGhpcy5jdXJzb3JzPy5sZWZ0LmlzRG93biB8fCB0aGlzLndhc2Q/LkEuaXNEb3duKSB2eCAtPSAxO1xuICAgIGlmICh0aGlzLmN1cnNvcnM/LnJpZ2h0LmlzRG93biB8fCB0aGlzLndhc2Q/LkQuaXNEb3duKSB2eCArPSAxO1xuICAgIGlmICh0aGlzLmN1cnNvcnM/LnVwLmlzRG93biB8fCB0aGlzLndhc2Q/LlcuaXNEb3duKSB2eSAtPSAxO1xuICAgIGlmICh0aGlzLmN1cnNvcnM/LmRvd24uaXNEb3duIHx8IHRoaXMud2FzZD8uUy5pc0Rvd24pIHZ5ICs9IDE7XG5cbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHN1cHBvcnRcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBjb25zdCBwYWQgPSBwYWRzPy5bMF07XG4gICAgaWYgKHBhZCkge1xuICAgICAgaWYgKE1hdGguYWJzKHBhZC5heGVzWzBdKSA+IDAuMikgdnggKz0gcGFkLmF4ZXNbMF07XG4gICAgICBpZiAoTWF0aC5hYnMocGFkLmF4ZXNbMV0pID4gMC4yKSB2eSArPSBwYWQuYXhlc1sxXTtcbiAgICB9XG5cbiAgICBpZiAodnggIT09IDAgfHwgdnkgIT09IDApIHtcbiAgICAgIHRoaXMudGFyZ2V0UG9pbnQgPSBudWxsO1xuICAgICAgdGhpcy5tb3ZlTWFya2VyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5oeXBvdCh2eCwgdnkpO1xuICAgICAgdnggPSAodnggLyBsZW4pICogc3BlZWQ7XG4gICAgICB2eSA9ICh2eSAvIGxlbikgKiBzcGVlZDtcbiAgICB9IGVsc2UgaWYgKHRoaXMudGFyZ2V0UG9pbnQpIHtcbiAgICAgIGNvbnN0IGR4ID0gdGhpcy50YXJnZXRQb2ludC54IC0gdGhpcy5tZWRpYXRvci54O1xuICAgICAgY29uc3QgZHkgPSB0aGlzLnRhcmdldFBvaW50LnkgLSB0aGlzLm1lZGlhdG9yLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPD0gMTYpIHtcbiAgICAgICAgY29uc3QgYWN0aW9uID0gdGhpcy50YXJnZXRQb2ludC5hY3Rpb247XG4gICAgICAgIHRoaXMudGFyZ2V0UG9pbnQgPSBudWxsO1xuICAgICAgICB0aGlzLm1vdmVNYXJrZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGlmIChhY3Rpb24pIGFjdGlvbigpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdnggPSAoZHggLyBkaXN0KSAqIHNwZWVkO1xuICAgICAgICB2eSA9IChkeSAvIGRpc3QpICogc3BlZWQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgbW92aW5nID0gTWF0aC5hYnModngpID4gMiB8fCBNYXRoLmFicyh2eSkgPiAyO1xuICAgIGlmIChtb3ZpbmcpIHtcbiAgICAgIHRoaXMubWVkaWF0b3IueCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubWVkaWF0b3IueCArIHZ4ICogZHQsIDIyMCwgSEFMTF9XSURUSCAtIDIyMCk7XG4gICAgICB0aGlzLm1lZGlhdG9yLnkgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1lZGlhdG9yLnkgKyB2eSAqIGR0LCAzODUsIEhBTExfSEVJR0hUIC0gNTYpO1xuICAgICAgdGhpcy5tZWRpYXRvci5zZXRGbGlwWCh2eCA8IC04KTtcbiAgICAgIHRoaXMuc2V0TWVkaWF0b3JBbmltKCdtZWRpYXRvcl93YWxrJywgTWF0aC5oeXBvdCh2eCwgdnkpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZXRNZWRpYXRvckFuaW0oJ21lZGlhdG9yX2lkbGUnLCAwKTtcbiAgICB9XG5cbiAgICB0aGlzLm1lZGlhdG9yLnNldERlcHRoKHRoaXMubWVkaWF0b3IueSk7XG4gICAgdGhpcy5tZWRpYXRvclNoYWRvdy5zZXRQb3NpdGlvbih0aGlzLm1lZGlhdG9yLngsIHRoaXMubWVkaWF0b3IueSArIDIpO1xuICAgIHRoaXMubWVkaWF0b3JTaGFkb3cuc2V0RGVwdGgodGhpcy5tZWRpYXRvci55IC0gMSk7XG5cbiAgICB0aGlzLmNiLnNpbS5wbGF5ZXJQb3MgPSB7XG4gICAgICB4OiBNYXRoLnJvdW5kKHRoaXMubWVkaWF0b3IueCksXG4gICAgICB5OiBNYXRoLnJvdW5kKHRoaXMubWVkaWF0b3IueSksXG4gICAgICBtb3ZpbmcsXG4gICAgfTtcblxuICAgIC8vIEtleWJvYXJkIGludGVyYWN0IChFIG9yIFNwYWNlKVxuICAgIGlmIChcbiAgICAgICh0aGlzLndhc2Q/LkUgJiYgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMud2FzZC5FKSkgfHxcbiAgICAgICh0aGlzLndhc2Q/LlNQQUNFICYmIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLndhc2QuU1BBQ0UpKVxuICAgICkge1xuICAgICAgY29uc3QgbmVhcmVzdCA9IHRoaXMuZmluZE5lYXJlc3RJbnRlcmFjdGFibGUoKTtcbiAgICAgIGlmIChuZWFyZXN0KSBuZWFyZXN0LmFjdGlvbigpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0TWVkaWF0b3JBbmltKGFuaW1LZXk6ICdtZWRpYXRvcl9pZGxlJyB8ICdtZWRpYXRvcl93YWxrJywgc3BlZWRQeDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY3VycmVudE1lZGlhdG9yQW5pbSAhPT0gYW5pbUtleSkge1xuICAgICAgdGhpcy5jdXJyZW50TWVkaWF0b3JBbmltID0gYW5pbUtleTtcbiAgICAgIHRoaXMuYXBwbHlBbmltT3JpZ2luKHRoaXMubWVkaWF0b3IsIGFuaW1LZXkpO1xuICAgICAgdGhpcy5tZWRpYXRvci5wbGF5KGFuaW1LZXkpO1xuICAgIH1cbiAgICBpZiAoYW5pbUtleSA9PT0gJ21lZGlhdG9yX3dhbGsnKSB7XG4gICAgICBjb25zdCBtZXRhID0gdGhpcy5hbmltTWV0YS5tZWRpYXRvcl93YWxrO1xuICAgICAgY29uc3QgY3ljbGUgPSBtZXRhPy5jeWNsZVNlY29uZHMgPz8gMC44O1xuICAgICAgY29uc3Qgc3RyaWRlID0gbWV0YT8uc3RyaWRlSGVpZ2h0cyA/PyAwLjk7XG4gICAgICBjb25zdCByYXRlID0gUGhhc2VyLk1hdGguQ2xhbXAoKHNwZWVkUHggKiBjeWNsZSkgLyAoc3RyaWRlICogMTA0KSwgMC43LCAxLjgpO1xuICAgICAgdGhpcy5tZWRpYXRvci5hbmltcy50aW1lU2NhbGUgPSByYXRlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1lZGlhdG9yLmFuaW1zLnRpbWVTY2FsZSA9IDE7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdEludGVyYWN0YWJsZSgpOiB7IGxhYmVsOiBzdHJpbmc7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBhY3Rpb246ICgpID0+IHZvaWQgfSB8IG51bGwge1xuICAgIGNvbnN0IHB4ID0gdGhpcy5tZWRpYXRvci54O1xuICAgIGNvbnN0IHB5ID0gdGhpcy5tZWRpYXRvci55O1xuICAgIGxldCBiZXN0OiB7IGxhYmVsOiBzdHJpbmc7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBkaXN0OiBudW1iZXI7IGFjdGlvbjogKCkgPT4gdm9pZCB9IHwgbnVsbCA9XG4gICAgICBudWxsO1xuXG4gICAgLy8gQ2hlY2sgRHJhZnQgVGFibGVcbiAgICBjb25zdCBkRHJhZnQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHB4LCBweSwgTEFORE1BUktTLmRyYWZ0VGFibGUueCwgTEFORE1BUktTLmRyYWZ0VGFibGUueSk7XG4gICAgaWYgKGREcmFmdCA8IExBTkRNQVJLUy5kcmFmdFRhYmxlLmludGVyYWN0UmFkaXVzKSB7XG4gICAgICBiZXN0ID0ge1xuICAgICAgICBsYWJlbDogJ0RyYWZ0IENvbW1pdHRlZSBUYWJsZScsXG4gICAgICAgIHg6IExBTkRNQVJLUy5kcmFmdFRhYmxlLngsXG4gICAgICAgIHk6IExBTkRNQVJLUy5kcmFmdFRhYmxlLnkgLSA5MCxcbiAgICAgICAgZGlzdDogZERyYWZ0LFxuICAgICAgICBhY3Rpb246ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmNiLm9uUGxheVNmeCgncXVpbGwnKTtcbiAgICAgICAgICB0aGlzLmNiLm9uT3Blbk1vZGFsKHsga2luZDogJ2RyYWZ0JywgdGFiOiAncmVwcmVzZW50YXRpb24nIH0pO1xuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBQb2RpdW1cbiAgICBjb25zdCBkUG9kID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihweCwgcHksIExBTkRNQVJLUy5wb2RpdW0ueCwgTEFORE1BUktTLnBvZGl1bS55KTtcbiAgICBpZiAoZFBvZCA8IExBTkRNQVJLUy5wb2RpdW0uaW50ZXJhY3RSYWRpdXMgJiYgKCFiZXN0IHx8IGRQb2QgPCBiZXN0LmRpc3QpKSB7XG4gICAgICBiZXN0ID0ge1xuICAgICAgICBsYWJlbDogXCJTcGVha2VyJ3MgUG9kaXVtXCIsXG4gICAgICAgIHg6IExBTkRNQVJLUy5wb2RpdW0ueCxcbiAgICAgICAgeTogTEFORE1BUktTLnBvZGl1bS55IC0gMTE1LFxuICAgICAgICBkaXN0OiBkUG9kLFxuICAgICAgICBhY3Rpb246ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmNiLm9uUGxheVNmeCgnZ2F2ZWwnKTtcbiAgICAgICAgICB0aGlzLmNiLm9uT3Blbk1vZGFsKHsga2luZDogJ3BvZGl1bScgfSk7XG4gICAgICAgIH0sXG4gICAgICB9O1xuICAgIH1cblxuICAgIC8vIENoZWNrIFN0YXRlIERlc2tzXG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLmNiLnNpbS5zdGF0ZXMpIHtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHB4LCBweSwgc3QuZGVza1gsIHN0LmRlc2tZKTtcbiAgICAgIGlmIChkaXN0IDwgMTM1ICYmICghYmVzdCB8fCBkaXN0IDwgYmVzdC5kaXN0KSkge1xuICAgICAgICBiZXN0ID0ge1xuICAgICAgICAgIGxhYmVsOiBgJHtzdC5uYW1lfSBEZXNrYCxcbiAgICAgICAgICB4OiBzdC5kZXNrWCxcbiAgICAgICAgICB5OiBzdC5kZXNrWSAtIDE1NCxcbiAgICAgICAgICBkaXN0LFxuICAgICAgICAgIGFjdGlvbjogKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5jYi5vblBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgICB0aGlzLmNiLm9uT3Blbk1vZGFsKHsga2luZDogJ2NhdWN1cycsIHN0YXRlSWQ6IHN0LmlkIH0pO1xuICAgICAgICAgIH0sXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUludGVyYWN0UHJvbXB0KCk6IHZvaWQge1xuICAgIGNvbnN0IG5lYXJlc3QgPSB0aGlzLmZpbmROZWFyZXN0SW50ZXJhY3RhYmxlKCk7XG4gICAgaWYgKCFuZWFyZXN0KSB7XG4gICAgICB0aGlzLmludGVyYWN0UHJvbXB0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBpc1RvdWNoID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIHRoaXMuaW50ZXJhY3RQcm9tcHRUZXh0LnNldFRleHQoaXNUb3VjaCA/IGBUYXAgJHtuZWFyZXN0LmxhYmVsfWAgOiBgW0VdICR7bmVhcmVzdC5sYWJlbH1gKTtcbiAgICB0aGlzLmludGVyYWN0UHJvbXB0LnNldFBvc2l0aW9uKG5lYXJlc3QueCwgbmVhcmVzdC55KTtcbiAgICB0aGlzLmludGVyYWN0UHJvbXB0LnNldFZpc2libGUodHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxvYmJ5aXN0VmlzdWFsKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjcmlzaXMgPSB0aGlzLmNiLnNpbS5hY3RpdmVDcmlzaXM7XG4gICAgaWYgKCFjcmlzaXMgfHwgY3Jpc2lzLnR5cGUgIT09ICdsb2JieWlzdCcpIHtcbiAgICAgIHRoaXMubG9iYnlpc3RTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLmxvYmJ5aXN0U2hhZG93LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5sb2JieWlzdExhYmVsLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmNiLnNpbS5zdGF0ZXMuZmluZCgocykgPT4gcy5pZCA9PT0gY3Jpc2lzLnRhcmdldFN0YXRlSWQpO1xuICAgIGlmICghdGFyZ2V0KSByZXR1cm47XG5cbiAgICB0aGlzLmxvYmJ5aXN0U3ByaXRlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5sb2JieWlzdFNoYWRvdy5zZXRWaXNpYmxlKHRydWUpO1xuICAgIHRoaXMubG9iYnlpc3RMYWJlbC5zZXRWaXNpYmxlKHRydWUpO1xuXG4gICAgY29uc3QgZGVzdFggPSB0YXJnZXQuYmxvYyA9PT0gJ3BvcHVsb3VzJyA/IHRhcmdldC5kZXNrWCArIDg2IDogdGFyZ2V0LmRlc2tYIC0gODY7XG4gICAgY29uc3QgZGVzdFkgPSB0YXJnZXQuZGVza1kgKyAxNDtcbiAgICBjb25zdCBkeCA9IGRlc3RYIC0gdGhpcy5sb2JieWlzdFNwcml0ZS54O1xuICAgIGNvbnN0IGR5ID0gZGVzdFkgLSB0aGlzLmxvYmJ5aXN0U3ByaXRlLnk7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcblxuICAgIGlmIChkaXN0ID4gMTQpIHtcbiAgICAgIGNvbnN0IHNwZWVkID0gMTE1O1xuICAgICAgdGhpcy5sb2JieWlzdFNwcml0ZS54ICs9IChkeCAvIGRpc3QpICogc3BlZWQgKiBkdDtcbiAgICAgIHRoaXMubG9iYnlpc3RTcHJpdGUueSArPSAoZHkgLyBkaXN0KSAqIHNwZWVkICogZHQ7XG4gICAgICB0aGlzLmxvYmJ5aXN0U3ByaXRlLnNldEZsaXBYKGR4IDwgLTUpO1xuICAgICAgaWYgKHRoaXMuY3VycmVudExvYmJ5aXN0QW5pbSAhPT0gJ2xvYmJ5aXN0X3dhbGsnKSB7XG4gICAgICAgIHRoaXMuY3VycmVudExvYmJ5aXN0QW5pbSA9ICdsb2JieWlzdF93YWxrJztcbiAgICAgICAgdGhpcy5hcHBseUFuaW1PcmlnaW4odGhpcy5sb2JieWlzdFNwcml0ZSwgJ2xvYmJ5aXN0X3dhbGsnKTtcbiAgICAgICAgdGhpcy5sb2JieWlzdFNwcml0ZS5wbGF5KCdsb2JieWlzdF93YWxrJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmN1cnJlbnRMb2JieWlzdEFuaW0gIT09ICdsb2JieWlzdF9pZGxlJykge1xuICAgICAgdGhpcy5jdXJyZW50TG9iYnlpc3RBbmltID0gJ2xvYmJ5aXN0X2lkbGUnO1xuICAgICAgdGhpcy5hcHBseUFuaW1PcmlnaW4odGhpcy5sb2JieWlzdFNwcml0ZSwgJ2xvYmJ5aXN0X2lkbGUnKTtcbiAgICAgIHRoaXMubG9iYnlpc3RTcHJpdGUucGxheSgnbG9iYnlpc3RfaWRsZScpO1xuICAgIH1cblxuICAgIHRoaXMubG9iYnlpc3RTcHJpdGUuc2V0RGVwdGgodGhpcy5sb2JieWlzdFNwcml0ZS55KTtcbiAgICB0aGlzLmxvYmJ5aXN0U2hhZG93LnNldFBvc2l0aW9uKHRoaXMubG9iYnlpc3RTcHJpdGUueCwgdGhpcy5sb2JieWlzdFNwcml0ZS55ICsgMik7XG4gICAgdGhpcy5sb2JieWlzdFNoYWRvdy5zZXREZXB0aCh0aGlzLmxvYmJ5aXN0U3ByaXRlLnkgLSAxKTtcbiAgICB0aGlzLmxvYmJ5aXN0TGFiZWwuc2V0UG9zaXRpb24odGhpcy5sb2JieWlzdFNwcml0ZS54LCB0aGlzLmxvYmJ5aXN0U3ByaXRlLnkgLSAxMDgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRGVza1Zpc3VhbHMoKTogdm9pZCB7XG4gICAgY29uc3QgY3Jpc2lzID0gdGhpcy5jYi5zaW0uYWN0aXZlQ3Jpc2lzO1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5jYi5zaW0uc3RhdGVzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLmRlc2tzLmdldChzdC5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG5cbiAgICAgIGlmIChzdC53YWxrZWRPdXQpIHtcbiAgICAgICAgdmlzLmRlbGVnYXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB2aXMuZGVzay5zZXRBbHBoYSgwLjU1KTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KGAke3N0LmFiYnJ9IFdBTEtFRGApO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldENvbG9yKCcjZmY5YTkyJyk7XG4gICAgICAgIHZpcy5zdGF0dXNCYXJGaWxsLnNldERpc3BsYXlTaXplKDAsIDUpO1xuICAgICAgICB2aXMudGVuc2lvblJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICB2aXMuZGVsZWdhdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHZpcy5kZXNrLnNldEFscGhhKDEpO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5yb3VuZChzdC5hcHByb3ZhbCk7XG4gICAgICBjb25zdCBzdXBwb3J0cyA9IHBjdCA+PSA2MjtcbiAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChgJHtzdC5hYmJyfSAke3BjdH0lJHtzdXBwb3J0cyA/ICcgXHUyNzEzJyA6ICcnfWApO1xuICAgICAgdmlzLmJhZGdlVGV4dC5zZXRDb2xvcihzdXBwb3J0cyA/ICcjOGJlOGE4JyA6ICcjZjhlY2QyJyk7XG4gICAgICB2aXMuc3RhdHVzQmFyRmlsbC5zZXREaXNwbGF5U2l6ZShNYXRoLm1heCgyLCAocGN0IC8gMTAwKSAqIDkwKSwgNSk7XG4gICAgICB2aXMuc3RhdHVzQmFyRmlsbC5zZXRGaWxsU3R5bGUoc3VwcG9ydHMgPyAweDQ5YTg2ZSA6IHBjdCA+PSA0NSA/IDB4ZDlhNDQxIDogMHhjNTNiM2IpO1xuXG4gICAgICBjb25zdCBpc0NyaXNpc1RhcmdldCA9IGNyaXNpcz8udGFyZ2V0U3RhdGVJZCA9PT0gc3QuaWQ7XG4gICAgICBjb25zdCBoaWdoVGVuc2lvbiA9IHN0LnRlbnNpb24gPj0gNjU7XG4gICAgICBpZiAoaXNDcmlzaXNUYXJnZXQgfHwgaGlnaFRlbnNpb24pIHtcbiAgICAgICAgdmlzLnRlbnNpb25SaW5nLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC40NSArIDAuNDUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA2LjUpO1xuICAgICAgICB2aXMudGVuc2lvblJpbmcuc2V0U3Ryb2tlU3R5bGUoMy41LCBpc0NyaXNpc1RhcmdldCA/IDB4ZjJjMTRlIDogMHhlODVhNGYsIHB1bHNlKTtcbiAgICAgICAgdmlzLnRlbnNpb25SaW5nLnNldFNjYWxlKDAuOTYgKyAwLjA4ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNSkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnRlbnNpb25SaW5nLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IERyYWZ0Q29uZmlnLCBQb3dlcktleSwgU3RhdGVEZWxlZ2F0aW9uIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgSEFMTF9XSURUSCA9IDIwNDg7XG5leHBvcnQgY29uc3QgSEFMTF9IRUlHSFQgPSAxMDI0O1xuXG5leHBvcnQgY29uc3QgTEFORE1BUktTID0ge1xuICBwb2RpdW06IHtcbiAgICBpZDogJ3BvZGl1bScsXG4gICAgbGFiZWw6IFwiU3BlYWtlcidzIFBvZGl1bVwiLFxuICAgIHg6IDEwMjQsXG4gICAgeTogMzU1LFxuICAgIGludGVyYWN0UmFkaXVzOiAxNTAsXG4gIH0sXG4gIGRyYWZ0VGFibGU6IHtcbiAgICBpZDogJ2RyYWZ0X3RhYmxlJyxcbiAgICBsYWJlbDogJ0RyYWZ0IENvbW1pdHRlZSBUYWJsZScsXG4gICAgeDogMTAyNCxcbiAgICB5OiA3ODAsXG4gICAgaW50ZXJhY3RSYWRpdXM6IDE2NSxcbiAgfSxcbiAgZW50cmFuY2U6IHtcbiAgICB4OiAxMDI0LFxuICAgIHk6IDk1NSxcbiAgfSxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBQT1dFUl9NRVRBOiBSZWNvcmQ8XG4gIFBvd2VyS2V5LFxuICB7IGxhYmVsOiBzdHJpbmc7IHNob3J0RGVzYzogc3RyaW5nOyBmZWRlcmFsV2VpZ2h0OiBudW1iZXIgfVxuPiA9IHtcbiAgdGF4YXRpb246IHtcbiAgICBsYWJlbDogJ1RheGF0aW9uICYgUmV2ZW51ZScsXG4gICAgc2hvcnREZXNjOiAnQXV0aG9yaXR5IHRvIGxldnkgdGFyaWZmcywgZXhjaXNlIGR1dGllcywgYW5kIGZ1bmQgdGhlIG5hdGlvbmFsIHRyZWFzdXJ5LicsXG4gICAgZmVkZXJhbFdlaWdodDogMjAsXG4gIH0sXG4gIGNvbW1lcmNlOiB7XG4gICAgbGFiZWw6ICdJbnRlcnN0YXRlICYgRm9yZWlnbiBDb21tZXJjZScsXG4gICAgc2hvcnREZXNjOiAnVW5pZm9ybSB0cmFkZSBydWxlcywgcG9ydHMsIGFuZCB0cmVhdGllcyBhY3Jvc3Mgc3RhdGUgYm9yZGVycy4nLFxuICAgIGZlZGVyYWxXZWlnaHQ6IDIwLFxuICB9LFxuICBkZWZlbnNlOiB7XG4gICAgbGFiZWw6ICdOYXRpb25hbCBEZWZlbnNlICYgTWlsaXRpYScsXG4gICAgc2hvcnREZXNjOiAnU3RhbmRpbmcgZGVmZW5zZSwgbmF2eSwgYW5kIGNhbGxpbmcgZm9ydGggc3RhdGUgbWlsaXRpYXMgaW4gY3Jpc2lzLicsXG4gICAgZmVkZXJhbFdlaWdodDogMjAsXG4gIH0sXG4gIGNvdXJ0czoge1xuICAgIGxhYmVsOiAnRmVkZXJhbCBKdWRpY2lhcnkgJiBDb3VydHMnLFxuICAgIHNob3J0RGVzYzogJ1N1cHJlbWUgdHJpYnVuYWwgdG8gcmVzb2x2ZSBpbnRlcnN0YXRlIGRpc3B1dGVzIGFuZCB1cGhvbGQgdHJlYXRpZXMuJyxcbiAgICBmZWRlcmFsV2VpZ2h0OiAxNixcbiAgfSxcbiAgY3VycmVuY3k6IHtcbiAgICBsYWJlbDogJ0N1cnJlbmN5ICYgUHVibGljIENyZWRpdCcsXG4gICAgc2hvcnREZXNjOiAnQ29pbmluZyBtb25leSwgcGF5aW5nIHdhciBkZWJ0cywgYW5kIGN1cmJpbmcgcGFwZXIgaW5mbGF0aW9uLicsXG4gICAgZmVkZXJhbFdlaWdodDogMTQsXG4gIH0sXG4gIGVsZWN0aW9uczoge1xuICAgIGxhYmVsOiAnTG9jYWwgRWxlY3Rpb25zICYgUG9saWNlJyxcbiAgICBzaG9ydERlc2M6ICdFdmVyeWRheSBjaXZpYyBnb3Zlcm5hbmNlLCBjb3VudHkgY291cnRzLCBhbmQgbG9jYWwgdm90aW5nIHJ1bGVzLicsXG4gICAgZmVkZXJhbFdlaWdodDogMTAsXG4gIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbERyYWZ0KCk6IERyYWZ0Q29uZmlnIHtcbiAgcmV0dXJuIHtcbiAgICBjaGFtYmVyTW9kZTogJ3ZpcmdpbmlhJyxcbiAgICBob3VzZVBvcFdlaWdodDogODUsXG4gICAgc2VuYXRlRXF1YWxXZWlnaHQ6IDMwLFxuICAgIHBvd2Vyczoge1xuICAgICAgdGF4YXRpb246ICdzdGF0ZScsXG4gICAgICBjb21tZXJjZTogJ3N0YXRlJyxcbiAgICAgIGRlZmVuc2U6ICdzaGFyZWQnLFxuICAgICAgY291cnRzOiAnc3RhdGUnLFxuICAgICAgY3VycmVuY3k6ICdzdGF0ZScsXG4gICAgICBlbGVjdGlvbnM6ICdzdGF0ZScsXG4gICAgfSxcbiAgICBjaGVja3M6IHtcbiAgICAgIHByZXNpZGVudGlhbFZldG86IHRydWUsXG4gICAgICBqdWRpY2lhbFJldmlldzogZmFsc2UsXG4gICAgICBzZW5hdGVDb25maXJtYXRpb246IGZhbHNlLFxuICAgICAgaG91c2VSZXZlbnVlT3JpZ2luOiB0cnVlLFxuICAgIH0sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsRGVsZWdhdGlvbnMoKTogU3RhdGVEZWxlZ2F0aW9uW10ge1xuICAvLyBBcnJhbmdlZCBzeW1tZXRyaWNhbGx5IGFjcm9zcyB0aGUgY2FuZGxlbGl0IEluZGVwZW5kZW5jZSBIYWxsIHdvb2RlbiBmbG9vcjpcbiAgLy8gUG9wdWxvdXMgd2luZyBvbiB0aGUgbGVmdCAoYnVyZ3VuZHkgZGVsZWdhdGVzKSwgU21hbGwtc3RhdGUgd2luZyBvbiB0aGUgcmlnaHQgKGZvcmVzdC1ncmVlbiBkZWxlZ2F0ZXMpLlxuICBjb25zdCByYXc6IE9taXQ8XG4gICAgU3RhdGVEZWxlZ2F0aW9uLFxuICAgICdhcHByb3ZhbCcgfCAndGVuc2lvbicgfCAnd2Fsa2VkT3V0JyB8ICdjYXVjdXNDb29sZG93bicgfCAnYXBwcm92YWxCb251cydcbiAgPltdID0gW1xuICAgIC8vIExFRlQgV0lORyBcdTIwMTQgUE9QVUxPVVMgU1RBVEVTICg2KVxuICAgIHtcbiAgICAgIGlkOiAndmEnLFxuICAgICAgYWJicjogJ1ZBJyxcbiAgICAgIG5hbWU6ICdWaXJnaW5pYScsXG4gICAgICBibG9jOiAncG9wdWxvdXMnLFxuICAgICAgZGVza1g6IDQ4MCxcbiAgICAgIGRlc2tZOiA0NjUsXG4gICAgICBwcmVmZXJlbmNlczoge1xuICAgICAgICByZXBMZWFuOiAwLjksXG4gICAgICAgIHByZWZlcnJlZFBvd2Vyczoge1xuICAgICAgICAgIHRheGF0aW9uOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY29tbWVyY2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBkZWZlbnNlOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY291cnRzOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY3VycmVuY3k6ICdmZWRlcmFsJyxcbiAgICAgICAgICBlbGVjdGlvbnM6ICdzdGF0ZScsXG4gICAgICAgIH0sXG4gICAgICAgIGNoZWNrc1dlaWdodDogMS4yLFxuICAgICAgICBwcm9maWxlTm90ZTogJ0F1dGhvciBvZiB0aGUgVmlyZ2luaWEgUGxhbi4gV2FudHMgcG9wdWxhdGlvbi1iYXNlZCBIb3VzZSBhbmQgc3Ryb25nIG5hdGlvbmFsIHN0cnVjdHVyZSB3aXRoIGJhbGFuY2VkIGNoZWNrcy4nLFxuICAgICAgfSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncGEnLFxuICAgICAgYWJicjogJ1BBJyxcbiAgICAgIG5hbWU6ICdQZW5uc3lsdmFuaWEnLFxuICAgICAgYmxvYzogJ3BvcHVsb3VzJyxcbiAgICAgIGRlc2tYOiA3MzUsXG4gICAgICBkZXNrWTogNDc1LFxuICAgICAgcHJlZmVyZW5jZXM6IHtcbiAgICAgICAgcmVwTGVhbjogMC44NSxcbiAgICAgICAgcHJlZmVycmVkUG93ZXJzOiB7XG4gICAgICAgICAgdGF4YXRpb246ICdmZWRlcmFsJyxcbiAgICAgICAgICBjb21tZXJjZTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGRlZmVuc2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBjb3VydHM6ICdmZWRlcmFsJyxcbiAgICAgICAgICBjdXJyZW5jeTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGVsZWN0aW9uczogJ3NoYXJlZCcsXG4gICAgICAgIH0sXG4gICAgICAgIGNoZWNrc1dlaWdodDogMS4xLFxuICAgICAgICBwcm9maWxlTm90ZTogJ0hvc3Qgc3RhdGUgb2YgdGhlIENvbnZlbnRpb24uIFB1c2hlcyBmb3IgcHJvcG9ydGlvbmFsIHJlcHJlc2VudGF0aW9uLCBzb3VuZCBuYXRpb25hbCBjcmVkaXQsIGFuZCBmZWRlcmFsIGNvdXJ0cy4nLFxuICAgICAgfSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnbWEnLFxuICAgICAgYWJicjogJ01BJyxcbiAgICAgIG5hbWU6ICdNYXNzYWNodXNldHRzJyxcbiAgICAgIGJsb2M6ICdwb3B1bG91cycsXG4gICAgICBkZXNrWDogNDMwLFxuICAgICAgZGVza1k6IDY0NSxcbiAgICAgIHByZWZlcmVuY2VzOiB7XG4gICAgICAgIHJlcExlYW46IDAuNzUsXG4gICAgICAgIHByZWZlcnJlZFBvd2Vyczoge1xuICAgICAgICAgIHRheGF0aW9uOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY29tbWVyY2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBkZWZlbnNlOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY291cnRzOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY3VycmVuY3k6ICdmZWRlcmFsJyxcbiAgICAgICAgICBlbGVjdGlvbnM6ICdzdGF0ZScsXG4gICAgICAgIH0sXG4gICAgICAgIGNoZWNrc1dlaWdodDogMS4zLFxuICAgICAgICBwcm9maWxlTm90ZTogJ01hcml0aW1lIHBvd2VyaG91c2UuIERlbWFuZHMgdW5pZm9ybSBmZWRlcmFsIGNvbW1lcmNlLCBzdHJvbmcgY2hlY2tzICYgYmFsYW5jZXMsIGFuZCBIb3VzZSByZXZlbnVlIG9yaWdpbmF0aW9uLicsXG4gICAgICB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdueScsXG4gICAgICBhYmJyOiAnTlknLFxuICAgICAgbmFtZTogJ05ldyBZb3JrJyxcbiAgICAgIGJsb2M6ICdwb3B1bG91cycsXG4gICAgICBkZXNrWDogNzI1LFxuICAgICAgZGVza1k6IDY1NSxcbiAgICAgIHByZWZlcmVuY2VzOiB7XG4gICAgICAgIHJlcExlYW46IDAuNDUsXG4gICAgICAgIHByZWZlcnJlZFBvd2Vyczoge1xuICAgICAgICAgIHRheGF0aW9uOiAnc2hhcmVkJyxcbiAgICAgICAgICBjb21tZXJjZTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGRlZmVuc2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBjb3VydHM6ICdzaGFyZWQnLFxuICAgICAgICAgIGN1cnJlbmN5OiAnZmVkZXJhbCcsXG4gICAgICAgICAgZWxlY3Rpb25zOiAnc3RhdGUnLFxuICAgICAgICB9LFxuICAgICAgICBjaGVja3NXZWlnaHQ6IDEuMSxcbiAgICAgICAgcHJvZmlsZU5vdGU6ICdEaXZpZGVkIGNvbW1lcmNpYWwgZGVsZWdhdGlvbi4gVmFsdWVzIHN0cm9uZyBjb21tZXJjZSBhbmQgY3JlZGl0LCBidXQgd2FyeSBvZiBsb3Npbmcgc3RhdGUgdGF4IGF1dG9ub215LicsXG4gICAgICB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICduYycsXG4gICAgICBhYmJyOiAnTkMnLFxuICAgICAgbmFtZTogJ05vcnRoIENhcm9saW5hJyxcbiAgICAgIGJsb2M6ICdwb3B1bG91cycsXG4gICAgICBkZXNrWDogNDEwLFxuICAgICAgZGVza1k6IDgzMCxcbiAgICAgIHByZWZlcmVuY2VzOiB7XG4gICAgICAgIHJlcExlYW46IDAuNjUsXG4gICAgICAgIHByZWZlcnJlZFBvd2Vyczoge1xuICAgICAgICAgIHRheGF0aW9uOiAnc2hhcmVkJyxcbiAgICAgICAgICBjb21tZXJjZTogJ3NoYXJlZCcsXG4gICAgICAgICAgZGVmZW5zZTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGNvdXJ0czogJ3NoYXJlZCcsXG4gICAgICAgICAgY3VycmVuY3k6ICdmZWRlcmFsJyxcbiAgICAgICAgICBlbGVjdGlvbnM6ICdzdGF0ZScsXG4gICAgICAgIH0sXG4gICAgICAgIGNoZWNrc1dlaWdodDogMC45LFxuICAgICAgICBwcm9maWxlTm90ZTogJ0dyb3dpbmcgcG9wdWxvdXMgc3RhdGUuIEZhdm9ycyBwb3B1bGF0aW9uIHdlaWdodCBpbiBDb25ncmVzcyB3aGlsZSByZXNlcnZpbmcgbG9jYWwgZWxlY3Rpb25zIGFuZCBzaGFyZWQgdGF4ZXMuJyxcbiAgICAgIH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3NjJyxcbiAgICAgIGFiYnI6ICdTQycsXG4gICAgICBuYW1lOiAnU291dGggQ2Fyb2xpbmEnLFxuICAgICAgYmxvYzogJ3BvcHVsb3VzJyxcbiAgICAgIGRlc2tYOiA3MTUsXG4gICAgICBkZXNrWTogODQwLFxuICAgICAgcHJlZmVyZW5jZXM6IHtcbiAgICAgICAgcmVwTGVhbjogMC41NSxcbiAgICAgICAgcHJlZmVycmVkUG93ZXJzOiB7XG4gICAgICAgICAgdGF4YXRpb246ICdzaGFyZWQnLFxuICAgICAgICAgIGNvbW1lcmNlOiAnc2hhcmVkJyxcbiAgICAgICAgICBkZWZlbnNlOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY291cnRzOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY3VycmVuY3k6ICdmZWRlcmFsJyxcbiAgICAgICAgICBlbGVjdGlvbnM6ICdzdGF0ZScsXG4gICAgICAgIH0sXG4gICAgICAgIGNoZWNrc1dlaWdodDogMS4wLFxuICAgICAgICBwcm9maWxlTm90ZTogJ0V4cG9ydC1kcml2ZW4gY29hc3RhbCBzdGF0ZS4gU2Vla3MgZmVkZXJhbCBkZWZlbnNlIGFuZCBjb3VydHMgd2hpbGUgZ3VhcmRpbmcgbG9jYWwgc3RhdGUgcHJlcm9nYXRpdmVzLicsXG4gICAgICB9LFxuICAgIH0sXG5cbiAgICAvLyBSSUdIVCBXSU5HIFx1MjAxNCBTTUFMTCAvIEVRVUFMLVNUQVRFIEJMT0MgKDYpXG4gICAge1xuICAgICAgaWQ6ICduaicsXG4gICAgICBhYmJyOiAnTkonLFxuICAgICAgbmFtZTogJ05ldyBKZXJzZXknLFxuICAgICAgYmxvYzogJ3NtYWxsJyxcbiAgICAgIGRlc2tYOiAxMzE1LFxuICAgICAgZGVza1k6IDQ3NSxcbiAgICAgIHByZWZlcmVuY2VzOiB7XG4gICAgICAgIHJlcExlYW46IC0wLjk1LFxuICAgICAgICBwcmVmZXJyZWRQb3dlcnM6IHtcbiAgICAgICAgICB0YXhhdGlvbjogJ3NoYXJlZCcsXG4gICAgICAgICAgY29tbWVyY2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBkZWZlbnNlOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY291cnRzOiAnc2hhcmVkJyxcbiAgICAgICAgICBjdXJyZW5jeTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGVsZWN0aW9uczogJ3N0YXRlJyxcbiAgICAgICAgfSxcbiAgICAgICAgY2hlY2tzV2VpZ2h0OiAxLjAsXG4gICAgICAgIHByb2ZpbGVOb3RlOiAnQ2hhbXBpb24gb2YgdGhlIE5ldyBKZXJzZXkgUGxhbi4gV2lsbCB3YWxrIG91dCB1bmxlc3Mgc21hbGwgc3RhdGVzIHJlY2VpdmUgZXF1YWwgc3RhbmRpbmcgaW4gdGhlIFNlbmF0ZS4nLFxuICAgICAgfSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnZGUnLFxuICAgICAgYWJicjogJ0RFJyxcbiAgICAgIG5hbWU6ICdEZWxhd2FyZScsXG4gICAgICBibG9jOiAnc21hbGwnLFxuICAgICAgZGVza1g6IDE1NzAsXG4gICAgICBkZXNrWTogNDY1LFxuICAgICAgcHJlZmVyZW5jZXM6IHtcbiAgICAgICAgcmVwTGVhbjogLTAuOSxcbiAgICAgICAgcHJlZmVycmVkUG93ZXJzOiB7XG4gICAgICAgICAgdGF4YXRpb246ICdmZWRlcmFsJyxcbiAgICAgICAgICBjb21tZXJjZTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGRlZmVuc2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBjb3VydHM6ICdmZWRlcmFsJyxcbiAgICAgICAgICBjdXJyZW5jeTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGVsZWN0aW9uczogJ3N0YXRlJyxcbiAgICAgICAgfSxcbiAgICAgICAgY2hlY2tzV2VpZ2h0OiAxLjAsXG4gICAgICAgIHByb2ZpbGVOb3RlOiAnVW5kZXIgc3RyaWN0IGluc3RydWN0aW9ucyB0byBzZWN1cmUgZXF1YWwgU2VuYXRlIHZvdGVzLiBPbmNlIHByb3RlY3RlZCwgZWFnZXIgdG8gcmF0aWZ5IGEgc3Ryb25nIGZlZGVyYWwgdW5pb24uJyxcbiAgICAgIH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2N0JyxcbiAgICAgIGFiYnI6ICdDVCcsXG4gICAgICBuYW1lOiAnQ29ubmVjdGljdXQnLFxuICAgICAgYmxvYzogJ3NtYWxsJyxcbiAgICAgIGRlc2tYOiAxMzI1LFxuICAgICAgZGVza1k6IDY1NSxcbiAgICAgIHByZWZlcmVuY2VzOiB7XG4gICAgICAgIHJlcExlYW46IC0wLjQ1LFxuICAgICAgICBwcmVmZXJyZWRQb3dlcnM6IHtcbiAgICAgICAgICB0YXhhdGlvbjogJ3NoYXJlZCcsXG4gICAgICAgICAgY29tbWVyY2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBkZWZlbnNlOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY291cnRzOiAnZmVkZXJhbCcsXG4gICAgICAgICAgY3VycmVuY3k6ICdmZWRlcmFsJyxcbiAgICAgICAgICBlbGVjdGlvbnM6ICdzdGF0ZScsXG4gICAgICAgIH0sXG4gICAgICAgIGNoZWNrc1dlaWdodDogMS4zLFxuICAgICAgICBwcm9maWxlTm90ZTogJ0FyY2hpdGVjdCBvZiB0aGUgR3JlYXQgQ29tcHJvbWlzZS4gU3Ryb25nbHkgcmV3YXJkcyBhIGJpY2FtZXJhbCBDb25ncmVzcyBibGVuZGluZyBIb3VzZSBwb3B1bGF0aW9uIGFuZCBlcXVhbCBTZW5hdGUuJyxcbiAgICAgIH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ21kJyxcbiAgICAgIGFiYnI6ICdNRCcsXG4gICAgICBuYW1lOiAnTWFyeWxhbmQnLFxuICAgICAgYmxvYzogJ3NtYWxsJyxcbiAgICAgIGRlc2tYOiAxNjIwLFxuICAgICAgZGVza1k6IDY0NSxcbiAgICAgIHByZWZlcmVuY2VzOiB7XG4gICAgICAgIHJlcExlYW46IC0wLjYsXG4gICAgICAgIHByZWZlcnJlZFBvd2Vyczoge1xuICAgICAgICAgIHRheGF0aW9uOiAnc2hhcmVkJyxcbiAgICAgICAgICBjb21tZXJjZTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGRlZmVuc2U6ICdmZWRlcmFsJyxcbiAgICAgICAgICBjb3VydHM6ICdmZWRlcmFsJyxcbiAgICAgICAgICBjdXJyZW5jeTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGVsZWN0aW9uczogJ3N0YXRlJyxcbiAgICAgICAgfSxcbiAgICAgICAgY2hlY2tzV2VpZ2h0OiAxLjE1LFxuICAgICAgICBwcm9maWxlTm90ZTogJ0NoZXNhcGVha2UgbW9kZXJhdGUuIERlc3Bpc2VzIGJhY2tyb29tIGxvYmJ5aW5nOyByZXdhcmRzIGJhbGFuY2VkIGJpY2FtZXJhbCBmZWRlcmFsaXNtIGFuZCBpbmRlcGVuZGVudCBjb3VydHMuJyxcbiAgICAgIH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ25oJyxcbiAgICAgIGFiYnI6ICdOSCcsXG4gICAgICBuYW1lOiAnTmV3IEhhbXBzaGlyZScsXG4gICAgICBibG9jOiAnc21hbGwnLFxuICAgICAgZGVza1g6IDEzMzUsXG4gICAgICBkZXNrWTogODQwLFxuICAgICAgcHJlZmVyZW5jZXM6IHtcbiAgICAgICAgcmVwTGVhbjogLTAuNyxcbiAgICAgICAgcHJlZmVycmVkUG93ZXJzOiB7XG4gICAgICAgICAgdGF4YXRpb246ICdzaGFyZWQnLFxuICAgICAgICAgIGNvbW1lcmNlOiAnZmVkZXJhbCcsXG4gICAgICAgICAgZGVmZW5zZTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGNvdXJ0czogJ3NoYXJlZCcsXG4gICAgICAgICAgY3VycmVuY3k6ICdmZWRlcmFsJyxcbiAgICAgICAgICBlbGVjdGlvbnM6ICdzdGF0ZScsXG4gICAgICAgIH0sXG4gICAgICAgIGNoZWNrc1dlaWdodDogMS4wLFxuICAgICAgICBwcm9maWxlTm90ZTogJ0ZydWdhbCBub3J0aGVybiBkZWxlZ2F0aW9uLiBJbnNpc3RzIG9uIGVxdWFsIFNlbmF0ZSBwcm90ZWN0aW9uIGFuZCBzaGFyZWQgdGF4YXRpb24gYmVmb3JlIGJhY2tpbmcgcmF0aWZpY2F0aW9uLicsXG4gICAgICB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdnYScsXG4gICAgICBhYmJyOiAnR0EnLFxuICAgICAgbmFtZTogJ0dlb3JnaWEnLFxuICAgICAgYmxvYzogJ3NtYWxsJyxcbiAgICAgIGRlc2tYOiAxNjQwLFxuICAgICAgZGVza1k6IDgzMCxcbiAgICAgIHByZWZlcmVuY2VzOiB7XG4gICAgICAgIHJlcExlYW46IC0wLjUsXG4gICAgICAgIHByZWZlcnJlZFBvd2Vyczoge1xuICAgICAgICAgIHRheGF0aW9uOiAnc2hhcmVkJyxcbiAgICAgICAgICBjb21tZXJjZTogJ3NoYXJlZCcsXG4gICAgICAgICAgZGVmZW5zZTogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGNvdXJ0czogJ2ZlZGVyYWwnLFxuICAgICAgICAgIGN1cnJlbmN5OiAnZmVkZXJhbCcsXG4gICAgICAgICAgZWxlY3Rpb25zOiAnc3RhdGUnLFxuICAgICAgICB9LFxuICAgICAgICBjaGVja3NXZWlnaHQ6IDAuOSxcbiAgICAgICAgcHJvZmlsZU5vdGU6ICdFeHBvc2VkIGZyb250aWVyIHN0YXRlLiBOZWVkcyBmZWRlcmFsIGRlZmVuc2UgdXJnZW50bHkgYW5kIGJhY2tzIGEgZmFpciBiaWNhbWVyYWwgY29tcHJvbWlzZS4nLFxuICAgICAgfSxcbiAgICB9LFxuICBdO1xuXG4gIHJldHVybiByYXcubWFwKChkKSA9PiAoe1xuICAgIC4uLmQsXG4gICAgYXBwcm92YWw6IGQuYmxvYyA9PT0gJ3BvcHVsb3VzJyA/IDU0IDogMzYsXG4gICAgdGVuc2lvbjogZC5ibG9jID09PSAnc21hbGwnID8gMzQgOiAyMCxcbiAgICB3YWxrZWRPdXQ6IGZhbHNlLFxuICAgIGNhdWN1c0Nvb2xkb3duOiAwLFxuICAgIGFwcHJvdmFsQm9udXM6IDAsXG4gIH0pKTtcbn1cbiIsICJpbXBvcnQge1xuICBBY3RpdmVDcmlzaXMsXG4gIENoYW1iZXJNb2RlLFxuICBDb252ZW50aW9uTWV0cmljcyxcbiAgRHJhZnRDb25maWcsXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBQb3dlcktleSxcbiAgUG93ZXJPd25lcixcbiAgU2VwYXJhdGlvbkNoZWNrcyxcbiAgU3RhdGVEZWxlZ2F0aW9uLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBjcmVhdGVJbml0aWFsRGVsZWdhdGlvbnMsXG4gIGNyZWF0ZUluaXRpYWxEcmFmdCxcbiAgTEFORE1BUktTLFxuICBQT1dFUl9NRVRBLFxufSBmcm9tICcuLi9kYXRhL2NvbnZlbnRpb25EYXRhJztcblxuY29uc3QgU1VQUE9SVF9USFJFU0hPTEQgPSA2MjtcbmNvbnN0IFdPUktBQklMSVRZX1RIUkVTSE9MRCA9IDcwO1xuY29uc3QgUkVRVUlSRURfU1RBVEVTID0gOTtcbmNvbnN0IE1BWF9XQUxLT1VUUyA9IDQ7IC8vIDQgd2Fsa291dHMgbGVhdmVzIG9ubHkgOCBzdGF0ZXMgLT4gY2Fubm90IHJlYWNoIDlcblxuZXhwb3J0IGNsYXNzIENvbnN0aXR1dGlvblNpbSB7XG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgcHVibGljIG91dGNvbWU6IEdhbWVTdGF0ZVNuYXBzaG90WydvdXRjb21lJ10gPSAnbm9uZSc7XG4gIHB1YmxpYyBkYXkgPSAxO1xuICBwdWJsaWMgcmVhZG9ubHkgbWF4RGF5cyA9IDEwMDtcbiAgcHVibGljIHNjb3JlID0gMDtcblxuICBwdWJsaWMgZHJhZnQ6IERyYWZ0Q29uZmlnID0gY3JlYXRlSW5pdGlhbERyYWZ0KCk7XG4gIHB1YmxpYyBzdGF0ZXM6IFN0YXRlRGVsZWdhdGlvbltdID0gY3JlYXRlSW5pdGlhbERlbGVnYXRpb25zKCk7XG4gIHB1YmxpYyBhY3RpdmVDcmlzaXM6IEFjdGl2ZUNyaXNpcyB8IG51bGwgPSBudWxsO1xuXG4gIHB1YmxpYyByZWNlc3NDb29sZG93biA9IDA7XG4gIHB1YmxpYyByZWNlc3NBY3RpdmVUaW1lciA9IDA7XG4gIHB1YmxpYyB0b2FzdCA9ICcnO1xuICBwcml2YXRlIHRvYXN0VGltZXIgPSAwO1xuXG4gIHByaXZhdGUgZGF5QWNjdW0gPSAwO1xuICBwcml2YXRlIGNyaXNpc1RpbWVyID0gMTQ7XG4gIHByaXZhdGUgY3Jpc2lzU2VxID0gMDtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgcGxheWVyUG9zOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBtb3Zpbmc6IGJvb2xlYW4gfSA9IHtcbiAgICB4OiBMQU5ETUFSS1MuZHJhZnRUYWJsZS54LFxuICAgIHk6IExBTkRNQVJLUy5kcmFmdFRhYmxlLnkgLSAxMDUsXG4gICAgbW92aW5nOiBmYWxzZSxcbiAgfTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlY29tcHV0ZUFsbEFwcHJvdmFscyh0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldChzdGFydFBsYXlpbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHN0YXJ0UGxheWluZyA/ICdwbGF5aW5nJyA6ICd0aXRsZSc7XG4gICAgdGhpcy5vdXRjb21lID0gJ25vbmUnO1xuICAgIHRoaXMuZGF5ID0gMTtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmRyYWZ0ID0gY3JlYXRlSW5pdGlhbERyYWZ0KCk7XG4gICAgdGhpcy5zdGF0ZXMgPSBjcmVhdGVJbml0aWFsRGVsZWdhdGlvbnMoKTtcbiAgICB0aGlzLmFjdGl2ZUNyaXNpcyA9IG51bGw7XG4gICAgdGhpcy5yZWNlc3NDb29sZG93biA9IDA7XG4gICAgdGhpcy5yZWNlc3NBY3RpdmVUaW1lciA9IDA7XG4gICAgdGhpcy5kYXlBY2N1bSA9IDA7XG4gICAgdGhpcy5jcmlzaXNUaW1lciA9IDEyO1xuICAgIHRoaXMuY3Jpc2lzU2VxID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMucGxheWVyUG9zID0geyB4OiBMQU5ETUFSS1MuZHJhZnRUYWJsZS54LCB5OiBMQU5ETUFSS1MuZHJhZnRUYWJsZS55IC0gMTA1LCBtb3Zpbmc6IGZhbHNlIH07XG4gICAgdGhpcy5yZWNvbXB1dGVBbGxBcHByb3ZhbHModHJ1ZSk7XG4gICAgdGhpcy5zZXRUb2FzdChcbiAgICAgIHN0YXJ0UGxheWluZ1xuICAgICAgICA/ICdTZXNzaW9uIGNvbnZlbmVkISBWaXNpdCB0aGUgRHJhZnQgVGFibGUgb3IgU3RhdGUgRGVza3MgdG8gZm9yZ2UgYSA5LXN0YXRlIGNvbXByb21pc2UuJ1xuICAgICAgICA6ICcnLFxuICAgICAgNVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gIH1cblxuICBwdWJsaWMgaXNQYXVzZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMucGF1c2VkO1xuICB9XG5cbiAgcHVibGljIHNldFRvYXN0KG1lc3NhZ2U6IHN0cmluZywgZHVyYXRpb24gPSA0LjIpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0ID0gbWVzc2FnZTtcbiAgICB0aGlzLnRvYXN0VGltZXIgPSBkdXJhdGlvbjtcbiAgfVxuXG4gIHB1YmxpYyBzZXRDaGFtYmVyTW9kZShtb2RlOiBDaGFtYmVyTW9kZSk6IHZvaWQge1xuICAgIHRoaXMuZHJhZnQuY2hhbWJlck1vZGUgPSBtb2RlO1xuICAgIGlmIChtb2RlID09PSAndmlyZ2luaWEnKSB7XG4gICAgICB0aGlzLmRyYWZ0LmhvdXNlUG9wV2VpZ2h0ID0gOTA7XG4gICAgICB0aGlzLmRyYWZ0LnNlbmF0ZUVxdWFsV2VpZ2h0ID0gMTU7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnbmV3X2plcnNleScpIHtcbiAgICAgIHRoaXMuZHJhZnQuaG91c2VQb3BXZWlnaHQgPSAxNTtcbiAgICAgIHRoaXMuZHJhZnQuc2VuYXRlRXF1YWxXZWlnaHQgPSA5NTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gR3JlYXQgQ29tcHJvbWlzZSBzd2VldCBzcG90IGRlZmF1bHQgd2hlbiBzd2l0Y2hpbmcgdG8gYmljYW1lcmFsXG4gICAgICB0aGlzLmRyYWZ0LmhvdXNlUG9wV2VpZ2h0ID0gODU7XG4gICAgICB0aGlzLmRyYWZ0LnNlbmF0ZUVxdWFsV2VpZ2h0ID0gOTU7XG4gICAgfVxuICAgIHRoaXMucmVjb21wdXRlQWxsQXBwcm92YWxzKGZhbHNlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRIb3VzZVBvcFdlaWdodCh3ZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZHJhZnQuaG91c2VQb3BXZWlnaHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQod2VpZ2h0KSkpO1xuICAgIHRoaXMucmVjb21wdXRlQWxsQXBwcm92YWxzKGZhbHNlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTZW5hdGVFcXVhbFdlaWdodCh3ZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZHJhZnQuc2VuYXRlRXF1YWxXZWlnaHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQod2VpZ2h0KSkpO1xuICAgIHRoaXMucmVjb21wdXRlQWxsQXBwcm92YWxzKGZhbHNlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQb3dlck93bmVyKGtleTogUG93ZXJLZXksIG93bmVyOiBQb3dlck93bmVyKTogdm9pZCB7XG4gICAgdGhpcy5kcmFmdC5wb3dlcnNba2V5XSA9IG93bmVyO1xuICAgIHRoaXMucmVjb21wdXRlQWxsQXBwcm92YWxzKGZhbHNlKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVDaGVjayhrZXk6IGtleW9mIFNlcGFyYXRpb25DaGVja3MpOiB2b2lkIHtcbiAgICB0aGlzLmRyYWZ0LmNoZWNrc1trZXldID0gIXRoaXMuZHJhZnQuY2hlY2tzW2tleV07XG4gICAgdGhpcy5yZWNvbXB1dGVBbGxBcHByb3ZhbHMoZmFsc2UpO1xuICB9XG5cbiAgLyoqIENvbXB1dGVzIHRoZSB0YXJnZXQgYXBwcm92YWwgKDAuLjEwMCkgZm9yIGEgc2luZ2xlIHN0YXRlIGJhc2VkIG9uIHRoZSBjdXJyZW50IGRyYWZ0LiAqL1xuICBwdWJsaWMgZXZhbHVhdGVTdGF0ZVRhcmdldChzdGF0ZTogU3RhdGVEZWxlZ2F0aW9uKToge1xuICAgIHRhcmdldDogbnVtYmVyO1xuICAgIHJlYXNvbnM6IHN0cmluZ1tdO1xuICB9IHtcbiAgICBjb25zdCByZWFzb25zOiBzdHJpbmdbXSA9IFtdO1xuICAgIGNvbnN0IHsgY2hhbWJlck1vZGUsIGhvdXNlUG9wV2VpZ2h0LCBzZW5hdGVFcXVhbFdlaWdodCwgcG93ZXJzLCBjaGVja3MgfSA9IHRoaXMuZHJhZnQ7XG5cbiAgICAvLyAxLiBSZXByZXNlbnRhdGlvbiBzY29yZSAoMC4uNDQpXG4gICAgbGV0IHJlcFNjb3JlID0gMjA7XG4gICAgY29uc3QgaXNQb3AgPSBzdGF0ZS5ibG9jID09PSAncG9wdWxvdXMnO1xuICAgIGlmIChjaGFtYmVyTW9kZSA9PT0gJ2JpY2FtZXJhbCcpIHtcbiAgICAgIGNvbnN0IGhvdXNlRml0ID0gaXNQb3AgPyBob3VzZVBvcFdlaWdodCAvIDEwMCA6IDEgLSBNYXRoLmFicyhob3VzZVBvcFdlaWdodCAtIDc1KSAvIDEwMDtcbiAgICAgIGNvbnN0IHNlbmF0ZUZpdCA9IGlzUG9wID8gMC41NSArICgxMDAgLSBzZW5hdGVFcXVhbFdlaWdodCkgLyAyNTAgOiBzZW5hdGVFcXVhbFdlaWdodCAvIDEwMDtcbiAgICAgIC8vIENvbm5lY3RpY3V0IC8gR3JlYXQgQ29tcHJvbWlzZSBib251cyB3aGVuIEhvdXNlIGlzIHBvcHVsYXRpb24taGVhdnkgYW5kIFNlbmF0ZSBpcyBlcXVhbC1oZWF2eVxuICAgICAgY29uc3QgaXNHcmVhdENvbXByb21pc2UgPSBob3VzZVBvcFdlaWdodCA+PSA2NSAmJiBzZW5hdGVFcXVhbFdlaWdodCA+PSA3NTtcbiAgICAgIHJlcFNjb3JlID0gMjIgKyBob3VzZUZpdCAqIDExICsgc2VuYXRlRml0ICogMTEgKyAoaXNHcmVhdENvbXByb21pc2UgPyA1IDogMCk7XG4gICAgICBpZiAoaXNHcmVhdENvbXByb21pc2UpIHtcbiAgICAgICAgcmVhc29ucy5wdXNoKCdTdXBwb3J0cyB0aGUgYmljYW1lcmFsIEdyZWF0IENvbXByb21pc2UgKEhvdXNlIGJ5IHBvcHVsYXRpb24sIGVxdWFsIFNlbmF0ZSkuJyk7XG4gICAgICB9IGVsc2UgaWYgKCFpc1BvcCAmJiBzZW5hdGVFcXVhbFdlaWdodCA8IDcwKSB7XG4gICAgICAgIHJlYXNvbnMucHVzaCgnRGVtYW5kcyBlcXVhbCBzdGF0ZSB2b3RlcyBpbiB0aGUgU2VuYXRlIHRvIHByb3RlY3Qgc21hbGwgc3RhdGVzLicpO1xuICAgICAgfSBlbHNlIGlmIChpc1BvcCAmJiBob3VzZVBvcFdlaWdodCA8IDY1KSB7XG4gICAgICAgIHJlYXNvbnMucHVzaCgnV2FudHMgc3Ryb25nZXIgcG9wdWxhdGlvbiB3ZWlnaHRpbmcgaW4gdGhlIEhvdXNlIG9mIFJlcHJlc2VudGF0aXZlcy4nKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGNoYW1iZXJNb2RlID09PSAndmlyZ2luaWEnKSB7XG4gICAgICBpZiAoaXNQb3ApIHtcbiAgICAgICAgcmVwU2NvcmUgPSAzMCArIChob3VzZVBvcFdlaWdodCAvIDEwMCkgKiAxMjtcbiAgICAgICAgcmVhc29ucy5wdXNoKCdXZWxjb21lcyBWaXJnaW5pYSBQbGFuIHBvcHVsYXRpb24gd2VpZ2h0LCB0aG91Z2ggc21hbGwgc3RhdGVzIGFyZSBmdXJpb3VzLicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmVwU2NvcmUgPSA4ICsgKCgxMDAgLSBob3VzZVBvcFdlaWdodCkgLyAxMDApICogMTI7XG4gICAgICAgIHJlYXNvbnMucHVzaCgnVGhyZWF0ZW5zIHdhbGtvdXQgb3ZlciB1bmljYW1lcmFsIHBvcHVsYXRpb24gcGxhbiAod2FudHMgZXF1YWwgU2VuYXRlISkuJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIG5ld19qZXJzZXlcbiAgICAgIGlmICghaXNQb3ApIHtcbiAgICAgICAgcmVwU2NvcmUgPSAzMiArIChzZW5hdGVFcXVhbFdlaWdodCAvIDEwMCkgKiAxMDtcbiAgICAgICAgcmVhc29ucy5wdXNoKCdBcHByb3ZlcyBOZXcgSmVyc2V5IGVxdWFsLXN0YXRlIHByb3RlY3Rpb24sIHRob3VnaCBsYXJnZSBzdGF0ZXMgcmVzaXN0LicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmVwU2NvcmUgPSAxMCArIChob3VzZVBvcFdlaWdodCAvIDEwMCkgKiAxMjtcbiAgICAgICAgcmVhc29ucy5wdXNoKCdPcHBvc2VzIHVuaWNhbWVyYWwgZXF1YWwtc3RhdGUgdm90aW5nOyBkZW1hbmRzIGEgcG9wdWxhdGlvbi1iYXNlZCBIb3VzZS4nKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBGZWRlcmFsIHZzLiBTdGF0ZSBwb3dlcnMgc2NvcmUgKDAuLjM2KVxuICAgIGxldCBwb3dlclBvaW50cyA9IDA7XG4gICAgbGV0IG1pc21hdGNoZXMgPSAwO1xuICAgIGNvbnN0IGtleXMgPSBPYmplY3Qua2V5cyhQT1dFUl9NRVRBKSBhcyBQb3dlcktleVtdO1xuICAgIGZvciAoY29uc3QgayBvZiBrZXlzKSB7XG4gICAgICBjb25zdCBjaG9zZW4gPSBwb3dlcnNba107XG4gICAgICBjb25zdCBpZGVhbCA9IHN0YXRlLnByZWZlcmVuY2VzLnByZWZlcnJlZFBvd2Vyc1trXTtcbiAgICAgIGlmIChjaG9zZW4gPT09IGlkZWFsKSB7XG4gICAgICAgIHBvd2VyUG9pbnRzICs9IDY7XG4gICAgICB9IGVsc2UgaWYgKGNob3NlbiA9PT0gJ3NoYXJlZCcgfHwgaWRlYWwgPT09ICdzaGFyZWQnKSB7XG4gICAgICAgIHBvd2VyUG9pbnRzICs9IDMuNTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHBvd2VyUG9pbnRzICs9IDE7XG4gICAgICAgIG1pc21hdGNoZXMrKztcbiAgICAgICAgaWYgKG1pc21hdGNoZXMgPD0gMikge1xuICAgICAgICAgIGNvbnN0IHdhbnRUZXh0ID0gaWRlYWwgPT09ICdmZWRlcmFsJyA/ICdGZWRlcmFsJyA6ICdTdGF0ZS1yZXNlcnZlZCc7XG4gICAgICAgICAgcmVhc29ucy5wdXNoKGBQcmVmZXJzICR7UE9XRVJfTUVUQVtrXS5sYWJlbH0gdG8gYmUgJHt3YW50VGV4dH0uYCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBTZXBhcmF0aW9uIG9mIHBvd2VycyBzY29yZSAoMC4uMjApXG4gICAgY29uc3QgYWN0aXZlQ2hlY2tzID1cbiAgICAgIChjaGVja3MucHJlc2lkZW50aWFsVmV0byA/IDEgOiAwKSArXG4gICAgICAoY2hlY2tzLmp1ZGljaWFsUmV2aWV3ID8gMSA6IDApICtcbiAgICAgIChjaGVja3Muc2VuYXRlQ29uZmlybWF0aW9uID8gMSA6IDApICtcbiAgICAgIChjaGVja3MuaG91c2VSZXZlbnVlT3JpZ2luID8gMSA6IDApO1xuICAgIGNvbnN0IGNoZWNrc1BvaW50cyA9IE1hdGgubWluKDIwLCAoYWN0aXZlQ2hlY2tzIC8gNCkgKiAxOCAqIHN0YXRlLnByZWZlcmVuY2VzLmNoZWNrc1dlaWdodCk7XG4gICAgaWYgKGFjdGl2ZUNoZWNrcyA8IDMpIHtcbiAgICAgIHJlYXNvbnMucHVzaCgnV2FudHMgc3Ryb25nZXIgMy1icmFuY2ggY2hlY2tzICYgYmFsYW5jZXMgaW4gdGhlIEluc3RpdHV0aW9uYWwgQXJjaGl0ZWN0dXJlLicpO1xuICAgIH0gZWxzZSB7XG4gICAgICByZWFzb25zLnB1c2goJ0VuY291cmFnZWQgYnkgY2xlYXIgc2VwYXJhdGlvbiBvZiBMZWdpc2xhdGl2ZSwgRXhlY3V0aXZlLCBhbmQgSnVkaWNpYWwgY2hlY2tzLicpO1xuICAgIH1cblxuICAgIGNvbnN0IHRvdGFsID0gTWF0aC5tYXgoXG4gICAgICA1LFxuICAgICAgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHJlcFNjb3JlICsgcG93ZXJQb2ludHMgKyBjaGVja3NQb2ludHMgKyBzdGF0ZS5hcHByb3ZhbEJvbnVzKSlcbiAgICApO1xuICAgIHJldHVybiB7IHRhcmdldDogdG90YWwsIHJlYXNvbnMgfTtcbiAgfVxuXG4gIHB1YmxpYyByZWNvbXB1dGVBbGxBcHByb3ZhbHMoc25hcEltbWVkaWF0ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0ZXMpIHtcbiAgICAgIGlmIChzdC53YWxrZWRPdXQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgeyB0YXJnZXQgfSA9IHRoaXMuZXZhbHVhdGVTdGF0ZVRhcmdldChzdCk7XG4gICAgICBpZiAoc25hcEltbWVkaWF0ZSkge1xuICAgICAgICBzdC5hcHByb3ZhbCA9IHRhcmdldDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE1vdmUgYnJpc2tseSB0b3dhcmQgdGFyZ2V0IHNvIHBsYXllciBzZWVzIGltbWVkaWF0ZSBjbGVhciBmZWVkYmFja1xuICAgICAgICBzdC5hcHByb3ZhbCA9IE1hdGgucm91bmQoc3QuYXBwcm92YWwgKyAodGFyZ2V0IC0gc3QuYXBwcm92YWwpICogMC43Mik7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMudXBkYXRlU2NvcmUoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRNZXRyaWNzKCk6IENvbnZlbnRpb25NZXRyaWNzIHtcbiAgICBsZXQgc3VwcG9ydGluZ1N0YXRlcyA9IDA7XG4gICAgbGV0IGFjdGl2ZVN0YXRlcyA9IDA7XG4gICAgbGV0IHdhbGtlZE91dFN0YXRlcyA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGVzKSB7XG4gICAgICBpZiAoc3Qud2Fsa2VkT3V0KSB7XG4gICAgICAgIHdhbGtlZE91dFN0YXRlcysrO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlU3RhdGVzKys7XG4gICAgICAgIGlmIChzdC5hcHByb3ZhbCA+PSBTVVBQT1JUX1RIUkVTSE9MRCkge1xuICAgICAgICAgIHN1cHBvcnRpbmdTdGF0ZXMrKztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZlZGVyYWxpc20gYmFsYW5jZSAoMCA9IHB1cmUgY29uZmVkZXJhdGlvbi9zdGF0ZSwgMTAwID0gdG90YWwgY2VudHJhbGl6YXRpb247IGlkZWFsIDQ1Li43OClcbiAgICBsZXQgZmVkU3VtID0gMDtcbiAgICBsZXQgd2VpZ2h0U3VtID0gMDtcbiAgICBmb3IgKGNvbnN0IGsgb2YgT2JqZWN0LmtleXMoUE9XRVJfTUVUQSkgYXMgUG93ZXJLZXlbXSkge1xuICAgICAgY29uc3QgdyA9IFBPV0VSX01FVEFba10uZmVkZXJhbFdlaWdodDtcbiAgICAgIHdlaWdodFN1bSArPSB3O1xuICAgICAgY29uc3Qgb3duZXIgPSB0aGlzLmRyYWZ0LnBvd2Vyc1trXTtcbiAgICAgIGlmIChvd25lciA9PT0gJ2ZlZGVyYWwnKSBmZWRTdW0gKz0gdztcbiAgICAgIGVsc2UgaWYgKG93bmVyID09PSAnc2hhcmVkJykgZmVkU3VtICs9IHcgKiAwLjU1O1xuICAgIH1cbiAgICBjb25zdCBmZWRlcmFsQmFsYW5jZSA9IE1hdGgucm91bmQoKGZlZFN1bSAvIHdlaWdodFN1bSkgKiAxMDApO1xuXG4gICAgLy8gQ2hlY2tzIHNjb3JlICgwLi4xMDApXG4gICAgY29uc3QgYyA9IHRoaXMuZHJhZnQuY2hlY2tzO1xuICAgIGNvbnN0IGNoZWNrc0NvdW50ID1cbiAgICAgIChjLnByZXNpZGVudGlhbFZldG8gPyAxIDogMCkgK1xuICAgICAgKGMuanVkaWNpYWxSZXZpZXcgPyAxIDogMCkgK1xuICAgICAgKGMuc2VuYXRlQ29uZmlybWF0aW9uID8gMSA6IDApICtcbiAgICAgIChjLmhvdXNlUmV2ZW51ZU9yaWdpbiA/IDEgOiAwKTtcbiAgICBjb25zdCBjaGVja3NTY29yZSA9IGNoZWNrc0NvdW50ICogMjU7XG5cbiAgICAvLyBXb3JrYWJpbGl0eSAoMC4uMTAwKTogbmVlZHMgdmlhYmxlIG5hdGlvbmFsIHBvd2VycyAoZGVmZW5zZSwgY29tbWVyY2UsIHRheGF0aW9uL2N1cnJlbmN5KSwgY2hlY2tzLCBhbmQgY2hhbWJlciBzdGFiaWxpdHlcbiAgICBsZXQgd29ya2FiaWxpdHkgPSAwO1xuICAgIGlmICh0aGlzLmRyYWZ0LmNoYW1iZXJNb2RlID09PSAnYmljYW1lcmFsJykgd29ya2FiaWxpdHkgKz0gMjY7XG4gICAgZWxzZSB3b3JrYWJpbGl0eSArPSAxNDtcblxuICAgIGlmICh0aGlzLmRyYWZ0LnBvd2Vycy5kZWZlbnNlID09PSAnZmVkZXJhbCcpIHdvcmthYmlsaXR5ICs9IDE0O1xuICAgIGVsc2UgaWYgKHRoaXMuZHJhZnQucG93ZXJzLmRlZmVuc2UgPT09ICdzaGFyZWQnKSB3b3JrYWJpbGl0eSArPSA4O1xuXG4gICAgaWYgKHRoaXMuZHJhZnQucG93ZXJzLmNvbW1lcmNlID09PSAnZmVkZXJhbCcpIHdvcmthYmlsaXR5ICs9IDEyO1xuICAgIGVsc2UgaWYgKHRoaXMuZHJhZnQucG93ZXJzLmNvbW1lcmNlID09PSAnc2hhcmVkJykgd29ya2FiaWxpdHkgKz0gNztcblxuICAgIGlmICh0aGlzLmRyYWZ0LnBvd2Vycy50YXhhdGlvbiAhPT0gJ3N0YXRlJykgd29ya2FiaWxpdHkgKz0gMTA7XG4gICAgaWYgKHRoaXMuZHJhZnQucG93ZXJzLmNvdXJ0cyAhPT0gJ3N0YXRlJykgd29ya2FiaWxpdHkgKz0gODtcbiAgICBpZiAodGhpcy5kcmFmdC5wb3dlcnMuY3VycmVuY3kgPT09ICdmZWRlcmFsJykgd29ya2FiaWxpdHkgKz0gNjtcbiAgICAvLyBLZWVwaW5nIGxvY2FsIGVsZWN0aW9ucyB3aXRoIHN0YXRlcyBwcmV2ZW50cyBvdmVyLWNlbnRyYWxpemF0aW9uIGJhY2tsYXNoXG4gICAgaWYgKHRoaXMuZHJhZnQucG93ZXJzLmVsZWN0aW9ucyAhPT0gJ2ZlZGVyYWwnKSB3b3JrYWJpbGl0eSArPSA0O1xuXG4gICAgd29ya2FiaWxpdHkgKz0gTWF0aC5yb3VuZChjaGVja3NTY29yZSAqIDAuMik7XG4gICAgd29ya2FiaWxpdHkgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHdvcmthYmlsaXR5KSk7XG5cbiAgICBjb25zdCBjYW5SYXRpZnkgPVxuICAgICAgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgc3VwcG9ydGluZ1N0YXRlcyA+PSBSRVFVSVJFRF9TVEFURVMgJiZcbiAgICAgIHdvcmthYmlsaXR5ID49IFdPUktBQklMSVRZX1RIUkVTSE9MRCAmJlxuICAgICAgd2Fsa2VkT3V0U3RhdGVzIDwgTUFYX1dBTEtPVVRTO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHN1cHBvcnRpbmdTdGF0ZXMsXG4gICAgICBhY3RpdmVTdGF0ZXMsXG4gICAgICB3YWxrZWRPdXRTdGF0ZXMsXG4gICAgICB3b3JrYWJpbGl0eSxcbiAgICAgIGZlZGVyYWxCYWxhbmNlLFxuICAgICAgY2hlY2tzU2NvcmUsXG4gICAgICBjYW5SYXRpZnksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2NvcmUoKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHRoaXMuZ2V0TWV0cmljcygpO1xuICAgIGNvbnN0IGF2Z0FwcHJvdmFsID1cbiAgICAgIHRoaXMuc3RhdGVzLnJlZHVjZSgoYWNjLCBzKSA9PiBhY2MgKyAocy53YWxrZWRPdXQgPyAwIDogcy5hcHByb3ZhbCksIDApIC9cbiAgICAgIE1hdGgubWF4KDEsIG0uYWN0aXZlU3RhdGVzKTtcbiAgICB0aGlzLnNjb3JlID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5yb3VuZChcbiAgICAgICAgbS5zdXBwb3J0aW5nU3RhdGVzICogMTIwICtcbiAgICAgICAgICBtLndvcmthYmlsaXR5ICogNCArXG4gICAgICAgICAgYXZnQXBwcm92YWwgKiAzIC1cbiAgICAgICAgICBtLndhbGtlZE91dFN0YXRlcyAqIDE4MCArXG4gICAgICAgICAgTWF0aC5tYXgoMCwgdGhpcy5tYXhEYXlzIC0gdGhpcy5kYXkpICogMlxuICAgICAgKVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgY2F1Y3VzV2l0aFN0YXRlKHN0YXRlSWQ6IHN0cmluZyk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGVzLmZpbmQoKHMpID0+IHMuaWQgPT09IHN0YXRlSWQpO1xuICAgIGlmICghc3QgfHwgc3Qud2Fsa2VkT3V0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdUaGlzIGRlbGVnYXRpb24gaGFzIGFscmVhZHkgd2Fsa2VkIG91dCBvZiB0aGUgaGFsbC4nIH07XG4gICAgfVxuICAgIGlmIChzdC5jYXVjdXNDb29sZG93biA+IDApIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG9rOiBmYWxzZSxcbiAgICAgICAgbWVzc2FnZTogYCR7c3QubmFtZX0gbmVlZHMgJHtNYXRoLmNlaWwoc3QuY2F1Y3VzQ29vbGRvd24pfXMgYmVmb3JlIGFub3RoZXIgcHJpdmF0ZSBjYXVjdXMuYCxcbiAgICAgIH07XG4gICAgfVxuICAgIHN0LmFwcHJvdmFsQm9udXMgPSBNYXRoLm1pbigyMiwgc3QuYXBwcm92YWxCb251cyArIDcpO1xuICAgIHN0LnRlbnNpb24gPSBNYXRoLm1heCgwLCBzdC50ZW5zaW9uIC0gMTgpO1xuICAgIHN0LmNhdWN1c0Nvb2xkb3duID0gMTQ7XG4gICAgdGhpcy5yZWNvbXB1dGVBbGxBcHByb3ZhbHMoZmFsc2UpO1xuICAgIGNvbnN0IG1zZyA9IGBTaGFyZWQgZHJhZnQgbm90ZXMgd2l0aCAke3N0Lm5hbWV9OiArNyUgc3VwcG9ydCwgLTE4JSB0ZW5zaW9uLmA7XG4gICAgdGhpcy5zZXRUb2FzdChtc2cpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBtc2cgfTtcbiAgfVxuXG4gIC8qKiBUYWN0aWNhbCBBY3Rpb24gMTogVGVtcG9yYXJ5IFJlY2VzcyB0byBjb29sIHRlbXBlcnMgYW5kIGJyb2tlciBiYWNrcm9vbSBkZWFscyAqL1xuICBwdWJsaWMgdHJpZ2dlclJlY2VzcygpOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1Nlc3Npb24gbm90IGFjdGl2ZS4nIH07XG4gICAgaWYgKHRoaXMucmVjZXNzQ29vbGRvd24gPiAwKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIG1lc3NhZ2U6IGBSZWNlc3MgYmVsbCBhdmFpbGFibGUgaW4gJHtNYXRoLmNlaWwodGhpcy5yZWNlc3NDb29sZG93bil9cy5gLFxuICAgICAgfTtcbiAgICB9XG4gICAgdGhpcy5yZWNlc3NDb29sZG93biA9IDI2O1xuICAgIHRoaXMucmVjZXNzQWN0aXZlVGltZXIgPSA2O1xuXG4gICAgLy8gQ29vbCBkb3duIGV2ZXJ5IGFjdGl2ZSBkZWxlZ2F0aW9uIGFuZCBncmFudCBiYWNrcm9vbSBkZWFsIGJvb3N0IHRvIHRoZSAyIHRlbnNlc3Qgc3RhdGVzXG4gICAgY29uc3QgYWN0aXZlID0gdGhpcy5zdGF0ZXMuZmlsdGVyKChzKSA9PiAhcy53YWxrZWRPdXQpO1xuICAgIGNvbnN0IHRlbnNlc3QgPSBbLi4uYWN0aXZlXS5zb3J0KChhLCBiKSA9PiBiLnRlbnNpb24gLSBhLnRlbnNpb24pLnNsaWNlKDAsIDIpO1xuXG4gICAgZm9yIChjb25zdCBzdCBvZiBhY3RpdmUpIHtcbiAgICAgIHN0LnRlbnNpb24gPSBNYXRoLm1heCgwLCBzdC50ZW5zaW9uIC0gMjgpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRlbnNlc3QpIHtcbiAgICAgIHN0LmFwcHJvdmFsQm9udXMgPSBNYXRoLm1pbigyMiwgc3QuYXBwcm92YWxCb251cyArIDYpO1xuICAgICAgc3QudGVuc2lvbiA9IE1hdGgubWF4KDAsIHN0LnRlbnNpb24gLSAxMCk7XG4gICAgfVxuICAgIHRoaXMucmVjb21wdXRlQWxsQXBwcm92YWxzKGZhbHNlKTtcbiAgICBjb25zdCBuYW1lcyA9IHRlbnNlc3QubWFwKChzKSA9PiBzLm5hbWUpLmpvaW4oJyAmICcpO1xuICAgIGNvbnN0IG1zZyA9IGBUZW1wb3JhcnkgUmVjZXNzISBCYWNrcm9vbSB0YWxrcyBjYWxtZWQgdGhlIGhhbGwgYW5kIGVhc2VkICR7bmFtZXN9LmA7XG4gICAgdGhpcy5zZXRUb2FzdChtc2csIDQuOCk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZyB9O1xuICB9XG5cbiAgLyoqIFRhY3RpY2FsIEFjdGlvbiAyOiBCcmVhayBEZWFkbG9jayAoTGVhayBFbGl0ZSBJbnRlcmZlcmVuY2UgT1IgVHJhZGUgTWlub3IgUG93ZXIpICovXG4gIHB1YmxpYyByZXNvbHZlRGVhZGxvY2soY2hvaWNlOiAnbGVha19wcmVzcycgfCAndHJhZGVfcG93ZXInKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICAgIGlmICghdGhpcy5hY3RpdmVDcmlzaXMgfHwgdGhpcy5hY3RpdmVDcmlzaXMudHlwZSAhPT0gJ2RlYWRsb2NrJykge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTm8gYWN0aXZlIGRlYWRsb2NrIHRvIHJlc29sdmUuJyB9O1xuICAgIH1cbiAgICBjb25zdCB0YXJnZXQgPSB0aGlzLnN0YXRlcy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLmFjdGl2ZUNyaXNpcyEudGFyZ2V0U3RhdGVJZCk7XG4gICAgdGhpcy5hY3RpdmVDcmlzaXMgPSBudWxsO1xuICAgIHRoaXMuY3Jpc2lzVGltZXIgPSAyMjtcblxuICAgIGlmIChjaG9pY2UgPT09ICdsZWFrX3ByZXNzJykge1xuICAgICAgLy8gUHVibGljbHkgZGlzY3JlZGl0IG9ic3RydWN0aW9uaXN0IGVsaXRlcyAtPiBib29zdHMgc21hbGwvbW9kZXJhdGUgc3RhdGVzLCBzbGlnaHQgdGVuc2lvbiBvbiAyIHBvcHVsb3VzXG4gICAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGVzKSB7XG4gICAgICAgIGlmIChzdC53YWxrZWRPdXQpIGNvbnRpbnVlO1xuICAgICAgICBpZiAoc3QuaWQgPT09IHRhcmdldD8uaWQgfHwgc3QuYmxvYyA9PT0gJ3NtYWxsJykge1xuICAgICAgICAgIHN0LmFwcHJvdmFsQm9udXMgPSBNYXRoLm1pbigyNCwgc3QuYXBwcm92YWxCb251cyArIDkpO1xuICAgICAgICAgIHN0LnRlbnNpb24gPSBNYXRoLm1heCgwLCBzdC50ZW5zaW9uIC0gMTIpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHN0LnRlbnNpb24gPSBNYXRoLm1pbig5NSwgc3QudGVuc2lvbiArIDcpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLnJlY29tcHV0ZUFsbEFwcHJvdmFscyhmYWxzZSk7XG4gICAgICBjb25zdCBtc2cgPSBgTGVha2VkIGVsaXRlIGludGVyZmVyZW5jZSB0byB0aGUgUGhpbGFkZWxwaGlhIHByZXNzISBQdWJsaWMgcHJlc3N1cmUgYnJva2UgdGhlIGRlYWRsb2NrLmA7XG4gICAgICB0aGlzLnNldFRvYXN0KG1zZywgNSk7XG4gICAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogbXNnIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFRyYWRlIG1pbm9yIHBvd2VyIGFsbG9jYXRpb24gKGVsZWN0aW9ucyAtPiBzdGF0ZSkgdG8gYnJlYWsgdGllIGNsZWFubHlcbiAgICAgIHRoaXMuZHJhZnQucG93ZXJzLmVsZWN0aW9ucyA9ICdzdGF0ZSc7XG4gICAgICBpZiAodGFyZ2V0ICYmICF0YXJnZXQud2Fsa2VkT3V0KSB7XG4gICAgICAgIHRhcmdldC5hcHByb3ZhbEJvbnVzID0gTWF0aC5taW4oMjQsIHRhcmdldC5hcHByb3ZhbEJvbnVzICsgMTQpO1xuICAgICAgICB0YXJnZXQudGVuc2lvbiA9IE1hdGgubWF4KDAsIHRhcmdldC50ZW5zaW9uIC0gMjQpO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXRlcykge1xuICAgICAgICBpZiAoIXN0LndhbGtlZE91dCkgc3QudGVuc2lvbiA9IE1hdGgubWF4KDAsIHN0LnRlbnNpb24gLSAxMCk7XG4gICAgICB9XG4gICAgICB0aGlzLnJlY29tcHV0ZUFsbEFwcHJvdmFscyhmYWxzZSk7XG4gICAgICBjb25zdCBtc2cgPSBgVHJhZGVkIGxvY2FsIGVsZWN0aW9uIG92ZXJzaWdodCB0byBzdGF0ZXNcdTIwMTRkZWFkbG9jayBicm9rZW4gYW5kIHRlbnNpb25zIGNvb2xlZCFgO1xuICAgICAgdGhpcy5zZXRUb2FzdChtc2csIDUpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZyB9O1xuICAgIH1cbiAgfVxuXG4gIC8qKiBUYWN0aWNhbCBBY3Rpb24gMzogT3V0c2lkZSBMb2JieWlzdCAoQmFyIEFsbCBWaXNpdG9ycyBPUiBHcmFudCBFY29ub21pYyBGYXZvcikgKi9cbiAgcHVibGljIHJlc29sdmVMb2JieWlzdChjaG9pY2U6ICdiYXJfdmlzaXRvcnMnIHwgJ2dyYW50X2Zhdm9yJyk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlQ3Jpc2lzIHx8IHRoaXMuYWN0aXZlQ3Jpc2lzLnR5cGUgIT09ICdsb2JieWlzdCcpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05vIG91dHNpZGUgbG9iYnlpc3QgaW4gdGhlIGhhbGwuJyB9O1xuICAgIH1cbiAgICBjb25zdCB0YXJnZXQgPSB0aGlzLnN0YXRlcy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLmFjdGl2ZUNyaXNpcyEudGFyZ2V0U3RhdGVJZCk7XG4gICAgdGhpcy5hY3RpdmVDcmlzaXMgPSBudWxsO1xuICAgIHRoaXMuY3Jpc2lzVGltZXIgPSAyNDtcblxuICAgIGlmIChjaG9pY2UgPT09ICdiYXJfdmlzaXRvcnMnKSB7XG4gICAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGVzKSB7XG4gICAgICAgIGlmIChzdC53YWxrZWRPdXQpIGNvbnRpbnVlO1xuICAgICAgICBpZiAoWydtZCcsICd2YScsICdjdCcsICdtYScsICdkZSddLmluY2x1ZGVzKHN0LmlkKSkge1xuICAgICAgICAgIHN0LmFwcHJvdmFsQm9udXMgPSBNYXRoLm1pbigyNCwgc3QuYXBwcm92YWxCb251cyArIDcpO1xuICAgICAgICB9XG4gICAgICAgIHN0LnRlbnNpb24gPSBNYXRoLm1heCgwLCBzdC50ZW5zaW9uIC0gMTApO1xuICAgICAgfVxuICAgICAgdGhpcy5yZWNvbXB1dGVBbGxBcHByb3ZhbHMoZmFsc2UpO1xuICAgICAgY29uc3QgbXNnID0gYERvb3JzIGJvbHRlZCEgT3V0c2lkZSB2aXNpdG9ycyBiYXJyZWRcdTIwMTRkZWxlZ2F0ZXMgYXBwbGF1ZCBjb252ZW50aW9uIGludGVncml0eS5gO1xuICAgICAgdGhpcy5zZXRUb2FzdChtc2csIDUpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZyB9O1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGFyZ2V0ICYmICF0YXJnZXQud2Fsa2VkT3V0KSB7XG4gICAgICAgIHRhcmdldC5hcHByb3ZhbEJvbnVzID0gTWF0aC5taW4oMjQsIHRhcmdldC5hcHByb3ZhbEJvbnVzICsgMTgpO1xuICAgICAgICB0YXJnZXQudGVuc2lvbiA9IE1hdGgubWF4KDAsIHRhcmdldC50ZW5zaW9uIC0gMTYpO1xuICAgICAgfVxuICAgICAgLy8gTmVpZ2hib3JpbmcgY29tbWVyY2lhbCBzdGF0ZSBhbHNvIHdhcm1zIHVwLCB3aGlsZSBwdXJpc3Qgc3RhdGVzIHJhaXNlIHRlbnNpb25cbiAgICAgIGNvbnN0IGFsbHkgPSB0aGlzLnN0YXRlcy5maW5kKFxuICAgICAgICAocykgPT4gIXMud2Fsa2VkT3V0ICYmIHMuaWQgIT09IHRhcmdldD8uaWQgJiYgcy5hcHByb3ZhbCA8IFNVUFBPUlRfVEhSRVNIT0xEXG4gICAgICApO1xuICAgICAgaWYgKGFsbHkpIHtcbiAgICAgICAgYWxseS5hcHByb3ZhbEJvbnVzID0gTWF0aC5taW4oMjQsIGFsbHkuYXBwcm92YWxCb251cyArIDEwKTtcbiAgICAgIH1cbiAgICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0ZXMpIHtcbiAgICAgICAgaWYgKCFzdC53YWxrZWRPdXQgJiYgWydtZCcsICd2YSddLmluY2x1ZGVzKHN0LmlkKSAmJiBzdC5pZCAhPT0gdGFyZ2V0Py5pZCkge1xuICAgICAgICAgIHN0LnRlbnNpb24gPSBNYXRoLm1pbig5NSwgc3QudGVuc2lvbiArIDExKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5yZWNvbXB1dGVBbGxBcHByb3ZhbHMoZmFsc2UpO1xuICAgICAgY29uc3QgbXNnID0gYEdyYW50ZWQgY29tbWVyY2lhbCBjaGFydGVyIGZhdm9yIHRvIGFsbGllZCBsb2JieWlzdHNcdTIwMTRzZWN1cmVkIGluc2lkZXIgYmFja2luZyBmb3IgJHt0YXJnZXQ/Lm5hbWUgPz8gJ3RoZSBibG9jJ30hYDtcbiAgICAgIHRoaXMuc2V0VG9hc3QobXNnLCA1KTtcbiAgICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBtc2cgfTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY2FsbFJhdGlmaWNhdGlvblZvdGUoKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICAgIGNvbnN0IG0gPSB0aGlzLmdldE1ldHJpY3MoKTtcbiAgICBpZiAoIW0uY2FuUmF0aWZ5KSB7XG4gICAgICBjb25zdCBuZWVkU3RhdGVzID0gTWF0aC5tYXgoMCwgUkVRVUlSRURfU1RBVEVTIC0gbS5zdXBwb3J0aW5nU3RhdGVzKTtcbiAgICAgIGNvbnN0IG5lZWRXb3JrID0gTWF0aC5tYXgoMCwgV09SS0FCSUxJVFlfVEhSRVNIT0xEIC0gbS53b3JrYWJpbGl0eSk7XG4gICAgICBjb25zdCBtc2cgPVxuICAgICAgICBuZWVkU3RhdGVzID4gMFxuICAgICAgICAgID8gYE5lZWQgJHtuZWVkU3RhdGVzfSBtb3JlIHN1cHBvcnRpbmcgc3RhdGUke25lZWRTdGF0ZXMgPiAxID8gJ3MnIDogJyd9ICg5IHJlcXVpcmVkKSB0byByYXRpZnkuYFxuICAgICAgICAgIDogYENvbnN0aXR1dGlvbiB3b3JrYWJpbGl0eSBpcyAke20ud29ya2FiaWxpdHl9JSAobmVlZCAke1dPUktBQklMSVRZX1RIUkVTSE9MRH0lKyBcdTIwMTQgYWRkIGZlZGVyYWwgcG93ZXJzICYgMy1icmFuY2ggY2hlY2tzKS5gO1xuICAgICAgdGhpcy5zZXRUb2FzdChtc2csIDQuNSk7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IG1zZyB9O1xuICAgIH1cbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5vdXRjb21lID0gJ3JhdGlmaWVkJztcbiAgICB0aGlzLmFjdGl2ZUNyaXNpcyA9IG51bGw7XG4gICAgdGhpcy51cGRhdGVTY29yZSgpO1xuICAgIHRoaXMuc2NvcmUgKz0gNTAwO1xuICAgIHJldHVybiB7XG4gICAgICBvazogdHJ1ZSxcbiAgICAgIG1lc3NhZ2U6IGBSYXRpZmllZCBieSAke20uc3VwcG9ydGluZ1N0YXRlc30gb2YgJHttLmFjdGl2ZVN0YXRlc30gc3RhdGVzISBUaGUgRmVkZXJhbCBVbmlvbiBlbmR1cmVzLmAsXG4gICAgfTtcbiAgfVxuXG4gIC8qKiBBZHZhbmNlIHNpbXVsYXRpb24gZGV0ZXJtaW5pc3RpY2FsbHkgYnkgZHQgc2Vjb25kcyAqL1xuICBwdWJsaWMgc3RlcChkdDogbnVtYmVyKToge1xuICAgIHdhbGtvdXRTdGF0ZT86IFN0YXRlRGVsZWdhdGlvbjtcbiAgICBjcmlzaXNTcGF3bmVkPzogQWN0aXZlQ3Jpc2lzO1xuICAgIGNyaXNpc0V4cGlyZWQ/OiBib29sZWFuO1xuICB9IHtcbiAgICBjb25zdCBldmVudHM6IHtcbiAgICAgIHdhbGtvdXRTdGF0ZT86IFN0YXRlRGVsZWdhdGlvbjtcbiAgICAgIGNyaXNpc1NwYXduZWQ/OiBBY3RpdmVDcmlzaXM7XG4gICAgICBjcmlzaXNFeHBpcmVkPzogYm9vbGVhbjtcbiAgICB9ID0ge307XG5cbiAgICBpZiAodGhpcy50b2FzdFRpbWVyID4gMCkge1xuICAgICAgdGhpcy50b2FzdFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy50b2FzdFRpbWVyIC0gZHQpO1xuICAgICAgaWYgKHRoaXMudG9hc3RUaW1lciA9PT0gMCkgdGhpcy50b2FzdCA9ICcnO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm4gZXZlbnRzO1xuXG4gICAgaWYgKHRoaXMucmVjZXNzQ29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLnJlY2Vzc0Nvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5yZWNlc3NDb29sZG93biAtIGR0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMucmVjZXNzQWN0aXZlVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnJlY2Vzc0FjdGl2ZVRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5yZWNlc3NBY3RpdmVUaW1lciAtIGR0KTtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHN1bW1lciAxNzg3IGNhbGVuZGFyICh+MSBkYXkgZXZlcnkgMy4yIHNlY29uZHMgLT4gfjUuMyBtaW4gZ2VuZXJvdXMgc2Vzc2lvbilcbiAgICB0aGlzLmRheUFjY3VtICs9IGR0O1xuICAgIGlmICh0aGlzLmRheUFjY3VtID49IDMuMikge1xuICAgICAgY29uc3QgZGF5cyA9IE1hdGguZmxvb3IodGhpcy5kYXlBY2N1bSAvIDMuMik7XG4gICAgICB0aGlzLmRheUFjY3VtIC09IGRheXMgKiAzLjI7XG4gICAgICB0aGlzLmRheSA9IE1hdGgubWluKHRoaXMubWF4RGF5cywgdGhpcy5kYXkgKyBkYXlzKTtcbiAgICAgIGlmICh0aGlzLmRheSA+PSB0aGlzLm1heERheXMpIHtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICB0aGlzLm91dGNvbWUgPSAnZGlzc29sdmVkX3RpbWUnO1xuICAgICAgICB0aGlzLnVwZGF0ZVNjb3JlKCk7XG4gICAgICAgIHJldHVybiBldmVudHM7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGVhY2ggZGVsZWdhdGlvbidzIGFwcHJvdmFsIGRyaWZ0LCBjb29sZG93biwgYW5kIHRlbnNpb25cbiAgICBjb25zdCByZWNlc3NEYW1waW5nID0gdGhpcy5yZWNlc3NBY3RpdmVUaW1lciA+IDAgPyAwLjEgOiAxLjA7XG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXRlcykge1xuICAgICAgaWYgKHN0LndhbGtlZE91dCkgY29udGludWU7XG4gICAgICBpZiAoc3QuY2F1Y3VzQ29vbGRvd24gPiAwKSB7XG4gICAgICAgIHN0LmNhdWN1c0Nvb2xkb3duID0gTWF0aC5tYXgoMCwgc3QuY2F1Y3VzQ29vbGRvd24gLSBkdCk7XG4gICAgICB9XG4gICAgICBjb25zdCB7IHRhcmdldCB9ID0gdGhpcy5ldmFsdWF0ZVN0YXRlVGFyZ2V0KHN0KTtcbiAgICAgIGlmIChNYXRoLmFicyh0YXJnZXQgLSBzdC5hcHByb3ZhbCkgPiAwLjIpIHtcbiAgICAgICAgc3QuYXBwcm92YWwgKz0gKHRhcmdldCAtIHN0LmFwcHJvdmFsKSAqIE1hdGgubWluKDEsIGR0ICogMS40KTtcbiAgICAgIH1cblxuICAgICAgLy8gVGVuc2lvbiByaXNlcyB3aGVuIGFwcHJvdmFsIGlzIGxvdyAoPDUwKSwgY29vbHMgc2xvd2x5IHdoZW4gYXBwcm92YWwgaXMgaGlnaCAoPj02NSlcbiAgICAgIGlmIChzdC5hcHByb3ZhbCA8IDQ4KSB7XG4gICAgICAgIGNvbnN0IHJhdGUgPSAoKDUwIC0gc3QuYXBwcm92YWwpICogMC4wODUpICogcmVjZXNzRGFtcGluZztcbiAgICAgICAgc3QudGVuc2lvbiA9IE1hdGgubWluKDEwMCwgc3QudGVuc2lvbiArIHJhdGUgKiBkdCk7XG4gICAgICB9IGVsc2UgaWYgKHN0LmFwcHJvdmFsID49IDY0KSB7XG4gICAgICAgIHN0LnRlbnNpb24gPSBNYXRoLm1heCgwLCBzdC50ZW5zaW9uIC0gMi4yICogZHQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3QudGVuc2lvbiA9IE1hdGgubWluKDEwMCwgc3QudGVuc2lvbiArIDAuMzUgKiByZWNlc3NEYW1waW5nICogZHQpO1xuICAgICAgfVxuXG4gICAgICAvLyBFeHRyYSB0ZW5zaW9uIGlmIHRoaXMgc3RhdGUgaXMgY3VycmVudGx5IGluIGFuIHVucmVzb2x2ZWQgY3Jpc2lzXG4gICAgICBpZiAodGhpcy5hY3RpdmVDcmlzaXMgJiYgdGhpcy5hY3RpdmVDcmlzaXMudGFyZ2V0U3RhdGVJZCA9PT0gc3QuaWQpIHtcbiAgICAgICAgc3QudGVuc2lvbiA9IE1hdGgubWluKDEwMCwgc3QudGVuc2lvbiArIDEuOCAqIHJlY2Vzc0RhbXBpbmcgKiBkdCk7XG4gICAgICB9XG5cbiAgICAgIGlmIChzdC50ZW5zaW9uID49IDEwMCkge1xuICAgICAgICBzdC53YWxrZWRPdXQgPSB0cnVlO1xuICAgICAgICBzdC5hcHByb3ZhbCA9IDA7XG4gICAgICAgIGV2ZW50cy53YWxrb3V0U3RhdGUgPSBzdDtcbiAgICAgICAgdGhpcy5zZXRUb2FzdChgJHtzdC5uYW1lfSB3YWxrZWQgb3V0IG9mIEluZGVwZW5kZW5jZSBIYWxsIWAsIDUpO1xuICAgICAgICBjb25zdCBtID0gdGhpcy5nZXRNZXRyaWNzKCk7XG4gICAgICAgIGlmIChtLndhbGtlZE91dFN0YXRlcyA+PSBNQVhfV0FMS09VVFMpIHtcbiAgICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgICAgdGhpcy5vdXRjb21lID0gJ2Rpc3NvbHZlZF93YWxrb3V0JztcbiAgICAgICAgICB0aGlzLmFjdGl2ZUNyaXNpcyA9IG51bGw7XG4gICAgICAgICAgdGhpcy51cGRhdGVTY29yZSgpO1xuICAgICAgICAgIHJldHVybiBldmVudHM7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBIYW5kbGUgYWN0aXZlIGNyaXNpcyBjb3VudGRvd24gb3Igc3Bhd24gbmV3IGNyaXNpcyAoYWx0ZXJuYXRpbmcgRGVhZGxvY2sgJiBPdXRzaWRlIExvYmJ5aXN0KVxuICAgIGlmICh0aGlzLmFjdGl2ZUNyaXNpcykge1xuICAgICAgdGhpcy5hY3RpdmVDcmlzaXMudGltZVJlbWFpbmluZyAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZUNyaXNpcy50aW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5zdGF0ZXMuZmluZCgocykgPT4gcy5pZCA9PT0gdGhpcy5hY3RpdmVDcmlzaXMhLnRhcmdldFN0YXRlSWQpO1xuICAgICAgICBpZiAodGFyZ2V0ICYmICF0YXJnZXQud2Fsa2VkT3V0KSB7XG4gICAgICAgICAgdGFyZ2V0LnRlbnNpb24gPSBNYXRoLm1pbig5OCwgdGFyZ2V0LnRlbnNpb24gKyAxNCk7XG4gICAgICAgICAgdGFyZ2V0LmFwcHJvdmFsQm9udXMgPSBNYXRoLm1heCgtMTIsIHRhcmdldC5hcHByb3ZhbEJvbnVzIC0gNSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5hY3RpdmVDcmlzaXMgPSBudWxsO1xuICAgICAgICB0aGlzLmNyaXNpc1RpbWVyID0gMTg7XG4gICAgICAgIGV2ZW50cy5jcmlzaXNFeHBpcmVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5zZXRUb2FzdCgnQ3Jpc2lzIHdlbnQgdW5hZGRyZXNzZWRcdTIwMTR0ZW1wZXJzIGZsYXJlZCBvbiB0aGUgZmxvb3IhJywgNCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY3Jpc2lzVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5jcmlzaXNUaW1lciA8PSAwKSB7XG4gICAgICAgIGNvbnN0IGNyaXNpcyA9IHRoaXMuc3Bhd25OZXh0Q3Jpc2lzKCk7XG4gICAgICAgIGlmIChjcmlzaXMpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2ZUNyaXNpcyA9IGNyaXNpcztcbiAgICAgICAgICBldmVudHMuY3Jpc2lzU3Bhd25lZCA9IGNyaXNpcztcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNyaXNpc1RpbWVyID0gMjQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVTY29yZSgpO1xuICAgIHJldHVybiBldmVudHM7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTmV4dENyaXNpcygpOiBBY3RpdmVDcmlzaXMgfCBudWxsIHtcbiAgICBjb25zdCBhY3RpdmUgPSB0aGlzLnN0YXRlcy5maWx0ZXIoKHMpID0+ICFzLndhbGtlZE91dCk7XG4gICAgaWYgKGFjdGl2ZS5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuXG4gICAgLy8gUGljayBhbiB1bmRlY2lkZWQgb3IgdGVuc2Ugc3RhdGVcbiAgICBjb25zdCBzb3J0ZWQgPSBbLi4uYWN0aXZlXS5zb3J0KChhLCBiKSA9PiBhLmFwcHJvdmFsIC0gYi5hcHByb3ZhbCk7XG4gICAgY29uc3QgdGFyZ2V0ID0gc29ydGVkW01hdGgubWluKHNvcnRlZC5sZW5ndGggLSAxLCB0aGlzLmNyaXNpc1NlcSAlIE1hdGgubWluKDQsIHNvcnRlZC5sZW5ndGgpKV07XG4gICAgY29uc3QgaXNMb2JieWlzdCA9IHRoaXMuY3Jpc2lzU2VxICUgMiA9PT0gMTtcbiAgICB0aGlzLmNyaXNpc1NlcSsrO1xuXG4gICAgaWYgKGlzTG9iYnlpc3QpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiBgY3Jpc2lzXyR7dGhpcy5jcmlzaXNTZXF9YCxcbiAgICAgICAgdHlwZTogJ2xvYmJ5aXN0JyxcbiAgICAgICAgdGFyZ2V0U3RhdGVJZDogdGFyZ2V0LmlkLFxuICAgICAgICB0aXRsZTogYE91dHNpZGUgTG9iYnlpc3QgQXBwcm9hY2hpbmcgJHt0YXJnZXQubmFtZX1gLFxuICAgICAgICBkZXNjcmlwdGlvbjogYEEgbWVyY2hhbnQgZmluYW5jaWVyIHNsaXBwZWQgcGFzdCB0aGUgY29ycmlkb3IgZ3VhcmRzIHRvIHN3YXkgJHt0YXJnZXQubmFtZX0uIEJhciBhbGwgb3V0c2lkZSB2aXNpdG9ycyBvciBncmFudCBhIHNwZWNpYWwgZWNvbm9taWMgZmF2b3I/YCxcbiAgICAgICAgdGltZVJlbWFpbmluZzogMjgsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBpZDogYGNyaXNpc18ke3RoaXMuY3Jpc2lzU2VxfWAsXG4gICAgICB0eXBlOiAnZGVhZGxvY2snLFxuICAgICAgdGFyZ2V0U3RhdGVJZDogdGFyZ2V0LmlkLFxuICAgICAgdGl0bGU6IGBDb21taXR0ZWUgRGVhZGxvY2sgYXQgJHt0YXJnZXQubmFtZX0ncyBEZXNrYCxcbiAgICAgIGRlc2NyaXB0aW9uOiBgT2JzdHJ1Y3Rpb25pc3QgZWxpdGVzIGhhdmUgZGVhZGxvY2tlZCAke3RhcmdldC5uYW1lfSdzIHZvdGUhIExlYWsgdGhlaXIgaW50ZXJmZXJlbmNlIHRvIHRoZSBsb2NhbCBwcmVzcyBvciB0cmFkZSBhIG1pbm9yIHBvd2VyIGFsbG9jYXRpb24gdG8gYnJlYWsgdGhlIHRpZS5gLFxuICAgICAgdGltZVJlbWFpbmluZzogMjgsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3QgbWV0cmljcyA9IHRoaXMuZ2V0TWV0cmljcygpO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgTUFYX1dBTEtPVVRTIC0gbWV0cmljcy53YWxrZWRPdXRTdGF0ZXMpLFxuICAgICAgb3V0Y29tZTogdGhpcy5vdXRjb21lLFxuICAgICAgZGF5OiB0aGlzLmRheSxcbiAgICAgIG1heERheXM6IHRoaXMubWF4RGF5cyxcbiAgICAgIHJlY2Vzc0Nvb2xkb3duOiB0aGlzLnJlY2Vzc0Nvb2xkb3duLFxuICAgICAgcmVjZXNzQWN0aXZlVGltZXI6IHRoaXMucmVjZXNzQWN0aXZlVGltZXIsXG4gICAgICBkcmFmdDoge1xuICAgICAgICAuLi50aGlzLmRyYWZ0LFxuICAgICAgICBwb3dlcnM6IHsgLi4udGhpcy5kcmFmdC5wb3dlcnMgfSxcbiAgICAgICAgY2hlY2tzOiB7IC4uLnRoaXMuZHJhZnQuY2hlY2tzIH0sXG4gICAgICB9LFxuICAgICAgc3RhdGVzOiB0aGlzLnN0YXRlcy5tYXAoKHMpID0+ICh7IC4uLnMgfSkpLFxuICAgICAgbWV0cmljcyxcbiAgICAgIGFjdGl2ZUNyaXNpczogdGhpcy5hY3RpdmVDcmlzaXMgPyB7IC4uLnRoaXMuYWN0aXZlQ3Jpc2lzIH0gOiBudWxsLFxuICAgICAgcGxheWVyOiB7IC4uLnRoaXMucGxheWVyUG9zIH0sXG4gICAgICB0b2FzdDogdGhpcy50b2FzdCxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgUE9XRVJfTUVUQSB9IGZyb20gJy4uL2RhdGEvY29udmVudGlvbkRhdGEnO1xuaW1wb3J0IHsgQ29uc3RpdHV0aW9uU2ltIH0gZnJvbSAnLi4vc2ltL2NvbnN0aXR1dGlvblNpbSc7XG5pbXBvcnQgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuLi9hdWRpby9zb3VuZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgTW9kYWxUeXBlLCBQb3dlcktleSwgUG93ZXJPd25lciwgU2VwYXJhdGlvbkNoZWNrcyB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIE92ZXJsYXlVSSB7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2ltOiBDb25zdGl0dXRpb25TaW07XG4gIHByaXZhdGUgc291bmQ6IFNvdW5kQ29udHJvbGxlcjtcbiAgcHVibGljIGN1cnJlbnRNb2RhbDogTW9kYWxUeXBlID0gbnVsbDtcbiAgcHJpdmF0ZSBzY2VuZVJlYWR5ID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3Iocm9vdDogSFRNTEVsZW1lbnQsIHNpbTogQ29uc3RpdHV0aW9uU2ltLCBzb3VuZDogU291bmRDb250cm9sbGVyKSB7XG4gICAgdGhpcy5yb290ID0gcm9vdDtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLnNvdW5kID0gc291bmQ7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTY2VuZVJlYWR5KHJlYWR5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZVJlYWR5ID0gcmVhZHk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuTW9kYWwobW9kYWw6IE1vZGFsVHlwZSk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudE1vZGFsID0gbW9kYWw7XG4gICAgdGhpcy5zaW0uc2V0UGF1c2VkKG1vZGFsICE9PSBudWxsKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHVibGljIGNsb3NlTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50TW9kYWwgPSBudWxsO1xuICAgIHRoaXMuc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucmVuZGVyVGl0bGVTY3JlZW4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyR2FtZU92ZXJTY3JlZW4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBtID0gc25hcC5tZXRyaWNzO1xuICAgIGNvbnN0IGlzVG91Y2ggPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgY29uc3QgcmVjZXNzUmVhZHkgPSBzbmFwLnJlY2Vzc0Nvb2xkb3duIDw9IDA7XG4gICAgY29uc3Qgc3VwcG9ydENsYXNzID0gbS5zdXBwb3J0aW5nU3RhdGVzID49IDkgPyAnZ29vZCcgOiBtLnN1cHBvcnRpbmdTdGF0ZXMgPj0gNiA/ICd3YXJuJyA6ICdkYW5nZXInO1xuICAgIGNvbnN0IHdvcmtDbGFzcyA9IG0ud29ya2FiaWxpdHkgPj0gNzAgPyAnZ29vZCcgOiBtLndvcmthYmlsaXR5ID49IDUwID8gJ3dhcm4nIDogJ2Rhbmdlcic7XG4gICAgY29uc3QgcXVvcnVtQ2xhc3MgPSBzbmFwLmxpdmVzIDw9IDEgPyAnZGFuZ2VyJyA6IHNuYXAubGl2ZXMgPD0gMiA/ICd3YXJuJyA6ICdnb29kJztcblxuICAgIGlmICh0aGlzLmN1cnJlbnRNb2RhbCkge1xuICAgICAgdGhpcy5yb290LmlubmVySFRNTCA9IHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGxldCBodG1sID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImh1ZC10b3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ncm91cFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcGlsbFwiIHRpdGxlPVwiOSsgc3VwcG9ydGluZyBzdGF0ZXMgcmVxdWlyZWQgZm9yIHJhdGlmaWNhdGlvblwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtcGlsbC1sYWJlbFwiPlJhdGlmaWNhdGlvbiBUYWxseTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtcGlsbC12YWx1ZSAke3N1cHBvcnRDbGFzc31cIj4ke20uc3VwcG9ydGluZ1N0YXRlc30gLyA5IFN0YXRlczwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtcGlsbFwiIHRpdGxlPVwiU3RydWN0dXJhbCBzb3VuZG5lc3Mgb2YgRmVkZXJhbGlzbSAmIFNlcGFyYXRpb24gb2YgUG93ZXJzICg3MCUrIHJlcXVpcmVkKVwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtcGlsbC1sYWJlbFwiPldvcmthYmlsaXR5PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1waWxsLXZhbHVlICR7d29ya0NsYXNzfVwiPiR7bS53b3JrYWJpbGl0eX0lPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1waWxsXCIgdGl0bGU9XCJXYWxrb3V0cyBkaXNzb2x2ZSB0aGUgVW5pb24gaWYgNCsgc3RhdGVzIGxlYXZlXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1waWxsLWxhYmVsXCI+RGVsZWdhdGlvbnM8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXBpbGwtdmFsdWUgJHtxdW9ydW1DbGFzc31cIj4ke20uYWN0aXZlU3RhdGVzfS8xMiBBY3RpdmU8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLXBpbGxcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXBpbGwtbGFiZWxcIj5TdW1tZXIgMTc4Nzwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJodWQtcGlsbC12YWx1ZVwiPkRheSAke3NuYXAuZGF5fS8ke3NuYXAubWF4RGF5c308L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ncm91cFwiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJodWQtaWNvbi1idG5cIiBkYXRhLWFjdGlvbj1cIm9wZW4tZHJhZnRcIj5EcmFmdCBUYWJsZTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJodWQtaWNvbi1idG5cIiBkYXRhLWFjdGlvbj1cIm9wZW4tcG9kaXVtXCI+Um9sbCBDYWxsPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImh1ZC1pY29uLWJ0blwiIGRhdGEtYWN0aW9uPVwidHJpZ2dlci1yZWNlc3NcIiAke3JlY2Vzc1JlYWR5ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICR7cmVjZXNzUmVhZHkgPyAnQ2FsbCBSZWNlc3MnIDogYFJlY2VzcyAoJHtNYXRoLmNlaWwoc25hcC5yZWNlc3NDb29sZG93bil9cylgfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICR7XG4gICAgICAgICAgICBtLmNhblJhdGlmeVxuICAgICAgICAgICAgICA/IGA8YnV0dG9uIGNsYXNzPVwiaHVkLWljb24tYnRuIHJlYWR5LWdsb3dcIiBkYXRhLWFjdGlvbj1cInJhdGlmeS1ub3dcIj5SYXRpZnkgQ29uc3RpdHV0aW9uPC9idXR0b24+YFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgfVxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJodWQtaWNvbi1idG5cIiBkYXRhLWFjdGlvbj1cInRvZ2dsZS1tdXRlXCIgYXJpYS1sYWJlbD1cIlRvZ2dsZSBBdWRpb1wiPlxuICAgICAgICAgICAgJHt0aGlzLnNvdW5kLmlzTXV0ZWQoKSA/ICdVbm11dGUnIDogJ1NvdW5kIE9uJ31cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cImh1ZC1taWQtYWxlcnRzXCI+XG4gICAgICAgICR7dGhpcy5yZW5kZXJDcmlzaXNCYW5uZXIoKX1cbiAgICAgICAgJHtzbmFwLnRvYXN0ID8gYDxkaXYgY2xhc3M9XCJ0b2FzdC1iYXJcIj4ke3RoaXMuZXNjYXBlSHRtbChzbmFwLnRvYXN0KX08L2Rpdj5gIDogJyd9XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ib3R0b21cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImZsb29yLWhpbnRcIj5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgaXNUb3VjaFxuICAgICAgICAgICAgICA/ICdUYXAgYW55IFN0YXRlIERlc2ssIERyYWZ0IENvbW1pdHRlZSBUYWJsZSwgb3IgU3BlYWtlclxcJ3MgUG9kaXVtIHRvIHdhbGsgYW5kIG5lZ290aWF0ZS4nXG4gICAgICAgICAgICAgIDogJ01vdmUgd2l0aCBXQVNEIC8gQXJyb3dzIG9yIGNsaWNrIGFueSBTdGF0ZSBEZXNrLCBEcmFmdCBUYWJsZSwgb3IgU3BlYWtlclxcJ3MgUG9kaXVtLiBQcmVzcyBFIG5lYXJieSB0byBpbnRlcmFjdC4nXG4gICAgICAgICAgfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImZsb29yLWFjdGlvbnNcIj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gaHRtbDtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGl0bGVTY3JlZW4oKTogdm9pZCB7XG4gICAgdGhpcy5yb290LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1iYWNrZHJvcFwiIGRhdGEtYWN0aW9uPVwic3RhcnQtZ2FtZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtcGxhcXVlXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWtpY2tlclwiPkluZGVwZW5kZW5jZSBIYWxsICZidWxsOyBQaGlsYWRlbHBoaWEsIFN1bW1lciAxNzg3PC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwidGl0bGUtaGVhZGluZ1wiPjE3ODc6IEZvcmdlIHRoZSBVbmlvbjwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0aXRsZS1zdWJ0aXRsZVwiPlxuICAgICAgICAgICAgQmVoaW5kIGxvY2tlZCBkb29ycywgcG9wdWxvdXMgYW5kIHNtYWxsIHN0YXRlcyBhcmUgb24gdGhlIGJyaW5rIG9mIHdhbGtpbmcgb3V0LlxuICAgICAgICAgICAgV2FsayB0aGUgYXNzZW1ibHkgZmxvb3IsIGJyb2tlciB0aGUgR3JlYXQgQ29tcHJvbWlzZSwgYmFsYW5jZSBmZWRlcmFsIGFuZCBzdGF0ZSBwb3dlcnMsIGFuZCBzZWN1cmUgOSsgc3RhdGVzIHRvIHJhdGlmeSB0aGUgQ29uc3RpdHV0aW9uLlxuICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtcGlsbGFyc1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLXBpbGxhclwiPlxuICAgICAgICAgICAgICA8c3Ryb25nPkdyZWF0IENvbXByb21pc2U8L3N0cm9uZz5cbiAgICAgICAgICAgICAgQmxlbmQgcG9wdWxhdGlvbiB3ZWlnaHQgKEhvdXNlKSB3aXRoIGVxdWFsIHN0YXRlIHZvdGVzIChTZW5hdGUpLlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtcGlsbGFyXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+RmVkZXJhbGlzbSAmYW1wOyBDaGVja3M8L3N0cm9uZz5cbiAgICAgICAgICAgICAgQWxsb2NhdGUgZW51bWVyYXRlZCB2cy4gcmVzZXJ2ZWQgcG93ZXJzIGFuZCBiYWxhbmNlIDMgYnJhbmNoZXMuXG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1waWxsYXJcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5GbG9vciBNZWRpYXRpb248L3N0cm9uZz5cbiAgICAgICAgICAgICAgQ2FsbCByZWNlc3NlcywgYnJlYWsgZGVhZGxvY2tzLCBhbmQgc3RvcCBvdXRzaWRlIGxvYmJ5aXN0cy5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tcHJpbWFyeVwiIGlkPVwic3RhcnQtYnRuXCIgZGF0YS1hY3Rpb249XCJzdGFydC1nYW1lXCI+U3RhcnQgQ29udmVudGlvbjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdhbWVPdmVyU2NyZWVuKCk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IHdvbiA9IHNuYXAub3V0Y29tZSA9PT0gJ3JhdGlmaWVkJztcbiAgICBjb25zdCB0aXRsZSA9IHdvbiA/ICdDb25zdGl0dXRpb24gUmF0aWZpZWQhJyA6ICdUaGUgVW5pb24gRGlzc29sdmVkJztcbiAgICBjb25zdCBzdWJ0aXRsZSA9IHdvblxuICAgICAgPyBgQnkgc2VjdXJpbmcgJHtzbmFwLm1ldHJpY3Muc3VwcG9ydGluZ1N0YXRlc30gc3RhdGVzIGJlaGluZCBhIHdvcmthYmxlIGJpY2FtZXJhbCBmcmFtZXdvcmsgb24gRGF5ICR7c25hcC5kYXl9LCB5b3UgZm9yZ2VkIGEgbGFzdGluZyBmZWRlcmFsIHJlcHVibGljLmBcbiAgICAgIDogc25hcC5vdXRjb21lID09PSAnZGlzc29sdmVkX3dhbGtvdXQnXG4gICAgICAgID8gJ1RvbyBtYW55IHJpdmFsIGRlbGVnYXRpb25zIHdhbGtlZCBvdXQgb2YgSW5kZXBlbmRlbmNlIEhhbGwsIGJyZWFraW5nIHF1b3J1bSBiZWZvcmUgOSBzdGF0ZXMgY291bGQgcmF0aWZ5LidcbiAgICAgICAgOiAnVGhlIHN3ZWx0ZXJpbmcgc3VtbWVyIG9mIDE3ODcgZW5kZWQgaW4gZGVhZGxvY2sgYmVmb3JlIGEgd29ya2FibGUgQ29uc3RpdHV0aW9uIGNvdWxkIGJlIHJhdGlmaWVkLic7XG5cbiAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1wbGFxdWUgZW5kLXBsYXF1ZVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1raWNrZXJcIj4ke3dvbiA/ICdQaGlsYWRlbHBoaWEgQ29udmVudGlvbiBUcml1bXBoJyA6ICdDb252ZW50aW9uIEFkam91cm5lZCBXaXRob3V0IFVuaW9uJ308L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJ0aXRsZS1oZWFkaW5nXCI+JHt0aXRsZX08L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3VidGl0bGVcIj4ke3N1YnRpdGxlfTwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRzXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke3NuYXAubWV0cmljcy5zdXBwb3J0aW5nU3RhdGVzfSAvIDEyPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuPlN0YXRlcyBTdXBwb3J0aW5nPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke3NuYXAubWV0cmljcy53b3JrYWJpbGl0eX0lPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuPldvcmthYmlsaXR5PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke3NuYXAuc2NvcmV9PC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuPkNvbnZlbnRpb24gU2NvcmU8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXByaW1hcnlcIiBkYXRhLWFjdGlvbj1cInJlc3RhcnQtZ2FtZVwiPkNvbnZlbmUgQWdhaW48L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDcmlzaXNCYW5uZXIoKTogc3RyaW5nIHtcbiAgICBjb25zdCBjcmlzaXMgPSB0aGlzLnNpbS5hY3RpdmVDcmlzaXM7XG4gICAgaWYgKCFjcmlzaXMpIHJldHVybiAnJztcbiAgICBjb25zdCBzZWNzID0gTWF0aC5tYXgoMCwgTWF0aC5jZWlsKGNyaXNpcy50aW1lUmVtYWluaW5nKSk7XG4gICAgaWYgKGNyaXNpcy50eXBlID09PSAnZGVhZGxvY2snKSB7XG4gICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY3Jpc2lzLWJhbm5lclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtdGV4dFwiPlxuICAgICAgICAgICAgPHN0cm9uZz4ke3RoaXMuZXNjYXBlSHRtbChjcmlzaXMudGl0bGUpfSAoJHtzZWNzfXMpPC9zdHJvbmc+XG4gICAgICAgICAgICAke3RoaXMuZXNjYXBlSHRtbChjcmlzaXMuZGVzY3JpcHRpb24pfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtYWN0aW9uc1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1icmFzcyBidG4tY3JpbXNvblwiIGRhdGEtYWN0aW9uPVwiZGVhZGxvY2stbGVha1wiPkxlYWsgRWxpdGUgSW50ZXJmZXJlbmNlPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLWJyYXNzXCIgZGF0YS1hY3Rpb249XCJkZWFkbG9jay10cmFkZVwiPlRyYWRlIE1pbm9yIFBvd2VyPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtYmFubmVyIGxvYmJ5aXN0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtdGV4dFwiPlxuICAgICAgICAgIDxzdHJvbmc+JHt0aGlzLmVzY2FwZUh0bWwoY3Jpc2lzLnRpdGxlKX0gKCR7c2Vjc31zKTwvc3Ryb25nPlxuICAgICAgICAgICR7dGhpcy5lc2NhcGVIdG1sKGNyaXNpcy5kZXNjcmlwdGlvbil9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY3Jpc2lzLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLWJyYXNzIGJ0bi1mb3Jlc3RcIiBkYXRhLWFjdGlvbj1cImxvYmJ5aXN0LWJhclwiPkJhciBPdXRzaWRlIFZpc2l0b3JzPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1icmFzc1wiIGRhdGEtYWN0aW9uPVwibG9iYnlpc3QtZmF2b3JcIj5HcmFudCBFY29ub21pYyBGYXZvcjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck1vZGFsKCk6IHN0cmluZyB7XG4gICAgaWYgKCF0aGlzLmN1cnJlbnRNb2RhbCkgcmV0dXJuICcnO1xuICAgIGlmICh0aGlzLmN1cnJlbnRNb2RhbC5raW5kID09PSAnZHJhZnQnKSB7XG4gICAgICByZXR1cm4gdGhpcy5yZW5kZXJEcmFmdE1vZGFsKHRoaXMuY3VycmVudE1vZGFsLnRhYik7XG4gICAgfVxuICAgIGlmICh0aGlzLmN1cnJlbnRNb2RhbC5raW5kID09PSAnY2F1Y3VzJykge1xuICAgICAgcmV0dXJuIHRoaXMucmVuZGVyQ2F1Y3VzTW9kYWwodGhpcy5jdXJyZW50TW9kYWwuc3RhdGVJZCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzLnJlbmRlclBvZGl1bU1vZGFsKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRyYWZ0TW9kYWwodGFiOiAncmVwcmVzZW50YXRpb24nIHwgJ3Bvd2VycycgfCAnc2VwYXJhdGlvbicpOiBzdHJpbmcge1xuICAgIGNvbnN0IG0gPSB0aGlzLnNpbS5nZXRNZXRyaWNzKCk7XG4gICAgbGV0IGJvZHkgPSAnJztcblxuICAgIGlmICh0YWIgPT09ICdyZXByZXNlbnRhdGlvbicpIHtcbiAgICAgIGNvbnN0IGQgPSB0aGlzLnNpbS5kcmFmdDtcbiAgICAgIGJvZHkgPSBgXG4gICAgICAgIDxwIHN0eWxlPVwibWFyZ2luOjAgMCAxMnB4IDA7Zm9udC1zaXplOjE0cHg7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5cbiAgICAgICAgICBQb3B1bG91cyBzdGF0ZXMgKFZBLCBQQSwgTUEsIE5ZLCBOQywgU0MpIGRlbWFuZCBwb3B1bGF0aW9uLWJhc2VkIHNlYXRzLiBTbWFsbCBzdGF0ZXMgKE5KLCBERSwgQ1QsIE1ELCBOSCwgR0EpIGRlbWFuZCBlcXVhbCBzdGF0ZSB2b3Rlcy4gQmxlbmQgYm90aCBpbnRvIGEgQmljYW1lcmFsIENvbmdyZXNzIVxuICAgICAgICA8L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJvcHRpb24tZ3JpZFwiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaG9pY2UtY2FyZCAke2QuY2hhbWJlck1vZGUgPT09ICd2aXJnaW5pYScgPyAnc2VsZWN0ZWQnIDogJyd9XCIgZGF0YS1jaGFtYmVyPVwidmlyZ2luaWFcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+VmlyZ2luaWEgUGxhbiAoVW5pY2FtZXJhbCk8L3N0cm9uZz5cbiAgICAgICAgICAgIDxzcGFuPlJlcHJlc2VudGF0aW9uIHN0cmljdGx5IGJ5IHBvcHVsYXRpb24uIFBsZWFzZXMgbGFyZ2Ugc3RhdGVzOyByaXNrcyBzbWFsbC1zdGF0ZSB3YWxrb3V0cy48L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNob2ljZS1jYXJkICR7ZC5jaGFtYmVyTW9kZSA9PT0gJ25ld19qZXJzZXknID8gJ3NlbGVjdGVkJyA6ICcnfVwiIGRhdGEtY2hhbWJlcj1cIm5ld19qZXJzZXlcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+TmV3IEplcnNleSBQbGFuIChVbmljYW1lcmFsKTwvc3Ryb25nPlxuICAgICAgICAgICAgPHNwYW4+RXF1YWwgdm90ZSBwZXIgc3RhdGUuIFByb3RlY3RzIHNtYWxsIHN0YXRlczsgYW5nZXJzIHBvcHVsb3VzIGRlbGVnYXRpb25zLjwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hvaWNlLWNhcmQgJHtkLmNoYW1iZXJNb2RlID09PSAnYmljYW1lcmFsJyA/ICdzZWxlY3RlZCcgOiAnJ31cIiBkYXRhLWNoYW1iZXI9XCJiaWNhbWVyYWxcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+QmljYW1lcmFsIEdyZWF0IENvbXByb21pc2U8L3N0cm9uZz5cbiAgICAgICAgICAgIDxzcGFuPlR3byBjaGFtYmVyczogSG91c2Ugd2VpZ2h0ZWQgYnkgcG9wdWxhdGlvbiArIFNlbmF0ZSB3aXRoIGVxdWFsIHN0YXRlIHZvdGVzLjwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNsaWRlci1yb3dcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2xpZGVyLWhlYWRlclwiPlxuICAgICAgICAgICAgPHN0cm9uZz5Ib3VzZSBvZiBSZXByZXNlbnRhdGl2ZXMgRm9ybXVsYTwvc3Ryb25nPlxuICAgICAgICAgICAgPHNwYW4+JHtkLmhvdXNlUG9wV2VpZ2h0fSUgUG9wdWxhdGlvbiAvICR7MTAwIC0gZC5ob3VzZVBvcFdlaWdodH0lIFN0YXRlIFF1b3RhPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxpbnB1dCB0eXBlPVwicmFuZ2VcIiBtaW49XCIwXCIgbWF4PVwiMTAwXCIgc3RlcD1cIjVcIiB2YWx1ZT1cIiR7ZC5ob3VzZVBvcFdlaWdodH1cIiBkYXRhLXNsaWRlcj1cImhvdXNlXCIgLz5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgJHtcbiAgICAgICAgICBkLmNoYW1iZXJNb2RlID09PSAnYmljYW1lcmFsJ1xuICAgICAgICAgICAgPyBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNsaWRlci1yb3dcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzbGlkZXItaGVhZGVyXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+U2VuYXRlIEZvcm11bGE8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHNwYW4+JHtkLnNlbmF0ZUVxdWFsV2VpZ2h0fSUgRXF1YWwgcGVyIFN0YXRlIC8gJHsxMDAgLSBkLnNlbmF0ZUVxdWFsV2VpZ2h0fSUgUG9wdWxhdGlvbjwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJyYW5nZVwiIG1pbj1cIjBcIiBtYXg9XCIxMDBcIiBzdGVwPVwiNVwiIHZhbHVlPVwiJHtkLnNlbmF0ZUVxdWFsV2VpZ2h0fVwiIGRhdGEtc2xpZGVyPVwic2VuYXRlXCIgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICBgO1xuICAgIH0gZWxzZSBpZiAodGFiID09PSAncG93ZXJzJykge1xuICAgICAgY29uc3Qga2V5cyA9IE9iamVjdC5rZXlzKFBPV0VSX01FVEEpIGFzIFBvd2VyS2V5W107XG4gICAgICBjb25zdCByb3dzID0ga2V5c1xuICAgICAgICAubWFwKChrKSA9PiB7XG4gICAgICAgICAgY29uc3QgbWV0YSA9IFBPV0VSX01FVEFba107XG4gICAgICAgICAgY29uc3QgY3VyID0gdGhpcy5zaW0uZHJhZnQucG93ZXJzW2tdO1xuICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG93ZXItcm93XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb3dlci1pbmZvXCI+XG4gICAgICAgICAgICAgICAgPHN0cm9uZz4ke21ldGEubGFiZWx9PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHNtYWxsPiR7bWV0YS5zaG9ydERlc2N9PC9zbWFsbD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWctZ3JvdXBcIj5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2VnLWJ0biAke2N1ciA9PT0gJ2ZlZGVyYWwnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXBvd2VyPVwiJHtrfVwiIGRhdGEtb3duZXI9XCJmZWRlcmFsXCI+RmVkZXJhbDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7Y3VyID09PSAnc2hhcmVkJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1wb3dlcj1cIiR7a31cIiBkYXRhLW93bmVyPVwic2hhcmVkXCI+U2hhcmVkPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlZy1idG4gJHtjdXIgPT09ICdzdGF0ZScgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtcG93ZXI9XCIke2t9XCIgZGF0YS1vd25lcj1cInN0YXRlXCI+U3RhdGU8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgO1xuICAgICAgICB9KVxuICAgICAgICAuam9pbignJyk7XG5cbiAgICAgIGJvZHkgPSBgXG4gICAgICAgIDxwIHN0eWxlPVwibWFyZ2luOjAgMCAxMHB4IDA7Zm9udC1zaXplOjE0cHg7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5cbiAgICAgICAgICBBbGxvY2F0ZSBlbnVtZXJhdGVkIG5hdGlvbmFsIHBvd2VycyB2cy4gcmVzZXJ2ZWQgc3RhdGUgcG93ZXJzLiBGZWRlcmFsaXNtIEJhbGFuY2U6IDxzdHJvbmc+JHttLmZlZGVyYWxCYWxhbmNlfSUgRmVkZXJhbDwvc3Ryb25nPiAmYnVsbDsgV29ya2FiaWxpdHk6IDxzdHJvbmc+JHttLndvcmthYmlsaXR5fSU8L3N0cm9uZz4uXG4gICAgICAgIDwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvd2VyLWxpc3RcIj4ke3Jvd3N9PC9kaXY+XG4gICAgICBgO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5zaW0uZHJhZnQuY2hlY2tzO1xuICAgICAgYm9keSA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRpYWdyYW0td3JhcFwiPlxuICAgICAgICAgICR7dGhpcy5yZW5kZXJBcmNoaXRlY3R1cmVTdmcoKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaGVja3MtZ3JpZFwiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaGVjay10b2dnbGUgJHtjLnByZXNpZGVudGlhbFZldG8gPyAnb24nIDogJyd9XCIgZGF0YS1jaGVjaz1cInByZXNpZGVudGlhbFZldG9cIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hlY2stYm94XCI+JHtjLnByZXNpZGVudGlhbFZldG8gPyAnXHUyNzEzJyA6ICcnfTwvc3Bhbj5cbiAgICAgICAgICAgIDxkaXY+PHN0cm9uZz5QcmVzaWRlbnRpYWwgVmV0byAmYW1wOyAyLzMgT3ZlcnJpZGU8L3N0cm9uZz48YnIvPjxzbWFsbD5FeGVjdXRpdmUgY2hlY2tzIENvbmdyZXNzOyBzdXBlcm1ham9yaXR5IGNoZWNrcyBFeGVjdXRpdmUuPC9zbWFsbD48L2Rpdj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hlY2stdG9nZ2xlICR7Yy5qdWRpY2lhbFJldmlldyA/ICdvbicgOiAnJ31cIiBkYXRhLWNoZWNrPVwianVkaWNpYWxSZXZpZXdcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hlY2stYm94XCI+JHtjLmp1ZGljaWFsUmV2aWV3ID8gJ1x1MjcxMycgOiAnJ308L3NwYW4+XG4gICAgICAgICAgICA8ZGl2PjxzdHJvbmc+SW5kZXBlbmRlbnQgSnVkaWNpYXJ5ICZhbXA7IFJldmlldzwvc3Ryb25nPjxici8+PHNtYWxsPlN1cHJlbWUgQ291cnQgZW5mb3JjZXMgY29uc3RpdHV0aW9uYWwgbGltaXRzIGFjcm9zcyBicmFuY2hlcy48L3NtYWxsPjwvZGl2PlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaGVjay10b2dnbGUgJHtjLnNlbmF0ZUNvbmZpcm1hdGlvbiA/ICdvbicgOiAnJ31cIiBkYXRhLWNoZWNrPVwic2VuYXRlQ29uZmlybWF0aW9uXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNoZWNrLWJveFwiPiR7Yy5zZW5hdGVDb25maXJtYXRpb24gPyAnXHUyNzEzJyA6ICcnfTwvc3Bhbj5cbiAgICAgICAgICAgIDxkaXY+PHN0cm9uZz5TZW5hdGUgQWR2aWNlICZhbXA7IEltcGVhY2htZW50PC9zdHJvbmc+PGJyLz48c21hbGw+U2VuYXRlIGNvbmZpcm1zIHRyZWF0aWVzL2p1ZGdlcyBhbmQgdHJpZXMgaW1wZWFjaG1lbnRzLjwvc21hbGw+PC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNoZWNrLXRvZ2dsZSAke2MuaG91c2VSZXZlbnVlT3JpZ2luID8gJ29uJyA6ICcnfVwiIGRhdGEtY2hlY2s9XCJob3VzZVJldmVudWVPcmlnaW5cIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hlY2stYm94XCI+JHtjLmhvdXNlUmV2ZW51ZU9yaWdpbiA/ICdcdTI3MTMnIDogJyd9PC9zcGFuPlxuICAgICAgICAgICAgPGRpdj48c3Ryb25nPkhvdXNlIFJldmVudWUgT3JpZ2luYXRpb248L3N0cm9uZz48YnIvPjxzbWFsbD5UYXggYmlsbHMgb3JpZ2luYXRlIGluIHRoZSBwb3B1bGF0aW9uLWVsZWN0ZWQgSG91c2UuPC9zbWFsbD48L2Rpdj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtb3ZlcmxheVwiIGRhdGEtb3ZlcmxheT1cImJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtbW9kYWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPkRyYWZ0IENvbW1pdHRlZSBXb3JrYmVuY2g8L2gyPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtc3VidGl0bGVcIj5TdXBwb3J0aW5nIFN0YXRlczogJHttLnN1cHBvcnRpbmdTdGF0ZXN9LzkgJmJ1bGw7IFdvcmthYmlsaXR5OiAke20ud29ya2FiaWxpdHl9JSAoNzAlKyBuZWVkZWQpPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtb2RhbC1jbG9zZVwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtbW9kYWxcIiBhcmlhLWxhYmVsPVwiQ2xvc2VcIj5cdTI3MTU8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtdGFic1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInRhYi1idG4gJHt0YWIgPT09ICdyZXByZXNlbnRhdGlvbicgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdGFiPVwicmVwcmVzZW50YXRpb25cIj4xLiBSZXByZXNlbnRhdGlvbjwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInRhYi1idG4gJHt0YWIgPT09ICdwb3dlcnMnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXRhYj1cInBvd2Vyc1wiPjIuIEZlZGVyYWwgdnMuIFN0YXRlIFBvd2VyczwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInRhYi1idG4gJHt0YWIgPT09ICdzZXBhcmF0aW9uJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS10YWI9XCJzZXBhcmF0aW9uXCI+My4gU2VwYXJhdGlvbiBvZiBQb3dlcnM8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYm9keVwiPiR7Ym9keX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O2NvbG9yOnZhcigtLWluay1tdXRlZCk7XCI+Q2hhbmdlcyB1cGRhdGUgZGVsZWdhdGUgYXBwcm92YWwgaW1tZWRpYXRlbHkgb24gdGhlIGhhbGwgZmxvb3IuPC9zcGFuPlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6OHB4O1wiPlxuICAgICAgICAgICAgICAke20uY2FuUmF0aWZ5ID8gYDxidXR0b24gY2xhc3M9XCJidG4tYnJhc3MgYnRuLWZvcmVzdFwiIGRhdGEtYWN0aW9uPVwicmF0aWZ5LW5vd1wiPkNhbGwgUmF0aWZpY2F0aW9uIFZvdGU8L2J1dHRvbj5gIDogJyd9XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tYnJhc3NcIiBkYXRhLWFjdGlvbj1cImNsb3NlLW1vZGFsXCI+UmV0dXJuIHRvIEZsb29yPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJBcmNoaXRlY3R1cmVTdmcoKTogc3RyaW5nIHtcbiAgICBjb25zdCBkID0gdGhpcy5zaW0uZHJhZnQ7XG4gICAgY29uc3QgYyA9IGQuY2hlY2tzO1xuICAgIGNvbnN0IGFjdGl2ZVN0cm9rZSA9ICcjMjQ1ODNhJztcbiAgICBjb25zdCBpbmFjdGl2ZVN0cm9rZSA9ICcjYmJhODhhJztcbiAgICBjb25zdCBjaGFtYmVyTGFiZWwgPVxuICAgICAgZC5jaGFtYmVyTW9kZSA9PT0gJ2JpY2FtZXJhbCdcbiAgICAgICAgPyBgSG91c2UgKCR7ZC5ob3VzZVBvcFdlaWdodH0lIFBvcCkgKyBTZW5hdGUgKCR7ZC5zZW5hdGVFcXVhbFdlaWdodH0lIEVxKWBcbiAgICAgICAgOiBkLmNoYW1iZXJNb2RlID09PSAndmlyZ2luaWEnXG4gICAgICAgICAgPyAnVW5pY2FtZXJhbCAoVmlyZ2luaWEgUG9wKSdcbiAgICAgICAgICA6ICdVbmljYW1lcmFsIChOSiBFcXVhbCknO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxzdmcgdmlld0JveD1cIjAgMCA3NjAgMjE1XCIgcm9sZT1cImltZ1wiIGFyaWEtbGFiZWw9XCJDb25zdGl0dXRpb25hbCBTZXBhcmF0aW9uIG9mIFBvd2VycyBBcmNoaXRlY3R1cmUgRGlhZ3JhbVwiPlxuICAgICAgICA8ZGVmcz5cbiAgICAgICAgICA8bWFya2VyIGlkPVwiYXJyT25cIiB2aWV3Qm94PVwiMCAwIDEwIDEwXCIgcmVmWD1cIjhcIiByZWZZPVwiNVwiIG1hcmtlcldpZHRoPVwiNlwiIG1hcmtlckhlaWdodD1cIjZcIiBvcmllbnQ9XCJhdXRvLXN0YXJ0LXJldmVyc2VcIj5cbiAgICAgICAgICAgIDxwYXRoIGQ9XCJNIDAgMSBMIDEwIDUgTCAwIDkgelwiIGZpbGw9XCIke2FjdGl2ZVN0cm9rZX1cIiAvPlxuICAgICAgICAgIDwvbWFya2VyPlxuICAgICAgICAgIDxtYXJrZXIgaWQ9XCJhcnJPZmZcIiB2aWV3Qm94PVwiMCAwIDEwIDEwXCIgcmVmWD1cIjhcIiByZWZZPVwiNVwiIG1hcmtlcldpZHRoPVwiNlwiIG1hcmtlckhlaWdodD1cIjZcIiBvcmllbnQ9XCJhdXRvLXN0YXJ0LXJldmVyc2VcIj5cbiAgICAgICAgICAgIDxwYXRoIGQ9XCJNIDAgMSBMIDEwIDUgTCAwIDkgelwiIGZpbGw9XCIke2luYWN0aXZlU3Ryb2tlfVwiIC8+XG4gICAgICAgICAgPC9tYXJrZXI+XG4gICAgICAgIDwvZGVmcz5cblxuICAgICAgICA8IS0tIEJyYW5jaCBCb3hlcyAtLT5cbiAgICAgICAgPHJlY3QgeD1cIjIwXCIgeT1cIjI0XCIgd2lkdGg9XCIyMTVcIiBoZWlnaHQ9XCI4MlwiIHJ4PVwiOFwiIGZpbGw9XCIjZWZlMGJjXCIgc3Ryb2tlPVwiIzNiMjAxNFwiIHN0cm9rZS13aWR0aD1cIjJcIiAvPlxuICAgICAgICA8dGV4dCB4PVwiMTI3XCIgeT1cIjQ4XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBmb250LXdlaWdodD1cIjcwMFwiIGZvbnQtc2l6ZT1cIjE1XCIgZmlsbD1cIiMyMjEzMGNcIj5MRUdJU0xBVElWRSAoQ29uZ3Jlc3MpPC90ZXh0PlxuICAgICAgICA8dGV4dCB4PVwiMTI3XCIgeT1cIjY4XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBmb250LXNpemU9XCIxMS41XCIgZmlsbD1cIiM0ZjM5MjhcIj4ke2NoYW1iZXJMYWJlbH08L3RleHQ+XG4gICAgICAgIDx0ZXh0IHg9XCIxMjdcIiB5PVwiODhcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiIGZvbnQtc2l6ZT1cIjExXCIgZmlsbD1cIiR7Yy5ob3VzZVJldmVudWVPcmlnaW4gPyBhY3RpdmVTdHJva2UgOiAnIzhjNzM1Yid9XCI+JHtjLmhvdXNlUmV2ZW51ZU9yaWdpbiA/ICdcdTI3MTMgSG91c2UgUmV2ZW51ZSBPcmlnaW4nIDogJ1x1MjVDQiBPcGVuIFJldmVudWUgQmlsbHMnfTwvdGV4dD5cblxuICAgICAgICA8cmVjdCB4PVwiMjcyXCIgeT1cIjI0XCIgd2lkdGg9XCIyMTVcIiBoZWlnaHQ9XCI4MlwiIHJ4PVwiOFwiIGZpbGw9XCIjZWZlMGJjXCIgc3Ryb2tlPVwiIzNiMjAxNFwiIHN0cm9rZS13aWR0aD1cIjJcIiAvPlxuICAgICAgICA8dGV4dCB4PVwiMzc5XCIgeT1cIjQ4XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBmb250LXdlaWdodD1cIjcwMFwiIGZvbnQtc2l6ZT1cIjE1XCIgZmlsbD1cIiMyMjEzMGNcIj5FWEVDVVRJVkUgKFByZXNpZGVudCk8L3RleHQ+XG4gICAgICAgIDx0ZXh0IHg9XCIzNzlcIiB5PVwiNjhcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiIGZvbnQtc2l6ZT1cIjExLjVcIiBmaWxsPVwiIzRmMzkyOFwiPkVuZm9yY2VzIExhd3MgJmFtcDsgRGVmZW5zZTwvdGV4dD5cbiAgICAgICAgPHRleHQgeD1cIjM3OVwiIHk9XCI4OFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCIgZm9udC1zaXplPVwiMTFcIiBmaWxsPVwiJHtjLnByZXNpZGVudGlhbFZldG8gPyBhY3RpdmVTdHJva2UgOiAnIzhjNzM1Yid9XCI+JHtjLnByZXNpZGVudGlhbFZldG8gPyAnXHUyNzEzIFZldG8gJmFtcDsgMi8zIE92ZXJyaWRlJyA6ICdcdTI1Q0IgTm8gVmV0byBDaGVjayd9PC90ZXh0PlxuXG4gICAgICAgIDxyZWN0IHg9XCI1MjRcIiB5PVwiMjRcIiB3aWR0aD1cIjIxNVwiIGhlaWdodD1cIjgyXCIgcng9XCI4XCIgZmlsbD1cIiNlZmUwYmNcIiBzdHJva2U9XCIjM2IyMDE0XCIgc3Ryb2tlLXdpZHRoPVwiMlwiIC8+XG4gICAgICAgIDx0ZXh0IHg9XCI2MzFcIiB5PVwiNDhcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiIGZvbnQtd2VpZ2h0PVwiNzAwXCIgZm9udC1zaXplPVwiMTVcIiBmaWxsPVwiIzIyMTMwY1wiPkpVRElDSUFMIChDb3VydHMpPC90ZXh0PlxuICAgICAgICA8dGV4dCB4PVwiNjMxXCIgeT1cIjY4XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBmb250LXNpemU9XCIxMS41XCIgZmlsbD1cIiM0ZjM5MjhcIj5TdXByZW1lIENvdXJ0ICZhbXA7IFRyaWJ1bmFsczwvdGV4dD5cbiAgICAgICAgPHRleHQgeD1cIjYzMVwiIHk9XCI4OFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCIgZm9udC1zaXplPVwiMTFcIiBmaWxsPVwiJHtjLmp1ZGljaWFsUmV2aWV3ID8gYWN0aXZlU3Ryb2tlIDogJyM4YzczNWInfVwiPiR7Yy5qdWRpY2lhbFJldmlldyA/ICdcdTI3MTMgSnVkaWNpYWwgUmV2aWV3IEFjdGl2ZScgOiAnXHUyNUNCIEFkdmlzb3J5IENvdXJ0cyBPbmx5J308L3RleHQ+XG5cbiAgICAgICAgPCEtLSBDaGVjayBBcnJvd3MgLS0+XG4gICAgICAgIDxsaW5lIHgxPVwiMjM2XCIgeTE9XCI1MlwiIHgyPVwiMjcwXCIgeTI9XCI1MlwiIHN0cm9rZT1cIiR7Yy5zZW5hdGVDb25maXJtYXRpb24gPyBhY3RpdmVTdHJva2UgOiBpbmFjdGl2ZVN0cm9rZX1cIiBzdHJva2Utd2lkdGg9XCIyLjVcIiBtYXJrZXItZW5kPVwidXJsKCMke2Muc2VuYXRlQ29uZmlybWF0aW9uID8gJ2Fyck9uJyA6ICdhcnJPZmYnfSlcIiAvPlxuICAgICAgICA8bGluZSB4MT1cIjI3MFwiIHkxPVwiNzhcIiB4Mj1cIjIzNlwiIHkyPVwiNzhcIiBzdHJva2U9XCIke2MucHJlc2lkZW50aWFsVmV0byA/IGFjdGl2ZVN0cm9rZSA6IGluYWN0aXZlU3Ryb2tlfVwiIHN0cm9rZS13aWR0aD1cIjIuNVwiIG1hcmtlci1lbmQ9XCJ1cmwoIyR7Yy5wcmVzaWRlbnRpYWxWZXRvID8gJ2Fyck9uJyA6ICdhcnJPZmYnfSlcIiAvPlxuICAgICAgICA8bGluZSB4MT1cIjQ4OFwiIHkxPVwiNjVcIiB4Mj1cIjUyMlwiIHkyPVwiNjVcIiBzdHJva2U9XCIke2MuanVkaWNpYWxSZXZpZXcgPyBhY3RpdmVTdHJva2UgOiBpbmFjdGl2ZVN0cm9rZX1cIiBzdHJva2Utd2lkdGg9XCIyLjVcIiBtYXJrZXItc3RhcnQ9XCJ1cmwoIyR7Yy5qdWRpY2lhbFJldmlldyA/ICdhcnJPbicgOiAnYXJyT2ZmJ30pXCIgbWFya2VyLWVuZD1cInVybCgjJHtjLmp1ZGljaWFsUmV2aWV3ID8gJ2Fyck9uJyA6ICdhcnJPZmYnfSlcIiAvPlxuXG4gICAgICAgIDwhLS0gRmVkZXJhbGlzbSBGb3VuZGF0aW9uIEJhciAtLT5cbiAgICAgICAgPHJlY3QgeD1cIjIwXCIgeT1cIjEzOFwiIHdpZHRoPVwiNzE5XCIgaGVpZ2h0PVwiNThcIiByeD1cIjhcIiBmaWxsPVwiI2U1ZDJhYlwiIHN0cm9rZT1cIiM4YTYyMmFcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiAvPlxuICAgICAgICA8dGV4dCB4PVwiMzgwXCIgeT1cIjE2MFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCIgZm9udC13ZWlnaHQ9XCI3MDBcIiBmb250LXNpemU9XCIxMy41XCIgZmlsbD1cIiMyMjEzMGNcIj5cbiAgICAgICAgICBGRURFUkFMSVNNIERJVklTSU9OOiBFbnVtZXJhdGVkIE5hdGlvbmFsIFBvd2VycyB2cy4gUmVzZXJ2ZWQgU3RhdGUgUG93ZXJzXG4gICAgICAgIDwvdGV4dD5cbiAgICAgICAgPHRleHQgeD1cIjM4MFwiIHk9XCIxODJcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiIGZvbnQtc2l6ZT1cIjEyXCIgZmlsbD1cIiM0NzMzMjJcIj5cbiAgICAgICAgICBUYXg6ICR7ZC5wb3dlcnMudGF4YXRpb24udG9VcHBlckNhc2UoKX0gJmJ1bGw7IENvbW1lcmNlOiAke2QucG93ZXJzLmNvbW1lcmNlLnRvVXBwZXJDYXNlKCl9ICZidWxsOyBEZWZlbnNlOiAke2QucG93ZXJzLmRlZmVuc2UudG9VcHBlckNhc2UoKX0gJmJ1bGw7IENvdXJ0czogJHtkLnBvd2Vycy5jb3VydHMudG9VcHBlckNhc2UoKX0gJmJ1bGw7IEVsZWN0aW9uczogJHtkLnBvd2Vycy5lbGVjdGlvbnMudG9VcHBlckNhc2UoKX1cbiAgICAgICAgPC90ZXh0PlxuICAgICAgPC9zdmc+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ2F1Y3VzTW9kYWwoc3RhdGVJZDogc3RyaW5nKTogc3RyaW5nIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlcy5maW5kKChzKSA9PiBzLmlkID09PSBzdGF0ZUlkKTtcbiAgICBpZiAoIXN0KSByZXR1cm4gJyc7XG4gICAgY29uc3QgeyByZWFzb25zIH0gPSB0aGlzLnNpbS5ldmFsdWF0ZVN0YXRlVGFyZ2V0KHN0KTtcbiAgICBjb25zdCBzdXBwb3J0cyA9ICFzdC53YWxrZWRPdXQgJiYgc3QuYXBwcm92YWwgPj0gNjI7XG4gICAgY29uc3QgY2FuQ2F1Y3VzID0gIXN0LndhbGtlZE91dCAmJiBzdC5jYXVjdXNDb29sZG93biA8PSAwO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1vdmVybGF5XCIgZGF0YS1vdmVybGF5PVwiYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBhcmNobWVudC1tb2RhbCBjb21wYWN0XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke3N0Lm5hbWV9IERlbGVnYXRpb24gKCR7c3QuYWJicn0pPC9oMj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXN1YnRpdGxlXCI+JHtzdC5ibG9jID09PSAncG9wdWxvdXMnID8gJ1BvcHVsb3VzIFN0YXRlIEJsb2MnIDogJ1NtYWxsIC8gRXF1YWwtU3RhdGUgQmxvYyd9ICZidWxsOyAke3N0LndhbGtlZE91dCA/ICdXQUxLRUQgT1VUJyA6IHN1cHBvcnRzID8gJ1N1cHBvcnRzIFJhdGlmaWNhdGlvbicgOiAnVW5kZWNpZGVkIC8gT3Bwb3NlZCd9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtb2RhbC1jbG9zZVwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtbW9kYWxcIiBhcmlhLWxhYmVsPVwiQ2xvc2VcIj5cdTI3MTU8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYm9keVwiPlxuICAgICAgICAgICAgPHAgc3R5bGU9XCJtYXJnaW46MCAwIDEycHggMDtmb250LXNpemU6MTRweDtjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO1wiPiR7c3QucHJlZmVyZW5jZXMucHJvZmlsZU5vdGV9PC9wPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNhdWN1cy1zdGF0LXJvd1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2F1Y3VzLWJveFwiPlxuICAgICAgICAgICAgICAgIDxzdHJvbmc+QXBwcm92YWw6ICR7TWF0aC5yb3VuZChzdC5hcHByb3ZhbCl9JTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10cmFja1wiPjxkaXYgY2xhc3M9XCJtZXRlci1maWxsIGFwcHJvdmFsXCIgc3R5bGU9XCJ3aWR0aDoke01hdGgucm91bmQoc3QuYXBwcm92YWwpfSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICAgICAgICA8c21hbGw+TmVlZHMgNjIlKyB0byB2b3RlIFlFUzwvc21hbGw+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2F1Y3VzLWJveFwiPlxuICAgICAgICAgICAgICAgIDxzdHJvbmc+VGVuc2lvbjogJHtNYXRoLnJvdW5kKHN0LnRlbnNpb24pfSU8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj48ZGl2IGNsYXNzPVwibWV0ZXItZmlsbCB0ZW5zaW9uXCIgc3R5bGU9XCJ3aWR0aDoke01hdGgucm91bmQoc3QudGVuc2lvbil9JVwiPjwvZGl2PjwvZGl2PlxuICAgICAgICAgICAgICAgIDxzbWFsbD5XYWxrcyBvdXQgYXQgMTAwJSB0ZW5zaW9uPC9zbWFsbD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxzdHJvbmcgc3R5bGU9XCJkaXNwbGF5OmJsb2NrO21hcmdpbi1ib3R0b206NnB4O2ZvbnQtc2l6ZToxNHB4O1wiPkRlbGVnYXRpb24gUG9zaXRpb24gb24gQ3VycmVudCBEcmFmdDo8L3N0cm9uZz5cbiAgICAgICAgICAgIDx1bCBjbGFzcz1cInJlYXNvbi1saXN0XCI+XG4gICAgICAgICAgICAgICR7cmVhc29ucy5tYXAoKHIpID0+IGA8bGk+JHt0aGlzLmVzY2FwZUh0bWwocil9PC9saT5gKS5qb2luKCcnKX1cbiAgICAgICAgICAgIDwvdWw+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1icmFzc1wiIGRhdGEtYWN0aW9uPVwib3Blbi1kcmFmdFwiPkVkaXQgRHJhZnQgQ2xhdXNlczwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgZGF0YS1hY3Rpb249XCJjYXVjdXMtcGl0Y2hcIiBkYXRhLXN0YXRlPVwiJHtzdC5pZH1cIiAke2NhbkNhdWN1cyA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgICR7c3Qud2Fsa2VkT3V0ID8gJ0RlbGVnYXRpb24gQWJzZW50JyA6IGNhbkNhdWN1cyA/ICdQaXRjaCBEcmFmdCBOb3RlcyAoKzclKScgOiBgQ29vbGRvd24gKCR7TWF0aC5jZWlsKHN0LmNhdWN1c0Nvb2xkb3duKX1zKWB9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQb2RpdW1Nb2RhbCgpOiBzdHJpbmcge1xuICAgIGNvbnN0IG0gPSB0aGlzLnNpbS5nZXRNZXRyaWNzKCk7XG4gICAgY29uc3QgY2FyZHMgPSB0aGlzLnNpbS5zdGF0ZXNcbiAgICAgIC5tYXAoKHN0KSA9PiB7XG4gICAgICAgIGNvbnN0IHllcyA9ICFzdC53YWxrZWRPdXQgJiYgc3QuYXBwcm92YWwgPj0gNjI7XG4gICAgICAgIGNvbnN0IGNscyA9IHN0LndhbGtlZE91dCA/ICd3YWxrZWQnIDogeWVzID8gJ3llcycgOiAnJztcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGFsbHktY2FyZCAke2Nsc31cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0YWxseS1oZWFkXCI+XG4gICAgICAgICAgICAgIDxzcGFuPiR7c3QubmFtZX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmFkZ2UgJHtzdC5ibG9jID09PSAncG9wdWxvdXMnID8gJ2JhZGdlLXBvcCcgOiAnYmFkZ2Utc21hbGwnfVwiPiR7c3QuYmxvYyA9PT0gJ3BvcHVsb3VzJyA/ICdMYXJnZScgOiAnU21hbGwnfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMi41cHg7bWFyZ2luLWJvdHRvbToycHg7XCI+XG4gICAgICAgICAgICAgICR7c3Qud2Fsa2VkT3V0ID8gJzxzdHJvbmcgc3R5bGU9XCJjb2xvcjp2YXIoLS1jcmltc29uKTtcIj5XQUxLRUQgT1VUPC9zdHJvbmc+JyA6IGBTdXBwb3J0OiA8c3Ryb25nPiR7TWF0aC5yb3VuZChzdC5hcHByb3ZhbCl9JTwvc3Ryb25nPiAke3llcyA/ICcoWUVTKScgOiAnKE5PKSd9YH1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+PGRpdiBjbGFzcz1cIm1ldGVyLWZpbGwgYXBwcm92YWxcIiBzdHlsZT1cIndpZHRoOiR7c3Qud2Fsa2VkT3V0ID8gMCA6IE1hdGgucm91bmQoc3QuYXBwcm92YWwpfSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTEuNXB4O2NvbG9yOnZhcigtLWluay1tdXRlZCk7XCI+VGVuc2lvbjogJHtNYXRoLnJvdW5kKHN0LnRlbnNpb24pfSU8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLW92ZXJsYXlcIiBkYXRhLW92ZXJsYXk9XCJiYWNrZHJvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LW1vZGFsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5TcGVha2VyJ3MgUG9kaXVtICZtZGFzaDsgU3RhdGUgUm9sbC1DYWxsIFRhbGx5PC9oMj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXN1YnRpdGxlXCI+JHttLnN1cHBvcnRpbmdTdGF0ZXN9IC8gOSBTdGF0ZXMgU3VwcG9ydGluZyAmYnVsbDsgV29ya2FiaWxpdHkgJHttLndvcmthYmlsaXR5fSUgJmJ1bGw7ICR7bS5hY3RpdmVTdGF0ZXN9IEFjdGl2ZSBEZWxlZ2F0aW9uczwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibW9kYWwtY2xvc2VcIiBkYXRhLWFjdGlvbj1cImNsb3NlLW1vZGFsXCIgYXJpYS1sYWJlbD1cIkNsb3NlXCI+XHUyNzE1PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJvZHlcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0YWxseS1ncmlkXCI+JHtjYXJkc308L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLWJyYXNzXCIgZGF0YS1hY3Rpb249XCJ0cmlnZ2VyLXJlY2Vzc1wiICR7dGhpcy5zaW0ucmVjZXNzQ29vbGRvd24gPD0gMCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgICR7dGhpcy5zaW0ucmVjZXNzQ29vbGRvd24gPD0gMCA/ICdHYXZlbCBUZW1wb3JhcnkgUmVjZXNzJyA6IGBSZWNlc3MgKCR7TWF0aC5jZWlsKHRoaXMuc2ltLnJlY2Vzc0Nvb2xkb3duKX1zKWB9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7Z2FwOjhweDtcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1icmFzc1wiIGRhdGEtYWN0aW9uPVwiY2xvc2UtbW9kYWxcIj5DbG9zZTwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXByaW1hcnlcIiBkYXRhLWFjdGlvbj1cInJhdGlmeS1ub3dcIiAke20uY2FuUmF0aWZ5ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICAgICAke20uY2FuUmF0aWZ5ID8gJ0dhdmVsIFJhdGlmaWNhdGlvbiBWb3RlIScgOiAnTmVlZCA5IFN0YXRlcyAmIDcwJSBXb3JrYWJpbGl0eSd9XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWFjdGlvbl0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIGNvbnN0IGFjdCA9IGVsLmRhdGFzZXQuYWN0aW9uO1xuXG4gICAgICAgIGlmIChhY3QgPT09ICdzdGFydC1nYW1lJyB8fCBhY3QgPT09ICdyZXN0YXJ0LWdhbWUnKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdnYXZlbCcpO1xuICAgICAgICAgIHRoaXMuY3VycmVudE1vZGFsID0gbnVsbDtcbiAgICAgICAgICB0aGlzLnNpbS5yZXNldCh0cnVlKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdCA9PT0gJ29wZW4tZHJhZnQnKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdxdWlsbCcpO1xuICAgICAgICAgIHRoaXMub3Blbk1vZGFsKHsga2luZDogJ2RyYWZ0JywgdGFiOiAncmVwcmVzZW50YXRpb24nIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdCA9PT0gJ29wZW4tcG9kaXVtJykge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnZ2F2ZWwnKTtcbiAgICAgICAgICB0aGlzLm9wZW5Nb2RhbCh7IGtpbmQ6ICdwb2RpdW0nIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdCA9PT0gJ2Nsb3NlLW1vZGFsJykge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3QgPT09ICd0b2dnbGUtbXV0ZScpIHtcbiAgICAgICAgICB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdCA9PT0gJ3RyaWdnZXItcmVjZXNzJykge1xuICAgICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLnRyaWdnZXJSZWNlc3MoKTtcbiAgICAgICAgICBpZiAocmVzLm9rKSB0aGlzLnNvdW5kLnBsYXkoJ3JlY2Vzc19iZWxsJyk7XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3QgPT09ICdyYXRpZnktbm93Jykge1xuICAgICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLmNhbGxSYXRpZmljYXRpb25Wb3RlKCk7XG4gICAgICAgICAgaWYgKHJlcy5vaykge1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50TW9kYWwgPSBudWxsO1xuICAgICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdmYW5mYXJlJyk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc291bmQucGxheSgnd2FybmluZycpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdCA9PT0gJ2NhdWN1cy1waXRjaCcgJiYgZWwuZGF0YXNldC5zdGF0ZSkge1xuICAgICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLmNhdWN1c1dpdGhTdGF0ZShlbC5kYXRhc2V0LnN0YXRlKTtcbiAgICAgICAgICB0aGlzLnNvdW5kLnBsYXkocmVzLm9rID8gJ3F1aWxsJyA6ICdjbGljaycpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0ID09PSAnZGVhZGxvY2stbGVhaycpIHtcbiAgICAgICAgICB0aGlzLnNpbS5yZXNvbHZlRGVhZGxvY2soJ2xlYWtfcHJlc3MnKTtcbiAgICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ211cm11cicpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0ID09PSAnZGVhZGxvY2stdHJhZGUnKSB7XG4gICAgICAgICAgdGhpcy5zaW0ucmVzb2x2ZURlYWRsb2NrKCd0cmFkZV9wb3dlcicpO1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgncXVpbGwnKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdCA9PT0gJ2xvYmJ5aXN0LWJhcicpIHtcbiAgICAgICAgICB0aGlzLnNpbS5yZXNvbHZlTG9iYnlpc3QoJ2Jhcl92aXNpdG9ycycpO1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnZ2F2ZWwnKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdCA9PT0gJ2xvYmJ5aXN0LWZhdm9yJykge1xuICAgICAgICAgIHRoaXMuc2ltLnJlc29sdmVMb2JieWlzdCgnZ3JhbnRfZmF2b3InKTtcbiAgICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3F1aWxsJyk7XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBCYWNrZHJvcCBjbGljayBjbG9zZXMgbW9kYWxcbiAgICBjb25zdCBiYWNrZHJvcCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PignW2RhdGEtb3ZlcmxheT1cImJhY2tkcm9wXCJdJyk7XG4gICAgYmFja2Ryb3A/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gYmFja2Ryb3ApIHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIERyYWZ0IG1vZGFsIHRhYnNcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXRhYl0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgY29uc3QgdGFiID0gZWwuZGF0YXNldC50YWIgYXMgJ3JlcHJlc2VudGF0aW9uJyB8ICdwb3dlcnMnIHwgJ3NlcGFyYXRpb24nO1xuICAgICAgICB0aGlzLmN1cnJlbnRNb2RhbCA9IHsga2luZDogJ2RyYWZ0JywgdGFiIH07XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIENoYW1iZXIgc2VsZWN0aW9uXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1jaGFtYmVyXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdxdWlsbCcpO1xuICAgICAgICB0aGlzLnNpbS5zZXRDaGFtYmVyTW9kZShlbC5kYXRhc2V0LmNoYW1iZXIgYXMgJ3ZpcmdpbmlhJyB8ICduZXdfamVyc2V5JyB8ICdiaWNhbWVyYWwnKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU2xpZGVyc1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxJbnB1dEVsZW1lbnQ+KCdbZGF0YS1zbGlkZXJdJykuZm9yRWFjaCgoaW5wdXQpID0+IHtcbiAgICAgIGlucHV0LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgICBjb25zdCB2YWwgPSBOdW1iZXIoaW5wdXQudmFsdWUpO1xuICAgICAgICBpZiAoaW5wdXQuZGF0YXNldC5zbGlkZXIgPT09ICdob3VzZScpIHRoaXMuc2ltLnNldEhvdXNlUG9wV2VpZ2h0KHZhbCk7XG4gICAgICAgIGVsc2UgdGhpcy5zaW0uc2V0U2VuYXRlRXF1YWxXZWlnaHQodmFsKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gUG93ZXIgdG9nZ2xlc1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtcG93ZXJdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3F1aWxsJyk7XG4gICAgICAgIHRoaXMuc2ltLnNldFBvd2VyT3duZXIoZWwuZGF0YXNldC5wb3dlciBhcyBQb3dlcktleSwgZWwuZGF0YXNldC5vd25lciBhcyBQb3dlck93bmVyKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU2VwYXJhdGlvbiBjaGVja3NcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWNoZWNrXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNpbS50b2dnbGVDaGVjayhlbC5kYXRhc2V0LmNoZWNrIGFzIGtleW9mIFNlcGFyYXRpb25DaGVja3MpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGVzY2FwZUh0bWwoc3RyOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHJldHVybiBzdHJcbiAgICAgIC5yZXBsYWNlKC8mL2csICcmYW1wOycpXG4gICAgICAucmVwbGFjZSgvPC9nLCAnJmx0OycpXG4gICAgICAucmVwbGFjZSgvPi9nLCAnJmd0OycpXG4gICAgICAucmVwbGFjZSgvXCIvZywgJyZxdW90OycpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUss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ZCxhQUFhO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxhQUFhO0FBQUEsVUFDWCxTQUFTO0FBQUEsVUFDVCxpQkFBaUI7QUFBQSxZQUNmLFVBQVU7QUFBQSxZQUNWLFVBQVU7QUFBQSxZQUNWLFNBQVM7QUFBQSxZQUNULFFBQVE7QUFBQSxZQUNSLFVBQVU7QUFBQSxZQUNWLFdBQVc7QUFBQSxVQUNiO0FBQUEsVUFDQSxjQUFjO0FBQUEsVUFDZCxhQUFhO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxhQUFhO0FBQUEsVUFDWCxTQUFTO0FBQUEsVUFDVCxpQkFBaUI7QUFBQSxZQUNmLFVBQVU7QUFBQSxZQUNWLFVBQVU7QUFBQSxZQUNWLFNBQVM7QUFBQSxZQUNULFFBQVE7QUFBQSxZQUNSLFVBQVU7QUFBQSxZQUNWLFdBQVc7QUFBQSxVQUNiO0FBQUEsVUFDQSxjQUFjO0FBQUEsVUFDZCxhQUFhO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxhQUFhO0FBQUEsVUFDWCxTQUFTO0FBQUEsVUFDVCxpQkFBaUI7QUFBQSxZQUNmLFVBQVU7QUFBQSxZQUNWLFVBQVU7QUFBQSxZQUNWLFNBQVM7QUFBQSxZQUNULFFBQVE7QUFBQSxZQUNSLFVBQVU7QUFBQSxZQUNWLFdBQVc7QUFBQSxVQUNiO0FBQUEsVUFDQSxjQUFjO0FBQUEsVUFDZCxhQUFhO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFBQSxNQUNBO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxhQUFhO0FBQUEsVUFDWCxTQUFTO0FBQUEsVUFDVCxpQkFBaUI7QUFBQSxZQUNmLFVBQVU7QUFBQSxZQUNWLFVBQVU7QUFBQSxZQUNWLFNBQVM7QUFBQSxZQUNULFFBQVE7QUFBQSxZQUNSLFVBQVU7QUFBQSxZQUNWLFdBQVc7QUFBQSxVQUNiO0FBQUEsVUFDQSxjQUFjO0FBQUEsVUFDZCxhQUFhO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFBQTtBQUFBLE1BR0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLGFBQWE7QUFBQSxVQUNYLFNBQVM7QUFBQSxVQUNULGlCQUFpQjtBQUFBLFlBQ2YsVUFBVTtBQUFBLFlBQ1YsVUFBVTtBQUFBLFlBQ1YsU0FBUztBQUFBLFlBQ1QsUUFBUTtBQUFBLFlBQ1IsVUFBVTtBQUFBLFlBQ1YsV0FBVztBQUFBLFVBQ2I7QUFBQSxVQUNBLGNBQWM7QUFBQSxVQUNkLGFBQWE7QUFBQSxRQUNmO0FBQUEsTUFDRjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLGFBQWE7QUFBQSxVQUNYLFNBQVM7QUFBQSxVQUNULGlCQUFpQjtBQUFBLFlBQ2YsVUFBVTtBQUFBLFlBQ1YsVUFBVTtBQUFBLFlBQ1YsU0FBUztBQUFBLFlBQ1QsUUFBUTtBQUFBLFlBQ1IsVUFBVTtBQUFBLFlBQ1YsV0FBVztBQUFBLFVBQ2I7QUFBQSxVQUNBLGNBQWM7QUFBQSxVQUNkLGFBQWE7QUFBQSxRQUNmO0FBQUEsTUFDRjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLGFBQWE7QUFBQSxVQUNYLFNBQVM7QUFBQSxVQUNULGlCQUFpQjtBQUFBLFlBQ2YsVUFBVTtBQUFBLFlBQ1YsVUFBVTtBQUFBLFlBQ1YsU0FBUztBQUFBLFlBQ1QsUUFBUTtBQUFBLFlBQ1IsVUFBVTtBQUFBLFlBQ1YsV0FBVztBQUFBLFVBQ2I7QUFBQSxVQUNBLGNBQWM7QUFBQSxVQUNkLGFBQWE7QUFBQSxRQUNmO0FBQUEsTUFDRjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLGFBQWE7QUFBQSxVQUNYLFNBQVM7QUFBQSxVQUNULGlCQUFpQjtBQUFBLFlBQ2YsVUFBVTtBQUFBLFlBQ1YsVUFBVTtBQUFBLFlBQ1YsU0FBUztBQUFBLFlBQ1QsUUFBUTtBQUFBLFlBQ1IsVUFBVTtBQUFBLFlBQ1YsV0FBVztBQUFBLFVBQ2I7QUFBQSxVQUNBLGNBQWM7QUFBQSxVQUNkLGFBQWE7QUFBQSxRQUNmO0FBQUEsTUFDRjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLGFBQWE7QUFBQSxVQUNYLFNBQVM7QUFBQSxVQUNULGlCQUFpQjtBQUFBLFlBQ2YsVUFBVTtBQUFBLFlBQ1YsVUFBVTtBQUFBLFlBQ1YsU0FBUztBQUFBLFlBQ1QsUUFBUTtBQUFBLFlBQ1IsVUFBVTtBQUFBLFlBQ1YsV0FBVztBQUFBLFVBQ2I7QUFBQSxVQUNBLGNBQWM7QUFBQSxVQUNkLGFBQWE7QUFBQSxRQUNmO0FBQUEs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
