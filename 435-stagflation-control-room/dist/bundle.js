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
  var DeskAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    lastClackMs = 0;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.72,
        muteStorageKey: "stagflation_desk_muted",
        defaultSfxMinGapMs: 35
      });
    }
    async initOnGesture() {
      await this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/bgm_dataroom.mp3"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.28, fadeMs: 600 });
      }
    }
    isMuted() {
      return this.audio.isMuted();
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    getCtx() {
      if (this.audio.isMuted() || !this.audio.context || !this.audio.sfxGain) return null;
      if (this.audio.context.state === "suspended") return null;
      return { ctx: this.audio.context, out: this.audio.sfxGain };
    }
    /** Crisp mechanical rotary dial click (Fed Interest Rate) */
    playDialClick(pitchShift = 0) {
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(620 + pitchShift * 18, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.032);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.036);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.04);
    }
    /** Heavy 1970s guarded toggle switch clunk (Emergency Price Controls) */
    playSwitchClunk(active) {
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(active ? 240 : 185, now);
      osc.frequency.exponentialRampToValueAtTime(active ? 95 : 70, now + 0.075);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, now);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.085);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.09);
    }
    /** 3-step detent selector snap (CAFE Mandates) */
    playDetentSnap(step) {
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const base = 420 + step * 110;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 0.55, now + 0.045);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.05);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.055);
    }
    /** Pneumatic valve release hiss + brass clank (SPR Release) */
    playValveRelease() {
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.28);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.42));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.setValueAtTime(1400, now);
      band.Q.setValueAtTime(1.4, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.28, now);
      nGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.28);
      noise.connect(band);
      band.connect(nGain);
      nGain.connect(out);
      noise.start(now);
      const osc = ctx.createOscillator();
      const oGain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.11);
      oGain.gain.setValueAtTime(0.24, now);
      oGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.12);
      osc.connect(oGain);
      oGain.connect(out);
      osc.start(now);
      osc.stop(now + 0.13);
    }
    /** Warm analog quarter-advance chime */
    playQuarterChime() {
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      [523.25, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const t = now + i * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(1e-3, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.16);
        osc.connect(gain);
        gain.connect(out);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    }
    /** Teletype mechanical clack (throttled) */
    playTeletypeClack() {
      const nowMs = performance.now();
      if (nowMs - this.lastClackMs < 75) return;
      this.lastClackMs = nowMs;
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.018);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(1800, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.018);
      src.connect(hp);
      hp.connect(gain);
      gain.connect(out);
      src.start(now);
    }
    /** Urgent 1970s oil shock alert bell/klaxon */
    playShockAlert() {
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        const t = now + i * 0.16;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(780, t);
        osc.frequency.setValueAtTime(620, t + 0.07);
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(1800, t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.13);
        osc.connect(lp);
        lp.connect(gain);
        gain.connect(out);
        osc.start(t);
        osc.stop(t + 0.14);
      }
    }
    /** End-of-term report card chord */
    playReportChord(passed) {
      const res = this.getCtx();
      if (!res) return;
      const { ctx, out } = res;
      const now = ctx.currentTime;
      const notes = passed ? [261.63, 329.63, 392, 523.25] : [220, 261.63, 311.13];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        const t = now + idx * 0.06;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.65);
        osc.connect(gain);
        gain.connect(out);
        osc.start(t);
        osc.stop(t + 0.68);
      });
    }
  };

  // src/simulation.ts
  var TOTAL_QUARTERS = 40;
  var EMBARGO_QUARTER = 3;
  var SECOND_SHOCK_QUARTER = 25;
  function formatQuarter(index) {
    const clamped = Math.max(0, Math.min(TOTAL_QUARTERS - 1, index));
    const year = 1973 + Math.floor(clamped / 4);
    const quarter = clamped % 4 + 1;
    return { label: `${year} Q${quarter}`, year, quarter };
  }
  var MacroSimulation = class {
    metrics;
    policy;
    history = [];
    fedRateQueue = [];
    latestHeadline = "";
    latestAdvisory = "";
    isShockActive = false;
    report = null;
    usedPriceControlsQuarters = 0;
    sprReleasesCount = 0;
    maxFedRateUsed = 6;
    cafeStrictQuarters = 0;
    constructor() {
      this.metrics = this.initialMetrics();
      this.policy = this.initialPolicy();
      this.reset();
    }
    initialMetrics() {
      return {
        quarterIndex: 0,
        inflation: 4,
        unemployment: 4.9,
        miseryIndex: 8.9,
        gasLines: 0,
        oilPrice: 3.6,
        sprLevel: 80,
        oilDemand: 1,
        pentUpInflation: 0,
        highMiseryStreak: 0,
        highLinesStreak: 0
      };
    }
    initialPolicy() {
      return {
        fedRate: 6,
        priceControls: false,
        cafeLevel: 0,
        sprActiveQuarters: 0
      };
    }
    reset() {
      this.metrics = this.initialMetrics();
      this.policy = this.initialPolicy();
      this.fedRateQueue = [6, 6];
      this.history = [];
      this.report = null;
      this.isShockActive = false;
      this.usedPriceControlsQuarters = 0;
      this.sprReleasesCount = 0;
      this.maxFedRateUsed = 6;
      this.cafeStrictQuarters = 0;
      const q = formatQuarter(0);
      this.history.push({
        quarterIndex: 0,
        label: q.label,
        year: q.year,
        quarter: q.quarter,
        inflation: this.metrics.inflation,
        unemployment: this.metrics.unemployment,
        miseryIndex: this.metrics.miseryIndex,
        gasLines: this.metrics.gasLines,
        oilPrice: this.metrics.oilPrice,
        sprLevel: this.metrics.sprLevel,
        oilDemand: this.metrics.oilDemand,
        fedRate: this.policy.fedRate,
        priceControls: this.policy.priceControls,
        cafeLevel: this.policy.cafeLevel,
        sprActive: false,
        shockEvent: "none"
      });
      this.latestHeadline = "1973 Q1 \u2014 ECONOMIC POLICY DESK ONLINE \u2014 INFLATION 4.0%, UNEMPLOYMENT 4.9% \u2014 WATCH GLOBAL OIL MARKETS";
      this.latestAdvisory = "Economy steady. Consider CAFE fuel standards early and prepare for oil supply disruptions.";
    }
    setFedRate(rate) {
      const snapped = Math.round(Math.max(4, Math.min(20, rate)) * 2) / 2;
      this.policy.fedRate = snapped;
      return snapped;
    }
    setPriceControls(enabled) {
      this.policy.priceControls = enabled;
      return enabled;
    }
    setCafeLevel(level) {
      this.policy.cafeLevel = level;
      return level;
    }
    releaseSpr() {
      if (this.policy.sprActiveQuarters > 0 || this.metrics.sprLevel < 25) {
        return false;
      }
      this.policy.sprActiveQuarters = 3;
      this.sprReleasesCount += 1;
      return true;
    }
    canReleaseSpr() {
      return this.policy.sprActiveQuarters === 0 && this.metrics.sprLevel >= 25;
    }
    getRealInterestRate() {
      return +(this.policy.fedRate - this.metrics.inflation).toFixed(1);
    }
    getOilShockIntensity(q) {
      let baseOilPrice = 3.6;
      let supplyShock = 0;
      let event = "none";
      if (q >= EMBARGO_QUARTER && q < SECOND_SHOCK_QUARTER) {
        const dt = q - EMBARGO_QUARTER;
        baseOilPrice = 12.2 + Math.min(2.4, dt * 0.12);
        if (dt === 0) event = "embargo_1973";
        if (dt < 7) {
          supplyShock = 1 * Math.exp(-dt * 0.38);
        }
      } else if (q >= SECOND_SHOCK_QUARTER) {
        const dt = q - SECOND_SHOCK_QUARTER;
        baseOilPrice = 31.5 - Math.min(3.5, Math.max(0, dt - 6) * 0.45);
        if (dt === 0) event = "shock_1979";
        if (dt < 8) {
          supplyShock = 1.18 * Math.exp(-dt * 0.34);
        }
      }
      return { supplyShock, baseOilPrice, event };
    }
    advanceQuarter() {
      if (this.report) {
        return {
          record: this.history[this.history.length - 1],
          headline: this.latestHeadline,
          advisory: this.latestAdvisory,
          isShock: false,
          ended: true,
          report: this.report
        };
      }
      const nextQ = this.metrics.quarterIndex + 1;
      const m = this.metrics;
      const p = this.policy;
      if (p.priceControls) this.usedPriceControlsQuarters += 1;
      if (p.fedRate > this.maxFedRateUsed) this.maxFedRateUsed = p.fedRate;
      if (p.cafeLevel === 2) this.cafeStrictQuarters += 1;
      let cafeUnemploymentDrag = 0;
      if (p.cafeLevel === 0) {
        m.oilDemand = Math.min(1.05, m.oilDemand + 5e-3);
      } else if (p.cafeLevel === 1) {
        if (m.oilDemand > 0.74) {
          m.oilDemand = Math.max(0.74, m.oilDemand - 0.015);
          cafeUnemploymentDrag = 0.11;
        }
      } else {
        if (m.oilDemand > 0.58) {
          m.oilDemand = Math.max(0.58, m.oilDemand - 0.027);
          cafeUnemploymentDrag = 0.25;
        }
      }
      const { supplyShock, baseOilPrice, event } = this.getOilShockIntensity(nextQ);
      const sprActive = p.sprActiveQuarters > 0 && m.sprLevel > 0;
      let sprMitigation = 0;
      if (sprActive) {
        sprMitigation = 0.38;
        m.sprLevel = Math.max(0, m.sprLevel - 10);
        p.sprActiveQuarters = Math.max(0, p.sprActiveQuarters - 1);
      } else if (supplyShock < 0.25 && m.oilPrice < 18) {
        m.sprLevel = Math.min(100, m.sprLevel + 4.5);
      } else if (supplyShock < 0.2 && m.sprLevel < 55) {
        m.sprLevel = Math.min(100, m.sprLevel + 2.5);
      }
      const shockSpike = supplyShock * (nextQ >= SECOND_SHOCK_QUARTER ? 11.5 : 4.8);
      const demandMultiplier = 0.55 + 0.45 * m.oilDemand;
      const targetOilPrice = (baseOilPrice + shockSpike) * demandMultiplier * (1 - sprMitigation * 0.45);
      m.oilPrice = +(m.oilPrice * 0.28 + targetOilPrice * 0.72).toFixed(2);
      this.fedRateQueue.push(p.fedRate);
      const laggedFedRate = this.fedRateQueue.shift() ?? p.fedRate;
      const effectiveRealRate = laggedFedRate - m.inflation;
      const oilInflationPush = supplyShock * 4.4 * m.oilDemand * (1 - sprMitigation);
      const monetaryCooling = (effectiveRealRate - 1.5) * 0.24;
      const expectationDrift = m.inflation > 6.5 ? (m.inflation - 6.5) * 0.08 : -0.05;
      const slackCooling = Math.max(0, m.unemployment - 6.5) * 0.12;
      let rawInflation = m.inflation + oilInflationPush + expectationDrift - monetaryCooling - slackCooling;
      if (p.priceControls) {
        const suppression = 0.95 + supplyShock * 1.35;
        rawInflation = Math.max(3.2, rawInflation - suppression);
        m.pentUpInflation = Math.min(6.5, m.pentUpInflation + suppression * 0.58);
      } else if (m.pentUpInflation > 0.05) {
        const release = m.pentUpInflation * 0.48;
        rawInflation += release;
        m.pentUpInflation = Math.max(0, m.pentUpInflation - release);
      }
      m.inflation = +Math.max(1.8, Math.min(22, rawInflation)).toFixed(1);
      const naturalRate = 5.1;
      const rateRecessionPush = effectiveRealRate > 2 ? (effectiveRealRate - 2) * 0.22 : (effectiveRealRate - 2) * 0.07;
      const oilRecessionPush = supplyShock * 1.15 * m.oilDemand * (1 - sprMitigation * 0.5);
      const meanReversion = (naturalRate - m.unemployment) * 0.14;
      const shortageDrag = m.gasLines > 55 ? (m.gasLines - 55) / 45 * 0.45 : 0;
      const nextUnemp = m.unemployment + rateRecessionPush + oilRecessionPush + cafeUnemploymentDrag + shortageDrag + meanReversion;
      m.unemployment = +Math.max(3.4, Math.min(16.5, nextUnemp)).toFixed(1);
      let lineDelta = 0;
      if (p.priceControls) {
        const priceGapPressure = Math.max(0, (m.oilPrice - 5.5) * 0.95);
        lineDelta = 11 + supplyShock * 28 * m.oilDemand + priceGapPressure - (sprActive ? 14 : 0);
      } else {
        const acutePanic = supplyShock > 0.72 ? 11 * m.oilDemand - (sprActive ? 8 : 0) : 0;
        lineDelta = acutePanic - 22;
      }
      m.gasLines = Math.round(Math.max(0, Math.min(100, m.gasLines + lineDelta)));
      m.quarterIndex = nextQ;
      m.miseryIndex = +(m.inflation + m.unemployment).toFixed(1);
      if (m.miseryIndex >= 28) {
        m.highMiseryStreak += 1;
      } else {
        m.highMiseryStreak = 0;
      }
      if (m.gasLines >= 95) {
        m.highLinesStreak += 1;
      } else {
        m.highLinesStreak = 0;
      }
      this.isShockActive = supplyShock >= 0.45;
      const q = formatQuarter(nextQ);
      const record = {
        quarterIndex: nextQ,
        label: q.label,
        year: q.year,
        quarter: q.quarter,
        inflation: m.inflation,
        unemployment: m.unemployment,
        miseryIndex: m.miseryIndex,
        gasLines: m.gasLines,
        oilPrice: m.oilPrice,
        sprLevel: Math.round(m.sprLevel),
        oilDemand: m.oilDemand,
        fedRate: p.fedRate,
        priceControls: p.priceControls,
        cafeLevel: p.cafeLevel,
        sprActive,
        shockEvent: event
      };
      this.history.push(record);
      this.latestHeadline = this.buildHeadline(record, supplyShock);
      this.latestAdvisory = this.buildAdvisory(record, supplyShock, effectiveRealRate);
      let ended = false;
      if (m.highMiseryStreak >= 2) {
        ended = true;
        this.report = this.buildReport(
          true,
          "Misery Index stayed above 28.0 for two consecutive quarters \u2014 economic crisis declared."
        );
      } else if (m.highLinesStreak >= 2) {
        ended = true;
        this.report = this.buildReport(
          true,
          "Fuel shortages exceeded 95% for two straight quarters \u2014 nationwide gas-station gridlock."
        );
      } else if (nextQ >= TOTAL_QUARTERS - 1) {
        ended = true;
        this.report = this.buildReport(false, null);
      }
      return {
        record,
        headline: this.latestHeadline,
        advisory: this.latestAdvisory,
        isShock: event !== "none",
        ended,
        report: this.report
      };
    }
    buildHeadline(r, supplyShock) {
      if (r.shockEvent === "embargo_1973") {
        return `ALERT ${r.label} \u2014 OPEC OIL EMBARGO DECLARED \u2014 CRUDE SURGES TO $${r.oilPrice.toFixed(2)}/BBL \u2014 STAGFLATION THREAT!`;
      }
      if (r.shockEvent === "shock_1979") {
        return `ALERT ${r.label} \u2014 SECOND OIL SHOCK HITS GLOBAL MARKETS \u2014 CRUDE JUMPS TO $${r.oilPrice.toFixed(2)}/BBL!`;
      }
      if (r.gasLines >= 80) {
        return `${r.label} \u2014 MILES-LONG GAS STATION LINES UNDER PRICE FREEZE (${r.gasLines}% SHORTAGE) \u2014 MOTORISTS RATIONED BY ODD/EVEN PLATES`;
      }
      if (r.gasLines >= 45 && r.priceControls) {
        return `${r.label} \u2014 PRICE CONTROLS TRIGGER PUMP SHORTAGES (${r.gasLines}%) AS STATIONS RUN DRY`;
      }
      if (r.sprActive) {
        return `${r.label} \u2014 STRATEGIC OIL RESERVE VALVE OPEN (${r.sprLevel}% LEFT) \u2014 CRUDE CUSHIONED AT $${r.oilPrice.toFixed(2)}/BBL`;
      }
      if (r.miseryIndex >= 24) {
        return `WARNING ${r.label} \u2014 MISERY INDEX HITS ${r.miseryIndex.toFixed(1)} (INFLATION ${r.inflation.toFixed(1)}%, UNEMPLOYMENT ${r.unemployment.toFixed(1)}%)`;
      }
      if (r.fedRate >= 15) {
        return `${r.label} \u2014 FEDERAL RESERVE HOLDS VOLCKER-STYLE ${r.fedRate.toFixed(1)}% RATE TO BREAK INFLATION EXPECTATIONS`;
      }
      if (r.quarterIndex === TOTAL_QUARTERS - 1) {
        return `${r.label} \u2014 DECADE TERM COMPLETE \u2014 FINAL MISERY INDEX ${r.miseryIndex.toFixed(1)} \u2014 COMPILING POLICY REPORT CARD`;
      }
      if (supplyShock > 0.35) {
        return `${r.label} \u2014 ENERGY SHOCK RIPPLES THROUGH ECONOMY \u2014 OIL $${r.oilPrice.toFixed(2)}/BBL \xB7 INFLATION ${r.inflation.toFixed(1)}%`;
      }
      if (r.inflation <= 5.5 && r.unemployment <= 6.5) {
        return `${r.label} \u2014 PRICE STABILITY HOLDING \u2014 INFLATION ${r.inflation.toFixed(1)}% \xB7 UNEMPLOYMENT ${r.unemployment.toFixed(1)}%`;
      }
      return `${r.label} \u2014 CPI INFLATION ${r.inflation.toFixed(1)}% \xB7 UNEMPLOYMENT ${r.unemployment.toFixed(1)}% \xB7 OIL $${r.oilPrice.toFixed(2)}/BBL`;
    }
    buildAdvisory(r, supplyShock, realRate) {
      if (this.metrics.highLinesStreak === 1) {
        return "CRITICAL: Gas lines at 95%+! Lift Price Controls immediately or face gridlock.";
      }
      if (this.metrics.highMiseryStreak === 1) {
        return "CRITICAL: Misery Index above 28! Bring down inflation or ease recession next quarter.";
      }
      if (r.shockEvent === "embargo_1973") {
        return "1973 Embargo! Consider releasing SPR and lifting Fed rates \u2014 avoid long price caps.";
      }
      if (r.shockEvent === "shock_1979") {
        return "1979 Oil Shock! Firm Fed rates + SPR release tame inflation; CAFE cuts oil pain.";
      }
      if (r.priceControls && r.gasLines >= 40) {
        return `Price caps are creating ${r.gasLines}% pump queues and storing pent-up inflation.`;
      }
      if (r.inflation >= 10 && realRate < 1.5) {
        return "Real interest rate is too low to cool inflation. Raise the Fed rate above CPI.";
      }
      if (r.unemployment >= 10.5 && r.inflation < 6.5) {
        return "Inflation is cooling, but tight money is deepening unemployment. Consider easing rates.";
      }
      if (r.quarterIndex >= 16 && r.quarterIndex < SECOND_SHOCK_QUARTER && r.oilDemand > 0.85) {
        return "Oil markets look calm, but another shock could hit. Enable CAFE mandates now.";
      }
      if (supplyShock > 0.35 && this.canReleaseSpr()) {
        return "Active supply shock underway \u2014 Strategic Oil Reserve is ready to blunt crude prices.";
      }
      return `Fed rate ${r.fedRate.toFixed(1)}% (real ${realRate >= 0 ? "+" : ""}${realRate.toFixed(1)}%). Oil demand at ${Math.round(r.oilDemand * 100)}%.`;
    }
    buildReport(failed, failureReason) {
      const n = this.history.length;
      const avgMisery = +(this.history.reduce((acc, h) => acc + h.miseryIndex, 0) / n).toFixed(1);
      const peakInflation = +Math.max(...this.history.map((h) => h.inflation)).toFixed(1);
      const peakUnemployment = +Math.max(...this.history.map((h) => h.unemployment)).toFixed(1);
      const peakGasLines = Math.max(...this.history.map((h) => h.gasLines));
      const finalOilDemandPct = Math.round(this.metrics.oilDemand * 100);
      let score = Math.round(
        1e3 - Math.max(0, avgMisery - 10) * 32 - Math.max(0, peakInflation - 8) * 14 - Math.max(0, peakGasLines - 20) * 2.4 - (failed ? 320 : 0) + Math.max(0, 100 - finalOilDemandPct) * 2.5
      );
      score = Math.max(0, Math.min(1e3, score));
      let grade;
      let title;
      if (failed) {
        grade = "F";
        title = this.metrics.highLinesStreak >= 2 ? "Price-Control Gridlock" : "Stagflation Spiral";
      } else if (avgMisery <= 13.8 && peakGasLines <= 45) {
        grade = "A";
        title = "Master Macroeconomic Stabilizer";
      } else if (avgMisery <= 16.5 && peakGasLines <= 70) {
        grade = "B";
        title = "Steady Policy Navigator";
      } else if (avgMisery <= 19.5) {
        grade = "C";
        title = "Bumpy Landing Advisor";
      } else {
        grade = "D";
        title = "Stagflation Survivor";
      }
      const takeaways = [];
      if (failureReason) {
        takeaways.push(failureReason);
      }
      if (this.usedPriceControlsQuarters >= 4) {
        takeaways.push(
          `Emergency Price Controls were active for ${this.usedPriceControlsQuarters} quarters, driving peak gas-station lines to ${peakGasLines}% \u2014 illustrating how price caps create shortages.`
        );
      } else {
        takeaways.push(
          `You avoided prolonged retail price freezes (peak gas lines ${peakGasLines}%), allowing fuel markets to clear without chronic rationing.`
        );
      }
      if (finalOilDemandPct <= 75) {
        takeaways.push(
          `CAFE fuel-economy mandates cut oil intensity to ${finalOilDemandPct}% of 1973 levels, visibly blunting the 1979 second oil shock.`
        );
      } else {
        takeaways.push(
          `Oil intensity remained high (${finalOilDemandPct}%), leaving the economy heavily exposed when the 1979 shock doubled crude prices.`
        );
      }
      if (this.maxFedRateUsed >= 13.5) {
        takeaways.push(
          `Raising the Fed rate up to ${this.maxFedRateUsed.toFixed(1)}% broke inflation momentum (peak ${peakInflation}%) at the cost of a short-term unemployment spike (peak ${peakUnemployment}%).`
        );
      } else if (this.sprReleasesCount > 0) {
        takeaways.push(
          `You deployed the Strategic Oil Reserve ${this.sprReleasesCount} time(s) to soften price spikes, though stronger Fed tightening is needed to anchor inflation long-term.`
        );
      } else {
        takeaways.push(
          `Keeping Fed rates below 13.5% cushioned unemployment (peak ${peakUnemployment}%), but allowed inflation to climb to ${peakInflation}%.`
        );
      }
      return {
        grade,
        title,
        failed,
        failureReason,
        avgMisery,
        peakInflation,
        peakUnemployment,
        peakGasLines,
        finalOilDemandPct,
        quartersCompleted: this.metrics.quarterIndex + 1,
        takeaways: takeaways.slice(0, 3),
        score
      };
    }
  };

  // src/charts.ts
  var DeskRenderer = class {
    chartCanvas;
    chartCtx;
    gaugesCanvas;
    gaugesCtx;
    smooth = {
      gasLines: 0,
      oilPrice: 3.6,
      sprLevel: 80
    };
    constructor(chartCanvas, gaugesCanvas) {
      this.chartCanvas = chartCanvas;
      const cCtx = chartCanvas.getContext("2d");
      if (!cCtx) throw new Error("Could not initialize chart 2D context");
      this.chartCtx = cCtx;
      this.gaugesCanvas = gaugesCanvas;
      const gCtx = gaugesCanvas.getContext("2d");
      if (!gCtx) throw new Error("Could not initialize gauges 2D context");
      this.gaugesCtx = gCtx;
    }
    resize() {
      this.resizeCanvas(this.chartCanvas);
      this.resizeCanvas(this.gaugesCanvas);
    }
    resizeCanvas(canvas) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    }
    render(history, dt, timeSec, isShockActive, sprActive) {
      const latest = history[history.length - 1];
      if (!latest) return;
      const lerp = Math.min(1, dt * 7.5);
      this.smooth.gasLines += (latest.gasLines - this.smooth.gasLines) * lerp;
      this.smooth.oilPrice += (latest.oilPrice - this.smooth.oilPrice) * lerp;
      this.smooth.sprLevel += (latest.sprLevel - this.smooth.sprLevel) * lerp;
      this.drawMacroChart(history, timeSec);
      this.drawAnalogGauges(latest, timeSec, isShockActive, sprActive);
    }
    drawMacroChart(history, timeSec) {
      const canvas = this.chartCanvas;
      const ctx = this.chartCtx;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      if (w < 40 || h < 40) return;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#f8f2e7";
      ctx.fillRect(0, 0, w, h);
      const padL = 38;
      const padR = 14;
      const padT = 22;
      const padB = 24;
      const plotW = Math.max(10, w - padL - padR);
      const plotH = Math.max(10, h - padT - padB);
      const maxY = 20;
      const xOf = (q) => padL + q / (TOTAL_QUARTERS - 1) * plotW;
      const yOf = (val) => padT + (1 - Math.min(maxY, Math.max(0, val)) / maxY) * plotH;
      const drawShockBand = (startQ, spanQ, label) => {
        const bx = xOf(startQ);
        const bw = Math.max(12, xOf(Math.min(TOTAL_QUARTERS - 1, startQ + spanQ)) - bx);
        ctx.fillStyle = "rgba(201, 52, 43, 0.09)";
        ctx.fillRect(bx, padT, bw, plotH);
        ctx.strokeStyle = "rgba(201, 52, 43, 0.45)";
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx, padT);
        ctx.lineTo(bx, padT + plotH);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#a62c24";
        ctx.font = "700 9.5px SpaceMono, monospace";
        ctx.textAlign = "left";
        ctx.fillText(label, bx + 3, padT + 10);
      };
      drawShockBand(EMBARGO_QUARTER, 3, "73 EMBARGO");
      drawShockBand(SECOND_SHOCK_QUARTER, 4, "79 SHOCK");
      ctx.font = "700 10px SpaceMono, monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let pct = 0; pct <= maxY; pct += 5) {
        const y = yOf(pct);
        ctx.strokeStyle = pct === 0 ? "#7d705e" : "rgba(125, 112, 94, 0.25)";
        ctx.lineWidth = pct === 0 ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();
        ctx.fillStyle = "#5e5245";
        ctx.fillText(`${pct}%`, padL - 5, y);
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let yr = 1973; yr <= 1982; yr++) {
        const qIdx = (yr - 1973) * 4;
        const x = xOf(qIdx);
        ctx.strokeStyle = "rgba(125, 112, 94, 0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, padT);
        ctx.lineTo(x, padT + plotH);
        ctx.stroke();
        if (w >= 460 || yr % 2 === 1) {
          ctx.fillStyle = "#5e5245";
          ctx.fillText(`'${String(yr).slice(2)}`, x + 4, padT + plotH + 6);
        }
      }
      ctx.strokeStyle = "#8b7e6b";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(padL, padT, plotW, plotH);
      if (history.length > 1) {
        ctx.beginPath();
        history.forEach((pt, idx) => {
          const px = xOf(pt.quarterIndex);
          const py = yOf(pt.inflation);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        const lastPt = history[history.length - 1];
        ctx.lineTo(xOf(lastPt.quarterIndex), padT + plotH);
        ctx.lineTo(xOf(0), padT + plotH);
        ctx.closePath();
        ctx.fillStyle = "rgba(217, 93, 36, 0.11)";
        ctx.fill();
      }
      this.drawSeries(ctx, history, xOf, (pt) => yOf(pt.unemployment), "#1f7a7a", 2.6);
      this.drawSeries(ctx, history, xOf, (pt) => yOf(pt.inflation), "#d95d24", 2.8);
      const latest = history[history.length - 1];
      const lx = xOf(latest.quarterIndex);
      const pulse = 4.2 + Math.sin(timeSec * 5) * 0.9;
      const drawDot = (x, y, color) => {
        ctx.beginPath();
        ctx.arc(x, y, pulse, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "#fff9f0";
        ctx.stroke();
      };
      drawDot(lx, yOf(latest.unemployment), "#1f7a7a");
      drawDot(lx, yOf(latest.inflation), "#d95d24");
      ctx.font = "700 10px SpaceMono, monospace";
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      ctx.fillStyle = "#d95d24";
      ctx.fillRect(padL + 4, 8, 12, 4);
      ctx.fillStyle = "#3b2a1e";
      ctx.fillText("INFLATION %", padL + 20, 10);
      const leg2X = padL + 112;
      ctx.fillStyle = "#1f7a7a";
      ctx.fillRect(leg2X, 8, 12, 4);
      ctx.fillStyle = "#3b2a1e";
      ctx.fillText("UNEMPLOYMENT %", leg2X + 16, 10);
      ctx.restore();
    }
    drawSeries(ctx, history, xOf, yOf, color, width) {
      if (history.length === 0) return;
      ctx.beginPath();
      history.forEach((pt, idx) => {
        const px = xOf(pt.quarterIndex);
        const py = yOf(pt);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();
    }
    drawAnalogGauges(latest, timeSec, isShockActive, sprActive) {
      const canvas = this.gaugesCanvas;
      const ctx = this.gaugesCtx;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      if (w < 60 || h < 40) return;
      ctx.save();
      ctx.scale(dpr, dpr);
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#ebe3d5");
      grad.addColorStop(1, "#d5cbb9");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      const colW = w / 3;
      const tremor = isShockActive ? Math.sin(timeSec * 36) * 0.018 : 0;
      const dialCy = h * 0.64;
      const dialR = Math.min(colW * 0.38, h * 0.44);
      this.drawSemiDial(ctx, {
        cx: colW * 0.5,
        cy: dialCy,
        radius: dialR,
        norm: Math.max(0, Math.min(1, this.smooth.gasLines / 100 + tremor)),
        title: "GAS LINES",
        valueText: `${Math.round(this.smooth.gasLines)}%`,
        minLabel: "0%",
        maxLabel: "100%",
        accentColor: this.smooth.gasLines >= 60 ? "#c9342b" : "#d95d24",
        warnZoneStart: 0.6,
        subBarMode: "cars",
        subBarRatio: this.smooth.gasLines / 100
      });
      this.drawSemiDial(ctx, {
        cx: colW * 1.5,
        cy: dialCy,
        radius: dialR,
        norm: Math.max(0, Math.min(1, this.smooth.oilPrice / 45 + tremor)),
        title: "OIL PRICE",
        valueText: `$${this.smooth.oilPrice.toFixed(1)}`,
        minLabel: "$0",
        maxLabel: "$45",
        accentColor: isShockActive ? "#c9342b" : "#d95d24",
        warnZoneStart: 0.55,
        subBarMode: "unit",
        unitText: "USD / BARREL"
      });
      this.drawSemiDial(ctx, {
        cx: colW * 2.5,
        cy: dialCy,
        radius: dialR,
        norm: Math.max(0, Math.min(1, this.smooth.sprLevel / 100)),
        title: "OIL RESERVE",
        valueText: `${Math.round(this.smooth.sprLevel)}%`,
        minLabel: "E",
        maxLabel: "F",
        accentColor: sprActive ? "#e69d28" : "#1f7a7a",
        warnZoneStart: -1,
        lowWarnEnd: 0.25,
        subBarMode: "unit",
        unitText: sprActive ? "VALVE OPEN" : `DEMAND ${Math.round(latest.oilDemand * 100)}%`
      });
      ctx.strokeStyle = "rgba(90, 78, 63, 0.28)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(colW * i, 10);
        ctx.lineTo(colW * i, h - 10);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawSemiDial(ctx, cfg) {
      const r = Math.max(20, cfg.radius);
      const startAngle = Math.PI * 0.88;
      const endAngle = Math.PI * 2.12;
      const sweep = endAngle - startAngle;
      ctx.beginPath();
      ctx.arc(cfg.cx, cfg.cy, r, startAngle, endAngle);
      ctx.strokeStyle = "#4a3d31";
      ctx.lineWidth = Math.max(6, r * 0.19);
      ctx.lineCap = "butt";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cfg.cx, cfg.cy, r, startAngle, endAngle);
      ctx.strokeStyle = "#f8f2e7";
      ctx.lineWidth = Math.max(4, r * 0.14);
      ctx.stroke();
      if (cfg.warnZoneStart >= 0) {
        ctx.beginPath();
        ctx.arc(cfg.cx, cfg.cy, r, startAngle + sweep * cfg.warnZoneStart, endAngle);
        ctx.strokeStyle = "rgba(201, 52, 43, 0.55)";
        ctx.lineWidth = Math.max(4, r * 0.14);
        ctx.stroke();
      }
      if (cfg.lowWarnEnd && cfg.lowWarnEnd > 0) {
        ctx.beginPath();
        ctx.arc(cfg.cx, cfg.cy, r, startAngle, startAngle + sweep * cfg.lowWarnEnd);
        ctx.strokeStyle = "rgba(201, 52, 43, 0.55)";
        ctx.lineWidth = Math.max(4, r * 0.14);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cfg.cx, cfg.cy, r, startAngle, startAngle + sweep * cfg.norm);
      ctx.strokeStyle = cfg.accentColor;
      ctx.lineWidth = Math.max(3.5, r * 0.11);
      ctx.stroke();
      const tickCount = 8;
      for (let i = 0; i <= tickCount; i++) {
        const ang = startAngle + sweep * i / tickCount;
        const inner = r - Math.max(4, r * 0.15);
        const outer = r + Math.max(2, r * 0.05);
        ctx.beginPath();
        ctx.moveTo(cfg.cx + Math.cos(ang) * inner, cfg.cy + Math.sin(ang) * inner);
        ctx.lineTo(cfg.cx + Math.cos(ang) * outer, cfg.cy + Math.sin(ang) * outer);
        ctx.strokeStyle = "#3b2a1e";
        ctx.lineWidth = i % 2 === 0 ? 1.5 : 1;
        ctx.stroke();
      }
      const needleAng = startAngle + sweep * cfg.norm;
      const needleLen = r * 0.84;
      ctx.beginPath();
      ctx.moveTo(cfg.cx, cfg.cy);
      ctx.lineTo(cfg.cx + Math.cos(needleAng) * needleLen, cfg.cy + Math.sin(needleAng) * needleLen);
      ctx.strokeStyle = "#1f1813";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cfg.cx, cfg.cy, Math.max(4, r * 0.12), 0, Math.PI * 2);
      ctx.fillStyle = "#3b2a1e";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cfg.cx, cfg.cy, Math.max(2, r * 0.05), 0, Math.PI * 2);
      ctx.fillStyle = "#e8dec9";
      ctx.fill();
      ctx.fillStyle = "#3b2a1e";
      ctx.font = `700 ${Math.max(9.5, Math.min(12, r * 0.25))}px ChakraPetch, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(cfg.title, cfg.cx, cfg.cy - r - 5);
      ctx.font = `700 ${Math.max(8, Math.min(9.5, r * 0.19))}px SpaceMono, monospace`;
      ctx.fillStyle = "#5d5144";
      ctx.textBaseline = "top";
      ctx.textAlign = "center";
      ctx.fillText(cfg.minLabel, cfg.cx - r * 0.96, cfg.cy + r * 0.42);
      ctx.fillText(cfg.maxLabel, cfg.cx + r * 0.96, cfg.cy + r * 0.42);
      const boxW = Math.max(48, r * 1.15);
      const boxH = Math.max(17, r * 0.4);
      const bx = cfg.cx - boxW / 2;
      const by = cfg.cy + r * 0.24;
      ctx.fillStyle = "#171310";
      ctx.fillRect(bx, by, boxW, boxH);
      ctx.strokeStyle = "#5c4f41";
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, boxW, boxH);
      ctx.fillStyle = cfg.accentColor === "#1f7a7a" ? "#49d4cf" : "#ff9842";
      ctx.font = `700 ${Math.max(11, Math.min(14, r * 0.3))}px SpaceMono, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cfg.valueText, cfg.cx, by + boxH / 2 + 0.5);
      const subY = by + boxH + 7;
      if (cfg.subBarMode === "cars") {
        const dots = 8;
        const lit = Math.round((cfg.subBarRatio ?? 0) * dots);
        const dotW = Math.min(9, (boxW + 16) / dots - 2);
        const totalW = dots * (dotW + 2) - 2;
        const startX = cfg.cx - totalW / 2;
        for (let i = 0; i < dots; i++) {
          ctx.fillStyle = i < lit ? i >= 5 ? "#d93829" : "#e68c28" : "#b5aa98";
          ctx.fillRect(startX + i * (dotW + 2), subY - 3, dotW, 6);
        }
      } else if (cfg.unitText) {
        ctx.fillStyle = "#52473b";
        ctx.font = `700 ${Math.max(8.5, Math.min(10, r * 0.2))}px SpaceMono, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cfg.unitText, cfg.cx, subY);
      }
    }
  };

  // src/main.ts
  var AUTO_ADVANCE_SEC = 1.65;
  var StagflationDeskApp = class {
    sim = new MacroSimulation();
    audio = new DeskAudio();
    renderer;
    screen = "title";
    autoPlay = false;
    paused = false;
    autoTimer = 0;
    elapsedSec = 0;
    tickerOffset = 0;
    tickerClackAccum = 0;
    lastRafMs = 0;
    rafId = 0;
    // Cached DOM references
    tickerTextEl = document.getElementById("ticker-text");
    tickerTrackEl = document.getElementById("ticker-track");
    tickerWindowEl = document.querySelector(".ticker-window");
    tickerLampEl = document.getElementById("ticker-lamp");
    dateReadoutEl = document.getElementById("date-readout");
    quarterProgressEl = document.getElementById("quarter-progress");
    btnMute = document.getElementById("btn-mute");
    btnBriefing = document.getElementById("btn-briefing");
    valInflation = document.getElementById("val-inflation");
    valUnemployment = document.getElementById("val-unemployment");
    valMisery = document.getElementById("val-misery");
    cardMisery = document.getElementById("card-misery");
    advisorNote = document.getElementById("advisor-note");
    valFedRate = document.getElementById("val-fed-rate");
    fedSub = document.getElementById("fed-sub");
    sliderFed = document.getElementById("slider-fed");
    btnFedDown = document.getElementById("btn-fed-down");
    btnFedUp = document.getElementById("btn-fed-up");
    btnPriceControls = document.getElementById("btn-price-controls");
    priceSwitchText = document.getElementById("price-switch-text");
    priceSub = document.getElementById("price-sub");
    valOilDemand = document.getElementById("val-oil-demand");
    cafeSub = document.getElementById("cafe-sub");
    cafeButtons = [
      document.getElementById("btn-cafe-0"),
      document.getElementById("btn-cafe-1"),
      document.getElementById("btn-cafe-2")
    ];
    btnSprRelease = document.getElementById("btn-spr-release");
    sprSub = document.getElementById("spr-sub");
    btnNextQuarter = document.getElementById("btn-next-quarter");
    btnAutoPlay = document.getElementById("btn-auto-play");
    appEl = document.getElementById("app");
    modalBriefing = document.getElementById("modal-briefing");
    btnStartGame = document.getElementById("btn-start-game");
    modalReport = document.getElementById("modal-report");
    reportKicker = document.getElementById("report-kicker");
    reportVerdict = document.getElementById("report-verdict");
    reportGrade = document.getElementById("report-grade");
    reportStats = document.getElementById("report-stats");
    reportNotes = document.getElementById("report-notes");
    btnPlayAgain = document.getElementById("btn-play-again");
    constructor() {
      const chartCanvas = document.getElementById("macro-chart");
      const gaugesCanvas = document.getElementById("analog-gauges");
      this.renderer = new DeskRenderer(chartCanvas, gaugesCanvas);
      this.bindEvents();
      this.exposeGameHandle();
      this.syncUI();
      this.renderer.resize();
      this.startLoop();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          this.renderer.resize();
        });
      }
    }
    unlockAudio() {
      void this.audio.initOnGesture();
    }
    bindEvents() {
      window.addEventListener("resize", () => this.renderer.resize());
      this.btnStartGame.addEventListener("click", () => {
        this.unlockAudio();
        this.audio.playQuarterChime();
        this.startGame();
      });
      this.modalBriefing.addEventListener("click", (e) => {
        if (e.target === this.modalBriefing) {
          this.unlockAudio();
          this.audio.playQuarterChime();
          this.startGame();
        }
      });
      this.btnBriefing.addEventListener("click", () => {
        this.unlockAudio();
        this.audio.playDetentSnap(1);
        if (this.screen === "playing") {
          this.autoPlay = false;
          this.modalBriefing.classList.remove("hidden");
          this.btnStartGame.textContent = "RESUME DESK";
          this.syncUI();
        }
      });
      this.btnMute.addEventListener("click", () => {
        this.unlockAudio();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "SFX OFF" : "SFX ON";
      });
      this.sliderFed.addEventListener("input", () => {
        this.unlockAudio();
        const val = parseFloat(this.sliderFed.value);
        this.setFedRate(val, true);
      });
      this.btnFedDown.addEventListener("click", () => {
        this.unlockAudio();
        this.setFedRate(this.sim.policy.fedRate - 0.5, true);
      });
      this.btnFedUp.addEventListener("click", () => {
        this.unlockAudio();
        this.setFedRate(this.sim.policy.fedRate + 0.5, true);
      });
      this.btnPriceControls.addEventListener("click", () => {
        this.unlockAudio();
        this.setPriceControls(!this.sim.policy.priceControls, true);
      });
      this.cafeButtons.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
          this.unlockAudio();
          this.setCafeLevel(idx, true);
        });
      });
      this.btnSprRelease.addEventListener("click", () => {
        this.unlockAudio();
        this.releaseSpr(true);
      });
      this.btnNextQuarter.addEventListener("click", () => {
        this.unlockAudio();
        if (this.screen === "title") {
          this.startGame();
          return;
        }
        if (this.screen === "playing") {
          this.nextQuarter(true);
        }
      });
      this.btnAutoPlay.addEventListener("click", () => {
        this.unlockAudio();
        if (this.screen !== "playing") return;
        this.autoPlay = !this.autoPlay;
        this.autoTimer = 0;
        this.audio.playDetentSnap(this.autoPlay ? 2 : 0);
        this.syncUI();
      });
      this.btnPlayAgain.addEventListener("click", () => {
        this.unlockAudio();
        this.audio.playQuarterChime();
        this.resetGame();
      });
      window.addEventListener("keydown", (e) => {
        if (e.repeat) return;
        if (e.code === "Space" || e.code === "Enter") {
          const tag = e.target?.tagName;
          if (tag === "BUTTON" || tag === "INPUT") return;
          e.preventDefault();
          this.unlockAudio();
          if (this.screen === "title" || !this.modalBriefing.classList.contains("hidden")) {
            this.startGame();
          } else if (this.screen === "playing") {
            this.nextQuarter(true);
          } else if (this.screen === "gameover") {
            this.resetGame();
          }
        } else if (this.screen === "playing") {
          if (e.code === "ArrowUp" || e.code === "KeyW") {
            this.unlockAudio();
            this.setFedRate(this.sim.policy.fedRate + 0.5, true);
          } else if (e.code === "ArrowDown" || e.code === "KeyS") {
            this.unlockAudio();
            this.setFedRate(this.sim.policy.fedRate - 0.5, true);
          } else if (e.code === "KeyP") {
            this.unlockAudio();
            this.setPriceControls(!this.sim.policy.priceControls, true);
          } else if (e.code === "KeyR") {
            this.unlockAudio();
            this.releaseSpr(true);
          } else if (e.code === "KeyA") {
            this.unlockAudio();
            this.autoPlay = !this.autoPlay;
            this.syncUI();
          } else if (e.code === "KeyM") {
            const muted = this.audio.toggleMute();
            this.btnMute.textContent = muted ? "SFX OFF" : "SFX ON";
          }
        }
      });
    }
    startGame() {
      this.modalBriefing.classList.add("hidden");
      this.screen = "playing";
      this.syncUI();
    }
    resetGame() {
      this.sim.reset();
      this.autoPlay = false;
      this.autoTimer = 0;
      this.tickerOffset = 0;
      this.modalReport.classList.add("hidden");
      this.modalBriefing.classList.add("hidden");
      this.screen = "playing";
      this.syncUI();
    }
    setFedRate(rate, withSfx = false) {
      const prev = this.sim.policy.fedRate;
      const next = this.sim.setFedRate(rate);
      if (withSfx && next !== prev) {
        this.audio.playDialClick(next - 6);
      }
      this.syncUI();
    }
    setPriceControls(enabled, withSfx = false) {
      this.sim.setPriceControls(enabled);
      if (withSfx) this.audio.playSwitchClunk(enabled);
      this.syncUI();
    }
    setCafeLevel(level, withSfx = false) {
      this.sim.setCafeLevel(level);
      if (withSfx) this.audio.playDetentSnap(level);
      this.syncUI();
    }
    releaseSpr(withSfx = false) {
      const ok = this.sim.releaseSpr();
      if (ok && withSfx) {
        this.audio.playValveRelease();
      }
      this.syncUI();
      return ok;
    }
    nextQuarter(withSfx = false) {
      if (this.screen !== "playing") return;
      const res = this.sim.advanceQuarter();
      this.autoTimer = 0;
      this.tickerOffset = 8;
      if (withSfx) {
        if (res.isShock) {
          this.audio.playShockAlert();
        } else {
          this.audio.playQuarterChime();
        }
      }
      if (res.ended && res.report) {
        this.autoPlay = false;
        this.screen = "gameover";
        this.showReportModal(res.report);
        if (withSfx) {
          this.audio.playReportChord(!res.report.failed);
        }
      }
      this.syncUI();
    }
    showReportModal(report) {
      this.reportKicker.textContent = report.failed ? `CRISIS TERMINATION \xB7 ${formatQuarter(this.sim.metrics.quarterIndex).label}` : "TERM COMPLETE \xB7 1973 Q1 \u2013 1982 Q4";
      this.reportVerdict.textContent = report.title;
      this.reportGrade.textContent = report.grade;
      this.reportGrade.classList.remove("grade-good", "grade-bad");
      if (report.grade === "A" || report.grade === "B") {
        this.reportGrade.classList.add("grade-good");
      } else if (report.grade === "F" || report.grade === "D") {
        this.reportGrade.classList.add("grade-bad");
      }
      this.reportStats.innerHTML = `
      <div class="stat-box">
        <div class="stat-box-label">AVG MISERY</div>
        <div class="stat-box-val">${report.avgMisery.toFixed(1)}</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-label">PEAK INFLATION</div>
        <div class="stat-box-val">${report.peakInflation.toFixed(1)}%</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-label">PEAK UNEMPLOY</div>
        <div class="stat-box-val">${report.peakUnemployment.toFixed(1)}%</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-label">PEAK GAS LINES</div>
        <div class="stat-box-val">${report.peakGasLines}%</div>
      </div>
    `;
      this.reportNotes.innerHTML = report.takeaways.map((t) => `<li>${t}</li>`).join("");
      this.modalReport.classList.remove("hidden");
    }
    syncUI() {
      const m = this.sim.metrics;
      const p = this.sim.policy;
      const qInfo = formatQuarter(m.quarterIndex);
      const anyModalOpen = !this.modalBriefing.classList.contains("hidden") || !this.modalReport.classList.contains("hidden");
      this.appEl.classList.toggle("modal-active", anyModalOpen);
      this.dateReadoutEl.textContent = qInfo.label;
      this.quarterProgressEl.textContent = `${String(m.quarterIndex + 1).padStart(2, "0")}/${TOTAL_QUARTERS}`;
      this.tickerTextEl.textContent = this.sim.latestHeadline;
      this.tickerLampEl.classList.toggle("shock", this.sim.isShockActive || m.gasLines >= 75 || m.miseryIndex >= 25);
      this.valInflation.textContent = `${m.inflation.toFixed(1)}%`;
      this.valUnemployment.textContent = `${m.unemployment.toFixed(1)}%`;
      this.valMisery.textContent = m.miseryIndex.toFixed(1);
      this.cardMisery.classList.toggle("danger", m.miseryIndex >= 24);
      this.advisorNote.textContent = this.sim.latestAdvisory;
      this.valFedRate.textContent = `${p.fedRate.toFixed(1)}%`;
      this.sliderFed.value = String(p.fedRate);
      const realRate = this.sim.getRealInterestRate();
      const realSign = realRate >= 0 ? "+" : "";
      this.fedSub.textContent = `Real rate: ${realSign}${realRate.toFixed(1)}% \xB7 1\u20132Q lag`;
      this.btnPriceControls.classList.toggle("active", p.priceControls);
      this.btnPriceControls.setAttribute("aria-pressed", String(p.priceControls));
      this.priceSwitchText.textContent = p.priceControls ? "ACTIVE" : "OFF";
      this.priceSub.textContent = p.priceControls ? `Retail cap ON \xB7 Pump lines: ${m.gasLines}%` : "Market prices active \xB7 No ration lines";
      const demandPct = Math.round(m.oilDemand * 100);
      this.valOilDemand.textContent = `${demandPct}%`;
      this.cafeButtons.forEach((btn, idx) => {
        btn.classList.toggle("active", p.cafeLevel === idx);
      });
      const cafeLabels = [
        "No efficiency rule \xB7 Oil demand drifts up",
        "Moderate MPG target \xB7 Slow demand cut",
        "Strict MPG mandate \xB7 Fast cut, mild job drag"
      ];
      this.cafeSub.textContent = cafeLabels[p.cafeLevel];
      const sprPct = Math.round(m.sprLevel);
      if (p.sprActiveQuarters > 0) {
        this.btnSprRelease.textContent = `OPEN (${p.sprActiveQuarters}Q)`;
        this.btnSprRelease.classList.add("releasing");
        this.btnSprRelease.disabled = true;
        this.sprSub.textContent = `Releasing emergency oil \xB7 ${sprPct}% left`;
      } else if (sprPct < 25) {
        this.btnSprRelease.textContent = "LOW TANK";
        this.btnSprRelease.classList.remove("releasing");
        this.btnSprRelease.disabled = true;
        this.sprSub.textContent = `Stockpile ${sprPct}% \xB7 Refills when crude calms`;
      } else {
        this.btnSprRelease.textContent = "RELEASE";
        this.btnSprRelease.classList.remove("releasing");
        this.btnSprRelease.disabled = false;
        this.sprSub.textContent = `Stockpile ${sprPct}% \xB7 Blunts shocks 3Q`;
      }
      this.btnAutoPlay.textContent = this.autoPlay ? "PAUSE AUTO" : "AUTO PLAY";
      this.btnAutoPlay.classList.toggle("playing", this.autoPlay);
      this.btnAutoPlay.setAttribute("aria-pressed", String(this.autoPlay));
      this.btnMute.textContent = this.audio.isMuted() ? "SFX OFF" : "SFX ON";
    }
    stepSimulation(dt) {
      if (this.paused) return;
      this.elapsedSec += dt;
      const winW = this.tickerWindowEl.clientWidth || 400;
      const textW = this.tickerTextEl.scrollWidth || 600;
      this.tickerOffset -= dt * 68;
      if (this.tickerOffset < -textW - 32) {
        this.tickerOffset = winW + 24;
      }
      this.tickerTrackEl.style.transform = `translate3d(${Math.round(this.tickerOffset)}px, 0, 0)`;
      if (this.screen === "playing" && this.tickerOffset > -textW && this.tickerOffset < winW) {
        this.tickerClackAccum += dt;
        if (this.tickerClackAccum >= 0.16) {
          this.tickerClackAccum = 0;
          if (this.sim.isShockActive || this.tickerOffset > winW * 0.15) {
            this.audio.playTeletypeClack();
          }
        }
      }
      if (this.screen === "playing" && this.autoPlay) {
        this.autoTimer += dt;
        if (this.autoTimer >= AUTO_ADVANCE_SEC) {
          this.autoTimer -= AUTO_ADVANCE_SEC;
          this.nextQuarter(true);
        }
      }
      this.renderer.render(
        this.sim.history,
        dt,
        this.elapsedSec,
        this.sim.isShockActive,
        this.sim.policy.sprActiveQuarters > 0
      );
    }
    startLoop() {
      this.lastRafMs = performance.now();
      const tick = (nowMs) => {
        const dt = Math.min(0.1, Math.max(1e-3, (nowMs - this.lastRafMs) / 1e3));
        this.lastRafMs = nowMs;
        this.stepSimulation(dt);
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
    exposeGameHandle() {
      const app = this;
      const handle = {
        get state() {
          const m = app.sim.metrics;
          const p = app.sim.policy;
          const qInfo = formatQuarter(m.quarterIndex);
          const liveScore = app.sim.report ? app.sim.report.score : Math.max(0, Math.round(1e3 - Math.max(0, m.miseryIndex - 9) * 35 - m.gasLines * 2));
          return {
            screen: app.screen,
            score: liveScore,
            lives: Math.max(0, 2 - Math.max(m.highMiseryStreak, m.highLinesStreak)),
            quarterIndex: m.quarterIndex,
            quarterLabel: qInfo.label,
            inflation: m.inflation,
            unemployment: m.unemployment,
            miseryIndex: m.miseryIndex,
            gasLines: m.gasLines,
            oilPrice: m.oilPrice,
            sprLevel: Math.round(m.sprLevel),
            oilDemand: m.oilDemand,
            fedRate: p.fedRate,
            priceControls: p.priceControls,
            cafeLevel: p.cafeLevel,
            autoPlay: app.autoPlay,
            player: {
              x: m.quarterIndex,
              y: m.inflation,
              fedRate: p.fedRate,
              priceControls: p.priceControls,
              cafeLevel: p.cafeLevel
            }
          };
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            app.stepSimulation(dt);
          }
        },
        pause() {
          app.paused = true;
        },
        resume() {
          app.paused = false;
        },
        startGame() {
          app.startGame();
        },
        nextQuarter() {
          app.nextQuarter(false);
        },
        setFedRate(rate) {
          app.setFedRate(rate, false);
        },
        setPriceControls(enabled) {
          app.setPriceControls(enabled, false);
        },
        setCafeLevel(level) {
          app.setCafeLevel(level, false);
        },
        releaseSpr() {
          return app.releaseSpr(false);
        },
        reset() {
          app.resetGame();
        }
      };
      window.game = handle;
    }
  };
  new StagflationDeskApp();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvY2hhcnRzLnRzIiwgIi4uL3NyYy9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBEZXNrQXVkaW8ge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RDbGFja01zID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjI4LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzdGFnZmxhdGlvbl9kZXNrX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogMzUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgaW5pdE9uR2VzdHVyZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fZGF0YXJvb20ubXAzJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMjgsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q3R4KCk6IHsgY3R4OiBBdWRpb0NvbnRleHQ7IG91dDogR2Fpbk5vZGUgfSB8IG51bGwge1xuICAgIGlmICh0aGlzLmF1ZGlvLmlzTXV0ZWQoKSB8fCAhdGhpcy5hdWRpby5jb250ZXh0IHx8ICF0aGlzLmF1ZGlvLnNmeEdhaW4pIHJldHVybiBudWxsO1xuICAgIGlmICh0aGlzLmF1ZGlvLmNvbnRleHQuc3RhdGUgPT09ICdzdXNwZW5kZWQnKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4geyBjdHg6IHRoaXMuYXVkaW8uY29udGV4dCwgb3V0OiB0aGlzLmF1ZGlvLnNmeEdhaW4gfTtcbiAgfVxuXG4gIC8qKiBDcmlzcCBtZWNoYW5pY2FsIHJvdGFyeSBkaWFsIGNsaWNrIChGZWQgSW50ZXJlc3QgUmF0ZSkgKi9cbiAgcHVibGljIHBsYXlEaWFsQ2xpY2socGl0Y2hTaGlmdCA9IDApOiB2b2lkIHtcbiAgICBjb25zdCByZXMgPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghcmVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gcmVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNjIwICsgcGl0Y2hTaGlmdCAqIDE4LCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgxOTAsIG5vdyArIDAuMDMyKTtcblxuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjIyLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjAzNik7XG5cbiAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjA0KTtcbiAgfVxuXG4gIC8qKiBIZWF2eSAxOTcwcyBndWFyZGVkIHRvZ2dsZSBzd2l0Y2ggY2x1bmsgKEVtZXJnZW5jeSBQcmljZSBDb250cm9scykgKi9cbiAgcHVibGljIHBsYXlTd2l0Y2hDbHVuayhhY3RpdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCByZXMgPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghcmVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gcmVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc3F1YXJlJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGFjdGl2ZSA/IDI0MCA6IDE4NSwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoYWN0aXZlID8gOTUgOiA3MCwgbm93ICsgMC4wNzUpO1xuXG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoOTAwLCBub3cpO1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjYsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDg1KTtcblxuICAgIG9zYy5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4wOSk7XG4gIH1cblxuICAvKiogMy1zdGVwIGRldGVudCBzZWxlY3RvciBzbmFwIChDQUZFIE1hbmRhdGVzKSAqL1xuICBwdWJsaWMgcGxheURldGVudFNuYXAoc3RlcDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcmVzID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIXJlcykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IHJlcztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIGNvbnN0IGJhc2UgPSA0MjAgKyBzdGVwICogMTEwO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoYmFzZSwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoYmFzZSAqIDAuNTUsIG5vdyArIDAuMDQ1KTtcblxuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjIsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDUpO1xuXG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4wNTUpO1xuICB9XG5cbiAgLyoqIFBuZXVtYXRpYyB2YWx2ZSByZWxlYXNlIGhpc3MgKyBicmFzcyBjbGFuayAoU1BSIFJlbGVhc2UpICovXG4gIHB1YmxpYyBwbGF5VmFsdmVSZWxlYXNlKCk6IHZvaWQge1xuICAgIGNvbnN0IHJlcyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFyZXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSByZXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gV2hpdGUgbm9pc2UgaGlzcyBidXJzdFxuICAgIGNvbnN0IGxlbiA9IE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiAwLjI4KTtcbiAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgZGF0YVtpXSA9IChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogTWF0aC5leHAoLWkgLyAobGVuICogMC40MikpO1xuICAgIH1cbiAgICBjb25zdCBub2lzZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBub2lzZS5idWZmZXIgPSBidWY7XG5cbiAgICBjb25zdCBiYW5kID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGJhbmQudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgYmFuZC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTQwMCwgbm93KTtcbiAgICBiYW5kLlEuc2V0VmFsdWVBdFRpbWUoMS40LCBub3cpO1xuXG4gICAgY29uc3QgbkdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG5HYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yOCwgbm93KTtcbiAgICBuR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMjgpO1xuXG4gICAgbm9pc2UuY29ubmVjdChiYW5kKTtcbiAgICBiYW5kLmNvbm5lY3QobkdhaW4pO1xuICAgIG5HYWluLmNvbm5lY3Qob3V0KTtcbiAgICBub2lzZS5zdGFydChub3cpO1xuXG4gICAgLy8gTWV0YWxsaWMgY2xhbmtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IG9HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgzMjAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDExMCwgbm93ICsgMC4xMSk7XG4gICAgb0dhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjI0LCBub3cpO1xuICAgIG9HYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4xMik7XG4gICAgb3NjLmNvbm5lY3Qob0dhaW4pO1xuICAgIG9HYWluLmNvbm5lY3Qob3V0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjEzKTtcbiAgfVxuXG4gIC8qKiBXYXJtIGFuYWxvZyBxdWFydGVyLWFkdmFuY2UgY2hpbWUgKi9cbiAgcHVibGljIHBsYXlRdWFydGVyQ2hpbWUoKTogdm9pZCB7XG4gICAgY29uc3QgcmVzID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIXJlcykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IHJlcztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBbNTIzLjI1LCA2NTkuMjVdLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgY29uc3QgdCA9IG5vdyArIGkgKiAwLjA1NTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgdCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTQsIHQgKyAwLjAxMik7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMTYpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjE4KTtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKiBUZWxldHlwZSBtZWNoYW5pY2FsIGNsYWNrICh0aHJvdHRsZWQpICovXG4gIHB1YmxpYyBwbGF5VGVsZXR5cGVDbGFjaygpOiB2b2lkIHtcbiAgICBjb25zdCBub3dNcyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIGlmIChub3dNcyAtIHRoaXMubGFzdENsYWNrTXMgPCA3NSkgcmV0dXJuO1xuICAgIHRoaXMubGFzdENsYWNrTXMgPSBub3dNcztcblxuICAgIGNvbnN0IHJlcyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFyZXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSByZXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgY29uc3QgbGVuID0gTWF0aC5mbG9vcihjdHguc2FtcGxlUmF0ZSAqIDAuMDE4KTtcbiAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGxlbiwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgZGF0YVtpXSA9IChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogKDEgLSBpIC8gbGVuKTtcbiAgICB9XG4gICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIHNyYy5idWZmZXIgPSBidWY7XG5cbiAgICBjb25zdCBocCA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBocC50eXBlID0gJ2hpZ2hwYXNzJztcbiAgICBocC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTgwMCwgbm93KTtcblxuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjA5LCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjAxOCk7XG5cbiAgICBzcmMuY29ubmVjdChocCk7XG4gICAgaHAuY29ubmVjdChnYWluKTtcbiAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICBzcmMuc3RhcnQobm93KTtcbiAgfVxuXG4gIC8qKiBVcmdlbnQgMTk3MHMgb2lsIHNob2NrIGFsZXJ0IGJlbGwva2xheG9uICovXG4gIHB1YmxpYyBwbGF5U2hvY2tBbGVydCgpOiB2b2lkIHtcbiAgICBjb25zdCByZXMgPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghcmVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gcmVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gbm93ICsgaSAqIDAuMTY7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDc4MCwgdCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDYyMCwgdCArIDAuMDcpO1xuXG4gICAgICBjb25zdCBscCA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICAgIGxwLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBscC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTgwMCwgdCk7XG5cbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE4LCB0KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4xMyk7XG5cbiAgICAgIG9zYy5jb25uZWN0KGxwKTtcbiAgICAgIGxwLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjE0KTtcbiAgICB9XG4gIH1cblxuICAvKiogRW5kLW9mLXRlcm0gcmVwb3J0IGNhcmQgY2hvcmQgKi9cbiAgcHVibGljIHBsYXlSZXBvcnRDaG9yZChwYXNzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCByZXMgPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghcmVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gcmVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBub3RlcyA9IHBhc3NlZCA/IFsyNjEuNjMsIDMyOS42MywgMzkyLjAsIDUyMy4yNV0gOiBbMjIwLjAsIDI2MS42MywgMzExLjEzXTtcblxuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgY29uc3QgdCA9IG5vdyArIGlkeCAqIDAuMDY7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjY1KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgICBvc2Muc3RhcnQodCk7XG4gICAgICBvc2Muc3RvcCh0ICsgMC42OCk7XG4gICAgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7XG4gIENhZmVMZXZlbCxcbiAgUG9saWN5U3RhdGUsXG4gIFF1YXJ0ZXJSZWNvcmQsXG4gIFJlcG9ydFN1bW1hcnksXG4gIFNpbU1ldHJpY3MsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVE9UQUxfUVVBUlRFUlMgPSA0MDsgLy8gMTk3MyBRMSAoMCkgdGhyb3VnaCAxOTgyIFE0ICgzOSlcbmV4cG9ydCBjb25zdCBFTUJBUkdPX1FVQVJURVIgPSAzOyAvLyAxOTczIFE0XG5leHBvcnQgY29uc3QgU0VDT05EX1NIT0NLX1FVQVJURVIgPSAyNTsgLy8gMTk3OSBRMlxuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0UXVhcnRlcihpbmRleDogbnVtYmVyKTogeyBsYWJlbDogc3RyaW5nOyB5ZWFyOiBudW1iZXI7IHF1YXJ0ZXI6IG51bWJlciB9IHtcbiAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKFRPVEFMX1FVQVJURVJTIC0gMSwgaW5kZXgpKTtcbiAgY29uc3QgeWVhciA9IDE5NzMgKyBNYXRoLmZsb29yKGNsYW1wZWQgLyA0KTtcbiAgY29uc3QgcXVhcnRlciA9IChjbGFtcGVkICUgNCkgKyAxO1xuICByZXR1cm4geyBsYWJlbDogYCR7eWVhcn0gUSR7cXVhcnRlcn1gLCB5ZWFyLCBxdWFydGVyIH07XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3RlcFJlc3VsdCB7XG4gIHJlY29yZDogUXVhcnRlclJlY29yZDtcbiAgaGVhZGxpbmU6IHN0cmluZztcbiAgYWR2aXNvcnk6IHN0cmluZztcbiAgaXNTaG9jazogYm9vbGVhbjtcbiAgZW5kZWQ6IGJvb2xlYW47XG4gIHJlcG9ydDogUmVwb3J0U3VtbWFyeSB8IG51bGw7XG59XG5cbmV4cG9ydCBjbGFzcyBNYWNyb1NpbXVsYXRpb24ge1xuICBwdWJsaWMgbWV0cmljczogU2ltTWV0cmljcztcbiAgcHVibGljIHBvbGljeTogUG9saWN5U3RhdGU7XG4gIHB1YmxpYyBoaXN0b3J5OiBRdWFydGVyUmVjb3JkW10gPSBbXTtcbiAgcHVibGljIGZlZFJhdGVRdWV1ZTogbnVtYmVyW10gPSBbXTtcbiAgcHVibGljIGxhdGVzdEhlYWRsaW5lID0gJyc7XG4gIHB1YmxpYyBsYXRlc3RBZHZpc29yeSA9ICcnO1xuICBwdWJsaWMgaXNTaG9ja0FjdGl2ZSA9IGZhbHNlO1xuICBwdWJsaWMgcmVwb3J0OiBSZXBvcnRTdW1tYXJ5IHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSB1c2VkUHJpY2VDb250cm9sc1F1YXJ0ZXJzID0gMDtcbiAgcHJpdmF0ZSBzcHJSZWxlYXNlc0NvdW50ID0gMDtcbiAgcHJpdmF0ZSBtYXhGZWRSYXRlVXNlZCA9IDYuMDtcbiAgcHJpdmF0ZSBjYWZlU3RyaWN0UXVhcnRlcnMgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWV0cmljcyA9IHRoaXMuaW5pdGlhbE1ldHJpY3MoKTtcbiAgICB0aGlzLnBvbGljeSA9IHRoaXMuaW5pdGlhbFBvbGljeSgpO1xuICAgIHRoaXMucmVzZXQoKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdGlhbE1ldHJpY3MoKTogU2ltTWV0cmljcyB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHF1YXJ0ZXJJbmRleDogMCxcbiAgICAgIGluZmxhdGlvbjogNC4wLFxuICAgICAgdW5lbXBsb3ltZW50OiA0LjksXG4gICAgICBtaXNlcnlJbmRleDogOC45LFxuICAgICAgZ2FzTGluZXM6IDAsXG4gICAgICBvaWxQcmljZTogMy42LFxuICAgICAgc3ByTGV2ZWw6IDgwLFxuICAgICAgb2lsRGVtYW5kOiAxLjAsXG4gICAgICBwZW50VXBJbmZsYXRpb246IDAsXG4gICAgICBoaWdoTWlzZXJ5U3RyZWFrOiAwLFxuICAgICAgaGlnaExpbmVzU3RyZWFrOiAwLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGluaXRpYWxQb2xpY3koKTogUG9saWN5U3RhdGUge1xuICAgIHJldHVybiB7XG4gICAgICBmZWRSYXRlOiA2LjAsXG4gICAgICBwcmljZUNvbnRyb2xzOiBmYWxzZSxcbiAgICAgIGNhZmVMZXZlbDogMCxcbiAgICAgIHNwckFjdGl2ZVF1YXJ0ZXJzOiAwLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoKTogdm9pZCB7XG4gICAgdGhpcy5tZXRyaWNzID0gdGhpcy5pbml0aWFsTWV0cmljcygpO1xuICAgIHRoaXMucG9saWN5ID0gdGhpcy5pbml0aWFsUG9saWN5KCk7XG4gICAgdGhpcy5mZWRSYXRlUXVldWUgPSBbNi4wLCA2LjBdO1xuICAgIHRoaXMuaGlzdG9yeSA9IFtdO1xuICAgIHRoaXMucmVwb3J0ID0gbnVsbDtcbiAgICB0aGlzLmlzU2hvY2tBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnVzZWRQcmljZUNvbnRyb2xzUXVhcnRlcnMgPSAwO1xuICAgIHRoaXMuc3ByUmVsZWFzZXNDb3VudCA9IDA7XG4gICAgdGhpcy5tYXhGZWRSYXRlVXNlZCA9IDYuMDtcbiAgICB0aGlzLmNhZmVTdHJpY3RRdWFydGVycyA9IDA7XG5cbiAgICBjb25zdCBxID0gZm9ybWF0UXVhcnRlcigwKTtcbiAgICB0aGlzLmhpc3RvcnkucHVzaCh7XG4gICAgICBxdWFydGVySW5kZXg6IDAsXG4gICAgICBsYWJlbDogcS5sYWJlbCxcbiAgICAgIHllYXI6IHEueWVhcixcbiAgICAgIHF1YXJ0ZXI6IHEucXVhcnRlcixcbiAgICAgIGluZmxhdGlvbjogdGhpcy5tZXRyaWNzLmluZmxhdGlvbixcbiAgICAgIHVuZW1wbG95bWVudDogdGhpcy5tZXRyaWNzLnVuZW1wbG95bWVudCxcbiAgICAgIG1pc2VyeUluZGV4OiB0aGlzLm1ldHJpY3MubWlzZXJ5SW5kZXgsXG4gICAgICBnYXNMaW5lczogdGhpcy5tZXRyaWNzLmdhc0xpbmVzLFxuICAgICAgb2lsUHJpY2U6IHRoaXMubWV0cmljcy5vaWxQcmljZSxcbiAgICAgIHNwckxldmVsOiB0aGlzLm1ldHJpY3Muc3ByTGV2ZWwsXG4gICAgICBvaWxEZW1hbmQ6IHRoaXMubWV0cmljcy5vaWxEZW1hbmQsXG4gICAgICBmZWRSYXRlOiB0aGlzLnBvbGljeS5mZWRSYXRlLFxuICAgICAgcHJpY2VDb250cm9sczogdGhpcy5wb2xpY3kucHJpY2VDb250cm9scyxcbiAgICAgIGNhZmVMZXZlbDogdGhpcy5wb2xpY3kuY2FmZUxldmVsLFxuICAgICAgc3ByQWN0aXZlOiBmYWxzZSxcbiAgICAgIHNob2NrRXZlbnQ6ICdub25lJyxcbiAgICB9KTtcblxuICAgIHRoaXMubGF0ZXN0SGVhZGxpbmUgPVxuICAgICAgJzE5NzMgUTEgXHUyMDE0IEVDT05PTUlDIFBPTElDWSBERVNLIE9OTElORSBcdTIwMTQgSU5GTEFUSU9OIDQuMCUsIFVORU1QTE9ZTUVOVCA0LjklIFx1MjAxNCBXQVRDSCBHTE9CQUwgT0lMIE1BUktFVFMnO1xuICAgIHRoaXMubGF0ZXN0QWR2aXNvcnkgPVxuICAgICAgJ0Vjb25vbXkgc3RlYWR5LiBDb25zaWRlciBDQUZFIGZ1ZWwgc3RhbmRhcmRzIGVhcmx5IGFuZCBwcmVwYXJlIGZvciBvaWwgc3VwcGx5IGRpc3J1cHRpb25zLic7XG4gIH1cblxuICBwdWJsaWMgc2V0RmVkUmF0ZShyYXRlOiBudW1iZXIpOiBudW1iZXIge1xuICAgIGNvbnN0IHNuYXBwZWQgPSBNYXRoLnJvdW5kKE1hdGgubWF4KDQsIE1hdGgubWluKDIwLCByYXRlKSkgKiAyKSAvIDI7XG4gICAgdGhpcy5wb2xpY3kuZmVkUmF0ZSA9IHNuYXBwZWQ7XG4gICAgcmV0dXJuIHNuYXBwZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0UHJpY2VDb250cm9scyhlbmFibGVkOiBib29sZWFuKTogYm9vbGVhbiB7XG4gICAgdGhpcy5wb2xpY3kucHJpY2VDb250cm9scyA9IGVuYWJsZWQ7XG4gICAgcmV0dXJuIGVuYWJsZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0Q2FmZUxldmVsKGxldmVsOiBDYWZlTGV2ZWwpOiBDYWZlTGV2ZWwge1xuICAgIHRoaXMucG9saWN5LmNhZmVMZXZlbCA9IGxldmVsO1xuICAgIHJldHVybiBsZXZlbDtcbiAgfVxuXG4gIHB1YmxpYyByZWxlYXNlU3ByKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnBvbGljeS5zcHJBY3RpdmVRdWFydGVycyA+IDAgfHwgdGhpcy5tZXRyaWNzLnNwckxldmVsIDwgMjUpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5wb2xpY3kuc3ByQWN0aXZlUXVhcnRlcnMgPSAzO1xuICAgIHRoaXMuc3ByUmVsZWFzZXNDb3VudCArPSAxO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGNhblJlbGVhc2VTcHIoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMucG9saWN5LnNwckFjdGl2ZVF1YXJ0ZXJzID09PSAwICYmIHRoaXMubWV0cmljcy5zcHJMZXZlbCA+PSAyNTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSZWFsSW50ZXJlc3RSYXRlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuICsodGhpcy5wb2xpY3kuZmVkUmF0ZSAtIHRoaXMubWV0cmljcy5pbmZsYXRpb24pLnRvRml4ZWQoMSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0T2lsU2hvY2tJbnRlbnNpdHkocTogbnVtYmVyKTogeyBzdXBwbHlTaG9jazogbnVtYmVyOyBiYXNlT2lsUHJpY2U6IG51bWJlcjsgZXZlbnQ6ICdub25lJyB8ICdlbWJhcmdvXzE5NzMnIHwgJ3Nob2NrXzE5NzknIH0ge1xuICAgIC8vIEJhc2VsaW5lIHdvcmxkIGNydWRlIG9pbCBwcmljZSByZWdpbWUgKCQvYmFycmVsKVxuICAgIGxldCBiYXNlT2lsUHJpY2UgPSAzLjY7XG4gICAgbGV0IHN1cHBseVNob2NrID0gMDtcbiAgICBsZXQgZXZlbnQ6ICdub25lJyB8ICdlbWJhcmdvXzE5NzMnIHwgJ3Nob2NrXzE5NzknID0gJ25vbmUnO1xuXG4gICAgaWYgKHEgPj0gRU1CQVJHT19RVUFSVEVSICYmIHEgPCBTRUNPTkRfU0hPQ0tfUVVBUlRFUikge1xuICAgICAgY29uc3QgZHQgPSBxIC0gRU1CQVJHT19RVUFSVEVSO1xuICAgICAgYmFzZU9pbFByaWNlID0gMTIuMiArIE1hdGgubWluKDIuNCwgZHQgKiAwLjEyKTtcbiAgICAgIGlmIChkdCA9PT0gMCkgZXZlbnQgPSAnZW1iYXJnb18xOTczJztcbiAgICAgIGlmIChkdCA8IDcpIHtcbiAgICAgICAgc3VwcGx5U2hvY2sgPSAxLjAgKiBNYXRoLmV4cCgtZHQgKiAwLjM4KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHEgPj0gU0VDT05EX1NIT0NLX1FVQVJURVIpIHtcbiAgICAgIGNvbnN0IGR0ID0gcSAtIFNFQ09ORF9TSE9DS19RVUFSVEVSO1xuICAgICAgYmFzZU9pbFByaWNlID0gMzEuNSAtIE1hdGgubWluKDMuNSwgTWF0aC5tYXgoMCwgZHQgLSA2KSAqIDAuNDUpO1xuICAgICAgaWYgKGR0ID09PSAwKSBldmVudCA9ICdzaG9ja18xOTc5JztcbiAgICAgIGlmIChkdCA8IDgpIHtcbiAgICAgICAgc3VwcGx5U2hvY2sgPSAxLjE4ICogTWF0aC5leHAoLWR0ICogMC4zNCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHsgc3VwcGx5U2hvY2ssIGJhc2VPaWxQcmljZSwgZXZlbnQgfTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlUXVhcnRlcigpOiBTdGVwUmVzdWx0IHtcbiAgICBpZiAodGhpcy5yZXBvcnQpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJlY29yZDogdGhpcy5oaXN0b3J5W3RoaXMuaGlzdG9yeS5sZW5ndGggLSAxXSxcbiAgICAgICAgaGVhZGxpbmU6IHRoaXMubGF0ZXN0SGVhZGxpbmUsXG4gICAgICAgIGFkdmlzb3J5OiB0aGlzLmxhdGVzdEFkdmlzb3J5LFxuICAgICAgICBpc1Nob2NrOiBmYWxzZSxcbiAgICAgICAgZW5kZWQ6IHRydWUsXG4gICAgICAgIHJlcG9ydDogdGhpcy5yZXBvcnQsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNvbnN0IG5leHRRID0gdGhpcy5tZXRyaWNzLnF1YXJ0ZXJJbmRleCArIDE7XG4gICAgY29uc3QgbSA9IHRoaXMubWV0cmljcztcbiAgICBjb25zdCBwID0gdGhpcy5wb2xpY3k7XG5cbiAgICAvLyBUcmFjayBwbGF5ZXIgcG9saWN5IHVzYWdlIGZvciByZXBvcnQgY2FyZFxuICAgIGlmIChwLnByaWNlQ29udHJvbHMpIHRoaXMudXNlZFByaWNlQ29udHJvbHNRdWFydGVycyArPSAxO1xuICAgIGlmIChwLmZlZFJhdGUgPiB0aGlzLm1heEZlZFJhdGVVc2VkKSB0aGlzLm1heEZlZFJhdGVVc2VkID0gcC5mZWRSYXRlO1xuICAgIGlmIChwLmNhZmVMZXZlbCA9PT0gMikgdGhpcy5jYWZlU3RyaWN0UXVhcnRlcnMgKz0gMTtcblxuICAgIC8vIDEuIENBRkUgRnVlbC1FY29ub215IE1hbmRhdGVzIHVwZGF0ZSBPaWwgRGVtYW5kIEluZGV4XG4gICAgbGV0IGNhZmVVbmVtcGxveW1lbnREcmFnID0gMDtcbiAgICBpZiAocC5jYWZlTGV2ZWwgPT09IDApIHtcbiAgICAgIG0ub2lsRGVtYW5kID0gTWF0aC5taW4oMS4wNSwgbS5vaWxEZW1hbmQgKyAwLjAwNSk7XG4gICAgfSBlbHNlIGlmIChwLmNhZmVMZXZlbCA9PT0gMSkge1xuICAgICAgaWYgKG0ub2lsRGVtYW5kID4gMC43NCkge1xuICAgICAgICBtLm9pbERlbWFuZCA9IE1hdGgubWF4KDAuNzQsIG0ub2lsRGVtYW5kIC0gMC4wMTUpO1xuICAgICAgICBjYWZlVW5lbXBsb3ltZW50RHJhZyA9IDAuMTE7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmIChtLm9pbERlbWFuZCA+IDAuNTgpIHtcbiAgICAgICAgbS5vaWxEZW1hbmQgPSBNYXRoLm1heCgwLjU4LCBtLm9pbERlbWFuZCAtIDAuMDI3KTtcbiAgICAgICAgY2FmZVVuZW1wbG95bWVudERyYWcgPSAwLjI1O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIEV4b2dlbm91cyBPaWwgU2hvY2tzICYgU3RyYXRlZ2ljIFBldHJvbGV1bSBSZXNlcnZlIChTUFIpXG4gICAgY29uc3QgeyBzdXBwbHlTaG9jaywgYmFzZU9pbFByaWNlLCBldmVudCB9ID0gdGhpcy5nZXRPaWxTaG9ja0ludGVuc2l0eShuZXh0USk7XG4gICAgY29uc3Qgc3ByQWN0aXZlID0gcC5zcHJBY3RpdmVRdWFydGVycyA+IDAgJiYgbS5zcHJMZXZlbCA+IDA7XG4gICAgbGV0IHNwck1pdGlnYXRpb24gPSAwO1xuXG4gICAgaWYgKHNwckFjdGl2ZSkge1xuICAgICAgc3ByTWl0aWdhdGlvbiA9IDAuMzg7XG4gICAgICBtLnNwckxldmVsID0gTWF0aC5tYXgoMCwgbS5zcHJMZXZlbCAtIDEwKTtcbiAgICAgIHAuc3ByQWN0aXZlUXVhcnRlcnMgPSBNYXRoLm1heCgwLCBwLnNwckFjdGl2ZVF1YXJ0ZXJzIC0gMSk7XG4gICAgfSBlbHNlIGlmIChzdXBwbHlTaG9jayA8IDAuMjUgJiYgbS5vaWxQcmljZSA8IDE4KSB7XG4gICAgICAvLyBSZWZpbGwgZ3JhZHVhbGx5IGR1cmluZyBjYWxtZXIgcGVyaW9kc1xuICAgICAgbS5zcHJMZXZlbCA9IE1hdGgubWluKDEwMCwgbS5zcHJMZXZlbCArIDQuNSk7XG4gICAgfSBlbHNlIGlmIChzdXBwbHlTaG9jayA8IDAuMiAmJiBtLnNwckxldmVsIDwgNTUpIHtcbiAgICAgIG0uc3ByTGV2ZWwgPSBNYXRoLm1pbigxMDAsIG0uc3ByTGV2ZWwgKyAyLjUpO1xuICAgIH1cblxuICAgIC8vIEVmZmVjdGl2ZSBvaWwgcHJpY2UgcmVzcG9uZHMgdG8gc2hvY2ssIENBRkUgb2lsIGRlbWFuZCwgYW5kIFNQUiByZWxlYXNlXG4gICAgY29uc3Qgc2hvY2tTcGlrZSA9IHN1cHBseVNob2NrICogKG5leHRRID49IFNFQ09ORF9TSE9DS19RVUFSVEVSID8gMTEuNSA6IDQuOCk7XG4gICAgY29uc3QgZGVtYW5kTXVsdGlwbGllciA9IDAuNTUgKyAwLjQ1ICogbS5vaWxEZW1hbmQ7XG4gICAgY29uc3QgdGFyZ2V0T2lsUHJpY2UgPSAoYmFzZU9pbFByaWNlICsgc2hvY2tTcGlrZSkgKiBkZW1hbmRNdWx0aXBsaWVyICogKDEgLSBzcHJNaXRpZ2F0aW9uICogMC40NSk7XG4gICAgbS5vaWxQcmljZSA9ICsobS5vaWxQcmljZSAqIDAuMjggKyB0YXJnZXRPaWxQcmljZSAqIDAuNzIpLnRvRml4ZWQoMik7XG5cbiAgICAvLyAzLiBMYWdnZWQgRmVkZXJhbCBSZXNlcnZlIEludGVyZXN0IFJhdGUgKDItcXVhcnRlciB0cmFuc21pc3Npb24gbGFnKVxuICAgIHRoaXMuZmVkUmF0ZVF1ZXVlLnB1c2gocC5mZWRSYXRlKTtcbiAgICBjb25zdCBsYWdnZWRGZWRSYXRlID0gdGhpcy5mZWRSYXRlUXVldWUuc2hpZnQoKSA/PyBwLmZlZFJhdGU7XG4gICAgY29uc3QgZWZmZWN0aXZlUmVhbFJhdGUgPSBsYWdnZWRGZWRSYXRlIC0gbS5pbmZsYXRpb247XG5cbiAgICAvLyA0LiBJbmZsYXRpb24gRHluYW1pY3MgKENvc3QtcHVzaCBvaWwgc2hvY2sgKyBleHBlY3RhdGlvbnMgKyBtb25ldGFyeSBjb29saW5nICsgcHJpY2UgY29udHJvbHMpXG4gICAgY29uc3Qgb2lsSW5mbGF0aW9uUHVzaCA9IHN1cHBseVNob2NrICogNC40ICogbS5vaWxEZW1hbmQgKiAoMSAtIHNwck1pdGlnYXRpb24pO1xuICAgIC8vIE1vbmV0YXJ5IHBvbGljeSBjb29scyBpbmZsYXRpb24gd2hlbiByZWFsIGludGVyZXN0IHJhdGUgaXMgcG9zaXRpdmUgKD4gMS41JSlcbiAgICBjb25zdCBtb25ldGFyeUNvb2xpbmcgPSAoZWZmZWN0aXZlUmVhbFJhdGUgLSAxLjUpICogMC4yNDtcbiAgICAvLyBXYWdlLXByaWNlIHNwaXJhbCBpbmVydGlhIHdoZW4gaW5mbGF0aW9uIGlzIGVsZXZhdGVkXG4gICAgY29uc3QgZXhwZWN0YXRpb25EcmlmdCA9IG0uaW5mbGF0aW9uID4gNi41ID8gKG0uaW5mbGF0aW9uIC0gNi41KSAqIDAuMDggOiAtMC4wNTtcbiAgICAvLyBIaWdoIHVuZW1wbG95bWVudCBzbGlnaHRseSBjb29scyBkZW1hbmQtcHVsbCBpbmZsYXRpb24gKFBoaWxsaXBzIGN1cnZlKVxuICAgIGNvbnN0IHNsYWNrQ29vbGluZyA9IE1hdGgubWF4KDAsIG0udW5lbXBsb3ltZW50IC0gNi41KSAqIDAuMTI7XG5cbiAgICBsZXQgcmF3SW5mbGF0aW9uID0gbS5pbmZsYXRpb24gKyBvaWxJbmZsYXRpb25QdXNoICsgZXhwZWN0YXRpb25EcmlmdCAtIG1vbmV0YXJ5Q29vbGluZyAtIHNsYWNrQ29vbGluZztcblxuICAgIGlmIChwLnByaWNlQ29udHJvbHMpIHtcbiAgICAgIC8vIEVtZXJnZW5jeSBwcmljZSBmcmVlemUgc3VwcHJlc3NlcyBoZWFkbGluZSBDUEkgbW9kZXJhdGVseSwgYnV0IHN0b3JlcyBwZW50LXVwIHByZXNzdXJlXG4gICAgICBjb25zdCBzdXBwcmVzc2lvbiA9IDAuOTUgKyBzdXBwbHlTaG9jayAqIDEuMzU7XG4gICAgICByYXdJbmZsYXRpb24gPSBNYXRoLm1heCgzLjIsIHJhd0luZmxhdGlvbiAtIHN1cHByZXNzaW9uKTtcbiAgICAgIG0ucGVudFVwSW5mbGF0aW9uID0gTWF0aC5taW4oNi41LCBtLnBlbnRVcEluZmxhdGlvbiArIHN1cHByZXNzaW9uICogMC41OCk7XG4gICAgfSBlbHNlIGlmIChtLnBlbnRVcEluZmxhdGlvbiA+IDAuMDUpIHtcbiAgICAgIC8vIFJlbGVhc2luZyBwcmljZSBjb250cm9scyBsZXRzIHBlbnQtdXAgaW5mbGF0aW9uIHJlYm91bmQgb3ZlciAyLTMgcXVhcnRlcnNcbiAgICAgIGNvbnN0IHJlbGVhc2UgPSBtLnBlbnRVcEluZmxhdGlvbiAqIDAuNDg7XG4gICAgICByYXdJbmZsYXRpb24gKz0gcmVsZWFzZTtcbiAgICAgIG0ucGVudFVwSW5mbGF0aW9uID0gTWF0aC5tYXgoMCwgbS5wZW50VXBJbmZsYXRpb24gLSByZWxlYXNlKTtcbiAgICB9XG5cbiAgICBtLmluZmxhdGlvbiA9ICtNYXRoLm1heCgxLjgsIE1hdGgubWluKDIyLjAsIHJhd0luZmxhdGlvbikpLnRvRml4ZWQoMSk7XG5cbiAgICAvLyA1LiBVbmVtcGxveW1lbnQgRHluYW1pY3MgKE9pbCBzaG9jayByZWNlc3Npb25hcnkgZHJhZyArIGhpZ2ggcmVhbCByYXRlcyArIENBRkUgYWRqdXN0bWVudClcbiAgICBjb25zdCBuYXR1cmFsUmF0ZSA9IDUuMTtcbiAgICBjb25zdCByYXRlUmVjZXNzaW9uUHVzaCA9IGVmZmVjdGl2ZVJlYWxSYXRlID4gMi4wXG4gICAgICA/IChlZmZlY3RpdmVSZWFsUmF0ZSAtIDIuMCkgKiAwLjIyXG4gICAgICA6IChlZmZlY3RpdmVSZWFsUmF0ZSAtIDIuMCkgKiAwLjA3O1xuICAgIGNvbnN0IG9pbFJlY2Vzc2lvblB1c2ggPSBzdXBwbHlTaG9jayAqIDEuMTUgKiBtLm9pbERlbWFuZCAqICgxIC0gc3ByTWl0aWdhdGlvbiAqIDAuNSk7XG4gICAgY29uc3QgbWVhblJldmVyc2lvbiA9IChuYXR1cmFsUmF0ZSAtIG0udW5lbXBsb3ltZW50KSAqIDAuMTQ7XG4gICAgLy8gU2V2ZXJlIGdhcyBsaW5lcyBhbHNvIGRpc3J1cHQgY29tbWVyY2UgJiBjb21tdXRpbmdcbiAgICBjb25zdCBzaG9ydGFnZURyYWcgPSBtLmdhc0xpbmVzID4gNTUgPyAoKG0uZ2FzTGluZXMgLSA1NSkgLyA0NSkgKiAwLjQ1IDogMDtcblxuICAgIGNvbnN0IG5leHRVbmVtcCA9XG4gICAgICBtLnVuZW1wbG95bWVudCArIHJhdGVSZWNlc3Npb25QdXNoICsgb2lsUmVjZXNzaW9uUHVzaCArIGNhZmVVbmVtcGxveW1lbnREcmFnICsgc2hvcnRhZ2VEcmFnICsgbWVhblJldmVyc2lvbjtcbiAgICBtLnVuZW1wbG95bWVudCA9ICtNYXRoLm1heCgzLjQsIE1hdGgubWluKDE2LjUsIG5leHRVbmVtcCkpLnRvRml4ZWQoMSk7XG5cbiAgICAvLyA2LiBHYXMgU3RhdGlvbiBMaW5lcyAvIEZ1ZWwgU2hvcnRhZ2UgR2F1Z2UgKDAtMTAwJSlcbiAgICBsZXQgbGluZURlbHRhID0gMDtcbiAgICBpZiAocC5wcmljZUNvbnRyb2xzKSB7XG4gICAgICAvLyBQcmljZSBjYXBzIGR1cmluZyBoaWdoIG9pbCBwcmljZXMgb3Igc2hvY2tzIGNyZWF0ZSBpbW1lZGlhdGUgbWFzc2l2ZSBnYXMgbGluZXNcbiAgICAgIGNvbnN0IHByaWNlR2FwUHJlc3N1cmUgPSBNYXRoLm1heCgwLCAobS5vaWxQcmljZSAtIDUuNSkgKiAwLjk1KTtcbiAgICAgIGxpbmVEZWx0YSA9IDExICsgc3VwcGx5U2hvY2sgKiAyOCAqIG0ub2lsRGVtYW5kICsgcHJpY2VHYXBQcmVzc3VyZSAtIChzcHJBY3RpdmUgPyAxNCA6IDApO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBXaXRob3V0IHByaWNlIGNhcHMsIG1hcmtldCBjbGVhcnMgcXVpY2tseSBleGNlcHQgYnJpZWYgYWN1dGUgZW1iYXJnbyBwYW5pY1xuICAgICAgY29uc3QgYWN1dGVQYW5pYyA9IHN1cHBseVNob2NrID4gMC43MiA/IDExICogbS5vaWxEZW1hbmQgLSAoc3ByQWN0aXZlID8gOCA6IDApIDogMDtcbiAgICAgIGxpbmVEZWx0YSA9IGFjdXRlUGFuaWMgLSAyMjtcbiAgICB9XG4gICAgbS5nYXNMaW5lcyA9IE1hdGgucm91bmQoTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBtLmdhc0xpbmVzICsgbGluZURlbHRhKSkpO1xuXG4gICAgLy8gNy4gTWlzZXJ5IEluZGV4ICYgQ3JpdGljYWwgRmFpbHVyZSBTdHJlYWtzXG4gICAgbS5xdWFydGVySW5kZXggPSBuZXh0UTtcbiAgICBtLm1pc2VyeUluZGV4ID0gKyhtLmluZmxhdGlvbiArIG0udW5lbXBsb3ltZW50KS50b0ZpeGVkKDEpO1xuXG4gICAgaWYgKG0ubWlzZXJ5SW5kZXggPj0gMjguMCkge1xuICAgICAgbS5oaWdoTWlzZXJ5U3RyZWFrICs9IDE7XG4gICAgfSBlbHNlIHtcbiAgICAgIG0uaGlnaE1pc2VyeVN0cmVhayA9IDA7XG4gICAgfVxuXG4gICAgaWYgKG0uZ2FzTGluZXMgPj0gOTUpIHtcbiAgICAgIG0uaGlnaExpbmVzU3RyZWFrICs9IDE7XG4gICAgfSBlbHNlIHtcbiAgICAgIG0uaGlnaExpbmVzU3RyZWFrID0gMDtcbiAgICB9XG5cbiAgICB0aGlzLmlzU2hvY2tBY3RpdmUgPSBzdXBwbHlTaG9jayA+PSAwLjQ1O1xuXG4gICAgY29uc3QgcSA9IGZvcm1hdFF1YXJ0ZXIobmV4dFEpO1xuICAgIGNvbnN0IHJlY29yZDogUXVhcnRlclJlY29yZCA9IHtcbiAgICAgIHF1YXJ0ZXJJbmRleDogbmV4dFEsXG4gICAgICBsYWJlbDogcS5sYWJlbCxcbiAgICAgIHllYXI6IHEueWVhcixcbiAgICAgIHF1YXJ0ZXI6IHEucXVhcnRlcixcbiAgICAgIGluZmxhdGlvbjogbS5pbmZsYXRpb24sXG4gICAgICB1bmVtcGxveW1lbnQ6IG0udW5lbXBsb3ltZW50LFxuICAgICAgbWlzZXJ5SW5kZXg6IG0ubWlzZXJ5SW5kZXgsXG4gICAgICBnYXNMaW5lczogbS5nYXNMaW5lcyxcbiAgICAgIG9pbFByaWNlOiBtLm9pbFByaWNlLFxuICAgICAgc3ByTGV2ZWw6IE1hdGgucm91bmQobS5zcHJMZXZlbCksXG4gICAgICBvaWxEZW1hbmQ6IG0ub2lsRGVtYW5kLFxuICAgICAgZmVkUmF0ZTogcC5mZWRSYXRlLFxuICAgICAgcHJpY2VDb250cm9sczogcC5wcmljZUNvbnRyb2xzLFxuICAgICAgY2FmZUxldmVsOiBwLmNhZmVMZXZlbCxcbiAgICAgIHNwckFjdGl2ZSxcbiAgICAgIHNob2NrRXZlbnQ6IGV2ZW50LFxuICAgIH07XG4gICAgdGhpcy5oaXN0b3J5LnB1c2gocmVjb3JkKTtcblxuICAgIC8vIER5bmFtaWMgVGVsZXR5cGUgSGVhZGxpbmUgJiBBZHZpc29yIE5vdGVcbiAgICB0aGlzLmxhdGVzdEhlYWRsaW5lID0gdGhpcy5idWlsZEhlYWRsaW5lKHJlY29yZCwgc3VwcGx5U2hvY2spO1xuICAgIHRoaXMubGF0ZXN0QWR2aXNvcnkgPSB0aGlzLmJ1aWxkQWR2aXNvcnkocmVjb3JkLCBzdXBwbHlTaG9jaywgZWZmZWN0aXZlUmVhbFJhdGUpO1xuXG4gICAgLy8gQ2hlY2sgRmFpbHVyZSBvciBUZXJtIENvbXBsZXRpb24gKDE5ODIgUTQgPSBxdWFydGVySW5kZXggMzkpXG4gICAgbGV0IGVuZGVkID0gZmFsc2U7XG4gICAgaWYgKG0uaGlnaE1pc2VyeVN0cmVhayA+PSAyKSB7XG4gICAgICBlbmRlZCA9IHRydWU7XG4gICAgICB0aGlzLnJlcG9ydCA9IHRoaXMuYnVpbGRSZXBvcnQoXG4gICAgICAgIHRydWUsXG4gICAgICAgICdNaXNlcnkgSW5kZXggc3RheWVkIGFib3ZlIDI4LjAgZm9yIHR3byBjb25zZWN1dGl2ZSBxdWFydGVycyBcdTIwMTQgZWNvbm9taWMgY3Jpc2lzIGRlY2xhcmVkLidcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChtLmhpZ2hMaW5lc1N0cmVhayA+PSAyKSB7XG4gICAgICBlbmRlZCA9IHRydWU7XG4gICAgICB0aGlzLnJlcG9ydCA9IHRoaXMuYnVpbGRSZXBvcnQoXG4gICAgICAgIHRydWUsXG4gICAgICAgICdGdWVsIHNob3J0YWdlcyBleGNlZWRlZCA5NSUgZm9yIHR3byBzdHJhaWdodCBxdWFydGVycyBcdTIwMTQgbmF0aW9ud2lkZSBnYXMtc3RhdGlvbiBncmlkbG9jay4nXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAobmV4dFEgPj0gVE9UQUxfUVVBUlRFUlMgLSAxKSB7XG4gICAgICBlbmRlZCA9IHRydWU7XG4gICAgICB0aGlzLnJlcG9ydCA9IHRoaXMuYnVpbGRSZXBvcnQoZmFsc2UsIG51bGwpO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICByZWNvcmQsXG4gICAgICBoZWFkbGluZTogdGhpcy5sYXRlc3RIZWFkbGluZSxcbiAgICAgIGFkdmlzb3J5OiB0aGlzLmxhdGVzdEFkdmlzb3J5LFxuICAgICAgaXNTaG9jazogZXZlbnQgIT09ICdub25lJyxcbiAgICAgIGVuZGVkLFxuICAgICAgcmVwb3J0OiB0aGlzLnJlcG9ydCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEhlYWRsaW5lKHI6IFF1YXJ0ZXJSZWNvcmQsIHN1cHBseVNob2NrOiBudW1iZXIpOiBzdHJpbmcge1xuICAgIGlmIChyLnNob2NrRXZlbnQgPT09ICdlbWJhcmdvXzE5NzMnKSB7XG4gICAgICByZXR1cm4gYEFMRVJUICR7ci5sYWJlbH0gXHUyMDE0IE9QRUMgT0lMIEVNQkFSR08gREVDTEFSRUQgXHUyMDE0IENSVURFIFNVUkdFUyBUTyAkJHtyLm9pbFByaWNlLnRvRml4ZWQoMil9L0JCTCBcdTIwMTQgU1RBR0ZMQVRJT04gVEhSRUFUIWA7XG4gICAgfVxuICAgIGlmIChyLnNob2NrRXZlbnQgPT09ICdzaG9ja18xOTc5Jykge1xuICAgICAgcmV0dXJuIGBBTEVSVCAke3IubGFiZWx9IFx1MjAxNCBTRUNPTkQgT0lMIFNIT0NLIEhJVFMgR0xPQkFMIE1BUktFVFMgXHUyMDE0IENSVURFIEpVTVBTIFRPICQke3Iub2lsUHJpY2UudG9GaXhlZCgyKX0vQkJMIWA7XG4gICAgfVxuICAgIGlmIChyLmdhc0xpbmVzID49IDgwKSB7XG4gICAgICByZXR1cm4gYCR7ci5sYWJlbH0gXHUyMDE0IE1JTEVTLUxPTkcgR0FTIFNUQVRJT04gTElORVMgVU5ERVIgUFJJQ0UgRlJFRVpFICgke3IuZ2FzTGluZXN9JSBTSE9SVEFHRSkgXHUyMDE0IE1PVE9SSVNUUyBSQVRJT05FRCBCWSBPREQvRVZFTiBQTEFURVNgO1xuICAgIH1cbiAgICBpZiAoci5nYXNMaW5lcyA+PSA0NSAmJiByLnByaWNlQ29udHJvbHMpIHtcbiAgICAgIHJldHVybiBgJHtyLmxhYmVsfSBcdTIwMTQgUFJJQ0UgQ09OVFJPTFMgVFJJR0dFUiBQVU1QIFNIT1JUQUdFUyAoJHtyLmdhc0xpbmVzfSUpIEFTIFNUQVRJT05TIFJVTiBEUllgO1xuICAgIH1cbiAgICBpZiAoci5zcHJBY3RpdmUpIHtcbiAgICAgIHJldHVybiBgJHtyLmxhYmVsfSBcdTIwMTQgU1RSQVRFR0lDIE9JTCBSRVNFUlZFIFZBTFZFIE9QRU4gKCR7ci5zcHJMZXZlbH0lIExFRlQpIFx1MjAxNCBDUlVERSBDVVNISU9ORUQgQVQgJCR7ci5vaWxQcmljZS50b0ZpeGVkKDIpfS9CQkxgO1xuICAgIH1cbiAgICBpZiAoci5taXNlcnlJbmRleCA+PSAyNCkge1xuICAgICAgcmV0dXJuIGBXQVJOSU5HICR7ci5sYWJlbH0gXHUyMDE0IE1JU0VSWSBJTkRFWCBISVRTICR7ci5taXNlcnlJbmRleC50b0ZpeGVkKDEpfSAoSU5GTEFUSU9OICR7ci5pbmZsYXRpb24udG9GaXhlZCgxKX0lLCBVTkVNUExPWU1FTlQgJHtyLnVuZW1wbG95bWVudC50b0ZpeGVkKDEpfSUpYDtcbiAgICB9XG4gICAgaWYgKHIuZmVkUmF0ZSA+PSAxNSkge1xuICAgICAgcmV0dXJuIGAke3IubGFiZWx9IFx1MjAxNCBGRURFUkFMIFJFU0VSVkUgSE9MRFMgVk9MQ0tFUi1TVFlMRSAke3IuZmVkUmF0ZS50b0ZpeGVkKDEpfSUgUkFURSBUTyBCUkVBSyBJTkZMQVRJT04gRVhQRUNUQVRJT05TYDtcbiAgICB9XG4gICAgaWYgKHIucXVhcnRlckluZGV4ID09PSBUT1RBTF9RVUFSVEVSUyAtIDEpIHtcbiAgICAgIHJldHVybiBgJHtyLmxhYmVsfSBcdTIwMTQgREVDQURFIFRFUk0gQ09NUExFVEUgXHUyMDE0IEZJTkFMIE1JU0VSWSBJTkRFWCAke3IubWlzZXJ5SW5kZXgudG9GaXhlZCgxKX0gXHUyMDE0IENPTVBJTElORyBQT0xJQ1kgUkVQT1JUIENBUkRgO1xuICAgIH1cbiAgICBpZiAoc3VwcGx5U2hvY2sgPiAwLjM1KSB7XG4gICAgICByZXR1cm4gYCR7ci5sYWJlbH0gXHUyMDE0IEVORVJHWSBTSE9DSyBSSVBQTEVTIFRIUk9VR0ggRUNPTk9NWSBcdTIwMTQgT0lMICQke3Iub2lsUHJpY2UudG9GaXhlZCgyKX0vQkJMIFx1MDBCNyBJTkZMQVRJT04gJHtyLmluZmxhdGlvbi50b0ZpeGVkKDEpfSVgO1xuICAgIH1cbiAgICBpZiAoci5pbmZsYXRpb24gPD0gNS41ICYmIHIudW5lbXBsb3ltZW50IDw9IDYuNSkge1xuICAgICAgcmV0dXJuIGAke3IubGFiZWx9IFx1MjAxNCBQUklDRSBTVEFCSUxJVFkgSE9MRElORyBcdTIwMTQgSU5GTEFUSU9OICR7ci5pbmZsYXRpb24udG9GaXhlZCgxKX0lIFx1MDBCNyBVTkVNUExPWU1FTlQgJHtyLnVuZW1wbG95bWVudC50b0ZpeGVkKDEpfSVgO1xuICAgIH1cbiAgICByZXR1cm4gYCR7ci5sYWJlbH0gXHUyMDE0IENQSSBJTkZMQVRJT04gJHtyLmluZmxhdGlvbi50b0ZpeGVkKDEpfSUgXHUwMEI3IFVORU1QTE9ZTUVOVCAke3IudW5lbXBsb3ltZW50LnRvRml4ZWQoMSl9JSBcdTAwQjcgT0lMICQke3Iub2lsUHJpY2UudG9GaXhlZCgyKX0vQkJMYDtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRBZHZpc29yeShyOiBRdWFydGVyUmVjb3JkLCBzdXBwbHlTaG9jazogbnVtYmVyLCByZWFsUmF0ZTogbnVtYmVyKTogc3RyaW5nIHtcbiAgICBpZiAodGhpcy5tZXRyaWNzLmhpZ2hMaW5lc1N0cmVhayA9PT0gMSkge1xuICAgICAgcmV0dXJuICdDUklUSUNBTDogR2FzIGxpbmVzIGF0IDk1JSshIExpZnQgUHJpY2UgQ29udHJvbHMgaW1tZWRpYXRlbHkgb3IgZmFjZSBncmlkbG9jay4nO1xuICAgIH1cbiAgICBpZiAodGhpcy5tZXRyaWNzLmhpZ2hNaXNlcnlTdHJlYWsgPT09IDEpIHtcbiAgICAgIHJldHVybiAnQ1JJVElDQUw6IE1pc2VyeSBJbmRleCBhYm92ZSAyOCEgQnJpbmcgZG93biBpbmZsYXRpb24gb3IgZWFzZSByZWNlc3Npb24gbmV4dCBxdWFydGVyLic7XG4gICAgfVxuICAgIGlmIChyLnNob2NrRXZlbnQgPT09ICdlbWJhcmdvXzE5NzMnKSB7XG4gICAgICByZXR1cm4gJzE5NzMgRW1iYXJnbyEgQ29uc2lkZXIgcmVsZWFzaW5nIFNQUiBhbmQgbGlmdGluZyBGZWQgcmF0ZXMgXHUyMDE0IGF2b2lkIGxvbmcgcHJpY2UgY2Fwcy4nO1xuICAgIH1cbiAgICBpZiAoci5zaG9ja0V2ZW50ID09PSAnc2hvY2tfMTk3OScpIHtcbiAgICAgIHJldHVybiAnMTk3OSBPaWwgU2hvY2shIEZpcm0gRmVkIHJhdGVzICsgU1BSIHJlbGVhc2UgdGFtZSBpbmZsYXRpb247IENBRkUgY3V0cyBvaWwgcGFpbi4nO1xuICAgIH1cbiAgICBpZiAoci5wcmljZUNvbnRyb2xzICYmIHIuZ2FzTGluZXMgPj0gNDApIHtcbiAgICAgIHJldHVybiBgUHJpY2UgY2FwcyBhcmUgY3JlYXRpbmcgJHtyLmdhc0xpbmVzfSUgcHVtcCBxdWV1ZXMgYW5kIHN0b3JpbmcgcGVudC11cCBpbmZsYXRpb24uYDtcbiAgICB9XG4gICAgaWYgKHIuaW5mbGF0aW9uID49IDEwICYmIHJlYWxSYXRlIDwgMS41KSB7XG4gICAgICByZXR1cm4gJ1JlYWwgaW50ZXJlc3QgcmF0ZSBpcyB0b28gbG93IHRvIGNvb2wgaW5mbGF0aW9uLiBSYWlzZSB0aGUgRmVkIHJhdGUgYWJvdmUgQ1BJLic7XG4gICAgfVxuICAgIGlmIChyLnVuZW1wbG95bWVudCA+PSAxMC41ICYmIHIuaW5mbGF0aW9uIDwgNi41KSB7XG4gICAgICByZXR1cm4gJ0luZmxhdGlvbiBpcyBjb29saW5nLCBidXQgdGlnaHQgbW9uZXkgaXMgZGVlcGVuaW5nIHVuZW1wbG95bWVudC4gQ29uc2lkZXIgZWFzaW5nIHJhdGVzLic7XG4gICAgfVxuICAgIGlmIChyLnF1YXJ0ZXJJbmRleCA+PSAxNiAmJiByLnF1YXJ0ZXJJbmRleCA8IFNFQ09ORF9TSE9DS19RVUFSVEVSICYmIHIub2lsRGVtYW5kID4gMC44NSkge1xuICAgICAgcmV0dXJuICdPaWwgbWFya2V0cyBsb29rIGNhbG0sIGJ1dCBhbm90aGVyIHNob2NrIGNvdWxkIGhpdC4gRW5hYmxlIENBRkUgbWFuZGF0ZXMgbm93Lic7XG4gICAgfVxuICAgIGlmIChzdXBwbHlTaG9jayA+IDAuMzUgJiYgdGhpcy5jYW5SZWxlYXNlU3ByKCkpIHtcbiAgICAgIHJldHVybiAnQWN0aXZlIHN1cHBseSBzaG9jayB1bmRlcndheSBcdTIwMTQgU3RyYXRlZ2ljIE9pbCBSZXNlcnZlIGlzIHJlYWR5IHRvIGJsdW50IGNydWRlIHByaWNlcy4nO1xuICAgIH1cbiAgICByZXR1cm4gYEZlZCByYXRlICR7ci5mZWRSYXRlLnRvRml4ZWQoMSl9JSAocmVhbCAke3JlYWxSYXRlID49IDAgPyAnKycgOiAnJ30ke3JlYWxSYXRlLnRvRml4ZWQoMSl9JSkuIE9pbCBkZW1hbmQgYXQgJHtNYXRoLnJvdW5kKHIub2lsRGVtYW5kICogMTAwKX0lLmA7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkUmVwb3J0KGZhaWxlZDogYm9vbGVhbiwgZmFpbHVyZVJlYXNvbjogc3RyaW5nIHwgbnVsbCk6IFJlcG9ydFN1bW1hcnkge1xuICAgIGNvbnN0IG4gPSB0aGlzLmhpc3RvcnkubGVuZ3RoO1xuICAgIGNvbnN0IGF2Z01pc2VyeSA9ICsodGhpcy5oaXN0b3J5LnJlZHVjZSgoYWNjLCBoKSA9PiBhY2MgKyBoLm1pc2VyeUluZGV4LCAwKSAvIG4pLnRvRml4ZWQoMSk7XG4gICAgY29uc3QgcGVha0luZmxhdGlvbiA9ICtNYXRoLm1heCguLi50aGlzLmhpc3RvcnkubWFwKChoKSA9PiBoLmluZmxhdGlvbikpLnRvRml4ZWQoMSk7XG4gICAgY29uc3QgcGVha1VuZW1wbG95bWVudCA9ICtNYXRoLm1heCguLi50aGlzLmhpc3RvcnkubWFwKChoKSA9PiBoLnVuZW1wbG95bWVudCkpLnRvRml4ZWQoMSk7XG4gICAgY29uc3QgcGVha0dhc0xpbmVzID0gTWF0aC5tYXgoLi4udGhpcy5oaXN0b3J5Lm1hcCgoaCkgPT4gaC5nYXNMaW5lcykpO1xuICAgIGNvbnN0IGZpbmFsT2lsRGVtYW5kUGN0ID0gTWF0aC5yb3VuZCh0aGlzLm1ldHJpY3Mub2lsRGVtYW5kICogMTAwKTtcblxuICAgIC8vIFNjb3JlIG91dCBvZiAxMDAwXG4gICAgbGV0IHNjb3JlID0gTWF0aC5yb3VuZChcbiAgICAgIDEwMDAgLVxuICAgICAgICBNYXRoLm1heCgwLCBhdmdNaXNlcnkgLSAxMCkgKiAzMiAtXG4gICAgICAgIE1hdGgubWF4KDAsIHBlYWtJbmZsYXRpb24gLSA4KSAqIDE0IC1cbiAgICAgICAgTWF0aC5tYXgoMCwgcGVha0dhc0xpbmVzIC0gMjApICogMi40IC1cbiAgICAgICAgKGZhaWxlZCA/IDMyMCA6IDApICtcbiAgICAgICAgTWF0aC5tYXgoMCwgMTAwIC0gZmluYWxPaWxEZW1hbmRQY3QpICogMi41XG4gICAgKTtcbiAgICBzY29yZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMDAsIHNjb3JlKSk7XG5cbiAgICBsZXQgZ3JhZGU6ICdBJyB8ICdCJyB8ICdDJyB8ICdEJyB8ICdGJztcbiAgICBsZXQgdGl0bGU6IHN0cmluZztcblxuICAgIGlmIChmYWlsZWQpIHtcbiAgICAgIGdyYWRlID0gJ0YnO1xuICAgICAgdGl0bGUgPSB0aGlzLm1ldHJpY3MuaGlnaExpbmVzU3RyZWFrID49IDIgPyAnUHJpY2UtQ29udHJvbCBHcmlkbG9jaycgOiAnU3RhZ2ZsYXRpb24gU3BpcmFsJztcbiAgICB9IGVsc2UgaWYgKGF2Z01pc2VyeSA8PSAxMy44ICYmIHBlYWtHYXNMaW5lcyA8PSA0NSkge1xuICAgICAgZ3JhZGUgPSAnQSc7XG4gICAgICB0aXRsZSA9ICdNYXN0ZXIgTWFjcm9lY29ub21pYyBTdGFiaWxpemVyJztcbiAgICB9IGVsc2UgaWYgKGF2Z01pc2VyeSA8PSAxNi41ICYmIHBlYWtHYXNMaW5lcyA8PSA3MCkge1xuICAgICAgZ3JhZGUgPSAnQic7XG4gICAgICB0aXRsZSA9ICdTdGVhZHkgUG9saWN5IE5hdmlnYXRvcic7XG4gICAgfSBlbHNlIGlmIChhdmdNaXNlcnkgPD0gMTkuNSkge1xuICAgICAgZ3JhZGUgPSAnQyc7XG4gICAgICB0aXRsZSA9ICdCdW1weSBMYW5kaW5nIEFkdmlzb3InO1xuICAgIH0gZWxzZSB7XG4gICAgICBncmFkZSA9ICdEJztcbiAgICAgIHRpdGxlID0gJ1N0YWdmbGF0aW9uIFN1cnZpdm9yJztcbiAgICB9XG5cbiAgICBjb25zdCB0YWtlYXdheXM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKGZhaWx1cmVSZWFzb24pIHtcbiAgICAgIHRha2Vhd2F5cy5wdXNoKGZhaWx1cmVSZWFzb24pO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnVzZWRQcmljZUNvbnRyb2xzUXVhcnRlcnMgPj0gNCkge1xuICAgICAgdGFrZWF3YXlzLnB1c2goXG4gICAgICAgIGBFbWVyZ2VuY3kgUHJpY2UgQ29udHJvbHMgd2VyZSBhY3RpdmUgZm9yICR7dGhpcy51c2VkUHJpY2VDb250cm9sc1F1YXJ0ZXJzfSBxdWFydGVycywgZHJpdmluZyBwZWFrIGdhcy1zdGF0aW9uIGxpbmVzIHRvICR7cGVha0dhc0xpbmVzfSUgXHUyMDE0IGlsbHVzdHJhdGluZyBob3cgcHJpY2UgY2FwcyBjcmVhdGUgc2hvcnRhZ2VzLmBcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRha2Vhd2F5cy5wdXNoKFxuICAgICAgICBgWW91IGF2b2lkZWQgcHJvbG9uZ2VkIHJldGFpbCBwcmljZSBmcmVlemVzIChwZWFrIGdhcyBsaW5lcyAke3BlYWtHYXNMaW5lc30lKSwgYWxsb3dpbmcgZnVlbCBtYXJrZXRzIHRvIGNsZWFyIHdpdGhvdXQgY2hyb25pYyByYXRpb25pbmcuYFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBpZiAoZmluYWxPaWxEZW1hbmRQY3QgPD0gNzUpIHtcbiAgICAgIHRha2Vhd2F5cy5wdXNoKFxuICAgICAgICBgQ0FGRSBmdWVsLWVjb25vbXkgbWFuZGF0ZXMgY3V0IG9pbCBpbnRlbnNpdHkgdG8gJHtmaW5hbE9pbERlbWFuZFBjdH0lIG9mIDE5NzMgbGV2ZWxzLCB2aXNpYmx5IGJsdW50aW5nIHRoZSAxOTc5IHNlY29uZCBvaWwgc2hvY2suYFxuICAgICAgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGFrZWF3YXlzLnB1c2goXG4gICAgICAgIGBPaWwgaW50ZW5zaXR5IHJlbWFpbmVkIGhpZ2ggKCR7ZmluYWxPaWxEZW1hbmRQY3R9JSksIGxlYXZpbmcgdGhlIGVjb25vbXkgaGVhdmlseSBleHBvc2VkIHdoZW4gdGhlIDE5Nzkgc2hvY2sgZG91YmxlZCBjcnVkZSBwcmljZXMuYFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5tYXhGZWRSYXRlVXNlZCA+PSAxMy41KSB7XG4gICAgICB0YWtlYXdheXMucHVzaChcbiAgICAgICAgYFJhaXNpbmcgdGhlIEZlZCByYXRlIHVwIHRvICR7dGhpcy5tYXhGZWRSYXRlVXNlZC50b0ZpeGVkKDEpfSUgYnJva2UgaW5mbGF0aW9uIG1vbWVudHVtIChwZWFrICR7cGVha0luZmxhdGlvbn0lKSBhdCB0aGUgY29zdCBvZiBhIHNob3J0LXRlcm0gdW5lbXBsb3ltZW50IHNwaWtlIChwZWFrICR7cGVha1VuZW1wbG95bWVudH0lKS5gXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zcHJSZWxlYXNlc0NvdW50ID4gMCkge1xuICAgICAgdGFrZWF3YXlzLnB1c2goXG4gICAgICAgIGBZb3UgZGVwbG95ZWQgdGhlIFN0cmF0ZWdpYyBPaWwgUmVzZXJ2ZSAke3RoaXMuc3ByUmVsZWFzZXNDb3VudH0gdGltZShzKSB0byBzb2Z0ZW4gcHJpY2Ugc3Bpa2VzLCB0aG91Z2ggc3Ryb25nZXIgRmVkIHRpZ2h0ZW5pbmcgaXMgbmVlZGVkIHRvIGFuY2hvciBpbmZsYXRpb24gbG9uZy10ZXJtLmBcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRha2Vhd2F5cy5wdXNoKFxuICAgICAgICBgS2VlcGluZyBGZWQgcmF0ZXMgYmVsb3cgMTMuNSUgY3VzaGlvbmVkIHVuZW1wbG95bWVudCAocGVhayAke3BlYWtVbmVtcGxveW1lbnR9JSksIGJ1dCBhbGxvd2VkIGluZmxhdGlvbiB0byBjbGltYiB0byAke3BlYWtJbmZsYXRpb259JS5gXG4gICAgICApO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBncmFkZSxcbiAgICAgIHRpdGxlLFxuICAgICAgZmFpbGVkLFxuICAgICAgZmFpbHVyZVJlYXNvbixcbiAgICAgIGF2Z01pc2VyeSxcbiAgICAgIHBlYWtJbmZsYXRpb24sXG4gICAgICBwZWFrVW5lbXBsb3ltZW50LFxuICAgICAgcGVha0dhc0xpbmVzLFxuICAgICAgZmluYWxPaWxEZW1hbmRQY3QsXG4gICAgICBxdWFydGVyc0NvbXBsZXRlZDogdGhpcy5tZXRyaWNzLnF1YXJ0ZXJJbmRleCArIDEsXG4gICAgICB0YWtlYXdheXM6IHRha2Vhd2F5cy5zbGljZSgwLCAzKSxcbiAgICAgIHNjb3JlLFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBFTUJBUkdPX1FVQVJURVIsIFNFQ09ORF9TSE9DS19RVUFSVEVSLCBUT1RBTF9RVUFSVEVSUyB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IFF1YXJ0ZXJSZWNvcmQgfSBmcm9tICcuL3R5cGVzJztcblxuaW50ZXJmYWNlIEdhdWdlRGlzcGxheVN0YXRlIHtcbiAgZ2FzTGluZXM6IG51bWJlcjtcbiAgb2lsUHJpY2U6IG51bWJlcjtcbiAgc3ByTGV2ZWw6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIERlc2tSZW5kZXJlciB7XG4gIHByaXZhdGUgY2hhcnRDYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIGNoYXJ0Q3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQ7XG4gIHByaXZhdGUgZ2F1Z2VzQ2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBnYXVnZXNDdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcblxuICBwcml2YXRlIHNtb290aDogR2F1Z2VEaXNwbGF5U3RhdGUgPSB7XG4gICAgZ2FzTGluZXM6IDAsXG4gICAgb2lsUHJpY2U6IDMuNixcbiAgICBzcHJMZXZlbDogODAsXG4gIH07XG5cbiAgY29uc3RydWN0b3IoY2hhcnRDYW52YXM6IEhUTUxDYW52YXNFbGVtZW50LCBnYXVnZXNDYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgdGhpcy5jaGFydENhbnZhcyA9IGNoYXJ0Q2FudmFzO1xuICAgIGNvbnN0IGNDdHggPSBjaGFydENhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgIGlmICghY0N0eCkgdGhyb3cgbmV3IEVycm9yKCdDb3VsZCBub3QgaW5pdGlhbGl6ZSBjaGFydCAyRCBjb250ZXh0Jyk7XG4gICAgdGhpcy5jaGFydEN0eCA9IGNDdHg7XG5cbiAgICB0aGlzLmdhdWdlc0NhbnZhcyA9IGdhdWdlc0NhbnZhcztcbiAgICBjb25zdCBnQ3R4ID0gZ2F1Z2VzQ2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFnQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0NvdWxkIG5vdCBpbml0aWFsaXplIGdhdWdlcyAyRCBjb250ZXh0Jyk7XG4gICAgdGhpcy5nYXVnZXNDdHggPSBnQ3R4O1xuICB9XG5cbiAgcHVibGljIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2l6ZUNhbnZhcyh0aGlzLmNoYXJ0Q2FudmFzKTtcbiAgICB0aGlzLnJlc2l6ZUNhbnZhcyh0aGlzLmdhdWdlc0NhbnZhcyk7XG4gIH1cblxuICBwcml2YXRlIHJlc2l6ZUNhbnZhcyhjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KTogdm9pZCB7XG4gICAgY29uc3QgcmVjdCA9IGNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBpZiAocmVjdC53aWR0aCA8PSAwIHx8IHJlY3QuaGVpZ2h0IDw9IDApIHJldHVybjtcbiAgICBjb25zdCBkcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgICBjb25zdCB0YXJnZXRXID0gTWF0aC5yb3VuZChyZWN0LndpZHRoICogZHByKTtcbiAgICBjb25zdCB0YXJnZXRIID0gTWF0aC5yb3VuZChyZWN0LmhlaWdodCAqIGRwcik7XG4gICAgaWYgKGNhbnZhcy53aWR0aCAhPT0gdGFyZ2V0VyB8fCBjYW52YXMuaGVpZ2h0ICE9PSB0YXJnZXRIKSB7XG4gICAgICBjYW52YXMud2lkdGggPSB0YXJnZXRXO1xuICAgICAgY2FudmFzLmhlaWdodCA9IHRhcmdldEg7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlbmRlcihcbiAgICBoaXN0b3J5OiBRdWFydGVyUmVjb3JkW10sXG4gICAgZHQ6IG51bWJlcixcbiAgICB0aW1lU2VjOiBudW1iZXIsXG4gICAgaXNTaG9ja0FjdGl2ZTogYm9vbGVhbixcbiAgICBzcHJBY3RpdmU6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgY29uc3QgbGF0ZXN0ID0gaGlzdG9yeVtoaXN0b3J5Lmxlbmd0aCAtIDFdO1xuICAgIGlmICghbGF0ZXN0KSByZXR1cm47XG5cbiAgICAvLyBTbW9vdGhseSBpbnRlcnBvbGF0ZSBhbmFsb2cgZ2F1Z2UgbmVlZGxlc1xuICAgIGNvbnN0IGxlcnAgPSBNYXRoLm1pbigxLCBkdCAqIDcuNSk7XG4gICAgdGhpcy5zbW9vdGguZ2FzTGluZXMgKz0gKGxhdGVzdC5nYXNMaW5lcyAtIHRoaXMuc21vb3RoLmdhc0xpbmVzKSAqIGxlcnA7XG4gICAgdGhpcy5zbW9vdGgub2lsUHJpY2UgKz0gKGxhdGVzdC5vaWxQcmljZSAtIHRoaXMuc21vb3RoLm9pbFByaWNlKSAqIGxlcnA7XG4gICAgdGhpcy5zbW9vdGguc3ByTGV2ZWwgKz0gKGxhdGVzdC5zcHJMZXZlbCAtIHRoaXMuc21vb3RoLnNwckxldmVsKSAqIGxlcnA7XG5cbiAgICB0aGlzLmRyYXdNYWNyb0NoYXJ0KGhpc3RvcnksIHRpbWVTZWMpO1xuICAgIHRoaXMuZHJhd0FuYWxvZ0dhdWdlcyhsYXRlc3QsIHRpbWVTZWMsIGlzU2hvY2tBY3RpdmUsIHNwckFjdGl2ZSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdNYWNyb0NoYXJ0KGhpc3Rvcnk6IFF1YXJ0ZXJSZWNvcmRbXSwgdGltZVNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FudmFzID0gdGhpcy5jaGFydENhbnZhcztcbiAgICBjb25zdCBjdHggPSB0aGlzLmNoYXJ0Q3R4O1xuICAgIGNvbnN0IGRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIGNvbnN0IHcgPSBjYW52YXMud2lkdGggLyBkcHI7XG4gICAgY29uc3QgaCA9IGNhbnZhcy5oZWlnaHQgLyBkcHI7XG4gICAgaWYgKHcgPCA0MCB8fCBoIDwgNDApIHJldHVybjtcblxuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnNjYWxlKGRwciwgZHByKTtcblxuICAgIC8vIFdhcm0gMTk3MHMgZ3JhcGggcGFwZXIgYmFja2dyb3VuZFxuICAgIGN0eC5maWxsU3R5bGUgPSAnI2Y4ZjJlNyc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgY29uc3QgcGFkTCA9IDM4O1xuICAgIGNvbnN0IHBhZFIgPSAxNDtcbiAgICBjb25zdCBwYWRUID0gMjI7XG4gICAgY29uc3QgcGFkQiA9IDI0O1xuICAgIGNvbnN0IHBsb3RXID0gTWF0aC5tYXgoMTAsIHcgLSBwYWRMIC0gcGFkUik7XG4gICAgY29uc3QgcGxvdEggPSBNYXRoLm1heCgxMCwgaCAtIHBhZFQgLSBwYWRCKTtcblxuICAgIGNvbnN0IG1heFkgPSAyMDsgLy8gMCUgdG8gMjAlXG4gICAgY29uc3QgeE9mID0gKHE6IG51bWJlcikgPT4gcGFkTCArIChxIC8gKFRPVEFMX1FVQVJURVJTIC0gMSkpICogcGxvdFc7XG4gICAgY29uc3QgeU9mID0gKHZhbDogbnVtYmVyKSA9PiBwYWRUICsgKDEgLSBNYXRoLm1pbihtYXhZLCBNYXRoLm1heCgwLCB2YWwpKSAvIG1heFkpICogcGxvdEg7XG5cbiAgICAvLyBTaGFkZWQgU2hvY2sgWm9uZXMgKDE5NzMgUTQgRW1iYXJnbyAmIDE5NzkgUTIgU2Vjb25kIFNob2NrKVxuICAgIGNvbnN0IGRyYXdTaG9ja0JhbmQgPSAoc3RhcnRROiBudW1iZXIsIHNwYW5ROiBudW1iZXIsIGxhYmVsOiBzdHJpbmcpID0+IHtcbiAgICAgIGNvbnN0IGJ4ID0geE9mKHN0YXJ0USk7XG4gICAgICBjb25zdCBidyA9IE1hdGgubWF4KDEyLCB4T2YoTWF0aC5taW4oVE9UQUxfUVVBUlRFUlMgLSAxLCBzdGFydFEgKyBzcGFuUSkpIC0gYngpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDIwMSwgNTIsIDQzLCAwLjA5KSc7XG4gICAgICBjdHguZmlsbFJlY3QoYngsIHBhZFQsIGJ3LCBwbG90SCk7XG5cbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDIwMSwgNTIsIDQzLCAwLjQ1KSc7XG4gICAgICBjdHguc2V0TGluZURhc2goWzMsIDNdKTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhieCwgcGFkVCk7XG4gICAgICBjdHgubGluZVRvKGJ4LCBwYWRUICsgcGxvdEgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcblxuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjYTYyYzI0JztcbiAgICAgIGN0eC5mb250ID0gJzcwMCA5LjVweCBTcGFjZU1vbm8sIG1vbm9zcGFjZSc7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2xlZnQnO1xuICAgICAgY3R4LmZpbGxUZXh0KGxhYmVsLCBieCArIDMsIHBhZFQgKyAxMCk7XG4gICAgfTtcblxuICAgIGRyYXdTaG9ja0JhbmQoRU1CQVJHT19RVUFSVEVSLCAzLCAnNzMgRU1CQVJHTycpO1xuICAgIGRyYXdTaG9ja0JhbmQoU0VDT05EX1NIT0NLX1FVQVJURVIsIDQsICc3OSBTSE9DSycpO1xuXG4gICAgLy8gSG9yaXpvbnRhbCBncmlkIGxpbmVzICgwLCA1LCAxMCwgMTUsIDIwJSlcbiAgICBjdHguZm9udCA9ICc3MDAgMTBweCBTcGFjZU1vbm8sIG1vbm9zcGFjZSc7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgIGZvciAobGV0IHBjdCA9IDA7IHBjdCA8PSBtYXhZOyBwY3QgKz0gNSkge1xuICAgICAgY29uc3QgeSA9IHlPZihwY3QpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gcGN0ID09PSAwID8gJyM3ZDcwNWUnIDogJ3JnYmEoMTI1LCAxMTIsIDk0LCAwLjI1KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gcGN0ID09PSAwID8gMS40IDogMTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8ocGFkTCwgeSk7XG4gICAgICBjdHgubGluZVRvKHBhZEwgKyBwbG90VywgeSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzVlNTI0NSc7XG4gICAgICBjdHguZmlsbFRleHQoYCR7cGN0fSVgLCBwYWRMIC0gNSwgeSk7XG4gICAgfVxuXG4gICAgLy8gVmVydGljYWwgeWVhciB0aWNrcyAoMTk3My4uMTk4MilcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICd0b3AnO1xuICAgIGZvciAobGV0IHlyID0gMTk3MzsgeXIgPD0gMTk4MjsgeXIrKykge1xuICAgICAgY29uc3QgcUlkeCA9ICh5ciAtIDE5NzMpICogNDtcbiAgICAgIGNvbnN0IHggPSB4T2YocUlkeCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMjUsIDExMiwgOTQsIDAuMTgpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyh4LCBwYWRUKTtcbiAgICAgIGN0eC5saW5lVG8oeCwgcGFkVCArIHBsb3RIKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgLy8gU2hvdyBldmVyeSB5ZWFyIG9uIHdpZGUgc2NyZWVucywgZXZlcnkgMiB5ZWFycyBvbiBuYXJyb3cgc2NyZWVuc1xuICAgICAgaWYgKHcgPj0gNDYwIHx8IHlyICUgMiA9PT0gMSkge1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyM1ZTUyNDUnO1xuICAgICAgICBjdHguZmlsbFRleHQoYCcke1N0cmluZyh5cikuc2xpY2UoMil9YCwgeCArIDQsIHBhZFQgKyBwbG90SCArIDYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBsb3QgYXJlYSBib3JkZXJcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzhiN2U2Yic7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuMjtcbiAgICBjdHguc3Ryb2tlUmVjdChwYWRMLCBwYWRULCBwbG90VywgcGxvdEgpO1xuXG4gICAgLy8gU3VidGxlIGFyZWEgZmlsbCB1bmRlciBJbmZsYXRpb24gY3VydmVcbiAgICBpZiAoaGlzdG9yeS5sZW5ndGggPiAxKSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBoaXN0b3J5LmZvckVhY2goKHB0LCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgcHggPSB4T2YocHQucXVhcnRlckluZGV4KTtcbiAgICAgICAgY29uc3QgcHkgPSB5T2YocHQuaW5mbGF0aW9uKTtcbiAgICAgICAgaWYgKGlkeCA9PT0gMCkgY3R4Lm1vdmVUbyhweCwgcHkpO1xuICAgICAgICBlbHNlIGN0eC5saW5lVG8ocHgsIHB5KTtcbiAgICAgIH0pO1xuICAgICAgY29uc3QgbGFzdFB0ID0gaGlzdG9yeVtoaXN0b3J5Lmxlbmd0aCAtIDFdO1xuICAgICAgY3R4LmxpbmVUbyh4T2YobGFzdFB0LnF1YXJ0ZXJJbmRleCksIHBhZFQgKyBwbG90SCk7XG4gICAgICBjdHgubGluZVRvKHhPZigwKSwgcGFkVCArIHBsb3RIKTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyMTcsIDkzLCAzNiwgMC4xMSknO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG5cbiAgICAvLyBEcmF3IFRlYWwgVW5lbXBsb3ltZW50IEN1cnZlICgjMUY3QTdBKVxuICAgIHRoaXMuZHJhd1NlcmllcyhjdHgsIGhpc3RvcnksIHhPZiwgKHB0KSA9PiB5T2YocHQudW5lbXBsb3ltZW50KSwgJyMxZjdhN2EnLCAyLjYpO1xuXG4gICAgLy8gRHJhdyBCdXJudC1PcmFuZ2UgSW5mbGF0aW9uIEN1cnZlICgjRDk1RDI0KVxuICAgIHRoaXMuZHJhd1NlcmllcyhjdHgsIGhpc3RvcnksIHhPZiwgKHB0KSA9PiB5T2YocHQuaW5mbGF0aW9uKSwgJyNkOTVkMjQnLCAyLjgpO1xuXG4gICAgLy8gQWN0aXZlIHF1YXJ0ZXIgZ2xvd2luZyBkb3RzXG4gICAgY29uc3QgbGF0ZXN0ID0gaGlzdG9yeVtoaXN0b3J5Lmxlbmd0aCAtIDFdO1xuICAgIGNvbnN0IGx4ID0geE9mKGxhdGVzdC5xdWFydGVySW5kZXgpO1xuICAgIGNvbnN0IHB1bHNlID0gNC4yICsgTWF0aC5zaW4odGltZVNlYyAqIDUpICogMC45O1xuXG4gICAgY29uc3QgZHJhd0RvdCA9ICh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IHN0cmluZykgPT4ge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyh4LCB5LCBwdWxzZSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGNvbG9yO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAxLjY7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2ZmZjlmMCc7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfTtcbiAgICBkcmF3RG90KGx4LCB5T2YobGF0ZXN0LnVuZW1wbG95bWVudCksICcjMWY3YTdhJyk7XG4gICAgZHJhd0RvdChseCwgeU9mKGxhdGVzdC5pbmZsYXRpb24pLCAnI2Q5NWQyNCcpO1xuXG4gICAgLy8gQ29tcGFjdCBUb3AgTGVnZW5kXG4gICAgY3R4LmZvbnQgPSAnNzAwIDEwcHggU3BhY2VNb25vLCBtb25vc3BhY2UnO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2xlZnQnO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjZDk1ZDI0JztcbiAgICBjdHguZmlsbFJlY3QocGFkTCArIDQsIDgsIDEyLCA0KTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMzYjJhMWUnO1xuICAgIGN0eC5maWxsVGV4dCgnSU5GTEFUSU9OICUnLCBwYWRMICsgMjAsIDEwKTtcblxuICAgIGNvbnN0IGxlZzJYID0gcGFkTCArIDExMjtcbiAgICBjdHguZmlsbFN0eWxlID0gJyMxZjdhN2EnO1xuICAgIGN0eC5maWxsUmVjdChsZWcyWCwgOCwgMTIsIDQpO1xuICAgIGN0eC5maWxsU3R5bGUgPSAnIzNiMmExZSc7XG4gICAgY3R4LmZpbGxUZXh0KCdVTkVNUExPWU1FTlQgJScsIGxlZzJYICsgMTYsIDEwKTtcblxuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTZXJpZXMoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgaGlzdG9yeTogUXVhcnRlclJlY29yZFtdLFxuICAgIHhPZjogKHE6IG51bWJlcikgPT4gbnVtYmVyLFxuICAgIHlPZjogKHB0OiBRdWFydGVyUmVjb3JkKSA9PiBudW1iZXIsXG4gICAgY29sb3I6IHN0cmluZyxcbiAgICB3aWR0aDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGlmIChoaXN0b3J5Lmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBoaXN0b3J5LmZvckVhY2goKHB0LCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHB4ID0geE9mKHB0LnF1YXJ0ZXJJbmRleCk7XG4gICAgICBjb25zdCBweSA9IHlPZihwdCk7XG4gICAgICBpZiAoaWR4ID09PSAwKSBjdHgubW92ZVRvKHB4LCBweSk7XG4gICAgICBlbHNlIGN0eC5saW5lVG8ocHgsIHB5KTtcbiAgICB9KTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvcjtcbiAgICBjdHgubGluZVdpZHRoID0gd2lkdGg7XG4gICAgY3R4LmxpbmVKb2luID0gJ3JvdW5kJztcbiAgICBjdHgubGluZUNhcCA9ICdyb3VuZCc7XG4gICAgY3R4LnN0cm9rZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3QW5hbG9nR2F1Z2VzKFxuICAgIGxhdGVzdDogUXVhcnRlclJlY29yZCxcbiAgICB0aW1lU2VjOiBudW1iZXIsXG4gICAgaXNTaG9ja0FjdGl2ZTogYm9vbGVhbixcbiAgICBzcHJBY3RpdmU6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgY29uc3QgY2FudmFzID0gdGhpcy5nYXVnZXNDYW52YXM7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5nYXVnZXNDdHg7XG4gICAgY29uc3QgZHByID0gTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMik7XG4gICAgY29uc3QgdyA9IGNhbnZhcy53aWR0aCAvIGRwcjtcbiAgICBjb25zdCBoID0gY2FudmFzLmhlaWdodCAvIGRwcjtcbiAgICBpZiAodyA8IDYwIHx8IGggPCA0MCkgcmV0dXJuO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc2NhbGUoZHByLCBkcHIpO1xuXG4gICAgLy8gQnJ1c2hlZCBtZXRhbCBpbnN0cnVtZW50IGZhY2VcbiAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDAsIDAsIDAsIGgpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICcjZWJlM2Q1Jyk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJyNkNWNiYjknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgdywgaCk7XG5cbiAgICBjb25zdCBjb2xXID0gdyAvIDM7XG4gICAgY29uc3QgdHJlbW9yID0gaXNTaG9ja0FjdGl2ZSA/IE1hdGguc2luKHRpbWVTZWMgKiAzNikgKiAwLjAxOCA6IDA7XG4gICAgY29uc3QgZGlhbEN5ID0gaCAqIDAuNjQ7XG4gICAgY29uc3QgZGlhbFIgPSBNYXRoLm1pbihjb2xXICogMC4zOCwgaCAqIDAuNDQpO1xuXG4gICAgLy8gMS4gR2FzIFN0YXRpb24gTGluZXMgLyBGdWVsIFNob3J0YWdlIEdhdWdlICgwLTEwMCUpXG4gICAgdGhpcy5kcmF3U2VtaURpYWwoY3R4LCB7XG4gICAgICBjeDogY29sVyAqIDAuNSxcbiAgICAgIGN5OiBkaWFsQ3ksXG4gICAgICByYWRpdXM6IGRpYWxSLFxuICAgICAgbm9ybTogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdGhpcy5zbW9vdGguZ2FzTGluZXMgLyAxMDAgKyB0cmVtb3IpKSxcbiAgICAgIHRpdGxlOiAnR0FTIExJTkVTJyxcbiAgICAgIHZhbHVlVGV4dDogYCR7TWF0aC5yb3VuZCh0aGlzLnNtb290aC5nYXNMaW5lcyl9JWAsXG4gICAgICBtaW5MYWJlbDogJzAlJyxcbiAgICAgIG1heExhYmVsOiAnMTAwJScsXG4gICAgICBhY2NlbnRDb2xvcjogdGhpcy5zbW9vdGguZ2FzTGluZXMgPj0gNjAgPyAnI2M5MzQyYicgOiAnI2Q5NWQyNCcsXG4gICAgICB3YXJuWm9uZVN0YXJ0OiAwLjYsXG4gICAgICBzdWJCYXJNb2RlOiAnY2FycycsXG4gICAgICBzdWJCYXJSYXRpbzogdGhpcy5zbW9vdGguZ2FzTGluZXMgLyAxMDAsXG4gICAgfSk7XG5cbiAgICAvLyAyLiBDcnVkZSBPaWwgUHJpY2UgRGlhbCAoJDAtJDQ1L2JibClcbiAgICB0aGlzLmRyYXdTZW1pRGlhbChjdHgsIHtcbiAgICAgIGN4OiBjb2xXICogMS41LFxuICAgICAgY3k6IGRpYWxDeSxcbiAgICAgIHJhZGl1czogZGlhbFIsXG4gICAgICBub3JtOiBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB0aGlzLnNtb290aC5vaWxQcmljZSAvIDQ1ICsgdHJlbW9yKSksXG4gICAgICB0aXRsZTogJ09JTCBQUklDRScsXG4gICAgICB2YWx1ZVRleHQ6IGAkJHt0aGlzLnNtb290aC5vaWxQcmljZS50b0ZpeGVkKDEpfWAsXG4gICAgICBtaW5MYWJlbDogJyQwJyxcbiAgICAgIG1heExhYmVsOiAnJDQ1JyxcbiAgICAgIGFjY2VudENvbG9yOiBpc1Nob2NrQWN0aXZlID8gJyNjOTM0MmInIDogJyNkOTVkMjQnLFxuICAgICAgd2FyblpvbmVTdGFydDogMC41NSxcbiAgICAgIHN1YkJhck1vZGU6ICd1bml0JyxcbiAgICAgIHVuaXRUZXh0OiAnVVNEIC8gQkFSUkVMJyxcbiAgICB9KTtcblxuICAgIC8vIDMuIFN0cmF0ZWdpYyBSZXNlcnZlIEdhdWdlICgwLTEwMCUpXG4gICAgdGhpcy5kcmF3U2VtaURpYWwoY3R4LCB7XG4gICAgICBjeDogY29sVyAqIDIuNSxcbiAgICAgIGN5OiBkaWFsQ3ksXG4gICAgICByYWRpdXM6IGRpYWxSLFxuICAgICAgbm9ybTogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdGhpcy5zbW9vdGguc3ByTGV2ZWwgLyAxMDApKSxcbiAgICAgIHRpdGxlOiAnT0lMIFJFU0VSVkUnLFxuICAgICAgdmFsdWVUZXh0OiBgJHtNYXRoLnJvdW5kKHRoaXMuc21vb3RoLnNwckxldmVsKX0lYCxcbiAgICAgIG1pbkxhYmVsOiAnRScsXG4gICAgICBtYXhMYWJlbDogJ0YnLFxuICAgICAgYWNjZW50Q29sb3I6IHNwckFjdGl2ZSA/ICcjZTY5ZDI4JyA6ICcjMWY3YTdhJyxcbiAgICAgIHdhcm5ab25lU3RhcnQ6IC0xLFxuICAgICAgbG93V2FybkVuZDogMC4yNSxcbiAgICAgIHN1YkJhck1vZGU6ICd1bml0JyxcbiAgICAgIHVuaXRUZXh0OiBzcHJBY3RpdmUgPyAnVkFMVkUgT1BFTicgOiBgREVNQU5EICR7TWF0aC5yb3VuZChsYXRlc3Qub2lsRGVtYW5kICogMTAwKX0lYCxcbiAgICB9KTtcblxuICAgIC8vIFN1YnRsZSB2ZXJ0aWNhbCBkaXZpZGVycyBiZXR3ZWVuIGluc3RydW1lbnRzXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoOTAsIDc4LCA2MywgMC4yOCknO1xuICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IDI7IGkrKykge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhjb2xXICogaSwgMTApO1xuICAgICAgY3R4LmxpbmVUbyhjb2xXICogaSwgaCAtIDEwKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U2VtaURpYWwoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgY2ZnOiB7XG4gICAgICBjeDogbnVtYmVyO1xuICAgICAgY3k6IG51bWJlcjtcbiAgICAgIHJhZGl1czogbnVtYmVyO1xuICAgICAgbm9ybTogbnVtYmVyO1xuICAgICAgdGl0bGU6IHN0cmluZztcbiAgICAgIHZhbHVlVGV4dDogc3RyaW5nO1xuICAgICAgbWluTGFiZWw6IHN0cmluZztcbiAgICAgIG1heExhYmVsOiBzdHJpbmc7XG4gICAgICBhY2NlbnRDb2xvcjogc3RyaW5nO1xuICAgICAgd2FyblpvbmVTdGFydDogbnVtYmVyO1xuICAgICAgbG93V2FybkVuZD86IG51bWJlcjtcbiAgICAgIHN1YkJhck1vZGU6ICdjYXJzJyB8ICd1bml0JztcbiAgICAgIHN1YkJhclJhdGlvPzogbnVtYmVyO1xuICAgICAgdW5pdFRleHQ/OiBzdHJpbmc7XG4gICAgfVxuICApOiB2b2lkIHtcbiAgICBjb25zdCByID0gTWF0aC5tYXgoMjAsIGNmZy5yYWRpdXMpO1xuICAgIGNvbnN0IHN0YXJ0QW5nbGUgPSBNYXRoLlBJICogMC44ODtcbiAgICBjb25zdCBlbmRBbmdsZSA9IE1hdGguUEkgKiAyLjEyO1xuICAgIGNvbnN0IHN3ZWVwID0gZW5kQW5nbGUgLSBzdGFydEFuZ2xlO1xuXG4gICAgLy8gRGlhbCBob3VzaW5nXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoY2ZnLmN4LCBjZmcuY3ksIHIsIHN0YXJ0QW5nbGUsIGVuZEFuZ2xlKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzRhM2QzMSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDYsIHIgKiAwLjE5KTtcbiAgICBjdHgubGluZUNhcCA9ICdidXR0JztcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBJbm5lciB0cmFja1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKGNmZy5jeCwgY2ZnLmN5LCByLCBzdGFydEFuZ2xlLCBlbmRBbmdsZSk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyNmOGYyZTcnO1xuICAgIGN0eC5saW5lV2lkdGggPSBNYXRoLm1heCg0LCByICogMC4xNCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gRGFuZ2VyIC8gd2FybmluZyB6b25lIGFyY1xuICAgIGlmIChjZmcud2FyblpvbmVTdGFydCA+PSAwKSB7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKGNmZy5jeCwgY2ZnLmN5LCByLCBzdGFydEFuZ2xlICsgc3dlZXAgKiBjZmcud2FyblpvbmVTdGFydCwgZW5kQW5nbGUpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjAxLCA1MiwgNDMsIDAuNTUpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSBNYXRoLm1heCg0LCByICogMC4xNCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuICAgIGlmIChjZmcubG93V2FybkVuZCAmJiBjZmcubG93V2FybkVuZCA+IDApIHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoY2ZnLmN4LCBjZmcuY3ksIHIsIHN0YXJ0QW5nbGUsIHN0YXJ0QW5nbGUgKyBzd2VlcCAqIGNmZy5sb3dXYXJuRW5kKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDIwMSwgNTIsIDQzLCAwLjU1KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gTWF0aC5tYXgoNCwgciAqIDAuMTQpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIEFjdGl2ZSB2YWx1ZSBhcmNcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyhjZmcuY3gsIGNmZy5jeSwgciwgc3RhcnRBbmdsZSwgc3RhcnRBbmdsZSArIHN3ZWVwICogY2ZnLm5vcm0pO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGNmZy5hY2NlbnRDb2xvcjtcbiAgICBjdHgubGluZVdpZHRoID0gTWF0aC5tYXgoMy41LCByICogMC4xMSk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gVGljayBtYXJrc1xuICAgIGNvbnN0IHRpY2tDb3VudCA9IDg7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gdGlja0NvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IHN0YXJ0QW5nbGUgKyAoc3dlZXAgKiBpKSAvIHRpY2tDb3VudDtcbiAgICAgIGNvbnN0IGlubmVyID0gciAtIE1hdGgubWF4KDQsIHIgKiAwLjE1KTtcbiAgICAgIGNvbnN0IG91dGVyID0gciArIE1hdGgubWF4KDIsIHIgKiAwLjA1KTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oY2ZnLmN4ICsgTWF0aC5jb3MoYW5nKSAqIGlubmVyLCBjZmcuY3kgKyBNYXRoLnNpbihhbmcpICogaW5uZXIpO1xuICAgICAgY3R4LmxpbmVUbyhjZmcuY3ggKyBNYXRoLmNvcyhhbmcpICogb3V0ZXIsIGNmZy5jeSArIE1hdGguc2luKGFuZykgKiBvdXRlcik7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzNiMmExZSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gaSAlIDIgPT09IDAgPyAxLjUgOiAxO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIE5lZWRsZVxuICAgIGNvbnN0IG5lZWRsZUFuZyA9IHN0YXJ0QW5nbGUgKyBzd2VlcCAqIGNmZy5ub3JtO1xuICAgIGNvbnN0IG5lZWRsZUxlbiA9IHIgKiAwLjg0O1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKGNmZy5jeCwgY2ZnLmN5KTtcbiAgICBjdHgubGluZVRvKGNmZy5jeCArIE1hdGguY29zKG5lZWRsZUFuZykgKiBuZWVkbGVMZW4sIGNmZy5jeSArIE1hdGguc2luKG5lZWRsZUFuZykgKiBuZWVkbGVMZW4pO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjMWYxODEzJztcbiAgICBjdHgubGluZVdpZHRoID0gMi40O1xuICAgIGN0eC5saW5lQ2FwID0gJ3JvdW5kJztcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBQaXZvdCBjYXBcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyhjZmcuY3gsIGNmZy5jeSwgTWF0aC5tYXgoNCwgciAqIDAuMTIpLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjM2IyYTFlJztcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKGNmZy5jeCwgY2ZnLmN5LCBNYXRoLm1heCgyLCByICogMC4wNSksIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyNlOGRlYzknO1xuICAgIGN0eC5maWxsKCk7XG5cbiAgICAvLyBUaXRsZSBhYm92ZSBkaWFsXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjM2IyYTFlJztcbiAgICBjdHguZm9udCA9IGA3MDAgJHtNYXRoLm1heCg5LjUsIE1hdGgubWluKDEyLCByICogMC4yNSkpfXB4IENoYWtyYVBldGNoLCBzYW5zLXNlcmlmYDtcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdib3R0b20nO1xuICAgIGN0eC5maWxsVGV4dChjZmcudGl0bGUsIGNmZy5jeCwgY2ZnLmN5IC0gciAtIDUpO1xuXG4gICAgLy8gTWluIC8gTWF4IHRpbnkgbGFiZWxzIGNsZWFubHkgdHVja2VkIHVuZGVyIHRoZSBhcmMgZW5kc1xuICAgIGN0eC5mb250ID0gYDcwMCAke01hdGgubWF4KDgsIE1hdGgubWluKDkuNSwgciAqIDAuMTkpKX1weCBTcGFjZU1vbm8sIG1vbm9zcGFjZWA7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjNWQ1MTQ0JztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC5maWxsVGV4dChjZmcubWluTGFiZWwsIGNmZy5jeCAtIHIgKiAwLjk2LCBjZmcuY3kgKyByICogMC40Mik7XG4gICAgY3R4LmZpbGxUZXh0KGNmZy5tYXhMYWJlbCwgY2ZnLmN4ICsgciAqIDAuOTYsIGNmZy5jeSArIHIgKiAwLjQyKTtcblxuICAgIC8vIE5peGllIHJlYWRvdXQgYm94IGJlbG93IHBpdm90XG4gICAgY29uc3QgYm94VyA9IE1hdGgubWF4KDQ4LCByICogMS4xNSk7XG4gICAgY29uc3QgYm94SCA9IE1hdGgubWF4KDE3LCByICogMC40KTtcbiAgICBjb25zdCBieCA9IGNmZy5jeCAtIGJveFcgLyAyO1xuICAgIGNvbnN0IGJ5ID0gY2ZnLmN5ICsgciAqIDAuMjQ7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjMTcxMzEwJztcbiAgICBjdHguZmlsbFJlY3QoYngsIGJ5LCBib3hXLCBib3hIKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzVjNGY0MSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LnN0cm9rZVJlY3QoYngsIGJ5LCBib3hXLCBib3hIKTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSBjZmcuYWNjZW50Q29sb3IgPT09ICcjMWY3YTdhJyA/ICcjNDlkNGNmJyA6ICcjZmY5ODQyJztcbiAgICBjdHguZm9udCA9IGA3MDAgJHtNYXRoLm1heCgxMSwgTWF0aC5taW4oMTQsIHIgKiAwLjMpKX1weCBTcGFjZU1vbm8sIG1vbm9zcGFjZWA7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICBjdHguZmlsbFRleHQoY2ZnLnZhbHVlVGV4dCwgY2ZnLmN4LCBieSArIGJveEggLyAyICsgMC41KTtcblxuICAgIC8vIFN1Yi1iYXI6IGVpdGhlciBtaW5pIGNhciBxdWV1ZSBMRURzIChmb3IgR2FzIExpbmVzKSBvciB1bml0IGxhYmVsXG4gICAgY29uc3Qgc3ViWSA9IGJ5ICsgYm94SCArIDc7XG4gICAgaWYgKGNmZy5zdWJCYXJNb2RlID09PSAnY2FycycpIHtcbiAgICAgIGNvbnN0IGRvdHMgPSA4O1xuICAgICAgY29uc3QgbGl0ID0gTWF0aC5yb3VuZCgoY2ZnLnN1YkJhclJhdGlvID8/IDApICogZG90cyk7XG4gICAgICBjb25zdCBkb3RXID0gTWF0aC5taW4oOSwgKGJveFcgKyAxNikgLyBkb3RzIC0gMik7XG4gICAgICBjb25zdCB0b3RhbFcgPSBkb3RzICogKGRvdFcgKyAyKSAtIDI7XG4gICAgICBjb25zdCBzdGFydFggPSBjZmcuY3ggLSB0b3RhbFcgLyAyO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBkb3RzOyBpKyspIHtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGkgPCBsaXQgPyAoaSA+PSA1ID8gJyNkOTM4MjknIDogJyNlNjhjMjgnKSA6ICcjYjVhYTk4JztcbiAgICAgICAgY3R4LmZpbGxSZWN0KHN0YXJ0WCArIGkgKiAoZG90VyArIDIpLCBzdWJZIC0gMywgZG90VywgNik7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChjZmcudW5pdFRleHQpIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzUyNDczYic7XG4gICAgICBjdHguZm9udCA9IGA3MDAgJHtNYXRoLm1heCg4LjUsIE1hdGgubWluKDEwLCByICogMC4yKSl9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY3R4LmZpbGxUZXh0KGNmZy51bml0VGV4dCwgY2ZnLmN4LCBzdWJZKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBEZXNrQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IERlc2tSZW5kZXJlciB9IGZyb20gJy4vY2hhcnRzJztcbmltcG9ydCB7IGZvcm1hdFF1YXJ0ZXIsIE1hY3JvU2ltdWxhdGlvbiwgVE9UQUxfUVVBUlRFUlMgfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBDYWZlTGV2ZWwsIEdhbWVIYW5kbGUsIFJlcG9ydFN1bW1hcnksIFNjcmVlblN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IEFVVE9fQURWQU5DRV9TRUMgPSAxLjY1O1xuXG5jbGFzcyBTdGFnZmxhdGlvbkRlc2tBcHAge1xuICBwcml2YXRlIHNpbSA9IG5ldyBNYWNyb1NpbXVsYXRpb24oKTtcbiAgcHJpdmF0ZSBhdWRpbyA9IG5ldyBEZXNrQXVkaW8oKTtcbiAgcHJpdmF0ZSByZW5kZXJlcjogRGVza1JlbmRlcmVyO1xuXG4gIHByaXZhdGUgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgYXV0b1BsYXkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhdXRvVGltZXIgPSAwO1xuICBwcml2YXRlIGVsYXBzZWRTZWMgPSAwO1xuICBwcml2YXRlIHRpY2tlck9mZnNldCA9IDA7XG4gIHByaXZhdGUgdGlja2VyQ2xhY2tBY2N1bSA9IDA7XG4gIHByaXZhdGUgbGFzdFJhZk1zID0gMDtcbiAgcHJpdmF0ZSByYWZJZCA9IDA7XG5cbiAgLy8gQ2FjaGVkIERPTSByZWZlcmVuY2VzXG4gIHByaXZhdGUgdGlja2VyVGV4dEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpY2tlci10ZXh0JykgYXMgSFRNTFNwYW5FbGVtZW50O1xuICBwcml2YXRlIHRpY2tlclRyYWNrRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGlja2VyLXRyYWNrJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgdGlja2VyV2luZG93RWwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcudGlja2VyLXdpbmRvdycpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHRpY2tlckxhbXBFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aWNrZXItbGFtcCcpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBkYXRlUmVhZG91dEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhdGUtcmVhZG91dCcpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHF1YXJ0ZXJQcm9ncmVzc0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3F1YXJ0ZXItcHJvZ3Jlc3MnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQnJpZWZpbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWJyaWVmaW5nJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB2YWxJbmZsYXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWluZmxhdGlvbicpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxVbmVtcGxveW1lbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXVuZW1wbG95bWVudCcpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxNaXNlcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLW1pc2VyeScpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBjYXJkTWlzZXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhcmQtbWlzZXJ5JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgYWR2aXNvck5vdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWR2aXNvci1ub3RlJykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB2YWxGZWRSYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1mZWQtcmF0ZScpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIGZlZFN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZWQtc3ViJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgc2xpZGVyRmVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1mZWQnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIGJ0bkZlZERvd24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWZlZC1kb3duJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRmVkVXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWZlZC11cCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuUHJpY2VDb250cm9scyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcHJpY2UtY29udHJvbHMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBwcmljZVN3aXRjaFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJpY2Utc3dpdGNoLXRleHQnKSBhcyBIVE1MU3BhbkVsZW1lbnQ7XG4gIHByaXZhdGUgcHJpY2VTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJpY2Utc3ViJykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB2YWxPaWxEZW1hbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLW9pbC1kZW1hbmQnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBjYWZlU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhZmUtc3ViJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgY2FmZUJ1dHRvbnMgPSBbXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jYWZlLTAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNhZmUtMScpIGFzIEhUTUxCdXR0b25FbGVtZW50LFxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2FmZS0yJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQsXG4gIF07XG5cbiAgcHJpdmF0ZSBidG5TcHJSZWxlYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcHItcmVsZWFzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHNwclN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzcHItc3ViJykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5OZXh0UXVhcnRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmV4dC1xdWFydGVyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQXV0b1BsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWF1dG8tcGxheScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYXBwRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXBwJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxCcmllZmluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1icmllZmluZycpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIGJ0blN0YXJ0R2FtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbW9kYWxSZXBvcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtcmVwb3J0JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVwb3J0S2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcG9ydC1raWNrZXInKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSByZXBvcnRWZXJkaWN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcG9ydC12ZXJkaWN0JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVwb3J0R3JhZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LWdyYWRlJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVwb3J0U3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LXN0YXRzJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVwb3J0Tm90ZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LW5vdGVzJykgYXMgSFRNTFVMaXN0RWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QbGF5QWdhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBsYXktYWdhaW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBjb25zdCBjaGFydENhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYWNyby1jaGFydCcpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICAgIGNvbnN0IGdhdWdlc0NhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbmFsb2ctZ2F1Z2VzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XG4gICAgdGhpcy5yZW5kZXJlciA9IG5ldyBEZXNrUmVuZGVyZXIoY2hhcnRDYW52YXMsIGdhdWdlc0NhbnZhcyk7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLmV4cG9zZUdhbWVIYW5kbGUoKTtcbiAgICB0aGlzLnN5bmNVSSgpO1xuICAgIHRoaXMucmVuZGVyZXIucmVzaXplKCk7XG4gICAgdGhpcy5zdGFydExvb3AoKTtcblxuICAgIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHkudGhlbigoKSA9PiB7XG4gICAgICAgIHRoaXMucmVuZGVyZXIucmVzaXplKCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVubG9ja0F1ZGlvKCk6IHZvaWQge1xuICAgIHZvaWQgdGhpcy5hdWRpby5pbml0T25HZXN0dXJlKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpID0+IHRoaXMucmVuZGVyZXIucmVzaXplKCkpO1xuXG4gICAgLy8gU3RhcnQgLyBCcmllZmluZyBNb2RhbFxuICAgIHRoaXMuYnRuU3RhcnRHYW1lLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5UXVhcnRlckNoaW1lKCk7XG4gICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tb2RhbEJyaWVmaW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5tb2RhbEJyaWVmaW5nKSB7XG4gICAgICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5UXVhcnRlckNoaW1lKCk7XG4gICAgICAgIHRoaXMuc3RhcnRHYW1lKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkJyaWVmaW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5RGV0ZW50U25hcCgxKTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMuYXV0b1BsYXkgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5tb2RhbEJyaWVmaW5nLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgICB0aGlzLmJ0blN0YXJ0R2FtZS50ZXh0Q29udGVudCA9ICdSRVNVTUUgREVTSyc7XG4gICAgICAgIHRoaXMuc3luY1VJKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBNdXRlIHRvZ2dsZVxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTRlggT0ZGJyA6ICdTRlggT04nO1xuICAgIH0pO1xuXG4gICAgLy8gRmVkIEludGVyZXN0IFJhdGUgQ29udHJvbHNcbiAgICB0aGlzLnNsaWRlckZlZC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcbiAgICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICAgIGNvbnN0IHZhbCA9IHBhcnNlRmxvYXQodGhpcy5zbGlkZXJGZWQudmFsdWUpO1xuICAgICAgdGhpcy5zZXRGZWRSYXRlKHZhbCwgdHJ1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkZlZERvd24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLnNldEZlZFJhdGUodGhpcy5zaW0ucG9saWN5LmZlZFJhdGUgLSAwLjUsIHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5GZWRVcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2V0RmVkUmF0ZSh0aGlzLnNpbS5wb2xpY3kuZmVkUmF0ZSArIDAuNSwgdHJ1ZSk7XG4gICAgfSk7XG5cbiAgICAvLyBFbWVyZ2VuY3kgUHJpY2UgQ29udHJvbHMgVG9nZ2xlXG4gICAgdGhpcy5idG5QcmljZUNvbnRyb2xzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zZXRQcmljZUNvbnRyb2xzKCF0aGlzLnNpbS5wb2xpY3kucHJpY2VDb250cm9scywgdHJ1ZSk7XG4gICAgfSk7XG5cbiAgICAvLyBDQUZFIDMtU3RlcCBNYW5kYXRlc1xuICAgIHRoaXMuY2FmZUJ1dHRvbnMuZm9yRWFjaCgoYnRuLCBpZHgpID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgICAgICB0aGlzLnNldENhZmVMZXZlbChpZHggYXMgQ2FmZUxldmVsLCB0cnVlKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU1BSIFJlbGVhc2UgVmFsdmVcbiAgICB0aGlzLmJ0blNwclJlbGVhc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLnJlbGVhc2VTcHIodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICAvLyBRdWFydGVyIEFkdmFuY2UgJiBBdXRvLVBsYXlcbiAgICB0aGlzLmJ0bk5leHRRdWFydGVyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIHRoaXMuc3RhcnRHYW1lKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMubmV4dFF1YXJ0ZXIodHJ1ZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkF1dG9QbGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy51bmxvY2tBdWRpbygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuYXV0b1BsYXkgPSAhdGhpcy5hdXRvUGxheTtcbiAgICAgIHRoaXMuYXV0b1RpbWVyID0gMDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheURldGVudFNuYXAodGhpcy5hdXRvUGxheSA/IDIgOiAwKTtcbiAgICAgIHRoaXMuc3luY1VJKCk7XG4gICAgfSk7XG5cbiAgICAvLyBQbGF5IEFnYWluXG4gICAgdGhpcy5idG5QbGF5QWdhaW4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlRdWFydGVyQ2hpbWUoKTtcbiAgICAgIHRoaXMucmVzZXRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBTaG9ydGN1dHNcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5yZXBlYXQpIHJldHVybjtcbiAgICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSB7XG4gICAgICAgIGNvbnN0IHRhZyA9IChlLnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGwpPy50YWdOYW1lO1xuICAgICAgICBpZiAodGFnID09PSAnQlVUVE9OJyB8fCB0YWcgPT09ICdJTlBVVCcpIHJldHVybjtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnVubG9ja0F1ZGlvKCk7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJyB8fCAhdGhpcy5tb2RhbEJyaWVmaW5nLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLm5leHRRdWFydGVyKHRydWUpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgICAgdGhpcy5yZXNldEdhbWUoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdBcnJvd1VwJyB8fCBlLmNvZGUgPT09ICdLZXlXJykge1xuICAgICAgICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICAgICAgICB0aGlzLnNldEZlZFJhdGUodGhpcy5zaW0ucG9saWN5LmZlZFJhdGUgKyAwLjUsIHRydWUpO1xuICAgICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0Fycm93RG93bicgfHwgZS5jb2RlID09PSAnS2V5UycpIHtcbiAgICAgICAgICB0aGlzLnVubG9ja0F1ZGlvKCk7XG4gICAgICAgICAgdGhpcy5zZXRGZWRSYXRlKHRoaXMuc2ltLnBvbGljeS5mZWRSYXRlIC0gMC41LCB0cnVlKTtcbiAgICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlQJykge1xuICAgICAgICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICAgICAgICB0aGlzLnNldFByaWNlQ29udHJvbHMoIXRoaXMuc2ltLnBvbGljeS5wcmljZUNvbnRyb2xzLCB0cnVlKTtcbiAgICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlSJykge1xuICAgICAgICAgIHRoaXMudW5sb2NrQXVkaW8oKTtcbiAgICAgICAgICB0aGlzLnJlbGVhc2VTcHIodHJ1ZSk7XG4gICAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5QScpIHtcbiAgICAgICAgICB0aGlzLnVubG9ja0F1ZGlvKCk7XG4gICAgICAgICAgdGhpcy5hdXRvUGxheSA9ICF0aGlzLmF1dG9QbGF5O1xuICAgICAgICAgIHRoaXMuc3luY1VJKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5TScpIHtcbiAgICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NGWCBPRkYnIDogJ1NGWCBPTic7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbEJyaWVmaW5nLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLnJlc2V0KCk7XG4gICAgdGhpcy5hdXRvUGxheSA9IGZhbHNlO1xuICAgIHRoaXMuYXV0b1RpbWVyID0gMDtcbiAgICB0aGlzLnRpY2tlck9mZnNldCA9IDA7XG4gICAgdGhpcy5tb2RhbFJlcG9ydC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1vZGFsQnJpZWZpbmcuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRGZWRSYXRlKHJhdGU6IG51bWJlciwgd2l0aFNmeCA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgcHJldiA9IHRoaXMuc2ltLnBvbGljeS5mZWRSYXRlO1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLnNpbS5zZXRGZWRSYXRlKHJhdGUpO1xuICAgIGlmICh3aXRoU2Z4ICYmIG5leHQgIT09IHByZXYpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheURpYWxDbGljayhuZXh0IC0gNik7XG4gICAgfVxuICAgIHRoaXMuc3luY1VJKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UHJpY2VDb250cm9scyhlbmFibGVkOiBib29sZWFuLCB3aXRoU2Z4ID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5zZXRQcmljZUNvbnRyb2xzKGVuYWJsZWQpO1xuICAgIGlmICh3aXRoU2Z4KSB0aGlzLmF1ZGlvLnBsYXlTd2l0Y2hDbHVuayhlbmFibGVkKTtcbiAgICB0aGlzLnN5bmNVSSgpO1xuICB9XG5cbiAgcHVibGljIHNldENhZmVMZXZlbChsZXZlbDogQ2FmZUxldmVsLCB3aXRoU2Z4ID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5zZXRDYWZlTGV2ZWwobGV2ZWwpO1xuICAgIGlmICh3aXRoU2Z4KSB0aGlzLmF1ZGlvLnBsYXlEZXRlbnRTbmFwKGxldmVsKTtcbiAgICB0aGlzLnN5bmNVSSgpO1xuICB9XG5cbiAgcHVibGljIHJlbGVhc2VTcHIod2l0aFNmeCA9IGZhbHNlKTogYm9vbGVhbiB7XG4gICAgY29uc3Qgb2sgPSB0aGlzLnNpbS5yZWxlYXNlU3ByKCk7XG4gICAgaWYgKG9rICYmIHdpdGhTZngpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVZhbHZlUmVsZWFzZSgpO1xuICAgIH1cbiAgICB0aGlzLnN5bmNVSSgpO1xuICAgIHJldHVybiBvaztcbiAgfVxuXG4gIHB1YmxpYyBuZXh0UXVhcnRlcih3aXRoU2Z4ID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLmFkdmFuY2VRdWFydGVyKCk7XG4gICAgdGhpcy5hdXRvVGltZXIgPSAwO1xuXG4gICAgLy8gUG9zaXRpb24gbmV3IGhlYWRsaW5lIGF0IGxlZnQgZWRnZSBzbyBwbGF5ZXIgcmVhZHMgaXQgaW1tZWRpYXRlbHkgYmVmb3JlIGl0IHNjcm9sbHNcbiAgICB0aGlzLnRpY2tlck9mZnNldCA9IDg7XG5cbiAgICBpZiAod2l0aFNmeCkge1xuICAgICAgaWYgKHJlcy5pc1Nob2NrKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNob2NrQWxlcnQoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVF1YXJ0ZXJDaGltZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChyZXMuZW5kZWQgJiYgcmVzLnJlcG9ydCkge1xuICAgICAgdGhpcy5hdXRvUGxheSA9IGZhbHNlO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zaG93UmVwb3J0TW9kYWwocmVzLnJlcG9ydCk7XG4gICAgICBpZiAod2l0aFNmeCkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlSZXBvcnRDaG9yZCghcmVzLnJlcG9ydC5mYWlsZWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3luY1VJKCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dSZXBvcnRNb2RhbChyZXBvcnQ6IFJlcG9ydFN1bW1hcnkpOiB2b2lkIHtcbiAgICB0aGlzLnJlcG9ydEtpY2tlci50ZXh0Q29udGVudCA9IHJlcG9ydC5mYWlsZWRcbiAgICAgID8gYENSSVNJUyBURVJNSU5BVElPTiBcdTAwQjcgJHtmb3JtYXRRdWFydGVyKHRoaXMuc2ltLm1ldHJpY3MucXVhcnRlckluZGV4KS5sYWJlbH1gXG4gICAgICA6ICdURVJNIENPTVBMRVRFIFx1MDBCNyAxOTczIFExIFx1MjAxMyAxOTgyIFE0JztcbiAgICB0aGlzLnJlcG9ydFZlcmRpY3QudGV4dENvbnRlbnQgPSByZXBvcnQudGl0bGU7XG4gICAgdGhpcy5yZXBvcnRHcmFkZS50ZXh0Q29udGVudCA9IHJlcG9ydC5ncmFkZTtcbiAgICB0aGlzLnJlcG9ydEdyYWRlLmNsYXNzTGlzdC5yZW1vdmUoJ2dyYWRlLWdvb2QnLCAnZ3JhZGUtYmFkJyk7XG4gICAgaWYgKHJlcG9ydC5ncmFkZSA9PT0gJ0EnIHx8IHJlcG9ydC5ncmFkZSA9PT0gJ0InKSB7XG4gICAgICB0aGlzLnJlcG9ydEdyYWRlLmNsYXNzTGlzdC5hZGQoJ2dyYWRlLWdvb2QnKTtcbiAgICB9IGVsc2UgaWYgKHJlcG9ydC5ncmFkZSA9PT0gJ0YnIHx8IHJlcG9ydC5ncmFkZSA9PT0gJ0QnKSB7XG4gICAgICB0aGlzLnJlcG9ydEdyYWRlLmNsYXNzTGlzdC5hZGQoJ2dyYWRlLWJhZCcpO1xuICAgIH1cblxuICAgIHRoaXMucmVwb3J0U3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveC1sYWJlbFwiPkFWRyBNSVNFUlk8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94LXZhbFwiPiR7cmVwb3J0LmF2Z01pc2VyeS50b0ZpeGVkKDEpfTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94LWxhYmVsXCI+UEVBSyBJTkZMQVRJT048L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94LXZhbFwiPiR7cmVwb3J0LnBlYWtJbmZsYXRpb24udG9GaXhlZCgxKX0lPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3gtbGFiZWxcIj5QRUFLIFVORU1QTE9ZPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveC12YWxcIj4ke3JlcG9ydC5wZWFrVW5lbXBsb3ltZW50LnRvRml4ZWQoMSl9JTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94LWxhYmVsXCI+UEVBSyBHQVMgTElORVM8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94LXZhbFwiPiR7cmVwb3J0LnBlYWtHYXNMaW5lc30lPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5yZXBvcnROb3Rlcy5pbm5lckhUTUwgPSByZXBvcnQudGFrZWF3YXlzLm1hcCgodCkgPT4gYDxsaT4ke3R9PC9saT5gKS5qb2luKCcnKTtcbiAgICB0aGlzLm1vZGFsUmVwb3J0LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVUkoKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHRoaXMuc2ltLm1ldHJpY3M7XG4gICAgY29uc3QgcCA9IHRoaXMuc2ltLnBvbGljeTtcbiAgICBjb25zdCBxSW5mbyA9IGZvcm1hdFF1YXJ0ZXIobS5xdWFydGVySW5kZXgpO1xuXG4gICAgY29uc3QgYW55TW9kYWxPcGVuID1cbiAgICAgICF0aGlzLm1vZGFsQnJpZWZpbmcuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSB8fFxuICAgICAgIXRoaXMubW9kYWxSZXBvcnQuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFwcEVsLmNsYXNzTGlzdC50b2dnbGUoJ21vZGFsLWFjdGl2ZScsIGFueU1vZGFsT3Blbik7XG5cbiAgICB0aGlzLmRhdGVSZWFkb3V0RWwudGV4dENvbnRlbnQgPSBxSW5mby5sYWJlbDtcbiAgICB0aGlzLnF1YXJ0ZXJQcm9ncmVzc0VsLnRleHRDb250ZW50ID0gYCR7U3RyaW5nKG0ucXVhcnRlckluZGV4ICsgMSkucGFkU3RhcnQoMiwgJzAnKX0vJHtUT1RBTF9RVUFSVEVSU31gO1xuICAgIHRoaXMudGlja2VyVGV4dEVsLnRleHRDb250ZW50ID0gdGhpcy5zaW0ubGF0ZXN0SGVhZGxpbmU7XG4gICAgdGhpcy50aWNrZXJMYW1wRWwuY2xhc3NMaXN0LnRvZ2dsZSgnc2hvY2snLCB0aGlzLnNpbS5pc1Nob2NrQWN0aXZlIHx8IG0uZ2FzTGluZXMgPj0gNzUgfHwgbS5taXNlcnlJbmRleCA+PSAyNSk7XG5cbiAgICB0aGlzLnZhbEluZmxhdGlvbi50ZXh0Q29udGVudCA9IGAke20uaW5mbGF0aW9uLnRvRml4ZWQoMSl9JWA7XG4gICAgdGhpcy52YWxVbmVtcGxveW1lbnQudGV4dENvbnRlbnQgPSBgJHttLnVuZW1wbG95bWVudC50b0ZpeGVkKDEpfSVgO1xuICAgIHRoaXMudmFsTWlzZXJ5LnRleHRDb250ZW50ID0gbS5taXNlcnlJbmRleC50b0ZpeGVkKDEpO1xuICAgIHRoaXMuY2FyZE1pc2VyeS5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBtLm1pc2VyeUluZGV4ID49IDI0KTtcbiAgICB0aGlzLmFkdmlzb3JOb3RlLnRleHRDb250ZW50ID0gdGhpcy5zaW0ubGF0ZXN0QWR2aXNvcnk7XG5cbiAgICAvLyBGZWQgUmF0ZVxuICAgIHRoaXMudmFsRmVkUmF0ZS50ZXh0Q29udGVudCA9IGAke3AuZmVkUmF0ZS50b0ZpeGVkKDEpfSVgO1xuICAgIHRoaXMuc2xpZGVyRmVkLnZhbHVlID0gU3RyaW5nKHAuZmVkUmF0ZSk7XG4gICAgY29uc3QgcmVhbFJhdGUgPSB0aGlzLnNpbS5nZXRSZWFsSW50ZXJlc3RSYXRlKCk7XG4gICAgY29uc3QgcmVhbFNpZ24gPSByZWFsUmF0ZSA+PSAwID8gJysnIDogJyc7XG4gICAgdGhpcy5mZWRTdWIudGV4dENvbnRlbnQgPSBgUmVhbCByYXRlOiAke3JlYWxTaWdufSR7cmVhbFJhdGUudG9GaXhlZCgxKX0lIFx1MDBCNyAxXHUyMDEzMlEgbGFnYDtcblxuICAgIC8vIFByaWNlIENvbnRyb2xzXG4gICAgdGhpcy5idG5QcmljZUNvbnRyb2xzLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHAucHJpY2VDb250cm9scyk7XG4gICAgdGhpcy5idG5QcmljZUNvbnRyb2xzLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKHAucHJpY2VDb250cm9scykpO1xuICAgIHRoaXMucHJpY2VTd2l0Y2hUZXh0LnRleHRDb250ZW50ID0gcC5wcmljZUNvbnRyb2xzID8gJ0FDVElWRScgOiAnT0ZGJztcbiAgICB0aGlzLnByaWNlU3ViLnRleHRDb250ZW50ID0gcC5wcmljZUNvbnRyb2xzXG4gICAgICA/IGBSZXRhaWwgY2FwIE9OIFx1MDBCNyBQdW1wIGxpbmVzOiAke20uZ2FzTGluZXN9JWBcbiAgICAgIDogJ01hcmtldCBwcmljZXMgYWN0aXZlIFx1MDBCNyBObyByYXRpb24gbGluZXMnO1xuXG4gICAgLy8gQ0FGRVxuICAgIGNvbnN0IGRlbWFuZFBjdCA9IE1hdGgucm91bmQobS5vaWxEZW1hbmQgKiAxMDApO1xuICAgIHRoaXMudmFsT2lsRGVtYW5kLnRleHRDb250ZW50ID0gYCR7ZGVtYW5kUGN0fSVgO1xuICAgIHRoaXMuY2FmZUJ1dHRvbnMuZm9yRWFjaCgoYnRuLCBpZHgpID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBwLmNhZmVMZXZlbCA9PT0gaWR4KTtcbiAgICB9KTtcbiAgICBjb25zdCBjYWZlTGFiZWxzID0gW1xuICAgICAgJ05vIGVmZmljaWVuY3kgcnVsZSBcdTAwQjcgT2lsIGRlbWFuZCBkcmlmdHMgdXAnLFxuICAgICAgJ01vZGVyYXRlIE1QRyB0YXJnZXQgXHUwMEI3IFNsb3cgZGVtYW5kIGN1dCcsXG4gICAgICAnU3RyaWN0IE1QRyBtYW5kYXRlIFx1MDBCNyBGYXN0IGN1dCwgbWlsZCBqb2IgZHJhZycsXG4gICAgXTtcbiAgICB0aGlzLmNhZmVTdWIudGV4dENvbnRlbnQgPSBjYWZlTGFiZWxzW3AuY2FmZUxldmVsXTtcblxuICAgIC8vIFNQUlxuICAgIGNvbnN0IHNwclBjdCA9IE1hdGgucm91bmQobS5zcHJMZXZlbCk7XG4gICAgaWYgKHAuc3ByQWN0aXZlUXVhcnRlcnMgPiAwKSB7XG4gICAgICB0aGlzLmJ0blNwclJlbGVhc2UudGV4dENvbnRlbnQgPSBgT1BFTiAoJHtwLnNwckFjdGl2ZVF1YXJ0ZXJzfVEpYDtcbiAgICAgIHRoaXMuYnRuU3ByUmVsZWFzZS5jbGFzc0xpc3QuYWRkKCdyZWxlYXNpbmcnKTtcbiAgICAgIHRoaXMuYnRuU3ByUmVsZWFzZS5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLnNwclN1Yi50ZXh0Q29udGVudCA9IGBSZWxlYXNpbmcgZW1lcmdlbmN5IG9pbCBcdTAwQjcgJHtzcHJQY3R9JSBsZWZ0YDtcbiAgICB9IGVsc2UgaWYgKHNwclBjdCA8IDI1KSB7XG4gICAgICB0aGlzLmJ0blNwclJlbGVhc2UudGV4dENvbnRlbnQgPSAnTE9XIFRBTksnO1xuICAgICAgdGhpcy5idG5TcHJSZWxlYXNlLmNsYXNzTGlzdC5yZW1vdmUoJ3JlbGVhc2luZycpO1xuICAgICAgdGhpcy5idG5TcHJSZWxlYXNlLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3ByU3ViLnRleHRDb250ZW50ID0gYFN0b2NrcGlsZSAke3NwclBjdH0lIFx1MDBCNyBSZWZpbGxzIHdoZW4gY3J1ZGUgY2FsbXNgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0blNwclJlbGVhc2UudGV4dENvbnRlbnQgPSAnUkVMRUFTRSc7XG4gICAgICB0aGlzLmJ0blNwclJlbGVhc2UuY2xhc3NMaXN0LnJlbW92ZSgncmVsZWFzaW5nJyk7XG4gICAgICB0aGlzLmJ0blNwclJlbGVhc2UuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3ByU3ViLnRleHRDb250ZW50ID0gYFN0b2NrcGlsZSAke3NwclBjdH0lIFx1MDBCNyBCbHVudHMgc2hvY2tzIDNRYDtcbiAgICB9XG5cbiAgICAvLyBBdXRvLVBsYXkgYnV0dG9uXG4gICAgdGhpcy5idG5BdXRvUGxheS50ZXh0Q29udGVudCA9IHRoaXMuYXV0b1BsYXkgPyAnUEFVU0UgQVVUTycgOiAnQVVUTyBQTEFZJztcbiAgICB0aGlzLmJ0bkF1dG9QbGF5LmNsYXNzTGlzdC50b2dnbGUoJ3BsYXlpbmcnLCB0aGlzLmF1dG9QbGF5KTtcbiAgICB0aGlzLmJ0bkF1dG9QbGF5LnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKHRoaXMuYXV0b1BsYXkpKTtcblxuICAgIC8vIE11dGUgbGFiZWxcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdTRlggT0ZGJyA6ICdTRlggT04nO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgdGhpcy5lbGFwc2VkU2VjICs9IGR0O1xuXG4gICAgLy8gU2Nyb2xsIHRlbGV0eXBlIGhlYWRsaW5lIHNtb290aGx5XG4gICAgY29uc3Qgd2luVyA9IHRoaXMudGlja2VyV2luZG93RWwuY2xpZW50V2lkdGggfHwgNDAwO1xuICAgIGNvbnN0IHRleHRXID0gdGhpcy50aWNrZXJUZXh0RWwuc2Nyb2xsV2lkdGggfHwgNjAwO1xuICAgIHRoaXMudGlja2VyT2Zmc2V0IC09IGR0ICogNjg7XG4gICAgaWYgKHRoaXMudGlja2VyT2Zmc2V0IDwgLXRleHRXIC0gMzIpIHtcbiAgICAgIHRoaXMudGlja2VyT2Zmc2V0ID0gd2luVyArIDI0O1xuICAgIH1cbiAgICB0aGlzLnRpY2tlclRyYWNrRWwuc3R5bGUudHJhbnNmb3JtID0gYHRyYW5zbGF0ZTNkKCR7TWF0aC5yb3VuZCh0aGlzLnRpY2tlck9mZnNldCl9cHgsIDAsIDApYDtcblxuICAgIC8vIFN1YnRsZSBtZWNoYW5pY2FsIHRlbGV0eXBlIGNsYWNrcyB3aGlsZSBoZWFkbGluZSBpcyBhY3RpdmVseSBzY3JvbGxpbmcgaW4gcGxheWluZyBtb2RlXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy50aWNrZXJPZmZzZXQgPiAtdGV4dFcgJiYgdGhpcy50aWNrZXJPZmZzZXQgPCB3aW5XKSB7XG4gICAgICB0aGlzLnRpY2tlckNsYWNrQWNjdW0gKz0gZHQ7XG4gICAgICBpZiAodGhpcy50aWNrZXJDbGFja0FjY3VtID49IDAuMTYpIHtcbiAgICAgICAgdGhpcy50aWNrZXJDbGFja0FjY3VtID0gMDtcbiAgICAgICAgaWYgKHRoaXMuc2ltLmlzU2hvY2tBY3RpdmUgfHwgdGhpcy50aWNrZXJPZmZzZXQgPiB3aW5XICogMC4xNSkge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVRlbGV0eXBlQ2xhY2soKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEF1dG8tYWR2YW5jZSBxdWFydGVycyB3aGVuIEF1dG8tUGxheSBpcyBhY3RpdmVcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLmF1dG9QbGF5KSB7XG4gICAgICB0aGlzLmF1dG9UaW1lciArPSBkdDtcbiAgICAgIGlmICh0aGlzLmF1dG9UaW1lciA+PSBBVVRPX0FEVkFOQ0VfU0VDKSB7XG4gICAgICAgIHRoaXMuYXV0b1RpbWVyIC09IEFVVE9fQURWQU5DRV9TRUM7XG4gICAgICAgIHRoaXMubmV4dFF1YXJ0ZXIodHJ1ZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXJlci5yZW5kZXIoXG4gICAgICB0aGlzLnNpbS5oaXN0b3J5LFxuICAgICAgZHQsXG4gICAgICB0aGlzLmVsYXBzZWRTZWMsXG4gICAgICB0aGlzLnNpbS5pc1Nob2NrQWN0aXZlLFxuICAgICAgdGhpcy5zaW0ucG9saWN5LnNwckFjdGl2ZVF1YXJ0ZXJzID4gMFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0TG9vcCgpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RSYWZNcyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIGNvbnN0IHRpY2sgPSAobm93TXM6IG51bWJlcikgPT4ge1xuICAgICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIE1hdGgubWF4KDAuMDAxLCAobm93TXMgLSB0aGlzLmxhc3RSYWZNcykgLyAxMDAwKSk7XG4gICAgICB0aGlzLmxhc3RSYWZNcyA9IG5vd01zO1xuICAgICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICB0aGlzLnJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgIH07XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgfVxuXG4gIHByaXZhdGUgZXhwb3NlR2FtZUhhbmRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBhcHAgPSB0aGlzO1xuICAgIGNvbnN0IGhhbmRsZTogR2FtZUhhbmRsZSA9IHtcbiAgICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgICAgY29uc3QgbSA9IGFwcC5zaW0ubWV0cmljcztcbiAgICAgICAgY29uc3QgcCA9IGFwcC5zaW0ucG9saWN5O1xuICAgICAgICBjb25zdCBxSW5mbyA9IGZvcm1hdFF1YXJ0ZXIobS5xdWFydGVySW5kZXgpO1xuICAgICAgICBjb25zdCBsaXZlU2NvcmUgPSBhcHAuc2ltLnJlcG9ydFxuICAgICAgICAgID8gYXBwLnNpbS5yZXBvcnQuc2NvcmVcbiAgICAgICAgICA6IE1hdGgubWF4KDAsIE1hdGgucm91bmQoMTAwMCAtIE1hdGgubWF4KDAsIG0ubWlzZXJ5SW5kZXggLSA5KSAqIDM1IC0gbS5nYXNMaW5lcyAqIDIpKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBzY3JlZW46IGFwcC5zY3JlZW4sXG4gICAgICAgICAgc2NvcmU6IGxpdmVTY29yZSxcbiAgICAgICAgICBsaXZlczogTWF0aC5tYXgoMCwgMiAtIE1hdGgubWF4KG0uaGlnaE1pc2VyeVN0cmVhaywgbS5oaWdoTGluZXNTdHJlYWspKSxcbiAgICAgICAgICBxdWFydGVySW5kZXg6IG0ucXVhcnRlckluZGV4LFxuICAgICAgICAgIHF1YXJ0ZXJMYWJlbDogcUluZm8ubGFiZWwsXG4gICAgICAgICAgaW5mbGF0aW9uOiBtLmluZmxhdGlvbixcbiAgICAgICAgICB1bmVtcGxveW1lbnQ6IG0udW5lbXBsb3ltZW50LFxuICAgICAgICAgIG1pc2VyeUluZGV4OiBtLm1pc2VyeUluZGV4LFxuICAgICAgICAgIGdhc0xpbmVzOiBtLmdhc0xpbmVzLFxuICAgICAgICAgIG9pbFByaWNlOiBtLm9pbFByaWNlLFxuICAgICAgICAgIHNwckxldmVsOiBNYXRoLnJvdW5kKG0uc3ByTGV2ZWwpLFxuICAgICAgICAgIG9pbERlbWFuZDogbS5vaWxEZW1hbmQsXG4gICAgICAgICAgZmVkUmF0ZTogcC5mZWRSYXRlLFxuICAgICAgICAgIHByaWNlQ29udHJvbHM6IHAucHJpY2VDb250cm9scyxcbiAgICAgICAgICBjYWZlTGV2ZWw6IHAuY2FmZUxldmVsLFxuICAgICAgICAgIGF1dG9QbGF5OiBhcHAuYXV0b1BsYXksXG4gICAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgICB4OiBtLnF1YXJ0ZXJJbmRleCxcbiAgICAgICAgICAgIHk6IG0uaW5mbGF0aW9uLFxuICAgICAgICAgICAgZmVkUmF0ZTogcC5mZWRSYXRlLFxuICAgICAgICAgICAgcHJpY2VDb250cm9sczogcC5wcmljZUNvbnRyb2xzLFxuICAgICAgICAgICAgY2FmZUxldmVsOiBwLmNhZmVMZXZlbCxcbiAgICAgICAgICB9LFxuICAgICAgICB9O1xuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgYXBwLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHBhdXNlKCkge1xuICAgICAgICBhcHAucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICByZXN1bWUoKSB7XG4gICAgICAgIGFwcC5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBzdGFydEdhbWUoKSB7XG4gICAgICAgIGFwcC5zdGFydEdhbWUoKTtcbiAgICAgIH0sXG4gICAgICBuZXh0UXVhcnRlcigpIHtcbiAgICAgICAgYXBwLm5leHRRdWFydGVyKGZhbHNlKTtcbiAgICAgIH0sXG4gICAgICBzZXRGZWRSYXRlKHJhdGU6IG51bWJlcikge1xuICAgICAgICBhcHAuc2V0RmVkUmF0ZShyYXRlLCBmYWxzZSk7XG4gICAgICB9LFxuICAgICAgc2V0UHJpY2VDb250cm9scyhlbmFibGVkOiBib29sZWFuKSB7XG4gICAgICAgIGFwcC5zZXRQcmljZUNvbnRyb2xzKGVuYWJsZWQsIGZhbHNlKTtcbiAgICAgIH0sXG4gICAgICBzZXRDYWZlTGV2ZWwobGV2ZWw6IENhZmVMZXZlbCkge1xuICAgICAgICBhcHAuc2V0Q2FmZUxldmVsKGxldmVsLCBmYWxzZSk7XG4gICAgICB9LFxuICAgICAgcmVsZWFzZVNwcigpIHtcbiAgICAgICAgcmV0dXJuIGFwcC5yZWxlYXNlU3ByKGZhbHNlKTtcbiAgICAgIH0sXG4gICAgICByZXNldCgpIHtcbiAgICAgICAgYXBwLnJlc2V0R2FtZSgpO1xuICAgICAgfSxcbiAgICB9O1xuICAgIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xuICB9XG59XG5cbm5ldyBTdGFnZmxhdGlvbkRlc2tBcHAoKTtcbiJdLAogICJtYXBwaW5ncyI6ICI7O0FBNERBLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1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
