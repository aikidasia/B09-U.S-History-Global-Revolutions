(() => {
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
    bgm: "assets/audio/bgm_chamber.mp3",
    gavel: "assets/audio/sfx_gavel.wav",
    click: "assets/audio/sfx_click.wav",
    paper: "assets/audio/sfx_paper.wav",
    tension: "assets/audio/sfx_tension.wav",
    crack: "assets/audio/sfx_crack.wav",
    tally: "assets/audio/sfx_tally.wav"
  };
  var GameAudio = class {
    mgr;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.24,
        sfxVolume: 0.55,
        muteStorageKey: "compromise_line_muted",
        defaultSfxMinGapMs: 40
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.loadingPromise) {
        this.loadingPromise = this.mgr.load(TRACKS).then(() => {
          this.loaded = true;
          if (!this.bgmStarted && !this.mgr.isMuted()) {
            this.bgmStarted = true;
            this.mgr.playBgm("bgm", { loop: true, volume: 0.24, fadeMs: 900 });
          }
        }).catch(() => {
        });
      } else if (this.loaded && !this.bgmStarted && !this.mgr.isMuted()) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.24, fadeMs: 600 });
      }
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    toggleMute() {
      this.mgr.unlock();
      const muted = this.mgr.toggleMute();
      if (!muted && this.loaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.24, fadeMs: 500 });
      }
      return muted;
    }
    playClick() {
      if (!this.loaded) return;
      this.mgr.playSfx("click", { volume: 0.45, jitter: 0.05 });
    }
    playGavel() {
      if (!this.loaded) return;
      this.mgr.playSfx("gavel", { volume: 0.65 });
    }
    playPaper() {
      if (!this.loaded) return;
      this.mgr.playSfx("paper", { volume: 0.5 });
    }
    playTension() {
      if (!this.loaded) return;
      this.mgr.playSfx("tension", { volume: 0.42 });
    }
    playCrack() {
      if (!this.loaded) return;
      this.mgr.playSfx("crack", { volume: 0.55 });
    }
    playTally() {
      if (!this.loaded) return;
      this.mgr.playSfx("tally", { volume: 0.35, jitter: 0.08 });
    }
  };
  var gameAudio = new GameAudio();

  // src/data/crises.ts
  var INITIAL_STATE = {
    freeSeats: 22,
    // 11 Free States (1819)
    slaveSeats: 22,
    // 11 Slave States (1819)
    tension: 22,
    partyUnity: 88,
    partyLabel: "Era of Good Feelings"
  };
  var CRISIS_TURNS = [
    {
      id: "missouri_1820",
      year: 1820,
      title: "The Missouri Compromise",
      subtitle: "Senate Deadlock at 11 Free vs. 11 Slave States",
      entryFreeSeats: 22,
      entrySlaveSeats: 22,
      focusRegions: ["missouri", "maine", "nebraska", "kansas"],
      dilemma: "Missouri petitions for statehood as a slave state, threatening to break the 22\u201322 Senate equilibrium. Meanwhile, Maine seeks separation from Massachusetts as a free state.",
      blocs: [
        { bloc: "North", color: "free", stance: "Opposes extending slavery west of the Mississippi" },
        { bloc: "South", color: "slave", stance: "Demands equal Senate power & no statehood limits" }
      ],
      options: [
        {
          id: "mo_compromise",
          label: "Pass the Missouri Compromise",
          isHistorical: true,
          summary: "Admit Missouri (slave) & Maine (free); ban slavery north of 36\xB030' N in Louisiana Territory.",
          tag: "Historical \xB7 Balance 24\u201324",
          freeSeats: 24,
          slaveSeats: 24,
          tensionDelta: 6,
          unityDelta: -5,
          lineStatus: "active",
          partyLabel: "National Parties Intact",
          regionUpdates: {
            missouri: "slave",
            maine: "free",
            nebraska: "free",
            kansas: "free",
            minnesota_iowa: "free",
            indian_terr: "slave"
          },
          vote: { yeaNorth: 14, nayNorth: 8, yeaSouth: 18, naySouth: 4, passed: true },
          outcomeText: "Senate parity holds at 24\u201324. A crisp geographic boundary at 36\xB030' N defuses the crisis for three decades\u2014though it draws a permanent sectional line across the map.",
          historicalNote: `In 1820, Congress paired Missouri and Maine and drew the 36\xB030' line. Thomas Jefferson warned the geographic line was a "fire bell in the night."`
        },
        {
          id: "mo_tallmadge",
          label: "Enforce Tallmadge Amendment",
          isHistorical: false,
          summary: "Require gradual emancipation in Missouri before admission; admit Maine as a free state.",
          tag: "Counterfactual \xB7 Free +4",
          freeSeats: 26,
          slaveSeats: 22,
          tensionDelta: 24,
          unityDelta: -18,
          lineStatus: "none",
          partyLabel: "Sectional Walkout Threat",
          regionUpdates: {
            missouri: "free",
            maine: "free",
            nebraska: "free",
            kansas: "free",
            minnesota_iowa: "free"
          },
          vote: { yeaNorth: 20, nayNorth: 2, yeaSouth: 0, naySouth: 22, passed: false },
          outcomeText: "Northern lawmakers cheer the antislavery victory, but Southern senators stall legislation and threaten disunion over losing Senate parity.",
          historicalNote: "Historically, the Tallmadge Amendment passed the Northern-dominated House in 1819 but was blocked in the balanced Senate, forcing the 1820 compromise."
        },
        {
          id: "mo_unrestricted",
          label: "Admit Missouri Without Restriction",
          isHistorical: false,
          summary: "Admit Missouri as a slave state with no 36\xB030' boundary; defer Maine's petition.",
          tag: "Counterfactual \xB7 Slave +2",
          freeSeats: 22,
          slaveSeats: 24,
          tensionDelta: 20,
          unityDelta: -14,
          lineStatus: "none",
          partyLabel: "Northern Backlash",
          regionUpdates: {
            missouri: "slave",
            maine: "unorganized",
            indian_terr: "slave"
          },
          vote: { yeaNorth: 3, nayNorth: 19, yeaSouth: 22, naySouth: 0, passed: true },
          outcomeText: "Slave states gain a 24\u201322 Senate edge with no limit on western expansion, triggering fierce Northern protests and early antislavery organizing.",
          historicalNote: "Historically, Northern resistance made unrestricted admission impossible without pairing Maine and establishing the 36\xB030' ban."
        }
      ]
    },
    {
      id: "compromise_1850",
      year: 1850,
      title: "The Compromise of 1850",
      subtitle: "Mexican Cession & California Gold Rush",
      eraBridge: "1836\u20131848: Paired admissions (AR/MI, FL/IA, TX/WI) kept the Senate tied at 30\u201330.",
      entryFreeSeats: 30,
      entrySlaveSeats: 30,
      entryRegionUpdates: {
        texas: "slave",
        california: "unorganized",
        utah: "unorganized",
        new_mexico: "unorganized",
        oregon: "free",
        minnesota_iowa: "free",
        indian_terr: "slave"
      },
      focusRegions: ["california", "utah", "new_mexico", "texas"],
      dilemma: "After the Mexican-American War, Gold Rush California applies as a free state\u2014breaking the 30\u201330 Senate tie\u2014while Utah and New Mexico await territorial organization.",
      blocs: [
        { bloc: "North", color: "free", stance: "Admit California free; ban slavery in Mexican Cession" },
        { bloc: "South", color: "slave", stance: "Fears permanent Senate minority; demands Fugitive Slave law" }
      ],
      options: [
        {
          id: "comp_1850_hist",
          label: "Pass the Compromise of 1850",
          isHistorical: true,
          summary: "California enters free; Utah & New Mexico use Popular Sovereignty; enact strict Fugitive Slave Act.",
          tag: "Historical \xB7 Free 32\u201330",
          freeSeats: 32,
          slaveSeats: 30,
          tensionDelta: 16,
          unityDelta: -16,
          lineStatus: "active",
          partyLabel: "Whig Party Straining",
          regionUpdates: {
            california: "free",
            utah: "popular",
            new_mexico: "popular"
          },
          vote: { yeaNorth: 19, nayNorth: 11, yeaSouth: 17, naySouth: 13, passed: true },
          outcomeText: "Free states permanently take the Senate lead (32\u201330). Popular Sovereignty replaces geographic lines in the Southwest, while the Fugitive Slave Act outrages the North.",
          historicalNote: "Passed as five separate bills in 1850, the compromise delayed secession by a decade\u2014but the Fugitive Slave Act deepened Northern hostility and began cracking the Whig Party."
        },
        {
          id: "comp_1850_extend",
          label: "Extend 36\xB030' to the Pacific",
          isHistorical: false,
          summary: "Divide California at 36\xB030' into Free North & Slave South; keep geographic line intact.",
          tag: "Counterfactual \xB7 Balance 32\u201332",
          freeSeats: 32,
          slaveSeats: 32,
          tensionDelta: 10,
          unityDelta: -8,
          lineStatus: "extended",
          partyLabel: "Fragile Geographic Truce",
          regionUpdates: {
            california: "popular",
            utah: "free",
            new_mexico: "slave"
          },
          vote: { yeaNorth: 11, nayNorth: 19, yeaSouth: 24, naySouth: 6, passed: true },
          outcomeText: "Extending 36\xB030' briefly preserves Senate equilibrium, but Californians fiercely reject splitting their state and Northern voters protest expanding slavery to the Pacific.",
          historicalNote: "Southern leaders proposed extending 36\xB030' to the coast in 1850, but California's own antislavery constitution and Northern votes defeated the plan."
        },
        {
          id: "comp_1850_wilmot",
          label: "Adopt the Wilmot Proviso",
          isHistorical: false,
          summary: "Ban slavery across California, Utah, and New Mexico with no new Fugitive Slave law.",
          tag: "Counterfactual \xB7 Free 32\u201330",
          freeSeats: 32,
          slaveSeats: 30,
          tensionDelta: 30,
          unityDelta: -26,
          lineStatus: "active",
          partyLabel: "Secession Conventions Called",
          regionUpdates: {
            california: "free",
            utah: "free",
            new_mexico: "free"
          },
          vote: { yeaNorth: 28, nayNorth: 2, yeaSouth: 0, naySouth: 30, passed: false },
          outcomeText: "Every Southern senator unites against the Proviso; fire-eaters in South Carolina and Mississippi call emergency conventions threatening immediate secession.",
          historicalNote: "Historically, the Wilmot Proviso repeatedly passed the House but failed in the Senate\u2014proving how vital Senate balance was to the South."
        }
      ]
    },
    {
      id: "kansas_nebraska_1854",
      year: 1854,
      title: "The Kansas-Nebraska Act",
      subtitle: "Repealing the 36\xB030' Compromise Line",
      entryFreeSeats: 32,
      entrySlaveSeats: 30,
      focusRegions: ["kansas", "nebraska"],
      dilemma: "To organize the Great Plains for a transcontinental railroad, Southern senators demand repealing the 1820 Missouri Compromise ban north of 36\xB030'.",
      blocs: [
        { bloc: "North", color: "free", stance: "Views 36\xB030' as a sacred pledge; furious at repeal" },
        { bloc: "South", color: "slave", stance: "Wants territories north of 36\xB030' open to settlers" }
      ],
      options: [
        {
          id: "kn_repeal",
          label: "Repeal 36\xB030' (Popular Sovereignty)",
          isHistorical: true,
          summary: "Open Kansas & Nebraska to settler votes, nullifying the 1820 line.",
          tag: "Historical \xB7 Bleeding Kansas",
          freeSeats: 32,
          slaveSeats: 30,
          tensionDelta: 24,
          unityDelta: -28,
          lineStatus: "repealed",
          partyLabel: "Whigs Collapse \xB7 GOP Born",
          regionUpdates: {
            kansas: "popular",
            nebraska: "popular"
          },
          bleedingKansas: true,
          vote: { yeaNorth: 14, nayNorth: 18, yeaSouth: 23, naySouth: 7, passed: true },
          outcomeText: `The 36\xB030' line shatters. Pro-slavery and antislavery militias pour into Kansas ("Bleeding Kansas"). The Whig Party collapses, and the new Republican Party rises in the North.`,
          historicalNote: "Passed in 1854 under Stephen Douglas, the Kansas-Nebraska Act destroyed the two-party national system and triggered armed conflict in Bleeding Kansas."
        },
        {
          id: "kn_uphold",
          label: "Uphold the 36\xB030' Line",
          isHistorical: false,
          summary: "Organize Kansas & Nebraska as free territories honoring the 1820 Missouri Compromise.",
          tag: "Counterfactual \xB7 Line Intact",
          freeSeats: 32,
          slaveSeats: 30,
          tensionDelta: 12,
          unityDelta: -12,
          lineStatus: "active",
          partyLabel: "Senate Railroad Deadlock",
          regionUpdates: {
            kansas: "free",
            nebraska: "free"
          },
          bleedingKansas: false,
          vote: { yeaNorth: 26, nayNorth: 6, yeaSouth: 2, naySouth: 28, passed: false },
          outcomeText: "Honoring 36\xB030' avoids armed violence in Kansas for now, but Southern senators block the northern railroad bill and warn they will never ratify new free territories.",
          historicalNote: "Historically, Southern senators refused to vote for organizing Nebraska unless the 36\xB030' restriction was explicitly repealed."
        },
        {
          id: "kn_split",
          label: "Split Proposal (Nebraska Free, Kansas Vote)",
          isHistorical: false,
          summary: "Keep 36\xB030' in Nebraska, but hold a federally supervised referendum in Kansas.",
          tag: "Counterfactual \xB7 Contested KS",
          freeSeats: 32,
          slaveSeats: 30,
          tensionDelta: 18,
          unityDelta: -18,
          lineStatus: "repealed",
          partyLabel: "Regional Blocs Hardening",
          regionUpdates: {
            kansas: "popular",
            nebraska: "free"
          },
          bleedingKansas: true,
          vote: { yeaNorth: 16, nayNorth: 16, yeaSouth: 18, naySouth: 12, passed: true },
          outcomeText: "Border ruffians and Free-Soilers still flood Kansas ahead of the vote, turning the territory into a battleground while eroding trust in federal compromises.",
          historicalNote: "In reality, lawmakers already expected Nebraska to be free and Kansas to be the flashpoint\u2014which is why violence concentrated in Kansas."
        }
      ]
    },
    {
      id: "dred_scott_1857",
      year: 1857,
      title: "The Dred Scott Ruling",
      subtitle: "Supreme Court Strikes Down Territorial Bans",
      eraBridge: "1858\u20131859: Minnesota & Oregon move toward free statehood, widening the Senate gap to 36\u201330.",
      entryFreeSeats: 36,
      entrySlaveSeats: 30,
      entryRegionUpdates: {
        minnesota_iowa: "free",
        oregon: "free"
      },
      focusRegions: ["kansas", "nebraska", "utah", "new_mexico", "missouri"],
      dilemma: "In Dred Scott v. Sandford, the Supreme Court rules that Congress has no constitutional power to ban slavery in any federal territory\u2014invalidating 36\xB030' everywhere.",
      blocs: [
        { bloc: "Republicans", color: "free", stance: "Condemn ruling as a conspiracy to nationalize slavery" },
        { bloc: "S. Democrats", color: "slave", stance: "Demand federal slave code protecting slavery in all territories" },
        { bloc: "N. Democrats", color: "contested", stance: "Caught between Supreme Court & Popular Sovereignty" }
      ],
      options: [
        {
          id: "ds_enforce",
          label: "Enforce Dred Scott & Back Lecompton",
          isHistorical: true,
          summary: "Open every federal territory to slavery and push pro-slavery Kansas admission.",
          tag: "Historical \xB7 Democrats Split",
          freeSeats: 36,
          slaveSeats: 30,
          tensionDelta: 22,
          unityDelta: -24,
          lineStatus: "struck_down",
          partyLabel: "Democratic Party Splitting",
          regionUpdates: {
            kansas: "popular",
            nebraska: "popular",
            utah: "popular",
            new_mexico: "popular"
          },
          bleedingKansas: true,
          dredScottRipple: true,
          vote: { yeaNorth: 6, nayNorth: 30, yeaSouth: 27, naySouth: 3, passed: true },
          outcomeText: "With congressional bans declared unconstitutional, even Popular Sovereignty is undermined. Northern Democrats revolt against the pro-slavery Lecompton Constitution, shattering the last national party.",
          historicalNote: "Chief Justice Taney's 1857 ruling declared the Missouri Compromise unconstitutional and convinced millions of Northerners that slavery could not be contained by compromise."
        },
        {
          id: "ds_freeport",
          label: "Back the Freeport Doctrine",
          isHistorical: false,
          summary: "Accept Dred Scott in principle, but let territorial legislatures withhold local enforcement.",
          tag: "Counterfactual \xB7 Deep South Revolt",
          freeSeats: 36,
          slaveSeats: 30,
          tensionDelta: 16,
          unityDelta: -20,
          lineStatus: "struck_down",
          partyLabel: "North\u2013South Democrat Rift",
          regionUpdates: {
            kansas: "popular",
            nebraska: "free",
            utah: "popular",
            new_mexico: "popular"
          },
          dredScottRipple: true,
          vote: { yeaNorth: 15, nayNorth: 21, yeaSouth: 5, naySouth: 25, passed: false },
          outcomeText: "Southern Democrats view local non-enforcement as betrayal and vow never to support a Northern Democrat for President, while Republicans reject it as too weak.",
          historicalNote: "Stephen Douglas articulated the Freeport Doctrine in the 1858 Lincoln\u2013Douglas debates, costing him Southern Democratic support in 1860."
        },
        {
          id: "ds_challenge",
          label: "Congressional Free-Soil Defiance",
          isHistorical: false,
          summary: "Pass a Senate resolution rejecting Dred Scott and reaffirming congressional territorial bans.",
          tag: "Counterfactual \xB7 Constitutional Crisis",
          freeSeats: 36,
          slaveSeats: 30,
          tensionDelta: 24,
          unityDelta: -22,
          lineStatus: "struck_down",
          partyLabel: "Constitutional Deadlock",
          regionUpdates: {
            kansas: "free",
            nebraska: "free",
            utah: "popular",
            new_mexico: "popular"
          },
          dredScottRipple: true,
          vote: { yeaNorth: 30, nayNorth: 6, yeaSouth: 0, naySouth: 30, passed: false },
          outcomeText: "Open defiance of the Supreme Court ignites a constitutional crisis. Deep South legislatures declare that a Republican victory in 1860 will mean immediate secession.",
          historicalNote: "Republicans vowed to reverse Dred Scott through future court appointments\u2014alarming Southern leaders who saw their Senate and judicial safeguards slipping away."
        }
      ]
    },
    {
      id: "election_1860",
      year: 1860,
      title: "The Four-Way 1860 Election",
      subtitle: "Collapse of National Political Parties",
      entryFreeSeats: 36,
      entrySlaveSeats: 30,
      focusRegions: ["northeast", "old_northwest", "border_south", "deep_south", "missouri", "california"],
      dilemma: "With 36 Free vs. 30 Slave Senate seats and national parties broken into regional blocs, four presidential tickets divide the electorate along stark geographic lines.",
      blocs: [
        { bloc: "Republicans", color: "free", stance: "No slavery expansion in territories (North)" },
        { bloc: "S. Democrats", color: "slave", stance: "Federal slave protection in territories (Deep South)" },
        { bloc: "Const. Union & N. Dem", color: "contested", stance: "Preserve Union / Popular Sovereignty (Border)" }
      ],
      options: [
        {
          id: "elec_1860_hist",
          label: "Simulate the Four-Way 1860 Vote",
          isHistorical: true,
          summary: "Republicans sweep the North; Southern Democrats take the Deep South; Constitutional Union takes the Border.",
          tag: "Historical \xB7 4-Way Split",
          freeSeats: 36,
          slaveSeats: 30,
          tensionDelta: 24,
          unityDelta: -30,
          lineStatus: "struck_down",
          partyLabel: "4-Way Regional Fracture",
          regionUpdates: {
            northeast: "rep_1860",
            maine: "rep_1860",
            old_northwest: "rep_1860",
            minnesota_iowa: "rep_1860",
            california: "rep_1860",
            oregon: "rep_1860",
            deep_south: "sdem_1860",
            texas: "sdem_1860",
            indian_terr: "sdem_1860",
            border_south: "cu_1860",
            missouri: "ndem_1860"
          },
          vote: { yeaNorth: 33, nayNorth: 3, yeaSouth: 0, naySouth: 30, passed: true },
          outcomeText: "The Republican ticket wins the presidency with 180 electoral votes\u2014all from Free States\u2014while the divided opposition splits the remaining states into three regional blocs. Secession begins within weeks.",
          historicalNote: "In 1860, Abraham Lincoln won the presidency without appearing on most Southern ballots. With both Senate parity and national parties gone, South Carolina seceded in December 1860."
        },
        {
          id: "elec_1860_crittenden",
          label: "Propose Crittenden Compromise",
          isHistorical: false,
          summary: "Draft constitutional amendments permanently restoring 36\xB030' to the Pacific.",
          tag: "Counterfactual \xB7 Rejected Compromise",
          freeSeats: 36,
          slaveSeats: 30,
          tensionDelta: 14,
          unityDelta: -12,
          lineStatus: "repealed",
          partyLabel: "Compromise Rejected",
          regionUpdates: {
            northeast: "rep_1860",
            maine: "rep_1860",
            old_northwest: "rep_1860",
            minnesota_iowa: "rep_1860",
            california: "rep_1860",
            oregon: "rep_1860",
            deep_south: "sdem_1860",
            texas: "sdem_1860",
            border_south: "cu_1860",
            missouri: "ndem_1860"
          },
          vote: { yeaNorth: 8, nayNorth: 28, yeaSouth: 18, naySouth: 12, passed: false },
          outcomeText: "Antislavery Republicans refuse to enshrine slavery's expansion in the Constitution, and Deep South states reject half-measures. Compromise is no longer politically viable.",
          historicalNote: "Historically, Senator John Crittenden proposed restoring 36\xB030' in December 1860, but it failed in Congress because neither section could accept the other's red lines."
        },
        {
          id: "elec_1860_fusion",
          label: "Moderate Unionist Fusion Ticket",
          isHistorical: false,
          summary: "Unite Northern Democrats and Constitutional Unionists behind a single compromise ticket.",
          tag: "Counterfactual \xB7 Delayed Rupture",
          freeSeats: 36,
          slaveSeats: 30,
          tensionDelta: 10,
          unityDelta: -8,
          lineStatus: "struck_down",
          partyLabel: "Fragile Unionist Bloc",
          regionUpdates: {
            northeast: "rep_1860",
            maine: "rep_1860",
            old_northwest: "cu_1860",
            minnesota_iowa: "rep_1860",
            california: "ndem_1860",
            oregon: "rep_1860",
            deep_south: "sdem_1860",
            texas: "sdem_1860",
            border_south: "cu_1860",
            missouri: "ndem_1860"
          },
          vote: { yeaNorth: 18, nayNorth: 18, yeaSouth: 12, naySouth: 18, passed: true },
          outcomeText: "Even if moderate fusion tickets unite, the Northern electoral majority and irreconcilable territorial disputes leave the Union trapped in structural deadlock.",
          historicalNote: "Historians note that even if all three anti-Republican tickets had fused in 1860, the North's population advantage still gave Republicans an Electoral College majority."
        }
      ]
    }
  ];

  // src/data/mapRegions.ts
  var COMPROMISE_LINE_Y = 0.56;
  var COMPROMISE_LINE_X_START = 0.14;
  var COMPROMISE_LINE_X_END = 0.67;
  var MAP_REGIONS = [
    // --- PACIFIC & FAR WEST ---
    {
      id: "oregon",
      name: "Oregon Country",
      shortLabel: "OREGON",
      points: [
        [0.06, 0.08],
        [0.24, 0.08],
        [0.26, 0.3],
        [0.05, 0.3]
      ],
      labelPos: [0.155, 0.19],
      initialStatus: "unorganized",
      defaultNote: "Jointly occupied until 1846; admitted as a free state in 1859."
    },
    {
      id: "california",
      name: "California",
      shortLabel: "CALIFORNIA",
      points: [
        [0.05, 0.3],
        [0.16, 0.3],
        [0.2, 0.56],
        [0.18, 0.68],
        [0.09, 0.65],
        [0.04, 0.46]
      ],
      labelPos: [0.115, 0.48],
      initialStatus: "foreign",
      defaultNote: "Mexican territory until 1848; Gold Rush sparked 1850 free-state petition."
    },
    {
      id: "utah",
      name: "Utah Territory",
      shortLabel: "UTAH TERR.",
      points: [
        [0.16, 0.3],
        [0.34, 0.3],
        [0.34, 0.54],
        [0.2, 0.56]
      ],
      labelPos: [0.255, 0.43],
      initialStatus: "foreign",
      defaultNote: "Acquired in 1848 Mexican Cession; organized under Popular Sovereignty in 1850."
    },
    {
      id: "new_mexico",
      name: "New Mexico Territory",
      shortLabel: "NEW MEXICO",
      points: [
        [0.2, 0.56],
        [0.38, 0.54],
        [0.39, 0.74],
        [0.18, 0.68]
      ],
      labelPos: [0.295, 0.64],
      initialStatus: "foreign",
      defaultNote: "Acquired in 1848; opened to Popular Sovereignty in the Compromise of 1850."
    },
    // --- GREAT PLAINS / LOUISIANA PURCHASE ---
    {
      id: "nebraska",
      name: "Nebraska Territory",
      shortLabel: "NEBRASKA TERR.",
      points: [
        [0.24, 0.08],
        [0.54, 0.08],
        [0.56, 0.38],
        [0.34, 0.38],
        [0.34, 0.3],
        [0.26, 0.3]
      ],
      labelPos: [0.43, 0.23],
      initialStatus: "unorganized",
      defaultNote: "Northern Louisiana Purchase; closed to slavery by 36\xB030' until 1854."
    },
    {
      id: "kansas",
      name: "Kansas Territory",
      shortLabel: "KANSAS",
      points: [
        [0.34, 0.38],
        [0.56, 0.38],
        [0.57, 0.56],
        [0.38, 0.54],
        [0.34, 0.54]
      ],
      labelPos: [0.46, 0.47],
      initialStatus: "unorganized",
      defaultNote: "North of 36\xB030'; opening it to Popular Sovereignty in 1854 triggered Bleeding Kansas."
    },
    {
      id: "indian_terr",
      name: "Arkansas / Indian Terr.",
      shortLabel: "ARK. / TERR.",
      points: [
        [0.38, 0.54],
        [0.57, 0.56],
        [0.57, 0.68],
        [0.44, 0.68],
        [0.39, 0.64]
      ],
      labelPos: [0.49, 0.615],
      initialStatus: "unorganized",
      defaultNote: "South of 36\xB030'; Arkansas admitted as a slave state in 1836.",
      smallLabel: true
    },
    {
      id: "texas",
      name: "Texas",
      shortLabel: "TEXAS",
      points: [
        [0.39, 0.64],
        [0.44, 0.68],
        [0.57, 0.68],
        [0.58, 0.8],
        [0.49, 0.9],
        [0.4, 0.78]
      ],
      labelPos: [0.49, 0.77],
      initialStatus: "foreign",
      defaultNote: "Annexed as a slave state in 1845; border dispute settled in 1850."
    },
    // --- MISSISSIPPI VALLEY & BORDER ---
    {
      id: "minnesota_iowa",
      name: "Upper Midwest (IA / MN)",
      shortLabel: "IA / MN",
      points: [
        [0.54, 0.08],
        [0.65, 0.12],
        [0.66, 0.4],
        [0.56, 0.38]
      ],
      labelPos: [0.605, 0.25],
      initialStatus: "unorganized",
      defaultNote: "North of 36\xB030'; Iowa (1846) and Minnesota (1858) entered as free states.",
      smallLabel: true
    },
    {
      id: "missouri",
      name: "Missouri",
      shortLabel: "MISSOURI",
      points: [
        [0.56, 0.38],
        [0.66, 0.4],
        [0.67, 0.56],
        [0.57, 0.56]
      ],
      labelPos: [0.615, 0.48],
      initialStatus: "unorganized",
      defaultNote: "Flashpoint of the 1820 crisis; admitted as a slave state paired with Maine.",
      smallLabel: true
    },
    {
      id: "old_northwest",
      name: "Free Midwest (OH, IN, IL, MI, WI)",
      shortLabel: "MIDWEST",
      points: [
        [0.65, 0.14],
        [0.77, 0.18],
        [0.79, 0.42],
        [0.66, 0.42],
        [0.66, 0.4]
      ],
      labelPos: [0.718, 0.3],
      initialStatus: "free",
      defaultNote: "Northwest Ordinance (1787) prohibited slavery across this region."
    },
    {
      id: "border_south",
      name: "Border Slave States (KY, TN, VA, MD, DE)",
      shortLabel: "BORDER SOUTH",
      points: [
        [0.66, 0.42],
        [0.79, 0.42],
        [0.86, 0.45],
        [0.85, 0.58],
        [0.67, 0.58],
        [0.67, 0.56]
      ],
      labelPos: [0.765, 0.505],
      initialStatus: "slave",
      defaultNote: "Upper South & Border slave states; favored compromise and Constitutional Union in 1860."
    },
    {
      id: "deep_south",
      name: "Deep South (LA, MS, AL, GA, SC, NC, FL)",
      shortLabel: "DEEP SOUTH",
      points: [
        [0.57, 0.56],
        [0.67, 0.58],
        [0.85, 0.58],
        [0.83, 0.72],
        [0.81, 0.87],
        [0.76, 0.85],
        [0.74, 0.75],
        [0.58, 0.78],
        [0.57, 0.68]
      ],
      labelPos: [0.71, 0.675],
      initialStatus: "slave",
      defaultNote: "Cotton Belt slave states; staunchly defended Senate parity and territorial expansion."
    },
    // --- NORTHEAST & MAINE ---
    {
      id: "northeast",
      name: "Free Northeast (NY, PA, NJ, New England)",
      shortLabel: "NORTHEAST",
      points: [
        [0.77, 0.18],
        [0.9, 0.18],
        [0.91, 0.36],
        [0.86, 0.45],
        [0.79, 0.42]
      ],
      labelPos: [0.84, 0.32],
      initialStatus: "free",
      defaultNote: "Core Free States; industrializing North with growing House majority."
    },
    {
      id: "maine",
      name: "Maine",
      shortLabel: "ME",
      points: [
        [0.89, 0.06],
        [0.95, 0.08],
        [0.96, 0.19],
        [0.9, 0.22],
        [0.88, 0.15]
      ],
      labelPos: [0.922, 0.14],
      initialStatus: "unorganized",
      defaultNote: "Separated from Massachusetts in 1820 to enter as a Free State alongside Missouri.",
      smallLabel: true
    }
  ];
  function pointInPolygon(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0];
      const yi = poly[i][1];
      const xj = poly[j][0];
      const yj = poly[j][1];
      const intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  // src/render/atlasRenderer.ts
  var PALETTE = {
    parchment: "#F5EFE2",
    parchmentDeep: "#E8DEC8",
    water: "#EAE4D5",
    ink: "#1F242D",
    inkMuted: "#535A68",
    border: "#B8A88A",
    free: "#3B6E8C",
    freeLight: "#5889A6",
    freeDark: "#244A61",
    slave: "#9E3B3B",
    slaveLight: "#B85656",
    slaveDark: "#6B2222",
    popular: "#C88A36",
    popularLight: "#DDA252",
    popularDark: "#87591A",
    gold: "#B8923A",
    goldBright: "#D4AC4E",
    unorganized: "#D8CCB4",
    foreign: "#E2DAC9",
    ndem: "#697887"
  };
  var AtlasRenderer = class {
    canvas;
    ctx;
    width = 640;
    height = 480;
    dpr = 1;
    mapRect = { x: 20, y: 170, w: 600, h: 290 };
    elapsed = 0;
    seatAnimT = 1;
    prevFreeSeats = 22;
    prevSlaveSeats = 22;
    hoveredRegionId = null;
    selectedRegionId = null;
    constructor(canvas) {
      this.canvas = canvas;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Could not acquire 2D canvas context");
      this.ctx = context;
    }
    resize(cssW, cssH) {
      this.width = Math.max(240, Math.floor(cssW));
      this.height = Math.max(220, Math.floor(cssH));
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
    }
    triggerSeatTransition(oldFree, oldSlave) {
      this.prevFreeSeats = oldFree;
      this.prevSlaveSeats = oldSlave;
      this.seatAnimT = 0;
    }
    step(dt) {
      this.elapsed += dt;
      if (this.seatAnimT < 1) {
        this.seatAnimT = Math.min(1, this.seatAnimT + dt * 2.2);
      }
    }
    hitTestRegion(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const m = this.mapRect;
      if (x < m.x || x > m.x + m.w || y < m.y || y > m.y + m.h) return null;
      const nx = (x - m.x) / m.w;
      const ny = (y - m.y) / m.h;
      for (let i = MAP_REGIONS.length - 1; i >= 0; i--) {
        if (pointInPolygon(nx, ny, MAP_REGIONS[i].points)) {
          return MAP_REGIONS[i];
        }
      }
      return null;
    }
    render(state, focusRegions) {
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      const w = this.width;
      const h = this.height;
      const compact = h < 380 || w < 460;
      ctx.fillStyle = PALETTE.parchment;
      ctx.fillRect(0, 0, w, h);
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.2, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      grad.addColorStop(0, "rgba(255, 252, 244, 0.35)");
      grad.addColorStop(1, "rgba(184, 168, 138, 0.22)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      const pad = compact ? 8 : 14;
      ctx.strokeStyle = PALETTE.border;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.strokeStyle = "rgba(184, 168, 138, 0.45)";
      ctx.lineWidth = 1;
      ctx.strokeRect(pad + 4, pad + 4, w - (pad + 4) * 2, h - (pad + 4) * 2);
      const senateH = Math.round(Math.min(Math.max(h * 0.32, compact ? 102 : 146), compact ? 132 : 196));
      const senateTop = pad + 6;
      const dividerY = senateTop + senateH;
      ctx.beginPath();
      ctx.moveTo(pad + 14, dividerY);
      ctx.lineTo(w - pad - 14, dividerY);
      ctx.strokeStyle = "rgba(184, 146, 58, 0.45)";
      ctx.lineWidth = 1;
      ctx.stroke();
      this.drawSenateChamber(ctx, pad + 10, senateTop, w - (pad + 10) * 2, senateH, state, compact);
      const availX = pad + 10;
      const availY = dividerY + (compact ? 6 : 10);
      const availW = w - (pad + 10) * 2;
      const availH = h - availY - pad - 8;
      const targetAspect = 1.66;
      let mapW = availW;
      let mapH = mapW / targetAspect;
      if (mapH > availH) {
        mapH = availH;
        mapW = mapH * targetAspect;
      }
      const mapX = availX + (availW - mapW) * 0.5;
      const mapY = availY + (availH - mapH) * 0.5;
      this.mapRect = { x: mapX, y: mapY, w: mapW, h: mapH };
      this.drawMap(ctx, this.mapRect, state, focusRegions, compact);
      ctx.restore();
    }
    drawSenateChamber(ctx, x, y, w, h, state, compact) {
      const cx = x + w * 0.5;
      const titleSize = compact ? 11 : 13;
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = `700 ${titleSize}px "Spectral", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(`U.S. SENATE BALANCE (${state.year}) \xB7 2 SEATS PER STATE`, cx, y + 2);
      const totalSeats = state.freeSeats + state.slaveSeats;
      const maxRadius = Math.min(w * 0.34, h - (compact ? 46 : 62));
      const baseY = y + h - (compact ? 26 : 34);
      ctx.save();
      ctx.strokeStyle = "rgba(184, 168, 138, 0.35)";
      ctx.lineWidth = 1;
      for (let rFrac = 0.56; rFrac <= 1.01; rFrac += 0.22) {
        ctx.beginPath();
        ctx.arc(cx, baseY, maxRadius * rFrac, Math.PI, 0, false);
        ctx.stroke();
      }
      ctx.restore();
      const rowFracs = [0.56, 0.78, 1];
      const rowWeights = [0.26, 0.34, 0.4];
      const rowCounts = [
        Math.round(totalSeats * rowWeights[0]),
        Math.round(totalSeats * rowWeights[1]),
        0
      ];
      rowCounts[2] = Math.max(0, totalSeats - rowCounts[0] - rowCounts[1]);
      const seats = [];
      for (let r = 0; r < 3; r++) {
        const count = rowCounts[r];
        const radius = maxRadius * rowFracs[r];
        for (let i = 0; i < count; i++) {
          const t = count === 1 ? 0.5 : i / (count - 1);
          const angle = Math.PI - t * Math.PI;
          seats.push({
            px: cx + Math.cos(angle) * radius,
            py: baseY - Math.sin(angle) * radius,
            angle,
            row: r
          });
        }
      }
      seats.sort((a, b) => b.angle - a.angle);
      const seatRadius = Math.max(3.1, Math.min(compact ? 4.4 : 6, maxRadius * 0.056));
      const ease = 1 - Math.pow(1 - this.seatAnimT, 3);
      seats.forEach((s, idx) => {
        const isFree = idx < state.freeSeats;
        const isNew = isFree && idx >= this.prevFreeSeats || !isFree && idx >= state.freeSeats + this.prevSlaveSeats;
        const scale = isNew ? 0.35 + 0.65 * ease : 1;
        ctx.beginPath();
        ctx.arc(s.px, s.py, seatRadius * scale, 0, Math.PI * 2);
        ctx.fillStyle = isFree ? PALETTE.free : PALETTE.slave;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = isFree ? PALETTE.freeDark : PALETTE.slaveDark;
        ctx.stroke();
        if (isNew && this.seatAnimT < 1) {
          ctx.beginPath();
          ctx.arc(s.px, s.py, seatRadius * (1.2 + (1 - ease) * 1.1), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(184, 146, 58, ${(1 - ease) * 0.85})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });
      const diff = state.freeSeats - state.slaveSeats;
      const tiltRad = Math.max(-0.24, Math.min(0.24, -diff * 0.035));
      const beamHalf = Math.min(34, maxRadius * 0.34);
      const pivotY = baseY - (compact ? 14 : 20);
      ctx.save();
      ctx.translate(cx, pivotY);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-6, 10);
      ctx.lineTo(6, 10);
      ctx.closePath();
      ctx.fillStyle = PALETTE.gold;
      ctx.fill();
      ctx.rotate(tiltRad);
      ctx.beginPath();
      ctx.moveTo(-beamHalf, 0);
      ctx.lineTo(beamHalf, 0);
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-beamHalf, 0, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.free;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(beamHalf, 0, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.slave;
      ctx.fill();
      ctx.restore();
      const labelY = baseY + (compact ? 5 : 7);
      const statFont = compact ? 12 : 14;
      ctx.font = `700 ${statFont}px "Spectral", Georgia, serif`;
      ctx.textBaseline = "top";
      ctx.fillStyle = PALETTE.freeDark;
      ctx.textAlign = "right";
      ctx.fillText(`${state.freeSeats} FREE`, cx - (compact ? 52 : 68), labelY);
      ctx.fillStyle = PALETTE.slaveDark;
      ctx.textAlign = "left";
      ctx.fillText(`${state.slaveSeats} SLAVE`, cx + (compact ? 52 : 68), labelY);
      const balanceText = diff === 0 ? "BALANCED" : diff > 0 ? `FREE +${diff}` : `SLAVE +${Math.abs(diff)}`;
      ctx.fillStyle = diff === 0 ? PALETTE.gold : diff > 0 ? PALETTE.free : PALETTE.slave;
      ctx.textAlign = "center";
      ctx.font = `700 ${compact ? 11 : 12}px "Spectral", Georgia, serif`;
      ctx.fillText(balanceText, cx, labelY + 1);
    }
    drawMap(ctx, m, state, focusRegions, compact) {
      ctx.save();
      ctx.strokeStyle = "rgba(184, 168, 138, 0.28)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 5; i++) {
        const gx = m.x + m.w * i / 6;
        ctx.beginPath();
        ctx.moveTo(gx, m.y);
        ctx.lineTo(gx, m.y + m.h);
        ctx.stroke();
      }
      for (let j = 1; j <= 3; j++) {
        const gy = m.y + m.h * j / 4;
        ctx.beginPath();
        ctx.moveTo(m.x, gy);
        ctx.lineTo(m.x + m.w, gy);
        ctx.stroke();
      }
      ctx.restore();
      const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 3.4);
      for (const region of MAP_REGIONS) {
        const status = state.regions[region.id] ?? region.initialStatus;
        const isFocus = state.screen === "playing" && focusRegions.includes(region.id);
        const isHovered = this.hoveredRegionId === region.id || this.selectedRegionId === region.id;
        ctx.save();
        this.tracePolygon(ctx, region.points, m);
        ctx.fillStyle = this.getStatusFill(status, isHovered);
        ctx.fill();
        if (status === "popular" || status === "unorganized") {
          ctx.save();
          ctx.clip();
          ctx.strokeStyle = status === "popular" ? "rgba(135, 89, 26, 0.22)" : "rgba(90, 82, 68, 0.16)";
          ctx.lineWidth = 1;
          const step = 8;
          for (let d = -m.h; d < m.w + m.h; d += step) {
            ctx.beginPath();
            ctx.moveTo(m.x + d, m.y);
            ctx.lineTo(m.x + d - m.h, m.y + m.h);
            ctx.stroke();
          }
          ctx.restore();
        }
        this.tracePolygon(ctx, region.points, m);
        ctx.strokeStyle = isHovered ? PALETTE.ink : isFocus ? `rgba(184, 146, 58, ${0.65 + pulse * 0.35})` : "rgba(31, 36, 45, 0.52)";
        ctx.lineWidth = isHovered ? 2.2 : isFocus ? 2.1 : 1.1;
        ctx.stroke();
        ctx.restore();
      }
      if (state.dredScottRipple) {
        const cx = m.x + m.w * 0.4;
        const cy = m.y + m.h * 0.44;
        for (let i = 0; i < 2; i++) {
          const phase = (this.elapsed * 0.45 + i * 0.5) % 1;
          const r = phase * m.w * 0.32;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(158, 59, 59, ${(1 - phase) * 0.45})`;
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.stroke();
          ctx.restore();
        }
      }
      this.drawCompromiseLine(ctx, m, state, compact);
      if (state.bleedingKansas) {
        const kx = m.x + m.w * 0.47;
        const ky = m.y + m.h * 0.47;
        const ringR = 7 + pulse * 8;
        ctx.save();
        ctx.beginPath();
        ctx.arc(kx, ky, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(158, 59, 59, ${0.85 - pulse * 0.45})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = PALETTE.slaveDark;
        ctx.font = `700 ${compact ? 9 : 10}px "Spectral", Georgia, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText("\u26A1 BLEEDING KANSAS", kx, ky - 11);
        ctx.restore();
      }
      for (const region of MAP_REGIONS) {
        const status = state.regions[region.id] ?? region.initialStatus;
        const lx = m.x + region.labelPos[0] * m.w;
        const ly = m.y + region.labelPos[1] * m.h;
        const fontSize = compact ? region.smallLabel ? 7.2 : 8.2 : region.smallLabel ? 9.5 : 11;
        ctx.save();
        ctx.font = `700 ${fontSize}px "Spectral", Georgia, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const darkBg = status === "free" || status === "slave" || status === "rep_1860" || status === "sdem_1860" || status === "ndem_1860";
        ctx.fillStyle = darkBg ? "#FAF6EC" : PALETTE.ink;
        if (darkBg) {
          ctx.shadowColor = "rgba(20, 24, 30, 0.55)";
          ctx.shadowBlur = 2;
        }
        ctx.fillText(region.shortLabel, lx, ly);
        ctx.restore();
      }
      this.drawCompassRose(ctx, m.x + m.w * 0.075, m.y + m.h * 0.85, compact ? 13 : 18);
      this.drawLegend(ctx, m, state, compact);
      const activeId = this.hoveredRegionId ?? this.selectedRegionId;
      if (activeId) {
        const reg = MAP_REGIONS.find((r) => r.id === activeId);
        if (reg) {
          this.drawTooltip(ctx, m, reg, state.regions[reg.id] ?? reg.initialStatus);
        }
      }
    }
    drawCompromiseLine(ctx, m, state, compact) {
      if (state.lineStatus === "none") return;
      const y = m.y + COMPROMISE_LINE_Y * m.h;
      const xStart = state.lineStatus === "extended" ? m.x + 0.05 * m.w : m.x + COMPROMISE_LINE_X_START * m.w;
      const xEnd = m.x + COMPROMISE_LINE_X_END * m.w;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xStart, y);
      ctx.lineTo(xEnd, y);
      if (state.lineStatus === "active" || state.lineStatus === "extended") {
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.strokeStyle = "rgba(212, 172, 78, 0.35)";
        ctx.lineWidth = 7;
        ctx.stroke();
      } else if (state.lineStatus === "repealed") {
        ctx.setLineDash([7, 6]);
        ctx.strokeStyle = PALETTE.slave;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.setLineDash([]);
        for (let fx = xStart + 24; fx < xEnd - 16; fx += 38) {
          ctx.beginPath();
          ctx.moveTo(fx - 4, y - 5);
          ctx.lineTo(fx + 4, y + 5);
          ctx.strokeStyle = PALETTE.slaveDark;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      } else if (state.lineStatus === "struck_down") {
        ctx.setLineDash([4, 7]);
        ctx.strokeStyle = "rgba(158, 59, 59, 0.72)";
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const badgeText = state.lineStatus === "active" ? "36\xB030' N \xB7 MISSOURI COMPROMISE LINE" : state.lineStatus === "extended" ? "36\xB030' N \xB7 EXTENDED TO PACIFIC" : state.lineStatus === "repealed" ? "36\xB030' REPEALED (1854)" : "36\xB030' STRUCK DOWN (DRED SCOTT)";
      ctx.font = `700 ${compact ? 8.5 : 10}px "Spectral", Georgia, serif`;
      const tw = ctx.measureText(badgeText).width;
      const bw = tw + 12;
      const bh = compact ? 15 : 17;
      const bx = Math.max(m.x + 6, xStart + (xEnd - xStart) * 0.42 - bw * 0.5);
      const by = y - bh * 0.5;
      ctx.fillStyle = state.lineStatus === "active" || state.lineStatus === "extended" ? "#FAF6EC" : "#FBEAE8";
      ctx.strokeStyle = state.lineStatus === "active" || state.lineStatus === "extended" ? PALETTE.gold : PALETTE.slave;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = state.lineStatus === "active" || state.lineStatus === "extended" ? "#6E5316" : PALETTE.slaveDark;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeText, bx + bw * 0.5, by + bh * 0.5 + 0.5);
      ctx.restore();
    }
    drawCompassRose(ctx, cx, cy, r) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(83, 90, 104, 0.48)";
      ctx.fillStyle = "rgba(184, 146, 58, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      const dirs = [
        [0, -r],
        [r * 0.8, 0],
        [0, r * 0.8],
        [-r * 0.8, 0]
      ];
      dirs.forEach(([dx, dy], i) => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(dx, dy);
        ctx.strokeStyle = i === 0 ? PALETTE.ink : "rgba(83, 90, 104, 0.5)";
        ctx.lineWidth = i === 0 ? 1.6 : 1;
        ctx.stroke();
      });
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '700 9px "Spectral", Georgia, serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("N", 0, -r - 1);
      ctx.restore();
    }
    drawLegend(ctx, m, state, compact) {
      const is1860 = Object.values(state.regions).some(
        (s) => s === "rep_1860" || s === "sdem_1860" || s === "cu_1860"
      );
      const items = is1860 ? [
        { color: PALETTE.free, label: "Republican" },
        { color: PALETTE.slave, label: "S. Democrat" },
        { color: PALETTE.popular, label: "Const. Union" },
        { color: PALETTE.ndem, label: "N. Democrat" }
      ] : [
        { color: PALETTE.free, label: "Free State" },
        { color: PALETTE.slave, label: "Slave State" },
        { color: PALETTE.popular, label: "Pop. Sov. / Contested" },
        { color: PALETTE.unorganized, label: "Territory" }
      ];
      const fontSize = compact ? 9 : 10.5;
      ctx.save();
      ctx.font = `700 ${fontSize}px "Spectral", Georgia, serif`;
      const sw = compact ? 8 : 10;
      const gap = compact ? 8 : 12;
      let totalW = 14;
      const widths = items.map((it) => {
        const w = sw + 5 + ctx.measureText(it.label).width;
        totalW += w + gap;
        return w;
      });
      totalW -= gap;
      const lx = m.x + Math.max(4, (m.w - totalW) * 0.5);
      const ly = m.y + m.h - (compact ? 17 : 20);
      const lh = compact ? 17 : 20;
      ctx.fillStyle = "rgba(250, 246, 236, 0.92)";
      ctx.strokeStyle = PALETTE.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(lx, ly, totalW, lh, 4);
      ctx.fill();
      ctx.stroke();
      let curX = lx + 7;
      items.forEach((it, idx) => {
        ctx.fillStyle = it.color;
        ctx.fillRect(curX, ly + (lh - sw) * 0.5, sw, sw);
        ctx.strokeStyle = "rgba(31, 36, 45, 0.45)";
        ctx.lineWidth = 0.8;
        ctx.strokeRect(curX, ly + (lh - sw) * 0.5, sw, sw);
        ctx.fillStyle = PALETTE.ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(it.label, curX + sw + 5, ly + lh * 0.5 + 0.5);
        curX += widths[idx] + gap;
      });
      ctx.restore();
    }
    drawTooltip(ctx, m, region, status) {
      const statusText = this.getStatusLabel(status);
      const title = `${region.name} \u2014 ${statusText}`;
      const note = region.defaultNote;
      ctx.save();
      ctx.font = '700 11px "Spectral", Georgia, serif';
      const w1 = ctx.measureText(title).width;
      ctx.font = '400 10.5px "Spectral", Georgia, serif';
      const w2 = ctx.measureText(note).width;
      const bw = Math.min(m.w - 16, Math.max(w1, w2) + 18);
      const bh = 38;
      const bx = Math.max(m.x + 8, Math.min(m.x + m.w - bw - 8, m.x + region.labelPos[0] * m.w - bw * 0.5));
      const by = Math.max(m.y + 6, m.y + 6);
      ctx.fillStyle = "rgba(31, 36, 45, 0.94)";
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F5EFE2";
      ctx.font = '700 11px "Spectral", Georgia, serif';
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(title, bx + 9, by + 6, bw - 18);
      ctx.fillStyle = "#D8CCB4";
      ctx.font = '400 10.5px "Spectral", Georgia, serif';
      ctx.fillText(note, bx + 9, by + 21, bw - 18);
      ctx.restore();
    }
    tracePolygon(ctx, pts, m) {
      ctx.beginPath();
      pts.forEach(([nx, ny], idx) => {
        const px = m.x + nx * m.w;
        const py = m.y + ny * m.h;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
    }
    getStatusFill(status, hovered) {
      switch (status) {
        case "free":
        case "rep_1860":
          return hovered ? PALETTE.freeLight : PALETTE.free;
        case "slave":
        case "sdem_1860":
          return hovered ? PALETTE.slaveLight : PALETTE.slave;
        case "popular":
        case "cu_1860":
          return hovered ? PALETTE.popularLight : PALETTE.popular;
        case "ndem_1860":
          return hovered ? "#7D8D9E" : PALETTE.ndem;
        case "unorganized":
          return hovered ? "#E5DAC2" : PALETTE.unorganized;
        case "foreign":
          return hovered ? "#EBE3D3" : PALETTE.foreign;
      }
    }
    getStatusLabel(status) {
      switch (status) {
        case "free":
          return "Free State / Territory";
        case "slave":
          return "Slave State / Territory";
        case "popular":
          return "Popular Sovereignty / Contested";
        case "unorganized":
          return "Federal Territory";
        case "foreign":
          return "Outside U.S. Jurisdiction";
        case "rep_1860":
          return "1860: Republican Bloc";
        case "sdem_1860":
          return "1860: Southern Democrat Bloc";
        case "cu_1860":
          return "1860: Constitutional Union";
        case "ndem_1860":
          return "1860: Northern Democrat";
      }
    }
  };

  // src/main.ts
  function buildInitialRegions() {
    const map = {};
    for (const r of MAP_REGIONS) {
      map[r.id] = r.initialStatus;
    }
    return map;
  }
  var CompromiseLineGame = class {
    state;
    renderer;
    paused = false;
    lastTs = 0;
    rafId = 0;
    // DOM references
    canvasEl;
    timelineEl;
    tensionValueEl;
    tensionFillEl;
    unityValueEl;
    partyLabelEl;
    muteBtn;
    muteIconEl;
    analystPaneEl;
    titleOverlayEl;
    summaryOverlayEl;
    startBtn;
    replayBtn;
    summaryStatsEl;
    summaryLedgerEl;
    summarySynthesisEl;
    constructor() {
      this.canvasEl = this.mustGet("atlas-canvas");
      this.timelineEl = this.mustGet("timeline-stepper");
      this.tensionValueEl = this.mustGet("tension-value");
      this.tensionFillEl = this.mustGet("tension-fill");
      this.unityValueEl = this.mustGet("unity-value");
      this.partyLabelEl = this.mustGet("party-label");
      this.muteBtn = this.mustGet("mute-btn");
      this.muteIconEl = this.mustGet("mute-icon");
      this.analystPaneEl = this.mustGet("analyst-pane");
      this.titleOverlayEl = this.mustGet("title-overlay");
      this.summaryOverlayEl = this.mustGet("summary-overlay");
      this.startBtn = this.mustGet("start-btn");
      this.replayBtn = this.mustGet("replay-btn");
      this.summaryStatsEl = this.mustGet("summary-stats");
      this.summaryLedgerEl = this.mustGet("summary-ledger");
      this.summarySynthesisEl = this.mustGet("summary-synthesis");
      this.renderer = new AtlasRenderer(this.canvasEl);
      this.state = this.createFreshState("title");
      this.bindEvents();
      this.handleResize();
      this.syncUI();
      this.syncMuteIcon();
      this.registerWindowHandle();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          this.renderer.render(this.state, this.getCurrentFocusRegions());
        });
      }
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    }
    mustGet(id) {
      const el = document.getElementById(id);
      if (!el) throw new Error(`Missing required element #${id}`);
      return el;
    }
    createFreshState(screen) {
      return {
        screen,
        turnIndex: 0,
        year: CRISIS_TURNS[0].year,
        phase: "deciding",
        freeSeats: INITIAL_STATE.freeSeats,
        slaveSeats: INITIAL_STATE.slaveSeats,
        tension: INITIAL_STATE.tension,
        partyUnity: INITIAL_STATE.partyUnity,
        partyLabel: INITIAL_STATE.partyLabel,
        lineStatus: "none",
        bleedingKansas: false,
        dredScottRipple: false,
        regions: buildInitialRegions(),
        selectedOptionId: null,
        history: [],
        score: 0,
        lives: 1,
        player: { role: "Senate Historical Analyst" }
      };
    }
    bindEvents() {
      window.addEventListener("resize", () => this.handleResize());
      this.startBtn.addEventListener("click", () => this.start());
      this.replayBtn.addEventListener("click", () => this.restart());
      this.muteBtn.addEventListener("click", () => {
        gameAudio.toggleMute();
        this.syncMuteIcon();
        gameAudio.playClick();
      });
      this.canvasEl.addEventListener("pointermove", (e) => {
        const reg = this.renderer.hitTestRegion(e.clientX, e.clientY);
        this.renderer.hoveredRegionId = reg ? reg.id : null;
      });
      this.canvasEl.addEventListener("pointerleave", () => {
        this.renderer.hoveredRegionId = null;
      });
      this.canvasEl.addEventListener("pointerdown", (e) => {
        gameAudio.unlockAndStartBgm();
        const reg = this.renderer.hitTestRegion(e.clientX, e.clientY);
        this.renderer.selectedRegionId = reg && this.renderer.selectedRegionId !== reg.id ? reg.id : null;
        if (reg) gameAudio.playClick();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "m" || e.key === "M") {
          gameAudio.toggleMute();
          this.syncMuteIcon();
          return;
        }
        if (this.state.screen === "title") {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.start();
          }
          return;
        }
        if (this.state.screen === "gameover") {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.restart();
          }
          return;
        }
        if (this.state.phase === "deciding") {
          if (e.key === "1") this.chooseOption(0);
          else if (e.key === "2") this.chooseOption(1);
          else if (e.key === "3") this.chooseOption(2);
        } else if (this.state.phase === "impact") {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.nextTurn();
          }
        }
      });
    }
    handleResize() {
      const parent = this.canvasEl.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        this.renderer.resize(rect.width, rect.height);
      }
    }
    getCurrentTurn() {
      return CRISIS_TURNS[Math.min(this.state.turnIndex, CRISIS_TURNS.length - 1)];
    }
    getCurrentFocusRegions() {
      if (this.state.screen !== "playing") return [];
      return this.getCurrentTurn().focusRegions;
    }
    start() {
      gameAudio.unlockAndStartBgm();
      gameAudio.playPaper();
      this.state = this.createFreshState("playing");
      this.renderer.selectedRegionId = null;
      this.renderer.triggerSeatTransition(this.state.freeSeats, this.state.slaveSeats);
      this.titleOverlayEl.classList.add("hidden");
      this.summaryOverlayEl.classList.add("hidden");
      this.syncUI();
    }
    restart() {
      gameAudio.unlockAndStartBgm();
      gameAudio.playPaper();
      this.state = this.createFreshState("playing");
      this.renderer.selectedRegionId = null;
      this.renderer.triggerSeatTransition(this.state.freeSeats, this.state.slaveSeats);
      this.titleOverlayEl.classList.add("hidden");
      this.summaryOverlayEl.classList.add("hidden");
      this.syncUI();
    }
    chooseOption(index) {
      if (this.state.screen !== "playing" || this.state.phase !== "deciding") return;
      const turn = this.getCurrentTurn();
      const opt = turn.options[index];
      if (!opt) return;
      gameAudio.unlockAndStartBgm();
      const oldFree = this.state.freeSeats;
      const oldSlave = this.state.slaveSeats;
      this.state.freeSeats = opt.freeSeats;
      this.state.slaveSeats = opt.slaveSeats;
      this.state.tension = Math.max(0, Math.min(100, this.state.tension + opt.tensionDelta));
      this.state.partyUnity = Math.max(0, Math.min(100, this.state.partyUnity + opt.unityDelta));
      this.state.partyLabel = opt.partyLabel;
      this.state.lineStatus = opt.lineStatus;
      this.state.bleedingKansas = Boolean(opt.bleedingKansas);
      this.state.dredScottRipple = Boolean(opt.dredScottRipple);
      this.state.selectedOptionId = opt.id;
      this.state.phase = "impact";
      for (const [regId, status] of Object.entries(opt.regionUpdates)) {
        this.state.regions[regId] = status;
      }
      this.state.score += opt.isHistorical ? 200 : 150;
      this.state.history.push({
        year: turn.year,
        crisisTitle: turn.title,
        optionLabel: opt.label,
        isHistorical: opt.isHistorical,
        freeSeats: this.state.freeSeats,
        slaveSeats: this.state.slaveSeats,
        tension: this.state.tension,
        partyUnity: this.state.partyUnity
      });
      this.renderer.triggerSeatTransition(oldFree, oldSlave);
      gameAudio.playGavel();
      if (opt.lineStatus === "repealed" || opt.lineStatus === "struck_down") {
        gameAudio.playCrack();
      } else if (opt.tensionDelta >= 16) {
        gameAudio.playTension();
      }
      this.syncUI();
    }
    nextTurn() {
      if (this.state.screen !== "playing" || this.state.phase !== "impact") return;
      gameAudio.playPaper();
      if (this.state.turnIndex >= CRISIS_TURNS.length - 1) {
        this.state.screen = "gameover";
        this.renderSummaryModal();
        this.summaryOverlayEl.classList.remove("hidden");
        this.syncUI();
        return;
      }
      const oldFree = this.state.freeSeats;
      const oldSlave = this.state.slaveSeats;
      this.state.turnIndex += 1;
      const next = this.getCurrentTurn();
      this.state.year = next.year;
      this.state.phase = "deciding";
      this.state.selectedOptionId = null;
      this.state.freeSeats = next.entryFreeSeats;
      this.state.slaveSeats = next.entrySlaveSeats;
      if (next.entryRegionUpdates) {
        for (const [regId, status] of Object.entries(next.entryRegionUpdates)) {
          this.state.regions[regId] = status;
        }
      }
      this.renderer.selectedRegionId = null;
      this.renderer.triggerSeatTransition(oldFree, oldSlave);
      this.syncUI();
    }
    syncMuteIcon() {
      const muted = gameAudio.isMuted();
      this.muteIconEl.innerHTML = muted ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
      this.muteBtn.setAttribute("aria-pressed", String(muted));
    }
    syncUI() {
      this.timelineEl.innerHTML = "";
      CRISIS_TURNS.forEach((turn2, idx) => {
        const pill = document.createElement("span");
        pill.className = "step-pill";
        if (this.state.screen === "gameover" || idx < this.state.turnIndex) {
          pill.classList.add("done");
        } else if (this.state.screen === "playing" && idx === this.state.turnIndex) {
          pill.classList.add("active");
        }
        pill.textContent = String(turn2.year);
        this.timelineEl.appendChild(pill);
      });
      this.tensionValueEl.textContent = `${this.state.tension}%`;
      this.tensionFillEl.style.width = `${this.state.tension}%`;
      this.unityValueEl.textContent = `${this.state.partyUnity}%`;
      this.partyLabelEl.textContent = this.state.partyLabel;
      const showPanel = this.state.screen === "playing";
      const wasHidden = this.analystPaneEl.classList.contains("hidden");
      this.analystPaneEl.classList.toggle("hidden", !showPanel);
      if (wasHidden !== !showPanel) {
        requestAnimationFrame(() => this.handleResize());
      }
      if (!showPanel) return;
      const turn = this.getCurrentTurn();
      if (this.state.phase === "deciding") {
        this.renderDecisionPanel(turn);
      } else {
        const chosen = turn.options.find((o) => o.id === this.state.selectedOptionId) ?? turn.options[0];
        this.renderImpactPanel(turn, chosen);
      }
    }
    renderDecisionPanel(turn) {
      this.analystPaneEl.innerHTML = "";
      if (turn.eraBridge) {
        const bridge = document.createElement("div");
        bridge.className = "era-bridge";
        bridge.textContent = turn.eraBridge;
        this.analystPaneEl.appendChild(bridge);
      }
      const header = document.createElement("div");
      header.className = "crisis-header";
      header.innerHTML = `
      <div class="crisis-year-row">
        <span class="crisis-year">${turn.year} CRISIS</span>
        <span class="crisis-step-count">Turn ${this.state.turnIndex + 1} of ${CRISIS_TURNS.length}</span>
      </div>
      <h2 class="crisis-title">${turn.title}</h2>
    `;
      this.analystPaneEl.appendChild(header);
      const dilemma = document.createElement("p");
      dilemma.className = "crisis-dilemma";
      dilemma.textContent = turn.dilemma;
      this.analystPaneEl.appendChild(dilemma);
      const blocs = document.createElement("div");
      blocs.className = "blocs-strip";
      turn.blocs.forEach((b) => {
        const row = document.createElement("div");
        row.className = "bloc-row";
        row.innerHTML = `<span class="bloc-pill ${b.color}">${b.bloc}</span><span>${b.stance}</span>`;
        blocs.appendChild(row);
      });
      this.analystPaneEl.appendChild(blocs);
      const list = document.createElement("div");
      list.className = "options-list";
      turn.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `option-btn${opt.isHistorical ? " historical" : ""}`;
        btn.innerHTML = `
        <div class="option-top">
          <span class="option-label">${idx + 1}. ${opt.label}</span>
          <span class="option-tag">${opt.tag}</span>
        </div>
        <span class="option-summary">${opt.summary}</span>
      `;
        btn.addEventListener("click", () => this.chooseOption(idx));
        list.appendChild(btn);
      });
      this.analystPaneEl.appendChild(list);
    }
    renderImpactPanel(turn, opt) {
      this.analystPaneEl.innerHTML = "";
      const header = document.createElement("div");
      header.className = "crisis-header";
      header.innerHTML = `
      <div class="crisis-year-row">
        <span class="crisis-year">${turn.year} VOTE RECORDED</span>
        <span class="crisis-step-count">Turn ${this.state.turnIndex + 1} of ${CRISIS_TURNS.length}</span>
      </div>
      <h2 class="crisis-title">${opt.label}</h2>
    `;
      this.analystPaneEl.appendChild(header);
      const northTot = Math.max(1, opt.vote.yeaNorth + opt.vote.nayNorth);
      const southTot = Math.max(1, opt.vote.yeaSouth + opt.vote.naySouth);
      const nYeaPct = Math.round(opt.vote.yeaNorth / northTot * 100);
      const sYeaPct = Math.round(opt.vote.yeaSouth / southTot * 100);
      const voteCard = document.createElement("div");
      voteCard.className = "vote-card";
      voteCard.innerHTML = `
      <div class="vote-header">
        <span>Regional Senate Tally</span>
        <span class="vote-badge ${opt.vote.passed ? "passed" : "blocked"}">
          ${opt.vote.passed ? "PASSED" : "DEADLOCK / BLOCKED"}
        </span>
      </div>
      <div class="vote-bar-wrap">
        <div class="vote-bar-row">
          <span class="vote-bar-label">North</span>
          <div class="vote-bar-track">
            <div class="vote-yea" style="width:${nYeaPct}%"></div>
            <div class="vote-nay" style="width:${100 - nYeaPct}%"></div>
          </div>
          <span class="vote-nums">${opt.vote.yeaNorth}Y \xB7 ${opt.vote.nayNorth}N</span>
        </div>
        <div class="vote-bar-row">
          <span class="vote-bar-label">South</span>
          <div class="vote-bar-track">
            <div class="vote-yea" style="width:${sYeaPct}%"></div>
            <div class="vote-nay" style="width:${100 - sYeaPct}%"></div>
          </div>
          <span class="vote-nums">${opt.vote.yeaSouth}Y \xB7 ${opt.vote.naySouth}N</span>
        </div>
      </div>
    `;
      this.analystPaneEl.appendChild(voteCard);
      const impactBox = document.createElement("div");
      impactBox.className = "impact-box";
      impactBox.innerHTML = `
      <div class="impact-heading">Immediate Consequence</div>
      <p class="impact-text">${opt.outcomeText}</p>
    `;
      this.analystPaneEl.appendChild(impactBox);
      const histNote = document.createElement("div");
      histNote.className = "history-note";
      histNote.innerHTML = `<strong>Historical Impact:</strong> ${opt.historicalNote}`;
      this.analystPaneEl.appendChild(histNote);
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.id = "next-turn-btn";
      nextBtn.className = "primary-btn";
      nextBtn.textContent = this.state.turnIndex >= CRISIS_TURNS.length - 1 ? "View 1860 Final Report \u2192" : `Advance to ${CRISIS_TURNS[this.state.turnIndex + 1].year} \u2192`;
      nextBtn.addEventListener("click", () => this.nextTurn());
      this.analystPaneEl.appendChild(nextBtn);
    }
    renderSummaryModal() {
      const histCount = this.state.history.filter((h) => h.isHistorical).length;
      this.summaryStatsEl.innerHTML = `
      <div class="stat-card">
        <span class="stat-kicker">Final Senate</span>
        <span class="stat-big">${this.state.freeSeats} Free \xB7 ${this.state.slaveSeats} Slave</span>
      </div>
      <div class="stat-card">
        <span class="stat-kicker">Sectional Tension</span>
        <span class="stat-big">${this.state.tension}%</span>
      </div>
      <div class="stat-card">
        <span class="stat-kicker">Party Outcome</span>
        <span class="stat-big">${this.state.partyUnity}% Unity</span>
      </div>
    `;
      this.summaryLedgerEl.innerHTML = "";
      for (const rec of this.state.history) {
        const row = document.createElement("div");
        row.className = "ledger-row";
        row.innerHTML = `
        <span class="ledger-year">${rec.year}</span>
        <span class="ledger-choice">${rec.optionLabel}</span>
        <span class="ledger-tag">${rec.isHistorical ? "Historical" : "Counterfactual"}</span>
      `;
        this.summaryLedgerEl.appendChild(row);
      }
      this.summarySynthesisEl.textContent = `You matched ${histCount} of ${CRISIS_TURNS.length} historical outcomes (${this.state.partyLabel}). From 1820 to 1860, western expansion steadily eroded the 36\xB030' geographic compromise line and Free\u2013Slave Senate parity. Once the Kansas-Nebraska Act and Dred Scott ruling removed congressional compromise tools, national parties fractured into four regional blocs\u2014making the 1860 election the breaking point of the Union.`;
    }
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        this.renderer.step(dt);
      }
      this.renderer.render(this.state, this.getCurrentFocusRegions());
    }
    pause() {
      this.paused = true;
    }
    resume() {
      this.paused = false;
      this.lastTs = performance.now();
    }
    loop = (ts) => {
      const dt = Math.min(0.05, Math.max(1e-3, (ts - this.lastTs) / 1e3));
      this.lastTs = ts;
      if (!this.paused) {
        this.renderer.step(dt);
        this.renderer.render(this.state, this.getCurrentFocusRegions());
      }
      this.rafId = requestAnimationFrame(this.loop);
    };
    registerWindowHandle() {
      const self = this;
      window.game = {
        get state() {
          return self.state;
        },
        sim: (s) => self.sim(s),
        pause: () => self.pause(),
        resume: () => self.resume(),
        start: () => self.start(),
        chooseOption: (i) => self.chooseOption(i),
        nextTurn: () => self.nextTurn(),
        restart: () => self.restart()
      };
    }
  };
  window.addEventListener("DOMContentLoaded", () => {
    new CompromiseLineGame();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvZGF0YS9jcmlzZXMudHMiLCAiLi4vc3JjL2RhdGEvbWFwUmVnaW9ucy50cyIsICIuLi9zcmMvcmVuZGVyL2F0bGFzUmVuZGVyZXIudHMiLCAiLi4vc3JjL21haW4udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2NoYW1iZXIubXAzJyxcbiAgZ2F2ZWw6ICdhc3NldHMvYXVkaW8vc2Z4X2dhdmVsLndhdicsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICBwYXBlcjogJ2Fzc2V0cy9hdWRpby9zZnhfcGFwZXIud2F2JyxcbiAgdGVuc2lvbjogJ2Fzc2V0cy9hdWRpby9zZnhfdGVuc2lvbi53YXYnLFxuICBjcmFjazogJ2Fzc2V0cy9hdWRpby9zZnhfY3JhY2sud2F2JyxcbiAgdGFsbHk6ICdhc3NldHMvYXVkaW8vc2Z4X3RhbGx5LndhdicsXG59O1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxvYWRpbmdQcm9taXNlOiBQcm9taXNlPHZvaWQ+IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjI0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjU1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdjb21wcm9taXNlX2xpbmVfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGluZ1Byb21pc2UpIHtcbiAgICAgIHRoaXMubG9hZGluZ1Byb21pc2UgPSB0aGlzLm1nci5sb2FkKFRSQUNLUykudGhlbigoKSA9PiB7XG4gICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQgJiYgIXRoaXMubWdyLmlzTXV0ZWQoKSkge1xuICAgICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMjQsIGZhZGVNczogOTAwIH0pO1xuICAgICAgICB9XG4gICAgICB9KS5jYXRjaCgoKSA9PiB7XG4gICAgICAgIC8vIElnbm9yZSBhdWRpbyBsb2FkIGZhaWx1cmVzIGluIHJlc3RyaWN0ZWQgaGVhZGxlc3MgZW52aXJvbm1lbnRzXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubG9hZGVkICYmICF0aGlzLmJnbVN0YXJ0ZWQgJiYgIXRoaXMubWdyLmlzTXV0ZWQoKSkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjI0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFtdXRlZCAmJiB0aGlzLmxvYWRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMjQsIGZhZGVNczogNTAwIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdjbGljaycsIHsgdm9sdW1lOiAwLjQ1LCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUdhdmVsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdnYXZlbCcsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlQYXBlcigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tZ3IucGxheVNmeCgncGFwZXInLCB7IHZvbHVtZTogMC41IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlUZW5zaW9uKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCd0ZW5zaW9uJywgeyB2b2x1bWU6IDAuNDIgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNyYWNrKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdjcmFjaycsIHsgdm9sdW1lOiAwLjU1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlUYWxseSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tZ3IucGxheVNmeCgndGFsbHknLCB7IHZvbHVtZTogMC4zNSwgaml0dGVyOiAwLjA4IH0pO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lQXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4iLCAiaW1wb3J0IHR5cGUgeyBDcmlzaXNUdXJuIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgSU5JVElBTF9TVEFURSA9IHtcbiAgZnJlZVNlYXRzOiAyMiwgICAgLy8gMTEgRnJlZSBTdGF0ZXMgKDE4MTkpXG4gIHNsYXZlU2VhdHM6IDIyLCAgIC8vIDExIFNsYXZlIFN0YXRlcyAoMTgxOSlcbiAgdGVuc2lvbjogMjIsXG4gIHBhcnR5VW5pdHk6IDg4LFxuICBwYXJ0eUxhYmVsOiAnRXJhIG9mIEdvb2QgRmVlbGluZ3MnLFxufTtcblxuZXhwb3J0IGNvbnN0IENSSVNJU19UVVJOUzogQ3Jpc2lzVHVybltdID0gW1xuICB7XG4gICAgaWQ6ICdtaXNzb3VyaV8xODIwJyxcbiAgICB5ZWFyOiAxODIwLFxuICAgIHRpdGxlOiAnVGhlIE1pc3NvdXJpIENvbXByb21pc2UnLFxuICAgIHN1YnRpdGxlOiAnU2VuYXRlIERlYWRsb2NrIGF0IDExIEZyZWUgdnMuIDExIFNsYXZlIFN0YXRlcycsXG4gICAgZW50cnlGcmVlU2VhdHM6IDIyLFxuICAgIGVudHJ5U2xhdmVTZWF0czogMjIsXG4gICAgZm9jdXNSZWdpb25zOiBbJ21pc3NvdXJpJywgJ21haW5lJywgJ25lYnJhc2thJywgJ2thbnNhcyddLFxuICAgIGRpbGVtbWE6XG4gICAgICAnTWlzc291cmkgcGV0aXRpb25zIGZvciBzdGF0ZWhvb2QgYXMgYSBzbGF2ZSBzdGF0ZSwgdGhyZWF0ZW5pbmcgdG8gYnJlYWsgdGhlIDIyXHUyMDEzMjIgU2VuYXRlIGVxdWlsaWJyaXVtLiBNZWFud2hpbGUsIE1haW5lIHNlZWtzIHNlcGFyYXRpb24gZnJvbSBNYXNzYWNodXNldHRzIGFzIGEgZnJlZSBzdGF0ZS4nLFxuICAgIGJsb2NzOiBbXG4gICAgICB7IGJsb2M6ICdOb3J0aCcsIGNvbG9yOiAnZnJlZScsIHN0YW5jZTogJ09wcG9zZXMgZXh0ZW5kaW5nIHNsYXZlcnkgd2VzdCBvZiB0aGUgTWlzc2lzc2lwcGknIH0sXG4gICAgICB7IGJsb2M6ICdTb3V0aCcsIGNvbG9yOiAnc2xhdmUnLCBzdGFuY2U6ICdEZW1hbmRzIGVxdWFsIFNlbmF0ZSBwb3dlciAmIG5vIHN0YXRlaG9vZCBsaW1pdHMnIH0sXG4gICAgXSxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbW9fY29tcHJvbWlzZScsXG4gICAgICAgIGxhYmVsOiAnUGFzcyB0aGUgTWlzc291cmkgQ29tcHJvbWlzZScsXG4gICAgICAgIGlzSGlzdG9yaWNhbDogdHJ1ZSxcbiAgICAgICAgc3VtbWFyeTogJ0FkbWl0IE1pc3NvdXJpIChzbGF2ZSkgJiBNYWluZSAoZnJlZSk7IGJhbiBzbGF2ZXJ5IG5vcnRoIG9mIDM2XHUwMEIwMzBcXCcgTiBpbiBMb3Vpc2lhbmEgVGVycml0b3J5LicsXG4gICAgICAgIHRhZzogJ0hpc3RvcmljYWwgXHUwMEI3IEJhbGFuY2UgMjRcdTIwMTMyNCcsXG4gICAgICAgIGZyZWVTZWF0czogMjQsXG4gICAgICAgIHNsYXZlU2VhdHM6IDI0LFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDYsXG4gICAgICAgIHVuaXR5RGVsdGE6IC01LFxuICAgICAgICBsaW5lU3RhdHVzOiAnYWN0aXZlJyxcbiAgICAgICAgcGFydHlMYWJlbDogJ05hdGlvbmFsIFBhcnRpZXMgSW50YWN0JyxcbiAgICAgICAgcmVnaW9uVXBkYXRlczoge1xuICAgICAgICAgIG1pc3NvdXJpOiAnc2xhdmUnLFxuICAgICAgICAgIG1haW5lOiAnZnJlZScsXG4gICAgICAgICAgbmVicmFza2E6ICdmcmVlJyxcbiAgICAgICAgICBrYW5zYXM6ICdmcmVlJyxcbiAgICAgICAgICBtaW5uZXNvdGFfaW93YTogJ2ZyZWUnLFxuICAgICAgICAgIGluZGlhbl90ZXJyOiAnc2xhdmUnLFxuICAgICAgICB9LFxuICAgICAgICB2b3RlOiB7IHllYU5vcnRoOiAxNCwgbmF5Tm9ydGg6IDgsIHllYVNvdXRoOiAxOCwgbmF5U291dGg6IDQsIHBhc3NlZDogdHJ1ZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnU2VuYXRlIHBhcml0eSBob2xkcyBhdCAyNFx1MjAxMzI0LiBBIGNyaXNwIGdlb2dyYXBoaWMgYm91bmRhcnkgYXQgMzZcdTAwQjAzMFxcJyBOIGRlZnVzZXMgdGhlIGNyaXNpcyBmb3IgdGhyZWUgZGVjYWRlc1x1MjAxNHRob3VnaCBpdCBkcmF3cyBhIHBlcm1hbmVudCBzZWN0aW9uYWwgbGluZSBhY3Jvc3MgdGhlIG1hcC4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgICAnSW4gMTgyMCwgQ29uZ3Jlc3MgcGFpcmVkIE1pc3NvdXJpIGFuZCBNYWluZSBhbmQgZHJldyB0aGUgMzZcdTAwQjAzMFxcJyBsaW5lLiBUaG9tYXMgSmVmZmVyc29uIHdhcm5lZCB0aGUgZ2VvZ3JhcGhpYyBsaW5lIHdhcyBhIFwiZmlyZSBiZWxsIGluIHRoZSBuaWdodC5cIicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21vX3RhbGxtYWRnZScsXG4gICAgICAgIGxhYmVsOiAnRW5mb3JjZSBUYWxsbWFkZ2UgQW1lbmRtZW50JyxcbiAgICAgICAgaXNIaXN0b3JpY2FsOiBmYWxzZSxcbiAgICAgICAgc3VtbWFyeTogJ1JlcXVpcmUgZ3JhZHVhbCBlbWFuY2lwYXRpb24gaW4gTWlzc291cmkgYmVmb3JlIGFkbWlzc2lvbjsgYWRtaXQgTWFpbmUgYXMgYSBmcmVlIHN0YXRlLicsXG4gICAgICAgIHRhZzogJ0NvdW50ZXJmYWN0dWFsIFx1MDBCNyBGcmVlICs0JyxcbiAgICAgICAgZnJlZVNlYXRzOiAyNixcbiAgICAgICAgc2xhdmVTZWF0czogMjIsXG4gICAgICAgIHRlbnNpb25EZWx0YTogMjQsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0xOCxcbiAgICAgICAgbGluZVN0YXR1czogJ25vbmUnLFxuICAgICAgICBwYXJ0eUxhYmVsOiAnU2VjdGlvbmFsIFdhbGtvdXQgVGhyZWF0JyxcbiAgICAgICAgcmVnaW9uVXBkYXRlczoge1xuICAgICAgICAgIG1pc3NvdXJpOiAnZnJlZScsXG4gICAgICAgICAgbWFpbmU6ICdmcmVlJyxcbiAgICAgICAgICBuZWJyYXNrYTogJ2ZyZWUnLFxuICAgICAgICAgIGthbnNhczogJ2ZyZWUnLFxuICAgICAgICAgIG1pbm5lc290YV9pb3dhOiAnZnJlZScsXG4gICAgICAgIH0sXG4gICAgICAgIHZvdGU6IHsgeWVhTm9ydGg6IDIwLCBuYXlOb3J0aDogMiwgeWVhU291dGg6IDAsIG5heVNvdXRoOiAyMiwgcGFzc2VkOiBmYWxzZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnTm9ydGhlcm4gbGF3bWFrZXJzIGNoZWVyIHRoZSBhbnRpc2xhdmVyeSB2aWN0b3J5LCBidXQgU291dGhlcm4gc2VuYXRvcnMgc3RhbGwgbGVnaXNsYXRpb24gYW5kIHRocmVhdGVuIGRpc3VuaW9uIG92ZXIgbG9zaW5nIFNlbmF0ZSBwYXJpdHkuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICAgJ0hpc3RvcmljYWxseSwgdGhlIFRhbGxtYWRnZSBBbWVuZG1lbnQgcGFzc2VkIHRoZSBOb3J0aGVybi1kb21pbmF0ZWQgSG91c2UgaW4gMTgxOSBidXQgd2FzIGJsb2NrZWQgaW4gdGhlIGJhbGFuY2VkIFNlbmF0ZSwgZm9yY2luZyB0aGUgMTgyMCBjb21wcm9taXNlLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21vX3VucmVzdHJpY3RlZCcsXG4gICAgICAgIGxhYmVsOiAnQWRtaXQgTWlzc291cmkgV2l0aG91dCBSZXN0cmljdGlvbicsXG4gICAgICAgIGlzSGlzdG9yaWNhbDogZmFsc2UsXG4gICAgICAgIHN1bW1hcnk6ICdBZG1pdCBNaXNzb3VyaSBhcyBhIHNsYXZlIHN0YXRlIHdpdGggbm8gMzZcdTAwQjAzMFxcJyBib3VuZGFyeTsgZGVmZXIgTWFpbmVcXCdzIHBldGl0aW9uLicsXG4gICAgICAgIHRhZzogJ0NvdW50ZXJmYWN0dWFsIFx1MDBCNyBTbGF2ZSArMicsXG4gICAgICAgIGZyZWVTZWF0czogMjIsXG4gICAgICAgIHNsYXZlU2VhdHM6IDI0LFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDIwLFxuICAgICAgICB1bml0eURlbHRhOiAtMTQsXG4gICAgICAgIGxpbmVTdGF0dXM6ICdub25lJyxcbiAgICAgICAgcGFydHlMYWJlbDogJ05vcnRoZXJuIEJhY2tsYXNoJyxcbiAgICAgICAgcmVnaW9uVXBkYXRlczoge1xuICAgICAgICAgIG1pc3NvdXJpOiAnc2xhdmUnLFxuICAgICAgICAgIG1haW5lOiAndW5vcmdhbml6ZWQnLFxuICAgICAgICAgIGluZGlhbl90ZXJyOiAnc2xhdmUnLFxuICAgICAgICB9LFxuICAgICAgICB2b3RlOiB7IHllYU5vcnRoOiAzLCBuYXlOb3J0aDogMTksIHllYVNvdXRoOiAyMiwgbmF5U291dGg6IDAsIHBhc3NlZDogdHJ1ZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnU2xhdmUgc3RhdGVzIGdhaW4gYSAyNFx1MjAxMzIyIFNlbmF0ZSBlZGdlIHdpdGggbm8gbGltaXQgb24gd2VzdGVybiBleHBhbnNpb24sIHRyaWdnZXJpbmcgZmllcmNlIE5vcnRoZXJuIHByb3Rlc3RzIGFuZCBlYXJseSBhbnRpc2xhdmVyeSBvcmdhbml6aW5nLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgICAgICdIaXN0b3JpY2FsbHksIE5vcnRoZXJuIHJlc2lzdGFuY2UgbWFkZSB1bnJlc3RyaWN0ZWQgYWRtaXNzaW9uIGltcG9zc2libGUgd2l0aG91dCBwYWlyaW5nIE1haW5lIGFuZCBlc3RhYmxpc2hpbmcgdGhlIDM2XHUwMEIwMzBcXCcgYmFuLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAge1xuICAgIGlkOiAnY29tcHJvbWlzZV8xODUwJyxcbiAgICB5ZWFyOiAxODUwLFxuICAgIHRpdGxlOiAnVGhlIENvbXByb21pc2Ugb2YgMTg1MCcsXG4gICAgc3VidGl0bGU6ICdNZXhpY2FuIENlc3Npb24gJiBDYWxpZm9ybmlhIEdvbGQgUnVzaCcsXG4gICAgZXJhQnJpZGdlOiAnMTgzNlx1MjAxMzE4NDg6IFBhaXJlZCBhZG1pc3Npb25zIChBUi9NSSwgRkwvSUEsIFRYL1dJKSBrZXB0IHRoZSBTZW5hdGUgdGllZCBhdCAzMFx1MjAxMzMwLicsXG4gICAgZW50cnlGcmVlU2VhdHM6IDMwLFxuICAgIGVudHJ5U2xhdmVTZWF0czogMzAsXG4gICAgZW50cnlSZWdpb25VcGRhdGVzOiB7XG4gICAgICB0ZXhhczogJ3NsYXZlJyxcbiAgICAgIGNhbGlmb3JuaWE6ICd1bm9yZ2FuaXplZCcsXG4gICAgICB1dGFoOiAndW5vcmdhbml6ZWQnLFxuICAgICAgbmV3X21leGljbzogJ3Vub3JnYW5pemVkJyxcbiAgICAgIG9yZWdvbjogJ2ZyZWUnLFxuICAgICAgbWlubmVzb3RhX2lvd2E6ICdmcmVlJyxcbiAgICAgIGluZGlhbl90ZXJyOiAnc2xhdmUnLFxuICAgIH0sXG4gICAgZm9jdXNSZWdpb25zOiBbJ2NhbGlmb3JuaWEnLCAndXRhaCcsICduZXdfbWV4aWNvJywgJ3RleGFzJ10sXG4gICAgZGlsZW1tYTpcbiAgICAgICdBZnRlciB0aGUgTWV4aWNhbi1BbWVyaWNhbiBXYXIsIEdvbGQgUnVzaCBDYWxpZm9ybmlhIGFwcGxpZXMgYXMgYSBmcmVlIHN0YXRlXHUyMDE0YnJlYWtpbmcgdGhlIDMwXHUyMDEzMzAgU2VuYXRlIHRpZVx1MjAxNHdoaWxlIFV0YWggYW5kIE5ldyBNZXhpY28gYXdhaXQgdGVycml0b3JpYWwgb3JnYW5pemF0aW9uLicsXG4gICAgYmxvY3M6IFtcbiAgICAgIHsgYmxvYzogJ05vcnRoJywgY29sb3I6ICdmcmVlJywgc3RhbmNlOiAnQWRtaXQgQ2FsaWZvcm5pYSBmcmVlOyBiYW4gc2xhdmVyeSBpbiBNZXhpY2FuIENlc3Npb24nIH0sXG4gICAgICB7IGJsb2M6ICdTb3V0aCcsIGNvbG9yOiAnc2xhdmUnLCBzdGFuY2U6ICdGZWFycyBwZXJtYW5lbnQgU2VuYXRlIG1pbm9yaXR5OyBkZW1hbmRzIEZ1Z2l0aXZlIFNsYXZlIGxhdycgfSxcbiAgICBdLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21wXzE4NTBfaGlzdCcsXG4gICAgICAgIGxhYmVsOiAnUGFzcyB0aGUgQ29tcHJvbWlzZSBvZiAxODUwJyxcbiAgICAgICAgaXNIaXN0b3JpY2FsOiB0cnVlLFxuICAgICAgICBzdW1tYXJ5OiAnQ2FsaWZvcm5pYSBlbnRlcnMgZnJlZTsgVXRhaCAmIE5ldyBNZXhpY28gdXNlIFBvcHVsYXIgU292ZXJlaWdudHk7IGVuYWN0IHN0cmljdCBGdWdpdGl2ZSBTbGF2ZSBBY3QuJyxcbiAgICAgICAgdGFnOiAnSGlzdG9yaWNhbCBcdTAwQjcgRnJlZSAzMlx1MjAxMzMwJyxcbiAgICAgICAgZnJlZVNlYXRzOiAzMixcbiAgICAgICAgc2xhdmVTZWF0czogMzAsXG4gICAgICAgIHRlbnNpb25EZWx0YTogMTYsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0xNixcbiAgICAgICAgbGluZVN0YXR1czogJ2FjdGl2ZScsXG4gICAgICAgIHBhcnR5TGFiZWw6ICdXaGlnIFBhcnR5IFN0cmFpbmluZycsXG4gICAgICAgIHJlZ2lvblVwZGF0ZXM6IHtcbiAgICAgICAgICBjYWxpZm9ybmlhOiAnZnJlZScsXG4gICAgICAgICAgdXRhaDogJ3BvcHVsYXInLFxuICAgICAgICAgIG5ld19tZXhpY286ICdwb3B1bGFyJyxcbiAgICAgICAgfSxcbiAgICAgICAgdm90ZTogeyB5ZWFOb3J0aDogMTksIG5heU5vcnRoOiAxMSwgeWVhU291dGg6IDE3LCBuYXlTb3V0aDogMTMsIHBhc3NlZDogdHJ1ZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnRnJlZSBzdGF0ZXMgcGVybWFuZW50bHkgdGFrZSB0aGUgU2VuYXRlIGxlYWQgKDMyXHUyMDEzMzApLiBQb3B1bGFyIFNvdmVyZWlnbnR5IHJlcGxhY2VzIGdlb2dyYXBoaWMgbGluZXMgaW4gdGhlIFNvdXRod2VzdCwgd2hpbGUgdGhlIEZ1Z2l0aXZlIFNsYXZlIEFjdCBvdXRyYWdlcyB0aGUgTm9ydGguJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICAgJ1Bhc3NlZCBhcyBmaXZlIHNlcGFyYXRlIGJpbGxzIGluIDE4NTAsIHRoZSBjb21wcm9taXNlIGRlbGF5ZWQgc2VjZXNzaW9uIGJ5IGEgZGVjYWRlXHUyMDE0YnV0IHRoZSBGdWdpdGl2ZSBTbGF2ZSBBY3QgZGVlcGVuZWQgTm9ydGhlcm4gaG9zdGlsaXR5IGFuZCBiZWdhbiBjcmFja2luZyB0aGUgV2hpZyBQYXJ0eS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21wXzE4NTBfZXh0ZW5kJyxcbiAgICAgICAgbGFiZWw6ICdFeHRlbmQgMzZcdTAwQjAzMFxcJyB0byB0aGUgUGFjaWZpYycsXG4gICAgICAgIGlzSGlzdG9yaWNhbDogZmFsc2UsXG4gICAgICAgIHN1bW1hcnk6ICdEaXZpZGUgQ2FsaWZvcm5pYSBhdCAzNlx1MDBCMDMwXFwnIGludG8gRnJlZSBOb3J0aCAmIFNsYXZlIFNvdXRoOyBrZWVwIGdlb2dyYXBoaWMgbGluZSBpbnRhY3QuJyxcbiAgICAgICAgdGFnOiAnQ291bnRlcmZhY3R1YWwgXHUwMEI3IEJhbGFuY2UgMzJcdTIwMTMzMicsXG4gICAgICAgIGZyZWVTZWF0czogMzIsXG4gICAgICAgIHNsYXZlU2VhdHM6IDMyLFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDEwLFxuICAgICAgICB1bml0eURlbHRhOiAtOCxcbiAgICAgICAgbGluZVN0YXR1czogJ2V4dGVuZGVkJyxcbiAgICAgICAgcGFydHlMYWJlbDogJ0ZyYWdpbGUgR2VvZ3JhcGhpYyBUcnVjZScsXG4gICAgICAgIHJlZ2lvblVwZGF0ZXM6IHtcbiAgICAgICAgICBjYWxpZm9ybmlhOiAncG9wdWxhcicsXG4gICAgICAgICAgdXRhaDogJ2ZyZWUnLFxuICAgICAgICAgIG5ld19tZXhpY286ICdzbGF2ZScsXG4gICAgICAgIH0sXG4gICAgICAgIHZvdGU6IHsgeWVhTm9ydGg6IDExLCBuYXlOb3J0aDogMTksIHllYVNvdXRoOiAyNCwgbmF5U291dGg6IDYsIHBhc3NlZDogdHJ1ZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnRXh0ZW5kaW5nIDM2XHUwMEIwMzBcXCcgYnJpZWZseSBwcmVzZXJ2ZXMgU2VuYXRlIGVxdWlsaWJyaXVtLCBidXQgQ2FsaWZvcm5pYW5zIGZpZXJjZWx5IHJlamVjdCBzcGxpdHRpbmcgdGhlaXIgc3RhdGUgYW5kIE5vcnRoZXJuIHZvdGVycyBwcm90ZXN0IGV4cGFuZGluZyBzbGF2ZXJ5IHRvIHRoZSBQYWNpZmljLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgICAgICdTb3V0aGVybiBsZWFkZXJzIHByb3Bvc2VkIGV4dGVuZGluZyAzNlx1MDBCMDMwXFwnIHRvIHRoZSBjb2FzdCBpbiAxODUwLCBidXQgQ2FsaWZvcm5pYVxcJ3Mgb3duIGFudGlzbGF2ZXJ5IGNvbnN0aXR1dGlvbiBhbmQgTm9ydGhlcm4gdm90ZXMgZGVmZWF0ZWQgdGhlIHBsYW4uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29tcF8xODUwX3dpbG1vdCcsXG4gICAgICAgIGxhYmVsOiAnQWRvcHQgdGhlIFdpbG1vdCBQcm92aXNvJyxcbiAgICAgICAgaXNIaXN0b3JpY2FsOiBmYWxzZSxcbiAgICAgICAgc3VtbWFyeTogJ0JhbiBzbGF2ZXJ5IGFjcm9zcyBDYWxpZm9ybmlhLCBVdGFoLCBhbmQgTmV3IE1leGljbyB3aXRoIG5vIG5ldyBGdWdpdGl2ZSBTbGF2ZSBsYXcuJyxcbiAgICAgICAgdGFnOiAnQ291bnRlcmZhY3R1YWwgXHUwMEI3IEZyZWUgMzJcdTIwMTMzMCcsXG4gICAgICAgIGZyZWVTZWF0czogMzIsXG4gICAgICAgIHNsYXZlU2VhdHM6IDMwLFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDMwLFxuICAgICAgICB1bml0eURlbHRhOiAtMjYsXG4gICAgICAgIGxpbmVTdGF0dXM6ICdhY3RpdmUnLFxuICAgICAgICBwYXJ0eUxhYmVsOiAnU2VjZXNzaW9uIENvbnZlbnRpb25zIENhbGxlZCcsXG4gICAgICAgIHJlZ2lvblVwZGF0ZXM6IHtcbiAgICAgICAgICBjYWxpZm9ybmlhOiAnZnJlZScsXG4gICAgICAgICAgdXRhaDogJ2ZyZWUnLFxuICAgICAgICAgIG5ld19tZXhpY286ICdmcmVlJyxcbiAgICAgICAgfSxcbiAgICAgICAgdm90ZTogeyB5ZWFOb3J0aDogMjgsIG5heU5vcnRoOiAyLCB5ZWFTb3V0aDogMCwgbmF5U291dGg6IDMwLCBwYXNzZWQ6IGZhbHNlIH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdFdmVyeSBTb3V0aGVybiBzZW5hdG9yIHVuaXRlcyBhZ2FpbnN0IHRoZSBQcm92aXNvOyBmaXJlLWVhdGVycyBpbiBTb3V0aCBDYXJvbGluYSBhbmQgTWlzc2lzc2lwcGkgY2FsbCBlbWVyZ2VuY3kgY29udmVudGlvbnMgdGhyZWF0ZW5pbmcgaW1tZWRpYXRlIHNlY2Vzc2lvbi4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgICAnSGlzdG9yaWNhbGx5LCB0aGUgV2lsbW90IFByb3Zpc28gcmVwZWF0ZWRseSBwYXNzZWQgdGhlIEhvdXNlIGJ1dCBmYWlsZWQgaW4gdGhlIFNlbmF0ZVx1MjAxNHByb3ZpbmcgaG93IHZpdGFsIFNlbmF0ZSBiYWxhbmNlIHdhcyB0byB0aGUgU291dGguJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICB7XG4gICAgaWQ6ICdrYW5zYXNfbmVicmFza2FfMTg1NCcsXG4gICAgeWVhcjogMTg1NCxcbiAgICB0aXRsZTogJ1RoZSBLYW5zYXMtTmVicmFza2EgQWN0JyxcbiAgICBzdWJ0aXRsZTogJ1JlcGVhbGluZyB0aGUgMzZcdTAwQjAzMFxcJyBDb21wcm9taXNlIExpbmUnLFxuICAgIGVudHJ5RnJlZVNlYXRzOiAzMixcbiAgICBlbnRyeVNsYXZlU2VhdHM6IDMwLFxuICAgIGZvY3VzUmVnaW9uczogWydrYW5zYXMnLCAnbmVicmFza2EnXSxcbiAgICBkaWxlbW1hOlxuICAgICAgJ1RvIG9yZ2FuaXplIHRoZSBHcmVhdCBQbGFpbnMgZm9yIGEgdHJhbnNjb250aW5lbnRhbCByYWlscm9hZCwgU291dGhlcm4gc2VuYXRvcnMgZGVtYW5kIHJlcGVhbGluZyB0aGUgMTgyMCBNaXNzb3VyaSBDb21wcm9taXNlIGJhbiBub3J0aCBvZiAzNlx1MDBCMDMwXFwnLicsXG4gICAgYmxvY3M6IFtcbiAgICAgIHsgYmxvYzogJ05vcnRoJywgY29sb3I6ICdmcmVlJywgc3RhbmNlOiAnVmlld3MgMzZcdTAwQjAzMFxcJyBhcyBhIHNhY3JlZCBwbGVkZ2U7IGZ1cmlvdXMgYXQgcmVwZWFsJyB9LFxuICAgICAgeyBibG9jOiAnU291dGgnLCBjb2xvcjogJ3NsYXZlJywgc3RhbmNlOiAnV2FudHMgdGVycml0b3JpZXMgbm9ydGggb2YgMzZcdTAwQjAzMFxcJyBvcGVuIHRvIHNldHRsZXJzJyB9LFxuICAgIF0sXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2tuX3JlcGVhbCcsXG4gICAgICAgIGxhYmVsOiAnUmVwZWFsIDM2XHUwMEIwMzBcXCcgKFBvcHVsYXIgU292ZXJlaWdudHkpJyxcbiAgICAgICAgaXNIaXN0b3JpY2FsOiB0cnVlLFxuICAgICAgICBzdW1tYXJ5OiAnT3BlbiBLYW5zYXMgJiBOZWJyYXNrYSB0byBzZXR0bGVyIHZvdGVzLCBudWxsaWZ5aW5nIHRoZSAxODIwIGxpbmUuJyxcbiAgICAgICAgdGFnOiAnSGlzdG9yaWNhbCBcdTAwQjcgQmxlZWRpbmcgS2Fuc2FzJyxcbiAgICAgICAgZnJlZVNlYXRzOiAzMixcbiAgICAgICAgc2xhdmVTZWF0czogMzAsXG4gICAgICAgIHRlbnNpb25EZWx0YTogMjQsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0yOCxcbiAgICAgICAgbGluZVN0YXR1czogJ3JlcGVhbGVkJyxcbiAgICAgICAgcGFydHlMYWJlbDogJ1doaWdzIENvbGxhcHNlIFx1MDBCNyBHT1AgQm9ybicsXG4gICAgICAgIHJlZ2lvblVwZGF0ZXM6IHtcbiAgICAgICAgICBrYW5zYXM6ICdwb3B1bGFyJyxcbiAgICAgICAgICBuZWJyYXNrYTogJ3BvcHVsYXInLFxuICAgICAgICB9LFxuICAgICAgICBibGVlZGluZ0thbnNhczogdHJ1ZSxcbiAgICAgICAgdm90ZTogeyB5ZWFOb3J0aDogMTQsIG5heU5vcnRoOiAxOCwgeWVhU291dGg6IDIzLCBuYXlTb3V0aDogNywgcGFzc2VkOiB0cnVlIH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdUaGUgMzZcdTAwQjAzMFxcJyBsaW5lIHNoYXR0ZXJzLiBQcm8tc2xhdmVyeSBhbmQgYW50aXNsYXZlcnkgbWlsaXRpYXMgcG91ciBpbnRvIEthbnNhcyAoXCJCbGVlZGluZyBLYW5zYXNcIikuIFRoZSBXaGlnIFBhcnR5IGNvbGxhcHNlcywgYW5kIHRoZSBuZXcgUmVwdWJsaWNhbiBQYXJ0eSByaXNlcyBpbiB0aGUgTm9ydGguJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICAgJ1Bhc3NlZCBpbiAxODU0IHVuZGVyIFN0ZXBoZW4gRG91Z2xhcywgdGhlIEthbnNhcy1OZWJyYXNrYSBBY3QgZGVzdHJveWVkIHRoZSB0d28tcGFydHkgbmF0aW9uYWwgc3lzdGVtIGFuZCB0cmlnZ2VyZWQgYXJtZWQgY29uZmxpY3QgaW4gQmxlZWRpbmcgS2Fuc2FzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2tuX3VwaG9sZCcsXG4gICAgICAgIGxhYmVsOiAnVXBob2xkIHRoZSAzNlx1MDBCMDMwXFwnIExpbmUnLFxuICAgICAgICBpc0hpc3RvcmljYWw6IGZhbHNlLFxuICAgICAgICBzdW1tYXJ5OiAnT3JnYW5pemUgS2Fuc2FzICYgTmVicmFza2EgYXMgZnJlZSB0ZXJyaXRvcmllcyBob25vcmluZyB0aGUgMTgyMCBNaXNzb3VyaSBDb21wcm9taXNlLicsXG4gICAgICAgIHRhZzogJ0NvdW50ZXJmYWN0dWFsIFx1MDBCNyBMaW5lIEludGFjdCcsXG4gICAgICAgIGZyZWVTZWF0czogMzIsXG4gICAgICAgIHNsYXZlU2VhdHM6IDMwLFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDEyLFxuICAgICAgICB1bml0eURlbHRhOiAtMTIsXG4gICAgICAgIGxpbmVTdGF0dXM6ICdhY3RpdmUnLFxuICAgICAgICBwYXJ0eUxhYmVsOiAnU2VuYXRlIFJhaWxyb2FkIERlYWRsb2NrJyxcbiAgICAgICAgcmVnaW9uVXBkYXRlczoge1xuICAgICAgICAgIGthbnNhczogJ2ZyZWUnLFxuICAgICAgICAgIG5lYnJhc2thOiAnZnJlZScsXG4gICAgICAgIH0sXG4gICAgICAgIGJsZWVkaW5nS2Fuc2FzOiBmYWxzZSxcbiAgICAgICAgdm90ZTogeyB5ZWFOb3J0aDogMjYsIG5heU5vcnRoOiA2LCB5ZWFTb3V0aDogMiwgbmF5U291dGg6IDI4LCBwYXNzZWQ6IGZhbHNlIH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdIb25vcmluZyAzNlx1MDBCMDMwXFwnIGF2b2lkcyBhcm1lZCB2aW9sZW5jZSBpbiBLYW5zYXMgZm9yIG5vdywgYnV0IFNvdXRoZXJuIHNlbmF0b3JzIGJsb2NrIHRoZSBub3J0aGVybiByYWlscm9hZCBiaWxsIGFuZCB3YXJuIHRoZXkgd2lsbCBuZXZlciByYXRpZnkgbmV3IGZyZWUgdGVycml0b3JpZXMuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICAgJ0hpc3RvcmljYWxseSwgU291dGhlcm4gc2VuYXRvcnMgcmVmdXNlZCB0byB2b3RlIGZvciBvcmdhbml6aW5nIE5lYnJhc2thIHVubGVzcyB0aGUgMzZcdTAwQjAzMFxcJyByZXN0cmljdGlvbiB3YXMgZXhwbGljaXRseSByZXBlYWxlZC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdrbl9zcGxpdCcsXG4gICAgICAgIGxhYmVsOiAnU3BsaXQgUHJvcG9zYWwgKE5lYnJhc2thIEZyZWUsIEthbnNhcyBWb3RlKScsXG4gICAgICAgIGlzSGlzdG9yaWNhbDogZmFsc2UsXG4gICAgICAgIHN1bW1hcnk6ICdLZWVwIDM2XHUwMEIwMzBcXCcgaW4gTmVicmFza2EsIGJ1dCBob2xkIGEgZmVkZXJhbGx5IHN1cGVydmlzZWQgcmVmZXJlbmR1bSBpbiBLYW5zYXMuJyxcbiAgICAgICAgdGFnOiAnQ291bnRlcmZhY3R1YWwgXHUwMEI3IENvbnRlc3RlZCBLUycsXG4gICAgICAgIGZyZWVTZWF0czogMzIsXG4gICAgICAgIHNsYXZlU2VhdHM6IDMwLFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDE4LFxuICAgICAgICB1bml0eURlbHRhOiAtMTgsXG4gICAgICAgIGxpbmVTdGF0dXM6ICdyZXBlYWxlZCcsXG4gICAgICAgIHBhcnR5TGFiZWw6ICdSZWdpb25hbCBCbG9jcyBIYXJkZW5pbmcnLFxuICAgICAgICByZWdpb25VcGRhdGVzOiB7XG4gICAgICAgICAga2Fuc2FzOiAncG9wdWxhcicsXG4gICAgICAgICAgbmVicmFza2E6ICdmcmVlJyxcbiAgICAgICAgfSxcbiAgICAgICAgYmxlZWRpbmdLYW5zYXM6IHRydWUsXG4gICAgICAgIHZvdGU6IHsgeWVhTm9ydGg6IDE2LCBuYXlOb3J0aDogMTYsIHllYVNvdXRoOiAxOCwgbmF5U291dGg6IDEyLCBwYXNzZWQ6IHRydWUgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0JvcmRlciBydWZmaWFucyBhbmQgRnJlZS1Tb2lsZXJzIHN0aWxsIGZsb29kIEthbnNhcyBhaGVhZCBvZiB0aGUgdm90ZSwgdHVybmluZyB0aGUgdGVycml0b3J5IGludG8gYSBiYXR0bGVncm91bmQgd2hpbGUgZXJvZGluZyB0cnVzdCBpbiBmZWRlcmFsIGNvbXByb21pc2VzLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgICAgICdJbiByZWFsaXR5LCBsYXdtYWtlcnMgYWxyZWFkeSBleHBlY3RlZCBOZWJyYXNrYSB0byBiZSBmcmVlIGFuZCBLYW5zYXMgdG8gYmUgdGhlIGZsYXNocG9pbnRcdTIwMTR3aGljaCBpcyB3aHkgdmlvbGVuY2UgY29uY2VudHJhdGVkIGluIEthbnNhcy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIHtcbiAgICBpZDogJ2RyZWRfc2NvdHRfMTg1NycsXG4gICAgeWVhcjogMTg1NyxcbiAgICB0aXRsZTogJ1RoZSBEcmVkIFNjb3R0IFJ1bGluZycsXG4gICAgc3VidGl0bGU6ICdTdXByZW1lIENvdXJ0IFN0cmlrZXMgRG93biBUZXJyaXRvcmlhbCBCYW5zJyxcbiAgICBlcmFCcmlkZ2U6ICcxODU4XHUyMDEzMTg1OTogTWlubmVzb3RhICYgT3JlZ29uIG1vdmUgdG93YXJkIGZyZWUgc3RhdGVob29kLCB3aWRlbmluZyB0aGUgU2VuYXRlIGdhcCB0byAzNlx1MjAxMzMwLicsXG4gICAgZW50cnlGcmVlU2VhdHM6IDM2LFxuICAgIGVudHJ5U2xhdmVTZWF0czogMzAsXG4gICAgZW50cnlSZWdpb25VcGRhdGVzOiB7XG4gICAgICBtaW5uZXNvdGFfaW93YTogJ2ZyZWUnLFxuICAgICAgb3JlZ29uOiAnZnJlZScsXG4gICAgfSxcbiAgICBmb2N1c1JlZ2lvbnM6IFsna2Fuc2FzJywgJ25lYnJhc2thJywgJ3V0YWgnLCAnbmV3X21leGljbycsICdtaXNzb3VyaSddLFxuICAgIGRpbGVtbWE6XG4gICAgICAnSW4gRHJlZCBTY290dCB2LiBTYW5kZm9yZCwgdGhlIFN1cHJlbWUgQ291cnQgcnVsZXMgdGhhdCBDb25ncmVzcyBoYXMgbm8gY29uc3RpdHV0aW9uYWwgcG93ZXIgdG8gYmFuIHNsYXZlcnkgaW4gYW55IGZlZGVyYWwgdGVycml0b3J5XHUyMDE0aW52YWxpZGF0aW5nIDM2XHUwMEIwMzBcXCcgZXZlcnl3aGVyZS4nLFxuICAgIGJsb2NzOiBbXG4gICAgICB7IGJsb2M6ICdSZXB1YmxpY2FucycsIGNvbG9yOiAnZnJlZScsIHN0YW5jZTogJ0NvbmRlbW4gcnVsaW5nIGFzIGEgY29uc3BpcmFjeSB0byBuYXRpb25hbGl6ZSBzbGF2ZXJ5JyB9LFxuICAgICAgeyBibG9jOiAnUy4gRGVtb2NyYXRzJywgY29sb3I6ICdzbGF2ZScsIHN0YW5jZTogJ0RlbWFuZCBmZWRlcmFsIHNsYXZlIGNvZGUgcHJvdGVjdGluZyBzbGF2ZXJ5IGluIGFsbCB0ZXJyaXRvcmllcycgfSxcbiAgICAgIHsgYmxvYzogJ04uIERlbW9jcmF0cycsIGNvbG9yOiAnY29udGVzdGVkJywgc3RhbmNlOiAnQ2F1Z2h0IGJldHdlZW4gU3VwcmVtZSBDb3VydCAmIFBvcHVsYXIgU292ZXJlaWdudHknIH0sXG4gICAgXSxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZHNfZW5mb3JjZScsXG4gICAgICAgIGxhYmVsOiAnRW5mb3JjZSBEcmVkIFNjb3R0ICYgQmFjayBMZWNvbXB0b24nLFxuICAgICAgICBpc0hpc3RvcmljYWw6IHRydWUsXG4gICAgICAgIHN1bW1hcnk6ICdPcGVuIGV2ZXJ5IGZlZGVyYWwgdGVycml0b3J5IHRvIHNsYXZlcnkgYW5kIHB1c2ggcHJvLXNsYXZlcnkgS2Fuc2FzIGFkbWlzc2lvbi4nLFxuICAgICAgICB0YWc6ICdIaXN0b3JpY2FsIFx1MDBCNyBEZW1vY3JhdHMgU3BsaXQnLFxuICAgICAgICBmcmVlU2VhdHM6IDM2LFxuICAgICAgICBzbGF2ZVNlYXRzOiAzMCxcbiAgICAgICAgdGVuc2lvbkRlbHRhOiAyMixcbiAgICAgICAgdW5pdHlEZWx0YTogLTI0LFxuICAgICAgICBsaW5lU3RhdHVzOiAnc3RydWNrX2Rvd24nLFxuICAgICAgICBwYXJ0eUxhYmVsOiAnRGVtb2NyYXRpYyBQYXJ0eSBTcGxpdHRpbmcnLFxuICAgICAgICByZWdpb25VcGRhdGVzOiB7XG4gICAgICAgICAga2Fuc2FzOiAncG9wdWxhcicsXG4gICAgICAgICAgbmVicmFza2E6ICdwb3B1bGFyJyxcbiAgICAgICAgICB1dGFoOiAncG9wdWxhcicsXG4gICAgICAgICAgbmV3X21leGljbzogJ3BvcHVsYXInLFxuICAgICAgICB9LFxuICAgICAgICBibGVlZGluZ0thbnNhczogdHJ1ZSxcbiAgICAgICAgZHJlZFNjb3R0UmlwcGxlOiB0cnVlLFxuICAgICAgICB2b3RlOiB7IHllYU5vcnRoOiA2LCBuYXlOb3J0aDogMzAsIHllYVNvdXRoOiAyNywgbmF5U291dGg6IDMsIHBhc3NlZDogdHJ1ZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnV2l0aCBjb25ncmVzc2lvbmFsIGJhbnMgZGVjbGFyZWQgdW5jb25zdGl0dXRpb25hbCwgZXZlbiBQb3B1bGFyIFNvdmVyZWlnbnR5IGlzIHVuZGVybWluZWQuIE5vcnRoZXJuIERlbW9jcmF0cyByZXZvbHQgYWdhaW5zdCB0aGUgcHJvLXNsYXZlcnkgTGVjb21wdG9uIENvbnN0aXR1dGlvbiwgc2hhdHRlcmluZyB0aGUgbGFzdCBuYXRpb25hbCBwYXJ0eS4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgICAnQ2hpZWYgSnVzdGljZSBUYW5leVxcJ3MgMTg1NyBydWxpbmcgZGVjbGFyZWQgdGhlIE1pc3NvdXJpIENvbXByb21pc2UgdW5jb25zdGl0dXRpb25hbCBhbmQgY29udmluY2VkIG1pbGxpb25zIG9mIE5vcnRoZXJuZXJzIHRoYXQgc2xhdmVyeSBjb3VsZCBub3QgYmUgY29udGFpbmVkIGJ5IGNvbXByb21pc2UuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZHNfZnJlZXBvcnQnLFxuICAgICAgICBsYWJlbDogJ0JhY2sgdGhlIEZyZWVwb3J0IERvY3RyaW5lJyxcbiAgICAgICAgaXNIaXN0b3JpY2FsOiBmYWxzZSxcbiAgICAgICAgc3VtbWFyeTogJ0FjY2VwdCBEcmVkIFNjb3R0IGluIHByaW5jaXBsZSwgYnV0IGxldCB0ZXJyaXRvcmlhbCBsZWdpc2xhdHVyZXMgd2l0aGhvbGQgbG9jYWwgZW5mb3JjZW1lbnQuJyxcbiAgICAgICAgdGFnOiAnQ291bnRlcmZhY3R1YWwgXHUwMEI3IERlZXAgU291dGggUmV2b2x0JyxcbiAgICAgICAgZnJlZVNlYXRzOiAzNixcbiAgICAgICAgc2xhdmVTZWF0czogMzAsXG4gICAgICAgIHRlbnNpb25EZWx0YTogMTYsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0yMCxcbiAgICAgICAgbGluZVN0YXR1czogJ3N0cnVja19kb3duJyxcbiAgICAgICAgcGFydHlMYWJlbDogJ05vcnRoXHUyMDEzU291dGggRGVtb2NyYXQgUmlmdCcsXG4gICAgICAgIHJlZ2lvblVwZGF0ZXM6IHtcbiAgICAgICAgICBrYW5zYXM6ICdwb3B1bGFyJyxcbiAgICAgICAgICBuZWJyYXNrYTogJ2ZyZWUnLFxuICAgICAgICAgIHV0YWg6ICdwb3B1bGFyJyxcbiAgICAgICAgICBuZXdfbWV4aWNvOiAncG9wdWxhcicsXG4gICAgICAgIH0sXG4gICAgICAgIGRyZWRTY290dFJpcHBsZTogdHJ1ZSxcbiAgICAgICAgdm90ZTogeyB5ZWFOb3J0aDogMTUsIG5heU5vcnRoOiAyMSwgeWVhU291dGg6IDUsIG5heVNvdXRoOiAyNSwgcGFzc2VkOiBmYWxzZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnU291dGhlcm4gRGVtb2NyYXRzIHZpZXcgbG9jYWwgbm9uLWVuZm9yY2VtZW50IGFzIGJldHJheWFsIGFuZCB2b3cgbmV2ZXIgdG8gc3VwcG9ydCBhIE5vcnRoZXJuIERlbW9jcmF0IGZvciBQcmVzaWRlbnQsIHdoaWxlIFJlcHVibGljYW5zIHJlamVjdCBpdCBhcyB0b28gd2Vhay4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgICAnU3RlcGhlbiBEb3VnbGFzIGFydGljdWxhdGVkIHRoZSBGcmVlcG9ydCBEb2N0cmluZSBpbiB0aGUgMTg1OCBMaW5jb2xuXHUyMDEzRG91Z2xhcyBkZWJhdGVzLCBjb3N0aW5nIGhpbSBTb3V0aGVybiBEZW1vY3JhdGljIHN1cHBvcnQgaW4gMTg2MC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkc19jaGFsbGVuZ2UnLFxuICAgICAgICBsYWJlbDogJ0NvbmdyZXNzaW9uYWwgRnJlZS1Tb2lsIERlZmlhbmNlJyxcbiAgICAgICAgaXNIaXN0b3JpY2FsOiBmYWxzZSxcbiAgICAgICAgc3VtbWFyeTogJ1Bhc3MgYSBTZW5hdGUgcmVzb2x1dGlvbiByZWplY3RpbmcgRHJlZCBTY290dCBhbmQgcmVhZmZpcm1pbmcgY29uZ3Jlc3Npb25hbCB0ZXJyaXRvcmlhbCBiYW5zLicsXG4gICAgICAgIHRhZzogJ0NvdW50ZXJmYWN0dWFsIFx1MDBCNyBDb25zdGl0dXRpb25hbCBDcmlzaXMnLFxuICAgICAgICBmcmVlU2VhdHM6IDM2LFxuICAgICAgICBzbGF2ZVNlYXRzOiAzMCxcbiAgICAgICAgdGVuc2lvbkRlbHRhOiAyNCxcbiAgICAgICAgdW5pdHlEZWx0YTogLTIyLFxuICAgICAgICBsaW5lU3RhdHVzOiAnc3RydWNrX2Rvd24nLFxuICAgICAgICBwYXJ0eUxhYmVsOiAnQ29uc3RpdHV0aW9uYWwgRGVhZGxvY2snLFxuICAgICAgICByZWdpb25VcGRhdGVzOiB7XG4gICAgICAgICAga2Fuc2FzOiAnZnJlZScsXG4gICAgICAgICAgbmVicmFza2E6ICdmcmVlJyxcbiAgICAgICAgICB1dGFoOiAncG9wdWxhcicsXG4gICAgICAgICAgbmV3X21leGljbzogJ3BvcHVsYXInLFxuICAgICAgICB9LFxuICAgICAgICBkcmVkU2NvdHRSaXBwbGU6IHRydWUsXG4gICAgICAgIHZvdGU6IHsgeWVhTm9ydGg6IDMwLCBuYXlOb3J0aDogNiwgeWVhU291dGg6IDAsIG5heVNvdXRoOiAzMCwgcGFzc2VkOiBmYWxzZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnT3BlbiBkZWZpYW5jZSBvZiB0aGUgU3VwcmVtZSBDb3VydCBpZ25pdGVzIGEgY29uc3RpdHV0aW9uYWwgY3Jpc2lzLiBEZWVwIFNvdXRoIGxlZ2lzbGF0dXJlcyBkZWNsYXJlIHRoYXQgYSBSZXB1YmxpY2FuIHZpY3RvcnkgaW4gMTg2MCB3aWxsIG1lYW4gaW1tZWRpYXRlIHNlY2Vzc2lvbi4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgICAnUmVwdWJsaWNhbnMgdm93ZWQgdG8gcmV2ZXJzZSBEcmVkIFNjb3R0IHRocm91Z2ggZnV0dXJlIGNvdXJ0IGFwcG9pbnRtZW50c1x1MjAxNGFsYXJtaW5nIFNvdXRoZXJuIGxlYWRlcnMgd2hvIHNhdyB0aGVpciBTZW5hdGUgYW5kIGp1ZGljaWFsIHNhZmVndWFyZHMgc2xpcHBpbmcgYXdheS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIHtcbiAgICBpZDogJ2VsZWN0aW9uXzE4NjAnLFxuICAgIHllYXI6IDE4NjAsXG4gICAgdGl0bGU6ICdUaGUgRm91ci1XYXkgMTg2MCBFbGVjdGlvbicsXG4gICAgc3VidGl0bGU6ICdDb2xsYXBzZSBvZiBOYXRpb25hbCBQb2xpdGljYWwgUGFydGllcycsXG4gICAgZW50cnlGcmVlU2VhdHM6IDM2LFxuICAgIGVudHJ5U2xhdmVTZWF0czogMzAsXG4gICAgZm9jdXNSZWdpb25zOiBbJ25vcnRoZWFzdCcsICdvbGRfbm9ydGh3ZXN0JywgJ2JvcmRlcl9zb3V0aCcsICdkZWVwX3NvdXRoJywgJ21pc3NvdXJpJywgJ2NhbGlmb3JuaWEnXSxcbiAgICBkaWxlbW1hOlxuICAgICAgJ1dpdGggMzYgRnJlZSB2cy4gMzAgU2xhdmUgU2VuYXRlIHNlYXRzIGFuZCBuYXRpb25hbCBwYXJ0aWVzIGJyb2tlbiBpbnRvIHJlZ2lvbmFsIGJsb2NzLCBmb3VyIHByZXNpZGVudGlhbCB0aWNrZXRzIGRpdmlkZSB0aGUgZWxlY3RvcmF0ZSBhbG9uZyBzdGFyayBnZW9ncmFwaGljIGxpbmVzLicsXG4gICAgYmxvY3M6IFtcbiAgICAgIHsgYmxvYzogJ1JlcHVibGljYW5zJywgY29sb3I6ICdmcmVlJywgc3RhbmNlOiAnTm8gc2xhdmVyeSBleHBhbnNpb24gaW4gdGVycml0b3JpZXMgKE5vcnRoKScgfSxcbiAgICAgIHsgYmxvYzogJ1MuIERlbW9jcmF0cycsIGNvbG9yOiAnc2xhdmUnLCBzdGFuY2U6ICdGZWRlcmFsIHNsYXZlIHByb3RlY3Rpb24gaW4gdGVycml0b3JpZXMgKERlZXAgU291dGgpJyB9LFxuICAgICAgeyBibG9jOiAnQ29uc3QuIFVuaW9uICYgTi4gRGVtJywgY29sb3I6ICdjb250ZXN0ZWQnLCBzdGFuY2U6ICdQcmVzZXJ2ZSBVbmlvbiAvIFBvcHVsYXIgU292ZXJlaWdudHkgKEJvcmRlciknIH0sXG4gICAgXSxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZWxlY18xODYwX2hpc3QnLFxuICAgICAgICBsYWJlbDogJ1NpbXVsYXRlIHRoZSBGb3VyLVdheSAxODYwIFZvdGUnLFxuICAgICAgICBpc0hpc3RvcmljYWw6IHRydWUsXG4gICAgICAgIHN1bW1hcnk6ICdSZXB1YmxpY2FucyBzd2VlcCB0aGUgTm9ydGg7IFNvdXRoZXJuIERlbW9jcmF0cyB0YWtlIHRoZSBEZWVwIFNvdXRoOyBDb25zdGl0dXRpb25hbCBVbmlvbiB0YWtlcyB0aGUgQm9yZGVyLicsXG4gICAgICAgIHRhZzogJ0hpc3RvcmljYWwgXHUwMEI3IDQtV2F5IFNwbGl0JyxcbiAgICAgICAgZnJlZVNlYXRzOiAzNixcbiAgICAgICAgc2xhdmVTZWF0czogMzAsXG4gICAgICAgIHRlbnNpb25EZWx0YTogMjQsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0zMCxcbiAgICAgICAgbGluZVN0YXR1czogJ3N0cnVja19kb3duJyxcbiAgICAgICAgcGFydHlMYWJlbDogJzQtV2F5IFJlZ2lvbmFsIEZyYWN0dXJlJyxcbiAgICAgICAgcmVnaW9uVXBkYXRlczoge1xuICAgICAgICAgIG5vcnRoZWFzdDogJ3JlcF8xODYwJyxcbiAgICAgICAgICBtYWluZTogJ3JlcF8xODYwJyxcbiAgICAgICAgICBvbGRfbm9ydGh3ZXN0OiAncmVwXzE4NjAnLFxuICAgICAgICAgIG1pbm5lc290YV9pb3dhOiAncmVwXzE4NjAnLFxuICAgICAgICAgIGNhbGlmb3JuaWE6ICdyZXBfMTg2MCcsXG4gICAgICAgICAgb3JlZ29uOiAncmVwXzE4NjAnLFxuICAgICAgICAgIGRlZXBfc291dGg6ICdzZGVtXzE4NjAnLFxuICAgICAgICAgIHRleGFzOiAnc2RlbV8xODYwJyxcbiAgICAgICAgICBpbmRpYW5fdGVycjogJ3NkZW1fMTg2MCcsXG4gICAgICAgICAgYm9yZGVyX3NvdXRoOiAnY3VfMTg2MCcsXG4gICAgICAgICAgbWlzc291cmk6ICduZGVtXzE4NjAnLFxuICAgICAgICB9LFxuICAgICAgICB2b3RlOiB7IHllYU5vcnRoOiAzMywgbmF5Tm9ydGg6IDMsIHllYVNvdXRoOiAwLCBuYXlTb3V0aDogMzAsIHBhc3NlZDogdHJ1ZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnVGhlIFJlcHVibGljYW4gdGlja2V0IHdpbnMgdGhlIHByZXNpZGVuY3kgd2l0aCAxODAgZWxlY3RvcmFsIHZvdGVzXHUyMDE0YWxsIGZyb20gRnJlZSBTdGF0ZXNcdTIwMTR3aGlsZSB0aGUgZGl2aWRlZCBvcHBvc2l0aW9uIHNwbGl0cyB0aGUgcmVtYWluaW5nIHN0YXRlcyBpbnRvIHRocmVlIHJlZ2lvbmFsIGJsb2NzLiBTZWNlc3Npb24gYmVnaW5zIHdpdGhpbiB3ZWVrcy4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgICAnSW4gMTg2MCwgQWJyYWhhbSBMaW5jb2xuIHdvbiB0aGUgcHJlc2lkZW5jeSB3aXRob3V0IGFwcGVhcmluZyBvbiBtb3N0IFNvdXRoZXJuIGJhbGxvdHMuIFdpdGggYm90aCBTZW5hdGUgcGFyaXR5IGFuZCBuYXRpb25hbCBwYXJ0aWVzIGdvbmUsIFNvdXRoIENhcm9saW5hIHNlY2VkZWQgaW4gRGVjZW1iZXIgMTg2MC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdlbGVjXzE4NjBfY3JpdHRlbmRlbicsXG4gICAgICAgIGxhYmVsOiAnUHJvcG9zZSBDcml0dGVuZGVuIENvbXByb21pc2UnLFxuICAgICAgICBpc0hpc3RvcmljYWw6IGZhbHNlLFxuICAgICAgICBzdW1tYXJ5OiAnRHJhZnQgY29uc3RpdHV0aW9uYWwgYW1lbmRtZW50cyBwZXJtYW5lbnRseSByZXN0b3JpbmcgMzZcdTAwQjAzMFxcJyB0byB0aGUgUGFjaWZpYy4nLFxuICAgICAgICB0YWc6ICdDb3VudGVyZmFjdHVhbCBcdTAwQjcgUmVqZWN0ZWQgQ29tcHJvbWlzZScsXG4gICAgICAgIGZyZWVTZWF0czogMzYsXG4gICAgICAgIHNsYXZlU2VhdHM6IDMwLFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDE0LFxuICAgICAgICB1bml0eURlbHRhOiAtMTIsXG4gICAgICAgIGxpbmVTdGF0dXM6ICdyZXBlYWxlZCcsXG4gICAgICAgIHBhcnR5TGFiZWw6ICdDb21wcm9taXNlIFJlamVjdGVkJyxcbiAgICAgICAgcmVnaW9uVXBkYXRlczoge1xuICAgICAgICAgIG5vcnRoZWFzdDogJ3JlcF8xODYwJyxcbiAgICAgICAgICBtYWluZTogJ3JlcF8xODYwJyxcbiAgICAgICAgICBvbGRfbm9ydGh3ZXN0OiAncmVwXzE4NjAnLFxuICAgICAgICAgIG1pbm5lc290YV9pb3dhOiAncmVwXzE4NjAnLFxuICAgICAgICAgIGNhbGlmb3JuaWE6ICdyZXBfMTg2MCcsXG4gICAgICAgICAgb3JlZ29uOiAncmVwXzE4NjAnLFxuICAgICAgICAgIGRlZXBfc291dGg6ICdzZGVtXzE4NjAnLFxuICAgICAgICAgIHRleGFzOiAnc2RlbV8xODYwJyxcbiAgICAgICAgICBib3JkZXJfc291dGg6ICdjdV8xODYwJyxcbiAgICAgICAgICBtaXNzb3VyaTogJ25kZW1fMTg2MCcsXG4gICAgICAgIH0sXG4gICAgICAgIHZvdGU6IHsgeWVhTm9ydGg6IDgsIG5heU5vcnRoOiAyOCwgeWVhU291dGg6IDE4LCBuYXlTb3V0aDogMTIsIHBhc3NlZDogZmFsc2UgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0FudGlzbGF2ZXJ5IFJlcHVibGljYW5zIHJlZnVzZSB0byBlbnNocmluZSBzbGF2ZXJ5XFwncyBleHBhbnNpb24gaW4gdGhlIENvbnN0aXR1dGlvbiwgYW5kIERlZXAgU291dGggc3RhdGVzIHJlamVjdCBoYWxmLW1lYXN1cmVzLiBDb21wcm9taXNlIGlzIG5vIGxvbmdlciBwb2xpdGljYWxseSB2aWFibGUuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICAgJ0hpc3RvcmljYWxseSwgU2VuYXRvciBKb2huIENyaXR0ZW5kZW4gcHJvcG9zZWQgcmVzdG9yaW5nIDM2XHUwMEIwMzBcXCcgaW4gRGVjZW1iZXIgMTg2MCwgYnV0IGl0IGZhaWxlZCBpbiBDb25ncmVzcyBiZWNhdXNlIG5laXRoZXIgc2VjdGlvbiBjb3VsZCBhY2NlcHQgdGhlIG90aGVyXFwncyByZWQgbGluZXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZWxlY18xODYwX2Z1c2lvbicsXG4gICAgICAgIGxhYmVsOiAnTW9kZXJhdGUgVW5pb25pc3QgRnVzaW9uIFRpY2tldCcsXG4gICAgICAgIGlzSGlzdG9yaWNhbDogZmFsc2UsXG4gICAgICAgIHN1bW1hcnk6ICdVbml0ZSBOb3J0aGVybiBEZW1vY3JhdHMgYW5kIENvbnN0aXR1dGlvbmFsIFVuaW9uaXN0cyBiZWhpbmQgYSBzaW5nbGUgY29tcHJvbWlzZSB0aWNrZXQuJyxcbiAgICAgICAgdGFnOiAnQ291bnRlcmZhY3R1YWwgXHUwMEI3IERlbGF5ZWQgUnVwdHVyZScsXG4gICAgICAgIGZyZWVTZWF0czogMzYsXG4gICAgICAgIHNsYXZlU2VhdHM6IDMwLFxuICAgICAgICB0ZW5zaW9uRGVsdGE6IDEwLFxuICAgICAgICB1bml0eURlbHRhOiAtOCxcbiAgICAgICAgbGluZVN0YXR1czogJ3N0cnVja19kb3duJyxcbiAgICAgICAgcGFydHlMYWJlbDogJ0ZyYWdpbGUgVW5pb25pc3QgQmxvYycsXG4gICAgICAgIHJlZ2lvblVwZGF0ZXM6IHtcbiAgICAgICAgICBub3J0aGVhc3Q6ICdyZXBfMTg2MCcsXG4gICAgICAgICAgbWFpbmU6ICdyZXBfMTg2MCcsXG4gICAgICAgICAgb2xkX25vcnRod2VzdDogJ2N1XzE4NjAnLFxuICAgICAgICAgIG1pbm5lc290YV9pb3dhOiAncmVwXzE4NjAnLFxuICAgICAgICAgIGNhbGlmb3JuaWE6ICduZGVtXzE4NjAnLFxuICAgICAgICAgIG9yZWdvbjogJ3JlcF8xODYwJyxcbiAgICAgICAgICBkZWVwX3NvdXRoOiAnc2RlbV8xODYwJyxcbiAgICAgICAgICB0ZXhhczogJ3NkZW1fMTg2MCcsXG4gICAgICAgICAgYm9yZGVyX3NvdXRoOiAnY3VfMTg2MCcsXG4gICAgICAgICAgbWlzc291cmk6ICduZGVtXzE4NjAnLFxuICAgICAgICB9LFxuICAgICAgICB2b3RlOiB7IHllYU5vcnRoOiAxOCwgbmF5Tm9ydGg6IDE4LCB5ZWFTb3V0aDogMTIsIG5heVNvdXRoOiAxOCwgcGFzc2VkOiB0cnVlIH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdFdmVuIGlmIG1vZGVyYXRlIGZ1c2lvbiB0aWNrZXRzIHVuaXRlLCB0aGUgTm9ydGhlcm4gZWxlY3RvcmFsIG1ham9yaXR5IGFuZCBpcnJlY29uY2lsYWJsZSB0ZXJyaXRvcmlhbCBkaXNwdXRlcyBsZWF2ZSB0aGUgVW5pb24gdHJhcHBlZCBpbiBzdHJ1Y3R1cmFsIGRlYWRsb2NrLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgICAgICdIaXN0b3JpYW5zIG5vdGUgdGhhdCBldmVuIGlmIGFsbCB0aHJlZSBhbnRpLVJlcHVibGljYW4gdGlja2V0cyBoYWQgZnVzZWQgaW4gMTg2MCwgdGhlIE5vcnRoXFwncyBwb3B1bGF0aW9uIGFkdmFudGFnZSBzdGlsbCBnYXZlIFJlcHVibGljYW5zIGFuIEVsZWN0b3JhbCBDb2xsZWdlIG1ham9yaXR5LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCB0eXBlIHsgTWFwUmVnaW9uRGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG4vKipcbiAqIFN0eWxpemVkIDJEIGhpc3RvcmljYWwtYXRsYXMgcmVnaW9ucyBvZiB0aGUgY29udGluZW50YWwgVS5TLiAoMTgyMFx1MjAxMzE4NjApLlxuICogQ29vcmRpbmF0ZXMgYXJlIG5vcm1hbGl6ZWQgdG8gWzAuLjEsIDAuLjFdIGluc2lkZSB0aGUgbWFwIHZpZXdwb3J0IGJveCxcbiAqIGFycmFuZ2VkIHNvIHRoZSAzNlx1MDBCMDMwJyBOIE1pc3NvdXJpIENvbXByb21pc2UgbGluZSBzaXRzIGNsZWFubHkgYXQgeSA9IDAuNTYuXG4gKi9cbmV4cG9ydCBjb25zdCBDT01QUk9NSVNFX0xJTkVfWSA9IDAuNTY7XG5leHBvcnQgY29uc3QgQ09NUFJPTUlTRV9MSU5FX1hfU1RBUlQgPSAwLjE0O1xuZXhwb3J0IGNvbnN0IENPTVBST01JU0VfTElORV9YX0VORCA9IDAuNjc7XG5cbmV4cG9ydCBjb25zdCBNQVBfUkVHSU9OUzogTWFwUmVnaW9uRGVmW10gPSBbXG4gIC8vIC0tLSBQQUNJRklDICYgRkFSIFdFU1QgLS0tXG4gIHtcbiAgICBpZDogJ29yZWdvbicsXG4gICAgbmFtZTogJ09yZWdvbiBDb3VudHJ5JyxcbiAgICBzaG9ydExhYmVsOiAnT1JFR09OJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIFswLjA2LCAwLjA4XSxcbiAgICAgIFswLjI0LCAwLjA4XSxcbiAgICAgIFswLjI2LCAwLjMwXSxcbiAgICAgIFswLjA1LCAwLjMwXSxcbiAgICBdLFxuICAgIGxhYmVsUG9zOiBbMC4xNTUsIDAuMTldLFxuICAgIGluaXRpYWxTdGF0dXM6ICd1bm9yZ2FuaXplZCcsXG4gICAgZGVmYXVsdE5vdGU6ICdKb2ludGx5IG9jY3VwaWVkIHVudGlsIDE4NDY7IGFkbWl0dGVkIGFzIGEgZnJlZSBzdGF0ZSBpbiAxODU5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NhbGlmb3JuaWEnLFxuICAgIG5hbWU6ICdDYWxpZm9ybmlhJyxcbiAgICBzaG9ydExhYmVsOiAnQ0FMSUZPUk5JQScsXG4gICAgcG9pbnRzOiBbXG4gICAgICBbMC4wNSwgMC4zMF0sXG4gICAgICBbMC4xNiwgMC4zMF0sXG4gICAgICBbMC4yMCwgMC41Nl0sXG4gICAgICBbMC4xOCwgMC42OF0sXG4gICAgICBbMC4wOSwgMC42NV0sXG4gICAgICBbMC4wNCwgMC40Nl0sXG4gICAgXSxcbiAgICBsYWJlbFBvczogWzAuMTE1LCAwLjQ4XSxcbiAgICBpbml0aWFsU3RhdHVzOiAnZm9yZWlnbicsXG4gICAgZGVmYXVsdE5vdGU6ICdNZXhpY2FuIHRlcnJpdG9yeSB1bnRpbCAxODQ4OyBHb2xkIFJ1c2ggc3BhcmtlZCAxODUwIGZyZWUtc3RhdGUgcGV0aXRpb24uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndXRhaCcsXG4gICAgbmFtZTogJ1V0YWggVGVycml0b3J5JyxcbiAgICBzaG9ydExhYmVsOiAnVVRBSCBURVJSLicsXG4gICAgcG9pbnRzOiBbXG4gICAgICBbMC4xNiwgMC4zMF0sXG4gICAgICBbMC4zNCwgMC4zMF0sXG4gICAgICBbMC4zNCwgMC41NF0sXG4gICAgICBbMC4yMCwgMC41Nl0sXG4gICAgXSxcbiAgICBsYWJlbFBvczogWzAuMjU1LCAwLjQzXSxcbiAgICBpbml0aWFsU3RhdHVzOiAnZm9yZWlnbicsXG4gICAgZGVmYXVsdE5vdGU6ICdBY3F1aXJlZCBpbiAxODQ4IE1leGljYW4gQ2Vzc2lvbjsgb3JnYW5pemVkIHVuZGVyIFBvcHVsYXIgU292ZXJlaWdudHkgaW4gMTg1MC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICduZXdfbWV4aWNvJyxcbiAgICBuYW1lOiAnTmV3IE1leGljbyBUZXJyaXRvcnknLFxuICAgIHNob3J0TGFiZWw6ICdORVcgTUVYSUNPJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIFswLjIwLCAwLjU2XSxcbiAgICAgIFswLjM4LCAwLjU0XSxcbiAgICAgIFswLjM5LCAwLjc0XSxcbiAgICAgIFswLjE4LCAwLjY4XSxcbiAgICBdLFxuICAgIGxhYmVsUG9zOiBbMC4yOTUsIDAuNjRdLFxuICAgIGluaXRpYWxTdGF0dXM6ICdmb3JlaWduJyxcbiAgICBkZWZhdWx0Tm90ZTogJ0FjcXVpcmVkIGluIDE4NDg7IG9wZW5lZCB0byBQb3B1bGFyIFNvdmVyZWlnbnR5IGluIHRoZSBDb21wcm9taXNlIG9mIDE4NTAuJyxcbiAgfSxcblxuICAvLyAtLS0gR1JFQVQgUExBSU5TIC8gTE9VSVNJQU5BIFBVUkNIQVNFIC0tLVxuICB7XG4gICAgaWQ6ICduZWJyYXNrYScsXG4gICAgbmFtZTogJ05lYnJhc2thIFRlcnJpdG9yeScsXG4gICAgc2hvcnRMYWJlbDogJ05FQlJBU0tBIFRFUlIuJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIFswLjI0LCAwLjA4XSxcbiAgICAgIFswLjU0LCAwLjA4XSxcbiAgICAgIFswLjU2LCAwLjM4XSxcbiAgICAgIFswLjM0LCAwLjM4XSxcbiAgICAgIFswLjM0LCAwLjMwXSxcbiAgICAgIFswLjI2LCAwLjMwXSxcbiAgICBdLFxuICAgIGxhYmVsUG9zOiBbMC40MywgMC4yM10sXG4gICAgaW5pdGlhbFN0YXR1czogJ3Vub3JnYW5pemVkJyxcbiAgICBkZWZhdWx0Tm90ZTogJ05vcnRoZXJuIExvdWlzaWFuYSBQdXJjaGFzZTsgY2xvc2VkIHRvIHNsYXZlcnkgYnkgMzZcdTAwQjAzMFxcJyB1bnRpbCAxODU0LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2thbnNhcycsXG4gICAgbmFtZTogJ0thbnNhcyBUZXJyaXRvcnknLFxuICAgIHNob3J0TGFiZWw6ICdLQU5TQVMnLFxuICAgIHBvaW50czogW1xuICAgICAgWzAuMzQsIDAuMzhdLFxuICAgICAgWzAuNTYsIDAuMzhdLFxuICAgICAgWzAuNTcsIDAuNTZdLFxuICAgICAgWzAuMzgsIDAuNTRdLFxuICAgICAgWzAuMzQsIDAuNTRdLFxuICAgIF0sXG4gICAgbGFiZWxQb3M6IFswLjQ2LCAwLjQ3XSxcbiAgICBpbml0aWFsU3RhdHVzOiAndW5vcmdhbml6ZWQnLFxuICAgIGRlZmF1bHROb3RlOiAnTm9ydGggb2YgMzZcdTAwQjAzMFxcJzsgb3BlbmluZyBpdCB0byBQb3B1bGFyIFNvdmVyZWlnbnR5IGluIDE4NTQgdHJpZ2dlcmVkIEJsZWVkaW5nIEthbnNhcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdpbmRpYW5fdGVycicsXG4gICAgbmFtZTogJ0Fya2Fuc2FzIC8gSW5kaWFuIFRlcnIuJyxcbiAgICBzaG9ydExhYmVsOiAnQVJLLiAvIFRFUlIuJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIFswLjM4LCAwLjU0XSxcbiAgICAgIFswLjU3LCAwLjU2XSxcbiAgICAgIFswLjU3LCAwLjY4XSxcbiAgICAgIFswLjQ0LCAwLjY4XSxcbiAgICAgIFswLjM5LCAwLjY0XSxcbiAgICBdLFxuICAgIGxhYmVsUG9zOiBbMC40OSwgMC42MTVdLFxuICAgIGluaXRpYWxTdGF0dXM6ICd1bm9yZ2FuaXplZCcsXG4gICAgZGVmYXVsdE5vdGU6ICdTb3V0aCBvZiAzNlx1MDBCMDMwXFwnOyBBcmthbnNhcyBhZG1pdHRlZCBhcyBhIHNsYXZlIHN0YXRlIGluIDE4MzYuJyxcbiAgICBzbWFsbExhYmVsOiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0ZXhhcycsXG4gICAgbmFtZTogJ1RleGFzJyxcbiAgICBzaG9ydExhYmVsOiAnVEVYQVMnLFxuICAgIHBvaW50czogW1xuICAgICAgWzAuMzksIDAuNjRdLFxuICAgICAgWzAuNDQsIDAuNjhdLFxuICAgICAgWzAuNTcsIDAuNjhdLFxuICAgICAgWzAuNTgsIDAuODBdLFxuICAgICAgWzAuNDksIDAuOTBdLFxuICAgICAgWzAuNDAsIDAuNzhdLFxuICAgIF0sXG4gICAgbGFiZWxQb3M6IFswLjQ5LCAwLjc3XSxcbiAgICBpbml0aWFsU3RhdHVzOiAnZm9yZWlnbicsXG4gICAgZGVmYXVsdE5vdGU6ICdBbm5leGVkIGFzIGEgc2xhdmUgc3RhdGUgaW4gMTg0NTsgYm9yZGVyIGRpc3B1dGUgc2V0dGxlZCBpbiAxODUwLicsXG4gIH0sXG5cbiAgLy8gLS0tIE1JU1NJU1NJUFBJIFZBTExFWSAmIEJPUkRFUiAtLS1cbiAge1xuICAgIGlkOiAnbWlubmVzb3RhX2lvd2EnLFxuICAgIG5hbWU6ICdVcHBlciBNaWR3ZXN0IChJQSAvIE1OKScsXG4gICAgc2hvcnRMYWJlbDogJ0lBIC8gTU4nLFxuICAgIHBvaW50czogW1xuICAgICAgWzAuNTQsIDAuMDhdLFxuICAgICAgWzAuNjUsIDAuMTJdLFxuICAgICAgWzAuNjYsIDAuNDBdLFxuICAgICAgWzAuNTYsIDAuMzhdLFxuICAgIF0sXG4gICAgbGFiZWxQb3M6IFswLjYwNSwgMC4yNV0sXG4gICAgaW5pdGlhbFN0YXR1czogJ3Vub3JnYW5pemVkJyxcbiAgICBkZWZhdWx0Tm90ZTogJ05vcnRoIG9mIDM2XHUwMEIwMzBcXCc7IElvd2EgKDE4NDYpIGFuZCBNaW5uZXNvdGEgKDE4NTgpIGVudGVyZWQgYXMgZnJlZSBzdGF0ZXMuJyxcbiAgICBzbWFsbExhYmVsOiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtaXNzb3VyaScsXG4gICAgbmFtZTogJ01pc3NvdXJpJyxcbiAgICBzaG9ydExhYmVsOiAnTUlTU09VUkknLFxuICAgIHBvaW50czogW1xuICAgICAgWzAuNTYsIDAuMzhdLFxuICAgICAgWzAuNjYsIDAuNDBdLFxuICAgICAgWzAuNjcsIDAuNTZdLFxuICAgICAgWzAuNTcsIDAuNTZdLFxuICAgIF0sXG4gICAgbGFiZWxQb3M6IFswLjYxNSwgMC40OF0sXG4gICAgaW5pdGlhbFN0YXR1czogJ3Vub3JnYW5pemVkJyxcbiAgICBkZWZhdWx0Tm90ZTogJ0ZsYXNocG9pbnQgb2YgdGhlIDE4MjAgY3Jpc2lzOyBhZG1pdHRlZCBhcyBhIHNsYXZlIHN0YXRlIHBhaXJlZCB3aXRoIE1haW5lLicsXG4gICAgc21hbGxMYWJlbDogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnb2xkX25vcnRod2VzdCcsXG4gICAgbmFtZTogJ0ZyZWUgTWlkd2VzdCAoT0gsIElOLCBJTCwgTUksIFdJKScsXG4gICAgc2hvcnRMYWJlbDogJ01JRFdFU1QnLFxuICAgIHBvaW50czogW1xuICAgICAgWzAuNjUsIDAuMTRdLFxuICAgICAgWzAuNzcsIDAuMThdLFxuICAgICAgWzAuNzksIDAuNDJdLFxuICAgICAgWzAuNjYsIDAuNDJdLFxuICAgICAgWzAuNjYsIDAuNDBdLFxuICAgIF0sXG4gICAgbGFiZWxQb3M6IFswLjcxOCwgMC4zMF0sXG4gICAgaW5pdGlhbFN0YXR1czogJ2ZyZWUnLFxuICAgIGRlZmF1bHROb3RlOiAnTm9ydGh3ZXN0IE9yZGluYW5jZSAoMTc4NykgcHJvaGliaXRlZCBzbGF2ZXJ5IGFjcm9zcyB0aGlzIHJlZ2lvbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3JkZXJfc291dGgnLFxuICAgIG5hbWU6ICdCb3JkZXIgU2xhdmUgU3RhdGVzIChLWSwgVE4sIFZBLCBNRCwgREUpJyxcbiAgICBzaG9ydExhYmVsOiAnQk9SREVSIFNPVVRIJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIFswLjY2LCAwLjQyXSxcbiAgICAgIFswLjc5LCAwLjQyXSxcbiAgICAgIFswLjg2LCAwLjQ1XSxcbiAgICAgIFswLjg1LCAwLjU4XSxcbiAgICAgIFswLjY3LCAwLjU4XSxcbiAgICAgIFswLjY3LCAwLjU2XSxcbiAgICBdLFxuICAgIGxhYmVsUG9zOiBbMC43NjUsIDAuNTA1XSxcbiAgICBpbml0aWFsU3RhdHVzOiAnc2xhdmUnLFxuICAgIGRlZmF1bHROb3RlOiAnVXBwZXIgU291dGggJiBCb3JkZXIgc2xhdmUgc3RhdGVzOyBmYXZvcmVkIGNvbXByb21pc2UgYW5kIENvbnN0aXR1dGlvbmFsIFVuaW9uIGluIDE4NjAuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGVlcF9zb3V0aCcsXG4gICAgbmFtZTogJ0RlZXAgU291dGggKExBLCBNUywgQUwsIEdBLCBTQywgTkMsIEZMKScsXG4gICAgc2hvcnRMYWJlbDogJ0RFRVAgU09VVEgnLFxuICAgIHBvaW50czogW1xuICAgICAgWzAuNTcsIDAuNTZdLFxuICAgICAgWzAuNjcsIDAuNThdLFxuICAgICAgWzAuODUsIDAuNThdLFxuICAgICAgWzAuODMsIDAuNzJdLFxuICAgICAgWzAuODEsIDAuODddLFxuICAgICAgWzAuNzYsIDAuODVdLFxuICAgICAgWzAuNzQsIDAuNzVdLFxuICAgICAgWzAuNTgsIDAuNzhdLFxuICAgICAgWzAuNTcsIDAuNjhdLFxuICAgIF0sXG4gICAgbGFiZWxQb3M6IFswLjcxLCAwLjY3NV0sXG4gICAgaW5pdGlhbFN0YXR1czogJ3NsYXZlJyxcbiAgICBkZWZhdWx0Tm90ZTogJ0NvdHRvbiBCZWx0IHNsYXZlIHN0YXRlczsgc3RhdW5jaGx5IGRlZmVuZGVkIFNlbmF0ZSBwYXJpdHkgYW5kIHRlcnJpdG9yaWFsIGV4cGFuc2lvbi4nLFxuICB9LFxuXG4gIC8vIC0tLSBOT1JUSEVBU1QgJiBNQUlORSAtLS1cbiAge1xuICAgIGlkOiAnbm9ydGhlYXN0JyxcbiAgICBuYW1lOiAnRnJlZSBOb3J0aGVhc3QgKE5ZLCBQQSwgTkosIE5ldyBFbmdsYW5kKScsXG4gICAgc2hvcnRMYWJlbDogJ05PUlRIRUFTVCcsXG4gICAgcG9pbnRzOiBbXG4gICAgICBbMC43NywgMC4xOF0sXG4gICAgICBbMC45MCwgMC4xOF0sXG4gICAgICBbMC45MSwgMC4zNl0sXG4gICAgICBbMC44NiwgMC40NV0sXG4gICAgICBbMC43OSwgMC40Ml0sXG4gICAgXSxcbiAgICBsYWJlbFBvczogWzAuODQsIDAuMzJdLFxuICAgIGluaXRpYWxTdGF0dXM6ICdmcmVlJyxcbiAgICBkZWZhdWx0Tm90ZTogJ0NvcmUgRnJlZSBTdGF0ZXM7IGluZHVzdHJpYWxpemluZyBOb3J0aCB3aXRoIGdyb3dpbmcgSG91c2UgbWFqb3JpdHkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWFpbmUnLFxuICAgIG5hbWU6ICdNYWluZScsXG4gICAgc2hvcnRMYWJlbDogJ01FJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIFswLjg5LCAwLjA2XSxcbiAgICAgIFswLjk1LCAwLjA4XSxcbiAgICAgIFswLjk2LCAwLjE5XSxcbiAgICAgIFswLjkwLCAwLjIyXSxcbiAgICAgIFswLjg4LCAwLjE1XSxcbiAgICBdLFxuICAgIGxhYmVsUG9zOiBbMC45MjIsIDAuMTRdLFxuICAgIGluaXRpYWxTdGF0dXM6ICd1bm9yZ2FuaXplZCcsXG4gICAgZGVmYXVsdE5vdGU6ICdTZXBhcmF0ZWQgZnJvbSBNYXNzYWNodXNldHRzIGluIDE4MjAgdG8gZW50ZXIgYXMgYSBGcmVlIFN0YXRlIGFsb25nc2lkZSBNaXNzb3VyaS4nLFxuICAgIHNtYWxsTGFiZWw6IHRydWUsXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gcG9pbnRJblBvbHlnb24oeDogbnVtYmVyLCB5OiBudW1iZXIsIHBvbHk6IFtudW1iZXIsIG51bWJlcl1bXSk6IGJvb2xlYW4ge1xuICBsZXQgaW5zaWRlID0gZmFsc2U7XG4gIGZvciAobGV0IGkgPSAwLCBqID0gcG9seS5sZW5ndGggLSAxOyBpIDwgcG9seS5sZW5ndGg7IGogPSBpKyspIHtcbiAgICBjb25zdCB4aSA9IHBvbHlbaV1bMF07XG4gICAgY29uc3QgeWkgPSBwb2x5W2ldWzFdO1xuICAgIGNvbnN0IHhqID0gcG9seVtqXVswXTtcbiAgICBjb25zdCB5aiA9IHBvbHlbal1bMV07XG4gICAgY29uc3QgaW50ZXJzZWN0ID0geWkgPiB5ICE9PSB5aiA+IHkgJiYgeCA8ICgoeGogLSB4aSkgKiAoeSAtIHlpKSkgLyAoeWogLSB5aSArIDFlLTkpICsgeGk7XG4gICAgaWYgKGludGVyc2VjdCkgaW5zaWRlID0gIWluc2lkZTtcbiAgfVxuICByZXR1cm4gaW5zaWRlO1xufVxuIiwgImltcG9ydCB7XG4gIENPTVBST01JU0VfTElORV9YX0VORCxcbiAgQ09NUFJPTUlTRV9MSU5FX1hfU1RBUlQsXG4gIENPTVBST01JU0VfTElORV9ZLFxuICBNQVBfUkVHSU9OUyxcbiAgcG9pbnRJblBvbHlnb24sXG59IGZyb20gJy4uL2RhdGEvbWFwUmVnaW9ucyc7XG5pbXBvcnQgdHlwZSB7IE1hcFJlZ2lvbkRlZiwgUmVnaW9uU3RhdHVzLCBTaW11bGF0aW9uU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBQQUxFVFRFID0ge1xuICBwYXJjaG1lbnQ6ICcjRjVFRkUyJyxcbiAgcGFyY2htZW50RGVlcDogJyNFOERFQzgnLFxuICB3YXRlcjogJyNFQUU0RDUnLFxuICBpbms6ICcjMUYyNDJEJyxcbiAgaW5rTXV0ZWQ6ICcjNTM1QTY4JyxcbiAgYm9yZGVyOiAnI0I4QTg4QScsXG4gIGZyZWU6ICcjM0I2RThDJyxcbiAgZnJlZUxpZ2h0OiAnIzU4ODlBNicsXG4gIGZyZWVEYXJrOiAnIzI0NEE2MScsXG4gIHNsYXZlOiAnIzlFM0IzQicsXG4gIHNsYXZlTGlnaHQ6ICcjQjg1NjU2JyxcbiAgc2xhdmVEYXJrOiAnIzZCMjIyMicsXG4gIHBvcHVsYXI6ICcjQzg4QTM2JyxcbiAgcG9wdWxhckxpZ2h0OiAnI0REQTI1MicsXG4gIHBvcHVsYXJEYXJrOiAnIzg3NTkxQScsXG4gIGdvbGQ6ICcjQjg5MjNBJyxcbiAgZ29sZEJyaWdodDogJyNENEFDNEUnLFxuICB1bm9yZ2FuaXplZDogJyNEOENDQjQnLFxuICBmb3JlaWduOiAnI0UyREFDOScsXG4gIG5kZW06ICcjNjk3ODg3Jyxcbn07XG5cbmludGVyZmFjZSBNYXBSZWN0IHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQXRsYXNSZW5kZXJlciB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSB3aWR0aCA9IDY0MDtcbiAgcHJpdmF0ZSBoZWlnaHQgPSA0ODA7XG4gIHByaXZhdGUgZHByID0gMTtcbiAgcHJpdmF0ZSBtYXBSZWN0OiBNYXBSZWN0ID0geyB4OiAyMCwgeTogMTcwLCB3OiA2MDAsIGg6IDI5MCB9O1xuXG4gIHB1YmxpYyBlbGFwc2VkID0gMDtcbiAgcHVibGljIHNlYXRBbmltVCA9IDE7XG4gIHB1YmxpYyBwcmV2RnJlZVNlYXRzID0gMjI7XG4gIHB1YmxpYyBwcmV2U2xhdmVTZWF0cyA9IDIyO1xuICBwdWJsaWMgaG92ZXJlZFJlZ2lvbklkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHNlbGVjdGVkUmVnaW9uSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcbiAgICBjb25zdCBjb250ZXh0ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjb250ZXh0KSB0aHJvdyBuZXcgRXJyb3IoJ0NvdWxkIG5vdCBhY3F1aXJlIDJEIGNhbnZhcyBjb250ZXh0Jyk7XG4gICAgdGhpcy5jdHggPSBjb250ZXh0O1xuICB9XG5cbiAgcHVibGljIHJlc2l6ZShjc3NXOiBudW1iZXIsIGNzc0g6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMud2lkdGggPSBNYXRoLm1heCgyNDAsIE1hdGguZmxvb3IoY3NzVykpO1xuICAgIHRoaXMuaGVpZ2h0ID0gTWF0aC5tYXgoMjIwLCBNYXRoLmZsb29yKGNzc0gpKTtcbiAgICB0aGlzLmRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIHRoaXMuY2FudmFzLndpZHRoID0gTWF0aC5yb3VuZCh0aGlzLndpZHRoICogdGhpcy5kcHIpO1xuICAgIHRoaXMuY2FudmFzLmhlaWdodCA9IE1hdGgucm91bmQodGhpcy5oZWlnaHQgKiB0aGlzLmRwcik7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclNlYXRUcmFuc2l0aW9uKG9sZEZyZWU6IG51bWJlciwgb2xkU2xhdmU6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucHJldkZyZWVTZWF0cyA9IG9sZEZyZWU7XG4gICAgdGhpcy5wcmV2U2xhdmVTZWF0cyA9IG9sZFNsYXZlO1xuICAgIHRoaXMuc2VhdEFuaW1UID0gMDtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG4gICAgaWYgKHRoaXMuc2VhdEFuaW1UIDwgMSkge1xuICAgICAgdGhpcy5zZWF0QW5pbVQgPSBNYXRoLm1pbigxLCB0aGlzLnNlYXRBbmltVCArIGR0ICogMi4yKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaGl0VGVzdFJlZ2lvbihjbGllbnRYOiBudW1iZXIsIGNsaWVudFk6IG51bWJlcik6IE1hcFJlZ2lvbkRlZiB8IG51bGwge1xuICAgIGNvbnN0IHJlY3QgPSB0aGlzLmNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBjb25zdCB4ID0gY2xpZW50WCAtIHJlY3QubGVmdDtcbiAgICBjb25zdCB5ID0gY2xpZW50WSAtIHJlY3QudG9wO1xuICAgIGNvbnN0IG0gPSB0aGlzLm1hcFJlY3Q7XG4gICAgaWYgKHggPCBtLnggfHwgeCA+IG0ueCArIG0udyB8fCB5IDwgbS55IHx8IHkgPiBtLnkgKyBtLmgpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IG54ID0gKHggLSBtLngpIC8gbS53O1xuICAgIGNvbnN0IG55ID0gKHkgLSBtLnkpIC8gbS5oO1xuICAgIGZvciAobGV0IGkgPSBNQVBfUkVHSU9OUy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgaWYgKHBvaW50SW5Qb2x5Z29uKG54LCBueSwgTUFQX1JFR0lPTlNbaV0ucG9pbnRzKSkge1xuICAgICAgICByZXR1cm4gTUFQX1JFR0lPTlNbaV07XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzdGF0ZTogU2ltdWxhdGlvblN0YXRlLCBmb2N1c1JlZ2lvbnM6IHN0cmluZ1tdKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc2NhbGUodGhpcy5kcHIsIHRoaXMuZHByKTtcblxuICAgIGNvbnN0IHcgPSB0aGlzLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmhlaWdodDtcbiAgICBjb25zdCBjb21wYWN0ID0gaCA8IDM4MCB8fCB3IDwgNDYwO1xuXG4gICAgLy8gMS4gUGFyY2htZW50IGJhY2tncm91bmQgJiBzdWJ0bGUgY2FydG9ncmFwaGljIGZyYW1lXG4gICAgY3R4LmZpbGxTdHlsZSA9IFBBTEVUVEUucGFyY2htZW50O1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIC8vIFN1YnRsZSByYWRpYWwgdmlnbmV0dGUgZm9yIHBhcmNobWVudCBkZXB0aFxuICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQodyAqIDAuNSwgaCAqIDAuNSwgTWF0aC5taW4odywgaCkgKiAwLjIsIHcgKiAwLjUsIGggKiAwLjUsIE1hdGgubWF4KHcsIGgpICogMC43Mik7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LCAyNTIsIDI0NCwgMC4zNSknKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgxODQsIDE2OCwgMTM4LCAwLjIyKScpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIGNvbnN0IHBhZCA9IGNvbXBhY3QgPyA4IDogMTQ7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gUEFMRVRURS5ib3JkZXI7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuNTtcbiAgICBjdHguc3Ryb2tlUmVjdChwYWQsIHBhZCwgdyAtIHBhZCAqIDIsIGggLSBwYWQgKiAyKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxODQsIDE2OCwgMTM4LCAwLjQ1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LnN0cm9rZVJlY3QocGFkICsgNCwgcGFkICsgNCwgdyAtIChwYWQgKyA0KSAqIDIsIGggLSAocGFkICsgNCkgKiAyKTtcblxuICAgIC8vIENvbXB1dGUgbGF5b3V0IGJhbmRzOiBTZW5hdGUgc2VtaWNpcmNsZSAodG9wKSArIFRlcnJpdG9yaWFsIE1hcCAoYm90dG9tKVxuICAgIGNvbnN0IHNlbmF0ZUggPSBNYXRoLnJvdW5kKE1hdGgubWluKE1hdGgubWF4KGggKiAwLjMyLCBjb21wYWN0ID8gMTAyIDogMTQ2KSwgY29tcGFjdCA/IDEzMiA6IDE5NikpO1xuICAgIGNvbnN0IHNlbmF0ZVRvcCA9IHBhZCArIDY7XG4gICAgY29uc3QgZGl2aWRlclkgPSBzZW5hdGVUb3AgKyBzZW5hdGVIO1xuXG4gICAgLy8gU3VidGxlIGJyYXNzIGRpdmlkZXIgcnVsZVxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHBhZCArIDE0LCBkaXZpZGVyWSk7XG4gICAgY3R4LmxpbmVUbyh3IC0gcGFkIC0gMTQsIGRpdmlkZXJZKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxODQsIDE0NiwgNTgsIDAuNDUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyAyLiBSZW5kZXIgU2VuYXRlIFNlYXQgU2VtaWNpcmNsZVxuICAgIHRoaXMuZHJhd1NlbmF0ZUNoYW1iZXIoY3R4LCBwYWQgKyAxMCwgc2VuYXRlVG9wLCB3IC0gKHBhZCArIDEwKSAqIDIsIHNlbmF0ZUgsIHN0YXRlLCBjb21wYWN0KTtcblxuICAgIC8vIDMuIENvbXB1dGUgTWFwIEJveCBwcmVzZXJ2aW5nIGNsZWFuIGNvbnRpbmVudGFsIHByb3BvcnRpb25zICh+MS42ODoxKVxuICAgIGNvbnN0IGF2YWlsWCA9IHBhZCArIDEwO1xuICAgIGNvbnN0IGF2YWlsWSA9IGRpdmlkZXJZICsgKGNvbXBhY3QgPyA2IDogMTApO1xuICAgIGNvbnN0IGF2YWlsVyA9IHcgLSAocGFkICsgMTApICogMjtcbiAgICBjb25zdCBhdmFpbEggPSBoIC0gYXZhaWxZIC0gcGFkIC0gODtcblxuICAgIGNvbnN0IHRhcmdldEFzcGVjdCA9IDEuNjY7XG4gICAgbGV0IG1hcFcgPSBhdmFpbFc7XG4gICAgbGV0IG1hcEggPSBtYXBXIC8gdGFyZ2V0QXNwZWN0O1xuICAgIGlmIChtYXBIID4gYXZhaWxIKSB7XG4gICAgICBtYXBIID0gYXZhaWxIO1xuICAgICAgbWFwVyA9IG1hcEggKiB0YXJnZXRBc3BlY3Q7XG4gICAgfVxuICAgIGNvbnN0IG1hcFggPSBhdmFpbFggKyAoYXZhaWxXIC0gbWFwVykgKiAwLjU7XG4gICAgY29uc3QgbWFwWSA9IGF2YWlsWSArIChhdmFpbEggLSBtYXBIKSAqIDAuNTtcbiAgICB0aGlzLm1hcFJlY3QgPSB7IHg6IG1hcFgsIHk6IG1hcFksIHc6IG1hcFcsIGg6IG1hcEggfTtcblxuICAgIHRoaXMuZHJhd01hcChjdHgsIHRoaXMubWFwUmVjdCwgc3RhdGUsIGZvY3VzUmVnaW9ucywgY29tcGFjdCk7XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U2VuYXRlQ2hhbWJlcihcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHc6IG51bWJlcixcbiAgICBoOiBudW1iZXIsXG4gICAgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSxcbiAgICBjb21wYWN0OiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGN4ID0geCArIHcgKiAwLjU7XG4gICAgY29uc3QgdGl0bGVTaXplID0gY29tcGFjdCA/IDExIDogMTM7XG5cbiAgICAvLyBIZWFkZXIgdGl0bGVcbiAgICBjdHguZmlsbFN0eWxlID0gUEFMRVRURS5pbmtNdXRlZDtcbiAgICBjdHguZm9udCA9IGA3MDAgJHt0aXRsZVNpemV9cHggXCJTcGVjdHJhbFwiLCBHZW9yZ2lhLCBzZXJpZmA7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAndG9wJztcbiAgICBjdHguZmlsbFRleHQoYFUuUy4gU0VOQVRFIEJBTEFOQ0UgKCR7c3RhdGUueWVhcn0pIFx1MDBCNyAyIFNFQVRTIFBFUiBTVEFURWAsIGN4LCB5ICsgMik7XG5cbiAgICBjb25zdCB0b3RhbFNlYXRzID0gc3RhdGUuZnJlZVNlYXRzICsgc3RhdGUuc2xhdmVTZWF0cztcbiAgICBjb25zdCBtYXhSYWRpdXMgPSBNYXRoLm1pbih3ICogMC4zNCwgaCAtIChjb21wYWN0ID8gNDYgOiA2MikpO1xuICAgIGNvbnN0IGJhc2VZID0geSArIGggLSAoY29tcGFjdCA/IDI2IDogMzQpO1xuXG4gICAgLy8gU3VidGxlIGNoYW1iZXIgYXJjIGd1aWRlc1xuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTg0LCAxNjgsIDEzOCwgMC4zNSknO1xuICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgIGZvciAobGV0IHJGcmFjID0gMC41NjsgckZyYWMgPD0gMS4wMTsgckZyYWMgKz0gMC4yMikge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhjeCwgYmFzZVksIG1heFJhZGl1cyAqIHJGcmFjLCBNYXRoLlBJLCAwLCBmYWxzZSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAvLyBEaXN0cmlidXRlIHNlYXRzIGFjcm9zcyAzIGNvbmNlbnRyaWMgc2VtaWNpcmN1bGFyIHJvd3NcbiAgICBjb25zdCByb3dGcmFjcyA9IFswLjU2LCAwLjc4LCAxLjBdO1xuICAgIGNvbnN0IHJvd1dlaWdodHMgPSBbMC4yNiwgMC4zNCwgMC40MF07XG4gICAgY29uc3Qgcm93Q291bnRzID0gW1xuICAgICAgTWF0aC5yb3VuZCh0b3RhbFNlYXRzICogcm93V2VpZ2h0c1swXSksXG4gICAgICBNYXRoLnJvdW5kKHRvdGFsU2VhdHMgKiByb3dXZWlnaHRzWzFdKSxcbiAgICAgIDAsXG4gICAgXTtcbiAgICByb3dDb3VudHNbMl0gPSBNYXRoLm1heCgwLCB0b3RhbFNlYXRzIC0gcm93Q291bnRzWzBdIC0gcm93Q291bnRzWzFdKTtcblxuICAgIC8vIEJ1aWxkIHNlYXQgcG9zaXRpb25zIG9yZGVyZWQgbGVmdC10by1yaWdodCBieSBhbmdsZSAoUEkgLT4gMCkgc28gRnJlZSBzZWF0cyBzaXQgY2xlYW5seSBvbiBsZWZ0IGFuZCBTbGF2ZSBvbiByaWdodFxuICAgIGludGVyZmFjZSBTZWF0UG9zIHtcbiAgICAgIHB4OiBudW1iZXI7XG4gICAgICBweTogbnVtYmVyO1xuICAgICAgYW5nbGU6IG51bWJlcjtcbiAgICAgIHJvdzogbnVtYmVyO1xuICAgIH1cbiAgICBjb25zdCBzZWF0czogU2VhdFBvc1tdID0gW107XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCAzOyByKyspIHtcbiAgICAgIGNvbnN0IGNvdW50ID0gcm93Q291bnRzW3JdO1xuICAgICAgY29uc3QgcmFkaXVzID0gbWF4UmFkaXVzICogcm93RnJhY3Nbcl07XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGNvdW50ID09PSAxID8gMC41IDogaSAvIChjb3VudCAtIDEpO1xuICAgICAgICBjb25zdCBhbmdsZSA9IE1hdGguUEkgLSB0ICogTWF0aC5QSTsgLy8gUEkgKGxlZnQpIHRvIDAgKHJpZ2h0KVxuICAgICAgICBzZWF0cy5wdXNoKHtcbiAgICAgICAgICBweDogY3ggKyBNYXRoLmNvcyhhbmdsZSkgKiByYWRpdXMsXG4gICAgICAgICAgcHk6IGJhc2VZIC0gTWF0aC5zaW4oYW5nbGUpICogcmFkaXVzLFxuICAgICAgICAgIGFuZ2xlLFxuICAgICAgICAgIHJvdzogcixcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIHNlYXRzLnNvcnQoKGEsIGIpID0+IGIuYW5nbGUgLSBhLmFuZ2xlKTtcblxuICAgIGNvbnN0IHNlYXRSYWRpdXMgPSBNYXRoLm1heCgzLjEsIE1hdGgubWluKGNvbXBhY3QgPyA0LjQgOiA2LjAsIG1heFJhZGl1cyAqIDAuMDU2KSk7XG4gICAgY29uc3QgZWFzZSA9IDEgLSBNYXRoLnBvdygxIC0gdGhpcy5zZWF0QW5pbVQsIDMpO1xuXG4gICAgc2VhdHMuZm9yRWFjaCgocywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBpc0ZyZWUgPSBpZHggPCBzdGF0ZS5mcmVlU2VhdHM7XG4gICAgICBjb25zdCBpc05ldyA9XG4gICAgICAgIChpc0ZyZWUgJiYgaWR4ID49IHRoaXMucHJldkZyZWVTZWF0cykgfHxcbiAgICAgICAgKCFpc0ZyZWUgJiYgaWR4ID49IHN0YXRlLmZyZWVTZWF0cyArIHRoaXMucHJldlNsYXZlU2VhdHMpO1xuICAgICAgY29uc3Qgc2NhbGUgPSBpc05ldyA/IDAuMzUgKyAwLjY1ICogZWFzZSA6IDE7XG5cbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMocy5weCwgcy5weSwgc2VhdFJhZGl1cyAqIHNjYWxlLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gaXNGcmVlID8gUEFMRVRURS5mcmVlIDogUEFMRVRURS5zbGF2ZTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGlzRnJlZSA/IFBBTEVUVEUuZnJlZURhcmsgOiBQQUxFVFRFLnNsYXZlRGFyaztcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgaWYgKGlzTmV3ICYmIHRoaXMuc2VhdEFuaW1UIDwgMSkge1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMocy5weCwgcy5weSwgc2VhdFJhZGl1cyAqICgxLjIgKyAoMSAtIGVhc2UpICogMS4xKSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBgcmdiYSgxODQsIDE0NiwgNTgsICR7KDEgLSBlYXNlKSAqIDAuODV9KWA7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAxLjU7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIENlbnRyYWwgYmFsYW5jZSBmdWxjcnVtIC8gdGlsdCBiZWFtIGF0IGNoYW1iZXIgcG9kaXVtXG4gICAgY29uc3QgZGlmZiA9IHN0YXRlLmZyZWVTZWF0cyAtIHN0YXRlLnNsYXZlU2VhdHM7XG4gICAgY29uc3QgdGlsdFJhZCA9IE1hdGgubWF4KC0wLjI0LCBNYXRoLm1pbigwLjI0LCAtZGlmZiAqIDAuMDM1KSk7XG4gICAgY29uc3QgYmVhbUhhbGYgPSBNYXRoLm1pbigzNCwgbWF4UmFkaXVzICogMC4zNCk7XG4gICAgY29uc3QgcGl2b3RZID0gYmFzZVkgLSAoY29tcGFjdCA/IDE0IDogMjApO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHgudHJhbnNsYXRlKGN4LCBwaXZvdFkpO1xuICAgIC8vIEZ1bGNydW0gdHJpYW5nbGVcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbygwLCAwKTtcbiAgICBjdHgubGluZVRvKC02LCAxMCk7XG4gICAgY3R4LmxpbmVUbyg2LCAxMCk7XG4gICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBQQUxFVFRFLmdvbGQ7XG4gICAgY3R4LmZpbGwoKTtcblxuICAgIC8vIFRpbHRlZCBiYWxhbmNlIGJhclxuICAgIGN0eC5yb3RhdGUodGlsdFJhZCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oLWJlYW1IYWxmLCAwKTtcbiAgICBjdHgubGluZVRvKGJlYW1IYWxmLCAwKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBQQUxFVFRFLmluaztcbiAgICBjdHgubGluZVdpZHRoID0gMjtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBFbmQgY2Fwc1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKC1iZWFtSGFsZiwgMCwgMy41LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9IFBBTEVUVEUuZnJlZTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKGJlYW1IYWxmLCAwLCAzLjUsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbFN0eWxlID0gUEFMRVRURS5zbGF2ZTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAvLyBMaXZlIG51bWVyaWMgcmVhZG91dCBiYXIgYWxvbmcgYm90dG9tIG9mIFNlbmF0ZSBjaGFtYmVyXG4gICAgY29uc3QgbGFiZWxZID0gYmFzZVkgKyAoY29tcGFjdCA/IDUgOiA3KTtcbiAgICBjb25zdCBzdGF0Rm9udCA9IGNvbXBhY3QgPyAxMiA6IDE0O1xuICAgIGN0eC5mb250ID0gYDcwMCAke3N0YXRGb250fXB4IFwiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWZgO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAndG9wJztcblxuICAgIGN0eC5maWxsU3R5bGUgPSBQQUxFVFRFLmZyZWVEYXJrO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAncmlnaHQnO1xuICAgIGN0eC5maWxsVGV4dChgJHtzdGF0ZS5mcmVlU2VhdHN9IEZSRUVgLCBjeCAtIChjb21wYWN0ID8gNTIgOiA2OCksIGxhYmVsWSk7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gUEFMRVRURS5zbGF2ZURhcms7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdsZWZ0JztcbiAgICBjdHguZmlsbFRleHQoYCR7c3RhdGUuc2xhdmVTZWF0c30gU0xBVkVgLCBjeCArIChjb21wYWN0ID8gNTIgOiA2OCksIGxhYmVsWSk7XG5cbiAgICBjb25zdCBiYWxhbmNlVGV4dCA9XG4gICAgICBkaWZmID09PSAwXG4gICAgICAgID8gJ0JBTEFOQ0VEJ1xuICAgICAgICA6IGRpZmYgPiAwXG4gICAgICAgID8gYEZSRUUgKyR7ZGlmZn1gXG4gICAgICAgIDogYFNMQVZFICske01hdGguYWJzKGRpZmYpfWA7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gZGlmZiA9PT0gMCA/IFBBTEVUVEUuZ29sZCA6IGRpZmYgPiAwID8gUEFMRVRURS5mcmVlIDogUEFMRVRURS5zbGF2ZTtcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LmZvbnQgPSBgNzAwICR7Y29tcGFjdCA/IDExIDogMTJ9cHggXCJTcGVjdHJhbFwiLCBHZW9yZ2lhLCBzZXJpZmA7XG4gICAgY3R4LmZpbGxUZXh0KGJhbGFuY2VUZXh0LCBjeCwgbGFiZWxZICsgMSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdNYXAoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgbTogTWFwUmVjdCxcbiAgICBzdGF0ZTogU2ltdWxhdGlvblN0YXRlLFxuICAgIGZvY3VzUmVnaW9uczogc3RyaW5nW10sXG4gICAgY29tcGFjdDogYm9vbGVhblxuICApOiB2b2lkIHtcbiAgICAvLyBTdWJ0bGUgY2FydG9ncmFwaGljIGdyYXRpY3VsZSAobGF0aXR1ZGUgLyBsb25naXR1ZGUgbGluZXMpXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxODQsIDE2OCwgMTM4LCAwLjI4KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gNTsgaSsrKSB7XG4gICAgICBjb25zdCBneCA9IG0ueCArIChtLncgKiBpKSAvIDY7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKGd4LCBtLnkpO1xuICAgICAgY3R4LmxpbmVUbyhneCwgbS55ICsgbS5oKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gICAgZm9yIChsZXQgaiA9IDE7IGogPD0gMzsgaisrKSB7XG4gICAgICBjb25zdCBneSA9IG0ueSArIChtLmggKiBqKSAvIDQ7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKG0ueCwgZ3kpO1xuICAgICAgY3R4LmxpbmVUbyhtLnggKyBtLncsIGd5KTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcblxuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMy40KTtcblxuICAgIC8vIERyYXcgZWFjaCB0ZXJyaXRvcmlhbCBwb2x5Z29uXG4gICAgZm9yIChjb25zdCByZWdpb24gb2YgTUFQX1JFR0lPTlMpIHtcbiAgICAgIGNvbnN0IHN0YXR1cyA9IHN0YXRlLnJlZ2lvbnNbcmVnaW9uLmlkXSA/PyByZWdpb24uaW5pdGlhbFN0YXR1cztcbiAgICAgIGNvbnN0IGlzRm9jdXMgPSBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBmb2N1c1JlZ2lvbnMuaW5jbHVkZXMocmVnaW9uLmlkKTtcbiAgICAgIGNvbnN0IGlzSG92ZXJlZCA9IHRoaXMuaG92ZXJlZFJlZ2lvbklkID09PSByZWdpb24uaWQgfHwgdGhpcy5zZWxlY3RlZFJlZ2lvbklkID09PSByZWdpb24uaWQ7XG5cbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICB0aGlzLnRyYWNlUG9seWdvbihjdHgsIHJlZ2lvbi5wb2ludHMsIG0pO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IHRoaXMuZ2V0U3RhdHVzRmlsbChzdGF0dXMsIGlzSG92ZXJlZCk7XG4gICAgICBjdHguZmlsbCgpO1xuXG4gICAgICAvLyBTdWJ0bGUgZGlhZ29uYWwgaGF0Y2ggb24gUG9wdWxhciBTb3ZlcmVpZ250eSBvciBVbm9yZ2FuaXplZCB0ZXJyaXRvcmllcyBmb3IgaW5zdGFudCB2aXN1YWwgY2xhcml0eVxuICAgICAgaWYgKHN0YXR1cyA9PT0gJ3BvcHVsYXInIHx8IHN0YXR1cyA9PT0gJ3Vub3JnYW5pemVkJykge1xuICAgICAgICBjdHguc2F2ZSgpO1xuICAgICAgICBjdHguY2xpcCgpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPVxuICAgICAgICAgIHN0YXR1cyA9PT0gJ3BvcHVsYXInXG4gICAgICAgICAgICA/ICdyZ2JhKDEzNSwgODksIDI2LCAwLjIyKSdcbiAgICAgICAgICAgIDogJ3JnYmEoOTAsIDgyLCA2OCwgMC4xNiknO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICAgICAgY29uc3Qgc3RlcCA9IDg7XG4gICAgICAgIGZvciAobGV0IGQgPSAtbS5oOyBkIDwgbS53ICsgbS5oOyBkICs9IHN0ZXApIHtcbiAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgY3R4Lm1vdmVUbyhtLnggKyBkLCBtLnkpO1xuICAgICAgICAgIGN0eC5saW5lVG8obS54ICsgZCAtIG0uaCwgbS55ICsgbS5oKTtcbiAgICAgICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICAgIH1cbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ3Jpc3AgcmVnaW9uIGJvcmRlclxuICAgICAgdGhpcy50cmFjZVBvbHlnb24oY3R4LCByZWdpb24ucG9pbnRzLCBtKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGlzSG92ZXJlZFxuICAgICAgICA/IFBBTEVUVEUuaW5rXG4gICAgICAgIDogaXNGb2N1c1xuICAgICAgICA/IGByZ2JhKDE4NCwgMTQ2LCA1OCwgJHswLjY1ICsgcHVsc2UgKiAwLjM1fSlgXG4gICAgICAgIDogJ3JnYmEoMzEsIDM2LCA0NSwgMC41MiknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IGlzSG92ZXJlZCA/IDIuMiA6IGlzRm9jdXMgPyAyLjEgOiAxLjE7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIC8vIERyZWQgU2NvdHQganVkaWNpYWwgcmlwcGxlIGFjcm9zcyB3ZXN0ZXJuIHRlcnJpdG9yaWVzXG4gICAgaWYgKHN0YXRlLmRyZWRTY290dFJpcHBsZSkge1xuICAgICAgY29uc3QgY3ggPSBtLnggKyBtLncgKiAwLjQwO1xuICAgICAgY29uc3QgY3kgPSBtLnkgKyBtLmggKiAwLjQ0O1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyOyBpKyspIHtcbiAgICAgICAgY29uc3QgcGhhc2UgPSAodGhpcy5lbGFwc2VkICogMC40NSArIGkgKiAwLjUpICUgMTtcbiAgICAgICAgY29uc3QgciA9IHBoYXNlICogbS53ICogMC4zMjtcbiAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguYXJjKGN4LCBjeSwgciwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBgcmdiYSgxNTgsIDU5LCA1OSwgJHsoMSAtIHBoYXNlKSAqIDAuNDV9KWA7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgICBjdHguc2V0TGluZURhc2goWzUsIDVdKTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgICBjdHgucmVzdG9yZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIERyYXcgdGhlIDM2XHUwMEIwMzAnIE1pc3NvdXJpIENvbXByb21pc2UgTGluZVxuICAgIHRoaXMuZHJhd0NvbXByb21pc2VMaW5lKGN0eCwgbSwgc3RhdGUsIGNvbXBhY3QpO1xuXG4gICAgLy8gQmxlZWRpbmcgS2Fuc2FzIGNvbmZsaWN0IHNwYXJrc1xuICAgIGlmIChzdGF0ZS5ibGVlZGluZ0thbnNhcykge1xuICAgICAgY29uc3Qga3ggPSBtLnggKyBtLncgKiAwLjQ3O1xuICAgICAgY29uc3Qga3kgPSBtLnkgKyBtLmggKiAwLjQ3O1xuICAgICAgY29uc3QgcmluZ1IgPSA3ICsgcHVsc2UgKiA4O1xuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoa3gsIGt5LCByaW5nUiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gYHJnYmEoMTU4LCA1OSwgNTksICR7MC44NSAtIHB1bHNlICogMC40NX0pYDtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gUEFMRVRURS5zbGF2ZURhcms7XG4gICAgICBjdHguZm9udCA9IGA3MDAgJHtjb21wYWN0ID8gOSA6IDEwfXB4IFwiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWZgO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdib3R0b20nO1xuICAgICAgY3R4LmZpbGxUZXh0KCdcdTI2QTEgQkxFRURJTkcgS0FOU0FTJywga3gsIGt5IC0gMTEpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9XG5cbiAgICAvLyBSZWdpb24gbGFiZWxzIChkcmF3biBhYm92ZSBwb2x5Z29ucyBhbmQgbGluZXMgZm9yIGNyaXNwIHJlYWRhYmlsaXR5KVxuICAgIGZvciAoY29uc3QgcmVnaW9uIG9mIE1BUF9SRUdJT05TKSB7XG4gICAgICBjb25zdCBzdGF0dXMgPSBzdGF0ZS5yZWdpb25zW3JlZ2lvbi5pZF0gPz8gcmVnaW9uLmluaXRpYWxTdGF0dXM7XG4gICAgICBjb25zdCBseCA9IG0ueCArIHJlZ2lvbi5sYWJlbFBvc1swXSAqIG0udztcbiAgICAgIGNvbnN0IGx5ID0gbS55ICsgcmVnaW9uLmxhYmVsUG9zWzFdICogbS5oO1xuICAgICAgY29uc3QgZm9udFNpemUgPSBjb21wYWN0XG4gICAgICAgID8gcmVnaW9uLnNtYWxsTGFiZWwgPyA3LjIgOiA4LjJcbiAgICAgICAgOiByZWdpb24uc21hbGxMYWJlbCA/IDkuNSA6IDExO1xuXG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LmZvbnQgPSBgNzAwICR7Zm9udFNpemV9cHggXCJTcGVjdHJhbFwiLCBHZW9yZ2lhLCBzZXJpZmA7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG5cbiAgICAgIGNvbnN0IGRhcmtCZyA9XG4gICAgICAgIHN0YXR1cyA9PT0gJ2ZyZWUnIHx8XG4gICAgICAgIHN0YXR1cyA9PT0gJ3NsYXZlJyB8fFxuICAgICAgICBzdGF0dXMgPT09ICdyZXBfMTg2MCcgfHxcbiAgICAgICAgc3RhdHVzID09PSAnc2RlbV8xODYwJyB8fFxuICAgICAgICBzdGF0dXMgPT09ICduZGVtXzE4NjAnO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gZGFya0JnID8gJyNGQUY2RUMnIDogUEFMRVRURS5pbms7XG4gICAgICBpZiAoZGFya0JnKSB7XG4gICAgICAgIGN0eC5zaGFkb3dDb2xvciA9ICdyZ2JhKDIwLCAyNCwgMzAsIDAuNTUpJztcbiAgICAgICAgY3R4LnNoYWRvd0JsdXIgPSAyO1xuICAgICAgfVxuICAgICAgY3R4LmZpbGxUZXh0KHJlZ2lvbi5zaG9ydExhYmVsLCBseCwgbHkpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9XG5cbiAgICAvLyBEZWNvcmF0aXZlIENvbXBhc3MgUm9zZSAoYm90dG9tLWxlZnQgUGFjaWZpYyBjb3JuZXIpXG4gICAgdGhpcy5kcmF3Q29tcGFzc1Jvc2UoY3R4LCBtLnggKyBtLncgKiAwLjA3NSwgbS55ICsgbS5oICogMC44NSwgY29tcGFjdCA/IDEzIDogMTgpO1xuXG4gICAgLy8gTWFwIExlZ2VuZCAoYm90dG9tLXJpZ2h0IC8gYm90dG9tLWNlbnRlcilcbiAgICB0aGlzLmRyYXdMZWdlbmQoY3R4LCBtLCBzdGF0ZSwgY29tcGFjdCk7XG5cbiAgICAvLyBIb3ZlciAvIFRhcCBSZWdpb24gSW5zcGVjdG9yIFRvb2x0aXBcbiAgICBjb25zdCBhY3RpdmVJZCA9IHRoaXMuaG92ZXJlZFJlZ2lvbklkID8/IHRoaXMuc2VsZWN0ZWRSZWdpb25JZDtcbiAgICBpZiAoYWN0aXZlSWQpIHtcbiAgICAgIGNvbnN0IHJlZyA9IE1BUF9SRUdJT05TLmZpbmQoKHIpID0+IHIuaWQgPT09IGFjdGl2ZUlkKTtcbiAgICAgIGlmIChyZWcpIHtcbiAgICAgICAgdGhpcy5kcmF3VG9vbHRpcChjdHgsIG0sIHJlZywgc3RhdGUucmVnaW9uc1tyZWcuaWRdID8/IHJlZy5pbml0aWFsU3RhdHVzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdDb21wcm9taXNlTGluZShcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICBtOiBNYXBSZWN0LFxuICAgIHN0YXRlOiBTaW11bGF0aW9uU3RhdGUsXG4gICAgY29tcGFjdDogYm9vbGVhblxuICApOiB2b2lkIHtcbiAgICBpZiAoc3RhdGUubGluZVN0YXR1cyA9PT0gJ25vbmUnKSByZXR1cm47XG5cbiAgICBjb25zdCB5ID0gbS55ICsgQ09NUFJPTUlTRV9MSU5FX1kgKiBtLmg7XG4gICAgY29uc3QgeFN0YXJ0ID1cbiAgICAgIHN0YXRlLmxpbmVTdGF0dXMgPT09ICdleHRlbmRlZCdcbiAgICAgICAgPyBtLnggKyAwLjA1ICogbS53XG4gICAgICAgIDogbS54ICsgQ09NUFJPTUlTRV9MSU5FX1hfU1RBUlQgKiBtLnc7XG4gICAgY29uc3QgeEVuZCA9IG0ueCArIENPTVBST01JU0VfTElORV9YX0VORCAqIG0udztcblxuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oeFN0YXJ0LCB5KTtcbiAgICBjdHgubGluZVRvKHhFbmQsIHkpO1xuXG4gICAgaWYgKHN0YXRlLmxpbmVTdGF0dXMgPT09ICdhY3RpdmUnIHx8IHN0YXRlLmxpbmVTdGF0dXMgPT09ICdleHRlbmRlZCcpIHtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IFBBTEVUVEUuZ29sZDtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBTdWJ0bGUgZ2xvdyB1bmRlcmxheVxuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjEyLCAxNzIsIDc4LCAwLjM1KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gNztcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLmxpbmVTdGF0dXMgPT09ICdyZXBlYWxlZCcpIHtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNywgNl0pO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gUEFMRVRURS5zbGF2ZTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjY7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguc2V0TGluZURhc2goW10pO1xuXG4gICAgICAvLyBTbWFsbCBmcmFjdHVyZSBzbGFzaCBtYXJrc1xuICAgICAgZm9yIChsZXQgZnggPSB4U3RhcnQgKyAyNDsgZnggPCB4RW5kIC0gMTY7IGZ4ICs9IDM4KSB7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4Lm1vdmVUbyhmeCAtIDQsIHkgLSA1KTtcbiAgICAgICAgY3R4LmxpbmVUbyhmeCArIDQsIHkgKyA1KTtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gUEFMRVRURS5zbGF2ZURhcms7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAxLjY7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHN0YXRlLmxpbmVTdGF0dXMgPT09ICdzdHJ1Y2tfZG93bicpIHtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNCwgN10pO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTU4LCA1OSwgNTksIDAuNzIpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjI7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguc2V0TGluZURhc2goW10pO1xuICAgIH1cblxuICAgIC8vIENyaXNwIHBpbGwgYmFkZ2Ugb24gdGhlIGxpbmVcbiAgICBjb25zdCBiYWRnZVRleHQgPVxuICAgICAgc3RhdGUubGluZVN0YXR1cyA9PT0gJ2FjdGl2ZSdcbiAgICAgICAgPyBcIjM2XHUwMEIwMzAnIE4gXHUwMEI3IE1JU1NPVVJJIENPTVBST01JU0UgTElORVwiXG4gICAgICAgIDogc3RhdGUubGluZVN0YXR1cyA9PT0gJ2V4dGVuZGVkJ1xuICAgICAgICA/IFwiMzZcdTAwQjAzMCcgTiBcdTAwQjcgRVhURU5ERUQgVE8gUEFDSUZJQ1wiXG4gICAgICAgIDogc3RhdGUubGluZVN0YXR1cyA9PT0gJ3JlcGVhbGVkJ1xuICAgICAgICA/IFwiMzZcdTAwQjAzMCcgUkVQRUFMRUQgKDE4NTQpXCJcbiAgICAgICAgOiBcIjM2XHUwMEIwMzAnIFNUUlVDSyBET1dOIChEUkVEIFNDT1RUKVwiO1xuXG4gICAgY3R4LmZvbnQgPSBgNzAwICR7Y29tcGFjdCA/IDguNSA6IDEwfXB4IFwiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWZgO1xuICAgIGNvbnN0IHR3ID0gY3R4Lm1lYXN1cmVUZXh0KGJhZGdlVGV4dCkud2lkdGg7XG4gICAgY29uc3QgYncgPSB0dyArIDEyO1xuICAgIGNvbnN0IGJoID0gY29tcGFjdCA/IDE1IDogMTc7XG4gICAgY29uc3QgYnggPSBNYXRoLm1heChtLnggKyA2LCB4U3RhcnQgKyAoeEVuZCAtIHhTdGFydCkgKiAwLjQyIC0gYncgKiAwLjUpO1xuICAgIGNvbnN0IGJ5ID0geSAtIGJoICogMC41O1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9XG4gICAgICBzdGF0ZS5saW5lU3RhdHVzID09PSAnYWN0aXZlJyB8fCBzdGF0ZS5saW5lU3RhdHVzID09PSAnZXh0ZW5kZWQnXG4gICAgICAgID8gJyNGQUY2RUMnXG4gICAgICAgIDogJyNGQkVBRTgnO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9XG4gICAgICBzdGF0ZS5saW5lU3RhdHVzID09PSAnYWN0aXZlJyB8fCBzdGF0ZS5saW5lU3RhdHVzID09PSAnZXh0ZW5kZWQnXG4gICAgICAgID8gUEFMRVRURS5nb2xkXG4gICAgICAgIDogUEFMRVRURS5zbGF2ZTtcbiAgICBjdHgubGluZVdpZHRoID0gMS4yO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgucm91bmRSZWN0KGJ4LCBieSwgYncsIGJoLCAzKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGN0eC5maWxsU3R5bGUgPVxuICAgICAgc3RhdGUubGluZVN0YXR1cyA9PT0gJ2FjdGl2ZScgfHwgc3RhdGUubGluZVN0YXR1cyA9PT0gJ2V4dGVuZGVkJ1xuICAgICAgICA/ICcjNkU1MzE2J1xuICAgICAgICA6IFBBTEVUVEUuc2xhdmVEYXJrO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LmZpbGxUZXh0KGJhZGdlVGV4dCwgYnggKyBidyAqIDAuNSwgYnkgKyBiaCAqIDAuNSArIDAuNSk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NvbXBhc3NSb3NlKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC50cmFuc2xhdGUoY3gsIGN5KTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg4MywgOTAsIDEwNCwgMC40OCknO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgxODQsIDE0NiwgNTgsIDAuNTUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMTtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKDAsIDAsIHIgKiAwLjcyLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gTm9ydGgtU291dGggJiBFYXN0LVdlc3QgbmVlZGxlc1xuICAgIGNvbnN0IGRpcnMgPSBbXG4gICAgICBbMCwgLXJdLFxuICAgICAgW3IgKiAwLjgsIDBdLFxuICAgICAgWzAsIHIgKiAwLjhdLFxuICAgICAgWy1yICogMC44LCAwXSxcbiAgICBdO1xuICAgIGRpcnMuZm9yRWFjaCgoW2R4LCBkeV0sIGkpID0+IHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMCwgMCk7XG4gICAgICBjdHgubGluZVRvKGR4LCBkeSk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBpID09PSAwID8gUEFMRVRURS5pbmsgOiAncmdiYSg4MywgOTAsIDEwNCwgMC41KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gaSA9PT0gMCA/IDEuNiA6IDE7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfSk7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gUEFMRVRURS5pbmtNdXRlZDtcbiAgICBjdHguZm9udCA9ICc3MDAgOXB4IFwiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ2JvdHRvbSc7XG4gICAgY3R4LmZpbGxUZXh0KCdOJywgMCwgLXIgLSAxKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3TGVnZW5kKFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIG06IE1hcFJlY3QsXG4gICAgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSxcbiAgICBjb21wYWN0OiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGlzMTg2MCA9IE9iamVjdC52YWx1ZXMoc3RhdGUucmVnaW9ucykuc29tZShcbiAgICAgIChzKSA9PiBzID09PSAncmVwXzE4NjAnIHx8IHMgPT09ICdzZGVtXzE4NjAnIHx8IHMgPT09ICdjdV8xODYwJ1xuICAgICk7XG5cbiAgICBjb25zdCBpdGVtcyA9IGlzMTg2MFxuICAgICAgPyBbXG4gICAgICAgICAgeyBjb2xvcjogUEFMRVRURS5mcmVlLCBsYWJlbDogJ1JlcHVibGljYW4nIH0sXG4gICAgICAgICAgeyBjb2xvcjogUEFMRVRURS5zbGF2ZSwgbGFiZWw6ICdTLiBEZW1vY3JhdCcgfSxcbiAgICAgICAgICB7IGNvbG9yOiBQQUxFVFRFLnBvcHVsYXIsIGxhYmVsOiAnQ29uc3QuIFVuaW9uJyB9LFxuICAgICAgICAgIHsgY29sb3I6IFBBTEVUVEUubmRlbSwgbGFiZWw6ICdOLiBEZW1vY3JhdCcgfSxcbiAgICAgICAgXVxuICAgICAgOiBbXG4gICAgICAgICAgeyBjb2xvcjogUEFMRVRURS5mcmVlLCBsYWJlbDogJ0ZyZWUgU3RhdGUnIH0sXG4gICAgICAgICAgeyBjb2xvcjogUEFMRVRURS5zbGF2ZSwgbGFiZWw6ICdTbGF2ZSBTdGF0ZScgfSxcbiAgICAgICAgICB7IGNvbG9yOiBQQUxFVFRFLnBvcHVsYXIsIGxhYmVsOiAnUG9wLiBTb3YuIC8gQ29udGVzdGVkJyB9LFxuICAgICAgICAgIHsgY29sb3I6IFBBTEVUVEUudW5vcmdhbml6ZWQsIGxhYmVsOiAnVGVycml0b3J5JyB9LFxuICAgICAgICBdO1xuXG4gICAgY29uc3QgZm9udFNpemUgPSBjb21wYWN0ID8gOSA6IDEwLjU7XG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguZm9udCA9IGA3MDAgJHtmb250U2l6ZX1weCBcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmYDtcblxuICAgIGNvbnN0IHN3ID0gY29tcGFjdCA/IDggOiAxMDtcbiAgICBjb25zdCBnYXAgPSBjb21wYWN0ID8gOCA6IDEyO1xuICAgIGxldCB0b3RhbFcgPSAxNDtcbiAgICBjb25zdCB3aWR0aHMgPSBpdGVtcy5tYXAoKGl0KSA9PiB7XG4gICAgICBjb25zdCB3ID0gc3cgKyA1ICsgY3R4Lm1lYXN1cmVUZXh0KGl0LmxhYmVsKS53aWR0aDtcbiAgICAgIHRvdGFsVyArPSB3ICsgZ2FwO1xuICAgICAgcmV0dXJuIHc7XG4gICAgfSk7XG4gICAgdG90YWxXIC09IGdhcDtcblxuICAgIGNvbnN0IGx4ID0gbS54ICsgTWF0aC5tYXgoNCwgKG0udyAtIHRvdGFsVykgKiAwLjUpO1xuICAgIGNvbnN0IGx5ID0gbS55ICsgbS5oIC0gKGNvbXBhY3QgPyAxNyA6IDIwKTtcbiAgICBjb25zdCBsaCA9IGNvbXBhY3QgPyAxNyA6IDIwO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1MCwgMjQ2LCAyMzYsIDAuOTIpJztcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBQQUxFVFRFLmJvcmRlcjtcbiAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LnJvdW5kUmVjdChseCwgbHksIHRvdGFsVywgbGgsIDQpO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgbGV0IGN1clggPSBseCArIDc7XG4gICAgaXRlbXMuZm9yRWFjaCgoaXQsIGlkeCkgPT4ge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGl0LmNvbG9yO1xuICAgICAgY3R4LmZpbGxSZWN0KGN1clgsIGx5ICsgKGxoIC0gc3cpICogMC41LCBzdywgc3cpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMzEsIDM2LCA0NSwgMC40NSknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDAuODtcbiAgICAgIGN0eC5zdHJva2VSZWN0KGN1clgsIGx5ICsgKGxoIC0gc3cpICogMC41LCBzdywgc3cpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gUEFMRVRURS5pbms7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2xlZnQnO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY3R4LmZpbGxUZXh0KGl0LmxhYmVsLCBjdXJYICsgc3cgKyA1LCBseSArIGxoICogMC41ICsgMC41KTtcbiAgICAgIGN1clggKz0gd2lkdGhzW2lkeF0gKyBnYXA7XG4gICAgfSk7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1Rvb2x0aXAoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgbTogTWFwUmVjdCxcbiAgICByZWdpb246IE1hcFJlZ2lvbkRlZixcbiAgICBzdGF0dXM6IFJlZ2lvblN0YXR1c1xuICApOiB2b2lkIHtcbiAgICBjb25zdCBzdGF0dXNUZXh0ID0gdGhpcy5nZXRTdGF0dXNMYWJlbChzdGF0dXMpO1xuICAgIGNvbnN0IHRpdGxlID0gYCR7cmVnaW9uLm5hbWV9IFx1MjAxNCAke3N0YXR1c1RleHR9YDtcbiAgICBjb25zdCBub3RlID0gcmVnaW9uLmRlZmF1bHROb3RlO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguZm9udCA9ICc3MDAgMTFweCBcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJztcbiAgICBjb25zdCB3MSA9IGN0eC5tZWFzdXJlVGV4dCh0aXRsZSkud2lkdGg7XG4gICAgY3R4LmZvbnQgPSAnNDAwIDEwLjVweCBcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJztcbiAgICBjb25zdCB3MiA9IGN0eC5tZWFzdXJlVGV4dChub3RlKS53aWR0aDtcblxuICAgIGNvbnN0IGJ3ID0gTWF0aC5taW4obS53IC0gMTYsIE1hdGgubWF4KHcxLCB3MikgKyAxOCk7XG4gICAgY29uc3QgYmggPSAzODtcbiAgICBjb25zdCBieCA9IE1hdGgubWF4KG0ueCArIDgsIE1hdGgubWluKG0ueCArIG0udyAtIGJ3IC0gOCwgbS54ICsgcmVnaW9uLmxhYmVsUG9zWzBdICogbS53IC0gYncgKiAwLjUpKTtcbiAgICBjb25zdCBieSA9IE1hdGgubWF4KG0ueSArIDYsIG0ueSArIDYpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDMxLCAzNiwgNDUsIDAuOTQpJztcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBQQUxFVFRFLmdvbGQ7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuMjtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LnJvdW5kUmVjdChieCwgYnksIGJ3LCBiaCwgNSk7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguZmlsbFN0eWxlID0gJyNGNUVGRTInO1xuICAgIGN0eC5mb250ID0gJzcwMCAxMXB4IFwiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICd0b3AnO1xuICAgIGN0eC5maWxsVGV4dCh0aXRsZSwgYnggKyA5LCBieSArIDYsIGJ3IC0gMTgpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjRDhDQ0I0JztcbiAgICBjdHguZm9udCA9ICc0MDAgMTAuNXB4IFwiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnO1xuICAgIGN0eC5maWxsVGV4dChub3RlLCBieCArIDksIGJ5ICsgMjEsIGJ3IC0gMTgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIHRyYWNlUG9seWdvbihjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgcHRzOiBbbnVtYmVyLCBudW1iZXJdW10sIG06IE1hcFJlY3QpOiB2b2lkIHtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgcHRzLmZvckVhY2goKFtueCwgbnldLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHB4ID0gbS54ICsgbnggKiBtLnc7XG4gICAgICBjb25zdCBweSA9IG0ueSArIG55ICogbS5oO1xuICAgICAgaWYgKGlkeCA9PT0gMCkgY3R4Lm1vdmVUbyhweCwgcHkpO1xuICAgICAgZWxzZSBjdHgubGluZVRvKHB4LCBweSk7XG4gICAgfSk7XG4gICAgY3R4LmNsb3NlUGF0aCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRTdGF0dXNGaWxsKHN0YXR1czogUmVnaW9uU3RhdHVzLCBob3ZlcmVkOiBib29sZWFuKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHN0YXR1cykge1xuICAgICAgY2FzZSAnZnJlZSc6XG4gICAgICBjYXNlICdyZXBfMTg2MCc6XG4gICAgICAgIHJldHVybiBob3ZlcmVkID8gUEFMRVRURS5mcmVlTGlnaHQgOiBQQUxFVFRFLmZyZWU7XG4gICAgICBjYXNlICdzbGF2ZSc6XG4gICAgICBjYXNlICdzZGVtXzE4NjAnOlxuICAgICAgICByZXR1cm4gaG92ZXJlZCA/IFBBTEVUVEUuc2xhdmVMaWdodCA6IFBBTEVUVEUuc2xhdmU7XG4gICAgICBjYXNlICdwb3B1bGFyJzpcbiAgICAgIGNhc2UgJ2N1XzE4NjAnOlxuICAgICAgICByZXR1cm4gaG92ZXJlZCA/IFBBTEVUVEUucG9wdWxhckxpZ2h0IDogUEFMRVRURS5wb3B1bGFyO1xuICAgICAgY2FzZSAnbmRlbV8xODYwJzpcbiAgICAgICAgcmV0dXJuIGhvdmVyZWQgPyAnIzdEOEQ5RScgOiBQQUxFVFRFLm5kZW07XG4gICAgICBjYXNlICd1bm9yZ2FuaXplZCc6XG4gICAgICAgIHJldHVybiBob3ZlcmVkID8gJyNFNURBQzInIDogUEFMRVRURS51bm9yZ2FuaXplZDtcbiAgICAgIGNhc2UgJ2ZvcmVpZ24nOlxuICAgICAgICByZXR1cm4gaG92ZXJlZCA/ICcjRUJFM0QzJyA6IFBBTEVUVEUuZm9yZWlnbjtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldFN0YXR1c0xhYmVsKHN0YXR1czogUmVnaW9uU3RhdHVzKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHN0YXR1cykge1xuICAgICAgY2FzZSAnZnJlZSc6IHJldHVybiAnRnJlZSBTdGF0ZSAvIFRlcnJpdG9yeSc7XG4gICAgICBjYXNlICdzbGF2ZSc6IHJldHVybiAnU2xhdmUgU3RhdGUgLyBUZXJyaXRvcnknO1xuICAgICAgY2FzZSAncG9wdWxhcic6IHJldHVybiAnUG9wdWxhciBTb3ZlcmVpZ250eSAvIENvbnRlc3RlZCc7XG4gICAgICBjYXNlICd1bm9yZ2FuaXplZCc6IHJldHVybiAnRmVkZXJhbCBUZXJyaXRvcnknO1xuICAgICAgY2FzZSAnZm9yZWlnbic6IHJldHVybiAnT3V0c2lkZSBVLlMuIEp1cmlzZGljdGlvbic7XG4gICAgICBjYXNlICdyZXBfMTg2MCc6IHJldHVybiAnMTg2MDogUmVwdWJsaWNhbiBCbG9jJztcbiAgICAgIGNhc2UgJ3NkZW1fMTg2MCc6IHJldHVybiAnMTg2MDogU291dGhlcm4gRGVtb2NyYXQgQmxvYyc7XG4gICAgICBjYXNlICdjdV8xODYwJzogcmV0dXJuICcxODYwOiBDb25zdGl0dXRpb25hbCBVbmlvbic7XG4gICAgICBjYXNlICduZGVtXzE4NjAnOiByZXR1cm4gJzE4NjA6IE5vcnRoZXJuIERlbW9jcmF0JztcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IENSSVNJU19UVVJOUywgSU5JVElBTF9TVEFURSB9IGZyb20gJy4vZGF0YS9jcmlzZXMnO1xuaW1wb3J0IHsgTUFQX1JFR0lPTlMgfSBmcm9tICcuL2RhdGEvbWFwUmVnaW9ucyc7XG5pbXBvcnQgeyBBdGxhc1JlbmRlcmVyIH0gZnJvbSAnLi9yZW5kZXIvYXRsYXNSZW5kZXJlcic7XG5pbXBvcnQgdHlwZSB7IENyaXNpc09wdGlvbiwgQ3Jpc2lzVHVybiwgUmVnaW9uU3RhdHVzLCBTaW11bGF0aW9uU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gYnVpbGRJbml0aWFsUmVnaW9ucygpOiBSZWNvcmQ8c3RyaW5nLCBSZWdpb25TdGF0dXM+IHtcbiAgY29uc3QgbWFwOiBSZWNvcmQ8c3RyaW5nLCBSZWdpb25TdGF0dXM+ID0ge307XG4gIGZvciAoY29uc3QgciBvZiBNQVBfUkVHSU9OUykge1xuICAgIG1hcFtyLmlkXSA9IHIuaW5pdGlhbFN0YXR1cztcbiAgfVxuICByZXR1cm4gbWFwO1xufVxuXG5jbGFzcyBDb21wcm9taXNlTGluZUdhbWUge1xuICBwdWJsaWMgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZTtcbiAgcHJpdmF0ZSByZW5kZXJlcjogQXRsYXNSZW5kZXJlcjtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0VHMgPSAwO1xuICBwcml2YXRlIHJhZklkID0gMDtcblxuICAvLyBET00gcmVmZXJlbmNlc1xuICBwcml2YXRlIGNhbnZhc0VsOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSB0aW1lbGluZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0ZW5zaW9uVmFsdWVFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGVuc2lvbkZpbGxFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdW5pdHlWYWx1ZUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwYXJ0eUxhYmVsRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG11dGVCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG11dGVJY29uRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGFuYWx5c3RQYW5lRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdW1tYXJ5T3ZlcmxheUVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGFydEJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVwbGF5QnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzdW1tYXJ5U3RhdHNFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3VtbWFyeUxlZGdlckVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdW1tYXJ5U3ludGhlc2lzRWw6IEhUTUxFbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuY2FudmFzRWwgPSB0aGlzLm11c3RHZXQ8SFRNTENhbnZhc0VsZW1lbnQ+KCdhdGxhcy1jYW52YXMnKTtcbiAgICB0aGlzLnRpbWVsaW5lRWwgPSB0aGlzLm11c3RHZXQ8SFRNTEVsZW1lbnQ+KCd0aW1lbGluZS1zdGVwcGVyJyk7XG4gICAgdGhpcy50ZW5zaW9uVmFsdWVFbCA9IHRoaXMubXVzdEdldDxIVE1MRWxlbWVudD4oJ3RlbnNpb24tdmFsdWUnKTtcbiAgICB0aGlzLnRlbnNpb25GaWxsRWwgPSB0aGlzLm11c3RHZXQ8SFRNTEVsZW1lbnQ+KCd0ZW5zaW9uLWZpbGwnKTtcbiAgICB0aGlzLnVuaXR5VmFsdWVFbCA9IHRoaXMubXVzdEdldDxIVE1MRWxlbWVudD4oJ3VuaXR5LXZhbHVlJyk7XG4gICAgdGhpcy5wYXJ0eUxhYmVsRWwgPSB0aGlzLm11c3RHZXQ8SFRNTEVsZW1lbnQ+KCdwYXJ0eS1sYWJlbCcpO1xuICAgIHRoaXMubXV0ZUJ0biA9IHRoaXMubXVzdEdldDxIVE1MQnV0dG9uRWxlbWVudD4oJ211dGUtYnRuJyk7XG4gICAgdGhpcy5tdXRlSWNvbkVsID0gdGhpcy5tdXN0R2V0PEhUTUxFbGVtZW50PignbXV0ZS1pY29uJyk7XG4gICAgdGhpcy5hbmFseXN0UGFuZUVsID0gdGhpcy5tdXN0R2V0PEhUTUxFbGVtZW50PignYW5hbHlzdC1wYW5lJyk7XG4gICAgdGhpcy50aXRsZU92ZXJsYXlFbCA9IHRoaXMubXVzdEdldDxIVE1MRWxlbWVudD4oJ3RpdGxlLW92ZXJsYXknKTtcbiAgICB0aGlzLnN1bW1hcnlPdmVybGF5RWwgPSB0aGlzLm11c3RHZXQ8SFRNTEVsZW1lbnQ+KCdzdW1tYXJ5LW92ZXJsYXknKTtcbiAgICB0aGlzLnN0YXJ0QnRuID0gdGhpcy5tdXN0R2V0PEhUTUxCdXR0b25FbGVtZW50Pignc3RhcnQtYnRuJyk7XG4gICAgdGhpcy5yZXBsYXlCdG4gPSB0aGlzLm11c3RHZXQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdyZXBsYXktYnRuJyk7XG4gICAgdGhpcy5zdW1tYXJ5U3RhdHNFbCA9IHRoaXMubXVzdEdldDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktc3RhdHMnKTtcbiAgICB0aGlzLnN1bW1hcnlMZWRnZXJFbCA9IHRoaXMubXVzdEdldDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktbGVkZ2VyJyk7XG4gICAgdGhpcy5zdW1tYXJ5U3ludGhlc2lzRWwgPSB0aGlzLm11c3RHZXQ8SFRNTEVsZW1lbnQ+KCdzdW1tYXJ5LXN5bnRoZXNpcycpO1xuXG4gICAgdGhpcy5yZW5kZXJlciA9IG5ldyBBdGxhc1JlbmRlcmVyKHRoaXMuY2FudmFzRWwpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoJ3RpdGxlJyk7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLmhhbmRsZVJlc2l6ZSgpO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gICAgdGhpcy5zeW5jTXV0ZUljb24oKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG5cbiAgICAvLyBFbnN1cmUgY3Jpc3AgdGV4dCBvbmNlIE9GTCBTcGVjdHJhbCBmb250cyBmaW5pc2ggbG9hZGluZ1xuICAgIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHkudGhlbigoKSA9PiB7XG4gICAgICAgIHRoaXMucmVuZGVyZXIucmVuZGVyKHRoaXMuc3RhdGUsIHRoaXMuZ2V0Q3VycmVudEZvY3VzUmVnaW9ucygpKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMubGFzdFRzID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aGlzLmxvb3ApO1xuICB9XG5cbiAgcHJpdmF0ZSBtdXN0R2V0PFQgZXh0ZW5kcyBIVE1MRWxlbWVudD4oaWQ6IHN0cmluZyk6IFQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO1xuICAgIGlmICghZWwpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyByZXF1aXJlZCBlbGVtZW50ICMke2lkfWApO1xuICAgIHJldHVybiBlbCBhcyBUO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVGcmVzaFN0YXRlKHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyk6IFNpbXVsYXRpb25TdGF0ZSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHR1cm5JbmRleDogMCxcbiAgICAgIHllYXI6IENSSVNJU19UVVJOU1swXS55ZWFyLFxuICAgICAgcGhhc2U6ICdkZWNpZGluZycsXG4gICAgICBmcmVlU2VhdHM6IElOSVRJQUxfU1RBVEUuZnJlZVNlYXRzLFxuICAgICAgc2xhdmVTZWF0czogSU5JVElBTF9TVEFURS5zbGF2ZVNlYXRzLFxuICAgICAgdGVuc2lvbjogSU5JVElBTF9TVEFURS50ZW5zaW9uLFxuICAgICAgcGFydHlVbml0eTogSU5JVElBTF9TVEFURS5wYXJ0eVVuaXR5LFxuICAgICAgcGFydHlMYWJlbDogSU5JVElBTF9TVEFURS5wYXJ0eUxhYmVsLFxuICAgICAgbGluZVN0YXR1czogJ25vbmUnLFxuICAgICAgYmxlZWRpbmdLYW5zYXM6IGZhbHNlLFxuICAgICAgZHJlZFNjb3R0UmlwcGxlOiBmYWxzZSxcbiAgICAgIHJlZ2lvbnM6IGJ1aWxkSW5pdGlhbFJlZ2lvbnMoKSxcbiAgICAgIHNlbGVjdGVkT3B0aW9uSWQ6IG51bGwsXG4gICAgICBoaXN0b3J5OiBbXSxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgbGl2ZXM6IDEsXG4gICAgICBwbGF5ZXI6IHsgcm9sZTogJ1NlbmF0ZSBIaXN0b3JpY2FsIEFuYWx5c3QnIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4gdGhpcy5oYW5kbGVSZXNpemUoKSk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zdGFydCgpKTtcbiAgICB0aGlzLnJlcGxheUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMucmVzdGFydCgpKTtcblxuICAgIHRoaXMubXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnN5bmNNdXRlSWNvbigpO1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlDbGljaygpO1xuICAgIH0pO1xuXG4gICAgLy8gUG9pbnRlciBob3ZlciAmIHRhcCBvbiBtYXAgY2FudmFzIHRvIGluc3BlY3QgcmVnaW9uc1xuICAgIHRoaXMuY2FudmFzRWwuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCAoZSkgPT4ge1xuICAgICAgY29uc3QgcmVnID0gdGhpcy5yZW5kZXJlci5oaXRUZXN0UmVnaW9uKGUuY2xpZW50WCwgZS5jbGllbnRZKTtcbiAgICAgIHRoaXMucmVuZGVyZXIuaG92ZXJlZFJlZ2lvbklkID0gcmVnID8gcmVnLmlkIDogbnVsbDtcbiAgICB9KTtcblxuICAgIHRoaXMuY2FudmFzRWwuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmxlYXZlJywgKCkgPT4ge1xuICAgICAgdGhpcy5yZW5kZXJlci5ob3ZlcmVkUmVnaW9uSWQgPSBudWxsO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jYW52YXNFbC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IHJlZyA9IHRoaXMucmVuZGVyZXIuaGl0VGVzdFJlZ2lvbihlLmNsaWVudFgsIGUuY2xpZW50WSk7XG4gICAgICB0aGlzLnJlbmRlcmVyLnNlbGVjdGVkUmVnaW9uSWQgPVxuICAgICAgICByZWcgJiYgdGhpcy5yZW5kZXJlci5zZWxlY3RlZFJlZ2lvbklkICE9PSByZWcuaWQgPyByZWcuaWQgOiBudWxsO1xuICAgICAgaWYgKHJlZykgZ2FtZUF1ZGlvLnBsYXlDbGljaygpO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnbScgfHwgZS5rZXkgPT09ICdNJykge1xuICAgICAgICBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLnN5bmNNdXRlSWNvbigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLnN0YXJ0KCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5yZXN0YXJ0KCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5zdGF0ZS5waGFzZSA9PT0gJ2RlY2lkaW5nJykge1xuICAgICAgICBpZiAoZS5rZXkgPT09ICcxJykgdGhpcy5jaG9vc2VPcHRpb24oMCk7XG4gICAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHRoaXMuY2hvb3NlT3B0aW9uKDEpO1xuICAgICAgICBlbHNlIGlmIChlLmtleSA9PT0gJzMnKSB0aGlzLmNob29zZU9wdGlvbigyKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5waGFzZSA9PT0gJ2ltcGFjdCcpIHtcbiAgICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5uZXh0VHVybigpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVJlc2l6ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBwYXJlbnQgPSB0aGlzLmNhbnZhc0VsLnBhcmVudEVsZW1lbnQ7XG4gICAgaWYgKCFwYXJlbnQpIHJldHVybjtcbiAgICBjb25zdCByZWN0ID0gcGFyZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGlmIChyZWN0LndpZHRoID4gMCAmJiByZWN0LmhlaWdodCA+IDApIHtcbiAgICAgIHRoaXMucmVuZGVyZXIucmVzaXplKHJlY3Qud2lkdGgsIHJlY3QuaGVpZ2h0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnJlbnRUdXJuKCk6IENyaXNpc1R1cm4ge1xuICAgIHJldHVybiBDUklTSVNfVFVSTlNbTWF0aC5taW4odGhpcy5zdGF0ZS50dXJuSW5kZXgsIENSSVNJU19UVVJOUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnJlbnRGb2N1c1JlZ2lvbnMoKTogc3RyaW5nW10ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gW107XG4gICAgcmV0dXJuIHRoaXMuZ2V0Q3VycmVudFR1cm4oKS5mb2N1c1JlZ2lvbnM7XG4gIH1cblxuICBwdWJsaWMgc3RhcnQoKTogdm9pZCB7XG4gICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgZ2FtZUF1ZGlvLnBsYXlQYXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLnJlbmRlcmVyLnNlbGVjdGVkUmVnaW9uSWQgPSBudWxsO1xuICAgIHRoaXMucmVuZGVyZXIudHJpZ2dlclNlYXRUcmFuc2l0aW9uKHRoaXMuc3RhdGUuZnJlZVNlYXRzLCB0aGlzLnN0YXRlLnNsYXZlU2VhdHMpO1xuICAgIHRoaXMudGl0bGVPdmVybGF5RWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zdW1tYXJ5T3ZlcmxheUVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydCgpOiB2b2lkIHtcbiAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBnYW1lQXVkaW8ucGxheVBhcGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlRnJlc2hTdGF0ZSgncGxheWluZycpO1xuICAgIHRoaXMucmVuZGVyZXIuc2VsZWN0ZWRSZWdpb25JZCA9IG51bGw7XG4gICAgdGhpcy5yZW5kZXJlci50cmlnZ2VyU2VhdFRyYW5zaXRpb24odGhpcy5zdGF0ZS5mcmVlU2VhdHMsIHRoaXMuc3RhdGUuc2xhdmVTZWF0cyk7XG4gICAgdGhpcy50aXRsZU92ZXJsYXlFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN1bW1hcnlPdmVybGF5RWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgfVxuXG4gIHB1YmxpYyBjaG9vc2VPcHRpb24oaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGhhc2UgIT09ICdkZWNpZGluZycpIHJldHVybjtcbiAgICBjb25zdCB0dXJuID0gdGhpcy5nZXRDdXJyZW50VHVybigpO1xuICAgIGNvbnN0IG9wdCA9IHR1cm4ub3B0aW9uc1tpbmRleF07XG4gICAgaWYgKCFvcHQpIHJldHVybjtcblxuICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGNvbnN0IG9sZEZyZWUgPSB0aGlzLnN0YXRlLmZyZWVTZWF0cztcbiAgICBjb25zdCBvbGRTbGF2ZSA9IHRoaXMuc3RhdGUuc2xhdmVTZWF0cztcblxuICAgIC8vIEFwcGx5IFNlbmF0ZSAmIG1ldHJpYyB1cGRhdGVzXG4gICAgdGhpcy5zdGF0ZS5mcmVlU2VhdHMgPSBvcHQuZnJlZVNlYXRzO1xuICAgIHRoaXMuc3RhdGUuc2xhdmVTZWF0cyA9IG9wdC5zbGF2ZVNlYXRzO1xuICAgIHRoaXMuc3RhdGUudGVuc2lvbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS50ZW5zaW9uICsgb3B0LnRlbnNpb25EZWx0YSkpO1xuICAgIHRoaXMuc3RhdGUucGFydHlVbml0eSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5wYXJ0eVVuaXR5ICsgb3B0LnVuaXR5RGVsdGEpKTtcbiAgICB0aGlzLnN0YXRlLnBhcnR5TGFiZWwgPSBvcHQucGFydHlMYWJlbDtcbiAgICB0aGlzLnN0YXRlLmxpbmVTdGF0dXMgPSBvcHQubGluZVN0YXR1cztcbiAgICB0aGlzLnN0YXRlLmJsZWVkaW5nS2Fuc2FzID0gQm9vbGVhbihvcHQuYmxlZWRpbmdLYW5zYXMpO1xuICAgIHRoaXMuc3RhdGUuZHJlZFNjb3R0UmlwcGxlID0gQm9vbGVhbihvcHQuZHJlZFNjb3R0UmlwcGxlKTtcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkT3B0aW9uSWQgPSBvcHQuaWQ7XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdpbXBhY3QnO1xuXG4gICAgLy8gQXBwbHkgdGVycml0b3JpYWwgbWFwIHVwZGF0ZXNcbiAgICBmb3IgKGNvbnN0IFtyZWdJZCwgc3RhdHVzXSBvZiBPYmplY3QuZW50cmllcyhvcHQucmVnaW9uVXBkYXRlcykpIHtcbiAgICAgIHRoaXMuc3RhdGUucmVnaW9uc1tyZWdJZF0gPSBzdGF0dXM7XG4gICAgfVxuXG4gICAgLy8gU2NvcmUgdHJhY2tzIGNvbXBsZXRlZCBjcmlzZXMgKyBoaXN0b3JpY2FsIGluc2lnaHQgYm9udXNcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IG9wdC5pc0hpc3RvcmljYWwgPyAyMDAgOiAxNTA7XG5cbiAgICB0aGlzLnN0YXRlLmhpc3RvcnkucHVzaCh7XG4gICAgICB5ZWFyOiB0dXJuLnllYXIsXG4gICAgICBjcmlzaXNUaXRsZTogdHVybi50aXRsZSxcbiAgICAgIG9wdGlvbkxhYmVsOiBvcHQubGFiZWwsXG4gICAgICBpc0hpc3RvcmljYWw6IG9wdC5pc0hpc3RvcmljYWwsXG4gICAgICBmcmVlU2VhdHM6IHRoaXMuc3RhdGUuZnJlZVNlYXRzLFxuICAgICAgc2xhdmVTZWF0czogdGhpcy5zdGF0ZS5zbGF2ZVNlYXRzLFxuICAgICAgdGVuc2lvbjogdGhpcy5zdGF0ZS50ZW5zaW9uLFxuICAgICAgcGFydHlVbml0eTogdGhpcy5zdGF0ZS5wYXJ0eVVuaXR5LFxuICAgIH0pO1xuXG4gICAgLy8gQXVkaW8gJiBhbmltYXRpb24gZmVlZGJhY2tcbiAgICB0aGlzLnJlbmRlcmVyLnRyaWdnZXJTZWF0VHJhbnNpdGlvbihvbGRGcmVlLCBvbGRTbGF2ZSk7XG4gICAgZ2FtZUF1ZGlvLnBsYXlHYXZlbCgpO1xuICAgIGlmIChvcHQubGluZVN0YXR1cyA9PT0gJ3JlcGVhbGVkJyB8fCBvcHQubGluZVN0YXR1cyA9PT0gJ3N0cnVja19kb3duJykge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlDcmFjaygpO1xuICAgIH0gZWxzZSBpZiAob3B0LnRlbnNpb25EZWx0YSA+PSAxNikge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlUZW5zaW9uKCk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgfVxuXG4gIHB1YmxpYyBuZXh0VHVybigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnaW1wYWN0JykgcmV0dXJuO1xuICAgIGdhbWVBdWRpby5wbGF5UGFwZXIoKTtcblxuICAgIGlmICh0aGlzLnN0YXRlLnR1cm5JbmRleCA+PSBDUklTSVNfVFVSTlMubGVuZ3RoIC0gMSkge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5yZW5kZXJTdW1tYXJ5TW9kYWwoKTtcbiAgICAgIHRoaXMuc3VtbWFyeU92ZXJsYXlFbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc3luY1VJKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgb2xkRnJlZSA9IHRoaXMuc3RhdGUuZnJlZVNlYXRzO1xuICAgIGNvbnN0IG9sZFNsYXZlID0gdGhpcy5zdGF0ZS5zbGF2ZVNlYXRzO1xuXG4gICAgdGhpcy5zdGF0ZS50dXJuSW5kZXggKz0gMTtcbiAgICBjb25zdCBuZXh0ID0gdGhpcy5nZXRDdXJyZW50VHVybigpO1xuICAgIHRoaXMuc3RhdGUueWVhciA9IG5leHQueWVhcjtcbiAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ2RlY2lkaW5nJztcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkT3B0aW9uSWQgPSBudWxsO1xuXG4gICAgLy8gQWR2YW5jZSBiYXNlbGluZSBoaXN0b3JpY2FsIHN0YXRlIGFkbWlzc2lvbnMgYmV0d2VlbiBjcmlzZXNcbiAgICB0aGlzLnN0YXRlLmZyZWVTZWF0cyA9IG5leHQuZW50cnlGcmVlU2VhdHM7XG4gICAgdGhpcy5zdGF0ZS5zbGF2ZVNlYXRzID0gbmV4dC5lbnRyeVNsYXZlU2VhdHM7XG4gICAgaWYgKG5leHQuZW50cnlSZWdpb25VcGRhdGVzKSB7XG4gICAgICBmb3IgKGNvbnN0IFtyZWdJZCwgc3RhdHVzXSBvZiBPYmplY3QuZW50cmllcyhuZXh0LmVudHJ5UmVnaW9uVXBkYXRlcykpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5yZWdpb25zW3JlZ0lkXSA9IHN0YXR1cztcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlcmVyLnNlbGVjdGVkUmVnaW9uSWQgPSBudWxsO1xuICAgIHRoaXMucmVuZGVyZXIudHJpZ2dlclNlYXRUcmFuc2l0aW9uKG9sZEZyZWUsIG9sZFNsYXZlKTtcbiAgICB0aGlzLnN5bmNVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jTXV0ZUljb24oKTogdm9pZCB7XG4gICAgY29uc3QgbXV0ZWQgPSBnYW1lQXVkaW8uaXNNdXRlZCgpO1xuICAgIHRoaXMubXV0ZUljb25FbC5pbm5lckhUTUwgPSBtdXRlZFxuICAgICAgPyAnPHN2ZyB3aWR0aD1cIjE4XCIgaGVpZ2h0PVwiMThcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCI+PHBvbHlnb24gcG9pbnRzPVwiMTEgNSA2IDkgMiA5IDIgMTUgNiAxNSAxMSAxOSAxMSA1XCIvPjxsaW5lIHgxPVwiMjNcIiB5MT1cIjlcIiB4Mj1cIjE3XCIgeTI9XCIxNVwiLz48bGluZSB4MT1cIjE3XCIgeTE9XCI5XCIgeDI9XCIyM1wiIHkyPVwiMTVcIi8+PC9zdmc+J1xuICAgICAgOiAnPHN2ZyB3aWR0aD1cIjE4XCIgaGVpZ2h0PVwiMThcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCI+PHBvbHlnb24gcG9pbnRzPVwiMTEgNSA2IDkgMiA5IDIgMTUgNiAxNSAxMSAxOSAxMSA1XCIvPjxwYXRoIGQ9XCJNMTUuNTQgOC40NmE1IDUgMCAwIDEgMCA3LjA3XCIvPjxwYXRoIGQ9XCJNMTkuMDcgNC45M2ExMCAxMCAwIDAgMSAwIDE0LjE0XCIvPjwvc3ZnPic7XG4gICAgdGhpcy5tdXRlQnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKG11dGVkKSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNVSSgpOiB2b2lkIHtcbiAgICAvLyAxLiBUaW1lbGluZSBzdGVwcGVyXG4gICAgdGhpcy50aW1lbGluZUVsLmlubmVySFRNTCA9ICcnO1xuICAgIENSSVNJU19UVVJOUy5mb3JFYWNoKCh0dXJuLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBwaWxsLmNsYXNzTmFtZSA9ICdzdGVwLXBpbGwnO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInIHx8IGlkeCA8IHRoaXMuc3RhdGUudHVybkluZGV4KSB7XG4gICAgICAgIHBpbGwuY2xhc3NMaXN0LmFkZCgnZG9uZScpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIGlkeCA9PT0gdGhpcy5zdGF0ZS50dXJuSW5kZXgpIHtcbiAgICAgICAgcGlsbC5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICAgIH1cbiAgICAgIHBpbGwudGV4dENvbnRlbnQgPSBTdHJpbmcodHVybi55ZWFyKTtcbiAgICAgIHRoaXMudGltZWxpbmVFbC5hcHBlbmRDaGlsZChwaWxsKTtcbiAgICB9KTtcblxuICAgIC8vIDIuIE1ldHJpY3NcbiAgICB0aGlzLnRlbnNpb25WYWx1ZUVsLnRleHRDb250ZW50ID0gYCR7dGhpcy5zdGF0ZS50ZW5zaW9ufSVgO1xuICAgIHRoaXMudGVuc2lvbkZpbGxFbC5zdHlsZS53aWR0aCA9IGAke3RoaXMuc3RhdGUudGVuc2lvbn0lYDtcbiAgICB0aGlzLnVuaXR5VmFsdWVFbC50ZXh0Q29udGVudCA9IGAke3RoaXMuc3RhdGUucGFydHlVbml0eX0lYDtcbiAgICB0aGlzLnBhcnR5TGFiZWxFbC50ZXh0Q29udGVudCA9IHRoaXMuc3RhdGUucGFydHlMYWJlbDtcblxuICAgIC8vIDMuIEFuYWx5c3QgUGFuZWwgKHZpc2libGUgb25seSBkdXJpbmcgYWN0aXZlIHBsYXkgc28gbW9kYWxzIG5ldmVyIG92ZXJsYXAgdW5kZXJseWluZyBET00pXG4gICAgY29uc3Qgc2hvd1BhbmVsID0gdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBjb25zdCB3YXNIaWRkZW4gPSB0aGlzLmFuYWx5c3RQYW5lRWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFuYWx5c3RQYW5lRWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNob3dQYW5lbCk7XG4gICAgaWYgKHdhc0hpZGRlbiAhPT0gIXNob3dQYW5lbCkge1xuICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHRoaXMuaGFuZGxlUmVzaXplKCkpO1xuICAgIH1cbiAgICBpZiAoIXNob3dQYW5lbCkgcmV0dXJuO1xuXG4gICAgY29uc3QgdHVybiA9IHRoaXMuZ2V0Q3VycmVudFR1cm4oKTtcbiAgICBpZiAodGhpcy5zdGF0ZS5waGFzZSA9PT0gJ2RlY2lkaW5nJykge1xuICAgICAgdGhpcy5yZW5kZXJEZWNpc2lvblBhbmVsKHR1cm4pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjaG9zZW4gPVxuICAgICAgICB0dXJuLm9wdGlvbnMuZmluZCgobykgPT4gby5pZCA9PT0gdGhpcy5zdGF0ZS5zZWxlY3RlZE9wdGlvbklkKSA/PyB0dXJuLm9wdGlvbnNbMF07XG4gICAgICB0aGlzLnJlbmRlckltcGFjdFBhbmVsKHR1cm4sIGNob3Nlbik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEZWNpc2lvblBhbmVsKHR1cm46IENyaXNpc1R1cm4pOiB2b2lkIHtcbiAgICB0aGlzLmFuYWx5c3RQYW5lRWwuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAodHVybi5lcmFCcmlkZ2UpIHtcbiAgICAgIGNvbnN0IGJyaWRnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgYnJpZGdlLmNsYXNzTmFtZSA9ICdlcmEtYnJpZGdlJztcbiAgICAgIGJyaWRnZS50ZXh0Q29udGVudCA9IHR1cm4uZXJhQnJpZGdlO1xuICAgICAgdGhpcy5hbmFseXN0UGFuZUVsLmFwcGVuZENoaWxkKGJyaWRnZSk7XG4gICAgfVxuXG4gICAgY29uc3QgaGVhZGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgaGVhZGVyLmNsYXNzTmFtZSA9ICdjcmlzaXMtaGVhZGVyJztcbiAgICBoZWFkZXIuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy15ZWFyLXJvd1wiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNyaXNpcy15ZWFyXCI+JHt0dXJuLnllYXJ9IENSSVNJUzwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJjcmlzaXMtc3RlcC1jb3VudFwiPlR1cm4gJHt0aGlzLnN0YXRlLnR1cm5JbmRleCArIDF9IG9mICR7Q1JJU0lTX1RVUk5TLmxlbmd0aH08L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxoMiBjbGFzcz1cImNyaXNpcy10aXRsZVwiPiR7dHVybi50aXRsZX08L2gyPlxuICAgIGA7XG4gICAgdGhpcy5hbmFseXN0UGFuZUVsLmFwcGVuZENoaWxkKGhlYWRlcik7XG5cbiAgICBjb25zdCBkaWxlbW1hID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICAgIGRpbGVtbWEuY2xhc3NOYW1lID0gJ2NyaXNpcy1kaWxlbW1hJztcbiAgICBkaWxlbW1hLnRleHRDb250ZW50ID0gdHVybi5kaWxlbW1hO1xuICAgIHRoaXMuYW5hbHlzdFBhbmVFbC5hcHBlbmRDaGlsZChkaWxlbW1hKTtcblxuICAgIGNvbnN0IGJsb2NzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYmxvY3MuY2xhc3NOYW1lID0gJ2Jsb2NzLXN0cmlwJztcbiAgICB0dXJuLmJsb2NzLmZvckVhY2goKGIpID0+IHtcbiAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcm93LmNsYXNzTmFtZSA9ICdibG9jLXJvdyc7XG4gICAgICByb3cuaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwiYmxvYy1waWxsICR7Yi5jb2xvcn1cIj4ke2IuYmxvY308L3NwYW4+PHNwYW4+JHtiLnN0YW5jZX08L3NwYW4+YDtcbiAgICAgIGJsb2NzLmFwcGVuZENoaWxkKHJvdyk7XG4gICAgfSk7XG4gICAgdGhpcy5hbmFseXN0UGFuZUVsLmFwcGVuZENoaWxkKGJsb2NzKTtcblxuICAgIGNvbnN0IGxpc3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBsaXN0LmNsYXNzTmFtZSA9ICdvcHRpb25zLWxpc3QnO1xuICAgIHR1cm4ub3B0aW9ucy5mb3JFYWNoKChvcHQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBvcHRpb24tYnRuJHtvcHQuaXNIaXN0b3JpY2FsID8gJyBoaXN0b3JpY2FsJyA6ICcnfWA7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwib3B0aW9uLXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwib3B0aW9uLWxhYmVsXCI+JHtpZHggKyAxfS4gJHtvcHQubGFiZWx9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwib3B0aW9uLXRhZ1wiPiR7b3B0LnRhZ308L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8c3BhbiBjbGFzcz1cIm9wdGlvbi1zdW1tYXJ5XCI+JHtvcHQuc3VtbWFyeX08L3NwYW4+XG4gICAgICBgO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jaG9vc2VPcHRpb24oaWR4KSk7XG4gICAgICBsaXN0LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfSk7XG4gICAgdGhpcy5hbmFseXN0UGFuZUVsLmFwcGVuZENoaWxkKGxpc3QpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbXBhY3RQYW5lbCh0dXJuOiBDcmlzaXNUdXJuLCBvcHQ6IENyaXNpc09wdGlvbik6IHZvaWQge1xuICAgIHRoaXMuYW5hbHlzdFBhbmVFbC5pbm5lckhUTUwgPSAnJztcblxuICAgIGNvbnN0IGhlYWRlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGhlYWRlci5jbGFzc05hbWUgPSAnY3Jpc2lzLWhlYWRlcic7XG4gICAgaGVhZGVyLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMteWVhci1yb3dcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJjcmlzaXMteWVhclwiPiR7dHVybi55ZWFyfSBWT1RFIFJFQ09SREVEPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNyaXNpcy1zdGVwLWNvdW50XCI+VHVybiAke3RoaXMuc3RhdGUudHVybkluZGV4ICsgMX0gb2YgJHtDUklTSVNfVFVSTlMubGVuZ3RofTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGgyIGNsYXNzPVwiY3Jpc2lzLXRpdGxlXCI+JHtvcHQubGFiZWx9PC9oMj5cbiAgICBgO1xuICAgIHRoaXMuYW5hbHlzdFBhbmVFbC5hcHBlbmRDaGlsZChoZWFkZXIpO1xuXG4gICAgLy8gUmVnaW9uYWwgQ29uZ3Jlc3Npb25hbCBWb3RlIFRhbGx5XG4gICAgY29uc3Qgbm9ydGhUb3QgPSBNYXRoLm1heCgxLCBvcHQudm90ZS55ZWFOb3J0aCArIG9wdC52b3RlLm5heU5vcnRoKTtcbiAgICBjb25zdCBzb3V0aFRvdCA9IE1hdGgubWF4KDEsIG9wdC52b3RlLnllYVNvdXRoICsgb3B0LnZvdGUubmF5U291dGgpO1xuICAgIGNvbnN0IG5ZZWFQY3QgPSBNYXRoLnJvdW5kKChvcHQudm90ZS55ZWFOb3J0aCAvIG5vcnRoVG90KSAqIDEwMCk7XG4gICAgY29uc3Qgc1llYVBjdCA9IE1hdGgucm91bmQoKG9wdC52b3RlLnllYVNvdXRoIC8gc291dGhUb3QpICogMTAwKTtcblxuICAgIGNvbnN0IHZvdGVDYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdm90ZUNhcmQuY2xhc3NOYW1lID0gJ3ZvdGUtY2FyZCc7XG4gICAgdm90ZUNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInZvdGUtaGVhZGVyXCI+XG4gICAgICAgIDxzcGFuPlJlZ2lvbmFsIFNlbmF0ZSBUYWxseTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ2b3RlLWJhZGdlICR7b3B0LnZvdGUucGFzc2VkID8gJ3Bhc3NlZCcgOiAnYmxvY2tlZCd9XCI+XG4gICAgICAgICAgJHtvcHQudm90ZS5wYXNzZWQgPyAnUEFTU0VEJyA6ICdERUFETE9DSyAvIEJMT0NLRUQnfVxuICAgICAgICA8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJ2b3RlLWJhci13cmFwXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ2b3RlLWJhci1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInZvdGUtYmFyLWxhYmVsXCI+Tm9ydGg8L3NwYW4+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZvdGUtYmFyLXRyYWNrXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidm90ZS15ZWFcIiBzdHlsZT1cIndpZHRoOiR7blllYVBjdH0lXCI+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidm90ZS1uYXlcIiBzdHlsZT1cIndpZHRoOiR7MTAwIC0gblllYVBjdH0lXCI+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2b3RlLW51bXNcIj4ke29wdC52b3RlLnllYU5vcnRofVkgXHUwMEI3ICR7b3B0LnZvdGUubmF5Tm9ydGh9Tjwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ2b3RlLWJhci1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInZvdGUtYmFyLWxhYmVsXCI+U291dGg8L3NwYW4+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZvdGUtYmFyLXRyYWNrXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidm90ZS15ZWFcIiBzdHlsZT1cIndpZHRoOiR7c1llYVBjdH0lXCI+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidm90ZS1uYXlcIiBzdHlsZT1cIndpZHRoOiR7MTAwIC0gc1llYVBjdH0lXCI+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2b3RlLW51bXNcIj4ke29wdC52b3RlLnllYVNvdXRofVkgXHUwMEI3ICR7b3B0LnZvdGUubmF5U291dGh9Tjwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMuYW5hbHlzdFBhbmVFbC5hcHBlbmRDaGlsZCh2b3RlQ2FyZCk7XG5cbiAgICBjb25zdCBpbXBhY3RCb3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBpbXBhY3RCb3guY2xhc3NOYW1lID0gJ2ltcGFjdC1ib3gnO1xuICAgIGltcGFjdEJveC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaW1wYWN0LWhlYWRpbmdcIj5JbW1lZGlhdGUgQ29uc2VxdWVuY2U8L2Rpdj5cbiAgICAgIDxwIGNsYXNzPVwiaW1wYWN0LXRleHRcIj4ke29wdC5vdXRjb21lVGV4dH08L3A+XG4gICAgYDtcbiAgICB0aGlzLmFuYWx5c3RQYW5lRWwuYXBwZW5kQ2hpbGQoaW1wYWN0Qm94KTtcblxuICAgIGNvbnN0IGhpc3ROb3RlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgaGlzdE5vdGUuY2xhc3NOYW1lID0gJ2hpc3Rvcnktbm90ZSc7XG4gICAgaGlzdE5vdGUuaW5uZXJIVE1MID0gYDxzdHJvbmc+SGlzdG9yaWNhbCBJbXBhY3Q6PC9zdHJvbmc+ICR7b3B0Lmhpc3RvcmljYWxOb3RlfWA7XG4gICAgdGhpcy5hbmFseXN0UGFuZUVsLmFwcGVuZENoaWxkKGhpc3ROb3RlKTtcblxuICAgIGNvbnN0IG5leHRCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBuZXh0QnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICBuZXh0QnRuLmlkID0gJ25leHQtdHVybi1idG4nO1xuICAgIG5leHRCdG4uY2xhc3NOYW1lID0gJ3ByaW1hcnktYnRuJztcbiAgICBuZXh0QnRuLnRleHRDb250ZW50ID1cbiAgICAgIHRoaXMuc3RhdGUudHVybkluZGV4ID49IENSSVNJU19UVVJOUy5sZW5ndGggLSAxXG4gICAgICAgID8gJ1ZpZXcgMTg2MCBGaW5hbCBSZXBvcnQgXHUyMTkyJ1xuICAgICAgICA6IGBBZHZhbmNlIHRvICR7Q1JJU0lTX1RVUk5TW3RoaXMuc3RhdGUudHVybkluZGV4ICsgMV0ueWVhcn0gXHUyMTkyYDtcbiAgICBuZXh0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5uZXh0VHVybigpKTtcbiAgICB0aGlzLmFuYWx5c3RQYW5lRWwuYXBwZW5kQ2hpbGQobmV4dEJ0bik7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclN1bW1hcnlNb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBoaXN0Q291bnQgPSB0aGlzLnN0YXRlLmhpc3RvcnkuZmlsdGVyKChoKSA9PiBoLmlzSGlzdG9yaWNhbCkubGVuZ3RoO1xuICAgIHRoaXMuc3VtbWFyeVN0YXRzRWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtY2FyZFwiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQta2lja2VyXCI+RmluYWwgU2VuYXRlPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtYmlnXCI+JHt0aGlzLnN0YXRlLmZyZWVTZWF0c30gRnJlZSBcdTAwQjcgJHt0aGlzLnN0YXRlLnNsYXZlU2VhdHN9IFNsYXZlPC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1raWNrZXJcIj5TZWN0aW9uYWwgVGVuc2lvbjwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWJpZ1wiPiR7dGhpcy5zdGF0ZS50ZW5zaW9ufSU8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWNhcmRcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWtpY2tlclwiPlBhcnR5IE91dGNvbWU8L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1iaWdcIj4ke3RoaXMuc3RhdGUucGFydHlVbml0eX0lIFVuaXR5PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuc3VtbWFyeUxlZGdlckVsLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgcmVjIG9mIHRoaXMuc3RhdGUuaGlzdG9yeSkge1xuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gJ2xlZGdlci1yb3cnO1xuICAgICAgcm93LmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJsZWRnZXIteWVhclwiPiR7cmVjLnllYXJ9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImxlZGdlci1jaG9pY2VcIj4ke3JlYy5vcHRpb25MYWJlbH08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwibGVkZ2VyLXRhZ1wiPiR7cmVjLmlzSGlzdG9yaWNhbCA/ICdIaXN0b3JpY2FsJyA6ICdDb3VudGVyZmFjdHVhbCd9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIHRoaXMuc3VtbWFyeUxlZGdlckVsLmFwcGVuZENoaWxkKHJvdyk7XG4gICAgfVxuXG4gICAgdGhpcy5zdW1tYXJ5U3ludGhlc2lzRWwudGV4dENvbnRlbnQgPVxuICAgICAgYFlvdSBtYXRjaGVkICR7aGlzdENvdW50fSBvZiAke0NSSVNJU19UVVJOUy5sZW5ndGh9IGhpc3RvcmljYWwgb3V0Y29tZXMgKCR7dGhpcy5zdGF0ZS5wYXJ0eUxhYmVsfSkuIGAgK1xuICAgICAgJ0Zyb20gMTgyMCB0byAxODYwLCB3ZXN0ZXJuIGV4cGFuc2lvbiBzdGVhZGlseSBlcm9kZWQgdGhlIDM2XHUwMEIwMzBcXCcgZ2VvZ3JhcGhpYyBjb21wcm9taXNlIGxpbmUgYW5kIEZyZWVcdTIwMTNTbGF2ZSBTZW5hdGUgcGFyaXR5LiBPbmNlIHRoZSBLYW5zYXMtTmVicmFza2EgQWN0IGFuZCBEcmVkIFNjb3R0IHJ1bGluZyByZW1vdmVkIGNvbmdyZXNzaW9uYWwgY29tcHJvbWlzZSB0b29scywgbmF0aW9uYWwgcGFydGllcyBmcmFjdHVyZWQgaW50byBmb3VyIHJlZ2lvbmFsIGJsb2NzXHUyMDE0bWFraW5nIHRoZSAxODYwIGVsZWN0aW9uIHRoZSBicmVha2luZyBwb2ludCBvZiB0aGUgVW5pb24uJztcbiAgfVxuXG4gIHB1YmxpYyBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgdGhpcy5yZW5kZXJlci5zdGVwKGR0KTtcbiAgICB9XG4gICAgdGhpcy5yZW5kZXJlci5yZW5kZXIodGhpcy5zdGF0ZSwgdGhpcy5nZXRDdXJyZW50Rm9jdXNSZWdpb25zKCkpO1xuICB9XG5cbiAgcHVibGljIHBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXN1bWUoKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmxhc3RUcyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICB9XG5cbiAgcHJpdmF0ZSBsb29wID0gKHRzOiBudW1iZXIpOiB2b2lkID0+IHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCAodHMgLSB0aGlzLmxhc3RUcykgLyAxMDAwKSk7XG4gICAgdGhpcy5sYXN0VHMgPSB0cztcbiAgICBpZiAoIXRoaXMucGF1c2VkKSB7XG4gICAgICB0aGlzLnJlbmRlcmVyLnN0ZXAoZHQpO1xuICAgICAgdGhpcy5yZW5kZXJlci5yZW5kZXIodGhpcy5zdGF0ZSwgdGhpcy5nZXRDdXJyZW50Rm9jdXNSZWdpb25zKCkpO1xuICAgIH1cbiAgICB0aGlzLnJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMubG9vcCk7XG4gIH07XG5cbiAgcHJpdmF0ZSByZWdpc3RlcldpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzZWxmID0gdGhpcztcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuc3RhdGU7XG4gICAgICB9LFxuICAgICAgc2ltOiAoczogbnVtYmVyKSA9PiBzZWxmLnNpbShzKSxcbiAgICAgIHBhdXNlOiAoKSA9PiBzZWxmLnBhdXNlKCksXG4gICAgICByZXN1bWU6ICgpID0+IHNlbGYucmVzdW1lKCksXG4gICAgICBzdGFydDogKCkgPT4gc2VsZi5zdGFydCgpLFxuICAgICAgY2hvb3NlT3B0aW9uOiAoaTogbnVtYmVyKSA9PiBzZWxmLmNob29zZU9wdGlvbihpKSxcbiAgICAgIG5leHRUdXJuOiAoKSA9PiBzZWxmLm5leHRUdXJuKCksXG4gICAgICByZXN0YXJ0OiAoKSA9PiBzZWxmLnJlc3RhcnQoKSxcbiAgICB9O1xuICB9XG59XG5cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgKCkgPT4ge1xuICBuZXcgQ29tcHJvbWlzZUxpbmVHYW1lKCk7XG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7O0FBNERBLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNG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
