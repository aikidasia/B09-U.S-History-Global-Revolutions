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

  // ../tmp/pf-build-phaser-shim-qeKvnl/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-qeKvnl/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/campaignData.ts
  var TOTAL_MILES = 240;
  var WAYPOINTS = [
    {
      id: "sabarmati",
      name: "Sabarmati",
      mile: 0,
      region: "Sabarmati Ashram",
      flavor: "Seventy-eight volunteers step onto the ochre road at dawn."
    },
    {
      id: "aslali",
      name: "Aslali",
      mile: 18,
      region: "Aslali Village",
      flavor: "Villagers sprinkle water to settle road dust and bring hand-woven cloth."
    },
    {
      id: "nadiad",
      name: "Nadiad",
      mile: 52,
      region: "Nadiad Crossroads",
      flavor: "Crowds line the banyan shade; secret charkha circles hum in courtyards."
    },
    {
      id: "anand",
      name: "Anand",
      mile: 86,
      region: "Anand Plains",
      flavor: "Farmers pledge grain donations and pledge to boycott imported mill cloth."
    },
    {
      id: "bharuch",
      name: "Bharuch",
      mile: 138,
      region: "Narmada Crossing",
      flavor: "Crossing the wide Narmada River under watchful colonial patrols."
    },
    {
      id: "navsari",
      name: "Navsari",
      mile: 196,
      region: "Coastal Palms",
      flavor: "Salt air drifts inland as foreign correspondents wire dispatches abroad."
    },
    {
      id: "dandi",
      name: "Dandi Sea",
      mile: 240,
      region: "Dandi Seashore",
      flavor: "Natural sea salt glimmers along the Arabian Sea shore."
    }
  ];
  var ENCOUNTERS = [
    {
      id: "aslali_weavers",
      triggerMile: 26,
      kind: "village",
      title: "Secret Courtyard Looms of Kheda",
      description: "Local weavers invite your organizers into quiet mud-plaster homes after dusk. British cloth inspectors patrol the main bazaar, but families are eager to spin khadi in secret.",
      choices: [
        {
          id: "establish_circle",
          label: "Establish Two Secret Spinning Circles",
          hint: "+2 Spinning Circles, +8% Khadi, -2 Rations",
          effects: { circles: 2, khadi: 8, rations: -2, coalition: 14 },
          outcomeText: "Wooden wheels click quietly behind shuttered windows as khadi production surges."
        },
        {
          id: "gather_grain",
          label: "Accept Village Grain & Rest Overnight",
          hint: "+6 Rations, +8 Morale, +8 Coalition",
          effects: { rations: 6, morale: 8, coalition: 8 },
          outcomeText: "Warm millet flatbreads and fresh well water restore the marching column."
        }
      ]
    },
    {
      id: "nadiad_blockade",
      triggerMile: 64,
      kind: "blockade",
      title: "Police Blockade at Nadiad Road",
      description: "A line of colonial police constables has erected timber barricades across the road, ordering the column to disperse. Tension rises among younger volunteers at the front.",
      choices: [
        {
          id: "sit_in_arrests",
          label: "Enforce Strict Nonviolence & Accept Arrests",
          hint: "+20% Global Press, +6 Discipline, +35 Coalition, -8 Morale",
          effects: { press: 20, discipline: 6, coalition: 35, morale: -8 },
          outcomeText: "Marchers sit peacefully with folded hands as arrests are made. International reporters telegraph the calm resolve worldwide."
        },
        {
          id: "hymns_negotiate",
          label: "Hold Prayer Assembly & Wait Out Cordon",
          hint: "+10% Press, +4 Morale, -3 Rations",
          effects: { press: 10, morale: 4, rations: -3, coalition: 15 },
          outcomeText: "Hours of calm spinning and chorus songs persuade local officers to reopen the road."
        },
        {
          id: "push_cordon",
          label: "Push Through the Barricade",
          hint: "+8 Miles fast, but -24 Discipline & -14% Global Press",
          effects: { miles: 8, discipline: -24, press: -14, morale: -6 },
          outcomeText: "Scuffling breaks out at the barricade. Foreign press criticizes the loss of discipline.",
          isDisciplineBreach: true
        }
      ]
    },
    {
      id: "monsoon_squall",
      triggerMile: 108,
      kind: "monsoon",
      title: "Sudden Unseasonal Monsoon Downpour",
      description: "Heavy dark clouds roll in from the Gulf of Khambhat. Driving rain turns the ochre road to ankle-deep mud and threatens to soak the column\u2019s dry grain sacks.",
      choices: [
        {
          id: "scout_shelter",
          label: "Move Into Scouted Village Barns",
          hint: "Requires Scout Ahead \xB7 +10 Morale, +6% Khadi, Clears Rain",
          requiresScout: true,
          effects: { morale: 10, khadi: 6, clearWeather: true, consumeScout: true },
          outcomeText: "Your advance scout arranged dry roofs in time\u2014volunteers spin cotton while the storm passes."
        },
        {
          id: "shelter_spin",
          label: "Halt & Shelter in Courtyards",
          hint: "-3 Rations, +5 Morale, +5% Khadi, Clears Rain",
          effects: { rations: -3, morale: 5, khadi: 5, clearWeather: true },
          outcomeText: "Families open their verandas. Supplies dip, but spirits remain dry and steady."
        },
        {
          id: "march_rain",
          label: "Press Through the Muddy Downpour",
          hint: "+6 Miles, -14 Morale, -3 Rations",
          effects: { miles: 6, morale: -14, rations: -3 },
          outcomeText: "Soaked sandals and chilled shoulders test everyone\u2019s endurance on the muddy track."
        }
      ]
    },
    {
      id: "bharuch_blockade",
      triggerMile: 154,
      kind: "blockade",
      title: "Bharuch Bridge Salt-Tax Cordon",
      description: "Colonial police seal the southern approach past Bharuch with double barricades. Foreign correspondents with notebooks watch closely from the embankment.",
      choices: [
        {
          id: "satyagraha_wave",
          label: "Advance Calmly in Peaceful Waves",
          hint: "+24% Global Press, +8 Discipline, +55 Coalition, -10 Morale, -2 Rations",
          effects: { press: 24, discipline: 8, coalition: 55, morale: -10, rations: -2 },
          outcomeText: "Not a single hand is raised in anger. Headlines across London, New York, and Bombay hail the movement\u2019s moral power."
        },
        {
          id: "village_detour",
          label: "Spin Khadi by the River & Rally Villages",
          hint: "+1 Spinning Circle, +12% Khadi, +10% Press, -3 Rations",
          effects: { circles: 1, khadi: 12, press: 10, rations: -3, coalition: 24 },
          outcomeText: "While halted, riverside weavers join the boycott and swell the column\u2019s ranks."
        },
        {
          id: "force_bridge",
          label: "Shove Past the Barricade Line",
          hint: "+10 Miles, but -26 Discipline & -18% Global Press",
          effects: { miles: 10, discipline: -26, press: -18, morale: -8 },
          outcomeText: "Angry shouting shatters the calm silence. Discipline and world sympathy suffer sharply.",
          isDisciplineBreach: true
        }
      ]
    },
    {
      id: "navsari_blockade",
      triggerMile: 208,
      kind: "blockade",
      title: "Final Coastal Cordon Near Navsari",
      description: "With the scent of sea salt only thirty miles away, colonial officers make one last attempt to halt the column and seize your khadi banners before Dandi.",
      choices: [
        {
          id: "hold_peaceful_line",
          label: "Hold Unbroken Nonviolent Discipline",
          hint: "+22% Global Press, +8 Discipline, +70 Coalition, -8 Morale",
          effects: { press: 22, discipline: 8, coalition: 70, morale: -8 },
          outcomeText: "Thousands of coastal villagers lock arms peacefully behind your column. The authorities step aside before the watching world."
        },
        {
          id: "share_cloth_press",
          label: "Present Hand-Spun Khadi to Correspondents",
          hint: "+12% Khadi, +14% Press, +4 Morale, -2 Rations",
          effects: { khadi: 12, press: 14, morale: 4, rations: -2, coalition: 30 },
          outcomeText: "Journalists photograph the hand-spun khadi banners as the road to Dandi clears."
        },
        {
          id: "rush_coast",
          label: "Break Ranks & Rush the Road",
          hint: "+12 Miles, but -25 Discipline & -16% Press",
          effects: { miles: 12, discipline: -25, press: -16, morale: -8 },
          outcomeText: "Chaos erupts along the palm road, tarnishing the final approach to the sea.",
          isDisciplineBreach: true
        }
      ]
    }
  ];

  // src/systems/simulation.ts
  var SECONDS_PER_DAY = 9;
  var CampaignSim = class extends eventemitter3_default {
    state;
    triggeredEncounters = /* @__PURE__ */ new Set();
    dayAccumulator = 0;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      return {
        screen,
        day: 1,
        miles: 0,
        targetMiles: TOTAL_MILES,
        pace: "steady",
        weather: "clear",
        weatherTimer: 26,
        morale: 86,
        discipline: 92,
        rations: 14,
        maxRations: 24,
        khadi: 10,
        press: 16,
        coalition: 78,
        spinningCircles: 1,
        maxCircles: 8,
        scoutActive: false,
        scoutCooldown: 0,
        forageCooldown: 0,
        spinPulseCooldown: 0,
        currentWaypointIndex: 0,
        activeEncounter: null,
        blockadeVisible: false,
        defeatReason: "",
        score: 0,
        wheelAngle: 0,
        lastToast: ""
      };
    }
    startNewGame() {
      this.triggeredEncounters.clear();
      this.dayAccumulator = 0;
      this.state = this.createInitialState("playing");
      this.emitToast("Sabarmati Ashram: 78 volunteers begin the 240-mile march to Dandi.");
      this.emit("sfx", "milestone");
      this.emit("change", this.state);
    }
    setPace(pace) {
      if (this.state.screen !== "playing") return;
      if (this.state.pace === pace) return;
      this.state.pace = pace;
      this.emit("sfx", "ui");
      if (pace === "camp") {
        this.emitToast("Setting up overnight camp to restore morale and discipline.");
      } else if (pace === "brisk") {
        this.emitToast("Brisk pace ordered: faster progress, heavier strain on morale.");
      } else {
        this.emitToast("Steady pace resumed along the coastal Gujarat road.");
      }
      this.emit("change", this.state);
    }
    sendScout() {
      if (this.state.screen !== "playing") return;
      if (this.state.scoutActive) {
        this.emitToast("Advance scout is already negotiating safe camps ahead.");
        return;
      }
      if (this.state.scoutCooldown > 0) return;
      if (this.state.rations < 2) {
        this.emitToast("Need at least 2 rations to provision an advance scout.");
        return;
      }
      this.state.rations = Math.max(0, this.state.rations - 2);
      this.state.scoutActive = true;
      this.state.scoutCooldown = 14;
      this.state.morale = this.clamp(this.state.morale + 4, 0, 100);
      this.emit("sfx", "ui");
      this.emitToast("Scout dispatched ahead: safe overnight shelter & storm warning secured.");
      this.emit("change", this.state);
    }
    foodDrive() {
      if (this.state.screen !== "playing") return;
      if (this.state.forageCooldown > 0) return;
      const bonus = this.state.scoutActive ? 7 : 5;
      this.state.rations = Math.min(this.state.maxRations, this.state.rations + bonus);
      this.state.coalition += 6;
      this.state.morale = this.clamp(this.state.morale + 3, 0, 100);
      this.state.forageCooldown = 11;
      this.emit("sfx", "milestone");
      this.emitToast(`Village food drive gathered +${bonus} days of grain and water.`);
      this.emit("change", this.state);
    }
    organizeCircle() {
      if (this.state.screen !== "playing") return;
      if (this.state.spinningCircles >= this.state.maxCircles) {
        this.emitToast("All 8 coastal village spinning networks are already active!");
        return;
      }
      if (this.state.rations < 2) {
        this.emitToast("Need 2 rations to support a new secret village spinning circle.");
        return;
      }
      this.state.rations = Math.max(0, this.state.rations - 2);
      this.state.spinningCircles += 1;
      this.state.khadi = this.clamp(this.state.khadi + 5, 0, 100);
      this.state.press = this.clamp(this.state.press + 3, 0, 100);
      this.state.coalition += 12;
      this.emit("sfx", "wheel");
      this.emit("circleAdded", this.state.spinningCircles);
      this.emitToast(
        `Secret village spinning circle #${this.state.spinningCircles} established! (+Khadi & Press)`
      );
      this.emit("change", this.state);
    }
    spinWheel() {
      if (this.state.screen !== "playing") return;
      if (this.state.spinPulseCooldown > 0) return;
      this.state.spinPulseCooldown = 0.25;
      this.state.khadi = this.clamp(this.state.khadi + 0.85, 0, 100);
      this.state.discipline = this.clamp(this.state.discipline + 0.35, 0, 100);
      this.state.wheelAngle = (this.state.wheelAngle + 52) % 360;
      this.emit("sfx", "wheel");
      this.emit("spinPulse");
      this.emit("change", this.state);
    }
    togglePause() {
      if (this.state.screen === "playing") {
        this.state.screen = "paused";
        this.emit("change", this.state);
      } else if (this.state.screen === "paused") {
        this.state.screen = "playing";
        this.emit("change", this.state);
      }
    }
    pause() {
      if (this.state.screen === "playing") {
        this.state.screen = "paused";
        this.emit("change", this.state);
      }
    }
    resume() {
      if (this.state.screen === "paused") {
        this.state.screen = "playing";
        this.emit("change", this.state);
      }
    }
    resolveChoice(choiceId) {
      if (this.state.screen !== "encounter" || !this.state.activeEncounter) return;
      const encounter = this.state.activeEncounter;
      const choice = encounter.choices.find((c) => c.id === choiceId);
      if (!choice) return;
      if (choice.requiresScout && !this.state.scoutActive) return;
      const fx = choice.effects;
      if (fx.morale) this.state.morale = this.clamp(this.state.morale + fx.morale, 0, 100);
      if (fx.discipline) this.state.discipline = this.clamp(this.state.discipline + fx.discipline, 0, 100);
      if (fx.rations) this.state.rations = this.clamp(this.state.rations + fx.rations, 0, this.state.maxRations);
      if (fx.khadi) this.state.khadi = this.clamp(this.state.khadi + fx.khadi, 0, 100);
      if (fx.press) this.state.press = this.clamp(this.state.press + fx.press, 0, 100);
      if (fx.coalition) this.state.coalition = Math.max(12, Math.round(this.state.coalition + fx.coalition));
      if (fx.circles) {
        this.state.spinningCircles = Math.min(this.state.maxCircles, this.state.spinningCircles + fx.circles);
      }
      if (fx.miles) this.state.miles = Math.min(this.state.targetMiles, this.state.miles + fx.miles);
      if (fx.clearWeather) {
        this.state.weather = "clear";
        this.state.weatherTimer = 28;
      }
      if (fx.consumeScout) {
        this.state.scoutActive = false;
      }
      this.state.activeEncounter = null;
      this.state.blockadeVisible = false;
      this.state.screen = "playing";
      this.emit("sfx", choice.isDisciplineBreach ? "blockade" : "milestone");
      this.emitToast(choice.outcomeText);
      this.checkEndConditions();
      this.recomputeScore();
      this.emit("change", this.state);
    }
    step(dt) {
      if (dt <= 0) return;
      const clampedDt = Math.min(dt, 0.25);
      if (this.state.screen === "title") {
        this.state.wheelAngle = (this.state.wheelAngle + clampedDt * 24) % 360;
        return;
      }
      if (this.state.screen !== "playing") return;
      const s = this.state;
      const dayFraction = clampedDt / SECONDS_PER_DAY;
      this.dayAccumulator += clampedDt;
      if (this.dayAccumulator >= SECONDS_PER_DAY) {
        this.dayAccumulator -= SECONDS_PER_DAY;
        s.day += 1;
      }
      if (s.scoutCooldown > 0) s.scoutCooldown = Math.max(0, s.scoutCooldown - clampedDt);
      if (s.forageCooldown > 0) s.forageCooldown = Math.max(0, s.forageCooldown - clampedDt);
      if (s.spinPulseCooldown > 0) s.spinPulseCooldown = Math.max(0, s.spinPulseCooldown - clampedDt);
      s.weatherTimer -= clampedDt;
      if (s.weatherTimer <= 0) {
        this.cycleWeather();
      }
      const spinSpeed = 28 + s.spinningCircles * 22;
      s.wheelAngle = (s.wheelAngle + clampedDt * spinSpeed) % 360;
      let milesPerDay = 10.5;
      let moralePerDay = -1.6;
      let disciplinePerDay = 0.6;
      let rationsPerDay = 1.05;
      if (s.pace === "brisk") {
        milesPerDay = 15.8;
        moralePerDay = -6.2;
        disciplinePerDay = -1.8;
        rationsPerDay = 1.55;
      } else if (s.pace === "camp") {
        milesPerDay = 0;
        moralePerDay = s.scoutActive ? 13.5 : 9.5;
        disciplinePerDay = 6.5;
        rationsPerDay = s.scoutActive ? 0.65 : 1;
      }
      if (s.weather === "monsoon") {
        milesPerDay *= 0.68;
        if (s.pace !== "camp") {
          moralePerDay -= s.scoutActive ? 1.8 : 4.2;
          rationsPerDay += 0.35;
        }
      } else if (s.weather === "heat") {
        if (s.pace === "brisk") {
          moralePerDay -= 2.5;
        }
        rationsPerDay += 0.2;
      }
      if (s.rations <= 0.05) {
        moralePerDay -= 9.5;
        disciplinePerDay -= 4.2;
      }
      const khadiPerDay = 1.2 + s.spinningCircles * 1.45;
      const pressPerDay = (s.discipline >= 70 ? 0.9 : -0.8) + s.spinningCircles * 0.45 + (s.khadi >= 50 ? 0.6 : 0);
      const coalitionPerDay = (s.morale >= 50 && s.discipline >= 60 ? 3.5 : 0.5) + s.spinningCircles * 1.1;
      s.miles = Math.min(s.targetMiles, s.miles + milesPerDay * dayFraction);
      s.morale = this.clamp(s.morale + moralePerDay * dayFraction, 0, 100);
      s.discipline = this.clamp(s.discipline + disciplinePerDay * dayFraction, 0, 100);
      s.rations = this.clamp(s.rations - rationsPerDay * dayFraction, 0, s.maxRations);
      s.khadi = this.clamp(s.khadi + khadiPerDay * dayFraction, 0, 100);
      s.press = this.clamp(s.press + pressPerDay * dayFraction, 0, 100);
      s.coalition = Math.round(Math.max(20, s.coalition + coalitionPerDay * dayFraction));
      let nextWpIdx = s.currentWaypointIndex;
      for (let i = WAYPOINTS.length - 1; i >= 0; i--) {
        if (s.miles >= WAYPOINTS[i].mile) {
          nextWpIdx = i;
          break;
        }
      }
      if (nextWpIdx > s.currentWaypointIndex) {
        s.currentWaypointIndex = nextWpIdx;
        const wp = WAYPOINTS[nextWpIdx];
        s.coalition += 18;
        s.morale = this.clamp(s.morale + 5, 0, 100);
        if (s.scoutActive && nextWpIdx < WAYPOINTS.length - 1) {
          s.rations = Math.min(s.maxRations, s.rations + 3);
          s.scoutActive = false;
          this.emitToast(`Reached ${wp.region}! Advance scout secured +3 village rations.`);
        } else {
          this.emitToast(`Reached ${wp.region}: ${wp.flavor}`);
        }
        this.emit("sfx", "milestone");
        this.emit("waypoint", wp);
      }
      for (const enc of ENCOUNTERS) {
        if (!this.triggeredEncounters.has(enc.id) && s.miles >= enc.triggerMile) {
          this.triggeredEncounters.add(enc.id);
          this.triggerEncounter(enc);
          break;
        }
      }
      this.checkEndConditions();
      this.recomputeScore();
      this.emit("change", s);
    }
    cycleWeather() {
      const s = this.state;
      const nextMap = {
        clear: s.miles > 40 ? "monsoon" : "heat",
        heat: "clear",
        monsoon: "clear"
      };
      const next = nextMap[s.weather];
      s.weather = next;
      s.weatherTimer = next === "monsoon" ? 16 : 24;
      if (next === "monsoon") {
        this.emitToast("Heavy monsoon rain rolls in from the coast\u2014pace slows and morale drains faster.");
      } else if (next === "heat") {
        this.emitToast("Dry coastal heat rises over Gujarat\u2014watch rations on Brisk pace.");
      } else {
        this.emitToast("Skies clear into warm golden ochre along the road.");
      }
    }
    triggerEncounter(enc) {
      this.state.activeEncounter = enc;
      this.state.screen = "encounter";
      this.state.blockadeVisible = enc.kind === "blockade";
      if (enc.kind === "monsoon") {
        this.state.weather = "monsoon";
        this.state.weatherTimer = 18;
      }
      this.emit("sfx", enc.kind === "blockade" ? "blockade" : "milestone");
      this.emit("encounter", enc);
    }
    checkEndConditions() {
      const s = this.state;
      if (s.screen === "victory" || s.screen === "gameover") return;
      if (s.morale <= 0) {
        s.morale = 0;
        s.screen = "gameover";
        s.defeatReason = "Exhaustion and ration shortages broke the column\u2019s spirit before reaching Dandi. Balance resting camps, scouts, and village grain drives.";
        this.emit("sfx", "blockade");
        this.emit("end", s);
        return;
      }
      if (s.discipline <= 0) {
        s.discipline = 0;
        s.screen = "gameover";
        s.defeatReason = "Nonviolent Satyagraha discipline collapsed at the blockades, costing global moral support and dispersing the march.";
        this.emit("sfx", "blockade");
        this.emit("end", s);
        return;
      }
      if (s.miles >= s.targetMiles) {
        s.miles = s.targetMiles;
        s.screen = "victory";
        this.recomputeScore();
        this.emit("sfx", "victory");
        this.emit("end", s);
      }
    }
    recomputeScore() {
      const s = this.state;
      s.score = Math.round(
        s.miles * 4 + s.press * 8 + s.khadi * 6 + s.discipline * 5 + s.coalition * 1.5
      );
    }
    emitToast(msg) {
      this.state.lastToast = msg;
      this.emit("toast", msg);
    }
    clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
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
  var MarchAudio = class {
    audio;
    unlocked = false;
    loaded = false;
    bgmStarted = false;
    stepTimer = 0;
    wheelTimer = 0;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.52,
        muteStorageKey: "salt_march_loom_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load({
          bgm: "assets/audio/bgm_march.mp3",
          wheel: "assets/audio/sfx_wheel_click.wav",
          footstep: "assets/audio/sfx_footstep.wav",
          ui: "assets/audio/sfx_ui_tap.wav",
          milestone: "assets/audio/sfx_milestone.wav",
          blockade: "assets/audio/sfx_blockade.wav",
          victory: "assets/audio/sfx_victory.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      if (!this.unlocked) {
        this.unlocked = true;
        this.audio.unlock();
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    playSfx(name) {
      if (!this.unlocked) return;
      const rate = name === "wheel" ? 0.94 + Math.random() * 0.14 : 0.97 + Math.random() * 0.06;
      this.audio.playSfx(name, { rate });
    }
    updateAmbient(dt, state) {
      if (!this.unlocked || this.audio.isMuted() || state.screen !== "playing") return;
      if (state.pace !== "camp") {
        const stepInterval = state.pace === "brisk" ? 0.44 : 0.62;
        this.stepTimer += dt;
        if (this.stepTimer >= stepInterval) {
          this.stepTimer -= stepInterval;
          this.audio.playSfx("footstep", { volume: 0.24, rate: 0.92 + Math.random() * 0.18 });
        }
      }
      const wheelInterval = Math.max(0.55, 2.2 - state.spinningCircles * 0.18);
      this.wheelTimer += dt;
      if (this.wheelTimer >= wheelInterval) {
        this.wheelTimer -= wheelInterval;
        this.audio.playSfx("wheel", { volume: 0.16, rate: 0.9 + Math.random() * 0.15 });
      }
    }
    toggleMute() {
      if (!this.unlocked) {
        this.unlockAndStartBgm();
      }
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    sim;
    audio;
    toastTimeout = null;
    ready = false;
    // Cached DOM nodes
    topHud = document.getElementById("top-hud");
    bottomDock = document.getElementById("bottom-dock");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start-game");
    encounterOverlay = document.getElementById("encounter-overlay");
    guideOverlay = document.getElementById("guide-overlay");
    endOverlay = document.getElementById("end-overlay");
    toastBanner = document.getElementById("toast-banner");
    routeStageLabel = document.getElementById("route-stage-label");
    dayMilesLabel = document.getElementById("day-miles-label");
    weatherPill = document.getElementById("weather-pill");
    scoutPill = document.getElementById("scout-pill");
    waypointFill = document.getElementById("waypoint-fill");
    waypointMarker = document.getElementById("waypoint-marker");
    waypointDots = document.getElementById("waypoint-dots");
    valMorale = document.getElementById("val-morale");
    barMorale = document.getElementById("bar-morale");
    cardMorale = document.getElementById("card-morale");
    valDiscipline = document.getElementById("val-discipline");
    barDiscipline = document.getElementById("bar-discipline");
    cardDiscipline = document.getElementById("card-discipline");
    valRations = document.getElementById("val-rations");
    barRations = document.getElementById("bar-rations");
    cardRations = document.getElementById("card-rations");
    valKhadi = document.getElementById("val-khadi");
    barKhadi = document.getElementById("bar-khadi");
    valPress = document.getElementById("val-press");
    barPress = document.getElementById("bar-press");
    btnSteady = document.getElementById("btn-pace-steady");
    btnBrisk = document.getElementById("btn-pace-brisk");
    btnCamp = document.getElementById("btn-pace-camp");
    btnScout = document.getElementById("btn-scout");
    subScout = document.getElementById("sub-scout");
    btnForage = document.getElementById("btn-forage");
    subForage = document.getElementById("sub-forage");
    btnSpinWheel = document.getElementById("btn-spin-wheel");
    charkhaIcon = document.getElementById("charkha-icon");
    btnNewCircle = document.getElementById("btn-new-circle");
    subCircle = document.getElementById("sub-circle");
    loomRateLabel = document.getElementById("loom-rate-label");
    btnMute = document.getElementById("btn-mute");
    btnPause = document.getElementById("btn-pause");
    btnResume = document.getElementById("btn-resume-game");
    btnRestart = document.getElementById("btn-restart-game");
    encTag = document.getElementById("enc-tag");
    encTitle = document.getElementById("enc-title");
    encDesc = document.getElementById("enc-desc");
    encChoices = document.getElementById("enc-choices");
    endTag = document.getElementById("end-tag");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endSummary = document.getElementById("end-summary");
    wpNodes = [];
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.buildWaypoints();
      this.applyTouchCopy();
      this.bindControls();
      this.bindSimEvents();
      this.render(this.sim.state);
    }
    setSceneReady() {
      this.ready = true;
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin the March";
    }
    buildWaypoints() {
      this.waypointDots.innerHTML = "";
      this.wpNodes = [];
      for (const wp of WAYPOINTS) {
        const pct = wp.mile / 240 * 100;
        const node = document.createElement("div");
        node.className = "wp-node";
        node.style.left = `calc(6px + (100% - 12px) * ${pct / 100})`;
        node.innerHTML = `<div class="wp-dot"></div><span class="wp-label">${wp.name}</span>`;
        this.waypointDots.appendChild(node);
        this.wpNodes.push(node);
      }
    }
    applyTouchCopy() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      if (isCoarse) {
        const paceHint = document.getElementById("pace-hint");
        const logHint = document.getElementById("logistics-hint");
        const guideHint = document.getElementById("guide-controls-hint");
        if (paceHint) paceHint.textContent = "Tap pace";
        if (logHint) logHint.textContent = "Tap action";
        if (guideHint) {
          guideHint.innerHTML = "<strong>Controls:</strong> Tap pace buttons, logistics actions, and tap the wooden spinning wheel to accelerate khadi cloth production.";
        }
      }
    }
    bindControls() {
      const startAction = () => {
        if (!this.ready) return;
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
      };
      this.btnStart.addEventListener("click", startAction);
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
      });
      this.btnSteady.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.setPace("steady");
      });
      this.btnBrisk.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.setPace("brisk");
      });
      this.btnCamp.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.setPace("camp");
      });
      this.btnScout.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.sendScout();
      });
      this.btnForage.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.foodDrive();
      });
      this.btnSpinWheel.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.spinWheel();
      });
      this.btnNewCircle.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.organizeCircle();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound";
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.togglePause();
      });
      this.btnResume.addEventListener("click", () => {
        this.sim.resume();
      });
      window.addEventListener("keydown", (e) => {
        if (e.repeat) return;
        const key = e.key.toLowerCase();
        if (this.sim.state.screen === "title" && (key === "enter" || key === " ")) {
          e.preventDefault();
          startAction();
          return;
        }
        if ((this.sim.state.screen === "victory" || this.sim.state.screen === "gameover") && key === "enter") {
          e.preventDefault();
          this.audio.unlockAndStartBgm();
          this.sim.startNewGame();
          return;
        }
        if (key === "m") {
          const muted = this.audio.toggleMute();
          this.btnMute.textContent = muted ? "Muted" : "Sound";
          return;
        }
        if (key === "p" || key === "escape") {
          this.sim.togglePause();
          return;
        }
        if (this.sim.state.screen !== "playing") return;
        this.audio.unlockAndStartBgm();
        if (key === "1") this.sim.setPace("steady");
        else if (key === "2") this.sim.setPace("brisk");
        else if (key === "3") this.sim.setPace("camp");
        else if (key === "4") this.sim.sendScout();
        else if (key === "5") this.sim.foodDrive();
        else if (key === "6") this.sim.organizeCircle();
        else if (key === " ") {
          e.preventDefault();
          this.sim.spinWheel();
        }
      });
    }
    bindSimEvents() {
      this.sim.on("change", (state) => this.render(state));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("encounter", (enc) => this.renderEncounter(enc));
      this.sim.on("sfx", (name) => this.audio.playSfx(name));
      this.sim.on("end", (state) => this.renderEndScreen(state));
    }
    showToast(msg) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.add("show");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.toastBanner.classList.remove("show");
      }, 4200);
    }
    renderEncounter(enc) {
      this.encTag.className = "encounter-tag";
      if (enc.kind === "monsoon") {
        this.encTag.classList.add("monsoon");
        this.encTag.textContent = "Monsoon Disruption";
      } else if (enc.kind === "village") {
        this.encTag.classList.add("village");
        this.encTag.textContent = "Village Khadi Network";
      } else {
        this.encTag.textContent = "Police Blockade \xB7 Satyagraha Test";
      }
      this.encTitle.textContent = enc.title;
      this.encDesc.textContent = enc.description;
      this.encChoices.innerHTML = "";
      for (const choice of enc.choices) {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        const locked = Boolean(choice.requiresScout && !this.sim.state.scoutActive);
        btn.disabled = locked;
        if (locked) btn.style.opacity = "0.5";
        btn.innerHTML = `
        <span class="choice-label">${choice.label}${locked ? " (No Scout Ahead)" : ""}</span>
        <span class="choice-effect">${choice.hint}</span>
      `;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.resolveChoice(choice.id);
        });
        this.encChoices.appendChild(btn);
      }
    }
    renderEndScreen(s) {
      if (s.screen === "victory") {
        this.endTag.className = "encounter-tag village";
        this.endTag.textContent = "Dandi Seashore Reached \xB7 April 1930";
        const strongWin = s.press >= 65 && s.khadi >= 55;
        this.endTitle.textContent = strongWin ? "The Salt Monopoly Is Broken!" : "Dandi Reached Against the Odds";
        this.endDesc.textContent = strongWin ? "Your column wades to the coastal flats and lifts natural sea salt into the morning air. Parallel village khadi looms and unbroken nonviolent discipline have sparked a nationwide awakening and captured the world\u2019s conscience." : "Your organizers reached the Dandi seashore and gathered natural sea salt. Strengthening village spinning circles and holding discipline through police blockades will amplify global support even further.";
      } else {
        this.endTag.className = "encounter-tag";
        this.endTag.textContent = "Campaign Halted";
        this.endTitle.textContent = "The March Could Not Continue";
        this.endDesc.textContent = s.defeatReason;
      }
      this.endSummary.innerHTML = `
      <div class="summary-cell"><div class="summary-label">Distance Covered</div><div class="summary-val">${Math.round(s.miles)} / 240 mi</div></div>
      <div class="summary-cell"><div class="summary-label">Global Press Pressure</div><div class="summary-val">${Math.round(s.press)}%</div></div>
      <div class="summary-cell"><div class="summary-label">Khadi Cloth Boycott</div><div class="summary-val">${Math.round(s.khadi)}% (${s.spinningCircles} Circles)</div></div>
      <div class="summary-cell"><div class="summary-label">Coalition &amp; Discipline</div><div class="summary-val">${s.coalition} \xB7 ${Math.round(s.discipline)}%</div></div>
    `;
    }
    render(s) {
      const showHud = s.screen === "playing" || s.screen === "paused" || s.screen === "encounter";
      this.topHud.classList.toggle("hidden", !showHud);
      this.bottomDock.classList.toggle("hidden", !showHud);
      this.titleOverlay.classList.toggle("hidden", s.screen !== "title");
      this.encounterOverlay.classList.toggle("hidden", s.screen !== "encounter");
      this.guideOverlay.classList.toggle("hidden", s.screen !== "paused");
      this.endOverlay.classList.toggle("hidden", s.screen !== "victory" && s.screen !== "gameover");
      const pct = Math.min(100, Math.max(0, s.miles / s.targetMiles * 100));
      const wp = WAYPOINTS[s.currentWaypointIndex] ?? WAYPOINTS[0];
      this.routeStageLabel.textContent = `${wp.region} \u2192 Dandi Seashore`;
      this.dayMilesLabel.textContent = `Day ${s.day} \xB7 ${Math.floor(s.miles)} / ${s.targetMiles} mi`;
      this.waypointFill.style.width = `calc((100% - 12px) * ${pct / 100})`;
      this.waypointMarker.style.left = `calc(6px + (100% - 12px) * ${pct / 100})`;
      for (let i = 0; i < this.wpNodes.length; i++) {
        this.wpNodes[i].classList.toggle("reached", i <= s.currentWaypointIndex);
      }
      this.weatherPill.className = "weather-pill";
      if (s.weather === "monsoon") {
        this.weatherPill.classList.add("monsoon");
        this.weatherPill.textContent = "Monsoon Rain";
      } else if (s.weather === "heat") {
        this.weatherPill.textContent = "Coastal Heat";
      } else {
        this.weatherPill.textContent = "Clear Sky";
      }
      this.scoutPill.classList.toggle("hidden", !s.scoutActive);
      const moraleInt = Math.round(s.morale);
      const discInt = Math.round(s.discipline);
      const rationsInt = Math.ceil(s.rations);
      const khadiInt = Math.round(s.khadi);
      const pressInt = Math.round(s.press);
      this.valMorale.textContent = `${moraleInt}`;
      this.barMorale.style.width = `${moraleInt}%`;
      this.cardMorale.classList.toggle("danger", moraleInt <= 25);
      this.valDiscipline.textContent = `${discInt}`;
      this.barDiscipline.style.width = `${discInt}%`;
      this.cardDiscipline.classList.toggle("danger", discInt <= 25);
      this.valRations.textContent = `${rationsInt} d`;
      this.barRations.style.width = `${Math.min(100, s.rations / s.maxRations * 100)}%`;
      this.cardRations.classList.toggle("danger", s.rations <= 3);
      this.valKhadi.textContent = `${khadiInt}%`;
      this.barKhadi.style.width = `${khadiInt}%`;
      this.valPress.textContent = `${pressInt}% \xB7 ${s.coalition}`;
      this.barPress.style.width = `${pressInt}%`;
      this.btnSteady.classList.toggle("active", s.pace === "steady");
      this.btnBrisk.classList.toggle("active", s.pace === "brisk");
      this.btnCamp.classList.toggle("active", s.pace === "camp");
      this.btnScout.disabled = s.scoutActive || s.scoutCooldown > 0 || s.rations < 2;
      this.subScout.textContent = s.scoutActive ? "Safe Camp Ready" : s.scoutCooldown > 0 ? `Ready in ${Math.ceil(s.scoutCooldown)}s` : "Safe Camp (-2 R)";
      this.btnForage.disabled = s.forageCooldown > 0;
      this.subForage.textContent = s.forageCooldown > 0 ? `Ready in ${Math.ceil(s.forageCooldown)}s` : "+Village Grain";
      const dailyRate = Math.round((1.2 + s.spinningCircles * 1.45) * 10) / 10;
      this.loomRateLabel.textContent = `${s.spinningCircles} Circle${s.spinningCircles === 1 ? "" : "s"} \xB7 +${dailyRate}%/d`;
      this.charkhaIcon.style.transform = `rotate(${s.wheelAngle}deg)`;
      this.btnNewCircle.disabled = s.spinningCircles >= s.maxCircles || s.rations < 2;
      this.subCircle.textContent = s.spinningCircles >= s.maxCircles ? "Network Complete (Max 8)" : "Secret Home Loom (-2 R)";
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Sound";
    }
  };

  // src/scenes/MarchScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MarchScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    onReadyCallback;
    skyFar;
    dandiSea;
    villagesMid;
    roadGround;
    organizer;
    organizerState = "walk";
    companions = [];
    blockadeGroup;
    barricadeSprite;
    constableA;
    constableB;
    weatherOverlay;
    rainGraphics;
    campGlow;
    dustGraphics;
    khadiBadges = [];
    rainDrops = [];
    dustParticles = [];
    dustTimer = 0;
    worldScroll = 0;
    animMetas = {};
    resizeHandler;
    constructor() {
      super({ key: "MarchScene" });
    }
    bindSystems(sim, audio, onReady) {
      this.sim = sim;
      this.audio = audio;
      this.onReadyCallback = onReady;
    }
    preload() {
      const startBtn = document.getElementById("btn-start-game");
      this.load.on("progress", (val) => {
        if (startBtn && startBtn.disabled) {
          startBtn.textContent = `Preparing the Road\u2026 ${Math.round(val * 100)}%`;
        }
      });
      this.load.image("gujarat_sky_far", "assets/backgrounds/gujarat_sky_far.png");
      this.load.image("gujarat_villages_mid", "assets/backgrounds/gujarat_villages_mid.png");
      this.load.image("gujarat_road_ground", "assets/backgrounds/gujarat_road_ground.png");
      this.load.image("dandi_seashore_bg", "assets/backgrounds/dandi_seashore_bg.png");
      this.load.image("charkha_wheel", "assets/sprites/charkha_wheel.png");
      this.load.image("barricade", "assets/sprites/barricade.png");
      this.load.pack("organizer_walk_pack", "assets/organizer_walk/pack.json");
      this.load.pack("organizer_idle_pack", "assets/organizer_idle/pack.json");
      this.load.pack("marcher_walk_pack", "assets/marcher_walk/pack.json");
      this.load.pack("marcher_idle_pack", "assets/marcher_idle/pack.json");
      this.load.pack("woman_walk_pack", "assets/woman_walk/pack.json");
      this.load.pack("constable_idle_pack", "assets/constable_idle/pack.json");
    }
    create() {
      this.readAnimMetadata();
      const w = this.scale.width;
      const h = this.scale.height;
      this.skyFar = this.add.tileSprite(0, 0, w, h, "gujarat_sky_far").setOrigin(0, 0).setDepth(0);
      this.dandiSea = this.add.tileSprite(0, 0, w, h, "dandi_seashore_bg").setOrigin(0, 0).setDepth(1).setAlpha(0);
      this.villagesMid = this.add.tileSprite(0, 0, w, h, "gujarat_villages_mid").setOrigin(0, 0).setDepth(2);
      this.roadGround = this.add.tileSprite(0, 0, w, h, "gujarat_road_ground").setOrigin(0, 0).setDepth(3);
      this.khadiBadges = [];
      for (let i = 0; i < 4; i++) {
        const badge = this.add.image(0, 0, "charkha_wheel").setDepth(4).setAlpha(0);
        this.khadiBadges.push(badge);
      }
      this.campGlow = this.add.circle(w * 0.44, h * 0.72, 90, 15900993, 0).setDepth(4);
      this.dustGraphics = this.add.graphics().setDepth(5);
      this.companions = [];
      const companionSpecs = [
        { kind: "woman", dx: -82, dy: -6, minCoalition: 0 },
        { kind: "marcher", dx: -148, dy: 4, minCoalition: 0 },
        { kind: "woman", dx: -218, dy: -8, minCoalition: 110 },
        { kind: "marcher", dx: -282, dy: 6, minCoalition: 155 },
        { kind: "woman", dx: -348, dy: -4, minCoalition: 210 },
        { kind: "marcher", dx: -412, dy: 5, minCoalition: 270 }
      ];
      for (const spec of companionSpecs) {
        const initAnim = spec.kind === "woman" ? "woman_walk" : "marcher_walk";
        const spr = this.add.sprite(0, 0, `${initAnim}__f000`).setDepth(6 + (spec.dy > 0 ? 1 : 0));
        this.applyAnim(spr, initAnim);
        this.companions.push({
          sprite: spr,
          kind: spec.kind,
          offsetX: spec.dx,
          offsetY: spec.dy,
          minCoalition: spec.minCoalition,
          currentState: "walk"
        });
      }
      this.organizer = this.add.sprite(0, 0, "organizer_walk__f000").setDepth(8);
      this.organizerState = "walk";
      this.applyAnim(this.organizer, "organizer_walk");
      this.blockadeGroup = this.add.container(w + 220, 0).setDepth(9);
      this.barricadeSprite = this.add.image(-32, 0, "barricade").setOrigin(0.5, 0.92).setScale(0.54);
      this.constableA = this.add.sprite(36, 4, "constable_idle__f000");
      this.applyAnim(this.constableA, "constable_idle");
      this.constableB = this.add.sprite(96, -8, "constable_idle__f000");
      this.applyAnim(this.constableB, "constable_idle");
      this.blockadeGroup.add([this.barricadeSprite, this.constableB, this.constableA]);
      this.weatherOverlay = this.add.rectangle(0, 0, w, h, 1913162, 0).setOrigin(0, 0).setDepth(12);
      this.rainGraphics = this.add.graphics().setDepth(13);
      this.initRainDrops(w, h);
      this.input.on("pointerdown", () => {
        if (this.sim.state.screen === "playing") {
          this.audio.unlockAndStartBgm();
          this.sim.spinWheel();
        }
      });
      this.sim.on("spinPulse", this.onSpinPulse, this);
      this.handleResize(this.scale.gameSize);
      this.resizeHandler = (gameSize) => this.handleResize(gameSize);
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        this.sim.off("spinPulse", this.onSpinPulse, this);
      });
      if (this.onReadyCallback) {
        this.onReadyCallback();
      }
    }
    readAnimMetadata() {
      const keys = [
        "organizer_walk",
        "organizer_idle",
        "marcher_walk",
        "marcher_idle",
        "woman_walk",
        "constable_idle"
      ];
      for (const k of keys) {
        const json = this.cache.json.get(`${k}__anims`);
        this.animMetas[k] = {
          origin: json?.origin ?? [0.5, 0.96],
          cycleSeconds: json?.cycleSeconds ?? 0.95,
          strideHeights: json?.strideHeights ?? 0.9
        };
      }
    }
    applyAnim(sprite, key) {
      const meta = this.animMetas[key] ?? { origin: [0.5, 0.96], cycleSeconds: 0.95, strideHeights: 0.9 };
      sprite.setOrigin(meta.origin[0], meta.origin[1]);
      if (this.anims.exists(key)) {
        sprite.play(key, true);
      }
    }
    initRainDrops(w, h) {
      this.rainDrops = [];
      for (let i = 0; i < 95; i++) {
        this.rainDrops.push({
          x: Math.random() * (w + 160),
          y: Math.random() * h,
          len: 14 + Math.random() * 14,
          speed: 440 + Math.random() * 240
        });
      }
    }
    onSpinPulse() {
      if (!this.organizer) return;
      const pulse = this.add.image(this.organizer.x + 12, this.organizer.y - 125 * this.organizer.scaleY, "charkha_wheel").setDepth(14).setScale(0.18).setAlpha(0.95);
      this.tweens.add({
        targets: pulse,
        y: pulse.y - 42,
        angle: 140,
        alpha: 0,
        duration: 620,
        ease: "Cubic.Out",
        onComplete: () => pulse.destroy()
      });
    }
    handleResize(gameSize) {
      const w = Math.max(320, gameSize.width);
      const h = Math.max(240, gameSize.height);
      const bgScale = h / 1024;
      const tileW = Math.ceil(w / bgScale) + 2;
      this.skyFar.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);
      this.dandiSea.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);
      this.villagesMid.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);
      this.roadGround.setPosition(0, 0).setSize(tileW, 1024).setScale(bgScale);
      this.weatherOverlay.setPosition(0, 0).setSize(w, h);
      const isShort = h < 440;
      const roadY = isShort ? h * 0.77 : h * 0.815;
      const charScale = import_phaser.default.Math.Clamp(h / 760, 0.56, 1.05);
      const orgX = w * 0.56;
      this.organizer.setPosition(orgX, roadY).setScale(charScale);
      for (const c of this.companions) {
        c.sprite.setPosition(orgX + c.offsetX * charScale, roadY + c.offsetY * charScale).setScale(charScale * 0.96);
      }
      this.blockadeGroup.setScale(charScale);
      this.blockadeGroup.y = roadY;
      this.campGlow.setPosition(orgX - 55 * charScale, roadY - 26 * charScale);
      this.initRainDrops(w, h);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      const s = this.sim.state;
      this.sim.step(dt);
      this.audio.updateAmbient(dt, s);
      let scrollSpeed = 0;
      if (s.screen === "title") {
        scrollSpeed = 48;
      } else if (s.screen === "playing") {
        if (s.pace === "steady") scrollSpeed = 76;
        else if (s.pace === "brisk") scrollSpeed = 122;
        else scrollSpeed = 0;
        if (s.weather === "monsoon") scrollSpeed *= 0.72;
      }
      const isWalking = scrollSpeed > 1;
      this.worldScroll += scrollSpeed * dt;
      const bgScale = this.scale.height / 1024;
      const invScale = 1 / Math.max(0.2, bgScale);
      this.skyFar.tilePositionX = this.worldScroll * 0.12 * invScale;
      this.dandiSea.tilePositionX = this.worldScroll * 0.16 * invScale;
      this.villagesMid.tilePositionX = this.worldScroll * 0.45 * invScale;
      this.roadGround.tilePositionX = this.worldScroll * 1 * invScale;
      const dandiAlpha = import_phaser.default.Math.Clamp((s.miles - 212) / 26, 0, 1);
      this.dandiSea.setAlpha(dandiAlpha);
      this.villagesMid.setAlpha(1 - dandiAlpha * 0.85);
      this.roadGround.setAlpha(1 - dandiAlpha * 0.45);
      const targetOrgState = isWalking ? "walk" : "idle";
      if (this.organizerState !== targetOrgState) {
        this.organizerState = targetOrgState;
        this.applyAnim(this.organizer, targetOrgState === "walk" ? "organizer_walk" : "organizer_idle");
      }
      if (targetOrgState === "walk") {
        const meta = this.animMetas["organizer_walk"];
        const onScreenH = 200 * this.organizer.scaleY;
        const rate = scrollSpeed * meta.cycleSeconds / (meta.strideHeights * Math.max(80, onScreenH));
        this.organizer.anims.timeScale = import_phaser.default.Math.Clamp(rate * 1.45, 0.75, 1.8);
      } else {
        this.organizer.anims.timeScale = 1;
      }
      for (const c of this.companions) {
        const visible = s.screen === "title" ? c.minCoalition === 0 : s.coalition >= c.minCoalition;
        c.sprite.setVisible(visible);
        if (!visible) continue;
        const desired = isWalking ? "walk" : "idle";
        if (c.currentState !== desired) {
          c.currentState = desired;
          if (c.kind === "marcher") {
            this.applyAnim(c.sprite, desired === "walk" ? "marcher_walk" : "marcher_idle");
          } else {
            if (desired === "walk") {
              this.applyAnim(c.sprite, "woman_walk");
            } else {
              c.sprite.anims.pause(c.sprite.anims.currentAnim?.frames[0]);
            }
          }
        }
        if (desired === "walk") {
          c.sprite.anims.timeScale = this.organizer.anims.timeScale * 0.96;
        } else {
          c.sprite.anims.timeScale = 1;
        }
      }
      const w = this.scale.width;
      const h = this.scale.height;
      const activeBadges = Math.min(this.khadiBadges.length, Math.max(0, s.spinningCircles - 1));
      for (let i = 0; i < this.khadiBadges.length; i++) {
        const b = this.khadiBadges[i];
        if (i < activeBadges && s.screen !== "title" && dandiAlpha < 0.7) {
          const span = w + 260;
          const bx = w + 120 - (this.worldScroll * 0.45 + i * (span / activeBadges)) % span;
          b.setPosition(bx, h * 0.56 + Math.sin(this.worldScroll * 0.02 + i) * 4);
          b.setScale(0.16 * (h / 720));
          b.setAngle(s.wheelAngle * 1.2);
          b.setAlpha(0.86 * (1 - dandiAlpha));
        } else {
          b.setAlpha(0);
        }
      }
      const targetBlockX = s.blockadeVisible ? this.organizer.x + 150 * this.organizer.scaleX : w + 260;
      this.blockadeGroup.x = import_phaser.default.Math.Linear(this.blockadeGroup.x, targetBlockX, Math.min(1, dt * 7));
      let targetTintColor = 1913162;
      let targetTintAlpha = 0;
      if (s.weather === "monsoon") {
        targetTintColor = 1583940;
        targetTintAlpha = 0.28;
      } else if (s.pace === "camp" && s.screen === "playing") {
        targetTintColor = 3875344;
        targetTintAlpha = 0.22;
      } else if (s.weather === "heat") {
        targetTintColor = 14256683;
        targetTintAlpha = 0.09;
      }
      this.weatherOverlay.setFillStyle(targetTintColor, import_phaser.default.Math.Linear(this.weatherOverlay.fillAlpha, targetTintAlpha, dt * 3));
      const campAlpha = s.pace === "camp" && s.screen === "playing" ? 0.22 + Math.sin(this.time.now * 8e-3) * 0.05 : 0;
      this.campGlow.setAlpha(campAlpha);
      this.rainGraphics.clear();
      if (s.weather === "monsoon") {
        this.rainGraphics.lineStyle(1.6, 14412021, 0.52);
        for (const drop of this.rainDrops) {
          drop.x -= drop.speed * 0.26 * dt;
          drop.y += drop.speed * dt;
          if (drop.y > h + 20) {
            drop.y = -20;
            drop.x = Math.random() * (w + 180);
          }
          this.rainGraphics.beginPath();
          this.rainGraphics.moveTo(drop.x, drop.y);
          this.rainGraphics.lineTo(drop.x - drop.len * 0.26, drop.y + drop.len);
          this.rainGraphics.strokePath();
        }
      }
      this.dustGraphics.clear();
      if (isWalking && s.weather !== "monsoon") {
        this.dustTimer += dt;
        if (this.dustTimer >= 0.16) {
          this.dustTimer = 0;
          this.dustParticles.push({
            x: this.organizer.x - 16 * this.organizer.scaleX,
            y: this.organizer.y - 4,
            vx: -scrollSpeed * 0.55 - Math.random() * 18,
            vy: -12 - Math.random() * 14,
            life: 0,
            maxLife: 0.55 + Math.random() * 0.25
          });
        }
      }
      for (let i = this.dustParticles.length - 1; i >= 0; i--) {
        const p = this.dustParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.dustParticles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const t = p.life / p.maxLife;
        this.dustGraphics.fillStyle(14267266, (1 - t) * 0.42);
        this.dustGraphics.fillCircle(p.x, p.y, 4 + t * 8);
      }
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
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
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
  async function bootstrap() {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    const sim = new CampaignSim();
    const audio = new MarchAudio();
    void audio.preload();
    const hud = new HudController(sim, audio);
    const marchScene = new MarchScene();
    marchScene.bindSystems(sim, audio, () => {
      hud.setSceneReady();
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#d8a256",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: (bootedGame) => {
          enableTileSpriteHardwareRepeat(bootedGame);
          const canvas = bootedGame.canvas;
          if (canvas) {
            canvas.addEventListener("webglcontextlost", (ev) => {
              ev.preventDefault();
            });
          }
        }
      },
      scene: [marchScene]
    });
    window.game = {
      get state() {
        const s = sim.state;
        return {
          screen: s.screen === "victory" ? "gameover" : s.screen,
          score: s.score,
          lives: Math.max(0, Math.ceil(s.morale / 25)),
          player: {
            x: Math.round(s.miles),
            y: 0,
            miles: Math.round(s.miles * 10) / 10
          },
          day: s.day,
          morale: Math.round(s.morale),
          discipline: Math.round(s.discipline),
          rations: Math.round(s.rations * 10) / 10,
          khadi: Math.round(s.khadi),
          press: Math.round(s.press),
          coalition: s.coalition,
          spinningCircles: s.spinningCircles,
          pace: s.pace,
          weather: s.weather
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds * 20));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.render(sim.state);
      },
      pause() {
        sim.pause();
      },
      resume() {
        sim.resume();
      },
      startNewGame() {
        sim.startNewGame();
      }
    };
    window.__phaserGame = game;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXFlS3ZubC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2NhbXBhaWduRGF0YS50cyIsICIuLi9zcmMvc3lzdGVtcy9zaW11bGF0aW9uLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvc3lzdGVtcy9hdWRpby50cyIsICIuLi9zcmMvdWkvaHVkLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFyY2hTY2VuZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQ2FtcGFpZ25TaW0gfSBmcm9tICcuL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBNYXJjaEF1ZGlvIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL2h1ZCc7XG5pbXBvcnQgeyBNYXJjaFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFyY2hTY2VuZSc7XG5cbi8vIFBoYXNlciA0IFRpbGVTcHJpdGUgaGFyZHdhcmUtcmVwZWF0IFVWIHBhdGNoIChwcmV2ZW50cyAxcHggbWlwbWFwIHNlYW1zKVxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKGs6IHN0cmluZykgPT4gYW55IH0gfSk/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzPy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IENhbXBhaWduU2ltKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IE1hcmNoQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbyk7XG4gIGNvbnN0IG1hcmNoU2NlbmUgPSBuZXcgTWFyY2hTY2VuZSgpO1xuICBtYXJjaFNjZW5lLmJpbmRTeXN0ZW1zKHNpbSwgYXVkaW8sICgpID0+IHtcbiAgICBodWQuc2V0U2NlbmVSZWFkeSgpO1xuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNkOGEyNTYnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGJvb3RlZEdhbWU6IFBoYXNlci5HYW1lKSA9PiB7XG4gICAgICAgIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChib290ZWRHYW1lKTtcbiAgICAgICAgY29uc3QgY2FudmFzID0gYm9vdGVkR2FtZS5jYW52YXM7XG4gICAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChldikgPT4ge1xuICAgICAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFyY2hTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIERldGVybWluaXN0aWMgZGVidWcgJiBwbGF5dGVzdCBoYW5kbGVcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IHNpbS5zdGF0ZTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4gPT09ICd2aWN0b3J5JyA/ICdnYW1lb3ZlcicgOiBzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHMuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwocy5tb3JhbGUgLyAyNSkpLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICB4OiBNYXRoLnJvdW5kKHMubWlsZXMpLFxuICAgICAgICAgIHk6IDAsXG4gICAgICAgICAgbWlsZXM6IE1hdGgucm91bmQocy5taWxlcyAqIDEwKSAvIDEwLFxuICAgICAgICB9LFxuICAgICAgICBkYXk6IHMuZGF5LFxuICAgICAgICBtb3JhbGU6IE1hdGgucm91bmQocy5tb3JhbGUpLFxuICAgICAgICBkaXNjaXBsaW5lOiBNYXRoLnJvdW5kKHMuZGlzY2lwbGluZSksXG4gICAgICAgIHJhdGlvbnM6IE1hdGgucm91bmQocy5yYXRpb25zICogMTApIC8gMTAsXG4gICAgICAgIGtoYWRpOiBNYXRoLnJvdW5kKHMua2hhZGkpLFxuICAgICAgICBwcmVzczogTWF0aC5yb3VuZChzLnByZXNzKSxcbiAgICAgICAgY29hbGl0aW9uOiBzLmNvYWxpdGlvbixcbiAgICAgICAgc3Bpbm5pbmdDaXJjbGVzOiBzLnNwaW5uaW5nQ2lyY2xlcyxcbiAgICAgICAgcGFjZTogcy5wYWNlLFxuICAgICAgICB3ZWF0aGVyOiBzLndlYXRoZXIsXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAqIDIwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICBodWQucmVuZGVyKHNpbS5zdGF0ZSk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZSgpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnJlc3VtZSgpO1xuICAgIH0sXG4gICAgc3RhcnROZXdHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0sXG4gIH07XG5cbiAgLy8gRXhwb3NlIGdhbWUgaW5zdGFuY2UgZm9yIGNsZWFuIGluc3BlY3Rpb24gaWYgbmVlZGVkXG4gICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IF9fcGhhc2VyR2FtZT86IFBoYXNlci5HYW1lIH0pLl9fcGhhc2VyR2FtZSA9IGdhbWU7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHR5cGUgeyBFbmNvdW50ZXJFdmVudCwgV2F5cG9pbnQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBUT1RBTF9NSUxFUyA9IDI0MDtcblxuZXhwb3J0IGNvbnN0IFdBWVBPSU5UUzogV2F5cG9pbnRbXSA9IFtcbiAge1xuICAgIGlkOiAnc2FiYXJtYXRpJyxcbiAgICBuYW1lOiAnU2FiYXJtYXRpJyxcbiAgICBtaWxlOiAwLFxuICAgIHJlZ2lvbjogJ1NhYmFybWF0aSBBc2hyYW0nLFxuICAgIGZsYXZvcjogJ1NldmVudHktZWlnaHQgdm9sdW50ZWVycyBzdGVwIG9udG8gdGhlIG9jaHJlIHJvYWQgYXQgZGF3bi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhc2xhbGknLFxuICAgIG5hbWU6ICdBc2xhbGknLFxuICAgIG1pbGU6IDE4LFxuICAgIHJlZ2lvbjogJ0FzbGFsaSBWaWxsYWdlJyxcbiAgICBmbGF2b3I6ICdWaWxsYWdlcnMgc3ByaW5rbGUgd2F0ZXIgdG8gc2V0dGxlIHJvYWQgZHVzdCBhbmQgYnJpbmcgaGFuZC13b3ZlbiBjbG90aC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICduYWRpYWQnLFxuICAgIG5hbWU6ICdOYWRpYWQnLFxuICAgIG1pbGU6IDUyLFxuICAgIHJlZ2lvbjogJ05hZGlhZCBDcm9zc3JvYWRzJyxcbiAgICBmbGF2b3I6ICdDcm93ZHMgbGluZSB0aGUgYmFueWFuIHNoYWRlOyBzZWNyZXQgY2hhcmtoYSBjaXJjbGVzIGh1bSBpbiBjb3VydHlhcmRzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FuYW5kJyxcbiAgICBuYW1lOiAnQW5hbmQnLFxuICAgIG1pbGU6IDg2LFxuICAgIHJlZ2lvbjogJ0FuYW5kIFBsYWlucycsXG4gICAgZmxhdm9yOiAnRmFybWVycyBwbGVkZ2UgZ3JhaW4gZG9uYXRpb25zIGFuZCBwbGVkZ2UgdG8gYm95Y290dCBpbXBvcnRlZCBtaWxsIGNsb3RoLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JoYXJ1Y2gnLFxuICAgIG5hbWU6ICdCaGFydWNoJyxcbiAgICBtaWxlOiAxMzgsXG4gICAgcmVnaW9uOiAnTmFybWFkYSBDcm9zc2luZycsXG4gICAgZmxhdm9yOiAnQ3Jvc3NpbmcgdGhlIHdpZGUgTmFybWFkYSBSaXZlciB1bmRlciB3YXRjaGZ1bCBjb2xvbmlhbCBwYXRyb2xzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25hdnNhcmknLFxuICAgIG5hbWU6ICdOYXZzYXJpJyxcbiAgICBtaWxlOiAxOTYsXG4gICAgcmVnaW9uOiAnQ29hc3RhbCBQYWxtcycsXG4gICAgZmxhdm9yOiAnU2FsdCBhaXIgZHJpZnRzIGlubGFuZCBhcyBmb3JlaWduIGNvcnJlc3BvbmRlbnRzIHdpcmUgZGlzcGF0Y2hlcyBhYnJvYWQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGFuZGknLFxuICAgIG5hbWU6ICdEYW5kaSBTZWEnLFxuICAgIG1pbGU6IDI0MCxcbiAgICByZWdpb246ICdEYW5kaSBTZWFzaG9yZScsXG4gICAgZmxhdm9yOiAnTmF0dXJhbCBzZWEgc2FsdCBnbGltbWVycyBhbG9uZyB0aGUgQXJhYmlhbiBTZWEgc2hvcmUuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBFTkNPVU5URVJTOiBFbmNvdW50ZXJFdmVudFtdID0gW1xuICB7XG4gICAgaWQ6ICdhc2xhbGlfd2VhdmVycycsXG4gICAgdHJpZ2dlck1pbGU6IDI2LFxuICAgIGtpbmQ6ICd2aWxsYWdlJyxcbiAgICB0aXRsZTogJ1NlY3JldCBDb3VydHlhcmQgTG9vbXMgb2YgS2hlZGEnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0xvY2FsIHdlYXZlcnMgaW52aXRlIHlvdXIgb3JnYW5pemVycyBpbnRvIHF1aWV0IG11ZC1wbGFzdGVyIGhvbWVzIGFmdGVyIGR1c2suIEJyaXRpc2ggY2xvdGggaW5zcGVjdG9ycyBwYXRyb2wgdGhlIG1haW4gYmF6YWFyLCBidXQgZmFtaWxpZXMgYXJlIGVhZ2VyIHRvIHNwaW4ga2hhZGkgaW4gc2VjcmV0LicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2VzdGFibGlzaF9jaXJjbGUnLFxuICAgICAgICBsYWJlbDogJ0VzdGFibGlzaCBUd28gU2VjcmV0IFNwaW5uaW5nIENpcmNsZXMnLFxuICAgICAgICBoaW50OiAnKzIgU3Bpbm5pbmcgQ2lyY2xlcywgKzglIEtoYWRpLCAtMiBSYXRpb25zJyxcbiAgICAgICAgZWZmZWN0czogeyBjaXJjbGVzOiAyLCBraGFkaTogOCwgcmF0aW9uczogLTIsIGNvYWxpdGlvbjogMTQgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6ICdXb29kZW4gd2hlZWxzIGNsaWNrIHF1aWV0bHkgYmVoaW5kIHNodXR0ZXJlZCB3aW5kb3dzIGFzIGtoYWRpIHByb2R1Y3Rpb24gc3VyZ2VzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2dhdGhlcl9ncmFpbicsXG4gICAgICAgIGxhYmVsOiAnQWNjZXB0IFZpbGxhZ2UgR3JhaW4gJiBSZXN0IE92ZXJuaWdodCcsXG4gICAgICAgIGhpbnQ6ICcrNiBSYXRpb25zLCArOCBNb3JhbGUsICs4IENvYWxpdGlvbicsXG4gICAgICAgIGVmZmVjdHM6IHsgcmF0aW9uczogNiwgbW9yYWxlOiA4LCBjb2FsaXRpb246IDggfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6ICdXYXJtIG1pbGxldCBmbGF0YnJlYWRzIGFuZCBmcmVzaCB3ZWxsIHdhdGVyIHJlc3RvcmUgdGhlIG1hcmNoaW5nIGNvbHVtbi4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICduYWRpYWRfYmxvY2thZGUnLFxuICAgIHRyaWdnZXJNaWxlOiA2NCxcbiAgICBraW5kOiAnYmxvY2thZGUnLFxuICAgIHRpdGxlOiAnUG9saWNlIEJsb2NrYWRlIGF0IE5hZGlhZCBSb2FkJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdBIGxpbmUgb2YgY29sb25pYWwgcG9saWNlIGNvbnN0YWJsZXMgaGFzIGVyZWN0ZWQgdGltYmVyIGJhcnJpY2FkZXMgYWNyb3NzIHRoZSByb2FkLCBvcmRlcmluZyB0aGUgY29sdW1uIHRvIGRpc3BlcnNlLiBUZW5zaW9uIHJpc2VzIGFtb25nIHlvdW5nZXIgdm9sdW50ZWVycyBhdCB0aGUgZnJvbnQuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2l0X2luX2FycmVzdHMnLFxuICAgICAgICBsYWJlbDogJ0VuZm9yY2UgU3RyaWN0IE5vbnZpb2xlbmNlICYgQWNjZXB0IEFycmVzdHMnLFxuICAgICAgICBoaW50OiAnKzIwJSBHbG9iYWwgUHJlc3MsICs2IERpc2NpcGxpbmUsICszNSBDb2FsaXRpb24sIC04IE1vcmFsZScsXG4gICAgICAgIGVmZmVjdHM6IHsgcHJlc3M6IDIwLCBkaXNjaXBsaW5lOiA2LCBjb2FsaXRpb246IDM1LCBtb3JhbGU6IC04IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdNYXJjaGVycyBzaXQgcGVhY2VmdWxseSB3aXRoIGZvbGRlZCBoYW5kcyBhcyBhcnJlc3RzIGFyZSBtYWRlLiBJbnRlcm5hdGlvbmFsIHJlcG9ydGVycyB0ZWxlZ3JhcGggdGhlIGNhbG0gcmVzb2x2ZSB3b3JsZHdpZGUuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaHltbnNfbmVnb3RpYXRlJyxcbiAgICAgICAgbGFiZWw6ICdIb2xkIFByYXllciBBc3NlbWJseSAmIFdhaXQgT3V0IENvcmRvbicsXG4gICAgICAgIGhpbnQ6ICcrMTAlIFByZXNzLCArNCBNb3JhbGUsIC0zIFJhdGlvbnMnLFxuICAgICAgICBlZmZlY3RzOiB7IHByZXNzOiAxMCwgbW9yYWxlOiA0LCByYXRpb25zOiAtMywgY29hbGl0aW9uOiAxNSB9LFxuICAgICAgICBvdXRjb21lVGV4dDogJ0hvdXJzIG9mIGNhbG0gc3Bpbm5pbmcgYW5kIGNob3J1cyBzb25ncyBwZXJzdWFkZSBsb2NhbCBvZmZpY2VycyB0byByZW9wZW4gdGhlIHJvYWQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncHVzaF9jb3Jkb24nLFxuICAgICAgICBsYWJlbDogJ1B1c2ggVGhyb3VnaCB0aGUgQmFycmljYWRlJyxcbiAgICAgICAgaGludDogJys4IE1pbGVzIGZhc3QsIGJ1dCAtMjQgRGlzY2lwbGluZSAmIC0xNCUgR2xvYmFsIFByZXNzJyxcbiAgICAgICAgZWZmZWN0czogeyBtaWxlczogOCwgZGlzY2lwbGluZTogLTI0LCBwcmVzczogLTE0LCBtb3JhbGU6IC02IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OiAnU2N1ZmZsaW5nIGJyZWFrcyBvdXQgYXQgdGhlIGJhcnJpY2FkZS4gRm9yZWlnbiBwcmVzcyBjcml0aWNpemVzIHRoZSBsb3NzIG9mIGRpc2NpcGxpbmUuJyxcbiAgICAgICAgaXNEaXNjaXBsaW5lQnJlYWNoOiB0cnVlLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtb25zb29uX3NxdWFsbCcsXG4gICAgdHJpZ2dlck1pbGU6IDEwOCxcbiAgICBraW5kOiAnbW9uc29vbicsXG4gICAgdGl0bGU6ICdTdWRkZW4gVW5zZWFzb25hbCBNb25zb29uIERvd25wb3VyJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdIZWF2eSBkYXJrIGNsb3VkcyByb2xsIGluIGZyb20gdGhlIEd1bGYgb2YgS2hhbWJoYXQuIERyaXZpbmcgcmFpbiB0dXJucyB0aGUgb2NocmUgcm9hZCB0byBhbmtsZS1kZWVwIG11ZCBhbmQgdGhyZWF0ZW5zIHRvIHNvYWsgdGhlIGNvbHVtblx1MjAxOXMgZHJ5IGdyYWluIHNhY2tzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3Njb3V0X3NoZWx0ZXInLFxuICAgICAgICBsYWJlbDogJ01vdmUgSW50byBTY291dGVkIFZpbGxhZ2UgQmFybnMnLFxuICAgICAgICBoaW50OiAnUmVxdWlyZXMgU2NvdXQgQWhlYWQgXHUwMEI3ICsxMCBNb3JhbGUsICs2JSBLaGFkaSwgQ2xlYXJzIFJhaW4nLFxuICAgICAgICByZXF1aXJlc1Njb3V0OiB0cnVlLFxuICAgICAgICBlZmZlY3RzOiB7IG1vcmFsZTogMTAsIGtoYWRpOiA2LCBjbGVhcldlYXRoZXI6IHRydWUsIGNvbnN1bWVTY291dDogdHJ1ZSB9LFxuICAgICAgICBvdXRjb21lVGV4dDogJ1lvdXIgYWR2YW5jZSBzY291dCBhcnJhbmdlZCBkcnkgcm9vZnMgaW4gdGltZVx1MjAxNHZvbHVudGVlcnMgc3BpbiBjb3R0b24gd2hpbGUgdGhlIHN0b3JtIHBhc3Nlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzaGVsdGVyX3NwaW4nLFxuICAgICAgICBsYWJlbDogJ0hhbHQgJiBTaGVsdGVyIGluIENvdXJ0eWFyZHMnLFxuICAgICAgICBoaW50OiAnLTMgUmF0aW9ucywgKzUgTW9yYWxlLCArNSUgS2hhZGksIENsZWFycyBSYWluJyxcbiAgICAgICAgZWZmZWN0czogeyByYXRpb25zOiAtMywgbW9yYWxlOiA1LCBraGFkaTogNSwgY2xlYXJXZWF0aGVyOiB0cnVlIH0sXG4gICAgICAgIG91dGNvbWVUZXh0OiAnRmFtaWxpZXMgb3BlbiB0aGVpciB2ZXJhbmRhcy4gU3VwcGxpZXMgZGlwLCBidXQgc3Bpcml0cyByZW1haW4gZHJ5IGFuZCBzdGVhZHkuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFyY2hfcmFpbicsXG4gICAgICAgIGxhYmVsOiAnUHJlc3MgVGhyb3VnaCB0aGUgTXVkZHkgRG93bnBvdXInLFxuICAgICAgICBoaW50OiAnKzYgTWlsZXMsIC0xNCBNb3JhbGUsIC0zIFJhdGlvbnMnLFxuICAgICAgICBlZmZlY3RzOiB7IG1pbGVzOiA2LCBtb3JhbGU6IC0xNCwgcmF0aW9uczogLTMgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6ICdTb2FrZWQgc2FuZGFscyBhbmQgY2hpbGxlZCBzaG91bGRlcnMgdGVzdCBldmVyeW9uZVx1MjAxOXMgZW5kdXJhbmNlIG9uIHRoZSBtdWRkeSB0cmFjay4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiaGFydWNoX2Jsb2NrYWRlJyxcbiAgICB0cmlnZ2VyTWlsZTogMTU0LFxuICAgIGtpbmQ6ICdibG9ja2FkZScsXG4gICAgdGl0bGU6ICdCaGFydWNoIEJyaWRnZSBTYWx0LVRheCBDb3Jkb24nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0NvbG9uaWFsIHBvbGljZSBzZWFsIHRoZSBzb3V0aGVybiBhcHByb2FjaCBwYXN0IEJoYXJ1Y2ggd2l0aCBkb3VibGUgYmFycmljYWRlcy4gRm9yZWlnbiBjb3JyZXNwb25kZW50cyB3aXRoIG5vdGVib29rcyB3YXRjaCBjbG9zZWx5IGZyb20gdGhlIGVtYmFua21lbnQuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2F0eWFncmFoYV93YXZlJyxcbiAgICAgICAgbGFiZWw6ICdBZHZhbmNlIENhbG1seSBpbiBQZWFjZWZ1bCBXYXZlcycsXG4gICAgICAgIGhpbnQ6ICcrMjQlIEdsb2JhbCBQcmVzcywgKzggRGlzY2lwbGluZSwgKzU1IENvYWxpdGlvbiwgLTEwIE1vcmFsZSwgLTIgUmF0aW9ucycsXG4gICAgICAgIGVmZmVjdHM6IHsgcHJlc3M6IDI0LCBkaXNjaXBsaW5lOiA4LCBjb2FsaXRpb246IDU1LCBtb3JhbGU6IC0xMCwgcmF0aW9uczogLTIgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ05vdCBhIHNpbmdsZSBoYW5kIGlzIHJhaXNlZCBpbiBhbmdlci4gSGVhZGxpbmVzIGFjcm9zcyBMb25kb24sIE5ldyBZb3JrLCBhbmQgQm9tYmF5IGhhaWwgdGhlIG1vdmVtZW50XHUyMDE5cyBtb3JhbCBwb3dlci4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd2aWxsYWdlX2RldG91cicsXG4gICAgICAgIGxhYmVsOiAnU3BpbiBLaGFkaSBieSB0aGUgUml2ZXIgJiBSYWxseSBWaWxsYWdlcycsXG4gICAgICAgIGhpbnQ6ICcrMSBTcGlubmluZyBDaXJjbGUsICsxMiUgS2hhZGksICsxMCUgUHJlc3MsIC0zIFJhdGlvbnMnLFxuICAgICAgICBlZmZlY3RzOiB7IGNpcmNsZXM6IDEsIGtoYWRpOiAxMiwgcHJlc3M6IDEwLCByYXRpb25zOiAtMywgY29hbGl0aW9uOiAyNCB9LFxuICAgICAgICBvdXRjb21lVGV4dDogJ1doaWxlIGhhbHRlZCwgcml2ZXJzaWRlIHdlYXZlcnMgam9pbiB0aGUgYm95Y290dCBhbmQgc3dlbGwgdGhlIGNvbHVtblx1MjAxOXMgcmFua3MuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZm9yY2VfYnJpZGdlJyxcbiAgICAgICAgbGFiZWw6ICdTaG92ZSBQYXN0IHRoZSBCYXJyaWNhZGUgTGluZScsXG4gICAgICAgIGhpbnQ6ICcrMTAgTWlsZXMsIGJ1dCAtMjYgRGlzY2lwbGluZSAmIC0xOCUgR2xvYmFsIFByZXNzJyxcbiAgICAgICAgZWZmZWN0czogeyBtaWxlczogMTAsIGRpc2NpcGxpbmU6IC0yNiwgcHJlc3M6IC0xOCwgbW9yYWxlOiAtOCB9LFxuICAgICAgICBvdXRjb21lVGV4dDogJ0FuZ3J5IHNob3V0aW5nIHNoYXR0ZXJzIHRoZSBjYWxtIHNpbGVuY2UuIERpc2NpcGxpbmUgYW5kIHdvcmxkIHN5bXBhdGh5IHN1ZmZlciBzaGFycGx5LicsXG4gICAgICAgIGlzRGlzY2lwbGluZUJyZWFjaDogdHJ1ZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmF2c2FyaV9ibG9ja2FkZScsXG4gICAgdHJpZ2dlck1pbGU6IDIwOCxcbiAgICBraW5kOiAnYmxvY2thZGUnLFxuICAgIHRpdGxlOiAnRmluYWwgQ29hc3RhbCBDb3Jkb24gTmVhciBOYXZzYXJpJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdXaXRoIHRoZSBzY2VudCBvZiBzZWEgc2FsdCBvbmx5IHRoaXJ0eSBtaWxlcyBhd2F5LCBjb2xvbmlhbCBvZmZpY2VycyBtYWtlIG9uZSBsYXN0IGF0dGVtcHQgdG8gaGFsdCB0aGUgY29sdW1uIGFuZCBzZWl6ZSB5b3VyIGtoYWRpIGJhbm5lcnMgYmVmb3JlIERhbmRpLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2hvbGRfcGVhY2VmdWxfbGluZScsXG4gICAgICAgIGxhYmVsOiAnSG9sZCBVbmJyb2tlbiBOb252aW9sZW50IERpc2NpcGxpbmUnLFxuICAgICAgICBoaW50OiAnKzIyJSBHbG9iYWwgUHJlc3MsICs4IERpc2NpcGxpbmUsICs3MCBDb2FsaXRpb24sIC04IE1vcmFsZScsXG4gICAgICAgIGVmZmVjdHM6IHsgcHJlc3M6IDIyLCBkaXNjaXBsaW5lOiA4LCBjb2FsaXRpb246IDcwLCBtb3JhbGU6IC04IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdUaG91c2FuZHMgb2YgY29hc3RhbCB2aWxsYWdlcnMgbG9jayBhcm1zIHBlYWNlZnVsbHkgYmVoaW5kIHlvdXIgY29sdW1uLiBUaGUgYXV0aG9yaXRpZXMgc3RlcCBhc2lkZSBiZWZvcmUgdGhlIHdhdGNoaW5nIHdvcmxkLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NoYXJlX2Nsb3RoX3ByZXNzJyxcbiAgICAgICAgbGFiZWw6ICdQcmVzZW50IEhhbmQtU3B1biBLaGFkaSB0byBDb3JyZXNwb25kZW50cycsXG4gICAgICAgIGhpbnQ6ICcrMTIlIEtoYWRpLCArMTQlIFByZXNzLCArNCBNb3JhbGUsIC0yIFJhdGlvbnMnLFxuICAgICAgICBlZmZlY3RzOiB7IGtoYWRpOiAxMiwgcHJlc3M6IDE0LCBtb3JhbGU6IDQsIHJhdGlvbnM6IC0yLCBjb2FsaXRpb246IDMwIH0sXG4gICAgICAgIG91dGNvbWVUZXh0OiAnSm91cm5hbGlzdHMgcGhvdG9ncmFwaCB0aGUgaGFuZC1zcHVuIGtoYWRpIGJhbm5lcnMgYXMgdGhlIHJvYWQgdG8gRGFuZGkgY2xlYXJzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3J1c2hfY29hc3QnLFxuICAgICAgICBsYWJlbDogJ0JyZWFrIFJhbmtzICYgUnVzaCB0aGUgUm9hZCcsXG4gICAgICAgIGhpbnQ6ICcrMTIgTWlsZXMsIGJ1dCAtMjUgRGlzY2lwbGluZSAmIC0xNiUgUHJlc3MnLFxuICAgICAgICBlZmZlY3RzOiB7IG1pbGVzOiAxMiwgZGlzY2lwbGluZTogLTI1LCBwcmVzczogLTE2LCBtb3JhbGU6IC04IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OiAnQ2hhb3MgZXJ1cHRzIGFsb25nIHRoZSBwYWxtIHJvYWQsIHRhcm5pc2hpbmcgdGhlIGZpbmFsIGFwcHJvYWNoIHRvIHRoZSBzZWEuJyxcbiAgICAgICAgaXNEaXNjaXBsaW5lQnJlYWNoOiB0cnVlLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgRU5DT1VOVEVSUywgVE9UQUxfTUlMRVMsIFdBWVBPSU5UUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB0eXBlIHsgQ2FtcGFpZ25TdGF0ZSwgRW5jb3VudGVyRXZlbnQsIFBhY2VNb2RlLCBXZWF0aGVyVHlwZSB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgU0VDT05EU19QRVJfREFZID0gOS4wO1xuXG5leHBvcnQgY2xhc3MgQ2FtcGFpZ25TaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwdWJsaWMgc3RhdGU6IENhbXBhaWduU3RhdGU7XG4gIHByaXZhdGUgdHJpZ2dlcmVkRW5jb3VudGVycyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIGRheUFjY3VtdWxhdG9yID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKHNjcmVlbjogQ2FtcGFpZ25TdGF0ZVsnc2NyZWVuJ10pOiBDYW1wYWlnblN0YXRlIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuLFxuICAgICAgZGF5OiAxLFxuICAgICAgbWlsZXM6IDAsXG4gICAgICB0YXJnZXRNaWxlczogVE9UQUxfTUlMRVMsXG4gICAgICBwYWNlOiAnc3RlYWR5JyxcbiAgICAgIHdlYXRoZXI6ICdjbGVhcicsXG4gICAgICB3ZWF0aGVyVGltZXI6IDI2LFxuICAgICAgbW9yYWxlOiA4NixcbiAgICAgIGRpc2NpcGxpbmU6IDkyLFxuICAgICAgcmF0aW9uczogMTQsXG4gICAgICBtYXhSYXRpb25zOiAyNCxcbiAgICAgIGtoYWRpOiAxMCxcbiAgICAgIHByZXNzOiAxNixcbiAgICAgIGNvYWxpdGlvbjogNzgsXG4gICAgICBzcGlubmluZ0NpcmNsZXM6IDEsXG4gICAgICBtYXhDaXJjbGVzOiA4LFxuICAgICAgc2NvdXRBY3RpdmU6IGZhbHNlLFxuICAgICAgc2NvdXRDb29sZG93bjogMCxcbiAgICAgIGZvcmFnZUNvb2xkb3duOiAwLFxuICAgICAgc3BpblB1bHNlQ29vbGRvd246IDAsXG4gICAgICBjdXJyZW50V2F5cG9pbnRJbmRleDogMCxcbiAgICAgIGFjdGl2ZUVuY291bnRlcjogbnVsbCxcbiAgICAgIGJsb2NrYWRlVmlzaWJsZTogZmFsc2UsXG4gICAgICBkZWZlYXRSZWFzb246ICcnLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICB3aGVlbEFuZ2xlOiAwLFxuICAgICAgbGFzdFRvYXN0OiAnJyxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRyaWdnZXJlZEVuY291bnRlcnMuY2xlYXIoKTtcbiAgICB0aGlzLmRheUFjY3VtdWxhdG9yID0gMDtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmVtaXRUb2FzdCgnU2FiYXJtYXRpIEFzaHJhbTogNzggdm9sdW50ZWVycyBiZWdpbiB0aGUgMjQwLW1pbGUgbWFyY2ggdG8gRGFuZGkuJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnbWlsZXN0b25lJyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYWNlKHBhY2U6IFBhY2VNb2RlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5wYWNlID09PSBwYWNlKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5wYWNlID0gcGFjZTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd1aScpO1xuICAgIGlmIChwYWNlID09PSAnY2FtcCcpIHtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KCdTZXR0aW5nIHVwIG92ZXJuaWdodCBjYW1wIHRvIHJlc3RvcmUgbW9yYWxlIGFuZCBkaXNjaXBsaW5lLicpO1xuICAgIH0gZWxzZSBpZiAocGFjZSA9PT0gJ2JyaXNrJykge1xuICAgICAgdGhpcy5lbWl0VG9hc3QoJ0JyaXNrIHBhY2Ugb3JkZXJlZDogZmFzdGVyIHByb2dyZXNzLCBoZWF2aWVyIHN0cmFpbiBvbiBtb3JhbGUuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KCdTdGVhZHkgcGFjZSByZXN1bWVkIGFsb25nIHRoZSBjb2FzdGFsIEd1amFyYXQgcm9hZC4nKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZW5kU2NvdXQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY291dEFjdGl2ZSkge1xuICAgICAgdGhpcy5lbWl0VG9hc3QoJ0FkdmFuY2Ugc2NvdXQgaXMgYWxyZWFkeSBuZWdvdGlhdGluZyBzYWZlIGNhbXBzIGFoZWFkLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5zY291dENvb2xkb3duID4gMCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLnJhdGlvbnMgPCAyKSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdCgnTmVlZCBhdCBsZWFzdCAyIHJhdGlvbnMgdG8gcHJvdmlzaW9uIGFuIGFkdmFuY2Ugc2NvdXQuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUucmF0aW9ucyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUucmF0aW9ucyAtIDIpO1xuICAgIHRoaXMuc3RhdGUuc2NvdXRBY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMuc3RhdGUuc2NvdXRDb29sZG93biA9IDE0O1xuICAgIHRoaXMuc3RhdGUubW9yYWxlID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLm1vcmFsZSArIDQsIDAsIDEwMCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndWknKTtcbiAgICB0aGlzLmVtaXRUb2FzdCgnU2NvdXQgZGlzcGF0Y2hlZCBhaGVhZDogc2FmZSBvdmVybmlnaHQgc2hlbHRlciAmIHN0b3JtIHdhcm5pbmcgc2VjdXJlZC4nKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGZvb2REcml2ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLmZvcmFnZUNvb2xkb3duID4gMCkgcmV0dXJuO1xuICAgIGNvbnN0IGJvbnVzID0gdGhpcy5zdGF0ZS5zY291dEFjdGl2ZSA/IDcgOiA1O1xuICAgIHRoaXMuc3RhdGUucmF0aW9ucyA9IE1hdGgubWluKHRoaXMuc3RhdGUubWF4UmF0aW9ucywgdGhpcy5zdGF0ZS5yYXRpb25zICsgYm9udXMpO1xuICAgIHRoaXMuc3RhdGUuY29hbGl0aW9uICs9IDY7XG4gICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUubW9yYWxlICsgMywgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLmZvcmFnZUNvb2xkb3duID0gMTE7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnbWlsZXN0b25lJyk7XG4gICAgdGhpcy5lbWl0VG9hc3QoYFZpbGxhZ2UgZm9vZCBkcml2ZSBnYXRoZXJlZCArJHtib251c30gZGF5cyBvZiBncmFpbiBhbmQgd2F0ZXIuYCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBvcmdhbml6ZUNpcmNsZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLnNwaW5uaW5nQ2lyY2xlcyA+PSB0aGlzLnN0YXRlLm1heENpcmNsZXMpIHtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KCdBbGwgOCBjb2FzdGFsIHZpbGxhZ2Ugc3Bpbm5pbmcgbmV0d29ya3MgYXJlIGFscmVhZHkgYWN0aXZlIScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5yYXRpb25zIDwgMikge1xuICAgICAgdGhpcy5lbWl0VG9hc3QoJ05lZWQgMiByYXRpb25zIHRvIHN1cHBvcnQgYSBuZXcgc2VjcmV0IHZpbGxhZ2Ugc3Bpbm5pbmcgY2lyY2xlLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnJhdGlvbnMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnJhdGlvbnMgLSAyKTtcbiAgICB0aGlzLnN0YXRlLnNwaW5uaW5nQ2lyY2xlcyArPSAxO1xuICAgIHRoaXMuc3RhdGUua2hhZGkgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUua2hhZGkgKyA1LCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUucHJlc3MgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUucHJlc3MgKyAzLCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUuY29hbGl0aW9uICs9IDEyO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3doZWVsJyk7XG4gICAgdGhpcy5lbWl0KCdjaXJjbGVBZGRlZCcsIHRoaXMuc3RhdGUuc3Bpbm5pbmdDaXJjbGVzKTtcbiAgICB0aGlzLmVtaXRUb2FzdChcbiAgICAgIGBTZWNyZXQgdmlsbGFnZSBzcGlubmluZyBjaXJjbGUgIyR7dGhpcy5zdGF0ZS5zcGlubmluZ0NpcmNsZXN9IGVzdGFibGlzaGVkISAoK0toYWRpICYgUHJlc3MpYFxuICAgICk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzcGluV2hlZWwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zcGluUHVsc2VDb29sZG93biA+IDApIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnNwaW5QdWxzZUNvb2xkb3duID0gMC4yNTtcbiAgICB0aGlzLnN0YXRlLmtoYWRpID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLmtoYWRpICsgMC44NSwgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLmRpc2NpcGxpbmUgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUuZGlzY2lwbGluZSArIDAuMzUsIDAsIDEwMCk7XG4gICAgdGhpcy5zdGF0ZS53aGVlbEFuZ2xlID0gKHRoaXMuc3RhdGUud2hlZWxBbmdsZSArIDUyKSAlIDM2MDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3aGVlbCcpO1xuICAgIHRoaXMuZW1pdCgnc3BpblB1bHNlJyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGF1c2VkJztcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BhdXNlZCcpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BhdXNlZCc7XG4gICAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZXN1bWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGF1c2VkJykge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlQ2hvaWNlKGNob2ljZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdlbmNvdW50ZXInIHx8ICF0aGlzLnN0YXRlLmFjdGl2ZUVuY291bnRlcikgcmV0dXJuO1xuICAgIGNvbnN0IGVuY291bnRlciA9IHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyO1xuICAgIGNvbnN0IGNob2ljZSA9IGVuY291bnRlci5jaG9pY2VzLmZpbmQoKGMpID0+IGMuaWQgPT09IGNob2ljZUlkKTtcbiAgICBpZiAoIWNob2ljZSkgcmV0dXJuO1xuICAgIGlmIChjaG9pY2UucmVxdWlyZXNTY291dCAmJiAhdGhpcy5zdGF0ZS5zY291dEFjdGl2ZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgZnggPSBjaG9pY2UuZWZmZWN0cztcbiAgICBpZiAoZngubW9yYWxlKSB0aGlzLnN0YXRlLm1vcmFsZSA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS5tb3JhbGUgKyBmeC5tb3JhbGUsIDAsIDEwMCk7XG4gICAgaWYgKGZ4LmRpc2NpcGxpbmUpIHRoaXMuc3RhdGUuZGlzY2lwbGluZSA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS5kaXNjaXBsaW5lICsgZnguZGlzY2lwbGluZSwgMCwgMTAwKTtcbiAgICBpZiAoZngucmF0aW9ucykgdGhpcy5zdGF0ZS5yYXRpb25zID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLnJhdGlvbnMgKyBmeC5yYXRpb25zLCAwLCB0aGlzLnN0YXRlLm1heFJhdGlvbnMpO1xuICAgIGlmIChmeC5raGFkaSkgdGhpcy5zdGF0ZS5raGFkaSA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS5raGFkaSArIGZ4LmtoYWRpLCAwLCAxMDApO1xuICAgIGlmIChmeC5wcmVzcykgdGhpcy5zdGF0ZS5wcmVzcyA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS5wcmVzcyArIGZ4LnByZXNzLCAwLCAxMDApO1xuICAgIGlmIChmeC5jb2FsaXRpb24pIHRoaXMuc3RhdGUuY29hbGl0aW9uID0gTWF0aC5tYXgoMTIsIE1hdGgucm91bmQodGhpcy5zdGF0ZS5jb2FsaXRpb24gKyBmeC5jb2FsaXRpb24pKTtcbiAgICBpZiAoZnguY2lyY2xlcykge1xuICAgICAgdGhpcy5zdGF0ZS5zcGlubmluZ0NpcmNsZXMgPSBNYXRoLm1pbih0aGlzLnN0YXRlLm1heENpcmNsZXMsIHRoaXMuc3RhdGUuc3Bpbm5pbmdDaXJjbGVzICsgZnguY2lyY2xlcyk7XG4gICAgfVxuICAgIGlmIChmeC5taWxlcykgdGhpcy5zdGF0ZS5taWxlcyA9IE1hdGgubWluKHRoaXMuc3RhdGUudGFyZ2V0TWlsZXMsIHRoaXMuc3RhdGUubWlsZXMgKyBmeC5taWxlcyk7XG4gICAgaWYgKGZ4LmNsZWFyV2VhdGhlcikge1xuICAgICAgdGhpcy5zdGF0ZS53ZWF0aGVyID0gJ2NsZWFyJztcbiAgICAgIHRoaXMuc3RhdGUud2VhdGhlclRpbWVyID0gMjg7XG4gICAgfVxuICAgIGlmIChmeC5jb25zdW1lU2NvdXQpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NvdXRBY3RpdmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUVuY291bnRlciA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5ibG9ja2FkZVZpc2libGUgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgY2hvaWNlLmlzRGlzY2lwbGluZUJyZWFjaCA/ICdibG9ja2FkZScgOiAnbWlsZXN0b25lJyk7XG4gICAgdGhpcy5lbWl0VG9hc3QoY2hvaWNlLm91dGNvbWVUZXh0KTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChkdCA8PSAwKSByZXR1cm47XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5taW4oZHQsIDAuMjUpO1xuXG4gICAgLy8gR2VudGxlIGlkbGUgd2hlZWwgcm90YXRpb24gb24gdGl0bGUgc2NyZWVuIHRvb1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5zdGF0ZS53aGVlbEFuZ2xlID0gKHRoaXMuc3RhdGUud2hlZWxBbmdsZSArIGNsYW1wZWREdCAqIDI0KSAlIDM2MDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgY29uc3QgZGF5RnJhY3Rpb24gPSBjbGFtcGVkRHQgLyBTRUNPTkRTX1BFUl9EQVk7XG4gICAgdGhpcy5kYXlBY2N1bXVsYXRvciArPSBjbGFtcGVkRHQ7XG4gICAgaWYgKHRoaXMuZGF5QWNjdW11bGF0b3IgPj0gU0VDT05EU19QRVJfREFZKSB7XG4gICAgICB0aGlzLmRheUFjY3VtdWxhdG9yIC09IFNFQ09ORFNfUEVSX0RBWTtcbiAgICAgIHMuZGF5ICs9IDE7XG4gICAgfVxuXG4gICAgLy8gQ29vbGRvd25zXG4gICAgaWYgKHMuc2NvdXRDb29sZG93biA+IDApIHMuc2NvdXRDb29sZG93biA9IE1hdGgubWF4KDAsIHMuc2NvdXRDb29sZG93biAtIGNsYW1wZWREdCk7XG4gICAgaWYgKHMuZm9yYWdlQ29vbGRvd24gPiAwKSBzLmZvcmFnZUNvb2xkb3duID0gTWF0aC5tYXgoMCwgcy5mb3JhZ2VDb29sZG93biAtIGNsYW1wZWREdCk7XG4gICAgaWYgKHMuc3BpblB1bHNlQ29vbGRvd24gPiAwKSBzLnNwaW5QdWxzZUNvb2xkb3duID0gTWF0aC5tYXgoMCwgcy5zcGluUHVsc2VDb29sZG93biAtIGNsYW1wZWREdCk7XG5cbiAgICAvLyBXZWF0aGVyIGN5Y2xlXG4gICAgcy53ZWF0aGVyVGltZXIgLT0gY2xhbXBlZER0O1xuICAgIGlmIChzLndlYXRoZXJUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmN5Y2xlV2VhdGhlcigpO1xuICAgIH1cblxuICAgIC8vIFZpc3VhbCBzcGlubmluZyB3aGVlbCByb3RhdGlvbiBwcm9wb3J0aW9uYWwgdG8gY2lyY2xlc1xuICAgIGNvbnN0IHNwaW5TcGVlZCA9IDI4ICsgcy5zcGlubmluZ0NpcmNsZXMgKiAyMjtcbiAgICBzLndoZWVsQW5nbGUgPSAocy53aGVlbEFuZ2xlICsgY2xhbXBlZER0ICogc3BpblNwZWVkKSAlIDM2MDtcblxuICAgIC8vIFBhY2UgcmF0ZXMgcGVyIGluLWdhbWUgZGF5XG4gICAgbGV0IG1pbGVzUGVyRGF5ID0gMTAuNTtcbiAgICBsZXQgbW9yYWxlUGVyRGF5ID0gLTEuNjtcbiAgICBsZXQgZGlzY2lwbGluZVBlckRheSA9IDAuNjtcbiAgICBsZXQgcmF0aW9uc1BlckRheSA9IDEuMDU7XG5cbiAgICBpZiAocy5wYWNlID09PSAnYnJpc2snKSB7XG4gICAgICBtaWxlc1BlckRheSA9IDE1Ljg7XG4gICAgICBtb3JhbGVQZXJEYXkgPSAtNi4yO1xuICAgICAgZGlzY2lwbGluZVBlckRheSA9IC0xLjg7XG4gICAgICByYXRpb25zUGVyRGF5ID0gMS41NTtcbiAgICB9IGVsc2UgaWYgKHMucGFjZSA9PT0gJ2NhbXAnKSB7XG4gICAgICBtaWxlc1BlckRheSA9IDA7XG4gICAgICBtb3JhbGVQZXJEYXkgPSBzLnNjb3V0QWN0aXZlID8gMTMuNSA6IDkuNTtcbiAgICAgIGRpc2NpcGxpbmVQZXJEYXkgPSA2LjU7XG4gICAgICByYXRpb25zUGVyRGF5ID0gcy5zY291dEFjdGl2ZSA/IDAuNjUgOiAxLjA7XG4gICAgfVxuXG4gICAgLy8gV2VhdGhlciBtb2RpZmllcnNcbiAgICBpZiAocy53ZWF0aGVyID09PSAnbW9uc29vbicpIHtcbiAgICAgIG1pbGVzUGVyRGF5ICo9IDAuNjg7XG4gICAgICBpZiAocy5wYWNlICE9PSAnY2FtcCcpIHtcbiAgICAgICAgbW9yYWxlUGVyRGF5IC09IHMuc2NvdXRBY3RpdmUgPyAxLjggOiA0LjI7XG4gICAgICAgIHJhdGlvbnNQZXJEYXkgKz0gMC4zNTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHMud2VhdGhlciA9PT0gJ2hlYXQnKSB7XG4gICAgICBpZiAocy5wYWNlID09PSAnYnJpc2snKSB7XG4gICAgICAgIG1vcmFsZVBlckRheSAtPSAyLjU7XG4gICAgICB9XG4gICAgICByYXRpb25zUGVyRGF5ICs9IDAuMjtcbiAgICB9XG5cbiAgICAvLyBSYXRpb25zIHNob3J0YWdlIHBlbmFsdHlcbiAgICBpZiAocy5yYXRpb25zIDw9IDAuMDUpIHtcbiAgICAgIG1vcmFsZVBlckRheSAtPSA5LjU7XG4gICAgICBkaXNjaXBsaW5lUGVyRGF5IC09IDQuMjtcbiAgICB9XG5cbiAgICAvLyBQYXJhbGxlbCBLaGFkaSBTcGlubmluZyBOZXR3b3JrIGNvbnRpbnVvdXMgb3V0cHV0XG4gICAgY29uc3Qga2hhZGlQZXJEYXkgPSAxLjIgKyBzLnNwaW5uaW5nQ2lyY2xlcyAqIDEuNDU7XG4gICAgY29uc3QgcHJlc3NQZXJEYXkgPVxuICAgICAgKHMuZGlzY2lwbGluZSA+PSA3MCA/IDAuOSA6IC0wLjgpICsgcy5zcGlubmluZ0NpcmNsZXMgKiAwLjQ1ICsgKHMua2hhZGkgPj0gNTAgPyAwLjYgOiAwKTtcbiAgICBjb25zdCBjb2FsaXRpb25QZXJEYXkgPSAocy5tb3JhbGUgPj0gNTAgJiYgcy5kaXNjaXBsaW5lID49IDYwID8gMy41IDogMC41KSArIHMuc3Bpbm5pbmdDaXJjbGVzICogMS4xO1xuXG4gICAgcy5taWxlcyA9IE1hdGgubWluKHMudGFyZ2V0TWlsZXMsIHMubWlsZXMgKyBtaWxlc1BlckRheSAqIGRheUZyYWN0aW9uKTtcbiAgICBzLm1vcmFsZSA9IHRoaXMuY2xhbXAocy5tb3JhbGUgKyBtb3JhbGVQZXJEYXkgKiBkYXlGcmFjdGlvbiwgMCwgMTAwKTtcbiAgICBzLmRpc2NpcGxpbmUgPSB0aGlzLmNsYW1wKHMuZGlzY2lwbGluZSArIGRpc2NpcGxpbmVQZXJEYXkgKiBkYXlGcmFjdGlvbiwgMCwgMTAwKTtcbiAgICBzLnJhdGlvbnMgPSB0aGlzLmNsYW1wKHMucmF0aW9ucyAtIHJhdGlvbnNQZXJEYXkgKiBkYXlGcmFjdGlvbiwgMCwgcy5tYXhSYXRpb25zKTtcbiAgICBzLmtoYWRpID0gdGhpcy5jbGFtcChzLmtoYWRpICsga2hhZGlQZXJEYXkgKiBkYXlGcmFjdGlvbiwgMCwgMTAwKTtcbiAgICBzLnByZXNzID0gdGhpcy5jbGFtcChzLnByZXNzICsgcHJlc3NQZXJEYXkgKiBkYXlGcmFjdGlvbiwgMCwgMTAwKTtcbiAgICBzLmNvYWxpdGlvbiA9IE1hdGgucm91bmQoTWF0aC5tYXgoMjAsIHMuY29hbGl0aW9uICsgY29hbGl0aW9uUGVyRGF5ICogZGF5RnJhY3Rpb24pKTtcblxuICAgIC8vIENoZWNrIHdheXBvaW50IG1pbGVzdG9uZXNcbiAgICBsZXQgbmV4dFdwSWR4ID0gcy5jdXJyZW50V2F5cG9pbnRJbmRleDtcbiAgICBmb3IgKGxldCBpID0gV0FZUE9JTlRTLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBpZiAocy5taWxlcyA+PSBXQVlQT0lOVFNbaV0ubWlsZSkge1xuICAgICAgICBuZXh0V3BJZHggPSBpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKG5leHRXcElkeCA+IHMuY3VycmVudFdheXBvaW50SW5kZXgpIHtcbiAgICAgIHMuY3VycmVudFdheXBvaW50SW5kZXggPSBuZXh0V3BJZHg7XG4gICAgICBjb25zdCB3cCA9IFdBWVBPSU5UU1tuZXh0V3BJZHhdO1xuICAgICAgcy5jb2FsaXRpb24gKz0gMTg7XG4gICAgICBzLm1vcmFsZSA9IHRoaXMuY2xhbXAocy5tb3JhbGUgKyA1LCAwLCAxMDApO1xuICAgICAgaWYgKHMuc2NvdXRBY3RpdmUgJiYgbmV4dFdwSWR4IDwgV0FZUE9JTlRTLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgcy5yYXRpb25zID0gTWF0aC5taW4ocy5tYXhSYXRpb25zLCBzLnJhdGlvbnMgKyAzKTtcbiAgICAgICAgcy5zY291dEFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLmVtaXRUb2FzdChgUmVhY2hlZCAke3dwLnJlZ2lvbn0hIEFkdmFuY2Ugc2NvdXQgc2VjdXJlZCArMyB2aWxsYWdlIHJhdGlvbnMuYCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmVtaXRUb2FzdChgUmVhY2hlZCAke3dwLnJlZ2lvbn06ICR7d3AuZmxhdm9yfWApO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnbWlsZXN0b25lJyk7XG4gICAgICB0aGlzLmVtaXQoJ3dheXBvaW50Jywgd3ApO1xuICAgIH1cblxuICAgIC8vIENoZWNrIHNjcmlwdGVkIGVuY291bnRlcnNcbiAgICBmb3IgKGNvbnN0IGVuYyBvZiBFTkNPVU5URVJTKSB7XG4gICAgICBpZiAoIXRoaXMudHJpZ2dlcmVkRW5jb3VudGVycy5oYXMoZW5jLmlkKSAmJiBzLm1pbGVzID49IGVuYy50cmlnZ2VyTWlsZSkge1xuICAgICAgICB0aGlzLnRyaWdnZXJlZEVuY291bnRlcnMuYWRkKGVuYy5pZCk7XG4gICAgICAgIHRoaXMudHJpZ2dlckVuY291bnRlcihlbmMpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHMpO1xuICB9XG5cbiAgcHJpdmF0ZSBjeWNsZVdlYXRoZXIoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgY29uc3QgbmV4dE1hcDogUmVjb3JkPFdlYXRoZXJUeXBlLCBXZWF0aGVyVHlwZT4gPSB7XG4gICAgICBjbGVhcjogcy5taWxlcyA+IDQwID8gJ21vbnNvb24nIDogJ2hlYXQnLFxuICAgICAgaGVhdDogJ2NsZWFyJyxcbiAgICAgIG1vbnNvb246ICdjbGVhcicsXG4gICAgfTtcbiAgICBjb25zdCBuZXh0ID0gbmV4dE1hcFtzLndlYXRoZXJdO1xuICAgIHMud2VhdGhlciA9IG5leHQ7XG4gICAgcy53ZWF0aGVyVGltZXIgPSBuZXh0ID09PSAnbW9uc29vbicgPyAxNiA6IDI0O1xuICAgIGlmIChuZXh0ID09PSAnbW9uc29vbicpIHtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KCdIZWF2eSBtb25zb29uIHJhaW4gcm9sbHMgaW4gZnJvbSB0aGUgY29hc3RcdTIwMTRwYWNlIHNsb3dzIGFuZCBtb3JhbGUgZHJhaW5zIGZhc3Rlci4nKTtcbiAgICB9IGVsc2UgaWYgKG5leHQgPT09ICdoZWF0Jykge1xuICAgICAgdGhpcy5lbWl0VG9hc3QoJ0RyeSBjb2FzdGFsIGhlYXQgcmlzZXMgb3ZlciBHdWphcmF0XHUyMDE0d2F0Y2ggcmF0aW9ucyBvbiBCcmlzayBwYWNlLicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXRUb2FzdCgnU2tpZXMgY2xlYXIgaW50byB3YXJtIGdvbGRlbiBvY2hyZSBhbG9uZyB0aGUgcm9hZC4nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJFbmNvdW50ZXIoZW5jOiBFbmNvdW50ZXJFdmVudCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyID0gZW5jO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2VuY291bnRlcic7XG4gICAgdGhpcy5zdGF0ZS5ibG9ja2FkZVZpc2libGUgPSBlbmMua2luZCA9PT0gJ2Jsb2NrYWRlJztcbiAgICBpZiAoZW5jLmtpbmQgPT09ICdtb25zb29uJykge1xuICAgICAgdGhpcy5zdGF0ZS53ZWF0aGVyID0gJ21vbnNvb24nO1xuICAgICAgdGhpcy5zdGF0ZS53ZWF0aGVyVGltZXIgPSAxODtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzZngnLCBlbmMua2luZCA9PT0gJ2Jsb2NrYWRlJyA/ICdibG9ja2FkZScgOiAnbWlsZXN0b25lJyk7XG4gICAgdGhpcy5lbWl0KCdlbmNvdW50ZXInLCBlbmMpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0VuZENvbmRpdGlvbnMoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgaWYgKHMuc2NyZWVuID09PSAndmljdG9yeScgfHwgcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHJldHVybjtcblxuICAgIGlmIChzLm1vcmFsZSA8PSAwKSB7XG4gICAgICBzLm1vcmFsZSA9IDA7XG4gICAgICBzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBzLmRlZmVhdFJlYXNvbiA9XG4gICAgICAgICdFeGhhdXN0aW9uIGFuZCByYXRpb24gc2hvcnRhZ2VzIGJyb2tlIHRoZSBjb2x1bW5cdTIwMTlzIHNwaXJpdCBiZWZvcmUgcmVhY2hpbmcgRGFuZGkuIEJhbGFuY2UgcmVzdGluZyBjYW1wcywgc2NvdXRzLCBhbmQgdmlsbGFnZSBncmFpbiBkcml2ZXMuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Jsb2NrYWRlJyk7XG4gICAgICB0aGlzLmVtaXQoJ2VuZCcsIHMpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzLmRpc2NpcGxpbmUgPD0gMCkge1xuICAgICAgcy5kaXNjaXBsaW5lID0gMDtcbiAgICAgIHMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHMuZGVmZWF0UmVhc29uID1cbiAgICAgICAgJ05vbnZpb2xlbnQgU2F0eWFncmFoYSBkaXNjaXBsaW5lIGNvbGxhcHNlZCBhdCB0aGUgYmxvY2thZGVzLCBjb3N0aW5nIGdsb2JhbCBtb3JhbCBzdXBwb3J0IGFuZCBkaXNwZXJzaW5nIHRoZSBtYXJjaC4nO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYmxvY2thZGUnKTtcbiAgICAgIHRoaXMuZW1pdCgnZW5kJywgcyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHMubWlsZXMgPj0gcy50YXJnZXRNaWxlcykge1xuICAgICAgcy5taWxlcyA9IHMudGFyZ2V0TWlsZXM7XG4gICAgICBzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3ZpY3RvcnknKTtcbiAgICAgIHRoaXMuZW1pdCgnZW5kJywgcyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWNvbXB1dGVTY29yZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBzLnNjb3JlID0gTWF0aC5yb3VuZChcbiAgICAgIHMubWlsZXMgKiA0ICtcbiAgICAgICAgcy5wcmVzcyAqIDggK1xuICAgICAgICBzLmtoYWRpICogNiArXG4gICAgICAgIHMuZGlzY2lwbGluZSAqIDUgK1xuICAgICAgICBzLmNvYWxpdGlvbiAqIDEuNVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUubGFzdFRvYXN0ID0gbXNnO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBtc2cpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gICAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCB2KSk7XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IENhbXBhaWduU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBNYXJjaEF1ZGlvIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHN0ZXBUaW1lciA9IDA7XG4gIHByaXZhdGUgd2hlZWxUaW1lciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNixcbiAgICAgIHNmeFZvbHVtZTogMC41MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnc2FsdF9tYXJjaF9sb29tX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fbWFyY2gubXAzJyxcbiAgICAgICAgd2hlZWw6ICdhc3NldHMvYXVkaW8vc2Z4X3doZWVsX2NsaWNrLndhdicsXG4gICAgICAgIGZvb3RzdGVwOiAnYXNzZXRzL2F1ZGlvL3NmeF9mb290c3RlcC53YXYnLFxuICAgICAgICB1aTogJ2Fzc2V0cy9hdWRpby9zZnhfdWlfdGFwLndhdicsXG4gICAgICAgIG1pbGVzdG9uZTogJ2Fzc2V0cy9hdWRpby9zZnhfbWlsZXN0b25lLndhdicsXG4gICAgICAgIGJsb2NrYWRlOiAnYXNzZXRzL2F1ZGlvL3NmeF9ibG9ja2FkZS53YXYnLFxuICAgICAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1mYXRhbCBpZiBhdWRpbyBmYWlscyBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudFxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHtcbiAgICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChuYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHJldHVybjtcbiAgICBjb25zdCByYXRlID0gbmFtZSA9PT0gJ3doZWVsJyA/IDAuOTQgKyBNYXRoLnJhbmRvbSgpICogMC4xNCA6IDAuOTcgKyBNYXRoLnJhbmRvbSgpICogMC4wNjtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngobmFtZSwgeyByYXRlIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUFtYmllbnQoZHQ6IG51bWJlciwgc3RhdGU6IENhbXBhaWduU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQgfHwgdGhpcy5hdWRpby5pc011dGVkKCkgfHwgc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIC8vIFJoeXRobWljIGZvb3RzdGVwcyB3aGVuIG1hcmNoaW5nXG4gICAgaWYgKHN0YXRlLnBhY2UgIT09ICdjYW1wJykge1xuICAgICAgY29uc3Qgc3RlcEludGVydmFsID0gc3RhdGUucGFjZSA9PT0gJ2JyaXNrJyA/IDAuNDQgOiAwLjYyO1xuICAgICAgdGhpcy5zdGVwVGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5zdGVwVGltZXIgPj0gc3RlcEludGVydmFsKSB7XG4gICAgICAgIHRoaXMuc3RlcFRpbWVyIC09IHN0ZXBJbnRlcnZhbDtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdmb290c3RlcCcsIHsgdm9sdW1lOiAwLjI0LCByYXRlOiAwLjkyICsgTWF0aC5yYW5kb20oKSAqIDAuMTggfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gR2VudGxlIHN0ZWFkeSBjbGlja2luZyBvZiB3b29kZW4gc3Bpbm5pbmcgd2hlZWxzIHNjYWxlZCBieSBhY3RpdmUgY2lyY2xlc1xuICAgIGNvbnN0IHdoZWVsSW50ZXJ2YWwgPSBNYXRoLm1heCgwLjU1LCAyLjIgLSBzdGF0ZS5zcGlubmluZ0NpcmNsZXMgKiAwLjE4KTtcbiAgICB0aGlzLndoZWVsVGltZXIgKz0gZHQ7XG4gICAgaWYgKHRoaXMud2hlZWxUaW1lciA+PSB3aGVlbEludGVydmFsKSB7XG4gICAgICB0aGlzLndoZWVsVGltZXIgLT0gd2hlZWxJbnRlcnZhbDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnd2hlZWwnLCB7IHZvbHVtZTogMC4xNiwgcmF0ZTogMC45ICsgTWF0aC5yYW5kb20oKSAqIDAuMTUgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSB7XG4gICAgICB0aGlzLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgfVxuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFdBWVBPSU5UUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB0eXBlIHsgQ2FtcGFpZ25TaW0gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBNYXJjaEF1ZGlvIH0gZnJvbSAnLi4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IENhbXBhaWduU3RhdGUsIEVuY291bnRlckV2ZW50IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBDYW1wYWlnblNpbTtcbiAgcHJpdmF0ZSBhdWRpbzogTWFyY2hBdWRpbztcbiAgcHJpdmF0ZSB0b2FzdFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJlYWR5ID0gZmFsc2U7XG5cbiAgLy8gQ2FjaGVkIERPTSBub2Rlc1xuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIGJvdHRvbURvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWRvY2snKSE7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmNvdW50ZXJPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuY291bnRlci1vdmVybGF5JykhO1xuICBwcml2YXRlIGd1aWRlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdndWlkZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgdG9hc3RCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYmFubmVyJykhO1xuXG4gIHByaXZhdGUgcm91dGVTdGFnZUxhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JvdXRlLXN0YWdlLWxhYmVsJykhO1xuICBwcml2YXRlIGRheU1pbGVzTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGF5LW1pbGVzLWxhYmVsJykhO1xuICBwcml2YXRlIHdlYXRoZXJQaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dlYXRoZXItcGlsbCcpITtcbiAgcHJpdmF0ZSBzY291dFBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NvdXQtcGlsbCcpITtcbiAgcHJpdmF0ZSB3YXlwb2ludEZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2F5cG9pbnQtZmlsbCcpITtcbiAgcHJpdmF0ZSB3YXlwb2ludE1hcmtlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3YXlwb2ludC1tYXJrZXInKSE7XG4gIHByaXZhdGUgd2F5cG9pbnREb3RzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dheXBvaW50LWRvdHMnKSE7XG5cbiAgcHJpdmF0ZSB2YWxNb3JhbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLW1vcmFsZScpITtcbiAgcHJpdmF0ZSBiYXJNb3JhbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLW1vcmFsZScpITtcbiAgcHJpdmF0ZSBjYXJkTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhcmQtbW9yYWxlJykhO1xuICBwcml2YXRlIHZhbERpc2NpcGxpbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWRpc2NpcGxpbmUnKSE7XG4gIHByaXZhdGUgYmFyRGlzY2lwbGluZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItZGlzY2lwbGluZScpITtcbiAgcHJpdmF0ZSBjYXJkRGlzY2lwbGluZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYXJkLWRpc2NpcGxpbmUnKSE7XG4gIHByaXZhdGUgdmFsUmF0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtcmF0aW9ucycpITtcbiAgcHJpdmF0ZSBiYXJSYXRpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1yYXRpb25zJykhO1xuICBwcml2YXRlIGNhcmRSYXRpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhcmQtcmF0aW9ucycpITtcbiAgcHJpdmF0ZSB2YWxLaGFkaSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwta2hhZGknKSE7XG4gIHByaXZhdGUgYmFyS2hhZGkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWtoYWRpJykhO1xuICBwcml2YXRlIHZhbFByZXNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1wcmVzcycpITtcbiAgcHJpdmF0ZSBiYXJQcmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItcHJlc3MnKSE7XG5cbiAgcHJpdmF0ZSBidG5TdGVhZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhY2Utc3RlYWR5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQnJpc2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhY2UtYnJpc2snKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DYW1wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYWNlLWNhbXAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TY291dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2NvdXQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzdWJTY291dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdWItc2NvdXQnKSE7XG4gIHByaXZhdGUgYnRuRm9yYWdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1mb3JhZ2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzdWJGb3JhZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLWZvcmFnZScpITtcbiAgcHJpdmF0ZSBidG5TcGluV2hlZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwaW4td2hlZWwnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBjaGFya2hhSWNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGFya2hhLWljb24nKSBhcyBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIGJ0bk5ld0NpcmNsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmV3LWNpcmNsZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHN1YkNpcmNsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdWItY2lyY2xlJykhO1xuICBwcml2YXRlIGxvb21SYXRlTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9vbS1yYXRlLWxhYmVsJykhO1xuXG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3VtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdW1lLWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuY1RhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmMtdGFnJykhO1xuICBwcml2YXRlIGVuY1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuYy10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmNEZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuYy1kZXNjJykhO1xuICBwcml2YXRlIGVuY0Nob2ljZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5jLWNob2ljZXMnKSE7XG5cbiAgcHJpdmF0ZSBlbmRUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRhZycpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhO1xuXG4gIHByaXZhdGUgd3BOb2RlczogSFRNTEVsZW1lbnRbXSA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogQ2FtcGFpZ25TaW0sIGF1ZGlvOiBNYXJjaEF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuYnVpbGRXYXlwb2ludHMoKTtcbiAgICB0aGlzLmFwcGx5VG91Y2hDb3B5KCk7XG4gICAgdGhpcy5iaW5kQ29udHJvbHMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NlbmVSZWFkeSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlYWR5ID0gdHJ1ZTtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdCZWdpbiB0aGUgTWFyY2gnO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdheXBvaW50cygpOiB2b2lkIHtcbiAgICB0aGlzLndheXBvaW50RG90cy5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLndwTm9kZXMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHdwIG9mIFdBWVBPSU5UUykge1xuICAgICAgY29uc3QgcGN0ID0gKHdwLm1pbGUgLyAyNDApICogMTAwO1xuICAgICAgY29uc3Qgbm9kZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgbm9kZS5jbGFzc05hbWUgPSAnd3Atbm9kZSc7XG4gICAgICBub2RlLnN0eWxlLmxlZnQgPSBgY2FsYyg2cHggKyAoMTAwJSAtIDEycHgpICogJHtwY3QgLyAxMDB9KWA7XG4gICAgICBub2RlLmlubmVySFRNTCA9IGA8ZGl2IGNsYXNzPVwid3AtZG90XCI+PC9kaXY+PHNwYW4gY2xhc3M9XCJ3cC1sYWJlbFwiPiR7d3AubmFtZX08L3NwYW4+YDtcbiAgICAgIHRoaXMud2F5cG9pbnREb3RzLmFwcGVuZENoaWxkKG5vZGUpO1xuICAgICAgdGhpcy53cE5vZGVzLnB1c2gobm9kZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVRvdWNoQ29weSgpOiB2b2lkIHtcbiAgICBjb25zdCBpc0NvYXJzZSA9IHdpbmRvdy5tYXRjaE1lZGlhPy4oJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcztcbiAgICBpZiAoaXNDb2Fyc2UpIHtcbiAgICAgIGNvbnN0IHBhY2VIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhY2UtaGludCcpO1xuICAgICAgY29uc3QgbG9nSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2dpc3RpY3MtaGludCcpO1xuICAgICAgY29uc3QgZ3VpZGVIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2d1aWRlLWNvbnRyb2xzLWhpbnQnKTtcbiAgICAgIGlmIChwYWNlSGludCkgcGFjZUhpbnQudGV4dENvbnRlbnQgPSAnVGFwIHBhY2UnO1xuICAgICAgaWYgKGxvZ0hpbnQpIGxvZ0hpbnQudGV4dENvbnRlbnQgPSAnVGFwIGFjdGlvbic7XG4gICAgICBpZiAoZ3VpZGVIaW50KSB7XG4gICAgICAgIGd1aWRlSGludC5pbm5lckhUTUwgPVxuICAgICAgICAgICc8c3Ryb25nPkNvbnRyb2xzOjwvc3Ryb25nPiBUYXAgcGFjZSBidXR0b25zLCBsb2dpc3RpY3MgYWN0aW9ucywgYW5kIHRhcCB0aGUgd29vZGVuIHNwaW5uaW5nIHdoZWVsIHRvIGFjY2VsZXJhdGUga2hhZGkgY2xvdGggcHJvZHVjdGlvbi4nO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0QWN0aW9uID0gKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLnJlYWR5KSByZXR1cm47XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9O1xuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHN0YXJ0QWN0aW9uKTtcbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3RlYWR5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uc2V0UGFjZSgnc3RlYWR5Jyk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5Ccmlzay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhY2UoJ2JyaXNrJyk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5DYW1wLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uc2V0UGFjZSgnY2FtcCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TY291dC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnNlbmRTY291dCgpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuRm9yYWdlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uZm9vZERyaXZlKCk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5TcGluV2hlZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zcGluV2hlZWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bk5ld0NpcmNsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLm9yZ2FuaXplQ2lyY2xlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NvdW5kJztcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN1bWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5yZXN1bWUoKTtcbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnJlcGVhdCkgcmV0dXJuO1xuICAgICAgY29uc3Qga2V5ID0gZS5rZXkudG9Mb3dlckNhc2UoKTtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGtleSA9PT0gJ2VudGVyJyB8fCBrZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzdGFydEFjdGlvbigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykgJiYga2V5ID09PSAnZW50ZXInKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGtleSA9PT0gJ20nKSB7XG4gICAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChrZXkgPT09ICdwJyB8fCBrZXkgPT09ICdlc2NhcGUnKSB7XG4gICAgICAgIHRoaXMuc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAoa2V5ID09PSAnMScpIHRoaXMuc2ltLnNldFBhY2UoJ3N0ZWFkeScpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnMicpIHRoaXMuc2ltLnNldFBhY2UoJ2JyaXNrJyk7XG4gICAgICBlbHNlIGlmIChrZXkgPT09ICczJykgdGhpcy5zaW0uc2V0UGFjZSgnY2FtcCcpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnNCcpIHRoaXMuc2ltLnNlbmRTY291dCgpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnNScpIHRoaXMuc2ltLmZvb2REcml2ZSgpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnNicpIHRoaXMuc2ltLm9yZ2FuaXplQ2lyY2xlKCk7XG4gICAgICBlbHNlIGlmIChrZXkgPT09ICcgJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2ltLnNwaW5XaGVlbCgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCdjaGFuZ2UnLCAoc3RhdGU6IENhbXBhaWduU3RhdGUpID0+IHRoaXMucmVuZGVyKHN0YXRlKSk7XG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICB0aGlzLnNpbS5vbignZW5jb3VudGVyJywgKGVuYzogRW5jb3VudGVyRXZlbnQpID0+IHRoaXMucmVuZGVyRW5jb3VudGVyKGVuYykpO1xuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAobmFtZTogc3RyaW5nKSA9PiB0aGlzLmF1ZGlvLnBsYXlTZngobmFtZSkpO1xuICAgIHRoaXMuc2ltLm9uKCdlbmQnLCAoc3RhdGU6IENhbXBhaWduU3RhdGUpID0+IHRoaXMucmVuZGVyRW5kU2NyZWVuKHN0YXRlKSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RCYW5uZXIudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lb3V0ICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICB9LCA0MjAwKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5jb3VudGVyKGVuYzogRW5jb3VudGVyRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLmVuY1RhZy5jbGFzc05hbWUgPSAnZW5jb3VudGVyLXRhZyc7XG4gICAgaWYgKGVuYy5raW5kID09PSAnbW9uc29vbicpIHtcbiAgICAgIHRoaXMuZW5jVGFnLmNsYXNzTGlzdC5hZGQoJ21vbnNvb24nKTtcbiAgICAgIHRoaXMuZW5jVGFnLnRleHRDb250ZW50ID0gJ01vbnNvb24gRGlzcnVwdGlvbic7XG4gICAgfSBlbHNlIGlmIChlbmMua2luZCA9PT0gJ3ZpbGxhZ2UnKSB7XG4gICAgICB0aGlzLmVuY1RhZy5jbGFzc0xpc3QuYWRkKCd2aWxsYWdlJyk7XG4gICAgICB0aGlzLmVuY1RhZy50ZXh0Q29udGVudCA9ICdWaWxsYWdlIEtoYWRpIE5ldHdvcmsnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuY1RhZy50ZXh0Q29udGVudCA9ICdQb2xpY2UgQmxvY2thZGUgXHUwMEI3IFNhdHlhZ3JhaGEgVGVzdCc7XG4gICAgfVxuXG4gICAgdGhpcy5lbmNUaXRsZS50ZXh0Q29udGVudCA9IGVuYy50aXRsZTtcbiAgICB0aGlzLmVuY0Rlc2MudGV4dENvbnRlbnQgPSBlbmMuZGVzY3JpcHRpb247XG4gICAgdGhpcy5lbmNDaG9pY2VzLmlubmVySFRNTCA9ICcnO1xuXG4gICAgZm9yIChjb25zdCBjaG9pY2Ugb2YgZW5jLmNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdjaG9pY2UtYnRuJztcbiAgICAgIGNvbnN0IGxvY2tlZCA9IEJvb2xlYW4oY2hvaWNlLnJlcXVpcmVzU2NvdXQgJiYgIXRoaXMuc2ltLnN0YXRlLnNjb3V0QWN0aXZlKTtcbiAgICAgIGJ0bi5kaXNhYmxlZCA9IGxvY2tlZDtcbiAgICAgIGlmIChsb2NrZWQpIGJ0bi5zdHlsZS5vcGFjaXR5ID0gJzAuNSc7XG5cbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLWxhYmVsXCI+JHtjaG9pY2UubGFiZWx9JHtsb2NrZWQgPyAnIChObyBTY291dCBBaGVhZCknIDogJyd9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj4ke2Nob2ljZS5oaW50fTwvc3Bhbj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zaW0ucmVzb2x2ZUNob2ljZShjaG9pY2UuaWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmVuY0Nob2ljZXMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZFNjcmVlbihzOiBDYW1wYWlnblN0YXRlKTogdm9pZCB7XG4gICAgaWYgKHMuc2NyZWVuID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMuZW5kVGFnLmNsYXNzTmFtZSA9ICdlbmNvdW50ZXItdGFnIHZpbGxhZ2UnO1xuICAgICAgdGhpcy5lbmRUYWcudGV4dENvbnRlbnQgPSAnRGFuZGkgU2Vhc2hvcmUgUmVhY2hlZCBcdTAwQjcgQXByaWwgMTkzMCc7XG4gICAgICBjb25zdCBzdHJvbmdXaW4gPSBzLnByZXNzID49IDY1ICYmIHMua2hhZGkgPj0gNTU7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gc3Ryb25nV2luXG4gICAgICAgID8gJ1RoZSBTYWx0IE1vbm9wb2x5IElzIEJyb2tlbiEnXG4gICAgICAgIDogJ0RhbmRpIFJlYWNoZWQgQWdhaW5zdCB0aGUgT2Rkcyc7XG4gICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPSBzdHJvbmdXaW5cbiAgICAgICAgPyAnWW91ciBjb2x1bW4gd2FkZXMgdG8gdGhlIGNvYXN0YWwgZmxhdHMgYW5kIGxpZnRzIG5hdHVyYWwgc2VhIHNhbHQgaW50byB0aGUgbW9ybmluZyBhaXIuIFBhcmFsbGVsIHZpbGxhZ2Uga2hhZGkgbG9vbXMgYW5kIHVuYnJva2VuIG5vbnZpb2xlbnQgZGlzY2lwbGluZSBoYXZlIHNwYXJrZWQgYSBuYXRpb253aWRlIGF3YWtlbmluZyBhbmQgY2FwdHVyZWQgdGhlIHdvcmxkXHUyMDE5cyBjb25zY2llbmNlLidcbiAgICAgICAgOiAnWW91ciBvcmdhbml6ZXJzIHJlYWNoZWQgdGhlIERhbmRpIHNlYXNob3JlIGFuZCBnYXRoZXJlZCBuYXR1cmFsIHNlYSBzYWx0LiBTdHJlbmd0aGVuaW5nIHZpbGxhZ2Ugc3Bpbm5pbmcgY2lyY2xlcyBhbmQgaG9sZGluZyBkaXNjaXBsaW5lIHRocm91Z2ggcG9saWNlIGJsb2NrYWRlcyB3aWxsIGFtcGxpZnkgZ2xvYmFsIHN1cHBvcnQgZXZlbiBmdXJ0aGVyLic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kVGFnLmNsYXNzTmFtZSA9ICdlbmNvdW50ZXItdGFnJztcbiAgICAgIHRoaXMuZW5kVGFnLnRleHRDb250ZW50ID0gJ0NhbXBhaWduIEhhbHRlZCc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ1RoZSBNYXJjaCBDb3VsZCBOb3QgQ29udGludWUnO1xuICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID0gcy5kZWZlYXRSZWFzb247XG4gICAgfVxuXG4gICAgdGhpcy5lbmRTdW1tYXJ5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj48ZGl2IGNsYXNzPVwic3VtbWFyeS1sYWJlbFwiPkRpc3RhbmNlIENvdmVyZWQ8L2Rpdj48ZGl2IGNsYXNzPVwic3VtbWFyeS12YWxcIj4ke01hdGgucm91bmQocy5taWxlcyl9IC8gMjQwIG1pPC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1jZWxsXCI+PGRpdiBjbGFzcz1cInN1bW1hcnktbGFiZWxcIj5HbG9iYWwgUHJlc3MgUHJlc3N1cmU8L2Rpdj48ZGl2IGNsYXNzPVwic3VtbWFyeS12YWxcIj4ke01hdGgucm91bmQocy5wcmVzcyl9JTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPjxkaXYgY2xhc3M9XCJzdW1tYXJ5LWxhYmVsXCI+S2hhZGkgQ2xvdGggQm95Y290dDwvZGl2PjxkaXYgY2xhc3M9XCJzdW1tYXJ5LXZhbFwiPiR7TWF0aC5yb3VuZChzLmtoYWRpKX0lICgke3Muc3Bpbm5pbmdDaXJjbGVzfSBDaXJjbGVzKTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPjxkaXYgY2xhc3M9XCJzdW1tYXJ5LWxhYmVsXCI+Q29hbGl0aW9uICZhbXA7IERpc2NpcGxpbmU8L2Rpdj48ZGl2IGNsYXNzPVwic3VtbWFyeS12YWxcIj4ke3MuY29hbGl0aW9ufSBcdTAwQjcgJHtNYXRoLnJvdW5kKHMuZGlzY2lwbGluZSl9JTwvZGl2PjwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHM6IENhbXBhaWduU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBzaG93SHVkID0gcy5zY3JlZW4gPT09ICdwbGF5aW5nJyB8fCBzLnNjcmVlbiA9PT0gJ3BhdXNlZCcgfHwgcy5zY3JlZW4gPT09ICdlbmNvdW50ZXInO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzaG93SHVkKTtcbiAgICB0aGlzLmJvdHRvbURvY2suY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNob3dIdWQpO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgcy5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMuZW5jb3VudGVyT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzLnNjcmVlbiAhPT0gJ2VuY291bnRlcicpO1xuICAgIHRoaXMuZ3VpZGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHMuc2NyZWVuICE9PSAncGF1c2VkJyk7XG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHMuc2NyZWVuICE9PSAndmljdG9yeScgJiYgcy5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgLy8gV2F5cG9pbnQgJiBSb3V0ZSBoZWFkZXJcbiAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIE1hdGgubWF4KDAsIChzLm1pbGVzIC8gcy50YXJnZXRNaWxlcykgKiAxMDApKTtcbiAgICBjb25zdCB3cCA9IFdBWVBPSU5UU1tzLmN1cnJlbnRXYXlwb2ludEluZGV4XSA/PyBXQVlQT0lOVFNbMF07XG4gICAgdGhpcy5yb3V0ZVN0YWdlTGFiZWwudGV4dENvbnRlbnQgPSBgJHt3cC5yZWdpb259IFx1MjE5MiBEYW5kaSBTZWFzaG9yZWA7XG4gICAgdGhpcy5kYXlNaWxlc0xhYmVsLnRleHRDb250ZW50ID0gYERheSAke3MuZGF5fSBcdTAwQjcgJHtNYXRoLmZsb29yKHMubWlsZXMpfSAvICR7cy50YXJnZXRNaWxlc30gbWlgO1xuICAgIHRoaXMud2F5cG9pbnRGaWxsLnN0eWxlLndpZHRoID0gYGNhbGMoKDEwMCUgLSAxMnB4KSAqICR7cGN0IC8gMTAwfSlgO1xuICAgIHRoaXMud2F5cG9pbnRNYXJrZXIuc3R5bGUubGVmdCA9IGBjYWxjKDZweCArICgxMDAlIC0gMTJweCkgKiAke3BjdCAvIDEwMH0pYDtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy53cE5vZGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLndwTm9kZXNbaV0uY2xhc3NMaXN0LnRvZ2dsZSgncmVhY2hlZCcsIGkgPD0gcy5jdXJyZW50V2F5cG9pbnRJbmRleCk7XG4gICAgfVxuXG4gICAgLy8gV2VhdGhlciAmIFNjb3V0IHBpbGxzXG4gICAgdGhpcy53ZWF0aGVyUGlsbC5jbGFzc05hbWUgPSAnd2VhdGhlci1waWxsJztcbiAgICBpZiAocy53ZWF0aGVyID09PSAnbW9uc29vbicpIHtcbiAgICAgIHRoaXMud2VhdGhlclBpbGwuY2xhc3NMaXN0LmFkZCgnbW9uc29vbicpO1xuICAgICAgdGhpcy53ZWF0aGVyUGlsbC50ZXh0Q29udGVudCA9ICdNb25zb29uIFJhaW4nO1xuICAgIH0gZWxzZSBpZiAocy53ZWF0aGVyID09PSAnaGVhdCcpIHtcbiAgICAgIHRoaXMud2VhdGhlclBpbGwudGV4dENvbnRlbnQgPSAnQ29hc3RhbCBIZWF0JztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy53ZWF0aGVyUGlsbC50ZXh0Q29udGVudCA9ICdDbGVhciBTa3knO1xuICAgIH1cbiAgICB0aGlzLnNjb3V0UGlsbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhcy5zY291dEFjdGl2ZSk7XG5cbiAgICAvLyA1IENpdmljIEdhdWdlc1xuICAgIGNvbnN0IG1vcmFsZUludCA9IE1hdGgucm91bmQocy5tb3JhbGUpO1xuICAgIGNvbnN0IGRpc2NJbnQgPSBNYXRoLnJvdW5kKHMuZGlzY2lwbGluZSk7XG4gICAgY29uc3QgcmF0aW9uc0ludCA9IE1hdGguY2VpbChzLnJhdGlvbnMpO1xuICAgIGNvbnN0IGtoYWRpSW50ID0gTWF0aC5yb3VuZChzLmtoYWRpKTtcbiAgICBjb25zdCBwcmVzc0ludCA9IE1hdGgucm91bmQocy5wcmVzcyk7XG5cbiAgICB0aGlzLnZhbE1vcmFsZS50ZXh0Q29udGVudCA9IGAke21vcmFsZUludH1gO1xuICAgIHRoaXMuYmFyTW9yYWxlLnN0eWxlLndpZHRoID0gYCR7bW9yYWxlSW50fSVgO1xuICAgIHRoaXMuY2FyZE1vcmFsZS5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBtb3JhbGVJbnQgPD0gMjUpO1xuXG4gICAgdGhpcy52YWxEaXNjaXBsaW5lLnRleHRDb250ZW50ID0gYCR7ZGlzY0ludH1gO1xuICAgIHRoaXMuYmFyRGlzY2lwbGluZS5zdHlsZS53aWR0aCA9IGAke2Rpc2NJbnR9JWA7XG4gICAgdGhpcy5jYXJkRGlzY2lwbGluZS5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBkaXNjSW50IDw9IDI1KTtcblxuICAgIHRoaXMudmFsUmF0aW9ucy50ZXh0Q29udGVudCA9IGAke3JhdGlvbnNJbnR9IGRgO1xuICAgIHRoaXMuYmFyUmF0aW9ucy5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgKHMucmF0aW9ucyAvIHMubWF4UmF0aW9ucykgKiAxMDApfSVgO1xuICAgIHRoaXMuY2FyZFJhdGlvbnMuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgcy5yYXRpb25zIDw9IDMpO1xuXG4gICAgdGhpcy52YWxLaGFkaS50ZXh0Q29udGVudCA9IGAke2toYWRpSW50fSVgO1xuICAgIHRoaXMuYmFyS2hhZGkuc3R5bGUud2lkdGggPSBgJHtraGFkaUludH0lYDtcblxuICAgIHRoaXMudmFsUHJlc3MudGV4dENvbnRlbnQgPSBgJHtwcmVzc0ludH0lIFx1MDBCNyAke3MuY29hbGl0aW9ufWA7XG4gICAgdGhpcy5iYXJQcmVzcy5zdHlsZS53aWR0aCA9IGAke3ByZXNzSW50fSVgO1xuXG4gICAgLy8gUGFjZSBidXR0b25zXG4gICAgdGhpcy5idG5TdGVhZHkuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgcy5wYWNlID09PSAnc3RlYWR5Jyk7XG4gICAgdGhpcy5idG5Ccmlzay5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLnBhY2UgPT09ICdicmlzaycpO1xuICAgIHRoaXMuYnRuQ2FtcC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLnBhY2UgPT09ICdjYW1wJyk7XG5cbiAgICAvLyBMb2dpc3RpY3MgYnV0dG9uc1xuICAgIHRoaXMuYnRuU2NvdXQuZGlzYWJsZWQgPSBzLnNjb3V0QWN0aXZlIHx8IHMuc2NvdXRDb29sZG93biA+IDAgfHwgcy5yYXRpb25zIDwgMjtcbiAgICB0aGlzLnN1YlNjb3V0LnRleHRDb250ZW50ID0gcy5zY291dEFjdGl2ZVxuICAgICAgPyAnU2FmZSBDYW1wIFJlYWR5J1xuICAgICAgOiBzLnNjb3V0Q29vbGRvd24gPiAwXG4gICAgICAgID8gYFJlYWR5IGluICR7TWF0aC5jZWlsKHMuc2NvdXRDb29sZG93bil9c2BcbiAgICAgICAgOiAnU2FmZSBDYW1wICgtMiBSKSc7XG5cbiAgICB0aGlzLmJ0bkZvcmFnZS5kaXNhYmxlZCA9IHMuZm9yYWdlQ29vbGRvd24gPiAwO1xuICAgIHRoaXMuc3ViRm9yYWdlLnRleHRDb250ZW50ID1cbiAgICAgIHMuZm9yYWdlQ29vbGRvd24gPiAwID8gYFJlYWR5IGluICR7TWF0aC5jZWlsKHMuZm9yYWdlQ29vbGRvd24pfXNgIDogJytWaWxsYWdlIEdyYWluJztcblxuICAgIC8vIEtoYWRpIExvb20gY29udHJvbHNcbiAgICBjb25zdCBkYWlseVJhdGUgPSBNYXRoLnJvdW5kKCgxLjIgKyBzLnNwaW5uaW5nQ2lyY2xlcyAqIDEuNDUpICogMTApIC8gMTA7XG4gICAgdGhpcy5sb29tUmF0ZUxhYmVsLnRleHRDb250ZW50ID0gYCR7cy5zcGlubmluZ0NpcmNsZXN9IENpcmNsZSR7cy5zcGlubmluZ0NpcmNsZXMgPT09IDEgPyAnJyA6ICdzJ30gXHUwMEI3ICske2RhaWx5UmF0ZX0lL2RgO1xuICAgIHRoaXMuY2hhcmtoYUljb24uc3R5bGUudHJhbnNmb3JtID0gYHJvdGF0ZSgke3Mud2hlZWxBbmdsZX1kZWcpYDtcblxuICAgIHRoaXMuYnRuTmV3Q2lyY2xlLmRpc2FibGVkID0gcy5zcGlubmluZ0NpcmNsZXMgPj0gcy5tYXhDaXJjbGVzIHx8IHMucmF0aW9ucyA8IDI7XG4gICAgdGhpcy5zdWJDaXJjbGUudGV4dENvbnRlbnQgPVxuICAgICAgcy5zcGlubmluZ0NpcmNsZXMgPj0gcy5tYXhDaXJjbGVzXG4gICAgICAgID8gJ05ldHdvcmsgQ29tcGxldGUgKE1heCA4KSdcbiAgICAgICAgOiAnU2VjcmV0IEhvbWUgTG9vbSAoLTIgUiknO1xuXG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnTXV0ZWQnIDogJ1NvdW5kJztcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB0eXBlIHsgQ2FtcGFpZ25TaW0gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBNYXJjaEF1ZGlvIH0gZnJvbSAnLi4vc3lzdGVtcy9hdWRpbyc7XG5cbmludGVyZmFjZSBBbmltTWV0YSB7XG4gIG9yaWdpbjogW251bWJlciwgbnVtYmVyXTtcbiAgY3ljbGVTZWNvbmRzOiBudW1iZXI7XG4gIHN0cmlkZUhlaWdodHM6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENvbXBhbmlvbkFjdG9yIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBraW5kOiAnbWFyY2hlcicgfCAnd29tYW4nO1xuICBvZmZzZXRYOiBudW1iZXI7XG4gIG9mZnNldFk6IG51bWJlcjtcbiAgbWluQ29hbGl0aW9uOiBudW1iZXI7XG4gIGN1cnJlbnRTdGF0ZTogJ3dhbGsnIHwgJ2lkbGUnO1xufVxuXG5pbnRlcmZhY2UgUmFpbkRyb3Age1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbGVuOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXJjaFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBDYW1wYWlnblNpbTtcbiAgcHJpdmF0ZSBhdWRpbyE6IE1hcmNoQXVkaW87XG4gIHByaXZhdGUgb25SZWFkeUNhbGxiYWNrPzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIHNreUZhciE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIGRhbmRpU2VhITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgdmlsbGFnZXNNaWQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSByb2FkR3JvdW5kITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG5cbiAgcHJpdmF0ZSBvcmdhbml6ZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIG9yZ2FuaXplclN0YXRlOiAnd2FsaycgfCAnaWRsZScgPSAnd2Fsayc7XG4gIHByaXZhdGUgY29tcGFuaW9uczogQ29tcGFuaW9uQWN0b3JbXSA9IFtdO1xuXG4gIHByaXZhdGUgYmxvY2thZGVHcm91cCE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYmFycmljYWRlU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNvbnN0YWJsZUEhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIGNvbnN0YWJsZUIhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuXG4gIHByaXZhdGUgd2VhdGhlck92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHJhaW5HcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjYW1wR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgZHVzdEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGtoYWRpQmFkZ2VzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuXG4gIHByaXZhdGUgcmFpbkRyb3BzOiBSYWluRHJvcFtdID0gW107XG4gIHByaXZhdGUgZHVzdFBhcnRpY2xlczogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdng6IG51bWJlcjsgdnk6IG51bWJlcjsgbGlmZTogbnVtYmVyOyBtYXhMaWZlOiBudW1iZXIgfT4gPSBbXTtcbiAgcHJpdmF0ZSBkdXN0VGltZXIgPSAwO1xuICBwcml2YXRlIHdvcmxkU2Nyb2xsID0gMDtcbiAgcHJpdmF0ZSBhbmltTWV0YXM6IFJlY29yZDxzdHJpbmcsIEFuaW1NZXRhPiA9IHt9O1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXJjaFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU3lzdGVtcyhzaW06IENhbXBhaWduU2ltLCBhdWRpbzogTWFyY2hBdWRpbywgb25SZWFkeTogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLm9uUmVhZHlDYWxsYmFjayA9IG9uUmVhZHk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICB0aGlzLmxvYWQub24oJ3Byb2dyZXNzJywgKHZhbDogbnVtYmVyKSA9PiB7XG4gICAgICBpZiAoc3RhcnRCdG4gJiYgc3RhcnRCdG4uZGlzYWJsZWQpIHtcbiAgICAgICAgc3RhcnRCdG4udGV4dENvbnRlbnQgPSBgUHJlcGFyaW5nIHRoZSBSb2FkXHUyMDI2ICR7TWF0aC5yb3VuZCh2YWwgKiAxMDApfSVgO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5sb2FkLmltYWdlKCdndWphcmF0X3NreV9mYXInLCAnYXNzZXRzL2JhY2tncm91bmRzL2d1amFyYXRfc2t5X2Zhci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2d1amFyYXRfdmlsbGFnZXNfbWlkJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9ndWphcmF0X3ZpbGxhZ2VzX21pZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2d1amFyYXRfcm9hZF9ncm91bmQnLCAnYXNzZXRzL2JhY2tncm91bmRzL2d1amFyYXRfcm9hZF9ncm91bmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkYW5kaV9zZWFzaG9yZV9iZycsICdhc3NldHMvYmFja2dyb3VuZHMvZGFuZGlfc2Vhc2hvcmVfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaGFya2hhX3doZWVsJywgJ2Fzc2V0cy9zcHJpdGVzL2NoYXJraGFfd2hlZWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYXJyaWNhZGUnLCAnYXNzZXRzL3Nwcml0ZXMvYmFycmljYWRlLnBuZycpO1xuXG4gICAgLy8gTG9hZCBhbmltYXRlZCBjaGFyYWN0ZXIgcGFja3NcbiAgICB0aGlzLmxvYWQucGFjaygnb3JnYW5pemVyX3dhbGtfcGFjaycsICdhc3NldHMvb3JnYW5pemVyX3dhbGsvcGFjay5qc29uJyk7XG4gICAgdGhpcy5sb2FkLnBhY2soJ29yZ2FuaXplcl9pZGxlX3BhY2snLCAnYXNzZXRzL29yZ2FuaXplcl9pZGxlL3BhY2suanNvbicpO1xuICAgIHRoaXMubG9hZC5wYWNrKCdtYXJjaGVyX3dhbGtfcGFjaycsICdhc3NldHMvbWFyY2hlcl93YWxrL3BhY2suanNvbicpO1xuICAgIHRoaXMubG9hZC5wYWNrKCdtYXJjaGVyX2lkbGVfcGFjaycsICdhc3NldHMvbWFyY2hlcl9pZGxlL3BhY2suanNvbicpO1xuICAgIHRoaXMubG9hZC5wYWNrKCd3b21hbl93YWxrX3BhY2snLCAnYXNzZXRzL3dvbWFuX3dhbGsvcGFjay5qc29uJyk7XG4gICAgdGhpcy5sb2FkLnBhY2soJ2NvbnN0YWJsZV9pZGxlX3BhY2snLCAnYXNzZXRzL2NvbnN0YWJsZV9pZGxlL3BhY2suanNvbicpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlYWRBbmltTWV0YWRhdGEoKTtcblxuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIDEuIFBhcmFsbGF4IEJhY2tncm91bmQgTGF5ZXJzXG4gICAgdGhpcy5za3lGYXIgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIHcsIGgsICdndWphcmF0X3NreV9mYXInKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG4gICAgdGhpcy5kYW5kaVNlYSA9IHRoaXMuYWRkLnRpbGVTcHJpdGUoMCwgMCwgdywgaCwgJ2RhbmRpX3NlYXNob3JlX2JnJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDEpLnNldEFscGhhKDApO1xuICAgIHRoaXMudmlsbGFnZXNNaWQgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIHcsIGgsICdndWphcmF0X3ZpbGxhZ2VzX21pZCcpLnNldE9yaWdpbigwLCAwKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnJvYWRHcm91bmQgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIHcsIGgsICdndWphcmF0X3JvYWRfZ3JvdW5kJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDMpO1xuXG4gICAgLy8gU3VidGxlIGZsb2F0aW5nIGNoYXJraGEgYmFkZ2VzIGFsb25nIHBhc3NpbmcgdmlsbGFnZSBsYXllclxuICAgIHRoaXMua2hhZGlCYWRnZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY2hhcmtoYV93aGVlbCcpLnNldERlcHRoKDQpLnNldEFscGhhKDApO1xuICAgICAgdGhpcy5raGFkaUJhZGdlcy5wdXNoKGJhZGdlKTtcbiAgICB9XG5cbiAgICAvLyBXYXJtIGNhbXBmaXJlIGR1c2sgZ2xvdyAodmlzaWJsZSBvbmx5IGR1cmluZyBDYW1wICYgUmVzdClcbiAgICB0aGlzLmNhbXBHbG93ID0gdGhpcy5hZGQuY2lyY2xlKHcgKiAwLjQ0LCBoICogMC43MiwgOTAsIDB4ZjJhMTQxLCAwKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIDIuIER1c3QgcGFydGljbGVzIGJlbmVhdGggc2FuZGFsc1xuICAgIHRoaXMuZHVzdEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcblxuICAgIC8vIDMuIE1hcmNoaW5nIENvbHVtbiAoQ29tcGFuaW9ucyArIExlYWQgT3JnYW5pemVyKVxuICAgIHRoaXMuY29tcGFuaW9ucyA9IFtdO1xuICAgIGNvbnN0IGNvbXBhbmlvblNwZWNzOiBBcnJheTx7IGtpbmQ6ICdtYXJjaGVyJyB8ICd3b21hbic7IGR4OiBudW1iZXI7IGR5OiBudW1iZXI7IG1pbkNvYWxpdGlvbjogbnVtYmVyIH0+ID0gW1xuICAgICAgeyBraW5kOiAnd29tYW4nLCBkeDogLTgyLCBkeTogLTYsIG1pbkNvYWxpdGlvbjogMCB9LFxuICAgICAgeyBraW5kOiAnbWFyY2hlcicsIGR4OiAtMTQ4LCBkeTogNCwgbWluQ29hbGl0aW9uOiAwIH0sXG4gICAgICB7IGtpbmQ6ICd3b21hbicsIGR4OiAtMjE4LCBkeTogLTgsIG1pbkNvYWxpdGlvbjogMTEwIH0sXG4gICAgICB7IGtpbmQ6ICdtYXJjaGVyJywgZHg6IC0yODIsIGR5OiA2LCBtaW5Db2FsaXRpb246IDE1NSB9LFxuICAgICAgeyBraW5kOiAnd29tYW4nLCBkeDogLTM0OCwgZHk6IC00LCBtaW5Db2FsaXRpb246IDIxMCB9LFxuICAgICAgeyBraW5kOiAnbWFyY2hlcicsIGR4OiAtNDEyLCBkeTogNSwgbWluQ29hbGl0aW9uOiAyNzAgfSxcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCBzcGVjIG9mIGNvbXBhbmlvblNwZWNzKSB7XG4gICAgICBjb25zdCBpbml0QW5pbSA9IHNwZWMua2luZCA9PT0gJ3dvbWFuJyA/ICd3b21hbl93YWxrJyA6ICdtYXJjaGVyX3dhbGsnO1xuICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGQuc3ByaXRlKDAsIDAsIGAke2luaXRBbmltfV9fZjAwMGApLnNldERlcHRoKDYgKyAoc3BlYy5keSA+IDAgPyAxIDogMCkpO1xuICAgICAgdGhpcy5hcHBseUFuaW0oc3ByLCBpbml0QW5pbSk7XG4gICAgICB0aGlzLmNvbXBhbmlvbnMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICBraW5kOiBzcGVjLmtpbmQsXG4gICAgICAgIG9mZnNldFg6IHNwZWMuZHgsXG4gICAgICAgIG9mZnNldFk6IHNwZWMuZHksXG4gICAgICAgIG1pbkNvYWxpdGlvbjogc3BlYy5taW5Db2FsaXRpb24sXG4gICAgICAgIGN1cnJlbnRTdGF0ZTogJ3dhbGsnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5vcmdhbml6ZXIgPSB0aGlzLmFkZC5zcHJpdGUoMCwgMCwgJ29yZ2FuaXplcl93YWxrX19mMDAwJykuc2V0RGVwdGgoOCk7XG4gICAgdGhpcy5vcmdhbml6ZXJTdGF0ZSA9ICd3YWxrJztcbiAgICB0aGlzLmFwcGx5QW5pbSh0aGlzLm9yZ2FuaXplciwgJ29yZ2FuaXplcl93YWxrJyk7XG5cbiAgICAvLyA0LiBQb2xpY2UgQmxvY2thZGUgKFRpbWJlciBCYXJyaWNhZGUgKyAyIENvbnN0YWJsZXMgZmFjaW5nIGxlZnQpXG4gICAgdGhpcy5ibG9ja2FkZUdyb3VwID0gdGhpcy5hZGQuY29udGFpbmVyKHcgKyAyMjAsIDApLnNldERlcHRoKDkpO1xuICAgIHRoaXMuYmFycmljYWRlU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoLTMyLCAwLCAnYmFycmljYWRlJykuc2V0T3JpZ2luKDAuNSwgMC45Mikuc2V0U2NhbGUoMC41NCk7XG4gICAgdGhpcy5jb25zdGFibGVBID0gdGhpcy5hZGQuc3ByaXRlKDM2LCA0LCAnY29uc3RhYmxlX2lkbGVfX2YwMDAnKTtcbiAgICB0aGlzLmFwcGx5QW5pbSh0aGlzLmNvbnN0YWJsZUEsICdjb25zdGFibGVfaWRsZScpO1xuICAgIHRoaXMuY29uc3RhYmxlQiA9IHRoaXMuYWRkLnNwcml0ZSg5NiwgLTgsICdjb25zdGFibGVfaWRsZV9fZjAwMCcpO1xuICAgIHRoaXMuYXBwbHlBbmltKHRoaXMuY29uc3RhYmxlQiwgJ2NvbnN0YWJsZV9pZGxlJyk7XG4gICAgdGhpcy5ibG9ja2FkZUdyb3VwLmFkZChbdGhpcy5iYXJyaWNhZGVTcHJpdGUsIHRoaXMuY29uc3RhYmxlQiwgdGhpcy5jb25zdGFibGVBXSk7XG5cbiAgICAvLyA1LiBXZWF0aGVyIEF0bW9zcGhlcmUgVGludCAmIE1vbnNvb24gUmFpbiBMYXllclxuICAgIHRoaXMud2VhdGhlck92ZXJsYXkgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB3LCBoLCAweDFkMzE0YSwgMClcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXREZXB0aCgxMik7XG4gICAgdGhpcy5yYWluR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEzKTtcblxuICAgIHRoaXMuaW5pdFJhaW5Ecm9wcyh3LCBoKTtcblxuICAgIC8vIERpcmVjdCBjYW52YXMgdGFwIGludGVyYWN0aW9uOiBnZW50bGUga2hhZGkgc3BpbiBwdWxzZSBvbiBjbGljay90YXBcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLnNwaW5XaGVlbCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gTGlzdGVuIGZvciBzcGluUHVsc2UgdG8gc3BhcmtsZSBhIGtoYWRpIGljb24gYWJvdmUgdGhlIG9yZ2FuaXplclxuICAgIHRoaXMuc2ltLm9uKCdzcGluUHVsc2UnLCB0aGlzLm9uU3BpblB1bHNlLCB0aGlzKTtcblxuICAgIHRoaXMuaGFuZGxlUmVzaXplKHRoaXMuc2NhbGUuZ2FtZVNpemUpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdGhpcy5oYW5kbGVSZXNpemUoZ2FtZVNpemUpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgICB0aGlzLnNpbS5vZmYoJ3NwaW5QdWxzZScsIHRoaXMub25TcGluUHVsc2UsIHRoaXMpO1xuICAgIH0pO1xuXG4gICAgaWYgKHRoaXMub25SZWFkeUNhbGxiYWNrKSB7XG4gICAgICB0aGlzLm9uUmVhZHlDYWxsYmFjaygpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVhZEFuaW1NZXRhZGF0YSgpOiB2b2lkIHtcbiAgICBjb25zdCBrZXlzID0gW1xuICAgICAgJ29yZ2FuaXplcl93YWxrJyxcbiAgICAgICdvcmdhbml6ZXJfaWRsZScsXG4gICAgICAnbWFyY2hlcl93YWxrJyxcbiAgICAgICdtYXJjaGVyX2lkbGUnLFxuICAgICAgJ3dvbWFuX3dhbGsnLFxuICAgICAgJ2NvbnN0YWJsZV9pZGxlJyxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgayBvZiBrZXlzKSB7XG4gICAgICBjb25zdCBqc29uID0gdGhpcy5jYWNoZS5qc29uLmdldChgJHtrfV9fYW5pbXNgKSBhc1xuICAgICAgICB8IHsgb3JpZ2luPzogW251bWJlciwgbnVtYmVyXTsgY3ljbGVTZWNvbmRzPzogbnVtYmVyOyBzdHJpZGVIZWlnaHRzPzogbnVtYmVyIH1cbiAgICAgICAgfCB1bmRlZmluZWQ7XG4gICAgICB0aGlzLmFuaW1NZXRhc1trXSA9IHtcbiAgICAgICAgb3JpZ2luOiBqc29uPy5vcmlnaW4gPz8gWzAuNSwgMC45Nl0sXG4gICAgICAgIGN5Y2xlU2Vjb25kczoganNvbj8uY3ljbGVTZWNvbmRzID8/IDAuOTUsXG4gICAgICAgIHN0cmlkZUhlaWdodHM6IGpzb24/LnN0cmlkZUhlaWdodHMgPz8gMC45LFxuICAgICAgfTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFwcGx5QW5pbShzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUsIGtleTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGFzW2tleV0gPz8geyBvcmlnaW46IFswLjUsIDAuOTZdLCBjeWNsZVNlY29uZHM6IDAuOTUsIHN0cmlkZUhlaWdodHM6IDAuOSB9O1xuICAgIHNwcml0ZS5zZXRPcmlnaW4obWV0YS5vcmlnaW5bMF0sIG1ldGEub3JpZ2luWzFdKTtcbiAgICBpZiAodGhpcy5hbmltcy5leGlzdHMoa2V5KSkge1xuICAgICAgc3ByaXRlLnBsYXkoa2V5LCB0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGluaXRSYWluRHJvcHModzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnJhaW5Ecm9wcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgOTU7IGkrKykge1xuICAgICAgdGhpcy5yYWluRHJvcHMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiAodyArIDE2MCksXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBoLFxuICAgICAgICBsZW46IDE0ICsgTWF0aC5yYW5kb20oKSAqIDE0LFxuICAgICAgICBzcGVlZDogNDQwICsgTWF0aC5yYW5kb20oKSAqIDI0MCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25TcGluUHVsc2UoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLm9yZ2FuaXplcikgcmV0dXJuO1xuICAgIGNvbnN0IHB1bHNlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLm9yZ2FuaXplci54ICsgMTIsIHRoaXMub3JnYW5pemVyLnkgLSAxMjUgKiB0aGlzLm9yZ2FuaXplci5zY2FsZVksICdjaGFya2hhX3doZWVsJylcbiAgICAgIC5zZXREZXB0aCgxNClcbiAgICAgIC5zZXRTY2FsZSgwLjE4KVxuICAgICAgLnNldEFscGhhKDAuOTUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBwdWxzZSxcbiAgICAgIHk6IHB1bHNlLnkgLSA0MixcbiAgICAgIGFuZ2xlOiAxNDAsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA2MjAsXG4gICAgICBlYXNlOiAnQ3ViaWMuT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHB1bHNlLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVzaXplKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IE1hdGgubWF4KDMyMCwgZ2FtZVNpemUud2lkdGgpO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCgyNDAsIGdhbWVTaXplLmhlaWdodCk7XG5cbiAgICAvLyBTY2FsZSBiYWNrZ3JvdW5kcyBzbyAxMDI0cHgtdGFsbCB0ZXh0dXJlcyBmaWxsIHZpZXdwb3J0IGhlaWdodCBjbGVhbmx5XG4gICAgY29uc3QgYmdTY2FsZSA9IGggLyAxMDI0O1xuICAgIGNvbnN0IHRpbGVXID0gTWF0aC5jZWlsKHcgLyBiZ1NjYWxlKSArIDI7XG5cbiAgICB0aGlzLnNreUZhci5zZXRQb3NpdGlvbigwLCAwKS5zZXRTaXplKHRpbGVXLCAxMDI0KS5zZXRTY2FsZShiZ1NjYWxlKTtcbiAgICB0aGlzLmRhbmRpU2VhLnNldFBvc2l0aW9uKDAsIDApLnNldFNpemUodGlsZVcsIDEwMjQpLnNldFNjYWxlKGJnU2NhbGUpO1xuICAgIHRoaXMudmlsbGFnZXNNaWQuc2V0UG9zaXRpb24oMCwgMCkuc2V0U2l6ZSh0aWxlVywgMTAyNCkuc2V0U2NhbGUoYmdTY2FsZSk7XG4gICAgdGhpcy5yb2FkR3JvdW5kLnNldFBvc2l0aW9uKDAsIDApLnNldFNpemUodGlsZVcsIDEwMjQpLnNldFNjYWxlKGJnU2NhbGUpO1xuXG4gICAgdGhpcy53ZWF0aGVyT3ZlcmxheS5zZXRQb3NpdGlvbigwLCAwKS5zZXRTaXplKHcsIGgpO1xuXG4gICAgLy8gUm9hZCB3YWxraW5nIGJhc2VsaW5lIHNpdHMgc3F1YXJlbHkgb24gdGhlIG9jaHJlIGNvdW50cnkgcm9hZCBhYm92ZSB0aGUgYm90dG9tIGRvY2tcbiAgICBjb25zdCBpc1Nob3J0ID0gaCA8IDQ0MDtcbiAgICBjb25zdCByb2FkWSA9IGlzU2hvcnQgPyBoICogMC43NyA6IGggKiAwLjgxNTtcbiAgICBjb25zdCBjaGFyU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChoIC8gNzYwLCAwLjU2LCAxLjA1KTtcblxuICAgIGNvbnN0IG9yZ1ggPSB3ICogMC41NjtcbiAgICB0aGlzLm9yZ2FuaXplci5zZXRQb3NpdGlvbihvcmdYLCByb2FkWSkuc2V0U2NhbGUoY2hhclNjYWxlKTtcblxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvbXBhbmlvbnMpIHtcbiAgICAgIGMuc3ByaXRlXG4gICAgICAgIC5zZXRQb3NpdGlvbihvcmdYICsgYy5vZmZzZXRYICogY2hhclNjYWxlLCByb2FkWSArIGMub2Zmc2V0WSAqIGNoYXJTY2FsZSlcbiAgICAgICAgLnNldFNjYWxlKGNoYXJTY2FsZSAqIDAuOTYpO1xuICAgIH1cblxuICAgIHRoaXMuYmxvY2thZGVHcm91cC5zZXRTY2FsZShjaGFyU2NhbGUpO1xuICAgIHRoaXMuYmxvY2thZGVHcm91cC55ID0gcm9hZFk7XG4gICAgdGhpcy5jYW1wR2xvdy5zZXRQb3NpdGlvbihvcmdYIC0gNTUgKiBjaGFyU2NhbGUsIHJvYWRZIC0gMjYgKiBjaGFyU2NhbGUpO1xuXG4gICAgdGhpcy5pbml0UmFpbkRyb3BzKHcsIGgpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgY29uc3QgcyA9IHRoaXMuc2ltLnN0YXRlO1xuXG4gICAgLy8gQWR2YW5jZSBzaW11bGF0aW9uICYgYW1iaWVudCBhdWRpb1xuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIHRoaXMuYXVkaW8udXBkYXRlQW1iaWVudChkdCwgcyk7XG5cbiAgICAvLyBEZXRlcm1pbmUgc2Nyb2xsIHNwZWVkXG4gICAgbGV0IHNjcm9sbFNwZWVkID0gMDtcbiAgICBpZiAocy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHNjcm9sbFNwZWVkID0gNDg7IC8vIExpdmUgc3Ryb2xsaW5nIHdvcmxkIGJlaGluZCB0aXRsZVxuICAgIH0gZWxzZSBpZiAocy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgaWYgKHMucGFjZSA9PT0gJ3N0ZWFkeScpIHNjcm9sbFNwZWVkID0gNzY7XG4gICAgICBlbHNlIGlmIChzLnBhY2UgPT09ICdicmlzaycpIHNjcm9sbFNwZWVkID0gMTIyO1xuICAgICAgZWxzZSBzY3JvbGxTcGVlZCA9IDA7XG4gICAgICBpZiAocy53ZWF0aGVyID09PSAnbW9uc29vbicpIHNjcm9sbFNwZWVkICo9IDAuNzI7XG4gICAgfVxuXG4gICAgY29uc3QgaXNXYWxraW5nID0gc2Nyb2xsU3BlZWQgPiAxO1xuICAgIHRoaXMud29ybGRTY3JvbGwgKz0gc2Nyb2xsU3BlZWQgKiBkdDtcblxuICAgIC8vIFBhcmFsbGF4IHNjcm9sbGluZ1xuICAgIGNvbnN0IGJnU2NhbGUgPSB0aGlzLnNjYWxlLmhlaWdodCAvIDEwMjQ7XG4gICAgY29uc3QgaW52U2NhbGUgPSAxIC8gTWF0aC5tYXgoMC4yLCBiZ1NjYWxlKTtcbiAgICB0aGlzLnNreUZhci50aWxlUG9zaXRpb25YID0gdGhpcy53b3JsZFNjcm9sbCAqIDAuMTIgKiBpbnZTY2FsZTtcbiAgICB0aGlzLmRhbmRpU2VhLnRpbGVQb3NpdGlvblggPSB0aGlzLndvcmxkU2Nyb2xsICogMC4xNiAqIGludlNjYWxlO1xuICAgIHRoaXMudmlsbGFnZXNNaWQudGlsZVBvc2l0aW9uWCA9IHRoaXMud29ybGRTY3JvbGwgKiAwLjQ1ICogaW52U2NhbGU7XG4gICAgdGhpcy5yb2FkR3JvdW5kLnRpbGVQb3NpdGlvblggPSB0aGlzLndvcmxkU2Nyb2xsICogMS4wICogaW52U2NhbGU7XG5cbiAgICAvLyBTbW9vdGhseSB0cmFuc2l0aW9uIHRvIERhbmRpIFNlYXNob3JlIGJhY2tkcm9wIGZyb20gTWlsZSAyMTIgdG8gMjQwXG4gICAgY29uc3QgZGFuZGlBbHBoYSA9IFBoYXNlci5NYXRoLkNsYW1wKChzLm1pbGVzIC0gMjEyKSAvIDI2LCAwLCAxKTtcbiAgICB0aGlzLmRhbmRpU2VhLnNldEFscGhhKGRhbmRpQWxwaGEpO1xuICAgIHRoaXMudmlsbGFnZXNNaWQuc2V0QWxwaGEoMSAtIGRhbmRpQWxwaGEgKiAwLjg1KTtcbiAgICB0aGlzLnJvYWRHcm91bmQuc2V0QWxwaGEoMSAtIGRhbmRpQWxwaGEgKiAwLjQ1KTtcblxuICAgIC8vIFVwZGF0ZSBPcmdhbml6ZXIgYW5pbWF0aW9uICYgZ2FpdCB0aW1lU2NhbGVcbiAgICBjb25zdCB0YXJnZXRPcmdTdGF0ZTogJ3dhbGsnIHwgJ2lkbGUnID0gaXNXYWxraW5nID8gJ3dhbGsnIDogJ2lkbGUnO1xuICAgIGlmICh0aGlzLm9yZ2FuaXplclN0YXRlICE9PSB0YXJnZXRPcmdTdGF0ZSkge1xuICAgICAgdGhpcy5vcmdhbml6ZXJTdGF0ZSA9IHRhcmdldE9yZ1N0YXRlO1xuICAgICAgdGhpcy5hcHBseUFuaW0odGhpcy5vcmdhbml6ZXIsIHRhcmdldE9yZ1N0YXRlID09PSAnd2FsaycgPyAnb3JnYW5pemVyX3dhbGsnIDogJ29yZ2FuaXplcl9pZGxlJyk7XG4gICAgfVxuICAgIGlmICh0YXJnZXRPcmdTdGF0ZSA9PT0gJ3dhbGsnKSB7XG4gICAgICBjb25zdCBtZXRhID0gdGhpcy5hbmltTWV0YXNbJ29yZ2FuaXplcl93YWxrJ107XG4gICAgICBjb25zdCBvblNjcmVlbkggPSAyMDAgKiB0aGlzLm9yZ2FuaXplci5zY2FsZVk7XG4gICAgICBjb25zdCByYXRlID0gKHNjcm9sbFNwZWVkICogbWV0YS5jeWNsZVNlY29uZHMpIC8gKG1ldGEuc3RyaWRlSGVpZ2h0cyAqIE1hdGgubWF4KDgwLCBvblNjcmVlbkgpKTtcbiAgICAgIHRoaXMub3JnYW5pemVyLmFuaW1zLnRpbWVTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHJhdGUgKiAxLjQ1LCAwLjc1LCAxLjgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm9yZ2FuaXplci5hbmltcy50aW1lU2NhbGUgPSAxO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBDb21wYW5pb24gTWFyY2hlcnMgdmlzaWJpbGl0eSAmIGFuaW1hdGlvblxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvbXBhbmlvbnMpIHtcbiAgICAgIGNvbnN0IHZpc2libGUgPSBzLnNjcmVlbiA9PT0gJ3RpdGxlJyA/IGMubWluQ29hbGl0aW9uID09PSAwIDogcy5jb2FsaXRpb24gPj0gYy5taW5Db2FsaXRpb247XG4gICAgICBjLnNwcml0ZS5zZXRWaXNpYmxlKHZpc2libGUpO1xuICAgICAgaWYgKCF2aXNpYmxlKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgZGVzaXJlZDogJ3dhbGsnIHwgJ2lkbGUnID0gaXNXYWxraW5nID8gJ3dhbGsnIDogJ2lkbGUnO1xuICAgICAgaWYgKGMuY3VycmVudFN0YXRlICE9PSBkZXNpcmVkKSB7XG4gICAgICAgIGMuY3VycmVudFN0YXRlID0gZGVzaXJlZDtcbiAgICAgICAgaWYgKGMua2luZCA9PT0gJ21hcmNoZXInKSB7XG4gICAgICAgICAgdGhpcy5hcHBseUFuaW0oYy5zcHJpdGUsIGRlc2lyZWQgPT09ICd3YWxrJyA/ICdtYXJjaGVyX3dhbGsnIDogJ21hcmNoZXJfaWRsZScpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIFdvbWFuIG1hcmNoZXIgcGF1c2VzIGdyYWNlZnVsbHkgb24gZnJhbWUgMCB3aGVuIGlkbGVcbiAgICAgICAgICBpZiAoZGVzaXJlZCA9PT0gJ3dhbGsnKSB7XG4gICAgICAgICAgICB0aGlzLmFwcGx5QW5pbShjLnNwcml0ZSwgJ3dvbWFuX3dhbGsnKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYy5zcHJpdGUuYW5pbXMucGF1c2UoYy5zcHJpdGUuYW5pbXMuY3VycmVudEFuaW0/LmZyYW1lc1swXSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoZGVzaXJlZCA9PT0gJ3dhbGsnKSB7XG4gICAgICAgIGMuc3ByaXRlLmFuaW1zLnRpbWVTY2FsZSA9IHRoaXMub3JnYW5pemVyLmFuaW1zLnRpbWVTY2FsZSAqIDAuOTY7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnNwcml0ZS5hbmltcy50aW1lU2NhbGUgPSAxO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZsb2F0aW5nIHNwaW5uaW5nLXdoZWVsIGljb25zIG92ZXIgcGFzc2luZyB2aWxsYWdlcyB3aGVuIGNpcmNsZXMgPiAxXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IGFjdGl2ZUJhZGdlcyA9IE1hdGgubWluKHRoaXMua2hhZGlCYWRnZXMubGVuZ3RoLCBNYXRoLm1heCgwLCBzLnNwaW5uaW5nQ2lyY2xlcyAtIDEpKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMua2hhZGlCYWRnZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmtoYWRpQmFkZ2VzW2ldO1xuICAgICAgaWYgKGkgPCBhY3RpdmVCYWRnZXMgJiYgcy5zY3JlZW4gIT09ICd0aXRsZScgJiYgZGFuZGlBbHBoYSA8IDAuNykge1xuICAgICAgICBjb25zdCBzcGFuID0gdyArIDI2MDtcbiAgICAgICAgY29uc3QgYnggPSB3ICsgMTIwIC0gKCh0aGlzLndvcmxkU2Nyb2xsICogMC40NSArIGkgKiAoc3BhbiAvIGFjdGl2ZUJhZGdlcykpICUgc3Bhbik7XG4gICAgICAgIGIuc2V0UG9zaXRpb24oYngsIGggKiAwLjU2ICsgTWF0aC5zaW4odGhpcy53b3JsZFNjcm9sbCAqIDAuMDIgKyBpKSAqIDQpO1xuICAgICAgICBiLnNldFNjYWxlKDAuMTYgKiAoaCAvIDcyMCkpO1xuICAgICAgICBiLnNldEFuZ2xlKHMud2hlZWxBbmdsZSAqIDEuMik7XG4gICAgICAgIGIuc2V0QWxwaGEoMC44NiAqICgxIC0gZGFuZGlBbHBoYSkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYi5zZXRBbHBoYSgwKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQb2xpY2UgQmxvY2thZGUgc2xpZGUtaW4gd2hlbiBibG9ja2FkZSBlbmNvdW50ZXIgaXMgYWN0aXZlXG4gICAgY29uc3QgdGFyZ2V0QmxvY2tYID0gcy5ibG9ja2FkZVZpc2libGUgPyB0aGlzLm9yZ2FuaXplci54ICsgMTUwICogdGhpcy5vcmdhbml6ZXIuc2NhbGVYIDogdyArIDI2MDtcbiAgICB0aGlzLmJsb2NrYWRlR3JvdXAueCA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLmJsb2NrYWRlR3JvdXAueCwgdGFyZ2V0QmxvY2tYLCBNYXRoLm1pbigxLCBkdCAqIDcpKTtcblxuICAgIC8vIENhbXBmaXJlIGdsb3cgJiBXZWF0aGVyIHRpbnRcbiAgICBsZXQgdGFyZ2V0VGludENvbG9yID0gMHgxZDMxNGE7XG4gICAgbGV0IHRhcmdldFRpbnRBbHBoYSA9IDA7XG4gICAgaWYgKHMud2VhdGhlciA9PT0gJ21vbnNvb24nKSB7XG4gICAgICB0YXJnZXRUaW50Q29sb3IgPSAweDE4MmI0NDtcbiAgICAgIHRhcmdldFRpbnRBbHBoYSA9IDAuMjg7XG4gICAgfSBlbHNlIGlmIChzLnBhY2UgPT09ICdjYW1wJyAmJiBzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0YXJnZXRUaW50Q29sb3IgPSAweDNiMjIxMDtcbiAgICAgIHRhcmdldFRpbnRBbHBoYSA9IDAuMjI7XG4gICAgfSBlbHNlIGlmIChzLndlYXRoZXIgPT09ICdoZWF0Jykge1xuICAgICAgdGFyZ2V0VGludENvbG9yID0gMHhkOThhMmI7XG4gICAgICB0YXJnZXRUaW50QWxwaGEgPSAwLjA5O1xuICAgIH1cbiAgICB0aGlzLndlYXRoZXJPdmVybGF5LnNldEZpbGxTdHlsZSh0YXJnZXRUaW50Q29sb3IsIFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLndlYXRoZXJPdmVybGF5LmZpbGxBbHBoYSwgdGFyZ2V0VGludEFscGhhLCBkdCAqIDMpKTtcblxuICAgIGNvbnN0IGNhbXBBbHBoYSA9IHMucGFjZSA9PT0gJ2NhbXAnICYmIHMuc2NyZWVuID09PSAncGxheWluZycgPyAwLjIyICsgTWF0aC5zaW4odGhpcy50aW1lLm5vdyAqIDAuMDA4KSAqIDAuMDUgOiAwO1xuICAgIHRoaXMuY2FtcEdsb3cuc2V0QWxwaGEoY2FtcEFscGhhKTtcblxuICAgIC8vIE1vbnNvb24gUmFpbiBEcmF3aW5nXG4gICAgdGhpcy5yYWluR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBpZiAocy53ZWF0aGVyID09PSAnbW9uc29vbicpIHtcbiAgICAgIHRoaXMucmFpbkdyYXBoaWNzLmxpbmVTdHlsZSgxLjYsIDB4ZGJlOGY1LCAwLjUyKTtcbiAgICAgIGZvciAoY29uc3QgZHJvcCBvZiB0aGlzLnJhaW5Ecm9wcykge1xuICAgICAgICBkcm9wLnggLT0gZHJvcC5zcGVlZCAqIDAuMjYgKiBkdDtcbiAgICAgICAgZHJvcC55ICs9IGRyb3Auc3BlZWQgKiBkdDtcbiAgICAgICAgaWYgKGRyb3AueSA+IGggKyAyMCkge1xuICAgICAgICAgIGRyb3AueSA9IC0yMDtcbiAgICAgICAgICBkcm9wLnggPSBNYXRoLnJhbmRvbSgpICogKHcgKyAxODApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmFpbkdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLnJhaW5HcmFwaGljcy5tb3ZlVG8oZHJvcC54LCBkcm9wLnkpO1xuICAgICAgICB0aGlzLnJhaW5HcmFwaGljcy5saW5lVG8oZHJvcC54IC0gZHJvcC5sZW4gKiAwLjI2LCBkcm9wLnkgKyBkcm9wLmxlbik7XG4gICAgICAgIHRoaXMucmFpbkdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSb2FkIER1c3QgUHVmZnMgYmVoaW5kIHNhbmRhbHMgd2hpbGUgd2Fsa2luZ1xuICAgIHRoaXMuZHVzdEdyYXBoaWNzLmNsZWFyKCk7XG4gICAgaWYgKGlzV2Fsa2luZyAmJiBzLndlYXRoZXIgIT09ICdtb25zb29uJykge1xuICAgICAgdGhpcy5kdXN0VGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5kdXN0VGltZXIgPj0gMC4xNikge1xuICAgICAgICB0aGlzLmR1c3RUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuZHVzdFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICB4OiB0aGlzLm9yZ2FuaXplci54IC0gMTYgKiB0aGlzLm9yZ2FuaXplci5zY2FsZVgsXG4gICAgICAgICAgeTogdGhpcy5vcmdhbml6ZXIueSAtIDQsXG4gICAgICAgICAgdng6IC1zY3JvbGxTcGVlZCAqIDAuNTUgLSBNYXRoLnJhbmRvbSgpICogMTgsXG4gICAgICAgICAgdnk6IC0xMiAtIE1hdGgucmFuZG9tKCkgKiAxNCxcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IDAuNTUgKyBNYXRoLnJhbmRvbSgpICogMC4yNSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSB0aGlzLmR1c3RQYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmR1c3RQYXJ0aWNsZXNbaV07XG4gICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICB0aGlzLmR1c3RQYXJ0aWNsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGR0O1xuICAgICAgY29uc3QgdCA9IHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgIHRoaXMuZHVzdEdyYXBoaWNzLmZpbGxTdHlsZSgweGQ5YjM4MiwgKDEgLSB0KSAqIDAuNDIpO1xuICAgICAgdGhpcy5kdXN0R3JhcGhpY3MuZmlsbENpcmNsZShwLngsIHAueSwgNCArIHQgKiA4KTtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEsUUFBUSxHQUFHLEVBQUUsS0FBSyxRQUFRO0FBQUEsWUFDaEUsU0FBUSxRQUFRLEdBQUcsSUFBSSxDQUFDLFFBQVEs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QkFBb0IsQ0FBQyxPQUFPO0FBQ2xELGlCQUFHLGVBQWU7QUFBQSxZQUNwQixDQUFDO0FBQUEsVUFDSDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsTUFDQSxPQUFPLENBQUMsVUFBVTtBQUFBLElBQ3BCLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGNBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBTztBQUFBLFVBQ0wsUUFBUSxFQUFFLFdBQVcsWUFBWSxhQUFhLEVBQUU7QUFBQSxVQUNoRCxPQUFPLEVBQUU7QUFBQSxVQUNULE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLEVBQUUsU0FBUyxFQUFFLENBQUM7QUFBQSxVQUMzQyxRQUFRO0FBQUEsWUFDTixHQUFHLEtBQUssTUFBTSxFQUFFLEtBQUs7QUFBQSxZQUNyQixHQUFHO0FBQUEsWUFDSCxPQUFPLEtBQUssTUFBTSxFQUFFLFFBQVEsRUFBRSxJQUFJO0FBQUEsVUFDcEM7QUFBQSxVQUNBLEtBQUssRUFBRTtBQUFBLFVBQ1AsUUFBUSxLQUFLLE1BQU0sRUFBRSxNQUFNO0FBQUEsVUFDM0IsWUFBWSxLQUFLLE1BQU0sRUFBRSxVQUFVO0FBQUEsVUFDbkMsU0FBUyxLQUFLLE1BQU0sRUFBRSxVQUFVLEVBQUUsSUFBSTtBQUFBLFVBQ3RDLE9BQU8sS0FBSyxNQUFNLEVBQUUsS0FBSztBQUFBLFVBQ3pCLE9BQU8sS0FBSyxNQUFNLEVBQUUsS0FBSztBQUFBLFVBQ3pCLFdBQVcsRUFBRTtBQUFBLFVBQ2IsaUJBQWlCLEVBQUU7QUFBQSxVQUNuQixNQUFNLEVBQUU7QUFBQSxVQUNSLFNBQVMsRUFBRTtBQUFBLFFBQ2I7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxFQUFFLENBQUM7QUFDakQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUNBLFlBQUksT0FBTyxJQUFJLEtBQUs7QUFBQSxNQUN0QjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksTUFBTTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBQUEsTUFDQSxlQUFlO0FBQ2IsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxJQUNGO0FBR0EsSUFBQyxPQUFxRCxlQUFlO0FBQUEsRUFDdkU7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
