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

  // ../tmp/pf-build-phaser-shim-yMqkjm/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-yMqkjm/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/cases.ts
  var CASES = [
    {
      id: "case_vertical_steel",
      index: 0,
      shortTitle: "Vertical Integration",
      trustName: "Keystone Iron & Rail Trust",
      categoryLabel: "STEEL & RAIL MONOPOLY",
      baseSharePct: 22,
      monopolyThresholdPct: 75,
      nodes: [
        {
          id: "keystone_parent",
          name: "Keystone Iron & Rail Trust",
          shortLabel: "KEYSTONE TRUST",
          role: "Parent Holding Syndicate (Pittsburgh)",
          kind: "parent",
          linkBadge: "PARENT TRUST",
          spriteKey: "evidence_ledger",
          nx: 0.5,
          ny: 0.24,
          tiltDeg: -1.5,
          shareContribution: 0,
          ledgerExcerpt: "Charter #410: Controls raw iron ore extraction, freight rail corridors, and blast-furnace steel rolling under one board of trustees.",
          ownershipClue: "TARGET NODE \u2014 Connect all 3 vertically integrated supply-chain subsidiaries to this parent trust with red yarn."
        },
        {
          id: "mesabi_ore",
          name: "Mesabi Ridge Ore Co.",
          shortLabel: "MESABI ORE MINES",
          role: "Upstream Raw Iron Mines",
          kind: "vertical",
          linkBadge: "VERTICAL: MINES",
          spriteKey: "evidence_ledger",
          nx: 0.19,
          ny: 0.56,
          tiltDeg: -3.2,
          shareContribution: 20,
          ledgerExcerpt: "Stock Ledger p. 14: 94% of voting shares held by Keystone Trustees. Refuses to sell raw hematite ore to independent foundries.",
          ownershipClue: "VERTICAL INTEGRATION \u2014 Owning raw material mines starves rival steelmakers of iron ore."
        },
        {
          id: "allegheny_rail",
          name: "Allegheny Freight Lines",
          shortLabel: "ALLEGHENY RAIL",
          role: "Midstream Rail Transport",
          kind: "vertical",
          linkBadge: "VERTICAL: RAILS",
          spriteKey: "evidence_steel",
          nx: 0.5,
          ny: 0.78,
          tiltDeg: 2.1,
          shareContribution: 22,
          ledgerExcerpt: "Shipping Manifest #88: Secret 45% freight rebates granted solely to Keystone mills; independent builders charged triple rates.",
          ownershipClue: "VERTICAL INTEGRATION \u2014 Controlling freight railroads squeezes competitors on shipping costs."
        },
        {
          id: "crucible_mills",
          name: "Crucible Foundry Works",
          shortLabel: "CRUCIBLE MILLS",
          role: "Downstream Bessemer Steel Mills",
          kind: "vertical",
          linkBadge: "VERTICAL: MILLS",
          spriteKey: "evidence_steel",
          nx: 0.81,
          ny: 0.56,
          tiltDeg: 3.4,
          shareContribution: 21,
          ledgerExcerpt: "Board Minutes: Crucible operates as Keystone\u2019s exclusive finishing mill, setting city-wide girder prices with zero outside bidders.",
          ownershipClue: "VERTICAL INTEGRATION \u2014 Captive steel mills complete the mine-to-market choke hold."
        },
        {
          id: "harbor_guild",
          name: "Harbor Hardware Guild",
          shortLabel: "HARBOR GUILD",
          role: "Independent Local Toolmakers",
          kind: "decoy",
          linkBadge: "INDEPENDENT",
          spriteKey: "evidence_ledger",
          nx: 0.83,
          ny: 0.24,
          tiltDeg: -2.6,
          shareContribution: 0,
          ledgerExcerpt: "Sworn Affidavit: Locally owned cooperative struggling to buy steel beams at inflated Keystone rates. Zero Keystone trustees on board.",
          ownershipClue: "DECOY \u2014 Independent victim of the trust! Do NOT link this card to Keystone Trust."
        }
      ],
      priceAudit: {
        goodName: "Structural Steel Beams (per ton)",
        competitivePriceLabel: "$24.00",
        monopolyPriceLabel: "$46.00",
        competitiveBarPct: 48,
        monopolyBarPct: 92,
        question: "Verify the monopoly price-fixing impact on city builders:",
        options: [
          {
            id: "opt_correct",
            label: "92% monopoly markup ($22/ton overcharge) via captive mines & rail rebates",
            correct: true,
            feedback: "Verified! Vertical integration let Keystone nearly double steel prices."
          },
          {
            id: "opt_wrong1",
            label: "10% seasonal freight adjustment caused by winter snowstorms",
            correct: false,
            feedback: "Check the ledger bars again\u2014$46 vs. $24 is far above 10%."
          },
          {
            id: "opt_wrong2",
            label: "Competitive price drop resulting from open railroad bidding",
            correct: false,
            feedback: "The monopoly price is higher than the competitive rate, not lower!"
          }
        ]
      },
      libel: {
        title: "Keystone Counsel Files Libel Injunction!",
        claim: '"The Daily Sentinel falsely claims Allegheny Freight Lines favors Keystone Trust! Our railroad serves all shippers equally."',
        timeLimitSec: 18,
        choices: [
          {
            id: "lib_ok",
            label: "Submit Manifest #88: Secret 45% freight rebates exclusively to Keystone mills",
            correct: true
          },
          {
            id: "lib_bad1",
            label: "Cite Harbor Hardware Guild as a secret Keystone steel refinery",
            correct: false
          },
          {
            id: "lib_bad2",
            label: "Retract the railroad accusation and publish an apology",
            correct: false
          }
        ]
      },
      pressSabotageTimeSec: 15,
      unlockedAct: "SHERMAN ANTITRUST ACT (1890) ENFORCED",
      headline: "KEYSTONE IRON & RAIL TRUST BROKEN UP!",
      newspaperSummary: "Federal prosecutors invoked the Sherman Antitrust Act this morning after The Daily Sentinel exposed Keystone\u2019s vertical stranglehold over iron mines, freight rails, and steel mills. Secret freight rebates have been outlawed, restoring competitive steel pricing for independent builders across the nation."
    },
    {
      id: "case_horizontal_oil",
      index: 1,
      shortTitle: "Horizontal Trust",
      trustName: "Apex Refining Syndicate",
      categoryLabel: "OIL & KEROSENE TRUST",
      baseSharePct: 20,
      monopolyThresholdPct: 75,
      nodes: [
        {
          id: "apex_parent",
          name: "Apex Refining Syndicate",
          shortLabel: "APEX SYNDICATE",
          role: "Parent Oil Trust (Cleveland)",
          kind: "parent",
          linkBadge: "PARENT TRUST",
          spriteKey: "evidence_oil",
          nx: 0.5,
          ny: 0.24,
          tiltDeg: 1.4,
          shareContribution: 0,
          ledgerExcerpt: "Trust Agreement #19: Uses blind holding certificates to absorb rival refineries at the exact same stage of kerosene production.",
          ownershipClue: "TARGET NODE \u2014 Connect all 3 absorbed rival refineries to Apex Syndicate with red yarn."
        },
        {
          id: "crescent_oil",
          name: "Crescent Lamp Oil Co.",
          shortLabel: "CRESCENT OIL",
          role: "Acquired Competitor Refinery",
          kind: "horizontal",
          linkBadge: "HORIZONTAL: RIVAL",
          spriteKey: "evidence_oil",
          nx: 0.19,
          ny: 0.58,
          tiltDeg: -2.8,
          shareContribution: 22,
          ledgerExcerpt: "Buyout Deed: Purchased by Apex via predatory price wars, then kept operating under its old name to disguise market concentration.",
          ownershipClue: "HORIZONTAL INTEGRATION \u2014 Buying out direct competitors eliminates consumer choice."
        },
        {
          id: "monarch_kerosene",
          name: "Monarch Kerosene Works",
          shortLabel: "MONARCH WORKS",
          role: "Secret Shell Refinery",
          kind: "horizontal",
          linkBadge: "HORIZONTAL: SHELL",
          spriteKey: "evidence_ledger",
          nx: 0.5,
          ny: 0.78,
          tiltDeg: -1.9,
          shareContribution: 21,
          ledgerExcerpt: "Dividend Stub #302: All quarterly profits wire directly into Apex Syndicate\u2019s vault; identical price sheets issued every Monday.",
          ownershipClue: "HORIZONTAL INTEGRATION \u2014 A phantom competitor secretly coordinating monopoly pricing."
        },
        {
          id: "redstar_barrel",
          name: "Red Star Refining & Co.",
          shortLabel: "RED STAR OIL",
          role: "Absorbed Regional Refiner",
          kind: "horizontal",
          linkBadge: "HORIZONTAL: CARTEL",
          spriteKey: "evidence_oil",
          nx: 0.81,
          ny: 0.58,
          tiltDeg: 2.9,
          shareContribution: 22,
          ledgerExcerpt: 'Telegram Intercept: "Cut output 30% across Red Star tanks until winter lamp-oil rates hit 28 cents per gallon. \u2014Apex Board"',
          ownershipClue: "HORIZONTAL INTEGRATION \u2014 Coordinated production cuts artificially spike household fuel prices."
        },
        {
          id: "civic_gaslight",
          name: "Civic Gaslight Co-op",
          shortLabel: "CIVIC GASLIGHT",
          role: "Municipal Coal-Gas Utility",
          kind: "decoy",
          linkBadge: "INDEPENDENT",
          spriteKey: "evidence_ledger",
          nx: 0.17,
          ny: 0.24,
          tiltDeg: 2.4,
          shareContribution: 0,
          ledgerExcerpt: "City Charter Audit: Publicly chartered street-lamp utility owned by municipal taxpayers; no financial ties to Apex oil refineries.",
          ownershipClue: "DECOY \u2014 Independent municipal utility! Do NOT link this card to Apex Syndicate."
        }
      ],
      priceAudit: {
        goodName: "Household Lamp Kerosene (per gallon)",
        competitivePriceLabel: "$0.11",
        monopolyPriceLabel: "$0.28",
        competitiveBarPct: 37,
        monopolyBarPct: 93,
        question: "Certify how Apex\u2019s horizontal trust inflated kerosene prices:",
        options: [
          {
            id: "opt_wrong1",
            label: "Lowered kerosene prices by 40% through rival refinery competition",
            correct: false,
            feedback: "Look closely: monopoly prices jumped from $0.11 to $0.28 per gallon."
          },
          {
            id: "opt_correct",
            label: "155% price surge ($0.17/gal markup) after absorbing rival refineries & cutting supply",
            correct: true,
            feedback: "Certified! Eliminating rival refineries let Apex dictate household fuel prices."
          },
          {
            id: "opt_wrong2",
            label: "No measurable difference between competitive and syndicate rates",
            correct: false,
            feedback: "The red monopoly bar is more than double the competitive price!"
          }
        ]
      },
      libel: {
        title: "Apex Syndicate Serves Emergency Libel Suit!",
        claim: '"Monarch Kerosene Works is an independent rival! The Sentinel fabricated any link between Monarch and Apex Syndicate."',
        timeLimitSec: 17,
        choices: [
          {
            id: "lib_bad1",
            label: "Claim Civic Gaslight Co-op secretly owns Apex Syndicate",
            correct: false
          },
          {
            id: "lib_ok",
            label: "Present Dividend Stub #302 showing Monarch profits wiring straight to Apex vaults",
            correct: true
          },
          {
            id: "lib_bad2",
            label: "Admit the ledger was unverified rumor and settle out of court",
            correct: false
          }
        ]
      },
      pressSabotageTimeSec: 14,
      unlockedAct: "CLAYTON ANTITRUST ACT (1914) ENACTED",
      headline: "APEX OIL SHELL EMPIRE DISSOLVED!",
      newspaperSummary: "Congress closed the holding-company loophole by strengthening federal antitrust law after The Daily Sentinel unmasked Apex Syndicate\u2019s phantom refineries. Interlocking directorates and secret horizontal buyouts are now banned, slashing winter kerosene bills for working families."
    },
    {
      id: "case_labor_textile",
      index: 2,
      shortTitle: "Labor & Safety Combine",
      trustName: "Continental Textile Combine",
      categoryLabel: "SWEATSHOP & PRICE CARTEL",
      baseSharePct: 18,
      monopolyThresholdPct: 75,
      nodes: [
        {
          id: "continental_parent",
          name: "Continental Textile Combine",
          shortLabel: "CONTINENTAL COMBINE",
          role: "Parent Garment Syndicate (New York)",
          kind: "parent",
          linkBadge: "PARENT TRUST",
          spriteKey: "evidence_textile",
          nx: 0.5,
          ny: 0.24,
          tiltDeg: -1.2,
          shareContribution: 0,
          ledgerExcerpt: "Syndicate Charter: Fixes wholesale wool & cotton coat prices while blacklisting union organizers across its tenement factories.",
          ownershipClue: "TARGET NODE \u2014 Connect all 3 abusive mills & cartel brokers to Continental Combine with red yarn."
        },
        {
          id: "loomworks_mill4",
          name: "Loomworks Mill #4",
          shortLabel: "LOOMWORKS MILL #4",
          role: "Locked-Exit Weaving Factory",
          kind: "safety",
          linkBadge: "SAFETY: LOCKED EXITS",
          spriteKey: "evidence_textile",
          nx: 0.19,
          ny: 0.58,
          tiltDeg: -2.4,
          shareContribution: 22,
          ledgerExcerpt: "Inspector Photo & Memo: Foremen padlock stairwell doors during 14-hour shifts to stop unapproved breaks, trapping 300 workers on the 6th floor.",
          ownershipClue: "WORKPLACE SAFETY ABUSE \u2014 Documented fire-trap violation ordered by Continental managers."
        },
        {
          id: "mercer_annex",
          name: "Mercer St. Garment Annex",
          shortLabel: "MERCER ANNEX",
          role: "Unregulated Overtime & Child Payroll",
          kind: "safety",
          linkBadge: "LABOR: OVERWORK",
          spriteKey: "evidence_ledger",
          nx: 0.5,
          ny: 0.78,
          tiltDeg: 1.8,
          shareContribution: 21,
          ledgerExcerpt: "Payroll Book #7: Employs children under 12 for 68-hour weeks at pennies an hour; fines workers for needle breaks to boost Combine margins.",
          ownershipClue: "LABOR EXPLOITATION \u2014 Secret double-payroll proves Continental profits from child labor."
        },
        {
          id: "atlantic_brokerage",
          name: "Atlantic Cotton Brokerage",
          shortLabel: "ATLANTIC BROKERAGE",
          role: "Price-Fixing Wholesale Cartel",
          kind: "horizontal",
          linkBadge: "CARTEL: PRICE-FIX",
          spriteKey: "evidence_textile",
          nx: 0.81,
          ny: 0.58,
          tiltDeg: 3.1,
          shareContribution: 21,
          ledgerExcerpt: "Price-Floor Pact: Coordinates with Continental Combine to lock winter coat wholesale prices 70% above fair-wage union shops.",
          ownershipClue: "PRICE-FIXING CARTEL \u2014 Keeps retail prices high even while slashing worker wages."
        },
        {
          id: "workers_mutual",
          name: "Garment Workers Mutual Aid",
          shortLabel: "WORKERS MUTUAL AID",
          role: "Independent Union Relief Hall",
          kind: "decoy",
          linkBadge: "UNION ALLY",
          spriteKey: "evidence_ledger",
          nx: 0.83,
          ny: 0.24,
          tiltDeg: -2.9,
          shareContribution: 0,
          ledgerExcerpt: "Union Ledger: Worker-funded relief society organizing for 8-hour days, unlocked fire escapes, and collective bargaining.",
          ownershipClue: "DECOY \u2014 Independent labor union fighting the Combine! Do NOT link as a trust subsidiary."
        }
      ],
      priceAudit: {
        goodName: "Winter Wool Overcoat (retail price)",
        competitivePriceLabel: "$6.50",
        monopolyPriceLabel: "$11.20",
        competitiveBarPct: 52,
        monopolyBarPct: 90,
        question: "Certify the Combine\u2019s double squeeze on workers & consumers:",
        options: [
          {
            id: "opt_wrong1",
            label: "Higher coat prices went directly into worker safety upgrades & shorter hours",
            correct: false,
            feedback: "The mill ledgers show locked exits and slashed wages\u2014not safety upgrades!"
          },
          {
            id: "opt_wrong2",
            label: "Union relief halls fixed coat prices across the Atlantic seaboard",
            correct: false,
            feedback: "Atlantic Cotton Brokerage & Continental Combine fixed the prices, not the union."
          },
          {
            id: "opt_correct",
            label: "72% retail markup ($4.70 overcharge) paired with 68-hour sweatshop shifts & locked exits",
            correct: true,
            feedback: "Certified! The Combine exploited workers while gouging everyday shoppers."
          }
        ]
      },
      libel: {
        title: "Continental Combine Demands Court Gag Order!",
        claim: '"Loomworks Mill #4 maintains exemplary safety standards! The Sentinel\u2019s fire-hazard photographs are malicious fiction."',
        timeLimitSec: 16,
        choices: [
          {
            id: "lib_ok",
            label: "Publish the Inspector Photo & Foreman Memo ordering padlocked 6th-floor exits",
            correct: true
          },
          {
            id: "lib_bad1",
            label: "Blame Garment Workers Mutual Aid for locking the factory doors",
            correct: false
          },
          {
            id: "lib_bad2",
            label: "Destroy the halftone negatives to avoid legal fees",
            correct: false
          }
        ]
      },
      pressSabotageTimeSec: 13,
      unlockedAct: "FEDERAL WORKPLACE SAFETY & LABOR CODES PASSED",
      headline: "SWEATSHOP COMBINE FALLS \u2014 SAFETY CODES LAW!",
      newspaperSummary: "Public outrage over The Daily Sentinel\u2019s three-part muckraker investigation forced sweeping factory safety inspections, unlocked fire exits, child-labor restrictions, and collective-bargaining protections alongside federal antitrust enforcement. The Gilded Age trusts have met their match!"
    }
  ];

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
  var AUDIO_MANIFEST = {
    bgm: "assets/audio/bgm_newsroom_noir.mp3",
    paper_rustle: "assets/audio/sfx_paper_rustle.wav",
    pin_click: "assets/audio/sfx_pin_click.wav",
    brass_tick: "assets/audio/sfx_brass_tick.wav",
    stamp_thud: "assets/audio/sfx_stamp_thud.wav",
    press_clatter: "assets/audio/sfx_press_clatter.wav",
    libel_gavel: "assets/audio/sfx_libel_gavel.wav",
    gear_clank: "assets/audio/sfx_gear_clank.wav",
    error_buzz: "assets/audio/sfx_error_buzz.wav",
    victory_fanfare: "assets/audio/sfx_victory_fanfare.wav"
  };
  var NewsroomAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.72,
        muteStorageKey: "trustbusters_desk_mute",
        defaultSfxMinGapMs: 55
      });
    }
    async unlockAndStart() {
      try {
        await this.audio.unlock();
        if (!this.loaded) {
          this.loaded = true;
          await this.audio.load(AUDIO_MANIFEST);
        }
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
        }
      } catch {
      }
    }
    playSfx(key, opts) {
      if (!this.loaded) return;
      try {
        this.audio.playSfx(key, {
          volume: opts?.volume ?? 0.75,
          rate: opts?.rate ?? 1,
          jitter: opts?.jitter ?? 0.05
        });
      } catch {
      }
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

  // src/scenes/CorkboardScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var PHOTO_BODY_WIDTH = {
    evidence_steel: 308,
    evidence_oil: 310,
    evidence_textile: 318,
    evidence_ledger: 330
  };
  var CorkboardScene = class extends import_phaser.default.Scene {
    callbacks = null;
    currentCase = null;
    linkedIds = /* @__PURE__ */ new Set();
    selectedNodeId = null;
    bgImage;
    lampGlow;
    yarnGfx;
    dragYarnGfx;
    linkTagContainer;
    stampContainer;
    cards = /* @__PURE__ */ new Map();
    dustMotes = [];
    dragFromId = null;
    dragPointerX = 0;
    dragPointerY = 0;
    pointerDownPos = { x: 0, y: 0 };
    isDraggingYarn = false;
    simTime = 0;
    yarnBounce = 0;
    resizeBound;
    constructor() {
      super({ key: "CorkboardScene" });
    }
    setCallbacks(callbacks) {
      this.callbacks = callbacks;
    }
    preload() {
      this.load.image("corkboard_desk", "assets/backgrounds/corkboard_desk.png");
      this.load.image("evidence_steel", "assets/sprites/evidence_steel.png");
      this.load.image("evidence_oil", "assets/sprites/evidence_oil.png");
      this.load.image("evidence_textile", "assets/sprites/evidence_textile.png");
      this.load.image("evidence_ledger", "assets/sprites/evidence_ledger.png");
      this.load.image("rubber_stamp", "assets/sprites/rubber_stamp.png");
      this.load.image("brass_gear", "assets/sprites/brass_gear.png");
    }
    create() {
      this.cards.clear();
      this.dustMotes = [];
      this.dragFromId = null;
      this.isDraggingYarn = false;
      this.simTime = 0;
      this.yarnBounce = 0;
      this.bgImage = this.add.image(0, 0, "corkboard_desk").setOrigin(0.5, 0.5).setDepth(0);
      this.lampGlow = this.add.graphics().setDepth(2).setBlendMode(import_phaser.default.BlendModes.ADD);
      for (let i = 0; i < 20; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(60, Math.max(200, this.scale.width - 340)),
          import_phaser.default.Math.Between(70, Math.max(200, this.scale.height - 40)),
          import_phaser.default.Math.FloatBetween(1.2, 2.8),
          16310174,
          import_phaser.default.Math.FloatBetween(0.08, 0.24)
        );
        mote.setDepth(35);
        this.dustMotes.push({
          gfx: mote,
          vx: import_phaser.default.Math.FloatBetween(-6, 9),
          vy: import_phaser.default.Math.FloatBetween(-4, 5),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.yarnGfx = this.add.graphics().setDepth(22);
      this.linkTagContainer = this.add.container(0, 0).setDepth(24);
      this.dragYarnGfx = this.add.graphics().setDepth(28);
      this.stampContainer = this.add.container(0, 0).setDepth(45);
      this.input.on("pointermove", (pointer) => {
        if (!this.dragFromId) return;
        this.dragPointerX = pointer.x;
        this.dragPointerY = pointer.y;
        const dist = import_phaser.default.Math.Distance.Between(
          this.pointerDownPos.x,
          this.pointerDownPos.y,
          pointer.x,
          pointer.y
        );
        if (dist > 14) {
          this.isDraggingYarn = true;
        }
        this.drawDragYarn();
      });
      this.input.on("pointerup", (pointer) => {
        if (!this.dragFromId) return;
        const fromId = this.dragFromId;
        const wasDrag = this.isDraggingYarn;
        this.dragFromId = null;
        this.isDraggingYarn = false;
        this.dragYarnGfx?.clear();
        if (wasDrag) {
          const targetId = this.findCardAt(pointer.x, pointer.y);
          if (targetId && targetId !== fromId) {
            this.callbacks?.onAttemptLink(fromId, targetId);
          }
        }
      });
      this.resizeBound = () => this.layoutBoard();
      this.scale.on("resize", this.resizeBound);
      this.events.once("shutdown", () => {
        if (this.resizeBound) {
          this.scale.off("resize", this.resizeBound);
        }
      });
      this.layoutBoard();
      if (this.currentCase) {
        this.buildCaseCards(this.currentCase);
      }
      this.callbacks?.onReady();
    }
    loadCase(caseDef, linkedIds, selectedNodeId) {
      this.currentCase = caseDef;
      this.linkedIds = new Set(linkedIds);
      this.selectedNodeId = selectedNodeId;
      this.stampContainer?.removeAll(true);
      if (this.scene.isActive()) {
        this.buildCaseCards(caseDef);
      }
    }
    syncState(linkedIds, selectedNodeId, pulseYarn = false) {
      this.linkedIds = new Set(linkedIds);
      this.selectedNodeId = selectedNodeId;
      if (pulseYarn) {
        this.yarnBounce = 1;
      }
      this.updateCardVisuals();
      this.redrawYarnWeb();
    }
    playInvalidLinkShake(nodeId) {
      const card = this.cards.get(nodeId);
      if (!card) return;
      const startX = card.container.x;
      this.tweens.add({
        targets: card.container,
        x: startX + 7,
        duration: 50,
        yoyo: true,
        repeat: 3,
        ease: "Sine.easeInOut",
        onComplete: () => {
          card.container.x = startX;
        }
      });
    }
    playExposeStamp(headlineTag, onDone) {
      if (!this.stampContainer) {
        onDone();
        return;
      }
      this.stampContainer.removeAll(true);
      const bounds = this.getPlayableBounds();
      const cx = bounds.x + bounds.w * 0.5;
      const cy = bounds.y + bounds.h * 0.5;
      const markBox = this.add.container(cx, cy).setAlpha(0).setRotation(-0.14);
      const markBg = this.add.rectangle(0, 0, 310, 86, 16774628, 0.92).setStrokeStyle(5, 12067870, 0.95);
      const markInner = this.add.rectangle(0, 0, 294, 70, 0, 0).setStrokeStyle(2, 12067870, 0.85);
      const markTitle = this.add.text(0, -12, "EXPOSED!", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "30px",
        color: "#b8241e",
        fontStyle: "bold"
      }).setOrigin(0.5);
      const markSub = this.add.text(0, 19, headlineTag.toUpperCase(), {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#8f1b17",
        fontStyle: "bold"
      }).setOrigin(0.5);
      markBox.add([markBg, markInner, markTitle, markSub]);
      this.stampContainer.add(markBox);
      const stampSprite = this.add.image(cx + 50, cy - 110, "rubber_stamp").setScale(0.95).setRotation(-0.22).setAlpha(0.95);
      this.stampContainer.add(stampSprite);
      this.tweens.add({
        targets: stampSprite,
        x: cx,
        y: cy,
        scale: 0.58,
        duration: 210,
        ease: "Cubic.easeIn",
        onComplete: () => {
          this.cameras.main.shake(220, 8e-3);
          markBox.setAlpha(1);
          this.spawnInkBurst(cx, cy);
          this.tweens.add({
            targets: stampSprite,
            y: cy - 65,
            alpha: 0,
            scale: 0.78,
            delay: 140,
            duration: 320,
            ease: "Quad.easeOut",
            onComplete: () => {
              this.time.delayedCall(420, onDone);
            }
          });
        }
      });
    }
    stepSimulation(dt) {
      this.simTime += dt;
      if (this.yarnBounce > 0) {
        this.yarnBounce = Math.max(0, this.yarnBounce - dt * 2.8);
        this.redrawYarnWeb();
      }
      this.drawLampGlow();
      const w = Math.max(300, this.scale.width);
      const h = Math.max(240, this.scale.height);
      for (const m of this.dustMotes) {
        m.gfx.x += m.vx * dt;
        m.gfx.y += (m.vy + Math.sin(this.simTime * 1.4 + m.phase) * 3) * dt;
        if (m.gfx.x < 10) m.gfx.x = w - 20;
        if (m.gfx.x > w - 10) m.gfx.x = 20;
        if (m.gfx.y < 10) m.gfx.y = h - 20;
        if (m.gfx.y > h - 10) m.gfx.y = 20;
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    getPlayableBounds() {
      const vw = this.scale.width;
      const vh = this.scale.height;
      const rightPanelW = vw <= 900 ? 278 : 344;
      const topHudH = vh <= 460 ? 52 : 66;
      const padX = vw <= 900 ? 14 : 24;
      const padBottom = vh <= 460 ? 16 : 36;
      return {
        x: padX,
        y: topHudH + 6,
        w: Math.max(260, vw - rightPanelW - padX * 1.4),
        h: Math.max(200, vh - topHudH - padBottom - 10)
      };
    }
    layoutBoard() {
      const vw = this.scale.width;
      const vh = this.scale.height;
      if (this.bgImage) {
        this.bgImage.setPosition(vw / 2, vh / 2);
        const scaleX = vw / this.bgImage.width;
        const scaleY = vh / this.bgImage.height;
        this.bgImage.setScale(Math.max(scaleX, scaleY));
      }
      this.drawLampGlow();
      this.repositionCards();
      this.redrawYarnWeb();
    }
    drawLampGlow() {
      if (!this.lampGlow) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const baseAlpha = 0.022 + Math.sin(this.simTime * 1.7) * 4e-3;
      const cx = vw * 0.27;
      const cy = vh * 0.2;
      const maxR = Math.max(vw, vh) * 0.44;
      this.lampGlow.clear();
      const rings = 6;
      for (let i = rings; i >= 1; i--) {
        const r = maxR * i / rings;
        this.lampGlow.fillStyle(i <= 2 ? 16768928 : 16103771, baseAlpha);
        this.lampGlow.fillCircle(cx, cy, r);
      }
    }
    buildCaseCards(caseDef) {
      for (const c of this.cards.values()) {
        c.container.destroy(true);
      }
      this.cards.clear();
      const bounds = this.getPlayableBounds();
      const compact = bounds.h < 340 || bounds.w < 540;
      const cardW = compact ? 132 : 162;
      const cardH = compact ? 114 : 142;
      for (const node of caseDef.nodes) {
        const container = this.add.container(0, 0).setDepth(12);
        container.setAngle(node.tiltDeg);
        const shadow = this.add.rectangle(4, 6, cardW, cardH, 1050628, 0.42);
        const isParent = node.kind === "parent";
        const bgColor = isParent ? 16246722 : 15852224;
        const bgRect = this.add.rectangle(0, 0, cardW, cardH, bgColor, 1);
        const borderRect = this.add.rectangle(0, 0, cardW, cardH, 0, 0).setStrokeStyle(isParent ? 3 : 2, isParent ? 11019296 : 7031592, 1);
        const targetPhotoW = cardW - 18;
        const photoScale = targetPhotoW / PHOTO_BODY_WIDTH[node.spriteKey];
        const photo = this.add.image(0, -10, node.spriteKey).setScale(photoScale).setOrigin(0.5, 0.5);
        const labelStrip = this.add.rectangle(0, cardH / 2 - 19, cardW - 6, 32, 2496527, 0.94);
        const titleText = this.add.text(0, cardH / 2 - 20, node.shortLabel, {
          fontFamily: "SpaceMono, monospace",
          fontSize: compact ? "10px" : "11px",
          color: "#f7e7c2",
          align: "center",
          wordWrap: { width: cardW - 14 }
        }).setOrigin(0.5);
        const statusBg = this.add.rectangle(0, -cardH / 2 + 21, cardW - 20, 17, 3876890, 0.92);
        const statusText = this.add.text(0, -cardH / 2 + 21, isParent ? "PARENT TRUST" : "UNAUDITED", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "9px",
          color: "#f3d28a"
        }).setOrigin(0.5);
        const pinY = -cardH / 2 - 2;
        const pinOuter = this.add.circle(0, pinY, 8.5, isParent ? 13212484 : 12068899, 1).setStrokeStyle(2, 2758670, 1);
        const pinInner = this.add.circle(-2, pinY - 2, 2.6, 16773324, 0.85);
        container.add([
          shadow,
          bgRect,
          photo,
          labelStrip,
          titleText,
          statusBg,
          statusText,
          borderRect,
          pinOuter,
          pinInner
        ]);
        container.setSize(cardW, cardH);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerover", () => {
          if (this.dragFromId !== node.id) {
            this.tweens.add({
              targets: container,
              scale: 1.045,
              duration: 110,
              ease: "Quad.easeOut"
            });
          }
        });
        container.on("pointerout", () => {
          this.tweens.add({
            targets: container,
            scale: 1,
            duration: 110,
            ease: "Quad.easeOut"
          });
        });
        container.on("pointerdown", (pointer) => {
          const prevSelected = this.selectedNodeId;
          this.dragFromId = node.id;
          this.isDraggingYarn = false;
          this.pointerDownPos = { x: pointer.x, y: pointer.y };
          this.dragPointerX = pointer.x;
          this.dragPointerY = pointer.y;
          if (prevSelected && prevSelected !== node.id && this.currentCase) {
            const prevNode = this.currentCase.nodes.find((n) => n.id === prevSelected);
            if (prevNode && (prevNode.kind === "parent" || node.kind === "parent")) {
              this.callbacks?.onAttemptLink(prevSelected, node.id);
              this.callbacks?.onSelectNode(node);
              return;
            }
          }
          this.callbacks?.onSelectNode(node);
        });
        this.cards.set(node.id, {
          node,
          container,
          bgRect,
          borderRect,
          pinOuter,
          pinInner,
          statusText,
          statusBg,
          pinX: 0,
          pinY: 0,
          baseScale: 1
        });
      }
      this.repositionCards();
      this.updateCardVisuals();
      this.redrawYarnWeb();
    }
    repositionCards() {
      const bounds = this.getPlayableBounds();
      const compact = bounds.h < 340 || bounds.w < 540;
      const cardH = compact ? 114 : 142;
      for (const card of this.cards.values()) {
        const cx = bounds.x + card.node.nx * bounds.w;
        const cy = bounds.y + card.node.ny * bounds.h;
        card.container.setPosition(cx, cy);
        card.pinX = cx;
        card.pinY = cy - cardH / 2 - 2;
      }
    }
    updateCardVisuals() {
      for (const [id, card] of this.cards.entries()) {
        const isSelected = id === this.selectedNodeId;
        const isLinked = this.linkedIds.has(id);
        const isParent = card.node.kind === "parent";
        if (isSelected) {
          card.borderRect.setStrokeStyle(3.5, 15911287, 1);
          card.container.setDepth(18);
        } else if (isLinked) {
          card.borderRect.setStrokeStyle(3, 12068899, 1);
          card.container.setDepth(14);
        } else if (isParent) {
          card.borderRect.setStrokeStyle(3, 11019296, 1);
          card.container.setDepth(15);
        } else {
          card.borderRect.setStrokeStyle(2, 7031592, 1);
          card.container.setDepth(12);
        }
        if (isParent) {
          card.statusBg.setFillStyle(9378326, 0.95);
          card.statusText.setText("PARENT TRUST");
        } else if (isLinked) {
          card.statusBg.setFillStyle(11019296, 0.95);
          card.statusText.setText(card.node.linkBadge);
        } else {
          card.statusBg.setFillStyle(3876890, 0.92);
          card.statusText.setText("UNAUDITED");
        }
      }
    }
    redrawYarnWeb() {
      if (!this.yarnGfx || !this.linkTagContainer || !this.currentCase) return;
      this.yarnGfx.clear();
      this.linkTagContainer.removeAll(true);
      const parentNode = this.currentCase.nodes.find((n) => n.kind === "parent");
      if (!parentNode) return;
      const parentCard = this.cards.get(parentNode.id);
      if (!parentCard) return;
      for (const linkedId of this.linkedIds) {
        const subCard = this.cards.get(linkedId);
        if (!subCard) continue;
        this.drawCatenaryYarn(
          this.yarnGfx,
          subCard.pinX,
          subCard.pinY,
          parentCard.pinX,
          parentCard.pinY,
          true
        );
        const mx = (subCard.pinX + parentCard.pinX) * 0.5;
        const my = (subCard.pinY + parentCard.pinY) * 0.5 + 14;
        const tagBg = this.add.rectangle(mx, my, 108, 18, 16181448, 0.96).setStrokeStyle(1.5, 11019296, 1);
        const tagTxt = this.add.text(mx, my, subCard.node.linkBadge, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "9px",
          color: "#7e1612",
          fontStyle: "bold"
        }).setOrigin(0.5);
        this.linkTagContainer.add([tagBg, tagTxt]);
      }
    }
    drawDragYarn() {
      if (!this.dragYarnGfx || !this.dragFromId) return;
      this.dragYarnGfx.clear();
      if (!this.isDraggingYarn) return;
      const fromCard = this.cards.get(this.dragFromId);
      if (!fromCard) return;
      this.drawCatenaryYarn(
        this.dragYarnGfx,
        fromCard.pinX,
        fromCard.pinY,
        this.dragPointerX,
        this.dragPointerY,
        false
      );
    }
    drawCatenaryYarn(gfx, x1, y1, x2, y2, locked) {
      const dist = import_phaser.default.Math.Distance.Between(x1, y1, x2, y2);
      const bounceOffset = locked ? Math.sin(this.simTime * 22) * this.yarnBounce * 10 : 0;
      const sag = Math.min(34, dist * 0.1) + bounceOffset;
      const cx = (x1 + x2) * 0.5;
      const cy = (y1 + y2) * 0.5 + sag;
      const curve = new import_phaser.default.Curves.QuadraticBezier(
        new import_phaser.default.Math.Vector2(x1, y1),
        new import_phaser.default.Math.Vector2(cx, cy),
        new import_phaser.default.Math.Vector2(x2, y2)
      );
      const pts = curve.getPoints(20);
      gfx.lineStyle(5, 1444357, 0.42);
      gfx.beginPath();
      gfx.moveTo(pts[0].x + 2, pts[0].y + 4);
      for (let i = 1; i < pts.length; i++) {
        gfx.lineTo(pts[i].x + 2, pts[i].y + 4);
      }
      gfx.strokePath();
      gfx.lineStyle(locked ? 3.8 : 3.2, locked ? 12724258 : 14894397, 0.96);
      gfx.beginPath();
      gfx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        gfx.lineTo(pts[i].x, pts[i].y);
      }
      gfx.strokePath();
      gfx.lineStyle(1.2, 15891829, 0.55);
      gfx.beginPath();
      gfx.moveTo(pts[0].x, pts[0].y - 1);
      for (let i = 1; i < pts.length; i++) {
        gfx.lineTo(pts[i].x, pts[i].y - 1);
      }
      gfx.strokePath();
    }
    findCardAt(px, py) {
      for (const [id, card] of this.cards.entries()) {
        const bounds = card.container.getBounds();
        if (bounds.contains(px, py)) {
          return id;
        }
      }
      return null;
    }
    spawnInkBurst(cx, cy) {
      if (!this.stampContainer) return;
      for (let i = 0; i < 16; i++) {
        const angle = Math.PI * 2 * i / 16 + import_phaser.default.Math.FloatBetween(-0.15, 0.15);
        const dist = import_phaser.default.Math.FloatBetween(50, 145);
        const dot = this.add.circle(cx, cy, import_phaser.default.Math.FloatBetween(2.5, 5.5), 12067870, 0.9);
        this.stampContainer.add(dot);
        this.tweens.add({
          targets: dot,
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.3,
          duration: import_phaser.default.Math.Between(280, 480),
          ease: "Quad.easeOut"
        });
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    callbacks;
    titleOverlay = document.getElementById("title-overlay");
    hudTop = document.getElementById("hud-top");
    deskPanel = document.getElementById("desk-panel");
    tutorialModal = document.getElementById("tutorial-modal");
    libelModal = document.getElementById("libel-modal");
    pressModal = document.getElementById("press-modal");
    newspaperModal = document.getElementById("newspaper-modal");
    gameoverModal = document.getElementById("gameover-modal");
    newsTicker = document.getElementById("news-ticker");
    hudCaseNum = document.getElementById("hud-case-num");
    hudCaseName = document.getElementById("hud-case-name");
    hudSharePct = document.getElementById("hud-share-pct");
    hudShareSub = document.getElementById("hud-share-sub");
    meterNeedle = document.getElementById("meter-needle");
    hudCredSeals = document.getElementById("hud-cred-seals");
    hudScore = document.getElementById("hud-score");
    btnMute = document.getElementById("btn-mute");
    tabDossier = document.getElementById("tab-dossier");
    tabPrices = document.getElementById("tab-prices");
    panelDossierView = document.getElementById("panel-dossier-view");
    panelPricesView = document.getElementById("panel-prices-view");
    dossierTag = document.getElementById("dossier-tag");
    dossierTitle = document.getElementById("dossier-title");
    dossierRole = document.getElementById("dossier-role");
    dossierNote = document.getElementById("dossier-note");
    dossierClue = document.getElementById("dossier-clue");
    chkLinks = document.getElementById("chk-links");
    chkPrice = document.getElementById("chk-price");
    chkShare = document.getElementById("chk-share");
    priceGoodName = document.getElementById("price-good-name");
    priceCompVal = document.getElementById("price-comp-val");
    priceMonoVal = document.getElementById("price-mono-val");
    priceCompBar = document.getElementById("price-comp-bar");
    priceMonoBar = document.getElementById("price-mono-bar");
    priceQuestion = document.getElementById("price-question");
    priceOptions = document.getElementById("price-options");
    priceCertifiedBanner = document.getElementById("price-certified-banner");
    btnPublish = document.getElementById("btn-publish");
    libelTitle = document.getElementById("libel-title");
    libelClaim = document.getElementById("libel-claim");
    libelChoices = document.getElementById("libel-choices");
    libelTimerFill = document.getElementById("libel-timer-fill");
    pressGrid = document.getElementById("press-grid");
    pressTimerFill = document.getElementById("press-timer-fill");
    paperHeadline = document.getElementById("paper-headline");
    paperAct = document.getElementById("paper-act");
    paperSummary = document.getElementById("paper-summary");
    btnNextCase = document.getElementById("btn-next-case");
    tickerTimer = 0;
    activeTimerKind = "none";
    timerRemaining = 0;
    timerDuration = 1;
    jammedGears = /* @__PURE__ */ new Set();
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.bindEvents();
    }
    bindEvents() {
      const triggerStart = () => {
        if (!this.titleOverlay.classList.contains("hidden")) {
          this.callbacks.onStartGame();
        }
      };
      document.getElementById("btn-start")?.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerStart();
      });
      this.titleOverlay.addEventListener("click", triggerStart);
      window.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && !this.titleOverlay.classList.contains("hidden")) {
          e.preventDefault();
          triggerStart();
        }
      });
      document.getElementById("btn-tutorial-ok")?.addEventListener("click", () => {
        this.tutorialModal.classList.add("hidden");
        this.callbacks.onDismissTutorial();
      });
      document.getElementById("btn-help")?.addEventListener("click", () => {
        this.tutorialModal.classList.remove("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
      });
      this.tabDossier.addEventListener("click", () => this.switchTab("dossier"));
      this.tabPrices.addEventListener("click", () => this.switchTab("prices"));
      this.btnPublish.addEventListener("click", () => {
        if (!this.btnPublish.disabled) {
          this.callbacks.onPublishClick();
        }
      });
      this.btnNextCase.addEventListener("click", () => {
        this.newspaperModal.classList.add("hidden");
        this.callbacks.onNextCase();
      });
      document.getElementById("btn-retry")?.addEventListener("click", () => {
        this.gameoverModal.classList.add("hidden");
        this.callbacks.onRetry();
      });
    }
    switchTab(tab) {
      const isDossier = tab === "dossier";
      this.tabDossier.classList.toggle("active", isDossier);
      this.tabPrices.classList.toggle("active", !isDossier);
      this.panelDossierView.classList.toggle("hidden", !isDossier);
      this.panelPricesView.classList.toggle("hidden", isDossier);
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.hudTop.classList.add("hidden");
      this.deskPanel.classList.add("hidden");
      this.hideAllModals();
    }
    showGameplay(showBriefing) {
      this.titleOverlay.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.deskPanel.classList.remove("hidden");
      this.hideAllModals();
      if (showBriefing) {
        this.tutorialModal.classList.remove("hidden");
      }
    }
    hideAllModals() {
      this.tutorialModal.classList.add("hidden");
      this.libelModal.classList.add("hidden");
      this.pressModal.classList.add("hidden");
      this.newspaperModal.classList.add("hidden");
      this.gameoverModal.classList.add("hidden");
      this.activeTimerKind = "none";
    }
    renderCase(caseDef, state) {
      this.hudCaseNum.textContent = `CASE ${caseDef.index + 1} / 3`;
      this.hudCaseName.textContent = caseDef.shortTitle;
      this.switchTab("dossier");
      const pa = caseDef.priceAudit;
      this.priceGoodName.textContent = pa.goodName;
      this.priceCompVal.textContent = pa.competitivePriceLabel;
      this.priceMonoVal.textContent = pa.monopolyPriceLabel;
      this.priceCompBar.style.width = `${pa.competitiveBarPct}%`;
      this.priceMonoBar.style.width = `${pa.monopolyBarPct}%`;
      this.priceQuestion.textContent = pa.question;
      this.priceOptions.innerHTML = "";
      for (const opt of pa.options) {
        const btn = document.createElement("button");
        btn.className = "audit-opt-btn";
        btn.textContent = opt.label;
        btn.dataset.optId = opt.id;
        btn.addEventListener("click", () => this.callbacks.onSelectPriceOption(opt.id));
        this.priceOptions.appendChild(btn);
      }
      this.updateState(caseDef, state);
    }
    updateState(caseDef, state) {
      const clampedPct = Math.max(0, Math.min(100, state.marketSharePct));
      const angle = -82 + clampedPct / 100 * 164;
      this.meterNeedle.setAttribute("transform", `rotate(${angle.toFixed(1)} 40 40)`);
      this.hudSharePct.textContent = `${clampedPct}%`;
      const isMonopoly = clampedPct >= caseDef.monopolyThresholdPct;
      this.hudSharePct.classList.toggle("monopoly", isMonopoly);
      this.hudShareSub.textContent = isMonopoly ? "MONOPOLY PROVEN!" : `SHARE (${caseDef.monopolyThresholdPct}% LIMIT)`;
      const dots = this.hudCredSeals.querySelectorAll(".seal-dot");
      dots.forEach((dot, idx) => {
        dot.classList.toggle("lost", idx >= state.lives);
      });
      this.hudScore.textContent = String(state.score);
      this.chkLinks.textContent = `${state.linkedIds.length} / ${state.requiredLinkCount}`;
      this.chkLinks.classList.toggle("done", state.linkedIds.length >= state.requiredLinkCount);
      this.chkPrice.textContent = state.priceAuditCertified ? "CERTIFIED" : "PENDING";
      this.chkPrice.classList.toggle("done", state.priceAuditCertified);
      this.chkShare.textContent = `${clampedPct}% / ${caseDef.monopolyThresholdPct}%`;
      this.chkShare.classList.toggle("done", isMonopoly);
      this.priceCertifiedBanner.classList.toggle("hidden", !state.priceAuditCertified);
      const optButtons = this.priceOptions.querySelectorAll(".audit-opt-btn");
      optButtons.forEach((btn) => {
        btn.disabled = state.priceAuditCertified;
        if (state.priceAuditCertified) {
          const opt = caseDef.priceAudit.options.find((o) => o.id === btn.dataset.optId);
          if (opt?.correct) btn.classList.add("selected");
        }
      });
      this.btnPublish.disabled = !state.canPublish;
      this.btnPublish.classList.toggle("ready", state.canPublish);
      if (state.canPublish) {
        this.btnPublish.textContent = "\u2605 PUBLISH EXPOS\xC9 \u2605";
      } else if (state.linkedIds.length >= state.requiredLinkCount && !state.priceAuditCertified) {
        this.btnPublish.textContent = "CERTIFY PRICE AUDIT TAB";
      } else {
        this.btnPublish.textContent = "COMPLETE AUDIT TO PUBLISH";
      }
    }
    showNodeDossier(node, isLinked) {
      this.dossierTag.className = "dossier-tag";
      if (isLinked) {
        this.dossierTag.classList.add("linked");
        this.dossierTag.textContent = `LINKED \u2022 ${node.linkBadge}`;
      } else if (node.kind === "decoy") {
        this.dossierTag.classList.add("decoy");
        this.dossierTag.textContent = "VERIFY CAREFULLY";
      } else if (node.kind === "parent") {
        this.dossierTag.textContent = "PARENT TRUST TARGET";
      } else {
        this.dossierTag.textContent = "UNAUDITED LEAD";
      }
      this.dossierTitle.textContent = node.name;
      this.dossierRole.textContent = node.role;
      this.dossierNote.textContent = node.ledgerExcerpt;
      this.dossierClue.textContent = node.ownershipClue;
    }
    showTicker(message, tone = "info") {
      this.newsTicker.textContent = message;
      this.newsTicker.className = `visible ${tone}`;
      this.tickerTimer = 3.8;
    }
    openLibelModal(caseDef) {
      const libel = caseDef.libel;
      this.libelTitle.textContent = libel.title;
      this.libelClaim.textContent = libel.claim;
      this.libelChoices.innerHTML = "";
      for (const choice of libel.choices) {
        const btn = document.createElement("button");
        btn.className = "libel-btn";
        btn.textContent = choice.label;
        btn.addEventListener("click", () => {
          this.libelModal.classList.add("hidden");
          this.activeTimerKind = "none";
          this.callbacks.onLibelChoice(choice.id);
        });
        this.libelChoices.appendChild(btn);
      }
      this.activeTimerKind = "libel";
      this.timerDuration = libel.timeLimitSec;
      this.timerRemaining = libel.timeLimitSec;
      this.libelTimerFill.style.width = "100%";
      this.libelModal.classList.remove("hidden");
    }
    openPressSabotageModal(timeLimitSec) {
      this.pressGrid.innerHTML = "";
      this.jammedGears = /* @__PURE__ */ new Set([0, 1, 2, 3]);
      const labels = ["INK ROLLER A", "FEED GEAR B", "TYPE DRUM C", "FOLDING GEAR D"];
      labels.forEach((label, idx) => {
        const slot = document.createElement("button");
        slot.className = "gear-slot jammed";
        slot.type = "button";
        slot.innerHTML = `
        <img class="gear-img" src="assets/sprites/brass_gear.png" alt="${label}">
        <span class="gear-label">JAMMED \u2014 TAP TO CLEAR</span>
      `;
        slot.addEventListener("click", () => {
          if (!this.jammedGears.has(idx)) return;
          this.jammedGears.delete(idx);
          slot.classList.remove("jammed");
          slot.classList.add("cleared");
          const lbl = slot.querySelector(".gear-label");
          if (lbl) lbl.textContent = "\u2713 ROLLER CLEAR";
          this.callbacks.onGearClick();
          if (this.jammedGears.size === 0) {
            this.activeTimerKind = "none";
            this.pressModal.classList.add("hidden");
            this.callbacks.onPressCleared();
          }
        });
        this.pressGrid.appendChild(slot);
      });
      this.activeTimerKind = "press";
      this.timerDuration = timeLimitSec;
      this.timerRemaining = timeLimitSec;
      this.pressTimerFill.style.width = "100%";
      this.pressModal.classList.remove("hidden");
    }
    closeActiveObstacle() {
      this.activeTimerKind = "none";
      this.libelModal.classList.add("hidden");
      this.pressModal.classList.add("hidden");
    }
    showNewspaperVictory(caseDef, isFinalCase, totalScore) {
      this.paperHeadline.textContent = caseDef.headline;
      this.paperAct.textContent = caseDef.unlockedAct;
      this.paperSummary.textContent = isFinalCase ? `${caseDef.newspaperSummary} Final Muckraker Edition Score: ${totalScore} pts.` : caseDef.newspaperSummary;
      this.btnNextCase.textContent = isFinalCase ? "PLAY AGAIN (NEW EDITION)" : "OPEN NEXT CASE FILE";
      this.newspaperModal.classList.remove("hidden");
    }
    showGameOver(score) {
      this.hideAllModals();
      const desc = document.getElementById("gameover-desc");
      if (desc) {
        desc.textContent = `False accusations and unanswered corporate challenges cost your press its credibility (Score: ${score}). Re-open the ledgers and expose the trust!`;
      }
      this.gameoverModal.classList.remove("hidden");
    }
    stepTimers(dt) {
      if (this.tickerTimer > 0) {
        this.tickerTimer -= dt;
        if (this.tickerTimer <= 0) {
          this.newsTicker.classList.remove("visible");
        }
      }
      if (this.activeTimerKind !== "none") {
        this.timerRemaining = Math.max(0, this.timerRemaining - dt);
        const pct = this.timerRemaining / Math.max(0.01, this.timerDuration) * 100;
        if (this.activeTimerKind === "libel") {
          this.libelTimerFill.style.width = `${pct.toFixed(1)}%`;
          if (this.timerRemaining <= 0) {
            this.activeTimerKind = "none";
            this.libelModal.classList.add("hidden");
            this.callbacks.onLibelTimeout();
          }
        } else if (this.activeTimerKind === "press") {
          this.pressTimerFill.style.width = `${pct.toFixed(1)}%`;
          if (this.timerRemaining <= 0) {
            this.activeTimerKind = "none";
            this.pressModal.classList.add("hidden");
            this.callbacks.onPressTimeout();
          }
        }
      }
    }
  };

  // src/main.ts
  var TrustbustersGame = class {
    audio = new NewsroomAudio();
    scene = new CorkboardScene();
    hud;
    phaserGame;
    screen = "title";
    score = 0;
    bestScore = 0;
    lives = 3;
    caseIndex = 0;
    casesSolved = 0;
    linkedIds = /* @__PURE__ */ new Set();
    selectedNodeId = null;
    priceAuditCertified = false;
    libelTriggered = false;
    pressClearedForCase = false;
    activeObstacle = "none";
    paused = false;
    tutorialShown = false;
    publishingInProgress = false;
    lastRafTime = 0;
    constructor() {
      this.hud = new HudController({
        onStartGame: () => this.startGame(),
        onDismissTutorial: () => {
          this.audio.playSfx("paper_rustle");
        },
        onSelectPriceOption: (optionId) => this.certifyPriceAudit(optionId),
        onPublishClick: () => this.publishExpose(),
        onLibelChoice: (choiceId) => this.handleLibelChoice(choiceId),
        onLibelTimeout: () => this.handleLibelTimeout(),
        onPressCleared: () => this.handlePressCleared(),
        onPressTimeout: () => this.handlePressTimeout(),
        onGearClick: () => this.audio.playSfx("gear_clank"),
        onNextCase: () => this.advanceCase(),
        onRetry: () => this.startGame(),
        onToggleMute: () => this.audio.toggleMute()
      });
      this.scene.setCallbacks({
        onSelectNode: (node) => this.handleSelectNode(node),
        onAttemptLink: (fromId, toId) => this.connectNodes(fromId, toId),
        onReady: () => {
          this.scene.loadCase(this.currentCase, this.linkedIds, this.selectedNodeId);
        }
      });
    }
    get currentCase() {
      return CASES[this.caseIndex] ?? CASES[0];
    }
    async boot() {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      try {
        const saved = await loadState("trustbusters_desk_v1", { bestScore: 0 });
        this.bestScore = saved?.bestScore ?? 0;
      } catch {
        this.bestScore = 0;
      }
      const config = {
        type: import_phaser2.default.AUTO,
        parent: "game-container",
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#170f0a",
        scale: {
          mode: import_phaser2.default.Scale.RESIZE,
          autoCenter: import_phaser2.default.Scale.NO_CENTER
        },
        render: {
          antialias: true,
          mipmapFilter: "LINEAR_MIPMAP_LINEAR"
        },
        scene: [this.scene]
      };
      this.phaserGame = new import_phaser2.default.Game(config);
      this.phaserGame.events.once("ready", () => {
        const canvas = this.phaserGame?.canvas;
        if (canvas) {
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      });
      this.hud.showTitle();
      this.registerWindowHandle();
      const tick = (now) => {
        if (this.lastRafTime === 0) this.lastRafTime = now;
        const dt = Math.min((now - this.lastRafTime) / 1e3, 0.05);
        this.lastRafTime = now;
        if (!this.paused) {
          this.hud.stepTimers(dt);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    startGame() {
      void this.audio.unlockAndStart();
      this.audio.playSfx("paper_rustle");
      this.screen = "playing";
      this.score = 0;
      this.lives = 3;
      this.caseIndex = 0;
      this.casesSolved = 0;
      this.publishingInProgress = false;
      this.loadCurrentCase();
      this.hud.showGameplay(!this.tutorialShown);
      this.tutorialShown = true;
      this.syncWindowState();
    }
    loadCurrentCase() {
      this.linkedIds.clear();
      this.priceAuditCertified = false;
      this.libelTriggered = false;
      this.pressClearedForCase = false;
      this.activeObstacle = "none";
      this.publishingInProgress = false;
      const c = this.currentCase;
      const parent = c.nodes.find((n) => n.kind === "parent") ?? c.nodes[0];
      this.selectedNodeId = parent.id;
      this.scene.loadCase(c, this.linkedIds, this.selectedNodeId);
      this.hud.renderCase(c, this.getSnapshot());
      this.hud.showNodeDossier(parent, false);
      this.syncWindowState();
    }
    handleSelectNode(node) {
      void this.audio.unlockAndStart();
      this.selectedNodeId = node.id;
      this.audio.playSfx("paper_rustle", { volume: 0.55 });
      this.hud.showNodeDossier(node, this.linkedIds.has(node.id));
      this.scene.syncState(this.linkedIds, this.selectedNodeId, false);
      this.syncWindowState();
    }
    connectNodes(fromId, toId) {
      if (this.screen !== "playing" || this.activeObstacle !== "none" || this.publishingInProgress) {
        return false;
      }
      const c = this.currentCase;
      const nodeA = c.nodes.find((n) => n.id === fromId);
      const nodeB = c.nodes.find((n) => n.id === toId);
      if (!nodeA || !nodeB) return false;
      let parentNode;
      let subNode;
      if (nodeA.kind === "parent" && nodeB.kind !== "parent") {
        parentNode = nodeA;
        subNode = nodeB;
      } else if (nodeB.kind === "parent" && nodeA.kind !== "parent") {
        parentNode = nodeB;
        subNode = nodeA;
      } else {
        this.audio.playSfx("error_buzz", { volume: 0.45 });
        this.hud.showTicker("Connect subsidiary cards directly to the Parent Trust!", "info");
        return false;
      }
      if (!parentNode || !subNode) return false;
      if (this.linkedIds.has(subNode.id)) {
        this.hud.showTicker(`${subNode.shortLabel} is already pinned to the trust.`, "info");
        return false;
      }
      if (subNode.kind === "decoy") {
        this.audio.playSfx("error_buzz");
        this.scene.playInvalidLinkShake(subNode.id);
        this.loseCredibility(`False link! ${subNode.name} is independent\u2014read its ledger!`);
        return false;
      }
      this.linkedIds.add(subNode.id);
      this.score += 150;
      this.audio.playSfx("pin_click");
      this.audio.playSfx("brass_tick", { volume: 0.6 });
      this.scene.syncState(this.linkedIds, subNode.id, true);
      this.hud.showNodeDossier(subNode, true);
      this.hud.updateState(c, this.getSnapshot());
      this.hud.showTicker(
        `${subNode.linkBadge} linked! Market share +${subNode.shareContribution}%`,
        "success"
      );
      if (this.linkedIds.size === 2 && !this.libelTriggered) {
        this.libelTriggered = true;
        this.activeObstacle = "libel";
        this.audio.playSfx("libel_gavel");
        this.hud.openLibelModal(c);
      }
      this.syncWindowState();
      return true;
    }
    certifyPriceAudit(optionId) {
      if (this.screen !== "playing" || this.priceAuditCertified) return false;
      const c = this.currentCase;
      const chosen = optionId ? c.priceAudit.options.find((o) => o.id === optionId) : c.priceAudit.options.find((o) => o.correct);
      if (!chosen) return false;
      if (chosen.correct) {
        this.priceAuditCertified = true;
        this.score += 200;
        this.audio.playSfx("stamp_thud", { volume: 0.6 });
        this.hud.showTicker(chosen.feedback, "success");
        this.hud.updateState(c, this.getSnapshot());
        this.syncWindowState();
        return true;
      } else {
        this.audio.playSfx("error_buzz");
        this.loseCredibility(chosen.feedback);
        return false;
      }
    }
    publishExpose() {
      if (this.screen !== "playing" || this.publishingInProgress) return false;
      const snap = this.getSnapshot();
      if (!snap.canPublish) {
        this.audio.playSfx("error_buzz", { volume: 0.5 });
        this.hud.showTicker("Link all 3 subsidiaries and certify the Price Audit first!", "info");
        return false;
      }
      if (!this.pressClearedForCase) {
        this.activeObstacle = "press";
        this.audio.playSfx("press_clatter");
        this.hud.openPressSabotageModal(this.currentCase.pressSabotageTimeSec);
        this.syncWindowState();
        return true;
      }
      this.executeStampAndPublish();
      return true;
    }
    executeStampAndPublish() {
      this.publishingInProgress = true;
      this.score += 350;
      this.casesSolved += 1;
      this.audio.playSfx("stamp_thud");
      if (this.score > this.bestScore) {
        this.bestScore = this.score;
        void saveState("trustbusters_desk_v1", { bestScore: this.bestScore }).catch(() => {
        });
      }
      const c = this.currentCase;
      const isFinal = this.caseIndex >= CASES.length - 1;
      this.hud.updateState(c, this.getSnapshot());
      this.scene.playExposeStamp(c.unlockedAct, () => {
        this.audio.playSfx("victory_fanfare");
        if (isFinal) {
          this.screen = "victory";
        }
        this.hud.showNewspaperVictory(c, isFinal, this.score);
        this.syncWindowState();
      });
    }
    handleLibelChoice(choiceId) {
      this.activeObstacle = "none";
      const choice = this.currentCase.libel.choices.find((ch) => ch.id === choiceId);
      if (choice?.correct) {
        this.score += 200;
        this.audio.playSfx("stamp_thud", { volume: 0.55 });
        this.hud.showTicker("Libel suit dismissed with hard ledger proof! (+200)", "success");
        this.hud.updateState(this.currentCase, this.getSnapshot());
      } else {
        this.audio.playSfx("error_buzz");
        this.loseCredibility("Weak libel defense! Corporate counsel damaged your credibility.");
      }
      this.syncWindowState();
    }
    handleLibelTimeout() {
      this.activeObstacle = "none";
      this.audio.playSfx("libel_gavel");
      this.loseCredibility("Libel deadline expired! Court issued a retraction penalty.");
      this.syncWindowState();
    }
    handlePressCleared() {
      this.activeObstacle = "none";
      this.pressClearedForCase = true;
      this.score += 150;
      this.audio.playSfx("press_clatter");
      this.hud.showTicker("Press rollers cleared! Rolling the Expos\xE9 edition!", "success");
      this.executeStampAndPublish();
    }
    handlePressTimeout() {
      this.activeObstacle = "none";
      this.audio.playSfx("error_buzz");
      this.loseCredibility("Press sabotage delayed the edition! Credibility lost\u2014try publishing again.");
      this.syncWindowState();
    }
    advanceCase() {
      this.audio.playSfx("paper_rustle");
      if (this.caseIndex < CASES.length - 1) {
        this.caseIndex += 1;
        this.screen = "playing";
        this.loadCurrentCase();
      } else {
        this.startGame();
      }
    }
    loseCredibility(reason) {
      this.lives = Math.max(0, this.lives - 1);
      this.hud.showTicker(reason, "error");
      this.hud.updateState(this.currentCase, this.getSnapshot());
      if (this.lives <= 0) {
        this.screen = "gameover";
        this.activeObstacle = "none";
        this.hud.showGameOver(this.score);
      }
      this.syncWindowState();
    }
    getSnapshot() {
      const c = this.currentCase;
      const requiredNodes = c.nodes.filter((n) => n.kind !== "parent" && n.kind !== "decoy");
      let share = c.baseSharePct;
      for (const id of this.linkedIds) {
        const node = c.nodes.find((n) => n.id === id);
        if (node) share += node.shareContribution;
      }
      const canPublish = this.linkedIds.size >= requiredNodes.length && this.priceAuditCertified && share >= c.monopolyThresholdPct && this.activeObstacle === "none" && !this.publishingInProgress;
      return {
        screen: this.screen,
        score: this.score,
        lives: this.lives,
        caseIndex: this.caseIndex,
        caseTitle: c.shortTitle,
        marketSharePct: share,
        linkedIds: Array.from(this.linkedIds),
        requiredLinkCount: requiredNodes.length,
        priceAuditCertified: this.priceAuditCertified,
        canPublish,
        activeObstacle: this.activeObstacle,
        player: {
          selectedNodeId: this.selectedNodeId,
          casesSolved: this.casesSolved
        }
      };
    }
    syncWindowState() {
      if (window.game) {
        window.game.state = this.getSnapshot();
      }
    }
    registerWindowHandle() {
      window.game = {
        state: this.getSnapshot(),
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.scene.stepSimulation(dt);
            this.hud.stepTimers(dt);
          }
          this.syncWindowState();
        },
        pause: () => {
          this.paused = true;
        },
        resume: () => {
          this.paused = false;
        },
        startGame: () => this.startGame(),
        connectNodes: (fromId, toId) => this.connectNodes(fromId, toId),
        certifyPriceAudit: (optionId) => this.certifyPriceAudit(optionId),
        publishExpose: () => this.publishExpose(),
        resolveObstacleForTest: () => {
          if (this.activeObstacle === "libel") {
            const ok = this.currentCase.libel.choices.find((c) => c.correct);
            this.hud.closeActiveObstacle();
            if (ok) this.handleLibelChoice(ok.id);
          } else if (this.activeObstacle === "press") {
            this.hud.closeActiveObstacle();
            this.handlePressCleared();
          }
        }
      };
    }
  };
  var app = new TrustbustersGame();
  void app.boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXlNcWtqbS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2RhdGEvY2FzZXMudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9Db3JrYm9hcmRTY2VuZS50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgQ0FTRVMgfSBmcm9tICcuL2RhdGEvY2FzZXMnO1xuaW1wb3J0IHsgTmV3c3Jvb21BdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ29ya2JvYXJkU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Db3JrYm9hcmRTY2VuZSc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcbmltcG9ydCB7IENhc2VEZWZpbml0aW9uLCBFdmlkZW5jZU5vZGUsIEdhbWVTY3JlZW4sIEdhbWVTdGF0ZVNuYXBzaG90IH0gZnJvbSAnLi90eXBlcyc7XG5cbmNsYXNzIFRydXN0YnVzdGVyc0dhbWUge1xuICBwcml2YXRlIGF1ZGlvID0gbmV3IE5ld3Nyb29tQXVkaW8oKTtcbiAgcHJpdmF0ZSBzY2VuZSA9IG5ldyBDb3JrYm9hcmRTY2VuZSgpO1xuICBwcml2YXRlIGh1ZDogSHVkQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBwaGFzZXJHYW1lPzogUGhhc2VyLkdhbWU7XG5cbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBiZXN0U2NvcmUgPSAwO1xuICBwcml2YXRlIGxpdmVzID0gMztcbiAgcHJpdmF0ZSBjYXNlSW5kZXggPSAwO1xuICBwcml2YXRlIGNhc2VzU29sdmVkID0gMDtcbiAgcHJpdmF0ZSBsaW5rZWRJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBzZWxlY3RlZE5vZGVJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcHJpY2VBdWRpdENlcnRpZmllZCA9IGZhbHNlO1xuICBwcml2YXRlIGxpYmVsVHJpZ2dlcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgcHJlc3NDbGVhcmVkRm9yQ2FzZSA9IGZhbHNlO1xuICBwcml2YXRlIGFjdGl2ZU9ic3RhY2xlOiAnbm9uZScgfCAnbGliZWwnIHwgJ3ByZXNzJyA9ICdub25lJztcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0dXRvcmlhbFNob3duID0gZmFsc2U7XG4gIHByaXZhdGUgcHVibGlzaGluZ0luUHJvZ3Jlc3MgPSBmYWxzZTtcblxuICBwcml2YXRlIGxhc3RSYWZUaW1lID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHtcbiAgICAgIG9uU3RhcnRHYW1lOiAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpLFxuICAgICAgb25EaXNtaXNzVHV0b3JpYWw6ICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnKTtcbiAgICAgIH0sXG4gICAgICBvblNlbGVjdFByaWNlT3B0aW9uOiAob3B0aW9uSWQpID0+IHRoaXMuY2VydGlmeVByaWNlQXVkaXQob3B0aW9uSWQpLFxuICAgICAgb25QdWJsaXNoQ2xpY2s6ICgpID0+IHRoaXMucHVibGlzaEV4cG9zZSgpLFxuICAgICAgb25MaWJlbENob2ljZTogKGNob2ljZUlkKSA9PiB0aGlzLmhhbmRsZUxpYmVsQ2hvaWNlKGNob2ljZUlkKSxcbiAgICAgIG9uTGliZWxUaW1lb3V0OiAoKSA9PiB0aGlzLmhhbmRsZUxpYmVsVGltZW91dCgpLFxuICAgICAgb25QcmVzc0NsZWFyZWQ6ICgpID0+IHRoaXMuaGFuZGxlUHJlc3NDbGVhcmVkKCksXG4gICAgICBvblByZXNzVGltZW91dDogKCkgPT4gdGhpcy5oYW5kbGVQcmVzc1RpbWVvdXQoKSxcbiAgICAgIG9uR2VhckNsaWNrOiAoKSA9PiB0aGlzLmF1ZGlvLnBsYXlTZngoJ2dlYXJfY2xhbmsnKSxcbiAgICAgIG9uTmV4dENhc2U6ICgpID0+IHRoaXMuYWR2YW5jZUNhc2UoKSxcbiAgICAgIG9uUmV0cnk6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICBvblRvZ2dsZU11dGU6ICgpID0+IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zY2VuZS5zZXRDYWxsYmFja3Moe1xuICAgICAgb25TZWxlY3ROb2RlOiAobm9kZSkgPT4gdGhpcy5oYW5kbGVTZWxlY3ROb2RlKG5vZGUpLFxuICAgICAgb25BdHRlbXB0TGluazogKGZyb21JZCwgdG9JZCkgPT4gdGhpcy5jb25uZWN0Tm9kZXMoZnJvbUlkLCB0b0lkKSxcbiAgICAgIG9uUmVhZHk6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5sb2FkQ2FzZSh0aGlzLmN1cnJlbnRDYXNlLCB0aGlzLmxpbmtlZElkcywgdGhpcy5zZWxlY3RlZE5vZGVJZCk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgZ2V0IGN1cnJlbnRDYXNlKCk6IENhc2VEZWZpbml0aW9uIHtcbiAgICByZXR1cm4gQ0FTRVNbdGhpcy5jYXNlSW5kZXhdID8/IENBU0VTWzBdO1xuICB9XG5cbiAgYXN5bmMgYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGxvYWRTdGF0ZTx7IGJlc3RTY29yZTogbnVtYmVyIH0+KCd0cnVzdGJ1c3RlcnNfZGVza192MScsIHsgYmVzdFNjb3JlOiAwIH0pO1xuICAgICAgdGhpcy5iZXN0U2NvcmUgPSBzYXZlZD8uYmVzdFNjb3JlID8/IDA7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmJlc3RTY29yZSA9IDA7XG4gICAgfVxuXG4gICAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyMxNzBmMGEnLFxuICAgICAgc2NhbGU6IHtcbiAgICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICAgIH0sXG4gICAgICByZW5kZXI6IHtcbiAgICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICB9LFxuICAgICAgc2NlbmU6IFt0aGlzLnNjZW5lXSxcbiAgICB9O1xuXG4gICAgdGhpcy5waGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG5cbiAgICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIHNhZmVseVxuICAgIHRoaXMucGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgICBjb25zdCBjYW52YXMgPSB0aGlzLnBoYXNlckdhbWU/LmNhbnZhcztcbiAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmh1ZC5zaG93VGl0bGUoKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG5cbiAgICAvLyBEcml2ZSBIVUQgb2JzdGFjbGUgdGltZXJzIGNsZWFubHkgb24gckFGXG4gICAgY29uc3QgdGljayA9IChub3c6IG51bWJlcikgPT4ge1xuICAgICAgaWYgKHRoaXMubGFzdFJhZlRpbWUgPT09IDApIHRoaXMubGFzdFJhZlRpbWUgPSBub3c7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKChub3cgLSB0aGlzLmxhc3RSYWZUaW1lKSAvIDEwMDAsIDAuMDUpO1xuICAgICAgdGhpcy5sYXN0UmFmVGltZSA9IG5vdztcbiAgICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgdGhpcy5odWQuc3RlcFRpbWVycyhkdCk7XG4gICAgICB9XG4gICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gICAgfTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gIH1cblxuICBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmxpdmVzID0gMztcbiAgICB0aGlzLmNhc2VJbmRleCA9IDA7XG4gICAgdGhpcy5jYXNlc1NvbHZlZCA9IDA7XG4gICAgdGhpcy5wdWJsaXNoaW5nSW5Qcm9ncmVzcyA9IGZhbHNlO1xuICAgIHRoaXMubG9hZEN1cnJlbnRDYXNlKCk7XG4gICAgdGhpcy5odWQuc2hvd0dhbWVwbGF5KCF0aGlzLnR1dG9yaWFsU2hvd24pO1xuICAgIHRoaXMudHV0b3JpYWxTaG93biA9IHRydWU7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgbG9hZEN1cnJlbnRDYXNlKCk6IHZvaWQge1xuICAgIHRoaXMubGlua2VkSWRzLmNsZWFyKCk7XG4gICAgdGhpcy5wcmljZUF1ZGl0Q2VydGlmaWVkID0gZmFsc2U7XG4gICAgdGhpcy5saWJlbFRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIHRoaXMucHJlc3NDbGVhcmVkRm9yQ2FzZSA9IGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlT2JzdGFjbGUgPSAnbm9uZSc7XG4gICAgdGhpcy5wdWJsaXNoaW5nSW5Qcm9ncmVzcyA9IGZhbHNlO1xuXG4gICAgY29uc3QgYyA9IHRoaXMuY3VycmVudENhc2U7XG4gICAgY29uc3QgcGFyZW50ID0gYy5ub2Rlcy5maW5kKChuKSA9PiBuLmtpbmQgPT09ICdwYXJlbnQnKSA/PyBjLm5vZGVzWzBdO1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBwYXJlbnQuaWQ7XG5cbiAgICB0aGlzLnNjZW5lLmxvYWRDYXNlKGMsIHRoaXMubGlua2VkSWRzLCB0aGlzLnNlbGVjdGVkTm9kZUlkKTtcbiAgICB0aGlzLmh1ZC5yZW5kZXJDYXNlKGMsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgdGhpcy5odWQuc2hvd05vZGVEb3NzaWVyKHBhcmVudCwgZmFsc2UpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVNlbGVjdE5vZGUobm9kZTogRXZpZGVuY2VOb2RlKTogdm9pZCB7XG4gICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG5vZGUuaWQ7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICB0aGlzLmh1ZC5zaG93Tm9kZURvc3NpZXIobm9kZSwgdGhpcy5saW5rZWRJZHMuaGFzKG5vZGUuaWQpKTtcbiAgICB0aGlzLnNjZW5lLnN5bmNTdGF0ZSh0aGlzLmxpbmtlZElkcywgdGhpcy5zZWxlY3RlZE5vZGVJZCwgZmFsc2UpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBjb25uZWN0Tm9kZXMoZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlT2JzdGFjbGUgIT09ICdub25lJyB8fCB0aGlzLnB1Ymxpc2hpbmdJblByb2dyZXNzKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3QgYyA9IHRoaXMuY3VycmVudENhc2U7XG4gICAgY29uc3Qgbm9kZUEgPSBjLm5vZGVzLmZpbmQoKG4pID0+IG4uaWQgPT09IGZyb21JZCk7XG4gICAgY29uc3Qgbm9kZUIgPSBjLm5vZGVzLmZpbmQoKG4pID0+IG4uaWQgPT09IHRvSWQpO1xuICAgIGlmICghbm9kZUEgfHwgIW5vZGVCKSByZXR1cm4gZmFsc2U7XG5cbiAgICAvLyBNdXN0IGNvbm5lY3QgYSBub24tcGFyZW50IGNhcmQgdG8gdGhlIHBhcmVudCB0cnVzdFxuICAgIGxldCBwYXJlbnROb2RlOiBFdmlkZW5jZU5vZGUgfCB1bmRlZmluZWQ7XG4gICAgbGV0IHN1Yk5vZGU6IEV2aWRlbmNlTm9kZSB8IHVuZGVmaW5lZDtcbiAgICBpZiAobm9kZUEua2luZCA9PT0gJ3BhcmVudCcgJiYgbm9kZUIua2luZCAhPT0gJ3BhcmVudCcpIHtcbiAgICAgIHBhcmVudE5vZGUgPSBub2RlQTtcbiAgICAgIHN1Yk5vZGUgPSBub2RlQjtcbiAgICB9IGVsc2UgaWYgKG5vZGVCLmtpbmQgPT09ICdwYXJlbnQnICYmIG5vZGVBLmtpbmQgIT09ICdwYXJlbnQnKSB7XG4gICAgICBwYXJlbnROb2RlID0gbm9kZUI7XG4gICAgICBzdWJOb2RlID0gbm9kZUE7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZXJyb3JfYnV6eicsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgdGhpcy5odWQuc2hvd1RpY2tlcignQ29ubmVjdCBzdWJzaWRpYXJ5IGNhcmRzIGRpcmVjdGx5IHRvIHRoZSBQYXJlbnQgVHJ1c3QhJywgJ2luZm8nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAoIXBhcmVudE5vZGUgfHwgIXN1Yk5vZGUpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0aGlzLmxpbmtlZElkcy5oYXMoc3ViTm9kZS5pZCkpIHtcbiAgICAgIHRoaXMuaHVkLnNob3dUaWNrZXIoYCR7c3ViTm9kZS5zaG9ydExhYmVsfSBpcyBhbHJlYWR5IHBpbm5lZCB0byB0aGUgdHJ1c3QuYCwgJ2luZm8nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBEZWNveSBjaGVjayFcbiAgICBpZiAoc3ViTm9kZS5raW5kID09PSAnZGVjb3knKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Vycm9yX2J1enonKTtcbiAgICAgIHRoaXMuc2NlbmUucGxheUludmFsaWRMaW5rU2hha2Uoc3ViTm9kZS5pZCk7XG4gICAgICB0aGlzLmxvc2VDcmVkaWJpbGl0eShgRmFsc2UgbGluayEgJHtzdWJOb2RlLm5hbWV9IGlzIGluZGVwZW5kZW50XHUyMDE0cmVhZCBpdHMgbGVkZ2VyIWApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8vIFZhbGlkIGxpbmshXG4gICAgdGhpcy5saW5rZWRJZHMuYWRkKHN1Yk5vZGUuaWQpO1xuICAgIHRoaXMuc2NvcmUgKz0gMTUwO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGluX2NsaWNrJyk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdicmFzc190aWNrJywgeyB2b2x1bWU6IDAuNiB9KTtcblxuICAgIHRoaXMuc2NlbmUuc3luY1N0YXRlKHRoaXMubGlua2VkSWRzLCBzdWJOb2RlLmlkLCB0cnVlKTtcbiAgICB0aGlzLmh1ZC5zaG93Tm9kZURvc3NpZXIoc3ViTm9kZSwgdHJ1ZSk7XG4gICAgdGhpcy5odWQudXBkYXRlU3RhdGUoYywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICB0aGlzLmh1ZC5zaG93VGlja2VyKFxuICAgICAgYCR7c3ViTm9kZS5saW5rQmFkZ2V9IGxpbmtlZCEgTWFya2V0IHNoYXJlICske3N1Yk5vZGUuc2hhcmVDb250cmlidXRpb259JWAsXG4gICAgICAnc3VjY2VzcycsXG4gICAgKTtcblxuICAgIC8vIFRyaWdnZXIgQ29ycG9yYXRlIExpYmVsIExhd3N1aXQgYWZ0ZXIgMm5kIHZhbGlkIHlhcm4gbGlua1xuICAgIGlmICh0aGlzLmxpbmtlZElkcy5zaXplID09PSAyICYmICF0aGlzLmxpYmVsVHJpZ2dlcmVkKSB7XG4gICAgICB0aGlzLmxpYmVsVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYWN0aXZlT2JzdGFjbGUgPSAnbGliZWwnO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdsaWJlbF9nYXZlbCcpO1xuICAgICAgdGhpcy5odWQub3BlbkxpYmVsTW9kYWwoYyk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGNlcnRpZnlQcmljZUF1ZGl0KG9wdGlvbklkPzogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wcmljZUF1ZGl0Q2VydGlmaWVkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgYyA9IHRoaXMuY3VycmVudENhc2U7XG4gICAgY29uc3QgY2hvc2VuID0gb3B0aW9uSWRcbiAgICAgID8gYy5wcmljZUF1ZGl0Lm9wdGlvbnMuZmluZCgobykgPT4gby5pZCA9PT0gb3B0aW9uSWQpXG4gICAgICA6IGMucHJpY2VBdWRpdC5vcHRpb25zLmZpbmQoKG8pID0+IG8uY29ycmVjdCk7XG5cbiAgICBpZiAoIWNob3NlbikgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKGNob3Nlbi5jb3JyZWN0KSB7XG4gICAgICB0aGlzLnByaWNlQXVkaXRDZXJ0aWZpZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zY29yZSArPSAyMDA7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0YW1wX3RodWQnLCB7IHZvbHVtZTogMC42IH0pO1xuICAgICAgdGhpcy5odWQuc2hvd1RpY2tlcihjaG9zZW4uZmVlZGJhY2ssICdzdWNjZXNzJyk7XG4gICAgICB0aGlzLmh1ZC51cGRhdGVTdGF0ZShjLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Vycm9yX2J1enonKTtcbiAgICAgIHRoaXMubG9zZUNyZWRpYmlsaXR5KGNob3Nlbi5mZWVkYmFjayk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcHVibGlzaEV4cG9zZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnB1Ymxpc2hpbmdJblByb2dyZXNzKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICBpZiAoIXNuYXAuY2FuUHVibGlzaCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdlcnJvcl9idXp6JywgeyB2b2x1bWU6IDAuNSB9KTtcbiAgICAgIHRoaXMuaHVkLnNob3dUaWNrZXIoJ0xpbmsgYWxsIDMgc3Vic2lkaWFyaWVzIGFuZCBjZXJ0aWZ5IHRoZSBQcmljZSBBdWRpdCBmaXJzdCEnLCAnaW5mbycpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgU2Fib3RhZ2VkIFByaW50aW5nIFByZXNzIGJlZm9yZSBmaW5hbCBwcmVzcyBydW4hXG4gICAgaWYgKCF0aGlzLnByZXNzQ2xlYXJlZEZvckNhc2UpIHtcbiAgICAgIHRoaXMuYWN0aXZlT2JzdGFjbGUgPSAncHJlc3MnO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwcmVzc19jbGF0dGVyJyk7XG4gICAgICB0aGlzLmh1ZC5vcGVuUHJlc3NTYWJvdGFnZU1vZGFsKHRoaXMuY3VycmVudENhc2UucHJlc3NTYWJvdGFnZVRpbWVTZWMpO1xuICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMuZXhlY3V0ZVN0YW1wQW5kUHVibGlzaCgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBleGVjdXRlU3RhbXBBbmRQdWJsaXNoKCk6IHZvaWQge1xuICAgIHRoaXMucHVibGlzaGluZ0luUHJvZ3Jlc3MgPSB0cnVlO1xuICAgIHRoaXMuc2NvcmUgKz0gMzUwO1xuICAgIHRoaXMuY2FzZXNTb2x2ZWQgKz0gMTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0YW1wX3RodWQnKTtcblxuICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gdGhpcy5zY29yZTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKCd0cnVzdGJ1c3RlcnNfZGVza192MScsIHsgYmVzdFNjb3JlOiB0aGlzLmJlc3RTY29yZSB9KS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuXG4gICAgY29uc3QgYyA9IHRoaXMuY3VycmVudENhc2U7XG4gICAgY29uc3QgaXNGaW5hbCA9IHRoaXMuY2FzZUluZGV4ID49IENBU0VTLmxlbmd0aCAtIDE7XG4gICAgdGhpcy5odWQudXBkYXRlU3RhdGUoYywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcblxuICAgIHRoaXMuc2NlbmUucGxheUV4cG9zZVN0YW1wKGMudW5sb2NrZWRBY3QsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndmljdG9yeV9mYW5mYXJlJyk7XG4gICAgICBpZiAoaXNGaW5hbCkge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIH1cbiAgICAgIHRoaXMuaHVkLnNob3dOZXdzcGFwZXJWaWN0b3J5KGMsIGlzRmluYWwsIHRoaXMuc2NvcmUpO1xuICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTGliZWxDaG9pY2UoY2hvaWNlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlT2JzdGFjbGUgPSAnbm9uZSc7XG4gICAgY29uc3QgY2hvaWNlID0gdGhpcy5jdXJyZW50Q2FzZS5saWJlbC5jaG9pY2VzLmZpbmQoKGNoKSA9PiBjaC5pZCA9PT0gY2hvaWNlSWQpO1xuICAgIGlmIChjaG9pY2U/LmNvcnJlY3QpIHtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMjAwO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzdGFtcF90aHVkJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgICB0aGlzLmh1ZC5zaG93VGlja2VyKCdMaWJlbCBzdWl0IGRpc21pc3NlZCB3aXRoIGhhcmQgbGVkZ2VyIHByb29mISAoKzIwMCknLCAnc3VjY2VzcycpO1xuICAgICAgdGhpcy5odWQudXBkYXRlU3RhdGUodGhpcy5jdXJyZW50Q2FzZSwgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdlcnJvcl9idXp6Jyk7XG4gICAgICB0aGlzLmxvc2VDcmVkaWJpbGl0eSgnV2VhayBsaWJlbCBkZWZlbnNlISBDb3Jwb3JhdGUgY291bnNlbCBkYW1hZ2VkIHlvdXIgY3JlZGliaWxpdHkuJyk7XG4gICAgfVxuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUxpYmVsVGltZW91dCgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU9ic3RhY2xlID0gJ25vbmUnO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnbGliZWxfZ2F2ZWwnKTtcbiAgICB0aGlzLmxvc2VDcmVkaWJpbGl0eSgnTGliZWwgZGVhZGxpbmUgZXhwaXJlZCEgQ291cnQgaXNzdWVkIGEgcmV0cmFjdGlvbiBwZW5hbHR5LicpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVByZXNzQ2xlYXJlZCgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU9ic3RhY2xlID0gJ25vbmUnO1xuICAgIHRoaXMucHJlc3NDbGVhcmVkRm9yQ2FzZSA9IHRydWU7XG4gICAgdGhpcy5zY29yZSArPSAxNTA7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwcmVzc19jbGF0dGVyJyk7XG4gICAgdGhpcy5odWQuc2hvd1RpY2tlcignUHJlc3Mgcm9sbGVycyBjbGVhcmVkISBSb2xsaW5nIHRoZSBFeHBvc1x1MDBFOSBlZGl0aW9uIScsICdzdWNjZXNzJyk7XG4gICAgdGhpcy5leGVjdXRlU3RhbXBBbmRQdWJsaXNoKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVByZXNzVGltZW91dCgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU9ic3RhY2xlID0gJ25vbmUnO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZXJyb3JfYnV6eicpO1xuICAgIHRoaXMubG9zZUNyZWRpYmlsaXR5KCdQcmVzcyBzYWJvdGFnZSBkZWxheWVkIHRoZSBlZGl0aW9uISBDcmVkaWJpbGl0eSBsb3N0XHUyMDE0dHJ5IHB1Ymxpc2hpbmcgYWdhaW4uJyk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZUNhc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnKTtcbiAgICBpZiAodGhpcy5jYXNlSW5kZXggPCBDQVNFUy5sZW5ndGggLSAxKSB7XG4gICAgICB0aGlzLmNhc2VJbmRleCArPSAxO1xuICAgICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLmxvYWRDdXJyZW50Q2FzZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbG9zZUNyZWRpYmlsaXR5KHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5saXZlcyA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXMgLSAxKTtcbiAgICB0aGlzLmh1ZC5zaG93VGlja2VyKHJlYXNvbiwgJ2Vycm9yJyk7XG4gICAgdGhpcy5odWQudXBkYXRlU3RhdGUodGhpcy5jdXJyZW50Q2FzZSwgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICBpZiAodGhpcy5saXZlcyA8PSAwKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmFjdGl2ZU9ic3RhY2xlID0gJ25vbmUnO1xuICAgICAgdGhpcy5odWQuc2hvd0dhbWVPdmVyKHRoaXMuc2NvcmUpO1xuICAgIH1cbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3QgYyA9IHRoaXMuY3VycmVudENhc2U7XG4gICAgY29uc3QgcmVxdWlyZWROb2RlcyA9IGMubm9kZXMuZmlsdGVyKChuKSA9PiBuLmtpbmQgIT09ICdwYXJlbnQnICYmIG4ua2luZCAhPT0gJ2RlY295Jyk7XG4gICAgbGV0IHNoYXJlID0gYy5iYXNlU2hhcmVQY3Q7XG4gICAgZm9yIChjb25zdCBpZCBvZiB0aGlzLmxpbmtlZElkcykge1xuICAgICAgY29uc3Qgbm9kZSA9IGMubm9kZXMuZmluZCgobikgPT4gbi5pZCA9PT0gaWQpO1xuICAgICAgaWYgKG5vZGUpIHNoYXJlICs9IG5vZGUuc2hhcmVDb250cmlidXRpb247XG4gICAgfVxuICAgIGNvbnN0IGNhblB1Ymxpc2ggPVxuICAgICAgdGhpcy5saW5rZWRJZHMuc2l6ZSA+PSByZXF1aXJlZE5vZGVzLmxlbmd0aCAmJlxuICAgICAgdGhpcy5wcmljZUF1ZGl0Q2VydGlmaWVkICYmXG4gICAgICBzaGFyZSA+PSBjLm1vbm9wb2x5VGhyZXNob2xkUGN0ICYmXG4gICAgICB0aGlzLmFjdGl2ZU9ic3RhY2xlID09PSAnbm9uZScgJiZcbiAgICAgICF0aGlzLnB1Ymxpc2hpbmdJblByb2dyZXNzO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGxpdmVzOiB0aGlzLmxpdmVzLFxuICAgICAgY2FzZUluZGV4OiB0aGlzLmNhc2VJbmRleCxcbiAgICAgIGNhc2VUaXRsZTogYy5zaG9ydFRpdGxlLFxuICAgICAgbWFya2V0U2hhcmVQY3Q6IHNoYXJlLFxuICAgICAgbGlua2VkSWRzOiBBcnJheS5mcm9tKHRoaXMubGlua2VkSWRzKSxcbiAgICAgIHJlcXVpcmVkTGlua0NvdW50OiByZXF1aXJlZE5vZGVzLmxlbmd0aCxcbiAgICAgIHByaWNlQXVkaXRDZXJ0aWZpZWQ6IHRoaXMucHJpY2VBdWRpdENlcnRpZmllZCxcbiAgICAgIGNhblB1Ymxpc2gsXG4gICAgICBhY3RpdmVPYnN0YWNsZTogdGhpcy5hY3RpdmVPYnN0YWNsZSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBzZWxlY3RlZE5vZGVJZDogdGhpcy5zZWxlY3RlZE5vZGVJZCxcbiAgICAgICAgY2FzZXNTb2x2ZWQ6IHRoaXMuY2FzZXNTb2x2ZWQsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN5bmNXaW5kb3dTdGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZTogdGhpcy5nZXRTbmFwc2hvdCgpLFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgICAgIHRoaXMuaHVkLnN0ZXBUaW1lcnMoZHQpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0R2FtZTogKCkgPT4gdGhpcy5zdGFydEdhbWUoKSxcbiAgICAgIGNvbm5lY3ROb2RlczogKGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcpID0+IHRoaXMuY29ubmVjdE5vZGVzKGZyb21JZCwgdG9JZCksXG4gICAgICBjZXJ0aWZ5UHJpY2VBdWRpdDogKG9wdGlvbklkPzogc3RyaW5nKSA9PiB0aGlzLmNlcnRpZnlQcmljZUF1ZGl0KG9wdGlvbklkKSxcbiAgICAgIHB1Ymxpc2hFeHBvc2U6ICgpID0+IHRoaXMucHVibGlzaEV4cG9zZSgpLFxuICAgICAgcmVzb2x2ZU9ic3RhY2xlRm9yVGVzdDogKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5hY3RpdmVPYnN0YWNsZSA9PT0gJ2xpYmVsJykge1xuICAgICAgICAgIGNvbnN0IG9rID0gdGhpcy5jdXJyZW50Q2FzZS5saWJlbC5jaG9pY2VzLmZpbmQoKGMpID0+IGMuY29ycmVjdCk7XG4gICAgICAgICAgdGhpcy5odWQuY2xvc2VBY3RpdmVPYnN0YWNsZSgpO1xuICAgICAgICAgIGlmIChvaykgdGhpcy5oYW5kbGVMaWJlbENob2ljZShvay5pZCk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5hY3RpdmVPYnN0YWNsZSA9PT0gJ3ByZXNzJykge1xuICAgICAgICAgIHRoaXMuaHVkLmNsb3NlQWN0aXZlT2JzdGFjbGUoKTtcbiAgICAgICAgICB0aGlzLmhhbmRsZVByZXNzQ2xlYXJlZCgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cblxuY29uc3QgYXBwID0gbmV3IFRydXN0YnVzdGVyc0dhbWUoKTtcbnZvaWQgYXBwLmJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDYXNlRGVmaW5pdGlvbiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IENBU0VTOiBDYXNlRGVmaW5pdGlvbltdID0gW1xuICB7XG4gICAgaWQ6ICdjYXNlX3ZlcnRpY2FsX3N0ZWVsJyxcbiAgICBpbmRleDogMCxcbiAgICBzaG9ydFRpdGxlOiAnVmVydGljYWwgSW50ZWdyYXRpb24nLFxuICAgIHRydXN0TmFtZTogJ0tleXN0b25lIElyb24gJiBSYWlsIFRydXN0JyxcbiAgICBjYXRlZ29yeUxhYmVsOiAnU1RFRUwgJiBSQUlMIE1PTk9QT0xZJyxcbiAgICBiYXNlU2hhcmVQY3Q6IDIyLFxuICAgIG1vbm9wb2x5VGhyZXNob2xkUGN0OiA3NSxcbiAgICBub2RlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2tleXN0b25lX3BhcmVudCcsXG4gICAgICAgIG5hbWU6ICdLZXlzdG9uZSBJcm9uICYgUmFpbCBUcnVzdCcsXG4gICAgICAgIHNob3J0TGFiZWw6ICdLRVlTVE9ORSBUUlVTVCcsXG4gICAgICAgIHJvbGU6ICdQYXJlbnQgSG9sZGluZyBTeW5kaWNhdGUgKFBpdHRzYnVyZ2gpJyxcbiAgICAgICAga2luZDogJ3BhcmVudCcsXG4gICAgICAgIGxpbmtCYWRnZTogJ1BBUkVOVCBUUlVTVCcsXG4gICAgICAgIHNwcml0ZUtleTogJ2V2aWRlbmNlX2xlZGdlcicsXG4gICAgICAgIG54OiAwLjUsXG4gICAgICAgIG55OiAwLjI0LFxuICAgICAgICB0aWx0RGVnOiAtMS41LFxuICAgICAgICBzaGFyZUNvbnRyaWJ1dGlvbjogMCxcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnQ2hhcnRlciAjNDEwOiBDb250cm9scyByYXcgaXJvbiBvcmUgZXh0cmFjdGlvbiwgZnJlaWdodCByYWlsIGNvcnJpZG9ycywgYW5kIGJsYXN0LWZ1cm5hY2Ugc3RlZWwgcm9sbGluZyB1bmRlciBvbmUgYm9hcmQgb2YgdHJ1c3RlZXMuJyxcbiAgICAgICAgb3duZXJzaGlwQ2x1ZTpcbiAgICAgICAgICAnVEFSR0VUIE5PREUgXHUyMDE0IENvbm5lY3QgYWxsIDMgdmVydGljYWxseSBpbnRlZ3JhdGVkIHN1cHBseS1jaGFpbiBzdWJzaWRpYXJpZXMgdG8gdGhpcyBwYXJlbnQgdHJ1c3Qgd2l0aCByZWQgeWFybi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtZXNhYmlfb3JlJyxcbiAgICAgICAgbmFtZTogJ01lc2FiaSBSaWRnZSBPcmUgQ28uJyxcbiAgICAgICAgc2hvcnRMYWJlbDogJ01FU0FCSSBPUkUgTUlORVMnLFxuICAgICAgICByb2xlOiAnVXBzdHJlYW0gUmF3IElyb24gTWluZXMnLFxuICAgICAgICBraW5kOiAndmVydGljYWwnLFxuICAgICAgICBsaW5rQmFkZ2U6ICdWRVJUSUNBTDogTUlORVMnLFxuICAgICAgICBzcHJpdGVLZXk6ICdldmlkZW5jZV9sZWRnZXInLFxuICAgICAgICBueDogMC4xOSxcbiAgICAgICAgbnk6IDAuNTYsXG4gICAgICAgIHRpbHREZWc6IC0zLjIsXG4gICAgICAgIHNoYXJlQ29udHJpYnV0aW9uOiAyMCxcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnU3RvY2sgTGVkZ2VyIHAuIDE0OiA5NCUgb2Ygdm90aW5nIHNoYXJlcyBoZWxkIGJ5IEtleXN0b25lIFRydXN0ZWVzLiBSZWZ1c2VzIHRvIHNlbGwgcmF3IGhlbWF0aXRlIG9yZSB0byBpbmRlcGVuZGVudCBmb3VuZHJpZXMuJyxcbiAgICAgICAgb3duZXJzaGlwQ2x1ZTpcbiAgICAgICAgICAnVkVSVElDQUwgSU5URUdSQVRJT04gXHUyMDE0IE93bmluZyByYXcgbWF0ZXJpYWwgbWluZXMgc3RhcnZlcyByaXZhbCBzdGVlbG1ha2VycyBvZiBpcm9uIG9yZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhbGxlZ2hlbnlfcmFpbCcsXG4gICAgICAgIG5hbWU6ICdBbGxlZ2hlbnkgRnJlaWdodCBMaW5lcycsXG4gICAgICAgIHNob3J0TGFiZWw6ICdBTExFR0hFTlkgUkFJTCcsXG4gICAgICAgIHJvbGU6ICdNaWRzdHJlYW0gUmFpbCBUcmFuc3BvcnQnLFxuICAgICAgICBraW5kOiAndmVydGljYWwnLFxuICAgICAgICBsaW5rQmFkZ2U6ICdWRVJUSUNBTDogUkFJTFMnLFxuICAgICAgICBzcHJpdGVLZXk6ICdldmlkZW5jZV9zdGVlbCcsXG4gICAgICAgIG54OiAwLjUsXG4gICAgICAgIG55OiAwLjc4LFxuICAgICAgICB0aWx0RGVnOiAyLjEsXG4gICAgICAgIHNoYXJlQ29udHJpYnV0aW9uOiAyMixcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnU2hpcHBpbmcgTWFuaWZlc3QgIzg4OiBTZWNyZXQgNDUlIGZyZWlnaHQgcmViYXRlcyBncmFudGVkIHNvbGVseSB0byBLZXlzdG9uZSBtaWxsczsgaW5kZXBlbmRlbnQgYnVpbGRlcnMgY2hhcmdlZCB0cmlwbGUgcmF0ZXMuJyxcbiAgICAgICAgb3duZXJzaGlwQ2x1ZTpcbiAgICAgICAgICAnVkVSVElDQUwgSU5URUdSQVRJT04gXHUyMDE0IENvbnRyb2xsaW5nIGZyZWlnaHQgcmFpbHJvYWRzIHNxdWVlemVzIGNvbXBldGl0b3JzIG9uIHNoaXBwaW5nIGNvc3RzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NydWNpYmxlX21pbGxzJyxcbiAgICAgICAgbmFtZTogJ0NydWNpYmxlIEZvdW5kcnkgV29ya3MnLFxuICAgICAgICBzaG9ydExhYmVsOiAnQ1JVQ0lCTEUgTUlMTFMnLFxuICAgICAgICByb2xlOiAnRG93bnN0cmVhbSBCZXNzZW1lciBTdGVlbCBNaWxscycsXG4gICAgICAgIGtpbmQ6ICd2ZXJ0aWNhbCcsXG4gICAgICAgIGxpbmtCYWRnZTogJ1ZFUlRJQ0FMOiBNSUxMUycsXG4gICAgICAgIHNwcml0ZUtleTogJ2V2aWRlbmNlX3N0ZWVsJyxcbiAgICAgICAgbng6IDAuODEsXG4gICAgICAgIG55OiAwLjU2LFxuICAgICAgICB0aWx0RGVnOiAzLjQsXG4gICAgICAgIHNoYXJlQ29udHJpYnV0aW9uOiAyMSxcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnQm9hcmQgTWludXRlczogQ3J1Y2libGUgb3BlcmF0ZXMgYXMgS2V5c3RvbmVcdTIwMTlzIGV4Y2x1c2l2ZSBmaW5pc2hpbmcgbWlsbCwgc2V0dGluZyBjaXR5LXdpZGUgZ2lyZGVyIHByaWNlcyB3aXRoIHplcm8gb3V0c2lkZSBiaWRkZXJzLicsXG4gICAgICAgIG93bmVyc2hpcENsdWU6XG4gICAgICAgICAgJ1ZFUlRJQ0FMIElOVEVHUkFUSU9OIFx1MjAxNCBDYXB0aXZlIHN0ZWVsIG1pbGxzIGNvbXBsZXRlIHRoZSBtaW5lLXRvLW1hcmtldCBjaG9rZSBob2xkLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2hhcmJvcl9ndWlsZCcsXG4gICAgICAgIG5hbWU6ICdIYXJib3IgSGFyZHdhcmUgR3VpbGQnLFxuICAgICAgICBzaG9ydExhYmVsOiAnSEFSQk9SIEdVSUxEJyxcbiAgICAgICAgcm9sZTogJ0luZGVwZW5kZW50IExvY2FsIFRvb2xtYWtlcnMnLFxuICAgICAgICBraW5kOiAnZGVjb3knLFxuICAgICAgICBsaW5rQmFkZ2U6ICdJTkRFUEVOREVOVCcsXG4gICAgICAgIHNwcml0ZUtleTogJ2V2aWRlbmNlX2xlZGdlcicsXG4gICAgICAgIG54OiAwLjgzLFxuICAgICAgICBueTogMC4yNCxcbiAgICAgICAgdGlsdERlZzogLTIuNixcbiAgICAgICAgc2hhcmVDb250cmlidXRpb246IDAsXG4gICAgICAgIGxlZGdlckV4Y2VycHQ6XG4gICAgICAgICAgJ1N3b3JuIEFmZmlkYXZpdDogTG9jYWxseSBvd25lZCBjb29wZXJhdGl2ZSBzdHJ1Z2dsaW5nIHRvIGJ1eSBzdGVlbCBiZWFtcyBhdCBpbmZsYXRlZCBLZXlzdG9uZSByYXRlcy4gWmVybyBLZXlzdG9uZSB0cnVzdGVlcyBvbiBib2FyZC4nLFxuICAgICAgICBvd25lcnNoaXBDbHVlOlxuICAgICAgICAgICdERUNPWSBcdTIwMTQgSW5kZXBlbmRlbnQgdmljdGltIG9mIHRoZSB0cnVzdCEgRG8gTk9UIGxpbmsgdGhpcyBjYXJkIHRvIEtleXN0b25lIFRydXN0LicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgcHJpY2VBdWRpdDoge1xuICAgICAgZ29vZE5hbWU6ICdTdHJ1Y3R1cmFsIFN0ZWVsIEJlYW1zIChwZXIgdG9uKScsXG4gICAgICBjb21wZXRpdGl2ZVByaWNlTGFiZWw6ICckMjQuMDAnLFxuICAgICAgbW9ub3BvbHlQcmljZUxhYmVsOiAnJDQ2LjAwJyxcbiAgICAgIGNvbXBldGl0aXZlQmFyUGN0OiA0OCxcbiAgICAgIG1vbm9wb2x5QmFyUGN0OiA5MixcbiAgICAgIHF1ZXN0aW9uOiAnVmVyaWZ5IHRoZSBtb25vcG9seSBwcmljZS1maXhpbmcgaW1wYWN0IG9uIGNpdHkgYnVpbGRlcnM6JyxcbiAgICAgIG9wdGlvbnM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnb3B0X2NvcnJlY3QnLFxuICAgICAgICAgIGxhYmVsOiAnOTIlIG1vbm9wb2x5IG1hcmt1cCAoJDIyL3RvbiBvdmVyY2hhcmdlKSB2aWEgY2FwdGl2ZSBtaW5lcyAmIHJhaWwgcmViYXRlcycsXG4gICAgICAgICAgY29ycmVjdDogdHJ1ZSxcbiAgICAgICAgICBmZWVkYmFjazogJ1ZlcmlmaWVkISBWZXJ0aWNhbCBpbnRlZ3JhdGlvbiBsZXQgS2V5c3RvbmUgbmVhcmx5IGRvdWJsZSBzdGVlbCBwcmljZXMuJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnb3B0X3dyb25nMScsXG4gICAgICAgICAgbGFiZWw6ICcxMCUgc2Vhc29uYWwgZnJlaWdodCBhZGp1c3RtZW50IGNhdXNlZCBieSB3aW50ZXIgc25vd3N0b3JtcycsXG4gICAgICAgICAgY29ycmVjdDogZmFsc2UsXG4gICAgICAgICAgZmVlZGJhY2s6ICdDaGVjayB0aGUgbGVkZ2VyIGJhcnMgYWdhaW5cdTIwMTQkNDYgdnMuICQyNCBpcyBmYXIgYWJvdmUgMTAlLicsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ29wdF93cm9uZzInLFxuICAgICAgICAgIGxhYmVsOiAnQ29tcGV0aXRpdmUgcHJpY2UgZHJvcCByZXN1bHRpbmcgZnJvbSBvcGVuIHJhaWxyb2FkIGJpZGRpbmcnLFxuICAgICAgICAgIGNvcnJlY3Q6IGZhbHNlLFxuICAgICAgICAgIGZlZWRiYWNrOiAnVGhlIG1vbm9wb2x5IHByaWNlIGlzIGhpZ2hlciB0aGFuIHRoZSBjb21wZXRpdGl2ZSByYXRlLCBub3QgbG93ZXIhJyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICBsaWJlbDoge1xuICAgICAgdGl0bGU6ICdLZXlzdG9uZSBDb3Vuc2VsIEZpbGVzIExpYmVsIEluanVuY3Rpb24hJyxcbiAgICAgIGNsYWltOlxuICAgICAgICAnXCJUaGUgRGFpbHkgU2VudGluZWwgZmFsc2VseSBjbGFpbXMgQWxsZWdoZW55IEZyZWlnaHQgTGluZXMgZmF2b3JzIEtleXN0b25lIFRydXN0ISBPdXIgcmFpbHJvYWQgc2VydmVzIGFsbCBzaGlwcGVycyBlcXVhbGx5LlwiJyxcbiAgICAgIHRpbWVMaW1pdFNlYzogMTgsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2xpYl9vaycsXG4gICAgICAgICAgbGFiZWw6ICdTdWJtaXQgTWFuaWZlc3QgIzg4OiBTZWNyZXQgNDUlIGZyZWlnaHQgcmViYXRlcyBleGNsdXNpdmVseSB0byBLZXlzdG9uZSBtaWxscycsXG4gICAgICAgICAgY29ycmVjdDogdHJ1ZSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbGliX2JhZDEnLFxuICAgICAgICAgIGxhYmVsOiAnQ2l0ZSBIYXJib3IgSGFyZHdhcmUgR3VpbGQgYXMgYSBzZWNyZXQgS2V5c3RvbmUgc3RlZWwgcmVmaW5lcnknLFxuICAgICAgICAgIGNvcnJlY3Q6IGZhbHNlLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdsaWJfYmFkMicsXG4gICAgICAgICAgbGFiZWw6ICdSZXRyYWN0IHRoZSByYWlscm9hZCBhY2N1c2F0aW9uIGFuZCBwdWJsaXNoIGFuIGFwb2xvZ3knLFxuICAgICAgICAgIGNvcnJlY3Q6IGZhbHNlLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHByZXNzU2Fib3RhZ2VUaW1lU2VjOiAxNSxcbiAgICB1bmxvY2tlZEFjdDogJ1NIRVJNQU4gQU5USVRSVVNUIEFDVCAoMTg5MCkgRU5GT1JDRUQnLFxuICAgIGhlYWRsaW5lOiAnS0VZU1RPTkUgSVJPTiAmIFJBSUwgVFJVU1QgQlJPS0VOIFVQIScsXG4gICAgbmV3c3BhcGVyU3VtbWFyeTpcbiAgICAgICdGZWRlcmFsIHByb3NlY3V0b3JzIGludm9rZWQgdGhlIFNoZXJtYW4gQW50aXRydXN0IEFjdCB0aGlzIG1vcm5pbmcgYWZ0ZXIgVGhlIERhaWx5IFNlbnRpbmVsIGV4cG9zZWQgS2V5c3RvbmVcdTIwMTlzIHZlcnRpY2FsIHN0cmFuZ2xlaG9sZCBvdmVyIGlyb24gbWluZXMsIGZyZWlnaHQgcmFpbHMsIGFuZCBzdGVlbCBtaWxscy4gU2VjcmV0IGZyZWlnaHQgcmViYXRlcyBoYXZlIGJlZW4gb3V0bGF3ZWQsIHJlc3RvcmluZyBjb21wZXRpdGl2ZSBzdGVlbCBwcmljaW5nIGZvciBpbmRlcGVuZGVudCBidWlsZGVycyBhY3Jvc3MgdGhlIG5hdGlvbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXNlX2hvcml6b250YWxfb2lsJyxcbiAgICBpbmRleDogMSxcbiAgICBzaG9ydFRpdGxlOiAnSG9yaXpvbnRhbCBUcnVzdCcsXG4gICAgdHJ1c3ROYW1lOiAnQXBleCBSZWZpbmluZyBTeW5kaWNhdGUnLFxuICAgIGNhdGVnb3J5TGFiZWw6ICdPSUwgJiBLRVJPU0VORSBUUlVTVCcsXG4gICAgYmFzZVNoYXJlUGN0OiAyMCxcbiAgICBtb25vcG9seVRocmVzaG9sZFBjdDogNzUsXG4gICAgbm9kZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhcGV4X3BhcmVudCcsXG4gICAgICAgIG5hbWU6ICdBcGV4IFJlZmluaW5nIFN5bmRpY2F0ZScsXG4gICAgICAgIHNob3J0TGFiZWw6ICdBUEVYIFNZTkRJQ0FURScsXG4gICAgICAgIHJvbGU6ICdQYXJlbnQgT2lsIFRydXN0IChDbGV2ZWxhbmQpJyxcbiAgICAgICAga2luZDogJ3BhcmVudCcsXG4gICAgICAgIGxpbmtCYWRnZTogJ1BBUkVOVCBUUlVTVCcsXG4gICAgICAgIHNwcml0ZUtleTogJ2V2aWRlbmNlX29pbCcsXG4gICAgICAgIG54OiAwLjUsXG4gICAgICAgIG55OiAwLjI0LFxuICAgICAgICB0aWx0RGVnOiAxLjQsXG4gICAgICAgIHNoYXJlQ29udHJpYnV0aW9uOiAwLFxuICAgICAgICBsZWRnZXJFeGNlcnB0OlxuICAgICAgICAgICdUcnVzdCBBZ3JlZW1lbnQgIzE5OiBVc2VzIGJsaW5kIGhvbGRpbmcgY2VydGlmaWNhdGVzIHRvIGFic29yYiByaXZhbCByZWZpbmVyaWVzIGF0IHRoZSBleGFjdCBzYW1lIHN0YWdlIG9mIGtlcm9zZW5lIHByb2R1Y3Rpb24uJyxcbiAgICAgICAgb3duZXJzaGlwQ2x1ZTpcbiAgICAgICAgICAnVEFSR0VUIE5PREUgXHUyMDE0IENvbm5lY3QgYWxsIDMgYWJzb3JiZWQgcml2YWwgcmVmaW5lcmllcyB0byBBcGV4IFN5bmRpY2F0ZSB3aXRoIHJlZCB5YXJuLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NyZXNjZW50X29pbCcsXG4gICAgICAgIG5hbWU6ICdDcmVzY2VudCBMYW1wIE9pbCBDby4nLFxuICAgICAgICBzaG9ydExhYmVsOiAnQ1JFU0NFTlQgT0lMJyxcbiAgICAgICAgcm9sZTogJ0FjcXVpcmVkIENvbXBldGl0b3IgUmVmaW5lcnknLFxuICAgICAgICBraW5kOiAnaG9yaXpvbnRhbCcsXG4gICAgICAgIGxpbmtCYWRnZTogJ0hPUklaT05UQUw6IFJJVkFMJyxcbiAgICAgICAgc3ByaXRlS2V5OiAnZXZpZGVuY2Vfb2lsJyxcbiAgICAgICAgbng6IDAuMTksXG4gICAgICAgIG55OiAwLjU4LFxuICAgICAgICB0aWx0RGVnOiAtMi44LFxuICAgICAgICBzaGFyZUNvbnRyaWJ1dGlvbjogMjIsXG4gICAgICAgIGxlZGdlckV4Y2VycHQ6XG4gICAgICAgICAgJ0J1eW91dCBEZWVkOiBQdXJjaGFzZWQgYnkgQXBleCB2aWEgcHJlZGF0b3J5IHByaWNlIHdhcnMsIHRoZW4ga2VwdCBvcGVyYXRpbmcgdW5kZXIgaXRzIG9sZCBuYW1lIHRvIGRpc2d1aXNlIG1hcmtldCBjb25jZW50cmF0aW9uLicsXG4gICAgICAgIG93bmVyc2hpcENsdWU6XG4gICAgICAgICAgJ0hPUklaT05UQUwgSU5URUdSQVRJT04gXHUyMDE0IEJ1eWluZyBvdXQgZGlyZWN0IGNvbXBldGl0b3JzIGVsaW1pbmF0ZXMgY29uc3VtZXIgY2hvaWNlLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21vbmFyY2hfa2Vyb3NlbmUnLFxuICAgICAgICBuYW1lOiAnTW9uYXJjaCBLZXJvc2VuZSBXb3JrcycsXG4gICAgICAgIHNob3J0TGFiZWw6ICdNT05BUkNIIFdPUktTJyxcbiAgICAgICAgcm9sZTogJ1NlY3JldCBTaGVsbCBSZWZpbmVyeScsXG4gICAgICAgIGtpbmQ6ICdob3Jpem9udGFsJyxcbiAgICAgICAgbGlua0JhZGdlOiAnSE9SSVpPTlRBTDogU0hFTEwnLFxuICAgICAgICBzcHJpdGVLZXk6ICdldmlkZW5jZV9sZWRnZXInLFxuICAgICAgICBueDogMC41LFxuICAgICAgICBueTogMC43OCxcbiAgICAgICAgdGlsdERlZzogLTEuOSxcbiAgICAgICAgc2hhcmVDb250cmlidXRpb246IDIxLFxuICAgICAgICBsZWRnZXJFeGNlcnB0OlxuICAgICAgICAgICdEaXZpZGVuZCBTdHViICMzMDI6IEFsbCBxdWFydGVybHkgcHJvZml0cyB3aXJlIGRpcmVjdGx5IGludG8gQXBleCBTeW5kaWNhdGVcdTIwMTlzIHZhdWx0OyBpZGVudGljYWwgcHJpY2Ugc2hlZXRzIGlzc3VlZCBldmVyeSBNb25kYXkuJyxcbiAgICAgICAgb3duZXJzaGlwQ2x1ZTpcbiAgICAgICAgICAnSE9SSVpPTlRBTCBJTlRFR1JBVElPTiBcdTIwMTQgQSBwaGFudG9tIGNvbXBldGl0b3Igc2VjcmV0bHkgY29vcmRpbmF0aW5nIG1vbm9wb2x5IHByaWNpbmcuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncmVkc3Rhcl9iYXJyZWwnLFxuICAgICAgICBuYW1lOiAnUmVkIFN0YXIgUmVmaW5pbmcgJiBDby4nLFxuICAgICAgICBzaG9ydExhYmVsOiAnUkVEIFNUQVIgT0lMJyxcbiAgICAgICAgcm9sZTogJ0Fic29yYmVkIFJlZ2lvbmFsIFJlZmluZXInLFxuICAgICAgICBraW5kOiAnaG9yaXpvbnRhbCcsXG4gICAgICAgIGxpbmtCYWRnZTogJ0hPUklaT05UQUw6IENBUlRFTCcsXG4gICAgICAgIHNwcml0ZUtleTogJ2V2aWRlbmNlX29pbCcsXG4gICAgICAgIG54OiAwLjgxLFxuICAgICAgICBueTogMC41OCxcbiAgICAgICAgdGlsdERlZzogMi45LFxuICAgICAgICBzaGFyZUNvbnRyaWJ1dGlvbjogMjIsXG4gICAgICAgIGxlZGdlckV4Y2VycHQ6XG4gICAgICAgICAgJ1RlbGVncmFtIEludGVyY2VwdDogXCJDdXQgb3V0cHV0IDMwJSBhY3Jvc3MgUmVkIFN0YXIgdGFua3MgdW50aWwgd2ludGVyIGxhbXAtb2lsIHJhdGVzIGhpdCAyOCBjZW50cyBwZXIgZ2FsbG9uLiBcdTIwMTRBcGV4IEJvYXJkXCInLFxuICAgICAgICBvd25lcnNoaXBDbHVlOlxuICAgICAgICAgICdIT1JJWk9OVEFMIElOVEVHUkFUSU9OIFx1MjAxNCBDb29yZGluYXRlZCBwcm9kdWN0aW9uIGN1dHMgYXJ0aWZpY2lhbGx5IHNwaWtlIGhvdXNlaG9sZCBmdWVsIHByaWNlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjaXZpY19nYXNsaWdodCcsXG4gICAgICAgIG5hbWU6ICdDaXZpYyBHYXNsaWdodCBDby1vcCcsXG4gICAgICAgIHNob3J0TGFiZWw6ICdDSVZJQyBHQVNMSUdIVCcsXG4gICAgICAgIHJvbGU6ICdNdW5pY2lwYWwgQ29hbC1HYXMgVXRpbGl0eScsXG4gICAgICAgIGtpbmQ6ICdkZWNveScsXG4gICAgICAgIGxpbmtCYWRnZTogJ0lOREVQRU5ERU5UJyxcbiAgICAgICAgc3ByaXRlS2V5OiAnZXZpZGVuY2VfbGVkZ2VyJyxcbiAgICAgICAgbng6IDAuMTcsXG4gICAgICAgIG55OiAwLjI0LFxuICAgICAgICB0aWx0RGVnOiAyLjQsXG4gICAgICAgIHNoYXJlQ29udHJpYnV0aW9uOiAwLFxuICAgICAgICBsZWRnZXJFeGNlcnB0OlxuICAgICAgICAgICdDaXR5IENoYXJ0ZXIgQXVkaXQ6IFB1YmxpY2x5IGNoYXJ0ZXJlZCBzdHJlZXQtbGFtcCB1dGlsaXR5IG93bmVkIGJ5IG11bmljaXBhbCB0YXhwYXllcnM7IG5vIGZpbmFuY2lhbCB0aWVzIHRvIEFwZXggb2lsIHJlZmluZXJpZXMuJyxcbiAgICAgICAgb3duZXJzaGlwQ2x1ZTpcbiAgICAgICAgICAnREVDT1kgXHUyMDE0IEluZGVwZW5kZW50IG11bmljaXBhbCB1dGlsaXR5ISBEbyBOT1QgbGluayB0aGlzIGNhcmQgdG8gQXBleCBTeW5kaWNhdGUuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBwcmljZUF1ZGl0OiB7XG4gICAgICBnb29kTmFtZTogJ0hvdXNlaG9sZCBMYW1wIEtlcm9zZW5lIChwZXIgZ2FsbG9uKScsXG4gICAgICBjb21wZXRpdGl2ZVByaWNlTGFiZWw6ICckMC4xMScsXG4gICAgICBtb25vcG9seVByaWNlTGFiZWw6ICckMC4yOCcsXG4gICAgICBjb21wZXRpdGl2ZUJhclBjdDogMzcsXG4gICAgICBtb25vcG9seUJhclBjdDogOTMsXG4gICAgICBxdWVzdGlvbjogJ0NlcnRpZnkgaG93IEFwZXhcdTIwMTlzIGhvcml6b250YWwgdHJ1c3QgaW5mbGF0ZWQga2Vyb3NlbmUgcHJpY2VzOicsXG4gICAgICBvcHRpb25zOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ29wdF93cm9uZzEnLFxuICAgICAgICAgIGxhYmVsOiAnTG93ZXJlZCBrZXJvc2VuZSBwcmljZXMgYnkgNDAlIHRocm91Z2ggcml2YWwgcmVmaW5lcnkgY29tcGV0aXRpb24nLFxuICAgICAgICAgIGNvcnJlY3Q6IGZhbHNlLFxuICAgICAgICAgIGZlZWRiYWNrOiAnTG9vayBjbG9zZWx5OiBtb25vcG9seSBwcmljZXMganVtcGVkIGZyb20gJDAuMTEgdG8gJDAuMjggcGVyIGdhbGxvbi4nLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdvcHRfY29ycmVjdCcsXG4gICAgICAgICAgbGFiZWw6ICcxNTUlIHByaWNlIHN1cmdlICgkMC4xNy9nYWwgbWFya3VwKSBhZnRlciBhYnNvcmJpbmcgcml2YWwgcmVmaW5lcmllcyAmIGN1dHRpbmcgc3VwcGx5JyxcbiAgICAgICAgICBjb3JyZWN0OiB0cnVlLFxuICAgICAgICAgIGZlZWRiYWNrOiAnQ2VydGlmaWVkISBFbGltaW5hdGluZyByaXZhbCByZWZpbmVyaWVzIGxldCBBcGV4IGRpY3RhdGUgaG91c2Vob2xkIGZ1ZWwgcHJpY2VzLicsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ29wdF93cm9uZzInLFxuICAgICAgICAgIGxhYmVsOiAnTm8gbWVhc3VyYWJsZSBkaWZmZXJlbmNlIGJldHdlZW4gY29tcGV0aXRpdmUgYW5kIHN5bmRpY2F0ZSByYXRlcycsXG4gICAgICAgICAgY29ycmVjdDogZmFsc2UsXG4gICAgICAgICAgZmVlZGJhY2s6ICdUaGUgcmVkIG1vbm9wb2x5IGJhciBpcyBtb3JlIHRoYW4gZG91YmxlIHRoZSBjb21wZXRpdGl2ZSBwcmljZSEnLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIGxpYmVsOiB7XG4gICAgICB0aXRsZTogJ0FwZXggU3luZGljYXRlIFNlcnZlcyBFbWVyZ2VuY3kgTGliZWwgU3VpdCEnLFxuICAgICAgY2xhaW06XG4gICAgICAgICdcIk1vbmFyY2ggS2Vyb3NlbmUgV29ya3MgaXMgYW4gaW5kZXBlbmRlbnQgcml2YWwhIFRoZSBTZW50aW5lbCBmYWJyaWNhdGVkIGFueSBsaW5rIGJldHdlZW4gTW9uYXJjaCBhbmQgQXBleCBTeW5kaWNhdGUuXCInLFxuICAgICAgdGltZUxpbWl0U2VjOiAxNyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbGliX2JhZDEnLFxuICAgICAgICAgIGxhYmVsOiAnQ2xhaW0gQ2l2aWMgR2FzbGlnaHQgQ28tb3Agc2VjcmV0bHkgb3ducyBBcGV4IFN5bmRpY2F0ZScsXG4gICAgICAgICAgY29ycmVjdDogZmFsc2UsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2xpYl9vaycsXG4gICAgICAgICAgbGFiZWw6ICdQcmVzZW50IERpdmlkZW5kIFN0dWIgIzMwMiBzaG93aW5nIE1vbmFyY2ggcHJvZml0cyB3aXJpbmcgc3RyYWlnaHQgdG8gQXBleCB2YXVsdHMnLFxuICAgICAgICAgIGNvcnJlY3Q6IHRydWUsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2xpYl9iYWQyJyxcbiAgICAgICAgICBsYWJlbDogJ0FkbWl0IHRoZSBsZWRnZXIgd2FzIHVudmVyaWZpZWQgcnVtb3IgYW5kIHNldHRsZSBvdXQgb2YgY291cnQnLFxuICAgICAgICAgIGNvcnJlY3Q6IGZhbHNlLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHByZXNzU2Fib3RhZ2VUaW1lU2VjOiAxNCxcbiAgICB1bmxvY2tlZEFjdDogJ0NMQVlUT04gQU5USVRSVVNUIEFDVCAoMTkxNCkgRU5BQ1RFRCcsXG4gICAgaGVhZGxpbmU6ICdBUEVYIE9JTCBTSEVMTCBFTVBJUkUgRElTU09MVkVEIScsXG4gICAgbmV3c3BhcGVyU3VtbWFyeTpcbiAgICAgICdDb25ncmVzcyBjbG9zZWQgdGhlIGhvbGRpbmctY29tcGFueSBsb29waG9sZSBieSBzdHJlbmd0aGVuaW5nIGZlZGVyYWwgYW50aXRydXN0IGxhdyBhZnRlciBUaGUgRGFpbHkgU2VudGluZWwgdW5tYXNrZWQgQXBleCBTeW5kaWNhdGVcdTIwMTlzIHBoYW50b20gcmVmaW5lcmllcy4gSW50ZXJsb2NraW5nIGRpcmVjdG9yYXRlcyBhbmQgc2VjcmV0IGhvcml6b250YWwgYnV5b3V0cyBhcmUgbm93IGJhbm5lZCwgc2xhc2hpbmcgd2ludGVyIGtlcm9zZW5lIGJpbGxzIGZvciB3b3JraW5nIGZhbWlsaWVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Nhc2VfbGFib3JfdGV4dGlsZScsXG4gICAgaW5kZXg6IDIsXG4gICAgc2hvcnRUaXRsZTogJ0xhYm9yICYgU2FmZXR5IENvbWJpbmUnLFxuICAgIHRydXN0TmFtZTogJ0NvbnRpbmVudGFsIFRleHRpbGUgQ29tYmluZScsXG4gICAgY2F0ZWdvcnlMYWJlbDogJ1NXRUFUU0hPUCAmIFBSSUNFIENBUlRFTCcsXG4gICAgYmFzZVNoYXJlUGN0OiAxOCxcbiAgICBtb25vcG9seVRocmVzaG9sZFBjdDogNzUsXG4gICAgbm9kZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb250aW5lbnRhbF9wYXJlbnQnLFxuICAgICAgICBuYW1lOiAnQ29udGluZW50YWwgVGV4dGlsZSBDb21iaW5lJyxcbiAgICAgICAgc2hvcnRMYWJlbDogJ0NPTlRJTkVOVEFMIENPTUJJTkUnLFxuICAgICAgICByb2xlOiAnUGFyZW50IEdhcm1lbnQgU3luZGljYXRlIChOZXcgWW9yayknLFxuICAgICAgICBraW5kOiAncGFyZW50JyxcbiAgICAgICAgbGlua0JhZGdlOiAnUEFSRU5UIFRSVVNUJyxcbiAgICAgICAgc3ByaXRlS2V5OiAnZXZpZGVuY2VfdGV4dGlsZScsXG4gICAgICAgIG54OiAwLjUsXG4gICAgICAgIG55OiAwLjI0LFxuICAgICAgICB0aWx0RGVnOiAtMS4yLFxuICAgICAgICBzaGFyZUNvbnRyaWJ1dGlvbjogMCxcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnU3luZGljYXRlIENoYXJ0ZXI6IEZpeGVzIHdob2xlc2FsZSB3b29sICYgY290dG9uIGNvYXQgcHJpY2VzIHdoaWxlIGJsYWNrbGlzdGluZyB1bmlvbiBvcmdhbml6ZXJzIGFjcm9zcyBpdHMgdGVuZW1lbnQgZmFjdG9yaWVzLicsXG4gICAgICAgIG93bmVyc2hpcENsdWU6XG4gICAgICAgICAgJ1RBUkdFVCBOT0RFIFx1MjAxNCBDb25uZWN0IGFsbCAzIGFidXNpdmUgbWlsbHMgJiBjYXJ0ZWwgYnJva2VycyB0byBDb250aW5lbnRhbCBDb21iaW5lIHdpdGggcmVkIHlhcm4uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbG9vbXdvcmtzX21pbGw0JyxcbiAgICAgICAgbmFtZTogJ0xvb213b3JrcyBNaWxsICM0JyxcbiAgICAgICAgc2hvcnRMYWJlbDogJ0xPT01XT1JLUyBNSUxMICM0JyxcbiAgICAgICAgcm9sZTogJ0xvY2tlZC1FeGl0IFdlYXZpbmcgRmFjdG9yeScsXG4gICAgICAgIGtpbmQ6ICdzYWZldHknLFxuICAgICAgICBsaW5rQmFkZ2U6ICdTQUZFVFk6IExPQ0tFRCBFWElUUycsXG4gICAgICAgIHNwcml0ZUtleTogJ2V2aWRlbmNlX3RleHRpbGUnLFxuICAgICAgICBueDogMC4xOSxcbiAgICAgICAgbnk6IDAuNTgsXG4gICAgICAgIHRpbHREZWc6IC0yLjQsXG4gICAgICAgIHNoYXJlQ29udHJpYnV0aW9uOiAyMixcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnSW5zcGVjdG9yIFBob3RvICYgTWVtbzogRm9yZW1lbiBwYWRsb2NrIHN0YWlyd2VsbCBkb29ycyBkdXJpbmcgMTQtaG91ciBzaGlmdHMgdG8gc3RvcCB1bmFwcHJvdmVkIGJyZWFrcywgdHJhcHBpbmcgMzAwIHdvcmtlcnMgb24gdGhlIDZ0aCBmbG9vci4nLFxuICAgICAgICBvd25lcnNoaXBDbHVlOlxuICAgICAgICAgICdXT1JLUExBQ0UgU0FGRVRZIEFCVVNFIFx1MjAxNCBEb2N1bWVudGVkIGZpcmUtdHJhcCB2aW9sYXRpb24gb3JkZXJlZCBieSBDb250aW5lbnRhbCBtYW5hZ2Vycy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtZXJjZXJfYW5uZXgnLFxuICAgICAgICBuYW1lOiAnTWVyY2VyIFN0LiBHYXJtZW50IEFubmV4JyxcbiAgICAgICAgc2hvcnRMYWJlbDogJ01FUkNFUiBBTk5FWCcsXG4gICAgICAgIHJvbGU6ICdVbnJlZ3VsYXRlZCBPdmVydGltZSAmIENoaWxkIFBheXJvbGwnLFxuICAgICAgICBraW5kOiAnc2FmZXR5JyxcbiAgICAgICAgbGlua0JhZGdlOiAnTEFCT1I6IE9WRVJXT1JLJyxcbiAgICAgICAgc3ByaXRlS2V5OiAnZXZpZGVuY2VfbGVkZ2VyJyxcbiAgICAgICAgbng6IDAuNSxcbiAgICAgICAgbnk6IDAuNzgsXG4gICAgICAgIHRpbHREZWc6IDEuOCxcbiAgICAgICAgc2hhcmVDb250cmlidXRpb246IDIxLFxuICAgICAgICBsZWRnZXJFeGNlcnB0OlxuICAgICAgICAgICdQYXlyb2xsIEJvb2sgIzc6IEVtcGxveXMgY2hpbGRyZW4gdW5kZXIgMTIgZm9yIDY4LWhvdXIgd2Vla3MgYXQgcGVubmllcyBhbiBob3VyOyBmaW5lcyB3b3JrZXJzIGZvciBuZWVkbGUgYnJlYWtzIHRvIGJvb3N0IENvbWJpbmUgbWFyZ2lucy4nLFxuICAgICAgICBvd25lcnNoaXBDbHVlOlxuICAgICAgICAgICdMQUJPUiBFWFBMT0lUQVRJT04gXHUyMDE0IFNlY3JldCBkb3VibGUtcGF5cm9sbCBwcm92ZXMgQ29udGluZW50YWwgcHJvZml0cyBmcm9tIGNoaWxkIGxhYm9yLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2F0bGFudGljX2Jyb2tlcmFnZScsXG4gICAgICAgIG5hbWU6ICdBdGxhbnRpYyBDb3R0b24gQnJva2VyYWdlJyxcbiAgICAgICAgc2hvcnRMYWJlbDogJ0FUTEFOVElDIEJST0tFUkFHRScsXG4gICAgICAgIHJvbGU6ICdQcmljZS1GaXhpbmcgV2hvbGVzYWxlIENhcnRlbCcsXG4gICAgICAgIGtpbmQ6ICdob3Jpem9udGFsJyxcbiAgICAgICAgbGlua0JhZGdlOiAnQ0FSVEVMOiBQUklDRS1GSVgnLFxuICAgICAgICBzcHJpdGVLZXk6ICdldmlkZW5jZV90ZXh0aWxlJyxcbiAgICAgICAgbng6IDAuODEsXG4gICAgICAgIG55OiAwLjU4LFxuICAgICAgICB0aWx0RGVnOiAzLjEsXG4gICAgICAgIHNoYXJlQ29udHJpYnV0aW9uOiAyMSxcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnUHJpY2UtRmxvb3IgUGFjdDogQ29vcmRpbmF0ZXMgd2l0aCBDb250aW5lbnRhbCBDb21iaW5lIHRvIGxvY2sgd2ludGVyIGNvYXQgd2hvbGVzYWxlIHByaWNlcyA3MCUgYWJvdmUgZmFpci13YWdlIHVuaW9uIHNob3BzLicsXG4gICAgICAgIG93bmVyc2hpcENsdWU6XG4gICAgICAgICAgJ1BSSUNFLUZJWElORyBDQVJURUwgXHUyMDE0IEtlZXBzIHJldGFpbCBwcmljZXMgaGlnaCBldmVuIHdoaWxlIHNsYXNoaW5nIHdvcmtlciB3YWdlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3b3JrZXJzX211dHVhbCcsXG4gICAgICAgIG5hbWU6ICdHYXJtZW50IFdvcmtlcnMgTXV0dWFsIEFpZCcsXG4gICAgICAgIHNob3J0TGFiZWw6ICdXT1JLRVJTIE1VVFVBTCBBSUQnLFxuICAgICAgICByb2xlOiAnSW5kZXBlbmRlbnQgVW5pb24gUmVsaWVmIEhhbGwnLFxuICAgICAgICBraW5kOiAnZGVjb3knLFxuICAgICAgICBsaW5rQmFkZ2U6ICdVTklPTiBBTExZJyxcbiAgICAgICAgc3ByaXRlS2V5OiAnZXZpZGVuY2VfbGVkZ2VyJyxcbiAgICAgICAgbng6IDAuODMsXG4gICAgICAgIG55OiAwLjI0LFxuICAgICAgICB0aWx0RGVnOiAtMi45LFxuICAgICAgICBzaGFyZUNvbnRyaWJ1dGlvbjogMCxcbiAgICAgICAgbGVkZ2VyRXhjZXJwdDpcbiAgICAgICAgICAnVW5pb24gTGVkZ2VyOiBXb3JrZXItZnVuZGVkIHJlbGllZiBzb2NpZXR5IG9yZ2FuaXppbmcgZm9yIDgtaG91ciBkYXlzLCB1bmxvY2tlZCBmaXJlIGVzY2FwZXMsIGFuZCBjb2xsZWN0aXZlIGJhcmdhaW5pbmcuJyxcbiAgICAgICAgb3duZXJzaGlwQ2x1ZTpcbiAgICAgICAgICAnREVDT1kgXHUyMDE0IEluZGVwZW5kZW50IGxhYm9yIHVuaW9uIGZpZ2h0aW5nIHRoZSBDb21iaW5lISBEbyBOT1QgbGluayBhcyBhIHRydXN0IHN1YnNpZGlhcnkuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBwcmljZUF1ZGl0OiB7XG4gICAgICBnb29kTmFtZTogJ1dpbnRlciBXb29sIE92ZXJjb2F0IChyZXRhaWwgcHJpY2UpJyxcbiAgICAgIGNvbXBldGl0aXZlUHJpY2VMYWJlbDogJyQ2LjUwJyxcbiAgICAgIG1vbm9wb2x5UHJpY2VMYWJlbDogJyQxMS4yMCcsXG4gICAgICBjb21wZXRpdGl2ZUJhclBjdDogNTIsXG4gICAgICBtb25vcG9seUJhclBjdDogOTAsXG4gICAgICBxdWVzdGlvbjogJ0NlcnRpZnkgdGhlIENvbWJpbmVcdTIwMTlzIGRvdWJsZSBzcXVlZXplIG9uIHdvcmtlcnMgJiBjb25zdW1lcnM6JyxcbiAgICAgIG9wdGlvbnM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnb3B0X3dyb25nMScsXG4gICAgICAgICAgbGFiZWw6ICdIaWdoZXIgY29hdCBwcmljZXMgd2VudCBkaXJlY3RseSBpbnRvIHdvcmtlciBzYWZldHkgdXBncmFkZXMgJiBzaG9ydGVyIGhvdXJzJyxcbiAgICAgICAgICBjb3JyZWN0OiBmYWxzZSxcbiAgICAgICAgICBmZWVkYmFjazogJ1RoZSBtaWxsIGxlZGdlcnMgc2hvdyBsb2NrZWQgZXhpdHMgYW5kIHNsYXNoZWQgd2FnZXNcdTIwMTRub3Qgc2FmZXR5IHVwZ3JhZGVzIScsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ29wdF93cm9uZzInLFxuICAgICAgICAgIGxhYmVsOiAnVW5pb24gcmVsaWVmIGhhbGxzIGZpeGVkIGNvYXQgcHJpY2VzIGFjcm9zcyB0aGUgQXRsYW50aWMgc2VhYm9hcmQnLFxuICAgICAgICAgIGNvcnJlY3Q6IGZhbHNlLFxuICAgICAgICAgIGZlZWRiYWNrOiAnQXRsYW50aWMgQ290dG9uIEJyb2tlcmFnZSAmIENvbnRpbmVudGFsIENvbWJpbmUgZml4ZWQgdGhlIHByaWNlcywgbm90IHRoZSB1bmlvbi4nLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdvcHRfY29ycmVjdCcsXG4gICAgICAgICAgbGFiZWw6ICc3MiUgcmV0YWlsIG1hcmt1cCAoJDQuNzAgb3ZlcmNoYXJnZSkgcGFpcmVkIHdpdGggNjgtaG91ciBzd2VhdHNob3Agc2hpZnRzICYgbG9ja2VkIGV4aXRzJyxcbiAgICAgICAgICBjb3JyZWN0OiB0cnVlLFxuICAgICAgICAgIGZlZWRiYWNrOiAnQ2VydGlmaWVkISBUaGUgQ29tYmluZSBleHBsb2l0ZWQgd29ya2VycyB3aGlsZSBnb3VnaW5nIGV2ZXJ5ZGF5IHNob3BwZXJzLicsXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gICAgbGliZWw6IHtcbiAgICAgIHRpdGxlOiAnQ29udGluZW50YWwgQ29tYmluZSBEZW1hbmRzIENvdXJ0IEdhZyBPcmRlciEnLFxuICAgICAgY2xhaW06XG4gICAgICAgICdcIkxvb213b3JrcyBNaWxsICM0IG1haW50YWlucyBleGVtcGxhcnkgc2FmZXR5IHN0YW5kYXJkcyEgVGhlIFNlbnRpbmVsXHUyMDE5cyBmaXJlLWhhemFyZCBwaG90b2dyYXBocyBhcmUgbWFsaWNpb3VzIGZpY3Rpb24uXCInLFxuICAgICAgdGltZUxpbWl0U2VjOiAxNixcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbGliX29rJyxcbiAgICAgICAgICBsYWJlbDogJ1B1Ymxpc2ggdGhlIEluc3BlY3RvciBQaG90byAmIEZvcmVtYW4gTWVtbyBvcmRlcmluZyBwYWRsb2NrZWQgNnRoLWZsb29yIGV4aXRzJyxcbiAgICAgICAgICBjb3JyZWN0OiB0cnVlLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdsaWJfYmFkMScsXG4gICAgICAgICAgbGFiZWw6ICdCbGFtZSBHYXJtZW50IFdvcmtlcnMgTXV0dWFsIEFpZCBmb3IgbG9ja2luZyB0aGUgZmFjdG9yeSBkb29ycycsXG4gICAgICAgICAgY29ycmVjdDogZmFsc2UsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2xpYl9iYWQyJyxcbiAgICAgICAgICBsYWJlbDogJ0Rlc3Ryb3kgdGhlIGhhbGZ0b25lIG5lZ2F0aXZlcyB0byBhdm9pZCBsZWdhbCBmZWVzJyxcbiAgICAgICAgICBjb3JyZWN0OiBmYWxzZSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICBwcmVzc1NhYm90YWdlVGltZVNlYzogMTMsXG4gICAgdW5sb2NrZWRBY3Q6ICdGRURFUkFMIFdPUktQTEFDRSBTQUZFVFkgJiBMQUJPUiBDT0RFUyBQQVNTRUQnLFxuICAgIGhlYWRsaW5lOiAnU1dFQVRTSE9QIENPTUJJTkUgRkFMTFMgXHUyMDE0IFNBRkVUWSBDT0RFUyBMQVchJyxcbiAgICBuZXdzcGFwZXJTdW1tYXJ5OlxuICAgICAgJ1B1YmxpYyBvdXRyYWdlIG92ZXIgVGhlIERhaWx5IFNlbnRpbmVsXHUyMDE5cyB0aHJlZS1wYXJ0IG11Y2tyYWtlciBpbnZlc3RpZ2F0aW9uIGZvcmNlZCBzd2VlcGluZyBmYWN0b3J5IHNhZmV0eSBpbnNwZWN0aW9ucywgdW5sb2NrZWQgZmlyZSBleGl0cywgY2hpbGQtbGFib3IgcmVzdHJpY3Rpb25zLCBhbmQgY29sbGVjdGl2ZS1iYXJnYWluaW5nIHByb3RlY3Rpb25zIGFsb25nc2lkZSBmZWRlcmFsIGFudGl0cnVzdCBlbmZvcmNlbWVudC4gVGhlIEdpbGRlZCBBZ2UgdHJ1c3RzIGhhdmUgbWV0IHRoZWlyIG1hdGNoIScsXG4gIH0sXG5dO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAncGFwZXJfcnVzdGxlJ1xuICB8ICdwaW5fY2xpY2snXG4gIHwgJ2JyYXNzX3RpY2snXG4gIHwgJ3N0YW1wX3RodWQnXG4gIHwgJ3ByZXNzX2NsYXR0ZXInXG4gIHwgJ2xpYmVsX2dhdmVsJ1xuICB8ICdnZWFyX2NsYW5rJ1xuICB8ICdlcnJvcl9idXp6J1xuICB8ICd2aWN0b3J5X2ZhbmZhcmUnO1xuXG5jb25zdCBBVURJT19NQU5JRkVTVDogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9uZXdzcm9vbV9ub2lyLm1wMycsXG4gIHBhcGVyX3J1c3RsZTogJ2Fzc2V0cy9hdWRpby9zZnhfcGFwZXJfcnVzdGxlLndhdicsXG4gIHBpbl9jbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfcGluX2NsaWNrLndhdicsXG4gIGJyYXNzX3RpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2JyYXNzX3RpY2sud2F2JyxcbiAgc3RhbXBfdGh1ZDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXBfdGh1ZC53YXYnLFxuICBwcmVzc19jbGF0dGVyOiAnYXNzZXRzL2F1ZGlvL3NmeF9wcmVzc19jbGF0dGVyLndhdicsXG4gIGxpYmVsX2dhdmVsOiAnYXNzZXRzL2F1ZGlvL3NmeF9saWJlbF9nYXZlbC53YXYnLFxuICBnZWFyX2NsYW5rOiAnYXNzZXRzL2F1ZGlvL3NmeF9nZWFyX2NsYW5rLndhdicsXG4gIGVycm9yX2J1eno6ICdhc3NldHMvYXVkaW8vc2Z4X2Vycm9yX2J1enoud2F2JyxcbiAgdmljdG9yeV9mYW5mYXJlOiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5X2ZhbmZhcmUud2F2Jyxcbn07XG5cbmV4cG9ydCBjbGFzcyBOZXdzcm9vbUF1ZGlvIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjMyLFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICd0cnVzdGJ1c3RlcnNfZGVza19tdXRlJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNTUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyB1bmxvY2tBbmRTdGFydCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoQVVESU9fTUFOSUZFU1QpO1xuICAgICAgfVxuICAgICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBIZWFkbGVzcyBvciByZXN0cmljdGVkIGF1ZGlvIGNvbnRleHRzIHNhZmVseSBuby1vcFxuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgcmF0ZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHtcbiAgICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC43NSxcbiAgICAgICAgcmF0ZTogb3B0cz8ucmF0ZSA/PyAxLFxuICAgICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA1LFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgcGxheWJhY2sgZXJyb3JzIGluIGhlYWRsZXNzIGJyb3dzZXJzXG4gICAgfVxuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDYXNlRGVmaW5pdGlvbiwgRXZpZGVuY2VOb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIENvcmtib2FyZENhbGxiYWNrcyB7XG4gIG9uU2VsZWN0Tm9kZTogKG5vZGU6IEV2aWRlbmNlTm9kZSkgPT4gdm9pZDtcbiAgb25BdHRlbXB0TGluazogKGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uUmVhZHk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBDYXJkVmlzdWFsIHtcbiAgbm9kZTogRXZpZGVuY2VOb2RlO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJnUmVjdDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgYm9yZGVyUmVjdDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcGluT3V0ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHBpbklubmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzdGF0dXNUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhdHVzQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHBpblg6IG51bWJlcjtcbiAgcGluWTogbnVtYmVyO1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIER1c3RNb3RlIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xufVxuXG4vLyBPcGFxdWUgcGhvdG8gd2lkdGhzIGZyb20gZ2VuZXJhdGVkIHNwcml0ZSBtZXRhZGF0YSBzbyBldmVyeSBjYXJkIHBob3RvIHJlbmRlcnMgYXQgbWF0Y2hpbmcgc2NhbGVcbmNvbnN0IFBIT1RPX0JPRFlfV0lEVEg6IFJlY29yZDxFdmlkZW5jZU5vZGVbJ3Nwcml0ZUtleSddLCBudW1iZXI+ID0ge1xuICBldmlkZW5jZV9zdGVlbDogMzA4LFxuICBldmlkZW5jZV9vaWw6IDMxMCxcbiAgZXZpZGVuY2VfdGV4dGlsZTogMzE4LFxuICBldmlkZW5jZV9sZWRnZXI6IDMzMCxcbn07XG5cbmV4cG9ydCBjbGFzcyBDb3JrYm9hcmRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgY2FsbGJhY2tzOiBDb3JrYm9hcmRDYWxsYmFja3MgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjdXJyZW50Q2FzZTogQ2FzZURlZmluaXRpb24gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsaW5rZWRJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBzZWxlY3RlZE5vZGVJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGxhbXBHbG93PzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHlhcm5HZng/OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZHJhZ1lhcm5HZng/OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbGlua1RhZ0NvbnRhaW5lcj86IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgc3RhbXBDb250YWluZXI/OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuXG4gIHByaXZhdGUgY2FyZHMgPSBuZXcgTWFwPHN0cmluZywgQ2FyZFZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBkdXN0TW90ZXM6IER1c3RNb3RlW10gPSBbXTtcblxuICBwcml2YXRlIGRyYWdGcm9tSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdQb2ludGVyWCA9IDA7XG4gIHByaXZhdGUgZHJhZ1BvaW50ZXJZID0gMDtcbiAgcHJpdmF0ZSBwb2ludGVyRG93blBvcyA9IHsgeDogMCwgeTogMCB9O1xuICBwcml2YXRlIGlzRHJhZ2dpbmdZYXJuID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSB5YXJuQm91bmNlID0gMDtcbiAgcHJpdmF0ZSByZXNpemVCb3VuZD86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdDb3JrYm9hcmRTY2VuZScgfSk7XG4gIH1cblxuICBzZXRDYWxsYmFja3MoY2FsbGJhY2tzOiBDb3JrYm9hcmRDYWxsYmFja3MpOiB2b2lkIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb3JrYm9hcmRfZGVzaycsICdhc3NldHMvYmFja2dyb3VuZHMvY29ya2JvYXJkX2Rlc2sucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdldmlkZW5jZV9zdGVlbCcsICdhc3NldHMvc3ByaXRlcy9ldmlkZW5jZV9zdGVlbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2V2aWRlbmNlX29pbCcsICdhc3NldHMvc3ByaXRlcy9ldmlkZW5jZV9vaWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdldmlkZW5jZV90ZXh0aWxlJywgJ2Fzc2V0cy9zcHJpdGVzL2V2aWRlbmNlX3RleHRpbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdldmlkZW5jZV9sZWRnZXInLCAnYXNzZXRzL3Nwcml0ZXMvZXZpZGVuY2VfbGVkZ2VyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncnViYmVyX3N0YW1wJywgJ2Fzc2V0cy9zcHJpdGVzL3J1YmJlcl9zdGFtcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JyYXNzX2dlYXInLCAnYXNzZXRzL3Nwcml0ZXMvYnJhc3NfZ2Vhci5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNhcmRzLmNsZWFyKCk7XG4gICAgdGhpcy5kdXN0TW90ZXMgPSBbXTtcbiAgICB0aGlzLmRyYWdGcm9tSWQgPSBudWxsO1xuICAgIHRoaXMuaXNEcmFnZ2luZ1lhcm4gPSBmYWxzZTtcbiAgICB0aGlzLnNpbVRpbWUgPSAwO1xuICAgIHRoaXMueWFybkJvdW5jZSA9IDA7XG5cbiAgICAvLyBGdWxsLWJsZWVkIGNvcmtib2FyZCBiYWNrZ3JvdW5kXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2Nvcmtib2FyZF9kZXNrJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFdhcm0gdHVuZ3N0ZW4gbGFtcCBnbG93IG92ZXJsYXlcbiAgICB0aGlzLmxhbXBHbG93ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKS5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcblxuICAgIC8vIFN1YnRsZSBmbG9hdGluZyBkdXN0IG1vdGVzIGlsbHVtaW5hdGVkIGJ5IGRlc2sgbGFtcFxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjA7IGkrKykge1xuICAgICAgY29uc3QgbW90ZSA9IHRoaXMuYWRkLmNpcmNsZShcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2Vlbig2MCwgTWF0aC5tYXgoMjAwLCB0aGlzLnNjYWxlLndpZHRoIC0gMzQwKSksXG4gICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oNzAsIE1hdGgubWF4KDIwMCwgdGhpcy5zY2FsZS5oZWlnaHQgLSA0MCkpLFxuICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS4yLCAyLjgpLFxuICAgICAgICAweGY4ZGY5ZSxcbiAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMDgsIDAuMjQpLFxuICAgICAgKTtcbiAgICAgIG1vdGUuc2V0RGVwdGgoMzUpO1xuICAgICAgdGhpcy5kdXN0TW90ZXMucHVzaCh7XG4gICAgICAgIGdmeDogbW90ZSxcbiAgICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtNiwgOSksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTQsIDUpLFxuICAgICAgICBwaGFzZTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFlhcm4gbGF5ZXJzIGFib3ZlIGNhcmRzXG4gICAgdGhpcy55YXJuR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMik7XG4gICAgdGhpcy5saW5rVGFnQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDI0KTtcbiAgICB0aGlzLmRyYWdZYXJuR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyOCk7XG4gICAgdGhpcy5zdGFtcENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg0NSk7XG5cbiAgICAvLyBHbG9iYWwgcG9pbnRlciBtb3ZlL3VwIGZvciB5YXJuIGRyYWdnaW5nXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5kcmFnRnJvbUlkKSByZXR1cm47XG4gICAgICB0aGlzLmRyYWdQb2ludGVyWCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1BvaW50ZXJZID0gcG9pbnRlci55O1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oXG4gICAgICAgIHRoaXMucG9pbnRlckRvd25Qb3MueCxcbiAgICAgICAgdGhpcy5wb2ludGVyRG93blBvcy55LFxuICAgICAgICBwb2ludGVyLngsXG4gICAgICAgIHBvaW50ZXIueSxcbiAgICAgICk7XG4gICAgICBpZiAoZGlzdCA+IDE0KSB7XG4gICAgICAgIHRoaXMuaXNEcmFnZ2luZ1lhcm4gPSB0cnVlO1xuICAgICAgfVxuICAgICAgdGhpcy5kcmF3RHJhZ1lhcm4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmRyYWdGcm9tSWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGZyb21JZCA9IHRoaXMuZHJhZ0Zyb21JZDtcbiAgICAgIGNvbnN0IHdhc0RyYWcgPSB0aGlzLmlzRHJhZ2dpbmdZYXJuO1xuICAgICAgdGhpcy5kcmFnRnJvbUlkID0gbnVsbDtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZ1lhcm4gPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1lhcm5HZng/LmNsZWFyKCk7XG5cbiAgICAgIGlmICh3YXNEcmFnKSB7XG4gICAgICAgIGNvbnN0IHRhcmdldElkID0gdGhpcy5maW5kQ2FyZEF0KHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgICAgaWYgKHRhcmdldElkICYmIHRhcmdldElkICE9PSBmcm9tSWQpIHtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcz8ub25BdHRlbXB0TGluayhmcm9tSWQsIHRhcmdldElkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yZXNpemVCb3VuZCA9ICgpID0+IHRoaXMubGF5b3V0Qm9hcmQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplQm91bmQpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplQm91bmQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5sYXlvdXRCb2FyZCgpO1xuICAgIGlmICh0aGlzLmN1cnJlbnRDYXNlKSB7XG4gICAgICB0aGlzLmJ1aWxkQ2FzZUNhcmRzKHRoaXMuY3VycmVudENhc2UpO1xuICAgIH1cbiAgICB0aGlzLmNhbGxiYWNrcz8ub25SZWFkeSgpO1xuICB9XG5cbiAgbG9hZENhc2UoY2FzZURlZjogQ2FzZURlZmluaXRpb24sIGxpbmtlZElkczogU2V0PHN0cmluZz4sIHNlbGVjdGVkTm9kZUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50Q2FzZSA9IGNhc2VEZWY7XG4gICAgdGhpcy5saW5rZWRJZHMgPSBuZXcgU2V0KGxpbmtlZElkcyk7XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IHNlbGVjdGVkTm9kZUlkO1xuICAgIHRoaXMuc3RhbXBDb250YWluZXI/LnJlbW92ZUFsbCh0cnVlKTtcbiAgICBpZiAodGhpcy5zY2VuZS5pc0FjdGl2ZSgpKSB7XG4gICAgICB0aGlzLmJ1aWxkQ2FzZUNhcmRzKGNhc2VEZWYpO1xuICAgIH1cbiAgfVxuXG4gIHN5bmNTdGF0ZShsaW5rZWRJZHM6IFNldDxzdHJpbmc+LCBzZWxlY3RlZE5vZGVJZDogc3RyaW5nIHwgbnVsbCwgcHVsc2VZYXJuID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLmxpbmtlZElkcyA9IG5ldyBTZXQobGlua2VkSWRzKTtcbiAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gc2VsZWN0ZWROb2RlSWQ7XG4gICAgaWYgKHB1bHNlWWFybikge1xuICAgICAgdGhpcy55YXJuQm91bmNlID0gMTtcbiAgICB9XG4gICAgdGhpcy51cGRhdGVDYXJkVmlzdWFscygpO1xuICAgIHRoaXMucmVkcmF3WWFybldlYigpO1xuICB9XG5cbiAgcGxheUludmFsaWRMaW5rU2hha2Uobm9kZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjYXJkID0gdGhpcy5jYXJkcy5nZXQobm9kZUlkKTtcbiAgICBpZiAoIWNhcmQpIHJldHVybjtcbiAgICBjb25zdCBzdGFydFggPSBjYXJkLmNvbnRhaW5lci54O1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBjYXJkLmNvbnRhaW5lcixcbiAgICAgIHg6IHN0YXJ0WCArIDcsXG4gICAgICBkdXJhdGlvbjogNTAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAzLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgY2FyZC5jb250YWluZXIueCA9IHN0YXJ0WDtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwbGF5RXhwb3NlU3RhbXAoaGVhZGxpbmVUYWc6IHN0cmluZywgb25Eb25lOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnN0YW1wQ29udGFpbmVyKSB7XG4gICAgICBvbkRvbmUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGFtcENvbnRhaW5lci5yZW1vdmVBbGwodHJ1ZSk7XG4gICAgY29uc3QgYm91bmRzID0gdGhpcy5nZXRQbGF5YWJsZUJvdW5kcygpO1xuICAgIGNvbnN0IGN4ID0gYm91bmRzLnggKyBib3VuZHMudyAqIDAuNTtcbiAgICBjb25zdCBjeSA9IGJvdW5kcy55ICsgYm91bmRzLmggKiAwLjU7XG5cbiAgICAvLyBSZWQtaW5rIHBlcm1hbmVudCBzdGFtcCBtYXJrIHVuZGVybmVhdGhcbiAgICBjb25zdCBtYXJrQm94ID0gdGhpcy5hZGQuY29udGFpbmVyKGN4LCBjeSkuc2V0QWxwaGEoMCkuc2V0Um90YXRpb24oLTAuMTQpO1xuICAgIGNvbnN0IG1hcmtCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDMxMCwgODYsIDB4ZmZmNWU0LCAwLjkyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDUsIDB4YjgyNDFlLCAwLjk1KTtcbiAgICBjb25zdCBtYXJrSW5uZXIgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAyOTQsIDcwLCAweDAwMDAwMCwgMClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweGI4MjQxZSwgMC44NSk7XG4gICAgY29uc3QgbWFya1RpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xMiwgJ0VYUE9TRUQhJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzMwcHgnLFxuICAgICAgICBjb2xvcjogJyNiODI0MWUnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29uc3QgbWFya1N1YiA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAxOSwgaGVhZGxpbmVUYWcudG9VcHBlckNhc2UoKSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBjb2xvcjogJyM4ZjFiMTcnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgbWFya0JveC5hZGQoW21hcmtCZywgbWFya0lubmVyLCBtYXJrVGl0bGUsIG1hcmtTdWJdKTtcbiAgICB0aGlzLnN0YW1wQ29udGFpbmVyLmFkZChtYXJrQm94KTtcblxuICAgIC8vIFBoeXNpY2FsIHJ1YmJlciBzdGFtcCBzcHJpdGUgc2xhbW1pbmcgZG93blxuICAgIGNvbnN0IHN0YW1wU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShjeCArIDUwLCBjeSAtIDExMCwgJ3J1YmJlcl9zdGFtcCcpXG4gICAgICAuc2V0U2NhbGUoMC45NSlcbiAgICAgIC5zZXRSb3RhdGlvbigtMC4yMilcbiAgICAgIC5zZXRBbHBoYSgwLjk1KTtcbiAgICB0aGlzLnN0YW1wQ29udGFpbmVyLmFkZChzdGFtcFNwcml0ZSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogc3RhbXBTcHJpdGUsXG4gICAgICB4OiBjeCxcbiAgICAgIHk6IGN5LFxuICAgICAgc2NhbGU6IDAuNTgsXG4gICAgICBkdXJhdGlvbjogMjEwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbicsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDIyMCwgMC4wMDgpO1xuICAgICAgICBtYXJrQm94LnNldEFscGhhKDEpO1xuICAgICAgICB0aGlzLnNwYXduSW5rQnVyc3QoY3gsIGN5KTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBzdGFtcFNwcml0ZSxcbiAgICAgICAgICB5OiBjeSAtIDY1LFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIHNjYWxlOiAwLjc4LFxuICAgICAgICAgIGRlbGF5OiAxNDAsXG4gICAgICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoNDIwLCBvbkRvbmUpO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNpbVRpbWUgKz0gZHQ7XG4gICAgaWYgKHRoaXMueWFybkJvdW5jZSA+IDApIHtcbiAgICAgIHRoaXMueWFybkJvdW5jZSA9IE1hdGgubWF4KDAsIHRoaXMueWFybkJvdW5jZSAtIGR0ICogMi44KTtcbiAgICAgIHRoaXMucmVkcmF3WWFybldlYigpO1xuICAgIH1cblxuICAgIC8vIEdlbnRsZSBkZXNrIGxhbXAgZmxpY2tlclxuICAgIHRoaXMuZHJhd0xhbXBHbG93KCk7XG5cbiAgICAvLyBEcmlmdCBkdXN0IG1vdGVzXG4gICAgY29uc3QgdyA9IE1hdGgubWF4KDMwMCwgdGhpcy5zY2FsZS53aWR0aCk7XG4gICAgY29uc3QgaCA9IE1hdGgubWF4KDI0MCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmR1c3RNb3Rlcykge1xuICAgICAgbS5nZngueCArPSBtLnZ4ICogZHQ7XG4gICAgICBtLmdmeC55ICs9IChtLnZ5ICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMS40ICsgbS5waGFzZSkgKiAzKSAqIGR0O1xuICAgICAgaWYgKG0uZ2Z4LnggPCAxMCkgbS5nZngueCA9IHcgLSAyMDtcbiAgICAgIGlmIChtLmdmeC54ID4gdyAtIDEwKSBtLmdmeC54ID0gMjA7XG4gICAgICBpZiAobS5nZngueSA8IDEwKSBtLmdmeC55ID0gaCAtIDIwO1xuICAgICAgaWYgKG0uZ2Z4LnkgPiBoIC0gMTApIG0uZ2Z4LnkgPSAyMDtcbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0UGxheWFibGVCb3VuZHMoKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfSB7XG4gICAgY29uc3QgdncgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3QgcmlnaHRQYW5lbFcgPSB2dyA8PSA5MDAgPyAyNzggOiAzNDQ7XG4gICAgY29uc3QgdG9wSHVkSCA9IHZoIDw9IDQ2MCA/IDUyIDogNjY7XG4gICAgY29uc3QgcGFkWCA9IHZ3IDw9IDkwMCA/IDE0IDogMjQ7XG4gICAgY29uc3QgcGFkQm90dG9tID0gdmggPD0gNDYwID8gMTYgOiAzNjtcbiAgICByZXR1cm4ge1xuICAgICAgeDogcGFkWCxcbiAgICAgIHk6IHRvcEh1ZEggKyA2LFxuICAgICAgdzogTWF0aC5tYXgoMjYwLCB2dyAtIHJpZ2h0UGFuZWxXIC0gcGFkWCAqIDEuNCksXG4gICAgICBoOiBNYXRoLm1heCgyMDAsIHZoIC0gdG9wSHVkSCAtIHBhZEJvdHRvbSAtIDEwKSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRCb2FyZCgpOiB2b2lkIHtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAodGhpcy5iZ0ltYWdlKSB7XG4gICAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24odncgLyAyLCB2aCAvIDIpO1xuICAgICAgY29uc3Qgc2NhbGVYID0gdncgLyB0aGlzLmJnSW1hZ2Uud2lkdGg7XG4gICAgICBjb25zdCBzY2FsZVkgPSB2aCAvIHRoaXMuYmdJbWFnZS5oZWlnaHQ7XG4gICAgICB0aGlzLmJnSW1hZ2Uuc2V0U2NhbGUoTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpKTtcbiAgICB9XG4gICAgdGhpcy5kcmF3TGFtcEdsb3coKTtcbiAgICB0aGlzLnJlcG9zaXRpb25DYXJkcygpO1xuICAgIHRoaXMucmVkcmF3WWFybldlYigpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3TGFtcEdsb3coKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxhbXBHbG93KSByZXR1cm47XG4gICAgY29uc3QgdncgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3QgYmFzZUFscGhhID0gMC4wMjIgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAxLjcpICogMC4wMDQ7XG4gICAgY29uc3QgY3ggPSB2dyAqIDAuMjc7XG4gICAgY29uc3QgY3kgPSB2aCAqIDAuMjtcbiAgICBjb25zdCBtYXhSID0gTWF0aC5tYXgodncsIHZoKSAqIDAuNDQ7XG4gICAgdGhpcy5sYW1wR2xvdy5jbGVhcigpO1xuICAgIGNvbnN0IHJpbmdzID0gNjtcbiAgICBmb3IgKGxldCBpID0gcmluZ3M7IGkgPj0gMTsgaS0tKSB7XG4gICAgICBjb25zdCByID0gKG1heFIgKiBpKSAvIHJpbmdzO1xuICAgICAgdGhpcy5sYW1wR2xvdy5maWxsU3R5bGUoaSA8PSAyID8gMHhmZmRmYTAgOiAweGY1Yjk1YiwgYmFzZUFscGhhKTtcbiAgICAgIHRoaXMubGFtcEdsb3cuZmlsbENpcmNsZShjeCwgY3ksIHIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRDYXNlQ2FyZHMoY2FzZURlZjogQ2FzZURlZmluaXRpb24pOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jYXJkcy52YWx1ZXMoKSkge1xuICAgICAgYy5jb250YWluZXIuZGVzdHJveSh0cnVlKTtcbiAgICB9XG4gICAgdGhpcy5jYXJkcy5jbGVhcigpO1xuXG4gICAgY29uc3QgYm91bmRzID0gdGhpcy5nZXRQbGF5YWJsZUJvdW5kcygpO1xuICAgIGNvbnN0IGNvbXBhY3QgPSBib3VuZHMuaCA8IDM0MCB8fCBib3VuZHMudyA8IDU0MDtcbiAgICBjb25zdCBjYXJkVyA9IGNvbXBhY3QgPyAxMzIgOiAxNjI7XG4gICAgY29uc3QgY2FyZEggPSBjb21wYWN0ID8gMTE0IDogMTQyO1xuXG4gICAgZm9yIChjb25zdCBub2RlIG9mIGNhc2VEZWYubm9kZXMpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMik7XG4gICAgICBjb250YWluZXIuc2V0QW5nbGUobm9kZS50aWx0RGVnKTtcblxuICAgICAgLy8gU29mdCBkcm9wIHNoYWRvd1xuICAgICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQucmVjdGFuZ2xlKDQsIDYsIGNhcmRXLCBjYXJkSCwgMHgxMDA4MDQsIDAuNDIpO1xuXG4gICAgICAvLyBBZ2VkIHBhcmNobWVudCBiYWNraW5nXG4gICAgICBjb25zdCBpc1BhcmVudCA9IG5vZGUua2luZCA9PT0gJ3BhcmVudCc7XG4gICAgICBjb25zdCBiZ0NvbG9yID0gaXNQYXJlbnQgPyAweGY3ZTdjMiA6IDB4ZjFlMmMwO1xuICAgICAgY29uc3QgYmdSZWN0ID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIGNhcmRXLCBjYXJkSCwgYmdDb2xvciwgMSk7XG5cbiAgICAgIGNvbnN0IGJvcmRlclJlY3QgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDAsIGNhcmRXLCBjYXJkSCwgMHgwMDAwMDAsIDApXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZShpc1BhcmVudCA/IDMgOiAyLCBpc1BhcmVudCA/IDB4YTgyNDIwIDogMHg2YjRiMjgsIDEpO1xuXG4gICAgICAvLyBTZXBpYSBoYWxmdG9uZSBldmlkZW5jZSBpbWFnZSBzY2FsZWQgdW5pZm9ybWx5IGJ5IGl0cyBvcGFxdWUgcGhvdG8gd2lkdGhcbiAgICAgIGNvbnN0IHRhcmdldFBob3RvVyA9IGNhcmRXIC0gMTg7XG4gICAgICBjb25zdCBwaG90b1NjYWxlID0gdGFyZ2V0UGhvdG9XIC8gUEhPVE9fQk9EWV9XSURUSFtub2RlLnNwcml0ZUtleV07XG4gICAgICBjb25zdCBwaG90byA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAtMTAsIG5vZGUuc3ByaXRlS2V5KVxuICAgICAgICAuc2V0U2NhbGUocGhvdG9TY2FsZSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgIC8vIERhcmsgYm90dG9tIHN0cmlwIGZvciBsZWdpYmxlIGNvbXBhbnkgdGl0bGVcbiAgICAgIGNvbnN0IGxhYmVsU3RyaXAgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgY2FyZEggLyAyIC0gMTksIGNhcmRXIC0gNiwgMzIsIDB4MjYxODBmLCAwLjk0KTtcblxuICAgICAgY29uc3QgdGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgY2FyZEggLyAyIC0gMjAsIG5vZGUuc2hvcnRMYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTBweCcgOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6ICcjZjdlN2MyJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IGNhcmRXIC0gMTQgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICAvLyBTdGF0dXMgcGlsbCBuZWFyIHRvcCBvZiBjYXJkIChjbGVhciBvZiBwdXNocGluKVxuICAgICAgY29uc3Qgc3RhdHVzQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgLWNhcmRIIC8gMiArIDIxLCBjYXJkVyAtIDIwLCAxNywgMHgzYjI4MWEsIDAuOTIpO1xuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC1jYXJkSCAvIDIgKyAyMSwgaXNQYXJlbnQgPyAnUEFSRU5UIFRSVVNUJyA6ICdVTkFVRElURUQnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzlweCcsXG4gICAgICAgICAgY29sb3I6ICcjZjNkMjhhJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICAvLyBCcmFzcy9Dcmltc29uIHB1c2hwaW4gYXQgdG9wLWNlbnRlclxuICAgICAgY29uc3QgcGluWSA9IC1jYXJkSCAvIDIgLSAyO1xuICAgICAgY29uc3QgcGluT3V0ZXIgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIHBpblksIDguNSwgaXNQYXJlbnQgPyAweGM5OWI0NCA6IDB4YjgyODIzLCAxKVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHgyYTE4MGUsIDEpO1xuICAgICAgY29uc3QgcGluSW5uZXIgPSB0aGlzLmFkZC5jaXJjbGUoLTIsIHBpblkgLSAyLCAyLjYsIDB4ZmZmMGNjLCAwLjg1KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbXG4gICAgICAgIHNoYWRvdyxcbiAgICAgICAgYmdSZWN0LFxuICAgICAgICBwaG90byxcbiAgICAgICAgbGFiZWxTdHJpcCxcbiAgICAgICAgdGl0bGVUZXh0LFxuICAgICAgICBzdGF0dXNCZyxcbiAgICAgICAgc3RhdHVzVGV4dCxcbiAgICAgICAgYm9yZGVyUmVjdCxcbiAgICAgICAgcGluT3V0ZXIsXG4gICAgICAgIHBpbklubmVyLFxuICAgICAgXSk7XG5cbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKGNhcmRXLCBjYXJkSCk7XG4gICAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5kcmFnRnJvbUlkICE9PSBub2RlLmlkKSB7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IGNvbnRhaW5lcixcbiAgICAgICAgICAgIHNjYWxlOiAxLjA0NSxcbiAgICAgICAgICAgIGR1cmF0aW9uOiAxMTAsXG4gICAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICAgICAgc2NhbGU6IDEsXG4gICAgICAgICAgZHVyYXRpb246IDExMCxcbiAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcblxuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgICBjb25zdCBwcmV2U2VsZWN0ZWQgPSB0aGlzLnNlbGVjdGVkTm9kZUlkO1xuICAgICAgICB0aGlzLmRyYWdGcm9tSWQgPSBub2RlLmlkO1xuICAgICAgICB0aGlzLmlzRHJhZ2dpbmdZYXJuID0gZmFsc2U7XG4gICAgICAgIHRoaXMucG9pbnRlckRvd25Qb3MgPSB7IHg6IHBvaW50ZXIueCwgeTogcG9pbnRlci55IH07XG4gICAgICAgIHRoaXMuZHJhZ1BvaW50ZXJYID0gcG9pbnRlci54O1xuICAgICAgICB0aGlzLmRyYWdQb2ludGVyWSA9IHBvaW50ZXIueTtcblxuICAgICAgICAvLyBUYXAtdG8tY29ubmVjdDogaWYgYW5vdGhlciBjYXJkIHdhcyBhbHJlYWR5IHNlbGVjdGVkIGFuZCBvbmUgb2YgdGhlbSBpcyB0aGUgcGFyZW50LCBsaW5rIHRoZW0hXG4gICAgICAgIGlmIChwcmV2U2VsZWN0ZWQgJiYgcHJldlNlbGVjdGVkICE9PSBub2RlLmlkICYmIHRoaXMuY3VycmVudENhc2UpIHtcbiAgICAgICAgICBjb25zdCBwcmV2Tm9kZSA9IHRoaXMuY3VycmVudENhc2Uubm9kZXMuZmluZCgobikgPT4gbi5pZCA9PT0gcHJldlNlbGVjdGVkKTtcbiAgICAgICAgICBpZiAocHJldk5vZGUgJiYgKHByZXZOb2RlLmtpbmQgPT09ICdwYXJlbnQnIHx8IG5vZGUua2luZCA9PT0gJ3BhcmVudCcpKSB7XG4gICAgICAgICAgICB0aGlzLmNhbGxiYWNrcz8ub25BdHRlbXB0TGluayhwcmV2U2VsZWN0ZWQsIG5vZGUuaWQpO1xuICAgICAgICAgICAgdGhpcy5jYWxsYmFja3M/Lm9uU2VsZWN0Tm9kZShub2RlKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jYWxsYmFja3M/Lm9uU2VsZWN0Tm9kZShub2RlKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmNhcmRzLnNldChub2RlLmlkLCB7XG4gICAgICAgIG5vZGUsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgYmdSZWN0LFxuICAgICAgICBib3JkZXJSZWN0LFxuICAgICAgICBwaW5PdXRlcixcbiAgICAgICAgcGluSW5uZXIsXG4gICAgICAgIHN0YXR1c1RleHQsXG4gICAgICAgIHN0YXR1c0JnLFxuICAgICAgICBwaW5YOiAwLFxuICAgICAgICBwaW5ZOiAwLFxuICAgICAgICBiYXNlU2NhbGU6IDEsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnJlcG9zaXRpb25DYXJkcygpO1xuICAgIHRoaXMudXBkYXRlQ2FyZFZpc3VhbHMoKTtcbiAgICB0aGlzLnJlZHJhd1lhcm5XZWIoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVwb3NpdGlvbkNhcmRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGJvdW5kcyA9IHRoaXMuZ2V0UGxheWFibGVCb3VuZHMoKTtcbiAgICBjb25zdCBjb21wYWN0ID0gYm91bmRzLmggPCAzNDAgfHwgYm91bmRzLncgPCA1NDA7XG4gICAgY29uc3QgY2FyZEggPSBjb21wYWN0ID8gMTE0IDogMTQyO1xuXG4gICAgZm9yIChjb25zdCBjYXJkIG9mIHRoaXMuY2FyZHMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IGN4ID0gYm91bmRzLnggKyBjYXJkLm5vZGUubnggKiBib3VuZHMudztcbiAgICAgIGNvbnN0IGN5ID0gYm91bmRzLnkgKyBjYXJkLm5vZGUubnkgKiBib3VuZHMuaDtcbiAgICAgIGNhcmQuY29udGFpbmVyLnNldFBvc2l0aW9uKGN4LCBjeSk7XG4gICAgICBjYXJkLnBpblggPSBjeDtcbiAgICAgIGNhcmQucGluWSA9IGN5IC0gY2FyZEggLyAyIC0gMjtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhcmRWaXN1YWxzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgW2lkLCBjYXJkXSBvZiB0aGlzLmNhcmRzLmVudHJpZXMoKSkge1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGlkID09PSB0aGlzLnNlbGVjdGVkTm9kZUlkO1xuICAgICAgY29uc3QgaXNMaW5rZWQgPSB0aGlzLmxpbmtlZElkcy5oYXMoaWQpO1xuICAgICAgY29uc3QgaXNQYXJlbnQgPSBjYXJkLm5vZGUua2luZCA9PT0gJ3BhcmVudCc7XG5cbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIGNhcmQuYm9yZGVyUmVjdC5zZXRTdHJva2VTdHlsZSgzLjUsIDB4ZjJjOTc3LCAxKTtcbiAgICAgICAgY2FyZC5jb250YWluZXIuc2V0RGVwdGgoMTgpO1xuICAgICAgfSBlbHNlIGlmIChpc0xpbmtlZCkge1xuICAgICAgICBjYXJkLmJvcmRlclJlY3Quc2V0U3Ryb2tlU3R5bGUoMywgMHhiODI4MjMsIDEpO1xuICAgICAgICBjYXJkLmNvbnRhaW5lci5zZXREZXB0aCgxNCk7XG4gICAgICB9IGVsc2UgaWYgKGlzUGFyZW50KSB7XG4gICAgICAgIGNhcmQuYm9yZGVyUmVjdC5zZXRTdHJva2VTdHlsZSgzLCAweGE4MjQyMCwgMSk7XG4gICAgICAgIGNhcmQuY29udGFpbmVyLnNldERlcHRoKDE1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNhcmQuYm9yZGVyUmVjdC5zZXRTdHJva2VTdHlsZSgyLCAweDZiNGIyOCwgMSk7XG4gICAgICAgIGNhcmQuY29udGFpbmVyLnNldERlcHRoKDEyKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGlzUGFyZW50KSB7XG4gICAgICAgIGNhcmQuc3RhdHVzQmcuc2V0RmlsbFN0eWxlKDB4OGYxYTE2LCAwLjk1KTtcbiAgICAgICAgY2FyZC5zdGF0dXNUZXh0LnNldFRleHQoJ1BBUkVOVCBUUlVTVCcpO1xuICAgICAgfSBlbHNlIGlmIChpc0xpbmtlZCkge1xuICAgICAgICBjYXJkLnN0YXR1c0JnLnNldEZpbGxTdHlsZSgweGE4MjQyMCwgMC45NSk7XG4gICAgICAgIGNhcmQuc3RhdHVzVGV4dC5zZXRUZXh0KGNhcmQubm9kZS5saW5rQmFkZ2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2FyZC5zdGF0dXNCZy5zZXRGaWxsU3R5bGUoMHgzYjI4MWEsIDAuOTIpO1xuICAgICAgICBjYXJkLnN0YXR1c1RleHQuc2V0VGV4dCgnVU5BVURJVEVEJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdZYXJuV2ViKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy55YXJuR2Z4IHx8ICF0aGlzLmxpbmtUYWdDb250YWluZXIgfHwgIXRoaXMuY3VycmVudENhc2UpIHJldHVybjtcbiAgICB0aGlzLnlhcm5HZnguY2xlYXIoKTtcbiAgICB0aGlzLmxpbmtUYWdDb250YWluZXIucmVtb3ZlQWxsKHRydWUpO1xuXG4gICAgY29uc3QgcGFyZW50Tm9kZSA9IHRoaXMuY3VycmVudENhc2Uubm9kZXMuZmluZCgobikgPT4gbi5raW5kID09PSAncGFyZW50Jyk7XG4gICAgaWYgKCFwYXJlbnROb2RlKSByZXR1cm47XG4gICAgY29uc3QgcGFyZW50Q2FyZCA9IHRoaXMuY2FyZHMuZ2V0KHBhcmVudE5vZGUuaWQpO1xuICAgIGlmICghcGFyZW50Q2FyZCkgcmV0dXJuO1xuXG4gICAgZm9yIChjb25zdCBsaW5rZWRJZCBvZiB0aGlzLmxpbmtlZElkcykge1xuICAgICAgY29uc3Qgc3ViQ2FyZCA9IHRoaXMuY2FyZHMuZ2V0KGxpbmtlZElkKTtcbiAgICAgIGlmICghc3ViQ2FyZCkgY29udGludWU7XG4gICAgICB0aGlzLmRyYXdDYXRlbmFyeVlhcm4oXG4gICAgICAgIHRoaXMueWFybkdmeCxcbiAgICAgICAgc3ViQ2FyZC5waW5YLFxuICAgICAgICBzdWJDYXJkLnBpblksXG4gICAgICAgIHBhcmVudENhcmQucGluWCxcbiAgICAgICAgcGFyZW50Q2FyZC5waW5ZLFxuICAgICAgICB0cnVlLFxuICAgICAgKTtcblxuICAgICAgLy8gTWlkcG9pbnQgbGluayB0YWdcbiAgICAgIGNvbnN0IG14ID0gKHN1YkNhcmQucGluWCArIHBhcmVudENhcmQucGluWCkgKiAwLjU7XG4gICAgICBjb25zdCBteSA9IChzdWJDYXJkLnBpblkgKyBwYXJlbnRDYXJkLnBpblkpICogMC41ICsgMTQ7XG4gICAgICBjb25zdCB0YWdCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUobXgsIG15LCAxMDgsIDE4LCAweGY2ZThjOCwgMC45NilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhhODI0MjAsIDEpO1xuICAgICAgY29uc3QgdGFnVHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQobXgsIG15LCBzdWJDYXJkLm5vZGUubGlua0JhZGdlLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzlweCcsXG4gICAgICAgICAgY29sb3I6ICcjN2UxNjEyJyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgdGhpcy5saW5rVGFnQ29udGFpbmVyLmFkZChbdGFnQmcsIHRhZ1R4dF0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0RyYWdZYXJuKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5kcmFnWWFybkdmeCB8fCAhdGhpcy5kcmFnRnJvbUlkKSByZXR1cm47XG4gICAgdGhpcy5kcmFnWWFybkdmeC5jbGVhcigpO1xuICAgIGlmICghdGhpcy5pc0RyYWdnaW5nWWFybikgcmV0dXJuO1xuICAgIGNvbnN0IGZyb21DYXJkID0gdGhpcy5jYXJkcy5nZXQodGhpcy5kcmFnRnJvbUlkKTtcbiAgICBpZiAoIWZyb21DYXJkKSByZXR1cm47XG4gICAgdGhpcy5kcmF3Q2F0ZW5hcnlZYXJuKFxuICAgICAgdGhpcy5kcmFnWWFybkdmeCxcbiAgICAgIGZyb21DYXJkLnBpblgsXG4gICAgICBmcm9tQ2FyZC5waW5ZLFxuICAgICAgdGhpcy5kcmFnUG9pbnRlclgsXG4gICAgICB0aGlzLmRyYWdQb2ludGVyWSxcbiAgICAgIGZhbHNlLFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdDYXRlbmFyeVlhcm4oXG4gICAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgeDE6IG51bWJlcixcbiAgICB5MTogbnVtYmVyLFxuICAgIHgyOiBudW1iZXIsXG4gICAgeTI6IG51bWJlcixcbiAgICBsb2NrZWQ6IGJvb2xlYW4sXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgxLCB5MSwgeDIsIHkyKTtcbiAgICBjb25zdCBib3VuY2VPZmZzZXQgPSBsb2NrZWQgPyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAyMikgKiB0aGlzLnlhcm5Cb3VuY2UgKiAxMCA6IDA7XG4gICAgY29uc3Qgc2FnID0gTWF0aC5taW4oMzQsIGRpc3QgKiAwLjEpICsgYm91bmNlT2Zmc2V0O1xuICAgIGNvbnN0IGN4ID0gKHgxICsgeDIpICogMC41O1xuICAgIGNvbnN0IGN5ID0gKHkxICsgeTIpICogMC41ICsgc2FnO1xuXG4gICAgY29uc3QgY3VydmUgPSBuZXcgUGhhc2VyLkN1cnZlcy5RdWFkcmF0aWNCZXppZXIoXG4gICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMih4MSwgeTEpLFxuICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoY3gsIGN5KSxcbiAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHgyLCB5MiksXG4gICAgKTtcbiAgICBjb25zdCBwdHMgPSBjdXJ2ZS5nZXRQb2ludHMoMjApO1xuXG4gICAgLy8gWWFybiBzaGFkb3dcbiAgICBnZngubGluZVN0eWxlKDUsIDB4MTYwYTA1LCAwLjQyKTtcbiAgICBnZnguYmVnaW5QYXRoKCk7XG4gICAgZ2Z4Lm1vdmVUbyhwdHNbMF0ueCArIDIsIHB0c1swXS55ICsgNCk7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBwdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGdmeC5saW5lVG8ocHRzW2ldLnggKyAyLCBwdHNbaV0ueSArIDQpO1xuICAgIH1cbiAgICBnZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gTWFpbiByZWQgd29vbCB5YXJuIHN0cmFuZFxuICAgIGdmeC5saW5lU3R5bGUobG9ja2VkID8gMy44IDogMy4yLCBsb2NrZWQgPyAweGMyMjgyMiA6IDB4ZTM0NTNkLCAwLjk2KTtcbiAgICBnZnguYmVnaW5QYXRoKCk7XG4gICAgZ2Z4Lm1vdmVUbyhwdHNbMF0ueCwgcHRzWzBdLnkpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBnZngubGluZVRvKHB0c1tpXS54LCBwdHNbaV0ueSk7XG4gICAgfVxuICAgIGdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBTdWJ0bGUgd29vbCBoaWdobGlnaHRcbiAgICBnZngubGluZVN0eWxlKDEuMiwgMHhmMjdkNzUsIDAuNTUpO1xuICAgIGdmeC5iZWdpblBhdGgoKTtcbiAgICBnZngubW92ZVRvKHB0c1swXS54LCBwdHNbMF0ueSAtIDEpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBnZngubGluZVRvKHB0c1tpXS54LCBwdHNbaV0ueSAtIDEpO1xuICAgIH1cbiAgICBnZnguc3Ryb2tlUGF0aCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kQ2FyZEF0KHB4OiBudW1iZXIsIHB5OiBudW1iZXIpOiBzdHJpbmcgfCBudWxsIHtcbiAgICBmb3IgKGNvbnN0IFtpZCwgY2FyZF0gb2YgdGhpcy5jYXJkcy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IGJvdW5kcyA9IGNhcmQuY29udGFpbmVyLmdldEJvdW5kcygpO1xuICAgICAgaWYgKGJvdW5kcy5jb250YWlucyhweCwgcHkpKSB7XG4gICAgICAgIHJldHVybiBpZDtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIHNwYXduSW5rQnVyc3QoY3g6IG51bWJlciwgY3k6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5zdGFtcENvbnRhaW5lcikgcmV0dXJuO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDE2ICsgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0wLjE1LCAwLjE1KTtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oNTAsIDE0NSk7XG4gICAgICBjb25zdCBkb3QgPSB0aGlzLmFkZC5jaXJjbGUoY3gsIGN5LCBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMi41LCA1LjUpLCAweGI4MjQxZSwgMC45KTtcbiAgICAgIHRoaXMuc3RhbXBDb250YWluZXIuYWRkKGRvdCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBkb3QsXG4gICAgICAgIHg6IGN4ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCxcbiAgICAgICAgeTogY3kgKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMyxcbiAgICAgICAgZHVyYXRpb246IFBoYXNlci5NYXRoLkJldHdlZW4oMjgwLCA0ODApLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IENhc2VEZWZpbml0aW9uLCBFdmlkZW5jZU5vZGUsIEdhbWVTdGF0ZVNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZENhbGxiYWNrcyB7XG4gIG9uU3RhcnRHYW1lOiAoKSA9PiB2b2lkO1xuICBvbkRpc21pc3NUdXRvcmlhbDogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RQcmljZU9wdGlvbjogKG9wdGlvbklkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uUHVibGlzaENsaWNrOiAoKSA9PiB2b2lkO1xuICBvbkxpYmVsQ2hvaWNlOiAoY2hvaWNlSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25MaWJlbFRpbWVvdXQ6ICgpID0+IHZvaWQ7XG4gIG9uUHJlc3NDbGVhcmVkOiAoKSA9PiB2b2lkO1xuICBvblByZXNzVGltZW91dDogKCkgPT4gdm9pZDtcbiAgb25HZWFyQ2xpY2s6ICgpID0+IHZvaWQ7XG4gIG9uTmV4dENhc2U6ICgpID0+IHZvaWQ7XG4gIG9uUmV0cnk6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgZGVza1BhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rlc2stcGFuZWwnKSE7XG4gIHByaXZhdGUgdHV0b3JpYWxNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBsaWJlbE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xpYmVsLW1vZGFsJykhO1xuICBwcml2YXRlIHByZXNzTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJlc3MtbW9kYWwnKSE7XG4gIHByaXZhdGUgbmV3c3BhcGVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmV3c3BhcGVyLW1vZGFsJykhO1xuICBwcml2YXRlIGdhbWVvdmVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItbW9kYWwnKSE7XG4gIHByaXZhdGUgbmV3c1RpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCduZXdzLXRpY2tlcicpITtcblxuICBwcml2YXRlIGh1ZENhc2VOdW0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNhc2UtbnVtJykhO1xuICBwcml2YXRlIGh1ZENhc2VOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jYXNlLW5hbWUnKSE7XG4gIHByaXZhdGUgaHVkU2hhcmVQY3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNoYXJlLXBjdCcpITtcbiAgcHJpdmF0ZSBodWRTaGFyZVN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2hhcmUtc3ViJykhO1xuICBwcml2YXRlIG1ldGVyTmVlZGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGVyLW5lZWRsZScpITtcbiAgcHJpdmF0ZSBodWRDcmVkU2VhbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNyZWQtc2VhbHMnKSE7XG4gIHByaXZhdGUgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG5cbiAgcHJpdmF0ZSB0YWJEb3NzaWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhYi1kb3NzaWVyJykhO1xuICBwcml2YXRlIHRhYlByaWNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItcHJpY2VzJykhO1xuICBwcml2YXRlIHBhbmVsRG9zc2llclZpZXcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGFuZWwtZG9zc2llci12aWV3JykhO1xuICBwcml2YXRlIHBhbmVsUHJpY2VzVmlldyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwYW5lbC1wcmljZXMtdmlldycpITtcblxuICBwcml2YXRlIGRvc3NpZXJUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9zc2llci10YWcnKSE7XG4gIHByaXZhdGUgZG9zc2llclRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rvc3NpZXItdGl0bGUnKSE7XG4gIHByaXZhdGUgZG9zc2llclJvbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9zc2llci1yb2xlJykhO1xuICBwcml2YXRlIGRvc3NpZXJOb3RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rvc3NpZXItbm90ZScpITtcbiAgcHJpdmF0ZSBkb3NzaWVyQ2x1ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb3NzaWVyLWNsdWUnKSE7XG4gIHByaXZhdGUgY2hrTGlua3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hrLWxpbmtzJykhO1xuICBwcml2YXRlIGNoa1ByaWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Noay1wcmljZScpITtcbiAgcHJpdmF0ZSBjaGtTaGFyZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstc2hhcmUnKSE7XG5cbiAgcHJpdmF0ZSBwcmljZUdvb2ROYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ByaWNlLWdvb2QtbmFtZScpITtcbiAgcHJpdmF0ZSBwcmljZUNvbXBWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJpY2UtY29tcC12YWwnKSE7XG4gIHByaXZhdGUgcHJpY2VNb25vVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ByaWNlLW1vbm8tdmFsJykhO1xuICBwcml2YXRlIHByaWNlQ29tcEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcmljZS1jb21wLWJhcicpITtcbiAgcHJpdmF0ZSBwcmljZU1vbm9CYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJpY2UtbW9uby1iYXInKSE7XG4gIHByaXZhdGUgcHJpY2VRdWVzdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcmljZS1xdWVzdGlvbicpITtcbiAgcHJpdmF0ZSBwcmljZU9wdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJpY2Utb3B0aW9ucycpITtcbiAgcHJpdmF0ZSBwcmljZUNlcnRpZmllZEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcmljZS1jZXJ0aWZpZWQtYmFubmVyJykhO1xuICBwcml2YXRlIGJ0blB1Ymxpc2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXB1Ymxpc2gnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGxpYmVsVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGliZWwtdGl0bGUnKSE7XG4gIHByaXZhdGUgbGliZWxDbGFpbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsaWJlbC1jbGFpbScpITtcbiAgcHJpdmF0ZSBsaWJlbENob2ljZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGliZWwtY2hvaWNlcycpITtcbiAgcHJpdmF0ZSBsaWJlbFRpbWVyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsaWJlbC10aW1lci1maWxsJykhO1xuXG4gIHByaXZhdGUgcHJlc3NHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ByZXNzLWdyaWQnKSE7XG4gIHByaXZhdGUgcHJlc3NUaW1lckZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJlc3MtdGltZXItZmlsbCcpITtcblxuICBwcml2YXRlIHBhcGVySGVhZGxpbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGFwZXItaGVhZGxpbmUnKSE7XG4gIHByaXZhdGUgcGFwZXJBY3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGFwZXItYWN0JykhO1xuICBwcml2YXRlIHBhcGVyU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwYXBlci1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGJ0bk5leHRDYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LWNhc2UnKSE7XG5cbiAgcHJpdmF0ZSB0aWNrZXJUaW1lciA9IDA7XG4gIHByaXZhdGUgYWN0aXZlVGltZXJLaW5kOiAnbm9uZScgfCAnbGliZWwnIHwgJ3ByZXNzJyA9ICdub25lJztcbiAgcHJpdmF0ZSB0aW1lclJlbWFpbmluZyA9IDA7XG4gIHByaXZhdGUgdGltZXJEdXJhdGlvbiA9IDE7XG4gIHByaXZhdGUgamFtbWVkR2VhcnMgPSBuZXcgU2V0PG51bWJlcj4oKTtcblxuICBjb25zdHJ1Y3RvcihjYWxsYmFja3M6IEh1ZENhbGxiYWNrcykge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHRyaWdnZXJTdGFydCA9ICgpID0+IHtcbiAgICAgIGlmICghdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXJ0R2FtZSgpO1xuICAgICAgfVxuICAgIH07XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdHJpZ2dlclN0YXJ0KCk7XG4gICAgfSk7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0cmlnZ2VyU3RhcnQpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICgoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykgJiYgIXRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0cmlnZ2VyU3RhcnQoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHV0b3JpYWwtb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnR1dG9yaWFsTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkRpc21pc3NUdXRvcmlhbCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy50dXRvcmlhbE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ01VVEUnIDogJ1NGWCc7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRhYkRvc3NpZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnN3aXRjaFRhYignZG9zc2llcicpKTtcbiAgICB0aGlzLnRhYlByaWNlcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc3dpdGNoVGFiKCdwcmljZXMnKSk7XG5cbiAgICB0aGlzLmJ0blB1Ymxpc2guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuYnRuUHVibGlzaC5kaXNhYmxlZCkge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblB1Ymxpc2hDbGljaygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5OZXh0Q2FzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMubmV3c3BhcGVyTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbk5leHRDYXNlKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJldHJ5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5nYW1lb3Zlck1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25SZXRyeSgpO1xuICAgIH0pO1xuICB9XG5cbiAgc3dpdGNoVGFiKHRhYjogJ2Rvc3NpZXInIHwgJ3ByaWNlcycpOiB2b2lkIHtcbiAgICBjb25zdCBpc0Rvc3NpZXIgPSB0YWIgPT09ICdkb3NzaWVyJztcbiAgICB0aGlzLnRhYkRvc3NpZXIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgaXNEb3NzaWVyKTtcbiAgICB0aGlzLnRhYlByaWNlcy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhaXNEb3NzaWVyKTtcbiAgICB0aGlzLnBhbmVsRG9zc2llclZpZXcuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzRG9zc2llcik7XG4gICAgdGhpcy5wYW5lbFByaWNlc1ZpZXcuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNEb3NzaWVyKTtcbiAgfVxuXG4gIHNob3dUaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmRlc2tQYW5lbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmhpZGVBbGxNb2RhbHMoKTtcbiAgfVxuXG4gIHNob3dHYW1lcGxheShzaG93QnJpZWZpbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmRlc2tQYW5lbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmhpZGVBbGxNb2RhbHMoKTtcbiAgICBpZiAoc2hvd0JyaWVmaW5nKSB7XG4gICAgICB0aGlzLnR1dG9yaWFsTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgaGlkZUFsbE1vZGFscygpOiB2b2lkIHtcbiAgICB0aGlzLnR1dG9yaWFsTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5saWJlbE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMucHJlc3NNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm5ld3NwYXBlck1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZ2FtZW92ZXJNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFjdGl2ZVRpbWVyS2luZCA9ICdub25lJztcbiAgfVxuXG4gIHJlbmRlckNhc2UoY2FzZURlZjogQ2FzZURlZmluaXRpb24sIHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuaHVkQ2FzZU51bS50ZXh0Q29udGVudCA9IGBDQVNFICR7Y2FzZURlZi5pbmRleCArIDF9IC8gM2A7XG4gICAgdGhpcy5odWRDYXNlTmFtZS50ZXh0Q29udGVudCA9IGNhc2VEZWYuc2hvcnRUaXRsZTtcbiAgICB0aGlzLnN3aXRjaFRhYignZG9zc2llcicpO1xuXG4gICAgLy8gUmVuZGVyIFByaWNlIEF1ZGl0IHBhbmVsXG4gICAgY29uc3QgcGEgPSBjYXNlRGVmLnByaWNlQXVkaXQ7XG4gICAgdGhpcy5wcmljZUdvb2ROYW1lLnRleHRDb250ZW50ID0gcGEuZ29vZE5hbWU7XG4gICAgdGhpcy5wcmljZUNvbXBWYWwudGV4dENvbnRlbnQgPSBwYS5jb21wZXRpdGl2ZVByaWNlTGFiZWw7XG4gICAgdGhpcy5wcmljZU1vbm9WYWwudGV4dENvbnRlbnQgPSBwYS5tb25vcG9seVByaWNlTGFiZWw7XG4gICAgdGhpcy5wcmljZUNvbXBCYXIuc3R5bGUud2lkdGggPSBgJHtwYS5jb21wZXRpdGl2ZUJhclBjdH0lYDtcbiAgICB0aGlzLnByaWNlTW9ub0Jhci5zdHlsZS53aWR0aCA9IGAke3BhLm1vbm9wb2x5QmFyUGN0fSVgO1xuICAgIHRoaXMucHJpY2VRdWVzdGlvbi50ZXh0Q29udGVudCA9IHBhLnF1ZXN0aW9uO1xuXG4gICAgdGhpcy5wcmljZU9wdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBvcHQgb2YgcGEub3B0aW9ucykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2F1ZGl0LW9wdC1idG4nO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gb3B0LmxhYmVsO1xuICAgICAgYnRuLmRhdGFzZXQub3B0SWQgPSBvcHQuaWQ7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdFByaWNlT3B0aW9uKG9wdC5pZCkpO1xuICAgICAgdGhpcy5wcmljZU9wdGlvbnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZVN0YXRlKGNhc2VEZWYsIHN0YXRlKTtcbiAgfVxuXG4gIHVwZGF0ZVN0YXRlKGNhc2VEZWY6IENhc2VEZWZpbml0aW9uLCBzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICAvLyBCcmFzcyBNYXJrZXQtU2hhcmUgTWV0ZXIgbmVlZGxlICgtODJkZWcgYXQgMCUsICs4MmRlZyBhdCAxMDAlKVxuICAgIGNvbnN0IGNsYW1wZWRQY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHN0YXRlLm1hcmtldFNoYXJlUGN0KSk7XG4gICAgY29uc3QgYW5nbGUgPSAtODIgKyAoY2xhbXBlZFBjdCAvIDEwMCkgKiAxNjQ7XG4gICAgdGhpcy5tZXRlck5lZWRsZS5zZXRBdHRyaWJ1dGUoJ3RyYW5zZm9ybScsIGByb3RhdGUoJHthbmdsZS50b0ZpeGVkKDEpfSA0MCA0MClgKTtcbiAgICB0aGlzLmh1ZFNoYXJlUGN0LnRleHRDb250ZW50ID0gYCR7Y2xhbXBlZFBjdH0lYDtcbiAgICBjb25zdCBpc01vbm9wb2x5ID0gY2xhbXBlZFBjdCA+PSBjYXNlRGVmLm1vbm9wb2x5VGhyZXNob2xkUGN0O1xuICAgIHRoaXMuaHVkU2hhcmVQY3QuY2xhc3NMaXN0LnRvZ2dsZSgnbW9ub3BvbHknLCBpc01vbm9wb2x5KTtcbiAgICB0aGlzLmh1ZFNoYXJlU3ViLnRleHRDb250ZW50ID0gaXNNb25vcG9seSA/ICdNT05PUE9MWSBQUk9WRU4hJyA6IGBTSEFSRSAoJHtjYXNlRGVmLm1vbm9wb2x5VGhyZXNob2xkUGN0fSUgTElNSVQpYDtcblxuICAgIC8vIENyZWRpYmlsaXR5IHNlYWxzXG4gICAgY29uc3QgZG90cyA9IHRoaXMuaHVkQ3JlZFNlYWxzLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zZWFsLWRvdCcpO1xuICAgIGRvdHMuZm9yRWFjaCgoZG90LCBpZHgpID0+IHtcbiAgICAgIGRvdC5jbGFzc0xpc3QudG9nZ2xlKCdsb3N0JywgaWR4ID49IHN0YXRlLmxpdmVzKTtcbiAgICB9KTtcblxuICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuc2NvcmUpO1xuXG4gICAgLy8gQ2hlY2tsaXN0IHN0YXR1c2VzXG4gICAgdGhpcy5jaGtMaW5rcy50ZXh0Q29udGVudCA9IGAke3N0YXRlLmxpbmtlZElkcy5sZW5ndGh9IC8gJHtzdGF0ZS5yZXF1aXJlZExpbmtDb3VudH1gO1xuICAgIHRoaXMuY2hrTGlua3MuY2xhc3NMaXN0LnRvZ2dsZSgnZG9uZScsIHN0YXRlLmxpbmtlZElkcy5sZW5ndGggPj0gc3RhdGUucmVxdWlyZWRMaW5rQ291bnQpO1xuXG4gICAgdGhpcy5jaGtQcmljZS50ZXh0Q29udGVudCA9IHN0YXRlLnByaWNlQXVkaXRDZXJ0aWZpZWQgPyAnQ0VSVElGSUVEJyA6ICdQRU5ESU5HJztcbiAgICB0aGlzLmNoa1ByaWNlLmNsYXNzTGlzdC50b2dnbGUoJ2RvbmUnLCBzdGF0ZS5wcmljZUF1ZGl0Q2VydGlmaWVkKTtcblxuICAgIHRoaXMuY2hrU2hhcmUudGV4dENvbnRlbnQgPSBgJHtjbGFtcGVkUGN0fSUgLyAke2Nhc2VEZWYubW9ub3BvbHlUaHJlc2hvbGRQY3R9JWA7XG4gICAgdGhpcy5jaGtTaGFyZS5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgaXNNb25vcG9seSk7XG5cbiAgICAvLyBQcmljZSBBdWRpdCBjZXJ0aWZpZWQgYmFubmVyXG4gICAgdGhpcy5wcmljZUNlcnRpZmllZEJhbm5lci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc3RhdGUucHJpY2VBdWRpdENlcnRpZmllZCk7XG4gICAgY29uc3Qgb3B0QnV0dG9ucyA9IHRoaXMucHJpY2VPcHRpb25zLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuYXVkaXQtb3B0LWJ0bicpO1xuICAgIG9wdEJ1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uZGlzYWJsZWQgPSBzdGF0ZS5wcmljZUF1ZGl0Q2VydGlmaWVkO1xuICAgICAgaWYgKHN0YXRlLnByaWNlQXVkaXRDZXJ0aWZpZWQpIHtcbiAgICAgICAgY29uc3Qgb3B0ID0gY2FzZURlZi5wcmljZUF1ZGl0Lm9wdGlvbnMuZmluZCgobykgPT4gby5pZCA9PT0gYnRuLmRhdGFzZXQub3B0SWQpO1xuICAgICAgICBpZiAob3B0Py5jb3JyZWN0KSBidG4uY2xhc3NMaXN0LmFkZCgnc2VsZWN0ZWQnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFB1Ymxpc2ggRXhwb3NcdTAwRTkgYnV0dG9uXG4gICAgdGhpcy5idG5QdWJsaXNoLmRpc2FibGVkID0gIXN0YXRlLmNhblB1Ymxpc2g7XG4gICAgdGhpcy5idG5QdWJsaXNoLmNsYXNzTGlzdC50b2dnbGUoJ3JlYWR5Jywgc3RhdGUuY2FuUHVibGlzaCk7XG4gICAgaWYgKHN0YXRlLmNhblB1Ymxpc2gpIHtcbiAgICAgIHRoaXMuYnRuUHVibGlzaC50ZXh0Q29udGVudCA9ICdcdTI2MDUgUFVCTElTSCBFWFBPU1x1MDBDOSBcdTI2MDUnO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUubGlua2VkSWRzLmxlbmd0aCA+PSBzdGF0ZS5yZXF1aXJlZExpbmtDb3VudCAmJiAhc3RhdGUucHJpY2VBdWRpdENlcnRpZmllZCkge1xuICAgICAgdGhpcy5idG5QdWJsaXNoLnRleHRDb250ZW50ID0gJ0NFUlRJRlkgUFJJQ0UgQVVESVQgVEFCJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5QdWJsaXNoLnRleHRDb250ZW50ID0gJ0NPTVBMRVRFIEFVRElUIFRPIFBVQkxJU0gnO1xuICAgIH1cbiAgfVxuXG4gIHNob3dOb2RlRG9zc2llcihub2RlOiBFdmlkZW5jZU5vZGUsIGlzTGlua2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5kb3NzaWVyVGFnLmNsYXNzTmFtZSA9ICdkb3NzaWVyLXRhZyc7XG4gICAgaWYgKGlzTGlua2VkKSB7XG4gICAgICB0aGlzLmRvc3NpZXJUYWcuY2xhc3NMaXN0LmFkZCgnbGlua2VkJyk7XG4gICAgICB0aGlzLmRvc3NpZXJUYWcudGV4dENvbnRlbnQgPSBgTElOS0VEIFx1MjAyMiAke25vZGUubGlua0JhZGdlfWA7XG4gICAgfSBlbHNlIGlmIChub2RlLmtpbmQgPT09ICdkZWNveScpIHtcbiAgICAgIHRoaXMuZG9zc2llclRhZy5jbGFzc0xpc3QuYWRkKCdkZWNveScpO1xuICAgICAgdGhpcy5kb3NzaWVyVGFnLnRleHRDb250ZW50ID0gJ1ZFUklGWSBDQVJFRlVMTFknO1xuICAgIH0gZWxzZSBpZiAobm9kZS5raW5kID09PSAncGFyZW50Jykge1xuICAgICAgdGhpcy5kb3NzaWVyVGFnLnRleHRDb250ZW50ID0gJ1BBUkVOVCBUUlVTVCBUQVJHRVQnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRvc3NpZXJUYWcudGV4dENvbnRlbnQgPSAnVU5BVURJVEVEIExFQUQnO1xuICAgIH1cblxuICAgIHRoaXMuZG9zc2llclRpdGxlLnRleHRDb250ZW50ID0gbm9kZS5uYW1lO1xuICAgIHRoaXMuZG9zc2llclJvbGUudGV4dENvbnRlbnQgPSBub2RlLnJvbGU7XG4gICAgdGhpcy5kb3NzaWVyTm90ZS50ZXh0Q29udGVudCA9IG5vZGUubGVkZ2VyRXhjZXJwdDtcbiAgICB0aGlzLmRvc3NpZXJDbHVlLnRleHRDb250ZW50ID0gbm9kZS5vd25lcnNoaXBDbHVlO1xuICB9XG5cbiAgc2hvd1RpY2tlcihtZXNzYWdlOiBzdHJpbmcsIHRvbmU6ICdpbmZvJyB8ICdzdWNjZXNzJyB8ICdlcnJvcicgPSAnaW5mbycpOiB2b2lkIHtcbiAgICB0aGlzLm5ld3NUaWNrZXIudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMubmV3c1RpY2tlci5jbGFzc05hbWUgPSBgdmlzaWJsZSAke3RvbmV9YDtcbiAgICB0aGlzLnRpY2tlclRpbWVyID0gMy44O1xuICB9XG5cbiAgb3BlbkxpYmVsTW9kYWwoY2FzZURlZjogQ2FzZURlZmluaXRpb24pOiB2b2lkIHtcbiAgICBjb25zdCBsaWJlbCA9IGNhc2VEZWYubGliZWw7XG4gICAgdGhpcy5saWJlbFRpdGxlLnRleHRDb250ZW50ID0gbGliZWwudGl0bGU7XG4gICAgdGhpcy5saWJlbENsYWltLnRleHRDb250ZW50ID0gbGliZWwuY2xhaW07XG4gICAgdGhpcy5saWJlbENob2ljZXMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IGNob2ljZSBvZiBsaWJlbC5jaG9pY2VzKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnbGliZWwtYnRuJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGNob2ljZS5sYWJlbDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5saWJlbE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICB0aGlzLmFjdGl2ZVRpbWVyS2luZCA9ICdub25lJztcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25MaWJlbENob2ljZShjaG9pY2UuaWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmxpYmVsQ2hvaWNlcy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIHRoaXMuYWN0aXZlVGltZXJLaW5kID0gJ2xpYmVsJztcbiAgICB0aGlzLnRpbWVyRHVyYXRpb24gPSBsaWJlbC50aW1lTGltaXRTZWM7XG4gICAgdGhpcy50aW1lclJlbWFpbmluZyA9IGxpYmVsLnRpbWVMaW1pdFNlYztcbiAgICB0aGlzLmxpYmVsVGltZXJGaWxsLnN0eWxlLndpZHRoID0gJzEwMCUnO1xuICAgIHRoaXMubGliZWxNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIG9wZW5QcmVzc1NhYm90YWdlTW9kYWwodGltZUxpbWl0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnByZXNzR3JpZC5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLmphbW1lZEdlYXJzID0gbmV3IFNldChbMCwgMSwgMiwgM10pO1xuICAgIGNvbnN0IGxhYmVscyA9IFsnSU5LIFJPTExFUiBBJywgJ0ZFRUQgR0VBUiBCJywgJ1RZUEUgRFJVTSBDJywgJ0ZPTERJTkcgR0VBUiBEJ107XG5cbiAgICBsYWJlbHMuZm9yRWFjaCgobGFiZWwsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc2xvdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgc2xvdC5jbGFzc05hbWUgPSAnZ2Vhci1zbG90IGphbW1lZCc7XG4gICAgICBzbG90LnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIHNsb3QuaW5uZXJIVE1MID0gYFxuICAgICAgICA8aW1nIGNsYXNzPVwiZ2Vhci1pbWdcIiBzcmM9XCJhc3NldHMvc3ByaXRlcy9icmFzc19nZWFyLnBuZ1wiIGFsdD1cIiR7bGFiZWx9XCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZ2Vhci1sYWJlbFwiPkpBTU1FRCBcdTIwMTQgVEFQIFRPIENMRUFSPC9zcGFuPlxuICAgICAgYDtcbiAgICAgIHNsb3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmICghdGhpcy5qYW1tZWRHZWFycy5oYXMoaWR4KSkgcmV0dXJuO1xuICAgICAgICB0aGlzLmphbW1lZEdlYXJzLmRlbGV0ZShpZHgpO1xuICAgICAgICBzbG90LmNsYXNzTGlzdC5yZW1vdmUoJ2phbW1lZCcpO1xuICAgICAgICBzbG90LmNsYXNzTGlzdC5hZGQoJ2NsZWFyZWQnKTtcbiAgICAgICAgY29uc3QgbGJsID0gc2xvdC5xdWVyeVNlbGVjdG9yKCcuZ2Vhci1sYWJlbCcpO1xuICAgICAgICBpZiAobGJsKSBsYmwudGV4dENvbnRlbnQgPSAnXHUyNzEzIFJPTExFUiBDTEVBUic7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uR2VhckNsaWNrKCk7XG5cbiAgICAgICAgaWYgKHRoaXMuamFtbWVkR2VhcnMuc2l6ZSA9PT0gMCkge1xuICAgICAgICAgIHRoaXMuYWN0aXZlVGltZXJLaW5kID0gJ25vbmUnO1xuICAgICAgICAgIHRoaXMucHJlc3NNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblByZXNzQ2xlYXJlZCgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIHRoaXMucHJlc3NHcmlkLmFwcGVuZENoaWxkKHNsb3QpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hY3RpdmVUaW1lcktpbmQgPSAncHJlc3MnO1xuICAgIHRoaXMudGltZXJEdXJhdGlvbiA9IHRpbWVMaW1pdFNlYztcbiAgICB0aGlzLnRpbWVyUmVtYWluaW5nID0gdGltZUxpbWl0U2VjO1xuICAgIHRoaXMucHJlc3NUaW1lckZpbGwuc3R5bGUud2lkdGggPSAnMTAwJSc7XG4gICAgdGhpcy5wcmVzc01vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgY2xvc2VBY3RpdmVPYnN0YWNsZSgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVRpbWVyS2luZCA9ICdub25lJztcbiAgICB0aGlzLmxpYmVsTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5wcmVzc01vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgc2hvd05ld3NwYXBlclZpY3RvcnkoY2FzZURlZjogQ2FzZURlZmluaXRpb24sIGlzRmluYWxDYXNlOiBib29sZWFuLCB0b3RhbFNjb3JlOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnBhcGVySGVhZGxpbmUudGV4dENvbnRlbnQgPSBjYXNlRGVmLmhlYWRsaW5lO1xuICAgIHRoaXMucGFwZXJBY3QudGV4dENvbnRlbnQgPSBjYXNlRGVmLnVubG9ja2VkQWN0O1xuICAgIHRoaXMucGFwZXJTdW1tYXJ5LnRleHRDb250ZW50ID0gaXNGaW5hbENhc2VcbiAgICAgID8gYCR7Y2FzZURlZi5uZXdzcGFwZXJTdW1tYXJ5fSBGaW5hbCBNdWNrcmFrZXIgRWRpdGlvbiBTY29yZTogJHt0b3RhbFNjb3JlfSBwdHMuYFxuICAgICAgOiBjYXNlRGVmLm5ld3NwYXBlclN1bW1hcnk7XG4gICAgdGhpcy5idG5OZXh0Q2FzZS50ZXh0Q29udGVudCA9IGlzRmluYWxDYXNlID8gJ1BMQVkgQUdBSU4gKE5FVyBFRElUSU9OKScgOiAnT1BFTiBORVhUIENBU0UgRklMRSc7XG4gICAgdGhpcy5uZXdzcGFwZXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHNob3dHYW1lT3ZlcihzY29yZTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5oaWRlQWxsTW9kYWxzKCk7XG4gICAgY29uc3QgZGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1kZXNjJyk7XG4gICAgaWYgKGRlc2MpIHtcbiAgICAgIGRlc2MudGV4dENvbnRlbnQgPSBgRmFsc2UgYWNjdXNhdGlvbnMgYW5kIHVuYW5zd2VyZWQgY29ycG9yYXRlIGNoYWxsZW5nZXMgY29zdCB5b3VyIHByZXNzIGl0cyBjcmVkaWJpbGl0eSAoU2NvcmU6ICR7c2NvcmV9KS4gUmUtb3BlbiB0aGUgbGVkZ2VycyBhbmQgZXhwb3NlIHRoZSB0cnVzdCFgO1xuICAgIH1cbiAgICB0aGlzLmdhbWVvdmVyTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBzdGVwVGltZXJzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50aWNrZXJUaW1lciA+IDApIHtcbiAgICAgIHRoaXMudGlja2VyVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy50aWNrZXJUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMubmV3c1RpY2tlci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYWN0aXZlVGltZXJLaW5kICE9PSAnbm9uZScpIHtcbiAgICAgIHRoaXMudGltZXJSZW1haW5pbmcgPSBNYXRoLm1heCgwLCB0aGlzLnRpbWVyUmVtYWluaW5nIC0gZHQpO1xuICAgICAgY29uc3QgcGN0ID0gKHRoaXMudGltZXJSZW1haW5pbmcgLyBNYXRoLm1heCgwLjAxLCB0aGlzLnRpbWVyRHVyYXRpb24pKSAqIDEwMDtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZVRpbWVyS2luZCA9PT0gJ2xpYmVsJykge1xuICAgICAgICB0aGlzLmxpYmVsVGltZXJGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0LnRvRml4ZWQoMSl9JWA7XG4gICAgICAgIGlmICh0aGlzLnRpbWVyUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICB0aGlzLmFjdGl2ZVRpbWVyS2luZCA9ICdub25lJztcbiAgICAgICAgICB0aGlzLmxpYmVsTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25MaWJlbFRpbWVvdXQoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVRpbWVyS2luZCA9PT0gJ3ByZXNzJykge1xuICAgICAgICB0aGlzLnByZXNzVGltZXJGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0LnRvRml4ZWQoMSl9JWA7XG4gICAgICAgIGlmICh0aGlzLnRpbWVyUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICB0aGlzLmFjdGl2ZVRpbWVyS2luZCA9ICdub25lJztcbiAgICAgICAgICB0aGlzLnByZXNzTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25QcmVzc1RpbWVvdXQoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUM0RG5CLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQSxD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cUJBQXFCLEtBQUs7QUFBQSxRQUMxQjtBQUFBLFFBQ0EsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixRQUFRO0FBQUEsVUFDTixnQkFBZ0IsS0FBSztBQUFBLFVBQ3JCLGFBQWEsS0FBSztBQUFBLFFBQ3BCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUF3QjtBQUM5QixVQUFJLE9BQU8sTUFBTTtBQUNmLGVBQU8sS0FBSyxRQUFRLEtBQUssWUFBWTtBQUFBLE1BQ3ZDO0FBQUEsSUFDRjtBQUFBLElBRVEsdUJBQTZCO0FBQ25DLGFBQU8sT0FBTztBQUFBLFFBQ1osT0FBTyxLQUFLLFlBQVk7QUFBQSxRQUN4QixLQUFLLENBQUMsWUFBb0I7QUFDeEIsZ0JBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsZ0JBQU0sS0FBSyxVQUFVO0FBQ3JCLG1CQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixpQkFBSyxNQUFNLGVBQWUsRUFBRTtBQUM1QixpQkFBSyxJQUFJLFdBQVcsRUFBRTtBQUFBLFVBQ3hCO0FBQ0EsZUFBSyxnQkFBZ0I7QUFBQSxRQUN2QjtBQUFBLFFBQ0EsT0FBTyxNQUFNO0FBQ1gsZUFBSyxTQUFTO0FBQUEsUUFDaEI7QUFBQSxRQUNBLFFBQVEsTUFBTTtBQUNaLGVBQUssU0FBUztBQUFBLFFBQ2hCO0FBQUEsUUFDQSxXQUFXLE1BQU0sS0FBSyxVQUFVO0FBQUEsUUFDaEMsY0FBYyxDQUFDLFFBQWdCLFNBQWlCLEtBQUssYUFBYSxRQUFRLElBQUk7QUFBQSxRQUM5RSxtQkFBbUIsQ0FBQyxhQUFzQixLQUFLLGtCQUFrQixRQUFRO0FBQUEsUUFDekUsZUFBZSxNQUFNLEtBQUssY0FBYztBQUFBLFFBQ3hDLHdCQUF3QixNQUFNO0FBQzVCLGNBQUksS0FBSyxtQkFBbUIsU0FBUztBQUNuQyxrQkFBTSxLQUFLLEtBQUssWUFBWSxNQUFNLFFBQVEsS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPO0FBQy9ELGlCQUFLLElBQUksb0JBQW9CO0FBQzdCLGdCQUFJLEdBQUksTUFBSyxrQkFBa0IsR0FBRyxFQUFFO0FBQUEsVUFDdEMsV0FBVyxLQUFLLG1CQUFtQixTQUFTO0FBQzFDLGlCQUFLLElBQUksb0JBQW9CO0FBQzdCLGlCQUFLLG1CQUFtQjtBQUFBLFVBQzFCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE1BQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxPQUFLLElBQUksS0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
