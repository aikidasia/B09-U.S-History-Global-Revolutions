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

  // ../tmp/pf-build-phaser-shim-pyixcs/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-pyixcs/phaser-global-shim.cjs"(exports, module) {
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
    bgm: "assets/audio/bgm_atlas.mp3",
    whistle: "assets/audio/train_whistle.wav",
    click: "assets/audio/dispatch_click.wav",
    switch: "assets/audio/switch_clack.wav",
    sluice: "assets/audio/sluice_flow.wav",
    treaty: "assets/audio/treaty_stamp.wav",
    alert: "assets/audio/alert_chime.wav",
    deploy: "assets/audio/deploy_unit.wav",
    arrival: "assets/audio/train_arrival.wav"
  };
  var CorridorAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.55,
        muteStorageKey: "corridor1947_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load(TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.28, fadeMs: 600 });
      }
    }
    play(key) {
      this.audio.unlock();
      const volumeMap = {
        whistle: 0.42,
        click: 0.5,
        switch: 0.55,
        sluice: 0.48,
        treaty: 0.6,
        alert: 0.48,
        deploy: 0.5,
        arrival: 0.36
      };
      this.audio.playSfx(key, {
        volume: volumeMap[key] ?? 0.5,
        jitter: key === "click" || key === "switch" ? 0.05 : 0.02
      });
    }
    toggleMute() {
      const next = !this.audio.isMuted();
      this.audio.setMuted(next);
      return next;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/CorridorScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/corridorMap.ts
  var WORLD_WIDTH = 1280;
  var WORLD_HEIGHT = 720;
  var HEADWORKS_POS = { x: 638, y: 176 };
  var BORDER_LINE = [
    { x: 646, y: 80 },
    { x: 642, y: 135 },
    { x: 638, y: 176 },
    { x: 648, y: 245 },
    { x: 642, y: 318 },
    { x: 632, y: 405 },
    { x: 638, y: 492 },
    { x: 648, y: 565 },
    { x: 640, y: 632 }
  ];
  var MAIN_RIVER_POINTS = [
    { x: 604, y: 78 },
    { x: 616, y: 112 },
    { x: 630, y: 146 },
    { x: 638, y: 176 }
  ];
  var WEST_CANAL_POINTS = [
    { x: 638, y: 176 },
    { x: 560, y: 192 },
    { x: 472, y: 214 },
    { x: 376, y: 246 },
    { x: 278, y: 280 },
    { x: 162, y: 304 },
    { x: 68, y: 318 }
  ];
  var EAST_CANAL_POINTS = [
    { x: 638, y: 176 },
    { x: 718, y: 190 },
    { x: 808, y: 212 },
    { x: 904, y: 244 },
    { x: 1002, y: 278 },
    { x: 1118, y: 302 },
    { x: 1212, y: 316 }
  ];
  var TAILWATER_POINTS = [
    { x: 638, y: 176 },
    { x: 636, y: 222 },
    { x: 626, y: 262 }
  ];
  var STATIONS = [
    { id: "westgate", name: "Westgate", side: "west", x: 178, y: 222, targetStationId: "valenford" },
    { id: "bracken", name: "Bracken", side: "west", x: 148, y: 404, targetStationId: "kestrel" },
    { id: "oakhaven", name: "Oakhaven", side: "west", x: 192, y: 556, targetStationId: "marlow" },
    { id: "valenford", name: "Valenford", side: "east", x: 1102, y: 222, targetStationId: "westgate" },
    { id: "kestrel", name: "Kestrel", side: "east", x: 1132, y: 404, targetStationId: "bracken" },
    { id: "marlow", name: "Marlow", side: "east", x: 1088, y: 556, targetStationId: "oakhaven" }
  ];
  var JUNCTIONS = [
    { id: "west_jct", name: "West Junction", side: "west", x: 422, y: 404 },
    { id: "east_jct", name: "East Junction", side: "east", x: 858, y: 404 }
  ];
  var CUSTOMS_POSTS = [
    { id: "north_customs", name: "North Crossing", x: 642, y: 318 },
    { id: "south_customs", name: "South Crossing", x: 638, y: 492 }
  ];
  function getStationConfig(id) {
    const found = STATIONS.find((s) => s.id === id);
    if (!found) throw new Error(`Unknown station: ${id}`);
    return found;
  }
  var RAIL_SEGMENTS = [
    // West stations -> West Junction
    {
      id: "w_north",
      points: [
        { x: 178, y: 222 },
        { x: 292, y: 244 },
        { x: 368, y: 314 },
        { x: 422, y: 404 }
      ]
    },
    {
      id: "w_central",
      points: [
        { x: 148, y: 404 },
        { x: 280, y: 404 },
        { x: 422, y: 404 }
      ]
    },
    {
      id: "w_south",
      points: [
        { x: 192, y: 556 },
        { x: 302, y: 536 },
        { x: 372, y: 474 },
        { x: 422, y: 404 }
      ]
    },
    // Cross-border North Corridor (West Jct -> North Customs -> East Jct)
    {
      id: "cross_north_w",
      crossingId: "north_customs",
      side: "west",
      points: [
        { x: 422, y: 404 },
        { x: 492, y: 342 },
        { x: 564, y: 320 },
        { x: 642, y: 318 }
      ]
    },
    {
      id: "cross_north_e",
      crossingId: "north_customs",
      side: "east",
      points: [
        { x: 642, y: 318 },
        { x: 720, y: 320 },
        { x: 788, y: 342 },
        { x: 858, y: 404 }
      ]
    },
    // Cross-border South Corridor (West Jct -> South Customs -> East Jct)
    {
      id: "cross_south_w",
      crossingId: "south_customs",
      side: "west",
      points: [
        { x: 422, y: 404 },
        { x: 492, y: 468 },
        { x: 564, y: 490 },
        { x: 638, y: 492 }
      ]
    },
    {
      id: "cross_south_e",
      crossingId: "south_customs",
      side: "east",
      points: [
        { x: 638, y: 492 },
        { x: 716, y: 490 },
        { x: 788, y: 468 },
        { x: 858, y: 404 }
      ]
    },
    // East Junction -> East stations
    {
      id: "e_north",
      points: [
        { x: 858, y: 404 },
        { x: 912, y: 314 },
        { x: 988, y: 244 },
        { x: 1102, y: 222 }
      ]
    },
    {
      id: "e_central",
      points: [
        { x: 858, y: 404 },
        { x: 1e3, y: 404 },
        { x: 1132, y: 404 }
      ]
    },
    {
      id: "e_south",
      points: [
        { x: 858, y: 404 },
        { x: 908, y: 474 },
        { x: 978, y: 536 },
        { x: 1088, y: 556 }
      ]
    }
  ];
  function sampleCatmullRom(points, samplesPerSeg = 14) {
    if (points.length < 2) return points.slice();
    const out = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];
      for (let s = 0; s < samplesPerSeg; s++) {
        const t = s / samplesPerSeg;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
        const y = 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
        out.push({ x, y });
      }
    }
    out.push(points[points.length - 1]);
    return out;
  }
  function buildSmoothPolyline(points, samplesPerSeg = 12) {
    return sampleCatmullRom(points, samplesPerSeg);
  }
  function buildTrainRoute(originId, destId, crossingId) {
    const origin = getStationConfig(originId);
    const segById = (id) => {
      const s = RAIL_SEGMENTS.find((r) => r.id === id);
      if (!s) throw new Error(`Missing rail segment: ${id}`);
      return s.points;
    };
    const stationToJct = {
      westgate: segById("w_north"),
      bracken: segById("w_central"),
      oakhaven: segById("w_south"),
      valenford: segById("e_north").slice().reverse(),
      kestrel: segById("e_central").slice().reverse(),
      marlow: segById("e_south").slice().reverse()
    };
    const jctToStation = {
      westgate: segById("w_north").slice().reverse(),
      bracken: segById("w_central").slice().reverse(),
      oakhaven: segById("w_south").slice().reverse(),
      valenford: segById("e_north"),
      kestrel: segById("e_central"),
      marlow: segById("e_south")
    };
    const leg1 = buildSmoothPolyline(stationToJct[originId], 10);
    let cross1;
    let cross2;
    if (origin.side === "west") {
      if (crossingId === "north_customs") {
        cross1 = buildSmoothPolyline(segById("cross_north_w"), 10);
        cross2 = buildSmoothPolyline(segById("cross_north_e"), 10);
      } else {
        cross1 = buildSmoothPolyline(segById("cross_south_w"), 10);
        cross2 = buildSmoothPolyline(segById("cross_south_e"), 10);
      }
    } else {
      if (crossingId === "north_customs") {
        cross1 = buildSmoothPolyline(segById("cross_north_e").slice().reverse(), 10);
        cross2 = buildSmoothPolyline(segById("cross_north_w").slice().reverse(), 10);
      } else {
        cross1 = buildSmoothPolyline(segById("cross_south_e").slice().reverse(), 10);
        cross2 = buildSmoothPolyline(segById("cross_south_w").slice().reverse(), 10);
      }
    }
    const leg3 = buildSmoothPolyline(jctToStation[destId], 10);
    const combined = [
      ...leg1,
      ...cross1.slice(1)
    ];
    const crossingIndex = combined.length - 1;
    combined.push(...cross2.slice(1), ...leg3.slice(1));
    return { waypoints: combined, crossingIndex };
  }

  // src/scenes/CorridorScene.ts
  var CorridorScene = class extends import_phaser.default.Scene {
    sim;
    onTooltip;
    onAfterAction;
    waterGfx;
    railHighlightGfx;
    pulsePhase = 0;
    stationVisuals = /* @__PURE__ */ new Map();
    junctionVisuals = /* @__PURE__ */ new Map();
    customsVisuals = /* @__PURE__ */ new Map();
    trainSprites = /* @__PURE__ */ new Map();
    floatingItems = [];
    headworksImg;
    headworksLiaison;
    headworksRing;
    headworksText;
    mainRiverPoly = [];
    westCanalPoly = [];
    eastCanalPoly = [];
    tailwaterPoly = [];
    railPolys = /* @__PURE__ */ new Map();
    resizeHandler;
    constructor() {
      super("CorridorScene");
    }
    configure(sim, onTooltip, onAfterAction) {
      this.sim = sim;
      this.onTooltip = onTooltip;
      this.onAfterAction = onAfterAction;
    }
    preload() {
      this.load.image("atlas_map", "assets/backgrounds/atlas_map.png");
      this.load.image("train_locomotive", "assets/sprites/train_locomotive.png");
      this.load.image("station_depot", "assets/sprites/station_depot.png");
      this.load.image("support_tent", "assets/sprites/support_tent.png");
      this.load.image("customs_post", "assets/sprites/customs_post.png");
      this.load.image("headworks_dam", "assets/sprites/headworks_dam.png");
      this.load.image("liaison_car", "assets/sprites/liaison_car.png");
    }
    create() {
      this.pulsePhase = 0;
      this.stationVisuals.clear();
      this.junctionVisuals.clear();
      this.customsVisuals.clear();
      this.trainSprites.clear();
      this.floatingItems = [];
      this.mainRiverPoly = buildSmoothPolyline(MAIN_RIVER_POINTS, 12);
      this.westCanalPoly = buildSmoothPolyline(WEST_CANAL_POINTS, 14);
      this.eastCanalPoly = buildSmoothPolyline(EAST_CANAL_POINTS, 14);
      this.tailwaterPoly = buildSmoothPolyline(TAILWATER_POINTS, 8);
      this.railPolys.clear();
      for (const seg of RAIL_SEGMENTS) {
        this.railPolys.set(seg.id, buildSmoothPolyline(seg.points, 12));
      }
      const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "atlas_map");
      bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      bg.setDepth(0);
      this.drawCartographicStaticLayer();
      this.waterGfx = this.add.graphics().setDepth(3);
      this.railHighlightGfx = this.add.graphics().setDepth(5);
      this.buildHeadworksVisual();
      this.buildJunctionVisuals();
      this.buildCustomsVisuals();
      this.buildStationVisuals();
      this.input.on("pointerdown", (_pointer, currentlyOver) => {
        if (currentlyOver.length === 0) {
          this.onTooltip?.(null);
        }
      });
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const zoom = Math.min(vw / WORLD_WIDTH, vh / WORLD_HEIGHT);
      cam.setZoom(Math.max(0.35, zoom));
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
    }
    drawCartographicStaticLayer() {
      const g = this.add.graphics().setDepth(2);
      g.fillStyle(7241576, 0.045);
      g.fillRect(0, 0, WORLD_WIDTH / 2, WORLD_HEIGHT);
      g.fillStyle(12082491, 0.045);
      g.fillRect(WORLD_WIDTH / 2, 0, WORLD_WIDTH / 2, WORLD_HEIGHT);
      const drawWaterBed = (pts, width) => {
        g.lineStyle(width + 6, 2830394, 0.16);
        this.strokePolyline(g, pts);
        g.lineStyle(width, 3043221, 0.88);
        this.strokePolyline(g, pts);
      };
      drawWaterBed(this.mainRiverPoly, 16);
      drawWaterBed(this.westCanalPoly, 11);
      drawWaterBed(this.eastCanalPoly, 11);
      drawWaterBed(this.tailwaterPoly, 8);
      const borderPoly = buildSmoothPolyline(BORDER_LINE, 10);
      g.lineStyle(12, 12082491, 0.14);
      this.strokePolyline(g, borderPoly);
      this.drawDashedPolyline(g, borderPoly, 12, 8, 3.5, 12082491, 0.92);
      const railGfx = this.add.graphics().setDepth(4);
      for (const seg of RAIL_SEGMENTS) {
        const poly = this.railPolys.get(seg.id);
        railGfx.lineStyle(11, 14208440, 0.72);
        this.strokePolyline(railGfx, poly);
        this.drawSleepers(railGfx, poly, 12, 9);
        railGfx.lineStyle(3.2, 2830394, 0.92);
        this.strokePolyline(railGfx, poly);
      }
      this.add.text(260, 122, "WEST DOMINION", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#465347",
        letterSpacing: 4
      }).setOrigin(0.5).setAlpha(0.76).setDepth(2);
      this.add.text(1020, 122, "EAST REPUBLIC", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#7E4532",
        letterSpacing: 4
      }).setOrigin(0.5).setAlpha(0.76).setDepth(2);
      this.add.text(642, 608, "1947 BOUNDARY", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#8D442A",
        backgroundColor: "#F4EFE6",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5).setDepth(3);
      this.add.text(390, 214, "West Canal", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "italic",
        color: "#215473"
      }).setOrigin(0.5).setRotation(-0.27).setDepth(3);
      this.add.text(890, 212, "East Canal", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "italic",
        color: "#215473"
      }).setOrigin(0.5).setRotation(0.27).setDepth(3);
      const cx = 64;
      const cy = 588;
      const compass = this.add.graphics().setDepth(2);
      compass.lineStyle(1.2, 2830394, 0.45);
      compass.strokeCircle(cx, cy, 18);
      compass.lineBetween(cx, cy - 24, cx, cy + 24);
      compass.lineBetween(cx - 24, cy, cx + 24, cy);
      compass.fillStyle(2830394, 0.65);
      compass.fillTriangle(cx, cy - 24, cx - 4, cy - 8, cx + 4, cy - 8);
      this.add.text(cx, cy - 33, "N", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#2B303A"
      }).setOrigin(0.5).setAlpha(0.7).setDepth(2);
    }
    buildHeadworksVisual() {
      const hw = this.sim.headworks;
      this.headworksRing = this.add.circle(hw.x, hw.y, 44, 3043221, 0.14).setStrokeStyle(2, 3043221, 0.65).setDepth(6);
      this.headworksImg = this.add.image(hw.x, hw.y, "headworks_dam").setDisplaySize(78, 78).setDepth(7).setInteractive({ useHandCursor: true });
      this.headworksLiaison = this.add.image(hw.x + 48, hw.y - 6, "liaison_car").setDisplaySize(22, 42).setRotation(0.35).setVisible(false).setDepth(8);
      this.headworksText = this.add.text(hw.x, hw.y + 44, "VERANA HEADWORKS \xB7 W50/E50", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#215473",
        backgroundColor: "#F4EFE6",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5).setDepth(9);
      this.headworksImg.on("pointerdown", () => {
        this.sim.handleHeadworksClick();
        this.onAfterAction?.();
      });
      this.headworksImg.on("pointerover", (p) => {
        const wPct = Math.round(this.sim.headworks.westRatio * 100);
        this.onTooltip?.({
          title: "Verana River Headworks",
          body: `Sluice split: West ${wPct}% / East ${100 - wPct}%. Click to rebalance or assign a Liaison Team during Canal Disputes.`,
          screenX: p.x,
          screenY: p.y
        });
      });
      this.headworksImg.on("pointerout", () => this.onTooltip?.(null));
    }
    buildJunctionVisuals() {
      for (const j of this.sim.junctions) {
        const disc = this.add.circle(j.x, j.y, 20, 16052198, 0.96).setStrokeStyle(3, 2830394, 0.95).setDepth(8).setInteractive({ useHandCursor: true });
        const arm = this.add.rectangle(j.x, j.y, 24, 5, 12082491).setOrigin(0.2, 0.5).setDepth(9);
        const label = this.add.text(j.x, j.y + 30, `${j.name.toUpperCase()}`, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#2B303A",
          backgroundColor: "#F4EFE6",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5).setDepth(9);
        disc.on("pointerdown", () => {
          this.sim.toggleJunction(j.id);
          this.onAfterAction?.();
        });
        disc.on("pointerover", (p) => {
          const cur = this.sim.getJunction(j.id);
          const dir = cur.route === "north_customs" ? "North Crossing" : "South Crossing";
          this.onTooltip?.({
            title: cur.name,
            body: `Currently routing trains via ${dir}. Click to switch diversion track.`,
            screenX: p.x,
            screenY: p.y
          });
        });
        disc.on("pointerout", () => this.onTooltip?.(null));
        this.junctionVisuals.set(j.id, { id: j.id, disc, arm, label });
      }
    }
    buildCustomsVisuals() {
      for (const c of this.sim.customs) {
        const alertRing = this.add.circle(c.x, c.y, 38, 12082491, 0).setStrokeStyle(3, 10893874, 0).setDepth(6);
        const post = this.add.image(c.x, c.y, "customs_post").setDisplaySize(64, 64).setDepth(8).setInteractive({ useHandCursor: true });
        const liaison = this.add.image(c.x + 42, c.y + 8, "liaison_car").setDisplaySize(22, 42).setRotation(-0.2).setVisible(false).setDepth(9);
        const badgeBg = this.add.rectangle(c.x, c.y - 36, 62, 18, 2830394, 0.92).setStrokeStyle(1, 16052198, 0.7).setDepth(10);
        const badgeText = this.add.text(c.x, c.y - 36, "CLEAR", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#F4EFE6"
        }).setOrigin(0.5).setDepth(11);
        const nameText = this.add.text(c.x, c.y + 38, c.name.toUpperCase(), {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#7E3522",
          backgroundColor: "#F4EFE6",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5).setDepth(10);
        post.on("pointerdown", () => {
          this.sim.handleCustomsClick(c.id);
          this.onAfterAction?.();
        });
        post.on("pointerover", (p) => {
          const cur = this.sim.getCustoms(c.id);
          const status = cur.delayTimer > 0 ? `Inspection delay (${Math.ceil(cur.delayTimer)}s)!` : "Normal border inspection.";
          const liaisonTxt = cur.liaisonTimer > 0 ? " Liaison active (click to recall)." : " Click to assign a Liaison Team.";
          this.onTooltip?.({
            title: cur.name,
            body: `${status} Queued trains: ${cur.queueCount}.${liaisonTxt}`,
            screenX: p.x,
            screenY: p.y
          });
        });
        post.on("pointerout", () => this.onTooltip?.(null));
        this.customsVisuals.set(c.id, {
          id: c.id,
          post,
          liaison,
          alertRing,
          badgeBg,
          badgeText,
          nameText
        });
      }
    }
    buildStationVisuals() {
      for (const st of this.sim.stations) {
        const alertRing = this.add.circle(st.x, st.y, 42, 10893874, 0).setStrokeStyle(3, 10893874, 0).setDepth(6);
        const depot = this.add.image(st.x, st.y, "station_depot").setDisplaySize(68, 68).setDepth(8).setInteractive({ useHandCursor: true });
        const tentOffsetX = st.side === "west" ? -46 : 46;
        const tent = this.add.image(st.x + tentOffsetX, st.y + 4, "support_tent").setDisplaySize(38, 38).setVisible(false).setDepth(9);
        const barBg = this.add.rectangle(st.x, st.y + 38, 72, 9, 2830394, 0.22).setStrokeStyle(1, 2830394, 0.75).setDepth(10);
        const barFill = this.add.rectangle(st.x - 35, st.y + 38, 20, 7, 5205848, 1).setOrigin(0, 0.5).setDepth(11);
        const countText = this.add.text(st.x, st.y - 38, "20 / 100", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#2B303A",
          backgroundColor: "#F4EFE6",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5).setDepth(11);
        const nameText = this.add.text(st.x, st.y + 52, st.name.toUpperCase(), {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#2B303A",
          backgroundColor: "rgba(244,239,230,0.86)",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5).setDepth(11);
        depot.on("pointerdown", () => {
          this.sim.handleStationClick(st.id);
          this.onAfterAction?.();
        });
        depot.on("pointerover", (p) => {
          const cur = this.sim.getStation(st.id);
          const actionHint = this.sim.tool === "tent" ? cur.tentTimer > 0 ? "Click to pack Support Tent." : "Click to pitch Support Tent (+75 capacity)." : "Click to dispatch Express Train across the border.";
          this.onTooltip?.({
            title: `${cur.name} Station (${cur.side === "west" ? "West Dominion" : "East Republic"})`,
            body: `Waiting: ${Math.floor(cur.passengers)} / ${cur.maxCapacity}. ${actionHint}`,
            screenX: p.x,
            screenY: p.y
          });
        });
        depot.on("pointerout", () => this.onTooltip?.(null));
        this.stationVisuals.set(st.id, {
          id: st.id,
          depot,
          tent,
          alertRing,
          barBg,
          barFill,
          countText,
          nameText
        });
      }
    }
    spawnFloatingNote(x, y, message, color) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        fontStyle: "bold",
        color,
        backgroundColor: "rgba(244,239,230,0.92)",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5).setDepth(20);
      this.floatingItems.push({ text: txt, age: 0, startY: y });
    }
    update(_time, deltaMs) {
      if (!this.sim) return;
      const dt = Math.min(0.05, deltaMs / 1e3);
      this.sim.step(dt);
      const animDt = this.sim.paused ? 0 : dt * this.sim.speedMultiplier;
      this.pulsePhase += animDt;
      this.renderWaterPulses();
      this.renderRailHighlights();
      this.syncHeadworks();
      this.syncJunctions();
      this.syncCustoms();
      this.syncStations();
      this.syncTrains();
      this.updateFloatingNotes(dt);
    }
    renderWaterPulses() {
      const g = this.waterGfx;
      g.clear();
      const hw = this.sim.headworks;
      const flowColor = hw.droughtTimer > 0 ? 10732241 : 14216952;
      this.drawFlowPulses(g, this.mainRiverPoly, this.pulsePhase * 42 * hw.inflowRate, 32, flowColor, 2.5);
      this.drawFlowPulses(
        g,
        this.westCanalPoly,
        this.pulsePhase * (30 + hw.westRatio * 48) * hw.inflowRate,
        36,
        flowColor,
        1.6 + hw.westRatio * 2.2
      );
      this.drawFlowPulses(
        g,
        this.eastCanalPoly,
        this.pulsePhase * (30 + (1 - hw.westRatio) * 48) * hw.inflowRate,
        36,
        flowColor,
        1.6 + (1 - hw.westRatio) * 2.2
      );
    }
    renderRailHighlights() {
      const g = this.railHighlightGfx;
      g.clear();
      const wJct = this.sim.getJunction("west_jct");
      const eJct = this.sim.getJunction("east_jct");
      const wKey = wJct.route === "north_customs" ? "cross_north_w" : "cross_south_w";
      const eKey = eJct.route === "north_customs" ? "cross_north_e" : "cross_south_e";
      const highlightColor = this.sim.advanceScheduleTimer > 0 ? 5205848 : 12749368;
      g.lineStyle(4.5, highlightColor, 0.78);
      this.strokePolyline(g, this.railPolys.get(wKey));
      this.strokePolyline(g, this.railPolys.get(eKey));
    }
    syncHeadworks() {
      const hw = this.sim.headworks;
      const wPct = Math.round(hw.westRatio * 100);
      const ePct = 100 - wPct;
      const alert = hw.droughtTimer > 0 || hw.disputeTimer > 0 || hw.westWater < 25 || hw.eastWater < 25;
      const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase * 5.2);
      this.headworksRing.setStrokeStyle(alert ? 3 : 2, alert ? 10893874 : 3043221, alert ? 0.4 + 0.5 * pulse : 0.55);
      this.headworksRing.setFillStyle(alert ? 10893874 : 3043221, alert ? 0.08 + 0.1 * pulse : 0.1);
      this.headworksLiaison.setVisible(hw.liaisonTimer > 0);
      const statusTag = hw.droughtTimer > 0 ? "DROUGHT" : hw.disputeTimer > 0 ? "DISPUTE" : `W${wPct}/E${ePct}`;
      this.headworksText.setText(`VERANA HEADWORKS \xB7 ${statusTag}`);
    }
    syncJunctions() {
      for (const j of this.sim.junctions) {
        const vis = this.junctionVisuals.get(j.id);
        if (!vis) continue;
        const isWest = j.side === "west";
        const targetAngle = j.route === "north_customs" ? isWest ? -0.58 : Math.PI + 0.58 : isWest ? 0.58 : Math.PI - 0.58;
        vis.arm.setRotation(targetAngle);
        vis.label.setText(`${j.side === "west" ? "WEST" : "EAST"} JCT \xB7 ${j.route === "north_customs" ? "N" : "S"}`);
      }
    }
    syncCustoms() {
      const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase * 5.5);
      for (const c of this.sim.customs) {
        const vis = this.customsVisuals.get(c.id);
        if (!vis) continue;
        vis.liaison.setVisible(c.liaisonTimer > 0);
        if (this.sim.advanceScheduleTimer > 0) {
          vis.alertRing.setStrokeStyle(2.5, 5205848, 0.75);
          vis.alertRing.setFillStyle(5205848, 0.12);
          vis.badgeBg.setFillStyle(5205848, 0.95);
          vis.badgeText.setText("PRE-CLEAR");
        } else if (c.delayTimer > 0) {
          vis.alertRing.setStrokeStyle(3, 10893874, 0.45 + 0.5 * pulse);
          vis.alertRing.setFillStyle(10893874, 0.1 + 0.1 * pulse);
          vis.badgeBg.setFillStyle(10893874, 0.95);
          vis.badgeText.setText(`DELAY ${Math.ceil(c.delayTimer)}s`);
        } else if (c.queueCount > 0) {
          vis.alertRing.setStrokeStyle(2, 12749368, 0.7);
          vis.alertRing.setFillStyle(12749368, 0.1);
          vis.badgeBg.setFillStyle(2830394, 0.92);
          vis.badgeText.setText(`QUEUE: ${c.queueCount}`);
        } else {
          vis.alertRing.setStrokeStyle(0, 0, 0);
          vis.alertRing.setFillStyle(0, 0);
          vis.badgeBg.setFillStyle(2830394, 0.85);
          vis.badgeText.setText(c.liaisonTimer > 0 ? "LIAISON" : "OPEN");
        }
      }
    }
    syncStations() {
      const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase * 6);
      for (const st of this.sim.stations) {
        const vis = this.stationVisuals.get(st.id);
        if (!vis) continue;
        vis.tent.setVisible(st.tentTimer > 0);
        const ratio = Math.min(1, st.passengers / st.maxCapacity);
        vis.barFill.width = Math.max(2, Math.round(70 * ratio));
        if (ratio >= 0.8) {
          vis.barFill.setFillStyle(10893874, 1);
          vis.alertRing.setStrokeStyle(3, 10893874, 0.45 + 0.5 * pulse);
          vis.alertRing.setFillStyle(10893874, 0.12 + 0.08 * pulse);
        } else if (ratio >= 0.55) {
          vis.barFill.setFillStyle(12749368, 1);
          vis.alertRing.setStrokeStyle(2, 12749368, 0.45);
          vis.alertRing.setFillStyle(12749368, 0.06);
        } else {
          vis.barFill.setFillStyle(5205848, 1);
          vis.alertRing.setStrokeStyle(0, 0, 0);
          vis.alertRing.setFillStyle(0, 0);
        }
        const pax = Math.floor(st.passengers);
        vis.countText.setText(st.tentTimer > 0 ? `${pax}/${st.maxCapacity} \u2605` : `${pax}/${st.maxCapacity}`);
      }
    }
    syncTrains() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const tr of this.sim.trains) {
        activeIds.add(tr.id);
        let sp = this.trainSprites.get(tr.id);
        if (!sp) {
          sp = this.add.image(tr.x, tr.y, "train_locomotive").setDisplaySize(54, 15).setDepth(12);
          this.trainSprites.set(tr.id, sp);
        }
        sp.setPosition(tr.x, tr.y);
        sp.setRotation(tr.angle + Math.PI);
        if (tr.state === "inspecting") {
          sp.setTint(15783336);
        } else {
          sp.clearTint();
        }
      }
      for (const [id, sp] of this.trainSprites.entries()) {
        if (!activeIds.has(id)) {
          sp.destroy();
          this.trainSprites.delete(id);
        }
      }
    }
    updateFloatingNotes(dt) {
      for (let i = this.floatingItems.length - 1; i >= 0; i--) {
        const item = this.floatingItems[i];
        item.age += dt;
        item.text.setY(item.startY - item.age * 24);
        item.text.setAlpha(Math.max(0, 1 - item.age / 1.45));
        if (item.age >= 1.45) {
          item.text.destroy();
          this.floatingItems.splice(i, 1);
        }
      }
    }
    // --- Vector cartography helpers ---
    strokePolyline(g, pts) {
      if (pts.length < 2) return;
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        g.lineTo(pts[i].x, pts[i].y);
      }
      g.strokePath();
    }
    drawDashedPolyline(g, pts, dashLen, gapLen, width, color, alpha) {
      g.lineStyle(width, color, alpha);
      let draw = true;
      let remain = dashLen;
      for (let i = 0; i < pts.length - 1; i++) {
        let x0 = pts[i].x;
        let y0 = pts[i].y;
        const x1 = pts[i + 1].x;
        const y1 = pts[i + 1].y;
        let segLen = Math.hypot(x1 - x0, y1 - y0);
        if (segLen < 1e-3) continue;
        const ux = (x1 - x0) / segLen;
        const uy = (y1 - y0) / segLen;
        while (segLen > 0) {
          const step = Math.min(segLen, remain);
          const nx = x0 + ux * step;
          const ny = y0 + uy * step;
          if (draw) {
            g.lineBetween(x0, y0, nx, ny);
          }
          x0 = nx;
          y0 = ny;
          segLen -= step;
          remain -= step;
          if (remain <= 1e-3) {
            draw = !draw;
            remain = draw ? dashLen : gapLen;
          }
        }
      }
    }
    drawSleepers(g, pts, spacing, halfWidth) {
      g.lineStyle(1.4, 6050630, 0.7);
      let distAcc = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        if (len < 1e-3) continue;
        const nx = -dy / len;
        const ny = dx / len;
        let d = spacing - distAcc;
        while (d <= len) {
          const px = a.x + dx / len * d;
          const py = a.y + dy / len * d;
          g.lineBetween(px - nx * halfWidth, py - ny * halfWidth, px + nx * halfWidth, py + ny * halfWidth);
          d += spacing;
        }
        distAcc = (distAcc + len) % spacing;
      }
    }
    drawFlowPulses(g, pts, offset, spacing, color, width) {
      g.lineStyle(width, color, 0.72);
      const pulseLen = 11;
      let total = 0;
      const shift = (offset % spacing + spacing) % spacing;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        if (len < 1e-3) continue;
        const ux = dx / len;
        const uy = dy / len;
        let pos = spacing - ((total - shift) % spacing + spacing) % spacing;
        if (pos >= spacing) pos -= spacing;
        while (pos < len) {
          const end = Math.min(len, pos + pulseLen);
          g.lineBetween(a.x + ux * pos, a.y + uy * pos, a.x + ux * end, a.y + uy * end);
          pos += spacing;
        }
        total += len;
      }
    }
  };

  // src/sim/Simulation.ts
  var TOTAL_DAYS = 5;
  var SECONDS_PER_DAY = 34;
  var MAX_TRAINS = 5;
  var MAX_TENTS = 3;
  var MAX_LIAISONS = 2;
  var TREATY_COST = 45;
  var TREATY_DURATION = 20;
  var CorridorSimulation = class {
    screen = "title";
    tool = "dispatch";
    paused = false;
    speedMultiplier = 1;
    elapsed = 0;
    // total seconds in shift
    day = 1;
    stability = 85;
    score = 0;
    passengersCleared = 0;
    goodwill = 60;
    advanceScheduleTimer = 0;
    jointCanalTimer = 0;
    stations = [];
    junctions = [];
    customs = [];
    headworks;
    trains = [];
    bulletin;
    nextTrainId = 1;
    events = [];
    callbacks;
    ambientTimer = 0;
    alertCooldown = 0;
    constructor(callbacks = {}) {
      this.callbacks = callbacks;
      this.headworks = this.createInitialHeadworks();
      this.bulletin = {
        tag: "DISPATCH",
        text: "Select any station to dispatch an express train across the 1947 boundary.",
        tone: "info",
        timer: 10
      };
      this.resetWorld("title");
    }
    createInitialHeadworks() {
      return {
        x: HEADWORKS_POS.x,
        y: HEADWORKS_POS.y,
        westRatio: 0.5,
        inflowRate: 1,
        droughtTimer: 0,
        disputeSide: null,
        disputeTimer: 0,
        liaisonTimer: 0,
        westWater: 74,
        eastWater: 74
      };
    }
    resetWorld(targetScreen = "playing") {
      this.screen = targetScreen;
      this.tool = "dispatch";
      this.paused = false;
      this.speedMultiplier = 1;
      this.elapsed = 0;
      this.day = 1;
      this.stability = 85;
      this.score = 0;
      this.passengersCleared = 0;
      this.goodwill = 60;
      this.advanceScheduleTimer = 0;
      this.jointCanalTimer = 0;
      this.trains = [];
      this.ambientTimer = 0;
      this.alertCooldown = 0;
      this.stations = STATIONS.map((cfg, idx) => ({
        id: cfg.id,
        name: cfg.name,
        side: cfg.side,
        x: cfg.x,
        y: cfg.y,
        passengers: targetScreen === "playing" ? 18 + idx % 3 * 8 : 24,
        maxCapacity: 100,
        tentTimer: 0,
        dispatchedRecently: 0
      }));
      this.junctions = JUNCTIONS.map((cfg) => ({
        id: cfg.id,
        name: cfg.name,
        side: cfg.side,
        x: cfg.x,
        y: cfg.y,
        route: cfg.side === "west" ? "north_customs" : "south_customs"
      }));
      this.customs = CUSTOMS_POSTS.map((cfg) => ({
        id: cfg.id,
        name: cfg.name,
        x: cfg.x,
        y: cfg.y,
        delayTimer: 0,
        liaisonTimer: 0,
        queueCount: 0
      }));
      this.headworks = this.createInitialHeadworks();
      this.bulletin = {
        tag: "DAY 1",
        text: "August 15, 1947 \u2014 Click stations to dispatch trains; balance Verana Headworks water.",
        tone: "info",
        timer: 14
      };
      this.buildSchedule();
      if (targetScreen === "title") {
        this.spawnTrain("westgate", "north_customs", true);
        this.spawnTrain("marlow", "south_customs", true);
      }
    }
    startNewShift() {
      this.resetWorld("playing");
    }
    get availableTrains() {
      return Math.max(0, MAX_TRAINS - this.trains.length);
    }
    get availableTents() {
      const deployed = this.stations.filter((s) => s.tentTimer > 0).length;
      return Math.max(0, MAX_TENTS - deployed);
    }
    get availableLiaisons() {
      const onCustoms = this.customs.filter((c) => c.liaisonTimer > 0).length;
      const onDam = this.headworks.liaisonTimer > 0 ? 1 : 0;
      return Math.max(0, MAX_LIAISONS - onCustoms - onDam);
    }
    getStation(id) {
      const st = this.stations.find((s) => s.id === id);
      if (!st) throw new Error(`Unknown station ${id}`);
      return st;
    }
    getJunction(id) {
      const j = this.junctions.find((x) => x.id === id);
      if (!j) throw new Error(`Unknown junction ${id}`);
      return j;
    }
    getCustoms(id) {
      const c = this.customs.find((x) => x.id === id);
      if (!c) throw new Error(`Unknown customs ${id}`);
      return c;
    }
    setTool(tool) {
      this.tool = tool;
      this.callbacks.onSfx?.("click");
    }
    togglePause() {
      if (this.screen !== "playing") return;
      this.paused = !this.paused;
      this.callbacks.onSfx?.("click");
    }
    toggleSpeed() {
      if (this.screen !== "playing") return;
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.callbacks.onSfx?.("click");
    }
    setBulletin(tag, text, tone, duration = 9) {
      this.bulletin = { tag, text, tone, timer: duration };
    }
    buildSchedule() {
      this.events = [
        {
          time: 22,
          fired: false,
          trigger: () => {
            const nc = this.getCustoms("north_customs");
            nc.delayTimer = 24;
            this.setBulletin(
              "CUSTOMS DELAY",
              "North Crossing paperwork backlog! Click Junctions to divert South or assign a Liaison.",
              "warn",
              12
            );
            this.callbacks.onSfx?.("alert");
          }
        },
        {
          time: SECONDS_PER_DAY * 1 + 4,
          fired: false,
          trigger: () => {
            this.setBulletin(
              "DAY 2",
              "Aug 16 \u2014 Cross-border passenger volume rising. Pitch Support Tents at busy depots.",
              "info",
              10
            );
          }
        },
        {
          time: SECONDS_PER_DAY * 1 + 18,
          fired: false,
          trigger: () => {
            this.headworks.disputeSide = "east";
            this.headworks.disputeTimer = 24;
            this.setBulletin(
              "CANAL DISPUTE",
              "East Republic requests higher irrigation flow! Shift Sluice E+ or deploy Liaison to Headworks.",
              "warn",
              12
            );
            this.callbacks.onSfx?.("alert");
          }
        },
        {
          time: SECONDS_PER_DAY * 2 + 4,
          fired: false,
          trigger: () => {
            this.headworks.droughtTimer = 28;
            this.setBulletin(
              "DROUGHT ALERT",
              "Day 3: Late-summer Verana River drop! Balance sluice gates or enact Joint Canal Treaty.",
              "warn",
              12
            );
            this.callbacks.onSfx?.("alert");
          }
        },
        {
          time: SECONDS_PER_DAY * 2 + 24,
          fired: false,
          trigger: () => {
            const sc = this.getCustoms("south_customs");
            sc.delayTimer = 24;
            this.setBulletin(
              "BORDER BACKLOG",
              "South Crossing inspection delay! Divert via Junctions or enact Advance Schedule.",
              "warn",
              11
            );
            this.callbacks.onSfx?.("alert");
          }
        },
        {
          time: SECONDS_PER_DAY * 3 + 5,
          fired: false,
          trigger: () => {
            this.getStation("bracken").passengers = Math.min(92, this.getStation("bracken").passengers + 28);
            this.getStation("kestrel").passengers = Math.min(92, this.getStation("kestrel").passengers + 28);
            this.setBulletin(
              "DAY 4 SURGE",
              "Aug 18 \u2014 Heavy transit surge at Bracken & Kestrel! Pitch Support Tents and keep trains moving.",
              "warn",
              12
            );
            this.callbacks.onSfx?.("alert");
          }
        },
        {
          time: SECONDS_PER_DAY * 3 + 22,
          fired: false,
          trigger: () => {
            this.headworks.disputeSide = "west";
            this.headworks.disputeTimer = 22;
            this.setBulletin(
              "CANAL DISPUTE",
              "West Dominion irrigation demand spike! Shift Sluice W+ or sign Joint Canal Treaty.",
              "warn",
              11
            );
            this.callbacks.onSfx?.("alert");
          }
        },
        {
          time: SECONDS_PER_DAY * 4 + 4,
          fired: false,
          trigger: () => {
            this.headworks.droughtTimer = 22;
            this.getCustoms("north_customs").delayTimer = 20;
            this.setBulletin(
              "DAY 5 FINAL SHIFT",
              "Aug 19 \u2014 Final transition day! Manage North Crossing delay and low river flow to complete handover.",
              "warn",
              13
            );
            this.callbacks.onSfx?.("alert");
          }
        }
      ];
    }
    handleStationClick(id) {
      if (this.screen !== "playing") return false;
      if (this.tool === "tent") {
        return this.deployTent(id);
      }
      return this.dispatchStation(id);
    }
    dispatchStation(id) {
      if (this.screen !== "playing") return false;
      const st = this.getStation(id);
      if (this.availableTrains <= 0) {
        this.callbacks.onFloat?.(st.x, st.y - 26, "No Trains Available", "#A63A32");
        this.callbacks.onSfx?.("alert");
        return false;
      }
      if (st.passengers < 4) {
        this.callbacks.onFloat?.(st.x, st.y - 26, "Platform Clear", "#59606D");
        return false;
      }
      const jct = this.getJunction(st.side === "west" ? "west_jct" : "east_jct");
      this.spawnTrain(id, jct.route, false);
      this.callbacks.onSfx?.("whistle");
      return true;
    }
    spawnTrain(originId, crossingId, ambient) {
      const st = this.getStation(originId);
      const cfg = getStationConfig(originId);
      const boardCount = ambient ? 25 : Math.min(34, Math.floor(st.passengers));
      if (!ambient) {
        st.passengers = Math.max(0, st.passengers - boardCount);
        st.dispatchedRecently = 0.8;
        this.callbacks.onFloat?.(st.x, st.y - 54, `Express -${boardCount}`, "#2B303A");
      }
      const { waypoints, crossingIndex } = buildTrainRoute(originId, cfg.targetStationId, crossingId);
      const segmentLengths = [];
      let totalLength = 0;
      let crossingDistance = 0;
      for (let i = 0; i < waypoints.length - 1; i++) {
        const dx = waypoints[i + 1].x - waypoints[i].x;
        const dy = waypoints[i + 1].y - waypoints[i].y;
        const len = Math.hypot(dx, dy);
        segmentLengths.push(len);
        totalLength += len;
        if (i + 1 === crossingIndex) {
          crossingDistance = totalLength;
        }
      }
      const p0 = waypoints[0];
      const p1 = waypoints[1] ?? p0;
      this.trains.push({
        id: this.nextTrainId++,
        originId,
        destId: cfg.targetStationId,
        side: cfg.side,
        crossingId,
        waypoints,
        segmentLengths,
        totalLength,
        distance: 0,
        crossingDistance,
        state: "enroute_to_border",
        inspectRemaining: 0,
        passengers: boardCount,
        x: p0.x,
        y: p0.y,
        angle: Math.atan2(p1.y - p0.y, p1.x - p0.x)
      });
    }
    deployTent(id) {
      if (this.screen !== "playing") return false;
      const st = this.getStation(id);
      if (st.tentTimer > 0) {
        st.tentTimer = 0;
        st.maxCapacity = 100;
        this.callbacks.onFloat?.(st.x, st.y - 28, "Tent Packed", "#59606D");
        this.callbacks.onSfx?.("click");
        return true;
      }
      if (this.availableTents <= 0) {
        this.callbacks.onFloat?.(st.x, st.y - 28, "No Tents Free", "#A63A32");
        this.callbacks.onSfx?.("alert");
        return false;
      }
      st.tentTimer = 34;
      st.maxCapacity = 175;
      this.callbacks.onFloat?.(st.x, st.y - 28, "Support Tent Ready", "#4F6F58");
      this.callbacks.onSfx?.("deploy");
      this.tool = "dispatch";
      return true;
    }
    toggleJunction(id) {
      if (this.screen !== "playing") return;
      const j = this.getJunction(id);
      j.route = j.route === "north_customs" ? "south_customs" : "north_customs";
      const label = j.route === "north_customs" ? "Route: North" : "Route: South";
      this.callbacks.onFloat?.(j.x, j.y - 24, label, "#2B303A");
      this.callbacks.onSfx?.("switch");
    }
    handleCustomsClick(id) {
      if (this.screen !== "playing") return false;
      const c = this.getCustoms(id);
      if (c.liaisonTimer > 0) {
        c.liaisonTimer = 0;
        this.callbacks.onFloat?.(c.x, c.y - 28, "Liaison Recalled", "#59606D");
        this.callbacks.onSfx?.("click");
        return true;
      }
      if (this.availableLiaisons <= 0) {
        this.callbacks.onFloat?.(c.x, c.y - 28, "No Liaison Free", "#A63A32");
        this.callbacks.onSfx?.("alert");
        return false;
      }
      c.liaisonTimer = 28;
      if (c.delayTimer > 0) {
        c.delayTimer = Math.max(0, c.delayTimer - 12);
      }
      this.callbacks.onFloat?.(c.x, c.y - 28, "Liaison Assigned", "#4F6F58");
      this.callbacks.onSfx?.("deploy");
      this.tool = "dispatch";
      return true;
    }
    handleHeadworksClick() {
      if (this.screen !== "playing") return false;
      if (this.tool === "liaison") {
        if (this.headworks.liaisonTimer > 0) {
          this.headworks.liaisonTimer = 0;
          this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, "Liaison Recalled", "#59606D");
          this.callbacks.onSfx?.("click");
          return true;
        }
        if (this.availableLiaisons <= 0) {
          this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, "No Liaison Free", "#A63A32");
          this.callbacks.onSfx?.("alert");
          return false;
        }
        this.headworks.liaisonTimer = 28;
        if (this.headworks.disputeTimer > 0) {
          this.headworks.disputeTimer = 0;
          this.headworks.disputeSide = null;
          this.setBulletin("DISPUTE MEDIATED", "Liaison team brokered interim sluice accord at Verana Headworks.", "good", 8);
        }
        this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, "Canal Liaison Active", "#2E6F95");
        this.callbacks.onSfx?.("deploy");
        this.tool = "dispatch";
        return true;
      }
      if (this.headworks.westWater + 6 < this.headworks.eastWater) {
        this.shiftSluice(0.1);
      } else if (this.headworks.eastWater + 6 < this.headworks.westWater) {
        this.shiftSluice(-0.1);
      } else {
        if (Math.abs(this.headworks.westRatio - 0.5) < 0.02) {
          this.shiftSluice(0.1);
        } else if (this.headworks.westRatio > 0.5) {
          this.headworks.westRatio = 0.4;
          this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, "Sluice: W40 / E60", "#2E6F95");
          this.callbacks.onSfx?.("sluice");
        } else {
          this.headworks.westRatio = 0.5;
          this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, "Sluice: W50 / E50", "#2E6F95");
          this.callbacks.onSfx?.("sluice");
        }
      }
      return true;
    }
    shiftSluice(deltaWest) {
      if (this.screen !== "playing") return;
      const next = Math.round(Math.max(0.3, Math.min(0.7, this.headworks.westRatio + deltaWest)) * 20) / 20;
      if (Math.abs(next - this.headworks.westRatio) < 1e-3) return;
      this.headworks.westRatio = next;
      const wPct = Math.round(next * 100);
      const ePct = 100 - wPct;
      this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, `Sluice W${wPct}/E${ePct}`, "#2E6F95");
      this.callbacks.onSfx?.("sluice");
    }
    enactTreaty(kind) {
      if (this.screen !== "playing") return false;
      if (this.goodwill < TREATY_COST) {
        this.callbacks.onSfx?.("alert");
        return false;
      }
      if (kind === "schedule") {
        if (this.advanceScheduleTimer > 2) return false;
        this.goodwill -= TREATY_COST;
        this.advanceScheduleTimer = TREATY_DURATION;
        for (const c of this.customs) {
          c.delayTimer = 0;
        }
        this.setBulletin(
          "TREATY SIGNED",
          "Advance Travel Schedule active (20s): Customs pre-cleared and express speed boosted.",
          "good",
          10
        );
        this.callbacks.onFloat?.(640, 395, "Advance Schedule Sealed", "#4F6F58");
        this.callbacks.onSfx?.("treaty");
        return true;
      } else {
        if (this.jointCanalTimer > 2) return false;
        this.goodwill -= TREATY_COST;
        this.jointCanalTimer = TREATY_DURATION;
        this.headworks.disputeTimer = 0;
        this.headworks.disputeSide = null;
        this.setBulletin(
          "TREATY SIGNED",
          "Joint Canal Agreement active (20s): Emergency reservoir flow released to both states.",
          "good",
          10
        );
        this.callbacks.onFloat?.(this.headworks.x, this.headworks.y - 28, "Joint Canal Accord", "#2E6F95");
        this.callbacks.onSfx?.("treaty");
        return true;
      }
    }
    step(rawDt) {
      const dt = Math.min(0.1, Math.max(0, rawDt));
      if (this.screen === "title") {
        this.stepAmbient(dt);
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      const simDt = dt * this.speedMultiplier;
      this.elapsed += simDt;
      this.day = Math.min(TOTAL_DAYS, Math.floor(this.elapsed / SECONDS_PER_DAY) + 1);
      if (this.alertCooldown > 0) this.alertCooldown -= simDt;
      if (this.bulletin.timer > 0) this.bulletin.timer -= simDt;
      for (const ev of this.events) {
        if (!ev.fired && this.elapsed >= ev.time) {
          ev.fired = true;
          ev.trigger();
        }
      }
      if (this.advanceScheduleTimer > 0) {
        this.advanceScheduleTimer = Math.max(0, this.advanceScheduleTimer - simDt);
      }
      if (this.jointCanalTimer > 0) {
        this.jointCanalTimer = Math.max(0, this.jointCanalTimer - simDt);
      }
      const dayScale = 1 + (this.day - 1) * 0.16;
      let overcrowdedStations = 0;
      for (const st of this.stations) {
        if (st.dispatchedRecently > 0) {
          st.dispatchedRecently = Math.max(0, st.dispatchedRecently - simDt);
        }
        if (st.tentTimer > 0) {
          st.tentTimer = Math.max(0, st.tentTimer - simDt);
          if (st.tentTimer <= 0) {
            st.maxCapacity = 100;
          }
        }
        const isCentral = st.id === "bracken" || st.id === "kestrel";
        const arrivalRate = (isCentral ? 2.55 : 1.85) * dayScale;
        st.passengers = Math.min(st.maxCapacity, st.passengers + arrivalRate * simDt);
        const loadRatio = st.passengers / st.maxCapacity;
        if (loadRatio >= 0.82) {
          overcrowdedStations++;
        }
      }
      for (const c of this.customs) {
        if (c.delayTimer > 0) c.delayTimer = Math.max(0, c.delayTimer - simDt);
        if (c.liaisonTimer > 0) c.liaisonTimer = Math.max(0, c.liaisonTimer - simDt);
        c.queueCount = 0;
      }
      const finishedTrainIds = /* @__PURE__ */ new Set();
      const speedFactor = this.advanceScheduleTimer > 0 ? 1.35 : 1;
      const baseTrainSpeed = 148 * speedFactor;
      for (const tr of this.trains) {
        const customs = this.getCustoms(tr.crossingId);
        if (tr.state === "enroute_to_border") {
          tr.distance += baseTrainSpeed * simDt;
          if (tr.distance >= tr.crossingDistance) {
            tr.distance = tr.crossingDistance;
            if (this.advanceScheduleTimer > 0) {
              tr.state = "enroute_to_dest";
            } else {
              tr.state = "inspecting";
              const baseInspect = customs.delayTimer > 0 ? 6.2 : 1.8;
              tr.inspectRemaining = baseInspect;
            }
          }
        } else if (tr.state === "inspecting") {
          customs.queueCount++;
          const clearSpeed = this.advanceScheduleTimer > 0 ? 8 : customs.liaisonTimer > 0 ? 2.8 : 1;
          tr.inspectRemaining -= simDt * clearSpeed;
          if (tr.inspectRemaining <= 0) {
            tr.state = "enroute_to_dest";
          }
        } else {
          tr.distance += baseTrainSpeed * simDt;
          if (tr.distance >= tr.totalLength) {
            finishedTrainIds.add(tr.id);
            this.onTrainArrived(tr);
          }
        }
        this.updateTrainPose(tr);
      }
      if (finishedTrainIds.size > 0) {
        this.trains = this.trains.filter((t) => !finishedTrainIds.has(t.id));
      }
      const hw = this.headworks;
      if (hw.droughtTimer > 0) hw.droughtTimer = Math.max(0, hw.droughtTimer - simDt);
      if (hw.disputeTimer > 0) {
        hw.disputeTimer = Math.max(0, hw.disputeTimer - simDt);
        if (hw.disputeTimer <= 0) hw.disputeSide = null;
      }
      if (hw.liaisonTimer > 0) hw.liaisonTimer = Math.max(0, hw.liaisonTimer - simDt);
      hw.inflowRate = hw.droughtTimer > 0 ? 0.62 : 1;
      const liaisonBonus = hw.liaisonTimer > 0 ? 1.32 : 1;
      const treatyBonus = this.jointCanalTimer > 0 ? 11.5 : 0;
      const totalInflow = 8.4 * hw.inflowRate * liaisonBonus;
      const westIn = totalInflow * hw.westRatio + treatyBonus * 0.5;
      const eastIn = totalInflow * (1 - hw.westRatio) + treatyBonus * 0.5;
      const baseDemand = 3.85 + (this.day - 1) * 0.12;
      const westDemand = baseDemand + (hw.disputeSide === "west" ? 2.1 : 0);
      const eastDemand = baseDemand + (hw.disputeSide === "east" ? 2.1 : 0);
      hw.westWater = Math.max(0, Math.min(100, hw.westWater + (westIn - westDemand) * simDt));
      hw.eastWater = Math.max(0, Math.min(100, hw.eastWater + (eastIn - eastDemand) * simDt));
      if (hw.westWater >= 40 && hw.eastWater >= 40) {
        this.goodwill = Math.min(100, this.goodwill + 1.15 * simDt);
      }
      let stabilityDelta = 0.25;
      if (overcrowdedStations > 0) {
        stabilityDelta -= overcrowdedStations * 1.15;
      }
      for (const c of this.customs) {
        if (c.queueCount >= 2) {
          stabilityDelta -= 1.25;
        }
      }
      if (hw.westWater < 25) stabilityDelta -= 1.65;
      if (hw.eastWater < 25) stabilityDelta -= 1.65;
      if (hw.westWater < 8) stabilityDelta -= 2.2;
      if (hw.eastWater < 8) stabilityDelta -= 2.2;
      this.stability = Math.max(0, Math.min(100, this.stability + stabilityDelta * simDt));
      if (stabilityDelta < -1 && this.alertCooldown <= 0) {
        this.alertCooldown = 9;
        if (hw.westWater < 25 || hw.eastWater < 25) {
          this.setBulletin(
            "LOW WATER",
            `${hw.westWater < 25 ? "West Dominion" : "East Republic"} canal reserves critical! Adjust Sluice Gate.`,
            "warn",
            8
          );
          this.callbacks.onSfx?.("alert");
        } else if (overcrowdedStations > 0) {
          this.setBulletin(
            "CROWDED DEPOT",
            "Station platforms nearing capacity! Dispatch Express Trains or pitch a Support Tent.",
            "warn",
            8
          );
          this.callbacks.onSfx?.("alert");
        }
      }
      if (this.stability <= 0) {
        this.screen = "gameover";
        this.callbacks.onShiftEnd?.(false);
      } else if (this.elapsed >= TOTAL_DAYS * SECONDS_PER_DAY) {
        this.screen = "victory";
        this.score += Math.round(this.stability * 15);
        this.callbacks.onShiftEnd?.(true);
      }
    }
    onTrainArrived(tr) {
      const dest = this.getStation(tr.destId);
      this.passengersCleared += tr.passengers;
      this.score += tr.passengers * 10;
      this.goodwill = Math.min(100, this.goodwill + 7);
      this.stability = Math.min(100, this.stability + 1.4);
      this.callbacks.onFloat?.(dest.x, dest.y - 54, `+${tr.passengers} Cleared`, "#4F6F58");
      this.callbacks.onSfx?.("arrival");
    }
    stepAmbient(dt) {
      this.ambientTimer += dt;
      const finished = /* @__PURE__ */ new Set();
      for (const tr of this.trains) {
        tr.distance += 105 * dt;
        if (tr.distance >= tr.totalLength) {
          finished.add(tr.id);
        } else {
          this.updateTrainPose(tr);
        }
      }
      if (finished.size > 0) {
        this.trains = this.trains.filter((t) => !finished.has(t.id));
      }
      if (this.trains.length < 2 && this.ambientTimer > 1.8) {
        this.ambientTimer = 0;
        const picks = [
          ["westgate", "north_customs"],
          ["bracken", "south_customs"],
          ["valenford", "north_customs"],
          ["marlow", "south_customs"]
        ];
        const pick = picks[this.nextTrainId % picks.length];
        this.spawnTrain(pick[0], pick[1], true);
      }
    }
    updateTrainPose(tr) {
      let remaining = Math.max(0, Math.min(tr.totalLength, tr.distance));
      for (let i = 0; i < tr.segmentLengths.length; i++) {
        const segLen = tr.segmentLengths[i];
        if (remaining <= segLen || i === tr.segmentLengths.length - 1) {
          const t = segLen > 1e-4 ? remaining / segLen : 0;
          const a = tr.waypoints[i];
          const b = tr.waypoints[i + 1];
          tr.x = a.x + (b.x - a.x) * t;
          tr.y = a.y + (b.y - a.y) * t;
          tr.angle = Math.atan2(b.y - a.y, b.x - a.x);
          return;
        }
        remaining -= segLen;
      }
    }
    getClockLabel() {
      const dayProgress = this.elapsed % SECONDS_PER_DAY / SECONDS_PER_DAY;
      const totalMinutes = Math.floor(dayProgress * 12 * 60);
      const hour = 8 + Math.floor(totalMinutes / 60);
      const min = Math.floor(totalMinutes % 60 / 10) * 10;
      const hh = String(Math.min(20, hour)).padStart(2, "0");
      const mm = String(min).padStart(2, "0");
      return `DAY ${this.day}/${TOTAL_DAYS} \xB7 ${hh}:${mm}`;
    }
  };

  // src/ui/HudController.ts
  function byId(id) {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element: #${id}`);
    return el;
  }
  var HudController = class {
    sim;
    audio;
    onStart;
    onRestart;
    topBar = byId("top-bar");
    bottomBar = byId("bottom-bar");
    bulletinWrap = byId("bulletin-wrap");
    bulletinEl = byId("bulletin");
    bulletinTag = byId("bulletin-tag");
    bulletinText = byId("bulletin-text");
    hudTrains = byId("hud-trains");
    hudWaterW = byId("hud-water-w");
    hudWaterE = byId("hud-water-e");
    barWaterW = byId("bar-water-w");
    barWaterE = byId("bar-water-e");
    hudTents = byId("hud-tents");
    hudLiaisons = byId("hud-liaisons");
    hudStability = byId("hud-stability");
    barStability = byId("bar-stability");
    hudCleared = byId("hud-cleared");
    hudClock = byId("hud-clock");
    btnSpeed = byId("btn-speed");
    btnPause = byId("btn-pause");
    btnHelp = byId("btn-help");
    btnMute = byId("btn-mute");
    toolDispatch = byId("tool-dispatch");
    toolTent = byId("tool-tent");
    toolLiaison = byId("tool-liaison");
    badgeTrains = byId("badge-trains");
    badgeTents = byId("badge-tents");
    badgeLiaisons = byId("badge-liaisons");
    sluiceWest = byId("sluice-west");
    sluiceEast = byId("sluice-east");
    sluiceReadout = byId("sluice-readout");
    hudGoodwill = byId("hud-goodwill");
    treatySchedule = byId("treaty-schedule");
    treatyCanal = byId("treaty-canal");
    tooltipEl = byId("map-tooltip");
    titleModal = byId("title-modal");
    titleBest = byId("title-best");
    btnStart = byId("btn-start");
    helpModal = byId("help-modal");
    btnHelpClose = byId("btn-help-close");
    summaryModal = byId("summary-modal");
    summaryKicker = byId("summary-kicker");
    summaryHeading = byId("summary-heading");
    summaryDesc = byId("summary-desc");
    sumPassengers = byId("sum-passengers");
    sumStability = byId("sum-stability");
    sumScore = byId("sum-score");
    sumBest = byId("sum-best");
    sumDays = byId("sum-days");
    btnRestart = byId("btn-restart");
    wasPausedBeforeHelp = false;
    constructor(sim, audio, onStart, onRestart) {
      this.sim = sim;
      this.audio = audio;
      this.onStart = onStart;
      this.onRestart = onRestart;
      if (window.matchMedia?.("(pointer: coarse)").matches) {
        const copyEl = document.getElementById("copy-dispatch");
        if (copyEl) copyEl.textContent = "Tap any station";
      }
      this.bindEvents();
      this.sync();
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.onStart();
        this.sync();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.onRestart();
        this.sync();
      });
      this.btnSpeed.addEventListener("click", () => {
        this.sim.toggleSpeed();
        this.sync();
      });
      this.btnPause.addEventListener("click", () => {
        this.sim.togglePause();
        this.sync();
      });
      this.btnHelp.addEventListener("click", () => {
        if (this.sim.screen !== "playing") return;
        this.wasPausedBeforeHelp = this.sim.paused;
        this.sim.paused = true;
        this.helpModal.classList.remove("hud-hidden");
        this.audio.play("click");
        this.sync();
      });
      this.btnHelpClose.addEventListener("click", () => {
        this.helpModal.classList.add("hud-hidden");
        this.sim.paused = this.wasPausedBeforeHelp;
        this.audio.play("click");
        this.sync();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.sync();
      });
      this.toolDispatch.addEventListener("click", () => {
        this.sim.setTool("dispatch");
        this.sync();
      });
      this.toolTent.addEventListener("click", () => {
        this.sim.setTool("tent");
        this.sync();
      });
      this.toolLiaison.addEventListener("click", () => {
        this.sim.setTool("liaison");
        this.sync();
      });
      this.sluiceWest.addEventListener("click", () => {
        this.sim.shiftSluice(0.1);
        this.sync();
      });
      this.sluiceEast.addEventListener("click", () => {
        this.sim.shiftSluice(-0.1);
        this.sync();
      });
      this.treatySchedule.addEventListener("click", () => {
        this.sim.enactTreaty("schedule");
        this.sync();
      });
      this.treatyCanal.addEventListener("click", () => {
        this.sim.enactTreaty("canal");
        this.sync();
      });
    }
    setRecord(record) {
      this.titleBest.textContent = `Best Score: ${record.bestScore} \xB7 Shifts Cleared: ${record.shiftsCompleted}`;
    }
    showSummary(victory, record) {
      this.summaryKicker.textContent = victory ? "August 19, 1947 \xB7 Handover Complete" : "Corridor Disruption \xB7 Shift Halted";
      this.summaryHeading.textContent = victory ? "Transition Stabilized" : "Regional Gridlock";
      this.summaryDesc.textContent = victory ? "Express passenger corridors and Verana River irrigation canals remained operational throughout the five-day boundary transition." : "Sustained transit congestion or dry irrigation canals eroded public trust. Rebalance sluice gates and border routing on your next shift.";
      this.sumPassengers.textContent = String(this.sim.passengersCleared);
      this.sumStability.textContent = `${Math.round(this.sim.stability)}%`;
      this.sumScore.textContent = String(this.sim.score);
      this.sumBest.textContent = String(record.bestScore);
      this.sumDays.textContent = `Days Completed: ${victory ? TOTAL_DAYS : this.sim.day} / ${TOTAL_DAYS}`;
      this.summaryModal.classList.remove("hud-hidden");
      this.sync();
    }
    setTooltip(info) {
      if (!info || this.sim.screen !== "playing") {
        this.tooltipEl.style.display = "none";
        return;
      }
      this.tooltipEl.innerHTML = `<strong>${info.title}</strong>${info.body}`;
      this.tooltipEl.style.display = "block";
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = this.tooltipEl.getBoundingClientRect();
      const x = Math.min(vw - rect.width - 12, Math.max(12, info.screenX + 14));
      const y = Math.min(vh - rect.height - 12, Math.max(12, info.screenY - rect.height - 14));
      this.tooltipEl.style.left = `${x}px`;
      this.tooltipEl.style.top = `${y}px`;
    }
    sync() {
      const isPlaying = this.sim.screen === "playing";
      const isTitle = this.sim.screen === "title";
      this.titleModal.classList.toggle("hud-hidden", !isTitle);
      this.topBar.classList.toggle("hud-hidden", !isPlaying);
      this.bottomBar.classList.toggle("hud-hidden", !isPlaying);
      this.bulletinWrap.classList.toggle("hud-hidden", !isPlaying);
      if (isPlaying || isTitle) {
        this.summaryModal.classList.add("hud-hidden");
      }
      if (!isPlaying) return;
      this.hudTrains.textContent = `${this.sim.availableTrains}/${MAX_TRAINS}`;
      this.hudTents.textContent = `${this.sim.availableTents}/${MAX_TENTS}`;
      this.hudLiaisons.textContent = `${this.sim.availableLiaisons}/${MAX_LIAISONS}`;
      this.hudCleared.textContent = String(this.sim.passengersCleared);
      this.hudClock.textContent = this.sim.getClockLabel();
      const wWater = Math.round(this.sim.headworks.westWater);
      const eWater = Math.round(this.sim.headworks.eastWater);
      this.hudWaterW.textContent = `${wWater}%`;
      this.hudWaterE.textContent = `${eWater}%`;
      this.barWaterW.style.width = `${wWater}%`;
      this.barWaterE.style.width = `${eWater}%`;
      this.barWaterW.classList.toggle("low", wWater < 28);
      this.barWaterE.classList.toggle("low", eWater < 28);
      const stab = Math.round(this.sim.stability);
      this.hudStability.textContent = `${stab}%`;
      this.barStability.style.width = `${stab}%`;
      this.barStability.classList.toggle("warn", stab < 55 && stab >= 30);
      this.barStability.classList.toggle("crit", stab < 30);
      this.btnSpeed.textContent = `${this.sim.speedMultiplier}x`;
      this.btnSpeed.classList.toggle("active", this.sim.speedMultiplier === 2);
      this.btnPause.textContent = this.sim.paused ? "\u25B6" : "II";
      this.btnPause.classList.toggle("active", this.sim.paused);
      this.btnMute.textContent = this.audio.isMuted() ? "MUTE" : "SFX";
      this.btnMute.classList.toggle("active", this.audio.isMuted());
      this.bulletinTag.textContent = this.sim.bulletin.tag;
      this.bulletinText.textContent = this.sim.bulletin.text;
      this.bulletinEl.className = `bulletin ${this.sim.bulletin.tone}`;
      this.toolDispatch.classList.toggle("active", this.sim.tool === "dispatch");
      this.toolTent.classList.toggle("active", this.sim.tool === "tent");
      this.toolLiaison.classList.toggle("active", this.sim.tool === "liaison");
      this.badgeTrains.textContent = String(this.sim.availableTrains);
      this.badgeTents.textContent = String(this.sim.availableTents);
      this.badgeLiaisons.textContent = String(this.sim.availableLiaisons);
      const wPct = Math.round(this.sim.headworks.westRatio * 100);
      this.sluiceReadout.textContent = `W${wPct} / E${100 - wPct}`;
      const gw = Math.floor(this.sim.goodwill);
      this.hudGoodwill.textContent = `DIPLOMACY ${gw}`;
      if (this.sim.advanceScheduleTimer > 0) {
        this.treatySchedule.className = "tool-btn treaty active-treaty";
        this.treatySchedule.disabled = false;
        this.treatySchedule.innerHTML = `Schedule Active <span class="badge-num">${Math.ceil(this.sim.advanceScheduleTimer)}s</span>`;
      } else {
        const can = gw >= TREATY_COST;
        this.treatySchedule.className = `tool-btn treaty ${can ? "ready" : ""}`;
        this.treatySchedule.disabled = !can;
        this.treatySchedule.innerHTML = `Advance Schedule <span class="badge-num">${TREATY_COST}</span>`;
      }
      if (this.sim.jointCanalTimer > 0) {
        this.treatyCanal.className = "tool-btn treaty active-treaty";
        this.treatyCanal.disabled = false;
        this.treatyCanal.innerHTML = `Canal Accord <span class="badge-num">${Math.ceil(this.sim.jointCanalTimer)}s</span>`;
      } else {
        const can = gw >= TREATY_COST;
        this.treatyCanal.className = `tool-btn treaty ${can ? "ready" : ""}`;
        this.treatyCanal.disabled = !can;
        this.treatyCanal.innerHTML = `Joint Canal Treaty <span class="badge-num">${TREATY_COST}</span>`;
      }
    }
  };

  // src/main.ts
  var SAVE_KEY = "corridor1947_record";
  var DEFAULT_RECORD = { bestScore: 0, shiftsCompleted: 0 };
  async function boot() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new CorridorAudio();
    void audio.preload();
    let record = { ...DEFAULT_RECORD };
    try {
      const loaded = await loadState(SAVE_KEY, DEFAULT_RECORD);
      record = {
        bestScore: Number.isFinite(loaded?.bestScore) ? loaded.bestScore : 0,
        shiftsCompleted: Number.isFinite(loaded?.shiftsCompleted) ? loaded.shiftsCompleted : 0
      };
    } catch {
      record = { ...DEFAULT_RECORD };
    }
    let sceneRef = null;
    let hudRef = null;
    const sim = new CorridorSimulation({
      onSfx: (name) => audio.play(name),
      onFloat: (x, y, text, color) => {
        sceneRef?.spawnFloatingNote(x, y, text, color);
      },
      onShiftEnd: (victory) => {
        const nextRecord = {
          bestScore: Math.max(record.bestScore, sim.score),
          shiftsCompleted: record.shiftsCompleted + (victory ? 1 : 0)
        };
        record = nextRecord;
        void saveState(SAVE_KEY, record);
        hudRef?.setRecord(record);
        hudRef?.showSummary(victory, record);
        if (victory) {
          audio.play("treaty");
        } else {
          audio.play("alert");
        }
      }
    });
    const scene = new CorridorScene();
    sceneRef = scene;
    const hud = new HudController(
      sim,
      audio,
      () => {
        sim.startNewShift();
        hud.sync();
      },
      () => {
        sim.startNewShift();
        hud.sync();
      }
    );
    hudRef = hud;
    hud.setRecord(record);
    scene.configure(
      sim,
      (info) => hud.setTooltip(info),
      () => hud.sync()
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      backgroundColor: "#F4EFE6",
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
    window.setInterval(() => {
      hud.sync();
    }, 100);
    window.addEventListener("keydown", (e) => {
      if (sim.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        audio.unlockAndStartBgm();
        sim.startNewShift();
        hud.sync();
        return;
      }
      if (sim.screen !== "playing") return;
      const k = e.key.toLowerCase();
      if (k === "1") {
        sim.setTool("dispatch");
        hud.sync();
      } else if (k === "2") {
        sim.setTool("tent");
        hud.sync();
      } else if (k === "3") {
        sim.setTool("liaison");
        hud.sync();
      } else if (k === "q") {
        sim.shiftSluice(0.1);
        hud.sync();
      } else if (k === "e") {
        sim.shiftSluice(-0.1);
        hud.sync();
      } else if (k === "a") {
        sim.enactTreaty("schedule");
        hud.sync();
      } else if (k === "s") {
        sim.enactTreaty("canal");
        hud.sync();
      } else if (k === " ") {
        e.preventDefault();
        sim.togglePause();
        hud.sync();
      } else if (k === "f") {
        sim.toggleSpeed();
        hud.sync();
      } else if (k === "m") {
        audio.toggleMute();
        hud.sync();
      }
    });
    const handle = {
      get state() {
        return {
          screen: sim.screen,
          score: sim.score,
          lives: Math.ceil(sim.stability / 20),
          day: sim.day,
          stability: Math.round(sim.stability),
          passengersCleared: sim.passengersCleared,
          availableTrains: sim.availableTrains,
          westWater: Math.round(sim.headworks.westWater),
          eastWater: Math.round(sim.headworks.eastWater),
          player: {
            tool: sim.tool,
            goodwill: Math.round(sim.goodwill)
          }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const stepDt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(stepDt);
        }
        hud.sync();
      },
      pause() {
        sim.paused = true;
        hud.sync();
      },
      resume() {
        sim.paused = false;
        hud.sync();
      },
      start() {
        sim.startNewShift();
        hud.sync();
      },
      dispatchStation(id) {
        const ok = sim.dispatchStation(id);
        hud.sync();
        return ok;
      },
      toggleJunction(id) {
        sim.toggleJunction(id);
        hud.sync();
      },
      shiftSluice(deltaWest) {
        sim.shiftSluice(deltaWest);
        hud.sync();
      },
      enactTreaty(kind) {
        const ok = sim.enactTreaty(kind);
        hud.sync();
        return ok;
      }
    };
    window.game = handle;
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXB5aXhjcy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9Db3JyaWRvclNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2NvcnJpZG9yTWFwLnRzIiwgIi4uL3NyYy9zaW0vU2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgQ29ycmlkb3JBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ29ycmlkb3JTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0NvcnJpZG9yU2NlbmUnO1xuaW1wb3J0IHsgQ29ycmlkb3JTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW0vU2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEdhbWVIYW5kbGUsIFNhdmVSZWNvcmQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdjb3JyaWRvcjE5NDdfcmVjb3JkJztcbmNvbnN0IERFRkFVTFRfUkVDT1JEOiBTYXZlUmVjb3JkID0geyBiZXN0U2NvcmU6IDAsIHNoaWZ0c0NvbXBsZXRlZDogMCB9O1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCBpZiBmb250IGxvYWRpbmcgZmFpbHMgaW4gaGVhZGxlc3MgbW9kZS5cbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBDb3JyaWRvckF1ZGlvKCk7XG4gIHZvaWQgYXVkaW8ucHJlbG9hZCgpO1xuXG4gIGxldCByZWNvcmQ6IFNhdmVSZWNvcmQgPSB7IC4uLkRFRkFVTFRfUkVDT1JEIH07XG4gIHRyeSB7XG4gICAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVSZWNvcmQ+KFNBVkVfS0VZLCBERUZBVUxUX1JFQ09SRCk7XG4gICAgcmVjb3JkID0ge1xuICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkPy5iZXN0U2NvcmUpID8gbG9hZGVkLmJlc3RTY29yZSA6IDAsXG4gICAgICBzaGlmdHNDb21wbGV0ZWQ6IE51bWJlci5pc0Zpbml0ZShsb2FkZWQ/LnNoaWZ0c0NvbXBsZXRlZCkgPyBsb2FkZWQuc2hpZnRzQ29tcGxldGVkIDogMCxcbiAgICB9O1xuICB9IGNhdGNoIHtcbiAgICByZWNvcmQgPSB7IC4uLkRFRkFVTFRfUkVDT1JEIH07XG4gIH1cblxuICBsZXQgc2NlbmVSZWY6IENvcnJpZG9yU2NlbmUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGh1ZFJlZjogSHVkQ29udHJvbGxlciB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0IHNpbSA9IG5ldyBDb3JyaWRvclNpbXVsYXRpb24oe1xuICAgIG9uU2Z4OiAobmFtZSkgPT4gYXVkaW8ucGxheShuYW1lKSxcbiAgICBvbkZsb2F0OiAoeCwgeSwgdGV4dCwgY29sb3IpID0+IHtcbiAgICAgIHNjZW5lUmVmPy5zcGF3bkZsb2F0aW5nTm90ZSh4LCB5LCB0ZXh0LCBjb2xvcik7XG4gICAgfSxcbiAgICBvblNoaWZ0RW5kOiAodmljdG9yeSkgPT4ge1xuICAgICAgY29uc3QgbmV4dFJlY29yZDogU2F2ZVJlY29yZCA9IHtcbiAgICAgICAgYmVzdFNjb3JlOiBNYXRoLm1heChyZWNvcmQuYmVzdFNjb3JlLCBzaW0uc2NvcmUpLFxuICAgICAgICBzaGlmdHNDb21wbGV0ZWQ6IHJlY29yZC5zaGlmdHNDb21wbGV0ZWQgKyAodmljdG9yeSA/IDEgOiAwKSxcbiAgICAgIH07XG4gICAgICByZWNvcmQgPSBuZXh0UmVjb3JkO1xuICAgICAgdm9pZCBzYXZlU3RhdGUoU0FWRV9LRVksIHJlY29yZCk7XG4gICAgICBodWRSZWY/LnNldFJlY29yZChyZWNvcmQpO1xuICAgICAgaHVkUmVmPy5zaG93U3VtbWFyeSh2aWN0b3J5LCByZWNvcmQpO1xuICAgICAgaWYgKHZpY3RvcnkpIHtcbiAgICAgICAgYXVkaW8ucGxheSgndHJlYXR5Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhdWRpby5wbGF5KCdhbGVydCcpO1xuICAgICAgfVxuICAgIH0sXG4gIH0pO1xuXG4gIGNvbnN0IHNjZW5lID0gbmV3IENvcnJpZG9yU2NlbmUoKTtcbiAgc2NlbmVSZWYgPSBzY2VuZTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihcbiAgICBzaW0sXG4gICAgYXVkaW8sXG4gICAgKCkgPT4ge1xuICAgICAgc2ltLnN0YXJ0TmV3U2hpZnQoKTtcbiAgICAgIGh1ZC5zeW5jKCk7XG4gICAgfSxcbiAgICAoKSA9PiB7XG4gICAgICBzaW0uc3RhcnROZXdTaGlmdCgpO1xuICAgICAgaHVkLnN5bmMoKTtcbiAgICB9XG4gICk7XG4gIGh1ZFJlZiA9IGh1ZDtcbiAgaHVkLnNldFJlY29yZChyZWNvcmQpO1xuXG4gIHNjZW5lLmNvbmZpZ3VyZShcbiAgICBzaW0sXG4gICAgKGluZm8pID0+IGh1ZC5zZXRUb29sdGlwKGluZm8pLFxuICAgICgpID0+IGh1ZC5zeW5jKClcbiAgKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLXJvb3QnLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNGNEVGRTYnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2VlcCBIVUQgc21vb3RobHkgc3luY2hyb25pemVkIHdpdGggc2ltdWxhdGlvbiBzdGF0ZSAofjEwIEh6KVxuICB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgIGh1ZC5zeW5jKCk7XG4gIH0sIDEwMCk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGNvb3JkaW5hdG9yc1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKHNpbS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLnN0YXJ0TmV3U2hpZnQoKTtcbiAgICAgIGh1ZC5zeW5jKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBrID0gZS5rZXkudG9Mb3dlckNhc2UoKTtcbiAgICBpZiAoayA9PT0gJzEnKSB7XG4gICAgICBzaW0uc2V0VG9vbCgnZGlzcGF0Y2gnKTtcbiAgICAgIGh1ZC5zeW5jKCk7XG4gICAgfSBlbHNlIGlmIChrID09PSAnMicpIHtcbiAgICAgIHNpbS5zZXRUb29sKCd0ZW50Jyk7XG4gICAgICBodWQuc3luYygpO1xuICAgIH0gZWxzZSBpZiAoayA9PT0gJzMnKSB7XG4gICAgICBzaW0uc2V0VG9vbCgnbGlhaXNvbicpO1xuICAgICAgaHVkLnN5bmMoKTtcbiAgICB9IGVsc2UgaWYgKGsgPT09ICdxJykge1xuICAgICAgc2ltLnNoaWZ0U2x1aWNlKDAuMSk7XG4gICAgICBodWQuc3luYygpO1xuICAgIH0gZWxzZSBpZiAoayA9PT0gJ2UnKSB7XG4gICAgICBzaW0uc2hpZnRTbHVpY2UoLTAuMSk7XG4gICAgICBodWQuc3luYygpO1xuICAgIH0gZWxzZSBpZiAoayA9PT0gJ2EnKSB7XG4gICAgICBzaW0uZW5hY3RUcmVhdHkoJ3NjaGVkdWxlJyk7XG4gICAgICBodWQuc3luYygpO1xuICAgIH0gZWxzZSBpZiAoayA9PT0gJ3MnKSB7XG4gICAgICBzaW0uZW5hY3RUcmVhdHkoJ2NhbmFsJyk7XG4gICAgICBodWQuc3luYygpO1xuICAgIH0gZWxzZSBpZiAoayA9PT0gJyAnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0udG9nZ2xlUGF1c2UoKTtcbiAgICAgIGh1ZC5zeW5jKCk7XG4gICAgfSBlbHNlIGlmIChrID09PSAnZicpIHtcbiAgICAgIHNpbS50b2dnbGVTcGVlZCgpO1xuICAgICAgaHVkLnN5bmMoKTtcbiAgICB9IGVsc2UgaWYgKGsgPT09ICdtJykge1xuICAgICAgYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgaHVkLnN5bmMoKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgYW5kIGluc3BlY3Rpb25cbiAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc2ltLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNpbS5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGguY2VpbChzaW0uc3RhYmlsaXR5IC8gMjApLFxuICAgICAgICBkYXk6IHNpbS5kYXksXG4gICAgICAgIHN0YWJpbGl0eTogTWF0aC5yb3VuZChzaW0uc3RhYmlsaXR5KSxcbiAgICAgICAgcGFzc2VuZ2Vyc0NsZWFyZWQ6IHNpbS5wYXNzZW5nZXJzQ2xlYXJlZCxcbiAgICAgICAgYXZhaWxhYmxlVHJhaW5zOiBzaW0uYXZhaWxhYmxlVHJhaW5zLFxuICAgICAgICB3ZXN0V2F0ZXI6IE1hdGgucm91bmQoc2ltLmhlYWR3b3Jrcy53ZXN0V2F0ZXIpLFxuICAgICAgICBlYXN0V2F0ZXI6IE1hdGgucm91bmQoc2ltLmhlYWR3b3Jrcy5lYXN0V2F0ZXIpLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICB0b29sOiBzaW0udG9vbCxcbiAgICAgICAgICBnb29kd2lsbDogTWF0aC5yb3VuZChzaW0uZ29vZHdpbGwpLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBzdGVwRHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoc3RlcER0KTtcbiAgICAgIH1cbiAgICAgIGh1ZC5zeW5jKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgICAgaHVkLnN5bmMoKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIGh1ZC5zeW5jKCk7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydE5ld1NoaWZ0KCk7XG4gICAgICBodWQuc3luYygpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hTdGF0aW9uKGlkKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5kaXNwYXRjaFN0YXRpb24oaWQpO1xuICAgICAgaHVkLnN5bmMoKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIHRvZ2dsZUp1bmN0aW9uKGlkKSB7XG4gICAgICBzaW0udG9nZ2xlSnVuY3Rpb24oaWQpO1xuICAgICAgaHVkLnN5bmMoKTtcbiAgICB9LFxuICAgIHNoaWZ0U2x1aWNlKGRlbHRhV2VzdCkge1xuICAgICAgc2ltLnNoaWZ0U2x1aWNlKGRlbHRhV2VzdCk7XG4gICAgICBodWQuc3luYygpO1xuICAgIH0sXG4gICAgZW5hY3RUcmVhdHkoa2luZCkge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uZW5hY3RUcmVhdHkoa2luZCk7XG4gICAgICBodWQuc3luYygpO1xuICAgICAgcmV0dXJuIG9rO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnd2hpc3RsZSdcbiAgfCAnY2xpY2snXG4gIHwgJ3N3aXRjaCdcbiAgfCAnc2x1aWNlJ1xuICB8ICd0cmVhdHknXG4gIHwgJ2FsZXJ0J1xuICB8ICdkZXBsb3knXG4gIHwgJ2Fycml2YWwnO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fYXRsYXMubXAzJyxcbiAgd2hpc3RsZTogJ2Fzc2V0cy9hdWRpby90cmFpbl93aGlzdGxlLndhdicsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL2Rpc3BhdGNoX2NsaWNrLndhdicsXG4gIHN3aXRjaDogJ2Fzc2V0cy9hdWRpby9zd2l0Y2hfY2xhY2sud2F2JyxcbiAgc2x1aWNlOiAnYXNzZXRzL2F1ZGlvL3NsdWljZV9mbG93LndhdicsXG4gIHRyZWF0eTogJ2Fzc2V0cy9hdWRpby90cmVhdHlfc3RhbXAud2F2JyxcbiAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vYWxlcnRfY2hpbWUud2F2JyxcbiAgZGVwbG95OiAnYXNzZXRzL2F1ZGlvL2RlcGxveV91bml0LndhdicsXG4gIGFycml2YWw6ICdhc3NldHMvYXVkaW8vdHJhaW5fYXJyaXZhbC53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIENvcnJpZG9yQXVkaW8ge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMjgsXG4gICAgICBzZnhWb2x1bWU6IDAuNTUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2NvcnJpZG9yMTk0N19tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDU1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZChUUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQXVkaW8gZGVjb2RlIGZhaWx1cmVzIGFyZSBub24tZmF0YWwgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRzLlxuICAgIH1cbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjI4LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5KTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBjb25zdCB2b2x1bWVNYXA6IFJlY29yZDxTZnhLZXksIG51bWJlcj4gPSB7XG4gICAgICB3aGlzdGxlOiAwLjQyLFxuICAgICAgY2xpY2s6IDAuNSxcbiAgICAgIHN3aXRjaDogMC41NSxcbiAgICAgIHNsdWljZTogMC40OCxcbiAgICAgIHRyZWF0eTogMC42LFxuICAgICAgYWxlcnQ6IDAuNDgsXG4gICAgICBkZXBsb3k6IDAuNSxcbiAgICAgIGFycml2YWw6IDAuMzYsXG4gICAgfTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7XG4gICAgICB2b2x1bWU6IHZvbHVtZU1hcFtrZXldID8/IDAuNSxcbiAgICAgIGppdHRlcjoga2V5ID09PSAnY2xpY2snIHx8IGtleSA9PT0gJ3N3aXRjaCcgPyAwLjA1IDogMC4wMixcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbmV4dCA9ICF0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgICB0aGlzLmF1ZGlvLnNldE11dGVkKG5leHQpO1xuICAgIHJldHVybiBuZXh0O1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBCT1JERVJfTElORSxcbiAgRUFTVF9DQU5BTF9QT0lOVFMsXG4gIE1BSU5fUklWRVJfUE9JTlRTLFxuICBSQUlMX1NFR01FTlRTLFxuICBUQUlMV0FURVJfUE9JTlRTLFxuICBXRVNUX0NBTkFMX1BPSU5UUyxcbiAgV09STERfSEVJR0hULFxuICBXT1JMRF9XSURUSCxcbiAgYnVpbGRTbW9vdGhQb2x5bGluZSxcbn0gZnJvbSAnLi4vZGF0YS9jb3JyaWRvck1hcCc7XG5pbXBvcnQgdHlwZSB7IENvcnJpZG9yU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9TaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgQ3Jvc3NpbmdJZCwgSnVuY3Rpb25JZCwgU3RhdGlvbklkLCBWZWMyIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRvb2x0aXBJbmZvIHtcbiAgdGl0bGU6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICBzY3JlZW5YOiBudW1iZXI7XG4gIHNjcmVlblk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFN0YXRpb25WaXN1YWwge1xuICBpZDogU3RhdGlvbklkO1xuICBkZXBvdDogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB0ZW50OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGFsZXJ0UmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFyQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGJhckZpbGw6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGNvdW50VGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIEp1bmN0aW9uVmlzdWFsIHtcbiAgaWQ6IEp1bmN0aW9uSWQ7XG4gIGRpc2M6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGFybTogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgQ3VzdG9tc1Zpc3VhbCB7XG4gIGlkOiBDcm9zc2luZ0lkO1xuICBwb3N0OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxpYWlzb246IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgYWxlcnRSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBiYWRnZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ0l0ZW0ge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYWdlOiBudW1iZXI7XG4gIHN0YXJ0WTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQ29ycmlkb3JTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogQ29ycmlkb3JTaW11bGF0aW9uO1xuICBwcml2YXRlIG9uVG9vbHRpcD86IChpbmZvOiBUb29sdGlwSW5mbyB8IG51bGwpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25BZnRlckFjdGlvbj86ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSB3YXRlckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByYWlsSGlnaGxpZ2h0R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHB1bHNlUGhhc2UgPSAwO1xuXG4gIHByaXZhdGUgc3RhdGlvblZpc3VhbHMgPSBuZXcgTWFwPFN0YXRpb25JZCwgU3RhdGlvblZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBqdW5jdGlvblZpc3VhbHMgPSBuZXcgTWFwPEp1bmN0aW9uSWQsIEp1bmN0aW9uVmlzdWFsPigpO1xuICBwcml2YXRlIGN1c3RvbXNWaXN1YWxzID0gbmV3IE1hcDxDcm9zc2luZ0lkLCBDdXN0b21zVmlzdWFsPigpO1xuICBwcml2YXRlIHRyYWluU3ByaXRlcyA9IG5ldyBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgZmxvYXRpbmdJdGVtczogRmxvYXRpbmdJdGVtW10gPSBbXTtcblxuICBwcml2YXRlIGhlYWR3b3Jrc0ltZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBoZWFkd29ya3NMaWFpc29uITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGhlYWR3b3Jrc1JpbmchOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwcml2YXRlIGhlYWR3b3Jrc1RleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIG1haW5SaXZlclBvbHk6IFZlYzJbXSA9IFtdO1xuICBwcml2YXRlIHdlc3RDYW5hbFBvbHk6IFZlYzJbXSA9IFtdO1xuICBwcml2YXRlIGVhc3RDYW5hbFBvbHk6IFZlYzJbXSA9IFtdO1xuICBwcml2YXRlIHRhaWx3YXRlclBvbHk6IFZlYzJbXSA9IFtdO1xuICBwcml2YXRlIHJhaWxQb2x5cyA9IG5ldyBNYXA8c3RyaW5nLCBWZWMyW10+KCk7XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignQ29ycmlkb3JTY2VuZScpO1xuICB9XG5cbiAgY29uZmlndXJlKFxuICAgIHNpbTogQ29ycmlkb3JTaW11bGF0aW9uLFxuICAgIG9uVG9vbHRpcDogKGluZm86IFRvb2x0aXBJbmZvIHwgbnVsbCkgPT4gdm9pZCxcbiAgICBvbkFmdGVyQWN0aW9uOiAoKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25Ub29sdGlwID0gb25Ub29sdGlwO1xuICAgIHRoaXMub25BZnRlckFjdGlvbiA9IG9uQWZ0ZXJBY3Rpb247XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXRsYXNfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9hdGxhc19tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0cmFpbl9sb2NvbW90aXZlJywgJ2Fzc2V0cy9zcHJpdGVzL3RyYWluX2xvY29tb3RpdmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdGF0aW9uX2RlcG90JywgJ2Fzc2V0cy9zcHJpdGVzL3N0YXRpb25fZGVwb3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdXBwb3J0X3RlbnQnLCAnYXNzZXRzL3Nwcml0ZXMvc3VwcG9ydF90ZW50LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY3VzdG9tc19wb3N0JywgJ2Fzc2V0cy9zcHJpdGVzL2N1c3RvbXNfcG9zdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hlYWR3b3Jrc19kYW0nLCAnYXNzZXRzL3Nwcml0ZXMvaGVhZHdvcmtzX2RhbS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xpYWlzb25fY2FyJywgJ2Fzc2V0cy9zcHJpdGVzL2xpYWlzb25fY2FyLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucHVsc2VQaGFzZSA9IDA7XG4gICAgdGhpcy5zdGF0aW9uVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuanVuY3Rpb25WaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5jdXN0b21zVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMudHJhaW5TcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5mbG9hdGluZ0l0ZW1zID0gW107XG5cbiAgICAvLyBQcmVjb21wdXRlIHNtb290aCBwb2x5bGluZXNcbiAgICB0aGlzLm1haW5SaXZlclBvbHkgPSBidWlsZFNtb290aFBvbHlsaW5lKE1BSU5fUklWRVJfUE9JTlRTLCAxMik7XG4gICAgdGhpcy53ZXN0Q2FuYWxQb2x5ID0gYnVpbGRTbW9vdGhQb2x5bGluZShXRVNUX0NBTkFMX1BPSU5UUywgMTQpO1xuICAgIHRoaXMuZWFzdENhbmFsUG9seSA9IGJ1aWxkU21vb3RoUG9seWxpbmUoRUFTVF9DQU5BTF9QT0lOVFMsIDE0KTtcbiAgICB0aGlzLnRhaWx3YXRlclBvbHkgPSBidWlsZFNtb290aFBvbHlsaW5lKFRBSUxXQVRFUl9QT0lOVFMsIDgpO1xuICAgIHRoaXMucmFpbFBvbHlzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBzZWcgb2YgUkFJTF9TRUdNRU5UUykge1xuICAgICAgdGhpcy5yYWlsUG9seXMuc2V0KHNlZy5pZCwgYnVpbGRTbW9vdGhQb2x5bGluZShzZWcucG9pbnRzLCAxMikpO1xuICAgIH1cblxuICAgIC8vIDEuIEFyY2hpdmFsIHBhcmNobWVudCBtYXAgYmFja2dyb3VuZFxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoV09STERfV0lEVEggLyAyLCBXT1JMRF9IRUlHSFQgLyAyLCAnYXRsYXNfbWFwJyk7XG4gICAgYmcuc2V0RGlzcGxheVNpemUoV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG4gICAgYmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBDYXJ0b2dyYXBoaWMgb3ZlcmxheXM6IFN0YXRlIGxhYmVscywgY29tcGFzcyByb3NlLCBzdGF0aWMgYm9yZGVyLCBzdGF0aWMgcml2ZXIgYmVkcyAmIHRyYWNrc1xuICAgIHRoaXMuZHJhd0NhcnRvZ3JhcGhpY1N0YXRpY0xheWVyKCk7XG5cbiAgICAvLyAzLiBEeW5hbWljIGFuaW1hdGVkIHdhdGVyIHB1bHNlcyArIGFjdGl2ZSBqdW5jdGlvbiByb3V0ZSBoaWdobGlnaHRcbiAgICB0aGlzLndhdGVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLnJhaWxIaWdobGlnaHRHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuXG4gICAgLy8gNC4gSW50ZXJhY3RpdmUgbWFwIG5vZGVzXG4gICAgdGhpcy5idWlsZEhlYWR3b3Jrc1Zpc3VhbCgpO1xuICAgIHRoaXMuYnVpbGRKdW5jdGlvblZpc3VhbHMoKTtcbiAgICB0aGlzLmJ1aWxkQ3VzdG9tc1Zpc3VhbHMoKTtcbiAgICB0aGlzLmJ1aWxkU3RhdGlvblZpc3VhbHMoKTtcblxuICAgIC8vIENsZWFyIHRvb2x0aXAgd2hlbiBjbGlja2luZyBibGFuayBtYXAgc3BhY2VcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChfcG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIGlmIChjdXJyZW50bHlPdmVyLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aGlzLm9uVG9vbHRpcD8uKG51bGwpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhTGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgdncgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWluKHZ3IC8gV09STERfV0lEVEgsIHZoIC8gV09STERfSEVJR0hUKTtcbiAgICBjYW0uc2V0Wm9vbShNYXRoLm1heCgwLjM1LCB6b29tKSk7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMik7XG4gIH1cblxuICBwcml2YXRlIGRyYXdDYXJ0b2dyYXBoaWNTdGF0aWNMYXllcigpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIFN1YnRsZSByZWdpb25hbCB0aW50IHdhc2hlcyBvbiBXZXN0ICYgRWFzdCBzaWRlc1xuICAgIGcuZmlsbFN0eWxlKDB4NmU3ZjY4LCAwLjA0NSk7XG4gICAgZy5maWxsUmVjdCgwLCAwLCBXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCk7XG4gICAgZy5maWxsU3R5bGUoMHhiODVkM2IsIDAuMDQ1KTtcbiAgICBnLmZpbGxSZWN0KFdPUkxEX1dJRFRIIC8gMiwgMCwgV09STERfV0lEVEggLyAyLCBXT1JMRF9IRUlHSFQpO1xuXG4gICAgLy8gUml2ZXIgJiBDYW5hbCBiYXNlIGJlZHMgKGNlcnVsZWFuIGluayAmIHNvZnQgYmFua3MpXG4gICAgY29uc3QgZHJhd1dhdGVyQmVkID0gKHB0czogVmVjMltdLCB3aWR0aDogbnVtYmVyKSA9PiB7XG4gICAgICBnLmxpbmVTdHlsZSh3aWR0aCArIDYsIDB4MmIzMDNhLCAwLjE2KTtcbiAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgcHRzKTtcbiAgICAgIGcubGluZVN0eWxlKHdpZHRoLCAweDJlNmY5NSwgMC44OCk7XG4gICAgICB0aGlzLnN0cm9rZVBvbHlsaW5lKGcsIHB0cyk7XG4gICAgfTtcbiAgICBkcmF3V2F0ZXJCZWQodGhpcy5tYWluUml2ZXJQb2x5LCAxNik7XG4gICAgZHJhd1dhdGVyQmVkKHRoaXMud2VzdENhbmFsUG9seSwgMTEpO1xuICAgIGRyYXdXYXRlckJlZCh0aGlzLmVhc3RDYW5hbFBvbHksIDExKTtcbiAgICBkcmF3V2F0ZXJCZWQodGhpcy50YWlsd2F0ZXJQb2x5LCA4KTtcblxuICAgIC8vIDE5NDcgQWRtaW5pc3RyYXRpdmUgQm91bmRhcnkgTGluZSAodGVycmFjb3R0YS1vY2hyZSBkYXNoZWQgbGluZSArIHN1YnRsZSBkb3VibGUgaGFsbylcbiAgICBjb25zdCBib3JkZXJQb2x5ID0gYnVpbGRTbW9vdGhQb2x5bGluZShCT1JERVJfTElORSwgMTApO1xuICAgIGcubGluZVN0eWxlKDEyLCAweGI4NWQzYiwgMC4xNCk7XG4gICAgdGhpcy5zdHJva2VQb2x5bGluZShnLCBib3JkZXJQb2x5KTtcbiAgICB0aGlzLmRyYXdEYXNoZWRQb2x5bGluZShnLCBib3JkZXJQb2x5LCAxMiwgOCwgMy41LCAweGI4NWQzYiwgMC45Mik7XG5cbiAgICAvLyBSYWlsd2F5IGNvcnJpZG9ycyAoY3Jpc3AgZGFyay1pcm9uIGRvdWJsZSB0cmFjayB3aXRoIHNsZWVwZXIgdGlja3MpXG4gICAgY29uc3QgcmFpbEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgZm9yIChjb25zdCBzZWcgb2YgUkFJTF9TRUdNRU5UUykge1xuICAgICAgY29uc3QgcG9seSA9IHRoaXMucmFpbFBvbHlzLmdldChzZWcuaWQpITtcbiAgICAgIC8vIEdyYXZlbCBiYWxsYXN0IGJlZFxuICAgICAgcmFpbEdmeC5saW5lU3R5bGUoMTEsIDB4ZDhjZGI4LCAwLjcyKTtcbiAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUocmFpbEdmeCwgcG9seSk7XG4gICAgICAvLyBTbGVlcGVyIHRpY2tzXG4gICAgICB0aGlzLmRyYXdTbGVlcGVycyhyYWlsR2Z4LCBwb2x5LCAxMiwgOSk7XG4gICAgICAvLyBDcmlzcCBkYXJrLWlyb24gcmFpbHNcbiAgICAgIHJhaWxHZngubGluZVN0eWxlKDMuMiwgMHgyYjMwM2EsIDAuOTIpO1xuICAgICAgdGhpcy5zdHJva2VQb2x5bGluZShyYWlsR2Z4LCBwb2x5KTtcbiAgICB9XG5cbiAgICAvLyBTdGF0ZSBDYXJ0b2dyYXBoaWMgVGl0bGVzIChtdXRlZCBtaWQtY2VudHVyeSBhdGxhcyBzZXJpZilcbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoMjYwLCAxMjIsICdXRVNUIERPTUlOSU9OJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzQ2NTM0NycsXG4gICAgICAgIGxldHRlclNwYWNpbmc6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0QWxwaGEoMC43NilcbiAgICAgIC5zZXREZXB0aCgyKTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCgxMDIwLCAxMjIsICdFQVNUIFJFUFVCTElDJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzdFNDUzMicsXG4gICAgICAgIGxldHRlclNwYWNpbmc6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0QWxwaGEoMC43NilcbiAgICAgIC5zZXREZXB0aCgyKTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCg2NDIsIDYwOCwgJzE5NDcgQk9VTkRBUlknLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyM4RDQ0MkEnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjRjRFRkU2JyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyBTdWJ0bGUgY2FuYWwgbGFiZWxzIHBvc2l0aW9uZWQgY2xlYW5seSBhYm92ZSB0aGUgY2VydWxlYW4gY2hhbm5lbHNcbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoMzkwLCAyMTQsICdXZXN0IENhbmFsJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnaXRhbGljJyxcbiAgICAgICAgY29sb3I6ICcjMjE1NDczJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRSb3RhdGlvbigtMC4yNylcbiAgICAgIC5zZXREZXB0aCgzKTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCg4OTAsIDIxMiwgJ0Vhc3QgQ2FuYWwnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBmb250U3R5bGU6ICdpdGFsaWMnLFxuICAgICAgICBjb2xvcjogJyMyMTU0NzMnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldFJvdGF0aW9uKDAuMjcpXG4gICAgICAuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyBNaW5pbWFsaXN0IGNhcnRvZ3JhcGhpYyBjb21wYXNzIHJvc2UgaW4gbG93ZXItbGVmdCBjb3JuZXJcbiAgICBjb25zdCBjeCA9IDY0O1xuICAgIGNvbnN0IGN5ID0gNTg4O1xuICAgIGNvbnN0IGNvbXBhc3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIGNvbXBhc3MubGluZVN0eWxlKDEuMiwgMHgyYjMwM2EsIDAuNDUpO1xuICAgIGNvbXBhc3Muc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgMTgpO1xuICAgIGNvbXBhc3MubGluZUJldHdlZW4oY3gsIGN5IC0gMjQsIGN4LCBjeSArIDI0KTtcbiAgICBjb21wYXNzLmxpbmVCZXR3ZWVuKGN4IC0gMjQsIGN5LCBjeCArIDI0LCBjeSk7XG4gICAgY29tcGFzcy5maWxsU3R5bGUoMHgyYjMwM2EsIDAuNjUpO1xuICAgIGNvbXBhc3MuZmlsbFRyaWFuZ2xlKGN4LCBjeSAtIDI0LCBjeCAtIDQsIGN5IC0gOCwgY3ggKyA0LCBjeSAtIDgpO1xuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3kgLSAzMywgJ04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMyQjMwM0EnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldEFscGhhKDAuNylcbiAgICAgIC5zZXREZXB0aCgyKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRIZWFkd29ya3NWaXN1YWwoKTogdm9pZCB7XG4gICAgY29uc3QgaHcgPSB0aGlzLnNpbS5oZWFkd29ya3M7XG4gICAgdGhpcy5oZWFkd29ya3NSaW5nID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoaHcueCwgaHcueSwgNDQsIDB4MmU2Zjk1LCAwLjE0KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4MmU2Zjk1LCAwLjY1KVxuICAgICAgLnNldERlcHRoKDYpO1xuXG4gICAgdGhpcy5oZWFkd29ya3NJbWcgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKGh3LngsIGh3LnksICdoZWFkd29ya3NfZGFtJylcbiAgICAgIC5zZXREaXNwbGF5U2l6ZSg3OCwgNzgpXG4gICAgICAuc2V0RGVwdGgoNylcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICB0aGlzLmhlYWR3b3Jrc0xpYWlzb24gPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKGh3LnggKyA0OCwgaHcueSAtIDYsICdsaWFpc29uX2NhcicpXG4gICAgICAuc2V0RGlzcGxheVNpemUoMjIsIDQyKVxuICAgICAgLnNldFJvdGF0aW9uKDAuMzUpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSlcbiAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgIHRoaXMuaGVhZHdvcmtzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChody54LCBody55ICsgNDQsICdWRVJBTkEgSEVBRFdPUktTIFx1MDBCNyBXNTAvRTUwJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjMjE1NDczJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI0Y0RUZFNicsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgdGhpcy5oZWFkd29ya3NJbWcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0uaGFuZGxlSGVhZHdvcmtzQ2xpY2soKTtcbiAgICAgIHRoaXMub25BZnRlckFjdGlvbj8uKCk7XG4gICAgfSk7XG4gICAgdGhpcy5oZWFkd29ya3NJbWcub24oJ3BvaW50ZXJvdmVyJywgKHA6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBjb25zdCB3UGN0ID0gTWF0aC5yb3VuZCh0aGlzLnNpbS5oZWFkd29ya3Mud2VzdFJhdGlvICogMTAwKTtcbiAgICAgIHRoaXMub25Ub29sdGlwPy4oe1xuICAgICAgICB0aXRsZTogJ1ZlcmFuYSBSaXZlciBIZWFkd29ya3MnLFxuICAgICAgICBib2R5OiBgU2x1aWNlIHNwbGl0OiBXZXN0ICR7d1BjdH0lIC8gRWFzdCAkezEwMCAtIHdQY3R9JS4gQ2xpY2sgdG8gcmViYWxhbmNlIG9yIGFzc2lnbiBhIExpYWlzb24gVGVhbSBkdXJpbmcgQ2FuYWwgRGlzcHV0ZXMuYCxcbiAgICAgICAgc2NyZWVuWDogcC54LFxuICAgICAgICBzY3JlZW5ZOiBwLnksXG4gICAgICB9KTtcbiAgICB9KTtcbiAgICB0aGlzLmhlYWR3b3Jrc0ltZy5vbigncG9pbnRlcm91dCcsICgpID0+IHRoaXMub25Ub29sdGlwPy4obnVsbCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEp1bmN0aW9uVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGogb2YgdGhpcy5zaW0uanVuY3Rpb25zKSB7XG4gICAgICBjb25zdCBkaXNjID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShqLngsIGoueSwgMjAsIDB4ZjRlZmU2LCAwLjk2KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHgyYjMwM2EsIDAuOTUpXG4gICAgICAgIC5zZXREZXB0aCg4KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICAvLyBSb3RhdGluZyBzd2l0Y2ggcG9pbnRlciBhcm1cbiAgICAgIGNvbnN0IGFybSA9IHRoaXMuYWRkLnJlY3RhbmdsZShqLngsIGoueSwgMjQsIDUsIDB4Yjg1ZDNiKS5zZXRPcmlnaW4oMC4yLCAwLjUpLnNldERlcHRoKDkpO1xuXG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGoueCwgai55ICsgMzAsIGAke2oubmFtZS50b1VwcGVyQ2FzZSgpfWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMkIzMDNBJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjRjRFRkU2JyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCg5KTtcblxuICAgICAgZGlzYy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnRvZ2dsZUp1bmN0aW9uKGouaWQpO1xuICAgICAgICB0aGlzLm9uQWZ0ZXJBY3Rpb24/LigpO1xuICAgICAgfSk7XG4gICAgICBkaXNjLm9uKCdwb2ludGVyb3ZlcicsIChwOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgICBjb25zdCBjdXIgPSB0aGlzLnNpbS5nZXRKdW5jdGlvbihqLmlkKTtcbiAgICAgICAgY29uc3QgZGlyID0gY3VyLnJvdXRlID09PSAnbm9ydGhfY3VzdG9tcycgPyAnTm9ydGggQ3Jvc3NpbmcnIDogJ1NvdXRoIENyb3NzaW5nJztcbiAgICAgICAgdGhpcy5vblRvb2x0aXA/Lih7XG4gICAgICAgICAgdGl0bGU6IGN1ci5uYW1lLFxuICAgICAgICAgIGJvZHk6IGBDdXJyZW50bHkgcm91dGluZyB0cmFpbnMgdmlhICR7ZGlyfS4gQ2xpY2sgdG8gc3dpdGNoIGRpdmVyc2lvbiB0cmFjay5gLFxuICAgICAgICAgIHNjcmVlblg6IHAueCxcbiAgICAgICAgICBzY3JlZW5ZOiBwLnksXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICBkaXNjLm9uKCdwb2ludGVyb3V0JywgKCkgPT4gdGhpcy5vblRvb2x0aXA/LihudWxsKSk7XG5cbiAgICAgIHRoaXMuanVuY3Rpb25WaXN1YWxzLnNldChqLmlkLCB7IGlkOiBqLmlkLCBkaXNjLCBhcm0sIGxhYmVsIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRDdXN0b21zVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5zaW0uY3VzdG9tcykge1xuICAgICAgY29uc3QgYWxlcnRSaW5nID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShjLngsIGMueSwgMzgsIDB4Yjg1ZDNiLCAwLjApXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGE2M2EzMiwgMClcbiAgICAgICAgLnNldERlcHRoKDYpO1xuXG4gICAgICBjb25zdCBwb3N0ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGMueCwgYy55LCAnY3VzdG9tc19wb3N0JylcbiAgICAgICAgLnNldERpc3BsYXlTaXplKDY0LCA2NClcbiAgICAgICAgLnNldERlcHRoKDgpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnN0IGxpYWlzb24gPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoYy54ICsgNDIsIGMueSArIDgsICdsaWFpc29uX2NhcicpXG4gICAgICAgIC5zZXREaXNwbGF5U2l6ZSgyMiwgNDIpXG4gICAgICAgIC5zZXRSb3RhdGlvbigtMC4yKVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSlcbiAgICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZShjLngsIGMueSAtIDM2LCA2MiwgMTgsIDB4MmIzMDNhLCAwLjkyKVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMSwgMHhmNGVmZTYsIDAuNylcbiAgICAgICAgLnNldERlcHRoKDEwKTtcblxuICAgICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoYy54LCBjLnkgLSAzNiwgJ0NMRUFSJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNGNEVGRTYnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDExKTtcblxuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChjLngsIGMueSArIDM4LCBjLm5hbWUudG9VcHBlckNhc2UoKSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyM3RTM1MjInLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNGNEVGRTYnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDEwKTtcblxuICAgICAgcG9zdC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLmhhbmRsZUN1c3RvbXNDbGljayhjLmlkKTtcbiAgICAgICAgdGhpcy5vbkFmdGVyQWN0aW9uPy4oKTtcbiAgICAgIH0pO1xuICAgICAgcG9zdC5vbigncG9pbnRlcm92ZXInLCAocDogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgICAgY29uc3QgY3VyID0gdGhpcy5zaW0uZ2V0Q3VzdG9tcyhjLmlkKTtcbiAgICAgICAgY29uc3Qgc3RhdHVzID1cbiAgICAgICAgICBjdXIuZGVsYXlUaW1lciA+IDBcbiAgICAgICAgICAgID8gYEluc3BlY3Rpb24gZGVsYXkgKCR7TWF0aC5jZWlsKGN1ci5kZWxheVRpbWVyKX1zKSFgXG4gICAgICAgICAgICA6ICdOb3JtYWwgYm9yZGVyIGluc3BlY3Rpb24uJztcbiAgICAgICAgY29uc3QgbGlhaXNvblR4dCA9XG4gICAgICAgICAgY3VyLmxpYWlzb25UaW1lciA+IDAgPyAnIExpYWlzb24gYWN0aXZlIChjbGljayB0byByZWNhbGwpLicgOiAnIENsaWNrIHRvIGFzc2lnbiBhIExpYWlzb24gVGVhbS4nO1xuICAgICAgICB0aGlzLm9uVG9vbHRpcD8uKHtcbiAgICAgICAgICB0aXRsZTogY3VyLm5hbWUsXG4gICAgICAgICAgYm9keTogYCR7c3RhdHVzfSBRdWV1ZWQgdHJhaW5zOiAke2N1ci5xdWV1ZUNvdW50fS4ke2xpYWlzb25UeHR9YCxcbiAgICAgICAgICBzY3JlZW5YOiBwLngsXG4gICAgICAgICAgc2NyZWVuWTogcC55LFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgcG9zdC5vbigncG9pbnRlcm91dCcsICgpID0+IHRoaXMub25Ub29sdGlwPy4obnVsbCkpO1xuXG4gICAgICB0aGlzLmN1c3RvbXNWaXN1YWxzLnNldChjLmlkLCB7XG4gICAgICAgIGlkOiBjLmlkLFxuICAgICAgICBwb3N0LFxuICAgICAgICBsaWFpc29uLFxuICAgICAgICBhbGVydFJpbmcsXG4gICAgICAgIGJhZGdlQmcsXG4gICAgICAgIGJhZGdlVGV4dCxcbiAgICAgICAgbmFtZVRleHQsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkU3RhdGlvblZpc3VhbHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnNpbS5zdGF0aW9ucykge1xuICAgICAgY29uc3QgYWxlcnRSaW5nID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShzdC54LCBzdC55LCA0MiwgMHhhNjNhMzIsIDAuMClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4YTYzYTMyLCAwKVxuICAgICAgICAuc2V0RGVwdGgoNik7XG5cbiAgICAgIGNvbnN0IGRlcG90ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHN0LngsIHN0LnksICdzdGF0aW9uX2RlcG90JylcbiAgICAgICAgLnNldERpc3BsYXlTaXplKDY4LCA2OClcbiAgICAgICAgLnNldERlcHRoKDgpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnN0IHRlbnRPZmZzZXRYID0gc3Quc2lkZSA9PT0gJ3dlc3QnID8gLTQ2IDogNDY7XG4gICAgICBjb25zdCB0ZW50ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHN0LnggKyB0ZW50T2Zmc2V0WCwgc3QueSArIDQsICdzdXBwb3J0X3RlbnQnKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoMzgsIDM4KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSlcbiAgICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgICBjb25zdCBiYXJCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoc3QueCwgc3QueSArIDM4LCA3MiwgOSwgMHgyYjMwM2EsIDAuMjIpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLCAweDJiMzAzYSwgMC43NSlcbiAgICAgICAgLnNldERlcHRoKDEwKTtcblxuICAgICAgY29uc3QgYmFyRmlsbCA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoc3QueCAtIDM1LCBzdC55ICsgMzgsIDIwLCA3LCAweDRmNmY1OCwgMSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMSk7XG5cbiAgICAgIGNvbnN0IGNvdW50VGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHN0LngsIHN0LnkgLSAzOCwgJzIwIC8gMTAwJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMyQjMwM0EnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNGNEVGRTYnLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDExKTtcblxuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChzdC54LCBzdC55ICsgNTIsIHN0Lm5hbWUudG9VcHBlckNhc2UoKSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMkIzMDNBJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NCwyMzksMjMwLDAuODYpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMSk7XG5cbiAgICAgIGRlcG90Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0uaGFuZGxlU3RhdGlvbkNsaWNrKHN0LmlkKTtcbiAgICAgICAgdGhpcy5vbkFmdGVyQWN0aW9uPy4oKTtcbiAgICAgIH0pO1xuICAgICAgZGVwb3Qub24oJ3BvaW50ZXJvdmVyJywgKHA6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIGNvbnN0IGN1ciA9IHRoaXMuc2ltLmdldFN0YXRpb24oc3QuaWQpO1xuICAgICAgICBjb25zdCBhY3Rpb25IaW50ID1cbiAgICAgICAgICB0aGlzLnNpbS50b29sID09PSAndGVudCdcbiAgICAgICAgICAgID8gY3VyLnRlbnRUaW1lciA+IDBcbiAgICAgICAgICAgICAgPyAnQ2xpY2sgdG8gcGFjayBTdXBwb3J0IFRlbnQuJ1xuICAgICAgICAgICAgICA6ICdDbGljayB0byBwaXRjaCBTdXBwb3J0IFRlbnQgKCs3NSBjYXBhY2l0eSkuJ1xuICAgICAgICAgICAgOiAnQ2xpY2sgdG8gZGlzcGF0Y2ggRXhwcmVzcyBUcmFpbiBhY3Jvc3MgdGhlIGJvcmRlci4nO1xuICAgICAgICB0aGlzLm9uVG9vbHRpcD8uKHtcbiAgICAgICAgICB0aXRsZTogYCR7Y3VyLm5hbWV9IFN0YXRpb24gKCR7Y3VyLnNpZGUgPT09ICd3ZXN0JyA/ICdXZXN0IERvbWluaW9uJyA6ICdFYXN0IFJlcHVibGljJ30pYCxcbiAgICAgICAgICBib2R5OiBgV2FpdGluZzogJHtNYXRoLmZsb29yKGN1ci5wYXNzZW5nZXJzKX0gLyAke2N1ci5tYXhDYXBhY2l0eX0uICR7YWN0aW9uSGludH1gLFxuICAgICAgICAgIHNjcmVlblg6IHAueCxcbiAgICAgICAgICBzY3JlZW5ZOiBwLnksXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICBkZXBvdC5vbigncG9pbnRlcm91dCcsICgpID0+IHRoaXMub25Ub29sdGlwPy4obnVsbCkpO1xuXG4gICAgICB0aGlzLnN0YXRpb25WaXN1YWxzLnNldChzdC5pZCwge1xuICAgICAgICBpZDogc3QuaWQsXG4gICAgICAgIGRlcG90LFxuICAgICAgICB0ZW50LFxuICAgICAgICBhbGVydFJpbmcsXG4gICAgICAgIGJhckJnLFxuICAgICAgICBiYXJGaWxsLFxuICAgICAgICBjb3VudFRleHQsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgc3Bhd25GbG9hdGluZ05vdGUoeDogbnVtYmVyLCB5OiBudW1iZXIsIG1lc3NhZ2U6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBtZXNzYWdlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDQsMjM5LDIzMCwwLjkyKScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDIwKTtcbiAgICB0aGlzLmZsb2F0aW5nSXRlbXMucHVzaCh7IHRleHQ6IHR4dCwgYWdlOiAwLCBzdGFydFk6IHkgfSk7XG4gIH1cblxuICBvdmVycmlkZSB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGFNcyAvIDEwMDApO1xuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuXG4gICAgY29uc3QgYW5pbUR0ID0gdGhpcy5zaW0ucGF1c2VkID8gMCA6IGR0ICogdGhpcy5zaW0uc3BlZWRNdWx0aXBsaWVyO1xuICAgIHRoaXMucHVsc2VQaGFzZSArPSBhbmltRHQ7XG5cbiAgICB0aGlzLnJlbmRlcldhdGVyUHVsc2VzKCk7XG4gICAgdGhpcy5yZW5kZXJSYWlsSGlnaGxpZ2h0cygpO1xuICAgIHRoaXMuc3luY0hlYWR3b3JrcygpO1xuICAgIHRoaXMuc3luY0p1bmN0aW9ucygpO1xuICAgIHRoaXMuc3luY0N1c3RvbXMoKTtcbiAgICB0aGlzLnN5bmNTdGF0aW9ucygpO1xuICAgIHRoaXMuc3luY1RyYWlucygpO1xuICAgIHRoaXMudXBkYXRlRmxvYXRpbmdOb3RlcyhkdCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldhdGVyUHVsc2VzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndhdGVyR2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBjb25zdCBodyA9IHRoaXMuc2ltLmhlYWR3b3JrcztcbiAgICBjb25zdCBmbG93Q29sb3IgPSBody5kcm91Z2h0VGltZXIgPiAwID8gMHhhM2MyZDEgOiAweGQ4ZWVmODtcblxuICAgIHRoaXMuZHJhd0Zsb3dQdWxzZXMoZywgdGhpcy5tYWluUml2ZXJQb2x5LCB0aGlzLnB1bHNlUGhhc2UgKiA0MiAqIGh3LmluZmxvd1JhdGUsIDMyLCBmbG93Q29sb3IsIDIuNSk7XG4gICAgdGhpcy5kcmF3Rmxvd1B1bHNlcyhcbiAgICAgIGcsXG4gICAgICB0aGlzLndlc3RDYW5hbFBvbHksXG4gICAgICB0aGlzLnB1bHNlUGhhc2UgKiAoMzAgKyBody53ZXN0UmF0aW8gKiA0OCkgKiBody5pbmZsb3dSYXRlLFxuICAgICAgMzYsXG4gICAgICBmbG93Q29sb3IsXG4gICAgICAxLjYgKyBody53ZXN0UmF0aW8gKiAyLjJcbiAgICApO1xuICAgIHRoaXMuZHJhd0Zsb3dQdWxzZXMoXG4gICAgICBnLFxuICAgICAgdGhpcy5lYXN0Q2FuYWxQb2x5LFxuICAgICAgdGhpcy5wdWxzZVBoYXNlICogKDMwICsgKDEgLSBody53ZXN0UmF0aW8pICogNDgpICogaHcuaW5mbG93UmF0ZSxcbiAgICAgIDM2LFxuICAgICAgZmxvd0NvbG9yLFxuICAgICAgMS42ICsgKDEgLSBody53ZXN0UmF0aW8pICogMi4yXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmFpbEhpZ2hsaWdodHMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucmFpbEhpZ2hsaWdodEdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgY29uc3Qgd0pjdCA9IHRoaXMuc2ltLmdldEp1bmN0aW9uKCd3ZXN0X2pjdCcpO1xuICAgIGNvbnN0IGVKY3QgPSB0aGlzLnNpbS5nZXRKdW5jdGlvbignZWFzdF9qY3QnKTtcblxuICAgIGNvbnN0IHdLZXkgPSB3SmN0LnJvdXRlID09PSAnbm9ydGhfY3VzdG9tcycgPyAnY3Jvc3Nfbm9ydGhfdycgOiAnY3Jvc3Nfc291dGhfdyc7XG4gICAgY29uc3QgZUtleSA9IGVKY3Qucm91dGUgPT09ICdub3J0aF9jdXN0b21zJyA/ICdjcm9zc19ub3J0aF9lJyA6ICdjcm9zc19zb3V0aF9lJztcblxuICAgIGNvbnN0IGhpZ2hsaWdodENvbG9yID0gdGhpcy5zaW0uYWR2YW5jZVNjaGVkdWxlVGltZXIgPiAwID8gMHg0ZjZmNTggOiAweGMyOGEzODtcbiAgICBnLmxpbmVTdHlsZSg0LjUsIGhpZ2hsaWdodENvbG9yLCAwLjc4KTtcbiAgICB0aGlzLnN0cm9rZVBvbHlsaW5lKGcsIHRoaXMucmFpbFBvbHlzLmdldCh3S2V5KSEpO1xuICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgdGhpcy5yYWlsUG9seXMuZ2V0KGVLZXkpISk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNIZWFkd29ya3MoKTogdm9pZCB7XG4gICAgY29uc3QgaHcgPSB0aGlzLnNpbS5oZWFkd29ya3M7XG4gICAgY29uc3Qgd1BjdCA9IE1hdGgucm91bmQoaHcud2VzdFJhdGlvICogMTAwKTtcbiAgICBjb25zdCBlUGN0ID0gMTAwIC0gd1BjdDtcbiAgICBjb25zdCBhbGVydCA9IGh3LmRyb3VnaHRUaW1lciA+IDAgfHwgaHcuZGlzcHV0ZVRpbWVyID4gMCB8fCBody53ZXN0V2F0ZXIgPCAyNSB8fCBody5lYXN0V2F0ZXIgPCAyNTtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMucHVsc2VQaGFzZSAqIDUuMik7XG5cbiAgICB0aGlzLmhlYWR3b3Jrc1Jpbmcuc2V0U3Ryb2tlU3R5bGUoYWxlcnQgPyAzIDogMiwgYWxlcnQgPyAweGE2M2EzMiA6IDB4MmU2Zjk1LCBhbGVydCA/IDAuNCArIDAuNSAqIHB1bHNlIDogMC41NSk7XG4gICAgdGhpcy5oZWFkd29ya3NSaW5nLnNldEZpbGxTdHlsZShhbGVydCA/IDB4YTYzYTMyIDogMHgyZTZmOTUsIGFsZXJ0ID8gMC4wOCArIDAuMSAqIHB1bHNlIDogMC4xKTtcbiAgICB0aGlzLmhlYWR3b3Jrc0xpYWlzb24uc2V0VmlzaWJsZShody5saWFpc29uVGltZXIgPiAwKTtcblxuICAgIGNvbnN0IHN0YXR1c1RhZyA9XG4gICAgICBody5kcm91Z2h0VGltZXIgPiAwID8gJ0RST1VHSFQnIDogaHcuZGlzcHV0ZVRpbWVyID4gMCA/ICdESVNQVVRFJyA6IGBXJHt3UGN0fS9FJHtlUGN0fWA7XG4gICAgdGhpcy5oZWFkd29ya3NUZXh0LnNldFRleHQoYFZFUkFOQSBIRUFEV09SS1MgXHUwMEI3ICR7c3RhdHVzVGFnfWApO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jSnVuY3Rpb25zKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgaiBvZiB0aGlzLnNpbS5qdW5jdGlvbnMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuanVuY3Rpb25WaXN1YWxzLmdldChqLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGlzV2VzdCA9IGouc2lkZSA9PT0gJ3dlc3QnO1xuICAgICAgY29uc3QgdGFyZ2V0QW5nbGUgPVxuICAgICAgICBqLnJvdXRlID09PSAnbm9ydGhfY3VzdG9tcydcbiAgICAgICAgICA/IGlzV2VzdFxuICAgICAgICAgICAgPyAtMC41OFxuICAgICAgICAgICAgOiBNYXRoLlBJICsgMC41OFxuICAgICAgICAgIDogaXNXZXN0XG4gICAgICAgICAgPyAwLjU4XG4gICAgICAgICAgOiBNYXRoLlBJIC0gMC41ODtcbiAgICAgIHZpcy5hcm0uc2V0Um90YXRpb24odGFyZ2V0QW5nbGUpO1xuICAgICAgdmlzLmxhYmVsLnNldFRleHQoYCR7ai5zaWRlID09PSAnd2VzdCcgPyAnV0VTVCcgOiAnRUFTVCd9IEpDVCBcdTAwQjcgJHtqLnJvdXRlID09PSAnbm9ydGhfY3VzdG9tcycgPyAnTicgOiAnUyd9YCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQ3VzdG9tcygpOiB2b2lkIHtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMucHVsc2VQaGFzZSAqIDUuNSk7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc2ltLmN1c3RvbXMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuY3VzdG9tc1Zpc3VhbHMuZ2V0KGMuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICB2aXMubGlhaXNvbi5zZXRWaXNpYmxlKGMubGlhaXNvblRpbWVyID4gMCk7XG5cbiAgICAgIGlmICh0aGlzLnNpbS5hZHZhbmNlU2NoZWR1bGVUaW1lciA+IDApIHtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRTdHJva2VTdHlsZSgyLjUsIDB4NGY2ZjU4LCAwLjc1KTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRGaWxsU3R5bGUoMHg0ZjZmNTgsIDAuMTIpO1xuICAgICAgICB2aXMuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHg0ZjZmNTgsIDAuOTUpO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ1BSRS1DTEVBUicpO1xuICAgICAgfSBlbHNlIGlmIChjLmRlbGF5VGltZXIgPiAwKSB7XG4gICAgICAgIHZpcy5hbGVydFJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhhNjNhMzIsIDAuNDUgKyAwLjUgKiBwdWxzZSk7XG4gICAgICAgIHZpcy5hbGVydFJpbmcuc2V0RmlsbFN0eWxlKDB4YTYzYTMyLCAwLjEgKyAwLjEgKiBwdWxzZSk7XG4gICAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZSgweGE2M2EzMiwgMC45NSk7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChgREVMQVkgJHtNYXRoLmNlaWwoYy5kZWxheVRpbWVyKX1zYCk7XG4gICAgICB9IGVsc2UgaWYgKGMucXVldWVDb3VudCA+IDApIHtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRTdHJva2VTdHlsZSgyLCAweGMyOGEzOCwgMC43KTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRGaWxsU3R5bGUoMHhjMjhhMzgsIDAuMSk7XG4gICAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZSgweDJiMzAzYSwgMC45Mik7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChgUVVFVUU6ICR7Yy5xdWV1ZUNvdW50fWApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRTdHJva2VTdHlsZSgwLCAweDAwMDAwMCwgMCk7XG4gICAgICAgIHZpcy5hbGVydFJpbmcuc2V0RmlsbFN0eWxlKDB4MDAwMDAwLCAwKTtcbiAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4MmIzMDNhLCAwLjg1KTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KGMubGlhaXNvblRpbWVyID4gMCA/ICdMSUFJU09OJyA6ICdPUEVOJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU3RhdGlvbnMoKTogdm9pZCB7XG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLnB1bHNlUGhhc2UgKiA2LjApO1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zaW0uc3RhdGlvbnMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuc3RhdGlvblZpc3VhbHMuZ2V0KHN0LmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgdmlzLnRlbnQuc2V0VmlzaWJsZShzdC50ZW50VGltZXIgPiAwKTtcbiAgICAgIGNvbnN0IHJhdGlvID0gTWF0aC5taW4oMSwgc3QucGFzc2VuZ2VycyAvIHN0Lm1heENhcGFjaXR5KTtcbiAgICAgIHZpcy5iYXJGaWxsLndpZHRoID0gTWF0aC5tYXgoMiwgTWF0aC5yb3VuZCg3MCAqIHJhdGlvKSk7XG5cbiAgICAgIGlmIChyYXRpbyA+PSAwLjgpIHtcbiAgICAgICAgdmlzLmJhckZpbGwuc2V0RmlsbFN0eWxlKDB4YTYzYTMyLCAxKTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGE2M2EzMiwgMC40NSArIDAuNSAqIHB1bHNlKTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRGaWxsU3R5bGUoMHhhNjNhMzIsIDAuMTIgKyAwLjA4ICogcHVsc2UpO1xuICAgICAgfSBlbHNlIGlmIChyYXRpbyA+PSAwLjU1KSB7XG4gICAgICAgIHZpcy5iYXJGaWxsLnNldEZpbGxTdHlsZSgweGMyOGEzOCwgMSk7XG4gICAgICAgIHZpcy5hbGVydFJpbmcuc2V0U3Ryb2tlU3R5bGUoMiwgMHhjMjhhMzgsIDAuNDUpO1xuICAgICAgICB2aXMuYWxlcnRSaW5nLnNldEZpbGxTdHlsZSgweGMyOGEzOCwgMC4wNik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuYmFyRmlsbC5zZXRGaWxsU3R5bGUoMHg0ZjZmNTgsIDEpO1xuICAgICAgICB2aXMuYWxlcnRSaW5nLnNldFN0cm9rZVN0eWxlKDAsIDB4MDAwMDAwLCAwKTtcbiAgICAgICAgdmlzLmFsZXJ0UmluZy5zZXRGaWxsU3R5bGUoMHgwMDAwMDAsIDApO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwYXggPSBNYXRoLmZsb29yKHN0LnBhc3NlbmdlcnMpO1xuICAgICAgdmlzLmNvdW50VGV4dC5zZXRUZXh0KHN0LnRlbnRUaW1lciA+IDAgPyBgJHtwYXh9LyR7c3QubWF4Q2FwYWNpdHl9IFx1MjYwNWAgOiBgJHtwYXh9LyR7c3QubWF4Q2FwYWNpdHl9YCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVHJhaW5zKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgdHIgb2YgdGhpcy5zaW0udHJhaW5zKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKHRyLmlkKTtcbiAgICAgIGxldCBzcCA9IHRoaXMudHJhaW5TcHJpdGVzLmdldCh0ci5pZCk7XG4gICAgICBpZiAoIXNwKSB7XG4gICAgICAgIHNwID0gdGhpcy5hZGQuaW1hZ2UodHIueCwgdHIueSwgJ3RyYWluX2xvY29tb3RpdmUnKS5zZXREaXNwbGF5U2l6ZSg1NCwgMTUpLnNldERlcHRoKDEyKTtcbiAgICAgICAgdGhpcy50cmFpblNwcml0ZXMuc2V0KHRyLmlkLCBzcCk7XG4gICAgICB9XG4gICAgICBzcC5zZXRQb3NpdGlvbih0ci54LCB0ci55KTtcbiAgICAgIC8vIFNwcml0ZSBmYWNlcyBsZWZ0IGluIHNvdXJjZSBQTkcgLT4gYWRkIE1hdGguUEkgc28gY2hpbW5leSBsZWFkcyBmb3J3YXJkIGFsb25nIHRyYXZlbCBkaXJlY3Rpb25cbiAgICAgIHNwLnNldFJvdGF0aW9uKHRyLmFuZ2xlICsgTWF0aC5QSSk7XG4gICAgICBpZiAodHIuc3RhdGUgPT09ICdpbnNwZWN0aW5nJykge1xuICAgICAgICBzcC5zZXRUaW50KDB4ZjBkNWE4KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwLmNsZWFyVGludCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcF0gb2YgdGhpcy50cmFpblNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy50cmFpblNwcml0ZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUZsb2F0aW5nTm90ZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmZsb2F0aW5nSXRlbXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGl0ZW0gPSB0aGlzLmZsb2F0aW5nSXRlbXNbaV07XG4gICAgICBpdGVtLmFnZSArPSBkdDtcbiAgICAgIGl0ZW0udGV4dC5zZXRZKGl0ZW0uc3RhcnRZIC0gaXRlbS5hZ2UgKiAyNCk7XG4gICAgICBpdGVtLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMSAtIGl0ZW0uYWdlIC8gMS40NSkpO1xuICAgICAgaWYgKGl0ZW0uYWdlID49IDEuNDUpIHtcbiAgICAgICAgaXRlbS50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5mbG9hdGluZ0l0ZW1zLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyAtLS0gVmVjdG9yIGNhcnRvZ3JhcGh5IGhlbHBlcnMgLS0tXG5cbiAgcHJpdmF0ZSBzdHJva2VQb2x5bGluZShnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHB0czogVmVjMltdKTogdm9pZCB7XG4gICAgaWYgKHB0cy5sZW5ndGggPCAyKSByZXR1cm47XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhwdHNbMF0ueCwgcHRzWzBdLnkpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBnLmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgIH1cbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZFBvbHlsaW5lKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBwdHM6IFZlYzJbXSxcbiAgICBkYXNoTGVuOiBudW1iZXIsXG4gICAgZ2FwTGVuOiBudW1iZXIsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgZy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgbGV0IGRyYXcgPSB0cnVlO1xuICAgIGxldCByZW1haW4gPSBkYXNoTGVuO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgbGV0IHgwID0gcHRzW2ldLng7XG4gICAgICBsZXQgeTAgPSBwdHNbaV0ueTtcbiAgICAgIGNvbnN0IHgxID0gcHRzW2kgKyAxXS54O1xuICAgICAgY29uc3QgeTEgPSBwdHNbaSArIDFdLnk7XG4gICAgICBsZXQgc2VnTGVuID0gTWF0aC5oeXBvdCh4MSAtIHgwLCB5MSAtIHkwKTtcbiAgICAgIGlmIChzZWdMZW4gPCAwLjAwMSkgY29udGludWU7XG4gICAgICBjb25zdCB1eCA9ICh4MSAtIHgwKSAvIHNlZ0xlbjtcbiAgICAgIGNvbnN0IHV5ID0gKHkxIC0geTApIC8gc2VnTGVuO1xuXG4gICAgICB3aGlsZSAoc2VnTGVuID4gMCkge1xuICAgICAgICBjb25zdCBzdGVwID0gTWF0aC5taW4oc2VnTGVuLCByZW1haW4pO1xuICAgICAgICBjb25zdCBueCA9IHgwICsgdXggKiBzdGVwO1xuICAgICAgICBjb25zdCBueSA9IHkwICsgdXkgKiBzdGVwO1xuICAgICAgICBpZiAoZHJhdykge1xuICAgICAgICAgIGcubGluZUJldHdlZW4oeDAsIHkwLCBueCwgbnkpO1xuICAgICAgICB9XG4gICAgICAgIHgwID0gbng7XG4gICAgICAgIHkwID0gbnk7XG4gICAgICAgIHNlZ0xlbiAtPSBzdGVwO1xuICAgICAgICByZW1haW4gLT0gc3RlcDtcbiAgICAgICAgaWYgKHJlbWFpbiA8PSAwLjAwMSkge1xuICAgICAgICAgIGRyYXcgPSAhZHJhdztcbiAgICAgICAgICByZW1haW4gPSBkcmF3ID8gZGFzaExlbiA6IGdhcExlbjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NsZWVwZXJzKGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgcHRzOiBWZWMyW10sIHNwYWNpbmc6IG51bWJlciwgaGFsZldpZHRoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBnLmxpbmVTdHlsZSgxLjQsIDB4NWM1MzQ2LCAwLjcpO1xuICAgIGxldCBkaXN0QWNjID0gMDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHB0cy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSBwdHNbaV07XG4gICAgICBjb25zdCBiID0gcHRzW2kgKyAxXTtcbiAgICAgIGNvbnN0IGR4ID0gYi54IC0gYS54O1xuICAgICAgY29uc3QgZHkgPSBiLnkgLSBhLnk7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAobGVuIDwgMC4wMDEpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgbnggPSAtZHkgLyBsZW47XG4gICAgICBjb25zdCBueSA9IGR4IC8gbGVuO1xuICAgICAgbGV0IGQgPSBzcGFjaW5nIC0gZGlzdEFjYztcbiAgICAgIHdoaWxlIChkIDw9IGxlbikge1xuICAgICAgICBjb25zdCBweCA9IGEueCArIChkeCAvIGxlbikgKiBkO1xuICAgICAgICBjb25zdCBweSA9IGEueSArIChkeSAvIGxlbikgKiBkO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKHB4IC0gbnggKiBoYWxmV2lkdGgsIHB5IC0gbnkgKiBoYWxmV2lkdGgsIHB4ICsgbnggKiBoYWxmV2lkdGgsIHB5ICsgbnkgKiBoYWxmV2lkdGgpO1xuICAgICAgICBkICs9IHNwYWNpbmc7XG4gICAgICB9XG4gICAgICBkaXN0QWNjID0gKGRpc3RBY2MgKyBsZW4pICUgc3BhY2luZztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdGbG93UHVsc2VzKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBwdHM6IFZlYzJbXSxcbiAgICBvZmZzZXQ6IG51bWJlcixcbiAgICBzcGFjaW5nOiBudW1iZXIsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGcubGluZVN0eWxlKHdpZHRoLCBjb2xvciwgMC43Mik7XG4gICAgY29uc3QgcHVsc2VMZW4gPSAxMTtcbiAgICBsZXQgdG90YWwgPSAwO1xuICAgIGNvbnN0IHNoaWZ0ID0gKChvZmZzZXQgJSBzcGFjaW5nKSArIHNwYWNpbmcpICUgc3BhY2luZztcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3QgYSA9IHB0c1tpXTtcbiAgICAgIGNvbnN0IGIgPSBwdHNbaSArIDFdO1xuICAgICAgY29uc3QgZHggPSBiLnggLSBhLng7XG4gICAgICBjb25zdCBkeSA9IGIueSAtIGEueTtcbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgIGlmIChsZW4gPCAwLjAwMSkgY29udGludWU7XG4gICAgICBjb25zdCB1eCA9IGR4IC8gbGVuO1xuICAgICAgY29uc3QgdXkgPSBkeSAvIGxlbjtcblxuICAgICAgbGV0IHBvcyA9IHNwYWNpbmcgLSAoKHRvdGFsIC0gc2hpZnQpICUgc3BhY2luZyArIHNwYWNpbmcpICUgc3BhY2luZztcbiAgICAgIGlmIChwb3MgPj0gc3BhY2luZykgcG9zIC09IHNwYWNpbmc7XG4gICAgICB3aGlsZSAocG9zIDwgbGVuKSB7XG4gICAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGxlbiwgcG9zICsgcHVsc2VMZW4pO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKGEueCArIHV4ICogcG9zLCBhLnkgKyB1eSAqIHBvcywgYS54ICsgdXggKiBlbmQsIGEueSArIHV5ICogZW5kKTtcbiAgICAgICAgcG9zICs9IHNwYWNpbmc7XG4gICAgICB9XG4gICAgICB0b3RhbCArPSBsZW47XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUge1xuICBDcm9zc2luZ0lkLFxuICBDdXN0b21zQ29uZmlnLFxuICBKdW5jdGlvbkNvbmZpZyxcbiAgU3RhdGlvbkNvbmZpZyxcbiAgU3RhdGlvbklkLFxuICBWZWMyLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9XSURUSCA9IDEyODA7XG5leHBvcnQgY29uc3QgV09STERfSEVJR0hUID0gNzIwO1xuXG5leHBvcnQgY29uc3QgSEVBRFdPUktTX1BPUzogVmVjMiA9IHsgeDogNjM4LCB5OiAxNzYgfTtcblxuLy8gR2VudGx5IG1lYW5kZXJpbmcgMTk0NyBhZG1pbmlzdHJhdGl2ZSBib3VuZGFyeSBsaW5lIGZyb20gbm9ydGggdG8gc291dGhcbmV4cG9ydCBjb25zdCBCT1JERVJfTElORTogVmVjMltdID0gW1xuICB7IHg6IDY0NiwgeTogODAgfSxcbiAgeyB4OiA2NDIsIHk6IDEzNSB9LFxuICB7IHg6IDYzOCwgeTogMTc2IH0sXG4gIHsgeDogNjQ4LCB5OiAyNDUgfSxcbiAgeyB4OiA2NDIsIHk6IDMxOCB9LFxuICB7IHg6IDYzMiwgeTogNDA1IH0sXG4gIHsgeDogNjM4LCB5OiA0OTIgfSxcbiAgeyB4OiA2NDgsIHk6IDU2NSB9LFxuICB7IHg6IDY0MCwgeTogNjMyIH0sXG5dO1xuXG4vLyBWZXJhbmEgUml2ZXIgZmVlZGluZyBkb3duIGZyb20gbm9ydGhlcm4gaGlnaGxhbmRzIHRvIHRoZSBIZWFkd29ya3NcbmV4cG9ydCBjb25zdCBNQUlOX1JJVkVSX1BPSU5UUzogVmVjMltdID0gW1xuICB7IHg6IDYwNCwgeTogNzggfSxcbiAgeyB4OiA2MTYsIHk6IDExMiB9LFxuICB7IHg6IDYzMCwgeTogMTQ2IH0sXG4gIHsgeDogNjM4LCB5OiAxNzYgfSxcbl07XG5cbi8vIFdlc3QgRG9taW5pb24gSXJyaWdhdGlvbiBDYW5hbCBicmFuY2hpbmcgd2VzdCBmcm9tIEhlYWR3b3Jrc1xuZXhwb3J0IGNvbnN0IFdFU1RfQ0FOQUxfUE9JTlRTOiBWZWMyW10gPSBbXG4gIHsgeDogNjM4LCB5OiAxNzYgfSxcbiAgeyB4OiA1NjAsIHk6IDE5MiB9LFxuICB7IHg6IDQ3MiwgeTogMjE0IH0sXG4gIHsgeDogMzc2LCB5OiAyNDYgfSxcbiAgeyB4OiAyNzgsIHk6IDI4MCB9LFxuICB7IHg6IDE2MiwgeTogMzA0IH0sXG4gIHsgeDogNjgsIHk6IDMxOCB9LFxuXTtcblxuLy8gRWFzdCBSZXB1YmxpYyBJcnJpZ2F0aW9uIENhbmFsIGJyYW5jaGluZyBlYXN0IGZyb20gSGVhZHdvcmtzXG5leHBvcnQgY29uc3QgRUFTVF9DQU5BTF9QT0lOVFM6IFZlYzJbXSA9IFtcbiAgeyB4OiA2MzgsIHk6IDE3NiB9LFxuICB7IHg6IDcxOCwgeTogMTkwIH0sXG4gIHsgeDogODA4LCB5OiAyMTIgfSxcbiAgeyB4OiA5MDQsIHk6IDI0NCB9LFxuICB7IHg6IDEwMDIsIHk6IDI3OCB9LFxuICB7IHg6IDExMTgsIHk6IDMwMiB9LFxuICB7IHg6IDEyMTIsIHk6IDMxNiB9LFxuXTtcblxuLy8gU2hvcnQgc291dGhlcm4gdGFpbHdhdGVyIGNoYW5uZWwgYmVsb3cgaGVhZHdvcmtzXG5leHBvcnQgY29uc3QgVEFJTFdBVEVSX1BPSU5UUzogVmVjMltdID0gW1xuICB7IHg6IDYzOCwgeTogMTc2IH0sXG4gIHsgeDogNjM2LCB5OiAyMjIgfSxcbiAgeyB4OiA2MjYsIHk6IDI2MiB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNUQVRJT05TOiBTdGF0aW9uQ29uZmlnW10gPSBbXG4gIHsgaWQ6ICd3ZXN0Z2F0ZScsIG5hbWU6ICdXZXN0Z2F0ZScsIHNpZGU6ICd3ZXN0JywgeDogMTc4LCB5OiAyMjIsIHRhcmdldFN0YXRpb25JZDogJ3ZhbGVuZm9yZCcgfSxcbiAgeyBpZDogJ2JyYWNrZW4nLCBuYW1lOiAnQnJhY2tlbicsIHNpZGU6ICd3ZXN0JywgeDogMTQ4LCB5OiA0MDQsIHRhcmdldFN0YXRpb25JZDogJ2tlc3RyZWwnIH0sXG4gIHsgaWQ6ICdvYWtoYXZlbicsIG5hbWU6ICdPYWtoYXZlbicsIHNpZGU6ICd3ZXN0JywgeDogMTkyLCB5OiA1NTYsIHRhcmdldFN0YXRpb25JZDogJ21hcmxvdycgfSxcbiAgeyBpZDogJ3ZhbGVuZm9yZCcsIG5hbWU6ICdWYWxlbmZvcmQnLCBzaWRlOiAnZWFzdCcsIHg6IDExMDIsIHk6IDIyMiwgdGFyZ2V0U3RhdGlvbklkOiAnd2VzdGdhdGUnIH0sXG4gIHsgaWQ6ICdrZXN0cmVsJywgbmFtZTogJ0tlc3RyZWwnLCBzaWRlOiAnZWFzdCcsIHg6IDExMzIsIHk6IDQwNCwgdGFyZ2V0U3RhdGlvbklkOiAnYnJhY2tlbicgfSxcbiAgeyBpZDogJ21hcmxvdycsIG5hbWU6ICdNYXJsb3cnLCBzaWRlOiAnZWFzdCcsIHg6IDEwODgsIHk6IDU1NiwgdGFyZ2V0U3RhdGlvbklkOiAnb2FraGF2ZW4nIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgSlVOQ1RJT05TOiBKdW5jdGlvbkNvbmZpZ1tdID0gW1xuICB7IGlkOiAnd2VzdF9qY3QnLCBuYW1lOiAnV2VzdCBKdW5jdGlvbicsIHNpZGU6ICd3ZXN0JywgeDogNDIyLCB5OiA0MDQgfSxcbiAgeyBpZDogJ2Vhc3RfamN0JywgbmFtZTogJ0Vhc3QgSnVuY3Rpb24nLCBzaWRlOiAnZWFzdCcsIHg6IDg1OCwgeTogNDA0IH0sXG5dO1xuXG5leHBvcnQgY29uc3QgQ1VTVE9NU19QT1NUUzogQ3VzdG9tc0NvbmZpZ1tdID0gW1xuICB7IGlkOiAnbm9ydGhfY3VzdG9tcycsIG5hbWU6ICdOb3J0aCBDcm9zc2luZycsIHg6IDY0MiwgeTogMzE4IH0sXG4gIHsgaWQ6ICdzb3V0aF9jdXN0b21zJywgbmFtZTogJ1NvdXRoIENyb3NzaW5nJywgeDogNjM4LCB5OiA0OTIgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTdGF0aW9uQ29uZmlnKGlkOiBTdGF0aW9uSWQpOiBTdGF0aW9uQ29uZmlnIHtcbiAgY29uc3QgZm91bmQgPSBTVEFUSU9OUy5maW5kKChzKSA9PiBzLmlkID09PSBpZCk7XG4gIGlmICghZm91bmQpIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBzdGF0aW9uOiAke2lkfWApO1xuICByZXR1cm4gZm91bmQ7XG59XG5cbi8vIFJhaWwgdHJhY2sgc2VnbWVudHMgZm9yIGRyYXdpbmcgdGhlIGNyaXNwIHJhaWx3YXkgbmV0d29ya1xuZXhwb3J0IGludGVyZmFjZSBSYWlsU2VnbWVudCB7XG4gIGlkOiBzdHJpbmc7XG4gIHBvaW50czogVmVjMltdO1xuICBjcm9zc2luZ0lkPzogQ3Jvc3NpbmdJZDtcbiAgc2lkZT86ICd3ZXN0JyB8ICdlYXN0Jztcbn1cblxuZXhwb3J0IGNvbnN0IFJBSUxfU0VHTUVOVFM6IFJhaWxTZWdtZW50W10gPSBbXG4gIC8vIFdlc3Qgc3RhdGlvbnMgLT4gV2VzdCBKdW5jdGlvblxuICB7XG4gICAgaWQ6ICd3X25vcnRoJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogMTc4LCB5OiAyMjIgfSxcbiAgICAgIHsgeDogMjkyLCB5OiAyNDQgfSxcbiAgICAgIHsgeDogMzY4LCB5OiAzMTQgfSxcbiAgICAgIHsgeDogNDIyLCB5OiA0MDQgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3X2NlbnRyYWwnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAxNDgsIHk6IDQwNCB9LFxuICAgICAgeyB4OiAyODAsIHk6IDQwNCB9LFxuICAgICAgeyB4OiA0MjIsIHk6IDQwNCB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3dfc291dGgnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAxOTIsIHk6IDU1NiB9LFxuICAgICAgeyB4OiAzMDIsIHk6IDUzNiB9LFxuICAgICAgeyB4OiAzNzIsIHk6IDQ3NCB9LFxuICAgICAgeyB4OiA0MjIsIHk6IDQwNCB9LFxuICAgIF0sXG4gIH0sXG4gIC8vIENyb3NzLWJvcmRlciBOb3J0aCBDb3JyaWRvciAoV2VzdCBKY3QgLT4gTm9ydGggQ3VzdG9tcyAtPiBFYXN0IEpjdClcbiAge1xuICAgIGlkOiAnY3Jvc3Nfbm9ydGhfdycsXG4gICAgY3Jvc3NpbmdJZDogJ25vcnRoX2N1c3RvbXMnLFxuICAgIHNpZGU6ICd3ZXN0JyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogNDIyLCB5OiA0MDQgfSxcbiAgICAgIHsgeDogNDkyLCB5OiAzNDIgfSxcbiAgICAgIHsgeDogNTY0LCB5OiAzMjAgfSxcbiAgICAgIHsgeDogNjQyLCB5OiAzMTggfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjcm9zc19ub3J0aF9lJyxcbiAgICBjcm9zc2luZ0lkOiAnbm9ydGhfY3VzdG9tcycsXG4gICAgc2lkZTogJ2Vhc3QnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiA2NDIsIHk6IDMxOCB9LFxuICAgICAgeyB4OiA3MjAsIHk6IDMyMCB9LFxuICAgICAgeyB4OiA3ODgsIHk6IDM0MiB9LFxuICAgICAgeyB4OiA4NTgsIHk6IDQwNCB9LFxuICAgIF0sXG4gIH0sXG4gIC8vIENyb3NzLWJvcmRlciBTb3V0aCBDb3JyaWRvciAoV2VzdCBKY3QgLT4gU291dGggQ3VzdG9tcyAtPiBFYXN0IEpjdClcbiAge1xuICAgIGlkOiAnY3Jvc3Nfc291dGhfdycsXG4gICAgY3Jvc3NpbmdJZDogJ3NvdXRoX2N1c3RvbXMnLFxuICAgIHNpZGU6ICd3ZXN0JyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogNDIyLCB5OiA0MDQgfSxcbiAgICAgIHsgeDogNDkyLCB5OiA0NjggfSxcbiAgICAgIHsgeDogNTY0LCB5OiA0OTAgfSxcbiAgICAgIHsgeDogNjM4LCB5OiA0OTIgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjcm9zc19zb3V0aF9lJyxcbiAgICBjcm9zc2luZ0lkOiAnc291dGhfY3VzdG9tcycsXG4gICAgc2lkZTogJ2Vhc3QnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiA2MzgsIHk6IDQ5MiB9LFxuICAgICAgeyB4OiA3MTYsIHk6IDQ5MCB9LFxuICAgICAgeyB4OiA3ODgsIHk6IDQ2OCB9LFxuICAgICAgeyB4OiA4NTgsIHk6IDQwNCB9LFxuICAgIF0sXG4gIH0sXG4gIC8vIEVhc3QgSnVuY3Rpb24gLT4gRWFzdCBzdGF0aW9uc1xuICB7XG4gICAgaWQ6ICdlX25vcnRoJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogODU4LCB5OiA0MDQgfSxcbiAgICAgIHsgeDogOTEyLCB5OiAzMTQgfSxcbiAgICAgIHsgeDogOTg4LCB5OiAyNDQgfSxcbiAgICAgIHsgeDogMTEwMiwgeTogMjIyIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZV9jZW50cmFsJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogODU4LCB5OiA0MDQgfSxcbiAgICAgIHsgeDogMTAwMCwgeTogNDA0IH0sXG4gICAgICB7IHg6IDExMzIsIHk6IDQwNCB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Vfc291dGgnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiA4NTgsIHk6IDQwNCB9LFxuICAgICAgeyB4OiA5MDgsIHk6IDQ3NCB9LFxuICAgICAgeyB4OiA5NzgsIHk6IDUzNiB9LFxuICAgICAgeyB4OiAxMDg4LCB5OiA1NTYgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZnVuY3Rpb24gc2FtcGxlQ2F0bXVsbFJvbShwb2ludHM6IFZlYzJbXSwgc2FtcGxlc1BlclNlZyA9IDE0KTogVmVjMltdIHtcbiAgaWYgKHBvaW50cy5sZW5ndGggPCAyKSByZXR1cm4gcG9pbnRzLnNsaWNlKCk7XG4gIGNvbnN0IG91dDogVmVjMltdID0gW107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IHAwID0gcG9pbnRzW01hdGgubWF4KDAsIGkgLSAxKV07XG4gICAgY29uc3QgcDEgPSBwb2ludHNbaV07XG4gICAgY29uc3QgcDIgPSBwb2ludHNbaSArIDFdO1xuICAgIGNvbnN0IHAzID0gcG9pbnRzW01hdGgubWluKHBvaW50cy5sZW5ndGggLSAxLCBpICsgMildO1xuICAgIGZvciAobGV0IHMgPSAwOyBzIDwgc2FtcGxlc1BlclNlZzsgcysrKSB7XG4gICAgICBjb25zdCB0ID0gcyAvIHNhbXBsZXNQZXJTZWc7XG4gICAgICBjb25zdCB0MiA9IHQgKiB0O1xuICAgICAgY29uc3QgdDMgPSB0MiAqIHQ7XG4gICAgICBjb25zdCB4ID1cbiAgICAgICAgMC41ICpcbiAgICAgICAgKDIgKiBwMS54ICtcbiAgICAgICAgICAoLXAwLnggKyBwMi54KSAqIHQgK1xuICAgICAgICAgICgyICogcDAueCAtIDUgKiBwMS54ICsgNCAqIHAyLnggLSBwMy54KSAqIHQyICtcbiAgICAgICAgICAoLXAwLnggKyAzICogcDEueCAtIDMgKiBwMi54ICsgcDMueCkgKiB0Myk7XG4gICAgICBjb25zdCB5ID1cbiAgICAgICAgMC41ICpcbiAgICAgICAgKDIgKiBwMS55ICtcbiAgICAgICAgICAoLXAwLnkgKyBwMi55KSAqIHQgK1xuICAgICAgICAgICgyICogcDAueSAtIDUgKiBwMS55ICsgNCAqIHAyLnkgLSBwMy55KSAqIHQyICtcbiAgICAgICAgICAoLXAwLnkgKyAzICogcDEueSAtIDMgKiBwMi55ICsgcDMueSkgKiB0Myk7XG4gICAgICBvdXQucHVzaCh7IHgsIHkgfSk7XG4gICAgfVxuICB9XG4gIG91dC5wdXNoKHBvaW50c1twb2ludHMubGVuZ3RoIC0gMV0pO1xuICByZXR1cm4gb3V0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRTbW9vdGhQb2x5bGluZShwb2ludHM6IFZlYzJbXSwgc2FtcGxlc1BlclNlZyA9IDEyKTogVmVjMltdIHtcbiAgcmV0dXJuIHNhbXBsZUNhdG11bGxSb20ocG9pbnRzLCBzYW1wbGVzUGVyU2VnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkVHJhaW5Sb3V0ZShcbiAgb3JpZ2luSWQ6IFN0YXRpb25JZCxcbiAgZGVzdElkOiBTdGF0aW9uSWQsXG4gIGNyb3NzaW5nSWQ6IENyb3NzaW5nSWRcbik6IHsgd2F5cG9pbnRzOiBWZWMyW107IGNyb3NzaW5nSW5kZXg6IG51bWJlciB9IHtcbiAgY29uc3Qgb3JpZ2luID0gZ2V0U3RhdGlvbkNvbmZpZyhvcmlnaW5JZCk7XG4gIGNvbnN0IHNlZ0J5SWQgPSAoaWQ6IHN0cmluZykgPT4ge1xuICAgIGNvbnN0IHMgPSBSQUlMX1NFR01FTlRTLmZpbmQoKHIpID0+IHIuaWQgPT09IGlkKTtcbiAgICBpZiAoIXMpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyByYWlsIHNlZ21lbnQ6ICR7aWR9YCk7XG4gICAgcmV0dXJuIHMucG9pbnRzO1xuICB9O1xuXG4gIGNvbnN0IHN0YXRpb25Ub0pjdDogUmVjb3JkPFN0YXRpb25JZCwgVmVjMltdPiA9IHtcbiAgICB3ZXN0Z2F0ZTogc2VnQnlJZCgnd19ub3J0aCcpLFxuICAgIGJyYWNrZW46IHNlZ0J5SWQoJ3dfY2VudHJhbCcpLFxuICAgIG9ha2hhdmVuOiBzZWdCeUlkKCd3X3NvdXRoJyksXG4gICAgdmFsZW5mb3JkOiBzZWdCeUlkKCdlX25vcnRoJykuc2xpY2UoKS5yZXZlcnNlKCksXG4gICAga2VzdHJlbDogc2VnQnlJZCgnZV9jZW50cmFsJykuc2xpY2UoKS5yZXZlcnNlKCksXG4gICAgbWFybG93OiBzZWdCeUlkKCdlX3NvdXRoJykuc2xpY2UoKS5yZXZlcnNlKCksXG4gIH07XG5cbiAgY29uc3QgamN0VG9TdGF0aW9uOiBSZWNvcmQ8U3RhdGlvbklkLCBWZWMyW10+ID0ge1xuICAgIHdlc3RnYXRlOiBzZWdCeUlkKCd3X25vcnRoJykuc2xpY2UoKS5yZXZlcnNlKCksXG4gICAgYnJhY2tlbjogc2VnQnlJZCgnd19jZW50cmFsJykuc2xpY2UoKS5yZXZlcnNlKCksXG4gICAgb2FraGF2ZW46IHNlZ0J5SWQoJ3dfc291dGgnKS5zbGljZSgpLnJldmVyc2UoKSxcbiAgICB2YWxlbmZvcmQ6IHNlZ0J5SWQoJ2Vfbm9ydGgnKSxcbiAgICBrZXN0cmVsOiBzZWdCeUlkKCdlX2NlbnRyYWwnKSxcbiAgICBtYXJsb3c6IHNlZ0J5SWQoJ2Vfc291dGgnKSxcbiAgfTtcblxuICBjb25zdCBsZWcxID0gYnVpbGRTbW9vdGhQb2x5bGluZShzdGF0aW9uVG9KY3Rbb3JpZ2luSWRdLCAxMCk7XG5cbiAgbGV0IGNyb3NzMTogVmVjMltdO1xuICBsZXQgY3Jvc3MyOiBWZWMyW107XG4gIGlmIChvcmlnaW4uc2lkZSA9PT0gJ3dlc3QnKSB7XG4gICAgaWYgKGNyb3NzaW5nSWQgPT09ICdub3J0aF9jdXN0b21zJykge1xuICAgICAgY3Jvc3MxID0gYnVpbGRTbW9vdGhQb2x5bGluZShzZWdCeUlkKCdjcm9zc19ub3J0aF93JyksIDEwKTtcbiAgICAgIGNyb3NzMiA9IGJ1aWxkU21vb3RoUG9seWxpbmUoc2VnQnlJZCgnY3Jvc3Nfbm9ydGhfZScpLCAxMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNyb3NzMSA9IGJ1aWxkU21vb3RoUG9seWxpbmUoc2VnQnlJZCgnY3Jvc3Nfc291dGhfdycpLCAxMCk7XG4gICAgICBjcm9zczIgPSBidWlsZFNtb290aFBvbHlsaW5lKHNlZ0J5SWQoJ2Nyb3NzX3NvdXRoX2UnKSwgMTApO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBpZiAoY3Jvc3NpbmdJZCA9PT0gJ25vcnRoX2N1c3RvbXMnKSB7XG4gICAgICBjcm9zczEgPSBidWlsZFNtb290aFBvbHlsaW5lKHNlZ0J5SWQoJ2Nyb3NzX25vcnRoX2UnKS5zbGljZSgpLnJldmVyc2UoKSwgMTApO1xuICAgICAgY3Jvc3MyID0gYnVpbGRTbW9vdGhQb2x5bGluZShzZWdCeUlkKCdjcm9zc19ub3J0aF93Jykuc2xpY2UoKS5yZXZlcnNlKCksIDEwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY3Jvc3MxID0gYnVpbGRTbW9vdGhQb2x5bGluZShzZWdCeUlkKCdjcm9zc19zb3V0aF9lJykuc2xpY2UoKS5yZXZlcnNlKCksIDEwKTtcbiAgICAgIGNyb3NzMiA9IGJ1aWxkU21vb3RoUG9seWxpbmUoc2VnQnlJZCgnY3Jvc3Nfc291dGhfdycpLnNsaWNlKCkucmV2ZXJzZSgpLCAxMCk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgbGVnMyA9IGJ1aWxkU21vb3RoUG9seWxpbmUoamN0VG9TdGF0aW9uW2Rlc3RJZF0sIDEwKTtcblxuICBjb25zdCBjb21iaW5lZDogVmVjMltdID0gW1xuICAgIC4uLmxlZzEsXG4gICAgLi4uY3Jvc3MxLnNsaWNlKDEpLFxuICBdO1xuICBjb25zdCBjcm9zc2luZ0luZGV4ID0gY29tYmluZWQubGVuZ3RoIC0gMTtcbiAgY29tYmluZWQucHVzaCguLi5jcm9zczIuc2xpY2UoMSksIC4uLmxlZzMuc2xpY2UoMSkpO1xuXG4gIHJldHVybiB7IHdheXBvaW50czogY29tYmluZWQsIGNyb3NzaW5nSW5kZXggfTtcbn1cbiIsICJpbXBvcnQge1xuICBDVVNUT01TX1BPU1RTLFxuICBIRUFEV09SS1NfUE9TLFxuICBKVU5DVElPTlMsXG4gIFNUQVRJT05TLFxuICBidWlsZFRyYWluUm91dGUsXG4gIGdldFN0YXRpb25Db25maWcsXG59IGZyb20gJy4uL2RhdGEvY29ycmlkb3JNYXAnO1xuaW1wb3J0IHR5cGUge1xuICBCdWxsZXRpblN0YXRlLFxuICBDcm9zc2luZ0lkLFxuICBDdXN0b21zU3RhdGUsXG4gIEdhbWVTY3JlZW4sXG4gIEhlYWR3b3Jrc1N0YXRlLFxuICBKdW5jdGlvbklkLFxuICBKdW5jdGlvblN0YXRlLFxuICBTaW1FdmVudENhbGxiYWNrcyxcbiAgU3RhdGlvbklkLFxuICBTdGF0aW9uU3RhdGUsXG4gIFRvb2xNb2RlLFxuICBUcmFpbkVudGl0eSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVE9UQUxfREFZUyA9IDU7XG5leHBvcnQgY29uc3QgU0VDT05EU19QRVJfREFZID0gMzQ7IC8vIDE3MHMgKH4ybTUwcykgYXQgMXggc3BlZWRcbmV4cG9ydCBjb25zdCBNQVhfVFJBSU5TID0gNTtcbmV4cG9ydCBjb25zdCBNQVhfVEVOVFMgPSAzO1xuZXhwb3J0IGNvbnN0IE1BWF9MSUFJU09OUyA9IDI7XG5leHBvcnQgY29uc3QgVFJFQVRZX0NPU1QgPSA0NTtcbmV4cG9ydCBjb25zdCBUUkVBVFlfRFVSQVRJT04gPSAyMDtcblxuaW50ZXJmYWNlIFNjaGVkdWxlZEV2ZW50IHtcbiAgdGltZTogbnVtYmVyO1xuICBmaXJlZDogYm9vbGVhbjtcbiAgdHJpZ2dlcjogKCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIENvcnJpZG9yU2ltdWxhdGlvbiB7XG4gIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHRvb2w6IFRvb2xNb2RlID0gJ2Rpc3BhdGNoJztcbiAgcGF1c2VkID0gZmFsc2U7XG4gIHNwZWVkTXVsdGlwbGllcjogMSB8IDIgPSAxO1xuXG4gIGVsYXBzZWQgPSAwOyAvLyB0b3RhbCBzZWNvbmRzIGluIHNoaWZ0XG4gIGRheSA9IDE7XG4gIHN0YWJpbGl0eSA9IDg1O1xuICBzY29yZSA9IDA7XG4gIHBhc3NlbmdlcnNDbGVhcmVkID0gMDtcbiAgZ29vZHdpbGwgPSA2MDtcblxuICBhZHZhbmNlU2NoZWR1bGVUaW1lciA9IDA7XG4gIGpvaW50Q2FuYWxUaW1lciA9IDA7XG5cbiAgc3RhdGlvbnM6IFN0YXRpb25TdGF0ZVtdID0gW107XG4gIGp1bmN0aW9uczogSnVuY3Rpb25TdGF0ZVtdID0gW107XG4gIGN1c3RvbXM6IEN1c3RvbXNTdGF0ZVtdID0gW107XG4gIGhlYWR3b3JrczogSGVhZHdvcmtzU3RhdGU7XG4gIHRyYWluczogVHJhaW5FbnRpdHlbXSA9IFtdO1xuICBidWxsZXRpbjogQnVsbGV0aW5TdGF0ZTtcblxuICBwcml2YXRlIG5leHRUcmFpbklkID0gMTtcbiAgcHJpdmF0ZSBldmVudHM6IFNjaGVkdWxlZEV2ZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IFNpbUV2ZW50Q2FsbGJhY2tzO1xuICBwcml2YXRlIGFtYmllbnRUaW1lciA9IDA7XG4gIHByaXZhdGUgYWxlcnRDb29sZG93biA9IDA7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBTaW1FdmVudENhbGxiYWNrcyA9IHt9KSB7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG4gICAgdGhpcy5oZWFkd29ya3MgPSB0aGlzLmNyZWF0ZUluaXRpYWxIZWFkd29ya3MoKTtcbiAgICB0aGlzLmJ1bGxldGluID0ge1xuICAgICAgdGFnOiAnRElTUEFUQ0gnLFxuICAgICAgdGV4dDogJ1NlbGVjdCBhbnkgc3RhdGlvbiB0byBkaXNwYXRjaCBhbiBleHByZXNzIHRyYWluIGFjcm9zcyB0aGUgMTk0NyBib3VuZGFyeS4nLFxuICAgICAgdG9uZTogJ2luZm8nLFxuICAgICAgdGltZXI6IDEwLFxuICAgIH07XG4gICAgdGhpcy5yZXNldFdvcmxkKCd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsSGVhZHdvcmtzKCk6IEhlYWR3b3Jrc1N0YXRlIHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogSEVBRFdPUktTX1BPUy54LFxuICAgICAgeTogSEVBRFdPUktTX1BPUy55LFxuICAgICAgd2VzdFJhdGlvOiAwLjUsXG4gICAgICBpbmZsb3dSYXRlOiAxLjAsXG4gICAgICBkcm91Z2h0VGltZXI6IDAsXG4gICAgICBkaXNwdXRlU2lkZTogbnVsbCxcbiAgICAgIGRpc3B1dGVUaW1lcjogMCxcbiAgICAgIGxpYWlzb25UaW1lcjogMCxcbiAgICAgIHdlc3RXYXRlcjogNzQsXG4gICAgICBlYXN0V2F0ZXI6IDc0LFxuICAgIH07XG4gIH1cblxuICByZXNldFdvcmxkKHRhcmdldFNjcmVlbjogR2FtZVNjcmVlbiA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gdGFyZ2V0U2NyZWVuO1xuICAgIHRoaXMudG9vbCA9ICdkaXNwYXRjaCc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLmRheSA9IDE7XG4gICAgdGhpcy5zdGFiaWxpdHkgPSA4NTtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnBhc3NlbmdlcnNDbGVhcmVkID0gMDtcbiAgICB0aGlzLmdvb2R3aWxsID0gNjA7XG4gICAgdGhpcy5hZHZhbmNlU2NoZWR1bGVUaW1lciA9IDA7XG4gICAgdGhpcy5qb2ludENhbmFsVGltZXIgPSAwO1xuICAgIHRoaXMudHJhaW5zID0gW107XG4gICAgdGhpcy5hbWJpZW50VGltZXIgPSAwO1xuICAgIHRoaXMuYWxlcnRDb29sZG93biA9IDA7XG5cbiAgICB0aGlzLnN0YXRpb25zID0gU1RBVElPTlMubWFwKChjZmcsIGlkeCkgPT4gKHtcbiAgICAgIGlkOiBjZmcuaWQsXG4gICAgICBuYW1lOiBjZmcubmFtZSxcbiAgICAgIHNpZGU6IGNmZy5zaWRlLFxuICAgICAgeDogY2ZnLngsXG4gICAgICB5OiBjZmcueSxcbiAgICAgIHBhc3NlbmdlcnM6IHRhcmdldFNjcmVlbiA9PT0gJ3BsYXlpbmcnID8gMTggKyAoaWR4ICUgMykgKiA4IDogMjQsXG4gICAgICBtYXhDYXBhY2l0eTogMTAwLFxuICAgICAgdGVudFRpbWVyOiAwLFxuICAgICAgZGlzcGF0Y2hlZFJlY2VudGx5OiAwLFxuICAgIH0pKTtcblxuICAgIHRoaXMuanVuY3Rpb25zID0gSlVOQ1RJT05TLm1hcCgoY2ZnKSA9PiAoe1xuICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgIG5hbWU6IGNmZy5uYW1lLFxuICAgICAgc2lkZTogY2ZnLnNpZGUsXG4gICAgICB4OiBjZmcueCxcbiAgICAgIHk6IGNmZy55LFxuICAgICAgcm91dGU6IGNmZy5zaWRlID09PSAnd2VzdCcgPyAnbm9ydGhfY3VzdG9tcycgOiAnc291dGhfY3VzdG9tcycsXG4gICAgfSkpO1xuXG4gICAgdGhpcy5jdXN0b21zID0gQ1VTVE9NU19QT1NUUy5tYXAoKGNmZykgPT4gKHtcbiAgICAgIGlkOiBjZmcuaWQsXG4gICAgICBuYW1lOiBjZmcubmFtZSxcbiAgICAgIHg6IGNmZy54LFxuICAgICAgeTogY2ZnLnksXG4gICAgICBkZWxheVRpbWVyOiAwLFxuICAgICAgbGlhaXNvblRpbWVyOiAwLFxuICAgICAgcXVldWVDb3VudDogMCxcbiAgICB9KSk7XG5cbiAgICB0aGlzLmhlYWR3b3JrcyA9IHRoaXMuY3JlYXRlSW5pdGlhbEhlYWR3b3JrcygpO1xuXG4gICAgdGhpcy5idWxsZXRpbiA9IHtcbiAgICAgIHRhZzogJ0RBWSAxJyxcbiAgICAgIHRleHQ6ICdBdWd1c3QgMTUsIDE5NDcgXHUyMDE0IENsaWNrIHN0YXRpb25zIHRvIGRpc3BhdGNoIHRyYWluczsgYmFsYW5jZSBWZXJhbmEgSGVhZHdvcmtzIHdhdGVyLicsXG4gICAgICB0b25lOiAnaW5mbycsXG4gICAgICB0aW1lcjogMTQsXG4gICAgfTtcblxuICAgIHRoaXMuYnVpbGRTY2hlZHVsZSgpO1xuXG4gICAgaWYgKHRhcmdldFNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgLy8gU3Bhd24gdHdvIHNjZW5pYyB0cmFpbnMgaW1tZWRpYXRlbHkgc28gdGhlIHRpdGxlIGJhY2tkcm9wIGlzIGFsaXZlXG4gICAgICB0aGlzLnNwYXduVHJhaW4oJ3dlc3RnYXRlJywgJ25vcnRoX2N1c3RvbXMnLCB0cnVlKTtcbiAgICAgIHRoaXMuc3Bhd25UcmFpbignbWFybG93JywgJ3NvdXRoX2N1c3RvbXMnLCB0cnVlKTtcbiAgICB9XG4gIH1cblxuICBzdGFydE5ld1NoaWZ0KCk6IHZvaWQge1xuICAgIHRoaXMucmVzZXRXb3JsZCgncGxheWluZycpO1xuICB9XG5cbiAgZ2V0IGF2YWlsYWJsZVRyYWlucygpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLm1heCgwLCBNQVhfVFJBSU5TIC0gdGhpcy50cmFpbnMubGVuZ3RoKTtcbiAgfVxuXG4gIGdldCBhdmFpbGFibGVUZW50cygpOiBudW1iZXIge1xuICAgIGNvbnN0IGRlcGxveWVkID0gdGhpcy5zdGF0aW9ucy5maWx0ZXIoKHMpID0+IHMudGVudFRpbWVyID4gMCkubGVuZ3RoO1xuICAgIHJldHVybiBNYXRoLm1heCgwLCBNQVhfVEVOVFMgLSBkZXBsb3llZCk7XG4gIH1cblxuICBnZXQgYXZhaWxhYmxlTGlhaXNvbnMoKTogbnVtYmVyIHtcbiAgICBjb25zdCBvbkN1c3RvbXMgPSB0aGlzLmN1c3RvbXMuZmlsdGVyKChjKSA9PiBjLmxpYWlzb25UaW1lciA+IDApLmxlbmd0aDtcbiAgICBjb25zdCBvbkRhbSA9IHRoaXMuaGVhZHdvcmtzLmxpYWlzb25UaW1lciA+IDAgPyAxIDogMDtcbiAgICByZXR1cm4gTWF0aC5tYXgoMCwgTUFYX0xJQUlTT05TIC0gb25DdXN0b21zIC0gb25EYW0pO1xuICB9XG5cbiAgZ2V0U3RhdGlvbihpZDogU3RhdGlvbklkKTogU3RhdGlvblN0YXRlIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGlvbnMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpO1xuICAgIGlmICghc3QpIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBzdGF0aW9uICR7aWR9YCk7XG4gICAgcmV0dXJuIHN0O1xuICB9XG5cbiAgZ2V0SnVuY3Rpb24oaWQ6IEp1bmN0aW9uSWQpOiBKdW5jdGlvblN0YXRlIHtcbiAgICBjb25zdCBqID0gdGhpcy5qdW5jdGlvbnMuZmluZCgoeCkgPT4geC5pZCA9PT0gaWQpO1xuICAgIGlmICghaikgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIGp1bmN0aW9uICR7aWR9YCk7XG4gICAgcmV0dXJuIGo7XG4gIH1cblxuICBnZXRDdXN0b21zKGlkOiBDcm9zc2luZ0lkKTogQ3VzdG9tc1N0YXRlIHtcbiAgICBjb25zdCBjID0gdGhpcy5jdXN0b21zLmZpbmQoKHgpID0+IHguaWQgPT09IGlkKTtcbiAgICBpZiAoIWMpIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBjdXN0b21zICR7aWR9YCk7XG4gICAgcmV0dXJuIGM7XG4gIH1cblxuICBzZXRUb29sKHRvb2w6IFRvb2xNb2RlKTogdm9pZCB7XG4gICAgdGhpcy50b29sID0gdG9vbDtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdjbGljaycpO1xuICB9XG5cbiAgdG9nZ2xlUGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnBhdXNlZCA9ICF0aGlzLnBhdXNlZDtcbiAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdjbGljaycpO1xuICB9XG5cbiAgdG9nZ2xlU3BlZWQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IHRoaXMuc3BlZWRNdWx0aXBsaWVyID09PSAxID8gMiA6IDE7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignY2xpY2snKTtcbiAgfVxuXG4gIHNldEJ1bGxldGluKHRhZzogc3RyaW5nLCB0ZXh0OiBzdHJpbmcsIHRvbmU6ICdpbmZvJyB8ICd3YXJuJyB8ICdnb29kJywgZHVyYXRpb24gPSA5KTogdm9pZCB7XG4gICAgdGhpcy5idWxsZXRpbiA9IHsgdGFnLCB0ZXh0LCB0b25lLCB0aW1lcjogZHVyYXRpb24gfTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTY2hlZHVsZSgpOiB2b2lkIHtcbiAgICB0aGlzLmV2ZW50cyA9IFtcbiAgICAgIHtcbiAgICAgICAgdGltZTogMjIsXG4gICAgICAgIGZpcmVkOiBmYWxzZSxcbiAgICAgICAgdHJpZ2dlcjogKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IG5jID0gdGhpcy5nZXRDdXN0b21zKCdub3J0aF9jdXN0b21zJyk7XG4gICAgICAgICAgbmMuZGVsYXlUaW1lciA9IDI0O1xuICAgICAgICAgIHRoaXMuc2V0QnVsbGV0aW4oXG4gICAgICAgICAgICAnQ1VTVE9NUyBERUxBWScsXG4gICAgICAgICAgICAnTm9ydGggQ3Jvc3NpbmcgcGFwZXJ3b3JrIGJhY2tsb2chIENsaWNrIEp1bmN0aW9ucyB0byBkaXZlcnQgU291dGggb3IgYXNzaWduIGEgTGlhaXNvbi4nLFxuICAgICAgICAgICAgJ3dhcm4nLFxuICAgICAgICAgICAgMTJcbiAgICAgICAgICApO1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ2FsZXJ0Jyk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0aW1lOiBTRUNPTkRTX1BFUl9EQVkgKiAxICsgNCxcbiAgICAgICAgZmlyZWQ6IGZhbHNlLFxuICAgICAgICB0cmlnZ2VyOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zZXRCdWxsZXRpbihcbiAgICAgICAgICAgICdEQVkgMicsXG4gICAgICAgICAgICAnQXVnIDE2IFx1MjAxNCBDcm9zcy1ib3JkZXIgcGFzc2VuZ2VyIHZvbHVtZSByaXNpbmcuIFBpdGNoIFN1cHBvcnQgVGVudHMgYXQgYnVzeSBkZXBvdHMuJyxcbiAgICAgICAgICAgICdpbmZvJyxcbiAgICAgICAgICAgIDEwXG4gICAgICAgICAgKTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRpbWU6IFNFQ09ORFNfUEVSX0RBWSAqIDEgKyAxOCxcbiAgICAgICAgZmlyZWQ6IGZhbHNlLFxuICAgICAgICB0cmlnZ2VyOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5oZWFkd29ya3MuZGlzcHV0ZVNpZGUgPSAnZWFzdCc7XG4gICAgICAgICAgdGhpcy5oZWFkd29ya3MuZGlzcHV0ZVRpbWVyID0gMjQ7XG4gICAgICAgICAgdGhpcy5zZXRCdWxsZXRpbihcbiAgICAgICAgICAgICdDQU5BTCBESVNQVVRFJyxcbiAgICAgICAgICAgICdFYXN0IFJlcHVibGljIHJlcXVlc3RzIGhpZ2hlciBpcnJpZ2F0aW9uIGZsb3chIFNoaWZ0IFNsdWljZSBFKyBvciBkZXBsb3kgTGlhaXNvbiB0byBIZWFkd29ya3MuJyxcbiAgICAgICAgICAgICd3YXJuJyxcbiAgICAgICAgICAgIDEyXG4gICAgICAgICAgKTtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdhbGVydCcpO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdGltZTogU0VDT05EU19QRVJfREFZICogMiArIDQsXG4gICAgICAgIGZpcmVkOiBmYWxzZSxcbiAgICAgICAgdHJpZ2dlcjogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuaGVhZHdvcmtzLmRyb3VnaHRUaW1lciA9IDI4O1xuICAgICAgICAgIHRoaXMuc2V0QnVsbGV0aW4oXG4gICAgICAgICAgICAnRFJPVUdIVCBBTEVSVCcsXG4gICAgICAgICAgICAnRGF5IDM6IExhdGUtc3VtbWVyIFZlcmFuYSBSaXZlciBkcm9wISBCYWxhbmNlIHNsdWljZSBnYXRlcyBvciBlbmFjdCBKb2ludCBDYW5hbCBUcmVhdHkuJyxcbiAgICAgICAgICAgICd3YXJuJyxcbiAgICAgICAgICAgIDEyXG4gICAgICAgICAgKTtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdhbGVydCcpO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdGltZTogU0VDT05EU19QRVJfREFZICogMiArIDI0LFxuICAgICAgICBmaXJlZDogZmFsc2UsXG4gICAgICAgIHRyaWdnZXI6ICgpID0+IHtcbiAgICAgICAgICBjb25zdCBzYyA9IHRoaXMuZ2V0Q3VzdG9tcygnc291dGhfY3VzdG9tcycpO1xuICAgICAgICAgIHNjLmRlbGF5VGltZXIgPSAyNDtcbiAgICAgICAgICB0aGlzLnNldEJ1bGxldGluKFxuICAgICAgICAgICAgJ0JPUkRFUiBCQUNLTE9HJyxcbiAgICAgICAgICAgICdTb3V0aCBDcm9zc2luZyBpbnNwZWN0aW9uIGRlbGF5ISBEaXZlcnQgdmlhIEp1bmN0aW9ucyBvciBlbmFjdCBBZHZhbmNlIFNjaGVkdWxlLicsXG4gICAgICAgICAgICAnd2FybicsXG4gICAgICAgICAgICAxMVxuICAgICAgICAgICk7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYWxlcnQnKTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRpbWU6IFNFQ09ORFNfUEVSX0RBWSAqIDMgKyA1LFxuICAgICAgICBmaXJlZDogZmFsc2UsXG4gICAgICAgIHRyaWdnZXI6ICgpID0+IHtcbiAgICAgICAgICAvLyBTdXJnZSBwYXNzZW5nZXJzIGF0IGNlbnRyYWwgc3RhdGlvbnNcbiAgICAgICAgICB0aGlzLmdldFN0YXRpb24oJ2JyYWNrZW4nKS5wYXNzZW5nZXJzID0gTWF0aC5taW4oOTIsIHRoaXMuZ2V0U3RhdGlvbignYnJhY2tlbicpLnBhc3NlbmdlcnMgKyAyOCk7XG4gICAgICAgICAgdGhpcy5nZXRTdGF0aW9uKCdrZXN0cmVsJykucGFzc2VuZ2VycyA9IE1hdGgubWluKDkyLCB0aGlzLmdldFN0YXRpb24oJ2tlc3RyZWwnKS5wYXNzZW5nZXJzICsgMjgpO1xuICAgICAgICAgIHRoaXMuc2V0QnVsbGV0aW4oXG4gICAgICAgICAgICAnREFZIDQgU1VSR0UnLFxuICAgICAgICAgICAgJ0F1ZyAxOCBcdTIwMTQgSGVhdnkgdHJhbnNpdCBzdXJnZSBhdCBCcmFja2VuICYgS2VzdHJlbCEgUGl0Y2ggU3VwcG9ydCBUZW50cyBhbmQga2VlcCB0cmFpbnMgbW92aW5nLicsXG4gICAgICAgICAgICAnd2FybicsXG4gICAgICAgICAgICAxMlxuICAgICAgICAgICk7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYWxlcnQnKTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRpbWU6IFNFQ09ORFNfUEVSX0RBWSAqIDMgKyAyMixcbiAgICAgICAgZmlyZWQ6IGZhbHNlLFxuICAgICAgICB0cmlnZ2VyOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5oZWFkd29ya3MuZGlzcHV0ZVNpZGUgPSAnd2VzdCc7XG4gICAgICAgICAgdGhpcy5oZWFkd29ya3MuZGlzcHV0ZVRpbWVyID0gMjI7XG4gICAgICAgICAgdGhpcy5zZXRCdWxsZXRpbihcbiAgICAgICAgICAgICdDQU5BTCBESVNQVVRFJyxcbiAgICAgICAgICAgICdXZXN0IERvbWluaW9uIGlycmlnYXRpb24gZGVtYW5kIHNwaWtlISBTaGlmdCBTbHVpY2UgVysgb3Igc2lnbiBKb2ludCBDYW5hbCBUcmVhdHkuJyxcbiAgICAgICAgICAgICd3YXJuJyxcbiAgICAgICAgICAgIDExXG4gICAgICAgICAgKTtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdhbGVydCcpO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdGltZTogU0VDT05EU19QRVJfREFZICogNCArIDQsXG4gICAgICAgIGZpcmVkOiBmYWxzZSxcbiAgICAgICAgdHJpZ2dlcjogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuaGVhZHdvcmtzLmRyb3VnaHRUaW1lciA9IDIyO1xuICAgICAgICAgIHRoaXMuZ2V0Q3VzdG9tcygnbm9ydGhfY3VzdG9tcycpLmRlbGF5VGltZXIgPSAyMDtcbiAgICAgICAgICB0aGlzLnNldEJ1bGxldGluKFxuICAgICAgICAgICAgJ0RBWSA1IEZJTkFMIFNISUZUJyxcbiAgICAgICAgICAgICdBdWcgMTkgXHUyMDE0IEZpbmFsIHRyYW5zaXRpb24gZGF5ISBNYW5hZ2UgTm9ydGggQ3Jvc3NpbmcgZGVsYXkgYW5kIGxvdyByaXZlciBmbG93IHRvIGNvbXBsZXRlIGhhbmRvdmVyLicsXG4gICAgICAgICAgICAnd2FybicsXG4gICAgICAgICAgICAxM1xuICAgICAgICAgICk7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYWxlcnQnKTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXTtcbiAgfVxuXG4gIGhhbmRsZVN0YXRpb25DbGljayhpZDogU3RhdGlvbklkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy50b29sID09PSAndGVudCcpIHtcbiAgICAgIHJldHVybiB0aGlzLmRlcGxveVRlbnQoaWQpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5kaXNwYXRjaFN0YXRpb24oaWQpO1xuICB9XG5cbiAgZGlzcGF0Y2hTdGF0aW9uKGlkOiBTdGF0aW9uSWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5nZXRTdGF0aW9uKGlkKTtcbiAgICBpZiAodGhpcy5hdmFpbGFibGVUcmFpbnMgPD0gMCkge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHN0LngsIHN0LnkgLSAyNiwgJ05vIFRyYWlucyBBdmFpbGFibGUnLCAnI0E2M0EzMicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHN0LnBhc3NlbmdlcnMgPCA0KSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkZsb2F0Py4oc3QueCwgc3QueSAtIDI2LCAnUGxhdGZvcm0gQ2xlYXInLCAnIzU5NjA2RCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBqY3QgPSB0aGlzLmdldEp1bmN0aW9uKHN0LnNpZGUgPT09ICd3ZXN0JyA/ICd3ZXN0X2pjdCcgOiAnZWFzdF9qY3QnKTtcbiAgICB0aGlzLnNwYXduVHJhaW4oaWQsIGpjdC5yb3V0ZSwgZmFsc2UpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ3doaXN0bGUnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25UcmFpbihvcmlnaW5JZDogU3RhdGlvbklkLCBjcm9zc2luZ0lkOiBDcm9zc2luZ0lkLCBhbWJpZW50OiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLmdldFN0YXRpb24ob3JpZ2luSWQpO1xuICAgIGNvbnN0IGNmZyA9IGdldFN0YXRpb25Db25maWcob3JpZ2luSWQpO1xuICAgIGNvbnN0IGJvYXJkQ291bnQgPSBhbWJpZW50ID8gMjUgOiBNYXRoLm1pbigzNCwgTWF0aC5mbG9vcihzdC5wYXNzZW5nZXJzKSk7XG4gICAgaWYgKCFhbWJpZW50KSB7XG4gICAgICBzdC5wYXNzZW5nZXJzID0gTWF0aC5tYXgoMCwgc3QucGFzc2VuZ2VycyAtIGJvYXJkQ291bnQpO1xuICAgICAgc3QuZGlzcGF0Y2hlZFJlY2VudGx5ID0gMC44O1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHN0LngsIHN0LnkgLSA1NCwgYEV4cHJlc3MgLSR7Ym9hcmRDb3VudH1gLCAnIzJCMzAzQScpO1xuICAgIH1cblxuICAgIGNvbnN0IHsgd2F5cG9pbnRzLCBjcm9zc2luZ0luZGV4IH0gPSBidWlsZFRyYWluUm91dGUob3JpZ2luSWQsIGNmZy50YXJnZXRTdGF0aW9uSWQsIGNyb3NzaW5nSWQpO1xuICAgIGNvbnN0IHNlZ21lbnRMZW5ndGhzOiBudW1iZXJbXSA9IFtdO1xuICAgIGxldCB0b3RhbExlbmd0aCA9IDA7XG4gICAgbGV0IGNyb3NzaW5nRGlzdGFuY2UgPSAwO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB3YXlwb2ludHMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICBjb25zdCBkeCA9IHdheXBvaW50c1tpICsgMV0ueCAtIHdheXBvaW50c1tpXS54O1xuICAgICAgY29uc3QgZHkgPSB3YXlwb2ludHNbaSArIDFdLnkgLSB3YXlwb2ludHNbaV0ueTtcbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgIHNlZ21lbnRMZW5ndGhzLnB1c2gobGVuKTtcbiAgICAgIHRvdGFsTGVuZ3RoICs9IGxlbjtcbiAgICAgIGlmIChpICsgMSA9PT0gY3Jvc3NpbmdJbmRleCkge1xuICAgICAgICBjcm9zc2luZ0Rpc3RhbmNlID0gdG90YWxMZW5ndGg7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcDAgPSB3YXlwb2ludHNbMF07XG4gICAgY29uc3QgcDEgPSB3YXlwb2ludHNbMV0gPz8gcDA7XG4gICAgdGhpcy50cmFpbnMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0VHJhaW5JZCsrLFxuICAgICAgb3JpZ2luSWQsXG4gICAgICBkZXN0SWQ6IGNmZy50YXJnZXRTdGF0aW9uSWQsXG4gICAgICBzaWRlOiBjZmcuc2lkZSxcbiAgICAgIGNyb3NzaW5nSWQsXG4gICAgICB3YXlwb2ludHMsXG4gICAgICBzZWdtZW50TGVuZ3RocyxcbiAgICAgIHRvdGFsTGVuZ3RoLFxuICAgICAgZGlzdGFuY2U6IDAsXG4gICAgICBjcm9zc2luZ0Rpc3RhbmNlLFxuICAgICAgc3RhdGU6ICdlbnJvdXRlX3RvX2JvcmRlcicsXG4gICAgICBpbnNwZWN0UmVtYWluaW5nOiAwLFxuICAgICAgcGFzc2VuZ2VyczogYm9hcmRDb3VudCxcbiAgICAgIHg6IHAwLngsXG4gICAgICB5OiBwMC55LFxuICAgICAgYW5nbGU6IE1hdGguYXRhbjIocDEueSAtIHAwLnksIHAxLnggLSBwMC54KSxcbiAgICB9KTtcbiAgfVxuXG4gIGRlcGxveVRlbnQoaWQ6IFN0YXRpb25JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc3QgPSB0aGlzLmdldFN0YXRpb24oaWQpO1xuICAgIGlmIChzdC50ZW50VGltZXIgPiAwKSB7XG4gICAgICAvLyBSZWNhbGwgdGVudFxuICAgICAgc3QudGVudFRpbWVyID0gMDtcbiAgICAgIHN0Lm1heENhcGFjaXR5ID0gMTAwO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHN0LngsIHN0LnkgLSAyOCwgJ1RlbnQgUGFja2VkJywgJyM1OTYwNkQnKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ2NsaWNrJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYXZhaWxhYmxlVGVudHMgPD0gMCkge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHN0LngsIHN0LnkgLSAyOCwgJ05vIFRlbnRzIEZyZWUnLCAnI0E2M0EzMicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgc3QudGVudFRpbWVyID0gMzQ7XG4gICAgc3QubWF4Q2FwYWNpdHkgPSAxNzU7XG4gICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHN0LngsIHN0LnkgLSAyOCwgJ1N1cHBvcnQgVGVudCBSZWFkeScsICcjNEY2RjU4Jyk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignZGVwbG95Jyk7XG4gICAgdGhpcy50b29sID0gJ2Rpc3BhdGNoJztcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHRvZ2dsZUp1bmN0aW9uKGlkOiBKdW5jdGlvbklkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBqID0gdGhpcy5nZXRKdW5jdGlvbihpZCk7XG4gICAgai5yb3V0ZSA9IGoucm91dGUgPT09ICdub3J0aF9jdXN0b21zJyA/ICdzb3V0aF9jdXN0b21zJyA6ICdub3J0aF9jdXN0b21zJztcbiAgICBjb25zdCBsYWJlbCA9IGoucm91dGUgPT09ICdub3J0aF9jdXN0b21zJyA/ICdSb3V0ZTogTm9ydGgnIDogJ1JvdXRlOiBTb3V0aCc7XG4gICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKGoueCwgai55IC0gMjQsIGxhYmVsLCAnIzJCMzAzQScpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ3N3aXRjaCcpO1xuICB9XG5cbiAgaGFuZGxlQ3VzdG9tc0NsaWNrKGlkOiBDcm9zc2luZ0lkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjID0gdGhpcy5nZXRDdXN0b21zKGlkKTtcbiAgICBpZiAoYy5saWFpc29uVGltZXIgPiAwKSB7XG4gICAgICBjLmxpYWlzb25UaW1lciA9IDA7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkZsb2F0Py4oYy54LCBjLnkgLSAyOCwgJ0xpYWlzb24gUmVjYWxsZWQnLCAnIzU5NjA2RCcpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignY2xpY2snKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAodGhpcy5hdmFpbGFibGVMaWFpc29ucyA8PSAwKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkZsb2F0Py4oYy54LCBjLnkgLSAyOCwgJ05vIExpYWlzb24gRnJlZScsICcjQTYzQTMyJyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCdhbGVydCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjLmxpYWlzb25UaW1lciA9IDI4O1xuICAgIGlmIChjLmRlbGF5VGltZXIgPiAwKSB7XG4gICAgICBjLmRlbGF5VGltZXIgPSBNYXRoLm1heCgwLCBjLmRlbGF5VGltZXIgLSAxMik7XG4gICAgfVxuICAgIHRoaXMuY2FsbGJhY2tzLm9uRmxvYXQ/LihjLngsIGMueSAtIDI4LCAnTGlhaXNvbiBBc3NpZ25lZCcsICcjNEY2RjU4Jyk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignZGVwbG95Jyk7XG4gICAgdGhpcy50b29sID0gJ2Rpc3BhdGNoJztcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGhhbmRsZUhlYWR3b3Jrc0NsaWNrKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMudG9vbCA9PT0gJ2xpYWlzb24nKSB7XG4gICAgICBpZiAodGhpcy5oZWFkd29ya3MubGlhaXNvblRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLmhlYWR3b3Jrcy5saWFpc29uVGltZXIgPSAwO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkZsb2F0Py4odGhpcy5oZWFkd29ya3MueCwgdGhpcy5oZWFkd29ya3MueSAtIDI4LCAnTGlhaXNvbiBSZWNhbGxlZCcsICcjNTk2MDZEJyk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ2NsaWNrJyk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuYXZhaWxhYmxlTGlhaXNvbnMgPD0gMCkge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkZsb2F0Py4odGhpcy5oZWFkd29ya3MueCwgdGhpcy5oZWFkd29ya3MueSAtIDI4LCAnTm8gTGlhaXNvbiBGcmVlJywgJyNBNjNBMzInKTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYWxlcnQnKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5oZWFkd29ya3MubGlhaXNvblRpbWVyID0gMjg7XG4gICAgICBpZiAodGhpcy5oZWFkd29ya3MuZGlzcHV0ZVRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLmhlYWR3b3Jrcy5kaXNwdXRlVGltZXIgPSAwO1xuICAgICAgICB0aGlzLmhlYWR3b3Jrcy5kaXNwdXRlU2lkZSA9IG51bGw7XG4gICAgICAgIHRoaXMuc2V0QnVsbGV0aW4oJ0RJU1BVVEUgTUVESUFURUQnLCAnTGlhaXNvbiB0ZWFtIGJyb2tlcmVkIGludGVyaW0gc2x1aWNlIGFjY29yZCBhdCBWZXJhbmEgSGVhZHdvcmtzLicsICdnb29kJywgOCk7XG4gICAgICB9XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkZsb2F0Py4odGhpcy5oZWFkd29ya3MueCwgdGhpcy5oZWFkd29ya3MueSAtIDI4LCAnQ2FuYWwgTGlhaXNvbiBBY3RpdmUnLCAnIzJFNkY5NScpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignZGVwbG95Jyk7XG4gICAgICB0aGlzLnRvb2wgPSAnZGlzcGF0Y2gnO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy8gSW4gZGVmYXVsdCBtb2RlLCBjbGlja2luZyB0aGUgSGVhZHdvcmtzIGJhbGFuY2VzIHRvd2FyZCB3aGljaGV2ZXIgc2lkZSBpcyBsb3dlclxuICAgIGlmICh0aGlzLmhlYWR3b3Jrcy53ZXN0V2F0ZXIgKyA2IDwgdGhpcy5oZWFkd29ya3MuZWFzdFdhdGVyKSB7XG4gICAgICB0aGlzLnNoaWZ0U2x1aWNlKDAuMSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmhlYWR3b3Jrcy5lYXN0V2F0ZXIgKyA2IDwgdGhpcy5oZWFkd29ya3Mud2VzdFdhdGVyKSB7XG4gICAgICB0aGlzLnNoaWZ0U2x1aWNlKC0wLjEpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBDeWNsZSBiYWxhbmNlZCAtPiBXZXN0KyAtPiBFYXN0KyAtPiBiYWxhbmNlZFxuICAgICAgaWYgKE1hdGguYWJzKHRoaXMuaGVhZHdvcmtzLndlc3RSYXRpbyAtIDAuNSkgPCAwLjAyKSB7XG4gICAgICAgIHRoaXMuc2hpZnRTbHVpY2UoMC4xKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5oZWFkd29ya3Mud2VzdFJhdGlvID4gMC41KSB7XG4gICAgICAgIHRoaXMuaGVhZHdvcmtzLndlc3RSYXRpbyA9IDAuNDtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHRoaXMuaGVhZHdvcmtzLngsIHRoaXMuaGVhZHdvcmtzLnkgLSAyOCwgJ1NsdWljZTogVzQwIC8gRTYwJywgJyMyRTZGOTUnKTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/Lignc2x1aWNlJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmhlYWR3b3Jrcy53ZXN0UmF0aW8gPSAwLjU7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRmxvYXQ/Lih0aGlzLmhlYWR3b3Jrcy54LCB0aGlzLmhlYWR3b3Jrcy55IC0gMjgsICdTbHVpY2U6IFc1MCAvIEU1MCcsICcjMkU2Rjk1Jyk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ3NsdWljZScpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHNoaWZ0U2x1aWNlKGRlbHRhV2VzdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBuZXh0ID0gTWF0aC5yb3VuZChNYXRoLm1heCgwLjMsIE1hdGgubWluKDAuNywgdGhpcy5oZWFkd29ya3Mud2VzdFJhdGlvICsgZGVsdGFXZXN0KSkgKiAyMCkgLyAyMDtcbiAgICBpZiAoTWF0aC5hYnMobmV4dCAtIHRoaXMuaGVhZHdvcmtzLndlc3RSYXRpbykgPCAwLjAwMSkgcmV0dXJuO1xuICAgIHRoaXMuaGVhZHdvcmtzLndlc3RSYXRpbyA9IG5leHQ7XG4gICAgY29uc3Qgd1BjdCA9IE1hdGgucm91bmQobmV4dCAqIDEwMCk7XG4gICAgY29uc3QgZVBjdCA9IDEwMCAtIHdQY3Q7XG4gICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHRoaXMuaGVhZHdvcmtzLngsIHRoaXMuaGVhZHdvcmtzLnkgLSAyOCwgYFNsdWljZSBXJHt3UGN0fS9FJHtlUGN0fWAsICcjMkU2Rjk1Jyk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TZng/Lignc2x1aWNlJyk7XG4gIH1cblxuICBlbmFjdFRyZWF0eShraW5kOiAnc2NoZWR1bGUnIHwgJ2NhbmFsJyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZ29vZHdpbGwgPCBUUkVBVFlfQ09TVCkge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYWxlcnQnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKGtpbmQgPT09ICdzY2hlZHVsZScpIHtcbiAgICAgIGlmICh0aGlzLmFkdmFuY2VTY2hlZHVsZVRpbWVyID4gMikgcmV0dXJuIGZhbHNlO1xuICAgICAgdGhpcy5nb29kd2lsbCAtPSBUUkVBVFlfQ09TVDtcbiAgICAgIHRoaXMuYWR2YW5jZVNjaGVkdWxlVGltZXIgPSBUUkVBVFlfRFVSQVRJT047XG4gICAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jdXN0b21zKSB7XG4gICAgICAgIGMuZGVsYXlUaW1lciA9IDA7XG4gICAgICB9XG4gICAgICB0aGlzLnNldEJ1bGxldGluKFxuICAgICAgICAnVFJFQVRZIFNJR05FRCcsXG4gICAgICAgICdBZHZhbmNlIFRyYXZlbCBTY2hlZHVsZSBhY3RpdmUgKDIwcyk6IEN1c3RvbXMgcHJlLWNsZWFyZWQgYW5kIGV4cHJlc3Mgc3BlZWQgYm9vc3RlZC4nLFxuICAgICAgICAnZ29vZCcsXG4gICAgICAgIDEwXG4gICAgICApO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKDY0MCwgMzk1LCAnQWR2YW5jZSBTY2hlZHVsZSBTZWFsZWQnLCAnIzRGNkY1OCcpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZng/LigndHJlYXR5Jyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHRoaXMuam9pbnRDYW5hbFRpbWVyID4gMikgcmV0dXJuIGZhbHNlO1xuICAgICAgdGhpcy5nb29kd2lsbCAtPSBUUkVBVFlfQ09TVDtcbiAgICAgIHRoaXMuam9pbnRDYW5hbFRpbWVyID0gVFJFQVRZX0RVUkFUSU9OO1xuICAgICAgdGhpcy5oZWFkd29ya3MuZGlzcHV0ZVRpbWVyID0gMDtcbiAgICAgIHRoaXMuaGVhZHdvcmtzLmRpc3B1dGVTaWRlID0gbnVsbDtcbiAgICAgIHRoaXMuc2V0QnVsbGV0aW4oXG4gICAgICAgICdUUkVBVFkgU0lHTkVEJyxcbiAgICAgICAgJ0pvaW50IENhbmFsIEFncmVlbWVudCBhY3RpdmUgKDIwcyk6IEVtZXJnZW5jeSByZXNlcnZvaXIgZmxvdyByZWxlYXNlZCB0byBib3RoIHN0YXRlcy4nLFxuICAgICAgICAnZ29vZCcsXG4gICAgICAgIDEwXG4gICAgICApO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25GbG9hdD8uKHRoaXMuaGVhZHdvcmtzLngsIHRoaXMuaGVhZHdvcmtzLnkgLSAyOCwgJ0pvaW50IENhbmFsIEFjY29yZCcsICcjMkU2Rjk1Jyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNmeD8uKCd0cmVhdHknKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4xLCBNYXRoLm1heCgwLCByYXdEdCkpO1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5zdGVwQW1iaWVudChkdCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICBjb25zdCBzaW1EdCA9IGR0ICogdGhpcy5zcGVlZE11bHRpcGxpZXI7XG4gICAgdGhpcy5lbGFwc2VkICs9IHNpbUR0O1xuICAgIHRoaXMuZGF5ID0gTWF0aC5taW4oVE9UQUxfREFZUywgTWF0aC5mbG9vcih0aGlzLmVsYXBzZWQgLyBTRUNPTkRTX1BFUl9EQVkpICsgMSk7XG4gICAgaWYgKHRoaXMuYWxlcnRDb29sZG93biA+IDApIHRoaXMuYWxlcnRDb29sZG93biAtPSBzaW1EdDtcbiAgICBpZiAodGhpcy5idWxsZXRpbi50aW1lciA+IDApIHRoaXMuYnVsbGV0aW4udGltZXIgLT0gc2ltRHQ7XG5cbiAgICAvLyBUcmlnZ2VyIHNjaGVkdWxlZCByZWdpb25hbCBldmVudHNcbiAgICBmb3IgKGNvbnN0IGV2IG9mIHRoaXMuZXZlbnRzKSB7XG4gICAgICBpZiAoIWV2LmZpcmVkICYmIHRoaXMuZWxhcHNlZCA+PSBldi50aW1lKSB7XG4gICAgICAgIGV2LmZpcmVkID0gdHJ1ZTtcbiAgICAgICAgZXYudHJpZ2dlcigpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFjdGl2ZSB0cmVhdHkgdGltZXJzXG4gICAgaWYgKHRoaXMuYWR2YW5jZVNjaGVkdWxlVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmFkdmFuY2VTY2hlZHVsZVRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5hZHZhbmNlU2NoZWR1bGVUaW1lciAtIHNpbUR0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMuam9pbnRDYW5hbFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5qb2ludENhbmFsVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmpvaW50Q2FuYWxUaW1lciAtIHNpbUR0KTtcbiAgICB9XG5cbiAgICAvLyBTdGF0aW9uIHBhc3NlbmdlciBhY2N1bXVsYXRpb24gJiB0ZW50IGRlY2F5XG4gICAgY29uc3QgZGF5U2NhbGUgPSAxICsgKHRoaXMuZGF5IC0gMSkgKiAwLjE2O1xuICAgIGxldCBvdmVyY3Jvd2RlZFN0YXRpb25zID0gMDtcblxuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0aW9ucykge1xuICAgICAgaWYgKHN0LmRpc3BhdGNoZWRSZWNlbnRseSA+IDApIHtcbiAgICAgICAgc3QuZGlzcGF0Y2hlZFJlY2VudGx5ID0gTWF0aC5tYXgoMCwgc3QuZGlzcGF0Y2hlZFJlY2VudGx5IC0gc2ltRHQpO1xuICAgICAgfVxuICAgICAgaWYgKHN0LnRlbnRUaW1lciA+IDApIHtcbiAgICAgICAgc3QudGVudFRpbWVyID0gTWF0aC5tYXgoMCwgc3QudGVudFRpbWVyIC0gc2ltRHQpO1xuICAgICAgICBpZiAoc3QudGVudFRpbWVyIDw9IDApIHtcbiAgICAgICAgICBzdC5tYXhDYXBhY2l0eSA9IDEwMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgY29uc3QgaXNDZW50cmFsID0gc3QuaWQgPT09ICdicmFja2VuJyB8fCBzdC5pZCA9PT0gJ2tlc3RyZWwnO1xuICAgICAgY29uc3QgYXJyaXZhbFJhdGUgPSAoaXNDZW50cmFsID8gMi41NSA6IDEuODUpICogZGF5U2NhbGU7XG4gICAgICBzdC5wYXNzZW5nZXJzID0gTWF0aC5taW4oc3QubWF4Q2FwYWNpdHksIHN0LnBhc3NlbmdlcnMgKyBhcnJpdmFsUmF0ZSAqIHNpbUR0KTtcblxuICAgICAgY29uc3QgbG9hZFJhdGlvID0gc3QucGFzc2VuZ2VycyAvIHN0Lm1heENhcGFjaXR5O1xuICAgICAgaWYgKGxvYWRSYXRpbyA+PSAwLjgyKSB7XG4gICAgICAgIG92ZXJjcm93ZGVkU3RhdGlvbnMrKztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDdXN0b21zIHRpbWVycyAmIHF1ZXVlIGNvdW50XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY3VzdG9tcykge1xuICAgICAgaWYgKGMuZGVsYXlUaW1lciA+IDApIGMuZGVsYXlUaW1lciA9IE1hdGgubWF4KDAsIGMuZGVsYXlUaW1lciAtIHNpbUR0KTtcbiAgICAgIGlmIChjLmxpYWlzb25UaW1lciA+IDApIGMubGlhaXNvblRpbWVyID0gTWF0aC5tYXgoMCwgYy5saWFpc29uVGltZXIgLSBzaW1EdCk7XG4gICAgICBjLnF1ZXVlQ291bnQgPSAwO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSB0cmFpbnMgYWxvbmcgc3BsaW5lc1xuICAgIGNvbnN0IGZpbmlzaGVkVHJhaW5JZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBjb25zdCBzcGVlZEZhY3RvciA9IHRoaXMuYWR2YW5jZVNjaGVkdWxlVGltZXIgPiAwID8gMS4zNSA6IDEuMDtcbiAgICBjb25zdCBiYXNlVHJhaW5TcGVlZCA9IDE0OCAqIHNwZWVkRmFjdG9yO1xuXG4gICAgZm9yIChjb25zdCB0ciBvZiB0aGlzLnRyYWlucykge1xuICAgICAgY29uc3QgY3VzdG9tcyA9IHRoaXMuZ2V0Q3VzdG9tcyh0ci5jcm9zc2luZ0lkKTtcbiAgICAgIGlmICh0ci5zdGF0ZSA9PT0gJ2Vucm91dGVfdG9fYm9yZGVyJykge1xuICAgICAgICB0ci5kaXN0YW5jZSArPSBiYXNlVHJhaW5TcGVlZCAqIHNpbUR0O1xuICAgICAgICBpZiAodHIuZGlzdGFuY2UgPj0gdHIuY3Jvc3NpbmdEaXN0YW5jZSkge1xuICAgICAgICAgIHRyLmRpc3RhbmNlID0gdHIuY3Jvc3NpbmdEaXN0YW5jZTtcbiAgICAgICAgICBpZiAodGhpcy5hZHZhbmNlU2NoZWR1bGVUaW1lciA+IDApIHtcbiAgICAgICAgICAgIC8vIFByZS1jbGVhcmVkISBTYWlsIHJpZ2h0IHRocm91Z2ghXG4gICAgICAgICAgICB0ci5zdGF0ZSA9ICdlbnJvdXRlX3RvX2Rlc3QnO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0ci5zdGF0ZSA9ICdpbnNwZWN0aW5nJztcbiAgICAgICAgICAgIGNvbnN0IGJhc2VJbnNwZWN0ID0gY3VzdG9tcy5kZWxheVRpbWVyID4gMCA/IDYuMiA6IDEuODtcbiAgICAgICAgICAgIHRyLmluc3BlY3RSZW1haW5pbmcgPSBiYXNlSW5zcGVjdDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAodHIuc3RhdGUgPT09ICdpbnNwZWN0aW5nJykge1xuICAgICAgICBjdXN0b21zLnF1ZXVlQ291bnQrKztcbiAgICAgICAgY29uc3QgY2xlYXJTcGVlZCA9XG4gICAgICAgICAgdGhpcy5hZHZhbmNlU2NoZWR1bGVUaW1lciA+IDBcbiAgICAgICAgICAgID8gOC4wXG4gICAgICAgICAgICA6IGN1c3RvbXMubGlhaXNvblRpbWVyID4gMFxuICAgICAgICAgICAgPyAyLjhcbiAgICAgICAgICAgIDogMS4wO1xuICAgICAgICB0ci5pbnNwZWN0UmVtYWluaW5nIC09IHNpbUR0ICogY2xlYXJTcGVlZDtcbiAgICAgICAgaWYgKHRyLmluc3BlY3RSZW1haW5pbmcgPD0gMCkge1xuICAgICAgICAgIHRyLnN0YXRlID0gJ2Vucm91dGVfdG9fZGVzdCc7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRyLmRpc3RhbmNlICs9IGJhc2VUcmFpblNwZWVkICogc2ltRHQ7XG4gICAgICAgIGlmICh0ci5kaXN0YW5jZSA+PSB0ci50b3RhbExlbmd0aCkge1xuICAgICAgICAgIGZpbmlzaGVkVHJhaW5JZHMuYWRkKHRyLmlkKTtcbiAgICAgICAgICB0aGlzLm9uVHJhaW5BcnJpdmVkKHRyKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy51cGRhdGVUcmFpblBvc2UodHIpO1xuICAgIH1cblxuICAgIGlmIChmaW5pc2hlZFRyYWluSWRzLnNpemUgPiAwKSB7XG4gICAgICB0aGlzLnRyYWlucyA9IHRoaXMudHJhaW5zLmZpbHRlcigodCkgPT4gIWZpbmlzaGVkVHJhaW5JZHMuaGFzKHQuaWQpKTtcbiAgICB9XG5cbiAgICAvLyBWZXJhbmEgUml2ZXIgJiBJcnJpZ2F0aW9uIENhbmFsIHNpbXVsYXRpb25cbiAgICBjb25zdCBodyA9IHRoaXMuaGVhZHdvcmtzO1xuICAgIGlmIChody5kcm91Z2h0VGltZXIgPiAwKSBody5kcm91Z2h0VGltZXIgPSBNYXRoLm1heCgwLCBody5kcm91Z2h0VGltZXIgLSBzaW1EdCk7XG4gICAgaWYgKGh3LmRpc3B1dGVUaW1lciA+IDApIHtcbiAgICAgIGh3LmRpc3B1dGVUaW1lciA9IE1hdGgubWF4KDAsIGh3LmRpc3B1dGVUaW1lciAtIHNpbUR0KTtcbiAgICAgIGlmIChody5kaXNwdXRlVGltZXIgPD0gMCkgaHcuZGlzcHV0ZVNpZGUgPSBudWxsO1xuICAgIH1cbiAgICBpZiAoaHcubGlhaXNvblRpbWVyID4gMCkgaHcubGlhaXNvblRpbWVyID0gTWF0aC5tYXgoMCwgaHcubGlhaXNvblRpbWVyIC0gc2ltRHQpO1xuXG4gICAgaHcuaW5mbG93UmF0ZSA9IGh3LmRyb3VnaHRUaW1lciA+IDAgPyAwLjYyIDogMS4wO1xuICAgIGNvbnN0IGxpYWlzb25Cb251cyA9IGh3LmxpYWlzb25UaW1lciA+IDAgPyAxLjMyIDogMS4wO1xuICAgIGNvbnN0IHRyZWF0eUJvbnVzID0gdGhpcy5qb2ludENhbmFsVGltZXIgPiAwID8gMTEuNSA6IDA7XG5cbiAgICBjb25zdCB0b3RhbEluZmxvdyA9IDguNCAqIGh3LmluZmxvd1JhdGUgKiBsaWFpc29uQm9udXM7XG4gICAgY29uc3Qgd2VzdEluID0gdG90YWxJbmZsb3cgKiBody53ZXN0UmF0aW8gKyB0cmVhdHlCb251cyAqIDAuNTtcbiAgICBjb25zdCBlYXN0SW4gPSB0b3RhbEluZmxvdyAqICgxIC0gaHcud2VzdFJhdGlvKSArIHRyZWF0eUJvbnVzICogMC41O1xuXG4gICAgY29uc3QgYmFzZURlbWFuZCA9IDMuODUgKyAodGhpcy5kYXkgLSAxKSAqIDAuMTI7XG4gICAgY29uc3Qgd2VzdERlbWFuZCA9IGJhc2VEZW1hbmQgKyAoaHcuZGlzcHV0ZVNpZGUgPT09ICd3ZXN0JyA/IDIuMSA6IDApO1xuICAgIGNvbnN0IGVhc3REZW1hbmQgPSBiYXNlRGVtYW5kICsgKGh3LmRpc3B1dGVTaWRlID09PSAnZWFzdCcgPyAyLjEgOiAwKTtcblxuICAgIGh3Lndlc3RXYXRlciA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgaHcud2VzdFdhdGVyICsgKHdlc3RJbiAtIHdlc3REZW1hbmQpICogc2ltRHQpKTtcbiAgICBody5lYXN0V2F0ZXIgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIGh3LmVhc3RXYXRlciArIChlYXN0SW4gLSBlYXN0RGVtYW5kKSAqIHNpbUR0KSk7XG5cbiAgICAvLyBHb29kd2lsbCBwYXNzaXZlIHRyaWNrbGUgd2hlbiB3YXRlciBpcyBiYWxhbmNlZFxuICAgIGlmIChody53ZXN0V2F0ZXIgPj0gNDAgJiYgaHcuZWFzdFdhdGVyID49IDQwKSB7XG4gICAgICB0aGlzLmdvb2R3aWxsID0gTWF0aC5taW4oMTAwLCB0aGlzLmdvb2R3aWxsICsgMS4xNSAqIHNpbUR0KTtcbiAgICB9XG5cbiAgICAvLyBTdGFiaWxpdHkgZHJhaW4gJiByZWNvdmVyeVxuICAgIGxldCBzdGFiaWxpdHlEZWx0YSA9IDAuMjU7IC8vIGdlbnRsZSBiYXNlbGluZSByZWNvdmVyeSB3aGVuIHNtb290aFxuICAgIGlmIChvdmVyY3Jvd2RlZFN0YXRpb25zID4gMCkge1xuICAgICAgc3RhYmlsaXR5RGVsdGEgLT0gb3ZlcmNyb3dkZWRTdGF0aW9ucyAqIDEuMTU7XG4gICAgfVxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmN1c3RvbXMpIHtcbiAgICAgIGlmIChjLnF1ZXVlQ291bnQgPj0gMikge1xuICAgICAgICBzdGFiaWxpdHlEZWx0YSAtPSAxLjI1O1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoaHcud2VzdFdhdGVyIDwgMjUpIHN0YWJpbGl0eURlbHRhIC09IDEuNjU7XG4gICAgaWYgKGh3LmVhc3RXYXRlciA8IDI1KSBzdGFiaWxpdHlEZWx0YSAtPSAxLjY1O1xuICAgIGlmIChody53ZXN0V2F0ZXIgPCA4KSBzdGFiaWxpdHlEZWx0YSAtPSAyLjI7XG4gICAgaWYgKGh3LmVhc3RXYXRlciA8IDgpIHN0YWJpbGl0eURlbHRhIC09IDIuMjtcblxuICAgIHRoaXMuc3RhYmlsaXR5ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0aGlzLnN0YWJpbGl0eSArIHN0YWJpbGl0eURlbHRhICogc2ltRHQpKTtcblxuICAgIGlmIChzdGFiaWxpdHlEZWx0YSA8IC0xLjAgJiYgdGhpcy5hbGVydENvb2xkb3duIDw9IDApIHtcbiAgICAgIHRoaXMuYWxlcnRDb29sZG93biA9IDk7XG4gICAgICBpZiAoaHcud2VzdFdhdGVyIDwgMjUgfHwgaHcuZWFzdFdhdGVyIDwgMjUpIHtcbiAgICAgICAgdGhpcy5zZXRCdWxsZXRpbihcbiAgICAgICAgICAnTE9XIFdBVEVSJyxcbiAgICAgICAgICBgJHtody53ZXN0V2F0ZXIgPCAyNSA/ICdXZXN0IERvbWluaW9uJyA6ICdFYXN0IFJlcHVibGljJ30gY2FuYWwgcmVzZXJ2ZXMgY3JpdGljYWwhIEFkanVzdCBTbHVpY2UgR2F0ZS5gLFxuICAgICAgICAgICd3YXJuJyxcbiAgICAgICAgICA4XG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ2FsZXJ0Jyk7XG4gICAgICB9IGVsc2UgaWYgKG92ZXJjcm93ZGVkU3RhdGlvbnMgPiAwKSB7XG4gICAgICAgIHRoaXMuc2V0QnVsbGV0aW4oXG4gICAgICAgICAgJ0NST1dERUQgREVQT1QnLFxuICAgICAgICAgICdTdGF0aW9uIHBsYXRmb3JtcyBuZWFyaW5nIGNhcGFjaXR5ISBEaXNwYXRjaCBFeHByZXNzIFRyYWlucyBvciBwaXRjaCBhIFN1cHBvcnQgVGVudC4nLFxuICAgICAgICAgICd3YXJuJyxcbiAgICAgICAgICA4XG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2Z4Py4oJ2FsZXJ0Jyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gV2luIC8gTG9zcyBjb25kaXRpb25zXG4gICAgaWYgKHRoaXMuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2hpZnRFbmQ/LihmYWxzZSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmVsYXBzZWQgPj0gVE9UQUxfREFZUyAqIFNFQ09ORFNfUEVSX0RBWSkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLnNjb3JlICs9IE1hdGgucm91bmQodGhpcy5zdGFiaWxpdHkgKiAxNSk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNoaWZ0RW5kPy4odHJ1ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvblRyYWluQXJyaXZlZCh0cjogVHJhaW5FbnRpdHkpOiB2b2lkIHtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5nZXRTdGF0aW9uKHRyLmRlc3RJZCk7XG4gICAgdGhpcy5wYXNzZW5nZXJzQ2xlYXJlZCArPSB0ci5wYXNzZW5nZXJzO1xuICAgIHRoaXMuc2NvcmUgKz0gdHIucGFzc2VuZ2VycyAqIDEwO1xuICAgIHRoaXMuZ29vZHdpbGwgPSBNYXRoLm1pbigxMDAsIHRoaXMuZ29vZHdpbGwgKyA3KTtcbiAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGFiaWxpdHkgKyAxLjQpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uRmxvYXQ/LihkZXN0LngsIGRlc3QueSAtIDU0LCBgKyR7dHIucGFzc2VuZ2Vyc30gQ2xlYXJlZGAsICcjNEY2RjU4Jyk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25TZng/LignYXJyaXZhbCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQW1iaWVudChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5hbWJpZW50VGltZXIgKz0gZHQ7XG4gICAgY29uc3QgZmluaXNoZWQgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IHRyIG9mIHRoaXMudHJhaW5zKSB7XG4gICAgICB0ci5kaXN0YW5jZSArPSAxMDUgKiBkdDtcbiAgICAgIGlmICh0ci5kaXN0YW5jZSA+PSB0ci50b3RhbExlbmd0aCkge1xuICAgICAgICBmaW5pc2hlZC5hZGQodHIuaWQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy51cGRhdGVUcmFpblBvc2UodHIpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZmluaXNoZWQuc2l6ZSA+IDApIHtcbiAgICAgIHRoaXMudHJhaW5zID0gdGhpcy50cmFpbnMuZmlsdGVyKCh0KSA9PiAhZmluaXNoZWQuaGFzKHQuaWQpKTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHJhaW5zLmxlbmd0aCA8IDIgJiYgdGhpcy5hbWJpZW50VGltZXIgPiAxLjgpIHtcbiAgICAgIHRoaXMuYW1iaWVudFRpbWVyID0gMDtcbiAgICAgIGNvbnN0IHBpY2tzOiBBcnJheTxbU3RhdGlvbklkLCBDcm9zc2luZ0lkXT4gPSBbXG4gICAgICAgIFsnd2VzdGdhdGUnLCAnbm9ydGhfY3VzdG9tcyddLFxuICAgICAgICBbJ2JyYWNrZW4nLCAnc291dGhfY3VzdG9tcyddLFxuICAgICAgICBbJ3ZhbGVuZm9yZCcsICdub3J0aF9jdXN0b21zJ10sXG4gICAgICAgIFsnbWFybG93JywgJ3NvdXRoX2N1c3RvbXMnXSxcbiAgICAgIF07XG4gICAgICBjb25zdCBwaWNrID0gcGlja3NbdGhpcy5uZXh0VHJhaW5JZCAlIHBpY2tzLmxlbmd0aF07XG4gICAgICB0aGlzLnNwYXduVHJhaW4ocGlja1swXSwgcGlja1sxXSwgdHJ1ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVUcmFpblBvc2UodHI6IFRyYWluRW50aXR5KTogdm9pZCB7XG4gICAgbGV0IHJlbWFpbmluZyA9IE1hdGgubWF4KDAsIE1hdGgubWluKHRyLnRvdGFsTGVuZ3RoLCB0ci5kaXN0YW5jZSkpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdHIuc2VnbWVudExlbmd0aHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHNlZ0xlbiA9IHRyLnNlZ21lbnRMZW5ndGhzW2ldO1xuICAgICAgaWYgKHJlbWFpbmluZyA8PSBzZWdMZW4gfHwgaSA9PT0gdHIuc2VnbWVudExlbmd0aHMubGVuZ3RoIC0gMSkge1xuICAgICAgICBjb25zdCB0ID0gc2VnTGVuID4gMC4wMDAxID8gcmVtYWluaW5nIC8gc2VnTGVuIDogMDtcbiAgICAgICAgY29uc3QgYSA9IHRyLndheXBvaW50c1tpXTtcbiAgICAgICAgY29uc3QgYiA9IHRyLndheXBvaW50c1tpICsgMV07XG4gICAgICAgIHRyLnggPSBhLnggKyAoYi54IC0gYS54KSAqIHQ7XG4gICAgICAgIHRyLnkgPSBhLnkgKyAoYi55IC0gYS55KSAqIHQ7XG4gICAgICAgIHRyLmFuZ2xlID0gTWF0aC5hdGFuMihiLnkgLSBhLnksIGIueCAtIGEueCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHJlbWFpbmluZyAtPSBzZWdMZW47XG4gICAgfVxuICB9XG5cbiAgZ2V0Q2xvY2tMYWJlbCgpOiBzdHJpbmcge1xuICAgIGNvbnN0IGRheVByb2dyZXNzID0gKHRoaXMuZWxhcHNlZCAlIFNFQ09ORFNfUEVSX0RBWSkgLyBTRUNPTkRTX1BFUl9EQVk7XG4gICAgY29uc3QgdG90YWxNaW51dGVzID0gTWF0aC5mbG9vcihkYXlQcm9ncmVzcyAqIDEyICogNjApOyAvLyAwODowMCB0byAyMDowMFxuICAgIGNvbnN0IGhvdXIgPSA4ICsgTWF0aC5mbG9vcih0b3RhbE1pbnV0ZXMgLyA2MCk7XG4gICAgY29uc3QgbWluID0gTWF0aC5mbG9vcigodG90YWxNaW51dGVzICUgNjApIC8gMTApICogMTA7XG4gICAgY29uc3QgaGggPSBTdHJpbmcoTWF0aC5taW4oMjAsIGhvdXIpKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIGNvbnN0IG1tID0gU3RyaW5nKG1pbikucGFkU3RhcnQoMiwgJzAnKTtcbiAgICByZXR1cm4gYERBWSAke3RoaXMuZGF5fS8ke1RPVEFMX0RBWVN9IFx1MDBCNyAke2hofToke21tfWA7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENvcnJpZG9yQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IFRvb2x0aXBJbmZvIH0gZnJvbSAnLi4vc2NlbmVzL0NvcnJpZG9yU2NlbmUnO1xuaW1wb3J0IHtcbiAgQ29ycmlkb3JTaW11bGF0aW9uLFxuICBNQVhfTElBSVNPTlMsXG4gIE1BWF9URU5UUyxcbiAgTUFYX1RSQUlOUyxcbiAgVE9UQUxfREFZUyxcbiAgVFJFQVRZX0NPU1QsXG59IGZyb20gJy4uL3NpbS9TaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgU2F2ZVJlY29yZCB9IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gYnlJZDxUIGV4dGVuZHMgSFRNTEVsZW1lbnQ+KGlkOiBzdHJpbmcpOiBUIHtcbiAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gIGlmICghZWwpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyBET00gZWxlbWVudDogIyR7aWR9YCk7XG4gIHJldHVybiBlbCBhcyBUO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBDb3JyaWRvclNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IENvcnJpZG9yQXVkaW87XG4gIHByaXZhdGUgb25TdGFydDogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSB0b3BCYXIgPSBieUlkPEhUTUxFbGVtZW50PigndG9wLWJhcicpO1xuICBwcml2YXRlIGJvdHRvbUJhciA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdib3R0b20tYmFyJyk7XG4gIHByaXZhdGUgYnVsbGV0aW5XcmFwID0gYnlJZDxIVE1MRWxlbWVudD4oJ2J1bGxldGluLXdyYXAnKTtcbiAgcHJpdmF0ZSBidWxsZXRpbkVsID0gYnlJZDxIVE1MRWxlbWVudD4oJ2J1bGxldGluJyk7XG4gIHByaXZhdGUgYnVsbGV0aW5UYWcgPSBieUlkPEhUTUxFbGVtZW50PignYnVsbGV0aW4tdGFnJyk7XG4gIHByaXZhdGUgYnVsbGV0aW5UZXh0ID0gYnlJZDxIVE1MRWxlbWVudD4oJ2J1bGxldGluLXRleHQnKTtcblxuICBwcml2YXRlIGh1ZFRyYWlucyA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdodWQtdHJhaW5zJyk7XG4gIHByaXZhdGUgaHVkV2F0ZXJXID0gYnlJZDxIVE1MRWxlbWVudD4oJ2h1ZC13YXRlci13Jyk7XG4gIHByaXZhdGUgaHVkV2F0ZXJFID0gYnlJZDxIVE1MRWxlbWVudD4oJ2h1ZC13YXRlci1lJyk7XG4gIHByaXZhdGUgYmFyV2F0ZXJXID0gYnlJZDxIVE1MRWxlbWVudD4oJ2Jhci13YXRlci13Jyk7XG4gIHByaXZhdGUgYmFyV2F0ZXJFID0gYnlJZDxIVE1MRWxlbWVudD4oJ2Jhci13YXRlci1lJyk7XG4gIHByaXZhdGUgaHVkVGVudHMgPSBieUlkPEhUTUxFbGVtZW50PignaHVkLXRlbnRzJyk7XG4gIHByaXZhdGUgaHVkTGlhaXNvbnMgPSBieUlkPEhUTUxFbGVtZW50PignaHVkLWxpYWlzb25zJyk7XG4gIHByaXZhdGUgaHVkU3RhYmlsaXR5ID0gYnlJZDxIVE1MRWxlbWVudD4oJ2h1ZC1zdGFiaWxpdHknKTtcbiAgcHJpdmF0ZSBiYXJTdGFiaWxpdHkgPSBieUlkPEhUTUxFbGVtZW50PignYmFyLXN0YWJpbGl0eScpO1xuICBwcml2YXRlIGh1ZENsZWFyZWQgPSBieUlkPEhUTUxFbGVtZW50PignaHVkLWNsZWFyZWQnKTtcbiAgcHJpdmF0ZSBodWRDbG9jayA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdodWQtY2xvY2snKTtcblxuICBwcml2YXRlIGJ0blNwZWVkID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1zcGVlZCcpO1xuICBwcml2YXRlIGJ0blBhdXNlID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1wYXVzZScpO1xuICBwcml2YXRlIGJ0bkhlbHAgPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWhlbHAnKTtcbiAgcHJpdmF0ZSBidG5NdXRlID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1tdXRlJyk7XG5cbiAgcHJpdmF0ZSB0b29sRGlzcGF0Y2ggPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PigndG9vbC1kaXNwYXRjaCcpO1xuICBwcml2YXRlIHRvb2xUZW50ID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ3Rvb2wtdGVudCcpO1xuICBwcml2YXRlIHRvb2xMaWFpc29uID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ3Rvb2wtbGlhaXNvbicpO1xuICBwcml2YXRlIGJhZGdlVHJhaW5zID0gYnlJZDxIVE1MRWxlbWVudD4oJ2JhZGdlLXRyYWlucycpO1xuICBwcml2YXRlIGJhZGdlVGVudHMgPSBieUlkPEhUTUxFbGVtZW50PignYmFkZ2UtdGVudHMnKTtcbiAgcHJpdmF0ZSBiYWRnZUxpYWlzb25zID0gYnlJZDxIVE1MRWxlbWVudD4oJ2JhZGdlLWxpYWlzb25zJyk7XG5cbiAgcHJpdmF0ZSBzbHVpY2VXZXN0ID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ3NsdWljZS13ZXN0Jyk7XG4gIHByaXZhdGUgc2x1aWNlRWFzdCA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdzbHVpY2UtZWFzdCcpO1xuICBwcml2YXRlIHNsdWljZVJlYWRvdXQgPSBieUlkPEhUTUxFbGVtZW50Pignc2x1aWNlLXJlYWRvdXQnKTtcblxuICBwcml2YXRlIGh1ZEdvb2R3aWxsID0gYnlJZDxIVE1MRWxlbWVudD4oJ2h1ZC1nb29kd2lsbCcpO1xuICBwcml2YXRlIHRyZWF0eVNjaGVkdWxlID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ3RyZWF0eS1zY2hlZHVsZScpO1xuICBwcml2YXRlIHRyZWF0eUNhbmFsID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ3RyZWF0eS1jYW5hbCcpO1xuXG4gIHByaXZhdGUgdG9vbHRpcEVsID0gYnlJZDxIVE1MRWxlbWVudD4oJ21hcC10b29sdGlwJyk7XG5cbiAgcHJpdmF0ZSB0aXRsZU1vZGFsID0gYnlJZDxIVE1MRWxlbWVudD4oJ3RpdGxlLW1vZGFsJyk7XG4gIHByaXZhdGUgdGl0bGVCZXN0ID0gYnlJZDxIVE1MRWxlbWVudD4oJ3RpdGxlLWJlc3QnKTtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tc3RhcnQnKTtcblxuICBwcml2YXRlIGhlbHBNb2RhbCA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdoZWxwLW1vZGFsJyk7XG4gIHByaXZhdGUgYnRuSGVscENsb3NlID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1oZWxwLWNsb3NlJyk7XG5cbiAgcHJpdmF0ZSBzdW1tYXJ5TW9kYWwgPSBieUlkPEhUTUxFbGVtZW50Pignc3VtbWFyeS1tb2RhbCcpO1xuICBwcml2YXRlIHN1bW1hcnlLaWNrZXIgPSBieUlkPEhUTUxFbGVtZW50Pignc3VtbWFyeS1raWNrZXInKTtcbiAgcHJpdmF0ZSBzdW1tYXJ5SGVhZGluZyA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdzdW1tYXJ5LWhlYWRpbmcnKTtcbiAgcHJpdmF0ZSBzdW1tYXJ5RGVzYyA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdzdW1tYXJ5LWRlc2MnKTtcbiAgcHJpdmF0ZSBzdW1QYXNzZW5nZXJzID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bS1wYXNzZW5nZXJzJyk7XG4gIHByaXZhdGUgc3VtU3RhYmlsaXR5ID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bS1zdGFiaWxpdHknKTtcbiAgcHJpdmF0ZSBzdW1TY29yZSA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdzdW0tc2NvcmUnKTtcbiAgcHJpdmF0ZSBzdW1CZXN0ID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bS1iZXN0Jyk7XG4gIHByaXZhdGUgc3VtRGF5cyA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdzdW0tZGF5cycpO1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLXJlc3RhcnQnKTtcblxuICBwcml2YXRlIHdhc1BhdXNlZEJlZm9yZUhlbHAgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBzaW06IENvcnJpZG9yU2ltdWxhdGlvbixcbiAgICBhdWRpbzogQ29ycmlkb3JBdWRpbyxcbiAgICBvblN0YXJ0OiAoKSA9PiB2b2lkLFxuICAgIG9uUmVzdGFydDogKCkgPT4gdm9pZFxuICApIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5vblN0YXJ0ID0gb25TdGFydDtcbiAgICB0aGlzLm9uUmVzdGFydCA9IG9uUmVzdGFydDtcblxuICAgIC8vIERldmljZS1hd2FyZSBjb3B5XG4gICAgaWYgKHdpbmRvdy5tYXRjaE1lZGlhPy4oJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcykge1xuICAgICAgY29uc3QgY29weUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvcHktZGlzcGF0Y2gnKTtcbiAgICAgIGlmIChjb3B5RWwpIGNvcHlFbC50ZXh0Q29udGVudCA9ICdUYXAgYW55IHN0YXRpb24nO1xuICAgIH1cblxuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuc3luYygpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9uU3RhcnQoKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5vblJlc3RhcnQoKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVNwZWVkKCk7XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMud2FzUGF1c2VkQmVmb3JlSGVscCA9IHRoaXMuc2ltLnBhdXNlZDtcbiAgICAgIHRoaXMuc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscENsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gdGhpcy53YXNQYXVzZWRCZWZvcmVIZWxwO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy50b29sRGlzcGF0Y2guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zZXRUb29sKCdkaXNwYXRjaCcpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG4gICAgdGhpcy50b29sVGVudC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnNldFRvb2woJ3RlbnQnKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuICAgIHRoaXMudG9vbExpYWlzb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zZXRUb29sKCdsaWFpc29uJyk7XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2x1aWNlV2VzdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnNoaWZ0U2x1aWNlKDAuMSk7XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcbiAgICB0aGlzLnNsdWljZUVhc3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zaGlmdFNsdWljZSgtMC4xKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy50cmVhdHlTY2hlZHVsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmVuYWN0VHJlYXR5KCdzY2hlZHVsZScpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG4gICAgdGhpcy50cmVhdHlDYW5hbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmVuYWN0VHJlYXR5KCdjYW5hbCcpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG4gIH1cblxuICBzZXRSZWNvcmQocmVjb3JkOiBTYXZlUmVjb3JkKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZUJlc3QudGV4dENvbnRlbnQgPSBgQmVzdCBTY29yZTogJHtyZWNvcmQuYmVzdFNjb3JlfSBcdTAwQjcgU2hpZnRzIENsZWFyZWQ6ICR7cmVjb3JkLnNoaWZ0c0NvbXBsZXRlZH1gO1xuICB9XG5cbiAgc2hvd1N1bW1hcnkodmljdG9yeTogYm9vbGVhbiwgcmVjb3JkOiBTYXZlUmVjb3JkKTogdm9pZCB7XG4gICAgdGhpcy5zdW1tYXJ5S2lja2VyLnRleHRDb250ZW50ID0gdmljdG9yeVxuICAgICAgPyAnQXVndXN0IDE5LCAxOTQ3IFx1MDBCNyBIYW5kb3ZlciBDb21wbGV0ZSdcbiAgICAgIDogJ0NvcnJpZG9yIERpc3J1cHRpb24gXHUwMEI3IFNoaWZ0IEhhbHRlZCc7XG4gICAgdGhpcy5zdW1tYXJ5SGVhZGluZy50ZXh0Q29udGVudCA9IHZpY3RvcnkgPyAnVHJhbnNpdGlvbiBTdGFiaWxpemVkJyA6ICdSZWdpb25hbCBHcmlkbG9jayc7XG4gICAgdGhpcy5zdW1tYXJ5RGVzYy50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgID8gJ0V4cHJlc3MgcGFzc2VuZ2VyIGNvcnJpZG9ycyBhbmQgVmVyYW5hIFJpdmVyIGlycmlnYXRpb24gY2FuYWxzIHJlbWFpbmVkIG9wZXJhdGlvbmFsIHRocm91Z2hvdXQgdGhlIGZpdmUtZGF5IGJvdW5kYXJ5IHRyYW5zaXRpb24uJ1xuICAgICAgOiAnU3VzdGFpbmVkIHRyYW5zaXQgY29uZ2VzdGlvbiBvciBkcnkgaXJyaWdhdGlvbiBjYW5hbHMgZXJvZGVkIHB1YmxpYyB0cnVzdC4gUmViYWxhbmNlIHNsdWljZSBnYXRlcyBhbmQgYm9yZGVyIHJvdXRpbmcgb24geW91ciBuZXh0IHNoaWZ0Lic7XG5cbiAgICB0aGlzLnN1bVBhc3NlbmdlcnMudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5zaW0ucGFzc2VuZ2Vyc0NsZWFyZWQpO1xuICAgIHRoaXMuc3VtU3RhYmlsaXR5LnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZCh0aGlzLnNpbS5zdGFiaWxpdHkpfSVgO1xuICAgIHRoaXMuc3VtU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5zaW0uc2NvcmUpO1xuICAgIHRoaXMuc3VtQmVzdC50ZXh0Q29udGVudCA9IFN0cmluZyhyZWNvcmQuYmVzdFNjb3JlKTtcbiAgICB0aGlzLnN1bURheXMudGV4dENvbnRlbnQgPSBgRGF5cyBDb21wbGV0ZWQ6ICR7dmljdG9yeSA/IFRPVEFMX0RBWVMgOiB0aGlzLnNpbS5kYXl9IC8gJHtUT1RBTF9EQVlTfWA7XG4gICAgdGhpcy5zdW1tYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaHVkLWhpZGRlbicpO1xuICAgIHRoaXMuc3luYygpO1xuICB9XG5cbiAgc2V0VG9vbHRpcChpbmZvOiBUb29sdGlwSW5mbyB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIWluZm8gfHwgdGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMudG9vbHRpcEVsLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudG9vbHRpcEVsLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7aW5mby50aXRsZX08L3N0cm9uZz4ke2luZm8uYm9keX1gO1xuICAgIHRoaXMudG9vbHRpcEVsLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xuICAgIGNvbnN0IHZ3ID0gd2luZG93LmlubmVyV2lkdGg7XG4gICAgY29uc3QgdmggPSB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgY29uc3QgcmVjdCA9IHRoaXMudG9vbHRpcEVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGNvbnN0IHggPSBNYXRoLm1pbih2dyAtIHJlY3Qud2lkdGggLSAxMiwgTWF0aC5tYXgoMTIsIGluZm8uc2NyZWVuWCArIDE0KSk7XG4gICAgY29uc3QgeSA9IE1hdGgubWluKHZoIC0gcmVjdC5oZWlnaHQgLSAxMiwgTWF0aC5tYXgoMTIsIGluZm8uc2NyZWVuWSAtIHJlY3QuaGVpZ2h0IC0gMTQpKTtcbiAgICB0aGlzLnRvb2x0aXBFbC5zdHlsZS5sZWZ0ID0gYCR7eH1weGA7XG4gICAgdGhpcy50b29sdGlwRWwuc3R5bGUudG9wID0gYCR7eX1weGA7XG4gIH1cblxuICBzeW5jKCk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzVGl0bGUgPSB0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZSc7XG5cbiAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLnRvcEJhci5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5ib3R0b21CYXIuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuYnVsbGV0aW5XcmFwLmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICBpZiAoaXNQbGF5aW5nIHx8IGlzVGl0bGUpIHtcbiAgICAgIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2h1ZC1oaWRkZW4nKTtcbiAgICB9XG5cbiAgICBpZiAoIWlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgLy8gVG9wIG1ldGVyc1xuICAgIHRoaXMuaHVkVHJhaW5zLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0uYXZhaWxhYmxlVHJhaW5zfS8ke01BWF9UUkFJTlN9YDtcbiAgICB0aGlzLmh1ZFRlbnRzLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0uYXZhaWxhYmxlVGVudHN9LyR7TUFYX1RFTlRTfWA7XG4gICAgdGhpcy5odWRMaWFpc29ucy50ZXh0Q29udGVudCA9IGAke3RoaXMuc2ltLmF2YWlsYWJsZUxpYWlzb25zfS8ke01BWF9MSUFJU09OU31gO1xuICAgIHRoaXMuaHVkQ2xlYXJlZC50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnNpbS5wYXNzZW5nZXJzQ2xlYXJlZCk7XG4gICAgdGhpcy5odWRDbG9jay50ZXh0Q29udGVudCA9IHRoaXMuc2ltLmdldENsb2NrTGFiZWwoKTtcblxuICAgIGNvbnN0IHdXYXRlciA9IE1hdGgucm91bmQodGhpcy5zaW0uaGVhZHdvcmtzLndlc3RXYXRlcik7XG4gICAgY29uc3QgZVdhdGVyID0gTWF0aC5yb3VuZCh0aGlzLnNpbS5oZWFkd29ya3MuZWFzdFdhdGVyKTtcbiAgICB0aGlzLmh1ZFdhdGVyVy50ZXh0Q29udGVudCA9IGAke3dXYXRlcn0lYDtcbiAgICB0aGlzLmh1ZFdhdGVyRS50ZXh0Q29udGVudCA9IGAke2VXYXRlcn0lYDtcbiAgICB0aGlzLmJhcldhdGVyVy5zdHlsZS53aWR0aCA9IGAke3dXYXRlcn0lYDtcbiAgICB0aGlzLmJhcldhdGVyRS5zdHlsZS53aWR0aCA9IGAke2VXYXRlcn0lYDtcbiAgICB0aGlzLmJhcldhdGVyVy5jbGFzc0xpc3QudG9nZ2xlKCdsb3cnLCB3V2F0ZXIgPCAyOCk7XG4gICAgdGhpcy5iYXJXYXRlckUuY2xhc3NMaXN0LnRvZ2dsZSgnbG93JywgZVdhdGVyIDwgMjgpO1xuXG4gICAgY29uc3Qgc3RhYiA9IE1hdGgucm91bmQodGhpcy5zaW0uc3RhYmlsaXR5KTtcbiAgICB0aGlzLmh1ZFN0YWJpbGl0eS50ZXh0Q29udGVudCA9IGAke3N0YWJ9JWA7XG4gICAgdGhpcy5iYXJTdGFiaWxpdHkuc3R5bGUud2lkdGggPSBgJHtzdGFifSVgO1xuICAgIHRoaXMuYmFyU3RhYmlsaXR5LmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBzdGFiIDwgNTUgJiYgc3RhYiA+PSAzMCk7XG4gICAgdGhpcy5iYXJTdGFiaWxpdHkuY2xhc3NMaXN0LnRvZ2dsZSgnY3JpdCcsIHN0YWIgPCAzMCk7XG5cbiAgICAvLyBDb250cm9sc1xuICAgIHRoaXMuYnRuU3BlZWQudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5zcGVlZE11bHRpcGxpZXJ9eGA7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLnNpbS5zcGVlZE11bHRpcGxpZXIgPT09IDIpO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSB0aGlzLnNpbS5wYXVzZWQgPyAnXHUyNUI2JyA6ICdJSSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLnNpbS5wYXVzZWQpO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ01VVEUnIDogJ1NGWCc7XG4gICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuYXVkaW8uaXNNdXRlZCgpKTtcblxuICAgIC8vIEJ1bGxldGluXG4gICAgdGhpcy5idWxsZXRpblRhZy50ZXh0Q29udGVudCA9IHRoaXMuc2ltLmJ1bGxldGluLnRhZztcbiAgICB0aGlzLmJ1bGxldGluVGV4dC50ZXh0Q29udGVudCA9IHRoaXMuc2ltLmJ1bGxldGluLnRleHQ7XG4gICAgdGhpcy5idWxsZXRpbkVsLmNsYXNzTmFtZSA9IGBidWxsZXRpbiAke3RoaXMuc2ltLmJ1bGxldGluLnRvbmV9YDtcblxuICAgIC8vIEJvdHRvbSB0b29sc1xuICAgIHRoaXMudG9vbERpc3BhdGNoLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuc2ltLnRvb2wgPT09ICdkaXNwYXRjaCcpO1xuICAgIHRoaXMudG9vbFRlbnQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGhpcy5zaW0udG9vbCA9PT0gJ3RlbnQnKTtcbiAgICB0aGlzLnRvb2xMaWFpc29uLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuc2ltLnRvb2wgPT09ICdsaWFpc29uJyk7XG4gICAgdGhpcy5iYWRnZVRyYWlucy50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnNpbS5hdmFpbGFibGVUcmFpbnMpO1xuICAgIHRoaXMuYmFkZ2VUZW50cy50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnNpbS5hdmFpbGFibGVUZW50cyk7XG4gICAgdGhpcy5iYWRnZUxpYWlzb25zLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuc2ltLmF2YWlsYWJsZUxpYWlzb25zKTtcblxuICAgIGNvbnN0IHdQY3QgPSBNYXRoLnJvdW5kKHRoaXMuc2ltLmhlYWR3b3Jrcy53ZXN0UmF0aW8gKiAxMDApO1xuICAgIHRoaXMuc2x1aWNlUmVhZG91dC50ZXh0Q29udGVudCA9IGBXJHt3UGN0fSAvIEUkezEwMCAtIHdQY3R9YDtcblxuICAgIGNvbnN0IGd3ID0gTWF0aC5mbG9vcih0aGlzLnNpbS5nb29kd2lsbCk7XG4gICAgdGhpcy5odWRHb29kd2lsbC50ZXh0Q29udGVudCA9IGBESVBMT01BQ1kgJHtnd31gO1xuXG4gICAgLy8gVHJlYXRpZXNcbiAgICBpZiAodGhpcy5zaW0uYWR2YW5jZVNjaGVkdWxlVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnRyZWF0eVNjaGVkdWxlLmNsYXNzTmFtZSA9ICd0b29sLWJ0biB0cmVhdHkgYWN0aXZlLXRyZWF0eSc7XG4gICAgICB0aGlzLnRyZWF0eVNjaGVkdWxlLmRpc2FibGVkID0gZmFsc2U7XG4gICAgICB0aGlzLnRyZWF0eVNjaGVkdWxlLmlubmVySFRNTCA9IGBTY2hlZHVsZSBBY3RpdmUgPHNwYW4gY2xhc3M9XCJiYWRnZS1udW1cIj4ke01hdGguY2VpbCh0aGlzLnNpbS5hZHZhbmNlU2NoZWR1bGVUaW1lcil9czwvc3Bhbj5gO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjYW4gPSBndyA+PSBUUkVBVFlfQ09TVDtcbiAgICAgIHRoaXMudHJlYXR5U2NoZWR1bGUuY2xhc3NOYW1lID0gYHRvb2wtYnRuIHRyZWF0eSAke2NhbiA/ICdyZWFkeScgOiAnJ31gO1xuICAgICAgdGhpcy50cmVhdHlTY2hlZHVsZS5kaXNhYmxlZCA9ICFjYW47XG4gICAgICB0aGlzLnRyZWF0eVNjaGVkdWxlLmlubmVySFRNTCA9IGBBZHZhbmNlIFNjaGVkdWxlIDxzcGFuIGNsYXNzPVwiYmFkZ2UtbnVtXCI+JHtUUkVBVFlfQ09TVH08L3NwYW4+YDtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zaW0uam9pbnRDYW5hbFRpbWVyID4gMCkge1xuICAgICAgdGhpcy50cmVhdHlDYW5hbC5jbGFzc05hbWUgPSAndG9vbC1idG4gdHJlYXR5IGFjdGl2ZS10cmVhdHknO1xuICAgICAgdGhpcy50cmVhdHlDYW5hbC5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy50cmVhdHlDYW5hbC5pbm5lckhUTUwgPSBgQ2FuYWwgQWNjb3JkIDxzcGFuIGNsYXNzPVwiYmFkZ2UtbnVtXCI+JHtNYXRoLmNlaWwodGhpcy5zaW0uam9pbnRDYW5hbFRpbWVyKX1zPC9zcGFuPmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGNhbiA9IGd3ID49IFRSRUFUWV9DT1NUO1xuICAgICAgdGhpcy50cmVhdHlDYW5hbC5jbGFzc05hbWUgPSBgdG9vbC1idG4gdHJlYXR5ICR7Y2FuID8gJ3JlYWR5JyA6ICcnfWA7XG4gICAgICB0aGlzLnRyZWF0eUNhbmFsLmRpc2FibGVkID0gIWNhbjtcbiAgICAgIHRoaXMudHJlYXR5Q2FuYWwuaW5uZXJIVE1MID0gYEpvaW50IENhbmFsIFRyZWF0eSA8c3BhbiBjbGFzcz1cImJhZGdlLW51bVwiPiR7VFJFQVRZX0NPU1R9PC9zcGFuPmA7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIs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QU07QUFBQSxNQUNOLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLE1BQ25CO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQ2pCLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLE1BQ25CO0FBQUEsSUFDRjtBQUFBO0FBQUEsSUFFQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osUUFBUTtBQUFBLFFBQ04sRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsUUFDakIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsUUFDakIsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsUUFDakIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osUUFBUTtBQUFBLFFBQ04sRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsUUFDakIsRUFBRSxHQUFHLEtBQU0sR0FBRyxJQUFJO0FBQUEsUUFDbEIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osUUFBUTtBQUFBLFFBQ04sRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsUUFDakIsRUFBRSxHQUFHLEtBQUssR0FBRyxJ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
