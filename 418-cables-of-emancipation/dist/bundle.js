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
  var WarRoomAudio = class {
    manager;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.65,
        muteStorageKey: "cables_emancipation_muted",
        defaultSfxMinGapMs: 40
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmLoaded) {
        this.bgmLoaded = true;
        void this.manager.load({ bgm: "assets/audio/bgm_war_room.mp3" }).then((res) => {
          if (res.loaded.includes("bgm") && !this.bgmStarted) {
            this.bgmStarted = true;
            this.manager.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
          }
        }).catch(() => {
        });
      } else if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    getCtx() {
      if (this.manager.isMuted()) return null;
      this.manager.unlock();
      const ctx = this.manager.context;
      const out = this.manager.sfxGain;
      if (!ctx || !out) return null;
      return { ctx, out };
    }
    /** Crisp parchment paper rustle when opening a dispatch */
    playParchment() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const dur = 0.16;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin(i / data.length * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.45;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(950, now + dur);
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      src.start(now);
      src.stop(now + dur);
    }
    /** Brass telegraph key Morse pulse when inspecting a diplomatic cable */
    playTelegraph() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const pattern = [0, 0.065, 0.13];
      for (const offset of pattern) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(840, now + offset);
        gain.gain.setValueAtTime(1e-3, now + offset);
        gain.gain.linearRampToValueAtTime(0.18, now + offset + 6e-3);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + offset + 0.045);
        osc.connect(gain);
        gain.connect(out);
        osc.start(now + offset);
        osc.stop(now + offset + 0.05);
      }
    }
    /** Tactile heavy wax seal stamp thud when committing a policy */
    playStamp() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      gain.gain.setValueAtTime(0.42, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.16);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.17);
      const click = ctx.createOscillator();
      const clickGain = ctx.createGain();
      click.type = "square";
      click.frequency.setValueAtTime(420, now);
      click.frequency.exponentialRampToValueAtTime(120, now + 0.03);
      clickGain.gain.setValueAtTime(0.12, now);
      clickGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.035);
      click.connect(clickGain);
      clickGain.connect(out);
      click.start(now);
      click.stop(now + 0.04);
    }
    /** Crisis alert brass bell / warning chime */
    playAlert() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const freqs = [330, 311.13];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now + idx * 0.14);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 900;
        gain.gain.setValueAtTime(1e-3, now + idx * 0.14);
        gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + idx * 0.14 + 0.32);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(out);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.34);
      });
    }
    /** Resonant brass chord for Emancipation Proclamation or Victory */
    playFanfare() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const notes = [261.63, 329.63, 392, 523.25];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        filter.type = "lowpass";
        filter.frequency.value = 1400;
        gain.gain.setValueAtTime(1e-3, now + i * 0.055);
        gain.gain.linearRampToValueAtTime(0.14, now + i * 0.055 + 0.06);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.055 + 0.9);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(out);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.95);
      });
    }
  };

  // src/events.ts
  var CAMPAIGN_TURNS = [
    {
      index: 0,
      date: "MAY 1861",
      shortYear: "1861",
      phaseTitle: "Fort Monroe Contraband",
      dispatches: [
        {
          id: "t1_contraband",
          kind: "parchment",
          origin: "fort_monroe",
          originLabel: "Fort Monroe, VA",
          sender: "Department of Virginia Command",
          date: "May 24, 1861",
          title: "Freedom Seekers at Fort Monroe",
          teaser: "Self-emancipated men reach Union lines; a Confederate officer demands their return.",
          body: "Three enslaved men forced to build Confederate earthworks have escaped to Fort Monroe seeking sanctuary. A Confederate agent arrives under flag of truce citing the Fugitive Slave Act. Hundreds more freedom seekers are gathering near the perimeter.",
          advisorNote: 'Cabinet Counsel: Declaring them "Contraband of War" turns Confederate legal claims against them without formally overturning border-state law.',
          choices: [
            {
              id: "declare_contraband",
              label: 'Declare Them "Contraband of War"',
              description: "Refuse return, shelter freedom seekers, and employ them in Union logistics.",
              tags: ["Cabinet +8", "Border -6", "USCT +4,000"],
              effects: { cabinet: 8, borderCoalition: -6, usct: 4e3 },
              enablesUsctGrowth: 2500,
              outcomeTitle: "Contraband Doctrine Established",
              outcomeText: "Fort Monroe becomes a beacon of liberty. Thousands of freedom seekers weaken Confederate labor and bolster Union camps.",
              logSummary: 'Established "Contraband of War" sanctuary at Fort Monroe.'
            },
            {
              id: "quiet_sanctuary",
              label: "Grant Quiet Field Discretion",
              description: "Avoid a formal ruling while allowing commanders to keep escaped laborers.",
              tags: ["Cabinet +3", "Border -2", "USCT +1,500"],
              effects: { cabinet: 3, borderCoalition: -2, usct: 1500 },
              enablesUsctGrowth: 1e3,
              outcomeTitle: "Quiet Field Accommodation",
              outcomeText: "Border-state nerves remain steady, though inconsistent camp orders leave freedom seekers in legal limbo.",
              logSummary: "Permitted informal field sanctuary for freedom seekers."
            },
            {
              id: "return_fugitives",
              label: "Enforce Strict Fugitive Return",
              description: "Order commanders to honor prewar property statutes to reassure loyal slaveholders.",
              tags: ["Border +10", "Cabinet -10", "Euro Risk +5"],
              effects: { borderCoalition: 10, cabinet: -10, euroRisk: 5 },
              outcomeTitle: "Abolitionist Outrage in Congress",
              outcomeText: "Border governors applaud your restraint, but Northern newspapers and anti-slavery Britons recoil at Union enforcement of bondage.",
              logSummary: "Enforced Fugitive Slave returns to soothe Border States."
            }
          ]
        }
      ]
    },
    {
      index: 1,
      date: "NOV 1861",
      shortYear: "1861",
      phaseTitle: "Trent Affair & Border Pact",
      dispatches: [
        {
          id: "t2_trent",
          kind: "cable",
          origin: "london",
          originLabel: "London, Britain",
          sender: "Transatlantic Diplomatic Cable",
          date: "November 29, 1861",
          title: "The Trent Affair & Blockade Friction",
          teaser: "Union naval officers seized Confederate envoys from a British mail steamer; London threatens war.",
          body: "The British Foreign Office has dispatched troops to Canada and demands the immediate release of two Confederate commissioners pulled off the RMS Trent. War with Britain would shatter the Union naval blockade overnight.",
          advisorNote: 'State Department: "One war at a time." Backing down stings Northern pride, yet prevents immediate British intervention.',
          choices: [
            {
              id: "release_envoys",
              label: "Release Envoys & Cite Maritime Neutrality",
              description: "Disavow the unauthorized seizure and de-escalate with London.",
              tags: ["Euro Risk -16", "Cabinet -5", "Treasury +4"],
              effects: { euroRisk: -16, cabinet: -5, treasury: 4 },
              outcomeTitle: "Atlantic Crisis Defused",
              outcomeText: "London stands down its war preparations. The Union blockade holds firm, and Atlantic credit markets steady.",
              logSummary: "Defused the Trent Affair by releasing Confederate envoys."
            },
            {
              id: "stall_arbitration",
              label: "Demand Drawn-Out Maritime Arbitration",
              description: "Hold the envoys while proposing a joint legal commission.",
              tags: ["Euro Risk +12", "Cabinet +4", "Treasury -6"],
              effects: { euroRisk: 12, cabinet: 4, treasury: -6 },
              outcomeTitle: "Royal Navy Mobilizes",
              outcomeText: "British warships escort blockade runners into Nassau; London edges dangerously close to formal recognition.",
              logSummary: "Stalled over the Trent Affair, raising British war tensions."
            }
          ]
        },
        {
          id: "t2_border_pact",
          kind: "parchment",
          origin: "border_states",
          originLabel: "Louisville & Baltimore",
          sender: "Border-State Legislative Caucus",
          date: "December 4, 1861",
          title: "Border-State Coalition Demand",
          teaser: "Maryland, Kentucky, and Missouri governors warn against premature emancipation orders.",
          body: "Loyalists in Kentucky and Missouri hold fragile majorities. They control the Ohio River and encircle Washington itself. Their delegations demand a clear pledge before winter appropriations.",
          advisorNote: "Political Desk: If Border-State Coalition drops below 35%, political fracture will destabilize the entire Cabinet.",
          choices: [
            {
              id: "compensated_talks",
              label: "Propose Gradual Compensated Emancipation",
              description: "Offer federal treasury bonds to border states that adopt gradual abolition.",
              tags: ["Border +8", "Treasury -8", "Cabinet +5"],
              effects: { borderCoalition: 8, treasury: -8, cabinet: 5 },
              outcomeTitle: "Coalition Bridges Strengthened",
              outcomeText: "Border moderates welcome the respectful federal offer, buying precious time for Union arms to advance.",
              logSummary: "Offered compensated gradual emancipation to Border States."
            },
            {
              id: "union_only_pledge",
              label: "Pledge Strict War for Union Alone",
              description: "Reassure border legislatures that federal arms will not touch domestic institutions.",
              tags: ["Border +14", "Cabinet -6", "Euro Risk +6"],
              effects: { borderCoalition: 14, cabinet: -6, euroRisk: 6 },
              outcomeTitle: "Border States Steadied",
              outcomeText: "Kentucky and Maryland remain firmly in the Union fold, though European observers see no moral reason to oppose Southern independence.",
              logSummary: "Pledged a Union-only war to secure Border-State loyalty."
            },
            {
              id: "martial_crackdown",
              label: "Enforce Federal Martial Authority",
              description: "Arrest secessionist legislators and bypass state governors.",
              tags: ["Border -12", "Cabinet +4", "Treasury -4"],
              effects: { borderCoalition: -12, cabinet: 4, treasury: -4 },
              outcomeTitle: "Bitter Border Resentment",
              outcomeText: "Rail lines to Washington stay open, but local resentment deepens across Maryland and Missouri.",
              logSummary: "Used martial law to hold Border-State rail corridors."
            }
          ]
        }
      ]
    },
    {
      index: 2,
      date: "APR 1862",
      shortYear: "1862",
      phaseTitle: "War Bonds & Cotton Famine",
      dispatches: [
        {
          id: "t3_bonds",
          kind: "parchment",
          origin: "new_york",
          originLabel: "New York Financial Desk",
          sender: "Treasury Department",
          date: "April 12, 1862",
          title: "War Bond Crunch & Revenue Dispute",
          teaser: "Mounting armies drain specie reserves while northern banks balk at low-interest notes.",
          body: "Funding a continental army and coastal blockade costs two million dollars a day. New York financiers warn of a war bond crunch unless Congress passes bold currency and tax reforms.",
          advisorNote: "Treasury Desk: Keeping War Treasury above 25% prevents emergency supply halts and credit panics.",
          choices: [
            {
              id: "greenbacks_bonds",
              label: "Issue Greenbacks & Popular 5-20 War Bonds",
              description: "Create legal-tender currency and sell bonds directly to citizens.",
              tags: ["Treasury +20", "Cabinet +4", "Border -2"],
              effects: { treasury: 20, cabinet: 4, borderCoalition: -2 },
              outcomeTitle: "Citizens Rally to War Bonds",
              outcomeText: "Small investors across the North purchase war bonds, stabilizing Union logistics and army payrolls.",
              logSummary: "Launched Legal Tender Greenbacks and popular War Bonds."
            },
            {
              id: "heavy_excise",
              label: "Enact Steep Wartime Taxes & Tariffs",
              description: "Tax incomes, manufactures, and imports to fund the war in hard coin.",
              tags: ["Treasury +16", "Cabinet -7", "Euro Risk +5"],
              effects: { treasury: 16, cabinet: -7, euroRisk: 5 },
              outcomeTitle: "Tax Disputes Flare",
              outcomeText: "Treasury coffers refill, though European merchants bristle at higher tariffs and northern taxpayers grumble.",
              logSummary: "Imposed steep wartime taxes and protective tariffs."
            }
          ]
        },
        {
          id: "t3_cotton",
          kind: "cable",
          origin: "paris",
          originLabel: "Paris & London",
          sender: "European Envoy Cable",
          date: "May 3, 1862",
          title: "Cotton Embargo & Mill Unrest",
          teaser: "Confederate cotton embargoes idle textile mills in Lancashire and Lyon; France urges joint mediation.",
          body: "The French Imperial Ministry proposes joint Franco-British mediation to break the Union blockade and restore Southern cotton shipments. London hesitates\u2014watching closely whether the Union can win on the battlefield.",
          advisorNote: "Diplomatic Desk: Economic pressure alone fuels European intervention until the Union gives Europe a decisive moral and military reason to stay out.",
          choices: [
            {
              id: "grain_diplomacy",
              label: "Expedite Northern Grain Exports & Envoys",
              description: "Leverage Britain\u2019s dependence on Midwestern wheat to counter King Cotton.",
              tags: ["Euro Risk -10", "Treasury -9"],
              effects: { euroRisk: -10, treasury: -9 },
              outcomeTitle: "King Corn Counters King Cotton",
              outcomeText: "Subsidized grain shipments remind London that war with the Union would starve British cities.",
              logSummary: "Used Midwestern grain diplomacy to counter Confederate cotton."
            },
            {
              id: "tighten_blockade",
              label: "Expand Naval Blockade & Seize Runners",
              description: "Deploy additional gunboats off Charleston and Savannah.",
              tags: ["Euro Risk +8", "Treasury -5", "Cabinet +6"],
              effects: { euroRisk: 8, treasury: -5, cabinet: 6 },
              outcomeTitle: "Blockade Strangles Rebel Trade",
              outcomeText: "Confederate customs revenues plunge, though neutral British shippers file furious diplomatic protests.",
              logSummary: "Tightened the Southern blockade despite European friction."
            }
          ]
        }
      ]
    },
    {
      index: 3,
      date: "JUL 1862",
      shortYear: "1862",
      phaseTitle: "Confiscation & Draft Cabinet",
      dispatches: [
        {
          id: "t4_confiscation",
          kind: "parchment",
          origin: "washington",
          originLabel: "Washington, D.C.",
          sender: "Joint Cabinet Session",
          date: "July 22, 1862",
          title: "The Secret Emancipation Draft",
          teaser: "After the Second Confiscation Act, the Cabinet debates when to proclaim emancipation.",
          body: 'Union offensives in Virginia have stalled, and European recognition risk is climbing. Inside the Cabinet room, a draft Emancipation Proclamation lies on the table. The Secretary of State warns: issuing it amid military retreat will look like "our last shriek on the retreat."',
          advisorNote: "Strategic Warning: Issuing Emancipation BEFORE a major battlefield victory triggers severe border-state backlash and weak European deterrence. Waiting for a victory makes it decisive.",
          choices: [
            {
              id: "hold_for_victory",
              label: "Hold the Proclamation Until a Battlefield Victory",
              description: "Approve the draft privately, expand contraband labor, and await military momentum.",
              tags: ["Cabinet +6", "Border +4", "USCT +4,000"],
              effects: { cabinet: 6, borderCoalition: 4, usct: 4e3 },
              outcomeTitle: "Cabinet Awaits the Turning Point",
              outcomeText: "The draft is locked in the Cabinet desk. Every dispatch from Maryland and Virginia is now watched with urgent anticipation.",
              logSummary: "Drafted Emancipation privately and waited for a battlefield victory."
            },
            {
              id: "issue_prematurely",
              label: "Issue the Proclamation Immediately (No Victory Yet)",
              description: "Proclaim abolition now despite recent Union setbacks on the Peninsula.",
              tags: ["Border -24", "Cabinet -12", "Euro Risk -8", "USCT +14,000"],
              effects: { borderCoalition: -24, cabinet: -12, euroRisk: -8, usct: 14e3 },
              issuesEmancipation: "full",
              enablesUsctGrowth: 1e4,
              outcomeTitle: "Premature Proclamation Backlash!",
              outcomeText: "Issued during retreat, the decree sparks fierce border-state political fracture and skeptics in London dismiss it as a desperate gesture.",
              logSummary: "Issued Emancipation prematurely before a battlefield victory."
            }
          ]
        }
      ]
    },
    {
      index: 4,
      date: "SEP 1862",
      shortYear: "1862",
      phaseTitle: "Battle of Antietam",
      dispatches: [
        {
          id: "t5_antietam",
          kind: "parchment",
          origin: "antietam",
          originLabel: "Antietam Creek, MD",
          sender: "Army of the Potomac Telegraph",
          date: "September 18, 1862",
          title: "Turning Point at Antietam Creek",
          teaser: "Union forces halt the Confederate invasion of Maryland! The strategic window has opened.",
          body: "After the bloodiest single day in American warfare, Confederate armies have withdrawn south across the Potomac. Maryland is saved, and London\u2019s Cabinet\u2014which was days away from debating Confederate recognition\u2014has paused.",
          advisorNote: "Historic Moment: Antietam supplies the exact military victory needed to issue the Preliminary Emancipation Proclamation from a position of strength!",
          choices: [
            {
              id: "preliminary_proclamation",
              label: "Seize Victory: Issue Preliminary Proclamation",
              description: "Announce that enslaved people in rebellious states will be free on Jan 1, 1863.",
              tags: ["Victory Momentum", "Euro Risk -22", "Cabinet +10", "Border -7"],
              effects: { euroRisk: -22, cabinet: 10, borderCoalition: -7, usct: 12e3 },
              setsVictoryMomentum: true,
              outcomeTitle: "Victory Transforms the War!",
              outcomeText: "Issued on the heels of Antietam, the Preliminary Proclamation stuns European capitals\u2014making intervention politically toxic in anti-slavery Britain.",
              logSummary: "Leveraged Antietam victory to issue the Preliminary Proclamation."
            },
            {
              id: "military_only_antietam",
              label: "Claim Military Victory Only & Delay Policy",
              description: "Celebrate the defense of Maryland without tying the war to emancipation yet.",
              tags: ["Victory Momentum", "Border +8", "Euro Risk -6", "Cabinet -4"],
              effects: { borderCoalition: 8, euroRisk: -6, cabinet: -4 },
              setsVictoryMomentum: true,
              outcomeTitle: "A Cautious Victory",
              outcomeText: "Border governors breathe easier, and Victory Momentum is secured, though European interventionists still lobby London and Paris.",
              logSummary: "Held the field at Antietam while deferring emancipation."
            }
          ]
        }
      ]
    },
    {
      index: 5,
      date: "JAN 1863",
      shortYear: "1863",
      phaseTitle: "Emancipation & USCT",
      dispatches: [
        {
          id: "t6_emancipation",
          kind: "parchment",
          origin: "washington",
          originLabel: "Executive Mansion, D.C.",
          sender: "War & State Departments",
          date: "January 1, 1863",
          title: "The Emancipation Proclamation",
          teaser: "The final decree awaits the Cabinet seal\u2014and authorizes armed Black regiments in Union service.",
          body: "The New Year dawns. Signing the full Emancipation Proclamation commits the United States to abolition in all rebellious territory and formally opens the U.S. Army and Navy to African American soldiers (United States Colored Troops).",
          advisorNote: "Cabinet Counsel: With Antietam\u2019s momentum behind you, the full Proclamation decisively deters Britain and France while unlocking mass USCT enlistment.",
          choices: [
            {
              id: "sign_full_emancipation",
              label: "Sign Full Proclamation & Authorize USCT",
              description: "Declare freedom in rebel states and launch full-scale USCT regiment recruitment.",
              tags: ["Euro Risk -26", "USCT +45,000", "Cabinet +12", "Border -6"],
              effects: { euroRisk: -26, usct: 45e3, cabinet: 12, borderCoalition: -6 },
              issuesEmancipation: "full",
              enablesUsctGrowth: 28e3,
              outcomeTitle: "A New Birth of Freedom",
              outcomeText: "Telegraph lines blaze across the North and Atlantic. Britain and France recoil from backing a pro-slavery Confederacy, and thousands of Black volunteers answer the call to arms.",
              logSummary: "Signed the Emancipation Proclamation and launched USCT recruitment."
            },
            {
              id: "sign_narrow_order",
              label: "Issue Limited Labor-Only Decree",
              description: "Free rebel contraband in occupied zones without arming Black regiments.",
              tags: ["Euro Risk -10", "USCT +10,000", "Border +4", "Cabinet -8"],
              effects: { euroRisk: -10, usct: 1e4, borderCoalition: 4, cabinet: -8 },
              issuesEmancipation: "narrow",
              enablesUsctGrowth: 8e3,
              outcomeTitle: "Half-Measure Draws Criticism",
              outcomeText: "Frontline commanders sorely miss the manpower of armed USCT regiments, while European abolitionists question Union resolve.",
              logSummary: "Issued a limited emancipation decree without armed USCT regiments."
            }
          ]
        },
        {
          id: "t6_manchester",
          kind: "cable",
          origin: "london",
          originLabel: "Manchester & London",
          sender: "British Workingmen\u2019s Petition",
          date: "January 19, 1863",
          title: "Textile Workers Back Abolition",
          teaser: "Despite the cotton famine, Lancashire mill workers rally in favor of Union emancipation.",
          body: "Thousands of unemployed British cotton workers in Manchester have sent a public address endorsing emancipation and urging Parliament never to recognize the Confederacy.",
          advisorNote: "Diplomatic Desk: Amplifying this public bond locks British public opinion firmly against intervention.",
          choices: [
            {
              id: "reply_manchester",
              label: "Publish Presidential Letter & Relief Ship",
              description: "Honor the workers publicly and send flour relief across the Atlantic.",
              tags: ["Euro Risk -12", "Treasury -6", "Cabinet +6"],
              effects: { euroRisk: -12, treasury: -6, cabinet: 6 },
              outcomeTitle: "British Public Opinion Cemented",
              outcomeText: "Pro-Confederate lobbies in Parliament lose ground as British newspapers print your tribute to the Manchester workers.",
              logSummary: "Answered Manchester textile workers, cementing British anti-intervention sentiment."
            },
            {
              id: "quiet_acknowledgment",
              label: "Send Formal Diplomatic Acknowledgment",
              description: "Preserve treasury funds with a courteous embassy note.",
              tags: ["Euro Risk -5", "Treasury +2"],
              effects: { euroRisk: -5, treasury: 2 },
              outcomeTitle: "Quiet Diplomatic Goodwill",
              outcomeText: "British sympathy grows modestly while the Treasury conserves funds for spring campaigns.",
              logSummary: "Acknowledged British abolitionist petitions through embassy channels."
            }
          ]
        }
      ]
    },
    {
      index: 6,
      date: "JUL 1863",
      shortYear: "1863",
      phaseTitle: "Draft Riots & USCT Valor",
      dispatches: [
        {
          id: "t7_draft_riots",
          kind: "crisis",
          origin: "new_york",
          originLabel: "New York City, NY",
          sender: "Emergency Militia Telegraph",
          date: "July 14, 1863",
          title: "New York Draft Riots Erupt",
          teaser: "Anti-conscription mobs attack draft offices and Black neighborhoods; city authorities plead for troops.",
          body: "Resentment over the Enrollment Act and the $300 commutation fee has exploded into four days of violent unrest in New York City. Telegraph wires are cut and federal armories are threatened.",
          advisorNote: "War Department: Redirecting frontline militia units restores order swiftly, but strains campaign readiness and Treasury.",
          choices: [
            {
              id: "redirect_militia",
              label: "Redirect Veteran Regiments from the Frontline",
              description: "Dispatch disciplined Union regiments to restore order and protect civilians.",
              tags: ["Cabinet +6", "Treasury -10", "Border +3"],
              effects: { cabinet: 6, treasury: -10, borderCoalition: 3 },
              outcomeTitle: "Order Restored in New York",
              outcomeText: "Veteran regiments suppress the riots and guard threatened neighborhoods, though the temporary frontline diversion delays pursuit in Virginia.",
              logSummary: "Redirected frontline regiments to quell the New York Draft Riots."
            },
            {
              id: "municipal_compromise",
              label: "Fund City Relief Bonds & Pause Draft Quotas",
              description: "Avoid pulling frontline troops by funding local bounties and delaying conscription.",
              tags: ["Treasury -14", "Cabinet -6", "USCT -5,000"],
              effects: { treasury: -14, cabinet: -6, usct: -5e3 },
              outcomeTitle: "Costly Political Truce",
              outcomeText: "Rioting subsides after city councilors issue relief bonds, but the pause emboldens anti-war critics.",
              logSummary: "Paused draft quotas and issued relief bonds during the Draft Riots."
            }
          ]
        },
        {
          id: "t7_usct_valor",
          kind: "parchment",
          origin: "charleston",
          originLabel: "Charleston Approaches",
          sender: "Bureau of Colored Troops",
          date: "July 28, 1863",
          title: "Valor at Fort Wagner & Equal Pay",
          teaser: "Black regiments earn nationwide acclaim in battle, yet still receive lower pay than white troops.",
          body: "After heroic assaults at Port Hudson, Milliken\u2019s Bend, and Battery Wagner, African American regiments are protesting unequal pay ($10 minus clothing vs. $13 for white privates). Enlistment bureaus await your backing.",
          advisorNote: "War Desk: Championing equal pay and expanding recruitment bureaus surges USCT enlistment toward 200,000 soldiers.",
          choices: [
            {
              id: "champion_equal_pay",
              label: "Back Equal Pay & Expand USCT Bureaus",
              description: "Push Congress for equal soldier pay and open recruitment across Border States.",
              tags: ["USCT +42,000", "Cabinet +8", "Treasury -9", "Border -4"],
              effects: { usct: 42e3, cabinet: 8, treasury: -9, borderCoalition: -4 },
              enablesUsctGrowth: 15e3,
              outcomeTitle: "USCT Enlistment Surges!",
              outcomeText: "Tens of thousands of free Black men and former freedom seekers enlist, filling critical frontline ranks across every theater.",
              logSummary: "Championed equal pay and expanded USCT recruitment bureaus."
            },
            {
              id: "defer_pay_bill",
              label: "Defer Pay Reform to Conserve Treasury",
              description: "Keep current pay scales while praising USCT bravery in dispatches.",
              tags: ["USCT +14,000", "Treasury +5", "Cabinet -6"],
              effects: { usct: 14e3, treasury: 5, cabinet: -6 },
              outcomeTitle: "Morale Strained in USCT Camps",
              outcomeText: "Regiments continue to serve with courage, though unequal pay dampens recruitment momentum.",
              logSummary: "Deferred USCT equal pay reform to conserve wartime funds."
            }
          ]
        }
      ]
    },
    {
      index: 7,
      date: "NOV 1863",
      shortYear: "1863",
      phaseTitle: "Ironclad Diplomacy",
      dispatches: [
        {
          id: "t8_laird_rams",
          kind: "cable",
          origin: "london",
          originLabel: "Liverpool & Paris",
          sender: "U.S. Legation in London",
          date: "November 8, 1863",
          title: "The Laird Ironclad Rams Crisis",
          teaser: "British shipyards near completion of armored rams ordered secretly for the Confederacy.",
          body: "Two powerful ironclad warships built in Birkenhead could break the Union blockade if allowed to sail. Meanwhile, French officials in Paris still await any sign of British backing to recognize Richmond.",
          advisorNote: "State Department: Delivering a firm neutrality ultimatum\u2014backed by Emancipation and Gettysburg/Vicksburg victories\u2014can force London to detain the ships.",
          choices: [
            {
              id: "firm_ultimatum",
              label: 'Deliver Firm Ultimatum: "It Would Be War"',
              description: "Warn London that releasing the rams violates neutrality and invite British seizure.",
              tags: ["Euro Risk -18", "Cabinet +7"],
              effects: { euroRisk: -18, cabinet: 7 },
              outcomeTitle: "Britain Seizes the Ironclad Rams!",
              outcomeText: "Unwilling to fight an anti-slavery Union, the British government detains the Laird Rams. Confederate European hopes collapse.",
              logSummary: "Issued firm diplomatic ultimatum; Britain seized the Laird Rams."
            },
            {
              id: "buy_naval_stores",
              label: "Outbid Rebel Agents & Reinforce Blockade",
              description: "Spend heavily to buy up European iron plates and patrol Atlantic lanes.",
              tags: ["Euro Risk -10", "Treasury -14"],
              effects: { euroRisk: -10, treasury: -14 },
              outcomeTitle: "Naval Blockade Reinforced",
              outcomeText: "European shipyards slow Confederate deliveries, though Treasury reserves take a sharp hit.",
              logSummary: "Outbid Confederate naval agents in European shipyards."
            }
          ]
        }
      ]
    },
    {
      index: 8,
      date: "MAY 1864",
      shortYear: "1864",
      phaseTitle: "Border Abolition & Bonds",
      dispatches: [
        {
          id: "t9_border_abolition",
          kind: "parchment",
          origin: "border_states",
          originLabel: "Baltimore & St. Louis",
          sender: "Border-State Unionists",
          date: "May 19, 1864",
          title: "Border-State Abolition & 13th Amendment",
          teaser: "With USCT regiments fighting nationwide, Maryland and Missouri debate ending slavery by state law.",
          body: "The war\u2019s transformation is unmistakable. Unionists in Maryland and Missouri ask for federal backing to abolish slavery permanently within their borders and advance a constitutional Thirteenth Amendment.",
          advisorNote: "Cabinet Counsel: Supporting state-level abolition with federal transition aid cements both Border loyalty and permanent emancipation.",
          choices: [
            {
              id: "back_amendment_grants",
              label: "Back Abolition & Fund Transition Grants",
              description: "Champion the Thirteenth Amendment while stabilizing border economies.",
              tags: ["Cabinet +10", "Border +8", "Treasury -10", "USCT +36,000"],
              effects: { cabinet: 10, borderCoalition: 8, treasury: -10, usct: 36e3 },
              outcomeTitle: "Border States Turn Toward Freedom",
              outcomeText: "Maryland and Missouri Unionists rally to permanent abolition, adding fresh USCT regiments for the final campaigns.",
              logSummary: "Backed Border-State abolition and the Thirteenth Amendment."
            },
            {
              id: "push_amendment_hard",
              label: "Demand Immediate Constitutional Abolition",
              description: "Press full abolition without spending scarce Treasury funds on grants.",
              tags: ["Cabinet +12", "Border -10", "USCT +28,000"],
              effects: { cabinet: 12, borderCoalition: -10, usct: 28e3 },
              outcomeTitle: "Bold Abolition Mandate",
              outcomeText: "Northern abolitionists cheer the uncompromising stand, though Kentucky conservatives protest.",
              logSummary: "Pressed uncompromising Thirteenth Amendment passage."
            }
          ]
        },
        {
          id: "t9_war_finance",
          kind: "parchment",
          origin: "new_york",
          originLabel: "Treasury & New York",
          sender: "National Banking Bureau",
          date: "June 6, 1864",
          title: "Final Campaign War Bond Drive",
          teaser: "Sustaining the decisive 1864 offensives requires one more major financing measure.",
          body: "Armies in Virginia and Georgia consume vast quantities of rail, forage, and munitions. Bond agents propose a nationwide patriotic loan tied to news of Union and USCT battlefield advances.",
          advisorNote: "Treasury Desk: A healthy Treasury guarantees uninterrupted supply lines through November 1864.",
          choices: [
            {
              id: "patriotic_bond_drive",
              label: "Launch Nationwide Citizen Bond Drive",
              description: "Mobilize national banks and public rallies to subscribe war loans.",
              tags: ["Treasury +18", "Cabinet +4"],
              effects: { treasury: 18, cabinet: 4 },
              outcomeTitle: "War Chest Fully Funded",
              outcomeText: "Oversubscribed bond drives signal to Richmond and Europe that Union financial endurance is unbreakable.",
              logSummary: "Funded the 1864 offensive with a nationwide citizen bond drive."
            },
            {
              id: "emergency_tariff",
              label: "Raise Wartime Tariffs & Internal Revenue",
              description: "Increase customs duties and manufacturing excises immediately.",
              tags: ["Treasury +15", "Cabinet -4", "Euro Risk +4"],
              effects: { treasury: 15, cabinet: -4, euroRisk: 4 },
              outcomeTitle: "Revenue Secured Amid Grumbling",
              outcomeText: "Federal revenue rises swiftly, keeping armies supplied despite merchant complaints.",
              logSummary: "Raised 1864 tariffs and excise taxes to sustain armies."
            }
          ]
        }
      ]
    },
    {
      index: 9,
      date: "NOV 1864",
      shortYear: "1864",
      phaseTitle: "Union Mandate & Victory",
      dispatches: [
        {
          id: "t10_mandate",
          kind: "parchment",
          origin: "washington",
          originLabel: "Washington, D.C.",
          sender: "Wartime Cabinet & Electorate",
          date: "November 8, 1864",
          title: "The 1864 Wartime Reckoning",
          teaser: "With Atlanta fallen and USCT troops at full strength, the Cabinet charts the final course.",
          body: "The nation stands on the threshold of victory. Soldiers in the field\u2014including tens of thousands of United States Colored Troops\u2014await your final wartime directive as Britain and France abandon all thought of intervention.",
          advisorNote: "Final Directive: Standing firm on both Union and Abolition seals the historical transformation of 1861\u20131864.",
          choices: [
            {
              id: "unconditional_emancipation",
              label: "Stand Firm: Union & Permanent Abolition",
              description: "Reject compromise peace and commit the full weight of USCT and Union forces to victory.",
              tags: ["Cabinet +12", "USCT +24,000", "Euro Risk -10"],
              effects: { cabinet: 12, usct: 24e3, euroRisk: -10 },
              outcomeTitle: "Historic Mandate Won!",
              outcomeText: "The wartime coalition triumphs. Nearly 200,000 USCT soldiers help carry the Union to decisive victory and permanent emancipation.",
              logSummary: "Secured the 1864 mandate for Union and permanent abolition."
            },
            {
              id: "negotiated_armistice",
              label: "Probe Conditional Armistice Terms",
              description: "Signal openness to a negotiated peace to appease war-weary factions.",
              tags: ["Border +8", "Cabinet -14", "Euro Risk +8"],
              effects: { borderCoalition: 8, cabinet: -14, euroRisk: 8 },
              outcomeTitle: "Coalition Shaken at the Finish",
              outcomeText: "Abolitionists and frontline soldiers recoil at talk of compromise, risking the hard-won moral clarity of the war.",
              logSummary: "Probed conditional armistice terms in late 1864."
            }
          ]
        }
      ]
    }
  ];
  function createBorderFractureCrisis(date) {
    return {
      id: `crisis_border_${date.replace(/\s+/g, "_")}`,
      kind: "crisis",
      origin: "border_states",
      originLabel: "Border-State Crisis",
      sender: "Emergency Cabinet Wire",
      date,
      title: "Border-State Political Fracture!",
      teaser: "Border-state coalition has fallen below 35%\u2014delegations threaten to break with the Cabinet!",
      body: "Political fracture has erupted across Kentucky, Missouri, and Maryland. Loyal unionist coalitions are splintering under wartime pressure, dragging down Cabinet Support and forcing an emergency compromise.",
      advisorNote: "Crisis Alert: Restore Border Coalition above 35% or repeated fractures will collapse the Cabinet!",
      choices: [
        {
          id: "emergency_compromise",
          label: "Broker Emergency Patronage & Rail Guarantees",
          description: "Commit Treasury funds and federal offices to rebuild the border coalition.",
          tags: ["Border +18", "Treasury -12", "Cabinet -4"],
          effects: { borderCoalition: 18, treasury: -12, cabinet: -4 },
          outcomeTitle: "Emergency Compromise Holds",
          outcomeText: "Border delegations step back from the brink, though the emergency concessions strain the Treasury.",
          logSummary: "Brokered an emergency compromise to heal Border-State fracture."
        },
        {
          id: "hold_firm_fracture",
          label: "Hold the Policy Line Without Concessions",
          description: "Absorb the political shock to protect war funds and abolition momentum.",
          tags: ["Cabinet -12", "Border +8"],
          effects: { cabinet: -12, borderCoalition: 8 },
          outcomeTitle: "Heavy Political Toll",
          outcomeText: "Cabinet unity absorbs a punishing blow, but federal policy remains intact.",
          logSummary: "Absorbed Border-State political fracture without concessions."
        }
      ]
    };
  }
  function createBondCrunchCrisis(date) {
    return {
      id: `crisis_bonds_${date.replace(/\s+/g, "_")}`,
      kind: "crisis",
      origin: "new_york",
      originLabel: "New York Bond Crisis",
      sender: "Emergency Treasury Cable",
      date,
      title: "Emergency War Bond Crunch!",
      teaser: "War Treasury has fallen below 25%\u2014army suppliers halt credit shipments!",
      body: "Treasury reserves have dipped into the danger zone. Quartermasters warn that rail and munitions contracts will stall unless emergency credit or tax measures are approved immediately.",
      advisorNote: "Crisis Alert: Stabilize War Treasury above 25% to prevent recurring supply panics.",
      choices: [
        {
          id: "high_yield_bonds",
          label: "Float Emergency High-Yield War Notes",
          description: "Offer steep interest rates to restore cash immediately.",
          tags: ["Treasury +20", "Cabinet -6"],
          effects: { treasury: 20, cabinet: -6 },
          outcomeTitle: "Credit Restored at High Cost",
          outcomeText: "Banks reopen credit lines and supply trains resume rolling toward the front.",
          logSummary: "Floated emergency high-yield notes during a War Bond Crunch."
        },
        {
          id: "emergency_levy",
          label: "Enact Emergency Excise Levy",
          description: "Tax wartime commerce immediately to close the deficit.",
          tags: ["Treasury +16", "Cabinet -8", "Border -4"],
          effects: { treasury: 16, cabinet: -8, borderCoalition: -4 },
          outcomeTitle: "Deficit Bridged by Emergency Tax",
          outcomeText: "Quartermasters are paid, though taxpayers and border merchants protest loudly.",
          logSummary: "Enacted emergency excise taxes to resolve a War Bond Crunch."
        }
      ]
    };
  }

  // src/engine.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var GameEngine = class {
    state;
    cb;
    constructor(cb) {
      this.cb = cb;
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      const firstTurn = CAMPAIGN_TURNS[0];
      return {
        screen,
        turnIndex: 0,
        totalTurns: CAMPAIGN_TURNS.length,
        dateLabel: firstTurn.date,
        phaseTitle: firstTurn.phaseTitle,
        meters: {
          cabinet: 68,
          borderCoalition: 66,
          euroRisk: 42,
          treasury: 64,
          usct: 0
        },
        lastDelta: {},
        victoryMomentum: false,
        emancipationIssued: false,
        emancipationTiming: "none",
        emancipationTurn: null,
        usctPerTurn: 0,
        activeDispatches: firstTurn.dispatches.map((d) => ({ ...d })),
        resolvedIds: [],
        inspectedDispatchId: null,
        crisisInjectedThisTurn: false,
        history: [],
        outcome: null,
        score: 0,
        lives: 3,
        paused: false,
        elapsed: 0,
        player: {
          x: 0.255,
          y: 0.562,
          activeNode: "washington"
        }
      };
    }
    start() {
      this.state = this.createInitialState("playing");
      this.recomputeScore();
      this.cb.onStateChange(this.state);
    }
    restart() {
      this.start();
    }
    sim(seconds) {
      if (this.state.paused || seconds <= 0) return;
      this.state.elapsed += seconds;
    }
    pause() {
      this.state.paused = true;
    }
    resume() {
      this.state.paused = false;
    }
    inspectDispatch(id) {
      if (this.state.screen !== "playing") return;
      if (id === null) {
        this.state.inspectedDispatchId = null;
        this.cb.onStateChange(this.state);
        return;
      }
      const found = this.state.activeDispatches.find((d) => d.id === id);
      if (!found) return;
      this.state.inspectedDispatchId = found.id;
      this.state.player.activeNode = found.origin;
      this.cb.onStateChange(this.state);
    }
    inspectByNode(nodeId) {
      if (this.state.screen !== "playing") return false;
      const match = this.state.activeDispatches.find((d) => d.origin === nodeId);
      if (match) {
        this.inspectDispatch(match.id);
        return true;
      }
      return false;
    }
    canIssueEarlyProclamation() {
      return this.state.screen === "playing" && !this.state.emancipationIssued && this.state.turnIndex >= 2 && this.state.turnIndex <= 5;
    }
    issueEarlyProclamation() {
      if (!this.canIssueEarlyProclamation()) return;
      const hasVictory = this.state.victoryMomentum;
      const delta = hasVictory ? { euroRisk: -28, usct: 45e3, cabinet: 12, borderCoalition: -6 } : { euroRisk: -9, usct: 14e3, cabinet: -14, borderCoalition: -26 };
      this.state.emancipationIssued = true;
      this.state.emancipationTurn = this.state.turnIndex;
      this.state.emancipationTiming = hasVictory ? "post_antietam" : "early";
      this.state.usctPerTurn += hasVictory ? 28e3 : 1e4;
      this.applyDelta(delta);
      this.state.history.push({
        date: this.state.dateLabel,
        title: "Emancipation Proclamation",
        summary: hasVictory ? "Issued the Emancipation Proclamation with Antietam Victory Momentum!" : "Issued the Emancipation Proclamation early before a decisive battlefield victory."
      });
      this.state.activeDispatches = this.state.activeDispatches.filter(
        (d) => d.id !== "t6_emancipation"
      );
      if (hasVictory) {
        this.cb.onFanfare();
      } else {
        this.cb.onCrisisAlert();
      }
      this.cb.onOutcomeToast(
        hasVictory ? "Historic Emancipation Proclaimed!" : "Premature Proclamation Backlash!",
        hasVictory ? "Backed by battlefield victory, the Proclamation deters Britain & France and ignites USCT enlistment." : "Issued without a decisive victory, Border States reel from political fracture and London remains skeptical.",
        delta,
        "washington",
        hasVictory
      );
      this.checkEndOrAdvance();
      this.cb.onStateChange(this.state);
    }
    choosePolicy(dispatchId, choiceId) {
      if (this.state.screen !== "playing") return;
      const dispatch = this.state.activeDispatches.find((d) => d.id === dispatchId);
      if (!dispatch) return;
      const choice = dispatch.choices.find((c) => c.id === choiceId);
      if (!choice) return;
      const effectiveDelta = this.computeAdjustedDelta(dispatch, choice);
      if (choice.setsVictoryMomentum) {
        this.state.victoryMomentum = true;
      }
      if (choice.issuesEmancipation) {
        this.state.emancipationIssued = true;
        this.state.emancipationTurn = this.state.turnIndex;
        if (choice.issuesEmancipation === "narrow") {
          this.state.emancipationTiming = "narrow";
        } else {
          this.state.emancipationTiming = this.state.victoryMomentum ? "post_antietam" : "early";
        }
        if (this.state.emancipationTiming === "post_antietam") {
          this.cb.onFanfare();
        }
      }
      if (choice.enablesUsctGrowth) {
        this.state.usctPerTurn += choice.enablesUsctGrowth;
      }
      this.applyDelta(effectiveDelta);
      this.state.history.push({
        date: dispatch.date,
        title: dispatch.title,
        summary: choice.logSummary
      });
      this.state.activeDispatches = this.state.activeDispatches.filter(
        (d) => d.id !== dispatchId
      );
      this.state.resolvedIds.push(dispatchId);
      this.state.inspectedDispatchId = null;
      const netGood = (effectiveDelta.cabinet ?? 0) - (effectiveDelta.euroRisk ?? 0) >= 0;
      this.cb.onOutcomeToast(
        choice.outcomeTitle,
        choice.outcomeText,
        effectiveDelta,
        dispatch.origin,
        netGood
      );
      this.checkEndOrAdvance();
      this.cb.onStateChange(this.state);
    }
    computeAdjustedDelta(dispatch, choice) {
      const delta = { ...choice.effects };
      if (dispatch.id === "t6_emancipation" && choice.id === "sign_full_emancipation" && !this.state.victoryMomentum) {
        delta.euroRisk = -12;
        delta.borderCoalition = -16;
        delta.usct = 25e3;
      }
      if (dispatch.id === "t8_laird_rams" && choice.id === "firm_ultimatum" && !this.state.emancipationIssued) {
        delta.euroRisk = -6;
        delta.cabinet = -4;
      }
      return delta;
    }
    applyDelta(delta) {
      const m = this.state.meters;
      m.cabinet = clamp(m.cabinet + (delta.cabinet ?? 0), 0, 100);
      m.borderCoalition = clamp(m.borderCoalition + (delta.borderCoalition ?? 0), 0, 100);
      m.euroRisk = clamp(m.euroRisk + (delta.euroRisk ?? 0), 0, 100);
      m.treasury = clamp(m.treasury + (delta.treasury ?? 0), 0, 100);
      m.usct = clamp(m.usct + (delta.usct ?? 0), 0, 2e5);
      this.state.lastDelta = delta;
      this.recomputeScore();
    }
    checkEndOrAdvance() {
      const m = this.state.meters;
      if (m.cabinet <= 0) {
        this.finishGame("cabinet_collapse");
        return;
      }
      if (m.euroRisk >= 100) {
        this.finishGame("euro_recognition");
        return;
      }
      if (this.state.activeDispatches.length > 0) {
        return;
      }
      if (!this.state.crisisInjectedThisTurn) {
        if (m.borderCoalition < 35) {
          this.state.crisisInjectedThisTurn = true;
          m.cabinet = clamp(m.cabinet - 8, 0, 100);
          if (m.cabinet <= 0) {
            this.finishGame("cabinet_collapse");
            return;
          }
          this.state.activeDispatches = [
            createBorderFractureCrisis(this.state.dateLabel)
          ];
          this.cb.onCrisisAlert();
          return;
        }
        if (m.treasury < 25) {
          this.state.crisisInjectedThisTurn = true;
          this.state.activeDispatches = [
            createBondCrunchCrisis(this.state.dateLabel)
          ];
          this.cb.onCrisisAlert();
          return;
        }
      }
      const nextIdx = this.state.turnIndex + 1;
      if (nextIdx >= CAMPAIGN_TURNS.length) {
        this.finishGame("victory");
        return;
      }
      this.state.turnIndex = nextIdx;
      this.state.crisisInjectedThisTurn = false;
      const nextTurn = CAMPAIGN_TURNS[nextIdx];
      this.state.dateLabel = nextTurn.date;
      this.state.phaseTitle = nextTurn.phaseTitle;
      if (!this.state.emancipationIssued && nextIdx >= 2) {
        m.euroRisk = clamp(m.euroRisk + 5, 0, 100);
      }
      if (this.state.usctPerTurn > 0) {
        m.usct = clamp(m.usct + this.state.usctPerTurn, 0, 2e5);
      }
      let dispatches = nextTurn.dispatches.map((d) => ({ ...d }));
      if (nextIdx === 5 && this.state.emancipationIssued) {
        dispatches = dispatches.filter((d) => d.id !== "t6_emancipation");
      }
      this.state.activeDispatches = dispatches;
      this.recomputeScore();
      if (m.euroRisk >= 100) {
        this.finishGame("euro_recognition");
      }
    }
    finishGame(outcome) {
      this.state.outcome = outcome;
      this.state.screen = "gameover";
      this.state.inspectedDispatchId = null;
      this.state.activeDispatches = [];
      this.recomputeScore();
      if (outcome === "victory") {
        this.cb.onFanfare();
      } else {
        this.cb.onCrisisAlert();
      }
    }
    recomputeScore() {
      const m = this.state.meters;
      const timingBonus = this.state.emancipationTiming === "post_antietam" ? 250 : this.state.emancipationIssued ? 100 : 0;
      this.state.score = Math.max(
        0,
        Math.round(
          m.cabinet * 4 + m.borderCoalition * 2 + (100 - m.euroRisk) * 4 + m.treasury * 2 + m.usct / 250 + timingBonus
        )
      );
      this.state.lives = m.cabinet > 50 ? 3 : m.cabinet > 20 ? 2 : m.cabinet > 0 ? 1 : 0;
    }
  };

  // src/mapRenderer.ts
  var MAP_NODES = [
    { id: "washington", label: "Washington D.C.", u: 0.255, v: 0.562, isHub: true },
    { id: "antietam", label: "Antietam", u: 0.236, v: 0.532 },
    { id: "fort_monroe", label: "Fort Monroe", u: 0.262, v: 0.608 },
    { id: "border_states", label: "Border States", u: 0.178, v: 0.576 },
    { id: "new_york", label: "New York", u: 0.285, v: 0.502 },
    { id: "charleston", label: "Charleston", u: 0.234, v: 0.665 },
    { id: "london", label: "London", u: 0.806, v: 0.362, isEurope: true },
    { id: "paris", label: "Paris", u: 0.834, v: 0.442, isEurope: true }
  ];
  var CABLES = [
    { from: "washington", to: "london", arcLift: -0.17, kind: "atlantic" },
    { from: "washington", to: "paris", arcLift: -0.09, kind: "atlantic" },
    { from: "washington", to: "border_states", arcLift: -0.03, kind: "domestic" },
    { from: "washington", to: "new_york", arcLift: -0.025, kind: "domestic" },
    { from: "washington", to: "antietam", arcLift: -0.02, kind: "frontline" },
    { from: "washington", to: "fort_monroe", arcLift: 0.02, kind: "frontline" },
    { from: "washington", to: "charleston", arcLift: 0.04, kind: "frontline" }
  ];
  var WarRoomMapRenderer = class {
    canvas;
    ctx;
    bgImg;
    bgLoaded = false;
    telegraphImg;
    telegraphLoaded = false;
    width = 1280;
    height = 720;
    dpr = 1;
    // Cover-fit map rect in CSS pixels
    mapX = 0;
    mapY = 0;
    mapW = 1280;
    mapH = 720;
    particles = [];
    dust = [];
    hoveredNode = null;
    onNodeClick;
    constructor(canvas, onNodeClick) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("2D canvas context unavailable");
      this.ctx = ctx;
      this.onNodeClick = onNodeClick;
      this.bgImg = new Image();
      this.bgImg.onload = () => {
        this.bgLoaded = true;
        this.computeMapRect();
      };
      this.bgImg.src = "assets/backgrounds/war_room_map.png";
      this.telegraphImg = new Image();
      this.telegraphImg.onload = () => {
        this.telegraphLoaded = true;
      };
      this.telegraphImg.src = "assets/sprites/brass_telegraph.png";
      for (let i = 0; i < 28; i++) {
        this.dust.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 8e-3,
          vy: -4e-3 - Math.random() * 6e-3,
          r: 1 + Math.random() * 1.8,
          alpha: 0.14 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2
        });
      }
      this.resize();
      this.bindPointerEvents();
    }
    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = Math.max(1, window.innerWidth);
      this.height = Math.max(1, window.innerHeight);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.computeMapRect();
    }
    computeMapRect() {
      const imgW = this.bgLoaded && this.bgImg.naturalWidth > 0 ? this.bgImg.naturalWidth : 2048;
      const imgH = this.bgLoaded && this.bgImg.naturalHeight > 0 ? this.bgImg.naturalHeight : 1024;
      const scale = Math.max(this.width / imgW, this.height / imgH);
      this.mapW = imgW * scale;
      this.mapH = imgH * scale;
      this.mapX = (this.width - this.mapW) * 0.5;
      this.mapY = (this.height - this.mapH) * 0.5;
    }
    nodeToScreen(node) {
      return {
        x: this.mapX + node.u * this.mapW,
        y: this.mapY + node.v * this.mapH
      };
    }
    getNodeById(id) {
      return MAP_NODES.find((n) => n.id === id) ?? MAP_NODES[0];
    }
    bindPointerEvents() {
      this.canvas.addEventListener("pointermove", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        this.hoveredNode = this.hitTestNode(px, py);
        this.canvas.style.cursor = this.hoveredNode ? "pointer" : "default";
      });
      this.canvas.addEventListener("pointerdown", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const hit = this.hitTestNode(px, py);
        if (hit) {
          this.onNodeClick(hit);
        }
      });
    }
    hitTestNode(px, py) {
      const hitRadius = 26;
      for (const node of MAP_NODES) {
        const pos = this.nodeToScreen(node);
        const dx = px - pos.x;
        const dy = py - pos.y;
        if (dx * dx + dy * dy <= hitRadius * hitRadius) {
          return node.id;
        }
      }
      return null;
    }
    spawnStampBurst(nodeId, color = "#e8c37c") {
      const pos = this.nodeToScreen(this.getNodeById(nodeId));
      for (let i = 0; i < 20; i++) {
        const angle = Math.PI * 2 * i / 20 + Math.random() * 0.3;
        const speed = 35 + Math.random() * 90;
        this.particles.push({
          x: pos.x,
          y: pos.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.35,
          color,
          size: 2 + Math.random() * 2.8
        });
      }
    }
    update(dt) {
      for (const m of this.dust) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -0.02) m.y = 1.02;
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.94;
        p.vy *= 0.94;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
        }
      }
    }
    render(state) {
      const ctx = this.ctx;
      const t = state.elapsed;
      ctx.fillStyle = "#160f0c";
      ctx.fillRect(0, 0, this.width, this.height);
      if (this.bgLoaded) {
        ctx.drawImage(this.bgImg, this.mapX, this.mapY, this.mapW, this.mapH);
      }
      const wash = ctx.createRadialGradient(
        this.width * 0.5,
        this.height * 0.48,
        this.width * 0.14,
        this.width * 0.5,
        this.height * 0.5,
        this.width * 0.72
      );
      wash.addColorStop(0, "rgba(22, 15, 10, 0.18)");
      wash.addColorStop(0.7, "rgba(18, 12, 9, 0.42)");
      wash.addColorStop(1, "rgba(10, 7, 5, 0.72)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, this.width, this.height);
      const activeOrigins = new Set(
        state.activeDispatches.map((d) => d.origin)
      );
      const inspectedDispatch = state.activeDispatches.find(
        (d) => d.id === state.inspectedDispatchId
      );
      const inspectedOrigin = inspectedDispatch?.origin ?? null;
      for (let idx = 0; idx < CABLES.length; idx++) {
        const cable = CABLES[idx];
        const p0 = this.nodeToScreen(this.getNodeById(cable.from));
        const p2 = this.nodeToScreen(this.getNodeById(cable.to));
        const midX = (p0.x + p2.x) * 0.5;
        const midY = (p0.y + p2.y) * 0.5 + cable.arcLift * this.mapH;
        const isHighlighted = inspectedOrigin === cable.to || activeOrigins.has(cable.to) || inspectedOrigin === "washington" && cable.kind === "atlantic";
        let strokeColor = "#e8b95c";
        if (cable.kind === "atlantic") {
          if (state.meters.euroRisk >= 62) {
            strokeColor = "#ff5c5c";
          } else if (state.emancipationIssued) {
            strokeColor = "#66e3a4";
          } else {
            strokeColor = "#57c5d8";
          }
        } else if (cable.to === "border_states" && state.meters.borderCoalition < 40) {
          strokeColor = "#ff6b57";
        } else if (cable.kind === "frontline" && state.emancipationIssued) {
          strokeColor = "#74e6ad";
        }
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
        ctx.strokeStyle = strokeColor;
        ctx.globalAlpha = isHighlighted ? 0.36 : 0.16;
        ctx.lineWidth = isHighlighted ? 9 : 5;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.globalAlpha = isHighlighted ? 0.92 : 0.55;
        ctx.lineWidth = isHighlighted ? 2.6 : 1.7;
        ctx.setLineDash(cable.kind === "atlantic" ? [8, 5] : []);
        ctx.lineDashOffset = -t * (isHighlighted ? 28 : 14);
        ctx.stroke();
        ctx.setLineDash([]);
        const pulseCount = cable.kind === "atlantic" ? 3 : 2;
        for (let p = 0; p < pulseCount; p++) {
          const speed = cable.kind === "atlantic" ? 0.22 : 0.38;
          const progress = (t * speed + idx * 0.19 + p / pulseCount) % 1;
          const pt = this.quadPoint(p0.x, p0.y, midX, midY, p2.x, p2.y, progress);
          const glowR = isHighlighted ? 7.5 : 5;
          const grad = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, glowR);
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.4, strokeColor);
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = grad;
          ctx.globalAlpha = isHighlighted ? 0.98 : 0.72;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, glowR, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      for (const node of MAP_NODES) {
        const pos = this.nodeToScreen(node);
        const isActive = activeOrigins.has(node.id);
        const isHovered = this.hoveredNode === node.id;
        if (isActive && state.screen === "playing") {
          const pulse = t * 1.4 % 1;
          const r = 8 + pulse * 18;
          ctx.save();
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = node.isEurope ? "#57c5d8" : "#f5c767";
          ctx.globalAlpha = (1 - pulse) * 0.85;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.restore();
        }
        const pinR = node.isHub ? 6.5 : isActive || isHovered ? 6 : 4.5;
        ctx.save();
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pinR + 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(16, 10, 7, 0.85)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pinR, 0, Math.PI * 2);
        ctx.fillStyle = node.isHub ? "#f5cf7b" : isActive ? node.isEurope ? "#6ee2f5" : "#f5b942" : "#c99d56";
        ctx.fill();
        ctx.strokeStyle = "#24160d";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        const showLabel = node.isHub || node.isEurope || node.id === "border_states" || isActive || isHovered;
        if (showLabel && this.width >= 540) {
          ctx.font = "700 11px SpaceMono, monospace";
          const text = node.label.toUpperCase();
          const tw = ctx.measureText(text).width;
          const padX = 6;
          const boxW = tw + padX * 2;
          const boxH = 18;
          const offsetY = node.id === "washington" || node.id === "antietam" || node.id === "new_york" ? -24 : 12;
          const bx = Math.max(8, Math.min(this.width - boxW - 8, pos.x - boxW * 0.5));
          const by = pos.y + offsetY;
          ctx.fillStyle = isActive ? "rgba(30, 20, 14, 0.92)" : "rgba(20, 14, 10, 0.78)";
          ctx.strokeStyle = isActive ? "#e8c37c" : "rgba(201, 157, 86, 0.45)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, boxW, boxH, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isActive ? "#fff2d2" : "#dfd0b4";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(text, bx + boxW * 0.5, by + boxH * 0.5 + 0.5);
        }
        ctx.restore();
      }
      if (this.telegraphLoaded && this.width >= 960 && this.height >= 540) {
        const propSize = 96;
        ctx.save();
        ctx.globalAlpha = 0.82;
        ctx.shadowColor = "rgba(0,0,0,0.65)";
        ctx.shadowBlur = 12;
        ctx.drawImage(
          this.telegraphImg,
          this.width - propSize - 18,
          this.height - propSize - 72,
          propSize,
          propSize
        );
        ctx.restore();
      }
      ctx.save();
      for (const m of this.dust) {
        const flicker = 0.65 + 0.35 * Math.sin(t * 1.8 + m.phase);
        ctx.fillStyle = `rgba(247, 224, 174, ${(m.alpha * flicker).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x * this.width, m.y * this.height, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.save();
      for (const p of this.particles) {
        const a = Math.max(0, 1 - p.life / p.maxLife);
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    quadPoint(x0, y0, cx, cy, x2, y2, t) {
      const inv = 1 - t;
      return {
        x: inv * inv * x0 + 2 * inv * t * cx + t * t * x2,
        y: inv * inv * y0 + 2 * inv * t * cy + t * t * y2
      };
    }
  };

  // src/ui.ts
  var WarRoomUI = class {
    cb;
    toastTimer = null;
    deltaTimers = [];
    titleOverlay;
    hudTop;
    hudBottom;
    deskDock;
    dispatchTray;
    statusStrip;
    timelineTrack;
    timelineDate;
    timelinePhase;
    btnProclamation;
    btnMute;
    toastBanner;
    // Dispatch modal
    modalBackdrop;
    dispatchModal;
    modalMeta;
    modalTitle;
    modalBody;
    modalHint;
    choicesList;
    // Debrief modal
    debriefBackdrop;
    debriefKicker;
    debriefTitle;
    debriefSummary;
    debriefStats;
    debriefLogList;
    constructor(cb) {
      this.cb = cb;
      this.titleOverlay = this.req("title-overlay");
      this.hudTop = this.req("hud-top");
      this.hudBottom = this.req("hud-bottom");
      this.deskDock = this.req("desk-dock");
      this.dispatchTray = this.req("dispatch-tray");
      this.statusStrip = this.req("status-strip");
      this.timelineTrack = this.req("timeline-track");
      this.timelineDate = this.req("timeline-date");
      this.timelinePhase = this.req("timeline-phase");
      this.btnProclamation = this.req("btn-proclamation");
      this.btnMute = this.req("btn-mute");
      this.toastBanner = this.req("toast-banner");
      this.modalBackdrop = this.req("dispatch-modal-backdrop");
      this.dispatchModal = this.req("dispatch-modal");
      this.modalMeta = this.req("modal-meta");
      this.modalTitle = this.req("modal-title");
      this.modalBody = this.req("modal-body");
      this.modalHint = this.req("modal-hint");
      this.choicesList = this.req("choices-list");
      this.debriefBackdrop = this.req("debrief-backdrop");
      this.debriefKicker = this.req("debrief-kicker");
      this.debriefTitle = this.req("debrief-title");
      this.debriefSummary = this.req("debrief-summary");
      this.debriefStats = this.req("debrief-stats");
      this.debriefLogList = this.req("debrief-log-list");
      this.bindEvents();
    }
    req(id) {
      const el = document.getElementById(id);
      if (!el) throw new Error(`Missing required DOM element: #${id}`);
      return el;
    }
    bindEvents() {
      this.req("btn-start").addEventListener("click", () => this.cb.onStart());
      this.req("btn-restart").addEventListener("click", () => this.cb.onRestart());
      this.req("modal-close").addEventListener("click", () => this.cb.onInspectDispatch(null));
      this.modalBackdrop.addEventListener("click", (e) => {
        if (e.target === this.modalBackdrop) {
          this.cb.onInspectDispatch(null);
        }
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.cb.onToggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
      });
      this.btnProclamation.addEventListener("click", () => {
        this.cb.onIssueEarlyProclamation();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !this.modalBackdrop.classList.contains("hidden")) {
          this.cb.onInspectDispatch(null);
        }
      });
    }
    syncMuteButton(muted) {
      this.btnMute.textContent = muted ? "MUTE" : "SFX";
    }
    showToast(title, body, delta) {
      this.toastBanner.innerHTML = `<strong>${this.escape(title)}</strong>${this.escape(body)}`;
      this.toastBanner.classList.add("show");
      this.statusStrip.style.display = "none";
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("show");
        this.statusStrip.style.display = "";
      }, 3600);
      for (const t of this.deltaTimers) window.clearTimeout(t);
      this.deltaTimers = [];
      const showDelta = (id, val, invertGood = false, isUsct = false) => {
        const el = document.getElementById(id);
        if (!el || !val) return;
        const sign = val > 0 ? "+" : "";
        el.textContent = isUsct ? `${sign}${val.toLocaleString()}` : `${sign}${val}%`;
        const isGood = invertGood ? val < 0 : val > 0;
        el.className = `meter-delta show ${isGood ? "good" : "bad"}`;
        const timer = window.setTimeout(() => {
          el.classList.remove("show");
        }, 2400);
        this.deltaTimers.push(timer);
      };
      showDelta("delta-cabinet", delta.cabinet);
      showDelta("delta-border", delta.borderCoalition);
      showDelta("delta-euro", delta.euroRisk, true);
      showDelta("delta-treasury", delta.treasury);
      showDelta("delta-usct", delta.usct, false, true);
    }
    render(state) {
      const isTitle = state.screen === "title";
      const isPlaying = state.screen === "playing";
      const isGameOver = state.screen === "gameover";
      const uiRoot = document.getElementById("ui-root");
      const modalActive = isGameOver || isPlaying && state.inspectedDispatchId !== null;
      if (uiRoot) {
        uiRoot.classList.toggle("modal-open", modalActive);
      }
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.hudBottom.classList.toggle("hidden", isTitle);
      this.deskDock.classList.toggle("hidden", !isPlaying);
      this.debriefBackdrop.classList.toggle("hidden", !isGameOver);
      if (!isTitle) {
        this.renderMeters(state);
        this.renderStatusStrip(state);
        this.renderTimeline(state);
      }
      if (isPlaying) {
        this.renderDispatchTray(state);
        this.renderInspectionModal(state);
      } else {
        this.modalBackdrop.classList.add("hidden");
      }
      if (isGameOver) {
        this.renderDebrief(state);
      }
    }
    renderMeters(state) {
      const m = state.meters;
      this.setMeter("cabinet", m.cabinet, `${m.cabinet}%`, m.cabinet <= 25 ? "#d94848" : "#e8c37c", m.cabinet <= 25);
      this.setMeter("border", m.borderCoalition, `${m.borderCoalition}%`, m.borderCoalition < 35 ? "#d94848" : "#65b8c9", m.borderCoalition < 35);
      this.setMeter("euro", m.euroRisk, `${m.euroRisk}%`, m.euroRisk >= 65 ? "#d94848" : m.euroRisk >= 45 ? "#e09b3d" : "#4db380", m.euroRisk >= 70);
      this.setMeter("treasury", m.treasury, `${m.treasury}%`, m.treasury < 25 ? "#d94848" : "#c99d56", m.treasury < 25);
      const usctPct = Math.min(100, Math.round(m.usct / 2e5 * 100));
      this.setMeter("usct", usctPct, m.usct.toLocaleString(), "#59c98f", false);
    }
    setMeter(key, pct, text, color, danger) {
      const valEl = document.getElementById(`val-${key}`);
      const fillEl = document.getElementById(`fill-${key}`);
      const cardEl = document.getElementById(`meter-${key}`);
      if (valEl) valEl.textContent = text;
      if (fillEl) {
        fillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        fillEl.style.backgroundColor = color;
      }
      if (cardEl) {
        cardEl.classList.toggle("danger", danger);
      }
    }
    renderStatusStrip(state) {
      if (state.screen !== "playing") {
        this.statusStrip.innerHTML = "";
        return;
      }
      const pills = [];
      if (state.emancipationIssued) {
        const timingLabel = state.emancipationTiming === "post_antietam" ? "Emancipation Active \u2022 Europe Deterred" : state.emancipationTiming === "early" ? "Emancipation Active (Issued Early)" : "Limited Emancipation Active";
        pills.push(`<div class="status-pill victory-ready">\u2605 ${timingLabel}</div>`);
      } else if (state.victoryMomentum) {
        pills.push(`<div class="status-pill victory-ready">\u2605 Antietam Victory Momentum \u2014 Proclamation Window Open</div>`);
      } else {
        pills.push(`<div class="status-pill">Review ${state.activeDispatches.length} incoming ${state.activeDispatches.length === 1 ? "dispatch" : "dispatches"} below or click glowing map hubs</div>`);
      }
      if (state.meters.borderCoalition < 35) {
        pills.push(`<div class="status-pill crisis">\u26A0 Border Coalition Fracture Risk</div>`);
      } else if (state.meters.euroRisk >= 70) {
        pills.push(`<div class="status-pill crisis">\u26A0 European Recognition Imminent</div>`);
      }
      this.statusStrip.innerHTML = pills.join("");
    }
    renderDispatchTray(state) {
      this.dispatchTray.innerHTML = "";
      for (const d of state.activeDispatches) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `dispatch-card ${d.kind}`;
        const badge = d.kind === "cable" ? "\u26A1 DIPLOMATIC CABLE" : d.kind === "crisis" ? "\u26A0 EMERGENCY WIRE" : "\u2709 CABINET DISPATCH";
        btn.innerHTML = `
        <div class="dispatch-kicker">
          <span>${badge}</span>
          <span>${this.escape(d.originLabel)}</span>
        </div>
        <div class="dispatch-title">${this.escape(d.title)}</div>
        <div class="dispatch-teaser">${this.escape(d.teaser)}</div>
        <div class="dispatch-cta">Inspect &amp; Decide \u2192</div>
      `;
        btn.addEventListener("click", () => this.cb.onInspectDispatch(d.id));
        this.dispatchTray.appendChild(btn);
      }
    }
    renderInspectionModal(state) {
      const dispatch = state.activeDispatches.find(
        (d) => d.id === state.inspectedDispatchId
      );
      if (!dispatch) {
        this.modalBackdrop.classList.add("hidden");
        return;
      }
      this.modalBackdrop.classList.remove("hidden");
      this.dispatchModal.className = `dispatch-modal ${dispatch.kind}`;
      this.modalMeta.textContent = `${dispatch.date} \u2022 ${dispatch.originLabel} \u2022 ${dispatch.sender}`;
      this.modalTitle.textContent = dispatch.title;
      this.modalBody.textContent = dispatch.body;
      this.modalHint.textContent = dispatch.advisorNote;
      this.choicesList.innerHTML = "";
      for (const choice of dispatch.choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        const tagsHtml = choice.tags.map((t) => `<span class="tag">${this.escape(t)}</span>`).join("");
        btn.innerHTML = `
        <div class="choice-label">${this.escape(choice.label)}</div>
        <div class="choice-desc">${this.escape(choice.description)}</div>
        <div class="choice-tags">${tagsHtml}</div>
      `;
        btn.addEventListener("click", () => this.cb.onChoosePolicy(dispatch.id, choice.id));
        this.choicesList.appendChild(btn);
      }
    }
    renderTimeline(state) {
      this.timelineDate.textContent = state.dateLabel;
      this.timelinePhase.textContent = state.phaseTitle;
      this.timelineTrack.innerHTML = "";
      for (const turn of CAMPAIGN_TURNS) {
        const node = document.createElement("div");
        const isDone = turn.index < state.turnIndex;
        const isActive = turn.index === state.turnIndex;
        const isEmancipated = state.emancipationTurn === turn.index;
        node.className = `timeline-node${isDone ? " done" : ""}${isActive ? " active" : ""}${isEmancipated ? " emancipated" : ""}`;
        node.title = `${turn.date} \u2014 ${turn.phaseTitle}`;
        const yearLabel = turn.index === 0 ? "1861" : turn.index === 2 ? "1862" : turn.index === 5 ? "1863" : turn.index === 8 ? "1864" : turn.index === 9 ? "NOV '64" : "";
        node.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-year">${yearLabel}</div>
      `;
        this.timelineTrack.appendChild(node);
      }
      if (state.emancipationIssued) {
        this.btnProclamation.style.display = "inline-flex";
        this.btnProclamation.className = "proclamation-action-btn issued";
        this.btnProclamation.textContent = "\u2713 Proclaimed";
        this.btnProclamation.disabled = true;
      } else if (state.turnIndex >= 2 && state.turnIndex <= 5) {
        this.btnProclamation.style.display = "inline-flex";
        this.btnProclamation.disabled = false;
        if (state.victoryMomentum) {
          this.btnProclamation.className = "proclamation-action-btn ready";
          this.btnProclamation.textContent = "\u2605 Issue Proclamation";
        } else {
          this.btnProclamation.className = "proclamation-action-btn";
          this.btnProclamation.textContent = "Proclaim Early (Risky)";
        }
      } else {
        this.btnProclamation.style.display = "none";
      }
    }
    renderDebrief(state) {
      const m = state.meters;
      const isWin = state.outcome === "victory";
      this.debriefKicker.className = `debrief-kicker${isWin ? " win" : ""}`;
      this.debriefKicker.textContent = isWin ? "HISTORICAL VICTORY \u2022 1861\u20131864" : "CAMPAIGN COLLAPSE \u2022 " + state.dateLabel;
      if (isWin) {
        const timingNote = state.emancipationTiming === "post_antietam" ? "By timing the Emancipation Proclamation after Antietam, you transformed the war into a decisive anti-slavery crusade that deterred Britain and France." : state.emancipationIssued ? "Though emancipation sparked early domestic turbulence, your Cabinet weathered the storm and kept European powers at bay." : "You preserved the Union through 1864, though hesitating on full emancipation limited USCT recruitment and left abolition unfinished.";
        this.debriefTitle.textContent = m.usct >= 15e4 ? "Union & Emancipation Triumphant" : "Union Preserved Through 1864";
        this.debriefSummary.textContent = `${timingNote} Nearly ${m.usct.toLocaleString()} United States Colored Troops strengthened Union lines while European recognition risk ended at ${m.euroRisk}%.`;
      } else if (state.outcome === "euro_recognition") {
        this.debriefTitle.textContent = "Britain & France Recognize the Confederacy";
        this.debriefSummary.textContent = "European Recognition Risk reached 100%. Driven by cotton shortages and diplomatic friction without a decisive post-victory Emancipation Proclamation to rally European abolitionists, London and Paris intervened to break the Union blockade.";
      } else {
        this.debriefTitle.textContent = "Wartime Cabinet Coalition Collapsed";
        this.debriefSummary.textContent = "Cabinet Support fell to 0%. Mounting border-state political fractures, domestic unrest, and wartime financing disputes shattered the Union coalition before the 1864 mandate could be secured.";
      }
      const timingGrade = state.emancipationTiming === "post_antietam" ? "Post-Antietam" : state.emancipationTiming === "early" ? "Premature" : state.emancipationTiming === "narrow" ? "Limited" : "Not Issued";
      this.debriefStats.innerHTML = `
      <div class="debrief-stat">
        <div class="debrief-stat-label">USCT Enlisted</div>
        <div class="debrief-stat-val">${m.usct.toLocaleString()}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Euro Risk</div>
        <div class="debrief-stat-val">${m.euroRisk}%</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Proclamation</div>
        <div class="debrief-stat-val">${timingGrade}</div>
      </div>
      <div class="debrief-stat">
        <div class="debrief-stat-label">Policy Score</div>
        <div class="debrief-stat-val">${state.score}</div>
      </div>
    `;
      this.debriefLogList.innerHTML = state.history.map(
        (h) => `<li><strong>${this.escape(h.date)}:</strong> ${this.escape(h.summary)}</li>`
      ).join("");
    }
    escape(str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
  };

  // src/main.ts
  function boot() {
    const canvas = document.getElementById("war-room-canvas");
    if (!canvas) throw new Error("Missing #war-room-canvas");
    const audio = new WarRoomAudio();
    let ui;
    let renderer;
    const engine = new GameEngine({
      onStateChange: (state) => {
        ui.render(state);
      },
      onOutcomeToast: (title, body, delta, origin, isGood) => {
        ui.showToast(title, body, delta);
        renderer.spawnStampBurst(origin, isGood ? "#69e09d" : "#ff7a7a");
      },
      onCrisisAlert: () => {
        audio.playAlert();
      },
      onFanfare: () => {
        audio.playFanfare();
      }
    });
    renderer = new WarRoomMapRenderer(canvas, (nodeId) => {
      audio.unlockAndStartBgm();
      const opened = engine.inspectByNode(nodeId);
      if (opened) {
        const d = engine.state.activeDispatches.find(
          (item) => item.id === engine.state.inspectedDispatchId
        );
        if (d?.kind === "cable") {
          audio.playTelegraph();
        } else {
          audio.playParchment();
        }
      }
    });
    ui = new WarRoomUI({
      onStart: () => {
        audio.unlockAndStartBgm();
        audio.playStamp();
        engine.start();
      },
      onRestart: () => {
        audio.unlockAndStartBgm();
        audio.playStamp();
        engine.restart();
      },
      onToggleMute: () => {
        audio.unlockAndStartBgm();
        return audio.toggleMute();
      },
      onInspectDispatch: (id) => {
        audio.unlockAndStartBgm();
        if (id) {
          const d = engine.state.activeDispatches.find((item) => item.id === id);
          if (d?.kind === "cable") {
            audio.playTelegraph();
          } else {
            audio.playParchment();
          }
        }
        engine.inspectDispatch(id);
      },
      onChoosePolicy: (dispatchId, choiceId) => {
        audio.unlockAndStartBgm();
        audio.playStamp();
        engine.choosePolicy(dispatchId, choiceId);
      },
      onIssueEarlyProclamation: () => {
        audio.unlockAndStartBgm();
        audio.playStamp();
        engine.issueEarlyProclamation();
      }
    });
    ui.syncMuteButton(audio.isMuted());
    ui.render(engine.state);
    window.addEventListener("resize", () => renderer.resize());
    window.game = {
      get state() {
        return engine.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          engine.sim(dt);
          renderer.update(dt);
        }
        renderer.render(engine.state);
      },
      pause() {
        engine.pause();
      },
      resume() {
        engine.resume();
      },
      start() {
        engine.start();
      },
      restart() {
        engine.restart();
      },
      inspectDispatch(id) {
        engine.inspectDispatch(id);
      },
      choosePolicy(dispatchId, choiceId) {
        engine.choosePolicy(dispatchId, choiceId);
      },
      issueEarlyProclamation() {
        engine.issueEarlyProclamation();
      }
    };
    let lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.1, Math.max(1e-3, (ts - lastTs) / 1e3));
      lastTs = ts;
      if (!engine.state.paused) {
        engine.sim(dt);
        renderer.update(dt);
      }
      renderer.render(engine.state);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvZXZlbnRzLnRzIiwgIi4uL3NyYy9lbmdpbmUudHMiLCAiLi4vc3JjL21hcFJlbmRlcmVyLnRzIiwgIi4uL3NyYy91aS50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgV2FyUm9vbUF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgYmdtTG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNixcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY2FibGVzX2VtYW5jaXBhdGlvbl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtTG9hZGVkKSB7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IHRydWU7XG4gICAgICB2b2lkIHRoaXMubWFuYWdlclxuICAgICAgICAubG9hZCh7IGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fd2FyX3Jvb20ubXAzJyB9KVxuICAgICAgICAudGhlbigocmVzKSA9PiB7XG4gICAgICAgICAgaWYgKHJlcy5sb2FkZWQuaW5jbHVkZXMoJ2JnbScpICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogOTAwIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAvLyBHcmFjZWZ1bCBmYWxsYmFjayBpZiBhdWRpbyBkZWNvZGluZyB1bmF2YWlsYWJsZVxuICAgICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwcml2YXRlIGdldEN0eCgpOiB7IGN0eDogQXVkaW9Db250ZXh0OyBvdXQ6IEdhaW5Ob2RlIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKSkgcmV0dXJuIG51bGw7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMubWFuYWdlci5jb250ZXh0O1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFuYWdlci5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFvdXQpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGN0eCwgb3V0IH07XG4gIH1cblxuICAvKiogQ3Jpc3AgcGFyY2htZW50IHBhcGVyIHJ1c3RsZSB3aGVuIG9wZW5pbmcgYSBkaXNwYXRjaCAqL1xuICBwdWJsaWMgcGxheVBhcmNobWVudCgpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBkdXIgPSAwLjE2O1xuICAgIGNvbnN0IGJ1ZiA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgTWF0aC5mbG9vcihjdHguc2FtcGxlUmF0ZSAqIGR1ciksIGN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZGF0YS5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgZW52ID0gTWF0aC5zaW4oKGkgLyBkYXRhLmxlbmd0aCkgKiBNYXRoLlBJKTtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGVudiAqIDAuNDU7XG4gICAgfVxuICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBzcmMuYnVmZmVyID0gYnVmO1xuXG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2MDAsIG5vdyk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDk1MCwgbm93ICsgZHVyKTtcbiAgICBmaWx0ZXIuUS52YWx1ZSA9IDEuNDtcblxuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjMyLCBub3cgKyAwLjAzKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgZHVyKTtcblxuICAgIHNyYy5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgc3JjLnN0YXJ0KG5vdyk7XG4gICAgc3JjLnN0b3Aobm93ICsgZHVyKTtcbiAgfVxuXG4gIC8qKiBCcmFzcyB0ZWxlZ3JhcGgga2V5IE1vcnNlIHB1bHNlIHdoZW4gaW5zcGVjdGluZyBhIGRpcGxvbWF0aWMgY2FibGUgKi9cbiAgcHVibGljIHBsYXlUZWxlZ3JhcGgoKTogdm9pZCB7XG4gICAgY29uc3QgYXVkaW8gPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghYXVkaW8pIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBhdWRpbztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcGF0dGVybiA9IFswLCAwLjA2NSwgMC4xM107XG4gICAgZm9yIChjb25zdCBvZmZzZXQgb2YgcGF0dGVybikge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg4NDAsIG5vdyArIG9mZnNldCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIG9mZnNldCk7XG4gICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xOCwgbm93ICsgb2Zmc2V0ICsgMC4wMDYpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIG9mZnNldCArIDAuMDQ1KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgICBvc2Muc3RhcnQobm93ICsgb2Zmc2V0KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIG9mZnNldCArIDAuMDUpO1xuICAgIH1cbiAgfVxuXG4gIC8qKiBUYWN0aWxlIGhlYXZ5IHdheCBzZWFsIHN0YW1wIHRodWQgd2hlbiBjb21taXR0aW5nIGEgcG9saWN5ICovXG4gIHB1YmxpYyBwbGF5U3RhbXAoKTogdm9pZCB7XG4gICAgY29uc3QgYXVkaW8gPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghYXVkaW8pIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBhdWRpbztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTY1LCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg1Miwgbm93ICsgMC4xNCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuNDIsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTYpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMTcpO1xuXG4gICAgLy8gU3VidGxlIGNyaXNwIHBhcGVyIGNsaWNrIG9uIGltcGFjdFxuICAgIGNvbnN0IGNsaWNrID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBjbGlja0dhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGNsaWNrLnR5cGUgPSAnc3F1YXJlJztcbiAgICBjbGljay5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNDIwLCBub3cpO1xuICAgIGNsaWNrLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDEyMCwgbm93ICsgMC4wMyk7XG4gICAgY2xpY2tHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xMiwgbm93KTtcbiAgICBjbGlja0dhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjAzNSk7XG4gICAgY2xpY2suY29ubmVjdChjbGlja0dhaW4pO1xuICAgIGNsaWNrR2Fpbi5jb25uZWN0KG91dCk7XG4gICAgY2xpY2suc3RhcnQobm93KTtcbiAgICBjbGljay5zdG9wKG5vdyArIDAuMDQpO1xuICB9XG5cbiAgLyoqIENyaXNpcyBhbGVydCBicmFzcyBiZWxsIC8gd2FybmluZyBjaGltZSAqL1xuICBwdWJsaWMgcGxheUFsZXJ0KCk6IHZvaWQge1xuICAgIGNvbnN0IGF1ZGlvID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWF1ZGlvKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gYXVkaW87XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IGZyZXFzID0gWzMzMCwgMzExLjEzXTtcbiAgICBmcmVxcy5mb3JFYWNoKChmLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZiwgbm93ICsgaWR4ICogMC4xNCk7XG4gICAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICAgIGZpbHRlci5mcmVxdWVuY3kudmFsdWUgPSA5MDA7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGlkeCAqIDAuMTQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTYsIG5vdyArIGlkeCAqIDAuMTQgKyAwLjAyKTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBpZHggKiAwLjE0ICsgMC4zMik7XG4gICAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpZHggKiAwLjE0KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIGlkeCAqIDAuMTQgKyAwLjM0KTtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKiBSZXNvbmFudCBicmFzcyBjaG9yZCBmb3IgRW1hbmNpcGF0aW9uIFByb2NsYW1hdGlvbiBvciBWaWN0b3J5ICovXG4gIHB1YmxpYyBwbGF5RmFuZmFyZSgpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBub3RlcyA9IFsyNjEuNjMsIDMyOS42MywgMzkyLjAsIDUyMy4yNV07XG4gICAgbm90ZXMuZm9yRWFjaCgoZnJlcSwgaSkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cgKyBpICogMC4wNTUpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnZhbHVlID0gMTQwMDtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgaSAqIDAuMDU1KTtcbiAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjE0LCBub3cgKyBpICogMC4wNTUgKyAwLjA2KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBpICogMC4wNTUgKyAwLjkpO1xuICAgICAgb3NjLmNvbm5lY3QoZmlsdGVyKTtcbiAgICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgICBvc2Muc3RhcnQobm93ICsgaSAqIDAuMDU1KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIGkgKiAwLjA1NSArIDAuOTUpO1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBEaXNwYXRjaEl0ZW0sIFR1cm5EZWZpbml0aW9uIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBDQU1QQUlHTl9UVVJOUzogVHVybkRlZmluaXRpb25bXSA9IFtcbiAge1xuICAgIGluZGV4OiAwLFxuICAgIGRhdGU6ICdNQVkgMTg2MScsXG4gICAgc2hvcnRZZWFyOiAnMTg2MScsXG4gICAgcGhhc2VUaXRsZTogJ0ZvcnQgTW9ucm9lIENvbnRyYWJhbmQnLFxuICAgIGRpc3BhdGNoZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0MV9jb250cmFiYW5kJyxcbiAgICAgICAga2luZDogJ3BhcmNobWVudCcsXG4gICAgICAgIG9yaWdpbjogJ2ZvcnRfbW9ucm9lJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdGb3J0IE1vbnJvZSwgVkEnLFxuICAgICAgICBzZW5kZXI6ICdEZXBhcnRtZW50IG9mIFZpcmdpbmlhIENvbW1hbmQnLFxuICAgICAgICBkYXRlOiAnTWF5IDI0LCAxODYxJyxcbiAgICAgICAgdGl0bGU6ICdGcmVlZG9tIFNlZWtlcnMgYXQgRm9ydCBNb25yb2UnLFxuICAgICAgICB0ZWFzZXI6ICdTZWxmLWVtYW5jaXBhdGVkIG1lbiByZWFjaCBVbmlvbiBsaW5lczsgYSBDb25mZWRlcmF0ZSBvZmZpY2VyIGRlbWFuZHMgdGhlaXIgcmV0dXJuLicsXG4gICAgICAgIGJvZHk6ICdUaHJlZSBlbnNsYXZlZCBtZW4gZm9yY2VkIHRvIGJ1aWxkIENvbmZlZGVyYXRlIGVhcnRod29ya3MgaGF2ZSBlc2NhcGVkIHRvIEZvcnQgTW9ucm9lIHNlZWtpbmcgc2FuY3R1YXJ5LiBBIENvbmZlZGVyYXRlIGFnZW50IGFycml2ZXMgdW5kZXIgZmxhZyBvZiB0cnVjZSBjaXRpbmcgdGhlIEZ1Z2l0aXZlIFNsYXZlIEFjdC4gSHVuZHJlZHMgbW9yZSBmcmVlZG9tIHNlZWtlcnMgYXJlIGdhdGhlcmluZyBuZWFyIHRoZSBwZXJpbWV0ZXIuJyxcbiAgICAgICAgYWR2aXNvck5vdGU6ICdDYWJpbmV0IENvdW5zZWw6IERlY2xhcmluZyB0aGVtIFwiQ29udHJhYmFuZCBvZiBXYXJcIiB0dXJucyBDb25mZWRlcmF0ZSBsZWdhbCBjbGFpbXMgYWdhaW5zdCB0aGVtIHdpdGhvdXQgZm9ybWFsbHkgb3ZlcnR1cm5pbmcgYm9yZGVyLXN0YXRlIGxhdy4nLFxuICAgICAgICBjaG9pY2VzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdkZWNsYXJlX2NvbnRyYWJhbmQnLFxuICAgICAgICAgICAgbGFiZWw6ICdEZWNsYXJlIFRoZW0gXCJDb250cmFiYW5kIG9mIFdhclwiJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnUmVmdXNlIHJldHVybiwgc2hlbHRlciBmcmVlZG9tIHNlZWtlcnMsIGFuZCBlbXBsb3kgdGhlbSBpbiBVbmlvbiBsb2dpc3RpY3MuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnQ2FiaW5ldCArOCcsICdCb3JkZXIgLTYnLCAnVVNDVCArNCwwMDAnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgY2FiaW5ldDogOCwgYm9yZGVyQ29hbGl0aW9uOiAtNiwgdXNjdDogNDAwMCB9LFxuICAgICAgICAgICAgZW5hYmxlc1VzY3RHcm93dGg6IDI1MDAsXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdDb250cmFiYW5kIERvY3RyaW5lIEVzdGFibGlzaGVkJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnRm9ydCBNb25yb2UgYmVjb21lcyBhIGJlYWNvbiBvZiBsaWJlcnR5LiBUaG91c2FuZHMgb2YgZnJlZWRvbSBzZWVrZXJzIHdlYWtlbiBDb25mZWRlcmF0ZSBsYWJvciBhbmQgYm9sc3RlciBVbmlvbiBjYW1wcy4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0VzdGFibGlzaGVkIFwiQ29udHJhYmFuZCBvZiBXYXJcIiBzYW5jdHVhcnkgYXQgRm9ydCBNb25yb2UuJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncXVpZXRfc2FuY3R1YXJ5JyxcbiAgICAgICAgICAgIGxhYmVsOiAnR3JhbnQgUXVpZXQgRmllbGQgRGlzY3JldGlvbicsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ0F2b2lkIGEgZm9ybWFsIHJ1bGluZyB3aGlsZSBhbGxvd2luZyBjb21tYW5kZXJzIHRvIGtlZXAgZXNjYXBlZCBsYWJvcmVycy4nLFxuICAgICAgICAgICAgdGFnczogWydDYWJpbmV0ICszJywgJ0JvcmRlciAtMicsICdVU0NUICsxLDUwMCddLFxuICAgICAgICAgICAgZWZmZWN0czogeyBjYWJpbmV0OiAzLCBib3JkZXJDb2FsaXRpb246IC0yLCB1c2N0OiAxNTAwIH0sXG4gICAgICAgICAgICBlbmFibGVzVXNjdEdyb3d0aDogMTAwMCxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ1F1aWV0IEZpZWxkIEFjY29tbW9kYXRpb24nLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdCb3JkZXItc3RhdGUgbmVydmVzIHJlbWFpbiBzdGVhZHksIHRob3VnaCBpbmNvbnNpc3RlbnQgY2FtcCBvcmRlcnMgbGVhdmUgZnJlZWRvbSBzZWVrZXJzIGluIGxlZ2FsIGxpbWJvLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnUGVybWl0dGVkIGluZm9ybWFsIGZpZWxkIHNhbmN0dWFyeSBmb3IgZnJlZWRvbSBzZWVrZXJzLicsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JldHVybl9mdWdpdGl2ZXMnLFxuICAgICAgICAgICAgbGFiZWw6ICdFbmZvcmNlIFN0cmljdCBGdWdpdGl2ZSBSZXR1cm4nLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdPcmRlciBjb21tYW5kZXJzIHRvIGhvbm9yIHByZXdhciBwcm9wZXJ0eSBzdGF0dXRlcyB0byByZWFzc3VyZSBsb3lhbCBzbGF2ZWhvbGRlcnMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnQm9yZGVyICsxMCcsICdDYWJpbmV0IC0xMCcsICdFdXJvIFJpc2sgKzUnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgYm9yZGVyQ29hbGl0aW9uOiAxMCwgY2FiaW5ldDogLTEwLCBldXJvUmlzazogNSB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnQWJvbGl0aW9uaXN0IE91dHJhZ2UgaW4gQ29uZ3Jlc3MnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdCb3JkZXIgZ292ZXJub3JzIGFwcGxhdWQgeW91ciByZXN0cmFpbnQsIGJ1dCBOb3J0aGVybiBuZXdzcGFwZXJzIGFuZCBhbnRpLXNsYXZlcnkgQnJpdG9ucyByZWNvaWwgYXQgVW5pb24gZW5mb3JjZW1lbnQgb2YgYm9uZGFnZS4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0VuZm9yY2VkIEZ1Z2l0aXZlIFNsYXZlIHJldHVybnMgdG8gc29vdGhlIEJvcmRlciBTdGF0ZXMuJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgZGF0ZTogJ05PViAxODYxJyxcbiAgICBzaG9ydFllYXI6ICcxODYxJyxcbiAgICBwaGFzZVRpdGxlOiAnVHJlbnQgQWZmYWlyICYgQm9yZGVyIFBhY3QnLFxuICAgIGRpc3BhdGNoZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0Ml90cmVudCcsXG4gICAgICAgIGtpbmQ6ICdjYWJsZScsXG4gICAgICAgIG9yaWdpbjogJ2xvbmRvbicsXG4gICAgICAgIG9yaWdpbkxhYmVsOiAnTG9uZG9uLCBCcml0YWluJyxcbiAgICAgICAgc2VuZGVyOiAnVHJhbnNhdGxhbnRpYyBEaXBsb21hdGljIENhYmxlJyxcbiAgICAgICAgZGF0ZTogJ05vdmVtYmVyIDI5LCAxODYxJyxcbiAgICAgICAgdGl0bGU6ICdUaGUgVHJlbnQgQWZmYWlyICYgQmxvY2thZGUgRnJpY3Rpb24nLFxuICAgICAgICB0ZWFzZXI6ICdVbmlvbiBuYXZhbCBvZmZpY2VycyBzZWl6ZWQgQ29uZmVkZXJhdGUgZW52b3lzIGZyb20gYSBCcml0aXNoIG1haWwgc3RlYW1lcjsgTG9uZG9uIHRocmVhdGVucyB3YXIuJyxcbiAgICAgICAgYm9keTogJ1RoZSBCcml0aXNoIEZvcmVpZ24gT2ZmaWNlIGhhcyBkaXNwYXRjaGVkIHRyb29wcyB0byBDYW5hZGEgYW5kIGRlbWFuZHMgdGhlIGltbWVkaWF0ZSByZWxlYXNlIG9mIHR3byBDb25mZWRlcmF0ZSBjb21taXNzaW9uZXJzIHB1bGxlZCBvZmYgdGhlIFJNUyBUcmVudC4gV2FyIHdpdGggQnJpdGFpbiB3b3VsZCBzaGF0dGVyIHRoZSBVbmlvbiBuYXZhbCBibG9ja2FkZSBvdmVybmlnaHQuJyxcbiAgICAgICAgYWR2aXNvck5vdGU6ICdTdGF0ZSBEZXBhcnRtZW50OiBcIk9uZSB3YXIgYXQgYSB0aW1lLlwiIEJhY2tpbmcgZG93biBzdGluZ3MgTm9ydGhlcm4gcHJpZGUsIHlldCBwcmV2ZW50cyBpbW1lZGlhdGUgQnJpdGlzaCBpbnRlcnZlbnRpb24uJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmVsZWFzZV9lbnZveXMnLFxuICAgICAgICAgICAgbGFiZWw6ICdSZWxlYXNlIEVudm95cyAmIENpdGUgTWFyaXRpbWUgTmV1dHJhbGl0eScsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ0Rpc2F2b3cgdGhlIHVuYXV0aG9yaXplZCBzZWl6dXJlIGFuZCBkZS1lc2NhbGF0ZSB3aXRoIExvbmRvbi4nLFxuICAgICAgICAgICAgdGFnczogWydFdXJvIFJpc2sgLTE2JywgJ0NhYmluZXQgLTUnLCAnVHJlYXN1cnkgKzQnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgZXVyb1Jpc2s6IC0xNiwgY2FiaW5ldDogLTUsIHRyZWFzdXJ5OiA0IH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdBdGxhbnRpYyBDcmlzaXMgRGVmdXNlZCcsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ0xvbmRvbiBzdGFuZHMgZG93biBpdHMgd2FyIHByZXBhcmF0aW9ucy4gVGhlIFVuaW9uIGJsb2NrYWRlIGhvbGRzIGZpcm0sIGFuZCBBdGxhbnRpYyBjcmVkaXQgbWFya2V0cyBzdGVhZHkuJyxcbiAgICAgICAgICAgIGxvZ1N1bW1hcnk6ICdEZWZ1c2VkIHRoZSBUcmVudCBBZmZhaXIgYnkgcmVsZWFzaW5nIENvbmZlZGVyYXRlIGVudm95cy4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdzdGFsbF9hcmJpdHJhdGlvbicsXG4gICAgICAgICAgICBsYWJlbDogJ0RlbWFuZCBEcmF3bi1PdXQgTWFyaXRpbWUgQXJiaXRyYXRpb24nLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdIb2xkIHRoZSBlbnZveXMgd2hpbGUgcHJvcG9zaW5nIGEgam9pbnQgbGVnYWwgY29tbWlzc2lvbi4nLFxuICAgICAgICAgICAgdGFnczogWydFdXJvIFJpc2sgKzEyJywgJ0NhYmluZXQgKzQnLCAnVHJlYXN1cnkgLTYnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgZXVyb1Jpc2s6IDEyLCBjYWJpbmV0OiA0LCB0cmVhc3VyeTogLTYgfSxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ1JveWFsIE5hdnkgTW9iaWxpemVzJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnQnJpdGlzaCB3YXJzaGlwcyBlc2NvcnQgYmxvY2thZGUgcnVubmVycyBpbnRvIE5hc3NhdTsgTG9uZG9uIGVkZ2VzIGRhbmdlcm91c2x5IGNsb3NlIHRvIGZvcm1hbCByZWNvZ25pdGlvbi4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ1N0YWxsZWQgb3ZlciB0aGUgVHJlbnQgQWZmYWlyLCByYWlzaW5nIEJyaXRpc2ggd2FyIHRlbnNpb25zLicsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndDJfYm9yZGVyX3BhY3QnLFxuICAgICAgICBraW5kOiAncGFyY2htZW50JyxcbiAgICAgICAgb3JpZ2luOiAnYm9yZGVyX3N0YXRlcycsXG4gICAgICAgIG9yaWdpbkxhYmVsOiAnTG91aXN2aWxsZSAmIEJhbHRpbW9yZScsXG4gICAgICAgIHNlbmRlcjogJ0JvcmRlci1TdGF0ZSBMZWdpc2xhdGl2ZSBDYXVjdXMnLFxuICAgICAgICBkYXRlOiAnRGVjZW1iZXIgNCwgMTg2MScsXG4gICAgICAgIHRpdGxlOiAnQm9yZGVyLVN0YXRlIENvYWxpdGlvbiBEZW1hbmQnLFxuICAgICAgICB0ZWFzZXI6ICdNYXJ5bGFuZCwgS2VudHVja3ksIGFuZCBNaXNzb3VyaSBnb3Zlcm5vcnMgd2FybiBhZ2FpbnN0IHByZW1hdHVyZSBlbWFuY2lwYXRpb24gb3JkZXJzLicsXG4gICAgICAgIGJvZHk6ICdMb3lhbGlzdHMgaW4gS2VudHVja3kgYW5kIE1pc3NvdXJpIGhvbGQgZnJhZ2lsZSBtYWpvcml0aWVzLiBUaGV5IGNvbnRyb2wgdGhlIE9oaW8gUml2ZXIgYW5kIGVuY2lyY2xlIFdhc2hpbmd0b24gaXRzZWxmLiBUaGVpciBkZWxlZ2F0aW9ucyBkZW1hbmQgYSBjbGVhciBwbGVkZ2UgYmVmb3JlIHdpbnRlciBhcHByb3ByaWF0aW9ucy4nLFxuICAgICAgICBhZHZpc29yTm90ZTogJ1BvbGl0aWNhbCBEZXNrOiBJZiBCb3JkZXItU3RhdGUgQ29hbGl0aW9uIGRyb3BzIGJlbG93IDM1JSwgcG9saXRpY2FsIGZyYWN0dXJlIHdpbGwgZGVzdGFiaWxpemUgdGhlIGVudGlyZSBDYWJpbmV0LicsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2NvbXBlbnNhdGVkX3RhbGtzJyxcbiAgICAgICAgICAgIGxhYmVsOiAnUHJvcG9zZSBHcmFkdWFsIENvbXBlbnNhdGVkIEVtYW5jaXBhdGlvbicsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ09mZmVyIGZlZGVyYWwgdHJlYXN1cnkgYm9uZHMgdG8gYm9yZGVyIHN0YXRlcyB0aGF0IGFkb3B0IGdyYWR1YWwgYWJvbGl0aW9uLicsXG4gICAgICAgICAgICB0YWdzOiBbJ0JvcmRlciArOCcsICdUcmVhc3VyeSAtOCcsICdDYWJpbmV0ICs1J10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGJvcmRlckNvYWxpdGlvbjogOCwgdHJlYXN1cnk6IC04LCBjYWJpbmV0OiA1IH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdDb2FsaXRpb24gQnJpZGdlcyBTdHJlbmd0aGVuZWQnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdCb3JkZXIgbW9kZXJhdGVzIHdlbGNvbWUgdGhlIHJlc3BlY3RmdWwgZmVkZXJhbCBvZmZlciwgYnV5aW5nIHByZWNpb3VzIHRpbWUgZm9yIFVuaW9uIGFybXMgdG8gYWR2YW5jZS4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ09mZmVyZWQgY29tcGVuc2F0ZWQgZ3JhZHVhbCBlbWFuY2lwYXRpb24gdG8gQm9yZGVyIFN0YXRlcy4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICd1bmlvbl9vbmx5X3BsZWRnZScsXG4gICAgICAgICAgICBsYWJlbDogJ1BsZWRnZSBTdHJpY3QgV2FyIGZvciBVbmlvbiBBbG9uZScsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1JlYXNzdXJlIGJvcmRlciBsZWdpc2xhdHVyZXMgdGhhdCBmZWRlcmFsIGFybXMgd2lsbCBub3QgdG91Y2ggZG9tZXN0aWMgaW5zdGl0dXRpb25zLicsXG4gICAgICAgICAgICB0YWdzOiBbJ0JvcmRlciArMTQnLCAnQ2FiaW5ldCAtNicsICdFdXJvIFJpc2sgKzYnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgYm9yZGVyQ29hbGl0aW9uOiAxNCwgY2FiaW5ldDogLTYsIGV1cm9SaXNrOiA2IH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdCb3JkZXIgU3RhdGVzIFN0ZWFkaWVkJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnS2VudHVja3kgYW5kIE1hcnlsYW5kIHJlbWFpbiBmaXJtbHkgaW4gdGhlIFVuaW9uIGZvbGQsIHRob3VnaCBFdXJvcGVhbiBvYnNlcnZlcnMgc2VlIG5vIG1vcmFsIHJlYXNvbiB0byBvcHBvc2UgU291dGhlcm4gaW5kZXBlbmRlbmNlLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnUGxlZGdlZCBhIFVuaW9uLW9ubHkgd2FyIHRvIHNlY3VyZSBCb3JkZXItU3RhdGUgbG95YWx0eS4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdtYXJ0aWFsX2NyYWNrZG93bicsXG4gICAgICAgICAgICBsYWJlbDogJ0VuZm9yY2UgRmVkZXJhbCBNYXJ0aWFsIEF1dGhvcml0eScsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ0FycmVzdCBzZWNlc3Npb25pc3QgbGVnaXNsYXRvcnMgYW5kIGJ5cGFzcyBzdGF0ZSBnb3Zlcm5vcnMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnQm9yZGVyIC0xMicsICdDYWJpbmV0ICs0JywgJ1RyZWFzdXJ5IC00J10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGJvcmRlckNvYWxpdGlvbjogLTEyLCBjYWJpbmV0OiA0LCB0cmVhc3VyeTogLTQgfSxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ0JpdHRlciBCb3JkZXIgUmVzZW50bWVudCcsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ1JhaWwgbGluZXMgdG8gV2FzaGluZ3RvbiBzdGF5IG9wZW4sIGJ1dCBsb2NhbCByZXNlbnRtZW50IGRlZXBlbnMgYWNyb3NzIE1hcnlsYW5kIGFuZCBNaXNzb3VyaS4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ1VzZWQgbWFydGlhbCBsYXcgdG8gaG9sZCBCb3JkZXItU3RhdGUgcmFpbCBjb3JyaWRvcnMuJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDIsXG4gICAgZGF0ZTogJ0FQUiAxODYyJyxcbiAgICBzaG9ydFllYXI6ICcxODYyJyxcbiAgICBwaGFzZVRpdGxlOiAnV2FyIEJvbmRzICYgQ290dG9uIEZhbWluZScsXG4gICAgZGlzcGF0Y2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3QzX2JvbmRzJyxcbiAgICAgICAga2luZDogJ3BhcmNobWVudCcsXG4gICAgICAgIG9yaWdpbjogJ25ld195b3JrJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdOZXcgWW9yayBGaW5hbmNpYWwgRGVzaycsXG4gICAgICAgIHNlbmRlcjogJ1RyZWFzdXJ5IERlcGFydG1lbnQnLFxuICAgICAgICBkYXRlOiAnQXByaWwgMTIsIDE4NjInLFxuICAgICAgICB0aXRsZTogJ1dhciBCb25kIENydW5jaCAmIFJldmVudWUgRGlzcHV0ZScsXG4gICAgICAgIHRlYXNlcjogJ01vdW50aW5nIGFybWllcyBkcmFpbiBzcGVjaWUgcmVzZXJ2ZXMgd2hpbGUgbm9ydGhlcm4gYmFua3MgYmFsayBhdCBsb3ctaW50ZXJlc3Qgbm90ZXMuJyxcbiAgICAgICAgYm9keTogJ0Z1bmRpbmcgYSBjb250aW5lbnRhbCBhcm15IGFuZCBjb2FzdGFsIGJsb2NrYWRlIGNvc3RzIHR3byBtaWxsaW9uIGRvbGxhcnMgYSBkYXkuIE5ldyBZb3JrIGZpbmFuY2llcnMgd2FybiBvZiBhIHdhciBib25kIGNydW5jaCB1bmxlc3MgQ29uZ3Jlc3MgcGFzc2VzIGJvbGQgY3VycmVuY3kgYW5kIHRheCByZWZvcm1zLicsXG4gICAgICAgIGFkdmlzb3JOb3RlOiAnVHJlYXN1cnkgRGVzazogS2VlcGluZyBXYXIgVHJlYXN1cnkgYWJvdmUgMjUlIHByZXZlbnRzIGVtZXJnZW5jeSBzdXBwbHkgaGFsdHMgYW5kIGNyZWRpdCBwYW5pY3MuJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZ3JlZW5iYWNrc19ib25kcycsXG4gICAgICAgICAgICBsYWJlbDogJ0lzc3VlIEdyZWVuYmFja3MgJiBQb3B1bGFyIDUtMjAgV2FyIEJvbmRzJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnQ3JlYXRlIGxlZ2FsLXRlbmRlciBjdXJyZW5jeSBhbmQgc2VsbCBib25kcyBkaXJlY3RseSB0byBjaXRpemVucy4nLFxuICAgICAgICAgICAgdGFnczogWydUcmVhc3VyeSArMjAnLCAnQ2FiaW5ldCArNCcsICdCb3JkZXIgLTInXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgdHJlYXN1cnk6IDIwLCBjYWJpbmV0OiA0LCBib3JkZXJDb2FsaXRpb246IC0yIH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdDaXRpemVucyBSYWxseSB0byBXYXIgQm9uZHMnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdTbWFsbCBpbnZlc3RvcnMgYWNyb3NzIHRoZSBOb3J0aCBwdXJjaGFzZSB3YXIgYm9uZHMsIHN0YWJpbGl6aW5nIFVuaW9uIGxvZ2lzdGljcyBhbmQgYXJteSBwYXlyb2xscy4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0xhdW5jaGVkIExlZ2FsIFRlbmRlciBHcmVlbmJhY2tzIGFuZCBwb3B1bGFyIFdhciBCb25kcy4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdoZWF2eV9leGNpc2UnLFxuICAgICAgICAgICAgbGFiZWw6ICdFbmFjdCBTdGVlcCBXYXJ0aW1lIFRheGVzICYgVGFyaWZmcycsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1RheCBpbmNvbWVzLCBtYW51ZmFjdHVyZXMsIGFuZCBpbXBvcnRzIHRvIGZ1bmQgdGhlIHdhciBpbiBoYXJkIGNvaW4uJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnVHJlYXN1cnkgKzE2JywgJ0NhYmluZXQgLTcnLCAnRXVybyBSaXNrICs1J10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IHRyZWFzdXJ5OiAxNiwgY2FiaW5ldDogLTcsIGV1cm9SaXNrOiA1IH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdUYXggRGlzcHV0ZXMgRmxhcmUnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdUcmVhc3VyeSBjb2ZmZXJzIHJlZmlsbCwgdGhvdWdoIEV1cm9wZWFuIG1lcmNoYW50cyBicmlzdGxlIGF0IGhpZ2hlciB0YXJpZmZzIGFuZCBub3J0aGVybiB0YXhwYXllcnMgZ3J1bWJsZS4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0ltcG9zZWQgc3RlZXAgd2FydGltZSB0YXhlcyBhbmQgcHJvdGVjdGl2ZSB0YXJpZmZzLicsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndDNfY290dG9uJyxcbiAgICAgICAga2luZDogJ2NhYmxlJyxcbiAgICAgICAgb3JpZ2luOiAncGFyaXMnLFxuICAgICAgICBvcmlnaW5MYWJlbDogJ1BhcmlzICYgTG9uZG9uJyxcbiAgICAgICAgc2VuZGVyOiAnRXVyb3BlYW4gRW52b3kgQ2FibGUnLFxuICAgICAgICBkYXRlOiAnTWF5IDMsIDE4NjInLFxuICAgICAgICB0aXRsZTogJ0NvdHRvbiBFbWJhcmdvICYgTWlsbCBVbnJlc3QnLFxuICAgICAgICB0ZWFzZXI6ICdDb25mZWRlcmF0ZSBjb3R0b24gZW1iYXJnb2VzIGlkbGUgdGV4dGlsZSBtaWxscyBpbiBMYW5jYXNoaXJlIGFuZCBMeW9uOyBGcmFuY2UgdXJnZXMgam9pbnQgbWVkaWF0aW9uLicsXG4gICAgICAgIGJvZHk6ICdUaGUgRnJlbmNoIEltcGVyaWFsIE1pbmlzdHJ5IHByb3Bvc2VzIGpvaW50IEZyYW5jby1Ccml0aXNoIG1lZGlhdGlvbiB0byBicmVhayB0aGUgVW5pb24gYmxvY2thZGUgYW5kIHJlc3RvcmUgU291dGhlcm4gY290dG9uIHNoaXBtZW50cy4gTG9uZG9uIGhlc2l0YXRlc1x1MjAxNHdhdGNoaW5nIGNsb3NlbHkgd2hldGhlciB0aGUgVW5pb24gY2FuIHdpbiBvbiB0aGUgYmF0dGxlZmllbGQuJyxcbiAgICAgICAgYWR2aXNvck5vdGU6ICdEaXBsb21hdGljIERlc2s6IEVjb25vbWljIHByZXNzdXJlIGFsb25lIGZ1ZWxzIEV1cm9wZWFuIGludGVydmVudGlvbiB1bnRpbCB0aGUgVW5pb24gZ2l2ZXMgRXVyb3BlIGEgZGVjaXNpdmUgbW9yYWwgYW5kIG1pbGl0YXJ5IHJlYXNvbiB0byBzdGF5IG91dC4nLFxuICAgICAgICBjaG9pY2VzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdncmFpbl9kaXBsb21hY3knLFxuICAgICAgICAgICAgbGFiZWw6ICdFeHBlZGl0ZSBOb3J0aGVybiBHcmFpbiBFeHBvcnRzICYgRW52b3lzJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnTGV2ZXJhZ2UgQnJpdGFpblx1MjAxOXMgZGVwZW5kZW5jZSBvbiBNaWR3ZXN0ZXJuIHdoZWF0IHRvIGNvdW50ZXIgS2luZyBDb3R0b24uJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnRXVybyBSaXNrIC0xMCcsICdUcmVhc3VyeSAtOSddLFxuICAgICAgICAgICAgZWZmZWN0czogeyBldXJvUmlzazogLTEwLCB0cmVhc3VyeTogLTkgfSxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ0tpbmcgQ29ybiBDb3VudGVycyBLaW5nIENvdHRvbicsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ1N1YnNpZGl6ZWQgZ3JhaW4gc2hpcG1lbnRzIHJlbWluZCBMb25kb24gdGhhdCB3YXIgd2l0aCB0aGUgVW5pb24gd291bGQgc3RhcnZlIEJyaXRpc2ggY2l0aWVzLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnVXNlZCBNaWR3ZXN0ZXJuIGdyYWluIGRpcGxvbWFjeSB0byBjb3VudGVyIENvbmZlZGVyYXRlIGNvdHRvbi4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICd0aWdodGVuX2Jsb2NrYWRlJyxcbiAgICAgICAgICAgIGxhYmVsOiAnRXhwYW5kIE5hdmFsIEJsb2NrYWRlICYgU2VpemUgUnVubmVycycsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ0RlcGxveSBhZGRpdGlvbmFsIGd1bmJvYXRzIG9mZiBDaGFybGVzdG9uIGFuZCBTYXZhbm5haC4nLFxuICAgICAgICAgICAgdGFnczogWydFdXJvIFJpc2sgKzgnLCAnVHJlYXN1cnkgLTUnLCAnQ2FiaW5ldCArNiddLFxuICAgICAgICAgICAgZWZmZWN0czogeyBldXJvUmlzazogOCwgdHJlYXN1cnk6IC01LCBjYWJpbmV0OiA2IH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdCbG9ja2FkZSBTdHJhbmdsZXMgUmViZWwgVHJhZGUnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdDb25mZWRlcmF0ZSBjdXN0b21zIHJldmVudWVzIHBsdW5nZSwgdGhvdWdoIG5ldXRyYWwgQnJpdGlzaCBzaGlwcGVycyBmaWxlIGZ1cmlvdXMgZGlwbG9tYXRpYyBwcm90ZXN0cy4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ1RpZ2h0ZW5lZCB0aGUgU291dGhlcm4gYmxvY2thZGUgZGVzcGl0ZSBFdXJvcGVhbiBmcmljdGlvbi4nLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMyxcbiAgICBkYXRlOiAnSlVMIDE4NjInLFxuICAgIHNob3J0WWVhcjogJzE4NjInLFxuICAgIHBoYXNlVGl0bGU6ICdDb25maXNjYXRpb24gJiBEcmFmdCBDYWJpbmV0JyxcbiAgICBkaXNwYXRjaGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAndDRfY29uZmlzY2F0aW9uJyxcbiAgICAgICAga2luZDogJ3BhcmNobWVudCcsXG4gICAgICAgIG9yaWdpbjogJ3dhc2hpbmd0b24nLFxuICAgICAgICBvcmlnaW5MYWJlbDogJ1dhc2hpbmd0b24sIEQuQy4nLFxuICAgICAgICBzZW5kZXI6ICdKb2ludCBDYWJpbmV0IFNlc3Npb24nLFxuICAgICAgICBkYXRlOiAnSnVseSAyMiwgMTg2MicsXG4gICAgICAgIHRpdGxlOiAnVGhlIFNlY3JldCBFbWFuY2lwYXRpb24gRHJhZnQnLFxuICAgICAgICB0ZWFzZXI6ICdBZnRlciB0aGUgU2Vjb25kIENvbmZpc2NhdGlvbiBBY3QsIHRoZSBDYWJpbmV0IGRlYmF0ZXMgd2hlbiB0byBwcm9jbGFpbSBlbWFuY2lwYXRpb24uJyxcbiAgICAgICAgYm9keTogJ1VuaW9uIG9mZmVuc2l2ZXMgaW4gVmlyZ2luaWEgaGF2ZSBzdGFsbGVkLCBhbmQgRXVyb3BlYW4gcmVjb2duaXRpb24gcmlzayBpcyBjbGltYmluZy4gSW5zaWRlIHRoZSBDYWJpbmV0IHJvb20sIGEgZHJhZnQgRW1hbmNpcGF0aW9uIFByb2NsYW1hdGlvbiBsaWVzIG9uIHRoZSB0YWJsZS4gVGhlIFNlY3JldGFyeSBvZiBTdGF0ZSB3YXJuczogaXNzdWluZyBpdCBhbWlkIG1pbGl0YXJ5IHJldHJlYXQgd2lsbCBsb29rIGxpa2UgXCJvdXIgbGFzdCBzaHJpZWsgb24gdGhlIHJldHJlYXQuXCInLFxuICAgICAgICBhZHZpc29yTm90ZTogJ1N0cmF0ZWdpYyBXYXJuaW5nOiBJc3N1aW5nIEVtYW5jaXBhdGlvbiBCRUZPUkUgYSBtYWpvciBiYXR0bGVmaWVsZCB2aWN0b3J5IHRyaWdnZXJzIHNldmVyZSBib3JkZXItc3RhdGUgYmFja2xhc2ggYW5kIHdlYWsgRXVyb3BlYW4gZGV0ZXJyZW5jZS4gV2FpdGluZyBmb3IgYSB2aWN0b3J5IG1ha2VzIGl0IGRlY2lzaXZlLicsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2hvbGRfZm9yX3ZpY3RvcnknLFxuICAgICAgICAgICAgbGFiZWw6ICdIb2xkIHRoZSBQcm9jbGFtYXRpb24gVW50aWwgYSBCYXR0bGVmaWVsZCBWaWN0b3J5JyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnQXBwcm92ZSB0aGUgZHJhZnQgcHJpdmF0ZWx5LCBleHBhbmQgY29udHJhYmFuZCBsYWJvciwgYW5kIGF3YWl0IG1pbGl0YXJ5IG1vbWVudHVtLicsXG4gICAgICAgICAgICB0YWdzOiBbJ0NhYmluZXQgKzYnLCAnQm9yZGVyICs0JywgJ1VTQ1QgKzQsMDAwJ10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGNhYmluZXQ6IDYsIGJvcmRlckNvYWxpdGlvbjogNCwgdXNjdDogNDAwMCB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnQ2FiaW5ldCBBd2FpdHMgdGhlIFR1cm5pbmcgUG9pbnQnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdUaGUgZHJhZnQgaXMgbG9ja2VkIGluIHRoZSBDYWJpbmV0IGRlc2suIEV2ZXJ5IGRpc3BhdGNoIGZyb20gTWFyeWxhbmQgYW5kIFZpcmdpbmlhIGlzIG5vdyB3YXRjaGVkIHdpdGggdXJnZW50IGFudGljaXBhdGlvbi4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0RyYWZ0ZWQgRW1hbmNpcGF0aW9uIHByaXZhdGVseSBhbmQgd2FpdGVkIGZvciBhIGJhdHRsZWZpZWxkIHZpY3RvcnkuJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXNzdWVfcHJlbWF0dXJlbHknLFxuICAgICAgICAgICAgbGFiZWw6ICdJc3N1ZSB0aGUgUHJvY2xhbWF0aW9uIEltbWVkaWF0ZWx5IChObyBWaWN0b3J5IFlldCknLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdQcm9jbGFpbSBhYm9saXRpb24gbm93IGRlc3BpdGUgcmVjZW50IFVuaW9uIHNldGJhY2tzIG9uIHRoZSBQZW5pbnN1bGEuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnQm9yZGVyIC0yNCcsICdDYWJpbmV0IC0xMicsICdFdXJvIFJpc2sgLTgnLCAnVVNDVCArMTQsMDAwJ10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGJvcmRlckNvYWxpdGlvbjogLTI0LCBjYWJpbmV0OiAtMTIsIGV1cm9SaXNrOiAtOCwgdXNjdDogMTQwMDAgfSxcbiAgICAgICAgICAgIGlzc3Vlc0VtYW5jaXBhdGlvbjogJ2Z1bGwnLFxuICAgICAgICAgICAgZW5hYmxlc1VzY3RHcm93dGg6IDEwMDAwLFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnUHJlbWF0dXJlIFByb2NsYW1hdGlvbiBCYWNrbGFzaCEnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdJc3N1ZWQgZHVyaW5nIHJldHJlYXQsIHRoZSBkZWNyZWUgc3BhcmtzIGZpZXJjZSBib3JkZXItc3RhdGUgcG9saXRpY2FsIGZyYWN0dXJlIGFuZCBza2VwdGljcyBpbiBMb25kb24gZGlzbWlzcyBpdCBhcyBhIGRlc3BlcmF0ZSBnZXN0dXJlLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnSXNzdWVkIEVtYW5jaXBhdGlvbiBwcmVtYXR1cmVseSBiZWZvcmUgYSBiYXR0bGVmaWVsZCB2aWN0b3J5LicsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiA0LFxuICAgIGRhdGU6ICdTRVAgMTg2MicsXG4gICAgc2hvcnRZZWFyOiAnMTg2MicsXG4gICAgcGhhc2VUaXRsZTogJ0JhdHRsZSBvZiBBbnRpZXRhbScsXG4gICAgZGlzcGF0Y2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3Q1X2FudGlldGFtJyxcbiAgICAgICAga2luZDogJ3BhcmNobWVudCcsXG4gICAgICAgIG9yaWdpbjogJ2FudGlldGFtJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdBbnRpZXRhbSBDcmVlaywgTUQnLFxuICAgICAgICBzZW5kZXI6ICdBcm15IG9mIHRoZSBQb3RvbWFjIFRlbGVncmFwaCcsXG4gICAgICAgIGRhdGU6ICdTZXB0ZW1iZXIgMTgsIDE4NjInLFxuICAgICAgICB0aXRsZTogJ1R1cm5pbmcgUG9pbnQgYXQgQW50aWV0YW0gQ3JlZWsnLFxuICAgICAgICB0ZWFzZXI6ICdVbmlvbiBmb3JjZXMgaGFsdCB0aGUgQ29uZmVkZXJhdGUgaW52YXNpb24gb2YgTWFyeWxhbmQhIFRoZSBzdHJhdGVnaWMgd2luZG93IGhhcyBvcGVuZWQuJyxcbiAgICAgICAgYm9keTogJ0FmdGVyIHRoZSBibG9vZGllc3Qgc2luZ2xlIGRheSBpbiBBbWVyaWNhbiB3YXJmYXJlLCBDb25mZWRlcmF0ZSBhcm1pZXMgaGF2ZSB3aXRoZHJhd24gc291dGggYWNyb3NzIHRoZSBQb3RvbWFjLiBNYXJ5bGFuZCBpcyBzYXZlZCwgYW5kIExvbmRvblx1MjAxOXMgQ2FiaW5ldFx1MjAxNHdoaWNoIHdhcyBkYXlzIGF3YXkgZnJvbSBkZWJhdGluZyBDb25mZWRlcmF0ZSByZWNvZ25pdGlvblx1MjAxNGhhcyBwYXVzZWQuJyxcbiAgICAgICAgYWR2aXNvck5vdGU6ICdIaXN0b3JpYyBNb21lbnQ6IEFudGlldGFtIHN1cHBsaWVzIHRoZSBleGFjdCBtaWxpdGFyeSB2aWN0b3J5IG5lZWRlZCB0byBpc3N1ZSB0aGUgUHJlbGltaW5hcnkgRW1hbmNpcGF0aW9uIFByb2NsYW1hdGlvbiBmcm9tIGEgcG9zaXRpb24gb2Ygc3RyZW5ndGghJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncHJlbGltaW5hcnlfcHJvY2xhbWF0aW9uJyxcbiAgICAgICAgICAgIGxhYmVsOiAnU2VpemUgVmljdG9yeTogSXNzdWUgUHJlbGltaW5hcnkgUHJvY2xhbWF0aW9uJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnQW5ub3VuY2UgdGhhdCBlbnNsYXZlZCBwZW9wbGUgaW4gcmViZWxsaW91cyBzdGF0ZXMgd2lsbCBiZSBmcmVlIG9uIEphbiAxLCAxODYzLicsXG4gICAgICAgICAgICB0YWdzOiBbJ1ZpY3RvcnkgTW9tZW50dW0nLCAnRXVybyBSaXNrIC0yMicsICdDYWJpbmV0ICsxMCcsICdCb3JkZXIgLTcnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgZXVyb1Jpc2s6IC0yMiwgY2FiaW5ldDogMTAsIGJvcmRlckNvYWxpdGlvbjogLTcsIHVzY3Q6IDEyMDAwIH0sXG4gICAgICAgICAgICBzZXRzVmljdG9yeU1vbWVudHVtOiB0cnVlLFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnVmljdG9yeSBUcmFuc2Zvcm1zIHRoZSBXYXIhJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnSXNzdWVkIG9uIHRoZSBoZWVscyBvZiBBbnRpZXRhbSwgdGhlIFByZWxpbWluYXJ5IFByb2NsYW1hdGlvbiBzdHVucyBFdXJvcGVhbiBjYXBpdGFsc1x1MjAxNG1ha2luZyBpbnRlcnZlbnRpb24gcG9saXRpY2FsbHkgdG94aWMgaW4gYW50aS1zbGF2ZXJ5IEJyaXRhaW4uJyxcbiAgICAgICAgICAgIGxvZ1N1bW1hcnk6ICdMZXZlcmFnZWQgQW50aWV0YW0gdmljdG9yeSB0byBpc3N1ZSB0aGUgUHJlbGltaW5hcnkgUHJvY2xhbWF0aW9uLicsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ21pbGl0YXJ5X29ubHlfYW50aWV0YW0nLFxuICAgICAgICAgICAgbGFiZWw6ICdDbGFpbSBNaWxpdGFyeSBWaWN0b3J5IE9ubHkgJiBEZWxheSBQb2xpY3knLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdDZWxlYnJhdGUgdGhlIGRlZmVuc2Ugb2YgTWFyeWxhbmQgd2l0aG91dCB0eWluZyB0aGUgd2FyIHRvIGVtYW5jaXBhdGlvbiB5ZXQuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnVmljdG9yeSBNb21lbnR1bScsICdCb3JkZXIgKzgnLCAnRXVybyBSaXNrIC02JywgJ0NhYmluZXQgLTQnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgYm9yZGVyQ29hbGl0aW9uOiA4LCBldXJvUmlzazogLTYsIGNhYmluZXQ6IC00IH0sXG4gICAgICAgICAgICBzZXRzVmljdG9yeU1vbWVudHVtOiB0cnVlLFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnQSBDYXV0aW91cyBWaWN0b3J5JyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnQm9yZGVyIGdvdmVybm9ycyBicmVhdGhlIGVhc2llciwgYW5kIFZpY3RvcnkgTW9tZW50dW0gaXMgc2VjdXJlZCwgdGhvdWdoIEV1cm9wZWFuIGludGVydmVudGlvbmlzdHMgc3RpbGwgbG9iYnkgTG9uZG9uIGFuZCBQYXJpcy4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0hlbGQgdGhlIGZpZWxkIGF0IEFudGlldGFtIHdoaWxlIGRlZmVycmluZyBlbWFuY2lwYXRpb24uJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDUsXG4gICAgZGF0ZTogJ0pBTiAxODYzJyxcbiAgICBzaG9ydFllYXI6ICcxODYzJyxcbiAgICBwaGFzZVRpdGxlOiAnRW1hbmNpcGF0aW9uICYgVVNDVCcsXG4gICAgZGlzcGF0Y2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3Q2X2VtYW5jaXBhdGlvbicsXG4gICAgICAgIGtpbmQ6ICdwYXJjaG1lbnQnLFxuICAgICAgICBvcmlnaW46ICd3YXNoaW5ndG9uJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdFeGVjdXRpdmUgTWFuc2lvbiwgRC5DLicsXG4gICAgICAgIHNlbmRlcjogJ1dhciAmIFN0YXRlIERlcGFydG1lbnRzJyxcbiAgICAgICAgZGF0ZTogJ0phbnVhcnkgMSwgMTg2MycsXG4gICAgICAgIHRpdGxlOiAnVGhlIEVtYW5jaXBhdGlvbiBQcm9jbGFtYXRpb24nLFxuICAgICAgICB0ZWFzZXI6ICdUaGUgZmluYWwgZGVjcmVlIGF3YWl0cyB0aGUgQ2FiaW5ldCBzZWFsXHUyMDE0YW5kIGF1dGhvcml6ZXMgYXJtZWQgQmxhY2sgcmVnaW1lbnRzIGluIFVuaW9uIHNlcnZpY2UuJyxcbiAgICAgICAgYm9keTogJ1RoZSBOZXcgWWVhciBkYXducy4gU2lnbmluZyB0aGUgZnVsbCBFbWFuY2lwYXRpb24gUHJvY2xhbWF0aW9uIGNvbW1pdHMgdGhlIFVuaXRlZCBTdGF0ZXMgdG8gYWJvbGl0aW9uIGluIGFsbCByZWJlbGxpb3VzIHRlcnJpdG9yeSBhbmQgZm9ybWFsbHkgb3BlbnMgdGhlIFUuUy4gQXJteSBhbmQgTmF2eSB0byBBZnJpY2FuIEFtZXJpY2FuIHNvbGRpZXJzIChVbml0ZWQgU3RhdGVzIENvbG9yZWQgVHJvb3BzKS4nLFxuICAgICAgICBhZHZpc29yTm90ZTogJ0NhYmluZXQgQ291bnNlbDogV2l0aCBBbnRpZXRhbVx1MjAxOXMgbW9tZW50dW0gYmVoaW5kIHlvdSwgdGhlIGZ1bGwgUHJvY2xhbWF0aW9uIGRlY2lzaXZlbHkgZGV0ZXJzIEJyaXRhaW4gYW5kIEZyYW5jZSB3aGlsZSB1bmxvY2tpbmcgbWFzcyBVU0NUIGVubGlzdG1lbnQuJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnc2lnbl9mdWxsX2VtYW5jaXBhdGlvbicsXG4gICAgICAgICAgICBsYWJlbDogJ1NpZ24gRnVsbCBQcm9jbGFtYXRpb24gJiBBdXRob3JpemUgVVNDVCcsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ0RlY2xhcmUgZnJlZWRvbSBpbiByZWJlbCBzdGF0ZXMgYW5kIGxhdW5jaCBmdWxsLXNjYWxlIFVTQ1QgcmVnaW1lbnQgcmVjcnVpdG1lbnQuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnRXVybyBSaXNrIC0yNicsICdVU0NUICs0NSwwMDAnLCAnQ2FiaW5ldCArMTInLCAnQm9yZGVyIC02J10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGV1cm9SaXNrOiAtMjYsIHVzY3Q6IDQ1MDAwLCBjYWJpbmV0OiAxMiwgYm9yZGVyQ29hbGl0aW9uOiAtNiB9LFxuICAgICAgICAgICAgaXNzdWVzRW1hbmNpcGF0aW9uOiAnZnVsbCcsXG4gICAgICAgICAgICBlbmFibGVzVXNjdEdyb3d0aDogMjgwMDAsXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdBIE5ldyBCaXJ0aCBvZiBGcmVlZG9tJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnVGVsZWdyYXBoIGxpbmVzIGJsYXplIGFjcm9zcyB0aGUgTm9ydGggYW5kIEF0bGFudGljLiBCcml0YWluIGFuZCBGcmFuY2UgcmVjb2lsIGZyb20gYmFja2luZyBhIHByby1zbGF2ZXJ5IENvbmZlZGVyYWN5LCBhbmQgdGhvdXNhbmRzIG9mIEJsYWNrIHZvbHVudGVlcnMgYW5zd2VyIHRoZSBjYWxsIHRvIGFybXMuJyxcbiAgICAgICAgICAgIGxvZ1N1bW1hcnk6ICdTaWduZWQgdGhlIEVtYW5jaXBhdGlvbiBQcm9jbGFtYXRpb24gYW5kIGxhdW5jaGVkIFVTQ1QgcmVjcnVpdG1lbnQuJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnc2lnbl9uYXJyb3dfb3JkZXInLFxuICAgICAgICAgICAgbGFiZWw6ICdJc3N1ZSBMaW1pdGVkIExhYm9yLU9ubHkgRGVjcmVlJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnRnJlZSByZWJlbCBjb250cmFiYW5kIGluIG9jY3VwaWVkIHpvbmVzIHdpdGhvdXQgYXJtaW5nIEJsYWNrIHJlZ2ltZW50cy4nLFxuICAgICAgICAgICAgdGFnczogWydFdXJvIFJpc2sgLTEwJywgJ1VTQ1QgKzEwLDAwMCcsICdCb3JkZXIgKzQnLCAnQ2FiaW5ldCAtOCddLFxuICAgICAgICAgICAgZWZmZWN0czogeyBldXJvUmlzazogLTEwLCB1c2N0OiAxMDAwMCwgYm9yZGVyQ29hbGl0aW9uOiA0LCBjYWJpbmV0OiAtOCB9LFxuICAgICAgICAgICAgaXNzdWVzRW1hbmNpcGF0aW9uOiAnbmFycm93JyxcbiAgICAgICAgICAgIGVuYWJsZXNVc2N0R3Jvd3RoOiA4MDAwLFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnSGFsZi1NZWFzdXJlIERyYXdzIENyaXRpY2lzbScsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ0Zyb250bGluZSBjb21tYW5kZXJzIHNvcmVseSBtaXNzIHRoZSBtYW5wb3dlciBvZiBhcm1lZCBVU0NUIHJlZ2ltZW50cywgd2hpbGUgRXVyb3BlYW4gYWJvbGl0aW9uaXN0cyBxdWVzdGlvbiBVbmlvbiByZXNvbHZlLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnSXNzdWVkIGEgbGltaXRlZCBlbWFuY2lwYXRpb24gZGVjcmVlIHdpdGhvdXQgYXJtZWQgVVNDVCByZWdpbWVudHMuJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0Nl9tYW5jaGVzdGVyJyxcbiAgICAgICAga2luZDogJ2NhYmxlJyxcbiAgICAgICAgb3JpZ2luOiAnbG9uZG9uJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdNYW5jaGVzdGVyICYgTG9uZG9uJyxcbiAgICAgICAgc2VuZGVyOiAnQnJpdGlzaCBXb3JraW5nbWVuXHUyMDE5cyBQZXRpdGlvbicsXG4gICAgICAgIGRhdGU6ICdKYW51YXJ5IDE5LCAxODYzJyxcbiAgICAgICAgdGl0bGU6ICdUZXh0aWxlIFdvcmtlcnMgQmFjayBBYm9saXRpb24nLFxuICAgICAgICB0ZWFzZXI6ICdEZXNwaXRlIHRoZSBjb3R0b24gZmFtaW5lLCBMYW5jYXNoaXJlIG1pbGwgd29ya2VycyByYWxseSBpbiBmYXZvciBvZiBVbmlvbiBlbWFuY2lwYXRpb24uJyxcbiAgICAgICAgYm9keTogJ1Rob3VzYW5kcyBvZiB1bmVtcGxveWVkIEJyaXRpc2ggY290dG9uIHdvcmtlcnMgaW4gTWFuY2hlc3RlciBoYXZlIHNlbnQgYSBwdWJsaWMgYWRkcmVzcyBlbmRvcnNpbmcgZW1hbmNpcGF0aW9uIGFuZCB1cmdpbmcgUGFybGlhbWVudCBuZXZlciB0byByZWNvZ25pemUgdGhlIENvbmZlZGVyYWN5LicsXG4gICAgICAgIGFkdmlzb3JOb3RlOiAnRGlwbG9tYXRpYyBEZXNrOiBBbXBsaWZ5aW5nIHRoaXMgcHVibGljIGJvbmQgbG9ja3MgQnJpdGlzaCBwdWJsaWMgb3BpbmlvbiBmaXJtbHkgYWdhaW5zdCBpbnRlcnZlbnRpb24uJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncmVwbHlfbWFuY2hlc3RlcicsXG4gICAgICAgICAgICBsYWJlbDogJ1B1Ymxpc2ggUHJlc2lkZW50aWFsIExldHRlciAmIFJlbGllZiBTaGlwJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnSG9ub3IgdGhlIHdvcmtlcnMgcHVibGljbHkgYW5kIHNlbmQgZmxvdXIgcmVsaWVmIGFjcm9zcyB0aGUgQXRsYW50aWMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnRXVybyBSaXNrIC0xMicsICdUcmVhc3VyeSAtNicsICdDYWJpbmV0ICs2J10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGV1cm9SaXNrOiAtMTIsIHRyZWFzdXJ5OiAtNiwgY2FiaW5ldDogNiB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnQnJpdGlzaCBQdWJsaWMgT3BpbmlvbiBDZW1lbnRlZCcsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ1Byby1Db25mZWRlcmF0ZSBsb2JiaWVzIGluIFBhcmxpYW1lbnQgbG9zZSBncm91bmQgYXMgQnJpdGlzaCBuZXdzcGFwZXJzIHByaW50IHlvdXIgdHJpYnV0ZSB0byB0aGUgTWFuY2hlc3RlciB3b3JrZXJzLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnQW5zd2VyZWQgTWFuY2hlc3RlciB0ZXh0aWxlIHdvcmtlcnMsIGNlbWVudGluZyBCcml0aXNoIGFudGktaW50ZXJ2ZW50aW9uIHNlbnRpbWVudC4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdxdWlldF9hY2tub3dsZWRnbWVudCcsXG4gICAgICAgICAgICBsYWJlbDogJ1NlbmQgRm9ybWFsIERpcGxvbWF0aWMgQWNrbm93bGVkZ21lbnQnLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdQcmVzZXJ2ZSB0cmVhc3VyeSBmdW5kcyB3aXRoIGEgY291cnRlb3VzIGVtYmFzc3kgbm90ZS4nLFxuICAgICAgICAgICAgdGFnczogWydFdXJvIFJpc2sgLTUnLCAnVHJlYXN1cnkgKzInXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgZXVyb1Jpc2s6IC01LCB0cmVhc3VyeTogMiB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnUXVpZXQgRGlwbG9tYXRpYyBHb29kd2lsbCcsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ0JyaXRpc2ggc3ltcGF0aHkgZ3Jvd3MgbW9kZXN0bHkgd2hpbGUgdGhlIFRyZWFzdXJ5IGNvbnNlcnZlcyBmdW5kcyBmb3Igc3ByaW5nIGNhbXBhaWducy4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0Fja25vd2xlZGdlZCBCcml0aXNoIGFib2xpdGlvbmlzdCBwZXRpdGlvbnMgdGhyb3VnaCBlbWJhc3N5IGNoYW5uZWxzLicsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiA2LFxuICAgIGRhdGU6ICdKVUwgMTg2MycsXG4gICAgc2hvcnRZZWFyOiAnMTg2MycsXG4gICAgcGhhc2VUaXRsZTogJ0RyYWZ0IFJpb3RzICYgVVNDVCBWYWxvcicsXG4gICAgZGlzcGF0Y2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3Q3X2RyYWZ0X3Jpb3RzJyxcbiAgICAgICAga2luZDogJ2NyaXNpcycsXG4gICAgICAgIG9yaWdpbjogJ25ld195b3JrJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdOZXcgWW9yayBDaXR5LCBOWScsXG4gICAgICAgIHNlbmRlcjogJ0VtZXJnZW5jeSBNaWxpdGlhIFRlbGVncmFwaCcsXG4gICAgICAgIGRhdGU6ICdKdWx5IDE0LCAxODYzJyxcbiAgICAgICAgdGl0bGU6ICdOZXcgWW9yayBEcmFmdCBSaW90cyBFcnVwdCcsXG4gICAgICAgIHRlYXNlcjogJ0FudGktY29uc2NyaXB0aW9uIG1vYnMgYXR0YWNrIGRyYWZ0IG9mZmljZXMgYW5kIEJsYWNrIG5laWdoYm9yaG9vZHM7IGNpdHkgYXV0aG9yaXRpZXMgcGxlYWQgZm9yIHRyb29wcy4nLFxuICAgICAgICBib2R5OiAnUmVzZW50bWVudCBvdmVyIHRoZSBFbnJvbGxtZW50IEFjdCBhbmQgdGhlICQzMDAgY29tbXV0YXRpb24gZmVlIGhhcyBleHBsb2RlZCBpbnRvIGZvdXIgZGF5cyBvZiB2aW9sZW50IHVucmVzdCBpbiBOZXcgWW9yayBDaXR5LiBUZWxlZ3JhcGggd2lyZXMgYXJlIGN1dCBhbmQgZmVkZXJhbCBhcm1vcmllcyBhcmUgdGhyZWF0ZW5lZC4nLFxuICAgICAgICBhZHZpc29yTm90ZTogJ1dhciBEZXBhcnRtZW50OiBSZWRpcmVjdGluZyBmcm9udGxpbmUgbWlsaXRpYSB1bml0cyByZXN0b3JlcyBvcmRlciBzd2lmdGx5LCBidXQgc3RyYWlucyBjYW1wYWlnbiByZWFkaW5lc3MgYW5kIFRyZWFzdXJ5LicsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JlZGlyZWN0X21pbGl0aWEnLFxuICAgICAgICAgICAgbGFiZWw6ICdSZWRpcmVjdCBWZXRlcmFuIFJlZ2ltZW50cyBmcm9tIHRoZSBGcm9udGxpbmUnLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdEaXNwYXRjaCBkaXNjaXBsaW5lZCBVbmlvbiByZWdpbWVudHMgdG8gcmVzdG9yZSBvcmRlciBhbmQgcHJvdGVjdCBjaXZpbGlhbnMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnQ2FiaW5ldCArNicsICdUcmVhc3VyeSAtMTAnLCAnQm9yZGVyICszJ10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGNhYmluZXQ6IDYsIHRyZWFzdXJ5OiAtMTAsIGJvcmRlckNvYWxpdGlvbjogMyB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnT3JkZXIgUmVzdG9yZWQgaW4gTmV3IFlvcmsnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdWZXRlcmFuIHJlZ2ltZW50cyBzdXBwcmVzcyB0aGUgcmlvdHMgYW5kIGd1YXJkIHRocmVhdGVuZWQgbmVpZ2hib3Job29kcywgdGhvdWdoIHRoZSB0ZW1wb3JhcnkgZnJvbnRsaW5lIGRpdmVyc2lvbiBkZWxheXMgcHVyc3VpdCBpbiBWaXJnaW5pYS4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ1JlZGlyZWN0ZWQgZnJvbnRsaW5lIHJlZ2ltZW50cyB0byBxdWVsbCB0aGUgTmV3IFlvcmsgRHJhZnQgUmlvdHMuJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnbXVuaWNpcGFsX2NvbXByb21pc2UnLFxuICAgICAgICAgICAgbGFiZWw6ICdGdW5kIENpdHkgUmVsaWVmIEJvbmRzICYgUGF1c2UgRHJhZnQgUXVvdGFzJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnQXZvaWQgcHVsbGluZyBmcm9udGxpbmUgdHJvb3BzIGJ5IGZ1bmRpbmcgbG9jYWwgYm91bnRpZXMgYW5kIGRlbGF5aW5nIGNvbnNjcmlwdGlvbi4nLFxuICAgICAgICAgICAgdGFnczogWydUcmVhc3VyeSAtMTQnLCAnQ2FiaW5ldCAtNicsICdVU0NUIC01LDAwMCddLFxuICAgICAgICAgICAgZWZmZWN0czogeyB0cmVhc3VyeTogLTE0LCBjYWJpbmV0OiAtNiwgdXNjdDogLTUwMDAgfSxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ0Nvc3RseSBQb2xpdGljYWwgVHJ1Y2UnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdSaW90aW5nIHN1YnNpZGVzIGFmdGVyIGNpdHkgY291bmNpbG9ycyBpc3N1ZSByZWxpZWYgYm9uZHMsIGJ1dCB0aGUgcGF1c2UgZW1ib2xkZW5zIGFudGktd2FyIGNyaXRpY3MuJyxcbiAgICAgICAgICAgIGxvZ1N1bW1hcnk6ICdQYXVzZWQgZHJhZnQgcXVvdGFzIGFuZCBpc3N1ZWQgcmVsaWVmIGJvbmRzIGR1cmluZyB0aGUgRHJhZnQgUmlvdHMuJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0N191c2N0X3ZhbG9yJyxcbiAgICAgICAga2luZDogJ3BhcmNobWVudCcsXG4gICAgICAgIG9yaWdpbjogJ2NoYXJsZXN0b24nLFxuICAgICAgICBvcmlnaW5MYWJlbDogJ0NoYXJsZXN0b24gQXBwcm9hY2hlcycsXG4gICAgICAgIHNlbmRlcjogJ0J1cmVhdSBvZiBDb2xvcmVkIFRyb29wcycsXG4gICAgICAgIGRhdGU6ICdKdWx5IDI4LCAxODYzJyxcbiAgICAgICAgdGl0bGU6ICdWYWxvciBhdCBGb3J0IFdhZ25lciAmIEVxdWFsIFBheScsXG4gICAgICAgIHRlYXNlcjogJ0JsYWNrIHJlZ2ltZW50cyBlYXJuIG5hdGlvbndpZGUgYWNjbGFpbSBpbiBiYXR0bGUsIHlldCBzdGlsbCByZWNlaXZlIGxvd2VyIHBheSB0aGFuIHdoaXRlIHRyb29wcy4nLFxuICAgICAgICBib2R5OiAnQWZ0ZXIgaGVyb2ljIGFzc2F1bHRzIGF0IFBvcnQgSHVkc29uLCBNaWxsaWtlblx1MjAxOXMgQmVuZCwgYW5kIEJhdHRlcnkgV2FnbmVyLCBBZnJpY2FuIEFtZXJpY2FuIHJlZ2ltZW50cyBhcmUgcHJvdGVzdGluZyB1bmVxdWFsIHBheSAoJDEwIG1pbnVzIGNsb3RoaW5nIHZzLiAkMTMgZm9yIHdoaXRlIHByaXZhdGVzKS4gRW5saXN0bWVudCBidXJlYXVzIGF3YWl0IHlvdXIgYmFja2luZy4nLFxuICAgICAgICBhZHZpc29yTm90ZTogJ1dhciBEZXNrOiBDaGFtcGlvbmluZyBlcXVhbCBwYXkgYW5kIGV4cGFuZGluZyByZWNydWl0bWVudCBidXJlYXVzIHN1cmdlcyBVU0NUIGVubGlzdG1lbnQgdG93YXJkIDIwMCwwMDAgc29sZGllcnMuJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnY2hhbXBpb25fZXF1YWxfcGF5JyxcbiAgICAgICAgICAgIGxhYmVsOiAnQmFjayBFcXVhbCBQYXkgJiBFeHBhbmQgVVNDVCBCdXJlYXVzJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnUHVzaCBDb25ncmVzcyBmb3IgZXF1YWwgc29sZGllciBwYXkgYW5kIG9wZW4gcmVjcnVpdG1lbnQgYWNyb3NzIEJvcmRlciBTdGF0ZXMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnVVNDVCArNDIsMDAwJywgJ0NhYmluZXQgKzgnLCAnVHJlYXN1cnkgLTknLCAnQm9yZGVyIC00J10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IHVzY3Q6IDQyMDAwLCBjYWJpbmV0OiA4LCB0cmVhc3VyeTogLTksIGJvcmRlckNvYWxpdGlvbjogLTQgfSxcbiAgICAgICAgICAgIGVuYWJsZXNVc2N0R3Jvd3RoOiAxNTAwMCxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ1VTQ1QgRW5saXN0bWVudCBTdXJnZXMhJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnVGVucyBvZiB0aG91c2FuZHMgb2YgZnJlZSBCbGFjayBtZW4gYW5kIGZvcm1lciBmcmVlZG9tIHNlZWtlcnMgZW5saXN0LCBmaWxsaW5nIGNyaXRpY2FsIGZyb250bGluZSByYW5rcyBhY3Jvc3MgZXZlcnkgdGhlYXRlci4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0NoYW1waW9uZWQgZXF1YWwgcGF5IGFuZCBleHBhbmRlZCBVU0NUIHJlY3J1aXRtZW50IGJ1cmVhdXMuJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZGVmZXJfcGF5X2JpbGwnLFxuICAgICAgICAgICAgbGFiZWw6ICdEZWZlciBQYXkgUmVmb3JtIHRvIENvbnNlcnZlIFRyZWFzdXJ5JyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnS2VlcCBjdXJyZW50IHBheSBzY2FsZXMgd2hpbGUgcHJhaXNpbmcgVVNDVCBicmF2ZXJ5IGluIGRpc3BhdGNoZXMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnVVNDVCArMTQsMDAwJywgJ1RyZWFzdXJ5ICs1JywgJ0NhYmluZXQgLTYnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgdXNjdDogMTQwMDAsIHRyZWFzdXJ5OiA1LCBjYWJpbmV0OiAtNiB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnTW9yYWxlIFN0cmFpbmVkIGluIFVTQ1QgQ2FtcHMnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdSZWdpbWVudHMgY29udGludWUgdG8gc2VydmUgd2l0aCBjb3VyYWdlLCB0aG91Z2ggdW5lcXVhbCBwYXkgZGFtcGVucyByZWNydWl0bWVudCBtb21lbnR1bS4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0RlZmVycmVkIFVTQ1QgZXF1YWwgcGF5IHJlZm9ybSB0byBjb25zZXJ2ZSB3YXJ0aW1lIGZ1bmRzLicsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiA3LFxuICAgIGRhdGU6ICdOT1YgMTg2MycsXG4gICAgc2hvcnRZZWFyOiAnMTg2MycsXG4gICAgcGhhc2VUaXRsZTogJ0lyb25jbGFkIERpcGxvbWFjeScsXG4gICAgZGlzcGF0Y2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3Q4X2xhaXJkX3JhbXMnLFxuICAgICAgICBraW5kOiAnY2FibGUnLFxuICAgICAgICBvcmlnaW46ICdsb25kb24nLFxuICAgICAgICBvcmlnaW5MYWJlbDogJ0xpdmVycG9vbCAmIFBhcmlzJyxcbiAgICAgICAgc2VuZGVyOiAnVS5TLiBMZWdhdGlvbiBpbiBMb25kb24nLFxuICAgICAgICBkYXRlOiAnTm92ZW1iZXIgOCwgMTg2MycsXG4gICAgICAgIHRpdGxlOiAnVGhlIExhaXJkIElyb25jbGFkIFJhbXMgQ3Jpc2lzJyxcbiAgICAgICAgdGVhc2VyOiAnQnJpdGlzaCBzaGlweWFyZHMgbmVhciBjb21wbGV0aW9uIG9mIGFybW9yZWQgcmFtcyBvcmRlcmVkIHNlY3JldGx5IGZvciB0aGUgQ29uZmVkZXJhY3kuJyxcbiAgICAgICAgYm9keTogJ1R3byBwb3dlcmZ1bCBpcm9uY2xhZCB3YXJzaGlwcyBidWlsdCBpbiBCaXJrZW5oZWFkIGNvdWxkIGJyZWFrIHRoZSBVbmlvbiBibG9ja2FkZSBpZiBhbGxvd2VkIHRvIHNhaWwuIE1lYW53aGlsZSwgRnJlbmNoIG9mZmljaWFscyBpbiBQYXJpcyBzdGlsbCBhd2FpdCBhbnkgc2lnbiBvZiBCcml0aXNoIGJhY2tpbmcgdG8gcmVjb2duaXplIFJpY2htb25kLicsXG4gICAgICAgIGFkdmlzb3JOb3RlOiAnU3RhdGUgRGVwYXJ0bWVudDogRGVsaXZlcmluZyBhIGZpcm0gbmV1dHJhbGl0eSB1bHRpbWF0dW1cdTIwMTRiYWNrZWQgYnkgRW1hbmNpcGF0aW9uIGFuZCBHZXR0eXNidXJnL1ZpY2tzYnVyZyB2aWN0b3JpZXNcdTIwMTRjYW4gZm9yY2UgTG9uZG9uIHRvIGRldGFpbiB0aGUgc2hpcHMuJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZmlybV91bHRpbWF0dW0nLFxuICAgICAgICAgICAgbGFiZWw6ICdEZWxpdmVyIEZpcm0gVWx0aW1hdHVtOiBcIkl0IFdvdWxkIEJlIFdhclwiJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnV2FybiBMb25kb24gdGhhdCByZWxlYXNpbmcgdGhlIHJhbXMgdmlvbGF0ZXMgbmV1dHJhbGl0eSBhbmQgaW52aXRlIEJyaXRpc2ggc2VpenVyZS4nLFxuICAgICAgICAgICAgdGFnczogWydFdXJvIFJpc2sgLTE4JywgJ0NhYmluZXQgKzcnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgZXVyb1Jpc2s6IC0xOCwgY2FiaW5ldDogNyB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnQnJpdGFpbiBTZWl6ZXMgdGhlIElyb25jbGFkIFJhbXMhJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnVW53aWxsaW5nIHRvIGZpZ2h0IGFuIGFudGktc2xhdmVyeSBVbmlvbiwgdGhlIEJyaXRpc2ggZ292ZXJubWVudCBkZXRhaW5zIHRoZSBMYWlyZCBSYW1zLiBDb25mZWRlcmF0ZSBFdXJvcGVhbiBob3BlcyBjb2xsYXBzZS4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0lzc3VlZCBmaXJtIGRpcGxvbWF0aWMgdWx0aW1hdHVtOyBCcml0YWluIHNlaXplZCB0aGUgTGFpcmQgUmFtcy4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdidXlfbmF2YWxfc3RvcmVzJyxcbiAgICAgICAgICAgIGxhYmVsOiAnT3V0YmlkIFJlYmVsIEFnZW50cyAmIFJlaW5mb3JjZSBCbG9ja2FkZScsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1NwZW5kIGhlYXZpbHkgdG8gYnV5IHVwIEV1cm9wZWFuIGlyb24gcGxhdGVzIGFuZCBwYXRyb2wgQXRsYW50aWMgbGFuZXMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnRXVybyBSaXNrIC0xMCcsICdUcmVhc3VyeSAtMTQnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgZXVyb1Jpc2s6IC0xMCwgdHJlYXN1cnk6IC0xNCB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnTmF2YWwgQmxvY2thZGUgUmVpbmZvcmNlZCcsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ0V1cm9wZWFuIHNoaXB5YXJkcyBzbG93IENvbmZlZGVyYXRlIGRlbGl2ZXJpZXMsIHRob3VnaCBUcmVhc3VyeSByZXNlcnZlcyB0YWtlIGEgc2hhcnAgaGl0LicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnT3V0YmlkIENvbmZlZGVyYXRlIG5hdmFsIGFnZW50cyBpbiBFdXJvcGVhbiBzaGlweWFyZHMuJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDgsXG4gICAgZGF0ZTogJ01BWSAxODY0JyxcbiAgICBzaG9ydFllYXI6ICcxODY0JyxcbiAgICBwaGFzZVRpdGxlOiAnQm9yZGVyIEFib2xpdGlvbiAmIEJvbmRzJyxcbiAgICBkaXNwYXRjaGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAndDlfYm9yZGVyX2Fib2xpdGlvbicsXG4gICAgICAgIGtpbmQ6ICdwYXJjaG1lbnQnLFxuICAgICAgICBvcmlnaW46ICdib3JkZXJfc3RhdGVzJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdCYWx0aW1vcmUgJiBTdC4gTG91aXMnLFxuICAgICAgICBzZW5kZXI6ICdCb3JkZXItU3RhdGUgVW5pb25pc3RzJyxcbiAgICAgICAgZGF0ZTogJ01heSAxOSwgMTg2NCcsXG4gICAgICAgIHRpdGxlOiAnQm9yZGVyLVN0YXRlIEFib2xpdGlvbiAmIDEzdGggQW1lbmRtZW50JyxcbiAgICAgICAgdGVhc2VyOiAnV2l0aCBVU0NUIHJlZ2ltZW50cyBmaWdodGluZyBuYXRpb253aWRlLCBNYXJ5bGFuZCBhbmQgTWlzc291cmkgZGViYXRlIGVuZGluZyBzbGF2ZXJ5IGJ5IHN0YXRlIGxhdy4nLFxuICAgICAgICBib2R5OiAnVGhlIHdhclx1MjAxOXMgdHJhbnNmb3JtYXRpb24gaXMgdW5taXN0YWthYmxlLiBVbmlvbmlzdHMgaW4gTWFyeWxhbmQgYW5kIE1pc3NvdXJpIGFzayBmb3IgZmVkZXJhbCBiYWNraW5nIHRvIGFib2xpc2ggc2xhdmVyeSBwZXJtYW5lbnRseSB3aXRoaW4gdGhlaXIgYm9yZGVycyBhbmQgYWR2YW5jZSBhIGNvbnN0aXR1dGlvbmFsIFRoaXJ0ZWVudGggQW1lbmRtZW50LicsXG4gICAgICAgIGFkdmlzb3JOb3RlOiAnQ2FiaW5ldCBDb3Vuc2VsOiBTdXBwb3J0aW5nIHN0YXRlLWxldmVsIGFib2xpdGlvbiB3aXRoIGZlZGVyYWwgdHJhbnNpdGlvbiBhaWQgY2VtZW50cyBib3RoIEJvcmRlciBsb3lhbHR5IGFuZCBwZXJtYW5lbnQgZW1hbmNpcGF0aW9uLicsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2JhY2tfYW1lbmRtZW50X2dyYW50cycsXG4gICAgICAgICAgICBsYWJlbDogJ0JhY2sgQWJvbGl0aW9uICYgRnVuZCBUcmFuc2l0aW9uIEdyYW50cycsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ0NoYW1waW9uIHRoZSBUaGlydGVlbnRoIEFtZW5kbWVudCB3aGlsZSBzdGFiaWxpemluZyBib3JkZXIgZWNvbm9taWVzLicsXG4gICAgICAgICAgICB0YWdzOiBbJ0NhYmluZXQgKzEwJywgJ0JvcmRlciArOCcsICdUcmVhc3VyeSAtMTAnLCAnVVNDVCArMzYsMDAwJ10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGNhYmluZXQ6IDEwLCBib3JkZXJDb2FsaXRpb246IDgsIHRyZWFzdXJ5OiAtMTAsIHVzY3Q6IDM2MDAwIH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdCb3JkZXIgU3RhdGVzIFR1cm4gVG93YXJkIEZyZWVkb20nLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdNYXJ5bGFuZCBhbmQgTWlzc291cmkgVW5pb25pc3RzIHJhbGx5IHRvIHBlcm1hbmVudCBhYm9saXRpb24sIGFkZGluZyBmcmVzaCBVU0NUIHJlZ2ltZW50cyBmb3IgdGhlIGZpbmFsIGNhbXBhaWducy4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ0JhY2tlZCBCb3JkZXItU3RhdGUgYWJvbGl0aW9uIGFuZCB0aGUgVGhpcnRlZW50aCBBbWVuZG1lbnQuJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncHVzaF9hbWVuZG1lbnRfaGFyZCcsXG4gICAgICAgICAgICBsYWJlbDogJ0RlbWFuZCBJbW1lZGlhdGUgQ29uc3RpdHV0aW9uYWwgQWJvbGl0aW9uJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnUHJlc3MgZnVsbCBhYm9saXRpb24gd2l0aG91dCBzcGVuZGluZyBzY2FyY2UgVHJlYXN1cnkgZnVuZHMgb24gZ3JhbnRzLicsXG4gICAgICAgICAgICB0YWdzOiBbJ0NhYmluZXQgKzEyJywgJ0JvcmRlciAtMTAnLCAnVVNDVCArMjgsMDAwJ10sXG4gICAgICAgICAgICBlZmZlY3RzOiB7IGNhYmluZXQ6IDEyLCBib3JkZXJDb2FsaXRpb246IC0xMCwgdXNjdDogMjgwMDAgfSxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ0JvbGQgQWJvbGl0aW9uIE1hbmRhdGUnLFxuICAgICAgICAgICAgb3V0Y29tZVRleHQ6ICdOb3J0aGVybiBhYm9saXRpb25pc3RzIGNoZWVyIHRoZSB1bmNvbXByb21pc2luZyBzdGFuZCwgdGhvdWdoIEtlbnR1Y2t5IGNvbnNlcnZhdGl2ZXMgcHJvdGVzdC4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ1ByZXNzZWQgdW5jb21wcm9taXNpbmcgVGhpcnRlZW50aCBBbWVuZG1lbnQgcGFzc2FnZS4nLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3Q5X3dhcl9maW5hbmNlJyxcbiAgICAgICAga2luZDogJ3BhcmNobWVudCcsXG4gICAgICAgIG9yaWdpbjogJ25ld195b3JrJyxcbiAgICAgICAgb3JpZ2luTGFiZWw6ICdUcmVhc3VyeSAmIE5ldyBZb3JrJyxcbiAgICAgICAgc2VuZGVyOiAnTmF0aW9uYWwgQmFua2luZyBCdXJlYXUnLFxuICAgICAgICBkYXRlOiAnSnVuZSA2LCAxODY0JyxcbiAgICAgICAgdGl0bGU6ICdGaW5hbCBDYW1wYWlnbiBXYXIgQm9uZCBEcml2ZScsXG4gICAgICAgIHRlYXNlcjogJ1N1c3RhaW5pbmcgdGhlIGRlY2lzaXZlIDE4NjQgb2ZmZW5zaXZlcyByZXF1aXJlcyBvbmUgbW9yZSBtYWpvciBmaW5hbmNpbmcgbWVhc3VyZS4nLFxuICAgICAgICBib2R5OiAnQXJtaWVzIGluIFZpcmdpbmlhIGFuZCBHZW9yZ2lhIGNvbnN1bWUgdmFzdCBxdWFudGl0aWVzIG9mIHJhaWwsIGZvcmFnZSwgYW5kIG11bml0aW9ucy4gQm9uZCBhZ2VudHMgcHJvcG9zZSBhIG5hdGlvbndpZGUgcGF0cmlvdGljIGxvYW4gdGllZCB0byBuZXdzIG9mIFVuaW9uIGFuZCBVU0NUIGJhdHRsZWZpZWxkIGFkdmFuY2VzLicsXG4gICAgICAgIGFkdmlzb3JOb3RlOiAnVHJlYXN1cnkgRGVzazogQSBoZWFsdGh5IFRyZWFzdXJ5IGd1YXJhbnRlZXMgdW5pbnRlcnJ1cHRlZCBzdXBwbHkgbGluZXMgdGhyb3VnaCBOb3ZlbWJlciAxODY0LicsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3BhdHJpb3RpY19ib25kX2RyaXZlJyxcbiAgICAgICAgICAgIGxhYmVsOiAnTGF1bmNoIE5hdGlvbndpZGUgQ2l0aXplbiBCb25kIERyaXZlJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnTW9iaWxpemUgbmF0aW9uYWwgYmFua3MgYW5kIHB1YmxpYyByYWxsaWVzIHRvIHN1YnNjcmliZSB3YXIgbG9hbnMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnVHJlYXN1cnkgKzE4JywgJ0NhYmluZXQgKzQnXSxcbiAgICAgICAgICAgIGVmZmVjdHM6IHsgdHJlYXN1cnk6IDE4LCBjYWJpbmV0OiA0IH0sXG4gICAgICAgICAgICBvdXRjb21lVGl0bGU6ICdXYXIgQ2hlc3QgRnVsbHkgRnVuZGVkJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnT3ZlcnN1YnNjcmliZWQgYm9uZCBkcml2ZXMgc2lnbmFsIHRvIFJpY2htb25kIGFuZCBFdXJvcGUgdGhhdCBVbmlvbiBmaW5hbmNpYWwgZW5kdXJhbmNlIGlzIHVuYnJlYWthYmxlLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnRnVuZGVkIHRoZSAxODY0IG9mZmVuc2l2ZSB3aXRoIGEgbmF0aW9ud2lkZSBjaXRpemVuIGJvbmQgZHJpdmUuJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZW1lcmdlbmN5X3RhcmlmZicsXG4gICAgICAgICAgICBsYWJlbDogJ1JhaXNlIFdhcnRpbWUgVGFyaWZmcyAmIEludGVybmFsIFJldmVudWUnLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdJbmNyZWFzZSBjdXN0b21zIGR1dGllcyBhbmQgbWFudWZhY3R1cmluZyBleGNpc2VzIGltbWVkaWF0ZWx5LicsXG4gICAgICAgICAgICB0YWdzOiBbJ1RyZWFzdXJ5ICsxNScsICdDYWJpbmV0IC00JywgJ0V1cm8gUmlzayArNCddLFxuICAgICAgICAgICAgZWZmZWN0czogeyB0cmVhc3VyeTogMTUsIGNhYmluZXQ6IC00LCBldXJvUmlzazogNCB9LFxuICAgICAgICAgICAgb3V0Y29tZVRpdGxlOiAnUmV2ZW51ZSBTZWN1cmVkIEFtaWQgR3J1bWJsaW5nJyxcbiAgICAgICAgICAgIG91dGNvbWVUZXh0OiAnRmVkZXJhbCByZXZlbnVlIHJpc2VzIHN3aWZ0bHksIGtlZXBpbmcgYXJtaWVzIHN1cHBsaWVkIGRlc3BpdGUgbWVyY2hhbnQgY29tcGxhaW50cy4nLFxuICAgICAgICAgICAgbG9nU3VtbWFyeTogJ1JhaXNlZCAxODY0IHRhcmlmZnMgYW5kIGV4Y2lzZSB0YXhlcyB0byBzdXN0YWluIGFybWllcy4nLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpbmRleDogOSxcbiAgICBkYXRlOiAnTk9WIDE4NjQnLFxuICAgIHNob3J0WWVhcjogJzE4NjQnLFxuICAgIHBoYXNlVGl0bGU6ICdVbmlvbiBNYW5kYXRlICYgVmljdG9yeScsXG4gICAgZGlzcGF0Y2hlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3QxMF9tYW5kYXRlJyxcbiAgICAgICAga2luZDogJ3BhcmNobWVudCcsXG4gICAgICAgIG9yaWdpbjogJ3dhc2hpbmd0b24nLFxuICAgICAgICBvcmlnaW5MYWJlbDogJ1dhc2hpbmd0b24sIEQuQy4nLFxuICAgICAgICBzZW5kZXI6ICdXYXJ0aW1lIENhYmluZXQgJiBFbGVjdG9yYXRlJyxcbiAgICAgICAgZGF0ZTogJ05vdmVtYmVyIDgsIDE4NjQnLFxuICAgICAgICB0aXRsZTogJ1RoZSAxODY0IFdhcnRpbWUgUmVja29uaW5nJyxcbiAgICAgICAgdGVhc2VyOiAnV2l0aCBBdGxhbnRhIGZhbGxlbiBhbmQgVVNDVCB0cm9vcHMgYXQgZnVsbCBzdHJlbmd0aCwgdGhlIENhYmluZXQgY2hhcnRzIHRoZSBmaW5hbCBjb3Vyc2UuJyxcbiAgICAgICAgYm9keTogJ1RoZSBuYXRpb24gc3RhbmRzIG9uIHRoZSB0aHJlc2hvbGQgb2YgdmljdG9yeS4gU29sZGllcnMgaW4gdGhlIGZpZWxkXHUyMDE0aW5jbHVkaW5nIHRlbnMgb2YgdGhvdXNhbmRzIG9mIFVuaXRlZCBTdGF0ZXMgQ29sb3JlZCBUcm9vcHNcdTIwMTRhd2FpdCB5b3VyIGZpbmFsIHdhcnRpbWUgZGlyZWN0aXZlIGFzIEJyaXRhaW4gYW5kIEZyYW5jZSBhYmFuZG9uIGFsbCB0aG91Z2h0IG9mIGludGVydmVudGlvbi4nLFxuICAgICAgICBhZHZpc29yTm90ZTogJ0ZpbmFsIERpcmVjdGl2ZTogU3RhbmRpbmcgZmlybSBvbiBib3RoIFVuaW9uIGFuZCBBYm9saXRpb24gc2VhbHMgdGhlIGhpc3RvcmljYWwgdHJhbnNmb3JtYXRpb24gb2YgMTg2MVx1MjAxMzE4NjQuJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAndW5jb25kaXRpb25hbF9lbWFuY2lwYXRpb24nLFxuICAgICAgICAgICAgbGFiZWw6ICdTdGFuZCBGaXJtOiBVbmlvbiAmIFBlcm1hbmVudCBBYm9saXRpb24nLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdSZWplY3QgY29tcHJvbWlzZSBwZWFjZSBhbmQgY29tbWl0IHRoZSBmdWxsIHdlaWdodCBvZiBVU0NUIGFuZCBVbmlvbiBmb3JjZXMgdG8gdmljdG9yeS4nLFxuICAgICAgICAgICAgdGFnczogWydDYWJpbmV0ICsxMicsICdVU0NUICsyNCwwMDAnLCAnRXVybyBSaXNrIC0xMCddLFxuICAgICAgICAgICAgZWZmZWN0czogeyBjYWJpbmV0OiAxMiwgdXNjdDogMjQwMDAsIGV1cm9SaXNrOiAtMTAgfSxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ0hpc3RvcmljIE1hbmRhdGUgV29uIScsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ1RoZSB3YXJ0aW1lIGNvYWxpdGlvbiB0cml1bXBocy4gTmVhcmx5IDIwMCwwMDAgVVNDVCBzb2xkaWVycyBoZWxwIGNhcnJ5IHRoZSBVbmlvbiB0byBkZWNpc2l2ZSB2aWN0b3J5IGFuZCBwZXJtYW5lbnQgZW1hbmNpcGF0aW9uLicsXG4gICAgICAgICAgICBsb2dTdW1tYXJ5OiAnU2VjdXJlZCB0aGUgMTg2NCBtYW5kYXRlIGZvciBVbmlvbiBhbmQgcGVybWFuZW50IGFib2xpdGlvbi4nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICduZWdvdGlhdGVkX2FybWlzdGljZScsXG4gICAgICAgICAgICBsYWJlbDogJ1Byb2JlIENvbmRpdGlvbmFsIEFybWlzdGljZSBUZXJtcycsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1NpZ25hbCBvcGVubmVzcyB0byBhIG5lZ290aWF0ZWQgcGVhY2UgdG8gYXBwZWFzZSB3YXItd2VhcnkgZmFjdGlvbnMuJyxcbiAgICAgICAgICAgIHRhZ3M6IFsnQm9yZGVyICs4JywgJ0NhYmluZXQgLTE0JywgJ0V1cm8gUmlzayArOCddLFxuICAgICAgICAgICAgZWZmZWN0czogeyBib3JkZXJDb2FsaXRpb246IDgsIGNhYmluZXQ6IC0xNCwgZXVyb1Jpc2s6IDggfSxcbiAgICAgICAgICAgIG91dGNvbWVUaXRsZTogJ0NvYWxpdGlvbiBTaGFrZW4gYXQgdGhlIEZpbmlzaCcsXG4gICAgICAgICAgICBvdXRjb21lVGV4dDogJ0Fib2xpdGlvbmlzdHMgYW5kIGZyb250bGluZSBzb2xkaWVycyByZWNvaWwgYXQgdGFsayBvZiBjb21wcm9taXNlLCByaXNraW5nIHRoZSBoYXJkLXdvbiBtb3JhbCBjbGFyaXR5IG9mIHRoZSB3YXIuJyxcbiAgICAgICAgICAgIGxvZ1N1bW1hcnk6ICdQcm9iZWQgY29uZGl0aW9uYWwgYXJtaXN0aWNlIHRlcm1zIGluIGxhdGUgMTg2NC4nLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQm9yZGVyRnJhY3R1cmVDcmlzaXMoZGF0ZTogc3RyaW5nKTogRGlzcGF0Y2hJdGVtIHtcbiAgcmV0dXJuIHtcbiAgICBpZDogYGNyaXNpc19ib3JkZXJfJHtkYXRlLnJlcGxhY2UoL1xccysvZywgJ18nKX1gLFxuICAgIGtpbmQ6ICdjcmlzaXMnLFxuICAgIG9yaWdpbjogJ2JvcmRlcl9zdGF0ZXMnLFxuICAgIG9yaWdpbkxhYmVsOiAnQm9yZGVyLVN0YXRlIENyaXNpcycsXG4gICAgc2VuZGVyOiAnRW1lcmdlbmN5IENhYmluZXQgV2lyZScsXG4gICAgZGF0ZSxcbiAgICB0aXRsZTogJ0JvcmRlci1TdGF0ZSBQb2xpdGljYWwgRnJhY3R1cmUhJyxcbiAgICB0ZWFzZXI6ICdCb3JkZXItc3RhdGUgY29hbGl0aW9uIGhhcyBmYWxsZW4gYmVsb3cgMzUlXHUyMDE0ZGVsZWdhdGlvbnMgdGhyZWF0ZW4gdG8gYnJlYWsgd2l0aCB0aGUgQ2FiaW5ldCEnLFxuICAgIGJvZHk6ICdQb2xpdGljYWwgZnJhY3R1cmUgaGFzIGVydXB0ZWQgYWNyb3NzIEtlbnR1Y2t5LCBNaXNzb3VyaSwgYW5kIE1hcnlsYW5kLiBMb3lhbCB1bmlvbmlzdCBjb2FsaXRpb25zIGFyZSBzcGxpbnRlcmluZyB1bmRlciB3YXJ0aW1lIHByZXNzdXJlLCBkcmFnZ2luZyBkb3duIENhYmluZXQgU3VwcG9ydCBhbmQgZm9yY2luZyBhbiBlbWVyZ2VuY3kgY29tcHJvbWlzZS4nLFxuICAgIGFkdmlzb3JOb3RlOiAnQ3Jpc2lzIEFsZXJ0OiBSZXN0b3JlIEJvcmRlciBDb2FsaXRpb24gYWJvdmUgMzUlIG9yIHJlcGVhdGVkIGZyYWN0dXJlcyB3aWxsIGNvbGxhcHNlIHRoZSBDYWJpbmV0IScsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2VtZXJnZW5jeV9jb21wcm9taXNlJyxcbiAgICAgICAgbGFiZWw6ICdCcm9rZXIgRW1lcmdlbmN5IFBhdHJvbmFnZSAmIFJhaWwgR3VhcmFudGVlcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQ29tbWl0IFRyZWFzdXJ5IGZ1bmRzIGFuZCBmZWRlcmFsIG9mZmljZXMgdG8gcmVidWlsZCB0aGUgYm9yZGVyIGNvYWxpdGlvbi4nLFxuICAgICAgICB0YWdzOiBbJ0JvcmRlciArMTgnLCAnVHJlYXN1cnkgLTEyJywgJ0NhYmluZXQgLTQnXSxcbiAgICAgICAgZWZmZWN0czogeyBib3JkZXJDb2FsaXRpb246IDE4LCB0cmVhc3VyeTogLTEyLCBjYWJpbmV0OiAtNCB9LFxuICAgICAgICBvdXRjb21lVGl0bGU6ICdFbWVyZ2VuY3kgQ29tcHJvbWlzZSBIb2xkcycsXG4gICAgICAgIG91dGNvbWVUZXh0OiAnQm9yZGVyIGRlbGVnYXRpb25zIHN0ZXAgYmFjayBmcm9tIHRoZSBicmluaywgdGhvdWdoIHRoZSBlbWVyZ2VuY3kgY29uY2Vzc2lvbnMgc3RyYWluIHRoZSBUcmVhc3VyeS4nLFxuICAgICAgICBsb2dTdW1tYXJ5OiAnQnJva2VyZWQgYW4gZW1lcmdlbmN5IGNvbXByb21pc2UgdG8gaGVhbCBCb3JkZXItU3RhdGUgZnJhY3R1cmUuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaG9sZF9maXJtX2ZyYWN0dXJlJyxcbiAgICAgICAgbGFiZWw6ICdIb2xkIHRoZSBQb2xpY3kgTGluZSBXaXRob3V0IENvbmNlc3Npb25zJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdBYnNvcmIgdGhlIHBvbGl0aWNhbCBzaG9jayB0byBwcm90ZWN0IHdhciBmdW5kcyBhbmQgYWJvbGl0aW9uIG1vbWVudHVtLicsXG4gICAgICAgIHRhZ3M6IFsnQ2FiaW5ldCAtMTInLCAnQm9yZGVyICs4J10sXG4gICAgICAgIGVmZmVjdHM6IHsgY2FiaW5ldDogLTEyLCBib3JkZXJDb2FsaXRpb246IDggfSxcbiAgICAgICAgb3V0Y29tZVRpdGxlOiAnSGVhdnkgUG9saXRpY2FsIFRvbGwnLFxuICAgICAgICBvdXRjb21lVGV4dDogJ0NhYmluZXQgdW5pdHkgYWJzb3JicyBhIHB1bmlzaGluZyBibG93LCBidXQgZmVkZXJhbCBwb2xpY3kgcmVtYWlucyBpbnRhY3QuJyxcbiAgICAgICAgbG9nU3VtbWFyeTogJ0Fic29yYmVkIEJvcmRlci1TdGF0ZSBwb2xpdGljYWwgZnJhY3R1cmUgd2l0aG91dCBjb25jZXNzaW9ucy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQm9uZENydW5jaENyaXNpcyhkYXRlOiBzdHJpbmcpOiBEaXNwYXRjaEl0ZW0ge1xuICByZXR1cm4ge1xuICAgIGlkOiBgY3Jpc2lzX2JvbmRzXyR7ZGF0ZS5yZXBsYWNlKC9cXHMrL2csICdfJyl9YCxcbiAgICBraW5kOiAnY3Jpc2lzJyxcbiAgICBvcmlnaW46ICduZXdfeW9yaycsXG4gICAgb3JpZ2luTGFiZWw6ICdOZXcgWW9yayBCb25kIENyaXNpcycsXG4gICAgc2VuZGVyOiAnRW1lcmdlbmN5IFRyZWFzdXJ5IENhYmxlJyxcbiAgICBkYXRlLFxuICAgIHRpdGxlOiAnRW1lcmdlbmN5IFdhciBCb25kIENydW5jaCEnLFxuICAgIHRlYXNlcjogJ1dhciBUcmVhc3VyeSBoYXMgZmFsbGVuIGJlbG93IDI1JVx1MjAxNGFybXkgc3VwcGxpZXJzIGhhbHQgY3JlZGl0IHNoaXBtZW50cyEnLFxuICAgIGJvZHk6ICdUcmVhc3VyeSByZXNlcnZlcyBoYXZlIGRpcHBlZCBpbnRvIHRoZSBkYW5nZXIgem9uZS4gUXVhcnRlcm1hc3RlcnMgd2FybiB0aGF0IHJhaWwgYW5kIG11bml0aW9ucyBjb250cmFjdHMgd2lsbCBzdGFsbCB1bmxlc3MgZW1lcmdlbmN5IGNyZWRpdCBvciB0YXggbWVhc3VyZXMgYXJlIGFwcHJvdmVkIGltbWVkaWF0ZWx5LicsXG4gICAgYWR2aXNvck5vdGU6ICdDcmlzaXMgQWxlcnQ6IFN0YWJpbGl6ZSBXYXIgVHJlYXN1cnkgYWJvdmUgMjUlIHRvIHByZXZlbnQgcmVjdXJyaW5nIHN1cHBseSBwYW5pY3MuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnaGlnaF95aWVsZF9ib25kcycsXG4gICAgICAgIGxhYmVsOiAnRmxvYXQgRW1lcmdlbmN5IEhpZ2gtWWllbGQgV2FyIE5vdGVzJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdPZmZlciBzdGVlcCBpbnRlcmVzdCByYXRlcyB0byByZXN0b3JlIGNhc2ggaW1tZWRpYXRlbHkuJyxcbiAgICAgICAgdGFnczogWydUcmVhc3VyeSArMjAnLCAnQ2FiaW5ldCAtNiddLFxuICAgICAgICBlZmZlY3RzOiB7IHRyZWFzdXJ5OiAyMCwgY2FiaW5ldDogLTYgfSxcbiAgICAgICAgb3V0Y29tZVRpdGxlOiAnQ3JlZGl0IFJlc3RvcmVkIGF0IEhpZ2ggQ29zdCcsXG4gICAgICAgIG91dGNvbWVUZXh0OiAnQmFua3MgcmVvcGVuIGNyZWRpdCBsaW5lcyBhbmQgc3VwcGx5IHRyYWlucyByZXN1bWUgcm9sbGluZyB0b3dhcmQgdGhlIGZyb250LicsXG4gICAgICAgIGxvZ1N1bW1hcnk6ICdGbG9hdGVkIGVtZXJnZW5jeSBoaWdoLXlpZWxkIG5vdGVzIGR1cmluZyBhIFdhciBCb25kIENydW5jaC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdlbWVyZ2VuY3lfbGV2eScsXG4gICAgICAgIGxhYmVsOiAnRW5hY3QgRW1lcmdlbmN5IEV4Y2lzZSBMZXZ5JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdUYXggd2FydGltZSBjb21tZXJjZSBpbW1lZGlhdGVseSB0byBjbG9zZSB0aGUgZGVmaWNpdC4nLFxuICAgICAgICB0YWdzOiBbJ1RyZWFzdXJ5ICsxNicsICdDYWJpbmV0IC04JywgJ0JvcmRlciAtNCddLFxuICAgICAgICBlZmZlY3RzOiB7IHRyZWFzdXJ5OiAxNiwgY2FiaW5ldDogLTgsIGJvcmRlckNvYWxpdGlvbjogLTQgfSxcbiAgICAgICAgb3V0Y29tZVRpdGxlOiAnRGVmaWNpdCBCcmlkZ2VkIGJ5IEVtZXJnZW5jeSBUYXgnLFxuICAgICAgICBvdXRjb21lVGV4dDogJ1F1YXJ0ZXJtYXN0ZXJzIGFyZSBwYWlkLCB0aG91Z2ggdGF4cGF5ZXJzIGFuZCBib3JkZXIgbWVyY2hhbnRzIHByb3Rlc3QgbG91ZGx5LicsXG4gICAgICAgIGxvZ1N1bW1hcnk6ICdFbmFjdGVkIGVtZXJnZW5jeSBleGNpc2UgdGF4ZXMgdG8gcmVzb2x2ZSBhIFdhciBCb25kIENydW5jaC4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9O1xufVxuIiwgImltcG9ydCB7XG4gIENBTVBBSUdOX1RVUk5TLFxuICBjcmVhdGVCb25kQ3J1bmNoQ3Jpc2lzLFxuICBjcmVhdGVCb3JkZXJGcmFjdHVyZUNyaXNpcyxcbn0gZnJvbSAnLi9ldmVudHMnO1xuaW1wb3J0IHR5cGUge1xuICBEaXNwYXRjaEl0ZW0sXG4gIEdhbWVTdGF0ZSxcbiAgTWFwTm9kZUlkLFxuICBNZXRlckRlbHRhLFxuICBQb2xpY3lDaG9pY2UsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEVuZ2luZUNhbGxiYWNrcyB7XG4gIG9uU3RhdGVDaGFuZ2U6IChzdGF0ZTogR2FtZVN0YXRlKSA9PiB2b2lkO1xuICBvbk91dGNvbWVUb2FzdDogKHRpdGxlOiBzdHJpbmcsIGJvZHk6IHN0cmluZywgZGVsdGE6IE1ldGVyRGVsdGEsIG9yaWdpbjogTWFwTm9kZUlkLCBpc0dvb2Q6IGJvb2xlYW4pID0+IHZvaWQ7XG4gIG9uQ3Jpc2lzQWxlcnQ6ICgpID0+IHZvaWQ7XG4gIG9uRmFuZmFyZTogKCkgPT4gdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodikpKTtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVFbmdpbmUge1xuICBwdWJsaWMgc3RhdGU6IEdhbWVTdGF0ZTtcbiAgcHJpdmF0ZSBjYjogRW5naW5lQ2FsbGJhY2tzO1xuXG4gIGNvbnN0cnVjdG9yKGNiOiBFbmdpbmVDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2I7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnKTogR2FtZVN0YXRlIHtcbiAgICBjb25zdCBmaXJzdFR1cm4gPSBDQU1QQUlHTl9UVVJOU1swXTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuLFxuICAgICAgdHVybkluZGV4OiAwLFxuICAgICAgdG90YWxUdXJuczogQ0FNUEFJR05fVFVSTlMubGVuZ3RoLFxuICAgICAgZGF0ZUxhYmVsOiBmaXJzdFR1cm4uZGF0ZSxcbiAgICAgIHBoYXNlVGl0bGU6IGZpcnN0VHVybi5waGFzZVRpdGxlLFxuICAgICAgbWV0ZXJzOiB7XG4gICAgICAgIGNhYmluZXQ6IDY4LFxuICAgICAgICBib3JkZXJDb2FsaXRpb246IDY2LFxuICAgICAgICBldXJvUmlzazogNDIsXG4gICAgICAgIHRyZWFzdXJ5OiA2NCxcbiAgICAgICAgdXNjdDogMCxcbiAgICAgIH0sXG4gICAgICBsYXN0RGVsdGE6IHt9LFxuICAgICAgdmljdG9yeU1vbWVudHVtOiBmYWxzZSxcbiAgICAgIGVtYW5jaXBhdGlvbklzc3VlZDogZmFsc2UsXG4gICAgICBlbWFuY2lwYXRpb25UaW1pbmc6ICdub25lJyxcbiAgICAgIGVtYW5jaXBhdGlvblR1cm46IG51bGwsXG4gICAgICB1c2N0UGVyVHVybjogMCxcbiAgICAgIGFjdGl2ZURpc3BhdGNoZXM6IGZpcnN0VHVybi5kaXNwYXRjaGVzLm1hcCgoZCkgPT4gKHsgLi4uZCB9KSksXG4gICAgICByZXNvbHZlZElkczogW10sXG4gICAgICBpbnNwZWN0ZWREaXNwYXRjaElkOiBudWxsLFxuICAgICAgY3Jpc2lzSW5qZWN0ZWRUaGlzVHVybjogZmFsc2UsXG4gICAgICBoaXN0b3J5OiBbXSxcbiAgICAgIG91dGNvbWU6IG51bGwsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAzLFxuICAgICAgcGF1c2VkOiBmYWxzZSxcbiAgICAgIGVsYXBzZWQ6IDAsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogMC4yNTUsXG4gICAgICAgIHk6IDAuNTYyLFxuICAgICAgICBhY3RpdmVOb2RlOiAnd2FzaGluZ3RvbicsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc3RhcnQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5yZWNvbXB1dGVTY29yZSgpO1xuICAgIHRoaXMuY2Iub25TdGF0ZUNoYW5nZSh0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZXN0YXJ0KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUucGF1c2VkIHx8IHNlY29uZHMgPD0gMCkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuZWxhcHNlZCArPSBzZWNvbmRzO1xuICB9XG5cbiAgcHVibGljIHBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUucGF1c2VkID0gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXN1bWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBpbnNwZWN0RGlzcGF0Y2goaWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmIChpZCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5zdGF0ZS5pbnNwZWN0ZWREaXNwYXRjaElkID0gbnVsbDtcbiAgICAgIHRoaXMuY2Iub25TdGF0ZUNoYW5nZSh0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgZm91bmQgPSB0aGlzLnN0YXRlLmFjdGl2ZURpc3BhdGNoZXMuZmluZCgoZCkgPT4gZC5pZCA9PT0gaWQpO1xuICAgIGlmICghZm91bmQpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLmluc3BlY3RlZERpc3BhdGNoSWQgPSBmb3VuZC5pZDtcbiAgICB0aGlzLnN0YXRlLnBsYXllci5hY3RpdmVOb2RlID0gZm91bmQub3JpZ2luO1xuICAgIHRoaXMuY2Iub25TdGF0ZUNoYW5nZSh0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBpbnNwZWN0QnlOb2RlKG5vZGVJZDogTWFwTm9kZUlkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBtYXRjaCA9IHRoaXMuc3RhdGUuYWN0aXZlRGlzcGF0Y2hlcy5maW5kKChkKSA9PiBkLm9yaWdpbiA9PT0gbm9kZUlkKTtcbiAgICBpZiAobWF0Y2gpIHtcbiAgICAgIHRoaXMuaW5zcGVjdERpc3BhdGNoKG1hdGNoLmlkKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgY2FuSXNzdWVFYXJseVByb2NsYW1hdGlvbigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgIXRoaXMuc3RhdGUuZW1hbmNpcGF0aW9uSXNzdWVkICYmXG4gICAgICB0aGlzLnN0YXRlLnR1cm5JbmRleCA+PSAyICYmXG4gICAgICB0aGlzLnN0YXRlLnR1cm5JbmRleCA8PSA1XG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBpc3N1ZUVhcmx5UHJvY2xhbWF0aW9uKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jYW5Jc3N1ZUVhcmx5UHJvY2xhbWF0aW9uKCkpIHJldHVybjtcblxuICAgIGNvbnN0IGhhc1ZpY3RvcnkgPSB0aGlzLnN0YXRlLnZpY3RvcnlNb21lbnR1bTtcbiAgICBjb25zdCBkZWx0YTogTWV0ZXJEZWx0YSA9IGhhc1ZpY3RvcnlcbiAgICAgID8geyBldXJvUmlzazogLTI4LCB1c2N0OiA0NTAwMCwgY2FiaW5ldDogMTIsIGJvcmRlckNvYWxpdGlvbjogLTYgfVxuICAgICAgOiB7IGV1cm9SaXNrOiAtOSwgdXNjdDogMTQwMDAsIGNhYmluZXQ6IC0xNCwgYm9yZGVyQ29hbGl0aW9uOiAtMjYgfTtcblxuICAgIHRoaXMuc3RhdGUuZW1hbmNpcGF0aW9uSXNzdWVkID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLmVtYW5jaXBhdGlvblR1cm4gPSB0aGlzLnN0YXRlLnR1cm5JbmRleDtcbiAgICB0aGlzLnN0YXRlLmVtYW5jaXBhdGlvblRpbWluZyA9IGhhc1ZpY3RvcnkgPyAncG9zdF9hbnRpZXRhbScgOiAnZWFybHknO1xuICAgIHRoaXMuc3RhdGUudXNjdFBlclR1cm4gKz0gaGFzVmljdG9yeSA/IDI4MDAwIDogMTAwMDA7XG5cbiAgICB0aGlzLmFwcGx5RGVsdGEoZGVsdGEpO1xuICAgIHRoaXMuc3RhdGUuaGlzdG9yeS5wdXNoKHtcbiAgICAgIGRhdGU6IHRoaXMuc3RhdGUuZGF0ZUxhYmVsLFxuICAgICAgdGl0bGU6ICdFbWFuY2lwYXRpb24gUHJvY2xhbWF0aW9uJyxcbiAgICAgIHN1bW1hcnk6IGhhc1ZpY3RvcnlcbiAgICAgICAgPyAnSXNzdWVkIHRoZSBFbWFuY2lwYXRpb24gUHJvY2xhbWF0aW9uIHdpdGggQW50aWV0YW0gVmljdG9yeSBNb21lbnR1bSEnXG4gICAgICAgIDogJ0lzc3VlZCB0aGUgRW1hbmNpcGF0aW9uIFByb2NsYW1hdGlvbiBlYXJseSBiZWZvcmUgYSBkZWNpc2l2ZSBiYXR0bGVmaWVsZCB2aWN0b3J5LicsXG4gICAgfSk7XG5cbiAgICAvLyBJZiB0aGUgSmFuIDE4NjMgcHJvY2xhbWF0aW9uIGRpc3BhdGNoIGlzIGN1cnJlbnRseSBvbiBkZWNrLCByZW1vdmUgaXQgYXMgYWxyZWFkeSBmdWxmaWxsZWRcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZURpc3BhdGNoZXMgPSB0aGlzLnN0YXRlLmFjdGl2ZURpc3BhdGNoZXMuZmlsdGVyKFxuICAgICAgKGQpID0+IGQuaWQgIT09ICd0Nl9lbWFuY2lwYXRpb24nXG4gICAgKTtcblxuICAgIGlmIChoYXNWaWN0b3J5KSB7XG4gICAgICB0aGlzLmNiLm9uRmFuZmFyZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNiLm9uQ3Jpc2lzQWxlcnQoKTtcbiAgICB9XG5cbiAgICB0aGlzLmNiLm9uT3V0Y29tZVRvYXN0KFxuICAgICAgaGFzVmljdG9yeSA/ICdIaXN0b3JpYyBFbWFuY2lwYXRpb24gUHJvY2xhaW1lZCEnIDogJ1ByZW1hdHVyZSBQcm9jbGFtYXRpb24gQmFja2xhc2ghJyxcbiAgICAgIGhhc1ZpY3RvcnlcbiAgICAgICAgPyAnQmFja2VkIGJ5IGJhdHRsZWZpZWxkIHZpY3RvcnksIHRoZSBQcm9jbGFtYXRpb24gZGV0ZXJzIEJyaXRhaW4gJiBGcmFuY2UgYW5kIGlnbml0ZXMgVVNDVCBlbmxpc3RtZW50LidcbiAgICAgICAgOiAnSXNzdWVkIHdpdGhvdXQgYSBkZWNpc2l2ZSB2aWN0b3J5LCBCb3JkZXIgU3RhdGVzIHJlZWwgZnJvbSBwb2xpdGljYWwgZnJhY3R1cmUgYW5kIExvbmRvbiByZW1haW5zIHNrZXB0aWNhbC4nLFxuICAgICAgZGVsdGEsXG4gICAgICAnd2FzaGluZ3RvbicsXG4gICAgICBoYXNWaWN0b3J5XG4gICAgKTtcblxuICAgIHRoaXMuY2hlY2tFbmRPckFkdmFuY2UoKTtcbiAgICB0aGlzLmNiLm9uU3RhdGVDaGFuZ2UodGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgY2hvb3NlUG9saWN5KGRpc3BhdGNoSWQ6IHN0cmluZywgY2hvaWNlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgZGlzcGF0Y2ggPSB0aGlzLnN0YXRlLmFjdGl2ZURpc3BhdGNoZXMuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGlzcGF0Y2hJZCk7XG4gICAgaWYgKCFkaXNwYXRjaCkgcmV0dXJuO1xuICAgIGNvbnN0IGNob2ljZSA9IGRpc3BhdGNoLmNob2ljZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gY2hvaWNlSWQpO1xuICAgIGlmICghY2hvaWNlKSByZXR1cm47XG5cbiAgICBjb25zdCBlZmZlY3RpdmVEZWx0YSA9IHRoaXMuY29tcHV0ZUFkanVzdGVkRGVsdGEoZGlzcGF0Y2gsIGNob2ljZSk7XG5cbiAgICBpZiAoY2hvaWNlLnNldHNWaWN0b3J5TW9tZW50dW0pIHtcbiAgICAgIHRoaXMuc3RhdGUudmljdG9yeU1vbWVudHVtID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoY2hvaWNlLmlzc3Vlc0VtYW5jaXBhdGlvbikge1xuICAgICAgdGhpcy5zdGF0ZS5lbWFuY2lwYXRpb25Jc3N1ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS5lbWFuY2lwYXRpb25UdXJuID0gdGhpcy5zdGF0ZS50dXJuSW5kZXg7XG4gICAgICBpZiAoY2hvaWNlLmlzc3Vlc0VtYW5jaXBhdGlvbiA9PT0gJ25hcnJvdycpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5lbWFuY2lwYXRpb25UaW1pbmcgPSAnbmFycm93JztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RhdGUuZW1hbmNpcGF0aW9uVGltaW5nID0gdGhpcy5zdGF0ZS52aWN0b3J5TW9tZW50dW1cbiAgICAgICAgICA/ICdwb3N0X2FudGlldGFtJ1xuICAgICAgICAgIDogJ2Vhcmx5JztcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnN0YXRlLmVtYW5jaXBhdGlvblRpbWluZyA9PT0gJ3Bvc3RfYW50aWV0YW0nKSB7XG4gICAgICAgIHRoaXMuY2Iub25GYW5mYXJlKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGNob2ljZS5lbmFibGVzVXNjdEdyb3d0aCkge1xuICAgICAgdGhpcy5zdGF0ZS51c2N0UGVyVHVybiArPSBjaG9pY2UuZW5hYmxlc1VzY3RHcm93dGg7XG4gICAgfVxuXG4gICAgdGhpcy5hcHBseURlbHRhKGVmZmVjdGl2ZURlbHRhKTtcblxuICAgIHRoaXMuc3RhdGUuaGlzdG9yeS5wdXNoKHtcbiAgICAgIGRhdGU6IGRpc3BhdGNoLmRhdGUsXG4gICAgICB0aXRsZTogZGlzcGF0Y2gudGl0bGUsXG4gICAgICBzdW1tYXJ5OiBjaG9pY2UubG9nU3VtbWFyeSxcbiAgICB9KTtcblxuICAgIC8vIFJlbW92ZSByZXNvbHZlZCBkaXNwYXRjaFxuICAgIHRoaXMuc3RhdGUuYWN0aXZlRGlzcGF0Y2hlcyA9IHRoaXMuc3RhdGUuYWN0aXZlRGlzcGF0Y2hlcy5maWx0ZXIoXG4gICAgICAoZCkgPT4gZC5pZCAhPT0gZGlzcGF0Y2hJZFxuICAgICk7XG4gICAgdGhpcy5zdGF0ZS5yZXNvbHZlZElkcy5wdXNoKGRpc3BhdGNoSWQpO1xuICAgIHRoaXMuc3RhdGUuaW5zcGVjdGVkRGlzcGF0Y2hJZCA9IG51bGw7XG5cbiAgICBjb25zdCBuZXRHb29kID1cbiAgICAgIChlZmZlY3RpdmVEZWx0YS5jYWJpbmV0ID8/IDApIC0gKGVmZmVjdGl2ZURlbHRhLmV1cm9SaXNrID8/IDApID49IDA7XG5cbiAgICB0aGlzLmNiLm9uT3V0Y29tZVRvYXN0KFxuICAgICAgY2hvaWNlLm91dGNvbWVUaXRsZSxcbiAgICAgIGNob2ljZS5vdXRjb21lVGV4dCxcbiAgICAgIGVmZmVjdGl2ZURlbHRhLFxuICAgICAgZGlzcGF0Y2gub3JpZ2luLFxuICAgICAgbmV0R29vZFxuICAgICk7XG5cbiAgICB0aGlzLmNoZWNrRW5kT3JBZHZhbmNlKCk7XG4gICAgdGhpcy5jYi5vblN0YXRlQ2hhbmdlKHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlQWRqdXN0ZWREZWx0YShcbiAgICBkaXNwYXRjaDogRGlzcGF0Y2hJdGVtLFxuICAgIGNob2ljZTogUG9saWN5Q2hvaWNlXG4gICk6IE1ldGVyRGVsdGEge1xuICAgIGNvbnN0IGRlbHRhOiBNZXRlckRlbHRhID0geyAuLi5jaG9pY2UuZWZmZWN0cyB9O1xuXG4gICAgLy8gSWYgaXNzdWluZyBmdWxsIEVtYW5jaXBhdGlvbiBpbiBUdXJuIDYgV0lUSE9VVCBBbnRpZXRhbSBWaWN0b3J5IE1vbWVudHVtLCB3ZWFrZW4gZGV0ZXJyZW5jZVxuICAgIGlmIChcbiAgICAgIGRpc3BhdGNoLmlkID09PSAndDZfZW1hbmNpcGF0aW9uJyAmJlxuICAgICAgY2hvaWNlLmlkID09PSAnc2lnbl9mdWxsX2VtYW5jaXBhdGlvbicgJiZcbiAgICAgICF0aGlzLnN0YXRlLnZpY3RvcnlNb21lbnR1bVxuICAgICkge1xuICAgICAgZGVsdGEuZXVyb1Jpc2sgPSAtMTI7XG4gICAgICBkZWx0YS5ib3JkZXJDb2FsaXRpb24gPSAtMTY7XG4gICAgICBkZWx0YS51c2N0ID0gMjUwMDA7XG4gICAgfVxuXG4gICAgLy8gSW4gVHVybiA4IExhaXJkIFJhbXMsIGlmIEVtYW5jaXBhdGlvbiB3YXMgTk9UIGlzc3VlZCwgdWx0aW1hdHVtIGlzIGxlc3MgZWZmZWN0aXZlXG4gICAgaWYgKFxuICAgICAgZGlzcGF0Y2guaWQgPT09ICd0OF9sYWlyZF9yYW1zJyAmJlxuICAgICAgY2hvaWNlLmlkID09PSAnZmlybV91bHRpbWF0dW0nICYmXG4gICAgICAhdGhpcy5zdGF0ZS5lbWFuY2lwYXRpb25Jc3N1ZWRcbiAgICApIHtcbiAgICAgIGRlbHRhLmV1cm9SaXNrID0gLTY7XG4gICAgICBkZWx0YS5jYWJpbmV0ID0gLTQ7XG4gICAgfVxuXG4gICAgcmV0dXJuIGRlbHRhO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseURlbHRhKGRlbHRhOiBNZXRlckRlbHRhKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHRoaXMuc3RhdGUubWV0ZXJzO1xuICAgIG0uY2FiaW5ldCA9IGNsYW1wKG0uY2FiaW5ldCArIChkZWx0YS5jYWJpbmV0ID8/IDApLCAwLCAxMDApO1xuICAgIG0uYm9yZGVyQ29hbGl0aW9uID0gY2xhbXAobS5ib3JkZXJDb2FsaXRpb24gKyAoZGVsdGEuYm9yZGVyQ29hbGl0aW9uID8/IDApLCAwLCAxMDApO1xuICAgIG0uZXVyb1Jpc2sgPSBjbGFtcChtLmV1cm9SaXNrICsgKGRlbHRhLmV1cm9SaXNrID8/IDApLCAwLCAxMDApO1xuICAgIG0udHJlYXN1cnkgPSBjbGFtcChtLnRyZWFzdXJ5ICsgKGRlbHRhLnRyZWFzdXJ5ID8/IDApLCAwLCAxMDApO1xuICAgIG0udXNjdCA9IGNsYW1wKG0udXNjdCArIChkZWx0YS51c2N0ID8/IDApLCAwLCAyMDAwMDApO1xuICAgIHRoaXMuc3RhdGUubGFzdERlbHRhID0gZGVsdGE7XG4gICAgdGhpcy5yZWNvbXB1dGVTY29yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0VuZE9yQWR2YW5jZSgpOiB2b2lkIHtcbiAgICBjb25zdCBtID0gdGhpcy5zdGF0ZS5tZXRlcnM7XG5cbiAgICAvLyBJbW1lZGlhdGUgbG9zcyBjaGVja3NcbiAgICBpZiAobS5jYWJpbmV0IDw9IDApIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZSgnY2FiaW5ldF9jb2xsYXBzZScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAobS5ldXJvUmlzayA+PSAxMDApIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZSgnZXVyb19yZWNvZ25pdGlvbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIElmIGRpc3BhdGNoZXMgcmVtYWluIGluIGN1cnJlbnQgdHVybiwgc3RheSBvbiBjdXJyZW50IHR1cm5cbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVEaXNwYXRjaGVzLmxlbmd0aCA+IDApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBEeW5hbWljIGNyaXNpcyBjaGVja3MgYmVmb3JlIGFkdmFuY2luZyB0byBuZXh0IHR1cm5cbiAgICBpZiAoIXRoaXMuc3RhdGUuY3Jpc2lzSW5qZWN0ZWRUaGlzVHVybikge1xuICAgICAgaWYgKG0uYm9yZGVyQ29hbGl0aW9uIDwgMzUpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5jcmlzaXNJbmplY3RlZFRoaXNUdXJuID0gdHJ1ZTtcbiAgICAgICAgLy8gUG9saXRpY2FsIGZyYWN0dXJlIGltbWVkaWF0ZWx5IGhpdHMgQ2FiaW5ldCBTdXBwb3J0XG4gICAgICAgIG0uY2FiaW5ldCA9IGNsYW1wKG0uY2FiaW5ldCAtIDgsIDAsIDEwMCk7XG4gICAgICAgIGlmIChtLmNhYmluZXQgPD0gMCkge1xuICAgICAgICAgIHRoaXMuZmluaXNoR2FtZSgnY2FiaW5ldF9jb2xsYXBzZScpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnN0YXRlLmFjdGl2ZURpc3BhdGNoZXMgPSBbXG4gICAgICAgICAgY3JlYXRlQm9yZGVyRnJhY3R1cmVDcmlzaXModGhpcy5zdGF0ZS5kYXRlTGFiZWwpLFxuICAgICAgICBdO1xuICAgICAgICB0aGlzLmNiLm9uQ3Jpc2lzQWxlcnQoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAobS50cmVhc3VyeSA8IDI1KSB7XG4gICAgICAgIHRoaXMuc3RhdGUuY3Jpc2lzSW5qZWN0ZWRUaGlzVHVybiA9IHRydWU7XG4gICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlRGlzcGF0Y2hlcyA9IFtcbiAgICAgICAgICBjcmVhdGVCb25kQ3J1bmNoQ3Jpc2lzKHRoaXMuc3RhdGUuZGF0ZUxhYmVsKSxcbiAgICAgICAgXTtcbiAgICAgICAgdGhpcy5jYi5vbkNyaXNpc0FsZXJ0KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHRvIG5leHQgaGlzdG9yaWNhbCB0dXJuXG4gICAgY29uc3QgbmV4dElkeCA9IHRoaXMuc3RhdGUudHVybkluZGV4ICsgMTtcbiAgICBpZiAobmV4dElkeCA+PSBDQU1QQUlHTl9UVVJOUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZSgndmljdG9yeScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUudHVybkluZGV4ID0gbmV4dElkeDtcbiAgICB0aGlzLnN0YXRlLmNyaXNpc0luamVjdGVkVGhpc1R1cm4gPSBmYWxzZTtcbiAgICBjb25zdCBuZXh0VHVybiA9IENBTVBBSUdOX1RVUk5TW25leHRJZHhdO1xuICAgIHRoaXMuc3RhdGUuZGF0ZUxhYmVsID0gbmV4dFR1cm4uZGF0ZTtcbiAgICB0aGlzLnN0YXRlLnBoYXNlVGl0bGUgPSBuZXh0VHVybi5waGFzZVRpdGxlO1xuXG4gICAgLy8gT25nb2luZyB3YXJ0aW1lIGRyaWZ0OiBFdXJvcGVhbiBjb3R0b24gcHJlc3N1cmUgcmlzZXMgc2xvd2x5IGlmIEVtYW5jaXBhdGlvbiBpc24ndCBpc3N1ZWQ7XG4gICAgLy8gVVNDVCBncm93cyBhdXRvbWF0aWNhbGx5IGVhY2ggdHVybiBvbmNlIHVubG9ja2VkXG4gICAgaWYgKCF0aGlzLnN0YXRlLmVtYW5jaXBhdGlvbklzc3VlZCAmJiBuZXh0SWR4ID49IDIpIHtcbiAgICAgIG0uZXVyb1Jpc2sgPSBjbGFtcChtLmV1cm9SaXNrICsgNSwgMCwgMTAwKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUudXNjdFBlclR1cm4gPiAwKSB7XG4gICAgICBtLnVzY3QgPSBjbGFtcChtLnVzY3QgKyB0aGlzLnN0YXRlLnVzY3RQZXJUdXJuLCAwLCAyMDAwMDApO1xuICAgIH1cblxuICAgIC8vIEZpbHRlciBvdXQgVHVybiA2IEVtYW5jaXBhdGlvbiBkaXNwYXRjaCBpZiB0aGUgcGxheWVyIGFscmVhZHkgaXNzdWVkIGl0IGVhcmxpZXJcbiAgICBsZXQgZGlzcGF0Y2hlcyA9IG5leHRUdXJuLmRpc3BhdGNoZXMubWFwKChkKSA9PiAoeyAuLi5kIH0pKTtcbiAgICBpZiAobmV4dElkeCA9PT0gNSAmJiB0aGlzLnN0YXRlLmVtYW5jaXBhdGlvbklzc3VlZCkge1xuICAgICAgZGlzcGF0Y2hlcyA9IGRpc3BhdGNoZXMuZmlsdGVyKChkKSA9PiBkLmlkICE9PSAndDZfZW1hbmNpcGF0aW9uJyk7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVEaXNwYXRjaGVzID0gZGlzcGF0Y2hlcztcbiAgICB0aGlzLnJlY29tcHV0ZVNjb3JlKCk7XG5cbiAgICBpZiAobS5ldXJvUmlzayA+PSAxMDApIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZSgnZXVyb19yZWNvZ25pdGlvbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoR2FtZShvdXRjb21lOiAndmljdG9yeScgfCAnY2FiaW5ldF9jb2xsYXBzZScgfCAnZXVyb19yZWNvZ25pdGlvbicpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLm91dGNvbWUgPSBvdXRjb21lO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLmluc3BlY3RlZERpc3BhdGNoSWQgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlRGlzcGF0Y2hlcyA9IFtdO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICBpZiAob3V0Y29tZSA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICB0aGlzLmNiLm9uRmFuZmFyZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNiLm9uQ3Jpc2lzQWxlcnQoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlY29tcHV0ZVNjb3JlKCk6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLnN0YXRlLm1ldGVycztcbiAgICBjb25zdCB0aW1pbmdCb251cyA9IHRoaXMuc3RhdGUuZW1hbmNpcGF0aW9uVGltaW5nID09PSAncG9zdF9hbnRpZXRhbScgPyAyNTAgOiB0aGlzLnN0YXRlLmVtYW5jaXBhdGlvbklzc3VlZCA/IDEwMCA6IDA7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IE1hdGgubWF4KFxuICAgICAgMCxcbiAgICAgIE1hdGgucm91bmQoXG4gICAgICAgIG0uY2FiaW5ldCAqIDQgK1xuICAgICAgICAgIG0uYm9yZGVyQ29hbGl0aW9uICogMiArXG4gICAgICAgICAgKDEwMCAtIG0uZXVyb1Jpc2spICogNCArXG4gICAgICAgICAgbS50cmVhc3VyeSAqIDIgK1xuICAgICAgICAgIG0udXNjdCAvIDI1MCArXG4gICAgICAgICAgdGltaW5nQm9udXNcbiAgICAgIClcbiAgICApO1xuICAgIHRoaXMuc3RhdGUubGl2ZXMgPSBtLmNhYmluZXQgPiA1MCA/IDMgOiBtLmNhYmluZXQgPiAyMCA/IDIgOiBtLmNhYmluZXQgPiAwID8gMSA6IDA7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZSwgTWFwTm9kZUlkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBNYXBOb2RlRGVmIHtcbiAgaWQ6IE1hcE5vZGVJZDtcbiAgbGFiZWw6IHN0cmluZztcbiAgdTogbnVtYmVyOyAvLyBub3JtYWxpemVkIFswLi4xXSBvbiB3YXJfcm9vbV9tYXAucG5nXG4gIHY6IG51bWJlcjtcbiAgaXNIdWI/OiBib29sZWFuO1xuICBpc0V1cm9wZT86IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBDYWJsZURlZiB7XG4gIGZyb206IE1hcE5vZGVJZDtcbiAgdG86IE1hcE5vZGVJZDtcbiAgYXJjTGlmdDogbnVtYmVyOyAvLyBuZWdhdGl2ZSBiZW5kcyB1cHdhcmQgYWNyb3NzIE5vcnRoIEF0bGFudGljXG4gIGtpbmQ6ICdhdGxhbnRpYycgfCAnZG9tZXN0aWMnIHwgJ2Zyb250bGluZSc7XG59XG5cbmludGVyZmFjZSBCdXJzdFBhcnRpY2xlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBjb2xvcjogc3RyaW5nO1xuICBzaXplOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBEdXN0TW90ZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICByOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmNvbnN0IE1BUF9OT0RFUzogTWFwTm9kZURlZltdID0gW1xuICB7IGlkOiAnd2FzaGluZ3RvbicsIGxhYmVsOiAnV2FzaGluZ3RvbiBELkMuJywgdTogMC4yNTUsIHY6IDAuNTYyLCBpc0h1YjogdHJ1ZSB9LFxuICB7IGlkOiAnYW50aWV0YW0nLCBsYWJlbDogJ0FudGlldGFtJywgdTogMC4yMzYsIHY6IDAuNTMyIH0sXG4gIHsgaWQ6ICdmb3J0X21vbnJvZScsIGxhYmVsOiAnRm9ydCBNb25yb2UnLCB1OiAwLjI2MiwgdjogMC42MDggfSxcbiAgeyBpZDogJ2JvcmRlcl9zdGF0ZXMnLCBsYWJlbDogJ0JvcmRlciBTdGF0ZXMnLCB1OiAwLjE3OCwgdjogMC41NzYgfSxcbiAgeyBpZDogJ25ld195b3JrJywgbGFiZWw6ICdOZXcgWW9yaycsIHU6IDAuMjg1LCB2OiAwLjUwMiB9LFxuICB7IGlkOiAnY2hhcmxlc3RvbicsIGxhYmVsOiAnQ2hhcmxlc3RvbicsIHU6IDAuMjM0LCB2OiAwLjY2NSB9LFxuICB7IGlkOiAnbG9uZG9uJywgbGFiZWw6ICdMb25kb24nLCB1OiAwLjgwNiwgdjogMC4zNjIsIGlzRXVyb3BlOiB0cnVlIH0sXG4gIHsgaWQ6ICdwYXJpcycsIGxhYmVsOiAnUGFyaXMnLCB1OiAwLjgzNCwgdjogMC40NDIsIGlzRXVyb3BlOiB0cnVlIH0sXG5dO1xuXG5jb25zdCBDQUJMRVM6IENhYmxlRGVmW10gPSBbXG4gIHsgZnJvbTogJ3dhc2hpbmd0b24nLCB0bzogJ2xvbmRvbicsIGFyY0xpZnQ6IC0wLjE3LCBraW5kOiAnYXRsYW50aWMnIH0sXG4gIHsgZnJvbTogJ3dhc2hpbmd0b24nLCB0bzogJ3BhcmlzJywgYXJjTGlmdDogLTAuMDksIGtpbmQ6ICdhdGxhbnRpYycgfSxcbiAgeyBmcm9tOiAnd2FzaGluZ3RvbicsIHRvOiAnYm9yZGVyX3N0YXRlcycsIGFyY0xpZnQ6IC0wLjAzLCBraW5kOiAnZG9tZXN0aWMnIH0sXG4gIHsgZnJvbTogJ3dhc2hpbmd0b24nLCB0bzogJ25ld195b3JrJywgYXJjTGlmdDogLTAuMDI1LCBraW5kOiAnZG9tZXN0aWMnIH0sXG4gIHsgZnJvbTogJ3dhc2hpbmd0b24nLCB0bzogJ2FudGlldGFtJywgYXJjTGlmdDogLTAuMDIsIGtpbmQ6ICdmcm9udGxpbmUnIH0sXG4gIHsgZnJvbTogJ3dhc2hpbmd0b24nLCB0bzogJ2ZvcnRfbW9ucm9lJywgYXJjTGlmdDogMC4wMiwga2luZDogJ2Zyb250bGluZScgfSxcbiAgeyBmcm9tOiAnd2FzaGluZ3RvbicsIHRvOiAnY2hhcmxlc3RvbicsIGFyY0xpZnQ6IDAuMDQsIGtpbmQ6ICdmcm9udGxpbmUnIH0sXG5dO1xuXG5leHBvcnQgY2xhc3MgV2FyUm9vbU1hcFJlbmRlcmVyIHtcbiAgcHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEO1xuICBwcml2YXRlIGJnSW1nOiBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIGJnTG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgdGVsZWdyYXBoSW1nOiBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIHRlbGVncmFwaExvYWRlZCA9IGZhbHNlO1xuXG4gIHByaXZhdGUgd2lkdGggPSAxMjgwO1xuICBwcml2YXRlIGhlaWdodCA9IDcyMDtcbiAgcHJpdmF0ZSBkcHIgPSAxO1xuXG4gIC8vIENvdmVyLWZpdCBtYXAgcmVjdCBpbiBDU1MgcGl4ZWxzXG4gIHByaXZhdGUgbWFwWCA9IDA7XG4gIHByaXZhdGUgbWFwWSA9IDA7XG4gIHByaXZhdGUgbWFwVyA9IDEyODA7XG4gIHByaXZhdGUgbWFwSCA9IDcyMDtcblxuICBwcml2YXRlIHBhcnRpY2xlczogQnVyc3RQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgZHVzdDogRHVzdE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIGhvdmVyZWROb2RlOiBNYXBOb2RlSWQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBvbk5vZGVDbGljazogKG5vZGVJZDogTWFwTm9kZUlkKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsIG9uTm9kZUNsaWNrOiAobm9kZUlkOiBNYXBOb2RlSWQpID0+IHZvaWQpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICBpZiAoIWN0eCkgdGhyb3cgbmV3IEVycm9yKCcyRCBjYW52YXMgY29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgIHRoaXMuY3R4ID0gY3R4O1xuICAgIHRoaXMub25Ob2RlQ2xpY2sgPSBvbk5vZGVDbGljaztcblxuICAgIHRoaXMuYmdJbWcgPSBuZXcgSW1hZ2UoKTtcbiAgICB0aGlzLmJnSW1nLm9ubG9hZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuYmdMb2FkZWQgPSB0cnVlO1xuICAgICAgdGhpcy5jb21wdXRlTWFwUmVjdCgpO1xuICAgIH07XG4gICAgdGhpcy5iZ0ltZy5zcmMgPSAnYXNzZXRzL2JhY2tncm91bmRzL3dhcl9yb29tX21hcC5wbmcnO1xuXG4gICAgdGhpcy50ZWxlZ3JhcGhJbWcgPSBuZXcgSW1hZ2UoKTtcbiAgICB0aGlzLnRlbGVncmFwaEltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLnRlbGVncmFwaExvYWRlZCA9IHRydWU7XG4gICAgfTtcbiAgICB0aGlzLnRlbGVncmFwaEltZy5zcmMgPSAnYXNzZXRzL3Nwcml0ZXMvYnJhc3NfdGVsZWdyYXBoLnBuZyc7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI4OyBpKyspIHtcbiAgICAgIHRoaXMuZHVzdC5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMDA4LFxuICAgICAgICB2eTogLTAuMDA0IC0gTWF0aC5yYW5kb20oKSAqIDAuMDA2LFxuICAgICAgICByOiAxICsgTWF0aC5yYW5kb20oKSAqIDEuOCxcbiAgICAgICAgYWxwaGE6IDAuMTQgKyBNYXRoLnJhbmRvbSgpICogMC4yNCxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMucmVzaXplKCk7XG4gICAgdGhpcy5iaW5kUG9pbnRlckV2ZW50cygpO1xuICB9XG5cbiAgcHVibGljIHJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuICAgIHRoaXMud2lkdGggPSBNYXRoLm1heCgxLCB3aW5kb3cuaW5uZXJXaWR0aCk7XG4gICAgdGhpcy5oZWlnaHQgPSBNYXRoLm1heCgxLCB3aW5kb3cuaW5uZXJIZWlnaHQpO1xuICAgIHRoaXMuY2FudmFzLndpZHRoID0gTWF0aC5mbG9vcih0aGlzLndpZHRoICogdGhpcy5kcHIpO1xuICAgIHRoaXMuY2FudmFzLmhlaWdodCA9IE1hdGguZmxvb3IodGhpcy5oZWlnaHQgKiB0aGlzLmRwcik7XG4gICAgdGhpcy5jdHguc2V0VHJhbnNmb3JtKHRoaXMuZHByLCAwLCAwLCB0aGlzLmRwciwgMCwgMCk7XG4gICAgdGhpcy5jb21wdXRlTWFwUmVjdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlTWFwUmVjdCgpOiB2b2lkIHtcbiAgICBjb25zdCBpbWdXID0gdGhpcy5iZ0xvYWRlZCAmJiB0aGlzLmJnSW1nLm5hdHVyYWxXaWR0aCA+IDAgPyB0aGlzLmJnSW1nLm5hdHVyYWxXaWR0aCA6IDIwNDg7XG4gICAgY29uc3QgaW1nSCA9IHRoaXMuYmdMb2FkZWQgJiYgdGhpcy5iZ0ltZy5uYXR1cmFsSGVpZ2h0ID4gMCA/IHRoaXMuYmdJbWcubmF0dXJhbEhlaWdodCA6IDEwMjQ7XG4gICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCh0aGlzLndpZHRoIC8gaW1nVywgdGhpcy5oZWlnaHQgLyBpbWdIKTtcbiAgICB0aGlzLm1hcFcgPSBpbWdXICogc2NhbGU7XG4gICAgdGhpcy5tYXBIID0gaW1nSCAqIHNjYWxlO1xuICAgIHRoaXMubWFwWCA9ICh0aGlzLndpZHRoIC0gdGhpcy5tYXBXKSAqIDAuNTtcbiAgICB0aGlzLm1hcFkgPSAodGhpcy5oZWlnaHQgLSB0aGlzLm1hcEgpICogMC41O1xuICB9XG5cbiAgcHJpdmF0ZSBub2RlVG9TY3JlZW4obm9kZTogTWFwTm9kZURlZik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwWCArIG5vZGUudSAqIHRoaXMubWFwVyxcbiAgICAgIHk6IHRoaXMubWFwWSArIG5vZGUudiAqIHRoaXMubWFwSCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBnZXROb2RlQnlJZChpZDogTWFwTm9kZUlkKTogTWFwTm9kZURlZiB7XG4gICAgcmV0dXJuIE1BUF9OT0RFUy5maW5kKChuKSA9PiBuLmlkID09PSBpZCkgPz8gTUFQX05PREVTWzBdO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kUG9pbnRlckV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIChlKSA9PiB7XG4gICAgICBjb25zdCByZWN0ID0gdGhpcy5jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICBjb25zdCBweCA9IGUuY2xpZW50WCAtIHJlY3QubGVmdDtcbiAgICAgIGNvbnN0IHB5ID0gZS5jbGllbnRZIC0gcmVjdC50b3A7XG4gICAgICB0aGlzLmhvdmVyZWROb2RlID0gdGhpcy5oaXRUZXN0Tm9kZShweCwgcHkpO1xuICAgICAgdGhpcy5jYW52YXMuc3R5bGUuY3Vyc29yID0gdGhpcy5ob3ZlcmVkTm9kZSA/ICdwb2ludGVyJyA6ICdkZWZhdWx0JztcbiAgICB9KTtcblxuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICAgIGNvbnN0IHJlY3QgPSB0aGlzLmNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgIGNvbnN0IHB4ID0gZS5jbGllbnRYIC0gcmVjdC5sZWZ0O1xuICAgICAgY29uc3QgcHkgPSBlLmNsaWVudFkgLSByZWN0LnRvcDtcbiAgICAgIGNvbnN0IGhpdCA9IHRoaXMuaGl0VGVzdE5vZGUocHgsIHB5KTtcbiAgICAgIGlmIChoaXQpIHtcbiAgICAgICAgdGhpcy5vbk5vZGVDbGljayhoaXQpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBoaXRUZXN0Tm9kZShweDogbnVtYmVyLCBweTogbnVtYmVyKTogTWFwTm9kZUlkIHwgbnVsbCB7XG4gICAgY29uc3QgaGl0UmFkaXVzID0gMjY7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIE1BUF9OT0RFUykge1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ub2RlVG9TY3JlZW4obm9kZSk7XG4gICAgICBjb25zdCBkeCA9IHB4IC0gcG9zLng7XG4gICAgICBjb25zdCBkeSA9IHB5IC0gcG9zLnk7XG4gICAgICBpZiAoZHggKiBkeCArIGR5ICogZHkgPD0gaGl0UmFkaXVzICogaGl0UmFkaXVzKSB7XG4gICAgICAgIHJldHVybiBub2RlLmlkO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBzcGF3blN0YW1wQnVyc3Qobm9kZUlkOiBNYXBOb2RlSWQsIGNvbG9yID0gJyNlOGMzN2MnKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gdGhpcy5ub2RlVG9TY3JlZW4odGhpcy5nZXROb2RlQnlJZChub2RlSWQpKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDIwOyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gKE1hdGguUEkgKiAyICogaSkgLyAyMCArIE1hdGgucmFuZG9tKCkgKiAwLjM7XG4gICAgICBjb25zdCBzcGVlZCA9IDM1ICsgTWF0aC5yYW5kb20oKSAqIDkwO1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHg6IHBvcy54LFxuICAgICAgICB5OiBwb3MueSxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZ2xlKSAqIHNwZWVkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nbGUpICogc3BlZWQsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuNTUgKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHNpemU6IDIgKyBNYXRoLnJhbmRvbSgpICogMi44LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdCkge1xuICAgICAgbS54ICs9IG0udnggKiBkdDtcbiAgICAgIG0ueSArPSBtLnZ5ICogZHQ7XG4gICAgICBpZiAobS55IDwgLTAuMDIpIG0ueSA9IDEuMDI7XG4gICAgICBpZiAobS54IDwgLTAuMDIpIG0ueCA9IDEuMDI7XG4gICAgICBpZiAobS54ID4gMS4wMikgbS54ID0gLTAuMDI7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wYXJ0aWNsZXNbaV07XG4gICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICBwLnggKz0gcC52eCAqIGR0O1xuICAgICAgcC55ICs9IHAudnkgKiBkdDtcbiAgICAgIHAudnggKj0gMC45NDtcbiAgICAgIHAudnkgKj0gMC45NDtcbiAgICAgIGlmIChwLmxpZmUgPj0gcC5tYXhMaWZlKSB7XG4gICAgICAgIHRoaXMucGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICBjb25zdCB0ID0gc3RhdGUuZWxhcHNlZDtcblxuICAgIC8vIDEuIERhcmsgbWFob2dhbnkgYmFja2Ryb3BcbiAgICBjdHguZmlsbFN0eWxlID0gJyMxNjBmMGMnO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG5cbiAgICAvLyAyLiBXYXItcm9vbSBhbnRpcXVlIG1hcCBiYWNrZ3JvdW5kXG4gICAgaWYgKHRoaXMuYmdMb2FkZWQpIHtcbiAgICAgIGN0eC5kcmF3SW1hZ2UodGhpcy5iZ0ltZywgdGhpcy5tYXBYLCB0aGlzLm1hcFksIHRoaXMubWFwVywgdGhpcy5tYXBIKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBkYXJrZW5pbmcgd2FzaCBzbyBnbG93aW5nIGNhYmxlcyBhbmQgSFVEIHBvcCBjbGVhbmx5XG4gICAgY29uc3Qgd2FzaCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudChcbiAgICAgIHRoaXMud2lkdGggKiAwLjUsXG4gICAgICB0aGlzLmhlaWdodCAqIDAuNDgsXG4gICAgICB0aGlzLndpZHRoICogMC4xNCxcbiAgICAgIHRoaXMud2lkdGggKiAwLjUsXG4gICAgICB0aGlzLmhlaWdodCAqIDAuNSxcbiAgICAgIHRoaXMud2lkdGggKiAwLjcyXG4gICAgKTtcbiAgICB3YXNoLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyMiwgMTUsIDEwLCAwLjE4KScpO1xuICAgIHdhc2guYWRkQ29sb3JTdG9wKDAuNywgJ3JnYmEoMTgsIDEyLCA5LCAwLjQyKScpO1xuICAgIHdhc2guYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDEwLCA3LCA1LCAwLjcyKScpO1xuICAgIGN0eC5maWxsU3R5bGUgPSB3YXNoO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB0aGlzLndpZHRoLCB0aGlzLmhlaWdodCk7XG5cbiAgICAvLyAzLiBDb2xsZWN0IGFjdGl2ZSBkaXNwYXRjaCBvcmlnaW4gbm9kZXNcbiAgICBjb25zdCBhY3RpdmVPcmlnaW5zID0gbmV3IFNldDxNYXBOb2RlSWQ+KFxuICAgICAgc3RhdGUuYWN0aXZlRGlzcGF0Y2hlcy5tYXAoKGQpID0+IGQub3JpZ2luKVxuICAgICk7XG4gICAgY29uc3QgaW5zcGVjdGVkRGlzcGF0Y2ggPSBzdGF0ZS5hY3RpdmVEaXNwYXRjaGVzLmZpbmQoXG4gICAgICAoZCkgPT4gZC5pZCA9PT0gc3RhdGUuaW5zcGVjdGVkRGlzcGF0Y2hJZFxuICAgICk7XG4gICAgY29uc3QgaW5zcGVjdGVkT3JpZ2luID0gaW5zcGVjdGVkRGlzcGF0Y2g/Lm9yaWdpbiA/PyBudWxsO1xuXG4gICAgLy8gNC4gRHJhdyBnbG93aW5nIGRpcGxvbWF0aWMgY2FibGVzXG4gICAgZm9yIChsZXQgaWR4ID0gMDsgaWR4IDwgQ0FCTEVTLmxlbmd0aDsgaWR4KyspIHtcbiAgICAgIGNvbnN0IGNhYmxlID0gQ0FCTEVTW2lkeF07XG4gICAgICBjb25zdCBwMCA9IHRoaXMubm9kZVRvU2NyZWVuKHRoaXMuZ2V0Tm9kZUJ5SWQoY2FibGUuZnJvbSkpO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLm5vZGVUb1NjcmVlbih0aGlzLmdldE5vZGVCeUlkKGNhYmxlLnRvKSk7XG4gICAgICBjb25zdCBtaWRYID0gKHAwLnggKyBwMi54KSAqIDAuNTtcbiAgICAgIGNvbnN0IG1pZFkgPSAocDAueSArIHAyLnkpICogMC41ICsgY2FibGUuYXJjTGlmdCAqIHRoaXMubWFwSDtcblxuICAgICAgY29uc3QgaXNIaWdobGlnaHRlZCA9XG4gICAgICAgIGluc3BlY3RlZE9yaWdpbiA9PT0gY2FibGUudG8gfHxcbiAgICAgICAgYWN0aXZlT3JpZ2lucy5oYXMoY2FibGUudG8pIHx8XG4gICAgICAgIChpbnNwZWN0ZWRPcmlnaW4gPT09ICd3YXNoaW5ndG9uJyAmJiBjYWJsZS5raW5kID09PSAnYXRsYW50aWMnKTtcblxuICAgICAgbGV0IHN0cm9rZUNvbG9yID0gJyNlOGI5NWMnOyAvLyB3YXJtIHRlbGVncmFwaCBnb2xkXG4gICAgICBpZiAoY2FibGUua2luZCA9PT0gJ2F0bGFudGljJykge1xuICAgICAgICBpZiAoc3RhdGUubWV0ZXJzLmV1cm9SaXNrID49IDYyKSB7XG4gICAgICAgICAgc3Ryb2tlQ29sb3IgPSAnI2ZmNWM1Yyc7IC8vIGNyaW1zb24gZGFuZ2VyXG4gICAgICAgIH0gZWxzZSBpZiAoc3RhdGUuZW1hbmNpcGF0aW9uSXNzdWVkKSB7XG4gICAgICAgICAgc3Ryb2tlQ29sb3IgPSAnIzY2ZTNhNCc7IC8vIGRldGVycmVkIGVtZXJhbGQgZ2xvd1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHN0cm9rZUNvbG9yID0gJyM1N2M1ZDgnOyAvLyBBdGxhbnRpYyBkaXBsb21hdGljIGN5YW5cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChjYWJsZS50byA9PT0gJ2JvcmRlcl9zdGF0ZXMnICYmIHN0YXRlLm1ldGVycy5ib3JkZXJDb2FsaXRpb24gPCA0MCkge1xuICAgICAgICBzdHJva2VDb2xvciA9ICcjZmY2YjU3JztcbiAgICAgIH0gZWxzZSBpZiAoY2FibGUua2luZCA9PT0gJ2Zyb250bGluZScgJiYgc3RhdGUuZW1hbmNpcGF0aW9uSXNzdWVkKSB7XG4gICAgICAgIHN0cm9rZUNvbG9yID0gJyM3NGU2YWQnO1xuICAgICAgfVxuXG4gICAgICAvLyBPdXRlciBnbG93XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhwMC54LCBwMC55KTtcbiAgICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKG1pZFgsIG1pZFksIHAyLngsIHAyLnkpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gc3Ryb2tlQ29sb3I7XG4gICAgICBjdHguZ2xvYmFsQWxwaGEgPSBpc0hpZ2hsaWdodGVkID8gMC4zNiA6IDAuMTY7XG4gICAgICBjdHgubGluZVdpZHRoID0gaXNIaWdobGlnaHRlZCA/IDkgOiA1O1xuICAgICAgY3R4LmxpbmVDYXAgPSAncm91bmQnO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBDb3JlIGNhYmxlIGxpbmVcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IGlzSGlnaGxpZ2h0ZWQgPyAwLjkyIDogMC41NTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSBpc0hpZ2hsaWdodGVkID8gMi42IDogMS43O1xuICAgICAgY3R4LnNldExpbmVEYXNoKGNhYmxlLmtpbmQgPT09ICdhdGxhbnRpYycgPyBbOCwgNV0gOiBbXSk7XG4gICAgICBjdHgubGluZURhc2hPZmZzZXQgPSAtdCAqIChpc0hpZ2hsaWdodGVkID8gMjggOiAxNCk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHguc2V0TGluZURhc2goW10pO1xuXG4gICAgICAvLyBUcmF2ZWxpbmcgZ2xvd2luZyB0ZWxlZ3JhcGggc2lnbmFsIHB1bHNlc1xuICAgICAgY29uc3QgcHVsc2VDb3VudCA9IGNhYmxlLmtpbmQgPT09ICdhdGxhbnRpYycgPyAzIDogMjtcbiAgICAgIGZvciAobGV0IHAgPSAwOyBwIDwgcHVsc2VDb3VudDsgcCsrKSB7XG4gICAgICAgIGNvbnN0IHNwZWVkID0gY2FibGUua2luZCA9PT0gJ2F0bGFudGljJyA/IDAuMjIgOiAwLjM4O1xuICAgICAgICBjb25zdCBwcm9ncmVzcyA9ICh0ICogc3BlZWQgKyBpZHggKiAwLjE5ICsgcCAvIHB1bHNlQ291bnQpICUgMTtcbiAgICAgICAgY29uc3QgcHQgPSB0aGlzLnF1YWRQb2ludChwMC54LCBwMC55LCBtaWRYLCBtaWRZLCBwMi54LCBwMi55LCBwcm9ncmVzcyk7XG5cbiAgICAgICAgY29uc3QgZ2xvd1IgPSBpc0hpZ2hsaWdodGVkID8gNy41IDogNTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudChwdC54LCBwdC55LCAwLjUsIHB0LngsIHB0LnksIGdsb3dSKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJyNmZmZmZmYnKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC40LCBzdHJva2VDb2xvcik7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDAsMCwwLDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguZ2xvYmFsQWxwaGEgPSBpc0hpZ2hsaWdodGVkID8gMC45OCA6IDAuNzI7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmFyYyhwdC54LCBwdC55LCBnbG93UiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgfVxuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9XG5cbiAgICAvLyA1LiBEcmF3IGNpdHkgYnJhc3MgcGlucyAmIGxhYmVsc1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiBNQVBfTk9ERVMpIHtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMubm9kZVRvU2NyZWVuKG5vZGUpO1xuICAgICAgY29uc3QgaXNBY3RpdmUgPSBhY3RpdmVPcmlnaW5zLmhhcyhub2RlLmlkKTtcbiAgICAgIGNvbnN0IGlzSG92ZXJlZCA9IHRoaXMuaG92ZXJlZE5vZGUgPT09IG5vZGUuaWQ7XG5cbiAgICAgIC8vIFB1bHNpbmcgYmVhY29uIHJpbmcgZm9yIGFjdGl2ZSBkaXNwYXRjaCBvcmlnaW5zXG4gICAgICBpZiAoaXNBY3RpdmUgJiYgc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAodCAqIDEuNCkgJSAxO1xuICAgICAgICBjb25zdCByID0gOCArIHB1bHNlICogMTg7XG4gICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmFyYyhwb3MueCwgcG9zLnksIHIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gbm9kZS5pc0V1cm9wZSA/ICcjNTdjNWQ4JyA6ICcjZjVjNzY3JztcbiAgICAgICAgY3R4Lmdsb2JhbEFscGhhID0gKDEgLSBwdWxzZSkgKiAwLjg1O1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMi4yO1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFBpbiBiYXNlXG4gICAgICBjb25zdCBwaW5SID0gbm9kZS5pc0h1YiA/IDYuNSA6IGlzQWN0aXZlIHx8IGlzSG92ZXJlZCA/IDYgOiA0LjU7XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhwb3MueCwgcG9zLnksIHBpblIgKyAyLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTYsIDEwLCA3LCAwLjg1KSc7XG4gICAgICBjdHguZmlsbCgpO1xuXG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHBvcy54LCBwb3MueSwgcGluUiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IG5vZGUuaXNIdWJcbiAgICAgICAgPyAnI2Y1Y2Y3YidcbiAgICAgICAgOiBpc0FjdGl2ZVxuICAgICAgICAgID8gbm9kZS5pc0V1cm9wZVxuICAgICAgICAgICAgPyAnIzZlZTJmNSdcbiAgICAgICAgICAgIDogJyNmNWI5NDInXG4gICAgICAgICAgOiAnI2M5OWQ1Nic7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyMyNDE2MGQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuNDtcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgLy8gTGFiZWwgcGxhdGUgKHNob3cga2V5IGh1YnMgYWx3YXlzLCBwbHVzIGFueSBhY3RpdmUgb3IgaG92ZXJlZCBub2RlKVxuICAgICAgY29uc3Qgc2hvd0xhYmVsID1cbiAgICAgICAgbm9kZS5pc0h1YiB8fFxuICAgICAgICBub2RlLmlzRXVyb3BlIHx8XG4gICAgICAgIG5vZGUuaWQgPT09ICdib3JkZXJfc3RhdGVzJyB8fFxuICAgICAgICBpc0FjdGl2ZSB8fFxuICAgICAgICBpc0hvdmVyZWQ7XG5cbiAgICAgIGlmIChzaG93TGFiZWwgJiYgdGhpcy53aWR0aCA+PSA1NDApIHtcbiAgICAgICAgY3R4LmZvbnQgPSAnNzAwIDExcHggU3BhY2VNb25vLCBtb25vc3BhY2UnO1xuICAgICAgICBjb25zdCB0ZXh0ID0gbm9kZS5sYWJlbC50b1VwcGVyQ2FzZSgpO1xuICAgICAgICBjb25zdCB0dyA9IGN0eC5tZWFzdXJlVGV4dCh0ZXh0KS53aWR0aDtcbiAgICAgICAgY29uc3QgcGFkWCA9IDY7XG4gICAgICAgIGNvbnN0IGJveFcgPSB0dyArIHBhZFggKiAyO1xuICAgICAgICBjb25zdCBib3hIID0gMTg7XG4gICAgICAgIGNvbnN0IG9mZnNldFkgPVxuICAgICAgICAgIG5vZGUuaWQgPT09ICd3YXNoaW5ndG9uJyB8fCBub2RlLmlkID09PSAnYW50aWV0YW0nIHx8IG5vZGUuaWQgPT09ICduZXdfeW9yaydcbiAgICAgICAgICAgID8gLTI0XG4gICAgICAgICAgICA6IDEyO1xuICAgICAgICBjb25zdCBieCA9IE1hdGgubWF4KDgsIE1hdGgubWluKHRoaXMud2lkdGggLSBib3hXIC0gOCwgcG9zLnggLSBib3hXICogMC41KSk7XG4gICAgICAgIGNvbnN0IGJ5ID0gcG9zLnkgKyBvZmZzZXRZO1xuXG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBpc0FjdGl2ZVxuICAgICAgICAgID8gJ3JnYmEoMzAsIDIwLCAxNCwgMC45MiknXG4gICAgICAgICAgOiAncmdiYSgyMCwgMTQsIDEwLCAwLjc4KSc7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGlzQWN0aXZlID8gJyNlOGMzN2MnIDogJ3JnYmEoMjAxLCAxNTcsIDg2LCAwLjQ1KSc7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5yb3VuZFJlY3QoYngsIGJ5LCBib3hXLCBib3hILCAzKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBpc0FjdGl2ZSA/ICcjZmZmMmQyJyA6ICcjZGZkMGI0JztcbiAgICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICAgIGN0eC5maWxsVGV4dCh0ZXh0LCBieCArIGJveFcgKiAwLjUsIGJ5ICsgYm94SCAqIDAuNSArIDAuNSk7XG4gICAgICB9XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIC8vIDYuIFN1YnRsZSBicmFzcyB0ZWxlZ3JhcGggcHJvcCBvbiBsb3dlci1yaWdodCBtYWhvZ2FueSBib3JkZXIgKGRlc2t0b3Agb25seSlcbiAgICBpZiAodGhpcy50ZWxlZ3JhcGhMb2FkZWQgJiYgdGhpcy53aWR0aCA+PSA5NjAgJiYgdGhpcy5oZWlnaHQgPj0gNTQwKSB7XG4gICAgICBjb25zdCBwcm9wU2l6ZSA9IDk2O1xuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IDAuODI7XG4gICAgICBjdHguc2hhZG93Q29sb3IgPSAncmdiYSgwLDAsMCwwLjY1KSc7XG4gICAgICBjdHguc2hhZG93Qmx1ciA9IDEyO1xuICAgICAgY3R4LmRyYXdJbWFnZShcbiAgICAgICAgdGhpcy50ZWxlZ3JhcGhJbWcsXG4gICAgICAgIHRoaXMud2lkdGggLSBwcm9wU2l6ZSAtIDE4LFxuICAgICAgICB0aGlzLmhlaWdodCAtIHByb3BTaXplIC0gNzIsXG4gICAgICAgIHByb3BTaXplLFxuICAgICAgICBwcm9wU2l6ZVxuICAgICAgKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gNy4gQW1iaWVudCBjYW5kbGVsaXQgZHVzdCBtb3Rlc1xuICAgIGN0eC5zYXZlKCk7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdCkge1xuICAgICAgY29uc3QgZmxpY2tlciA9IDAuNjUgKyAwLjM1ICogTWF0aC5zaW4odCAqIDEuOCArIG0ucGhhc2UpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGByZ2JhKDI0NywgMjI0LCAxNzQsICR7KG0uYWxwaGEgKiBmbGlja2VyKS50b0ZpeGVkKDMpfSlgO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhtLnggKiB0aGlzLndpZHRoLCBtLnkgKiB0aGlzLmhlaWdodCwgbS5yLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgIH1cbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgLy8gOC4gU3RhbXAgYnVyc3QgcGFydGljbGVzXG4gICAgY3R4LnNhdmUoKTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXJ0aWNsZXMpIHtcbiAgICAgIGNvbnN0IGEgPSBNYXRoLm1heCgwLCAxIC0gcC5saWZlIC8gcC5tYXhMaWZlKTtcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IGE7XG4gICAgICBjdHguZmlsbFN0eWxlID0gcC5jb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMocC54LCBwLnksIHAuc2l6ZSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgcXVhZFBvaW50KFxuICAgIHgwOiBudW1iZXIsXG4gICAgeTA6IG51bWJlcixcbiAgICBjeDogbnVtYmVyLFxuICAgIGN5OiBudW1iZXIsXG4gICAgeDI6IG51bWJlcixcbiAgICB5MjogbnVtYmVyLFxuICAgIHQ6IG51bWJlclxuICApOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGludiA9IDEgLSB0O1xuICAgIHJldHVybiB7XG4gICAgICB4OiBpbnYgKiBpbnYgKiB4MCArIDIgKiBpbnYgKiB0ICogY3ggKyB0ICogdCAqIHgyLFxuICAgICAgeTogaW52ICogaW52ICogeTAgKyAyICogaW52ICogdCAqIGN5ICsgdCAqIHQgKiB5MixcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ0FNUEFJR05fVFVSTlMgfSBmcm9tICcuL2V2ZW50cyc7XG5pbXBvcnQgdHlwZSB7IERpc3BhdGNoSXRlbSwgR2FtZVN0YXRlLCBNZXRlckRlbHRhIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVUlDYWxsYmFja3Mge1xuICBvblN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbiAgb25JbnNwZWN0RGlzcGF0Y2g6IChpZDogc3RyaW5nIHwgbnVsbCkgPT4gdm9pZDtcbiAgb25DaG9vc2VQb2xpY3k6IChkaXNwYXRjaElkOiBzdHJpbmcsIGNob2ljZUlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uSXNzdWVFYXJseVByb2NsYW1hdGlvbjogKCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFdhclJvb21VSSB7XG4gIHByaXZhdGUgY2I6IFVJQ2FsbGJhY2tzO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRlbHRhVGltZXJzOiBudW1iZXJbXSA9IFtdO1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRUb3A6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZEJvdHRvbTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVza0RvY2s6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRpc3BhdGNoVHJheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3RhdHVzU3RyaXA6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpbWVsaW5lVHJhY2s6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpbWVsaW5lRGF0ZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGltZWxpbmVQaGFzZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUHJvY2xhbWF0aW9uOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0b2FzdEJhbm5lcjogSFRNTEVsZW1lbnQ7XG5cbiAgLy8gRGlzcGF0Y2ggbW9kYWxcbiAgcHJpdmF0ZSBtb2RhbEJhY2tkcm9wOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaXNwYXRjaE1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbE1ldGE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsVGl0bGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsQm9keTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxIaW50OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjaG9pY2VzTGlzdDogSFRNTEVsZW1lbnQ7XG5cbiAgLy8gRGVicmllZiBtb2RhbFxuICBwcml2YXRlIGRlYnJpZWZCYWNrZHJvcDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVicmllZktpY2tlcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVicmllZlRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkZWJyaWVmU3VtbWFyeTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVicmllZlN0YXRzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkZWJyaWVmTG9nTGlzdDogSFRNTEVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3IoY2I6IFVJQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5jYiA9IGNiO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSB0aGlzLnJlcSgndGl0bGUtb3ZlcmxheScpO1xuICAgIHRoaXMuaHVkVG9wID0gdGhpcy5yZXEoJ2h1ZC10b3AnKTtcbiAgICB0aGlzLmh1ZEJvdHRvbSA9IHRoaXMucmVxKCdodWQtYm90dG9tJyk7XG4gICAgdGhpcy5kZXNrRG9jayA9IHRoaXMucmVxKCdkZXNrLWRvY2snKTtcbiAgICB0aGlzLmRpc3BhdGNoVHJheSA9IHRoaXMucmVxKCdkaXNwYXRjaC10cmF5Jyk7XG4gICAgdGhpcy5zdGF0dXNTdHJpcCA9IHRoaXMucmVxKCdzdGF0dXMtc3RyaXAnKTtcbiAgICB0aGlzLnRpbWVsaW5lVHJhY2sgPSB0aGlzLnJlcSgndGltZWxpbmUtdHJhY2snKTtcbiAgICB0aGlzLnRpbWVsaW5lRGF0ZSA9IHRoaXMucmVxKCd0aW1lbGluZS1kYXRlJyk7XG4gICAgdGhpcy50aW1lbGluZVBoYXNlID0gdGhpcy5yZXEoJ3RpbWVsaW5lLXBoYXNlJyk7XG4gICAgdGhpcy5idG5Qcm9jbGFtYXRpb24gPSB0aGlzLnJlcSgnYnRuLXByb2NsYW1hdGlvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuTXV0ZSA9IHRoaXMucmVxKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMudG9hc3RCYW5uZXIgPSB0aGlzLnJlcSgndG9hc3QtYmFubmVyJyk7XG5cbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AgPSB0aGlzLnJlcSgnZGlzcGF0Y2gtbW9kYWwtYmFja2Ryb3AnKTtcbiAgICB0aGlzLmRpc3BhdGNoTW9kYWwgPSB0aGlzLnJlcSgnZGlzcGF0Y2gtbW9kYWwnKTtcbiAgICB0aGlzLm1vZGFsTWV0YSA9IHRoaXMucmVxKCdtb2RhbC1tZXRhJyk7XG4gICAgdGhpcy5tb2RhbFRpdGxlID0gdGhpcy5yZXEoJ21vZGFsLXRpdGxlJyk7XG4gICAgdGhpcy5tb2RhbEJvZHkgPSB0aGlzLnJlcSgnbW9kYWwtYm9keScpO1xuICAgIHRoaXMubW9kYWxIaW50ID0gdGhpcy5yZXEoJ21vZGFsLWhpbnQnKTtcbiAgICB0aGlzLmNob2ljZXNMaXN0ID0gdGhpcy5yZXEoJ2Nob2ljZXMtbGlzdCcpO1xuXG4gICAgdGhpcy5kZWJyaWVmQmFja2Ryb3AgPSB0aGlzLnJlcSgnZGVicmllZi1iYWNrZHJvcCcpO1xuICAgIHRoaXMuZGVicmllZktpY2tlciA9IHRoaXMucmVxKCdkZWJyaWVmLWtpY2tlcicpO1xuICAgIHRoaXMuZGVicmllZlRpdGxlID0gdGhpcy5yZXEoJ2RlYnJpZWYtdGl0bGUnKTtcbiAgICB0aGlzLmRlYnJpZWZTdW1tYXJ5ID0gdGhpcy5yZXEoJ2RlYnJpZWYtc3VtbWFyeScpO1xuICAgIHRoaXMuZGVicmllZlN0YXRzID0gdGhpcy5yZXEoJ2RlYnJpZWYtc3RhdHMnKTtcbiAgICB0aGlzLmRlYnJpZWZMb2dMaXN0ID0gdGhpcy5yZXEoJ2RlYnJpZWYtbG9nLWxpc3QnKTtcblxuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXEoaWQ6IHN0cmluZyk6IEhUTUxFbGVtZW50IHtcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTtcbiAgICBpZiAoIWVsKSB0aHJvdyBuZXcgRXJyb3IoYE1pc3NpbmcgcmVxdWlyZWQgRE9NIGVsZW1lbnQ6ICMke2lkfWApO1xuICAgIHJldHVybiBlbDtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnJlcSgnYnRuLXN0YXJ0JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uU3RhcnQoKSk7XG4gICAgdGhpcy5yZXEoJ2J0bi1yZXN0YXJ0JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uUmVzdGFydCgpKTtcbiAgICB0aGlzLnJlcSgnbW9kYWwtY2xvc2UnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25JbnNwZWN0RGlzcGF0Y2gobnVsbCkpO1xuXG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5tb2RhbEJhY2tkcm9wKSB7XG4gICAgICAgIHRoaXMuY2Iub25JbnNwZWN0RGlzcGF0Y2gobnVsbCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNVVRFJyA6ICdTRlgnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Qcm9jbGFtYXRpb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uSXNzdWVFYXJseVByb2NsYW1hdGlvbigpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnRXNjYXBlJyAmJiAhdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgICAgdGhpcy5jYi5vbkluc3BlY3REaXNwYXRjaChudWxsKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jTXV0ZUJ1dHRvbihtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ01VVEUnIDogJ1NGWCc7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KHRpdGxlOiBzdHJpbmcsIGJvZHk6IHN0cmluZywgZGVsdGE6IE1ldGVyRGVsdGEpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0QmFubmVyLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7dGhpcy5lc2NhcGUodGl0bGUpfTwvc3Ryb25nPiR7dGhpcy5lc2NhcGUoYm9keSl9YDtcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICB0aGlzLnN0YXR1c1N0cmlwLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgdGhpcy5zdGF0dXNTdHJpcC5zdHlsZS5kaXNwbGF5ID0gJyc7XG4gICAgfSwgMzYwMCk7XG5cbiAgICAvLyBBbmltYXRlIG1ldGVyIGRlbHRhc1xuICAgIGZvciAoY29uc3QgdCBvZiB0aGlzLmRlbHRhVGltZXJzKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHQpO1xuICAgIHRoaXMuZGVsdGFUaW1lcnMgPSBbXTtcblxuICAgIGNvbnN0IHNob3dEZWx0YSA9IChpZDogc3RyaW5nLCB2YWw6IG51bWJlciB8IHVuZGVmaW5lZCwgaW52ZXJ0R29vZCA9IGZhbHNlLCBpc1VzY3QgPSBmYWxzZSkgPT4ge1xuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gICAgICBpZiAoIWVsIHx8ICF2YWwpIHJldHVybjtcbiAgICAgIGNvbnN0IHNpZ24gPSB2YWwgPiAwID8gJysnIDogJyc7XG4gICAgICBlbC50ZXh0Q29udGVudCA9IGlzVXNjdCA/IGAke3NpZ259JHt2YWwudG9Mb2NhbGVTdHJpbmcoKX1gIDogYCR7c2lnbn0ke3ZhbH0lYDtcbiAgICAgIGNvbnN0IGlzR29vZCA9IGludmVydEdvb2QgPyB2YWwgPCAwIDogdmFsID4gMDtcbiAgICAgIGVsLmNsYXNzTmFtZSA9IGBtZXRlci1kZWx0YSBzaG93ICR7aXNHb29kID8gJ2dvb2QnIDogJ2JhZCd9YDtcbiAgICAgIGNvbnN0IHRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgICB9LCAyNDAwKTtcbiAgICAgIHRoaXMuZGVsdGFUaW1lcnMucHVzaCh0aW1lcik7XG4gICAgfTtcblxuICAgIHNob3dEZWx0YSgnZGVsdGEtY2FiaW5ldCcsIGRlbHRhLmNhYmluZXQpO1xuICAgIHNob3dEZWx0YSgnZGVsdGEtYm9yZGVyJywgZGVsdGEuYm9yZGVyQ29hbGl0aW9uKTtcbiAgICBzaG93RGVsdGEoJ2RlbHRhLWV1cm8nLCBkZWx0YS5ldXJvUmlzaywgdHJ1ZSk7XG4gICAgc2hvd0RlbHRhKCdkZWx0YS10cmVhc3VyeScsIGRlbHRhLnRyZWFzdXJ5KTtcbiAgICBzaG93RGVsdGEoJ2RlbHRhLXVzY3QnLCBkZWx0YS51c2N0LCBmYWxzZSwgdHJ1ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBpc1RpdGxlID0gc3RhdGUuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzR2FtZU92ZXIgPSBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG5cbiAgICBjb25zdCB1aVJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktcm9vdCcpO1xuICAgIGNvbnN0IG1vZGFsQWN0aXZlID1cbiAgICAgIGlzR2FtZU92ZXIgfHwgKGlzUGxheWluZyAmJiBzdGF0ZS5pbnNwZWN0ZWREaXNwYXRjaElkICE9PSBudWxsKTtcbiAgICBpZiAodWlSb290KSB7XG4gICAgICB1aVJvb3QuY2xhc3NMaXN0LnRvZ2dsZSgnbW9kYWwtb3BlbicsIG1vZGFsQWN0aXZlKTtcbiAgICB9XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5kZXNrRG9jay5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLmRlYnJpZWZCYWNrZHJvcC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNHYW1lT3Zlcik7XG5cbiAgICBpZiAoIWlzVGl0bGUpIHtcbiAgICAgIHRoaXMucmVuZGVyTWV0ZXJzKHN0YXRlKTtcbiAgICAgIHRoaXMucmVuZGVyU3RhdHVzU3RyaXAoc3RhdGUpO1xuICAgICAgdGhpcy5yZW5kZXJUaW1lbGluZShzdGF0ZSk7XG4gICAgfVxuXG4gICAgaWYgKGlzUGxheWluZykge1xuICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaFRyYXkoc3RhdGUpO1xuICAgICAgdGhpcy5yZW5kZXJJbnNwZWN0aW9uTW9kYWwoc3RhdGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgaWYgKGlzR2FtZU92ZXIpIHtcbiAgICAgIHRoaXMucmVuZGVyRGVicmllZihzdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNZXRlcnMoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IG0gPSBzdGF0ZS5tZXRlcnM7XG4gICAgdGhpcy5zZXRNZXRlcignY2FiaW5ldCcsIG0uY2FiaW5ldCwgYCR7bS5jYWJpbmV0fSVgLCBtLmNhYmluZXQgPD0gMjUgPyAnI2Q5NDg0OCcgOiAnI2U4YzM3YycsIG0uY2FiaW5ldCA8PSAyNSk7XG4gICAgdGhpcy5zZXRNZXRlcignYm9yZGVyJywgbS5ib3JkZXJDb2FsaXRpb24sIGAke20uYm9yZGVyQ29hbGl0aW9ufSVgLCBtLmJvcmRlckNvYWxpdGlvbiA8IDM1ID8gJyNkOTQ4NDgnIDogJyM2NWI4YzknLCBtLmJvcmRlckNvYWxpdGlvbiA8IDM1KTtcbiAgICB0aGlzLnNldE1ldGVyKCdldXJvJywgbS5ldXJvUmlzaywgYCR7bS5ldXJvUmlza30lYCwgbS5ldXJvUmlzayA+PSA2NSA/ICcjZDk0ODQ4JyA6IG0uZXVyb1Jpc2sgPj0gNDUgPyAnI2UwOWIzZCcgOiAnIzRkYjM4MCcsIG0uZXVyb1Jpc2sgPj0gNzApO1xuICAgIHRoaXMuc2V0TWV0ZXIoJ3RyZWFzdXJ5JywgbS50cmVhc3VyeSwgYCR7bS50cmVhc3VyeX0lYCwgbS50cmVhc3VyeSA8IDI1ID8gJyNkOTQ4NDgnIDogJyNjOTlkNTYnLCBtLnRyZWFzdXJ5IDwgMjUpO1xuXG4gICAgY29uc3QgdXNjdFBjdCA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCgobS51c2N0IC8gMjAwMDAwKSAqIDEwMCkpO1xuICAgIHRoaXMuc2V0TWV0ZXIoJ3VzY3QnLCB1c2N0UGN0LCBtLnVzY3QudG9Mb2NhbGVTdHJpbmcoKSwgJyM1OWM5OGYnLCBmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIHNldE1ldGVyKGtleTogc3RyaW5nLCBwY3Q6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nLCBkYW5nZXI6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCB2YWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGB2YWwtJHtrZXl9YCk7XG4gICAgY29uc3QgZmlsbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGZpbGwtJHtrZXl9YCk7XG4gICAgY29uc3QgY2FyZEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYG1ldGVyLSR7a2V5fWApO1xuICAgIGlmICh2YWxFbCkgdmFsRWwudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIGlmIChmaWxsRWwpIHtcbiAgICAgIGZpbGxFbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgcGN0KSl9JWA7XG4gICAgICBmaWxsRWwuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gY29sb3I7XG4gICAgfVxuICAgIGlmIChjYXJkRWwpIHtcbiAgICAgIGNhcmRFbC5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBkYW5nZXIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RhdHVzU3RyaXAoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zdGF0dXNTdHJpcC5pbm5lckhUTUwgPSAnJztcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcGlsbHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKHN0YXRlLmVtYW5jaXBhdGlvbklzc3VlZCkge1xuICAgICAgY29uc3QgdGltaW5nTGFiZWwgPVxuICAgICAgICBzdGF0ZS5lbWFuY2lwYXRpb25UaW1pbmcgPT09ICdwb3N0X2FudGlldGFtJ1xuICAgICAgICAgID8gJ0VtYW5jaXBhdGlvbiBBY3RpdmUgXHUyMDIyIEV1cm9wZSBEZXRlcnJlZCdcbiAgICAgICAgICA6IHN0YXRlLmVtYW5jaXBhdGlvblRpbWluZyA9PT0gJ2Vhcmx5J1xuICAgICAgICAgICAgPyAnRW1hbmNpcGF0aW9uIEFjdGl2ZSAoSXNzdWVkIEVhcmx5KSdcbiAgICAgICAgICAgIDogJ0xpbWl0ZWQgRW1hbmNpcGF0aW9uIEFjdGl2ZSc7XG4gICAgICBwaWxscy5wdXNoKGA8ZGl2IGNsYXNzPVwic3RhdHVzLXBpbGwgdmljdG9yeS1yZWFkeVwiPlx1MjYwNSAke3RpbWluZ0xhYmVsfTwvZGl2PmApO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUudmljdG9yeU1vbWVudHVtKSB7XG4gICAgICBwaWxscy5wdXNoKGA8ZGl2IGNsYXNzPVwic3RhdHVzLXBpbGwgdmljdG9yeS1yZWFkeVwiPlx1MjYwNSBBbnRpZXRhbSBWaWN0b3J5IE1vbWVudHVtIFx1MjAxNCBQcm9jbGFtYXRpb24gV2luZG93IE9wZW48L2Rpdj5gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcGlsbHMucHVzaChgPGRpdiBjbGFzcz1cInN0YXR1cy1waWxsXCI+UmV2aWV3ICR7c3RhdGUuYWN0aXZlRGlzcGF0Y2hlcy5sZW5ndGh9IGluY29taW5nICR7c3RhdGUuYWN0aXZlRGlzcGF0Y2hlcy5sZW5ndGggPT09IDEgPyAnZGlzcGF0Y2gnIDogJ2Rpc3BhdGNoZXMnfSBiZWxvdyBvciBjbGljayBnbG93aW5nIG1hcCBodWJzPC9kaXY+YCk7XG4gICAgfVxuXG4gICAgaWYgKHN0YXRlLm1ldGVycy5ib3JkZXJDb2FsaXRpb24gPCAzNSkge1xuICAgICAgcGlsbHMucHVzaChgPGRpdiBjbGFzcz1cInN0YXR1cy1waWxsIGNyaXNpc1wiPlx1MjZBMCBCb3JkZXIgQ29hbGl0aW9uIEZyYWN0dXJlIFJpc2s8L2Rpdj5gKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLm1ldGVycy5ldXJvUmlzayA+PSA3MCkge1xuICAgICAgcGlsbHMucHVzaChgPGRpdiBjbGFzcz1cInN0YXR1cy1waWxsIGNyaXNpc1wiPlx1MjZBMCBFdXJvcGVhbiBSZWNvZ25pdGlvbiBJbW1pbmVudDwvZGl2PmApO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdHVzU3RyaXAuaW5uZXJIVE1MID0gcGlsbHMuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRpc3BhdGNoVHJheShzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5kaXNwYXRjaFRyYXkuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBkIG9mIHN0YXRlLmFjdGl2ZURpc3BhdGNoZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgZGlzcGF0Y2gtY2FyZCAke2Qua2luZH1gO1xuICAgICAgY29uc3QgYmFkZ2UgPVxuICAgICAgICBkLmtpbmQgPT09ICdjYWJsZSdcbiAgICAgICAgICA/ICdcdTI2QTEgRElQTE9NQVRJQyBDQUJMRSdcbiAgICAgICAgICA6IGQua2luZCA9PT0gJ2NyaXNpcydcbiAgICAgICAgICAgID8gJ1x1MjZBMCBFTUVSR0VOQ1kgV0lSRSdcbiAgICAgICAgICAgIDogJ1x1MjcwOSBDQUJJTkVUIERJU1BBVENIJztcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJkaXNwYXRjaC1raWNrZXJcIj5cbiAgICAgICAgICA8c3Bhbj4ke2JhZGdlfTwvc3Bhbj5cbiAgICAgICAgICA8c3Bhbj4ke3RoaXMuZXNjYXBlKGQub3JpZ2luTGFiZWwpfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkaXNwYXRjaC10aXRsZVwiPiR7dGhpcy5lc2NhcGUoZC50aXRsZSl9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkaXNwYXRjaC10ZWFzZXJcIj4ke3RoaXMuZXNjYXBlKGQudGVhc2VyKX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRpc3BhdGNoLWN0YVwiPkluc3BlY3QgJmFtcDsgRGVjaWRlIFx1MjE5MjwvZGl2PlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25JbnNwZWN0RGlzcGF0Y2goZC5pZCkpO1xuICAgICAgdGhpcy5kaXNwYXRjaFRyYXkuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckluc3BlY3Rpb25Nb2RhbChzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgZGlzcGF0Y2g6IERpc3BhdGNoSXRlbSB8IHVuZGVmaW5lZCA9IHN0YXRlLmFjdGl2ZURpc3BhdGNoZXMuZmluZChcbiAgICAgIChkKSA9PiBkLmlkID09PSBzdGF0ZS5pbnNwZWN0ZWREaXNwYXRjaElkXG4gICAgKTtcbiAgICBpZiAoIWRpc3BhdGNoKSB7XG4gICAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuZGlzcGF0Y2hNb2RhbC5jbGFzc05hbWUgPSBgZGlzcGF0Y2gtbW9kYWwgJHtkaXNwYXRjaC5raW5kfWA7XG4gICAgdGhpcy5tb2RhbE1ldGEudGV4dENvbnRlbnQgPSBgJHtkaXNwYXRjaC5kYXRlfSBcdTIwMjIgJHtkaXNwYXRjaC5vcmlnaW5MYWJlbH0gXHUyMDIyICR7ZGlzcGF0Y2guc2VuZGVyfWA7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gZGlzcGF0Y2gudGl0bGU7XG4gICAgdGhpcy5tb2RhbEJvZHkudGV4dENvbnRlbnQgPSBkaXNwYXRjaC5ib2R5O1xuICAgIHRoaXMubW9kYWxIaW50LnRleHRDb250ZW50ID0gZGlzcGF0Y2guYWR2aXNvck5vdGU7XG5cbiAgICB0aGlzLmNob2ljZXNMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgY2hvaWNlIG9mIGRpc3BhdGNoLmNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bic7XG4gICAgICBjb25zdCB0YWdzSHRtbCA9IGNob2ljZS50YWdzXG4gICAgICAgIC5tYXAoKHQpID0+IGA8c3BhbiBjbGFzcz1cInRhZ1wiPiR7dGhpcy5lc2NhcGUodCl9PC9zcGFuPmApXG4gICAgICAgIC5qb2luKCcnKTtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtbGFiZWxcIj4ke3RoaXMuZXNjYXBlKGNob2ljZS5sYWJlbCl9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZGVzY1wiPiR7dGhpcy5lc2NhcGUoY2hvaWNlLmRlc2NyaXB0aW9uKX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10YWdzXCI+JHt0YWdzSHRtbH08L2Rpdj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uQ2hvb3NlUG9saWN5KGRpc3BhdGNoLmlkLCBjaG9pY2UuaWQpKTtcbiAgICAgIHRoaXMuY2hvaWNlc0xpc3QuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpbWVsaW5lKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnRpbWVsaW5lRGF0ZS50ZXh0Q29udGVudCA9IHN0YXRlLmRhdGVMYWJlbDtcbiAgICB0aGlzLnRpbWVsaW5lUGhhc2UudGV4dENvbnRlbnQgPSBzdGF0ZS5waGFzZVRpdGxlO1xuXG4gICAgdGhpcy50aW1lbGluZVRyYWNrLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgdHVybiBvZiBDQU1QQUlHTl9UVVJOUykge1xuICAgICAgY29uc3Qgbm9kZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY29uc3QgaXNEb25lID0gdHVybi5pbmRleCA8IHN0YXRlLnR1cm5JbmRleDtcbiAgICAgIGNvbnN0IGlzQWN0aXZlID0gdHVybi5pbmRleCA9PT0gc3RhdGUudHVybkluZGV4O1xuICAgICAgY29uc3QgaXNFbWFuY2lwYXRlZCA9IHN0YXRlLmVtYW5jaXBhdGlvblR1cm4gPT09IHR1cm4uaW5kZXg7XG4gICAgICBub2RlLmNsYXNzTmFtZSA9IGB0aW1lbGluZS1ub2RlJHtpc0RvbmUgPyAnIGRvbmUnIDogJyd9JHtpc0FjdGl2ZSA/ICcgYWN0aXZlJyA6ICcnfSR7aXNFbWFuY2lwYXRlZCA/ICcgZW1hbmNpcGF0ZWQnIDogJyd9YDtcbiAgICAgIG5vZGUudGl0bGUgPSBgJHt0dXJuLmRhdGV9IFx1MjAxNCAke3R1cm4ucGhhc2VUaXRsZX1gO1xuICAgICAgY29uc3QgeWVhckxhYmVsID1cbiAgICAgICAgdHVybi5pbmRleCA9PT0gMFxuICAgICAgICAgID8gJzE4NjEnXG4gICAgICAgICAgOiB0dXJuLmluZGV4ID09PSAyXG4gICAgICAgICAgICA/ICcxODYyJ1xuICAgICAgICAgICAgOiB0dXJuLmluZGV4ID09PSA1XG4gICAgICAgICAgICAgID8gJzE4NjMnXG4gICAgICAgICAgICAgIDogdHVybi5pbmRleCA9PT0gOFxuICAgICAgICAgICAgICAgID8gJzE4NjQnXG4gICAgICAgICAgICAgICAgOiB0dXJuLmluZGV4ID09PSA5XG4gICAgICAgICAgICAgICAgICA/IFwiTk9WICc2NFwiXG4gICAgICAgICAgICAgICAgICA6ICcnO1xuICAgICAgbm9kZS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aW1lbGluZS1kb3RcIj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpbWVsaW5lLXllYXJcIj4ke3llYXJMYWJlbH08L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLnRpbWVsaW5lVHJhY2suYXBwZW5kQ2hpbGQobm9kZSk7XG4gICAgfVxuXG4gICAgLy8gRWFybHkvU3RyYXRlZ2ljIFByb2NsYW1hdGlvbiBidXR0b24gdmlzaWJpbGl0eVxuICAgIGlmIChzdGF0ZS5lbWFuY2lwYXRpb25Jc3N1ZWQpIHtcbiAgICAgIHRoaXMuYnRuUHJvY2xhbWF0aW9uLnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWZsZXgnO1xuICAgICAgdGhpcy5idG5Qcm9jbGFtYXRpb24uY2xhc3NOYW1lID0gJ3Byb2NsYW1hdGlvbi1hY3Rpb24tYnRuIGlzc3VlZCc7XG4gICAgICB0aGlzLmJ0blByb2NsYW1hdGlvbi50ZXh0Q29udGVudCA9ICdcdTI3MTMgUHJvY2xhaW1lZCc7XG4gICAgICB0aGlzLmJ0blByb2NsYW1hdGlvbi5kaXNhYmxlZCA9IHRydWU7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS50dXJuSW5kZXggPj0gMiAmJiBzdGF0ZS50dXJuSW5kZXggPD0gNSkge1xuICAgICAgdGhpcy5idG5Qcm9jbGFtYXRpb24uc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtZmxleCc7XG4gICAgICB0aGlzLmJ0blByb2NsYW1hdGlvbi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgaWYgKHN0YXRlLnZpY3RvcnlNb21lbnR1bSkge1xuICAgICAgICB0aGlzLmJ0blByb2NsYW1hdGlvbi5jbGFzc05hbWUgPSAncHJvY2xhbWF0aW9uLWFjdGlvbi1idG4gcmVhZHknO1xuICAgICAgICB0aGlzLmJ0blByb2NsYW1hdGlvbi50ZXh0Q29udGVudCA9ICdcdTI2MDUgSXNzdWUgUHJvY2xhbWF0aW9uJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYnRuUHJvY2xhbWF0aW9uLmNsYXNzTmFtZSA9ICdwcm9jbGFtYXRpb24tYWN0aW9uLWJ0bic7XG4gICAgICAgIHRoaXMuYnRuUHJvY2xhbWF0aW9uLnRleHRDb250ZW50ID0gJ1Byb2NsYWltIEVhcmx5IChSaXNreSknO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0blByb2NsYW1hdGlvbi5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGVicmllZihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHN0YXRlLm1ldGVycztcbiAgICBjb25zdCBpc1dpbiA9IHN0YXRlLm91dGNvbWUgPT09ICd2aWN0b3J5JztcblxuICAgIHRoaXMuZGVicmllZktpY2tlci5jbGFzc05hbWUgPSBgZGVicmllZi1raWNrZXIke2lzV2luID8gJyB3aW4nIDogJyd9YDtcbiAgICB0aGlzLmRlYnJpZWZLaWNrZXIudGV4dENvbnRlbnQgPSBpc1dpblxuICAgICAgPyAnSElTVE9SSUNBTCBWSUNUT1JZIFx1MjAyMiAxODYxXHUyMDEzMTg2NCdcbiAgICAgIDogJ0NBTVBBSUdOIENPTExBUFNFIFx1MjAyMiAnICsgc3RhdGUuZGF0ZUxhYmVsO1xuXG4gICAgaWYgKGlzV2luKSB7XG4gICAgICBjb25zdCB0aW1pbmdOb3RlID1cbiAgICAgICAgc3RhdGUuZW1hbmNpcGF0aW9uVGltaW5nID09PSAncG9zdF9hbnRpZXRhbSdcbiAgICAgICAgICA/ICdCeSB0aW1pbmcgdGhlIEVtYW5jaXBhdGlvbiBQcm9jbGFtYXRpb24gYWZ0ZXIgQW50aWV0YW0sIHlvdSB0cmFuc2Zvcm1lZCB0aGUgd2FyIGludG8gYSBkZWNpc2l2ZSBhbnRpLXNsYXZlcnkgY3J1c2FkZSB0aGF0IGRldGVycmVkIEJyaXRhaW4gYW5kIEZyYW5jZS4nXG4gICAgICAgICAgOiBzdGF0ZS5lbWFuY2lwYXRpb25Jc3N1ZWRcbiAgICAgICAgICAgID8gJ1Rob3VnaCBlbWFuY2lwYXRpb24gc3BhcmtlZCBlYXJseSBkb21lc3RpYyB0dXJidWxlbmNlLCB5b3VyIENhYmluZXQgd2VhdGhlcmVkIHRoZSBzdG9ybSBhbmQga2VwdCBFdXJvcGVhbiBwb3dlcnMgYXQgYmF5LidcbiAgICAgICAgICAgIDogJ1lvdSBwcmVzZXJ2ZWQgdGhlIFVuaW9uIHRocm91Z2ggMTg2NCwgdGhvdWdoIGhlc2l0YXRpbmcgb24gZnVsbCBlbWFuY2lwYXRpb24gbGltaXRlZCBVU0NUIHJlY3J1aXRtZW50IGFuZCBsZWZ0IGFib2xpdGlvbiB1bmZpbmlzaGVkLic7XG4gICAgICB0aGlzLmRlYnJpZWZUaXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgIG0udXNjdCA+PSAxNTAwMDBcbiAgICAgICAgICA/ICdVbmlvbiAmIEVtYW5jaXBhdGlvbiBUcml1bXBoYW50J1xuICAgICAgICAgIDogJ1VuaW9uIFByZXNlcnZlZCBUaHJvdWdoIDE4NjQnO1xuICAgICAgdGhpcy5kZWJyaWVmU3VtbWFyeS50ZXh0Q29udGVudCA9IGAke3RpbWluZ05vdGV9IE5lYXJseSAke20udXNjdC50b0xvY2FsZVN0cmluZygpfSBVbml0ZWQgU3RhdGVzIENvbG9yZWQgVHJvb3BzIHN0cmVuZ3RoZW5lZCBVbmlvbiBsaW5lcyB3aGlsZSBFdXJvcGVhbiByZWNvZ25pdGlvbiByaXNrIGVuZGVkIGF0ICR7bS5ldXJvUmlza30lLmA7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5vdXRjb21lID09PSAnZXVyb19yZWNvZ25pdGlvbicpIHtcbiAgICAgIHRoaXMuZGVicmllZlRpdGxlLnRleHRDb250ZW50ID0gJ0JyaXRhaW4gJiBGcmFuY2UgUmVjb2duaXplIHRoZSBDb25mZWRlcmFjeSc7XG4gICAgICB0aGlzLmRlYnJpZWZTdW1tYXJ5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ0V1cm9wZWFuIFJlY29nbml0aW9uIFJpc2sgcmVhY2hlZCAxMDAlLiBEcml2ZW4gYnkgY290dG9uIHNob3J0YWdlcyBhbmQgZGlwbG9tYXRpYyBmcmljdGlvbiB3aXRob3V0IGEgZGVjaXNpdmUgcG9zdC12aWN0b3J5IEVtYW5jaXBhdGlvbiBQcm9jbGFtYXRpb24gdG8gcmFsbHkgRXVyb3BlYW4gYWJvbGl0aW9uaXN0cywgTG9uZG9uIGFuZCBQYXJpcyBpbnRlcnZlbmVkIHRvIGJyZWFrIHRoZSBVbmlvbiBibG9ja2FkZS4nO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRlYnJpZWZUaXRsZS50ZXh0Q29udGVudCA9ICdXYXJ0aW1lIENhYmluZXQgQ29hbGl0aW9uIENvbGxhcHNlZCc7XG4gICAgICB0aGlzLmRlYnJpZWZTdW1tYXJ5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ0NhYmluZXQgU3VwcG9ydCBmZWxsIHRvIDAlLiBNb3VudGluZyBib3JkZXItc3RhdGUgcG9saXRpY2FsIGZyYWN0dXJlcywgZG9tZXN0aWMgdW5yZXN0LCBhbmQgd2FydGltZSBmaW5hbmNpbmcgZGlzcHV0ZXMgc2hhdHRlcmVkIHRoZSBVbmlvbiBjb2FsaXRpb24gYmVmb3JlIHRoZSAxODY0IG1hbmRhdGUgY291bGQgYmUgc2VjdXJlZC4nO1xuICAgIH1cblxuICAgIGNvbnN0IHRpbWluZ0dyYWRlID1cbiAgICAgIHN0YXRlLmVtYW5jaXBhdGlvblRpbWluZyA9PT0gJ3Bvc3RfYW50aWV0YW0nXG4gICAgICAgID8gJ1Bvc3QtQW50aWV0YW0nXG4gICAgICAgIDogc3RhdGUuZW1hbmNpcGF0aW9uVGltaW5nID09PSAnZWFybHknXG4gICAgICAgICAgPyAnUHJlbWF0dXJlJ1xuICAgICAgICAgIDogc3RhdGUuZW1hbmNpcGF0aW9uVGltaW5nID09PSAnbmFycm93J1xuICAgICAgICAgICAgPyAnTGltaXRlZCdcbiAgICAgICAgICAgIDogJ05vdCBJc3N1ZWQnO1xuXG4gICAgdGhpcy5kZWJyaWVmU3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LWxhYmVsXCI+VVNDVCBFbmxpc3RlZDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7bS51c2N0LnRvTG9jYWxlU3RyaW5nKCl9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdC1sYWJlbFwiPkV1cm8gUmlzazwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7bS5ldXJvUmlza30lPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdC1sYWJlbFwiPlByb2NsYW1hdGlvbjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7dGltaW5nR3JhZGV9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZWJyaWVmLXN0YXRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRlYnJpZWYtc3RhdC1sYWJlbFwiPlBvbGljeSBTY29yZTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVicmllZi1zdGF0LXZhbFwiPiR7c3RhdGUuc2NvcmV9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5kZWJyaWVmTG9nTGlzdC5pbm5lckhUTUwgPSBzdGF0ZS5oaXN0b3J5XG4gICAgICAubWFwKFxuICAgICAgICAoaCkgPT5cbiAgICAgICAgICBgPGxpPjxzdHJvbmc+JHt0aGlzLmVzY2FwZShoLmRhdGUpfTo8L3N0cm9uZz4gJHt0aGlzLmVzY2FwZShoLnN1bW1hcnkpfTwvbGk+YFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSBlc2NhcGUoc3RyOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHJldHVybiBzdHJcbiAgICAgIC5yZXBsYWNlKC8mL2csICcmYW1wOycpXG4gICAgICAucmVwbGFjZSgvPC9nLCAnJmx0OycpXG4gICAgICAucmVwbGFjZSgvPi9nLCAnJmd0OycpXG4gICAgICAucmVwbGFjZSgvXCIvZywgJyZxdW90OycpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgV2FyUm9vbUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBHYW1lRW5naW5lIH0gZnJvbSAnLi9lbmdpbmUnO1xuaW1wb3J0IHsgV2FyUm9vbU1hcFJlbmRlcmVyIH0gZnJvbSAnLi9tYXBSZW5kZXJlcic7XG5pbXBvcnQgeyBXYXJSb29tVUkgfSBmcm9tICcuL3VpJztcbmltcG9ydCB0eXBlIHsgTWFwTm9kZUlkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGJvb3QoKTogdm9pZCB7XG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3YXItcm9vbS1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudCB8IG51bGw7XG4gIGlmICghY2FudmFzKSB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgI3dhci1yb29tLWNhbnZhcycpO1xuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IFdhclJvb21BdWRpbygpO1xuICBsZXQgdWkhOiBXYXJSb29tVUk7XG4gIGxldCByZW5kZXJlciE6IFdhclJvb21NYXBSZW5kZXJlcjtcblxuICBjb25zdCBlbmdpbmUgPSBuZXcgR2FtZUVuZ2luZSh7XG4gICAgb25TdGF0ZUNoYW5nZTogKHN0YXRlKSA9PiB7XG4gICAgICB1aS5yZW5kZXIoc3RhdGUpO1xuICAgIH0sXG4gICAgb25PdXRjb21lVG9hc3Q6ICh0aXRsZSwgYm9keSwgZGVsdGEsIG9yaWdpbiwgaXNHb29kKSA9PiB7XG4gICAgICB1aS5zaG93VG9hc3QodGl0bGUsIGJvZHksIGRlbHRhKTtcbiAgICAgIHJlbmRlcmVyLnNwYXduU3RhbXBCdXJzdChvcmlnaW4sIGlzR29vZCA/ICcjNjllMDlkJyA6ICcjZmY3YTdhJyk7XG4gICAgfSxcbiAgICBvbkNyaXNpc0FsZXJ0OiAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5QWxlcnQoKTtcbiAgICB9LFxuICAgIG9uRmFuZmFyZTogKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheUZhbmZhcmUoKTtcbiAgICB9LFxuICB9KTtcblxuICByZW5kZXJlciA9IG5ldyBXYXJSb29tTWFwUmVuZGVyZXIoY2FudmFzLCAobm9kZUlkOiBNYXBOb2RlSWQpID0+IHtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGNvbnN0IG9wZW5lZCA9IGVuZ2luZS5pbnNwZWN0QnlOb2RlKG5vZGVJZCk7XG4gICAgaWYgKG9wZW5lZCkge1xuICAgICAgY29uc3QgZCA9IGVuZ2luZS5zdGF0ZS5hY3RpdmVEaXNwYXRjaGVzLmZpbmQoXG4gICAgICAgIChpdGVtKSA9PiBpdGVtLmlkID09PSBlbmdpbmUuc3RhdGUuaW5zcGVjdGVkRGlzcGF0Y2hJZFxuICAgICAgKTtcbiAgICAgIGlmIChkPy5raW5kID09PSAnY2FibGUnKSB7XG4gICAgICAgIGF1ZGlvLnBsYXlUZWxlZ3JhcGgoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGF1ZGlvLnBsYXlQYXJjaG1lbnQoKTtcbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuXG4gIHVpID0gbmV3IFdhclJvb21VSSh7XG4gICAgb25TdGFydDogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGF1ZGlvLnBsYXlTdGFtcCgpO1xuICAgICAgZW5naW5lLnN0YXJ0KCk7XG4gICAgfSxcbiAgICBvblJlc3RhcnQ6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBhdWRpby5wbGF5U3RhbXAoKTtcbiAgICAgIGVuZ2luZS5yZXN0YXJ0KCk7XG4gICAgfSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICByZXR1cm4gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIH0sXG4gICAgb25JbnNwZWN0RGlzcGF0Y2g6IChpZCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGlmIChpZCkge1xuICAgICAgICBjb25zdCBkID0gZW5naW5lLnN0YXRlLmFjdGl2ZURpc3BhdGNoZXMuZmluZCgoaXRlbSkgPT4gaXRlbS5pZCA9PT0gaWQpO1xuICAgICAgICBpZiAoZD8ua2luZCA9PT0gJ2NhYmxlJykge1xuICAgICAgICAgIGF1ZGlvLnBsYXlUZWxlZ3JhcGgoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBhdWRpby5wbGF5UGFyY2htZW50KCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGVuZ2luZS5pbnNwZWN0RGlzcGF0Y2goaWQpO1xuICAgIH0sXG4gICAgb25DaG9vc2VQb2xpY3k6IChkaXNwYXRjaElkLCBjaG9pY2VJZCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGF1ZGlvLnBsYXlTdGFtcCgpO1xuICAgICAgZW5naW5lLmNob29zZVBvbGljeShkaXNwYXRjaElkLCBjaG9pY2VJZCk7XG4gICAgfSxcbiAgICBvbklzc3VlRWFybHlQcm9jbGFtYXRpb246ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBhdWRpby5wbGF5U3RhbXAoKTtcbiAgICAgIGVuZ2luZS5pc3N1ZUVhcmx5UHJvY2xhbWF0aW9uKCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgdWkuc3luY011dGVCdXR0b24oYXVkaW8uaXNNdXRlZCgpKTtcbiAgdWkucmVuZGVyKGVuZ2luZS5zdGF0ZSk7XG5cbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpID0+IHJlbmRlcmVyLnJlc2l6ZSgpKTtcblxuICAvLyBSZWdpc3RlciBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgaW5zcGVjdGlvbiAmIHBsYXl0ZXN0XG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBlbmdpbmUuc3RhdGU7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4wNSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgZW5naW5lLnNpbShkdCk7XG4gICAgICAgIHJlbmRlcmVyLnVwZGF0ZShkdCk7XG4gICAgICB9XG4gICAgICByZW5kZXJlci5yZW5kZXIoZW5naW5lLnN0YXRlKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZW5naW5lLnBhdXNlKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBlbmdpbmUucmVzdW1lKCk7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIGVuZ2luZS5zdGFydCgpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIGVuZ2luZS5yZXN0YXJ0KCk7XG4gICAgfSxcbiAgICBpbnNwZWN0RGlzcGF0Y2goaWQ6IHN0cmluZyB8IG51bGwpIHtcbiAgICAgIGVuZ2luZS5pbnNwZWN0RGlzcGF0Y2goaWQpO1xuICAgIH0sXG4gICAgY2hvb3NlUG9saWN5KGRpc3BhdGNoSWQ6IHN0cmluZywgY2hvaWNlSWQ6IHN0cmluZykge1xuICAgICAgZW5naW5lLmNob29zZVBvbGljeShkaXNwYXRjaElkLCBjaG9pY2VJZCk7XG4gICAgfSxcbiAgICBpc3N1ZUVhcmx5UHJvY2xhbWF0aW9uKCkge1xuICAgICAgZW5naW5lLmlzc3VlRWFybHlQcm9jbGFtYXRpb24oKTtcbiAgICB9LFxuICB9O1xuXG4gIGxldCBsYXN0VHMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgY29uc3QgbG9vcCA9ICh0czogbnVtYmVyKSA9PiB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIE1hdGgubWF4KDAuMDAxLCAodHMgLSBsYXN0VHMpIC8gMTAwMCkpO1xuICAgIGxhc3RUcyA9IHRzO1xuICAgIGlmICghZW5naW5lLnN0YXRlLnBhdXNlZCkge1xuICAgICAgZW5naW5lLnNpbShkdCk7XG4gICAgICByZW5kZXJlci51cGRhdGUoZHQpO1xuICAgIH1cbiAgICByZW5kZXJlci5yZW5kZXIoZW5naW5lLnN0YXRlKTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUobG9vcCk7XG4gIH07XG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZShsb29wKTtcbn1cblxuaWYgKGRvY3VtZW50LnJlYWR5U3RhdGUgPT09ICdsb2FkaW5nJykge1xuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgYm9vdCk7XG59IGVsc2Uge1xuICBib290KCk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOztBQTREQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8sR0FBRztBQUFBLFVBQ1o7QUFBQSxRQUNGO0FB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
