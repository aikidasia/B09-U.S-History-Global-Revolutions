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

  // ../tmp/pf-build-phaser-shim-AuJdKD/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-AuJdKD/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/game/simulation.ts
  var ROW_COUNTS = [18, 23, 27, 32];
  var BLOC_CONFIGS = [
    {
      id: "northern",
      name: "Northern Progressive Bloc",
      shortName: "Northern",
      description: "Firmly backs Title II public accommodations and federal voting-rights preclearance. Expects Enforcement \u2265 60%.",
      bargainTitle: "Enforcement Caucus Pledge",
      bargainNote: "Already unified in the Coalition.",
      baseWhipPower: 1,
      baseBargainCost: 4,
      coalition: 36,
      undecided: 0,
      filibuster: 0
    },
    {
      id: "northeast",
      name: "Northeast Bipartisan Moderates",
      shortName: "Northeast",
      description: "Supportive of civil rights but cautious on federal-state jurisdiction. Highly receptive to committee whipping.",
      bargainTitle: "Bipartisan Committee Assurance",
      bargainNote: "Minor procedural clarification to lock in remaining holdouts.",
      baseWhipPower: 1,
      baseBargainCost: 5,
      coalition: 10,
      undecided: 4,
      filibuster: 0
    },
    {
      id: "midwest",
      name: "Midwest Swing Moderates",
      shortName: "Midwest",
      description: "The decisive hinge of the 67-vote cloture supermajority. Responds strongly to Public Opinion and committee deals.",
      bargainTitle: "State-Agency Grace Period",
      bargainNote: "Gives state commissions 30 days before federal intervention.",
      baseWhipPower: 1,
      baseBargainCost: 6,
      coalition: 6,
      undecided: 10,
      filibuster: 0
    },
    {
      id: "western",
      name: "Western & Mountain Bloc",
      shortName: "Western",
      description: "Independent swing votes skeptical of cloture precedent. Persuaded by public momentum or targeted compromises.",
      bargainTitle: "Judicial Review Refinement",
      bargainNote: "Clarifies federal court review procedures on enforcement orders.",
      baseWhipPower: 1,
      baseBargainCost: 6,
      coalition: 4,
      undecided: 6,
      filibuster: 2
    },
    {
      id: "border",
      name: "Border-State Swing Bloc",
      shortName: "Border",
      description: "Tough swing votes under intense home-state pressure. Televised grassroots marches and bargains move them.",
      bargainTitle: "Phased Compliance Schedule",
      bargainNote: "Gradual rollout of public-accommodations enforcement provisions.",
      baseWhipPower: 1,
      baseBargainCost: 8,
      coalition: 0,
      undecided: 5,
      filibuster: 3
    },
    {
      id: "filibuster",
      name: "Filibuster Bloc",
      shortName: "Filibuster",
      description: "Entrenched opposition holding the Senate floor with marathon speeches and procedural amendments to run out Day 60.",
      bargainTitle: "No Compromise Available",
      bargainNote: "Refuses cloture; defeat them by reaching 67 votes elsewhere.",
      baseWhipPower: 0,
      baseBargainCost: 12,
      coalition: 0,
      undecided: 0,
      filibuster: 14
    }
  ];
  var SCHEDULED_EVENTS = {
    7: {
      id: "ev_jury_rider",
      day: 7,
      type: "amendment",
      tag: "Procedural Amendment",
      headline: "Jury-Trial Gutting Amendment",
      description: "Filibuster leaders attach a rider weakening federal contempt enforcement for public-accommodations violations.",
      effectSummary: "If uncountered by Prime-Time Press: -9% Enforcement Strength.",
      penaltyEnforcement: 9
    },
    13: {
      id: "ev_selma_march",
      day: 13,
      type: "positive",
      tag: "Televised Grassroots March",
      headline: "Selma to Montgomery Broadcast",
      description: "Millions watch peaceful marchers demand federal voting-rights protection across Alabama highways. Public outrage surges.",
      effectSummary: "Immediate: +12% Public Opinion, +1 Moderate Vote, Voting Rights Preclearance momentum!",
      immediateOpinion: 12,
      immediateVotes: 1
    },
    19: {
      id: "ev_media_scandal",
      day: 19,
      type: "scandal",
      tag: "Media Scandal",
      headline: "Partisan Leak Targets Floor Whips",
      description: "A hostile newspaper column accuses coalition strategists of secret committee horse-trading, rattling swing moderates.",
      effectSummary: "If uncountered by Prime-Time Press: -9% Public Opinion & -1 Coalition vote.",
      penaltyOpinion: 9,
      penaltyVotes: 1
    },
    25: {
      id: "ev_quorum_call",
      day: 25,
      type: "filibuster",
      tag: "Filibuster Tactic",
      headline: "Overnight Quorum Call Marathon",
      description: "Nonstop 24-hour floor speeches exhaust bipartisan allies and threaten to slip wavering moderates back to Undecided.",
      effectSummary: "If uncountered by Prime-Time Press: -2 Coalition votes slip to Undecided.",
      penaltyVotes: 2
    },
    31: {
      id: "ev_state_optout",
      day: 31,
      type: "amendment",
      tag: "Procedural Amendment",
      headline: "Public-Accommodations Opt-Out Rider",
      description: "Opposition introduces an amendment allowing states to exempt local businesses from Title II civil rights enforcement.",
      effectSummary: "If uncountered by Prime-Time Press: -10% Enforcement Strength.",
      penaltyEnforcement: 10
    },
    37: {
      id: "ev_civic_rally",
      day: 37,
      type: "positive",
      tag: "Grassroots Momentum",
      headline: "National Clergy & Labor Petition",
      description: "Bipartisan faith, civic, and labor delegations fill the Capitol rotunda calling for immediate Senate cloture.",
      effectSummary: "Immediate: +8% Public Opinion & +1 Moderate Vote.",
      immediateOpinion: 8,
      immediateVotes: 1
    },
    43: {
      id: "ev_recommit_motion",
      day: 43,
      type: "amendment",
      tag: "Procedural Motion",
      headline: "Motion to Recommit to Committee",
      description: "Filibuster strategists attempt a surprise floor motion to bury the voting-rights preclearance bill back in committee.",
      effectSummary: "If uncountered by Prime-Time Press: -2 Coalition votes & -6% Public Opinion.",
      penaltyVotes: 2,
      penaltyOpinion: 6
    },
    49: {
      id: "ev_amendment_barrage",
      day: 49,
      type: "amendment",
      tag: "Procedural Amendment",
      headline: "Late-Night Preclearance Gutting Rider",
      description: "Dozens of weakening amendments target federal voting-rights registrars and ballot-access preclearance.",
      effectSummary: "If uncountered by Prime-Time Press: -10% Enforcement Strength.",
      penaltyEnforcement: 10
    },
    55: {
      id: "ev_final_spotlight",
      day: 55,
      type: "positive",
      tag: "National Broadcast",
      headline: "Historic Cloture Countdown",
      description: "Evening networks broadcast the Senate roll-call tally board nationwide as the 60-day filibuster approaches its climax.",
      effectSummary: "Immediate: +7% Public Opinion.",
      immediateOpinion: 7
    }
  };
  var LegislativeSim = class extends eventemitter3_default {
    maxDays = 60;
    clotureTarget = 67;
    minEnforcement = 60;
    maxActionPoints = 4;
    screen = "title";
    victory = false;
    lossReason = "none";
    day = 1;
    actionPoints = 4;
    enforcement = 82;
    publicOpinion = 54;
    selectedBlocId = "midwest";
    activeEvent = null;
    selmaOccurred = false;
    opinionHistory = [];
    logs = [];
    seats = [];
    blocs = {};
    constructor() {
      super();
      this.reset("title");
    }
    reset(targetScreen = "playing") {
      this.screen = targetScreen;
      this.victory = false;
      this.lossReason = "none";
      this.day = 1;
      this.actionPoints = this.maxActionPoints;
      this.enforcement = 82;
      this.publicOpinion = 54;
      this.selectedBlocId = "midwest";
      this.activeEvent = null;
      this.selmaOccurred = false;
      this.opinionHistory = [{ day: 1, value: 54 }];
      this.logs = [
        {
          day: 1,
          text: "Senate floor opens. 56 Yea pledged; assemble 67 votes for Rule XXII Cloture before Day 60.",
          tone: "neutral"
        }
      ];
      this.buildSeatsAndBlocs();
      this.emit("update", this.getSnapshot());
    }
    buildSeatsAndBlocs() {
      const slots = [];
      for (let r = 0; r < ROW_COUNTS.length; r++) {
        const count = ROW_COUNTS[r];
        for (let i = 0; i < count; i++) {
          const angleFrac = (i + 0.5) / count;
          slots.push({ row: r, indexInRow: i, angleFrac });
        }
      }
      slots.sort((a, b) => a.angleFrac - b.angleFrac || a.row - b.row);
      const blocsMap = {};
      const seats = [];
      let cursor = 0;
      for (const cfg of BLOC_CONFIGS) {
        const total = cfg.coalition + cfg.undecided + cfg.filibuster;
        const seatIds = [];
        for (let k = 0; k < total; k++) {
          const slot = slots[cursor];
          let status = "filibuster";
          if (k < cfg.coalition) {
            status = "coalition";
          } else if (k < cfg.coalition + cfg.undecided) {
            status = "undecided";
          }
          seats.push({
            id: cursor,
            blocId: cfg.id,
            status,
            row: slot.row,
            indexInRow: slot.indexInRow
          });
          seatIds.push(cursor);
          cursor++;
        }
        blocsMap[cfg.id] = {
          id: cfg.id,
          name: cfg.name,
          shortName: cfg.shortName,
          description: cfg.description,
          bargainTitle: cfg.bargainTitle,
          bargainNote: cfg.bargainNote,
          baseWhipPower: cfg.baseWhipPower,
          baseBargainCost: cfg.baseBargainCost,
          seatIds
        };
      }
      this.seats = seats;
      this.blocs = blocsMap;
    }
    startGame() {
      this.reset("playing");
      this.emit("gavelStrike", false);
    }
    selectBloc(blocId) {
      if (this.selectedBlocId === blocId) return;
      this.selectedBlocId = blocId;
      this.emit("update", this.getSnapshot());
    }
    getBlocCounts(blocId) {
      const bloc = this.blocs[blocId];
      let coalition = 0;
      let undecided = 0;
      let filibuster = 0;
      for (const id of bloc.seatIds) {
        const s = this.seats[id].status;
        if (s === "coalition") coalition++;
        else if (s === "undecided") undecided++;
        else filibuster++;
      }
      return { coalition, undecided, filibuster };
    }
    getBargainEnforcementCost(blocId) {
      const bloc = this.blocs[blocId];
      const discount = this.publicOpinion >= 70 ? 2 : this.publicOpinion >= 62 ? 1 : 0;
      return Math.max(3, bloc.baseBargainCost - discount);
    }
    getWhipYield(blocId) {
      if (blocId === "filibuster" || blocId === "northern") return 0;
      const bonusThreshold = blocId === "border" ? 74 : 64;
      return this.publicOpinion >= bonusThreshold ? 2 : 1;
    }
    whipBloc(blocId = this.selectedBlocId) {
      if (this.screen !== "playing") return { ok: false, message: "Session not active.", flippedSeats: [] };
      if (this.actionPoints < 1) return { ok: false, message: "Not enough Political Capital (AP).", flippedSeats: [] };
      const bloc = this.blocs[blocId];
      const undecidedSeats = bloc.seatIds.filter((id) => this.seats[id].status === "undecided");
      if (undecidedSeats.length === 0) {
        return { ok: false, message: `No undecided moderates left in ${bloc.shortName}.`, flippedSeats: [] };
      }
      this.actionPoints -= 1;
      const countToFlip = Math.min(this.getWhipYield(blocId), undecidedSeats.length);
      const flipped = undecidedSeats.slice(0, countToFlip);
      for (const id of flipped) {
        this.seats[id].status = "coalition";
      }
      this.publicOpinion = Math.min(98, this.publicOpinion + 1);
      this.addLog(
        `Whipped ${bloc.shortName}: +${flipped.length} bipartisan ${flipped.length === 1 ? "vote" : "votes"} joined Coalition.`,
        "good"
      );
      this.emit("seatsFlipped", flipped, "coalition", "whip");
      this.emit("update", this.getSnapshot());
      return {
        ok: true,
        message: `Secured +${flipped.length} ${bloc.shortName} vote(s).`,
        flippedSeats: flipped,
        deltaOpinion: 1
      };
    }
    backroomBargain(blocId = this.selectedBlocId) {
      if (this.screen !== "playing") return { ok: false, message: "Session not active.", flippedSeats: [] };
      if (this.actionPoints < 2) return { ok: false, message: "Need 2 AP for Backroom Bargain.", flippedSeats: [] };
      if (blocId === "filibuster" || blocId === "northern") {
        return { ok: false, message: "Select a swing or moderate bloc to negotiate.", flippedSeats: [] };
      }
      const bloc = this.blocs[blocId];
      const undecidedSeats = bloc.seatIds.filter((id) => this.seats[id].status === "undecided");
      const softFilibuster = bloc.seatIds.filter((id) => this.seats[id].status === "filibuster");
      const pool = [...undecidedSeats, ...softFilibuster];
      if (pool.length === 0) {
        return { ok: false, message: `${bloc.shortName} is already fully in the Coalition.`, flippedSeats: [] };
      }
      const teethCost = this.getBargainEnforcementCost(blocId);
      const yieldCount = this.publicOpinion >= 68 || this.selmaOccurred ? 3 : 2;
      const flipped = pool.slice(0, Math.min(yieldCount, pool.length));
      this.actionPoints -= 2;
      for (const id of flipped) {
        this.seats[id].status = "coalition";
      }
      this.enforcement = Math.max(0, this.enforcement - teethCost);
      this.addLog(
        `Bargain (${bloc.bargainTitle}): +${flipped.length} ${bloc.shortName} votes, -${teethCost}% Enforcement.`,
        this.enforcement < 66 ? "warn" : "good"
      );
      this.emit("seatsFlipped", flipped, "coalition", "bargain");
      this.emit("gavelStrike", false);
      if (this.enforcement < this.minEnforcement) {
        this.triggerLoss("gutted");
        return {
          ok: true,
          message: "Enforcement gutted below 60%!",
          flippedSeats: flipped,
          deltaEnforcement: -teethCost
        };
      }
      this.emit("update", this.getSnapshot());
      return {
        ok: true,
        message: `${bloc.bargainTitle}: +${flipped.length} votes (-${teethCost}% Enforcement).`,
        flippedSeats: flipped,
        deltaEnforcement: -teethCost
      };
    }
    primeTimePress() {
      if (this.screen !== "playing") return { ok: false, message: "Session not active.", flippedSeats: [] };
      if (this.actionPoints < 1) return { ok: false, message: "Need 1 AP for Prime-Time Press.", flippedSeats: [] };
      this.actionPoints -= 1;
      let countered = false;
      let gain = 8;
      if (this.activeEvent && this.activeEvent.type !== "positive" && !this.activeEvent.countered) {
        this.activeEvent.countered = true;
        countered = true;
        gain = 10;
        this.addLog(
          `Prime-Time Press defeated "${this.activeEvent.headline}" and rallied +${gain}% Public Opinion!`,
          "good"
        );
      } else {
        this.addLog(`Prime-Time Press briefing rallied +${gain}% Public Opinion nationwide.`, "good");
      }
      this.publicOpinion = Math.min(98, this.publicOpinion + gain);
      this.recordOpinionPoint();
      this.emit("pressFlash", gain, countered);
      this.emit("update", this.getSnapshot());
      return {
        ok: true,
        message: countered ? `Countered crisis & +${gain}% Opinion!` : `+${gain}% Public Opinion.`,
        flippedSeats: [],
        deltaOpinion: gain,
        counteredEvent: countered
      };
    }
    reinforceEnforcement() {
      if (this.screen !== "playing") return { ok: false, message: "Session not active.", flippedSeats: [] };
      if (this.actionPoints < 2) return { ok: false, message: "Need 2 AP to Reinforce Enforcement.", flippedSeats: [] };
      this.actionPoints -= 2;
      const before = this.enforcement;
      this.enforcement = Math.min(100, this.enforcement + 8);
      const delta = this.enforcement - before;
      this.publicOpinion = Math.min(98, this.publicOpinion + 2);
      this.recordOpinionPoint();
      this.addLog(
        `Judiciary hearing fortified Title II & Voting Rights Preclearance (+${delta}% Enforcement).`,
        "good"
      );
      this.emit("gavelStrike", false);
      this.emit("update", this.getSnapshot());
      return {
        ok: true,
        message: `+${delta}% Enforcement Strength.`,
        flippedSeats: [],
        deltaEnforcement: delta,
        deltaOpinion: 2
      };
    }
    advanceSession() {
      if (this.screen !== "playing") return;
      if (this.activeEvent && this.activeEvent.type !== "positive" && !this.activeEvent.countered) {
        const ev = this.activeEvent;
        if (ev.penaltyEnforcement) {
          this.enforcement = Math.max(0, this.enforcement - ev.penaltyEnforcement);
          this.addLog(
            `Uncountered "${ev.headline}" cut Enforcement Strength by -${ev.penaltyEnforcement}%.`,
            "warn"
          );
        }
        if (ev.penaltyOpinion) {
          this.publicOpinion = Math.max(20, this.publicOpinion - ev.penaltyOpinion);
          this.addLog(
            `Uncountered "${ev.headline}" eroded Public Opinion by -${ev.penaltyOpinion}%.`,
            "warn"
          );
        }
        if (ev.penaltyVotes) {
          const slipped = this.slipCoalitionVotes(ev.penaltyVotes);
          if (slipped.length > 0) {
            this.addLog(
              `Filibuster pressure pulled ${slipped.length} moderate ${slipped.length === 1 ? "seat" : "seats"} back to Undecided.`,
              "warn"
            );
            this.emit("seatsFlipped", slipped, "undecided", "slip");
          }
        }
        if (this.enforcement < this.minEnforcement) {
          this.triggerLoss("gutted");
          return;
        }
      }
      this.day += 3;
      if (this.day > this.maxDays) {
        this.day = this.maxDays;
        this.triggerLoss("timeout");
        return;
      }
      const carryover = this.actionPoints >= 1 ? 1 : 0;
      this.actionPoints = Math.min(5, this.maxActionPoints + carryover);
      if (this.publicOpinion > 45) {
        this.publicOpinion = Math.max(40, this.publicOpinion - 1);
      }
      this.activeEvent = null;
      const scheduled = SCHEDULED_EVENTS[this.day];
      if (scheduled) {
        const ev = { ...scheduled, countered: false };
        this.activeEvent = ev;
        if (ev.id === "ev_selma_march") {
          this.selmaOccurred = true;
        }
        if (ev.immediateOpinion) {
          this.publicOpinion = Math.min(98, this.publicOpinion + ev.immediateOpinion);
        }
        if (ev.immediateVotes) {
          const gained = this.autoGainModerateVotes(ev.immediateVotes);
          if (gained.length > 0) {
            this.emit("seatsFlipped", gained, "coalition", "grassroots");
          }
        }
        this.addLog(
          `${ev.tag}: ${ev.headline}.`,
          ev.type === "positive" ? "good" : "warn"
        );
        this.emit("crisisTriggered", ev);
      } else {
        this.addLog(`Day ${this.day}: Filibuster continues on the Senate floor. ${this.actionPoints} AP available.`, "neutral");
      }
      this.recordOpinionPoint();
      this.emit("gavelStrike", false);
      this.emit("update", this.getSnapshot());
    }
    callCloture() {
      if (this.screen !== "playing") return false;
      const snap = this.getSnapshot();
      if (snap.coalitionVotes < this.clotureTarget || this.enforcement < this.minEnforcement) {
        return false;
      }
      this.victory = true;
      this.screen = "gameover";
      this.selmaOccurred = true;
      this.addLog(
        `CLOTURE INVOKED (${snap.coalitionVotes}/100 Yea)! Civil Rights Act (1964) & Voting Rights Act (1965) Preclearance secured!`,
        "good"
      );
      this.emit("gavelStrike", true);
      const finalSnap = this.getSnapshot();
      this.emit("update", finalSnap);
      this.emit("gameEnded", finalSnap);
      return true;
    }
    slipCoalitionVotes(count) {
      const order = ["border", "western", "midwest", "northeast"];
      const slipped = [];
      for (const bId of order) {
        const bloc = this.blocs[bId];
        for (let i = bloc.seatIds.length - 1; i >= 0 && slipped.length < count; i--) {
          const seat = this.seats[bloc.seatIds[i]];
          if (seat.status === "coalition") {
            seat.status = "undecided";
            slipped.push(seat.id);
          }
        }
      }
      return slipped;
    }
    autoGainModerateVotes(count) {
      const order = ["midwest", "border", "western", "northeast"];
      const gained = [];
      for (const bId of order) {
        const bloc = this.blocs[bId];
        for (const id of bloc.seatIds) {
          if (gained.length >= count) break;
          if (this.seats[id].status === "undecided") {
            this.seats[id].status = "coalition";
            gained.push(id);
          }
        }
      }
      return gained;
    }
    triggerLoss(reason) {
      this.victory = false;
      this.lossReason = reason;
      this.screen = "gameover";
      this.addLog(
        reason === "gutted" ? "Enforcement Strength fell below 60% \u2014 the civil rights bill was gutted of its protections." : "Day 60 expired without reaching 67 votes \u2014 the Senate filibuster prevailed.",
        "warn"
      );
      this.emit("gavelStrike", true);
      const snap = this.getSnapshot();
      this.emit("update", snap);
      this.emit("gameEnded", snap);
    }
    recordOpinionPoint() {
      const last = this.opinionHistory[this.opinionHistory.length - 1];
      if (last && last.day === this.day) {
        last.value = this.publicOpinion;
      } else {
        this.opinionHistory.push({ day: this.day, value: this.publicOpinion });
      }
    }
    addLog(text, tone) {
      this.logs.unshift({ day: this.day, text, tone });
      if (this.logs.length > 14) {
        this.logs.length = 14;
      }
    }
    getSnapshot() {
      let coalitionVotes = 0;
      let undecidedVotes = 0;
      let filibusterVotes = 0;
      for (const s of this.seats) {
        if (s.status === "coalition") coalitionVotes++;
        else if (s.status === "undecided") undecidedVotes++;
        else filibusterVotes++;
      }
      const milestones = [
        {
          id: "markup",
          label: "1. Committee Markup",
          done: coalitionVotes >= 59 || this.victory,
          active: coalitionVotes < 59 && !this.victory
        },
        {
          id: "debate",
          label: "2. Floor Debate",
          done: coalitionVotes >= 63 || this.victory,
          active: coalitionVotes >= 59 && coalitionVotes < 63 && !this.victory
        },
        {
          id: "cloture",
          label: "3. Cloture (67)",
          done: coalitionVotes >= 67 || this.victory,
          active: coalitionVotes >= 63 && coalitionVotes < 67 && !this.victory
        },
        {
          id: "cra1964",
          label: "4. Civil Rights Act (1964)",
          done: this.victory,
          active: coalitionVotes >= 67 && !this.victory
        },
        {
          id: "vra1965",
          label: "5. Selma & Voting Rights (1965)",
          done: this.victory && this.selmaOccurred,
          active: this.selmaOccurred && !this.victory
        }
      ];
      const score = coalitionVotes * 10 + Math.max(0, this.enforcement - 60) * 5 + (this.victory ? (this.maxDays - this.day) * 15 + 500 : 0);
      return {
        screen: this.screen,
        victory: this.victory,
        lossReason: this.lossReason,
        day: this.day,
        maxDays: this.maxDays,
        actionPoints: this.actionPoints,
        maxActionPoints: this.maxActionPoints,
        coalitionVotes,
        undecidedVotes,
        filibusterVotes,
        clotureTarget: this.clotureTarget,
        enforcement: this.enforcement,
        minEnforcement: this.minEnforcement,
        publicOpinion: this.publicOpinion,
        selectedBlocId: this.selectedBlocId,
        activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
        selmaOccurred: this.selmaOccurred,
        milestones,
        opinionHistory: [...this.opinionHistory],
        logs: [...this.logs],
        score
      };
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

  // src/game/audio.ts
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.72,
        muteStorageKey: "breaking_filibuster_mute",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/capitol_theme.mp3",
        gavel: "assets/audio/gavel_strike.wav",
        tally: "assets/audio/tally_chime.wav",
        press: "assets/audio/press_flash.wav",
        bargain: "assets/audio/bargain_stamp.wav",
        crisis: "assets/audio/crisis_alert.wav",
        fanfare: "assets/audio/cloture_fanfare.wav",
        click: "assets/audio/ui_click.wav"
      });
    }
    unlockAndStartBgm() {
      void this.manager.unlock().then(() => {
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.manager.playBgm("bgm", { loop: true, volume: 0.26, fadeMs: 800 });
        }
      });
    }
    play(key, opts) {
      this.manager.playSfx(key, opts);
    }
    toggleMute() {
      const muted = this.manager.toggleMute();
      return muted;
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/scenes/ChamberScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var STATUS_COLORS = {
    coalition: 3724185,
    undecided: 15906891,
    filibuster: 15030617
  };
  var ROW_COUNTS2 = [18, 23, 27, 32];
  var ChamberScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    bgImage;
    chamberGraphics;
    highlightGraphics;
    fxGraphics;
    gavelSprite;
    clotureText;
    clotureSubText;
    clotureLineLabel;
    activeBanner;
    blocLabels = {};
    seatVisuals = [];
    centerX = 640;
    centerY = 500;
    outerRadius = 250;
    innerRadius = 110;
    pulseTime = 0;
    onResizeBound;
    onSimUpdateBound;
    onSeatsFlippedBound;
    onPressFlashBound;
    onCrisisBound;
    onGavelBound;
    constructor() {
      super({ key: "ChamberScene" });
    }
    init(data) {
      this.sim = data.sim;
      this.audio = data.audio;
    }
    preload() {
      this.load.image("capitol_bg", "assets/backgrounds/capitol_blueprint_bg.png");
      this.load.image("gavel_emblem", "assets/sprites/gavel_emblem.png");
      this.load.image("capitol_seal", "assets/sprites/capitol_dome_seal.png");
    }
    create() {
      this.bgImage = this.add.image(0, 0, "capitol_bg").setOrigin(0.5, 0.5).setDepth(0);
      this.chamberGraphics = this.add.graphics().setDepth(2);
      this.highlightGraphics = this.add.graphics().setDepth(3);
      this.fxGraphics = this.add.graphics().setDepth(8);
      this.gavelSprite = this.add.image(0, 0, "gavel_emblem").setOrigin(0.5, 0.5).setDepth(6).setInteractive({ useHandCursor: true });
      this.gavelSprite.on("pointerdown", () => {
        this.audio.unlockAndStartBgm();
        const snap = this.sim.getSnapshot();
        if (snap.screen === "playing" && snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement) {
          this.sim.callCloture();
        } else {
          this.audio.play("gavel", { volume: 0.5 });
          this.animateGavelStrike(false);
        }
      });
      this.clotureText = this.add.text(0, 0, "56 / 67", {
        fontFamily: "Space Mono, monospace",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#f0e8d5",
        stroke: "#09131f",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(6);
      this.clotureSubText = this.add.text(0, 0, "DAY 1 OF 60", {
        fontFamily: "Space Mono, monospace",
        fontSize: "10px",
        color: "#d4af37"
      }).setOrigin(0.5, 0.5).setDepth(6);
      this.clotureLineLabel = this.add.text(0, 0, "67 CLOTURE", {
        fontFamily: "Space Mono, monospace",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#ffe388",
        backgroundColor: "rgba(9, 19, 31, 0.85)",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5, 0.5).setDepth(7);
      this.seatVisuals = [];
      for (const seat of this.sim.seats) {
        const glow = this.add.circle(0, 0, 10, STATUS_COLORS[seat.status], 0.22).setDepth(4);
        const circle = this.add.circle(0, 0, 6, STATUS_COLORS[seat.status], 1).setStrokeStyle(1.2, 594719, 0.9).setDepth(5).setInteractive({ useHandCursor: true });
        circle.on("pointerdown", () => {
          this.audio.unlockAndStartBgm();
          this.audio.play("click", { volume: 0.45 });
          this.sim.selectBloc(seat.blocId);
        });
        this.seatVisuals.push({
          seatId: seat.id,
          blocId: seat.blocId,
          x: 0,
          y: 0,
          radius: 6,
          circle,
          glow
        });
      }
      const blocIds = ["northern", "northeast", "midwest", "western", "border", "filibuster"];
      this.blocLabels = {};
      for (const id of blocIds) {
        const lbl = this.add.text(0, 0, this.sim.blocs[id].shortName.toUpperCase(), {
          fontFamily: "Space Mono, monospace",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#f0e8d5",
          backgroundColor: "rgba(9, 19, 31, 0.78)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0.5).setDepth(7).setInteractive({ useHandCursor: true });
        lbl.on("pointerdown", () => {
          this.audio.unlockAndStartBgm();
          this.audio.play("click", { volume: 0.45 });
          this.sim.selectBloc(id);
        });
        this.blocLabels[id] = lbl;
      }
      this.onSimUpdateBound = (snap) => this.syncFromSnapshot(snap);
      this.onSeatsFlippedBound = (ids, toStatus) => this.animateSeatsFlipped(ids, toStatus);
      this.onPressFlashBound = (gain, countered) => this.animatePressFlash(gain, countered);
      this.onCrisisBound = (ev) => this.animateCrisis(ev);
      this.onGavelBound = (major) => this.animateGavelStrike(major);
      this.sim.on("update", this.onSimUpdateBound);
      this.sim.on("seatsFlipped", this.onSeatsFlippedBound);
      this.sim.on("pressFlash", this.onPressFlashBound);
      this.sim.on("crisisTriggered", this.onCrisisBound);
      this.sim.on("gavelStrike", this.onGavelBound);
      this.onResizeBound = (size) => this.layout(size.width, size.height);
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
        if (this.onSimUpdateBound) this.sim.off("update", this.onSimUpdateBound);
        if (this.onSeatsFlippedBound) this.sim.off("seatsFlipped", this.onSeatsFlippedBound);
        if (this.onPressFlashBound) this.sim.off("pressFlash", this.onPressFlashBound);
        if (this.onCrisisBound) this.sim.off("crisisTriggered", this.onCrisisBound);
        if (this.onGavelBound) this.sim.off("gavelStrike", this.onGavelBound);
      });
      this.layout(this.scale.width, this.scale.height);
      this.syncFromSnapshot(this.sim.getSnapshot());
    }
    update(_time, delta) {
      this.pulseTime += delta * 3e-3;
      const pulse = 0.85 + Math.sin(this.pulseTime * 2.2) * 0.25;
      const selectedBloc = this.sim.selectedBlocId;
      for (let i = 0; i < this.seatVisuals.length; i++) {
        const sv = this.seatVisuals[i];
        const seat = this.sim.seats[sv.seatId];
        if (seat.status === "undecided" && sv.blocId === selectedBloc) {
          sv.glow.setScale(pulse * 1.25);
          sv.glow.setAlpha(0.38);
        } else if (sv.blocId === selectedBloc) {
          sv.glow.setScale(1.1);
          sv.glow.setAlpha(0.28);
        } else {
          sv.glow.setScale(0.95);
          sv.glow.setAlpha(seat.status === "coalition" ? 0.2 : 0.14);
        }
      }
    }
    layout(w, h) {
      if (!this.bgImage) return;
      this.bgImage.setPosition(w * 0.5, h * 0.5);
      const scaleX = w / this.bgImage.width;
      const scaleY = h / this.bgImage.height;
      this.bgImage.setScale(Math.max(scaleX, scaleY));
      const compact = w < 960 || h < 520;
      const leftPad = w < 680 ? 18 : compact ? 210 : 258;
      const rightPad = compact ? 245 : 300;
      const topPad = compact ? 92 : 118;
      const bottomPad = compact ? 58 : 74;
      const availW = Math.max(240, w - leftPad - rightPad);
      const availH = Math.max(170, h - topPad - bottomPad);
      this.centerX = leftPad + availW * 0.5;
      this.outerRadius = Math.min(availW * 0.44, availH * 0.72, 275);
      this.innerRadius = this.outerRadius * 0.49;
      this.centerY = topPad + availH * 0.8;
      this.drawChamberArchitecture();
      const seatRadius = import_phaser.default.Math.Clamp(this.outerRadius * 0.03, 4, 7.8);
      const rowStep = (this.outerRadius - this.innerRadius) / (ROW_COUNTS2.length - 1);
      for (const sv of this.seatVisuals) {
        const seat = this.sim.seats[sv.seatId];
        const countInRow = ROW_COUNTS2[seat.row];
        const frac = (seat.indexInRow + 0.5) / countInRow;
        const angle = Math.PI + frac * Math.PI;
        const r = this.innerRadius + seat.row * rowStep;
        sv.x = this.centerX + Math.cos(angle) * r;
        sv.y = this.centerY + Math.sin(angle) * r;
        sv.radius = seatRadius;
        sv.circle.setPosition(sv.x, sv.y).setRadius(seatRadius);
        sv.glow.setPosition(sv.x, sv.y).setRadius(seatRadius * 1.75);
      }
      if (this.gavelSprite) {
        const gavelSize = import_phaser.default.Math.Clamp(this.innerRadius * 0.54, 40, 72);
        this.gavelSprite.setPosition(this.centerX, this.centerY - this.innerRadius * 0.06);
        this.gavelSprite.setDisplaySize(gavelSize, gavelSize);
      }
      if (this.clotureText && this.clotureSubText) {
        this.clotureText.setPosition(this.centerX, this.centerY - this.innerRadius * 0.62).setFontSize(`${Math.round(import_phaser.default.Math.Clamp(this.outerRadius * 0.105, 17, 26))}px`);
        this.clotureSubText.setPosition(this.centerX, this.centerY - this.innerRadius * 0.43).setFontSize(`${Math.round(import_phaser.default.Math.Clamp(this.outerRadius * 0.038, 8, 10))}px`);
      }
      if (this.clotureLineLabel) {
        const clotureAngle = Math.PI + 0.67 * Math.PI;
        const rLbl = this.outerRadius + import_phaser.default.Math.Clamp(this.outerRadius * 0.08, 14, 20);
        this.clotureLineLabel.setPosition(
          this.centerX + Math.cos(clotureAngle) * rLbl,
          this.centerY + Math.sin(clotureAngle) * rLbl
        );
      }
      const labelRadius = this.outerRadius + import_phaser.default.Math.Clamp(this.outerRadius * 0.14, 22, 36);
      const blocIds = ["northern", "northeast", "midwest", "western", "border", "filibuster"];
      for (const id of blocIds) {
        const lbl = this.blocLabels[id];
        const bloc = this.sim.blocs[id];
        if (!lbl || !bloc || bloc.seatIds.length === 0) continue;
        let sumAngle = 0;
        for (const sid of bloc.seatIds) {
          const seat = this.sim.seats[sid];
          const frac = (seat.indexInRow + 0.5) / ROW_COUNTS2[seat.row];
          sumAngle += Math.PI + frac * Math.PI;
        }
        const avgAngle = sumAngle / bloc.seatIds.length;
        lbl.setPosition(
          this.centerX + Math.cos(avgAngle) * labelRadius,
          this.centerY + Math.sin(avgAngle) * labelRadius
        );
      }
      this.drawSelectedBlocHighlight();
    }
    drawChamberArchitecture() {
      const g = this.chamberGraphics;
      if (!g) return;
      g.clear();
      g.fillStyle(594978, 0.72);
      g.slice(this.centerX, this.centerY + 12, this.outerRadius + 16, Math.PI, Math.PI * 2, false);
      g.fillPath();
      const rowStep = (this.outerRadius - this.innerRadius) / (ROW_COUNTS2.length - 1);
      for (let r = 0; r < ROW_COUNTS2.length; r++) {
        const rad = this.innerRadius + r * rowStep;
        g.lineStyle(1, 13938487, 0.22);
        g.beginPath();
        g.arc(this.centerX, this.centerY, rad, Math.PI, Math.PI * 2, false);
        g.strokePath();
      }
      g.lineStyle(2, 13938487, 0.48);
      g.beginPath();
      g.arc(this.centerX, this.centerY, this.outerRadius + 14, Math.PI, Math.PI * 2, false);
      g.strokePath();
      const clotureAngle = Math.PI + 0.67 * Math.PI;
      g.lineStyle(1.8, 15913067, 0.7);
      g.beginPath();
      g.moveTo(
        this.centerX + Math.cos(clotureAngle) * (this.innerRadius - 12),
        this.centerY + Math.sin(clotureAngle) * (this.innerRadius - 12)
      );
      g.lineTo(
        this.centerX + Math.cos(clotureAngle) * (this.outerRadius + 18),
        this.centerY + Math.sin(clotureAngle) * (this.outerRadius + 18)
      );
      g.strokePath();
      g.fillStyle(1254973, 0.92);
      g.lineStyle(1.5, 13938487, 0.65);
      g.fillCircle(this.centerX, this.centerY - this.innerRadius * 0.08, this.innerRadius * 0.36);
      g.strokeCircle(this.centerX, this.centerY - this.innerRadius * 0.08, this.innerRadius * 0.36);
    }
    drawSelectedBlocHighlight() {
      const g = this.highlightGraphics;
      if (!g) return;
      g.clear();
      const bloc = this.sim.blocs[this.sim.selectedBlocId];
      if (!bloc || bloc.seatIds.length === 0) return;
      let minAngle = Infinity;
      let maxAngle = -Infinity;
      for (const sid of bloc.seatIds) {
        const seat = this.sim.seats[sid];
        const frac = (seat.indexInRow + 0.5) / ROW_COUNTS2[seat.row];
        const ang = Math.PI + frac * Math.PI;
        if (ang < minAngle) minAngle = ang;
        if (ang > maxAngle) maxAngle = ang;
      }
      const pad = 0.035;
      const a0 = Math.max(Math.PI, minAngle - pad);
      const a1 = Math.min(Math.PI * 2, maxAngle + pad);
      g.fillStyle(13938487, 0.11);
      g.beginPath();
      g.arc(this.centerX, this.centerY, this.outerRadius + 10, a0, a1, false);
      g.arc(this.centerX, this.centerY, this.innerRadius - 10, a1, a0, true);
      g.closePath();
      g.fillPath();
      g.lineStyle(2, 15913067, 0.85);
      g.beginPath();
      g.arc(this.centerX, this.centerY, this.outerRadius + 10, a0, a1, false);
      g.strokePath();
      const blocIds = ["northern", "northeast", "midwest", "western", "border", "filibuster"];
      for (const id of blocIds) {
        const lbl = this.blocLabels[id];
        if (!lbl) continue;
        if (id === this.sim.selectedBlocId) {
          lbl.setColor("#ffe388");
          lbl.setScale(1.08);
        } else {
          lbl.setColor("#b8c2cc");
          lbl.setScale(0.95);
        }
      }
    }
    syncFromSnapshot(snap) {
      for (const sv of this.seatVisuals) {
        const seat = this.sim.seats[sv.seatId];
        const col = STATUS_COLORS[seat.status];
        sv.circle.setFillStyle(col, 1);
        sv.glow.setFillStyle(col, 0.25);
      }
      if (this.clotureText && this.clotureSubText) {
        this.clotureText.setText(`${snap.coalitionVotes} / ${snap.clotureTarget}`);
        const ready = snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement;
        this.clotureText.setColor(ready ? "#38d399" : "#f0e8d5");
        this.clotureSubText.setText(
          ready ? "CLOTURE READY \u2022 GAVEL" : `ROLL CALL \u2022 DAY ${snap.day}/${snap.maxDays}`
        );
      }
      this.drawSelectedBlocHighlight();
    }
    animateSeatsFlipped(seatIds, toStatus) {
      const color = STATUS_COLORS[toStatus];
      seatIds.forEach((id, idx) => {
        const sv = this.seatVisuals[id];
        if (!sv) return;
        this.time.delayedCall(idx * 90, () => {
          if (toStatus === "coalition") {
            this.audio.play("tally", { volume: 0.65, rate: 1 + idx * 0.08 });
          }
          const ring = this.add.circle(sv.x, sv.y, sv.radius, color, 0).setStrokeStyle(2.5, color, 1).setDepth(9);
          this.tweens.add({
            targets: ring,
            scale: 3.4,
            alpha: 0,
            duration: 520,
            ease: "Cubic.easeOut",
            onComplete: () => ring.destroy()
          });
          this.tweens.add({
            targets: sv.circle,
            scale: 1.55,
            duration: 140,
            yoyo: true,
            ease: "Back.easeOut"
          });
        });
      });
    }
    animatePressFlash(gain, countered) {
      this.audio.play("press", { volume: 0.72 });
      const flash = this.add.rectangle(this.scale.width * 0.5, this.scale.height * 0.5, this.scale.width, this.scale.height, 16709862, 0.24).setDepth(12);
      this.tweens.add({
        targets: flash,
        alpha: 0,
        duration: 380,
        ease: "Quad.easeOut",
        onComplete: () => flash.destroy()
      });
      const msg = countered ? `AMENDMENT COUNTERED! +${gain}% OPINION` : `PRIME-TIME PRESS: +${gain}% OPINION`;
      this.spawnFloatingBanner(msg, "#38d399");
    }
    animateCrisis(ev) {
      if (ev.type === "positive") {
        this.audio.play("tally", { volume: 0.78 });
        this.spawnFloatingBanner(`${ev.headline.toUpperCase()}`, "#38d399");
      } else {
        this.audio.play("crisis", { volume: 0.75 });
        this.spawnFloatingBanner(`FLOOR ALERT: ${ev.headline.toUpperCase()}`, "#e55959");
      }
    }
    animateGavelStrike(major) {
      if (!this.gavelSprite) return;
      this.audio.play(major ? "fanfare" : "gavel", { volume: major ? 0.85 : 0.62 });
      this.tweens.add({
        targets: this.gavelSprite,
        angle: -18,
        scaleX: this.gavelSprite.scaleX * 1.15,
        scaleY: this.gavelSprite.scaleY * 1.15,
        duration: 90,
        yoyo: true,
        ease: "Cubic.easeInOut"
      });
      const ring = this.add.circle(this.gavelSprite.x, this.gavelSprite.y, 18, 13938487, 0).setStrokeStyle(major ? 3.5 : 2, major ? 3724185 : 15913067, 0.9).setDepth(9);
      this.tweens.add({
        targets: ring,
        scale: major ? 8 : 4.2,
        alpha: 0,
        duration: major ? 750 : 450,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    spawnFloatingBanner(text, color) {
      if (this.activeBanner) {
        this.tweens.killTweensOf(this.activeBanner);
        this.activeBanner.destroy();
        this.activeBanner = void 0;
      }
      const t = this.add.text(this.centerX, this.centerY - this.outerRadius * 0.55, text, {
        fontFamily: "Space Mono, monospace",
        fontSize: "12px",
        fontStyle: "bold",
        color,
        backgroundColor: "rgba(9, 19, 31, 0.92)",
        padding: { x: 10, y: 5 }
      }).setOrigin(0.5, 0.5).setDepth(15);
      this.activeBanner = t;
      this.tweens.add({
        targets: t,
        y: t.y - 34,
        alpha: 0,
        duration: 1450,
        delay: 450,
        ease: "Cubic.easeOut",
        onComplete: () => {
          if (this.activeBanner === t) {
            this.activeBanner = void 0;
          }
          t.destroy();
        }
      });
    }
  };

  // src/ui/UIManager.ts
  var UIManager = class {
    sim;
    audio;
    hudLayer = document.getElementById("hud-layer");
    titleOverlay = document.getElementById("title-overlay");
    endOverlay = document.getElementById("end-overlay");
    valDay = document.getElementById("val-day");
    barDay = document.getElementById("bar-day");
    statDay = document.getElementById("stat-day");
    valCloture = document.getElementById("val-cloture");
    barCloture = document.getElementById("bar-cloture");
    statCloture = document.getElementById("stat-cloture");
    valEnforcement = document.getElementById("val-enforcement");
    barEnforcement = document.getElementById("bar-enforcement");
    statEnforcement = document.getElementById("stat-enforcement");
    valAp = document.getElementById("val-ap");
    apPill = document.getElementById("ap-pill");
    milestoneBar = document.getElementById("milestone-bar");
    valOpinion = document.getElementById("val-opinion");
    opinionSvg = document.getElementById("opinion-svg");
    opinionStatus = document.getElementById("opinion-status");
    trendDayEnd = document.getElementById("trend-day-end");
    crisisCard = document.getElementById("crisis-card");
    crisisTag = document.getElementById("crisis-tag");
    crisisBadge = document.getElementById("crisis-badge");
    crisisHeadline = document.getElementById("crisis-headline");
    crisisDesc = document.getElementById("crisis-desc");
    crisisEffect = document.getElementById("crisis-effect");
    logList = document.getElementById("log-list");
    blocName = document.getElementById("bloc-name");
    blocCounts = document.getElementById("bloc-counts");
    blocNote = document.getElementById("bloc-note");
    actWhip = document.getElementById("act-whip");
    subWhip = document.getElementById("sub-whip");
    actBargain = document.getElementById("act-bargain");
    subBargain = document.getElementById("sub-bargain");
    actPress = document.getElementById("act-press");
    subPress = document.getElementById("sub-press");
    actReinforce = document.getElementById("act-reinforce");
    legYea = document.getElementById("leg-yea");
    legUnd = document.getElementById("leg-und");
    legFil = document.getElementById("leg-fil");
    btnCloture = document.getElementById("btn-cloture");
    btnNextDay = document.getElementById("btn-next-day");
    btnStart = document.getElementById("btn-start");
    btnReplay = document.getElementById("btn-replay");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    endEyebrow = document.getElementById("end-eyebrow");
    endTitle = document.getElementById("end-title");
    endSummary = document.getElementById("end-summary");
    endVotes = document.getElementById("end-votes");
    endDays = document.getElementById("end-days");
    endTeeth = document.getElementById("end-teeth");
    endOpinion = document.getElementById("end-opinion");
    endHistory = document.getElementById("end-history");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.sim.on("update", (snap) => this.render(snap));
      this.render(this.sim.getSnapshot());
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("gavel", { volume: 0.7 });
        if (this.sim.screen === "playing") {
          this.titleOverlay.classList.add("hidden");
        } else {
          this.sim.startGame();
        }
      });
      this.btnReplay.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("gavel", { volume: 0.7 });
        this.sim.startGame();
      });
      this.btnHelp.addEventListener("click", () => {
        this.audio.play("click", { volume: 0.5 });
        this.btnStart.textContent = this.sim.screen === "playing" ? "RETURN TO FLOOR" : "TAKE THE SENATE FLOOR";
        this.titleOverlay.classList.remove("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u2715 Muted" : "\u266A Sound";
      });
      this.actWhip.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.whipBloc();
      });
      this.actBargain.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("bargain", { volume: 0.75 });
        this.sim.backroomBargain();
      });
      this.actPress.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.primeTimePress();
      });
      this.actReinforce.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.reinforceEnforcement();
      });
      this.btnNextDay.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.advanceSession();
      });
      this.btnCloture.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.callCloture();
      });
    }
    render(snap) {
      if (snap.screen === "title") {
        this.btnStart.textContent = "TAKE THE SENATE FLOOR";
        this.titleOverlay.classList.remove("hidden");
        this.hudLayer.classList.add("hidden");
        this.endOverlay.classList.add("hidden");
        return;
      }
      this.titleOverlay.classList.add("hidden");
      this.hudLayer.classList.remove("hidden");
      if (snap.screen === "gameover") {
        this.renderEndModal(snap);
        this.endOverlay.classList.remove("hidden");
      } else {
        this.endOverlay.classList.add("hidden");
      }
      this.btnMute.textContent = this.audio.isMuted() ? "\u2715 Muted" : "\u266A Sound";
      this.valDay.textContent = `Day ${snap.day}`;
      this.barDay.style.width = `${Math.min(100, snap.day / snap.maxDays * 100)}%`;
      this.barDay.style.background = snap.day >= 48 ? "#e55959" : "#d4af37";
      this.statDay.classList.toggle("alert", snap.day >= 48);
      this.valCloture.textContent = `${snap.coalitionVotes}`;
      this.barCloture.style.width = `${snap.coalitionVotes}%`;
      const clotureReady = snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement;
      this.statCloture.classList.toggle("ready", clotureReady);
      this.valEnforcement.textContent = `${snap.enforcement}%`;
      this.barEnforcement.style.width = `${snap.enforcement}%`;
      this.barEnforcement.style.background = snap.enforcement <= 66 ? "#e55959" : snap.enforcement <= 74 ? "#f2b84b" : "#38d399";
      this.statEnforcement.classList.toggle("alert", snap.enforcement <= 66);
      this.valAp.textContent = `${snap.actionPoints}`;
      this.apPill.textContent = `${snap.actionPoints} AP`;
      this.legYea.textContent = `${snap.coalitionVotes}`;
      this.legUnd.textContent = `${snap.undecidedVotes}`;
      this.legFil.textContent = `${snap.filibusterVotes}`;
      this.milestoneBar.innerHTML = snap.milestones.map((m, idx) => {
        const cls = m.done ? "done" : m.active ? "active" : "";
        const sep = idx < snap.milestones.length - 1 ? '<span class="milestone-sep">\u25B8</span>' : "";
        return `<div class="milestone-step ${cls}"><span class="milestone-dot"></span><span>${m.label}</span></div>${sep}`;
      }).join("");
      this.valOpinion.textContent = `${snap.publicOpinion}%`;
      this.trendDayEnd.textContent = `Day ${snap.day}`;
      this.opinionStatus.textContent = snap.publicOpinion >= 70 ? "High Pressure (+Bonus)" : snap.publicOpinion >= 62 ? "Rising Momentum" : "Moderate Pressure";
      this.renderOpinionChart(snap);
      if (snap.activeEvent) {
        const ev = snap.activeEvent;
        this.crisisCard.classList.remove("hidden");
        const isGood = ev.type === "positive" || ev.countered;
        this.crisisCard.classList.toggle("positive", isGood);
        this.crisisTag.textContent = ev.tag;
        this.crisisBadge.textContent = ev.countered ? "COUNTERED" : ev.type === "positive" ? "MOMENTUM" : "UNCOUNTERED";
        this.crisisHeadline.textContent = ev.headline;
        this.crisisDesc.textContent = ev.description;
        this.crisisEffect.textContent = ev.countered ? "Neutralized via Prime-Time Press briefing." : ev.effectSummary;
      } else {
        this.crisisCard.classList.add("hidden");
      }
      this.logList.innerHTML = snap.logs.slice(0, 6).map((l) => `<div class="log-entry ${l.tone}"><b>D${l.day}:</b> ${l.text}</div>`).join("");
      const bloc = this.sim.blocs[snap.selectedBlocId];
      const counts = this.sim.getBlocCounts(snap.selectedBlocId);
      this.blocName.textContent = bloc.name;
      this.blocCounts.innerHTML = `
      <span class="pill-yea">${counts.coalition} Yea</span>
      <span class="pill-und">${counts.undecided} Undecided</span>
      <span class="pill-fil">${counts.filibuster} Filibuster</span>
    `;
      this.blocNote.textContent = bloc.description;
      const whipYield = this.sim.getWhipYield(bloc.id);
      this.actWhip.disabled = snap.actionPoints < 1 || counts.undecided === 0;
      this.subWhip.textContent = counts.undecided === 0 ? `No undecided seats left in ${bloc.shortName}` : `Persuade +${Math.min(whipYield, counts.undecided)} ${bloc.shortName} Yea (0% Enforcement cost)`;
      const bargainCost = this.sim.getBargainEnforcementCost(bloc.id);
      const bargainPool = counts.undecided + (bloc.id === "western" || bloc.id === "border" ? counts.filibuster : 0);
      const bargainYield = snap.publicOpinion >= 68 || snap.selmaOccurred ? 3 : 2;
      this.actBargain.disabled = snap.actionPoints < 2 || bloc.id === "filibuster" || bloc.id === "northern" || bargainPool === 0;
      const dangerWarn = snap.enforcement - bargainCost < snap.minEnforcement ? " \u26A0 GUTS BILL!" : "";
      this.subBargain.textContent = bloc.id === "filibuster" || bloc.id === "northern" ? bloc.bargainNote : `${bloc.bargainTitle}: +${Math.min(bargainYield, bargainPool)} Yea, -${bargainCost}% Enforcement${dangerWarn}`;
      const hasActiveThreat = !!(snap.activeEvent && snap.activeEvent.type !== "positive" && !snap.activeEvent.countered);
      this.actPress.disabled = snap.actionPoints < 1;
      this.subPress.textContent = hasActiveThreat ? `Counters "${snap.activeEvent.headline}" & rallies +10% Public Opinion!` : "Televised Capitol briefing: +8% Public Opinion (boosts whip & bargain power)";
      this.actReinforce.disabled = snap.actionPoints < 2 || snap.enforcement >= 100;
      this.btnCloture.classList.toggle("hidden", !clotureReady);
      this.btnCloture.textContent = `\u2605 CALL CLOTURE VOTE (${snap.coalitionVotes}/100)`;
    }
    renderOpinionChart(snap) {
      const pts = snap.opinionHistory;
      const W = 220;
      const H = 62;
      const padX = 6;
      const padY = 6;
      const coords = pts.map((p, i) => {
        const x = pts.length === 1 ? W * 0.5 : padX + i / Math.max(1, pts.length - 1) * (W - padX * 2);
        const norm = Math.max(0, Math.min(1, (p.value - 20) / 80));
        const y = H - padY - norm * (H - padY * 2);
        return { x, y };
      });
      const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
      const area = coords.length > 1 ? `${coords[0].x.toFixed(1)},${H - padY} ${polyline} ${coords[coords.length - 1].x.toFixed(1)},${H - padY}` : "";
      const y65 = H - padY - (65 - 20) / 80 * (H - padY * 2);
      const last = coords[coords.length - 1];
      this.opinionSvg.innerHTML = `
      <line x1="${padX}" y1="${y65.toFixed(1)}" x2="${W - padX}" y2="${y65.toFixed(1)}" stroke="rgba(212,175,55,0.35)" stroke-dasharray="3 3" stroke-width="1" />
      ${area ? `<polygon points="${area}" fill="rgba(56,211,153,0.16)" />` : ""}
      ${coords.length > 1 ? `<polyline points="${polyline}" fill="none" stroke="#38d399" stroke-width="2" stroke-linejoin="round" />` : ""}
      <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="3.5" fill="#f2d06b" stroke="#09131f" stroke-width="1.2" />
    `;
    }
    renderEndModal(snap) {
      this.endVotes.textContent = `${snap.coalitionVotes}/100`;
      this.endDays.textContent = `Day ${snap.day}`;
      this.endTeeth.textContent = `${snap.enforcement}%`;
      this.endOpinion.textContent = `${snap.publicOpinion}%`;
      if (snap.victory) {
        this.endEyebrow.textContent = "Rule XXII Cloture Invoked \u2022 Historic Victory";
        this.endTitle.textContent = "Filibuster Broken!";
        this.endSummary.textContent = `On Day ${snap.day}, your bipartisan coalition achieved ${snap.coalitionVotes} Yea votes while preserving ${snap.enforcement}% Enforcement Strength\u2014ending the Senate filibuster and passing landmark civil rights law.`;
        this.endHistory.textContent = "Historical Milestone: Breaking the 1964 Senate filibuster enacted the Civil Rights Act of 1964 (outlawing segregation in public accommodations and employment), followed by the Selma to Montgomery marches and the Voting Rights Act of 1965 establishing federal voting-rights preclearance to protect ballot access.";
      } else if (snap.lossReason === "gutted") {
        this.endEyebrow.textContent = "Enforcement Gutted \u2022 Strategic Defeat";
        this.endTitle.textContent = "Bill Hollowed Out";
        this.endSummary.textContent = `Enforcement Strength fell to ${snap.enforcement}% (below the 60% constitutional floor). Too many weakening concessions stripped public-accommodations enforcement and federal voting-rights preclearance of their teeth.`;
        this.endHistory.textContent = "Strategy Tip: Balance Backroom Bargains with Prime-Time Press appearances (to counter weakening amendments and lower concession costs) and Judiciary Enforcement hearings.";
      } else {
        this.endEyebrow.textContent = "Day 60 Expired \u2022 Filibuster Prevailed";
        this.endTitle.textContent = "Cloture Fell Short";
        this.endSummary.textContent = `The 60-day Senate clock expired at ${snap.coalitionVotes}/67 votes. Without a two-thirds supermajority, the opposition filibuster successfully blocked a final floor vote.`;
        this.endHistory.textContent = "Strategy Tip: Rally Public Opinion above 65% early with Prime-Time Press so every Whip action persuades 2 moderates at once, then close the final gap with targeted Backroom Bargains.";
      }
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new LegislativeSim();
    const audio = new GameAudio();
    void audio.preload();
    const container = document.getElementById("game-container");
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#09131f",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: []
    });
    phaserGame.scene.add("ChamberScene", ChamberScene, true, { sim, audio });
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    new UIManager(sim, audio);
    const blocOrder = ["northern", "northeast", "midwest", "western", "border", "filibuster"];
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      if (key === "m") {
        audio.unlockAndStartBgm();
        audio.toggleMute();
        sim.emit("update", sim.getSnapshot());
        return;
      }
      if (sim.screen === "title" && (key === "enter" || key === " ")) {
        audio.unlockAndStartBgm();
        sim.startGame();
        return;
      }
      if (sim.screen !== "playing") return;
      if (key === "1") {
        audio.unlockAndStartBgm();
        sim.whipBloc();
      } else if (key === "2") {
        audio.unlockAndStartBgm();
        audio.play("bargain", { volume: 0.75 });
        sim.backroomBargain();
      } else if (key === "3") {
        audio.unlockAndStartBgm();
        sim.primeTimePress();
      } else if (key === "4") {
        audio.unlockAndStartBgm();
        sim.reinforceEnforcement();
      } else if (key === "enter" || key === " ") {
        audio.unlockAndStartBgm();
        const snap = sim.getSnapshot();
        if (snap.coalitionVotes >= snap.clotureTarget && snap.enforcement >= snap.minEnforcement) {
          sim.callCloture();
        } else {
          sim.advanceSession();
        }
      } else if (key === "arrowleft" || key === "[") {
        const idx = blocOrder.indexOf(sim.selectedBlocId);
        sim.selectBloc(blocOrder[(idx + blocOrder.length - 1) % blocOrder.length]);
      } else if (key === "arrowright" || key === "]") {
        const idx = blocOrder.indexOf(sim.selectedBlocId);
        sim.selectBloc(blocOrder[(idx + 1) % blocOrder.length]);
      }
    });
    const syncWindowState = () => {
      const snap = sim.getSnapshot();
      if (window.game) {
        window.game.state.screen = snap.screen;
        window.game.state.score = snap.score;
        window.game.state.lives = Math.max(0, snap.enforcement - snap.minEnforcement);
        window.game.state.day = snap.day;
        window.game.state.coalitionVotes = snap.coalitionVotes;
        window.game.state.enforcement = snap.enforcement;
        window.game.state.publicOpinion = snap.publicOpinion;
        window.game.state.actionPoints = snap.actionPoints;
        window.game.state.victory = snap.victory;
        window.game.state.player.selectedBlocId = snap.selectedBlocId;
      }
    };
    const initial = sim.getSnapshot();
    window.game = {
      state: {
        screen: initial.screen,
        score: initial.score,
        lives: Math.max(0, initial.enforcement - initial.minEnforcement),
        day: initial.day,
        coalitionVotes: initial.coalitionVotes,
        enforcement: initial.enforcement,
        publicOpinion: initial.publicOpinion,
        actionPoints: initial.actionPoints,
        victory: initial.victory,
        player: { selectedBlocId: initial.selectedBlocId }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          phaserGame.step(performance.now(), 16.666);
        }
        syncWindowState();
      },
      pause() {
        phaserGame.scene.pause("ChamberScene");
      },
      resume() {
        phaserGame.scene.resume("ChamberScene");
      },
      startGame() {
        sim.startGame();
        syncWindowState();
      },
      selectBloc(blocId) {
        sim.selectBloc(blocId);
        syncWindowState();
      },
      performAction(action) {
        if (action === "whip") sim.whipBloc();
        else if (action === "bargain") sim.backroomBargain();
        else if (action === "press") sim.primeTimePress();
        else if (action === "reinforce") sim.reinforceEnforcement();
        else if (action === "next") sim.advanceSession();
        else if (action === "cloture") sim.callCloture();
        syncWindowState();
      }
    };
    sim.on("update", syncWindowState);
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUF1SmRLRC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9nYW1lL3NpbXVsYXRpb24udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9nYW1lL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvQ2hhbWJlclNjZW5lLnRzIiwgIi4uL3NyYy91aS9VSU1hbmFnZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IExlZ2lzbGF0aXZlU2ltIH0gZnJvbSAnLi9nYW1lL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9nYW1lL2F1ZGlvJztcbmltcG9ydCB7IENoYW1iZXJTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0NoYW1iZXJTY2VuZSc7XG5pbXBvcnQgeyBVSU1hbmFnZXIgfSBmcm9tICcuL3VpL1VJTWFuYWdlcic7XG5pbXBvcnQgdHlwZSB7IFNlbmF0ZUJsb2NJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsYmFjayBncmFjZWZ1bGx5IGlmIGZvbnQgbG9hZGluZyByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IExlZ2lzbGF0aXZlU2ltKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jb250YWluZXInKSE7XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwOTEzMWYnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtdLFxuICB9KTtcblxuICBwaGFzZXJHYW1lLnNjZW5lLmFkZCgnQ2hhbWJlclNjZW5lJywgQ2hhbWJlclNjZW5lLCB0cnVlLCB7IHNpbSwgYXVkaW8gfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBzYWZlbHlcbiAgcGhhc2VyR2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gSW5pdGlhbGl6ZSBkaWVnZXRpYyBibHVlcHJpbnQgSFVEICYgbW9kYWxzXG4gIG5ldyBVSU1hbmFnZXIoc2ltLCBhdWRpbyk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBzbmFwcHkgZGVza3RvcCBwbGF5XG4gIGNvbnN0IGJsb2NPcmRlcjogU2VuYXRlQmxvY0lkW10gPSBbJ25vcnRoZXJuJywgJ25vcnRoZWFzdCcsICdtaWR3ZXN0JywgJ3dlc3Rlcm4nLCAnYm9yZGVyJywgJ2ZpbGlidXN0ZXInXTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmIChlLnJlcGVhdCkgcmV0dXJuO1xuICAgIGNvbnN0IGtleSA9IGUua2V5LnRvTG93ZXJDYXNlKCk7XG5cbiAgICBpZiAoa2V5ID09PSAnbScpIHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICBzaW0uZW1pdCgndXBkYXRlJywgc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzaW0uc2NyZWVuID09PSAndGl0bGUnICYmIChrZXkgPT09ICdlbnRlcicgfHwga2V5ID09PSAnICcpKSB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGlmIChrZXkgPT09ICcxJykge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS53aGlwQmxvYygpO1xuICAgIH0gZWxzZSBpZiAoa2V5ID09PSAnMicpIHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBhdWRpby5wbGF5KCdiYXJnYWluJywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gICAgICBzaW0uYmFja3Jvb21CYXJnYWluKCk7XG4gICAgfSBlbHNlIGlmIChrZXkgPT09ICczJykge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5wcmltZVRpbWVQcmVzcygpO1xuICAgIH0gZWxzZSBpZiAoa2V5ID09PSAnNCcpIHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0ucmVpbmZvcmNlRW5mb3JjZW1lbnQoKTtcbiAgICB9IGVsc2UgaWYgKGtleSA9PT0gJ2VudGVyJyB8fCBrZXkgPT09ICcgJykge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLmNvYWxpdGlvblZvdGVzID49IHNuYXAuY2xvdHVyZVRhcmdldCAmJiBzbmFwLmVuZm9yY2VtZW50ID49IHNuYXAubWluRW5mb3JjZW1lbnQpIHtcbiAgICAgICAgc2ltLmNhbGxDbG90dXJlKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzaW0uYWR2YW5jZVNlc3Npb24oKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtleSA9PT0gJ2Fycm93bGVmdCcgfHwga2V5ID09PSAnWycpIHtcbiAgICAgIGNvbnN0IGlkeCA9IGJsb2NPcmRlci5pbmRleE9mKHNpbS5zZWxlY3RlZEJsb2NJZCk7XG4gICAgICBzaW0uc2VsZWN0QmxvYyhibG9jT3JkZXJbKGlkeCArIGJsb2NPcmRlci5sZW5ndGggLSAxKSAlIGJsb2NPcmRlci5sZW5ndGhdKTtcbiAgICB9IGVsc2UgaWYgKGtleSA9PT0gJ2Fycm93cmlnaHQnIHx8IGtleSA9PT0gJ10nKSB7XG4gICAgICBjb25zdCBpZHggPSBibG9jT3JkZXIuaW5kZXhPZihzaW0uc2VsZWN0ZWRCbG9jSWQpO1xuICAgICAgc2ltLnNlbGVjdEJsb2MoYmxvY09yZGVyWyhpZHggKyAxKSAlIGJsb2NPcmRlci5sZW5ndGhdKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBkZWJ1Z2dpbmdcbiAgY29uc3Qgc3luY1dpbmRvd1N0YXRlID0gKCkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlLnNjcmVlbiA9IHNuYXAuc2NyZWVuO1xuICAgICAgd2luZG93LmdhbWUuc3RhdGUuc2NvcmUgPSBzbmFwLnNjb3JlO1xuICAgICAgd2luZG93LmdhbWUuc3RhdGUubGl2ZXMgPSBNYXRoLm1heCgwLCBzbmFwLmVuZm9yY2VtZW50IC0gc25hcC5taW5FbmZvcmNlbWVudCk7XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5kYXkgPSBzbmFwLmRheTtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlLmNvYWxpdGlvblZvdGVzID0gc25hcC5jb2FsaXRpb25Wb3RlcztcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlLmVuZm9yY2VtZW50ID0gc25hcC5lbmZvcmNlbWVudDtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlLnB1YmxpY09waW5pb24gPSBzbmFwLnB1YmxpY09waW5pb247XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5hY3Rpb25Qb2ludHMgPSBzbmFwLmFjdGlvblBvaW50cztcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlLnZpY3RvcnkgPSBzbmFwLnZpY3Rvcnk7XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wbGF5ZXIuc2VsZWN0ZWRCbG9jSWQgPSBzbmFwLnNlbGVjdGVkQmxvY0lkO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBpbml0aWFsID0gc2ltLmdldFNuYXBzaG90KCk7XG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiB7XG4gICAgICBzY3JlZW46IGluaXRpYWwuc2NyZWVuLFxuICAgICAgc2NvcmU6IGluaXRpYWwuc2NvcmUsXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgaW5pdGlhbC5lbmZvcmNlbWVudCAtIGluaXRpYWwubWluRW5mb3JjZW1lbnQpLFxuICAgICAgZGF5OiBpbml0aWFsLmRheSxcbiAgICAgIGNvYWxpdGlvblZvdGVzOiBpbml0aWFsLmNvYWxpdGlvblZvdGVzLFxuICAgICAgZW5mb3JjZW1lbnQ6IGluaXRpYWwuZW5mb3JjZW1lbnQsXG4gICAgICBwdWJsaWNPcGluaW9uOiBpbml0aWFsLnB1YmxpY09waW5pb24sXG4gICAgICBhY3Rpb25Qb2ludHM6IGluaXRpYWwuYWN0aW9uUG9pbnRzLFxuICAgICAgdmljdG9yeTogaW5pdGlhbC52aWN0b3J5LFxuICAgICAgcGxheWVyOiB7IHNlbGVjdGVkQmxvY0lkOiBpbml0aWFsLnNlbGVjdGVkQmxvY0lkIH0sXG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgcGhhc2VyR2FtZS5zdGVwKHBlcmZvcm1hbmNlLm5vdygpLCAxNi42NjYpO1xuICAgICAgfVxuICAgICAgc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHBoYXNlckdhbWUuc2NlbmUucGF1c2UoJ0NoYW1iZXJTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5yZXN1bWUoJ0NoYW1iZXJTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgICAgc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSxcbiAgICBzZWxlY3RCbG9jKGJsb2NJZDogU2VuYXRlQmxvY0lkKSB7XG4gICAgICBzaW0uc2VsZWN0QmxvYyhibG9jSWQpO1xuICAgICAgc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSxcbiAgICBwZXJmb3JtQWN0aW9uKGFjdGlvbikge1xuICAgICAgaWYgKGFjdGlvbiA9PT0gJ3doaXAnKSBzaW0ud2hpcEJsb2MoKTtcbiAgICAgIGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2JhcmdhaW4nKSBzaW0uYmFja3Jvb21CYXJnYWluKCk7XG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICdwcmVzcycpIHNpbS5wcmltZVRpbWVQcmVzcygpO1xuICAgICAgZWxzZSBpZiAoYWN0aW9uID09PSAncmVpbmZvcmNlJykgc2ltLnJlaW5mb3JjZUVuZm9yY2VtZW50KCk7XG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICduZXh0Jykgc2ltLmFkdmFuY2VTZXNzaW9uKCk7XG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICdjbG90dXJlJykgc2ltLmNhbGxDbG90dXJlKCk7XG4gICAgICBzeW5jV2luZG93U3RhdGUoKTtcbiAgICB9LFxuICB9O1xuXG4gIHNpbS5vbigndXBkYXRlJywgc3luY1dpbmRvd1N0YXRlKTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB0eXBlIHtcbiAgQWN0aW9uUmVzdWx0LFxuICBGbG9vckV2ZW50LFxuICBHYW1lU2NyZWVuLFxuICBHYW1lU25hcHNob3QsXG4gIExvZ0VudHJ5LFxuICBNaWxlc3RvbmUsXG4gIE9waW5pb25Qb2ludCxcbiAgU2VhdFN0YXR1cyxcbiAgU2VuYXRlQmxvYyxcbiAgU2VuYXRlQmxvY0lkLFxuICBTZW5hdGVTZWF0LFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgdXBkYXRlOiBbc25hcHNob3Q6IEdhbWVTbmFwc2hvdF07XG4gIHNlYXRzRmxpcHBlZDogW3NlYXRJZHM6IG51bWJlcltdLCB0b1N0YXR1czogU2VhdFN0YXR1cywgcmVhc29uOiBzdHJpbmddO1xuICBwcmVzc0ZsYXNoOiBbb3BpbmlvbkdhaW46IG51bWJlciwgY291bnRlcmVkOiBib29sZWFuXTtcbiAgY3Jpc2lzVHJpZ2dlcmVkOiBbZXZlbnQ6IEZsb29yRXZlbnRdO1xuICBnYXZlbFN0cmlrZTogW21ham9yOiBib29sZWFuXTtcbiAgZ2FtZUVuZGVkOiBbc25hcHNob3Q6IEdhbWVTbmFwc2hvdF07XG59XG5cbmNvbnN0IFJPV19DT1VOVFMgPSBbMTgsIDIzLCAyNywgMzJdOyAvLyBUb3RhbCA9IDEwMCBzZWF0c1xuXG5pbnRlcmZhY2UgQmxvY0NvbmZpZyB7XG4gIGlkOiBTZW5hdGVCbG9jSWQ7XG4gIG5hbWU6IHN0cmluZztcbiAgc2hvcnROYW1lOiBzdHJpbmc7XG4gIGRlc2NyaXB0aW9uOiBzdHJpbmc7XG4gIGJhcmdhaW5UaXRsZTogc3RyaW5nO1xuICBiYXJnYWluTm90ZTogc3RyaW5nO1xuICBiYXNlV2hpcFBvd2VyOiBudW1iZXI7XG4gIGJhc2VCYXJnYWluQ29zdDogbnVtYmVyO1xuICBjb2FsaXRpb246IG51bWJlcjtcbiAgdW5kZWNpZGVkOiBudW1iZXI7XG4gIGZpbGlidXN0ZXI6IG51bWJlcjtcbn1cblxuY29uc3QgQkxPQ19DT05GSUdTOiBCbG9jQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ25vcnRoZXJuJyxcbiAgICBuYW1lOiAnTm9ydGhlcm4gUHJvZ3Jlc3NpdmUgQmxvYycsXG4gICAgc2hvcnROYW1lOiAnTm9ydGhlcm4nLFxuICAgIGRlc2NyaXB0aW9uOiAnRmlybWx5IGJhY2tzIFRpdGxlIElJIHB1YmxpYyBhY2NvbW1vZGF0aW9ucyBhbmQgZmVkZXJhbCB2b3RpbmctcmlnaHRzIHByZWNsZWFyYW5jZS4gRXhwZWN0cyBFbmZvcmNlbWVudCBcdTIyNjUgNjAlLicsXG4gICAgYmFyZ2FpblRpdGxlOiAnRW5mb3JjZW1lbnQgQ2F1Y3VzIFBsZWRnZScsXG4gICAgYmFyZ2Fpbk5vdGU6ICdBbHJlYWR5IHVuaWZpZWQgaW4gdGhlIENvYWxpdGlvbi4nLFxuICAgIGJhc2VXaGlwUG93ZXI6IDEsXG4gICAgYmFzZUJhcmdhaW5Db3N0OiA0LFxuICAgIGNvYWxpdGlvbjogMzYsXG4gICAgdW5kZWNpZGVkOiAwLFxuICAgIGZpbGlidXN0ZXI6IDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25vcnRoZWFzdCcsXG4gICAgbmFtZTogJ05vcnRoZWFzdCBCaXBhcnRpc2FuIE1vZGVyYXRlcycsXG4gICAgc2hvcnROYW1lOiAnTm9ydGhlYXN0JyxcbiAgICBkZXNjcmlwdGlvbjogJ1N1cHBvcnRpdmUgb2YgY2l2aWwgcmlnaHRzIGJ1dCBjYXV0aW91cyBvbiBmZWRlcmFsLXN0YXRlIGp1cmlzZGljdGlvbi4gSGlnaGx5IHJlY2VwdGl2ZSB0byBjb21taXR0ZWUgd2hpcHBpbmcuJyxcbiAgICBiYXJnYWluVGl0bGU6ICdCaXBhcnRpc2FuIENvbW1pdHRlZSBBc3N1cmFuY2UnLFxuICAgIGJhcmdhaW5Ob3RlOiAnTWlub3IgcHJvY2VkdXJhbCBjbGFyaWZpY2F0aW9uIHRvIGxvY2sgaW4gcmVtYWluaW5nIGhvbGRvdXRzLicsXG4gICAgYmFzZVdoaXBQb3dlcjogMSxcbiAgICBiYXNlQmFyZ2FpbkNvc3Q6IDUsXG4gICAgY29hbGl0aW9uOiAxMCxcbiAgICB1bmRlY2lkZWQ6IDQsXG4gICAgZmlsaWJ1c3RlcjogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWlkd2VzdCcsXG4gICAgbmFtZTogJ01pZHdlc3QgU3dpbmcgTW9kZXJhdGVzJyxcbiAgICBzaG9ydE5hbWU6ICdNaWR3ZXN0JyxcbiAgICBkZXNjcmlwdGlvbjogJ1RoZSBkZWNpc2l2ZSBoaW5nZSBvZiB0aGUgNjctdm90ZSBjbG90dXJlIHN1cGVybWFqb3JpdHkuIFJlc3BvbmRzIHN0cm9uZ2x5IHRvIFB1YmxpYyBPcGluaW9uIGFuZCBjb21taXR0ZWUgZGVhbHMuJyxcbiAgICBiYXJnYWluVGl0bGU6ICdTdGF0ZS1BZ2VuY3kgR3JhY2UgUGVyaW9kJyxcbiAgICBiYXJnYWluTm90ZTogJ0dpdmVzIHN0YXRlIGNvbW1pc3Npb25zIDMwIGRheXMgYmVmb3JlIGZlZGVyYWwgaW50ZXJ2ZW50aW9uLicsXG4gICAgYmFzZVdoaXBQb3dlcjogMSxcbiAgICBiYXNlQmFyZ2FpbkNvc3Q6IDYsXG4gICAgY29hbGl0aW9uOiA2LFxuICAgIHVuZGVjaWRlZDogMTAsXG4gICAgZmlsaWJ1c3RlcjogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2VzdGVybicsXG4gICAgbmFtZTogJ1dlc3Rlcm4gJiBNb3VudGFpbiBCbG9jJyxcbiAgICBzaG9ydE5hbWU6ICdXZXN0ZXJuJyxcbiAgICBkZXNjcmlwdGlvbjogJ0luZGVwZW5kZW50IHN3aW5nIHZvdGVzIHNrZXB0aWNhbCBvZiBjbG90dXJlIHByZWNlZGVudC4gUGVyc3VhZGVkIGJ5IHB1YmxpYyBtb21lbnR1bSBvciB0YXJnZXRlZCBjb21wcm9taXNlcy4nLFxuICAgIGJhcmdhaW5UaXRsZTogJ0p1ZGljaWFsIFJldmlldyBSZWZpbmVtZW50JyxcbiAgICBiYXJnYWluTm90ZTogJ0NsYXJpZmllcyBmZWRlcmFsIGNvdXJ0IHJldmlldyBwcm9jZWR1cmVzIG9uIGVuZm9yY2VtZW50IG9yZGVycy4nLFxuICAgIGJhc2VXaGlwUG93ZXI6IDEsXG4gICAgYmFzZUJhcmdhaW5Db3N0OiA2LFxuICAgIGNvYWxpdGlvbjogNCxcbiAgICB1bmRlY2lkZWQ6IDYsXG4gICAgZmlsaWJ1c3RlcjogMixcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9yZGVyJyxcbiAgICBuYW1lOiAnQm9yZGVyLVN0YXRlIFN3aW5nIEJsb2MnLFxuICAgIHNob3J0TmFtZTogJ0JvcmRlcicsXG4gICAgZGVzY3JpcHRpb246ICdUb3VnaCBzd2luZyB2b3RlcyB1bmRlciBpbnRlbnNlIGhvbWUtc3RhdGUgcHJlc3N1cmUuIFRlbGV2aXNlZCBncmFzc3Jvb3RzIG1hcmNoZXMgYW5kIGJhcmdhaW5zIG1vdmUgdGhlbS4nLFxuICAgIGJhcmdhaW5UaXRsZTogJ1BoYXNlZCBDb21wbGlhbmNlIFNjaGVkdWxlJyxcbiAgICBiYXJnYWluTm90ZTogJ0dyYWR1YWwgcm9sbG91dCBvZiBwdWJsaWMtYWNjb21tb2RhdGlvbnMgZW5mb3JjZW1lbnQgcHJvdmlzaW9ucy4nLFxuICAgIGJhc2VXaGlwUG93ZXI6IDEsXG4gICAgYmFzZUJhcmdhaW5Db3N0OiA4LFxuICAgIGNvYWxpdGlvbjogMCxcbiAgICB1bmRlY2lkZWQ6IDUsXG4gICAgZmlsaWJ1c3RlcjogMyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZmlsaWJ1c3RlcicsXG4gICAgbmFtZTogJ0ZpbGlidXN0ZXIgQmxvYycsXG4gICAgc2hvcnROYW1lOiAnRmlsaWJ1c3RlcicsXG4gICAgZGVzY3JpcHRpb246ICdFbnRyZW5jaGVkIG9wcG9zaXRpb24gaG9sZGluZyB0aGUgU2VuYXRlIGZsb29yIHdpdGggbWFyYXRob24gc3BlZWNoZXMgYW5kIHByb2NlZHVyYWwgYW1lbmRtZW50cyB0byBydW4gb3V0IERheSA2MC4nLFxuICAgIGJhcmdhaW5UaXRsZTogJ05vIENvbXByb21pc2UgQXZhaWxhYmxlJyxcbiAgICBiYXJnYWluTm90ZTogJ1JlZnVzZXMgY2xvdHVyZTsgZGVmZWF0IHRoZW0gYnkgcmVhY2hpbmcgNjcgdm90ZXMgZWxzZXdoZXJlLicsXG4gICAgYmFzZVdoaXBQb3dlcjogMCxcbiAgICBiYXNlQmFyZ2FpbkNvc3Q6IDEyLFxuICAgIGNvYWxpdGlvbjogMCxcbiAgICB1bmRlY2lkZWQ6IDAsXG4gICAgZmlsaWJ1c3RlcjogMTQsXG4gIH0sXG5dO1xuXG5jb25zdCBTQ0hFRFVMRURfRVZFTlRTOiBSZWNvcmQ8bnVtYmVyLCBPbWl0PEZsb29yRXZlbnQsICdjb3VudGVyZWQnPj4gPSB7XG4gIDc6IHtcbiAgICBpZDogJ2V2X2p1cnlfcmlkZXInLFxuICAgIGRheTogNyxcbiAgICB0eXBlOiAnYW1lbmRtZW50JyxcbiAgICB0YWc6ICdQcm9jZWR1cmFsIEFtZW5kbWVudCcsXG4gICAgaGVhZGxpbmU6ICdKdXJ5LVRyaWFsIEd1dHRpbmcgQW1lbmRtZW50JyxcbiAgICBkZXNjcmlwdGlvbjogJ0ZpbGlidXN0ZXIgbGVhZGVycyBhdHRhY2ggYSByaWRlciB3ZWFrZW5pbmcgZmVkZXJhbCBjb250ZW1wdCBlbmZvcmNlbWVudCBmb3IgcHVibGljLWFjY29tbW9kYXRpb25zIHZpb2xhdGlvbnMuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnSWYgdW5jb3VudGVyZWQgYnkgUHJpbWUtVGltZSBQcmVzczogLTklIEVuZm9yY2VtZW50IFN0cmVuZ3RoLicsXG4gICAgcGVuYWx0eUVuZm9yY2VtZW50OiA5LFxuICB9LFxuICAxMzoge1xuICAgIGlkOiAnZXZfc2VsbWFfbWFyY2gnLFxuICAgIGRheTogMTMsXG4gICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICB0YWc6ICdUZWxldmlzZWQgR3Jhc3Nyb290cyBNYXJjaCcsXG4gICAgaGVhZGxpbmU6ICdTZWxtYSB0byBNb250Z29tZXJ5IEJyb2FkY2FzdCcsXG4gICAgZGVzY3JpcHRpb246ICdNaWxsaW9ucyB3YXRjaCBwZWFjZWZ1bCBtYXJjaGVycyBkZW1hbmQgZmVkZXJhbCB2b3RpbmctcmlnaHRzIHByb3RlY3Rpb24gYWNyb3NzIEFsYWJhbWEgaGlnaHdheXMuIFB1YmxpYyBvdXRyYWdlIHN1cmdlcy4nLFxuICAgIGVmZmVjdFN1bW1hcnk6ICdJbW1lZGlhdGU6ICsxMiUgUHVibGljIE9waW5pb24sICsxIE1vZGVyYXRlIFZvdGUsIFZvdGluZyBSaWdodHMgUHJlY2xlYXJhbmNlIG1vbWVudHVtIScsXG4gICAgaW1tZWRpYXRlT3BpbmlvbjogMTIsXG4gICAgaW1tZWRpYXRlVm90ZXM6IDEsXG4gIH0sXG4gIDE5OiB7XG4gICAgaWQ6ICdldl9tZWRpYV9zY2FuZGFsJyxcbiAgICBkYXk6IDE5LFxuICAgIHR5cGU6ICdzY2FuZGFsJyxcbiAgICB0YWc6ICdNZWRpYSBTY2FuZGFsJyxcbiAgICBoZWFkbGluZTogJ1BhcnRpc2FuIExlYWsgVGFyZ2V0cyBGbG9vciBXaGlwcycsXG4gICAgZGVzY3JpcHRpb246ICdBIGhvc3RpbGUgbmV3c3BhcGVyIGNvbHVtbiBhY2N1c2VzIGNvYWxpdGlvbiBzdHJhdGVnaXN0cyBvZiBzZWNyZXQgY29tbWl0dGVlIGhvcnNlLXRyYWRpbmcsIHJhdHRsaW5nIHN3aW5nIG1vZGVyYXRlcy4nLFxuICAgIGVmZmVjdFN1bW1hcnk6ICdJZiB1bmNvdW50ZXJlZCBieSBQcmltZS1UaW1lIFByZXNzOiAtOSUgUHVibGljIE9waW5pb24gJiAtMSBDb2FsaXRpb24gdm90ZS4nLFxuICAgIHBlbmFsdHlPcGluaW9uOiA5LFxuICAgIHBlbmFsdHlWb3RlczogMSxcbiAgfSxcbiAgMjU6IHtcbiAgICBpZDogJ2V2X3F1b3J1bV9jYWxsJyxcbiAgICBkYXk6IDI1LFxuICAgIHR5cGU6ICdmaWxpYnVzdGVyJyxcbiAgICB0YWc6ICdGaWxpYnVzdGVyIFRhY3RpYycsXG4gICAgaGVhZGxpbmU6ICdPdmVybmlnaHQgUXVvcnVtIENhbGwgTWFyYXRob24nLFxuICAgIGRlc2NyaXB0aW9uOiAnTm9uc3RvcCAyNC1ob3VyIGZsb29yIHNwZWVjaGVzIGV4aGF1c3QgYmlwYXJ0aXNhbiBhbGxpZXMgYW5kIHRocmVhdGVuIHRvIHNsaXAgd2F2ZXJpbmcgbW9kZXJhdGVzIGJhY2sgdG8gVW5kZWNpZGVkLicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ0lmIHVuY291bnRlcmVkIGJ5IFByaW1lLVRpbWUgUHJlc3M6IC0yIENvYWxpdGlvbiB2b3RlcyBzbGlwIHRvIFVuZGVjaWRlZC4nLFxuICAgIHBlbmFsdHlWb3RlczogMixcbiAgfSxcbiAgMzE6IHtcbiAgICBpZDogJ2V2X3N0YXRlX29wdG91dCcsXG4gICAgZGF5OiAzMSxcbiAgICB0eXBlOiAnYW1lbmRtZW50JyxcbiAgICB0YWc6ICdQcm9jZWR1cmFsIEFtZW5kbWVudCcsXG4gICAgaGVhZGxpbmU6ICdQdWJsaWMtQWNjb21tb2RhdGlvbnMgT3B0LU91dCBSaWRlcicsXG4gICAgZGVzY3JpcHRpb246ICdPcHBvc2l0aW9uIGludHJvZHVjZXMgYW4gYW1lbmRtZW50IGFsbG93aW5nIHN0YXRlcyB0byBleGVtcHQgbG9jYWwgYnVzaW5lc3NlcyBmcm9tIFRpdGxlIElJIGNpdmlsIHJpZ2h0cyBlbmZvcmNlbWVudC4nLFxuICAgIGVmZmVjdFN1bW1hcnk6ICdJZiB1bmNvdW50ZXJlZCBieSBQcmltZS1UaW1lIFByZXNzOiAtMTAlIEVuZm9yY2VtZW50IFN0cmVuZ3RoLicsXG4gICAgcGVuYWx0eUVuZm9yY2VtZW50OiAxMCxcbiAgfSxcbiAgMzc6IHtcbiAgICBpZDogJ2V2X2NpdmljX3JhbGx5JyxcbiAgICBkYXk6IDM3LFxuICAgIHR5cGU6ICdwb3NpdGl2ZScsXG4gICAgdGFnOiAnR3Jhc3Nyb290cyBNb21lbnR1bScsXG4gICAgaGVhZGxpbmU6ICdOYXRpb25hbCBDbGVyZ3kgJiBMYWJvciBQZXRpdGlvbicsXG4gICAgZGVzY3JpcHRpb246ICdCaXBhcnRpc2FuIGZhaXRoLCBjaXZpYywgYW5kIGxhYm9yIGRlbGVnYXRpb25zIGZpbGwgdGhlIENhcGl0b2wgcm90dW5kYSBjYWxsaW5nIGZvciBpbW1lZGlhdGUgU2VuYXRlIGNsb3R1cmUuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnSW1tZWRpYXRlOiArOCUgUHVibGljIE9waW5pb24gJiArMSBNb2RlcmF0ZSBWb3RlLicsXG4gICAgaW1tZWRpYXRlT3BpbmlvbjogOCxcbiAgICBpbW1lZGlhdGVWb3RlczogMSxcbiAgfSxcbiAgNDM6IHtcbiAgICBpZDogJ2V2X3JlY29tbWl0X21vdGlvbicsXG4gICAgZGF5OiA0MyxcbiAgICB0eXBlOiAnYW1lbmRtZW50JyxcbiAgICB0YWc6ICdQcm9jZWR1cmFsIE1vdGlvbicsXG4gICAgaGVhZGxpbmU6ICdNb3Rpb24gdG8gUmVjb21taXQgdG8gQ29tbWl0dGVlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0ZpbGlidXN0ZXIgc3RyYXRlZ2lzdHMgYXR0ZW1wdCBhIHN1cnByaXNlIGZsb29yIG1vdGlvbiB0byBidXJ5IHRoZSB2b3RpbmctcmlnaHRzIHByZWNsZWFyYW5jZSBiaWxsIGJhY2sgaW4gY29tbWl0dGVlLicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ0lmIHVuY291bnRlcmVkIGJ5IFByaW1lLVRpbWUgUHJlc3M6IC0yIENvYWxpdGlvbiB2b3RlcyAmIC02JSBQdWJsaWMgT3Bpbmlvbi4nLFxuICAgIHBlbmFsdHlWb3RlczogMixcbiAgICBwZW5hbHR5T3BpbmlvbjogNixcbiAgfSxcbiAgNDk6IHtcbiAgICBpZDogJ2V2X2FtZW5kbWVudF9iYXJyYWdlJyxcbiAgICBkYXk6IDQ5LFxuICAgIHR5cGU6ICdhbWVuZG1lbnQnLFxuICAgIHRhZzogJ1Byb2NlZHVyYWwgQW1lbmRtZW50JyxcbiAgICBoZWFkbGluZTogJ0xhdGUtTmlnaHQgUHJlY2xlYXJhbmNlIEd1dHRpbmcgUmlkZXInLFxuICAgIGRlc2NyaXB0aW9uOiAnRG96ZW5zIG9mIHdlYWtlbmluZyBhbWVuZG1lbnRzIHRhcmdldCBmZWRlcmFsIHZvdGluZy1yaWdodHMgcmVnaXN0cmFycyBhbmQgYmFsbG90LWFjY2VzcyBwcmVjbGVhcmFuY2UuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnSWYgdW5jb3VudGVyZWQgYnkgUHJpbWUtVGltZSBQcmVzczogLTEwJSBFbmZvcmNlbWVudCBTdHJlbmd0aC4nLFxuICAgIHBlbmFsdHlFbmZvcmNlbWVudDogMTAsXG4gIH0sXG4gIDU1OiB7XG4gICAgaWQ6ICdldl9maW5hbF9zcG90bGlnaHQnLFxuICAgIGRheTogNTUsXG4gICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICB0YWc6ICdOYXRpb25hbCBCcm9hZGNhc3QnLFxuICAgIGhlYWRsaW5lOiAnSGlzdG9yaWMgQ2xvdHVyZSBDb3VudGRvd24nLFxuICAgIGRlc2NyaXB0aW9uOiAnRXZlbmluZyBuZXR3b3JrcyBicm9hZGNhc3QgdGhlIFNlbmF0ZSByb2xsLWNhbGwgdGFsbHkgYm9hcmQgbmF0aW9ud2lkZSBhcyB0aGUgNjAtZGF5IGZpbGlidXN0ZXIgYXBwcm9hY2hlcyBpdHMgY2xpbWF4LicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ0ltbWVkaWF0ZTogKzclIFB1YmxpYyBPcGluaW9uLicsXG4gICAgaW1tZWRpYXRlT3BpbmlvbjogNyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjbGFzcyBMZWdpc2xhdGl2ZVNpbSBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHVibGljIHJlYWRvbmx5IG1heERheXMgPSA2MDtcbiAgcHVibGljIHJlYWRvbmx5IGNsb3R1cmVUYXJnZXQgPSA2NztcbiAgcHVibGljIHJlYWRvbmx5IG1pbkVuZm9yY2VtZW50ID0gNjA7XG4gIHB1YmxpYyByZWFkb25seSBtYXhBY3Rpb25Qb2ludHMgPSA0O1xuXG4gIHB1YmxpYyBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgbG9zc1JlYXNvbjogJ25vbmUnIHwgJ3RpbWVvdXQnIHwgJ2d1dHRlZCcgPSAnbm9uZSc7XG4gIHB1YmxpYyBkYXkgPSAxO1xuICBwdWJsaWMgYWN0aW9uUG9pbnRzID0gNDtcbiAgcHVibGljIGVuZm9yY2VtZW50ID0gODI7XG4gIHB1YmxpYyBwdWJsaWNPcGluaW9uID0gNTQ7XG4gIHB1YmxpYyBzZWxlY3RlZEJsb2NJZDogU2VuYXRlQmxvY0lkID0gJ21pZHdlc3QnO1xuICBwdWJsaWMgYWN0aXZlRXZlbnQ6IEZsb29yRXZlbnQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHNlbG1hT2NjdXJyZWQgPSBmYWxzZTtcbiAgcHVibGljIG9waW5pb25IaXN0b3J5OiBPcGluaW9uUG9pbnRbXSA9IFtdO1xuICBwdWJsaWMgbG9nczogTG9nRW50cnlbXSA9IFtdO1xuXG4gIHB1YmxpYyBzZWF0czogU2VuYXRlU2VhdFtdID0gW107XG4gIHB1YmxpYyBibG9jczogUmVjb3JkPFNlbmF0ZUJsb2NJZCwgU2VuYXRlQmxvYz4gPSB7fSBhcyBSZWNvcmQ8U2VuYXRlQmxvY0lkLCBTZW5hdGVCbG9jPjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVzZXQoJ3RpdGxlJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQodGFyZ2V0U2NyZWVuOiBHYW1lU2NyZWVuID0gJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB0YXJnZXRTY3JlZW47XG4gICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgdGhpcy5sb3NzUmVhc29uID0gJ25vbmUnO1xuICAgIHRoaXMuZGF5ID0gMTtcbiAgICB0aGlzLmFjdGlvblBvaW50cyA9IHRoaXMubWF4QWN0aW9uUG9pbnRzO1xuICAgIHRoaXMuZW5mb3JjZW1lbnQgPSA4MjtcbiAgICB0aGlzLnB1YmxpY09waW5pb24gPSA1NDtcbiAgICB0aGlzLnNlbGVjdGVkQmxvY0lkID0gJ21pZHdlc3QnO1xuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHRoaXMuc2VsbWFPY2N1cnJlZCA9IGZhbHNlO1xuICAgIHRoaXMub3Bpbmlvbkhpc3RvcnkgPSBbeyBkYXk6IDEsIHZhbHVlOiA1NCB9XTtcbiAgICB0aGlzLmxvZ3MgPSBbXG4gICAgICB7XG4gICAgICAgIGRheTogMSxcbiAgICAgICAgdGV4dDogJ1NlbmF0ZSBmbG9vciBvcGVucy4gNTYgWWVhIHBsZWRnZWQ7IGFzc2VtYmxlIDY3IHZvdGVzIGZvciBSdWxlIFhYSUkgQ2xvdHVyZSBiZWZvcmUgRGF5IDYwLicsXG4gICAgICAgIHRvbmU6ICduZXV0cmFsJyxcbiAgICAgIH0sXG4gICAgXTtcblxuICAgIHRoaXMuYnVpbGRTZWF0c0FuZEJsb2NzKCk7XG4gICAgdGhpcy5lbWl0KCd1cGRhdGUnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFNlYXRzQW5kQmxvY3MoKTogdm9pZCB7XG4gICAgLy8gQnVpbGQgMTAwIHNlYXRzIGxhaWQgb3V0IGFjcm9zcyA0IGNvbmNlbnRyaWMgaGVtaWN5Y2xlIHJvd3MsXG4gICAgLy8gc29ydGVkIGJ5IGFuZ2xlIChsZWZ0LXRvLXJpZ2h0KSBzbyBlYWNoIHJlZ2lvbmFsIGJsb2Mgb2NjdXBpZXMgYSBjbGVhbiBjb250aWd1b3VzIHNlY3RvciFcbiAgICBpbnRlcmZhY2UgUmF3U2xvdCB7XG4gICAgICByb3c6IG51bWJlcjtcbiAgICAgIGluZGV4SW5Sb3c6IG51bWJlcjtcbiAgICAgIGFuZ2xlRnJhYzogbnVtYmVyOyAvLyAwID0gZmFyIGxlZnQsIDEgPSBmYXIgcmlnaHRcbiAgICB9XG4gICAgY29uc3Qgc2xvdHM6IFJhd1Nsb3RbXSA9IFtdO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgUk9XX0NPVU5UUy5sZW5ndGg7IHIrKykge1xuICAgICAgY29uc3QgY291bnQgPSBST1dfQ09VTlRTW3JdO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlRnJhYyA9IChpICsgMC41KSAvIGNvdW50O1xuICAgICAgICBzbG90cy5wdXNoKHsgcm93OiByLCBpbmRleEluUm93OiBpLCBhbmdsZUZyYWMgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIC8vIFNvcnQgbGVmdC10by1yaWdodCBieSBhbmdsZSwgdGllLWJyZWFrIGlubmVyLXRvLW91dGVyXG4gICAgc2xvdHMuc29ydCgoYSwgYikgPT4gYS5hbmdsZUZyYWMgLSBiLmFuZ2xlRnJhYyB8fCBhLnJvdyAtIGIucm93KTtcblxuICAgIGNvbnN0IGJsb2NzTWFwID0ge30gYXMgUmVjb3JkPFNlbmF0ZUJsb2NJZCwgU2VuYXRlQmxvYz47XG4gICAgY29uc3Qgc2VhdHM6IFNlbmF0ZVNlYXRbXSA9IFtdO1xuICAgIGxldCBjdXJzb3IgPSAwO1xuXG4gICAgZm9yIChjb25zdCBjZmcgb2YgQkxPQ19DT05GSUdTKSB7XG4gICAgICBjb25zdCB0b3RhbCA9IGNmZy5jb2FsaXRpb24gKyBjZmcudW5kZWNpZGVkICsgY2ZnLmZpbGlidXN0ZXI7XG4gICAgICBjb25zdCBzZWF0SWRzOiBudW1iZXJbXSA9IFtdO1xuXG4gICAgICBmb3IgKGxldCBrID0gMDsgayA8IHRvdGFsOyBrKyspIHtcbiAgICAgICAgY29uc3Qgc2xvdCA9IHNsb3RzW2N1cnNvcl07XG4gICAgICAgIGxldCBzdGF0dXM6IFNlYXRTdGF0dXMgPSAnZmlsaWJ1c3Rlcic7XG4gICAgICAgIGlmIChrIDwgY2ZnLmNvYWxpdGlvbikge1xuICAgICAgICAgIHN0YXR1cyA9ICdjb2FsaXRpb24nO1xuICAgICAgICB9IGVsc2UgaWYgKGsgPCBjZmcuY29hbGl0aW9uICsgY2ZnLnVuZGVjaWRlZCkge1xuICAgICAgICAgIHN0YXR1cyA9ICd1bmRlY2lkZWQnO1xuICAgICAgICB9XG4gICAgICAgIHNlYXRzLnB1c2goe1xuICAgICAgICAgIGlkOiBjdXJzb3IsXG4gICAgICAgICAgYmxvY0lkOiBjZmcuaWQsXG4gICAgICAgICAgc3RhdHVzLFxuICAgICAgICAgIHJvdzogc2xvdC5yb3csXG4gICAgICAgICAgaW5kZXhJblJvdzogc2xvdC5pbmRleEluUm93LFxuICAgICAgICB9KTtcbiAgICAgICAgc2VhdElkcy5wdXNoKGN1cnNvcik7XG4gICAgICAgIGN1cnNvcisrO1xuICAgICAgfVxuXG4gICAgICBibG9jc01hcFtjZmcuaWRdID0ge1xuICAgICAgICBpZDogY2ZnLmlkLFxuICAgICAgICBuYW1lOiBjZmcubmFtZSxcbiAgICAgICAgc2hvcnROYW1lOiBjZmcuc2hvcnROYW1lLFxuICAgICAgICBkZXNjcmlwdGlvbjogY2ZnLmRlc2NyaXB0aW9uLFxuICAgICAgICBiYXJnYWluVGl0bGU6IGNmZy5iYXJnYWluVGl0bGUsXG4gICAgICAgIGJhcmdhaW5Ob3RlOiBjZmcuYmFyZ2Fpbk5vdGUsXG4gICAgICAgIGJhc2VXaGlwUG93ZXI6IGNmZy5iYXNlV2hpcFBvd2VyLFxuICAgICAgICBiYXNlQmFyZ2FpbkNvc3Q6IGNmZy5iYXNlQmFyZ2FpbkNvc3QsXG4gICAgICAgIHNlYXRJZHMsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHRoaXMuc2VhdHMgPSBzZWF0cztcbiAgICB0aGlzLmJsb2NzID0gYmxvY3NNYXA7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmVtaXQoJ2dhdmVsU3RyaWtlJywgZmFsc2UpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdEJsb2MoYmxvY0lkOiBTZW5hdGVCbG9jSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zZWxlY3RlZEJsb2NJZCA9PT0gYmxvY0lkKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZEJsb2NJZCA9IGJsb2NJZDtcbiAgICB0aGlzLmVtaXQoJ3VwZGF0ZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0QmxvY0NvdW50cyhibG9jSWQ6IFNlbmF0ZUJsb2NJZCk6IHsgY29hbGl0aW9uOiBudW1iZXI7IHVuZGVjaWRlZDogbnVtYmVyOyBmaWxpYnVzdGVyOiBudW1iZXIgfSB7XG4gICAgY29uc3QgYmxvYyA9IHRoaXMuYmxvY3NbYmxvY0lkXTtcbiAgICBsZXQgY29hbGl0aW9uID0gMDtcbiAgICBsZXQgdW5kZWNpZGVkID0gMDtcbiAgICBsZXQgZmlsaWJ1c3RlciA9IDA7XG4gICAgZm9yIChjb25zdCBpZCBvZiBibG9jLnNlYXRJZHMpIHtcbiAgICAgIGNvbnN0IHMgPSB0aGlzLnNlYXRzW2lkXS5zdGF0dXM7XG4gICAgICBpZiAocyA9PT0gJ2NvYWxpdGlvbicpIGNvYWxpdGlvbisrO1xuICAgICAgZWxzZSBpZiAocyA9PT0gJ3VuZGVjaWRlZCcpIHVuZGVjaWRlZCsrO1xuICAgICAgZWxzZSBmaWxpYnVzdGVyKys7XG4gICAgfVxuICAgIHJldHVybiB7IGNvYWxpdGlvbiwgdW5kZWNpZGVkLCBmaWxpYnVzdGVyIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0QmFyZ2FpbkVuZm9yY2VtZW50Q29zdChibG9jSWQ6IFNlbmF0ZUJsb2NJZCk6IG51bWJlciB7XG4gICAgY29uc3QgYmxvYyA9IHRoaXMuYmxvY3NbYmxvY0lkXTtcbiAgICBjb25zdCBkaXNjb3VudCA9IHRoaXMucHVibGljT3BpbmlvbiA+PSA3MCA/IDIgOiB0aGlzLnB1YmxpY09waW5pb24gPj0gNjIgPyAxIDogMDtcbiAgICByZXR1cm4gTWF0aC5tYXgoMywgYmxvYy5iYXNlQmFyZ2FpbkNvc3QgLSBkaXNjb3VudCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0V2hpcFlpZWxkKGJsb2NJZDogU2VuYXRlQmxvY0lkKTogbnVtYmVyIHtcbiAgICBpZiAoYmxvY0lkID09PSAnZmlsaWJ1c3RlcicgfHwgYmxvY0lkID09PSAnbm9ydGhlcm4nKSByZXR1cm4gMDtcbiAgICBjb25zdCBib251c1RocmVzaG9sZCA9IGJsb2NJZCA9PT0gJ2JvcmRlcicgPyA3NCA6IDY0O1xuICAgIHJldHVybiB0aGlzLnB1YmxpY09waW5pb24gPj0gYm9udXNUaHJlc2hvbGQgPyAyIDogMTtcbiAgfVxuXG4gIHB1YmxpYyB3aGlwQmxvYyhibG9jSWQ6IFNlbmF0ZUJsb2NJZCA9IHRoaXMuc2VsZWN0ZWRCbG9jSWQpOiBBY3Rpb25SZXN1bHQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdTZXNzaW9uIG5vdCBhY3RpdmUuJywgZmxpcHBlZFNlYXRzOiBbXSB9O1xuICAgIGlmICh0aGlzLmFjdGlvblBvaW50cyA8IDEpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05vdCBlbm91Z2ggUG9saXRpY2FsIENhcGl0YWwgKEFQKS4nLCBmbGlwcGVkU2VhdHM6IFtdIH07XG5cbiAgICBjb25zdCBibG9jID0gdGhpcy5ibG9jc1tibG9jSWRdO1xuICAgIGNvbnN0IHVuZGVjaWRlZFNlYXRzID0gYmxvYy5zZWF0SWRzLmZpbHRlcigoaWQpID0+IHRoaXMuc2VhdHNbaWRdLnN0YXR1cyA9PT0gJ3VuZGVjaWRlZCcpO1xuICAgIGlmICh1bmRlY2lkZWRTZWF0cy5sZW5ndGggPT09IDApIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYE5vIHVuZGVjaWRlZCBtb2RlcmF0ZXMgbGVmdCBpbiAke2Jsb2Muc2hvcnROYW1lfS5gLCBmbGlwcGVkU2VhdHM6IFtdIH07XG4gICAgfVxuXG4gICAgdGhpcy5hY3Rpb25Qb2ludHMgLT0gMTtcbiAgICBjb25zdCBjb3VudFRvRmxpcCA9IE1hdGgubWluKHRoaXMuZ2V0V2hpcFlpZWxkKGJsb2NJZCksIHVuZGVjaWRlZFNlYXRzLmxlbmd0aCk7XG4gICAgY29uc3QgZmxpcHBlZCA9IHVuZGVjaWRlZFNlYXRzLnNsaWNlKDAsIGNvdW50VG9GbGlwKTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGZsaXBwZWQpIHtcbiAgICAgIHRoaXMuc2VhdHNbaWRdLnN0YXR1cyA9ICdjb2FsaXRpb24nO1xuICAgIH1cbiAgICB0aGlzLnB1YmxpY09waW5pb24gPSBNYXRoLm1pbig5OCwgdGhpcy5wdWJsaWNPcGluaW9uICsgMSk7XG5cbiAgICB0aGlzLmFkZExvZyhcbiAgICAgIGBXaGlwcGVkICR7YmxvYy5zaG9ydE5hbWV9OiArJHtmbGlwcGVkLmxlbmd0aH0gYmlwYXJ0aXNhbiAke2ZsaXBwZWQubGVuZ3RoID09PSAxID8gJ3ZvdGUnIDogJ3ZvdGVzJ30gam9pbmVkIENvYWxpdGlvbi5gLFxuICAgICAgJ2dvb2QnXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ3NlYXRzRmxpcHBlZCcsIGZsaXBwZWQsICdjb2FsaXRpb24nLCAnd2hpcCcpO1xuICAgIHRoaXMuZW1pdCgndXBkYXRlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4ge1xuICAgICAgb2s6IHRydWUsXG4gICAgICBtZXNzYWdlOiBgU2VjdXJlZCArJHtmbGlwcGVkLmxlbmd0aH0gJHtibG9jLnNob3J0TmFtZX0gdm90ZShzKS5gLFxuICAgICAgZmxpcHBlZFNlYXRzOiBmbGlwcGVkLFxuICAgICAgZGVsdGFPcGluaW9uOiAxLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgYmFja3Jvb21CYXJnYWluKGJsb2NJZDogU2VuYXRlQmxvY0lkID0gdGhpcy5zZWxlY3RlZEJsb2NJZCk6IEFjdGlvblJlc3VsdCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1Nlc3Npb24gbm90IGFjdGl2ZS4nLCBmbGlwcGVkU2VhdHM6IFtdIH07XG4gICAgaWYgKHRoaXMuYWN0aW9uUG9pbnRzIDwgMikgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTmVlZCAyIEFQIGZvciBCYWNrcm9vbSBCYXJnYWluLicsIGZsaXBwZWRTZWF0czogW10gfTtcbiAgICBpZiAoYmxvY0lkID09PSAnZmlsaWJ1c3RlcicgfHwgYmxvY0lkID09PSAnbm9ydGhlcm4nKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdTZWxlY3QgYSBzd2luZyBvciBtb2RlcmF0ZSBibG9jIHRvIG5lZ290aWF0ZS4nLCBmbGlwcGVkU2VhdHM6IFtdIH07XG4gICAgfVxuXG4gICAgY29uc3QgYmxvYyA9IHRoaXMuYmxvY3NbYmxvY0lkXTtcbiAgICBjb25zdCB1bmRlY2lkZWRTZWF0cyA9IGJsb2Muc2VhdElkcy5maWx0ZXIoKGlkKSA9PiB0aGlzLnNlYXRzW2lkXS5zdGF0dXMgPT09ICd1bmRlY2lkZWQnKTtcbiAgICBjb25zdCBzb2Z0RmlsaWJ1c3RlciA9IGJsb2Muc2VhdElkcy5maWx0ZXIoKGlkKSA9PiB0aGlzLnNlYXRzW2lkXS5zdGF0dXMgPT09ICdmaWxpYnVzdGVyJyk7XG4gICAgY29uc3QgcG9vbCA9IFsuLi51bmRlY2lkZWRTZWF0cywgLi4uc29mdEZpbGlidXN0ZXJdO1xuXG4gICAgaWYgKHBvb2wubGVuZ3RoID09PSAwKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGAke2Jsb2Muc2hvcnROYW1lfSBpcyBhbHJlYWR5IGZ1bGx5IGluIHRoZSBDb2FsaXRpb24uYCwgZmxpcHBlZFNlYXRzOiBbXSB9O1xuICAgIH1cblxuICAgIGNvbnN0IHRlZXRoQ29zdCA9IHRoaXMuZ2V0QmFyZ2FpbkVuZm9yY2VtZW50Q29zdChibG9jSWQpO1xuICAgIGNvbnN0IHlpZWxkQ291bnQgPSB0aGlzLnB1YmxpY09waW5pb24gPj0gNjggfHwgdGhpcy5zZWxtYU9jY3VycmVkID8gMyA6IDI7XG4gICAgY29uc3QgZmxpcHBlZCA9IHBvb2wuc2xpY2UoMCwgTWF0aC5taW4oeWllbGRDb3VudCwgcG9vbC5sZW5ndGgpKTtcblxuICAgIHRoaXMuYWN0aW9uUG9pbnRzIC09IDI7XG4gICAgZm9yIChjb25zdCBpZCBvZiBmbGlwcGVkKSB7XG4gICAgICB0aGlzLnNlYXRzW2lkXS5zdGF0dXMgPSAnY29hbGl0aW9uJztcbiAgICB9XG4gICAgdGhpcy5lbmZvcmNlbWVudCA9IE1hdGgubWF4KDAsIHRoaXMuZW5mb3JjZW1lbnQgLSB0ZWV0aENvc3QpO1xuXG4gICAgdGhpcy5hZGRMb2coXG4gICAgICBgQmFyZ2FpbiAoJHtibG9jLmJhcmdhaW5UaXRsZX0pOiArJHtmbGlwcGVkLmxlbmd0aH0gJHtibG9jLnNob3J0TmFtZX0gdm90ZXMsIC0ke3RlZXRoQ29zdH0lIEVuZm9yY2VtZW50LmAsXG4gICAgICB0aGlzLmVuZm9yY2VtZW50IDwgNjYgPyAnd2FybicgOiAnZ29vZCdcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc2VhdHNGbGlwcGVkJywgZmxpcHBlZCwgJ2NvYWxpdGlvbicsICdiYXJnYWluJyk7XG4gICAgdGhpcy5lbWl0KCdnYXZlbFN0cmlrZScsIGZhbHNlKTtcblxuICAgIGlmICh0aGlzLmVuZm9yY2VtZW50IDwgdGhpcy5taW5FbmZvcmNlbWVudCkge1xuICAgICAgdGhpcy50cmlnZ2VyTG9zcygnZ3V0dGVkJyk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogdHJ1ZSxcbiAgICAgICAgbWVzc2FnZTogJ0VuZm9yY2VtZW50IGd1dHRlZCBiZWxvdyA2MCUhJyxcbiAgICAgICAgZmxpcHBlZFNlYXRzOiBmbGlwcGVkLFxuICAgICAgICBkZWx0YUVuZm9yY2VtZW50OiAtdGVldGhDb3N0LFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3VwZGF0ZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiB0cnVlLFxuICAgICAgbWVzc2FnZTogYCR7YmxvYy5iYXJnYWluVGl0bGV9OiArJHtmbGlwcGVkLmxlbmd0aH0gdm90ZXMgKC0ke3RlZXRoQ29zdH0lIEVuZm9yY2VtZW50KS5gLFxuICAgICAgZmxpcHBlZFNlYXRzOiBmbGlwcGVkLFxuICAgICAgZGVsdGFFbmZvcmNlbWVudDogLXRlZXRoQ29zdCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHByaW1lVGltZVByZXNzKCk6IEFjdGlvblJlc3VsdCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1Nlc3Npb24gbm90IGFjdGl2ZS4nLCBmbGlwcGVkU2VhdHM6IFtdIH07XG4gICAgaWYgKHRoaXMuYWN0aW9uUG9pbnRzIDwgMSkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTmVlZCAxIEFQIGZvciBQcmltZS1UaW1lIFByZXNzLicsIGZsaXBwZWRTZWF0czogW10gfTtcblxuICAgIHRoaXMuYWN0aW9uUG9pbnRzIC09IDE7XG4gICAgbGV0IGNvdW50ZXJlZCA9IGZhbHNlO1xuICAgIGxldCBnYWluID0gODtcblxuICAgIGlmICh0aGlzLmFjdGl2ZUV2ZW50ICYmIHRoaXMuYWN0aXZlRXZlbnQudHlwZSAhPT0gJ3Bvc2l0aXZlJyAmJiAhdGhpcy5hY3RpdmVFdmVudC5jb3VudGVyZWQpIHtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQuY291bnRlcmVkID0gdHJ1ZTtcbiAgICAgIGNvdW50ZXJlZCA9IHRydWU7XG4gICAgICBnYWluID0gMTA7XG4gICAgICB0aGlzLmFkZExvZyhcbiAgICAgICAgYFByaW1lLVRpbWUgUHJlc3MgZGVmZWF0ZWQgXCIke3RoaXMuYWN0aXZlRXZlbnQuaGVhZGxpbmV9XCIgYW5kIHJhbGxpZWQgKyR7Z2Fpbn0lIFB1YmxpYyBPcGluaW9uIWAsXG4gICAgICAgICdnb29kJ1xuICAgICAgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hZGRMb2coYFByaW1lLVRpbWUgUHJlc3MgYnJpZWZpbmcgcmFsbGllZCArJHtnYWlufSUgUHVibGljIE9waW5pb24gbmF0aW9ud2lkZS5gLCAnZ29vZCcpO1xuICAgIH1cblxuICAgIHRoaXMucHVibGljT3BpbmlvbiA9IE1hdGgubWluKDk4LCB0aGlzLnB1YmxpY09waW5pb24gKyBnYWluKTtcbiAgICB0aGlzLnJlY29yZE9waW5pb25Qb2ludCgpO1xuICAgIHRoaXMuZW1pdCgncHJlc3NGbGFzaCcsIGdhaW4sIGNvdW50ZXJlZCk7XG4gICAgdGhpcy5lbWl0KCd1cGRhdGUnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB7XG4gICAgICBvazogdHJ1ZSxcbiAgICAgIG1lc3NhZ2U6IGNvdW50ZXJlZCA/IGBDb3VudGVyZWQgY3Jpc2lzICYgKyR7Z2Fpbn0lIE9waW5pb24hYCA6IGArJHtnYWlufSUgUHVibGljIE9waW5pb24uYCxcbiAgICAgIGZsaXBwZWRTZWF0czogW10sXG4gICAgICBkZWx0YU9waW5pb246IGdhaW4sXG4gICAgICBjb3VudGVyZWRFdmVudDogY291bnRlcmVkLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgcmVpbmZvcmNlRW5mb3JjZW1lbnQoKTogQWN0aW9uUmVzdWx0IHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnU2Vzc2lvbiBub3QgYWN0aXZlLicsIGZsaXBwZWRTZWF0czogW10gfTtcbiAgICBpZiAodGhpcy5hY3Rpb25Qb2ludHMgPCAyKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdOZWVkIDIgQVAgdG8gUmVpbmZvcmNlIEVuZm9yY2VtZW50LicsIGZsaXBwZWRTZWF0czogW10gfTtcblxuICAgIHRoaXMuYWN0aW9uUG9pbnRzIC09IDI7XG4gICAgY29uc3QgYmVmb3JlID0gdGhpcy5lbmZvcmNlbWVudDtcbiAgICB0aGlzLmVuZm9yY2VtZW50ID0gTWF0aC5taW4oMTAwLCB0aGlzLmVuZm9yY2VtZW50ICsgOCk7XG4gICAgY29uc3QgZGVsdGEgPSB0aGlzLmVuZm9yY2VtZW50IC0gYmVmb3JlO1xuICAgIHRoaXMucHVibGljT3BpbmlvbiA9IE1hdGgubWluKDk4LCB0aGlzLnB1YmxpY09waW5pb24gKyAyKTtcbiAgICB0aGlzLnJlY29yZE9waW5pb25Qb2ludCgpO1xuXG4gICAgdGhpcy5hZGRMb2coXG4gICAgICBgSnVkaWNpYXJ5IGhlYXJpbmcgZm9ydGlmaWVkIFRpdGxlIElJICYgVm90aW5nIFJpZ2h0cyBQcmVjbGVhcmFuY2UgKCske2RlbHRhfSUgRW5mb3JjZW1lbnQpLmAsXG4gICAgICAnZ29vZCdcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnZ2F2ZWxTdHJpa2UnLCBmYWxzZSk7XG4gICAgdGhpcy5lbWl0KCd1cGRhdGUnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB7XG4gICAgICBvazogdHJ1ZSxcbiAgICAgIG1lc3NhZ2U6IGArJHtkZWx0YX0lIEVuZm9yY2VtZW50IFN0cmVuZ3RoLmAsXG4gICAgICBmbGlwcGVkU2VhdHM6IFtdLFxuICAgICAgZGVsdGFFbmZvcmNlbWVudDogZGVsdGEsXG4gICAgICBkZWx0YU9waW5pb246IDIsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlU2Vzc2lvbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgLy8gMS4gUmVzb2x2ZSBhbnkgdW5jb3VudGVyZWQgbmVnYXRpdmUgZmxvb3IgZXZlbnRcbiAgICBpZiAodGhpcy5hY3RpdmVFdmVudCAmJiB0aGlzLmFjdGl2ZUV2ZW50LnR5cGUgIT09ICdwb3NpdGl2ZScgJiYgIXRoaXMuYWN0aXZlRXZlbnQuY291bnRlcmVkKSB7XG4gICAgICBjb25zdCBldiA9IHRoaXMuYWN0aXZlRXZlbnQ7XG4gICAgICBpZiAoZXYucGVuYWx0eUVuZm9yY2VtZW50KSB7XG4gICAgICAgIHRoaXMuZW5mb3JjZW1lbnQgPSBNYXRoLm1heCgwLCB0aGlzLmVuZm9yY2VtZW50IC0gZXYucGVuYWx0eUVuZm9yY2VtZW50KTtcbiAgICAgICAgdGhpcy5hZGRMb2coXG4gICAgICAgICAgYFVuY291bnRlcmVkIFwiJHtldi5oZWFkbGluZX1cIiBjdXQgRW5mb3JjZW1lbnQgU3RyZW5ndGggYnkgLSR7ZXYucGVuYWx0eUVuZm9yY2VtZW50fSUuYCxcbiAgICAgICAgICAnd2FybidcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGlmIChldi5wZW5hbHR5T3Bpbmlvbikge1xuICAgICAgICB0aGlzLnB1YmxpY09waW5pb24gPSBNYXRoLm1heCgyMCwgdGhpcy5wdWJsaWNPcGluaW9uIC0gZXYucGVuYWx0eU9waW5pb24pO1xuICAgICAgICB0aGlzLmFkZExvZyhcbiAgICAgICAgICBgVW5jb3VudGVyZWQgXCIke2V2LmhlYWRsaW5lfVwiIGVyb2RlZCBQdWJsaWMgT3BpbmlvbiBieSAtJHtldi5wZW5hbHR5T3Bpbmlvbn0lLmAsXG4gICAgICAgICAgJ3dhcm4nXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoZXYucGVuYWx0eVZvdGVzKSB7XG4gICAgICAgIGNvbnN0IHNsaXBwZWQgPSB0aGlzLnNsaXBDb2FsaXRpb25Wb3Rlcyhldi5wZW5hbHR5Vm90ZXMpO1xuICAgICAgICBpZiAoc2xpcHBlZC5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgdGhpcy5hZGRMb2coXG4gICAgICAgICAgICBgRmlsaWJ1c3RlciBwcmVzc3VyZSBwdWxsZWQgJHtzbGlwcGVkLmxlbmd0aH0gbW9kZXJhdGUgJHtzbGlwcGVkLmxlbmd0aCA9PT0gMSA/ICdzZWF0JyA6ICdzZWF0cyd9IGJhY2sgdG8gVW5kZWNpZGVkLmAsXG4gICAgICAgICAgICAnd2FybidcbiAgICAgICAgICApO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2VhdHNGbGlwcGVkJywgc2xpcHBlZCwgJ3VuZGVjaWRlZCcsICdzbGlwJyk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuZW5mb3JjZW1lbnQgPCB0aGlzLm1pbkVuZm9yY2VtZW50KSB7XG4gICAgICAgIHRoaXMudHJpZ2dlckxvc3MoJ2d1dHRlZCcpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gQWR2YW5jZSBmaWxpYnVzdGVyIGNsb2NrIGJ5IDMgZGF5c1xuICAgIHRoaXMuZGF5ICs9IDM7XG4gICAgaWYgKHRoaXMuZGF5ID4gdGhpcy5tYXhEYXlzKSB7XG4gICAgICB0aGlzLmRheSA9IHRoaXMubWF4RGF5cztcbiAgICAgIHRoaXMudHJpZ2dlckxvc3MoJ3RpbWVvdXQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAzLiBSZWZyZXNoIFBvbGl0aWNhbCBDYXBpdGFsICg0IEFQLCB1cCB0byArMSBjYXJyeW92ZXIgPSBtYXggNSlcbiAgICBjb25zdCBjYXJyeW92ZXIgPSB0aGlzLmFjdGlvblBvaW50cyA+PSAxID8gMSA6IDA7XG4gICAgdGhpcy5hY3Rpb25Qb2ludHMgPSBNYXRoLm1pbig1LCB0aGlzLm1heEFjdGlvblBvaW50cyArIGNhcnJ5b3Zlcik7XG5cbiAgICAvLyA0LiBOYXR1cmFsIG1pbGQgb3BpbmlvbiBkcmlmdCBmcm9tIGZpbGlidXN0ZXIgZmF0aWd1ZSAoLTElIHVubGVzcyBTZWxtYSBib29zdGVkKVxuICAgIGlmICh0aGlzLnB1YmxpY09waW5pb24gPiA0NSkge1xuICAgICAgdGhpcy5wdWJsaWNPcGluaW9uID0gTWF0aC5tYXgoNDAsIHRoaXMucHVibGljT3BpbmlvbiAtIDEpO1xuICAgIH1cblxuICAgIC8vIDUuIENoZWNrIGZvciBzY2hlZHVsZWQgaGlzdG9yaWNhbCBldmVudCBvbiB0aGlzIGRheVxuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIGNvbnN0IHNjaGVkdWxlZCA9IFNDSEVEVUxFRF9FVkVOVFNbdGhpcy5kYXldO1xuICAgIGlmIChzY2hlZHVsZWQpIHtcbiAgICAgIGNvbnN0IGV2OiBGbG9vckV2ZW50ID0geyAuLi5zY2hlZHVsZWQsIGNvdW50ZXJlZDogZmFsc2UgfTtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBldjtcblxuICAgICAgaWYgKGV2LmlkID09PSAnZXZfc2VsbWFfbWFyY2gnKSB7XG4gICAgICAgIHRoaXMuc2VsbWFPY2N1cnJlZCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIGlmIChldi5pbW1lZGlhdGVPcGluaW9uKSB7XG4gICAgICAgIHRoaXMucHVibGljT3BpbmlvbiA9IE1hdGgubWluKDk4LCB0aGlzLnB1YmxpY09waW5pb24gKyBldi5pbW1lZGlhdGVPcGluaW9uKTtcbiAgICAgIH1cbiAgICAgIGlmIChldi5pbW1lZGlhdGVWb3Rlcykge1xuICAgICAgICBjb25zdCBnYWluZWQgPSB0aGlzLmF1dG9HYWluTW9kZXJhdGVWb3Rlcyhldi5pbW1lZGlhdGVWb3Rlcyk7XG4gICAgICAgIGlmIChnYWluZWQubGVuZ3RoID4gMCkge1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2VhdHNGbGlwcGVkJywgZ2FpbmVkLCAnY29hbGl0aW9uJywgJ2dyYXNzcm9vdHMnKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICB0aGlzLmFkZExvZyhcbiAgICAgICAgYCR7ZXYudGFnfTogJHtldi5oZWFkbGluZX0uYCxcbiAgICAgICAgZXYudHlwZSA9PT0gJ3Bvc2l0aXZlJyA/ICdnb29kJyA6ICd3YXJuJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdCgnY3Jpc2lzVHJpZ2dlcmVkJywgZXYpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFkZExvZyhgRGF5ICR7dGhpcy5kYXl9OiBGaWxpYnVzdGVyIGNvbnRpbnVlcyBvbiB0aGUgU2VuYXRlIGZsb29yLiAke3RoaXMuYWN0aW9uUG9pbnRzfSBBUCBhdmFpbGFibGUuYCwgJ25ldXRyYWwnKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlY29yZE9waW5pb25Qb2ludCgpO1xuICAgIHRoaXMuZW1pdCgnZ2F2ZWxTdHJpa2UnLCBmYWxzZSk7XG4gICAgdGhpcy5lbWl0KCd1cGRhdGUnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGNhbGxDbG90dXJlKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICBpZiAoc25hcC5jb2FsaXRpb25Wb3RlcyA8IHRoaXMuY2xvdHVyZVRhcmdldCB8fCB0aGlzLmVuZm9yY2VtZW50IDwgdGhpcy5taW5FbmZvcmNlbWVudCkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMudmljdG9yeSA9IHRydWU7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuc2VsbWFPY2N1cnJlZCA9IHRydWU7XG4gICAgdGhpcy5hZGRMb2coXG4gICAgICBgQ0xPVFVSRSBJTlZPS0VEICgke3NuYXAuY29hbGl0aW9uVm90ZXN9LzEwMCBZZWEpISBDaXZpbCBSaWdodHMgQWN0ICgxOTY0KSAmIFZvdGluZyBSaWdodHMgQWN0ICgxOTY1KSBQcmVjbGVhcmFuY2Ugc2VjdXJlZCFgLFxuICAgICAgJ2dvb2QnXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ2dhdmVsU3RyaWtlJywgdHJ1ZSk7XG4gICAgY29uc3QgZmluYWxTbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMuZW1pdCgndXBkYXRlJywgZmluYWxTbmFwKTtcbiAgICB0aGlzLmVtaXQoJ2dhbWVFbmRlZCcsIGZpbmFsU25hcCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHNsaXBDb2FsaXRpb25Wb3Rlcyhjb3VudDogbnVtYmVyKTogbnVtYmVyW10ge1xuICAgIGNvbnN0IG9yZGVyOiBTZW5hdGVCbG9jSWRbXSA9IFsnYm9yZGVyJywgJ3dlc3Rlcm4nLCAnbWlkd2VzdCcsICdub3J0aGVhc3QnXTtcbiAgICBjb25zdCBzbGlwcGVkOiBudW1iZXJbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgYklkIG9mIG9yZGVyKSB7XG4gICAgICBjb25zdCBibG9jID0gdGhpcy5ibG9jc1tiSWRdO1xuICAgICAgZm9yIChsZXQgaSA9IGJsb2Muc2VhdElkcy5sZW5ndGggLSAxOyBpID49IDAgJiYgc2xpcHBlZC5sZW5ndGggPCBjb3VudDsgaS0tKSB7XG4gICAgICAgIGNvbnN0IHNlYXQgPSB0aGlzLnNlYXRzW2Jsb2Muc2VhdElkc1tpXV07XG4gICAgICAgIGlmIChzZWF0LnN0YXR1cyA9PT0gJ2NvYWxpdGlvbicpIHtcbiAgICAgICAgICBzZWF0LnN0YXR1cyA9ICd1bmRlY2lkZWQnO1xuICAgICAgICAgIHNsaXBwZWQucHVzaChzZWF0LmlkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gc2xpcHBlZDtcbiAgfVxuXG4gIHByaXZhdGUgYXV0b0dhaW5Nb2RlcmF0ZVZvdGVzKGNvdW50OiBudW1iZXIpOiBudW1iZXJbXSB7XG4gICAgY29uc3Qgb3JkZXI6IFNlbmF0ZUJsb2NJZFtdID0gWydtaWR3ZXN0JywgJ2JvcmRlcicsICd3ZXN0ZXJuJywgJ25vcnRoZWFzdCddO1xuICAgIGNvbnN0IGdhaW5lZDogbnVtYmVyW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGJJZCBvZiBvcmRlcikge1xuICAgICAgY29uc3QgYmxvYyA9IHRoaXMuYmxvY3NbYklkXTtcbiAgICAgIGZvciAoY29uc3QgaWQgb2YgYmxvYy5zZWF0SWRzKSB7XG4gICAgICAgIGlmIChnYWluZWQubGVuZ3RoID49IGNvdW50KSBicmVhaztcbiAgICAgICAgaWYgKHRoaXMuc2VhdHNbaWRdLnN0YXR1cyA9PT0gJ3VuZGVjaWRlZCcpIHtcbiAgICAgICAgICB0aGlzLnNlYXRzW2lkXS5zdGF0dXMgPSAnY29hbGl0aW9uJztcbiAgICAgICAgICBnYWluZWQucHVzaChpZCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGdhaW5lZDtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckxvc3MocmVhc29uOiAndGltZW91dCcgfCAnZ3V0dGVkJyk6IHZvaWQge1xuICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgIHRoaXMubG9zc1JlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5hZGRMb2coXG4gICAgICByZWFzb24gPT09ICdndXR0ZWQnXG4gICAgICAgID8gJ0VuZm9yY2VtZW50IFN0cmVuZ3RoIGZlbGwgYmVsb3cgNjAlIFx1MjAxNCB0aGUgY2l2aWwgcmlnaHRzIGJpbGwgd2FzIGd1dHRlZCBvZiBpdHMgcHJvdGVjdGlvbnMuJ1xuICAgICAgICA6ICdEYXkgNjAgZXhwaXJlZCB3aXRob3V0IHJlYWNoaW5nIDY3IHZvdGVzIFx1MjAxNCB0aGUgU2VuYXRlIGZpbGlidXN0ZXIgcHJldmFpbGVkLicsXG4gICAgICAnd2FybidcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnZ2F2ZWxTdHJpa2UnLCB0cnVlKTtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMuZW1pdCgndXBkYXRlJywgc25hcCk7XG4gICAgdGhpcy5lbWl0KCdnYW1lRW5kZWQnLCBzbmFwKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjb3JkT3BpbmlvblBvaW50KCk6IHZvaWQge1xuICAgIGNvbnN0IGxhc3QgPSB0aGlzLm9waW5pb25IaXN0b3J5W3RoaXMub3Bpbmlvbkhpc3RvcnkubGVuZ3RoIC0gMV07XG4gICAgaWYgKGxhc3QgJiYgbGFzdC5kYXkgPT09IHRoaXMuZGF5KSB7XG4gICAgICBsYXN0LnZhbHVlID0gdGhpcy5wdWJsaWNPcGluaW9uO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm9waW5pb25IaXN0b3J5LnB1c2goeyBkYXk6IHRoaXMuZGF5LCB2YWx1ZTogdGhpcy5wdWJsaWNPcGluaW9uIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWRkTG9nKHRleHQ6IHN0cmluZywgdG9uZTogJ25ldXRyYWwnIHwgJ2dvb2QnIHwgJ3dhcm4nKTogdm9pZCB7XG4gICAgdGhpcy5sb2dzLnVuc2hpZnQoeyBkYXk6IHRoaXMuZGF5LCB0ZXh0LCB0b25lIH0pO1xuICAgIGlmICh0aGlzLmxvZ3MubGVuZ3RoID4gMTQpIHtcbiAgICAgIHRoaXMubG9ncy5sZW5ndGggPSAxNDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVNuYXBzaG90IHtcbiAgICBsZXQgY29hbGl0aW9uVm90ZXMgPSAwO1xuICAgIGxldCB1bmRlY2lkZWRWb3RlcyA9IDA7XG4gICAgbGV0IGZpbGlidXN0ZXJWb3RlcyA9IDA7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc2VhdHMpIHtcbiAgICAgIGlmIChzLnN0YXR1cyA9PT0gJ2NvYWxpdGlvbicpIGNvYWxpdGlvblZvdGVzKys7XG4gICAgICBlbHNlIGlmIChzLnN0YXR1cyA9PT0gJ3VuZGVjaWRlZCcpIHVuZGVjaWRlZFZvdGVzKys7XG4gICAgICBlbHNlIGZpbGlidXN0ZXJWb3RlcysrO1xuICAgIH1cblxuICAgIGNvbnN0IG1pbGVzdG9uZXM6IE1pbGVzdG9uZVtdID0gW1xuICAgICAge1xuICAgICAgICBpZDogJ21hcmt1cCcsXG4gICAgICAgIGxhYmVsOiAnMS4gQ29tbWl0dGVlIE1hcmt1cCcsXG4gICAgICAgIGRvbmU6IGNvYWxpdGlvblZvdGVzID49IDU5IHx8IHRoaXMudmljdG9yeSxcbiAgICAgICAgYWN0aXZlOiBjb2FsaXRpb25Wb3RlcyA8IDU5ICYmICF0aGlzLnZpY3RvcnksXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlYmF0ZScsXG4gICAgICAgIGxhYmVsOiAnMi4gRmxvb3IgRGViYXRlJyxcbiAgICAgICAgZG9uZTogY29hbGl0aW9uVm90ZXMgPj0gNjMgfHwgdGhpcy52aWN0b3J5LFxuICAgICAgICBhY3RpdmU6IGNvYWxpdGlvblZvdGVzID49IDU5ICYmIGNvYWxpdGlvblZvdGVzIDwgNjMgJiYgIXRoaXMudmljdG9yeSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2xvdHVyZScsXG4gICAgICAgIGxhYmVsOiAnMy4gQ2xvdHVyZSAoNjcpJyxcbiAgICAgICAgZG9uZTogY29hbGl0aW9uVm90ZXMgPj0gNjcgfHwgdGhpcy52aWN0b3J5LFxuICAgICAgICBhY3RpdmU6IGNvYWxpdGlvblZvdGVzID49IDYzICYmIGNvYWxpdGlvblZvdGVzIDwgNjcgJiYgIXRoaXMudmljdG9yeSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY3JhMTk2NCcsXG4gICAgICAgIGxhYmVsOiAnNC4gQ2l2aWwgUmlnaHRzIEFjdCAoMTk2NCknLFxuICAgICAgICBkb25lOiB0aGlzLnZpY3RvcnksXG4gICAgICAgIGFjdGl2ZTogY29hbGl0aW9uVm90ZXMgPj0gNjcgJiYgIXRoaXMudmljdG9yeSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndnJhMTk2NScsXG4gICAgICAgIGxhYmVsOiAnNS4gU2VsbWEgJiBWb3RpbmcgUmlnaHRzICgxOTY1KScsXG4gICAgICAgIGRvbmU6IHRoaXMudmljdG9yeSAmJiB0aGlzLnNlbG1hT2NjdXJyZWQsXG4gICAgICAgIGFjdGl2ZTogdGhpcy5zZWxtYU9jY3VycmVkICYmICF0aGlzLnZpY3RvcnksXG4gICAgICB9LFxuICAgIF07XG5cbiAgICBjb25zdCBzY29yZSA9XG4gICAgICBjb2FsaXRpb25Wb3RlcyAqIDEwICtcbiAgICAgIE1hdGgubWF4KDAsIHRoaXMuZW5mb3JjZW1lbnQgLSA2MCkgKiA1ICtcbiAgICAgICh0aGlzLnZpY3RvcnkgPyAodGhpcy5tYXhEYXlzIC0gdGhpcy5kYXkpICogMTUgKyA1MDAgOiAwKTtcblxuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgbG9zc1JlYXNvbjogdGhpcy5sb3NzUmVhc29uLFxuICAgICAgZGF5OiB0aGlzLmRheSxcbiAgICAgIG1heERheXM6IHRoaXMubWF4RGF5cyxcbiAgICAgIGFjdGlvblBvaW50czogdGhpcy5hY3Rpb25Qb2ludHMsXG4gICAgICBtYXhBY3Rpb25Qb2ludHM6IHRoaXMubWF4QWN0aW9uUG9pbnRzLFxuICAgICAgY29hbGl0aW9uVm90ZXMsXG4gICAgICB1bmRlY2lkZWRWb3RlcyxcbiAgICAgIGZpbGlidXN0ZXJWb3RlcyxcbiAgICAgIGNsb3R1cmVUYXJnZXQ6IHRoaXMuY2xvdHVyZVRhcmdldCxcbiAgICAgIGVuZm9yY2VtZW50OiB0aGlzLmVuZm9yY2VtZW50LFxuICAgICAgbWluRW5mb3JjZW1lbnQ6IHRoaXMubWluRW5mb3JjZW1lbnQsXG4gICAgICBwdWJsaWNPcGluaW9uOiB0aGlzLnB1YmxpY09waW5pb24sXG4gICAgICBzZWxlY3RlZEJsb2NJZDogdGhpcy5zZWxlY3RlZEJsb2NJZCxcbiAgICAgIGFjdGl2ZUV2ZW50OiB0aGlzLmFjdGl2ZUV2ZW50ID8geyAuLi50aGlzLmFjdGl2ZUV2ZW50IH0gOiBudWxsLFxuICAgICAgc2VsbWFPY2N1cnJlZDogdGhpcy5zZWxtYU9jY3VycmVkLFxuICAgICAgbWlsZXN0b25lcyxcbiAgICAgIG9waW5pb25IaXN0b3J5OiBbLi4udGhpcy5vcGluaW9uSGlzdG9yeV0sXG4gICAgICBsb2dzOiBbLi4udGhpcy5sb2dzXSxcbiAgICAgIHNjb3JlLFxuICAgIH07XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ2dhdmVsJ1xuICB8ICd0YWxseSdcbiAgfCAncHJlc3MnXG4gIHwgJ2JhcmdhaW4nXG4gIHwgJ2NyaXNpcydcbiAgfCAnZmFuZmFyZSdcbiAgfCAnY2xpY2snO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4yOCxcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYnJlYWtpbmdfZmlsaWJ1c3Rlcl9tdXRlJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vY2FwaXRvbF90aGVtZS5tcDMnLFxuICAgICAgZ2F2ZWw6ICdhc3NldHMvYXVkaW8vZ2F2ZWxfc3RyaWtlLndhdicsXG4gICAgICB0YWxseTogJ2Fzc2V0cy9hdWRpby90YWxseV9jaGltZS53YXYnLFxuICAgICAgcHJlc3M6ICdhc3NldHMvYXVkaW8vcHJlc3NfZmxhc2gud2F2JyxcbiAgICAgIGJhcmdhaW46ICdhc3NldHMvYXVkaW8vYmFyZ2Fpbl9zdGFtcC53YXYnLFxuICAgICAgY3Jpc2lzOiAnYXNzZXRzL2F1ZGlvL2NyaXNpc19hbGVydC53YXYnLFxuICAgICAgZmFuZmFyZTogJ2Fzc2V0cy9hdWRpby9jbG90dXJlX2ZhbmZhcmUud2F2JyxcbiAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3VpX2NsaWNrLndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB2b2lkIHRoaXMubWFuYWdlci51bmxvY2soKS50aGVuKCgpID0+IHtcbiAgICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4yNiwgZmFkZU1zOiA4MDAgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoa2V5LCBvcHRzKTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgdHlwZSB7IExlZ2lzbGF0aXZlU2ltIH0gZnJvbSAnLi4vZ2FtZS9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vZ2FtZS9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IEZsb29yRXZlbnQsIEdhbWVTbmFwc2hvdCwgU2VhdFN0YXR1cywgU2VuYXRlQmxvY0lkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgU2VhdFZpc3VhbCB7XG4gIHNlYXRJZDogbnVtYmVyO1xuICBibG9jSWQ6IFNlbmF0ZUJsb2NJZDtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBjaXJjbGU6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG59XG5cbmNvbnN0IFNUQVRVU19DT0xPUlM6IFJlY29yZDxTZWF0U3RhdHVzLCBudW1iZXI+ID0ge1xuICBjb2FsaXRpb246IDB4MzhkMzk5LFxuICB1bmRlY2lkZWQ6IDB4ZjJiODRiLFxuICBmaWxpYnVzdGVyOiAweGU1NTk1OSxcbn07XG5cbmNvbnN0IFJPV19DT1VOVFMgPSBbMTgsIDIzLCAyNywgMzJdO1xuXG5leHBvcnQgY2xhc3MgQ2hhbWJlclNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBMZWdpc2xhdGl2ZVNpbTtcbiAgcHJpdmF0ZSBhdWRpbyE6IEdhbWVBdWRpbztcblxuICBwcml2YXRlIGJnSW1hZ2U/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2hhbWJlckdyYXBoaWNzPzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGhpZ2hsaWdodEdyYXBoaWNzPzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R3JhcGhpY3M/OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZ2F2ZWxTcHJpdGU/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2xvdHVyZVRleHQ/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjbG90dXJlU3ViVGV4dD86IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGNsb3R1cmVMaW5lTGFiZWw/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBhY3RpdmVCYW5uZXI/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBibG9jTGFiZWxzOiBQYXJ0aWFsPFJlY29yZDxTZW5hdGVCbG9jSWQsIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0Pj4gPSB7fTtcbiAgcHJpdmF0ZSBzZWF0VmlzdWFsczogU2VhdFZpc3VhbFtdID0gW107XG5cbiAgcHJpdmF0ZSBjZW50ZXJYID0gNjQwO1xuICBwcml2YXRlIGNlbnRlclkgPSA1MDA7XG4gIHByaXZhdGUgb3V0ZXJSYWRpdXMgPSAyNTA7XG4gIHByaXZhdGUgaW5uZXJSYWRpdXMgPSAxMTA7XG4gIHByaXZhdGUgcHVsc2VUaW1lID0gMDtcblxuICBwcml2YXRlIG9uUmVzaXplQm91bmQ/OiAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNpbVVwZGF0ZUJvdW5kPzogKHNuYXA6IEdhbWVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNlYXRzRmxpcHBlZEJvdW5kPzogKGlkczogbnVtYmVyW10sIHRvU3RhdHVzOiBTZWF0U3RhdHVzLCByZWFzb246IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblByZXNzRmxhc2hCb3VuZD86IChnYWluOiBudW1iZXIsIGNvdW50ZXJlZDogYm9vbGVhbikgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvbkNyaXNpc0JvdW5kPzogKGV2OiBGbG9vckV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uR2F2ZWxCb3VuZD86IChtYWpvcjogYm9vbGVhbikgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0NoYW1iZXJTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhOiB7IHNpbTogTGVnaXNsYXRpdmVTaW07IGF1ZGlvOiBHYW1lQXVkaW8gfSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gZGF0YS5zaW07XG4gICAgdGhpcy5hdWRpbyA9IGRhdGEuYXVkaW87XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhcGl0b2xfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL2NhcGl0b2xfYmx1ZXByaW50X2JnLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2F2ZWxfZW1ibGVtJywgJ2Fzc2V0cy9zcHJpdGVzL2dhdmVsX2VtYmxlbS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhcGl0b2xfc2VhbCcsICdhc3NldHMvc3ByaXRlcy9jYXBpdG9sX2RvbWVfc2VhbC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gMS4gQmFja2dyb3VuZCBDYXBpdG9sIGJsdWVwcmludFxuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjYXBpdG9sX2JnJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIEFyY2hpdGVjdHVyYWwgZmxvb3IgZ3JhcGhpY3MgJiBoaWdobGlnaHQgYXJjc1xuICAgIHRoaXMuY2hhbWJlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLmhpZ2hsaWdodEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLmZ4R3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDgpO1xuXG4gICAgLy8gMy4gUHJlc2lkaW5nIERhaXMgR2F2ZWwgRW1ibGVtXG4gICAgdGhpcy5nYXZlbFNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ2dhdmVsX2VtYmxlbScpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDYpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgdGhpcy5nYXZlbFNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAuY29hbGl0aW9uVm90ZXMgPj0gc25hcC5jbG90dXJlVGFyZ2V0ICYmIHNuYXAuZW5mb3JjZW1lbnQgPj0gc25hcC5taW5FbmZvcmNlbWVudCkge1xuICAgICAgICB0aGlzLnNpbS5jYWxsQ2xvdHVyZSgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdnYXZlbCcsIHsgdm9sdW1lOiAwLjUgfSk7XG4gICAgICAgIHRoaXMuYW5pbWF0ZUdhdmVsU3RyaWtlKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIDQuIENoYW1iZXIgY2VudGVyIENsb3R1cmUgVGFsbHkgcmVhZG91dFxuICAgIHRoaXMuY2xvdHVyZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJzU2IC8gNjcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZSBNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzI2cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjBlOGQ1JyxcbiAgICAgICAgc3Ryb2tlOiAnIzA5MTMxZicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDYpO1xuXG4gICAgdGhpcy5jbG90dXJlU3ViVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnREFZIDEgT0YgNjAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZSBNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICBjb2xvcjogJyNkNGFmMzcnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoNik7XG5cbiAgICB0aGlzLmNsb3R1cmVMaW5lTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJzY3IENMT1RVUkUnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZSBNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzlweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmUzODgnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDksIDE5LCAzMSwgMC44NSknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDcpO1xuXG4gICAgLy8gNS4gQ3JlYXRlIDEwMCBpbnRlcmFjdGl2ZSBTZW5hdGUgc2VhdHNcbiAgICB0aGlzLnNlYXRWaXN1YWxzID0gW107XG4gICAgZm9yIChjb25zdCBzZWF0IG9mIHRoaXMuc2ltLnNlYXRzKSB7XG4gICAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCAwLCAxMCwgU1RBVFVTX0NPTE9SU1tzZWF0LnN0YXR1c10sIDAuMjIpXG4gICAgICAgIC5zZXREZXB0aCg0KTtcbiAgICAgIGNvbnN0IGNpcmNsZSA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgMCwgNiwgU1RBVFVTX0NPTE9SU1tzZWF0LnN0YXR1c10sIDEpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjIsIDB4MDkxMzFmLCAwLjkpXG4gICAgICAgIC5zZXREZXB0aCg1KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjaXJjbGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0QmxvYyhzZWF0LmJsb2NJZCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zZWF0VmlzdWFscy5wdXNoKHtcbiAgICAgICAgc2VhdElkOiBzZWF0LmlkLFxuICAgICAgICBibG9jSWQ6IHNlYXQuYmxvY0lkLFxuICAgICAgICB4OiAwLFxuICAgICAgICB5OiAwLFxuICAgICAgICByYWRpdXM6IDYsXG4gICAgICAgIGNpcmNsZSxcbiAgICAgICAgZ2xvdyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDYuIEJsb2MgbGFiZWxzIGFyb3VuZCB0aGUgb3V0ZXIgYmx1ZXByaW50IHJpbVxuICAgIGNvbnN0IGJsb2NJZHM6IFNlbmF0ZUJsb2NJZFtdID0gWydub3J0aGVybicsICdub3J0aGVhc3QnLCAnbWlkd2VzdCcsICd3ZXN0ZXJuJywgJ2JvcmRlcicsICdmaWxpYnVzdGVyJ107XG4gICAgdGhpcy5ibG9jTGFiZWxzID0ge307XG4gICAgZm9yIChjb25zdCBpZCBvZiBibG9jSWRzKSB7XG4gICAgICBjb25zdCBsYmwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCB0aGlzLnNpbS5ibG9jc1tpZF0uc2hvcnROYW1lLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2UgTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2YwZThkNScsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg5LCAxOSwgMzEsIDAuNzgpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDcpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGxibC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RCbG9jKGlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmJsb2NMYWJlbHNbaWRdID0gbGJsO1xuICAgIH1cblxuICAgIC8vIDcuIFdpcmUgc2ltdWxhdGlvbiBldmVudHMgJiByZXNpemVcbiAgICB0aGlzLm9uU2ltVXBkYXRlQm91bmQgPSAoc25hcCkgPT4gdGhpcy5zeW5jRnJvbVNuYXBzaG90KHNuYXApO1xuICAgIHRoaXMub25TZWF0c0ZsaXBwZWRCb3VuZCA9IChpZHMsIHRvU3RhdHVzKSA9PiB0aGlzLmFuaW1hdGVTZWF0c0ZsaXBwZWQoaWRzLCB0b1N0YXR1cyk7XG4gICAgdGhpcy5vblByZXNzRmxhc2hCb3VuZCA9IChnYWluLCBjb3VudGVyZWQpID0+IHRoaXMuYW5pbWF0ZVByZXNzRmxhc2goZ2FpbiwgY291bnRlcmVkKTtcbiAgICB0aGlzLm9uQ3Jpc2lzQm91bmQgPSAoZXYpID0+IHRoaXMuYW5pbWF0ZUNyaXNpcyhldik7XG4gICAgdGhpcy5vbkdhdmVsQm91bmQgPSAobWFqb3IpID0+IHRoaXMuYW5pbWF0ZUdhdmVsU3RyaWtlKG1ham9yKTtcblxuICAgIHRoaXMuc2ltLm9uKCd1cGRhdGUnLCB0aGlzLm9uU2ltVXBkYXRlQm91bmQpO1xuICAgIHRoaXMuc2ltLm9uKCdzZWF0c0ZsaXBwZWQnLCB0aGlzLm9uU2VhdHNGbGlwcGVkQm91bmQpO1xuICAgIHRoaXMuc2ltLm9uKCdwcmVzc0ZsYXNoJywgdGhpcy5vblByZXNzRmxhc2hCb3VuZCk7XG4gICAgdGhpcy5zaW0ub24oJ2NyaXNpc1RyaWdnZXJlZCcsIHRoaXMub25DcmlzaXNCb3VuZCk7XG4gICAgdGhpcy5zaW0ub24oJ2dhdmVsU3RyaWtlJywgdGhpcy5vbkdhdmVsQm91bmQpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKHNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHRoaXMubGF5b3V0KHNpemUud2lkdGgsIHNpemUuaGVpZ2h0KTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5vblJlc2l6ZUJvdW5kKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uU2ltVXBkYXRlQm91bmQpIHRoaXMuc2ltLm9mZigndXBkYXRlJywgdGhpcy5vblNpbVVwZGF0ZUJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uU2VhdHNGbGlwcGVkQm91bmQpIHRoaXMuc2ltLm9mZignc2VhdHNGbGlwcGVkJywgdGhpcy5vblNlYXRzRmxpcHBlZEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uUHJlc3NGbGFzaEJvdW5kKSB0aGlzLnNpbS5vZmYoJ3ByZXNzRmxhc2gnLCB0aGlzLm9uUHJlc3NGbGFzaEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uQ3Jpc2lzQm91bmQpIHRoaXMuc2ltLm9mZignY3Jpc2lzVHJpZ2dlcmVkJywgdGhpcy5vbkNyaXNpc0JvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uR2F2ZWxCb3VuZCkgdGhpcy5zaW0ub2ZmKCdnYXZlbFN0cmlrZScsIHRoaXMub25HYXZlbEJvdW5kKTtcbiAgICB9KTtcblxuICAgIHRoaXMubGF5b3V0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnN5bmNGcm9tU25hcHNob3QodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnB1bHNlVGltZSArPSBkZWx0YSAqIDAuMDAzO1xuICAgIGNvbnN0IHB1bHNlID0gMC44NSArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogMi4yKSAqIDAuMjU7XG4gICAgY29uc3Qgc2VsZWN0ZWRCbG9jID0gdGhpcy5zaW0uc2VsZWN0ZWRCbG9jSWQ7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc2VhdFZpc3VhbHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHN2ID0gdGhpcy5zZWF0VmlzdWFsc1tpXTtcbiAgICAgIGNvbnN0IHNlYXQgPSB0aGlzLnNpbS5zZWF0c1tzdi5zZWF0SWRdO1xuICAgICAgaWYgKHNlYXQuc3RhdHVzID09PSAndW5kZWNpZGVkJyAmJiBzdi5ibG9jSWQgPT09IHNlbGVjdGVkQmxvYykge1xuICAgICAgICBzdi5nbG93LnNldFNjYWxlKHB1bHNlICogMS4yNSk7XG4gICAgICAgIHN2Lmdsb3cuc2V0QWxwaGEoMC4zOCk7XG4gICAgICB9IGVsc2UgaWYgKHN2LmJsb2NJZCA9PT0gc2VsZWN0ZWRCbG9jKSB7XG4gICAgICAgIHN2Lmdsb3cuc2V0U2NhbGUoMS4xKTtcbiAgICAgICAgc3YuZ2xvdy5zZXRBbHBoYSgwLjI4KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN2Lmdsb3cuc2V0U2NhbGUoMC45NSk7XG4gICAgICAgIHN2Lmdsb3cuc2V0QWxwaGEoc2VhdC5zdGF0dXMgPT09ICdjb2FsaXRpb24nID8gMC4yIDogMC4xNCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXQodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmdJbWFnZSkgcmV0dXJuO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgd2l0aCBDYXBpdG9sIGJsdWVwcmludCBiYWNrZ3JvdW5kXG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHcgKiAwLjUsIGggKiAwLjUpO1xuICAgIGNvbnN0IHNjYWxlWCA9IHcgLyB0aGlzLmJnSW1hZ2Uud2lkdGg7XG4gICAgY29uc3Qgc2NhbGVZID0gaCAvIHRoaXMuYmdJbWFnZS5oZWlnaHQ7XG4gICAgdGhpcy5iZ0ltYWdlLnNldFNjYWxlKE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSk7XG5cbiAgICAvLyBDYWxjdWxhdGUgb3BlbiBjZW50ZXIgY2hhbWJlciByZWdpb24gYmV0d2VlbiBIVUQgcGFuZWxzXG4gICAgY29uc3QgY29tcGFjdCA9IHcgPCA5NjAgfHwgaCA8IDUyMDtcbiAgICBjb25zdCBsZWZ0UGFkID0gdyA8IDY4MCA/IDE4IDogY29tcGFjdCA/IDIxMCA6IDI1ODtcbiAgICBjb25zdCByaWdodFBhZCA9IGNvbXBhY3QgPyAyNDUgOiAzMDA7XG4gICAgY29uc3QgdG9wUGFkID0gY29tcGFjdCA/IDkyIDogMTE4O1xuICAgIGNvbnN0IGJvdHRvbVBhZCA9IGNvbXBhY3QgPyA1OCA6IDc0O1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjQwLCB3IC0gbGVmdFBhZCAtIHJpZ2h0UGFkKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgxNzAsIGggLSB0b3BQYWQgLSBib3R0b21QYWQpO1xuXG4gICAgdGhpcy5jZW50ZXJYID0gbGVmdFBhZCArIGF2YWlsVyAqIDAuNTtcbiAgICB0aGlzLm91dGVyUmFkaXVzID0gTWF0aC5taW4oYXZhaWxXICogMC40NCwgYXZhaWxIICogMC43MiwgMjc1KTtcbiAgICB0aGlzLmlubmVyUmFkaXVzID0gdGhpcy5vdXRlclJhZGl1cyAqIDAuNDk7XG4gICAgdGhpcy5jZW50ZXJZID0gdG9wUGFkICsgYXZhaWxIICogMC44MDtcblxuICAgIC8vIERyYXcgYXJjaGl0ZWN0dXJhbCBibHVlcHJpbnQgYXJjcyAmIFNlbmF0ZSBmbG9vciByaW5nc1xuICAgIHRoaXMuZHJhd0NoYW1iZXJBcmNoaXRlY3R1cmUoKTtcblxuICAgIC8vIFBvc2l0aW9uIDEwMCBzZWF0cyBpbiA0IGNvbmNlbnRyaWMgc2VtaWNpcmN1bGFyIHJvd3NcbiAgICBjb25zdCBzZWF0UmFkaXVzID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5vdXRlclJhZGl1cyAqIDAuMDMwLCA0LjAsIDcuOCk7XG4gICAgY29uc3Qgcm93U3RlcCA9ICh0aGlzLm91dGVyUmFkaXVzIC0gdGhpcy5pbm5lclJhZGl1cykgLyAoUk9XX0NPVU5UUy5sZW5ndGggLSAxKTtcblxuICAgIGZvciAoY29uc3Qgc3Ygb2YgdGhpcy5zZWF0VmlzdWFscykge1xuICAgICAgY29uc3Qgc2VhdCA9IHRoaXMuc2ltLnNlYXRzW3N2LnNlYXRJZF07XG4gICAgICBjb25zdCBjb3VudEluUm93ID0gUk9XX0NPVU5UU1tzZWF0LnJvd107XG4gICAgICBjb25zdCBmcmFjID0gKHNlYXQuaW5kZXhJblJvdyArIDAuNSkgLyBjb3VudEluUm93OyAvLyAwIChsZWZ0KSAtPiAxIChyaWdodClcbiAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5QSSArIGZyYWMgKiBNYXRoLlBJOyAvLyBQSSAobGVmdCkgLT4gMipQSSAocmlnaHQpXG4gICAgICBjb25zdCByID0gdGhpcy5pbm5lclJhZGl1cyArIHNlYXQucm93ICogcm93U3RlcDtcblxuICAgICAgc3YueCA9IHRoaXMuY2VudGVyWCArIE1hdGguY29zKGFuZ2xlKSAqIHI7XG4gICAgICBzdi55ID0gdGhpcy5jZW50ZXJZICsgTWF0aC5zaW4oYW5nbGUpICogcjtcbiAgICAgIHN2LnJhZGl1cyA9IHNlYXRSYWRpdXM7XG5cbiAgICAgIHN2LmNpcmNsZS5zZXRQb3NpdGlvbihzdi54LCBzdi55KS5zZXRSYWRpdXMoc2VhdFJhZGl1cyk7XG4gICAgICBzdi5nbG93LnNldFBvc2l0aW9uKHN2LngsIHN2LnkpLnNldFJhZGl1cyhzZWF0UmFkaXVzICogMS43NSk7XG4gICAgfVxuXG4gICAgLy8gUG9zaXRpb24gUHJlc2lkaW5nIERhaXMgR2F2ZWwgJiBSb2xsLUNhbGwgUmVhZG91dFxuICAgIGlmICh0aGlzLmdhdmVsU3ByaXRlKSB7XG4gICAgICBjb25zdCBnYXZlbFNpemUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmlubmVyUmFkaXVzICogMC41NCwgNDAsIDcyKTtcbiAgICAgIHRoaXMuZ2F2ZWxTcHJpdGUuc2V0UG9zaXRpb24odGhpcy5jZW50ZXJYLCB0aGlzLmNlbnRlclkgLSB0aGlzLmlubmVyUmFkaXVzICogMC4wNik7XG4gICAgICB0aGlzLmdhdmVsU3ByaXRlLnNldERpc3BsYXlTaXplKGdhdmVsU2l6ZSwgZ2F2ZWxTaXplKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jbG90dXJlVGV4dCAmJiB0aGlzLmNsb3R1cmVTdWJUZXh0KSB7XG4gICAgICB0aGlzLmNsb3R1cmVUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbih0aGlzLmNlbnRlclgsIHRoaXMuY2VudGVyWSAtIHRoaXMuaW5uZXJSYWRpdXMgKiAwLjYyKVxuICAgICAgICAuc2V0Rm9udFNpemUoYCR7TWF0aC5yb3VuZChQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm91dGVyUmFkaXVzICogMC4xMDUsIDE3LCAyNikpfXB4YCk7XG4gICAgICB0aGlzLmNsb3R1cmVTdWJUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbih0aGlzLmNlbnRlclgsIHRoaXMuY2VudGVyWSAtIHRoaXMuaW5uZXJSYWRpdXMgKiAwLjQzKVxuICAgICAgICAuc2V0Rm9udFNpemUoYCR7TWF0aC5yb3VuZChQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm91dGVyUmFkaXVzICogMC4wMzgsIDgsIDEwKSl9cHhgKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jbG90dXJlTGluZUxhYmVsKSB7XG4gICAgICBjb25zdCBjbG90dXJlQW5nbGUgPSBNYXRoLlBJICsgMC42NyAqIE1hdGguUEk7XG4gICAgICBjb25zdCByTGJsID0gdGhpcy5vdXRlclJhZGl1cyArIFBoYXNlci5NYXRoLkNsYW1wKHRoaXMub3V0ZXJSYWRpdXMgKiAwLjA4LCAxNCwgMjApO1xuICAgICAgdGhpcy5jbG90dXJlTGluZUxhYmVsLnNldFBvc2l0aW9uKFxuICAgICAgICB0aGlzLmNlbnRlclggKyBNYXRoLmNvcyhjbG90dXJlQW5nbGUpICogckxibCxcbiAgICAgICAgdGhpcy5jZW50ZXJZICsgTWF0aC5zaW4oY2xvdHVyZUFuZ2xlKSAqIHJMYmxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gUG9zaXRpb24gYmxvYyBsYWJlbHMgYXJvdW5kIG91dGVyIHBlcmltZXRlclxuICAgIGNvbnN0IGxhYmVsUmFkaXVzID0gdGhpcy5vdXRlclJhZGl1cyArIFBoYXNlci5NYXRoLkNsYW1wKHRoaXMub3V0ZXJSYWRpdXMgKiAwLjE0LCAyMiwgMzYpO1xuICAgIGNvbnN0IGJsb2NJZHM6IFNlbmF0ZUJsb2NJZFtdID0gWydub3J0aGVybicsICdub3J0aGVhc3QnLCAnbWlkd2VzdCcsICd3ZXN0ZXJuJywgJ2JvcmRlcicsICdmaWxpYnVzdGVyJ107XG4gICAgZm9yIChjb25zdCBpZCBvZiBibG9jSWRzKSB7XG4gICAgICBjb25zdCBsYmwgPSB0aGlzLmJsb2NMYWJlbHNbaWRdO1xuICAgICAgY29uc3QgYmxvYyA9IHRoaXMuc2ltLmJsb2NzW2lkXTtcbiAgICAgIGlmICghbGJsIHx8ICFibG9jIHx8IGJsb2Muc2VhdElkcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xuXG4gICAgICBsZXQgc3VtQW5nbGUgPSAwO1xuICAgICAgZm9yIChjb25zdCBzaWQgb2YgYmxvYy5zZWF0SWRzKSB7XG4gICAgICAgIGNvbnN0IHNlYXQgPSB0aGlzLnNpbS5zZWF0c1tzaWRdO1xuICAgICAgICBjb25zdCBmcmFjID0gKHNlYXQuaW5kZXhJblJvdyArIDAuNSkgLyBST1dfQ09VTlRTW3NlYXQucm93XTtcbiAgICAgICAgc3VtQW5nbGUgKz0gTWF0aC5QSSArIGZyYWMgKiBNYXRoLlBJO1xuICAgICAgfVxuICAgICAgY29uc3QgYXZnQW5nbGUgPSBzdW1BbmdsZSAvIGJsb2Muc2VhdElkcy5sZW5ndGg7XG4gICAgICBsYmwuc2V0UG9zaXRpb24oXG4gICAgICAgIHRoaXMuY2VudGVyWCArIE1hdGguY29zKGF2Z0FuZ2xlKSAqIGxhYmVsUmFkaXVzLFxuICAgICAgICB0aGlzLmNlbnRlclkgKyBNYXRoLnNpbihhdmdBbmdsZSkgKiBsYWJlbFJhZGl1c1xuICAgICAgKTtcbiAgICB9XG5cbiAgICB0aGlzLmRyYXdTZWxlY3RlZEJsb2NIaWdobGlnaHQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NoYW1iZXJBcmNoaXRlY3R1cmUoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuY2hhbWJlckdyYXBoaWNzO1xuICAgIGlmICghZykgcmV0dXJuO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIFN1YnRsZSBkYXJrIGJsdWVwcmludCBmbG9vciBwbGF0ZSBiZWhpbmQgdGhlIGhlbWljeWNsZSBmb3IgaGlnaCBjb250cmFzdFxuICAgIGcuZmlsbFN0eWxlKDB4MDkxNDIyLCAwLjcyKTtcbiAgICBnLnNsaWNlKHRoaXMuY2VudGVyWCwgdGhpcy5jZW50ZXJZICsgMTIsIHRoaXMub3V0ZXJSYWRpdXMgKyAxNiwgTWF0aC5QSSwgTWF0aC5QSSAqIDIsIGZhbHNlKTtcbiAgICBnLmZpbGxQYXRoKCk7XG5cbiAgICAvLyBDb25jZW50cmljIGJyYXNzIGRyYWZ0aW5nIGFyY3NcbiAgICBjb25zdCByb3dTdGVwID0gKHRoaXMub3V0ZXJSYWRpdXMgLSB0aGlzLmlubmVyUmFkaXVzKSAvIChST1dfQ09VTlRTLmxlbmd0aCAtIDEpO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgUk9XX0NPVU5UUy5sZW5ndGg7IHIrKykge1xuICAgICAgY29uc3QgcmFkID0gdGhpcy5pbm5lclJhZGl1cyArIHIgKiByb3dTdGVwO1xuICAgICAgZy5saW5lU3R5bGUoMSwgMHhkNGFmMzcsIDAuMjIpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcuYXJjKHRoaXMuY2VudGVyWCwgdGhpcy5jZW50ZXJZLCByYWQsIE1hdGguUEksIE1hdGguUEkgKiAyLCBmYWxzZSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBPdXRlciBhcmNoaXRlY3R1cmFsIHJpbVxuICAgIGcubGluZVN0eWxlKDIsIDB4ZDRhZjM3LCAwLjQ4KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcuYXJjKHRoaXMuY2VudGVyWCwgdGhpcy5jZW50ZXJZLCB0aGlzLm91dGVyUmFkaXVzICsgMTQsIE1hdGguUEksIE1hdGguUEkgKiAyLCBmYWxzZSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBDbG90dXJlIDY3JSB0aHJlc2hvbGQgcmFkaWFsIGd1aWRlIGxpbmUgKGF0IDY3JSBmcm9tIGxlZnQgdG8gcmlnaHQpXG4gICAgY29uc3QgY2xvdHVyZUFuZ2xlID0gTWF0aC5QSSArIDAuNjcgKiBNYXRoLlBJO1xuICAgIGcubGluZVN0eWxlKDEuOCwgMHhmMmQwNmIsIDAuNyk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhcbiAgICAgIHRoaXMuY2VudGVyWCArIE1hdGguY29zKGNsb3R1cmVBbmdsZSkgKiAodGhpcy5pbm5lclJhZGl1cyAtIDEyKSxcbiAgICAgIHRoaXMuY2VudGVyWSArIE1hdGguc2luKGNsb3R1cmVBbmdsZSkgKiAodGhpcy5pbm5lclJhZGl1cyAtIDEyKVxuICAgICk7XG4gICAgZy5saW5lVG8oXG4gICAgICB0aGlzLmNlbnRlclggKyBNYXRoLmNvcyhjbG90dXJlQW5nbGUpICogKHRoaXMub3V0ZXJSYWRpdXMgKyAxOCksXG4gICAgICB0aGlzLmNlbnRlclkgKyBNYXRoLnNpbihjbG90dXJlQW5nbGUpICogKHRoaXMub3V0ZXJSYWRpdXMgKyAxOClcbiAgICApO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gUHJlc2lkaW5nIERhaXMgc2VtaWNpcmNsZSBwbGF0Zm9ybVxuICAgIGcuZmlsbFN0eWxlKDB4MTMyNjNkLCAwLjkyKTtcbiAgICBnLmxpbmVTdHlsZSgxLjUsIDB4ZDRhZjM3LCAwLjY1KTtcbiAgICBnLmZpbGxDaXJjbGUodGhpcy5jZW50ZXJYLCB0aGlzLmNlbnRlclkgLSB0aGlzLmlubmVyUmFkaXVzICogMC4wOCwgdGhpcy5pbm5lclJhZGl1cyAqIDAuMzYpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKHRoaXMuY2VudGVyWCwgdGhpcy5jZW50ZXJZIC0gdGhpcy5pbm5lclJhZGl1cyAqIDAuMDgsIHRoaXMuaW5uZXJSYWRpdXMgKiAwLjM2KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NlbGVjdGVkQmxvY0hpZ2hsaWdodCgpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5oaWdobGlnaHRHcmFwaGljcztcbiAgICBpZiAoIWcpIHJldHVybjtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBibG9jID0gdGhpcy5zaW0uYmxvY3NbdGhpcy5zaW0uc2VsZWN0ZWRCbG9jSWRdO1xuICAgIGlmICghYmxvYyB8fCBibG9jLnNlYXRJZHMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICBsZXQgbWluQW5nbGUgPSBJbmZpbml0eTtcbiAgICBsZXQgbWF4QW5nbGUgPSAtSW5maW5pdHk7XG4gICAgZm9yIChjb25zdCBzaWQgb2YgYmxvYy5zZWF0SWRzKSB7XG4gICAgICBjb25zdCBzZWF0ID0gdGhpcy5zaW0uc2VhdHNbc2lkXTtcbiAgICAgIGNvbnN0IGZyYWMgPSAoc2VhdC5pbmRleEluUm93ICsgMC41KSAvIFJPV19DT1VOVFNbc2VhdC5yb3ddO1xuICAgICAgY29uc3QgYW5nID0gTWF0aC5QSSArIGZyYWMgKiBNYXRoLlBJO1xuICAgICAgaWYgKGFuZyA8IG1pbkFuZ2xlKSBtaW5BbmdsZSA9IGFuZztcbiAgICAgIGlmIChhbmcgPiBtYXhBbmdsZSkgbWF4QW5nbGUgPSBhbmc7XG4gICAgfVxuXG4gICAgY29uc3QgcGFkID0gMC4wMzU7XG4gICAgY29uc3QgYTAgPSBNYXRoLm1heChNYXRoLlBJLCBtaW5BbmdsZSAtIHBhZCk7XG4gICAgY29uc3QgYTEgPSBNYXRoLm1pbihNYXRoLlBJICogMiwgbWF4QW5nbGUgKyBwYWQpO1xuXG4gICAgZy5maWxsU3R5bGUoMHhkNGFmMzcsIDAuMTEpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5hcmModGhpcy5jZW50ZXJYLCB0aGlzLmNlbnRlclksIHRoaXMub3V0ZXJSYWRpdXMgKyAxMCwgYTAsIGExLCBmYWxzZSk7XG4gICAgZy5hcmModGhpcy5jZW50ZXJYLCB0aGlzLmNlbnRlclksIHRoaXMuaW5uZXJSYWRpdXMgLSAxMCwgYTEsIGEwLCB0cnVlKTtcbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuZmlsbFBhdGgoKTtcblxuICAgIGcubGluZVN0eWxlKDIsIDB4ZjJkMDZiLCAwLjg1KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcuYXJjKHRoaXMuY2VudGVyWCwgdGhpcy5jZW50ZXJZLCB0aGlzLm91dGVyUmFkaXVzICsgMTAsIGEwLCBhMSwgZmFsc2UpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gSGlnaGxpZ2h0IGFjdGl2ZSBibG9jIGxhYmVsXG4gICAgY29uc3QgYmxvY0lkczogU2VuYXRlQmxvY0lkW10gPSBbJ25vcnRoZXJuJywgJ25vcnRoZWFzdCcsICdtaWR3ZXN0JywgJ3dlc3Rlcm4nLCAnYm9yZGVyJywgJ2ZpbGlidXN0ZXInXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGJsb2NJZHMpIHtcbiAgICAgIGNvbnN0IGxibCA9IHRoaXMuYmxvY0xhYmVsc1tpZF07XG4gICAgICBpZiAoIWxibCkgY29udGludWU7XG4gICAgICBpZiAoaWQgPT09IHRoaXMuc2ltLnNlbGVjdGVkQmxvY0lkKSB7XG4gICAgICAgIGxibC5zZXRDb2xvcignI2ZmZTM4OCcpO1xuICAgICAgICBsYmwuc2V0U2NhbGUoMS4wOCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsYmwuc2V0Q29sb3IoJyNiOGMyY2MnKTtcbiAgICAgICAgbGJsLnNldFNjYWxlKDAuOTUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0Zyb21TbmFwc2hvdChzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHN2IG9mIHRoaXMuc2VhdFZpc3VhbHMpIHtcbiAgICAgIGNvbnN0IHNlYXQgPSB0aGlzLnNpbS5zZWF0c1tzdi5zZWF0SWRdO1xuICAgICAgY29uc3QgY29sID0gU1RBVFVTX0NPTE9SU1tzZWF0LnN0YXR1c107XG4gICAgICBzdi5jaXJjbGUuc2V0RmlsbFN0eWxlKGNvbCwgMSk7XG4gICAgICBzdi5nbG93LnNldEZpbGxTdHlsZShjb2wsIDAuMjUpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNsb3R1cmVUZXh0ICYmIHRoaXMuY2xvdHVyZVN1YlRleHQpIHtcbiAgICAgIHRoaXMuY2xvdHVyZVRleHQuc2V0VGV4dChgJHtzbmFwLmNvYWxpdGlvblZvdGVzfSAvICR7c25hcC5jbG90dXJlVGFyZ2V0fWApO1xuICAgICAgY29uc3QgcmVhZHkgPSBzbmFwLmNvYWxpdGlvblZvdGVzID49IHNuYXAuY2xvdHVyZVRhcmdldCAmJiBzbmFwLmVuZm9yY2VtZW50ID49IHNuYXAubWluRW5mb3JjZW1lbnQ7XG4gICAgICB0aGlzLmNsb3R1cmVUZXh0LnNldENvbG9yKHJlYWR5ID8gJyMzOGQzOTknIDogJyNmMGU4ZDUnKTtcbiAgICAgIHRoaXMuY2xvdHVyZVN1YlRleHQuc2V0VGV4dChcbiAgICAgICAgcmVhZHkgPyAnQ0xPVFVSRSBSRUFEWSBcdTIwMjIgR0FWRUwnIDogYFJPTEwgQ0FMTCBcdTIwMjIgREFZICR7c25hcC5kYXl9LyR7c25hcC5tYXhEYXlzfWBcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3U2VsZWN0ZWRCbG9jSGlnaGxpZ2h0KCk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVTZWF0c0ZsaXBwZWQoc2VhdElkczogbnVtYmVyW10sIHRvU3RhdHVzOiBTZWF0U3RhdHVzKTogdm9pZCB7XG4gICAgY29uc3QgY29sb3IgPSBTVEFUVVNfQ09MT1JTW3RvU3RhdHVzXTtcbiAgICBzZWF0SWRzLmZvckVhY2goKGlkLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHN2ID0gdGhpcy5zZWF0VmlzdWFsc1tpZF07XG4gICAgICBpZiAoIXN2KSByZXR1cm47XG5cbiAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbChpZHggKiA5MCwgKCkgPT4ge1xuICAgICAgICBpZiAodG9TdGF0dXMgPT09ICdjb2FsaXRpb24nKSB7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd0YWxseScsIHsgdm9sdW1lOiAwLjY1LCByYXRlOiAxICsgaWR4ICogMC4wOCB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAgIC5jaXJjbGUoc3YueCwgc3YueSwgc3YucmFkaXVzLCBjb2xvciwgMClcbiAgICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMi41LCBjb2xvciwgMSlcbiAgICAgICAgICAuc2V0RGVwdGgoOSk7XG5cbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiByaW5nLFxuICAgICAgICAgIHNjYWxlOiAzLjQsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgZHVyYXRpb246IDUyMCxcbiAgICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcmluZy5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogc3YuY2lyY2xlLFxuICAgICAgICAgIHNjYWxlOiAxLjU1LFxuICAgICAgICAgIGR1cmF0aW9uOiAxNDAsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYW5pbWF0ZVByZXNzRmxhc2goZ2FpbjogbnVtYmVyLCBjb3VudGVyZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3ByZXNzJywgeyB2b2x1bWU6IDAuNzIgfSk7XG5cbiAgICBjb25zdCBmbGFzaCA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKHRoaXMuc2NhbGUud2lkdGggKiAwLjUsIHRoaXMuc2NhbGUuaGVpZ2h0ICogMC41LCB0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCwgMHhmZWY4ZTYsIDAuMjQpXG4gICAgICAuc2V0RGVwdGgoMTIpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBmbGFzaCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDM4MCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gZmxhc2guZGVzdHJveSgpLFxuICAgIH0pO1xuXG4gICAgY29uc3QgbXNnID0gY291bnRlcmVkID8gYEFNRU5ETUVOVCBDT1VOVEVSRUQhICske2dhaW59JSBPUElOSU9OYCA6IGBQUklNRS1USU1FIFBSRVNTOiArJHtnYWlufSUgT1BJTklPTmA7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nQmFubmVyKG1zZywgJyMzOGQzOTknKTtcbiAgfVxuXG4gIHByaXZhdGUgYW5pbWF0ZUNyaXNpcyhldjogRmxvb3JFdmVudCk6IHZvaWQge1xuICAgIGlmIChldi50eXBlID09PSAncG9zaXRpdmUnKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3RhbGx5JywgeyB2b2x1bWU6IDAuNzggfSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdCYW5uZXIoYCR7ZXYuaGVhZGxpbmUudG9VcHBlckNhc2UoKX1gLCAnIzM4ZDM5OScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NyaXNpcycsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nQmFubmVyKGBGTE9PUiBBTEVSVDogJHtldi5oZWFkbGluZS50b1VwcGVyQ2FzZSgpfWAsICcjZTU1OTU5Jyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhbmltYXRlR2F2ZWxTdHJpa2UobWFqb3I6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuZ2F2ZWxTcHJpdGUpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnBsYXkobWFqb3IgPyAnZmFuZmFyZScgOiAnZ2F2ZWwnLCB7IHZvbHVtZTogbWFqb3IgPyAwLjg1IDogMC42MiB9KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLmdhdmVsU3ByaXRlLFxuICAgICAgYW5nbGU6IC0xOCxcbiAgICAgIHNjYWxlWDogdGhpcy5nYXZlbFNwcml0ZS5zY2FsZVggKiAxLjE1LFxuICAgICAgc2NhbGVZOiB0aGlzLmdhdmVsU3ByaXRlLnNjYWxlWSAqIDEuMTUsXG4gICAgICBkdXJhdGlvbjogOTAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUodGhpcy5nYXZlbFNwcml0ZS54LCB0aGlzLmdhdmVsU3ByaXRlLnksIDE4LCAweGQ0YWYzNywgMClcbiAgICAgIC5zZXRTdHJva2VTdHlsZShtYWpvciA/IDMuNSA6IDIsIG1ham9yID8gMHgzOGQzOTkgOiAweGYyZDA2YiwgMC45KVxuICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHJpbmcsXG4gICAgICBzY2FsZTogbWFqb3IgPyA4IDogNC4yLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogbWFqb3IgPyA3NTAgOiA0NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaW5nLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ0Jhbm5lcih0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5hY3RpdmVCYW5uZXIpIHtcbiAgICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLmFjdGl2ZUJhbm5lcik7XG4gICAgICB0aGlzLmFjdGl2ZUJhbm5lci5kZXN0cm95KCk7XG4gICAgICB0aGlzLmFjdGl2ZUJhbm5lciA9IHVuZGVmaW5lZDtcbiAgICB9XG5cbiAgICBjb25zdCB0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHRoaXMuY2VudGVyWCwgdGhpcy5jZW50ZXJZIC0gdGhpcy5vdXRlclJhZGl1cyAqIDAuNTUsIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlIE1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg5LCAxOSwgMzEsIDAuOTIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgdGhpcy5hY3RpdmVCYW5uZXIgPSB0O1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHQsXG4gICAgICB5OiB0LnkgLSAzNCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDE0NTAsXG4gICAgICBkZWxheTogNDUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5hY3RpdmVCYW5uZXIgPT09IHQpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2ZUJhbm5lciA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgICAgICB0LmRlc3Ryb3koKTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IExlZ2lzbGF0aXZlU2ltIH0gZnJvbSAnLi4vZ2FtZS9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vZ2FtZS9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IEdhbWVTbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIFVJTWFuYWdlciB7XG4gIHByaXZhdGUgc2ltOiBMZWdpc2xhdGl2ZVNpbTtcbiAgcHJpdmF0ZSBhdWRpbzogR2FtZUF1ZGlvO1xuXG4gIHByaXZhdGUgaHVkTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxheWVyJykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG5cbiAgcHJpdmF0ZSB2YWxEYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWRheScpITtcbiAgcHJpdmF0ZSBiYXJEYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWRheScpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXREYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1kYXknKSE7XG5cbiAgcHJpdmF0ZSB2YWxDbG90dXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1jbG90dXJlJykhO1xuICBwcml2YXRlIGJhckNsb3R1cmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWNsb3R1cmUnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGF0Q2xvdHVyZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWNsb3R1cmUnKSE7XG5cbiAgcHJpdmF0ZSB2YWxFbmZvcmNlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZW5mb3JjZW1lbnQnKSE7XG4gIHByaXZhdGUgYmFyRW5mb3JjZW1lbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWVuZm9yY2VtZW50JykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3RhdEVuZm9yY2VtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtZW5mb3JjZW1lbnQnKSE7XG5cbiAgcHJpdmF0ZSB2YWxBcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYXAnKSE7XG4gIHByaXZhdGUgYXBQaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FwLXBpbGwnKSE7XG5cbiAgcHJpdmF0ZSBtaWxlc3RvbmVCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlsZXN0b25lLWJhcicpITtcbiAgcHJpdmF0ZSB2YWxPcGluaW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1vcGluaW9uJykhO1xuICBwcml2YXRlIG9waW5pb25TdmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3Bpbmlvbi1zdmcnKSE7XG4gIHByaXZhdGUgb3BpbmlvblN0YXR1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcGluaW9uLXN0YXR1cycpITtcbiAgcHJpdmF0ZSB0cmVuZERheUVuZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0cmVuZC1kYXktZW5kJykhO1xuXG4gIHByaXZhdGUgY3Jpc2lzQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtY2FyZCcpITtcbiAgcHJpdmF0ZSBjcmlzaXNUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLXRhZycpITtcbiAgcHJpdmF0ZSBjcmlzaXNCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtYmFkZ2UnKSE7XG4gIHByaXZhdGUgY3Jpc2lzSGVhZGxpbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWhlYWRsaW5lJykhO1xuICBwcml2YXRlIGNyaXNpc0Rlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWRlc2MnKSE7XG4gIHByaXZhdGUgY3Jpc2lzRWZmZWN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NyaXNpcy1lZmZlY3QnKSE7XG5cbiAgcHJpdmF0ZSBsb2dMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvZy1saXN0JykhO1xuXG4gIHByaXZhdGUgYmxvY05hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmxvYy1uYW1lJykhO1xuICBwcml2YXRlIGJsb2NDb3VudHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmxvYy1jb3VudHMnKSE7XG4gIHByaXZhdGUgYmxvY05vdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmxvYy1ub3RlJykhO1xuXG4gIHByaXZhdGUgYWN0V2hpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3Qtd2hpcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHN1YldoaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLXdoaXAnKSE7XG4gIHByaXZhdGUgYWN0QmFyZ2FpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtYmFyZ2FpbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHN1YkJhcmdhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLWJhcmdhaW4nKSE7XG4gIHByaXZhdGUgYWN0UHJlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0LXByZXNzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgc3ViUHJlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLXByZXNzJykhO1xuICBwcml2YXRlIGFjdFJlaW5mb3JjZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtcmVpbmZvcmNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBsZWdZZWEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVnLXllYScpITtcbiAgcHJpdmF0ZSBsZWdVbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVnLXVuZCcpITtcbiAgcHJpdmF0ZSBsZWdGaWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVnLWZpbCcpITtcblxuICBwcml2YXRlIGJ0bkNsb3R1cmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3R1cmUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5OZXh0RGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LWRheScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlcGxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuZEV5ZWJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWV5ZWJyb3cnKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZFN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN1bW1hcnknKSE7XG4gIHByaXZhdGUgZW5kVm90ZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXZvdGVzJykhO1xuICBwcml2YXRlIGVuZERheXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRheXMnKSE7XG4gIHByaXZhdGUgZW5kVGVldGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRlZXRoJykhO1xuICBwcml2YXRlIGVuZE9waW5pb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW9waW5pb24nKSE7XG4gIHByaXZhdGUgZW5kSGlzdG9yeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtaGlzdG9yeScpITtcblxuICBjb25zdHJ1Y3RvcihzaW06IExlZ2lzbGF0aXZlU2ltLCBhdWRpbzogR2FtZUF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuc2ltLm9uKCd1cGRhdGUnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2dhdmVsJywgeyB2b2x1bWU6IDAuNyB9KTtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAvLyBEaXNtaXNzaW5nIGhlbHAgZ3VpZGUgbWlkLWdhbWVcbiAgICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmVwbGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdnYXZlbCcsIHsgdm9sdW1lOiAwLjcgfSk7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snLCB7IHZvbHVtZTogMC41IH0pO1xuICAgICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9IHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnID8gJ1JFVFVSTiBUTyBGTE9PUicgOiAnVEFLRSBUSEUgU0VOQVRFIEZMT09SJztcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1MjcxNSBNdXRlZCcgOiAnXHUyNjZBIFNvdW5kJztcbiAgICB9KTtcblxuICAgIHRoaXMuYWN0V2hpcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLndoaXBCbG9jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmFjdEJhcmdhaW4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2JhcmdhaW4nLCB7IHZvbHVtZTogMC43NSB9KTtcbiAgICAgIHRoaXMuc2ltLmJhY2tyb29tQmFyZ2FpbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hY3RQcmVzcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnByaW1lVGltZVByZXNzKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmFjdFJlaW5mb3JjZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnJlaW5mb3JjZUVuZm9yY2VtZW50KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk5leHREYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlU2Vzc2lvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG90dXJlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uY2FsbENsb3R1cmUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuYnRuU3RhcnQudGV4dENvbnRlbnQgPSAnVEFLRSBUSEUgU0VOQVRFIEZMT09SJztcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRMYXllci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnJlbmRlckVuZE1vZGFsKHNuYXApO1xuICAgICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gTXV0ZSBidXR0b24gc3RhdGVcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdcdTI3MTUgTXV0ZWQnIDogJ1x1MjY2QSBTb3VuZCc7XG5cbiAgICAvLyBUb3AgQ29tbWFuZCBCYXJcbiAgICB0aGlzLnZhbERheS50ZXh0Q29udGVudCA9IGBEYXkgJHtzbmFwLmRheX1gO1xuICAgIHRoaXMuYmFyRGF5LnN0eWxlLndpZHRoID0gYCR7TWF0aC5taW4oMTAwLCAoc25hcC5kYXkgLyBzbmFwLm1heERheXMpICogMTAwKX0lYDtcbiAgICB0aGlzLmJhckRheS5zdHlsZS5iYWNrZ3JvdW5kID0gc25hcC5kYXkgPj0gNDggPyAnI2U1NTk1OScgOiAnI2Q0YWYzNyc7XG4gICAgdGhpcy5zdGF0RGF5LmNsYXNzTGlzdC50b2dnbGUoJ2FsZXJ0Jywgc25hcC5kYXkgPj0gNDgpO1xuXG4gICAgdGhpcy52YWxDbG90dXJlLnRleHRDb250ZW50ID0gYCR7c25hcC5jb2FsaXRpb25Wb3Rlc31gO1xuICAgIHRoaXMuYmFyQ2xvdHVyZS5zdHlsZS53aWR0aCA9IGAke3NuYXAuY29hbGl0aW9uVm90ZXN9JWA7XG4gICAgY29uc3QgY2xvdHVyZVJlYWR5ID0gc25hcC5jb2FsaXRpb25Wb3RlcyA+PSBzbmFwLmNsb3R1cmVUYXJnZXQgJiYgc25hcC5lbmZvcmNlbWVudCA+PSBzbmFwLm1pbkVuZm9yY2VtZW50O1xuICAgIHRoaXMuc3RhdENsb3R1cmUuY2xhc3NMaXN0LnRvZ2dsZSgncmVhZHknLCBjbG90dXJlUmVhZHkpO1xuXG4gICAgdGhpcy52YWxFbmZvcmNlbWVudC50ZXh0Q29udGVudCA9IGAke3NuYXAuZW5mb3JjZW1lbnR9JWA7XG4gICAgdGhpcy5iYXJFbmZvcmNlbWVudC5zdHlsZS53aWR0aCA9IGAke3NuYXAuZW5mb3JjZW1lbnR9JWA7XG4gICAgdGhpcy5iYXJFbmZvcmNlbWVudC5zdHlsZS5iYWNrZ3JvdW5kID1cbiAgICAgIHNuYXAuZW5mb3JjZW1lbnQgPD0gNjYgPyAnI2U1NTk1OScgOiBzbmFwLmVuZm9yY2VtZW50IDw9IDc0ID8gJyNmMmI4NGInIDogJyMzOGQzOTknO1xuICAgIHRoaXMuc3RhdEVuZm9yY2VtZW50LmNsYXNzTGlzdC50b2dnbGUoJ2FsZXJ0Jywgc25hcC5lbmZvcmNlbWVudCA8PSA2Nik7XG5cbiAgICB0aGlzLnZhbEFwLnRleHRDb250ZW50ID0gYCR7c25hcC5hY3Rpb25Qb2ludHN9YDtcbiAgICB0aGlzLmFwUGlsbC50ZXh0Q29udGVudCA9IGAke3NuYXAuYWN0aW9uUG9pbnRzfSBBUGA7XG5cbiAgICAvLyBMZWdlbmRcbiAgICB0aGlzLmxlZ1llYS50ZXh0Q29udGVudCA9IGAke3NuYXAuY29hbGl0aW9uVm90ZXN9YDtcbiAgICB0aGlzLmxlZ1VuZC50ZXh0Q29udGVudCA9IGAke3NuYXAudW5kZWNpZGVkVm90ZXN9YDtcbiAgICB0aGlzLmxlZ0ZpbC50ZXh0Q29udGVudCA9IGAke3NuYXAuZmlsaWJ1c3RlclZvdGVzfWA7XG5cbiAgICAvLyBNaWxlc3RvbmVzXG4gICAgdGhpcy5taWxlc3RvbmVCYXIuaW5uZXJIVE1MID0gc25hcC5taWxlc3RvbmVzXG4gICAgICAubWFwKChtLCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgY2xzID0gbS5kb25lID8gJ2RvbmUnIDogbS5hY3RpdmUgPyAnYWN0aXZlJyA6ICcnO1xuICAgICAgICBjb25zdCBzZXAgPSBpZHggPCBzbmFwLm1pbGVzdG9uZXMubGVuZ3RoIC0gMSA/ICc8c3BhbiBjbGFzcz1cIm1pbGVzdG9uZS1zZXBcIj5cdTI1Qjg8L3NwYW4+JyA6ICcnO1xuICAgICAgICByZXR1cm4gYDxkaXYgY2xhc3M9XCJtaWxlc3RvbmUtc3RlcCAke2Nsc31cIj48c3BhbiBjbGFzcz1cIm1pbGVzdG9uZS1kb3RcIj48L3NwYW4+PHNwYW4+JHttLmxhYmVsfTwvc3Bhbj48L2Rpdj4ke3NlcH1gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIC8vIFB1YmxpYyBPcGluaW9uIFRyZW5kbGluZVxuICAgIHRoaXMudmFsT3Bpbmlvbi50ZXh0Q29udGVudCA9IGAke3NuYXAucHVibGljT3Bpbmlvbn0lYDtcbiAgICB0aGlzLnRyZW5kRGF5RW5kLnRleHRDb250ZW50ID0gYERheSAke3NuYXAuZGF5fWA7XG4gICAgdGhpcy5vcGluaW9uU3RhdHVzLnRleHRDb250ZW50ID1cbiAgICAgIHNuYXAucHVibGljT3BpbmlvbiA+PSA3MFxuICAgICAgICA/ICdIaWdoIFByZXNzdXJlICgrQm9udXMpJ1xuICAgICAgICA6IHNuYXAucHVibGljT3BpbmlvbiA+PSA2MlxuICAgICAgICAgID8gJ1Jpc2luZyBNb21lbnR1bSdcbiAgICAgICAgICA6ICdNb2RlcmF0ZSBQcmVzc3VyZSc7XG4gICAgdGhpcy5yZW5kZXJPcGluaW9uQ2hhcnQoc25hcCk7XG5cbiAgICAvLyBBY3RpdmUgRmxvb3IgRXZlbnQgLyBDcmlzaXNcbiAgICBpZiAoc25hcC5hY3RpdmVFdmVudCkge1xuICAgICAgY29uc3QgZXYgPSBzbmFwLmFjdGl2ZUV2ZW50O1xuICAgICAgdGhpcy5jcmlzaXNDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgY29uc3QgaXNHb29kID0gZXYudHlwZSA9PT0gJ3Bvc2l0aXZlJyB8fCBldi5jb3VudGVyZWQ7XG4gICAgICB0aGlzLmNyaXNpc0NhcmQuY2xhc3NMaXN0LnRvZ2dsZSgncG9zaXRpdmUnLCBpc0dvb2QpO1xuICAgICAgdGhpcy5jcmlzaXNUYWcudGV4dENvbnRlbnQgPSBldi50YWc7XG4gICAgICB0aGlzLmNyaXNpc0JhZGdlLnRleHRDb250ZW50ID0gZXYuY291bnRlcmVkID8gJ0NPVU5URVJFRCcgOiBldi50eXBlID09PSAncG9zaXRpdmUnID8gJ01PTUVOVFVNJyA6ICdVTkNPVU5URVJFRCc7XG4gICAgICB0aGlzLmNyaXNpc0hlYWRsaW5lLnRleHRDb250ZW50ID0gZXYuaGVhZGxpbmU7XG4gICAgICB0aGlzLmNyaXNpc0Rlc2MudGV4dENvbnRlbnQgPSBldi5kZXNjcmlwdGlvbjtcbiAgICAgIHRoaXMuY3Jpc2lzRWZmZWN0LnRleHRDb250ZW50ID0gZXYuY291bnRlcmVkXG4gICAgICAgID8gJ05ldXRyYWxpemVkIHZpYSBQcmltZS1UaW1lIFByZXNzIGJyaWVmaW5nLidcbiAgICAgICAgOiBldi5lZmZlY3RTdW1tYXJ5O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNyaXNpc0NhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gQ29uZ3Jlc3Npb25hbCBSZWNvcmQgTG9nXG4gICAgdGhpcy5sb2dMaXN0LmlubmVySFRNTCA9IHNuYXAubG9nc1xuICAgICAgLnNsaWNlKDAsIDYpXG4gICAgICAubWFwKChsKSA9PiBgPGRpdiBjbGFzcz1cImxvZy1lbnRyeSAke2wudG9uZX1cIj48Yj5EJHtsLmRheX06PC9iPiAke2wudGV4dH08L2Rpdj5gKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgLy8gU2VsZWN0ZWQgQmxvYyBEb3NzaWVyXG4gICAgY29uc3QgYmxvYyA9IHRoaXMuc2ltLmJsb2NzW3NuYXAuc2VsZWN0ZWRCbG9jSWRdO1xuICAgIGNvbnN0IGNvdW50cyA9IHRoaXMuc2ltLmdldEJsb2NDb3VudHMoc25hcC5zZWxlY3RlZEJsb2NJZCk7XG4gICAgdGhpcy5ibG9jTmFtZS50ZXh0Q29udGVudCA9IGJsb2MubmFtZTtcbiAgICB0aGlzLmJsb2NDb3VudHMuaW5uZXJIVE1MID0gYFxuICAgICAgPHNwYW4gY2xhc3M9XCJwaWxsLXllYVwiPiR7Y291bnRzLmNvYWxpdGlvbn0gWWVhPC9zcGFuPlxuICAgICAgPHNwYW4gY2xhc3M9XCJwaWxsLXVuZFwiPiR7Y291bnRzLnVuZGVjaWRlZH0gVW5kZWNpZGVkPC9zcGFuPlxuICAgICAgPHNwYW4gY2xhc3M9XCJwaWxsLWZpbFwiPiR7Y291bnRzLmZpbGlidXN0ZXJ9IEZpbGlidXN0ZXI8L3NwYW4+XG4gICAgYDtcbiAgICB0aGlzLmJsb2NOb3RlLnRleHRDb250ZW50ID0gYmxvYy5kZXNjcmlwdGlvbjtcblxuICAgIC8vIEFjdGlvbiBCdXR0b25zICYgUHJldmlld3NcbiAgICBjb25zdCB3aGlwWWllbGQgPSB0aGlzLnNpbS5nZXRXaGlwWWllbGQoYmxvYy5pZCk7XG4gICAgdGhpcy5hY3RXaGlwLmRpc2FibGVkID0gc25hcC5hY3Rpb25Qb2ludHMgPCAxIHx8IGNvdW50cy51bmRlY2lkZWQgPT09IDA7XG4gICAgdGhpcy5zdWJXaGlwLnRleHRDb250ZW50ID1cbiAgICAgIGNvdW50cy51bmRlY2lkZWQgPT09IDBcbiAgICAgICAgPyBgTm8gdW5kZWNpZGVkIHNlYXRzIGxlZnQgaW4gJHtibG9jLnNob3J0TmFtZX1gXG4gICAgICAgIDogYFBlcnN1YWRlICske01hdGgubWluKHdoaXBZaWVsZCwgY291bnRzLnVuZGVjaWRlZCl9ICR7YmxvYy5zaG9ydE5hbWV9IFllYSAoMCUgRW5mb3JjZW1lbnQgY29zdClgO1xuXG4gICAgY29uc3QgYmFyZ2FpbkNvc3QgPSB0aGlzLnNpbS5nZXRCYXJnYWluRW5mb3JjZW1lbnRDb3N0KGJsb2MuaWQpO1xuICAgIGNvbnN0IGJhcmdhaW5Qb29sID0gY291bnRzLnVuZGVjaWRlZCArIChibG9jLmlkID09PSAnd2VzdGVybicgfHwgYmxvYy5pZCA9PT0gJ2JvcmRlcicgPyBjb3VudHMuZmlsaWJ1c3RlciA6IDApO1xuICAgIGNvbnN0IGJhcmdhaW5ZaWVsZCA9IHNuYXAucHVibGljT3BpbmlvbiA+PSA2OCB8fCBzbmFwLnNlbG1hT2NjdXJyZWQgPyAzIDogMjtcbiAgICB0aGlzLmFjdEJhcmdhaW4uZGlzYWJsZWQgPVxuICAgICAgc25hcC5hY3Rpb25Qb2ludHMgPCAyIHx8IGJsb2MuaWQgPT09ICdmaWxpYnVzdGVyJyB8fCBibG9jLmlkID09PSAnbm9ydGhlcm4nIHx8IGJhcmdhaW5Qb29sID09PSAwO1xuICAgIGNvbnN0IGRhbmdlcldhcm4gPSBzbmFwLmVuZm9yY2VtZW50IC0gYmFyZ2FpbkNvc3QgPCBzbmFwLm1pbkVuZm9yY2VtZW50ID8gJyBcdTI2QTAgR1VUUyBCSUxMIScgOiAnJztcbiAgICB0aGlzLnN1YkJhcmdhaW4udGV4dENvbnRlbnQgPVxuICAgICAgYmxvYy5pZCA9PT0gJ2ZpbGlidXN0ZXInIHx8IGJsb2MuaWQgPT09ICdub3J0aGVybidcbiAgICAgICAgPyBibG9jLmJhcmdhaW5Ob3RlXG4gICAgICAgIDogYCR7YmxvYy5iYXJnYWluVGl0bGV9OiArJHtNYXRoLm1pbihiYXJnYWluWWllbGQsIGJhcmdhaW5Qb29sKX0gWWVhLCAtJHtiYXJnYWluQ29zdH0lIEVuZm9yY2VtZW50JHtkYW5nZXJXYXJufWA7XG5cbiAgICBjb25zdCBoYXNBY3RpdmVUaHJlYXQgPSAhIShzbmFwLmFjdGl2ZUV2ZW50ICYmIHNuYXAuYWN0aXZlRXZlbnQudHlwZSAhPT0gJ3Bvc2l0aXZlJyAmJiAhc25hcC5hY3RpdmVFdmVudC5jb3VudGVyZWQpO1xuICAgIHRoaXMuYWN0UHJlc3MuZGlzYWJsZWQgPSBzbmFwLmFjdGlvblBvaW50cyA8IDE7XG4gICAgdGhpcy5zdWJQcmVzcy50ZXh0Q29udGVudCA9IGhhc0FjdGl2ZVRocmVhdFxuICAgICAgPyBgQ291bnRlcnMgXCIke3NuYXAuYWN0aXZlRXZlbnQhLmhlYWRsaW5lfVwiICYgcmFsbGllcyArMTAlIFB1YmxpYyBPcGluaW9uIWBcbiAgICAgIDogJ1RlbGV2aXNlZCBDYXBpdG9sIGJyaWVmaW5nOiArOCUgUHVibGljIE9waW5pb24gKGJvb3N0cyB3aGlwICYgYmFyZ2FpbiBwb3dlciknO1xuXG4gICAgdGhpcy5hY3RSZWluZm9yY2UuZGlzYWJsZWQgPSBzbmFwLmFjdGlvblBvaW50cyA8IDIgfHwgc25hcC5lbmZvcmNlbWVudCA+PSAxMDA7XG5cbiAgICAvLyBDbG90dXJlIENUQVxuICAgIHRoaXMuYnRuQ2xvdHVyZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhY2xvdHVyZVJlYWR5KTtcbiAgICB0aGlzLmJ0bkNsb3R1cmUudGV4dENvbnRlbnQgPSBgXHUyNjA1IENBTEwgQ0xPVFVSRSBWT1RFICgke3NuYXAuY29hbGl0aW9uVm90ZXN9LzEwMClgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJPcGluaW9uQ2hhcnQoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgcHRzID0gc25hcC5vcGluaW9uSGlzdG9yeTtcbiAgICBjb25zdCBXID0gMjIwO1xuICAgIGNvbnN0IEggPSA2MjtcbiAgICBjb25zdCBwYWRYID0gNjtcbiAgICBjb25zdCBwYWRZID0gNjtcblxuICAgIGNvbnN0IGNvb3JkcyA9IHB0cy5tYXAoKHAsIGkpID0+IHtcbiAgICAgIGNvbnN0IHggPSBwdHMubGVuZ3RoID09PSAxID8gVyAqIDAuNSA6IHBhZFggKyAoaSAvIE1hdGgubWF4KDEsIHB0cy5sZW5ndGggLSAxKSkgKiAoVyAtIHBhZFggKiAyKTtcbiAgICAgIGNvbnN0IG5vcm0gPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAocC52YWx1ZSAtIDIwKSAvIDgwKSk7XG4gICAgICBjb25zdCB5ID0gSCAtIHBhZFkgLSBub3JtICogKEggLSBwYWRZICogMik7XG4gICAgICByZXR1cm4geyB4LCB5IH07XG4gICAgfSk7XG5cbiAgICBjb25zdCBwb2x5bGluZSA9IGNvb3Jkcy5tYXAoKGMpID0+IGAke2MueC50b0ZpeGVkKDEpfSwke2MueS50b0ZpeGVkKDEpfWApLmpvaW4oJyAnKTtcbiAgICBjb25zdCBhcmVhID1cbiAgICAgIGNvb3Jkcy5sZW5ndGggPiAxXG4gICAgICAgID8gYCR7Y29vcmRzWzBdLngudG9GaXhlZCgxKX0sJHtIIC0gcGFkWX0gJHtwb2x5bGluZX0gJHtjb29yZHNbY29vcmRzLmxlbmd0aCAtIDFdLngudG9GaXhlZCgxKX0sJHtIIC0gcGFkWX1gXG4gICAgICAgIDogJyc7XG5cbiAgICBjb25zdCB5NjUgPSBIIC0gcGFkWSAtICgoNjUgLSAyMCkgLyA4MCkgKiAoSCAtIHBhZFkgKiAyKTtcbiAgICBjb25zdCBsYXN0ID0gY29vcmRzW2Nvb3Jkcy5sZW5ndGggLSAxXTtcblxuICAgIHRoaXMub3BpbmlvblN2Zy5pbm5lckhUTUwgPSBgXG4gICAgICA8bGluZSB4MT1cIiR7cGFkWH1cIiB5MT1cIiR7eTY1LnRvRml4ZWQoMSl9XCIgeDI9XCIke1cgLSBwYWRYfVwiIHkyPVwiJHt5NjUudG9GaXhlZCgxKX1cIiBzdHJva2U9XCJyZ2JhKDIxMiwxNzUsNTUsMC4zNSlcIiBzdHJva2UtZGFzaGFycmF5PVwiMyAzXCIgc3Ryb2tlLXdpZHRoPVwiMVwiIC8+XG4gICAgICAke2FyZWEgPyBgPHBvbHlnb24gcG9pbnRzPVwiJHthcmVhfVwiIGZpbGw9XCJyZ2JhKDU2LDIxMSwxNTMsMC4xNilcIiAvPmAgOiAnJ31cbiAgICAgICR7Y29vcmRzLmxlbmd0aCA+IDEgPyBgPHBvbHlsaW5lIHBvaW50cz1cIiR7cG9seWxpbmV9XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMzhkMzk5XCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgLz5gIDogJyd9XG4gICAgICA8Y2lyY2xlIGN4PVwiJHtsYXN0LngudG9GaXhlZCgxKX1cIiBjeT1cIiR7bGFzdC55LnRvRml4ZWQoMSl9XCIgcj1cIjMuNVwiIGZpbGw9XCIjZjJkMDZiXCIgc3Ryb2tlPVwiIzA5MTMxZlwiIHN0cm9rZS13aWR0aD1cIjEuMlwiIC8+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5lbmRWb3Rlcy50ZXh0Q29udGVudCA9IGAke3NuYXAuY29hbGl0aW9uVm90ZXN9LzEwMGA7XG4gICAgdGhpcy5lbmREYXlzLnRleHRDb250ZW50ID0gYERheSAke3NuYXAuZGF5fWA7XG4gICAgdGhpcy5lbmRUZWV0aC50ZXh0Q29udGVudCA9IGAke3NuYXAuZW5mb3JjZW1lbnR9JWA7XG4gICAgdGhpcy5lbmRPcGluaW9uLnRleHRDb250ZW50ID0gYCR7c25hcC5wdWJsaWNPcGluaW9ufSVgO1xuXG4gICAgaWYgKHNuYXAudmljdG9yeSkge1xuICAgICAgdGhpcy5lbmRFeWVicm93LnRleHRDb250ZW50ID0gJ1J1bGUgWFhJSSBDbG90dXJlIEludm9rZWQgXHUyMDIyIEhpc3RvcmljIFZpY3RvcnknO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdGaWxpYnVzdGVyIEJyb2tlbiEnO1xuICAgICAgdGhpcy5lbmRTdW1tYXJ5LnRleHRDb250ZW50ID0gYE9uIERheSAke3NuYXAuZGF5fSwgeW91ciBiaXBhcnRpc2FuIGNvYWxpdGlvbiBhY2hpZXZlZCAke3NuYXAuY29hbGl0aW9uVm90ZXN9IFllYSB2b3RlcyB3aGlsZSBwcmVzZXJ2aW5nICR7c25hcC5lbmZvcmNlbWVudH0lIEVuZm9yY2VtZW50IFN0cmVuZ3RoXHUyMDE0ZW5kaW5nIHRoZSBTZW5hdGUgZmlsaWJ1c3RlciBhbmQgcGFzc2luZyBsYW5kbWFyayBjaXZpbCByaWdodHMgbGF3LmA7XG4gICAgICB0aGlzLmVuZEhpc3RvcnkudGV4dENvbnRlbnQgPVxuICAgICAgICAnSGlzdG9yaWNhbCBNaWxlc3RvbmU6IEJyZWFraW5nIHRoZSAxOTY0IFNlbmF0ZSBmaWxpYnVzdGVyIGVuYWN0ZWQgdGhlIENpdmlsIFJpZ2h0cyBBY3Qgb2YgMTk2NCAob3V0bGF3aW5nIHNlZ3JlZ2F0aW9uIGluIHB1YmxpYyBhY2NvbW1vZGF0aW9ucyBhbmQgZW1wbG95bWVudCksIGZvbGxvd2VkIGJ5IHRoZSBTZWxtYSB0byBNb250Z29tZXJ5IG1hcmNoZXMgYW5kIHRoZSBWb3RpbmcgUmlnaHRzIEFjdCBvZiAxOTY1IGVzdGFibGlzaGluZyBmZWRlcmFsIHZvdGluZy1yaWdodHMgcHJlY2xlYXJhbmNlIHRvIHByb3RlY3QgYmFsbG90IGFjY2Vzcy4nO1xuICAgIH0gZWxzZSBpZiAoc25hcC5sb3NzUmVhc29uID09PSAnZ3V0dGVkJykge1xuICAgICAgdGhpcy5lbmRFeWVicm93LnRleHRDb250ZW50ID0gJ0VuZm9yY2VtZW50IEd1dHRlZCBcdTIwMjIgU3RyYXRlZ2ljIERlZmVhdCc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0JpbGwgSG9sbG93ZWQgT3V0JztcbiAgICAgIHRoaXMuZW5kU3VtbWFyeS50ZXh0Q29udGVudCA9IGBFbmZvcmNlbWVudCBTdHJlbmd0aCBmZWxsIHRvICR7c25hcC5lbmZvcmNlbWVudH0lIChiZWxvdyB0aGUgNjAlIGNvbnN0aXR1dGlvbmFsIGZsb29yKS4gVG9vIG1hbnkgd2Vha2VuaW5nIGNvbmNlc3Npb25zIHN0cmlwcGVkIHB1YmxpYy1hY2NvbW1vZGF0aW9ucyBlbmZvcmNlbWVudCBhbmQgZmVkZXJhbCB2b3RpbmctcmlnaHRzIHByZWNsZWFyYW5jZSBvZiB0aGVpciB0ZWV0aC5gO1xuICAgICAgdGhpcy5lbmRIaXN0b3J5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1N0cmF0ZWd5IFRpcDogQmFsYW5jZSBCYWNrcm9vbSBCYXJnYWlucyB3aXRoIFByaW1lLVRpbWUgUHJlc3MgYXBwZWFyYW5jZXMgKHRvIGNvdW50ZXIgd2Vha2VuaW5nIGFtZW5kbWVudHMgYW5kIGxvd2VyIGNvbmNlc3Npb24gY29zdHMpIGFuZCBKdWRpY2lhcnkgRW5mb3JjZW1lbnQgaGVhcmluZ3MuJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmRFeWVicm93LnRleHRDb250ZW50ID0gJ0RheSA2MCBFeHBpcmVkIFx1MjAyMiBGaWxpYnVzdGVyIFByZXZhaWxlZCc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0Nsb3R1cmUgRmVsbCBTaG9ydCc7XG4gICAgICB0aGlzLmVuZFN1bW1hcnkudGV4dENvbnRlbnQgPSBgVGhlIDYwLWRheSBTZW5hdGUgY2xvY2sgZXhwaXJlZCBhdCAke3NuYXAuY29hbGl0aW9uVm90ZXN9LzY3IHZvdGVzLiBXaXRob3V0IGEgdHdvLXRoaXJkcyBzdXBlcm1ham9yaXR5LCB0aGUgb3Bwb3NpdGlvbiBmaWxpYnVzdGVyIHN1Y2Nlc3NmdWxseSBibG9ja2VkIGEgZmluYWwgZmxvb3Igdm90ZS5gO1xuICAgICAgdGhpcy5lbmRIaXN0b3J5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1N0cmF0ZWd5IFRpcDogUmFsbHkgUHVibGljIE9waW5pb24gYWJvdmUgNjUlIGVhcmx5IHdpdGggUHJpbWUtVGltZSBQcmVzcyBzbyBldmVyeSBXaGlwIGFjdGlvbiBwZXJzdWFkZXMgMiBtb2RlcmF0ZXMgYXQgb25jZSwgdGhlbiBjbG9zZSB0aGUgZmluYWwgZ2FwIHdpdGgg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bEI7QUFBQSxNQUNBLFFBQVE7QUFDTixtQkFBVyxNQUFNLE1BQU0sY0FBYztBQUFBLE1BQ3ZDO0FBQUEsTUFDQSxTQUFTO0FBQ1AsbUJBQVcsTUFBTSxPQUFPLGNBQWM7QUFBQSxNQUN4QztBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksVUFBVTtBQUNkLHdCQUFnQjtBQUFBLE1BQ2xCO0FBQUEsTUFDQSxXQUFXLFFBQXNCO0FBQy9CLFlBQUksV0FBVyxNQUFNO0FBQ3JCLHdCQUFnQjtBQUFBLE1BQ2xCO0FBQUEsTUFDQSxjQUFjLFFBQVE7QUFDcEIsWUFBSSxXQUFXLE9BQVEsS0FBSSxTQUFTO0FBQUEsaUJBQzNCLFdBQVcsVUFBVyxLQUFJLGdCQUFnQjtBQUFBLGlCQUMxQyxXQUFXLFFBQVMsS0FBSSxlQUFlO0FBQUEsaUJBQ3ZDLFdBQVcsWUFBYSxLQUFJLHFCQUFxQjtBQUFBLGlCQUNqRCxXQUFXLE9BQVEsS0FBSSxlQUFlO0FBQUEsaUJBQ3RDLFdBQVcsVUFBVyxLQUFJLFlBQVk7QUFDL0Msd0JBQWdCO0FBQUEsTUFDbEI7QUFBQSxJQUNGO0FBRUEsUUFBSSxHQUFHLFVBQVUsZUFBZTtBQUFBLEVBQ2xDO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUk9XX0NPVU5UUyIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
