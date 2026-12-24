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

  // ../tmp/pf-build-phaser-shim-41UgrM/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-41UgrM/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/data/content.ts
  var TOTAL_MONTHS = 50;
  var SECONDS_PER_MONTH = 2.6;
  var PHASES = [
    { index: 0, startMonth: 0, endMonth: 13, label: "Phase I \xB7 Talks & Sanctions (1990\u201391)" },
    { index: 1, startMonth: 13, endMonth: 27, label: "Phase II \xB7 CODESA Negotiations (1991\u201392)" },
    { index: 2, startMonth: 27, endMonth: 44, label: "Phase III \xB7 Constitutional Design (1993)" },
    { index: 3, startMonth: 44, endMonth: 50, label: "Phase IV \xB7 Road to April 1994 Ballot" }
  ];
  var PILLAR_LABELS = {
    bill_of_rights: "Bill of Rights",
    proportional_rep: "Proportional Representation",
    constitutional_court: "Independent Constitutional Court",
    labor_accord: "Economic & Labor Accord",
    truth_reconciliation: "Truth & Reconciliation Mandate"
  };
  var REGIONS = [
    {
      id: "western_cape",
      name: "Western Cape",
      subtitle: "Civic & Parliamentary Forums",
      nx: 0.305,
      ny: 0.8,
      neighbors: ["northern_karoo", "eastern_cape"]
    },
    {
      id: "northern_karoo",
      name: "Northern Karoo",
      subtitle: "Interior & Mining Corridor",
      nx: 0.405,
      ny: 0.6,
      neighbors: ["western_cape", "eastern_cape", "witwatersrand"]
    },
    {
      id: "eastern_cape",
      name: "Eastern Cape",
      subtitle: "Coastal Union & Civic Hubs",
      nx: 0.545,
      ny: 0.77,
      neighbors: ["western_cape", "northern_karoo", "kwazulu_natal"]
    },
    {
      id: "witwatersrand",
      name: "Witwatersrand",
      subtitle: "CODESA & Industrial Heartland",
      nx: 0.61,
      ny: 0.41,
      neighbors: ["northern_karoo", "kwazulu_natal", "northern_frontier"]
    },
    {
      id: "kwazulu_natal",
      name: "KwaZulu-Natal",
      subtitle: "Midlands & Coastal Communities",
      nx: 0.72,
      ny: 0.57,
      neighbors: ["eastern_cape", "witwatersrand", "northern_frontier"]
    },
    {
      id: "northern_frontier",
      name: "Northern Frontier",
      subtitle: "Rural & Regional Councils",
      nx: 0.695,
      ny: 0.24,
      neighbors: ["witwatersrand", "kwazulu_natal"]
    }
  ];
  var ACTIONS = [
    {
      id: "committee",
      name: "Peace Committee",
      shortLabel: "Defuse + Safe Zone",
      iconPath: "assets/sprites/token_committee.png",
      textureKey: "token_committee",
      cost: 1,
      cooldownSec: 4,
      description: "Steady hotspot defusal and establishes a local Safe Zone.",
      hotkey: "1"
    },
    {
      id: "broadcast",
      name: "Emergency Broadcast",
      shortLabel: "Calm Rumors Area",
      iconPath: "assets/sprites/token_broadcast.png",
      textureKey: "token_broadcast",
      cost: 1,
      cooldownSec: 6,
      description: "Calms rumors in the region and neighboring provinces, halting spread.",
      hotkey: "2"
    },
    {
      id: "elder",
      name: "Respected Elders",
      shortLabel: "Ceasefire + Unity",
      iconPath: "assets/sprites/token_elder.png",
      textureKey: "token_elder",
      cost: 2,
      cooldownSec: 10,
      description: "High-impact ceasefire mediation; resolves major flashpoints and lifts Unity.",
      hotkey: "3"
    },
    {
      id: "observer",
      name: "Intl. Observers",
      shortLabel: "Trust + Stabilize",
      iconPath: "assets/sprites/token_observer.png",
      textureKey: "token_observer",
      cost: 2,
      cooldownSec: 11,
      description: "Deploys unarmed international monitors to boost Trust and shield hotspots.",
      hotkey: "4"
    }
  ];
  var FLASHPOINT_TEMPLATES = {
    rumor_panic: {
      label: "Rumor Panic",
      titles: ["False Ballot Rumors", "Township Curfew Panic", "Radio Disinformation"],
      color: 15114042
    },
    economic_strike: {
      label: "Economic Strike",
      titles: ["Mineworker Walkout", "Transit & Port Strike", "Factory Wage Deadlock"],
      color: 14248760
    },
    disruptor_rally: {
      label: "Disruptor Rally",
      titles: ["Hardliner Rally", "Anti-Talks March", "Provocateur Convoy"],
      color: 13187899
    },
    regional_clash: {
      label: "Regional Flashpoint",
      titles: ["Hostel-Community Tension", "Border Checkpoint Clash", "Election Boycott Flare"],
      color: 12070459
    }
  };
  var DILEMMAS = [
    {
      id: "sanctions_opening",
      triggerMonth: 6,
      dateLabel: "August 1990",
      phaseLabel: "Phase I \xB7 Talks & Sanctions",
      title: "Sanctions Relief & Preliminary Accord",
      speaker: "Dr. Lerato Ndlovu \xB7 Economic Transition Envoy",
      quote: "\u201CForeign markets are waiting on our signal. Lift sanctions too early and delegates lose leverage; hold them too rigidly and job losses will ignite the townships.\u201D",
      context: "Preliminary talks have opened following the release of political prisoners. International partners ask for a clear roadmap tying phased sanctions relief to verified negotiation milestones.",
      choices: [
        {
          id: "phased_benchmarks",
          title: "Phased Sanctions Relief Tied to Benchmarks",
          description: "Link trade reopening directly to concrete legal reforms and multi-party working groups.",
          effects: { unity: 7, trust: 9, stability: 4, readiness: 12 },
          outcomeHeadline: "International envoys endorse benchmarked sanctions relief."
        },
        {
          id: "keep_pressure",
          title: "Maintain Full Sanctions Until Interim Charter",
          description: "Keep maximum diplomatic leverage to accelerate talks, risking short-term economic unrest.",
          effects: { unity: 9, trust: 4, stability: -6, readiness: 10, tokens: 1 },
          outcomeHeadline: "Liberation delegates rally behind firm diplomatic leverage."
        },
        {
          id: "rapid_reopening",
          title: "Immediate Investment & Stabilization Package",
          description: "Calm commercial markets rapidly to fund municipal peace offices, though civic groups grow wary.",
          effects: { unity: -5, trust: 6, stability: 10, readiness: 8 },
          outcomeHeadline: "Emergency stabilization funds bolster municipal calm."
        }
      ]
    },
    {
      id: "codesa_bill_of_rights",
      triggerMonth: 15,
      dateLabel: "May 1991",
      phaseLabel: "Phase II \xB7 CODESA Negotiations",
      title: "Entrenching the Bill of Rights",
      speaker: "Advocate Nomsa Dlamini \xB7 Constitutional Jurist",
      quote: "\u201CA democratic ballot alone is not enough. Every citizen must see their dignity, language, and equal protection engraved in supreme law.\u201D",
      context: "Multi-party delegates at the convention are deadlocked over whether the new Bill of Rights should immediately override parliamentary statutes and protect both civic freedoms and socio-economic dignity.",
      choices: [
        {
          id: "inclusive_charter",
          title: "Supreme Charter of Civil & Socio-Economic Rights",
          description: "Enshrine universal equality, language protections, and enforceable rights above any single party.",
          effects: { unity: 10, trust: 11, stability: 4, readiness: 16, pillar: "bill_of_rights" },
          outcomeHeadline: "Bill of Rights enshrined as the cornerstone of the interim charter!"
        },
        {
          id: "phased_charter",
          title: "Two-Stage Interim Rights Framework",
          description: "Adopt core civil liberties immediately and defer property and labor clauses to the elected assembly.",
          effects: { unity: 5, trust: 6, stability: 7, readiness: 12, pillar: "bill_of_rights" },
          outcomeHeadline: "Delegates sign a staged Bill of Rights to keep talks moving."
        }
      ]
    },
    {
      id: "economic_strike_compromise",
      triggerMonth: 23,
      dateLabel: "January 1992",
      phaseLabel: "Phase II \xB7 CODESA Negotiations",
      title: "Nationwide Economic Strike & Labor Pact",
      speaker: "Comrade Sipho Khumalo \xB7 Labor & Civic Organizer",
      quote: "\u201CWorkers marched to win democracy, not to watch their factories shut out of the bargaining table. Bring labor into the transition or the economy halts.\u201D",
      context: "A sudden nationwide industrial strike has disrupted talks in the Witwatersrand, threatening to fracture the negotiating table unless an emergency labor-business-state compromise is brokered.",
      choices: [
        {
          id: "tripartite_council",
          title: "Establish Tripartite Economic & Labor Council",
          description: "Give unions, employers, and negotiators a joint seat to co-design transition economic policy.",
          effects: {
            unity: 9,
            trust: 8,
            stability: 6,
            readiness: 14,
            pillar: "labor_accord",
            coolAllFlashpoints: 25
          },
          outcomeHeadline: "Tripartite Labor Accord ends the strike and stabilizes industry!"
        },
        {
          id: "overtime_marathon",
          title: "Overtime Mediation Marathon with Interim Wage Relief",
          description: "Keep delegates locked in 48-hour talks to pass emergency worker protections while cooling tensions.",
          effects: {
            unity: 6,
            trust: 7,
            stability: -4,
            readiness: 12,
            tokens: 1,
            pillar: "labor_accord"
          },
          outcomeHeadline: "Overtime mediation produces an interim wage compromise."
        },
        {
          id: "defer_labor",
          title: "Defer Economic Disputes Until After Election",
          description: "Protect immediate constitutional timelines, though frustrated workers stage regional walkouts.",
          effects: {
            unity: -7,
            trust: -4,
            stability: -8,
            readiness: 9,
            spawnStrike: "witwatersrand"
          },
          outcomeHeadline: "Deferring labor talks triggers renewed strikes in Witwatersrand."
        }
      ]
    },
    {
      id: "proportional_representation",
      triggerMonth: 32,
      dateLabel: "October 1992",
      phaseLabel: "Phase III \xB7 Constitutional Design",
      title: "Proportional Representation & Unity Cabinet",
      speaker: "Minister Pieter van der Merwe \xB7 Interim Reform Delegate",
      quote: "\u201CIf winner-takes-all locks smaller constituencies out on day one, fear will drive them away from the ballot box. Proportional seats give everyone a stake in peace.\u201D",
      context: "Negotiators must choose the electoral system for the 1994 ballot. A proportional list system with a five-year Government of National Unity could reassure nervous minorities while honoring majority rule.",
      choices: [
        {
          id: "pr_gnu",
          title: "Proportional Representation + Unity Government",
          description: "Allocate parliamentary seats proportionally and invite parties above 5% into a five-year Unity Cabinet.",
          effects: {
            unity: 12,
            trust: 10,
            stability: 8,
            readiness: 16,
            pillar: "proportional_rep"
          },
          outcomeHeadline: "Proportional Representation & Unity Government break the deadlock!"
        },
        {
          id: "pr_regional",
          title: "Proportional Lists with Strong Provincial Assemblies",
          description: "Combine national proportional ballots with regional legislatures to calm provincial leaders.",
          effects: {
            unity: 8,
            trust: 8,
            stability: 10,
            readiness: 14,
            pillar: "proportional_rep"
          },
          outcomeHeadline: "Regional assemblies paired with proportional ballots win broad support."
        }
      ]
    },
    {
      id: "constitutional_court",
      triggerMonth: 40,
      dateLabel: "June 1993",
      phaseLabel: "Phase III \xB7 Constitutional Design",
      title: "Independent Constitutional Court & Election Date",
      speaker: "Chief Thabo Mokoena \xB7 Regional Traditional Council Leader",
      quote: "\u201CSet April 27, 1994 in stone\u2014and build an independent court strong enough to certify the final constitution against every faction.\u201D",
      context: "Regional flashpoints threaten to derail the calendar. Locking in the April 1994 election date alongside an independent Constitutional Court can anchor public hope.",
      choices: [
        {
          id: "independent_court",
          title: "Charter Independent Constitutional Court & Lock April 1994",
          description: "Empower an impartial bench of eleven jurists to certify the constitution and enforce 34 binding principles.",
          effects: {
            unity: 8,
            trust: 14,
            stability: 6,
            readiness: 18,
            pillar: "constitutional_court",
            tokens: 1
          },
          outcomeHeadline: "Independent Constitutional Court chartered; April 1994 date locked!"
        },
        {
          id: "security_first",
          title: "Deploy Joint Peacekeeping & Conditional Ballot Date",
          description: "Prioritize immediate calm in volatile provinces while keeping the court mandate modest.",
          effects: {
            unity: 4,
            trust: 5,
            stability: 12,
            readiness: 11,
            coolAllFlashpoints: 35
          },
          outcomeHeadline: "Joint peace monitors cool regional flashpoints ahead of ballots."
        }
      ]
    },
    {
      id: "truth_and_reconciliation",
      triggerMonth: 46,
      dateLabel: "December 1993",
      phaseLabel: "Phase IV \xB7 Road to April 1994 Ballot",
      title: "Truth & Reconciliation Commission Framework",
      speaker: "Archbishop-Emeritus Elias Mthembu \xB7 Civic Reconciliation Mediator",
      quote: "\u201CNeither vengeance nor amnesia can heal a wounded nation. Only honest truth-telling, public testimony, and restorative justice can carry us across the threshold.\u201D",
      context: "With Election Day months away, delegates face the deepest moral question of the transition: how to confront past injustices while preventing retaliatory breakdown.",
      choices: [
        {
          id: "restorative_trc",
          title: "Public Truth-Telling & Restorative Justice Mandate",
          description: "Create an open commission centered on victim testimony, full disclosure, reparations, and national healing.",
          effects: {
            unity: 14,
            trust: 12,
            stability: 8,
            readiness: 16,
            pillar: "truth_reconciliation"
          },
          outcomeHeadline: "Truth & Reconciliation Mandate unites the nation for Election Day!"
        },
        {
          id: "judicial_tribunals",
          title: "Strict Judicial Tribunals Without Conditional Amnesty",
          description: "Pursue full criminal accountability immediately, boosting legal rigor while straining fragile ceasefires.",
          effects: {
            unity: 4,
            trust: 13,
            stability: -9,
            readiness: 12,
            pillar: "truth_reconciliation"
          },
          outcomeHeadline: "Strict accountability framework heightens trust amid tense ceasefires."
        }
      ]
    }
  ];
  function formatMonthDate(monthFloat) {
    const m = Math.max(0, Math.min(TOTAL_MONTHS, Math.floor(monthFloat)));
    const totalMonthsFromJan1990 = 1 + m;
    const year = 1990 + Math.floor(totalMonthsFromJan1990 / 12);
    const monthIdx = totalMonthsFromJan1990 % 12;
    const names = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC"
    ];
    return `${names[monthIdx]} ${year}`;
  }
  function getPhaseForMonth(monthFloat) {
    for (let i = PHASES.length - 1; i >= 0; i--) {
      if (monthFloat >= PHASES[i].startMonth) return PHASES[i];
    }
    return PHASES[0];
  }

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onRegionClick;
    onReadyCallback;
    mapImage;
    networkGfx;
    motes = [];
    regionVisuals = /* @__PURE__ */ new Map();
    focusedRegion = null;
    selectedAction = null;
    latestSnapshot = null;
    pulseTime = 0;
    mapBounds = { x: 0, y: 0, w: 1280, h: 720 };
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim, onRegionClick, onReady) {
      this.sim = sim;
      this.onRegionClick = onRegionClick;
      this.onReadyCallback = onReady;
    }
    setSelection(action, focusedRegion) {
      this.selectedAction = action;
      this.focusedRegion = focusedRegion;
      this.refreshVisuals();
    }
    preload() {
      this.load.image("map_sa", "assets/backgrounds/map_south_africa.png");
      for (const act of ACTIONS) {
        this.load.image(act.textureKey, act.iconPath);
      }
    }
    create() {
      this.regionVisuals.clear();
      this.motes = [];
      this.pulseTime = 0;
      this.mapImage = this.add.image(0, 0, "map_sa").setOrigin(0.5, 0.5).setDepth(0);
      this.networkGfx = this.add.graphics().setDepth(2);
      for (let i = 0; i < 22; i++) {
        const m = this.add.circle(
          import_phaser.default.Math.Between(0, this.scale.width),
          import_phaser.default.Math.Between(0, this.scale.height),
          import_phaser.default.Math.FloatBetween(1.4, 3),
          16769946,
          import_phaser.default.Math.FloatBetween(0.18, 0.42)
        ).setDepth(3);
        this.motes.push({
          obj: m,
          vx: import_phaser.default.Math.FloatBetween(4, 12),
          vy: import_phaser.default.Math.FloatBetween(-6, -1.5),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      for (const reg of REGIONS) {
        const container = this.add.container(0, 0).setDepth(10);
        const safeHalo = this.add.circle(0, 0, 44, 6003314, 0.2).setStrokeStyle(2.5, 9098918, 0.85).setVisible(false);
        const fpPulse = this.add.circle(0, 0, 34, 14242616, 0.25).setStrokeStyle(3, 15891022, 0.9).setVisible(false);
        const fpArcGfx = this.add.graphics();
        const baseRing = this.add.circle(0, 0, 14, 1581629, 0.92).setStrokeStyle(2.5, 15909978, 0.95);
        const innerDot = this.add.circle(0, 0, 5, 16769420, 1);
        const labelText = this.add.text(0, 26, reg.name, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: "14px",
          fontStyle: "bold",
          color: "#f7eedb"
        }).setOrigin(0.5, 0.5);
        const padX = 10;
        const labelBg = this.add.rectangle(0, 26, labelText.width + padX * 2, 22, 1383475, 0.88).setStrokeStyle(1, 15909978, 0.55);
        const statusText = this.add.text(0, -32, "", {
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "11.5px",
          fontStyle: "bold",
          color: "#ffe18c",
          backgroundColor: "#2b1822",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5, 0.5).setVisible(false);
        const hitZone = this.add.circle(0, 0, 38, 16777215, 1e-3).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          this.onRegionClick(reg.id);
        });
        hitZone.on("pointerover", () => {
          baseRing.setScale(1.18);
        });
        hitZone.on("pointerout", () => {
          baseRing.setScale(1);
        });
        container.add([
          safeHalo,
          fpPulse,
          fpArcGfx,
          baseRing,
          innerDot,
          labelBg,
          labelText,
          statusText,
          hitZone
        ]);
        this.regionVisuals.set(reg.id, {
          id: reg.id,
          container,
          baseRing,
          safeHalo,
          fpPulse,
          fpArcGfx,
          hitZone,
          labelBg,
          labelText,
          statusText
        });
      }
      const onState = (snap) => {
        this.latestSnapshot = snap;
        this.refreshVisuals();
      };
      const onDeploy = (ev) => {
        this.playDeployAnimation(ev);
      };
      const onResolved = (ev) => {
        this.playResolveBurst(ev.regionId);
      };
      this.sim.on("stateChanged", onState);
      this.sim.on("deployed", onDeploy);
      this.sim.on("flashpointResolved", onResolved);
      const onResize = () => this.layoutScene();
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.sim.off("stateChanged", onState);
        this.sim.off("deployed", onDeploy);
        this.sim.off("flashpointResolved", onResolved);
        this.scale.off("resize", onResize);
      });
      this.latestSnapshot = this.sim.getSnapshot();
      this.layoutScene();
      this.refreshVisuals();
      this.onReadyCallback?.();
    }
    layoutScene() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (!this.mapImage) return;
      const texW = this.mapImage.width || 2048;
      const texH = this.mapImage.height || 1024;
      const scaleX = w / texW;
      const scaleY = h / texH;
      const coverScale = Math.max(scaleX, scaleY);
      const dispW = texW * coverScale;
      const dispH = texH * coverScale;
      this.mapImage.setPosition(w * 0.5, h * 0.5);
      this.mapImage.setDisplaySize(dispW, dispH);
      this.mapBounds = {
        x: w * 0.5 - dispW * 0.5,
        y: h * 0.5 - dispH * 0.5,
        w: dispW,
        h: dispH
      };
      const isShort = h < 480;
      const topSafe = isShort ? 82 : 98;
      const bottomSafe = isShort ? 106 : 124;
      const sideSafe = 68;
      const nodeScale = isShort ? 0.84 : 1;
      const positions = /* @__PURE__ */ new Map();
      for (const reg of REGIONS) {
        const rawX = this.mapBounds.x + reg.nx * this.mapBounds.w;
        const rawY = this.mapBounds.y + reg.ny * this.mapBounds.h;
        const clampedX = import_phaser.default.Math.Clamp(rawX, sideSafe, w - sideSafe);
        const clampedY = import_phaser.default.Math.Clamp(rawY, topSafe, h - bottomSafe);
        positions.set(reg.id, { x: clampedX, y: clampedY });
        const vis = this.regionVisuals.get(reg.id);
        if (vis) {
          vis.container.setPosition(clampedX, clampedY);
          vis.container.setScale(nodeScale);
        }
      }
      if (this.networkGfx) {
        this.networkGfx.clear();
        this.networkGfx.lineStyle(1.5, 15909978, 0.28);
        const drawn = /* @__PURE__ */ new Set();
        for (const reg of REGIONS) {
          const a = positions.get(reg.id);
          if (!a) continue;
          for (const nId of reg.neighbors) {
            const key = [reg.id, nId].sort().join(":");
            if (drawn.has(key)) continue;
            drawn.add(key);
            const b = positions.get(nId);
            if (!b) continue;
            this.networkGfx.beginPath();
            this.networkGfx.moveTo(a.x, a.y);
            this.networkGfx.lineTo(b.x, b.y);
            this.networkGfx.strokePath();
          }
        }
      }
    }
    refreshVisuals() {
      const snap = this.latestSnapshot;
      if (!snap) return;
      for (const reg of REGIONS) {
        const vis = this.regionVisuals.get(reg.id);
        if (!vis) continue;
        const fp = snap.flashpoints.find((f) => f.regionId === reg.id);
        const sz = snap.safeZones.find((s) => s.regionId === reg.id);
        const isFocused = this.focusedRegion === reg.id;
        if (sz) {
          vis.safeHalo.setVisible(true);
          const col = sz.kind === "observer" ? 6271172 : 6467710;
          vis.safeHalo.setFillStyle(col, 0.18);
          vis.safeHalo.setStrokeStyle(2.5, col, 0.85);
        } else {
          vis.safeHalo.setVisible(false);
        }
        vis.fpArcGfx.clear();
        if (fp) {
          const tpl = FLASHPOINT_TEMPLATES[fp.kind];
          vis.fpPulse.setVisible(true);
          vis.fpPulse.setFillStyle(tpl.color, 0.26);
          vis.fpPulse.setStrokeStyle(2.5, tpl.color, 0.95);
          const frac = import_phaser.default.Math.Clamp(fp.severity / 100, 0.05, 1);
          vis.fpArcGfx.lineStyle(4.5, tpl.color, 1);
          vis.fpArcGfx.beginPath();
          vis.fpArcGfx.arc(
            0,
            0,
            22,
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * 2 * frac,
            false
          );
          vis.fpArcGfx.strokePath();
          vis.statusText.setText(`${tpl.label} \xB7 ${Math.round(fp.severity)}%`);
          vis.statusText.setVisible(true);
        } else {
          vis.fpPulse.setVisible(false);
          vis.statusText.setVisible(false);
        }
        if (isFocused) {
          vis.baseRing.setStrokeStyle(3.5, 16769420, 1);
          vis.labelBg.setStrokeStyle(2, 16769420, 0.95);
        } else if (this.selectedAction && fp) {
          vis.baseRing.setStrokeStyle(3, 16765286, 0.95);
          vis.labelBg.setStrokeStyle(1.5, 15909978, 0.85);
        } else {
          vis.baseRing.setStrokeStyle(2.5, 15909978, 0.85);
          vis.labelBg.setStrokeStyle(1, 15909978, 0.5);
        }
      }
    }
    playDeployAnimation(ev) {
      const targetVis = this.regionVisuals.get(ev.regionId);
      const hubVis = this.regionVisuals.get("witwatersrand");
      const act = ACTIONS.find((a) => a.id === ev.action);
      if (!targetVis || !act) return;
      const tx = targetVis.container.x;
      const ty = targetVis.container.y;
      const sx = hubVis ? hubVis.container.x : tx;
      const sy = hubVis ? hubVis.container.y : ty + 40;
      const token = this.add.image(sx, sy, act.textureKey).setDisplaySize(44, 44).setDepth(25);
      this.tweens.add({
        targets: token,
        x: tx,
        y: ty - 8,
        scaleX: token.scaleX * 1.15,
        scaleY: token.scaleY * 1.15,
        duration: 360,
        ease: "Cubic.easeOut",
        onComplete: () => {
          const ripple = this.add.circle(tx, ty, 16, 15909978, 0.08).setStrokeStyle(3, 16769420, 0.95).setDepth(22);
          const maxRadius = ev.action === "broadcast" ? 145 : 74;
          this.tweens.add({
            targets: ripple,
            radius: maxRadius,
            alpha: 0,
            duration: 620,
            ease: "Quad.easeOut",
            onUpdate: () => {
              ripple.setScale(1 + (1 - ripple.alpha) * (maxRadius / 24));
            },
            onComplete: () => ripple.destroy()
          });
          this.tweens.add({
            targets: token,
            alpha: 0,
            y: ty - 28,
            duration: 420,
            delay: 140,
            onComplete: () => token.destroy()
          });
          const toast = this.add.text(tx, ty - 42, ev.feedbackText, {
            fontFamily: '"Spectral", Georgia, serif',
            fontSize: "14px",
            fontStyle: "bold",
            color: "#ffe18c",
            backgroundColor: "#151c33",
            padding: { x: 8, y: 3 }
          }).setOrigin(0.5, 0.5).setDepth(28);
          this.tweens.add({
            targets: toast,
            y: ty - 76,
            alpha: 0,
            duration: 1350,
            ease: "Quad.easeOut",
            onComplete: () => toast.destroy()
          });
        }
      });
    }
    playResolveBurst(regionId) {
      const vis = this.regionVisuals.get(regionId);
      if (!vis) return;
      const x = vis.container.x;
      const y = vis.container.y;
      for (let i = 0; i < 10; i++) {
        const angle = Math.PI * 2 * i / 10;
        const p = this.add.circle(x, y, 3.5, 16769420, 1).setDepth(24);
        this.tweens.add({
          targets: p,
          x: x + Math.cos(angle) * 52,
          y: y + Math.sin(angle) * 52,
          alpha: 0,
          duration: 540,
          ease: "Cubic.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    update(_time, delta) {
      const dtSec = Math.min(delta, 100) / 1e3;
      this.pulseTime += dtSec;
      this.sim.step(dtSec);
      const w = this.scale.width;
      const h = this.scale.height;
      for (const m of this.motes) {
        m.obj.x += m.vx * dtSec;
        m.obj.y += m.vy * dtSec;
        m.obj.alpha = 0.2 + 0.18 * Math.sin(this.pulseTime * 1.4 + m.phase);
        if (m.obj.x > w + 10) m.obj.x = -10;
        if (m.obj.y < -10) m.obj.y = h + 10;
      }
      const pulseScale = 1 + 0.14 * Math.sin(this.pulseTime * 5.2);
      for (const vis of this.regionVisuals.values()) {
        if (vis.fpPulse.visible) {
          vis.fpPulse.setScale(pulseScale);
        }
        if (vis.safeHalo.visible) {
          vis.safeHalo.setScale(1 + 0.04 * Math.sin(this.pulseTime * 2.5));
        }
      }
    }
  };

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

  // src/systems/AudioController.ts
  var AudioController = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.42,
        sfxVolume: 0.72,
        muteStorageKey: "dawn1994_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async initAndUnlock() {
      this.manager.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.manager.load({
          bgm: "assets/audio/bgm_dawn1994.mp3",
          deploy: "assets/audio/sfx_deploy.wav",
          alert: "assets/audio/sfx_alert.wav",
          resolve: "assets/audio/sfx_resolve.wav",
          dial_up: "assets/audio/sfx_dial_up.wav",
          dial_down: "assets/audio/sfx_dial_down.wav",
          click: "assets/audio/sfx_click.wav",
          victory: "assets/audio/sfx_victory.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 600 });
      }
    }
    playSfx(name) {
      if (!this.loaded) return;
      const jitter = name === "click" || name === "deploy" ? 0.05 : 0.02;
      this.manager.playSfx(name, { jitter });
    }
    toggleMute() {
      this.manager.unlock();
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/systems/Simulation.ts
  var MAX_TOKENS = 5;
  var TOKEN_REGEN_SEC = 4;
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }
  var Simulation = class extends eventemitter3_default {
    screen = "title";
    month = 0;
    metrics = {
      unity: 64,
      trust: 56,
      stability: 66,
      readiness: 10
    };
    tokens = 3;
    tokenTimer = 0;
    cooldowns = {
      committee: 0,
      broadcast: 0,
      elder: 0,
      observer: 0
    };
    flashpoints = [];
    safeZones = [];
    securedPillars = [];
    triggeredDilemmas = /* @__PURE__ */ new Set();
    activeDilemma = null;
    resolvedFlashpoints = 0;
    dilemmasResolved = 0;
    paused = false;
    speed = 1;
    defeatReason = null;
    spawnTimer = 2.8;
    nextFpSeq = 1;
    bannerSeq = 1;
    lastBanner = null;
    rngState = 19940427;
    nextRandom() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967295;
    }
    reset(toPlaying) {
      this.screen = toPlaying ? "playing" : "title";
      this.month = 0;
      this.metrics = {
        unity: 64,
        trust: 56,
        stability: 66,
        readiness: 10
      };
      this.tokens = 3;
      this.tokenTimer = 0;
      this.cooldowns = {
        committee: 0,
        broadcast: 0,
        elder: 0,
        observer: 0
      };
      this.flashpoints = [];
      this.safeZones = [];
      this.securedPillars = [];
      this.triggeredDilemmas.clear();
      this.activeDilemma = null;
      this.resolvedFlashpoints = 0;
      this.dilemmasResolved = 0;
      this.paused = false;
      this.speed = 1;
      this.defeatReason = null;
      this.spawnTimer = 2.2;
      this.nextFpSeq = 1;
      this.rngState = 19940427;
      this.lastBanner = toPlaying ? {
        text: "February 1990: Talks open. Defuse regional hotspots and build constitutional consensus.",
        isAlert: false,
        id: this.bannerSeq++
      } : null;
      if (toPlaying) {
        this.spawnFlashpoint("rumor_panic", "witwatersrand", 34);
      }
      this.emitSnapshot();
    }
    start() {
      this.reset(true);
    }
    setPaused(p) {
      this.paused = p;
      this.emitSnapshot();
    }
    togglePause() {
      if (this.screen !== "playing") return this.paused;
      this.paused = !this.paused;
      this.emitSnapshot();
      return this.paused;
    }
    toggleSpeed() {
      this.speed = this.speed === 1 ? 2 : 1;
      this.emitSnapshot();
      return this.speed;
    }
    getSnapshot() {
      const score = this.computeScore();
      return {
        screen: this.screen,
        month: this.month,
        dateText: formatMonthDate(this.month),
        phase: getPhaseForMonth(this.month),
        metrics: { ...this.metrics },
        tokens: this.tokens,
        maxTokens: MAX_TOKENS,
        tokenProgress: this.tokens >= MAX_TOKENS ? 1 : this.tokenTimer / TOKEN_REGEN_SEC,
        cooldowns: { ...this.cooldowns },
        flashpoints: this.flashpoints.map((f) => ({ ...f })),
        safeZones: this.safeZones.map((s) => ({ ...s })),
        securedPillars: [...this.securedPillars],
        activeDilemma: this.activeDilemma,
        score,
        resolvedFlashpoints: this.resolvedFlashpoints,
        dilemmasResolved: this.dilemmasResolved,
        paused: this.paused,
        speed: this.speed,
        defeatReason: this.defeatReason,
        lastBanner: this.lastBanner ? { ...this.lastBanner } : null
      };
    }
    computeScore() {
      const metricSum = this.metrics.unity * 10 + this.metrics.trust * 10 + this.metrics.stability * 10 + this.metrics.readiness * 12;
      return Math.round(
        metricSum + this.securedPillars.length * 450 + this.resolvedFlashpoints * 120
      );
    }
    setBanner(text, isAlert = false) {
      this.lastBanner = { text, isAlert, id: this.bannerSeq++ };
    }
    step(rawDtSeconds) {
      if (this.screen !== "playing" || this.paused) return;
      const dt = Math.min(rawDtSeconds, 0.25) * this.speed;
      if (dt <= 0) return;
      this.month = Math.min(TOTAL_MONTHS, this.month + dt / SECONDS_PER_MONTH);
      if (this.tokens < MAX_TOKENS) {
        this.tokenTimer += dt;
        while (this.tokenTimer >= TOKEN_REGEN_SEC && this.tokens < MAX_TOKENS) {
          this.tokenTimer -= TOKEN_REGEN_SEC;
          this.tokens += 1;
        }
        if (this.tokens >= MAX_TOKENS) this.tokenTimer = 0;
      }
      Object.keys(this.cooldowns).forEach((k) => {
        if (this.cooldowns[k] > 0) {
          this.cooldowns[k] = Math.max(0, this.cooldowns[k] - dt);
        }
      });
      for (let i = this.safeZones.length - 1; i >= 0; i--) {
        const sz = this.safeZones[i];
        sz.remainingSeconds -= dt;
        if (sz.kind === "observer") {
          this.metrics.trust = clamp(this.metrics.trust + 0.35 * dt, 0, 100);
        } else {
          this.metrics.stability = clamp(this.metrics.stability + 0.25 * dt, 0, 100);
        }
        if (sz.remainingSeconds <= 0) {
          this.safeZones.splice(i, 1);
        }
      }
      const activeCount = this.flashpoints.length;
      if (activeCount === 0 && this.metrics.stability >= 45) {
        this.metrics.readiness = clamp(this.metrics.readiness + 0.65 * dt, 0, 100);
        this.metrics.unity = clamp(this.metrics.unity + 0.18 * dt, 0, 100);
      }
      const phase = getPhaseForMonth(this.month);
      for (let i = this.flashpoints.length - 1; i >= 0; i--) {
        const fp = this.flashpoints[i];
        fp.age += dt;
        const hasSafeZone = this.safeZones.some((sz) => sz.regionId === fp.regionId);
        const escRate = (hasSafeZone ? 1 : 2.5 + phase.index * 0.45) * dt;
        fp.severity = clamp(fp.severity + escRate, 0, 100);
        const sevFactor = 0.4 + fp.severity / 100 * 1.1;
        if (fp.kind === "rumor_panic") {
          this.metrics.trust = clamp(this.metrics.trust - 0.85 * sevFactor * dt, 0, 100);
          this.metrics.stability = clamp(this.metrics.stability - 0.55 * sevFactor * dt, 0, 100);
        } else if (fp.kind === "economic_strike") {
          this.metrics.stability = clamp(this.metrics.stability - 0.8 * sevFactor * dt, 0, 100);
          this.metrics.unity = clamp(this.metrics.unity - 0.65 * sevFactor * dt, 0, 100);
        } else if (fp.kind === "disruptor_rally") {
          this.metrics.unity = clamp(this.metrics.unity - 0.9 * sevFactor * dt, 0, 100);
          this.metrics.stability = clamp(this.metrics.stability - 0.85 * sevFactor * dt, 0, 100);
        } else {
          this.metrics.stability = clamp(this.metrics.stability - 1.15 * sevFactor * dt, 0, 100);
          this.metrics.unity = clamp(this.metrics.unity - 0.75 * sevFactor * dt, 0, 100);
        }
        if (fp.severity >= 72) {
          fp.spreadTimer -= dt;
          if (fp.spreadTimer <= 0) {
            fp.spreadTimer = 11;
            this.trySpreadFrom(fp);
          }
        }
      }
      this.spawnTimer -= dt;
      const maxConcurrent = phase.index >= 2 ? 3 : 2;
      if (this.spawnTimer <= 0 && this.flashpoints.length < maxConcurrent) {
        const baseInterval = Math.max(6.2, 10.2 - phase.index * 1.1);
        this.spawnTimer = baseInterval + this.nextRandom() * 3;
        this.spawnRandomFlashpoint(phase.index);
      }
      for (const dilemma of DILEMMAS) {
        if (!this.triggeredDilemmas.has(dilemma.id) && this.month >= dilemma.triggerMonth) {
          this.triggeredDilemmas.add(dilemma.id);
          this.activeDilemma = dilemma;
          this.screen = "dilemma";
          this.emit("dilemmaOpened", dilemma);
          this.emitSnapshot();
          return;
        }
      }
      if (this.metrics.stability <= 0) {
        this.screen = "gameover";
        this.defeatReason = "Escalating regional flashpoints overwhelmed local peace structures, forcing talks to suspend.";
        this.emit("ended", { victory: false, reason: this.defeatReason });
        this.emitSnapshot();
        return;
      }
      if (this.metrics.unity <= 0) {
        this.screen = "gameover";
        this.defeatReason = "Multi-party delegate consensus fractured before an inclusive constitutional accord could hold.";
        this.emit("ended", { victory: false, reason: this.defeatReason });
        this.emitSnapshot();
        return;
      }
      if (this.month >= TOTAL_MONTHS) {
        this.metrics.readiness = clamp(
          Math.max(this.metrics.readiness, 60 + this.securedPillars.length * 8),
          0,
          100
        );
        this.screen = "victory";
        this.emit("ended", {
          victory: true,
          reason: "April 27, 1994: Millions queue peacefully across South Africa to cast their historic democratic ballot."
        });
        this.emitSnapshot();
        return;
      }
      this.emitSnapshot();
    }
    trySpreadFrom(source) {
      const reg = REGIONS.find((r) => r.id === source.regionId);
      if (!reg) return;
      const candidates = reg.neighbors.filter(
        (nId) => !this.flashpoints.some((f) => f.regionId === nId) && !this.safeZones.some((sz) => sz.regionId === nId)
      );
      if (candidates.length === 0) return;
      const targetId = candidates[Math.floor(this.nextRandom() * candidates.length)];
      this.spawnFlashpoint("rumor_panic", targetId, 38);
      const targetName = REGIONS.find((r) => r.id === targetId)?.name ?? targetId;
      this.setBanner(`Rumors spread into ${targetName}! Deploy an Emergency Broadcast.`, true);
    }
    spawnRandomFlashpoint(phaseIdx) {
      const freeRegions = REGIONS.filter(
        (r) => !this.flashpoints.some((f) => f.regionId === r.id)
      );
      if (freeRegions.length === 0) return;
      const unprotected = freeRegions.filter(
        (r) => !this.safeZones.some((sz) => sz.regionId === r.id)
      );
      const pool = unprotected.length > 0 ? unprotected : freeRegions;
      const reg = pool[Math.floor(this.nextRandom() * pool.length)];
      const kinds = phaseIdx === 0 ? ["rumor_panic", "economic_strike"] : phaseIdx === 1 ? ["rumor_panic", "economic_strike", "disruptor_rally"] : ["rumor_panic", "economic_strike", "disruptor_rally", "regional_clash"];
      const kind = kinds[Math.floor(this.nextRandom() * kinds.length)];
      const initialSeverity = 34 + Math.floor(this.nextRandom() * 14) + phaseIdx * 4;
      this.spawnFlashpoint(kind, reg.id, initialSeverity);
    }
    spawnFlashpoint(kind, regionId, severity) {
      if (this.flashpoints.some((f) => f.regionId === regionId)) return;
      const tpl = FLASHPOINT_TEMPLATES[kind];
      const title = tpl.titles[Math.floor(this.nextRandom() * tpl.titles.length)];
      const fp = {
        id: `fp_${this.nextFpSeq++}`,
        regionId,
        kind,
        title,
        severity: clamp(severity, 20, 90),
        maxSeverity: 100,
        spreadTimer: 9,
        age: 0
      };
      this.flashpoints.push(fp);
      const regionName = REGIONS.find((r) => r.id === regionId)?.name ?? regionId;
      this.setBanner(`${tpl.label} in ${regionName}: ${title}`, true);
      this.emit("flashpointSpawned", { flashpoint: { ...fp } });
    }
    deploy(actionId, regionId) {
      if (this.screen !== "playing") return false;
      const cfg = ACTIONS.find((a) => a.id === actionId);
      if (!cfg) return false;
      if (this.tokens < cfg.cost) return false;
      if (this.cooldowns[actionId] > 0) return false;
      const region = REGIONS.find((r) => r.id === regionId);
      if (!region) return false;
      this.tokens -= cfg.cost;
      this.cooldowns[actionId] = cfg.cooldownSec;
      let feedbackText = "";
      let resolved = false;
      const fpIdx = this.flashpoints.findIndex((f) => f.regionId === regionId);
      if (actionId === "committee") {
        this.addOrRefreshSafeZone(regionId, 16, "committee");
        if (fpIdx >= 0) {
          const fp = this.flashpoints[fpIdx];
          fp.severity -= 58;
          if (fp.severity <= 0) {
            this.resolveFlashpointAt(fpIdx, 5, 3, 4);
            feedbackText = "Peace Committee Resolved!";
            resolved = true;
          } else {
            this.metrics.stability = clamp(this.metrics.stability + 3, 0, 100);
            feedbackText = "Tension Eased \xB7 Safe Zone";
          }
        } else {
          this.metrics.stability = clamp(this.metrics.stability + 4, 0, 100);
          this.metrics.unity = clamp(this.metrics.unity + 2, 0, 100);
          feedbackText = "Safe Zone Established";
        }
        this.setBanner(`Local Peace Committee active in ${region.name}.`, false);
      } else if (actionId === "broadcast") {
        const affectedIds = [regionId, ...region.neighbors];
        let calmed = 0;
        for (let i = this.flashpoints.length - 1; i >= 0; i--) {
          const fp = this.flashpoints[i];
          if (affectedIds.includes(fp.regionId)) {
            const reduction = fp.kind === "rumor_panic" ? 85 : 38;
            fp.severity -= reduction;
            fp.spreadTimer = 14;
            calmed++;
            if (fp.severity <= 0) {
              this.resolveFlashpointAt(i, 4, 5, 3);
              resolved = true;
            }
          }
        }
        this.metrics.trust = clamp(this.metrics.trust + 5, 0, 100);
        feedbackText = calmed > 0 ? "Rumors Calmed Across Area" : "+5 Institutional Trust";
        this.setBanner(`Emergency Broadcast calms rumors across ${region.name} & neighbors.`, false);
      } else if (actionId === "elder") {
        if (fpIdx >= 0) {
          this.resolveFlashpointAt(fpIdx, 8, 5, 7);
          resolved = true;
          feedbackText = "Ceasefire Brokered \xB7 +8 Unity";
        } else {
          this.metrics.unity = clamp(this.metrics.unity + 7, 0, 100);
          this.metrics.stability = clamp(this.metrics.stability + 4, 0, 100);
          feedbackText = "+7 National Unity";
        }
        this.setBanner(`Respected Elders broker calm and unity in ${region.name}.`, false);
      } else if (actionId === "observer") {
        this.addOrRefreshSafeZone(regionId, 20, "observer");
        this.metrics.trust = clamp(this.metrics.trust + 9, 0, 100);
        this.metrics.readiness = clamp(this.metrics.readiness + 5, 0, 100);
        if (fpIdx >= 0) {
          const fp = this.flashpoints[fpIdx];
          fp.severity -= 65;
          if (fp.severity <= 0) {
            this.resolveFlashpointAt(fpIdx, 5, 6, 5);
            resolved = true;
            feedbackText = "Observers Stabilized \xB7 +9 Trust";
          } else {
            feedbackText = "Observers Deployed \xB7 +9 Trust";
          }
        } else {
          feedbackText = "Observers Shielding \xB7 +9 Trust";
        }
        this.setBanner(`Unarmed International Observers stationed in ${region.name}.`, false);
      }
      this.emit("deployed", { action: actionId, regionId, feedbackText, resolved });
      this.emitSnapshot();
      return true;
    }
    resolveFlashpointAt(idx, unityGain, trustGain, stabilityGain) {
      const [fp] = this.flashpoints.splice(idx, 1);
      this.resolvedFlashpoints += 1;
      this.metrics.unity = clamp(this.metrics.unity + unityGain, 0, 100);
      this.metrics.trust = clamp(this.metrics.trust + trustGain, 0, 100);
      this.metrics.stability = clamp(this.metrics.stability + stabilityGain, 0, 100);
      this.metrics.readiness = clamp(this.metrics.readiness + 3.5, 0, 100);
      this.emit("flashpointResolved", { regionId: fp.regionId, title: fp.title });
    }
    addOrRefreshSafeZone(regionId, durationSec, kind) {
      const existing = this.safeZones.find((s) => s.regionId === regionId);
      if (existing) {
        existing.remainingSeconds = Math.max(existing.remainingSeconds, durationSec);
        existing.kind = kind;
      } else {
        this.safeZones.push({ regionId, remainingSeconds: durationSec, kind });
      }
    }
    resolveDilemma(choiceIndex) {
      if (this.screen !== "dilemma" || !this.activeDilemma) return false;
      const choice = this.activeDilemma.choices[choiceIndex];
      if (!choice) return false;
      const eff = choice.effects;
      if (eff.unity) this.metrics.unity = clamp(this.metrics.unity + eff.unity, 0, 100);
      if (eff.trust) this.metrics.trust = clamp(this.metrics.trust + eff.trust, 0, 100);
      if (eff.stability) this.metrics.stability = clamp(this.metrics.stability + eff.stability, 0, 100);
      if (eff.readiness) this.metrics.readiness = clamp(this.metrics.readiness + eff.readiness, 0, 100);
      if (eff.tokens) this.tokens = clamp(this.tokens + eff.tokens, 0, MAX_TOKENS);
      if (eff.pillar && !this.securedPillars.includes(eff.pillar)) {
        this.securedPillars.push(eff.pillar);
      }
      if (eff.coolAllFlashpoints) {
        for (let i = this.flashpoints.length - 1; i >= 0; i--) {
          this.flashpoints[i].severity -= eff.coolAllFlashpoints;
          if (this.flashpoints[i].severity <= 0) {
            this.resolveFlashpointAt(i, 3, 2, 3);
          }
        }
      }
      if (eff.spawnStrike) {
        this.spawnFlashpoint("economic_strike", eff.spawnStrike, 52);
      }
      this.dilemmasResolved += 1;
      this.activeDilemma = null;
      this.screen = "playing";
      this.setBanner(choice.outcomeHeadline, false);
      const positive = (eff.unity ?? 0) + (eff.trust ?? 0) + (eff.stability ?? 0) >= 0;
      this.emit("dilemmaResolved", { headline: choice.outcomeHeadline, positive });
      if (this.metrics.stability <= 0 || this.metrics.unity <= 0) {
        this.screen = "gameover";
        this.defeatReason = this.metrics.stability <= 0 ? "Unrest overwhelmed the negotiations after a polarizing compromise." : "Delegate consensus collapsed during constitutional talks.";
        this.emit("ended", { victory: false, reason: this.defeatReason });
      }
      this.emitSnapshot();
      return true;
    }
    emitSnapshot() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/ui/UIOverlay.ts
  var DIAL_CONFIGS = [
    { key: "unity", label: "Unity", color: "#f2c45a" },
    { key: "trust", label: "Trust", color: "#5fb0c4" },
    { key: "stability", label: "Stability", color: "#78b88a" },
    { key: "readiness", label: "1994 Ballot", color: "#e68a4c" }
  ];
  var ALL_PILLARS = [
    "bill_of_rights",
    "labor_accord",
    "proportional_rep",
    "constitutional_court",
    "truth_reconciliation"
  ];
  var UIOverlay = class {
    root;
    cb;
    isCoarse = window.matchMedia("(pointer: coarse)").matches;
    // Persistent HUD elements
    hudTop;
    hudBottom;
    pillarsRail;
    dateEl;
    phaseEl;
    timelineFillEl;
    pauseBtn;
    speedBtn;
    muteBtn;
    bannerEl;
    contextHintEl;
    mandatePips = [];
    mandateSubEl;
    dials = /* @__PURE__ */ new Map();
    pillarRows = /* @__PURE__ */ new Map();
    actionBtns = /* @__PURE__ */ new Map();
    // Modals
    titleModal;
    startBtn;
    dilemmaModal;
    endModal;
    lastBannerId = -1;
    bannerTimer = null;
    renderedDilemmaId = null;
    renderedEndScreen = null;
    constructor(root, cb) {
      this.root = root;
      this.cb = cb;
      this.buildDOM();
    }
    buildDOM() {
      this.root.innerHTML = "";
      this.hudTop = document.createElement("header");
      this.hudTop.className = "hud-top hidden";
      const timelineCard = document.createElement("div");
      timelineCard.className = "timeline-card interactive";
      timelineCard.innerHTML = `
      <div class="timeline-row">
        <div class="timeline-date" data-el="date">FEB 1990</div>
        <div class="timeline-controls">
          <button class="icon-btn" data-el="pause" title="Pause / Resume" aria-label="Pause">II</button>
          <button class="icon-btn" data-el="speed" title="Toggle Speed" aria-label="Speed">1x</button>
          <button class="icon-btn" data-el="mute" title="Mute / Unmute Audio" aria-label="Audio">SFX</button>
        </div>
      </div>
      <div class="phase-label" data-el="phase">Phase I \xB7 Talks &amp; Sanctions (1990\u201391)</div>
      <div class="timeline-track"><div class="timeline-fill" data-el="fill"></div></div>
    `;
      this.dateEl = timelineCard.querySelector('[data-el="date"]');
      this.phaseEl = timelineCard.querySelector('[data-el="phase"]');
      this.timelineFillEl = timelineCard.querySelector('[data-el="fill"]');
      this.pauseBtn = timelineCard.querySelector('[data-el="pause"]');
      this.speedBtn = timelineCard.querySelector('[data-el="speed"]');
      this.muteBtn = timelineCard.querySelector('[data-el="mute"]');
      this.pauseBtn.addEventListener("click", () => this.cb.onTogglePause());
      this.speedBtn.addEventListener("click", () => this.cb.onToggleSpeed());
      this.muteBtn.addEventListener("click", () => this.cb.onToggleMute());
      const dialsPanel = document.createElement("div");
      dialsPanel.className = "dials-panel interactive";
      for (const cfg of DIAL_CONFIGS) {
        const item = document.createElement("div");
        item.className = "dial-item";
        item.innerHTML = `
        <svg class="dial-svg" viewBox="0 0 74 44" aria-hidden="true">
          <path d="M 7 36 A 30 30 0 0 1 67 36" fill="none" stroke="rgba(247,238,219,0.16)" stroke-width="6.5" stroke-linecap="round"/>
          <path data-el="arc" d="M 7 36 A 30 30 0 0 1 67 36" fill="none" stroke="${cfg.color}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="94.25" stroke-dashoffset="47"/>
          <g data-el="needle" transform="rotate(0, 37, 36)">
            <line x1="37" y1="36" x2="37" y2="11" stroke="#f7eedb" stroke-width="2" stroke-linecap="round"/>
            <circle cx="37" cy="36" r="3.5" fill="#f2c45a" stroke="#151c33" stroke-width="1"/>
          </g>
        </svg>
        <div class="dial-value" data-el="val">60%</div>
        <div class="dial-label">${cfg.label}</div>
      `;
        dialsPanel.appendChild(item);
        this.dials.set(cfg.key, {
          root: item,
          arc: item.querySelector('[data-el="arc"]'),
          needle: item.querySelector('[data-el="needle"]'),
          val: item.querySelector('[data-el="val"]')
        });
      }
      this.hudTop.appendChild(timelineCard);
      this.hudTop.appendChild(dialsPanel);
      const hudMiddle = document.createElement("div");
      hudMiddle.className = "hud-middle";
      this.pillarsRail = document.createElement("aside");
      this.pillarsRail.className = "pillars-rail hidden";
      this.pillarsRail.innerHTML = `<div class="pillars-title">Constitutional Pillars</div>`;
      const pList = document.createElement("div");
      pList.className = "pillar-list";
      for (const pId of ALL_PILLARS) {
        const row = document.createElement("div");
        row.className = "pillar-row";
        row.innerHTML = `<span class="pillar-dot"></span><span>${PILLAR_LABELS[pId]}</span>`;
        pList.appendChild(row);
        this.pillarRows.set(pId, row);
      }
      this.pillarsRail.appendChild(pList);
      this.bannerEl = document.createElement("div");
      this.bannerEl.className = "dispatch-banner";
      hudMiddle.appendChild(this.pillarsRail);
      hudMiddle.appendChild(this.bannerEl);
      this.hudBottom = document.createElement("footer");
      this.hudBottom.className = "hud-bottom hidden";
      this.contextHintEl = document.createElement("div");
      this.contextHintEl.className = "context-hint";
      this.contextHintEl.textContent = this.isCoarse ? "Tap a mediator tool, then tap a regional hotspot" : "Select a mediator tool (1\u20134) and click a regional hotspot";
      const dock = document.createElement("div");
      dock.className = "action-dock interactive";
      const mandateBox = document.createElement("div");
      mandateBox.className = "mandate-box";
      mandateBox.innerHTML = `<div class="mandate-title">Mandate</div><div class="mandate-pips" data-el="pips"></div><div class="mandate-sub" data-el="sub">3 / 5</div>`;
      const pipsEl = mandateBox.querySelector('[data-el="pips"]');
      for (let i = 0; i < 5; i++) {
        const pip = document.createElement("span");
        pip.className = "mandate-pip";
        pipsEl.appendChild(pip);
        this.mandatePips.push(pip);
      }
      this.mandateSubEl = mandateBox.querySelector('[data-el="sub"]');
      dock.appendChild(mandateBox);
      for (const act of ACTIONS) {
        const btn = document.createElement("button");
        btn.className = "action-btn";
        btn.title = act.description;
        btn.innerHTML = `
        <img class="action-icon" src="${act.iconPath}" alt="" />
        <div class="action-info">
          <div class="action-name">${act.name}</div>
          <div class="action-meta">${act.cost} Token${act.cost > 1 ? "s" : ""} \xB7 ${act.shortLabel}</div>
        </div>
        <div class="action-cd" data-el="cd"></div>
      `;
        const cdEl = btn.querySelector('[data-el="cd"]');
        btn.addEventListener("click", () => this.cb.onSelectAction(act.id));
        dock.appendChild(btn);
        this.actionBtns.set(act.id, { btn, cd: cdEl });
      }
      this.hudBottom.appendChild(this.contextHintEl);
      this.hudBottom.appendChild(dock);
      this.titleModal = document.createElement("div");
      this.titleModal.className = "modal-backdrop";
      this.titleModal.innerHTML = `
      <div class="title-card">
        <div class="title-hero">
          <div class="title-hero-text">
            <div class="title-kicker">South Africa \xB7 1990 \u2013 1994</div>
            <h1 class="title-heading">DAWN OF 1994</h1>
          </div>
        </div>
        <div class="title-body">
          <p class="title-desc">
            As Chief Transition Mediator, guide multi-party delegates from the 1990 opening talks through CODESA negotiations to South Africa\u2019s first inclusive democratic ballot in April 1994.
          </p>
          <div class="title-pillars-preview">
            <div class="mini-brief">
              <strong>Constitutional Accords</strong>
              <span>Broker the Bill of Rights, Proportional Representation &amp; Constitutional Court.</span>
            </div>
            <div class="mini-brief">
              <strong>Defuse Flashpoints</strong>
              <span>Deploy Peace Committees, Broadcasts, Elders &amp; International Observers.</span>
            </div>
            <div class="mini-brief">
              <strong>Safeguard the Ballot</strong>
              <span>Keep National Unity and Peace &amp; Stability above zero until Election Day.</span>
            </div>
          </div>
          <div class="cta-row">
            <span class="cta-note">${this.isCoarse ? "Tap tools &amp; map regions to mediate." : "Click tools (1\u20134) &amp; map regions to mediate."}</span>
            <button class="primary-btn" data-el="start" disabled>Loading Map\u2026</button>
          </div>
        </div>
      </div>
    `;
      this.startBtn = this.titleModal.querySelector('[data-el="start"]');
      this.startBtn.addEventListener("click", () => this.cb.onStart());
      this.dilemmaModal = document.createElement("div");
      this.dilemmaModal.className = "modal-backdrop hidden";
      this.endModal = document.createElement("div");
      this.endModal.className = "modal-backdrop hidden";
      this.root.appendChild(this.hudTop);
      this.root.appendChild(hudMiddle);
      this.root.appendChild(this.hudBottom);
      this.root.appendChild(this.titleModal);
      this.root.appendChild(this.dilemmaModal);
      this.root.appendChild(this.endModal);
    }
    setReady(ready) {
      this.startBtn.disabled = !ready;
      this.startBtn.textContent = ready ? "BEGIN TRANSITION" : "Loading Map\u2026";
    }
    setMuted(muted) {
      this.muteBtn.textContent = muted ? "MUTE" : "SFX";
      this.muteBtn.classList.toggle("active", muted);
    }
    update(snap, selectedAction, focusedRegion) {
      const showHud = snap.screen === "playing" || snap.screen === "dilemma";
      this.hudTop.classList.toggle("hidden", !showHud);
      this.hudBottom.classList.toggle("hidden", !showHud);
      this.pillarsRail.classList.toggle("hidden", !showHud);
      this.titleModal.classList.toggle("hidden", snap.screen !== "title");
      this.dateEl.textContent = snap.dateText;
      this.phaseEl.textContent = snap.phase.label;
      this.timelineFillEl.style.width = `${Math.min(100, snap.month / TOTAL_MONTHS * 100)}%`;
      this.pauseBtn.textContent = snap.paused ? "\u25B6" : "II";
      this.pauseBtn.classList.toggle("active", snap.paused);
      this.speedBtn.textContent = `${snap.speed}x`;
      this.speedBtn.classList.toggle("active", snap.speed === 2);
      for (const cfg of DIAL_CONFIGS) {
        const dial = this.dials.get(cfg.key);
        if (!dial) continue;
        const val = Math.round(snap.metrics[cfg.key]);
        dial.val.textContent = `${val}%`;
        const arcLen = 94.25;
        dial.arc.setAttribute("stroke-dashoffset", `${arcLen * (1 - val / 100)}`);
        const deg = -90 + val / 100 * 180;
        dial.needle.setAttribute("transform", `rotate(${deg.toFixed(1)}, 37, 36)`);
        const isDanger = (cfg.key === "unity" || cfg.key === "stability") && val <= 28;
        dial.root.classList.toggle("danger", isDanger);
      }
      for (const pId of ALL_PILLARS) {
        const row = this.pillarRows.get(pId);
        if (row) {
          row.classList.toggle("secured", snap.securedPillars.includes(pId));
        }
      }
      this.mandatePips.forEach((pip, i) => {
        pip.classList.toggle("filled", i < snap.tokens);
      });
      this.mandateSubEl.textContent = `${snap.tokens} / ${snap.maxTokens}`;
      for (const act of ACTIONS) {
        const entry = this.actionBtns.get(act.id);
        if (!entry) continue;
        const cd = snap.cooldowns[act.id];
        const canAfford = snap.tokens >= act.cost && cd <= 0 && snap.screen === "playing";
        entry.btn.disabled = !canAfford;
        entry.btn.classList.toggle("selected", selectedAction === act.id);
        if (cd > 0) {
          entry.cd.textContent = `${Math.ceil(cd)}s`;
          entry.cd.classList.add("active");
        } else {
          entry.cd.classList.remove("active");
        }
      }
      if (selectedAction) {
        const actName = ACTIONS.find((a) => a.id === selectedAction)?.name ?? "";
        this.contextHintEl.textContent = `${actName} ready \u2014 ${this.isCoarse ? "tap" : "click"} any regional node to deploy`;
      } else if (focusedRegion) {
        const regName = REGIONS.find((r) => r.id === focusedRegion)?.name ?? "";
        this.contextHintEl.textContent = `${regName} selected \u2014 choose a mediator tool below to deploy`;
      } else if (snap.flashpoints.length > 0) {
        this.contextHintEl.textContent = `${snap.flashpoints.length} active flashpoint${snap.flashpoints.length > 1 ? "s" : ""} \u2014 ${this.isCoarse ? "tap" : "select"} a tool or hotspot`;
      } else {
        this.contextHintEl.textContent = "Regions calm \u2014 Election Readiness rising steadily toward April 1994";
      }
      if (snap.lastBanner && snap.lastBanner.id !== this.lastBannerId) {
        this.lastBannerId = snap.lastBanner.id;
        this.bannerEl.textContent = snap.lastBanner.text;
        this.bannerEl.classList.toggle("alert", snap.lastBanner.isAlert);
        this.bannerEl.classList.add("visible");
        if (this.bannerTimer !== null) window.clearTimeout(this.bannerTimer);
        this.bannerTimer = window.setTimeout(() => {
          this.bannerEl.classList.remove("visible");
        }, 4500);
      }
      if (snap.screen === "dilemma" && snap.activeDilemma) {
        if (this.renderedDilemmaId !== snap.activeDilemma.id) {
          this.renderedDilemmaId = snap.activeDilemma.id;
          this.renderDilemma(snap.activeDilemma);
        }
        this.dilemmaModal.classList.remove("hidden");
      } else {
        this.renderedDilemmaId = null;
        this.dilemmaModal.classList.add("hidden");
      }
      if (snap.screen === "victory" || snap.screen === "gameover") {
        if (this.renderedEndScreen !== snap.screen) {
          this.renderedEndScreen = snap.screen;
          this.renderEndScreen(snap);
        }
        this.endModal.classList.remove("hidden");
      } else {
        this.renderedEndScreen = null;
        this.endModal.classList.add("hidden");
      }
    }
    renderDilemma(dilemma) {
      const card = document.createElement("div");
      card.className = "dilemma-card";
      card.innerHTML = `
      <div class="dilemma-header">
        <span class="dilemma-tag">${dilemma.phaseLabel}</span>
        <span class="dilemma-date">${dilemma.dateLabel}</span>
      </div>
      <h2 class="dilemma-title">${dilemma.title}</h2>
      <blockquote class="delegate-quote">
        ${dilemma.quote}
        <span class="delegate-speaker">\u2014 ${dilemma.speaker}</span>
      </blockquote>
      <p class="dilemma-context">${dilemma.context}</p>
      <div class="choices-list" data-el="choices"></div>
    `;
      const list = card.querySelector('[data-el="choices"]');
      dilemma.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        const chips = this.formatEffectChips(choice);
        btn.innerHTML = `
        <div class="choice-title">${choice.title}</div>
        <div class="choice-desc">${choice.description}</div>
        <div class="choice-effects">${chips}</div>
      `;
        btn.addEventListener("click", () => this.cb.onResolveDilemma(idx));
        list.appendChild(btn);
      });
      this.dilemmaModal.innerHTML = "";
      this.dilemmaModal.appendChild(card);
    }
    formatEffectChips(choice) {
      const e = choice.effects;
      const parts = [];
      const pushDelta = (val, label) => {
        if (!val) return;
        const cls = val > 0 ? "pos" : "neg";
        const sign = val > 0 ? "+" : "";
        parts.push(`<span class="effect-chip ${cls}">${sign}${val} ${label}</span>`);
      };
      pushDelta(e.unity, "Unity");
      pushDelta(e.trust, "Trust");
      pushDelta(e.stability, "Stability");
      pushDelta(e.readiness, "Ballot");
      if (e.tokens) parts.push(`<span class="effect-chip pos">+${e.tokens} Mandate</span>`);
      if (e.coolAllFlashpoints) parts.push(`<span class="effect-chip pos">Cools Hotspots</span>`);
      if (e.spawnStrike) parts.push(`<span class="effect-chip neg">Triggers Strike</span>`);
      if (e.pillar) {
        parts.push(`<span class="effect-chip pillar">Pillar: ${PILLAR_LABELS[e.pillar]}</span>`);
      }
      return parts.join("");
    }
    renderEndScreen(snap) {
      const isVictory = snap.screen === "victory";
      const card = document.createElement("div");
      card.className = `end-card${isVictory ? "" : " defeat"}`;
      const kicker = isVictory ? "April 27, 1994 \xB7 Historic Democratic Ballot" : `${snap.dateText} \xB7 Transition Stalled`;
      const heading = isVictory ? "A Peaceful Democratic Dawn" : "Negotiations Suspended";
      const summary = isVictory ? "Across sunlit hills and city squares, millions stand together in peaceful ballot queues. Your steady mediation safeguarded inclusive constitutional institutions and carried South Africa to democracy." : snap.defeatReason ?? "Regional instability or fractured consensus stalled the democratic transition before Election Day.";
      const pillarBadges = snap.securedPillars.length > 0 ? snap.securedPillars.map((p) => `<span class="end-pillar-badge">\u2713 ${PILLAR_LABELS[p]}</span>`).join("") : `<span class="end-pillar-badge">No Constitutional Pillars Finalized Yet</span>`;
      card.innerHTML = `
      <div class="end-banner">
        <div class="end-banner-text">
          <div class="title-kicker">${kicker}</div>
          <h2 class="title-heading" style="font-size: clamp(24px, 4vw, 34px);">${heading}</h2>
        </div>
      </div>
      <div class="end-body">
        <p class="title-desc">${summary}</p>
        <div class="end-stats-grid">
          <div class="end-stat">
            <div class="end-stat-val">${Math.round(snap.metrics.unity)}%</div>
            <div class="end-stat-lbl">Unity</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${Math.round(snap.metrics.trust)}%</div>
            <div class="end-stat-lbl">Trust</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${Math.round(snap.metrics.stability)}%</div>
            <div class="end-stat-lbl">Stability</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${snap.score}</div>
            <div class="end-stat-lbl">Score</div>
          </div>
        </div>
        <div>
          <div class="pillars-title" style="margin-bottom: 6px;">Constitutional Pillars Secured (${snap.securedPillars.length} / 5)</div>
          <div class="end-pillars">${pillarBadges}</div>
        </div>
        <div class="cta-row">
          <span class="cta-note">Flashpoints Mediated: ${snap.resolvedFlashpoints} \xB7 Accords Signed: ${snap.dilemmasResolved}</span>
          <button class="primary-btn" data-el="retry">${isVictory ? "PLAY AGAIN" : "RETRY TRANSITION"}</button>
        </div>
      </div>
    `;
      card.querySelector('[data-el="retry"]').addEventListener("click", () => this.cb.onRestart());
      this.endModal.innerHTML = "";
      this.endModal.appendChild(card);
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
    const sim = new Simulation();
    const audio = new AudioController();
    const uiRoot = document.getElementById("ui-root");
    let selectedAction = null;
    let focusedRegion = null;
    const mapScene = new MapScene();
    const syncSelection = () => {
      mapScene.setSelection(selectedAction, focusedRegion);
      ui.update(sim.getSnapshot(), selectedAction, focusedRegion);
    };
    const handleRegionClick = (regionId) => {
      const snap = sim.getSnapshot();
      if (snap.screen !== "playing") return;
      void audio.initAndUnlock();
      if (selectedAction) {
        const ok = sim.deploy(selectedAction, regionId);
        if (ok) {
          selectedAction = null;
          focusedRegion = null;
          syncSelection();
          return;
        }
      }
      focusedRegion = focusedRegion === regionId ? null : regionId;
      audio.playSfx("click");
      syncSelection();
    };
    const handleSelectAction = (action) => {
      const snap = sim.getSnapshot();
      if (snap.screen !== "playing") return;
      void audio.initAndUnlock();
      if (focusedRegion) {
        const ok = sim.deploy(action, focusedRegion);
        if (ok) {
          selectedAction = null;
          focusedRegion = null;
          syncSelection();
          return;
        }
      }
      selectedAction = selectedAction === action ? null : action;
      audio.playSfx("click");
      syncSelection();
    };
    const startGame = () => {
      void audio.initAndUnlock();
      audio.playSfx("click");
      selectedAction = null;
      focusedRegion = null;
      sim.start();
      syncSelection();
    };
    const ui = new UIOverlay(uiRoot, {
      onStart: startGame,
      onRestart: startGame,
      onSelectAction: handleSelectAction,
      onResolveDilemma: (idx) => {
        void audio.initAndUnlock();
        sim.resolveDilemma(idx);
      },
      onTogglePause: () => {
        void audio.initAndUnlock();
        audio.playSfx("click");
        sim.togglePause();
      },
      onToggleSpeed: () => {
        void audio.initAndUnlock();
        audio.playSfx("click");
        sim.toggleSpeed();
      },
      onToggleMute: () => {
        const muted = audio.toggleMute();
        ui.setMuted(muted);
      }
    });
    ui.setMuted(audio.isMuted());
    mapScene.bindSimulation(sim, handleRegionClick, () => {
      ui.setReady(true);
    });
    const updateWindowHandle = (snap) => {
      const lives = Math.max(0, Math.round(snap.metrics.stability));
      window.game = {
        state: {
          screen: snap.screen === "victory" ? "gameover" : snap.screen,
          score: snap.score,
          lives,
          month: snap.month,
          metrics: snap.metrics,
          tokens: snap.tokens,
          activeFlashpoints: snap.flashpoints.length,
          securedPillars: snap.securedPillars,
          player: {
            selectedAction,
            focusedRegion
          }
        },
        sim(seconds) {
          const stepSize = 0.1;
          let rem = seconds;
          while (rem > 0) {
            const dt = Math.min(stepSize, rem);
            sim.step(dt);
            rem -= dt;
          }
        },
        pause() {
          sim.setPaused(true);
        },
        resume() {
          sim.setPaused(false);
        },
        start() {
          startGame();
        },
        deploy(action, regionId) {
          return sim.deploy(action, regionId);
        },
        resolveDilemma(choiceIndex) {
          return sim.resolveDilemma(choiceIndex);
        }
      };
    };
    sim.on("stateChanged", (snap) => {
      ui.update(snap, selectedAction, focusedRegion);
      updateWindowHandle(snap);
    });
    sim.on("deployed", (ev) => {
      audio.playSfx(ev.resolved ? "resolve" : "deploy");
      if (navigator.vibrate) navigator.vibrate(15);
    });
    sim.on("flashpointSpawned", () => {
      audio.playSfx("alert");
    });
    sim.on("dilemmaOpened", () => {
      audio.playSfx("alert");
    });
    sim.on("dilemmaResolved", (ev) => {
      audio.playSfx(ev.positive ? "dial_up" : "dial_down");
    });
    sim.on("ended", (ev) => {
      audio.playSfx(ev.victory ? "victory" : "dial_down");
    });
    sim.reset(false);
    updateWindowHandle(sim.getSnapshot());
    window.addEventListener("keydown", (e) => {
      const snap = sim.getSnapshot();
      if (e.key === "m" || e.key === "M") {
        const muted = audio.toggleMute();
        ui.setMuted(muted);
        return;
      }
      if (snap.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        startGame();
        return;
      }
      if (snap.screen === "playing") {
        if (e.key === " ") {
          e.preventDefault();
          sim.togglePause();
          return;
        }
        const act = ACTIONS.find((a) => a.hotkey === e.key);
        if (act) {
          handleSelectAction(act.id);
        }
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#151c33",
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
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          sim.setPaused(true);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          sim.setPaused(false);
        });
      }
    });
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTQxVWdyTS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvZGF0YS9jb250ZW50LnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL0F1ZGlvQ29udHJvbGxlci50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zeXN0ZW1zL1NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpL1VJT3ZlcmxheS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQUNUSU9OUyB9IGZyb20gJy4vZGF0YS9jb250ZW50JztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9zeXN0ZW1zL0F1ZGlvQ29udHJvbGxlcic7XG5pbXBvcnQgeyBTaW11bGF0aW9uIH0gZnJvbSAnLi9zeXN0ZW1zL1NpbXVsYXRpb24nO1xuaW1wb3J0IHsgVUlPdmVybGF5IH0gZnJvbSAnLi91aS9VSU92ZXJsYXknO1xuaW1wb3J0IHR5cGUgeyBBY3Rpb25UeXBlLCBSZWdpb25JZCwgU2ltU3RhdGVTbmFwc2hvdCB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgaWYgZm9udCBsb2FkaW5nIGZhaWxzIGluIGhlYWRsZXNzIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBTaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvQ29udHJvbGxlcigpO1xuICBjb25zdCB1aVJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktcm9vdCcpITtcblxuICBsZXQgc2VsZWN0ZWRBY3Rpb246IEFjdGlvblR5cGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGZvY3VzZWRSZWdpb246IFJlZ2lvbklkIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcblxuICBjb25zdCBzeW5jU2VsZWN0aW9uID0gKCkgPT4ge1xuICAgIG1hcFNjZW5lLnNldFNlbGVjdGlvbihzZWxlY3RlZEFjdGlvbiwgZm9jdXNlZFJlZ2lvbik7XG4gICAgdWkudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCBzZWxlY3RlZEFjdGlvbiwgZm9jdXNlZFJlZ2lvbik7XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlUmVnaW9uQ2xpY2sgPSAocmVnaW9uSWQ6IFJlZ2lvbklkKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdm9pZCBhdWRpby5pbml0QW5kVW5sb2NrKCk7XG5cbiAgICBpZiAoc2VsZWN0ZWRBY3Rpb24pIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLmRlcGxveShzZWxlY3RlZEFjdGlvbiwgcmVnaW9uSWQpO1xuICAgICAgaWYgKG9rKSB7XG4gICAgICAgIHNlbGVjdGVkQWN0aW9uID0gbnVsbDtcbiAgICAgICAgZm9jdXNlZFJlZ2lvbiA9IG51bGw7XG4gICAgICAgIHN5bmNTZWxlY3Rpb24oKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE90aGVyd2lzZSBmb2N1cyB0aGlzIHJlZ2lvbiAoY2xpY2tpbmcgYWdhaW4gY2xlYXJzIGZvY3VzKVxuICAgIGZvY3VzZWRSZWdpb24gPSBmb2N1c2VkUmVnaW9uID09PSByZWdpb25JZCA/IG51bGwgOiByZWdpb25JZDtcbiAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHN5bmNTZWxlY3Rpb24oKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVTZWxlY3RBY3Rpb24gPSAoYWN0aW9uOiBBY3Rpb25UeXBlKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdm9pZCBhdWRpby5pbml0QW5kVW5sb2NrKCk7XG5cbiAgICAvLyBJZiBhIHJlZ2lvbiBpcyBhbHJlYWR5IGZvY3VzZWQsIGRlcGxveSBpbW1lZGlhdGVseSFcbiAgICBpZiAoZm9jdXNlZFJlZ2lvbikge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uZGVwbG95KGFjdGlvbiwgZm9jdXNlZFJlZ2lvbik7XG4gICAgICBpZiAob2spIHtcbiAgICAgICAgc2VsZWN0ZWRBY3Rpb24gPSBudWxsO1xuICAgICAgICBmb2N1c2VkUmVnaW9uID0gbnVsbDtcbiAgICAgICAgc3luY1NlbGVjdGlvbigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgc2VsZWN0ZWRBY3Rpb24gPSBzZWxlY3RlZEFjdGlvbiA9PT0gYWN0aW9uID8gbnVsbCA6IGFjdGlvbjtcbiAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHN5bmNTZWxlY3Rpb24oKTtcbiAgfTtcblxuICBjb25zdCBzdGFydEdhbWUgPSAoKSA9PiB7XG4gICAgdm9pZCBhdWRpby5pbml0QW5kVW5sb2NrKCk7XG4gICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICBzZWxlY3RlZEFjdGlvbiA9IG51bGw7XG4gICAgZm9jdXNlZFJlZ2lvbiA9IG51bGw7XG4gICAgc2ltLnN0YXJ0KCk7XG4gICAgc3luY1NlbGVjdGlvbigpO1xuICB9O1xuXG4gIGNvbnN0IHVpID0gbmV3IFVJT3ZlcmxheSh1aVJvb3QsIHtcbiAgICBvblN0YXJ0OiBzdGFydEdhbWUsXG4gICAgb25SZXN0YXJ0OiBzdGFydEdhbWUsXG4gICAgb25TZWxlY3RBY3Rpb246IGhhbmRsZVNlbGVjdEFjdGlvbixcbiAgICBvblJlc29sdmVEaWxlbW1hOiAoaWR4KSA9PiB7XG4gICAgICB2b2lkIGF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgICAgIHNpbS5yZXNvbHZlRGlsZW1tYShpZHgpO1xuICAgIH0sXG4gICAgb25Ub2dnbGVQYXVzZTogKCkgPT4ge1xuICAgICAgdm9pZCBhdWRpby5pbml0QW5kVW5sb2NrKCk7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSxcbiAgICBvblRvZ2dsZVNwZWVkOiAoKSA9PiB7XG4gICAgICB2b2lkIGF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICBzaW0udG9nZ2xlU3BlZWQoKTtcbiAgICB9LFxuICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB1aS5zZXRNdXRlZChtdXRlZCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgdWkuc2V0TXV0ZWQoYXVkaW8uaXNNdXRlZCgpKTtcblxuICBtYXBTY2VuZS5iaW5kU2ltdWxhdGlvbihzaW0sIGhhbmRsZVJlZ2lvbkNsaWNrLCAoKSA9PiB7XG4gICAgdWkuc2V0UmVhZHkodHJ1ZSk7XG4gIH0pO1xuXG4gIC8vIFdpcmUgU2ltdWxhdGlvbiBldmVudHMgdG8gVUkgJiBBdWRpb1xuICBjb25zdCB1cGRhdGVXaW5kb3dIYW5kbGUgPSAoc25hcDogU2ltU3RhdGVTbmFwc2hvdCkgPT4ge1xuICAgIGNvbnN0IGxpdmVzID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzbmFwLm1ldHJpY3Muc3RhYmlsaXR5KSk7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46IHNuYXAuc2NyZWVuID09PSAndmljdG9yeScgPyAnZ2FtZW92ZXInIDogc25hcC5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzbmFwLnNjb3JlLFxuICAgICAgICBsaXZlcyxcbiAgICAgICAgbW9udGg6IHNuYXAubW9udGgsXG4gICAgICAgIG1ldHJpY3M6IHNuYXAubWV0cmljcyxcbiAgICAgICAgdG9rZW5zOiBzbmFwLnRva2VucyxcbiAgICAgICAgYWN0aXZlRmxhc2hwb2ludHM6IHNuYXAuZmxhc2hwb2ludHMubGVuZ3RoLFxuICAgICAgICBzZWN1cmVkUGlsbGFyczogc25hcC5zZWN1cmVkUGlsbGFycyxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgc2VsZWN0ZWRBY3Rpb24sXG4gICAgICAgICAgZm9jdXNlZFJlZ2lvbixcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IHN0ZXBTaXplID0gMC4xO1xuICAgICAgICBsZXQgcmVtID0gc2Vjb25kcztcbiAgICAgICAgd2hpbGUgKHJlbSA+IDApIHtcbiAgICAgICAgICBjb25zdCBkdCA9IE1hdGgubWluKHN0ZXBTaXplLCByZW0pO1xuICAgICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgICAgICByZW0gLT0gZHQ7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgIH0sXG4gICAgICByZXN1bWUoKSB7XG4gICAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0KCkge1xuICAgICAgICBzdGFydEdhbWUoKTtcbiAgICAgIH0sXG4gICAgICBkZXBsb3koYWN0aW9uOiBBY3Rpb25UeXBlLCByZWdpb25JZDogUmVnaW9uSWQpIHtcbiAgICAgICAgcmV0dXJuIHNpbS5kZXBsb3koYWN0aW9uLCByZWdpb25JZCk7XG4gICAgICB9LFxuICAgICAgcmVzb2x2ZURpbGVtbWEoY2hvaWNlSW5kZXg6IG51bWJlcikge1xuICAgICAgICByZXR1cm4gc2ltLnJlc29sdmVEaWxlbW1hKGNob2ljZUluZGV4KTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfTtcblxuICBzaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIChzbmFwKSA9PiB7XG4gICAgdWkudXBkYXRlKHNuYXAsIHNlbGVjdGVkQWN0aW9uLCBmb2N1c2VkUmVnaW9uKTtcbiAgICB1cGRhdGVXaW5kb3dIYW5kbGUoc25hcCk7XG4gIH0pO1xuXG4gIHNpbS5vbignZGVwbG95ZWQnLCAoZXYpID0+IHtcbiAgICBhdWRpby5wbGF5U2Z4KGV2LnJlc29sdmVkID8gJ3Jlc29sdmUnIDogJ2RlcGxveScpO1xuICAgIGlmIChuYXZpZ2F0b3IudmlicmF0ZSkgbmF2aWdhdG9yLnZpYnJhdGUoMTUpO1xuICB9KTtcblxuICBzaW0ub24oJ2ZsYXNocG9pbnRTcGF3bmVkJywgKCkgPT4ge1xuICAgIGF1ZGlvLnBsYXlTZngoJ2FsZXJ0Jyk7XG4gIH0pO1xuXG4gIHNpbS5vbignZGlsZW1tYU9wZW5lZCcsICgpID0+IHtcbiAgICBhdWRpby5wbGF5U2Z4KCdhbGVydCcpO1xuICB9KTtcblxuICBzaW0ub24oJ2RpbGVtbWFSZXNvbHZlZCcsIChldikgPT4ge1xuICAgIGF1ZGlvLnBsYXlTZngoZXYucG9zaXRpdmUgPyAnZGlhbF91cCcgOiAnZGlhbF9kb3duJyk7XG4gIH0pO1xuXG4gIHNpbS5vbignZW5kZWQnLCAoZXYpID0+IHtcbiAgICBhdWRpby5wbGF5U2Z4KGV2LnZpY3RvcnkgPyAndmljdG9yeScgOiAnZGlhbF9kb3duJyk7XG4gIH0pO1xuXG4gIC8vIEluaXRpYWxpemUgdGl0bGUgc3RhdGVcbiAgc2ltLnJlc2V0KGZhbHNlKTtcbiAgdXBkYXRlV2luZG93SGFuZGxlKHNpbS5nZXRTbmFwc2hvdCgpKTtcblxuICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBpZiAoZS5rZXkgPT09ICdtJyB8fCBlLmtleSA9PT0gJ00nKSB7XG4gICAgICBjb25zdCBtdXRlZCA9IGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHVpLnNldE11dGVkKG11dGVkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgc3RhcnRHYW1lKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBpZiAoZS5rZXkgPT09ICcgJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBhY3QgPSBBQ1RJT05TLmZpbmQoKGEpID0+IGEuaG90a2V5ID09PSBlLmtleSk7XG4gICAgICBpZiAoYWN0KSB7XG4gICAgICAgIGhhbmRsZVNlbGVjdEFjdGlvbihhY3QuaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgLy8gQm9vdCBQaGFzZXIgNCB3aXRoIHJlc3BvbnNpdmUgZnVsbC12aWV3cG9ydCBzY2FsaW5nICYgdHJpbGluZWFyIG1pcG1hcHNcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMTUxYzMzJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgIH0pO1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiaW1wb3J0IHR5cGUge1xuICBBY3Rpb25Db25maWcsXG4gIERpbGVtbWEsXG4gIEZsYXNocG9pbnRLaW5kLFxuICBQaGFzZUluZm8sXG4gIFBpbGxhcklkLFxuICBSZWdpb25Db25maWcsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFRPVEFMX01PTlRIUyA9IDUwOyAvLyBGZWIgMTk5MCAoMCkgLT4gQXByaWwgMTk5NCAoNTApXG5leHBvcnQgY29uc3QgU0VDT05EU19QRVJfTU9OVEggPSAyLjY7IC8vIH4xMzBzIHJlYWwgdGltZSBhdCAxeCBzcGVlZFxuXG5leHBvcnQgY29uc3QgUEhBU0VTOiBQaGFzZUluZm9bXSA9IFtcbiAgeyBpbmRleDogMCwgc3RhcnRNb250aDogMCwgZW5kTW9udGg6IDEzLCBsYWJlbDogJ1BoYXNlIEkgXHUwMEI3IFRhbGtzICYgU2FuY3Rpb25zICgxOTkwXHUyMDEzOTEpJyB9LFxuICB7IGluZGV4OiAxLCBzdGFydE1vbnRoOiAxMywgZW5kTW9udGg6IDI3LCBsYWJlbDogJ1BoYXNlIElJIFx1MDBCNyBDT0RFU0EgTmVnb3RpYXRpb25zICgxOTkxXHUyMDEzOTIpJyB9LFxuICB7IGluZGV4OiAyLCBzdGFydE1vbnRoOiAyNywgZW5kTW9udGg6IDQ0LCBsYWJlbDogJ1BoYXNlIElJSSBcdTAwQjcgQ29uc3RpdHV0aW9uYWwgRGVzaWduICgxOTkzKScgfSxcbiAgeyBpbmRleDogMywgc3RhcnRNb250aDogNDQsIGVuZE1vbnRoOiA1MCwgbGFiZWw6ICdQaGFzZSBJViBcdTAwQjcgUm9hZCB0byBBcHJpbCAxOTk0IEJhbGxvdCcgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBQSUxMQVJfTEFCRUxTOiBSZWNvcmQ8UGlsbGFySWQsIHN0cmluZz4gPSB7XG4gIGJpbGxfb2ZfcmlnaHRzOiAnQmlsbCBvZiBSaWdodHMnLFxuICBwcm9wb3J0aW9uYWxfcmVwOiAnUHJvcG9ydGlvbmFsIFJlcHJlc2VudGF0aW9uJyxcbiAgY29uc3RpdHV0aW9uYWxfY291cnQ6ICdJbmRlcGVuZGVudCBDb25zdGl0dXRpb25hbCBDb3VydCcsXG4gIGxhYm9yX2FjY29yZDogJ0Vjb25vbWljICYgTGFib3IgQWNjb3JkJyxcbiAgdHJ1dGhfcmVjb25jaWxpYXRpb246ICdUcnV0aCAmIFJlY29uY2lsaWF0aW9uIE1hbmRhdGUnLFxufTtcblxuZXhwb3J0IGNvbnN0IFJFR0lPTlM6IFJlZ2lvbkNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICd3ZXN0ZXJuX2NhcGUnLFxuICAgIG5hbWU6ICdXZXN0ZXJuIENhcGUnLFxuICAgIHN1YnRpdGxlOiAnQ2l2aWMgJiBQYXJsaWFtZW50YXJ5IEZvcnVtcycsXG4gICAgbng6IDAuMzA1LFxuICAgIG55OiAwLjgwLFxuICAgIG5laWdoYm9yczogWydub3J0aGVybl9rYXJvbycsICdlYXN0ZXJuX2NhcGUnXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbm9ydGhlcm5fa2Fyb28nLFxuICAgIG5hbWU6ICdOb3J0aGVybiBLYXJvbycsXG4gICAgc3VidGl0bGU6ICdJbnRlcmlvciAmIE1pbmluZyBDb3JyaWRvcicsXG4gICAgbng6IDAuNDA1LFxuICAgIG55OiAwLjYwLFxuICAgIG5laWdoYm9yczogWyd3ZXN0ZXJuX2NhcGUnLCAnZWFzdGVybl9jYXBlJywgJ3dpdHdhdGVyc3JhbmQnXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZWFzdGVybl9jYXBlJyxcbiAgICBuYW1lOiAnRWFzdGVybiBDYXBlJyxcbiAgICBzdWJ0aXRsZTogJ0NvYXN0YWwgVW5pb24gJiBDaXZpYyBIdWJzJyxcbiAgICBueDogMC41NDUsXG4gICAgbnk6IDAuNzcsXG4gICAgbmVpZ2hib3JzOiBbJ3dlc3Rlcm5fY2FwZScsICdub3J0aGVybl9rYXJvbycsICdrd2F6dWx1X25hdGFsJ10sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3dpdHdhdGVyc3JhbmQnLFxuICAgIG5hbWU6ICdXaXR3YXRlcnNyYW5kJyxcbiAgICBzdWJ0aXRsZTogJ0NPREVTQSAmIEluZHVzdHJpYWwgSGVhcnRsYW5kJyxcbiAgICBueDogMC42MSxcbiAgICBueTogMC40MSxcbiAgICBuZWlnaGJvcnM6IFsnbm9ydGhlcm5fa2Fyb28nLCAna3dhenVsdV9uYXRhbCcsICdub3J0aGVybl9mcm9udGllciddLFxuICB9LFxuICB7XG4gICAgaWQ6ICdrd2F6dWx1X25hdGFsJyxcbiAgICBuYW1lOiAnS3dhWnVsdS1OYXRhbCcsXG4gICAgc3VidGl0bGU6ICdNaWRsYW5kcyAmIENvYXN0YWwgQ29tbXVuaXRpZXMnLFxuICAgIG54OiAwLjcyLFxuICAgIG55OiAwLjU3LFxuICAgIG5laWdoYm9yczogWydlYXN0ZXJuX2NhcGUnLCAnd2l0d2F0ZXJzcmFuZCcsICdub3J0aGVybl9mcm9udGllciddLFxuICB9LFxuICB7XG4gICAgaWQ6ICdub3J0aGVybl9mcm9udGllcicsXG4gICAgbmFtZTogJ05vcnRoZXJuIEZyb250aWVyJyxcbiAgICBzdWJ0aXRsZTogJ1J1cmFsICYgUmVnaW9uYWwgQ291bmNpbHMnLFxuICAgIG54OiAwLjY5NSxcbiAgICBueTogMC4yNCxcbiAgICBuZWlnaGJvcnM6IFsnd2l0d2F0ZXJzcmFuZCcsICdrd2F6dWx1X25hdGFsJ10sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgQUNUSU9OUzogQWN0aW9uQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ2NvbW1pdHRlZScsXG4gICAgbmFtZTogJ1BlYWNlIENvbW1pdHRlZScsXG4gICAgc2hvcnRMYWJlbDogJ0RlZnVzZSArIFNhZmUgWm9uZScsXG4gICAgaWNvblBhdGg6ICdhc3NldHMvc3ByaXRlcy90b2tlbl9jb21taXR0ZWUucG5nJyxcbiAgICB0ZXh0dXJlS2V5OiAndG9rZW5fY29tbWl0dGVlJyxcbiAgICBjb3N0OiAxLFxuICAgIGNvb2xkb3duU2VjOiA0LFxuICAgIGRlc2NyaXB0aW9uOiAnU3RlYWR5IGhvdHNwb3QgZGVmdXNhbCBhbmQgZXN0YWJsaXNoZXMgYSBsb2NhbCBTYWZlIFpvbmUuJyxcbiAgICBob3RrZXk6ICcxJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYnJvYWRjYXN0JyxcbiAgICBuYW1lOiAnRW1lcmdlbmN5IEJyb2FkY2FzdCcsXG4gICAgc2hvcnRMYWJlbDogJ0NhbG0gUnVtb3JzIEFyZWEnLFxuICAgIGljb25QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG9rZW5fYnJvYWRjYXN0LnBuZycsXG4gICAgdGV4dHVyZUtleTogJ3Rva2VuX2Jyb2FkY2FzdCcsXG4gICAgY29zdDogMSxcbiAgICBjb29sZG93blNlYzogNixcbiAgICBkZXNjcmlwdGlvbjogJ0NhbG1zIHJ1bW9ycyBpbiB0aGUgcmVnaW9uIGFuZCBuZWlnaGJvcmluZyBwcm92aW5jZXMsIGhhbHRpbmcgc3ByZWFkLicsXG4gICAgaG90a2V5OiAnMicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VsZGVyJyxcbiAgICBuYW1lOiAnUmVzcGVjdGVkIEVsZGVycycsXG4gICAgc2hvcnRMYWJlbDogJ0NlYXNlZmlyZSArIFVuaXR5JyxcbiAgICBpY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rva2VuX2VsZGVyLnBuZycsXG4gICAgdGV4dHVyZUtleTogJ3Rva2VuX2VsZGVyJyxcbiAgICBjb3N0OiAyLFxuICAgIGNvb2xkb3duU2VjOiAxMCxcbiAgICBkZXNjcmlwdGlvbjogJ0hpZ2gtaW1wYWN0IGNlYXNlZmlyZSBtZWRpYXRpb247IHJlc29sdmVzIG1ham9yIGZsYXNocG9pbnRzIGFuZCBsaWZ0cyBVbml0eS4nLFxuICAgIGhvdGtleTogJzMnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvYnNlcnZlcicsXG4gICAgbmFtZTogJ0ludGwuIE9ic2VydmVycycsXG4gICAgc2hvcnRMYWJlbDogJ1RydXN0ICsgU3RhYmlsaXplJyxcbiAgICBpY29uUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Rva2VuX29ic2VydmVyLnBuZycsXG4gICAgdGV4dHVyZUtleTogJ3Rva2VuX29ic2VydmVyJyxcbiAgICBjb3N0OiAyLFxuICAgIGNvb2xkb3duU2VjOiAxMSxcbiAgICBkZXNjcmlwdGlvbjogJ0RlcGxveXMgdW5hcm1lZCBpbnRlcm5hdGlvbmFsIG1vbml0b3JzIHRvIGJvb3N0IFRydXN0IGFuZCBzaGllbGQgaG90c3BvdHMuJyxcbiAgICBob3RrZXk6ICc0JyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBGTEFTSFBPSU5UX1RFTVBMQVRFUzogUmVjb3JkPFxuICBGbGFzaHBvaW50S2luZCxcbiAgeyBsYWJlbDogc3RyaW5nOyB0aXRsZXM6IHN0cmluZ1tdOyBjb2xvcjogbnVtYmVyIH1cbj4gPSB7XG4gIHJ1bW9yX3BhbmljOiB7XG4gICAgbGFiZWw6ICdSdW1vciBQYW5pYycsXG4gICAgdGl0bGVzOiBbJ0ZhbHNlIEJhbGxvdCBSdW1vcnMnLCAnVG93bnNoaXAgQ3VyZmV3IFBhbmljJywgJ1JhZGlvIERpc2luZm9ybWF0aW9uJ10sXG4gICAgY29sb3I6IDB4ZTY5ZjNhLFxuICB9LFxuICBlY29ub21pY19zdHJpa2U6IHtcbiAgICBsYWJlbDogJ0Vjb25vbWljIFN0cmlrZScsXG4gICAgdGl0bGVzOiBbJ01pbmV3b3JrZXIgV2Fsa291dCcsICdUcmFuc2l0ICYgUG9ydCBTdHJpa2UnLCAnRmFjdG9yeSBXYWdlIERlYWRsb2NrJ10sXG4gICAgY29sb3I6IDB4ZDk2YjM4LFxuICB9LFxuICBkaXNydXB0b3JfcmFsbHk6IHtcbiAgICBsYWJlbDogJ0Rpc3J1cHRvciBSYWxseScsXG4gICAgdGl0bGVzOiBbJ0hhcmRsaW5lciBSYWxseScsICdBbnRpLVRhbGtzIE1hcmNoJywgJ1Byb3ZvY2F0ZXVyIENvbnZveSddLFxuICAgIGNvbG9yOiAweGM5M2IzYixcbiAgfSxcbiAgcmVnaW9uYWxfY2xhc2g6IHtcbiAgICBsYWJlbDogJ1JlZ2lvbmFsIEZsYXNocG9pbnQnLFxuICAgIHRpdGxlczogWydIb3N0ZWwtQ29tbXVuaXR5IFRlbnNpb24nLCAnQm9yZGVyIENoZWNrcG9pbnQgQ2xhc2gnLCAnRWxlY3Rpb24gQm95Y290dCBGbGFyZSddLFxuICAgIGNvbG9yOiAweGI4MmUzYixcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBESUxFTU1BUzogRGlsZW1tYVtdID0gW1xuICB7XG4gICAgaWQ6ICdzYW5jdGlvbnNfb3BlbmluZycsXG4gICAgdHJpZ2dlck1vbnRoOiA2LFxuICAgIGRhdGVMYWJlbDogJ0F1Z3VzdCAxOTkwJyxcbiAgICBwaGFzZUxhYmVsOiAnUGhhc2UgSSBcdTAwQjcgVGFsa3MgJiBTYW5jdGlvbnMnLFxuICAgIHRpdGxlOiAnU2FuY3Rpb25zIFJlbGllZiAmIFByZWxpbWluYXJ5IEFjY29yZCcsXG4gICAgc3BlYWtlcjogJ0RyLiBMZXJhdG8gTmRsb3Z1IFx1MDBCNyBFY29ub21pYyBUcmFuc2l0aW9uIEVudm95JyxcbiAgICBxdW90ZTpcbiAgICAgICdcdTIwMUNGb3JlaWduIG1hcmtldHMgYXJlIHdhaXRpbmcgb24gb3VyIHNpZ25hbC4gTGlmdCBzYW5jdGlvbnMgdG9vIGVhcmx5IGFuZCBkZWxlZ2F0ZXMgbG9zZSBsZXZlcmFnZTsgaG9sZCB0aGVtIHRvbyByaWdpZGx5IGFuZCBqb2IgbG9zc2VzIHdpbGwgaWduaXRlIHRoZSB0b3duc2hpcHMuXHUyMDFEJyxcbiAgICBjb250ZXh0OlxuICAgICAgJ1ByZWxpbWluYXJ5IHRhbGtzIGhhdmUgb3BlbmVkIGZvbGxvd2luZyB0aGUgcmVsZWFzZSBvZiBwb2xpdGljYWwgcHJpc29uZXJzLiBJbnRlcm5hdGlvbmFsIHBhcnRuZXJzIGFzayBmb3IgYSBjbGVhciByb2FkbWFwIHR5aW5nIHBoYXNlZCBzYW5jdGlvbnMgcmVsaWVmIHRvIHZlcmlmaWVkIG5lZ290aWF0aW9uIG1pbGVzdG9uZXMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncGhhc2VkX2JlbmNobWFya3MnLFxuICAgICAgICB0aXRsZTogJ1BoYXNlZCBTYW5jdGlvbnMgUmVsaWVmIFRpZWQgdG8gQmVuY2htYXJrcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdMaW5rIHRyYWRlIHJlb3BlbmluZyBkaXJlY3RseSB0byBjb25jcmV0ZSBsZWdhbCByZWZvcm1zIGFuZCBtdWx0aS1wYXJ0eSB3b3JraW5nIGdyb3Vwcy4nLFxuICAgICAgICBlZmZlY3RzOiB7IHVuaXR5OiA3LCB0cnVzdDogOSwgc3RhYmlsaXR5OiA0LCByZWFkaW5lc3M6IDEyIH0sXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0ludGVybmF0aW9uYWwgZW52b3lzIGVuZG9yc2UgYmVuY2htYXJrZWQgc2FuY3Rpb25zIHJlbGllZi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdrZWVwX3ByZXNzdXJlJyxcbiAgICAgICAgdGl0bGU6ICdNYWludGFpbiBGdWxsIFNhbmN0aW9ucyBVbnRpbCBJbnRlcmltIENoYXJ0ZXInLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnS2VlcCBtYXhpbXVtIGRpcGxvbWF0aWMgbGV2ZXJhZ2UgdG8gYWNjZWxlcmF0ZSB0YWxrcywgcmlza2luZyBzaG9ydC10ZXJtIGVjb25vbWljIHVucmVzdC4nLFxuICAgICAgICBlZmZlY3RzOiB7IHVuaXR5OiA5LCB0cnVzdDogNCwgc3RhYmlsaXR5OiAtNiwgcmVhZGluZXNzOiAxMCwgdG9rZW5zOiAxIH0sXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0xpYmVyYXRpb24gZGVsZWdhdGVzIHJhbGx5IGJlaGluZCBmaXJtIGRpcGxvbWF0aWMgbGV2ZXJhZ2UuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncmFwaWRfcmVvcGVuaW5nJyxcbiAgICAgICAgdGl0bGU6ICdJbW1lZGlhdGUgSW52ZXN0bWVudCAmIFN0YWJpbGl6YXRpb24gUGFja2FnZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdDYWxtIGNvbW1lcmNpYWwgbWFya2V0cyByYXBpZGx5IHRvIGZ1bmQgbXVuaWNpcGFsIHBlYWNlIG9mZmljZXMsIHRob3VnaCBjaXZpYyBncm91cHMgZ3JvdyB3YXJ5LicsXG4gICAgICAgIGVmZmVjdHM6IHsgdW5pdHk6IC01LCB0cnVzdDogNiwgc3RhYmlsaXR5OiAxMCwgcmVhZGluZXNzOiA4IH0sXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0VtZXJnZW5jeSBzdGFiaWxpemF0aW9uIGZ1bmRzIGJvbHN0ZXIgbXVuaWNpcGFsIGNhbG0uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29kZXNhX2JpbGxfb2ZfcmlnaHRzJyxcbiAgICB0cmlnZ2VyTW9udGg6IDE1LFxuICAgIGRhdGVMYWJlbDogJ01heSAxOTkxJyxcbiAgICBwaGFzZUxhYmVsOiAnUGhhc2UgSUkgXHUwMEI3IENPREVTQSBOZWdvdGlhdGlvbnMnLFxuICAgIHRpdGxlOiAnRW50cmVuY2hpbmcgdGhlIEJpbGwgb2YgUmlnaHRzJyxcbiAgICBzcGVha2VyOiAnQWR2b2NhdGUgTm9tc2EgRGxhbWluaSBcdTAwQjcgQ29uc3RpdHV0aW9uYWwgSnVyaXN0JyxcbiAgICBxdW90ZTpcbiAgICAgICdcdTIwMUNBIGRlbW9jcmF0aWMgYmFsbG90IGFsb25lIGlzIG5vdCBlbm91Z2guIEV2ZXJ5IGNpdGl6ZW4gbXVzdCBzZWUgdGhlaXIgZGlnbml0eSwgbGFuZ3VhZ2UsIGFuZCBlcXVhbCBwcm90ZWN0aW9uIGVuZ3JhdmVkIGluIHN1cHJlbWUgbGF3Llx1MjAxRCcsXG4gICAgY29udGV4dDpcbiAgICAgICdNdWx0aS1wYXJ0eSBkZWxlZ2F0ZXMgYXQgdGhlIGNvbnZlbnRpb24gYXJlIGRlYWRsb2NrZWQgb3ZlciB3aGV0aGVyIHRoZSBuZXcgQmlsbCBvZiBSaWdodHMgc2hvdWxkIGltbWVkaWF0ZWx5IG92ZXJyaWRlIHBhcmxpYW1lbnRhcnkgc3RhdHV0ZXMgYW5kIHByb3RlY3QgYm90aCBjaXZpYyBmcmVlZG9tcyBhbmQgc29jaW8tZWNvbm9taWMgZGlnbml0eS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdpbmNsdXNpdmVfY2hhcnRlcicsXG4gICAgICAgIHRpdGxlOiAnU3VwcmVtZSBDaGFydGVyIG9mIENpdmlsICYgU29jaW8tRWNvbm9taWMgUmlnaHRzJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0Vuc2hyaW5lIHVuaXZlcnNhbCBlcXVhbGl0eSwgbGFuZ3VhZ2UgcHJvdGVjdGlvbnMsIGFuZCBlbmZvcmNlYWJsZSByaWdodHMgYWJvdmUgYW55IHNpbmdsZSBwYXJ0eS4nLFxuICAgICAgICBlZmZlY3RzOiB7IHVuaXR5OiAxMCwgdHJ1c3Q6IDExLCBzdGFiaWxpdHk6IDQsIHJlYWRpbmVzczogMTYsIHBpbGxhcjogJ2JpbGxfb2ZfcmlnaHRzJyB9LFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdCaWxsIG9mIFJpZ2h0cyBlbnNocmluZWQgYXMgdGhlIGNvcm5lcnN0b25lIG9mIHRoZSBpbnRlcmltIGNoYXJ0ZXIhJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncGhhc2VkX2NoYXJ0ZXInLFxuICAgICAgICB0aXRsZTogJ1R3by1TdGFnZSBJbnRlcmltIFJpZ2h0cyBGcmFtZXdvcmsnLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnQWRvcHQgY29yZSBjaXZpbCBsaWJlcnRpZXMgaW1tZWRpYXRlbHkgYW5kIGRlZmVyIHByb3BlcnR5IGFuZCBsYWJvciBjbGF1c2VzIHRvIHRoZSBlbGVjdGVkIGFzc2VtYmx5LicsXG4gICAgICAgIGVmZmVjdHM6IHsgdW5pdHk6IDUsIHRydXN0OiA2LCBzdGFiaWxpdHk6IDcsIHJlYWRpbmVzczogMTIsIHBpbGxhcjogJ2JpbGxfb2ZfcmlnaHRzJyB9LFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdEZWxlZ2F0ZXMgc2lnbiBhIHN0YWdlZCBCaWxsIG9mIFJpZ2h0cyB0byBrZWVwIHRhbGtzIG1vdmluZy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlY29ub21pY19zdHJpa2VfY29tcHJvbWlzZScsXG4gICAgdHJpZ2dlck1vbnRoOiAyMyxcbiAgICBkYXRlTGFiZWw6ICdKYW51YXJ5IDE5OTInLFxuICAgIHBoYXNlTGFiZWw6ICdQaGFzZSBJSSBcdTAwQjcgQ09ERVNBIE5lZ290aWF0aW9ucycsXG4gICAgdGl0bGU6ICdOYXRpb253aWRlIEVjb25vbWljIFN0cmlrZSAmIExhYm9yIFBhY3QnLFxuICAgIHNwZWFrZXI6ICdDb21yYWRlIFNpcGhvIEtodW1hbG8gXHUwMEI3IExhYm9yICYgQ2l2aWMgT3JnYW5pemVyJyxcbiAgICBxdW90ZTpcbiAgICAgICdcdTIwMUNXb3JrZXJzIG1hcmNoZWQgdG8gd2luIGRlbW9jcmFjeSwgbm90IHRvIHdhdGNoIHRoZWlyIGZhY3RvcmllcyBzaHV0IG91dCBvZiB0aGUgYmFyZ2FpbmluZyB0YWJsZS4gQnJpbmcgbGFib3IgaW50byB0aGUgdHJhbnNpdGlvbiBvciB0aGUgZWNvbm9teSBoYWx0cy5cdTIwMUQnLFxuICAgIGNvbnRleHQ6XG4gICAgICAnQSBzdWRkZW4gbmF0aW9ud2lkZSBpbmR1c3RyaWFsIHN0cmlrZSBoYXMgZGlzcnVwdGVkIHRhbGtzIGluIHRoZSBXaXR3YXRlcnNyYW5kLCB0aHJlYXRlbmluZyB0byBmcmFjdHVyZSB0aGUgbmVnb3RpYXRpbmcgdGFibGUgdW5sZXNzIGFuIGVtZXJnZW5jeSBsYWJvci1idXNpbmVzcy1zdGF0ZSBjb21wcm9taXNlIGlzIGJyb2tlcmVkLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3RyaXBhcnRpdGVfY291bmNpbCcsXG4gICAgICAgIHRpdGxlOiAnRXN0YWJsaXNoIFRyaXBhcnRpdGUgRWNvbm9taWMgJiBMYWJvciBDb3VuY2lsJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0dpdmUgdW5pb25zLCBlbXBsb3llcnMsIGFuZCBuZWdvdGlhdG9ycyBhIGpvaW50IHNlYXQgdG8gY28tZGVzaWduIHRyYW5zaXRpb24gZWNvbm9taWMgcG9saWN5LicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICB1bml0eTogOSxcbiAgICAgICAgICB0cnVzdDogOCxcbiAgICAgICAgICBzdGFiaWxpdHk6IDYsXG4gICAgICAgICAgcmVhZGluZXNzOiAxNCxcbiAgICAgICAgICBwaWxsYXI6ICdsYWJvcl9hY2NvcmQnLFxuICAgICAgICAgIGNvb2xBbGxGbGFzaHBvaW50czogMjUsXG4gICAgICAgIH0sXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ1RyaXBhcnRpdGUgTGFib3IgQWNjb3JkIGVuZHMgdGhlIHN0cmlrZSBhbmQgc3RhYmlsaXplcyBpbmR1c3RyeSEnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvdmVydGltZV9tYXJhdGhvbicsXG4gICAgICAgIHRpdGxlOiAnT3ZlcnRpbWUgTWVkaWF0aW9uIE1hcmF0aG9uIHdpdGggSW50ZXJpbSBXYWdlIFJlbGllZicsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdLZWVwIGRlbGVnYXRlcyBsb2NrZWQgaW4gNDgtaG91ciB0YWxrcyB0byBwYXNzIGVtZXJnZW5jeSB3b3JrZXIgcHJvdGVjdGlvbnMgd2hpbGUgY29vbGluZyB0ZW5zaW9ucy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgdW5pdHk6IDYsXG4gICAgICAgICAgdHJ1c3Q6IDcsXG4gICAgICAgICAgc3RhYmlsaXR5OiAtNCxcbiAgICAgICAgICByZWFkaW5lc3M6IDEyLFxuICAgICAgICAgIHRva2VuczogMSxcbiAgICAgICAgICBwaWxsYXI6ICdsYWJvcl9hY2NvcmQnLFxuICAgICAgICB9LFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdPdmVydGltZSBtZWRpYXRpb24gcHJvZHVjZXMgYW4gaW50ZXJpbSB3YWdlIGNvbXByb21pc2UuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVmZXJfbGFib3InLFxuICAgICAgICB0aXRsZTogJ0RlZmVyIEVjb25vbWljIERpc3B1dGVzIFVudGlsIEFmdGVyIEVsZWN0aW9uJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ1Byb3RlY3QgaW1tZWRpYXRlIGNvbnN0aXR1dGlvbmFsIHRpbWVsaW5lcywgdGhvdWdoIGZydXN0cmF0ZWQgd29ya2VycyBzdGFnZSByZWdpb25hbCB3YWxrb3V0cy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgdW5pdHk6IC03LFxuICAgICAgICAgIHRydXN0OiAtNCxcbiAgICAgICAgICBzdGFiaWxpdHk6IC04LFxuICAgICAgICAgIHJlYWRpbmVzczogOSxcbiAgICAgICAgICBzcGF3blN0cmlrZTogJ3dpdHdhdGVyc3JhbmQnLFxuICAgICAgICB9LFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdEZWZlcnJpbmcgbGFib3IgdGFsa3MgdHJpZ2dlcnMgcmVuZXdlZCBzdHJpa2VzIGluIFdpdHdhdGVyc3JhbmQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncHJvcG9ydGlvbmFsX3JlcHJlc2VudGF0aW9uJyxcbiAgICB0cmlnZ2VyTW9udGg6IDMyLFxuICAgIGRhdGVMYWJlbDogJ09jdG9iZXIgMTk5MicsXG4gICAgcGhhc2VMYWJlbDogJ1BoYXNlIElJSSBcdTAwQjcgQ29uc3RpdHV0aW9uYWwgRGVzaWduJyxcbiAgICB0aXRsZTogJ1Byb3BvcnRpb25hbCBSZXByZXNlbnRhdGlvbiAmIFVuaXR5IENhYmluZXQnLFxuICAgIHNwZWFrZXI6ICdNaW5pc3RlciBQaWV0ZXIgdmFuIGRlciBNZXJ3ZSBcdTAwQjcgSW50ZXJpbSBSZWZvcm0gRGVsZWdhdGUnLFxuICAgIHF1b3RlOlxuICAgICAgJ1x1MjAxQ0lmIHdpbm5lci10YWtlcy1hbGwgbG9ja3Mgc21hbGxlciBjb25zdGl0dWVuY2llcyBvdXQgb24gZGF5IG9uZSwgZmVhciB3aWxsIGRyaXZlIHRoZW0gYXdheSBmcm9tIHRoZSBiYWxsb3QgYm94LiBQcm9wb3J0aW9uYWwgc2VhdHMgZ2l2ZSBldmVyeW9uZSBhIHN0YWtlIGluIHBlYWNlLlx1MjAxRCcsXG4gICAgY29udGV4dDpcbiAgICAgICdOZWdvdGlhdG9ycyBtdXN0IGNob29zZSB0aGUgZWxlY3RvcmFsIHN5c3RlbSBmb3IgdGhlIDE5OTQgYmFsbG90LiBBIHByb3BvcnRpb25hbCBsaXN0IHN5c3RlbSB3aXRoIGEgZml2ZS15ZWFyIEdvdmVybm1lbnQgb2YgTmF0aW9uYWwgVW5pdHkgY291bGQgcmVhc3N1cmUgbmVydm91cyBtaW5vcml0aWVzIHdoaWxlIGhvbm9yaW5nIG1ham9yaXR5IHJ1bGUuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncHJfZ251JyxcbiAgICAgICAgdGl0bGU6ICdQcm9wb3J0aW9uYWwgUmVwcmVzZW50YXRpb24gKyBVbml0eSBHb3Zlcm5tZW50JyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0FsbG9jYXRlIHBhcmxpYW1lbnRhcnkgc2VhdHMgcHJvcG9ydGlvbmFsbHkgYW5kIGludml0ZSBwYXJ0aWVzIGFib3ZlIDUlIGludG8gYSBmaXZlLXllYXIgVW5pdHkgQ2FiaW5ldC4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgdW5pdHk6IDEyLFxuICAgICAgICAgIHRydXN0OiAxMCxcbiAgICAgICAgICBzdGFiaWxpdHk6IDgsXG4gICAgICAgICAgcmVhZGluZXNzOiAxNixcbiAgICAgICAgICBwaWxsYXI6ICdwcm9wb3J0aW9uYWxfcmVwJyxcbiAgICAgICAgfSxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnUHJvcG9ydGlvbmFsIFJlcHJlc2VudGF0aW9uICYgVW5pdHkgR292ZXJubWVudCBicmVhayB0aGUgZGVhZGxvY2shJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncHJfcmVnaW9uYWwnLFxuICAgICAgICB0aXRsZTogJ1Byb3BvcnRpb25hbCBMaXN0cyB3aXRoIFN0cm9uZyBQcm92aW5jaWFsIEFzc2VtYmxpZXMnLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnQ29tYmluZSBuYXRpb25hbCBwcm9wb3J0aW9uYWwgYmFsbG90cyB3aXRoIHJlZ2lvbmFsIGxlZ2lzbGF0dXJlcyB0byBjYWxtIHByb3ZpbmNpYWwgbGVhZGVycy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgdW5pdHk6IDgsXG4gICAgICAgICAgdHJ1c3Q6IDgsXG4gICAgICAgICAgc3RhYmlsaXR5OiAxMCxcbiAgICAgICAgICByZWFkaW5lc3M6IDE0LFxuICAgICAgICAgIHBpbGxhcjogJ3Byb3BvcnRpb25hbF9yZXAnLFxuICAgICAgICB9LFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdSZWdpb25hbCBhc3NlbWJsaWVzIHBhaXJlZCB3aXRoIHByb3BvcnRpb25hbCBiYWxsb3RzIHdpbiBicm9hZCBzdXBwb3J0LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbnN0aXR1dGlvbmFsX2NvdXJ0JyxcbiAgICB0cmlnZ2VyTW9udGg6IDQwLFxuICAgIGRhdGVMYWJlbDogJ0p1bmUgMTk5MycsXG4gICAgcGhhc2VMYWJlbDogJ1BoYXNlIElJSSBcdTAwQjcgQ29uc3RpdHV0aW9uYWwgRGVzaWduJyxcbiAgICB0aXRsZTogJ0luZGVwZW5kZW50IENvbnN0aXR1dGlvbmFsIENvdXJ0ICYgRWxlY3Rpb24gRGF0ZScsXG4gICAgc3BlYWtlcjogJ0NoaWVmIFRoYWJvIE1va29lbmEgXHUwMEI3IFJlZ2lvbmFsIFRyYWRpdGlvbmFsIENvdW5jaWwgTGVhZGVyJyxcbiAgICBxdW90ZTpcbiAgICAgICdcdTIwMUNTZXQgQXByaWwgMjcsIDE5OTQgaW4gc3RvbmVcdTIwMTRhbmQgYnVpbGQgYW4gaW5kZXBlbmRlbnQgY291cnQgc3Ryb25nIGVub3VnaCB0byBjZXJ0aWZ5IHRoZSBmaW5hbCBjb25zdGl0dXRpb24gYWdhaW5zdCBldmVyeSBmYWN0aW9uLlx1MjAxRCcsXG4gICAgY29udGV4dDpcbiAgICAgICdSZWdpb25hbCBmbGFzaHBvaW50cyB0aHJlYXRlbiB0byBkZXJhaWwgdGhlIGNhbGVuZGFyLiBMb2NraW5nIGluIHRoZSBBcHJpbCAxOTk0IGVsZWN0aW9uIGRhdGUgYWxvbmdzaWRlIGFuIGluZGVwZW5kZW50IENvbnN0aXR1dGlvbmFsIENvdXJ0IGNhbiBhbmNob3IgcHVibGljIGhvcGUuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnaW5kZXBlbmRlbnRfY291cnQnLFxuICAgICAgICB0aXRsZTogJ0NoYXJ0ZXIgSW5kZXBlbmRlbnQgQ29uc3RpdHV0aW9uYWwgQ291cnQgJiBMb2NrIEFwcmlsIDE5OTQnLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnRW1wb3dlciBhbiBpbXBhcnRpYWwgYmVuY2ggb2YgZWxldmVuIGp1cmlzdHMgdG8gY2VydGlmeSB0aGUgY29uc3RpdHV0aW9uIGFuZCBlbmZvcmNlIDM0IGJpbmRpbmcgcHJpbmNpcGxlcy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgdW5pdHk6IDgsXG4gICAgICAgICAgdHJ1c3Q6IDE0LFxuICAgICAgICAgIHN0YWJpbGl0eTogNixcbiAgICAgICAgICByZWFkaW5lc3M6IDE4LFxuICAgICAgICAgIHBpbGxhcjogJ2NvbnN0aXR1dGlvbmFsX2NvdXJ0JyxcbiAgICAgICAgICB0b2tlbnM6IDEsXG4gICAgICAgIH0sXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0luZGVwZW5kZW50IENvbnN0aXR1dGlvbmFsIENvdXJ0IGNoYXJ0ZXJlZDsgQXByaWwgMTk5NCBkYXRlIGxvY2tlZCEnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzZWN1cml0eV9maXJzdCcsXG4gICAgICAgIHRpdGxlOiAnRGVwbG95IEpvaW50IFBlYWNla2VlcGluZyAmIENvbmRpdGlvbmFsIEJhbGxvdCBEYXRlJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ1ByaW9yaXRpemUgaW1tZWRpYXRlIGNhbG0gaW4gdm9sYXRpbGUgcHJvdmluY2VzIHdoaWxlIGtlZXBpbmcgdGhlIGNvdXJ0IG1hbmRhdGUgbW9kZXN0LicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICB1bml0eTogNCxcbiAgICAgICAgICB0cnVzdDogNSxcbiAgICAgICAgICBzdGFiaWxpdHk6IDEyLFxuICAgICAgICAgIHJlYWRpbmVzczogMTEsXG4gICAgICAgICAgY29vbEFsbEZsYXNocG9pbnRzOiAzNSxcbiAgICAgICAgfSxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnSm9pbnQgcGVhY2UgbW9uaXRvcnMgY29vbCByZWdpb25hbCBmbGFzaHBvaW50cyBhaGVhZCBvZiBiYWxsb3RzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RydXRoX2FuZF9yZWNvbmNpbGlhdGlvbicsXG4gICAgdHJpZ2dlck1vbnRoOiA0NixcbiAgICBkYXRlTGFiZWw6ICdEZWNlbWJlciAxOTkzJyxcbiAgICBwaGFzZUxhYmVsOiAnUGhhc2UgSVYgXHUwMEI3IFJvYWQgdG8gQXByaWwgMTk5NCBCYWxsb3QnLFxuICAgIHRpdGxlOiAnVHJ1dGggJiBSZWNvbmNpbGlhdGlvbiBDb21taXNzaW9uIEZyYW1ld29yaycsXG4gICAgc3BlYWtlcjogJ0FyY2hiaXNob3AtRW1lcml0dXMgRWxpYXMgTXRoZW1idSBcdTAwQjcgQ2l2aWMgUmVjb25jaWxpYXRpb24gTWVkaWF0b3InLFxuICAgIHF1b3RlOlxuICAgICAgJ1x1MjAxQ05laXRoZXIgdmVuZ2VhbmNlIG5vciBhbW5lc2lhIGNhbiBoZWFsIGEgd291bmRlZCBuYXRpb24uIE9ubHkgaG9uZXN0IHRydXRoLXRlbGxpbmcsIHB1YmxpYyB0ZXN0aW1vbnksIGFuZCByZXN0b3JhdGl2ZSBqdXN0aWNlIGNhbiBjYXJyeSB1cyBhY3Jvc3MgdGhlIHRocmVzaG9sZC5cdTIwMUQnLFxuICAgIGNvbnRleHQ6XG4gICAgICAnV2l0aCBFbGVjdGlvbiBEYXkgbW9udGhzIGF3YXksIGRlbGVnYXRlcyBmYWNlIHRoZSBkZWVwZXN0IG1vcmFsIHF1ZXN0aW9uIG9mIHRoZSB0cmFuc2l0aW9uOiBob3cgdG8gY29uZnJvbnQgcGFzdCBpbmp1c3RpY2VzIHdoaWxlIHByZXZlbnRpbmcgcmV0YWxpYXRvcnkgYnJlYWtkb3duLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3Jlc3RvcmF0aXZlX3RyYycsXG4gICAgICAgIHRpdGxlOiAnUHVibGljIFRydXRoLVRlbGxpbmcgJiBSZXN0b3JhdGl2ZSBKdXN0aWNlIE1hbmRhdGUnLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnQ3JlYXRlIGFuIG9wZW4gY29tbWlzc2lvbiBjZW50ZXJlZCBvbiB2aWN0aW0gdGVzdGltb255LCBmdWxsIGRpc2Nsb3N1cmUsIHJlcGFyYXRpb25zLCBhbmQgbmF0aW9uYWwgaGVhbGluZy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgdW5pdHk6IDE0LFxuICAgICAgICAgIHRydXN0OiAxMixcbiAgICAgICAgICBzdGFiaWxpdHk6IDgsXG4gICAgICAgICAgcmVhZGluZXNzOiAxNixcbiAgICAgICAgICBwaWxsYXI6ICd0cnV0aF9yZWNvbmNpbGlhdGlvbicsXG4gICAgICAgIH0sXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ1RydXRoICYgUmVjb25jaWxpYXRpb24gTWFuZGF0ZSB1bml0ZXMgdGhlIG5hdGlvbiBmb3IgRWxlY3Rpb24gRGF5IScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2p1ZGljaWFsX3RyaWJ1bmFscycsXG4gICAgICAgIHRpdGxlOiAnU3RyaWN0IEp1ZGljaWFsIFRyaWJ1bmFscyBXaXRob3V0IENvbmRpdGlvbmFsIEFtbmVzdHknLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnUHVyc3VlIGZ1bGwgY3JpbWluYWwgYWNjb3VudGFiaWxpdHkgaW1tZWRpYXRlbHksIGJvb3N0aW5nIGxlZ2FsIHJpZ29yIHdoaWxlIHN0cmFpbmluZyBmcmFnaWxlIGNlYXNlZmlyZXMuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIHVuaXR5OiA0LFxuICAgICAgICAgIHRydXN0OiAxMyxcbiAgICAgICAgICBzdGFiaWxpdHk6IC05LFxuICAgICAgICAgIHJlYWRpbmVzczogMTIsXG4gICAgICAgICAgcGlsbGFyOiAndHJ1dGhfcmVjb25jaWxpYXRpb24nLFxuICAgICAgICB9LFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdTdHJpY3QgYWNjb3VudGFiaWxpdHkgZnJhbWV3b3JrIGhlaWdodGVucyB0cnVzdCBhbWlkIHRlbnNlIGNlYXNlZmlyZXMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRNb250aERhdGUobW9udGhGbG9hdDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbSA9IE1hdGgubWF4KDAsIE1hdGgubWluKFRPVEFMX01PTlRIUywgTWF0aC5mbG9vcihtb250aEZsb2F0KSkpO1xuICBjb25zdCB0b3RhbE1vbnRoc0Zyb21KYW4xOTkwID0gMSArIG07IC8vIDAgPT4gRmViIDE5OTAgKGluZGV4IDEpXG4gIGNvbnN0IHllYXIgPSAxOTkwICsgTWF0aC5mbG9vcih0b3RhbE1vbnRoc0Zyb21KYW4xOTkwIC8gMTIpO1xuICBjb25zdCBtb250aElkeCA9IHRvdGFsTW9udGhzRnJvbUphbjE5OTAgJSAxMjtcbiAgY29uc3QgbmFtZXMgPSBbXG4gICAgJ0pBTicsICdGRUInLCAnTUFSJywgJ0FQUicsICdNQVknLCAnSlVOJyxcbiAgICAnSlVMJywgJ0FVRycsICdTRVAnLCAnT0NUJywgJ05PVicsICdERUMnLFxuICBdO1xuICByZXR1cm4gYCR7bmFtZXNbbW9udGhJZHhdfSAke3llYXJ9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFBoYXNlRm9yTW9udGgobW9udGhGbG9hdDogbnVtYmVyKTogUGhhc2VJbmZvIHtcbiAgZm9yIChsZXQgaSA9IFBIQVNFUy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgIGlmIChtb250aEZsb2F0ID49IFBIQVNFU1tpXS5zdGFydE1vbnRoKSByZXR1cm4gUEhBU0VTW2ldO1xuICB9XG4gIHJldHVybiBQSEFTRVNbMF07XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQUNUSU9OUywgRkxBU0hQT0lOVF9URU1QTEFURVMsIFJFR0lPTlMgfSBmcm9tICcuLi9kYXRhL2NvbnRlbnQnO1xuaW1wb3J0IHR5cGUgeyBBY3Rpb25UeXBlLCBSZWdpb25JZCwgU2ltU3RhdGVTbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB0eXBlIHsgRGVwbG95RXZlbnQsIFNpbXVsYXRpb24gfSBmcm9tICcuLi9zeXN0ZW1zL1NpbXVsYXRpb24nO1xuXG5pbnRlcmZhY2UgUmVnaW9uVmlzdWFsIHtcbiAgaWQ6IFJlZ2lvbklkO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJhc2VSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzYWZlSGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgZnBQdWxzZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgZnBBcmNHZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgaGl0Wm9uZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhdHVzVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBvblJlZ2lvbkNsaWNrITogKHJlZ2lvbklkOiBSZWdpb25JZCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlYWR5Q2FsbGJhY2s/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgbWFwSW1hZ2U/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbmV0d29ya0dmeD86IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtb3RlczogeyBvYmo6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7IHZ4OiBudW1iZXI7IHZ5OiBudW1iZXI7IHBoYXNlOiBudW1iZXIgfVtdID0gW107XG4gIHByaXZhdGUgcmVnaW9uVmlzdWFscyA9IG5ldyBNYXA8UmVnaW9uSWQsIFJlZ2lvblZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBmb2N1c2VkUmVnaW9uOiBSZWdpb25JZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNlbGVjdGVkQWN0aW9uOiBBY3Rpb25UeXBlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGF0ZXN0U25hcHNob3Q6IFNpbVN0YXRlU25hcHNob3QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwdWxzZVRpbWUgPSAwO1xuXG4gIHByaXZhdGUgbWFwQm91bmRzID0geyB4OiAwLCB5OiAwLCB3OiAxMjgwLCBoOiA3MjAgfTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIGJpbmRTaW11bGF0aW9uKFxuICAgIHNpbTogU2ltdWxhdGlvbixcbiAgICBvblJlZ2lvbkNsaWNrOiAocmVnaW9uSWQ6IFJlZ2lvbklkKSA9PiB2b2lkLFxuICAgIG9uUmVhZHk/OiAoKSA9PiB2b2lkLFxuICApOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uUmVnaW9uQ2xpY2sgPSBvblJlZ2lvbkNsaWNrO1xuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrID0gb25SZWFkeTtcbiAgfVxuXG4gIHNldFNlbGVjdGlvbihhY3Rpb246IEFjdGlvblR5cGUgfCBudWxsLCBmb2N1c2VkUmVnaW9uOiBSZWdpb25JZCB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkQWN0aW9uID0gYWN0aW9uO1xuICAgIHRoaXMuZm9jdXNlZFJlZ2lvbiA9IGZvY3VzZWRSZWdpb247XG4gICAgdGhpcy5yZWZyZXNoVmlzdWFscygpO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21hcF9zYScsICdhc3NldHMvYmFja2dyb3VuZHMvbWFwX3NvdXRoX2FmcmljYS5wbmcnKTtcbiAgICBmb3IgKGNvbnN0IGFjdCBvZiBBQ1RJT05TKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoYWN0LnRleHR1cmVLZXksIGFjdC5pY29uUGF0aCk7XG4gICAgfVxuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucmVnaW9uVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMubW90ZXMgPSBbXTtcbiAgICB0aGlzLnB1bHNlVGltZSA9IDA7XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIFNvdXRoIEFmcmljYSBlZGl0b3JpYWwgbWFwXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdtYXBfc2EnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gU3VidGxlIHJlZ2lvbmFsIG5ldHdvcmsgbGluZXNcbiAgICB0aGlzLm5ldHdvcmtHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuXG4gICAgLy8gMy4gU3VubGl0IGR1c3Qvd2FybXRoIG1vdGVzIGRyaWZ0aW5nIHNvZnRseSBvdmVyIHRoZSBtYXBcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDIyOyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgdGhpcy5zY2FsZS53aWR0aCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB0aGlzLnNjYWxlLmhlaWdodCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuNCwgMy4wKSxcbiAgICAgICAgICAweGZmZTM5YSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4xOCwgMC40MiksXG4gICAgICAgIClcbiAgICAgICAgLnNldERlcHRoKDMpO1xuICAgICAgdGhpcy5tb3Rlcy5wdXNoKHtcbiAgICAgICAgb2JqOiBtLFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDQsIDEyKSxcbiAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtNiwgLTEuNSksXG4gICAgICAgIHBoYXNlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gNC4gQ3JlYXRlIDYgaW50ZXJhY3RpdmUgU291dGggQWZyaWNhbiByZWdpb25zXG4gICAgZm9yIChjb25zdCByZWcgb2YgUkVHSU9OUykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEwKTtcblxuICAgICAgY29uc3Qgc2FmZUhhbG8gPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDQ0LCAweDViOWE3MiwgMC4yKVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDhhZDZhNiwgMC44NSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb25zdCBmcFB1bHNlID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCAwLCAzNCwgMHhkOTUzMzgsIDAuMjUpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGYyN2E0ZSwgMC45KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnN0IGZwQXJjR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgICAgY29uc3QgYmFzZVJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDE0LCAweDE4MjIzZCwgMC45MilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmMmM0NWEsIDAuOTUpO1xuXG4gICAgICBjb25zdCBpbm5lckRvdCA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA1LCAweGZmZTE4YywgMSk7XG5cbiAgICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDI2LCByZWcubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2Y3ZWVkYicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCBwYWRYID0gMTA7XG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCAyNiwgbGFiZWxUZXh0LndpZHRoICsgcGFkWCAqIDIsIDIyLCAweDE1MWMzMywgMC44OClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEsIDB4ZjJjNDVhLCAwLjU1KTtcblxuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIC0zMiwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExLjVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZlMThjJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmIxODIyJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICAvLyBHZW5lcm91cyA0OHB4KyB0YXAgdGFyZ2V0IGZvciBtb2JpbGUgJiBkZXNrdG9wXG4gICAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCAwLCAzOCwgMHhmZmZmZmYsIDAuMDAxKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5vblJlZ2lvbkNsaWNrKHJlZy5pZCk7XG4gICAgICB9KTtcblxuICAgICAgaGl0Wm9uZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIGJhc2VSaW5nLnNldFNjYWxlKDEuMTgpO1xuICAgICAgfSk7XG5cbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIGJhc2VSaW5nLnNldFNjYWxlKDEpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW1xuICAgICAgICBzYWZlSGFsbyxcbiAgICAgICAgZnBQdWxzZSxcbiAgICAgICAgZnBBcmNHZngsXG4gICAgICAgIGJhc2VSaW5nLFxuICAgICAgICBpbm5lckRvdCxcbiAgICAgICAgbGFiZWxCZyxcbiAgICAgICAgbGFiZWxUZXh0LFxuICAgICAgICBzdGF0dXNUZXh0LFxuICAgICAgICBoaXRab25lLFxuICAgICAgXSk7XG5cbiAgICAgIHRoaXMucmVnaW9uVmlzdWFscy5zZXQocmVnLmlkLCB7XG4gICAgICAgIGlkOiByZWcuaWQsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgYmFzZVJpbmcsXG4gICAgICAgIHNhZmVIYWxvLFxuICAgICAgICBmcFB1bHNlLFxuICAgICAgICBmcEFyY0dmeCxcbiAgICAgICAgaGl0Wm9uZSxcbiAgICAgICAgbGFiZWxCZyxcbiAgICAgICAgbGFiZWxUZXh0LFxuICAgICAgICBzdGF0dXNUZXh0LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQmluZCBzaW11bGF0aW9uIGV2ZW50cyBjbGVhbmx5IGFuZCByZW1vdmUgb24gc2h1dGRvd25cbiAgICBjb25zdCBvblN0YXRlID0gKHNuYXA6IFNpbVN0YXRlU25hcHNob3QpID0+IHtcbiAgICAgIHRoaXMubGF0ZXN0U25hcHNob3QgPSBzbmFwO1xuICAgICAgdGhpcy5yZWZyZXNoVmlzdWFscygpO1xuICAgIH07XG4gICAgY29uc3Qgb25EZXBsb3kgPSAoZXY6IERlcGxveUV2ZW50KSA9PiB7XG4gICAgICB0aGlzLnBsYXlEZXBsb3lBbmltYXRpb24oZXYpO1xuICAgIH07XG4gICAgY29uc3Qgb25SZXNvbHZlZCA9IChldjogeyByZWdpb25JZDogUmVnaW9uSWQ7IHRpdGxlOiBzdHJpbmcgfSkgPT4ge1xuICAgICAgdGhpcy5wbGF5UmVzb2x2ZUJ1cnN0KGV2LnJlZ2lvbklkKTtcbiAgICB9O1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIG9uU3RhdGUpO1xuICAgIHRoaXMuc2ltLm9uKCdkZXBsb3llZCcsIG9uRGVwbG95KTtcbiAgICB0aGlzLnNpbS5vbignZmxhc2hwb2ludFJlc29sdmVkJywgb25SZXNvbHZlZCk7XG5cbiAgICBjb25zdCBvblJlc2l6ZSA9ICgpID0+IHRoaXMubGF5b3V0U2NlbmUoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCBvblJlc2l6ZSk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZSk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2RlcGxveWVkJywgb25EZXBsb3kpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdmbGFzaHBvaW50UmVzb2x2ZWQnLCBvblJlc29sdmVkKTtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxhdGVzdFNuYXBzaG90ID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICB0aGlzLmxheW91dFNjZW5lKCk7XG4gICAgdGhpcy5yZWZyZXNoVmlzdWFscygpO1xuXG4gICAgdGhpcy5vblJlYWR5Q2FsbGJhY2s/LigpO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSgpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgaWYgKCF0aGlzLm1hcEltYWdlKSByZXR1cm47XG5cbiAgICAvLyBDb3ZlciB2aWV3cG9ydCBjbGVhbmx5IHdoaWxlIGtlZXBpbmcgdGhlIGxhbmRtYXNzIHdlbGwtY2VudGVyZWQgYmV0d2VlbiB0b3AvYm90dG9tIEhVRHNcbiAgICBjb25zdCB0ZXhXID0gdGhpcy5tYXBJbWFnZS53aWR0aCB8fCAyMDQ4O1xuICAgIGNvbnN0IHRleEggPSB0aGlzLm1hcEltYWdlLmhlaWdodCB8fCAxMDI0O1xuICAgIGNvbnN0IHNjYWxlWCA9IHcgLyB0ZXhXO1xuICAgIGNvbnN0IHNjYWxlWSA9IGggLyB0ZXhIO1xuICAgIGNvbnN0IGNvdmVyU2NhbGUgPSBNYXRoLm1heChzY2FsZVgsIHNjYWxlWSk7XG5cbiAgICBjb25zdCBkaXNwVyA9IHRleFcgKiBjb3ZlclNjYWxlO1xuICAgIGNvbnN0IGRpc3BIID0gdGV4SCAqIGNvdmVyU2NhbGU7XG4gICAgdGhpcy5tYXBJbWFnZS5zZXRQb3NpdGlvbih3ICogMC41LCBoICogMC41KTtcbiAgICB0aGlzLm1hcEltYWdlLnNldERpc3BsYXlTaXplKGRpc3BXLCBkaXNwSCk7XG5cbiAgICB0aGlzLm1hcEJvdW5kcyA9IHtcbiAgICAgIHg6IHcgKiAwLjUgLSBkaXNwVyAqIDAuNSxcbiAgICAgIHk6IGggKiAwLjUgLSBkaXNwSCAqIDAuNSxcbiAgICAgIHc6IGRpc3BXLFxuICAgICAgaDogZGlzcEgsXG4gICAgfTtcblxuICAgIC8vIEtlZXAgcmVnaW9uIG5vZGVzIGFuZCB0aGVpciBsYWJlbHMgc2FmZWx5IGluc2lkZSBIVUQgbWFyZ2luc1xuICAgIGNvbnN0IGlzU2hvcnQgPSBoIDwgNDgwO1xuICAgIGNvbnN0IHRvcFNhZmUgPSBpc1Nob3J0ID8gODIgOiA5ODtcbiAgICBjb25zdCBib3R0b21TYWZlID0gaXNTaG9ydCA/IDEwNiA6IDEyNDtcbiAgICBjb25zdCBzaWRlU2FmZSA9IDY4O1xuICAgIGNvbnN0IG5vZGVTY2FsZSA9IGlzU2hvcnQgPyAwLjg0IDogMTtcblxuICAgIGNvbnN0IHBvc2l0aW9ucyA9IG5ldyBNYXA8UmVnaW9uSWQsIHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4oKTtcbiAgICBmb3IgKGNvbnN0IHJlZyBvZiBSRUdJT05TKSB7XG4gICAgICBjb25zdCByYXdYID0gdGhpcy5tYXBCb3VuZHMueCArIHJlZy5ueCAqIHRoaXMubWFwQm91bmRzLnc7XG4gICAgICBjb25zdCByYXdZID0gdGhpcy5tYXBCb3VuZHMueSArIHJlZy5ueSAqIHRoaXMubWFwQm91bmRzLmg7XG4gICAgICBjb25zdCBjbGFtcGVkWCA9IFBoYXNlci5NYXRoLkNsYW1wKHJhd1gsIHNpZGVTYWZlLCB3IC0gc2lkZVNhZmUpO1xuICAgICAgY29uc3QgY2xhbXBlZFkgPSBQaGFzZXIuTWF0aC5DbGFtcChyYXdZLCB0b3BTYWZlLCBoIC0gYm90dG9tU2FmZSk7XG4gICAgICBwb3NpdGlvbnMuc2V0KHJlZy5pZCwgeyB4OiBjbGFtcGVkWCwgeTogY2xhbXBlZFkgfSk7XG5cbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMucmVnaW9uVmlzdWFscy5nZXQocmVnLmlkKTtcbiAgICAgIGlmICh2aXMpIHtcbiAgICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihjbGFtcGVkWCwgY2xhbXBlZFkpO1xuICAgICAgICB2aXMuY29udGFpbmVyLnNldFNjYWxlKG5vZGVTY2FsZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRHJhdyBzdWJ0bGUgZ29sZCBkYXNoZWQvc29saWQgY2l2aWMgbGlua3MgYmV0d2VlbiBuZWlnaGJvcmluZyByZWdpb25zXG4gICAgaWYgKHRoaXMubmV0d29ya0dmeCkge1xuICAgICAgdGhpcy5uZXR3b3JrR2Z4LmNsZWFyKCk7XG4gICAgICB0aGlzLm5ldHdvcmtHZngubGluZVN0eWxlKDEuNSwgMHhmMmM0NWEsIDAuMjgpO1xuICAgICAgY29uc3QgZHJhd24gPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICAgIGZvciAoY29uc3QgcmVnIG9mIFJFR0lPTlMpIHtcbiAgICAgICAgY29uc3QgYSA9IHBvc2l0aW9ucy5nZXQocmVnLmlkKTtcbiAgICAgICAgaWYgKCFhKSBjb250aW51ZTtcbiAgICAgICAgZm9yIChjb25zdCBuSWQgb2YgcmVnLm5laWdoYm9ycykge1xuICAgICAgICAgIGNvbnN0IGtleSA9IFtyZWcuaWQsIG5JZF0uc29ydCgpLmpvaW4oJzonKTtcbiAgICAgICAgICBpZiAoZHJhd24uaGFzKGtleSkpIGNvbnRpbnVlO1xuICAgICAgICAgIGRyYXduLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IGIgPSBwb3NpdGlvbnMuZ2V0KG5JZCk7XG4gICAgICAgICAgaWYgKCFiKSBjb250aW51ZTtcbiAgICAgICAgICB0aGlzLm5ldHdvcmtHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGhpcy5uZXR3b3JrR2Z4Lm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgICAgdGhpcy5uZXR3b3JrR2Z4LmxpbmVUbyhiLngsIGIueSk7XG4gICAgICAgICAgdGhpcy5uZXR3b3JrR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaFZpc3VhbHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMubGF0ZXN0U25hcHNob3Q7XG4gICAgaWYgKCFzbmFwKSByZXR1cm47XG5cbiAgICBmb3IgKGNvbnN0IHJlZyBvZiBSRUdJT05TKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnJlZ2lvblZpc3VhbHMuZ2V0KHJlZy5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGZwID0gc25hcC5mbGFzaHBvaW50cy5maW5kKChmKSA9PiBmLnJlZ2lvbklkID09PSByZWcuaWQpO1xuICAgICAgY29uc3Qgc3ogPSBzbmFwLnNhZmVab25lcy5maW5kKChzKSA9PiBzLnJlZ2lvbklkID09PSByZWcuaWQpO1xuICAgICAgY29uc3QgaXNGb2N1c2VkID0gdGhpcy5mb2N1c2VkUmVnaW9uID09PSByZWcuaWQ7XG5cbiAgICAgIC8vIFNhZmUgem9uZSBoYWxvXG4gICAgICBpZiAoc3opIHtcbiAgICAgICAgdmlzLnNhZmVIYWxvLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGNvbnN0IGNvbCA9IHN6LmtpbmQgPT09ICdvYnNlcnZlcicgPyAweDVmYjBjNCA6IDB4NjJiMDdlO1xuICAgICAgICB2aXMuc2FmZUhhbG8uc2V0RmlsbFN0eWxlKGNvbCwgMC4xOCk7XG4gICAgICAgIHZpcy5zYWZlSGFsby5zZXRTdHJva2VTdHlsZSgyLjUsIGNvbCwgMC44NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuc2FmZUhhbG8uc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEZsYXNocG9pbnQgcHVsc2UgJiBzZXZlcml0eSBhcmNcbiAgICAgIHZpcy5mcEFyY0dmeC5jbGVhcigpO1xuICAgICAgaWYgKGZwKSB7XG4gICAgICAgIGNvbnN0IHRwbCA9IEZMQVNIUE9JTlRfVEVNUExBVEVTW2ZwLmtpbmRdO1xuICAgICAgICB2aXMuZnBQdWxzZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB2aXMuZnBQdWxzZS5zZXRGaWxsU3R5bGUodHBsLmNvbG9yLCAwLjI2KTtcbiAgICAgICAgdmlzLmZwUHVsc2Uuc2V0U3Ryb2tlU3R5bGUoMi41LCB0cGwuY29sb3IsIDAuOTUpO1xuXG4gICAgICAgIC8vIERyYXcgY2lyY3VsYXIgc2V2ZXJpdHkgZ2F1Z2UgYXJvdW5kIG5vZGVcbiAgICAgICAgY29uc3QgZnJhYyA9IFBoYXNlci5NYXRoLkNsYW1wKGZwLnNldmVyaXR5IC8gMTAwLCAwLjA1LCAxKTtcbiAgICAgICAgdmlzLmZwQXJjR2Z4LmxpbmVTdHlsZSg0LjUsIHRwbC5jb2xvciwgMSk7XG4gICAgICAgIHZpcy5mcEFyY0dmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdmlzLmZwQXJjR2Z4LmFyYyhcbiAgICAgICAgICAwLFxuICAgICAgICAgIDAsXG4gICAgICAgICAgMjIsXG4gICAgICAgICAgLU1hdGguUEkgLyAyLFxuICAgICAgICAgIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogZnJhYyxcbiAgICAgICAgICBmYWxzZSxcbiAgICAgICAgKTtcbiAgICAgICAgdmlzLmZwQXJjR2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgICB2aXMuc3RhdHVzVGV4dC5zZXRUZXh0KGAke3RwbC5sYWJlbH0gXHUwMEI3ICR7TWF0aC5yb3VuZChmcC5zZXZlcml0eSl9JWApO1xuICAgICAgICB2aXMuc3RhdHVzVGV4dC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLmZwUHVsc2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHZpcy5zdGF0dXNUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuXG4gICAgICAvLyBIaWdobGlnaHQgcmluZyBpZiBmb2N1c2VkIG9yIGFjdGlvbiBzZWxlY3RlZFxuICAgICAgaWYgKGlzRm9jdXNlZCkge1xuICAgICAgICB2aXMuYmFzZVJpbmcuc2V0U3Ryb2tlU3R5bGUoMy41LCAweGZmZTE4YywgMSk7XG4gICAgICAgIHZpcy5sYWJlbEJnLnNldFN0cm9rZVN0eWxlKDIsIDB4ZmZlMThjLCAwLjk1KTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zZWxlY3RlZEFjdGlvbiAmJiBmcCkge1xuICAgICAgICB2aXMuYmFzZVJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmQxNjYsIDAuOTUpO1xuICAgICAgICB2aXMubGFiZWxCZy5zZXRTdHJva2VTdHlsZSgxLjUsIDB4ZjJjNDVhLCAwLjg1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5iYXNlUmluZy5zZXRTdHJva2VTdHlsZSgyLjUsIDB4ZjJjNDVhLCAwLjg1KTtcbiAgICAgICAgdmlzLmxhYmVsQmcuc2V0U3Ryb2tlU3R5bGUoMSwgMHhmMmM0NWEsIDAuNSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwbGF5RGVwbG95QW5pbWF0aW9uKGV2OiBEZXBsb3lFdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IHRhcmdldFZpcyA9IHRoaXMucmVnaW9uVmlzdWFscy5nZXQoZXYucmVnaW9uSWQpO1xuICAgIGNvbnN0IGh1YlZpcyA9IHRoaXMucmVnaW9uVmlzdWFscy5nZXQoJ3dpdHdhdGVyc3JhbmQnKTtcbiAgICBjb25zdCBhY3QgPSBBQ1RJT05TLmZpbmQoKGEpID0+IGEuaWQgPT09IGV2LmFjdGlvbik7XG4gICAgaWYgKCF0YXJnZXRWaXMgfHwgIWFjdCkgcmV0dXJuO1xuXG4gICAgY29uc3QgdHggPSB0YXJnZXRWaXMuY29udGFpbmVyLng7XG4gICAgY29uc3QgdHkgPSB0YXJnZXRWaXMuY29udGFpbmVyLnk7XG4gICAgY29uc3Qgc3ggPSBodWJWaXMgPyBodWJWaXMuY29udGFpbmVyLnggOiB0eDtcbiAgICBjb25zdCBzeSA9IGh1YlZpcyA/IGh1YlZpcy5jb250YWluZXIueSA6IHR5ICsgNDA7XG5cbiAgICAvLyBNZWRhbGxpb24gdG9rZW4gZ2xpZGVzIGZyb20gdGFsa3MgaHViIHRvIHRhcmdldCByZWdpb25cbiAgICBjb25zdCB0b2tlbiA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2Uoc3gsIHN5LCBhY3QudGV4dHVyZUtleSlcbiAgICAgIC5zZXREaXNwbGF5U2l6ZSg0NCwgNDQpXG4gICAgICAuc2V0RGVwdGgoMjUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRva2VuLFxuICAgICAgeDogdHgsXG4gICAgICB5OiB0eSAtIDgsXG4gICAgICBzY2FsZVg6IHRva2VuLnNjYWxlWCAqIDEuMTUsXG4gICAgICBzY2FsZVk6IHRva2VuLnNjYWxlWSAqIDEuMTUsXG4gICAgICBkdXJhdGlvbjogMzYwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAvLyBFeHBhbmRpbmcgZ29sZGVuIHJpcHBsZSB3YXZlXG4gICAgICAgIGNvbnN0IHJpcHBsZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLmNpcmNsZSh0eCwgdHksIDE2LCAweGYyYzQ1YSwgMC4wOClcbiAgICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmUxOGMsIDAuOTUpXG4gICAgICAgICAgLnNldERlcHRoKDIyKTtcblxuICAgICAgICBjb25zdCBtYXhSYWRpdXMgPSBldi5hY3Rpb24gPT09ICdicm9hZGNhc3QnID8gMTQ1IDogNzQ7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogcmlwcGxlLFxuICAgICAgICAgIHJhZGl1czogbWF4UmFkaXVzLFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIGR1cmF0aW9uOiA2MjAsXG4gICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgICAgb25VcGRhdGU6ICgpID0+IHtcbiAgICAgICAgICAgIHJpcHBsZS5zZXRTY2FsZSgxICsgKDEgLSByaXBwbGUuYWxwaGEpICogKG1heFJhZGl1cyAvIDI0KSk7XG4gICAgICAgICAgfSxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaXBwbGUuZGVzdHJveSgpLFxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHRva2VuLFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIHk6IHR5IC0gMjgsXG4gICAgICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgICAgICBkZWxheTogMTQwLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHRva2VuLmRlc3Ryb3koKSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gRmxvYXRpbmcgZWRpdG9yaWFsIGZlZWRiYWNrIHRleHRcbiAgICAgICAgY29uc3QgdG9hc3QgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KHR4LCB0eSAtIDQyLCBldi5mZWVkYmFja1RleHQsIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnI2ZmZTE4YycsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMTUxYzMzJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMjgpO1xuXG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdG9hc3QsXG4gICAgICAgICAgeTogdHkgLSA3NixcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogMTM1MCxcbiAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0b2FzdC5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVJlc29sdmVCdXJzdChyZWdpb25JZDogUmVnaW9uSWQpOiB2b2lkIHtcbiAgICBjb25zdCB2aXMgPSB0aGlzLnJlZ2lvblZpc3VhbHMuZ2V0KHJlZ2lvbklkKTtcbiAgICBpZiAoIXZpcykgcmV0dXJuO1xuICAgIGNvbnN0IHggPSB2aXMuY29udGFpbmVyLng7XG4gICAgY29uc3QgeSA9IHZpcy5jb250YWluZXIueTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTA7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDEwO1xuICAgICAgY29uc3QgcCA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCAzLjUsIDB4ZmZlMThjLCAxKS5zZXREZXB0aCgyNCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBwLFxuICAgICAgICB4OiB4ICsgTWF0aC5jb3MoYW5nbGUpICogNTIsXG4gICAgICAgIHk6IHkgKyBNYXRoLnNpbihhbmdsZSkgKiA1MixcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIGR1cmF0aW9uOiA1NDAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0U2VjID0gTWF0aC5taW4oZGVsdGEsIDEwMCkgLyAxMDAwO1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0U2VjO1xuXG4gICAgLy8gU3RlcCBzaW11bGF0aW9uIGZyb20gUGhhc2VyJ3MgZml4ZWQvZnJhbWUgY2xvY2tcbiAgICB0aGlzLnNpbS5zdGVwKGR0U2VjKTtcblxuICAgIC8vIEFuaW1hdGUgc3VubGl0IG1vdGVzXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1vdGVzKSB7XG4gICAgICBtLm9iai54ICs9IG0udnggKiBkdFNlYztcbiAgICAgIG0ub2JqLnkgKz0gbS52eSAqIGR0U2VjO1xuICAgICAgbS5vYmouYWxwaGEgPSAwLjIgKyAwLjE4ICogTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAxLjQgKyBtLnBoYXNlKTtcbiAgICAgIGlmIChtLm9iai54ID4gdyArIDEwKSBtLm9iai54ID0gLTEwO1xuICAgICAgaWYgKG0ub2JqLnkgPCAtMTApIG0ub2JqLnkgPSBoICsgMTA7XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZSBwdWxzaW5nIGZsYXNocG9pbnQgcmluZ3NcbiAgICBjb25zdCBwdWxzZVNjYWxlID0gMSArIDAuMTQgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDUuMik7XG4gICAgZm9yIChjb25zdCB2aXMgb2YgdGhpcy5yZWdpb25WaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBpZiAodmlzLmZwUHVsc2UudmlzaWJsZSkge1xuICAgICAgICB2aXMuZnBQdWxzZS5zZXRTY2FsZShwdWxzZVNjYWxlKTtcbiAgICAgIH1cbiAgICAgIGlmICh2aXMuc2FmZUhhbG8udmlzaWJsZSkge1xuICAgICAgICB2aXMuc2FmZUhhbG8uc2V0U2NhbGUoMSArIDAuMDQgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDIuNSkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4TmFtZSA9XG4gIHwgJ2RlcGxveSdcbiAgfCAnYWxlcnQnXG4gIHwgJ3Jlc29sdmUnXG4gIHwgJ2RpYWxfdXAnXG4gIHwgJ2RpYWxfZG93bidcbiAgfCAnY2xpY2snXG4gIHwgJ3ZpY3RvcnknO1xuXG5leHBvcnQgY2xhc3MgQXVkaW9Db250cm9sbGVyIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC40MixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnZGF3bjE5OTRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXRBbmRVbmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKHtcbiAgICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9kYXduMTk5NC5tcDMnLFxuICAgICAgICBkZXBsb3k6ICdhc3NldHMvYXVkaW8vc2Z4X2RlcGxveS53YXYnLFxuICAgICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgICAgICAgcmVzb2x2ZTogJ2Fzc2V0cy9hdWRpby9zZnhfcmVzb2x2ZS53YXYnLFxuICAgICAgICBkaWFsX3VwOiAnYXNzZXRzL2F1ZGlvL3NmeF9kaWFsX3VwLndhdicsXG4gICAgICAgIGRpYWxfZG93bjogJ2Fzc2V0cy9hdWRpby9zZnhfZGlhbF9kb3duLndhdicsXG4gICAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgICAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuNDIsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngobmFtZTogU2Z4TmFtZSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICBjb25zdCBqaXR0ZXIgPSBuYW1lID09PSAnY2xpY2snIHx8IG5hbWUgPT09ICdkZXBsb3knID8gMC4wNSA6IDAuMDI7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngobmFtZSwgeyBqaXR0ZXIgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBBQ1RJT05TLFxuICBESUxFTU1BUyxcbiAgRkxBU0hQT0lOVF9URU1QTEFURVMsXG4gIFJFR0lPTlMsXG4gIFNFQ09ORFNfUEVSX01PTlRILFxuICBUT1RBTF9NT05USFMsXG4gIGZvcm1hdE1vbnRoRGF0ZSxcbiAgZ2V0UGhhc2VGb3JNb250aCxcbn0gZnJvbSAnLi4vZGF0YS9jb250ZW50JztcbmltcG9ydCB0eXBlIHtcbiAgQWN0aW9uVHlwZSxcbiAgRGlsZW1tYSxcbiAgRmxhc2hwb2ludCxcbiAgRmxhc2hwb2ludEtpbmQsXG4gIEdhbWVNZXRyaWNzLFxuICBHYW1lU2NyZWVuLFxuICBQaWxsYXJJZCxcbiAgUmVnaW9uSWQsXG4gIFNhZmVab25lLFxuICBTaW1TdGF0ZVNuYXBzaG90LFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVwbG95RXZlbnQge1xuICBhY3Rpb246IEFjdGlvblR5cGU7XG4gIHJlZ2lvbklkOiBSZWdpb25JZDtcbiAgZmVlZGJhY2tUZXh0OiBzdHJpbmc7XG4gIHJlc29sdmVkOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEZsYXNocG9pbnRFdmVudCB7XG4gIGZsYXNocG9pbnQ6IEZsYXNocG9pbnQ7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcHNob3Q6IFNpbVN0YXRlU25hcHNob3QpID0+IHZvaWQ7XG4gIGRlcGxveWVkOiAoZXY6IERlcGxveUV2ZW50KSA9PiB2b2lkO1xuICBmbGFzaHBvaW50U3Bhd25lZDogKGV2OiBGbGFzaHBvaW50RXZlbnQpID0+IHZvaWQ7XG4gIGZsYXNocG9pbnRSZXNvbHZlZDogKGV2OiB7IHJlZ2lvbklkOiBSZWdpb25JZDsgdGl0bGU6IHN0cmluZyB9KSA9PiB2b2lkO1xuICBkaWxlbW1hT3BlbmVkOiAoZGlsZW1tYTogRGlsZW1tYSkgPT4gdm9pZDtcbiAgZGlsZW1tYVJlc29sdmVkOiAoZXY6IHsgaGVhZGxpbmU6IHN0cmluZzsgcG9zaXRpdmU6IGJvb2xlYW4gfSkgPT4gdm9pZDtcbiAgZW5kZWQ6IChldjogeyB2aWN0b3J5OiBib29sZWFuOyByZWFzb246IHN0cmluZyB9KSA9PiB2b2lkO1xufVxuXG5jb25zdCBNQVhfVE9LRU5TID0gNTtcbmNvbnN0IFRPS0VOX1JFR0VOX1NFQyA9IDQuMDtcblxuZnVuY3Rpb24gY2xhbXAodmFsOiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdmFsKSk7XG59XG5cbmV4cG9ydCBjbGFzcyBTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwcml2YXRlIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgbW9udGggPSAwO1xuICBwcml2YXRlIG1ldHJpY3M6IEdhbWVNZXRyaWNzID0ge1xuICAgIHVuaXR5OiA2NCxcbiAgICB0cnVzdDogNTYsXG4gICAgc3RhYmlsaXR5OiA2NixcbiAgICByZWFkaW5lc3M6IDEwLFxuICB9O1xuICBwcml2YXRlIHRva2VucyA9IDM7XG4gIHByaXZhdGUgdG9rZW5UaW1lciA9IDA7XG4gIHByaXZhdGUgY29vbGRvd25zOiBSZWNvcmQ8QWN0aW9uVHlwZSwgbnVtYmVyPiA9IHtcbiAgICBjb21taXR0ZWU6IDAsXG4gICAgYnJvYWRjYXN0OiAwLFxuICAgIGVsZGVyOiAwLFxuICAgIG9ic2VydmVyOiAwLFxuICB9O1xuICBwcml2YXRlIGZsYXNocG9pbnRzOiBGbGFzaHBvaW50W10gPSBbXTtcbiAgcHJpdmF0ZSBzYWZlWm9uZXM6IFNhZmVab25lW10gPSBbXTtcbiAgcHJpdmF0ZSBzZWN1cmVkUGlsbGFyczogUGlsbGFySWRbXSA9IFtdO1xuICBwcml2YXRlIHRyaWdnZXJlZERpbGVtbWFzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgYWN0aXZlRGlsZW1tYTogRGlsZW1tYSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJlc29sdmVkRmxhc2hwb2ludHMgPSAwO1xuICBwcml2YXRlIGRpbGVtbWFzUmVzb2x2ZWQgPSAwO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHNwZWVkOiAxIHwgMiA9IDE7XG4gIHByaXZhdGUgZGVmZWF0UmVhc29uOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzcGF3blRpbWVyID0gMi44O1xuICBwcml2YXRlIG5leHRGcFNlcSA9IDE7XG4gIHByaXZhdGUgYmFubmVyU2VxID0gMTtcbiAgcHJpdmF0ZSBsYXN0QmFubmVyOiB7IHRleHQ6IHN0cmluZzsgaXNBbGVydDogYm9vbGVhbjsgaWQ6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcm5nU3RhdGUgPSAxOTk0MDQyNztcblxuICBwcml2YXRlIG5leHRSYW5kb20oKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBzbyBzaW0oc2Vjb25kcykgYmVoYXZlcyByZXByb2R1Y2libHlcbiAgICB0aGlzLnJuZ1N0YXRlID0gKHRoaXMucm5nU3RhdGUgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU3RhdGUgLyAweGZmZmZmZmZmO1xuICB9XG5cbiAgcmVzZXQodG9QbGF5aW5nOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB0b1BsYXlpbmcgPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIHRoaXMubW9udGggPSAwO1xuICAgIHRoaXMubWV0cmljcyA9IHtcbiAgICAgIHVuaXR5OiA2NCxcbiAgICAgIHRydXN0OiA1NixcbiAgICAgIHN0YWJpbGl0eTogNjYsXG4gICAgICByZWFkaW5lc3M6IDEwLFxuICAgIH07XG4gICAgdGhpcy50b2tlbnMgPSAzO1xuICAgIHRoaXMudG9rZW5UaW1lciA9IDA7XG4gICAgdGhpcy5jb29sZG93bnMgPSB7XG4gICAgICBjb21taXR0ZWU6IDAsXG4gICAgICBicm9hZGNhc3Q6IDAsXG4gICAgICBlbGRlcjogMCxcbiAgICAgIG9ic2VydmVyOiAwLFxuICAgIH07XG4gICAgdGhpcy5mbGFzaHBvaW50cyA9IFtdO1xuICAgIHRoaXMuc2FmZVpvbmVzID0gW107XG4gICAgdGhpcy5zZWN1cmVkUGlsbGFycyA9IFtdO1xuICAgIHRoaXMudHJpZ2dlcmVkRGlsZW1tYXMuY2xlYXIoKTtcbiAgICB0aGlzLmFjdGl2ZURpbGVtbWEgPSBudWxsO1xuICAgIHRoaXMucmVzb2x2ZWRGbGFzaHBvaW50cyA9IDA7XG4gICAgdGhpcy5kaWxlbW1hc1Jlc29sdmVkID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMuZGVmZWF0UmVhc29uID0gbnVsbDtcbiAgICB0aGlzLnNwYXduVGltZXIgPSAyLjI7XG4gICAgdGhpcy5uZXh0RnBTZXEgPSAxO1xuICAgIHRoaXMucm5nU3RhdGUgPSAxOTk0MDQyNztcbiAgICB0aGlzLmxhc3RCYW5uZXIgPSB0b1BsYXlpbmdcbiAgICAgID8ge1xuICAgICAgICAgIHRleHQ6ICdGZWJydWFyeSAxOTkwOiBUYWxrcyBvcGVuLiBEZWZ1c2UgcmVnaW9uYWwgaG90c3BvdHMgYW5kIGJ1aWxkIGNvbnN0aXR1dGlvbmFsIGNvbnNlbnN1cy4nLFxuICAgICAgICAgIGlzQWxlcnQ6IGZhbHNlLFxuICAgICAgICAgIGlkOiB0aGlzLmJhbm5lclNlcSsrLFxuICAgICAgICB9XG4gICAgICA6IG51bGw7XG5cbiAgICBpZiAodG9QbGF5aW5nKSB7XG4gICAgICAvLyBTZWVkIG9uZSBpbW1lZGlhdGUgZ2VudGxlIGZsYXNocG9pbnQgc28gdGhlIHBsYXllciBzZWVzIGxpdmUgbWFwIGFjdGlvbiByaWdodCBhd2F5XG4gICAgICB0aGlzLnNwYXduRmxhc2hwb2ludCgncnVtb3JfcGFuaWMnLCAnd2l0d2F0ZXJzcmFuZCcsIDM0KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICB9XG5cbiAgc3RhcnQoKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldCh0cnVlKTtcbiAgfVxuXG4gIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICB0b2dnbGVQYXVzZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHRoaXMucGF1c2VkO1xuICAgIHRoaXMucGF1c2VkID0gIXRoaXMucGF1c2VkO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgcmV0dXJuIHRoaXMucGF1c2VkO1xuICB9XG5cbiAgdG9nZ2xlU3BlZWQoKTogMSB8IDIge1xuICAgIHRoaXMuc3BlZWQgPSB0aGlzLnNwZWVkID09PSAxID8gMiA6IDE7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdGhpcy5zcGVlZDtcbiAgfVxuXG4gIGdldFNuYXBzaG90KCk6IFNpbVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IHNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIG1vbnRoOiB0aGlzLm1vbnRoLFxuICAgICAgZGF0ZVRleHQ6IGZvcm1hdE1vbnRoRGF0ZSh0aGlzLm1vbnRoKSxcbiAgICAgIHBoYXNlOiBnZXRQaGFzZUZvck1vbnRoKHRoaXMubW9udGgpLFxuICAgICAgbWV0cmljczogeyAuLi50aGlzLm1ldHJpY3MgfSxcbiAgICAgIHRva2VuczogdGhpcy50b2tlbnMsXG4gICAgICBtYXhUb2tlbnM6IE1BWF9UT0tFTlMsXG4gICAgICB0b2tlblByb2dyZXNzOiB0aGlzLnRva2VucyA+PSBNQVhfVE9LRU5TID8gMSA6IHRoaXMudG9rZW5UaW1lciAvIFRPS0VOX1JFR0VOX1NFQyxcbiAgICAgIGNvb2xkb3duczogeyAuLi50aGlzLmNvb2xkb3ducyB9LFxuICAgICAgZmxhc2hwb2ludHM6IHRoaXMuZmxhc2hwb2ludHMubWFwKChmKSA9PiAoeyAuLi5mIH0pKSxcbiAgICAgIHNhZmVab25lczogdGhpcy5zYWZlWm9uZXMubWFwKChzKSA9PiAoeyAuLi5zIH0pKSxcbiAgICAgIHNlY3VyZWRQaWxsYXJzOiBbLi4udGhpcy5zZWN1cmVkUGlsbGFyc10sXG4gICAgICBhY3RpdmVEaWxlbW1hOiB0aGlzLmFjdGl2ZURpbGVtbWEsXG4gICAgICBzY29yZSxcbiAgICAgIHJlc29sdmVkRmxhc2hwb2ludHM6IHRoaXMucmVzb2x2ZWRGbGFzaHBvaW50cyxcbiAgICAgIGRpbGVtbWFzUmVzb2x2ZWQ6IHRoaXMuZGlsZW1tYXNSZXNvbHZlZCxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIGRlZmVhdFJlYXNvbjogdGhpcy5kZWZlYXRSZWFzb24sXG4gICAgICBsYXN0QmFubmVyOiB0aGlzLmxhc3RCYW5uZXIgPyB7IC4uLnRoaXMubGFzdEJhbm5lciB9IDogbnVsbCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlU2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCBtZXRyaWNTdW0gPVxuICAgICAgdGhpcy5tZXRyaWNzLnVuaXR5ICogMTAgK1xuICAgICAgdGhpcy5tZXRyaWNzLnRydXN0ICogMTAgK1xuICAgICAgdGhpcy5tZXRyaWNzLnN0YWJpbGl0eSAqIDEwICtcbiAgICAgIHRoaXMubWV0cmljcy5yZWFkaW5lc3MgKiAxMjtcbiAgICByZXR1cm4gTWF0aC5yb3VuZChcbiAgICAgIG1ldHJpY1N1bSArIHRoaXMuc2VjdXJlZFBpbGxhcnMubGVuZ3RoICogNDUwICsgdGhpcy5yZXNvbHZlZEZsYXNocG9pbnRzICogMTIwLFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHNldEJhbm5lcih0ZXh0OiBzdHJpbmcsIGlzQWxlcnQgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMubGFzdEJhbm5lciA9IHsgdGV4dCwgaXNBbGVydCwgaWQ6IHRoaXMuYmFubmVyU2VxKysgfTtcbiAgfVxuXG4gIHN0ZXAocmF3RHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4ocmF3RHRTZWNvbmRzLCAwLjI1KSAqIHRoaXMuc3BlZWQ7XG4gICAgaWYgKGR0IDw9IDApIHJldHVybjtcblxuICAgIC8vIDEuIEFkdmFuY2UgdGltZWxpbmVcbiAgICB0aGlzLm1vbnRoID0gTWF0aC5taW4oVE9UQUxfTU9OVEhTLCB0aGlzLm1vbnRoICsgZHQgLyBTRUNPTkRTX1BFUl9NT05USCk7XG5cbiAgICAvLyAyLiBSZWdlbmVyYXRlIGFjdGlvbiB0b2tlbnNcbiAgICBpZiAodGhpcy50b2tlbnMgPCBNQVhfVE9LRU5TKSB7XG4gICAgICB0aGlzLnRva2VuVGltZXIgKz0gZHQ7XG4gICAgICB3aGlsZSAodGhpcy50b2tlblRpbWVyID49IFRPS0VOX1JFR0VOX1NFQyAmJiB0aGlzLnRva2VucyA8IE1BWF9UT0tFTlMpIHtcbiAgICAgICAgdGhpcy50b2tlblRpbWVyIC09IFRPS0VOX1JFR0VOX1NFQztcbiAgICAgICAgdGhpcy50b2tlbnMgKz0gMTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnRva2VucyA+PSBNQVhfVE9LRU5TKSB0aGlzLnRva2VuVGltZXIgPSAwO1xuICAgIH1cblxuICAgIC8vIDMuIFRpY2sgYWN0aW9uIGNvb2xkb3duc1xuICAgIChPYmplY3Qua2V5cyh0aGlzLmNvb2xkb3ducykgYXMgQWN0aW9uVHlwZVtdKS5mb3JFYWNoKChrKSA9PiB7XG4gICAgICBpZiAodGhpcy5jb29sZG93bnNba10gPiAwKSB7XG4gICAgICAgIHRoaXMuY29vbGRvd25zW2tdID0gTWF0aC5tYXgoMCwgdGhpcy5jb29sZG93bnNba10gLSBkdCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyA0LiBUaWNrIFNhZmUgWm9uZXMgJiBwYXNzaXZlIGJlbmVmaXRzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc2FmZVpvbmVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBzeiA9IHRoaXMuc2FmZVpvbmVzW2ldO1xuICAgICAgc3oucmVtYWluaW5nU2Vjb25kcyAtPSBkdDtcbiAgICAgIGlmIChzei5raW5kID09PSAnb2JzZXJ2ZXInKSB7XG4gICAgICAgIHRoaXMubWV0cmljcy50cnVzdCA9IGNsYW1wKHRoaXMubWV0cmljcy50cnVzdCArIDAuMzUgKiBkdCwgMCwgMTAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5ICsgMC4yNSAqIGR0LCAwLCAxMDApO1xuICAgICAgfVxuICAgICAgaWYgKHN6LnJlbWFpbmluZ1NlY29uZHMgPD0gMCkge1xuICAgICAgICB0aGlzLnNhZmVab25lcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gUGFzc2l2ZSBFbGVjdGlvbiBSZWFkaW5lc3MgZ3Jvd3RoIHdoZW4gY2FsbSAmIGhlYWx0aHlcbiAgICBjb25zdCBhY3RpdmVDb3VudCA9IHRoaXMuZmxhc2hwb2ludHMubGVuZ3RoO1xuICAgIGlmIChhY3RpdmVDb3VudCA9PT0gMCAmJiB0aGlzLm1ldHJpY3Muc3RhYmlsaXR5ID49IDQ1KSB7XG4gICAgICB0aGlzLm1ldHJpY3MucmVhZGluZXNzID0gY2xhbXAodGhpcy5tZXRyaWNzLnJlYWRpbmVzcyArIDAuNjUgKiBkdCwgMCwgMTAwKTtcbiAgICAgIHRoaXMubWV0cmljcy51bml0eSA9IGNsYW1wKHRoaXMubWV0cmljcy51bml0eSArIDAuMTggKiBkdCwgMCwgMTAwKTtcbiAgICB9XG5cbiAgICAvLyA2LiBUaWNrIEZsYXNocG9pbnRzIChlc2NhbGF0aW9uLCBkcmFpbiwgcnVtb3Igc3ByZWFkKVxuICAgIGNvbnN0IHBoYXNlID0gZ2V0UGhhc2VGb3JNb250aCh0aGlzLm1vbnRoKTtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5mbGFzaHBvaW50cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgZnAgPSB0aGlzLmZsYXNocG9pbnRzW2ldO1xuICAgICAgZnAuYWdlICs9IGR0O1xuICAgICAgY29uc3QgaGFzU2FmZVpvbmUgPSB0aGlzLnNhZmVab25lcy5zb21lKChzeikgPT4gc3oucmVnaW9uSWQgPT09IGZwLnJlZ2lvbklkKTtcbiAgICAgIGNvbnN0IGVzY1JhdGUgPSAoaGFzU2FmZVpvbmUgPyAxLjAgOiAyLjUgKyBwaGFzZS5pbmRleCAqIDAuNDUpICogZHQ7XG4gICAgICBmcC5zZXZlcml0eSA9IGNsYW1wKGZwLnNldmVyaXR5ICsgZXNjUmF0ZSwgMCwgMTAwKTtcblxuICAgICAgLy8gTWV0cmljIGRyYWluIHByb3BvcnRpb25hbCB0byBzZXZlcml0eVxuICAgICAgY29uc3Qgc2V2RmFjdG9yID0gMC40ICsgKGZwLnNldmVyaXR5IC8gMTAwKSAqIDEuMTtcbiAgICAgIGlmIChmcC5raW5kID09PSAncnVtb3JfcGFuaWMnKSB7XG4gICAgICAgIHRoaXMubWV0cmljcy50cnVzdCA9IGNsYW1wKHRoaXMubWV0cmljcy50cnVzdCAtIDAuODUgKiBzZXZGYWN0b3IgKiBkdCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5tZXRyaWNzLnN0YWJpbGl0eSA9IGNsYW1wKHRoaXMubWV0cmljcy5zdGFiaWxpdHkgLSAwLjU1ICogc2V2RmFjdG9yICogZHQsIDAsIDEwMCk7XG4gICAgICB9IGVsc2UgaWYgKGZwLmtpbmQgPT09ICdlY29ub21pY19zdHJpa2UnKSB7XG4gICAgICAgIHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5IC0gMC44ICogc2V2RmFjdG9yICogZHQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMubWV0cmljcy51bml0eSA9IGNsYW1wKHRoaXMubWV0cmljcy51bml0eSAtIDAuNjUgKiBzZXZGYWN0b3IgKiBkdCwgMCwgMTAwKTtcbiAgICAgIH0gZWxzZSBpZiAoZnAua2luZCA9PT0gJ2Rpc3J1cHRvcl9yYWxseScpIHtcbiAgICAgICAgdGhpcy5tZXRyaWNzLnVuaXR5ID0gY2xhbXAodGhpcy5tZXRyaWNzLnVuaXR5IC0gMC45ICogc2V2RmFjdG9yICogZHQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5IC0gMC44NSAqIHNldkZhY3RvciAqIGR0LCAwLCAxMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5tZXRyaWNzLnN0YWJpbGl0eSA9IGNsYW1wKHRoaXMubWV0cmljcy5zdGFiaWxpdHkgLSAxLjE1ICogc2V2RmFjdG9yICogZHQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMubWV0cmljcy51bml0eSA9IGNsYW1wKHRoaXMubWV0cmljcy51bml0eSAtIDAuNzUgKiBzZXZGYWN0b3IgKiBkdCwgMCwgMTAwKTtcbiAgICAgIH1cblxuICAgICAgLy8gUnVtb3IgLyB0ZW5zaW9uIHNwcmVhZCBpZiB1bmFkZHJlc3NlZCBhYm92ZSA3MiBzZXZlcml0eVxuICAgICAgaWYgKGZwLnNldmVyaXR5ID49IDcyKSB7XG4gICAgICAgIGZwLnNwcmVhZFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoZnAuc3ByZWFkVGltZXIgPD0gMCkge1xuICAgICAgICAgIGZwLnNwcmVhZFRpbWVyID0gMTE7XG4gICAgICAgICAgdGhpcy50cnlTcHJlYWRGcm9tKGZwKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDcuIFNwYXduIG5ldyBmbGFzaHBvaW50cyBiYXNlZCBvbiBwaGFzZSBjYWRlbmNlXG4gICAgdGhpcy5zcGF3blRpbWVyIC09IGR0O1xuICAgIGNvbnN0IG1heENvbmN1cnJlbnQgPSBwaGFzZS5pbmRleCA+PSAyID8gMyA6IDI7XG4gICAgaWYgKHRoaXMuc3Bhd25UaW1lciA8PSAwICYmIHRoaXMuZmxhc2hwb2ludHMubGVuZ3RoIDwgbWF4Q29uY3VycmVudCkge1xuICAgICAgY29uc3QgYmFzZUludGVydmFsID0gTWF0aC5tYXgoNi4yLCAxMC4yIC0gcGhhc2UuaW5kZXggKiAxLjEpO1xuICAgICAgdGhpcy5zcGF3blRpbWVyID0gYmFzZUludGVydmFsICsgdGhpcy5uZXh0UmFuZG9tKCkgKiAzLjA7XG4gICAgICB0aGlzLnNwYXduUmFuZG9tRmxhc2hwb2ludChwaGFzZS5pbmRleCk7XG4gICAgfVxuXG4gICAgLy8gOC4gQ2hlY2sgQ29uc3RpdHV0aW9uYWwgRGlsZW1tYXNcbiAgICBmb3IgKGNvbnN0IGRpbGVtbWEgb2YgRElMRU1NQVMpIHtcbiAgICAgIGlmIChcbiAgICAgICAgIXRoaXMudHJpZ2dlcmVkRGlsZW1tYXMuaGFzKGRpbGVtbWEuaWQpICYmXG4gICAgICAgIHRoaXMubW9udGggPj0gZGlsZW1tYS50cmlnZ2VyTW9udGhcbiAgICAgICkge1xuICAgICAgICB0aGlzLnRyaWdnZXJlZERpbGVtbWFzLmFkZChkaWxlbW1hLmlkKTtcbiAgICAgICAgdGhpcy5hY3RpdmVEaWxlbW1hID0gZGlsZW1tYTtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAnZGlsZW1tYSc7XG4gICAgICAgIHRoaXMuZW1pdCgnZGlsZW1tYU9wZW5lZCcsIGRpbGVtbWEpO1xuICAgICAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOS4gQ2hlY2sgTG9zcyBjb25kaXRpb25zXG4gICAgaWYgKHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5kZWZlYXRSZWFzb24gPVxuICAgICAgICAnRXNjYWxhdGluZyByZWdpb25hbCBmbGFzaHBvaW50cyBvdmVyd2hlbG1lZCBsb2NhbCBwZWFjZSBzdHJ1Y3R1cmVzLCBmb3JjaW5nIHRhbGtzIHRvIHN1c3BlbmQuJztcbiAgICAgIHRoaXMuZW1pdCgnZW5kZWQnLCB7IHZpY3Rvcnk6IGZhbHNlLCByZWFzb246IHRoaXMuZGVmZWF0UmVhc29uIH0pO1xuICAgICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMubWV0cmljcy51bml0eSA8PSAwKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmRlZmVhdFJlYXNvbiA9XG4gICAgICAgICdNdWx0aS1wYXJ0eSBkZWxlZ2F0ZSBjb25zZW5zdXMgZnJhY3R1cmVkIGJlZm9yZSBhbiBpbmNsdXNpdmUgY29uc3RpdHV0aW9uYWwgYWNjb3JkIGNvdWxkIGhvbGQuJztcbiAgICAgIHRoaXMuZW1pdCgnZW5kZWQnLCB7IHZpY3Rvcnk6IGZhbHNlLCByZWFzb246IHRoaXMuZGVmZWF0UmVhc29uIH0pO1xuICAgICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAxMC4gQ2hlY2sgRWxlY3Rpb24gRGF5IFZpY3RvcnkgKEFwcmlsIDE5OTQgcmVhY2hlZCEpXG4gICAgaWYgKHRoaXMubW9udGggPj0gVE9UQUxfTU9OVEhTKSB7XG4gICAgICAvLyBFbnN1cmUgcmVhZGluZXNzIHJlZmxlY3RzIGZpbmFsIG1pbGVzdG9uZVxuICAgICAgdGhpcy5tZXRyaWNzLnJlYWRpbmVzcyA9IGNsYW1wKFxuICAgICAgICBNYXRoLm1heCh0aGlzLm1ldHJpY3MucmVhZGluZXNzLCA2MCArIHRoaXMuc2VjdXJlZFBpbGxhcnMubGVuZ3RoICogOCksXG4gICAgICAgIDAsXG4gICAgICAgIDEwMCxcbiAgICAgICk7XG4gICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuZW1pdCgnZW5kZWQnLCB7XG4gICAgICAgIHZpY3Rvcnk6IHRydWUsXG4gICAgICAgIHJlYXNvbjogJ0FwcmlsIDI3LCAxOTk0OiBNaWxsaW9ucyBxdWV1ZSBwZWFjZWZ1bGx5IGFjcm9zcyBTb3V0aCBBZnJpY2EgdG8gY2FzdCB0aGVpciBoaXN0b3JpYyBkZW1vY3JhdGljIGJhbGxvdC4nLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIHRyeVNwcmVhZEZyb20oc291cmNlOiBGbGFzaHBvaW50KTogdm9pZCB7XG4gICAgY29uc3QgcmVnID0gUkVHSU9OUy5maW5kKChyKSA9PiByLmlkID09PSBzb3VyY2UucmVnaW9uSWQpO1xuICAgIGlmICghcmVnKSByZXR1cm47XG4gICAgY29uc3QgY2FuZGlkYXRlcyA9IHJlZy5uZWlnaGJvcnMuZmlsdGVyKFxuICAgICAgKG5JZCkgPT5cbiAgICAgICAgIXRoaXMuZmxhc2hwb2ludHMuc29tZSgoZikgPT4gZi5yZWdpb25JZCA9PT0gbklkKSAmJlxuICAgICAgICAhdGhpcy5zYWZlWm9uZXMuc29tZSgoc3opID0+IHN6LnJlZ2lvbklkID09PSBuSWQpLFxuICAgICk7XG4gICAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG4gICAgY29uc3QgdGFyZ2V0SWQgPSBjYW5kaWRhdGVzW01hdGguZmxvb3IodGhpcy5uZXh0UmFuZG9tKCkgKiBjYW5kaWRhdGVzLmxlbmd0aCldO1xuICAgIHRoaXMuc3Bhd25GbGFzaHBvaW50KCdydW1vcl9wYW5pYycsIHRhcmdldElkLCAzOCk7XG4gICAgY29uc3QgdGFyZ2V0TmFtZSA9IFJFR0lPTlMuZmluZCgocikgPT4gci5pZCA9PT0gdGFyZ2V0SWQpPy5uYW1lID8/IHRhcmdldElkO1xuICAgIHRoaXMuc2V0QmFubmVyKGBSdW1vcnMgc3ByZWFkIGludG8gJHt0YXJnZXROYW1lfSEgRGVwbG95IGFuIEVtZXJnZW5jeSBCcm9hZGNhc3QuYCwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUmFuZG9tRmxhc2hwb2ludChwaGFzZUlkeDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZnJlZVJlZ2lvbnMgPSBSRUdJT05TLmZpbHRlcihcbiAgICAgIChyKSA9PiAhdGhpcy5mbGFzaHBvaW50cy5zb21lKChmKSA9PiBmLnJlZ2lvbklkID09PSByLmlkKSxcbiAgICApO1xuICAgIGlmIChmcmVlUmVnaW9ucy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICAvLyBTbGlnaHRseSBwcmVmZXIgbm9uLXNhZmUtem9uZSByZWdpb25zXG4gICAgY29uc3QgdW5wcm90ZWN0ZWQgPSBmcmVlUmVnaW9ucy5maWx0ZXIoXG4gICAgICAocikgPT4gIXRoaXMuc2FmZVpvbmVzLnNvbWUoKHN6KSA9PiBzei5yZWdpb25JZCA9PT0gci5pZCksXG4gICAgKTtcbiAgICBjb25zdCBwb29sID0gdW5wcm90ZWN0ZWQubGVuZ3RoID4gMCA/IHVucHJvdGVjdGVkIDogZnJlZVJlZ2lvbnM7XG4gICAgY29uc3QgcmVnID0gcG9vbFtNYXRoLmZsb29yKHRoaXMubmV4dFJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcblxuICAgIGNvbnN0IGtpbmRzOiBGbGFzaHBvaW50S2luZFtdID1cbiAgICAgIHBoYXNlSWR4ID09PSAwXG4gICAgICAgID8gWydydW1vcl9wYW5pYycsICdlY29ub21pY19zdHJpa2UnXVxuICAgICAgICA6IHBoYXNlSWR4ID09PSAxXG4gICAgICAgICAgPyBbJ3J1bW9yX3BhbmljJywgJ2Vjb25vbWljX3N0cmlrZScsICdkaXNydXB0b3JfcmFsbHknXVxuICAgICAgICAgIDogWydydW1vcl9wYW5pYycsICdlY29ub21pY19zdHJpa2UnLCAnZGlzcnVwdG9yX3JhbGx5JywgJ3JlZ2lvbmFsX2NsYXNoJ107XG5cbiAgICBjb25zdCBraW5kID0ga2luZHNbTWF0aC5mbG9vcih0aGlzLm5leHRSYW5kb20oKSAqIGtpbmRzLmxlbmd0aCldO1xuICAgIGNvbnN0IGluaXRpYWxTZXZlcml0eSA9IDM0ICsgTWF0aC5mbG9vcih0aGlzLm5leHRSYW5kb20oKSAqIDE0KSArIHBoYXNlSWR4ICogNDtcbiAgICB0aGlzLnNwYXduRmxhc2hwb2ludChraW5kLCByZWcuaWQsIGluaXRpYWxTZXZlcml0eSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxhc2hwb2ludChraW5kOiBGbGFzaHBvaW50S2luZCwgcmVnaW9uSWQ6IFJlZ2lvbklkLCBzZXZlcml0eTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZmxhc2hwb2ludHMuc29tZSgoZikgPT4gZi5yZWdpb25JZCA9PT0gcmVnaW9uSWQpKSByZXR1cm47XG4gICAgY29uc3QgdHBsID0gRkxBU0hQT0lOVF9URU1QTEFURVNba2luZF07XG4gICAgY29uc3QgdGl0bGUgPSB0cGwudGl0bGVzW01hdGguZmxvb3IodGhpcy5uZXh0UmFuZG9tKCkgKiB0cGwudGl0bGVzLmxlbmd0aCldO1xuICAgIGNvbnN0IGZwOiBGbGFzaHBvaW50ID0ge1xuICAgICAgaWQ6IGBmcF8ke3RoaXMubmV4dEZwU2VxKyt9YCxcbiAgICAgIHJlZ2lvbklkLFxuICAgICAga2luZCxcbiAgICAgIHRpdGxlLFxuICAgICAgc2V2ZXJpdHk6IGNsYW1wKHNldmVyaXR5LCAyMCwgOTApLFxuICAgICAgbWF4U2V2ZXJpdHk6IDEwMCxcbiAgICAgIHNwcmVhZFRpbWVyOiA5LFxuICAgICAgYWdlOiAwLFxuICAgIH07XG4gICAgdGhpcy5mbGFzaHBvaW50cy5wdXNoKGZwKTtcbiAgICBjb25zdCByZWdpb25OYW1lID0gUkVHSU9OUy5maW5kKChyKSA9PiByLmlkID09PSByZWdpb25JZCk/Lm5hbWUgPz8gcmVnaW9uSWQ7XG4gICAgdGhpcy5zZXRCYW5uZXIoYCR7dHBsLmxhYmVsfSBpbiAke3JlZ2lvbk5hbWV9OiAke3RpdGxlfWAsIHRydWUpO1xuICAgIHRoaXMuZW1pdCgnZmxhc2hwb2ludFNwYXduZWQnLCB7IGZsYXNocG9pbnQ6IHsgLi4uZnAgfSB9KTtcbiAgfVxuXG4gIGRlcGxveShhY3Rpb25JZDogQWN0aW9uVHlwZSwgcmVnaW9uSWQ6IFJlZ2lvbklkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjZmcgPSBBQ1RJT05TLmZpbmQoKGEpID0+IGEuaWQgPT09IGFjdGlvbklkKTtcbiAgICBpZiAoIWNmZykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnRva2VucyA8IGNmZy5jb3N0KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuY29vbGRvd25zW2FjdGlvbklkXSA+IDApIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IHJlZ2lvbiA9IFJFR0lPTlMuZmluZCgocikgPT4gci5pZCA9PT0gcmVnaW9uSWQpO1xuICAgIGlmICghcmVnaW9uKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnRva2VucyAtPSBjZmcuY29zdDtcbiAgICB0aGlzLmNvb2xkb3duc1thY3Rpb25JZF0gPSBjZmcuY29vbGRvd25TZWM7XG5cbiAgICBsZXQgZmVlZGJhY2tUZXh0ID0gJyc7XG4gICAgbGV0IHJlc29sdmVkID0gZmFsc2U7XG4gICAgY29uc3QgZnBJZHggPSB0aGlzLmZsYXNocG9pbnRzLmZpbmRJbmRleCgoZikgPT4gZi5yZWdpb25JZCA9PT0gcmVnaW9uSWQpO1xuXG4gICAgaWYgKGFjdGlvbklkID09PSAnY29tbWl0dGVlJykge1xuICAgICAgLy8gTG9jYWwgUGVhY2UgQ29tbWl0dGVlOiBzdGVhZHkgZGVmdXNhbCArIGxvY2FsIFNhZmUgWm9uZVxuICAgICAgdGhpcy5hZGRPclJlZnJlc2hTYWZlWm9uZShyZWdpb25JZCwgMTYsICdjb21taXR0ZWUnKTtcbiAgICAgIGlmIChmcElkeCA+PSAwKSB7XG4gICAgICAgIGNvbnN0IGZwID0gdGhpcy5mbGFzaHBvaW50c1tmcElkeF07XG4gICAgICAgIGZwLnNldmVyaXR5IC09IDU4O1xuICAgICAgICBpZiAoZnAuc2V2ZXJpdHkgPD0gMCkge1xuICAgICAgICAgIHRoaXMucmVzb2x2ZUZsYXNocG9pbnRBdChmcElkeCwgNSwgMywgNCk7XG4gICAgICAgICAgZmVlZGJhY2tUZXh0ID0gJ1BlYWNlIENvbW1pdHRlZSBSZXNvbHZlZCEnO1xuICAgICAgICAgIHJlc29sdmVkID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLm1ldHJpY3Muc3RhYmlsaXR5ID0gY2xhbXAodGhpcy5tZXRyaWNzLnN0YWJpbGl0eSArIDMsIDAsIDEwMCk7XG4gICAgICAgICAgZmVlZGJhY2tUZXh0ID0gJ1RlbnNpb24gRWFzZWQgXHUwMEI3IFNhZmUgWm9uZSc7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5ICsgNCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5tZXRyaWNzLnVuaXR5ID0gY2xhbXAodGhpcy5tZXRyaWNzLnVuaXR5ICsgMiwgMCwgMTAwKTtcbiAgICAgICAgZmVlZGJhY2tUZXh0ID0gJ1NhZmUgWm9uZSBFc3RhYmxpc2hlZCc7XG4gICAgICB9XG4gICAgICB0aGlzLnNldEJhbm5lcihgTG9jYWwgUGVhY2UgQ29tbWl0dGVlIGFjdGl2ZSBpbiAke3JlZ2lvbi5uYW1lfS5gLCBmYWxzZSk7XG4gICAgfSBlbHNlIGlmIChhY3Rpb25JZCA9PT0gJ2Jyb2FkY2FzdCcpIHtcbiAgICAgIC8vIEVtZXJnZW5jeSBCcm9hZGNhc3Q6IGNhbG1zIHJ1bW9ycyBpbiByZWdpb24gKyBhbGwgbmVpZ2hib3JzXG4gICAgICBjb25zdCBhZmZlY3RlZElkczogUmVnaW9uSWRbXSA9IFtyZWdpb25JZCwgLi4ucmVnaW9uLm5laWdoYm9yc107XG4gICAgICBsZXQgY2FsbWVkID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSB0aGlzLmZsYXNocG9pbnRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICAgIGNvbnN0IGZwID0gdGhpcy5mbGFzaHBvaW50c1tpXTtcbiAgICAgICAgaWYgKGFmZmVjdGVkSWRzLmluY2x1ZGVzKGZwLnJlZ2lvbklkKSkge1xuICAgICAgICAgIGNvbnN0IHJlZHVjdGlvbiA9IGZwLmtpbmQgPT09ICdydW1vcl9wYW5pYycgPyA4NSA6IDM4O1xuICAgICAgICAgIGZwLnNldmVyaXR5IC09IHJlZHVjdGlvbjtcbiAgICAgICAgICBmcC5zcHJlYWRUaW1lciA9IDE0O1xuICAgICAgICAgIGNhbG1lZCsrO1xuICAgICAgICAgIGlmIChmcC5zZXZlcml0eSA8PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnJlc29sdmVGbGFzaHBvaW50QXQoaSwgNCwgNSwgMyk7XG4gICAgICAgICAgICByZXNvbHZlZCA9IHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLm1ldHJpY3MudHJ1c3QgPSBjbGFtcCh0aGlzLm1ldHJpY3MudHJ1c3QgKyA1LCAwLCAxMDApO1xuICAgICAgZmVlZGJhY2tUZXh0ID0gY2FsbWVkID4gMCA/ICdSdW1vcnMgQ2FsbWVkIEFjcm9zcyBBcmVhJyA6ICcrNSBJbnN0aXR1dGlvbmFsIFRydXN0JztcbiAgICAgIHRoaXMuc2V0QmFubmVyKGBFbWVyZ2VuY3kgQnJvYWRjYXN0IGNhbG1zIHJ1bW9ycyBhY3Jvc3MgJHtyZWdpb24ubmFtZX0gJiBuZWlnaGJvcnMuYCwgZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAoYWN0aW9uSWQgPT09ICdlbGRlcicpIHtcbiAgICAgIC8vIFJlc3BlY3RlZCBFbGRlcnM6IGhpZ2gtaW1wYWN0IGNlYXNlZmlyZSArIFVuaXR5IGJvb3N0XG4gICAgICBpZiAoZnBJZHggPj0gMCkge1xuICAgICAgICB0aGlzLnJlc29sdmVGbGFzaHBvaW50QXQoZnBJZHgsIDgsIDUsIDcpO1xuICAgICAgICByZXNvbHZlZCA9IHRydWU7XG4gICAgICAgIGZlZWRiYWNrVGV4dCA9ICdDZWFzZWZpcmUgQnJva2VyZWQgXHUwMEI3ICs4IFVuaXR5JztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubWV0cmljcy51bml0eSA9IGNsYW1wKHRoaXMubWV0cmljcy51bml0eSArIDcsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5ICsgNCwgMCwgMTAwKTtcbiAgICAgICAgZmVlZGJhY2tUZXh0ID0gJys3IE5hdGlvbmFsIFVuaXR5JztcbiAgICAgIH1cbiAgICAgIHRoaXMuc2V0QmFubmVyKGBSZXNwZWN0ZWQgRWxkZXJzIGJyb2tlciBjYWxtIGFuZCB1bml0eSBpbiAke3JlZ2lvbi5uYW1lfS5gLCBmYWxzZSk7XG4gICAgfSBlbHNlIGlmIChhY3Rpb25JZCA9PT0gJ29ic2VydmVyJykge1xuICAgICAgLy8gSW50ZXJuYXRpb25hbCBPYnNlcnZlcnM6IFRydXN0IGJvb3N0ICsgT2JzZXJ2ZXIgU2FmZSBab25lICsgc3RhYmlsaXplIGhvdHNwb3RcbiAgICAgIHRoaXMuYWRkT3JSZWZyZXNoU2FmZVpvbmUocmVnaW9uSWQsIDIwLCAnb2JzZXJ2ZXInKTtcbiAgICAgIHRoaXMubWV0cmljcy50cnVzdCA9IGNsYW1wKHRoaXMubWV0cmljcy50cnVzdCArIDksIDAsIDEwMCk7XG4gICAgICB0aGlzLm1ldHJpY3MucmVhZGluZXNzID0gY2xhbXAodGhpcy5tZXRyaWNzLnJlYWRpbmVzcyArIDUsIDAsIDEwMCk7XG4gICAgICBpZiAoZnBJZHggPj0gMCkge1xuICAgICAgICBjb25zdCBmcCA9IHRoaXMuZmxhc2hwb2ludHNbZnBJZHhdO1xuICAgICAgICBmcC5zZXZlcml0eSAtPSA2NTtcbiAgICAgICAgaWYgKGZwLnNldmVyaXR5IDw9IDApIHtcbiAgICAgICAgICB0aGlzLnJlc29sdmVGbGFzaHBvaW50QXQoZnBJZHgsIDUsIDYsIDUpO1xuICAgICAgICAgIHJlc29sdmVkID0gdHJ1ZTtcbiAgICAgICAgICBmZWVkYmFja1RleHQgPSAnT2JzZXJ2ZXJzIFN0YWJpbGl6ZWQgXHUwMEI3ICs5IFRydXN0JztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBmZWVkYmFja1RleHQgPSAnT2JzZXJ2ZXJzIERlcGxveWVkIFx1MDBCNyArOSBUcnVzdCc7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGZlZWRiYWNrVGV4dCA9ICdPYnNlcnZlcnMgU2hpZWxkaW5nIFx1MDBCNyArOSBUcnVzdCc7XG4gICAgICB9XG4gICAgICB0aGlzLnNldEJhbm5lcihgVW5hcm1lZCBJbnRlcm5hdGlvbmFsIE9ic2VydmVycyBzdGF0aW9uZWQgaW4gJHtyZWdpb24ubmFtZX0uYCwgZmFsc2UpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnZGVwbG95ZWQnLCB7IGFjdGlvbjogYWN0aW9uSWQsIHJlZ2lvbklkLCBmZWVkYmFja1RleHQsIHJlc29sdmVkIH0pO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVGbGFzaHBvaW50QXQoXG4gICAgaWR4OiBudW1iZXIsXG4gICAgdW5pdHlHYWluOiBudW1iZXIsXG4gICAgdHJ1c3RHYWluOiBudW1iZXIsXG4gICAgc3RhYmlsaXR5R2FpbjogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBbZnBdID0gdGhpcy5mbGFzaHBvaW50cy5zcGxpY2UoaWR4LCAxKTtcbiAgICB0aGlzLnJlc29sdmVkRmxhc2hwb2ludHMgKz0gMTtcbiAgICB0aGlzLm1ldHJpY3MudW5pdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3MudW5pdHkgKyB1bml0eUdhaW4sIDAsIDEwMCk7XG4gICAgdGhpcy5tZXRyaWNzLnRydXN0ID0gY2xhbXAodGhpcy5tZXRyaWNzLnRydXN0ICsgdHJ1c3RHYWluLCAwLCAxMDApO1xuICAgIHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5ICsgc3RhYmlsaXR5R2FpbiwgMCwgMTAwKTtcbiAgICB0aGlzLm1ldHJpY3MucmVhZGluZXNzID0gY2xhbXAodGhpcy5tZXRyaWNzLnJlYWRpbmVzcyArIDMuNSwgMCwgMTAwKTtcbiAgICB0aGlzLmVtaXQoJ2ZsYXNocG9pbnRSZXNvbHZlZCcsIHsgcmVnaW9uSWQ6IGZwLnJlZ2lvbklkLCB0aXRsZTogZnAudGl0bGUgfSk7XG4gIH1cblxuICBwcml2YXRlIGFkZE9yUmVmcmVzaFNhZmVab25lKFxuICAgIHJlZ2lvbklkOiBSZWdpb25JZCxcbiAgICBkdXJhdGlvblNlYzogbnVtYmVyLFxuICAgIGtpbmQ6ICdjb21taXR0ZWUnIHwgJ29ic2VydmVyJyxcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZXhpc3RpbmcgPSB0aGlzLnNhZmVab25lcy5maW5kKChzKSA9PiBzLnJlZ2lvbklkID09PSByZWdpb25JZCk7XG4gICAgaWYgKGV4aXN0aW5nKSB7XG4gICAgICBleGlzdGluZy5yZW1haW5pbmdTZWNvbmRzID0gTWF0aC5tYXgoZXhpc3RpbmcucmVtYWluaW5nU2Vjb25kcywgZHVyYXRpb25TZWMpO1xuICAgICAgZXhpc3Rpbmcua2luZCA9IGtpbmQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2FmZVpvbmVzLnB1c2goeyByZWdpb25JZCwgcmVtYWluaW5nU2Vjb25kczogZHVyYXRpb25TZWMsIGtpbmQgfSk7XG4gICAgfVxuICB9XG5cbiAgcmVzb2x2ZURpbGVtbWEoY2hvaWNlSW5kZXg6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ2RpbGVtbWEnIHx8ICF0aGlzLmFjdGl2ZURpbGVtbWEpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjaG9pY2UgPSB0aGlzLmFjdGl2ZURpbGVtbWEuY2hvaWNlc1tjaG9pY2VJbmRleF07XG4gICAgaWYgKCFjaG9pY2UpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGVmZiA9IGNob2ljZS5lZmZlY3RzO1xuICAgIGlmIChlZmYudW5pdHkpIHRoaXMubWV0cmljcy51bml0eSA9IGNsYW1wKHRoaXMubWV0cmljcy51bml0eSArIGVmZi51bml0eSwgMCwgMTAwKTtcbiAgICBpZiAoZWZmLnRydXN0KSB0aGlzLm1ldHJpY3MudHJ1c3QgPSBjbGFtcCh0aGlzLm1ldHJpY3MudHJ1c3QgKyBlZmYudHJ1c3QsIDAsIDEwMCk7XG4gICAgaWYgKGVmZi5zdGFiaWxpdHkpIHRoaXMubWV0cmljcy5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5ICsgZWZmLnN0YWJpbGl0eSwgMCwgMTAwKTtcbiAgICBpZiAoZWZmLnJlYWRpbmVzcykgdGhpcy5tZXRyaWNzLnJlYWRpbmVzcyA9IGNsYW1wKHRoaXMubWV0cmljcy5yZWFkaW5lc3MgKyBlZmYucmVhZGluZXNzLCAwLCAxMDApO1xuICAgIGlmIChlZmYudG9rZW5zKSB0aGlzLnRva2VucyA9IGNsYW1wKHRoaXMudG9rZW5zICsgZWZmLnRva2VucywgMCwgTUFYX1RPS0VOUyk7XG4gICAgaWYgKGVmZi5waWxsYXIgJiYgIXRoaXMuc2VjdXJlZFBpbGxhcnMuaW5jbHVkZXMoZWZmLnBpbGxhcikpIHtcbiAgICAgIHRoaXMuc2VjdXJlZFBpbGxhcnMucHVzaChlZmYucGlsbGFyKTtcbiAgICB9XG4gICAgaWYgKGVmZi5jb29sQWxsRmxhc2hwb2ludHMpIHtcbiAgICAgIGZvciAobGV0IGkgPSB0aGlzLmZsYXNocG9pbnRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICAgIHRoaXMuZmxhc2hwb2ludHNbaV0uc2V2ZXJpdHkgLT0gZWZmLmNvb2xBbGxGbGFzaHBvaW50cztcbiAgICAgICAgaWYgKHRoaXMuZmxhc2hwb2ludHNbaV0uc2V2ZXJpdHkgPD0gMCkge1xuICAgICAgICAgIHRoaXMucmVzb2x2ZUZsYXNocG9pbnRBdChpLCAzLCAyLCAzKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZWZmLnNwYXduU3RyaWtlKSB7XG4gICAgICB0aGlzLnNwYXduRmxhc2hwb2ludCgnZWNvbm9taWNfc3RyaWtlJywgZWZmLnNwYXduU3RyaWtlLCA1Mik7XG4gICAgfVxuXG4gICAgdGhpcy5kaWxlbW1hc1Jlc29sdmVkICs9IDE7XG4gICAgdGhpcy5hY3RpdmVEaWxlbW1hID0gbnVsbDtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnNldEJhbm5lcihjaG9pY2Uub3V0Y29tZUhlYWRsaW5lLCBmYWxzZSk7XG5cbiAgICBjb25zdCBwb3NpdGl2ZSA9IChlZmYudW5pdHkgPz8gMCkgKyAoZWZmLnRydXN0ID8/IDApICsgKGVmZi5zdGFiaWxpdHkgPz8gMCkgPj0gMDtcbiAgICB0aGlzLmVtaXQoJ2RpbGVtbWFSZXNvbHZlZCcsIHsgaGVhZGxpbmU6IGNob2ljZS5vdXRjb21lSGVhZGxpbmUsIHBvc2l0aXZlIH0pO1xuXG4gICAgLy8gQ2hlY2sgaW1tZWRpYXRlIGxvc3MgaWYgYSBoYXJzaCBjaG9pY2UgZHJvcHBlZCBVbml0eSBvciBTdGFiaWxpdHkgdG8gMFxuICAgIGlmICh0aGlzLm1ldHJpY3Muc3RhYmlsaXR5IDw9IDAgfHwgdGhpcy5tZXRyaWNzLnVuaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZGVmZWF0UmVhc29uID1cbiAgICAgICAgdGhpcy5tZXRyaWNzLnN0YWJpbGl0eSA8PSAwXG4gICAgICAgICAgPyAnVW5yZXN0IG92ZXJ3aGVsbWVkIHRoZSBuZWdvdGlhdGlvbnMgYWZ0ZXIgYSBwb2xhcml6aW5nIGNvbXByb21pc2UuJ1xuICAgICAgICAgIDogJ0RlbGVnYXRlIGNvbnNlbnN1cyBjb2xsYXBzZWQgZHVyaW5nIGNvbnN0aXR1dGlvbmFsIHRhbGtzLic7XG4gICAgICB0aGlzLmVtaXQoJ2VuZGVkJywgeyB2aWN0b3J5OiBmYWxzZSwgcmVhc29uOiB0aGlzLmRlZmVhdFJlYXNvbiB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0U25hcHNob3QoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQUNUSU9OUywgUElMTEFSX0xBQkVMUywgUkVHSU9OUywgVE9UQUxfTU9OVEhTIH0gZnJvbSAnLi4vZGF0YS9jb250ZW50JztcbmltcG9ydCB0eXBlIHtcbiAgQWN0aW9uVHlwZSxcbiAgRGlsZW1tYSxcbiAgRGlsZW1tYUNob2ljZSxcbiAgUGlsbGFySWQsXG4gIFJlZ2lvbklkLFxuICBTaW1TdGF0ZVNuYXBzaG90LFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVUlPdmVybGF5Q2FsbGJhY2tzIHtcbiAgb25TdGFydDogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblNlbGVjdEFjdGlvbjogKGFjdGlvbjogQWN0aW9uVHlwZSkgPT4gdm9pZDtcbiAgb25SZXNvbHZlRGlsZW1tYTogKGNob2ljZUluZGV4OiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlUGF1c2U6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlU3BlZWQ6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIERpYWxFbGVtZW50cyB7XG4gIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBhcmM6IFNWR1BhdGhFbGVtZW50O1xuICBuZWVkbGU6IFNWR0dFbGVtZW50O1xuICB2YWw6IEhUTUxFbGVtZW50O1xufVxuXG5jb25zdCBESUFMX0NPTkZJR1M6IHtcbiAga2V5OiAndW5pdHknIHwgJ3RydXN0JyB8ICdzdGFiaWxpdHknIHwgJ3JlYWRpbmVzcyc7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIGNvbG9yOiBzdHJpbmc7XG59W10gPSBbXG4gIHsga2V5OiAndW5pdHknLCBsYWJlbDogJ1VuaXR5JywgY29sb3I6ICcjZjJjNDVhJyB9LFxuICB7IGtleTogJ3RydXN0JywgbGFiZWw6ICdUcnVzdCcsIGNvbG9yOiAnIzVmYjBjNCcgfSxcbiAgeyBrZXk6ICdzdGFiaWxpdHknLCBsYWJlbDogJ1N0YWJpbGl0eScsIGNvbG9yOiAnIzc4Yjg4YScgfSxcbiAgeyBrZXk6ICdyZWFkaW5lc3MnLCBsYWJlbDogJzE5OTQgQmFsbG90JywgY29sb3I6ICcjZTY4YTRjJyB9LFxuXTtcblxuY29uc3QgQUxMX1BJTExBUlM6IFBpbGxhcklkW10gPSBbXG4gICdiaWxsX29mX3JpZ2h0cycsXG4gICdsYWJvcl9hY2NvcmQnLFxuICAncHJvcG9ydGlvbmFsX3JlcCcsXG4gICdjb25zdGl0dXRpb25hbF9jb3VydCcsXG4gICd0cnV0aF9yZWNvbmNpbGlhdGlvbicsXG5dO1xuXG5leHBvcnQgY2xhc3MgVUlPdmVybGF5IHtcbiAgcHJpdmF0ZSByb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjYjogVUlPdmVybGF5Q2FsbGJhY2tzO1xuICBwcml2YXRlIGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWEoJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcztcblxuICAvLyBQZXJzaXN0ZW50IEhVRCBlbGVtZW50c1xuICBwcml2YXRlIGh1ZFRvcCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZEJvdHRvbSE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBpbGxhcnNSYWlsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGF0ZUVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcGhhc2VFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpbWVsaW5lRmlsbEVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcGF1c2VCdG4hOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzcGVlZEJ0biE6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG11dGVCdG4hOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBiYW5uZXJFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNvbnRleHRIaW50RWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtYW5kYXRlUGlwczogSFRNTEVsZW1lbnRbXSA9IFtdO1xuICBwcml2YXRlIG1hbmRhdGVTdWJFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRpYWxzID0gbmV3IE1hcDwndW5pdHknIHwgJ3RydXN0JyB8ICdzdGFiaWxpdHknIHwgJ3JlYWRpbmVzcycsIERpYWxFbGVtZW50cz4oKTtcbiAgcHJpdmF0ZSBwaWxsYXJSb3dzID0gbmV3IE1hcDxQaWxsYXJJZCwgSFRNTEVsZW1lbnQ+KCk7XG4gIHByaXZhdGUgYWN0aW9uQnRucyA9IG5ldyBNYXA8QWN0aW9uVHlwZSwgeyBidG46IEhUTUxCdXR0b25FbGVtZW50OyBjZDogSFRNTEVsZW1lbnQgfT4oKTtcblxuICAvLyBNb2RhbHNcbiAgcHJpdmF0ZSB0aXRsZU1vZGFsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3RhcnRCdG4hOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBkaWxlbW1hTW9kYWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRNb2RhbCE6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgbGFzdEJhbm5lcklkID0gLTE7XG4gIHByaXZhdGUgYmFubmVyVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJlbmRlcmVkRGlsZW1tYUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZW5kZXJlZEVuZFNjcmVlbjogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Iocm9vdDogSFRNTEVsZW1lbnQsIGNiOiBVSU92ZXJsYXlDYWxsYmFja3MpIHtcbiAgICB0aGlzLnJvb3QgPSByb290O1xuICAgIHRoaXMuY2IgPSBjYjtcbiAgICB0aGlzLmJ1aWxkRE9NKCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkRE9NKCk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSAnJztcblxuICAgIC8vIDEuIFRPUCBIVURcbiAgICB0aGlzLmh1ZFRvcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2hlYWRlcicpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTmFtZSA9ICdodWQtdG9wIGhpZGRlbic7XG5cbiAgICBjb25zdCB0aW1lbGluZUNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aW1lbGluZUNhcmQuY2xhc3NOYW1lID0gJ3RpbWVsaW5lLWNhcmQgaW50ZXJhY3RpdmUnO1xuICAgIHRpbWVsaW5lQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidGltZWxpbmUtcm93XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aW1lbGluZS1kYXRlXCIgZGF0YS1lbD1cImRhdGVcIj5GRUIgMTk5MDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGltZWxpbmUtY29udHJvbHNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaWNvbi1idG5cIiBkYXRhLWVsPVwicGF1c2VcIiB0aXRsZT1cIlBhdXNlIC8gUmVzdW1lXCIgYXJpYS1sYWJlbD1cIlBhdXNlXCI+SUk8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaWNvbi1idG5cIiBkYXRhLWVsPVwic3BlZWRcIiB0aXRsZT1cIlRvZ2dsZSBTcGVlZFwiIGFyaWEtbGFiZWw9XCJTcGVlZFwiPjF4PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImljb24tYnRuXCIgZGF0YS1lbD1cIm11dGVcIiB0aXRsZT1cIk11dGUgLyBVbm11dGUgQXVkaW9cIiBhcmlhLWxhYmVsPVwiQXVkaW9cIj5TRlg8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJwaGFzZS1sYWJlbFwiIGRhdGEtZWw9XCJwaGFzZVwiPlBoYXNlIEkgXHUwMEI3IFRhbGtzICZhbXA7IFNhbmN0aW9ucyAoMTk5MFx1MjAxMzkxKTwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInRpbWVsaW5lLXRyYWNrXCI+PGRpdiBjbGFzcz1cInRpbWVsaW5lLWZpbGxcIiBkYXRhLWVsPVwiZmlsbFwiPjwvZGl2PjwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5kYXRlRWwgPSB0aW1lbGluZUNhcmQucXVlcnlTZWxlY3RvcignW2RhdGEtZWw9XCJkYXRlXCJdJykhO1xuICAgIHRoaXMucGhhc2VFbCA9IHRpbWVsaW5lQ2FyZC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1lbD1cInBoYXNlXCJdJykhO1xuICAgIHRoaXMudGltZWxpbmVGaWxsRWwgPSB0aW1lbGluZUNhcmQucXVlcnlTZWxlY3RvcignW2RhdGEtZWw9XCJmaWxsXCJdJykhO1xuICAgIHRoaXMucGF1c2VCdG4gPSB0aW1lbGluZUNhcmQucXVlcnlTZWxlY3RvcignW2RhdGEtZWw9XCJwYXVzZVwiXScpITtcbiAgICB0aGlzLnNwZWVkQnRuID0gdGltZWxpbmVDYXJkLnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWVsPVwic3BlZWRcIl0nKSE7XG4gICAgdGhpcy5tdXRlQnRuID0gdGltZWxpbmVDYXJkLnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWVsPVwibXV0ZVwiXScpITtcblxuICAgIHRoaXMucGF1c2VCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlUGF1c2UoKSk7XG4gICAgdGhpcy5zcGVlZEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVTcGVlZCgpKTtcbiAgICB0aGlzLm11dGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlTXV0ZSgpKTtcblxuICAgIC8vIFRhY3RpbGUgU1ZHIERpYWxzIFBhbmVsXG4gICAgY29uc3QgZGlhbHNQYW5lbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGRpYWxzUGFuZWwuY2xhc3NOYW1lID0gJ2RpYWxzLXBhbmVsIGludGVyYWN0aXZlJztcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBESUFMX0NPTkZJR1MpIHtcbiAgICAgIGNvbnN0IGl0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGl0ZW0uY2xhc3NOYW1lID0gJ2RpYWwtaXRlbSc7XG4gICAgICAvLyBTZW1pY2lyY2xlIHBhdGggZnJvbSAoNywgMzYpIHRvICg2NywgMzYpIHdpdGggcmFkaXVzIDMwID0+IGxlbmd0aCA9IHBpICogMzAgPSA5NC4yNVxuICAgICAgaXRlbS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxzdmcgY2xhc3M9XCJkaWFsLXN2Z1wiIHZpZXdCb3g9XCIwIDAgNzQgNDRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj5cbiAgICAgICAgICA8cGF0aCBkPVwiTSA3IDM2IEEgMzAgMzAgMCAwIDEgNjcgMzZcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cInJnYmEoMjQ3LDIzOCwyMTksMC4xNilcIiBzdHJva2Utd2lkdGg9XCI2LjVcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuICAgICAgICAgIDxwYXRoIGRhdGEtZWw9XCJhcmNcIiBkPVwiTSA3IDM2IEEgMzAgMzAgMCAwIDEgNjcgMzZcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiR7Y2ZnLmNvbG9yfVwiIHN0cm9rZS13aWR0aD1cIjYuNVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtZGFzaGFycmF5PVwiOTQuMjVcIiBzdHJva2UtZGFzaG9mZnNldD1cIjQ3XCIvPlxuICAgICAgICAgIDxnIGRhdGEtZWw9XCJuZWVkbGVcIiB0cmFuc2Zvcm09XCJyb3RhdGUoMCwgMzcsIDM2KVwiPlxuICAgICAgICAgICAgPGxpbmUgeDE9XCIzN1wiIHkxPVwiMzZcIiB4Mj1cIjM3XCIgeTI9XCIxMVwiIHN0cm9rZT1cIiNmN2VlZGJcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbiAgICAgICAgICAgIDxjaXJjbGUgY3g9XCIzN1wiIGN5PVwiMzZcIiByPVwiMy41XCIgZmlsbD1cIiNmMmM0NWFcIiBzdHJva2U9XCIjMTUxYzMzXCIgc3Ryb2tlLXdpZHRoPVwiMVwiLz5cbiAgICAgICAgICA8L2c+XG4gICAgICAgIDwvc3ZnPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGlhbC12YWx1ZVwiIGRhdGEtZWw9XCJ2YWxcIj42MCU8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRpYWwtbGFiZWxcIj4ke2NmZy5sYWJlbH08L2Rpdj5cbiAgICAgIGA7XG4gICAgICBkaWFsc1BhbmVsLmFwcGVuZENoaWxkKGl0ZW0pO1xuICAgICAgdGhpcy5kaWFscy5zZXQoY2ZnLmtleSwge1xuICAgICAgICByb290OiBpdGVtLFxuICAgICAgICBhcmM6IGl0ZW0ucXVlcnlTZWxlY3RvcignW2RhdGEtZWw9XCJhcmNcIl0nKSEsXG4gICAgICAgIG5lZWRsZTogaXRlbS5xdWVyeVNlbGVjdG9yKCdbZGF0YS1lbD1cIm5lZWRsZVwiXScpISxcbiAgICAgICAgdmFsOiBpdGVtLnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWVsPVwidmFsXCJdJykhLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5odWRUb3AuYXBwZW5kQ2hpbGQodGltZWxpbmVDYXJkKTtcbiAgICB0aGlzLmh1ZFRvcC5hcHBlbmRDaGlsZChkaWFsc1BhbmVsKTtcblxuICAgIC8vIDIuIE1JRERMRSBMQVlFUiAoQ29uc3RpdHV0aW9uYWwgUGlsbGFycyBSYWlsICsgRGlzcGF0Y2ggQmFubmVyKVxuICAgIGNvbnN0IGh1ZE1pZGRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGh1ZE1pZGRsZS5jbGFzc05hbWUgPSAnaHVkLW1pZGRsZSc7XG5cbiAgICB0aGlzLnBpbGxhcnNSYWlsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYXNpZGUnKTtcbiAgICB0aGlzLnBpbGxhcnNSYWlsLmNsYXNzTmFtZSA9ICdwaWxsYXJzLXJhaWwgaGlkZGVuJztcbiAgICB0aGlzLnBpbGxhcnNSYWlsLmlubmVySFRNTCA9IGA8ZGl2IGNsYXNzPVwicGlsbGFycy10aXRsZVwiPkNvbnN0aXR1dGlvbmFsIFBpbGxhcnM8L2Rpdj5gO1xuICAgIGNvbnN0IHBMaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgcExpc3QuY2xhc3NOYW1lID0gJ3BpbGxhci1saXN0JztcbiAgICBmb3IgKGNvbnN0IHBJZCBvZiBBTExfUElMTEFSUykge1xuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gJ3BpbGxhci1yb3cnO1xuICAgICAgcm93LmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cInBpbGxhci1kb3RcIj48L3NwYW4+PHNwYW4+JHtQSUxMQVJfTEFCRUxTW3BJZF19PC9zcGFuPmA7XG4gICAgICBwTGlzdC5hcHBlbmRDaGlsZChyb3cpO1xuICAgICAgdGhpcy5waWxsYXJSb3dzLnNldChwSWQsIHJvdyk7XG4gICAgfVxuICAgIHRoaXMucGlsbGFyc1JhaWwuYXBwZW5kQ2hpbGQocExpc3QpO1xuXG4gICAgdGhpcy5iYW5uZXJFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRoaXMuYmFubmVyRWwuY2xhc3NOYW1lID0gJ2Rpc3BhdGNoLWJhbm5lcic7XG5cbiAgICBodWRNaWRkbGUuYXBwZW5kQ2hpbGQodGhpcy5waWxsYXJzUmFpbCk7XG4gICAgaHVkTWlkZGxlLmFwcGVuZENoaWxkKHRoaXMuYmFubmVyRWwpO1xuXG4gICAgLy8gMy4gQk9UVE9NIE1FRElBVE9SIEFDVElPTiBET0NLXG4gICAgdGhpcy5odWRCb3R0b20gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdmb290ZXInKTtcbiAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc05hbWUgPSAnaHVkLWJvdHRvbSBoaWRkZW4nO1xuXG4gICAgdGhpcy5jb250ZXh0SGludEVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdGhpcy5jb250ZXh0SGludEVsLmNsYXNzTmFtZSA9ICdjb250ZXh0LWhpbnQnO1xuICAgIHRoaXMuY29udGV4dEhpbnRFbC50ZXh0Q29udGVudCA9IHRoaXMuaXNDb2Fyc2VcbiAgICAgID8gJ1RhcCBhIG1lZGlhdG9yIHRvb2wsIHRoZW4gdGFwIGEgcmVnaW9uYWwgaG90c3BvdCdcbiAgICAgIDogJ1NlbGVjdCBhIG1lZGlhdG9yIHRvb2wgKDFcdTIwMTM0KSBhbmQgY2xpY2sgYSByZWdpb25hbCBob3RzcG90JztcblxuICAgIGNvbnN0IGRvY2sgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBkb2NrLmNsYXNzTmFtZSA9ICdhY3Rpb24tZG9jayBpbnRlcmFjdGl2ZSc7XG5cbiAgICBjb25zdCBtYW5kYXRlQm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgbWFuZGF0ZUJveC5jbGFzc05hbWUgPSAnbWFuZGF0ZS1ib3gnO1xuICAgIG1hbmRhdGVCb3guaW5uZXJIVE1MID0gYDxkaXYgY2xhc3M9XCJtYW5kYXRlLXRpdGxlXCI+TWFuZGF0ZTwvZGl2PjxkaXYgY2xhc3M9XCJtYW5kYXRlLXBpcHNcIiBkYXRhLWVsPVwicGlwc1wiPjwvZGl2PjxkaXYgY2xhc3M9XCJtYW5kYXRlLXN1YlwiIGRhdGEtZWw9XCJzdWJcIj4zIC8gNTwvZGl2PmA7XG4gICAgY29uc3QgcGlwc0VsID0gbWFuZGF0ZUJveC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1lbD1cInBpcHNcIl0nKSE7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA1OyBpKyspIHtcbiAgICAgIGNvbnN0IHBpcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIHBpcC5jbGFzc05hbWUgPSAnbWFuZGF0ZS1waXAnO1xuICAgICAgcGlwc0VsLmFwcGVuZENoaWxkKHBpcCk7XG4gICAgICB0aGlzLm1hbmRhdGVQaXBzLnB1c2gocGlwKTtcbiAgICB9XG4gICAgdGhpcy5tYW5kYXRlU3ViRWwgPSBtYW5kYXRlQm94LnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWVsPVwic3ViXCJdJykhO1xuICAgIGRvY2suYXBwZW5kQ2hpbGQobWFuZGF0ZUJveCk7XG5cbiAgICBmb3IgKGNvbnN0IGFjdCBvZiBBQ1RJT05TKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnYWN0aW9uLWJ0bic7XG4gICAgICBidG4udGl0bGUgPSBhY3QuZGVzY3JpcHRpb247XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8aW1nIGNsYXNzPVwiYWN0aW9uLWljb25cIiBzcmM9XCIke2FjdC5pY29uUGF0aH1cIiBhbHQ9XCJcIiAvPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWluZm9cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLW5hbWVcIj4ke2FjdC5uYW1lfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tbWV0YVwiPiR7YWN0LmNvc3R9IFRva2VuJHthY3QuY29zdCA+IDEgPyAncycgOiAnJ30gXHUwMEI3ICR7YWN0LnNob3J0TGFiZWx9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNkXCIgZGF0YS1lbD1cImNkXCI+PC9kaXY+XG4gICAgICBgO1xuICAgICAgY29uc3QgY2RFbCA9IGJ0bi5xdWVyeVNlbGVjdG9yKCdbZGF0YS1lbD1cImNkXCJdJykgYXMgSFRNTEVsZW1lbnQ7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uU2VsZWN0QWN0aW9uKGFjdC5pZCkpO1xuICAgICAgZG9jay5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgdGhpcy5hY3Rpb25CdG5zLnNldChhY3QuaWQsIHsgYnRuLCBjZDogY2RFbCB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmh1ZEJvdHRvbS5hcHBlbmRDaGlsZCh0aGlzLmNvbnRleHRIaW50RWwpO1xuICAgIHRoaXMuaHVkQm90dG9tLmFwcGVuZENoaWxkKGRvY2spO1xuXG4gICAgLy8gNC4gVElUTEUgT1ZFUkxBWVxuICAgIHRoaXMudGl0bGVNb2RhbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc05hbWUgPSAnbW9kYWwtYmFja2Ryb3AnO1xuICAgIHRoaXMudGl0bGVNb2RhbC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtaGVyb1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1oZXJvLXRleHRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1raWNrZXJcIj5Tb3V0aCBBZnJpY2EgXHUwMEI3IDE5OTAgXHUyMDEzIDE5OTQ8L2Rpdj5cbiAgICAgICAgICAgIDxoMSBjbGFzcz1cInRpdGxlLWhlYWRpbmdcIj5EQVdOIE9GIDE5OTQ8L2gxPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWJvZHlcIj5cbiAgICAgICAgICA8cCBjbGFzcz1cInRpdGxlLWRlc2NcIj5cbiAgICAgICAgICAgIEFzIENoaWVmIFRyYW5zaXRpb24gTWVkaWF0b3IsIGd1aWRlIG11bHRpLXBhcnR5IGRlbGVnYXRlcyBmcm9tIHRoZSAxOTkwIG9wZW5pbmcgdGFsa3MgdGhyb3VnaCBDT0RFU0EgbmVnb3RpYXRpb25zIHRvIFNvdXRoIEFmcmljYVx1MjAxOXMgZmlyc3QgaW5jbHVzaXZlIGRlbW9jcmF0aWMgYmFsbG90IGluIEFwcmlsIDE5OTQuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1waWxsYXJzLXByZXZpZXdcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtaW5pLWJyaWVmXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+Q29uc3RpdHV0aW9uYWwgQWNjb3Jkczwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5Ccm9rZXIgdGhlIEJpbGwgb2YgUmlnaHRzLCBQcm9wb3J0aW9uYWwgUmVwcmVzZW50YXRpb24gJmFtcDsgQ29uc3RpdHV0aW9uYWwgQ291cnQuPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWluaS1icmllZlwiPlxuICAgICAgICAgICAgICA8c3Ryb25nPkRlZnVzZSBGbGFzaHBvaW50czwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5EZXBsb3kgUGVhY2UgQ29tbWl0dGVlcywgQnJvYWRjYXN0cywgRWxkZXJzICZhbXA7IEludGVybmF0aW9uYWwgT2JzZXJ2ZXJzLjwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1pbmktYnJpZWZcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5TYWZlZ3VhcmQgdGhlIEJhbGxvdDwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5LZWVwIE5hdGlvbmFsIFVuaXR5IGFuZCBQZWFjZSAmYW1wOyBTdGFiaWxpdHkgYWJvdmUgemVybyB1bnRpbCBFbGVjdGlvbiBEYXkuPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImN0YS1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY3RhLW5vdGVcIj4ke3RoaXMuaXNDb2Fyc2UgPyAnVGFwIHRvb2xzICZhbXA7IG1hcCByZWdpb25zIHRvIG1lZGlhdGUuJyA6ICdDbGljayB0b29scyAoMVx1MjAxMzQpICZhbXA7IG1hcCByZWdpb25zIHRvIG1lZGlhdGUuJ308L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicHJpbWFyeS1idG5cIiBkYXRhLWVsPVwic3RhcnRcIiBkaXNhYmxlZD5Mb2FkaW5nIE1hcFx1MjAyNjwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5zdGFydEJ0biA9IHRoaXMudGl0bGVNb2RhbC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1lbD1cInN0YXJ0XCJdJykhO1xuICAgIHRoaXMuc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uU3RhcnQoKSk7XG5cbiAgICAvLyA1LiBESUxFTU1BIE1PREFMXG4gICAgdGhpcy5kaWxlbW1hTW9kYWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aGlzLmRpbGVtbWFNb2RhbC5jbGFzc05hbWUgPSAnbW9kYWwtYmFja2Ryb3AgaGlkZGVuJztcblxuICAgIC8vIDYuIEVORCBNT0RBTCAoVklDVE9SWSAvIERFRkVBVClcbiAgICB0aGlzLmVuZE1vZGFsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc05hbWUgPSAnbW9kYWwtYmFja2Ryb3AgaGlkZGVuJztcblxuICAgIHRoaXMucm9vdC5hcHBlbmRDaGlsZCh0aGlzLmh1ZFRvcCk7XG4gICAgdGhpcy5yb290LmFwcGVuZENoaWxkKGh1ZE1pZGRsZSk7XG4gICAgdGhpcy5yb290LmFwcGVuZENoaWxkKHRoaXMuaHVkQm90dG9tKTtcbiAgICB0aGlzLnJvb3QuYXBwZW5kQ2hpbGQodGhpcy50aXRsZU1vZGFsKTtcbiAgICB0aGlzLnJvb3QuYXBwZW5kQ2hpbGQodGhpcy5kaWxlbW1hTW9kYWwpO1xuICAgIHRoaXMucm9vdC5hcHBlbmRDaGlsZCh0aGlzLmVuZE1vZGFsKTtcbiAgfVxuXG4gIHNldFJlYWR5KHJlYWR5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEJ0bi5kaXNhYmxlZCA9ICFyZWFkeTtcbiAgICB0aGlzLnN0YXJ0QnRuLnRleHRDb250ZW50ID0gcmVhZHkgPyAnQkVHSU4gVFJBTlNJVElPTicgOiAnTG9hZGluZyBNYXBcdTIwMjYnO1xuICB9XG5cbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNVVRFJyA6ICdTRlgnO1xuICAgIHRoaXMubXV0ZUJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG4gIH1cblxuICB1cGRhdGUoXG4gICAgc25hcDogU2ltU3RhdGVTbmFwc2hvdCxcbiAgICBzZWxlY3RlZEFjdGlvbjogQWN0aW9uVHlwZSB8IG51bGwsXG4gICAgZm9jdXNlZFJlZ2lvbjogUmVnaW9uSWQgfCBudWxsLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBzaG93SHVkID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJyB8fCBzbmFwLnNjcmVlbiA9PT0gJ2RpbGVtbWEnO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzaG93SHVkKTtcbiAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc2hvd0h1ZCk7XG4gICAgdGhpcy5waWxsYXJzUmFpbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc2hvd0h1ZCk7XG5cbiAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICd0aXRsZScpO1xuXG4gICAgLy8gVGltZWxpbmUgJiBjb250cm9sc1xuICAgIHRoaXMuZGF0ZUVsLnRleHRDb250ZW50ID0gc25hcC5kYXRlVGV4dDtcbiAgICB0aGlzLnBoYXNlRWwudGV4dENvbnRlbnQgPSBzbmFwLnBoYXNlLmxhYmVsO1xuICAgIHRoaXMudGltZWxpbmVGaWxsRWwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsIChzbmFwLm1vbnRoIC8gVE9UQUxfTU9OVEhTKSAqIDEwMCl9JWA7XG4gICAgdGhpcy5wYXVzZUJ0bi50ZXh0Q29udGVudCA9IHNuYXAucGF1c2VkID8gJ1x1MjVCNicgOiAnSUknO1xuICAgIHRoaXMucGF1c2VCdG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wYXVzZWQpO1xuICAgIHRoaXMuc3BlZWRCdG4udGV4dENvbnRlbnQgPSBgJHtzbmFwLnNwZWVkfXhgO1xuICAgIHRoaXMuc3BlZWRCdG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5zcGVlZCA9PT0gMik7XG5cbiAgICAvLyBVcGRhdGUgVGFjdGlsZSBTVkcgRGlhbHNcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBESUFMX0NPTkZJR1MpIHtcbiAgICAgIGNvbnN0IGRpYWwgPSB0aGlzLmRpYWxzLmdldChjZmcua2V5KTtcbiAgICAgIGlmICghZGlhbCkgY29udGludWU7XG4gICAgICBjb25zdCB2YWwgPSBNYXRoLnJvdW5kKHNuYXAubWV0cmljc1tjZmcua2V5XSk7XG4gICAgICBkaWFsLnZhbC50ZXh0Q29udGVudCA9IGAke3ZhbH0lYDtcbiAgICAgIGNvbnN0IGFyY0xlbiA9IDk0LjI1O1xuICAgICAgZGlhbC5hcmMuc2V0QXR0cmlidXRlKCdzdHJva2UtZGFzaG9mZnNldCcsIGAke2FyY0xlbiAqICgxIC0gdmFsIC8gMTAwKX1gKTtcbiAgICAgIGNvbnN0IGRlZyA9IC05MCArICh2YWwgLyAxMDApICogMTgwO1xuICAgICAgZGlhbC5uZWVkbGUuc2V0QXR0cmlidXRlKCd0cmFuc2Zvcm0nLCBgcm90YXRlKCR7ZGVnLnRvRml4ZWQoMSl9LCAzNywgMzYpYCk7XG4gICAgICBjb25zdCBpc0RhbmdlciA9IChjZmcua2V5ID09PSAndW5pdHknIHx8IGNmZy5rZXkgPT09ICdzdGFiaWxpdHknKSAmJiB2YWwgPD0gMjg7XG4gICAgICBkaWFsLnJvb3QuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgaXNEYW5nZXIpO1xuICAgIH1cblxuICAgIC8vIENvbnN0aXR1dGlvbmFsIFBpbGxhcnNcbiAgICBmb3IgKGNvbnN0IHBJZCBvZiBBTExfUElMTEFSUykge1xuICAgICAgY29uc3Qgcm93ID0gdGhpcy5waWxsYXJSb3dzLmdldChwSWQpO1xuICAgICAgaWYgKHJvdykge1xuICAgICAgICByb3cuY2xhc3NMaXN0LnRvZ2dsZSgnc2VjdXJlZCcsIHNuYXAuc2VjdXJlZFBpbGxhcnMuaW5jbHVkZXMocElkKSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTWFuZGF0ZSB0b2tlbnNcbiAgICB0aGlzLm1hbmRhdGVQaXBzLmZvckVhY2goKHBpcCwgaSkgPT4ge1xuICAgICAgcGlwLmNsYXNzTGlzdC50b2dnbGUoJ2ZpbGxlZCcsIGkgPCBzbmFwLnRva2Vucyk7XG4gICAgfSk7XG4gICAgdGhpcy5tYW5kYXRlU3ViRWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLnRva2Vuc30gLyAke3NuYXAubWF4VG9rZW5zfWA7XG5cbiAgICAvLyBBY3Rpb24gYnV0dG9uc1xuICAgIGZvciAoY29uc3QgYWN0IG9mIEFDVElPTlMpIHtcbiAgICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5hY3Rpb25CdG5zLmdldChhY3QuaWQpO1xuICAgICAgaWYgKCFlbnRyeSkgY29udGludWU7XG4gICAgICBjb25zdCBjZCA9IHNuYXAuY29vbGRvd25zW2FjdC5pZF07XG4gICAgICBjb25zdCBjYW5BZmZvcmQgPSBzbmFwLnRva2VucyA+PSBhY3QuY29zdCAmJiBjZCA8PSAwICYmIHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgICBlbnRyeS5idG4uZGlzYWJsZWQgPSAhY2FuQWZmb3JkO1xuICAgICAgZW50cnkuYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgc2VsZWN0ZWRBY3Rpb24gPT09IGFjdC5pZCk7XG4gICAgICBpZiAoY2QgPiAwKSB7XG4gICAgICAgIGVudHJ5LmNkLnRleHRDb250ZW50ID0gYCR7TWF0aC5jZWlsKGNkKX1zYDtcbiAgICAgICAgZW50cnkuY2QuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBlbnRyeS5jZC5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDb250ZXh0IGhpbnRcbiAgICBpZiAoc2VsZWN0ZWRBY3Rpb24pIHtcbiAgICAgIGNvbnN0IGFjdE5hbWUgPSBBQ1RJT05TLmZpbmQoKGEpID0+IGEuaWQgPT09IHNlbGVjdGVkQWN0aW9uKT8ubmFtZSA/PyAnJztcbiAgICAgIHRoaXMuY29udGV4dEhpbnRFbC50ZXh0Q29udGVudCA9IGAke2FjdE5hbWV9IHJlYWR5IFx1MjAxNCAke3RoaXMuaXNDb2Fyc2UgPyAndGFwJyA6ICdjbGljayd9IGFueSByZWdpb25hbCBub2RlIHRvIGRlcGxveWA7XG4gICAgfSBlbHNlIGlmIChmb2N1c2VkUmVnaW9uKSB7XG4gICAgICBjb25zdCByZWdOYW1lID0gUkVHSU9OUy5maW5kKChyKSA9PiByLmlkID09PSBmb2N1c2VkUmVnaW9uKT8ubmFtZSA/PyAnJztcbiAgICAgIHRoaXMuY29udGV4dEhpbnRFbC50ZXh0Q29udGVudCA9IGAke3JlZ05hbWV9IHNlbGVjdGVkIFx1MjAxNCBjaG9vc2UgYSBtZWRpYXRvciB0b29sIGJlbG93IHRvIGRlcGxveWA7XG4gICAgfSBlbHNlIGlmIChzbmFwLmZsYXNocG9pbnRzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuY29udGV4dEhpbnRFbC50ZXh0Q29udGVudCA9IGAke3NuYXAuZmxhc2hwb2ludHMubGVuZ3RofSBhY3RpdmUgZmxhc2hwb2ludCR7c25hcC5mbGFzaHBvaW50cy5sZW5ndGggPiAxID8gJ3MnIDogJyd9IFx1MjAxNCAke3RoaXMuaXNDb2Fyc2UgPyAndGFwJyA6ICdzZWxlY3QnfSBhIHRvb2wgb3IgaG90c3BvdGA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29udGV4dEhpbnRFbC50ZXh0Q29udGVudCA9ICdSZWdpb25zIGNhbG0gXHUyMDE0IEVsZWN0aW9uIFJlYWRpbmVzcyByaXNpbmcgc3RlYWRpbHkgdG93YXJkIEFwcmlsIDE5OTQnO1xuICAgIH1cblxuICAgIC8vIERpc3BhdGNoIGJhbm5lclxuICAgIGlmIChzbmFwLmxhc3RCYW5uZXIgJiYgc25hcC5sYXN0QmFubmVyLmlkICE9PSB0aGlzLmxhc3RCYW5uZXJJZCkge1xuICAgICAgdGhpcy5sYXN0QmFubmVySWQgPSBzbmFwLmxhc3RCYW5uZXIuaWQ7XG4gICAgICB0aGlzLmJhbm5lckVsLnRleHRDb250ZW50ID0gc25hcC5sYXN0QmFubmVyLnRleHQ7XG4gICAgICB0aGlzLmJhbm5lckVsLmNsYXNzTGlzdC50b2dnbGUoJ2FsZXJ0Jywgc25hcC5sYXN0QmFubmVyLmlzQWxlcnQpO1xuICAgICAgdGhpcy5iYW5uZXJFbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgICBpZiAodGhpcy5iYW5uZXJUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmJhbm5lclRpbWVyKTtcbiAgICAgIHRoaXMuYmFubmVyVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHRoaXMuYmFubmVyRWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgfSwgNDUwMCk7XG4gICAgfVxuXG4gICAgLy8gRGlsZW1tYSBtb2RhbFxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2RpbGVtbWEnICYmIHNuYXAuYWN0aXZlRGlsZW1tYSkge1xuICAgICAgaWYgKHRoaXMucmVuZGVyZWREaWxlbW1hSWQgIT09IHNuYXAuYWN0aXZlRGlsZW1tYS5pZCkge1xuICAgICAgICB0aGlzLnJlbmRlcmVkRGlsZW1tYUlkID0gc25hcC5hY3RpdmVEaWxlbW1hLmlkO1xuICAgICAgICB0aGlzLnJlbmRlckRpbGVtbWEoc25hcC5hY3RpdmVEaWxlbW1hKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZGlsZW1tYU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlbmRlcmVkRGlsZW1tYUlkID0gbnVsbDtcbiAgICAgIHRoaXMuZGlsZW1tYU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIFZpY3RvcnkgLyBEZWZlYXQgbW9kYWxcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgaWYgKHRoaXMucmVuZGVyZWRFbmRTY3JlZW4gIT09IHNuYXAuc2NyZWVuKSB7XG4gICAgICAgIHRoaXMucmVuZGVyZWRFbmRTY3JlZW4gPSBzbmFwLnNjcmVlbjtcbiAgICAgICAgdGhpcy5yZW5kZXJFbmRTY3JlZW4oc25hcCk7XG4gICAgICB9XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlbmRlcmVkRW5kU2NyZWVuID0gbnVsbDtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEaWxlbW1hKGRpbGVtbWE6IERpbGVtbWEpOiB2b2lkIHtcbiAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY2FyZC5jbGFzc05hbWUgPSAnZGlsZW1tYS1jYXJkJztcbiAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJkaWxlbW1hLWhlYWRlclwiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImRpbGVtbWEtdGFnXCI+JHtkaWxlbW1hLnBoYXNlTGFiZWx9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImRpbGVtbWEtZGF0ZVwiPiR7ZGlsZW1tYS5kYXRlTGFiZWx9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJkaWxlbW1hLXRpdGxlXCI+JHtkaWxlbW1hLnRpdGxlfTwvaDI+XG4gICAgICA8YmxvY2txdW90ZSBjbGFzcz1cImRlbGVnYXRlLXF1b3RlXCI+XG4gICAgICAgICR7ZGlsZW1tYS5xdW90ZX1cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJkZWxlZ2F0ZS1zcGVha2VyXCI+XHUyMDE0ICR7ZGlsZW1tYS5zcGVha2VyfTwvc3Bhbj5cbiAgICAgIDwvYmxvY2txdW90ZT5cbiAgICAgIDxwIGNsYXNzPVwiZGlsZW1tYS1jb250ZXh0XCI+JHtkaWxlbW1hLmNvbnRleHR9PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cImNob2ljZXMtbGlzdFwiIGRhdGEtZWw9XCJjaG9pY2VzXCI+PC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IGxpc3QgPSBjYXJkLnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWVsPVwiY2hvaWNlc1wiXScpITtcbiAgICBkaWxlbW1hLmNob2ljZXMuZm9yRWFjaCgoY2hvaWNlOiBEaWxlbW1hQ2hvaWNlLCBpZHg6IG51bWJlcikgPT4ge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2Nob2ljZS1idG4nO1xuICAgICAgY29uc3QgY2hpcHMgPSB0aGlzLmZvcm1hdEVmZmVjdENoaXBzKGNob2ljZSk7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+JHtjaG9pY2UudGl0bGV9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZGVzY1wiPiR7Y2hvaWNlLmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLWVmZmVjdHNcIj4ke2NoaXBzfTwvZGl2PlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25SZXNvbHZlRGlsZW1tYShpZHgpKTtcbiAgICAgIGxpc3QuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZGlsZW1tYU1vZGFsLmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMuZGlsZW1tYU1vZGFsLmFwcGVuZENoaWxkKGNhcmQpO1xuICB9XG5cbiAgcHJpdmF0ZSBmb3JtYXRFZmZlY3RDaGlwcyhjaG9pY2U6IERpbGVtbWFDaG9pY2UpOiBzdHJpbmcge1xuICAgIGNvbnN0IGUgPSBjaG9pY2UuZWZmZWN0cztcbiAgICBjb25zdCBwYXJ0czogc3RyaW5nW10gPSBbXTtcbiAgICBjb25zdCBwdXNoRGVsdGEgPSAodmFsOiBudW1iZXIgfCB1bmRlZmluZWQsIGxhYmVsOiBzdHJpbmcpID0+IHtcbiAgICAgIGlmICghdmFsKSByZXR1cm47XG4gICAgICBjb25zdCBjbHMgPSB2YWwgPiAwID8gJ3BvcycgOiAnbmVnJztcbiAgICAgIGNvbnN0IHNpZ24gPSB2YWwgPiAwID8gJysnIDogJyc7XG4gICAgICBwYXJ0cy5wdXNoKGA8c3BhbiBjbGFzcz1cImVmZmVjdC1jaGlwICR7Y2xzfVwiPiR7c2lnbn0ke3ZhbH0gJHtsYWJlbH08L3NwYW4+YCk7XG4gICAgfTtcbiAgICBwdXNoRGVsdGEoZS51bml0eSwgJ1VuaXR5Jyk7XG4gICAgcHVzaERlbHRhKGUudHJ1c3QsICdUcnVzdCcpO1xuICAgIHB1c2hEZWx0YShlLnN0YWJpbGl0eSwgJ1N0YWJpbGl0eScpO1xuICAgIHB1c2hEZWx0YShlLnJlYWRpbmVzcywgJ0JhbGxvdCcpO1xuICAgIGlmIChlLnRva2VucykgcGFydHMucHVzaChgPHNwYW4gY2xhc3M9XCJlZmZlY3QtY2hpcCBwb3NcIj4rJHtlLnRva2Vuc30gTWFuZGF0ZTwvc3Bhbj5gKTtcbiAgICBpZiAoZS5jb29sQWxsRmxhc2hwb2ludHMpIHBhcnRzLnB1c2goYDxzcGFuIGNsYXNzPVwiZWZmZWN0LWNoaXAgcG9zXCI+Q29vbHMgSG90c3BvdHM8L3NwYW4+YCk7XG4gICAgaWYgKGUuc3Bhd25TdHJpa2UpIHBhcnRzLnB1c2goYDxzcGFuIGNsYXNzPVwiZWZmZWN0LWNoaXAgbmVnXCI+VHJpZ2dlcnMgU3RyaWtlPC9zcGFuPmApO1xuICAgIGlmIChlLnBpbGxhcikge1xuICAgICAgcGFydHMucHVzaChgPHNwYW4gY2xhc3M9XCJlZmZlY3QtY2hpcCBwaWxsYXJcIj5QaWxsYXI6ICR7UElMTEFSX0xBQkVMU1tlLnBpbGxhcl19PC9zcGFuPmApO1xuICAgIH1cbiAgICByZXR1cm4gcGFydHMuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZFNjcmVlbihzbmFwOiBTaW1TdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgaXNWaWN0b3J5ID0gc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JztcbiAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY2FyZC5jbGFzc05hbWUgPSBgZW5kLWNhcmQke2lzVmljdG9yeSA/ICcnIDogJyBkZWZlYXQnfWA7XG5cbiAgICBjb25zdCBraWNrZXIgPSBpc1ZpY3RvcnkgPyAnQXByaWwgMjcsIDE5OTQgXHUwMEI3IEhpc3RvcmljIERlbW9jcmF0aWMgQmFsbG90JyA6IGAke3NuYXAuZGF0ZVRleHR9IFx1MDBCNyBUcmFuc2l0aW9uIFN0YWxsZWRgO1xuICAgIGNvbnN0IGhlYWRpbmcgPSBpc1ZpY3RvcnkgPyAnQSBQZWFjZWZ1bCBEZW1vY3JhdGljIERhd24nIDogJ05lZ290aWF0aW9ucyBTdXNwZW5kZWQnO1xuICAgIGNvbnN0IHN1bW1hcnkgPSBpc1ZpY3RvcnlcbiAgICAgID8gJ0Fjcm9zcyBzdW5saXQgaGlsbHMgYW5kIGNpdHkgc3F1YXJlcywgbWlsbGlvbnMgc3RhbmQgdG9nZXRoZXIgaW4gcGVhY2VmdWwgYmFsbG90IHF1ZXVlcy4gWW91ciBzdGVhZHkgbWVkaWF0aW9uIHNhZmVndWFyZGVkIGluY2x1c2l2ZSBjb25zdGl0dXRpb25hbCBpbnN0aXR1dGlvbnMgYW5kIGNhcnJpZWQgU291dGggQWZyaWNhIHRvIGRlbW9jcmFjeS4nXG4gICAgICA6IHNuYXAuZGVmZWF0UmVhc29uID8/ICdSZWdpb25hbCBpbnN0YWJpbGl0eSBvciBmcmFjdHVyZWQgY29uc2Vuc3VzIHN0YWxsZWQgdGhlIGRlbW9jcmF0aWMgdHJhbnNpdGlvbiBiZWZvcmUgRWxlY3Rpb24gRGF5Lic7XG5cbiAgICBjb25zdCBwaWxsYXJCYWRnZXMgPVxuICAgICAgc25hcC5zZWN1cmVkUGlsbGFycy5sZW5ndGggPiAwXG4gICAgICAgID8gc25hcC5zZWN1cmVkUGlsbGFyc1xuICAgICAgICAgICAgLm1hcCgocCkgPT4gYDxzcGFuIGNsYXNzPVwiZW5kLXBpbGxhci1iYWRnZVwiPlx1MjcxMyAke1BJTExBUl9MQUJFTFNbcF19PC9zcGFuPmApXG4gICAgICAgICAgICAuam9pbignJylcbiAgICAgICAgOiBgPHNwYW4gY2xhc3M9XCJlbmQtcGlsbGFyLWJhZGdlXCI+Tm8gQ29uc3RpdHV0aW9uYWwgUGlsbGFycyBGaW5hbGl6ZWQgWWV0PC9zcGFuPmA7XG5cbiAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtYmFubmVyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtYmFubmVyLXRleHRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUta2lja2VyXCI+JHtraWNrZXJ9PC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwidGl0bGUtaGVhZGluZ1wiIHN0eWxlPVwiZm9udC1zaXplOiBjbGFtcCgyNHB4LCA0dncsIDM0cHgpO1wiPiR7aGVhZGluZ308L2gyPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1ib2R5XCI+XG4gICAgICAgIDxwIGNsYXNzPVwidGl0bGUtZGVzY1wiPiR7c3VtbWFyeX08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdHMtZ3JpZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0LXZhbFwiPiR7TWF0aC5yb3VuZChzbmFwLm1ldHJpY3MudW5pdHkpfSU8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1sYmxcIj5Vbml0eTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0LXZhbFwiPiR7TWF0aC5yb3VuZChzbmFwLm1ldHJpY3MudHJ1c3QpfSU8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1sYmxcIj5UcnVzdDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0LXZhbFwiPiR7TWF0aC5yb3VuZChzbmFwLm1ldHJpY3Muc3RhYmlsaXR5KX0lPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXQtbGJsXCI+U3RhYmlsaXR5PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXQtdmFsXCI+JHtzbmFwLnNjb3JlfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0LWxibFwiPlNjb3JlPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXJzLXRpdGxlXCIgc3R5bGU9XCJtYXJnaW4tYm90dG9tOiA2cHg7XCI+Q29uc3RpdHV0aW9uYWwgUGlsbGFycyBTZWN1cmVkICgke3NuYXAuc2VjdXJlZFBpbGxhcnMubGVuZ3RofSAvIDUpPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVuZC1waWxsYXJzXCI+JHtwaWxsYXJCYWRnZXN9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY3RhLXJvd1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY3RhLW5vdGVcIj5GbGFzaHBvaW50cyBNZWRpYXRlZDogJHtzbmFwLnJlc29sdmVkRmxhc2hwb2ludHN9IFx1MDBCNyBBY2NvcmRzIFNpZ25lZDogJHtzbmFwLmRpbGVtbWFzUmVzb2x2ZWR9PC9zcGFuPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJwcmltYXJ5LWJ0blwiIGRhdGEtZWw9XCJyZXRyeVwiPiR7aXNWaWN0b3J5ID8gJ1BMQVkgQUdBSU4nIDogJ1JFVFJZIFRSQU5TSVRJT04nfTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjYXJkLnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWVsPVwicmV0cnlcIl0nKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uUmVzdGFydCgpKTtcbiAgICB0aGlzLmVuZE1vZGFsLmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMuZW5kTW9kYWwuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFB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LGVBQUFDLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxPQUFPLENBQUMsUUFBUTtBQUFBLElBQ2xCLENBQUM7QUFHRCxTQUFLLE9BQU8sS0FBSyxTQUFTLE1BQU07QUFDOUIsWUFBTSxTQUFTLEtBQUs7QUFDcEIsVUFBSSxRQUFRO0FBQ1YsZUFBTyxpQkFBaUIsb0JBQW9CLENBQUMsT0FBTztBQUNsRCxhQUFHLGVBQWU7QUFDbEIsY0FBSSxVQUFVLElBQUk7QUFBQSxRQUNwQixDQUFDO0FBQ0QsZUFBTyxpQkFBaUIsd0JBQXdCLE1BQU07QUFDcEQsY0FBSSxVQUFVLEtBQUs7QUFBQSxRQUNyQixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0YsQ0FBQztBQUFBLEVBQ0g7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
