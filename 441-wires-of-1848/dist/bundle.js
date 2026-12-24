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

  // ../tmp/pf-build-phaser-shim-IdBgwz/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-IdBgwz/phaser-global-shim.cjs"(exports, module) {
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
  var SFX_TRACKS = {
    bgm: "assets/audio/bgm_1848.mp3",
    telegraph: "assets/audio/telegraph_click.wav",
    spark_snap: "assets/audio/spark_snap.wav",
    static_hum: "assets/audio/static_hum.wav",
    connection_rip: "assets/audio/connection_rip.wav",
    charter_sign: "assets/audio/charter_sign.wav",
    courier_send: "assets/audio/courier_send.wav",
    jam_counter: "assets/audio/jam_counter.wav",
    ui_click: "assets/audio/ui_click.wav"
  };
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "wires_1848_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load(SFX_TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    toggleMute() {
      this.audio.unlock();
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    playTelegraph() {
      this.audio.playSfx("telegraph", { volume: 0.55, jitter: 0.08, minGapMs: 85 });
    }
    playSparkSnap() {
      this.audio.playSfx("spark_snap", { volume: 0.85, jitter: 0.06, minGapMs: 180 });
    }
    playStaticHum() {
      this.audio.playSfx("static_hum", { volume: 0.55, jitter: 0.04, minGapMs: 1400 });
    }
    playConnectionRip() {
      this.audio.playSfx("connection_rip", { volume: 0.95, jitter: 0.03, minGapMs: 700 });
    }
    playCharterSign() {
      this.audio.playSfx("charter_sign", { volume: 0.85, minGapMs: 300 });
    }
    playCourierSend() {
      this.audio.playSfx("courier_send", { volume: 0.72, jitter: 0.05, minGapMs: 160 });
    }
    playJamCounter() {
      this.audio.playSfx("jam_counter", { volume: 0.72, minGapMs: 200 });
    }
    playUiClick() {
      this.audio.playSfx("ui_click", { volume: 0.48, jitter: 0.05, minGapMs: 60 });
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/data.ts
  var MONTHS_1848 = [
    "March 1848",
    "April 1848",
    "May 1848",
    "June 1848",
    "July 1848",
    "August 1848",
    "September 1848",
    "October 1848"
  ];
  var SECONDS_PER_MONTH = 22;
  var TOTAL_CAMPAIGN_SECONDS = MONTHS_1848.length * SECONDS_PER_MONTH;
  var CITY_CONFIGS = [
    {
      id: "paris",
      name: "Paris",
      subtitle: "Second Republic Assembly",
      u: 0.255,
      v: 0.505,
      keyHint: "1",
      initialLiberals: 68,
      initialArtisans: 82,
      initialNationalists: 60
    },
    {
      id: "berlin",
      name: "Berlin",
      subtitle: "Prussian National Assembly",
      u: 0.545,
      v: 0.265,
      keyHint: "2",
      initialLiberals: 74,
      initialArtisans: 62,
      initialNationalists: 70
    },
    {
      id: "vienna",
      name: "Vienna",
      subtitle: "Imperial Constitutional Diet",
      u: 0.655,
      v: 0.535,
      keyHint: "3",
      initialLiberals: 70,
      initialArtisans: 68,
      initialNationalists: 64
    },
    {
      id: "budapest",
      name: "Budapest",
      subtitle: "Diet of the Twelve Points",
      u: 0.765,
      v: 0.595,
      keyHint: "4",
      initialLiberals: 66,
      initialArtisans: 58,
      initialNationalists: 86
    },
    {
      id: "milan",
      name: "Milan",
      subtitle: "Provisional Civic Council",
      u: 0.455,
      v: 0.755,
      keyHint: "5",
      initialLiberals: 62,
      initialArtisans: 72,
      initialNationalists: 84
    }
  ];
  var WIRE_CONFIGS = [
    { id: "paris-berlin", from: "paris", to: "berlin", name: "Rhine\u2013Prussia Trunk" },
    { id: "paris-vienna", from: "paris", to: "vienna", name: "Danube\u2013Rhine Express" },
    { id: "paris-milan", from: "paris", to: "milan", name: "Alpine Pass Wire" },
    { id: "berlin-vienna", from: "berlin", to: "vienna", name: "Bohemian Rail Line" },
    { id: "vienna-budapest", from: "vienna", to: "budapest", name: "Imperial Danube Line" },
    { id: "vienna-milan", from: "vienna", to: "milan", name: "Tyrol\u2013Lombardy Wire" },
    { id: "milan-budapest", from: "milan", to: "budapest", name: "Adriatic\u2013Pannonian Spur" }
  ];
  var CHARTER_DILEMMAS = {
    paris: {
      id: "charter-paris",
      cityId: "paris",
      kicker: "Constitutional Assembly \xB7 Paris",
      title: "Franchise & National Workshops",
      body: "Urban artisans demand guaranteed public workshops and universal male suffrage, while moderate middle-class liberals fear treasury collapse and radical unrest.",
      choices: [
        {
          label: "Draft a Shared Civic Charter",
          tag: "Coalition Compromise",
          description: "Pair universal male suffrage with municipal artisan boards and balanced taxes.",
          bandwidthCost: 16,
          unityDelta: 12,
          threatDelta: -7,
          signalDelta: 18,
          ratifies: true,
          tickerLine: "PARIS RATIFIES SHARED REPUBLICAN CHARTER \u2014 ARTISANS & LIBERALS LINK ARMS"
        },
        {
          label: "Favor Property-Based Franchise",
          tag: "Liberal Priority",
          description: "Preserve fiscal caution for bourgeois reformers, but risk alienating Paris workers.",
          bandwidthCost: 6,
          unityDelta: -9,
          threatDelta: 4,
          signalDelta: 12,
          ratifies: true,
          tickerLine: "PARIS PASSES RESTRICTED FRANCHISE \u2014 BARRICADE ARTISANS PROTEST SPLIT"
        },
        {
          label: "Expand Emergency Workshops",
          tag: "Artisan Surge",
          description: "Rally urban labor enthusiastically, though conservative provinces alarm.",
          bandwidthCost: 10,
          unityDelta: 3,
          threatDelta: 8,
          signalDelta: 15,
          ratifies: true,
          tickerLine: "PARIS EXPANDS NATIONAL WORKSHOPS \u2014 CONSERVATIVE GARRISONS MOBILIZE"
        }
      ]
    },
    vienna: {
      id: "charter-vienna",
      cityId: "vienna",
      kicker: "Imperial Constitutional Diet \xB7 Vienna",
      title: "Abolition of Feudal Serfdom",
      body: "Students, liberals, and peasant delegates converge on Vienna to dismantle centuries of feudal dues and draft an imperial constitution.",
      endsSerfdom: true,
      choices: [
        {
          label: "Ratify Emancipation & Charter",
          tag: "Historic Milestone",
          description: "End feudal serfdom permanently and anchor a constitutional parliament in Vienna.",
          bandwidthCost: 18,
          unityDelta: 14,
          threatDelta: -10,
          signalDelta: 22,
          ratifies: true,
          tickerLine: "VIENNA ABOLISHES FEUDAL SERFDOM PERMANENTLY \u2014 IMPERIAL DIET CHEERS"
        },
        {
          label: "Compensated Gradual Reform",
          tag: "Moderate Pact",
          description: "End serfdom with landlord compensation to slow conservative retaliation.",
          bandwidthCost: 8,
          unityDelta: 5,
          threatDelta: -4,
          signalDelta: 14,
          ratifies: true,
          tickerLine: "VIENNA PASSES EMANCIPATION ACT \u2014 SERFDOM ENDED ACROSS HABSBURG LANDS"
        },
        {
          label: "Delay National Representation",
          tag: "Crown Concession",
          description: "Save telegraph capital now, but fracture unity with outlying provinces.",
          bandwidthCost: 0,
          unityDelta: -11,
          threatDelta: 6,
          signalDelta: 8,
          ratifies: false,
          tickerLine: "VIENNA DELAYS CONSTITUTIONAL VOTE \u2014 PROVINCIAL DELEGATES WALK OUT"
        }
      ]
    },
    berlin: {
      id: "charter-berlin",
      cityId: "berlin",
      kicker: "Prussian National Assembly \xB7 Berlin",
      title: "Civic Guard & Free Press",
      body: "Berlin delegates debate whether the new Civic Guard answers to the elected parliament or the Prussian Crown while artisans demand guild protections.",
      choices: [
        {
          label: "Parliamentary Guard & Press Charter",
          tag: "Coalition Compromise",
          description: "Unite liberal journalists and Berlin craftsmen under an accountable Civic Guard.",
          bandwidthCost: 16,
          unityDelta: 11,
          threatDelta: -6,
          signalDelta: 18,
          ratifies: true,
          tickerLine: "BERLIN RATIFIES FREE PRESS & CIVIC GUARD \u2014 NORTHERN WIRES LIGHT UP"
        },
        {
          label: "Offer Crown Veto Compromise",
          tag: "Royal Moderation",
          description: "Secure swift ratification with minimal strain, though royalists retain leverage.",
          bandwidthCost: 6,
          unityDelta: -6,
          threatDelta: 5,
          signalDelta: 12,
          ratifies: true,
          tickerLine: "BERLIN ACCEPTS ROYAL VETO CLAUSE \u2014 LIBERAL COALITION STRAINS"
        },
        {
          label: "Enforce Strict Press Censorship Ban",
          tag: "Radical Stand",
          description: "Energize student and worker clubs across Prussia at higher imperial backlash.",
          bandwidthCost: 10,
          unityDelta: 4,
          threatDelta: 7,
          signalDelta: 16,
          ratifies: true,
          tickerLine: "BERLIN DECLARES ABSOLUTE PRESS FREEDOM \u2014 PRUSSIAN GENERALS CONFER"
        }
      ]
    },
    budapest: {
      id: "charter-budapest",
      cityId: "budapest",
      kicker: "Diet of the Twelve Points \xB7 Budapest",
      title: "Danubian Borders & Minority Rights",
      body: "Hungarian constitutionalists celebrate the Twelve Points, yet disputes over rival national borders and language rights threaten to split the Danubian coalition.",
      choices: [
        {
          label: "Guarantee Equal Nationality Rights",
          tag: "Coalition Compromise",
          description: "Protect local languages and shared borders so imperial courts cannot divide the region.",
          bandwidthCost: 18,
          unityDelta: 13,
          threatDelta: -8,
          signalDelta: 20,
          ratifies: true,
          tickerLine: "BUDAPEST RATIFIES TWELVE POINTS WITH MINORITY GUARANTEES \u2014 DANUBE UNITES"
        },
        {
          label: "Assert Centralized Border Claims",
          tag: "Nationalist Hardline",
          description: "Rally Magyar patriots cheaply, but border rivalries invite conservative intervention.",
          bandwidthCost: 6,
          unityDelta: -10,
          threatDelta: 9,
          signalDelta: 14,
          ratifies: true,
          tickerLine: "BUDAPEST PRESSES RIVAL BORDER CLAIMS \u2014 IMPERIAL ARMIES EXPLOIT SPLIT"
        },
        {
          label: "Joint Vienna\u2013Budapest Customs Pact",
          tag: "Liberal Diplomacy",
          description: "Steady merchant liberals and keep Danube telegraph traffic flowing.",
          bandwidthCost: 12,
          unityDelta: 7,
          threatDelta: -3,
          signalDelta: 16,
          ratifies: true,
          tickerLine: "BUDAPEST SIGNS DANUBIAN LIBERAL ACCORD \u2014 RAIL & TELEGRAPH EXPAND"
        }
      ]
    },
    milan: {
      id: "charter-milan",
      cityId: "milan",
      kicker: "Provisional Civic Council \xB7 Milan",
      title: "Charter of the Five Days",
      body: "After driving garrisons from the barricades, Milanese artisans and northern Italian liberals must agree on a shared constitutional council.",
      choices: [
        {
          label: "Federated Constitutional Council",
          tag: "Coalition Compromise",
          description: "Bind Lombard artisans and Piedmontese liberals into a mutual defense charter.",
          bandwidthCost: 16,
          unityDelta: 12,
          threatDelta: -7,
          signalDelta: 20,
          ratifies: true,
          tickerLine: "MILAN RATIFIES FIVE DAYS CHARTER \u2014 ALPINE TELEGRAPH LINES BLAZE BRIGHT"
        },
        {
          label: "Immediate Dynastic Annexation",
          tag: "Moderate Merger",
          description: "Low bandwidth cost, but republican artisans feel sidelined from the assembly.",
          bandwidthCost: 6,
          unityDelta: -8,
          threatDelta: 4,
          signalDelta: 12,
          ratifies: true,
          tickerLine: "MILAN VOTES FOR DYNASTIC MERGER \u2014 ARTISAN CLUBS VOICE DISCONTENT"
        },
        {
          label: "Declare Civic Militia Republic",
          tag: "Barricade Defiance",
          description: "Inspire urban workers across Lombardy while drawing fierce imperial counter-pressure.",
          bandwidthCost: 10,
          unityDelta: 5,
          threatDelta: 8,
          signalDelta: 16,
          ratifies: true,
          tickerLine: "MILAN FORMS CIVIC MILITIA \u2014 IMPERIAL GARRISONS REGROUP IN QUADRILATERAL"
        }
      ]
    }
  };
  var EXTRA_CRISES = [
    {
      id: "crisis-franchise-split",
      cityId: "paris",
      kicker: "Emergency Coalition Congress \xB7 Europe",
      title: "Dispute Over Voting Franchises",
      body: "Middle-class deputies warn against rapid suffrage expansion while urban workers threaten to abandon the assemblies.",
      choices: [
        {
          label: "Mediate Phased Universal Franchise",
          tag: "Hold Coalition",
          description: "Spend correspondent capital to draft a unifying timetable across capitals.",
          bandwidthCost: 15,
          unityDelta: 10,
          threatDelta: -6,
          signalDelta: 10,
          ratifies: false,
          tickerLine: "CONGRESS MEDIATES FRANCHISE ACCORD \u2014 COALITION UNITY RECOVERS"
        },
        {
          label: "Side With Moderate Property Voters",
          tag: "Save Capital",
          description: "Preserve bandwidth, but urban labor strikes weaken assemblies.",
          bandwidthCost: 0,
          unityDelta: -10,
          threatDelta: 7,
          signalDelta: 5,
          ratifies: false,
          tickerLine: "FRANCHISE SPLIT WIDENS \u2014 CONSERVATIVE COURTS GAIN MOMENTUM"
        }
      ]
    },
    {
      id: "crisis-border-dispute",
      cityId: "budapest",
      kicker: "Emergency Coalition Congress \xB7 Central Europe",
      title: "Rival National Borders Crisis",
      body: "Competing national assemblies claim overlapping rail hubs, giving conservative monarchies an opening to regroup.",
      choices: [
        {
          label: "Broker Mutual Rail & Border Treaty",
          tag: "Hold Coalition",
          description: "Commit telegraph bandwidth to ratify neutral corridors and minority charters.",
          bandwidthCost: 15,
          unityDelta: 11,
          threatDelta: -7,
          signalDelta: 12,
          ratifies: false,
          tickerLine: "CAPITALS SIGN MUTUAL BORDER TREATY \u2014 IMPERIAL DIVIDE-AND-RULE THWARTED"
        },
        {
          label: "Let Rival Assemblies Contest Claims",
          tag: "Conserve Strain",
          description: "Avoid immediate strain, but monarchies exploit the nationalist rift.",
          bandwidthCost: 0,
          unityDelta: -12,
          threatDelta: 9,
          signalDelta: 0,
          ratifies: false,
          tickerLine: "RIVAL NATIONAL BORDERS CLASH \u2014 CONSERVATIVE MONARCHIES REGROUP"
        }
      ]
    }
  ];
  var AMBIENT_TICKER_HEADLINES = [
    "PARIS: PRINTING PRESSES RUN DAY AND NIGHT AS CONSTITUTIONAL DRAFTS CIRCULATE",
    "VIENNA: UNIVERSITY STUDENTS AND ARTISANS FORM JOINT CIVIC GUARD",
    "BERLIN: TELEGRAPH OPERATORS RELAY PARLIAMENTARY PETITIONS ACROSS PRUSSIA",
    "BUDAPEST: TWELVE POINTS READ ALOUD BEFORE PACKED CROWD ON THE DANUBE",
    "MILAN: BARRICADES HOLD AS VOLUNTEERS STRING COPPER SIGNAL WIRES",
    "EUROPE: RAIL LOCOMOTIVES CARRY NEWSPAPERS FASTER THAN IMPERIAL COURIERS"
  ];

  // src/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onSceneReadyCb;
    onSelectCb;
    mapImg;
    compassImg;
    wireGfx;
    fxGfx;
    cityVisuals = {};
    courierPool = /* @__PURE__ */ new Map();
    stormPool = /* @__PURE__ */ new Map();
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    animTime = 0;
    constructor() {
      super({ key: "MapScene" });
    }
    bind(sim, onReady, onSelect) {
      this.sim = sim;
      this.onSceneReadyCb = onReady;
      this.onSelectCb = onSelect;
    }
    preload() {
      this.load.image("europe_map", "assets/backgrounds/europe_map.png");
      this.load.image("city_emblem", "assets/sprites/city_emblem.png");
      this.load.image("courier", "assets/sprites/courier.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
      this.load.image("storm_cloud", "assets/sprites/storm_cloud.png");
    }
    create() {
      this.animTime = 0;
      this.courierPool.clear();
      this.stormPool.clear();
      this.cameras.main.setBackgroundColor("#1b150f");
      this.mapImg = this.add.image(0, 0, "europe_map").setOrigin(0.5, 0.5).setDepth(0);
      this.compassImg = this.add.image(0, 0, "compass_rose").setOrigin(0.5, 0.5).setDepth(2).setAlpha(0.86);
      this.wireGfx = this.add.graphics().setDepth(3);
      this.fxGfx = this.add.graphics().setDepth(6);
      this.cityVisuals = {};
      for (const cfg of CITY_CONFIGS) {
        const container = this.add.container(0, 0).setDepth(5);
        const ringGfx = this.add.graphics();
        const emblem = this.add.image(0, 0, "city_emblem").setOrigin(0.5, 0.5);
        const namePlate = this.add.graphics();
        const nameText = this.add.text(0, 32, cfg.name.toUpperCase(), {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#241911",
          align: "center"
        }).setOrigin(0.5, 0.5);
        const statusText = this.add.text(0, 48, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#f5ead0",
          align: "center",
          stroke: "#241911",
          strokeThickness: 3
        }).setOrigin(0.5, 0.5);
        container.add([ringGfx, emblem, namePlate, nameText, statusText]);
        this.cityVisuals[cfg.id] = {
          id: cfg.id,
          container,
          emblem,
          ringGfx,
          namePlate,
          nameText,
          statusText
        };
      }
      this.input.on("pointerdown", this.handlePointerDown, this);
      this.layout(this.scale.width, this.scale.height);
      this.scale.on("resize", this.handleResize, this);
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", this.handleResize, this);
        this.input.off("pointerdown", this.handlePointerDown, this);
        this.courierPool.clear();
        this.stormPool.clear();
      });
      if (this.onSceneReadyCb) this.onSceneReadyCb();
    }
    handleResize(gameSize) {
      this.layout(gameSize.width, gameSize.height);
    }
    layout(vw, vh) {
      const mapAspect = 2048 / 1024;
      const hudTopPad = vw < 900 ? 52 : 68;
      const hudBottomPad = vw < 900 ? 78 : 96;
      const availW = Math.max(320, vw - 16);
      const availH = Math.max(220, vh - hudTopPad - hudBottomPad);
      let drawW = availW;
      let drawH = drawW / mapAspect;
      if (drawH > availH) {
        drawH = availH;
        drawW = drawH * mapAspect;
      }
      const cx = vw * 0.5;
      const cy = hudTopPad + availH * 0.5;
      this.mapRect = { x: cx - drawW * 0.5, y: cy - drawH * 0.5, w: drawW, h: drawH };
      this.mapImg.setPosition(cx, cy).setDisplaySize(drawW, drawH);
      const compassScale = Math.max(0.24, Math.min(0.46, drawW / 2400));
      this.compassImg.setPosition(this.mapRect.x + drawW * 0.11, this.mapRect.y + drawH * 0.8).setScale(compassScale);
      const nodeScale = Math.max(0.19, Math.min(0.32, drawW / 3700));
      const plateOffsetY = Math.round(256 * nodeScale * 0.54 + 10);
      for (const cfg of CITY_CONFIGS) {
        const vis = this.cityVisuals[cfg.id];
        if (!vis) continue;
        const pt = this.mapToScreen(cfg.u, cfg.v);
        vis.container.setPosition(pt.x, pt.y);
        vis.emblem.setScale(nodeScale);
        const fontSize = vw < 900 ? 12 : 14;
        vis.nameText.setFontSize(fontSize).setPosition(0, plateOffsetY);
        vis.statusText.setFontSize(Math.max(10, fontSize - 3)).setPosition(0, plateOffsetY + 16);
        const pw = Math.max(66, vis.nameText.width + 16);
        const ph = fontSize + 7;
        vis.namePlate.clear();
        vis.namePlate.fillStyle(15918276, 0.94);
        vis.namePlate.lineStyle(1.6, 2825490, 0.92);
        vis.namePlate.fillRoundedRect(-pw * 0.5, plateOffsetY - ph * 0.5, pw, ph, 3);
        vis.namePlate.strokeRoundedRect(-pw * 0.5, plateOffsetY - ph * 0.5, pw, ph, 3);
      }
    }
    mapToScreen(u, v) {
      return {
        x: this.mapRect.x + u * this.mapRect.w,
        y: this.mapRect.y + v * this.mapRect.h
      };
    }
    handlePointerDown(pointer) {
      if (!this.sim || this.sim.screen !== "playing" || this.sim.paused) return;
      const px = pointer.x;
      const py = pointer.y;
      const cityHitR = Math.max(32, this.mapRect.w * 0.036);
      for (const cfg of CITY_CONFIGS) {
        const pt = this.mapToScreen(cfg.u, cfg.v);
        if (Math.hypot(px - pt.x, py - pt.y) <= cityHitR) {
          const alreadySelected = this.sim.selected?.kind === "city" && this.sim.selected.id === cfg.id;
          this.sim.selectCity(cfg.id);
          const city = this.sim.cities[cfg.id];
          if (!city.charterRatified && city.charterProgress >= 100) {
            this.sim.openCharterForCity(cfg.id);
          } else if (alreadySelected) {
            if (city.isOffline || city.signal < 40) {
              this.sim.boostCitySignal(cfg.id);
            } else {
              this.sim.dispatchFromCity(cfg.id);
            }
          }
          if (this.onSelectCb) this.onSelectCb();
          return;
        }
      }
      const wireHitDist = Math.max(18, this.mapRect.w * 0.018);
      let bestWire = null;
      let bestDist = wireHitDist;
      for (const wire of this.sim.wires) {
        const a = this.mapToScreen(this.sim.cities[wire.from].u, this.sim.cities[wire.from].v);
        const b = this.mapToScreen(this.sim.cities[wire.to].u, this.sim.cities[wire.to].v);
        const d = this.distToSegment(px, py, a.x, a.y, b.x, b.y);
        if (d < bestDist) {
          bestDist = d;
          bestWire = wire;
        }
      }
      if (bestWire) {
        const alreadySelected = this.sim.selected?.kind === "wire" && this.sim.selected.id === bestWire.id;
        this.sim.selectWire(bestWire.id);
        if (alreadySelected) {
          if (bestWire.status === "cut") this.sim.repairWire(bestWire.id);
          else if (bestWire.status === "jammed") this.sim.clearJamming(bestWire.id);
        }
        if (this.onSelectCb) this.onSelectCb();
      }
    }
    distToSegment(px, py, x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const lenSq = dx * dx + dy * dy;
      if (lenSq < 1e-3) return Math.hypot(px - x1, py - y1);
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
      return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    }
    update(_time, deltaMs) {
      if (!this.sim) return;
      const dt = Math.min(deltaMs / 1e3, 0.1);
      this.animTime += dt;
      this.compassImg.setRotation(Math.sin(this.animTime * 0.35) * 0.04);
      this.drawWiresAndFx();
      this.updateCityVisuals();
      this.syncCouriers();
      this.syncStorms();
    }
    drawWiresAndFx() {
      this.wireGfx.clear();
      this.fxGfx.clear();
      for (const wire of this.sim.wires) {
        const a = this.mapToScreen(this.sim.cities[wire.from].u, this.sim.cities[wire.from].v);
        const b = this.mapToScreen(this.sim.cities[wire.to].u, this.sim.cities[wire.to].v);
        const isSelected = this.sim.selected?.kind === "wire" && this.sim.selected.id === wire.id;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        const nx = -dy / Math.max(1, len);
        const ny = dx / Math.max(1, len);
        if (isSelected) {
          this.wireGfx.lineStyle(9, 15119436, 0.35);
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(a.x, a.y);
          this.wireGfx.lineTo(b.x, b.y);
          this.wireGfx.strokePath();
        }
        if (wire.status === "intact") {
          this.wireGfx.lineStyle(3.2, 2957333, 0.85);
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(a.x, a.y);
          this.wireGfx.lineTo(b.x, b.y);
          this.wireGfx.strokePath();
          this.wireGfx.lineStyle(1.4, 14198348, 0.75);
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(a.x, a.y);
          this.wireGfx.lineTo(b.x, b.y);
          this.wireGfx.strokePath();
          const step = 18;
          this.wireGfx.lineStyle(1.1, 2957333, 0.45);
          for (let d = 22; d < len - 22; d += step) {
            const t = d / len;
            const mx = a.x + dx * t;
            const my = a.y + dy * t;
            this.wireGfx.beginPath();
            this.wireGfx.moveTo(mx - nx * 3.5, my - ny * 3.5);
            this.wireGfx.lineTo(mx + nx * 3.5, my + ny * 3.5);
            this.wireGfx.strokePath();
          }
        } else if (wire.status === "cut") {
          const gap = 0.09;
          const m1x = a.x + dx * (0.5 - gap);
          const m1y = a.y + dy * (0.5 - gap);
          const m2x = a.x + dx * (0.5 + gap);
          const m2y = a.y + dy * (0.5 + gap);
          this.wireGfx.lineStyle(3, 6037526, 0.85);
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(a.x, a.y);
          this.wireGfx.lineTo(m1x, m1y);
          this.wireGfx.moveTo(m2x, m2y);
          this.wireGfx.lineTo(b.x, b.y);
          this.wireGfx.strokePath();
          const cx = (m1x + m2x) * 0.5;
          const cy = (m1y + m2y) * 0.5;
          const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 28 + wire.sparkTimer * 10);
          this.fxGfx.fillStyle(16738816, 0.35 * pulse);
          this.fxGfx.fillCircle(cx, cy, 18);
          this.fxGfx.fillStyle(16756258, 0.75 * pulse);
          this.fxGfx.fillCircle(cx, cy, 8);
          this.fxGfx.lineStyle(2.2, 16747546, 0.95);
          for (let s = 0; s < 5; s++) {
            const ang = (this.animTime * 11 + s * 1.35 + wire.id.length) % (Math.PI * 2);
            const r1 = 6 + s * 7 % 6;
            const r2 = 15 + (Math.floor(this.animTime * 20) + s * 5) % 10;
            const jx = cx + Math.cos(ang) * r1;
            const jy = cy + Math.sin(ang) * r1;
            const ex = cx + Math.cos(ang + 0.25) * r2;
            const ey = cy + Math.sin(ang + 0.25) * r2;
            this.fxGfx.beginPath();
            this.fxGfx.moveTo(cx, cy);
            this.fxGfx.lineTo(jx, jy);
            this.fxGfx.lineTo(ex, ey);
            this.fxGfx.strokePath();
          }
          this.fxGfx.fillStyle(16773560, 0.95);
          this.fxGfx.fillCircle(cx, cy, 3.5);
        } else if (wire.status === "repairing") {
          this.wireGfx.lineStyle(3, 7031844, 0.75);
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(a.x, a.y);
          this.wireGfx.lineTo(b.x, b.y);
          this.wireGfx.strokePath();
          const rx = a.x + dx * wire.repairProgress;
          const ry = a.y + dy * wire.repairProgress;
          this.wireGfx.lineStyle(4, 15119436, 0.95);
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(a.x, a.y);
          this.wireGfx.lineTo(rx, ry);
          this.wireGfx.strokePath();
        } else if (wire.status === "jammed") {
          this.wireGfx.lineStyle(3.2, 7019834, 0.88);
          this.wireGfx.beginPath();
          this.wireGfx.moveTo(a.x, a.y);
          this.wireGfx.lineTo(b.x, b.y);
          this.wireGfx.strokePath();
          const segs = 14;
          this.fxGfx.lineStyle(2, 14235738, 0.85);
          this.fxGfx.beginPath();
          for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            const amp = Math.sin(t * Math.PI) * 7 * Math.sin(this.animTime * 14 + k * 1.4);
            const wx = a.x + dx * t + nx * amp;
            const wy = a.y + dy * t + ny * amp;
            if (k === 0) this.fxGfx.moveTo(wx, wy);
            else this.fxGfx.lineTo(wx, wy);
          }
          this.fxGfx.strokePath();
        }
      }
      for (const p of this.sim.pulses) {
        const a = this.mapToScreen(this.sim.cities[p.from].u, this.sim.cities[p.from].v);
        const b = this.mapToScreen(this.sim.cities[p.to].u, this.sim.cities[p.to].v);
        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;
        const tailT = Math.max(0, p.t - 0.08);
        const tx = a.x + (b.x - a.x) * tailT;
        const ty = a.y + (b.y - a.y) * tailT;
        if (p.kind === "jammed") {
          this.fxGfx.lineStyle(3.5, 14235738, 0.6);
          this.fxGfx.beginPath();
          this.fxGfx.moveTo(tx, ty);
          this.fxGfx.lineTo(px, py);
          this.fxGfx.strokePath();
          this.fxGfx.fillStyle(16742297, 0.9);
          this.fxGfx.fillCircle(px, py, 4.5);
        } else {
          const isDispatch = p.kind === "dispatch";
          const outerR = isDispatch ? 13 : 8.5;
          const innerR = isDispatch ? 5.5 : 3.5;
          this.fxGfx.lineStyle(isDispatch ? 4.5 : 2.5, 16758835, isDispatch ? 0.82 : 0.55);
          this.fxGfx.beginPath();
          this.fxGfx.moveTo(tx, ty);
          this.fxGfx.lineTo(px, py);
          this.fxGfx.strokePath();
          this.fxGfx.fillStyle(16754210, isDispatch ? 0.36 : 0.24);
          this.fxGfx.fillCircle(px, py, outerR);
          this.fxGfx.fillStyle(16774338, 0.98);
          this.fxGfx.fillCircle(px, py, innerR);
        }
      }
    }
    updateCityVisuals() {
      const baseR = Math.max(24, Math.min(36, this.mapRect.w * 0.029));
      for (const cfg of CITY_CONFIGS) {
        const city = this.sim.cities[cfg.id];
        const vis = this.cityVisuals[cfg.id];
        if (!city || !vis) continue;
        const isSelected = this.sim.selected?.kind === "city" && this.sim.selected.id === city.id;
        vis.ringGfx.clear();
        if (isSelected) {
          vis.ringGfx.lineStyle(3, 16765545, 0.9);
          vis.ringGfx.strokeCircle(0, 0, baseR + 7);
        }
        if (city.dispatchFlash > 0) {
          const rr = baseR + (1 - city.dispatchFlash) * 26;
          vis.ringGfx.lineStyle(3, 16762954, city.dispatchFlash * 0.85);
          vis.ringGfx.strokeCircle(0, 0, rr);
        }
        const sigFrac = city.signal / 100;
        const ringColor = city.isOffline ? 14235689 : city.isFading ? 8289918 : city.charterRatified ? 3902546 : 14261038;
        vis.ringGfx.lineStyle(4, 2365713, 0.5);
        vis.ringGfx.strokeCircle(0, 0, baseR + 2);
        if (sigFrac > 0.01) {
          vis.ringGfx.lineStyle(3.5, ringColor, 0.95);
          vis.ringGfx.beginPath();
          vis.ringGfx.arc(0, 0, baseR + 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sigFrac, false);
          vis.ringGfx.strokePath();
        }
        if (!city.charterRatified && city.charterProgress >= 100) {
          const beat = 0.55 + 0.45 * Math.sin(this.animTime * 6.5);
          vis.ringGfx.lineStyle(3, 16769146, beat);
          vis.ringGfx.strokeCircle(0, 0, baseR + 11 + beat * 4);
        }
        if (city.isOffline) {
          const flash = Math.sin(this.animTime * 10) > 0;
          vis.emblem.setTint(flash ? 10040115 : 5592405).setTintMode(import_phaser.default.TintModes.MULTIPLY);
          vis.emblem.setAlpha(0.75);
          vis.statusText.setText("OFFLINE").setColor("#ff8c7a");
        } else if (city.isFading) {
          const dim = 0.45 + 0.35 * Math.sin(this.animTime * 5.2);
          const g = Math.floor(dim * 195);
          const grayColor = g << 16 | g << 8 | g;
          vis.emblem.setTint(grayColor).setTintMode(import_phaser.default.TintModes.MULTIPLY);
          vis.emblem.setAlpha(0.68 + dim * 0.22);
          vis.statusText.setText(`STATIC ${Math.round(city.signal)}%`).setColor("#d0d0d0");
        } else {
          vis.emblem.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY).setAlpha(1);
          if (city.charterRatified) {
            vis.statusText.setText("RATIFIED \u2605").setColor("#8ef0a8");
          } else if (city.charterProgress >= 100) {
            vis.statusText.setText("CHARTER READY!").setColor("#ffe27a");
          } else {
            vis.statusText.setText(`${Math.round(city.charterProgress)}%`).setColor("#f2dfb7");
          }
        }
      }
    }
    syncCouriers() {
      const activeIds = /* @__PURE__ */ new Set();
      const courierScale = Math.max(0.14, Math.min(0.24, this.mapRect.w / 5200));
      for (const c of this.sim.couriers) {
        activeIds.add(c.id);
        let sprite = this.courierPool.get(c.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "courier").setDepth(7).setOrigin(0.5, 0.5);
          this.courierPool.set(c.id, sprite);
        }
        const a = this.mapToScreen(this.sim.cities[c.from].u, this.sim.cities[c.from].v);
        const b = this.mapToScreen(this.sim.cities[c.to].u, this.sim.cities[c.to].v);
        const x = a.x + (b.x - a.x) * c.t;
        const y = a.y + (b.y - a.y) * c.t + Math.sin(this.animTime * 14 + c.id) * 2.5;
        sprite.setPosition(x, y).setScale(courierScale);
      }
      for (const [id, sprite] of this.courierPool.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.courierPool.delete(id);
        }
      }
    }
    syncStorms() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const s of this.sim.storms) {
        activeIds.add(s.id);
        let sprite = this.stormPool.get(s.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "storm_cloud").setDepth(8).setOrigin(0.5, 0.5);
          this.stormPool.set(s.id, sprite);
        }
        const pt = this.mapToScreen(s.u, s.v);
        const targetDiam = s.radiusU * this.mapRect.w * 2.05;
        const fadeIn = Math.min(1, s.life / 2);
        const fadeOut = Math.min(1, (s.maxLife - s.life) / 2.5);
        sprite.setPosition(pt.x, pt.y).setDisplaySize(targetDiam, targetDiam).setRotation(s.rotation).setAlpha(0.76 * fadeIn * fadeOut);
      }
      for (const [id, sprite] of this.stormPool.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.stormPool.delete(id);
        }
      }
    }
  };

  // src/simulation.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  var GameSimulation = class {
    screen = "title";
    paused = false;
    victory = false;
    defeatReason = "";
    elapsed = 0;
    score = 0;
    unity = 76;
    // 0..100 Coalition Unity
    threat = 16;
    // 0..100 Conservative Regrouping Threat
    bandwidth = 82;
    // 0..100 Telegraph Bandwidth / Capital
    serfdomAbolished = false;
    chartersRatified = 0;
    cities = {};
    wires = [];
    pulses = [];
    couriers = [];
    storms = [];
    selected = null;
    activeCharter = null;
    alertMessage = null;
    alertTimer = 0;
    tickerHeadline = "MARCH 1848: BARRICADES RISE IN PARIS \u2014 TELEGRAPH WIRES HUM ACROSS EUROPE";
    tickerScrambled = false;
    rngState = 18480315;
    nextEntityId = 1;
    ambientPulseTimer = 0.8;
    sabotageTimer = 7.5;
    jamTimer = 14;
    stormTimer = 19;
    crisisTimer = 34;
    crisisIndex = 0;
    tickerTimer = 9;
    tickerIndex = 0;
    staticHumTimer = 0;
    eventListeners = [];
    constructor() {
      this.reset("title");
    }
    onEvent(cb) {
      this.eventListeners.push(cb);
      return () => {
        this.eventListeners = this.eventListeners.filter((fn) => fn !== cb);
      };
    }
    emit(ev) {
      for (const fn of this.eventListeners) fn(ev);
    }
    rand() {
      this.rngState |= 0;
      this.rngState = this.rngState + 1831565813 | 0;
      let t = Math.imul(this.rngState ^ this.rngState >>> 15, 1 | this.rngState);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    reset(targetScreen = "playing") {
      this.screen = targetScreen;
      this.paused = false;
      this.victory = false;
      this.defeatReason = "";
      this.elapsed = 0;
      this.score = 0;
      this.unity = 76;
      this.threat = 16;
      this.bandwidth = 82;
      this.serfdomAbolished = false;
      this.chartersRatified = 0;
      this.rngState = 18480315;
      this.nextEntityId = 1;
      this.cities = {};
      for (const cfg of CITY_CONFIGS) {
        this.cities[cfg.id] = {
          id: cfg.id,
          name: cfg.name,
          subtitle: cfg.subtitle,
          u: cfg.u,
          v: cfg.v,
          signal: 82 + Math.floor(this.rand() * 14),
          momentum: 38,
          charterProgress: cfg.id === "paris" ? 52 : 24 + Math.floor(this.rand() * 20),
          charterRatified: false,
          liberals: cfg.initialLiberals,
          artisans: cfg.initialArtisans,
          nationalists: cfg.initialNationalists,
          isFading: false,
          isOffline: false,
          offlineAlertCooldown: 0,
          dispatchFlash: 0
        };
      }
      this.wires = WIRE_CONFIGS.map((w) => ({
        id: w.id,
        from: w.from,
        to: w.to,
        name: w.name,
        status: "intact",
        repairProgress: 0,
        sparkTimer: 0,
        jamTimer: 0
      }));
      this.pulses = [];
      this.couriers = [];
      this.storms = [];
      this.selected = { kind: "city", id: "paris" };
      this.activeCharter = null;
      this.alertMessage = null;
      this.alertTimer = 0;
      this.ambientPulseTimer = 0.6;
      this.sabotageTimer = 7.5;
      this.jamTimer = 14;
      this.stormTimer = 19;
      this.crisisTimer = 36;
      this.crisisIndex = 0;
      this.tickerTimer = 8;
      this.tickerIndex = 0;
      this.staticHumTimer = 0;
      this.tickerScrambled = false;
      this.tickerHeadline = "MARCH 1848: BARRICADES RISE IN PARIS \u2014 TELEGRAPH WIRES HUM ACROSS EUROPE";
      this.spawnPulse("paris-vienna", "paris", "vienna", "ambient");
      this.spawnPulse("paris-berlin", "paris", "berlin", "ambient");
      this.spawnPulse("vienna-budapest", "vienna", "budapest", "ambient");
    }
    getMonthIndex() {
      return clamp(Math.floor(this.elapsed / SECONDS_PER_MONTH), 0, MONTHS_1848.length - 1);
    }
    getMonthLabel() {
      return MONTHS_1848[this.getMonthIndex()];
    }
    getWire(id) {
      return this.wires.find((w) => w.id === id);
    }
    getCityList() {
      return CITY_CONFIGS.map((c) => this.cities[c.id]);
    }
    isPointInStorm(u, v) {
      for (const s of this.storms) {
        const du = u - s.u;
        const dv = (v - s.v) * 0.56;
        if (Math.hypot(du, dv) <= s.radiusU) return true;
      }
      return false;
    }
    isWireInStorm(wire) {
      const a = this.cities[wire.from];
      const b = this.cities[wire.to];
      return this.isPointInStorm((a.u + b.u) * 0.5, (a.v + b.v) * 0.5) || this.isPointInStorm(a.u, a.v) || this.isPointInStorm(b.u, b.v);
    }
    spawnPulse(wireId, from, to, kind) {
      if (this.pulses.length > 48) return;
      const wire = this.getWire(wireId);
      if (!wire || wire.status === "cut" || wire.status === "repairing") return;
      const jammed = wire.status === "jammed";
      const inStorm = this.isWireInStorm(wire);
      const baseSpeed = kind === "dispatch" ? 0.58 : 0.34;
      const speed = baseSpeed * (jammed ? 0.25 : 1) * (inStorm ? 0.55 : 1);
      this.pulses.push({
        id: this.nextEntityId++,
        wireId,
        from,
        to,
        t: 0,
        speed,
        kind: jammed ? "jammed" : kind
      });
    }
    selectCity(cityId) {
      this.selected = { kind: "city", id: cityId };
    }
    selectWire(wireId) {
      this.selected = { kind: "wire", id: wireId };
    }
    dispatchFromCity(cityId) {
      if (this.screen !== "playing" || this.paused) return false;
      const city = this.cities[cityId];
      if (!city) return false;
      const cost = 12;
      if (this.bandwidth < cost) return false;
      this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
      city.signal = clamp(city.signal + 16, 0, 100);
      city.isOffline = false;
      city.isFading = city.signal < 35;
      city.dispatchFlash = 1;
      if (!city.charterRatified) {
        city.charterProgress = clamp(city.charterProgress + 19, 0, 100);
      }
      this.score += 35;
      let sentCount = 0;
      for (const wire of this.wires) {
        if (wire.from === cityId || wire.to === cityId) {
          if (wire.status === "intact" || wire.status === "jammed") {
            const target = wire.from === cityId ? wire.to : wire.from;
            this.spawnPulse(wire.id, cityId, target, "dispatch");
            sentCount++;
          }
        }
      }
      this.setTicker(
        `${city.name.toUpperCase()} TRANSMITS CONSTITUTIONAL DISPATCH TO ${sentCount} LINKED CAPITAL${sentCount === 1 ? "" : "S"}`
      );
      this.emit({ type: "telegraph", cityId });
      if (!city.charterRatified && city.charterProgress >= 100) {
        this.openCharterForCity(cityId);
      }
      return true;
    }
    boostCitySignal(cityId) {
      if (this.screen !== "playing" || this.paused) return false;
      const city = this.cities[cityId];
      if (!city) return false;
      const cost = 10;
      if (this.bandwidth < cost) return false;
      this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
      const wasOffline = city.isOffline;
      city.signal = clamp(city.signal + 36, 0, 100);
      city.isOffline = false;
      city.isFading = city.signal < 35;
      city.dispatchFlash = 0.85;
      this.score += wasOffline ? 50 : 20;
      this.setTicker(
        `${city.name.toUpperCase()} RELAY BOOSTED \u2014 TELEGRAPH SIGNAL RESTORED TO ${Math.round(city.signal)}%`
      );
      this.emit({ type: "telegraph", cityId });
      return true;
    }
    repairWire(wireId) {
      if (this.screen !== "playing" || this.paused) return false;
      const wire = this.getWire(wireId);
      if (!wire || wire.status !== "cut") return false;
      const cost = 16;
      if (this.bandwidth < cost) return false;
      this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
      wire.status = "repairing";
      wire.repairProgress = 0;
      this.score += 45;
      this.setTicker(`LINE CREWS SPLICING ${wire.name.toUpperCase()} TELEGRAPH COPPER`);
      this.emit({ type: "telegraph", wireId });
      return true;
    }
    sendManualCourier(wireId) {
      if (this.screen !== "playing" || this.paused) return false;
      const wire = this.getWire(wireId);
      if (!wire || wire.status !== "cut" && wire.status !== "repairing") return false;
      const cost = 8;
      if (this.bandwidth < cost) return false;
      this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
      const a = this.cities[wire.from];
      const b = this.cities[wire.to];
      const from = a.signal >= b.signal ? wire.from : wire.to;
      const to = from === wire.from ? wire.to : wire.from;
      this.couriers.push({
        id: this.nextEntityId++,
        wireId: wire.id,
        from,
        to,
        t: 0,
        speed: 0.24
      });
      this.score += 30;
      this.setTicker(
        `MANUAL COURIER RIDES ${this.cities[from].name.toUpperCase()} \u2192 ${this.cities[to].name.toUpperCase()} BYPASSING CUT LINE`
      );
      this.emit({ type: "courier_sent", wireId });
      return true;
    }
    clearJamming(wireId) {
      if (this.screen !== "playing" || this.paused) return false;
      const wire = this.getWire(wireId);
      if (!wire || wire.status !== "jammed") return false;
      const cost = 12;
      if (this.bandwidth < cost) return false;
      this.bandwidth = clamp(this.bandwidth - cost, 0, 100);
      wire.status = "intact";
      this.threat = clamp(this.threat - 3, 0, 100);
      this.score += 55;
      this.setTicker(`IMPERIAL JAMMING CLEARED ON ${wire.name.toUpperCase()} \u2014 FULL SPEED RESTORED`);
      this.emit({ type: "jam_cleared", wireId });
      return true;
    }
    openCharterForCity(cityId) {
      if (this.screen !== "playing") return false;
      const city = this.cities[cityId];
      if (!city || city.charterRatified || city.charterProgress < 100) return false;
      this.activeCharter = CHARTER_DILEMMAS[cityId];
      this.screen = "charter";
      this.emit({ type: "charter_ready", cityId });
      return true;
    }
    chooseCharterOption(choiceIndex) {
      if (this.screen !== "charter" || !this.activeCharter) return false;
      const dilemma = this.activeCharter;
      const choice = dilemma.choices[choiceIndex];
      if (!choice) return false;
      if (this.bandwidth < choice.bandwidthCost) {
        this.bandwidth = 0;
      } else {
        this.bandwidth = clamp(this.bandwidth - choice.bandwidthCost, 0, 100);
      }
      this.unity = clamp(this.unity + choice.unityDelta, 0, 100);
      this.threat = clamp(this.threat + choice.threatDelta, 0, 100);
      const city = this.cities[dilemma.cityId];
      if (city) {
        city.signal = clamp(city.signal + choice.signalDelta, 0, 100);
        city.isOffline = false;
        city.isFading = city.signal < 35;
        city.dispatchFlash = 1;
        if (choice.ratifies && !city.charterRatified) {
          city.charterRatified = true;
          city.charterProgress = 100;
          this.chartersRatified++;
          this.score += 250;
          for (const wire of this.wires) {
            if ((wire.from === city.id || wire.to === city.id) && wire.status === "intact") {
              const target = wire.from === city.id ? wire.to : wire.from;
              this.spawnPulse(wire.id, city.id, target, "dispatch");
            }
          }
        } else if (!choice.ratifies && !city.charterRatified) {
          city.charterProgress = 55;
        }
      }
      if (!this.serfdomAbolished && (dilemma.endsSerfdom && choice.ratifies || this.chartersRatified >= 2)) {
        this.serfdomAbolished = true;
        this.score += 200;
        this.emit({ type: "serfdom_ended" });
      }
      this.setTicker(choice.tickerLine);
      this.activeCharter = null;
      this.screen = "playing";
      this.emit({ type: "charter_signed", cityId: dilemma.cityId });
      this.checkEndConditions();
      return true;
    }
    triggerHazard(kind) {
      if (kind === "cut") {
        const intact = this.wires.filter((w) => w.status === "intact");
        if (intact.length > 0) {
          const w = intact[Math.floor(this.rand() * intact.length)];
          w.status = "cut";
          w.sparkTimer = 0;
          this.setTicker(`SABOTEURS CUT ${w.name.toUpperCase()} \u2014 SPARKS FLYING! REPAIR OR SEND COURIER`);
          this.emit({ type: "spark_snap", wireId: w.id });
        }
      } else if (kind === "jam") {
        const intact = this.wires.filter((w) => w.status === "intact");
        if (intact.length > 0) {
          const w = intact[Math.floor(this.rand() * intact.length)];
          w.status = "jammed";
          this.setTicker(`IMPERIAL AUTHORITIES JAMMING ${w.name.toUpperCase()} \u2014 SEVERE SIGNAL DELAY`);
          this.emit({ type: "static_hum", wireId: w.id });
        }
      } else if (kind === "storm") {
        if (this.storms.length < 2) {
          const fromLeft = this.rand() > 0.45;
          this.storms.push({
            id: this.nextEntityId++,
            u: fromLeft ? 0.12 : 0.88,
            v: 0.25 + this.rand() * 0.48,
            vx: fromLeft ? 0.022 : -0.022,
            vy: (this.rand() - 0.5) * 0.012,
            radiusU: 0.135,
            life: 0,
            maxLife: 24,
            rotation: 0
          });
          this.setTicker("SEVERE STORM SWEEPS ACROSS EUROPE \u2014 TELEGRAPH TICKER SCRAMBLING");
          this.emit({ type: "storm_spawned" });
        }
      } else if (kind === "fade") {
        const cities = this.getCityList();
        const target = cities.find((c) => !c.isOffline) ?? cities[0];
        target.signal = 22;
        target.isFading = true;
        this.emit({ type: "static_hum", cityId: target.id });
      }
    }
    triggerConnectionFailure(city) {
      city.isOffline = true;
      city.offlineAlertCooldown = 8;
      this.threat = clamp(this.threat + 6.5, 0, 100);
      this.unity = clamp(this.unity - 4.5, 0, 100);
      this.alertMessage = `CONNECTION LOST: ${city.name.toUpperCase()} \u2014 IMPERIAL REACTION SURGING`;
      this.alertTimer = 4.8;
      this.setTicker(`*** CONNECTION FAILURE: ${city.name.toUpperCase()} TELEGRAPH SILENCED ***`);
      this.emit({ type: "connection_rip", cityId: city.id, message: this.alertMessage });
    }
    setTicker(msg) {
      this.tickerHeadline = msg;
      this.tickerTimer = 11;
    }
    step(dt) {
      const safeDt = Math.min(dt, 0.1);
      if (this.screen === "title") {
        this.updateAmbientPulses(safeDt);
        this.updatePulses(safeDt, false);
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      this.elapsed += safeDt;
      if (this.alertTimer > 0) {
        this.alertTimer = Math.max(0, this.alertTimer - safeDt);
        if (this.alertTimer === 0) this.alertMessage = null;
      }
      const disruptedCount = this.wires.filter((w) => w.status === "cut" || w.status === "jammed").length;
      const regenRate = Math.max(3.6, 6.4 - disruptedCount * 0.7);
      this.bandwidth = clamp(this.bandwidth + regenRate * safeDt, 0, 100);
      for (const w of this.wires) {
        if (w.status === "repairing") {
          w.repairProgress += safeDt / 2.4;
          if (w.repairProgress >= 1) {
            w.status = "intact";
            w.repairProgress = 0;
            this.score += 40;
            this.setTicker(`${w.name.toUpperCase()} RESTORED \u2014 TELEGRAPH PULSES RESUME`);
            this.emit({ type: "wire_repaired", wireId: w.id });
          }
        } else if (w.status === "cut") {
          w.sparkTimer += safeDt;
        } else if (w.status === "jammed") {
          w.jamTimer += safeDt;
        }
      }
      let anyCityInStorm = false;
      for (let i = this.storms.length - 1; i >= 0; i--) {
        const s = this.storms[i];
        s.life += safeDt;
        s.u += s.vx * safeDt;
        s.v += s.vy * safeDt;
        s.rotation += safeDt * 0.55;
        if (s.life >= s.maxLife || s.u < -0.15 || s.u > 1.15) {
          this.storms.splice(i, 1);
        }
      }
      let offlineCities = 0;
      let fadingCities = 0;
      const difficultyScale = 1 + this.elapsed / TOTAL_CAMPAIGN_SECONDS * 0.45;
      for (const city of this.getCityList()) {
        if (city.dispatchFlash > 0) {
          city.dispatchFlash = Math.max(0, city.dispatchFlash - safeDt * 1.8);
        }
        if (city.offlineAlertCooldown > 0) {
          city.offlineAlertCooldown = Math.max(0, city.offlineAlertCooldown - safeDt);
        }
        const inStorm = this.isPointInStorm(city.u, city.v);
        if (inStorm) anyCityInStorm = true;
        const intactLinks = this.wires.filter(
          (w) => (w.from === city.id || w.to === city.id) && w.status === "intact"
        ).length;
        const decayBase = (1.85 + (intactLinks === 0 ? 1.8 : 0) + (inStorm ? 1.2 : 0)) * difficultyScale;
        const ratifiedShield = city.charterRatified ? 0.52 : 1;
        city.signal = clamp(city.signal - decayBase * ratifiedShield * safeDt, 0, 100);
        city.isFading = city.signal > 0 && city.signal < 35;
        if (city.isFading) fadingCities++;
        if (city.signal <= 0) {
          offlineCities++;
          if (!city.isOffline) {
            this.triggerConnectionFailure(city);
          }
        } else {
          city.isOffline = false;
          if (!city.charterRatified && intactLinks > 0) {
            city.charterProgress = clamp(city.charterProgress + (1.35 + intactLinks * 0.35) * safeDt, 0, 100);
          }
        }
      }
      this.tickerScrambled = anyCityInStorm || this.storms.length > 0;
      if (fadingCities > 0) {
        this.staticHumTimer -= safeDt;
        if (this.staticHumTimer <= 0) {
          this.staticHumTimer = 3.2;
          this.emit({ type: "static_hum" });
        }
      } else {
        this.staticHumTimer = 0.5;
      }
      const serfdomRelief = this.serfdomAbolished ? 0.68 : 1;
      const threatRise = (0.55 + disruptedCount * 0.42 + offlineCities * 1.35 + (this.unity < 45 ? 0.85 : 0)) * serfdomRelief * difficultyScale;
      const threatCounter = this.chartersRatified * 0.22;
      this.threat = clamp(this.threat + (threatRise - threatCounter) * safeDt, 0, 100);
      const unityDrift = offlineCities * -0.95 + fadingCities * -0.22 + (this.chartersRatified >= 2 && offlineCities === 0 ? 0.28 : 0);
      this.unity = clamp(this.unity + unityDrift * safeDt, 0, 100);
      this.score += safeDt * (3 + this.chartersRatified * 2);
      this.updateAmbientPulses(safeDt);
      this.updatePulses(safeDt, true);
      this.updateCouriers(safeDt);
      this.sabotageTimer -= safeDt;
      if (this.sabotageTimer <= 0) {
        this.sabotageTimer = 15.5 + this.rand() * 6.5;
        const cutCount = this.wires.filter((w) => w.status === "cut").length;
        if (cutCount < 2) this.triggerHazard("cut");
      }
      this.jamTimer -= safeDt;
      if (this.jamTimer <= 0) {
        this.jamTimer = 18 + this.rand() * 7;
        const jamCount = this.wires.filter((w) => w.status === "jammed").length;
        if (jamCount < 2) this.triggerHazard("jam");
      }
      this.stormTimer -= safeDt;
      if (this.stormTimer <= 0) {
        this.stormTimer = 23 + this.rand() * 8;
        this.triggerHazard("storm");
      }
      this.crisisTimer -= safeDt;
      if (this.crisisTimer <= 0 && this.screen === "playing") {
        this.crisisTimer = 38;
        const readyCity = this.getCityList().find((c) => !c.charterRatified && c.charterProgress >= 100);
        if (readyCity) {
          this.openCharterForCity(readyCity.id);
        } else if (this.crisisIndex < EXTRA_CRISES.length) {
          this.activeCharter = EXTRA_CRISES[this.crisisIndex++];
          this.screen = "charter";
          this.emit({ type: "charter_ready", cityId: this.activeCharter.cityId });
        }
      }
      this.tickerTimer -= safeDt;
      if (this.tickerTimer <= 0) {
        this.tickerTimer = 10.5;
        this.tickerHeadline = AMBIENT_TICKER_HEADLINES[this.tickerIndex % AMBIENT_TICKER_HEADLINES.length];
        this.tickerIndex++;
      }
      this.checkEndConditions();
    }
    updateAmbientPulses(dt) {
      this.ambientPulseTimer -= dt;
      if (this.ambientPulseTimer <= 0) {
        this.ambientPulseTimer = 1.45;
        const usable = this.wires.filter((w) => w.status === "intact" || w.status === "jammed");
        if (usable.length > 0) {
          const w = usable[Math.floor(this.rand() * usable.length)];
          const flip = this.rand() > 0.5;
          this.spawnPulse(w.id, flip ? w.to : w.from, flip ? w.from : w.to, "ambient");
        }
      }
    }
    updatePulses(dt, applyEffects) {
      for (let i = this.pulses.length - 1; i >= 0; i--) {
        const p = this.pulses[i];
        const wire = this.getWire(p.wireId);
        if (!wire || wire.status === "cut" || wire.status === "repairing") {
          this.pulses.splice(i, 1);
          continue;
        }
        const speedMult = wire.status === "jammed" ? 0.35 : 1;
        p.t += p.speed * speedMult * dt;
        if (p.t >= 1) {
          if (applyEffects && p.kind === "dispatch") {
            const dest = this.cities[p.to];
            if (dest) {
              dest.signal = clamp(dest.signal + 11, 0, 100);
              dest.isOffline = false;
              dest.isFading = dest.signal < 35;
              dest.dispatchFlash = 0.7;
              if (!dest.charterRatified) {
                dest.charterProgress = clamp(dest.charterProgress + 10, 0, 100);
              }
              this.score += 15;
            }
          }
          this.pulses.splice(i, 1);
        }
      }
    }
    updateCouriers(dt) {
      for (let i = this.couriers.length - 1; i >= 0; i--) {
        const c = this.couriers[i];
        c.t += c.speed * dt;
        if (c.t >= 1) {
          const dest = this.cities[c.to];
          if (dest) {
            dest.signal = clamp(dest.signal + 22, 0, 100);
            dest.isOffline = false;
            dest.isFading = dest.signal < 35;
            dest.dispatchFlash = 0.9;
            if (!dest.charterRatified) {
              dest.charterProgress = clamp(dest.charterProgress + 16, 0, 100);
            }
            this.score += 45;
            this.setTicker(`COURIER ARRIVES IN ${dest.name.toUpperCase()} \u2014 ASSEMBLY SIGNAL STEADIED`);
            this.emit({ type: "telegraph", cityId: dest.id });
          }
          this.couriers.splice(i, 1);
        }
      }
    }
    checkEndConditions() {
      if (this.screen === "gameover") return;
      const allOffline = this.getCityList().every((c) => c.isOffline);
      if (this.chartersRatified >= CITY_CONFIGS.length) {
        this.victory = true;
        this.screen = "gameover";
        this.score += 500 + Math.round(this.unity * 5);
        this.emit({ type: "gameover" });
        return;
      }
      if (this.threat >= 100) {
        this.victory = false;
        this.defeatReason = "Conservative monarchies regrouped and dissolved the constitutional assemblies.";
        this.screen = "gameover";
        this.emit({ type: "gameover" });
        return;
      }
      if (this.unity <= 0) {
        this.victory = false;
        this.defeatReason = "The fragile coalition fractured over voting franchises and rival national borders.";
        this.screen = "gameover";
        this.emit({ type: "gameover" });
        return;
      }
      if (allOffline) {
        this.victory = false;
        this.defeatReason = "All five European telegraph hubs went dark simultaneously.";
        this.screen = "gameover";
        this.emit({ type: "gameover" });
        return;
      }
      if (this.elapsed >= TOTAL_CAMPAIGN_SECONDS) {
        this.victory = this.chartersRatified >= 3;
        this.defeatReason = this.victory ? "" : "Autumn arrived before enough constitutional charters could be ratified.";
        this.screen = "gameover";
        if (this.victory) this.score += 300 + Math.round(this.unity * 4);
        this.emit({ type: "gameover" });
      }
    }
    getSummary() {
      const onlineCities = this.getCityList().filter((c) => !c.isOffline).length;
      return {
        screen: this.screen,
        score: Math.round(this.score),
        lives: onlineCities,
        unity: Math.round(this.unity),
        threat: Math.round(this.threat),
        bandwidth: Math.round(this.bandwidth),
        monthIndex: this.getMonthIndex(),
        monthLabel: this.getMonthLabel(),
        chartersRatified: this.chartersRatified,
        serfdomAbolished: this.serfdomAbolished,
        victory: this.victory,
        paused: this.paused,
        stormActive: this.tickerScrambled,
        alertMessage: this.alertMessage,
        activeCharterId: this.activeCharter?.id ?? null,
        player: {
          selectedKind: this.selected?.kind ?? null,
          selectedId: this.selected?.id ?? null
        }
      };
    }
  };

  // src/ui.ts
  var SCRAMBLE_GLYPHS = "\u2591\u2592\u2593#/%*\xA7~";
  function scrambleText(input, phase) {
    let out = "";
    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (ch === " " || ch === ":" || ch === "\u2014") {
        out += ch;
      } else if ((i * 7 + phase) % 11 < 3) {
        out += SCRAMBLE_GLYPHS[(i + phase) % SCRAMBLE_GLYPHS.length];
      } else {
        out += ch;
      }
    }
    return out;
  }
  var UIController = class {
    sim;
    audio;
    onStartCb;
    onRestartCb;
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    hudDate = document.getElementById("hud-date");
    hudPhase = document.getElementById("hud-phase");
    valUnity = document.getElementById("val-unity");
    barUnity = document.getElementById("bar-unity");
    valThreat = document.getElementById("val-threat");
    barThreat = document.getElementById("bar-threat");
    valBw = document.getElementById("val-bw");
    barBw = document.getElementById("bar-bw");
    badgeCharters = document.getElementById("badge-charters");
    badgeSerfdom = document.getElementById("badge-serfdom");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    alertBanner = document.getElementById("alert-banner");
    actionTitle = document.getElementById("action-title");
    actionDetail = document.getElementById("action-detail");
    actionButtons = document.getElementById("action-buttons");
    tickerLabel = document.getElementById("ticker-label");
    tickerText = document.getElementById("ticker-text");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    charterModal = document.getElementById("charter-modal");
    charterKicker = document.getElementById("charter-kicker");
    charterTitle = document.getElementById("charter-title");
    charterBody = document.getElementById("charter-body");
    charterChoices = document.getElementById("charter-choices");
    gameoverOverlay = document.getElementById("gameover-overlay");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endCharters = document.getElementById("end-charters");
    endUnity = document.getElementById("end-unity");
    endSerfdom = document.getElementById("end-serfdom");
    endScore = document.getElementById("end-score");
    btnRestart = document.getElementById("btn-restart");
    lastCharterId = null;
    lastActionKey = "";
    scrambleTick = 0;
    constructor(sim, audio, onStart, onRestart) {
      this.sim = sim;
      this.audio = audio;
      this.onStartCb = onStart;
      this.onRestartCb = onRestart;
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playUiClick();
        this.onStartCb();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playUiClick();
        this.onRestartCb();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playUiClick();
        if (this.sim.screen === "playing") {
          this.sim.paused = !this.sim.paused;
          this.sync();
        }
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound On";
      });
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Sound On";
    }
    setReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Dispatches";
    }
    forceRefreshActions() {
      this.lastActionKey = "";
      this.sync();
    }
    sync() {
      const s = this.sim.getSummary();
      const showHud = s.screen === "playing" || s.screen === "charter";
      this.hudTop.classList.toggle("visible", showHud);
      this.hudBottom.classList.toggle("visible", showHud);
      this.titleOverlay.classList.toggle("open", s.screen === "title");
      this.gameoverOverlay.classList.toggle("open", s.screen === "gameover");
      this.hudDate.textContent = s.monthLabel;
      this.hudPhase.textContent = s.paused ? "Paused" : `Score ${s.score}`;
      this.valUnity.textContent = `${s.unity}%`;
      this.barUnity.style.width = `${s.unity}%`;
      this.valThreat.textContent = `${s.threat}%`;
      this.barThreat.style.width = `${s.threat}%`;
      this.valBw.textContent = `${s.bandwidth}`;
      this.barBw.style.width = `${s.bandwidth}%`;
      this.badgeCharters.textContent = `Charters ${s.chartersRatified}/5`;
      if (s.serfdomAbolished) {
        this.badgeSerfdom.style.display = "inline-block";
        this.badgeSerfdom.classList.add("serfdom-done");
      } else {
        this.badgeSerfdom.style.display = "none";
      }
      this.btnPause.textContent = s.paused ? "Resume" : "Pause";
      if (s.alertMessage && s.screen === "playing") {
        this.alertBanner.textContent = s.alertMessage;
        this.alertBanner.classList.add("active");
      } else {
        this.alertBanner.classList.remove("active");
      }
      if (this.sim.tickerScrambled) {
        this.scrambleTick = (this.scrambleTick + 1) % 999;
        this.tickerLabel.textContent = "STORM STATIC";
        this.tickerLabel.classList.add("storm");
        this.tickerText.classList.add("scrambled");
        this.tickerText.textContent = `+++ ${scrambleText(this.sim.tickerHeadline, Math.floor(this.scrambleTick / 4))} +++`;
      } else {
        this.tickerLabel.textContent = "TELEGRAPH";
        this.tickerLabel.classList.remove("storm");
        this.tickerText.classList.remove("scrambled");
        this.tickerText.textContent = `+++ ${this.sim.tickerHeadline} +++`;
      }
      this.renderActionBar();
      if (s.screen === "charter" && this.sim.activeCharter) {
        this.charterModal.classList.add("open");
        if (this.lastCharterId !== this.sim.activeCharter.id) {
          this.lastCharterId = this.sim.activeCharter.id;
          this.renderCharterModal();
        }
      } else {
        this.charterModal.classList.remove("open");
        this.lastCharterId = null;
      }
      if (s.screen === "gameover") {
        this.endKicker.textContent = `${s.monthLabel} \xB7 Final Broadsheet`;
        this.endTitle.textContent = s.victory ? "Constitutional Europe Holds" : "Conservative Reaction Prevails";
        this.endDesc.textContent = s.victory ? "Your telegraph network kept liberal reformers, urban artisans, and national assemblies united across Europe\u2019s capitals." : this.sim.defeatReason || "Conservative monarchies regrouped and silenced the assemblies of 1848.";
        this.endCharters.textContent = `${s.chartersRatified} / 5`;
        this.endUnity.textContent = `${s.unity}%`;
        this.endSerfdom.textContent = s.serfdomAbolished ? "Ended Permanently" : "Preserved";
        this.endScore.textContent = `${s.score}`;
      }
    }
    renderActionBar() {
      const sel = this.sim.selected;
      if (!sel) return;
      if (sel.kind === "city") {
        const city = this.sim.cities[sel.id];
        if (!city) return;
        const bw = Math.floor(this.sim.bandwidth);
        const ready = !city.charterRatified && city.charterProgress >= 100;
        const key = `city:${city.id}:${city.isOffline}:${city.charterRatified}:${ready}:${bw >= 12}:${bw >= 10}`;
        this.actionTitle.textContent = `${city.name} \u2014 ${city.subtitle}`;
        this.actionDetail.textContent = `Signal ${Math.round(city.signal)}% \xB7 Charter ${city.charterRatified ? "Ratified" : `${Math.round(city.charterProgress)}%`} \xB7 Liberals ${city.liberals}% \xB7 Artisans ${city.artisans}%`;
        if (key === this.lastActionKey) return;
        this.lastActionKey = key;
        this.actionButtons.innerHTML = "";
        if (ready) {
          const b = this.makeBtn("Negotiate Charter", "primary", () => {
            this.audio.playUiClick();
            this.sim.openCharterForCity(city.id);
            this.sync();
          });
          this.actionButtons.appendChild(b);
        }
        const btnDispatch = this.makeBtn("Transmit Dispatch (-12)", "primary", () => {
          this.audio.unlockAndStartBgm();
          this.sim.dispatchFromCity(city.id);
          this.forceRefreshActions();
        });
        btnDispatch.disabled = bw < 12;
        this.actionButtons.appendChild(btnDispatch);
        const btnBoost = this.makeBtn(
          city.isOffline ? "Restore Signal (-10)" : "Boost Signal (-10)",
          city.isOffline ? "danger" : "",
          () => {
            this.audio.unlockAndStartBgm();
            this.sim.boostCitySignal(city.id);
            this.forceRefreshActions();
          }
        );
        btnBoost.disabled = bw < 10;
        this.actionButtons.appendChild(btnBoost);
      } else if (sel.kind === "wire") {
        const wire = this.sim.getWire(sel.id);
        if (!wire) return;
        const bw = Math.floor(this.sim.bandwidth);
        const key = `wire:${wire.id}:${wire.status}:${bw >= 16}:${bw >= 12}:${bw >= 8}`;
        const statusLabel = wire.status === "cut" ? "SABOTAGED (SPARKING)" : wire.status === "jammed" ? "IMPERIAL JAMMING" : wire.status === "repairing" ? `REPAIRING ${Math.round(wire.repairProgress * 100)}%` : "OPERATIONAL";
        this.actionTitle.textContent = `${wire.name} \u2014 ${statusLabel}`;
        this.actionDetail.textContent = wire.status === "cut" ? "Line severed by saboteurs. Repair copper wire or dispatch a manual courier." : wire.status === "jammed" ? "Imperial authorities are jamming transmissions. Counter frequency to restore speed." : "Telegraph pulses flowing cleanly between capitals.";
        if (key === this.lastActionKey) return;
        this.lastActionKey = key;
        this.actionButtons.innerHTML = "";
        if (wire.status === "cut") {
          const btnRepair = this.makeBtn("Repair Wire (-16)", "primary", () => {
            this.audio.unlockAndStartBgm();
            this.sim.repairWire(wire.id);
            this.forceRefreshActions();
          });
          btnRepair.disabled = bw < 16;
          this.actionButtons.appendChild(btnRepair);
          const btnCourier = this.makeBtn("Send Courier (-8)", "", () => {
            this.audio.unlockAndStartBgm();
            this.sim.sendManualCourier(wire.id);
            this.forceRefreshActions();
          });
          btnCourier.disabled = bw < 8;
          this.actionButtons.appendChild(btnCourier);
        } else if (wire.status === "repairing") {
          const btnCourier = this.makeBtn("Send Courier (-8)", "", () => {
            this.audio.unlockAndStartBgm();
            this.sim.sendManualCourier(wire.id);
            this.forceRefreshActions();
          });
          btnCourier.disabled = bw < 8;
          this.actionButtons.appendChild(btnCourier);
        } else if (wire.status === "jammed") {
          const btnClear = this.makeBtn("Clear Jamming (-12)", "danger", () => {
            this.audio.unlockAndStartBgm();
            this.sim.clearJamming(wire.id);
            this.forceRefreshActions();
          });
          btnClear.disabled = bw < 12;
          this.actionButtons.appendChild(btnClear);
        } else {
          const btnPulse = this.makeBtn(`Dispatch ${this.sim.cities[wire.from].name} (-12)`, "primary", () => {
            this.audio.unlockAndStartBgm();
            this.sim.dispatchFromCity(wire.from);
            this.forceRefreshActions();
          });
          btnPulse.disabled = bw < 12;
          this.actionButtons.appendChild(btnPulse);
        }
      }
    }
    renderCharterModal() {
      const dilemma = this.sim.activeCharter;
      if (!dilemma) return;
      this.charterKicker.textContent = dilemma.kicker;
      this.charterTitle.textContent = dilemma.title;
      this.charterBody.textContent = dilemma.body;
      this.charterChoices.innerHTML = "";
      dilemma.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        const unityTxt = choice.unityDelta >= 0 ? `+${choice.unityDelta}% Unity` : `${choice.unityDelta}% Unity`;
        const threatTxt = choice.threatDelta <= 0 ? `${choice.threatDelta}% Threat` : `+${choice.threatDelta}% Threat`;
        const bwTxt = choice.bandwidthCost > 0 ? `-${choice.bandwidthCost} BW` : "0 BW";
        btn.innerHTML = `
        <div class="choice-top">
          <span class="choice-label">${choice.label}</span>
          <span class="choice-tag">${choice.tag}</span>
        </div>
        <div class="choice-desc">${choice.description}</div>
        <div class="choice-effects">
          <span class="${choice.unityDelta >= 0 ? "eff-pos" : "eff-neg"}">${unityTxt}</span>
          <span class="${choice.threatDelta <= 0 ? "eff-pos" : "eff-neg"}">${threatTxt}</span>
          <span class="eff-neu">${bwTxt}</span>
        </div>
      `;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.chooseCharterOption(idx);
          this.forceRefreshActions();
        });
        this.charterChoices.appendChild(btn);
      });
    }
    makeBtn(label, variant, onClick) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `act-btn${variant ? ` ${variant}` : ""}`;
      btn.textContent = label;
      btn.addEventListener("click", onClick);
      return btn;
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
    const sim = new GameSimulation();
    const audio = new AudioController();
    void audio.preload();
    const mapScene = new MapScene();
    const ui = new UIController(
      sim,
      audio,
      () => {
        sim.reset("playing");
        ui.forceRefreshActions();
      },
      () => {
        sim.reset("playing");
        ui.forceRefreshActions();
      }
    );
    sim.onEvent((ev) => {
      switch (ev.type) {
        case "telegraph":
          audio.playTelegraph();
          break;
        case "spark_snap":
          audio.playSparkSnap();
          break;
        case "static_hum":
          audio.playStaticHum();
          break;
        case "connection_rip":
          audio.playConnectionRip();
          break;
        case "charter_signed":
        case "serfdom_ended":
          audio.playCharterSign();
          break;
        case "courier_sent":
          audio.playCourierSend();
          break;
        case "jam_cleared":
        case "wire_repaired":
          audio.playJamCounter();
          break;
        case "charter_ready":
          audio.playUiClick();
          break;
        default:
          break;
      }
    });
    mapScene.bind(
      sim,
      () => {
        ui.setReady();
        ui.sync();
      },
      () => {
        audio.unlockAndStartBgm();
        audio.playUiClick();
        ui.forceRefreshActions();
      }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b150f",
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
    let uiSyncAccum = 0;
    game.events.on(import_phaser2.default.Core.Events.STEP, (_time, delta) => {
      sim.step(delta / 1e3);
      uiSyncAccum += delta;
      if (uiSyncAccum >= 80) {
        uiSyncAccum = 0;
        ui.sync();
      }
    });
    const attachContextHandlers = () => {
      const canvas = game.canvas;
      if (!canvas) return;
      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        sim.paused = true;
        ui.sync();
      });
      canvas.addEventListener("webglcontextrestored", () => {
        sim.paused = false;
        ui.sync();
      });
    };
    game.events.once(import_phaser2.default.Core.Events.READY, attachContextHandlers);
    window.addEventListener("keydown", (e) => {
      if (e.key === " " && sim.screen === "playing") {
        e.preventDefault();
        sim.paused = !sim.paused;
        ui.sync();
      } else if (e.key.toLowerCase() === "m") {
        audio.toggleMute();
        ui.sync();
      } else if (sim.screen === "playing" && !sim.paused) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx >= 0 && idx < CITY_CONFIGS.length) {
          const cityId = CITY_CONFIGS[idx].id;
          const already = sim.selected?.kind === "city" && sim.selected.id === cityId;
          sim.selectCity(cityId);
          if (already) sim.dispatchFromCity(cityId);
          audio.unlockAndStartBgm();
          ui.forceRefreshActions();
        }
      }
    });
    const handle = {
      get state() {
        return sim.getSummary();
      },
      sim(seconds) {
        const stepSize = 1 / 60;
        let rem = Math.max(0, seconds);
        while (rem > 0) {
          const dt = Math.min(stepSize, rem);
          sim.step(dt);
          rem -= dt;
        }
        ui.sync();
      },
      pause() {
        sim.paused = true;
        ui.sync();
      },
      resume() {
        sim.paused = false;
        ui.sync();
      },
      startNewRun() {
        sim.reset("playing");
        ui.forceRefreshActions();
      },
      dispatchCity(cityId) {
        const ok = sim.dispatchFromCity(cityId);
        ui.forceRefreshActions();
        return ok;
      },
      repairWire(wireId) {
        const ok = sim.repairWire(wireId);
        ui.forceRefreshActions();
        return ok;
      },
      sendCourier(wireId) {
        const ok = sim.sendManualCourier(wireId);
        ui.forceRefreshActions();
        return ok;
      },
      clearJam(wireId) {
        const ok = sim.clearJamming(wireId);
        ui.forceRefreshActions();
        return ok;
      },
      chooseCharter(index) {
        const ok = sim.chooseCharterOption(index);
        ui.forceRefreshActions();
        return ok;
      },
      triggerTestHazard(kind) {
        sim.triggerHazard(kind);
        ui.forceRefreshActions();
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUlkQmd3ei9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vc3JjL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IENJVFlfQ09ORklHUyB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vTWFwU2NlbmUnO1xuaW1wb3J0IHsgR2FtZVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5pbXBvcnQgdHlwZSB7IENpdHlJZCwgR2FtZUhhbmRsZSwgU2ltRXZlbnQgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBidW5kbGVkIFNwZWN0cmFsIE9GTCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIFBoYXNlciB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBHYW1lU2ltdWxhdGlvbigpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpb0NvbnRyb2xsZXIoKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKFxuICAgIHNpbSxcbiAgICBhdWRpbyxcbiAgICAoKSA9PiB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHVpLmZvcmNlUmVmcmVzaEFjdGlvbnMoKTtcbiAgICB9LFxuICAgICgpID0+IHtcbiAgICAgIHNpbS5yZXNldCgncGxheWluZycpO1xuICAgICAgdWkuZm9yY2VSZWZyZXNoQWN0aW9ucygpO1xuICAgIH1cbiAgKTtcblxuICAvLyBXaXJlIHNpbXVsYXRpb24gYXVkaW8gJiB2aXN1YWwgZmVlZGJhY2sgZXZlbnRzXG4gIHNpbS5vbkV2ZW50KChldjogU2ltRXZlbnQpID0+IHtcbiAgICBzd2l0Y2ggKGV2LnR5cGUpIHtcbiAgICAgIGNhc2UgJ3RlbGVncmFwaCc6XG4gICAgICAgIGF1ZGlvLnBsYXlUZWxlZ3JhcGgoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdzcGFya19zbmFwJzpcbiAgICAgICAgYXVkaW8ucGxheVNwYXJrU25hcCgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3N0YXRpY19odW0nOlxuICAgICAgICBhdWRpby5wbGF5U3RhdGljSHVtKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnY29ubmVjdGlvbl9yaXAnOlxuICAgICAgICBhdWRpby5wbGF5Q29ubmVjdGlvblJpcCgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2NoYXJ0ZXJfc2lnbmVkJzpcbiAgICAgIGNhc2UgJ3NlcmZkb21fZW5kZWQnOlxuICAgICAgICBhdWRpby5wbGF5Q2hhcnRlclNpZ24oKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdjb3VyaWVyX3NlbnQnOlxuICAgICAgICBhdWRpby5wbGF5Q291cmllclNlbmQoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdqYW1fY2xlYXJlZCc6XG4gICAgICBjYXNlICd3aXJlX3JlcGFpcmVkJzpcbiAgICAgICAgYXVkaW8ucGxheUphbUNvdW50ZXIoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdjaGFydGVyX3JlYWR5JzpcbiAgICAgICAgYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICBicmVhaztcbiAgICB9XG4gIH0pO1xuXG4gIG1hcFNjZW5lLmJpbmQoXG4gICAgc2ltLFxuICAgICgpID0+IHtcbiAgICAgIHVpLnNldFJlYWR5KCk7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICAgIHVpLmZvcmNlUmVmcmVzaEFjdGlvbnMoKTtcbiAgICB9XG4gICk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWIxNTBmJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBEcml2ZSBzaW11bGF0aW9uIGZyb20gUGhhc2VyJ3MgbWFpbiBzdGVwIHNvIGl0IHN0YXlzIHN5bmNocm9uaXplZCB3aXRoIHJBRiAmIHBhdXNlZCBwYWdlIGNsb2Nrc1xuICBsZXQgdWlTeW5jQWNjdW0gPSAwO1xuICBnYW1lLmV2ZW50cy5vbihQaGFzZXIuQ29yZS5FdmVudHMuU1RFUCwgKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpID0+IHtcbiAgICBzaW0uc3RlcChkZWx0YSAvIDEwMDApO1xuICAgIHVpU3luY0FjY3VtICs9IGRlbHRhO1xuICAgIGlmICh1aVN5bmNBY2N1bSA+PSA4MCkge1xuICAgICAgdWlTeW5jQWNjdW0gPSAwO1xuICAgICAgdWkuc3luYygpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gR3JhY2VmdWwgV2ViR0wgY29udGV4dCBsb3NzIGhhbmRsaW5nXG4gIGNvbnN0IGF0dGFjaENvbnRleHRIYW5kbGVycyA9ICgpOiB2b2lkID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoIWNhbnZhcykgcmV0dXJuO1xuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgICAgdWkuc3luYygpO1xuICAgIH0pO1xuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9KTtcbiAgfTtcbiAgZ2FtZS5ldmVudHMub25jZShQaGFzZXIuQ29yZS5FdmVudHMuUkVBRFksIGF0dGFjaENvbnRleHRIYW5kbGVycyk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzICgxLTUgc2VsZWN0L2Rpc3BhdGNoIGNhcGl0YWxzLCBTcGFjZSBwYXVzZSwgTSBtdXRlKVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKGUua2V5ID09PSAnICcgJiYgc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0ucGF1c2VkID0gIXNpbS5wYXVzZWQ7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnbScpIHtcbiAgICAgIGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9IGVsc2UgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhc2ltLnBhdXNlZCkge1xuICAgICAgY29uc3QgaWR4ID0gcGFyc2VJbnQoZS5rZXksIDEwKSAtIDE7XG4gICAgICBpZiAoaWR4ID49IDAgJiYgaWR4IDwgQ0lUWV9DT05GSUdTLmxlbmd0aCkge1xuICAgICAgICBjb25zdCBjaXR5SWQgPSBDSVRZX0NPTkZJR1NbaWR4XS5pZDtcbiAgICAgICAgY29uc3QgYWxyZWFkeSA9IHNpbS5zZWxlY3RlZD8ua2luZCA9PT0gJ2NpdHknICYmIHNpbS5zZWxlY3RlZC5pZCA9PT0gY2l0eUlkO1xuICAgICAgICBzaW0uc2VsZWN0Q2l0eShjaXR5SWQpO1xuICAgICAgICBpZiAoYWxyZWFkeSkgc2ltLmRpc3BhdGNoRnJvbUNpdHkoY2l0eUlkKTtcbiAgICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdWkuZm9yY2VSZWZyZXNoQWN0aW9ucygpO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwZi1pbnNwZWN0ICYgcGYtcGxheXRlc3RcbiAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U3VtbWFyeSgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcFNpemUgPSAxIC8gNjA7XG4gICAgICBsZXQgcmVtID0gTWF0aC5tYXgoMCwgc2Vjb25kcyk7XG4gICAgICB3aGlsZSAocmVtID4gMCkge1xuICAgICAgICBjb25zdCBkdCA9IE1hdGgubWluKHN0ZXBTaXplLCByZW0pO1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICAgIHJlbSAtPSBkdDtcbiAgICAgIH1cbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICBzdGFydE5ld1J1bigpIHtcbiAgICAgIHNpbS5yZXNldCgncGxheWluZycpO1xuICAgICAgdWkuZm9yY2VSZWZyZXNoQWN0aW9ucygpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hDaXR5KGNpdHlJZDogQ2l0eUlkKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5kaXNwYXRjaEZyb21DaXR5KGNpdHlJZCk7XG4gICAgICB1aS5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICByZXBhaXJXaXJlKHdpcmVJZDogc3RyaW5nKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5yZXBhaXJXaXJlKHdpcmVJZCk7XG4gICAgICB1aS5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICBzZW5kQ291cmllcih3aXJlSWQ6IHN0cmluZykge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uc2VuZE1hbnVhbENvdXJpZXIod2lyZUlkKTtcbiAgICAgIHVpLmZvcmNlUmVmcmVzaEFjdGlvbnMoKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIGNsZWFySmFtKHdpcmVJZDogc3RyaW5nKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5jbGVhckphbW1pbmcod2lyZUlkKTtcbiAgICAgIHVpLmZvcmNlUmVmcmVzaEFjdGlvbnMoKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIGNob29zZUNoYXJ0ZXIoaW5kZXg6IG51bWJlcikge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uY2hvb3NlQ2hhcnRlck9wdGlvbihpbmRleCk7XG4gICAgICB1aS5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICB0cmlnZ2VyVGVzdEhhemFyZChraW5kKSB7XG4gICAgICBzaW0udHJpZ2dlckhhemFyZChraW5kKTtcbiAgICAgIHVpLmZvcmNlUmVmcmVzaEFjdGlvbnMoKTtcbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgU0ZYX1RSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV8xODQ4Lm1wMycsXG4gIHRlbGVncmFwaDogJ2Fzc2V0cy9hdWRpby90ZWxlZ3JhcGhfY2xpY2sud2F2JyxcbiAgc3Bhcmtfc25hcDogJ2Fzc2V0cy9hdWRpby9zcGFya19zbmFwLndhdicsXG4gIHN0YXRpY19odW06ICdhc3NldHMvYXVkaW8vc3RhdGljX2h1bS53YXYnLFxuICBjb25uZWN0aW9uX3JpcDogJ2Fzc2V0cy9hdWRpby9jb25uZWN0aW9uX3JpcC53YXYnLFxuICBjaGFydGVyX3NpZ246ICdhc3NldHMvYXVkaW8vY2hhcnRlcl9zaWduLndhdicsXG4gIGNvdXJpZXJfc2VuZDogJ2Fzc2V0cy9hdWRpby9jb3VyaWVyX3NlbmQud2F2JyxcbiAgamFtX2NvdW50ZXI6ICdhc3NldHMvYXVkaW8vamFtX2NvdW50ZXIud2F2JyxcbiAgdWlfY2xpY2s6ICdhc3NldHMvYXVkaW8vdWlfY2xpY2sud2F2Jyxcbn07XG5cbmV4cG9ydCBjbGFzcyBBdWRpb0NvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3dpcmVzXzE4NDhfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKFNGWF9UUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gTm9uLWZhdGFsIGluIGhlYWRsZXNzIGVudmlyb25tZW50cyB3aXRob3V0IGF1ZGlvIGRldmljZVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgcGxheVRlbGVncmFwaCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3RlbGVncmFwaCcsIHsgdm9sdW1lOiAwLjU1LCBqaXR0ZXI6IDAuMDgsIG1pbkdhcE1zOiA4NSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U3BhcmtTbmFwKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc3Bhcmtfc25hcCcsIHsgdm9sdW1lOiAwLjg1LCBqaXR0ZXI6IDAuMDYsIG1pbkdhcE1zOiAxODAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVN0YXRpY0h1bSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0YXRpY19odW0nLCB7IHZvbHVtZTogMC41NSwgaml0dGVyOiAwLjA0LCBtaW5HYXBNczogMTQwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q29ubmVjdGlvblJpcCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Nvbm5lY3Rpb25fcmlwJywgeyB2b2x1bWU6IDAuOTUsIGppdHRlcjogMC4wMywgbWluR2FwTXM6IDcwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2hhcnRlclNpZ24oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjaGFydGVyX3NpZ24nLCB7IHZvbHVtZTogMC44NSwgbWluR2FwTXM6IDMwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q291cmllclNlbmQoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjb3VyaWVyX3NlbmQnLCB7IHZvbHVtZTogMC43Miwgaml0dGVyOiAwLjA1LCBtaW5HYXBNczogMTYwIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlKYW1Db3VudGVyKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnamFtX2NvdW50ZXInLCB7IHZvbHVtZTogMC43MiwgbWluR2FwTXM6IDIwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VWlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgeyB2b2x1bWU6IDAuNDgsIGppdHRlcjogMC4wNSwgbWluR2FwTXM6IDYwIH0pO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENoYXJ0ZXJEaWxlbW1hLCBDaXR5Q29uZmlnLCBDaXR5SWQsIFdpcmVDb25maWcgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IE1PTlRIU18xODQ4OiByZWFkb25seSBzdHJpbmdbXSA9IFtcbiAgJ01hcmNoIDE4NDgnLFxuICAnQXByaWwgMTg0OCcsXG4gICdNYXkgMTg0OCcsXG4gICdKdW5lIDE4NDgnLFxuICAnSnVseSAxODQ4JyxcbiAgJ0F1Z3VzdCAxODQ4JyxcbiAgJ1NlcHRlbWJlciAxODQ4JyxcbiAgJ09jdG9iZXIgMTg0OCcsXG5dO1xuXG5leHBvcnQgY29uc3QgU0VDT05EU19QRVJfTU9OVEggPSAyMjsgLy8gfjE3NiBzZWNvbmRzIGZ1bGwgY2FtcGFpZ25cbmV4cG9ydCBjb25zdCBUT1RBTF9DQU1QQUlHTl9TRUNPTkRTID0gTU9OVEhTXzE4NDgubGVuZ3RoICogU0VDT05EU19QRVJfTU9OVEg7XG5cbmV4cG9ydCBjb25zdCBDSVRZX0NPTkZJR1M6IHJlYWRvbmx5IENpdHlDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAncGFyaXMnLFxuICAgIG5hbWU6ICdQYXJpcycsXG4gICAgc3VidGl0bGU6ICdTZWNvbmQgUmVwdWJsaWMgQXNzZW1ibHknLFxuICAgIHU6IDAuMjU1LFxuICAgIHY6IDAuNTA1LFxuICAgIGtleUhpbnQ6ICcxJyxcbiAgICBpbml0aWFsTGliZXJhbHM6IDY4LFxuICAgIGluaXRpYWxBcnRpc2FuczogODIsXG4gICAgaW5pdGlhbE5hdGlvbmFsaXN0czogNjAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JlcmxpbicsXG4gICAgbmFtZTogJ0JlcmxpbicsXG4gICAgc3VidGl0bGU6ICdQcnVzc2lhbiBOYXRpb25hbCBBc3NlbWJseScsXG4gICAgdTogMC41NDUsXG4gICAgdjogMC4yNjUsXG4gICAga2V5SGludDogJzInLFxuICAgIGluaXRpYWxMaWJlcmFsczogNzQsXG4gICAgaW5pdGlhbEFydGlzYW5zOiA2MixcbiAgICBpbml0aWFsTmF0aW9uYWxpc3RzOiA3MCxcbiAgfSxcbiAge1xuICAgIGlkOiAndmllbm5hJyxcbiAgICBuYW1lOiAnVmllbm5hJyxcbiAgICBzdWJ0aXRsZTogJ0ltcGVyaWFsIENvbnN0aXR1dGlvbmFsIERpZXQnLFxuICAgIHU6IDAuNjU1LFxuICAgIHY6IDAuNTM1LFxuICAgIGtleUhpbnQ6ICczJyxcbiAgICBpbml0aWFsTGliZXJhbHM6IDcwLFxuICAgIGluaXRpYWxBcnRpc2FuczogNjgsXG4gICAgaW5pdGlhbE5hdGlvbmFsaXN0czogNjQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2J1ZGFwZXN0JyxcbiAgICBuYW1lOiAnQnVkYXBlc3QnLFxuICAgIHN1YnRpdGxlOiAnRGlldCBvZiB0aGUgVHdlbHZlIFBvaW50cycsXG4gICAgdTogMC43NjUsXG4gICAgdjogMC41OTUsXG4gICAga2V5SGludDogJzQnLFxuICAgIGluaXRpYWxMaWJlcmFsczogNjYsXG4gICAgaW5pdGlhbEFydGlzYW5zOiA1OCxcbiAgICBpbml0aWFsTmF0aW9uYWxpc3RzOiA4NixcbiAgfSxcbiAge1xuICAgIGlkOiAnbWlsYW4nLFxuICAgIG5hbWU6ICdNaWxhbicsXG4gICAgc3VidGl0bGU6ICdQcm92aXNpb25hbCBDaXZpYyBDb3VuY2lsJyxcbiAgICB1OiAwLjQ1NSxcbiAgICB2OiAwLjc1NSxcbiAgICBrZXlIaW50OiAnNScsXG4gICAgaW5pdGlhbExpYmVyYWxzOiA2MixcbiAgICBpbml0aWFsQXJ0aXNhbnM6IDcyLFxuICAgIGluaXRpYWxOYXRpb25hbGlzdHM6IDg0LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFdJUkVfQ09ORklHUzogcmVhZG9ubHkgV2lyZUNvbmZpZ1tdID0gW1xuICB7IGlkOiAncGFyaXMtYmVybGluJywgZnJvbTogJ3BhcmlzJywgdG86ICdiZXJsaW4nLCBuYW1lOiAnUmhpbmVcdTIwMTNQcnVzc2lhIFRydW5rJyB9LFxuICB7IGlkOiAncGFyaXMtdmllbm5hJywgZnJvbTogJ3BhcmlzJywgdG86ICd2aWVubmEnLCBuYW1lOiAnRGFudWJlXHUyMDEzUmhpbmUgRXhwcmVzcycgfSxcbiAgeyBpZDogJ3BhcmlzLW1pbGFuJywgZnJvbTogJ3BhcmlzJywgdG86ICdtaWxhbicsIG5hbWU6ICdBbHBpbmUgUGFzcyBXaXJlJyB9LFxuICB7IGlkOiAnYmVybGluLXZpZW5uYScsIGZyb206ICdiZXJsaW4nLCB0bzogJ3ZpZW5uYScsIG5hbWU6ICdCb2hlbWlhbiBSYWlsIExpbmUnIH0sXG4gIHsgaWQ6ICd2aWVubmEtYnVkYXBlc3QnLCBmcm9tOiAndmllbm5hJywgdG86ICdidWRhcGVzdCcsIG5hbWU6ICdJbXBlcmlhbCBEYW51YmUgTGluZScgfSxcbiAgeyBpZDogJ3ZpZW5uYS1taWxhbicsIGZyb206ICd2aWVubmEnLCB0bzogJ21pbGFuJywgbmFtZTogJ1R5cm9sXHUyMDEzTG9tYmFyZHkgV2lyZScgfSxcbiAgeyBpZDogJ21pbGFuLWJ1ZGFwZXN0JywgZnJvbTogJ21pbGFuJywgdG86ICdidWRhcGVzdCcsIG5hbWU6ICdBZHJpYXRpY1x1MjAxM1Bhbm5vbmlhbiBTcHVyJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENIQVJURVJfRElMRU1NQVM6IFJlY29yZDxDaXR5SWQsIENoYXJ0ZXJEaWxlbW1hPiA9IHtcbiAgcGFyaXM6IHtcbiAgICBpZDogJ2NoYXJ0ZXItcGFyaXMnLFxuICAgIGNpdHlJZDogJ3BhcmlzJyxcbiAgICBraWNrZXI6ICdDb25zdGl0dXRpb25hbCBBc3NlbWJseSBcdTAwQjcgUGFyaXMnLFxuICAgIHRpdGxlOiAnRnJhbmNoaXNlICYgTmF0aW9uYWwgV29ya3Nob3BzJyxcbiAgICBib2R5OlxuICAgICAgJ1VyYmFuIGFydGlzYW5zIGRlbWFuZCBndWFyYW50ZWVkIHB1YmxpYyB3b3Jrc2hvcHMgYW5kIHVuaXZlcnNhbCBtYWxlIHN1ZmZyYWdlLCB3aGlsZSBtb2RlcmF0ZSBtaWRkbGUtY2xhc3MgbGliZXJhbHMgZmVhciB0cmVhc3VyeSBjb2xsYXBzZSBhbmQgcmFkaWNhbCB1bnJlc3QuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRHJhZnQgYSBTaGFyZWQgQ2l2aWMgQ2hhcnRlcicsXG4gICAgICAgIHRhZzogJ0NvYWxpdGlvbiBDb21wcm9taXNlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQYWlyIHVuaXZlcnNhbCBtYWxlIHN1ZmZyYWdlIHdpdGggbXVuaWNpcGFsIGFydGlzYW4gYm9hcmRzIGFuZCBiYWxhbmNlZCB0YXhlcy4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiAxNixcbiAgICAgICAgdW5pdHlEZWx0YTogMTIsXG4gICAgICAgIHRocmVhdERlbHRhOiAtNyxcbiAgICAgICAgc2lnbmFsRGVsdGE6IDE4LFxuICAgICAgICByYXRpZmllczogdHJ1ZSxcbiAgICAgICAgdGlja2VyTGluZTogJ1BBUklTIFJBVElGSUVTIFNIQVJFRCBSRVBVQkxJQ0FOIENIQVJURVIgXHUyMDE0IEFSVElTQU5TICYgTElCRVJBTFMgTElOSyBBUk1TJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRmF2b3IgUHJvcGVydHktQmFzZWQgRnJhbmNoaXNlJyxcbiAgICAgICAgdGFnOiAnTGliZXJhbCBQcmlvcml0eScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnUHJlc2VydmUgZmlzY2FsIGNhdXRpb24gZm9yIGJvdXJnZW9pcyByZWZvcm1lcnMsIGJ1dCByaXNrIGFsaWVuYXRpbmcgUGFyaXMgd29ya2Vycy4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiA2LFxuICAgICAgICB1bml0eURlbHRhOiAtOSxcbiAgICAgICAgdGhyZWF0RGVsdGE6IDQsXG4gICAgICAgIHNpZ25hbERlbHRhOiAxMixcbiAgICAgICAgcmF0aWZpZXM6IHRydWUsXG4gICAgICAgIHRpY2tlckxpbmU6ICdQQVJJUyBQQVNTRVMgUkVTVFJJQ1RFRCBGUkFOQ0hJU0UgXHUyMDE0IEJBUlJJQ0FERSBBUlRJU0FOUyBQUk9URVNUIFNQTElUJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRXhwYW5kIEVtZXJnZW5jeSBXb3Jrc2hvcHMnLFxuICAgICAgICB0YWc6ICdBcnRpc2FuIFN1cmdlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdSYWxseSB1cmJhbiBsYWJvciBlbnRodXNpYXN0aWNhbGx5LCB0aG91Z2ggY29uc2VydmF0aXZlIHByb3ZpbmNlcyBhbGFybS4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiAxMCxcbiAgICAgICAgdW5pdHlEZWx0YTogMyxcbiAgICAgICAgdGhyZWF0RGVsdGE6IDgsXG4gICAgICAgIHNpZ25hbERlbHRhOiAxNSxcbiAgICAgICAgcmF0aWZpZXM6IHRydWUsXG4gICAgICAgIHRpY2tlckxpbmU6ICdQQVJJUyBFWFBBTkRTIE5BVElPTkFMIFdPUktTSE9QUyBcdTIwMTQgQ09OU0VSVkFUSVZFIEdBUlJJU09OUyBNT0JJTElaRScsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHZpZW5uYToge1xuICAgIGlkOiAnY2hhcnRlci12aWVubmEnLFxuICAgIGNpdHlJZDogJ3ZpZW5uYScsXG4gICAga2lja2VyOiAnSW1wZXJpYWwgQ29uc3RpdHV0aW9uYWwgRGlldCBcdTAwQjcgVmllbm5hJyxcbiAgICB0aXRsZTogJ0Fib2xpdGlvbiBvZiBGZXVkYWwgU2VyZmRvbScsXG4gICAgYm9keTpcbiAgICAgICdTdHVkZW50cywgbGliZXJhbHMsIGFuZCBwZWFzYW50IGRlbGVnYXRlcyBjb252ZXJnZSBvbiBWaWVubmEgdG8gZGlzbWFudGxlIGNlbnR1cmllcyBvZiBmZXVkYWwgZHVlcyBhbmQgZHJhZnQgYW4gaW1wZXJpYWwgY29uc3RpdHV0aW9uLicsXG4gICAgZW5kc1NlcmZkb206IHRydWUsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1JhdGlmeSBFbWFuY2lwYXRpb24gJiBDaGFydGVyJyxcbiAgICAgICAgdGFnOiAnSGlzdG9yaWMgTWlsZXN0b25lJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdFbmQgZmV1ZGFsIHNlcmZkb20gcGVybWFuZW50bHkgYW5kIGFuY2hvciBhIGNvbnN0aXR1dGlvbmFsIHBhcmxpYW1lbnQgaW4gVmllbm5hLicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDE4LFxuICAgICAgICB1bml0eURlbHRhOiAxNCxcbiAgICAgICAgdGhyZWF0RGVsdGE6IC0xMCxcbiAgICAgICAgc2lnbmFsRGVsdGE6IDIyLFxuICAgICAgICByYXRpZmllczogdHJ1ZSxcbiAgICAgICAgdGlja2VyTGluZTogJ1ZJRU5OQSBBQk9MSVNIRVMgRkVVREFMIFNFUkZET00gUEVSTUFORU5UTFkgXHUyMDE0IElNUEVSSUFMIERJRVQgQ0hFRVJTJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQ29tcGVuc2F0ZWQgR3JhZHVhbCBSZWZvcm0nLFxuICAgICAgICB0YWc6ICdNb2RlcmF0ZSBQYWN0JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdFbmQgc2VyZmRvbSB3aXRoIGxhbmRsb3JkIGNvbXBlbnNhdGlvbiB0byBzbG93IGNvbnNlcnZhdGl2ZSByZXRhbGlhdGlvbi4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiA4LFxuICAgICAgICB1bml0eURlbHRhOiA1LFxuICAgICAgICB0aHJlYXREZWx0YTogLTQsXG4gICAgICAgIHNpZ25hbERlbHRhOiAxNCxcbiAgICAgICAgcmF0aWZpZXM6IHRydWUsXG4gICAgICAgIHRpY2tlckxpbmU6ICdWSUVOTkEgUEFTU0VTIEVNQU5DSVBBVElPTiBBQ1QgXHUyMDE0IFNFUkZET00gRU5ERUQgQUNST1NTIEhBQlNCVVJHIExBTkRTJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRGVsYXkgTmF0aW9uYWwgUmVwcmVzZW50YXRpb24nLFxuICAgICAgICB0YWc6ICdDcm93biBDb25jZXNzaW9uJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTYXZlIHRlbGVncmFwaCBjYXBpdGFsIG5vdywgYnV0IGZyYWN0dXJlIHVuaXR5IHdpdGggb3V0bHlpbmcgcHJvdmluY2VzLicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDAsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0xMSxcbiAgICAgICAgdGhyZWF0RGVsdGE6IDYsXG4gICAgICAgIHNpZ25hbERlbHRhOiA4LFxuICAgICAgICByYXRpZmllczogZmFsc2UsXG4gICAgICAgIHRpY2tlckxpbmU6ICdWSUVOTkEgREVMQVlTIENPTlNUSVRVVElPTkFMIFZPVEUgXHUyMDE0IFBST1ZJTkNJQUwgREVMRUdBVEVTIFdBTEsgT1VUJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAgYmVybGluOiB7XG4gICAgaWQ6ICdjaGFydGVyLWJlcmxpbicsXG4gICAgY2l0eUlkOiAnYmVybGluJyxcbiAgICBraWNrZXI6ICdQcnVzc2lhbiBOYXRpb25hbCBBc3NlbWJseSBcdTAwQjcgQmVybGluJyxcbiAgICB0aXRsZTogJ0NpdmljIEd1YXJkICYgRnJlZSBQcmVzcycsXG4gICAgYm9keTpcbiAgICAgICdCZXJsaW4gZGVsZWdhdGVzIGRlYmF0ZSB3aGV0aGVyIHRoZSBuZXcgQ2l2aWMgR3VhcmQgYW5zd2VycyB0byB0aGUgZWxlY3RlZCBwYXJsaWFtZW50IG9yIHRoZSBQcnVzc2lhbiBDcm93biB3aGlsZSBhcnRpc2FucyBkZW1hbmQgZ3VpbGQgcHJvdGVjdGlvbnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUGFybGlhbWVudGFyeSBHdWFyZCAmIFByZXNzIENoYXJ0ZXInLFxuICAgICAgICB0YWc6ICdDb2FsaXRpb24gQ29tcHJvbWlzZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnVW5pdGUgbGliZXJhbCBqb3VybmFsaXN0cyBhbmQgQmVybGluIGNyYWZ0c21lbiB1bmRlciBhbiBhY2NvdW50YWJsZSBDaXZpYyBHdWFyZC4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiAxNixcbiAgICAgICAgdW5pdHlEZWx0YTogMTEsXG4gICAgICAgIHRocmVhdERlbHRhOiAtNixcbiAgICAgICAgc2lnbmFsRGVsdGE6IDE4LFxuICAgICAgICByYXRpZmllczogdHJ1ZSxcbiAgICAgICAgdGlja2VyTGluZTogJ0JFUkxJTiBSQVRJRklFUyBGUkVFIFBSRVNTICYgQ0lWSUMgR1VBUkQgXHUyMDE0IE5PUlRIRVJOIFdJUkVTIExJR0hUIFVQJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnT2ZmZXIgQ3Jvd24gVmV0byBDb21wcm9taXNlJyxcbiAgICAgICAgdGFnOiAnUm95YWwgTW9kZXJhdGlvbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU2VjdXJlIHN3aWZ0IHJhdGlmaWNhdGlvbiB3aXRoIG1pbmltYWwgc3RyYWluLCB0aG91Z2ggcm95YWxpc3RzIHJldGFpbiBsZXZlcmFnZS4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiA2LFxuICAgICAgICB1bml0eURlbHRhOiAtNixcbiAgICAgICAgdGhyZWF0RGVsdGE6IDUsXG4gICAgICAgIHNpZ25hbERlbHRhOiAxMixcbiAgICAgICAgcmF0aWZpZXM6IHRydWUsXG4gICAgICAgIHRpY2tlckxpbmU6ICdCRVJMSU4gQUNDRVBUUyBST1lBTCBWRVRPIENMQVVTRSBcdTIwMTQgTElCRVJBTCBDT0FMSVRJT04gU1RSQUlOUycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0VuZm9yY2UgU3RyaWN0IFByZXNzIENlbnNvcnNoaXAgQmFuJyxcbiAgICAgICAgdGFnOiAnUmFkaWNhbCBTdGFuZCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRW5lcmdpemUgc3R1ZGVudCBhbmQgd29ya2VyIGNsdWJzIGFjcm9zcyBQcnVzc2lhIGF0IGhpZ2hlciBpbXBlcmlhbCBiYWNrbGFzaC4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiAxMCxcbiAgICAgICAgdW5pdHlEZWx0YTogNCxcbiAgICAgICAgdGhyZWF0RGVsdGE6IDcsXG4gICAgICAgIHNpZ25hbERlbHRhOiAxNixcbiAgICAgICAgcmF0aWZpZXM6IHRydWUsXG4gICAgICAgIHRpY2tlckxpbmU6ICdCRVJMSU4gREVDTEFSRVMgQUJTT0xVVEUgUFJFU1MgRlJFRURPTSBcdTIwMTQgUFJVU1NJQU4gR0VORVJBTFMgQ09ORkVSJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAgYnVkYXBlc3Q6IHtcbiAgICBpZDogJ2NoYXJ0ZXItYnVkYXBlc3QnLFxuICAgIGNpdHlJZDogJ2J1ZGFwZXN0JyxcbiAgICBraWNrZXI6ICdEaWV0IG9mIHRoZSBUd2VsdmUgUG9pbnRzIFx1MDBCNyBCdWRhcGVzdCcsXG4gICAgdGl0bGU6ICdEYW51YmlhbiBCb3JkZXJzICYgTWlub3JpdHkgUmlnaHRzJyxcbiAgICBib2R5OlxuICAgICAgJ0h1bmdhcmlhbiBjb25zdGl0dXRpb25hbGlzdHMgY2VsZWJyYXRlIHRoZSBUd2VsdmUgUG9pbnRzLCB5ZXQgZGlzcHV0ZXMgb3ZlciByaXZhbCBuYXRpb25hbCBib3JkZXJzIGFuZCBsYW5ndWFnZSByaWdodHMgdGhyZWF0ZW4gdG8gc3BsaXQgdGhlIERhbnViaWFuIGNvYWxpdGlvbi4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdHdWFyYW50ZWUgRXF1YWwgTmF0aW9uYWxpdHkgUmlnaHRzJyxcbiAgICAgICAgdGFnOiAnQ29hbGl0aW9uIENvbXByb21pc2UnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1Byb3RlY3QgbG9jYWwgbGFuZ3VhZ2VzIGFuZCBzaGFyZWQgYm9yZGVycyBzbyBpbXBlcmlhbCBjb3VydHMgY2Fubm90IGRpdmlkZSB0aGUgcmVnaW9uLicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDE4LFxuICAgICAgICB1bml0eURlbHRhOiAxMyxcbiAgICAgICAgdGhyZWF0RGVsdGE6IC04LFxuICAgICAgICBzaWduYWxEZWx0YTogMjAsXG4gICAgICAgIHJhdGlmaWVzOiB0cnVlLFxuICAgICAgICB0aWNrZXJMaW5lOiAnQlVEQVBFU1QgUkFUSUZJRVMgVFdFTFZFIFBPSU5UUyBXSVRIIE1JTk9SSVRZIEdVQVJBTlRFRVMgXHUyMDE0IERBTlVCRSBVTklURVMnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdBc3NlcnQgQ2VudHJhbGl6ZWQgQm9yZGVyIENsYWltcycsXG4gICAgICAgIHRhZzogJ05hdGlvbmFsaXN0IEhhcmRsaW5lJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdSYWxseSBNYWd5YXIgcGF0cmlvdHMgY2hlYXBseSwgYnV0IGJvcmRlciByaXZhbHJpZXMgaW52aXRlIGNvbnNlcnZhdGl2ZSBpbnRlcnZlbnRpb24uJyxcbiAgICAgICAgYmFuZHdpZHRoQ29zdDogNixcbiAgICAgICAgdW5pdHlEZWx0YTogLTEwLFxuICAgICAgICB0aHJlYXREZWx0YTogOSxcbiAgICAgICAgc2lnbmFsRGVsdGE6IDE0LFxuICAgICAgICByYXRpZmllczogdHJ1ZSxcbiAgICAgICAgdGlja2VyTGluZTogJ0JVREFQRVNUIFBSRVNTRVMgUklWQUwgQk9SREVSIENMQUlNUyBcdTIwMTQgSU1QRVJJQUwgQVJNSUVTIEVYUExPSVQgU1BMSVQnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdKb2ludCBWaWVubmFcdTIwMTNCdWRhcGVzdCBDdXN0b21zIFBhY3QnLFxuICAgICAgICB0YWc6ICdMaWJlcmFsIERpcGxvbWFjeScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3RlYWR5IG1lcmNoYW50IGxpYmVyYWxzIGFuZCBrZWVwIERhbnViZSB0ZWxlZ3JhcGggdHJhZmZpYyBmbG93aW5nLicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDEyLFxuICAgICAgICB1bml0eURlbHRhOiA3LFxuICAgICAgICB0aHJlYXREZWx0YTogLTMsXG4gICAgICAgIHNpZ25hbERlbHRhOiAxNixcbiAgICAgICAgcmF0aWZpZXM6IHRydWUsXG4gICAgICAgIHRpY2tlckxpbmU6ICdCVURBUEVTVCBTSUdOUyBEQU5VQklBTiBMSUJFUkFMIEFDQ09SRCBcdTIwMTQgUkFJTCAmIFRFTEVHUkFQSCBFWFBBTkQnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICBtaWxhbjoge1xuICAgIGlkOiAnY2hhcnRlci1taWxhbicsXG4gICAgY2l0eUlkOiAnbWlsYW4nLFxuICAgIGtpY2tlcjogJ1Byb3Zpc2lvbmFsIENpdmljIENvdW5jaWwgXHUwMEI3IE1pbGFuJyxcbiAgICB0aXRsZTogJ0NoYXJ0ZXIgb2YgdGhlIEZpdmUgRGF5cycsXG4gICAgYm9keTpcbiAgICAgICdBZnRlciBkcml2aW5nIGdhcnJpc29ucyBmcm9tIHRoZSBiYXJyaWNhZGVzLCBNaWxhbmVzZSBhcnRpc2FucyBhbmQgbm9ydGhlcm4gSXRhbGlhbiBsaWJlcmFscyBtdXN0IGFncmVlIG9uIGEgc2hhcmVkIGNvbnN0aXR1dGlvbmFsIGNvdW5jaWwuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRmVkZXJhdGVkIENvbnN0aXR1dGlvbmFsIENvdW5jaWwnLFxuICAgICAgICB0YWc6ICdDb2FsaXRpb24gQ29tcHJvbWlzZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQmluZCBMb21iYXJkIGFydGlzYW5zIGFuZCBQaWVkbW9udGVzZSBsaWJlcmFscyBpbnRvIGEgbXV0dWFsIGRlZmVuc2UgY2hhcnRlci4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiAxNixcbiAgICAgICAgdW5pdHlEZWx0YTogMTIsXG4gICAgICAgIHRocmVhdERlbHRhOiAtNyxcbiAgICAgICAgc2lnbmFsRGVsdGE6IDIwLFxuICAgICAgICByYXRpZmllczogdHJ1ZSxcbiAgICAgICAgdGlja2VyTGluZTogJ01JTEFOIFJBVElGSUVTIEZJVkUgREFZUyBDSEFSVEVSIFx1MjAxNCBBTFBJTkUgVEVMRUdSQVBIIExJTkVTIEJMQVpFIEJSSUdIVCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0ltbWVkaWF0ZSBEeW5hc3RpYyBBbm5leGF0aW9uJyxcbiAgICAgICAgdGFnOiAnTW9kZXJhdGUgTWVyZ2VyJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdMb3cgYmFuZHdpZHRoIGNvc3QsIGJ1dCByZXB1YmxpY2FuIGFydGlzYW5zIGZlZWwgc2lkZWxpbmVkIGZyb20gdGhlIGFzc2VtYmx5LicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDYsXG4gICAgICAgIHVuaXR5RGVsdGE6IC04LFxuICAgICAgICB0aHJlYXREZWx0YTogNCxcbiAgICAgICAgc2lnbmFsRGVsdGE6IDEyLFxuICAgICAgICByYXRpZmllczogdHJ1ZSxcbiAgICAgICAgdGlja2VyTGluZTogJ01JTEFOIFZPVEVTIEZPUiBEWU5BU1RJQyBNRVJHRVIgXHUyMDE0IEFSVElTQU4gQ0xVQlMgVk9JQ0UgRElTQ09OVEVOVCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0RlY2xhcmUgQ2l2aWMgTWlsaXRpYSBSZXB1YmxpYycsXG4gICAgICAgIHRhZzogJ0JhcnJpY2FkZSBEZWZpYW5jZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnSW5zcGlyZSB1cmJhbiB3b3JrZXJzIGFjcm9zcyBMb21iYXJkeSB3aGlsZSBkcmF3aW5nIGZpZXJjZSBpbXBlcmlhbCBjb3VudGVyLXByZXNzdXJlLicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDEwLFxuICAgICAgICB1bml0eURlbHRhOiA1LFxuICAgICAgICB0aHJlYXREZWx0YTogOCxcbiAgICAgICAgc2lnbmFsRGVsdGE6IDE2LFxuICAgICAgICByYXRpZmllczogdHJ1ZSxcbiAgICAgICAgdGlja2VyTGluZTogJ01JTEFOIEZPUk1TIENJVklDIE1JTElUSUEgXHUyMDE0IElNUEVSSUFMIEdBUlJJU09OUyBSRUdST1VQIElOIFFVQURSSUxBVEVSQUwnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEVYVFJBX0NSSVNFUzogcmVhZG9ubHkgQ2hhcnRlckRpbGVtbWFbXSA9IFtcbiAge1xuICAgIGlkOiAnY3Jpc2lzLWZyYW5jaGlzZS1zcGxpdCcsXG4gICAgY2l0eUlkOiAncGFyaXMnLFxuICAgIGtpY2tlcjogJ0VtZXJnZW5jeSBDb2FsaXRpb24gQ29uZ3Jlc3MgXHUwMEI3IEV1cm9wZScsXG4gICAgdGl0bGU6ICdEaXNwdXRlIE92ZXIgVm90aW5nIEZyYW5jaGlzZXMnLFxuICAgIGJvZHk6XG4gICAgICAnTWlkZGxlLWNsYXNzIGRlcHV0aWVzIHdhcm4gYWdhaW5zdCByYXBpZCBzdWZmcmFnZSBleHBhbnNpb24gd2hpbGUgdXJiYW4gd29ya2VycyB0aHJlYXRlbiB0byBhYmFuZG9uIHRoZSBhc3NlbWJsaWVzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ01lZGlhdGUgUGhhc2VkIFVuaXZlcnNhbCBGcmFuY2hpc2UnLFxuICAgICAgICB0YWc6ICdIb2xkIENvYWxpdGlvbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3BlbmQgY29ycmVzcG9uZGVudCBjYXBpdGFsIHRvIGRyYWZ0IGEgdW5pZnlpbmcgdGltZXRhYmxlIGFjcm9zcyBjYXBpdGFscy4nLFxuICAgICAgICBiYW5kd2lkdGhDb3N0OiAxNSxcbiAgICAgICAgdW5pdHlEZWx0YTogMTAsXG4gICAgICAgIHRocmVhdERlbHRhOiAtNixcbiAgICAgICAgc2lnbmFsRGVsdGE6IDEwLFxuICAgICAgICByYXRpZmllczogZmFsc2UsXG4gICAgICAgIHRpY2tlckxpbmU6ICdDT05HUkVTUyBNRURJQVRFUyBGUkFOQ0hJU0UgQUNDT1JEIFx1MjAxNCBDT0FMSVRJT04gVU5JVFkgUkVDT1ZFUlMnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdTaWRlIFdpdGggTW9kZXJhdGUgUHJvcGVydHkgVm90ZXJzJyxcbiAgICAgICAgdGFnOiAnU2F2ZSBDYXBpdGFsJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQcmVzZXJ2ZSBiYW5kd2lkdGgsIGJ1dCB1cmJhbiBsYWJvciBzdHJpa2VzIHdlYWtlbiBhc3NlbWJsaWVzLicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDAsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0xMCxcbiAgICAgICAgdGhyZWF0RGVsdGE6IDcsXG4gICAgICAgIHNpZ25hbERlbHRhOiA1LFxuICAgICAgICByYXRpZmllczogZmFsc2UsXG4gICAgICAgIHRpY2tlckxpbmU6ICdGUkFOQ0hJU0UgU1BMSVQgV0lERU5TIFx1MjAxNCBDT05TRVJWQVRJVkUgQ09VUlRTIEdBSU4gTU9NRU5UVU0nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjcmlzaXMtYm9yZGVyLWRpc3B1dGUnLFxuICAgIGNpdHlJZDogJ2J1ZGFwZXN0JyxcbiAgICBraWNrZXI6ICdFbWVyZ2VuY3kgQ29hbGl0aW9uIENvbmdyZXNzIFx1MDBCNyBDZW50cmFsIEV1cm9wZScsXG4gICAgdGl0bGU6ICdSaXZhbCBOYXRpb25hbCBCb3JkZXJzIENyaXNpcycsXG4gICAgYm9keTpcbiAgICAgICdDb21wZXRpbmcgbmF0aW9uYWwgYXNzZW1ibGllcyBjbGFpbSBvdmVybGFwcGluZyByYWlsIGh1YnMsIGdpdmluZyBjb25zZXJ2YXRpdmUgbW9uYXJjaGllcyBhbiBvcGVuaW5nIHRvIHJlZ3JvdXAuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQnJva2VyIE11dHVhbCBSYWlsICYgQm9yZGVyIFRyZWF0eScsXG4gICAgICAgIHRhZzogJ0hvbGQgQ29hbGl0aW9uJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdDb21taXQgdGVsZWdyYXBoIGJhbmR3aWR0aCB0byByYXRpZnkgbmV1dHJhbCBjb3JyaWRvcnMgYW5kIG1pbm9yaXR5IGNoYXJ0ZXJzLicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDE1LFxuICAgICAgICB1bml0eURlbHRhOiAxMSxcbiAgICAgICAgdGhyZWF0RGVsdGE6IC03LFxuICAgICAgICBzaWduYWxEZWx0YTogMTIsXG4gICAgICAgIHJhdGlmaWVzOiBmYWxzZSxcbiAgICAgICAgdGlja2VyTGluZTogJ0NBUElUQUxTIFNJR04gTVVUVUFMIEJPUkRFUiBUUkVBVFkgXHUyMDE0IElNUEVSSUFMIERJVklERS1BTkQtUlVMRSBUSFdBUlRFRCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0xldCBSaXZhbCBBc3NlbWJsaWVzIENvbnRlc3QgQ2xhaW1zJyxcbiAgICAgICAgdGFnOiAnQ29uc2VydmUgU3RyYWluJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdBdm9pZCBpbW1lZGlhdGUgc3RyYWluLCBidXQgbW9uYXJjaGllcyBleHBsb2l0IHRoZSBuYXRpb25hbGlzdCByaWZ0LicsXG4gICAgICAgIGJhbmR3aWR0aENvc3Q6IDAsXG4gICAgICAgIHVuaXR5RGVsdGE6IC0xMixcbiAgICAgICAgdGhyZWF0RGVsdGE6IDksXG4gICAgICAgIHNpZ25hbERlbHRhOiAwLFxuICAgICAgICByYXRpZmllczogZmFsc2UsXG4gICAgICAgIHRpY2tlckxpbmU6ICdSSVZBTCBOQVRJT05BTCBCT1JERVJTIENMQVNIIFx1MjAxNCBDT05TRVJWQVRJVkUgTU9OQVJDSElFUyBSRUdST1VQJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBBTUJJRU5UX1RJQ0tFUl9IRUFETElORVM6IHJlYWRvbmx5IHN0cmluZ1tdID0gW1xuICAnUEFSSVM6IFBSSU5USU5HIFBSRVNTRVMgUlVOIERBWSBBTkQgTklHSFQgQVMgQ09OU1RJVFVUSU9OQUwgRFJBRlRTIENJUkNVTEFURScsXG4gICdWSUVOTkE6IFVOSVZFUlNJVFkgU1RVREVOVFMgQU5EIEFSVElTQU5TIEZPUk0gSk9JTlQgQ0lWSUMgR1VBUkQnLFxuICAnQkVSTElOOiBURUxFR1JBUEggT1BFUkFUT1JTIFJFTEFZIFBBUkxJQU1FTlRBUlkgUEVUSVRJT05TIEFDUk9TUyBQUlVTU0lBJyxcbiAgJ0JVREFQRVNUOiBUV0VMVkUgUE9JTlRTIFJFQUQgQUxPVUQgQkVGT1JFIFBBQ0tFRCBDUk9XRCBPTiBUSEUgREFOVUJFJyxcbiAgJ01JTEFOOiBCQVJSSUNBREVTIEhPTEQgQVMgVk9MVU5URUVSUyBTVFJJTkcgQ09QUEVSIFNJR05BTCBXSVJFUycsXG4gICdFVVJPUEU6IFJBSUwgTE9DT01PVElWRVMgQ0FSUlkgTkVXU1BBUEVSUyBGQVNURVIgVEhBTiBJTVBFUklBTCBDT1VSSUVSUycsXG5dO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENJVFlfQ09ORklHUyB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgQ2l0eUlkLCBXaXJlU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuaW50ZXJmYWNlIENpdHlOb2RlVmlzdWFsIHtcbiAgaWQ6IENpdHlJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBlbWJsZW06IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZ0dmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBuYW1lUGxhdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbmFtZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0dXNUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBHYW1lU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBvblNjZW5lUmVhZHlDYj86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25TZWxlY3RDYj86ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBtYXBJbWchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY29tcGFzc0ltZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB3aXJlR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgY2l0eVZpc3VhbHM6IFJlY29yZDxDaXR5SWQsIENpdHlOb2RlVmlzdWFsPiA9IHt9IGFzIFJlY29yZDxDaXR5SWQsIENpdHlOb2RlVmlzdWFsPjtcbiAgcHJpdmF0ZSBjb3VyaWVyUG9vbDogTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBzdG9ybVBvb2w6IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4gPSBuZXcgTWFwKCk7XG5cbiAgcHJpdmF0ZSBtYXBSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiAxMjgwLCBoOiA3MjAgfTtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZChzaW06IEdhbWVTaW11bGF0aW9uLCBvblJlYWR5OiAoKSA9PiB2b2lkLCBvblNlbGVjdDogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25TY2VuZVJlYWR5Q2IgPSBvblJlYWR5O1xuICAgIHRoaXMub25TZWxlY3RDYiA9IG9uU2VsZWN0O1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdldXJvcGVfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9ldXJvcGVfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2l0eV9lbWJsZW0nLCAnYXNzZXRzL3Nwcml0ZXMvY2l0eV9lbWJsZW0ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb3VyaWVyJywgJ2Fzc2V0cy9zcHJpdGVzL2NvdXJpZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb21wYXNzX3Jvc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY29tcGFzc19yb3NlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3Rvcm1fY2xvdWQnLCAnYXNzZXRzL3Nwcml0ZXMvc3Rvcm1fY2xvdWQucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuICAgIHRoaXMuY291cmllclBvb2wuY2xlYXIoKTtcbiAgICB0aGlzLnN0b3JtUG9vbC5jbGVhcigpO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMWIxNTBmJyk7XG5cbiAgICAvLyBMaXRob2dyYXBoIG1hcCBiYWNrZ3JvdW5kXG4gICAgdGhpcy5tYXBJbWcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZXVyb3BlX21hcCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBPcm5hdGUgZW5ncmF2ZWQgY29tcGFzcyByb3NlIGluIGxvd2VyLWxlZnQgc2VhIGNvcm5lclxuICAgIHRoaXMuY29tcGFzc0ltZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjb21wYXNzX3Jvc2UnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDIpLnNldEFscGhhKDAuODYpO1xuXG4gICAgLy8gVGVsZWdyYXBoICYgcmFpbCB3aXJlcyBncmFwaGljcyBsYXllclxuICAgIHRoaXMud2lyZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyBTcGFya3MsIHB1bHNlcywgc3RhdGljIGFyY3MgbGF5ZXJcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcblxuICAgIC8vIENyZWF0ZSA1IGNhcGl0YWwgbm9kZXNcbiAgICB0aGlzLmNpdHlWaXN1YWxzID0ge30gYXMgUmVjb3JkPENpdHlJZCwgQ2l0eU5vZGVWaXN1YWw+O1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIENJVFlfQ09ORklHUykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDUpO1xuICAgICAgY29uc3QgcmluZ0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBlbWJsZW0gPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY2l0eV9lbWJsZW0nKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgY29uc3QgbmFtZVBsYXRlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMzIsIGNmZy5uYW1lLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzI0MTkxMScsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDQ4LCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZjVlYWQwJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgc3Ryb2tlOiAnIzI0MTkxMScsXG4gICAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbcmluZ0dmeCwgZW1ibGVtLCBuYW1lUGxhdGUsIG5hbWVUZXh0LCBzdGF0dXNUZXh0XSk7XG4gICAgICB0aGlzLmNpdHlWaXN1YWxzW2NmZy5pZF0gPSB7XG4gICAgICAgIGlkOiBjZmcuaWQsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgZW1ibGVtLFxuICAgICAgICByaW5nR2Z4LFxuICAgICAgICBuYW1lUGxhdGUsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICBzdGF0dXNUZXh0LFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBVbmlmaWVkIHBvaW50ZXIgaGFuZGxlciBmb3IgY2l0aWVzIGFuZCB3aXJlcyAod29ya3MgaWRlbnRpY2FsbHkgZm9yIG1vdXNlICYgdG91Y2gpXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCB0aGlzLmhhbmRsZVBvaW50ZXJEb3duLCB0aGlzKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgcmVzaXplXG4gICAgdGhpcy5sYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplLCB0aGlzKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoUGhhc2VyLlNjZW5lcy5FdmVudHMuU0hVVERPV04sICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG4gICAgICB0aGlzLmlucHV0Lm9mZigncG9pbnRlcmRvd24nLCB0aGlzLmhhbmRsZVBvaW50ZXJEb3duLCB0aGlzKTtcbiAgICAgIHRoaXMuY291cmllclBvb2wuY2xlYXIoKTtcbiAgICAgIHRoaXMuc3Rvcm1Qb29sLmNsZWFyKCk7XG4gICAgfSk7XG5cbiAgICBpZiAodGhpcy5vblNjZW5lUmVhZHlDYikgdGhpcy5vblNjZW5lUmVhZHlDYigpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpOiB2b2lkIHtcbiAgICB0aGlzLmxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0KHZ3OiBudW1iZXIsIHZoOiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBGaXQgMjoxIGV1cm9wZV9tYXAgY2xlYW5seSB3aGlsZSBwcmVzZXJ2aW5nIGFzcGVjdCBhbmQgZmlsbGluZyBuaWNlbHlcbiAgICBjb25zdCBtYXBBc3BlY3QgPSAyMDQ4IC8gMTAyNDsgLy8gMi4wXG4gICAgY29uc3QgaHVkVG9wUGFkID0gdncgPCA5MDAgPyA1MiA6IDY4O1xuICAgIGNvbnN0IGh1ZEJvdHRvbVBhZCA9IHZ3IDwgOTAwID8gNzggOiA5NjtcbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgzMjAsIHZ3IC0gMTYpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDIyMCwgdmggLSBodWRUb3BQYWQgLSBodWRCb3R0b21QYWQpO1xuXG4gICAgbGV0IGRyYXdXID0gYXZhaWxXO1xuICAgIGxldCBkcmF3SCA9IGRyYXdXIC8gbWFwQXNwZWN0O1xuICAgIGlmIChkcmF3SCA+IGF2YWlsSCkge1xuICAgICAgZHJhd0ggPSBhdmFpbEg7XG4gICAgICBkcmF3VyA9IGRyYXdIICogbWFwQXNwZWN0O1xuICAgIH1cbiAgICAvLyBTbGlnaHQgYmxlZWQtZmlsbCBvbiB3aWRlIHNjcmVlbnMgc28gcGFyY2htZW50IGxvb2tzIHJpY2hcbiAgICBjb25zdCBjeCA9IHZ3ICogMC41O1xuICAgIGNvbnN0IGN5ID0gaHVkVG9wUGFkICsgYXZhaWxIICogMC41O1xuXG4gICAgdGhpcy5tYXBSZWN0ID0geyB4OiBjeCAtIGRyYXdXICogMC41LCB5OiBjeSAtIGRyYXdIICogMC41LCB3OiBkcmF3VywgaDogZHJhd0ggfTtcbiAgICB0aGlzLm1hcEltZy5zZXRQb3NpdGlvbihjeCwgY3kpLnNldERpc3BsYXlTaXplKGRyYXdXLCBkcmF3SCk7XG5cbiAgICAvLyBDb21wYXNzIHJvc2UgaW4gYm90dG9tLWxlZnQgQXRsYW50aWMvQmF5IG9mIEJpc2NheSBjb3JuZXIgb2YgdGhlIG1hcFxuICAgIGNvbnN0IGNvbXBhc3NTY2FsZSA9IE1hdGgubWF4KDAuMjQsIE1hdGgubWluKDAuNDYsIGRyYXdXIC8gMjQwMCkpO1xuICAgIHRoaXMuY29tcGFzc0ltZ1xuICAgICAgLnNldFBvc2l0aW9uKHRoaXMubWFwUmVjdC54ICsgZHJhd1cgKiAwLjExLCB0aGlzLm1hcFJlY3QueSArIGRyYXdIICogMC44MClcbiAgICAgIC5zZXRTY2FsZShjb21wYXNzU2NhbGUpO1xuXG4gICAgLy8gVXBkYXRlIGNpdHkgbm9kZSBwb3NpdGlvbnMgJiBzY2FsZVxuICAgIGNvbnN0IG5vZGVTY2FsZSA9IE1hdGgubWF4KDAuMTksIE1hdGgubWluKDAuMzIsIGRyYXdXIC8gMzcwMCkpO1xuICAgIGNvbnN0IHBsYXRlT2Zmc2V0WSA9IE1hdGgucm91bmQoMjU2ICogbm9kZVNjYWxlICogMC41NCArIDEwKTtcblxuICAgIGZvciAoY29uc3QgY2ZnIG9mIENJVFlfQ09ORklHUykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5jaXR5VmlzdWFsc1tjZmcuaWRdO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLm1hcFRvU2NyZWVuKGNmZy51LCBjZmcudik7XG4gICAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKHB0LngsIHB0LnkpO1xuICAgICAgdmlzLmVtYmxlbS5zZXRTY2FsZShub2RlU2NhbGUpO1xuXG4gICAgICBjb25zdCBmb250U2l6ZSA9IHZ3IDwgOTAwID8gMTIgOiAxNDtcbiAgICAgIHZpcy5uYW1lVGV4dC5zZXRGb250U2l6ZShmb250U2l6ZSkuc2V0UG9zaXRpb24oMCwgcGxhdGVPZmZzZXRZKTtcbiAgICAgIHZpcy5zdGF0dXNUZXh0LnNldEZvbnRTaXplKE1hdGgubWF4KDEwLCBmb250U2l6ZSAtIDMpKS5zZXRQb3NpdGlvbigwLCBwbGF0ZU9mZnNldFkgKyAxNik7XG5cbiAgICAgIGNvbnN0IHB3ID0gTWF0aC5tYXgoNjYsIHZpcy5uYW1lVGV4dC53aWR0aCArIDE2KTtcbiAgICAgIGNvbnN0IHBoID0gZm9udFNpemUgKyA3O1xuICAgICAgdmlzLm5hbWVQbGF0ZS5jbGVhcigpO1xuICAgICAgdmlzLm5hbWVQbGF0ZS5maWxsU3R5bGUoMHhmMmU0YzQsIDAuOTQpO1xuICAgICAgdmlzLm5hbWVQbGF0ZS5saW5lU3R5bGUoMS42LCAweDJiMWQxMiwgMC45Mik7XG4gICAgICB2aXMubmFtZVBsYXRlLmZpbGxSb3VuZGVkUmVjdCgtcHcgKiAwLjUsIHBsYXRlT2Zmc2V0WSAtIHBoICogMC41LCBwdywgcGgsIDMpO1xuICAgICAgdmlzLm5hbWVQbGF0ZS5zdHJva2VSb3VuZGVkUmVjdCgtcHcgKiAwLjUsIHBsYXRlT2Zmc2V0WSAtIHBoICogMC41LCBwdywgcGgsIDMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbWFwVG9TY3JlZW4odTogbnVtYmVyLCB2OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCArIHUgKiB0aGlzLm1hcFJlY3QudyxcbiAgICAgIHk6IHRoaXMubWFwUmVjdC55ICsgdiAqIHRoaXMubWFwUmVjdC5oLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVBvaW50ZXJEb3duKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSB8fCB0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5wYXVzZWQpIHJldHVybjtcblxuICAgIGNvbnN0IHB4ID0gcG9pbnRlci54O1xuICAgIGNvbnN0IHB5ID0gcG9pbnRlci55O1xuXG4gICAgLy8gMS4gSGl0LXRlc3QgY2l0aWVzIGZpcnN0IChnZW5lcm91cyB0YXAgcmFkaXVzIGZvciB0b3VjaClcbiAgICBjb25zdCBjaXR5SGl0UiA9IE1hdGgubWF4KDMyLCB0aGlzLm1hcFJlY3QudyAqIDAuMDM2KTtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBDSVRZX0NPTkZJR1MpIHtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy5tYXBUb1NjcmVlbihjZmcudSwgY2ZnLnYpO1xuICAgICAgaWYgKE1hdGguaHlwb3QocHggLSBwdC54LCBweSAtIHB0LnkpIDw9IGNpdHlIaXRSKSB7XG4gICAgICAgIGNvbnN0IGFscmVhZHlTZWxlY3RlZCA9XG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0ZWQ/LmtpbmQgPT09ICdjaXR5JyAmJiB0aGlzLnNpbS5zZWxlY3RlZC5pZCA9PT0gY2ZnLmlkO1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RDaXR5KGNmZy5pZCk7XG4gICAgICAgIGNvbnN0IGNpdHkgPSB0aGlzLnNpbS5jaXRpZXNbY2ZnLmlkXTtcbiAgICAgICAgaWYgKCFjaXR5LmNoYXJ0ZXJSYXRpZmllZCAmJiBjaXR5LmNoYXJ0ZXJQcm9ncmVzcyA+PSAxMDApIHtcbiAgICAgICAgICB0aGlzLnNpbS5vcGVuQ2hhcnRlckZvckNpdHkoY2ZnLmlkKTtcbiAgICAgICAgfSBlbHNlIGlmIChhbHJlYWR5U2VsZWN0ZWQpIHtcbiAgICAgICAgICBpZiAoY2l0eS5pc09mZmxpbmUgfHwgY2l0eS5zaWduYWwgPCA0MCkge1xuICAgICAgICAgICAgdGhpcy5zaW0uYm9vc3RDaXR5U2lnbmFsKGNmZy5pZCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLmRpc3BhdGNoRnJvbUNpdHkoY2ZnLmlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMub25TZWxlY3RDYikgdGhpcy5vblNlbGVjdENiKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBIaXQtdGVzdCB0ZWxlZ3JhcGggd2lyZXMgKGRpc3RhbmNlIHRvIHNlZ21lbnQpXG4gICAgY29uc3Qgd2lyZUhpdERpc3QgPSBNYXRoLm1heCgxOCwgdGhpcy5tYXBSZWN0LncgKiAwLjAxOCk7XG4gICAgbGV0IGJlc3RXaXJlOiBXaXJlU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSB3aXJlSGl0RGlzdDtcbiAgICBmb3IgKGNvbnN0IHdpcmUgb2YgdGhpcy5zaW0ud2lyZXMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm1hcFRvU2NyZWVuKHRoaXMuc2ltLmNpdGllc1t3aXJlLmZyb21dLnUsIHRoaXMuc2ltLmNpdGllc1t3aXJlLmZyb21dLnYpO1xuICAgICAgY29uc3QgYiA9IHRoaXMubWFwVG9TY3JlZW4odGhpcy5zaW0uY2l0aWVzW3dpcmUudG9dLnUsIHRoaXMuc2ltLmNpdGllc1t3aXJlLnRvXS52KTtcbiAgICAgIGNvbnN0IGQgPSB0aGlzLmRpc3RUb1NlZ21lbnQocHgsIHB5LCBhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3RXaXJlID0gd2lyZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoYmVzdFdpcmUpIHtcbiAgICAgIGNvbnN0IGFscmVhZHlTZWxlY3RlZCA9XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdGVkPy5raW5kID09PSAnd2lyZScgJiYgdGhpcy5zaW0uc2VsZWN0ZWQuaWQgPT09IGJlc3RXaXJlLmlkO1xuICAgICAgdGhpcy5zaW0uc2VsZWN0V2lyZShiZXN0V2lyZS5pZCk7XG4gICAgICBpZiAoYWxyZWFkeVNlbGVjdGVkKSB7XG4gICAgICAgIGlmIChiZXN0V2lyZS5zdGF0dXMgPT09ICdjdXQnKSB0aGlzLnNpbS5yZXBhaXJXaXJlKGJlc3RXaXJlLmlkKTtcbiAgICAgICAgZWxzZSBpZiAoYmVzdFdpcmUuc3RhdHVzID09PSAnamFtbWVkJykgdGhpcy5zaW0uY2xlYXJKYW1taW5nKGJlc3RXaXJlLmlkKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLm9uU2VsZWN0Q2IpIHRoaXMub25TZWxlY3RDYigpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZGlzdFRvU2VnbWVudChcbiAgICBweDogbnVtYmVyLFxuICAgIHB5OiBudW1iZXIsXG4gICAgeDE6IG51bWJlcixcbiAgICB5MTogbnVtYmVyLFxuICAgIHgyOiBudW1iZXIsXG4gICAgeTI6IG51bWJlclxuICApOiBudW1iZXIge1xuICAgIGNvbnN0IGR4ID0geDIgLSB4MTtcbiAgICBjb25zdCBkeSA9IHkyIC0geTE7XG4gICAgY29uc3QgbGVuU3EgPSBkeCAqIGR4ICsgZHkgKiBkeTtcbiAgICBpZiAobGVuU3EgPCAwLjAwMSkgcmV0dXJuIE1hdGguaHlwb3QocHggLSB4MSwgcHkgLSB5MSk7XG4gICAgY29uc3QgdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICgocHggLSB4MSkgKiBkeCArIChweSAtIHkxKSAqIGR5KSAvIGxlblNxKSk7XG4gICAgcmV0dXJuIE1hdGguaHlwb3QocHggLSAoeDEgKyB0ICogZHgpLCBweSAtICh5MSArIHQgKiBkeSkpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YU1zIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIGVuZ3JhdmVkIGNvbXBhc3MgYnJlYXRoaW5nIHN3YXlcbiAgICB0aGlzLmNvbXBhc3NJbWcuc2V0Um90YXRpb24oTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDAuMzUpICogMC4wNCk7XG5cbiAgICB0aGlzLmRyYXdXaXJlc0FuZEZ4KCk7XG4gICAgdGhpcy51cGRhdGVDaXR5VmlzdWFscygpO1xuICAgIHRoaXMuc3luY0NvdXJpZXJzKCk7XG4gICAgdGhpcy5zeW5jU3Rvcm1zKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdXaXJlc0FuZEZ4KCk6IHZvaWQge1xuICAgIHRoaXMud2lyZUdmeC5jbGVhcigpO1xuICAgIHRoaXMuZnhHZnguY2xlYXIoKTtcblxuICAgIGZvciAoY29uc3Qgd2lyZSBvZiB0aGlzLnNpbS53aXJlcykge1xuICAgICAgY29uc3QgYSA9IHRoaXMubWFwVG9TY3JlZW4odGhpcy5zaW0uY2l0aWVzW3dpcmUuZnJvbV0udSwgdGhpcy5zaW0uY2l0aWVzW3dpcmUuZnJvbV0udik7XG4gICAgICBjb25zdCBiID0gdGhpcy5tYXBUb1NjcmVlbih0aGlzLnNpbS5jaXRpZXNbd2lyZS50b10udSwgdGhpcy5zaW0uY2l0aWVzW3dpcmUudG9dLnYpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuc2ltLnNlbGVjdGVkPy5raW5kID09PSAnd2lyZScgJiYgdGhpcy5zaW0uc2VsZWN0ZWQuaWQgPT09IHdpcmUuaWQ7XG5cbiAgICAgIC8vIFN1YnRsZSByYWlsIGNyb3NzLXRpZXMgYWxvbmcgaW50YWN0IG9yIGphbW1lZCBsaW5lcyBmb3IgMTl0aC1jZW50dXJ5IGxpdGhvZ3JhcGggcmFpbC90ZWxlZ3JhcGggYWVzdGhldGljXG4gICAgICBjb25zdCBkeCA9IGIueCAtIGEueDtcbiAgICAgIGNvbnN0IGR5ID0gYi55IC0gYS55O1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgY29uc3QgbnggPSAtZHkgLyBNYXRoLm1heCgxLCBsZW4pO1xuICAgICAgY29uc3QgbnkgPSBkeCAvIE1hdGgubWF4KDEsIGxlbik7XG5cbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lU3R5bGUoOSwgMHhlNmI0NGMsIDAuMzUpO1xuICAgICAgICB0aGlzLndpcmVHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgICB0aGlzLndpcmVHZngubGluZVRvKGIueCwgYi55KTtcbiAgICAgICAgdGhpcy53aXJlR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHdpcmUuc3RhdHVzID09PSAnaW50YWN0Jykge1xuICAgICAgICAvLyBJbmtlZCBiYXNlIHdpcmUgKyB3YXJtIGJyYXNzIHNoZWVuXG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lU3R5bGUoMy4yLCAweDJkMjAxNSwgMC44NSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy53aXJlR2Z4Lm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgICB0aGlzLndpcmVHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lU3R5bGUoMS40LCAweGQ4YTY0YywgMC43NSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy53aXJlR2Z4Lm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgICB0aGlzLndpcmVHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIC8vIFJhaWwgY3Jvc3MtdGlja3NcbiAgICAgICAgY29uc3Qgc3RlcCA9IDE4O1xuICAgICAgICB0aGlzLndpcmVHZngubGluZVN0eWxlKDEuMSwgMHgyZDIwMTUsIDAuNDUpO1xuICAgICAgICBmb3IgKGxldCBkID0gMjI7IGQgPCBsZW4gLSAyMjsgZCArPSBzdGVwKSB7XG4gICAgICAgICAgY29uc3QgdCA9IGQgLyBsZW47XG4gICAgICAgICAgY29uc3QgbXggPSBhLnggKyBkeCAqIHQ7XG4gICAgICAgICAgY29uc3QgbXkgPSBhLnkgKyBkeSAqIHQ7XG4gICAgICAgICAgdGhpcy53aXJlR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHRoaXMud2lyZUdmeC5tb3ZlVG8obXggLSBueCAqIDMuNSwgbXkgLSBueSAqIDMuNSk7XG4gICAgICAgICAgdGhpcy53aXJlR2Z4LmxpbmVUbyhteCArIG54ICogMy41LCBteSArIG55ICogMy41KTtcbiAgICAgICAgICB0aGlzLndpcmVHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHdpcmUuc3RhdHVzID09PSAnY3V0Jykge1xuICAgICAgICAvLyBCcm9rZW4gZW5kcyB3aXRoIGEgY2VudHJhbCBnYXAgYW5kIEJSSUdIVCBPUkFOR0UgQ1JBQ0tMSU5HIFNQQVJLU1xuICAgICAgICBjb25zdCBnYXAgPSAwLjA5O1xuICAgICAgICBjb25zdCBtMXggPSBhLnggKyBkeCAqICgwLjUgLSBnYXApO1xuICAgICAgICBjb25zdCBtMXkgPSBhLnkgKyBkeSAqICgwLjUgLSBnYXApO1xuICAgICAgICBjb25zdCBtMnggPSBhLnggKyBkeCAqICgwLjUgKyBnYXApO1xuICAgICAgICBjb25zdCBtMnkgPSBhLnkgKyBkeSAqICgwLjUgKyBnYXApO1xuXG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lU3R5bGUoMywgMHg1YzIwMTYsIDAuODUpO1xuICAgICAgICB0aGlzLndpcmVHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgICB0aGlzLndpcmVHZngubGluZVRvKG0xeCwgbTF5KTtcbiAgICAgICAgdGhpcy53aXJlR2Z4Lm1vdmVUbyhtMngsIG0yeSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgICB0aGlzLndpcmVHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIC8vIENyYWNrbGluZyBicmlnaHQgb3JhbmdlIGVsZWN0cmljYWwgc3BhcmtzIGF0IHRoZSBzZXZlcmVkIGdhcCFcbiAgICAgICAgY29uc3QgY3ggPSAobTF4ICsgbTJ4KSAqIDAuNTtcbiAgICAgICAgY29uc3QgY3kgPSAobTF5ICsgbTJ5KSAqIDAuNTtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAwLjY1ICsgMC4zNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyOCArIHdpcmUuc3BhcmtUaW1lciAqIDEwKTtcblxuICAgICAgICAvLyBHbG93aW5nIG9yYW5nZSBoYWxvXG4gICAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKDB4ZmY2YTAwLCAwLjM1ICogcHVsc2UpO1xuICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxDaXJjbGUoY3gsIGN5LCAxOCk7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKDB4ZmZhZTIyLCAwLjc1ICogcHVsc2UpO1xuICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxDaXJjbGUoY3gsIGN5LCA4KTtcblxuICAgICAgICAvLyBKYWdnZWQgYnJpZ2h0IG9yYW5nZS15ZWxsb3cgc3BhcmsgYXJjc1xuICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgyLjIsIDB4ZmY4YzFhLCAwLjk1KTtcbiAgICAgICAgZm9yIChsZXQgcyA9IDA7IHMgPCA1OyBzKyspIHtcbiAgICAgICAgICBjb25zdCBhbmcgPSAodGhpcy5hbmltVGltZSAqIDExICsgcyAqIDEuMzUgKyB3aXJlLmlkLmxlbmd0aCkgJSAoTWF0aC5QSSAqIDIpO1xuICAgICAgICAgIGNvbnN0IHIxID0gNiArICgocyAqIDcpICUgNik7XG4gICAgICAgICAgY29uc3QgcjIgPSAxNSArICgoTWF0aC5mbG9vcih0aGlzLmFuaW1UaW1lICogMjApICsgcyAqIDUpICUgMTApO1xuICAgICAgICAgIGNvbnN0IGp4ID0gY3ggKyBNYXRoLmNvcyhhbmcpICogcjE7XG4gICAgICAgICAgY29uc3QgankgPSBjeSArIE1hdGguc2luKGFuZykgKiByMTtcbiAgICAgICAgICBjb25zdCBleCA9IGN4ICsgTWF0aC5jb3MoYW5nICsgMC4yNSkgKiByMjtcbiAgICAgICAgICBjb25zdCBleSA9IGN5ICsgTWF0aC5zaW4oYW5nICsgMC4yNSkgKiByMjtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHRoaXMuZnhHZngubW92ZVRvKGN4LCBjeSk7XG4gICAgICAgICAgdGhpcy5meEdmeC5saW5lVG8oangsIGp5KTtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVUbyhleCwgZXkpO1xuICAgICAgICAgIHRoaXMuZnhHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICAgIC8vIEJyaWdodCB3aGl0ZS1ob3QgY29yZVxuICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZSgweGZmZjFiOCwgMC45NSk7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbENpcmNsZShjeCwgY3ksIDMuNSk7XG4gICAgICB9IGVsc2UgaWYgKHdpcmUuc3RhdHVzID09PSAncmVwYWlyaW5nJykge1xuICAgICAgICB0aGlzLndpcmVHZngubGluZVN0eWxlKDMsIDB4NmI0YzI0LCAwLjc1KTtcbiAgICAgICAgdGhpcy53aXJlR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLndpcmVHZngubW92ZVRvKGEueCwgYS55KTtcbiAgICAgICAgdGhpcy53aXJlR2Z4LmxpbmVUbyhiLngsIGIueSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgLy8gUmVwYWlyIHByb2dyZXNzIGhpZ2hsaWdodFxuICAgICAgICBjb25zdCByeCA9IGEueCArIGR4ICogd2lyZS5yZXBhaXJQcm9ncmVzcztcbiAgICAgICAgY29uc3QgcnkgPSBhLnkgKyBkeSAqIHdpcmUucmVwYWlyUHJvZ3Jlc3M7XG4gICAgICAgIHRoaXMud2lyZUdmeC5saW5lU3R5bGUoNCwgMHhlNmI0NGMsIDAuOTUpO1xuICAgICAgICB0aGlzLndpcmVHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgICB0aGlzLndpcmVHZngubGluZVRvKHJ4LCByeSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9IGVsc2UgaWYgKHdpcmUuc3RhdHVzID09PSAnamFtbWVkJykge1xuICAgICAgICAvLyBJbXBlcmlhbCBqYW1taW5nOiBjcmltc29uLXZpb2xldCBpbnRlcmZlcmVuY2UgemlnemFnIHdhdmVcbiAgICAgICAgdGhpcy53aXJlR2Z4LmxpbmVTdHlsZSgzLjIsIDB4NmIxZDNhLCAwLjg4KTtcbiAgICAgICAgdGhpcy53aXJlR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLndpcmVHZngubW92ZVRvKGEueCwgYS55KTtcbiAgICAgICAgdGhpcy53aXJlR2Z4LmxpbmVUbyhiLngsIGIueSk7XG4gICAgICAgIHRoaXMud2lyZUdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgY29uc3Qgc2VncyA9IDE0O1xuICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgyLjAsIDB4ZDkzODVhLCAwLjg1KTtcbiAgICAgICAgdGhpcy5meEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgZm9yIChsZXQgayA9IDA7IGsgPD0gc2VnczsgaysrKSB7XG4gICAgICAgICAgY29uc3QgdCA9IGsgLyBzZWdzO1xuICAgICAgICAgIGNvbnN0IGFtcCA9IE1hdGguc2luKHQgKiBNYXRoLlBJKSAqIDcgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMTQgKyBrICogMS40KTtcbiAgICAgICAgICBjb25zdCB3eCA9IGEueCArIGR4ICogdCArIG54ICogYW1wO1xuICAgICAgICAgIGNvbnN0IHd5ID0gYS55ICsgZHkgKiB0ICsgbnkgKiBhbXA7XG4gICAgICAgICAgaWYgKGsgPT09IDApIHRoaXMuZnhHZngubW92ZVRvKHd4LCB3eSk7XG4gICAgICAgICAgZWxzZSB0aGlzLmZ4R2Z4LmxpbmVUbyh3eCwgd3kpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZnhHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIERyYXcgZ2xvd2luZyB0ZWxlZ3JhcGggcHVsc2VzIGFsb25nIHdpcmVzXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuc2ltLnB1bHNlcykge1xuICAgICAgY29uc3QgYSA9IHRoaXMubWFwVG9TY3JlZW4odGhpcy5zaW0uY2l0aWVzW3AuZnJvbV0udSwgdGhpcy5zaW0uY2l0aWVzW3AuZnJvbV0udik7XG4gICAgICBjb25zdCBiID0gdGhpcy5tYXBUb1NjcmVlbih0aGlzLnNpbS5jaXRpZXNbcC50b10udSwgdGhpcy5zaW0uY2l0aWVzW3AudG9dLnYpO1xuICAgICAgY29uc3QgcHggPSBhLnggKyAoYi54IC0gYS54KSAqIHAudDtcbiAgICAgIGNvbnN0IHB5ID0gYS55ICsgKGIueSAtIGEueSkgKiBwLnQ7XG5cbiAgICAgIGNvbnN0IHRhaWxUID0gTWF0aC5tYXgoMCwgcC50IC0gMC4wOCk7XG4gICAgICBjb25zdCB0eCA9IGEueCArIChiLnggLSBhLngpICogdGFpbFQ7XG4gICAgICBjb25zdCB0eSA9IGEueSArIChiLnkgLSBhLnkpICogdGFpbFQ7XG5cbiAgICAgIGlmIChwLmtpbmQgPT09ICdqYW1tZWQnKSB7XG4gICAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKDMuNSwgMHhkOTM4NWEsIDAuNik7XG4gICAgICAgIHRoaXMuZnhHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMuZnhHZngubW92ZVRvKHR4LCB0eSk7XG4gICAgICAgIHRoaXMuZnhHZngubGluZVRvKHB4LCBweSk7XG4gICAgICAgIHRoaXMuZnhHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZSgweGZmNzc5OSwgMC45KTtcbiAgICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKHB4LCBweSwgNC41KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGlzRGlzcGF0Y2ggPSBwLmtpbmQgPT09ICdkaXNwYXRjaCc7XG4gICAgICAgIGNvbnN0IG91dGVyUiA9IGlzRGlzcGF0Y2ggPyAxMyA6IDguNTtcbiAgICAgICAgY29uc3QgaW5uZXJSID0gaXNEaXNwYXRjaCA/IDUuNSA6IDMuNTtcblxuICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZShpc0Rpc3BhdGNoID8gNC41IDogMi41LCAweGZmYjgzMywgaXNEaXNwYXRjaCA/IDAuODIgOiAwLjU1KTtcbiAgICAgICAgdGhpcy5meEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5meEdmeC5tb3ZlVG8odHgsIHR5KTtcbiAgICAgICAgdGhpcy5meEdmeC5saW5lVG8ocHgsIHB5KTtcbiAgICAgICAgdGhpcy5meEdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgdGhpcy5meEdmeC5maWxsU3R5bGUoMHhmZmE2MjIsIGlzRGlzcGF0Y2ggPyAwLjM2IDogMC4yNCk7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbENpcmNsZShweCwgcHksIG91dGVyUik7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKDB4ZmZmNGMyLCAwLjk4KTtcbiAgICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKHB4LCBweSwgaW5uZXJSKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNpdHlWaXN1YWxzKCk6IHZvaWQge1xuICAgIGNvbnN0IGJhc2VSID0gTWF0aC5tYXgoMjQsIE1hdGgubWluKDM2LCB0aGlzLm1hcFJlY3QudyAqIDAuMDI5KSk7XG5cbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBDSVRZX0NPTkZJR1MpIHtcbiAgICAgIGNvbnN0IGNpdHkgPSB0aGlzLnNpbS5jaXRpZXNbY2ZnLmlkXTtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuY2l0eVZpc3VhbHNbY2ZnLmlkXTtcbiAgICAgIGlmICghY2l0eSB8fCAhdmlzKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuc2ltLnNlbGVjdGVkPy5raW5kID09PSAnY2l0eScgJiYgdGhpcy5zaW0uc2VsZWN0ZWQuaWQgPT09IGNpdHkuaWQ7XG4gICAgICB2aXMucmluZ0dmeC5jbGVhcigpO1xuXG4gICAgICAvLyBTZWxlY3Rpb24gaGFsb1xuICAgICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgdmlzLnJpbmdHZngubGluZVN0eWxlKDMsIDB4ZmZkMjY5LCAwLjkpO1xuICAgICAgICB2aXMucmluZ0dmeC5zdHJva2VDaXJjbGUoMCwgMCwgYmFzZVIgKyA3KTtcbiAgICAgIH1cblxuICAgICAgLy8gRGlzcGF0Y2ggZmxhc2ggcmlwcGxlXG4gICAgICBpZiAoY2l0eS5kaXNwYXRjaEZsYXNoID4gMCkge1xuICAgICAgICBjb25zdCByciA9IGJhc2VSICsgKDEgLSBjaXR5LmRpc3BhdGNoRmxhc2gpICogMjY7XG4gICAgICAgIHZpcy5yaW5nR2Z4LmxpbmVTdHlsZSgzLCAweGZmYzg0YSwgY2l0eS5kaXNwYXRjaEZsYXNoICogMC44NSk7XG4gICAgICAgIHZpcy5yaW5nR2Z4LnN0cm9rZUNpcmNsZSgwLCAwLCBycik7XG4gICAgICB9XG5cbiAgICAgIC8vIFNpZ25hbCBzdHJlbmd0aCByaW5nIGFyb3VuZCB0aGUgbWVkYWxsaW9uXG4gICAgICBjb25zdCBzaWdGcmFjID0gY2l0eS5zaWduYWwgLyAxMDA7XG4gICAgICBjb25zdCByaW5nQ29sb3IgPSBjaXR5LmlzT2ZmbGluZVxuICAgICAgICA/IDB4ZDkzODI5XG4gICAgICAgIDogY2l0eS5pc0ZhZGluZ1xuICAgICAgICAgID8gMHg3ZTdlN2VcbiAgICAgICAgICA6IGNpdHkuY2hhcnRlclJhdGlmaWVkXG4gICAgICAgICAgICA/IDB4M2I4YzUyXG4gICAgICAgICAgICA6IDB4ZDk5YjJlO1xuXG4gICAgICB2aXMucmluZ0dmeC5saW5lU3R5bGUoNCwgMHgyNDE5MTEsIDAuNSk7XG4gICAgICB2aXMucmluZ0dmeC5zdHJva2VDaXJjbGUoMCwgMCwgYmFzZVIgKyAyKTtcblxuICAgICAgaWYgKHNpZ0ZyYWMgPiAwLjAxKSB7XG4gICAgICAgIHZpcy5yaW5nR2Z4LmxpbmVTdHlsZSgzLjUsIHJpbmdDb2xvciwgMC45NSk7XG4gICAgICAgIHZpcy5yaW5nR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB2aXMucmluZ0dmeC5hcmMoMCwgMCwgYmFzZVIgKyAyLCAtTWF0aC5QSSAvIDIsIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogc2lnRnJhYywgZmFsc2UpO1xuICAgICAgICB2aXMucmluZ0dmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENoYXJ0ZXIgUmVhZHkgcHVsc2luZyBnb2xkZW4gb3V0ZXIgYmVhY29uXG4gICAgICBpZiAoIWNpdHkuY2hhcnRlclJhdGlmaWVkICYmIGNpdHkuY2hhcnRlclByb2dyZXNzID49IDEwMCkge1xuICAgICAgICBjb25zdCBiZWF0ID0gMC41NSArIDAuNDUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNi41KTtcbiAgICAgICAgdmlzLnJpbmdHZngubGluZVN0eWxlKDMsIDB4ZmZlMDdhLCBiZWF0KTtcbiAgICAgICAgdmlzLnJpbmdHZnguc3Ryb2tlQ2lyY2xlKDAsIDAsIGJhc2VSICsgMTEgKyBiZWF0ICogNCk7XG4gICAgICB9XG5cbiAgICAgIC8vIERpbSBncmF5IHB1bHNpbmcgdmlzdWFsIHdoZW4gc2lnbmFsIGZhZGVzICg8MzUlKSwgcmVkIGZsYXNoIHdoZW4gb2ZmbGluZVxuICAgICAgaWYgKGNpdHkuaXNPZmZsaW5lKSB7XG4gICAgICAgIGNvbnN0IGZsYXNoID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDEwKSA+IDA7XG4gICAgICAgIHZpcy5lbWJsZW0uc2V0VGludChmbGFzaCA/IDB4OTkzMzMzIDogMHg1NTU1NTUpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB2aXMuZW1ibGVtLnNldEFscGhhKDAuNzUpO1xuICAgICAgICB2aXMuc3RhdHVzVGV4dC5zZXRUZXh0KCdPRkZMSU5FJykuc2V0Q29sb3IoJyNmZjhjN2EnKTtcbiAgICAgIH0gZWxzZSBpZiAoY2l0eS5pc0ZhZGluZykge1xuICAgICAgICBjb25zdCBkaW0gPSAwLjQ1ICsgMC4zNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1LjIpO1xuICAgICAgICBjb25zdCBnID0gTWF0aC5mbG9vcihkaW0gKiAxOTUpO1xuICAgICAgICBjb25zdCBncmF5Q29sb3IgPSAoZyA8PCAxNikgfCAoZyA8PCA4KSB8IGc7XG4gICAgICAgIHZpcy5lbWJsZW0uc2V0VGludChncmF5Q29sb3IpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB2aXMuZW1ibGVtLnNldEFscGhhKDAuNjggKyBkaW0gKiAwLjIyKTtcbiAgICAgICAgdmlzLnN0YXR1c1RleHQuc2V0VGV4dChgU1RBVElDICR7TWF0aC5yb3VuZChjaXR5LnNpZ25hbCl9JWApLnNldENvbG9yKCcjZDBkMGQwJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuZW1ibGVtLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpLnNldEFscGhhKDEpO1xuICAgICAgICBpZiAoY2l0eS5jaGFydGVyUmF0aWZpZWQpIHtcbiAgICAgICAgICB2aXMuc3RhdHVzVGV4dC5zZXRUZXh0KCdSQVRJRklFRCBcdTI2MDUnKS5zZXRDb2xvcignIzhlZjBhOCcpO1xuICAgICAgICB9IGVsc2UgaWYgKGNpdHkuY2hhcnRlclByb2dyZXNzID49IDEwMCkge1xuICAgICAgICAgIHZpcy5zdGF0dXNUZXh0LnNldFRleHQoJ0NIQVJURVIgUkVBRFkhJykuc2V0Q29sb3IoJyNmZmUyN2EnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2aXMuc3RhdHVzVGV4dC5zZXRUZXh0KGAke01hdGgucm91bmQoY2l0eS5jaGFydGVyUHJvZ3Jlc3MpfSVgKS5zZXRDb2xvcignI2YyZGZiNycpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQ291cmllcnMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgY29uc3QgY291cmllclNjYWxlID0gTWF0aC5tYXgoMC4xNCwgTWF0aC5taW4oMC4yNCwgdGhpcy5tYXBSZWN0LncgLyA1MjAwKSk7XG5cbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5zaW0uY291cmllcnMpIHtcbiAgICAgIGFjdGl2ZUlkcy5hZGQoYy5pZCk7XG4gICAgICBsZXQgc3ByaXRlID0gdGhpcy5jb3VyaWVyUG9vbC5nZXQoYy5pZCk7XG4gICAgICBpZiAoIXNwcml0ZSkge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY291cmllcicpLnNldERlcHRoKDcpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICAgIHRoaXMuY291cmllclBvb2wuc2V0KGMuaWQsIHNwcml0ZSk7XG4gICAgICB9XG4gICAgICBjb25zdCBhID0gdGhpcy5tYXBUb1NjcmVlbih0aGlzLnNpbS5jaXRpZXNbYy5mcm9tXS51LCB0aGlzLnNpbS5jaXRpZXNbYy5mcm9tXS52KTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLm1hcFRvU2NyZWVuKHRoaXMuc2ltLmNpdGllc1tjLnRvXS51LCB0aGlzLnNpbS5jaXRpZXNbYy50b10udik7XG4gICAgICBjb25zdCB4ID0gYS54ICsgKGIueCAtIGEueCkgKiBjLnQ7XG4gICAgICBjb25zdCB5ID0gYS55ICsgKGIueSAtIGEueSkgKiBjLnQgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMTQgKyBjLmlkKSAqIDIuNTtcbiAgICAgIHNwcml0ZS5zZXRQb3NpdGlvbih4LCB5KS5zZXRTY2FsZShjb3VyaWVyU2NhbGUpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcHJpdGVdIG9mIHRoaXMuY291cmllclBvb2wuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuY291cmllclBvb2wuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNTdG9ybXMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG5cbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5zaW0uc3Rvcm1zKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKHMuaWQpO1xuICAgICAgbGV0IHNwcml0ZSA9IHRoaXMuc3Rvcm1Qb29sLmdldChzLmlkKTtcbiAgICAgIGlmICghc3ByaXRlKSB7XG4gICAgICAgIHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdzdG9ybV9jbG91ZCcpLnNldERlcHRoKDgpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICAgIHRoaXMuc3Rvcm1Qb29sLnNldChzLmlkLCBzcHJpdGUpO1xuICAgICAgfVxuICAgICAgY29uc3QgcHQgPSB0aGlzLm1hcFRvU2NyZWVuKHMudSwgcy52KTtcbiAgICAgIGNvbnN0IHRhcmdldERpYW0gPSBzLnJhZGl1c1UgKiB0aGlzLm1hcFJlY3QudyAqIDIuMDU7XG4gICAgICBjb25zdCBmYWRlSW4gPSBNYXRoLm1pbigxLCBzLmxpZmUgLyAyLjApO1xuICAgICAgY29uc3QgZmFkZU91dCA9IE1hdGgubWluKDEsIChzLm1heExpZmUgLSBzLmxpZmUpIC8gMi41KTtcbiAgICAgIHNwcml0ZVxuICAgICAgICAuc2V0UG9zaXRpb24ocHQueCwgcHQueSlcbiAgICAgICAgLnNldERpc3BsYXlTaXplKHRhcmdldERpYW0sIHRhcmdldERpYW0pXG4gICAgICAgIC5zZXRSb3RhdGlvbihzLnJvdGF0aW9uKVxuICAgICAgICAuc2V0QWxwaGEoMC43NiAqIGZhZGVJbiAqIGZhZGVPdXQpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcHJpdGVdIG9mIHRoaXMuc3Rvcm1Qb29sLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBzcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnN0b3JtUG9vbC5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIEFNQklFTlRfVElDS0VSX0hFQURMSU5FUyxcbiAgQ0hBUlRFUl9ESUxFTU1BUyxcbiAgQ0lUWV9DT05GSUdTLFxuICBFWFRSQV9DUklTRVMsXG4gIE1PTlRIU18xODQ4LFxuICBTRUNPTkRTX1BFUl9NT05USCxcbiAgVE9UQUxfQ0FNUEFJR05fU0VDT05EUyxcbiAgV0lSRV9DT05GSUdTLFxufSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHR5cGUge1xuICBDaGFydGVyRGlsZW1tYSxcbiAgQ2l0eUlkLFxuICBDaXR5U3RhdGUsXG4gIENvdXJpZXJFbnRpdHksXG4gIEdhbWVTdGF0ZVN1bW1hcnksXG4gIFB1bHNlRW50aXR5LFxuICBTY3JlZW5TdGF0ZSxcbiAgU2VsZWN0aW9uVGFyZ2V0LFxuICBTaW1FdmVudCxcbiAgU3Rvcm1FbnRpdHksXG4gIFdpcmVTdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGNsYW1wKHY6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCB2KSk7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2ltdWxhdGlvbiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgZGVmZWF0UmVhc29uID0gJyc7XG5cbiAgcHVibGljIGVsYXBzZWQgPSAwO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgdW5pdHkgPSA3NjsgICAgICAgICAgLy8gMC4uMTAwIENvYWxpdGlvbiBVbml0eVxuICBwdWJsaWMgdGhyZWF0ID0gMTY7ICAgICAgICAgLy8gMC4uMTAwIENvbnNlcnZhdGl2ZSBSZWdyb3VwaW5nIFRocmVhdFxuICBwdWJsaWMgYmFuZHdpZHRoID0gODI7ICAgICAgLy8gMC4uMTAwIFRlbGVncmFwaCBCYW5kd2lkdGggLyBDYXBpdGFsXG4gIHB1YmxpYyBzZXJmZG9tQWJvbGlzaGVkID0gZmFsc2U7XG4gIHB1YmxpYyBjaGFydGVyc1JhdGlmaWVkID0gMDtcblxuICBwdWJsaWMgY2l0aWVzOiBSZWNvcmQ8Q2l0eUlkLCBDaXR5U3RhdGU+ID0ge30gYXMgUmVjb3JkPENpdHlJZCwgQ2l0eVN0YXRlPjtcbiAgcHVibGljIHdpcmVzOiBXaXJlU3RhdGVbXSA9IFtdO1xuICBwdWJsaWMgcHVsc2VzOiBQdWxzZUVudGl0eVtdID0gW107XG4gIHB1YmxpYyBjb3VyaWVyczogQ291cmllckVudGl0eVtdID0gW107XG4gIHB1YmxpYyBzdG9ybXM6IFN0b3JtRW50aXR5W10gPSBbXTtcblxuICBwdWJsaWMgc2VsZWN0ZWQ6IFNlbGVjdGlvblRhcmdldCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgYWN0aXZlQ2hhcnRlcjogQ2hhcnRlckRpbGVtbWEgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFsZXJ0TWVzc2FnZTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBhbGVydFRpbWVyID0gMDtcblxuICBwdWJsaWMgdGlja2VySGVhZGxpbmUgPVxuICAgICdNQVJDSCAxODQ4OiBCQVJSSUNBREVTIFJJU0UgSU4gUEFSSVMgXHUyMDE0IFRFTEVHUkFQSCBXSVJFUyBIVU0gQUNST1NTIEVVUk9QRSc7XG4gIHB1YmxpYyB0aWNrZXJTY3JhbWJsZWQgPSBmYWxzZTtcblxuICBwcml2YXRlIHJuZ1N0YXRlID0gMTg0ODAzMTU7XG4gIHByaXZhdGUgbmV4dEVudGl0eUlkID0gMTtcbiAgcHJpdmF0ZSBhbWJpZW50UHVsc2VUaW1lciA9IDAuODtcbiAgcHJpdmF0ZSBzYWJvdGFnZVRpbWVyID0gNy41O1xuICBwcml2YXRlIGphbVRpbWVyID0gMTQuMDtcbiAgcHJpdmF0ZSBzdG9ybVRpbWVyID0gMTkuMDtcbiAgcHJpdmF0ZSBjcmlzaXNUaW1lciA9IDM0LjA7XG4gIHByaXZhdGUgY3Jpc2lzSW5kZXggPSAwO1xuICBwcml2YXRlIHRpY2tlclRpbWVyID0gOS4wO1xuICBwcml2YXRlIHRpY2tlckluZGV4ID0gMDtcbiAgcHJpdmF0ZSBzdGF0aWNIdW1UaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSBldmVudExpc3RlbmVyczogQXJyYXk8KGV2OiBTaW1FdmVudCkgPT4gdm9pZD4gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlc2V0KCd0aXRsZScpO1xuICB9XG5cbiAgcHVibGljIG9uRXZlbnQoY2I6IChldjogU2ltRXZlbnQpID0+IHZvaWQpOiAoKSA9PiB2b2lkIHtcbiAgICB0aGlzLmV2ZW50TGlzdGVuZXJzLnB1c2goY2IpO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICB0aGlzLmV2ZW50TGlzdGVuZXJzID0gdGhpcy5ldmVudExpc3RlbmVycy5maWx0ZXIoKGZuKSA9PiBmbiAhPT0gY2IpO1xuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXQoZXY6IFNpbUV2ZW50KTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBmbiBvZiB0aGlzLmV2ZW50TGlzdGVuZXJzKSBmbihldik7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBNdWxiZXJyeTMyIGRldGVybWluaXN0aWMgUFJOR1xuICAgIHRoaXMucm5nU3RhdGUgfD0gMDtcbiAgICB0aGlzLnJuZ1N0YXRlID0gKHRoaXMucm5nU3RhdGUgKyAweDZkMmI3OWY1KSB8IDA7XG4gICAgbGV0IHQgPSBNYXRoLmltdWwodGhpcy5ybmdTdGF0ZSBeICh0aGlzLnJuZ1N0YXRlID4+PiAxNSksIDEgfCB0aGlzLnJuZ1N0YXRlKTtcbiAgICB0ID0gKHQgKyBNYXRoLmltdWwodCBeICh0ID4+PiA3KSwgNjEgfCB0KSkgXiB0O1xuICAgIHJldHVybiAoKHQgXiAodCA+Pj4gMTQpKSA+Pj4gMCkgLyA0Mjk0OTY3Mjk2O1xuICB9XG5cbiAgcHVibGljIHJlc2V0KHRhcmdldFNjcmVlbjogU2NyZWVuU3RhdGUgPSAncGxheWluZycpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHRhcmdldFNjcmVlbjtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgIHRoaXMuZGVmZWF0UmVhc29uID0gJyc7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnVuaXR5ID0gNzY7XG4gICAgdGhpcy50aHJlYXQgPSAxNjtcbiAgICB0aGlzLmJhbmR3aWR0aCA9IDgyO1xuICAgIHRoaXMuc2VyZmRvbUFib2xpc2hlZCA9IGZhbHNlO1xuICAgIHRoaXMuY2hhcnRlcnNSYXRpZmllZCA9IDA7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDE4NDgwMzE1O1xuICAgIHRoaXMubmV4dEVudGl0eUlkID0gMTtcblxuICAgIHRoaXMuY2l0aWVzID0ge30gYXMgUmVjb3JkPENpdHlJZCwgQ2l0eVN0YXRlPjtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBDSVRZX0NPTkZJR1MpIHtcbiAgICAgIHRoaXMuY2l0aWVzW2NmZy5pZF0gPSB7XG4gICAgICAgIGlkOiBjZmcuaWQsXG4gICAgICAgIG5hbWU6IGNmZy5uYW1lLFxuICAgICAgICBzdWJ0aXRsZTogY2ZnLnN1YnRpdGxlLFxuICAgICAgICB1OiBjZmcudSxcbiAgICAgICAgdjogY2ZnLnYsXG4gICAgICAgIHNpZ25hbDogODIgKyBNYXRoLmZsb29yKHRoaXMucmFuZCgpICogMTQpLFxuICAgICAgICBtb21lbnR1bTogMzgsXG4gICAgICAgIGNoYXJ0ZXJQcm9ncmVzczogY2ZnLmlkID09PSAncGFyaXMnID8gNTIgOiAyNCArIE1hdGguZmxvb3IodGhpcy5yYW5kKCkgKiAyMCksXG4gICAgICAgIGNoYXJ0ZXJSYXRpZmllZDogZmFsc2UsXG4gICAgICAgIGxpYmVyYWxzOiBjZmcuaW5pdGlhbExpYmVyYWxzLFxuICAgICAgICBhcnRpc2FuczogY2ZnLmluaXRpYWxBcnRpc2FucyxcbiAgICAgICAgbmF0aW9uYWxpc3RzOiBjZmcuaW5pdGlhbE5hdGlvbmFsaXN0cyxcbiAgICAgICAgaXNGYWRpbmc6IGZhbHNlLFxuICAgICAgICBpc09mZmxpbmU6IGZhbHNlLFxuICAgICAgICBvZmZsaW5lQWxlcnRDb29sZG93bjogMCxcbiAgICAgICAgZGlzcGF0Y2hGbGFzaDogMCxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgdGhpcy53aXJlcyA9IFdJUkVfQ09ORklHUy5tYXAoKHcpID0+ICh7XG4gICAgICBpZDogdy5pZCxcbiAgICAgIGZyb206IHcuZnJvbSxcbiAgICAgIHRvOiB3LnRvLFxuICAgICAgbmFtZTogdy5uYW1lLFxuICAgICAgc3RhdHVzOiAnaW50YWN0JyxcbiAgICAgIHJlcGFpclByb2dyZXNzOiAwLFxuICAgICAgc3BhcmtUaW1lcjogMCxcbiAgICAgIGphbVRpbWVyOiAwLFxuICAgIH0pKTtcblxuICAgIHRoaXMucHVsc2VzID0gW107XG4gICAgdGhpcy5jb3VyaWVycyA9IFtdO1xuICAgIHRoaXMuc3Rvcm1zID0gW107XG4gICAgdGhpcy5zZWxlY3RlZCA9IHsga2luZDogJ2NpdHknLCBpZDogJ3BhcmlzJyB9O1xuICAgIHRoaXMuYWN0aXZlQ2hhcnRlciA9IG51bGw7XG4gICAgdGhpcy5hbGVydE1lc3NhZ2UgPSBudWxsO1xuICAgIHRoaXMuYWxlcnRUaW1lciA9IDA7XG5cbiAgICB0aGlzLmFtYmllbnRQdWxzZVRpbWVyID0gMC42O1xuICAgIHRoaXMuc2Fib3RhZ2VUaW1lciA9IDcuNTtcbiAgICB0aGlzLmphbVRpbWVyID0gMTQuMDtcbiAgICB0aGlzLnN0b3JtVGltZXIgPSAxOS4wO1xuICAgIHRoaXMuY3Jpc2lzVGltZXIgPSAzNi4wO1xuICAgIHRoaXMuY3Jpc2lzSW5kZXggPSAwO1xuICAgIHRoaXMudGlja2VyVGltZXIgPSA4LjA7XG4gICAgdGhpcy50aWNrZXJJbmRleCA9IDA7XG4gICAgdGhpcy5zdGF0aWNIdW1UaW1lciA9IDA7XG4gICAgdGhpcy50aWNrZXJTY3JhbWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLnRpY2tlckhlYWRsaW5lID1cbiAgICAgICdNQVJDSCAxODQ4OiBCQVJSSUNBREVTIFJJU0UgSU4gUEFSSVMgXHUyMDE0IFRFTEVHUkFQSCBXSVJFUyBIVU0gQUNST1NTIEVVUk9QRSc7XG5cbiAgICAvLyBTZWVkIGluaXRpYWwgZ2xvd2luZyBwdWxzZXMgZm9yIGltbWVkaWF0ZSB2aXN1YWwgbGlmZVxuICAgIHRoaXMuc3Bhd25QdWxzZSgncGFyaXMtdmllbm5hJywgJ3BhcmlzJywgJ3ZpZW5uYScsICdhbWJpZW50Jyk7XG4gICAgdGhpcy5zcGF3blB1bHNlKCdwYXJpcy1iZXJsaW4nLCAncGFyaXMnLCAnYmVybGluJywgJ2FtYmllbnQnKTtcbiAgICB0aGlzLnNwYXduUHVsc2UoJ3ZpZW5uYS1idWRhcGVzdCcsICd2aWVubmEnLCAnYnVkYXBlc3QnLCAnYW1iaWVudCcpO1xuICB9XG5cbiAgcHVibGljIGdldE1vbnRoSW5kZXgoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gY2xhbXAoTWF0aC5mbG9vcih0aGlzLmVsYXBzZWQgLyBTRUNPTkRTX1BFUl9NT05USCksIDAsIE1PTlRIU18xODQ4Lmxlbmd0aCAtIDEpO1xuICB9XG5cbiAgcHVibGljIGdldE1vbnRoTGFiZWwoKTogc3RyaW5nIHtcbiAgICByZXR1cm4gTU9OVEhTXzE4NDhbdGhpcy5nZXRNb250aEluZGV4KCldO1xuICB9XG5cbiAgcHVibGljIGdldFdpcmUoaWQ6IHN0cmluZyk6IFdpcmVTdGF0ZSB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMud2lyZXMuZmluZCgodykgPT4gdy5pZCA9PT0gaWQpO1xuICB9XG5cbiAgcHVibGljIGdldENpdHlMaXN0KCk6IENpdHlTdGF0ZVtdIHtcbiAgICByZXR1cm4gQ0lUWV9DT05GSUdTLm1hcCgoYykgPT4gdGhpcy5jaXRpZXNbYy5pZF0pO1xuICB9XG5cbiAgcHVibGljIGlzUG9pbnRJblN0b3JtKHU6IG51bWJlciwgdjogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc3Rvcm1zKSB7XG4gICAgICBjb25zdCBkdSA9IHUgLSBzLnU7XG4gICAgICBjb25zdCBkdiA9ICh2IC0gcy52KSAqIDAuNTY7IC8vIGFjY291bnQgZm9yIDE2OjkgbWFwIGFzcGVjdFxuICAgICAgaWYgKE1hdGguaHlwb3QoZHUsIGR2KSA8PSBzLnJhZGl1c1UpIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgaXNXaXJlSW5TdG9ybSh3aXJlOiBXaXJlU3RhdGUpOiBib29sZWFuIHtcbiAgICBjb25zdCBhID0gdGhpcy5jaXRpZXNbd2lyZS5mcm9tXTtcbiAgICBjb25zdCBiID0gdGhpcy5jaXRpZXNbd2lyZS50b107XG4gICAgcmV0dXJuIChcbiAgICAgIHRoaXMuaXNQb2ludEluU3Rvcm0oKGEudSArIGIudSkgKiAwLjUsIChhLnYgKyBiLnYpICogMC41KSB8fFxuICAgICAgdGhpcy5pc1BvaW50SW5TdG9ybShhLnUsIGEudikgfHxcbiAgICAgIHRoaXMuaXNQb2ludEluU3Rvcm0oYi51LCBiLnYpXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25QdWxzZShcbiAgICB3aXJlSWQ6IHN0cmluZyxcbiAgICBmcm9tOiBDaXR5SWQsXG4gICAgdG86IENpdHlJZCxcbiAgICBraW5kOiBQdWxzZUVudGl0eVsna2luZCddXG4gICk6IHZvaWQge1xuICAgIGlmICh0aGlzLnB1bHNlcy5sZW5ndGggPiA0OCkgcmV0dXJuO1xuICAgIGNvbnN0IHdpcmUgPSB0aGlzLmdldFdpcmUod2lyZUlkKTtcbiAgICBpZiAoIXdpcmUgfHwgd2lyZS5zdGF0dXMgPT09ICdjdXQnIHx8IHdpcmUuc3RhdHVzID09PSAncmVwYWlyaW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IGphbW1lZCA9IHdpcmUuc3RhdHVzID09PSAnamFtbWVkJztcbiAgICBjb25zdCBpblN0b3JtID0gdGhpcy5pc1dpcmVJblN0b3JtKHdpcmUpO1xuICAgIGNvbnN0IGJhc2VTcGVlZCA9IGtpbmQgPT09ICdkaXNwYXRjaCcgPyAwLjU4IDogMC4zNDtcbiAgICBjb25zdCBzcGVlZCA9IGJhc2VTcGVlZCAqIChqYW1tZWQgPyAwLjI1IDogMSkgKiAoaW5TdG9ybSA/IDAuNTUgOiAxKTtcbiAgICB0aGlzLnB1bHNlcy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAgd2lyZUlkLFxuICAgICAgZnJvbSxcbiAgICAgIHRvLFxuICAgICAgdDogMCxcbiAgICAgIHNwZWVkLFxuICAgICAga2luZDogamFtbWVkID8gJ2phbW1lZCcgOiBraW5kLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdENpdHkoY2l0eUlkOiBDaXR5SWQpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkID0geyBraW5kOiAnY2l0eScsIGlkOiBjaXR5SWQgfTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RXaXJlKHdpcmVJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZCA9IHsga2luZDogJ3dpcmUnLCBpZDogd2lyZUlkIH07XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hGcm9tQ2l0eShjaXR5SWQ6IENpdHlJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2l0eSA9IHRoaXMuY2l0aWVzW2NpdHlJZF07XG4gICAgaWYgKCFjaXR5KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IDEyO1xuICAgIGlmICh0aGlzLmJhbmR3aWR0aCA8IGNvc3QpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuYmFuZHdpZHRoID0gY2xhbXAodGhpcy5iYW5kd2lkdGggLSBjb3N0LCAwLCAxMDApO1xuICAgIGNpdHkuc2lnbmFsID0gY2xhbXAoY2l0eS5zaWduYWwgKyAxNiwgMCwgMTAwKTtcbiAgICBjaXR5LmlzT2ZmbGluZSA9IGZhbHNlO1xuICAgIGNpdHkuaXNGYWRpbmcgPSBjaXR5LnNpZ25hbCA8IDM1O1xuICAgIGNpdHkuZGlzcGF0Y2hGbGFzaCA9IDEuMDtcblxuICAgIGlmICghY2l0eS5jaGFydGVyUmF0aWZpZWQpIHtcbiAgICAgIGNpdHkuY2hhcnRlclByb2dyZXNzID0gY2xhbXAoY2l0eS5jaGFydGVyUHJvZ3Jlc3MgKyAxOSwgMCwgMTAwKTtcbiAgICB9XG4gICAgdGhpcy5zY29yZSArPSAzNTtcblxuICAgIC8vIENhc2NhZGUgZ2xvd2luZyBwdWxzZXMgYWxvbmcgYWxsIGludGFjdC9qYW1tZWQgY29ubmVjdGVkIGxpbmVzXG4gICAgbGV0IHNlbnRDb3VudCA9IDA7XG4gICAgZm9yIChjb25zdCB3aXJlIG9mIHRoaXMud2lyZXMpIHtcbiAgICAgIGlmICh3aXJlLmZyb20gPT09IGNpdHlJZCB8fCB3aXJlLnRvID09PSBjaXR5SWQpIHtcbiAgICAgICAgaWYgKHdpcmUuc3RhdHVzID09PSAnaW50YWN0JyB8fCB3aXJlLnN0YXR1cyA9PT0gJ2phbW1lZCcpIHtcbiAgICAgICAgICBjb25zdCB0YXJnZXQgPSB3aXJlLmZyb20gPT09IGNpdHlJZCA/IHdpcmUudG8gOiB3aXJlLmZyb207XG4gICAgICAgICAgdGhpcy5zcGF3blB1bHNlKHdpcmUuaWQsIGNpdHlJZCwgdGFyZ2V0LCAnZGlzcGF0Y2gnKTtcbiAgICAgICAgICBzZW50Q291bnQrKztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgYCR7Y2l0eS5uYW1lLnRvVXBwZXJDYXNlKCl9IFRSQU5TTUlUUyBDT05TVElUVVRJT05BTCBESVNQQVRDSCBUTyAke3NlbnRDb3VudH0gTElOS0VEIENBUElUQUwke3NlbnRDb3VudCA9PT0gMSA/ICcnIDogJ1MnfWBcbiAgICApO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICd0ZWxlZ3JhcGgnLCBjaXR5SWQgfSk7XG5cbiAgICBpZiAoIWNpdHkuY2hhcnRlclJhdGlmaWVkICYmIGNpdHkuY2hhcnRlclByb2dyZXNzID49IDEwMCkge1xuICAgICAgdGhpcy5vcGVuQ2hhcnRlckZvckNpdHkoY2l0eUlkKTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYm9vc3RDaXR5U2lnbmFsKGNpdHlJZDogQ2l0eUlkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjaXR5ID0gdGhpcy5jaXRpZXNbY2l0eUlkXTtcbiAgICBpZiAoIWNpdHkpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gMTA7XG4gICAgaWYgKHRoaXMuYmFuZHdpZHRoIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5iYW5kd2lkdGggPSBjbGFtcCh0aGlzLmJhbmR3aWR0aCAtIGNvc3QsIDAsIDEwMCk7XG4gICAgY29uc3Qgd2FzT2ZmbGluZSA9IGNpdHkuaXNPZmZsaW5lO1xuICAgIGNpdHkuc2lnbmFsID0gY2xhbXAoY2l0eS5zaWduYWwgKyAzNiwgMCwgMTAwKTtcbiAgICBjaXR5LmlzT2ZmbGluZSA9IGZhbHNlO1xuICAgIGNpdHkuaXNGYWRpbmcgPSBjaXR5LnNpZ25hbCA8IDM1O1xuICAgIGNpdHkuZGlzcGF0Y2hGbGFzaCA9IDAuODU7XG4gICAgdGhpcy5zY29yZSArPSB3YXNPZmZsaW5lID8gNTAgOiAyMDtcblxuICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgYCR7Y2l0eS5uYW1lLnRvVXBwZXJDYXNlKCl9IFJFTEFZIEJPT1NURUQgXHUyMDE0IFRFTEVHUkFQSCBTSUdOQUwgUkVTVE9SRUQgVE8gJHtNYXRoLnJvdW5kKGNpdHkuc2lnbmFsKX0lYFxuICAgICk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RlbGVncmFwaCcsIGNpdHlJZCB9KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXBhaXJXaXJlKHdpcmVJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB3aXJlID0gdGhpcy5nZXRXaXJlKHdpcmVJZCk7XG4gICAgaWYgKCF3aXJlIHx8IHdpcmUuc3RhdHVzICE9PSAnY3V0JykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSAxNjtcbiAgICBpZiAodGhpcy5iYW5kd2lkdGggPCBjb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmJhbmR3aWR0aCA9IGNsYW1wKHRoaXMuYmFuZHdpZHRoIC0gY29zdCwgMCwgMTAwKTtcbiAgICB3aXJlLnN0YXR1cyA9ICdyZXBhaXJpbmcnO1xuICAgIHdpcmUucmVwYWlyUHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuc2NvcmUgKz0gNDU7XG4gICAgdGhpcy5zZXRUaWNrZXIoYExJTkUgQ1JFV1MgU1BMSUNJTkcgJHt3aXJlLm5hbWUudG9VcHBlckNhc2UoKX0gVEVMRUdSQVBIIENPUFBFUmApO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICd0ZWxlZ3JhcGgnLCB3aXJlSWQgfSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc2VuZE1hbnVhbENvdXJpZXIod2lyZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHdpcmUgPSB0aGlzLmdldFdpcmUod2lyZUlkKTtcbiAgICBpZiAoIXdpcmUgfHwgKHdpcmUuc3RhdHVzICE9PSAnY3V0JyAmJiB3aXJlLnN0YXR1cyAhPT0gJ3JlcGFpcmluZycpKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IDg7XG4gICAgaWYgKHRoaXMuYmFuZHdpZHRoIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5iYW5kd2lkdGggPSBjbGFtcCh0aGlzLmJhbmR3aWR0aCAtIGNvc3QsIDAsIDEwMCk7XG4gICAgY29uc3QgYSA9IHRoaXMuY2l0aWVzW3dpcmUuZnJvbV07XG4gICAgY29uc3QgYiA9IHRoaXMuY2l0aWVzW3dpcmUudG9dO1xuICAgIC8vIFNlbmQgdG93YXJkIHdoaWNoZXZlciBjaXR5IG5lZWRzIHNpZ25hbCBtb3JlXG4gICAgY29uc3QgZnJvbSA9IGEuc2lnbmFsID49IGIuc2lnbmFsID8gd2lyZS5mcm9tIDogd2lyZS50bztcbiAgICBjb25zdCB0byA9IGZyb20gPT09IHdpcmUuZnJvbSA/IHdpcmUudG8gOiB3aXJlLmZyb207XG4gICAgdGhpcy5jb3VyaWVycy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAgd2lyZUlkOiB3aXJlLmlkLFxuICAgICAgZnJvbSxcbiAgICAgIHRvLFxuICAgICAgdDogMCxcbiAgICAgIHNwZWVkOiAwLjI0LFxuICAgIH0pO1xuICAgIHRoaXMuc2NvcmUgKz0gMzA7XG4gICAgdGhpcy5zZXRUaWNrZXIoXG4gICAgICBgTUFOVUFMIENPVVJJRVIgUklERVMgJHt0aGlzLmNpdGllc1tmcm9tXS5uYW1lLnRvVXBwZXJDYXNlKCl9IFx1MjE5MiAke3RoaXMuY2l0aWVzW3RvXS5uYW1lLnRvVXBwZXJDYXNlKCl9IEJZUEFTU0lORyBDVVQgTElORWBcbiAgICApO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdjb3VyaWVyX3NlbnQnLCB3aXJlSWQgfSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgY2xlYXJKYW1taW5nKHdpcmVJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB3aXJlID0gdGhpcy5nZXRXaXJlKHdpcmVJZCk7XG4gICAgaWYgKCF3aXJlIHx8IHdpcmUuc3RhdHVzICE9PSAnamFtbWVkJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSAxMjtcbiAgICBpZiAodGhpcy5iYW5kd2lkdGggPCBjb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmJhbmR3aWR0aCA9IGNsYW1wKHRoaXMuYmFuZHdpZHRoIC0gY29zdCwgMCwgMTAwKTtcbiAgICB3aXJlLnN0YXR1cyA9ICdpbnRhY3QnO1xuICAgIHRoaXMudGhyZWF0ID0gY2xhbXAodGhpcy50aHJlYXQgLSAzLCAwLCAxMDApO1xuICAgIHRoaXMuc2NvcmUgKz0gNTU7XG4gICAgdGhpcy5zZXRUaWNrZXIoYElNUEVSSUFMIEpBTU1JTkcgQ0xFQVJFRCBPTiAke3dpcmUubmFtZS50b1VwcGVyQ2FzZSgpfSBcdTIwMTQgRlVMTCBTUEVFRCBSRVNUT1JFRGApO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdqYW1fY2xlYXJlZCcsIHdpcmVJZCB9KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuQ2hhcnRlckZvckNpdHkoY2l0eUlkOiBDaXR5SWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNpdHkgPSB0aGlzLmNpdGllc1tjaXR5SWRdO1xuICAgIGlmICghY2l0eSB8fCBjaXR5LmNoYXJ0ZXJSYXRpZmllZCB8fCBjaXR5LmNoYXJ0ZXJQcm9ncmVzcyA8IDEwMCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlQ2hhcnRlciA9IENIQVJURVJfRElMRU1NQVNbY2l0eUlkXTtcbiAgICB0aGlzLnNjcmVlbiA9ICdjaGFydGVyJztcbiAgICB0aGlzLmVtaXQoeyB0eXBlOiAnY2hhcnRlcl9yZWFkeScsIGNpdHlJZCB9KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBjaG9vc2VDaGFydGVyT3B0aW9uKGNob2ljZUluZGV4OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdjaGFydGVyJyB8fCAhdGhpcy5hY3RpdmVDaGFydGVyKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZGlsZW1tYSA9IHRoaXMuYWN0aXZlQ2hhcnRlcjtcbiAgICBjb25zdCBjaG9pY2UgPSBkaWxlbW1hLmNob2ljZXNbY2hvaWNlSW5kZXhdO1xuICAgIGlmICghY2hvaWNlKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuYmFuZHdpZHRoIDwgY2hvaWNlLmJhbmR3aWR0aENvc3QpIHtcbiAgICAgIC8vIEFsbG93IGZhbGxiYWNrIGlmIHBsYXllciBjYW4ndCBhZmZvcmQsIGNsYW1wIHRvIDAgc28gbW9kYWwgbmV2ZXIgc29mdC1sb2Nrc1xuICAgICAgdGhpcy5iYW5kd2lkdGggPSAwO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJhbmR3aWR0aCA9IGNsYW1wKHRoaXMuYmFuZHdpZHRoIC0gY2hvaWNlLmJhbmR3aWR0aENvc3QsIDAsIDEwMCk7XG4gICAgfVxuXG4gICAgdGhpcy51bml0eSA9IGNsYW1wKHRoaXMudW5pdHkgKyBjaG9pY2UudW5pdHlEZWx0YSwgMCwgMTAwKTtcbiAgICB0aGlzLnRocmVhdCA9IGNsYW1wKHRoaXMudGhyZWF0ICsgY2hvaWNlLnRocmVhdERlbHRhLCAwLCAxMDApO1xuXG4gICAgY29uc3QgY2l0eSA9IHRoaXMuY2l0aWVzW2RpbGVtbWEuY2l0eUlkXTtcbiAgICBpZiAoY2l0eSkge1xuICAgICAgY2l0eS5zaWduYWwgPSBjbGFtcChjaXR5LnNpZ25hbCArIGNob2ljZS5zaWduYWxEZWx0YSwgMCwgMTAwKTtcbiAgICAgIGNpdHkuaXNPZmZsaW5lID0gZmFsc2U7XG4gICAgICBjaXR5LmlzRmFkaW5nID0gY2l0eS5zaWduYWwgPCAzNTtcbiAgICAgIGNpdHkuZGlzcGF0Y2hGbGFzaCA9IDEuMDtcblxuICAgICAgaWYgKGNob2ljZS5yYXRpZmllcyAmJiAhY2l0eS5jaGFydGVyUmF0aWZpZWQpIHtcbiAgICAgICAgY2l0eS5jaGFydGVyUmF0aWZpZWQgPSB0cnVlO1xuICAgICAgICBjaXR5LmNoYXJ0ZXJQcm9ncmVzcyA9IDEwMDtcbiAgICAgICAgdGhpcy5jaGFydGVyc1JhdGlmaWVkKys7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gMjUwO1xuXG4gICAgICAgIC8vIENlbGVicmF0ZSB3aXRoIG91dGdvaW5nIHB1bHNlc1xuICAgICAgICBmb3IgKGNvbnN0IHdpcmUgb2YgdGhpcy53aXJlcykge1xuICAgICAgICAgIGlmICgod2lyZS5mcm9tID09PSBjaXR5LmlkIHx8IHdpcmUudG8gPT09IGNpdHkuaWQpICYmIHdpcmUuc3RhdHVzID09PSAnaW50YWN0Jykge1xuICAgICAgICAgICAgY29uc3QgdGFyZ2V0ID0gd2lyZS5mcm9tID09PSBjaXR5LmlkID8gd2lyZS50byA6IHdpcmUuZnJvbTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25QdWxzZSh3aXJlLmlkLCBjaXR5LmlkLCB0YXJnZXQsICdkaXNwYXRjaCcpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICghY2hvaWNlLnJhdGlmaWVzICYmICFjaXR5LmNoYXJ0ZXJSYXRpZmllZCkge1xuICAgICAgICBjaXR5LmNoYXJ0ZXJQcm9ncmVzcyA9IDU1O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhpc3RvcmljYWwgbWlsZXN0b25lOiBTZXJmZG9tIGVuZHMgcGVybWFuZW50bHkgb24gVmllbm5hIHJhdGlmaWNhdGlvbiBvciAybmQgcmF0aWZpZWQgY2hhcnRlclxuICAgIGlmICghdGhpcy5zZXJmZG9tQWJvbGlzaGVkICYmICgoZGlsZW1tYS5lbmRzU2VyZmRvbSAmJiBjaG9pY2UucmF0aWZpZXMpIHx8IHRoaXMuY2hhcnRlcnNSYXRpZmllZCA+PSAyKSkge1xuICAgICAgdGhpcy5zZXJmZG9tQWJvbGlzaGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMjAwO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NlcmZkb21fZW5kZWQnIH0pO1xuICAgIH1cblxuICAgIHRoaXMuc2V0VGlja2VyKGNob2ljZS50aWNrZXJMaW5lKTtcbiAgICB0aGlzLmFjdGl2ZUNoYXJ0ZXIgPSBudWxsO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdjaGFydGVyX3NpZ25lZCcsIGNpdHlJZDogZGlsZW1tYS5jaXR5SWQgfSk7XG5cbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJIYXphcmQoa2luZDogJ2N1dCcgfCAnamFtJyB8ICdzdG9ybScgfCAnZmFkZScpOiB2b2lkIHtcbiAgICBpZiAoa2luZCA9PT0gJ2N1dCcpIHtcbiAgICAgIGNvbnN0IGludGFjdCA9IHRoaXMud2lyZXMuZmlsdGVyKCh3KSA9PiB3LnN0YXR1cyA9PT0gJ2ludGFjdCcpO1xuICAgICAgaWYgKGludGFjdC5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHcgPSBpbnRhY3RbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIGludGFjdC5sZW5ndGgpXTtcbiAgICAgICAgdy5zdGF0dXMgPSAnY3V0JztcbiAgICAgICAgdy5zcGFya1RpbWVyID0gMDtcbiAgICAgICAgdGhpcy5zZXRUaWNrZXIoYFNBQk9URVVSUyBDVVQgJHt3Lm5hbWUudG9VcHBlckNhc2UoKX0gXHUyMDE0IFNQQVJLUyBGTFlJTkchIFJFUEFJUiBPUiBTRU5EIENPVVJJRVJgKTtcbiAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NwYXJrX3NuYXAnLCB3aXJlSWQ6IHcuaWQgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChraW5kID09PSAnamFtJykge1xuICAgICAgY29uc3QgaW50YWN0ID0gdGhpcy53aXJlcy5maWx0ZXIoKHcpID0+IHcuc3RhdHVzID09PSAnaW50YWN0Jyk7XG4gICAgICBpZiAoaW50YWN0Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgdyA9IGludGFjdFtNYXRoLmZsb29yKHRoaXMucmFuZCgpICogaW50YWN0Lmxlbmd0aCldO1xuICAgICAgICB3LnN0YXR1cyA9ICdqYW1tZWQnO1xuICAgICAgICB0aGlzLnNldFRpY2tlcihgSU1QRVJJQUwgQVVUSE9SSVRJRVMgSkFNTUlORyAke3cubmFtZS50b1VwcGVyQ2FzZSgpfSBcdTIwMTQgU0VWRVJFIFNJR05BTCBERUxBWWApO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc3RhdGljX2h1bScsIHdpcmVJZDogdy5pZCB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdzdG9ybScpIHtcbiAgICAgIGlmICh0aGlzLnN0b3Jtcy5sZW5ndGggPCAyKSB7XG4gICAgICAgIGNvbnN0IGZyb21MZWZ0ID0gdGhpcy5yYW5kKCkgPiAwLjQ1O1xuICAgICAgICB0aGlzLnN0b3Jtcy5wdXNoKHtcbiAgICAgICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgICAgICB1OiBmcm9tTGVmdCA/IDAuMTIgOiAwLjg4LFxuICAgICAgICAgIHY6IDAuMjUgKyB0aGlzLnJhbmQoKSAqIDAuNDgsXG4gICAgICAgICAgdng6IGZyb21MZWZ0ID8gMC4wMjIgOiAtMC4wMjIsXG4gICAgICAgICAgdnk6ICh0aGlzLnJhbmQoKSAtIDAuNSkgKiAwLjAxMixcbiAgICAgICAgICByYWRpdXNVOiAwLjEzNSxcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IDI0LFxuICAgICAgICAgIHJvdGF0aW9uOiAwLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zZXRUaWNrZXIoJ1NFVkVSRSBTVE9STSBTV0VFUFMgQUNST1NTIEVVUk9QRSBcdTIwMTQgVEVMRUdSQVBIIFRJQ0tFUiBTQ1JBTUJMSU5HJyk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzdG9ybV9zcGF3bmVkJyB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdmYWRlJykge1xuICAgICAgY29uc3QgY2l0aWVzID0gdGhpcy5nZXRDaXR5TGlzdCgpO1xuICAgICAgY29uc3QgdGFyZ2V0ID0gY2l0aWVzLmZpbmQoKGMpID0+ICFjLmlzT2ZmbGluZSkgPz8gY2l0aWVzWzBdO1xuICAgICAgdGFyZ2V0LnNpZ25hbCA9IDIyO1xuICAgICAgdGFyZ2V0LmlzRmFkaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzdGF0aWNfaHVtJywgY2l0eUlkOiB0YXJnZXQuaWQgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ29ubmVjdGlvbkZhaWx1cmUoY2l0eTogQ2l0eVN0YXRlKTogdm9pZCB7XG4gICAgY2l0eS5pc09mZmxpbmUgPSB0cnVlO1xuICAgIGNpdHkub2ZmbGluZUFsZXJ0Q29vbGRvd24gPSA4LjA7XG4gICAgdGhpcy50aHJlYXQgPSBjbGFtcCh0aGlzLnRocmVhdCArIDYuNSwgMCwgMTAwKTtcbiAgICB0aGlzLnVuaXR5ID0gY2xhbXAodGhpcy51bml0eSAtIDQuNSwgMCwgMTAwKTtcbiAgICB0aGlzLmFsZXJ0TWVzc2FnZSA9IGBDT05ORUNUSU9OIExPU1Q6ICR7Y2l0eS5uYW1lLnRvVXBwZXJDYXNlKCl9IFx1MjAxNCBJTVBFUklBTCBSRUFDVElPTiBTVVJHSU5HYDtcbiAgICB0aGlzLmFsZXJ0VGltZXIgPSA0Ljg7XG4gICAgdGhpcy5zZXRUaWNrZXIoYCoqKiBDT05ORUNUSU9OIEZBSUxVUkU6ICR7Y2l0eS5uYW1lLnRvVXBwZXJDYXNlKCl9IFRFTEVHUkFQSCBTSUxFTkNFRCAqKipgKTtcbiAgICB0aGlzLmVtaXQoeyB0eXBlOiAnY29ubmVjdGlvbl9yaXAnLCBjaXR5SWQ6IGNpdHkuaWQsIG1lc3NhZ2U6IHRoaXMuYWxlcnRNZXNzYWdlIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRUaWNrZXIobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRpY2tlckhlYWRsaW5lID0gbXNnO1xuICAgIHRoaXMudGlja2VyVGltZXIgPSAxMS4wO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNhZmVEdCA9IE1hdGgubWluKGR0LCAwLjEpO1xuXG4gICAgLy8gS2VlcCBwdWxzZXMgZ2VudGx5IGFuaW1hdGluZyBvbiB0aGUgdGl0bGUgc2NyZWVuIHNvIHRoZSBtYXAgZmVlbHMgYWxpdmVcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMudXBkYXRlQW1iaWVudFB1bHNlcyhzYWZlRHQpO1xuICAgICAgdGhpcy51cGRhdGVQdWxzZXMoc2FmZUR0LCBmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIHRoaXMuZWxhcHNlZCArPSBzYWZlRHQ7XG5cbiAgICAvLyBBbGVydCBiYW5uZXIgdGltZXJcbiAgICBpZiAodGhpcy5hbGVydFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5hbGVydFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5hbGVydFRpbWVyIC0gc2FmZUR0KTtcbiAgICAgIGlmICh0aGlzLmFsZXJ0VGltZXIgPT09IDApIHRoaXMuYWxlcnRNZXNzYWdlID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyBSZWdlbmVyYXRlIHRlbGVncmFwaCBiYW5kd2lkdGggKHNsaWdodGx5IHNsb3dlciB3aGVuIG1hbnkgd2lyZXMgYXJlIGJyb2tlbilcbiAgICBjb25zdCBkaXNydXB0ZWRDb3VudCA9IHRoaXMud2lyZXMuZmlsdGVyKCh3KSA9PiB3LnN0YXR1cyA9PT0gJ2N1dCcgfHwgdy5zdGF0dXMgPT09ICdqYW1tZWQnKS5sZW5ndGg7XG4gICAgY29uc3QgcmVnZW5SYXRlID0gTWF0aC5tYXgoMy42LCA2LjQgLSBkaXNydXB0ZWRDb3VudCAqIDAuNyk7XG4gICAgdGhpcy5iYW5kd2lkdGggPSBjbGFtcCh0aGlzLmJhbmR3aWR0aCArIHJlZ2VuUmF0ZSAqIHNhZmVEdCwgMCwgMTAwKTtcblxuICAgIC8vIFVwZGF0ZSB3aXJlIHJlcGFpcnMgJiB0aW1lcnNcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53aXJlcykge1xuICAgICAgaWYgKHcuc3RhdHVzID09PSAncmVwYWlyaW5nJykge1xuICAgICAgICB3LnJlcGFpclByb2dyZXNzICs9IHNhZmVEdCAvIDIuNDtcbiAgICAgICAgaWYgKHcucmVwYWlyUHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICAgIHcuc3RhdHVzID0gJ2ludGFjdCc7XG4gICAgICAgICAgdy5yZXBhaXJQcm9ncmVzcyA9IDA7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSA0MDtcbiAgICAgICAgICB0aGlzLnNldFRpY2tlcihgJHt3Lm5hbWUudG9VcHBlckNhc2UoKX0gUkVTVE9SRUQgXHUyMDE0IFRFTEVHUkFQSCBQVUxTRVMgUkVTVU1FYCk7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3dpcmVfcmVwYWlyZWQnLCB3aXJlSWQ6IHcuaWQgfSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAody5zdGF0dXMgPT09ICdjdXQnKSB7XG4gICAgICAgIHcuc3BhcmtUaW1lciArPSBzYWZlRHQ7XG4gICAgICB9IGVsc2UgaWYgKHcuc3RhdHVzID09PSAnamFtbWVkJykge1xuICAgICAgICB3LmphbVRpbWVyICs9IHNhZmVEdDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgc3Rvcm1zXG4gICAgbGV0IGFueUNpdHlJblN0b3JtID0gZmFsc2U7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3Rvcm1zLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBzID0gdGhpcy5zdG9ybXNbaV07XG4gICAgICBzLmxpZmUgKz0gc2FmZUR0O1xuICAgICAgcy51ICs9IHMudnggKiBzYWZlRHQ7XG4gICAgICBzLnYgKz0gcy52eSAqIHNhZmVEdDtcbiAgICAgIHMucm90YXRpb24gKz0gc2FmZUR0ICogMC41NTtcbiAgICAgIGlmIChzLmxpZmUgPj0gcy5tYXhMaWZlIHx8IHMudSA8IC0wLjE1IHx8IHMudSA+IDEuMTUpIHtcbiAgICAgICAgdGhpcy5zdG9ybXMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBjaXRpZXNcbiAgICBsZXQgb2ZmbGluZUNpdGllcyA9IDA7XG4gICAgbGV0IGZhZGluZ0NpdGllcyA9IDA7XG4gICAgY29uc3QgZGlmZmljdWx0eVNjYWxlID0gMSArICh0aGlzLmVsYXBzZWQgLyBUT1RBTF9DQU1QQUlHTl9TRUNPTkRTKSAqIDAuNDU7XG5cbiAgICBmb3IgKGNvbnN0IGNpdHkgb2YgdGhpcy5nZXRDaXR5TGlzdCgpKSB7XG4gICAgICBpZiAoY2l0eS5kaXNwYXRjaEZsYXNoID4gMCkge1xuICAgICAgICBjaXR5LmRpc3BhdGNoRmxhc2ggPSBNYXRoLm1heCgwLCBjaXR5LmRpc3BhdGNoRmxhc2ggLSBzYWZlRHQgKiAxLjgpO1xuICAgICAgfVxuICAgICAgaWYgKGNpdHkub2ZmbGluZUFsZXJ0Q29vbGRvd24gPiAwKSB7XG4gICAgICAgIGNpdHkub2ZmbGluZUFsZXJ0Q29vbGRvd24gPSBNYXRoLm1heCgwLCBjaXR5Lm9mZmxpbmVBbGVydENvb2xkb3duIC0gc2FmZUR0KTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaW5TdG9ybSA9IHRoaXMuaXNQb2ludEluU3Rvcm0oY2l0eS51LCBjaXR5LnYpO1xuICAgICAgaWYgKGluU3Rvcm0pIGFueUNpdHlJblN0b3JtID0gdHJ1ZTtcblxuICAgICAgLy8gQ291bnQgaW50YWN0IGNvbm5lY3Rpb25zIHRvIHRoaXMgY2l0eVxuICAgICAgY29uc3QgaW50YWN0TGlua3MgPSB0aGlzLndpcmVzLmZpbHRlcihcbiAgICAgICAgKHcpID0+ICh3LmZyb20gPT09IGNpdHkuaWQgfHwgdy50byA9PT0gY2l0eS5pZCkgJiYgdy5zdGF0dXMgPT09ICdpbnRhY3QnXG4gICAgICApLmxlbmd0aDtcblxuICAgICAgY29uc3QgZGVjYXlCYXNlID0gKDEuODUgKyAoaW50YWN0TGlua3MgPT09IDAgPyAxLjggOiAwKSArIChpblN0b3JtID8gMS4yIDogMCkpICogZGlmZmljdWx0eVNjYWxlO1xuICAgICAgY29uc3QgcmF0aWZpZWRTaGllbGQgPSBjaXR5LmNoYXJ0ZXJSYXRpZmllZCA/IDAuNTIgOiAxLjA7XG4gICAgICBjaXR5LnNpZ25hbCA9IGNsYW1wKGNpdHkuc2lnbmFsIC0gZGVjYXlCYXNlICogcmF0aWZpZWRTaGllbGQgKiBzYWZlRHQsIDAsIDEwMCk7XG5cbiAgICAgIGNpdHkuaXNGYWRpbmcgPSBjaXR5LnNpZ25hbCA+IDAgJiYgY2l0eS5zaWduYWwgPCAzNTtcbiAgICAgIGlmIChjaXR5LmlzRmFkaW5nKSBmYWRpbmdDaXRpZXMrKztcblxuICAgICAgaWYgKGNpdHkuc2lnbmFsIDw9IDApIHtcbiAgICAgICAgb2ZmbGluZUNpdGllcysrO1xuICAgICAgICBpZiAoIWNpdHkuaXNPZmZsaW5lKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyQ29ubmVjdGlvbkZhaWx1cmUoY2l0eSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNpdHkuaXNPZmZsaW5lID0gZmFsc2U7XG4gICAgICAgIGlmICghY2l0eS5jaGFydGVyUmF0aWZpZWQgJiYgaW50YWN0TGlua3MgPiAwKSB7XG4gICAgICAgICAgY2l0eS5jaGFydGVyUHJvZ3Jlc3MgPSBjbGFtcChjaXR5LmNoYXJ0ZXJQcm9ncmVzcyArICgxLjM1ICsgaW50YWN0TGlua3MgKiAwLjM1KSAqIHNhZmVEdCwgMCwgMTAwKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMudGlja2VyU2NyYW1ibGVkID0gYW55Q2l0eUluU3Rvcm0gfHwgdGhpcy5zdG9ybXMubGVuZ3RoID4gMDtcblxuICAgIC8vIFBlcmlvZGljIGxvdyBzdGF0aWMgaHVtIHdoZW4gYW55IGNpdHkgbm9kZSBpcyBmYWRpbmdcbiAgICBpZiAoZmFkaW5nQ2l0aWVzID4gMCkge1xuICAgICAgdGhpcy5zdGF0aWNIdW1UaW1lciAtPSBzYWZlRHQ7XG4gICAgICBpZiAodGhpcy5zdGF0aWNIdW1UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3RhdGljSHVtVGltZXIgPSAzLjI7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzdGF0aWNfaHVtJyB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0aWNIdW1UaW1lciA9IDAuNTtcbiAgICB9XG5cbiAgICAvLyBDb2FsaXRpb24gVW5pdHkgJiBDb25zZXJ2YXRpdmUgUmVncm91cGluZyBUaHJlYXRcbiAgICBjb25zdCBzZXJmZG9tUmVsaWVmID0gdGhpcy5zZXJmZG9tQWJvbGlzaGVkID8gMC42OCA6IDEuMDtcbiAgICBjb25zdCB0aHJlYXRSaXNlID1cbiAgICAgICgwLjU1ICsgZGlzcnVwdGVkQ291bnQgKiAwLjQyICsgb2ZmbGluZUNpdGllcyAqIDEuMzUgKyAodGhpcy51bml0eSA8IDQ1ID8gMC44NSA6IDApKSAqXG4gICAgICBzZXJmZG9tUmVsaWVmICpcbiAgICAgIGRpZmZpY3VsdHlTY2FsZTtcbiAgICBjb25zdCB0aHJlYXRDb3VudGVyID0gdGhpcy5jaGFydGVyc1JhdGlmaWVkICogMC4yMjtcbiAgICB0aGlzLnRocmVhdCA9IGNsYW1wKHRoaXMudGhyZWF0ICsgKHRocmVhdFJpc2UgLSB0aHJlYXRDb3VudGVyKSAqIHNhZmVEdCwgMCwgMTAwKTtcblxuICAgIGNvbnN0IHVuaXR5RHJpZnQgPVxuICAgICAgKG9mZmxpbmVDaXRpZXMgKiAtMC45NSkgK1xuICAgICAgKGZhZGluZ0NpdGllcyAqIC0wLjIyKSArXG4gICAgICAodGhpcy5jaGFydGVyc1JhdGlmaWVkID49IDIgJiYgb2ZmbGluZUNpdGllcyA9PT0gMCA/IDAuMjggOiAwKTtcbiAgICB0aGlzLnVuaXR5ID0gY2xhbXAodGhpcy51bml0eSArIHVuaXR5RHJpZnQgKiBzYWZlRHQsIDAsIDEwMCk7XG5cbiAgICAvLyBQYXNzaXZlIGNvcnJlc3BvbmRlbnQgc2NvcmVcbiAgICB0aGlzLnNjb3JlICs9IHNhZmVEdCAqICgzICsgdGhpcy5jaGFydGVyc1JhdGlmaWVkICogMik7XG5cbiAgICAvLyBQdWxzZXMgJiBDb3VyaWVyc1xuICAgIHRoaXMudXBkYXRlQW1iaWVudFB1bHNlcyhzYWZlRHQpO1xuICAgIHRoaXMudXBkYXRlUHVsc2VzKHNhZmVEdCwgdHJ1ZSk7XG4gICAgdGhpcy51cGRhdGVDb3VyaWVycyhzYWZlRHQpO1xuXG4gICAgLy8gSGF6YXJkIERpcmVjdG9yXG4gICAgdGhpcy5zYWJvdGFnZVRpbWVyIC09IHNhZmVEdDtcbiAgICBpZiAodGhpcy5zYWJvdGFnZVRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMuc2Fib3RhZ2VUaW1lciA9IDE1LjUgKyB0aGlzLnJhbmQoKSAqIDYuNTtcbiAgICAgIGNvbnN0IGN1dENvdW50ID0gdGhpcy53aXJlcy5maWx0ZXIoKHcpID0+IHcuc3RhdHVzID09PSAnY3V0JykubGVuZ3RoO1xuICAgICAgaWYgKGN1dENvdW50IDwgMikgdGhpcy50cmlnZ2VySGF6YXJkKCdjdXQnKTtcbiAgICB9XG5cbiAgICB0aGlzLmphbVRpbWVyIC09IHNhZmVEdDtcbiAgICBpZiAodGhpcy5qYW1UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmphbVRpbWVyID0gMTguMCArIHRoaXMucmFuZCgpICogNy4wO1xuICAgICAgY29uc3QgamFtQ291bnQgPSB0aGlzLndpcmVzLmZpbHRlcigodykgPT4gdy5zdGF0dXMgPT09ICdqYW1tZWQnKS5sZW5ndGg7XG4gICAgICBpZiAoamFtQ291bnQgPCAyKSB0aGlzLnRyaWdnZXJIYXphcmQoJ2phbScpO1xuICAgIH1cblxuICAgIHRoaXMuc3Rvcm1UaW1lciAtPSBzYWZlRHQ7XG4gICAgaWYgKHRoaXMuc3Rvcm1UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnN0b3JtVGltZXIgPSAyMy4wICsgdGhpcy5yYW5kKCkgKiA4LjA7XG4gICAgICB0aGlzLnRyaWdnZXJIYXphcmQoJ3N0b3JtJyk7XG4gICAgfVxuXG4gICAgLy8gUGVyaW9kaWMgY29hbGl0aW9uIGNyaXNpcyBpZiBubyBjaGFydGVyIG1vZGFsIGlzIG9wZW5cbiAgICB0aGlzLmNyaXNpc1RpbWVyIC09IHNhZmVEdDtcbiAgICBpZiAodGhpcy5jcmlzaXNUaW1lciA8PSAwICYmIHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuY3Jpc2lzVGltZXIgPSAzOC4wO1xuICAgICAgY29uc3QgcmVhZHlDaXR5ID0gdGhpcy5nZXRDaXR5TGlzdCgpLmZpbmQoKGMpID0+ICFjLmNoYXJ0ZXJSYXRpZmllZCAmJiBjLmNoYXJ0ZXJQcm9ncmVzcyA+PSAxMDApO1xuICAgICAgaWYgKHJlYWR5Q2l0eSkge1xuICAgICAgICB0aGlzLm9wZW5DaGFydGVyRm9yQ2l0eShyZWFkeUNpdHkuaWQpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmNyaXNpc0luZGV4IDwgRVhUUkFfQ1JJU0VTLmxlbmd0aCkge1xuICAgICAgICB0aGlzLmFjdGl2ZUNoYXJ0ZXIgPSBFWFRSQV9DUklTRVNbdGhpcy5jcmlzaXNJbmRleCsrXTtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAnY2hhcnRlcic7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdjaGFydGVyX3JlYWR5JywgY2l0eUlkOiB0aGlzLmFjdGl2ZUNoYXJ0ZXIuY2l0eUlkIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFJvdGF0ZSBhbWJpZW50IHRpY2tlciBoZWFkbGluZXNcbiAgICB0aGlzLnRpY2tlclRpbWVyIC09IHNhZmVEdDtcbiAgICBpZiAodGhpcy50aWNrZXJUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnRpY2tlclRpbWVyID0gMTAuNTtcbiAgICAgIHRoaXMudGlja2VySGVhZGxpbmUgPSBBTUJJRU5UX1RJQ0tFUl9IRUFETElORVNbdGhpcy50aWNrZXJJbmRleCAlIEFNQklFTlRfVElDS0VSX0hFQURMSU5FUy5sZW5ndGhdO1xuICAgICAgdGhpcy50aWNrZXJJbmRleCsrO1xuICAgIH1cblxuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUFtYmllbnRQdWxzZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYW1iaWVudFB1bHNlVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuYW1iaWVudFB1bHNlVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5hbWJpZW50UHVsc2VUaW1lciA9IDEuNDU7XG4gICAgICBjb25zdCB1c2FibGUgPSB0aGlzLndpcmVzLmZpbHRlcigodykgPT4gdy5zdGF0dXMgPT09ICdpbnRhY3QnIHx8IHcuc3RhdHVzID09PSAnamFtbWVkJyk7XG4gICAgICBpZiAodXNhYmxlLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgdyA9IHVzYWJsZVtNYXRoLmZsb29yKHRoaXMucmFuZCgpICogdXNhYmxlLmxlbmd0aCldO1xuICAgICAgICBjb25zdCBmbGlwID0gdGhpcy5yYW5kKCkgPiAwLjU7XG4gICAgICAgIHRoaXMuc3Bhd25QdWxzZSh3LmlkLCBmbGlwID8gdy50byA6IHcuZnJvbSwgZmxpcCA/IHcuZnJvbSA6IHcudG8sICdhbWJpZW50Jyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQdWxzZXMoZHQ6IG51bWJlciwgYXBwbHlFZmZlY3RzOiBib29sZWFuKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucHVsc2VzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wdWxzZXNbaV07XG4gICAgICBjb25zdCB3aXJlID0gdGhpcy5nZXRXaXJlKHAud2lyZUlkKTtcbiAgICAgIGlmICghd2lyZSB8fCB3aXJlLnN0YXR1cyA9PT0gJ2N1dCcgfHwgd2lyZS5zdGF0dXMgPT09ICdyZXBhaXJpbmcnKSB7XG4gICAgICAgIHRoaXMucHVsc2VzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjb25zdCBzcGVlZE11bHQgPSB3aXJlLnN0YXR1cyA9PT0gJ2phbW1lZCcgPyAwLjM1IDogMS4wO1xuICAgICAgcC50ICs9IHAuc3BlZWQgKiBzcGVlZE11bHQgKiBkdDtcbiAgICAgIGlmIChwLnQgPj0gMSkge1xuICAgICAgICBpZiAoYXBwbHlFZmZlY3RzICYmIHAua2luZCA9PT0gJ2Rpc3BhdGNoJykge1xuICAgICAgICAgIGNvbnN0IGRlc3QgPSB0aGlzLmNpdGllc1twLnRvXTtcbiAgICAgICAgICBpZiAoZGVzdCkge1xuICAgICAgICAgICAgZGVzdC5zaWduYWwgPSBjbGFtcChkZXN0LnNpZ25hbCArIDExLCAwLCAxMDApO1xuICAgICAgICAgICAgZGVzdC5pc09mZmxpbmUgPSBmYWxzZTtcbiAgICAgICAgICAgIGRlc3QuaXNGYWRpbmcgPSBkZXN0LnNpZ25hbCA8IDM1O1xuICAgICAgICAgICAgZGVzdC5kaXNwYXRjaEZsYXNoID0gMC43O1xuICAgICAgICAgICAgaWYgKCFkZXN0LmNoYXJ0ZXJSYXRpZmllZCkge1xuICAgICAgICAgICAgICBkZXN0LmNoYXJ0ZXJQcm9ncmVzcyA9IGNsYW1wKGRlc3QuY2hhcnRlclByb2dyZXNzICsgMTAsIDAsIDEwMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnNjb3JlICs9IDE1O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLnB1bHNlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDb3VyaWVycyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY291cmllcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmNvdXJpZXJzW2ldO1xuICAgICAgYy50ICs9IGMuc3BlZWQgKiBkdDtcbiAgICAgIGlmIChjLnQgPj0gMSkge1xuICAgICAgICBjb25zdCBkZXN0ID0gdGhpcy5jaXRpZXNbYy50b107XG4gICAgICAgIGlmIChkZXN0KSB7XG4gICAgICAgICAgZGVzdC5zaWduYWwgPSBjbGFtcChkZXN0LnNpZ25hbCArIDIyLCAwLCAxMDApO1xuICAgICAgICAgIGRlc3QuaXNPZmZsaW5lID0gZmFsc2U7XG4gICAgICAgICAgZGVzdC5pc0ZhZGluZyA9IGRlc3Quc2lnbmFsIDwgMzU7XG4gICAgICAgICAgZGVzdC5kaXNwYXRjaEZsYXNoID0gMC45O1xuICAgICAgICAgIGlmICghZGVzdC5jaGFydGVyUmF0aWZpZWQpIHtcbiAgICAgICAgICAgIGRlc3QuY2hhcnRlclByb2dyZXNzID0gY2xhbXAoZGVzdC5jaGFydGVyUHJvZ3Jlc3MgKyAxNiwgMCwgMTAwKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5zY29yZSArPSA0NTtcbiAgICAgICAgICB0aGlzLnNldFRpY2tlcihgQ09VUklFUiBBUlJJVkVTIElOICR7ZGVzdC5uYW1lLnRvVXBwZXJDYXNlKCl9IFx1MjAxNCBBU1NFTUJMWSBTSUdOQUwgU1RFQURJRURgKTtcbiAgICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAndGVsZWdyYXBoJywgY2l0eUlkOiBkZXN0LmlkIH0pO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY291cmllcnMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tFbmRDb25kaXRpb25zKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykgcmV0dXJuO1xuICAgIGNvbnN0IGFsbE9mZmxpbmUgPSB0aGlzLmdldENpdHlMaXN0KCkuZXZlcnkoKGMpID0+IGMuaXNPZmZsaW5lKTtcblxuICAgIGlmICh0aGlzLmNoYXJ0ZXJzUmF0aWZpZWQgPj0gQ0lUWV9DT05GSUdTLmxlbmd0aCkge1xuICAgICAgdGhpcy52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc2NvcmUgKz0gNTAwICsgTWF0aC5yb3VuZCh0aGlzLnVuaXR5ICogNSk7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZ2FtZW92ZXInIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnRocmVhdCA+PSAxMDApIHtcbiAgICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgICAgdGhpcy5kZWZlYXRSZWFzb24gPSAnQ29uc2VydmF0aXZlIG1vbmFyY2hpZXMgcmVncm91cGVkIGFuZCBkaXNzb2x2ZWQgdGhlIGNvbnN0aXR1dGlvbmFsIGFzc2VtYmxpZXMuJztcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdnYW1lb3ZlcicgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudW5pdHkgPD0gMCkge1xuICAgICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLmRlZmVhdFJlYXNvbiA9ICdUaGUgZnJhZ2lsZSBjb2FsaXRpb24gZnJhY3R1cmVkIG92ZXIgdm90aW5nIGZyYW5jaGlzZXMgYW5kIHJpdmFsIG5hdGlvbmFsIGJvcmRlcnMuJztcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdnYW1lb3ZlcicgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGFsbE9mZmxpbmUpIHtcbiAgICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgICAgdGhpcy5kZWZlYXRSZWFzb24gPSAnQWxsIGZpdmUgRXVyb3BlYW4gdGVsZWdyYXBoIGh1YnMgd2VudCBkYXJrIHNpbXVsdGFuZW91c2x5Lic7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZ2FtZW92ZXInIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmVsYXBzZWQgPj0gVE9UQUxfQ0FNUEFJR05fU0VDT05EUykge1xuICAgICAgdGhpcy52aWN0b3J5ID0gdGhpcy5jaGFydGVyc1JhdGlmaWVkID49IDM7XG4gICAgICB0aGlzLmRlZmVhdFJlYXNvbiA9IHRoaXMudmljdG9yeVxuICAgICAgICA/ICcnXG4gICAgICAgIDogJ0F1dHVtbiBhcnJpdmVkIGJlZm9yZSBlbm91Z2ggY29uc3RpdHV0aW9uYWwgY2hhcnRlcnMgY291bGQgYmUgcmF0aWZpZWQuJztcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIGlmICh0aGlzLnZpY3RvcnkpIHRoaXMuc2NvcmUgKz0gMzAwICsgTWF0aC5yb3VuZCh0aGlzLnVuaXR5ICogNCk7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZ2FtZW92ZXInIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRTdW1tYXJ5KCk6IEdhbWVTdGF0ZVN1bW1hcnkge1xuICAgIGNvbnN0IG9ubGluZUNpdGllcyA9IHRoaXMuZ2V0Q2l0eUxpc3QoKS5maWx0ZXIoKGMpID0+ICFjLmlzT2ZmbGluZSkubGVuZ3RoO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5zY29yZSksXG4gICAgICBsaXZlczogb25saW5lQ2l0aWVzLFxuICAgICAgdW5pdHk6IE1hdGgucm91bmQodGhpcy51bml0eSksXG4gICAgICB0aHJlYXQ6IE1hdGgucm91bmQodGhpcy50aHJlYXQpLFxuICAgICAgYmFuZHdpZHRoOiBNYXRoLnJvdW5kKHRoaXMuYmFuZHdpZHRoKSxcbiAgICAgIG1vbnRoSW5kZXg6IHRoaXMuZ2V0TW9udGhJbmRleCgpLFxuICAgICAgbW9udGhMYWJlbDogdGhpcy5nZXRNb250aExhYmVsKCksXG4gICAgICBjaGFydGVyc1JhdGlmaWVkOiB0aGlzLmNoYXJ0ZXJzUmF0aWZpZWQsXG4gICAgICBzZXJmZG9tQWJvbGlzaGVkOiB0aGlzLnNlcmZkb21BYm9saXNoZWQsXG4gICAgICB2aWN0b3J5OiB0aGlzLnZpY3RvcnksXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc3Rvcm1BY3RpdmU6IHRoaXMudGlja2VyU2NyYW1ibGVkLFxuICAgICAgYWxlcnRNZXNzYWdlOiB0aGlzLmFsZXJ0TWVzc2FnZSxcbiAgICAgIGFjdGl2ZUNoYXJ0ZXJJZDogdGhpcy5hY3RpdmVDaGFydGVyPy5pZCA/PyBudWxsLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHNlbGVjdGVkS2luZDogdGhpcy5zZWxlY3RlZD8ua2luZCA/PyBudWxsLFxuICAgICAgICBzZWxlY3RlZElkOiB0aGlzLnNlbGVjdGVkPy5pZCA/PyBudWxsLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgR2FtZVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBDaXR5SWQgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU0NSQU1CTEVfR0xZUEhTID0gJ1x1MjU5MVx1MjU5Mlx1MjU5MyMvJSpcdTAwQTd+JztcblxuZnVuY3Rpb24gc2NyYW1ibGVUZXh0KGlucHV0OiBzdHJpbmcsIHBoYXNlOiBudW1iZXIpOiBzdHJpbmcge1xuICBsZXQgb3V0ID0gJyc7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgaW5wdXQubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCBjaCA9IGlucHV0W2ldO1xuICAgIGlmIChjaCA9PT0gJyAnIHx8IGNoID09PSAnOicgfHwgY2ggPT09ICdcdTIwMTQnKSB7XG4gICAgICBvdXQgKz0gY2g7XG4gICAgfSBlbHNlIGlmICgoKGkgKiA3ICsgcGhhc2UpICUgMTEpIDwgMykge1xuICAgICAgb3V0ICs9IFNDUkFNQkxFX0dMWVBIU1soaSArIHBoYXNlKSAlIFNDUkFNQkxFX0dMWVBIUy5sZW5ndGhdO1xuICAgIH0gZWxzZSB7XG4gICAgICBvdXQgKz0gY2g7XG4gICAgfVxuICB9XG4gIHJldHVybiBvdXQ7XG59XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogR2FtZVNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBvblN0YXJ0Q2I6ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZXN0YXJ0Q2I6ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSBodWREYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kYXRlJykhO1xuICBwcml2YXRlIGh1ZFBoYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1waGFzZScpITtcbiAgcHJpdmF0ZSB2YWxVbml0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtdW5pdHknKSE7XG4gIHByaXZhdGUgYmFyVW5pdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXVuaXR5JykhO1xuICBwcml2YXRlIHZhbFRocmVhdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtdGhyZWF0JykhO1xuICBwcml2YXRlIGJhclRocmVhdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItdGhyZWF0JykhO1xuICBwcml2YXRlIHZhbEJ3ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1idycpITtcbiAgcHJpdmF0ZSBiYXJCdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItYncnKSE7XG4gIHByaXZhdGUgYmFkZ2VDaGFydGVycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYWRnZS1jaGFydGVycycpITtcbiAgcHJpdmF0ZSBiYWRnZVNlcmZkb20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFkZ2Utc2VyZmRvbScpITtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBhbGVydEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGVydC1iYW5uZXInKSE7XG4gIHByaXZhdGUgYWN0aW9uVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0aW9uLXRpdGxlJykhO1xuICBwcml2YXRlIGFjdGlvbkRldGFpbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3Rpb24tZGV0YWlsJykhO1xuICBwcml2YXRlIGFjdGlvbkJ1dHRvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0aW9uLWJ1dHRvbnMnKSE7XG5cbiAgcHJpdmF0ZSB0aWNrZXJMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aWNrZXItbGFiZWwnKSE7XG4gIHByaXZhdGUgdGlja2VyVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aWNrZXItdGV4dCcpITtcblxuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgY2hhcnRlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYXJ0ZXItbW9kYWwnKSE7XG4gIHByaXZhdGUgY2hhcnRlcktpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGFydGVyLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBjaGFydGVyVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhcnRlci10aXRsZScpITtcbiAgcHJpdmF0ZSBjaGFydGVyQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGFydGVyLWJvZHknKSE7XG4gIHByaXZhdGUgY2hhcnRlckNob2ljZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhcnRlci1jaG9pY2VzJykhO1xuXG4gIHByaXZhdGUgZ2FtZW92ZXJPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgZW5kS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1raWNrZXInKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlc2MnKSE7XG4gIHByaXZhdGUgZW5kQ2hhcnRlcnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWNoYXJ0ZXJzJykhO1xuICBwcml2YXRlIGVuZFVuaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC11bml0eScpITtcbiAgcHJpdmF0ZSBlbmRTZXJmZG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zZXJmZG9tJykhO1xuICBwcml2YXRlIGVuZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zY29yZScpITtcbiAgcHJpdmF0ZSBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBsYXN0Q2hhcnRlcklkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0QWN0aW9uS2V5ID0gJyc7XG4gIHByaXZhdGUgc2NyYW1ibGVUaWNrID0gMDtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBzaW06IEdhbWVTaW11bGF0aW9uLFxuICAgIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXIsXG4gICAgb25TdGFydDogKCkgPT4gdm9pZCxcbiAgICBvblJlc3RhcnQ6ICgpID0+IHZvaWRcbiAgKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMub25TdGFydENiID0gb25TdGFydDtcbiAgICB0aGlzLm9uUmVzdGFydENiID0gb25SZXN0YXJ0O1xuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICAgIHRoaXMub25TdGFydENiKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICB0aGlzLm9uUmVzdGFydENiKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMuc2ltLnBhdXNlZCA9ICF0aGlzLnNpbS5wYXVzZWQ7XG4gICAgICAgIHRoaXMuc3luYygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCBPbic7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdNdXRlZCcgOiAnU291bmQgT24nO1xuICB9XG5cbiAgcHVibGljIHNldFJlYWR5KCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gJ0JlZ2luIERpc3BhdGNoZXMnO1xuICB9XG5cbiAgcHVibGljIGZvcmNlUmVmcmVzaEFjdGlvbnMoKTogdm9pZCB7XG4gICAgdGhpcy5sYXN0QWN0aW9uS2V5ID0gJyc7XG4gICAgdGhpcy5zeW5jKCk7XG4gIH1cblxuICBwdWJsaWMgc3luYygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uZ2V0U3VtbWFyeSgpO1xuXG4gICAgLy8gU2NyZWVuIG92ZXJsYXlzXG4gICAgY29uc3Qgc2hvd0h1ZCA9IHMuc2NyZWVuID09PSAncGxheWluZycgfHwgcy5zY3JlZW4gPT09ICdjaGFydGVyJztcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc2hvd0h1ZCk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNob3dIdWQpO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ29wZW4nLCBzLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnb3BlbicsIHMuc2NyZWVuID09PSAnZ2FtZW92ZXInKTtcblxuICAgIC8vIFRvcCBIVUQgdmFsdWVzXG4gICAgdGhpcy5odWREYXRlLnRleHRDb250ZW50ID0gcy5tb250aExhYmVsO1xuICAgIHRoaXMuaHVkUGhhc2UudGV4dENvbnRlbnQgPSBzLnBhdXNlZCA/ICdQYXVzZWQnIDogYFNjb3JlICR7cy5zY29yZX1gO1xuICAgIHRoaXMudmFsVW5pdHkudGV4dENvbnRlbnQgPSBgJHtzLnVuaXR5fSVgO1xuICAgIHRoaXMuYmFyVW5pdHkuc3R5bGUud2lkdGggPSBgJHtzLnVuaXR5fSVgO1xuICAgIHRoaXMudmFsVGhyZWF0LnRleHRDb250ZW50ID0gYCR7cy50aHJlYXR9JWA7XG4gICAgdGhpcy5iYXJUaHJlYXQuc3R5bGUud2lkdGggPSBgJHtzLnRocmVhdH0lYDtcbiAgICB0aGlzLnZhbEJ3LnRleHRDb250ZW50ID0gYCR7cy5iYW5kd2lkdGh9YDtcbiAgICB0aGlzLmJhckJ3LnN0eWxlLndpZHRoID0gYCR7cy5iYW5kd2lkdGh9JWA7XG5cbiAgICB0aGlzLmJhZGdlQ2hhcnRlcnMudGV4dENvbnRlbnQgPSBgQ2hhcnRlcnMgJHtzLmNoYXJ0ZXJzUmF0aWZpZWR9LzVgO1xuICAgIGlmIChzLnNlcmZkb21BYm9saXNoZWQpIHtcbiAgICAgIHRoaXMuYmFkZ2VTZXJmZG9tLnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWJsb2NrJztcbiAgICAgIHRoaXMuYmFkZ2VTZXJmZG9tLmNsYXNzTGlzdC5hZGQoJ3NlcmZkb20tZG9uZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJhZGdlU2VyZmRvbS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIH1cblxuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcblxuICAgIC8vIEZsYXNoaW5nIHJlZCBjb25uZWN0aW9uLWZhaWx1cmUgYmFubmVyXG4gICAgaWYgKHMuYWxlcnRNZXNzYWdlICYmIHMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuYWxlcnRCYW5uZXIudGV4dENvbnRlbnQgPSBzLmFsZXJ0TWVzc2FnZTtcbiAgICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgfVxuXG4gICAgLy8gVGlja2VyICh3aXRoIHN0b3JtIHNjcmFtYmxpbmchKVxuICAgIGlmICh0aGlzLnNpbS50aWNrZXJTY3JhbWJsZWQpIHtcbiAgICAgIHRoaXMuc2NyYW1ibGVUaWNrID0gKHRoaXMuc2NyYW1ibGVUaWNrICsgMSkgJSA5OTk7XG4gICAgICB0aGlzLnRpY2tlckxhYmVsLnRleHRDb250ZW50ID0gJ1NUT1JNIFNUQVRJQyc7XG4gICAgICB0aGlzLnRpY2tlckxhYmVsLmNsYXNzTGlzdC5hZGQoJ3N0b3JtJyk7XG4gICAgICB0aGlzLnRpY2tlclRleHQuY2xhc3NMaXN0LmFkZCgnc2NyYW1ibGVkJyk7XG4gICAgICB0aGlzLnRpY2tlclRleHQudGV4dENvbnRlbnQgPSBgKysrICR7c2NyYW1ibGVUZXh0KHRoaXMuc2ltLnRpY2tlckhlYWRsaW5lLCBNYXRoLmZsb29yKHRoaXMuc2NyYW1ibGVUaWNrIC8gNCkpfSArKytgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpY2tlckxhYmVsLnRleHRDb250ZW50ID0gJ1RFTEVHUkFQSCc7XG4gICAgICB0aGlzLnRpY2tlckxhYmVsLmNsYXNzTGlzdC5yZW1vdmUoJ3N0b3JtJyk7XG4gICAgICB0aGlzLnRpY2tlclRleHQuY2xhc3NMaXN0LnJlbW92ZSgnc2NyYW1ibGVkJyk7XG4gICAgICB0aGlzLnRpY2tlclRleHQudGV4dENvbnRlbnQgPSBgKysrICR7dGhpcy5zaW0udGlja2VySGVhZGxpbmV9ICsrK2A7XG4gICAgfVxuXG4gICAgLy8gQ29udGV4dCBhY3Rpb24gYmFyXG4gICAgdGhpcy5yZW5kZXJBY3Rpb25CYXIoKTtcblxuICAgIC8vIENoYXJ0ZXIgbmVnb3RpYXRpb24gbW9kYWxcbiAgICBpZiAocy5zY3JlZW4gPT09ICdjaGFydGVyJyAmJiB0aGlzLnNpbS5hY3RpdmVDaGFydGVyKSB7XG4gICAgICB0aGlzLmNoYXJ0ZXJNb2RhbC5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7XG4gICAgICBpZiAodGhpcy5sYXN0Q2hhcnRlcklkICE9PSB0aGlzLnNpbS5hY3RpdmVDaGFydGVyLmlkKSB7XG4gICAgICAgIHRoaXMubGFzdENoYXJ0ZXJJZCA9IHRoaXMuc2ltLmFjdGl2ZUNoYXJ0ZXIuaWQ7XG4gICAgICAgIHRoaXMucmVuZGVyQ2hhcnRlck1vZGFsKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY2hhcnRlck1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICAgIHRoaXMubGFzdENoYXJ0ZXJJZCA9IG51bGw7XG4gICAgfVxuXG4gICAgLy8gR2FtZSBPdmVyIHN1bW1hcnlcbiAgICBpZiAocy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gYCR7cy5tb250aExhYmVsfSBcdTAwQjcgRmluYWwgQnJvYWRzaGVldGA7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gcy52aWN0b3J5XG4gICAgICAgID8gJ0NvbnN0aXR1dGlvbmFsIEV1cm9wZSBIb2xkcydcbiAgICAgICAgOiAnQ29uc2VydmF0aXZlIFJlYWN0aW9uIFByZXZhaWxzJztcbiAgICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9IHMudmljdG9yeVxuICAgICAgICA/ICdZb3VyIHRlbGVncmFwaCBuZXR3b3JrIGtlcHQgbGliZXJhbCByZWZvcm1lcnMsIHVyYmFuIGFydGlzYW5zLCBhbmQgbmF0aW9uYWwgYXNzZW1ibGllcyB1bml0ZWQgYWNyb3NzIEV1cm9wZVx1MjAxOXMgY2FwaXRhbHMuJ1xuICAgICAgICA6IHRoaXMuc2ltLmRlZmVhdFJlYXNvbiB8fFxuICAgICAgICAgICdDb25zZXJ2YXRpdmUgbW9uYXJjaGllcyByZWdyb3VwZWQgYW5kIHNpbGVuY2VkIHRoZSBhc3NlbWJsaWVzIG9mIDE4NDguJztcbiAgICAgIHRoaXMuZW5kQ2hhcnRlcnMudGV4dENvbnRlbnQgPSBgJHtzLmNoYXJ0ZXJzUmF0aWZpZWR9IC8gNWA7XG4gICAgICB0aGlzLmVuZFVuaXR5LnRleHRDb250ZW50ID0gYCR7cy51bml0eX0lYDtcbiAgICAgIHRoaXMuZW5kU2VyZmRvbS50ZXh0Q29udGVudCA9IHMuc2VyZmRvbUFib2xpc2hlZCA/ICdFbmRlZCBQZXJtYW5lbnRseScgOiAnUHJlc2VydmVkJztcbiAgICAgIHRoaXMuZW5kU2NvcmUudGV4dENvbnRlbnQgPSBgJHtzLnNjb3JlfWA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJBY3Rpb25CYXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc2VsID0gdGhpcy5zaW0uc2VsZWN0ZWQ7XG4gICAgaWYgKCFzZWwpIHJldHVybjtcblxuICAgIGlmIChzZWwua2luZCA9PT0gJ2NpdHknKSB7XG4gICAgICBjb25zdCBjaXR5ID0gdGhpcy5zaW0uY2l0aWVzW3NlbC5pZCBhcyBDaXR5SWRdO1xuICAgICAgaWYgKCFjaXR5KSByZXR1cm47XG4gICAgICBjb25zdCBidyA9IE1hdGguZmxvb3IodGhpcy5zaW0uYmFuZHdpZHRoKTtcbiAgICAgIGNvbnN0IHJlYWR5ID0gIWNpdHkuY2hhcnRlclJhdGlmaWVkICYmIGNpdHkuY2hhcnRlclByb2dyZXNzID49IDEwMDtcbiAgICAgIGNvbnN0IGtleSA9IGBjaXR5OiR7Y2l0eS5pZH06JHtjaXR5LmlzT2ZmbGluZX06JHtjaXR5LmNoYXJ0ZXJSYXRpZmllZH06JHtyZWFkeX06JHtidyA+PSAxMn06JHtidyA+PSAxMH1gO1xuICAgICAgdGhpcy5hY3Rpb25UaXRsZS50ZXh0Q29udGVudCA9IGAke2NpdHkubmFtZX0gXHUyMDE0ICR7Y2l0eS5zdWJ0aXRsZX1gO1xuICAgICAgdGhpcy5hY3Rpb25EZXRhaWwudGV4dENvbnRlbnQgPSBgU2lnbmFsICR7TWF0aC5yb3VuZChjaXR5LnNpZ25hbCl9JSBcdTAwQjcgQ2hhcnRlciAke1xuICAgICAgICBjaXR5LmNoYXJ0ZXJSYXRpZmllZCA/ICdSYXRpZmllZCcgOiBgJHtNYXRoLnJvdW5kKGNpdHkuY2hhcnRlclByb2dyZXNzKX0lYFxuICAgICAgfSBcdTAwQjcgTGliZXJhbHMgJHtjaXR5LmxpYmVyYWxzfSUgXHUwMEI3IEFydGlzYW5zICR7Y2l0eS5hcnRpc2Fuc30lYDtcblxuICAgICAgaWYgKGtleSA9PT0gdGhpcy5sYXN0QWN0aW9uS2V5KSByZXR1cm47XG4gICAgICB0aGlzLmxhc3RBY3Rpb25LZXkgPSBrZXk7XG4gICAgICB0aGlzLmFjdGlvbkJ1dHRvbnMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICAgIGlmIChyZWFkeSkge1xuICAgICAgICBjb25zdCBiID0gdGhpcy5tYWtlQnRuKCdOZWdvdGlhdGUgQ2hhcnRlcicsICdwcmltYXJ5JywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICAgICAgICB0aGlzLnNpbS5vcGVuQ2hhcnRlckZvckNpdHkoY2l0eS5pZCk7XG4gICAgICAgICAgdGhpcy5zeW5jKCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmFjdGlvbkJ1dHRvbnMuYXBwZW5kQ2hpbGQoYik7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGJ0bkRpc3BhdGNoID0gdGhpcy5tYWtlQnRuKCdUcmFuc21pdCBEaXNwYXRjaCAoLTEyKScsICdwcmltYXJ5JywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLmRpc3BhdGNoRnJvbUNpdHkoY2l0eS5pZCk7XG4gICAgICAgIHRoaXMuZm9yY2VSZWZyZXNoQWN0aW9ucygpO1xuICAgICAgfSk7XG4gICAgICBidG5EaXNwYXRjaC5kaXNhYmxlZCA9IGJ3IDwgMTI7XG4gICAgICB0aGlzLmFjdGlvbkJ1dHRvbnMuYXBwZW5kQ2hpbGQoYnRuRGlzcGF0Y2gpO1xuXG4gICAgICBjb25zdCBidG5Cb29zdCA9IHRoaXMubWFrZUJ0bihcbiAgICAgICAgY2l0eS5pc09mZmxpbmUgPyAnUmVzdG9yZSBTaWduYWwgKC0xMCknIDogJ0Jvb3N0IFNpZ25hbCAoLTEwKScsXG4gICAgICAgIGNpdHkuaXNPZmZsaW5lID8gJ2RhbmdlcicgOiAnJyxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgICB0aGlzLnNpbS5ib29zdENpdHlTaWduYWwoY2l0eS5pZCk7XG4gICAgICAgICAgdGhpcy5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICAgIH1cbiAgICAgICk7XG4gICAgICBidG5Cb29zdC5kaXNhYmxlZCA9IGJ3IDwgMTA7XG4gICAgICB0aGlzLmFjdGlvbkJ1dHRvbnMuYXBwZW5kQ2hpbGQoYnRuQm9vc3QpO1xuICAgIH0gZWxzZSBpZiAoc2VsLmtpbmQgPT09ICd3aXJlJykge1xuICAgICAgY29uc3Qgd2lyZSA9IHRoaXMuc2ltLmdldFdpcmUoc2VsLmlkKTtcbiAgICAgIGlmICghd2lyZSkgcmV0dXJuO1xuICAgICAgY29uc3QgYncgPSBNYXRoLmZsb29yKHRoaXMuc2ltLmJhbmR3aWR0aCk7XG4gICAgICBjb25zdCBrZXkgPSBgd2lyZToke3dpcmUuaWR9OiR7d2lyZS5zdGF0dXN9OiR7YncgPj0gMTZ9OiR7YncgPj0gMTJ9OiR7YncgPj0gOH1gO1xuXG4gICAgICBjb25zdCBzdGF0dXNMYWJlbCA9XG4gICAgICAgIHdpcmUuc3RhdHVzID09PSAnY3V0J1xuICAgICAgICAgID8gJ1NBQk9UQUdFRCAoU1BBUktJTkcpJ1xuICAgICAgICAgIDogd2lyZS5zdGF0dXMgPT09ICdqYW1tZWQnXG4gICAgICAgICAgICA/ICdJTVBFUklBTCBKQU1NSU5HJ1xuICAgICAgICAgICAgOiB3aXJlLnN0YXR1cyA9PT0gJ3JlcGFpcmluZydcbiAgICAgICAgICAgICAgPyBgUkVQQUlSSU5HICR7TWF0aC5yb3VuZCh3aXJlLnJlcGFpclByb2dyZXNzICogMTAwKX0lYFxuICAgICAgICAgICAgICA6ICdPUEVSQVRJT05BTCc7XG5cbiAgICAgIHRoaXMuYWN0aW9uVGl0bGUudGV4dENvbnRlbnQgPSBgJHt3aXJlLm5hbWV9IFx1MjAxNCAke3N0YXR1c0xhYmVsfWA7XG4gICAgICB0aGlzLmFjdGlvbkRldGFpbC50ZXh0Q29udGVudCA9XG4gICAgICAgIHdpcmUuc3RhdHVzID09PSAnY3V0J1xuICAgICAgICAgID8gJ0xpbmUgc2V2ZXJlZCBieSBzYWJvdGV1cnMuIFJlcGFpciBjb3BwZXIgd2lyZSBvciBkaXNwYXRjaCBhIG1hbnVhbCBjb3VyaWVyLidcbiAgICAgICAgICA6IHdpcmUuc3RhdHVzID09PSAnamFtbWVkJ1xuICAgICAgICAgICAgPyAnSW1wZXJpYWwgYXV0aG9yaXRpZXMgYXJlIGphbW1pbmcgdHJhbnNtaXNzaW9ucy4gQ291bnRlciBmcmVxdWVuY3kgdG8gcmVzdG9yZSBzcGVlZC4nXG4gICAgICAgICAgICA6ICdUZWxlZ3JhcGggcHVsc2VzIGZsb3dpbmcgY2xlYW5seSBiZXR3ZWVuIGNhcGl0YWxzLic7XG5cbiAgICAgIGlmIChrZXkgPT09IHRoaXMubGFzdEFjdGlvbktleSkgcmV0dXJuO1xuICAgICAgdGhpcy5sYXN0QWN0aW9uS2V5ID0ga2V5O1xuICAgICAgdGhpcy5hY3Rpb25CdXR0b25zLmlubmVySFRNTCA9ICcnO1xuXG4gICAgICBpZiAod2lyZS5zdGF0dXMgPT09ICdjdXQnKSB7XG4gICAgICAgIGNvbnN0IGJ0blJlcGFpciA9IHRoaXMubWFrZUJ0bignUmVwYWlyIFdpcmUgKC0xNiknLCAncHJpbWFyeScsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgdGhpcy5zaW0ucmVwYWlyV2lyZSh3aXJlLmlkKTtcbiAgICAgICAgICB0aGlzLmZvcmNlUmVmcmVzaEFjdGlvbnMoKTtcbiAgICAgICAgfSk7XG4gICAgICAgIGJ0blJlcGFpci5kaXNhYmxlZCA9IGJ3IDwgMTY7XG4gICAgICAgIHRoaXMuYWN0aW9uQnV0dG9ucy5hcHBlbmRDaGlsZChidG5SZXBhaXIpO1xuXG4gICAgICAgIGNvbnN0IGJ0bkNvdXJpZXIgPSB0aGlzLm1ha2VCdG4oJ1NlbmQgQ291cmllciAoLTgpJywgJycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgdGhpcy5zaW0uc2VuZE1hbnVhbENvdXJpZXIod2lyZS5pZCk7XG4gICAgICAgICAgdGhpcy5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICAgIH0pO1xuICAgICAgICBidG5Db3VyaWVyLmRpc2FibGVkID0gYncgPCA4O1xuICAgICAgICB0aGlzLmFjdGlvbkJ1dHRvbnMuYXBwZW5kQ2hpbGQoYnRuQ291cmllcik7XG4gICAgICB9IGVsc2UgaWYgKHdpcmUuc3RhdHVzID09PSAncmVwYWlyaW5nJykge1xuICAgICAgICBjb25zdCBidG5Db3VyaWVyID0gdGhpcy5tYWtlQnRuKCdTZW5kIENvdXJpZXIgKC04KScsICcnLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICAgIHRoaXMuc2ltLnNlbmRNYW51YWxDb3VyaWVyKHdpcmUuaWQpO1xuICAgICAgICAgIHRoaXMuZm9yY2VSZWZyZXNoQWN0aW9ucygpO1xuICAgICAgICB9KTtcbiAgICAgICAgYnRuQ291cmllci5kaXNhYmxlZCA9IGJ3IDwgODtcbiAgICAgICAgdGhpcy5hY3Rpb25CdXR0b25zLmFwcGVuZENoaWxkKGJ0bkNvdXJpZXIpO1xuICAgICAgfSBlbHNlIGlmICh3aXJlLnN0YXR1cyA9PT0gJ2phbW1lZCcpIHtcbiAgICAgICAgY29uc3QgYnRuQ2xlYXIgPSB0aGlzLm1ha2VCdG4oJ0NsZWFyIEphbW1pbmcgKC0xMiknLCAnZGFuZ2VyJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgICB0aGlzLnNpbS5jbGVhckphbW1pbmcod2lyZS5pZCk7XG4gICAgICAgICAgdGhpcy5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICAgIH0pO1xuICAgICAgICBidG5DbGVhci5kaXNhYmxlZCA9IGJ3IDwgMTI7XG4gICAgICAgIHRoaXMuYWN0aW9uQnV0dG9ucy5hcHBlbmRDaGlsZChidG5DbGVhcik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBidG5QdWxzZSA9IHRoaXMubWFrZUJ0bihgRGlzcGF0Y2ggJHt0aGlzLnNpbS5jaXRpZXNbd2lyZS5mcm9tXS5uYW1lfSAoLTEyKWAsICdwcmltYXJ5JywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgICB0aGlzLnNpbS5kaXNwYXRjaEZyb21DaXR5KHdpcmUuZnJvbSk7XG4gICAgICAgICAgdGhpcy5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICAgIH0pO1xuICAgICAgICBidG5QdWxzZS5kaXNhYmxlZCA9IGJ3IDwgMTI7XG4gICAgICAgIHRoaXMuYWN0aW9uQnV0dG9ucy5hcHBlbmRDaGlsZChidG5QdWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDaGFydGVyTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgZGlsZW1tYSA9IHRoaXMuc2ltLmFjdGl2ZUNoYXJ0ZXI7XG4gICAgaWYgKCFkaWxlbW1hKSByZXR1cm47XG5cbiAgICB0aGlzLmNoYXJ0ZXJLaWNrZXIudGV4dENvbnRlbnQgPSBkaWxlbW1hLmtpY2tlcjtcbiAgICB0aGlzLmNoYXJ0ZXJUaXRsZS50ZXh0Q29udGVudCA9IGRpbGVtbWEudGl0bGU7XG4gICAgdGhpcy5jaGFydGVyQm9keS50ZXh0Q29udGVudCA9IGRpbGVtbWEuYm9keTtcbiAgICB0aGlzLmNoYXJ0ZXJDaG9pY2VzLmlubmVySFRNTCA9ICcnO1xuXG4gICAgZGlsZW1tYS5jaG9pY2VzLmZvckVhY2goKGNob2ljZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2Nob2ljZS1idG4nO1xuXG4gICAgICBjb25zdCB1bml0eVR4dCA9XG4gICAgICAgIGNob2ljZS51bml0eURlbHRhID49IDAgPyBgKyR7Y2hvaWNlLnVuaXR5RGVsdGF9JSBVbml0eWAgOiBgJHtjaG9pY2UudW5pdHlEZWx0YX0lIFVuaXR5YDtcbiAgICAgIGNvbnN0IHRocmVhdFR4dCA9XG4gICAgICAgIGNob2ljZS50aHJlYXREZWx0YSA8PSAwID8gYCR7Y2hvaWNlLnRocmVhdERlbHRhfSUgVGhyZWF0YCA6IGArJHtjaG9pY2UudGhyZWF0RGVsdGF9JSBUaHJlYXRgO1xuICAgICAgY29uc3QgYndUeHQgPSBjaG9pY2UuYmFuZHdpZHRoQ29zdCA+IDAgPyBgLSR7Y2hvaWNlLmJhbmR3aWR0aENvc3R9IEJXYCA6ICcwIEJXJztcblxuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10b3BcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1sYWJlbFwiPiR7Y2hvaWNlLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS10YWdcIj4ke2Nob2ljZS50YWd9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1kZXNjXCI+JHtjaG9pY2UuZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZWZmZWN0c1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiJHtjaG9pY2UudW5pdHlEZWx0YSA+PSAwID8gJ2VmZi1wb3MnIDogJ2VmZi1uZWcnfVwiPiR7dW5pdHlUeHR9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiJHtjaG9pY2UudGhyZWF0RGVsdGEgPD0gMCA/ICdlZmYtcG9zJyA6ICdlZmYtbmVnJ31cIj4ke3RocmVhdFR4dH08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJlZmYtbmV1XCI+JHtid1R4dH08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLmNob29zZUNoYXJ0ZXJPcHRpb24oaWR4KTtcbiAgICAgICAgdGhpcy5mb3JjZVJlZnJlc2hBY3Rpb25zKCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5jaGFydGVyQ2hvaWNlcy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBtYWtlQnRuKGxhYmVsOiBzdHJpbmcsIHZhcmlhbnQ6IHN0cmluZywgb25DbGljazogKCkgPT4gdm9pZCk6IEhUTUxCdXR0b25FbGVtZW50IHtcbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgIGJ0bi5jbGFzc05hbWUgPSBgYWN0LWJ0biR7dmFyaWFudCA/IGAgJHt2YXJpYW50fWAgOiAnJ31gO1xuICAgIGJ0bi50ZXh0Q29udGVudCA9IGxhYmVsO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9uQ2xpY2spO1xuICAgIHJldHVybiBidG47XG4gIH1cbn1cbiJdLAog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
