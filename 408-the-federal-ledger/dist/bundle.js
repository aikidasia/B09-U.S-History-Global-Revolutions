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

  // ../tmp/pf-build-phaser-shim-lBfcgU/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-lBfcgU/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/chapters.ts
  var CHAPTERS = [
    {
      id: 1,
      roman: "I",
      year: 1790,
      title: "Federal Assumption of War Debts",
      brief: "Revolutionary War bonds trade at steep discounts and foreign banks refuse loans. Set bond interest and federal state-debt assumption to restore sovereign credit without draining the vault."
    },
    {
      id: 2,
      roman: "II",
      year: 1790,
      title: "The Capital-City Compromise",
      brief: "Southern agrarian leaders\u2014whose states already paid most war debts\u2014are blocking federal assumption in Congress. Negotiate a grand bargain to secure passage."
    },
    {
      id: 3,
      roman: "III",
      year: 1791,
      title: "Chartering the National Bank",
      brief: "A central bank can hold federal deposits, issue stable paper currency, and expand credit. Choose your constitutional argument and public subscription capital."
    },
    {
      id: 4,
      roman: "IV",
      year: 1792,
      title: "Revenue Tariffs & Excise Taxes",
      brief: "Servicing assumed bonds requires dependable annual revenue. Balance Atlantic customs tariffs against a domestic whiskey excise without igniting western frontier unrest."
    },
    {
      id: 5,
      roman: "V",
      year: 1794,
      title: "The Whiskey Rebellion Crisis",
      brief: "Armed resistance has erupted across western Pennsylvania counties! Simultaneously combine fiscal rate relief, state militia deployment, and grain-transport subsidies to preserve the Union."
    }
  ];
  function createInitialMetrics() {
    return {
      creditRating: 28,
      silverReserves: 12,
      agrarianSupport: 55,
      frontierStability: 74
    };
  }
  function createDefaultPolicy() {
    return {
      bondInterestRate: 5,
      assumptionRatio: 70,
      redemptionMode: "par",
      capitalDeal: "potomac",
      tempSeatClause: true,
      constructionMode: "balanced",
      bankCapital: 6,
      customsTariff: 13,
      whiskeyExcise: 12,
      revenueCutters: false,
      exciseRelief: 30,
      militiaPosture: "defensive_guard",
      grainSubsidy: 2
    };
  }
  function getCreditTier(credit) {
    if (credit >= 85) return "AAA International";
    if (credit >= 70) return "AA Sovereign";
    if (credit >= 52) return "Stable Credit";
    if (credit >= 34) return "Fragile Credit";
    return "Ruined Credit";
  }
  function clampMetrics(m) {
    return {
      creditRating: Math.round(Math.max(0, Math.min(100, m.creditRating))),
      silverReserves: Math.round(Math.max(0, Math.min(30, m.silverReserves)) * 10) / 10,
      agrarianSupport: Math.round(Math.max(0, Math.min(100, m.agrarianSupport))),
      frontierStability: Math.round(Math.max(0, Math.min(100, m.frontierStability)))
    };
  }
  function evaluateChapter(chapterId, policy, current) {
    let deltas = {
      creditRating: 0,
      silverReserves: 0,
      agrarianSupport: 0,
      frontierStability: 0
    };
    if (chapterId === 1) {
      const rate = policy.bondInterestRate;
      const ratio = policy.assumptionRatio;
      const par = policy.redemptionMode === "par";
      const creditGain = Math.round((rate - 2.5) * 3.2 + ratio / 100 * 14 + (par ? 8 : -5));
      const silverCost = Math.round((rate * 0.42 + ratio / 100 * 2.4 + (par ? 1.1 : 0.2)) * 10) / 10;
      const supportDelta = Math.round(-(ratio / 100) * 16 + (par ? -5 : 7) + (rate <= 5 ? 3 : -2));
      const stabilityDelta = rate >= 7 ? -4 : 0;
      deltas = {
        creditRating: creditGain,
        silverReserves: -silverCost,
        agrarianSupport: supportDelta,
        frontierStability: stabilityDelta
      };
      const honored = par && ratio >= 60;
      return {
        chapterId,
        passed: true,
        headline: honored ? "War Bonds Honored at Full Par" : "Partial Debt Restructuring Enacted",
        narrative: honored ? `Dutch and London financiers praise the Treasury's pledge to honor war bonds at ${rate}% interest with ${ratio}% state-debt assumption. Bond certificates surge in value across Philadelphia and Amsterdam.` : `Your cautious ${ratio}% assumption plan at ${rate}% interest preserves silver bullion, though international lenders remain wary of discounted redemption.`,
        historicalNote: "Historical Note: The 1790 Report on Public Credit argued that honoring Revolutionary War bonds at face value would establish enduring national credit.",
        deltas,
        bondAction: "honor"
      };
    }
    if (chapterId === 2) {
      const deal = policy.capitalDeal;
      const tempClause = policy.tempSeatClause;
      if (deal === "potomac") {
        deltas = {
          creditRating: 11,
          silverReserves: tempClause ? -1.4 : -0.9,
          agrarianSupport: tempClause ? 22 : 16,
          frontierStability: 4
        };
        return {
          chapterId,
          passed: true,
          headline: "The Potomac Residence Act Sealed",
          narrative: "Over a famed dinner-table negotiation, agrarian leaders agree to back federal debt assumption in exchange for placing the permanent national capital along the Potomac River.",
          historicalNote: "Historical Note: The Residence Act of July 1790 secured Southern votes for debt assumption while establishing the future District of Columbia.",
          deltas,
          bondAction: "seal"
        };
      }
      if (deal === "philadelphia_rebate") {
        deltas = {
          creditRating: 8,
          silverReserves: tempClause ? -3.4 : -2.8,
          agrarianSupport: tempClause ? 12 : 8,
          frontierStability: 2
        };
        return {
          chapterId,
          passed: true,
          headline: "Philadelphia Seat & Southern Rebates",
          narrative: "Direct silver rebates pacify Virginia and Maryland delegations enough to clear the assumption bill, though the Treasury vault feels the heavy bullion payout.",
          historicalNote: "Historical Note: States that had already retired their war debts demanded equitable compensation before consenting to federal assumption.",
          deltas,
          bondAction: "seal"
        };
      }
      const narrowPass = current.agrarianSupport >= 35;
      deltas = {
        creditRating: narrowPass ? 6 : -4,
        silverReserves: -0.4,
        agrarianSupport: -18,
        frontierStability: -8
      };
      return {
        chapterId,
        passed: narrowPass,
        headline: narrowPass ? "Partisan Vote Forces Assumption Bill" : "Congressional Deadlock Rattles Markets",
        narrative: narrowPass ? "Northern merchant delegates force the bill through without a capital concession, saving silver but deepening bitter sectional mistrust in Congress." : "Without Southern support, the debt bill stalls in bitter acrimony\u2014spooking foreign bondholders and fracturing congressional unity.",
        historicalNote: "Historical Note: Early regional divisions over debt and representation laid the groundwork for the nation\u2019s first political parties.",
        deltas,
        bondAction: "seal"
      };
    }
    if (chapterId === 3) {
      const mode = policy.constructionMode;
      const cap = policy.bankCapital;
      if (mode === "loose") {
        deltas = {
          creditRating: Math.round(12 + cap * 1.1),
          silverReserves: Math.round((cap * 0.45 - 1.5) * 10) / 10,
          agrarianSupport: -14,
          frontierStability: -3
        };
        return {
          chapterId,
          passed: true,
          headline: "National Bank Chartered via Implied Powers",
          narrative: `Invoking the Necessary and Proper Clause, you secure a 20-year charter for a $${cap}M National Bank. Public subscriptions sell out in hours, sending international credit soaring despite fierce agrarian objections.`,
          historicalNote: "Historical Note: Loose constitutional construction argued that Congress holds implied powers needed to execute enumerated fiscal duties.",
          deltas,
          bondAction: "charter"
        };
      }
      if (mode === "balanced") {
        deltas = {
          creditRating: Math.round(9 + cap * 0.85),
          silverReserves: Math.round((cap * 0.35 - 1.2) * 10) / 10,
          agrarianSupport: -4,
          frontierStability: 2
        };
        return {
          chapterId,
          passed: true,
          headline: "Chartered Bank with Congressional Oversight",
          narrative: `Your balanced $${cap}M bank charter caps federal equity at 20% and institutes regular Treasury audits. Investors gain reliable currency while moderate agrarians accept the compromise.`,
          historicalNote: "Historical Note: The First Bank of the United States operated as a public-private institution holding federal funds and stabilizing banknotes.",
          deltas,
          bondAction: "charter"
        };
      }
      deltas = {
        creditRating: -6,
        silverReserves: Math.round((-0.8 + cap * 0.1) * 10) / 10,
        agrarianSupport: 16,
        frontierStability: 4
      };
      return {
        chapterId,
        passed: true,
        headline: "Strict Construction: State Banks Preserved",
        narrative: "Yielding to strict constitutionalists, you forego a central national bank and deposit customs receipts in state-chartered banks. Agrarian leaders applaud, but fragmented banknotes weaken foreign credit.",
        historicalNote: "Historical Note: Strict constructionists contended that any power not explicitly enumerated in the Constitution belonged to the states.",
        deltas,
        bondAction: "charter"
      };
    }
    if (chapterId === 4) {
      const tariff = policy.customsTariff;
      const excise = policy.whiskeyExcise;
      const cutters = policy.revenueCutters;
      const tariffRev = tariff * 0.24;
      const exciseRev = excise * 0.14;
      const cutterBonus = cutters ? 1.4 : 0;
      const silverGain = Math.round((tariffRev + exciseRev + cutterBonus - 1.6) * 10) / 10;
      const creditGain = Math.round((silverGain >= 2 ? 8 : silverGain >= 0.5 ? 4 : -4) + (tariff >= 10 ? 2 : 0));
      const supportDelta = Math.round(
        (tariff > 16 ? -(tariff - 16) * 1.3 : 2) + (excise > 14 ? -(excise - 14) * 0.6 : 2)
      );
      const excisePain = excise > 10 ? (excise - 10) * 2.1 : 0;
      const stabilityDelta = Math.round(-excisePain - (cutters ? 10 : 0) + (excise <= 8 ? 6 : 0));
      deltas = {
        creditRating: creditGain,
        silverReserves: silverGain,
        agrarianSupport: supportDelta,
        frontierStability: stabilityDelta
      };
      const harshExcise = excise >= 16 || stabilityDelta <= -18;
      return {
        chapterId,
        passed: true,
        headline: harshExcise ? "Tariff & Steep Whiskey Excise Spark Outrage" : "Balanced Revenue Act Replenishes the Vault",
        narrative: harshExcise ? `Customs duties (${tariff}%) and a steep ${excise}\xA2/gal whiskey excise swell silver reserves by ${silverGain >= 0 ? "+" : ""}$${silverGain.toFixed(1)}M, but western grain farmers denounce the tax as ruinous!` : `Your ${tariff}% customs tariff paired with a moderate ${excise}\xA2/gal excise adds ${silverGain >= 0 ? "+" : ""}$${silverGain.toFixed(1)}M to the vault while keeping frontier discontent manageable.`,
        historicalNote: "Historical Note: Because shipping raw grain across the Appalachians was costly, frontier farmers distilled surplus grain into whiskey\u2014making the 1791 excise deeply resented.",
        deltas,
        bondAction: "tariff"
      };
    }
    const relief = policy.exciseRelief;
    const militia = policy.militiaPosture;
    const subsidy = policy.grainSubsidy;
    const severityPenalty = current.frontierStability < 45 ? 12 : current.frontierStability < 60 ? 6 : 0;
    let militiaCredit = 0;
    let militiaSilver = 0;
    let militiaSupport = 0;
    let militiaStability = 0;
    if (militia === "stand_down") {
      militiaCredit = -10;
      militiaSilver = 0;
      militiaSupport = 6;
      militiaStability = -12;
    } else if (militia === "defensive_guard") {
      militiaCredit = 6;
      militiaSilver = -1.6;
      militiaSupport = 0;
      militiaStability = 10;
    } else {
      militiaCredit = 13;
      militiaSilver = -3;
      militiaSupport = subsidy >= 1.5 || relief >= 25 ? -3 : -14;
      militiaStability = subsidy >= 1.5 ? 18 : 6;
    }
    const reliefSilver = -(relief / 60) * 2.2;
    const reliefStability = Math.round(relief / 60 * 18);
    const reliefSupport = Math.round(relief / 60 * 8);
    const subsidySilver = -subsidy;
    const subsidyStability = Math.round(subsidy * 6.5);
    const subsidySupport = Math.round(subsidy * 4);
    const totalSilver = Math.round((militiaSilver + reliefSilver + subsidySilver) * 10) / 10;
    const totalStability = militiaStability + reliefStability + subsidyStability - severityPenalty;
    const totalSupport = militiaSupport + reliefSupport + subsidySupport;
    const totalCredit = militiaCredit + (subsidy >= 1 && relief >= 20 ? 4 : 0);
    deltas = {
      creditRating: totalCredit,
      silverReserves: totalSilver,
      agrarianSupport: totalSupport,
      frontierStability: totalStability
    };
    const balanced = militia !== "stand_down" && (relief >= 20 || subsidy >= 1.5);
    return {
      chapterId,
      passed: balanced,
      headline: balanced ? "Rebellion Quelled Through Resolve & Diplomacy" : militia === "stand_down" ? "Federal Authority Falters on the Frontier" : "Force Restores Order Amid Frontier Resentment",
      narrative: balanced ? `Pairing ${militia === "federal_march" ? "a federalized militia march" : "defensive militia guards"} with ${relief}% excise relief and $${subsidy.toFixed(1)}M in grain-transport subsidies persuades frontier envoys to lay down arms without bloodshed.` : militia === "stand_down" ? "With no militia deployed, tax rebels defy federal courts\u2014shaking European confidence in the young Republic\u2019s ability to enforce its laws." : "Federalized troops disperse the rebels and uphold constitutional law, though harsh terms without grain subsidies leave lingering political wounds.",
      historicalNote: "Historical Note: In 1794, the federal government proved it could enforce congressional laws by mobilizing state militias alongside peace commissioners.",
      deltas,
      bondAction: "crisis"
    };
  }
  function buildEndSummary(metrics, completedAll, lossReason) {
    if (lossReason) {
      return {
        victory: false,
        grade: "F",
        title: "Treasury Collapse",
        tierLabel: getCreditTier(metrics.creditRating),
        subtitle: lossReason,
        lossReason,
        epilogue: "Without stable reserves, congressional backing, and domestic peace, the Republic\u2019s first financial architecture faltered. Review the balance between honoring war bonds, securing regional compromises, and moderating excise taxes before opening a fresh ledger."
      };
    }
    const credit = metrics.creditRating;
    const stab = metrics.frontierStability;
    const supp = metrics.agrarianSupport;
    const silver = metrics.silverReserves;
    if (completedAll && credit >= 85 && stab >= 45 && silver > 0) {
      return {
        victory: true,
        grade: "S",
        title: "Triumph of the Federal Ledger",
        tierLabel: "AAA International Credit",
        subtitle: "U.S. Treasury bonds now trade above par in Amsterdam & London!",
        epilogue: "By 1795, your bold assumption of state war debts, diplomatic Potomac compromise, prudent National Bank charter, and balanced Whiskey Rebellion settlement transformed a bankrupt confederation into a premier sovereign borrower."
      };
    }
    if (completedAll && credit >= 65 && stab >= 35 && silver > 0) {
      const grade = credit >= 76 && supp >= 45 ? "A" : "B";
      return {
        victory: true,
        grade,
        title: "National Credit Restored",
        tierLabel: getCreditTier(credit),
        subtitle: "The Early Republic enters 1795 solvent, united, and respected abroad.",
        epilogue: "Your Treasury program stabilized public finance, established federal revenue, and preserved constitutional order through the 1794 frontier crisis. European capital now flows steadily into American commerce."
      };
    }
    return {
      victory: false,
      grade: "C",
      title: "A Fragile Republic",
      tierLabel: getCreditTier(credit),
      subtitle: "You reached 1795, but national credit or frontier peace remains too weak.",
      epilogue: "Although the Treasury avoided outright default, hesitant debt policy or lingering frontier unrest prevented the United States from achieving strong international credit (65+ Credit & 35+ Frontier Stability required). Try another term to earn AAA standing!"
    };
  }

  // src/scenes/DeskScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var DeskScene = class extends import_phaser.default.Scene {
    bg;
    lampGlow;
    ledger;
    ledgerSeals = [];
    dialContainer;
    dialFace;
    dialNeedle;
    dialScoreText;
    dialTierText;
    coinContainer;
    coinSprites = [];
    coinLabel;
    bondContainers = [];
    bondSeals = [];
    quill;
    stampSeal;
    stampGlow;
    sparkEmitter;
    dustMotes = [];
    currentCredit = 28;
    displayedCredit = 28;
    currentSilver = 12;
    sealsEarned = 0;
    simTime = 0;
    isReady = false;
    callbacks = {};
    resizeHandler;
    constructor() {
      super("DeskScene");
    }
    setCallbacks(cb) {
      this.callbacks = cb;
    }
    init() {
      this.ledgerSeals = [];
      this.coinSprites = [];
      this.bondContainers = [];
      this.bondSeals = [];
      this.dustMotes = [];
      this.sealsEarned = 0;
      this.currentCredit = 28;
      this.displayedCredit = 28;
      this.currentSilver = 12;
      this.simTime = 0;
      this.isReady = false;
    }
    preload() {
      this.load.image("treasury_desk", "assets/backgrounds/treasury_desk.png");
      this.load.image("ledger_book", "assets/sprites/ledger_book.png");
      this.load.image("bond_certificate", "assets/sprites/bond_certificate.png");
      this.load.image("credit_dial", "assets/sprites/credit_dial.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
      this.load.image("silver_coins", "assets/sprites/silver_coins.png");
      this.load.image("quill_inkwell", "assets/sprites/quill_inkwell.png");
    }
    create() {
      if (!this.textures.exists("gold_spark")) {
        const g = this.add.graphics();
        g.fillStyle(16770713, 1);
        g.fillCircle(8, 8, 7);
        g.fillStyle(16777215, 0.9);
        g.fillCircle(8, 8, 3);
        g.generateTexture("gold_spark", 16, 16);
        g.destroy();
      }
      this.bg = this.add.image(0, 0, "treasury_desk").setOrigin(0.5);
      this.lampGlow = this.add.circle(0, 0, 260, 16765565, 0.1).setBlendMode(import_phaser.default.BlendModes.ADD);
      this.ledger = this.add.image(0, 0, "ledger_book").setOrigin(0.5);
      for (let i = 0; i < 5; i++) {
        const s = this.add.image(0, 0, "wax_seal").setOrigin(0.5).setAlpha(0).setDepth(12);
        this.ledgerSeals.push(s);
      }
      for (let i = 0; i < 3; i++) {
        const c = this.add.container(0, 0).setDepth(8 + i);
        const img = this.add.image(0, 0, "bond_certificate").setOrigin(0.5).setInteractive({ useHandCursor: true });
        const miniSeal = this.add.image(42, 24, "wax_seal").setOrigin(0.5).setScale(0.24).setAlpha(0);
        c.add([img, miniSeal]);
        img.on("pointerdown", () => {
          this.flipBond(i);
          this.callbacks.onBondTap?.();
        });
        this.bondContainers.push(c);
        this.bondSeals.push(miniSeal);
      }
      this.dialContainer = this.add.container(0, 0).setDepth(14);
      this.dialFace = this.add.image(0, 0, "credit_dial").setOrigin(0.5);
      this.dialNeedle = this.add.graphics();
      this.dialScoreText = this.add.text(0, 38, "28", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#1b140d"
      }).setOrigin(0.5);
      this.dialTierText = this.add.text(0, 62, "RUINED", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#7a2020"
      }).setOrigin(0.5);
      this.dialContainer.add([this.dialFace, this.dialNeedle, this.dialScoreText, this.dialTierText]);
      this.drawDialNeedle(this.displayedCredit);
      this.coinContainer = this.add.container(0, 0).setDepth(13);
      for (let i = 0; i < 4; i++) {
        const coin = this.add.image(i * 6 - 9, -i * 5 + 6, "silver_coins").setOrigin(0.5).setInteractive({ useHandCursor: true });
        coin.on("pointerdown", () => {
          this.pulseCoins();
          this.callbacks.onCoinTap?.();
        });
        this.coinContainer.add(coin);
        this.coinSprites.push(coin);
      }
      this.coinLabel = this.add.text(0, 76, "$12.0M SILVER", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#f5ebd4",
        backgroundColor: "#0c271d",
        padding: { left: 7, right: 7, top: 3, bottom: 3 }
      }).setOrigin(0.5);
      this.coinContainer.add(this.coinLabel);
      this.quill = this.add.image(0, 0, "quill_inkwell").setOrigin(0.5).setDepth(15);
      this.stampGlow = this.add.circle(0, 0, 90, 16767352, 0).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(28);
      this.stampSeal = this.add.image(0, 0, "wax_seal").setOrigin(0.5).setAlpha(0).setDepth(30);
      this.sparkEmitter = this.add.particles(0, 0, "gold_spark", {
        speed: { min: 70, max: 240 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.9, end: 0 },
        alpha: { start: 1, end: 0 },
        lifespan: { min: 450, max: 900 },
        blendMode: "ADD",
        emitting: false
      }).setDepth(32);
      for (let i = 0; i < 18; i++) {
        const m = this.add.circle(
          import_phaser.default.Math.Between(40, Math.max(200, this.scale.width - 40)),
          import_phaser.default.Math.Between(40, Math.max(200, this.scale.height - 40)),
          import_phaser.default.Math.FloatBetween(1.2, 2.8),
          16770723,
          import_phaser.default.Math.FloatBetween(0.12, 0.34)
        ).setDepth(20).setBlendMode(import_phaser.default.BlendModes.ADD);
        this.dustMotes.push({
          sprite: m,
          vx: import_phaser.default.Math.FloatBetween(-6, 8),
          vy: import_phaser.default.Math.FloatBetween(-7, 4),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.isReady = true;
      this.layout(this.scale.width, this.scale.height);
      this.updateSilverVisuals(this.currentSilver);
      this.resizeHandler = (gameSize) => {
        if (!this.isReady) return;
        this.layout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
        this.isReady = false;
      });
      this.events.emit("desk-ready");
    }
    layout(w, h) {
      if (!this.bg) return;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w * 0.5, h * 0.5).setScale(bgScale);
      this.lampGlow.setPosition(w * 0.14, h * 0.14);
      const isPortrait = h > w && w < 700;
      if (isPortrait) {
        const topY = Math.max(115, h * 0.21);
        const unit = Math.min(w / 420, 0.88);
        this.ledger.setPosition(w * 0.5, topY + 26).setScale(0.46 * unit);
        this.dialContainer.setPosition(w * 0.2, topY - 8).setScale(0.38 * unit);
        this.coinContainer.setPosition(w * 0.82, topY - 4).setScale(0.42 * unit);
        this.quill.setPosition(w * 0.78, topY + 70).setScale(0.36 * unit);
        for (let i = 0; i < this.bondContainers.length; i++) {
          this.bondContainers[i].setPosition(w * 0.26 + i * 24, topY + 62 + i * 5).setScale(0.32 * unit).setAngle(-12 + i * 10);
        }
      } else {
        const deskW = w * 0.49;
        const centerX = deskW * 0.51;
        const topPad = Math.max(66, h * 0.12);
        const usableH = h - topPad;
        const scale = Math.min(deskW / 620, usableH / 560, 1.08);
        const ledgerX = centerX + 14 * scale;
        const ledgerY = topPad + usableH * 0.58;
        this.ledger.setPosition(ledgerX, ledgerY).setScale(0.88 * scale);
        this.dialContainer.setPosition(centerX - 154 * scale, topPad + usableH * 0.2).setScale(0.58 * scale);
        this.coinContainer.setPosition(centerX + 168 * scale, topPad + usableH * 0.19).setScale(0.58 * scale);
        for (let i = 0; i < this.bondContainers.length; i++) {
          this.bondContainers[i].setPosition(
            centerX - 155 * scale + i * 32 * scale,
            topPad + usableH * 0.8 + i * 8 * scale
          ).setScale(0.48 * scale).setAngle(-14 + i * 11);
        }
        this.quill.setPosition(centerX + 178 * scale, topPad + usableH * 0.82).setScale(0.56 * scale).setAngle(-8);
      }
      this.positionLedgerSeals();
    }
    positionLedgerSeals() {
      const lx = this.ledger.x;
      const ly = this.ledger.y;
      const ls = this.ledger.scaleX;
      const offsets = [
        { x: -92, y: -48 },
        { x: -92, y: 24 },
        { x: 88, y: -56 },
        { x: 88, y: 4 },
        { x: 88, y: 64 }
      ];
      for (let i = 0; i < this.ledgerSeals.length; i++) {
        const off = offsets[i];
        this.ledgerSeals[i].setPosition(lx + off.x * ls, ly + off.y * ls).setScale(0.24 * ls);
      }
    }
    drawDialNeedle(creditValue) {
      if (!this.dialNeedle) return;
      const clamped = import_phaser.default.Math.Clamp(creditValue, 0, 100);
      const angleDeg = -158 + clamped / 100 * 136;
      const rad = import_phaser.default.Math.DegToRad(angleDeg);
      const g = this.dialNeedle;
      g.clear();
      g.lineStyle(5, 0, 0.35);
      g.beginPath();
      g.moveTo(2, 3);
      g.lineTo(Math.cos(rad) * 112 + 2, Math.sin(rad) * 112 + 3);
      g.strokePath();
      g.lineStyle(4, 8002074, 1);
      g.beginPath();
      g.moveTo(Math.cos(rad + Math.PI) * 24, Math.sin(rad + Math.PI) * 24);
      g.lineTo(Math.cos(rad) * 112, Math.sin(rad) * 112);
      g.strokePath();
      g.lineStyle(1.5, 15911277, 0.9);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(Math.cos(rad) * 105, Math.sin(rad) * 105);
      g.strokePath();
      g.fillStyle(14264389, 1);
      g.fillCircle(0, 0, 11);
      g.lineStyle(2, 2825740, 1);
      g.strokeCircle(0, 0, 11);
      const scoreInt = Math.round(clamped);
      this.dialScoreText.setText(`${scoreInt}`);
      const tier = getCreditTier(scoreInt).replace(" Credit", "").toUpperCase();
      this.dialTierText.setText(tier);
      if (scoreInt >= 70) {
        this.dialTierText.setColor("#115c3a");
      } else if (scoreInt >= 45) {
        this.dialTierText.setColor("#7a5311");
      } else {
        this.dialTierText.setColor("#8c1e1e");
      }
    }
    updateSilverVisuals(silver) {
      this.currentSilver = silver;
      const visibleStacks = silver <= 0 ? 0 : silver < 6 ? 1 : silver < 11 ? 2 : silver < 16 ? 3 : 4;
      for (let i = 0; i < this.coinSprites.length; i++) {
        this.coinSprites[i].setVisible(i < visibleStacks);
      }
      this.coinLabel.setText(`$${silver.toFixed(1)}M SILVER`);
    }
    syncMetrics(metrics, animate = true) {
      this.currentCredit = metrics.creditRating;
      this.updateSilverVisuals(metrics.silverReserves);
      if (!animate) {
        this.displayedCredit = metrics.creditRating;
        this.drawDialNeedle(this.displayedCredit);
        return;
      }
      const proxy = { val: this.displayedCredit };
      this.tweens.add({
        targets: proxy,
        val: metrics.creditRating,
        duration: 680,
        ease: "Back.easeOut",
        onUpdate: () => {
          this.displayedCredit = proxy.val;
          this.drawDialNeedle(this.displayedCredit);
        }
      });
      this.pulseCoins();
    }
    nudgeQuill() {
      if (!this.quill) return;
      this.tweens.killTweensOf(this.quill);
      this.tweens.add({
        targets: this.quill,
        angle: { from: -16, to: -4 },
        duration: 180,
        yoyo: true,
        ease: "Sine.easeInOut"
      });
    }
    pulseCoins() {
      if (!this.coinContainer) return;
      const baseScale = this.coinContainer.scaleX;
      this.tweens.add({
        targets: this.coinContainer,
        scaleX: baseScale * 1.08,
        scaleY: baseScale * 1.08,
        duration: 120,
        yoyo: true,
        ease: "Quad.easeOut"
      });
    }
    flipBond(index, showSeal = false) {
      const c = this.bondContainers[index % this.bondContainers.length];
      if (!c) return;
      const baseScale = c.scaleY;
      this.tweens.add({
        targets: c,
        scaleX: 0.04,
        duration: 140,
        ease: "Quad.easeIn",
        onComplete: () => {
          if (showSeal) {
            const seal = this.bondSeals[index % this.bondSeals.length];
            seal?.setAlpha(1);
          }
          this.tweens.add({
            targets: c,
            scaleX: baseScale,
            duration: 180,
            ease: "Back.easeOut"
          });
        }
      });
    }
    playSealStamp(chapterIndex, passed) {
      if (!this.ledger || !this.stampSeal) return;
      const targetIdx = import_phaser.default.Math.Clamp(chapterIndex - 1, 0, 4);
      const slot = this.ledgerSeals[targetIdx];
      const tx = slot ? slot.x : this.ledger.x;
      const ty = slot ? slot.y : this.ledger.y;
      this.stampSeal.setPosition(tx, ty - 70).setScale(1.15).setAlpha(1).setAngle(import_phaser.default.Math.Between(-14, 14));
      if (!passed) {
        this.stampSeal.setTint(12868186);
      } else {
        this.stampSeal.clearTint();
      }
      this.tweens.add({
        targets: this.stampSeal,
        y: ty,
        scale: 0.56 * this.ledger.scaleX,
        duration: 210,
        ease: "Cubic.easeIn",
        onComplete: () => {
          this.cameras.main.shake(170, 38e-4);
          this.stampGlow.setPosition(tx, ty).setScale(0.35).setAlpha(0.75).setFillStyle(passed ? 16767352 : 14245984, 0.75);
          this.tweens.add({
            targets: this.stampGlow,
            scale: 1.85,
            alpha: 0,
            duration: 520,
            ease: "Quad.easeOut"
          });
          this.sparkEmitter?.explode(passed ? 26 : 12, tx, ty);
          if (slot) {
            slot.setAlpha(1);
            if (!passed) slot.setTint(12868186);
            else slot.clearTint();
          }
          this.sealsEarned = Math.max(this.sealsEarned, chapterIndex);
          this.flipBond(targetIdx % 3, passed);
          this.tweens.add({
            targets: this.stampSeal,
            alpha: 0,
            delay: 320,
            duration: 300
          });
        }
      });
    }
    resetDesk() {
      this.sealsEarned = 0;
      for (const s of this.ledgerSeals) {
        s.setAlpha(0).clearTint();
      }
      for (const bs of this.bondSeals) {
        bs.setAlpha(0);
      }
      this.stampSeal?.setAlpha(0);
      this.syncMetrics(
        { creditRating: 28, silverReserves: 12, agrarianSupport: 55, frontierStability: 74 },
        false
      );
    }
    stepSimulation(dtSec) {
      this.simTime += dtSec;
      if (this.lampGlow) {
        this.lampGlow.setAlpha(0.08 + Math.sin(this.simTime * 1.4) * 0.025);
      }
      const w = this.scale.width;
      const h = this.scale.height;
      for (const m of this.dustMotes) {
        m.sprite.x += m.vx * dtSec;
        m.sprite.y += m.vy * dtSec;
        m.sprite.alpha = 0.14 + Math.sin(this.simTime * 1.6 + m.phase) * 0.1;
        if (m.sprite.x < -10) m.sprite.x = w + 10;
        if (m.sprite.x > w + 10) m.sprite.x = -10;
        if (m.sprite.y < -10) m.sprite.y = h + 10;
        if (m.sprite.y > h + 10) m.sprite.y = -10;
      }
    }
    update(_time, delta) {
      this.stepSimulation(Math.min(delta, 50) / 1e3);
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

  // src/systems/audio.ts
  var TreasuryAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.72,
        muteStorageKey: "federal_ledger_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/bgm_treasury.mp3",
        dial_tick: "assets/audio/dial_tick.wav",
        quill: "assets/audio/quill_scratch.wav",
        wax_seal: "assets/audio/wax_seal_thud.wav",
        coins: "assets/audio/coin_clink.wav",
        gavel: "assets/audio/gavel_pass.wav",
        paper_flip: "assets/audio/paper_flip.wav",
        warning: "assets/audio/warning_bell.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playDialTick() {
      this.mgr.playSfx("dial_tick", { volume: 0.45, jitter: 0.08, minGapMs: 55 });
    }
    playQuill() {
      this.mgr.playSfx("quill", { volume: 0.55, jitter: 0.06, minGapMs: 90 });
    }
    playWaxSeal() {
      this.mgr.playSfx("wax_seal", { volume: 0.85, minGapMs: 120 });
    }
    playCoins() {
      this.mgr.playSfx("coins", { volume: 0.65, jitter: 0.05, minGapMs: 100 });
    }
    playGavel() {
      this.mgr.playSfx("gavel", { volume: 0.75, minGapMs: 150 });
    }
    playPaperFlip() {
      this.mgr.playSfx("paper_flip", { volume: 0.6, jitter: 0.06, minGapMs: 75 });
    }
    playWarning() {
      this.mgr.playSfx("warning", { volume: 0.7, minGapMs: 150 });
    }
    toggleMute() {
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/ui/OverlayController.ts
  var OverlayController = class extends eventemitter3_default {
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    titleHint = document.getElementById("title-control-hint");
    hudBar = document.getElementById("hud-bar");
    hudYear = document.getElementById("hud-year");
    hudCh = document.getElementById("hud-ch");
    btnGuide = document.getElementById("btn-guide");
    btnMute = document.getElementById("btn-mute");
    hudTooltip = document.getElementById("hud-tooltip");
    valCredit = document.getElementById("val-credit");
    barCredit = document.getElementById("bar-credit");
    subCredit = document.getElementById("sub-credit");
    deltaCredit = document.getElementById("delta-credit");
    valSilver = document.getElementById("val-silver");
    barSilver = document.getElementById("bar-silver");
    deltaSilver = document.getElementById("delta-silver");
    valSupport = document.getElementById("val-support");
    barSupport = document.getElementById("bar-support");
    deltaSupport = document.getElementById("delta-support");
    valStability = document.getElementById("val-stability");
    barStability = document.getElementById("bar-stability");
    deltaStability = document.getElementById("delta-stability");
    policyFolio = document.getElementById("policy-folio");
    folioTag = document.getElementById("folio-tag");
    folioTitle = document.getElementById("folio-title");
    folioBody = document.getElementById("folio-body");
    forecastChips = document.getElementById("forecast-chips");
    btnSeal = document.getElementById("btn-seal");
    resCard = document.getElementById("resolution-card");
    resBadge = document.getElementById("res-badge");
    resHeadline = document.getElementById("res-headline");
    resText = document.getElementById("res-text");
    resDeltas = document.getElementById("res-deltas");
    resNote = document.getElementById("res-note");
    btnNext = document.getElementById("btn-next");
    guideModal = document.getElementById("guide-modal");
    btnCloseGuide = document.getElementById("btn-close-guide");
    endModal = document.getElementById("end-modal");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endGrade = document.getElementById("end-grade");
    endTier = document.getElementById("end-tier");
    endSubtitle = document.getElementById("end-subtitle");
    endStats = document.getElementById("end-stats");
    endSummary = document.getElementById("end-summary");
    btnRestart = document.getElementById("btn-restart");
    tooltipTimer = null;
    deltaTimer = null;
    constructor() {
      super();
      if (window.matchMedia?.("(pointer: coarse)").matches) {
        this.titleHint.textContent = "Tap to begin \xB7 Slide dials & stamp bills into law";
      }
      this.btnStart.addEventListener("click", () => this.emit("start"));
      this.btnSeal.addEventListener("click", () => this.emit("sealBill"));
      this.btnNext.addEventListener("click", () => this.emit("nextChapter"));
      this.btnRestart.addEventListener("click", () => this.emit("restart"));
      this.btnMute.addEventListener("click", () => this.emit("toggleMute"));
      this.btnGuide.addEventListener("click", () => {
        this.guideModal.classList.add("visible");
      });
      this.btnCloseGuide.addEventListener("click", () => {
        this.guideModal.classList.remove("visible");
      });
      this.guideModal.addEventListener("click", (e) => {
        if (e.target === this.guideModal) this.guideModal.classList.remove("visible");
      });
      const plates = this.hudBar.querySelectorAll(".metric-plate");
      plates.forEach((plate) => {
        const tip = plate.dataset.tip || "";
        plate.addEventListener("mouseenter", () => this.showTooltip(tip));
        plate.addEventListener("mouseleave", () => this.hideTooltip());
        plate.addEventListener("click", () => {
          this.showTooltip(tip);
          if (this.tooltipTimer) window.clearTimeout(this.tooltipTimer);
          this.tooltipTimer = window.setTimeout(() => this.hideTooltip(), 3600);
        });
      });
    }
    setMuteIcon(muted) {
      this.btnMute.textContent = muted ? "\u2715" : "\u266A";
      this.btnMute.title = muted ? "Unmute Audio" : "Mute Audio";
    }
    showTooltip(text) {
      if (!text) return;
      this.hudTooltip.textContent = text;
      this.hudTooltip.classList.add("visible");
    }
    hideTooltip() {
      this.hudTooltip.classList.remove("visible");
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.hudBar.classList.remove("visible");
      this.policyFolio.classList.remove("visible");
      this.resCard.classList.remove("visible");
      this.endModal.classList.remove("visible");
      this.guideModal.classList.remove("visible");
    }
    showPlaying() {
      this.titleOverlay.classList.add("hidden");
      this.hudBar.classList.add("visible");
      this.policyFolio.classList.add("visible");
      this.resCard.classList.remove("visible");
      this.endModal.classList.remove("visible");
      this.btnSeal.disabled = false;
    }
    updateMetrics(metrics, deltas) {
      const tier = getCreditTier(metrics.creditRating);
      this.valCredit.textContent = `${metrics.creditRating}`;
      this.subCredit.textContent = tier;
      this.barCredit.style.width = `${metrics.creditRating}%`;
      this.barCredit.style.backgroundColor = metrics.creditRating >= 70 ? "#32b87a" : metrics.creditRating >= 45 ? "#eab955" : "#d64b4b";
      this.valSilver.textContent = `$${metrics.silverReserves.toFixed(1)}M`;
      const silverPct = Math.min(100, metrics.silverReserves / 20 * 100);
      this.barSilver.style.width = `${silverPct}%`;
      this.barSilver.style.backgroundColor = metrics.silverReserves <= 3 ? "#d64b4b" : "#d8e3e8";
      this.valSupport.textContent = `${metrics.agrarianSupport}%`;
      this.barSupport.style.width = `${metrics.agrarianSupport}%`;
      this.barSupport.style.backgroundColor = metrics.agrarianSupport >= 50 ? "#eab955" : metrics.agrarianSupport >= 28 ? "#d68b38" : "#d64b4b";
      this.valStability.textContent = `${metrics.frontierStability}%`;
      this.barStability.style.width = `${metrics.frontierStability}%`;
      this.barStability.style.backgroundColor = metrics.frontierStability >= 50 ? "#32b87a" : metrics.frontierStability >= 30 ? "#eab955" : "#d64b4b";
      if (deltas) {
        this.flashDelta(this.deltaCredit, deltas.creditRating, "");
        this.flashDelta(this.deltaSilver, deltas.silverReserves, "M", "$");
        this.flashDelta(this.deltaSupport, deltas.agrarianSupport, "%");
        this.flashDelta(this.deltaStability, deltas.frontierStability, "%");
      }
    }
    flashDelta(el, val, suffix, prefix = "") {
      if (Math.abs(val) < 0.05) {
        el.classList.remove("show");
        return;
      }
      const sign = val > 0 ? "+" : "-";
      const absStr = suffix === "M" ? Math.abs(val).toFixed(1) : `${Math.round(Math.abs(val))}`;
      el.textContent = `${sign}${prefix}${absStr}${suffix}`;
      el.className = `metric-delta show ${val > 0 ? "pos" : "neg"}`;
      if (this.deltaTimer) window.clearTimeout(this.deltaTimer);
      this.deltaTimer = window.setTimeout(() => {
        this.deltaCredit.classList.remove("show");
        this.deltaSilver.classList.remove("show");
        this.deltaSupport.classList.remove("show");
        this.deltaStability.classList.remove("show");
      }, 2600);
    }
    renderChapter(chapterId, policy, metrics) {
      const meta = CHAPTERS[chapterId - 1];
      this.hudYear.textContent = `${meta.year}`;
      this.hudCh.textContent = `Ch. ${meta.roman} / V`;
      this.folioTag.textContent = `Chapter ${meta.roman} \xB7 ${meta.year}`;
      this.folioTitle.textContent = meta.title;
      this.btnSeal.textContent = chapterId === 5 ? "\u2696 Issue Federal Orders" : "\u2696 Sign & Seal Bill";
      this.folioBody.innerHTML = "";
      const brief = document.createElement("p");
      brief.className = "folio-brief";
      brief.textContent = meta.brief;
      this.folioBody.appendChild(brief);
      if (chapterId === 5 && metrics.frontierStability < 55) {
        const alert = document.createElement("div");
        alert.className = "crisis-alert";
        alert.textContent = "Frontier Alert: Heavy earlier excise pressure has inflamed western counties! Combine rate relief, grain subsidies, and militia discipline carefully.";
        this.folioBody.appendChild(alert);
      }
      if (chapterId === 1) {
        this.addSlider(
          "Bond Interest Rate",
          `${policy.bondInterestRate}%`,
          "Higher interest honors creditors & lifts foreign credit, but drains silver.",
          3,
          8,
          1,
          policy.bondInterestRate,
          "3% Low",
          "8% Generous",
          (v) => this.emit("policyChange", "bondInterestRate", v)
        );
        this.addSlider(
          "State War-Debt Assumption",
          `${policy.assumptionRatio}%`,
          "Assuming state debts unifies national credit, but angers debt-free agrarian states.",
          0,
          100,
          10,
          policy.assumptionRatio,
          "0% None",
          "100% Full Union",
          (v) => this.emit("policyChange", "assumptionRatio", v)
        );
        this.addChoices(
          "War Bond Redemption Policy",
          "Honor original paper face value (par) or redeem at discounted market rates?",
          [
            { id: "par", title: "Redeem at Full Par", sub: "+High Credit \xB7 -Agrarian Support" },
            { id: "discount", title: "Market Discount", sub: "+Agrarian Support \xB7 -Credit Trust" }
          ],
          policy.redemptionMode,
          true,
          (id) => this.emit("policyChange", "redemptionMode", id)
        );
      } else if (chapterId === 2) {
        this.addChoices(
          "Negotiation Proposal to Agrarian Leaders",
          "Choose how to break the congressional deadlock over debt assumption:",
          [
            {
              id: "potomac",
              title: "Potomac Capital Grand Bargain",
              sub: "Relocate permanent capital to the Potomac for full debt assumption (+Support, +Credit)"
            },
            {
              id: "philadelphia_rebate",
              title: "Keep Philadelphia + Southern Silver Rebates",
              sub: "Pay direct silver rebates to debt-free states (Heavy Silver cost, +Support)"
            },
            {
              id: "partisan_push",
              title: "Force a Northern Partisan Vote",
              sub: "Refuse capital relocation; save silver but risk severe agrarian backlash"
            }
          ],
          policy.capitalDeal,
          false,
          (id) => this.emit("policyChange", "capitalDeal", id)
        );
        this.addToggle(
          "10-Year Temporary Seat in Philadelphia",
          "Grants Pennsylvania delegates a decade-long interim capital (+6% Support, -$0.5M Silver).",
          policy.tempSeatClause,
          (val) => this.emit("policyChange", "tempSeatClause", val)
        );
      } else if (chapterId === 3) {
        this.addChoices(
          "Constitutional Construction Argument",
          "Defend the 20-year National Bank charter before Congress and the President:",
          [
            {
              id: "loose",
              title: 'Loose Construction ("Necessary & Proper")',
              sub: "Invoke implied powers for a strong central bank (+Max Credit, -Agrarian Support)"
            },
            {
              id: "balanced",
              title: "Balanced Charter & Congressional Audits",
              sub: "Cap federal stake at 20% with oversight (+Strong Credit, minimal pushback)"
            },
            {
              id: "strict",
              title: "Strict Construction (State Banks Only)",
              sub: "Yield to strict reading of the Constitution (+High Support, -Credit Rating)"
            }
          ],
          policy.constructionMode,
          false,
          (id) => this.emit("policyChange", "constructionMode", id)
        );
        this.addSlider(
          "Public Subscription Bank Capital",
          `$${policy.bankCapital}M`,
          "Larger bank capitalization boosts sovereign credit and silver liquidity.",
          2,
          10,
          1,
          policy.bankCapital,
          "$2M Modest",
          "$10M Grand",
          (v) => this.emit("policyChange", "bankCapital", v)
        );
      } else if (chapterId === 4) {
        this.addSlider(
          "Customs Import Tariff",
          `${policy.customsTariff}%`,
          "Atlantic port duties fund the Treasury reliably; steep rates irk Southern importers.",
          5,
          25,
          1,
          policy.customsTariff,
          "5% Free Trade",
          "25% Protective",
          (v) => this.emit("policyChange", "customsTariff", v)
        );
        this.addSlider(
          "Domestic Whiskey Excise Tax",
          `${policy.whiskeyExcise}\xA2/gal`,
          "Generates silver revenue, but rates above 10\xA2 sharply erode Frontier Stability!",
          0,
          30,
          2,
          policy.whiskeyExcise,
          "0\xA2 Repealed",
          "30\xA2 Steep",
          (v) => this.emit("policyChange", "whiskeyExcise", v)
        );
        this.addToggle(
          "Deploy Federal Revenue Cutters & Inspectors",
          "Boosts silver tax collection (+$1.4M), but angers western distilleries (-10% Stability).",
          policy.revenueCutters,
          (val) => this.emit("policyChange", "revenueCutters", val)
        );
      } else if (chapterId === 5) {
        this.addSlider(
          "Fiscal Compromise: Excise Rate Relief",
          `${policy.exciseRelief}% off`,
          "Trimming whiskey excise rates calms moderate frontier farmers at a silver cost.",
          0,
          60,
          10,
          policy.exciseRelief,
          "0% Firm",
          "60% Generous",
          (v) => this.emit("policyChange", "exciseRelief", v)
        );
        this.addChoices(
          "Military Posture: State Militia Deployment",
          "Decide how federal authority responds to armed tax resistance:",
          [
            {
              id: "stand_down",
              title: "Stand Down",
              sub: "Avoid force; saves silver but weakens federal credit & law enforcement"
            },
            {
              id: "defensive_guard",
              title: "Defensive State Guard",
              sub: "Protect courthouses & envoys (-$1.6M Silver, steady order)"
            },
            {
              id: "federal_march",
              title: "Federalized Militia March",
              sub: "Show decisive federal resolve (+High Credit, -$3.0M; pair with subsidies!)"
            }
          ],
          policy.militiaPosture,
          false,
          (id) => this.emit("policyChange", "militiaPosture", id)
        );
        this.addSlider(
          "Diplomatic Envoys & Grain-Transport Subsidies",
          `$${policy.grainSubsidy.toFixed(1)}M`,
          "Fund turnpikes & river barges so western farmers can ship raw grain east profitably.",
          0,
          4,
          0.5,
          policy.grainSubsidy,
          "$0.0M None",
          "$4.0M Full Relief",
          (v) => this.emit("policyChange", "grainSubsidy", v)
        );
      }
      this.updateForecast(chapterId, policy, metrics);
    }
    updateForecast(chapterId, policy, metrics) {
      const preview = evaluateChapter(chapterId, policy, metrics).deltas;
      this.forecastChips.innerHTML = "";
      const items = [
        { label: "Credit", val: preview.creditRating, fmt: (n) => `${n > 0 ? "+" : ""}${n}` },
        {
          label: "Silver",
          val: preview.silverReserves,
          fmt: (n) => `${n > 0 ? "+" : "-"}$${Math.abs(n).toFixed(1)}M`
        },
        { label: "Support", val: preview.agrarianSupport, fmt: (n) => `${n > 0 ? "+" : ""}${n}%` },
        { label: "Frontier", val: preview.frontierStability, fmt: (n) => `${n > 0 ? "+" : ""}${n}%` }
      ];
      for (const item of items) {
        const span = document.createElement("span");
        const cls = item.val > 0.05 ? "pos" : item.val < -0.05 ? "neg" : "";
        span.className = `f-chip ${cls}`;
        span.textContent = `${item.label} ${Math.abs(item.val) < 0.05 ? "0" : item.fmt(item.val)}`;
        this.forecastChips.appendChild(span);
      }
    }
    showResolution(res, isFinalChapter) {
      this.policyFolio.classList.remove("visible");
      this.resCard.classList.add("visible");
      this.resBadge.textContent = res.passed ? "Bill Sealed Into Law" : "Contested Decree";
      this.resBadge.className = `res-badge ${res.passed ? "" : "warn"}`;
      this.resHeadline.textContent = res.headline;
      this.resText.textContent = res.narrative;
      this.resNote.textContent = res.historicalNote;
      const d = res.deltas;
      this.resDeltas.innerHTML = `
      ${this.deltaRowHtml("Credit Rating", d.creditRating, "")}
      ${this.deltaRowHtml("Silver Reserves", d.silverReserves, "M", "$")}
      ${this.deltaRowHtml("Agrarian Support", d.agrarianSupport, "%")}
      ${this.deltaRowHtml("Frontier Stability", d.frontierStability, "%")}
    `;
      this.btnNext.textContent = isFinalChapter ? "Inspect 1795 Final Audit \u2192" : "Advance to Next Chapter \u2192";
    }
    deltaRowHtml(label, val, suffix, prefix = "") {
      const cls = val > 0.05 ? "pos" : val < -0.05 ? "neg" : "";
      const sign = val > 0.05 ? "+" : val < -0.05 ? "-" : "";
      const num = Math.abs(val) < 0.05 ? "0" : suffix === "M" ? `${sign}${prefix}${Math.abs(val).toFixed(1)}${suffix}` : `${sign}${Math.round(Math.abs(val))}${suffix}`;
      return `<div class="res-delta-row"><span>${label}</span><span class="res-delta-val ${cls}">${num}</span></div>`;
    }
    showEndSummary(summary, metrics) {
      this.policyFolio.classList.remove("visible");
      this.resCard.classList.remove("visible");
      this.endModal.classList.add("visible");
      this.endKicker.textContent = summary.victory ? "1795 \xB7 Treasury Final Audit \xB7 Victory" : "Treasury Audit \xB7 Term Ended";
      this.endTitle.textContent = summary.title;
      this.endGrade.textContent = summary.grade;
      this.endTier.textContent = summary.tierLabel;
      this.endSubtitle.textContent = summary.subtitle;
      this.endSummary.textContent = summary.epilogue;
      this.endStats.innerHTML = `
      <div class="end-stat"><div class="end-stat-k">National Credit</div><div class="end-stat-v">${metrics.creditRating} / 100</div></div>
      <div class="end-stat"><div class="end-stat-k">Silver Reserves</div><div class="end-stat-v">$${metrics.silverReserves.toFixed(1)}M</div></div>
      <div class="end-stat"><div class="end-stat-k">Agrarian Support</div><div class="end-stat-v">${metrics.agrarianSupport}%</div></div>
      <div class="end-stat"><div class="end-stat-k">Frontier Stability</div><div class="end-stat-v">${metrics.frontierStability}%</div></div>
    `;
    }
    addSlider(name, valText, tip, min, max, step, value, minLabel, maxLabel, onChange) {
      const block = document.createElement("div");
      block.className = "control-block";
      block.innerHTML = `
      <div class="control-head">
        <span class="control-name">${name}</span>
        <span class="control-val">${valText}</span>
      </div>
      <div class="control-tip">${tip}</div>
      <input type="range" class="ledger-slider" min="${min}" max="${max}" step="${step}" value="${value}" />
      <div class="slider-scale"><span>${minLabel}</span><span>${maxLabel}</span></div>
    `;
      const slider = block.querySelector("input");
      const valSpan = block.querySelector(".control-val");
      slider.addEventListener("input", () => {
        const v = parseFloat(slider.value);
        if (valText.startsWith("$")) valSpan.textContent = `$${step < 1 ? v.toFixed(1) : v}M`;
        else if (valText.includes("\xA2")) valSpan.textContent = `${v}\xA2/gal`;
        else if (valText.includes("off")) valSpan.textContent = `${v}% off`;
        else valSpan.textContent = `${v}%`;
        onChange(v);
      });
      this.folioBody.appendChild(block);
    }
    addChoices(name, tip, options, selectedId, twoCol, onSelect) {
      const block = document.createElement("div");
      block.className = "control-block";
      block.innerHTML = `
      <div class="control-head"><span class="control-name">${name}</span></div>
      <div class="control-tip">${tip}</div>
      <div class="choice-grid ${twoCol ? "two-col" : ""}"></div>
    `;
      const grid = block.querySelector(".choice-grid");
      const buttons = [];
      for (const opt of options) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `choice-btn ${opt.id === selectedId ? "selected" : ""}`;
        btn.innerHTML = `<span class="choice-btn-title">${opt.title}</span><span class="choice-btn-sub">${opt.sub}</span>`;
        btn.addEventListener("click", () => {
          buttons.forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          onSelect(opt.id);
        });
        buttons.push(btn);
        grid.appendChild(btn);
      }
      this.folioBody.appendChild(block);
    }
    addToggle(name, tip, active, onToggle) {
      const div = document.createElement("div");
      div.className = `clause-toggle ${active ? "active" : ""}`;
      div.setAttribute("role", "checkbox");
      div.setAttribute("aria-checked", String(active));
      div.tabIndex = 0;
      div.innerHTML = `
      <div class="clause-box">${active ? "\u2713" : ""}</div>
      <div>
        <div class="control-name" style="font-size:13px;">${name}</div>
        <div class="control-tip" style="margin:0;">${tip}</div>
      </div>
    `;
      let state = active;
      const toggle = () => {
        state = !state;
        div.classList.toggle("active", state);
        div.setAttribute("aria-checked", String(state));
        div.querySelector(".clause-box").textContent = state ? "\u2713" : "";
        onToggle(state);
      };
      div.addEventListener("click", toggle);
      div.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
      this.folioBody.appendChild(div);
    }
  };

  // src/main.ts
  var FederalLedgerApp = class {
    game;
    deskScene;
    audio = new TreasuryAudio();
    ui = new OverlayController();
    screen = "title";
    chapter = 1;
    metrics = createInitialMetrics();
    policy = createDefaultPolicy();
    stampsCollected = 0;
    victory = null;
    paused = false;
    sealingLock = false;
    lastGamepadA = false;
    async init() {
      try {
        await document.fonts.ready;
      } catch {
      }
      void this.audio.preload();
      this.ui.setMuteIcon(this.audio.isMuted());
      this.deskScene = new DeskScene();
      this.deskScene.setCallbacks({
        onBondTap: () => {
          this.audio.unlockAndStartBgm();
          this.audio.playPaperFlip();
        },
        onCoinTap: () => {
          this.audio.unlockAndStartBgm();
          this.audio.playCoins();
        }
      });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.game = new import_phaser2.default.Game({
        type: import_phaser2.default.AUTO,
        parent: "game-container",
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#120d09",
        scale: {
          mode: import_phaser2.default.Scale.RESIZE,
          autoCenter: import_phaser2.default.Scale.NO_CENTER
        },
        render: {
          antialias: true,
          mipmapFilter: "LINEAR_MIPMAP_LINEAR",
          pixelArt: false
        },
        scene: [this.deskScene],
        fps: {
          target: 60
        },
        resolution: dpr
      });
      this.game.canvas?.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
      });
      this.bindEvents();
      this.ui.showTitle();
      this.registerWindowHandle();
      this.startGamepadLoop();
    }
    bindEvents() {
      this.ui.on("start", () => this.startGame());
      this.ui.on("policyChange", (key, val) => this.setPolicy(key, val));
      this.ui.on("sealBill", () => this.submitBill());
      this.ui.on("nextChapter", () => this.nextChapter());
      this.ui.on("restart", () => this.restart());
      this.ui.on("toggleMute", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.ui.setMuteIcon(muted);
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "m" || e.key === "M") {
          const muted = this.audio.toggleMute();
          this.ui.setMuteIcon(muted);
          return;
        }
        if (e.key === "Enter" && this.screen === "title") {
          e.preventDefault();
          this.startGame();
        } else if (e.key === "Enter" && this.screen === "resolution") {
          e.preventDefault();
          this.nextChapter();
        }
      });
    }
    startGamepadLoop() {
      const poll = () => {
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        for (const pad of pads) {
          if (!pad) continue;
          const pressedA = Boolean(pad.buttons[0]?.pressed);
          if (pressedA && !this.lastGamepadA) {
            if (this.screen === "title") this.startGame();
            else if (this.screen === "playing") this.submitBill();
            else if (this.screen === "resolution") this.nextChapter();
            else if (this.screen === "gameover") this.restart();
          }
          this.lastGamepadA = pressedA;
        }
        requestAnimationFrame(poll);
      };
      requestAnimationFrame(poll);
    }
    startGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playPaperFlip();
      this.screen = "playing";
      this.chapter = 1;
      this.metrics = createInitialMetrics();
      this.policy = createDefaultPolicy();
      this.stampsCollected = 0;
      this.victory = null;
      this.sealingLock = false;
      this.deskScene?.resetDesk();
      this.ui.showPlaying();
      this.ui.updateMetrics(this.metrics);
      this.ui.renderChapter(this.chapter, this.policy, this.metrics);
      this.syncWindowState();
    }
    setPolicy(key, value) {
      this.audio.unlockAndStartBgm();
      this.policy[key] = value;
      if (typeof value === "number") {
        this.audio.playDialTick();
      } else {
        this.audio.playQuill();
      }
      this.deskScene?.nudgeQuill();
      this.ui.updateForecast(this.chapter, this.policy, this.metrics);
      this.syncWindowState();
    }
    submitBill() {
      if (this.screen !== "playing" || this.sealingLock) return;
      this.sealingLock = true;
      this.audio.unlockAndStartBgm();
      const resolution = evaluateChapter(this.chapter, this.policy, this.metrics);
      const nextMetrics = clampMetrics({
        creditRating: this.metrics.creditRating + resolution.deltas.creditRating,
        silverReserves: this.metrics.silverReserves + resolution.deltas.silverReserves,
        agrarianSupport: this.metrics.agrarianSupport + resolution.deltas.agrarianSupport,
        frontierStability: this.metrics.frontierStability + resolution.deltas.frontierStability
      });
      this.metrics = nextMetrics;
      if (resolution.passed) this.stampsCollected += 1;
      this.audio.playWaxSeal();
      this.deskScene?.playSealStamp(this.chapter, resolution.passed);
      this.deskScene?.syncMetrics(this.metrics, true);
      this.ui.updateMetrics(this.metrics, resolution.deltas);
      window.setTimeout(() => {
        if (resolution.passed) {
          this.audio.playGavel();
        } else {
          this.audio.playWarning();
        }
        if (Math.abs(resolution.deltas.silverReserves) >= 1) {
          this.audio.playCoins();
        }
        const collapseReason = this.checkImmediateCollapse();
        if (collapseReason) {
          this.screen = "gameover";
          this.victory = false;
          this.sealingLock = false;
          this.audio.playWarning();
          const summary = buildEndSummary(this.metrics, false, collapseReason);
          this.ui.showEndSummary(summary, this.metrics);
          this.syncWindowState();
          return;
        }
        this.screen = "resolution";
        this.sealingLock = false;
        this.ui.showResolution(resolution, this.chapter === 5);
        this.syncWindowState();
      }, 340);
    }
    checkImmediateCollapse() {
      if (this.metrics.silverReserves <= 0) {
        return "Treasury Default: Silver reserves fell to $0.0M and federal bond interest went unpaid.";
      }
      if (this.metrics.agrarianSupport <= 0) {
        return "Congressional Collapse: Agrarian leaders united to halt all Treasury legislation.";
      }
      if (this.metrics.frontierStability <= 0) {
        return "Frontier Insurrection: Armed tax rebellion overwhelmed federal authority in the western counties.";
      }
      return null;
    }
    nextChapter() {
      if (this.screen !== "resolution") return;
      this.audio.playPaperFlip();
      if (this.chapter >= 5) {
        this.screen = "gameover";
        const summary = buildEndSummary(this.metrics, true);
        this.victory = summary.victory;
        if (summary.victory) this.audio.playGavel();
        else this.audio.playWarning();
        this.ui.showEndSummary(summary, this.metrics);
        this.syncWindowState();
        return;
      }
      this.chapter = this.chapter + 1;
      this.screen = "playing";
      this.ui.showPlaying();
      this.ui.renderChapter(this.chapter, this.policy, this.metrics);
      this.syncWindowState();
    }
    restart() {
      this.startGame();
    }
    buildStateSnapshot() {
      const year = CHAPTERS[this.chapter - 1]?.year ?? 1790;
      return {
        screen: this.screen,
        score: this.metrics.creditRating * 10 + Math.round(this.metrics.silverReserves * 5),
        lives: this.metrics.silverReserves > 0 && this.metrics.frontierStability > 0 ? 1 : 0,
        chapter: this.chapter,
        year,
        stampsCollected: this.stampsCollected,
        metrics: { ...this.metrics },
        creditTier: getCreditTier(this.metrics.creditRating),
        victory: this.victory,
        player: {
          x: 0,
          y: 0,
          creditRating: this.metrics.creditRating,
          silverReserves: this.metrics.silverReserves
        }
      };
    }
    syncWindowState() {
      if (window.game) {
        window.game.state = this.buildStateSnapshot();
      }
    }
    registerWindowHandle() {
      window.game = {
        state: this.buildStateSnapshot(),
        sim: (seconds) => {
          if (this.paused) return;
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.deskScene?.stepSimulation(dt);
          }
          this.syncWindowState();
        },
        pause: () => {
          this.paused = true;
          this.game?.scene.pause("DeskScene");
        },
        resume: () => {
          this.paused = false;
          this.game?.scene.resume("DeskScene");
        },
        startGame: () => this.startGame(),
        submitBill: () => this.submitBill(),
        nextChapter: () => this.nextChapter(),
        restart: () => this.restart(),
        setPolicy: (key, val) => this.setPolicy(key, val)
      };
    }
  };
  var app = new FederalLedgerApp();
  void app.init();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWxCZmNnVS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvZGF0YS9jaGFwdGVycy50cyIsICIuLi9zcmMvc2NlbmVzL0Rlc2tTY2VuZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvdWkvT3ZlcmxheUNvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIGJ1aWxkRW5kU3VtbWFyeSxcbiAgQ0hBUFRFUlMsXG4gIGNsYW1wTWV0cmljcyxcbiAgY3JlYXRlRGVmYXVsdFBvbGljeSxcbiAgY3JlYXRlSW5pdGlhbE1ldHJpY3MsXG4gIGV2YWx1YXRlQ2hhcHRlcixcbiAgZ2V0Q3JlZGl0VGllcixcbn0gZnJvbSAnLi9kYXRhL2NoYXB0ZXJzJztcbmltcG9ydCB7IERlc2tTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Rlc2tTY2VuZSc7XG5pbXBvcnQgeyBUcmVhc3VyeUF1ZGlvIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7XG4gIENoYXB0ZXJJZCxcbiAgR2FtZVNjcmVlbixcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIFBvbGljeVZhbHVlcyxcbiAgVHJlYXN1cnlNZXRyaWNzLFxufSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IE92ZXJsYXlDb250cm9sbGVyIH0gZnJvbSAnLi91aS9PdmVybGF5Q29udHJvbGxlcic7XG5cbmNsYXNzIEZlZGVyYWxMZWRnZXJBcHAge1xuICBwcml2YXRlIGdhbWUhOiBQaGFzZXIuR2FtZTtcbiAgcHJpdmF0ZSBkZXNrU2NlbmUhOiBEZXNrU2NlbmU7XG4gIHByaXZhdGUgYXVkaW8gPSBuZXcgVHJlYXN1cnlBdWRpbygpO1xuICBwcml2YXRlIHVpID0gbmV3IE92ZXJsYXlDb250cm9sbGVyKCk7XG5cbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIGNoYXB0ZXI6IENoYXB0ZXJJZCA9IDE7XG4gIHByaXZhdGUgbWV0cmljczogVHJlYXN1cnlNZXRyaWNzID0gY3JlYXRlSW5pdGlhbE1ldHJpY3MoKTtcbiAgcHJpdmF0ZSBwb2xpY3k6IFBvbGljeVZhbHVlcyA9IGNyZWF0ZURlZmF1bHRQb2xpY3koKTtcbiAgcHJpdmF0ZSBzdGFtcHNDb2xsZWN0ZWQgPSAwO1xuICBwcml2YXRlIHZpY3Rvcnk6IGJvb2xlYW4gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzZWFsaW5nTG9jayA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RHYW1lcGFkQSA9IGZhbHNlO1xuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgLy8gV2FpdCBmb3Igb2ZmbGluZSBTcGVjdHJhbCAmIFNwYWNlTW9ubyBmb250cyBiZWZvcmUgUGhhc2VyIGNhbnZhcyB0ZXh0IGRyYXdzXG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbGJhY2sgaWYgZm9udHMgQVBJIHVuYXZhaWxhYmxlXG4gICAgfVxuXG4gICAgLy8gS2ljayBvZmYgYXVkaW8gYXNzZXQgcHJlbG9hZFxuICAgIHZvaWQgdGhpcy5hdWRpby5wcmVsb2FkKCk7XG4gICAgdGhpcy51aS5zZXRNdXRlSWNvbih0aGlzLmF1ZGlvLmlzTXV0ZWQoKSk7XG5cbiAgICB0aGlzLmRlc2tTY2VuZSA9IG5ldyBEZXNrU2NlbmUoKTtcbiAgICB0aGlzLmRlc2tTY2VuZS5zZXRDYWxsYmFja3Moe1xuICAgICAgb25Cb25kVGFwOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5UGFwZXJGbGlwKCk7XG4gICAgICB9LFxuICAgICAgb25Db2luVGFwOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q29pbnMoKTtcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBkcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgICB0aGlzLmdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyMxMjBkMDknLFxuICAgICAgc2NhbGU6IHtcbiAgICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICAgIH0sXG4gICAgICByZW5kZXI6IHtcbiAgICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICAgIHBpeGVsQXJ0OiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICBzY2VuZTogW3RoaXMuZGVza1NjZW5lXSxcbiAgICAgIGZwczoge1xuICAgICAgICB0YXJnZXQ6IDYwLFxuICAgICAgfSxcbiAgICAgIHJlc29sdXRpb246IGRwcixcbiAgICB9IGFzIFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcpO1xuXG4gICAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gICAgdGhpcy5nYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnVpLnNob3dUaXRsZSgpO1xuICAgIHRoaXMucmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTtcbiAgICB0aGlzLnN0YXJ0R2FtZXBhZExvb3AoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnVpLm9uKCdzdGFydCcsICgpID0+IHRoaXMuc3RhcnRHYW1lKCkpO1xuICAgIHRoaXMudWkub24oJ3BvbGljeUNoYW5nZScsIChrZXksIHZhbCkgPT4gdGhpcy5zZXRQb2xpY3koa2V5LCB2YWwpKTtcbiAgICB0aGlzLnVpLm9uKCdzZWFsQmlsbCcsICgpID0+IHRoaXMuc3VibWl0QmlsbCgpKTtcbiAgICB0aGlzLnVpLm9uKCduZXh0Q2hhcHRlcicsICgpID0+IHRoaXMubmV4dENoYXB0ZXIoKSk7XG4gICAgdGhpcy51aS5vbigncmVzdGFydCcsICgpID0+IHRoaXMucmVzdGFydCgpKTtcbiAgICB0aGlzLnVpLm9uKCd0b2dnbGVNdXRlJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMudWkuc2V0TXV0ZUljb24obXV0ZWQpO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIChFbnRlci9TcGFjZSB0byBzdGFydCBvciBhZHZhbmNlLCBNIHRvIG11dGUpXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnbScgfHwgZS5rZXkgPT09ICdNJykge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLnVpLnNldE11dGVJY29uKG11dGVkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInICYmIHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFbnRlcicgJiYgdGhpcy5zY3JlZW4gPT09ICdyZXNvbHV0aW9uJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMubmV4dENoYXB0ZXIoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRHYW1lcGFkTG9vcCgpOiB2b2lkIHtcbiAgICBjb25zdCBwb2xsID0gKCkgPT4ge1xuICAgICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgICBmb3IgKGNvbnN0IHBhZCBvZiBwYWRzKSB7XG4gICAgICAgIGlmICghcGFkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgcHJlc3NlZEEgPSBCb29sZWFuKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkKTtcbiAgICAgICAgaWYgKHByZXNzZWRBICYmICF0aGlzLmxhc3RHYW1lcGFkQSkge1xuICAgICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykgdGhpcy5zdGFydEdhbWUoKTtcbiAgICAgICAgICBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnN1Ym1pdEJpbGwoKTtcbiAgICAgICAgICBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3Jlc29sdXRpb24nKSB0aGlzLm5leHRDaGFwdGVyKCk7XG4gICAgICAgICAgZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHRoaXMucmVzdGFydCgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubGFzdEdhbWVwYWRBID0gcHJlc3NlZEE7XG4gICAgICB9XG4gICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUocG9sbCk7XG4gICAgfTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUocG9sbCk7XG4gIH1cblxuICBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheVBhcGVyRmxpcCgpO1xuXG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5jaGFwdGVyID0gMTtcbiAgICB0aGlzLm1ldHJpY3MgPSBjcmVhdGVJbml0aWFsTWV0cmljcygpO1xuICAgIHRoaXMucG9saWN5ID0gY3JlYXRlRGVmYXVsdFBvbGljeSgpO1xuICAgIHRoaXMuc3RhbXBzQ29sbGVjdGVkID0gMDtcbiAgICB0aGlzLnZpY3RvcnkgPSBudWxsO1xuICAgIHRoaXMuc2VhbGluZ0xvY2sgPSBmYWxzZTtcblxuICAgIHRoaXMuZGVza1NjZW5lPy5yZXNldERlc2soKTtcbiAgICB0aGlzLnVpLnNob3dQbGF5aW5nKCk7XG4gICAgdGhpcy51aS51cGRhdGVNZXRyaWNzKHRoaXMubWV0cmljcyk7XG4gICAgdGhpcy51aS5yZW5kZXJDaGFwdGVyKHRoaXMuY2hhcHRlciwgdGhpcy5wb2xpY3ksIHRoaXMubWV0cmljcyk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHNldFBvbGljeTxLIGV4dGVuZHMga2V5b2YgUG9saWN5VmFsdWVzPihrZXk6IEssIHZhbHVlOiBQb2xpY3lWYWx1ZXNbS10pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5wb2xpY3lba2V5XSA9IHZhbHVlO1xuICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlEaWFsVGljaygpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlRdWlsbCgpO1xuICAgIH1cbiAgICB0aGlzLmRlc2tTY2VuZT8ubnVkZ2VRdWlsbCgpO1xuICAgIHRoaXMudWkudXBkYXRlRm9yZWNhc3QodGhpcy5jaGFwdGVyLCB0aGlzLnBvbGljeSwgdGhpcy5tZXRyaWNzKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgc3VibWl0QmlsbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNlYWxpbmdMb2NrKSByZXR1cm47XG4gICAgdGhpcy5zZWFsaW5nTG9jayA9IHRydWU7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgY29uc3QgcmVzb2x1dGlvbiA9IGV2YWx1YXRlQ2hhcHRlcih0aGlzLmNoYXB0ZXIsIHRoaXMucG9saWN5LCB0aGlzLm1ldHJpY3MpO1xuICAgIGNvbnN0IG5leHRNZXRyaWNzID0gY2xhbXBNZXRyaWNzKHtcbiAgICAgIGNyZWRpdFJhdGluZzogdGhpcy5tZXRyaWNzLmNyZWRpdFJhdGluZyArIHJlc29sdXRpb24uZGVsdGFzLmNyZWRpdFJhdGluZyxcbiAgICAgIHNpbHZlclJlc2VydmVzOiB0aGlzLm1ldHJpY3Muc2lsdmVyUmVzZXJ2ZXMgKyByZXNvbHV0aW9uLmRlbHRhcy5zaWx2ZXJSZXNlcnZlcyxcbiAgICAgIGFncmFyaWFuU3VwcG9ydDogdGhpcy5tZXRyaWNzLmFncmFyaWFuU3VwcG9ydCArIHJlc29sdXRpb24uZGVsdGFzLmFncmFyaWFuU3VwcG9ydCxcbiAgICAgIGZyb250aWVyU3RhYmlsaXR5OiB0aGlzLm1ldHJpY3MuZnJvbnRpZXJTdGFiaWxpdHkgKyByZXNvbHV0aW9uLmRlbHRhcy5mcm9udGllclN0YWJpbGl0eSxcbiAgICB9KTtcbiAgICB0aGlzLm1ldHJpY3MgPSBuZXh0TWV0cmljcztcbiAgICBpZiAocmVzb2x1dGlvbi5wYXNzZWQpIHRoaXMuc3RhbXBzQ29sbGVjdGVkICs9IDE7XG5cbiAgICAvLyBUcmlnZ2VyIHRhY3RpbGUgZGVzayBhbmltYXRpb25zICYgYXVkaW9cbiAgICB0aGlzLmF1ZGlvLnBsYXlXYXhTZWFsKCk7XG4gICAgdGhpcy5kZXNrU2NlbmU/LnBsYXlTZWFsU3RhbXAodGhpcy5jaGFwdGVyLCByZXNvbHV0aW9uLnBhc3NlZCk7XG4gICAgdGhpcy5kZXNrU2NlbmU/LnN5bmNNZXRyaWNzKHRoaXMubWV0cmljcywgdHJ1ZSk7XG4gICAgdGhpcy51aS51cGRhdGVNZXRyaWNzKHRoaXMubWV0cmljcywgcmVzb2x1dGlvbi5kZWx0YXMpO1xuXG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHJlc29sdXRpb24ucGFzc2VkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUdhdmVsKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlXYXJuaW5nKCk7XG4gICAgICB9XG4gICAgICBpZiAoTWF0aC5hYnMocmVzb2x1dGlvbi5kZWx0YXMuc2lsdmVyUmVzZXJ2ZXMpID49IDEuMCkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDb2lucygpO1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBpbW1lZGlhdGUgY29sbGFwc2UgbG9zcyBjb25kaXRpb25zXG4gICAgICBjb25zdCBjb2xsYXBzZVJlYXNvbiA9IHRoaXMuY2hlY2tJbW1lZGlhdGVDb2xsYXBzZSgpO1xuICAgICAgaWYgKGNvbGxhcHNlUmVhc29uKSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICAgIHRoaXMuc2VhbGluZ0xvY2sgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5V2FybmluZygpO1xuICAgICAgICBjb25zdCBzdW1tYXJ5ID0gYnVpbGRFbmRTdW1tYXJ5KHRoaXMubWV0cmljcywgZmFsc2UsIGNvbGxhcHNlUmVhc29uKTtcbiAgICAgICAgdGhpcy51aS5zaG93RW5kU3VtbWFyeShzdW1tYXJ5LCB0aGlzLm1ldHJpY3MpO1xuICAgICAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHRoaXMuc2NyZWVuID0gJ3Jlc29sdXRpb24nO1xuICAgICAgdGhpcy5zZWFsaW5nTG9jayA9IGZhbHNlO1xuICAgICAgdGhpcy51aS5zaG93UmVzb2x1dGlvbihyZXNvbHV0aW9uLCB0aGlzLmNoYXB0ZXIgPT09IDUpO1xuICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICB9LCAzNDApO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0ltbWVkaWF0ZUNvbGxhcHNlKCk6IHN0cmluZyB8IG51bGwge1xuICAgIGlmICh0aGlzLm1ldHJpY3Muc2lsdmVyUmVzZXJ2ZXMgPD0gMCkge1xuICAgICAgcmV0dXJuICdUcmVhc3VyeSBEZWZhdWx0OiBTaWx2ZXIgcmVzZXJ2ZXMgZmVsbCB0byAkMC4wTSBhbmQgZmVkZXJhbCBib25kIGludGVyZXN0IHdlbnQgdW5wYWlkLic7XG4gICAgfVxuICAgIGlmICh0aGlzLm1ldHJpY3MuYWdyYXJpYW5TdXBwb3J0IDw9IDApIHtcbiAgICAgIHJldHVybiAnQ29uZ3Jlc3Npb25hbCBDb2xsYXBzZTogQWdyYXJpYW4gbGVhZGVycyB1bml0ZWQgdG8gaGFsdCBhbGwgVHJlYXN1cnkgbGVnaXNsYXRpb24uJztcbiAgICB9XG4gICAgaWYgKHRoaXMubWV0cmljcy5mcm9udGllclN0YWJpbGl0eSA8PSAwKSB7XG4gICAgICByZXR1cm4gJ0Zyb250aWVyIEluc3VycmVjdGlvbjogQXJtZWQgdGF4IHJlYmVsbGlvbiBvdmVyd2hlbG1lZCBmZWRlcmFsIGF1dGhvcml0eSBpbiB0aGUgd2VzdGVybiBjb3VudGllcy4nO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIG5leHRDaGFwdGVyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3Jlc29sdXRpb24nKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5UGFwZXJGbGlwKCk7XG5cbiAgICBpZiAodGhpcy5jaGFwdGVyID49IDUpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIGNvbnN0IHN1bW1hcnkgPSBidWlsZEVuZFN1bW1hcnkodGhpcy5tZXRyaWNzLCB0cnVlKTtcbiAgICAgIHRoaXMudmljdG9yeSA9IHN1bW1hcnkudmljdG9yeTtcbiAgICAgIGlmIChzdW1tYXJ5LnZpY3RvcnkpIHRoaXMuYXVkaW8ucGxheUdhdmVsKCk7XG4gICAgICBlbHNlIHRoaXMuYXVkaW8ucGxheVdhcm5pbmcoKTtcbiAgICAgIHRoaXMudWkuc2hvd0VuZFN1bW1hcnkoc3VtbWFyeSwgdGhpcy5tZXRyaWNzKTtcbiAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5jaGFwdGVyID0gKHRoaXMuY2hhcHRlciArIDEpIGFzIENoYXB0ZXJJZDtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnVpLnNob3dQbGF5aW5nKCk7XG4gICAgdGhpcy51aS5yZW5kZXJDaGFwdGVyKHRoaXMuY2hhcHRlciwgdGhpcy5wb2xpY3ksIHRoaXMubWV0cmljcyk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHJlc3RhcnQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTdGF0ZVNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCB5ZWFyID0gQ0hBUFRFUlNbdGhpcy5jaGFwdGVyIC0gMV0/LnllYXIgPz8gMTc5MDtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiB0aGlzLm1ldHJpY3MuY3JlZGl0UmF0aW5nICogMTAgKyBNYXRoLnJvdW5kKHRoaXMubWV0cmljcy5zaWx2ZXJSZXNlcnZlcyAqIDUpLFxuICAgICAgbGl2ZXM6IHRoaXMubWV0cmljcy5zaWx2ZXJSZXNlcnZlcyA+IDAgJiYgdGhpcy5tZXRyaWNzLmZyb250aWVyU3RhYmlsaXR5ID4gMCA/IDEgOiAwLFxuICAgICAgY2hhcHRlcjogdGhpcy5jaGFwdGVyLFxuICAgICAgeWVhcixcbiAgICAgIHN0YW1wc0NvbGxlY3RlZDogdGhpcy5zdGFtcHNDb2xsZWN0ZWQsXG4gICAgICBtZXRyaWNzOiB7IC4uLnRoaXMubWV0cmljcyB9LFxuICAgICAgY3JlZGl0VGllcjogZ2V0Q3JlZGl0VGllcih0aGlzLm1ldHJpY3MuY3JlZGl0UmF0aW5nKSxcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiAwLFxuICAgICAgICB5OiAwLFxuICAgICAgICBjcmVkaXRSYXRpbmc6IHRoaXMubWV0cmljcy5jcmVkaXRSYXRpbmcsXG4gICAgICAgIHNpbHZlclJlc2VydmVzOiB0aGlzLm1ldHJpY3Muc2lsdmVyUmVzZXJ2ZXMsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN5bmNXaW5kb3dTdGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlID0gdGhpcy5idWlsZFN0YXRlU25hcHNob3QoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZ2lzdGVyV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHRoaXMuYnVpbGRTdGF0ZVNuYXBzaG90KCksXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgaWYgKHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuZGVza1NjZW5lPy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuZ2FtZT8uc2NlbmUucGF1c2UoJ0Rlc2tTY2VuZScpO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmdhbWU/LnNjZW5lLnJlc3VtZSgnRGVza1NjZW5lJyk7XG4gICAgICB9LFxuICAgICAgc3RhcnRHYW1lOiAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpLFxuICAgICAgc3VibWl0QmlsbDogKCkgPT4gdGhpcy5zdWJtaXRCaWxsKCksXG4gICAgICBuZXh0Q2hhcHRlcjogKCkgPT4gdGhpcy5uZXh0Q2hhcHRlcigpLFxuICAgICAgcmVzdGFydDogKCkgPT4gdGhpcy5yZXN0YXJ0KCksXG4gICAgICBzZXRQb2xpY3k6IChrZXksIHZhbCkgPT4gdGhpcy5zZXRQb2xpY3koa2V5LCB2YWwpLFxuICAgIH07XG4gIH1cbn1cblxuY29uc3QgYXBwID0gbmV3IEZlZGVyYWxMZWRnZXJBcHAoKTtcbnZvaWQgYXBwLmluaXQoKTtcbiIsICJpbXBvcnQge1xuICBDaGFwdGVySWQsXG4gIENoYXB0ZXJSZXNvbHV0aW9uLFxuICBFbmRTdW1tYXJ5LFxuICBNZXRyaWNEZWx0YXMsXG4gIFBvbGljeVZhbHVlcyxcbiAgVHJlYXN1cnlNZXRyaWNzLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2hhcHRlck1ldGEge1xuICBpZDogQ2hhcHRlcklkO1xuICByb21hbjogc3RyaW5nO1xuICB5ZWFyOiBudW1iZXI7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGJyaWVmOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBDSEFQVEVSUzogQ2hhcHRlck1ldGFbXSA9IFtcbiAge1xuICAgIGlkOiAxLFxuICAgIHJvbWFuOiAnSScsXG4gICAgeWVhcjogMTc5MCxcbiAgICB0aXRsZTogJ0ZlZGVyYWwgQXNzdW1wdGlvbiBvZiBXYXIgRGVidHMnLFxuICAgIGJyaWVmOlxuICAgICAgJ1Jldm9sdXRpb25hcnkgV2FyIGJvbmRzIHRyYWRlIGF0IHN0ZWVwIGRpc2NvdW50cyBhbmQgZm9yZWlnbiBiYW5rcyByZWZ1c2UgbG9hbnMuIFNldCBib25kIGludGVyZXN0IGFuZCBmZWRlcmFsIHN0YXRlLWRlYnQgYXNzdW1wdGlvbiB0byByZXN0b3JlIHNvdmVyZWlnbiBjcmVkaXQgd2l0aG91dCBkcmFpbmluZyB0aGUgdmF1bHQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIHJvbWFuOiAnSUknLFxuICAgIHllYXI6IDE3OTAsXG4gICAgdGl0bGU6ICdUaGUgQ2FwaXRhbC1DaXR5IENvbXByb21pc2UnLFxuICAgIGJyaWVmOlxuICAgICAgJ1NvdXRoZXJuIGFncmFyaWFuIGxlYWRlcnNcdTIwMTR3aG9zZSBzdGF0ZXMgYWxyZWFkeSBwYWlkIG1vc3Qgd2FyIGRlYnRzXHUyMDE0YXJlIGJsb2NraW5nIGZlZGVyYWwgYXNzdW1wdGlvbiBpbiBDb25ncmVzcy4gTmVnb3RpYXRlIGEgZ3JhbmQgYmFyZ2FpbiB0byBzZWN1cmUgcGFzc2FnZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgcm9tYW46ICdJSUknLFxuICAgIHllYXI6IDE3OTEsXG4gICAgdGl0bGU6ICdDaGFydGVyaW5nIHRoZSBOYXRpb25hbCBCYW5rJyxcbiAgICBicmllZjpcbiAgICAgICdBIGNlbnRyYWwgYmFuayBjYW4gaG9sZCBmZWRlcmFsIGRlcG9zaXRzLCBpc3N1ZSBzdGFibGUgcGFwZXIgY3VycmVuY3ksIGFuZCBleHBhbmQgY3JlZGl0LiBDaG9vc2UgeW91ciBjb25zdGl0dXRpb25hbCBhcmd1bWVudCBhbmQgcHVibGljIHN1YnNjcmlwdGlvbiBjYXBpdGFsLicsXG4gIH0sXG4gIHtcbiAgICBpZDogNCxcbiAgICByb21hbjogJ0lWJyxcbiAgICB5ZWFyOiAxNzkyLFxuICAgIHRpdGxlOiAnUmV2ZW51ZSBUYXJpZmZzICYgRXhjaXNlIFRheGVzJyxcbiAgICBicmllZjpcbiAgICAgICdTZXJ2aWNpbmcgYXNzdW1lZCBib25kcyByZXF1aXJlcyBkZXBlbmRhYmxlIGFubnVhbCByZXZlbnVlLiBCYWxhbmNlIEF0bGFudGljIGN1c3RvbXMgdGFyaWZmcyBhZ2FpbnN0IGEgZG9tZXN0aWMgd2hpc2tleSBleGNpc2Ugd2l0aG91dCBpZ25pdGluZyB3ZXN0ZXJuIGZyb250aWVyIHVucmVzdC4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDUsXG4gICAgcm9tYW46ICdWJyxcbiAgICB5ZWFyOiAxNzk0LFxuICAgIHRpdGxlOiAnVGhlIFdoaXNrZXkgUmViZWxsaW9uIENyaXNpcycsXG4gICAgYnJpZWY6XG4gICAgICAnQXJtZWQgcmVzaXN0YW5jZSBoYXMgZXJ1cHRlZCBhY3Jvc3Mgd2VzdGVybiBQZW5uc3lsdmFuaWEgY291bnRpZXMhIFNpbXVsdGFuZW91c2x5IGNvbWJpbmUgZmlzY2FsIHJhdGUgcmVsaWVmLCBzdGF0ZSBtaWxpdGlhIGRlcGxveW1lbnQsIGFuZCBncmFpbi10cmFuc3BvcnQgc3Vic2lkaWVzIHRvIHByZXNlcnZlIHRoZSBVbmlvbi4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxNZXRyaWNzKCk6IFRyZWFzdXJ5TWV0cmljcyB7XG4gIHJldHVybiB7XG4gICAgY3JlZGl0UmF0aW5nOiAyOCxcbiAgICBzaWx2ZXJSZXNlcnZlczogMTIuMCxcbiAgICBhZ3JhcmlhblN1cHBvcnQ6IDU1LFxuICAgIGZyb250aWVyU3RhYmlsaXR5OiA3NCxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZURlZmF1bHRQb2xpY3koKTogUG9saWN5VmFsdWVzIHtcbiAgcmV0dXJuIHtcbiAgICBib25kSW50ZXJlc3RSYXRlOiA1LFxuICAgIGFzc3VtcHRpb25SYXRpbzogNzAsXG4gICAgcmVkZW1wdGlvbk1vZGU6ICdwYXInLFxuXG4gICAgY2FwaXRhbERlYWw6ICdwb3RvbWFjJyxcbiAgICB0ZW1wU2VhdENsYXVzZTogdHJ1ZSxcblxuICAgIGNvbnN0cnVjdGlvbk1vZGU6ICdiYWxhbmNlZCcsXG4gICAgYmFua0NhcGl0YWw6IDYsXG5cbiAgICBjdXN0b21zVGFyaWZmOiAxMyxcbiAgICB3aGlza2V5RXhjaXNlOiAxMixcbiAgICByZXZlbnVlQ3V0dGVyczogZmFsc2UsXG5cbiAgICBleGNpc2VSZWxpZWY6IDMwLFxuICAgIG1pbGl0aWFQb3N0dXJlOiAnZGVmZW5zaXZlX2d1YXJkJyxcbiAgICBncmFpblN1YnNpZHk6IDIuMCxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldENyZWRpdFRpZXIoY3JlZGl0OiBudW1iZXIpOiBzdHJpbmcge1xuICBpZiAoY3JlZGl0ID49IDg1KSByZXR1cm4gJ0FBQSBJbnRlcm5hdGlvbmFsJztcbiAgaWYgKGNyZWRpdCA+PSA3MCkgcmV0dXJuICdBQSBTb3ZlcmVpZ24nO1xuICBpZiAoY3JlZGl0ID49IDUyKSByZXR1cm4gJ1N0YWJsZSBDcmVkaXQnO1xuICBpZiAoY3JlZGl0ID49IDM0KSByZXR1cm4gJ0ZyYWdpbGUgQ3JlZGl0JztcbiAgcmV0dXJuICdSdWluZWQgQ3JlZGl0Jztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsYW1wTWV0cmljcyhtOiBUcmVhc3VyeU1ldHJpY3MpOiBUcmVhc3VyeU1ldHJpY3Mge1xuICByZXR1cm4ge1xuICAgIGNyZWRpdFJhdGluZzogTWF0aC5yb3VuZChNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIG0uY3JlZGl0UmF0aW5nKSkpLFxuICAgIHNpbHZlclJlc2VydmVzOiBNYXRoLnJvdW5kKE1hdGgubWF4KDAsIE1hdGgubWluKDMwLCBtLnNpbHZlclJlc2VydmVzKSkgKiAxMCkgLyAxMCxcbiAgICBhZ3JhcmlhblN1cHBvcnQ6IE1hdGgucm91bmQoTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBtLmFncmFyaWFuU3VwcG9ydCkpKSxcbiAgICBmcm9udGllclN0YWJpbGl0eTogTWF0aC5yb3VuZChNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIG0uZnJvbnRpZXJTdGFiaWxpdHkpKSksXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBldmFsdWF0ZUNoYXB0ZXIoXG4gIGNoYXB0ZXJJZDogQ2hhcHRlcklkLFxuICBwb2xpY3k6IFBvbGljeVZhbHVlcyxcbiAgY3VycmVudDogVHJlYXN1cnlNZXRyaWNzXG4pOiBDaGFwdGVyUmVzb2x1dGlvbiB7XG4gIGxldCBkZWx0YXM6IE1ldHJpY0RlbHRhcyA9IHtcbiAgICBjcmVkaXRSYXRpbmc6IDAsXG4gICAgc2lsdmVyUmVzZXJ2ZXM6IDAsXG4gICAgYWdyYXJpYW5TdXBwb3J0OiAwLFxuICAgIGZyb250aWVyU3RhYmlsaXR5OiAwLFxuICB9O1xuXG4gIGlmIChjaGFwdGVySWQgPT09IDEpIHtcbiAgICBjb25zdCByYXRlID0gcG9saWN5LmJvbmRJbnRlcmVzdFJhdGU7IC8vIDMuLjhcbiAgICBjb25zdCByYXRpbyA9IHBvbGljeS5hc3N1bXB0aW9uUmF0aW87IC8vIDAuLjEwMFxuICAgIGNvbnN0IHBhciA9IHBvbGljeS5yZWRlbXB0aW9uTW9kZSA9PT0gJ3Bhcic7XG5cbiAgICBjb25zdCBjcmVkaXRHYWluID1cbiAgICAgIE1hdGgucm91bmQoKHJhdGUgLSAyLjUpICogMy4yICsgKHJhdGlvIC8gMTAwKSAqIDE0ICsgKHBhciA/IDggOiAtNSkpO1xuICAgIGNvbnN0IHNpbHZlckNvc3QgPVxuICAgICAgTWF0aC5yb3VuZCgocmF0ZSAqIDAuNDIgKyAocmF0aW8gLyAxMDApICogMi40ICsgKHBhciA/IDEuMSA6IDAuMikpICogMTApIC8gMTA7XG4gICAgY29uc3Qgc3VwcG9ydERlbHRhID1cbiAgICAgIE1hdGgucm91bmQoLShyYXRpbyAvIDEwMCkgKiAxNiArIChwYXIgPyAtNSA6IDcpICsgKHJhdGUgPD0gNSA/IDMgOiAtMikpO1xuICAgIGNvbnN0IHN0YWJpbGl0eURlbHRhID0gcmF0ZSA+PSA3ID8gLTQgOiAwO1xuXG4gICAgZGVsdGFzID0ge1xuICAgICAgY3JlZGl0UmF0aW5nOiBjcmVkaXRHYWluLFxuICAgICAgc2lsdmVyUmVzZXJ2ZXM6IC1zaWx2ZXJDb3N0LFxuICAgICAgYWdyYXJpYW5TdXBwb3J0OiBzdXBwb3J0RGVsdGEsXG4gICAgICBmcm9udGllclN0YWJpbGl0eTogc3RhYmlsaXR5RGVsdGEsXG4gICAgfTtcblxuICAgIGNvbnN0IGhvbm9yZWQgPSBwYXIgJiYgcmF0aW8gPj0gNjA7XG4gICAgcmV0dXJuIHtcbiAgICAgIGNoYXB0ZXJJZCxcbiAgICAgIHBhc3NlZDogdHJ1ZSxcbiAgICAgIGhlYWRsaW5lOiBob25vcmVkXG4gICAgICAgID8gJ1dhciBCb25kcyBIb25vcmVkIGF0IEZ1bGwgUGFyJ1xuICAgICAgICA6ICdQYXJ0aWFsIERlYnQgUmVzdHJ1Y3R1cmluZyBFbmFjdGVkJyxcbiAgICAgIG5hcnJhdGl2ZTogaG9ub3JlZFxuICAgICAgICA/IGBEdXRjaCBhbmQgTG9uZG9uIGZpbmFuY2llcnMgcHJhaXNlIHRoZSBUcmVhc3VyeSdzIHBsZWRnZSB0byBob25vciB3YXIgYm9uZHMgYXQgJHtyYXRlfSUgaW50ZXJlc3Qgd2l0aCAke3JhdGlvfSUgc3RhdGUtZGVidCBhc3N1bXB0aW9uLiBCb25kIGNlcnRpZmljYXRlcyBzdXJnZSBpbiB2YWx1ZSBhY3Jvc3MgUGhpbGFkZWxwaGlhIGFuZCBBbXN0ZXJkYW0uYFxuICAgICAgICA6IGBZb3VyIGNhdXRpb3VzICR7cmF0aW99JSBhc3N1bXB0aW9uIHBsYW4gYXQgJHtyYXRlfSUgaW50ZXJlc3QgcHJlc2VydmVzIHNpbHZlciBidWxsaW9uLCB0aG91Z2ggaW50ZXJuYXRpb25hbCBsZW5kZXJzIHJlbWFpbiB3YXJ5IG9mIGRpc2NvdW50ZWQgcmVkZW1wdGlvbi5gLFxuICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICdIaXN0b3JpY2FsIE5vdGU6IFRoZSAxNzkwIFJlcG9ydCBvbiBQdWJsaWMgQ3JlZGl0IGFyZ3VlZCB0aGF0IGhvbm9yaW5nIFJldm9sdXRpb25hcnkgV2FyIGJvbmRzIGF0IGZhY2UgdmFsdWUgd291bGQgZXN0YWJsaXNoIGVuZHVyaW5nIG5hdGlvbmFsIGNyZWRpdC4nLFxuICAgICAgZGVsdGFzLFxuICAgICAgYm9uZEFjdGlvbjogJ2hvbm9yJyxcbiAgICB9O1xuICB9XG5cbiAgaWYgKGNoYXB0ZXJJZCA9PT0gMikge1xuICAgIGNvbnN0IGRlYWwgPSBwb2xpY3kuY2FwaXRhbERlYWw7XG4gICAgY29uc3QgdGVtcENsYXVzZSA9IHBvbGljeS50ZW1wU2VhdENsYXVzZTtcblxuICAgIGlmIChkZWFsID09PSAncG90b21hYycpIHtcbiAgICAgIGRlbHRhcyA9IHtcbiAgICAgICAgY3JlZGl0UmF0aW5nOiAxMSxcbiAgICAgICAgc2lsdmVyUmVzZXJ2ZXM6IHRlbXBDbGF1c2UgPyAtMS40IDogLTAuOSxcbiAgICAgICAgYWdyYXJpYW5TdXBwb3J0OiB0ZW1wQ2xhdXNlID8gMjIgOiAxNixcbiAgICAgICAgZnJvbnRpZXJTdGFiaWxpdHk6IDQsXG4gICAgICB9O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgY2hhcHRlcklkLFxuICAgICAgICBwYXNzZWQ6IHRydWUsXG4gICAgICAgIGhlYWRsaW5lOiAnVGhlIFBvdG9tYWMgUmVzaWRlbmNlIEFjdCBTZWFsZWQnLFxuICAgICAgICBuYXJyYXRpdmU6XG4gICAgICAgICAgJ092ZXIgYSBmYW1lZCBkaW5uZXItdGFibGUgbmVnb3RpYXRpb24sIGFncmFyaWFuIGxlYWRlcnMgYWdyZWUgdG8gYmFjayBmZWRlcmFsIGRlYnQgYXNzdW1wdGlvbiBpbiBleGNoYW5nZSBmb3IgcGxhY2luZyB0aGUgcGVybWFuZW50IG5hdGlvbmFsIGNhcGl0YWwgYWxvbmcgdGhlIFBvdG9tYWMgUml2ZXIuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICAgJ0hpc3RvcmljYWwgTm90ZTogVGhlIFJlc2lkZW5jZSBBY3Qgb2YgSnVseSAxNzkwIHNlY3VyZWQgU291dGhlcm4gdm90ZXMgZm9yIGRlYnQgYXNzdW1wdGlvbiB3aGlsZSBlc3RhYmxpc2hpbmcgdGhlIGZ1dHVyZSBEaXN0cmljdCBvZiBDb2x1bWJpYS4nLFxuICAgICAgICBkZWx0YXMsXG4gICAgICAgIGJvbmRBY3Rpb246ICdzZWFsJyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKGRlYWwgPT09ICdwaGlsYWRlbHBoaWFfcmViYXRlJykge1xuICAgICAgZGVsdGFzID0ge1xuICAgICAgICBjcmVkaXRSYXRpbmc6IDgsXG4gICAgICAgIHNpbHZlclJlc2VydmVzOiB0ZW1wQ2xhdXNlID8gLTMuNCA6IC0yLjgsXG4gICAgICAgIGFncmFyaWFuU3VwcG9ydDogdGVtcENsYXVzZSA/IDEyIDogOCxcbiAgICAgICAgZnJvbnRpZXJTdGFiaWxpdHk6IDIsXG4gICAgICB9O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgY2hhcHRlcklkLFxuICAgICAgICBwYXNzZWQ6IHRydWUsXG4gICAgICAgIGhlYWRsaW5lOiAnUGhpbGFkZWxwaGlhIFNlYXQgJiBTb3V0aGVybiBSZWJhdGVzJyxcbiAgICAgICAgbmFycmF0aXZlOlxuICAgICAgICAgICdEaXJlY3Qgc2lsdmVyIHJlYmF0ZXMgcGFjaWZ5IFZpcmdpbmlhIGFuZCBNYXJ5bGFuZCBkZWxlZ2F0aW9ucyBlbm91Z2ggdG8gY2xlYXIgdGhlIGFzc3VtcHRpb24gYmlsbCwgdGhvdWdoIHRoZSBUcmVhc3VyeSB2YXVsdCBmZWVscyB0aGUgaGVhdnkgYnVsbGlvbiBwYXlvdXQuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAgICAgJ0hpc3RvcmljYWwgTm90ZTogU3RhdGVzIHRoYXQgaGFkIGFscmVhZHkgcmV0aXJlZCB0aGVpciB3YXIgZGVidHMgZGVtYW5kZWQgZXF1aXRhYmxlIGNvbXBlbnNhdGlvbiBiZWZvcmUgY29uc2VudGluZyB0byBmZWRlcmFsIGFzc3VtcHRpb24uJyxcbiAgICAgICAgZGVsdGFzLFxuICAgICAgICBib25kQWN0aW9uOiAnc2VhbCcsXG4gICAgICB9O1xuICAgIH1cblxuICAgIC8vIHBhcnRpc2FuX3B1c2hcbiAgICBjb25zdCBuYXJyb3dQYXNzID0gY3VycmVudC5hZ3JhcmlhblN1cHBvcnQgPj0gMzU7XG4gICAgZGVsdGFzID0ge1xuICAgICAgY3JlZGl0UmF0aW5nOiBuYXJyb3dQYXNzID8gNiA6IC00LFxuICAgICAgc2lsdmVyUmVzZXJ2ZXM6IC0wLjQsXG4gICAgICBhZ3JhcmlhblN1cHBvcnQ6IC0xOCxcbiAgICAgIGZyb250aWVyU3RhYmlsaXR5OiAtOCxcbiAgICB9O1xuICAgIHJldHVybiB7XG4gICAgICBjaGFwdGVySWQsXG4gICAgICBwYXNzZWQ6IG5hcnJvd1Bhc3MsXG4gICAgICBoZWFkbGluZTogbmFycm93UGFzc1xuICAgICAgICA/ICdQYXJ0aXNhbiBWb3RlIEZvcmNlcyBBc3N1bXB0aW9uIEJpbGwnXG4gICAgICAgIDogJ0NvbmdyZXNzaW9uYWwgRGVhZGxvY2sgUmF0dGxlcyBNYXJrZXRzJyxcbiAgICAgIG5hcnJhdGl2ZTogbmFycm93UGFzc1xuICAgICAgICA/ICdOb3J0aGVybiBtZXJjaGFudCBkZWxlZ2F0ZXMgZm9yY2UgdGhlIGJpbGwgdGhyb3VnaCB3aXRob3V0IGEgY2FwaXRhbCBjb25jZXNzaW9uLCBzYXZpbmcgc2lsdmVyIGJ1dCBkZWVwZW5pbmcgYml0dGVyIHNlY3Rpb25hbCBtaXN0cnVzdCBpbiBDb25ncmVzcy4nXG4gICAgICAgIDogJ1dpdGhvdXQgU291dGhlcm4gc3VwcG9ydCwgdGhlIGRlYnQgYmlsbCBzdGFsbHMgaW4gYml0dGVyIGFjcmltb255XHUyMDE0c3Bvb2tpbmcgZm9yZWlnbiBib25kaG9sZGVycyBhbmQgZnJhY3R1cmluZyBjb25ncmVzc2lvbmFsIHVuaXR5LicsXG4gICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgJ0hpc3RvcmljYWwgTm90ZTogRWFybHkgcmVnaW9uYWwgZGl2aXNpb25zIG92ZXIgZGVidCBhbmQgcmVwcmVzZW50YXRpb24gbGFpZCB0aGUgZ3JvdW5kd29yayBmb3IgdGhlIG5hdGlvblx1MjAxOXMgZmlyc3QgcG9saXRpY2FsIHBhcnRpZXMuJyxcbiAgICAgIGRlbHRhcyxcbiAgICAgIGJvbmRBY3Rpb246ICdzZWFsJyxcbiAgICB9O1xuICB9XG5cbiAgaWYgKGNoYXB0ZXJJZCA9PT0gMykge1xuICAgIGNvbnN0IG1vZGUgPSBwb2xpY3kuY29uc3RydWN0aW9uTW9kZTtcbiAgICBjb25zdCBjYXAgPSBwb2xpY3kuYmFua0NhcGl0YWw7IC8vIDIuLjEwXG5cbiAgICBpZiAobW9kZSA9PT0gJ2xvb3NlJykge1xuICAgICAgZGVsdGFzID0ge1xuICAgICAgICBjcmVkaXRSYXRpbmc6IE1hdGgucm91bmQoMTIgKyBjYXAgKiAxLjEpLFxuICAgICAgICBzaWx2ZXJSZXNlcnZlczogTWF0aC5yb3VuZCgoY2FwICogMC40NSAtIDEuNSkgKiAxMCkgLyAxMCxcbiAgICAgICAgYWdyYXJpYW5TdXBwb3J0OiAtMTQsXG4gICAgICAgIGZyb250aWVyU3RhYmlsaXR5OiAtMyxcbiAgICAgIH07XG4gICAgICByZXR1cm4ge1xuICAgICAgICBjaGFwdGVySWQsXG4gICAgICAgIHBhc3NlZDogdHJ1ZSxcbiAgICAgICAgaGVhZGxpbmU6ICdOYXRpb25hbCBCYW5rIENoYXJ0ZXJlZCB2aWEgSW1wbGllZCBQb3dlcnMnLFxuICAgICAgICBuYXJyYXRpdmU6IGBJbnZva2luZyB0aGUgTmVjZXNzYXJ5IGFuZCBQcm9wZXIgQ2xhdXNlLCB5b3Ugc2VjdXJlIGEgMjAteWVhciBjaGFydGVyIGZvciBhICQke2NhcH1NIE5hdGlvbmFsIEJhbmsuIFB1YmxpYyBzdWJzY3JpcHRpb25zIHNlbGwgb3V0IGluIGhvdXJzLCBzZW5kaW5nIGludGVybmF0aW9uYWwgY3JlZGl0IHNvYXJpbmcgZGVzcGl0ZSBmaWVyY2UgYWdyYXJpYW4gb2JqZWN0aW9ucy5gLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgICAnSGlzdG9yaWNhbCBOb3RlOiBMb29zZSBjb25zdGl0dXRpb25hbCBjb25zdHJ1Y3Rpb24gYXJndWVkIHRoYXQgQ29uZ3Jlc3MgaG9sZHMgaW1wbGllZCBwb3dlcnMgbmVlZGVkIHRvIGV4ZWN1dGUgZW51bWVyYXRlZCBmaXNjYWwgZHV0aWVzLicsXG4gICAgICAgIGRlbHRhcyxcbiAgICAgICAgYm9uZEFjdGlvbjogJ2NoYXJ0ZXInLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICBpZiAobW9kZSA9PT0gJ2JhbGFuY2VkJykge1xuICAgICAgZGVsdGFzID0ge1xuICAgICAgICBjcmVkaXRSYXRpbmc6IE1hdGgucm91bmQoOSArIGNhcCAqIDAuODUpLFxuICAgICAgICBzaWx2ZXJSZXNlcnZlczogTWF0aC5yb3VuZCgoY2FwICogMC4zNSAtIDEuMikgKiAxMCkgLyAxMCxcbiAgICAgICAgYWdyYXJpYW5TdXBwb3J0OiAtNCxcbiAgICAgICAgZnJvbnRpZXJTdGFiaWxpdHk6IDIsXG4gICAgICB9O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgY2hhcHRlcklkLFxuICAgICAgICBwYXNzZWQ6IHRydWUsXG4gICAgICAgIGhlYWRsaW5lOiAnQ2hhcnRlcmVkIEJhbmsgd2l0aCBDb25ncmVzc2lvbmFsIE92ZXJzaWdodCcsXG4gICAgICAgIG5hcnJhdGl2ZTogYFlvdXIgYmFsYW5jZWQgJCR7Y2FwfU0gYmFuayBjaGFydGVyIGNhcHMgZmVkZXJhbCBlcXVpdHkgYXQgMjAlIGFuZCBpbnN0aXR1dGVzIHJlZ3VsYXIgVHJlYXN1cnkgYXVkaXRzLiBJbnZlc3RvcnMgZ2FpbiByZWxpYWJsZSBjdXJyZW5jeSB3aGlsZSBtb2RlcmF0ZSBhZ3JhcmlhbnMgYWNjZXB0IHRoZSBjb21wcm9taXNlLmAsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgICAgICdIaXN0b3JpY2FsIE5vdGU6IFRoZSBGaXJzdCBCYW5rIG9mIHRoZSBVbml0ZWQgU3RhdGVzIG9wZXJhdGVkIGFzIGEgcHVibGljLXByaXZhdGUgaW5zdGl0dXRpb24gaG9sZGluZyBmZWRlcmFsIGZ1bmRzIGFuZCBzdGFiaWxpemluZyBiYW5rbm90ZXMuJyxcbiAgICAgICAgZGVsdGFzLFxuICAgICAgICBib25kQWN0aW9uOiAnY2hhcnRlcicsXG4gICAgICB9O1xuICAgIH1cblxuICAgIC8vIHN0cmljdFxuICAgIGRlbHRhcyA9IHtcbiAgICAgIGNyZWRpdFJhdGluZzogLTYsXG4gICAgICBzaWx2ZXJSZXNlcnZlczogTWF0aC5yb3VuZCgoLTAuOCArIGNhcCAqIDAuMSkgKiAxMCkgLyAxMCxcbiAgICAgIGFncmFyaWFuU3VwcG9ydDogMTYsXG4gICAgICBmcm9udGllclN0YWJpbGl0eTogNCxcbiAgICB9O1xuICAgIHJldHVybiB7XG4gICAgICBjaGFwdGVySWQsXG4gICAgICBwYXNzZWQ6IHRydWUsXG4gICAgICBoZWFkbGluZTogJ1N0cmljdCBDb25zdHJ1Y3Rpb246IFN0YXRlIEJhbmtzIFByZXNlcnZlZCcsXG4gICAgICBuYXJyYXRpdmU6XG4gICAgICAgICdZaWVsZGluZyB0byBzdHJpY3QgY29uc3RpdHV0aW9uYWxpc3RzLCB5b3UgZm9yZWdvIGEgY2VudHJhbCBuYXRpb25hbCBiYW5rIGFuZCBkZXBvc2l0IGN1c3RvbXMgcmVjZWlwdHMgaW4gc3RhdGUtY2hhcnRlcmVkIGJhbmtzLiBBZ3JhcmlhbiBsZWFkZXJzIGFwcGxhdWQsIGJ1dCBmcmFnbWVudGVkIGJhbmtub3RlcyB3ZWFrZW4gZm9yZWlnbiBjcmVkaXQuJyxcbiAgICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgICAnSGlzdG9yaWNhbCBOb3RlOiBTdHJpY3QgY29uc3RydWN0aW9uaXN0cyBjb250ZW5kZWQgdGhhdCBhbnkgcG93ZXIgbm90IGV4cGxpY2l0bHkgZW51bWVyYXRlZCBpbiB0aGUgQ29uc3RpdHV0aW9uIGJlbG9uZ2VkIHRvIHRoZSBzdGF0ZXMuJyxcbiAgICAgIGRlbHRhcyxcbiAgICAgIGJvbmRBY3Rpb246ICdjaGFydGVyJyxcbiAgICB9O1xuICB9XG5cbiAgaWYgKGNoYXB0ZXJJZCA9PT0gNCkge1xuICAgIGNvbnN0IHRhcmlmZiA9IHBvbGljeS5jdXN0b21zVGFyaWZmOyAgIC8vIDUuLjI1JVxuICAgIGNvbnN0IGV4Y2lzZSA9IHBvbGljeS53aGlza2V5RXhjaXNlOyAgIC8vIDAuLjMwIGNlbnRzXG4gICAgY29uc3QgY3V0dGVycyA9IHBvbGljeS5yZXZlbnVlQ3V0dGVycztcblxuICAgIGNvbnN0IHRhcmlmZlJldiA9IHRhcmlmZiAqIDAuMjQ7XG4gICAgY29uc3QgZXhjaXNlUmV2ID0gZXhjaXNlICogMC4xNDtcbiAgICBjb25zdCBjdXR0ZXJCb251cyA9IGN1dHRlcnMgPyAxLjQgOiAwO1xuICAgIGNvbnN0IHNpbHZlckdhaW4gPSBNYXRoLnJvdW5kKCh0YXJpZmZSZXYgKyBleGNpc2VSZXYgKyBjdXR0ZXJCb251cyAtIDEuNikgKiAxMCkgLyAxMDtcblxuICAgIGNvbnN0IGNyZWRpdEdhaW4gPSBNYXRoLnJvdW5kKChzaWx2ZXJHYWluID49IDIuMCA/IDggOiBzaWx2ZXJHYWluID49IDAuNSA/IDQgOiAtNCkgKyAodGFyaWZmID49IDEwID8gMiA6IDApKTtcbiAgICBjb25zdCBzdXBwb3J0RGVsdGEgPSBNYXRoLnJvdW5kKFxuICAgICAgKHRhcmlmZiA+IDE2ID8gLSh0YXJpZmYgLSAxNikgKiAxLjMgOiAyKSArIChleGNpc2UgPiAxNCA/IC0oZXhjaXNlIC0gMTQpICogMC42IDogMilcbiAgICApO1xuICAgIC8vIEhlYXZ5IHdoaXNrZXkgZXhjaXNlIHNwYXJrcyBmcm9udGllciByZXNpc3RhbmNlIVxuICAgIGNvbnN0IGV4Y2lzZVBhaW4gPSBleGNpc2UgPiAxMCA/IChleGNpc2UgLSAxMCkgKiAyLjEgOiAwO1xuICAgIGNvbnN0IHN0YWJpbGl0eURlbHRhID0gTWF0aC5yb3VuZCgtZXhjaXNlUGFpbiAtIChjdXR0ZXJzID8gMTAgOiAwKSArIChleGNpc2UgPD0gOCA/IDYgOiAwKSk7XG5cbiAgICBkZWx0YXMgPSB7XG4gICAgICBjcmVkaXRSYXRpbmc6IGNyZWRpdEdhaW4sXG4gICAgICBzaWx2ZXJSZXNlcnZlczogc2lsdmVyR2FpbixcbiAgICAgIGFncmFyaWFuU3VwcG9ydDogc3VwcG9ydERlbHRhLFxuICAgICAgZnJvbnRpZXJTdGFiaWxpdHk6IHN0YWJpbGl0eURlbHRhLFxuICAgIH07XG5cbiAgICBjb25zdCBoYXJzaEV4Y2lzZSA9IGV4Y2lzZSA+PSAxNiB8fCBzdGFiaWxpdHlEZWx0YSA8PSAtMTg7XG4gICAgcmV0dXJuIHtcbiAgICAgIGNoYXB0ZXJJZCxcbiAgICAgIHBhc3NlZDogdHJ1ZSxcbiAgICAgIGhlYWRsaW5lOiBoYXJzaEV4Y2lzZVxuICAgICAgICA/ICdUYXJpZmYgJiBTdGVlcCBXaGlza2V5IEV4Y2lzZSBTcGFyayBPdXRyYWdlJ1xuICAgICAgICA6ICdCYWxhbmNlZCBSZXZlbnVlIEFjdCBSZXBsZW5pc2hlcyB0aGUgVmF1bHQnLFxuICAgICAgbmFycmF0aXZlOiBoYXJzaEV4Y2lzZVxuICAgICAgICA/IGBDdXN0b21zIGR1dGllcyAoJHt0YXJpZmZ9JSkgYW5kIGEgc3RlZXAgJHtleGNpc2V9XHUwMEEyL2dhbCB3aGlza2V5IGV4Y2lzZSBzd2VsbCBzaWx2ZXIgcmVzZXJ2ZXMgYnkgJHtzaWx2ZXJHYWluID49IDAgPyAnKycgOiAnJ30kJHtzaWx2ZXJHYWluLnRvRml4ZWQoMSl9TSwgYnV0IHdlc3Rlcm4gZ3JhaW4gZmFybWVycyBkZW5vdW5jZSB0aGUgdGF4IGFzIHJ1aW5vdXMhYFxuICAgICAgICA6IGBZb3VyICR7dGFyaWZmfSUgY3VzdG9tcyB0YXJpZmYgcGFpcmVkIHdpdGggYSBtb2RlcmF0ZSAke2V4Y2lzZX1cdTAwQTIvZ2FsIGV4Y2lzZSBhZGRzICR7c2lsdmVyR2FpbiA+PSAwID8gJysnIDogJyd9JCR7c2lsdmVyR2Fpbi50b0ZpeGVkKDEpfU0gdG8gdGhlIHZhdWx0IHdoaWxlIGtlZXBpbmcgZnJvbnRpZXIgZGlzY29udGVudCBtYW5hZ2VhYmxlLmAsXG4gICAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICAgJ0hpc3RvcmljYWwgTm90ZTogQmVjYXVzZSBzaGlwcGluZyByYXcgZ3JhaW4gYWNyb3NzIHRoZSBBcHBhbGFjaGlhbnMgd2FzIGNvc3RseSwgZnJvbnRpZXIgZmFybWVycyBkaXN0aWxsZWQgc3VycGx1cyBncmFpbiBpbnRvIHdoaXNrZXlcdTIwMTRtYWtpbmcgdGhlIDE3OTEgZXhjaXNlIGRlZXBseSByZXNlbnRlZC4nLFxuICAgICAgZGVsdGFzLFxuICAgICAgYm9uZEFjdGlvbjogJ3RhcmlmZicsXG4gICAgfTtcbiAgfVxuXG4gIC8vIENoYXB0ZXIgNTogV2hpc2tleSBSZWJlbGxpb24gQ3Jpc2lzXG4gIGNvbnN0IHJlbGllZiA9IHBvbGljeS5leGNpc2VSZWxpZWY7ICAgICAvLyAwLi42MCVcbiAgY29uc3QgbWlsaXRpYSA9IHBvbGljeS5taWxpdGlhUG9zdHVyZTtcbiAgY29uc3Qgc3Vic2lkeSA9IHBvbGljeS5ncmFpblN1YnNpZHk7ICAgIC8vIDAuLjQgKCRNKVxuXG4gIC8vIFJlYmVsbGlvbiBzZXZlcml0eSBzY2FsZXMgaWYgZnJvbnRpZXIgc3RhYmlsaXR5IGlzIGFscmVhZHkgbG93XG4gIGNvbnN0IHNldmVyaXR5UGVuYWx0eSA9IGN1cnJlbnQuZnJvbnRpZXJTdGFiaWxpdHkgPCA0NSA/IDEyIDogY3VycmVudC5mcm9udGllclN0YWJpbGl0eSA8IDYwID8gNiA6IDA7XG5cbiAgbGV0IG1pbGl0aWFDcmVkaXQgPSAwO1xuICBsZXQgbWlsaXRpYVNpbHZlciA9IDA7XG4gIGxldCBtaWxpdGlhU3VwcG9ydCA9IDA7XG4gIGxldCBtaWxpdGlhU3RhYmlsaXR5ID0gMDtcblxuICBpZiAobWlsaXRpYSA9PT0gJ3N0YW5kX2Rvd24nKSB7XG4gICAgbWlsaXRpYUNyZWRpdCA9IC0xMDtcbiAgICBtaWxpdGlhU2lsdmVyID0gMDtcbiAgICBtaWxpdGlhU3VwcG9ydCA9IDY7XG4gICAgbWlsaXRpYVN0YWJpbGl0eSA9IC0xMjtcbiAgfSBlbHNlIGlmIChtaWxpdGlhID09PSAnZGVmZW5zaXZlX2d1YXJkJykge1xuICAgIG1pbGl0aWFDcmVkaXQgPSA2O1xuICAgIG1pbGl0aWFTaWx2ZXIgPSAtMS42O1xuICAgIG1pbGl0aWFTdXBwb3J0ID0gMDtcbiAgICBtaWxpdGlhU3RhYmlsaXR5ID0gMTA7XG4gIH0gZWxzZSB7XG4gICAgLy8gZmVkZXJhbF9tYXJjaFxuICAgIG1pbGl0aWFDcmVkaXQgPSAxMztcbiAgICBtaWxpdGlhU2lsdmVyID0gLTMuMDtcbiAgICBtaWxpdGlhU3VwcG9ydCA9IHN1YnNpZHkgPj0gMS41IHx8IHJlbGllZiA+PSAyNSA/IC0zIDogLTE0O1xuICAgIG1pbGl0aWFTdGFiaWxpdHkgPSBzdWJzaWR5ID49IDEuNSA/IDE4IDogNjtcbiAgfVxuXG4gIGNvbnN0IHJlbGllZlNpbHZlciA9IC0ocmVsaWVmIC8gNjApICogMi4yO1xuICBjb25zdCByZWxpZWZTdGFiaWxpdHkgPSBNYXRoLnJvdW5kKChyZWxpZWYgLyA2MCkgKiAxOCk7XG4gIGNvbnN0IHJlbGllZlN1cHBvcnQgPSBNYXRoLnJvdW5kKChyZWxpZWYgLyA2MCkgKiA4KTtcblxuICBjb25zdCBzdWJzaWR5U2lsdmVyID0gLXN1YnNpZHk7XG4gIGNvbnN0IHN1YnNpZHlTdGFiaWxpdHkgPSBNYXRoLnJvdW5kKHN1YnNpZHkgKiA2LjUpO1xuICBjb25zdCBzdWJzaWR5U3VwcG9ydCA9IE1hdGgucm91bmQoc3Vic2lkeSAqIDQuMCk7XG5cbiAgY29uc3QgdG90YWxTaWx2ZXIgPSBNYXRoLnJvdW5kKChtaWxpdGlhU2lsdmVyICsgcmVsaWVmU2lsdmVyICsgc3Vic2lkeVNpbHZlcikgKiAxMCkgLyAxMDtcbiAgY29uc3QgdG90YWxTdGFiaWxpdHkgPSBtaWxpdGlhU3RhYmlsaXR5ICsgcmVsaWVmU3RhYmlsaXR5ICsgc3Vic2lkeVN0YWJpbGl0eSAtIHNldmVyaXR5UGVuYWx0eTtcbiAgY29uc3QgdG90YWxTdXBwb3J0ID0gbWlsaXRpYVN1cHBvcnQgKyByZWxpZWZTdXBwb3J0ICsgc3Vic2lkeVN1cHBvcnQ7XG4gIGNvbnN0IHRvdGFsQ3JlZGl0ID0gbWlsaXRpYUNyZWRpdCArIChzdWJzaWR5ID49IDEuMCAmJiByZWxpZWYgPj0gMjAgPyA0IDogMCk7XG5cbiAgZGVsdGFzID0ge1xuICAgIGNyZWRpdFJhdGluZzogdG90YWxDcmVkaXQsXG4gICAgc2lsdmVyUmVzZXJ2ZXM6IHRvdGFsU2lsdmVyLFxuICAgIGFncmFyaWFuU3VwcG9ydDogdG90YWxTdXBwb3J0LFxuICAgIGZyb250aWVyU3RhYmlsaXR5OiB0b3RhbFN0YWJpbGl0eSxcbiAgfTtcblxuICBjb25zdCBiYWxhbmNlZCA9IG1pbGl0aWEgIT09ICdzdGFuZF9kb3duJyAmJiAocmVsaWVmID49IDIwIHx8IHN1YnNpZHkgPj0gMS41KTtcbiAgcmV0dXJuIHtcbiAgICBjaGFwdGVySWQsXG4gICAgcGFzc2VkOiBiYWxhbmNlZCxcbiAgICBoZWFkbGluZTogYmFsYW5jZWRcbiAgICAgID8gJ1JlYmVsbGlvbiBRdWVsbGVkIFRocm91Z2ggUmVzb2x2ZSAmIERpcGxvbWFjeSdcbiAgICAgIDogbWlsaXRpYSA9PT0gJ3N0YW5kX2Rvd24nXG4gICAgICAgID8gJ0ZlZGVyYWwgQXV0aG9yaXR5IEZhbHRlcnMgb24gdGhlIEZyb250aWVyJ1xuICAgICAgICA6ICdGb3JjZSBSZXN0b3JlcyBPcmRlciBBbWlkIEZyb250aWVyIFJlc2VudG1lbnQnLFxuICAgIG5hcnJhdGl2ZTogYmFsYW5jZWRcbiAgICAgID8gYFBhaXJpbmcgJHttaWxpdGlhID09PSAnZmVkZXJhbF9tYXJjaCcgPyAnYSBmZWRlcmFsaXplZCBtaWxpdGlhIG1hcmNoJyA6ICdkZWZlbnNpdmUgbWlsaXRpYSBndWFyZHMnfSB3aXRoICR7cmVsaWVmfSUgZXhjaXNlIHJlbGllZiBhbmQgJCR7c3Vic2lkeS50b0ZpeGVkKDEpfU0gaW4gZ3JhaW4tdHJhbnNwb3J0IHN1YnNpZGllcyBwZXJzdWFkZXMgZnJvbnRpZXIgZW52b3lzIHRvIGxheSBkb3duIGFybXMgd2l0aG91dCBibG9vZHNoZWQuYFxuICAgICAgOiBtaWxpdGlhID09PSAnc3RhbmRfZG93bidcbiAgICAgICAgPyAnV2l0aCBubyBtaWxpdGlhIGRlcGxveWVkLCB0YXggcmViZWxzIGRlZnkgZmVkZXJhbCBjb3VydHNcdTIwMTRzaGFraW5nIEV1cm9wZWFuIGNvbmZpZGVuY2UgaW4gdGhlIHlvdW5nIFJlcHVibGljXHUyMDE5cyBhYmlsaXR5IHRvIGVuZm9yY2UgaXRzIGxhd3MuJ1xuICAgICAgICA6ICdGZWRlcmFsaXplZCB0cm9vcHMgZGlzcGVyc2UgdGhlIHJlYmVscyBhbmQgdXBob2xkIGNvbnN0aXR1dGlvbmFsIGxhdywgdGhvdWdoIGhhcnNoIHRlcm1zIHdpdGhvdXQgZ3JhaW4gc3Vic2lkaWVzIGxlYXZlIGxpbmdlcmluZyBwb2xpdGljYWwgd291bmRzLicsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnSGlzdG9yaWNhbCBOb3RlOiBJbiAxNzk0LCB0aGUgZmVkZXJhbCBnb3Zlcm5tZW50IHByb3ZlZCBpdCBjb3VsZCBlbmZvcmNlIGNvbmdyZXNzaW9uYWwgbGF3cyBieSBtb2JpbGl6aW5nIHN0YXRlIG1pbGl0aWFzIGFsb25nc2lkZSBwZWFjZSBjb21taXNzaW9uZXJzLicsXG4gICAgZGVsdGFzLFxuICAgIGJvbmRBY3Rpb246ICdjcmlzaXMnLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRFbmRTdW1tYXJ5KFxuICBtZXRyaWNzOiBUcmVhc3VyeU1ldHJpY3MsXG4gIGNvbXBsZXRlZEFsbDogYm9vbGVhbixcbiAgbG9zc1JlYXNvbj86IHN0cmluZ1xuKTogRW5kU3VtbWFyeSB7XG4gIGlmIChsb3NzUmVhc29uKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgZ3JhZGU6ICdGJyxcbiAgICAgIHRpdGxlOiAnVHJlYXN1cnkgQ29sbGFwc2UnLFxuICAgICAgdGllckxhYmVsOiBnZXRDcmVkaXRUaWVyKG1ldHJpY3MuY3JlZGl0UmF0aW5nKSxcbiAgICAgIHN1YnRpdGxlOiBsb3NzUmVhc29uLFxuICAgICAgbG9zc1JlYXNvbixcbiAgICAgIGVwaWxvZ3VlOlxuICAgICAgICAnV2l0aG91dCBzdGFibGUgcmVzZXJ2ZXMsIGNvbmdyZXNzaW9uYWwgYmFja2luZywgYW5kIGRvbWVzdGljIHBlYWNlLCB0aGUgUmVwdWJsaWNcdTIwMTlzIGZpcnN0IGZpbmFuY2lhbCBhcmNoaXRlY3R1cmUgZmFsdGVyZWQuIFJldmlldyB0aGUgYmFsYW5jZSBiZXR3ZWVuIGhvbm9yaW5nIHdhciBib25kcywgc2VjdXJpbmcgcmVnaW9uYWwgY29tcHJvbWlzZXMsIGFuZCBtb2RlcmF0aW5nIGV4Y2lzZSB0YXhlcyBiZWZvcmUgb3BlbmluZyBhIGZyZXNoIGxlZGdlci4nLFxuICAgIH07XG4gIH1cblxuICBjb25zdCBjcmVkaXQgPSBtZXRyaWNzLmNyZWRpdFJhdGluZztcbiAgY29uc3Qgc3RhYiA9IG1ldHJpY3MuZnJvbnRpZXJTdGFiaWxpdHk7XG4gIGNvbnN0IHN1cHAgPSBtZXRyaWNzLmFncmFyaWFuU3VwcG9ydDtcbiAgY29uc3Qgc2lsdmVyID0gbWV0cmljcy5zaWx2ZXJSZXNlcnZlcztcblxuICBpZiAoY29tcGxldGVkQWxsICYmIGNyZWRpdCA+PSA4NSAmJiBzdGFiID49IDQ1ICYmIHNpbHZlciA+IDApIHtcbiAgICByZXR1cm4ge1xuICAgICAgdmljdG9yeTogdHJ1ZSxcbiAgICAgIGdyYWRlOiAnUycsXG4gICAgICB0aXRsZTogJ1RyaXVtcGggb2YgdGhlIEZlZGVyYWwgTGVkZ2VyJyxcbiAgICAgIHRpZXJMYWJlbDogJ0FBQSBJbnRlcm5hdGlvbmFsIENyZWRpdCcsXG4gICAgICBzdWJ0aXRsZTogJ1UuUy4gVHJlYXN1cnkgYm9uZHMgbm93IHRyYWRlIGFib3ZlIHBhciBpbiBBbXN0ZXJkYW0gJiBMb25kb24hJyxcbiAgICAgIGVwaWxvZ3VlOlxuICAgICAgICAnQnkgMTc5NSwgeW91ciBib2xkIGFzc3VtcHRpb24gb2Ygc3RhdGUgd2FyIGRlYnRzLCBkaXBsb21hdGljIFBvdG9tYWMgY29tcHJvbWlzZSwgcHJ1ZGVudCBOYXRpb25hbCBCYW5rIGNoYXJ0ZXIsIGFuZCBiYWxhbmNlZCBXaGlza2V5IFJlYmVsbGlvbiBzZXR0bGVtZW50IHRyYW5zZm9ybWVkIGEgYmFua3J1cHQgY29uZmVkZXJhdGlvbiBpbnRvIGEgcHJlbWllciBzb3ZlcmVpZ24gYm9ycm93ZXIuJyxcbiAgICB9O1xuICB9XG5cbiAgaWYgKGNvbXBsZXRlZEFsbCAmJiBjcmVkaXQgPj0gNjUgJiYgc3RhYiA+PSAzNSAmJiBzaWx2ZXIgPiAwKSB7XG4gICAgY29uc3QgZ3JhZGUgPSBjcmVkaXQgPj0gNzYgJiYgc3VwcCA+PSA0NSA/ICdBJyA6ICdCJztcbiAgICByZXR1cm4ge1xuICAgICAgdmljdG9yeTogdHJ1ZSxcbiAgICAgIGdyYWRlLFxuICAgICAgdGl0bGU6ICdOYXRpb25hbCBDcmVkaXQgUmVzdG9yZWQnLFxuICAgICAgdGllckxhYmVsOiBnZXRDcmVkaXRUaWVyKGNyZWRpdCksXG4gICAgICBzdWJ0aXRsZTogJ1RoZSBFYXJseSBSZXB1YmxpYyBlbnRlcnMgMTc5NSBzb2x2ZW50LCB1bml0ZWQsIGFuZCByZXNwZWN0ZWQgYWJyb2FkLicsXG4gICAgICBlcGlsb2d1ZTpcbiAgICAgICAgJ1lvdXIgVHJlYXN1cnkgcHJvZ3JhbSBzdGFiaWxpemVkIHB1YmxpYyBmaW5hbmNlLCBlc3RhYmxpc2hlZCBmZWRlcmFsIHJldmVudWUsIGFuZCBwcmVzZXJ2ZWQgY29uc3RpdHV0aW9uYWwgb3JkZXIgdGhyb3VnaCB0aGUgMTc5NCBmcm9udGllciBjcmlzaXMuIEV1cm9wZWFuIGNhcGl0YWwgbm93IGZsb3dzIHN0ZWFkaWx5IGludG8gQW1lcmljYW4gY29tbWVyY2UuJyxcbiAgICB9O1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICB2aWN0b3J5OiBmYWxzZSxcbiAgICBncmFkZTogJ0MnLFxuICAgIHRpdGxlOiAnQSBGcmFnaWxlIFJlcHVibGljJyxcbiAgICB0aWVyTGFiZWw6IGdldENyZWRpdFRpZXIoY3JlZGl0KSxcbiAgICBzdWJ0aXRsZTogJ1lvdSByZWFjaGVkIDE3OTUsIGJ1dCBuYXRpb25hbCBjcmVkaXQgb3IgZnJvbnRpZXIgcGVhY2UgcmVtYWlucyB0b28gd2Vhay4nLFxuICAgIGVwaWxvZ3VlOlxuICAgICAgJ0FsdGhvdWdoIHRoZSBUcmVhc3VyeSBhdm9pZGVkIG91dHJpZ2h0IGRlZmF1bHQsIGhlc2l0YW50IGRlYnQgcG9saWN5IG9yIGxpbmdlcmluZyBmcm9udGllciB1bnJlc3QgcHJldmVudGVkIHRoZSBVbml0ZWQgU3RhdGVzIGZyb20gYWNoaWV2aW5nIHN0cm9uZyBpbnRlcm5hdGlvbmFsIGNyZWRpdCAoNjUrIENyZWRpdCAmIDM1KyBGcm9udGllciBTdGFiaWxpdHkgcmVxdWlyZWQpLiBUcnkgYW5vdGhlciB0ZXJtIHRvIGVhcm4gQUFBIHN0YW5kaW5nIScsXG4gIH07XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgZ2V0Q3JlZGl0VGllciB9IGZyb20gJy4uL2RhdGEvY2hhcHRlcnMnO1xuaW1wb3J0IHsgVHJlYXN1cnlNZXRyaWNzIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIERlc2tDYWxsYmFja3Mge1xuICBvbkJvbmRUYXA/OiAoKSA9PiB2b2lkO1xuICBvbkNvaW5UYXA/OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgRGVza1NjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBiZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsYW1wR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgbGVkZ2VyITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGxlZGdlclNlYWxzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuXG4gIHByaXZhdGUgZGlhbENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgZGlhbEZhY2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZGlhbE5lZWRsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBkaWFsU2NvcmVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgZGlhbFRpZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBjb2luQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBjb2luU3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBjb2luTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICBwcml2YXRlIGJvbmRDb250YWluZXJzOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyW10gPSBbXTtcbiAgcHJpdmF0ZSBib25kU2VhbHM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG5cbiAgcHJpdmF0ZSBxdWlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzdGFtcFNlYWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc3RhbXBHbG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgcHJpdmF0ZSBzcGFya0VtaXR0ZXI/OiBQaGFzZXIuR2FtZU9iamVjdHMuUGFydGljbGVzLlBhcnRpY2xlRW1pdHRlcjtcbiAgcHJpdmF0ZSBkdXN0TW90ZXM6IHsgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBwaGFzZTogbnVtYmVyIH1bXSA9IFtdO1xuXG4gIHByaXZhdGUgY3VycmVudENyZWRpdCA9IDI4O1xuICBwcml2YXRlIGRpc3BsYXllZENyZWRpdCA9IDI4O1xuICBwcml2YXRlIGN1cnJlbnRTaWx2ZXIgPSAxMi4wO1xuICBwcml2YXRlIHNlYWxzRWFybmVkID0gMDtcbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBpc1JlYWR5ID0gZmFsc2U7XG4gIHByaXZhdGUgY2FsbGJhY2tzOiBEZXNrQ2FsbGJhY2tzID0ge307XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignRGVza1NjZW5lJyk7XG4gIH1cblxuICBzZXRDYWxsYmFja3MoY2I6IERlc2tDYWxsYmFja3MpOiB2b2lkIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNiO1xuICB9XG5cbiAgaW5pdCgpOiB2b2lkIHtcbiAgICB0aGlzLmxlZGdlclNlYWxzID0gW107XG4gICAgdGhpcy5jb2luU3ByaXRlcyA9IFtdO1xuICAgIHRoaXMuYm9uZENvbnRhaW5lcnMgPSBbXTtcbiAgICB0aGlzLmJvbmRTZWFscyA9IFtdO1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG4gICAgdGhpcy5zZWFsc0Vhcm5lZCA9IDA7XG4gICAgdGhpcy5jdXJyZW50Q3JlZGl0ID0gMjg7XG4gICAgdGhpcy5kaXNwbGF5ZWRDcmVkaXQgPSAyODtcbiAgICB0aGlzLmN1cnJlbnRTaWx2ZXIgPSAxMi4wO1xuICAgIHRoaXMuc2ltVGltZSA9IDA7XG4gICAgdGhpcy5pc1JlYWR5ID0gZmFsc2U7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgndHJlYXN1cnlfZGVzaycsICdhc3NldHMvYmFja2dyb3VuZHMvdHJlYXN1cnlfZGVzay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xlZGdlcl9ib29rJywgJ2Fzc2V0cy9zcHJpdGVzL2xlZGdlcl9ib29rLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYm9uZF9jZXJ0aWZpY2F0ZScsICdhc3NldHMvc3ByaXRlcy9ib25kX2NlcnRpZmljYXRlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY3JlZGl0X2RpYWwnLCAnYXNzZXRzL3Nwcml0ZXMvY3JlZGl0X2RpYWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXhfc2VhbCcsICdhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NpbHZlcl9jb2lucycsICdhc3NldHMvc3ByaXRlcy9zaWx2ZXJfY29pbnMucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdxdWlsbF9pbmt3ZWxsJywgJ2Fzc2V0cy9zcHJpdGVzL3F1aWxsX2lua3dlbGwucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gUHJvY2VkdXJhbCBnb2xkZW4gaW5rIHNwYXJrIHBhcnRpY2xlIHRleHR1cmUgKGd1YXJkIGFjcm9zcyByZXN0YXJ0cylcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdnb2xkX3NwYXJrJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmU2OTksIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKDgsIDgsIDcpO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOSk7XG4gICAgICBnLmZpbGxDaXJjbGUoOCwgOCwgMyk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnZ29sZF9zcGFyaycsIDE2LCAxNik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIGRlc2tcbiAgICB0aGlzLmJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3RyZWFzdXJ5X2Rlc2snKS5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIFN1YnRsZSB3YXJtIGNhbmRsZWxpZ2h0IGdsb3dcbiAgICB0aGlzLmxhbXBHbG93ID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoMCwgMCwgMjYwLCAweGZmZDI3ZCwgMC4xKVxuICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpO1xuXG4gICAgLy8gMi4gT3BlbiBFbWVyYWxkIFRyZWFzdXJ5IExlZGdlciBCb29rXG4gICAgdGhpcy5sZWRnZXIgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbGVkZ2VyX2Jvb2snKS5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIFByZS1jcmVhdGUgNSBzZWFsIHNsb3RzIG9uIHRoZSBsZWRnZXIgcGFnZXMgKGhpZGRlbiB1bnRpbCBiaWxscyBwYXNzKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNTsgaSsrKSB7XG4gICAgICBjb25zdCBzID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3dheF9zZWFsJykuc2V0T3JpZ2luKDAuNSkuc2V0QWxwaGEoMCkuc2V0RGVwdGgoMTIpO1xuICAgICAgdGhpcy5sZWRnZXJTZWFscy5wdXNoKHMpO1xuICAgIH1cblxuICAgIC8vIDMuIEZhbiBvZiAzIEVuZ3JhdmVkIFdhciBCb25kIENlcnRpZmljYXRlcyAodGFwcGFibGUpXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoOCArIGkpO1xuICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsICdib25kX2NlcnRpZmljYXRlJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBjb25zdCBtaW5pU2VhbCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSg0MiwgMjQsICd3YXhfc2VhbCcpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0U2NhbGUoMC4yNClcbiAgICAgICAgLnNldEFscGhhKDApO1xuICAgICAgYy5hZGQoW2ltZywgbWluaVNlYWxdKTtcbiAgICAgIGltZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZmxpcEJvbmQoaSk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQm9uZFRhcD8uKCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuYm9uZENvbnRhaW5lcnMucHVzaChjKTtcbiAgICAgIHRoaXMuYm9uZFNlYWxzLnB1c2gobWluaVNlYWwpO1xuICAgIH1cblxuICAgIC8vIDQuIENyZWRpdCBSYXRpbmcgQnJhc3MgRGlhbCB3aXRoIGFuaW1hdGVkIG5lZWRsZVxuICAgIHRoaXMuZGlhbENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxNCk7XG4gICAgdGhpcy5kaWFsRmFjZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjcmVkaXRfZGlhbCcpLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuZGlhbE5lZWRsZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5kaWFsU2NvcmVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDM4LCAnMjgnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMjZweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMxYjE0MGQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLmRpYWxUaWVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCA2MiwgJ1JVSU5FRCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyM3YTIwMjAnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLmRpYWxDb250YWluZXIuYWRkKFt0aGlzLmRpYWxGYWNlLCB0aGlzLmRpYWxOZWVkbGUsIHRoaXMuZGlhbFNjb3JlVGV4dCwgdGhpcy5kaWFsVGllclRleHRdKTtcbiAgICB0aGlzLmRyYXdEaWFsTmVlZGxlKHRoaXMuZGlzcGxheWVkQ3JlZGl0KTtcblxuICAgIC8vIDUuIFNpbHZlciBCdWxsaW9uIENvaW4gU3RhY2sgKGR5bmFtaWMgZGVwdGggYmFzZWQgb24gcmVzZXJ2ZXMpXG4gICAgdGhpcy5jb2luQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEzKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3QgY29pbiA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShpICogNiAtIDksIC1pICogNSArIDYsICdzaWx2ZXJfY29pbnMnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGNvaW4ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnB1bHNlQ29pbnMoKTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25Db2luVGFwPy4oKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5jb2luQ29udGFpbmVyLmFkZChjb2luKTtcbiAgICAgIHRoaXMuY29pblNwcml0ZXMucHVzaChjb2luKTtcbiAgICB9XG4gICAgdGhpcy5jb2luTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgNzYsICckMTIuME0gU0lMVkVSJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjVlYmQ0JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzBjMjcxZCcsXG4gICAgICAgIHBhZGRpbmc6IHsgbGVmdDogNywgcmlnaHQ6IDcsIHRvcDogMywgYm90dG9tOiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuY29pbkNvbnRhaW5lci5hZGQodGhpcy5jb2luTGFiZWwpO1xuXG4gICAgLy8gNi4gUXVpbGwgJiBJbmt3ZWxsXG4gICAgdGhpcy5xdWlsbCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdxdWlsbF9pbmt3ZWxsJykuc2V0T3JpZ2luKDAuNSkuc2V0RGVwdGgoMTUpO1xuXG4gICAgLy8gNy4gQW5pbWF0ZWQgR29sZGVuIFdheCBTZWFsIFN0YW1wICYgR2xvd1xuICAgIHRoaXMuc3RhbXBHbG93ID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoMCwgMCwgOTAsIDB4ZmZkOTc4LCAwKVxuICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAuc2V0RGVwdGgoMjgpO1xuICAgIHRoaXMuc3RhbXBTZWFsID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnd2F4X3NlYWwnKVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0QWxwaGEoMClcbiAgICAgIC5zZXREZXB0aCgzMCk7XG5cbiAgICAvLyBQYXJ0aWNsZSBlbWl0dGVyIGZvciBnb2xkZW4gaW5rIGJ1cnN0XG4gICAgdGhpcy5zcGFya0VtaXR0ZXIgPSB0aGlzLmFkZFxuICAgICAgLnBhcnRpY2xlcygwLCAwLCAnZ29sZF9zcGFyaycsIHtcbiAgICAgICAgc3BlZWQ6IHsgbWluOiA3MCwgbWF4OiAyNDAgfSxcbiAgICAgICAgYW5nbGU6IHsgbWluOiAwLCBtYXg6IDM2MCB9LFxuICAgICAgICBzY2FsZTogeyBzdGFydDogMC45LCBlbmQ6IDAgfSxcbiAgICAgICAgYWxwaGE6IHsgc3RhcnQ6IDEsIGVuZDogMCB9LFxuICAgICAgICBsaWZlc3BhbjogeyBtaW46IDQ1MCwgbWF4OiA5MDAgfSxcbiAgICAgICAgYmxlbmRNb2RlOiAnQUREJyxcbiAgICAgICAgZW1pdHRpbmc6IGZhbHNlLFxuICAgICAgfSlcbiAgICAgIC5zZXREZXB0aCgzMik7XG5cbiAgICAvLyA4LiBBbWJpZW50IGZsb2F0aW5nIGNhbmRsZWxpZ2h0IGR1c3QgbW90ZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oNDAsIE1hdGgubWF4KDIwMCwgdGhpcy5zY2FsZS53aWR0aCAtIDQwKSksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2Vlbig0MCwgTWF0aC5tYXgoMjAwLCB0aGlzLnNjYWxlLmhlaWdodCAtIDQwKSksXG4gICAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuMiwgMi44KSxcbiAgICAgICAgICAweGZmZTZhMyxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4xMiwgMC4zNClcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMjApXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IG0sXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIDgpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC03LCA0KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBJbml0aWFsIGxheW91dCAmIHJlc2l6ZSBsaXN0ZW5lclxuICAgIHRoaXMuaXNSZWFkeSA9IHRydWU7XG4gICAgdGhpcy5sYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMudXBkYXRlU2lsdmVyVmlzdWFscyh0aGlzLmN1cnJlbnRTaWx2ZXIpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNSZWFkeSkgcmV0dXJuO1xuICAgICAgdGhpcy5sYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICB0aGlzLmlzUmVhZHkgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ2Rlc2stcmVhZHknKTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJnKSByZXR1cm47XG5cbiAgICAvLyBDb3ZlciBiYWNrZ3JvdW5kXG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHcgLyAyMDQ4LCBoIC8gMTAyNCk7XG4gICAgdGhpcy5iZy5zZXRQb3NpdGlvbih3ICogMC41LCBoICogMC41KS5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIHRoaXMubGFtcEdsb3cuc2V0UG9zaXRpb24odyAqIDAuMTQsIGggKiAwLjE0KTtcblxuICAgIGNvbnN0IGlzUG9ydHJhaXQgPSBoID4gdyAmJiB3IDwgNzAwO1xuXG4gICAgaWYgKGlzUG9ydHJhaXQpIHtcbiAgICAgIC8vIFRvcCBiYW5kIGFib3ZlIHRoZSBib3R0b20tZG9ja2VkIFBvbGljeSBGb2xpb1xuICAgICAgY29uc3QgdG9wWSA9IE1hdGgubWF4KDExNSwgaCAqIDAuMjEpO1xuICAgICAgY29uc3QgdW5pdCA9IE1hdGgubWluKHcgLyA0MjAsIDAuODgpO1xuXG4gICAgICB0aGlzLmxlZGdlci5zZXRQb3NpdGlvbih3ICogMC41LCB0b3BZICsgMjYpLnNldFNjYWxlKDAuNDYgKiB1bml0KTtcbiAgICAgIHRoaXMuZGlhbENvbnRhaW5lci5zZXRQb3NpdGlvbih3ICogMC4yLCB0b3BZIC0gOCkuc2V0U2NhbGUoMC4zOCAqIHVuaXQpO1xuICAgICAgdGhpcy5jb2luQ29udGFpbmVyLnNldFBvc2l0aW9uKHcgKiAwLjgyLCB0b3BZIC0gNCkuc2V0U2NhbGUoMC40MiAqIHVuaXQpO1xuICAgICAgdGhpcy5xdWlsbC5zZXRQb3NpdGlvbih3ICogMC43OCwgdG9wWSArIDcwKS5zZXRTY2FsZSgwLjM2ICogdW5pdCk7XG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5ib25kQ29udGFpbmVycy5sZW5ndGg7IGkrKykge1xuICAgICAgICB0aGlzLmJvbmRDb250YWluZXJzW2ldXG4gICAgICAgICAgLnNldFBvc2l0aW9uKHcgKiAwLjI2ICsgaSAqIDI0LCB0b3BZICsgNjIgKyBpICogNSlcbiAgICAgICAgICAuc2V0U2NhbGUoMC4zMiAqIHVuaXQpXG4gICAgICAgICAgLnNldEFuZ2xlKC0xMiArIGkgKiAxMCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIExhbmRzY2FwZSAvIERlc2t0b3A6IExlZnQgaGFsZiBpcyB0aGUgZ2xlYW1pbmcgaW50ZXJhY3RpdmUgVHJlYXN1cnkgRGVzayFcbiAgICAgIGNvbnN0IGRlc2tXID0gdyAqIDAuNDk7XG4gICAgICBjb25zdCBjZW50ZXJYID0gZGVza1cgKiAwLjUxO1xuICAgICAgY29uc3QgdG9wUGFkID0gTWF0aC5tYXgoNjYsIGggKiAwLjEyKTtcbiAgICAgIGNvbnN0IHVzYWJsZUggPSBoIC0gdG9wUGFkO1xuICAgICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1pbihkZXNrVyAvIDYyMCwgdXNhYmxlSCAvIDU2MCwgMS4wOCk7XG5cbiAgICAgIC8vIE9wZW4gRW1lcmFsZCBMZWRnZXIgYXQgbG93ZXItY2VudGVyIG9mIGxlZnQgaGFsZlxuICAgICAgY29uc3QgbGVkZ2VyWCA9IGNlbnRlclggKyAxNCAqIHNjYWxlO1xuICAgICAgY29uc3QgbGVkZ2VyWSA9IHRvcFBhZCArIHVzYWJsZUggKiAwLjU4O1xuICAgICAgdGhpcy5sZWRnZXIuc2V0UG9zaXRpb24obGVkZ2VyWCwgbGVkZ2VyWSkuc2V0U2NhbGUoMC44OCAqIHNjYWxlKTtcblxuICAgICAgLy8gQ3JlZGl0IERpYWwgYXQgdXBwZXItbGVmdCBvZiBkZXNrXG4gICAgICB0aGlzLmRpYWxDb250YWluZXJcbiAgICAgICAgLnNldFBvc2l0aW9uKGNlbnRlclggLSAxNTQgKiBzY2FsZSwgdG9wUGFkICsgdXNhYmxlSCAqIDAuMjApXG4gICAgICAgIC5zZXRTY2FsZSgwLjU4ICogc2NhbGUpO1xuXG4gICAgICAvLyBTaWx2ZXIgQ29pbiBTdGFjayBhdCB1cHBlci1yaWdodCBvZiBsZWZ0IGhhbGZcbiAgICAgIHRoaXMuY29pbkNvbnRhaW5lclxuICAgICAgICAuc2V0UG9zaXRpb24oY2VudGVyWCArIDE2OCAqIHNjYWxlLCB0b3BQYWQgKyB1c2FibGVIICogMC4xOSlcbiAgICAgICAgLnNldFNjYWxlKDAuNTggKiBzY2FsZSk7XG5cbiAgICAgIC8vIEZhbiBvZiAzIFdhciBCb25kIENlcnRpZmljYXRlcyBhdCBib3R0b20tbGVmdFxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmJvbmRDb250YWluZXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHRoaXMuYm9uZENvbnRhaW5lcnNbaV1cbiAgICAgICAgICAuc2V0UG9zaXRpb24oXG4gICAgICAgICAgICBjZW50ZXJYIC0gMTU1ICogc2NhbGUgKyBpICogMzIgKiBzY2FsZSxcbiAgICAgICAgICAgIHRvcFBhZCArIHVzYWJsZUggKiAwLjgwICsgaSAqIDggKiBzY2FsZVxuICAgICAgICAgIClcbiAgICAgICAgICAuc2V0U2NhbGUoMC40OCAqIHNjYWxlKVxuICAgICAgICAgIC5zZXRBbmdsZSgtMTQgKyBpICogMTEpO1xuICAgICAgfVxuXG4gICAgICAvLyBRdWlsbCAmIElua3dlbGwgYXQgYm90dG9tLXJpZ2h0IG9mIGxlZnQgaGFsZlxuICAgICAgdGhpcy5xdWlsbFxuICAgICAgICAuc2V0UG9zaXRpb24oY2VudGVyWCArIDE3OCAqIHNjYWxlLCB0b3BQYWQgKyB1c2FibGVIICogMC44MilcbiAgICAgICAgLnNldFNjYWxlKDAuNTYgKiBzY2FsZSlcbiAgICAgICAgLnNldEFuZ2xlKC04KTtcbiAgICB9XG5cbiAgICAvLyBSZXBvc2l0aW9uIGVhcm5lZCBzZWFscyBvbiB0aGUgbGVkZ2VyIGJvb2tcbiAgICB0aGlzLnBvc2l0aW9uTGVkZ2VyU2VhbHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9zaXRpb25MZWRnZXJTZWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBseCA9IHRoaXMubGVkZ2VyLng7XG4gICAgY29uc3QgbHkgPSB0aGlzLmxlZGdlci55O1xuICAgIGNvbnN0IGxzID0gdGhpcy5sZWRnZXIuc2NhbGVYO1xuICAgIGNvbnN0IG9mZnNldHMgPSBbXG4gICAgICB7IHg6IC05MiwgeTogLTQ4IH0sXG4gICAgICB7IHg6IC05MiwgeTogMjQgfSxcbiAgICAgIHsgeDogODgsIHk6IC01NiB9LFxuICAgICAgeyB4OiA4OCwgeTogNCB9LFxuICAgICAgeyB4OiA4OCwgeTogNjQgfSxcbiAgICBdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5sZWRnZXJTZWFscy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3Qgb2ZmID0gb2Zmc2V0c1tpXTtcbiAgICAgIHRoaXMubGVkZ2VyU2VhbHNbaV1cbiAgICAgICAgLnNldFBvc2l0aW9uKGx4ICsgb2ZmLnggKiBscywgbHkgKyBvZmYueSAqIGxzKVxuICAgICAgICAuc2V0U2NhbGUoMC4yNCAqIGxzKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEaWFsTmVlZGxlKGNyZWRpdFZhbHVlOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuZGlhbE5lZWRsZSkgcmV0dXJuO1xuICAgIGNvbnN0IGNsYW1wZWQgPSBQaGFzZXIuTWF0aC5DbGFtcChjcmVkaXRWYWx1ZSwgMCwgMTAwKTtcbiAgICAvLyBVcHBlciBzZW1pY2lyY2xlIGFyYyBmcm9tIC0xNDUgZGVnIChsZWZ0L2NyaW1zb24pIHRvICszNSBkZWcgLT4gd2FpdDpcbiAgICAvLyBJbiBQaGFzZXIgYW5nbGVzOiAtOTAgZGVnIGlzIHN0cmFpZ2h0IFVQLiBMZWZ0IGFyYyBpcyBhcm91bmQgLTE1NSBkZWcsIHJpZ2h0IGFyYyBpcyAtMjUgZGVnLlxuICAgIGNvbnN0IGFuZ2xlRGVnID0gLTE1OCArIChjbGFtcGVkIC8gMTAwKSAqIDEzNjtcbiAgICBjb25zdCByYWQgPSBQaGFzZXIuTWF0aC5EZWdUb1JhZChhbmdsZURlZyk7XG5cbiAgICBjb25zdCBnID0gdGhpcy5kaWFsTmVlZGxlO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIERyb3Agc2hhZG93XG4gICAgZy5saW5lU3R5bGUoNSwgMHgwMDAwMDAsIDAuMzUpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oMiwgMyk7XG4gICAgZy5saW5lVG8oTWF0aC5jb3MocmFkKSAqIDExMiArIDIsIE1hdGguc2luKHJhZCkgKiAxMTIgKyAzKTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIE1haW4gYW50aXF1ZSBicmFzcy9jcmltc29uIHBvaW50ZXJcbiAgICBnLmxpbmVTdHlsZSg0LCAweDdhMWExYSwgMSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhNYXRoLmNvcyhyYWQgKyBNYXRoLlBJKSAqIDI0LCBNYXRoLnNpbihyYWQgKyBNYXRoLlBJKSAqIDI0KTtcbiAgICBnLmxpbmVUbyhNYXRoLmNvcyhyYWQpICogMTEyLCBNYXRoLnNpbihyYWQpICogMTEyKTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIEdvbGQgaGlnaGxpZ2h0IGFsb25nIHNwaW5lXG4gICAgZy5saW5lU3R5bGUoMS41LCAweGYyYzk2ZCwgMC45KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKDAsIDApO1xuICAgIGcubGluZVRvKE1hdGguY29zKHJhZCkgKiAxMDUsIE1hdGguc2luKHJhZCkgKiAxMDUpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gQ2VudGVyIGJyYXNzIGNhcFxuICAgIGcuZmlsbFN0eWxlKDB4ZDlhODQ1LCAxKTtcbiAgICBnLmZpbGxDaXJjbGUoMCwgMCwgMTEpO1xuICAgIGcubGluZVN0eWxlKDIsIDB4MmIxZTBjLCAxKTtcbiAgICBnLnN0cm9rZUNpcmNsZSgwLCAwLCAxMSk7XG5cbiAgICBjb25zdCBzY29yZUludCA9IE1hdGgucm91bmQoY2xhbXBlZCk7XG4gICAgdGhpcy5kaWFsU2NvcmVUZXh0LnNldFRleHQoYCR7c2NvcmVJbnR9YCk7XG4gICAgY29uc3QgdGllciA9IGdldENyZWRpdFRpZXIoc2NvcmVJbnQpLnJlcGxhY2UoJyBDcmVkaXQnLCAnJykudG9VcHBlckNhc2UoKTtcbiAgICB0aGlzLmRpYWxUaWVyVGV4dC5zZXRUZXh0KHRpZXIpO1xuICAgIGlmIChzY29yZUludCA+PSA3MCkge1xuICAgICAgdGhpcy5kaWFsVGllclRleHQuc2V0Q29sb3IoJyMxMTVjM2EnKTtcbiAgICB9IGVsc2UgaWYgKHNjb3JlSW50ID49IDQ1KSB7XG4gICAgICB0aGlzLmRpYWxUaWVyVGV4dC5zZXRDb2xvcignIzdhNTMxMScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRpYWxUaWVyVGV4dC5zZXRDb2xvcignIzhjMWUxZScpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2lsdmVyVmlzdWFscyhzaWx2ZXI6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFNpbHZlciA9IHNpbHZlcjtcbiAgICBjb25zdCB2aXNpYmxlU3RhY2tzID0gc2lsdmVyIDw9IDAgPyAwIDogc2lsdmVyIDwgNiA/IDEgOiBzaWx2ZXIgPCAxMSA/IDIgOiBzaWx2ZXIgPCAxNiA/IDMgOiA0O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5jb2luU3ByaXRlcy5sZW5ndGg7IGkrKykge1xuICAgICAgdGhpcy5jb2luU3ByaXRlc1tpXS5zZXRWaXNpYmxlKGkgPCB2aXNpYmxlU3RhY2tzKTtcbiAgICB9XG4gICAgdGhpcy5jb2luTGFiZWwuc2V0VGV4dChgJCR7c2lsdmVyLnRvRml4ZWQoMSl9TSBTSUxWRVJgKTtcbiAgfVxuXG4gIHN5bmNNZXRyaWNzKG1ldHJpY3M6IFRyZWFzdXJ5TWV0cmljcywgYW5pbWF0ZSA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLmN1cnJlbnRDcmVkaXQgPSBtZXRyaWNzLmNyZWRpdFJhdGluZztcbiAgICB0aGlzLnVwZGF0ZVNpbHZlclZpc3VhbHMobWV0cmljcy5zaWx2ZXJSZXNlcnZlcyk7XG5cbiAgICBpZiAoIWFuaW1hdGUpIHtcbiAgICAgIHRoaXMuZGlzcGxheWVkQ3JlZGl0ID0gbWV0cmljcy5jcmVkaXRSYXRpbmc7XG4gICAgICB0aGlzLmRyYXdEaWFsTmVlZGxlKHRoaXMuZGlzcGxheWVkQ3JlZGl0KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBwcm94eSA9IHsgdmFsOiB0aGlzLmRpc3BsYXllZENyZWRpdCB9O1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBwcm94eSxcbiAgICAgIHZhbDogbWV0cmljcy5jcmVkaXRSYXRpbmcsXG4gICAgICBkdXJhdGlvbjogNjgwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICBvblVwZGF0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLmRpc3BsYXllZENyZWRpdCA9IHByb3h5LnZhbDtcbiAgICAgICAgdGhpcy5kcmF3RGlhbE5lZWRsZSh0aGlzLmRpc3BsYXllZENyZWRpdCk7XG4gICAgICB9LFxuICAgIH0pO1xuICAgIHRoaXMucHVsc2VDb2lucygpO1xuICB9XG5cbiAgbnVkZ2VRdWlsbCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucXVpbGwpIHJldHVybjtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5xdWlsbCk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMucXVpbGwsXG4gICAgICBhbmdsZTogeyBmcm9tOiAtMTYsIHRvOiAtNCB9LFxuICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVsc2VDb2lucygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY29pbkNvbnRhaW5lcikgcmV0dXJuO1xuICAgIGNvbnN0IGJhc2VTY2FsZSA9IHRoaXMuY29pbkNvbnRhaW5lci5zY2FsZVg7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuY29pbkNvbnRhaW5lcixcbiAgICAgIHNjYWxlWDogYmFzZVNjYWxlICogMS4wOCxcbiAgICAgIHNjYWxlWTogYmFzZVNjYWxlICogMS4wOCxcbiAgICAgIGR1cmF0aW9uOiAxMjAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgfSk7XG4gIH1cblxuICBmbGlwQm9uZChpbmRleDogbnVtYmVyLCBzaG93U2VhbCA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgYyA9IHRoaXMuYm9uZENvbnRhaW5lcnNbaW5kZXggJSB0aGlzLmJvbmRDb250YWluZXJzLmxlbmd0aF07XG4gICAgaWYgKCFjKSByZXR1cm47XG4gICAgY29uc3QgYmFzZVNjYWxlID0gYy5zY2FsZVk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGMsXG4gICAgICBzY2FsZVg6IDAuMDQsXG4gICAgICBkdXJhdGlvbjogMTQwLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZUluJyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgaWYgKHNob3dTZWFsKSB7XG4gICAgICAgICAgY29uc3Qgc2VhbCA9IHRoaXMuYm9uZFNlYWxzW2luZGV4ICUgdGhpcy5ib25kU2VhbHMubGVuZ3RoXTtcbiAgICAgICAgICBzZWFsPy5zZXRBbHBoYSgxKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IGMsXG4gICAgICAgICAgc2NhbGVYOiBiYXNlU2NhbGUsXG4gICAgICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcGxheVNlYWxTdGFtcChjaGFwdGVySW5kZXg6IG51bWJlciwgcGFzc2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxlZGdlciB8fCAhdGhpcy5zdGFtcFNlYWwpIHJldHVybjtcblxuICAgIGNvbnN0IHRhcmdldElkeCA9IFBoYXNlci5NYXRoLkNsYW1wKGNoYXB0ZXJJbmRleCAtIDEsIDAsIDQpO1xuICAgIGNvbnN0IHNsb3QgPSB0aGlzLmxlZGdlclNlYWxzW3RhcmdldElkeF07XG4gICAgY29uc3QgdHggPSBzbG90ID8gc2xvdC54IDogdGhpcy5sZWRnZXIueDtcbiAgICBjb25zdCB0eSA9IHNsb3QgPyBzbG90LnkgOiB0aGlzLmxlZGdlci55O1xuXG4gICAgdGhpcy5zdGFtcFNlYWxcbiAgICAgIC5zZXRQb3NpdGlvbih0eCwgdHkgLSA3MClcbiAgICAgIC5zZXRTY2FsZSgxLjE1KVxuICAgICAgLnNldEFscGhhKDEpXG4gICAgICAuc2V0QW5nbGUoUGhhc2VyLk1hdGguQmV0d2VlbigtMTQsIDE0KSk7XG5cbiAgICBpZiAoIXBhc3NlZCkge1xuICAgICAgdGhpcy5zdGFtcFNlYWwuc2V0VGludCgweGM0NWE1YSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhbXBTZWFsLmNsZWFyVGludCgpO1xuICAgIH1cblxuICAgIC8vIFNsYW0gZG93biBvbnRvIGxlZGdlciFcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5zdGFtcFNlYWwsXG4gICAgICB5OiB0eSxcbiAgICAgIHNjYWxlOiAwLjU2ICogdGhpcy5sZWRnZXIuc2NhbGVYLFxuICAgICAgZHVyYXRpb246IDIxMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlSW4nLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAvLyBUYWN0aWxlIGNhbWVyYSBtaWNyby1zaGFrZVxuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxNzAsIDAuMDAzOCk7XG5cbiAgICAgICAgLy8gR2xvd2luZyBnb2xkZW4gd2F4IGluayByaW5nXG4gICAgICAgIHRoaXMuc3RhbXBHbG93XG4gICAgICAgICAgLnNldFBvc2l0aW9uKHR4LCB0eSlcbiAgICAgICAgICAuc2V0U2NhbGUoMC4zNSlcbiAgICAgICAgICAuc2V0QWxwaGEoMC43NSlcbiAgICAgICAgICAuc2V0RmlsbFN0eWxlKHBhc3NlZCA/IDB4ZmZkOTc4IDogMHhkOTYwNjAsIDAuNzUpO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHRoaXMuc3RhbXBHbG93LFxuICAgICAgICAgIHNjYWxlOiAxLjg1LFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIGR1cmF0aW9uOiA1MjAsXG4gICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIEdvbGRlbiBpbmsgc3BhcmtzIGJ1cnN0XG4gICAgICAgIHRoaXMuc3BhcmtFbWl0dGVyPy5leHBsb2RlKHBhc3NlZCA/IDI2IDogMTIsIHR4LCB0eSk7XG5cbiAgICAgICAgLy8gS2VlcCBwZXJtYW5lbnQgc21hbGwgc2VhbCBvbiBsZWRnZXIgcGFnZVxuICAgICAgICBpZiAoc2xvdCkge1xuICAgICAgICAgIHNsb3Quc2V0QWxwaGEoMSk7XG4gICAgICAgICAgaWYgKCFwYXNzZWQpIHNsb3Quc2V0VGludCgweGM0NWE1YSk7XG4gICAgICAgICAgZWxzZSBzbG90LmNsZWFyVGludCgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2VhbHNFYXJuZWQgPSBNYXRoLm1heCh0aGlzLnNlYWxzRWFybmVkLCBjaGFwdGVySW5kZXgpO1xuXG4gICAgICAgIC8vIEZsaXAgJiBzdGFtcCBjb3JyZXNwb25kaW5nIGJvbmQgY2VydGlmaWNhdGVcbiAgICAgICAgdGhpcy5mbGlwQm9uZCh0YXJnZXRJZHggJSAzLCBwYXNzZWQpO1xuXG4gICAgICAgIC8vIEZhZGUgb3V0IGhlcm8gc3RhbXAgb3ZlcmxheSBhZnRlciBicmllZiBob2xkXG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdGhpcy5zdGFtcFNlYWwsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgZGVsYXk6IDMyMCxcbiAgICAgICAgICBkdXJhdGlvbjogMzAwLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICByZXNldERlc2soKTogdm9pZCB7XG4gICAgdGhpcy5zZWFsc0Vhcm5lZCA9IDA7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMubGVkZ2VyU2VhbHMpIHtcbiAgICAgIHMuc2V0QWxwaGEoMCkuY2xlYXJUaW50KCk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgYnMgb2YgdGhpcy5ib25kU2VhbHMpIHtcbiAgICAgIGJzLnNldEFscGhhKDApO1xuICAgIH1cbiAgICB0aGlzLnN0YW1wU2VhbD8uc2V0QWxwaGEoMCk7XG4gICAgdGhpcy5zeW5jTWV0cmljcyhcbiAgICAgIHsgY3JlZGl0UmF0aW5nOiAyOCwgc2lsdmVyUmVzZXJ2ZXM6IDEyLjAsIGFncmFyaWFuU3VwcG9ydDogNTUsIGZyb250aWVyU3RhYmlsaXR5OiA3NCB9LFxuICAgICAgZmFsc2VcbiAgICApO1xuICB9XG5cbiAgc3RlcFNpbXVsYXRpb24oZHRTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltVGltZSArPSBkdFNlYztcbiAgICBpZiAodGhpcy5sYW1wR2xvdykge1xuICAgICAgdGhpcy5sYW1wR2xvdy5zZXRBbHBoYSgwLjA4ICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMS40KSAqIDAuMDI1KTtcbiAgICB9XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmR1c3RNb3Rlcykge1xuICAgICAgbS5zcHJpdGUueCArPSBtLnZ4ICogZHRTZWM7XG4gICAgICBtLnNwcml0ZS55ICs9IG0udnkgKiBkdFNlYztcbiAgICAgIG0uc3ByaXRlLmFscGhhID0gMC4xNCArIE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDEuNiArIG0ucGhhc2UpICogMC4xO1xuICAgICAgaWYgKG0uc3ByaXRlLnggPCAtMTApIG0uc3ByaXRlLnggPSB3ICsgMTA7XG4gICAgICBpZiAobS5zcHJpdGUueCA+IHcgKyAxMCkgbS5zcHJpdGUueCA9IC0xMDtcbiAgICAgIGlmIChtLnNwcml0ZS55IDwgLTEwKSBtLnNwcml0ZS55ID0gaCArIDEwO1xuICAgICAgaWYgKG0uc3ByaXRlLnkgPiBoICsgMTApIG0uc3ByaXRlLnkgPSAtMTA7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKE1hdGgubWluKGRlbHRhLCA1MCkgLyAxMDAwKTtcbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBUcmVhc3VyeUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzIsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2ZlZGVyYWxfbGVkZ2VyX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1nci5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fdHJlYXN1cnkubXAzJyxcbiAgICAgIGRpYWxfdGljazogJ2Fzc2V0cy9hdWRpby9kaWFsX3RpY2sud2F2JyxcbiAgICAgIHF1aWxsOiAnYXNzZXRzL2F1ZGlvL3F1aWxsX3NjcmF0Y2gud2F2JyxcbiAgICAgIHdheF9zZWFsOiAnYXNzZXRzL2F1ZGlvL3dheF9zZWFsX3RodWQud2F2JyxcbiAgICAgIGNvaW5zOiAnYXNzZXRzL2F1ZGlvL2NvaW5fY2xpbmsud2F2JyxcbiAgICAgIGdhdmVsOiAnYXNzZXRzL2F1ZGlvL2dhdmVsX3Bhc3Mud2F2JyxcbiAgICAgIHBhcGVyX2ZsaXA6ICdhc3NldHMvYXVkaW8vcGFwZXJfZmxpcC53YXYnLFxuICAgICAgd2FybmluZzogJ2Fzc2V0cy9hdWRpby93YXJuaW5nX2JlbGwud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlEaWFsVGljaygpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdkaWFsX3RpY2snLCB7IHZvbHVtZTogMC40NSwgaml0dGVyOiAwLjA4LCBtaW5HYXBNczogNTUgfSk7XG4gIH1cblxuICBwbGF5UXVpbGwoKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IucGxheVNmeCgncXVpbGwnLCB7IHZvbHVtZTogMC41NSwgaml0dGVyOiAwLjA2LCBtaW5HYXBNczogOTAgfSk7XG4gIH1cblxuICBwbGF5V2F4U2VhbCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCd3YXhfc2VhbCcsIHsgdm9sdW1lOiAwLjg1LCBtaW5HYXBNczogMTIwIH0pO1xuICB9XG5cbiAgcGxheUNvaW5zKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2NvaW5zJywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wNSwgbWluR2FwTXM6IDEwMCB9KTtcbiAgfVxuXG4gIHBsYXlHYXZlbCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdnYXZlbCcsIHsgdm9sdW1lOiAwLjc1LCBtaW5HYXBNczogMTUwIH0pO1xuICB9XG5cbiAgcGxheVBhcGVyRmxpcCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdwYXBlcl9mbGlwJywgeyB2b2x1bWU6IDAuNiwgaml0dGVyOiAwLjA2LCBtaW5HYXBNczogNzUgfSk7XG4gIH1cblxuICBwbGF5V2FybmluZygpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCd3YXJuaW5nJywgeyB2b2x1bWU6IDAuNywgbWluR2FwTXM6IDE1MCB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgQ0hBUFRFUlMsIGV2YWx1YXRlQ2hhcHRlciwgZ2V0Q3JlZGl0VGllciB9IGZyb20gJy4uL2RhdGEvY2hhcHRlcnMnO1xuaW1wb3J0IHtcbiAgQ2hhcHRlcklkLFxuICBDaGFwdGVyUmVzb2x1dGlvbixcbiAgRW5kU3VtbWFyeSxcbiAgTWV0cmljRGVsdGFzLFxuICBQb2xpY3lWYWx1ZXMsXG4gIFRyZWFzdXJ5TWV0cmljcyxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIE92ZXJsYXlFdmVudHMge1xuICBzdGFydDogKCkgPT4gdm9pZDtcbiAgcG9saWN5Q2hhbmdlOiAoa2V5OiBrZXlvZiBQb2xpY3lWYWx1ZXMsIHZhbHVlOiBQb2xpY3lWYWx1ZXNba2V5b2YgUG9saWN5VmFsdWVzXSkgPT4gdm9pZDtcbiAgc2VhbEJpbGw6ICgpID0+IHZvaWQ7XG4gIG5leHRDaGFwdGVyOiAoKSA9PiB2b2lkO1xuICByZXN0YXJ0OiAoKSA9PiB2b2lkO1xuICB0b2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgT3ZlcmxheUNvbnRyb2xsZXIgZXh0ZW5kcyBFdmVudEVtaXR0ZXI8T3ZlcmxheUV2ZW50cz4ge1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1jb250cm9sLWhpbnQnKSE7XG5cbiAgcHJpdmF0ZSBodWRCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJhcicpITtcbiAgcHJpdmF0ZSBodWRZZWFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC15ZWFyJykhO1xuICBwcml2YXRlIGh1ZENoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jaCcpITtcbiAgcHJpdmF0ZSBidG5HdWlkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ3VpZGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkVG9vbHRpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9vbHRpcCcpITtcblxuICBwcml2YXRlIHZhbENyZWRpdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtY3JlZGl0JykhO1xuICBwcml2YXRlIGJhckNyZWRpdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItY3JlZGl0JykhO1xuICBwcml2YXRlIHN1YkNyZWRpdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdWItY3JlZGl0JykhO1xuICBwcml2YXRlIGRlbHRhQ3JlZGl0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbHRhLWNyZWRpdCcpITtcblxuICBwcml2YXRlIHZhbFNpbHZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtc2lsdmVyJykhO1xuICBwcml2YXRlIGJhclNpbHZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItc2lsdmVyJykhO1xuICBwcml2YXRlIGRlbHRhU2lsdmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbHRhLXNpbHZlcicpITtcblxuICBwcml2YXRlIHZhbFN1cHBvcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXN1cHBvcnQnKSE7XG4gIHByaXZhdGUgYmFyU3VwcG9ydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItc3VwcG9ydCcpITtcbiAgcHJpdmF0ZSBkZWx0YVN1cHBvcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVsdGEtc3VwcG9ydCcpITtcblxuICBwcml2YXRlIHZhbFN0YWJpbGl0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtc3RhYmlsaXR5JykhO1xuICBwcml2YXRlIGJhclN0YWJpbGl0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItc3RhYmlsaXR5JykhO1xuICBwcml2YXRlIGRlbHRhU3RhYmlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbHRhLXN0YWJpbGl0eScpITtcblxuICBwcml2YXRlIHBvbGljeUZvbGlvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvbGljeS1mb2xpbycpITtcbiAgcHJpdmF0ZSBmb2xpb1RhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmb2xpby10YWcnKSE7XG4gIHByaXZhdGUgZm9saW9UaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmb2xpby10aXRsZScpITtcbiAgcHJpdmF0ZSBmb2xpb0JvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZm9saW8tYm9keScpITtcbiAgcHJpdmF0ZSBmb3JlY2FzdENoaXBzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZvcmVjYXN0LWNoaXBzJykhO1xuICBwcml2YXRlIGJ0blNlYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNlYWwnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHJlc0NhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzb2x1dGlvbi1jYXJkJykhO1xuICBwcml2YXRlIHJlc0JhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1iYWRnZScpITtcbiAgcHJpdmF0ZSByZXNIZWFkbGluZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtaGVhZGxpbmUnKSE7XG4gIHByaXZhdGUgcmVzVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtdGV4dCcpITtcbiAgcHJpdmF0ZSByZXNEZWx0YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLWRlbHRhcycpITtcbiAgcHJpdmF0ZSByZXNOb3RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1ub3RlJykhO1xuICBwcml2YXRlIGJ0bk5leHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW5leHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGd1aWRlTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ3VpZGUtbW9kYWwnKSE7XG4gIHByaXZhdGUgYnRuQ2xvc2VHdWlkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZ3VpZGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmRLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kR3JhZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWdyYWRlJykhO1xuICBwcml2YXRlIGVuZFRpZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpZXInKSE7XG4gIHByaXZhdGUgZW5kU3VidGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN1YnRpdGxlJykhO1xuICBwcml2YXRlIGVuZFN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0cycpITtcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRvb2x0aXBUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZGVsdGFUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcblxuICAgIGlmICh3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMpIHtcbiAgICAgIHRoaXMudGl0bGVIaW50LnRleHRDb250ZW50ID0gJ1RhcCB0byBiZWdpbiBcdTAwQjcgU2xpZGUgZGlhbHMgJiBzdGFtcCBiaWxscyBpbnRvIGxhdyc7XG4gICAgfVxuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW1pdCgnc3RhcnQnKSk7XG4gICAgdGhpcy5idG5TZWFsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5lbWl0KCdzZWFsQmlsbCcpKTtcbiAgICB0aGlzLmJ0bk5leHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVtaXQoJ25leHRDaGFwdGVyJykpO1xuICAgIHRoaXMuYnRuUmVzdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW1pdCgncmVzdGFydCcpKTtcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVtaXQoJ3RvZ2dsZU11dGUnKSk7XG5cbiAgICB0aGlzLmJ0bkd1aWRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5ndWlkZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bkNsb3NlR3VpZGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmd1aWRlTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0pO1xuICAgIHRoaXMuZ3VpZGVNb2RhbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMuZ3VpZGVNb2RhbCkgdGhpcy5ndWlkZU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9KTtcblxuICAgIC8vIE1ldHJpYyBob3Zlci90YXAgdG9vbHRpcHNcbiAgICBjb25zdCBwbGF0ZXMgPSB0aGlzLmh1ZEJhci5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLm1ldHJpYy1wbGF0ZScpO1xuICAgIHBsYXRlcy5mb3JFYWNoKChwbGF0ZSkgPT4ge1xuICAgICAgY29uc3QgdGlwID0gcGxhdGUuZGF0YXNldC50aXAgfHwgJyc7XG4gICAgICBwbGF0ZS5hZGRFdmVudExpc3RlbmVyKCdtb3VzZWVudGVyJywgKCkgPT4gdGhpcy5zaG93VG9vbHRpcCh0aXApKTtcbiAgICAgIHBsYXRlLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlbGVhdmUnLCAoKSA9PiB0aGlzLmhpZGVUb29sdGlwKCkpO1xuICAgICAgcGxhdGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2hvd1Rvb2x0aXAodGlwKTtcbiAgICAgICAgaWYgKHRoaXMudG9vbHRpcFRpbWVyKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9vbHRpcFRpbWVyKTtcbiAgICAgICAgdGhpcy50b29sdGlwVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB0aGlzLmhpZGVUb29sdGlwKCksIDM2MDApO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBzZXRNdXRlSWNvbihtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1MjcxNScgOiAnXHUyNjZBJztcbiAgICB0aGlzLmJ0bk11dGUudGl0bGUgPSBtdXRlZCA/ICdVbm11dGUgQXVkaW8nIDogJ011dGUgQXVkaW8nO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9vbHRpcCh0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIXRleHQpIHJldHVybjtcbiAgICB0aGlzLmh1ZFRvb2x0aXAudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHRoaXMuaHVkVG9vbHRpcC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwcml2YXRlIGhpZGVUb29sdGlwKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkVG9vbHRpcC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gIH1cblxuICBzaG93VGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRCYXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMucG9saWN5Rm9saW8uY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMucmVzQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5ndWlkZU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIHNob3dQbGF5aW5nKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkQmFyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnBvbGljeUZvbGlvLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnJlc0NhcmQuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuYnRuU2VhbC5kaXNhYmxlZCA9IGZhbHNlO1xuICB9XG5cbiAgdXBkYXRlTWV0cmljcyhtZXRyaWNzOiBUcmVhc3VyeU1ldHJpY3MsIGRlbHRhcz86IE1ldHJpY0RlbHRhcyk6IHZvaWQge1xuICAgIGNvbnN0IHRpZXIgPSBnZXRDcmVkaXRUaWVyKG1ldHJpY3MuY3JlZGl0UmF0aW5nKTtcbiAgICB0aGlzLnZhbENyZWRpdC50ZXh0Q29udGVudCA9IGAke21ldHJpY3MuY3JlZGl0UmF0aW5nfWA7XG4gICAgdGhpcy5zdWJDcmVkaXQudGV4dENvbnRlbnQgPSB0aWVyO1xuICAgIHRoaXMuYmFyQ3JlZGl0LnN0eWxlLndpZHRoID0gYCR7bWV0cmljcy5jcmVkaXRSYXRpbmd9JWA7XG4gICAgdGhpcy5iYXJDcmVkaXQuc3R5bGUuYmFja2dyb3VuZENvbG9yID1cbiAgICAgIG1ldHJpY3MuY3JlZGl0UmF0aW5nID49IDcwID8gJyMzMmI4N2EnIDogbWV0cmljcy5jcmVkaXRSYXRpbmcgPj0gNDUgPyAnI2VhYjk1NScgOiAnI2Q2NGI0Yic7XG5cbiAgICB0aGlzLnZhbFNpbHZlci50ZXh0Q29udGVudCA9IGAkJHttZXRyaWNzLnNpbHZlclJlc2VydmVzLnRvRml4ZWQoMSl9TWA7XG4gICAgY29uc3Qgc2lsdmVyUGN0ID0gTWF0aC5taW4oMTAwLCAobWV0cmljcy5zaWx2ZXJSZXNlcnZlcyAvIDIwKSAqIDEwMCk7XG4gICAgdGhpcy5iYXJTaWx2ZXIuc3R5bGUud2lkdGggPSBgJHtzaWx2ZXJQY3R9JWA7XG4gICAgdGhpcy5iYXJTaWx2ZXIuc3R5bGUuYmFja2dyb3VuZENvbG9yID1cbiAgICAgIG1ldHJpY3Muc2lsdmVyUmVzZXJ2ZXMgPD0gMyA/ICcjZDY0YjRiJyA6ICcjZDhlM2U4JztcblxuICAgIHRoaXMudmFsU3VwcG9ydC50ZXh0Q29udGVudCA9IGAke21ldHJpY3MuYWdyYXJpYW5TdXBwb3J0fSVgO1xuICAgIHRoaXMuYmFyU3VwcG9ydC5zdHlsZS53aWR0aCA9IGAke21ldHJpY3MuYWdyYXJpYW5TdXBwb3J0fSVgO1xuICAgIHRoaXMuYmFyU3VwcG9ydC5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgbWV0cmljcy5hZ3JhcmlhblN1cHBvcnQgPj0gNTAgPyAnI2VhYjk1NScgOiBtZXRyaWNzLmFncmFyaWFuU3VwcG9ydCA+PSAyOCA/ICcjZDY4YjM4JyA6ICcjZDY0YjRiJztcblxuICAgIHRoaXMudmFsU3RhYmlsaXR5LnRleHRDb250ZW50ID0gYCR7bWV0cmljcy5mcm9udGllclN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLmJhclN0YWJpbGl0eS5zdHlsZS53aWR0aCA9IGAke21ldHJpY3MuZnJvbnRpZXJTdGFiaWxpdHl9JWA7XG4gICAgdGhpcy5iYXJTdGFiaWxpdHkuc3R5bGUuYmFja2dyb3VuZENvbG9yID1cbiAgICAgIG1ldHJpY3MuZnJvbnRpZXJTdGFiaWxpdHkgPj0gNTAgPyAnIzMyYjg3YScgOiBtZXRyaWNzLmZyb250aWVyU3RhYmlsaXR5ID49IDMwID8gJyNlYWI5NTUnIDogJyNkNjRiNGInO1xuXG4gICAgaWYgKGRlbHRhcykge1xuICAgICAgdGhpcy5mbGFzaERlbHRhKHRoaXMuZGVsdGFDcmVkaXQsIGRlbHRhcy5jcmVkaXRSYXRpbmcsICcnKTtcbiAgICAgIHRoaXMuZmxhc2hEZWx0YSh0aGlzLmRlbHRhU2lsdmVyLCBkZWx0YXMuc2lsdmVyUmVzZXJ2ZXMsICdNJywgJyQnKTtcbiAgICAgIHRoaXMuZmxhc2hEZWx0YSh0aGlzLmRlbHRhU3VwcG9ydCwgZGVsdGFzLmFncmFyaWFuU3VwcG9ydCwgJyUnKTtcbiAgICAgIHRoaXMuZmxhc2hEZWx0YSh0aGlzLmRlbHRhU3RhYmlsaXR5LCBkZWx0YXMuZnJvbnRpZXJTdGFiaWxpdHksICclJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmbGFzaERlbHRhKGVsOiBIVE1MRWxlbWVudCwgdmFsOiBudW1iZXIsIHN1ZmZpeDogc3RyaW5nLCBwcmVmaXggPSAnJyk6IHZvaWQge1xuICAgIGlmIChNYXRoLmFicyh2YWwpIDwgMC4wNSkge1xuICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzaWduID0gdmFsID4gMCA/ICcrJyA6ICctJztcbiAgICBjb25zdCBhYnNTdHIgPSBzdWZmaXggPT09ICdNJyA/IE1hdGguYWJzKHZhbCkudG9GaXhlZCgxKSA6IGAke01hdGgucm91bmQoTWF0aC5hYnModmFsKSl9YDtcbiAgICBlbC50ZXh0Q29udGVudCA9IGAke3NpZ259JHtwcmVmaXh9JHthYnNTdHJ9JHtzdWZmaXh9YDtcbiAgICBlbC5jbGFzc05hbWUgPSBgbWV0cmljLWRlbHRhIHNob3cgJHt2YWwgPiAwID8gJ3BvcycgOiAnbmVnJ31gO1xuICAgIGlmICh0aGlzLmRlbHRhVGltZXIpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5kZWx0YVRpbWVyKTtcbiAgICB0aGlzLmRlbHRhVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmRlbHRhQ3JlZGl0LmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICAgIHRoaXMuZGVsdGFTaWx2ZXIuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgdGhpcy5kZWx0YVN1cHBvcnQuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgdGhpcy5kZWx0YVN0YWJpbGl0eS5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgfSwgMjYwMCk7XG4gIH1cblxuICByZW5kZXJDaGFwdGVyKGNoYXB0ZXJJZDogQ2hhcHRlcklkLCBwb2xpY3k6IFBvbGljeVZhbHVlcywgbWV0cmljczogVHJlYXN1cnlNZXRyaWNzKTogdm9pZCB7XG4gICAgY29uc3QgbWV0YSA9IENIQVBURVJTW2NoYXB0ZXJJZCAtIDFdO1xuICAgIHRoaXMuaHVkWWVhci50ZXh0Q29udGVudCA9IGAke21ldGEueWVhcn1gO1xuICAgIHRoaXMuaHVkQ2gudGV4dENvbnRlbnQgPSBgQ2guICR7bWV0YS5yb21hbn0gLyBWYDtcbiAgICB0aGlzLmZvbGlvVGFnLnRleHRDb250ZW50ID0gYENoYXB0ZXIgJHttZXRhLnJvbWFufSBcdTAwQjcgJHttZXRhLnllYXJ9YDtcbiAgICB0aGlzLmZvbGlvVGl0bGUudGV4dENvbnRlbnQgPSBtZXRhLnRpdGxlO1xuICAgIHRoaXMuYnRuU2VhbC50ZXh0Q29udGVudCA9XG4gICAgICBjaGFwdGVySWQgPT09IDUgPyAnXHUyNjk2IElzc3VlIEZlZGVyYWwgT3JkZXJzJyA6ICdcdTI2OTYgU2lnbiAmIFNlYWwgQmlsbCc7XG5cbiAgICB0aGlzLmZvbGlvQm9keS5pbm5lckhUTUwgPSAnJztcblxuICAgIGNvbnN0IGJyaWVmID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICAgIGJyaWVmLmNsYXNzTmFtZSA9ICdmb2xpby1icmllZic7XG4gICAgYnJpZWYudGV4dENvbnRlbnQgPSBtZXRhLmJyaWVmO1xuICAgIHRoaXMuZm9saW9Cb2R5LmFwcGVuZENoaWxkKGJyaWVmKTtcblxuICAgIGlmIChjaGFwdGVySWQgPT09IDUgJiYgbWV0cmljcy5mcm9udGllclN0YWJpbGl0eSA8IDU1KSB7XG4gICAgICBjb25zdCBhbGVydCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgYWxlcnQuY2xhc3NOYW1lID0gJ2NyaXNpcy1hbGVydCc7XG4gICAgICBhbGVydC50ZXh0Q29udGVudCA9XG4gICAgICAgICdGcm9udGllciBBbGVydDogSGVhdnkgZWFybGllciBleGNpc2UgcHJlc3N1cmUgaGFzIGluZmxhbWVkIHdlc3Rlcm4gY291bnRpZXMhIENvbWJpbmUgcmF0ZSByZWxpZWYsIGdyYWluIHN1YnNpZGllcywgYW5kIG1pbGl0aWEgZGlzY2lwbGluZSBjYXJlZnVsbHkuJztcbiAgICAgIHRoaXMuZm9saW9Cb2R5LmFwcGVuZENoaWxkKGFsZXJ0KTtcbiAgICB9XG5cbiAgICBpZiAoY2hhcHRlcklkID09PSAxKSB7XG4gICAgICB0aGlzLmFkZFNsaWRlcihcbiAgICAgICAgJ0JvbmQgSW50ZXJlc3QgUmF0ZScsXG4gICAgICAgIGAke3BvbGljeS5ib25kSW50ZXJlc3RSYXRlfSVgLFxuICAgICAgICAnSGlnaGVyIGludGVyZXN0IGhvbm9ycyBjcmVkaXRvcnMgJiBsaWZ0cyBmb3JlaWduIGNyZWRpdCwgYnV0IGRyYWlucyBzaWx2ZXIuJyxcbiAgICAgICAgMyxcbiAgICAgICAgOCxcbiAgICAgICAgMSxcbiAgICAgICAgcG9saWN5LmJvbmRJbnRlcmVzdFJhdGUsXG4gICAgICAgICczJSBMb3cnLFxuICAgICAgICAnOCUgR2VuZXJvdXMnLFxuICAgICAgICAodikgPT4gdGhpcy5lbWl0KCdwb2xpY3lDaGFuZ2UnLCAnYm9uZEludGVyZXN0UmF0ZScsIHYpXG4gICAgICApO1xuICAgICAgdGhpcy5hZGRTbGlkZXIoXG4gICAgICAgICdTdGF0ZSBXYXItRGVidCBBc3N1bXB0aW9uJyxcbiAgICAgICAgYCR7cG9saWN5LmFzc3VtcHRpb25SYXRpb30lYCxcbiAgICAgICAgJ0Fzc3VtaW5nIHN0YXRlIGRlYnRzIHVuaWZpZXMgbmF0aW9uYWwgY3JlZGl0LCBidXQgYW5nZXJzIGRlYnQtZnJlZSBhZ3JhcmlhbiBzdGF0ZXMuJyxcbiAgICAgICAgMCxcbiAgICAgICAgMTAwLFxuICAgICAgICAxMCxcbiAgICAgICAgcG9saWN5LmFzc3VtcHRpb25SYXRpbyxcbiAgICAgICAgJzAlIE5vbmUnLFxuICAgICAgICAnMTAwJSBGdWxsIFVuaW9uJyxcbiAgICAgICAgKHYpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ2Fzc3VtcHRpb25SYXRpbycsIHYpXG4gICAgICApO1xuICAgICAgdGhpcy5hZGRDaG9pY2VzKFxuICAgICAgICAnV2FyIEJvbmQgUmVkZW1wdGlvbiBQb2xpY3knLFxuICAgICAgICAnSG9ub3Igb3JpZ2luYWwgcGFwZXIgZmFjZSB2YWx1ZSAocGFyKSBvciByZWRlZW0gYXQgZGlzY291bnRlZCBtYXJrZXQgcmF0ZXM/JyxcbiAgICAgICAgW1xuICAgICAgICAgIHsgaWQ6ICdwYXInLCB0aXRsZTogJ1JlZGVlbSBhdCBGdWxsIFBhcicsIHN1YjogJytIaWdoIENyZWRpdCBcdTAwQjcgLUFncmFyaWFuIFN1cHBvcnQnIH0sXG4gICAgICAgICAgeyBpZDogJ2Rpc2NvdW50JywgdGl0bGU6ICdNYXJrZXQgRGlzY291bnQnLCBzdWI6ICcrQWdyYXJpYW4gU3VwcG9ydCBcdTAwQjcgLUNyZWRpdCBUcnVzdCcgfSxcbiAgICAgICAgXSxcbiAgICAgICAgcG9saWN5LnJlZGVtcHRpb25Nb2RlLFxuICAgICAgICB0cnVlLFxuICAgICAgICAoaWQpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ3JlZGVtcHRpb25Nb2RlJywgaWQgYXMgUG9saWN5VmFsdWVzWydyZWRlbXB0aW9uTW9kZSddKVxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKGNoYXB0ZXJJZCA9PT0gMikge1xuICAgICAgdGhpcy5hZGRDaG9pY2VzKFxuICAgICAgICAnTmVnb3RpYXRpb24gUHJvcG9zYWwgdG8gQWdyYXJpYW4gTGVhZGVycycsXG4gICAgICAgICdDaG9vc2UgaG93IHRvIGJyZWFrIHRoZSBjb25ncmVzc2lvbmFsIGRlYWRsb2NrIG92ZXIgZGVidCBhc3N1bXB0aW9uOicsXG4gICAgICAgIFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3BvdG9tYWMnLFxuICAgICAgICAgICAgdGl0bGU6ICdQb3RvbWFjIENhcGl0YWwgR3JhbmQgQmFyZ2FpbicsXG4gICAgICAgICAgICBzdWI6ICdSZWxvY2F0ZSBwZXJtYW5lbnQgY2FwaXRhbCB0byB0aGUgUG90b21hYyBmb3IgZnVsbCBkZWJ0IGFzc3VtcHRpb24gKCtTdXBwb3J0LCArQ3JlZGl0KScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3BoaWxhZGVscGhpYV9yZWJhdGUnLFxuICAgICAgICAgICAgdGl0bGU6ICdLZWVwIFBoaWxhZGVscGhpYSArIFNvdXRoZXJuIFNpbHZlciBSZWJhdGVzJyxcbiAgICAgICAgICAgIHN1YjogJ1BheSBkaXJlY3Qgc2lsdmVyIHJlYmF0ZXMgdG8gZGVidC1mcmVlIHN0YXRlcyAoSGVhdnkgU2lsdmVyIGNvc3QsICtTdXBwb3J0KScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3BhcnRpc2FuX3B1c2gnLFxuICAgICAgICAgICAgdGl0bGU6ICdGb3JjZSBhIE5vcnRoZXJuIFBhcnRpc2FuIFZvdGUnLFxuICAgICAgICAgICAgc3ViOiAnUmVmdXNlIGNhcGl0YWwgcmVsb2NhdGlvbjsgc2F2ZSBzaWx2ZXIgYnV0IHJpc2sgc2V2ZXJlIGFncmFyaWFuIGJhY2tsYXNoJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgICBwb2xpY3kuY2FwaXRhbERlYWwsXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAoaWQpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ2NhcGl0YWxEZWFsJywgaWQgYXMgUG9saWN5VmFsdWVzWydjYXBpdGFsRGVhbCddKVxuICAgICAgKTtcbiAgICAgIHRoaXMuYWRkVG9nZ2xlKFxuICAgICAgICAnMTAtWWVhciBUZW1wb3JhcnkgU2VhdCBpbiBQaGlsYWRlbHBoaWEnLFxuICAgICAgICAnR3JhbnRzIFBlbm5zeWx2YW5pYSBkZWxlZ2F0ZXMgYSBkZWNhZGUtbG9uZyBpbnRlcmltIGNhcGl0YWwgKCs2JSBTdXBwb3J0LCAtJDAuNU0gU2lsdmVyKS4nLFxuICAgICAgICBwb2xpY3kudGVtcFNlYXRDbGF1c2UsXG4gICAgICAgICh2YWwpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ3RlbXBTZWF0Q2xhdXNlJywgdmFsKVxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKGNoYXB0ZXJJZCA9PT0gMykge1xuICAgICAgdGhpcy5hZGRDaG9pY2VzKFxuICAgICAgICAnQ29uc3RpdHV0aW9uYWwgQ29uc3RydWN0aW9uIEFyZ3VtZW50JyxcbiAgICAgICAgJ0RlZmVuZCB0aGUgMjAteWVhciBOYXRpb25hbCBCYW5rIGNoYXJ0ZXIgYmVmb3JlIENvbmdyZXNzIGFuZCB0aGUgUHJlc2lkZW50OicsXG4gICAgICAgIFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2xvb3NlJyxcbiAgICAgICAgICAgIHRpdGxlOiAnTG9vc2UgQ29uc3RydWN0aW9uIChcIk5lY2Vzc2FyeSAmIFByb3BlclwiKScsXG4gICAgICAgICAgICBzdWI6ICdJbnZva2UgaW1wbGllZCBwb3dlcnMgZm9yIGEgc3Ryb25nIGNlbnRyYWwgYmFuayAoK01heCBDcmVkaXQsIC1BZ3JhcmlhbiBTdXBwb3J0KScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2JhbGFuY2VkJyxcbiAgICAgICAgICAgIHRpdGxlOiAnQmFsYW5jZWQgQ2hhcnRlciAmIENvbmdyZXNzaW9uYWwgQXVkaXRzJyxcbiAgICAgICAgICAgIHN1YjogJ0NhcCBmZWRlcmFsIHN0YWtlIGF0IDIwJSB3aXRoIG92ZXJzaWdodCAoK1N0cm9uZyBDcmVkaXQsIG1pbmltYWwgcHVzaGJhY2spJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnc3RyaWN0JyxcbiAgICAgICAgICAgIHRpdGxlOiAnU3RyaWN0IENvbnN0cnVjdGlvbiAoU3RhdGUgQmFua3MgT25seSknLFxuICAgICAgICAgICAgc3ViOiAnWWllbGQgdG8gc3RyaWN0IHJlYWRpbmcgb2YgdGhlIENvbnN0aXR1dGlvbiAoK0hpZ2ggU3VwcG9ydCwgLUNyZWRpdCBSYXRpbmcpJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgICBwb2xpY3kuY29uc3RydWN0aW9uTW9kZSxcbiAgICAgICAgZmFsc2UsXG4gICAgICAgIChpZCkgPT5cbiAgICAgICAgICB0aGlzLmVtaXQoJ3BvbGljeUNoYW5nZScsICdjb25zdHJ1Y3Rpb25Nb2RlJywgaWQgYXMgUG9saWN5VmFsdWVzWydjb25zdHJ1Y3Rpb25Nb2RlJ10pXG4gICAgICApO1xuICAgICAgdGhpcy5hZGRTbGlkZXIoXG4gICAgICAgICdQdWJsaWMgU3Vic2NyaXB0aW9uIEJhbmsgQ2FwaXRhbCcsXG4gICAgICAgIGAkJHtwb2xpY3kuYmFua0NhcGl0YWx9TWAsXG4gICAgICAgICdMYXJnZXIgYmFuayBjYXBpdGFsaXphdGlvbiBib29zdHMgc292ZXJlaWduIGNyZWRpdCBhbmQgc2lsdmVyIGxpcXVpZGl0eS4nLFxuICAgICAgICAyLFxuICAgICAgICAxMCxcbiAgICAgICAgMSxcbiAgICAgICAgcG9saWN5LmJhbmtDYXBpdGFsLFxuICAgICAgICAnJDJNIE1vZGVzdCcsXG4gICAgICAgICckMTBNIEdyYW5kJyxcbiAgICAgICAgKHYpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ2JhbmtDYXBpdGFsJywgdilcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChjaGFwdGVySWQgPT09IDQpIHtcbiAgICAgIHRoaXMuYWRkU2xpZGVyKFxuICAgICAgICAnQ3VzdG9tcyBJbXBvcnQgVGFyaWZmJyxcbiAgICAgICAgYCR7cG9saWN5LmN1c3RvbXNUYXJpZmZ9JWAsXG4gICAgICAgICdBdGxhbnRpYyBwb3J0IGR1dGllcyBmdW5kIHRoZSBUcmVhc3VyeSByZWxpYWJseTsgc3RlZXAgcmF0ZXMgaXJrIFNvdXRoZXJuIGltcG9ydGVycy4nLFxuICAgICAgICA1LFxuICAgICAgICAyNSxcbiAgICAgICAgMSxcbiAgICAgICAgcG9saWN5LmN1c3RvbXNUYXJpZmYsXG4gICAgICAgICc1JSBGcmVlIFRyYWRlJyxcbiAgICAgICAgJzI1JSBQcm90ZWN0aXZlJyxcbiAgICAgICAgKHYpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ2N1c3RvbXNUYXJpZmYnLCB2KVxuICAgICAgKTtcbiAgICAgIHRoaXMuYWRkU2xpZGVyKFxuICAgICAgICAnRG9tZXN0aWMgV2hpc2tleSBFeGNpc2UgVGF4JyxcbiAgICAgICAgYCR7cG9saWN5LndoaXNrZXlFeGNpc2V9XHUwMEEyL2dhbGAsXG4gICAgICAgICdHZW5lcmF0ZXMgc2lsdmVyIHJldmVudWUsIGJ1dCByYXRlcyBhYm92ZSAxMFx1MDBBMiBzaGFycGx5IGVyb2RlIEZyb250aWVyIFN0YWJpbGl0eSEnLFxuICAgICAgICAwLFxuICAgICAgICAzMCxcbiAgICAgICAgMixcbiAgICAgICAgcG9saWN5LndoaXNrZXlFeGNpc2UsXG4gICAgICAgICcwXHUwMEEyIFJlcGVhbGVkJyxcbiAgICAgICAgJzMwXHUwMEEyIFN0ZWVwJyxcbiAgICAgICAgKHYpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ3doaXNrZXlFeGNpc2UnLCB2KVxuICAgICAgKTtcbiAgICAgIHRoaXMuYWRkVG9nZ2xlKFxuICAgICAgICAnRGVwbG95IEZlZGVyYWwgUmV2ZW51ZSBDdXR0ZXJzICYgSW5zcGVjdG9ycycsXG4gICAgICAgICdCb29zdHMgc2lsdmVyIHRheCBjb2xsZWN0aW9uICgrJDEuNE0pLCBidXQgYW5nZXJzIHdlc3Rlcm4gZGlzdGlsbGVyaWVzICgtMTAlIFN0YWJpbGl0eSkuJyxcbiAgICAgICAgcG9saWN5LnJldmVudWVDdXR0ZXJzLFxuICAgICAgICAodmFsKSA9PiB0aGlzLmVtaXQoJ3BvbGljeUNoYW5nZScsICdyZXZlbnVlQ3V0dGVycycsIHZhbClcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChjaGFwdGVySWQgPT09IDUpIHtcbiAgICAgIHRoaXMuYWRkU2xpZGVyKFxuICAgICAgICAnRmlzY2FsIENvbXByb21pc2U6IEV4Y2lzZSBSYXRlIFJlbGllZicsXG4gICAgICAgIGAke3BvbGljeS5leGNpc2VSZWxpZWZ9JSBvZmZgLFxuICAgICAgICAnVHJpbW1pbmcgd2hpc2tleSBleGNpc2UgcmF0ZXMgY2FsbXMgbW9kZXJhdGUgZnJvbnRpZXIgZmFybWVycyBhdCBhIHNpbHZlciBjb3N0LicsXG4gICAgICAgIDAsXG4gICAgICAgIDYwLFxuICAgICAgICAxMCxcbiAgICAgICAgcG9saWN5LmV4Y2lzZVJlbGllZixcbiAgICAgICAgJzAlIEZpcm0nLFxuICAgICAgICAnNjAlIEdlbmVyb3VzJyxcbiAgICAgICAgKHYpID0+IHRoaXMuZW1pdCgncG9saWN5Q2hhbmdlJywgJ2V4Y2lzZVJlbGllZicsIHYpXG4gICAgICApO1xuICAgICAgdGhpcy5hZGRDaG9pY2VzKFxuICAgICAgICAnTWlsaXRhcnkgUG9zdHVyZTogU3RhdGUgTWlsaXRpYSBEZXBsb3ltZW50JyxcbiAgICAgICAgJ0RlY2lkZSBob3cgZmVkZXJhbCBhdXRob3JpdHkgcmVzcG9uZHMgdG8gYXJtZWQgdGF4IHJlc2lzdGFuY2U6JyxcbiAgICAgICAgW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnc3RhbmRfZG93bicsXG4gICAgICAgICAgICB0aXRsZTogJ1N0YW5kIERvd24nLFxuICAgICAgICAgICAgc3ViOiAnQXZvaWQgZm9yY2U7IHNhdmVzIHNpbHZlciBidXQgd2Vha2VucyBmZWRlcmFsIGNyZWRpdCAmIGxhdyBlbmZvcmNlbWVudCcsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2RlZmVuc2l2ZV9ndWFyZCcsXG4gICAgICAgICAgICB0aXRsZTogJ0RlZmVuc2l2ZSBTdGF0ZSBHdWFyZCcsXG4gICAgICAgICAgICBzdWI6ICdQcm90ZWN0IGNvdXJ0aG91c2VzICYgZW52b3lzICgtJDEuNk0gU2lsdmVyLCBzdGVhZHkgb3JkZXIpJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZmVkZXJhbF9tYXJjaCcsXG4gICAgICAgICAgICB0aXRsZTogJ0ZlZGVyYWxpemVkIE1pbGl0aWEgTWFyY2gnLFxuICAgICAgICAgICAgc3ViOiAnU2hvdyBkZWNpc2l2ZSBmZWRlcmFsIHJlc29sdmUgKCtIaWdoIENyZWRpdCwgLSQzLjBNOyBwYWlyIHdpdGggc3Vic2lkaWVzISknLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICAgIHBvbGljeS5taWxpdGlhUG9zdHVyZSxcbiAgICAgICAgZmFsc2UsXG4gICAgICAgIChpZCkgPT4gdGhpcy5lbWl0KCdwb2xpY3lDaGFuZ2UnLCAnbWlsaXRpYVBvc3R1cmUnLCBpZCBhcyBQb2xpY3lWYWx1ZXNbJ21pbGl0aWFQb3N0dXJlJ10pXG4gICAgICApO1xuICAgICAgdGhpcy5hZGRTbGlkZXIoXG4gICAgICAgICdEaXBsb21hdGljIEVudm95cyAmIEdyYWluLVRyYW5zcG9ydCBTdWJzaWRpZXMnLFxuICAgICAgICBgJCR7cG9saWN5LmdyYWluU3Vic2lkeS50b0ZpeGVkKDEpfU1gLFxuICAgICAgICAnRnVuZCB0dXJucGlrZXMgJiByaXZlciBiYXJnZXMgc28gd2VzdGVybiBmYXJtZXJzIGNhbiBzaGlwIHJhdyBncmFpbiBlYXN0IHByb2ZpdGFibHkuJyxcbiAgICAgICAgMCxcbiAgICAgICAgNCxcbiAgICAgICAgMC41LFxuICAgICAgICBwb2xpY3kuZ3JhaW5TdWJzaWR5LFxuICAgICAgICAnJDAuME0gTm9uZScsXG4gICAgICAgICckNC4wTSBGdWxsIFJlbGllZicsXG4gICAgICAgICh2KSA9PiB0aGlzLmVtaXQoJ3BvbGljeUNoYW5nZScsICdncmFpblN1YnNpZHknLCB2KVxuICAgICAgKTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZUZvcmVjYXN0KGNoYXB0ZXJJZCwgcG9saWN5LCBtZXRyaWNzKTtcbiAgfVxuXG4gIHVwZGF0ZUZvcmVjYXN0KGNoYXB0ZXJJZDogQ2hhcHRlcklkLCBwb2xpY3k6IFBvbGljeVZhbHVlcywgbWV0cmljczogVHJlYXN1cnlNZXRyaWNzKTogdm9pZCB7XG4gICAgY29uc3QgcHJldmlldyA9IGV2YWx1YXRlQ2hhcHRlcihjaGFwdGVySWQsIHBvbGljeSwgbWV0cmljcykuZGVsdGFzO1xuICAgIHRoaXMuZm9yZWNhc3RDaGlwcy5pbm5lckhUTUwgPSAnJztcblxuICAgIGNvbnN0IGl0ZW1zOiB7IGxhYmVsOiBzdHJpbmc7IHZhbDogbnVtYmVyOyBmbXQ6IChuOiBudW1iZXIpID0+IHN0cmluZyB9W10gPSBbXG4gICAgICB7IGxhYmVsOiAnQ3JlZGl0JywgdmFsOiBwcmV2aWV3LmNyZWRpdFJhdGluZywgZm10OiAobikgPT4gYCR7biA+IDAgPyAnKycgOiAnJ30ke259YCB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1NpbHZlcicsXG4gICAgICAgIHZhbDogcHJldmlldy5zaWx2ZXJSZXNlcnZlcyxcbiAgICAgICAgZm10OiAobikgPT4gYCR7biA+IDAgPyAnKycgOiAnLSd9JCR7TWF0aC5hYnMobikudG9GaXhlZCgxKX1NYCxcbiAgICAgIH0sXG4gICAgICB7IGxhYmVsOiAnU3VwcG9ydCcsIHZhbDogcHJldmlldy5hZ3JhcmlhblN1cHBvcnQsIGZtdDogKG4pID0+IGAke24gPiAwID8gJysnIDogJyd9JHtufSVgIH0sXG4gICAgICB7IGxhYmVsOiAnRnJvbnRpZXInLCB2YWw6IHByZXZpZXcuZnJvbnRpZXJTdGFiaWxpdHksIGZtdDogKG4pID0+IGAke24gPiAwID8gJysnIDogJyd9JHtufSVgIH0sXG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgaXRlbSBvZiBpdGVtcykge1xuICAgICAgY29uc3Qgc3BhbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIGNvbnN0IGNscyA9IGl0ZW0udmFsID4gMC4wNSA/ICdwb3MnIDogaXRlbS52YWwgPCAtMC4wNSA/ICduZWcnIDogJyc7XG4gICAgICBzcGFuLmNsYXNzTmFtZSA9IGBmLWNoaXAgJHtjbHN9YDtcbiAgICAgIHNwYW4udGV4dENvbnRlbnQgPSBgJHtpdGVtLmxhYmVsfSAke01hdGguYWJzKGl0ZW0udmFsKSA8IDAuMDUgPyAnMCcgOiBpdGVtLmZtdChpdGVtLnZhbCl9YDtcbiAgICAgIHRoaXMuZm9yZWNhc3RDaGlwcy5hcHBlbmRDaGlsZChzcGFuKTtcbiAgICB9XG4gIH1cblxuICBzaG93UmVzb2x1dGlvbihyZXM6IENoYXB0ZXJSZXNvbHV0aW9uLCBpc0ZpbmFsQ2hhcHRlcjogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucG9saWN5Rm9saW8uY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMucmVzQ2FyZC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG5cbiAgICB0aGlzLnJlc0JhZGdlLnRleHRDb250ZW50ID0gcmVzLnBhc3NlZCA/ICdCaWxsIFNlYWxlZCBJbnRvIExhdycgOiAnQ29udGVzdGVkIERlY3JlZSc7XG4gICAgdGhpcy5yZXNCYWRnZS5jbGFzc05hbWUgPSBgcmVzLWJhZGdlICR7cmVzLnBhc3NlZCA/ICcnIDogJ3dhcm4nfWA7XG4gICAgdGhpcy5yZXNIZWFkbGluZS50ZXh0Q29udGVudCA9IHJlcy5oZWFkbGluZTtcbiAgICB0aGlzLnJlc1RleHQudGV4dENvbnRlbnQgPSByZXMubmFycmF0aXZlO1xuICAgIHRoaXMucmVzTm90ZS50ZXh0Q29udGVudCA9IHJlcy5oaXN0b3JpY2FsTm90ZTtcblxuICAgIGNvbnN0IGQgPSByZXMuZGVsdGFzO1xuICAgIHRoaXMucmVzRGVsdGFzLmlubmVySFRNTCA9IGBcbiAgICAgICR7dGhpcy5kZWx0YVJvd0h0bWwoJ0NyZWRpdCBSYXRpbmcnLCBkLmNyZWRpdFJhdGluZywgJycpfVxuICAgICAgJHt0aGlzLmRlbHRhUm93SHRtbCgnU2lsdmVyIFJlc2VydmVzJywgZC5zaWx2ZXJSZXNlcnZlcywgJ00nLCAnJCcpfVxuICAgICAgJHt0aGlzLmRlbHRhUm93SHRtbCgnQWdyYXJpYW4gU3VwcG9ydCcsIGQuYWdyYXJpYW5TdXBwb3J0LCAnJScpfVxuICAgICAgJHt0aGlzLmRlbHRhUm93SHRtbCgnRnJvbnRpZXIgU3RhYmlsaXR5JywgZC5mcm9udGllclN0YWJpbGl0eSwgJyUnKX1cbiAgICBgO1xuXG4gICAgdGhpcy5idG5OZXh0LnRleHRDb250ZW50ID0gaXNGaW5hbENoYXB0ZXJcbiAgICAgID8gJ0luc3BlY3QgMTc5NSBGaW5hbCBBdWRpdCBcdTIxOTInXG4gICAgICA6ICdBZHZhbmNlIHRvIE5leHQgQ2hhcHRlciBcdTIxOTInO1xuICB9XG5cbiAgcHJpdmF0ZSBkZWx0YVJvd0h0bWwobGFiZWw6IHN0cmluZywgdmFsOiBudW1iZXIsIHN1ZmZpeDogc3RyaW5nLCBwcmVmaXggPSAnJyk6IHN0cmluZyB7XG4gICAgY29uc3QgY2xzID0gdmFsID4gMC4wNSA/ICdwb3MnIDogdmFsIDwgLTAuMDUgPyAnbmVnJyA6ICcnO1xuICAgIGNvbnN0IHNpZ24gPSB2YWwgPiAwLjA1ID8gJysnIDogdmFsIDwgLTAuMDUgPyAnLScgOiAnJztcbiAgICBjb25zdCBudW0gPVxuICAgICAgTWF0aC5hYnModmFsKSA8IDAuMDVcbiAgICAgICAgPyAnMCdcbiAgICAgICAgOiBzdWZmaXggPT09ICdNJ1xuICAgICAgICAgID8gYCR7c2lnbn0ke3ByZWZpeH0ke01hdGguYWJzKHZhbCkudG9GaXhlZCgxKX0ke3N1ZmZpeH1gXG4gICAgICAgICAgOiBgJHtzaWdufSR7TWF0aC5yb3VuZChNYXRoLmFicyh2YWwpKX0ke3N1ZmZpeH1gO1xuICAgIHJldHVybiBgPGRpdiBjbGFzcz1cInJlcy1kZWx0YS1yb3dcIj48c3Bhbj4ke2xhYmVsfTwvc3Bhbj48c3BhbiBjbGFzcz1cInJlcy1kZWx0YS12YWwgJHtjbHN9XCI+JHtudW19PC9zcGFuPjwvZGl2PmA7XG4gIH1cblxuICBzaG93RW5kU3VtbWFyeShzdW1tYXJ5OiBFbmRTdW1tYXJ5LCBtZXRyaWNzOiBUcmVhc3VyeU1ldHJpY3MpOiB2b2lkIHtcbiAgICB0aGlzLnBvbGljeUZvbGlvLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnJlc0NhcmQuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuXG4gICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSBzdW1tYXJ5LnZpY3RvcnlcbiAgICAgID8gJzE3OTUgXHUwMEI3IFRyZWFzdXJ5IEZpbmFsIEF1ZGl0IFx1MDBCNyBWaWN0b3J5J1xuICAgICAgOiAnVHJlYXN1cnkgQXVkaXQgXHUwMEI3IFRlcm0gRW5kZWQnO1xuICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSBzdW1tYXJ5LnRpdGxlO1xuICAgIHRoaXMuZW5kR3JhZGUudGV4dENvbnRlbnQgPSBzdW1tYXJ5LmdyYWRlO1xuICAgIHRoaXMuZW5kVGllci50ZXh0Q29udGVudCA9IHN1bW1hcnkudGllckxhYmVsO1xuICAgIHRoaXMuZW5kU3VidGl0bGUudGV4dENvbnRlbnQgPSBzdW1tYXJ5LnN1YnRpdGxlO1xuICAgIHRoaXMuZW5kU3VtbWFyeS50ZXh0Q29udGVudCA9IHN1bW1hcnkuZXBpbG9ndWU7XG5cbiAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPjxkaXYgY2xhc3M9XCJlbmQtc3RhdC1rXCI+TmF0aW9uYWwgQ3JlZGl0PC9kaXY+PGRpdiBjbGFzcz1cImVuZC1zdGF0LXZcIj4ke21ldHJpY3MuY3JlZGl0UmF0aW5nfSAvIDEwMDwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0XCI+PGRpdiBjbGFzcz1cImVuZC1zdGF0LWtcIj5TaWx2ZXIgUmVzZXJ2ZXM8L2Rpdj48ZGl2IGNsYXNzPVwiZW5kLXN0YXQtdlwiPiQke21ldHJpY3Muc2lsdmVyUmVzZXJ2ZXMudG9GaXhlZCgxKX1NPC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj48ZGl2IGNsYXNzPVwiZW5kLXN0YXQta1wiPkFncmFyaWFuIFN1cHBvcnQ8L2Rpdj48ZGl2IGNsYXNzPVwiZW5kLXN0YXQtdlwiPiR7bWV0cmljcy5hZ3JhcmlhblN1cHBvcnR9JTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0XCI+PGRpdiBjbGFzcz1cImVuZC1zdGF0LWtcIj5Gcm9udGllciBTdGFiaWxpdHk8L2Rpdj48ZGl2IGNsYXNzPVwiZW5kLXN0YXQtdlwiPiR7bWV0cmljcy5mcm9udGllclN0YWJpbGl0eX0lPC9kaXY+PC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgYWRkU2xpZGVyKFxuICAgIG5hbWU6IHN0cmluZyxcbiAgICB2YWxUZXh0OiBzdHJpbmcsXG4gICAgdGlwOiBzdHJpbmcsXG4gICAgbWluOiBudW1iZXIsXG4gICAgbWF4OiBudW1iZXIsXG4gICAgc3RlcDogbnVtYmVyLFxuICAgIHZhbHVlOiBudW1iZXIsXG4gICAgbWluTGFiZWw6IHN0cmluZyxcbiAgICBtYXhMYWJlbDogc3RyaW5nLFxuICAgIG9uQ2hhbmdlOiAodjogbnVtYmVyKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGJsb2NrID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYmxvY2suY2xhc3NOYW1lID0gJ2NvbnRyb2wtYmxvY2snO1xuICAgIGJsb2NrLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWhlYWRcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJjb250cm9sLW5hbWVcIj4ke25hbWV9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNvbnRyb2wtdmFsXCI+JHt2YWxUZXh0fTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtdGlwXCI+JHt0aXB9PC9kaXY+XG4gICAgICA8aW5wdXQgdHlwZT1cInJhbmdlXCIgY2xhc3M9XCJsZWRnZXItc2xpZGVyXCIgbWluPVwiJHttaW59XCIgbWF4PVwiJHttYXh9XCIgc3RlcD1cIiR7c3RlcH1cIiB2YWx1ZT1cIiR7dmFsdWV9XCIgLz5cbiAgICAgIDxkaXYgY2xhc3M9XCJzbGlkZXItc2NhbGVcIj48c3Bhbj4ke21pbkxhYmVsfTwvc3Bhbj48c3Bhbj4ke21heExhYmVsfTwvc3Bhbj48L2Rpdj5cbiAgICBgO1xuICAgIGNvbnN0IHNsaWRlciA9IGJsb2NrLnF1ZXJ5U2VsZWN0b3IoJ2lucHV0JykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgICBjb25zdCB2YWxTcGFuID0gYmxvY2sucXVlcnlTZWxlY3RvcignLmNvbnRyb2wtdmFsJykgYXMgSFRNTEVsZW1lbnQ7XG4gICAgc2xpZGVyLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgY29uc3QgdiA9IHBhcnNlRmxvYXQoc2xpZGVyLnZhbHVlKTtcbiAgICAgIGlmICh2YWxUZXh0LnN0YXJ0c1dpdGgoJyQnKSkgdmFsU3Bhbi50ZXh0Q29udGVudCA9IGAkJHtzdGVwIDwgMSA/IHYudG9GaXhlZCgxKSA6IHZ9TWA7XG4gICAgICBlbHNlIGlmICh2YWxUZXh0LmluY2x1ZGVzKCdcdTAwQTInKSkgdmFsU3Bhbi50ZXh0Q29udGVudCA9IGAke3Z9XHUwMEEyL2dhbGA7XG4gICAgICBlbHNlIGlmICh2YWxUZXh0LmluY2x1ZGVzKCdvZmYnKSkgdmFsU3Bhbi50ZXh0Q29udGVudCA9IGAke3Z9JSBvZmZgO1xuICAgICAgZWxzZSB2YWxTcGFuLnRleHRDb250ZW50ID0gYCR7dn0lYDtcbiAgICAgIG9uQ2hhbmdlKHYpO1xuICAgIH0pO1xuICAgIHRoaXMuZm9saW9Cb2R5LmFwcGVuZENoaWxkKGJsb2NrKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkQ2hvaWNlcyhcbiAgICBuYW1lOiBzdHJpbmcsXG4gICAgdGlwOiBzdHJpbmcsXG4gICAgb3B0aW9uczogeyBpZDogc3RyaW5nOyB0aXRsZTogc3RyaW5nOyBzdWI6IHN0cmluZyB9W10sXG4gICAgc2VsZWN0ZWRJZDogc3RyaW5nLFxuICAgIHR3b0NvbDogYm9vbGVhbixcbiAgICBvblNlbGVjdDogKGlkOiBzdHJpbmcpID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgYmxvY2sgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBibG9jay5jbGFzc05hbWUgPSAnY29udHJvbC1ibG9jayc7XG4gICAgYmxvY2suaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtaGVhZFwiPjxzcGFuIGNsYXNzPVwiY29udHJvbC1uYW1lXCI+JHtuYW1lfTwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLXRpcFwiPiR7dGlwfTwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1ncmlkICR7dHdvQ29sID8gJ3R3by1jb2wnIDogJyd9XCI+PC9kaXY+XG4gICAgYDtcbiAgICBjb25zdCBncmlkID0gYmxvY2sucXVlcnlTZWxlY3RvcignLmNob2ljZS1ncmlkJykhO1xuICAgIGNvbnN0IGJ1dHRvbnM6IEhUTUxCdXR0b25FbGVtZW50W10gPSBbXTtcblxuICAgIGZvciAoY29uc3Qgb3B0IG9mIG9wdGlvbnMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgY2hvaWNlLWJ0biAke29wdC5pZCA9PT0gc2VsZWN0ZWRJZCA/ICdzZWxlY3RlZCcgOiAnJ31gO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImNob2ljZS1idG4tdGl0bGVcIj4ke29wdC50aXRsZX08L3NwYW4+PHNwYW4gY2xhc3M9XCJjaG9pY2UtYnRuLXN1YlwiPiR7b3B0LnN1Yn08L3NwYW4+YDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgYnV0dG9ucy5mb3JFYWNoKChiKSA9PiBiLmNsYXNzTGlzdC5yZW1vdmUoJ3NlbGVjdGVkJykpO1xuICAgICAgICBidG4uY2xhc3NMaXN0LmFkZCgnc2VsZWN0ZWQnKTtcbiAgICAgICAgb25TZWxlY3Qob3B0LmlkKTtcbiAgICAgIH0pO1xuICAgICAgYnV0dG9ucy5wdXNoKGJ0bik7XG4gICAgICBncmlkLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgdGhpcy5mb2xpb0JvZHkuYXBwZW5kQ2hpbGQoYmxvY2spO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRUb2dnbGUoXG4gICAgbmFtZTogc3RyaW5nLFxuICAgIHRpcDogc3RyaW5nLFxuICAgIGFjdGl2ZTogYm9vbGVhbixcbiAgICBvblRvZ2dsZTogKHZhbDogYm9vbGVhbikgPT4gdm9pZFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBkaXYuY2xhc3NOYW1lID0gYGNsYXVzZS10b2dnbGUgJHthY3RpdmUgPyAnYWN0aXZlJyA6ICcnfWA7XG4gICAgZGl2LnNldEF0dHJpYnV0ZSgncm9sZScsICdjaGVja2JveCcpO1xuICAgIGRpdi5zZXRBdHRyaWJ1dGUoJ2FyaWEtY2hlY2tlZCcsIFN0cmluZyhhY3RpdmUpKTtcbiAgICBkaXYudGFiSW5kZXggPSAwO1xuICAgIGRpdi5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY2xhdXNlLWJveFwiPiR7YWN0aXZlID8gJ1x1MjcxMycgOiAnJ308L2Rpdj5cbiAgICAgIDxkaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLW5hbWVcIiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O1wiPiR7bmFtZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtdGlwXCIgc3R5bGU9XCJtYXJnaW46MDtcIj4ke3RpcH08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgbGV0IHN0YXRlID0gYWN0aXZlO1xuICAgIGNvbnN0IHRvZ2dsZSA9ICgpID0+IHtcbiAgICAgIHN0YXRlID0gIXN0YXRlO1xuICAgICAgZGl2LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHN0YXRlKTtcbiAgICAgIGRpdi5zZXRBdHRyaWJ1dGUoJ2FyaWEtY2hlY2tlZCcsIFN0cmluZyhzdGF0ZSkpO1xuICAgICAgKGRpdi5xdWVyeVNlbGVjdG9yKCcuY2xhdXNlLWJveCcpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IHN0YXRlID8gJ1x1MjcxMycgOiAnJztcbiAgICAgIG9uVG9nZ2xlKHN0YXRlKTtcbiAgICB9O1xuICAgIGRpdi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRvZ2dsZSk7XG4gICAgZGl2LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0b2dnbGUoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLmZvbGlvQm9keS5hcHBlbmRDaGlsZChkaXYpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFBQVE7QUFFM0QsZUFBTztBQUFBLE1BQ1Q7QUFTQSxlQUFTLFdBQVcsU0FBUyxLQUFLO0FBQ2hDLFlBQUksRUFBRSxRQUFRLGlCQUFpQixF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V0FBVyxlQUFlLEVBQUU7QUFBQSxVQUNuQztBQUNBLGVBQUssZ0JBQWdCO0FBQUEsUUFDdkI7QUFBQSxRQUNBLE9BQU8sTUFBTTtBQUNYLGVBQUssU0FBUztBQUNkLGVBQUssTUFBTSxNQUFNLE1BQU0sV0FBVztBQUFBLFFBQ3BDO0FBQUEsUUFDQSxRQUFRLE1BQU07QUFDWixlQUFLLFNBQVM7QUFDZCxlQUFLLE1BQU0sTUFBTSxPQUFPLFdBQVc7QUFBQSxRQUNyQztBQUFBLFFBQ0EsV0FBVyxNQUFNLEtBQUssVUFBVTtBQUFBLFFBQ2hDLFlBQVksTUFBTSxLQUFLLFdBQVc7QUFBQSxRQUNsQyxhQUFhLE1BQU0sS0FBSyxZQUFZO0FBQUEsUUFDcEMsU0FBUyxNQUFNLEtBQUssUUFBUTtBQUFBLFFBQzVCLFdBQVcsQ0FBQyxLQUFLLFFBQVEsS0FBSyxVQUFVLEtBQUssR0FBRztBQUFBLE1BQ2xEO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxNQUFNLE1BQU0sSUFBSSxpQkFBaUI7QUFDakMsT0FBSyxJQUFJLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
