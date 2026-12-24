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

  // ../tmp/pf-build-phaser-shim-7t2iIO/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-7t2iIO/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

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
    bgm: "assets/audio/bgm_reform.mp3",
    stamp: "assets/audio/sfx_stamp.wav",
    paper: "assets/audio/sfx_paper.wav",
    alert: "assets/audio/sfx_alert.wav",
    timber: "assets/audio/sfx_timber.wav",
    step: "assets/audio/sfx_step.wav",
    success: "assets/audio/sfx_success.wav",
    error: "assets/audio/sfx_error.wav",
    victory: "assets/audio/sfx_victory.wav"
  };
  var GameAudio = class {
    mgr;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "ranger_of_reform_mute",
        defaultSfxMinGapMs: 70
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.loadingPromise) {
        this.loadingPromise = this.mgr.load(TRACKS).then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
          }
        });
      } else if (this.loaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 300 });
      }
    }
    play(key, opts) {
      if (!this.loaded) return;
      this.mgr.playSfx(key, opts);
    }
    toggleMute() {
      const next = this.mgr.toggleMute();
      return next;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var ANIM_KEYS = [
    "ranger_idle",
    "ranger_run",
    "ranger_stamp",
    "ranger_hurt",
    "baron_idle",
    "baron_walk"
  ];
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      this.load.image("bg_terrain", "assets/bg_terrain.png");
      this.load.image("factory_building", "assets/factory_building.png");
      this.load.image("town_hall", "assets/town_hall.png");
      this.load.image("pine_tree", "assets/pine_tree.png");
      this.load.image("crate_batch", "assets/crate_batch.png");
      this.load.image("forest_plot", "assets/forest_plot.png");
      this.load.image("falling_log", "assets/falling_log.png");
      this.load.image("charter_podium", "assets/charter_podium.png");
      for (const anim of ANIM_KEYS) {
        this.load.pack(`${anim}_pack`, `assets/${anim}/pack.json`);
      }
    }
    create() {
      const terrainTex = this.textures.get("bg_terrain");
      if (terrainTex?.source?.[0]?.glTexture) {
        terrainTex.source[0].glTexture.wrapS = import_phaser.default.Textures.WrapMode.REPEAT;
        terrainTex.source[0].glTexture.wrapT = import_phaser.default.Textures.WrapMode.REPEAT;
      }
      this.scene.start("GameScene");
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/data/cases.ts
  var FOOD_CASES = [
    {
      id: "food_tonic",
      productName: "Dr. Snelling's Golden Cough Elixir",
      producer: "Snelling Patent Apothecary",
      labelClaim: "Pure Mountain Honey & White Pine Sap",
      labResult: "44% Grain Alcohol, Unlisted Opium Extract & Brown Sugar",
      correctAction: "condemn",
      explanation: "1906 Pure Food & Drug Act bans undisclosed narcotics and false curative labels."
    },
    {
      id: "food_butter",
      productName: "Cascade Valley Creamery Butter",
      producer: "Cascade Farmers Co-op",
      labelClaim: "Cultured Grade-A Cream & Sea Salt (1 lb Net)",
      labResult: "Pure Pasteurized Cream, 1.4% Sea Salt, Accurate Weight",
      correctAction: "approve",
      explanation: "Clean ingredients and honest net-weight labeling pass federal inspection."
    },
    {
      id: "food_beef",
      productName: "Apex Prime Potted Beef",
      producer: "Union Packing Syndicate",
      labelClaim: "Select Prime Beef & Natural Spices",
      labResult: "Spoiled Trimmings Masked with Borax & Red Coal-Tar Dye",
      correctAction: "condemn",
      explanation: "Chemical preservatives masking spoiled meat violate federal purity standards."
    },
    {
      id: "food_maple",
      productName: "Suncrest Pure Vermont Maple Syrup",
      producer: "Suncrest Sugarbush",
      labelClaim: "100% Pure Boiled Maple Sap",
      labResult: "Verified Pure Maple Sap, Sealed Glass Bottle, Zero Fillers",
      correctAction: "approve",
      explanation: "Unadulterated syrup with truthful origin labeling is approved for market."
    },
    {
      id: "food_drops",
      productName: "Mrs. Finch's Soothing Infant Drops",
      producer: "Finch Remedy Works",
      labelClaim: "Gentle Chamomile & Peppermint Tea",
      labResult: "Contains Chloroform & Unlabeled Morphine Sulfate",
      correctAction: "condemn",
      explanation: "Dangerous unlisted sedatives in children\u2019s tonics must be condemned immediately."
    },
    {
      id: "food_oats",
      productName: "Heartland Rolled Breakfast Oats",
      producer: "Heartland Grain Mill",
      labelClaim: "Whole-Grain Kiln-Toasted Oats",
      labResult: "Clean Hulled Oats, Zero Chalk Filler, Sealed Tin",
      correctAction: "approve",
      explanation: "Wholesome grain with accurate packaging passes inspection."
    },
    {
      id: "food_catsup",
      productName: "Red Star Vine Tomato Catsup",
      producer: "Red Star Cannery",
      labelClaim: "Fresh Ripe Tomatoes & Cider Vinegar",
      labResult: "Mostly Pumpkin Pulp, Sodium Benzoate & Aniline Red Dye",
      correctAction: "condemn",
      explanation: "Substituted pulp dyed to imitate tomatoes is misbranded and adulterated."
    },
    {
      id: "food_aspirin",
      productName: "Mountain Spring Apothecary Tablets",
      producer: "Mountain Spring Pharmacal",
      labelClaim: "5 Grains Acetylsalicylic Acid per Tablet",
      labResult: "Exact 5.0 Grains Pure Compound, Verified Purity Seal",
      correctAction: "approve",
      explanation: "Accurate dosage and verified pharmaceutical purity meet federal law."
    },
    {
      id: "food_peas",
      productName: "Crown Brand Sweet Garden Peas",
      producer: "Crown Canning Trust",
      labelClaim: "Young Green Peas in Light Brine",
      labResult: "Aged Dry Peas Treated with Toxic Copper Sulfate for Bright Green Color",
      correctAction: "condemn",
      explanation: "Copper salts used to fake freshness are toxic adulterants."
    },
    {
      id: "food_salmon",
      productName: "Pacific Alder-Smoked Salmon",
      producer: "Columbia River Smokehouse",
      labelClaim: "Wild Chinook Salmon & Sea Salt",
      labResult: "Fresh Properly Cured Salmon, Airtight Tin, Honest Label",
      correctAction: "approve",
      explanation: "Safe curing and truthful labeling pass Pure Food inspection."
    }
  ];
  var FORESTRY_CASES = [
    {
      id: "for_gorge",
      parcelName: "Cedar Gorge Riverbank",
      terrain: "Steep 40\xB0 canyon slope directly above the town water reservoir.",
      hydrology: "Clear-cutting here will trigger mudslides and industrial silt runoff into drinking water.",
      correctAction: "watershed",
      explanation: "Protecting steep riverbanks safeguards municipal drinking water from runoff."
    },
    {
      id: "for_plateau",
      parcelName: "Sunlit Plateau Pine Stand",
      terrain: "Flat dry upland ridge 2 miles away from any stream.",
      hydrology: "Mature uniform ponderosa pines ready for selective harvest & replanting.",
      correctAction: "timber",
      explanation: "Sustainable selective logging on flat uplands supplies lumber without harming streams."
    },
    {
      id: "for_headwaters",
      parcelName: "Emerald Creek Headwaters",
      terrain: "Fragile alpine springs and moss beds feeding valley orchards.",
      hydrology: "Primary snowmelt recharge zone for the entire valley river.",
      correctAction: "watershed",
      explanation: "Headwater springs must be preserved as protected watershed zones."
    },
    {
      id: "for_oakridge",
      parcelName: "Oakridge Mill Tract",
      terrain: "Level gravel bench beside an existing rail spur.",
      hydrology: "No wetlands or creeks; certified 20-year replanting rotation plan filed.",
      correctAction: "timber",
      explanation: "Managed timber lands balance economic lumber needs with responsible reforestation."
    },
    {
      id: "for_sequoia",
      parcelName: "Canyon Rim Old-Growth Grove",
      terrain: "300-year-old ancient pines anchoring canyon cliffs and scenic park vistas.",
      hydrology: "Deep root systems stabilize erosion above the river bend.",
      correctAction: "watershed",
      explanation: "Irreplaceable old-growth canyon rims belong in permanent National Park protection."
    },
    {
      id: "for_eastfork",
      parcelName: "East Fork Second-Growth Stand",
      terrain: "Gentle sunlit hillside of dense young commercial pines.",
      hydrology: "Selective thinning lowers wildfire risk while keeping canopy cover intact.",
      correctAction: "timber",
      explanation: "Planned thinning and managed timber keep commercial forests healthy and productive."
    },
    {
      id: "for_marsh",
      parcelName: "Willow Marsh Filtration Basin",
      terrain: "Lowland river marsh downstream from the cannery district.",
      hydrology: "Natural reeds filter industrial runoff before it reaches downstream farms.",
      correctAction: "watershed",
      explanation: "Riparian marshes act as vital natural filters against industrial runoff."
    },
    {
      id: "for_copper",
      parcelName: "Copper Ridge Commercial Lot",
      terrain: "Dry rocky saddle well outside the river floodplain.",
      hydrology: "Dry soil with zero stream crossings; replanting bond paid in full.",
      correctAction: "timber",
      explanation: "Designating upland lots for managed timber relieves pressure on fragile parks."
    }
  ];
  var CIVIC_CASES = [
    {
      id: "civ_cleanwater",
      charterName: "Citizen Clean Water Petition",
      scenario: "12,000 residents sign a petition to place a brand-new Clean River Act directly onto the state ballot, bypassing a stalled legislature.",
      correctAction: "initiative",
      explanation: "Initiative lets citizens propose and place new laws directly on the ballot by petition."
    },
    {
      id: "civ_railroad",
      charterName: "Railroad Fare Hike Challenge",
      scenario: "State lawmakers quietly passed a bill raising railroad freight rates. Citizens petition for a public yes-or-no ballot vote to approve or reject the law.",
      correctAction: "referendum",
      explanation: "Referendum lets voters directly approve or reject a law already passed by the legislature."
    },
    {
      id: "civ_commissioner",
      charterName: "Corrupt Inspector Ouster",
      scenario: "A city health commissioner accepted bribes from the Packing Trust. Voters gather signatures for a special election to remove him before his term ends.",
      correctAction: "recall",
      explanation: "Recall lets voters hold a special election to remove an elected official mid-term."
    },
    {
      id: "civ_eighthour",
      charterName: "Eight-Hour Mill Safety Draft",
      scenario: "Mill workers draft a brand-new factory safety bill and collect voter signatures to put their proposal directly on November\u2019s ballot.",
      correctAction: "initiative",
      explanation: "Citizens drafting and petitioning a new law onto the ballot is an Initiative."
    },
    {
      id: "civ_parkland",
      charterName: "Public Parkland Sale Veto",
      scenario: "The legislature voted to sell state forest land to a lumber syndicate. Voters force the passed statute onto the ballot to strike it down.",
      correctAction: "referendum",
      explanation: "Putting an existing legislative statute to a direct public vote is a Referendum."
    },
    {
      id: "civ_alderman",
      charterName: "Bribed Alderman Removal",
      scenario: "An alderman blocked pure-milk inspections after taking stock from a dairy monopoly. Residents petition for an immediate removal election.",
      correctAction: "recall",
      explanation: "Removing a corrupt official from office before term end uses the Recall."
    },
    {
      id: "civ_parkbond",
      charterName: "Neighborhood Park Charter",
      scenario: "Civic clubs draft a new municipal charter amendment funding public playgrounds and submit petitions to place it on the ballot.",
      correctAction: "initiative",
      explanation: "Proposing a new charter measure by citizen petition is an Initiative."
    },
    {
      id: "civ_utility",
      charterName: "Gas Monopoly Franchise Vote",
      scenario: "City council granted a 50-year gas monopoly. Citizens invoke their charter right to put the council\u2019s ordinance to a direct voter yes/no ballot.",
      correctAction: "referendum",
      explanation: "Submitting a passed council ordinance to voter approval or rejection is a Referendum."
    }
  ];

  // src/scenes/GameScene.ts
  var WORLD_W = 1920;
  var WORLD_H = 1280;
  var PLAYER_SPEED = 275;
  var REFORMS_TARGET = 10;
  var FOOD_SPOTS = [
    { x: 350, y: 455 },
    { x: 465, y: 505 },
    { x: 335, y: 785 },
    { x: 485, y: 825 }
  ];
  var FORESTRY_SPOTS = [
    { x: 1185, y: 270 },
    { x: 1470, y: 315 },
    { x: 1625, y: 540 },
    { x: 1320, y: 635 },
    { x: 1585, y: 820 }
  ];
  var CIVIC_SPOTS = [
    { x: 865, y: 1035 },
    { x: 1025, y: 1060 }
  ];
  var TIMBER_LANES = [
    { x: 1250, y: 420 },
    { x: 1450, y: 470 },
    { x: 1520, y: 675 },
    { x: 1340, y: 760 }
  ];
  var GameScene = class extends import_phaser2.default.Scene {
    audio;
    hud;
    screen = "title";
    paused = false;
    score = 0;
    reformsCompleted = 0;
    correctDecisions = 0;
    mistakes = 0;
    victory = false;
    endReason = "";
    metrics = { health: 78, forestry: 78, civic: 78, trust: 84 };
    animMeta = /* @__PURE__ */ new Map();
    player;
    playerAnim = "ranger_idle";
    playerActionLock = 0;
    playerStunTimer = 0;
    playerBodyW = 24;
    playerBodyH = 26;
    footstepTimer = 0;
    moveTarget = null;
    moveMarker;
    moveMarkerAlpha = 0;
    keys;
    obstacles;
    tasks = /* @__PURE__ */ new Map();
    nearestTask = null;
    taskCounter = 0;
    spawnTimer = 0;
    hazardTimer = 4.2;
    passiveDrainTimer = 0;
    hazards = [];
    barons = [];
    runoffSlicks = [];
    wayfinders = [];
    foodDeck = [];
    forestryDeck = [];
    civicDeck = [];
    resizeHandler;
    constructor() {
      super({ key: "GameScene" });
    }
    init() {
      this.screen = "title";
      this.paused = false;
      this.score = 0;
      this.reformsCompleted = 0;
      this.correctDecisions = 0;
      this.mistakes = 0;
      this.victory = false;
      this.endReason = "";
      this.metrics = { health: 78, forestry: 78, civic: 78, trust: 84 };
      this.playerAnim = "ranger_idle";
      this.playerActionLock = 0;
      this.playerStunTimer = 0;
      this.footstepTimer = 0;
      this.moveTarget = null;
      this.moveMarkerAlpha = 0;
      this.tasks.clear();
      this.nearestTask = null;
      this.taskCounter = 0;
      this.spawnTimer = 0;
      this.hazardTimer = 4.5;
      this.passiveDrainTimer = 0;
      this.hazards = [];
      this.barons = [];
      this.runoffSlicks = [];
      this.wayfinders = [];
    }
    create() {
      this.audio = this.registry.get("audio");
      this.hud = this.registry.get("hud");
      this.loadAnimMetadata();
      this.resetCaseDecks();
      this.buildWorld();
      this.buildPlayer();
      this.buildBarons();
      this.buildWayfinders();
      this.setupInputs();
      this.setupCameraAndResize();
      this.registry.set("activeScene", this);
      this.hud.setReady(true);
      this.hud.syncMuteLabel(this.audio.isMuted());
      this.hud.renderState(this.getSnapshot());
      window.game = {
        state: this.getSnapshot(),
        sim: (seconds) => this.simStep(seconds),
        pause: () => {
          this.paused = true;
        },
        resume: () => {
          this.paused = false;
        },
        startNewRun: () => this.startPlay()
      };
      this.spawnTaskOfKind("food");
      this.spawnTaskOfKind("forestry");
      this.spawnTaskOfKind("civic");
      this.events.once(import_phaser2.default.Scenes.Events.SHUTDOWN, () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
    }
    loadAnimMetadata() {
      const keys = [
        "ranger_idle",
        "ranger_run",
        "ranger_stamp",
        "ranger_hurt",
        "baron_idle",
        "baron_walk"
      ];
      for (const k of keys) {
        const json = this.cache.json.get(`${k}__anims`);
        const origin = Array.isArray(json?.origin) && json.origin.length === 2 ? [json.origin[0], json.origin[1]] : [0.5, 0.92];
        const textureSize = Array.isArray(json?.textureSize) && json.textureSize.length === 2 ? [json.textureSize[0], json.textureSize[1]] : [128, 128];
        this.animMeta.set(k, {
          origin,
          textureSize,
          cycleSeconds: typeof json?.cycleSeconds === "number" ? json.cycleSeconds : void 0,
          strideHeights: typeof json?.strideHeights === "number" ? json.strideHeights : void 0
        });
      }
    }
    resetCaseDecks() {
      this.foodDeck = import_phaser2.default.Utils.Array.Shuffle([...FOOD_CASES]);
      this.forestryDeck = import_phaser2.default.Utils.Array.Shuffle([...FORESTRY_CASES]);
      this.civicDeck = import_phaser2.default.Utils.Array.Shuffle([...CIVIC_CASES]);
    }
    buildWorld() {
      this.physics.world.setBounds(48, 48, WORLD_W - 96, WORLD_H - 96);
      const ground = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, "bg_terrain");
      ground.setDepth(-100);
      const g = this.add.graphics();
      g.setDepth(-90);
      const riverPoints = [
        { x: 880, y: 0 },
        { x: 920, y: 180 },
        { x: 1020, y: 360 },
        { x: 1060, y: 540 },
        { x: 1010, y: 700 },
        { x: 1120, y: 860 },
        { x: 1260, y: 1060 },
        { x: 1360, y: 1280 }
      ];
      g.lineStyle(112, 13084532, 0.85);
      g.beginPath();
      g.moveTo(riverPoints[0].x, riverPoints[0].y);
      for (let i = 1; i < riverPoints.length; i++) g.lineTo(riverPoints[i].x, riverPoints[i].y);
      g.strokePath();
      g.lineStyle(84, 3903141, 0.95);
      g.beginPath();
      g.moveTo(riverPoints[0].x, riverPoints[0].y);
      for (let i = 1; i < riverPoints.length; i++) g.lineTo(riverPoints[i].x, riverPoints[i].y);
      g.strokePath();
      g.lineStyle(22, 7782607, 0.55);
      g.beginPath();
      g.moveTo(riverPoints[0].x - 6, riverPoints[0].y);
      for (let i = 1; i < riverPoints.length; i++) g.lineTo(riverPoints[i].x - 6, riverPoints[i].y);
      g.strokePath();
      g.fillStyle(12164471, 0.82);
      g.fillRoundedRect(220, 440, 460, 450, 26);
      g.fillRoundedRect(640, 820, 520, 310, 28);
      g.lineStyle(54, 13216635, 0.9);
      g.beginPath();
      g.moveTo(500, 620);
      g.lineTo(1320, 560);
      g.lineTo(1560, 460);
      g.strokePath();
      g.beginPath();
      g.moveTo(860, 610);
      g.lineTo(860, 960);
      g.strokePath();
      g.beginPath();
      g.moveTo(1320, 560);
      g.lineTo(1540, 820);
      g.strokePath();
      this.drawBridge(g, 1020, 575, 136, 68);
      this.drawBridge(g, 1085, 845, 136, 64);
      this.obstacles = this.physics.add.staticGroup();
      this.addBuildingObstacle(250, 340, "factory_building", 0.62, 165, 95);
      this.addBuildingObstacle(240, 675, "factory_building", 0.58, 155, 90);
      this.addBuildingObstacle(920, 915, "town_hall", 0.64, 210, 105);
      const pineCoords = [
        [140, 140, 0.42],
        [480, 170, 0.44],
        [740, 165, 0.4],
        [1135, 145, 0.45],
        [1390, 165, 0.46],
        [1720, 180, 0.48],
        [1780, 415, 0.46],
        [1775, 695, 0.48],
        [1740, 995, 0.46],
        [1520, 1090, 0.44],
        [135, 1060, 0.44],
        [460, 1110, 0.42],
        [1265, 340, 0.36],
        [1495, 595, 0.38]
      ];
      for (const [px, py, sc] of pineCoords) {
        this.addTreeObstacle(px, py, sc);
      }
      this.addDistrictSign(420, 245, "FACTORY & APOTHECARY", "#942e1b");
      this.addDistrictSign(1430, 210, "WATERSHED & TIMBERLANDS", "#226b3a");
      this.addDistrictSign(920, 1140, "TOWN HALL SQUARE", "#265985");
      this.moveMarker = this.add.circle(0, 0, 14, 16179101, 0.35);
      this.moveMarker.setStrokeStyle(2.5, 1783336, 0.85);
      this.moveMarker.setDepth(-50);
      this.moveMarker.setVisible(false);
    }
    drawBridge(g, x, y, w, h) {
      g.fillStyle(8147762, 1);
      g.fillRoundedRect(x - w / 2, y - h / 2, w, h, 6);
      g.lineStyle(3, 3876116, 1);
      g.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 6);
      g.lineStyle(2, 5387293, 0.8);
      for (let px = x - w / 2 + 14; px < x + w / 2; px += 14) {
        g.beginPath();
        g.moveTo(px, y - h / 2 + 3);
        g.lineTo(px, y + h / 2 - 3);
        g.strokePath();
      }
    }
    addBuildingObstacle(x, y, key, scale, hitW, hitH) {
      const img = this.add.image(x, y, key);
      img.setOrigin(0.5, 0.82);
      img.setScale(scale);
      img.setDepth(y);
      const zone = this.add.rectangle(x, y - hitH * 0.25, hitW, hitH, 0, 0);
      this.physics.add.existing(zone, true);
      this.obstacles.add(zone);
    }
    addTreeObstacle(x, y, scale) {
      const img = this.add.image(x, y, "pine_tree");
      img.setOrigin(0.5, 0.9);
      img.setScale(scale);
      img.setDepth(y);
      const trunk = this.add.rectangle(x, y - 10, 44, 24, 0, 0);
      this.physics.add.existing(trunk, true);
      this.obstacles.add(trunk);
    }
    addDistrictSign(x, y, label, accentHex) {
      const container = this.add.container(x, y);
      container.setDepth(-40);
      const bg = this.add.rectangle(0, 0, label.length * 9.5 + 28, 30, 16182745, 0.92);
      bg.setStrokeStyle(2.5, import_phaser2.default.Display.Color.HexStringToColor(accentHex).color);
      const txt = this.add.text(0, 0, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#1b3628"
      }).setOrigin(0.5);
      container.add([bg, txt]);
    }
    buildPlayer() {
      this.player = this.physics.add.sprite(740, 620, "ranger_idle__f000");
      this.player.setCollideWorldBounds(true);
      this.player.setScale(1);
      this.applyAnimToSprite(this.player, "ranger_idle", true);
      this.syncPlayerHitbox("ranger_idle");
      this.player.on("animationstart", (anim) => {
        this.syncPlayerHitbox(anim.key);
      });
      this.player.on("animationupdate", (anim) => {
        this.syncPlayerHitbox(anim.key);
      });
      this.physics.add.collider(this.player, this.obstacles);
    }
    applyAnimToSprite(sprite, key, force = false) {
      const meta = this.animMeta.get(key);
      if (meta) {
        sprite.setOrigin(meta.origin[0], meta.origin[1]);
      }
      if (force || sprite.anims.currentAnim?.key !== key) {
        sprite.play(key);
      }
    }
    syncPlayerHitbox(animKey) {
      const body = this.player.body;
      if (!body) return;
      const meta = this.animMeta.get(animKey);
      const frameW = this.player.frame?.width || meta?.textureSize[0] || 128;
      const frameH = this.player.frame?.height || meta?.textureSize[1] || 128;
      const originY = meta?.origin[1] ?? 0.92;
      body.setSize(this.playerBodyW, this.playerBodyH, false);
      body.setOffset((frameW - this.playerBodyW) / 2, originY * frameH - this.playerBodyH);
    }
    buildBarons() {
      const spots = [
        { x: 760, y: 1020 },
        { x: 1120, y: 1005 }
      ];
      for (const s of spots) {
        const sprite = this.add.sprite(s.x, s.y, "baron_idle__f000");
        sprite.setScale(1);
        this.applyAnimToSprite(sprite, "baron_idle", true);
        sprite.setDepth(s.y);
        this.barons.push({
          sprite,
          homeX: s.x,
          homeY: s.y,
          targetX: s.x,
          targetY: s.y,
          waitTimer: 1.5,
          anim: "baron_idle"
        });
      }
    }
    buildWayfinders() {
      for (let i = 0; i < 6; i++) {
        const container = this.add.container(0, 0);
        container.setDepth(900);
        const bg = this.add.circle(0, 0, 18, 16182745, 0.94);
        bg.setStrokeStyle(3, 1783336);
        const label = this.add.text(0, 0, "!", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#1b3628"
        }).setOrigin(0.5);
        container.add([bg, label]);
        container.setScrollFactor(0, 0, true);
        container.setVisible(false);
        this.wayfinders.push({ container, bg, label });
      }
    }
    setupInputs() {
      const kb = this.input.keyboard;
      if (kb) {
        this.keys = {
          w: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.W),
          a: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.A),
          s: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.S),
          d: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.D),
          up: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.UP),
          down: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.DOWN),
          left: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.LEFT),
          right: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.RIGHT),
          e: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.E),
          space: kb.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.SPACE)
        };
      }
      this.input.on("pointerdown", (pointer) => {
        if (this.screen !== "playing" || this.paused || this.hud.isModalOpen()) return;
        this.audio.unlockAndStartBgm();
        const worldX = pointer.worldX;
        const worldY = pointer.worldY;
        for (const tv of this.tasks.values()) {
          if (import_phaser2.default.Math.Distance.Between(worldX, worldY, tv.task.x, tv.task.y) <= 58) {
            if (import_phaser2.default.Math.Distance.Between(this.player.x, this.player.y, tv.task.x, tv.task.y) <= 105) {
              this.openInspection(tv);
              return;
            }
            this.moveTarget = { x: tv.task.x, y: tv.task.y };
            this.showMoveReticle(tv.task.x, tv.task.y);
            return;
          }
        }
        this.moveTarget = {
          x: import_phaser2.default.Math.Clamp(worldX, 70, WORLD_W - 70),
          y: import_phaser2.default.Math.Clamp(worldY, 70, WORLD_H - 70)
        };
        this.showMoveReticle(this.moveTarget.x, this.moveTarget.y);
      });
    }
    showMoveReticle(x, y) {
      this.moveMarker.setPosition(x, y);
      this.moveMarker.setVisible(true);
      this.moveMarkerAlpha = 0.85;
    }
    setupCameraAndResize() {
      const cam = this.cameras.main;
      cam.setBounds(0, 0, WORLD_W, WORLD_H);
      cam.startFollow(this.player, true, 0.12, 0.12);
      const applyLayout = (w, h) => {
        const minDim = Math.min(w, h);
        const zoom = minDim < 440 ? 0.78 : minDim < 620 ? 0.9 : 1;
        cam.setZoom(zoom);
      };
      applyLayout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        applyLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
    }
    // ===== PUBLIC CONTROLS CALLED BY HUD =====
    startPlay() {
      this.audio.unlockAndStartBgm();
      this.audio.play("paper", { volume: 0.65 });
      this.screen = "playing";
      this.paused = false;
      this.hud.renderState(this.getSnapshot());
      this.hud.showToast("Patrol active! Inspect crates, survey forests, and enact civic charters.", false, 4e3);
      this.syncWindowState();
    }
    restartRun() {
      this.audio.unlockAndStartBgm();
      this.audio.play("paper", { volume: 0.6 });
      this.scene.restart();
      this.events.once(import_phaser2.default.Scenes.Events.CREATE, () => {
        this.startPlay();
      });
    }
    interactNearest() {
      if (this.screen !== "playing" || this.paused || this.hud.isModalOpen()) return;
      if (this.nearestTask) {
        this.openInspection(this.nearestTask);
      }
    }
    handleModalChoice(taskUid, choice) {
      const tv = this.tasks.get(taskUid);
      if (!tv || tv.task.resolved) {
        this.hud.hideModal();
        return;
      }
      tv.task.resolved = true;
      this.audio.play("stamp", { volume: 0.85 });
      let isCorrect = false;
      let stampText = "APPROVED";
      let stampRed = false;
      let explanation = "";
      if (tv.task.kind === "food") {
        const c = tv.task.caseData;
        isCorrect = choice === c.correctAction;
        stampText = choice === "condemn" ? "CONDEMNED" : "APPROVED";
        stampRed = choice === "condemn";
        explanation = c.explanation;
      } else if (tv.task.kind === "forestry") {
        const c = tv.task.caseData;
        isCorrect = choice === c.correctAction;
        stampText = choice === "watershed" ? "PROTECTED" : "TIMBER ZONE";
        stampRed = !isCorrect;
        explanation = c.explanation;
      } else {
        const c = tv.task.caseData;
        isCorrect = choice === c.correctAction;
        stampText = choice.toUpperCase();
        stampRed = !isCorrect;
        explanation = c.explanation;
      }
      this.playerActionLock = 0.45;
      this.playerAnim = "ranger_stamp";
      this.applyAnimToSprite(this.player, "ranger_stamp", true);
      this.player.anims.timeScale = 1;
      this.hud.showStampAndClose(stampText, stampRed, () => {
        this.applyResolution(tv, isCorrect, explanation);
      });
    }
    handleModalClosed() {
      this.audio.play("paper", { volume: 0.4 });
    }
    applyResolution(tv, isCorrect, explanation) {
      const { x, y, kind } = tv.task;
      if (isCorrect) {
        this.correctDecisions += 1;
        this.reformsCompleted += 1;
        this.score += 150;
        this.metrics.trust = Math.min(100, this.metrics.trust + 8);
        if (kind === "food") this.metrics.health = Math.min(100, this.metrics.health + 14);
        if (kind === "forestry") {
          this.metrics.forestry = Math.min(100, this.metrics.forestry + 14);
          this.clearOneRunoff();
        }
        if (kind === "civic") this.metrics.civic = Math.min(100, this.metrics.civic + 14);
        this.audio.play("success", { volume: 0.72 });
        this.spawnConfetti(x, y);
        this.spawnFloatingText(x, y - 48, "+150 REFORM!", "#226b3a");
        this.hud.showToast(`Correct! ${explanation}`, false, 3600);
      } else {
        this.mistakes += 1;
        this.score = Math.max(0, this.score - 40);
        this.metrics.trust = Math.max(0, this.metrics.trust - 14);
        if (kind === "food") this.metrics.health = Math.max(0, this.metrics.health - 16);
        if (kind === "forestry") {
          this.metrics.forestry = Math.max(0, this.metrics.forestry - 16);
          this.spawnRunoffSlick();
        }
        if (kind === "civic") this.metrics.civic = Math.max(0, this.metrics.civic - 16);
        this.audio.play("error", { volume: 0.75 });
        this.cameras.main.shake(180, 6e-3);
        this.spawnFloatingText(x, y - 48, "OUTCRY!", "#a9261d");
        this.hud.showToast(`Misstep! ${explanation}`, true, 4200);
      }
      this.removeTaskVisual(tv.task.uid);
      this.checkWinLoss();
      this.hud.renderState(this.getSnapshot());
      this.syncWindowState();
    }
    // ===== MAIN UPDATE LOOP =====
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      if (this.paused) return;
      this.stepSimulation(dt);
    }
    simStep(seconds) {
      const steps = Math.max(1, Math.ceil(seconds / (1 / 60)));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        this.stepSimulation(dt);
      }
    }
    stepSimulation(dt) {
      this.updateBarons(dt);
      if (this.screen !== "playing") {
        this.syncWindowState();
        return;
      }
      const modalOpen = this.hud.isModalOpen();
      if (!modalOpen) {
        this.updatePlayer(dt);
        this.updateTasks(dt);
        this.updateHazards(dt);
        this.updatePassiveBalance(dt);
        this.updateWayfinders();
      } else {
        this.player.body.setVelocity(0, 0);
      }
      if (this.moveMarker.visible) {
        this.moveMarkerAlpha = Math.max(0, this.moveMarkerAlpha - dt * 1.4);
        this.moveMarker.setAlpha(this.moveMarkerAlpha);
        if (this.moveMarkerAlpha <= 0.02) this.moveMarker.setVisible(false);
      }
      this.hud.renderState(this.getSnapshot());
      this.syncWindowState();
    }
    updatePlayer(dt) {
      const body = this.player.body;
      if (this.playerStunTimer > 0) {
        this.playerStunTimer = Math.max(0, this.playerStunTimer - dt);
        body.setVelocity(body.velocity.x * 0.88, body.velocity.y * 0.88);
        this.player.setDepth(this.player.y);
        return;
      }
      if (this.playerActionLock > 0) {
        this.playerActionLock = Math.max(0, this.playerActionLock - dt);
        body.setVelocity(0, 0);
        this.player.setDepth(this.player.y);
        return;
      }
      let vx = 0;
      let vy = 0;
      if (this.keys) {
        if (this.keys.a.isDown || this.keys.left.isDown) vx -= 1;
        if (this.keys.d.isDown || this.keys.right.isDown) vx += 1;
        if (this.keys.w.isDown || this.keys.up.isDown) vy -= 1;
        if (this.keys.s.isDown || this.keys.down.isDown) vy += 1;
        if (import_phaser2.default.Input.Keyboard.JustDown(this.keys.e) || import_phaser2.default.Input.Keyboard.JustDown(this.keys.space)) {
          if (this.nearestTask) {
            this.openInspection(this.nearestTask);
            return;
          }
        }
      }
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads?.[0];
      if (pad) {
        if (Math.abs(pad.axes[0] || 0) > 0.2) vx = pad.axes[0];
        if (Math.abs(pad.axes[1] || 0) > 0.2) vy = pad.axes[1];
        if (pad.buttons[0]?.pressed && this.nearestTask) {
          this.openInspection(this.nearestTask);
          return;
        }
      }
      if (vx !== 0 || vy !== 0) {
        this.moveTarget = null;
      } else if (this.moveTarget) {
        const dx = this.moveTarget.x - this.player.x;
        const dy = this.moveTarget.y - this.player.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 14) {
          this.moveTarget = null;
        } else {
          vx = dx / dist;
          vy = dy / dist;
        }
      }
      const mag = Math.hypot(vx, vy);
      if (mag > 0.01) {
        const nx = vx / Math.max(1, mag);
        const ny = vy / Math.max(1, mag);
        body.setVelocity(nx * PLAYER_SPEED, ny * PLAYER_SPEED);
        if (nx < -0.1) this.player.setFlipX(true);
        else if (nx > 0.1) this.player.setFlipX(false);
        if (this.playerAnim !== "ranger_run") {
          this.playerAnim = "ranger_run";
          this.applyAnimToSprite(this.player, "ranger_run", true);
        }
        const meta = this.animMeta.get("ranger_run");
        const cycleSec = meta?.cycleSeconds ?? 0.65;
        const stride = meta?.strideHeights ?? 1.6;
        const rate = import_phaser2.default.Math.Clamp(PLAYER_SPEED * cycleSec / (stride * 86), 0.75, 1.85);
        this.player.anims.timeScale = rate;
        this.footstepTimer -= dt;
        if (this.footstepTimer <= 0) {
          this.footstepTimer = 0.32;
          this.audio.play("step", { volume: 0.22, jitter: 0.12 });
        }
      } else {
        body.setVelocity(0, 0);
        if (this.playerAnim !== "ranger_idle") {
          this.playerAnim = "ranger_idle";
          this.applyAnimToSprite(this.player, "ranger_idle", true);
          this.player.anims.timeScale = 1;
        }
      }
      this.player.setDepth(this.player.y);
      let best = null;
      let bestDist = 98;
      for (const tv of this.tasks.values()) {
        const d = import_phaser2.default.Math.Distance.Between(this.player.x, this.player.y, tv.task.x, tv.task.y);
        if (d < bestDist) {
          bestDist = d;
          best = tv;
        }
      }
      this.nearestTask = best;
      if (best) {
        const label = best.task.kind === "food" ? "Inspect Factory Batch (E)" : best.task.kind === "forestry" ? "Survey Forest Plot (E)" : "Review Civic Charter (E)";
        this.hud.setInteractPrompt(label);
      } else {
        this.hud.setInteractPrompt(null);
      }
    }
    openInspection(tv) {
      this.moveTarget = null;
      this.audio.play("paper", { volume: 0.65 });
      this.hud.openTaskModal(tv.task);
    }
    updateTasks(dt) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0 && this.tasks.size < 4) {
        const kinds = ["food", "forestry", "civic"];
        const activeKinds = new Set(Array.from(this.tasks.values()).map((t) => t.task.kind));
        const missing = kinds.filter((k) => !activeKinds.has(k));
        const pick = missing.length > 0 ? import_phaser2.default.Utils.Array.GetRandom(missing) : import_phaser2.default.Utils.Array.GetRandom(kinds);
        this.spawnTaskOfKind(pick);
        this.spawnTimer = 6.2;
      }
      const expired = [];
      for (const tv of this.tasks.values()) {
        tv.task.timeRemaining -= dt;
        const ratio = import_phaser2.default.Math.Clamp(tv.task.timeRemaining / tv.task.maxTime, 0, 1);
        tv.barFill.width = Math.max(0, 56 * ratio);
        tv.barFill.fillColor = ratio < 0.3 ? 12071463 : ratio < 0.55 ? 14262339 : 2914891;
        const pulse = 1 + Math.sin(this.time.now * 6e-3) * 0.08;
        tv.ring.setScale(pulse);
        if (tv.task.timeRemaining <= 0) {
          expired.push(tv);
        }
      }
      for (const tv of expired) {
        this.handleTaskExpired(tv);
      }
    }
    handleTaskExpired(tv) {
      const kind = tv.task.kind;
      this.audio.play("alert", { volume: 0.72 });
      this.cameras.main.shake(160, 5e-3);
      if (kind === "food") {
        this.metrics.health = Math.max(0, this.metrics.health - 15);
        this.metrics.trust = Math.max(0, this.metrics.trust - 10);
        this.hud.showToast("ALERT! Uninspected factory batch shipped\u2014Public Health dropped!", true, 3800);
      } else if (kind === "forestry") {
        this.metrics.forestry = Math.max(0, this.metrics.forestry - 15);
        this.metrics.trust = Math.max(0, this.metrics.trust - 10);
        this.spawnRunoffSlick();
        this.hud.showToast("ALERT! Unzoned timber plot triggered river runoff!", true, 3800);
      } else {
        this.metrics.civic = Math.max(0, this.metrics.civic - 15);
        this.metrics.trust = Math.max(0, this.metrics.trust - 12);
        this.hud.showToast("ALERT! Industrial baron lawsuit stalled Town Hall reform!", true, 3800);
      }
      this.removeTaskVisual(tv.task.uid);
      this.checkWinLoss();
    }
    spawnTaskOfKind(kind) {
      const spots = kind === "food" ? FOOD_SPOTS : kind === "forestry" ? FORESTRY_SPOTS : CIVIC_SPOTS;
      const occupied = Array.from(this.tasks.values()).map((t) => `${t.task.x},${t.task.y}`);
      const free = spots.filter((s) => !occupied.includes(`${s.x},${s.y}`));
      if (free.length === 0) return;
      const spot = import_phaser2.default.Utils.Array.GetRandom(free);
      const caseData = this.drawCase(kind);
      const maxTime = 42;
      const uid = `task_${++this.taskCounter}`;
      const task = {
        uid,
        kind,
        x: spot.x,
        y: spot.y,
        caseData,
        timeRemaining: maxTime,
        maxTime,
        resolved: false
      };
      const texKey = kind === "food" ? "crate_batch" : kind === "forestry" ? "forest_plot" : "charter_podium";
      const ringColor = kind === "food" ? 13126444 : kind === "forestry" ? 2914891 : 2513285;
      const tagText = kind === "food" ? "FOOD" : kind === "forestry" ? "PARK" : "CIVIC";
      const ring = this.add.circle(spot.x, spot.y + 8, 36, ringColor, 0.22);
      ring.setStrokeStyle(3, ringColor, 0.9);
      ring.setDepth(spot.y - 20);
      const sprite = this.add.sprite(spot.x, spot.y, texKey);
      sprite.setScale(kind === "food" ? 0.26 : 0.28);
      sprite.setOrigin(0.5, 0.72);
      sprite.setDepth(spot.y);
      const barBg = this.add.rectangle(spot.x, spot.y - 46, 60, 8, 2235413, 0.85);
      barBg.setDepth(spot.y + 5);
      const barFill = this.add.rectangle(spot.x - 28, spot.y - 46, 56, 5, 2914891, 1).setOrigin(0, 0.5);
      barFill.setDepth(spot.y + 6);
      const badgeText = this.add.text(spot.x, spot.y - 60, tagText, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f6edd9",
        backgroundColor: "#1b3628",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5);
      badgeText.setDepth(spot.y + 7);
      this.tasks.set(uid, { task, sprite, ring, barBg, barFill, badgeText });
    }
    drawCase(kind) {
      if (kind === "food") {
        if (this.foodDeck.length === 0) this.foodDeck = import_phaser2.default.Utils.Array.Shuffle([...FOOD_CASES]);
        return this.foodDeck.pop();
      }
      if (kind === "forestry") {
        if (this.forestryDeck.length === 0) this.forestryDeck = import_phaser2.default.Utils.Array.Shuffle([...FORESTRY_CASES]);
        return this.forestryDeck.pop();
      }
      if (this.civicDeck.length === 0) this.civicDeck = import_phaser2.default.Utils.Array.Shuffle([...CIVIC_CASES]);
      return this.civicDeck.pop();
    }
    removeTaskVisual(uid) {
      const tv = this.tasks.get(uid);
      if (!tv) return;
      tv.sprite.destroy();
      tv.ring.destroy();
      tv.barBg.destroy();
      tv.barFill.destroy();
      tv.badgeText.destroy();
      this.tasks.delete(uid);
      if (this.nearestTask?.task.uid === uid) {
        this.nearestTask = null;
        this.hud.setInteractPrompt(null);
      }
    }
    // ===== FALLING TIMBER HAZARDS (EAST TIMBERLANDS) =====
    updateHazards(dt) {
      this.hazardTimer -= dt;
      if (this.hazardTimer <= 0 && this.hazards.length < 2) {
        this.hazardTimer = 5.4;
        const lane = import_phaser2.default.Utils.Array.GetRandom(TIMBER_LANES);
        const warn = this.add.circle(lane.x, lane.y, 44, 14262339, 0.28);
        warn.setStrokeStyle(3, 12071463, 0.9);
        warn.setDepth(lane.y - 30);
        this.hazards.push({
          x: lane.x,
          y: lane.y - 260,
          targetX: lane.x,
          targetY: lane.y,
          phase: "warn",
          timer: 1.15,
          warningCircle: warn,
          hitPlayer: false
        });
      }
      for (let i = this.hazards.length - 1; i >= 0; i--) {
        const h = this.hazards[i];
        if (h.phase === "warn") {
          h.timer -= dt;
          const pulse = 0.85 + Math.sin(this.time.now * 0.02) * 0.15;
          h.warningCircle.setScale(pulse);
          if (h.timer <= 0) {
            h.phase = "roll";
            h.timer = 1.4;
            h.logSprite = this.add.image(h.targetX, h.targetY - 180, "falling_log");
            h.logSprite.setScale(0.28);
            h.logSprite.setDepth(h.targetY + 10);
            this.audio.play("timber", { volume: 0.6 });
          }
        } else if (h.phase === "roll") {
          h.timer -= dt;
          if (h.logSprite) {
            if (h.logSprite.y < h.targetY) {
              h.logSprite.y = Math.min(h.targetY, h.logSprite.y + 580 * dt);
            } else {
              h.logSprite.x -= 95 * dt;
              h.logSprite.rotation -= 2.4 * dt;
            }
            h.logSprite.setDepth(h.logSprite.y);
            if (!h.hitPlayer && this.playerStunTimer <= 0 && import_phaser2.default.Math.Distance.Between(this.player.x, this.player.y, h.logSprite.x, h.logSprite.y) < 46) {
              h.hitPlayer = true;
              this.onPlayerHitByTimber(h.logSprite.x, h.logSprite.y);
            }
          }
          if (h.timer <= 0) {
            h.warningCircle.destroy();
            h.logSprite?.destroy();
            this.hazards.splice(i, 1);
          }
        }
      }
    }
    onPlayerHitByTimber(hx, hy) {
      this.playerStunTimer = 0.6;
      this.playerAnim = "ranger_hurt";
      this.applyAnimToSprite(this.player, "ranger_hurt", true);
      this.player.anims.timeScale = 1;
      const dx = this.player.x - hx;
      const dy = this.player.y - hy;
      const mag = Math.max(1, Math.hypot(dx, dy));
      this.player.body.setVelocity(dx / mag * 210, dy / mag * 210);
      this.audio.play("timber", { volume: 0.85 });
      this.cameras.main.shake(200, 8e-3);
      this.metrics.trust = Math.max(0, this.metrics.trust - 5);
      this.spawnFloatingText(this.player.x, this.player.y - 54, "TIMBER!", "#a9261d");
      this.hud.showToast("Watch out for falling timber on wilderness trails!", true, 2400);
      this.checkWinLoss();
    }
    // ===== INDUSTRIAL BARON PATROL NPCs =====
    updateBarons(dt) {
      for (const b of this.barons) {
        if (b.waitTimer > 0) {
          b.waitTimer -= dt;
          if (b.anim !== "baron_idle") {
            b.anim = "baron_idle";
            this.applyAnimToSprite(b.sprite, "baron_idle", true);
          }
          if (b.waitTimer <= 0) {
            b.targetX = b.homeX + import_phaser2.default.Math.Between(-110, 110);
            b.targetY = b.homeY + import_phaser2.default.Math.Between(-50, 55);
          }
        } else {
          const dx = b.targetX - b.sprite.x;
          const dy = b.targetY - b.sprite.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 10) {
            b.waitTimer = import_phaser2.default.Math.FloatBetween(1.4, 2.8);
          } else {
            const speed = 78;
            b.sprite.x += dx / dist * speed * dt;
            b.sprite.y += dy / dist * speed * dt;
            b.sprite.setFlipX(dx < -1);
            b.sprite.setDepth(b.sprite.y);
            if (b.anim !== "baron_walk") {
              b.anim = "baron_walk";
              this.applyAnimToSprite(b.sprite, "baron_walk", true);
            }
          }
        }
      }
    }
    spawnRunoffSlick() {
      if (this.runoffSlicks.length >= 6) return;
      const ry = import_phaser2.default.Math.Between(240, 960);
      const rx = 1010 + import_phaser2.default.Math.Between(-24, 24);
      const slick = this.add.ellipse(rx, ry, 58, 28, 7295784, 0.65);
      slick.setDepth(-85);
      this.runoffSlicks.push(slick);
    }
    clearOneRunoff() {
      const slick = this.runoffSlicks.pop();
      slick?.destroy();
    }
    updatePassiveBalance(dt) {
      this.passiveDrainTimer += dt;
      if (this.passiveDrainTimer >= 1) {
        this.passiveDrainTimer -= 1;
        const lowPillars = [this.metrics.health, this.metrics.forestry, this.metrics.civic].filter((v) => v < 35).length;
        if (lowPillars > 0) {
          this.metrics.trust = Math.max(0, this.metrics.trust - lowPillars * 1.4);
          this.checkWinLoss();
        }
      }
    }
    updateWayfinders() {
      const cam = this.cameras.main;
      const view = cam.worldView;
      const w = this.scale.width;
      const h = this.scale.height;
      const padX = 42;
      const padTop = 94;
      const padBottom = 74;
      let idx = 0;
      for (const tv of this.tasks.values()) {
        if (idx >= this.wayfinders.length) break;
        const inView = tv.task.x >= view.x + 28 && tv.task.x <= view.right - 28 && tv.task.y >= view.y + 28 && tv.task.y <= view.bottom - 28;
        if (inView) continue;
        const wf = this.wayfinders[idx++];
        const cx = view.centerX;
        const cy = view.centerY;
        const angle = Math.atan2(tv.task.y - cy, tv.task.x - cx);
        const halfW = w / 2 - padX;
        const halfH = (h - padTop - padBottom) / 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const tx = Math.abs(cos) > 1e-3 ? halfW / Math.abs(cos) : 9999;
        const ty = Math.abs(sin) > 1e-3 ? halfH / Math.abs(sin) : 9999;
        const t = Math.min(tx, ty);
        const sx = w / 2 + cos * t;
        const sy = padTop + halfH + sin * t;
        const strokeCol = tv.task.kind === "food" ? 12075560 : tv.task.kind === "forestry" ? 2255674 : 2513285;
        const glyph = tv.task.kind === "food" ? "F" : tv.task.kind === "forestry" ? "P" : "C";
        wf.container.setPosition(sx, sy);
        wf.bg.setStrokeStyle(3, strokeCol);
        wf.label.setText(glyph);
        wf.container.setVisible(true);
      }
      for (let i = idx; i < this.wayfinders.length; i++) {
        this.wayfinders[i].container.setVisible(false);
      }
    }
    spawnConfetti(x, y) {
      const colors = [2914891, 14262339, 12075560, 16182745, 2513285];
      for (let i = 0; i < 18; i++) {
        const rect = this.add.rectangle(x, y - 20, 8, 5, colors[i % colors.length]);
        rect.setDepth(1e3);
        const angle = import_phaser2.default.Math.FloatBetween(0, Math.PI * 2);
        const dist = import_phaser2.default.Math.FloatBetween(36, 98);
        this.tweens.add({
          targets: rect,
          x: x + Math.cos(angle) * dist,
          y: y - 20 + Math.sin(angle) * dist - 18,
          angle: import_phaser2.default.Math.Between(-240, 240),
          alpha: 0,
          duration: import_phaser2.default.Math.Between(520, 820),
          ease: "Cubic.easeOut",
          onComplete: () => rect.destroy()
        });
      }
    }
    spawnFloatingText(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color,
        stroke: "#f6edd9",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(1001);
      this.tweens.add({
        targets: t,
        y: y - 42,
        alpha: 0,
        duration: 950,
        ease: "Cubic.easeOut",
        onComplete: () => t.destroy()
      });
    }
    checkWinLoss() {
      if (this.screen !== "playing") return;
      if (this.reformsCompleted >= REFORMS_TARGET) {
        this.screen = "gameover";
        this.victory = true;
        this.endReason = "";
        this.audio.play("victory", { volume: 0.85 });
        this.hud.setInteractPrompt(null);
        this.hud.renderState(this.getSnapshot());
        return;
      }
      if (this.metrics.trust <= 0) {
        this.triggerLoss("Public Trust collapsed\u2014voters petitioned for an Electoral Recall!");
      } else if (this.metrics.health <= 0) {
        this.triggerLoss("Unchecked adulterated food & medicines sparked a Public Health crisis!");
      } else if (this.metrics.forestry <= 0) {
        this.triggerLoss("Industrial runoff and reckless clear-cutting devastated the valley watershed!");
      } else if (this.metrics.civic <= 0) {
        this.triggerLoss("Industrial barons defeated civic reforms and forced your office into recall!");
      }
    }
    triggerLoss(reason) {
      this.screen = "gameover";
      this.victory = false;
      this.endReason = reason;
      this.audio.play("error", { volume: 0.85 });
      this.hud.setInteractPrompt(null);
      this.hud.renderState(this.getSnapshot());
    }
    getSnapshot() {
      return {
        screen: this.screen,
        score: this.score,
        reformsCompleted: this.reformsCompleted,
        reformsTarget: REFORMS_TARGET,
        correctDecisions: this.correctDecisions,
        mistakes: this.mistakes,
        victory: this.victory,
        endReason: this.endReason,
        metrics: { ...this.metrics },
        activeTaskCount: this.tasks.size,
        modalOpen: this.hud ? this.hud.isModalOpen() : false,
        lives: Math.max(0, Math.ceil(this.metrics.trust / 25)),
        player: {
          x: Math.round(this.player?.x ?? 0),
          y: Math.round(this.player?.y ?? 0),
          stunned: this.playerStunTimer > 0
        }
      };
    }
    syncWindowState() {
      if (window.game) {
        window.game.state = this.getSnapshot();
      }
    }
  };

  // src/ui/HudOverlay.ts
  var HudOverlay = class {
    cb;
    titleOverlay;
    btnStart;
    controlsCopy;
    hudTop;
    hudBottom;
    valHealth;
    valForestry;
    valCivic;
    valTrust;
    barHealth;
    barForestry;
    barCivic;
    barTrust;
    valStamps;
    valScore;
    btnMute;
    toastBanner;
    interactPrompt;
    policyModal;
    modalDistrict;
    modalTitle;
    modalEvidence;
    modalActions;
    modalClose;
    inkStampFx;
    endOverlay;
    endKicker;
    endTitle;
    endSummary;
    endStats;
    btnRestart;
    toastTimer = null;
    stampTimer = null;
    modalLocked = false;
    activeTaskUid = null;
    constructor(cb) {
      this.cb = cb;
      this.titleOverlay = this.el("title-overlay");
      this.btnStart = this.el("btn-start");
      this.controlsCopy = this.el("controls-copy");
      this.hudTop = this.el("hud-top");
      this.hudBottom = this.el("hud-bottom");
      this.valHealth = this.el("val-health");
      this.valForestry = this.el("val-forestry");
      this.valCivic = this.el("val-civic");
      this.valTrust = this.el("val-trust");
      this.barHealth = this.el("bar-health");
      this.barForestry = this.el("bar-forestry");
      this.barCivic = this.el("bar-civic");
      this.barTrust = this.el("bar-trust");
      this.valStamps = this.el("val-stamps");
      this.valScore = this.el("val-score");
      this.btnMute = this.el("btn-mute");
      this.toastBanner = this.el("toast-banner");
      this.interactPrompt = this.el("interact-prompt");
      this.policyModal = this.el("policy-modal");
      this.modalDistrict = this.el("modal-district");
      this.modalTitle = this.el("modal-title");
      this.modalEvidence = this.el("modal-evidence");
      this.modalActions = this.el("modal-actions");
      this.modalClose = this.el("modal-close");
      this.inkStampFx = this.el("ink-stamp-fx");
      this.endOverlay = this.el("end-overlay");
      this.endKicker = this.el("end-kicker");
      this.endTitle = this.el("end-title");
      this.endSummary = this.el("end-summary");
      this.endStats = this.el("end-stats");
      this.btnRestart = this.el("btn-restart");
      this.updateDeviceCopy();
      this.bindEvents();
    }
    el(id) {
      const node = document.getElementById(id);
      if (!node) throw new Error(`Missing DOM element #${id}`);
      return node;
    }
    updateDeviceCopy() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)")?.matches;
      if (isCoarse) {
        this.controlsCopy.innerHTML = "<strong>Controls:</strong> <strong>Tap ground</strong> to patrol trails and <strong>tap glowing markers</strong> (or the bottom prompt) to inspect. Complete <strong>10 reforms</strong> before Public Trust collapses!";
      }
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        if (this.btnStart.disabled) return;
        this.cb.onStart();
      });
      this.btnRestart.addEventListener("click", () => {
        this.cb.onRestart();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.cb.onToggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
      });
      this.interactPrompt.addEventListener("click", () => {
        this.cb.onInteractClick();
      });
      this.modalClose.addEventListener("click", () => {
        if (this.modalLocked) return;
        this.hideModal();
        this.cb.onModalClose();
      });
    }
    setReady(ready) {
      this.btnStart.disabled = !ready;
      this.btnStart.textContent = ready ? "START PATROL" : "LOADING PATROL...";
    }
    syncMuteLabel(muted) {
      this.btnMute.textContent = muted ? "MUTE" : "SFX";
    }
    renderState(snap) {
      if (snap.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.hudTop.classList.add("hidden");
        this.hudBottom.classList.add("hidden");
        this.endOverlay.classList.add("hidden");
        this.hideModal();
        return;
      }
      this.titleOverlay.classList.add("hidden");
      if (snap.screen === "gameover") {
        this.hudTop.classList.remove("hidden");
        this.hudBottom.classList.add("hidden");
        this.hideModal();
        this.showEndScreen(snap);
        return;
      }
      this.endOverlay.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.hudBottom.classList.remove("hidden");
      this.setMeter(this.barHealth, this.valHealth, snap.metrics.health);
      this.setMeter(this.barForestry, this.valForestry, snap.metrics.forestry);
      this.setMeter(this.barCivic, this.valCivic, snap.metrics.civic);
      this.setMeter(this.barTrust, this.valTrust, snap.metrics.trust);
      this.valStamps.textContent = `Reforms: ${snap.reformsCompleted} / ${snap.reformsTarget}`;
      this.valScore.textContent = `Score: ${snap.score}`;
    }
    setMeter(bar, label, value) {
      const pct = Math.max(0, Math.min(100, Math.round(value)));
      bar.style.width = `${pct}%`;
      label.textContent = `${pct}%`;
      if (pct <= 30) {
        bar.classList.add("fill-danger");
      } else {
        bar.classList.remove("fill-danger");
      }
    }
    setInteractPrompt(text) {
      if (!text) {
        this.interactPrompt.classList.add("hidden");
      } else {
        this.interactPrompt.textContent = text;
        this.interactPrompt.classList.remove("hidden");
      }
    }
    showToast(message, isAlert = false, durationMs = 3400) {
      this.toastBanner.textContent = message;
      this.toastBanner.classList.toggle("alert", isAlert);
      this.toastBanner.classList.add("visible");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("visible");
        this.toastTimer = null;
      }, durationMs);
    }
    openTaskModal(task) {
      this.activeTaskUid = task.uid;
      this.modalLocked = false;
      this.inkStampFx.classList.remove("show", "stamp-red");
      this.modalActions.innerHTML = "";
      if (task.kind === "food") {
        const c = task.caseData;
        this.modalDistrict.textContent = "1906 PURE FOOD & DRUG INSPECTION";
        this.modalTitle.textContent = c.productName;
        this.modalEvidence.innerHTML = `
        <div class="evidence-row"><span class="evidence-label">Producer:</span> ${c.producer}</div>
        <div class="evidence-row"><span class="evidence-label">Package Label Claims:</span> ${c.labelClaim}</div>
        <div class="evidence-row"><span class="evidence-label">Chemist Lab Analysis:</span> ${c.labResult}</div>
      `;
        this.addChoiceButton("STAMP APPROVED", "approve", "btn-green");
        this.addChoiceButton("STAMP CONDEMNED", "condemn", "btn-red");
      } else if (task.kind === "forestry") {
        const c = task.caseData;
        this.modalDistrict.textContent = "U.S. FORESTRY & PARK SURVEY";
        this.modalTitle.textContent = c.parcelName;
        this.modalEvidence.innerHTML = `
        <div class="evidence-row"><span class="evidence-label">Terrain Survey:</span> ${c.terrain}</div>
        <div class="evidence-row"><span class="evidence-label">Watershed Report:</span> ${c.hydrology}</div>
      `;
        this.addChoiceButton("PROTECTED WATERSHED", "watershed", "btn-green");
        this.addChoiceButton("MANAGED TIMBER", "timber", "btn-ochre");
      } else {
        const c = task.caseData;
        this.modalDistrict.textContent = "TOWN HALL DIRECT-DEMOCRACY CHARTER";
        this.modalTitle.textContent = c.charterName;
        this.modalEvidence.innerHTML = `
        <div class="evidence-row"><span class="evidence-label">Citizen Petition:</span> ${c.scenario}</div>
        <div class="evidence-row"><span class="evidence-label">Action Required:</span> Certify the proper Progressive Era reform mechanism.</div>
      `;
        this.addChoiceButton("INITIATIVE", "initiative", "btn-blue");
        this.addChoiceButton("REFERENDUM", "referendum", "btn-green");
        this.addChoiceButton("RECALL", "recall", "btn-red");
      }
      this.policyModal.classList.remove("hidden");
    }
    addChoiceButton(label, value, cls) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `stamp-btn ${cls}`;
      btn.textContent = label;
      btn.addEventListener("click", () => {
        if (this.modalLocked || !this.activeTaskUid) return;
        this.modalLocked = true;
        this.cb.onModalChoice(this.activeTaskUid, value);
      });
      this.modalActions.appendChild(btn);
    }
    showStampAndClose(stampText, isRed, onDone) {
      this.inkStampFx.textContent = stampText;
      this.inkStampFx.classList.toggle("stamp-red", isRed);
      this.inkStampFx.classList.add("show");
      if (this.stampTimer !== null) window.clearTimeout(this.stampTimer);
      this.stampTimer = window.setTimeout(() => {
        this.hideModal();
        this.stampTimer = null;
        onDone();
      }, 620);
    }
    hideModal() {
      this.policyModal.classList.add("hidden");
      this.inkStampFx.classList.remove("show", "stamp-red");
      this.modalLocked = false;
      this.activeTaskUid = null;
    }
    isModalOpen() {
      return !this.policyModal.classList.contains("hidden");
    }
    showEndScreen(snap) {
      if (snap.victory) {
        this.endKicker.textContent = "NATIONAL REFORM SERVICE \u2022 COMMENDATION";
        this.endTitle.textContent = "PROGRESSIVE TRIUMPH!";
        this.endSummary.textContent = "Your vigilant inspections, watershed preservation, and direct-democracy charters curbed industrial trusts and safeguarded the valley.";
      } else {
        this.endKicker.textContent = "THE VALLEY GAZETTE \u2022 SPECIAL EDITION";
        this.endTitle.textContent = "ELECTORAL RECALL!";
        this.endSummary.textContent = snap.endReason || "Public outcry overwhelmed the reform office.";
      }
      this.endStats.innerHTML = `
      <div class="stat-chip">Final Score: ${snap.score}</div>
      <div class="stat-chip">Reforms Enacted: ${snap.reformsCompleted} / ${snap.reformsTarget}</div>
      <div class="stat-chip">Public Health: ${Math.round(snap.metrics.health)}%</div>
      <div class="stat-chip">Forestry &amp; Parks: ${Math.round(snap.metrics.forestry)}%</div>
      <div class="stat-chip">Civic Reform: ${Math.round(snap.metrics.civic)}%</div>
      <div class="stat-chip">Accuracy: ${snap.correctDecisions} right / ${snap.mistakes} missed</div>
    `;
      this.endOverlay.classList.remove("hidden");
    }
  };

  // src/main.ts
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
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser3.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser3.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function boot() {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    const audio = new GameAudio();
    let phaserGame = null;
    const getActiveScene = () => {
      const s = phaserGame?.registry.get("activeScene");
      return s ?? null;
    };
    const hud = new HudOverlay({
      onStart: () => getActiveScene()?.startPlay(),
      onRestart: () => getActiveScene()?.restartRun(),
      onToggleMute: () => audio.toggleMute(),
      onInteractClick: () => getActiveScene()?.interactNearest(),
      onModalChoice: (uid, choice) => getActiveScene()?.handleModalChoice(uid, choice),
      onModalClose: () => getActiveScene()?.handleModalClosed()
    });
    const config = {
      type: import_phaser3.default.WEBGL,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b3628",
      scale: {
        mode: import_phaser3.default.Scale.RESIZE,
        autoCenter: import_phaser3.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      physics: {
        default: "arcade",
        arcade: {
          gravity: { x: 0, y: 0 },
          debug: false
        }
      },
      callbacks: {
        postBoot: (game) => {
          enableTileSpriteHardwareRepeat(game);
          const canvas = game.canvas;
          canvas?.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      },
      scene: [BootScene, GameScene]
    };
    phaserGame = new import_phaser3.default.Game(config);
    phaserGame.registry.set("audio", audio);
    phaserGame.registry.set("hud", hud);
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTd0MmlJTy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9Cb290U2NlbmUudHMiLCAiLi4vc3JjL3NjZW5lcy9HYW1lU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvY2FzZXMudHMiLCAiLi4vc3JjL3VpL0h1ZE92ZXJsYXkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBCb290U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Cb290U2NlbmUnO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcbmltcG9ydCB7IEh1ZE92ZXJsYXkgfSBmcm9tICcuL3VpL0h1ZE92ZXJsYXknO1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyBhbnkpPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgbGV0IHBoYXNlckdhbWU6IFBoYXNlci5HYW1lIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3QgZ2V0QWN0aXZlU2NlbmUgPSAoKTogR2FtZVNjZW5lIHwgbnVsbCA9PiB7XG4gICAgY29uc3QgcyA9IHBoYXNlckdhbWU/LnJlZ2lzdHJ5LmdldCgnYWN0aXZlU2NlbmUnKSBhcyBHYW1lU2NlbmUgfCB1bmRlZmluZWQ7XG4gICAgcmV0dXJuIHMgPz8gbnVsbDtcbiAgfTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkT3ZlcmxheSh7XG4gICAgb25TdGFydDogKCkgPT4gZ2V0QWN0aXZlU2NlbmUoKT8uc3RhcnRQbGF5KCksXG4gICAgb25SZXN0YXJ0OiAoKSA9PiBnZXRBY3RpdmVTY2VuZSgpPy5yZXN0YXJ0UnVuKCksXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiBhdWRpby50b2dnbGVNdXRlKCksXG4gICAgb25JbnRlcmFjdENsaWNrOiAoKSA9PiBnZXRBY3RpdmVTY2VuZSgpPy5pbnRlcmFjdE5lYXJlc3QoKSxcbiAgICBvbk1vZGFsQ2hvaWNlOiAodWlkLCBjaG9pY2UpID0+IGdldEFjdGl2ZVNjZW5lKCk/LmhhbmRsZU1vZGFsQ2hvaWNlKHVpZCwgY2hvaWNlKSxcbiAgICBvbk1vZGFsQ2xvc2U6ICgpID0+IGdldEFjdGl2ZVNjZW5lKCk/LmhhbmRsZU1vZGFsQ2xvc2VkKCksXG4gIH0pO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuV0VCR0wsXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWIzNjI4JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHBoeXNpY3M6IHtcbiAgICAgIGRlZmF1bHQ6ICdhcmNhZGUnLFxuICAgICAgYXJjYWRlOiB7XG4gICAgICAgIGdyYXZpdHk6IHsgeDogMCwgeTogMCB9LFxuICAgICAgICBkZWJ1ZzogZmFsc2UsXG4gICAgICB9LFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGdhbWU6IFBoYXNlci5HYW1lKSA9PiB7XG4gICAgICAgIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lKTtcbiAgICAgICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgICAgIGNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICBzY2VuZTogW0Jvb3RTY2VuZSwgR2FtZVNjZW5lXSxcbiAgfTtcblxuICBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG4gIHBoYXNlckdhbWUucmVnaXN0cnkuc2V0KCdhdWRpbycsIGF1ZGlvKTtcbiAgcGhhc2VyR2FtZS5yZWdpc3RyeS5zZXQoJ2h1ZCcsIGh1ZCk7XG59XG5cbmJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9yZWZvcm0ubXAzJyxcbiAgc3RhbXA6ICdhc3NldHMvYXVkaW8vc2Z4X3N0YW1wLndhdicsXG4gIHBhcGVyOiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXBlci53YXYnLFxuICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgdGltYmVyOiAnYXNzZXRzL2F1ZGlvL3NmeF90aW1iZXIud2F2JyxcbiAgc3RlcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RlcC53YXYnLFxuICBzdWNjZXNzOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdWNjZXNzLndhdicsXG4gIGVycm9yOiAnYXNzZXRzL2F1ZGlvL3NmeF9lcnJvci53YXYnLFxuICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAncmFuZ2VyX29mX3JlZm9ybV9tdXRlJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRpbmdQcm9taXNlKSB7XG4gICAgICB0aGlzLmxvYWRpbmdQcm9taXNlID0gdGhpcy5tZ3IubG9hZChUUkFDS1MpLnRoZW4oKCkgPT4ge1xuICAgICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA0MDAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAodGhpcy5sb2FkZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDMwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheShrZXk6IGtleW9mIHR5cGVvZiBUUkFDS1MsIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgcmF0ZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tZ3IucGxheVNmeChrZXksIG9wdHMpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbmV4dCA9IHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbmV4dDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5cbmV4cG9ydCBjb25zdCBBTklNX0tFWVMgPSBbXG4gICdyYW5nZXJfaWRsZScsXG4gICdyYW5nZXJfcnVuJyxcbiAgJ3Jhbmdlcl9zdGFtcCcsXG4gICdyYW5nZXJfaHVydCcsXG4gICdiYXJvbl9pZGxlJyxcbiAgJ2Jhcm9uX3dhbGsnLFxuXSBhcyBjb25zdDtcblxuZXhwb3J0IHR5cGUgQW5pbUtleSA9ICh0eXBlb2YgQU5JTV9LRVlTKVtudW1iZXJdO1xuXG5leHBvcnQgY2xhc3MgQm9vdFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdCb290U2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgLy8gTG9hZCBzdGF0aWMgZW52aXJvbm1lbnQgJiBwcm9wIHRleHR1cmVzXG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ190ZXJyYWluJywgJ2Fzc2V0cy9iZ190ZXJyYWluLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZmFjdG9yeV9idWlsZGluZycsICdhc3NldHMvZmFjdG9yeV9idWlsZGluZy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Rvd25faGFsbCcsICdhc3NldHMvdG93bl9oYWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGluZV90cmVlJywgJ2Fzc2V0cy9waW5lX3RyZWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjcmF0ZV9iYXRjaCcsICdhc3NldHMvY3JhdGVfYmF0Y2gucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmb3Jlc3RfcGxvdCcsICdhc3NldHMvZm9yZXN0X3Bsb3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmYWxsaW5nX2xvZycsICdhc3NldHMvZmFsbGluZ19sb2cucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaGFydGVyX3BvZGl1bScsICdhc3NldHMvY2hhcnRlcl9wb2RpdW0ucG5nJyk7XG5cbiAgICAvLyBMb2FkIGFuaW1hdGVkIGNoYXJhY3RlciBzcHJpdGUgcGFja3NcbiAgICBmb3IgKGNvbnN0IGFuaW0gb2YgQU5JTV9LRVlTKSB7XG4gICAgICB0aGlzLmxvYWQucGFjayhgJHthbmltfV9wYWNrYCwgYGFzc2V0cy8ke2FuaW19L3BhY2suanNvbmApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gU2V0IFJFUEVBVCB3cmFwIG1vZGUgb24gc2VhbWxlc3MgdGVycmFpbiB0aWxlIHNvIGhhcmR3YXJlLXJlcGVhdCBVViB3b3JrcyB3aXRob3V0IHNlYW1zXG4gICAgY29uc3QgdGVycmFpblRleCA9IHRoaXMudGV4dHVyZXMuZ2V0KCdiZ190ZXJyYWluJyk7XG4gICAgaWYgKHRlcnJhaW5UZXg/LnNvdXJjZT8uWzBdPy5nbFRleHR1cmUpIHtcbiAgICAgIHRlcnJhaW5UZXguc291cmNlWzBdLmdsVGV4dHVyZS53cmFwUyA9IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQ7XG4gICAgICB0ZXJyYWluVGV4LnNvdXJjZVswXS5nbFRleHR1cmUud3JhcFQgPSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUO1xuICAgIH1cblxuICAgIHRoaXMuc2NlbmUuc3RhcnQoJ0dhbWVTY2VuZScpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgQ0lWSUNfQ0FTRVMsIEZPT0RfQ0FTRVMsIEZPUkVTVFJZX0NBU0VTIH0gZnJvbSAnLi4vZGF0YS9jYXNlcyc7XG5pbXBvcnQge1xuICBBY3RpdmVUYXNrLFxuICBDaXZpY0Nhc2UsXG4gIEZvb2RDYXNlLFxuICBGb3Jlc3RyeUNhc2UsXG4gIEdhbWVTY3JlZW4sXG4gIEdhbWVTbmFwc2hvdCxcbiAgUGlsbGFyTWV0cmljcyxcbiAgVGFza0tpbmQsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEh1ZE92ZXJsYXkgfSBmcm9tICcuLi91aS9IdWRPdmVybGF5JztcbmltcG9ydCB7IEFuaW1LZXkgfSBmcm9tICcuL0Jvb3RTY2VuZSc7XG5cbmludGVyZmFjZSBBbmltTWV0YSB7XG4gIG9yaWdpbjogW251bWJlciwgbnVtYmVyXTtcbiAgdGV4dHVyZVNpemU6IFtudW1iZXIsIG51bWJlcl07XG4gIGN5Y2xlU2Vjb25kcz86IG51bWJlcjtcbiAgc3RyaWRlSGVpZ2h0cz86IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFRhc2tWaXN1YWwge1xuICB0YXNrOiBBY3RpdmVUYXNrO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhckJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYXJGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgRmFsbGluZ0hhemFyZCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB0YXJnZXRYOiBudW1iZXI7XG4gIHRhcmdldFk6IG51bWJlcjtcbiAgcGhhc2U6ICd3YXJuJyB8ICdyb2xsJyB8ICdkb25lJztcbiAgdGltZXI6IG51bWJlcjtcbiAgd2FybmluZ0NpcmNsZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbG9nU3ByaXRlPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBoaXRQbGF5ZXI6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBCYXJvbk5wYyB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgaG9tZVg6IG51bWJlcjtcbiAgaG9tZVk6IG51bWJlcjtcbiAgdGFyZ2V0WDogbnVtYmVyO1xuICB0YXJnZXRZOiBudW1iZXI7XG4gIHdhaXRUaW1lcjogbnVtYmVyO1xuICBhbmltOiAnYmFyb25faWRsZScgfCAnYmFyb25fd2Fsayc7XG59XG5cbmludGVyZmFjZSBXYXlmaW5kZXJJdGVtIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5jb25zdCBXT1JMRF9XID0gMTkyMDtcbmNvbnN0IFdPUkxEX0ggPSAxMjgwO1xuY29uc3QgUExBWUVSX1NQRUVEID0gMjc1O1xuY29uc3QgUkVGT1JNU19UQVJHRVQgPSAxMDtcblxuY29uc3QgRk9PRF9TUE9UUzogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9PiA9IFtcbiAgeyB4OiAzNTAsIHk6IDQ1NSB9LFxuICB7IHg6IDQ2NSwgeTogNTA1IH0sXG4gIHsgeDogMzM1LCB5OiA3ODUgfSxcbiAgeyB4OiA0ODUsIHk6IDgyNSB9LFxuXTtcblxuY29uc3QgRk9SRVNUUllfU1BPVFM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSBbXG4gIHsgeDogMTE4NSwgeTogMjcwIH0sXG4gIHsgeDogMTQ3MCwgeTogMzE1IH0sXG4gIHsgeDogMTYyNSwgeTogNTQwIH0sXG4gIHsgeDogMTMyMCwgeTogNjM1IH0sXG4gIHsgeDogMTU4NSwgeTogODIwIH0sXG5dO1xuXG5jb25zdCBDSVZJQ19TUE9UUzogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9PiA9IFtcbiAgeyB4OiA4NjUsIHk6IDEwMzUgfSxcbiAgeyB4OiAxMDI1LCB5OiAxMDYwIH0sXG5dO1xuXG5jb25zdCBUSU1CRVJfTEFORVM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSBbXG4gIHsgeDogMTI1MCwgeTogNDIwIH0sXG4gIHsgeDogMTQ1MCwgeTogNDcwIH0sXG4gIHsgeDogMTUyMCwgeTogNjc1IH0sXG4gIHsgeDogMTM0MCwgeTogNzYwIH0sXG5dO1xuXG5leHBvcnQgY2xhc3MgR2FtZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBhdWRpbyE6IEdhbWVBdWRpbztcbiAgcHJpdmF0ZSBodWQhOiBIdWRPdmVybGF5O1xuXG4gIHByaXZhdGUgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgcmVmb3Jtc0NvbXBsZXRlZCA9IDA7XG4gIHByaXZhdGUgY29ycmVjdERlY2lzaW9ucyA9IDA7XG4gIHByaXZhdGUgbWlzdGFrZXMgPSAwO1xuICBwcml2YXRlIHZpY3RvcnkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbmRSZWFzb24gPSAnJztcbiAgcHJpdmF0ZSBtZXRyaWNzOiBQaWxsYXJNZXRyaWNzID0geyBoZWFsdGg6IDc4LCBmb3Jlc3RyeTogNzgsIGNpdmljOiA3OCwgdHJ1c3Q6IDg0IH07XG5cbiAgcHJpdmF0ZSBhbmltTWV0YSA9IG5ldyBNYXA8c3RyaW5nLCBBbmltTWV0YT4oKTtcblxuICBwcml2YXRlIHBsYXllciE6IFBoYXNlci5QaHlzaWNzLkFyY2FkZS5TcHJpdGU7XG4gIHByaXZhdGUgcGxheWVyQW5pbTogQW5pbUtleSA9ICdyYW5nZXJfaWRsZSc7XG4gIHByaXZhdGUgcGxheWVyQWN0aW9uTG9jayA9IDA7XG4gIHByaXZhdGUgcGxheWVyU3R1blRpbWVyID0gMDtcbiAgcHJpdmF0ZSBwbGF5ZXJCb2R5VyA9IDI0O1xuICBwcml2YXRlIHBsYXllckJvZHlIID0gMjY7XG4gIHByaXZhdGUgZm9vdHN0ZXBUaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSBtb3ZlVGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtb3ZlTWFya2VyITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgcHJpdmF0ZSBtb3ZlTWFya2VyQWxwaGEgPSAwO1xuXG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICB3OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgczogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBkOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHVwOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGRvd246IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgbGVmdDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICByaWdodDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNwYWNlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuXG4gIHByaXZhdGUgb2JzdGFjbGVzITogUGhhc2VyLlBoeXNpY3MuQXJjYWRlLlN0YXRpY0dyb3VwO1xuICBwcml2YXRlIHRhc2tzID0gbmV3IE1hcDxzdHJpbmcsIFRhc2tWaXN1YWw+KCk7XG4gIHByaXZhdGUgbmVhcmVzdFRhc2s6IFRhc2tWaXN1YWwgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0YXNrQ291bnRlciA9IDA7XG4gIHByaXZhdGUgc3Bhd25UaW1lciA9IDA7XG4gIHByaXZhdGUgaGF6YXJkVGltZXIgPSA0LjI7XG4gIHByaXZhdGUgcGFzc2l2ZURyYWluVGltZXIgPSAwO1xuXG4gIHByaXZhdGUgaGF6YXJkczogRmFsbGluZ0hhemFyZFtdID0gW107XG4gIHByaXZhdGUgYmFyb25zOiBCYXJvbk5wY1tdID0gW107XG4gIHByaXZhdGUgcnVub2ZmU2xpY2tzOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZVtdID0gW107XG4gIHByaXZhdGUgd2F5ZmluZGVyczogV2F5ZmluZGVySXRlbVtdID0gW107XG5cbiAgcHJpdmF0ZSBmb29kRGVjazogRm9vZENhc2VbXSA9IFtdO1xuICBwcml2YXRlIGZvcmVzdHJ5RGVjazogRm9yZXN0cnlDYXNlW10gPSBbXTtcbiAgcHJpdmF0ZSBjaXZpY0RlY2s6IENpdmljQ2FzZVtdID0gW107XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnR2FtZVNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3RpdGxlJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMucmVmb3Jtc0NvbXBsZXRlZCA9IDA7XG4gICAgdGhpcy5jb3JyZWN0RGVjaXNpb25zID0gMDtcbiAgICB0aGlzLm1pc3Rha2VzID0gMDtcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9ICcnO1xuICAgIHRoaXMubWV0cmljcyA9IHsgaGVhbHRoOiA3OCwgZm9yZXN0cnk6IDc4LCBjaXZpYzogNzgsIHRydXN0OiA4NCB9O1xuICAgIHRoaXMucGxheWVyQW5pbSA9ICdyYW5nZXJfaWRsZSc7XG4gICAgdGhpcy5wbGF5ZXJBY3Rpb25Mb2NrID0gMDtcbiAgICB0aGlzLnBsYXllclN0dW5UaW1lciA9IDA7XG4gICAgdGhpcy5mb290c3RlcFRpbWVyID0gMDtcbiAgICB0aGlzLm1vdmVUYXJnZXQgPSBudWxsO1xuICAgIHRoaXMubW92ZU1hcmtlckFscGhhID0gMDtcbiAgICB0aGlzLnRhc2tzLmNsZWFyKCk7XG4gICAgdGhpcy5uZWFyZXN0VGFzayA9IG51bGw7XG4gICAgdGhpcy50YXNrQ291bnRlciA9IDA7XG4gICAgdGhpcy5zcGF3blRpbWVyID0gMDtcbiAgICB0aGlzLmhhemFyZFRpbWVyID0gNC41O1xuICAgIHRoaXMucGFzc2l2ZURyYWluVGltZXIgPSAwO1xuICAgIHRoaXMuaGF6YXJkcyA9IFtdO1xuICAgIHRoaXMuYmFyb25zID0gW107XG4gICAgdGhpcy5ydW5vZmZTbGlja3MgPSBbXTtcbiAgICB0aGlzLndheWZpbmRlcnMgPSBbXTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpbyA9IHRoaXMucmVnaXN0cnkuZ2V0KCdhdWRpbycpIGFzIEdhbWVBdWRpbztcbiAgICB0aGlzLmh1ZCA9IHRoaXMucmVnaXN0cnkuZ2V0KCdodWQnKSBhcyBIdWRPdmVybGF5O1xuXG4gICAgdGhpcy5sb2FkQW5pbU1ldGFkYXRhKCk7XG4gICAgdGhpcy5yZXNldENhc2VEZWNrcygpO1xuICAgIHRoaXMuYnVpbGRXb3JsZCgpO1xuICAgIHRoaXMuYnVpbGRQbGF5ZXIoKTtcbiAgICB0aGlzLmJ1aWxkQmFyb25zKCk7XG4gICAgdGhpcy5idWlsZFdheWZpbmRlcnMoKTtcbiAgICB0aGlzLnNldHVwSW5wdXRzKCk7XG4gICAgdGhpcy5zZXR1cENhbWVyYUFuZFJlc2l6ZSgpO1xuXG4gICAgLy8gUmVnaXN0ZXIgY2FsbGJhY2tzIG9uIEhVRFxuICAgIHRoaXMucmVnaXN0cnkuc2V0KCdhY3RpdmVTY2VuZScsIHRoaXMpO1xuICAgIHRoaXMuaHVkLnNldFJlYWR5KHRydWUpO1xuICAgIHRoaXMuaHVkLnN5bmNNdXRlTGFiZWwodGhpcy5hdWRpby5pc011dGVkKCkpO1xuICAgIHRoaXMuaHVkLnJlbmRlclN0YXRlKHRoaXMuZ2V0U25hcHNob3QoKSk7XG5cbiAgICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGVcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB0aGlzLmdldFNuYXBzaG90KCksXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHRoaXMuc2ltU3RlcChzZWNvbmRzKSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICByZXN1bWU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBzdGFydE5ld1J1bjogKCkgPT4gdGhpcy5zdGFydFBsYXkoKSxcbiAgICB9O1xuXG4gICAgLy8gU3Bhd24gMSBpbml0aWFsIHByZXZpZXcgdGFzayBpbiBlYWNoIGRpc3RyaWN0IHNvIHRoZSBsaXZlIHdvcmxkIGJlaGluZCB0aXRsZSBsb29rcyBhbGl2ZVxuICAgIHRoaXMuc3Bhd25UYXNrT2ZLaW5kKCdmb29kJyk7XG4gICAgdGhpcy5zcGF3blRhc2tPZktpbmQoJ2ZvcmVzdHJ5Jyk7XG4gICAgdGhpcy5zcGF3blRhc2tPZktpbmQoJ2NpdmljJyk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKFBoYXNlci5TY2VuZXMuRXZlbnRzLlNIVVRET1dOLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRBbmltTWV0YWRhdGEoKTogdm9pZCB7XG4gICAgY29uc3Qga2V5czogQW5pbUtleVtdID0gW1xuICAgICAgJ3Jhbmdlcl9pZGxlJyxcbiAgICAgICdyYW5nZXJfcnVuJyxcbiAgICAgICdyYW5nZXJfc3RhbXAnLFxuICAgICAgJ3Jhbmdlcl9odXJ0JyxcbiAgICAgICdiYXJvbl9pZGxlJyxcbiAgICAgICdiYXJvbl93YWxrJyxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgayBvZiBrZXlzKSB7XG4gICAgICBjb25zdCBqc29uID0gdGhpcy5jYWNoZS5qc29uLmdldChgJHtrfV9fYW5pbXNgKTtcbiAgICAgIGNvbnN0IG9yaWdpbjogW251bWJlciwgbnVtYmVyXSA9XG4gICAgICAgIEFycmF5LmlzQXJyYXkoanNvbj8ub3JpZ2luKSAmJiBqc29uLm9yaWdpbi5sZW5ndGggPT09IDIgPyBbanNvbi5vcmlnaW5bMF0sIGpzb24ub3JpZ2luWzFdXSA6IFswLjUsIDAuOTJdO1xuICAgICAgY29uc3QgdGV4dHVyZVNpemU6IFtudW1iZXIsIG51bWJlcl0gPVxuICAgICAgICBBcnJheS5pc0FycmF5KGpzb24/LnRleHR1cmVTaXplKSAmJiBqc29uLnRleHR1cmVTaXplLmxlbmd0aCA9PT0gMlxuICAgICAgICAgID8gW2pzb24udGV4dHVyZVNpemVbMF0sIGpzb24udGV4dHVyZVNpemVbMV1dXG4gICAgICAgICAgOiBbMTI4LCAxMjhdO1xuICAgICAgdGhpcy5hbmltTWV0YS5zZXQoaywge1xuICAgICAgICBvcmlnaW4sXG4gICAgICAgIHRleHR1cmVTaXplLFxuICAgICAgICBjeWNsZVNlY29uZHM6IHR5cGVvZiBqc29uPy5jeWNsZVNlY29uZHMgPT09ICdudW1iZXInID8ganNvbi5jeWNsZVNlY29uZHMgOiB1bmRlZmluZWQsXG4gICAgICAgIHN0cmlkZUhlaWdodHM6IHR5cGVvZiBqc29uPy5zdHJpZGVIZWlnaHRzID09PSAnbnVtYmVyJyA/IGpzb24uc3RyaWRlSGVpZ2h0cyA6IHVuZGVmaW5lZCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVzZXRDYXNlRGVja3MoKTogdm9pZCB7XG4gICAgdGhpcy5mb29kRGVjayA9IFBoYXNlci5VdGlscy5BcnJheS5TaHVmZmxlKFsuLi5GT09EX0NBU0VTXSk7XG4gICAgdGhpcy5mb3Jlc3RyeURlY2sgPSBQaGFzZXIuVXRpbHMuQXJyYXkuU2h1ZmZsZShbLi4uRk9SRVNUUllfQ0FTRVNdKTtcbiAgICB0aGlzLmNpdmljRGVjayA9IFBoYXNlci5VdGlscy5BcnJheS5TaHVmZmxlKFsuLi5DSVZJQ19DQVNFU10pO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdvcmxkKCk6IHZvaWQge1xuICAgIHRoaXMucGh5c2ljcy53b3JsZC5zZXRCb3VuZHMoNDgsIDQ4LCBXT1JMRF9XIC0gOTYsIFdPUkxEX0ggLSA5Nik7XG5cbiAgICAvLyBTZWFtbGVzcyBncm91bmQgVGlsZVNwcml0ZVxuICAgIGNvbnN0IGdyb3VuZCA9IHRoaXMuYWRkLnRpbGVTcHJpdGUoV09STERfVyAvIDIsIFdPUkxEX0ggLyAyLCBXT1JMRF9XLCBXT1JMRF9ILCAnYmdfdGVycmFpbicpO1xuICAgIGdyb3VuZC5zZXREZXB0aCgtMTAwKTtcblxuICAgIC8vIFJpdmVyICYgdHJhaWxzIGdyYXBoaWNzXG4gICAgY29uc3QgZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgZy5zZXREZXB0aCgtOTApO1xuXG4gICAgLy8gU3VubGl0IHdpbmRpbmcgbW91bnRhaW4gcml2ZXIgc2VwYXJhdGluZyBXZXN0IEZhY3RvcnkgZnJvbSBFYXN0IFdhdGVyc2hlZFxuICAgIGNvbnN0IHJpdmVyUG9pbnRzID0gW1xuICAgICAgeyB4OiA4ODAsIHk6IDAgfSxcbiAgICAgIHsgeDogOTIwLCB5OiAxODAgfSxcbiAgICAgIHsgeDogMTAyMCwgeTogMzYwIH0sXG4gICAgICB7IHg6IDEwNjAsIHk6IDU0MCB9LFxuICAgICAgeyB4OiAxMDEwLCB5OiA3MDAgfSxcbiAgICAgIHsgeDogMTEyMCwgeTogODYwIH0sXG4gICAgICB7IHg6IDEyNjAsIHk6IDEwNjAgfSxcbiAgICAgIHsgeDogMTM2MCwgeTogMTI4MCB9LFxuICAgIF07XG5cbiAgICAvLyBSaXZlcmJhbmsgd2FybSBzYW5kIGJvcmRlclxuICAgIGcubGluZVN0eWxlKDExMiwgMHhjN2E3NzQsIDAuODUpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8ocml2ZXJQb2ludHNbMF0ueCwgcml2ZXJQb2ludHNbMF0ueSk7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCByaXZlclBvaW50cy5sZW5ndGg7IGkrKykgZy5saW5lVG8ocml2ZXJQb2ludHNbaV0ueCwgcml2ZXJQb2ludHNbaV0ueSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBSaXZlciBtYWluIHR1cnF1b2lzZSB3YXRlclxuICAgIGcubGluZVN0eWxlKDg0LCAweDNiOGVhNSwgMC45NSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhyaXZlclBvaW50c1swXS54LCByaXZlclBvaW50c1swXS55KTtcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHJpdmVyUG9pbnRzLmxlbmd0aDsgaSsrKSBnLmxpbmVUbyhyaXZlclBvaW50c1tpXS54LCByaXZlclBvaW50c1tpXS55KTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIFJpdmVyIHN1bmxpdCBjZW50ZXIgaGlnaGxpZ2h0XG4gICAgZy5saW5lU3R5bGUoMjIsIDB4NzZjMGNmLCAwLjU1KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKHJpdmVyUG9pbnRzWzBdLnggLSA2LCByaXZlclBvaW50c1swXS55KTtcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHJpdmVyUG9pbnRzLmxlbmd0aDsgaSsrKSBnLmxpbmVUbyhyaXZlclBvaW50c1tpXS54IC0gNiwgcml2ZXJQb2ludHNbaV0ueSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBDb2JibGVzdG9uZSByb2FkIGluIEZhY3RvcnkgJiBUb3duIEhhbGwgZGlzdHJpY3RcbiAgICBnLmZpbGxTdHlsZSgweGI5OWQ3NywgMC44Mik7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoMjIwLCA0NDAsIDQ2MCwgNDUwLCAyNik7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoNjQwLCA4MjAsIDUyMCwgMzEwLCAyOCk7XG5cbiAgICAvLyBEaXJ0IHRyYWlscyBjb25uZWN0aW5nIGRpc3RyaWN0c1xuICAgIGcubGluZVN0eWxlKDU0LCAweGM5YWI3YiwgMC45KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKDUwMCwgNjIwKTtcbiAgICBnLmxpbmVUbygxMzIwLCA1NjApO1xuICAgIGcubGluZVRvKDE1NjAsIDQ2MCk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKDg2MCwgNjEwKTtcbiAgICBnLmxpbmVUbyg4NjAsIDk2MCk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKDEzMjAsIDU2MCk7XG4gICAgZy5saW5lVG8oMTU0MCwgODIwKTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIFdvb2RlbiBmb290YnJpZGdlcyBvdmVyIHRoZSByaXZlclxuICAgIHRoaXMuZHJhd0JyaWRnZShnLCAxMDIwLCA1NzUsIDEzNiwgNjgpO1xuICAgIHRoaXMuZHJhd0JyaWRnZShnLCAxMDg1LCA4NDUsIDEzNiwgNjQpO1xuXG4gICAgLy8gU3RhdGljIGNvbGxpc2lvbiBncm91cCBmb3IgYnVpbGRpbmdzICYgcGluZSBjbHVzdGVyc1xuICAgIHRoaXMub2JzdGFjbGVzID0gdGhpcy5waHlzaWNzLmFkZC5zdGF0aWNHcm91cCgpO1xuXG4gICAgLy8gRmFjdG9yeSBidWlsZGluZ3MgKFdlc3QgRGlzdHJpY3QpXG4gICAgdGhpcy5hZGRCdWlsZGluZ09ic3RhY2xlKDI1MCwgMzQwLCAnZmFjdG9yeV9idWlsZGluZycsIDAuNjIsIDE2NSwgOTUpO1xuICAgIHRoaXMuYWRkQnVpbGRpbmdPYnN0YWNsZSgyNDAsIDY3NSwgJ2ZhY3RvcnlfYnVpbGRpbmcnLCAwLjU4LCAxNTUsIDkwKTtcblxuICAgIC8vIFRvd24gSGFsbCAoU291dGgtQ2VudHJhbCBDaXZpYyBTcXVhcmUpXG4gICAgdGhpcy5hZGRCdWlsZGluZ09ic3RhY2xlKDkyMCwgOTE1LCAndG93bl9oYWxsJywgMC42NCwgMjEwLCAxMDUpO1xuXG4gICAgLy8gUGluZSB0cmVlIGdyb3ZlcyBmcmFtaW5nIHRoZSBOYXRpb25hbCBQYXJrIHZhbGxleVxuICAgIGNvbnN0IHBpbmVDb29yZHM6IEFycmF5PFtudW1iZXIsIG51bWJlciwgbnVtYmVyXT4gPSBbXG4gICAgICBbMTQwLCAxNDAsIDAuNDJdLFxuICAgICAgWzQ4MCwgMTcwLCAwLjQ0XSxcbiAgICAgIFs3NDAsIDE2NSwgMC40MF0sXG4gICAgICBbMTEzNSwgMTQ1LCAwLjQ1XSxcbiAgICAgIFsxMzkwLCAxNjUsIDAuNDZdLFxuICAgICAgWzE3MjAsIDE4MCwgMC40OF0sXG4gICAgICBbMTc4MCwgNDE1LCAwLjQ2XSxcbiAgICAgIFsxNzc1LCA2OTUsIDAuNDhdLFxuICAgICAgWzE3NDAsIDk5NSwgMC40Nl0sXG4gICAgICBbMTUyMCwgMTA5MCwgMC40NF0sXG4gICAgICBbMTM1LCAxMDYwLCAwLjQ0XSxcbiAgICAgIFs0NjAsIDExMTAsIDAuNDJdLFxuICAgICAgWzEyNjUsIDM0MCwgMC4zNl0sXG4gICAgICBbMTQ5NSwgNTk1LCAwLjM4XSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgW3B4LCBweSwgc2NdIG9mIHBpbmVDb29yZHMpIHtcbiAgICAgIHRoaXMuYWRkVHJlZU9ic3RhY2xlKHB4LCBweSwgc2MpO1xuICAgIH1cblxuICAgIC8vIFZpbnRhZ2UgdHJhaWxoZWFkIGRpc3RyaWN0IHNpZ25zXG4gICAgdGhpcy5hZGREaXN0cmljdFNpZ24oNDIwLCAyNDUsICdGQUNUT1JZICYgQVBPVEhFQ0FSWScsICcjOTQyZTFiJyk7XG4gICAgdGhpcy5hZGREaXN0cmljdFNpZ24oMTQzMCwgMjEwLCAnV0FURVJTSEVEICYgVElNQkVSTEFORFMnLCAnIzIyNmIzYScpO1xuICAgIHRoaXMuYWRkRGlzdHJpY3RTaWduKDkyMCwgMTE0MCwgJ1RPV04gSEFMTCBTUVVBUkUnLCAnIzI2NTk4NScpO1xuXG4gICAgLy8gQ2xpY2stdG8tbW92ZSBncm91bmQgcmV0aWNsZVxuICAgIHRoaXMubW92ZU1hcmtlciA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNCwgMHhmNmRmOWQsIDAuMzUpO1xuICAgIHRoaXMubW92ZU1hcmtlci5zZXRTdHJva2VTdHlsZSgyLjUsIDB4MWIzNjI4LCAwLjg1KTtcbiAgICB0aGlzLm1vdmVNYXJrZXIuc2V0RGVwdGgoLTUwKTtcbiAgICB0aGlzLm1vdmVNYXJrZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdCcmlkZ2UoZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLCB4OiBudW1iZXIsIHk6IG51bWJlciwgdzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBnLmZpbGxTdHlsZSgweDdjNTMzMiwgMSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoeCAtIHcgLyAyLCB5IC0gaCAvIDIsIHcsIGgsIDYpO1xuICAgIGcubGluZVN0eWxlKDMsIDB4M2IyNTE0LCAxKTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHggLSB3IC8gMiwgeSAtIGggLyAyLCB3LCBoLCA2KTtcbiAgICBnLmxpbmVTdHlsZSgyLCAweDUyMzQxZCwgMC44KTtcbiAgICBmb3IgKGxldCBweCA9IHggLSB3IC8gMiArIDE0OyBweCA8IHggKyB3IC8gMjsgcHggKz0gMTQpIHtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhweCwgeSAtIGggLyAyICsgMyk7XG4gICAgICBnLmxpbmVUbyhweCwgeSArIGggLyAyIC0gMyk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFkZEJ1aWxkaW5nT2JzdGFjbGUoXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICBrZXk6IHN0cmluZyxcbiAgICBzY2FsZTogbnVtYmVyLFxuICAgIGhpdFc6IG51bWJlcixcbiAgICBoaXRIOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwga2V5KTtcbiAgICBpbWcuc2V0T3JpZ2luKDAuNSwgMC44Mik7XG4gICAgaW1nLnNldFNjYWxlKHNjYWxlKTtcbiAgICBpbWcuc2V0RGVwdGgoeSk7XG5cbiAgICAvLyBJbnZpc2libGUgc3RhdGljIGNvbGxpZGVyIGFsaWduZWQgdG8gZm9vdHByaW50IGJhc2VcbiAgICBjb25zdCB6b25lID0gdGhpcy5hZGQucmVjdGFuZ2xlKHgsIHkgLSBoaXRIICogMC4yNSwgaGl0VywgaGl0SCwgMHgwMDAwMDAsIDApO1xuICAgIHRoaXMucGh5c2ljcy5hZGQuZXhpc3Rpbmcoem9uZSwgdHJ1ZSk7XG4gICAgdGhpcy5vYnN0YWNsZXMuYWRkKHpvbmUpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRUcmVlT2JzdGFjbGUoeDogbnVtYmVyLCB5OiBudW1iZXIsIHNjYWxlOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBpbWcgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCAncGluZV90cmVlJyk7XG4gICAgaW1nLnNldE9yaWdpbigwLjUsIDAuOSk7XG4gICAgaW1nLnNldFNjYWxlKHNjYWxlKTtcbiAgICBpbWcuc2V0RGVwdGgoeSk7XG5cbiAgICBjb25zdCB0cnVuayA9IHRoaXMuYWRkLnJlY3RhbmdsZSh4LCB5IC0gMTAsIDQ0LCAyNCwgMHgwMDAwMDAsIDApO1xuICAgIHRoaXMucGh5c2ljcy5hZGQuZXhpc3RpbmcodHJ1bmssIHRydWUpO1xuICAgIHRoaXMub2JzdGFjbGVzLmFkZCh0cnVuayk7XG4gIH1cblxuICBwcml2YXRlIGFkZERpc3RyaWN0U2lnbih4OiBudW1iZXIsIHk6IG51bWJlciwgbGFiZWw6IHN0cmluZywgYWNjZW50SGV4OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSk7XG4gICAgY29udGFpbmVyLnNldERlcHRoKC00MCk7XG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgbGFiZWwubGVuZ3RoICogOS41ICsgMjgsIDMwLCAweGY2ZWRkOSwgMC45Mik7XG4gICAgYmcuc2V0U3Ryb2tlU3R5bGUoMi41LCBQaGFzZXIuRGlzcGxheS5Db2xvci5IZXhTdHJpbmdUb0NvbG9yKGFjY2VudEhleCkuY29sb3IpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzFiMzYyOCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoW2JnLCB0eHRdKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQbGF5ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5ZXIgPSB0aGlzLnBoeXNpY3MuYWRkLnNwcml0ZSg3NDAsIDYyMCwgJ3Jhbmdlcl9pZGxlX19mMDAwJyk7XG4gICAgdGhpcy5wbGF5ZXIuc2V0Q29sbGlkZVdvcmxkQm91bmRzKHRydWUpO1xuICAgIHRoaXMucGxheWVyLnNldFNjYWxlKDEpO1xuICAgIHRoaXMuYXBwbHlBbmltVG9TcHJpdGUodGhpcy5wbGF5ZXIsICdyYW5nZXJfaWRsZScsIHRydWUpO1xuICAgIHRoaXMuc3luY1BsYXllckhpdGJveCgncmFuZ2VyX2lkbGUnKTtcblxuICAgIHRoaXMucGxheWVyLm9uKCdhbmltYXRpb25zdGFydCcsIChhbmltOiBQaGFzZXIuQW5pbWF0aW9ucy5BbmltYXRpb24pID0+IHtcbiAgICAgIHRoaXMuc3luY1BsYXllckhpdGJveChhbmltLmtleSk7XG4gICAgfSk7XG4gICAgdGhpcy5wbGF5ZXIub24oJ2FuaW1hdGlvbnVwZGF0ZScsIChhbmltOiBQaGFzZXIuQW5pbWF0aW9ucy5BbmltYXRpb24pID0+IHtcbiAgICAgIHRoaXMuc3luY1BsYXllckhpdGJveChhbmltLmtleSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnBoeXNpY3MuYWRkLmNvbGxpZGVyKHRoaXMucGxheWVyLCB0aGlzLm9ic3RhY2xlcyk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5QW5pbVRvU3ByaXRlKHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSwga2V5OiBBbmltS2V5LCBmb3JjZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGEuZ2V0KGtleSk7XG4gICAgaWYgKG1ldGEpIHtcbiAgICAgIHNwcml0ZS5zZXRPcmlnaW4obWV0YS5vcmlnaW5bMF0sIG1ldGEub3JpZ2luWzFdKTtcbiAgICB9XG4gICAgaWYgKGZvcmNlIHx8IHNwcml0ZS5hbmltcy5jdXJyZW50QW5pbT8ua2V5ICE9PSBrZXkpIHtcbiAgICAgIHNwcml0ZS5wbGF5KGtleSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jUGxheWVySGl0Ym94KGFuaW1LZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGJvZHkgPSB0aGlzLnBsYXllci5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5IHwgbnVsbDtcbiAgICBpZiAoIWJvZHkpIHJldHVybjtcbiAgICBjb25zdCBtZXRhID0gdGhpcy5hbmltTWV0YS5nZXQoYW5pbUtleSk7XG4gICAgY29uc3QgZnJhbWVXID0gdGhpcy5wbGF5ZXIuZnJhbWU/LndpZHRoIHx8IG1ldGE/LnRleHR1cmVTaXplWzBdIHx8IDEyODtcbiAgICBjb25zdCBmcmFtZUggPSB0aGlzLnBsYXllci5mcmFtZT8uaGVpZ2h0IHx8IG1ldGE/LnRleHR1cmVTaXplWzFdIHx8IDEyODtcbiAgICBjb25zdCBvcmlnaW5ZID0gbWV0YT8ub3JpZ2luWzFdID8/IDAuOTI7XG4gICAgYm9keS5zZXRTaXplKHRoaXMucGxheWVyQm9keVcsIHRoaXMucGxheWVyQm9keUgsIGZhbHNlKTtcbiAgICBib2R5LnNldE9mZnNldCgoZnJhbWVXIC0gdGhpcy5wbGF5ZXJCb2R5VykgLyAyLCBvcmlnaW5ZICogZnJhbWVIIC0gdGhpcy5wbGF5ZXJCb2R5SCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQmFyb25zKCk6IHZvaWQge1xuICAgIGNvbnN0IHNwb3RzID0gW1xuICAgICAgeyB4OiA3NjAsIHk6IDEwMjAgfSxcbiAgICAgIHsgeDogMTEyMCwgeTogMTAwNSB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBzIG9mIHNwb3RzKSB7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUocy54LCBzLnksICdiYXJvbl9pZGxlX19mMDAwJyk7XG4gICAgICBzcHJpdGUuc2V0U2NhbGUoMSk7XG4gICAgICB0aGlzLmFwcGx5QW5pbVRvU3ByaXRlKHNwcml0ZSwgJ2Jhcm9uX2lkbGUnLCB0cnVlKTtcbiAgICAgIHNwcml0ZS5zZXREZXB0aChzLnkpO1xuICAgICAgdGhpcy5iYXJvbnMucHVzaCh7XG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgaG9tZVg6IHMueCxcbiAgICAgICAgaG9tZVk6IHMueSxcbiAgICAgICAgdGFyZ2V0WDogcy54LFxuICAgICAgICB0YXJnZXRZOiBzLnksXG4gICAgICAgIHdhaXRUaW1lcjogMS41LFxuICAgICAgICBhbmltOiAnYmFyb25faWRsZScsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkV2F5ZmluZGVycygpOiB2b2lkIHtcbiAgICAvLyBQb29sIG9mIDYgZWRnZS1vZi1zY3JlZW4gYnJhc3MgY29tcGFzcyBwb2ludGVycyBmb3Igb2ZmLXNjcmVlbiB0YXNrc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCk7XG4gICAgICBjb250YWluZXIuc2V0RGVwdGgoOTAwKTtcbiAgICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE4LCAweGY2ZWRkOSwgMC45NCk7XG4gICAgICBiZy5zZXRTdHJva2VTdHlsZSgzLCAweDFiMzYyOCk7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICchJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMWIzNjI4JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgY29udGFpbmVyLmFkZChbYmcsIGxhYmVsXSk7XG4gICAgICBjb250YWluZXIuc2V0U2Nyb2xsRmFjdG9yKDAsIDAsIHRydWUpO1xuICAgICAgY29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy53YXlmaW5kZXJzLnB1c2goeyBjb250YWluZXIsIGJnLCBsYWJlbCB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldHVwSW5wdXRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZDtcbiAgICBpZiAoa2IpIHtcbiAgICAgIHRoaXMua2V5cyA9IHtcbiAgICAgICAgdzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XKSxcbiAgICAgICAgYToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5BKSxcbiAgICAgICAgczoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKSxcbiAgICAgICAgZDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5EKSxcbiAgICAgICAgdXA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgICBkb3duOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkRPV04pLFxuICAgICAgICBsZWZ0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkxFRlQpLFxuICAgICAgICByaWdodDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5SSUdIVCksXG4gICAgICAgIGU6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRSksXG4gICAgICAgIHNwYWNlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgLy8gQ2xpY2sgLyB0YXAtdG8tbW92ZSBvciB0YXAtc3RhdGlvbi10by1pbnNwZWN0XG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkIHx8IHRoaXMuaHVkLmlzTW9kYWxPcGVuKCkpIHJldHVybjtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcblxuICAgICAgY29uc3Qgd29ybGRYID0gcG9pbnRlci53b3JsZFg7XG4gICAgICBjb25zdCB3b3JsZFkgPSBwb2ludGVyLndvcmxkWTtcblxuICAgICAgLy8gQ2hlY2sgaWYgdXNlciB0YXBwZWQgZGlyZWN0bHkgbmVhciBhbiBhY3RpdmUgdGFza1xuICAgICAgZm9yIChjb25zdCB0diBvZiB0aGlzLnRhc2tzLnZhbHVlcygpKSB7XG4gICAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHdvcmxkWCwgd29ybGRZLCB0di50YXNrLngsIHR2LnRhc2sueSkgPD0gNTgpIHtcbiAgICAgICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCB0di50YXNrLngsIHR2LnRhc2sueSkgPD0gMTA1KSB7XG4gICAgICAgICAgICB0aGlzLm9wZW5JbnNwZWN0aW9uKHR2KTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5tb3ZlVGFyZ2V0ID0geyB4OiB0di50YXNrLngsIHk6IHR2LnRhc2sueSB9O1xuICAgICAgICAgIHRoaXMuc2hvd01vdmVSZXRpY2xlKHR2LnRhc2sueCwgdHYudGFzay55KTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgdGhpcy5tb3ZlVGFyZ2V0ID0ge1xuICAgICAgICB4OiBQaGFzZXIuTWF0aC5DbGFtcCh3b3JsZFgsIDcwLCBXT1JMRF9XIC0gNzApLFxuICAgICAgICB5OiBQaGFzZXIuTWF0aC5DbGFtcCh3b3JsZFksIDcwLCBXT1JMRF9IIC0gNzApLFxuICAgICAgfTtcbiAgICAgIHRoaXMuc2hvd01vdmVSZXRpY2xlKHRoaXMubW92ZVRhcmdldC54LCB0aGlzLm1vdmVUYXJnZXQueSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dNb3ZlUmV0aWNsZSh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMubW92ZU1hcmtlci5zZXRQb3NpdGlvbih4LCB5KTtcbiAgICB0aGlzLm1vdmVNYXJrZXIuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLm1vdmVNYXJrZXJBbHBoYSA9IDAuODU7XG4gIH1cblxuICBwcml2YXRlIHNldHVwQ2FtZXJhQW5kUmVzaXplKCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNhbS5zZXRCb3VuZHMoMCwgMCwgV09STERfVywgV09STERfSCk7XG4gICAgY2FtLnN0YXJ0Rm9sbG93KHRoaXMucGxheWVyLCB0cnVlLCAwLjEyLCAwLjEyKTtcblxuICAgIGNvbnN0IGFwcGx5TGF5b3V0ID0gKHc6IG51bWJlciwgaDogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBtaW5EaW0gPSBNYXRoLm1pbih3LCBoKTtcbiAgICAgIGNvbnN0IHpvb20gPSBtaW5EaW0gPCA0NDAgPyAwLjc4IDogbWluRGltIDwgNjIwID8gMC45IDogMS4wO1xuICAgICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgfTtcblxuICAgIGFwcGx5TGF5b3V0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIGFwcGx5TGF5b3V0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgfVxuXG4gIC8vID09PT09IFBVQkxJQyBDT05UUk9MUyBDQUxMRUQgQlkgSFVEID09PT09XG4gIHB1YmxpYyBzdGFydFBsYXkoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheSgncGFwZXInLCB7IHZvbHVtZTogMC42NSB9KTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuaHVkLnJlbmRlclN0YXRlKHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KCdQYXRyb2wgYWN0aXZlISBJbnNwZWN0IGNyYXRlcywgc3VydmV5IGZvcmVzdHMsIGFuZCBlbmFjdCBjaXZpYyBjaGFydGVycy4nLCBmYWxzZSwgNDAwMCk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXN0YXJ0UnVuKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3BhcGVyJywgeyB2b2x1bWU6IDAuNiB9KTtcbiAgICB0aGlzLnNjZW5lLnJlc3RhcnQoKTtcbiAgICAvLyBBZnRlciByZXN0YXJ0LCBpbW1lZGlhdGVseSBlbnRlciBwbGF5aW5nIHN0YXRlIG9uY2UgY3JlYXRlZFxuICAgIHRoaXMuZXZlbnRzLm9uY2UoUGhhc2VyLlNjZW5lcy5FdmVudHMuQ1JFQVRFLCAoKSA9PiB7XG4gICAgICB0aGlzLnN0YXJ0UGxheSgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGludGVyYWN0TmVhcmVzdCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCB8fCB0aGlzLmh1ZC5pc01vZGFsT3BlbigpKSByZXR1cm47XG4gICAgaWYgKHRoaXMubmVhcmVzdFRhc2spIHtcbiAgICAgIHRoaXMub3Blbkluc3BlY3Rpb24odGhpcy5uZWFyZXN0VGFzayk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGhhbmRsZU1vZGFsQ2hvaWNlKHRhc2tVaWQ6IHN0cmluZywgY2hvaWNlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0diA9IHRoaXMudGFza3MuZ2V0KHRhc2tVaWQpO1xuICAgIGlmICghdHYgfHwgdHYudGFzay5yZXNvbHZlZCkge1xuICAgICAgdGhpcy5odWQuaGlkZU1vZGFsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdHYudGFzay5yZXNvbHZlZCA9IHRydWU7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdzdGFtcCcsIHsgdm9sdW1lOiAwLjg1IH0pO1xuXG4gICAgbGV0IGlzQ29ycmVjdCA9IGZhbHNlO1xuICAgIGxldCBzdGFtcFRleHQgPSAnQVBQUk9WRUQnO1xuICAgIGxldCBzdGFtcFJlZCA9IGZhbHNlO1xuICAgIGxldCBleHBsYW5hdGlvbiA9ICcnO1xuXG4gICAgaWYgKHR2LnRhc2sua2luZCA9PT0gJ2Zvb2QnKSB7XG4gICAgICBjb25zdCBjID0gdHYudGFzay5jYXNlRGF0YSBhcyBGb29kQ2FzZTtcbiAgICAgIGlzQ29ycmVjdCA9IGNob2ljZSA9PT0gYy5jb3JyZWN0QWN0aW9uO1xuICAgICAgc3RhbXBUZXh0ID0gY2hvaWNlID09PSAnY29uZGVtbicgPyAnQ09OREVNTkVEJyA6ICdBUFBST1ZFRCc7XG4gICAgICBzdGFtcFJlZCA9IGNob2ljZSA9PT0gJ2NvbmRlbW4nO1xuICAgICAgZXhwbGFuYXRpb24gPSBjLmV4cGxhbmF0aW9uO1xuICAgIH0gZWxzZSBpZiAodHYudGFzay5raW5kID09PSAnZm9yZXN0cnknKSB7XG4gICAgICBjb25zdCBjID0gdHYudGFzay5jYXNlRGF0YSBhcyBGb3Jlc3RyeUNhc2U7XG4gICAgICBpc0NvcnJlY3QgPSBjaG9pY2UgPT09IGMuY29ycmVjdEFjdGlvbjtcbiAgICAgIHN0YW1wVGV4dCA9IGNob2ljZSA9PT0gJ3dhdGVyc2hlZCcgPyAnUFJPVEVDVEVEJyA6ICdUSU1CRVIgWk9ORSc7XG4gICAgICBzdGFtcFJlZCA9ICFpc0NvcnJlY3Q7XG4gICAgICBleHBsYW5hdGlvbiA9IGMuZXhwbGFuYXRpb247XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGMgPSB0di50YXNrLmNhc2VEYXRhIGFzIENpdmljQ2FzZTtcbiAgICAgIGlzQ29ycmVjdCA9IGNob2ljZSA9PT0gYy5jb3JyZWN0QWN0aW9uO1xuICAgICAgc3RhbXBUZXh0ID0gY2hvaWNlLnRvVXBwZXJDYXNlKCk7XG4gICAgICBzdGFtcFJlZCA9ICFpc0NvcnJlY3Q7XG4gICAgICBleHBsYW5hdGlvbiA9IGMuZXhwbGFuYXRpb247XG4gICAgfVxuXG4gICAgLy8gUGxheSBzdGFtcCBhbmltYXRpb24gb24gUmFuZ2VyXG4gICAgdGhpcy5wbGF5ZXJBY3Rpb25Mb2NrID0gMC40NTtcbiAgICB0aGlzLnBsYXllckFuaW0gPSAncmFuZ2VyX3N0YW1wJztcbiAgICB0aGlzLmFwcGx5QW5pbVRvU3ByaXRlKHRoaXMucGxheWVyLCAncmFuZ2VyX3N0YW1wJywgdHJ1ZSk7XG4gICAgdGhpcy5wbGF5ZXIuYW5pbXMudGltZVNjYWxlID0gMTtcblxuICAgIHRoaXMuaHVkLnNob3dTdGFtcEFuZENsb3NlKHN0YW1wVGV4dCwgc3RhbXBSZWQsICgpID0+IHtcbiAgICAgIHRoaXMuYXBwbHlSZXNvbHV0aW9uKHR2LCBpc0NvcnJlY3QsIGV4cGxhbmF0aW9uKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBoYW5kbGVNb2RhbENsb3NlZCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3BhcGVyJywgeyB2b2x1bWU6IDAuNCB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlSZXNvbHV0aW9uKHR2OiBUYXNrVmlzdWFsLCBpc0NvcnJlY3Q6IGJvb2xlYW4sIGV4cGxhbmF0aW9uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB7IHgsIHksIGtpbmQgfSA9IHR2LnRhc2s7XG5cbiAgICBpZiAoaXNDb3JyZWN0KSB7XG4gICAgICB0aGlzLmNvcnJlY3REZWNpc2lvbnMgKz0gMTtcbiAgICAgIHRoaXMucmVmb3Jtc0NvbXBsZXRlZCArPSAxO1xuICAgICAgdGhpcy5zY29yZSArPSAxNTA7XG4gICAgICB0aGlzLm1ldHJpY3MudHJ1c3QgPSBNYXRoLm1pbigxMDAsIHRoaXMubWV0cmljcy50cnVzdCArIDgpO1xuICAgICAgaWYgKGtpbmQgPT09ICdmb29kJykgdGhpcy5tZXRyaWNzLmhlYWx0aCA9IE1hdGgubWluKDEwMCwgdGhpcy5tZXRyaWNzLmhlYWx0aCArIDE0KTtcbiAgICAgIGlmIChraW5kID09PSAnZm9yZXN0cnknKSB7XG4gICAgICAgIHRoaXMubWV0cmljcy5mb3Jlc3RyeSA9IE1hdGgubWluKDEwMCwgdGhpcy5tZXRyaWNzLmZvcmVzdHJ5ICsgMTQpO1xuICAgICAgICB0aGlzLmNsZWFyT25lUnVub2ZmKCk7XG4gICAgICB9XG4gICAgICBpZiAoa2luZCA9PT0gJ2NpdmljJykgdGhpcy5tZXRyaWNzLmNpdmljID0gTWF0aC5taW4oMTAwLCB0aGlzLm1ldHJpY3MuY2l2aWMgKyAxNCk7XG5cbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnc3VjY2VzcycsIHsgdm9sdW1lOiAwLjcyIH0pO1xuICAgICAgdGhpcy5zcGF3bkNvbmZldHRpKHgsIHkpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh4LCB5IC0gNDgsICcrMTUwIFJFRk9STSEnLCAnIzIyNmIzYScpO1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KGBDb3JyZWN0ISAke2V4cGxhbmF0aW9ufWAsIGZhbHNlLCAzNjAwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5taXN0YWtlcyArPSAxO1xuICAgICAgdGhpcy5zY29yZSA9IE1hdGgubWF4KDAsIHRoaXMuc2NvcmUgLSA0MCk7XG4gICAgICB0aGlzLm1ldHJpY3MudHJ1c3QgPSBNYXRoLm1heCgwLCB0aGlzLm1ldHJpY3MudHJ1c3QgLSAxNCk7XG4gICAgICBpZiAoa2luZCA9PT0gJ2Zvb2QnKSB0aGlzLm1ldHJpY3MuaGVhbHRoID0gTWF0aC5tYXgoMCwgdGhpcy5tZXRyaWNzLmhlYWx0aCAtIDE2KTtcbiAgICAgIGlmIChraW5kID09PSAnZm9yZXN0cnknKSB7XG4gICAgICAgIHRoaXMubWV0cmljcy5mb3Jlc3RyeSA9IE1hdGgubWF4KDAsIHRoaXMubWV0cmljcy5mb3Jlc3RyeSAtIDE2KTtcbiAgICAgICAgdGhpcy5zcGF3blJ1bm9mZlNsaWNrKCk7XG4gICAgICB9XG4gICAgICBpZiAoa2luZCA9PT0gJ2NpdmljJykgdGhpcy5tZXRyaWNzLmNpdmljID0gTWF0aC5tYXgoMCwgdGhpcy5tZXRyaWNzLmNpdmljIC0gMTYpO1xuXG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Vycm9yJywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxODAsIDAuMDA2KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoeCwgeSAtIDQ4LCAnT1VUQ1JZIScsICcjYTkyNjFkJyk7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoYE1pc3N0ZXAhICR7ZXhwbGFuYXRpb259YCwgdHJ1ZSwgNDIwMCk7XG4gICAgfVxuXG4gICAgdGhpcy5yZW1vdmVUYXNrVmlzdWFsKHR2LnRhc2sudWlkKTtcbiAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICAgIHRoaXMuaHVkLnJlbmRlclN0YXRlKHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIC8vID09PT09IE1BSU4gVVBEQVRFIExPT1AgPT09PT1cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjA1KTtcbiAgICBpZiAodGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHVibGljIHNpbVN0ZXAoc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvICgxIC8gNjApKSk7XG4gICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnVwZGF0ZUJhcm9ucyhkdCk7XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBtb2RhbE9wZW4gPSB0aGlzLmh1ZC5pc01vZGFsT3BlbigpO1xuXG4gICAgaWYgKCFtb2RhbE9wZW4pIHtcbiAgICAgIHRoaXMudXBkYXRlUGxheWVyKGR0KTtcbiAgICAgIHRoaXMudXBkYXRlVGFza3MoZHQpO1xuICAgICAgdGhpcy51cGRhdGVIYXphcmRzKGR0KTtcbiAgICAgIHRoaXMudXBkYXRlUGFzc2l2ZUJhbGFuY2UoZHQpO1xuICAgICAgdGhpcy51cGRhdGVXYXlmaW5kZXJzKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgICh0aGlzLnBsYXllci5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5KS5zZXRWZWxvY2l0eSgwLCAwKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5tb3ZlTWFya2VyLnZpc2libGUpIHtcbiAgICAgIHRoaXMubW92ZU1hcmtlckFscGhhID0gTWF0aC5tYXgoMCwgdGhpcy5tb3ZlTWFya2VyQWxwaGEgLSBkdCAqIDEuNCk7XG4gICAgICB0aGlzLm1vdmVNYXJrZXIuc2V0QWxwaGEodGhpcy5tb3ZlTWFya2VyQWxwaGEpO1xuICAgICAgaWYgKHRoaXMubW92ZU1hcmtlckFscGhhIDw9IDAuMDIpIHRoaXMubW92ZU1hcmtlci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICB0aGlzLmh1ZC5yZW5kZXJTdGF0ZSh0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXllcihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYm9keSA9IHRoaXMucGxheWVyLmJvZHkgYXMgUGhhc2VyLlBoeXNpY3MuQXJjYWRlLkJvZHk7XG5cbiAgICBpZiAodGhpcy5wbGF5ZXJTdHVuVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnBsYXllclN0dW5UaW1lciA9IE1hdGgubWF4KDAsIHRoaXMucGxheWVyU3R1blRpbWVyIC0gZHQpO1xuICAgICAgYm9keS5zZXRWZWxvY2l0eShib2R5LnZlbG9jaXR5LnggKiAwLjg4LCBib2R5LnZlbG9jaXR5LnkgKiAwLjg4KTtcbiAgICAgIHRoaXMucGxheWVyLnNldERlcHRoKHRoaXMucGxheWVyLnkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnBsYXllckFjdGlvbkxvY2sgPiAwKSB7XG4gICAgICB0aGlzLnBsYXllckFjdGlvbkxvY2sgPSBNYXRoLm1heCgwLCB0aGlzLnBsYXllckFjdGlvbkxvY2sgLSBkdCk7XG4gICAgICBib2R5LnNldFZlbG9jaXR5KDAsIDApO1xuICAgICAgdGhpcy5wbGF5ZXIuc2V0RGVwdGgodGhpcy5wbGF5ZXIueSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgbGV0IHZ4ID0gMDtcbiAgICBsZXQgdnkgPSAwO1xuXG4gICAgaWYgKHRoaXMua2V5cykge1xuICAgICAgaWYgKHRoaXMua2V5cy5hLmlzRG93biB8fCB0aGlzLmtleXMubGVmdC5pc0Rvd24pIHZ4IC09IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLmQuaXNEb3duIHx8IHRoaXMua2V5cy5yaWdodC5pc0Rvd24pIHZ4ICs9IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLncuaXNEb3duIHx8IHRoaXMua2V5cy51cC5pc0Rvd24pIHZ5IC09IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLnMuaXNEb3duIHx8IHRoaXMua2V5cy5kb3duLmlzRG93bikgdnkgKz0gMTtcblxuICAgICAgaWYgKFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleXMuZSkgfHwgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5cy5zcGFjZSkpIHtcbiAgICAgICAgaWYgKHRoaXMubmVhcmVzdFRhc2spIHtcbiAgICAgICAgICB0aGlzLm9wZW5JbnNwZWN0aW9uKHRoaXMubmVhcmVzdFRhc2spO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgc3VwcG9ydFxuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHM/LlswXTtcbiAgICBpZiAocGFkKSB7XG4gICAgICBpZiAoTWF0aC5hYnMocGFkLmF4ZXNbMF0gfHwgMCkgPiAwLjIpIHZ4ID0gcGFkLmF4ZXNbMF07XG4gICAgICBpZiAoTWF0aC5hYnMocGFkLmF4ZXNbMV0gfHwgMCkgPiAwLjIpIHZ5ID0gcGFkLmF4ZXNbMV07XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQgJiYgdGhpcy5uZWFyZXN0VGFzaykge1xuICAgICAgICB0aGlzLm9wZW5JbnNwZWN0aW9uKHRoaXMubmVhcmVzdFRhc2spO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2FuY2VsIGNsaWNrLXRvLW1vdmUgaWYga2V5Ym9hcmQvZ2FtZXBhZCBtb3Zlc1xuICAgIGlmICh2eCAhPT0gMCB8fCB2eSAhPT0gMCkge1xuICAgICAgdGhpcy5tb3ZlVGFyZ2V0ID0gbnVsbDtcbiAgICB9IGVsc2UgaWYgKHRoaXMubW92ZVRhcmdldCkge1xuICAgICAgY29uc3QgZHggPSB0aGlzLm1vdmVUYXJnZXQueCAtIHRoaXMucGxheWVyLng7XG4gICAgICBjb25zdCBkeSA9IHRoaXMubW92ZVRhcmdldC55IC0gdGhpcy5wbGF5ZXIueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoZGlzdCA8IDE0KSB7XG4gICAgICAgIHRoaXMubW92ZVRhcmdldCA9IG51bGw7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2eCA9IGR4IC8gZGlzdDtcbiAgICAgICAgdnkgPSBkeSAvIGRpc3Q7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgbWFnID0gTWF0aC5oeXBvdCh2eCwgdnkpO1xuICAgIGlmIChtYWcgPiAwLjAxKSB7XG4gICAgICBjb25zdCBueCA9IHZ4IC8gTWF0aC5tYXgoMSwgbWFnKTtcbiAgICAgIGNvbnN0IG55ID0gdnkgLyBNYXRoLm1heCgxLCBtYWcpO1xuICAgICAgYm9keS5zZXRWZWxvY2l0eShueCAqIFBMQVlFUl9TUEVFRCwgbnkgKiBQTEFZRVJfU1BFRUQpO1xuXG4gICAgICBpZiAobnggPCAtMC4xKSB0aGlzLnBsYXllci5zZXRGbGlwWCh0cnVlKTtcbiAgICAgIGVsc2UgaWYgKG54ID4gMC4xKSB0aGlzLnBsYXllci5zZXRGbGlwWChmYWxzZSk7XG5cbiAgICAgIGlmICh0aGlzLnBsYXllckFuaW0gIT09ICdyYW5nZXJfcnVuJykge1xuICAgICAgICB0aGlzLnBsYXllckFuaW0gPSAncmFuZ2VyX3J1bic7XG4gICAgICAgIHRoaXMuYXBwbHlBbmltVG9TcHJpdGUodGhpcy5wbGF5ZXIsICdyYW5nZXJfcnVuJywgdHJ1ZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFN5bmMgZ2FpdCBwbGF5YmFjayByYXRlIHRvIG1vdmVtZW50IHNwZWVkXG4gICAgICBjb25zdCBtZXRhID0gdGhpcy5hbmltTWV0YS5nZXQoJ3Jhbmdlcl9ydW4nKTtcbiAgICAgIGNvbnN0IGN5Y2xlU2VjID0gbWV0YT8uY3ljbGVTZWNvbmRzID8/IDAuNjU7XG4gICAgICBjb25zdCBzdHJpZGUgPSBtZXRhPy5zdHJpZGVIZWlnaHRzID8/IDEuNjtcbiAgICAgIGNvbnN0IHJhdGUgPSBQaGFzZXIuTWF0aC5DbGFtcCgoUExBWUVSX1NQRUVEICogY3ljbGVTZWMpIC8gKHN0cmlkZSAqIDg2KSwgMC43NSwgMS44NSk7XG4gICAgICB0aGlzLnBsYXllci5hbmltcy50aW1lU2NhbGUgPSByYXRlO1xuXG4gICAgICB0aGlzLmZvb3RzdGVwVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5mb290c3RlcFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5mb290c3RlcFRpbWVyID0gMC4zMjtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzdGVwJywgeyB2b2x1bWU6IDAuMjIsIGppdHRlcjogMC4xMiB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgYm9keS5zZXRWZWxvY2l0eSgwLCAwKTtcbiAgICAgIGlmICh0aGlzLnBsYXllckFuaW0gIT09ICdyYW5nZXJfaWRsZScpIHtcbiAgICAgICAgdGhpcy5wbGF5ZXJBbmltID0gJ3Jhbmdlcl9pZGxlJztcbiAgICAgICAgdGhpcy5hcHBseUFuaW1Ub1Nwcml0ZSh0aGlzLnBsYXllciwgJ3Jhbmdlcl9pZGxlJywgdHJ1ZSk7XG4gICAgICAgIHRoaXMucGxheWVyLmFuaW1zLnRpbWVTY2FsZSA9IDE7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5wbGF5ZXIuc2V0RGVwdGgodGhpcy5wbGF5ZXIueSk7XG5cbiAgICAvLyBDaGVjayBuZWFyZXN0IGludGVyYWN0aXZlIHRhc2tcbiAgICBsZXQgYmVzdDogVGFza1Zpc3VhbCB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IDk4O1xuICAgIGZvciAoY29uc3QgdHYgb2YgdGhpcy50YXNrcy52YWx1ZXMoKSkge1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5wbGF5ZXIueCwgdGhpcy5wbGF5ZXIueSwgdHYudGFzay54LCB0di50YXNrLnkpO1xuICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3QgPSB0djtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5uZWFyZXN0VGFzayA9IGJlc3Q7XG5cbiAgICBpZiAoYmVzdCkge1xuICAgICAgY29uc3QgbGFiZWwgPVxuICAgICAgICBiZXN0LnRhc2sua2luZCA9PT0gJ2Zvb2QnXG4gICAgICAgICAgPyAnSW5zcGVjdCBGYWN0b3J5IEJhdGNoIChFKSdcbiAgICAgICAgICA6IGJlc3QudGFzay5raW5kID09PSAnZm9yZXN0cnknXG4gICAgICAgICAgICA/ICdTdXJ2ZXkgRm9yZXN0IFBsb3QgKEUpJ1xuICAgICAgICAgICAgOiAnUmV2aWV3IENpdmljIENoYXJ0ZXIgKEUpJztcbiAgICAgIHRoaXMuaHVkLnNldEludGVyYWN0UHJvbXB0KGxhYmVsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWQuc2V0SW50ZXJhY3RQcm9tcHQobnVsbCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvcGVuSW5zcGVjdGlvbih0djogVGFza1Zpc3VhbCk6IHZvaWQge1xuICAgIHRoaXMubW92ZVRhcmdldCA9IG51bGw7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdwYXBlcicsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICAgIHRoaXMuaHVkLm9wZW5UYXNrTW9kYWwodHYudGFzayk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVRhc2tzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNwYXduVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuc3Bhd25UaW1lciA8PSAwICYmIHRoaXMudGFza3Muc2l6ZSA8IDQpIHtcbiAgICAgIGNvbnN0IGtpbmRzOiBUYXNrS2luZFtdID0gWydmb29kJywgJ2ZvcmVzdHJ5JywgJ2NpdmljJ107XG4gICAgICAvLyBQcmVmZXIgYSBraW5kIHRoYXQgZG9lc24ndCBjdXJyZW50bHkgaGF2ZSBhbiBhY3RpdmUgdGFza1xuICAgICAgY29uc3QgYWN0aXZlS2luZHMgPSBuZXcgU2V0KEFycmF5LmZyb20odGhpcy50YXNrcy52YWx1ZXMoKSkubWFwKCh0KSA9PiB0LnRhc2sua2luZCkpO1xuICAgICAgY29uc3QgbWlzc2luZyA9IGtpbmRzLmZpbHRlcigoaykgPT4gIWFjdGl2ZUtpbmRzLmhhcyhrKSk7XG4gICAgICBjb25zdCBwaWNrID0gbWlzc2luZy5sZW5ndGggPiAwID8gUGhhc2VyLlV0aWxzLkFycmF5LkdldFJhbmRvbShtaXNzaW5nKSA6IFBoYXNlci5VdGlscy5BcnJheS5HZXRSYW5kb20oa2luZHMpO1xuICAgICAgdGhpcy5zcGF3blRhc2tPZktpbmQocGljayk7XG4gICAgICB0aGlzLnNwYXduVGltZXIgPSA2LjI7XG4gICAgfVxuXG4gICAgY29uc3QgZXhwaXJlZDogVGFza1Zpc3VhbFtdID0gW107XG4gICAgZm9yIChjb25zdCB0diBvZiB0aGlzLnRhc2tzLnZhbHVlcygpKSB7XG4gICAgICB0di50YXNrLnRpbWVSZW1haW5pbmcgLT0gZHQ7XG4gICAgICBjb25zdCByYXRpbyA9IFBoYXNlci5NYXRoLkNsYW1wKHR2LnRhc2sudGltZVJlbWFpbmluZyAvIHR2LnRhc2subWF4VGltZSwgMCwgMSk7XG4gICAgICB0di5iYXJGaWxsLndpZHRoID0gTWF0aC5tYXgoMCwgNTYgKiByYXRpbyk7XG4gICAgICB0di5iYXJGaWxsLmZpbGxDb2xvciA9IHJhdGlvIDwgMC4zID8gMHhiODMyMjcgOiByYXRpbyA8IDAuNTUgPyAweGQ5YTA0MyA6IDB4MmM3YTRiO1xuXG4gICAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLnRpbWUubm93ICogMC4wMDYpICogMC4wODtcbiAgICAgIHR2LnJpbmcuc2V0U2NhbGUocHVsc2UpO1xuXG4gICAgICBpZiAodHYudGFzay50aW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgZXhwaXJlZC5wdXNoKHR2KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHR2IG9mIGV4cGlyZWQpIHtcbiAgICAgIHRoaXMuaGFuZGxlVGFza0V4cGlyZWQodHYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlVGFza0V4cGlyZWQodHY6IFRhc2tWaXN1YWwpOiB2b2lkIHtcbiAgICBjb25zdCBraW5kID0gdHYudGFzay5raW5kO1xuICAgIHRoaXMuYXVkaW8ucGxheSgnYWxlcnQnLCB7IHZvbHVtZTogMC43MiB9KTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxNjAsIDAuMDA1KTtcblxuICAgIGlmIChraW5kID09PSAnZm9vZCcpIHtcbiAgICAgIHRoaXMubWV0cmljcy5oZWFsdGggPSBNYXRoLm1heCgwLCB0aGlzLm1ldHJpY3MuaGVhbHRoIC0gMTUpO1xuICAgICAgdGhpcy5tZXRyaWNzLnRydXN0ID0gTWF0aC5tYXgoMCwgdGhpcy5tZXRyaWNzLnRydXN0IC0gMTApO1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KCdBTEVSVCEgVW5pbnNwZWN0ZWQgZmFjdG9yeSBiYXRjaCBzaGlwcGVkXHUyMDE0UHVibGljIEhlYWx0aCBkcm9wcGVkIScsIHRydWUsIDM4MDApO1xuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ2ZvcmVzdHJ5Jykge1xuICAgICAgdGhpcy5tZXRyaWNzLmZvcmVzdHJ5ID0gTWF0aC5tYXgoMCwgdGhpcy5tZXRyaWNzLmZvcmVzdHJ5IC0gMTUpO1xuICAgICAgdGhpcy5tZXRyaWNzLnRydXN0ID0gTWF0aC5tYXgoMCwgdGhpcy5tZXRyaWNzLnRydXN0IC0gMTApO1xuICAgICAgdGhpcy5zcGF3blJ1bm9mZlNsaWNrKCk7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoJ0FMRVJUISBVbnpvbmVkIHRpbWJlciBwbG90IHRyaWdnZXJlZCByaXZlciBydW5vZmYhJywgdHJ1ZSwgMzgwMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubWV0cmljcy5jaXZpYyA9IE1hdGgubWF4KDAsIHRoaXMubWV0cmljcy5jaXZpYyAtIDE1KTtcbiAgICAgIHRoaXMubWV0cmljcy50cnVzdCA9IE1hdGgubWF4KDAsIHRoaXMubWV0cmljcy50cnVzdCAtIDEyKTtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdCgnQUxFUlQhIEluZHVzdHJpYWwgYmFyb24gbGF3c3VpdCBzdGFsbGVkIFRvd24gSGFsbCByZWZvcm0hJywgdHJ1ZSwgMzgwMCk7XG4gICAgfVxuXG4gICAgdGhpcy5yZW1vdmVUYXNrVmlzdWFsKHR2LnRhc2sudWlkKTtcbiAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blRhc2tPZktpbmQoa2luZDogVGFza0tpbmQpOiB2b2lkIHtcbiAgICBjb25zdCBzcG90cyA9IGtpbmQgPT09ICdmb29kJyA/IEZPT0RfU1BPVFMgOiBraW5kID09PSAnZm9yZXN0cnknID8gRk9SRVNUUllfU1BPVFMgOiBDSVZJQ19TUE9UUztcbiAgICAvLyBGaW5kIGEgc3BvdCBub3QgY3VycmVudGx5IG9jY3VwaWVkXG4gICAgY29uc3Qgb2NjdXBpZWQgPSBBcnJheS5mcm9tKHRoaXMudGFza3MudmFsdWVzKCkpLm1hcCgodCkgPT4gYCR7dC50YXNrLnh9LCR7dC50YXNrLnl9YCk7XG4gICAgY29uc3QgZnJlZSA9IHNwb3RzLmZpbHRlcigocykgPT4gIW9jY3VwaWVkLmluY2x1ZGVzKGAke3MueH0sJHtzLnl9YCkpO1xuICAgIGlmIChmcmVlLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgc3BvdCA9IFBoYXNlci5VdGlscy5BcnJheS5HZXRSYW5kb20oZnJlZSk7XG4gICAgY29uc3QgY2FzZURhdGEgPSB0aGlzLmRyYXdDYXNlKGtpbmQpO1xuICAgIGNvbnN0IG1heFRpbWUgPSA0MjtcbiAgICBjb25zdCB1aWQgPSBgdGFza18keysrdGhpcy50YXNrQ291bnRlcn1gO1xuXG4gICAgY29uc3QgdGFzazogQWN0aXZlVGFzayA9IHtcbiAgICAgIHVpZCxcbiAgICAgIGtpbmQsXG4gICAgICB4OiBzcG90LngsXG4gICAgICB5OiBzcG90LnksXG4gICAgICBjYXNlRGF0YSxcbiAgICAgIHRpbWVSZW1haW5pbmc6IG1heFRpbWUsXG4gICAgICBtYXhUaW1lLFxuICAgICAgcmVzb2x2ZWQ6IGZhbHNlLFxuICAgIH07XG5cbiAgICBjb25zdCB0ZXhLZXkgPSBraW5kID09PSAnZm9vZCcgPyAnY3JhdGVfYmF0Y2gnIDoga2luZCA9PT0gJ2ZvcmVzdHJ5JyA/ICdmb3Jlc3RfcGxvdCcgOiAnY2hhcnRlcl9wb2RpdW0nO1xuICAgIGNvbnN0IHJpbmdDb2xvciA9IGtpbmQgPT09ICdmb29kJyA/IDB4Yzg0YjJjIDoga2luZCA9PT0gJ2ZvcmVzdHJ5JyA/IDB4MmM3YTRiIDogMHgyNjU5ODU7XG4gICAgY29uc3QgdGFnVGV4dCA9IGtpbmQgPT09ICdmb29kJyA/ICdGT09EJyA6IGtpbmQgPT09ICdmb3Jlc3RyeScgPyAnUEFSSycgOiAnQ0lWSUMnO1xuXG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZShzcG90LngsIHNwb3QueSArIDgsIDM2LCByaW5nQ29sb3IsIDAuMjIpO1xuICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgcmluZ0NvbG9yLCAwLjkpO1xuICAgIHJpbmcuc2V0RGVwdGgoc3BvdC55IC0gMjApO1xuXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKHNwb3QueCwgc3BvdC55LCB0ZXhLZXkpO1xuICAgIHNwcml0ZS5zZXRTY2FsZShraW5kID09PSAnZm9vZCcgPyAwLjI2IDogMC4yOCk7XG4gICAgc3ByaXRlLnNldE9yaWdpbigwLjUsIDAuNzIpO1xuICAgIHNwcml0ZS5zZXREZXB0aChzcG90LnkpO1xuXG4gICAgY29uc3QgYmFyQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoc3BvdC54LCBzcG90LnkgLSA0NiwgNjAsIDgsIDB4MjIxYzE1LCAwLjg1KTtcbiAgICBiYXJCZy5zZXREZXB0aChzcG90LnkgKyA1KTtcbiAgICBjb25zdCBiYXJGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKHNwb3QueCAtIDI4LCBzcG90LnkgLSA0NiwgNTYsIDUsIDB4MmM3YTRiLCAxKS5zZXRPcmlnaW4oMCwgMC41KTtcbiAgICBiYXJGaWxsLnNldERlcHRoKHNwb3QueSArIDYpO1xuXG4gICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHNwb3QueCwgc3BvdC55IC0gNjAsIHRhZ1RleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmNmVkZDknLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWIzNjI4JyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGJhZGdlVGV4dC5zZXREZXB0aChzcG90LnkgKyA3KTtcblxuICAgIHRoaXMudGFza3Muc2V0KHVpZCwgeyB0YXNrLCBzcHJpdGUsIHJpbmcsIGJhckJnLCBiYXJGaWxsLCBiYWRnZVRleHQgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdDYXNlKGtpbmQ6IFRhc2tLaW5kKTogRm9vZENhc2UgfCBGb3Jlc3RyeUNhc2UgfCBDaXZpY0Nhc2Uge1xuICAgIGlmIChraW5kID09PSAnZm9vZCcpIHtcbiAgICAgIGlmICh0aGlzLmZvb2REZWNrLmxlbmd0aCA9PT0gMCkgdGhpcy5mb29kRGVjayA9IFBoYXNlci5VdGlscy5BcnJheS5TaHVmZmxlKFsuLi5GT09EX0NBU0VTXSk7XG4gICAgICByZXR1cm4gdGhpcy5mb29kRGVjay5wb3AoKSE7XG4gICAgfVxuICAgIGlmIChraW5kID09PSAnZm9yZXN0cnknKSB7XG4gICAgICBpZiAodGhpcy5mb3Jlc3RyeURlY2subGVuZ3RoID09PSAwKSB0aGlzLmZvcmVzdHJ5RGVjayA9IFBoYXNlci5VdGlscy5BcnJheS5TaHVmZmxlKFsuLi5GT1JFU1RSWV9DQVNFU10pO1xuICAgICAgcmV0dXJuIHRoaXMuZm9yZXN0cnlEZWNrLnBvcCgpITtcbiAgICB9XG4gICAgaWYgKHRoaXMuY2l2aWNEZWNrLmxlbmd0aCA9PT0gMCkgdGhpcy5jaXZpY0RlY2sgPSBQaGFzZXIuVXRpbHMuQXJyYXkuU2h1ZmZsZShbLi4uQ0lWSUNfQ0FTRVNdKTtcbiAgICByZXR1cm4gdGhpcy5jaXZpY0RlY2sucG9wKCkhO1xuICB9XG5cbiAgcHJpdmF0ZSByZW1vdmVUYXNrVmlzdWFsKHVpZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdHYgPSB0aGlzLnRhc2tzLmdldCh1aWQpO1xuICAgIGlmICghdHYpIHJldHVybjtcbiAgICB0di5zcHJpdGUuZGVzdHJveSgpO1xuICAgIHR2LnJpbmcuZGVzdHJveSgpO1xuICAgIHR2LmJhckJnLmRlc3Ryb3koKTtcbiAgICB0di5iYXJGaWxsLmRlc3Ryb3koKTtcbiAgICB0di5iYWRnZVRleHQuZGVzdHJveSgpO1xuICAgIHRoaXMudGFza3MuZGVsZXRlKHVpZCk7XG4gICAgaWYgKHRoaXMubmVhcmVzdFRhc2s/LnRhc2sudWlkID09PSB1aWQpIHtcbiAgICAgIHRoaXMubmVhcmVzdFRhc2sgPSBudWxsO1xuICAgICAgdGhpcy5odWQuc2V0SW50ZXJhY3RQcm9tcHQobnVsbCk7XG4gICAgfVxuICB9XG5cbiAgLy8gPT09PT0gRkFMTElORyBUSU1CRVIgSEFaQVJEUyAoRUFTVCBUSU1CRVJMQU5EUykgPT09PT1cbiAgcHJpdmF0ZSB1cGRhdGVIYXphcmRzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmhhemFyZFRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmhhemFyZFRpbWVyIDw9IDAgJiYgdGhpcy5oYXphcmRzLmxlbmd0aCA8IDIpIHtcbiAgICAgIHRoaXMuaGF6YXJkVGltZXIgPSA1LjQ7XG4gICAgICBjb25zdCBsYW5lID0gUGhhc2VyLlV0aWxzLkFycmF5LkdldFJhbmRvbShUSU1CRVJfTEFORVMpO1xuICAgICAgY29uc3Qgd2FybiA9IHRoaXMuYWRkLmNpcmNsZShsYW5lLngsIGxhbmUueSwgNDQsIDB4ZDlhMDQzLCAwLjI4KTtcbiAgICAgIHdhcm4uc2V0U3Ryb2tlU3R5bGUoMywgMHhiODMyMjcsIDAuOSk7XG4gICAgICB3YXJuLnNldERlcHRoKGxhbmUueSAtIDMwKTtcbiAgICAgIHRoaXMuaGF6YXJkcy5wdXNoKHtcbiAgICAgICAgeDogbGFuZS54LFxuICAgICAgICB5OiBsYW5lLnkgLSAyNjAsXG4gICAgICAgIHRhcmdldFg6IGxhbmUueCxcbiAgICAgICAgdGFyZ2V0WTogbGFuZS55LFxuICAgICAgICBwaGFzZTogJ3dhcm4nLFxuICAgICAgICB0aW1lcjogMS4xNSxcbiAgICAgICAgd2FybmluZ0NpcmNsZTogd2FybixcbiAgICAgICAgaGl0UGxheWVyOiBmYWxzZSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLmhhemFyZHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGggPSB0aGlzLmhhemFyZHNbaV07XG4gICAgICBpZiAoaC5waGFzZSA9PT0gJ3dhcm4nKSB7XG4gICAgICAgIGgudGltZXIgLT0gZHQ7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC44NSArIE1hdGguc2luKHRoaXMudGltZS5ub3cgKiAwLjAyKSAqIDAuMTU7XG4gICAgICAgIGgud2FybmluZ0NpcmNsZS5zZXRTY2FsZShwdWxzZSk7XG4gICAgICAgIGlmIChoLnRpbWVyIDw9IDApIHtcbiAgICAgICAgICBoLnBoYXNlID0gJ3JvbGwnO1xuICAgICAgICAgIGgudGltZXIgPSAxLjQ7XG4gICAgICAgICAgaC5sb2dTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShoLnRhcmdldFgsIGgudGFyZ2V0WSAtIDE4MCwgJ2ZhbGxpbmdfbG9nJyk7XG4gICAgICAgICAgaC5sb2dTcHJpdGUuc2V0U2NhbGUoMC4yOCk7XG4gICAgICAgICAgaC5sb2dTcHJpdGUuc2V0RGVwdGgoaC50YXJnZXRZICsgMTApO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgndGltYmVyJywgeyB2b2x1bWU6IDAuNiB9KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChoLnBoYXNlID09PSAncm9sbCcpIHtcbiAgICAgICAgaC50aW1lciAtPSBkdDtcbiAgICAgICAgaWYgKGgubG9nU3ByaXRlKSB7XG4gICAgICAgICAgaWYgKGgubG9nU3ByaXRlLnkgPCBoLnRhcmdldFkpIHtcbiAgICAgICAgICAgIGgubG9nU3ByaXRlLnkgPSBNYXRoLm1pbihoLnRhcmdldFksIGgubG9nU3ByaXRlLnkgKyA1ODAgKiBkdCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIFJvbGwgc2xpZ2h0bHkgZG93bmhpbGwgdG8gdGhlIGxlZnRcbiAgICAgICAgICAgIGgubG9nU3ByaXRlLnggLT0gOTUgKiBkdDtcbiAgICAgICAgICAgIGgubG9nU3ByaXRlLnJvdGF0aW9uIC09IDIuNCAqIGR0O1xuICAgICAgICAgIH1cbiAgICAgICAgICBoLmxvZ1Nwcml0ZS5zZXREZXB0aChoLmxvZ1Nwcml0ZS55KTtcblxuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICFoLmhpdFBsYXllciAmJlxuICAgICAgICAgICAgdGhpcy5wbGF5ZXJTdHVuVGltZXIgPD0gMCAmJlxuICAgICAgICAgICAgUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCBoLmxvZ1Nwcml0ZS54LCBoLmxvZ1Nwcml0ZS55KSA8IDQ2XG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICBoLmhpdFBsYXllciA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLm9uUGxheWVySGl0QnlUaW1iZXIoaC5sb2dTcHJpdGUueCwgaC5sb2dTcHJpdGUueSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGgudGltZXIgPD0gMCkge1xuICAgICAgICAgIGgud2FybmluZ0NpcmNsZS5kZXN0cm95KCk7XG4gICAgICAgICAgaC5sb2dTcHJpdGU/LmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLmhhemFyZHMuc3BsaWNlKGksIDEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvblBsYXllckhpdEJ5VGltYmVyKGh4OiBudW1iZXIsIGh5OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXllclN0dW5UaW1lciA9IDAuNjtcbiAgICB0aGlzLnBsYXllckFuaW0gPSAncmFuZ2VyX2h1cnQnO1xuICAgIHRoaXMuYXBwbHlBbmltVG9TcHJpdGUodGhpcy5wbGF5ZXIsICdyYW5nZXJfaHVydCcsIHRydWUpO1xuICAgIHRoaXMucGxheWVyLmFuaW1zLnRpbWVTY2FsZSA9IDE7XG5cbiAgICBjb25zdCBkeCA9IHRoaXMucGxheWVyLnggLSBoeDtcbiAgICBjb25zdCBkeSA9IHRoaXMucGxheWVyLnkgLSBoeTtcbiAgICBjb25zdCBtYWcgPSBNYXRoLm1heCgxLCBNYXRoLmh5cG90KGR4LCBkeSkpO1xuICAgICh0aGlzLnBsYXllci5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5KS5zZXRWZWxvY2l0eSgoZHggLyBtYWcpICogMjEwLCAoZHkgLyBtYWcpICogMjEwKTtcblxuICAgIHRoaXMuYXVkaW8ucGxheSgndGltYmVyJywgeyB2b2x1bWU6IDAuODUgfSk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjAwLCAwLjAwOCk7XG4gICAgdGhpcy5tZXRyaWNzLnRydXN0ID0gTWF0aC5tYXgoMCwgdGhpcy5tZXRyaWNzLnRydXN0IC0gNSk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55IC0gNTQsICdUSU1CRVIhJywgJyNhOTI2MWQnKTtcbiAgICB0aGlzLmh1ZC5zaG93VG9hc3QoJ1dhdGNoIG91dCBmb3IgZmFsbGluZyB0aW1iZXIgb24gd2lsZGVybmVzcyB0cmFpbHMhJywgdHJ1ZSwgMjQwMCk7XG4gICAgdGhpcy5jaGVja1dpbkxvc3MoKTtcbiAgfVxuXG4gIC8vID09PT09IElORFVTVFJJQUwgQkFST04gUEFUUk9MIE5QQ3MgPT09PT1cbiAgcHJpdmF0ZSB1cGRhdGVCYXJvbnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLmJhcm9ucykge1xuICAgICAgaWYgKGIud2FpdFRpbWVyID4gMCkge1xuICAgICAgICBiLndhaXRUaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKGIuYW5pbSAhPT0gJ2Jhcm9uX2lkbGUnKSB7XG4gICAgICAgICAgYi5hbmltID0gJ2Jhcm9uX2lkbGUnO1xuICAgICAgICAgIHRoaXMuYXBwbHlBbmltVG9TcHJpdGUoYi5zcHJpdGUsICdiYXJvbl9pZGxlJywgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGIud2FpdFRpbWVyIDw9IDApIHtcbiAgICAgICAgICBiLnRhcmdldFggPSBiLmhvbWVYICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMTEwLCAxMTApO1xuICAgICAgICAgIGIudGFyZ2V0WSA9IGIuaG9tZVkgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC01MCwgNTUpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkeCA9IGIudGFyZ2V0WCAtIGIuc3ByaXRlLng7XG4gICAgICAgIGNvbnN0IGR5ID0gYi50YXJnZXRZIC0gYi5zcHJpdGUueTtcbiAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgICAgaWYgKGRpc3QgPCAxMCkge1xuICAgICAgICAgIGIud2FpdFRpbWVyID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuNCwgMi44KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBzcGVlZCA9IDc4O1xuICAgICAgICAgIGIuc3ByaXRlLnggKz0gKGR4IC8gZGlzdCkgKiBzcGVlZCAqIGR0O1xuICAgICAgICAgIGIuc3ByaXRlLnkgKz0gKGR5IC8gZGlzdCkgKiBzcGVlZCAqIGR0O1xuICAgICAgICAgIGIuc3ByaXRlLnNldEZsaXBYKGR4IDwgLTEpO1xuICAgICAgICAgIGIuc3ByaXRlLnNldERlcHRoKGIuc3ByaXRlLnkpO1xuICAgICAgICAgIGlmIChiLmFuaW0gIT09ICdiYXJvbl93YWxrJykge1xuICAgICAgICAgICAgYi5hbmltID0gJ2Jhcm9uX3dhbGsnO1xuICAgICAgICAgICAgdGhpcy5hcHBseUFuaW1Ub1Nwcml0ZShiLnNwcml0ZSwgJ2Jhcm9uX3dhbGsnLCB0cnVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduUnVub2ZmU2xpY2soKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucnVub2ZmU2xpY2tzLmxlbmd0aCA+PSA2KSByZXR1cm47XG4gICAgY29uc3QgcnkgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDI0MCwgOTYwKTtcbiAgICBjb25zdCByeCA9IDEwMTAgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0yNCwgMjQpO1xuICAgIGNvbnN0IHNsaWNrID0gdGhpcy5hZGQuZWxsaXBzZShyeCwgcnksIDU4LCAyOCwgMHg2ZjUzMjgsIDAuNjUpO1xuICAgIHNsaWNrLnNldERlcHRoKC04NSk7XG4gICAgdGhpcy5ydW5vZmZTbGlja3MucHVzaChzbGljayk7XG4gIH1cblxuICBwcml2YXRlIGNsZWFyT25lUnVub2ZmKCk6IHZvaWQge1xuICAgIGNvbnN0IHNsaWNrID0gdGhpcy5ydW5vZmZTbGlja3MucG9wKCk7XG4gICAgc2xpY2s/LmRlc3Ryb3koKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGFzc2l2ZUJhbGFuY2UoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucGFzc2l2ZURyYWluVGltZXIgKz0gZHQ7XG4gICAgaWYgKHRoaXMucGFzc2l2ZURyYWluVGltZXIgPj0gMS4wKSB7XG4gICAgICB0aGlzLnBhc3NpdmVEcmFpblRpbWVyIC09IDEuMDtcbiAgICAgIC8vIEdlbnRsZSBwcmVzc3VyZSBpZiBhbnkgcGlsbGFyIGlzIGxvd1xuICAgICAgY29uc3QgbG93UGlsbGFycyA9IFt0aGlzLm1ldHJpY3MuaGVhbHRoLCB0aGlzLm1ldHJpY3MuZm9yZXN0cnksIHRoaXMubWV0cmljcy5jaXZpY10uZmlsdGVyKCh2KSA9PiB2IDwgMzUpLmxlbmd0aDtcbiAgICAgIGlmIChsb3dQaWxsYXJzID4gMCkge1xuICAgICAgICB0aGlzLm1ldHJpY3MudHJ1c3QgPSBNYXRoLm1heCgwLCB0aGlzLm1ldHJpY3MudHJ1c3QgLSBsb3dQaWxsYXJzICogMS40KTtcbiAgICAgICAgdGhpcy5jaGVja1dpbkxvc3MoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVdheWZpbmRlcnMoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgY29uc3QgdmlldyA9IGNhbS53b3JsZFZpZXc7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IHBhZFggPSA0MjtcbiAgICBjb25zdCBwYWRUb3AgPSA5NDtcbiAgICBjb25zdCBwYWRCb3R0b20gPSA3NDtcblxuICAgIGxldCBpZHggPSAwO1xuICAgIGZvciAoY29uc3QgdHYgb2YgdGhpcy50YXNrcy52YWx1ZXMoKSkge1xuICAgICAgaWYgKGlkeCA+PSB0aGlzLndheWZpbmRlcnMubGVuZ3RoKSBicmVhaztcbiAgICAgIGNvbnN0IGluVmlldyA9XG4gICAgICAgIHR2LnRhc2sueCA+PSB2aWV3LnggKyAyOCAmJlxuICAgICAgICB0di50YXNrLnggPD0gdmlldy5yaWdodCAtIDI4ICYmXG4gICAgICAgIHR2LnRhc2sueSA+PSB2aWV3LnkgKyAyOCAmJlxuICAgICAgICB0di50YXNrLnkgPD0gdmlldy5ib3R0b20gLSAyODtcblxuICAgICAgaWYgKGluVmlldykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHdmID0gdGhpcy53YXlmaW5kZXJzW2lkeCsrXTtcbiAgICAgIGNvbnN0IGN4ID0gdmlldy5jZW50ZXJYO1xuICAgICAgY29uc3QgY3kgPSB2aWV3LmNlbnRlclk7XG4gICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIodHYudGFzay55IC0gY3ksIHR2LnRhc2sueCAtIGN4KTtcbiAgICAgIGNvbnN0IGhhbGZXID0gdyAvIDIgLSBwYWRYO1xuICAgICAgY29uc3QgaGFsZkggPSAoaCAtIHBhZFRvcCAtIHBhZEJvdHRvbSkgLyAyO1xuXG4gICAgICBjb25zdCBjb3MgPSBNYXRoLmNvcyhhbmdsZSk7XG4gICAgICBjb25zdCBzaW4gPSBNYXRoLnNpbihhbmdsZSk7XG4gICAgICBjb25zdCB0eCA9IE1hdGguYWJzKGNvcykgPiAwLjAwMSA/IGhhbGZXIC8gTWF0aC5hYnMoY29zKSA6IDk5OTk7XG4gICAgICBjb25zdCB0eSA9IE1hdGguYWJzKHNpbikgPiAwLjAwMSA/IGhhbGZIIC8gTWF0aC5hYnMoc2luKSA6IDk5OTk7XG4gICAgICBjb25zdCB0ID0gTWF0aC5taW4odHgsIHR5KTtcblxuICAgICAgY29uc3Qgc3ggPSB3IC8gMiArIGNvcyAqIHQ7XG4gICAgICBjb25zdCBzeSA9IHBhZFRvcCArIGhhbGZIICsgc2luICogdDtcblxuICAgICAgY29uc3Qgc3Ryb2tlQ29sID0gdHYudGFzay5raW5kID09PSAnZm9vZCcgPyAweGI4NDIyOCA6IHR2LnRhc2sua2luZCA9PT0gJ2ZvcmVzdHJ5JyA/IDB4MjI2YjNhIDogMHgyNjU5ODU7XG4gICAgICBjb25zdCBnbHlwaCA9IHR2LnRhc2sua2luZCA9PT0gJ2Zvb2QnID8gJ0YnIDogdHYudGFzay5raW5kID09PSAnZm9yZXN0cnknID8gJ1AnIDogJ0MnO1xuXG4gICAgICB3Zi5jb250YWluZXIuc2V0UG9zaXRpb24oc3gsIHN5KTtcbiAgICAgIHdmLmJnLnNldFN0cm9rZVN0eWxlKDMsIHN0cm9rZUNvbCk7XG4gICAgICB3Zi5sYWJlbC5zZXRUZXh0KGdseXBoKTtcbiAgICAgIHdmLmNvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSBpZHg7IGkgPCB0aGlzLndheWZpbmRlcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHRoaXMud2F5ZmluZGVyc1tpXS5jb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkNvbmZldHRpKHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY29sb3JzID0gWzB4MmM3YTRiLCAweGQ5YTA0MywgMHhiODQyMjgsIDB4ZjZlZGQ5LCAweDI2NTk4NV07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxODsgaSsrKSB7XG4gICAgICBjb25zdCByZWN0ID0gdGhpcy5hZGQucmVjdGFuZ2xlKHgsIHkgLSAyMCwgOCwgNSwgY29sb3JzW2kgJSBjb2xvcnMubGVuZ3RoXSk7XG4gICAgICByZWN0LnNldERlcHRoKDEwMDApO1xuICAgICAgY29uc3QgYW5nbGUgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigzNiwgOTgpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogcmVjdCxcbiAgICAgICAgeDogeCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QsXG4gICAgICAgIHk6IHkgLSAyMCArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QgLSAxOCxcbiAgICAgICAgYW5nbGU6IFBoYXNlci5NYXRoLkJldHdlZW4oLTI0MCwgMjQwKSxcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIGR1cmF0aW9uOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDUyMCwgODIwKSxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiByZWN0LmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjZjZlZGQ5JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDEwMDEpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHQsXG4gICAgICB5OiB5IC0gNDIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tXaW5Mb3NzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5yZWZvcm1zQ29tcGxldGVkID49IFJFRk9STVNfVEFSR0VUKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnZpY3RvcnkgPSB0cnVlO1xuICAgICAgdGhpcy5lbmRSZWFzb24gPSAnJztcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgndmljdG9yeScsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICAgICAgdGhpcy5odWQuc2V0SW50ZXJhY3RQcm9tcHQobnVsbCk7XG4gICAgICB0aGlzLmh1ZC5yZW5kZXJTdGF0ZSh0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1ldHJpY3MudHJ1c3QgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyTG9zcygnUHVibGljIFRydXN0IGNvbGxhcHNlZFx1MjAxNHZvdGVycyBwZXRpdGlvbmVkIGZvciBhbiBFbGVjdG9yYWwgUmVjYWxsIScpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tZXRyaWNzLmhlYWx0aCA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJMb3NzKCdVbmNoZWNrZWQgYWR1bHRlcmF0ZWQgZm9vZCAmIG1lZGljaW5lcyBzcGFya2VkIGEgUHVibGljIEhlYWx0aCBjcmlzaXMhJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLm1ldHJpY3MuZm9yZXN0cnkgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyTG9zcygnSW5kdXN0cmlhbCBydW5vZmYgYW5kIHJlY2tsZXNzIGNsZWFyLWN1dHRpbmcgZGV2YXN0YXRlZCB0aGUgdmFsbGV5IHdhdGVyc2hlZCEnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubWV0cmljcy5jaXZpYyA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJMb3NzKCdJbmR1c3RyaWFsIGJhcm9ucyBkZWZlYXRlZCBjaXZpYyByZWZvcm1zIGFuZCBmb3JjZWQgeW91ciBvZmZpY2UgaW50byByZWNhbGwhJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyTG9zcyhyZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Vycm9yJywgeyB2b2x1bWU6IDAuODUgfSk7XG4gICAgdGhpcy5odWQuc2V0SW50ZXJhY3RQcm9tcHQobnVsbCk7XG4gICAgdGhpcy5odWQucmVuZGVyU3RhdGUodGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICByZWZvcm1zQ29tcGxldGVkOiB0aGlzLnJlZm9ybXNDb21wbGV0ZWQsXG4gICAgICByZWZvcm1zVGFyZ2V0OiBSRUZPUk1TX1RBUkdFVCxcbiAgICAgIGNvcnJlY3REZWNpc2lvbnM6IHRoaXMuY29ycmVjdERlY2lzaW9ucyxcbiAgICAgIG1pc3Rha2VzOiB0aGlzLm1pc3Rha2VzLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICAgIG1ldHJpY3M6IHsgLi4udGhpcy5tZXRyaWNzIH0sXG4gICAgICBhY3RpdmVUYXNrQ291bnQ6IHRoaXMudGFza3Muc2l6ZSxcbiAgICAgIG1vZGFsT3BlbjogdGhpcy5odWQgPyB0aGlzLmh1ZC5pc01vZGFsT3BlbigpIDogZmFsc2UsXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgTWF0aC5jZWlsKHRoaXMubWV0cmljcy50cnVzdCAvIDI1KSksXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogTWF0aC5yb3VuZCh0aGlzLnBsYXllcj8ueCA/PyAwKSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnBsYXllcj8ueSA/PyAwKSxcbiAgICAgICAgc3R1bm5lZDogdGhpcy5wbGF5ZXJTdHVuVGltZXIgPiAwLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2luZG93U3RhdGUoKTogdm9pZCB7XG4gICAgaWYgKHdpbmRvdy5nYW1lKSB7XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZSA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDaXZpY0Nhc2UsIEZvb2RDYXNlLCBGb3Jlc3RyeUNhc2UgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBGT09EX0NBU0VTOiBGb29kQ2FzZVtdID0gW1xuICB7XG4gICAgaWQ6ICdmb29kX3RvbmljJyxcbiAgICBwcm9kdWN0TmFtZTogXCJEci4gU25lbGxpbmcncyBHb2xkZW4gQ291Z2ggRWxpeGlyXCIsXG4gICAgcHJvZHVjZXI6ICdTbmVsbGluZyBQYXRlbnQgQXBvdGhlY2FyeScsXG4gICAgbGFiZWxDbGFpbTogJ1B1cmUgTW91bnRhaW4gSG9uZXkgJiBXaGl0ZSBQaW5lIFNhcCcsXG4gICAgbGFiUmVzdWx0OiAnNDQlIEdyYWluIEFsY29ob2wsIFVubGlzdGVkIE9waXVtIEV4dHJhY3QgJiBCcm93biBTdWdhcicsXG4gICAgY29ycmVjdEFjdGlvbjogJ2NvbmRlbW4nLFxuICAgIGV4cGxhbmF0aW9uOiAnMTkwNiBQdXJlIEZvb2QgJiBEcnVnIEFjdCBiYW5zIHVuZGlzY2xvc2VkIG5hcmNvdGljcyBhbmQgZmFsc2UgY3VyYXRpdmUgbGFiZWxzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zvb2RfYnV0dGVyJyxcbiAgICBwcm9kdWN0TmFtZTogJ0Nhc2NhZGUgVmFsbGV5IENyZWFtZXJ5IEJ1dHRlcicsXG4gICAgcHJvZHVjZXI6ICdDYXNjYWRlIEZhcm1lcnMgQ28tb3AnLFxuICAgIGxhYmVsQ2xhaW06ICdDdWx0dXJlZCBHcmFkZS1BIENyZWFtICYgU2VhIFNhbHQgKDEgbGIgTmV0KScsXG4gICAgbGFiUmVzdWx0OiAnUHVyZSBQYXN0ZXVyaXplZCBDcmVhbSwgMS40JSBTZWEgU2FsdCwgQWNjdXJhdGUgV2VpZ2h0JyxcbiAgICBjb3JyZWN0QWN0aW9uOiAnYXBwcm92ZScsXG4gICAgZXhwbGFuYXRpb246ICdDbGVhbiBpbmdyZWRpZW50cyBhbmQgaG9uZXN0IG5ldC13ZWlnaHQgbGFiZWxpbmcgcGFzcyBmZWRlcmFsIGluc3BlY3Rpb24uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9vZF9iZWVmJyxcbiAgICBwcm9kdWN0TmFtZTogJ0FwZXggUHJpbWUgUG90dGVkIEJlZWYnLFxuICAgIHByb2R1Y2VyOiAnVW5pb24gUGFja2luZyBTeW5kaWNhdGUnLFxuICAgIGxhYmVsQ2xhaW06ICdTZWxlY3QgUHJpbWUgQmVlZiAmIE5hdHVyYWwgU3BpY2VzJyxcbiAgICBsYWJSZXN1bHQ6ICdTcG9pbGVkIFRyaW1taW5ncyBNYXNrZWQgd2l0aCBCb3JheCAmIFJlZCBDb2FsLVRhciBEeWUnLFxuICAgIGNvcnJlY3RBY3Rpb246ICdjb25kZW1uJyxcbiAgICBleHBsYW5hdGlvbjogJ0NoZW1pY2FsIHByZXNlcnZhdGl2ZXMgbWFza2luZyBzcG9pbGVkIG1lYXQgdmlvbGF0ZSBmZWRlcmFsIHB1cml0eSBzdGFuZGFyZHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9vZF9tYXBsZScsXG4gICAgcHJvZHVjdE5hbWU6ICdTdW5jcmVzdCBQdXJlIFZlcm1vbnQgTWFwbGUgU3lydXAnLFxuICAgIHByb2R1Y2VyOiAnU3VuY3Jlc3QgU3VnYXJidXNoJyxcbiAgICBsYWJlbENsYWltOiAnMTAwJSBQdXJlIEJvaWxlZCBNYXBsZSBTYXAnLFxuICAgIGxhYlJlc3VsdDogJ1ZlcmlmaWVkIFB1cmUgTWFwbGUgU2FwLCBTZWFsZWQgR2xhc3MgQm90dGxlLCBaZXJvIEZpbGxlcnMnLFxuICAgIGNvcnJlY3RBY3Rpb246ICdhcHByb3ZlJyxcbiAgICBleHBsYW5hdGlvbjogJ1VuYWR1bHRlcmF0ZWQgc3lydXAgd2l0aCB0cnV0aGZ1bCBvcmlnaW4gbGFiZWxpbmcgaXMgYXBwcm92ZWQgZm9yIG1hcmtldC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmb29kX2Ryb3BzJyxcbiAgICBwcm9kdWN0TmFtZTogXCJNcnMuIEZpbmNoJ3MgU29vdGhpbmcgSW5mYW50IERyb3BzXCIsXG4gICAgcHJvZHVjZXI6ICdGaW5jaCBSZW1lZHkgV29ya3MnLFxuICAgIGxhYmVsQ2xhaW06ICdHZW50bGUgQ2hhbW9taWxlICYgUGVwcGVybWludCBUZWEnLFxuICAgIGxhYlJlc3VsdDogJ0NvbnRhaW5zIENobG9yb2Zvcm0gJiBVbmxhYmVsZWQgTW9ycGhpbmUgU3VsZmF0ZScsXG4gICAgY29ycmVjdEFjdGlvbjogJ2NvbmRlbW4nLFxuICAgIGV4cGxhbmF0aW9uOiAnRGFuZ2Vyb3VzIHVubGlzdGVkIHNlZGF0aXZlcyBpbiBjaGlsZHJlblx1MjAxOXMgdG9uaWNzIG11c3QgYmUgY29uZGVtbmVkIGltbWVkaWF0ZWx5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zvb2Rfb2F0cycsXG4gICAgcHJvZHVjdE5hbWU6ICdIZWFydGxhbmQgUm9sbGVkIEJyZWFrZmFzdCBPYXRzJyxcbiAgICBwcm9kdWNlcjogJ0hlYXJ0bGFuZCBHcmFpbiBNaWxsJyxcbiAgICBsYWJlbENsYWltOiAnV2hvbGUtR3JhaW4gS2lsbi1Ub2FzdGVkIE9hdHMnLFxuICAgIGxhYlJlc3VsdDogJ0NsZWFuIEh1bGxlZCBPYXRzLCBaZXJvIENoYWxrIEZpbGxlciwgU2VhbGVkIFRpbicsXG4gICAgY29ycmVjdEFjdGlvbjogJ2FwcHJvdmUnLFxuICAgIGV4cGxhbmF0aW9uOiAnV2hvbGVzb21lIGdyYWluIHdpdGggYWNjdXJhdGUgcGFja2FnaW5nIHBhc3NlcyBpbnNwZWN0aW9uLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zvb2RfY2F0c3VwJyxcbiAgICBwcm9kdWN0TmFtZTogJ1JlZCBTdGFyIFZpbmUgVG9tYXRvIENhdHN1cCcsXG4gICAgcHJvZHVjZXI6ICdSZWQgU3RhciBDYW5uZXJ5JyxcbiAgICBsYWJlbENsYWltOiAnRnJlc2ggUmlwZSBUb21hdG9lcyAmIENpZGVyIFZpbmVnYXInLFxuICAgIGxhYlJlc3VsdDogJ01vc3RseSBQdW1wa2luIFB1bHAsIFNvZGl1bSBCZW56b2F0ZSAmIEFuaWxpbmUgUmVkIER5ZScsXG4gICAgY29ycmVjdEFjdGlvbjogJ2NvbmRlbW4nLFxuICAgIGV4cGxhbmF0aW9uOiAnU3Vic3RpdHV0ZWQgcHVscCBkeWVkIHRvIGltaXRhdGUgdG9tYXRvZXMgaXMgbWlzYnJhbmRlZCBhbmQgYWR1bHRlcmF0ZWQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9vZF9hc3BpcmluJyxcbiAgICBwcm9kdWN0TmFtZTogJ01vdW50YWluIFNwcmluZyBBcG90aGVjYXJ5IFRhYmxldHMnLFxuICAgIHByb2R1Y2VyOiAnTW91bnRhaW4gU3ByaW5nIFBoYXJtYWNhbCcsXG4gICAgbGFiZWxDbGFpbTogJzUgR3JhaW5zIEFjZXR5bHNhbGljeWxpYyBBY2lkIHBlciBUYWJsZXQnLFxuICAgIGxhYlJlc3VsdDogJ0V4YWN0IDUuMCBHcmFpbnMgUHVyZSBDb21wb3VuZCwgVmVyaWZpZWQgUHVyaXR5IFNlYWwnLFxuICAgIGNvcnJlY3RBY3Rpb246ICdhcHByb3ZlJyxcbiAgICBleHBsYW5hdGlvbjogJ0FjY3VyYXRlIGRvc2FnZSBhbmQgdmVyaWZpZWQgcGhhcm1hY2V1dGljYWwgcHVyaXR5IG1lZXQgZmVkZXJhbCBsYXcuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9vZF9wZWFzJyxcbiAgICBwcm9kdWN0TmFtZTogJ0Nyb3duIEJyYW5kIFN3ZWV0IEdhcmRlbiBQZWFzJyxcbiAgICBwcm9kdWNlcjogJ0Nyb3duIENhbm5pbmcgVHJ1c3QnLFxuICAgIGxhYmVsQ2xhaW06ICdZb3VuZyBHcmVlbiBQZWFzIGluIExpZ2h0IEJyaW5lJyxcbiAgICBsYWJSZXN1bHQ6ICdBZ2VkIERyeSBQZWFzIFRyZWF0ZWQgd2l0aCBUb3hpYyBDb3BwZXIgU3VsZmF0ZSBmb3IgQnJpZ2h0IEdyZWVuIENvbG9yJyxcbiAgICBjb3JyZWN0QWN0aW9uOiAnY29uZGVtbicsXG4gICAgZXhwbGFuYXRpb246ICdDb3BwZXIgc2FsdHMgdXNlZCB0byBmYWtlIGZyZXNobmVzcyBhcmUgdG94aWMgYWR1bHRlcmFudHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9vZF9zYWxtb24nLFxuICAgIHByb2R1Y3ROYW1lOiAnUGFjaWZpYyBBbGRlci1TbW9rZWQgU2FsbW9uJyxcbiAgICBwcm9kdWNlcjogJ0NvbHVtYmlhIFJpdmVyIFNtb2tlaG91c2UnLFxuICAgIGxhYmVsQ2xhaW06ICdXaWxkIENoaW5vb2sgU2FsbW9uICYgU2VhIFNhbHQnLFxuICAgIGxhYlJlc3VsdDogJ0ZyZXNoIFByb3Blcmx5IEN1cmVkIFNhbG1vbiwgQWlydGlnaHQgVGluLCBIb25lc3QgTGFiZWwnLFxuICAgIGNvcnJlY3RBY3Rpb246ICdhcHByb3ZlJyxcbiAgICBleHBsYW5hdGlvbjogJ1NhZmUgY3VyaW5nIGFuZCB0cnV0aGZ1bCBsYWJlbGluZyBwYXNzIFB1cmUgRm9vZCBpbnNwZWN0aW9uLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgRk9SRVNUUllfQ0FTRVM6IEZvcmVzdHJ5Q2FzZVtdID0gW1xuICB7XG4gICAgaWQ6ICdmb3JfZ29yZ2UnLFxuICAgIHBhcmNlbE5hbWU6ICdDZWRhciBHb3JnZSBSaXZlcmJhbmsnLFxuICAgIHRlcnJhaW46ICdTdGVlcCA0MFx1MDBCMCBjYW55b24gc2xvcGUgZGlyZWN0bHkgYWJvdmUgdGhlIHRvd24gd2F0ZXIgcmVzZXJ2b2lyLicsXG4gICAgaHlkcm9sb2d5OiAnQ2xlYXItY3V0dGluZyBoZXJlIHdpbGwgdHJpZ2dlciBtdWRzbGlkZXMgYW5kIGluZHVzdHJpYWwgc2lsdCBydW5vZmYgaW50byBkcmlua2luZyB3YXRlci4nLFxuICAgIGNvcnJlY3RBY3Rpb246ICd3YXRlcnNoZWQnLFxuICAgIGV4cGxhbmF0aW9uOiAnUHJvdGVjdGluZyBzdGVlcCByaXZlcmJhbmtzIHNhZmVndWFyZHMgbXVuaWNpcGFsIGRyaW5raW5nIHdhdGVyIGZyb20gcnVub2ZmLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zvcl9wbGF0ZWF1JyxcbiAgICBwYXJjZWxOYW1lOiAnU3VubGl0IFBsYXRlYXUgUGluZSBTdGFuZCcsXG4gICAgdGVycmFpbjogJ0ZsYXQgZHJ5IHVwbGFuZCByaWRnZSAyIG1pbGVzIGF3YXkgZnJvbSBhbnkgc3RyZWFtLicsXG4gICAgaHlkcm9sb2d5OiAnTWF0dXJlIHVuaWZvcm0gcG9uZGVyb3NhIHBpbmVzIHJlYWR5IGZvciBzZWxlY3RpdmUgaGFydmVzdCAmIHJlcGxhbnRpbmcuJyxcbiAgICBjb3JyZWN0QWN0aW9uOiAndGltYmVyJyxcbiAgICBleHBsYW5hdGlvbjogJ1N1c3RhaW5hYmxlIHNlbGVjdGl2ZSBsb2dnaW5nIG9uIGZsYXQgdXBsYW5kcyBzdXBwbGllcyBsdW1iZXIgd2l0aG91dCBoYXJtaW5nIHN0cmVhbXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9yX2hlYWR3YXRlcnMnLFxuICAgIHBhcmNlbE5hbWU6ICdFbWVyYWxkIENyZWVrIEhlYWR3YXRlcnMnLFxuICAgIHRlcnJhaW46ICdGcmFnaWxlIGFscGluZSBzcHJpbmdzIGFuZCBtb3NzIGJlZHMgZmVlZGluZyB2YWxsZXkgb3JjaGFyZHMuJyxcbiAgICBoeWRyb2xvZ3k6ICdQcmltYXJ5IHNub3dtZWx0IHJlY2hhcmdlIHpvbmUgZm9yIHRoZSBlbnRpcmUgdmFsbGV5IHJpdmVyLicsXG4gICAgY29ycmVjdEFjdGlvbjogJ3dhdGVyc2hlZCcsXG4gICAgZXhwbGFuYXRpb246ICdIZWFkd2F0ZXIgc3ByaW5ncyBtdXN0IGJlIHByZXNlcnZlZCBhcyBwcm90ZWN0ZWQgd2F0ZXJzaGVkIHpvbmVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zvcl9vYWtyaWRnZScsXG4gICAgcGFyY2VsTmFtZTogJ09ha3JpZGdlIE1pbGwgVHJhY3QnLFxuICAgIHRlcnJhaW46ICdMZXZlbCBncmF2ZWwgYmVuY2ggYmVzaWRlIGFuIGV4aXN0aW5nIHJhaWwgc3B1ci4nLFxuICAgIGh5ZHJvbG9neTogJ05vIHdldGxhbmRzIG9yIGNyZWVrczsgY2VydGlmaWVkIDIwLXllYXIgcmVwbGFudGluZyByb3RhdGlvbiBwbGFuIGZpbGVkLicsXG4gICAgY29ycmVjdEFjdGlvbjogJ3RpbWJlcicsXG4gICAgZXhwbGFuYXRpb246ICdNYW5hZ2VkIHRpbWJlciBsYW5kcyBiYWxhbmNlIGVjb25vbWljIGx1bWJlciBuZWVkcyB3aXRoIHJlc3BvbnNpYmxlIHJlZm9yZXN0YXRpb24uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9yX3NlcXVvaWEnLFxuICAgIHBhcmNlbE5hbWU6ICdDYW55b24gUmltIE9sZC1Hcm93dGggR3JvdmUnLFxuICAgIHRlcnJhaW46ICczMDAteWVhci1vbGQgYW5jaWVudCBwaW5lcyBhbmNob3JpbmcgY2FueW9uIGNsaWZmcyBhbmQgc2NlbmljIHBhcmsgdmlzdGFzLicsXG4gICAgaHlkcm9sb2d5OiAnRGVlcCByb290IHN5c3RlbXMgc3RhYmlsaXplIGVyb3Npb24gYWJvdmUgdGhlIHJpdmVyIGJlbmQuJyxcbiAgICBjb3JyZWN0QWN0aW9uOiAnd2F0ZXJzaGVkJyxcbiAgICBleHBsYW5hdGlvbjogJ0lycmVwbGFjZWFibGUgb2xkLWdyb3d0aCBjYW55b24gcmltcyBiZWxvbmcgaW4gcGVybWFuZW50IE5hdGlvbmFsIFBhcmsgcHJvdGVjdGlvbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmb3JfZWFzdGZvcmsnLFxuICAgIHBhcmNlbE5hbWU6ICdFYXN0IEZvcmsgU2Vjb25kLUdyb3d0aCBTdGFuZCcsXG4gICAgdGVycmFpbjogJ0dlbnRsZSBzdW5saXQgaGlsbHNpZGUgb2YgZGVuc2UgeW91bmcgY29tbWVyY2lhbCBwaW5lcy4nLFxuICAgIGh5ZHJvbG9neTogJ1NlbGVjdGl2ZSB0aGlubmluZyBsb3dlcnMgd2lsZGZpcmUgcmlzayB3aGlsZSBrZWVwaW5nIGNhbm9weSBjb3ZlciBpbnRhY3QuJyxcbiAgICBjb3JyZWN0QWN0aW9uOiAndGltYmVyJyxcbiAgICBleHBsYW5hdGlvbjogJ1BsYW5uZWQgdGhpbm5pbmcgYW5kIG1hbmFnZWQgdGltYmVyIGtlZXAgY29tbWVyY2lhbCBmb3Jlc3RzIGhlYWx0aHkgYW5kIHByb2R1Y3RpdmUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm9yX21hcnNoJyxcbiAgICBwYXJjZWxOYW1lOiAnV2lsbG93IE1hcnNoIEZpbHRyYXRpb24gQmFzaW4nLFxuICAgIHRlcnJhaW46ICdMb3dsYW5kIHJpdmVyIG1hcnNoIGRvd25zdHJlYW0gZnJvbSB0aGUgY2FubmVyeSBkaXN0cmljdC4nLFxuICAgIGh5ZHJvbG9neTogJ05hdHVyYWwgcmVlZHMgZmlsdGVyIGluZHVzdHJpYWwgcnVub2ZmIGJlZm9yZSBpdCByZWFjaGVzIGRvd25zdHJlYW0gZmFybXMuJyxcbiAgICBjb3JyZWN0QWN0aW9uOiAnd2F0ZXJzaGVkJyxcbiAgICBleHBsYW5hdGlvbjogJ1JpcGFyaWFuIG1hcnNoZXMgYWN0IGFzIHZpdGFsIG5hdHVyYWwgZmlsdGVycyBhZ2FpbnN0IGluZHVzdHJpYWwgcnVub2ZmLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zvcl9jb3BwZXInLFxuICAgIHBhcmNlbE5hbWU6ICdDb3BwZXIgUmlkZ2UgQ29tbWVyY2lhbCBMb3QnLFxuICAgIHRlcnJhaW46ICdEcnkgcm9ja3kgc2FkZGxlIHdlbGwgb3V0c2lkZSB0aGUgcml2ZXIgZmxvb2RwbGFpbi4nLFxuICAgIGh5ZHJvbG9neTogJ0RyeSBzb2lsIHdpdGggemVybyBzdHJlYW0gY3Jvc3NpbmdzOyByZXBsYW50aW5nIGJvbmQgcGFpZCBpbiBmdWxsLicsXG4gICAgY29ycmVjdEFjdGlvbjogJ3RpbWJlcicsXG4gICAgZXhwbGFuYXRpb246ICdEZXNpZ25hdGluZyB1cGxhbmQgbG90cyBmb3IgbWFuYWdlZCB0aW1iZXIgcmVsaWV2ZXMgcHJlc3N1cmUgb24gZnJhZ2lsZSBwYXJrcy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENJVklDX0NBU0VTOiBDaXZpY0Nhc2VbXSA9IFtcbiAge1xuICAgIGlkOiAnY2l2X2NsZWFud2F0ZXInLFxuICAgIGNoYXJ0ZXJOYW1lOiAnQ2l0aXplbiBDbGVhbiBXYXRlciBQZXRpdGlvbicsXG4gICAgc2NlbmFyaW86ICcxMiwwMDAgcmVzaWRlbnRzIHNpZ24gYSBwZXRpdGlvbiB0byBwbGFjZSBhIGJyYW5kLW5ldyBDbGVhbiBSaXZlciBBY3QgZGlyZWN0bHkgb250byB0aGUgc3RhdGUgYmFsbG90LCBieXBhc3NpbmcgYSBzdGFsbGVkIGxlZ2lzbGF0dXJlLicsXG4gICAgY29ycmVjdEFjdGlvbjogJ2luaXRpYXRpdmUnLFxuICAgIGV4cGxhbmF0aW9uOiAnSW5pdGlhdGl2ZSBsZXRzIGNpdGl6ZW5zIHByb3Bvc2UgYW5kIHBsYWNlIG5ldyBsYXdzIGRpcmVjdGx5IG9uIHRoZSBiYWxsb3QgYnkgcGV0aXRpb24uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2l2X3JhaWxyb2FkJyxcbiAgICBjaGFydGVyTmFtZTogJ1JhaWxyb2FkIEZhcmUgSGlrZSBDaGFsbGVuZ2UnLFxuICAgIHNjZW5hcmlvOiAnU3RhdGUgbGF3bWFrZXJzIHF1aWV0bHkgcGFzc2VkIGEgYmlsbCByYWlzaW5nIHJhaWxyb2FkIGZyZWlnaHQgcmF0ZXMuIENpdGl6ZW5zIHBldGl0aW9uIGZvciBhIHB1YmxpYyB5ZXMtb3Itbm8gYmFsbG90IHZvdGUgdG8gYXBwcm92ZSBvciByZWplY3QgdGhlIGxhdy4nLFxuICAgIGNvcnJlY3RBY3Rpb246ICdyZWZlcmVuZHVtJyxcbiAgICBleHBsYW5hdGlvbjogJ1JlZmVyZW5kdW0gbGV0cyB2b3RlcnMgZGlyZWN0bHkgYXBwcm92ZSBvciByZWplY3QgYSBsYXcgYWxyZWFkeSBwYXNzZWQgYnkgdGhlIGxlZ2lzbGF0dXJlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Npdl9jb21taXNzaW9uZXInLFxuICAgIGNoYXJ0ZXJOYW1lOiAnQ29ycnVwdCBJbnNwZWN0b3IgT3VzdGVyJyxcbiAgICBzY2VuYXJpbzogJ0EgY2l0eSBoZWFsdGggY29tbWlzc2lvbmVyIGFjY2VwdGVkIGJyaWJlcyBmcm9tIHRoZSBQYWNraW5nIFRydXN0LiBWb3RlcnMgZ2F0aGVyIHNpZ25hdHVyZXMgZm9yIGEgc3BlY2lhbCBlbGVjdGlvbiB0byByZW1vdmUgaGltIGJlZm9yZSBoaXMgdGVybSBlbmRzLicsXG4gICAgY29ycmVjdEFjdGlvbjogJ3JlY2FsbCcsXG4gICAgZXhwbGFuYXRpb246ICdSZWNhbGwgbGV0cyB2b3RlcnMgaG9sZCBhIHNwZWNpYWwgZWxlY3Rpb24gdG8gcmVtb3ZlIGFuIGVsZWN0ZWQgb2ZmaWNpYWwgbWlkLXRlcm0uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2l2X2VpZ2h0aG91cicsXG4gICAgY2hhcnRlck5hbWU6ICdFaWdodC1Ib3VyIE1pbGwgU2FmZXR5IERyYWZ0JyxcbiAgICBzY2VuYXJpbzogJ01pbGwgd29ya2VycyBkcmFmdCBhIGJyYW5kLW5ldyBmYWN0b3J5IHNhZmV0eSBiaWxsIGFuZCBjb2xsZWN0IHZvdGVyIHNpZ25hdHVyZXMgdG8gcHV0IHRoZWlyIHByb3Bvc2FsIGRpcmVjdGx5IG9uIE5vdmVtYmVyXHUyMDE5cyBiYWxsb3QuJyxcbiAgICBjb3JyZWN0QWN0aW9uOiAnaW5pdGlhdGl2ZScsXG4gICAgZXhwbGFuYXRpb246ICdDaXRpemVucyBkcmFmdGluZyBhbmQgcGV0aXRpb25pbmcgYSBuZXcgbGF3IG9udG8gdGhlIGJhbGxvdCBpcyBhbiBJbml0aWF0aXZlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Npdl9wYXJrbGFuZCcsXG4gICAgY2hhcnRlck5hbWU6ICdQdWJsaWMgUGFya2xhbmQgU2FsZSBWZXRvJyxcbiAgICBzY2VuYXJpbzogJ1RoZSBsZWdpc2xhdHVyZSB2b3RlZCB0byBzZWxsIHN0YXRlIGZvcmVzdCBsYW5kIHRvIGEgbHVtYmVyIHN5bmRpY2F0ZS4gVm90ZXJzIGZvcmNlIHRoZSBwYXNzZWQgc3RhdHV0ZSBvbnRvIHRoZSBiYWxsb3QgdG8gc3RyaWtlIGl0IGRvd24uJyxcbiAgICBjb3JyZWN0QWN0aW9uOiAncmVmZXJlbmR1bScsXG4gICAgZXhwbGFuYXRpb246ICdQdXR0aW5nIGFuIGV4aXN0aW5nIGxlZ2lzbGF0aXZlIHN0YXR1dGUgdG8gYSBkaXJlY3QgcHVibGljIHZvdGUgaXMgYSBSZWZlcmVuZHVtLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Npdl9hbGRlcm1hbicsXG4gICAgY2hhcnRlck5hbWU6ICdCcmliZWQgQWxkZXJtYW4gUmVtb3ZhbCcsXG4gICAgc2NlbmFyaW86ICdBbiBhbGRlcm1hbiBibG9ja2VkIHB1cmUtbWlsayBpbnNwZWN0aW9ucyBhZnRlciB0YWtpbmcgc3RvY2sgZnJvbSBhIGRhaXJ5IG1vbm9wb2x5LiBSZXNpZGVudHMgcGV0aXRpb24gZm9yIGFuIGltbWVkaWF0ZSByZW1vdmFsIGVsZWN0aW9uLicsXG4gICAgY29ycmVjdEFjdGlvbjogJ3JlY2FsbCcsXG4gICAgZXhwbGFuYXRpb246ICdSZW1vdmluZyBhIGNvcnJ1cHQgb2ZmaWNpYWwgZnJvbSBvZmZpY2UgYmVmb3JlIHRlcm0gZW5kIHVzZXMgdGhlIFJlY2FsbC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaXZfcGFya2JvbmQnLFxuICAgIGNoYXJ0ZXJOYW1lOiAnTmVpZ2hib3Job29kIFBhcmsgQ2hhcnRlcicsXG4gICAgc2NlbmFyaW86ICdDaXZpYyBjbHVicyBkcmFmdCBhIG5ldyBtdW5pY2lwYWwgY2hhcnRlciBhbWVuZG1lbnQgZnVuZGluZyBwdWJsaWMgcGxheWdyb3VuZHMgYW5kIHN1Ym1pdCBwZXRpdGlvbnMgdG8gcGxhY2UgaXQgb24gdGhlIGJhbGxvdC4nLFxuICAgIGNvcnJlY3RBY3Rpb246ICdpbml0aWF0aXZlJyxcbiAgICBleHBsYW5hdGlvbjogJ1Byb3Bvc2luZyBhIG5ldyBjaGFydGVyIG1lYXN1cmUgYnkgY2l0aXplbiBwZXRpdGlvbiBpcyBhbiBJbml0aWF0aXZlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Npdl91dGlsaXR5JyxcbiAgICBjaGFydGVyTmFtZTogJ0dhcyBNb25vcG9seSBGcmFuY2hpc2UgVm90ZScsXG4gICAgc2NlbmFyaW86ICdDaXR5IGNvdW5jaWwgZ3JhbnRlZCBhIDUwLXllYXIgZ2FzIG1vbm9wb2x5LiBDaXRpemVucyBpbnZva2UgdGhlaXIgY2hhcnRlciByaWdodCB0byBwdXQgdGhlIGNvdW5jaWxcdTIwMTlzIG9yZGluYW5jZSB0byBhIGRpcmVjdCB2b3RlciB5ZXMvbm8gYmFsbG90LicsXG4gICAgY29ycmVjdEFjdGlvbjogJ3JlZmVyZW5kdW0nLFxuICAgIGV4cGxhbmF0aW9uOiAnU3VibWl0dGluZyBhIHBhc3NlZCBjb3VuY2lsIG9yZGluYW5jZSB0byB2b3RlciBhcHByb3ZhbCBvciByZWplY3Rpb24gaXMgYSBSZWZlcmVuZHVtLicsXG4gIH0sXG5dO1xuIiwgImltcG9ydCB7IEFjdGl2ZVRhc2ssIENpdmljQ2FzZSwgRm9vZENhc2UsIEZvcmVzdHJ5Q2FzZSwgR2FtZVNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZENhbGxiYWNrcyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuICBvbkludGVyYWN0Q2xpY2s6ICgpID0+IHZvaWQ7XG4gIG9uTW9kYWxDaG9pY2U6ICh0YXNrVWlkOiBzdHJpbmcsIGNob2ljZTogc3RyaW5nKSA9PiB2b2lkO1xuICBvbk1vZGFsQ2xvc2U6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBIdWRPdmVybGF5IHtcbiAgcHJpdmF0ZSBjYjogSHVkQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TdGFydDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY29udHJvbHNDb3B5OiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGh1ZFRvcDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkQm90dG9tOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxIZWFsdGg6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHZhbEZvcmVzdHJ5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxDaXZpYzogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdmFsVHJ1c3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJhckhlYWx0aDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYmFyRm9yZXN0cnk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJhckNpdmljOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBiYXJUcnVzdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdmFsU3RhbXBzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxTY29yZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0b2FzdEJhbm5lcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaW50ZXJhY3RQcm9tcHQ6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgcG9saWN5TW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsRGlzdHJpY3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsVGl0bGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsRXZpZGVuY2U6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsQWN0aW9uczogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxDbG9zZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgaW5rU3RhbXBGeDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbmRPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRLaWNrZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZFRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRTdGF0czogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzdGFydDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzdGFtcFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtb2RhbExvY2tlZCA9IGZhbHNlO1xuICBwcml2YXRlIGFjdGl2ZVRhc2tVaWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKGNiOiBIdWRDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2I7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IHRoaXMuZWwoJ3RpdGxlLW92ZXJsYXknKTtcbiAgICB0aGlzLmJ0blN0YXJ0ID0gdGhpcy5lbCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5jb250cm9sc0NvcHkgPSB0aGlzLmVsKCdjb250cm9scy1jb3B5Jyk7XG5cbiAgICB0aGlzLmh1ZFRvcCA9IHRoaXMuZWwoJ2h1ZC10b3AnKTtcbiAgICB0aGlzLmh1ZEJvdHRvbSA9IHRoaXMuZWwoJ2h1ZC1ib3R0b20nKTtcbiAgICB0aGlzLnZhbEhlYWx0aCA9IHRoaXMuZWwoJ3ZhbC1oZWFsdGgnKTtcbiAgICB0aGlzLnZhbEZvcmVzdHJ5ID0gdGhpcy5lbCgndmFsLWZvcmVzdHJ5Jyk7XG4gICAgdGhpcy52YWxDaXZpYyA9IHRoaXMuZWwoJ3ZhbC1jaXZpYycpO1xuICAgIHRoaXMudmFsVHJ1c3QgPSB0aGlzLmVsKCd2YWwtdHJ1c3QnKTtcbiAgICB0aGlzLmJhckhlYWx0aCA9IHRoaXMuZWwoJ2Jhci1oZWFsdGgnKTtcbiAgICB0aGlzLmJhckZvcmVzdHJ5ID0gdGhpcy5lbCgnYmFyLWZvcmVzdHJ5Jyk7XG4gICAgdGhpcy5iYXJDaXZpYyA9IHRoaXMuZWwoJ2Jhci1jaXZpYycpO1xuICAgIHRoaXMuYmFyVHJ1c3QgPSB0aGlzLmVsKCdiYXItdHJ1c3QnKTtcbiAgICB0aGlzLnZhbFN0YW1wcyA9IHRoaXMuZWwoJ3ZhbC1zdGFtcHMnKTtcbiAgICB0aGlzLnZhbFNjb3JlID0gdGhpcy5lbCgndmFsLXNjb3JlJyk7XG4gICAgdGhpcy5idG5NdXRlID0gdGhpcy5lbCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMudG9hc3RCYW5uZXIgPSB0aGlzLmVsKCd0b2FzdC1iYW5uZXInKTtcbiAgICB0aGlzLmludGVyYWN0UHJvbXB0ID0gdGhpcy5lbCgnaW50ZXJhY3QtcHJvbXB0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLnBvbGljeU1vZGFsID0gdGhpcy5lbCgncG9saWN5LW1vZGFsJyk7XG4gICAgdGhpcy5tb2RhbERpc3RyaWN0ID0gdGhpcy5lbCgnbW9kYWwtZGlzdHJpY3QnKTtcbiAgICB0aGlzLm1vZGFsVGl0bGUgPSB0aGlzLmVsKCdtb2RhbC10aXRsZScpO1xuICAgIHRoaXMubW9kYWxFdmlkZW5jZSA9IHRoaXMuZWwoJ21vZGFsLWV2aWRlbmNlJyk7XG4gICAgdGhpcy5tb2RhbEFjdGlvbnMgPSB0aGlzLmVsKCdtb2RhbC1hY3Rpb25zJyk7XG4gICAgdGhpcy5tb2RhbENsb3NlID0gdGhpcy5lbCgnbW9kYWwtY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmlua1N0YW1wRnggPSB0aGlzLmVsKCdpbmstc3RhbXAtZngnKTtcblxuICAgIHRoaXMuZW5kT3ZlcmxheSA9IHRoaXMuZWwoJ2VuZC1vdmVybGF5Jyk7XG4gICAgdGhpcy5lbmRLaWNrZXIgPSB0aGlzLmVsKCdlbmQta2lja2VyJyk7XG4gICAgdGhpcy5lbmRUaXRsZSA9IHRoaXMuZWwoJ2VuZC10aXRsZScpO1xuICAgIHRoaXMuZW5kU3VtbWFyeSA9IHRoaXMuZWwoJ2VuZC1zdW1tYXJ5Jyk7XG4gICAgdGhpcy5lbmRTdGF0cyA9IHRoaXMuZWwoJ2VuZC1zdGF0cycpO1xuICAgIHRoaXMuYnRuUmVzdGFydCA9IHRoaXMuZWwoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLnVwZGF0ZURldmljZUNvcHkoKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgZWwoaWQ6IHN0cmluZyk6IEhUTUxFbGVtZW50IHtcbiAgICBjb25zdCBub2RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO1xuICAgIGlmICghbm9kZSkgdGhyb3cgbmV3IEVycm9yKGBNaXNzaW5nIERPTSBlbGVtZW50ICMke2lkfWApO1xuICAgIHJldHVybiBub2RlO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVEZXZpY2VDb3B5KCk6IHZvaWQge1xuICAgIGNvbnN0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKT8ubWF0Y2hlcztcbiAgICBpZiAoaXNDb2Fyc2UpIHtcbiAgICAgIHRoaXMuY29udHJvbHNDb3B5LmlubmVySFRNTCA9XG4gICAgICAgICc8c3Ryb25nPkNvbnRyb2xzOjwvc3Ryb25nPiA8c3Ryb25nPlRhcCBncm91bmQ8L3N0cm9uZz4gdG8gcGF0cm9sIHRyYWlscyBhbmQgPHN0cm9uZz50YXAgZ2xvd2luZyBtYXJrZXJzPC9zdHJvbmc+IChvciB0aGUgYm90dG9tIHByb21wdCkgdG8gaW5zcGVjdC4gQ29tcGxldGUgPHN0cm9uZz4xMCByZWZvcm1zPC9zdHJvbmc+IGJlZm9yZSBQdWJsaWMgVHJ1c3QgY29sbGFwc2VzISc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5idG5TdGFydC5kaXNhYmxlZCkgcmV0dXJuO1xuICAgICAgdGhpcy5jYi5vblN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uUmVzdGFydCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmNiLm9uVG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTVVURScgOiAnU0ZYJztcbiAgICB9KTtcblxuICAgIHRoaXMuaW50ZXJhY3RQcm9tcHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uSW50ZXJhY3RDbGljaygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tb2RhbENsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMubW9kYWxMb2NrZWQpIHJldHVybjtcbiAgICAgIHRoaXMuaGlkZU1vZGFsKCk7XG4gICAgICB0aGlzLmNiLm9uTW9kYWxDbG9zZSgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFJlYWR5KHJlYWR5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5kaXNhYmxlZCA9ICFyZWFkeTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gcmVhZHkgPyAnU1RBUlQgUEFUUk9MJyA6ICdMT0FESU5HIFBBVFJPTC4uLic7XG4gIH1cblxuICBwdWJsaWMgc3luY011dGVMYWJlbChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ01VVEUnIDogJ1NGWCc7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyU3RhdGUoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmhpZGVNb2RhbCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuXG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5oaWRlTW9kYWwoKTtcbiAgICAgIHRoaXMuc2hvd0VuZFNjcmVlbihzbmFwKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQbGF5aW5nXG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgdGhpcy5zZXRNZXRlcih0aGlzLmJhckhlYWx0aCwgdGhpcy52YWxIZWFsdGgsIHNuYXAubWV0cmljcy5oZWFsdGgpO1xuICAgIHRoaXMuc2V0TWV0ZXIodGhpcy5iYXJGb3Jlc3RyeSwgdGhpcy52YWxGb3Jlc3RyeSwgc25hcC5tZXRyaWNzLmZvcmVzdHJ5KTtcbiAgICB0aGlzLnNldE1ldGVyKHRoaXMuYmFyQ2l2aWMsIHRoaXMudmFsQ2l2aWMsIHNuYXAubWV0cmljcy5jaXZpYyk7XG4gICAgdGhpcy5zZXRNZXRlcih0aGlzLmJhclRydXN0LCB0aGlzLnZhbFRydXN0LCBzbmFwLm1ldHJpY3MudHJ1c3QpO1xuXG4gICAgdGhpcy52YWxTdGFtcHMudGV4dENvbnRlbnQgPSBgUmVmb3JtczogJHtzbmFwLnJlZm9ybXNDb21wbGV0ZWR9IC8gJHtzbmFwLnJlZm9ybXNUYXJnZXR9YDtcbiAgICB0aGlzLnZhbFNjb3JlLnRleHRDb250ZW50ID0gYFNjb3JlOiAke3NuYXAuc2NvcmV9YDtcbiAgfVxuXG4gIHByaXZhdGUgc2V0TWV0ZXIoYmFyOiBIVE1MRWxlbWVudCwgbGFiZWw6IEhUTUxFbGVtZW50LCB2YWx1ZTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHZhbHVlKSkpO1xuICAgIGJhci5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICBsYWJlbC50ZXh0Q29udGVudCA9IGAke3BjdH0lYDtcbiAgICBpZiAocGN0IDw9IDMwKSB7XG4gICAgICBiYXIuY2xhc3NMaXN0LmFkZCgnZmlsbC1kYW5nZXInKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYmFyLmNsYXNzTGlzdC5yZW1vdmUoJ2ZpbGwtZGFuZ2VyJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldEludGVyYWN0UHJvbXB0KHRleHQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIXRleHQpIHtcbiAgICAgIHRoaXMuaW50ZXJhY3RQcm9tcHQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaW50ZXJhY3RQcm9tcHQudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgICAgdGhpcy5pbnRlcmFjdFByb21wdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZywgaXNBbGVydCA9IGZhbHNlLCBkdXJhdGlvbk1zID0gMzQwMCk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RCYW5uZXIudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LnRvZ2dsZSgnYWxlcnQnLCBpc0FsZXJ0KTtcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLnRvYXN0VGltZXIgPSBudWxsO1xuICAgIH0sIGR1cmF0aW9uTXMpO1xuICB9XG5cbiAgcHVibGljIG9wZW5UYXNrTW9kYWwodGFzazogQWN0aXZlVGFzayk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlVGFza1VpZCA9IHRhc2sudWlkO1xuICAgIHRoaXMubW9kYWxMb2NrZWQgPSBmYWxzZTtcbiAgICB0aGlzLmlua1N0YW1wRnguY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycsICdzdGFtcC1yZWQnKTtcbiAgICB0aGlzLm1vZGFsQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmICh0YXNrLmtpbmQgPT09ICdmb29kJykge1xuICAgICAgY29uc3QgYyA9IHRhc2suY2FzZURhdGEgYXMgRm9vZENhc2U7XG4gICAgICB0aGlzLm1vZGFsRGlzdHJpY3QudGV4dENvbnRlbnQgPSAnMTkwNiBQVVJFIEZPT0QgJiBEUlVHIElOU1BFQ1RJT04nO1xuICAgICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gYy5wcm9kdWN0TmFtZTtcbiAgICAgIHRoaXMubW9kYWxFdmlkZW5jZS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJldmlkZW5jZS1yb3dcIj48c3BhbiBjbGFzcz1cImV2aWRlbmNlLWxhYmVsXCI+UHJvZHVjZXI6PC9zcGFuPiAke2MucHJvZHVjZXJ9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJldmlkZW5jZS1yb3dcIj48c3BhbiBjbGFzcz1cImV2aWRlbmNlLWxhYmVsXCI+UGFja2FnZSBMYWJlbCBDbGFpbXM6PC9zcGFuPiAke2MubGFiZWxDbGFpbX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImV2aWRlbmNlLXJvd1wiPjxzcGFuIGNsYXNzPVwiZXZpZGVuY2UtbGFiZWxcIj5DaGVtaXN0IExhYiBBbmFseXNpczo8L3NwYW4+ICR7Yy5sYWJSZXN1bHR9PC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5hZGRDaG9pY2VCdXR0b24oJ1NUQU1QIEFQUFJPVkVEJywgJ2FwcHJvdmUnLCAnYnRuLWdyZWVuJyk7XG4gICAgICB0aGlzLmFkZENob2ljZUJ1dHRvbignU1RBTVAgQ09OREVNTkVEJywgJ2NvbmRlbW4nLCAnYnRuLXJlZCcpO1xuICAgIH0gZWxzZSBpZiAodGFzay5raW5kID09PSAnZm9yZXN0cnknKSB7XG4gICAgICBjb25zdCBjID0gdGFzay5jYXNlRGF0YSBhcyBGb3Jlc3RyeUNhc2U7XG4gICAgICB0aGlzLm1vZGFsRGlzdHJpY3QudGV4dENvbnRlbnQgPSAnVS5TLiBGT1JFU1RSWSAmIFBBUksgU1VSVkVZJztcbiAgICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IGMucGFyY2VsTmFtZTtcbiAgICAgIHRoaXMubW9kYWxFdmlkZW5jZS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJldmlkZW5jZS1yb3dcIj48c3BhbiBjbGFzcz1cImV2aWRlbmNlLWxhYmVsXCI+VGVycmFpbiBTdXJ2ZXk6PC9zcGFuPiAke2MudGVycmFpbn08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImV2aWRlbmNlLXJvd1wiPjxzcGFuIGNsYXNzPVwiZXZpZGVuY2UtbGFiZWxcIj5XYXRlcnNoZWQgUmVwb3J0Ojwvc3Bhbj4gJHtjLmh5ZHJvbG9neX08L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLmFkZENob2ljZUJ1dHRvbignUFJPVEVDVEVEIFdBVEVSU0hFRCcsICd3YXRlcnNoZWQnLCAnYnRuLWdyZWVuJyk7XG4gICAgICB0aGlzLmFkZENob2ljZUJ1dHRvbignTUFOQUdFRCBUSU1CRVInLCAndGltYmVyJywgJ2J0bi1vY2hyZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjID0gdGFzay5jYXNlRGF0YSBhcyBDaXZpY0Nhc2U7XG4gICAgICB0aGlzLm1vZGFsRGlzdHJpY3QudGV4dENvbnRlbnQgPSAnVE9XTiBIQUxMIERJUkVDVC1ERU1PQ1JBQ1kgQ0hBUlRFUic7XG4gICAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSBjLmNoYXJ0ZXJOYW1lO1xuICAgICAgdGhpcy5tb2RhbEV2aWRlbmNlLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImV2aWRlbmNlLXJvd1wiPjxzcGFuIGNsYXNzPVwiZXZpZGVuY2UtbGFiZWxcIj5DaXRpemVuIFBldGl0aW9uOjwvc3Bhbj4gJHtjLnNjZW5hcmlvfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXZpZGVuY2Utcm93XCI+PHNwYW4gY2xhc3M9XCJldmlkZW5jZS1sYWJlbFwiPkFjdGlvbiBSZXF1aXJlZDo8L3NwYW4+IENlcnRpZnkgdGhlIHByb3BlciBQcm9ncmVzc2l2ZSBFcmEgcmVmb3JtIG1lY2hhbmlzbS48L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLmFkZENob2ljZUJ1dHRvbignSU5JVElBVElWRScsICdpbml0aWF0aXZlJywgJ2J0bi1ibHVlJyk7XG4gICAgICB0aGlzLmFkZENob2ljZUJ1dHRvbignUkVGRVJFTkRVTScsICdyZWZlcmVuZHVtJywgJ2J0bi1ncmVlbicpO1xuICAgICAgdGhpcy5hZGRDaG9pY2VCdXR0b24oJ1JFQ0FMTCcsICdyZWNhbGwnLCAnYnRuLXJlZCcpO1xuICAgIH1cblxuICAgIHRoaXMucG9saWN5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGFkZENob2ljZUJ1dHRvbihsYWJlbDogc3RyaW5nLCB2YWx1ZTogc3RyaW5nLCBjbHM6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgYnRuLmNsYXNzTmFtZSA9IGBzdGFtcC1idG4gJHtjbHN9YDtcbiAgICBidG4udGV4dENvbnRlbnQgPSBsYWJlbDtcbiAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5tb2RhbExvY2tlZCB8fCAhdGhpcy5hY3RpdmVUYXNrVWlkKSByZXR1cm47XG4gICAgICB0aGlzLm1vZGFsTG9ja2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuY2Iub25Nb2RhbENob2ljZSh0aGlzLmFjdGl2ZVRhc2tVaWQsIHZhbHVlKTtcbiAgICB9KTtcbiAgICB0aGlzLm1vZGFsQWN0aW9ucy5hcHBlbmRDaGlsZChidG4pO1xuICB9XG5cbiAgcHVibGljIHNob3dTdGFtcEFuZENsb3NlKHN0YW1wVGV4dDogc3RyaW5nLCBpc1JlZDogYm9vbGVhbiwgb25Eb25lOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5pbmtTdGFtcEZ4LnRleHRDb250ZW50ID0gc3RhbXBUZXh0O1xuICAgIHRoaXMuaW5rU3RhbXBGeC5jbGFzc0xpc3QudG9nZ2xlKCdzdGFtcC1yZWQnLCBpc1JlZCk7XG4gICAgdGhpcy5pbmtTdGFtcEZ4LmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcblxuICAgIGlmICh0aGlzLnN0YW1wVGltZXIgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5zdGFtcFRpbWVyKTtcbiAgICB0aGlzLnN0YW1wVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmhpZGVNb2RhbCgpO1xuICAgICAgdGhpcy5zdGFtcFRpbWVyID0gbnVsbDtcbiAgICAgIG9uRG9uZSgpO1xuICAgIH0sIDYyMCk7XG4gIH1cblxuICBwdWJsaWMgaGlkZU1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMucG9saWN5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5pbmtTdGFtcEZ4LmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnLCAnc3RhbXAtcmVkJyk7XG4gICAgdGhpcy5tb2RhbExvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlVGFza1VpZCA9IG51bGw7XG4gIH1cblxuICBwdWJsaWMgaXNNb2RhbE9wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuICF0aGlzLnBvbGljeU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dFbmRTY3JlZW4oc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAudmljdG9yeSkge1xuICAgICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSAnTkFUSU9OQUwgUkVGT1JNIFNFUlZJQ0UgXHUyMDIyIENPTU1FTkRBVElPTic7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ1BST0dSRVNTSVZFIFRSSVVNUEghJztcbiAgICAgIHRoaXMuZW5kU3VtbWFyeS50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3VyIHZpZ2lsYW50IGluc3BlY3Rpb25zLCB3YXRlcnNoZWQgcHJlc2VydmF0aW9uLCBhbmQgZGlyZWN0LWRlbW9jcmFjeSBjaGFydGVycyBjdXJiZWQgaW5kdXN0cmlhbCB0cnVzdHMgYW5kIHNhZmVndWFyZGVkIHRoZSB2YWxsZXkuJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSAnVEhFIFZBTExFWSBHQVpFVFRFIFx1MjAyMiBTUEVDSUFMIEVESVRJT04nO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdFTEVDVE9SQUwgUkVDQUxMISc7XG4gICAgICB0aGlzLmVuZFN1bW1hcnkudGV4dENvbnRlbnQgPSBzbmFwLmVuZFJlYXNvbiB8fCAnUHVibGljIG91dGNyeSBvdmVyd2hlbG1lZCB0aGUgcmVmb3JtIG9mZmljZS4nO1xuICAgIH1cblxuICAgIHRoaXMuZW5kU3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtY2hpcFwiPkZpbmFsIFNjb3JlOiAke3NuYXAuc2NvcmV9PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jaGlwXCI+UmVmb3JtcyBFbmFjdGVkOiAke3NuYXAucmVmb3Jtc0NvbXBsZXRlZH0gLyAke3NuYXAucmVmb3Jtc1RhcmdldH08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWNoaXBcIj5QdWJsaWMgSGVhbHRoOiAke01hdGgucm91bmQoc25hcC5tZXRyaWNzLmhlYWx0aCl9JTwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtY2hpcFwiPkZvcmVzdHJ5ICZhbXA7IFBhcmtzOiAke01hdGgucm91bmQoc25hcC5tZXRyaWNzLmZvcmVzdHJ5KX0lPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jaGlwXCI+Q2l2aWMgUmVmb3JtOiAke01hdGgucm91bmQoc25hcC5tZXRyaWNzLmNpdmljKX0lPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jaGlwXCI+QWNjdXJhY3k6ICR7c25hcC5jb3JyZWN0RGVjaXNpb25zfSByaWdodCAvICR7c25hcC5taXN0YWtlc30gbWlzc2VkPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUM0RG5CLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQSxDQUFDLFFBQVE7QUFDUCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixtQkFBTyxHQUFHO0FBQUEsVUFDWjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDSixDQUFDO0FBQUEsRUFDSDtBQUVBLFdBQVMsaUJBQW9CLEtBQWEsY0FBb0I7QUFDNUQsUUFBSTtBQUNGLFlBQU0sTUFBTSxXQUFXLGNBQWMsUUFBUSxHQUFHO0FBQ2hELFVBQUksUUFBUSxRQUFRLFFBQVEsT0FBVyxRQUFPO0FBQzlDLGFBQU8sS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUN2QixRQUFRO0FBQ04sYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBRUEsV0FBUyxrQkFBa0IsS0FBYSxPQUFzQjtBQUM1RCxRQUFJO0FBQ0YsVUFBSSxVQUFVLFFBQVc7QUFDdkIsbUJBQVcsY0FBYyxXQUFXLEdBQUc7QUFDdkM7QUFBQSxNQUNGO0FBQ0EsWUFBTSxhQUFhLEtBQUssVUFBVSxLQUFLO0FBQ3ZDLFVBQUksZUFBZSxRQUFXO0FBQzVCLG1CQUFXLGNBQWMsUUFBUSxLQUFLLFVBQVU7QUFBQSxNQUNsRDtBQUFBLElBQ0YsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxjQUE2QjtBQUMzRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixjQUFNLFFBQVEsTUFBTTtBQUFBLFVBQWdCO0FBQUEsVUFBUyxNQUMzQyxRQUFRLElBQU8sS0FBSyxZQUFZO0FBQUEsUUFDbEM7QUFDQSxlQUFPLFVBQVUsUUFBUSxVQUFVLFNBQVksZUFBZTtBQUFBLE1BQ2hFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLFdBQU8saUJBQWlCLEtBQUssWUFBWTtBQUFBLEVBQzNDO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxPQUFzQjtBQUNwRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixlQUFPLE1BQU0sZ0JBQWdCLFNBQVMsTUFBTSxRQUFRLElBQUksS0FBSyxLQUFLLENBQUM7QUFBQSxNQUNyRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxzQkFBa0IsS0FBSyxLQUFLO0FBQzVCLFdBQU87QUFBQSxFQUNUOzs7QUN4RkEsV0FBUyxRQUFRLEdBQW1CO0FBQ2xDLFdBQU8sT0FBTyxTQUFTLENBQUMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxDQUFDLENBQUMsSUFBSTtBQUFBLEVBQzVEO0FBRUEsaUJBQWUsY0FBYyxLQUFzQztBQUNqRSxVQUFNLE1BQU0sTUFBTSxVQUEwQixLQUFLLElBQUk7QUFDckQsV0FBTyxPQUFPLFFBQVEsWUFBWSxNQUFNO0FBQUEsRUFDMUM7QUFFQSxXQUFTLGVBQWUsS0FBYSxPQUFzQjtBQUN6RCxTQUFLLFVBQVUsS0FBSyxLQUFLO0FBQUEsRUFDM0I7QUFHTyxXQUFTLFlBQVksVUFBd0IsQ0FBQyxHQUFpQjtBQUNwRSxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFFBQVEsUUFBUSxRQUFRLFNBQVMsS0FBSztBQUMxQyxVQUFNLGlCQUFpQixRQUFRO0FBQy9CLFVBQU0scUJBQXFCLEtBQUssSUFBSSxHQUFHLFFBQVEsc0JBQXNCLEVBQUU7QUFDdkUsVUFBTSxNQUFNLFFBQVEsUUFBUSxNQUFNLFlBQVksSUFBSTtBQUVsRCxRQUFJLE1BQTJCO0FBQy9CLFFBQUksYUFBOEI7QUFDbEMsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFVBQTJCO0FBQy9CLFFBQUksV0FBVztBQUNmLFFBQUksb0JBQW9CO0FBRXhCLFVBQU0sV0FBVyxvQkFBSSxJQUF5QjtBQUM5QyxVQUFNLFVBQVUsb0JBQUksSUFBeUI7QUFDN0MsVUFBTSxlQUFlLG9CQUFJLElBQTJCO0FBQ3BELFVBQU0saUJBQWlCLG9CQUFJLElBQVk7QUFDdkMsVUFBTSxpQkFBaUIsb0JBQUksSUFBeUM7QUFDcEUsVUFBTSxZQUFZLG9CQUFJLElBQW9CO0FBRTFDLFFBQUksYUFJTztBQUNYLFFBQUksYUFBeUQ7QUFDN0QsUUFBSSxnQkFBK0I7QUFDbkMsUUFBSSxnQkFBZ0I7QUFFcEIsUUFBSSxnQkFBZ0I7QUFDbEIsV0FBSyxjQUFjLGNBQWMsRUFBRSxLQUFLLENBQUMsVUFBVTtBQUNqRCxZQUFJLENBQUMsWUFBWSxDQUFDLHFCQUFxQixVQUFVLE1BQU07QUFDckQsa0JBQVE7QUFDUixvQkFBVTtBQUFBLFFBQ1o7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxZQUFrQjtBQUN6QixVQUFJLFdBQVksWUFBVyxLQUFLLFFBQVEsUUFBUSxJQUFJO0FBQ3BELFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUNsQyxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFBQSxJQUNwQztBQUVBLGFBQVMsZ0JBQXFDO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFVBQUksSUFBSyxRQUFPO0FBQ2hCLFlBQU0sT0FDSixRQUFRLGtCQUNQLE1BQU07QUFDTCxjQUFNLFdBQ0osV0FBVyxnQkFDVixXQUNFO0FBQ0wsWUFBSSxDQUFDLFNBQVUsT0FBTSxJQUFJLE1BQU0sMEJBQTBCO0FBQ3pELGVBQU8sSUFBSSxTQUFTO0FBQUEsTUFDdEI7QUFDRixVQUFJO0FBQ0YsY0FBTSxLQUFLO0FBQ1gscUJBQWEsSUFBSSxXQUFXO0FBQzVCLGtCQUFVLElBQUksV0FBVztBQUN6QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixtQkFBVyxRQUFRLElBQUksV0FBVztBQUNsQyxrQkFBVTtBQUNWLGVBQU87QUFBQSxNQUNULFFBQVE7QUFDTixjQUFNO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsV0FBVyxLQUFnRDtBQUN4RSxVQUFJO0FBRUYsY0FBTSxNQUFNLE1BQU0sTUFBTSxPQUFPLEdBQUcsQ0FBQztBQUNuQyxZQUFJLENBQUMsSUFBSSxHQUFJLFFBQU87QUFDcEIsZUFBTyxNQUFNLElBQUksWUFBWTtBQUFBLE1BQy9CLFFBQVE7QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxjQUFjLFVBQStDO0FBQzFFLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFlBQU0sU0FBUyxRQUFRLElBQUksUUFBUTtBQUNuQyxVQUFJLE9BQVEsUUFBTztBQUNuQixZQUFNLFdBQVcsZUFBZSxJQUFJLFFBQVE7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFFckIsWUFBTSxRQUFRLFlBQVk7QUFDeEIsWUFBSTtBQUNGLGdCQUFNLGNBQWMsYUFBYSxJQUFJLFFBQVE7QUFDN0MsY0FBSSxhQUFhO0FBQ2Ysa0JBQU07QUFDTixnQkFBSSxTQUFVLFFBQU87QUFDckIsa0JBQU0sWUFBWSxRQUFRLElBQUksUUFBUTtBQUN0QyxnQkFBSSxVQUFXLFFBQU87QUFBQSxVQUN4QjtBQUNBLGdCQUFNLFdBQVcsY0FBYztBQUMvQixjQUFJLENBQUMsU0FBVSxRQUFPO0FBQ3RCLGNBQUksUUFBUSxTQUFTLElBQUksUUFBUTtBQUNqQyxjQUFJLENBQUMsT0FBTztBQUNWLGdCQUFJLGVBQWUsSUFBSSxRQUFRLEVBQUcsUUFBTztBQUN6QyxrQkFBTSxVQUFVLE1BQU0sV0FBVyxRQUFRO0FBQ3pDLGdCQUFJLENBQUMsV0FBVyxTQUFVLFFBQU87QUFDakMsb0JBQVE7QUFBQSxVQUNWO0FBRUEsZ0JBQU0sTUFBTSxNQUFNLFNBQVMsZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDekQsY0FBSSxTQUFVLFFBQU87QUFDckIsbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGtCQUFRLElBQUksVUFBVSxHQUFHO0FBQ3pCLGlCQUFPO0FBQUEsUUFDVCxRQUFRO0FBQ04sbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGlCQUFPO0FBQUEsUUFDVCxVQUFFO0FBQ0EseUJBQWUsT0FBTyxRQUFRO0FBQUEsUUFDaEM7QUFBQSxNQUNGLEdBQUc7QUFDSCxxQkFBZSxJQUFJLFVBQVUsSUFBSTtBQUNqQyxhQUFPO0FBQUEsSUFDVDtBQUVBLGFBQVMsUUFBUSxTQUFTLEdBQVM7QUFDakM7QUFDQSxtQkFBYTtBQUNiLHNCQUFnQjtBQUNoQixVQUFJLENBQUMsV0FBWTtBQUNqQixZQUFNLFNBQVM7QUFDZixtQkFBYTtBQUNiLFVBQUk7QUFDRixZQUFJLFNBQVMsS0FBSyxPQUFPLE9BQU8sS0FBSyxLQUFLLHlCQUF5QjtBQUNqRSxnQkFBTSxJQUFJLElBQUk7QUFDZCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLENBQUM7QUFDMUMsaUJBQU8sS0FBSyxLQUFLLGlCQUFpQixPQUFPLEtBQUssS0FBSyxPQUFPLENBQUM7QUFDM0QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixHQUFHLElBQUksU0FBUyxHQUFJO0FBQzdELGlCQUFPLE9BQU8sS0FBSyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ3RDLE9BQU87QUFDTCxpQkFBTyxPQUFPLEtBQUs7QUFBQSxRQUNyQjtBQUFBLE1BQ0YsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBRUEsYUFBUyxZQUFZLEtBQWEsTUFBc0IsS0FBbUI7QUFDekUsc0JBQWdCO0FBQ2hCLFdBQUssY0FBYyxHQUFHLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDdkMsWUFBSSxRQUFRLGlCQUFpQixrQkFBa0IsS0FBSztBQUNsRCwwQkFBZ0I7QUFBQSxRQUNsQjtBQUNBLFlBQUksWUFBWSxRQUFRLGlCQUFpQixDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsU0FBUztBQUNwRTtBQUFBLFFBQ0Y7QUFDQSxZQUFJLElBQUksVUFBVSxhQUFhO0FBQzdCLHVCQUFhLEVBQUMsS0FBSyxLQUFJO0FBQ3ZCO0FBQUEsUUFDRjtBQUNBLGNBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxjQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGNBQU0sWUFBWSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGVBQU8sU0FBUztBQUNoQixlQUFPLE9BQU8sS0FBSyxRQUFRO0FBQzNCLGVBQU8sUUFBUSxJQUFJO0FBQ25CLGFBQUssUUFBUSxPQUFPO0FBQ3BCLGNBQU0sU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFVBQVUsQ0FBQztBQUMzQyxZQUFJLFNBQVMsS0FBSyxLQUFLLEtBQUsseUJBQXlCO0FBQ25ELGdCQUFNLElBQUksSUFBSTtBQUNkLGVBQUssS0FBSyxpQkFBaUIsR0FBRyxDQUFDO0FBQy9CLGVBQUssS0FBSyx3QkFBd0IsV0FBVyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ2hFLE9BQU87QUFDTCxlQUFLLEtBQUssUUFBUTtBQUFBLFFBQ3BCO0FBQ0EsZUFBTyxVQUFVLE1BQU07QUFDckIsY0FBSSxZQUFZLFdBQVcsUUFBUTtBQUNqQyx5QkFBYTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQ0EsZUFBTyxNQUFNO0FBQ2IscUJBQWEsRUFBQyxLQUFLLFFBQVEsS0FBSTtBQUFBLE1BQ2pDLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxRQUFRLFVBQWtCLE9BQXVCLENBQUMsR0FBUztBQUNsRSxVQUFJLFNBQVU7QUFDZCxVQUFJLFlBQVksUUFBUSxZQUFZLGtCQUFrQixTQUFVO0FBQ2hFLGNBQVEsS0FBSyxVQUFVLENBQUM7QUFDeEIsWUFBTSxNQUFNLEVBQUU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsYUFBYTtBQUMvQyxxQkFBYSxFQUFDLEtBQUssVUFBVSxLQUFJO0FBQ2pDO0FBQUEsTUFDRjtBQUNBLGtCQUFZLFVBQVUsTUFBTSxHQUFHO0FBQUEsSUFDakM7QUFFQSxtQkFBZSxTQUF3QjtBQUNyQyxVQUFJLFNBQVU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsU0FBVTtBQUNmLFVBQUksU0FBUyxVQUFVLGFBQWE7QUFDbEMsWUFBSTtBQUNGLGdCQUFNLFNBQVMsT0FBTztBQUFBLFFBQ3hCLFFBQVE7QUFDTjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQ0EsVUFBSSxTQUFTLFVBQVUsV0FBVztBQUNoQyxjQUFNLE1BQU07QUFDWixZQUFJLGNBQWMsQ0FBQyxVQUFVO0FBQzNCLGdCQUFNLEVBQUMsS0FBSyxLQUFJLElBQUk7QUFDcEIsdUJBQWE7QUFDYixzQkFBWSxLQUFLLE1BQU0sYUFBYTtBQUFBLFFBQ3RDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxVQUFNLFFBQVEsSUFBSSxnQkFBZ0I7QUFDbEMsVUFBTSxNQUFPLFdBQWlDO0FBQzlDLFFBQUksS0FBSyxrQkFBa0I7QUFDekIsWUFBTSxZQUFZLE1BQU07QUFDdEIsYUFBSyxPQUFPO0FBQUEsTUFDZDtBQUNBLFVBQUksaUJBQWlCLGVBQWUsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFDckUsVUFBSSxpQkFBaUIsV0FBVyxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUFBLElBQ25FO0FBRUEsV0FBTztBQUFBLE1BQ0wsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0E7QUFBQSxNQUNBLE1BQU0sS0FBSyxRQUFRO0FBQ2pCLFlBQUksU0FBVSxRQUFPLEVBQUMsUUFBUSxDQUFDLEdBQUcsUUFBUSxPQUFPLEtBQUssTUFBTSxFQUFDO0FBQzdELGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxRQUFRO0FBQUEsVUFDWixPQUFPLFFBQVEsTUFBTSxFQUFFLElBQUksQ0FBQyxDQUFDLEtBQUssR0FBRyxNQUFNO0FBQ3pDLDJCQUFlLElBQUksR0FBRztBQUN0QixrQkFBTSxRQUFRLFlBQVk7QUFDeEIsb0JBQU0sUUFBUSxNQUFNLFdBQVcsR0FBRztBQUNsQyxrQkFBSSxDQUFDLFNBQVMsVUFBVTtBQUN0Qix1QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGNBQ0Y7QUFDQSxrQkFBSSxLQUFLO0FBQ1Asb0JBQUk7QUFDRix3QkFBTSxNQUFNLE1BQU0sSUFBSSxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUNwRCxzQkFBSSxVQUFVO0FBQ1osMkJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxrQkFDRjtBQUNBLDBCQUFRLElBQUksS0FBSyxHQUFHO0FBQ3BCLHlCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsZ0JBQ0YsUUFBUTtBQUNOLHlCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsZ0JBQ0Y7QUFBQSxjQUNGO0FBQ0EsdUJBQVMsSUFBSSxLQUFLLEtBQUs7QUFDdkIscUJBQU8sS0FBSyxHQUFHO0FBQUEsWUFDakIsR0FBRztBQUNILGtCQUFNLFVBQVUsS0FBSyxRQUFRLE1BQU07QUFDakMsa0JBQUksYUFBYSxJQUFJLEdBQUcsTUFBTSxTQUFTO0FBQ3JDLDZCQUFhLE9BQU8sR0FBRztBQUFBLGNBQ3pCO0FBQUEsWUFDRixDQUFDO0FBQ0QseUJBQWEsSUFBSSxLQUFLLE9BQU87QUFDN0IsbUJBQU87QUFBQSxVQUNULENBQUM7QUFBQSxRQUNIO0FBQ0EsZUFBTyxFQUFDLFFBQVEsT0FBTTtBQUFBLE1BQ3hCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBLFFBQVEsVUFBVSxPQUFPLENBQUMsR0FBRztBQUMzQixZQUFJLFlBQVksTUFBTztBQUN2QixjQUFNLFdBQVcsY0FBYztBQUMvQixZQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsZUFBZSxDQUFDLFFBQVM7QUFDN0QsY0FBTSxTQUFTLEtBQUssWUFBWTtBQUNoQyxjQUFNLElBQUksSUFBSTtBQUNkLGNBQU0sT0FBTyxVQUFVLElBQUksUUFBUTtBQUNuQyxZQUFJLFNBQVMsS0FBSyxTQUFTLFVBQWEsSUFBSSxPQUFPLE9BQVE7QUFDM0Qsa0JBQVUsSUFBSSxVQUFVLENBQUM7QUFFekIsYUFBSyxjQUFjLFFBQVEsRUFBRSxLQUFLLENBQUMsV0FBVztBQUM1QyxjQUFJLFlBQVksU0FBUyxDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsUUFBUztBQUN0RCxnQkFBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGdCQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGlCQUFPLFNBQVM7QUFDaEIsZ0JBQU0sV0FBVyxLQUFLLFFBQVE7QUFDOUIsZ0JBQU0sU0FBUyxLQUFLLFVBQVU7QUFDOUIsY0FBSSxPQUFPLGNBQWM7QUFDdkIsbUJBQU8sYUFBYSxRQUNsQixTQUFTLElBQ0wsS0FBSyxJQUFJLE1BQU0sWUFBWSxLQUFLLE9BQU8sSUFBSSxJQUFJLEtBQUssTUFBTSxJQUMxRDtBQUFBLFVBQ1I7QUFDQSxlQUFLLEtBQUssUUFBUSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGlCQUFPLFFBQVEsSUFBSTtBQUNuQixlQUFLLFFBQVEsT0FBTztBQUNwQixpQkFBTyxNQUFNO0FBQUEsUUFDZixDQUFDO0FBQUEsTUFDSDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQ2IsNEJBQW9CO0FBQ3BCLGdCQUFRLFFBQVEsSUFBSTtBQUNwQixrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFBQSxNQUMxRDtBQUFBLE1BQ0EsYUFBYTtBQUNYLDRCQUFvQjtBQUNwQixnQkFBUSxDQUFDO0FBQ1Qsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQ3hELGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFBQSxNQUNmLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsVUFBVTtBQUNSLG1CQUFXO0FBQ1gsZ0JBQVE7QUFDUixjQUFNLE1BQU07QUFDWixjQUFNLFVBQVU7QUFDaEIsY0FBTTtBQUNOLHFCQUFhO0FBQ2Isa0JBQVU7QUFDVixrQkFBVTtBQUNWLGFBQUssU0FBUyxRQUFRLEVBQUUsTUFBTSxNQUFNO0FBQUEsUUFBQyxDQUFDO0FBQUEsTUFDeEM7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDMWJBLE1BQU0sU0FBaUM7QUFBQSxJQUNyQyxLQUFLO0FBQUEsSUFDTCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxRQUFRO0FBQUEsSUFDUixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxPQUFPO0FBQUEsSUFDUCxTQUFTO0FBQUEsRUFDWDtBQUVPLE1BQU0sWUFBTixNQUFnQjtBQUFBLElBQ2I7QUFBQSxJQUNBLFNBQVM7QUFBQSxJQUNULGlCQUF1QztBQUFBLElBQ3ZDLGFBQWE7QUFBQSxJQUVyQixjQUFjO0FBQ1osV0FBSyxNQUFNLFlBQVk7QUFBQSxRQUNyQixXQUFXO0FBQUEsUUFDWCxXQUFXO0FBQUEsUUFDWCxnQkFBZ0I7QUFBQSxRQUNoQixvQkFBb0I7QUFBQSxNQUN0QixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRU8sb0JBQTBCO0FBQy9CLFdBQUssSUFBSSxPQUFPO0FBQ2hCLFVBQUksQ0FBQyxLQUFLLGdCQUFnQjtBQUN4QixhQUFLLGlCQUFpQixLQUFLLElBQUksS0FBSyxNQUFNLEVBQUUsS0FBSyxNQUFNO0FBQ3JELGVBQUssU0FBUztBQUNkLGNBQUksQ0FBQyxLQUFLLFlBQVk7QUFDcEIsaUJBQUssYUFBYTtBQUNsQixpQkFBSyxJQUFJLFFBQVEsT0FBTyxFQUFFLE1BQU0sTUFBTSxRQUFRLE1BQU0sUUFBUSxJQUFJLENBQUM7QUFBQSxVQUNuRTtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0gsV0FBVyxLQUFLLFVBQVUsQ0FBQyxLQUFLLFlBQVk7QUFDMUMsYUFBSyxhQUFhO0FBQ2xCLGFBQUssSUFBSSxRQUFRLE9BQU8sRUFBRSxNQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDbkU7QUFBQSxJQUNGO0FBQUEsSUFFTyxLQUFLLEtBQTBCLE1BQWtFO0FBQ3RHLFVBQUksQ0FBQyxLQUFLLE9BQVE7QUFDbEIsV0FBSyxJQUFJLFFBQVEsS0FBSyxJQUFJO0FBQUEsSUFDNUI7QUFBQSxJQUVPLGFBQXNCO0FBQzNCLFlBQU0sT0FBTyxLQUFLLElBQUksV0FBVztBQUNqQyxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sVUFBbUI7QUFDeEIsYUFBTyxLQUFLLElBQUksUUFBUTtBQUFBLElBQzFCO0FBQUEsRUFDRjs7O0FDMURBLHNCQUFtQjtBQUVaLE1BQU0sWUFBWTtBQUFBLElBQ3ZCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBSU8sTUFBTSxZQUFOLGNBQXdCLGNBQUFDLFFBQU8sTUFBTTtBQUFBLElBQzFDLGNBQWM7QUFDWixZQUFNLEVBQUUsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM1QjtBQUFBLElBRU8sVUFBZ0I7QUFFckIsV0FBSyxLQUFLLE1BQU0sY0FBYyx1QkFBdUI7QUFDckQsV0FBSyxLQUFLLE1BQU0sb0JBQW9CLDZCQUE2QjtBQUNqRSxXQUFLLEtBQUssTUFBTSxhQUFhLHNCQUFzQjtBQUNuRCxXQUFLLEtBQUssTUFBTSxhQUFhLHNCQUFzQjtBQUNuRCxXQUFLLEtBQUssTUFBTSxlQUFlLHdCQUF3QjtBQUN2RCxXQUFLLEtBQUssTUFBTSxlQUFlLHdCQUF3QjtBQUN2RCxXQUFLLEtBQUssTUFBTSxlQUFlLHdCQUF3QjtBQUN2RCxXQUFLLEtBQUssTUFBTSxrQkFBa0IsMkJBQTJCO0FBRzdELGlCQUFXLFFBQVEsV0FBVztBQUM1QixhQUFLLEtBQUssS0FBSyxHQUFHLElBQUksU0FBUyxVQUFVLElBQUksWUFBWTtBQUFBLE1BQzNEO0FBQUEsSUFDRjtBQUFBLElBRU8sU0FBZTtBQUVwQixZQUFNLGFBQWEsS0FBSyxTQUFTLElBQUksWUFBWTtBQUNqRCxVQUFJLFlBQVksU0FBUyxDQUFDLEdBQUcsV0FBVztBQUN0QyxtQkFBVyxPQUFPLENBQUMsRUFBRSxVQUFVLFFBQVEsY0FBQUEsUUFBTyxTQUFTLFNBQVM7QUFDaEUsbUJBQVcsT0FBTyxDQUFDLEVBQUUsVUFBVSxRQUFRLGNBQUFBLFFBQU8sU0FBUyxTQUFTO0FBQUEsTUFDbEU7QUFFQSxXQUFLLE1BQU0sTUFBTSxXQUFXO0FBQUEsSUFDOUI7QUFBQSxFQUNGOzs7QUM3Q0EsTUFBQUMsaUJBQW1COzs7QUNFWixNQUFNLGFBQXlCO0FBQUEsSUFDcEM7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsRUFDRjtBQUVPLE1BQU0saUJBQWlDO0FBQUEsSUFDNUM7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxNQUNULFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLE1BQ1QsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxNQUNULFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLE1BQ1QsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxNQUNULFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLE1BQ1QsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxFQUNGO0FBRU8sTUFBTSxjQUEyQjtBQUFBLElBQ3RDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLE1BQ1YsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLE1BQ1YsZUFBZTtBQUFBLE1BQ2YsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixlQUFlO0FBQUEsTUFDZixhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNmO0FBQUEsRUFDRjs7O0FEL0pBLE1BQU0sVUFBVTtBQUNoQixNQUFNLFVBQVU7QUFDaEIsTUFBTSxlQUFlO0FBQ3JCLE1BQU0saUJBQWlCO0FBRXZCLE1BQU0sYUFBOEM7QUFBQSxJQUNsRCxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxJQUNqQixFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxFQUNuQjtBQUVBLE1BQU0saUJBQWtEO0FBQUEsSUFDdEQsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsRUFDcEI7QUFFQSxNQUFNLGNBQStDO0FBQUEsSUFDbkQsRUFBRSxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsRUFDckI7QUFFQSxNQUFNLGVBQWdEO0FBQUEsSUFDcEQsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsRUFDcEI7QUFFTyxNQUFNLFlBQU4sY0FBd0IsZUFBQUMsUUFBTyxNQUFNO0FBQUEsSUFDbEM7QUFBQSxJQUNBO0FBQUEsSUFFQSxTQUFxQjtBQUFBLElBQ3JCLFNBQVM7QUFBQSxJQUNULFFBQVE7QUFBQSxJQUNSLG1CQUFtQjtBQUFBLElBQ25CLG1CQUFtQjtBQUFBLElBQ25CLFdBQVc7QUFBQSxJQUNYLFVBQVU7QUFBQSxJQUNWLFlBQVk7QUFBQSxJQUNaLFVBQXlCLEVBQUUsUUFBUSxJQUFJLFVBQVUsSUFBSSxPQUFPLElBQUksT0FBTyxHQUFHO0FBQUEsSUFFMUUsV0FBVyxvQkFBSSxJQUFzQjtBQUFBLElBRXJDO0FBQUEsSUFDQSxhQUFzQjtBQUFBLElBQ3RCLG1CQUFtQjtBQUFBLElBQ25CLGtCQUFrQjtBQUFBLElBQ2xCLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUNkLGdCQUFnQjtBQUFBLElBRWhCLGFBQThDO0FBQUEsSUFDOUM7QUFBQSxJQUNBLGtCQUFrQjtBQUFBLElBRWxCO0FBQUEsSUFhQTtBQUFBLElBQ0EsUUFBUSxvQkFBSSxJQUF3QjtBQUFBLElBQ3BDLGNBQWlDO0FBQUEsSUFDakMsY0FBYztBQUFBLElBQ2QsYUFBYTtBQUFBLElBQ2IsY0FBYztBQUFBLElBQ2Qsb0JBQW9CO0FBQUEsSUFFcEIsVUFBMkIsQ0FBQztBQUFBLElBQzVCLFNBQXFCLENBQUM7QUFBQSxJQUN0QixlQUE2QyxDQUFDO0FBQUEsSUFDOUMsYUFBOEIsQ0FBQztBQUFBLElBRS9CLFdBQXVCLENBQUM7QUFBQSxJQUN4QixlQUErQixDQUFDO0FBQUEsSUFDaEMsWUFBeUIsQ0FBQztBQUFBLElBRTFCO0FBQUEsSUFFUixjQUFjO0FBQ1osWUFBTSxFQUFFLEtBQUssWUFBWSxDQUFDO0FBQUEsSUFDNUI7QUFBQSxJQUVPLE9BQWE7QUFDbEIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxTQUFTO0FBQ2QsV0FBSyxRQUFRO0FBQ2IsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssVUFBVTtBQUNmLFdBQUssWUFBWTtBQUNqQixXQUFLLFVBQVUsRUFBRSxRQUFRLElBQUksVUFBVSxJQUFJLE9BQU8sSUFBSSxPQUFPLEdBQUc7QUFDaEUsV0FBSyxhQUFhO0FBQ2xCLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssYUFBYTtBQUNsQixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLE1BQU0sTUFBTTtBQUNqQixXQUFLLGNBQWM7QUFDbkIsV0FBSyxjQUFjO0FBQ25CLFdBQUssYUFBYTtBQUNsQixXQUFLLGNBQWM7QUFDbkIsV0FBSyxvQkFBb0I7QUFDekIsV0FBSyxVQUFVLENBQUM7QUFDaEIsV0FBSyxTQUFTLENBQUM7QUFDZixXQUFLLGVBQWUsQ0FBQztBQUNyQixXQUFLLGFBQWEsQ0FBQztBQUFBLElBQ3JCO0FBQUEsSUFFTyxTQUFlO0FBQ3BCLFdBQUssUUFBUSxLQUFLLFNBQVMsSUFBSSxPQUFPO0FBQ3RDLFdBQUssTUFBTSxLQUFLLFNBQVMsSUFBSSxLQUFLO0FBRWxDLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssZUFBZTtBQUNwQixXQUFLLFdBQVc7QUFDaEIsV0FBSyxZQUFZO0FBQ2pCLFdBQUssWUFBWTtBQUNqQixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLFlBQVk7QUFDakIsV0FBSyxxQkFBcUI7QUFHMUIsV0FBSyxTQUFTLElBQUksZUFBZSxJQUFJO0FBQ3JDLFdBQUssSUFBSSxTQUFTLElBQUk7QUFDdEIsV0FBSyxJQUFJLGNBQWMsS0FBSyxNQUFNLFFBQVEsQ0FBQztBQUMzQyxXQUFLLElBQUksWUFBWSxLQUFLLFlBQVksQ0FBQztBQUd2QyxhQUFPLE9BQU87QUFBQSxRQUNaLE9BQU8sS0FBSyxZQUFZO0FBQUEsUUFDeEIsS0FBSyxDQUFDLFlBQW9CLEtBQUssUUFBUSxPQUFPO0FBQUEsUUFDOUMsT0FBTyxNQUFNO0FBQ1gsZUFBSyxTQUFTO0FBQUEsUUFDaEI7QUFBQSxRQUNBLFFBQVEsTUFBTTtBQUNaLGVBQUssU0FBUztBQUFBLFFBQ2hCO0FBQUEsUUFDQSxhQUFhLE1BQU0sS0FBSyxVQUFVO0FBQUEsTUFDcEM7QUFHQSxXQUFLLGdCQUFnQixNQUFNO0FBQzNCLFdBQUssZ0JBQWdCLFVBQVU7QUFDL0IsV0FBSyxnQkFBZ0IsT0FBTztBQUU1QixXQUFLLE9BQU8sS0FBSyxlQUFBQSxRQUFPLE9BQU8sT0FBTyxVQUFVLE1BQU07QUFDcEQsWUFBSSxLQUFLLGVBQWU7QUFDdEIsZUFBSyxNQUFNLElBQUksVUFBVSxLQUFLLGFBQWE7QUFDM0MsZUFBSyxnQkFBZ0I7QUFBQSxRQUN2QjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixZQUFNLE9BQWtCO0FBQUEsUUFDdEI7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFDQSxpQkFBVyxLQUFLLE1BQU07QUFDcEIsY0FBTSxPQUFPLEtBQUssTUFBTSxLQUFLLElBQUksR0FBRyxDQUFDLFNBQVM7QUFDOUMsY0FBTSxTQUNKLE1BQU0sUUFBUSxNQUFNLE1BQU0sS0FBSyxLQUFLLE9BQU8sV0FBVyxJQUFJLENBQUMsS0FBSyxPQUFPLENBQUMsR0FBRyxLQUFLLE9BQU8sQ0FBQyxDQUFDLElBQUksQ0FBQyxLQUFLLElBQUk7QUFDekcsY0FBTSxjQUNKLE1BQU0sUUFBUSxNQUFNLFdBQVcsS0FBSyxLQUFLLFlBQVksV0FBVyxJQUM1RCxDQUFDLEtBQUssWUFBWSxDQUFDLEdBQUcsS0FBSyxZQUFZLENBQUMsQ0FBQyxJQUN6QyxDQUFDLEtBQUssR0FBRztBQUNmLGFBQUssU0FBUyxJQUFJLEdBQUc7QUFBQSxVQUNuQjtBQUFBLFVBQ0E7QUFBQSxVQUNBLGNBQWMsT0FBTyxNQUFNLGlCQUFpQixXQUFXLEtBQUssZUFBZTtBQUFBLFVBQzNFLGVBQWUsT0FBTyxNQUFNLGtCQUFrQixXQUFXLEtBQUssZ0JBQWdCO0FBQUEsUUFDaEYsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBQUEsSUFFUSxpQkFBdUI7QUFDN0IsV0FBSyxXQUFXLGVBQUFBLFFBQU8sTUFBTSxNQUFNLFFBQVEsQ0FBQyxHQUFHLFVBQVUsQ0FBQztBQUMxRCxXQUFLLGVBQWUsZUFBQUEsUUFBTyxNQUFNLE1BQU0sUUFBUSxDQUFDLEdBQUcsY0FBYyxDQUFDO0FBQ2xFLFdBQUssWUFBWSxlQUFBQSxRQUFPLE1BQU0sTUFBTSxRQUFRLENBQUMsR0FBRyxXQUFXLENBQUM7QUFBQSxJQUM5RDtBQUFBLElBRVEsYUFBbUI7QUFDekIsV0FBSyxRQUFRLE1BQU0sVUFBVSxJQUFJLElBQUksVUFBVSxJQUFJLFVBQVUsRUFBRTtBQUcvRCxZQUFNLFNBQVMsS0FBSyxJQUFJLFdBQVcsVUFBVSxHQUFHLFVBQVUsR0FBRyxTQUFTLFNBQVMsWUFBWTtBQUMzRixhQUFPLFNBQVMsSUFBSTtBQUdwQixZQUFNLElBQUksS0FBSyxJQUFJLFNBQVM7QUFDNUIsUUFBRSxTQUFTLEdBQUc7QUFHZCxZQUFNLGNBQWM7QUFBQSxRQUNsQixFQUFFLEdBQUcsS0FBSyxHQUFHLEVBQUU7QUFBQSxRQUNmLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLE1BQ3JCO0FBR0EsUUFBRSxVQUFVLEtBQUssVUFBVSxJQUFJO0FBQy9CLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxZQUFZLENBQUMsRUFBRSxHQUFHLFlBQVksQ0FBQyxFQUFFLENBQUM7QUFDM0MsZUFBUyxJQUFJLEdBQUcsSUFBSSxZQUFZLFFBQVEsSUFBSyxHQUFFLE9BQU8sWUFBWSxDQUFDLEVBQUUsR0FBRyxZQUFZLENBQUMsRUFBRSxDQUFDO0FBQ3hGLFFBQUUsV0FBVztBQUdiLFFBQUUsVUFBVSxJQUFJLFNBQVUsSUFBSTtBQUM5QixRQUFFLFVBQVU7QUFDWixRQUFFLE9BQU8sWUFBWSxDQUFDLEVBQUUsR0FBRyxZQUFZLENBQUMsRUFBRSxDQUFDO0FBQzNDLGVBQVMsSUFBSSxHQUFHLElBQUksWUFBWSxRQUFRLElBQUssR0FBRSxPQUFPLFlBQVksQ0FBQyxFQUFFLEdBQUcsWUFBWSxDQUFDLEVBQUUsQ0FBQztBQUN4RixRQUFFLFdBQVc7QUFHYixRQUFFLFVBQVUsSUFBSSxTQUFVLElBQUk7QUFDOUIsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLFlBQVksQ0FBQyxFQUFFLElBQUksR0FBRyxZQUFZLENBQUMsRUFBRSxDQUFDO0FBQy9DLGVBQVMsSUFBSSxHQUFHLElBQUksWUFBWSxRQUFRLElBQUssR0FBRSxPQUFPLFlBQVksQ0FBQyxFQUFFLElBQUksR0FBRyxZQUFZLENBQUMsRUFBRSxDQUFDO0FBQzVGLFFBQUUsV0FBVztBQUdiLFFBQUUsVUFBVSxVQUFVLElBQUk7QUFDMUIsUUFBRSxnQkFBZ0IsS0FBSyxLQUFLLEtBQUssS0FBSyxFQUFFO0FBQ3hDLFFBQUUsZ0JBQWdCLEtBQUssS0FBSyxLQUFLLEtBQUssRUFBRTtBQUd4QyxRQUFFLFVBQVUsSUFBSSxVQUFVLEdBQUc7QUFDN0IsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLEtBQUssR0FBRztBQUNqQixRQUFFLE9BQU8sTUFBTSxHQUFHO0FBQ2xCLFFBQUUsT0FBTyxNQUFNLEdBQUc7QUFDbEIsUUFBRSxXQUFXO0FBRWIsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLEtBQUssR0FBRztBQUNqQixRQUFFLE9BQU8sS0FBSyxHQUFHO0FBQ2pCLFFBQUUsV0FBVztBQUViLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxNQUFNLEdBQUc7QUFDbEIsUUFBRSxPQUFPLE1BQU0sR0FBRztBQUNsQixRQUFFLFdBQVc7QUFHYixXQUFLLFdBQVcsR0FBRyxNQUFNLEtBQUssS0FBSyxFQUFFO0FBQ3JDLFdBQUssV0FBVyxHQUFHLE1BQU0sS0FBSyxLQUFLLEVBQUU7QUFHckMsV0FBSyxZQUFZLEtBQUssUUFBUSxJQUFJLFlBQVk7QUFHOUMsV0FBSyxvQkFBb0IsS0FBSyxLQUFLLG9CQUFvQixNQUFNLEtBQUssRUFBRTtBQUNwRSxXQUFLLG9CQUFvQixLQUFLLEtBQUssb0JBQW9CLE1BQU0sS0FBSyxFQUFFO0FBR3BFLFdBQUssb0JBQW9CLEtBQUssS0FBSyxhQUFhLE1BQU0sS0FBSyxHQUFHO0FBRzlELFlBQU0sYUFBOEM7QUFBQSxRQUNsRCxDQUFDLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDZixDQUFDLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDZixDQUFDLEtBQUssS0FBSyxHQUFJO0FBQUEsUUFDZixDQUFDLE1BQU0sS0FBSyxJQUFJO0FBQUEsUUFDaEIsQ0FBQyxNQUFNLEtBQUssSUFBSTtBQUFBLFFBQ2hCLENBQUMsTUFBTSxLQUFLLElBQUk7QUFBQSxRQUNoQixDQUFDLE1BQU0sS0FBSyxJQUFJO0FBQUEsUUFDaEIsQ0FBQyxNQUFNLEtBQUssSUFBSTtBQUFBLFFBQ2hCLENBQUMsTUFBTSxLQUFLLElBQUk7QUFBQSxRQUNoQixDQUFDLE1BQU0sTUFBTSxJQUFJO0FBQUEsUUFDakIsQ0FBQyxLQUFLLE1BQU0sSUFBSTtBQUFBLFFBQ2hCLENBQUMsS0FBSyxNQUFNLElBQUk7QUFBQSxRQUNoQixDQUFDLE1BQU0sS0FBSyxJQUFJO0FBQUEsUUFDaEIsQ0FBQyxNQUFNLEtBQUssSUFBSTtBQUFBLE1BQ2xCO0FBQ0EsaUJBQVcsQ0FBQyxJQUFJLElBQUksRUFBRSxLQUFLLFlBQVk7QUFDckMsYUFBSyxnQkFBZ0IsSUFBSSxJQUFJLEVBQUU7QUFBQSxNQUNqQztBQUdBLFdBQUssZ0JBQWdCLEtBQUssS0FBSyx3QkFBd0IsU0FBUztBQUNoRSxXQUFLLGdCQUFnQixNQUFNLEtBQUssMkJBQTJCLFNBQVM7QUFDcEUsV0FBSyxnQkFBZ0IsS0FBSyxNQUFNLG9CQUFvQixTQUFTO0FBRzdELFdBQUssYUFBYSxLQUFLLElBQUksT0FBTyxHQUFHLEdBQUcsSUFBSSxVQUFVLElBQUk7QUFDMUQsV0FBSyxXQUFXLGVBQWUsS0FBSyxTQUFVLElBQUk7QUFDbEQsV0FBSyxXQUFXLFNBQVMsR0FBRztBQUM1QixXQUFLLFdBQVcsV0FBVyxLQUFLO0FBQUEsSUFDbEM7QUFBQSxJQUVRLFdBQVcsR0FBZ0MsR0FBVyxHQUFXLEdBQVcsR0FBaUI7QUFDbkcsUUFBRSxVQUFVLFNBQVUsQ0FBQztBQUN2QixRQUFFLGdCQUFnQixJQUFJLElBQUksR0FBRyxJQUFJLElBQUksR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUMvQyxRQUFFLFVBQVUsR0FBRyxTQUFVLENBQUM7QUFDMUIsUUFBRSxrQkFBa0IsSUFBSSxJQUFJLEdBQUcsSUFBSSxJQUFJLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFDakQsUUFBRSxVQUFVLEdBQUcsU0FBVSxHQUFHO0FBQzVCLGVBQVMsS0FBSyxJQUFJLElBQUksSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLEdBQUcsTUFBTSxJQUFJO0FBQ3RELFVBQUUsVUFBVTtBQUNaLFVBQUUsT0FBTyxJQUFJLElBQUksSUFBSSxJQUFJLENBQUM7QUFDMUIsVUFBRSxPQUFPLElBQUksSUFBSSxJQUFJLElBQUksQ0FBQztBQUMxQixVQUFFLFdBQVc7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUFBLElBRVEsb0JBQ04sR0FDQSxHQUNBLEtBQ0EsT0FDQSxNQUNBLE1BQ007QUFDTixZQUFNLE1BQU0sS0FBSyxJQUFJLE1BQU0sR0FBRyxHQUFHLEdBQUc7QUFDcEMsVUFBSSxVQUFVLEtBQUssSUFBSTtBQUN2QixVQUFJLFNBQVMsS0FBSztBQUNsQixVQUFJLFNBQVMsQ0FBQztBQUdkLFlBQU0sT0FBTyxLQUFLLElBQUksVUFBVSxHQUFHLElBQUksT0FBTyxNQUFNLE1BQU0sTUFBTSxHQUFVLENBQUM7QUFDM0UsV0FBSyxRQUFRLElBQUksU0FBUyxNQUFNLElBQUk7QUFDcEMsV0FBSyxVQUFVLElBQUksSUFBSTtBQUFBLElBQ3pCO0FBQUEsSUFFUSxnQkFBZ0IsR0FBVyxHQUFXLE9BQXFCO0FBQ2pFLFlBQU0sTUFBTSxLQUFLLElBQUksTUFBTSxHQUFHLEdBQUcsV0FBVztBQUM1QyxVQUFJLFVBQVUsS0FBSyxHQUFHO0FBQ3RCLFVBQUksU0FBUyxLQUFLO0FBQ2xCLFVBQUksU0FBUyxDQUFDO0FBRWQsWUFBTSxRQUFRLEtBQUssSUFBSSxVQUFVLEdBQUcsSUFBSSxJQUFJLElBQUksSUFBSSxHQUFVLENBQUM7QUFDL0QsV0FBSyxRQUFRLElBQUksU0FBUyxPQUFPLElBQUk7QUFDckMsV0FBSyxVQUFVLElBQUksS0FBSztBQUFBLElBQzFCO0FBQUEsSUFFUSxnQkFBZ0IsR0FBVyxHQUFXLE9BQWUsV0FBeUI7QUFDcEYsWUFBTSxZQUFZLEtBQUssSUFBSSxVQUFVLEdBQUcsQ0FBQztBQUN6QyxnQkFBVSxTQUFTLEdBQUc7QUFDdEIsWUFBTSxLQUFLLEtBQUssSUFBSSxVQUFVLEdBQUcsR0FBRyxNQUFNLFNBQVMsTUFBTSxJQUFJLElBQUksVUFBVSxJQUFJO0FBQy9FLFNBQUcsZUFBZSxLQUFLLGVBQUFBLFFBQU8sUUFBUSxNQUFNLGlCQUFpQixTQUFTLEVBQUUsS0FBSztBQUM3RSxZQUFNLE1BQU0sS0FBSyxJQUNkLEtBQUssR0FBRyxHQUFHLE9BQU87QUFBQSxRQUNqQixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxPQUFPO0FBQUEsTUFDVCxDQUFDLEVBQ0EsVUFBVSxHQUFHO0FBQ2hCLGdCQUFVLElBQUksQ0FBQyxJQUFJLEdBQUcsQ0FBQztBQUFBLElBQ3pCO0FBQUEsSUFFUSxjQUFvQjtBQUMxQixXQUFLLFNBQVMsS0FBSyxRQUFRLElBQUksT0FBTyxLQUFLLEtBQUssbUJBQW1CO0FBQ25FLFdBQUssT0FBTyxzQkFBc0IsSUFBSTtBQUN0QyxXQUFLLE9BQU8sU0FBUyxDQUFDO0FBQ3RCLFdBQUssa0JBQWtCLEtBQUssUUFBUSxlQUFlLElBQUk7QUFDdkQsV0FBSyxpQkFBaUIsYUFBYTtBQUVuQyxXQUFLLE9BQU8sR0FBRyxrQkFBa0IsQ0FBQyxTQUFzQztBQUN0RSxhQUFLLGlCQUFpQixLQUFLLEdBQUc7QUFBQSxNQUNoQyxDQUFDO0FBQ0QsV0FBSyxPQUFPLEdBQUcsbUJBQW1CLENBQUMsU0FBc0M7QUFDdkUsYUFBSyxpQkFBaUIsS0FBSyxHQUFHO0FBQUEsTUFDaEMsQ0FBQztBQUVELFdBQUssUUFBUSxJQUFJLFNBQVMsS0FBSyxRQUFRLEtBQUssU0FBUztBQUFBLElBQ3ZEO0FBQUEsSUFFUSxrQkFBa0IsUUFBbUMsS0FBYyxRQUFRLE9BQWE7QUFDOUYsWUFBTSxPQUFPLEtBQUssU0FBUyxJQUFJLEdBQUc7QUFDbEMsVUFBSSxNQUFNO0FBQ1IsZUFBTyxVQUFVLEtBQUssT0FBTyxDQUFDLEdBQUcsS0FBSyxPQUFPLENBQUMsQ0FBQztBQUFBLE1BQ2pEO0FBQ0EsVUFBSSxTQUFTLE9BQU8sTUFBTSxhQUFhLFFBQVEsS0FBSztBQUNsRCxlQUFPLEtBQUssR0FBRztBQUFBLE1BQ2pCO0FBQUEsSUFDRjtBQUFBLElBRVEsaUJBQWlCLFNBQXVCO0FBQzlDLFlBQU0sT0FBTyxLQUFLLE9BQU87QUFDekIsVUFBSSxDQUFDLEtBQU07QUFDWCxZQUFNLE9BQU8sS0FBSyxTQUFTLElBQUksT0FBTztBQUN0QyxZQUFNLFNBQVMsS0FBSyxPQUFPLE9BQU8sU0FBUyxNQUFNLFlBQVksQ0FBQyxLQUFLO0FBQ25FLFlBQU0sU0FBUyxLQUFLLE9BQU8sT0FBTyxVQUFVLE1BQU0sWUFBWSxDQUFDLEtBQUs7QUFDcEUsWUFBTSxVQUFVLE1BQU0sT0FBTyxDQUFDLEtBQUs7QUFDbkMsV0FBSyxRQUFRLEtBQUssYUFBYSxLQUFLLGFBQWEsS0FBSztBQUN0RCxXQUFLLFdBQVcsU0FBUyxLQUFLLGVBQWUsR0FBRyxVQUFVLFNBQVMsS0FBSyxXQUFXO0FBQUEsSUFDckY7QUFBQSxJQUVRLGNBQW9CO0FBQzFCLFlBQU0sUUFBUTtBQUFBLFFBQ1osRUFBRSxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQUEsUUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsTUFDckI7QUFDQSxpQkFBVyxLQUFLLE9BQU87QUFDckIsY0FBTSxTQUFTLEtBQUssSUFBSSxPQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsa0JBQWtCO0FBQzNELGVBQU8sU0FBUyxDQUFDO0FBQ2pCLGFBQUssa0JBQWtCLFFBQVEsY0FBYyxJQUFJO0FBQ2pELGVBQU8sU0FBUyxFQUFFLENBQUM7QUFDbkIsYUFBSyxPQUFPLEtBQUs7QUFBQSxVQUNmO0FBQUEsVUFDQSxPQUFPLEVBQUU7QUFBQSxVQUNULE9BQU8sRUFBRTtBQUFBLFVBQ1QsU0FBUyxFQUFFO0FBQUEsVUFDWCxTQUFTLEVBQUU7QUFBQSxVQUNYLFdBQVc7QUFBQSxVQUNYLE1BQU07QUFBQSxRQUNSLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBLElBRVEsa0JBQXdCO0FBRTlCLGVBQVMsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLO0FBQzFCLGNBQU0sWUFBWSxLQUFLLElBQUksVUFBVSxHQUFHLENBQUM7QUFDekMsa0JBQVUsU0FBUyxHQUFHO0FBQ3RCLGNBQU0sS0FBSyxLQUFLLElBQUksT0FBTyxHQUFHLEdBQUcsSUFBSSxVQUFVLElBQUk7QUFDbkQsV0FBRyxlQUFlLEdBQUcsT0FBUTtBQUM3QixjQUFNLFFBQVEsS0FBSyxJQUNoQixLQUFLLEdBQUcsR0FBRyxLQUFLO0FBQUEsVUFDZixZQUFZO0FBQUEsVUFDWixVQUFVO0FBQUEsVUFDVixXQUFXO0FBQUEsVUFDWCxPQUFPO0FBQUEsUUFDVCxDQUFDLEVBQ0EsVUFBVSxHQUFHO0FBQ2hCLGtCQUFVLElBQUksQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUN6QixrQkFBVSxnQkFBZ0IsR0FBRyxHQUFHLElBQUk7QUFDcEMsa0JBQVUsV0FBVyxLQUFLO0FBQzFCLGFBQUssV0FBVyxLQUFLLEVBQUUsV0FBVyxJQUFJLE1BQU0sQ0FBQztBQUFBLE1BQy9DO0FBQUEsSUFDRjtBQUFBLElBRVEsY0FBb0I7QUFDMUIsWUFBTSxLQUFLLEtBQUssTUFBTTtBQUN0QixVQUFJLElBQUk7QUFDTixhQUFLLE9BQU87QUFBQSxVQUNWLEdBQUcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLEdBQUcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLEdBQUcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLEdBQUcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLElBQUksR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsRUFBRTtBQUFBLFVBQy9DLE1BQU0sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsSUFBSTtBQUFBLFVBQ25ELE1BQU0sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsSUFBSTtBQUFBLFVBQ25ELE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUFBLFVBQ3JELEdBQUcsR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLE9BQU8sR0FBRyxPQUFPLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUFBLFFBQ3ZEO0FBQUEsTUFDRjtBQUdBLFdBQUssTUFBTSxHQUFHLGVBQWUsQ0FBQyxZQUFrQztBQUM5RCxZQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssVUFBVSxLQUFLLElBQUksWUFBWSxFQUFHO0FBQ3hFLGFBQUssTUFBTSxrQkFBa0I7QUFFN0IsY0FBTSxTQUFTLFFBQVE7QUFDdkIsY0FBTSxTQUFTLFFBQVE7QUFHdkIsbUJBQVcsTUFBTSxLQUFLLE1BQU0sT0FBTyxHQUFHO0FBQ3BDLGNBQUksZUFBQUEsUUFBTyxLQUFLLFNBQVMsUUFBUSxRQUFRLFFBQVEsR0FBRyxLQUFLLEdBQUcsR0FBRyxLQUFLLENBQUMsS0FBSyxJQUFJO0FBQzVFLGdCQUFJLGVBQUFBLFFBQU8sS0FBSyxTQUFTLFFBQVEsS0FBSyxPQUFPLEdBQUcsS0FBSyxPQUFPLEdBQUcsR0FBRyxLQUFLLEdBQUcsR0FBRyxLQUFLLENBQUMsS0FBSyxLQUFLO0FBQzNGLG1CQUFLLGVBQWUsRUFBRTtBQUN0QjtBQUFBLFlBQ0Y7QUFDQSxpQkFBSyxhQUFhLEVBQUUsR0FBRyxHQUFHLEtBQUssR0FBRyxHQUFHLEdBQUcsS0FBSyxFQUFFO0FBQy9DLGlCQUFLLGdCQUFnQixHQUFHLEtBQUssR0FBRyxHQUFHLEtBQUssQ0FBQztBQUN6QztBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBRUEsYUFBSyxhQUFhO0FBQUEsVUFDaEIsR0FBRyxlQUFBQSxRQUFPLEtBQUssTUFBTSxRQUFRLElBQUksVUFBVSxFQUFFO0FBQUEsVUFDN0MsR0FBRyxlQUFBQSxRQUFPLEtBQUssTUFBTSxRQUFRLElBQUksVUFBVSxFQUFFO0FBQUEsUUFDL0M7QUFDQSxhQUFLLGdCQUFnQixLQUFLLFdBQVcsR0FBRyxLQUFLLFdBQVcsQ0FBQztBQUFBLE1BQzNELENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxnQkFBZ0IsR0FBVyxHQUFpQjtBQUNsRCxXQUFLLFdBQVcsWUFBWSxHQUFHLENBQUM7QUFDaEMsV0FBSyxXQUFXLFdBQVcsSUFBSTtBQUMvQixXQUFLLGtCQUFrQjtBQUFBLElBQ3pCO0FBQUEsSUFFUSx1QkFBNkI7QUFDbkMsWUFBTSxNQUFNLEtBQUssUUFBUTtBQUN6QixVQUFJLFVBQVUsR0FBRyxHQUFHLFNBQVMsT0FBTztBQUNwQyxVQUFJLFlBQVksS0FBSyxRQUFRLE1BQU0sTUFBTSxJQUFJO0FBRTdDLFlBQU0sY0FBYyxDQUFDLEdBQVcsTUFBYztBQUM1QyxjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsQ0FBQztBQUM1QixjQUFNLE9BQU8sU0FBUyxNQUFNLE9BQU8sU0FBUyxNQUFNLE1BQU07QUFDeEQsWUFBSSxRQUFRLElBQUk7QUFBQSxNQUNsQjtBQUVBLGtCQUFZLEtBQUssTUFBTSxPQUFPLEtBQUssTUFBTSxNQUFNO0FBQy9DLFdBQUssZ0JBQWdCLENBQUMsYUFBa0M7QUFDdEQsb0JBQVksU0FBUyxPQUFPLFNBQVMsTUFBTTtBQUFBLE1BQzdDO0FBQ0EsV0FBSyxNQUFNLEdBQUcsVUFBVSxLQUFLLGFBQWE7QUFBQSxJQUM1QztBQUFBO0FBQUEsSUFHTyxZQUFrQjtBQUN2QixXQUFLLE1BQU0sa0JBQWtCO0FBQzdCLFdBQUssTUFBTSxLQUFLLFNBQVMsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUN6QyxXQUFLLFNBQVM7QUFDZCxXQUFLLFNBQVM7QUFDZCxXQUFLLElBQUksWUFBWSxLQUFLLFlBQVksQ0FBQztBQUN2QyxXQUFLLElBQUksVUFBVSw0RUFBNEUsT0FBTyxHQUFJO0FBQzFHLFdBQUssZ0JBQWdCO0FBQUEsSUFDdkI7QUFBQSxJQUVPLGFBQW1CO0FBQ3hCLFdBQUssTUFBTSxrQkFBa0I7QUFDN0IsV0FBSyxNQUFNLEtBQUssU0FBUyxFQUFFLFFBQVEsSUFBSSxDQUFDO0FBQ3hDLFdBQUssTUFBTSxRQUFRO0FBRW5CLFdBQUssT0FBTyxLQUFLLGVBQUFBLFFBQU8sT0FBTyxPQUFPLFFBQVEsTUFBTTtBQUNsRCxhQUFLLFVBQVU7QUFBQSxNQUNqQixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRU8sa0JBQXdCO0FBQzdCLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLEtBQUssSUFBSSxZQUFZLEVBQUc7QUFDeEUsVUFBSSxLQUFLLGFBQWE7QUFDcEIsYUFBSyxlQUFlLEtBQUssV0FBVztBQUFBLE1BQ3RDO0FBQUEsSUFDRjtBQUFBLElBRU8sa0JBQWtCLFNBQWlCLFFBQXNCO0FBQzlELFlBQU0sS0FBSyxLQUFLLE1BQU0sSUFBSSxPQUFPO0FBQ2pDLFVBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxVQUFVO0FBQzNCLGFBQUssSUFBSSxVQUFVO0FBQ25CO0FBQUEsTUFDRjtBQUVBLFNBQUcsS0FBSyxXQUFXO0FBQ25CLFdBQUssTUFBTSxLQUFLLFNBQVMsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUV6QyxVQUFJLFlBQVk7QUFDaEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksV0FBVztBQUNmLFVBQUksY0FBYztBQUVsQixVQUFJLEdBQUcsS0FBSyxTQUFTLFFBQVE7QUFDM0IsY0FBTSxJQUFJLEdBQUcsS0FBSztBQUNsQixvQkFBWSxXQUFXLEVBQUU7QUFDekIsb0JBQVksV0FBVyxZQUFZLGNBQWM7QUFDakQsbUJBQVcsV0FBVztBQUN0QixzQkFBYyxFQUFFO0FBQUEsTUFDbEIsV0FBVyxHQUFHLEtBQUssU0FBUyxZQUFZO0FBQ3RDLGNBQU0sSUFBSSxHQUFHLEtBQUs7QUFDbEIsb0JBQVksV0FBVyxFQUFFO0FBQ3pCLG9CQUFZLFdBQVcsY0FBYyxjQUFjO0FBQ25ELG1CQUFXLENBQUM7QUFDWixzQkFBYyxFQUFFO0FBQUEsTUFDbEIsT0FBTztBQUNMLGNBQU0sSUFBSSxHQUFHLEtBQUs7QUFDbEIsb0JBQVksV0FBVyxFQUFFO0FBQ3pCLG9CQUFZLE9BQU8sWUFBWTtBQUMvQixtQkFBVyxDQUFDO0FBQ1osc0JBQWMsRUFBRTtBQUFBLE1BQ2xCO0FBR0EsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssa0JBQWtCLEtBQUssUUFBUSxnQkFBZ0IsSUFBSTtBQUN4RCxXQUFLLE9BQU8sTUFBTSxZQUFZO0FBRTlCLFdBQUssSUFBSSxrQkFBa0IsV0FBVyxVQUFVLE1BQU07QUFDcEQsYUFBSyxnQkFBZ0IsSUFBSSxXQUFXLFdBQVc7QUFBQSxNQUNqRCxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRU8sb0JBQTBCO0FBQy9CLFdBQUssTUFBTSxLQUFLLFNBQVMsRUFBRSxRQUFRLElBQUksQ0FBQztBQUFBLElBQzFDO0FBQUEsSUFFUSxnQkFBZ0IsSUFBZ0IsV0FBb0IsYUFBMkI7QUFDckYsWUFBTSxFQUFFLEdBQUcsR0FBRyxLQUFLLElBQUksR0FBRztBQUUxQixVQUFJLFdBQVc7QUFDYixhQUFLLG9CQUFvQjtBQUN6QixhQUFLLG9CQUFvQjtBQUN6QixhQUFLLFNBQVM7QUFDZCxhQUFLLFFBQVEsUUFBUSxLQUFLLElBQUksS0FBSyxLQUFLLFFBQVEsUUFBUSxDQUFDO0FBQ3pELFlBQUksU0FBUyxPQUFRLE1BQUssUUFBUSxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssUUFBUSxTQUFTLEVBQUU7QUFDakYsWUFBSSxTQUFTLFlBQVk7QUFDdkIsZUFBSyxRQUFRLFdBQVcsS0FBSyxJQUFJLEtBQUssS0FBSyxRQUFRLFdBQVcsRUFBRTtBQUNoRSxlQUFLLGVBQWU7QUFBQSxRQUN0QjtBQUNBLFlBQUksU0FBUyxRQUFTLE1BQUssUUFBUSxRQUFRLEtBQUssSUFBSSxLQUFLLEtBQUssUUFBUSxRQUFRLEVBQUU7QUFFaEYsYUFBSyxNQUFNLEtBQUssV0FBVyxFQUFFLFFBQVEsS0FBSyxDQUFDO0FBQzNDLGFBQUssY0FBYyxHQUFHLENBQUM7QUFDdkIsYUFBSyxrQkFBa0IsR0FBRyxJQUFJLElBQUksZ0JBQWdCLFNBQVM7QUFDM0QsYUFBSyxJQUFJLFVBQVUsWUFBWSxXQUFXLElBQUksT0FBTyxJQUFJO0FBQUEsTUFDM0QsT0FBTztBQUNMLGFBQUssWUFBWTtBQUNqQixhQUFLLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxRQUFRLEVBQUU7QUFDeEMsYUFBSyxRQUFRLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxRQUFRLFFBQVEsRUFBRTtBQUN4RCxZQUFJLFNBQVMsT0FBUSxNQUFLLFFBQVEsU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFFBQVEsU0FBUyxFQUFFO0FBQy9FLFlBQUksU0FBUyxZQUFZO0FBQ3ZCLGVBQUssUUFBUSxXQUFXLEtBQUssSUFBSSxHQUFHLEtBQUssUUFBUSxXQUFXLEVBQUU7QUFDOUQsZUFBSyxpQkFBaUI7QUFBQSxRQUN4QjtBQUNBLFlBQUksU0FBUyxRQUFTLE1BQUssUUFBUSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssUUFBUSxRQUFRLEVBQUU7QUFFOUUsYUFBSyxNQUFNLEtBQUssU0FBUyxFQUFFLFFBQVEsS0FBSyxDQUFDO0FBQ3pDLGFBQUssUUFBUSxLQUFLLE1BQU0sS0FBSyxJQUFLO0FBQ2xDLGFBQUssa0JBQWtCLEdBQUcsSUFBSSxJQUFJLFdBQVcsU0FBUztBQUN0RCxhQUFLLElBQUksVUFBVSxZQUFZLFdBQVcsSUFBSSxNQUFNLElBQUk7QUFBQSxNQUMxRDtBQUVBLFdBQUssaUJBQWlCLEdBQUcsS0FBSyxHQUFHO0FBQ2pDLFdBQUssYUFBYTtBQUNsQixXQUFLLElBQUksWUFBWSxLQUFLLFlBQVksQ0FBQztBQUN2QyxXQUFLLGdCQUFnQjtBQUFBLElBQ3ZCO0FBQUE7QUFBQSxJQUdPLE9BQU8sT0FBZSxTQUF1QjtBQUNsRCxZQUFNLEtBQUssS0FBSyxJQUFJLFVBQVUsS0FBTSxJQUFJO0FBQ3hDLFVBQUksS0FBSyxPQUFRO0FBRWpCLFdBQUssZUFBZSxFQUFFO0FBQUEsSUFDeEI7QUFBQSxJQUVPLFFBQVEsU0FBdUI7QUFDcEMsWUFBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxXQUFXLElBQUksR0FBRyxDQUFDO0FBQ3ZELFlBQU0sS0FBSyxVQUFVO0FBQ3JCLGVBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGFBQUssZUFBZSxFQUFFO0FBQUEsTUFDeEI7QUFBQSxJQUNGO0FBQUEsSUFFUSxlQUFlLElBQWtCO0FBQ3ZDLFdBQUssYUFBYSxFQUFFO0FBRXBCLFVBQUksS0FBSyxXQUFXLFdBQVc7QUFDN0IsYUFBSyxnQkFBZ0I7QUFDckI7QUFBQSxNQUNGO0FBRUEsWUFBTSxZQUFZLEtBQUssSUFBSSxZQUFZO0FBRXZDLFVBQUksQ0FBQyxXQUFXO0FBQ2QsYUFBSyxhQUFhLEVBQUU7QUFDcEIsYUFBSyxZQUFZLEVBQUU7QUFDbkIsYUFBSyxjQUFjLEVBQUU7QUFDckIsYUFBSyxxQkFBcUIsRUFBRTtBQUM1QixhQUFLLGlCQUFpQjtBQUFBLE1BQ3hCLE9BQU87QUFDTCxRQUFDLEtBQUssT0FBTyxLQUFvQyxZQUFZLEdBQUcsQ0FBQztBQUFBLE1BQ25FO0FBRUEsVUFBSSxLQUFLLFdBQVcsU0FBUztBQUMzQixhQUFLLGtCQUFrQixLQUFLLElBQUksR0FBRyxLQUFLLGtCQUFrQixLQUFLLEdBQUc7QUFDbEUsYUFBSyxXQUFXLFNBQVMsS0FBSyxlQUFlO0FBQzdDLFlBQUksS0FBSyxtQkFBbUIsS0FBTSxNQUFLLFdBQVcsV0FBVyxLQUFLO0FBQUEsTUFDcEU7QUFFQSxXQUFLLElBQUksWUFBWSxLQUFLLFlBQVksQ0FBQztBQUN2QyxXQUFLLGdCQUFnQjtBQUFBLElBQ3ZCO0FBQUEsSUFFUSxhQUFhLElBQWtCO0FBQ3JDLFlBQU0sT0FBTyxLQUFLLE9BQU87QUFFekIsVUFBSSxLQUFLLGtCQUFrQixHQUFHO0FBQzVCLGFBQUssa0JBQWtCLEtBQUssSUFBSSxHQUFHLEtBQUssa0JBQWtCLEVBQUU7QUFDNUQsYUFBSyxZQUFZLEtBQUssU0FBUyxJQUFJLE1BQU0sS0FBSyxTQUFTLElBQUksSUFBSTtBQUMvRCxhQUFLLE9BQU8sU0FBUyxLQUFLLE9BQU8sQ0FBQztBQUNsQztBQUFBLE1BQ0Y7QUFFQSxVQUFJLEtBQUssbUJBQW1CLEdBQUc7QUFDN0IsYUFBSyxtQkFBbUIsS0FBSyxJQUFJLEdBQUcsS0FBSyxtQkFBbUIsRUFBRTtBQUM5RCxhQUFLLFlBQVksR0FBRyxDQUFDO0FBQ3JCLGFBQUssT0FBTyxTQUFTLEtBQUssT0FBTyxDQUFDO0FBQ2xDO0FBQUEsTUFDRjtBQUVBLFVBQUksS0FBSztBQUNULFVBQUksS0FBSztBQUVULFVBQUksS0FBSyxNQUFNO0FBQ2IsWUFBSSxLQUFLLEtBQUssRUFBRSxVQUFVLEtBQUssS0FBSyxLQUFLLE9BQVEsT0FBTTtBQUN2RCxZQUFJLEtBQUssS0FBSyxFQUFFLFVBQVUsS0FBSyxLQUFLLE1BQU0sT0FBUSxPQUFNO0FBQ3hELFlBQUksS0FBSyxLQUFLLEVBQUUsVUFBVSxLQUFLLEtBQUssR0FBRyxPQUFRLE9BQU07QUFDckQsWUFBSSxLQUFLLEtBQUssRUFBRSxVQUFVLEtBQUssS0FBSyxLQUFLLE9BQVEsT0FBTTtBQUV2RCxZQUFJLGVBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSyxLQUFLLENBQUMsS0FBSyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEtBQUssS0FBSyxLQUFLLEdBQUc7QUFDbEcsY0FBSSxLQUFLLGFBQWE7QUFDcEIsaUJBQUssZUFBZSxLQUFLLFdBQVc7QUFDcEM7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxZQUFNLE9BQU8sVUFBVSxjQUFjLFVBQVUsWUFBWSxJQUFJLENBQUM7QUFDaEUsWUFBTSxNQUFNLE9BQU8sQ0FBQztBQUNwQixVQUFJLEtBQUs7QUFDUCxZQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssQ0FBQyxLQUFLLENBQUMsSUFBSSxJQUFLLE1BQUssSUFBSSxLQUFLLENBQUM7QUFDckQsWUFBSSxLQUFLLElBQUksSUFBSSxLQUFLLENBQUMsS0FBSyxDQUFDLElBQUksSUFBSyxNQUFLLElBQUksS0FBSyxDQUFDO0FBQ3JELFlBQUksSUFBSSxRQUFRLENBQUMsR0FBRyxXQUFXLEtBQUssYUFBYTtBQUMvQyxlQUFLLGVBQWUsS0FBSyxXQUFXO0FBQ3BDO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxVQUFJLE9BQU8sS0FBSyxPQUFPLEdBQUc7QUFDeEIsYUFBSyxhQUFhO0FBQUEsTUFDcEIsV0FBVyxLQUFLLFlBQVk7QUFDMUIsY0FBTSxLQUFLLEtBQUssV0FBVyxJQUFJLEtBQUssT0FBTztBQUMzQyxjQUFNLEtBQUssS0FBSyxXQUFXLElBQUksS0FBSyxPQUFPO0FBQzNDLGNBQU0sT0FBTyxLQUFLLE1BQU0sSUFBSSxFQUFFO0FBQzlCLFlBQUksT0FBTyxJQUFJO0FBQ2IsZUFBSyxhQUFhO0FBQUEsUUFDcEIsT0FBTztBQUNMLGVBQUssS0FBSztBQUNWLGVBQUssS0FBSztBQUFBLFFBQ1o7QUFBQSxNQUNGO0FBRUEsWUFBTSxNQUFNLEtBQUssTUFBTSxJQUFJLEVBQUU7QUFDN0IsVUFBSSxNQUFNLE1BQU07QUFDZCxjQUFNLEtBQUssS0FBSyxLQUFLLElBQUksR0FBRyxHQUFHO0FBQy9CLGNBQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxHQUFHLEdBQUc7QUFDL0IsYUFBSyxZQUFZLEtBQUssY0FBYyxLQUFLLFlBQVk7QUFFckQsWUFBSSxLQUFLLEtBQU0sTUFBSyxPQUFPLFNBQVMsSUFBSTtBQUFBLGlCQUMvQixLQUFLLElBQUssTUFBSyxPQUFPLFNBQVMsS0FBSztBQUU3QyxZQUFJLEtBQUssZUFBZSxjQUFjO0FBQ3BDLGVBQUssYUFBYTtBQUNsQixlQUFLLGtCQUFrQixLQUFLLFFBQVEsY0FBYyxJQUFJO0FBQUEsUUFDeEQ7QUFHQSxjQUFNLE9BQU8sS0FBSyxTQUFTLElBQUksWUFBWTtBQUMzQyxjQUFNLFdBQVcsTUFBTSxnQkFBZ0I7QUFDdkMsY0FBTSxTQUFTLE1BQU0saUJBQWlCO0FBQ3RDLGNBQU0sT0FBTyxlQUFBQSxRQUFPLEtBQUssTUFBTyxlQUFlLFlBQWEsU0FBUyxLQUFLLE1BQU0sSUFBSTtBQUNwRixhQUFLLE9BQU8sTUFBTSxZQUFZO0FBRTlCLGFBQUssaUJBQWlCO0FBQ3RCLFlBQUksS0FBSyxpQkFBaUIsR0FBRztBQUMzQixlQUFLLGdCQUFnQjtBQUNyQixlQUFLLE1BQU0sS0FBSyxRQUFRLEVBQUUsUUFBUSxNQUFNLFFBQVEsS0FBSyxDQUFDO0FBQUEsUUFDeEQ7QUFBQSxNQUNGLE9BQU87QUFDTCxhQUFLLFlBQVksR0FBRyxDQUFDO0FBQ3JCLFlBQUksS0FBSyxlQUFlLGVBQWU7QUFDckMsZUFBSyxhQUFhO0FBQ2xCLGVBQUssa0JBQWtCLEtBQUssUUFBUSxlQUFlLElBQUk7QUFDdkQsZUFBSyxPQUFPLE1BQU0sWUFBWTtBQUFBLFFBQ2hDO0FBQUEsTUFDRjtBQUVBLFdBQUssT0FBTyxTQUFTLEtBQUssT0FBTyxDQUFDO0FBR2xDLFVBQUksT0FBMEI7QUFDOUIsVUFBSSxXQUFXO0FBQ2YsaUJBQVcsTUFBTSxLQUFLLE1BQU0sT0FBTyxHQUFHO0FBQ3BDLGNBQU0sSUFBSSxlQUFBQSxRQUFPLEtBQUssU0FBUyxRQUFRLEtBQUssT0FBTyxHQUFHLEtBQUssT0FBTyxHQUFHLEdBQUcsS0FBSyxHQUFHLEdBQUcsS0FBSyxDQUFDO0FBQ3pGLFlBQUksSUFBSSxVQUFVO0FBQ2hCLHFCQUFXO0FBQ1gsaUJBQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUNBLFdBQUssY0FBYztBQUVuQixVQUFJLE1BQU07QUFDUixjQUFNLFFBQ0osS0FBSyxLQUFLLFNBQVMsU0FDZiw4QkFDQSxLQUFLLEtBQUssU0FBUyxhQUNqQiwyQkFDQTtBQUNSLGFBQUssSUFBSSxrQkFBa0IsS0FBSztBQUFBLE1BQ2xDLE9BQU87QUFDTCxhQUFLLElBQUksa0JBQWtCLElBQUk7QUFBQSxNQUNqQztBQUFBLElBQ0Y7QUFBQSxJQUVRLGVBQWUsSUFBc0I7QUFDM0MsV0FBSyxhQUFhO0FBQ2xCLFdBQUssTUFBTSxLQUFLLFNBQVMsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUN6QyxXQUFLLElBQUksY0FBYyxHQUFHLElBQUk7QUFBQSxJQUNoQztBQUFBLElBRVEsWUFBWSxJQUFrQjtBQUNwQyxXQUFLLGNBQWM7QUFDbkIsVUFBSSxLQUFLLGNBQWMsS0FBSyxLQUFLLE1BQU0sT0FBTyxHQUFHO0FBQy9DLGNBQU0sUUFBb0IsQ0FBQyxRQUFRLFlBQVksT0FBTztBQUV0RCxjQUFNLGNBQWMsSUFBSSxJQUFJLE1BQU0sS0FBSyxLQUFLLE1BQU0sT0FBTyxDQUFDLEVBQUUsSUFBSSxDQUFDLE1BQU0sRUFBRSxLQUFLLElBQUksQ0FBQztBQUNuRixjQUFNLFVBQVUsTUFBTSxPQUFPLENBQUMsTUFBTSxDQUFDLFlBQVksSUFBSSxDQUFDLENBQUM7QUFDdkQsY0FBTSxPQUFPLFFBQVEsU0FBUyxJQUFJLGVBQUFBLFFBQU8sTUFBTSxNQUFNLFVBQVUsT0FBTyxJQUFJLGVBQUFBLFFBQU8sTUFBTSxNQUFNLFVBQVUsS0FBSztBQUM1RyxhQUFLLGdCQUFnQixJQUFJO0FBQ3pCLGFBQUssYUFBYTtBQUFBLE1BQ3BCO0FBRUEsWUFBTSxVQUF3QixDQUFDO0FBQy9CLGlCQUFXLE1BQU0sS0FBSyxNQUFNLE9BQU8sR0FBRztBQUNwQyxXQUFHLEtBQUssaUJBQWlCO0FBQ3pCLGNBQU0sUUFBUSxlQUFBQSxRQUFPLEtBQUssTUFBTSxHQUFHLEtBQUssZ0JBQWdCLEdBQUcsS0FBSyxTQUFTLEdBQUcsQ0FBQztBQUM3RSxXQUFHLFFBQVEsUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUs7QUFDekMsV0FBRyxRQUFRLFlBQVksUUFBUSxNQUFNLFdBQVcsUUFBUSxPQUFPLFdBQVc7QUFFMUUsY0FBTSxRQUFRLElBQUksS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLElBQUssSUFBSTtBQUNwRCxXQUFHLEtBQUssU0FBUyxLQUFLO0FBRXRCLFlBQUksR0FBRyxLQUFLLGlCQUFpQixHQUFHO0FBQzlCLGtCQUFRLEtBQUssRUFBRTtBQUFBLFFBQ2pCO0FBQUEsTUFDRjtBQUVBLGlCQUFXLE1BQU0sU0FBUztBQUN4QixhQUFLLGtCQUFrQixFQUFFO0FBQUEsTUFDM0I7QUFBQSxJQUNGO0FBQUEsSUFFUSxrQkFBa0IsSUFBc0I7QUFDOUMsWUFBTSxPQUFPLEdBQUcsS0FBSztBQUNyQixXQUFLLE1BQU0sS0FBSyxTQUFTLEVBQUUsUUFBUSxLQUFLLENBQUM7QUFDekMsV0FBSyxRQUFRLEtBQUssTUFBTSxLQUFLLElBQUs7QUFFbEMsVUFBSSxTQUFTLFFBQVE7QUFDbkIsYUFBSyxRQUFRLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxRQUFRLFNBQVMsRUFBRTtBQUMxRCxhQUFLLFFBQVEsUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLFFBQVEsUUFBUSxFQUFFO0FBQ3hELGFBQUssSUFBSSxVQUFVLHdFQUFtRSxNQUFNLElBQUk7QUFBQSxNQUNsRyxXQUFXLFNBQVMsWUFBWTtBQUM5QixhQUFLLFFBQVEsV0FBVyxLQUFLLElBQUksR0FBRyxLQUFLLFFBQVEsV0FBVyxFQUFFO0FBQzlELGFBQUssUUFBUSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssUUFBUSxRQUFRLEVBQUU7QUFDeEQsYUFBSyxpQkFBaUI7QUFDdEIsYUFBSyxJQUFJLFVBQVUsc0RBQXNELE1BQU0sSUFBSTtBQUFBLE1BQ3JGLE9BQU87QUFDTCxhQUFLLFFBQVEsUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLFFBQVEsUUFBUSxFQUFFO0FBQ3hELGFBQUssUUFBUSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssUUFBUSxRQUFRLEVBQUU7QUFDeEQsYUFBSyxJQUFJLFVBQVUsNkRBQTZELE1BQU0sSUFBSTtBQUFBLE1BQzVGO0FBRUEsV0FBSyxpQkFBaUIsR0FBRyxLQUFLLEdBQUc7QUFDakMsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFBQSxJQUVRLGdCQUFnQixNQUFzQjtBQUM1QyxZQUFNLFFBQVEsU0FBUyxTQUFTLGFBQWEsU0FBUyxhQUFhLGlCQUFpQjtBQUVwRixZQUFNLFdBQVcsTUFBTSxLQUFLLEtBQUssTUFBTSxPQUFPLENBQUMsRUFBRSxJQUFJLENBQUMsTUFBTSxHQUFHLEVBQUUsS0FBSyxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsRUFBRTtBQUNyRixZQUFNLE9BQU8sTUFBTSxPQUFPLENBQUMsTUFBTSxDQUFDLFNBQVMsU0FBUyxHQUFHLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxFQUFFLENBQUM7QUFDcEUsVUFBSSxLQUFLLFdBQVcsRUFBRztBQUV2QixZQUFNLE9BQU8sZUFBQUEsUUFBTyxNQUFNLE1BQU0sVUFBVSxJQUFJO0FBQzlDLFlBQU0sV0FBVyxLQUFLLFNBQVMsSUFBSTtBQUNuQyxZQUFNLFVBQVU7QUFDaEIsWUFBTSxNQUFNLFFBQVEsRUFBRSxLQUFLLFdBQVc7QUFFdEMsWUFBTSxPQUFtQjtBQUFBLFFBQ3ZCO0FBQUEsUUFDQTtBQUFBLFFBQ0EsR0FBRyxLQUFLO0FBQUEsUUFDUixHQUFHLEtBQUs7QUFBQSxRQUNSO0FBQUEsUUFDQSxlQUFlO0FBQUEsUUFDZjtBQUFBLFFBQ0EsVUFBVTtBQUFBLE1BQ1o7QUFFQSxZQUFNLFNBQVMsU0FBUyxTQUFTLGdCQUFnQixTQUFTLGFBQWEsZ0JBQWdCO0FBQ3ZGLFlBQU0sWUFBWSxTQUFTLFNBQVMsV0FBVyxTQUFTLGFBQWEsVUFBVztBQUNoRixZQUFNLFVBQVUsU0FBUyxTQUFTLFNBQVMsU0FBUyxhQUFhLFNBQVM7QUFFMUUsWUFBTSxPQUFPLEtBQUssSUFBSSxPQUFPLEtBQUssR0FBRyxLQUFLLElBQUksR0FBRyxJQUFJLFdBQVcsSUFBSTtBQUNwRSxXQUFLLGVBQWUsR0FBRyxXQUFXLEdBQUc7QUFDckMsV0FBSyxTQUFTLEtBQUssSUFBSSxFQUFFO0FBRXpCLFlBQU0sU0FBUyxLQUFLLElBQUksT0FBTyxLQUFLLEdBQUcsS0FBSyxHQUFHLE1BQU07QUFDckQsYUFBTyxTQUFTLFNBQVMsU0FBUyxPQUFPLElBQUk7QUFDN0MsYUFBTyxVQUFVLEtBQUssSUFBSTtBQUMxQixhQUFPLFNBQVMsS0FBSyxDQUFDO0FBRXRCLFlBQU0sUUFBUSxLQUFLLElBQUksVUFBVSxLQUFLLEdBQUcsS0FBSyxJQUFJLElBQUksSUFBSSxHQUFHLFNBQVUsSUFBSTtBQUMzRSxZQUFNLFNBQVMsS0FBSyxJQUFJLENBQUM7QUFDekIsWUFBTSxVQUFVLEtBQUssSUFBSSxVQUFVLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksR0FBRyxTQUFVLENBQUMsRUFBRSxVQUFVLEdBQUcsR0FBRztBQUNqRyxjQUFRLFNBQVMsS0FBSyxJQUFJLENBQUM7QUFFM0IsWUFBTSxZQUFZLEtBQUssSUFDcEIsS0FBSyxLQUFLLEdBQUcsS0FBSyxJQUFJLElBQUksU0FBUztBQUFBLFFBQ2xDLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLE9BQU87QUFBQSxRQUNQLGlCQUFpQjtBQUFBLFFBQ2pCLFNBQVMsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsTUFDeEIsQ0FBQyxFQUNBLFVBQVUsR0FBRztBQUNoQixnQkFBVSxTQUFTLEtBQUssSUFBSSxDQUFDO0FBRTdCLFdBQUssTUFBTSxJQUFJLEtBQUssRUFBRSxNQUFNLFFBQVEsTUFBTSxPQUFPLFNBQVMsVUFBVSxDQUFDO0FBQUEsSUFDdkU7QUFBQSxJQUVRLFNBQVMsTUFBcUQ7QUFDcEUsVUFBSSxTQUFTLFFBQVE7QUFDbkIsWUFBSSxLQUFLLFNBQVMsV0FBVyxFQUFHLE1BQUssV0FBVyxlQUFBQSxRQUFPLE1BQU0sTUFBTSxRQUFRLENBQUMsR0FBRyxVQUFVLENBQUM7QUFDMUYsZUFBTyxLQUFLLFNBQVMsSUFBSTtBQUFBLE1BQzNCO0FBQ0EsVUFBSSxTQUFTLFlBQVk7QUFDdkIsWUFBSSxLQUFLLGFBQWEsV0FBVyxFQUFHLE1BQUssZUFBZSxlQUFBQSxRQUFPLE1BQU0sTUFBTSxRQUFRLENBQUMsR0FBRyxjQUFjLENBQUM7QUFDdEcsZUFBTyxLQUFLLGFBQWEsSUFBSTtBQUFBLE1BQy9CO0FBQ0EsVUFBSSxLQUFLLFVBQVUsV0FBVyxFQUFHLE1BQUssWUFBWSxlQUFBQSxRQUFPLE1BQU0sTUFBTSxRQUFRLENBQUMsR0FBRyxXQUFXLENBQUM7QUFDN0YsYUFBTyxLQUFLLFVBQVUsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFFUSxpQkFBaUIsS0FBbUI7QUFDMUMsWUFBTSxLQUFLLEtBQUssTUFBTSxJQUFJLEdBQUc7QUFDN0IsVUFBSSxDQUFDLEdBQUk7QUFDVCxTQUFHLE9BQU8sUUFBUTtBQUNsQixTQUFHLEtBQUssUUFBUTtBQUNoQixTQUFHLE1BQU0sUUFBUTtBQUNqQixTQUFHLFFBQVEsUUFBUTtBQUNuQixTQUFHLFVBQVUsUUFBUTtBQUNyQixXQUFLLE1BQU0sT0FBTyxHQUFHO0FBQ3JCLFVBQUksS0FBSyxhQUFhLEtBQUssUUFBUSxLQUFLO0FBQ3RDLGFBQUssY0FBYztBQUNuQixhQUFLLElBQUksa0JBQWtCLElBQUk7QUFBQSxNQUNqQztBQUFBLElBQ0Y7QUFBQTtBQUFBLElBR1EsY0FBYyxJQUFrQjtBQUN0QyxXQUFLLGVBQWU7QUFDcEIsVUFBSSxLQUFLLGVBQWUsS0FBSyxLQUFLLFFBQVEsU0FBUyxHQUFHO0FBQ3BELGFBQUssY0FBYztBQUNuQixjQUFNLE9BQU8sZUFBQUEsUUFBTyxNQUFNLE1BQU0sVUFBVSxZQUFZO0FBQ3RELGNBQU0sT0FBTyxLQUFLLElBQUksT0FBTyxLQUFLLEdBQUcsS0FBSyxHQUFHLElBQUksVUFBVSxJQUFJO0FBQy9ELGFBQUssZUFBZSxHQUFHLFVBQVUsR0FBRztBQUNwQyxhQUFLLFNBQVMsS0FBSyxJQUFJLEVBQUU7QUFDekIsYUFBSyxRQUFRLEtBQUs7QUFBQSxVQUNoQixHQUFHLEtBQUs7QUFBQSxVQUNSLEdBQUcsS0FBSyxJQUFJO0FBQUEsVUFDWixTQUFTLEtBQUs7QUFBQSxVQUNkLFNBQVMsS0FBSztBQUFBLFVBQ2QsT0FBTztBQUFBLFVBQ1AsT0FBTztBQUFBLFVBQ1AsZUFBZTtBQUFBLFVBQ2YsV0FBVztBQUFBLFFBQ2IsQ0FBQztBQUFBLE1BQ0g7QUFFQSxlQUFTLElBQUksS0FBSyxRQUFRLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUNqRCxjQUFNLElBQUksS0FBSyxRQUFRLENBQUM7QUFDeEIsWUFBSSxFQUFFLFVBQVUsUUFBUTtBQUN0QixZQUFFLFNBQVM7QUFDWCxnQkFBTSxRQUFRLE9BQU8sS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLElBQUksSUFBSTtBQUN0RCxZQUFFLGNBQWMsU0FBUyxLQUFLO0FBQzlCLGNBQUksRUFBRSxTQUFTLEdBQUc7QUFDaEIsY0FBRSxRQUFRO0FBQ1YsY0FBRSxRQUFRO0FBQ1YsY0FBRSxZQUFZLEtBQUssSUFBSSxNQUFNLEVBQUUsU0FBUyxFQUFFLFVBQVUsS0FBSyxhQUFhO0FBQ3RFLGNBQUUsVUFBVSxTQUFTLElBQUk7QUFDekIsY0FBRSxVQUFVLFNBQVMsRUFBRSxVQUFVLEVBQUU7QUFDbkMsaUJBQUssTUFBTSxLQUFLLFVBQVUsRUFBRSxRQUFRLElBQUksQ0FBQztBQUFBLFVBQzNDO0FBQUEsUUFDRixXQUFXLEVBQUUsVUFBVSxRQUFRO0FBQzdCLFlBQUUsU0FBUztBQUNYLGNBQUksRUFBRSxXQUFXO0FBQ2YsZ0JBQUksRUFBRSxVQUFVLElBQUksRUFBRSxTQUFTO0FBQzdCLGdCQUFFLFVBQVUsSUFBSSxLQUFLLElBQUksRUFBRSxTQUFTLEVBQUUsVUFBVSxJQUFJLE1BQU0sRUFBRTtBQUFBLFlBQzlELE9BQU87QUFFTCxnQkFBRSxVQUFVLEtBQUssS0FBSztBQUN0QixnQkFBRSxVQUFVLFlBQVksTUFBTTtBQUFBLFlBQ2hDO0FBQ0EsY0FBRSxVQUFVLFNBQVMsRUFBRSxVQUFVLENBQUM7QUFFbEMsZ0JBQ0UsQ0FBQyxFQUFFLGFBQ0gsS0FBSyxtQkFBbUIsS0FDeEIsZUFBQUEsUUFBTyxLQUFLLFNBQVMsUUFBUSxLQUFLLE9BQU8sR0FBRyxLQUFLLE9BQU8sR0FBRyxFQUFFLFVBQVUsR0FBRyxFQUFFLFVBQVUsQ0FBQyxJQUFJLElBQzNGO0FBQ0EsZ0JBQUUsWUFBWTtBQUNkLG1CQUFLLG9CQUFvQixFQUFFLFVBQVUsR0FBRyxFQUFFLFVBQVUsQ0FBQztBQUFBLFlBQ3ZEO0FBQUEsVUFDRjtBQUVBLGNBQUksRUFBRSxTQUFTLEdBQUc7QUFDaEIsY0FBRSxjQUFjLFFBQVE7QUFDeEIsY0FBRSxXQUFXLFFBQVE7QUFDckIsaUJBQUssUUFBUSxPQUFPLEdBQUcsQ0FBQztBQUFBLFVBQzFCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxvQkFBb0IsSUFBWSxJQUFrQjtBQUN4RCxXQUFLLGtCQUFrQjtBQUN2QixXQUFLLGFBQWE7QUFDbEIsV0FBSyxrQkFBa0IsS0FBSyxRQUFRLGVBQWUsSUFBSTtBQUN2RCxXQUFLLE9BQU8sTUFBTSxZQUFZO0FBRTlCLFlBQU0sS0FBSyxLQUFLLE9BQU8sSUFBSTtBQUMzQixZQUFNLEtBQUssS0FBSyxPQUFPLElBQUk7QUFDM0IsWUFBTSxNQUFNLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxJQUFJLEVBQUUsQ0FBQztBQUMxQyxNQUFDLEtBQUssT0FBTyxLQUFvQyxZQUFhLEtBQUssTUFBTyxLQUFNLEtBQUssTUFBTyxHQUFHO0FBRS9GLFdBQUssTUFBTSxLQUFLLFVBQVUsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUMxQyxXQUFLLFFBQVEsS0FBSyxNQUFNLEtBQUssSUFBSztBQUNsQyxXQUFLLFFBQVEsUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLFFBQVEsUUFBUSxDQUFDO0FBQ3ZELFdBQUssa0JBQWtCLEtBQUssT0FBTyxHQUFHLEtBQUssT0FBTyxJQUFJLElBQUksV0FBVyxTQUFTO0FBQzlFLFdBQUssSUFBSSxVQUFVLHNEQUFzRCxNQUFNLElBQUk7QUFDbkYsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFBQTtBQUFBLElBR1EsYUFBYSxJQUFrQjtBQUNyQyxpQkFBVyxLQUFLLEtBQUssUUFBUTtBQUMzQixZQUFJLEVBQUUsWUFBWSxHQUFHO0FBQ25CLFlBQUUsYUFBYTtBQUNmLGNBQUksRUFBRSxTQUFTLGNBQWM7QUFDM0IsY0FBRSxPQUFPO0FBQ1QsaUJBQUssa0JBQWtCLEVBQUUsUUFBUSxjQUFjLElBQUk7QUFBQSxVQUNyRDtBQUNBLGNBQUksRUFBRSxhQUFhLEdBQUc7QUFDcEIsY0FBRSxVQUFVLEVBQUUsUUFBUSxlQUFBQSxRQUFPLEtBQUssUUFBUSxNQUFNLEdBQUc7QUFDbkQsY0FBRSxVQUFVLEVBQUUsUUFBUSxlQUFBQSxRQUFPLEtBQUssUUFBUSxLQUFLLEVBQUU7QUFBQSxVQUNuRDtBQUFBLFFBQ0YsT0FBTztBQUNMLGdCQUFNLEtBQUssRUFBRSxVQUFVLEVBQUUsT0FBTztBQUNoQyxnQkFBTSxLQUFLLEVBQUUsVUFBVSxFQUFFLE9BQU87QUFDaEMsZ0JBQU0sT0FBTyxLQUFLLE1BQU0sSUFBSSxFQUFFO0FBQzlCLGNBQUksT0FBTyxJQUFJO0FBQ2IsY0FBRSxZQUFZLGVBQUFBLFFBQU8sS0FBSyxhQUFhLEtBQUssR0FBRztBQUFBLFVBQ2pELE9BQU87QUFDTCxrQkFBTSxRQUFRO0FBQ2QsY0FBRSxPQUFPLEtBQU0sS0FBSyxPQUFRLFFBQVE7QUFDcEMsY0FBRSxPQUFPLEtBQU0sS0FBSyxPQUFRLFFBQVE7QUFDcEMsY0FBRSxPQUFPLFNBQVMsS0FBSyxFQUFFO0FBQ3pCLGNBQUUsT0FBTyxTQUFTLEVBQUUsT0FBTyxDQUFDO0FBQzVCLGdCQUFJLEVBQUUsU0FBUyxjQUFjO0FBQzNCLGdCQUFFLE9BQU87QUFDVCxtQkFBSyxrQkFBa0IsRUFBRSxRQUFRLGNBQWMsSUFBSTtBQUFBLFlBQ3JEO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsbUJBQXlCO0FBQy9CLFVBQUksS0FBSyxhQUFhLFVBQVUsRUFBRztBQUNuQyxZQUFNLEtBQUssZUFBQUEsUUFBTyxLQUFLLFFBQVEsS0FBSyxHQUFHO0FBQ3ZDLFlBQU0sS0FBSyxPQUFPLGVBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssRUFBRTtBQUM3QyxZQUFNLFFBQVEsS0FBSyxJQUFJLFFBQVEsSUFBSSxJQUFJLElBQUksSUFBSSxTQUFVLElBQUk7QUFDN0QsWUFBTSxTQUFTLEdBQUc7QUFDbEIsV0FBSyxhQUFhLEtBQUssS0FBSztBQUFBLElBQzlCO0FBQUEsSUFFUSxpQkFBdUI7QUFDN0IsWUFBTSxRQUFRLEtBQUssYUFBYSxJQUFJO0FBQ3BDLGFBQU8sUUFBUTtBQUFBLElBQ2pCO0FBQUEsSUFFUSxxQkFBcUIsSUFBa0I7QUFDN0MsV0FBSyxxQkFBcUI7QUFDMUIsVUFBSSxLQUFLLHFCQUFxQixHQUFLO0FBQ2pDLGFBQUsscUJBQXFCO0FBRTFCLGNBQU0sYUFBYSxDQUFDLEtBQUssUUFBUSxRQUFRLEtBQUssUUFBUSxVQUFVLEtBQUssUUFBUSxLQUFLLEVBQUUsT0FBTyxDQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUU7QUFDMUcsWUFBSSxhQUFhLEdBQUc7QUFDbEIsZUFBSyxRQUFRLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ3RFLGVBQUssYUFBYTtBQUFBLFFBQ3BCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixZQUFNLE1BQU0sS0FBSyxRQUFRO0FBQ3pCLFlBQU0sT0FBTyxJQUFJO0FBQ2pCLFlBQU0sSUFBSSxLQUFLLE1BQU07QUFDckIsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixZQUFNLE9BQU87QUFDYixZQUFNLFNBQVM7QUFDZixZQUFNLFlBQVk7QUFFbEIsVUFBSSxNQUFNO0FBQ1YsaUJBQVcsTUFBTSxLQUFLLE1BQU0sT0FBTyxHQUFHO0FBQ3BDLFlBQUksT0FBTyxLQUFLLFdBQVcsT0FBUTtBQUNuQyxjQUFNLFNBQ0osR0FBRyxLQUFLLEtBQUssS0FBSyxJQUFJLE1BQ3RCLEdBQUcsS0FBSyxLQUFLLEtBQUssUUFBUSxNQUMxQixHQUFHLEtBQUssS0FBSyxLQUFLLElBQUksTUFDdEIsR0FBRyxLQUFLLEtBQUssS0FBSyxTQUFTO0FBRTdCLFlBQUksT0FBUTtBQUVaLGNBQU0sS0FBSyxLQUFLLFdBQVcsS0FBSztBQUNoQyxjQUFNLEtBQUssS0FBSztBQUNoQixjQUFNLEtBQUssS0FBSztBQUNoQixjQUFNLFFBQVEsS0FBSyxNQUFNLEdBQUcsS0FBSyxJQUFJLElBQUksR0FBRyxLQUFLLElBQUksRUFBRTtBQUN2RCxjQUFNLFFBQVEsSUFBSSxJQUFJO0FBQ3RCLGNBQU0sU0FBUyxJQUFJLFNBQVMsYUFBYTtBQUV6QyxjQUFNLE1BQU0sS0FBSyxJQUFJLEtBQUs7QUFDMUIsY0FBTSxNQUFNLEtBQUssSUFBSSxLQUFLO0FBQzFCLGNBQU0sS0FBSyxLQUFLLElBQUksR0FBRyxJQUFJLE9BQVEsUUFBUSxLQUFLLElBQUksR0FBRyxJQUFJO0FBQzNELGNBQU0sS0FBSyxLQUFLLElBQUksR0FBRyxJQUFJLE9BQVEsUUFBUSxLQUFLLElBQUksR0FBRyxJQUFJO0FBQzNELGNBQU0sSUFBSSxLQUFLLElBQUksSUFBSSxFQUFFO0FBRXpCLGNBQU0sS0FBSyxJQUFJLElBQUksTUFBTTtBQUN6QixjQUFNLEtBQUssU0FBUyxRQUFRLE1BQU07QUFFbEMsY0FBTSxZQUFZLEdBQUcsS0FBSyxTQUFTLFNBQVMsV0FBVyxHQUFHLEtBQUssU0FBUyxhQUFhLFVBQVc7QUFDaEcsY0FBTSxRQUFRLEdBQUcsS0FBSyxTQUFTLFNBQVMsTUFBTSxHQUFHLEtBQUssU0FBUyxhQUFhLE1BQU07QUFFbEYsV0FBRyxVQUFVLFlBQVksSUFBSSxFQUFFO0FBQy9CLFdBQUcsR0FBRyxlQUFlLEdBQUcsU0FBUztBQUNqQyxXQUFHLE1BQU0sUUFBUSxLQUFLO0FBQ3RCLFdBQUcsVUFBVSxXQUFXLElBQUk7QUFBQSxNQUM5QjtBQUVBLGVBQVMsSUFBSSxLQUFLLElBQUksS0FBSyxXQUFXLFFBQVEsS0FBSztBQUNqRCxhQUFLLFdBQVcsQ0FBQyxFQUFFLFVBQVUsV0FBVyxLQUFLO0FBQUEsTUFDL0M7QUFBQSxJQUNGO0FBQUEsSUFFUSxjQUFjLEdBQVcsR0FBaUI7QUFDaEQsWUFBTSxTQUFTLENBQUMsU0FBVSxVQUFVLFVBQVUsVUFBVSxPQUFRO0FBQ2hFLGVBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxLQUFLO0FBQzNCLGNBQU0sT0FBTyxLQUFLLElBQUksVUFBVSxHQUFHLElBQUksSUFBSSxHQUFHLEdBQUcsT0FBTyxJQUFJLE9BQU8sTUFBTSxDQUFDO0FBQzFFLGFBQUssU0FBUyxHQUFJO0FBQ2xCLGNBQU0sUUFBUSxlQUFBQSxRQUFPLEtBQUssYUFBYSxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ3JELGNBQU0sT0FBTyxlQUFBQSxRQUFPLEtBQUssYUFBYSxJQUFJLEVBQUU7QUFDNUMsYUFBSyxPQUFPLElBQUk7QUFBQSxVQUNkLFNBQVM7QUFBQSxVQUNULEdBQUcsSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJO0FBQUEsVUFDekIsR0FBRyxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssSUFBSSxPQUFPO0FBQUEsVUFDckMsT0FBTyxlQUFBQSxRQUFPLEtBQUssUUFBUSxNQUFNLEdBQUc7QUFBQSxVQUNwQyxPQUFPO0FBQUEsVUFDUCxVQUFVLGVBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssR0FBRztBQUFBLFVBQ3RDLE1BQU07QUFBQSxVQUNOLFlBQVksTUFBTSxLQUFLLFFBQVE7QUFBQSxRQUNqQyxDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUFrQixHQUFXLEdBQVcsTUFBYyxPQUFxQjtBQUNqRixZQUFNLElBQUksS0FBSyxJQUNaLEtBQUssR0FBRyxHQUFHLE1BQU07QUFBQSxRQUNoQixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWDtBQUFBLFFBQ0EsUUFBUTtBQUFBLFFBQ1IsaUJBQWlCO0FBQUEsTUFDbkIsQ0FBQyxFQUNBLFVBQVUsR0FBRyxFQUNiLFNBQVMsSUFBSTtBQUVoQixXQUFLLE9BQU8sSUFBSTtBQUFBLFFBQ2QsU0FBUztBQUFBLFFBQ1QsR0FBRyxJQUFJO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixNQUFNO0FBQUEsUUFDTixZQUFZLE1BQU0sRUFBRSxRQUFRO0FBQUEsTUFDOUIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLGVBQXFCO0FBQzNCLFVBQUksS0FBSyxXQUFXLFVBQVc7QUFFL0IsVUFBSSxLQUFLLG9CQUFvQixnQkFBZ0I7QUFDM0MsYUFBSyxTQUFTO0FBQ2QsYUFBSyxVQUFVO0FBQ2YsYUFBSyxZQUFZO0FBQ2pCLGFBQUssTUFBTSxLQUFLLFdBQVcsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUMzQyxhQUFLLElBQUksa0JBQWtCLElBQUk7QUFDL0IsYUFBSyxJQUFJLFlBQVksS0FBSyxZQUFZLENBQUM7QUFDdkM7QUFBQSxNQUNGO0FBRUEsVUFBSSxLQUFLLFFBQVEsU0FBUyxHQUFHO0FBQzNCLGFBQUssWUFBWSx3RUFBbUU7QUFBQSxNQUN0RixXQUFXLEtBQUssUUFBUSxVQUFVLEdBQUc7QUFDbkMsYUFBSyxZQUFZLHdFQUF3RTtBQUFBLE1BQzNGLFdBQVcsS0FBSyxRQUFRLFlBQVksR0FBRztBQUNyQyxhQUFLLFlBQVksK0VBQStFO0FBQUEsTUFDbEcsV0FBVyxLQUFLLFFBQVEsU0FBUyxHQUFHO0FBQ2xDLGFBQUssWUFBWSw4RUFBOEU7QUFBQSxNQUNqRztBQUFBLElBQ0Y7QUFBQSxJQUVRLFlBQVksUUFBc0I7QUFDeEMsV0FBSyxTQUFTO0FBQ2QsV0FBSyxVQUFVO0FBQ2YsV0FBSyxZQUFZO0FBQ2pCLFdBQUssTUFBTSxLQUFLLFNBQVMsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUN6QyxXQUFLLElBQUksa0JBQWtCLElBQUk7QUFDL0IsV0FBSyxJQUFJLFlBQVksS0FBSyxZQUFZLENBQUM7QUFBQSxJQUN6QztBQUFBLElBRU8sY0FBNEI7QUFDakMsYUFBTztBQUFBLFFBQ0wsUUFBUSxLQUFLO0FBQUEsUUFDYixPQUFPLEtBQUs7QUFBQSxRQUNaLGtCQUFrQixLQUFLO0FBQUEsUUFDdkIsZUFBZTtBQUFBLFFBQ2Ysa0JBQWtCLEtBQUs7QUFBQSxRQUN2QixVQUFVLEtBQUs7QUFBQSxRQUNmLFNBQVMsS0FBSztBQUFBLFFBQ2QsV0FBVyxLQUFLO0FBQUEsUUFDaEIsU0FBUyxFQUFFLEdBQUcsS0FBSyxRQUFRO0FBQUEsUUFDM0IsaUJBQWlCLEtBQUssTUFBTTtBQUFBLFFBQzVCLFdBQVcsS0FBSyxNQUFNLEtBQUssSUFBSSxZQUFZLElBQUk7QUFBQSxRQUMvQyxPQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxLQUFLLFFBQVEsUUFBUSxFQUFFLENBQUM7QUFBQSxRQUNyRCxRQUFRO0FBQUEsVUFDTixHQUFHLEtBQUssTUFBTSxLQUFLLFFBQVEsS0FBSyxDQUFDO0FBQUEsVUFDakMsR0FBRyxLQUFLLE1BQU0sS0FBSyxRQUFRLEtBQUssQ0FBQztBQUFBLFVBQ2pDLFNBQVMsS0FBSyxrQkFBa0I7QUFBQSxRQUNsQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxrQkFBd0I7QUFDOUIsVUFBSSxPQUFPLE1BQU07QUFDZixlQUFPLEtBQUssUUFBUSxLQUFLLFlBQVk7QUFBQSxNQUN2QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUU5eENPLE1BQU0sYUFBTixNQUFpQjtBQUFBLElBQ2Q7QUFBQSxJQUVBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUVBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFFQTtBQUFBLElBQ0E7QUFBQSxJQUVBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFFQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFFQSxhQUE0QjtBQUFBLElBQzVCLGFBQTRCO0FBQUEsSUFDNUIsY0FBYztBQUFBLElBQ2QsZ0JBQStCO0FBQUEsSUFFdkMsWUFBWSxJQUFrQjtBQUM1QixXQUFLLEtBQUs7QUFFVixXQUFLLGVBQWUsS0FBSyxHQUFHLGVBQWU7QUFDM0MsV0FBSyxXQUFXLEtBQUssR0FBRyxXQUFXO0FBQ25DLFdBQUssZUFBZSxLQUFLLEdBQUcsZUFBZTtBQUUzQyxXQUFLLFNBQVMsS0FBSyxHQUFHLFNBQVM7QUFDL0IsV0FBSyxZQUFZLEtBQUssR0FBRyxZQUFZO0FBQ3JDLFdBQUssWUFBWSxLQUFLLEdBQUcsWUFBWTtBQUNyQyxXQUFLLGNBQWMsS0FBSyxHQUFHLGNBQWM7QUFDekMsV0FBSyxXQUFXLEtBQUssR0FBRyxXQUFXO0FBQ25DLFdBQUssV0FBVyxLQUFLLEdBQUcsV0FBVztBQUNuQyxXQUFLLFlBQVksS0FBSyxHQUFHLFlBQVk7QUFDckMsV0FBSyxjQUFjLEtBQUssR0FBRyxjQUFjO0FBQ3pDLFdBQUssV0FBVyxLQUFLLEdBQUcsV0FBVztBQUNuQyxXQUFLLFdBQVcsS0FBSyxHQUFHLFdBQVc7QUFDbkMsV0FBSyxZQUFZLEtBQUssR0FBRyxZQUFZO0FBQ3JDLFdBQUssV0FBVyxLQUFLLEdBQUcsV0FBVztBQUNuQyxXQUFLLFVBQVUsS0FBSyxHQUFHLFVBQVU7QUFFakMsV0FBSyxjQUFjLEtBQUssR0FBRyxjQUFjO0FBQ3pDLFdBQUssaUJBQWlCLEtBQUssR0FBRyxpQkFBaUI7QUFFL0MsV0FBSyxjQUFjLEtBQUssR0FBRyxjQUFjO0FBQ3pDLFdBQUssZ0JBQWdCLEtBQUssR0FBRyxnQkFBZ0I7QUFDN0MsV0FBSyxhQUFhLEtBQUssR0FBRyxhQUFhO0FBQ3ZDLFdBQUssZ0JBQWdCLEtBQUssR0FBRyxnQkFBZ0I7QUFDN0MsV0FBSyxlQUFlLEtBQUssR0FBRyxlQUFlO0FBQzNDLFdBQUssYUFBYSxLQUFLLEdBQUcsYUFBYTtBQUN2QyxXQUFLLGFBQWEsS0FBSyxHQUFHLGNBQWM7QUFFeEMsV0FBSyxhQUFhLEtBQUssR0FBRyxhQUFhO0FBQ3ZDLFdBQUssWUFBWSxLQUFLLEdBQUcsWUFBWTtBQUNyQyxXQUFLLFdBQVcsS0FBSyxHQUFHLFdBQVc7QUFDbkMsV0FBSyxhQUFhLEtBQUssR0FBRyxhQUFhO0FBQ3ZDLFdBQUssV0FBVyxLQUFLLEdBQUcsV0FBVztBQUNuQyxXQUFLLGFBQWEsS0FBSyxHQUFHLGFBQWE7QUFFdkMsV0FBSyxpQkFBaUI7QUFDdEIsV0FBSyxXQUFXO0FBQUEsSUFDbEI7QUFBQSxJQUVRLEdBQUcsSUFBeUI7QUFDbEMsWUFBTSxPQUFPLFNBQVMsZUFBZSxFQUFFO0FBQ3ZDLFVBQUksQ0FBQyxLQUFNLE9BQU0sSUFBSSxNQUFNLHdCQUF3QixFQUFFLEVBQUU7QUFDdkQsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixZQUFNLFdBQVcsT0FBTyxhQUFhLG1CQUFtQixHQUFHO0FBQzNELFVBQUksVUFBVTtBQUNaLGFBQUssYUFBYSxZQUNoQjtBQUFBLE1BQ0o7QUFBQSxJQUNGO0FBQUEsSUFFUSxhQUFtQjtBQUN6QixXQUFLLFNBQVMsaUJBQWlCLFNBQVMsTUFBTTtBQUM1QyxZQUFJLEtBQUssU0FBUyxTQUFVO0FBQzVCLGFBQUssR0FBRyxRQUFRO0FBQUEsTUFDbEIsQ0FBQztBQUVELFdBQUssV0FBVyxpQkFBaUIsU0FBUyxNQUFNO0FBQzlDLGFBQUssR0FBRyxVQUFVO0FBQUEsTUFDcEIsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGNBQU0sUUFBUSxLQUFLLEdBQUcsYUFBYTtBQUNuQyxhQUFLLFFBQVEsY0FBYyxRQUFRLFNBQVM7QUFBQSxNQUM5QyxDQUFDO0FBRUQsV0FBSyxlQUFlLGlCQUFpQixTQUFTLE1BQU07QUFDbEQsYUFBSyxHQUFHLGdCQUFnQjtBQUFBLE1BQzFCLENBQUM7QUFFRCxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5QyxZQUFJLEtBQUssWUFBYTtBQUN0QixhQUFLLFVBQVU7QUFDZixhQUFLLEdBQUcsYUFBYTtBQUFBLE1BQ3ZCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxTQUFTLE9BQXNCO0FBQ3BDLFdBQUssU0FBUyxXQUFXLENBQUM7QUFDMUIsV0FBSyxTQUFTLGNBQWMsUUFBUSxpQkFBaUI7QUFBQSxJQUN2RDtBQUFBLElBRU8sY0FBYyxPQUFzQjtBQUN6QyxXQUFLLFFBQVEsY0FBYyxRQUFRLFNBQVM7QUFBQSxJQUM5QztBQUFBLElBRU8sWUFBWSxNQUEwQjtBQUMzQyxVQUFJLEtBQUssV0FBVyxTQUFTO0FBQzNCLGFBQUssYUFBYSxVQUFVLE9BQU8sUUFBUTtBQUMzQyxhQUFLLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbEMsYUFBSyxVQUFVLFVBQVUsSUFBSSxRQUFRO0FBQ3JDLGFBQUssV0FBVyxVQUFVLElBQUksUUFBUTtBQUN0QyxhQUFLLFVBQVU7QUFDZjtBQUFBLE1BQ0Y7QUFFQSxXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFFeEMsVUFBSSxLQUFLLFdBQVcsWUFBWTtBQUM5QixhQUFLLE9BQU8sVUFBVSxPQUFPLFFBQVE7QUFDckMsYUFBSyxVQUFVLFVBQVUsSUFBSSxRQUFRO0FBQ3JDLGFBQUssVUFBVTtBQUNmLGFBQUssY0FBYyxJQUFJO0FBQ3ZCO0FBQUEsTUFDRjtBQUdBLFdBQUssV0FBVyxVQUFVLElBQUksUUFBUTtBQUN0QyxXQUFLLE9BQU8sVUFBVSxPQUFPLFFBQVE7QUFDckMsV0FBSyxVQUFVLFVBQVUsT0FBTyxRQUFRO0FBRXhDLFdBQUssU0FBUyxLQUFLLFdBQVcsS0FBSyxXQUFXLEtBQUssUUFBUSxNQUFNO0FBQ2pFLFdBQUssU0FBUyxLQUFLLGFBQWEsS0FBSyxhQUFhLEtBQUssUUFBUSxRQUFRO0FBQ3ZFLFdBQUssU0FBUyxLQUFLLFVBQVUsS0FBSyxVQUFVLEtBQUssUUFBUSxLQUFLO0FBQzlELFdBQUssU0FBUyxLQUFLLFVBQVUsS0FBSyxVQUFVLEtBQUssUUFBUSxLQUFLO0FBRTlELFdBQUssVUFBVSxjQUFjLFlBQVksS0FBSyxnQkFBZ0IsTUFBTSxLQUFLLGFBQWE7QUFDdEYsV0FBSyxTQUFTLGNBQWMsVUFBVSxLQUFLLEtBQUs7QUFBQSxJQUNsRDtBQUFBLElBRVEsU0FBUyxLQUFrQixPQUFvQixPQUFxQjtBQUMxRSxZQUFNLE1BQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLEtBQUssQ0FBQyxDQUFDO0FBQ3hELFVBQUksTUFBTSxRQUFRLEdBQUcsR0FBRztBQUN4QixZQUFNLGNBQWMsR0FBRyxHQUFHO0FBQzFCLFVBQUksT0FBTyxJQUFJO0FBQ2IsWUFBSSxVQUFVLElBQUksYUFBYTtBQUFBLE1BQ2pDLE9BQU87QUFDTCxZQUFJLFVBQVUsT0FBTyxhQUFhO0FBQUEsTUFDcEM7QUFBQSxJQUNGO0FBQUEsSUFFTyxrQkFBa0IsTUFBMkI7QUFDbEQsVUFBSSxDQUFDLE1BQU07QUFDVCxhQUFLLGVBQWUsVUFBVSxJQUFJLFFBQVE7QUFBQSxNQUM1QyxPQUFPO0FBQ0wsYUFBSyxlQUFlLGNBQWM7QUFDbEMsYUFBSyxlQUFlLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDL0M7QUFBQSxJQUNGO0FBQUEsSUFFTyxVQUFVLFNBQWlCLFVBQVUsT0FBTyxhQUFhLE1BQVk7QUFDMUUsV0FBSyxZQUFZLGNBQWM7QUFDL0IsV0FBSyxZQUFZLFVBQVUsT0FBTyxTQUFTLE9BQU87QUFDbEQsV0FBSyxZQUFZLFVBQVUsSUFBSSxTQUFTO0FBQ3hDLFVBQUksS0FBSyxlQUFlLEtBQU0sUUFBTyxhQUFhLEtBQUssVUFBVTtBQUNqRSxXQUFLLGFBQWEsT0FBTyxXQUFXLE1BQU07QUFDeEMsYUFBSyxZQUFZLFVBQVUsT0FBTyxTQUFTO0FBQzNDLGFBQUssYUFBYTtBQUFBLE1BQ3BCLEdBQUcsVUFBVTtBQUFBLElBQ2Y7QUFBQSxJQUVPLGNBQWMsTUFBd0I7QUFDM0MsV0FBSyxnQkFBZ0IsS0FBSztBQUMxQixXQUFLLGNBQWM7QUFDbkIsV0FBSyxXQUFXLFVBQVUsT0FBTyxRQUFRLFdBQVc7QUFDcEQsV0FBSyxhQUFhLFlBQVk7QUFFOUIsVUFBSSxLQUFLLFNBQVMsUUFBUTtBQUN4QixjQUFNLElBQUksS0FBSztBQUNmLGFBQUssY0FBYyxjQUFjO0FBQ2pDLGFBQUssV0FBVyxjQUFjLEVBQUU7QUFDaEMsYUFBSyxjQUFjLFlBQVk7QUFBQSxrRkFDNkMsRUFBRSxRQUFRO0FBQUEsOEZBQ0UsRUFBRSxVQUFVO0FBQUEsOEZBQ1osRUFBRSxTQUFTO0FBQUE7QUFFbkcsYUFBSyxnQkFBZ0Isa0JBQWtCLFdBQVcsV0FBVztBQUM3RCxhQUFLLGdCQUFnQixtQkFBbUIsV0FBVyxTQUFTO0FBQUEsTUFDOUQsV0FBVyxLQUFLLFNBQVMsWUFBWTtBQUNuQyxjQUFNLElBQUksS0FBSztBQUNmLGFBQUssY0FBYyxjQUFjO0FBQ2pDLGFBQUssV0FBVyxjQUFjLEVBQUU7QUFDaEMsYUFBSyxjQUFjLFlBQVk7QUFBQSx3RkFDbUQsRUFBRSxPQUFPO0FBQUEsMEZBQ1AsRUFBRSxTQUFTO0FBQUE7QUFFL0YsYUFBSyxnQkFBZ0IsdUJBQXVCLGFBQWEsV0FBVztBQUNwRSxhQUFLLGdCQUFnQixrQkFBa0IsVUFBVSxXQUFXO0FBQUEsTUFDOUQsT0FBTztBQUNMLGNBQU0sSUFBSSxLQUFLO0FBQ2YsYUFBSyxjQUFjLGNBQWM7QUFDakMsYUFBSyxXQUFXLGNBQWMsRUFBRTtBQUNoQyxhQUFLLGNBQWMsWUFBWTtBQUFBLDBGQUNxRCxFQUFFLFFBQVE7QUFBQTtBQUFBO0FBRzlGLGFBQUssZ0JBQWdCLGNBQWMsY0FBYyxVQUFVO0FBQzNELGFBQUssZ0JBQWdCLGNBQWMsY0FBYyxXQUFXO0FBQzVELGFBQUssZ0JBQWdCLFVBQVUsVUFBVSxTQUFTO0FBQUEsTUFDcEQ7QUFFQSxXQUFLLFlBQVksVUFBVSxPQUFPLFFBQVE7QUFBQSxJQUM1QztBQUFBLElBRVEsZ0JBQWdCLE9BQWUsT0FBZSxLQUFtQjtBQUN2RSxZQUFNLE1BQU0sU0FBUyxjQUFjLFFBQVE7QUFDM0MsVUFBSSxPQUFPO0FBQ1gsVUFBSSxZQUFZLGFBQWEsR0FBRztBQUNoQyxVQUFJLGNBQWM7QUFDbEIsVUFBSSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xDLFlBQUksS0FBSyxlQUFlLENBQUMsS0FBSyxjQUFlO0FBQzdDLGFBQUssY0FBYztBQUNuQixhQUFLLEdBQUcsY0FBYyxLQUFLLGVBQWUsS0FBSztBQUFBLE1BQ2pELENBQUM7QUFDRCxXQUFLLGFBQWEsWUFBWSxHQUFHO0FBQUEsSUFDbkM7QUFBQSxJQUVPLGtCQUFrQixXQUFtQixPQUFnQixRQUEwQjtBQUNwRixXQUFLLFdBQVcsY0FBYztBQUM5QixXQUFLLFdBQVcsVUFBVSxPQUFPLGFBQWEsS0FBSztBQUNuRCxXQUFLLFdBQVcsVUFBVSxJQUFJLE1BQU07QUFFcEMsVUFBSSxLQUFLLGVBQWUsS0FBTSxRQUFPLGFBQWEsS0FBSyxVQUFVO0FBQ2pFLFdBQUssYUFBYSxPQUFPLFdBQVcsTUFBTTtBQUN4QyxhQUFLLFVBQVU7QUFDZixhQUFLLGFBQWE7QUFDbEIsZUFBTztBQUFBLE1BQ1QsR0FBRyxHQUFHO0FBQUEsSUFDUjtBQUFBLElBRU8sWUFBa0I7QUFDdkIsV0FBSyxZQUFZLFVBQVUsSUFBSSxRQUFRO0FBQ3ZDLFdBQUssV0FBVyxVQUFVLE9BQU8sUUFBUSxXQUFXO0FBQ3BELFdBQUssY0FBYztBQUNuQixXQUFLLGdCQUFnQjtBQUFBLElBQ3ZCO0FBQUEsSUFFTyxjQUF1QjtBQUM1QixhQUFPLENBQUMsS0FBSyxZQUFZLFVBQVUsU0FBUyxRQUFRO0FBQUEsSUFDdEQ7QUFBQSxJQUVRLGNBQWMsTUFBMEI7QUFDOUMsVUFBSSxLQUFLLFNBQVM7QUFDaEIsYUFBSyxVQUFVLGNBQWM7QUFDN0IsYUFBSyxTQUFTLGNBQWM7QUFDNUIsYUFBSyxXQUFXLGNBQ2Q7QUFBQSxNQUNKLE9BQU87QUFDTCxhQUFLLFVBQVUsY0FBYztBQUM3QixhQUFLLFNBQVMsY0FBYztBQUM1QixhQUFLLFdBQVcsY0FBYyxLQUFLLGFBQWE7QUFBQSxNQUNsRDtBQUVBLFdBQUssU0FBUyxZQUFZO0FBQUEsNENBQ2MsS0FBSyxLQUFLO0FBQUEsZ0RBQ04sS0FBSyxnQkFBZ0IsTUFBTSxLQUFLLGFBQWE7QUFBQSw4Q0FDL0MsS0FBSyxNQUFNLEtBQUssUUFBUSxNQUFNLENBQUM7QUFBQSxxREFDeEIsS0FBSyxNQUFNLEtBQUssUUFBUSxRQUFRLENBQUM7QUFBQSw2Q0FDekMsS0FBSyxNQUFNLEtBQUssUUFBUSxLQUFLLENBQUM7QUFBQSx5Q0FDbEMsS0FBSyxnQkFBZ0IsWUFBWSxLQUFLLFFBQVE7QUFBQTtBQUduRixXQUFLLFdBQVcsVUFBVSxPQUFPLFFBQVE7QUFBQSxJQUMzQztBQUFBLEVBQ0Y7OztBUHJUQSxXQUFTLCtCQUErQixNQUF5QjtBQUMvRCxVQUFNLFFBQVMsS0FBSyxVQUFrQjtBQUN0QyxVQUFNLFlBQVksT0FBTyxVQUFVLHFCQUFxQjtBQUN4RCxVQUFNLFdBQVcsT0FBTyxVQUFVLG9CQUFvQjtBQUN0RCxRQUFJLENBQUMsYUFBYSxDQUFDLFlBQVksU0FBUyxpQkFBa0I7QUFDMUQsYUFBUyxtQkFBbUI7QUFDNUIsVUFBTSxVQUFVLFNBQVM7QUFDekIsYUFBUyxNQUFNLFNBQXFCLEtBQVUsSUFBUyxJQUFTO0FBQzlELGNBQVEsS0FBSyxNQUFNLEtBQUssSUFBSSxFQUFFO0FBQzlCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxRQUFRLEdBQUcsUUFBUTtBQUN6QixZQUFNLFdBQ0osQ0FBQyxHQUFHLGFBQ0osT0FBTyxVQUFVLGVBQUFDLFFBQU8sU0FBUyxTQUFTLFVBQzFDLE9BQU8sVUFBVSxlQUFBQSxRQUFPLFNBQVMsU0FBUyxVQUMxQyxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU87QUFDWCxnQkFBVSxlQUFlLFlBQVksQ0FBQztBQUN0QyxVQUFJLFVBQVU7QUFDWixjQUFNLElBQUksS0FBSyxTQUFTO0FBQ3hCLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQ2QsVUFBRSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7QUFDZCxVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUNkLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQUEsTUFDaEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLGlCQUFlLE9BQXNCO0FBQ25DLFFBQUksU0FBUyxPQUFPLE9BQU87QUFDekIsWUFBTSxTQUFTLE1BQU07QUFBQSxJQUN2QjtBQUVBLFVBQU0sUUFBUSxJQUFJLFVBQVU7QUFDNUIsUUFBSSxhQUFpQztBQUVyQyxVQUFNLGlCQUFpQixNQUF3QjtBQUM3QyxZQUFNLElBQUksWUFBWSxTQUFTLElBQUksYUFBYTtBQUNoRCxhQUFPLEtBQUs7QUFBQSxJQUNkO0FBRUEsVUFBTSxNQUFNLElBQUksV0FBVztBQUFBLE1BQ3pCLFNBQVMsTUFBTSxlQUFlLEdBQUcsVUFBVTtBQUFBLE1BQzNDLFdBQVcsTUFBTSxlQUFlLEdBQUcsV0FBVztBQUFBLE1BQzlDLGNBQWMsTUFBTSxNQUFNLFdBQVc7QUFBQSxNQUNyQyxpQkFBaUIsTUFBTSxlQUFlLEdBQUcsZ0JBQWdCO0FBQUEsTUFDekQsZUFBZSxDQUFDLEtBQUssV0FBVyxlQUFlLEdBQUcsa0JBQWtCLEtBQUssTUFBTTtBQUFBLE1BQy9FLGNBQWMsTUFBTSxlQUFlLEdBQUcsa0JBQWtCO0FBQUEsSUFDMUQsQ0FBQztBQUVELFVBQU0sU0FBdUM7QUFBQSxNQUMzQyxNQUFNLGVBQUFBLFFBQU87QUFBQSxNQUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsU0FBUztBQUFBLFFBQ1AsU0FBUztBQUFBLFFBQ1QsUUFBUTtBQUFBLFVBQ04sU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxVQUN0QixPQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNULFVBQVUsQ0FBQyxTQUFzQjtBQUMvQix5Q0FBK0IsSUFBSTtBQUNuQyxnQkFBTSxTQUFTLEtBQUs7QUFDcEIsa0JBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDbEQsY0FBRSxlQUFlO0FBQUEsVUFDbkIsQ0FBQztBQUFBLFFBQ0g7QUFBQSxNQUNGO0FBQUEsTUFDQSxPQUFPLENBQUMsV0FBVyxTQUFTO0FBQUEsSUFDOUI7QUFFQSxpQkFBYSxJQUFJLGVBQUFBLFFBQU8sS0FBSyxNQUFNO0FBQ25DLGVBQVcsU0FBUyxJQUFJLFNBQVMsS0FBSztBQUN0QyxlQUFXLFNBQVMsSUFBSSxPQUFPLEdBQUc7QUFBQSxFQUNwQztBQUVBLE9BQUs7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
