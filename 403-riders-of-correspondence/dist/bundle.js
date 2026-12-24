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

  // ../tmp/pf-build-phaser-shim-1yNcun/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-1yNcun/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/colonies.ts
  var COLONIAL_PORTS = [
    {
      id: "portsmouth",
      name: "Portsmouth",
      colony: "NH",
      u: 0.855,
      v: 0.165,
      labelOffset: { x: -58, y: 2 }
    },
    {
      id: "salem",
      name: "Salem",
      colony: "MA",
      u: 0.805,
      v: 0.22,
      labelOffset: { x: 46, y: 4 }
    },
    {
      id: "boston",
      name: "Boston",
      colony: "MA",
      u: 0.748,
      v: 0.268,
      labelOffset: { x: -46, y: -14 },
      isHub: true
    },
    {
      id: "newport",
      name: "Newport",
      colony: "RI",
      u: 0.708,
      v: 0.348,
      labelOffset: { x: 48, y: 12 }
    },
    {
      id: "newhaven",
      name: "New Haven",
      colony: "CT",
      u: 0.642,
      v: 0.278,
      labelOffset: { x: -24, y: -34 }
    },
    {
      id: "newyork",
      name: "New York",
      colony: "NY",
      u: 0.592,
      v: 0.348,
      labelOffset: { x: 48, y: 14 }
    },
    {
      id: "philadelphia",
      name: "Philadelphia",
      colony: "PA",
      u: 0.518,
      v: 0.388,
      labelOffset: { x: -56, y: -16 },
      isHub: true
    },
    {
      id: "annapolis",
      name: "Annapolis",
      colony: "MD",
      u: 0.462,
      v: 0.46,
      labelOffset: { x: -52, y: -12 }
    },
    {
      id: "williamsburg",
      name: "Williamsburg",
      colony: "VA",
      u: 0.425,
      v: 0.542,
      labelOffset: { x: -62, y: -4 }
    },
    {
      id: "norfolk",
      name: "Norfolk",
      colony: "VA",
      u: 0.502,
      v: 0.585,
      labelOffset: { x: 48, y: 8 }
    },
    {
      id: "newbern",
      name: "New Bern",
      colony: "NC",
      u: 0.422,
      v: 0.672,
      labelOffset: { x: 52, y: 8 }
    },
    {
      id: "charleston",
      name: "Charleston",
      colony: "SC",
      u: 0.328,
      v: 0.742,
      labelOffset: { x: 54, y: 10 },
      isHub: true
    },
    {
      id: "savannah",
      name: "Savannah",
      colony: "GA",
      u: 0.232,
      v: 0.802,
      labelOffset: { x: 52, y: 2 }
    }
  ];
  var POST_ROADS = [
    ["portsmouth", "salem"],
    ["salem", "boston"],
    ["boston", "newport"],
    ["boston", "newhaven"],
    ["newport", "newhaven"],
    ["newhaven", "newyork"],
    ["newport", "newyork"],
    ["newyork", "philadelphia"],
    ["philadelphia", "annapolis"],
    ["annapolis", "williamsburg"],
    ["annapolis", "norfolk"],
    ["williamsburg", "norfolk"],
    ["williamsburg", "newbern"],
    ["norfolk", "newbern"],
    ["newbern", "charleston"],
    ["charleston", "savannah"]
  ];
  var STAGES = [
    {
      index: 0,
      yearLabel: "1765",
      actName: "The Stamp Act",
      threshold: 62,
      pressureRate: 2.1,
      decayRate: 1.5,
      maxPatrols: 1,
      maxWeather: 1,
      eventInterval: 11,
      introMessage: "Parliament has enacted the Stamp Act! Dispatch express riders from Boston, Philadelphia, and Charleston to synchronize non-importation.",
      repealHeadline: "Stamp Act Repealed!",
      repealSummary: "London merchants flooded Parliament with petitions as colonial non-importation halted British exports. Your Committees of Correspondence held firm without fracture!"
    },
    {
      index: 1,
      yearLabel: "1767\u20131770",
      actName: "The Townshend Duties",
      threshold: 74,
      pressureRate: 2.8,
      decayRate: 1.9,
      maxPatrols: 2,
      maxWeather: 2,
      eventInterval: 9.5,
      introMessage: "New customs duties target tea, glass, paper, and lead. Daughters of Liberty spinning bees are rising\u2014use Cipher Mail to evade Royal patrols!",
      repealHeadline: "Townshend Duties Repealed!",
      repealSummary: "Homespun textiles replaced imported cloth across the seaboard, forcing Parliament to repeal every Townshend duty save the symbolic tax on tea."
    },
    {
      index: 2,
      yearLabel: "1773\u20131775",
      actName: "Tea & Coercive Acts",
      threshold: 84,
      pressureRate: 3.4,
      decayRate: 2.3,
      maxPatrols: 3,
      maxWeather: 2,
      eventInterval: 8.5,
      introMessage: "Royal Governors have tightened customs blockades across the coast! Use Decoy Riders to break patrols and unite all 13 ports in the Continental Association.",
      repealHeadline: "Colonial Solidarity Achieved!",
      repealSummary: "From Portsmouth to Savannah, your express riders forged an unbroken network of Committees of Correspondence\u2014sustaining the Continental boycott without premature fracture!"
    }
  ];
  var DISPATCH_COSTS = {
    standard: 0,
    cipher: 1,
    decoy: 2
  };

  // src/sim/BoycottSim.ts
  var BoycottSim = class extends eventemitter3_default {
    screen = "title";
    stageIndex = 0;
    score = 0;
    tradeSupport = 100;
    ink = 3;
    maxInk = 5;
    inkRegenProgress = 0;
    selectedPortId = "philadelphia";
    dispatchMode = "standard";
    paused = false;
    ports = /* @__PURE__ */ new Map();
    roads = /* @__PURE__ */ new Map();
    riders = [];
    adjacency = /* @__PURE__ */ new Map();
    dispatchesCompleted = 0;
    leaksTriggered = 0;
    lossReason = "";
    nextRiderId = 1;
    eventTimer = 6;
    titleAmbientTimer = 1.2;
    thresholdHoldTimer = 0;
    rngState = 1765;
    constructor() {
      super();
      this.buildNetwork();
      this.setupTitleDemoState();
    }
    nextRand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967295;
    }
    buildNetwork() {
      this.ports.clear();
      this.roads.clear();
      this.adjacency.clear();
      for (const cfg of COLONIAL_PORTS) {
        this.ports.set(cfg.id, {
          id: cfg.id,
          name: cfg.name,
          colony: cfg.colony,
          u: cfg.u,
          v: cfg.v,
          labelOffset: cfg.labelOffset,
          isHub: Boolean(cfg.isHub),
          boycott: cfg.isHub ? 74 : 42,
          pressure: cfg.isHub ? 12 : 22,
          status: cfg.isHub ? "active" : "pressured",
          blockadedTimer: 0,
          boostFlash: 0,
          activeNeighbors: 0
        });
        this.adjacency.set(cfg.id, []);
      }
      for (const [a, b] of POST_ROADS) {
        const id = this.makeRoadId(a, b);
        this.roads.set(id, {
          id,
          fromId: a,
          toId: b,
          hazard: "none",
          hazardTimer: 0,
          patrolProgress: 0.5,
          patrolDir: 1,
          syncGlow: 0
        });
        this.adjacency.get(a)?.push(b);
        this.adjacency.get(b)?.push(a);
      }
    }
    makeRoadId(a, b) {
      return a < b ? `${a}__${b}` : `${b}__${a}`;
    }
    getRoadBetween(a, b) {
      return this.roads.get(this.makeRoadId(a, b));
    }
    getStage() {
      return STAGES[Math.min(this.stageIndex, STAGES.length - 1)];
    }
    setupTitleDemoState() {
      this.screen = "title";
      this.riders = [];
      for (const p of this.ports.values()) {
        p.boycott = p.isHub ? 80 : 54;
        p.pressure = p.isHub ? 10 : 22;
        p.blockadedTimer = 0;
        p.status = p.boycott >= 55 ? "active" : "pressured";
      }
      this.recomputeNeighbors();
      this.spawnTitleRider();
    }
    spawnTitleRider() {
      const roadList = Array.from(this.roads.values());
      if (roadList.length === 0 || this.riders.length >= 3) return;
      const road = roadList[Math.floor(this.nextRand() * roadList.length)];
      const forward = this.nextRand() > 0.5;
      this.riders.push({
        id: this.nextRiderId++,
        fromId: forward ? road.fromId : road.toId,
        toId: forward ? road.toId : road.fromId,
        roadId: road.id,
        mode: "standard",
        progress: 0,
        speed: 0.28,
        delayed: false,
        deadline: 10,
        maxDeadline: 10,
        missedDeadline: false,
        interceptChecked: true
      });
    }
    startNewGame() {
      this.stageIndex = 0;
      this.score = 0;
      this.dispatchesCompleted = 0;
      this.leaksTriggered = 0;
      this.lossReason = "";
      this.startStage(0);
    }
    startStage(index) {
      this.stageIndex = Math.max(0, Math.min(index, STAGES.length - 1));
      this.screen = "playing";
      this.paused = false;
      this.riders = [];
      this.tradeSupport = this.stageIndex === 0 ? 100 : Math.min(100, Math.max(70, this.tradeSupport + 25));
      this.ink = 3;
      this.inkRegenProgress = 0;
      this.dispatchMode = "standard";
      this.selectedPortId = "philadelphia";
      this.thresholdHoldTimer = 0;
      this.eventTimer = 5.5;
      for (const p of this.ports.values()) {
        p.blockadedTimer = 0;
        p.boostFlash = 0;
        if (p.isHub) {
          p.boycott = 76;
          p.pressure = 12;
          p.status = "active";
        } else if (["newyork", "salem", "annapolis", "newbern"].includes(p.id)) {
          p.boycott = 46;
          p.pressure = 20;
          p.status = "pressured";
        } else {
          p.boycott = 30;
          p.pressure = 24;
          p.status = "pressured";
        }
      }
      for (const road of this.roads.values()) {
        road.hazard = "none";
        road.hazardTimer = 0;
        road.patrolProgress = 0.5;
        road.syncGlow = 0;
      }
      const initialPatrolRoad = this.stageIndex === 0 ? this.getRoadBetween("newyork", "philadelphia") : this.getRoadBetween("boston", "newhaven");
      if (initialPatrolRoad) {
        initialPatrolRoad.hazard = "patrol";
        initialPatrolRoad.hazardTimer = 26;
        initialPatrolRoad.patrolProgress = 0.35;
      }
      if (this.stageIndex >= 1) {
        const weatherRoad = this.getRoadBetween("williamsburg", "newbern");
        if (weatherRoad) {
          weatherRoad.hazard = "weather";
          weatherRoad.hazardTimer = 22;
        }
      }
      this.recomputeNeighbors();
      const stage = this.getStage();
      this.emit("mode_changed", this.dispatchMode);
      this.emit("selection_changed", this.selectedPortId);
      this.emit("feed", {
        portrait: 0,
        speaker: "Print-Shop Organizer",
        text: stage.introMessage
      });
      this.emit("state_changed");
    }
    setDispatchMode(mode) {
      if (this.dispatchMode === mode) return;
      this.dispatchMode = mode;
      this.emit("mode_changed", mode);
      this.emit("state_changed");
    }
    selectPort(portId) {
      this.selectedPortId = portId;
      this.emit("selection_changed", portId);
      this.emit("state_changed");
    }
    /**
     * Smart single-click interaction:
     * - If selected port is adjacent to clicked port and not collapsed -> dispatch!
     * - Else if clicked port is pressured/collapsed (or needs help) and has an adjacent non-collapsed port -> auto-dispatch from strongest neighbor!
     * - Else select the clicked port as the new origin.
     */
    handlePortClick(portId) {
      if (this.screen !== "playing") return false;
      const target = this.ports.get(portId);
      if (!target) return false;
      if (this.selectedPortId && this.selectedPortId !== portId) {
        const selected = this.ports.get(this.selectedPortId);
        if (selected && selected.status !== "collapsed" && this.getRoadBetween(this.selectedPortId, portId)) {
          const dispatched = this.dispatchRider(this.selectedPortId, portId);
          if (dispatched) {
            if (target.status !== "collapsed") {
              this.selectPort(portId);
            }
            return true;
          }
        }
      }
      if (this.selectedPortId !== portId) {
        const neighbors = this.adjacency.get(portId) ?? [];
        let bestSource = null;
        for (const nId of neighbors) {
          const n = this.ports.get(nId);
          if (!n || n.status === "collapsed") continue;
          if (!bestSource || n.boycott > bestSource.boycott) {
            bestSource = n;
          }
        }
        if (bestSource && (target.status !== "active" || target.boycott < 85)) {
          const dispatched = this.dispatchRider(bestSource.id, portId);
          if (dispatched) {
            this.selectPort(target.status !== "collapsed" ? portId : bestSource.id);
            return true;
          }
        }
      }
      if (target.status !== "collapsed") {
        this.selectPort(portId);
      } else {
        this.emit("feed", {
          portrait: 0,
          speaker: "Print-Shop Organizer",
          text: `${target.name} has collapsed under customs pressure! Click an adjacent active port or drag from a neighbor to send relief.`,
          urgent: true
        });
      }
      return false;
    }
    dispatchRider(fromId, toId, modeOverride) {
      if (this.screen !== "playing") return false;
      if (fromId === toId) return false;
      const fromPort = this.ports.get(fromId);
      const toPort = this.ports.get(toId);
      const road = this.getRoadBetween(fromId, toId);
      if (!fromPort || !toPort || !road) return false;
      if (fromPort.status === "collapsed") {
        this.emit("feed", {
          portrait: 0,
          speaker: "Print-Shop Organizer",
          text: `${fromPort.name} is collapsed and cannot dispatch riders until relieved.`,
          urgent: true
        });
        return false;
      }
      const mode = modeOverride ?? this.dispatchMode;
      const cost = DISPATCH_COSTS[mode];
      if (this.ink < cost) {
        this.emit("feed", {
          portrait: 0,
          speaker: "Print-Shop Organizer",
          text: `Not enough Print-Shop Ink for ${mode === "cipher" ? "Cipher Mail" : "Decoy Rider"}. Wait for presses to refill or send a Standard Rider.`,
          urgent: true
        });
        return false;
      }
      const activeOnRoad = this.riders.filter((r) => r.roadId === road.id).length;
      if (activeOnRoad >= 2) return false;
      this.ink -= cost;
      const isWeather = road.hazard === "weather";
      const baseSpeed = mode === "decoy" ? 0.42 : mode === "cipher" ? 0.37 : 0.36;
      const speed = isWeather ? baseSpeed * 0.56 : baseSpeed;
      const maxDeadline = isWeather ? 3.8 : 6;
      const rider = {
        id: this.nextRiderId++,
        fromId,
        toId,
        roadId: road.id,
        mode,
        progress: 0,
        speed,
        delayed: isWeather,
        deadline: maxDeadline,
        maxDeadline,
        missedDeadline: false,
        interceptChecked: false
      };
      this.riders.push(rider);
      if (mode !== "standard" && this.ink < DISPATCH_COSTS[mode]) {
        this.dispatchMode = "standard";
        this.emit("mode_changed", "standard");
      }
      this.emit("rider_dispatched", rider);
      this.emit("state_changed");
      return true;
    }
    step(dtSeconds) {
      if (this.paused) return;
      let remaining = Math.max(0, dtSeconds);
      while (remaining > 0) {
        const stepDt = Math.min(remaining, 0.05);
        remaining -= stepDt;
        this.tickFixed(stepDt);
      }
    }
    tickFixed(dt) {
      if (this.screen === "title") {
        this.tickTitleAmbient(dt);
        return;
      }
      if (this.screen !== "playing") return;
      const stage = this.getStage();
      let activeHubs = 0;
      for (const p of this.ports.values()) {
        if (p.isHub && p.status === "active") activeHubs++;
      }
      if (this.ink < this.maxInk) {
        const regenRate = 0.2 + activeHubs * 0.035;
        this.inkRegenProgress += dt * regenRate;
        if (this.inkRegenProgress >= 1) {
          this.inkRegenProgress -= 1;
          this.ink = Math.min(this.maxInk, this.ink + 1);
        }
      }
      for (const road of this.roads.values()) {
        const a = this.ports.get(road.fromId);
        const b = this.ports.get(road.toId);
        const targetGlow = a.status === "active" && b.status === "active" ? 1 : 0;
        road.syncGlow += (targetGlow - road.syncGlow) * Math.min(1, dt * 4);
        if (road.hazard !== "none") {
          road.hazardTimer -= dt;
          if (road.hazard === "patrol") {
            road.patrolProgress += road.patrolDir * dt * 0.24;
            if (road.patrolProgress >= 0.78) {
              road.patrolProgress = 0.78;
              road.patrolDir = -1;
            } else if (road.patrolProgress <= 0.22) {
              road.patrolProgress = 0.22;
              road.patrolDir = 1;
            }
          }
          if (road.hazardTimer <= 0) {
            road.hazard = "none";
            road.hazardTimer = 0;
          }
        }
      }
      this.recomputeNeighbors();
      let collapsedCount = 0;
      for (const p of this.ports.values()) {
        if (p.boostFlash > 0) p.boostFlash = Math.max(0, p.boostFlash - dt);
        if (p.blockadedTimer > 0) p.blockadedTimer = Math.max(0, p.blockadedTimer - dt);
        if (p.status === "collapsed") {
          collapsedCount++;
          p.boycott = Math.max(0, p.boycott - dt * 1.2);
          p.pressure = Math.min(100, p.pressure + dt * 0.5);
          continue;
        }
        const isolated = p.activeNeighbors === 0;
        const synced = p.activeNeighbors >= 2 && p.blockadedTimer <= 0;
        if (p.blockadedTimer > 0) {
          p.pressure = Math.min(100, p.pressure + dt * stage.pressureRate * 1.85);
          p.boycott = Math.max(10, p.boycott - dt * stage.decayRate * 1.15);
        } else if (isolated) {
          p.pressure = Math.min(100, p.pressure + dt * stage.pressureRate * 1.45);
          p.boycott = Math.max(5, p.boycott - dt * stage.decayRate);
        } else if (synced) {
          p.boycott = Math.min(100, p.boycott + dt * 1.15);
          p.pressure = Math.max(0, p.pressure - dt * 0.45);
        } else {
          p.pressure = Math.min(100, p.pressure + dt * stage.pressureRate * 0.72);
          p.boycott = Math.max(15, p.boycott - dt * stage.decayRate * 0.28);
        }
        if (p.pressure >= 100) {
          p.status = "collapsed";
          p.boycott = Math.min(p.boycott, 16);
          p.blockadedTimer = 0;
          collapsedCount++;
          this.tradeSupport = Math.max(0, this.tradeSupport - 12);
          this.emit("port_collapsed", p);
          this.emit("feed", {
            portrait: 3,
            speaker: "Royal Customs Office",
            text: `${p.name} collapsed under customs pressure! Regional trade support fell by 12%. Send a relief rider!`,
            urgent: true
          });
        } else {
          p.status = p.boycott >= 55 && p.pressure < 70 ? "active" : "pressured";
        }
      }
      for (let i = this.riders.length - 1; i >= 0; i--) {
        const r = this.riders[i];
        const road = this.roads.get(r.roadId);
        const toPort = this.ports.get(r.toId);
        if (!road || !toPort) {
          this.riders.splice(i, 1);
          continue;
        }
        r.progress += r.speed * dt;
        if (r.delayed && !r.missedDeadline) {
          r.deadline -= dt;
          if (r.deadline <= 0) {
            r.deadline = 0;
            r.missedDeadline = true;
            this.tradeSupport = Math.max(0, this.tradeSupport - 5);
            this.emit("feed", {
              portrait: 2,
              speaker: "Colonial Merchant",
              text: `Rider to ${toPort.name} missed the packet deadline due to road delays! Trade support -5%.`,
              urgent: true
            });
          }
        }
        if (road.hazard === "patrol" && !r.interceptChecked && r.progress >= 0.48) {
          r.interceptChecked = true;
          if (r.mode === "decoy") {
            road.hazard = "none";
            road.hazardTimer = 0;
            this.score += 60;
            this.emit("feed", {
              portrait: 0,
              speaker: "Print-Shop Organizer",
              text: `Decoy rider drew away the Royal patrol near ${toPort.name}! The post road is clear.`
            });
          } else if (r.mode === "cipher") {
            this.score += 30;
            this.emit("feed", {
              portrait: 0,
              speaker: "Print-Shop Organizer",
              text: `Encrypted cipher dispatch slipped safely past Royal patrol toward ${toPort.name}!`
            });
          } else {
            this.leaksTriggered++;
            toPort.blockadedTimer = 10;
            toPort.pressure = Math.min(95, toPort.pressure + 22);
            this.tradeSupport = Math.max(0, this.tradeSupport - 7);
            this.emit("rider_intercepted", { rider: r, port: toPort, road });
            this.emit("feed", {
              portrait: 3,
              speaker: "Royal Governor",
              text: `Dispatch intercepted! Information leak triggered a customs blockade at ${toPort.name}. Use Cipher Mail or Decoy Riders!`,
              urgent: true
            });
            this.riders.splice(i, 1);
            continue;
          }
        }
        if (r.progress >= 1) {
          this.riders.splice(i, 1);
          this.dispatchesCompleted++;
          const baseGain = r.mode === "decoy" ? 42 : r.mode === "cipher" ? 34 : 28;
          const boycottGain = r.missedDeadline ? Math.round(baseGain * 0.6) : baseGain;
          const pressureRelief = r.mode === "decoy" ? 48 : r.mode === "cipher" ? 38 : 32;
          if (r.mode === "decoy") {
            toPort.blockadedTimer = 0;
          }
          toPort.boycott = Math.min(100, toPort.boycott + boycottGain);
          toPort.pressure = Math.max(0, toPort.pressure - pressureRelief);
          toPort.boostFlash = 1;
          toPort.status = toPort.boycott >= 55 && toPort.pressure < 70 ? "active" : "pressured";
          this.tradeSupport = Math.min(100, this.tradeSupport + (r.missedDeadline ? 0 : 2));
          this.score += boycottGain * 4;
          this.emit("rider_arrived", { rider: r, port: toPort, boycottGain });
        }
      }
      this.eventTimer -= dt;
      if (this.eventTimer <= 0) {
        this.eventTimer = stage.eventInterval;
        this.triggerDynamicEvent(stage);
      }
      const boycottVolume = this.computeBoycottVolume();
      if (boycottVolume >= stage.threshold) {
        this.thresholdHoldTimer += dt;
        if (this.thresholdHoldTimer >= 0.45) {
          this.score += 500 + Math.round(this.tradeSupport * 5);
          if (this.stageIndex >= STAGES.length - 1) {
            this.screen = "victory";
            this.emit("victory");
          } else {
            this.screen = "stage_clear";
            this.emit("stage_cleared", stage);
          }
          this.emit("state_changed");
          return;
        }
      } else {
        this.thresholdHoldTimer = Math.max(0, this.thresholdHoldTimer - dt * 2);
      }
      if (collapsedCount >= 5 || this.tradeSupport <= 0) {
        this.screen = "gameover";
        this.lossReason = this.tradeSupport <= 0 ? "Regional trade support fell to zero after missed deadlines and customs crackdowns." : `${collapsedCount} colonial ports collapsed under imperial customs pressure, fracturing the boycott network.`;
        this.emit("gameover", this.lossReason);
        this.emit("state_changed");
        return;
      }
      this.emit("state_changed");
    }
    tickTitleAmbient(dt) {
      this.titleAmbientTimer -= dt;
      if (this.titleAmbientTimer <= 0) {
        this.titleAmbientTimer = 2.4;
        this.spawnTitleRider();
      }
      for (let i = this.riders.length - 1; i >= 0; i--) {
        this.riders[i].progress += this.riders[i].speed * dt;
        if (this.riders[i].progress >= 1) {
          this.riders.splice(i, 1);
        }
      }
    }
    triggerDynamicEvent(stage) {
      const roll = this.nextRand();
      const roads = Array.from(this.roads.values());
      const currentPatrols = roads.filter((r) => r.hazard === "patrol").length;
      const currentWeather = roads.filter((r) => r.hazard === "weather").length;
      if (roll < 0.36) {
        const candidates = Array.from(this.ports.values()).filter((p) => p.status !== "collapsed");
        if (candidates.length > 0) {
          const chosen = candidates[Math.floor(this.nextRand() * candidates.length)];
          chosen.boycott = Math.min(100, chosen.boycott + 18);
          chosen.pressure = Math.max(0, chosen.pressure - 14);
          chosen.boostFlash = 1;
          this.tradeSupport = Math.min(100, this.tradeSupport + 4);
          this.emit("feed", {
            portrait: 1,
            speaker: "Daughters of Liberty",
            text: `Spinning bees in ${chosen.name} surged homespun textile output! Boycott +18%, Pressure -14%.`
          });
        }
      } else if (roll < 0.7 && currentPatrols < stage.maxPatrols) {
        const clearRoads = roads.filter((r) => r.hazard === "none");
        if (clearRoads.length > 0) {
          const road = clearRoads[Math.floor(this.nextRand() * clearRoads.length)];
          road.hazard = "patrol";
          road.hazardTimer = 24;
          road.patrolProgress = 0.25;
          road.patrolDir = 1;
          const a = this.ports.get(road.fromId).name;
          const b = this.ports.get(road.toId).name;
          this.emit("feed", {
            portrait: 3,
            speaker: "Royal Governor",
            text: `Governor dragoons are patrolling the post road between ${a} and ${b}. Send Cipher Mail or a Decoy Rider!`,
            urgent: true
          });
        }
      } else if (currentWeather < stage.maxWeather) {
        const clearRoads = roads.filter((r) => r.hazard === "none");
        if (clearRoads.length > 0) {
          const road = clearRoads[Math.floor(this.nextRand() * clearRoads.length)];
          road.hazard = "weather";
          road.hazardTimer = 19;
          const a = this.ports.get(road.fromId).name;
          const b = this.ports.get(road.toId).name;
          this.emit("feed", {
            portrait: 2,
            speaker: "Colonial Merchant",
            text: `Heavy rain flooded the post road between ${a} and ${b}. Riders on that route face deadline delays!`
          });
        }
      }
    }
    recomputeNeighbors() {
      for (const p of this.ports.values()) {
        let count = 0;
        for (const nId of this.adjacency.get(p.id) ?? []) {
          const n = this.ports.get(nId);
          if (n && n.status === "active") count++;
        }
        p.activeNeighbors = count;
      }
    }
    computeBoycottVolume() {
      let sum = 0;
      let activeCount = 0;
      for (const p of this.ports.values()) {
        if (p.status !== "collapsed") {
          sum += p.boycott;
          if (p.status === "active") activeCount++;
        }
      }
      const baseAvg = sum / this.ports.size;
      const solidarityBonus = activeCount >= 9 ? 4 : activeCount >= 6 ? 2 : 0;
      return Math.min(100, Math.round(baseAvg + solidarityBonus));
    }
    getSnapshot() {
      const stage = this.getStage();
      let activePorts = 0;
      let collapsedPorts = 0;
      for (const p of this.ports.values()) {
        if (p.status === "active") activePorts++;
        if (p.status === "collapsed") collapsedPorts++;
      }
      const sel = this.selectedPortId ? this.ports.get(this.selectedPortId) : void 0;
      return {
        screen: this.screen,
        score: this.score,
        lives: Math.max(0, 5 - collapsedPorts),
        stageIndex: this.stageIndex,
        stageName: stage.actName,
        yearLabel: stage.yearLabel,
        boycottVolume: this.computeBoycottVolume(),
        threshold: stage.threshold,
        tradeSupport: Math.round(this.tradeSupport),
        ink: this.ink,
        maxInk: this.maxInk,
        activePorts,
        collapsedPorts,
        dispatchesCompleted: this.dispatchesCompleted,
        leaksTriggered: this.leaksTriggered,
        selectedPortId: this.selectedPortId,
        dispatchMode: this.dispatchMode,
        player: {
          x: sel ? sel.u : 0.5,
          y: sel ? sel.v : 0.5,
          selectedPortId: this.selectedPortId,
          ink: this.ink
        }
      };
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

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
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.72,
        muteStorageKey: "riders_correspondence_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/colonial_theme.mp3",
        dispatch: "assets/audio/dispatch_hooves.wav",
        press: "assets/audio/press_clack.wav",
        seal: "assets/audio/wax_seal.wav",
        warning: "assets/audio/warning_bell.wav",
        repeal: "assets/audio/tax_repeal.wav",
        collapse: "assets/audio/collapse_thud.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
      }
    }
    playSfx(key, opts) {
      this.mgr.playSfx(key, {
        volume: opts?.volume ?? 0.85,
        jitter: opts?.jitter ?? 0.05
      });
    }
    toggleMute() {
      const next = !this.mgr.isMuted();
      this.mgr.setMuted(next);
      return next;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/scenes/MapScene.ts
  var MAP_W = 2048;
  var MAP_H = 1024;
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onHoverPort;
    onSceneReady;
    mapImage;
    roadGfx;
    dragGfx;
    trailGfx;
    portVisuals = /* @__PURE__ */ new Map();
    riderVisuals = /* @__PURE__ */ new Map();
    patrolSprites = /* @__PURE__ */ new Map();
    mapRect = { x: 0, y: 0, w: MAP_W, h: MAP_H, scale: 1 };
    dragSourceId = null;
    dragPointerPos = { x: 0, y: 0 };
    hoveredPortId = null;
    animTime = 0;
    // Bound listener references for clean shutdown
    handleResizeBound;
    onArrivedBound;
    onInterceptedBound;
    onCollapsedBound;
    onDispatchedBound;
    constructor() {
      super({ key: "MapScene" });
    }
    bindExternal(sim, callbacks) {
      this.sim = sim;
      this.onHoverPort = callbacks.onHoverPort;
      this.onSceneReady = callbacks.onSceneReady;
    }
    preload() {
      this.load.image("colonial_seaboard", "assets/backgrounds/colonial_seaboard.png");
      this.load.image("express_rider", "assets/sprites/express_rider.png");
      this.load.image("governor_patrol", "assets/sprites/governor_patrol.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
      this.load.spritesheet("port_states", "assets/sprites/port_states_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.portVisuals.clear();
      this.riderVisuals.clear();
      this.patrolSprites.clear();
      this.dragSourceId = null;
      this.hoveredPortId = null;
      this.mapImage = this.add.image(0, 0, "colonial_seaboard").setOrigin(0, 0).setDepth(0);
      this.roadGfx = this.add.graphics().setDepth(2);
      this.trailGfx = this.add.graphics().setDepth(4);
      this.dragGfx = this.add.graphics().setDepth(9);
      for (const port of this.sim.ports.values()) {
        this.createPortVisual(port);
      }
      this.input.on("pointermove", (pointer) => {
        if (this.dragSourceId) {
          this.dragPointerPos.x = pointer.x;
          this.dragPointerPos.y = pointer.y;
        }
        if (this.hoveredPortId) {
          const p = this.sim.ports.get(this.hoveredPortId) ?? null;
          this.onHoverPort?.(p, pointer.x, pointer.y);
        }
      });
      this.input.on("pointerup", (pointer) => {
        if (!this.dragSourceId) return;
        const sourceId = this.dragSourceId;
        this.dragSourceId = null;
        this.dragGfx.clear();
        const droppedPort = this.findPortNear(pointer.x, pointer.y, 44);
        if (droppedPort && droppedPort.id !== sourceId) {
          gameAudio.unlockAndStartBgm();
          this.sim.dispatchRider(sourceId, droppedPort.id);
        }
      });
      this.onDispatchedBound = (rider) => {
        gameAudio.playSfx(rider.mode === "standard" ? "dispatch" : "press");
      };
      this.onArrivedBound = ({ port, boycottGain }) => {
        gameAudio.playSfx("seal");
        this.spawnWaxSealPopup(port, `+${boycottGain}%`);
      };
      this.onInterceptedBound = ({ port }) => {
        gameAudio.playSfx("warning");
        this.spawnAlertRing(port, 12069161, "LEAK!");
        this.cameras.main.shake(220, 4e-3);
      };
      this.onCollapsedBound = (port) => {
        gameAudio.playSfx("collapse");
        this.spawnAlertRing(port, 9050136, "COLLAPSED");
        this.cameras.main.shake(300, 6e-3);
      };
      this.sim.on("rider_dispatched", this.onDispatchedBound);
      this.sim.on("rider_arrived", this.onArrivedBound);
      this.sim.on("rider_intercepted", this.onInterceptedBound);
      this.sim.on("port_collapsed", this.onCollapsedBound);
      this.layoutMap(this.scale.width, this.scale.height);
      this.handleResizeBound = (gameSize) => {
        this.layoutMap(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.handleResizeBound);
      this.events.once("shutdown", () => {
        if (this.handleResizeBound) this.scale.off("resize", this.handleResizeBound);
        if (this.onDispatchedBound) this.sim.off("rider_dispatched", this.onDispatchedBound);
        if (this.onArrivedBound) this.sim.off("rider_arrived", this.onArrivedBound);
        if (this.onInterceptedBound) this.sim.off("rider_intercepted", this.onInterceptedBound);
        if (this.onCollapsedBound) this.sim.off("port_collapsed", this.onCollapsedBound);
      });
      this.onSceneReady?.();
    }
    createPortVisual(port) {
      const container = this.add.container(0, 0).setDepth(5);
      const haloGfx = this.add.graphics();
      const sprite = this.add.sprite(0, 0, "port_states", 0).setOrigin(0.5, 0.55);
      const gaugeGfx = this.add.graphics();
      const labelBg = this.add.graphics();
      const labelText = this.add.text(0, 0, port.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#24170e"
      }).setOrigin(0.5, 0.5);
      container.add([haloGfx, sprite, gaugeGfx, labelBg, labelText]);
      const hitZone = this.add.zone(0, 0, 62, 62).setInteractive({ useHandCursor: true });
      container.add(hitZone);
      hitZone.on("pointerover", (pointer) => {
        this.hoveredPortId = port.id;
        this.onHoverPort?.(this.sim.ports.get(port.id) ?? null, pointer.x, pointer.y);
      });
      hitZone.on("pointerout", () => {
        if (this.hoveredPortId === port.id) {
          this.hoveredPortId = null;
          this.onHoverPort?.(null, 0, 0);
        }
      });
      hitZone.on("pointerdown", (pointer) => {
        if (this.sim.screen !== "playing") return;
        gameAudio.unlockAndStartBgm();
        this.dragSourceId = port.id;
        this.dragPointerPos.x = pointer.x;
        this.dragPointerPos.y = pointer.y;
        const startX = pointer.x;
        const startY = pointer.y;
        const onUp = (upPtr) => {
          this.input.off("pointerup", onUp);
          const dist = import_phaser.default.Math.Distance.Between(startX, startY, upPtr.x, upPtr.y);
          if (dist < 18) {
            this.sim.handlePortClick(port.id);
          }
        };
        this.input.on("pointerup", onUp);
      });
      this.portVisuals.set(port.id, {
        container,
        sprite,
        labelBg,
        labelText,
        gaugeGfx,
        haloGfx
      });
    }
    mapToScreen(u, v) {
      return {
        x: this.mapRect.x + u * this.mapRect.w,
        y: this.mapRect.y + v * this.mapRect.h
      };
    }
    findPortNear(sx, sy, maxDist) {
      let best = null;
      let bestD = maxDist;
      for (const p of this.sim.ports.values()) {
        const pos = this.mapToScreen(p.u, p.v);
        const d = import_phaser.default.Math.Distance.Between(sx, sy, pos.x, pos.y);
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      }
      return best;
    }
    layoutMap(viewW, viewH) {
      if (!this.mapImage || viewW <= 0 || viewH <= 0) return;
      const scaleCover = Math.max(viewW / MAP_W, viewH / MAP_H);
      const w = MAP_W * scaleCover;
      const h = MAP_H * scaleCover;
      const x = (viewW - w) * 0.5;
      const y = (viewH - h) * 0.5;
      this.mapRect = { x, y, w, h, scale: scaleCover };
      this.mapImage.setPosition(x, y).setDisplaySize(w, h);
      const iconScale = import_phaser.default.Math.Clamp(scaleCover * 0.24, 0.13, 0.24);
      const fontSize = viewW < 900 ? 11 : 13;
      for (const port of this.sim.ports.values()) {
        const vis = this.portVisuals.get(port.id);
        if (!vis) continue;
        const pos = this.mapToScreen(port.u, port.v);
        vis.container.setPosition(pos.x, pos.y);
        vis.sprite.setScale(iconScale);
        const lx = port.labelOffset.x * import_phaser.default.Math.Clamp(scaleCover * 1.45, 0.72, 1.15);
        const ly = port.labelOffset.y * import_phaser.default.Math.Clamp(scaleCover * 1.45, 0.72, 1.15);
        vis.labelText.setFontSize(`${fontSize}px`);
        vis.labelText.setPosition(lx, ly);
        const padX = 6;
        const padY = 2;
        const bw = vis.labelText.width + padX * 2;
        const bh = vis.labelText.height + padY * 2;
        vis.labelBg.clear();
        vis.labelBg.fillStyle(16115912, 0.92);
        vis.labelBg.lineStyle(1.25, 3876376, 0.9);
        vis.labelBg.fillRoundedRect(lx - bw / 2, ly - bh / 2, bw, bh, 3);
        vis.labelBg.strokeRoundedRect(lx - bw / 2, ly - bh / 2, bw, bh, 3);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      this.sim.step(dt);
      this.renderRoadsAndPatrols();
      this.renderPorts();
      this.renderRiders();
      this.renderDragLine();
    }
    getRoadMidpoint(a, b) {
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const nx = -dy * 0.1;
      const ny = dx * 0.1;
      return { x: mx + nx, y: my + ny };
    }
    sampleQuad(a, c, b, t) {
      const inv = 1 - t;
      return {
        x: inv * inv * a.x + 2 * inv * t * c.x + t * t * b.x,
        y: inv * inv * a.y + 2 * inv * t * c.y + t * t * b.y
      };
    }
    renderRoadsAndPatrols() {
      this.roadGfx.clear();
      const activePatrolIds = /* @__PURE__ */ new Set();
      const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 4.5);
      for (const road of this.sim.roads.values()) {
        const pa = this.sim.ports.get(road.fromId);
        const pb = this.sim.ports.get(road.toId);
        const a = this.mapToScreen(pa.u, pa.v);
        const b = this.mapToScreen(pb.u, pb.v);
        const mid = this.getRoadMidpoint(a, b);
        const isSelectedLink = this.sim.screen === "playing" && (road.fromId === this.sim.selectedPortId || road.toId === this.sim.selectedPortId);
        const pts = [];
        for (let i = 0; i <= 12; i++) {
          pts.push(this.sampleQuad(a, mid, b, i / 12));
        }
        this.roadGfx.lineStyle(isSelectedLink ? 4 : 2.6, 3876632, isSelectedLink ? 0.85 : 0.55);
        this.strokePolyline(this.roadGfx, pts);
        if (road.syncGlow > 0.08) {
          this.roadGfx.lineStyle(5.5, 15250492, road.syncGlow * 0.32 * pulse);
          this.strokePolyline(this.roadGfx, pts);
          this.roadGfx.lineStyle(2.4, 16174949, road.syncGlow * 0.88);
          this.strokePolyline(this.roadGfx, pts);
        }
        if (isSelectedLink) {
          this.roadGfx.lineStyle(3, 16765544, 0.55 * pulse);
          this.strokePolyline(this.roadGfx, pts);
        }
        if (road.hazard === "weather") {
          this.roadGfx.lineStyle(3.5, 3894412, 0.85);
          for (let i = 0; i < pts.length - 1; i += 2) {
            this.roadGfx.lineBetween(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);
          }
          const mp = pts[6];
          this.roadGfx.fillStyle(2905971, 0.92);
          this.roadGfx.fillCircle(mp.x, mp.y, 8);
          this.roadGfx.lineStyle(1.5, 15261384, 0.9);
          this.roadGfx.strokeCircle(mp.x, mp.y, 8);
        } else if (road.hazard === "patrol") {
          this.roadGfx.lineStyle(4, 11873067, 0.55 * pulse);
          this.strokePolyline(this.roadGfx, pts);
          activePatrolIds.add(road.id);
          let patrolImg = this.patrolSprites.get(road.id);
          if (!patrolImg) {
            patrolImg = this.add.image(0, 0, "governor_patrol").setDepth(7).setOrigin(0.5, 0.65);
            this.patrolSprites.set(road.id, patrolImg);
          }
          const pos = this.sampleQuad(a, mid, b, road.patrolProgress);
          const nextPos = this.sampleQuad(a, mid, b, Math.min(1, road.patrolProgress + 0.03 * road.patrolDir));
          const pScale = import_phaser.default.Math.Clamp(this.mapRect.scale * 0.21, 0.11, 0.2);
          patrolImg.setPosition(pos.x, pos.y + Math.sin(this.animTime * 9) * 1.5);
          patrolImg.setScale(pScale);
          patrolImg.setFlipX(nextPos.x < pos.x);
        }
      }
      for (const [roadId, img] of this.patrolSprites.entries()) {
        if (!activePatrolIds.has(roadId)) {
          img.destroy();
          this.patrolSprites.delete(roadId);
        }
      }
    }
    strokePolyline(gfx, pts) {
      gfx.beginPath();
      gfx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        gfx.lineTo(pts[i].x, pts[i].y);
      }
      gfx.strokePath();
    }
    renderPorts() {
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 5);
      for (const port of this.sim.ports.values()) {
        const vis = this.portVisuals.get(port.id);
        if (!vis) continue;
        const frame = port.status === "active" ? 0 : port.status === "pressured" ? 1 : 2;
        if (vis.sprite.frame.name !== String(frame)) {
          vis.sprite.setFrame(frame);
        }
        vis.haloGfx.clear();
        const isSelected = this.sim.screen === "playing" && this.sim.selectedPortId === port.id;
        if (isSelected) {
          vis.haloGfx.lineStyle(3, 15250492, 0.9);
          vis.haloGfx.strokeCircle(0, 0, 26 + pulse * 3);
          vis.haloGfx.fillStyle(16109419, 0.18);
          vis.haloGfx.fillCircle(0, 0, 25);
        }
        if (port.blockadedTimer > 0) {
          vis.haloGfx.lineStyle(3, 13056050, 0.9);
          vis.haloGfx.strokeCircle(0, 0, 30);
        }
        if (port.boostFlash > 0) {
          vis.haloGfx.lineStyle(3, 16770204, port.boostFlash);
          vis.haloGfx.strokeCircle(0, 0, 22 + (1 - port.boostFlash) * 20);
        }
        vis.gaugeGfx.clear();
        const barW = 36;
        const bx = -barW / 2;
        const by = 19;
        vis.gaugeGfx.fillStyle(2628628, 0.88);
        vis.gaugeGfx.fillRect(bx - 1, by - 1, barW + 2, 6);
        const bFill = Math.max(0, Math.min(1, port.boycott / 100)) * barW;
        vis.gaugeGfx.fillStyle(port.status === "active" ? 15053377 : 11766599, 1);
        vis.gaugeGfx.fillRect(bx, by, bFill, 4);
        vis.gaugeGfx.fillStyle(2628628, 0.88);
        vis.gaugeGfx.fillRect(bx - 1, by + 6, barW + 2, 5);
        const pFill = Math.max(0, Math.min(1, port.pressure / 100)) * barW;
        vis.gaugeGfx.fillStyle(port.pressure >= 70 ? 14235694 : 10695982, 1);
        vis.gaugeGfx.fillRect(bx, by + 7, pFill, 3);
      }
    }
    renderRiders() {
      this.trailGfx.clear();
      const aliveIds = /* @__PURE__ */ new Set();
      const riderScale = import_phaser.default.Math.Clamp(this.mapRect.scale * 0.22, 0.12, 0.21);
      for (const rider of this.sim.riders) {
        aliveIds.add(rider.id);
        const pa = this.sim.ports.get(rider.fromId);
        const pb = this.sim.ports.get(rider.toId);
        if (!pa || !pb) continue;
        const a = this.mapToScreen(pa.u, pa.v);
        const b = this.mapToScreen(pb.u, pb.v);
        const mid = this.getRoadMidpoint(a, b);
        const pos = this.sampleQuad(a, mid, b, rider.progress);
        const ahead = this.sampleQuad(a, mid, b, Math.min(1, rider.progress + 0.04));
        const trailColor = rider.mode === "cipher" ? 6465748 : rider.mode === "decoy" ? 14242639 : 16040780;
        for (let k = 1; k <= 5; k++) {
          const tPrev = Math.max(0, rider.progress - k * 0.035);
          const tp = this.sampleQuad(a, mid, b, tPrev);
          this.trailGfx.fillStyle(trailColor, (1 - k / 6) * 0.65);
          this.trailGfx.fillCircle(tp.x, tp.y, 4.5 - k * 0.6);
        }
        let rv = this.riderVisuals.get(rider.id);
        if (!rv) {
          const container = this.add.container(pos.x, pos.y).setDepth(8);
          const glow = this.add.circle(0, 0, 14, trailColor, 0.28);
          const sprite = this.add.sprite(0, 0, "express_rider").setOrigin(0.5, 0.65);
          const barGfx = this.add.graphics();
          container.add([glow, sprite, barGfx]);
          rv = { container, sprite, glow, barGfx };
          this.riderVisuals.set(rider.id, rv);
        }
        const gallopBob = Math.sin(this.animTime * 16 + rider.id) * 2.2;
        rv.container.setPosition(pos.x, pos.y + gallopBob);
        rv.sprite.setScale(riderScale);
        rv.sprite.setFlipX(ahead.x < pos.x);
        rv.glow.setFillStyle(trailColor, 0.25 + 0.12 * Math.sin(this.animTime * 8));
        rv.barGfx.clear();
        if (rider.delayed) {
          const ratio = Math.max(0, rider.deadline / rider.maxDeadline);
          rv.barGfx.fillStyle(2036749, 0.9);
          rv.barGfx.fillRect(-15, -24, 30, 5);
          rv.barGfx.fillStyle(ratio > 0.35 ? 15116338 : 14235694, 1);
          rv.barGfx.fillRect(-14, -23, 28 * ratio, 3);
        }
      }
      for (const [id, rv] of this.riderVisuals.entries()) {
        if (!aliveIds.has(id)) {
          rv.container.destroy();
          this.riderVisuals.delete(id);
        }
      }
    }
    renderDragLine() {
      this.dragGfx.clear();
      if (!this.dragSourceId || this.sim.screen !== "playing") return;
      const src = this.sim.ports.get(this.dragSourceId);
      if (!src) return;
      const start = this.mapToScreen(src.u, src.v);
      this.dragGfx.lineStyle(3.5, 15909711, 0.9);
      this.dragGfx.lineBetween(start.x, start.y, this.dragPointerPos.x, this.dragPointerPos.y);
      this.dragGfx.fillStyle(15909711, 0.95);
      this.dragGfx.fillCircle(this.dragPointerPos.x, this.dragPointerPos.y, 6);
    }
    spawnWaxSealPopup(port, label) {
      const pos = this.mapToScreen(port.u, port.v);
      const seal = this.add.image(pos.x, pos.y - 6, "wax_seal").setDepth(12).setScale(0.05);
      const txt = this.add.text(pos.x, pos.y - 26, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#2b1b10",
        backgroundColor: "#f5e8c8",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5).setDepth(13);
      this.tweens.add({
        targets: seal,
        scale: 0.16,
        duration: 180,
        ease: "Back.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: seal,
            alpha: 0,
            y: pos.y - 22,
            duration: 620,
            delay: 140,
            onComplete: () => seal.destroy()
          });
        }
      });
      this.tweens.add({
        targets: txt,
        y: pos.y - 52,
        alpha: 0,
        duration: 860,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    spawnAlertRing(port, color, text) {
      const pos = this.mapToScreen(port.u, port.v);
      const ring = this.add.circle(pos.x, pos.y, 16, color, 0).setStrokeStyle(4, color, 1).setDepth(12);
      const txt = this.add.text(pos.x, pos.y - 28, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#fff2e6",
        backgroundColor: "#9b2626",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5).setDepth(13);
      this.tweens.add({
        targets: ring,
        scale: 2.6,
        alpha: 0,
        duration: 650,
        ease: "Quad.easeOut",
        onComplete: () => ring.destroy()
      });
      this.tweens.add({
        targets: txt,
        y: pos.y - 56,
        alpha: 0,
        duration: 950,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
  };

  // src/ui/BroadsideUI.ts
  var BroadsideUI = class {
    sim;
    titleOverlay;
    btnStart;
    titleHint;
    hudTop;
    hudBottom;
    hudStageKicker;
    hudStageName;
    hudBoycottPct;
    hudThresholdPct;
    hudBoycottFill;
    hudThresholdMarker;
    hudSupportVal;
    hudInkPips;
    btnMute;
    feedPortrait;
    feedSpeaker;
    feedMsg;
    modeButtons;
    tooltipEl;
    modalOverlay;
    modalKicker;
    modalTitle;
    modalBody;
    modalStats;
    btnModalAction;
    modalActionKind = "next_stage";
    constructor(sim) {
      this.sim = sim;
      this.titleOverlay = document.getElementById("title-overlay");
      this.btnStart = document.getElementById("btn-start");
      this.titleHint = document.getElementById("title-hint-text");
      this.hudTop = document.getElementById("hud-top");
      this.hudBottom = document.getElementById("hud-bottom");
      this.hudStageKicker = document.getElementById("hud-stage-kicker");
      this.hudStageName = document.getElementById("hud-stage-name");
      this.hudBoycottPct = document.getElementById("hud-boycott-pct");
      this.hudThresholdPct = document.getElementById("hud-threshold-pct");
      this.hudBoycottFill = document.getElementById("hud-boycott-fill");
      this.hudThresholdMarker = document.getElementById("hud-threshold-marker");
      this.hudSupportVal = document.getElementById("hud-support-val");
      this.hudInkPips = document.getElementById("hud-ink-pips");
      this.btnMute = document.getElementById("btn-mute");
      this.feedPortrait = document.getElementById("feed-portrait");
      this.feedSpeaker = document.getElementById("feed-speaker");
      this.feedMsg = document.getElementById("feed-msg");
      this.modeButtons = {
        standard: document.getElementById("mode-standard"),
        cipher: document.getElementById("mode-cipher"),
        decoy: document.getElementById("mode-decoy")
      };
      this.tooltipEl = document.getElementById("port-tooltip");
      this.modalOverlay = document.getElementById("modal-overlay");
      this.modalKicker = document.getElementById("modal-kicker");
      this.modalTitle = document.getElementById("modal-title");
      this.modalBody = document.getElementById("modal-body");
      this.modalStats = document.getElementById("modal-stats");
      this.btnModalAction = document.getElementById("btn-modal-action");
      this.adaptTouchCopy();
      this.bindDomEvents();
      this.bindSimEvents();
      this.syncHud();
    }
    adaptTouchCopy() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      if (isCoarse) {
        this.titleHint.textContent = "Tap or drag between colonial ports to dispatch express riders, sustain homespun boycotts, and cross Parliament\u2019s repeal threshold.";
      }
    }
    markSceneReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Correspondence";
    }
    bindDomEvents() {
      this.btnStart.addEventListener("click", () => {
        if (this.btnStart.disabled) return;
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("press");
        this.startFromTitle();
      });
      this.btnMute.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        const muted = gameAudio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      for (const mode of ["standard", "cipher", "decoy"]) {
        this.modeButtons[mode].addEventListener("click", () => {
          gameAudio.unlockAndStartBgm();
          gameAudio.playSfx("press", { volume: 0.55 });
          this.sim.setDispatchMode(mode);
        });
      }
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.key === "1") this.sim.setDispatchMode("standard");
        if (e.key === "2") this.sim.setDispatchMode("cipher");
        if (e.key === "3") this.sim.setDispatchMode("decoy");
        if (e.key === "m" || e.key === "M") {
          const muted = gameAudio.toggleMute();
          this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
        }
      });
      this.btnModalAction.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playSfx("press");
        this.modalOverlay.classList.add("hidden");
        if (this.modalActionKind === "next_stage") {
          this.sim.startStage(this.sim.stageIndex + 1);
        } else {
          this.sim.startNewGame();
        }
        this.syncHud();
      });
    }
    bindSimEvents() {
      this.sim.on("state_changed", () => this.syncHud());
      this.sim.on("feed", (msg) => this.showFeed(msg));
      this.sim.on("stage_cleared", (stage) => {
        gameAudio.playSfx("repeal");
        this.showStageModal(stage, false);
      });
      this.sim.on("victory", () => {
        gameAudio.playSfx("repeal");
        this.showStageModal(STAGES[STAGES.length - 1], true);
      });
      this.sim.on("gameover", (reason) => {
        gameAudio.playSfx("collapse");
        this.showLossModal(reason);
      });
    }
    startFromTitle() {
      this.titleOverlay.classList.add("hidden");
      this.modalOverlay.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.hudBottom.classList.remove("hidden");
      this.sim.startNewGame();
      this.syncHud();
    }
    showFeed(msg) {
      const pct = msg.portrait * 33.3333;
      this.feedPortrait.style.backgroundPosition = `${pct}% 0%`;
      this.feedSpeaker.textContent = msg.speaker;
      this.feedSpeaker.style.color = msg.urgent ? "#9b2626" : "#2e485c";
      this.feedMsg.textContent = msg.text;
    }
    syncHud() {
      const snap = this.sim.getSnapshot();
      if (snap.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.hudTop.classList.add("hidden");
        this.hudBottom.classList.add("hidden");
        return;
      }
      this.titleOverlay.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.hudBottom.classList.remove("hidden");
      this.hudStageKicker.textContent = `Stage ${snap.stageIndex + 1} of ${STAGES.length} \xB7 ${snap.yearLabel}`;
      this.hudStageName.textContent = snap.stageName;
      this.hudBoycottPct.textContent = `${snap.boycottVolume}%`;
      this.hudThresholdPct.textContent = `${snap.threshold}%`;
      this.hudBoycottFill.style.width = `${snap.boycottVolume}%`;
      this.hudThresholdMarker.style.left = `${snap.threshold}%`;
      this.hudSupportVal.textContent = `${snap.tradeSupport}%`;
      this.hudSupportVal.className = `stat-val ${snap.tradeSupport <= 35 ? "danger" : "good"}`;
      if (this.hudInkPips.childElementCount !== snap.maxInk) {
        this.hudInkPips.innerHTML = "";
        for (let i = 0; i < snap.maxInk; i++) {
          const pip = document.createElement("span");
          pip.className = "ink-pip";
          this.hudInkPips.appendChild(pip);
        }
      }
      Array.from(this.hudInkPips.children).forEach((el, idx) => {
        el.classList.toggle("filled", idx < snap.ink);
      });
      for (const mode of ["standard", "cipher", "decoy"]) {
        const btn = this.modeButtons[mode];
        btn.classList.toggle("active", snap.dispatchMode === mode);
        btn.classList.toggle("disabled", snap.ink < DISPATCH_COSTS[mode]);
      }
    }
    showTooltip(port, screenX, screenY) {
      if (!port || this.sim.screen !== "playing") {
        this.tooltipEl.classList.add("hidden");
        return;
      }
      const neighbors = this.sim.adjacency.get(port.id) ?? [];
      let hasPatrol = false;
      let hasWeather = false;
      for (const nId of neighbors) {
        const r = this.sim.getRoadBetween(port.id, nId);
        if (r?.hazard === "patrol") hasPatrol = true;
        if (r?.hazard === "weather") hasWeather = true;
      }
      const statusLabel = port.status === "active" ? "Active Boycott" : port.status === "pressured" ? "Pressured / Wavering" : "Collapsed";
      const roadStatus = hasPatrol ? "Royal Patrol Nearby!" : hasWeather ? "Storm Delay on Road" : "Post Roads Clear";
      const blockadeLine = port.blockadedTimer > 0 ? `<div class="tt-row" style="color:#9b2626;font-weight:700;"><span>Governor Blockade</span><span>${Math.ceil(port.blockadedTimer)}s</span></div>` : "";
      this.tooltipEl.innerHTML = `
      <div class="tt-head">
        <span class="tt-name">${port.name}</span>
        <span class="tt-colony">${port.colony}</span>
      </div>
      <div class="tt-badge ${port.status}">${statusLabel}</div>
      <div class="tt-row"><span>Boycott / Homespun</span><strong>${Math.round(port.boycott)}%</strong></div>
      <div class="tt-row"><span>Customs Pressure</span><strong>${Math.round(port.pressure)}%</strong></div>
      <div class="tt-row"><span>Synced Neighbors</span><strong>${port.activeNeighbors}</strong></div>
      <div class="tt-row"><span>Roads</span><strong>${roadStatus}</strong></div>
      ${blockadeLine}
      <div class="tt-hint">Click or drag to dispatch rider</div>
    `;
      this.tooltipEl.classList.remove("hidden");
      const ttW = 228;
      const ttH = this.tooltipEl.offsetHeight || 150;
      const left = Math.min(window.innerWidth - ttW - 12, Math.max(12, screenX + 18));
      const top = Math.min(window.innerHeight - ttH - 12, Math.max(70, screenY - ttH * 0.4));
      this.tooltipEl.style.left = `${left}px`;
      this.tooltipEl.style.top = `${top}px`;
    }
    showStageModal(stage, isFinalVictory) {
      const snap = this.sim.getSnapshot();
      this.tooltipEl.classList.add("hidden");
      this.modalOverlay.classList.remove("hidden");
      this.modalKicker.textContent = isFinalVictory ? "1765\u20131775 \xB7 Full Colonial Solidarity" : `Stage ${stage.index + 1} Complete \xB7 ${stage.yearLabel}`;
      this.modalTitle.textContent = stage.repealHeadline;
      this.modalBody.textContent = stage.repealSummary;
      this.modalStats.innerHTML = `
      <span>Boycott: ${snap.boycottVolume}%</span>
      <span>Trade Support: ${snap.tradeSupport}%</span>
      <span>Dispatches: ${snap.dispatchesCompleted}</span>
    `;
      this.modalActionKind = isFinalVictory ? "restart" : "next_stage";
      this.btnModalAction.textContent = isFinalVictory ? "Play Again" : `Next Act: ${STAGES[stage.index + 1].actName}`;
    }
    showLossModal(reason) {
      const snap = this.sim.getSnapshot();
      this.tooltipEl.classList.add("hidden");
      this.modalOverlay.classList.remove("hidden");
      this.modalKicker.textContent = `${snap.yearLabel} \xB7 Boycott Fractured`;
      this.modalTitle.textContent = "Correspondence Network Collapsed";
      this.modalBody.textContent = reason;
      this.modalStats.innerHTML = `
      <span>Active Ports: ${snap.activePorts}/13</span>
      <span>Collapsed: ${snap.collapsedPorts}</span>
      <span>Leaks: ${snap.leaksTriggered}</span>
    `;
      this.modalActionKind = "restart";
      this.btnModalAction.textContent = "Retry Correspondence";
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
    void gameAudio.preload();
    const sim = new BoycottSim();
    const ui = new BroadsideUI(sim);
    const mapScene = new MapScene();
    mapScene.bindExternal(sim, {
      onHoverPort: (port, sx, sy) => ui.showTooltip(port, sx, sy),
      onSceneReady: () => ui.markSceneReady()
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#221810",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          sim.paused = true;
        });
        canvas.addEventListener("webglcontextrestored", () => {
          sim.paused = false;
        });
      }
    });
    const handle = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        sim.step(seconds);
        ui.syncHud();
      },
      pause() {
        sim.paused = true;
      },
      resume() {
        sim.paused = false;
      },
      start() {
        ui.startFromTitle();
      },
      dispatch(fromId, toId, mode) {
        return sim.dispatchRider(fromId, toId, mode);
      },
      setMode(mode) {
        sim.setDispatchMode(mode);
      },
      nextStage() {
        sim.startStage(sim.stageIndex + 1);
        ui.syncHud();
      },
      restart() {
        ui.startFromTitle();
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTF5TmN1bi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2NvbG9uaWVzLnRzIiwgIi4uL3NyYy9zaW0vQm95Y290dFNpbS50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3VpL0Jyb2Fkc2lkZVVJLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBCb3ljb3R0U2ltIH0gZnJvbSAnLi9zaW0vQm95Y290dFNpbSc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEJyb2Fkc2lkZVVJIH0gZnJvbSAnLi91aS9Ccm9hZHNpZGVVSSc7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgRGlzcGF0Y2hNb2RlLCBHYW1lSGFuZGxlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gRW5zdXJlIG9mZmxpbmUgU3BlY3RyYWwgZm9udCBpcyByZWFkeSBiZWZvcmUgUGhhc2VyIHJlbmRlcnMgcG9ydCBsYWJlbHNcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbGJhY2sgc2FmZWx5IHRvIEdlb3JnaWEgc2VyaWZcbiAgICB9XG4gIH1cblxuICB2b2lkIGdhbWVBdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IEJveWNvdHRTaW0oKTtcbiAgY29uc3QgdWkgPSBuZXcgQnJvYWRzaWRlVUkoc2ltKTtcbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcblxuICBtYXBTY2VuZS5iaW5kRXh0ZXJuYWwoc2ltLCB7XG4gICAgb25Ib3ZlclBvcnQ6IChwb3J0LCBzeCwgc3kpID0+IHVpLnNob3dUb29sdGlwKHBvcnQsIHN4LCBzeSksXG4gICAgb25TY2VuZVJlYWR5OiAoKSA9PiB1aS5tYXJrU2NlbmVSZWFkeSgpLFxuICB9KTtcblxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjIxODEwJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9O1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcblxuICAvLyBXZWJHTCBjb250ZXh0IGxvc3Qgc2FmZWd1YXJkXG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSk7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGRlYnVnZ2luZ1xuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgc2ltLnN0ZXAoc2Vjb25kcyk7XG4gICAgICB1aS5zeW5jSHVkKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgc3RhcnQoKSB7XG4gICAgICB1aS5zdGFydEZyb21UaXRsZSgpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2goZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZywgbW9kZT86IERpc3BhdGNoTW9kZSkge1xuICAgICAgcmV0dXJuIHNpbS5kaXNwYXRjaFJpZGVyKGZyb21JZCwgdG9JZCwgbW9kZSk7XG4gICAgfSxcbiAgICBzZXRNb2RlKG1vZGU6IERpc3BhdGNoTW9kZSkge1xuICAgICAgc2ltLnNldERpc3BhdGNoTW9kZShtb2RlKTtcbiAgICB9LFxuICAgIG5leHRTdGFnZSgpIHtcbiAgICAgIHNpbS5zdGFydFN0YWdlKHNpbS5zdGFnZUluZGV4ICsgMSk7XG4gICAgICB1aS5zeW5jSHVkKCk7XG4gICAgfSxcbiAgICByZXN0YXJ0KCkge1xuICAgICAgdWkuc3RhcnRGcm9tVGl0bGUoKTtcbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB0eXBlIHsgUG9ydENvbmZpZywgU3RhZ2VDb25maWcgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBDT0xPTklBTF9QT1JUUzogUG9ydENvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICdwb3J0c21vdXRoJyxcbiAgICBuYW1lOiAnUG9ydHNtb3V0aCcsXG4gICAgY29sb255OiAnTkgnLFxuICAgIHU6IDAuODU1LFxuICAgIHY6IDAuMTY1LFxuICAgIGxhYmVsT2Zmc2V0OiB7IHg6IC01OCwgeTogMiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYWxlbScsXG4gICAgbmFtZTogJ1NhbGVtJyxcbiAgICBjb2xvbnk6ICdNQScsXG4gICAgdTogMC44MDUsXG4gICAgdjogMC4yMixcbiAgICBsYWJlbE9mZnNldDogeyB4OiA0NiwgeTogNCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3N0b24nLFxuICAgIG5hbWU6ICdCb3N0b24nLFxuICAgIGNvbG9ueTogJ01BJyxcbiAgICB1OiAwLjc0OCxcbiAgICB2OiAwLjI2OCxcbiAgICBsYWJlbE9mZnNldDogeyB4OiAtNDYsIHk6IC0xNCB9LFxuICAgIGlzSHViOiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICduZXdwb3J0JyxcbiAgICBuYW1lOiAnTmV3cG9ydCcsXG4gICAgY29sb255OiAnUkknLFxuICAgIHU6IDAuNzA4LFxuICAgIHY6IDAuMzQ4LFxuICAgIGxhYmVsT2Zmc2V0OiB7IHg6IDQ4LCB5OiAxMiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICduZXdoYXZlbicsXG4gICAgbmFtZTogJ05ldyBIYXZlbicsXG4gICAgY29sb255OiAnQ1QnLFxuICAgIHU6IDAuNjQyLFxuICAgIHY6IDAuMjc4LFxuICAgIGxhYmVsT2Zmc2V0OiB7IHg6IC0yNCwgeTogLTM0IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ25ld3lvcmsnLFxuICAgIG5hbWU6ICdOZXcgWW9yaycsXG4gICAgY29sb255OiAnTlknLFxuICAgIHU6IDAuNTkyLFxuICAgIHY6IDAuMzQ4LFxuICAgIGxhYmVsT2Zmc2V0OiB7IHg6IDQ4LCB5OiAxNCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdwaGlsYWRlbHBoaWEnLFxuICAgIG5hbWU6ICdQaGlsYWRlbHBoaWEnLFxuICAgIGNvbG9ueTogJ1BBJyxcbiAgICB1OiAwLjUxOCxcbiAgICB2OiAwLjM4OCxcbiAgICBsYWJlbE9mZnNldDogeyB4OiAtNTYsIHk6IC0xNiB9LFxuICAgIGlzSHViOiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbm5hcG9saXMnLFxuICAgIG5hbWU6ICdBbm5hcG9saXMnLFxuICAgIGNvbG9ueTogJ01EJyxcbiAgICB1OiAwLjQ2MixcbiAgICB2OiAwLjQ2LFxuICAgIGxhYmVsT2Zmc2V0OiB7IHg6IC01MiwgeTogLTEyIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3dpbGxpYW1zYnVyZycsXG4gICAgbmFtZTogJ1dpbGxpYW1zYnVyZycsXG4gICAgY29sb255OiAnVkEnLFxuICAgIHU6IDAuNDI1LFxuICAgIHY6IDAuNTQyLFxuICAgIGxhYmVsT2Zmc2V0OiB7IHg6IC02MiwgeTogLTQgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbm9yZm9saycsXG4gICAgbmFtZTogJ05vcmZvbGsnLFxuICAgIGNvbG9ueTogJ1ZBJyxcbiAgICB1OiAwLjUwMixcbiAgICB2OiAwLjU4NSxcbiAgICBsYWJlbE9mZnNldDogeyB4OiA0OCwgeTogOCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICduZXdiZXJuJyxcbiAgICBuYW1lOiAnTmV3IEJlcm4nLFxuICAgIGNvbG9ueTogJ05DJyxcbiAgICB1OiAwLjQyMixcbiAgICB2OiAwLjY3MixcbiAgICBsYWJlbE9mZnNldDogeyB4OiA1MiwgeTogOCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaGFybGVzdG9uJyxcbiAgICBuYW1lOiAnQ2hhcmxlc3RvbicsXG4gICAgY29sb255OiAnU0MnLFxuICAgIHU6IDAuMzI4LFxuICAgIHY6IDAuNzQyLFxuICAgIGxhYmVsT2Zmc2V0OiB7IHg6IDU0LCB5OiAxMCB9LFxuICAgIGlzSHViOiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYXZhbm5haCcsXG4gICAgbmFtZTogJ1NhdmFubmFoJyxcbiAgICBjb2xvbnk6ICdHQScsXG4gICAgdTogMC4yMzIsXG4gICAgdjogMC44MDIsXG4gICAgbGFiZWxPZmZzZXQ6IHsgeDogNTIsIHk6IDIgfSxcbiAgfSxcbl07XG5cbi8qKiBQb3N0LXJvYWQgY29ubmVjdGlvbnMgbGlua2luZyB0aGUgMTMgcG9ydHMgYWxvbmcgdGhlIEF0bGFudGljIHBvc3QgbmV0d29yayAqL1xuZXhwb3J0IGNvbnN0IFBPU1RfUk9BRFM6IEFycmF5PFtzdHJpbmcsIHN0cmluZ10+ID0gW1xuICBbJ3BvcnRzbW91dGgnLCAnc2FsZW0nXSxcbiAgWydzYWxlbScsICdib3N0b24nXSxcbiAgWydib3N0b24nLCAnbmV3cG9ydCddLFxuICBbJ2Jvc3RvbicsICduZXdoYXZlbiddLFxuICBbJ25ld3BvcnQnLCAnbmV3aGF2ZW4nXSxcbiAgWyduZXdoYXZlbicsICduZXd5b3JrJ10sXG4gIFsnbmV3cG9ydCcsICduZXd5b3JrJ10sXG4gIFsnbmV3eW9yaycsICdwaGlsYWRlbHBoaWEnXSxcbiAgWydwaGlsYWRlbHBoaWEnLCAnYW5uYXBvbGlzJ10sXG4gIFsnYW5uYXBvbGlzJywgJ3dpbGxpYW1zYnVyZyddLFxuICBbJ2FubmFwb2xpcycsICdub3Jmb2xrJ10sXG4gIFsnd2lsbGlhbXNidXJnJywgJ25vcmZvbGsnXSxcbiAgWyd3aWxsaWFtc2J1cmcnLCAnbmV3YmVybiddLFxuICBbJ25vcmZvbGsnLCAnbmV3YmVybiddLFxuICBbJ25ld2Jlcm4nLCAnY2hhcmxlc3RvbiddLFxuICBbJ2NoYXJsZXN0b24nLCAnc2F2YW5uYWgnXSxcbl07XG5cbmV4cG9ydCBjb25zdCBTVEFHRVM6IFN0YWdlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpbmRleDogMCxcbiAgICB5ZWFyTGFiZWw6ICcxNzY1JyxcbiAgICBhY3ROYW1lOiAnVGhlIFN0YW1wIEFjdCcsXG4gICAgdGhyZXNob2xkOiA2MixcbiAgICBwcmVzc3VyZVJhdGU6IDIuMSxcbiAgICBkZWNheVJhdGU6IDEuNSxcbiAgICBtYXhQYXRyb2xzOiAxLFxuICAgIG1heFdlYXRoZXI6IDEsXG4gICAgZXZlbnRJbnRlcnZhbDogMTEsXG4gICAgaW50cm9NZXNzYWdlOlxuICAgICAgJ1BhcmxpYW1lbnQgaGFzIGVuYWN0ZWQgdGhlIFN0YW1wIEFjdCEgRGlzcGF0Y2ggZXhwcmVzcyByaWRlcnMgZnJvbSBCb3N0b24sIFBoaWxhZGVscGhpYSwgYW5kIENoYXJsZXN0b24gdG8gc3luY2hyb25pemUgbm9uLWltcG9ydGF0aW9uLicsXG4gICAgcmVwZWFsSGVhZGxpbmU6ICdTdGFtcCBBY3QgUmVwZWFsZWQhJyxcbiAgICByZXBlYWxTdW1tYXJ5OlxuICAgICAgJ0xvbmRvbiBtZXJjaGFudHMgZmxvb2RlZCBQYXJsaWFtZW50IHdpdGggcGV0aXRpb25zIGFzIGNvbG9uaWFsIG5vbi1pbXBvcnRhdGlvbiBoYWx0ZWQgQnJpdGlzaCBleHBvcnRzLiBZb3VyIENvbW1pdHRlZXMgb2YgQ29ycmVzcG9uZGVuY2UgaGVsZCBmaXJtIHdpdGhvdXQgZnJhY3R1cmUhJyxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAxLFxuICAgIHllYXJMYWJlbDogJzE3NjdcdTIwMTMxNzcwJyxcbiAgICBhY3ROYW1lOiAnVGhlIFRvd25zaGVuZCBEdXRpZXMnLFxuICAgIHRocmVzaG9sZDogNzQsXG4gICAgcHJlc3N1cmVSYXRlOiAyLjgsXG4gICAgZGVjYXlSYXRlOiAxLjksXG4gICAgbWF4UGF0cm9sczogMixcbiAgICBtYXhXZWF0aGVyOiAyLFxuICAgIGV2ZW50SW50ZXJ2YWw6IDkuNSxcbiAgICBpbnRyb01lc3NhZ2U6XG4gICAgICAnTmV3IGN1c3RvbXMgZHV0aWVzIHRhcmdldCB0ZWEsIGdsYXNzLCBwYXBlciwgYW5kIGxlYWQuIERhdWdodGVycyBvZiBMaWJlcnR5IHNwaW5uaW5nIGJlZXMgYXJlIHJpc2luZ1x1MjAxNHVzZSBDaXBoZXIgTWFpbCB0byBldmFkZSBSb3lhbCBwYXRyb2xzIScsXG4gICAgcmVwZWFsSGVhZGxpbmU6ICdUb3duc2hlbmQgRHV0aWVzIFJlcGVhbGVkIScsXG4gICAgcmVwZWFsU3VtbWFyeTpcbiAgICAgICdIb21lc3B1biB0ZXh0aWxlcyByZXBsYWNlZCBpbXBvcnRlZCBjbG90aCBhY3Jvc3MgdGhlIHNlYWJvYXJkLCBmb3JjaW5nIFBhcmxpYW1lbnQgdG8gcmVwZWFsIGV2ZXJ5IFRvd25zaGVuZCBkdXR5IHNhdmUgdGhlIHN5bWJvbGljIHRheCBvbiB0ZWEuJyxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAyLFxuICAgIHllYXJMYWJlbDogJzE3NzNcdTIwMTMxNzc1JyxcbiAgICBhY3ROYW1lOiAnVGVhICYgQ29lcmNpdmUgQWN0cycsXG4gICAgdGhyZXNob2xkOiA4NCxcbiAgICBwcmVzc3VyZVJhdGU6IDMuNCxcbiAgICBkZWNheVJhdGU6IDIuMyxcbiAgICBtYXhQYXRyb2xzOiAzLFxuICAgIG1heFdlYXRoZXI6IDIsXG4gICAgZXZlbnRJbnRlcnZhbDogOC41LFxuICAgIGludHJvTWVzc2FnZTpcbiAgICAgICdSb3lhbCBHb3Zlcm5vcnMgaGF2ZSB0aWdodGVuZWQgY3VzdG9tcyBibG9ja2FkZXMgYWNyb3NzIHRoZSBjb2FzdCEgVXNlIERlY295IFJpZGVycyB0byBicmVhayBwYXRyb2xzIGFuZCB1bml0ZSBhbGwgMTMgcG9ydHMgaW4gdGhlIENvbnRpbmVudGFsIEFzc29jaWF0aW9uLicsXG4gICAgcmVwZWFsSGVhZGxpbmU6ICdDb2xvbmlhbCBTb2xpZGFyaXR5IEFjaGlldmVkIScsXG4gICAgcmVwZWFsU3VtbWFyeTpcbiAgICAgICdGcm9tIFBvcnRzbW91dGggdG8gU2F2YW5uYWgsIHlvdXIgZXhwcmVzcyByaWRlcnMgZm9yZ2VkIGFuIHVuYnJva2VuIG5ldHdvcmsgb2YgQ29tbWl0dGVlcyBvZiBDb3JyZXNwb25kZW5jZVx1MjAxNHN1c3RhaW5pbmcgdGhlIENvbnRpbmVudGFsIGJveWNvdHQgd2l0aG91dCBwcmVtYXR1cmUgZnJhY3R1cmUhJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBESVNQQVRDSF9DT1NUUyA9IHtcbiAgc3RhbmRhcmQ6IDAsXG4gIGNpcGhlcjogMSxcbiAgZGVjb3k6IDIsXG59IGFzIGNvbnN0O1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBDT0xPTklBTF9QT1JUUywgRElTUEFUQ0hfQ09TVFMsIFBPU1RfUk9BRFMsIFNUQUdFUyB9IGZyb20gJy4uL2RhdGEvY29sb25pZXMnO1xuaW1wb3J0IHR5cGUge1xuICBEaXNwYXRjaE1vZGUsXG4gIEZlZWRNZXNzYWdlLFxuICBQb3J0U3RhdGUsXG4gIFJvYWRTdGF0ZSxcbiAgUmlkZXJTdGF0ZSxcbiAgU2NyZWVuU3RhdGUsXG4gIFNpbVNuYXBzaG90LFxuICBTdGFnZUNvbmZpZyxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlX2NoYW5nZWQ6ICgpID0+IHZvaWQ7XG4gIGZlZWQ6IChtc2c6IEZlZWRNZXNzYWdlKSA9PiB2b2lkO1xuICByaWRlcl9kaXNwYXRjaGVkOiAocmlkZXI6IFJpZGVyU3RhdGUpID0+IHZvaWQ7XG4gIHJpZGVyX2Fycml2ZWQ6IChpbmZvOiB7IHJpZGVyOiBSaWRlclN0YXRlOyBwb3J0OiBQb3J0U3RhdGU7IGJveWNvdHRHYWluOiBudW1iZXIgfSkgPT4gdm9pZDtcbiAgcmlkZXJfaW50ZXJjZXB0ZWQ6IChpbmZvOiB7IHJpZGVyOiBSaWRlclN0YXRlOyBwb3J0OiBQb3J0U3RhdGU7IHJvYWQ6IFJvYWRTdGF0ZSB9KSA9PiB2b2lkO1xuICBwb3J0X2NvbGxhcHNlZDogKHBvcnQ6IFBvcnRTdGF0ZSkgPT4gdm9pZDtcbiAgc3RhZ2VfY2xlYXJlZDogKHN0YWdlOiBTdGFnZUNvbmZpZykgPT4gdm9pZDtcbiAgdmljdG9yeTogKCkgPT4gdm9pZDtcbiAgZ2FtZW92ZXI6IChyZWFzb246IHN0cmluZykgPT4gdm9pZDtcbiAgbW9kZV9jaGFuZ2VkOiAobW9kZTogRGlzcGF0Y2hNb2RlKSA9PiB2b2lkO1xuICBzZWxlY3Rpb25fY2hhbmdlZDogKHBvcnRJZDogc3RyaW5nIHwgbnVsbCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEJveWNvdHRTaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHN0YWdlSW5kZXggPSAwO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgdHJhZGVTdXBwb3J0ID0gMTAwO1xuICBwdWJsaWMgaW5rID0gMztcbiAgcHVibGljIHJlYWRvbmx5IG1heEluayA9IDU7XG4gIHB1YmxpYyBpbmtSZWdlblByb2dyZXNzID0gMDtcbiAgcHVibGljIHNlbGVjdGVkUG9ydElkOiBzdHJpbmcgfCBudWxsID0gJ3BoaWxhZGVscGhpYSc7XG4gIHB1YmxpYyBkaXNwYXRjaE1vZGU6IERpc3BhdGNoTW9kZSA9ICdzdGFuZGFyZCc7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgcG9ydHMgPSBuZXcgTWFwPHN0cmluZywgUG9ydFN0YXRlPigpO1xuICBwdWJsaWMgcm9hZHMgPSBuZXcgTWFwPHN0cmluZywgUm9hZFN0YXRlPigpO1xuICBwdWJsaWMgcmlkZXJzOiBSaWRlclN0YXRlW10gPSBbXTtcbiAgcHVibGljIGFkamFjZW5jeSA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmdbXT4oKTtcblxuICBwdWJsaWMgZGlzcGF0Y2hlc0NvbXBsZXRlZCA9IDA7XG4gIHB1YmxpYyBsZWFrc1RyaWdnZXJlZCA9IDA7XG4gIHB1YmxpYyBsb3NzUmVhc29uID0gJyc7XG5cbiAgcHJpdmF0ZSBuZXh0UmlkZXJJZCA9IDE7XG4gIHByaXZhdGUgZXZlbnRUaW1lciA9IDY7XG4gIHByaXZhdGUgdGl0bGVBbWJpZW50VGltZXIgPSAxLjI7XG4gIHByaXZhdGUgdGhyZXNob2xkSG9sZFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBybmdTdGF0ZSA9IDE3NjU7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLmJ1aWxkTmV0d29yaygpO1xuICAgIHRoaXMuc2V0dXBUaXRsZURlbW9TdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIHRoaXMucm5nU3RhdGUgPSAodGhpcy5ybmdTdGF0ZSAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTdGF0ZSAvIDB4ZmZmZmZmZmY7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkTmV0d29yaygpOiB2b2lkIHtcbiAgICB0aGlzLnBvcnRzLmNsZWFyKCk7XG4gICAgdGhpcy5yb2Fkcy5jbGVhcigpO1xuICAgIHRoaXMuYWRqYWNlbmN5LmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBDT0xPTklBTF9QT1JUUykge1xuICAgICAgdGhpcy5wb3J0cy5zZXQoY2ZnLmlkLCB7XG4gICAgICAgIGlkOiBjZmcuaWQsXG4gICAgICAgIG5hbWU6IGNmZy5uYW1lLFxuICAgICAgICBjb2xvbnk6IGNmZy5jb2xvbnksXG4gICAgICAgIHU6IGNmZy51LFxuICAgICAgICB2OiBjZmcudixcbiAgICAgICAgbGFiZWxPZmZzZXQ6IGNmZy5sYWJlbE9mZnNldCxcbiAgICAgICAgaXNIdWI6IEJvb2xlYW4oY2ZnLmlzSHViKSxcbiAgICAgICAgYm95Y290dDogY2ZnLmlzSHViID8gNzQgOiA0MixcbiAgICAgICAgcHJlc3N1cmU6IGNmZy5pc0h1YiA/IDEyIDogMjIsXG4gICAgICAgIHN0YXR1czogY2ZnLmlzSHViID8gJ2FjdGl2ZScgOiAncHJlc3N1cmVkJyxcbiAgICAgICAgYmxvY2thZGVkVGltZXI6IDAsXG4gICAgICAgIGJvb3N0Rmxhc2g6IDAsXG4gICAgICAgIGFjdGl2ZU5laWdoYm9yczogMCxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5hZGphY2VuY3kuc2V0KGNmZy5pZCwgW10pO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2EsIGJdIG9mIFBPU1RfUk9BRFMpIHtcbiAgICAgIGNvbnN0IGlkID0gdGhpcy5tYWtlUm9hZElkKGEsIGIpO1xuICAgICAgdGhpcy5yb2Fkcy5zZXQoaWQsIHtcbiAgICAgICAgaWQsXG4gICAgICAgIGZyb21JZDogYSxcbiAgICAgICAgdG9JZDogYixcbiAgICAgICAgaGF6YXJkOiAnbm9uZScsXG4gICAgICAgIGhhemFyZFRpbWVyOiAwLFxuICAgICAgICBwYXRyb2xQcm9ncmVzczogMC41LFxuICAgICAgICBwYXRyb2xEaXI6IDEsXG4gICAgICAgIHN5bmNHbG93OiAwLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmFkamFjZW5jeS5nZXQoYSk/LnB1c2goYik7XG4gICAgICB0aGlzLmFkamFjZW5jeS5nZXQoYik/LnB1c2goYSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIG1ha2VSb2FkSWQoYTogc3RyaW5nLCBiOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHJldHVybiBhIDwgYiA/IGAke2F9X18ke2J9YCA6IGAke2J9X18ke2F9YDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSb2FkQmV0d2VlbihhOiBzdHJpbmcsIGI6IHN0cmluZyk6IFJvYWRTdGF0ZSB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMucm9hZHMuZ2V0KHRoaXMubWFrZVJvYWRJZChhLCBiKSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhZ2UoKTogU3RhZ2VDb25maWcge1xuICAgIHJldHVybiBTVEFHRVNbTWF0aC5taW4odGhpcy5zdGFnZUluZGV4LCBTVEFHRVMubGVuZ3RoIC0gMSldO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cFRpdGxlRGVtb1N0YXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3RpdGxlJztcbiAgICB0aGlzLnJpZGVycyA9IFtdO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBvcnRzLnZhbHVlcygpKSB7XG4gICAgICBwLmJveWNvdHQgPSBwLmlzSHViID8gODAgOiA1NDtcbiAgICAgIHAucHJlc3N1cmUgPSBwLmlzSHViID8gMTAgOiAyMjtcbiAgICAgIHAuYmxvY2thZGVkVGltZXIgPSAwO1xuICAgICAgcC5zdGF0dXMgPSBwLmJveWNvdHQgPj0gNTUgPyAnYWN0aXZlJyA6ICdwcmVzc3VyZWQnO1xuICAgIH1cbiAgICB0aGlzLnJlY29tcHV0ZU5laWdoYm9ycygpO1xuICAgIHRoaXMuc3Bhd25UaXRsZVJpZGVyKCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduVGl0bGVSaWRlcigpOiB2b2lkIHtcbiAgICBjb25zdCByb2FkTGlzdCA9IEFycmF5LmZyb20odGhpcy5yb2Fkcy52YWx1ZXMoKSk7XG4gICAgaWYgKHJvYWRMaXN0Lmxlbmd0aCA9PT0gMCB8fCB0aGlzLnJpZGVycy5sZW5ndGggPj0gMykgcmV0dXJuO1xuICAgIGNvbnN0IHJvYWQgPSByb2FkTGlzdFtNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIHJvYWRMaXN0Lmxlbmd0aCldO1xuICAgIGNvbnN0IGZvcndhcmQgPSB0aGlzLm5leHRSYW5kKCkgPiAwLjU7XG4gICAgdGhpcy5yaWRlcnMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0UmlkZXJJZCsrLFxuICAgICAgZnJvbUlkOiBmb3J3YXJkID8gcm9hZC5mcm9tSWQgOiByb2FkLnRvSWQsXG4gICAgICB0b0lkOiBmb3J3YXJkID8gcm9hZC50b0lkIDogcm9hZC5mcm9tSWQsXG4gICAgICByb2FkSWQ6IHJvYWQuaWQsXG4gICAgICBtb2RlOiAnc3RhbmRhcmQnLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBzcGVlZDogMC4yOCxcbiAgICAgIGRlbGF5ZWQ6IGZhbHNlLFxuICAgICAgZGVhZGxpbmU6IDEwLFxuICAgICAgbWF4RGVhZGxpbmU6IDEwLFxuICAgICAgbWlzc2VkRGVhZGxpbmU6IGZhbHNlLFxuICAgICAgaW50ZXJjZXB0Q2hlY2tlZDogdHJ1ZSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFnZUluZGV4ID0gMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmRpc3BhdGNoZXNDb21wbGV0ZWQgPSAwO1xuICAgIHRoaXMubGVha3NUcmlnZ2VyZWQgPSAwO1xuICAgIHRoaXMubG9zc1JlYXNvbiA9ICcnO1xuICAgIHRoaXMuc3RhcnRTdGFnZSgwKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydFN0YWdlKGluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0YWdlSW5kZXggPSBNYXRoLm1heCgwLCBNYXRoLm1pbihpbmRleCwgU1RBR0VTLmxlbmd0aCAtIDEpKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMucmlkZXJzID0gW107XG4gICAgdGhpcy50cmFkZVN1cHBvcnQgPSB0aGlzLnN0YWdlSW5kZXggPT09IDAgPyAxMDAgOiBNYXRoLm1pbigxMDAsIE1hdGgubWF4KDcwLCB0aGlzLnRyYWRlU3VwcG9ydCArIDI1KSk7XG4gICAgdGhpcy5pbmsgPSAzO1xuICAgIHRoaXMuaW5rUmVnZW5Qcm9ncmVzcyA9IDA7XG4gICAgdGhpcy5kaXNwYXRjaE1vZGUgPSAnc3RhbmRhcmQnO1xuICAgIHRoaXMuc2VsZWN0ZWRQb3J0SWQgPSAncGhpbGFkZWxwaGlhJztcbiAgICB0aGlzLnRocmVzaG9sZEhvbGRUaW1lciA9IDA7XG4gICAgdGhpcy5ldmVudFRpbWVyID0gNS41O1xuXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucG9ydHMudmFsdWVzKCkpIHtcbiAgICAgIHAuYmxvY2thZGVkVGltZXIgPSAwO1xuICAgICAgcC5ib29zdEZsYXNoID0gMDtcbiAgICAgIGlmIChwLmlzSHViKSB7XG4gICAgICAgIHAuYm95Y290dCA9IDc2O1xuICAgICAgICBwLnByZXNzdXJlID0gMTI7XG4gICAgICAgIHAuc3RhdHVzID0gJ2FjdGl2ZSc7XG4gICAgICB9IGVsc2UgaWYgKFsnbmV3eW9yaycsICdzYWxlbScsICdhbm5hcG9saXMnLCAnbmV3YmVybiddLmluY2x1ZGVzKHAuaWQpKSB7XG4gICAgICAgIHAuYm95Y290dCA9IDQ2O1xuICAgICAgICBwLnByZXNzdXJlID0gMjA7XG4gICAgICAgIHAuc3RhdHVzID0gJ3ByZXNzdXJlZCc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwLmJveWNvdHQgPSAzMDtcbiAgICAgICAgcC5wcmVzc3VyZSA9IDI0O1xuICAgICAgICBwLnN0YXR1cyA9ICdwcmVzc3VyZWQnO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3Qgcm9hZCBvZiB0aGlzLnJvYWRzLnZhbHVlcygpKSB7XG4gICAgICByb2FkLmhhemFyZCA9ICdub25lJztcbiAgICAgIHJvYWQuaGF6YXJkVGltZXIgPSAwO1xuICAgICAgcm9hZC5wYXRyb2xQcm9ncmVzcyA9IDAuNTtcbiAgICAgIHJvYWQuc3luY0dsb3cgPSAwO1xuICAgIH1cblxuICAgIC8vIFNlZWQgaW5pdGlhbCBoYXphcmQgZm9yIGltbWVkaWF0ZSBzdHJhdGVnaWMgaW50ZXJlc3RcbiAgICBjb25zdCBpbml0aWFsUGF0cm9sUm9hZCA9XG4gICAgICB0aGlzLnN0YWdlSW5kZXggPT09IDBcbiAgICAgICAgPyB0aGlzLmdldFJvYWRCZXR3ZWVuKCduZXd5b3JrJywgJ3BoaWxhZGVscGhpYScpXG4gICAgICAgIDogdGhpcy5nZXRSb2FkQmV0d2VlbignYm9zdG9uJywgJ25ld2hhdmVuJyk7XG4gICAgaWYgKGluaXRpYWxQYXRyb2xSb2FkKSB7XG4gICAgICBpbml0aWFsUGF0cm9sUm9hZC5oYXphcmQgPSAncGF0cm9sJztcbiAgICAgIGluaXRpYWxQYXRyb2xSb2FkLmhhemFyZFRpbWVyID0gMjY7XG4gICAgICBpbml0aWFsUGF0cm9sUm9hZC5wYXRyb2xQcm9ncmVzcyA9IDAuMzU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhZ2VJbmRleCA+PSAxKSB7XG4gICAgICBjb25zdCB3ZWF0aGVyUm9hZCA9IHRoaXMuZ2V0Um9hZEJldHdlZW4oJ3dpbGxpYW1zYnVyZycsICduZXdiZXJuJyk7XG4gICAgICBpZiAod2VhdGhlclJvYWQpIHtcbiAgICAgICAgd2VhdGhlclJvYWQuaGF6YXJkID0gJ3dlYXRoZXInO1xuICAgICAgICB3ZWF0aGVyUm9hZC5oYXphcmRUaW1lciA9IDIyO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlTmVpZ2hib3JzKCk7XG4gICAgY29uc3Qgc3RhZ2UgPSB0aGlzLmdldFN0YWdlKCk7XG4gICAgdGhpcy5lbWl0KCdtb2RlX2NoYW5nZWQnLCB0aGlzLmRpc3BhdGNoTW9kZSk7XG4gICAgdGhpcy5lbWl0KCdzZWxlY3Rpb25fY2hhbmdlZCcsIHRoaXMuc2VsZWN0ZWRQb3J0SWQpO1xuICAgIHRoaXMuZW1pdCgnZmVlZCcsIHtcbiAgICAgIHBvcnRyYWl0OiAwLFxuICAgICAgc3BlYWtlcjogJ1ByaW50LVNob3AgT3JnYW5pemVyJyxcbiAgICAgIHRleHQ6IHN0YWdlLmludHJvTWVzc2FnZSxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXREaXNwYXRjaE1vZGUobW9kZTogRGlzcGF0Y2hNb2RlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZGlzcGF0Y2hNb2RlID09PSBtb2RlKSByZXR1cm47XG4gICAgdGhpcy5kaXNwYXRjaE1vZGUgPSBtb2RlO1xuICAgIHRoaXMuZW1pdCgnbW9kZV9jaGFuZ2VkJywgbW9kZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0UG9ydChwb3J0SWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkUG9ydElkID0gcG9ydElkO1xuICAgIHRoaXMuZW1pdCgnc2VsZWN0aW9uX2NoYW5nZWQnLCBwb3J0SWQpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVfY2hhbmdlZCcpO1xuICB9XG5cbiAgLyoqXG4gICAqIFNtYXJ0IHNpbmdsZS1jbGljayBpbnRlcmFjdGlvbjpcbiAgICogLSBJZiBzZWxlY3RlZCBwb3J0IGlzIGFkamFjZW50IHRvIGNsaWNrZWQgcG9ydCBhbmQgbm90IGNvbGxhcHNlZCAtPiBkaXNwYXRjaCFcbiAgICogLSBFbHNlIGlmIGNsaWNrZWQgcG9ydCBpcyBwcmVzc3VyZWQvY29sbGFwc2VkIChvciBuZWVkcyBoZWxwKSBhbmQgaGFzIGFuIGFkamFjZW50IG5vbi1jb2xsYXBzZWQgcG9ydCAtPiBhdXRvLWRpc3BhdGNoIGZyb20gc3Ryb25nZXN0IG5laWdoYm9yIVxuICAgKiAtIEVsc2Ugc2VsZWN0IHRoZSBjbGlja2VkIHBvcnQgYXMgdGhlIG5ldyBvcmlnaW4uXG4gICAqL1xuICBwdWJsaWMgaGFuZGxlUG9ydENsaWNrKHBvcnRJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0YXJnZXQgPSB0aGlzLnBvcnRzLmdldChwb3J0SWQpO1xuICAgIGlmICghdGFyZ2V0KSByZXR1cm4gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5zZWxlY3RlZFBvcnRJZCAmJiB0aGlzLnNlbGVjdGVkUG9ydElkICE9PSBwb3J0SWQpIHtcbiAgICAgIGNvbnN0IHNlbGVjdGVkID0gdGhpcy5wb3J0cy5nZXQodGhpcy5zZWxlY3RlZFBvcnRJZCk7XG4gICAgICBpZiAoc2VsZWN0ZWQgJiYgc2VsZWN0ZWQuc3RhdHVzICE9PSAnY29sbGFwc2VkJyAmJiB0aGlzLmdldFJvYWRCZXR3ZWVuKHRoaXMuc2VsZWN0ZWRQb3J0SWQsIHBvcnRJZCkpIHtcbiAgICAgICAgY29uc3QgZGlzcGF0Y2hlZCA9IHRoaXMuZGlzcGF0Y2hSaWRlcih0aGlzLnNlbGVjdGVkUG9ydElkLCBwb3J0SWQpO1xuICAgICAgICBpZiAoZGlzcGF0Y2hlZCkge1xuICAgICAgICAgIGlmICh0YXJnZXQuc3RhdHVzICE9PSAnY29sbGFwc2VkJykge1xuICAgICAgICAgICAgdGhpcy5zZWxlY3RQb3J0KHBvcnRJZCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXV0by1yb3V0ZSBmcm9tIGJlc3QgYWRqYWNlbnQgbm9uLWNvbGxhcHNlZCBwb3J0IGlmIHRhcmdldCBpcyBub3Qgc2VsZWN0ZWQgYW5kIG5lZWRzIGRpc3BhdGNoXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRQb3J0SWQgIT09IHBvcnRJZCkge1xuICAgICAgY29uc3QgbmVpZ2hib3JzID0gdGhpcy5hZGphY2VuY3kuZ2V0KHBvcnRJZCkgPz8gW107XG4gICAgICBsZXQgYmVzdFNvdXJjZTogUG9ydFN0YXRlIHwgbnVsbCA9IG51bGw7XG4gICAgICBmb3IgKGNvbnN0IG5JZCBvZiBuZWlnaGJvcnMpIHtcbiAgICAgICAgY29uc3QgbiA9IHRoaXMucG9ydHMuZ2V0KG5JZCk7XG4gICAgICAgIGlmICghbiB8fCBuLnN0YXR1cyA9PT0gJ2NvbGxhcHNlZCcpIGNvbnRpbnVlO1xuICAgICAgICBpZiAoIWJlc3RTb3VyY2UgfHwgbi5ib3ljb3R0ID4gYmVzdFNvdXJjZS5ib3ljb3R0KSB7XG4gICAgICAgICAgYmVzdFNvdXJjZSA9IG47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChiZXN0U291cmNlICYmICh0YXJnZXQuc3RhdHVzICE9PSAnYWN0aXZlJyB8fCB0YXJnZXQuYm95Y290dCA8IDg1KSkge1xuICAgICAgICBjb25zdCBkaXNwYXRjaGVkID0gdGhpcy5kaXNwYXRjaFJpZGVyKGJlc3RTb3VyY2UuaWQsIHBvcnRJZCk7XG4gICAgICAgIGlmIChkaXNwYXRjaGVkKSB7XG4gICAgICAgICAgdGhpcy5zZWxlY3RQb3J0KHRhcmdldC5zdGF0dXMgIT09ICdjb2xsYXBzZWQnID8gcG9ydElkIDogYmVzdFNvdXJjZS5pZCk7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGFyZ2V0LnN0YXR1cyAhPT0gJ2NvbGxhcHNlZCcpIHtcbiAgICAgIHRoaXMuc2VsZWN0UG9ydChwb3J0SWQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWQnLCB7XG4gICAgICAgIHBvcnRyYWl0OiAwLFxuICAgICAgICBzcGVha2VyOiAnUHJpbnQtU2hvcCBPcmdhbml6ZXInLFxuICAgICAgICB0ZXh0OiBgJHt0YXJnZXQubmFtZX0gaGFzIGNvbGxhcHNlZCB1bmRlciBjdXN0b21zIHByZXNzdXJlISBDbGljayBhbiBhZGphY2VudCBhY3RpdmUgcG9ydCBvciBkcmFnIGZyb20gYSBuZWlnaGJvciB0byBzZW5kIHJlbGllZi5gLFxuICAgICAgICB1cmdlbnQ6IHRydWUsXG4gICAgICB9KTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoUmlkZXIoZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZywgbW9kZU92ZXJyaWRlPzogRGlzcGF0Y2hNb2RlKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoZnJvbUlkID09PSB0b0lkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZnJvbVBvcnQgPSB0aGlzLnBvcnRzLmdldChmcm9tSWQpO1xuICAgIGNvbnN0IHRvUG9ydCA9IHRoaXMucG9ydHMuZ2V0KHRvSWQpO1xuICAgIGNvbnN0IHJvYWQgPSB0aGlzLmdldFJvYWRCZXR3ZWVuKGZyb21JZCwgdG9JZCk7XG4gICAgaWYgKCFmcm9tUG9ydCB8fCAhdG9Qb3J0IHx8ICFyb2FkKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKGZyb21Qb3J0LnN0YXR1cyA9PT0gJ2NvbGxhcHNlZCcpIHtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZCcsIHtcbiAgICAgICAgcG9ydHJhaXQ6IDAsXG4gICAgICAgIHNwZWFrZXI6ICdQcmludC1TaG9wIE9yZ2FuaXplcicsXG4gICAgICAgIHRleHQ6IGAke2Zyb21Qb3J0Lm5hbWV9IGlzIGNvbGxhcHNlZCBhbmQgY2Fubm90IGRpc3BhdGNoIHJpZGVycyB1bnRpbCByZWxpZXZlZC5gLFxuICAgICAgICB1cmdlbnQ6IHRydWUsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBjb25zdCBtb2RlID0gbW9kZU92ZXJyaWRlID8/IHRoaXMuZGlzcGF0Y2hNb2RlO1xuICAgIGNvbnN0IGNvc3QgPSBESVNQQVRDSF9DT1NUU1ttb2RlXTtcbiAgICBpZiAodGhpcy5pbmsgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWQnLCB7XG4gICAgICAgIHBvcnRyYWl0OiAwLFxuICAgICAgICBzcGVha2VyOiAnUHJpbnQtU2hvcCBPcmdhbml6ZXInLFxuICAgICAgICB0ZXh0OiBgTm90IGVub3VnaCBQcmludC1TaG9wIEluayBmb3IgJHttb2RlID09PSAnY2lwaGVyJyA/ICdDaXBoZXIgTWFpbCcgOiAnRGVjb3kgUmlkZXInfS4gV2FpdCBmb3IgcHJlc3NlcyB0byByZWZpbGwgb3Igc2VuZCBhIFN0YW5kYXJkIFJpZGVyLmAsXG4gICAgICAgIHVyZ2VudDogdHJ1ZSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8vIENhcCBzaW11bHRhbmVvdXMgcmlkZXJzIG9uIHNhbWUgcm9hZCB0byBhdm9pZCBzcGFtXG4gICAgY29uc3QgYWN0aXZlT25Sb2FkID0gdGhpcy5yaWRlcnMuZmlsdGVyKChyKSA9PiByLnJvYWRJZCA9PT0gcm9hZC5pZCkubGVuZ3RoO1xuICAgIGlmIChhY3RpdmVPblJvYWQgPj0gMikgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5pbmsgLT0gY29zdDtcbiAgICBjb25zdCBpc1dlYXRoZXIgPSByb2FkLmhhemFyZCA9PT0gJ3dlYXRoZXInO1xuICAgIGNvbnN0IGJhc2VTcGVlZCA9IG1vZGUgPT09ICdkZWNveScgPyAwLjQyIDogbW9kZSA9PT0gJ2NpcGhlcicgPyAwLjM3IDogMC4zNjtcbiAgICBjb25zdCBzcGVlZCA9IGlzV2VhdGhlciA/IGJhc2VTcGVlZCAqIDAuNTYgOiBiYXNlU3BlZWQ7XG4gICAgY29uc3QgbWF4RGVhZGxpbmUgPSBpc1dlYXRoZXIgPyAzLjggOiA2LjA7XG5cbiAgICBjb25zdCByaWRlcjogUmlkZXJTdGF0ZSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRSaWRlcklkKyssXG4gICAgICBmcm9tSWQsXG4gICAgICB0b0lkLFxuICAgICAgcm9hZElkOiByb2FkLmlkLFxuICAgICAgbW9kZSxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgc3BlZWQsXG4gICAgICBkZWxheWVkOiBpc1dlYXRoZXIsXG4gICAgICBkZWFkbGluZTogbWF4RGVhZGxpbmUsXG4gICAgICBtYXhEZWFkbGluZSxcbiAgICAgIG1pc3NlZERlYWRsaW5lOiBmYWxzZSxcbiAgICAgIGludGVyY2VwdENoZWNrZWQ6IGZhbHNlLFxuICAgIH07XG5cbiAgICB0aGlzLnJpZGVycy5wdXNoKHJpZGVyKTtcblxuICAgIC8vIEF1dG8tcmVzZXQgdG8gc3RhbmRhcmQgbW9kZSBhZnRlciBzcGVuZGluZyBzcGVjaWFsIGluayBzbyBwbGF5ZXIgZG9lc24ndCB3YXN0ZSBpbmsgYWNjaWRlbnRhbGx5XG4gICAgaWYgKG1vZGUgIT09ICdzdGFuZGFyZCcgJiYgdGhpcy5pbmsgPCBESVNQQVRDSF9DT1NUU1ttb2RlXSkge1xuICAgICAgdGhpcy5kaXNwYXRjaE1vZGUgPSAnc3RhbmRhcmQnO1xuICAgICAgdGhpcy5lbWl0KCdtb2RlX2NoYW5nZWQnLCAnc3RhbmRhcmQnKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3JpZGVyX2Rpc3BhdGNoZWQnLCByaWRlcik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIGxldCByZW1haW5pbmcgPSBNYXRoLm1heCgwLCBkdFNlY29uZHMpO1xuICAgIHdoaWxlIChyZW1haW5pbmcgPiAwKSB7XG4gICAgICBjb25zdCBzdGVwRHQgPSBNYXRoLm1pbihyZW1haW5pbmcsIDAuMDUpO1xuICAgICAgcmVtYWluaW5nIC09IHN0ZXBEdDtcbiAgICAgIHRoaXMudGlja0ZpeGVkKHN0ZXBEdCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0aWNrRml4ZWQoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy50aWNrVGl0bGVBbWJpZW50KGR0KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGNvbnN0IHN0YWdlID0gdGhpcy5nZXRTdGFnZSgpO1xuXG4gICAgLy8gMS4gSW5rIHJlZ2VuZXJhdGlvbiAoZmFzdGVyIHdpdGggYWN0aXZlIGh1YnMpXG4gICAgbGV0IGFjdGl2ZUh1YnMgPSAwO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBvcnRzLnZhbHVlcygpKSB7XG4gICAgICBpZiAocC5pc0h1YiAmJiBwLnN0YXR1cyA9PT0gJ2FjdGl2ZScpIGFjdGl2ZUh1YnMrKztcbiAgICB9XG4gICAgaWYgKHRoaXMuaW5rIDwgdGhpcy5tYXhJbmspIHtcbiAgICAgIGNvbnN0IHJlZ2VuUmF0ZSA9IDAuMiArIGFjdGl2ZUh1YnMgKiAwLjAzNTsgLy8gfjMuM3MgdG8gNC4ycyBwZXIgaW5rXG4gICAgICB0aGlzLmlua1JlZ2VuUHJvZ3Jlc3MgKz0gZHQgKiByZWdlblJhdGU7XG4gICAgICBpZiAodGhpcy5pbmtSZWdlblByb2dyZXNzID49IDEpIHtcbiAgICAgICAgdGhpcy5pbmtSZWdlblByb2dyZXNzIC09IDE7XG4gICAgICAgIHRoaXMuaW5rID0gTWF0aC5taW4odGhpcy5tYXhJbmssIHRoaXMuaW5rICsgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gUm9hZCBoYXphcmRzICYgcGF0cm9sc1xuICAgIGZvciAoY29uc3Qgcm9hZCBvZiB0aGlzLnJvYWRzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5wb3J0cy5nZXQocm9hZC5mcm9tSWQpITtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnBvcnRzLmdldChyb2FkLnRvSWQpITtcbiAgICAgIGNvbnN0IHRhcmdldEdsb3cgPSBhLnN0YXR1cyA9PT0gJ2FjdGl2ZScgJiYgYi5zdGF0dXMgPT09ICdhY3RpdmUnID8gMSA6IDA7XG4gICAgICByb2FkLnN5bmNHbG93ICs9ICh0YXJnZXRHbG93IC0gcm9hZC5zeW5jR2xvdykgKiBNYXRoLm1pbigxLCBkdCAqIDQpO1xuXG4gICAgICBpZiAocm9hZC5oYXphcmQgIT09ICdub25lJykge1xuICAgICAgICByb2FkLmhhemFyZFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAocm9hZC5oYXphcmQgPT09ICdwYXRyb2wnKSB7XG4gICAgICAgICAgcm9hZC5wYXRyb2xQcm9ncmVzcyArPSByb2FkLnBhdHJvbERpciAqIGR0ICogMC4yNDtcbiAgICAgICAgICBpZiAocm9hZC5wYXRyb2xQcm9ncmVzcyA+PSAwLjc4KSB7XG4gICAgICAgICAgICByb2FkLnBhdHJvbFByb2dyZXNzID0gMC43ODtcbiAgICAgICAgICAgIHJvYWQucGF0cm9sRGlyID0gLTE7XG4gICAgICAgICAgfSBlbHNlIGlmIChyb2FkLnBhdHJvbFByb2dyZXNzIDw9IDAuMjIpIHtcbiAgICAgICAgICAgIHJvYWQucGF0cm9sUHJvZ3Jlc3MgPSAwLjIyO1xuICAgICAgICAgICAgcm9hZC5wYXRyb2xEaXIgPSAxO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAocm9hZC5oYXphcmRUaW1lciA8PSAwKSB7XG4gICAgICAgICAgcm9hZC5oYXphcmQgPSAnbm9uZSc7XG4gICAgICAgICAgcm9hZC5oYXphcmRUaW1lciA9IDA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBSZWNvbXB1dGUgYWN0aXZlIG5laWdoYm9yIGNvdW50c1xuICAgIHRoaXMucmVjb21wdXRlTmVpZ2hib3JzKCk7XG5cbiAgICAvLyA0LiBVcGRhdGUgcG9ydHMgKGJveWNvdHQgc3luYy9kZWNheSwgY3VzdG9tcyBwcmVzc3VyZSwgY29sbGFwc2UpXG4gICAgbGV0IGNvbGxhcHNlZENvdW50ID0gMDtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wb3J0cy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHAuYm9vc3RGbGFzaCA+IDApIHAuYm9vc3RGbGFzaCA9IE1hdGgubWF4KDAsIHAuYm9vc3RGbGFzaCAtIGR0KTtcbiAgICAgIGlmIChwLmJsb2NrYWRlZFRpbWVyID4gMCkgcC5ibG9ja2FkZWRUaW1lciA9IE1hdGgubWF4KDAsIHAuYmxvY2thZGVkVGltZXIgLSBkdCk7XG5cbiAgICAgIGlmIChwLnN0YXR1cyA9PT0gJ2NvbGxhcHNlZCcpIHtcbiAgICAgICAgY29sbGFwc2VkQ291bnQrKztcbiAgICAgICAgcC5ib3ljb3R0ID0gTWF0aC5tYXgoMCwgcC5ib3ljb3R0IC0gZHQgKiAxLjIpO1xuICAgICAgICBwLnByZXNzdXJlID0gTWF0aC5taW4oMTAwLCBwLnByZXNzdXJlICsgZHQgKiAwLjUpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaXNvbGF0ZWQgPSBwLmFjdGl2ZU5laWdoYm9ycyA9PT0gMDtcbiAgICAgIGNvbnN0IHN5bmNlZCA9IHAuYWN0aXZlTmVpZ2hib3JzID49IDIgJiYgcC5ibG9ja2FkZWRUaW1lciA8PSAwO1xuXG4gICAgICBpZiAocC5ibG9ja2FkZWRUaW1lciA+IDApIHtcbiAgICAgICAgcC5wcmVzc3VyZSA9IE1hdGgubWluKDEwMCwgcC5wcmVzc3VyZSArIGR0ICogc3RhZ2UucHJlc3N1cmVSYXRlICogMS44NSk7XG4gICAgICAgIHAuYm95Y290dCA9IE1hdGgubWF4KDEwLCBwLmJveWNvdHQgLSBkdCAqIHN0YWdlLmRlY2F5UmF0ZSAqIDEuMTUpO1xuICAgICAgfSBlbHNlIGlmIChpc29sYXRlZCkge1xuICAgICAgICBwLnByZXNzdXJlID0gTWF0aC5taW4oMTAwLCBwLnByZXNzdXJlICsgZHQgKiBzdGFnZS5wcmVzc3VyZVJhdGUgKiAxLjQ1KTtcbiAgICAgICAgcC5ib3ljb3R0ID0gTWF0aC5tYXgoNSwgcC5ib3ljb3R0IC0gZHQgKiBzdGFnZS5kZWNheVJhdGUpO1xuICAgICAgfSBlbHNlIGlmIChzeW5jZWQpIHtcbiAgICAgICAgcC5ib3ljb3R0ID0gTWF0aC5taW4oMTAwLCBwLmJveWNvdHQgKyBkdCAqIDEuMTUpO1xuICAgICAgICBwLnByZXNzdXJlID0gTWF0aC5tYXgoMCwgcC5wcmVzc3VyZSAtIGR0ICogMC40NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyAxIGFjdGl2ZSBuZWlnaGJvcjogZ2VudGxlIHByZXNzdXJlXG4gICAgICAgIHAucHJlc3N1cmUgPSBNYXRoLm1pbigxMDAsIHAucHJlc3N1cmUgKyBkdCAqIHN0YWdlLnByZXNzdXJlUmF0ZSAqIDAuNzIpO1xuICAgICAgICBwLmJveWNvdHQgPSBNYXRoLm1heCgxNSwgcC5ib3ljb3R0IC0gZHQgKiBzdGFnZS5kZWNheVJhdGUgKiAwLjI4KTtcbiAgICAgIH1cblxuICAgICAgaWYgKHAucHJlc3N1cmUgPj0gMTAwKSB7XG4gICAgICAgIHAuc3RhdHVzID0gJ2NvbGxhcHNlZCc7XG4gICAgICAgIHAuYm95Y290dCA9IE1hdGgubWluKHAuYm95Y290dCwgMTYpO1xuICAgICAgICBwLmJsb2NrYWRlZFRpbWVyID0gMDtcbiAgICAgICAgY29sbGFwc2VkQ291bnQrKztcbiAgICAgICAgdGhpcy50cmFkZVN1cHBvcnQgPSBNYXRoLm1heCgwLCB0aGlzLnRyYWRlU3VwcG9ydCAtIDEyKTtcbiAgICAgICAgdGhpcy5lbWl0KCdwb3J0X2NvbGxhcHNlZCcsIHApO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWQnLCB7XG4gICAgICAgICAgcG9ydHJhaXQ6IDMsXG4gICAgICAgICAgc3BlYWtlcjogJ1JveWFsIEN1c3RvbXMgT2ZmaWNlJyxcbiAgICAgICAgICB0ZXh0OiBgJHtwLm5hbWV9IGNvbGxhcHNlZCB1bmRlciBjdXN0b21zIHByZXNzdXJlISBSZWdpb25hbCB0cmFkZSBzdXBwb3J0IGZlbGwgYnkgMTIlLiBTZW5kIGEgcmVsaWVmIHJpZGVyIWAsXG4gICAgICAgICAgdXJnZW50OiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAuc3RhdHVzID0gcC5ib3ljb3R0ID49IDU1ICYmIHAucHJlc3N1cmUgPCA3MCA/ICdhY3RpdmUnIDogJ3ByZXNzdXJlZCc7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gVXBkYXRlIGFjdGl2ZSByaWRlcnNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5yaWRlcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLnJpZGVyc1tpXTtcbiAgICAgIGNvbnN0IHJvYWQgPSB0aGlzLnJvYWRzLmdldChyLnJvYWRJZCk7XG4gICAgICBjb25zdCB0b1BvcnQgPSB0aGlzLnBvcnRzLmdldChyLnRvSWQpO1xuICAgICAgaWYgKCFyb2FkIHx8ICF0b1BvcnQpIHtcbiAgICAgICAgdGhpcy5yaWRlcnMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgci5wcm9ncmVzcyArPSByLnNwZWVkICogZHQ7XG5cbiAgICAgIC8vIERlbGF5IGRlYWRsaW5lIGNvdW50ZG93blxuICAgICAgaWYgKHIuZGVsYXllZCAmJiAhci5taXNzZWREZWFkbGluZSkge1xuICAgICAgICByLmRlYWRsaW5lIC09IGR0O1xuICAgICAgICBpZiAoci5kZWFkbGluZSA8PSAwKSB7XG4gICAgICAgICAgci5kZWFkbGluZSA9IDA7XG4gICAgICAgICAgci5taXNzZWREZWFkbGluZSA9IHRydWU7XG4gICAgICAgICAgdGhpcy50cmFkZVN1cHBvcnQgPSBNYXRoLm1heCgwLCB0aGlzLnRyYWRlU3VwcG9ydCAtIDUpO1xuICAgICAgICAgIHRoaXMuZW1pdCgnZmVlZCcsIHtcbiAgICAgICAgICAgIHBvcnRyYWl0OiAyLFxuICAgICAgICAgICAgc3BlYWtlcjogJ0NvbG9uaWFsIE1lcmNoYW50JyxcbiAgICAgICAgICAgIHRleHQ6IGBSaWRlciB0byAke3RvUG9ydC5uYW1lfSBtaXNzZWQgdGhlIHBhY2tldCBkZWFkbGluZSBkdWUgdG8gcm9hZCBkZWxheXMhIFRyYWRlIHN1cHBvcnQgLTUlLmAsXG4gICAgICAgICAgICB1cmdlbnQ6IHRydWUsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gUGF0cm9sIGludGVyY2VwdGlvbiBjaGVjayBuZWFyIG1pZHBvaW50XG4gICAgICBpZiAocm9hZC5oYXphcmQgPT09ICdwYXRyb2wnICYmICFyLmludGVyY2VwdENoZWNrZWQgJiYgci5wcm9ncmVzcyA+PSAwLjQ4KSB7XG4gICAgICAgIHIuaW50ZXJjZXB0Q2hlY2tlZCA9IHRydWU7XG4gICAgICAgIGlmIChyLm1vZGUgPT09ICdkZWNveScpIHtcbiAgICAgICAgICByb2FkLmhhemFyZCA9ICdub25lJztcbiAgICAgICAgICByb2FkLmhhemFyZFRpbWVyID0gMDtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDYwO1xuICAgICAgICAgIHRoaXMuZW1pdCgnZmVlZCcsIHtcbiAgICAgICAgICAgIHBvcnRyYWl0OiAwLFxuICAgICAgICAgICAgc3BlYWtlcjogJ1ByaW50LVNob3AgT3JnYW5pemVyJyxcbiAgICAgICAgICAgIHRleHQ6IGBEZWNveSByaWRlciBkcmV3IGF3YXkgdGhlIFJveWFsIHBhdHJvbCBuZWFyICR7dG9Qb3J0Lm5hbWV9ISBUaGUgcG9zdCByb2FkIGlzIGNsZWFyLmAsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSBpZiAoci5tb2RlID09PSAnY2lwaGVyJykge1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMzA7XG4gICAgICAgICAgdGhpcy5lbWl0KCdmZWVkJywge1xuICAgICAgICAgICAgcG9ydHJhaXQ6IDAsXG4gICAgICAgICAgICBzcGVha2VyOiAnUHJpbnQtU2hvcCBPcmdhbml6ZXInLFxuICAgICAgICAgICAgdGV4dDogYEVuY3J5cHRlZCBjaXBoZXIgZGlzcGF0Y2ggc2xpcHBlZCBzYWZlbHkgcGFzdCBSb3lhbCBwYXRyb2wgdG93YXJkICR7dG9Qb3J0Lm5hbWV9IWAsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gSW5mb3JtYXRpb24gbGVhayFcbiAgICAgICAgICB0aGlzLmxlYWtzVHJpZ2dlcmVkKys7XG4gICAgICAgICAgdG9Qb3J0LmJsb2NrYWRlZFRpbWVyID0gMTA7XG4gICAgICAgICAgdG9Qb3J0LnByZXNzdXJlID0gTWF0aC5taW4oOTUsIHRvUG9ydC5wcmVzc3VyZSArIDIyKTtcbiAgICAgICAgICB0aGlzLnRyYWRlU3VwcG9ydCA9IE1hdGgubWF4KDAsIHRoaXMudHJhZGVTdXBwb3J0IC0gNyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdyaWRlcl9pbnRlcmNlcHRlZCcsIHsgcmlkZXI6IHIsIHBvcnQ6IHRvUG9ydCwgcm9hZCB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ2ZlZWQnLCB7XG4gICAgICAgICAgICBwb3J0cmFpdDogMyxcbiAgICAgICAgICAgIHNwZWFrZXI6ICdSb3lhbCBHb3Zlcm5vcicsXG4gICAgICAgICAgICB0ZXh0OiBgRGlzcGF0Y2ggaW50ZXJjZXB0ZWQhIEluZm9ybWF0aW9uIGxlYWsgdHJpZ2dlcmVkIGEgY3VzdG9tcyBibG9ja2FkZSBhdCAke3RvUG9ydC5uYW1lfS4gVXNlIENpcGhlciBNYWlsIG9yIERlY295IFJpZGVycyFgLFxuICAgICAgICAgICAgdXJnZW50OiB0cnVlLFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHRoaXMucmlkZXJzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBBcnJpdmFsXG4gICAgICBpZiAoci5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHRoaXMucmlkZXJzLnNwbGljZShpLCAxKTtcbiAgICAgICAgdGhpcy5kaXNwYXRjaGVzQ29tcGxldGVkKys7XG4gICAgICAgIGNvbnN0IGJhc2VHYWluID0gci5tb2RlID09PSAnZGVjb3knID8gNDIgOiByLm1vZGUgPT09ICdjaXBoZXInID8gMzQgOiAyODtcbiAgICAgICAgY29uc3QgYm95Y290dEdhaW4gPSByLm1pc3NlZERlYWRsaW5lID8gTWF0aC5yb3VuZChiYXNlR2FpbiAqIDAuNikgOiBiYXNlR2FpbjtcbiAgICAgICAgY29uc3QgcHJlc3N1cmVSZWxpZWYgPSByLm1vZGUgPT09ICdkZWNveScgPyA0OCA6IHIubW9kZSA9PT0gJ2NpcGhlcicgPyAzOCA6IDMyO1xuXG4gICAgICAgIGlmIChyLm1vZGUgPT09ICdkZWNveScpIHtcbiAgICAgICAgICB0b1BvcnQuYmxvY2thZGVkVGltZXIgPSAwO1xuICAgICAgICB9XG4gICAgICAgIHRvUG9ydC5ib3ljb3R0ID0gTWF0aC5taW4oMTAwLCB0b1BvcnQuYm95Y290dCArIGJveWNvdHRHYWluKTtcbiAgICAgICAgdG9Qb3J0LnByZXNzdXJlID0gTWF0aC5tYXgoMCwgdG9Qb3J0LnByZXNzdXJlIC0gcHJlc3N1cmVSZWxpZWYpO1xuICAgICAgICB0b1BvcnQuYm9vc3RGbGFzaCA9IDEuMDtcbiAgICAgICAgdG9Qb3J0LnN0YXR1cyA9IHRvUG9ydC5ib3ljb3R0ID49IDU1ICYmIHRvUG9ydC5wcmVzc3VyZSA8IDcwID8gJ2FjdGl2ZScgOiAncHJlc3N1cmVkJztcbiAgICAgICAgdGhpcy50cmFkZVN1cHBvcnQgPSBNYXRoLm1pbigxMDAsIHRoaXMudHJhZGVTdXBwb3J0ICsgKHIubWlzc2VkRGVhZGxpbmUgPyAwIDogMikpO1xuICAgICAgICB0aGlzLnNjb3JlICs9IGJveWNvdHRHYWluICogNDtcblxuICAgICAgICB0aGlzLmVtaXQoJ3JpZGVyX2Fycml2ZWQnLCB7IHJpZGVyOiByLCBwb3J0OiB0b1BvcnQsIGJveWNvdHRHYWluIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDYuIER5bmFtaWMgY29sb25pYWwgJiBnb3Zlcm5vciBldmVudHNcbiAgICB0aGlzLmV2ZW50VGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuZXZlbnRUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmV2ZW50VGltZXIgPSBzdGFnZS5ldmVudEludGVydmFsO1xuICAgICAgdGhpcy50cmlnZ2VyRHluYW1pY0V2ZW50KHN0YWdlKTtcbiAgICB9XG5cbiAgICAvLyA3LiBDaGVjayBXaW4gLyBMb3NzIGNvbmRpdGlvbnNcbiAgICBjb25zdCBib3ljb3R0Vm9sdW1lID0gdGhpcy5jb21wdXRlQm95Y290dFZvbHVtZSgpO1xuICAgIGlmIChib3ljb3R0Vm9sdW1lID49IHN0YWdlLnRocmVzaG9sZCkge1xuICAgICAgdGhpcy50aHJlc2hvbGRIb2xkVGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy50aHJlc2hvbGRIb2xkVGltZXIgPj0gMC40NSkge1xuICAgICAgICB0aGlzLnNjb3JlICs9IDUwMCArIE1hdGgucm91bmQodGhpcy50cmFkZVN1cHBvcnQgKiA1KTtcbiAgICAgICAgaWYgKHRoaXMuc3RhZ2VJbmRleCA+PSBTVEFHRVMubGVuZ3RoIC0gMSkge1xuICAgICAgICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgICAgIHRoaXMuZW1pdCgndmljdG9yeScpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc2NyZWVuID0gJ3N0YWdlX2NsZWFyJztcbiAgICAgICAgICB0aGlzLmVtaXQoJ3N0YWdlX2NsZWFyZWQnLCBzdGFnZSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aHJlc2hvbGRIb2xkVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnRocmVzaG9sZEhvbGRUaW1lciAtIGR0ICogMik7XG4gICAgfVxuXG4gICAgaWYgKGNvbGxhcHNlZENvdW50ID49IDUgfHwgdGhpcy50cmFkZVN1cHBvcnQgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5sb3NzUmVhc29uID1cbiAgICAgICAgdGhpcy50cmFkZVN1cHBvcnQgPD0gMFxuICAgICAgICAgID8gJ1JlZ2lvbmFsIHRyYWRlIHN1cHBvcnQgZmVsbCB0byB6ZXJvIGFmdGVyIG1pc3NlZCBkZWFkbGluZXMgYW5kIGN1c3RvbXMgY3JhY2tkb3ducy4nXG4gICAgICAgICAgOiBgJHtjb2xsYXBzZWRDb3VudH0gY29sb25pYWwgcG9ydHMgY29sbGFwc2VkIHVuZGVyIGltcGVyaWFsIGN1c3RvbXMgcHJlc3N1cmUsIGZyYWN0dXJpbmcgdGhlIGJveWNvdHQgbmV0d29yay5gO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsIHRoaXMubG9zc1JlYXNvbik7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgdGlja1RpdGxlQW1iaWVudChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZUFtYmllbnRUaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy50aXRsZUFtYmllbnRUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnRpdGxlQW1iaWVudFRpbWVyID0gMi40O1xuICAgICAgdGhpcy5zcGF3blRpdGxlUmlkZXIoKTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucmlkZXJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICB0aGlzLnJpZGVyc1tpXS5wcm9ncmVzcyArPSB0aGlzLnJpZGVyc1tpXS5zcGVlZCAqIGR0O1xuICAgICAgaWYgKHRoaXMucmlkZXJzW2ldLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgdGhpcy5yaWRlcnMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckR5bmFtaWNFdmVudChzdGFnZTogU3RhZ2VDb25maWcpOiB2b2lkIHtcbiAgICBjb25zdCByb2xsID0gdGhpcy5uZXh0UmFuZCgpO1xuICAgIGNvbnN0IHJvYWRzID0gQXJyYXkuZnJvbSh0aGlzLnJvYWRzLnZhbHVlcygpKTtcbiAgICBjb25zdCBjdXJyZW50UGF0cm9scyA9IHJvYWRzLmZpbHRlcigocikgPT4gci5oYXphcmQgPT09ICdwYXRyb2wnKS5sZW5ndGg7XG4gICAgY29uc3QgY3VycmVudFdlYXRoZXIgPSByb2Fkcy5maWx0ZXIoKHIpID0+IHIuaGF6YXJkID09PSAnd2VhdGhlcicpLmxlbmd0aDtcblxuICAgIGlmIChyb2xsIDwgMC4zNikge1xuICAgICAgLy8gRGF1Z2h0ZXJzIG9mIExpYmVydHkgSG9tZXNwdW4gUmFsbHlcbiAgICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSBBcnJheS5mcm9tKHRoaXMucG9ydHMudmFsdWVzKCkpLmZpbHRlcigocCkgPT4gcC5zdGF0dXMgIT09ICdjb2xsYXBzZWQnKTtcbiAgICAgIGlmIChjYW5kaWRhdGVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgY2hvc2VuID0gY2FuZGlkYXRlc1tNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIGNhbmRpZGF0ZXMubGVuZ3RoKV07XG4gICAgICAgIGNob3Nlbi5ib3ljb3R0ID0gTWF0aC5taW4oMTAwLCBjaG9zZW4uYm95Y290dCArIDE4KTtcbiAgICAgICAgY2hvc2VuLnByZXNzdXJlID0gTWF0aC5tYXgoMCwgY2hvc2VuLnByZXNzdXJlIC0gMTQpO1xuICAgICAgICBjaG9zZW4uYm9vc3RGbGFzaCA9IDE7XG4gICAgICAgIHRoaXMudHJhZGVTdXBwb3J0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnRyYWRlU3VwcG9ydCArIDQpO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWQnLCB7XG4gICAgICAgICAgcG9ydHJhaXQ6IDEsXG4gICAgICAgICAgc3BlYWtlcjogJ0RhdWdodGVycyBvZiBMaWJlcnR5JyxcbiAgICAgICAgICB0ZXh0OiBgU3Bpbm5pbmcgYmVlcyBpbiAke2Nob3Nlbi5uYW1lfSBzdXJnZWQgaG9tZXNwdW4gdGV4dGlsZSBvdXRwdXQhIEJveWNvdHQgKzE4JSwgUHJlc3N1cmUgLTE0JS5gLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHJvbGwgPCAwLjcgJiYgY3VycmVudFBhdHJvbHMgPCBzdGFnZS5tYXhQYXRyb2xzKSB7XG4gICAgICAvLyBTcGF3biBSb3lhbCBHb3Zlcm5vciBQYXRyb2xcbiAgICAgIGNvbnN0IGNsZWFyUm9hZHMgPSByb2Fkcy5maWx0ZXIoKHIpID0+IHIuaGF6YXJkID09PSAnbm9uZScpO1xuICAgICAgaWYgKGNsZWFyUm9hZHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCByb2FkID0gY2xlYXJSb2Fkc1tNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIGNsZWFyUm9hZHMubGVuZ3RoKV07XG4gICAgICAgIHJvYWQuaGF6YXJkID0gJ3BhdHJvbCc7XG4gICAgICAgIHJvYWQuaGF6YXJkVGltZXIgPSAyNDtcbiAgICAgICAgcm9hZC5wYXRyb2xQcm9ncmVzcyA9IDAuMjU7XG4gICAgICAgIHJvYWQucGF0cm9sRGlyID0gMTtcbiAgICAgICAgY29uc3QgYSA9IHRoaXMucG9ydHMuZ2V0KHJvYWQuZnJvbUlkKSEubmFtZTtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMucG9ydHMuZ2V0KHJvYWQudG9JZCkhLm5hbWU7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZCcsIHtcbiAgICAgICAgICBwb3J0cmFpdDogMyxcbiAgICAgICAgICBzcGVha2VyOiAnUm95YWwgR292ZXJub3InLFxuICAgICAgICAgIHRleHQ6IGBHb3Zlcm5vciBkcmFnb29ucyBhcmUgcGF0cm9sbGluZyB0aGUgcG9zdCByb2FkIGJldHdlZW4gJHthfSBhbmQgJHtifS4gU2VuZCBDaXBoZXIgTWFpbCBvciBhIERlY295IFJpZGVyIWAsXG4gICAgICAgICAgdXJnZW50OiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGN1cnJlbnRXZWF0aGVyIDwgc3RhZ2UubWF4V2VhdGhlcikge1xuICAgICAgLy8gV2VhdGhlciBkZWxheSBvbiBhIHJvYWRcbiAgICAgIGNvbnN0IGNsZWFyUm9hZHMgPSByb2Fkcy5maWx0ZXIoKHIpID0+IHIuaGF6YXJkID09PSAnbm9uZScpO1xuICAgICAgaWYgKGNsZWFyUm9hZHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCByb2FkID0gY2xlYXJSb2Fkc1tNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIGNsZWFyUm9hZHMubGVuZ3RoKV07XG4gICAgICAgIHJvYWQuaGF6YXJkID0gJ3dlYXRoZXInO1xuICAgICAgICByb2FkLmhhemFyZFRpbWVyID0gMTk7XG4gICAgICAgIGNvbnN0IGEgPSB0aGlzLnBvcnRzLmdldChyb2FkLmZyb21JZCkhLm5hbWU7XG4gICAgICAgIGNvbnN0IGIgPSB0aGlzLnBvcnRzLmdldChyb2FkLnRvSWQpIS5uYW1lO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWQnLCB7XG4gICAgICAgICAgcG9ydHJhaXQ6IDIsXG4gICAgICAgICAgc3BlYWtlcjogJ0NvbG9uaWFsIE1lcmNoYW50JyxcbiAgICAgICAgICB0ZXh0OiBgSGVhdnkgcmFpbiBmbG9vZGVkIHRoZSBwb3N0IHJvYWQgYmV0d2VlbiAke2F9IGFuZCAke2J9LiBSaWRlcnMgb24gdGhhdCByb3V0ZSBmYWNlIGRlYWRsaW5lIGRlbGF5cyFgLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlY29tcHV0ZU5laWdoYm9ycygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wb3J0cy52YWx1ZXMoKSkge1xuICAgICAgbGV0IGNvdW50ID0gMDtcbiAgICAgIGZvciAoY29uc3QgbklkIG9mIHRoaXMuYWRqYWNlbmN5LmdldChwLmlkKSA/PyBbXSkge1xuICAgICAgICBjb25zdCBuID0gdGhpcy5wb3J0cy5nZXQobklkKTtcbiAgICAgICAgaWYgKG4gJiYgbi5zdGF0dXMgPT09ICdhY3RpdmUnKSBjb3VudCsrO1xuICAgICAgfVxuICAgICAgcC5hY3RpdmVOZWlnaGJvcnMgPSBjb3VudDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZUJveWNvdHRWb2x1bWUoKTogbnVtYmVyIHtcbiAgICBsZXQgc3VtID0gMDtcbiAgICBsZXQgYWN0aXZlQ291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBvcnRzLnZhbHVlcygpKSB7XG4gICAgICBpZiAocC5zdGF0dXMgIT09ICdjb2xsYXBzZWQnKSB7XG4gICAgICAgIHN1bSArPSBwLmJveWNvdHQ7XG4gICAgICAgIGlmIChwLnN0YXR1cyA9PT0gJ2FjdGl2ZScpIGFjdGl2ZUNvdW50Kys7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGJhc2VBdmcgPSBzdW0gLyB0aGlzLnBvcnRzLnNpemU7XG4gICAgY29uc3Qgc29saWRhcml0eUJvbnVzID0gYWN0aXZlQ291bnQgPj0gOSA/IDQgOiBhY3RpdmVDb3VudCA+PSA2ID8gMiA6IDA7XG4gICAgcmV0dXJuIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZChiYXNlQXZnICsgc29saWRhcml0eUJvbnVzKSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogU2ltU25hcHNob3Qge1xuICAgIGNvbnN0IHN0YWdlID0gdGhpcy5nZXRTdGFnZSgpO1xuICAgIGxldCBhY3RpdmVQb3J0cyA9IDA7XG4gICAgbGV0IGNvbGxhcHNlZFBvcnRzID0gMDtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wb3J0cy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHAuc3RhdHVzID09PSAnYWN0aXZlJykgYWN0aXZlUG9ydHMrKztcbiAgICAgIGlmIChwLnN0YXR1cyA9PT0gJ2NvbGxhcHNlZCcpIGNvbGxhcHNlZFBvcnRzKys7XG4gICAgfVxuICAgIGNvbnN0IHNlbCA9IHRoaXMuc2VsZWN0ZWRQb3J0SWQgPyB0aGlzLnBvcnRzLmdldCh0aGlzLnNlbGVjdGVkUG9ydElkKSA6IHVuZGVmaW5lZDtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIDUgLSBjb2xsYXBzZWRQb3J0cyksXG4gICAgICBzdGFnZUluZGV4OiB0aGlzLnN0YWdlSW5kZXgsXG4gICAgICBzdGFnZU5hbWU6IHN0YWdlLmFjdE5hbWUsXG4gICAgICB5ZWFyTGFiZWw6IHN0YWdlLnllYXJMYWJlbCxcbiAgICAgIGJveWNvdHRWb2x1bWU6IHRoaXMuY29tcHV0ZUJveWNvdHRWb2x1bWUoKSxcbiAgICAgIHRocmVzaG9sZDogc3RhZ2UudGhyZXNob2xkLFxuICAgICAgdHJhZGVTdXBwb3J0OiBNYXRoLnJvdW5kKHRoaXMudHJhZGVTdXBwb3J0KSxcbiAgICAgIGluazogdGhpcy5pbmssXG4gICAgICBtYXhJbms6IHRoaXMubWF4SW5rLFxuICAgICAgYWN0aXZlUG9ydHMsXG4gICAgICBjb2xsYXBzZWRQb3J0cyxcbiAgICAgIGRpc3BhdGNoZXNDb21wbGV0ZWQ6IHRoaXMuZGlzcGF0Y2hlc0NvbXBsZXRlZCxcbiAgICAgIGxlYWtzVHJpZ2dlcmVkOiB0aGlzLmxlYWtzVHJpZ2dlcmVkLFxuICAgICAgc2VsZWN0ZWRQb3J0SWQ6IHRoaXMuc2VsZWN0ZWRQb3J0SWQsXG4gICAgICBkaXNwYXRjaE1vZGU6IHRoaXMuZGlzcGF0Y2hNb2RlLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IHNlbCA/IHNlbC51IDogMC41LFxuICAgICAgICB5OiBzZWwgPyBzZWwudiA6IDAuNSxcbiAgICAgICAgc2VsZWN0ZWRQb3J0SWQ6IHRoaXMuc2VsZWN0ZWRQb3J0SWQsXG4gICAgICAgIGluazogdGhpcy5pbmssXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgdHlwZSB7IEJveWNvdHRTaW0gfSBmcm9tICcuLi9zaW0vQm95Y290dFNpbSc7XG5pbXBvcnQgdHlwZSB7IFBvcnRTdGF0ZSwgUm9hZFN0YXRlLCBSaWRlclN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuXG5jb25zdCBNQVBfVyA9IDIwNDg7XG5jb25zdCBNQVBfSCA9IDEwMjQ7XG5cbmludGVyZmFjZSBQb3J0VmlzdWFsIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgZ2F1Z2VHZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgaGFsb0dmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xufVxuXG5pbnRlcmZhY2UgUmlkZXJWaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgZ2xvdzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFyR2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogQm95Y290dFNpbTtcbiAgcHJpdmF0ZSBvbkhvdmVyUG9ydD86IChwb3J0OiBQb3J0U3RhdGUgfCBudWxsLCBzY3JlZW5YOiBudW1iZXIsIHNjcmVlblk6IG51bWJlcikgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNjZW5lUmVhZHk/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgbWFwSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcm9hZEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBkcmFnR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHRyYWlsR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgcG9ydFZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgUG9ydFZpc3VhbD4oKTtcbiAgcHJpdmF0ZSByaWRlclZpc3VhbHMgPSBuZXcgTWFwPG51bWJlciwgUmlkZXJWaXN1YWw+KCk7XG4gIHByaXZhdGUgcGF0cm9sU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG5cbiAgcHJpdmF0ZSBtYXBSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiBNQVBfVywgaDogTUFQX0gsIHNjYWxlOiAxIH07XG4gIHByaXZhdGUgZHJhZ1NvdXJjZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBkcmFnUG9pbnRlclBvcyA9IHsgeDogMCwgeTogMCB9O1xuICBwcml2YXRlIGhvdmVyZWRQb3J0SWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcblxuICAvLyBCb3VuZCBsaXN0ZW5lciByZWZlcmVuY2VzIGZvciBjbGVhbiBzaHV0ZG93blxuICBwcml2YXRlIGhhbmRsZVJlc2l6ZUJvdW5kPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQXJyaXZlZEJvdW5kPzogKGluZm86IHsgcmlkZXI6IFJpZGVyU3RhdGU7IHBvcnQ6IFBvcnRTdGF0ZTsgYm95Y290dEdhaW46IG51bWJlciB9KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uSW50ZXJjZXB0ZWRCb3VuZD86IChpbmZvOiB7IHJpZGVyOiBSaWRlclN0YXRlOyBwb3J0OiBQb3J0U3RhdGU7IHJvYWQ6IFJvYWRTdGF0ZSB9KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQ29sbGFwc2VkQm91bmQ/OiAocG9ydDogUG9ydFN0YXRlKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uRGlzcGF0Y2hlZEJvdW5kPzogKHJpZGVyOiBSaWRlclN0YXRlKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRFeHRlcm5hbChcbiAgICBzaW06IEJveWNvdHRTaW0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBvbkhvdmVyUG9ydDogKHBvcnQ6IFBvcnRTdGF0ZSB8IG51bGwsIHNjcmVlblg6IG51bWJlciwgc2NyZWVuWTogbnVtYmVyKSA9PiB2b2lkO1xuICAgICAgb25TY2VuZVJlYWR5OiAoKSA9PiB2b2lkO1xuICAgIH1cbiAgKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5vbkhvdmVyUG9ydCA9IGNhbGxiYWNrcy5vbkhvdmVyUG9ydDtcbiAgICB0aGlzLm9uU2NlbmVSZWFkeSA9IGNhbGxiYWNrcy5vblNjZW5lUmVhZHk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvbG9uaWFsX3NlYWJvYXJkJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jb2xvbmlhbF9zZWFib2FyZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2V4cHJlc3NfcmlkZXInLCAnYXNzZXRzL3Nwcml0ZXMvZXhwcmVzc19yaWRlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dvdmVybm9yX3BhdHJvbCcsICdhc3NldHMvc3ByaXRlcy9nb3Zlcm5vcl9wYXRyb2wucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXhfc2VhbCcsICdhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3BvcnRfc3RhdGVzJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfc3RhdGVzXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBvcnRWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5yaWRlclZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnBhdHJvbFNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmRyYWdTb3VyY2VJZCA9IG51bGw7XG4gICAgdGhpcy5ob3ZlcmVkUG9ydElkID0gbnVsbDtcblxuICAgIC8vIE1hcCBiYWNrZ3JvdW5kXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjb2xvbmlhbF9zZWFib2FyZCcpLnNldE9yaWdpbigwLCAwKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFJvYWQsIHRyYWlsLCBhbmQgZHJhZyBncmFwaGljcyBsYXllcnNcbiAgICB0aGlzLnJvYWRHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMudHJhaWxHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIHRoaXMuZHJhZ0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoOSk7XG5cbiAgICAvLyBDcmVhdGUgMTMgY29sb25pYWwgcG9ydCB0b3duIG1hcmtlcnNcbiAgICBmb3IgKGNvbnN0IHBvcnQgb2YgdGhpcy5zaW0ucG9ydHMudmFsdWVzKCkpIHtcbiAgICAgIHRoaXMuY3JlYXRlUG9ydFZpc3VhbChwb3J0KTtcbiAgICB9XG5cbiAgICAvLyBQb2ludGVyIGRyYWcgJiByZWxlYXNlIGhhbmRsZXJzXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLmRyYWdTb3VyY2VJZCkge1xuICAgICAgICB0aGlzLmRyYWdQb2ludGVyUG9zLnggPSBwb2ludGVyLng7XG4gICAgICAgIHRoaXMuZHJhZ1BvaW50ZXJQb3MueSA9IHBvaW50ZXIueTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmhvdmVyZWRQb3J0SWQpIHtcbiAgICAgICAgY29uc3QgcCA9IHRoaXMuc2ltLnBvcnRzLmdldCh0aGlzLmhvdmVyZWRQb3J0SWQpID8/IG51bGw7XG4gICAgICAgIHRoaXMub25Ib3ZlclBvcnQ/LihwLCBwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5kcmFnU291cmNlSWQpIHJldHVybjtcbiAgICAgIGNvbnN0IHNvdXJjZUlkID0gdGhpcy5kcmFnU291cmNlSWQ7XG4gICAgICB0aGlzLmRyYWdTb3VyY2VJZCA9IG51bGw7XG4gICAgICB0aGlzLmRyYWdHZnguY2xlYXIoKTtcblxuICAgICAgLy8gRmluZCBwb3J0IHVuZGVyIGRyb3AgcG9pbnRcbiAgICAgIGNvbnN0IGRyb3BwZWRQb3J0ID0gdGhpcy5maW5kUG9ydE5lYXIocG9pbnRlci54LCBwb2ludGVyLnksIDQ0KTtcbiAgICAgIGlmIChkcm9wcGVkUG9ydCAmJiBkcm9wcGVkUG9ydC5pZCAhPT0gc291cmNlSWQpIHtcbiAgICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLmRpc3BhdGNoUmlkZXIoc291cmNlSWQsIGRyb3BwZWRQb3J0LmlkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFN1YnNjcmliZSB0byBzaW11bGF0aW9uIHZpc3VhbCBldmVudHNcbiAgICB0aGlzLm9uRGlzcGF0Y2hlZEJvdW5kID0gKHJpZGVyKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeChyaWRlci5tb2RlID09PSAnc3RhbmRhcmQnID8gJ2Rpc3BhdGNoJyA6ICdwcmVzcycpO1xuICAgIH07XG4gICAgdGhpcy5vbkFycml2ZWRCb3VuZCA9ICh7IHBvcnQsIGJveWNvdHRHYWluIH0pID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdzZWFsJyk7XG4gICAgICB0aGlzLnNwYXduV2F4U2VhbFBvcHVwKHBvcnQsIGArJHtib3ljb3R0R2Fpbn0lYCk7XG4gICAgfTtcbiAgICB0aGlzLm9uSW50ZXJjZXB0ZWRCb3VuZCA9ICh7IHBvcnQgfSkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3dhcm5pbmcnKTtcbiAgICAgIHRoaXMuc3Bhd25BbGVydFJpbmcocG9ydCwgMHhiODI5MjksICdMRUFLIScpO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjIwLCAwLjAwNCk7XG4gICAgfTtcbiAgICB0aGlzLm9uQ29sbGFwc2VkQm91bmQgPSAocG9ydCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NvbGxhcHNlJyk7XG4gICAgICB0aGlzLnNwYXduQWxlcnRSaW5nKHBvcnQsIDB4OGExODE4LCAnQ09MTEFQU0VEJyk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgzMDAsIDAuMDA2KTtcbiAgICB9O1xuXG4gICAgdGhpcy5zaW0ub24oJ3JpZGVyX2Rpc3BhdGNoZWQnLCB0aGlzLm9uRGlzcGF0Y2hlZEJvdW5kKTtcbiAgICB0aGlzLnNpbS5vbigncmlkZXJfYXJyaXZlZCcsIHRoaXMub25BcnJpdmVkQm91bmQpO1xuICAgIHRoaXMuc2ltLm9uKCdyaWRlcl9pbnRlcmNlcHRlZCcsIHRoaXMub25JbnRlcmNlcHRlZEJvdW5kKTtcbiAgICB0aGlzLnNpbS5vbigncG9ydF9jb2xsYXBzZWQnLCB0aGlzLm9uQ29sbGFwc2VkQm91bmQpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBsYXlvdXRcbiAgICB0aGlzLmxheW91dE1hcCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5oYW5kbGVSZXNpemVCb3VuZCA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRNYXAoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZUJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuaGFuZGxlUmVzaXplQm91bmQpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZUJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uRGlzcGF0Y2hlZEJvdW5kKSB0aGlzLnNpbS5vZmYoJ3JpZGVyX2Rpc3BhdGNoZWQnLCB0aGlzLm9uRGlzcGF0Y2hlZEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uQXJyaXZlZEJvdW5kKSB0aGlzLnNpbS5vZmYoJ3JpZGVyX2Fycml2ZWQnLCB0aGlzLm9uQXJyaXZlZEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uSW50ZXJjZXB0ZWRCb3VuZCkgdGhpcy5zaW0ub2ZmKCdyaWRlcl9pbnRlcmNlcHRlZCcsIHRoaXMub25JbnRlcmNlcHRlZEJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uQ29sbGFwc2VkQm91bmQpIHRoaXMuc2ltLm9mZigncG9ydF9jb2xsYXBzZWQnLCB0aGlzLm9uQ29sbGFwc2VkQm91bmQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5vblNjZW5lUmVhZHk/LigpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQb3J0VmlzdWFsKHBvcnQ6IFBvcnRTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg1KTtcbiAgICBjb25zdCBoYWxvR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoMCwgMCwgJ3BvcnRfc3RhdGVzJywgMCkuc2V0T3JpZ2luKDAuNSwgMC41NSk7XG4gICAgY29uc3QgZ2F1Z2VHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCBwb3J0Lm5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMyNDE3MGUnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbaGFsb0dmeCwgc3ByaXRlLCBnYXVnZUdmeCwgbGFiZWxCZywgbGFiZWxUZXh0XSk7XG5cbiAgICAvLyBHZW5lcm91cyBoaXQgY2lyY2xlIGZvciBjb21mb3J0YWJsZSBjbGljayAmIHRvdWNoXG4gICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkXG4gICAgICAuem9uZSgwLCAwLCA2MiwgNjIpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGNvbnRhaW5lci5hZGQoaGl0Wm9uZSk7XG5cbiAgICBoaXRab25lLm9uKCdwb2ludGVyb3ZlcicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5ob3ZlcmVkUG9ydElkID0gcG9ydC5pZDtcbiAgICAgIHRoaXMub25Ib3ZlclBvcnQ/Lih0aGlzLnNpbS5wb3J0cy5nZXQocG9ydC5pZCkgPz8gbnVsbCwgcG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgIH0pO1xuXG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmhvdmVyZWRQb3J0SWQgPT09IHBvcnQuaWQpIHtcbiAgICAgICAgdGhpcy5ob3ZlcmVkUG9ydElkID0gbnVsbDtcbiAgICAgICAgdGhpcy5vbkhvdmVyUG9ydD8uKG51bGwsIDAsIDApO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmRyYWdTb3VyY2VJZCA9IHBvcnQuaWQ7XG4gICAgICB0aGlzLmRyYWdQb2ludGVyUG9zLnggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLmRyYWdQb2ludGVyUG9zLnkgPSBwb2ludGVyLnk7XG5cbiAgICAgIC8vIEFsc28gc3VwcG9ydCBpbW1lZGlhdGUgY2xpY2stdG8tZGlzcGF0Y2ggd2hlbiBwb2ludGVydXAgbGFuZHMgb24gc2FtZSBwb3J0XG4gICAgICBjb25zdCBzdGFydFggPSBwb2ludGVyLng7XG4gICAgICBjb25zdCBzdGFydFkgPSBwb2ludGVyLnk7XG4gICAgICBjb25zdCBvblVwID0gKHVwUHRyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgICB0aGlzLmlucHV0Lm9mZigncG9pbnRlcnVwJywgb25VcCk7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHN0YXJ0WCwgc3RhcnRZLCB1cFB0ci54LCB1cFB0ci55KTtcbiAgICAgICAgaWYgKGRpc3QgPCAxOCkge1xuICAgICAgICAgIHRoaXMuc2ltLmhhbmRsZVBvcnRDbGljayhwb3J0LmlkKTtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIG9uVXApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5wb3J0VmlzdWFscy5zZXQocG9ydC5pZCwge1xuICAgICAgY29udGFpbmVyLFxuICAgICAgc3ByaXRlLFxuICAgICAgbGFiZWxCZyxcbiAgICAgIGxhYmVsVGV4dCxcbiAgICAgIGdhdWdlR2Z4LFxuICAgICAgaGFsb0dmeCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbWFwVG9TY3JlZW4odTogbnVtYmVyLCB2OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCArIHUgKiB0aGlzLm1hcFJlY3QudyxcbiAgICAgIHk6IHRoaXMubWFwUmVjdC55ICsgdiAqIHRoaXMubWFwUmVjdC5oLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGZpbmRQb3J0TmVhcihzeDogbnVtYmVyLCBzeTogbnVtYmVyLCBtYXhEaXN0OiBudW1iZXIpOiBQb3J0U3RhdGUgfCBudWxsIHtcbiAgICBsZXQgYmVzdDogUG9ydFN0YXRlIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REID0gbWF4RGlzdDtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5zaW0ucG9ydHMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMubWFwVG9TY3JlZW4ocC51LCBwLnYpO1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oc3gsIHN5LCBwb3MueCwgcG9zLnkpO1xuICAgICAgaWYgKGQgPCBiZXN0RCkge1xuICAgICAgICBiZXN0RCA9IGQ7XG4gICAgICAgIGJlc3QgPSBwO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0TWFwKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubWFwSW1hZ2UgfHwgdmlld1cgPD0gMCB8fCB2aWV3SCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBDb3ZlciBmdWxsIHZpZXdwb3J0IGVkZ2UtdG8tZWRnZSBzbyBubyBkYXJrIGxldHRlcmJveCBiYXJzIGFwcGVhcixcbiAgICAvLyB3aGlsZSBrZWVwaW5nIHRoZSBjb2FzdGFsIHBvcnQgYmFuZCAodTogMC4yMC4uMC44OCwgdjogMC4xNS4uMC44MikgaW5zaWRlIEhVRCBzYWZlIGJvdW5kcy5cbiAgICBjb25zdCBzY2FsZUNvdmVyID0gTWF0aC5tYXgodmlld1cgLyBNQVBfVywgdmlld0ggLyBNQVBfSCk7XG4gICAgY29uc3QgdyA9IE1BUF9XICogc2NhbGVDb3ZlcjtcbiAgICBjb25zdCBoID0gTUFQX0ggKiBzY2FsZUNvdmVyO1xuICAgIGNvbnN0IHggPSAodmlld1cgLSB3KSAqIDAuNTtcbiAgICBjb25zdCB5ID0gKHZpZXdIIC0gaCkgKiAwLjU7XG5cbiAgICB0aGlzLm1hcFJlY3QgPSB7IHgsIHksIHcsIGgsIHNjYWxlOiBzY2FsZUNvdmVyIH07XG4gICAgdGhpcy5tYXBJbWFnZS5zZXRQb3NpdGlvbih4LCB5KS5zZXREaXNwbGF5U2l6ZSh3LCBoKTtcblxuICAgIC8vIFJlcG9zaXRpb24gYWxsIDEzIHBvcnRzXG4gICAgY29uc3QgaWNvblNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoc2NhbGVDb3ZlciAqIDAuMjQsIDAuMTMsIDAuMjQpO1xuICAgIGNvbnN0IGZvbnRTaXplID0gdmlld1cgPCA5MDAgPyAxMSA6IDEzO1xuXG4gICAgZm9yIChjb25zdCBwb3J0IG9mIHRoaXMuc2ltLnBvcnRzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnBvcnRWaXN1YWxzLmdldChwb3J0LmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMubWFwVG9TY3JlZW4ocG9ydC51LCBwb3J0LnYpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgdmlzLnNwcml0ZS5zZXRTY2FsZShpY29uU2NhbGUpO1xuXG4gICAgICBjb25zdCBseCA9IHBvcnQubGFiZWxPZmZzZXQueCAqIFBoYXNlci5NYXRoLkNsYW1wKHNjYWxlQ292ZXIgKiAxLjQ1LCAwLjcyLCAxLjE1KTtcbiAgICAgIGNvbnN0IGx5ID0gcG9ydC5sYWJlbE9mZnNldC55ICogUGhhc2VyLk1hdGguQ2xhbXAoc2NhbGVDb3ZlciAqIDEuNDUsIDAuNzIsIDEuMTUpO1xuICAgICAgdmlzLmxhYmVsVGV4dC5zZXRGb250U2l6ZShgJHtmb250U2l6ZX1weGApO1xuICAgICAgdmlzLmxhYmVsVGV4dC5zZXRQb3NpdGlvbihseCwgbHkpO1xuXG4gICAgICBjb25zdCBwYWRYID0gNjtcbiAgICAgIGNvbnN0IHBhZFkgPSAyO1xuICAgICAgY29uc3QgYncgPSB2aXMubGFiZWxUZXh0LndpZHRoICsgcGFkWCAqIDI7XG4gICAgICBjb25zdCBiaCA9IHZpcy5sYWJlbFRleHQuaGVpZ2h0ICsgcGFkWSAqIDI7XG4gICAgICB2aXMubGFiZWxCZy5jbGVhcigpO1xuICAgICAgdmlzLmxhYmVsQmcuZmlsbFN0eWxlKDB4ZjVlOGM4LCAwLjkyKTtcbiAgICAgIHZpcy5sYWJlbEJnLmxpbmVTdHlsZSgxLjI1LCAweDNiMjYxOCwgMC45KTtcbiAgICAgIHZpcy5sYWJlbEJnLmZpbGxSb3VuZGVkUmVjdChseCAtIGJ3IC8gMiwgbHkgLSBiaCAvIDIsIGJ3LCBiaCwgMyk7XG4gICAgICB2aXMubGFiZWxCZy5zdHJva2VSb3VuZGVkUmVjdChseCAtIGJ3IC8gMiwgbHkgLSBiaCAvIDIsIGJ3LCBiaCwgMyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIHRoaXMucmVuZGVyUm9hZHNBbmRQYXRyb2xzKCk7XG4gICAgdGhpcy5yZW5kZXJQb3J0cygpO1xuICAgIHRoaXMucmVuZGVyUmlkZXJzKCk7XG4gICAgdGhpcy5yZW5kZXJEcmFnTGluZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRSb2FkTWlkcG9pbnQoYTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9LCBiOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0pOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IG14ID0gKGEueCArIGIueCkgKiAwLjU7XG4gICAgY29uc3QgbXkgPSAoYS55ICsgYi55KSAqIDAuNTtcbiAgICBjb25zdCBkeCA9IGIueCAtIGEueDtcbiAgICBjb25zdCBkeSA9IGIueSAtIGEueTtcbiAgICAvLyBTbGlnaHQgaW5sYW5kIGN1cnZlXG4gICAgY29uc3QgbnggPSAtZHkgKiAwLjE7XG4gICAgY29uc3QgbnkgPSBkeCAqIDAuMTtcbiAgICByZXR1cm4geyB4OiBteCArIG54LCB5OiBteSArIG55IH07XG4gIH1cblxuICBwcml2YXRlIHNhbXBsZVF1YWQoXG4gICAgYTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9LFxuICAgIGM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSxcbiAgICBiOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0sXG4gICAgdDogbnVtYmVyXG4gICk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgaW52ID0gMSAtIHQ7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IGludiAqIGludiAqIGEueCArIDIgKiBpbnYgKiB0ICogYy54ICsgdCAqIHQgKiBiLngsXG4gICAgICB5OiBpbnYgKiBpbnYgKiBhLnkgKyAyICogaW52ICogdCAqIGMueSArIHQgKiB0ICogYi55LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJvYWRzQW5kUGF0cm9scygpOiB2b2lkIHtcbiAgICB0aGlzLnJvYWRHZnguY2xlYXIoKTtcbiAgICBjb25zdCBhY3RpdmVQYXRyb2xJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBjb25zdCBwdWxzZSA9IDAuNjUgKyAwLjM1ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQuNSk7XG5cbiAgICBmb3IgKGNvbnN0IHJvYWQgb2YgdGhpcy5zaW0ucm9hZHMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHBhID0gdGhpcy5zaW0ucG9ydHMuZ2V0KHJvYWQuZnJvbUlkKSE7XG4gICAgICBjb25zdCBwYiA9IHRoaXMuc2ltLnBvcnRzLmdldChyb2FkLnRvSWQpITtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm1hcFRvU2NyZWVuKHBhLnUsIHBhLnYpO1xuICAgICAgY29uc3QgYiA9IHRoaXMubWFwVG9TY3JlZW4ocGIudSwgcGIudik7XG4gICAgICBjb25zdCBtaWQgPSB0aGlzLmdldFJvYWRNaWRwb2ludChhLCBiKTtcblxuICAgICAgY29uc3QgaXNTZWxlY3RlZExpbmsgPVxuICAgICAgICB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgICAocm9hZC5mcm9tSWQgPT09IHRoaXMuc2ltLnNlbGVjdGVkUG9ydElkIHx8IHJvYWQudG9JZCA9PT0gdGhpcy5zaW0uc2VsZWN0ZWRQb3J0SWQpO1xuXG4gICAgICAvLyBEcmF3IGN1cnZlZCByb2FkIHVzaW5nIDEyIHNlZ21lbnRzXG4gICAgICBjb25zdCBwdHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSBbXTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IDEyOyBpKyspIHtcbiAgICAgICAgcHRzLnB1c2godGhpcy5zYW1wbGVRdWFkKGEsIG1pZCwgYiwgaSAvIDEyKSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEJhc2UgaW5rIHJvYWQgbGluZVxuICAgICAgdGhpcy5yb2FkR2Z4LmxpbmVTdHlsZShpc1NlbGVjdGVkTGluayA/IDQgOiAyLjYsIDB4M2IyNzE4LCBpc1NlbGVjdGVkTGluayA/IDAuODUgOiAwLjU1KTtcbiAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUodGhpcy5yb2FkR2Z4LCBwdHMpO1xuXG4gICAgICAvLyBHbG93aW5nIGFtYmVyIHN5bmNocm9uaXplZCByb2FkXG4gICAgICBpZiAocm9hZC5zeW5jR2xvdyA+IDAuMDgpIHtcbiAgICAgICAgdGhpcy5yb2FkR2Z4LmxpbmVTdHlsZSg1LjUsIDB4ZThiNDNjLCByb2FkLnN5bmNHbG93ICogMC4zMiAqIHB1bHNlKTtcbiAgICAgICAgdGhpcy5zdHJva2VQb2x5bGluZSh0aGlzLnJvYWRHZngsIHB0cyk7XG4gICAgICAgIHRoaXMucm9hZEdmeC5saW5lU3R5bGUoMi40LCAweGY2Y2Y2NSwgcm9hZC5zeW5jR2xvdyAqIDAuODgpO1xuICAgICAgICB0aGlzLnN0cm9rZVBvbHlsaW5lKHRoaXMucm9hZEdmeCwgcHRzKTtcbiAgICAgIH1cblxuICAgICAgLy8gT3V0Z29pbmcgaGlnaGxpZ2h0IGZyb20gc2VsZWN0ZWQgcG9ydFxuICAgICAgaWYgKGlzU2VsZWN0ZWRMaW5rKSB7XG4gICAgICAgIHRoaXMucm9hZEdmeC5saW5lU3R5bGUoMywgMHhmZmQyNjgsIDAuNTUgKiBwdWxzZSk7XG4gICAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUodGhpcy5yb2FkR2Z4LCBwdHMpO1xuICAgICAgfVxuXG4gICAgICAvLyBIYXphcmQgb3ZlcmxheXNcbiAgICAgIGlmIChyb2FkLmhhemFyZCA9PT0gJ3dlYXRoZXInKSB7XG4gICAgICAgIHRoaXMucm9hZEdmeC5saW5lU3R5bGUoMy41LCAweDNiNmM4YywgMC44NSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkgKz0gMikge1xuICAgICAgICAgIHRoaXMucm9hZEdmeC5saW5lQmV0d2VlbihwdHNbaV0ueCwgcHRzW2ldLnksIHB0c1tpICsgMV0ueCwgcHRzW2kgKyAxXS55KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBTdG9ybSBkcm9wbGV0IGluZGljYXRvciBhdCBtaWRwb2ludFxuICAgICAgICBjb25zdCBtcCA9IHB0c1s2XTtcbiAgICAgICAgdGhpcy5yb2FkR2Z4LmZpbGxTdHlsZSgweDJjNTc3MywgMC45Mik7XG4gICAgICAgIHRoaXMucm9hZEdmeC5maWxsQ2lyY2xlKG1wLngsIG1wLnksIDgpO1xuICAgICAgICB0aGlzLnJvYWRHZngubGluZVN0eWxlKDEuNSwgMHhlOGRlYzgsIDAuOSk7XG4gICAgICAgIHRoaXMucm9hZEdmeC5zdHJva2VDaXJjbGUobXAueCwgbXAueSwgOCk7XG4gICAgICB9IGVsc2UgaWYgKHJvYWQuaGF6YXJkID09PSAncGF0cm9sJykge1xuICAgICAgICB0aGlzLnJvYWRHZngubGluZVN0eWxlKDQsIDB4YjUyYjJiLCAwLjU1ICogcHVsc2UpO1xuICAgICAgICB0aGlzLnN0cm9rZVBvbHlsaW5lKHRoaXMucm9hZEdmeCwgcHRzKTtcblxuICAgICAgICBhY3RpdmVQYXRyb2xJZHMuYWRkKHJvYWQuaWQpO1xuICAgICAgICBsZXQgcGF0cm9sSW1nID0gdGhpcy5wYXRyb2xTcHJpdGVzLmdldChyb2FkLmlkKTtcbiAgICAgICAgaWYgKCFwYXRyb2xJbWcpIHtcbiAgICAgICAgICBwYXRyb2xJbWcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZ292ZXJub3JfcGF0cm9sJykuc2V0RGVwdGgoNykuc2V0T3JpZ2luKDAuNSwgMC42NSk7XG4gICAgICAgICAgdGhpcy5wYXRyb2xTcHJpdGVzLnNldChyb2FkLmlkLCBwYXRyb2xJbWcpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHBvcyA9IHRoaXMuc2FtcGxlUXVhZChhLCBtaWQsIGIsIHJvYWQucGF0cm9sUHJvZ3Jlc3MpO1xuICAgICAgICBjb25zdCBuZXh0UG9zID0gdGhpcy5zYW1wbGVRdWFkKGEsIG1pZCwgYiwgTWF0aC5taW4oMSwgcm9hZC5wYXRyb2xQcm9ncmVzcyArIDAuMDMgKiByb2FkLnBhdHJvbERpcikpO1xuICAgICAgICBjb25zdCBwU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1hcFJlY3Quc2NhbGUgKiAwLjIxLCAwLjExLCAwLjIpO1xuICAgICAgICBwYXRyb2xJbWcuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55ICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDkpICogMS41KTtcbiAgICAgICAgcGF0cm9sSW1nLnNldFNjYWxlKHBTY2FsZSk7XG4gICAgICAgIHBhdHJvbEltZy5zZXRGbGlwWChuZXh0UG9zLnggPCBwb3MueCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmVtb3ZlIGV4cGlyZWQgcGF0cm9sIHNwcml0ZXNcbiAgICBmb3IgKGNvbnN0IFtyb2FkSWQsIGltZ10gb2YgdGhpcy5wYXRyb2xTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVQYXRyb2xJZHMuaGFzKHJvYWRJZCkpIHtcbiAgICAgICAgaW1nLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5wYXRyb2xTcHJpdGVzLmRlbGV0ZShyb2FkSWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Ryb2tlUG9seWxpbmUoZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHB0czogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9Pik6IHZvaWQge1xuICAgIGdmeC5iZWdpblBhdGgoKTtcbiAgICBnZngubW92ZVRvKHB0c1swXS54LCBwdHNbMF0ueSk7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBwdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGdmeC5saW5lVG8ocHRzW2ldLngsIHB0c1tpXS55KTtcbiAgICB9XG4gICAgZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUG9ydHMoKTogdm9pZCB7XG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNSk7XG5cbiAgICBmb3IgKGNvbnN0IHBvcnQgb2YgdGhpcy5zaW0ucG9ydHMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMucG9ydFZpc3VhbHMuZ2V0KHBvcnQuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBmcmFtZSA9IHBvcnQuc3RhdHVzID09PSAnYWN0aXZlJyA/IDAgOiBwb3J0LnN0YXR1cyA9PT0gJ3ByZXNzdXJlZCcgPyAxIDogMjtcbiAgICAgIGlmICh2aXMuc3ByaXRlLmZyYW1lLm5hbWUgIT09IFN0cmluZyhmcmFtZSkpIHtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRGcmFtZShmcmFtZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEhhbG8gcmluZ3MgKHNlbGVjdGlvbiwgYmxvY2thZGUsIGJvb3N0IGZsYXNoKVxuICAgICAgdmlzLmhhbG9HZnguY2xlYXIoKTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLnNpbS5zZWxlY3RlZFBvcnRJZCA9PT0gcG9ydC5pZDtcbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIHZpcy5oYWxvR2Z4LmxpbmVTdHlsZSgzLCAweGU4YjQzYywgMC45KTtcbiAgICAgICAgdmlzLmhhbG9HZnguc3Ryb2tlQ2lyY2xlKDAsIDAsIDI2ICsgcHVsc2UgKiAzKTtcbiAgICAgICAgdmlzLmhhbG9HZnguZmlsbFN0eWxlKDB4ZjVjZjZiLCAwLjE4KTtcbiAgICAgICAgdmlzLmhhbG9HZnguZmlsbENpcmNsZSgwLCAwLCAyNSk7XG4gICAgICB9XG4gICAgICBpZiAocG9ydC5ibG9ja2FkZWRUaW1lciA+IDApIHtcbiAgICAgICAgdmlzLmhhbG9HZngubGluZVN0eWxlKDMsIDB4YzczODMyLCAwLjkpO1xuICAgICAgICB2aXMuaGFsb0dmeC5zdHJva2VDaXJjbGUoMCwgMCwgMzApO1xuICAgICAgfVxuICAgICAgaWYgKHBvcnQuYm9vc3RGbGFzaCA+IDApIHtcbiAgICAgICAgdmlzLmhhbG9HZngubGluZVN0eWxlKDMsIDB4ZmZlNDljLCBwb3J0LmJvb3N0Rmxhc2gpO1xuICAgICAgICB2aXMuaGFsb0dmeC5zdHJva2VDaXJjbGUoMCwgMCwgMjIgKyAoMSAtIHBvcnQuYm9vc3RGbGFzaCkgKiAyMCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENvbXBhY3QgZHVhbCBwb3J0IGdhdWdlcyBiZWxvdyBlbWJsZW0gKEJveWNvdHQgZ29sZCBiYXIgKyBDdXN0b21zIGNyaW1zb24gYmFyKVxuICAgICAgdmlzLmdhdWdlR2Z4LmNsZWFyKCk7XG4gICAgICBjb25zdCBiYXJXID0gMzY7XG4gICAgICBjb25zdCBieCA9IC1iYXJXIC8gMjtcbiAgICAgIGNvbnN0IGJ5ID0gMTk7XG5cbiAgICAgIC8vIEJveWNvdHQgZ2F1Z2VcbiAgICAgIHZpcy5nYXVnZUdmeC5maWxsU3R5bGUoMHgyODFjMTQsIDAuODgpO1xuICAgICAgdmlzLmdhdWdlR2Z4LmZpbGxSZWN0KGJ4IC0gMSwgYnkgLSAxLCBiYXJXICsgMiwgNik7XG4gICAgICBjb25zdCBiRmlsbCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHBvcnQuYm95Y290dCAvIDEwMCkpICogYmFyVztcbiAgICAgIHZpcy5nYXVnZUdmeC5maWxsU3R5bGUocG9ydC5zdGF0dXMgPT09ICdhY3RpdmUnID8gMHhlNWIyNDEgOiAweGIzOGI0NywgMSk7XG4gICAgICB2aXMuZ2F1Z2VHZnguZmlsbFJlY3QoYngsIGJ5LCBiRmlsbCwgNCk7XG5cbiAgICAgIC8vIEN1c3RvbXMgUHJlc3N1cmUgZ2F1Z2VcbiAgICAgIHZpcy5nYXVnZUdmeC5maWxsU3R5bGUoMHgyODFjMTQsIDAuODgpO1xuICAgICAgdmlzLmdhdWdlR2Z4LmZpbGxSZWN0KGJ4IC0gMSwgYnkgKyA2LCBiYXJXICsgMiwgNSk7XG4gICAgICBjb25zdCBwRmlsbCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHBvcnQucHJlc3N1cmUgLyAxMDApKSAqIGJhclc7XG4gICAgICB2aXMuZ2F1Z2VHZnguZmlsbFN0eWxlKHBvcnQucHJlc3N1cmUgPj0gNzAgPyAweGQ5MzgyZSA6IDB4YTMzNTJlLCAxKTtcbiAgICAgIHZpcy5nYXVnZUdmeC5maWxsUmVjdChieCwgYnkgKyA3LCBwRmlsbCwgMyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSaWRlcnMoKTogdm9pZCB7XG4gICAgdGhpcy50cmFpbEdmeC5jbGVhcigpO1xuICAgIGNvbnN0IGFsaXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgY29uc3QgcmlkZXJTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubWFwUmVjdC5zY2FsZSAqIDAuMjIsIDAuMTIsIDAuMjEpO1xuXG4gICAgZm9yIChjb25zdCByaWRlciBvZiB0aGlzLnNpbS5yaWRlcnMpIHtcbiAgICAgIGFsaXZlSWRzLmFkZChyaWRlci5pZCk7XG4gICAgICBjb25zdCBwYSA9IHRoaXMuc2ltLnBvcnRzLmdldChyaWRlci5mcm9tSWQpO1xuICAgICAgY29uc3QgcGIgPSB0aGlzLnNpbS5wb3J0cy5nZXQocmlkZXIudG9JZCk7XG4gICAgICBpZiAoIXBhIHx8ICFwYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGEgPSB0aGlzLm1hcFRvU2NyZWVuKHBhLnUsIHBhLnYpO1xuICAgICAgY29uc3QgYiA9IHRoaXMubWFwVG9TY3JlZW4ocGIudSwgcGIudik7XG4gICAgICBjb25zdCBtaWQgPSB0aGlzLmdldFJvYWRNaWRwb2ludChhLCBiKTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMuc2FtcGxlUXVhZChhLCBtaWQsIGIsIHJpZGVyLnByb2dyZXNzKTtcbiAgICAgIGNvbnN0IGFoZWFkID0gdGhpcy5zYW1wbGVRdWFkKGEsIG1pZCwgYiwgTWF0aC5taW4oMSwgcmlkZXIucHJvZ3Jlc3MgKyAwLjA0KSk7XG5cbiAgICAgIC8vIEdsb3dpbmcgYW1iZXIvaW5kaWdvIHJpZGVyIHRyYWlsXG4gICAgICBjb25zdCB0cmFpbENvbG9yID1cbiAgICAgICAgcmlkZXIubW9kZSA9PT0gJ2NpcGhlcicgPyAweDYyYThkNCA6IHJpZGVyLm1vZGUgPT09ICdkZWNveScgPyAweGQ5NTM0ZiA6IDB4ZjRjMzRjO1xuICAgICAgZm9yIChsZXQgayA9IDE7IGsgPD0gNTsgaysrKSB7XG4gICAgICAgIGNvbnN0IHRQcmV2ID0gTWF0aC5tYXgoMCwgcmlkZXIucHJvZ3Jlc3MgLSBrICogMC4wMzUpO1xuICAgICAgICBjb25zdCB0cCA9IHRoaXMuc2FtcGxlUXVhZChhLCBtaWQsIGIsIHRQcmV2KTtcbiAgICAgICAgdGhpcy50cmFpbEdmeC5maWxsU3R5bGUodHJhaWxDb2xvciwgKDEgLSBrIC8gNikgKiAwLjY1KTtcbiAgICAgICAgdGhpcy50cmFpbEdmeC5maWxsQ2lyY2xlKHRwLngsIHRwLnksIDQuNSAtIGsgKiAwLjYpO1xuICAgICAgfVxuXG4gICAgICBsZXQgcnYgPSB0aGlzLnJpZGVyVmlzdWFscy5nZXQocmlkZXIuaWQpO1xuICAgICAgaWYgKCFydikge1xuICAgICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIocG9zLngsIHBvcy55KS5zZXREZXB0aCg4KTtcbiAgICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNCwgdHJhaWxDb2xvciwgMC4yOCk7XG4gICAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSgwLCAwLCAnZXhwcmVzc19yaWRlcicpLnNldE9yaWdpbigwLjUsIDAuNjUpO1xuICAgICAgICBjb25zdCBiYXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgICBjb250YWluZXIuYWRkKFtnbG93LCBzcHJpdGUsIGJhckdmeF0pO1xuICAgICAgICBydiA9IHsgY29udGFpbmVyLCBzcHJpdGUsIGdsb3csIGJhckdmeCB9O1xuICAgICAgICB0aGlzLnJpZGVyVmlzdWFscy5zZXQocmlkZXIuaWQsIHJ2KTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgZ2FsbG9wQm9iID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDE2ICsgcmlkZXIuaWQpICogMi4yO1xuICAgICAgcnYuY29udGFpbmVyLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSArIGdhbGxvcEJvYik7XG4gICAgICBydi5zcHJpdGUuc2V0U2NhbGUocmlkZXJTY2FsZSk7XG4gICAgICBydi5zcHJpdGUuc2V0RmxpcFgoYWhlYWQueCA8IHBvcy54KTtcbiAgICAgIHJ2Lmdsb3cuc2V0RmlsbFN0eWxlKHRyYWlsQ29sb3IsIDAuMjUgKyAwLjEyICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDgpKTtcblxuICAgICAgLy8gRGVsYXllZCBkZWFkbGluZSBiYXIgYWJvdmUgcmlkZXJcbiAgICAgIHJ2LmJhckdmeC5jbGVhcigpO1xuICAgICAgaWYgKHJpZGVyLmRlbGF5ZWQpIHtcbiAgICAgICAgY29uc3QgcmF0aW8gPSBNYXRoLm1heCgwLCByaWRlci5kZWFkbGluZSAvIHJpZGVyLm1heERlYWRsaW5lKTtcbiAgICAgICAgcnYuYmFyR2Z4LmZpbGxTdHlsZSgweDFmMTQwZCwgMC45KTtcbiAgICAgICAgcnYuYmFyR2Z4LmZpbGxSZWN0KC0xNSwgLTI0LCAzMCwgNSk7XG4gICAgICAgIHJ2LmJhckdmeC5maWxsU3R5bGUocmF0aW8gPiAwLjM1ID8gMHhlNmE4MzIgOiAweGQ5MzgyZSwgMSk7XG4gICAgICAgIHJ2LmJhckdmeC5maWxsUmVjdCgtMTQsIC0yMywgMjggKiByYXRpbywgMyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBbaWQsIHJ2XSBvZiB0aGlzLnJpZGVyVmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWxpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBydi5jb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnJpZGVyVmlzdWFscy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRHJhZ0xpbmUoKTogdm9pZCB7XG4gICAgdGhpcy5kcmFnR2Z4LmNsZWFyKCk7XG4gICAgaWYgKCF0aGlzLmRyYWdTb3VyY2VJZCB8fCB0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHNyYyA9IHRoaXMuc2ltLnBvcnRzLmdldCh0aGlzLmRyYWdTb3VyY2VJZCk7XG4gICAgaWYgKCFzcmMpIHJldHVybjtcbiAgICBjb25zdCBzdGFydCA9IHRoaXMubWFwVG9TY3JlZW4oc3JjLnUsIHNyYy52KTtcbiAgICB0aGlzLmRyYWdHZngubGluZVN0eWxlKDMuNSwgMHhmMmMzNGYsIDAuOSk7XG4gICAgdGhpcy5kcmFnR2Z4LmxpbmVCZXR3ZWVuKHN0YXJ0LngsIHN0YXJ0LnksIHRoaXMuZHJhZ1BvaW50ZXJQb3MueCwgdGhpcy5kcmFnUG9pbnRlclBvcy55KTtcbiAgICB0aGlzLmRyYWdHZnguZmlsbFN0eWxlKDB4ZjJjMzRmLCAwLjk1KTtcbiAgICB0aGlzLmRyYWdHZnguZmlsbENpcmNsZSh0aGlzLmRyYWdQb2ludGVyUG9zLngsIHRoaXMuZHJhZ1BvaW50ZXJQb3MueSwgNik7XG4gIH1cblxuICBwcml2YXRlIHNwYXduV2F4U2VhbFBvcHVwKHBvcnQ6IFBvcnRTdGF0ZSwgbGFiZWw6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHBvcyA9IHRoaXMubWFwVG9TY3JlZW4ocG9ydC51LCBwb3J0LnYpO1xuICAgIGNvbnN0IHNlYWwgPSB0aGlzLmFkZC5pbWFnZShwb3MueCwgcG9zLnkgLSA2LCAnd2F4X3NlYWwnKS5zZXREZXB0aCgxMikuc2V0U2NhbGUoMC4wNSk7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHBvcy54LCBwb3MueSAtIDI2LCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzJiMWIxMCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNmNWU4YzgnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMyk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogc2VhbCxcbiAgICAgIHNjYWxlOiAwLjE2LFxuICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHNlYWwsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgeTogcG9zLnkgLSAyMixcbiAgICAgICAgICBkdXJhdGlvbjogNjIwLFxuICAgICAgICAgIGRlbGF5OiAxNDAsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gc2VhbC5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiBwb3MueSAtIDUyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogODYwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25BbGVydFJpbmcocG9ydDogUG9ydFN0YXRlLCBjb2xvcjogbnVtYmVyLCB0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBwb3MgPSB0aGlzLm1hcFRvU2NyZWVuKHBvcnQudSwgcG9ydC52KTtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKHBvcy54LCBwb3MueSwgMTYsIGNvbG9yLCAwKS5zZXRTdHJva2VTdHlsZSg0LCBjb2xvciwgMSkuc2V0RGVwdGgoMTIpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwb3MueCwgcG9zLnkgLSAyOCwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjJlNicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyM5YjI2MjYnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMyk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgIHNjYWxlOiAyLjYsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA2NTAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpbmcuZGVzdHJveSgpLFxuICAgIH0pO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHBvcy55IC0gNTYsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdkaXNwYXRjaCdcbiAgfCAncHJlc3MnXG4gIHwgJ3NlYWwnXG4gIHwgJ3dhcm5pbmcnXG4gIHwgJ3JlcGVhbCdcbiAgfCAnY29sbGFwc2UnO1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zOCxcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAncmlkZXJzX2NvcnJlc3BvbmRlbmNlX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vY29sb25pYWxfdGhlbWUubXAzJyxcbiAgICAgIGRpc3BhdGNoOiAnYXNzZXRzL2F1ZGlvL2Rpc3BhdGNoX2hvb3Zlcy53YXYnLFxuICAgICAgcHJlc3M6ICdhc3NldHMvYXVkaW8vcHJlc3NfY2xhY2sud2F2JyxcbiAgICAgIHNlYWw6ICdhc3NldHMvYXVkaW8vd2F4X3NlYWwud2F2JyxcbiAgICAgIHdhcm5pbmc6ICdhc3NldHMvYXVkaW8vd2FybmluZ19iZWxsLndhdicsXG4gICAgICByZXBlYWw6ICdhc3NldHMvYXVkaW8vdGF4X3JlcGVhbC53YXYnLFxuICAgICAgY29sbGFwc2U6ICdhc3NldHMvYXVkaW8vY29sbGFwc2VfdGh1ZC53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgdGhpcy5tZ3IucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuODUsXG4gICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbmV4dCA9ICF0aGlzLm1nci5pc011dGVkKCk7XG4gICAgdGhpcy5tZ3Iuc2V0TXV0ZWQobmV4dCk7XG4gICAgcmV0dXJuIG5leHQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lQXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4iLCAiaW1wb3J0IHR5cGUgeyBCb3ljb3R0U2ltIH0gZnJvbSAnLi4vc2ltL0JveWNvdHRTaW0nO1xuaW1wb3J0IHR5cGUgeyBEaXNwYXRjaE1vZGUsIEZlZWRNZXNzYWdlLCBQb3J0U3RhdGUsIFN0YWdlQ29uZmlnIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgRElTUEFUQ0hfQ09TVFMsIFNUQUdFUyB9IGZyb20gJy4uL2RhdGEvY29sb25pZXMnO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgQnJvYWRzaWRlVUkge1xuICBwcml2YXRlIHNpbTogQm95Y290dFNpbTtcblxuICBwcml2YXRlIHRpdGxlT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3RhcnQ6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlSGludDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBodWRUb3A6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZEJvdHRvbTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkU3RhZ2VLaWNrZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZFN0YWdlTmFtZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkQm95Y290dFBjdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkVGhyZXNob2xkUGN0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRCb3ljb3R0RmlsbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkVGhyZXNob2xkTWFya2VyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRTdXBwb3J0VmFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRJbmtQaXBzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGZlZWRQb3J0cmFpdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZmVlZFNwZWFrZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGZlZWRNc2c6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgbW9kZUJ1dHRvbnM6IFJlY29yZDxEaXNwYXRjaE1vZGUsIEhUTUxCdXR0b25FbGVtZW50PjtcbiAgcHJpdmF0ZSB0b29sdGlwRWw6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgbW9kYWxPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbEtpY2tlcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxCb2R5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbFN0YXRzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Nb2RhbEFjdGlvbjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBtb2RhbEFjdGlvbktpbmQ6ICduZXh0X3N0YWdlJyB8ICdyZXN0YXJ0JyA9ICduZXh0X3N0YWdlJztcblxuICBjb25zdHJ1Y3RvcihzaW06IEJveWNvdHRTaW0pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcblxuICAgIHRoaXMudGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gICAgdGhpcy5idG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLnRpdGxlSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1oaW50LXRleHQnKSE7XG5cbiAgICB0aGlzLmh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICAgIHRoaXMuaHVkQm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20nKSE7XG4gICAgdGhpcy5odWRTdGFnZUtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RhZ2Uta2lja2VyJykhO1xuICAgIHRoaXMuaHVkU3RhZ2VOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFnZS1uYW1lJykhO1xuICAgIHRoaXMuaHVkQm95Y290dFBjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm95Y290dC1wY3QnKSE7XG4gICAgdGhpcy5odWRUaHJlc2hvbGRQY3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRocmVzaG9sZC1wY3QnKSE7XG4gICAgdGhpcy5odWRCb3ljb3R0RmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm95Y290dC1maWxsJykhO1xuICAgIHRoaXMuaHVkVGhyZXNob2xkTWFya2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aHJlc2hvbGQtbWFya2VyJykhO1xuICAgIHRoaXMuaHVkU3VwcG9ydFZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3VwcG9ydC12YWwnKSE7XG4gICAgdGhpcy5odWRJbmtQaXBzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1pbmstcGlwcycpITtcbiAgICB0aGlzLmJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuZmVlZFBvcnRyYWl0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZlZWQtcG9ydHJhaXQnKSE7XG4gICAgdGhpcy5mZWVkU3BlYWtlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZWVkLXNwZWFrZXInKSE7XG4gICAgdGhpcy5mZWVkTXNnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZlZWQtbXNnJykhO1xuXG4gICAgdGhpcy5tb2RlQnV0dG9ucyA9IHtcbiAgICAgIHN0YW5kYXJkOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1zdGFuZGFyZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50LFxuICAgICAgY2lwaGVyOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1jaXBoZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICAgIGRlY295OiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1kZWNveScpIGFzIEhUTUxCdXR0b25FbGVtZW50LFxuICAgIH07XG5cbiAgICB0aGlzLnRvb2x0aXBFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb3J0LXRvb2x0aXAnKSE7XG5cbiAgICB0aGlzLm1vZGFsT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1vdmVybGF5JykhO1xuICAgIHRoaXMubW9kYWxLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwta2lja2VyJykhO1xuICAgIHRoaXMubW9kYWxUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC10aXRsZScpITtcbiAgICB0aGlzLm1vZGFsQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1ib2R5JykhO1xuICAgIHRoaXMubW9kYWxTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1zdGF0cycpITtcbiAgICB0aGlzLmJ0bk1vZGFsQWN0aW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tb2RhbC1hY3Rpb24nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuYWRhcHRUb3VjaENvcHkoKTtcbiAgICB0aGlzLmJpbmREb21FdmVudHMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLnN5bmNIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRhcHRUb3VjaENvcHkoKTogdm9pZCB7XG4gICAgY29uc3QgaXNDb2Fyc2UgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgaWYgKGlzQ29hcnNlKSB7XG4gICAgICB0aGlzLnRpdGxlSGludC50ZXh0Q29udGVudCA9XG4gICAgICAgICdUYXAgb3IgZHJhZyBiZXR3ZWVuIGNvbG9uaWFsIHBvcnRzIHRvIGRpc3BhdGNoIGV4cHJlc3MgcmlkZXJzLCBzdXN0YWluIGhvbWVzcHVuIGJveWNvdHRzLCBhbmQgY3Jvc3MgUGFybGlhbWVudFx1MjAxOXMgcmVwZWFsIHRocmVzaG9sZC4nO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBtYXJrU2NlbmVSZWFkeSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdCZWdpbiBDb3JyZXNwb25kZW5jZSc7XG4gIH1cblxuICBwcml2YXRlIGJpbmREb21FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJ0blN0YXJ0LmRpc2FibGVkKSByZXR1cm47XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdwcmVzcycpO1xuICAgICAgdGhpcy5zdGFydEZyb21UaXRsZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IGdhbWVBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfSk7XG5cbiAgICBmb3IgKGNvbnN0IG1vZGUgb2YgWydzdGFuZGFyZCcsICdjaXBoZXInLCAnZGVjb3knXSBhcyBEaXNwYXRjaE1vZGVbXSkge1xuICAgICAgdGhpcy5tb2RlQnV0dG9uc1ttb2RlXS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdwcmVzcycsIHsgdm9sdW1lOiAwLjU1IH0pO1xuICAgICAgICB0aGlzLnNpbS5zZXREaXNwYXRjaE1vZGUobW9kZSk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChlLmtleSA9PT0gJzEnKSB0aGlzLnNpbS5zZXREaXNwYXRjaE1vZGUoJ3N0YW5kYXJkJyk7XG4gICAgICBpZiAoZS5rZXkgPT09ICcyJykgdGhpcy5zaW0uc2V0RGlzcGF0Y2hNb2RlKCdjaXBoZXInKTtcbiAgICAgIGlmIChlLmtleSA9PT0gJzMnKSB0aGlzLnNpbS5zZXREaXNwYXRjaE1vZGUoJ2RlY295Jyk7XG4gICAgICBpZiAoZS5rZXkgPT09ICdtJyB8fCBlLmtleSA9PT0gJ00nKSB7XG4gICAgICAgIGNvbnN0IG11dGVkID0gZ2FtZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Nb2RhbEFjdGlvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3ByZXNzJyk7XG4gICAgICB0aGlzLm1vZGFsT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLm1vZGFsQWN0aW9uS2luZCA9PT0gJ25leHRfc3RhZ2UnKSB7XG4gICAgICAgIHRoaXMuc2ltLnN0YXJ0U3RhZ2UodGhpcy5zaW0uc3RhZ2VJbmRleCArIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgICB9XG4gICAgICB0aGlzLnN5bmNIdWQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVfY2hhbmdlZCcsICgpID0+IHRoaXMuc3luY0h1ZCgpKTtcbiAgICB0aGlzLnNpbS5vbignZmVlZCcsIChtc2cpID0+IHRoaXMuc2hvd0ZlZWQobXNnKSk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YWdlX2NsZWFyZWQnLCAoc3RhZ2UpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdyZXBlYWwnKTtcbiAgICAgIHRoaXMuc2hvd1N0YWdlTW9kYWwoc3RhZ2UsIGZhbHNlKTtcbiAgICB9KTtcbiAgICB0aGlzLnNpbS5vbigndmljdG9yeScsICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdyZXBlYWwnKTtcbiAgICAgIHRoaXMuc2hvd1N0YWdlTW9kYWwoU1RBR0VTW1NUQUdFUy5sZW5ndGggLSAxXSwgdHJ1ZSk7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ2dhbWVvdmVyJywgKHJlYXNvbikgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NvbGxhcHNlJyk7XG4gICAgICB0aGlzLnNob3dMb3NzTW9kYWwocmVhc29uKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEZyb21UaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1vZGFsT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB0aGlzLnN5bmNIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0ZlZWQobXNnOiBGZWVkTWVzc2FnZSk6IHZvaWQge1xuICAgIGNvbnN0IHBjdCA9IG1zZy5wb3J0cmFpdCAqIDMzLjMzMzM7XG4gICAgdGhpcy5mZWVkUG9ydHJhaXQuc3R5bGUuYmFja2dyb3VuZFBvc2l0aW9uID0gYCR7cGN0fSUgMCVgO1xuICAgIHRoaXMuZmVlZFNwZWFrZXIudGV4dENvbnRlbnQgPSBtc2cuc3BlYWtlcjtcbiAgICB0aGlzLmZlZWRTcGVha2VyLnN0eWxlLmNvbG9yID0gbXNnLnVyZ2VudCA/ICcjOWIyNjI2JyA6ICcjMmU0ODVjJztcbiAgICB0aGlzLmZlZWRNc2cudGV4dENvbnRlbnQgPSBtc2cudGV4dDtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jSHVkKCk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICB0aGlzLmh1ZFN0YWdlS2lja2VyLnRleHRDb250ZW50ID0gYFN0YWdlICR7c25hcC5zdGFnZUluZGV4ICsgMX0gb2YgJHtTVEFHRVMubGVuZ3RofSBcdTAwQjcgJHtzbmFwLnllYXJMYWJlbH1gO1xuICAgIHRoaXMuaHVkU3RhZ2VOYW1lLnRleHRDb250ZW50ID0gc25hcC5zdGFnZU5hbWU7XG4gICAgdGhpcy5odWRCb3ljb3R0UGN0LnRleHRDb250ZW50ID0gYCR7c25hcC5ib3ljb3R0Vm9sdW1lfSVgO1xuICAgIHRoaXMuaHVkVGhyZXNob2xkUGN0LnRleHRDb250ZW50ID0gYCR7c25hcC50aHJlc2hvbGR9JWA7XG4gICAgdGhpcy5odWRCb3ljb3R0RmlsbC5zdHlsZS53aWR0aCA9IGAke3NuYXAuYm95Y290dFZvbHVtZX0lYDtcbiAgICB0aGlzLmh1ZFRocmVzaG9sZE1hcmtlci5zdHlsZS5sZWZ0ID0gYCR7c25hcC50aHJlc2hvbGR9JWA7XG5cbiAgICB0aGlzLmh1ZFN1cHBvcnRWYWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLnRyYWRlU3VwcG9ydH0lYDtcbiAgICB0aGlzLmh1ZFN1cHBvcnRWYWwuY2xhc3NOYW1lID0gYHN0YXQtdmFsICR7c25hcC50cmFkZVN1cHBvcnQgPD0gMzUgPyAnZGFuZ2VyJyA6ICdnb29kJ31gO1xuXG4gICAgLy8gSW5rIHBpcHNcbiAgICBpZiAodGhpcy5odWRJbmtQaXBzLmNoaWxkRWxlbWVudENvdW50ICE9PSBzbmFwLm1heEluaykge1xuICAgICAgdGhpcy5odWRJbmtQaXBzLmlubmVySFRNTCA9ICcnO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzbmFwLm1heEluazsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHBpcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgcGlwLmNsYXNzTmFtZSA9ICdpbmstcGlwJztcbiAgICAgICAgdGhpcy5odWRJbmtQaXBzLmFwcGVuZENoaWxkKHBpcCk7XG4gICAgICB9XG4gICAgfVxuICAgIEFycmF5LmZyb20odGhpcy5odWRJbmtQaXBzLmNoaWxkcmVuKS5mb3JFYWNoKChlbCwgaWR4KSA9PiB7XG4gICAgICBlbC5jbGFzc0xpc3QudG9nZ2xlKCdmaWxsZWQnLCBpZHggPCBzbmFwLmluayk7XG4gICAgfSk7XG5cbiAgICAvLyBNb2RlIGJ1dHRvbnNcbiAgICBmb3IgKGNvbnN0IG1vZGUgb2YgWydzdGFuZGFyZCcsICdjaXBoZXInLCAnZGVjb3knXSBhcyBEaXNwYXRjaE1vZGVbXSkge1xuICAgICAgY29uc3QgYnRuID0gdGhpcy5tb2RlQnV0dG9uc1ttb2RlXTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLmRpc3BhdGNoTW9kZSA9PT0gbW9kZSk7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnZGlzYWJsZWQnLCBzbmFwLmluayA8IERJU1BBVENIX0NPU1RTW21vZGVdKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd1Rvb2x0aXAocG9ydDogUG9ydFN0YXRlIHwgbnVsbCwgc2NyZWVuWDogbnVtYmVyLCBzY3JlZW5ZOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXBvcnQgfHwgdGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMudG9vbHRpcEVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGNvbm5lY3RlZCByb2FkIGhhemFyZHNcbiAgICBjb25zdCBuZWlnaGJvcnMgPSB0aGlzLnNpbS5hZGphY2VuY3kuZ2V0KHBvcnQuaWQpID8/IFtdO1xuICAgIGxldCBoYXNQYXRyb2wgPSBmYWxzZTtcbiAgICBsZXQgaGFzV2VhdGhlciA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgbklkIG9mIG5laWdoYm9ycykge1xuICAgICAgY29uc3QgciA9IHRoaXMuc2ltLmdldFJvYWRCZXR3ZWVuKHBvcnQuaWQsIG5JZCk7XG4gICAgICBpZiAocj8uaGF6YXJkID09PSAncGF0cm9sJykgaGFzUGF0cm9sID0gdHJ1ZTtcbiAgICAgIGlmIChyPy5oYXphcmQgPT09ICd3ZWF0aGVyJykgaGFzV2VhdGhlciA9IHRydWU7XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhdHVzTGFiZWwgPVxuICAgICAgcG9ydC5zdGF0dXMgPT09ICdhY3RpdmUnXG4gICAgICAgID8gJ0FjdGl2ZSBCb3ljb3R0J1xuICAgICAgICA6IHBvcnQuc3RhdHVzID09PSAncHJlc3N1cmVkJ1xuICAgICAgICAgID8gJ1ByZXNzdXJlZCAvIFdhdmVyaW5nJ1xuICAgICAgICAgIDogJ0NvbGxhcHNlZCc7XG5cbiAgICBjb25zdCByb2FkU3RhdHVzID0gaGFzUGF0cm9sXG4gICAgICA/ICdSb3lhbCBQYXRyb2wgTmVhcmJ5ISdcbiAgICAgIDogaGFzV2VhdGhlclxuICAgICAgICA/ICdTdG9ybSBEZWxheSBvbiBSb2FkJ1xuICAgICAgICA6ICdQb3N0IFJvYWRzIENsZWFyJztcblxuICAgIGNvbnN0IGJsb2NrYWRlTGluZSA9XG4gICAgICBwb3J0LmJsb2NrYWRlZFRpbWVyID4gMFxuICAgICAgICA/IGA8ZGl2IGNsYXNzPVwidHQtcm93XCIgc3R5bGU9XCJjb2xvcjojOWIyNjI2O2ZvbnQtd2VpZ2h0OjcwMDtcIj48c3Bhbj5Hb3Zlcm5vciBCbG9ja2FkZTwvc3Bhbj48c3Bhbj4ke01hdGguY2VpbChwb3J0LmJsb2NrYWRlZFRpbWVyKX1zPC9zcGFuPjwvZGl2PmBcbiAgICAgICAgOiAnJztcblxuICAgIHRoaXMudG9vbHRpcEVsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0dC1oZWFkXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidHQtbmFtZVwiPiR7cG9ydC5uYW1lfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0dC1jb2xvbnlcIj4ke3BvcnQuY29sb255fTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInR0LWJhZGdlICR7cG9ydC5zdGF0dXN9XCI+JHtzdGF0dXNMYWJlbH08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0dC1yb3dcIj48c3Bhbj5Cb3ljb3R0IC8gSG9tZXNwdW48L3NwYW4+PHN0cm9uZz4ke01hdGgucm91bmQocG9ydC5ib3ljb3R0KX0lPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidHQtcm93XCI+PHNwYW4+Q3VzdG9tcyBQcmVzc3VyZTwvc3Bhbj48c3Ryb25nPiR7TWF0aC5yb3VuZChwb3J0LnByZXNzdXJlKX0lPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidHQtcm93XCI+PHNwYW4+U3luY2VkIE5laWdoYm9yczwvc3Bhbj48c3Ryb25nPiR7cG9ydC5hY3RpdmVOZWlnaGJvcnN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidHQtcm93XCI+PHNwYW4+Um9hZHM8L3NwYW4+PHN0cm9uZz4ke3JvYWRTdGF0dXN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAke2Jsb2NrYWRlTGluZX1cbiAgICAgIDxkaXYgY2xhc3M9XCJ0dC1oaW50XCI+Q2xpY2sgb3IgZHJhZyB0byBkaXNwYXRjaCByaWRlcjwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLnRvb2x0aXBFbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIC8vIENsYW1wIHRvb2x0aXAgY2xlYW5seSBpbnNpZGUgdmlld3BvcnRcbiAgICBjb25zdCB0dFcgPSAyMjg7XG4gICAgY29uc3QgdHRIID0gdGhpcy50b29sdGlwRWwub2Zmc2V0SGVpZ2h0IHx8IDE1MDtcbiAgICBjb25zdCBsZWZ0ID0gTWF0aC5taW4od2luZG93LmlubmVyV2lkdGggLSB0dFcgLSAxMiwgTWF0aC5tYXgoMTIsIHNjcmVlblggKyAxOCkpO1xuICAgIGNvbnN0IHRvcCA9IE1hdGgubWluKHdpbmRvdy5pbm5lckhlaWdodCAtIHR0SCAtIDEyLCBNYXRoLm1heCg3MCwgc2NyZWVuWSAtIHR0SCAqIDAuNCkpO1xuICAgIHRoaXMudG9vbHRpcEVsLnN0eWxlLmxlZnQgPSBgJHtsZWZ0fXB4YDtcbiAgICB0aGlzLnRvb2x0aXBFbC5zdHlsZS50b3AgPSBgJHt0b3B9cHhgO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93U3RhZ2VNb2RhbChzdGFnZTogU3RhZ2VDb25maWcsIGlzRmluYWxWaWN0b3J5OiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgdGhpcy50b29sdGlwRWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbEtpY2tlci50ZXh0Q29udGVudCA9IGlzRmluYWxWaWN0b3J5XG4gICAgICA/ICcxNzY1XHUyMDEzMTc3NSBcdTAwQjcgRnVsbCBDb2xvbmlhbCBTb2xpZGFyaXR5J1xuICAgICAgOiBgU3RhZ2UgJHtzdGFnZS5pbmRleCArIDF9IENvbXBsZXRlIFx1MDBCNyAke3N0YWdlLnllYXJMYWJlbH1gO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IHN0YWdlLnJlcGVhbEhlYWRsaW5lO1xuICAgIHRoaXMubW9kYWxCb2R5LnRleHRDb250ZW50ID0gc3RhZ2UucmVwZWFsU3VtbWFyeTtcbiAgICB0aGlzLm1vZGFsU3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgPHNwYW4+Qm95Y290dDogJHtzbmFwLmJveWNvdHRWb2x1bWV9JTwvc3Bhbj5cbiAgICAgIDxzcGFuPlRyYWRlIFN1cHBvcnQ6ICR7c25hcC50cmFkZVN1cHBvcnR9JTwvc3Bhbj5cbiAgICAgIDxzcGFuPkRpc3BhdGNoZXM6ICR7c25hcC5kaXNwYXRjaGVzQ29tcGxldGVkfTwvc3Bhbj5cbiAgICBgO1xuICAgIHRoaXMubW9kYWxBY3Rpb25LaW5kID0gaXNGaW5hbFZpY3RvcnkgPyAncmVzdGFydCcgOiAnbmV4dF9zdGFnZSc7XG4gICAgdGhpcy5idG5Nb2RhbEFjdGlvbi50ZXh0Q29udGVudCA9IGlzRmluYWxWaWN0b3J5XG4gICAgICA/ICdQbGF5IEFnYWluJ1xuICAgICAgOiBgTmV4dCBBY3Q6ICR7U1RBR0VTW3N0YWdlLmluZGV4ICsgMV0uYWN0TmFtZX1gO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93TG9zc01vZGFsKHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgdGhpcy50b29sdGlwRWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbEtpY2tlci50ZXh0Q29udGVudCA9IGAke3NuYXAueWVhckxhYmVsfSBcdTAwQjcgQm95Y290dCBGcmFjdHVyZWRgO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9ICdDb3JyZXNwb25kZW5jZSBOZXR3b3JrIENvbGxhcHNlZCc7XG4gICAgdGhpcy5tb2RhbEJvZHkudGV4dENvbnRlbnQgPSByZWFzb247XG4gICAgdGhpcy5tb2RhbFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxzcGFuPkFjdGl2ZSBQb3J0czogJHtzbmFwLmFjdGl2ZVBvcnRzfS8xMzwvc3Bhbj5cbiAgICAgIDxzcGFuPkNvbGxhcHNlZDogJHtzbmFwLmNvbGxhcHNlZFBvcnRzfTwvc3Bhbj5cbiAgICAgIDxzcGFuPkxlYWtzOiAke3NuYXAubGVha3NUcmlnZ2VyZWR9PC9zcGFuPlxuICAgIGA7XG4gICAgdGhpcy5tb2RhbEFjdGlvbktpbmQgPSAncmVzdGFydCc7XG4gICAgdGhpcy5idG5Nb2RhbEFjdGlvbi50ZXh0Q29udGVudCA9ICdSZXRyeSBDb3JyZXNwb25kZW5jZSc7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEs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QUFJLFFBQVE7QUFDVixlQUFPLGlCQUFpQixvQkFBb0IsQ0FBQyxPQUFPO0FBQ2xELGFBQUcsZUFBZTtBQUNsQixjQUFJLFNBQVM7QUFBQSxRQUNmLENBQUM7QUFDRCxlQUFPLGlCQUFpQix3QkFBd0IsTUFBTTtBQUNwRCxjQUFJLFNBQVM7QUFBQSxRQUNmLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRixDQUFDO0FBR0QsVUFBTSxTQUFxQjtBQUFBLE1BQ3pCLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxZQUFZO0FBQUEsTUFDekI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsWUFBSSxLQUFLLE9BQU87QUFDaEIsV0FBRyxRQUFRO0FBQUEsTUFDYjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksU0FBUztBQUFBLE1BQ2Y7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFNBQVM7QUFBQSxNQUNmO0FBQUEsTUFDQSxRQUFRO0FBQ04sV0FBRyxlQUFlO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFNBQVMsUUFBZ0IsTUFBYyxNQUFxQjtBQUMxRCxlQUFPLElBQUksY0FBYyxRQUFRLE1BQU0sSUFBSTtBQUFBLE1BQzdDO0FBQUEsTUFDQSxRQUFRLE1BQW9CO0FBQzFCLFlBQUksZ0JBQWdCLElBQUk7QUFBQSxNQUMxQjtBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksV0FBVyxJQUFJLGFBQWEsQ0FBQztBQUNqQyxXQUFHLFFBQVE7QUFBQSxNQUNiO0FBQUEsTUFDQSxVQUFVO0FBQ1IsV0FBRyxlQUFlO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBQUEsRUFDaEI7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
