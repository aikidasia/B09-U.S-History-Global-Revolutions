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

  // ../tmp/pf-build-phaser-shim-ebXpLE/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-ebXpLE/phaser-global-shim.cjs"(exports, module) {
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

  // src/mapData.ts
  var WORLD_WIDTH = 1600;
  var WORLD_HEIGHT = 900;
  var GARAGE_POS = { x: 785, y: 475 };
  var MAP_NODES = [
    // 6 Glowing Church Pickup Hubs
    { id: "holt", name: "Holt St. Baptist", shortName: "Holt St.", kind: "church", x: 350, y: 545 },
    { id: "first_baptist", name: "First Baptist", shortName: "First Bapt.", kind: "church", x: 645, y: 260 },
    { id: "dexter", name: "Dexter Ave. Hub", shortName: "Dexter Ave.", kind: "church", x: 960, y: 390 },
    { id: "mt_zion", name: "Mt. Zion A.M.E.", shortName: "Mt. Zion", kind: "church", x: 1185, y: 265 },
    { id: "st_jude", name: "St. Jude Parish", shortName: "St. Jude", kind: "church", x: 465, y: 745 },
    { id: "oak_park", name: "Oak Park Chapel", shortName: "Oak Park", kind: "church", x: 1215, y: 705 },
    // 4 Workplace / Downtown Drop-Off Destinations
    { id: "downtown", name: "Court Square", shortName: "Court Sq.", kind: "workplace", x: 775, y: 435 },
    { id: "mill_district", name: "Riverfront Mills", shortName: "River Mills", kind: "workplace", x: 390, y: 330 },
    { id: "cloverdale", name: "Cloverdale Homes", shortName: "Cloverdale", kind: "workplace", x: 840, y: 735 },
    { id: "capitol_hill", name: "Capitol Heights", shortName: "Capitol Hts.", kind: "workplace", x: 1365, y: 475 },
    // 8 Neighborhood Street Junctions (creating main avenues + backroad detours)
    { id: "j_nw", name: "West River Rd", shortName: "", kind: "junction", x: 525, y: 385 },
    { id: "j_nc", name: "Monroe Ave", shortName: "", kind: "junction", x: 825, y: 255 },
    { id: "j_wc", name: "Day St. Alley", shortName: "", kind: "junction", x: 575, y: 530 },
    { id: "j_sw", name: "Southside Lane", shortName: "", kind: "junction", x: 655, y: 690 },
    { id: "j_ec", name: "Highland Ave", shortName: "", kind: "junction", x: 1135, y: 490 },
    { id: "j_se", name: "Carter Hill Rd", shortName: "", kind: "junction", x: 1030, y: 665 },
    { id: "j_ne", name: "Madison Backway", shortName: "", kind: "junction", x: 1295, y: 355 },
    { id: "j_far_w", name: "Mobile Rd Side", shortName: "", kind: "junction", x: 260, y: 435 }
  ];
  var NODE_BY_ID = Object.fromEntries(
    MAP_NODES.map((n) => [n.id, n])
  );
  function makeEdge(id, from, to, kind) {
    const a = NODE_BY_ID[from];
    const b = NODE_BY_ID[to];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    return { id, from, to, kind, length };
  }
  var ROAD_EDGES = [
    // Main Avenues (fast, direct, vulnerable to Patrol Checkpoints)
    makeEdge("e_holt_jwc", "holt", "j_wc", "main"),
    makeEdge("e_jwc_down", "j_wc", "downtown", "main"),
    makeEdge("e_first_down", "first_baptist", "downtown", "main"),
    makeEdge("e_down_dex", "downtown", "dexter", "main"),
    makeEdge("e_dex_cap", "dexter", "capitol_hill", "main"),
    makeEdge("e_down_clov", "downtown", "cloverdale", "main"),
    makeEdge("e_mill_jnw", "mill_district", "j_nw", "main"),
    makeEdge("e_jnw_down", "j_nw", "downtown", "main"),
    makeEdge("e_mtz_dex", "mt_zion", "dexter", "main"),
    makeEdge("e_stj_jsw", "st_jude", "j_sw", "main"),
    makeEdge("e_jsw_clov", "j_sw", "cloverdale", "main"),
    makeEdge("e_oak_jse", "oak_park", "j_se", "main"),
    makeEdge("e_jse_clov", "j_se", "cloverdale", "main"),
    makeEdge("e_jec_cap", "j_ec", "capitol_hill", "main"),
    // Neighborhood Backroads (safe detours around checkpoints)
    makeEdge("b_holt_farw", "holt", "j_far_w", "backroad"),
    makeEdge("b_farw_mill", "j_far_w", "mill_district", "backroad"),
    makeEdge("b_mill_first", "mill_district", "first_baptist", "backroad"),
    makeEdge("b_first_jnc", "first_baptist", "j_nc", "backroad"),
    makeEdge("b_jnc_mtz", "j_nc", "mt_zion", "backroad"),
    makeEdge("b_jnc_dex", "j_nc", "dexter", "backroad"),
    makeEdge("b_mtz_jne", "mt_zion", "j_ne", "backroad"),
    makeEdge("b_jne_cap", "j_ne", "capitol_hill", "backroad"),
    makeEdge("b_holt_stj", "holt", "st_jude", "backroad"),
    makeEdge("b_jwc_jsw", "j_wc", "j_sw", "backroad"),
    makeEdge("b_jwc_jnw", "j_wc", "j_nw", "backroad"),
    makeEdge("b_jnw_first", "j_nw", "first_baptist", "backroad"),
    makeEdge("b_dex_jec", "dexter", "j_ec", "backroad"),
    makeEdge("b_jec_jse", "j_ec", "j_se", "backroad"),
    makeEdge("b_jec_down", "j_ec", "downtown", "backroad"),
    makeEdge("b_oak_cap", "oak_park", "capitol_hill", "backroad"),
    makeEdge("b_jsw_down", "j_sw", "downtown", "backroad"),
    makeEdge("b_jse_dex", "j_se", "dexter", "backroad")
  ];
  var EDGE_BY_ID = Object.fromEntries(
    ROAD_EDGES.map((e) => [e.id, e])
  );
  function findEdgeBetween(a, b) {
    return ROAD_EDGES.find(
      (e) => e.from === a && e.to === b || e.from === b && e.to === a
    );
  }
  function computeRoutePath(startId, goalId, useBackroads, blockedEdgeIds) {
    const dist = {};
    const prev = {};
    const unvisited = new Set(MAP_NODES.map((n) => n.id));
    for (const n of MAP_NODES) {
      dist[n.id] = Infinity;
      prev[n.id] = null;
    }
    dist[startId] = 0;
    while (unvisited.size > 0) {
      let best = null;
      let bestD = Infinity;
      for (const id of unvisited) {
        if (dist[id] < bestD) {
          bestD = dist[id];
          best = id;
        }
      }
      if (!best || best === goalId) break;
      unvisited.delete(best);
      for (const edge of ROAD_EDGES) {
        const next = edge.from === best ? edge.to : edge.to === best ? edge.from : null;
        if (!next || !unvisited.has(next)) continue;
        let weight = edge.length;
        if (useBackroads) {
          if (blockedEdgeIds.has(edge.id)) {
            weight *= 14;
          } else if (edge.kind === "main") {
            weight *= 2.8;
          } else {
            weight *= 0.85;
          }
        } else {
          weight *= edge.kind === "main" ? 0.9 : 1.35;
        }
        const alt = dist[best] + weight;
        if (alt < dist[next]) {
          dist[next] = alt;
          prev[next] = best;
        }
      }
    }
    const path = [];
    let curr = goalId;
    while (curr) {
      path.unshift(curr);
      curr = prev[curr];
    }
    if (path[0] !== startId) return [startId, goalId];
    return path;
  }
  var HISTORICAL_MILESTONES = [
    {
      day: 32,
      id: "taxi_revoked",
      title: "City Revokes Minimum-Fare Taxi Permits!",
      description: "Officials ban 10\xA2 solidarity cabs. Rider demand surges at church hubs \u2014 pin more carpool routes!",
      duration: 24,
      demandMultiplier: 1.28,
      costMultiplier: 1,
      breakdownMultiplier: 1,
      isAlert: true
    },
    {
      day: 88,
      id: "patrol_crackdown",
      title: "Patrol Checkpoints on Main Avenues!",
      description: "Patrols are delaying volunteer cars on main streets. Click checkpoints to scramble routes onto backroads.",
      duration: 22,
      demandMultiplier: 1.1,
      costMultiplier: 1,
      breakdownMultiplier: 1.05,
      isAlert: true
    },
    {
      day: 155,
      id: "insurance_canceled",
      title: "Auto Insurance Policies Canceled!",
      description: "Local insurers drop volunteer drivers. Operating costs rise \u2014 host a Sunday Rally to fund the MIA pooled policy!",
      duration: 26,
      demandMultiplier: 1.12,
      costMultiplier: 1.45,
      breakdownMultiplier: 1,
      isAlert: true
    },
    {
      day: 230,
      id: "summer_wear",
      title: "Alabama Summer Heat & Heavy Tire Wear",
      description: "300+ volunteer vehicles are racking up miles. Run Midnight Supply Runs and keep the Mechanic Van ready!",
      duration: 24,
      demandMultiplier: 1.18,
      costMultiplier: 1.1,
      breakdownMultiplier: 1.4,
      isAlert: true
    },
    {
      day: 315,
      id: "final_stretch",
      title: "Supreme Court Review Ahead \u2014 Hold Above 90%!",
      description: "City bus revenues are collapsing. Keep every church hub moving through Day 381!",
      duration: 26,
      demandMultiplier: 1.25,
      costMultiplier: 1.15,
      breakdownMultiplier: 1.15,
      isAlert: false
    }
  ];
  var ROUTE_COLORS = [
    1914199,
    // deep navy
    12073773,
    // terracotta crimson
    3043158,
    // forest sage
    12154655,
    // warm ochre
    7028595,
    // plum ink
    2846340
    // river teal
  ];
  function formatBoycottDate(day) {
    const start = new Date(Date.UTC(1955, 11, 5));
    start.setUTCDate(start.getUTCDate() + Math.max(0, Math.floor(day) - 1));
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    return `${months[start.getUTCMonth()]} ${start.getUTCDate()}, ${start.getUTCFullYear()}`;
  }

  // src/sim.ts
  var WAGON_SPRITES = [
    "wagon_base",
    "wagon_ochre",
    "wagon_burgundy"
  ];
  var BoycottSim = class extends eventemitter3_default {
    screen = "title";
    day = 1;
    maxDays = 381;
    dayAccum = 0;
    secondsPerDay = 0.65;
    coverage = 96;
    momentum = 100;
    fuel = 88;
    tires = 88;
    cash = 120;
    score = 0;
    totalRidersServed = 0;
    coverageSamples = 0;
    coverageSum = 0;
    paused = false;
    speedMultiplier = 1;
    maxFleet = 10;
    rallyCooldown = 0;
    supplyCooldown = 0;
    churches = /* @__PURE__ */ new Map();
    routes = [];
    wagons = [];
    checkpoints = [];
    walkers = [];
    mechanic;
    activeEvent = null;
    triggeredMilestones = /* @__PURE__ */ new Set();
    nextId = 1;
    checkpointSpawnTimer = 14;
    breakdownCheckTimer = 10;
    lastMilestoneDay = 0;
    uiEmitAccum = 0;
    // Deterministic PRNG (Mulberry32) so sim(seconds) is repeatable
    rngState = 19551205;
    constructor() {
      super();
      this.mechanic = {
        active: false,
        targetWagonId: null,
        x: GARAGE_POS.x,
        y: GARAGE_POS.y,
        angle: 0,
        homeX: GARAGE_POS.x,
        homeY: GARAGE_POS.y,
        returning: false,
        repairProgress: 0
      };
      this.resetWorld("title");
    }
    rand() {
      let t = this.rngState += 1831565813;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    resetWorld(initialScreen = "playing") {
      this.rngState = 19551205;
      this.screen = initialScreen;
      this.day = 1;
      this.dayAccum = 0;
      this.coverage = 96;
      this.momentum = 100;
      this.fuel = 88;
      this.tires = 88;
      this.cash = 120;
      this.score = 0;
      this.totalRidersServed = 0;
      this.coverageSamples = 0;
      this.coverageSum = 0;
      this.paused = false;
      this.speedMultiplier = 1;
      this.rallyCooldown = 0;
      this.supplyCooldown = 0;
      this.activeEvent = null;
      this.triggeredMilestones.clear();
      this.nextId = 1;
      this.checkpointSpawnTimer = 13;
      this.breakdownCheckTimer = 11;
      this.lastMilestoneDay = 1;
      this.churches.clear();
      for (const node of MAP_NODES) {
        if (node.kind === "church") {
          this.churches.set(node.id, {
            nodeId: node.id,
            waitingRiders: 3 + Math.floor(this.rand() * 3),
            maxQueue: 22,
            demandRate: 0.24 + this.rand() * 0.08,
            pulseTimer: this.rand() * 6
          });
        }
      }
      this.routes = [];
      this.wagons = [];
      this.checkpoints = [];
      this.walkers = [];
      this.mechanic = {
        active: false,
        targetWagonId: null,
        x: GARAGE_POS.x,
        y: GARAGE_POS.y,
        angle: 0,
        homeX: GARAGE_POS.x,
        homeY: GARAGE_POS.y,
        returning: false,
        repairProgress: 0
      };
      this.createRouteInternal("holt", "downtown", true);
      this.createRouteInternal("dexter", "capitol_hill", true);
      this.createRouteInternal("first_baptist", "mill_district", true);
      this.createRouteInternal("st_jude", "cloverdale", true);
      this.emitSnapshot();
    }
    start() {
      if (this.screen !== "playing") {
        this.resetWorld("playing");
        this.emit("sfx", "day_chime");
        this.emit(
          "banner",
          "Day 1 \u2014 Montgomery Bus Boycott Begins!",
          "Pin routes from glowing Church Hubs to Workplaces. Keep daily rider coverage at 90% or higher!",
          false
        );
      }
    }
    restart() {
      this.resetWorld("playing");
      this.emit("sfx", "day_chime");
      this.emit(
        "banner",
        "New Dispatch Board Ready",
        "Coordinate volunteer station wagons across Montgomery for 381 consecutive days!",
        false
      );
    }
    togglePause() {
      if (this.screen !== "playing") return false;
      this.paused = !this.paused;
      this.emit("sfx", "pin_click");
      this.emitSnapshot();
      return this.paused;
    }
    setPaused(p) {
      this.paused = p;
      this.emitSnapshot();
    }
    toggleSpeed() {
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("sfx", "pin_click", this.speedMultiplier === 2 ? 1.15 : 0.95);
      this.emitSnapshot();
      return this.speedMultiplier;
    }
    getBlockedEdges() {
      return new Set(this.checkpoints.map((c) => c.edgeId));
    }
    createRouteInternal(churchId, workplaceId, freeStarter = false) {
      const existing = this.routes.find(
        (r) => r.churchId === churchId && r.workplaceId === workplaceId
      );
      if (existing) {
        if (this.wagons.length < this.maxFleet) {
          const cost = freeStarter ? 0 : Math.round(35 * this.getCostMultiplier());
          if (this.cash >= cost) {
            this.cash -= cost;
            this.spawnWagonOnRoute(existing);
            this.emit("sfx", "dispatch");
            const cNode = NODE_BY_ID[churchId];
            this.emitCallout(cNode.x, cNode.y - 34, "+1 WAGON ADDED", "#2e6f56");
            this.emitSnapshot();
            return existing;
          }
        }
        this.toggleRouteBackroads(existing.id);
        return existing;
      }
      const color = ROUTE_COLORS[this.routes.length % ROUTE_COLORS.length];
      const pathNodes = computeRoutePath(churchId, workplaceId, false, this.getBlockedEdges());
      const route = {
        id: `route_${this.nextId++}`,
        churchId,
        workplaceId,
        useBackroads: false,
        color,
        pathNodes,
        wagonIds: []
      };
      this.routes.push(route);
      if (freeStarter || this.wagons.length < this.maxFleet) {
        const cost = freeStarter ? 0 : Math.round(30 * this.getCostMultiplier());
        if (freeStarter || this.cash >= cost) {
          if (!freeStarter) this.cash -= cost;
          this.spawnWagonOnRoute(route);
        } else {
          const donor = this.routes.find((r) => r.id !== route.id && r.wagonIds.length > 1);
          if (donor) {
            const movedId = donor.wagonIds.pop();
            const w = this.wagons.find((wg) => wg.id === movedId);
            if (w) {
              w.routeId = route.id;
              w.segmentIndex = 0;
              w.segmentT = 0;
              w.status = "to_workplace";
              route.wagonIds.push(w.id);
            }
          } else {
            if (this.routes.length <= 6) {
              this.spawnWagonOnRoute(route);
            }
          }
        }
      } else {
        const donor = this.routes.find((r) => r.id !== route.id && r.wagonIds.length > 1);
        if (donor) {
          const movedId = donor.wagonIds.pop();
          const w = this.wagons.find((wg) => wg.id === movedId);
          if (w) {
            w.routeId = route.id;
            w.segmentIndex = 0;
            w.segmentT = 0;
            w.status = "to_workplace";
            route.wagonIds.push(w.id);
          }
        }
      }
      if (!freeStarter) {
        this.emit("sfx", "dispatch");
        const cNode = NODE_BY_ID[churchId];
        const wNode = NODE_BY_ID[workplaceId];
        this.emitCallout(
          (cNode.x + wNode.x) * 0.5,
          (cNode.y + wNode.y) * 0.5 - 20,
          "ROUTE PINNED!",
          "#1d3557"
        );
        this.emitSnapshot();
      }
      return route;
    }
    pinRoute(churchId, workplaceId) {
      if (this.screen !== "playing") return false;
      const cNode = NODE_BY_ID[churchId];
      const wNode = NODE_BY_ID[workplaceId];
      if (!cNode || !wNode || cNode.kind !== "church" || wNode.kind !== "workplace") {
        return false;
      }
      this.createRouteInternal(churchId, workplaceId, false);
      return true;
    }
    spawnWagonOnRoute(route) {
      const startNode = NODE_BY_ID[route.churchId];
      const nextNode = NODE_BY_ID[route.pathNodes[1] ?? route.workplaceId];
      const spriteKey = WAGON_SPRITES[this.wagons.length % WAGON_SPRITES.length];
      const w = {
        id: `wagon_${this.nextId++}`,
        routeId: route.id,
        spriteKey,
        status: "to_workplace",
        passengers: 5,
        capacity: 7,
        segmentIndex: 0,
        segmentT: route.wagonIds.length * 0.35 % 0.7,
        x: startNode.x,
        y: startNode.y,
        angle: Math.atan2(nextNode.y - startNode.y, nextNode.x - startNode.x),
        delayTimer: 0,
        breakdownTimer: 0,
        ridersWalked: false
      };
      this.wagons.push(w);
      route.wagonIds.push(w.id);
      return w;
    }
    recruitWagon() {
      if (this.screen !== "playing") return false;
      const cost = Math.round(40 * this.getCostMultiplier());
      if (this.wagons.length >= this.maxFleet || this.cash < cost) {
        this.emit("sfx", "alert", 0.85);
        return false;
      }
      let busiestChurch = null;
      for (const c of this.churches.values()) {
        if (!busiestChurch || c.waitingRiders > busiestChurch.waitingRiders) {
          busiestChurch = c;
        }
      }
      let targetRoute = this.routes.find((r) => r.churchId === busiestChurch?.nodeId);
      if (!targetRoute && busiestChurch) {
        const workplaces = MAP_NODES.filter((n) => n.kind === "workplace");
        const cNode2 = NODE_BY_ID[busiestChurch.nodeId];
        workplaces.sort(
          (a, b) => Math.hypot(a.x - cNode2.x, a.y - cNode2.y) - Math.hypot(b.x - cNode2.x, b.y - cNode2.y)
        );
        this.cash -= cost;
        targetRoute = this.createRouteInternal(busiestChurch.nodeId, workplaces[0].id, true) ?? void 0;
        if (targetRoute) {
          this.emit("sfx", "dispatch");
          this.emitCallout(cNode2.x, cNode2.y - 36, "NEW VOLUNTEER WAGON!", "#2e6f56");
          this.emitSnapshot();
          return true;
        }
        return false;
      }
      if (!targetRoute) targetRoute = this.routes[0];
      if (!targetRoute) return false;
      this.cash -= cost;
      this.spawnWagonOnRoute(targetRoute);
      this.emit("sfx", "dispatch");
      const cNode = NODE_BY_ID[targetRoute.churchId];
      this.emitCallout(cNode.x, cNode.y - 36, "+1 VOLUNTEER WAGON", "#2e6f56");
      this.emitSnapshot();
      return true;
    }
    toggleRouteBackroads(routeId) {
      const route = this.routes.find((r) => r.id === routeId);
      if (!route) return false;
      route.useBackroads = !route.useBackroads;
      route.pathNodes = computeRoutePath(
        route.churchId,
        route.workplaceId,
        route.useBackroads,
        this.getBlockedEdges()
      );
      for (const wid of route.wagonIds) {
        const w = this.wagons.find((wg) => wg.id === wid);
        if (w) {
          w.segmentIndex = Math.min(w.segmentIndex, Math.max(0, route.pathNodes.length - 2));
          w.segmentT = 0;
          if (w.status === "delayed") {
            w.status = "to_workplace";
            w.delayTimer = 0;
          }
        }
      }
      this.emit("sfx", "pin_click", route.useBackroads ? 1.15 : 0.92);
      const midIdx = Math.floor(route.pathNodes.length / 2);
      const midNode = NODE_BY_ID[route.pathNodes[midIdx]];
      this.emitCallout(
        midNode.x,
        midNode.y - 24,
        route.useBackroads ? "BACKROADS DETOUR!" : "MAIN AVENUE",
        route.useBackroads ? "#2e6f56" : "#1d3557"
      );
      this.emitSnapshot();
      return true;
    }
    scrambleAroundCheckpoint(checkpointId) {
      const cp = this.checkpoints.find((c) => c.id === checkpointId);
      if (!cp) return false;
      const blocked = this.getBlockedEdges();
      let rerouted = 0;
      for (const route of this.routes) {
        if (this.routeUsesEdge(route, cp.edgeId)) {
          route.useBackroads = true;
          route.pathNodes = computeRoutePath(route.churchId, route.workplaceId, true, blocked);
          for (const wid of route.wagonIds) {
            const w = this.wagons.find((wg) => wg.id === wid);
            if (w) {
              w.segmentIndex = 0;
              w.segmentT = 0;
              if (w.status === "delayed") {
                w.status = "to_workplace";
                w.delayTimer = 0;
              }
            }
          }
          rerouted++;
        }
      }
      cp.timeLeft = Math.min(cp.timeLeft, 3.5);
      this.emit("sfx", "pin_click", 1.2);
      this.emitCallout(
        cp.x,
        cp.y - 28,
        rerouted > 0 ? `SCRAMBLED ${rerouted} ROUTE${rerouted > 1 ? "S" : ""}!` : "BACKROADS MARKED!",
        "#2e6f56"
      );
      this.emitSnapshot();
      return true;
    }
    routeUsesEdge(route, edgeId) {
      for (let i = 0; i < route.pathNodes.length - 1; i++) {
        const e = findEdgeBetween(route.pathNodes[i], route.pathNodes[i + 1]);
        if (e && e.id === edgeId) return true;
      }
      return false;
    }
    deployMechanic(targetWagonId) {
      if (this.screen !== "playing") return false;
      if (this.mechanic.active && !this.mechanic.returning) return false;
      const broken = targetWagonId ? this.wagons.find((w) => w.id === targetWagonId && w.status === "broken") : this.wagons.find((w) => w.status === "broken");
      if (!broken) {
        this.emitCallout(GARAGE_POS.x, GARAGE_POS.y - 26, "NO BREAKDOWNS", "#5a4a3a");
        return false;
      }
      const cost = Math.round(20 * this.getCostMultiplier());
      if (this.cash < cost) {
        this.walkRidersFromWagon(broken.id);
        return false;
      }
      this.cash -= cost;
      this.mechanic.active = true;
      this.mechanic.returning = false;
      this.mechanic.targetWagonId = broken.id;
      this.mechanic.repairProgress = 0;
      this.emit("sfx", "dispatch", 1.1);
      this.emitCallout(this.mechanic.x, this.mechanic.y - 26, "MECHANIC VAN EN ROUTE!", "#b83b2d");
      this.emitSnapshot();
      return true;
    }
    walkRidersFromWagon(wagonId) {
      const w = this.wagons.find((wg) => wg.id === wagonId && wg.status === "broken");
      if (!w || w.ridersWalked) return false;
      let nearestId = "holt";
      let bestD = Infinity;
      for (const node of MAP_NODES) {
        if (node.kind !== "church") continue;
        const d = Math.hypot(node.x - w.x, node.y - w.y);
        if (d < bestD) {
          bestD = d;
          nearestId = node.id;
        }
      }
      const target = NODE_BY_ID[nearestId];
      w.ridersWalked = true;
      const count = Math.max(2, w.passengers);
      w.passengers = 0;
      this.walkers.push({
        id: `walk_${this.nextId++}`,
        x: w.x,
        y: w.y,
        targetNodeId: nearestId,
        targetX: target.x,
        targetY: target.y,
        count
      });
      this.emit("sfx", "pin_click", 1.05);
      this.emitCallout(w.x, w.y - 24, `RIDERS WALKING TO ${target.shortName.toUpperCase()}`, "#d9822b");
      return true;
    }
    triggerSundayRally() {
      if (this.screen !== "playing" || this.rallyCooldown > 0) return false;
      const raised = 75 + Math.floor(this.rand() * 20);
      this.cash += raised;
      this.momentum = Math.min(100, this.momentum + 14);
      this.coverage = Math.min(100, this.coverage + 2.5);
      this.rallyCooldown = 22;
      this.emit("sfx", "rally");
      this.emit("rallyRipple");
      this.emit(
        "banner",
        "Sunday Church Rally!",
        `Local parishioners contributed $${raised} in emergency carpool funds & boosted community morale!`,
        false
      );
      this.emitSnapshot();
      return true;
    }
    triggerMidnightSupply() {
      if (this.screen !== "playing" || this.supplyCooldown > 0) return false;
      const cost = Math.round(25 * this.getCostMultiplier());
      if (this.cash < cost) {
        this.emit("sfx", "alert", 0.85);
        this.emitCallout(GARAGE_POS.x, GARAGE_POS.y - 26, `NEED $${cost} CASH`, "#b83b2d");
        return false;
      }
      this.cash -= cost;
      this.fuel = Math.min(100, this.fuel + 46);
      this.tires = Math.min(100, this.tires + 46);
      this.supplyCooldown = 16;
      this.emit("sfx", "supply");
      this.emit("supplyRipple");
      this.emit(
        "banner",
        "Midnight Church Supply Run Complete!",
        "Fuel barrels and spare tires distributed across Montgomery dispatch stations.",
        false
      );
      this.emitSnapshot();
      return true;
    }
    getDemandMultiplier() {
      const progressScale = 1 + this.day / this.maxDays * 0.45;
      return progressScale * (this.activeEvent?.demandMultiplier ?? 1);
    }
    getCostMultiplier() {
      return this.activeEvent?.costMultiplier ?? 1;
    }
    getBreakdownMultiplier() {
      const tirePenalty = this.tires < 30 ? 2.1 : this.tires < 55 ? 1.35 : 1;
      return tirePenalty * (this.activeEvent?.breakdownMultiplier ?? 1);
    }
    step(rawDt) {
      const clamped = Math.min(0.1, Math.max(0, rawDt));
      if (this.screen === "title") {
        this.stepWagonsVisualOnly(clamped * 0.75);
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      const dt = clamped * this.speedMultiplier;
      this.dayAccum += dt;
      while (this.dayAccum >= this.secondsPerDay && this.day < this.maxDays) {
        this.dayAccum -= this.secondsPerDay;
        this.day += 1;
        this.onDayAdvanced();
        if (this.day >= this.maxDays) {
          this.screen = "victory";
          this.emit("sfx", "victory");
          this.emitSnapshot();
          return;
        }
      }
      if (this.rallyCooldown > 0) this.rallyCooldown = Math.max(0, this.rallyCooldown - dt);
      if (this.supplyCooldown > 0) this.supplyCooldown = Math.max(0, this.supplyCooldown - dt);
      if (this.activeEvent) {
        this.activeEvent.timeLeft -= dt;
        if (this.activeEvent.timeLeft <= 0) {
          this.activeEvent = null;
        }
      }
      const demandMult = this.getDemandMultiplier();
      let totalWaiting = 0;
      let totalMax = 0;
      for (const church of this.churches.values()) {
        church.pulseTimer += dt;
        const servedByRoutes = this.routes.filter((r) => r.churchId === church.nodeId).length;
        const rate = church.demandRate * demandMult * (servedByRoutes === 0 ? 0.65 : 1);
        church.waitingRiders = Math.min(church.maxQueue, church.waitingRiders + rate * dt);
        totalWaiting += church.waitingRiders;
        totalMax += church.maxQueue;
      }
      this.checkpointSpawnTimer -= dt;
      if (this.checkpointSpawnTimer <= 0 && this.checkpoints.length < 2) {
        this.spawnCheckpoint();
        this.checkpointSpawnTimer = Math.max(11, 20 - this.day / this.maxDays * 7);
      }
      for (let i = this.checkpoints.length - 1; i >= 0; i--) {
        this.checkpoints[i].timeLeft -= dt;
        if (this.checkpoints[i].timeLeft <= 0) {
          this.checkpoints.splice(i, 1);
        }
      }
      this.breakdownCheckTimer -= dt;
      if (this.breakdownCheckTimer <= 0) {
        this.breakdownCheckTimer = Math.max(7, 15 / this.getBreakdownMultiplier());
        const candidates = this.wagons.filter((w) => w.status === "to_workplace" || w.status === "to_church");
        const brokenCount = this.wagons.filter((w) => w.status === "broken").length;
        if (candidates.length > 1 && brokenCount < 2 && this.rand() < 0.55) {
          const picked = candidates[Math.floor(this.rand() * candidates.length)];
          picked.status = "broken";
          picked.breakdownTimer = 0;
          picked.ridersWalked = false;
          this.emit("sfx", "alert");
          this.emitCallout(picked.x, picked.y - 26, "BREAKDOWN! SEND MECHANIC", "#b83b2d");
        }
      }
      this.stepWagons(dt);
      this.stepMechanic(dt);
      this.stepWalkers(dt);
      const queueRatio = totalWaiting / Math.max(1, totalMax);
      const brokenPenalty = this.wagons.filter((w) => w.status === "broken").length * 3.5;
      const fuelPenalty = this.fuel < 15 ? 7 : 0;
      const targetCoverage = Math.max(
        45,
        Math.min(100, 102 - queueRatio * 42 - brokenPenalty - fuelPenalty)
      );
      this.coverage += (targetCoverage - this.coverage) * Math.min(1, dt * 0.9);
      this.coverageSamples++;
      this.coverageSum += this.coverage;
      if (this.coverage >= 90) {
        this.momentum = Math.min(100, this.momentum + dt * 1.4);
      } else {
        const shortfall = 90 - this.coverage;
        this.momentum = Math.max(0, this.momentum - (1.2 + shortfall * 0.28) * dt);
        if (this.momentum <= 0) {
          this.screen = "gameover";
          this.emit("sfx", "alert", 0.75);
          this.emitSnapshot();
          return;
        }
      }
      this.uiEmitAccum += clamped;
      if (this.uiEmitAccum >= 0.08) {
        this.uiEmitAccum = 0;
        this.emitSnapshot();
      }
    }
    onDayAdvanced() {
      if (this.day % 5 === 0) {
        this.cash += 8;
      }
      if (this.day - this.lastMilestoneDay >= 50) {
        this.lastMilestoneDay = this.day;
        this.emit("sfx", "day_chime");
      }
      for (const m of HISTORICAL_MILESTONES) {
        if (this.day >= m.day && !this.triggeredMilestones.has(m.id)) {
          this.triggeredMilestones.add(m.id);
          this.activeEvent = {
            id: m.id,
            title: m.title,
            description: m.description,
            timeLeft: m.duration,
            demandMultiplier: m.demandMultiplier,
            costMultiplier: m.costMultiplier,
            breakdownMultiplier: m.breakdownMultiplier
          };
          this.emit("sfx", m.isAlert ? "alert" : "day_chime");
          this.emit("banner", m.title, m.description, m.isAlert);
        }
      }
    }
    spawnCheckpoint() {
      const usedMainEdges = /* @__PURE__ */ new Set();
      for (const r of this.routes) {
        for (let i = 0; i < r.pathNodes.length - 1; i++) {
          const e = findEdgeBetween(r.pathNodes[i], r.pathNodes[i + 1]);
          if (e && e.kind === "main") usedMainEdges.add(e.id);
        }
      }
      const pool = usedMainEdges.size > 0 ? Array.from(usedMainEdges) : ROAD_EDGES.filter((e) => e.kind === "main").map((e) => e.id);
      const existingEdges = new Set(this.checkpoints.map((c) => c.edgeId));
      const available = pool.filter((id) => !existingEdges.has(id));
      if (available.length === 0) return;
      const edgeId = available[Math.floor(this.rand() * available.length)];
      const edge = EDGE_BY_ID[edgeId];
      const a = NODE_BY_ID[edge.from];
      const b = NODE_BY_ID[edge.to];
      const cp = {
        id: `cp_${this.nextId++}`,
        edgeId,
        x: (a.x + b.x) * 0.5,
        y: (a.y + b.y) * 0.5,
        timeLeft: 26,
        finesIssued: 0
      };
      this.checkpoints.push(cp);
      this.emit("sfx", "alert", 1.05);
      this.emitCallout(cp.x, cp.y - 28, "PATROL CHECKPOINT! CLICK TO REROUTE", "#b83b2d");
    }
    stepWagonsVisualOnly(dt) {
      for (const w of this.wagons) {
        const route = this.routes.find((r) => r.id === w.routeId);
        if (!route || route.pathNodes.length < 2) continue;
        this.advanceWagonAlongPath(w, route, dt, 105, false);
      }
    }
    stepWagons(dt) {
      const fuelFactor = this.fuel <= 2 ? 0.45 : this.fuel < 20 ? 0.72 : 1;
      const baseSpeed = 132 * fuelFactor;
      for (const w of this.wagons) {
        const route = this.routes.find((r) => r.id === w.routeId);
        if (!route || route.pathNodes.length < 2) continue;
        if (w.status === "broken") {
          w.breakdownTimer += dt;
          if (w.breakdownTimer > 8 && !w.ridersWalked) {
            this.walkRidersFromWagon(w.id);
          }
          continue;
        }
        if (w.status === "delayed") {
          w.delayTimer -= dt;
          if (w.delayTimer <= 0) {
            w.status = "to_workplace";
          }
          continue;
        }
        this.fuel = Math.max(0, this.fuel - 0.14 * dt);
        this.tires = Math.max(0, this.tires - 0.11 * dt);
        const speed = route.useBackroads ? baseSpeed * 0.88 : baseSpeed;
        this.advanceWagonAlongPath(w, route, dt, speed, true);
      }
    }
    advanceWagonAlongPath(w, route, dt, speed, gameplay) {
      const forward = w.status === "to_workplace";
      const nodes = forward ? route.pathNodes : [...route.pathNodes].reverse();
      const maxSeg = nodes.length - 2;
      if (w.segmentIndex > maxSeg) w.segmentIndex = maxSeg;
      const fromNode = NODE_BY_ID[nodes[w.segmentIndex]];
      const toNode = NODE_BY_ID[nodes[w.segmentIndex + 1]];
      const segLen = Math.max(1, Math.hypot(toNode.x - fromNode.x, toNode.y - fromNode.y));
      const prevT = w.segmentT;
      w.segmentT += speed * dt / segLen;
      if (gameplay && prevT < 0.5 && w.segmentT >= 0.5) {
        const edge = findEdgeBetween(fromNode.id, toNode.id);
        if (edge) {
          const cp = this.checkpoints.find((c) => c.edgeId === edge.id);
          if (cp) {
            w.status = "delayed";
            w.delayTimer = 3.2;
            cp.finesIssued++;
            const fine = 8;
            this.cash = Math.max(0, this.cash - fine);
            this.emit("sfx", "alert", 0.95);
            this.emitCallout(cp.x, cp.y - 24, `DELAYED! -$${fine} FINE`, "#b83b2d");
          }
        }
      }
      if (w.segmentT >= 1) {
        w.segmentT -= 1;
        w.segmentIndex += 1;
        if (w.segmentIndex >= nodes.length - 1) {
          w.segmentIndex = 0;
          w.segmentT = 0;
          if (forward) {
            if (gameplay && w.passengers > 0) {
              const delivered = w.passengers;
              this.totalRidersServed += delivered * 18;
              this.score += delivered * 10;
              this.cash += 3;
              this.coverage = Math.min(100, this.coverage + 0.65);
              this.emit("sfx", "dropoff");
              this.emitCallout(toNode.x, toNode.y - 34, `+${delivered * 18} RIDERS`, "#2e6f56");
            }
            w.passengers = 0;
            w.status = "to_church";
          } else {
            const church = this.churches.get(route.churchId);
            if (church && gameplay) {
              const take = Math.min(w.capacity, Math.ceil(church.waitingRiders));
              church.waitingRiders = Math.max(0, church.waitingRiders - take);
              w.passengers = Math.max(2, take);
            } else {
              w.passengers = 5;
            }
            w.status = "to_workplace";
          }
        }
      }
      const curNodes = w.status === "to_workplace" ? route.pathNodes : [...route.pathNodes].reverse();
      const sIdx = Math.min(w.segmentIndex, curNodes.length - 2);
      const a = NODE_BY_ID[curNodes[sIdx]];
      const b = NODE_BY_ID[curNodes[sIdx + 1]];
      w.x = a.x + (b.x - a.x) * w.segmentT;
      w.y = a.y + (b.y - a.y) * w.segmentT;
      w.angle = Math.atan2(b.y - a.y, b.x - a.x);
    }
    stepMechanic(dt) {
      const m = this.mechanic;
      if (!m.active) return;
      const speed = 240;
      if (!m.returning && m.targetWagonId) {
        const target = this.wagons.find((w) => w.id === m.targetWagonId);
        if (!target || target.status !== "broken") {
          m.returning = true;
          m.targetWagonId = null;
          return;
        }
        const dx = target.x - m.x;
        const dy = target.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 14) {
          m.angle = Math.atan2(dy, dx);
          m.x += dx / dist * speed * dt;
          m.y += dy / dist * speed * dt;
        } else {
          m.repairProgress += dt;
          if (m.repairProgress >= 1.1) {
            target.status = "to_workplace";
            target.breakdownTimer = 0;
            target.ridersWalked = false;
            this.tires = Math.min(100, this.tires + 6);
            this.emit("sfx", "repair");
            this.emitCallout(target.x, target.y - 28, "REPAIRED ON SITE!", "#2e6f56");
            m.returning = true;
            m.targetWagonId = null;
            this.emitSnapshot();
          }
        }
      } else {
        const dx = m.homeX - m.x;
        const dy = m.homeY - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 10) {
          m.angle = Math.atan2(dy, dx);
          m.x += dx / dist * speed * dt;
          m.y += dy / dist * speed * dt;
        } else {
          m.x = m.homeX;
          m.y = m.homeY;
          m.active = false;
          m.returning = false;
        }
      }
    }
    stepWalkers(dt) {
      const walkSpeed = 58;
      for (let i = this.walkers.length - 1; i >= 0; i--) {
        const g = this.walkers[i];
        const dx = g.targetX - g.x;
        const dy = g.targetY - g.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 16) {
          const church = this.churches.get(g.targetNodeId);
          if (church) {
            church.waitingRiders = Math.min(church.maxQueue, church.waitingRiders + g.count * 0.5);
          }
          this.coverage = Math.min(100, this.coverage + 0.8);
          this.walkers.splice(i, 1);
        } else {
          g.x += dx / dist * walkSpeed * dt;
          g.y += dy / dist * walkSpeed * dt;
        }
      }
    }
    emitCallout(x, y, text, color) {
      this.emit("callout", { id: this.nextId++, x, y, text, color });
    }
    getSnapshot() {
      const avgCoverage = this.coverageSamples > 0 ? Math.round(this.coverageSum / this.coverageSamples) : Math.round(this.coverage);
      return {
        screen: this.screen,
        day: this.day,
        maxDays: this.maxDays,
        dateLabel: formatBoycottDate(this.day),
        coverage: Math.round(this.coverage),
        momentum: Math.round(this.momentum),
        fuel: Math.round(this.fuel),
        tires: Math.round(this.tires),
        cash: Math.round(this.cash),
        score: Math.round(this.score),
        totalRidersServed: Math.round(this.totalRidersServed),
        avgCoverage,
        fleetCount: this.wagons.length,
        maxFleet: this.maxFleet,
        paused: this.paused,
        speedMultiplier: this.speedMultiplier,
        rallyCooldown: Math.ceil(this.rallyCooldown),
        supplyCooldown: Math.ceil(this.supplyCooldown),
        mechanicBusy: this.mechanic.active && !this.mechanic.returning,
        brokenCount: this.wagons.filter((w) => w.status === "broken").length,
        checkpointCount: this.checkpoints.length,
        activeEvent: this.activeEvent ? { ...this.activeEvent } : null
      };
    }
    emitSnapshot() {
      this.emit("snapshot", this.getSnapshot());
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

  // src/audio.ts
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "montgomery_carpool_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/boycott_theme.mp3",
        pin_click: "assets/audio/pin_click.wav",
        dispatch: "assets/audio/dispatch.wav",
        dropoff: "assets/audio/dropoff.wav",
        day_chime: "assets/audio/day_chime.wav",
        alert: "assets/audio/alert.wav",
        repair: "assets/audio/repair.wav",
        rally: "assets/audio/rally.wav",
        supply: "assets/audio/supply.wav",
        victory: "assets/audio/victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(name, rate = 1) {
      if (this.audio.isMuted()) return;
      this.audio.playSfx(name, { rate, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/ui.ts
  var HudController = class {
    sim;
    audio;
    bannerTimeout = null;
    keyHandler;
    // Cached DOM references
    elDay = document.getElementById("hud-day");
    elDate = document.getElementById("hud-date");
    elCoverage = document.getElementById("hud-coverage");
    elCoverageFill = document.getElementById("hud-coverage-fill");
    elMomentumFill = document.getElementById("hud-momentum-fill");
    elMomentumVal = document.getElementById("hud-momentum-val");
    elFuel = document.getElementById("hud-fuel");
    elTires = document.getElementById("hud-tires");
    elCash = document.getElementById("hud-cash");
    elWagons = document.getElementById("hud-wagons");
    btnSpeed = document.getElementById("btn-speed");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    btnMechanic = document.getElementById("btn-mechanic");
    metaMechanic = document.getElementById("meta-mechanic");
    btnRally = document.getElementById("btn-rally");
    metaRally = document.getElementById("meta-rally");
    btnSupply = document.getElementById("btn-supply");
    metaSupply = document.getElementById("meta-supply");
    btnAddWagon = document.getElementById("btn-add-wagon");
    metaWagon = document.getElementById("meta-wagon");
    elBanner = document.getElementById("event-banner");
    elBannerTitle = document.getElementById("event-title");
    elBannerDesc = document.getElementById("event-desc");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    endOverlay = document.getElementById("end-overlay");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endSummary = document.getElementById("end-summary");
    endDays = document.getElementById("end-days");
    endRiders = document.getElementById("end-riders");
    endCoverage = document.getElementById("end-coverage");
    btnRestart = document.getElementById("btn-restart");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindButtons();
      this.keyHandler = (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.key === "1") this.sim.deployMechanic();
        else if (e.key === "2") this.sim.triggerSundayRally();
        else if (e.key === "3") this.sim.triggerMidnightSupply();
        else if (e.key === "4") this.sim.recruitWagon();
        else if (e.key === " ") {
          e.preventDefault();
          this.sim.togglePause();
        } else if (e.key.toLowerCase() === "m") {
          const muted = this.audio.toggleMute();
          this.updateMuteIcon(muted);
        }
      };
      window.addEventListener("keydown", this.keyHandler);
      this.sim.on("snapshot", (snap) => this.render(snap));
      this.sim.on("banner", (title, desc, isAlert) => this.showBanner(title, desc, isAlert));
      this.updateMuteIcon(this.audio.isMuted());
      this.render(this.sim.getSnapshot());
    }
    bindButtons() {
      const startAction = () => {
        this.audio.unlockAndStartBgm();
        this.sim.start();
      };
      this.btnStart.addEventListener("click", startAction);
      this.titleOverlay.addEventListener("click", (e) => {
        if (e.target === this.titleOverlay) startAction();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.restart();
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.toggleSpeed();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.togglePause();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.updateMuteIcon(muted);
      });
      this.btnMechanic.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.deployMechanic();
      });
      this.btnRally.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.triggerSundayRally();
      });
      this.btnSupply.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.triggerMidnightSupply();
      });
      this.btnAddWagon.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.recruitWagon();
      });
    }
    updateMuteIcon(muted) {
      this.btnMute.textContent = muted ? "MUTE" : "SFX";
      this.btnMute.classList.toggle("active", muted);
    }
    showBanner(title, desc, isAlert) {
      this.elBannerTitle.textContent = title;
      this.elBannerDesc.textContent = desc;
      this.elBanner.classList.toggle("alert", isAlert);
      this.elBanner.classList.add("visible");
      if (this.bannerTimeout !== null) {
        window.clearTimeout(this.bannerTimeout);
      }
      this.bannerTimeout = window.setTimeout(() => {
        this.elBanner.classList.remove("visible");
        this.bannerTimeout = null;
      }, 5200);
    }
    render(s) {
      const paddedDay = String(s.day).padStart(3, "0");
      this.elDay.textContent = `DAY ${paddedDay} / ${s.maxDays}`;
      this.elDate.textContent = s.dateLabel;
      this.elCoverage.textContent = `${s.coverage}%`;
      const belowTarget = s.coverage < 90;
      this.elCoverage.classList.toggle("danger", belowTarget);
      this.elCoverageFill.style.width = `${Math.max(0, Math.min(100, s.coverage))}%`;
      this.elCoverageFill.classList.toggle("warn", belowTarget);
      this.elMomentumFill.style.width = `${Math.max(0, Math.min(100, s.momentum))}%`;
      this.elMomentumVal.textContent = `${s.momentum}%`;
      this.elFuel.textContent = String(s.fuel);
      this.elFuel.classList.toggle("low", s.fuel < 25);
      this.elTires.textContent = String(s.tires);
      this.elTires.classList.toggle("low", s.tires < 25);
      this.elCash.textContent = `$${s.cash}`;
      this.elCash.classList.toggle("low", s.cash < 25);
      this.elWagons.textContent = `${s.fleetCount}/${s.maxFleet}`;
      this.btnSpeed.textContent = `${s.speedMultiplier}\xD7`;
      this.btnSpeed.classList.toggle("active", s.speedMultiplier > 1);
      this.btnPause.textContent = s.paused ? "\u25B6" : "II";
      this.btnPause.classList.toggle("active", s.paused);
      const costMult = s.activeEvent?.costMultiplier ?? 1;
      const mechCost = Math.round(20 * costMult);
      const supCost = Math.round(25 * costMult);
      const wagCost = Math.round(40 * costMult);
      this.btnMechanic.disabled = s.screen !== "playing" || s.mechanicBusy || s.brokenCount === 0;
      this.btnMechanic.classList.toggle("urgent", s.brokenCount > 0 && !s.mechanicBusy);
      this.metaMechanic.textContent = s.mechanicBusy ? "En Route..." : s.brokenCount > 0 ? `$${mechCost} \xB7 ${s.brokenCount} Stalled!` : `$${mechCost} \xB7 All Clear`;
      this.btnRally.disabled = s.screen !== "playing" || s.rallyCooldown > 0;
      this.metaRally.textContent = s.rallyCooldown > 0 ? `Cooldown ${s.rallyCooldown}s` : "Ready \xB7 +Cash & Morale";
      this.btnSupply.disabled = s.screen !== "playing" || s.supplyCooldown > 0 || s.cash < supCost;
      this.btnSupply.classList.toggle("urgent", (s.fuel < 25 || s.tires < 25) && s.supplyCooldown === 0);
      this.metaSupply.textContent = s.supplyCooldown > 0 ? `Cooldown ${s.supplyCooldown}s` : `$${supCost} \xB7 +Fuel & Tires`;
      this.btnAddWagon.disabled = s.screen !== "playing" || s.fleetCount >= s.maxFleet || s.cash < wagCost;
      this.metaWagon.textContent = s.fleetCount >= s.maxFleet ? "Full Fleet" : `$${wagCost} \xB7 +1 Carpool`;
      const hudRoot = document.getElementById("hud-root");
      hudRoot?.classList.toggle("hidden", s.screen !== "playing");
      this.titleOverlay.classList.toggle("hidden", s.screen !== "title");
      const isEnd = s.screen === "victory" || s.screen === "gameover";
      this.endOverlay.classList.toggle("hidden", !isEnd);
      if (isEnd) {
        if (s.screen === "victory") {
          this.endKicker.textContent = "December 20, 1956 \xB7 Browder v. Gayle";
          this.endTitle.textContent = "381 Days Sustained \u2014 Victory!";
          this.endSummary.textContent = "Your volunteer carpool network kept Montgomery moving for 381 consecutive days. Economic pressure held firm, and bus segregation has been ruled unconstitutional!";
        } else {
          this.endKicker.textContent = `Boycott Interrupted on Day ${s.day}`;
          this.endTitle.textContent = "Carpool Network Overwhelmed";
          this.endSummary.textContent = "Daily rider coverage stayed below 90% too long and boycott momentum faded. Reorganize the church dispatch hubs and keep backroads ready!";
        }
        this.endDays.textContent = `${s.day} / ${s.maxDays}`;
        this.endRiders.textContent = s.totalRidersServed.toLocaleString();
        this.endCoverage.textContent = `${s.avgCoverage}%`;
      }
    }
    dispose() {
      window.removeEventListener("keydown", this.keyHandler);
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    roadGraphics;
    routeGraphics;
    dragGraphics;
    walkerGraphics;
    fxGraphics;
    hubVisuals = /* @__PURE__ */ new Map();
    wagonSprites = /* @__PURE__ */ new Map();
    checkpointSprites = /* @__PURE__ */ new Map();
    mechanicSprite;
    selectedChurchId = null;
    pointerWorld = { x: WORLD_WIDTH * 0.5, y: WORLD_HEIGHT * 0.5 };
    ripples = [];
    boundOnResize;
    boundOnCallout;
    boundOnRally;
    boundOnSupply;
    constructor(sim) {
      super({ key: "MapScene" });
      this.sim = sim;
    }
    init(data) {
      if (data?.sim) this.sim = data.sim;
      this.selectedChurchId = null;
      this.hubVisuals.clear();
      this.wagonSprites.clear();
      this.checkpointSprites.clear();
      this.ripples = [];
    }
    preload() {
      this.load.image("montgomery_map", "assets/backgrounds/montgomery_map.png");
      this.load.image("wagon_base", "assets/sprites/wagon_base.png");
      this.load.image("wagon_ochre", "assets/sprites/wagon_ochre.png");
      this.load.image("wagon_burgundy", "assets/sprites/wagon_burgundy.png");
      this.load.image("mechanic_van", "assets/sprites/mechanic_van.png");
      this.load.image("church_hub", "assets/sprites/church_hub.png");
      this.load.image("workplace_hub", "assets/sprites/workplace_hub.png");
      this.load.image("checkpoint", "assets/sprites/checkpoint.png");
    }
    create() {
      const bg = this.add.image(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, "montgomery_map");
      bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      bg.setDepth(0);
      const frame = this.add.graphics().setDepth(1);
      frame.lineStyle(8, 9135928, 0.55);
      frame.strokeRect(10, 10, WORLD_WIDTH - 20, WORLD_HEIGHT - 20);
      frame.lineStyle(2, 13145662, 0.7);
      frame.strokeRect(18, 18, WORLD_WIDTH - 36, WORLD_HEIGHT - 36);
      this.roadGraphics = this.add.graphics().setDepth(2);
      this.drawStaticRoads();
      this.routeGraphics = this.add.graphics().setDepth(3);
      this.fxGraphics = this.add.graphics().setDepth(4);
      this.dragGraphics = this.add.graphics().setDepth(5);
      this.walkerGraphics = this.add.graphics().setDepth(12);
      this.drawGarageMarker();
      this.createHubPins();
      this.createMechanicSprite();
      this.bindInput();
      this.boundOnCallout = (c) => this.spawnFloatingText(c);
      this.boundOnRally = () => {
        for (const node of MAP_NODES) {
          if (node.kind === "church") {
            this.ripples.push({ x: node.x, y: node.y, r: 16, maxR: 150, color: 15186012, alpha: 0.9 });
          }
        }
      };
      this.boundOnSupply = () => {
        for (const node of MAP_NODES) {
          if (node.kind === "church") {
            this.ripples.push({ x: node.x, y: node.y, r: 16, maxR: 130, color: 3828556, alpha: 0.9 });
          }
        }
      };
      this.sim.on("callout", this.boundOnCallout);
      this.sim.on("rallyRipple", this.boundOnRally);
      this.sim.on("supplyRipple", this.boundOnSupply);
      this.fitCamera(this.scale.width, this.scale.height);
      this.boundOnResize = (gameSize) => {
        this.fitCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundOnResize);
      this.events.once("shutdown", () => {
        if (this.boundOnResize) this.scale.off("resize", this.boundOnResize);
        if (this.boundOnCallout) this.sim.off("callout", this.boundOnCallout);
        if (this.boundOnRally) this.sim.off("rallyRipple", this.boundOnRally);
        if (this.boundOnSupply) this.sim.off("supplyRipple", this.boundOnSupply);
      });
    }
    fitCamera(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam) return;
      const topPad = viewH < 480 ? 54 : 78;
      const botPad = viewH < 480 ? 54 : 72;
      const availH = Math.max(200, viewH - topPad - botPad);
      const availW = Math.max(280, viewW - 16);
      const zoomX = availW / WORLD_WIDTH;
      const zoomY = availH / WORLD_HEIGHT;
      const zoom = Math.max(Math.min(zoomX, zoomY) * 1.03, 0.35);
      cam.setZoom(zoom);
      cam.centerOn(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5 + (topPad - botPad) * 0.25);
    }
    drawStaticRoads() {
      const g = this.roadGraphics;
      g.clear();
      for (const edge of ROAD_EDGES) {
        if (edge.kind !== "backroad") continue;
        const a = NODE_BY_ID[edge.from];
        const b = NODE_BY_ID[edge.to];
        this.drawDashedLine(g, a.x, a.y, b.x, b.y, 10, 8, 4.5, 7044958, 0.55);
      }
      for (const edge of ROAD_EDGES) {
        if (edge.kind !== "main") continue;
        const a = NODE_BY_ID[edge.from];
        const b = NODE_BY_ID[edge.to];
        g.lineStyle(13, 6047281, 0.5);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
        g.lineStyle(8, 15918278, 0.85);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
      }
      for (const node of MAP_NODES) {
        if (node.kind !== "junction") continue;
        g.fillStyle(9135928, 0.7);
        g.fillCircle(node.x, node.y, 5);
        g.fillStyle(16116694, 0.9);
        g.fillCircle(node.x, node.y, 2.2);
      }
    }
    drawDashedLine(g, x1, y1, x2, y2, dashLen, gapLen, lineWidth, color, alpha) {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const dx = (x2 - x1) / Math.max(1, dist);
      const dy = (y2 - y1) / Math.max(1, dist);
      g.lineStyle(lineWidth, color, alpha);
      let pos = 0;
      while (pos < dist) {
        const end = Math.min(dist, pos + dashLen);
        g.beginPath();
        g.moveTo(x1 + dx * pos, y1 + dy * pos);
        g.lineTo(x1 + dx * end, y1 + dy * end);
        g.strokePath();
        pos += dashLen + gapLen;
      }
    }
    drawGarageMarker() {
      const c = this.add.container(GARAGE_POS.x, GARAGE_POS.y).setDepth(6);
      const disc = this.add.circle(0, 0, 18, 2366485, 0.78).setStrokeStyle(2, 13145662);
      const txt = this.add.text(0, 0, "MIA", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "10px",
        color: "#f5ebd6",
        fontStyle: "bold"
      }).setOrigin(0.5);
      c.add([disc, txt]);
    }
    createHubPins() {
      for (const node of MAP_NODES) {
        if (node.kind === "junction") continue;
        const isChurch = node.kind === "church";
        const container = this.add.container(node.x, node.y).setDepth(isChurch ? 10 : 9);
        const glow = this.add.circle(
          0,
          0,
          isChurch ? 36 : 30,
          isChurch ? 15186012 : 2773634,
          isChurch ? 0.32 : 0.22
        );
        container.add(glow);
        const pin = this.add.image(0, -14, isChurch ? "church_hub" : "workplace_hub").setOrigin(0.5, 0.75).setScale(isChurch ? 0.29 : 0.27);
        container.add(pin);
        const labelBg = this.add.rectangle(0, 26, isChurch ? 104 : 112, 20, isChurch ? 2825746 : 1385787, 0.9).setStrokeStyle(1.5, 13145662);
        const label = this.add.text(0, 26, node.shortName, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#fff6e5"
        }).setOrigin(0.5);
        container.add([labelBg, label]);
        let badgeBg;
        let badgeText;
        if (isChurch) {
          badgeBg = this.add.circle(24, -36, 13, 12073773, 1).setStrokeStyle(2, 16116694);
          badgeText = this.add.text(24, -36, "4", {
            fontFamily: "SpaceMono, monospace",
            fontSize: "12px",
            fontStyle: "bold",
            color: "#ffffff"
          }).setOrigin(0.5);
          container.add([badgeBg, badgeText]);
        }
        const hit = this.add.circle(0, -4, 42, 0, 0).setInteractive({ useHandCursor: true });
        container.add(hit);
        hit.on("pointerdown", (pointer) => {
          pointer.event?.stopPropagation();
          if (this.sim.screen !== "playing") return;
          if (isChurch) {
            this.selectedChurchId = node.id;
            this.sim.emit("sfx", "pin_click", 1);
          } else if (this.selectedChurchId) {
            this.sim.pinRoute(this.selectedChurchId, node.id);
            this.selectedChurchId = null;
          } else {
            this.spawnFloatingText({
              id: 0,
              x: node.x,
              y: node.y - 44,
              text: "SELECT A CHURCH HUB FIRST",
              color: "#1d3557"
            });
          }
        });
        hit.on("pointerup", () => {
          if (this.sim.screen !== "playing") return;
          if (!isChurch && this.selectedChurchId) {
            this.sim.pinRoute(this.selectedChurchId, node.id);
            this.selectedChurchId = null;
          }
        });
        this.hubVisuals.set(node.id, {
          nodeId: node.id,
          container,
          pin,
          glow,
          badgeBg,
          badgeText,
          label
        });
      }
    }
    createMechanicSprite() {
      const c = this.add.container(GARAGE_POS.x, GARAGE_POS.y).setDepth(15);
      const shadow = this.add.ellipse(2, 5, 44, 22, 1708554, 0.32);
      const img = this.add.image(0, 0, "mechanic_van").setScale(50 / 248);
      c.add([shadow, img]);
      c.setVisible(false);
      this.mechanicSprite = c;
    }
    bindInput() {
      this.input.on("pointermove", (p) => {
        this.pointerWorld.x = p.worldX;
        this.pointerWorld.y = p.worldY;
      });
      this.input.on("pointerdown", (p, currentlyOver) => {
        this.pointerWorld.x = p.worldX;
        this.pointerWorld.y = p.worldY;
        if (currentlyOver.length > 0) return;
        if (this.sim.screen !== "playing") return;
        if (this.selectedChurchId) {
          this.selectedChurchId = null;
          return;
        }
        const hitRouteId = this.findRouteNearPoint(p.worldX, p.worldY, 22);
        if (hitRouteId) {
          this.sim.toggleRouteBackroads(hitRouteId);
        }
      });
    }
    findRouteNearPoint(px, py, threshold) {
      let bestId = null;
      let bestD = threshold;
      for (const r of this.sim.routes) {
        for (let i = 0; i < r.pathNodes.length - 1; i++) {
          const a = NODE_BY_ID[r.pathNodes[i]];
          const b = NODE_BY_ID[r.pathNodes[i + 1]];
          const d = this.pointToSegmentDist(px, py, a.x, a.y, b.x, b.y);
          if (d < bestD) {
            bestD = d;
            bestId = r.id;
          }
        }
      }
      return bestId;
    }
    pointToSegmentDist(px, py, x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const lenSq = dx * dx + dy * dy;
      if (lenSq === 0) return Math.hypot(px - x1, py - y1);
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
      return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    }
    spawnFloatingText(c) {
      const txt = this.add.text(c.x, c.y, c.text, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#fff9ec",
        backgroundColor: c.color,
        padding: { x: 7, y: 3 }
      }).setOrigin(0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: c.y - 38,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.sim.step(dt);
      this.renderRoutes();
      this.renderDragString();
      this.renderRipples(dt);
      this.syncHubs();
      this.syncWagons();
      this.syncCheckpoints();
      this.syncMechanic();
      this.renderWalkers();
    }
    renderRoutes() {
      const g = this.routeGraphics;
      g.clear();
      for (let idx = 0; idx < this.sim.routes.length; idx++) {
        const r = this.sim.routes[idx];
        const offset = (idx % 3 - 1) * 3.5;
        for (let i = 0; i < r.pathNodes.length - 1; i++) {
          const a = NODE_BY_ID[r.pathNodes[i]];
          const b = NODE_BY_ID[r.pathNodes[i + 1]];
          if (r.useBackroads) {
            this.drawDashedLine(
              g,
              a.x + offset,
              a.y + offset,
              b.x + offset,
              b.y + offset,
              12,
              7,
              5,
              3043158,
              0.9
            );
          } else {
            g.lineStyle(7, 2366485, 0.22);
            g.beginPath();
            g.moveTo(a.x + offset, a.y + offset + 2);
            g.lineTo(b.x + offset, b.y + offset + 2);
            g.strokePath();
            g.lineStyle(4.5, r.color, 0.9);
            g.beginPath();
            g.moveTo(a.x + offset, a.y + offset);
            g.lineTo(b.x + offset, b.y + offset);
            g.strokePath();
          }
        }
      }
    }
    renderDragString() {
      const g = this.dragGraphics;
      g.clear();
      if (!this.selectedChurchId) return;
      const cNode = NODE_BY_ID[this.selectedChurchId];
      if (!cNode) return;
      g.lineStyle(4, 15186012, 0.95);
      g.strokeCircle(cNode.x, cNode.y, 40);
      for (const node of MAP_NODES) {
        if (node.kind === "workplace") {
          g.lineStyle(3, 1914199, 0.85);
          g.strokeCircle(node.x, node.y, 38);
        }
      }
      this.drawDashedLine(
        g,
        cNode.x,
        cNode.y,
        this.pointerWorld.x,
        this.pointerWorld.y,
        10,
        7,
        4,
        13145662,
        0.95
      );
    }
    renderRipples(dt) {
      const g = this.fxGraphics;
      g.clear();
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 165 * dt;
        rp.alpha = Math.max(0, 1 - rp.r / rp.maxR);
        if (rp.r >= rp.maxR) {
          this.ripples.splice(i, 1);
          continue;
        }
        g.lineStyle(4, rp.color, rp.alpha);
        g.strokeCircle(rp.x, rp.y, rp.r);
      }
    }
    syncHubs() {
      for (const [id, vis] of this.hubVisuals) {
        const church = this.sim.churches.get(id);
        if (!church) continue;
        const count = Math.ceil(church.waitingRiders);
        const pulse = 1 + Math.sin(church.pulseTimer * 3.2) * 0.12;
        vis.glow.setScale(pulse);
        const crowded = count >= 13;
        vis.glow.setFillStyle(crowded ? 12073773 : 15186012, crowded ? 0.45 : 0.32);
        if (vis.badgeBg && vis.badgeText) {
          vis.badgeText.setText(String(count));
          vis.badgeBg.setFillStyle(crowded ? 12073773 : count >= 8 ? 14254635 : 3043158);
        }
      }
    }
    syncWagons() {
      const activeIds = new Set(this.sim.wagons.map((w) => w.id));
      for (const [id, sprite] of this.wagonSprites) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.wagonSprites.delete(id);
        }
      }
      for (const w of this.sim.wagons) {
        let container = this.wagonSprites.get(w.id);
        if (!container) {
          container = this.add.container(w.x, w.y).setDepth(14);
          const shadow = this.add.ellipse(2, 5, 42, 20, 1708554, 0.3);
          const body2 = this.add.image(0, 0, w.spriteKey).setScale(48 / 248);
          const alertBadge = this.add.text(0, -24, "\u26A0 FIX", {
            fontFamily: "SpaceMono, monospace",
            fontSize: "10px",
            fontStyle: "bold",
            color: "#ffffff",
            backgroundColor: "#b83b2d",
            padding: { x: 4, y: 2 }
          }).setOrigin(0.5).setVisible(false);
          const hit = this.add.circle(0, 0, 26, 0, 0).setInteractive({ useHandCursor: true });
          hit.on("pointerdown", (p) => {
            p.event?.stopPropagation();
            if (this.sim.screen !== "playing") return;
            if (w.status === "broken") {
              if (!this.sim.deployMechanic(w.id)) {
                this.sim.walkRidersFromWagon(w.id);
              }
            } else {
              this.sim.toggleRouteBackroads(w.routeId);
            }
          });
          container.add([shadow, body2, alertBadge, hit]);
          container.setData("body", body2);
          container.setData("alertBadge", alertBadge);
          this.wagonSprites.set(w.id, container);
        }
        container.setPosition(w.x, w.y);
        const body = container.getData("body");
        const badge = container.getData("alertBadge");
        body.setRotation(w.angle);
        if (w.status === "broken") {
          badge.setText("\u26A0 BROKEN").setVisible(true);
          body.setTint(16755353);
        } else if (w.status === "delayed") {
          badge.setText("\u23F3 DELAYED").setVisible(true);
          body.setTint(16769177);
        } else {
          badge.setVisible(false);
          body.clearTint();
        }
      }
    }
    syncCheckpoints() {
      const activeIds = new Set(this.sim.checkpoints.map((c) => c.id));
      for (const [id, sprite] of this.checkpointSprites) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.checkpointSprites.delete(id);
        }
      }
      for (const cp of this.sim.checkpoints) {
        let container = this.checkpointSprites.get(cp.id);
        if (!container) {
          container = this.add.container(cp.x, cp.y).setDepth(16);
          const halo = this.add.circle(0, 0, 32, 12073773, 0.28).setStrokeStyle(2, 14701380);
          const img = this.add.image(0, -2, "checkpoint").setScale(0.24);
          const tag = this.add.text(0, 24, "REROUTE", {
            fontFamily: "SpaceMono, monospace",
            fontSize: "10px",
            fontStyle: "bold",
            color: "#fff6e5",
            backgroundColor: "#b83b2d",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5);
          const hit = this.add.circle(0, 0, 38, 0, 0).setInteractive({ useHandCursor: true });
          hit.on("pointerdown", (p) => {
            p.event?.stopPropagation();
            if (this.sim.screen !== "playing") return;
            this.sim.scrambleAroundCheckpoint(cp.id);
          });
          container.add([halo, img, tag, hit]);
          this.checkpointSprites.set(cp.id, container);
        }
        container.setPosition(cp.x, cp.y);
      }
    }
    syncMechanic() {
      const m = this.sim.mechanic;
      this.mechanicSprite.setVisible(m.active);
      if (m.active) {
        this.mechanicSprite.setPosition(m.x, m.y);
        const img = this.mechanicSprite.list[1];
        img.setRotation(m.angle);
      }
    }
    renderWalkers() {
      const g = this.walkerGraphics;
      g.clear();
      for (const grp of this.sim.walkers) {
        g.fillStyle(16116694, 0.95);
        g.fillCircle(grp.x, grp.y, 7);
        g.fillStyle(1914199, 1);
        g.fillCircle(grp.x - 3, grp.y, 3.2);
        g.fillCircle(grp.x + 3, grp.y - 2, 3.2);
        g.fillCircle(grp.x, grp.y + 3, 3.2);
      }
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 1200))
        ]);
      } catch {
      }
    }
    const sim = new BoycottSim();
    const audio = new AudioController();
    void audio.preload();
    sim.on("sfx", (name, rate) => audio.play(name, rate));
    const hud = new HudController(sim, audio);
    const mapScene = new MapScene(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#e8d8b7",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.setPaused(true);
    });
    let lastGamepadMask = 0;
    const pollGamepad = () => {
      const pads = navigator.getGamepads?.();
      const pad = pads?.[0];
      if (pad && sim.screen === "playing") {
        let mask = 0;
        if (pad.buttons[0]?.pressed) mask |= 1;
        if (pad.buttons[1]?.pressed) mask |= 2;
        if (pad.buttons[2]?.pressed) mask |= 4;
        if (pad.buttons[3]?.pressed) mask |= 8;
        if (pad.buttons[9]?.pressed) mask |= 16;
        const pressed = mask & ~lastGamepadMask;
        if (pressed & 1) sim.deployMechanic();
        if (pressed & 2) sim.triggerSundayRally();
        if (pressed & 4) sim.triggerMidnightSupply();
        if (pressed & 8) sim.recruitWagon();
        if (pressed & 16) sim.togglePause();
        lastGamepadMask = mask;
      }
      requestAnimationFrame(pollGamepad);
    };
    requestAnimationFrame(pollGamepad);
    window.game = {
      get state() {
        const snap = sim.getSnapshot();
        return {
          screen: snap.screen,
          score: snap.score,
          lives: Math.max(0, Math.ceil(snap.momentum / 25)),
          day: snap.day,
          coverage: snap.coverage,
          momentum: snap.momentum,
          fuel: snap.fuel,
          tires: snap.tires,
          cash: snap.cash,
          fleetCount: snap.fleetCount,
          player: { x: GARAGE_POS.x, y: GARAGE_POS.y }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        sim.emitSnapshot();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        sim.start();
      },
      restart() {
        sim.restart();
      },
      triggerRally() {
        return sim.triggerSundayRally();
      },
      triggerSupply() {
        return sim.triggerMidnightSupply();
      },
      deployMechanic() {
        return sim.deployMechanic();
      }
    };
    window.addEventListener("beforeunload", () => {
      hud.dispose();
      audio.dispose();
    });
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWViWHBMRS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9tYXBEYXRhLnRzIiwgIi4uL3NyYy9zaW0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvdWkudHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQm95Y290dFNpbSB9IGZyb20gJy4vc2ltJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBHQVJBR0VfUE9TIH0gZnJvbSAnLi9tYXBEYXRhJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBPRkwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBjYW52YXMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDEyMDApKSxcbiAgICAgIF0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlIGZvbnQgbG9hZGluZyB0aW1lb3V0XG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IEJveWNvdHRTaW0oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9Db250cm9sbGVyKCk7XG4gIHZvaWQgYXVkaW8ucHJlbG9hZCgpO1xuXG4gIHNpbS5vbignc2Z4JywgKG5hbWUsIHJhdGUpID0+IGF1ZGlvLnBsYXkobmFtZSwgcmF0ZSkpO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbSwgYXVkaW8pO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKHNpbSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNlOGQ4YjcnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICB9KTtcblxuICAvLyBPcHRpb25hbCBoYXJkd2FyZSBnYW1lcGFkIHBvbGxpbmcgZm9yIHF1aWNrIGRpc3BhdGNoIGFjdGlvbnNcbiAgbGV0IGxhc3RHYW1lcGFkTWFzayA9IDA7XG4gIGNvbnN0IHBvbGxHYW1lcGFkID0gKCkgPT4ge1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHM/LigpO1xuICAgIGNvbnN0IHBhZCA9IHBhZHM/LlswXTtcbiAgICBpZiAocGFkICYmIHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgbGV0IG1hc2sgPSAwO1xuICAgICAgaWYgKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkKSBtYXNrIHw9IDE7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbMV0/LnByZXNzZWQpIG1hc2sgfD0gMjtcbiAgICAgIGlmIChwYWQuYnV0dG9uc1syXT8ucHJlc3NlZCkgbWFzayB8PSA0O1xuICAgICAgaWYgKHBhZC5idXR0b25zWzNdPy5wcmVzc2VkKSBtYXNrIHw9IDg7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbOV0/LnByZXNzZWQpIG1hc2sgfD0gMTY7XG5cbiAgICAgIGNvbnN0IHByZXNzZWQgPSBtYXNrICYgfmxhc3RHYW1lcGFkTWFzaztcbiAgICAgIGlmIChwcmVzc2VkICYgMSkgc2ltLmRlcGxveU1lY2hhbmljKCk7XG4gICAgICBpZiAocHJlc3NlZCAmIDIpIHNpbS50cmlnZ2VyU3VuZGF5UmFsbHkoKTtcbiAgICAgIGlmIChwcmVzc2VkICYgNCkgc2ltLnRyaWdnZXJNaWRuaWdodFN1cHBseSgpO1xuICAgICAgaWYgKHByZXNzZWQgJiA4KSBzaW0ucmVjcnVpdFdhZ29uKCk7XG4gICAgICBpZiAocHJlc3NlZCAmIDE2KSBzaW0udG9nZ2xlUGF1c2UoKTtcbiAgICAgIGxhc3RHYW1lcGFkTWFzayA9IG1hc2s7XG4gICAgfVxuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZShwb2xsR2FtZXBhZCk7XG4gIH07XG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZShwb2xsR2FtZXBhZCk7XG5cbiAgLy8gUmVnaXN0ZXIgdHlwZWQgd2luZG93LmdhbWUgaGFuZGxlIGZvciBkZXRlcm1pbmlzdGljIHBsYXl0ZXN0c1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHNuYXAuc2NyZWVuLFxuICAgICAgICBzY29yZTogc25hcC5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbChzbmFwLm1vbWVudHVtIC8gMjUpKSxcbiAgICAgICAgZGF5OiBzbmFwLmRheSxcbiAgICAgICAgY292ZXJhZ2U6IHNuYXAuY292ZXJhZ2UsXG4gICAgICAgIG1vbWVudHVtOiBzbmFwLm1vbWVudHVtLFxuICAgICAgICBmdWVsOiBzbmFwLmZ1ZWwsXG4gICAgICAgIHRpcmVzOiBzbmFwLnRpcmVzLFxuICAgICAgICBjYXNoOiBzbmFwLmNhc2gsXG4gICAgICAgIGZsZWV0Q291bnQ6IHNuYXAuZmxlZXRDb3VudCxcbiAgICAgICAgcGxheWVyOiB7IHg6IEdBUkFHRV9QT1MueCwgeTogR0FSQUdFX1BPUy55IH0sXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIHNpbS5lbWl0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnQoKSB7XG4gICAgICBzaW0uc3RhcnQoKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzdGFydCgpO1xuICAgIH0sXG4gICAgdHJpZ2dlclJhbGx5KCkge1xuICAgICAgcmV0dXJuIHNpbS50cmlnZ2VyU3VuZGF5UmFsbHkoKTtcbiAgICB9LFxuICAgIHRyaWdnZXJTdXBwbHkoKSB7XG4gICAgICByZXR1cm4gc2ltLnRyaWdnZXJNaWRuaWdodFN1cHBseSgpO1xuICAgIH0sXG4gICAgZGVwbG95TWVjaGFuaWMoKSB7XG4gICAgICByZXR1cm4gc2ltLmRlcGxveU1lY2hhbmljKCk7XG4gICAgfSxcbiAgfTtcblxuICAvLyBDbGVhbnVwIGhvb2tcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2JlZm9yZXVubG9hZCcsICgpID0+IHtcbiAgICBodWQuZGlzcG9zZSgpO1xuICAgIGF1ZGlvLmRpc3Bvc2UoKTtcbiAgfSk7XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IE1hcE5vZGUsIFJvYWRFZGdlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9XSURUSCA9IDE2MDA7XG5leHBvcnQgY29uc3QgV09STERfSEVJR0hUID0gOTAwO1xuXG5leHBvcnQgY29uc3QgR0FSQUdFX1BPUyA9IHsgeDogNzg1LCB5OiA0NzUgfTtcblxuZXhwb3J0IGNvbnN0IE1BUF9OT0RFUzogTWFwTm9kZVtdID0gW1xuICAvLyA2IEdsb3dpbmcgQ2h1cmNoIFBpY2t1cCBIdWJzXG4gIHsgaWQ6ICdob2x0JywgbmFtZTogJ0hvbHQgU3QuIEJhcHRpc3QnLCBzaG9ydE5hbWU6ICdIb2x0IFN0LicsIGtpbmQ6ICdjaHVyY2gnLCB4OiAzNTAsIHk6IDU0NSB9LFxuICB7IGlkOiAnZmlyc3RfYmFwdGlzdCcsIG5hbWU6ICdGaXJzdCBCYXB0aXN0Jywgc2hvcnROYW1lOiAnRmlyc3QgQmFwdC4nLCBraW5kOiAnY2h1cmNoJywgeDogNjQ1LCB5OiAyNjAgfSxcbiAgeyBpZDogJ2RleHRlcicsIG5hbWU6ICdEZXh0ZXIgQXZlLiBIdWInLCBzaG9ydE5hbWU6ICdEZXh0ZXIgQXZlLicsIGtpbmQ6ICdjaHVyY2gnLCB4OiA5NjAsIHk6IDM5MCB9LFxuICB7IGlkOiAnbXRfemlvbicsIG5hbWU6ICdNdC4gWmlvbiBBLk0uRS4nLCBzaG9ydE5hbWU6ICdNdC4gWmlvbicsIGtpbmQ6ICdjaHVyY2gnLCB4OiAxMTg1LCB5OiAyNjUgfSxcbiAgeyBpZDogJ3N0X2p1ZGUnLCBuYW1lOiAnU3QuIEp1ZGUgUGFyaXNoJywgc2hvcnROYW1lOiAnU3QuIEp1ZGUnLCBraW5kOiAnY2h1cmNoJywgeDogNDY1LCB5OiA3NDUgfSxcbiAgeyBpZDogJ29ha19wYXJrJywgbmFtZTogJ09hayBQYXJrIENoYXBlbCcsIHNob3J0TmFtZTogJ09hayBQYXJrJywga2luZDogJ2NodXJjaCcsIHg6IDEyMTUsIHk6IDcwNSB9LFxuXG4gIC8vIDQgV29ya3BsYWNlIC8gRG93bnRvd24gRHJvcC1PZmYgRGVzdGluYXRpb25zXG4gIHsgaWQ6ICdkb3dudG93bicsIG5hbWU6ICdDb3VydCBTcXVhcmUnLCBzaG9ydE5hbWU6ICdDb3VydCBTcS4nLCBraW5kOiAnd29ya3BsYWNlJywgeDogNzc1LCB5OiA0MzUgfSxcbiAgeyBpZDogJ21pbGxfZGlzdHJpY3QnLCBuYW1lOiAnUml2ZXJmcm9udCBNaWxscycsIHNob3J0TmFtZTogJ1JpdmVyIE1pbGxzJywga2luZDogJ3dvcmtwbGFjZScsIHg6IDM5MCwgeTogMzMwIH0sXG4gIHsgaWQ6ICdjbG92ZXJkYWxlJywgbmFtZTogJ0Nsb3ZlcmRhbGUgSG9tZXMnLCBzaG9ydE5hbWU6ICdDbG92ZXJkYWxlJywga2luZDogJ3dvcmtwbGFjZScsIHg6IDg0MCwgeTogNzM1IH0sXG4gIHsgaWQ6ICdjYXBpdG9sX2hpbGwnLCBuYW1lOiAnQ2FwaXRvbCBIZWlnaHRzJywgc2hvcnROYW1lOiAnQ2FwaXRvbCBIdHMuJywga2luZDogJ3dvcmtwbGFjZScsIHg6IDEzNjUsIHk6IDQ3NSB9LFxuXG4gIC8vIDggTmVpZ2hib3Job29kIFN0cmVldCBKdW5jdGlvbnMgKGNyZWF0aW5nIG1haW4gYXZlbnVlcyArIGJhY2tyb2FkIGRldG91cnMpXG4gIHsgaWQ6ICdqX253JywgbmFtZTogJ1dlc3QgUml2ZXIgUmQnLCBzaG9ydE5hbWU6ICcnLCBraW5kOiAnanVuY3Rpb24nLCB4OiA1MjUsIHk6IDM4NSB9LFxuICB7IGlkOiAnal9uYycsIG5hbWU6ICdNb25yb2UgQXZlJywgc2hvcnROYW1lOiAnJywga2luZDogJ2p1bmN0aW9uJywgeDogODI1LCB5OiAyNTUgfSxcbiAgeyBpZDogJ2pfd2MnLCBuYW1lOiAnRGF5IFN0LiBBbGxleScsIHNob3J0TmFtZTogJycsIGtpbmQ6ICdqdW5jdGlvbicsIHg6IDU3NSwgeTogNTMwIH0sXG4gIHsgaWQ6ICdqX3N3JywgbmFtZTogJ1NvdXRoc2lkZSBMYW5lJywgc2hvcnROYW1lOiAnJywga2luZDogJ2p1bmN0aW9uJywgeDogNjU1LCB5OiA2OTAgfSxcbiAgeyBpZDogJ2pfZWMnLCBuYW1lOiAnSGlnaGxhbmQgQXZlJywgc2hvcnROYW1lOiAnJywga2luZDogJ2p1bmN0aW9uJywgeDogMTEzNSwgeTogNDkwIH0sXG4gIHsgaWQ6ICdqX3NlJywgbmFtZTogJ0NhcnRlciBIaWxsIFJkJywgc2hvcnROYW1lOiAnJywga2luZDogJ2p1bmN0aW9uJywgeDogMTAzMCwgeTogNjY1IH0sXG4gIHsgaWQ6ICdqX25lJywgbmFtZTogJ01hZGlzb24gQmFja3dheScsIHNob3J0TmFtZTogJycsIGtpbmQ6ICdqdW5jdGlvbicsIHg6IDEyOTUsIHk6IDM1NSB9LFxuICB7IGlkOiAnal9mYXJfdycsIG5hbWU6ICdNb2JpbGUgUmQgU2lkZScsIHNob3J0TmFtZTogJycsIGtpbmQ6ICdqdW5jdGlvbicsIHg6IDI2MCwgeTogNDM1IH0sXG5dO1xuXG5leHBvcnQgY29uc3QgTk9ERV9CWV9JRDogUmVjb3JkPHN0cmluZywgTWFwTm9kZT4gPSBPYmplY3QuZnJvbUVudHJpZXMoXG4gIE1BUF9OT0RFUy5tYXAoKG4pID0+IFtuLmlkLCBuXSksXG4pO1xuXG5mdW5jdGlvbiBtYWtlRWRnZShpZDogc3RyaW5nLCBmcm9tOiBzdHJpbmcsIHRvOiBzdHJpbmcsIGtpbmQ6ICdtYWluJyB8ICdiYWNrcm9hZCcpOiBSb2FkRWRnZSB7XG4gIGNvbnN0IGEgPSBOT0RFX0JZX0lEW2Zyb21dO1xuICBjb25zdCBiID0gTk9ERV9CWV9JRFt0b107XG4gIGNvbnN0IGxlbmd0aCA9IE1hdGguaHlwb3QoYi54IC0gYS54LCBiLnkgLSBhLnkpO1xuICByZXR1cm4geyBpZCwgZnJvbSwgdG8sIGtpbmQsIGxlbmd0aCB9O1xufVxuXG5leHBvcnQgY29uc3QgUk9BRF9FREdFUzogUm9hZEVkZ2VbXSA9IFtcbiAgLy8gTWFpbiBBdmVudWVzIChmYXN0LCBkaXJlY3QsIHZ1bG5lcmFibGUgdG8gUGF0cm9sIENoZWNrcG9pbnRzKVxuICBtYWtlRWRnZSgnZV9ob2x0X2p3YycsICdob2x0JywgJ2pfd2MnLCAnbWFpbicpLFxuICBtYWtlRWRnZSgnZV9qd2NfZG93bicsICdqX3djJywgJ2Rvd250b3duJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfZmlyc3RfZG93bicsICdmaXJzdF9iYXB0aXN0JywgJ2Rvd250b3duJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfZG93bl9kZXgnLCAnZG93bnRvd24nLCAnZGV4dGVyJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfZGV4X2NhcCcsICdkZXh0ZXInLCAnY2FwaXRvbF9oaWxsJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfZG93bl9jbG92JywgJ2Rvd250b3duJywgJ2Nsb3ZlcmRhbGUnLCAnbWFpbicpLFxuICBtYWtlRWRnZSgnZV9taWxsX2pudycsICdtaWxsX2Rpc3RyaWN0JywgJ2pfbncnLCAnbWFpbicpLFxuICBtYWtlRWRnZSgnZV9qbndfZG93bicsICdqX253JywgJ2Rvd250b3duJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfbXR6X2RleCcsICdtdF96aW9uJywgJ2RleHRlcicsICdtYWluJyksXG4gIG1ha2VFZGdlKCdlX3N0al9qc3cnLCAnc3RfanVkZScsICdqX3N3JywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfanN3X2Nsb3YnLCAnal9zdycsICdjbG92ZXJkYWxlJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2Vfb2FrX2pzZScsICdvYWtfcGFyaycsICdqX3NlJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfanNlX2Nsb3YnLCAnal9zZScsICdjbG92ZXJkYWxlJywgJ21haW4nKSxcbiAgbWFrZUVkZ2UoJ2VfamVjX2NhcCcsICdqX2VjJywgJ2NhcGl0b2xfaGlsbCcsICdtYWluJyksXG5cbiAgLy8gTmVpZ2hib3Job29kIEJhY2tyb2FkcyAoc2FmZSBkZXRvdXJzIGFyb3VuZCBjaGVja3BvaW50cylcbiAgbWFrZUVkZ2UoJ2JfaG9sdF9mYXJ3JywgJ2hvbHQnLCAnal9mYXJfdycsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9mYXJ3X21pbGwnLCAnal9mYXJfdycsICdtaWxsX2Rpc3RyaWN0JywgJ2JhY2tyb2FkJyksXG4gIG1ha2VFZGdlKCdiX21pbGxfZmlyc3QnLCAnbWlsbF9kaXN0cmljdCcsICdmaXJzdF9iYXB0aXN0JywgJ2JhY2tyb2FkJyksXG4gIG1ha2VFZGdlKCdiX2ZpcnN0X2puYycsICdmaXJzdF9iYXB0aXN0JywgJ2pfbmMnLCAnYmFja3JvYWQnKSxcbiAgbWFrZUVkZ2UoJ2Jfam5jX210eicsICdqX25jJywgJ210X3ppb24nLCAnYmFja3JvYWQnKSxcbiAgbWFrZUVkZ2UoJ2Jfam5jX2RleCcsICdqX25jJywgJ2RleHRlcicsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9tdHpfam5lJywgJ210X3ppb24nLCAnal9uZScsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9qbmVfY2FwJywgJ2pfbmUnLCAnY2FwaXRvbF9oaWxsJywgJ2JhY2tyb2FkJyksXG4gIG1ha2VFZGdlKCdiX2hvbHRfc3RqJywgJ2hvbHQnLCAnc3RfanVkZScsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9qd2NfanN3JywgJ2pfd2MnLCAnal9zdycsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9qd2Nfam53JywgJ2pfd2MnLCAnal9udycsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9qbndfZmlyc3QnLCAnal9udycsICdmaXJzdF9iYXB0aXN0JywgJ2JhY2tyb2FkJyksXG4gIG1ha2VFZGdlKCdiX2RleF9qZWMnLCAnZGV4dGVyJywgJ2pfZWMnLCAnYmFja3JvYWQnKSxcbiAgbWFrZUVkZ2UoJ2JfamVjX2pzZScsICdqX2VjJywgJ2pfc2UnLCAnYmFja3JvYWQnKSxcbiAgbWFrZUVkZ2UoJ2JfamVjX2Rvd24nLCAnal9lYycsICdkb3dudG93bicsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9vYWtfY2FwJywgJ29ha19wYXJrJywgJ2NhcGl0b2xfaGlsbCcsICdiYWNrcm9hZCcpLFxuICBtYWtlRWRnZSgnYl9qc3dfZG93bicsICdqX3N3JywgJ2Rvd250b3duJywgJ2JhY2tyb2FkJyksXG4gIG1ha2VFZGdlKCdiX2pzZV9kZXgnLCAnal9zZScsICdkZXh0ZXInLCAnYmFja3JvYWQnKSxcbl07XG5cbmV4cG9ydCBjb25zdCBFREdFX0JZX0lEOiBSZWNvcmQ8c3RyaW5nLCBSb2FkRWRnZT4gPSBPYmplY3QuZnJvbUVudHJpZXMoXG4gIFJPQURfRURHRVMubWFwKChlKSA9PiBbZS5pZCwgZV0pLFxuKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGZpbmRFZGdlQmV0d2VlbihhOiBzdHJpbmcsIGI6IHN0cmluZyk6IFJvYWRFZGdlIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIFJPQURfRURHRVMuZmluZChcbiAgICAoZSkgPT4gKGUuZnJvbSA9PT0gYSAmJiBlLnRvID09PSBiKSB8fCAoZS5mcm9tID09PSBiICYmIGUudG8gPT09IGEpLFxuICApO1xufVxuXG4vKipcbiAqIERpamtzdHJhIHBhdGhmaW5kZXIgc3VwcG9ydGluZyBNYWluIEF2ZW51ZSBwcmVmZXJlbmNlIHZzLiBCYWNrcm9hZCBEZXRvdXIgbW9kZS5cbiAqIFdoZW4gYHVzZUJhY2tyb2Fkc2AgaXMgdHJ1ZSwgbWFpbiByb2FkcyAoZXNwZWNpYWxseSB0aG9zZSB3aXRoIGFjdGl2ZSBjaGVja3BvaW50cylcbiAqIGFyZSBoZWF2aWx5IHBlbmFsaXplZCBzbyB3YWdvbnMgc2NyYW1ibGUgc21vb3RobHkgYWxvbmcgbmVpZ2hib3Job29kIHNpZGUgc3RyZWV0cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVSb3V0ZVBhdGgoXG4gIHN0YXJ0SWQ6IHN0cmluZyxcbiAgZ29hbElkOiBzdHJpbmcsXG4gIHVzZUJhY2tyb2FkczogYm9vbGVhbixcbiAgYmxvY2tlZEVkZ2VJZHM6IFNldDxzdHJpbmc+LFxuKTogc3RyaW5nW10ge1xuICBjb25zdCBkaXN0OiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG4gIGNvbnN0IHByZXY6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bGw+ID0ge307XG4gIGNvbnN0IHVudmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPihNQVBfTk9ERVMubWFwKChuKSA9PiBuLmlkKSk7XG5cbiAgZm9yIChjb25zdCBuIG9mIE1BUF9OT0RFUykge1xuICAgIGRpc3Rbbi5pZF0gPSBJbmZpbml0eTtcbiAgICBwcmV2W24uaWRdID0gbnVsbDtcbiAgfVxuICBkaXN0W3N0YXJ0SWRdID0gMDtcblxuICB3aGlsZSAodW52aXNpdGVkLnNpemUgPiAwKSB7XG4gICAgbGV0IGJlc3Q6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgaWQgb2YgdW52aXNpdGVkKSB7XG4gICAgICBpZiAoZGlzdFtpZF0gPCBiZXN0RCkge1xuICAgICAgICBiZXN0RCA9IGRpc3RbaWRdO1xuICAgICAgICBiZXN0ID0gaWQ7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghYmVzdCB8fCBiZXN0ID09PSBnb2FsSWQpIGJyZWFrO1xuICAgIHVudmlzaXRlZC5kZWxldGUoYmVzdCk7XG5cbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgUk9BRF9FREdFUykge1xuICAgICAgY29uc3QgbmV4dCA9IGVkZ2UuZnJvbSA9PT0gYmVzdCA/IGVkZ2UudG8gOiBlZGdlLnRvID09PSBiZXN0ID8gZWRnZS5mcm9tIDogbnVsbDtcbiAgICAgIGlmICghbmV4dCB8fCAhdW52aXNpdGVkLmhhcyhuZXh0KSkgY29udGludWU7XG5cbiAgICAgIGxldCB3ZWlnaHQgPSBlZGdlLmxlbmd0aDtcbiAgICAgIGlmICh1c2VCYWNrcm9hZHMpIHtcbiAgICAgICAgaWYgKGJsb2NrZWRFZGdlSWRzLmhhcyhlZGdlLmlkKSkge1xuICAgICAgICAgIHdlaWdodCAqPSAxNDtcbiAgICAgICAgfSBlbHNlIGlmIChlZGdlLmtpbmQgPT09ICdtYWluJykge1xuICAgICAgICAgIHdlaWdodCAqPSAyLjg7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgd2VpZ2h0ICo9IDAuODU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE1haW4gYXZlbnVlIG1vZGUgcHJlZmVycyBtYWluIGF2ZW51ZXNcbiAgICAgICAgd2VpZ2h0ICo9IGVkZ2Uua2luZCA9PT0gJ21haW4nID8gMC45IDogMS4zNTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWx0ID0gZGlzdFtiZXN0XSArIHdlaWdodDtcbiAgICAgIGlmIChhbHQgPCBkaXN0W25leHRdKSB7XG4gICAgICAgIGRpc3RbbmV4dF0gPSBhbHQ7XG4gICAgICAgIHByZXZbbmV4dF0gPSBiZXN0O1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHBhdGg6IHN0cmluZ1tdID0gW107XG4gIGxldCBjdXJyOiBzdHJpbmcgfCBudWxsID0gZ29hbElkO1xuICB3aGlsZSAoY3Vycikge1xuICAgIHBhdGgudW5zaGlmdChjdXJyKTtcbiAgICBjdXJyID0gcHJldltjdXJyXTtcbiAgfVxuICBpZiAocGF0aFswXSAhPT0gc3RhcnRJZCkgcmV0dXJuIFtzdGFydElkLCBnb2FsSWRdO1xuICByZXR1cm4gcGF0aDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBIaXN0b3JpY2FsTWlsZXN0b25lIHtcbiAgZGF5OiBudW1iZXI7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGRlc2NyaXB0aW9uOiBzdHJpbmc7XG4gIGR1cmF0aW9uOiBudW1iZXI7XG4gIGRlbWFuZE11bHRpcGxpZXI6IG51bWJlcjtcbiAgY29zdE11bHRpcGxpZXI6IG51bWJlcjtcbiAgYnJlYWtkb3duTXVsdGlwbGllcjogbnVtYmVyO1xuICBpc0FsZXJ0OiBib29sZWFuO1xufVxuXG5leHBvcnQgY29uc3QgSElTVE9SSUNBTF9NSUxFU1RPTkVTOiBIaXN0b3JpY2FsTWlsZXN0b25lW10gPSBbXG4gIHtcbiAgICBkYXk6IDMyLFxuICAgIGlkOiAndGF4aV9yZXZva2VkJyxcbiAgICB0aXRsZTogJ0NpdHkgUmV2b2tlcyBNaW5pbXVtLUZhcmUgVGF4aSBQZXJtaXRzIScsXG4gICAgZGVzY3JpcHRpb246ICdPZmZpY2lhbHMgYmFuIDEwXHUwMEEyIHNvbGlkYXJpdHkgY2Ficy4gUmlkZXIgZGVtYW5kIHN1cmdlcyBhdCBjaHVyY2ggaHVicyBcdTIwMTQgcGluIG1vcmUgY2FycG9vbCByb3V0ZXMhJyxcbiAgICBkdXJhdGlvbjogMjQsXG4gICAgZGVtYW5kTXVsdGlwbGllcjogMS4yOCxcbiAgICBjb3N0TXVsdGlwbGllcjogMS4wLFxuICAgIGJyZWFrZG93bk11bHRpcGxpZXI6IDEuMCxcbiAgICBpc0FsZXJ0OiB0cnVlLFxuICB9LFxuICB7XG4gICAgZGF5OiA4OCxcbiAgICBpZDogJ3BhdHJvbF9jcmFja2Rvd24nLFxuICAgIHRpdGxlOiAnUGF0cm9sIENoZWNrcG9pbnRzIG9uIE1haW4gQXZlbnVlcyEnLFxuICAgIGRlc2NyaXB0aW9uOiAnUGF0cm9scyBhcmUgZGVsYXlpbmcgdm9sdW50ZWVyIGNhcnMgb24gbWFpbiBzdHJlZXRzLiBDbGljayBjaGVja3BvaW50cyB0byBzY3JhbWJsZSByb3V0ZXMgb250byBiYWNrcm9hZHMuJyxcbiAgICBkdXJhdGlvbjogMjIsXG4gICAgZGVtYW5kTXVsdGlwbGllcjogMS4xLFxuICAgIGNvc3RNdWx0aXBsaWVyOiAxLjAsXG4gICAgYnJlYWtkb3duTXVsdGlwbGllcjogMS4wNSxcbiAgICBpc0FsZXJ0OiB0cnVlLFxuICB9LFxuICB7XG4gICAgZGF5OiAxNTUsXG4gICAgaWQ6ICdpbnN1cmFuY2VfY2FuY2VsZWQnLFxuICAgIHRpdGxlOiAnQXV0byBJbnN1cmFuY2UgUG9saWNpZXMgQ2FuY2VsZWQhJyxcbiAgICBkZXNjcmlwdGlvbjogJ0xvY2FsIGluc3VyZXJzIGRyb3Agdm9sdW50ZWVyIGRyaXZlcnMuIE9wZXJhdGluZyBjb3N0cyByaXNlIFx1MjAxNCBob3N0IGEgU3VuZGF5IFJhbGx5IHRvIGZ1bmQgdGhlIE1JQSBwb29sZWQgcG9saWN5IScsXG4gICAgZHVyYXRpb246IDI2LFxuICAgIGRlbWFuZE11bHRpcGxpZXI6IDEuMTIsXG4gICAgY29zdE11bHRpcGxpZXI6IDEuNDUsXG4gICAgYnJlYWtkb3duTXVsdGlwbGllcjogMS4wLFxuICAgIGlzQWxlcnQ6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBkYXk6IDIzMCxcbiAgICBpZDogJ3N1bW1lcl93ZWFyJyxcbiAgICB0aXRsZTogJ0FsYWJhbWEgU3VtbWVyIEhlYXQgJiBIZWF2eSBUaXJlIFdlYXInLFxuICAgIGRlc2NyaXB0aW9uOiAnMzAwKyB2b2x1bnRlZXIgdmVoaWNsZXMgYXJlIHJhY2tpbmcgdXAgbWlsZXMuIFJ1biBNaWRuaWdodCBTdXBwbHkgUnVucyBhbmQga2VlcCB0aGUgTWVjaGFuaWMgVmFuIHJlYWR5IScsXG4gICAgZHVyYXRpb246IDI0LFxuICAgIGRlbWFuZE11bHRpcGxpZXI6IDEuMTgsXG4gICAgY29zdE11bHRpcGxpZXI6IDEuMSxcbiAgICBicmVha2Rvd25NdWx0aXBsaWVyOiAxLjQsXG4gICAgaXNBbGVydDogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIGRheTogMzE1LFxuICAgIGlkOiAnZmluYWxfc3RyZXRjaCcsXG4gICAgdGl0bGU6ICdTdXByZW1lIENvdXJ0IFJldmlldyBBaGVhZCBcdTIwMTQgSG9sZCBBYm92ZSA5MCUhJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NpdHkgYnVzIHJldmVudWVzIGFyZSBjb2xsYXBzaW5nLiBLZWVwIGV2ZXJ5IGNodXJjaCBodWIgbW92aW5nIHRocm91Z2ggRGF5IDM4MSEnLFxuICAgIGR1cmF0aW9uOiAyNixcbiAgICBkZW1hbmRNdWx0aXBsaWVyOiAxLjI1LFxuICAgIGNvc3RNdWx0aXBsaWVyOiAxLjE1LFxuICAgIGJyZWFrZG93bk11bHRpcGxpZXI6IDEuMTUsXG4gICAgaXNBbGVydDogZmFsc2UsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUk9VVEVfQ09MT1JTID0gW1xuICAweDFkMzU1NywgLy8gZGVlcCBuYXZ5XG4gIDB4YjgzYjJkLCAvLyB0ZXJyYWNvdHRhIGNyaW1zb25cbiAgMHgyZTZmNTYsIC8vIGZvcmVzdCBzYWdlXG4gIDB4Yjk3NzFmLCAvLyB3YXJtIG9jaHJlXG4gIDB4NmIzZjczLCAvLyBwbHVtIGlua1xuICAweDJiNmU4NCwgLy8gcml2ZXIgdGVhbFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdEJveWNvdHREYXRlKGRheTogbnVtYmVyKTogc3RyaW5nIHtcbiAgLy8gRGF5IDEgPSBEZWMgNSwgMTk1NTsgRGF5IDM4MSA9IERlYyAyMCwgMTk1NlxuICBjb25zdCBzdGFydCA9IG5ldyBEYXRlKERhdGUuVVRDKDE5NTUsIDExLCA1KSk7XG4gIHN0YXJ0LnNldFVUQ0RhdGUoc3RhcnQuZ2V0VVRDRGF0ZSgpICsgTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihkYXkpIC0gMSkpO1xuICBjb25zdCBtb250aHMgPSBbJ0pBTicsICdGRUInLCAnTUFSJywgJ0FQUicsICdNQVknLCAnSlVOJywgJ0pVTCcsICdBVUcnLCAnU0VQJywgJ09DVCcsICdOT1YnLCAnREVDJ107XG4gIHJldHVybiBgJHttb250aHNbc3RhcnQuZ2V0VVRDTW9udGgoKV19ICR7c3RhcnQuZ2V0VVRDRGF0ZSgpfSwgJHtzdGFydC5nZXRVVENGdWxsWWVhcigpfWA7XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIEFjdGl2ZVByZXNzdXJlRXZlbnQsXG4gIENoZWNrcG9pbnRTdGF0ZSxcbiAgQ2h1cmNoU3RhdGUsXG4gIEZsb2F0aW5nQ2FsbG91dCxcbiAgTWVjaGFuaWNWYW5TdGF0ZSxcbiAgUm91dGVTdGF0ZSxcbiAgU2NyZWVuU3RhdGUsXG4gIFNpbVNuYXBzaG90LFxuICBXYWdvblN0YXRlLFxuICBXYWxraW5nR3JvdXAsXG59IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgY29tcHV0ZVJvdXRlUGF0aCxcbiAgRURHRV9CWV9JRCxcbiAgZmluZEVkZ2VCZXR3ZWVuLFxuICBmb3JtYXRCb3ljb3R0RGF0ZSxcbiAgR0FSQUdFX1BPUyxcbiAgSElTVE9SSUNBTF9NSUxFU1RPTkVTLFxuICBNQVBfTk9ERVMsXG4gIE5PREVfQllfSUQsXG4gIFJPQURfRURHRVMsXG4gIFJPVVRFX0NPTE9SUyxcbn0gZnJvbSAnLi9tYXBEYXRhJztcbmltcG9ydCB0eXBlIHsgU2Z4TmFtZSB9IGZyb20gJy4vYXVkaW8nO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHNmeDogKG5hbWU6IFNmeE5hbWUsIHJhdGU/OiBudW1iZXIpID0+IHZvaWQ7XG4gIGNhbGxvdXQ6IChjOiBGbG9hdGluZ0NhbGxvdXQpID0+IHZvaWQ7XG4gIGJhbm5lcjogKHRpdGxlOiBzdHJpbmcsIGRlc2M6IHN0cmluZywgaXNBbGVydDogYm9vbGVhbikgPT4gdm9pZDtcbiAgcmFsbHlSaXBwbGU6ICgpID0+IHZvaWQ7XG4gIHN1cHBseVJpcHBsZTogKCkgPT4gdm9pZDtcbiAgc25hcHNob3Q6IChzbmFwOiBTaW1TbmFwc2hvdCkgPT4gdm9pZDtcbn1cblxuY29uc3QgV0FHT05fU1BSSVRFUzogQXJyYXk8J3dhZ29uX2Jhc2UnIHwgJ3dhZ29uX29jaHJlJyB8ICd3YWdvbl9idXJndW5keSc+ID0gW1xuICAnd2Fnb25fYmFzZScsXG4gICd3YWdvbl9vY2hyZScsXG4gICd3YWdvbl9idXJndW5keScsXG5dO1xuXG5leHBvcnQgY2xhc3MgQm95Y290dFNpbSBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIGRheSA9IDE7XG4gIHJlYWRvbmx5IG1heERheXMgPSAzODE7XG4gIHByaXZhdGUgZGF5QWNjdW0gPSAwO1xuICBwcml2YXRlIHJlYWRvbmx5IHNlY29uZHNQZXJEYXkgPSAwLjY1O1xuXG4gIGNvdmVyYWdlID0gOTY7XG4gIG1vbWVudHVtID0gMTAwO1xuICBmdWVsID0gODg7XG4gIHRpcmVzID0gODg7XG4gIGNhc2ggPSAxMjA7XG4gIHNjb3JlID0gMDtcbiAgdG90YWxSaWRlcnNTZXJ2ZWQgPSAwO1xuICBwcml2YXRlIGNvdmVyYWdlU2FtcGxlcyA9IDA7XG4gIHByaXZhdGUgY292ZXJhZ2VTdW0gPSAwO1xuXG4gIHBhdXNlZCA9IGZhbHNlO1xuICBzcGVlZE11bHRpcGxpZXIgPSAxO1xuICBtYXhGbGVldCA9IDEwO1xuXG4gIHJhbGx5Q29vbGRvd24gPSAwO1xuICBzdXBwbHlDb29sZG93biA9IDA7XG5cbiAgY2h1cmNoZXM6IE1hcDxzdHJpbmcsIENodXJjaFN0YXRlPiA9IG5ldyBNYXAoKTtcbiAgcm91dGVzOiBSb3V0ZVN0YXRlW10gPSBbXTtcbiAgd2Fnb25zOiBXYWdvblN0YXRlW10gPSBbXTtcbiAgY2hlY2twb2ludHM6IENoZWNrcG9pbnRTdGF0ZVtdID0gW107XG4gIHdhbGtlcnM6IFdhbGtpbmdHcm91cFtdID0gW107XG4gIG1lY2hhbmljOiBNZWNoYW5pY1ZhblN0YXRlO1xuXG4gIGFjdGl2ZUV2ZW50OiBBY3RpdmVQcmVzc3VyZUV2ZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdHJpZ2dlcmVkTWlsZXN0b25lcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gIHByaXZhdGUgbmV4dElkID0gMTtcbiAgcHJpdmF0ZSBjaGVja3BvaW50U3Bhd25UaW1lciA9IDE0O1xuICBwcml2YXRlIGJyZWFrZG93bkNoZWNrVGltZXIgPSAxMDtcbiAgcHJpdmF0ZSBsYXN0TWlsZXN0b25lRGF5ID0gMDtcbiAgcHJpdmF0ZSB1aUVtaXRBY2N1bSA9IDA7XG5cbiAgLy8gRGV0ZXJtaW5pc3RpYyBQUk5HIChNdWxiZXJyeTMyKSBzbyBzaW0oc2Vjb25kcykgaXMgcmVwZWF0YWJsZVxuICBwcml2YXRlIHJuZ1N0YXRlID0gMTk1NTEyMDU7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLm1lY2hhbmljID0ge1xuICAgICAgYWN0aXZlOiBmYWxzZSxcbiAgICAgIHRhcmdldFdhZ29uSWQ6IG51bGwsXG4gICAgICB4OiBHQVJBR0VfUE9TLngsXG4gICAgICB5OiBHQVJBR0VfUE9TLnksXG4gICAgICBhbmdsZTogMCxcbiAgICAgIGhvbWVYOiBHQVJBR0VfUE9TLngsXG4gICAgICBob21lWTogR0FSQUdFX1BPUy55LFxuICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgIHJlcGFpclByb2dyZXNzOiAwLFxuICAgIH07XG4gICAgdGhpcy5yZXNldFdvcmxkKCd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgbGV0IHQgPSAodGhpcy5ybmdTdGF0ZSArPSAweDZkMmI3OWY1KTtcbiAgICB0ID0gTWF0aC5pbXVsKHQgXiAodCA+Pj4gMTUpLCB0IHwgMSk7XG4gICAgdCBePSB0ICsgTWF0aC5pbXVsKHQgXiAodCA+Pj4gNyksIHQgfCA2MSk7XG4gICAgcmV0dXJuICgodCBeICh0ID4+PiAxNCkpID4+PiAwKSAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICByZXNldFdvcmxkKGluaXRpYWxTY3JlZW46IFNjcmVlblN0YXRlID0gJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDE5NTUxMjA1O1xuICAgIHRoaXMuc2NyZWVuID0gaW5pdGlhbFNjcmVlbjtcbiAgICB0aGlzLmRheSA9IDE7XG4gICAgdGhpcy5kYXlBY2N1bSA9IDA7XG4gICAgdGhpcy5jb3ZlcmFnZSA9IDk2O1xuICAgIHRoaXMubW9tZW50dW0gPSAxMDA7XG4gICAgdGhpcy5mdWVsID0gODg7XG4gICAgdGhpcy50aXJlcyA9IDg4O1xuICAgIHRoaXMuY2FzaCA9IDEyMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnRvdGFsUmlkZXJzU2VydmVkID0gMDtcbiAgICB0aGlzLmNvdmVyYWdlU2FtcGxlcyA9IDA7XG4gICAgdGhpcy5jb3ZlcmFnZVN1bSA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgdGhpcy5yYWxseUNvb2xkb3duID0gMDtcbiAgICB0aGlzLnN1cHBseUNvb2xkb3duID0gMDtcbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLnRyaWdnZXJlZE1pbGVzdG9uZXMuY2xlYXIoKTtcbiAgICB0aGlzLm5leHRJZCA9IDE7XG4gICAgdGhpcy5jaGVja3BvaW50U3Bhd25UaW1lciA9IDEzO1xuICAgIHRoaXMuYnJlYWtkb3duQ2hlY2tUaW1lciA9IDExO1xuICAgIHRoaXMubGFzdE1pbGVzdG9uZURheSA9IDE7XG5cbiAgICB0aGlzLmNodXJjaGVzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIE1BUF9OT0RFUykge1xuICAgICAgaWYgKG5vZGUua2luZCA9PT0gJ2NodXJjaCcpIHtcbiAgICAgICAgdGhpcy5jaHVyY2hlcy5zZXQobm9kZS5pZCwge1xuICAgICAgICAgIG5vZGVJZDogbm9kZS5pZCxcbiAgICAgICAgICB3YWl0aW5nUmlkZXJzOiAzICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDMpLFxuICAgICAgICAgIG1heFF1ZXVlOiAyMixcbiAgICAgICAgICBkZW1hbmRSYXRlOiAwLjI0ICsgdGhpcy5yYW5kKCkgKiAwLjA4LFxuICAgICAgICAgIHB1bHNlVGltZXI6IHRoaXMucmFuZCgpICogNixcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5yb3V0ZXMgPSBbXTtcbiAgICB0aGlzLndhZ29ucyA9IFtdO1xuICAgIHRoaXMuY2hlY2twb2ludHMgPSBbXTtcbiAgICB0aGlzLndhbGtlcnMgPSBbXTtcbiAgICB0aGlzLm1lY2hhbmljID0ge1xuICAgICAgYWN0aXZlOiBmYWxzZSxcbiAgICAgIHRhcmdldFdhZ29uSWQ6IG51bGwsXG4gICAgICB4OiBHQVJBR0VfUE9TLngsXG4gICAgICB5OiBHQVJBR0VfUE9TLnksXG4gICAgICBhbmdsZTogMCxcbiAgICAgIGhvbWVYOiBHQVJBR0VfUE9TLngsXG4gICAgICBob21lWTogR0FSQUdFX1BPUy55LFxuICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgIHJlcGFpclByb2dyZXNzOiAwLFxuICAgIH07XG5cbiAgICAvLyBTZWVkIDQgYWN0aXZlIHN0YXJ0ZXIgY2FycG9vbCByb3V0ZXMgc28gTW9udGdvbWVyeSBpcyBpbW1lZGlhdGVseSBhbGl2ZVxuICAgIHRoaXMuY3JlYXRlUm91dGVJbnRlcm5hbCgnaG9sdCcsICdkb3dudG93bicsIHRydWUpO1xuICAgIHRoaXMuY3JlYXRlUm91dGVJbnRlcm5hbCgnZGV4dGVyJywgJ2NhcGl0b2xfaGlsbCcsIHRydWUpO1xuICAgIHRoaXMuY3JlYXRlUm91dGVJbnRlcm5hbCgnZmlyc3RfYmFwdGlzdCcsICdtaWxsX2Rpc3RyaWN0JywgdHJ1ZSk7XG4gICAgdGhpcy5jcmVhdGVSb3V0ZUludGVybmFsKCdzdF9qdWRlJywgJ2Nsb3ZlcmRhbGUnLCB0cnVlKTtcblxuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gIH1cblxuICBzdGFydCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5yZXNldFdvcmxkKCdwbGF5aW5nJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkYXlfY2hpbWUnKTtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ2Jhbm5lcicsXG4gICAgICAgICdEYXkgMSBcdTIwMTQgTW9udGdvbWVyeSBCdXMgQm95Y290dCBCZWdpbnMhJyxcbiAgICAgICAgJ1BpbiByb3V0ZXMgZnJvbSBnbG93aW5nIENodXJjaCBIdWJzIHRvIFdvcmtwbGFjZXMuIEtlZXAgZGFpbHkgcmlkZXIgY292ZXJhZ2UgYXQgOTAlIG9yIGhpZ2hlciEnLFxuICAgICAgICBmYWxzZSxcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcmVzdGFydCgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0V29ybGQoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkYXlfY2hpbWUnKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAnYmFubmVyJyxcbiAgICAgICdOZXcgRGlzcGF0Y2ggQm9hcmQgUmVhZHknLFxuICAgICAgJ0Nvb3JkaW5hdGUgdm9sdW50ZWVyIHN0YXRpb24gd2Fnb25zIGFjcm9zcyBNb250Z29tZXJ5IGZvciAzODEgY29uc2VjdXRpdmUgZGF5cyEnLFxuICAgICAgZmFsc2UsXG4gICAgKTtcbiAgfVxuXG4gIHRvZ2dsZVBhdXNlKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5wYXVzZWQgPSAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncGluX2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdGhpcy5wYXVzZWQ7XG4gIH1cblxuICBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICB9XG5cbiAgdG9nZ2xlU3BlZWQoKTogbnVtYmVyIHtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IHRoaXMuc3BlZWRNdWx0aXBsaWVyID09PSAxID8gMiA6IDE7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncGluX2NsaWNrJywgdGhpcy5zcGVlZE11bHRpcGxpZXIgPT09IDIgPyAxLjE1IDogMC45NSk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdGhpcy5zcGVlZE11bHRpcGxpZXI7XG4gIH1cblxuICBwcml2YXRlIGdldEJsb2NrZWRFZGdlcygpOiBTZXQ8c3RyaW5nPiB7XG4gICAgcmV0dXJuIG5ldyBTZXQodGhpcy5jaGVja3BvaW50cy5tYXAoKGMpID0+IGMuZWRnZUlkKSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVJvdXRlSW50ZXJuYWwoY2h1cmNoSWQ6IHN0cmluZywgd29ya3BsYWNlSWQ6IHN0cmluZywgZnJlZVN0YXJ0ZXIgPSBmYWxzZSk6IFJvdXRlU3RhdGUgfCBudWxsIHtcbiAgICBjb25zdCBleGlzdGluZyA9IHRoaXMucm91dGVzLmZpbmQoXG4gICAgICAocikgPT4gci5jaHVyY2hJZCA9PT0gY2h1cmNoSWQgJiYgci53b3JrcGxhY2VJZCA9PT0gd29ya3BsYWNlSWQsXG4gICAgKTtcbiAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgIC8vIElmIHJvdXRlIGFscmVhZHkgZXhpc3RzLCB0cnkgYWRkaW5nIGFub3RoZXIgd2Fnb24gdG8gYm9vc3QgY2FwYWNpdHlcbiAgICAgIGlmICh0aGlzLndhZ29ucy5sZW5ndGggPCB0aGlzLm1heEZsZWV0KSB7XG4gICAgICAgIGNvbnN0IGNvc3QgPSBmcmVlU3RhcnRlciA/IDAgOiBNYXRoLnJvdW5kKDM1ICogdGhpcy5nZXRDb3N0TXVsdGlwbGllcigpKTtcbiAgICAgICAgaWYgKHRoaXMuY2FzaCA+PSBjb3N0KSB7XG4gICAgICAgICAgdGhpcy5jYXNoIC09IGNvc3Q7XG4gICAgICAgICAgdGhpcy5zcGF3bldhZ29uT25Sb3V0ZShleGlzdGluZyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzcGF0Y2gnKTtcbiAgICAgICAgICBjb25zdCBjTm9kZSA9IE5PREVfQllfSURbY2h1cmNoSWRdO1xuICAgICAgICAgIHRoaXMuZW1pdENhbGxvdXQoY05vZGUueCwgY05vZGUueSAtIDM0LCAnKzEgV0FHT04gQURERUQnLCAnIzJlNmY1NicpO1xuICAgICAgICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgICAgICAgcmV0dXJuIGV4aXN0aW5nO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBPdGhlcndpc2UgdG9nZ2xlIGJhY2tyb2FkcyBhcyBhIGhlbHBmdWwgYWN0aW9uXG4gICAgICB0aGlzLnRvZ2dsZVJvdXRlQmFja3JvYWRzKGV4aXN0aW5nLmlkKTtcbiAgICAgIHJldHVybiBleGlzdGluZztcbiAgICB9XG5cbiAgICBjb25zdCBjb2xvciA9IFJPVVRFX0NPTE9SU1t0aGlzLnJvdXRlcy5sZW5ndGggJSBST1VURV9DT0xPUlMubGVuZ3RoXTtcbiAgICBjb25zdCBwYXRoTm9kZXMgPSBjb21wdXRlUm91dGVQYXRoKGNodXJjaElkLCB3b3JrcGxhY2VJZCwgZmFsc2UsIHRoaXMuZ2V0QmxvY2tlZEVkZ2VzKCkpO1xuICAgIGNvbnN0IHJvdXRlOiBSb3V0ZVN0YXRlID0ge1xuICAgICAgaWQ6IGByb3V0ZV8ke3RoaXMubmV4dElkKyt9YCxcbiAgICAgIGNodXJjaElkLFxuICAgICAgd29ya3BsYWNlSWQsXG4gICAgICB1c2VCYWNrcm9hZHM6IGZhbHNlLFxuICAgICAgY29sb3IsXG4gICAgICBwYXRoTm9kZXMsXG4gICAgICB3YWdvbklkczogW10sXG4gICAgfTtcbiAgICB0aGlzLnJvdXRlcy5wdXNoKHJvdXRlKTtcblxuICAgIGlmIChmcmVlU3RhcnRlciB8fCB0aGlzLndhZ29ucy5sZW5ndGggPCB0aGlzLm1heEZsZWV0KSB7XG4gICAgICBjb25zdCBjb3N0ID0gZnJlZVN0YXJ0ZXIgPyAwIDogTWF0aC5yb3VuZCgzMCAqIHRoaXMuZ2V0Q29zdE11bHRpcGxpZXIoKSk7XG4gICAgICBpZiAoZnJlZVN0YXJ0ZXIgfHwgdGhpcy5jYXNoID49IGNvc3QpIHtcbiAgICAgICAgaWYgKCFmcmVlU3RhcnRlcikgdGhpcy5jYXNoIC09IGNvc3Q7XG4gICAgICAgIHRoaXMuc3Bhd25XYWdvbk9uUm91dGUocm91dGUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUmVhc3NpZ24gYSB3YWdvbiBmcm9tIGEgcm91dGUgd2l0aCAyKyB3YWdvbnMgaWYgcGxheWVyIGlzIG91dCBvZiBjYXNoXG4gICAgICAgIGNvbnN0IGRvbm9yID0gdGhpcy5yb3V0ZXMuZmluZCgocikgPT4gci5pZCAhPT0gcm91dGUuaWQgJiYgci53YWdvbklkcy5sZW5ndGggPiAxKTtcbiAgICAgICAgaWYgKGRvbm9yKSB7XG4gICAgICAgICAgY29uc3QgbW92ZWRJZCA9IGRvbm9yLndhZ29uSWRzLnBvcCgpITtcbiAgICAgICAgICBjb25zdCB3ID0gdGhpcy53YWdvbnMuZmluZCgod2cpID0+IHdnLmlkID09PSBtb3ZlZElkKTtcbiAgICAgICAgICBpZiAodykge1xuICAgICAgICAgICAgdy5yb3V0ZUlkID0gcm91dGUuaWQ7XG4gICAgICAgICAgICB3LnNlZ21lbnRJbmRleCA9IDA7XG4gICAgICAgICAgICB3LnNlZ21lbnRUID0gMDtcbiAgICAgICAgICAgIHcuc3RhdHVzID0gJ3RvX3dvcmtwbGFjZSc7XG4gICAgICAgICAgICByb3V0ZS53YWdvbklkcy5wdXNoKHcuaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBBbGxvdyBmcmVlIGRpc3BhdGNoIGlmIGZld2VyIHRoYW4gNiByb3V0ZXMgc28gcGxheWVyIGNhbiBhbHdheXMgY292ZXIgYWxsIDYgY2h1cmNoZXNcbiAgICAgICAgICBpZiAodGhpcy5yb3V0ZXMubGVuZ3RoIDw9IDYpIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25XYWdvbk9uUm91dGUocm91dGUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBGbGVldCBmdWxsOiByZWFzc2lnbiBmcm9tIGEgbXVsdGktd2Fnb24gcm91dGVcbiAgICAgIGNvbnN0IGRvbm9yID0gdGhpcy5yb3V0ZXMuZmluZCgocikgPT4gci5pZCAhPT0gcm91dGUuaWQgJiYgci53YWdvbklkcy5sZW5ndGggPiAxKTtcbiAgICAgIGlmIChkb25vcikge1xuICAgICAgICBjb25zdCBtb3ZlZElkID0gZG9ub3Iud2Fnb25JZHMucG9wKCkhO1xuICAgICAgICBjb25zdCB3ID0gdGhpcy53YWdvbnMuZmluZCgod2cpID0+IHdnLmlkID09PSBtb3ZlZElkKTtcbiAgICAgICAgaWYgKHcpIHtcbiAgICAgICAgICB3LnJvdXRlSWQgPSByb3V0ZS5pZDtcbiAgICAgICAgICB3LnNlZ21lbnRJbmRleCA9IDA7XG4gICAgICAgICAgdy5zZWdtZW50VCA9IDA7XG4gICAgICAgICAgdy5zdGF0dXMgPSAndG9fd29ya3BsYWNlJztcbiAgICAgICAgICByb3V0ZS53YWdvbklkcy5wdXNoKHcuaWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFmcmVlU3RhcnRlcikge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzcGF0Y2gnKTtcbiAgICAgIGNvbnN0IGNOb2RlID0gTk9ERV9CWV9JRFtjaHVyY2hJZF07XG4gICAgICBjb25zdCB3Tm9kZSA9IE5PREVfQllfSURbd29ya3BsYWNlSWRdO1xuICAgICAgdGhpcy5lbWl0Q2FsbG91dChcbiAgICAgICAgKGNOb2RlLnggKyB3Tm9kZS54KSAqIDAuNSxcbiAgICAgICAgKGNOb2RlLnkgKyB3Tm9kZS55KSAqIDAuNSAtIDIwLFxuICAgICAgICAnUk9VVEUgUElOTkVEIScsXG4gICAgICAgICcjMWQzNTU3JyxcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICAgIH1cbiAgICByZXR1cm4gcm91dGU7XG4gIH1cblxuICBwaW5Sb3V0ZShjaHVyY2hJZDogc3RyaW5nLCB3b3JrcGxhY2VJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjTm9kZSA9IE5PREVfQllfSURbY2h1cmNoSWRdO1xuICAgIGNvbnN0IHdOb2RlID0gTk9ERV9CWV9JRFt3b3JrcGxhY2VJZF07XG4gICAgaWYgKCFjTm9kZSB8fCAhd05vZGUgfHwgY05vZGUua2luZCAhPT0gJ2NodXJjaCcgfHwgd05vZGUua2luZCAhPT0gJ3dvcmtwbGFjZScpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5jcmVhdGVSb3V0ZUludGVybmFsKGNodXJjaElkLCB3b3JrcGxhY2VJZCwgZmFsc2UpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bldhZ29uT25Sb3V0ZShyb3V0ZTogUm91dGVTdGF0ZSk6IFdhZ29uU3RhdGUge1xuICAgIGNvbnN0IHN0YXJ0Tm9kZSA9IE5PREVfQllfSURbcm91dGUuY2h1cmNoSWRdO1xuICAgIGNvbnN0IG5leHROb2RlID0gTk9ERV9CWV9JRFtyb3V0ZS5wYXRoTm9kZXNbMV0gPz8gcm91dGUud29ya3BsYWNlSWRdO1xuICAgIGNvbnN0IHNwcml0ZUtleSA9IFdBR09OX1NQUklURVNbdGhpcy53YWdvbnMubGVuZ3RoICUgV0FHT05fU1BSSVRFUy5sZW5ndGhdO1xuICAgIGNvbnN0IHc6IFdhZ29uU3RhdGUgPSB7XG4gICAgICBpZDogYHdhZ29uXyR7dGhpcy5uZXh0SWQrK31gLFxuICAgICAgcm91dGVJZDogcm91dGUuaWQsXG4gICAgICBzcHJpdGVLZXksXG4gICAgICBzdGF0dXM6ICd0b193b3JrcGxhY2UnLFxuICAgICAgcGFzc2VuZ2VyczogNSxcbiAgICAgIGNhcGFjaXR5OiA3LFxuICAgICAgc2VnbWVudEluZGV4OiAwLFxuICAgICAgc2VnbWVudFQ6IChyb3V0ZS53YWdvbklkcy5sZW5ndGggKiAwLjM1KSAlIDAuNyxcbiAgICAgIHg6IHN0YXJ0Tm9kZS54LFxuICAgICAgeTogc3RhcnROb2RlLnksXG4gICAgICBhbmdsZTogTWF0aC5hdGFuMihuZXh0Tm9kZS55IC0gc3RhcnROb2RlLnksIG5leHROb2RlLnggLSBzdGFydE5vZGUueCksXG4gICAgICBkZWxheVRpbWVyOiAwLFxuICAgICAgYnJlYWtkb3duVGltZXI6IDAsXG4gICAgICByaWRlcnNXYWxrZWQ6IGZhbHNlLFxuICAgIH07XG4gICAgdGhpcy53YWdvbnMucHVzaCh3KTtcbiAgICByb3V0ZS53YWdvbklkcy5wdXNoKHcuaWQpO1xuICAgIHJldHVybiB3O1xuICB9XG5cbiAgcmVjcnVpdFdhZ29uKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IE1hdGgucm91bmQoNDAgKiB0aGlzLmdldENvc3RNdWx0aXBsaWVyKCkpO1xuICAgIGlmICh0aGlzLndhZ29ucy5sZW5ndGggPj0gdGhpcy5tYXhGbGVldCB8fCB0aGlzLmNhc2ggPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcsIDAuODUpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICAvLyBGaW5kIGJ1c2llc3QgY2h1cmNoIHdpdGhvdXQgZW5vdWdoIHdhZ29uc1xuICAgIGxldCBidXNpZXN0Q2h1cmNoOiBDaHVyY2hTdGF0ZSB8IG51bGwgPSBudWxsO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNodXJjaGVzLnZhbHVlcygpKSB7XG4gICAgICBpZiAoIWJ1c2llc3RDaHVyY2ggfHwgYy53YWl0aW5nUmlkZXJzID4gYnVzaWVzdENodXJjaC53YWl0aW5nUmlkZXJzKSB7XG4gICAgICAgIGJ1c2llc3RDaHVyY2ggPSBjO1xuICAgICAgfVxuICAgIH1cbiAgICBsZXQgdGFyZ2V0Um91dGUgPSB0aGlzLnJvdXRlcy5maW5kKChyKSA9PiByLmNodXJjaElkID09PSBidXNpZXN0Q2h1cmNoPy5ub2RlSWQpO1xuICAgIGlmICghdGFyZ2V0Um91dGUgJiYgYnVzaWVzdENodXJjaCkge1xuICAgICAgLy8gQXV0by1waW4gdG8gbmVhcmVzdCB3b3JrcGxhY2VcbiAgICAgIGNvbnN0IHdvcmtwbGFjZXMgPSBNQVBfTk9ERVMuZmlsdGVyKChuKSA9PiBuLmtpbmQgPT09ICd3b3JrcGxhY2UnKTtcbiAgICAgIGNvbnN0IGNOb2RlID0gTk9ERV9CWV9JRFtidXNpZXN0Q2h1cmNoLm5vZGVJZF07XG4gICAgICB3b3JrcGxhY2VzLnNvcnQoXG4gICAgICAgIChhLCBiKSA9PiBNYXRoLmh5cG90KGEueCAtIGNOb2RlLngsIGEueSAtIGNOb2RlLnkpIC0gTWF0aC5oeXBvdChiLnggLSBjTm9kZS54LCBiLnkgLSBjTm9kZS55KSxcbiAgICAgICk7XG4gICAgICB0aGlzLmNhc2ggLT0gY29zdDtcbiAgICAgIHRhcmdldFJvdXRlID0gdGhpcy5jcmVhdGVSb3V0ZUludGVybmFsKGJ1c2llc3RDaHVyY2gubm9kZUlkLCB3b3JrcGxhY2VzWzBdLmlkLCB0cnVlKSA/PyB1bmRlZmluZWQ7XG4gICAgICBpZiAodGFyZ2V0Um91dGUpIHtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlzcGF0Y2gnKTtcbiAgICAgICAgdGhpcy5lbWl0Q2FsbG91dChjTm9kZS54LCBjTm9kZS55IC0gMzYsICdORVcgVk9MVU5URUVSIFdBR09OIScsICcjMmU2ZjU2Jyk7XG4gICAgICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAoIXRhcmdldFJvdXRlKSB0YXJnZXRSb3V0ZSA9IHRoaXMucm91dGVzWzBdO1xuICAgIGlmICghdGFyZ2V0Um91dGUpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuY2FzaCAtPSBjb3N0O1xuICAgIHRoaXMuc3Bhd25XYWdvbk9uUm91dGUodGFyZ2V0Um91dGUpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Rpc3BhdGNoJyk7XG4gICAgY29uc3QgY05vZGUgPSBOT0RFX0JZX0lEW3RhcmdldFJvdXRlLmNodXJjaElkXTtcbiAgICB0aGlzLmVtaXRDYWxsb3V0KGNOb2RlLngsIGNOb2RlLnkgLSAzNiwgJysxIFZPTFVOVEVFUiBXQUdPTicsICcjMmU2ZjU2Jyk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHRvZ2dsZVJvdXRlQmFja3JvYWRzKHJvdXRlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHJvdXRlID0gdGhpcy5yb3V0ZXMuZmluZCgocikgPT4gci5pZCA9PT0gcm91dGVJZCk7XG4gICAgaWYgKCFyb3V0ZSkgcmV0dXJuIGZhbHNlO1xuICAgIHJvdXRlLnVzZUJhY2tyb2FkcyA9ICFyb3V0ZS51c2VCYWNrcm9hZHM7XG4gICAgcm91dGUucGF0aE5vZGVzID0gY29tcHV0ZVJvdXRlUGF0aChcbiAgICAgIHJvdXRlLmNodXJjaElkLFxuICAgICAgcm91dGUud29ya3BsYWNlSWQsXG4gICAgICByb3V0ZS51c2VCYWNrcm9hZHMsXG4gICAgICB0aGlzLmdldEJsb2NrZWRFZGdlcygpLFxuICAgICk7XG4gICAgLy8gUmVzZXQgd2Fnb24gc2VnbWVudCBpbmRpY2VzIHNhZmVseSB0byBtYXRjaCBuZXcgcGF0aCBsZW5ndGhcbiAgICBmb3IgKGNvbnN0IHdpZCBvZiByb3V0ZS53YWdvbklkcykge1xuICAgICAgY29uc3QgdyA9IHRoaXMud2Fnb25zLmZpbmQoKHdnKSA9PiB3Zy5pZCA9PT0gd2lkKTtcbiAgICAgIGlmICh3KSB7XG4gICAgICAgIHcuc2VnbWVudEluZGV4ID0gTWF0aC5taW4ody5zZWdtZW50SW5kZXgsIE1hdGgubWF4KDAsIHJvdXRlLnBhdGhOb2Rlcy5sZW5ndGggLSAyKSk7XG4gICAgICAgIHcuc2VnbWVudFQgPSAwO1xuICAgICAgICBpZiAody5zdGF0dXMgPT09ICdkZWxheWVkJykge1xuICAgICAgICAgIHcuc3RhdHVzID0gJ3RvX3dvcmtwbGFjZSc7XG4gICAgICAgICAgdy5kZWxheVRpbWVyID0gMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwaW5fY2xpY2snLCByb3V0ZS51c2VCYWNrcm9hZHMgPyAxLjE1IDogMC45Mik7XG4gICAgY29uc3QgbWlkSWR4ID0gTWF0aC5mbG9vcihyb3V0ZS5wYXRoTm9kZXMubGVuZ3RoIC8gMik7XG4gICAgY29uc3QgbWlkTm9kZSA9IE5PREVfQllfSURbcm91dGUucGF0aE5vZGVzW21pZElkeF1dO1xuICAgIHRoaXMuZW1pdENhbGxvdXQoXG4gICAgICBtaWROb2RlLngsXG4gICAgICBtaWROb2RlLnkgLSAyNCxcbiAgICAgIHJvdXRlLnVzZUJhY2tyb2FkcyA/ICdCQUNLUk9BRFMgREVUT1VSIScgOiAnTUFJTiBBVkVOVUUnLFxuICAgICAgcm91dGUudXNlQmFja3JvYWRzID8gJyMyZTZmNTYnIDogJyMxZDM1NTcnLFxuICAgICk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHNjcmFtYmxlQXJvdW5kQ2hlY2twb2ludChjaGVja3BvaW50SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGNwID0gdGhpcy5jaGVja3BvaW50cy5maW5kKChjKSA9PiBjLmlkID09PSBjaGVja3BvaW50SWQpO1xuICAgIGlmICghY3ApIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGJsb2NrZWQgPSB0aGlzLmdldEJsb2NrZWRFZGdlcygpO1xuICAgIGxldCByZXJvdXRlZCA9IDA7XG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLnJvdXRlcykge1xuICAgICAgaWYgKHRoaXMucm91dGVVc2VzRWRnZShyb3V0ZSwgY3AuZWRnZUlkKSkge1xuICAgICAgICByb3V0ZS51c2VCYWNrcm9hZHMgPSB0cnVlO1xuICAgICAgICByb3V0ZS5wYXRoTm9kZXMgPSBjb21wdXRlUm91dGVQYXRoKHJvdXRlLmNodXJjaElkLCByb3V0ZS53b3JrcGxhY2VJZCwgdHJ1ZSwgYmxvY2tlZCk7XG4gICAgICAgIGZvciAoY29uc3Qgd2lkIG9mIHJvdXRlLndhZ29uSWRzKSB7XG4gICAgICAgICAgY29uc3QgdyA9IHRoaXMud2Fnb25zLmZpbmQoKHdnKSA9PiB3Zy5pZCA9PT0gd2lkKTtcbiAgICAgICAgICBpZiAodykge1xuICAgICAgICAgICAgdy5zZWdtZW50SW5kZXggPSAwO1xuICAgICAgICAgICAgdy5zZWdtZW50VCA9IDA7XG4gICAgICAgICAgICBpZiAody5zdGF0dXMgPT09ICdkZWxheWVkJykge1xuICAgICAgICAgICAgICB3LnN0YXR1cyA9ICd0b193b3JrcGxhY2UnO1xuICAgICAgICAgICAgICB3LmRlbGF5VGltZXIgPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXJvdXRlZCsrO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEV2ZW4gaWYgbm8gcm91dGUgY3VycmVudGx5IGNyb3NzZWQgaXQsIG1hcmsgY2hlY2twb2ludCBieXBhc3NlZCB2aXN1YWxseSBieSBzaG9ydGVuaW5nIGl0cyB0aW1lclxuICAgIGNwLnRpbWVMZWZ0ID0gTWF0aC5taW4oY3AudGltZUxlZnQsIDMuNSk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncGluX2NsaWNrJywgMS4yKTtcbiAgICB0aGlzLmVtaXRDYWxsb3V0KFxuICAgICAgY3AueCxcbiAgICAgIGNwLnkgLSAyOCxcbiAgICAgIHJlcm91dGVkID4gMCA/IGBTQ1JBTUJMRUQgJHtyZXJvdXRlZH0gUk9VVEUke3Jlcm91dGVkID4gMSA/ICdTJyA6ICcnfSFgIDogJ0JBQ0tST0FEUyBNQVJLRUQhJyxcbiAgICAgICcjMmU2ZjU2JyxcbiAgICApO1xuICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHJvdXRlVXNlc0VkZ2Uocm91dGU6IFJvdXRlU3RhdGUsIGVkZ2VJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCByb3V0ZS5wYXRoTm9kZXMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICBjb25zdCBlID0gZmluZEVkZ2VCZXR3ZWVuKHJvdXRlLnBhdGhOb2Rlc1tpXSwgcm91dGUucGF0aE5vZGVzW2kgKyAxXSk7XG4gICAgICBpZiAoZSAmJiBlLmlkID09PSBlZGdlSWQpIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBkZXBsb3lNZWNoYW5pYyh0YXJnZXRXYWdvbklkPzogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5tZWNoYW5pYy5hY3RpdmUgJiYgIXRoaXMubWVjaGFuaWMucmV0dXJuaW5nKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBicm9rZW4gPSB0YXJnZXRXYWdvbklkXG4gICAgICA/IHRoaXMud2Fnb25zLmZpbmQoKHcpID0+IHcuaWQgPT09IHRhcmdldFdhZ29uSWQgJiYgdy5zdGF0dXMgPT09ICdicm9rZW4nKVxuICAgICAgOiB0aGlzLndhZ29ucy5maW5kKCh3KSA9PiB3LnN0YXR1cyA9PT0gJ2Jyb2tlbicpO1xuXG4gICAgaWYgKCFicm9rZW4pIHtcbiAgICAgIHRoaXMuZW1pdENhbGxvdXQoR0FSQUdFX1BPUy54LCBHQVJBR0VfUE9TLnkgLSAyNiwgJ05PIEJSRUFLRE9XTlMnLCAnIzVhNGEzYScpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IGNvc3QgPSBNYXRoLnJvdW5kKDIwICogdGhpcy5nZXRDb3N0TXVsdGlwbGllcigpKTtcbiAgICBpZiAodGhpcy5jYXNoIDwgY29zdCkge1xuICAgICAgLy8gSWYgbG93IG9uIGNhc2gsIGxldCByaWRlcnMgd2FsayB0byBuZWFyZXN0IGNodXJjaCBodWIgYXV0b21hdGljYWxseSFcbiAgICAgIHRoaXMud2Fsa1JpZGVyc0Zyb21XYWdvbihicm9rZW4uaWQpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuY2FzaCAtPSBjb3N0O1xuICAgIHRoaXMubWVjaGFuaWMuYWN0aXZlID0gdHJ1ZTtcbiAgICB0aGlzLm1lY2hhbmljLnJldHVybmluZyA9IGZhbHNlO1xuICAgIHRoaXMubWVjaGFuaWMudGFyZ2V0V2Fnb25JZCA9IGJyb2tlbi5pZDtcbiAgICB0aGlzLm1lY2hhbmljLnJlcGFpclByb2dyZXNzID0gMDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXNwYXRjaCcsIDEuMSk7XG4gICAgdGhpcy5lbWl0Q2FsbG91dCh0aGlzLm1lY2hhbmljLngsIHRoaXMubWVjaGFuaWMueSAtIDI2LCAnTUVDSEFOSUMgVkFOIEVOIFJPVVRFIScsICcjYjgzYjJkJyk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHdhbGtSaWRlcnNGcm9tV2Fnb24od2Fnb25JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgdyA9IHRoaXMud2Fnb25zLmZpbmQoKHdnKSA9PiB3Zy5pZCA9PT0gd2Fnb25JZCAmJiB3Zy5zdGF0dXMgPT09ICdicm9rZW4nKTtcbiAgICBpZiAoIXcgfHwgdy5yaWRlcnNXYWxrZWQpIHJldHVybiBmYWxzZTtcblxuICAgIC8vIEZpbmQgbmVhcmVzdCBjaHVyY2ggaHViXG4gICAgbGV0IG5lYXJlc3RJZCA9ICdob2x0JztcbiAgICBsZXQgYmVzdEQgPSBJbmZpbml0eTtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgTUFQX05PREVTKSB7XG4gICAgICBpZiAobm9kZS5raW5kICE9PSAnY2h1cmNoJykgY29udGludWU7XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChub2RlLnggLSB3LngsIG5vZGUueSAtIHcueSk7XG4gICAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICAgIGJlc3REID0gZDtcbiAgICAgICAgbmVhcmVzdElkID0gbm9kZS5pZDtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgdGFyZ2V0ID0gTk9ERV9CWV9JRFtuZWFyZXN0SWRdO1xuICAgIHcucmlkZXJzV2Fsa2VkID0gdHJ1ZTtcbiAgICBjb25zdCBjb3VudCA9IE1hdGgubWF4KDIsIHcucGFzc2VuZ2Vycyk7XG4gICAgdy5wYXNzZW5nZXJzID0gMDtcblxuICAgIHRoaXMud2Fsa2Vycy5wdXNoKHtcbiAgICAgIGlkOiBgd2Fsa18ke3RoaXMubmV4dElkKyt9YCxcbiAgICAgIHg6IHcueCxcbiAgICAgIHk6IHcueSxcbiAgICAgIHRhcmdldE5vZGVJZDogbmVhcmVzdElkLFxuICAgICAgdGFyZ2V0WDogdGFyZ2V0LngsXG4gICAgICB0YXJnZXRZOiB0YXJnZXQueSxcbiAgICAgIGNvdW50LFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3Bpbl9jbGljaycsIDEuMDUpO1xuICAgIHRoaXMuZW1pdENhbGxvdXQody54LCB3LnkgLSAyNCwgYFJJREVSUyBXQUxLSU5HIFRPICR7dGFyZ2V0LnNob3J0TmFtZS50b1VwcGVyQ2FzZSgpfWAsICcjZDk4MjJiJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICB0cmlnZ2VyU3VuZGF5UmFsbHkoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5yYWxseUNvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHJhaXNlZCA9IDc1ICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDIwKTtcbiAgICB0aGlzLmNhc2ggKz0gcmFpc2VkO1xuICAgIHRoaXMubW9tZW50dW0gPSBNYXRoLm1pbigxMDAsIHRoaXMubW9tZW50dW0gKyAxNCk7XG4gICAgdGhpcy5jb3ZlcmFnZSA9IE1hdGgubWluKDEwMCwgdGhpcy5jb3ZlcmFnZSArIDIuNSk7XG4gICAgdGhpcy5yYWxseUNvb2xkb3duID0gMjI7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdyYWxseScpO1xuICAgIHRoaXMuZW1pdCgncmFsbHlSaXBwbGUnKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAnYmFubmVyJyxcbiAgICAgICdTdW5kYXkgQ2h1cmNoIFJhbGx5IScsXG4gICAgICBgTG9jYWwgcGFyaXNoaW9uZXJzIGNvbnRyaWJ1dGVkICQke3JhaXNlZH0gaW4gZW1lcmdlbmN5IGNhcnBvb2wgZnVuZHMgJiBib29zdGVkIGNvbW11bml0eSBtb3JhbGUhYCxcbiAgICAgIGZhbHNlLFxuICAgICk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHRyaWdnZXJNaWRuaWdodFN1cHBseSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN1cHBseUNvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvc3QgPSBNYXRoLnJvdW5kKDI1ICogdGhpcy5nZXRDb3N0TXVsdGlwbGllcigpKTtcbiAgICBpZiAodGhpcy5jYXNoIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnLCAwLjg1KTtcbiAgICAgIHRoaXMuZW1pdENhbGxvdXQoR0FSQUdFX1BPUy54LCBHQVJBR0VfUE9TLnkgLSAyNiwgYE5FRUQgJCR7Y29zdH0gQ0FTSGAsICcjYjgzYjJkJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuY2FzaCAtPSBjb3N0O1xuICAgIHRoaXMuZnVlbCA9IE1hdGgubWluKDEwMCwgdGhpcy5mdWVsICsgNDYpO1xuICAgIHRoaXMudGlyZXMgPSBNYXRoLm1pbigxMDAsIHRoaXMudGlyZXMgKyA0Nik7XG4gICAgdGhpcy5zdXBwbHlDb29sZG93biA9IDE2O1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3VwcGx5Jyk7XG4gICAgdGhpcy5lbWl0KCdzdXBwbHlSaXBwbGUnKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAnYmFubmVyJyxcbiAgICAgICdNaWRuaWdodCBDaHVyY2ggU3VwcGx5IFJ1biBDb21wbGV0ZSEnLFxuICAgICAgJ0Z1ZWwgYmFycmVscyBhbmQgc3BhcmUgdGlyZXMgZGlzdHJpYnV0ZWQgYWNyb3NzIE1vbnRnb21lcnkgZGlzcGF0Y2ggc3RhdGlvbnMuJyxcbiAgICAgIGZhbHNlLFxuICAgICk7XG4gICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0RGVtYW5kTXVsdGlwbGllcigpOiBudW1iZXIge1xuICAgIGNvbnN0IHByb2dyZXNzU2NhbGUgPSAxICsgKHRoaXMuZGF5IC8gdGhpcy5tYXhEYXlzKSAqIDAuNDU7XG4gICAgcmV0dXJuIHByb2dyZXNzU2NhbGUgKiAodGhpcy5hY3RpdmVFdmVudD8uZGVtYW5kTXVsdGlwbGllciA/PyAxKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q29zdE11bHRpcGxpZXIoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVFdmVudD8uY29zdE11bHRpcGxpZXIgPz8gMTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0QnJlYWtkb3duTXVsdGlwbGllcigpOiBudW1iZXIge1xuICAgIGNvbnN0IHRpcmVQZW5hbHR5ID0gdGhpcy50aXJlcyA8IDMwID8gMi4xIDogdGhpcy50aXJlcyA8IDU1ID8gMS4zNSA6IDEuMDtcbiAgICByZXR1cm4gdGlyZVBlbmFsdHkgKiAodGhpcy5hY3RpdmVFdmVudD8uYnJlYWtkb3duTXVsdGlwbGllciA/PyAxKTtcbiAgfVxuXG4gIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1pbigwLjEsIE1hdGgubWF4KDAsIHJhd0R0KSk7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAvLyBLZWVwIHdhZ29ucyBnZW50bHkgcm9sbGluZyBpbiB0aGUgYmFja2dyb3VuZCBvbiB0aGUgdGl0bGUgc2NyZWVuIGZvciBhIGxpdmUgd29ybGQhXG4gICAgICB0aGlzLnN0ZXBXYWdvbnNWaXN1YWxPbmx5KGNsYW1wZWQgKiAwLjc1KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIGNvbnN0IGR0ID0gY2xhbXBlZCAqIHRoaXMuc3BlZWRNdWx0aXBsaWVyO1xuXG4gICAgLy8gMS4gQWR2YW5jZSAzODEtZGF5IGJveWNvdHQgdGltZWxpbmVcbiAgICB0aGlzLmRheUFjY3VtICs9IGR0O1xuICAgIHdoaWxlICh0aGlzLmRheUFjY3VtID49IHRoaXMuc2Vjb25kc1BlckRheSAmJiB0aGlzLmRheSA8IHRoaXMubWF4RGF5cykge1xuICAgICAgdGhpcy5kYXlBY2N1bSAtPSB0aGlzLnNlY29uZHNQZXJEYXk7XG4gICAgICB0aGlzLmRheSArPSAxO1xuICAgICAgdGhpcy5vbkRheUFkdmFuY2VkKCk7XG4gICAgICBpZiAodGhpcy5kYXkgPj0gdGhpcy5tYXhEYXlzKSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG4gICAgICAgIHRoaXMuZW1pdFNuYXBzaG90KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBDb29sZG93bnMgJiBhY3RpdmUgcHJlc3N1cmUgZXZlbnRcbiAgICBpZiAodGhpcy5yYWxseUNvb2xkb3duID4gMCkgdGhpcy5yYWxseUNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5yYWxseUNvb2xkb3duIC0gZHQpO1xuICAgIGlmICh0aGlzLnN1cHBseUNvb2xkb3duID4gMCkgdGhpcy5zdXBwbHlDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuc3VwcGx5Q29vbGRvd24gLSBkdCk7XG4gICAgaWYgKHRoaXMuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQudGltZUxlZnQgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5hY3RpdmVFdmVudC50aW1lTGVmdCA8PSAwKSB7XG4gICAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFJpZGVyIGRlbWFuZCBhdCBjaHVyY2ggcGlja3VwIGh1YnNcbiAgICBjb25zdCBkZW1hbmRNdWx0ID0gdGhpcy5nZXREZW1hbmRNdWx0aXBsaWVyKCk7XG4gICAgbGV0IHRvdGFsV2FpdGluZyA9IDA7XG4gICAgbGV0IHRvdGFsTWF4ID0gMDtcbiAgICBmb3IgKGNvbnN0IGNodXJjaCBvZiB0aGlzLmNodXJjaGVzLnZhbHVlcygpKSB7XG4gICAgICBjaHVyY2gucHVsc2VUaW1lciArPSBkdDtcbiAgICAgIGNvbnN0IHNlcnZlZEJ5Um91dGVzID0gdGhpcy5yb3V0ZXMuZmlsdGVyKChyKSA9PiByLmNodXJjaElkID09PSBjaHVyY2gubm9kZUlkKS5sZW5ndGg7XG4gICAgICAvLyBVbnNlcnZlZCBodWJzIHN0aWxsIGdhdGhlciByaWRlcnMsIGVuY291cmFnaW5nIHBsYXllcnMgdG8gY29ubmVjdCBhbGwgNiBodWJzXG4gICAgICBjb25zdCByYXRlID0gY2h1cmNoLmRlbWFuZFJhdGUgKiBkZW1hbmRNdWx0ICogKHNlcnZlZEJ5Um91dGVzID09PSAwID8gMC42NSA6IDEuMCk7XG4gICAgICBjaHVyY2gud2FpdGluZ1JpZGVycyA9IE1hdGgubWluKGNodXJjaC5tYXhRdWV1ZSwgY2h1cmNoLndhaXRpbmdSaWRlcnMgKyByYXRlICogZHQpO1xuICAgICAgdG90YWxXYWl0aW5nICs9IGNodXJjaC53YWl0aW5nUmlkZXJzO1xuICAgICAgdG90YWxNYXggKz0gY2h1cmNoLm1heFF1ZXVlO1xuICAgIH1cblxuICAgIC8vIDQuIFNwYXduIFBhdHJvbCBDaGVja3BvaW50cyBwZXJpb2RpY2FsbHkgb24gTWFpbiBBdmVudWVzXG4gICAgdGhpcy5jaGVja3BvaW50U3Bhd25UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5jaGVja3BvaW50U3Bhd25UaW1lciA8PSAwICYmIHRoaXMuY2hlY2twb2ludHMubGVuZ3RoIDwgMikge1xuICAgICAgdGhpcy5zcGF3bkNoZWNrcG9pbnQoKTtcbiAgICAgIHRoaXMuY2hlY2twb2ludFNwYXduVGltZXIgPSBNYXRoLm1heCgxMSwgMjAgLSAodGhpcy5kYXkgLyB0aGlzLm1heERheXMpICogNyk7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSB0aGlzLmNoZWNrcG9pbnRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICB0aGlzLmNoZWNrcG9pbnRzW2ldLnRpbWVMZWZ0IC09IGR0O1xuICAgICAgaWYgKHRoaXMuY2hlY2twb2ludHNbaV0udGltZUxlZnQgPD0gMCkge1xuICAgICAgICB0aGlzLmNoZWNrcG9pbnRzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBPY2Nhc2lvbmFsIHdhZ29uIGJyZWFrZG93bnNcbiAgICB0aGlzLmJyZWFrZG93bkNoZWNrVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuYnJlYWtkb3duQ2hlY2tUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmJyZWFrZG93bkNoZWNrVGltZXIgPSBNYXRoLm1heCg3LCAxNSAvIHRoaXMuZ2V0QnJlYWtkb3duTXVsdGlwbGllcigpKTtcbiAgICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSB0aGlzLndhZ29ucy5maWx0ZXIoKHcpID0+IHcuc3RhdHVzID09PSAndG9fd29ya3BsYWNlJyB8fCB3LnN0YXR1cyA9PT0gJ3RvX2NodXJjaCcpO1xuICAgICAgY29uc3QgYnJva2VuQ291bnQgPSB0aGlzLndhZ29ucy5maWx0ZXIoKHcpID0+IHcuc3RhdHVzID09PSAnYnJva2VuJykubGVuZ3RoO1xuICAgICAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID4gMSAmJiBicm9rZW5Db3VudCA8IDIgJiYgdGhpcy5yYW5kKCkgPCAwLjU1KSB7XG4gICAgICAgIGNvbnN0IHBpY2tlZCA9IGNhbmRpZGF0ZXNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIGNhbmRpZGF0ZXMubGVuZ3RoKV07XG4gICAgICAgIHBpY2tlZC5zdGF0dXMgPSAnYnJva2VuJztcbiAgICAgICAgcGlja2VkLmJyZWFrZG93blRpbWVyID0gMDtcbiAgICAgICAgcGlja2VkLnJpZGVyc1dhbGtlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgICB0aGlzLmVtaXRDYWxsb3V0KHBpY2tlZC54LCBwaWNrZWQueSAtIDI2LCAnQlJFQUtET1dOISBTRU5EIE1FQ0hBTklDJywgJyNiODNiMmQnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBNb3ZlIHdhZ29ucyBhbG9uZyByb3V0ZXNcbiAgICB0aGlzLnN0ZXBXYWdvbnMoZHQpO1xuXG4gICAgLy8gNy4gTW92ZSBNb2JpbGUgTWVjaGFuaWMgVmFuXG4gICAgdGhpcy5zdGVwTWVjaGFuaWMoZHQpO1xuXG4gICAgLy8gOC4gTW92ZSB3YWxraW5nIHJpZGVycyBiYWNrIHRvIG5lYXJlc3QgY2h1cmNoIGh1YlxuICAgIHRoaXMuc3RlcFdhbGtlcnMoZHQpO1xuXG4gICAgLy8gOS4gVXBkYXRlIENvdmVyYWdlICYgQm95Y290dCBNb21lbnR1bVxuICAgIGNvbnN0IHF1ZXVlUmF0aW8gPSB0b3RhbFdhaXRpbmcgLyBNYXRoLm1heCgxLCB0b3RhbE1heCk7XG4gICAgY29uc3QgYnJva2VuUGVuYWx0eSA9IHRoaXMud2Fnb25zLmZpbHRlcigodykgPT4gdy5zdGF0dXMgPT09ICdicm9rZW4nKS5sZW5ndGggKiAzLjU7XG4gICAgY29uc3QgZnVlbFBlbmFsdHkgPSB0aGlzLmZ1ZWwgPCAxNSA/IDcgOiAwO1xuICAgIGNvbnN0IHRhcmdldENvdmVyYWdlID0gTWF0aC5tYXgoXG4gICAgICA0NSxcbiAgICAgIE1hdGgubWluKDEwMCwgMTAyIC0gcXVldWVSYXRpbyAqIDQyIC0gYnJva2VuUGVuYWx0eSAtIGZ1ZWxQZW5hbHR5KSxcbiAgICApO1xuICAgIHRoaXMuY292ZXJhZ2UgKz0gKHRhcmdldENvdmVyYWdlIC0gdGhpcy5jb3ZlcmFnZSkgKiBNYXRoLm1pbigxLCBkdCAqIDAuOSk7XG4gICAgdGhpcy5jb3ZlcmFnZVNhbXBsZXMrKztcbiAgICB0aGlzLmNvdmVyYWdlU3VtICs9IHRoaXMuY292ZXJhZ2U7XG5cbiAgICBpZiAodGhpcy5jb3ZlcmFnZSA+PSA5MCkge1xuICAgICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb21lbnR1bSArIGR0ICogMS40KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgc2hvcnRmYWxsID0gOTAgLSB0aGlzLmNvdmVyYWdlO1xuICAgICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWF4KDAsIHRoaXMubW9tZW50dW0gLSAoMS4yICsgc2hvcnRmYWxsICogMC4yOCkgKiBkdCk7XG4gICAgICBpZiAodGhpcy5tb21lbnR1bSA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnLCAwLjc1KTtcbiAgICAgICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDEwLiBFbWl0IHRocm90dGxlZCBVSSBzbmFwc2hvdHMgKH4xMiBIeilcbiAgICB0aGlzLnVpRW1pdEFjY3VtICs9IGNsYW1wZWQ7XG4gICAgaWYgKHRoaXMudWlFbWl0QWNjdW0gPj0gMC4wOCkge1xuICAgICAgdGhpcy51aUVtaXRBY2N1bSA9IDA7XG4gICAgICB0aGlzLmVtaXRTbmFwc2hvdCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25EYXlBZHZhbmNlZCgpOiB2b2lkIHtcbiAgICAvLyBHZW50bGUgZGFpbHkgY29tbXVuaXR5IHBsZWRnZXMgJiByZXNvdXJjZSB1cGtlZXBcbiAgICBpZiAodGhpcy5kYXkgJSA1ID09PSAwKSB7XG4gICAgICB0aGlzLmNhc2ggKz0gODtcbiAgICB9XG4gICAgaWYgKHRoaXMuZGF5IC0gdGhpcy5sYXN0TWlsZXN0b25lRGF5ID49IDUwKSB7XG4gICAgICB0aGlzLmxhc3RNaWxlc3RvbmVEYXkgPSB0aGlzLmRheTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RheV9jaGltZScpO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGhpc3RvcmljYWwgbWlsZXN0b25lc1xuICAgIGZvciAoY29uc3QgbSBvZiBISVNUT1JJQ0FMX01JTEVTVE9ORVMpIHtcbiAgICAgIGlmICh0aGlzLmRheSA+PSBtLmRheSAmJiAhdGhpcy50cmlnZ2VyZWRNaWxlc3RvbmVzLmhhcyhtLmlkKSkge1xuICAgICAgICB0aGlzLnRyaWdnZXJlZE1pbGVzdG9uZXMuYWRkKG0uaWQpO1xuICAgICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0ge1xuICAgICAgICAgIGlkOiBtLmlkLFxuICAgICAgICAgIHRpdGxlOiBtLnRpdGxlLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBtLmRlc2NyaXB0aW9uLFxuICAgICAgICAgIHRpbWVMZWZ0OiBtLmR1cmF0aW9uLFxuICAgICAgICAgIGRlbWFuZE11bHRpcGxpZXI6IG0uZGVtYW5kTXVsdGlwbGllcixcbiAgICAgICAgICBjb3N0TXVsdGlwbGllcjogbS5jb3N0TXVsdGlwbGllcixcbiAgICAgICAgICBicmVha2Rvd25NdWx0aXBsaWVyOiBtLmJyZWFrZG93bk11bHRpcGxpZXIsXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgbS5pc0FsZXJ0ID8gJ2FsZXJ0JyA6ICdkYXlfY2hpbWUnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdiYW5uZXInLCBtLnRpdGxlLCBtLmRlc2NyaXB0aW9uLCBtLmlzQWxlcnQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DaGVja3BvaW50KCk6IHZvaWQge1xuICAgIC8vIFBpY2sgYSBtYWluIGF2ZW51ZSBlZGdlIGN1cnJlbnRseSB1c2VkIGJ5IGF0IGxlYXN0IG9uZSBub24tYmFja3JvYWQgcm91dGVcbiAgICBjb25zdCB1c2VkTWFpbkVkZ2VzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMucm91dGVzKSB7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHIucGF0aE5vZGVzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBjb25zdCBlID0gZmluZEVkZ2VCZXR3ZWVuKHIucGF0aE5vZGVzW2ldLCByLnBhdGhOb2Rlc1tpICsgMV0pO1xuICAgICAgICBpZiAoZSAmJiBlLmtpbmQgPT09ICdtYWluJykgdXNlZE1haW5FZGdlcy5hZGQoZS5pZCk7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHBvb2wgPSB1c2VkTWFpbkVkZ2VzLnNpemUgPiAwXG4gICAgICA/IEFycmF5LmZyb20odXNlZE1haW5FZGdlcylcbiAgICAgIDogUk9BRF9FREdFUy5maWx0ZXIoKGUpID0+IGUua2luZCA9PT0gJ21haW4nKS5tYXAoKGUpID0+IGUuaWQpO1xuXG4gICAgY29uc3QgZXhpc3RpbmdFZGdlcyA9IG5ldyBTZXQodGhpcy5jaGVja3BvaW50cy5tYXAoKGMpID0+IGMuZWRnZUlkKSk7XG4gICAgY29uc3QgYXZhaWxhYmxlID0gcG9vbC5maWx0ZXIoKGlkKSA9PiAhZXhpc3RpbmdFZGdlcy5oYXMoaWQpKTtcbiAgICBpZiAoYXZhaWxhYmxlLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgZWRnZUlkID0gYXZhaWxhYmxlW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBhdmFpbGFibGUubGVuZ3RoKV07XG4gICAgY29uc3QgZWRnZSA9IEVER0VfQllfSURbZWRnZUlkXTtcbiAgICBjb25zdCBhID0gTk9ERV9CWV9JRFtlZGdlLmZyb21dO1xuICAgIGNvbnN0IGIgPSBOT0RFX0JZX0lEW2VkZ2UudG9dO1xuICAgIGNvbnN0IGNwOiBDaGVja3BvaW50U3RhdGUgPSB7XG4gICAgICBpZDogYGNwXyR7dGhpcy5uZXh0SWQrK31gLFxuICAgICAgZWRnZUlkLFxuICAgICAgeDogKGEueCArIGIueCkgKiAwLjUsXG4gICAgICB5OiAoYS55ICsgYi55KSAqIDAuNSxcbiAgICAgIHRpbWVMZWZ0OiAyNixcbiAgICAgIGZpbmVzSXNzdWVkOiAwLFxuICAgIH07XG4gICAgdGhpcy5jaGVja3BvaW50cy5wdXNoKGNwKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcsIDEuMDUpO1xuICAgIHRoaXMuZW1pdENhbGxvdXQoY3AueCwgY3AueSAtIDI4LCAnUEFUUk9MIENIRUNLUE9JTlQhIENMSUNLIFRPIFJFUk9VVEUnLCAnI2I4M2IyZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwV2Fnb25zVmlzdWFsT25seShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB3IG9mIHRoaXMud2Fnb25zKSB7XG4gICAgICBjb25zdCByb3V0ZSA9IHRoaXMucm91dGVzLmZpbmQoKHIpID0+IHIuaWQgPT09IHcucm91dGVJZCk7XG4gICAgICBpZiAoIXJvdXRlIHx8IHJvdXRlLnBhdGhOb2Rlcy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIHRoaXMuYWR2YW5jZVdhZ29uQWxvbmdQYXRoKHcsIHJvdXRlLCBkdCwgMTA1LCBmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwV2Fnb25zKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBmdWVsRmFjdG9yID0gdGhpcy5mdWVsIDw9IDIgPyAwLjQ1IDogdGhpcy5mdWVsIDwgMjAgPyAwLjcyIDogMS4wO1xuICAgIGNvbnN0IGJhc2VTcGVlZCA9IDEzMiAqIGZ1ZWxGYWN0b3I7XG5cbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YWdvbnMpIHtcbiAgICAgIGNvbnN0IHJvdXRlID0gdGhpcy5yb3V0ZXMuZmluZCgocikgPT4gci5pZCA9PT0gdy5yb3V0ZUlkKTtcbiAgICAgIGlmICghcm91dGUgfHwgcm91dGUucGF0aE5vZGVzLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xuXG4gICAgICBpZiAody5zdGF0dXMgPT09ICdicm9rZW4nKSB7XG4gICAgICAgIHcuYnJlYWtkb3duVGltZXIgKz0gZHQ7XG4gICAgICAgIC8vIEF1dG8td2FsayByaWRlcnMgYWZ0ZXIgOHMgaWYgcGxheWVyIGhhc24ndCBjbGlja2VkXG4gICAgICAgIGlmICh3LmJyZWFrZG93blRpbWVyID4gOCAmJiAhdy5yaWRlcnNXYWxrZWQpIHtcbiAgICAgICAgICB0aGlzLndhbGtSaWRlcnNGcm9tV2Fnb24ody5pZCk7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGlmICh3LnN0YXR1cyA9PT0gJ2RlbGF5ZWQnKSB7XG4gICAgICAgIHcuZGVsYXlUaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKHcuZGVsYXlUaW1lciA8PSAwKSB7XG4gICAgICAgICAgdy5zdGF0dXMgPSAndG9fd29ya3BsYWNlJztcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gR2VudGxlIGZ1ZWwgJiB0aXJlIHdlYXJcbiAgICAgIHRoaXMuZnVlbCA9IE1hdGgubWF4KDAsIHRoaXMuZnVlbCAtIDAuMTQgKiBkdCk7XG4gICAgICB0aGlzLnRpcmVzID0gTWF0aC5tYXgoMCwgdGhpcy50aXJlcyAtIDAuMTEgKiBkdCk7XG5cbiAgICAgIGNvbnN0IHNwZWVkID0gcm91dGUudXNlQmFja3JvYWRzID8gYmFzZVNwZWVkICogMC44OCA6IGJhc2VTcGVlZDtcbiAgICAgIHRoaXMuYWR2YW5jZVdhZ29uQWxvbmdQYXRoKHcsIHJvdXRlLCBkdCwgc3BlZWQsIHRydWUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZVdhZ29uQWxvbmdQYXRoKFxuICAgIHc6IFdhZ29uU3RhdGUsXG4gICAgcm91dGU6IFJvdXRlU3RhdGUsXG4gICAgZHQ6IG51bWJlcixcbiAgICBzcGVlZDogbnVtYmVyLFxuICAgIGdhbWVwbGF5OiBib29sZWFuLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBmb3J3YXJkID0gdy5zdGF0dXMgPT09ICd0b193b3JrcGxhY2UnO1xuICAgIGNvbnN0IG5vZGVzID0gZm9yd2FyZCA/IHJvdXRlLnBhdGhOb2RlcyA6IFsuLi5yb3V0ZS5wYXRoTm9kZXNdLnJldmVyc2UoKTtcbiAgICBjb25zdCBtYXhTZWcgPSBub2Rlcy5sZW5ndGggLSAyO1xuICAgIGlmICh3LnNlZ21lbnRJbmRleCA+IG1heFNlZykgdy5zZWdtZW50SW5kZXggPSBtYXhTZWc7XG5cbiAgICBjb25zdCBmcm9tTm9kZSA9IE5PREVfQllfSURbbm9kZXNbdy5zZWdtZW50SW5kZXhdXTtcbiAgICBjb25zdCB0b05vZGUgPSBOT0RFX0JZX0lEW25vZGVzW3cuc2VnbWVudEluZGV4ICsgMV1dO1xuICAgIGNvbnN0IHNlZ0xlbiA9IE1hdGgubWF4KDEsIE1hdGguaHlwb3QodG9Ob2RlLnggLSBmcm9tTm9kZS54LCB0b05vZGUueSAtIGZyb21Ob2RlLnkpKTtcblxuICAgIGNvbnN0IHByZXZUID0gdy5zZWdtZW50VDtcbiAgICB3LnNlZ21lbnRUICs9IChzcGVlZCAqIGR0KSAvIHNlZ0xlbjtcblxuICAgIC8vIENoZWNrIHBhdHJvbCBjaGVja3BvaW50IGNvbGxpc2lvbiBuZWFyIG1pZHBvaW50IG9mIGVkZ2VcbiAgICBpZiAoZ2FtZXBsYXkgJiYgcHJldlQgPCAwLjUgJiYgdy5zZWdtZW50VCA+PSAwLjUpIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSBmaW5kRWRnZUJldHdlZW4oZnJvbU5vZGUuaWQsIHRvTm9kZS5pZCk7XG4gICAgICBpZiAoZWRnZSkge1xuICAgICAgICBjb25zdCBjcCA9IHRoaXMuY2hlY2twb2ludHMuZmluZCgoYykgPT4gYy5lZGdlSWQgPT09IGVkZ2UuaWQpO1xuICAgICAgICBpZiAoY3ApIHtcbiAgICAgICAgICB3LnN0YXR1cyA9ICdkZWxheWVkJztcbiAgICAgICAgICB3LmRlbGF5VGltZXIgPSAzLjI7XG4gICAgICAgICAgY3AuZmluZXNJc3N1ZWQrKztcbiAgICAgICAgICBjb25zdCBmaW5lID0gODtcbiAgICAgICAgICB0aGlzLmNhc2ggPSBNYXRoLm1heCgwLCB0aGlzLmNhc2ggLSBmaW5lKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcsIDAuOTUpO1xuICAgICAgICAgIHRoaXMuZW1pdENhbGxvdXQoY3AueCwgY3AueSAtIDI0LCBgREVMQVlFRCEgLSQke2ZpbmV9IEZJTkVgLCAnI2I4M2IyZCcpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHcuc2VnbWVudFQgPj0gMSkge1xuICAgICAgdy5zZWdtZW50VCAtPSAxO1xuICAgICAgdy5zZWdtZW50SW5kZXggKz0gMTtcblxuICAgICAgaWYgKHcuc2VnbWVudEluZGV4ID49IG5vZGVzLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgdy5zZWdtZW50SW5kZXggPSAwO1xuICAgICAgICB3LnNlZ21lbnRUID0gMDtcblxuICAgICAgICBpZiAoZm9yd2FyZCkge1xuICAgICAgICAgIC8vIEFycml2ZWQgYXQgV29ya3BsYWNlIFx1MjAxNCBkcm9wIG9mZiByaWRlcnMhXG4gICAgICAgICAgaWYgKGdhbWVwbGF5ICYmIHcucGFzc2VuZ2VycyA+IDApIHtcbiAgICAgICAgICAgIGNvbnN0IGRlbGl2ZXJlZCA9IHcucGFzc2VuZ2VycztcbiAgICAgICAgICAgIHRoaXMudG90YWxSaWRlcnNTZXJ2ZWQgKz0gZGVsaXZlcmVkICogMTg7IC8vIHNjYWxlZCB0byByZXByZXNlbnQgNDAsMDAwIGRhaWx5IHJpZGVyc1xuICAgICAgICAgICAgdGhpcy5zY29yZSArPSBkZWxpdmVyZWQgKiAxMDtcbiAgICAgICAgICAgIHRoaXMuY2FzaCArPSAzO1xuICAgICAgICAgICAgdGhpcy5jb3ZlcmFnZSA9IE1hdGgubWluKDEwMCwgdGhpcy5jb3ZlcmFnZSArIDAuNjUpO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZHJvcG9mZicpO1xuICAgICAgICAgICAgdGhpcy5lbWl0Q2FsbG91dCh0b05vZGUueCwgdG9Ob2RlLnkgLSAzNCwgYCske2RlbGl2ZXJlZCAqIDE4fSBSSURFUlNgLCAnIzJlNmY1NicpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB3LnBhc3NlbmdlcnMgPSAwO1xuICAgICAgICAgIHcuc3RhdHVzID0gJ3RvX2NodXJjaCc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gUmV0dXJuZWQgdG8gQ2h1cmNoIEh1YiBcdTIwMTQgcGljayB1cCB3YWl0aW5nIHJpZGVycyFcbiAgICAgICAgICBjb25zdCBjaHVyY2ggPSB0aGlzLmNodXJjaGVzLmdldChyb3V0ZS5jaHVyY2hJZCk7XG4gICAgICAgICAgaWYgKGNodXJjaCAmJiBnYW1lcGxheSkge1xuICAgICAgICAgICAgY29uc3QgdGFrZSA9IE1hdGgubWluKHcuY2FwYWNpdHksIE1hdGguY2VpbChjaHVyY2gud2FpdGluZ1JpZGVycykpO1xuICAgICAgICAgICAgY2h1cmNoLndhaXRpbmdSaWRlcnMgPSBNYXRoLm1heCgwLCBjaHVyY2gud2FpdGluZ1JpZGVycyAtIHRha2UpO1xuICAgICAgICAgICAgdy5wYXNzZW5nZXJzID0gTWF0aC5tYXgoMiwgdGFrZSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHcucGFzc2VuZ2VycyA9IDU7XG4gICAgICAgICAgfVxuICAgICAgICAgIHcuc3RhdHVzID0gJ3RvX3dvcmtwbGFjZSc7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBjdXJOb2RlcyA9IHcuc3RhdHVzID09PSAndG9fd29ya3BsYWNlJyA/IHJvdXRlLnBhdGhOb2RlcyA6IFsuLi5yb3V0ZS5wYXRoTm9kZXNdLnJldmVyc2UoKTtcbiAgICBjb25zdCBzSWR4ID0gTWF0aC5taW4ody5zZWdtZW50SW5kZXgsIGN1ck5vZGVzLmxlbmd0aCAtIDIpO1xuICAgIGNvbnN0IGEgPSBOT0RFX0JZX0lEW2N1ck5vZGVzW3NJZHhdXTtcbiAgICBjb25zdCBiID0gTk9ERV9CWV9JRFtjdXJOb2Rlc1tzSWR4ICsgMV1dO1xuICAgIHcueCA9IGEueCArIChiLnggLSBhLngpICogdy5zZWdtZW50VDtcbiAgICB3LnkgPSBhLnkgKyAoYi55IC0gYS55KSAqIHcuc2VnbWVudFQ7XG4gICAgdy5hbmdsZSA9IE1hdGguYXRhbjIoYi55IC0gYS55LCBiLnggLSBhLngpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwTWVjaGFuaWMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLm1lY2hhbmljO1xuICAgIGlmICghbS5hY3RpdmUpIHJldHVybjtcblxuICAgIGNvbnN0IHNwZWVkID0gMjQwO1xuICAgIGlmICghbS5yZXR1cm5pbmcgJiYgbS50YXJnZXRXYWdvbklkKSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLndhZ29ucy5maW5kKCh3KSA9PiB3LmlkID09PSBtLnRhcmdldFdhZ29uSWQpO1xuICAgICAgaWYgKCF0YXJnZXQgfHwgdGFyZ2V0LnN0YXR1cyAhPT0gJ2Jyb2tlbicpIHtcbiAgICAgICAgbS5yZXR1cm5pbmcgPSB0cnVlO1xuICAgICAgICBtLnRhcmdldFdhZ29uSWQgPSBudWxsO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBkeCA9IHRhcmdldC54IC0gbS54O1xuICAgICAgY29uc3QgZHkgPSB0YXJnZXQueSAtIG0ueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoZGlzdCA+IDE0KSB7XG4gICAgICAgIG0uYW5nbGUgPSBNYXRoLmF0YW4yKGR5LCBkeCk7XG4gICAgICAgIG0ueCArPSAoZHggLyBkaXN0KSAqIHNwZWVkICogZHQ7XG4gICAgICAgIG0ueSArPSAoZHkgLyBkaXN0KSAqIHNwZWVkICogZHQ7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtLnJlcGFpclByb2dyZXNzICs9IGR0O1xuICAgICAgICBpZiAobS5yZXBhaXJQcm9ncmVzcyA+PSAxLjEpIHtcbiAgICAgICAgICB0YXJnZXQuc3RhdHVzID0gJ3RvX3dvcmtwbGFjZSc7XG4gICAgICAgICAgdGFyZ2V0LmJyZWFrZG93blRpbWVyID0gMDtcbiAgICAgICAgICB0YXJnZXQucmlkZXJzV2Fsa2VkID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy50aXJlcyA9IE1hdGgubWluKDEwMCwgdGhpcy50aXJlcyArIDYpO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3JlcGFpcicpO1xuICAgICAgICAgIHRoaXMuZW1pdENhbGxvdXQodGFyZ2V0LngsIHRhcmdldC55IC0gMjgsICdSRVBBSVJFRCBPTiBTSVRFIScsICcjMmU2ZjU2Jyk7XG4gICAgICAgICAgbS5yZXR1cm5pbmcgPSB0cnVlO1xuICAgICAgICAgIG0udGFyZ2V0V2Fnb25JZCA9IG51bGw7XG4gICAgICAgICAgdGhpcy5lbWl0U25hcHNob3QoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBkeCA9IG0uaG9tZVggLSBtLng7XG4gICAgICBjb25zdCBkeSA9IG0uaG9tZVkgLSBtLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPiAxMCkge1xuICAgICAgICBtLmFuZ2xlID0gTWF0aC5hdGFuMihkeSwgZHgpO1xuICAgICAgICBtLnggKz0gKGR4IC8gZGlzdCkgKiBzcGVlZCAqIGR0O1xuICAgICAgICBtLnkgKz0gKGR5IC8gZGlzdCkgKiBzcGVlZCAqIGR0O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbS54ID0gbS5ob21lWDtcbiAgICAgICAgbS55ID0gbS5ob21lWTtcbiAgICAgICAgbS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgbS5yZXR1cm5pbmcgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZXBXYWxrZXJzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3YWxrU3BlZWQgPSA1ODtcbiAgICBmb3IgKGxldCBpID0gdGhpcy53YWxrZXJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy53YWxrZXJzW2ldO1xuICAgICAgY29uc3QgZHggPSBnLnRhcmdldFggLSBnLng7XG4gICAgICBjb25zdCBkeSA9IGcudGFyZ2V0WSAtIGcueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoZGlzdCA8IDE2KSB7XG4gICAgICAgIGNvbnN0IGNodXJjaCA9IHRoaXMuY2h1cmNoZXMuZ2V0KGcudGFyZ2V0Tm9kZUlkKTtcbiAgICAgICAgaWYgKGNodXJjaCkge1xuICAgICAgICAgIGNodXJjaC53YWl0aW5nUmlkZXJzID0gTWF0aC5taW4oY2h1cmNoLm1heFF1ZXVlLCBjaHVyY2gud2FpdGluZ1JpZGVycyArIGcuY291bnQgKiAwLjUpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY292ZXJhZ2UgPSBNYXRoLm1pbigxMDAsIHRoaXMuY292ZXJhZ2UgKyAwLjgpO1xuICAgICAgICB0aGlzLndhbGtlcnMuc3BsaWNlKGksIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZy54ICs9IChkeCAvIGRpc3QpICogd2Fsa1NwZWVkICogZHQ7XG4gICAgICAgIGcueSArPSAoZHkgLyBkaXN0KSAqIHdhbGtTcGVlZCAqIGR0O1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZW1pdENhbGxvdXQoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnY2FsbG91dCcsIHsgaWQ6IHRoaXMubmV4dElkKyssIHgsIHksIHRleHQsIGNvbG9yIH0pO1xuICB9XG5cbiAgZ2V0U25hcHNob3QoKTogU2ltU25hcHNob3Qge1xuICAgIGNvbnN0IGF2Z0NvdmVyYWdlID1cbiAgICAgIHRoaXMuY292ZXJhZ2VTYW1wbGVzID4gMCA/IE1hdGgucm91bmQodGhpcy5jb3ZlcmFnZVN1bSAvIHRoaXMuY292ZXJhZ2VTYW1wbGVzKSA6IE1hdGgucm91bmQodGhpcy5jb3ZlcmFnZSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBkYXk6IHRoaXMuZGF5LFxuICAgICAgbWF4RGF5czogdGhpcy5tYXhEYXlzLFxuICAgICAgZGF0ZUxhYmVsOiBmb3JtYXRCb3ljb3R0RGF0ZSh0aGlzLmRheSksXG4gICAgICBjb3ZlcmFnZTogTWF0aC5yb3VuZCh0aGlzLmNvdmVyYWdlKSxcbiAgICAgIG1vbWVudHVtOiBNYXRoLnJvdW5kKHRoaXMubW9tZW50dW0pLFxuICAgICAgZnVlbDogTWF0aC5yb3VuZCh0aGlzLmZ1ZWwpLFxuICAgICAgdGlyZXM6IE1hdGgucm91bmQodGhpcy50aXJlcyksXG4gICAgICBjYXNoOiBNYXRoLnJvdW5kKHRoaXMuY2FzaCksXG4gICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSxcbiAgICAgIHRvdGFsUmlkZXJzU2VydmVkOiBNYXRoLnJvdW5kKHRoaXMudG90YWxSaWRlcnNTZXJ2ZWQpLFxuICAgICAgYXZnQ292ZXJhZ2UsXG4gICAgICBmbGVldENvdW50OiB0aGlzLndhZ29ucy5sZW5ndGgsXG4gICAgICBtYXhGbGVldDogdGhpcy5tYXhGbGVldCxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBzcGVlZE11bHRpcGxpZXI6IHRoaXMuc3BlZWRNdWx0aXBsaWVyLFxuICAgICAgcmFsbHlDb29sZG93bjogTWF0aC5jZWlsKHRoaXMucmFsbHlDb29sZG93biksXG4gICAgICBzdXBwbHlDb29sZG93bjogTWF0aC5jZWlsKHRoaXMuc3VwcGx5Q29vbGRvd24pLFxuICAgICAgbWVjaGFuaWNCdXN5OiB0aGlzLm1lY2hhbmljLmFjdGl2ZSAmJiAhdGhpcy5tZWNoYW5pYy5yZXR1cm5pbmcsXG4gICAgICBicm9rZW5Db3VudDogdGhpcy53YWdvbnMuZmlsdGVyKCh3KSA9PiB3LnN0YXR1cyA9PT0gJ2Jyb2tlbicpLmxlbmd0aCxcbiAgICAgIGNoZWNrcG9pbnRDb3VudDogdGhpcy5jaGVja3BvaW50cy5sZW5ndGgsXG4gICAgICBhY3RpdmVFdmVudDogdGhpcy5hY3RpdmVFdmVudCA/IHsgLi4udGhpcy5hY3RpdmVFdmVudCB9IDogbnVsbCxcbiAgICB9O1xuICB9XG5cbiAgZW1pdFNuYXBzaG90KCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc25hcHNob3QnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID1cbiAgfCAncGluX2NsaWNrJ1xuICB8ICdkaXNwYXRjaCdcbiAgfCAnZHJvcG9mZidcbiAgfCAnZGF5X2NoaW1lJ1xuICB8ICdhbGVydCdcbiAgfCAncmVwYWlyJ1xuICB8ICdyYWxseSdcbiAgfCAnc3VwcGx5J1xuICB8ICd2aWN0b3J5JztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnbW9udGdvbWVyeV9jYXJwb29sX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JveWNvdHRfdGhlbWUubXAzJyxcbiAgICAgIHBpbl9jbGljazogJ2Fzc2V0cy9hdWRpby9waW5fY2xpY2sud2F2JyxcbiAgICAgIGRpc3BhdGNoOiAnYXNzZXRzL2F1ZGlvL2Rpc3BhdGNoLndhdicsXG4gICAgICBkcm9wb2ZmOiAnYXNzZXRzL2F1ZGlvL2Ryb3BvZmYud2F2JyxcbiAgICAgIGRheV9jaGltZTogJ2Fzc2V0cy9hdWRpby9kYXlfY2hpbWUud2F2JyxcbiAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL2FsZXJ0LndhdicsXG4gICAgICByZXBhaXI6ICdhc3NldHMvYXVkaW8vcmVwYWlyLndhdicsXG4gICAgICByYWxseTogJ2Fzc2V0cy9hdWRpby9yYWxseS53YXYnLFxuICAgICAgc3VwcGx5OiAnYXNzZXRzL2F1ZGlvL3N1cHBseS53YXYnLFxuICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby92aWN0b3J5LndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheShuYW1lOiBTZnhOYW1lLCByYXRlID0gMS4wKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KG5hbWUsIHsgcmF0ZSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBCb3ljb3R0U2ltIH0gZnJvbSAnLi9zaW0nO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IFNpbVNuYXBzaG90IH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IEJveWNvdHRTaW07XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBiYW5uZXJUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBrZXlIYW5kbGVyOiAoZTogS2V5Ym9hcmRFdmVudCkgPT4gdm9pZDtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSBlbERheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF5JykhO1xuICBwcml2YXRlIGVsRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF0ZScpITtcbiAgcHJpdmF0ZSBlbENvdmVyYWdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jb3ZlcmFnZScpITtcbiAgcHJpdmF0ZSBlbENvdmVyYWdlRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY292ZXJhZ2UtZmlsbCcpITtcbiAgcHJpdmF0ZSBlbE1vbWVudHVtRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbW9tZW50dW0tZmlsbCcpITtcbiAgcHJpdmF0ZSBlbE1vbWVudHVtVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1tb21lbnR1bS12YWwnKSE7XG4gIHByaXZhdGUgZWxGdWVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mdWVsJykhO1xuICBwcml2YXRlIGVsVGlyZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRpcmVzJykhO1xuICBwcml2YXRlIGVsQ2FzaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2FzaCcpITtcbiAgcHJpdmF0ZSBlbFdhZ29ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2Fnb25zJykhO1xuXG4gIHByaXZhdGUgYnRuU3BlZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuTWVjaGFuaWMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1lY2hhbmljJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgbWV0YU1lY2hhbmljID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGEtbWVjaGFuaWMnKSE7XG4gIHByaXZhdGUgYnRuUmFsbHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJhbGx5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgbWV0YVJhbGx5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGEtcmFsbHknKSE7XG4gIHByaXZhdGUgYnRuU3VwcGx5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdXBwbHknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRhU3VwcGx5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGEtc3VwcGx5JykhO1xuICBwcml2YXRlIGJ0bkFkZFdhZ29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hZGQtd2Fnb24nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRhV2Fnb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0YS13YWdvbicpITtcblxuICBwcml2YXRlIGVsQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lcicpITtcbiAgcHJpdmF0ZSBlbEJhbm5lclRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LXRpdGxlJykhO1xuICBwcml2YXRlIGVsQmFubmVyRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1kZXNjJykhO1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZEtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQta2lja2VyJykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGVuZERheXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRheXMnKSE7XG4gIHByaXZhdGUgZW5kUmlkZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1yaWRlcnMnKSE7XG4gIHByaXZhdGUgZW5kQ292ZXJhZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWNvdmVyYWdlJykhO1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihzaW06IEJveWNvdHRTaW0sIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXIpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB0aGlzLmJpbmRCdXR0b25zKCk7XG5cbiAgICB0aGlzLmtleUhhbmRsZXIgPSAoZTogS2V5Ym9hcmRFdmVudCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5rZXkgPT09ICcxJykgdGhpcy5zaW0uZGVwbG95TWVjaGFuaWMoKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHRoaXMuc2ltLnRyaWdnZXJTdW5kYXlSYWxseSgpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICczJykgdGhpcy5zaW0udHJpZ2dlck1pZG5pZ2h0U3VwcGx5KCk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJzQnKSB0aGlzLnNpbS5yZWNydWl0V2Fnb24oKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnbScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy51cGRhdGVNdXRlSWNvbihtdXRlZCk7XG4gICAgICB9XG4gICAgfTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHRoaXMua2V5SGFuZGxlcik7XG5cbiAgICB0aGlzLnNpbS5vbignc25hcHNob3QnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMuc2ltLm9uKCdiYW5uZXInLCAodGl0bGUsIGRlc2MsIGlzQWxlcnQpID0+IHRoaXMuc2hvd0Jhbm5lcih0aXRsZSwgZGVzYywgaXNBbGVydCkpO1xuXG4gICAgdGhpcy51cGRhdGVNdXRlSWNvbih0aGlzLmF1ZGlvLmlzTXV0ZWQoKSk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRCdXR0b25zKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0QWN0aW9uID0gKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uc3RhcnQoKTtcbiAgICB9O1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEFjdGlvbik7XG5cbiAgICAvLyBBbHNvIGFsbG93IHRhcHBpbmcgYW55d2hlcmUgb24gdGl0bGUgYmFja2Ryb3AgdG8gc3RhcnRcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMudGl0bGVPdmVybGF5KSBzdGFydEFjdGlvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0ucmVzdGFydCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVNwZWVkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0udG9nZ2xlUGF1c2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVJY29uKG11dGVkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTWVjaGFuaWMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5kZXBsb3lNZWNoYW5pYygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SYWxseS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnRyaWdnZXJTdW5kYXlSYWxseSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TdXBwbHkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS50cmlnZ2VyTWlkbmlnaHRTdXBwbHkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQWRkV2Fnb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5yZWNydWl0V2Fnb24oKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTXV0ZUljb24obXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNVVRFJyA6ICdTRlgnO1xuICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dCYW5uZXIodGl0bGU6IHN0cmluZywgZGVzYzogc3RyaW5nLCBpc0FsZXJ0OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5lbEJhbm5lclRpdGxlLnRleHRDb250ZW50ID0gdGl0bGU7XG4gICAgdGhpcy5lbEJhbm5lckRlc2MudGV4dENvbnRlbnQgPSBkZXNjO1xuICAgIHRoaXMuZWxCYW5uZXIuY2xhc3NMaXN0LnRvZ2dsZSgnYWxlcnQnLCBpc0FsZXJ0KTtcbiAgICB0aGlzLmVsQmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcblxuICAgIGlmICh0aGlzLmJhbm5lclRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5iYW5uZXJUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy5iYW5uZXJUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5lbEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmJhbm5lclRpbWVvdXQgPSBudWxsO1xuICAgIH0sIDUyMDApO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoczogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICAvLyBSZXNpbGllbmNlIENvdW50ZXJcbiAgICBjb25zdCBwYWRkZWREYXkgPSBTdHJpbmcocy5kYXkpLnBhZFN0YXJ0KDMsICcwJyk7XG4gICAgdGhpcy5lbERheS50ZXh0Q29udGVudCA9IGBEQVkgJHtwYWRkZWREYXl9IC8gJHtzLm1heERheXN9YDtcbiAgICB0aGlzLmVsRGF0ZS50ZXh0Q29udGVudCA9IHMuZGF0ZUxhYmVsO1xuXG4gICAgLy8gRGFpbHkgUmlkZXIgQ292ZXJhZ2UgJiA5MCUgVGhyZXNob2xkXG4gICAgdGhpcy5lbENvdmVyYWdlLnRleHRDb250ZW50ID0gYCR7cy5jb3ZlcmFnZX0lYDtcbiAgICBjb25zdCBiZWxvd1RhcmdldCA9IHMuY292ZXJhZ2UgPCA5MDtcbiAgICB0aGlzLmVsQ292ZXJhZ2UuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgYmVsb3dUYXJnZXQpO1xuICAgIHRoaXMuZWxDb3ZlcmFnZUZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHMuY292ZXJhZ2UpKX0lYDtcbiAgICB0aGlzLmVsQ292ZXJhZ2VGaWxsLmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBiZWxvd1RhcmdldCk7XG5cbiAgICAvLyBCb3ljb3R0IE1vbWVudHVtXG4gICAgdGhpcy5lbE1vbWVudHVtRmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgcy5tb21lbnR1bSkpfSVgO1xuICAgIHRoaXMuZWxNb21lbnR1bVZhbC50ZXh0Q29udGVudCA9IGAke3MubW9tZW50dW19JWA7XG5cbiAgICAvLyBSZXNvdXJjZXNcbiAgICB0aGlzLmVsRnVlbC50ZXh0Q29udGVudCA9IFN0cmluZyhzLmZ1ZWwpO1xuICAgIHRoaXMuZWxGdWVsLmNsYXNzTGlzdC50b2dnbGUoJ2xvdycsIHMuZnVlbCA8IDI1KTtcblxuICAgIHRoaXMuZWxUaXJlcy50ZXh0Q29udGVudCA9IFN0cmluZyhzLnRpcmVzKTtcbiAgICB0aGlzLmVsVGlyZXMuY2xhc3NMaXN0LnRvZ2dsZSgnbG93Jywgcy50aXJlcyA8IDI1KTtcblxuICAgIHRoaXMuZWxDYXNoLnRleHRDb250ZW50ID0gYCQke3MuY2FzaH1gO1xuICAgIHRoaXMuZWxDYXNoLmNsYXNzTGlzdC50b2dnbGUoJ2xvdycsIHMuY2FzaCA8IDI1KTtcblxuICAgIHRoaXMuZWxXYWdvbnMudGV4dENvbnRlbnQgPSBgJHtzLmZsZWV0Q291bnR9LyR7cy5tYXhGbGVldH1gO1xuXG4gICAgLy8gVXRpbGl0eSBidXR0b25zXG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3Muc3BlZWRNdWx0aXBsaWVyfVx1MDBEN2A7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLnNwZWVkTXVsdGlwbGllciA+IDEpO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzLnBhdXNlZCA/ICdcdTI1QjYnIDogJ0lJJztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHMucGF1c2VkKTtcblxuICAgIC8vIEFjdGlvbiBCdXR0b25zXG4gICAgY29uc3QgY29zdE11bHQgPSBzLmFjdGl2ZUV2ZW50Py5jb3N0TXVsdGlwbGllciA/PyAxO1xuICAgIGNvbnN0IG1lY2hDb3N0ID0gTWF0aC5yb3VuZCgyMCAqIGNvc3RNdWx0KTtcbiAgICBjb25zdCBzdXBDb3N0ID0gTWF0aC5yb3VuZCgyNSAqIGNvc3RNdWx0KTtcbiAgICBjb25zdCB3YWdDb3N0ID0gTWF0aC5yb3VuZCg0MCAqIGNvc3RNdWx0KTtcblxuICAgIHRoaXMuYnRuTWVjaGFuaWMuZGlzYWJsZWQgPSBzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHMubWVjaGFuaWNCdXN5IHx8IHMuYnJva2VuQ291bnQgPT09IDA7XG4gICAgdGhpcy5idG5NZWNoYW5pYy5jbGFzc0xpc3QudG9nZ2xlKCd1cmdlbnQnLCBzLmJyb2tlbkNvdW50ID4gMCAmJiAhcy5tZWNoYW5pY0J1c3kpO1xuICAgIHRoaXMubWV0YU1lY2hhbmljLnRleHRDb250ZW50ID0gcy5tZWNoYW5pY0J1c3lcbiAgICAgID8gJ0VuIFJvdXRlLi4uJ1xuICAgICAgOiBzLmJyb2tlbkNvdW50ID4gMFxuICAgICAgICA/IGAkJHttZWNoQ29zdH0gXHUwMEI3ICR7cy5icm9rZW5Db3VudH0gU3RhbGxlZCFgXG4gICAgICAgIDogYCQke21lY2hDb3N0fSBcdTAwQjcgQWxsIENsZWFyYDtcblxuICAgIHRoaXMuYnRuUmFsbHkuZGlzYWJsZWQgPSBzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHMucmFsbHlDb29sZG93biA+IDA7XG4gICAgdGhpcy5tZXRhUmFsbHkudGV4dENvbnRlbnQgPVxuICAgICAgcy5yYWxseUNvb2xkb3duID4gMCA/IGBDb29sZG93biAke3MucmFsbHlDb29sZG93bn1zYCA6ICdSZWFkeSBcdTAwQjcgK0Nhc2ggJiBNb3JhbGUnO1xuXG4gICAgdGhpcy5idG5TdXBwbHkuZGlzYWJsZWQgPSBzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHMuc3VwcGx5Q29vbGRvd24gPiAwIHx8IHMuY2FzaCA8IHN1cENvc3Q7XG4gICAgdGhpcy5idG5TdXBwbHkuY2xhc3NMaXN0LnRvZ2dsZSgndXJnZW50JywgKHMuZnVlbCA8IDI1IHx8IHMudGlyZXMgPCAyNSkgJiYgcy5zdXBwbHlDb29sZG93biA9PT0gMCk7XG4gICAgdGhpcy5tZXRhU3VwcGx5LnRleHRDb250ZW50ID1cbiAgICAgIHMuc3VwcGx5Q29vbGRvd24gPiAwID8gYENvb2xkb3duICR7cy5zdXBwbHlDb29sZG93bn1zYCA6IGAkJHtzdXBDb3N0fSBcdTAwQjcgK0Z1ZWwgJiBUaXJlc2A7XG5cbiAgICB0aGlzLmJ0bkFkZFdhZ29uLmRpc2FibGVkID0gcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzLmZsZWV0Q291bnQgPj0gcy5tYXhGbGVldCB8fCBzLmNhc2ggPCB3YWdDb3N0O1xuICAgIHRoaXMubWV0YVdhZ29uLnRleHRDb250ZW50ID1cbiAgICAgIHMuZmxlZXRDb3VudCA+PSBzLm1heEZsZWV0ID8gJ0Z1bGwgRmxlZXQnIDogYCQke3dhZ0Nvc3R9IFx1MDBCNyArMSBDYXJwb29sYDtcblxuICAgIC8vIE92ZXJsYXlzIFx1MjAxNCBrZWVwIEhVRCBoaWRkZW4gYmVoaW5kIHRpdGxlIGFuZCBlbmQgbW9kYWxzIHNvIHNjcmVlbnMgc3RheSBjbGVhblxuICAgIGNvbnN0IGh1ZFJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvb3QnKTtcbiAgICBodWRSb290Py5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKTtcblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHMuc2NyZWVuICE9PSAndGl0bGUnKTtcblxuICAgIGNvbnN0IGlzRW5kID0gcy5zY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzRW5kKTtcbiAgICBpZiAoaXNFbmQpIHtcbiAgICAgIGlmIChzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gJ0RlY2VtYmVyIDIwLCAxOTU2IFx1MDBCNyBCcm93ZGVyIHYuIEdheWxlJztcbiAgICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICczODEgRGF5cyBTdXN0YWluZWQgXHUyMDE0IFZpY3RvcnkhJztcbiAgICAgICAgdGhpcy5lbmRTdW1tYXJ5LnRleHRDb250ZW50ID1cbiAgICAgICAgICAnWW91ciB2b2x1bnRlZXIgY2FycG9vbCBuZXR3b3JrIGtlcHQgTW9udGdvbWVyeSBtb3ZpbmcgZm9yIDM4MSBjb25zZWN1dGl2ZSBkYXlzLiBFY29ub21pYyBwcmVzc3VyZSBoZWxkIGZpcm0sIGFuZCBidXMgc2VncmVnYXRpb24gaGFzIGJlZW4gcnVsZWQgdW5jb25zdGl0dXRpb25hbCEnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSBgQm95Y290dCBJbnRlcnJ1cHRlZCBvbiBEYXkgJHtzLmRheX1gO1xuICAgICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0NhcnBvb2wgTmV0d29yayBPdmVyd2hlbG1lZCc7XG4gICAgICAgIHRoaXMuZW5kU3VtbWFyeS50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ0RhaWx5IHJpZGVyIGNvdmVyYWdlIHN0YXllZCBiZWxvdyA5MCUgdG9vIGxvbmcgYW5kIGJveWNvdHQgbW9tZW50dW0gZmFkZWQuIFJlb3JnYW5pemUgdGhlIGNodXJjaCBkaXNwYXRjaCBodWJzIGFuZCBrZWVwIGJhY2tyb2FkcyByZWFkeSEnO1xuICAgICAgfVxuICAgICAgdGhpcy5lbmREYXlzLnRleHRDb250ZW50ID0gYCR7cy5kYXl9IC8gJHtzLm1heERheXN9YDtcbiAgICAgIHRoaXMuZW5kUmlkZXJzLnRleHRDb250ZW50ID0gcy50b3RhbFJpZGVyc1NlcnZlZC50b0xvY2FsZVN0cmluZygpO1xuICAgICAgdGhpcy5lbmRDb3ZlcmFnZS50ZXh0Q29udGVudCA9IGAke3MuYXZnQ292ZXJhZ2V9JWA7XG4gICAgfVxuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHRoaXMua2V5SGFuZGxlcik7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBCb3ljb3R0U2ltIH0gZnJvbSAnLi4vc2ltJztcbmltcG9ydCB7XG4gIEdBUkFHRV9QT1MsXG4gIE1BUF9OT0RFUyxcbiAgTk9ERV9CWV9JRCxcbiAgUk9BRF9FREdFUyxcbiAgV09STERfSEVJR0hULFxuICBXT1JMRF9XSURUSCxcbn0gZnJvbSAnLi4vbWFwRGF0YSc7XG5pbXBvcnQgdHlwZSB7IEZsb2F0aW5nQ2FsbG91dCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEh1YlZpc3VhbCB7XG4gIG5vZGVJZDogc3RyaW5nO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHBpbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBiYWRnZUJnPzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFkZ2VUZXh0PzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBCb3ljb3R0U2ltO1xuXG4gIHByaXZhdGUgcm9hZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJvdXRlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZHJhZ0dyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdhbGtlckdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBodWJWaXN1YWxzOiBNYXA8c3RyaW5nLCBIdWJWaXN1YWw+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIHdhZ29uU3ByaXRlczogTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcj4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgY2hlY2twb2ludFNwcml0ZXM6IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIG1lY2hhbmljU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcblxuICBwcml2YXRlIHNlbGVjdGVkQ2h1cmNoSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBvaW50ZXJXb3JsZCA9IHsgeDogV09STERfV0lEVEggKiAwLjUsIHk6IFdPUkxEX0hFSUdIVCAqIDAuNSB9O1xuICBwcml2YXRlIHJpcHBsZXM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHI6IG51bWJlcjsgbWF4UjogbnVtYmVyOyBjb2xvcjogbnVtYmVyOyBhbHBoYTogbnVtYmVyIH0+ID0gW107XG5cbiAgcHJpdmF0ZSBib3VuZE9uUmVzaXplPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kT25DYWxsb3V0PzogKGM6IEZsb2F0aW5nQ2FsbG91dCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uUmFsbHk/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kT25TdXBwbHk/OiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogQm95Y290dFNpbSkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICB9XG5cbiAgaW5pdChkYXRhPzogeyBzaW0/OiBCb3ljb3R0U2ltIH0pOiB2b2lkIHtcbiAgICBpZiAoZGF0YT8uc2ltKSB0aGlzLnNpbSA9IGRhdGEuc2ltO1xuICAgIHRoaXMuc2VsZWN0ZWRDaHVyY2hJZCA9IG51bGw7XG4gICAgdGhpcy5odWJWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy53YWdvblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmNoZWNrcG9pbnRTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5yaXBwbGVzID0gW107XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbW9udGdvbWVyeV9tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL21vbnRnb21lcnlfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2Fnb25fYmFzZScsICdhc3NldHMvc3ByaXRlcy93YWdvbl9iYXNlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2Fnb25fb2NocmUnLCAnYXNzZXRzL3Nwcml0ZXMvd2Fnb25fb2NocmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YWdvbl9idXJndW5keScsICdhc3NldHMvc3ByaXRlcy93YWdvbl9idXJndW5keS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21lY2hhbmljX3ZhbicsICdhc3NldHMvc3ByaXRlcy9tZWNoYW5pY192YW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaHVyY2hfaHViJywgJ2Fzc2V0cy9zcHJpdGVzL2NodXJjaF9odWIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3b3JrcGxhY2VfaHViJywgJ2Fzc2V0cy9zcHJpdGVzL3dvcmtwbGFjZV9odWIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaGVja3BvaW50JywgJ2Fzc2V0cy9zcHJpdGVzL2NoZWNrcG9pbnQucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gMS4gTWlkLWNlbnR1cnkgcGFyY2htZW50IE1vbnRnb21lcnkgbWFwIGJhY2tkcm9wXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XSURUSCAqIDAuNSwgV09STERfSEVJR0hUICogMC41LCAnbW9udGdvbWVyeV9tYXAnKTtcbiAgICBiZy5zZXREaXNwbGF5U2l6ZShXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcbiAgICBiZy5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSB3YXJtIHBhcGVyIHZpZ25ldHRlIGZyYW1lXG4gICAgY29uc3QgZnJhbWUgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEpO1xuICAgIGZyYW1lLmxpbmVTdHlsZSg4LCAweDhiNjczOCwgMC41NSk7XG4gICAgZnJhbWUuc3Ryb2tlUmVjdCgxMCwgMTAsIFdPUkxEX1dJRFRIIC0gMjAsIFdPUkxEX0hFSUdIVCAtIDIwKTtcbiAgICBmcmFtZS5saW5lU3R5bGUoMiwgMHhjODk2M2UsIDAuNyk7XG4gICAgZnJhbWUuc3Ryb2tlUmVjdCgxOCwgMTgsIFdPUkxEX1dJRFRIIC0gMzYsIFdPUkxEX0hFSUdIVCAtIDM2KTtcblxuICAgIC8vIDIuIFJvYWQgbmV0d29yayBsYXllciAobWFpbiBhdmVudWVzICYgbmVpZ2hib3Job29kIGJhY2tyb2FkcylcbiAgICB0aGlzLnJvYWRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5kcmF3U3RhdGljUm9hZHMoKTtcblxuICAgIC8vIDMuIFBpbi1hbmQtc3RyaW5nIHJvdXRlIGxpbmVzIGxheWVyXG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcblxuICAgIC8vIDQuIERyYWcgcHJldmlldyBzdHJpbmcgJiByaXBwbGUgRlggbGF5ZXJzXG4gICAgdGhpcy5meEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLmRyYWdHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy53YWxrZXJHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTIpO1xuXG4gICAgLy8gNS4gQ2VudHJhbCBNSUEgR2FyYWdlIG1hcmtlclxuICAgIHRoaXMuZHJhd0dhcmFnZU1hcmtlcigpO1xuXG4gICAgLy8gNi4gR2xvd2luZyBDaHVyY2ggUGlja3VwIEh1YnMgJiBXb3JrcGxhY2UgRHJvcC1PZmYgUGluc1xuICAgIHRoaXMuY3JlYXRlSHViUGlucygpO1xuXG4gICAgLy8gNy4gTW9iaWxlIE1lY2hhbmljIFZhbiBzcHJpdGVcbiAgICB0aGlzLmNyZWF0ZU1lY2hhbmljU3ByaXRlKCk7XG5cbiAgICAvLyA4LiBJbnB1dCBoYW5kbGVycyAodGFwL2NsaWNrL2RyYWcgcm91dGVzLCBjbGljayBjaGVja3BvaW50cywgY2xpY2sgcm91dGVzKVxuICAgIHRoaXMuYmluZElucHV0KCk7XG5cbiAgICAvLyA5LiBTaW11bGF0aW9uIGV2ZW50IGhvb2tzXG4gICAgdGhpcy5ib3VuZE9uQ2FsbG91dCA9IChjOiBGbG9hdGluZ0NhbGxvdXQpID0+IHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYyk7XG4gICAgdGhpcy5ib3VuZE9uUmFsbHkgPSAoKSA9PiB7XG4gICAgICBmb3IgKGNvbnN0IG5vZGUgb2YgTUFQX05PREVTKSB7XG4gICAgICAgIGlmIChub2RlLmtpbmQgPT09ICdjaHVyY2gnKSB7XG4gICAgICAgICAgdGhpcy5yaXBwbGVzLnB1c2goeyB4OiBub2RlLngsIHk6IG5vZGUueSwgcjogMTYsIG1heFI6IDE1MCwgY29sb3I6IDB4ZTdiODVjLCBhbHBoYTogMC45IH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfTtcbiAgICB0aGlzLmJvdW5kT25TdXBwbHkgPSAoKSA9PiB7XG4gICAgICBmb3IgKGNvbnN0IG5vZGUgb2YgTUFQX05PREVTKSB7XG4gICAgICAgIGlmIChub2RlLmtpbmQgPT09ICdjaHVyY2gnKSB7XG4gICAgICAgICAgdGhpcy5yaXBwbGVzLnB1c2goeyB4OiBub2RlLngsIHk6IG5vZGUueSwgcjogMTYsIG1heFI6IDEzMCwgY29sb3I6IDB4M2E2YjRjLCBhbHBoYTogMC45IH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfTtcbiAgICB0aGlzLnNpbS5vbignY2FsbG91dCcsIHRoaXMuYm91bmRPbkNhbGxvdXQpO1xuICAgIHRoaXMuc2ltLm9uKCdyYWxseVJpcHBsZScsIHRoaXMuYm91bmRPblJhbGx5KTtcbiAgICB0aGlzLnNpbS5vbignc3VwcGx5UmlwcGxlJywgdGhpcy5ib3VuZE9uU3VwcGx5KTtcblxuICAgIC8vIDEwLiBSZXNwb25zaXZlIGNhbWVyYSBmcmFtaW5nXG4gICAgdGhpcy5maXRDYW1lcmEodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMuYm91bmRPblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5maXRDYW1lcmEoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kT25SZXNpemUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5ib3VuZE9uUmVzaXplKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5ib3VuZE9uUmVzaXplKTtcbiAgICAgIGlmICh0aGlzLmJvdW5kT25DYWxsb3V0KSB0aGlzLnNpbS5vZmYoJ2NhbGxvdXQnLCB0aGlzLmJvdW5kT25DYWxsb3V0KTtcbiAgICAgIGlmICh0aGlzLmJvdW5kT25SYWxseSkgdGhpcy5zaW0ub2ZmKCdyYWxseVJpcHBsZScsIHRoaXMuYm91bmRPblJhbGx5KTtcbiAgICAgIGlmICh0aGlzLmJvdW5kT25TdXBwbHkpIHRoaXMuc2ltLm9mZignc3VwcGx5UmlwcGxlJywgdGhpcy5ib3VuZE9uU3VwcGx5KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZml0Q2FtZXJhKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIC8vIExlYXZlIHN1YnRsZSB0b3AvYm90dG9tIHJvb20gZm9yIEhVRCBiYXJzIHdoaWxlIGtlZXBpbmcgbWFwIGx1c2ggJiBmdWxsXG4gICAgY29uc3QgdG9wUGFkID0gdmlld0ggPCA0ODAgPyA1NCA6IDc4O1xuICAgIGNvbnN0IGJvdFBhZCA9IHZpZXdIIDwgNDgwID8gNTQgOiA3MjtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyMDAsIHZpZXdIIC0gdG9wUGFkIC0gYm90UGFkKTtcbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgyODAsIHZpZXdXIC0gMTYpO1xuXG4gICAgY29uc3Qgem9vbVggPSBhdmFpbFcgLyBXT1JMRF9XSURUSDtcbiAgICBjb25zdCB6b29tWSA9IGF2YWlsSCAvIFdPUkxEX0hFSUdIVDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoTWF0aC5taW4oem9vbVgsIHpvb21ZKSAqIDEuMDMsIDAuMzUpO1xuXG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIICogMC41LCBXT1JMRF9IRUlHSFQgKiAwLjUgKyAodG9wUGFkIC0gYm90UGFkKSAqIDAuMjUpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U3RhdGljUm9hZHMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucm9hZEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIE5laWdoYm9yaG9vZCBiYWNrcm9hZHMgKHN1YnRsZSB3YXJtIGRhc2hlZCBzaWRlIHN0cmVldHMpXG4gICAgZm9yIChjb25zdCBlZGdlIG9mIFJPQURfRURHRVMpIHtcbiAgICAgIGlmIChlZGdlLmtpbmQgIT09ICdiYWNrcm9hZCcpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgYSA9IE5PREVfQllfSURbZWRnZS5mcm9tXTtcbiAgICAgIGNvbnN0IGIgPSBOT0RFX0JZX0lEW2VkZ2UudG9dO1xuICAgICAgdGhpcy5kcmF3RGFzaGVkTGluZShnLCBhLngsIGEueSwgYi54LCBiLnksIDEwLCA4LCA0LjUsIDB4NmI3ZjVlLCAwLjU1KTtcbiAgICB9XG5cbiAgICAvLyBNYWluIEF2ZW51ZXMgKHdhcm0gaW5rZWQgYm9yZGVycyArIGNyZWFtIGF2ZW51ZSBmaWxsKVxuICAgIGZvciAoY29uc3QgZWRnZSBvZiBST0FEX0VER0VTKSB7XG4gICAgICBpZiAoZWRnZS5raW5kICE9PSAnbWFpbicpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgYSA9IE5PREVfQllfSURbZWRnZS5mcm9tXTtcbiAgICAgIGNvbnN0IGIgPSBOT0RFX0JZX0lEW2VkZ2UudG9dO1xuICAgICAgZy5saW5lU3R5bGUoMTMsIDB4NWM0NjMxLCAwLjUpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGEueCwgYS55KTtcbiAgICAgIGcubGluZVRvKGIueCwgYi55KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBnLmxpbmVTdHlsZSg4LCAweGYyZTRjNiwgMC44NSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgZy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIGJyYXNzIGp1bmN0aW9uIHRhY2tzXG4gICAgZm9yIChjb25zdCBub2RlIG9mIE1BUF9OT0RFUykge1xuICAgICAgaWYgKG5vZGUua2luZCAhPT0gJ2p1bmN0aW9uJykgY29udGludWU7XG4gICAgICBnLmZpbGxTdHlsZSgweDhiNjczOCwgMC43KTtcbiAgICAgIGcuZmlsbENpcmNsZShub2RlLngsIG5vZGUueSwgNSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGY1ZWJkNiwgMC45KTtcbiAgICAgIGcuZmlsbENpcmNsZShub2RlLngsIG5vZGUueSwgMi4yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRMaW5lKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgeDI6IG51bWJlcixcbiAgICB5MjogbnVtYmVyLFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlcixcbiAgICBsaW5lV2lkdGg6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXIsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KHgyIC0geDEsIHkyIC0geTEpO1xuICAgIGNvbnN0IGR4ID0gKHgyIC0geDEpIC8gTWF0aC5tYXgoMSwgZGlzdCk7XG4gICAgY29uc3QgZHkgPSAoeTIgLSB5MSkgLyBNYXRoLm1heCgxLCBkaXN0KTtcbiAgICBnLmxpbmVTdHlsZShsaW5lV2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgbGV0IHBvcyA9IDA7XG4gICAgd2hpbGUgKHBvcyA8IGRpc3QpIHtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGRpc3QsIHBvcyArIGRhc2hMZW4pO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHgxICsgZHggKiBwb3MsIHkxICsgZHkgKiBwb3MpO1xuICAgICAgZy5saW5lVG8oeDEgKyBkeCAqIGVuZCwgeTEgKyBkeSAqIGVuZCk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIHBvcyArPSBkYXNoTGVuICsgZ2FwTGVuO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0dhcmFnZU1hcmtlcigpOiB2b2lkIHtcbiAgICBjb25zdCBjID0gdGhpcy5hZGQuY29udGFpbmVyKEdBUkFHRV9QT1MueCwgR0FSQUdFX1BPUy55KS5zZXREZXB0aCg2KTtcbiAgICBjb25zdCBkaXNjID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE4LCAweDI0MWMxNSwgMC43OCkuc2V0U3Ryb2tlU3R5bGUoMiwgMHhjODk2M2UpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnTUlBJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICBjb2xvcjogJyNmNWViZDYnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgYy5hZGQoW2Rpc2MsIHR4dF0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVIdWJQaW5zKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiBNQVBfTk9ERVMpIHtcbiAgICAgIGlmIChub2RlLmtpbmQgPT09ICdqdW5jdGlvbicpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaXNDaHVyY2ggPSBub2RlLmtpbmQgPT09ICdjaHVyY2gnO1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKG5vZGUueCwgbm9kZS55KS5zZXREZXB0aChpc0NodXJjaCA/IDEwIDogOSk7XG5cbiAgICAgIC8vIFdhcm0gZ2xvd2luZyBoYWxvIHVuZGVyIENodXJjaCBQaWNrdXAgSHVic1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkLmNpcmNsZShcbiAgICAgICAgMCxcbiAgICAgICAgMCxcbiAgICAgICAgaXNDaHVyY2ggPyAzNiA6IDMwLFxuICAgICAgICBpc0NodXJjaCA/IDB4ZTdiODVjIDogMHgyYTUyODIsXG4gICAgICAgIGlzQ2h1cmNoID8gMC4zMiA6IDAuMjIsXG4gICAgICApO1xuICAgICAgY29udGFpbmVyLmFkZChnbG93KTtcblxuICAgICAgY29uc3QgcGluID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIC0xNCwgaXNDaHVyY2ggPyAnY2h1cmNoX2h1YicgOiAnd29ya3BsYWNlX2h1YicpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjc1KVxuICAgICAgICAuc2V0U2NhbGUoaXNDaHVyY2ggPyAwLjI5IDogMC4yNyk7XG4gICAgICBjb250YWluZXIuYWRkKHBpbik7XG5cbiAgICAgIC8vIENyaXNwIG5hbWUgcmliYm9uIHVuZGVyIHBpblxuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgMjYsIGlzQ2h1cmNoID8gMTA0IDogMTEyLCAyMCwgaXNDaHVyY2ggPyAweDJiMWUxMiA6IDB4MTUyNTNiLCAwLjkpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4Yzg5NjNlKTtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjYsIG5vZGUuc2hvcnROYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY2ZTUnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBjb250YWluZXIuYWRkKFtsYWJlbEJnLCBsYWJlbF0pO1xuXG4gICAgICBsZXQgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYyB8IHVuZGVmaW5lZDtcbiAgICAgIGxldCBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0IHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKGlzQ2h1cmNoKSB7XG4gICAgICAgIGJhZGdlQmcgPSB0aGlzLmFkZC5jaXJjbGUoMjQsIC0zNiwgMTMsIDB4YjgzYjJkLCAxKS5zZXRTdHJva2VTdHlsZSgyLCAweGY1ZWJkNik7XG4gICAgICAgIGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMjQsIC0zNiwgJzQnLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICAgICAgY29udGFpbmVyLmFkZChbYmFkZ2VCZywgYmFkZ2VUZXh0XSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEdlbmVyb3VzIGludGVyYWN0aXZlIGhpdCB6b25lIGZvciBtb3VzZSAmIHRvdWNoXG4gICAgICBjb25zdCBoaXQgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIC00LCA0MiwgMHgwMDAwMDAsIDApXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBjb250YWluZXIuYWRkKGhpdCk7XG5cbiAgICAgIGhpdC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgICAgcG9pbnRlci5ldmVudD8uc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICBpZiAoaXNDaHVyY2gpIHtcbiAgICAgICAgICB0aGlzLnNlbGVjdGVkQ2h1cmNoSWQgPSBub2RlLmlkO1xuICAgICAgICAgIHRoaXMuc2ltLmVtaXQoJ3NmeCcsICdwaW5fY2xpY2snLCAxLjApO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc2VsZWN0ZWRDaHVyY2hJZCkge1xuICAgICAgICAgIHRoaXMuc2ltLnBpblJvdXRlKHRoaXMuc2VsZWN0ZWRDaHVyY2hJZCwgbm9kZS5pZCk7XG4gICAgICAgICAgdGhpcy5zZWxlY3RlZENodXJjaElkID0gbnVsbDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBDbGlja2luZyBhIHdvcmtwbGFjZSBmaXJzdCBzaG93cyBhIGdlbnRsZSBoaW50XG4gICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh7XG4gICAgICAgICAgICBpZDogMCxcbiAgICAgICAgICAgIHg6IG5vZGUueCxcbiAgICAgICAgICAgIHk6IG5vZGUueSAtIDQ0LFxuICAgICAgICAgICAgdGV4dDogJ1NFTEVDVCBBIENIVVJDSCBIVUIgRklSU1QnLFxuICAgICAgICAgICAgY29sb3I6ICcjMWQzNTU3JyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIGhpdC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgaWYgKCFpc0NodXJjaCAmJiB0aGlzLnNlbGVjdGVkQ2h1cmNoSWQpIHtcbiAgICAgICAgICB0aGlzLnNpbS5waW5Sb3V0ZSh0aGlzLnNlbGVjdGVkQ2h1cmNoSWQsIG5vZGUuaWQpO1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRDaHVyY2hJZCA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmh1YlZpc3VhbHMuc2V0KG5vZGUuaWQsIHtcbiAgICAgICAgbm9kZUlkOiBub2RlLmlkLFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIHBpbixcbiAgICAgICAgZ2xvdyxcbiAgICAgICAgYmFkZ2VCZyxcbiAgICAgICAgYmFkZ2VUZXh0LFxuICAgICAgICBsYWJlbCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTWVjaGFuaWNTcHJpdGUoKTogdm9pZCB7XG4gICAgY29uc3QgYyA9IHRoaXMuYWRkLmNvbnRhaW5lcihHQVJBR0VfUE9TLngsIEdBUkFHRV9QT1MueSkuc2V0RGVwdGgoMTUpO1xuICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuYWRkLmVsbGlwc2UoMiwgNSwgNDQsIDIyLCAweDFhMTIwYSwgMC4zMik7XG4gICAgLy8gVW5pZm9ybSBzY2FsZTogbWVjaGFuaWNfdmFuIGJvZHkgaXMgMjQ4cHggd2lkZSAtPiB0YXJnZXQgfjUwcHhcbiAgICBjb25zdCBpbWcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbWVjaGFuaWNfdmFuJykuc2V0U2NhbGUoNTAgLyAyNDgpO1xuICAgIGMuYWRkKFtzaGFkb3csIGltZ10pO1xuICAgIGMuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5tZWNoYW5pY1Nwcml0ZSA9IGM7XG4gIH1cblxuICBwcml2YXRlIGJpbmRJbnB1dCgpOiB2b2lkIHtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5wb2ludGVyV29ybGQueCA9IHAud29ybGRYO1xuICAgICAgdGhpcy5wb2ludGVyV29ybGQueSA9IHAud29ybGRZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocDogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkLnggPSBwLndvcmxkWDtcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkLnkgPSBwLndvcmxkWTtcbiAgICAgIGlmIChjdXJyZW50bHlPdmVyLmxlbmd0aCA+IDApIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgICAvLyBJZiBhIGNodXJjaCB3YXMgc2VsZWN0ZWQsIGNsZWFyIHNlbGVjdGlvbiBvbiBlbXB0eSBtYXAgY2xpY2tcbiAgICAgIGlmICh0aGlzLnNlbGVjdGVkQ2h1cmNoSWQpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZENodXJjaElkID0gbnVsbDtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBpZiBwbGF5ZXIgY2xpY2tlZCBuZWFyIGFuIGFjdGl2ZSByb3V0ZSBzdHJpbmcgdG8gdG9nZ2xlIEJhY2tyb2FkcyBEZXRvdXJcbiAgICAgIGNvbnN0IGhpdFJvdXRlSWQgPSB0aGlzLmZpbmRSb3V0ZU5lYXJQb2ludChwLndvcmxkWCwgcC53b3JsZFksIDIyKTtcbiAgICAgIGlmIChoaXRSb3V0ZUlkKSB7XG4gICAgICAgIHRoaXMuc2ltLnRvZ2dsZVJvdXRlQmFja3JvYWRzKGhpdFJvdXRlSWQpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kUm91dGVOZWFyUG9pbnQocHg6IG51bWJlciwgcHk6IG51bWJlciwgdGhyZXNob2xkOiBudW1iZXIpOiBzdHJpbmcgfCBudWxsIHtcbiAgICBsZXQgYmVzdElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdEQgPSB0aHJlc2hvbGQ7XG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMuc2ltLnJvdXRlcykge1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCByLnBhdGhOb2Rlcy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IE5PREVfQllfSURbci5wYXRoTm9kZXNbaV1dO1xuICAgICAgICBjb25zdCBiID0gTk9ERV9CWV9JRFtyLnBhdGhOb2Rlc1tpICsgMV1dO1xuICAgICAgICBjb25zdCBkID0gdGhpcy5wb2ludFRvU2VnbWVudERpc3QocHgsIHB5LCBhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICAgICAgYmVzdEQgPSBkO1xuICAgICAgICAgIGJlc3RJZCA9IHIuaWQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3RJZDtcbiAgfVxuXG4gIHByaXZhdGUgcG9pbnRUb1NlZ21lbnREaXN0KFxuICAgIHB4OiBudW1iZXIsXG4gICAgcHk6IG51bWJlcixcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgeDI6IG51bWJlcixcbiAgICB5MjogbnVtYmVyLFxuICApOiBudW1iZXIge1xuICAgIGNvbnN0IGR4ID0geDIgLSB4MTtcbiAgICBjb25zdCBkeSA9IHkyIC0geTE7XG4gICAgY29uc3QgbGVuU3EgPSBkeCAqIGR4ICsgZHkgKiBkeTtcbiAgICBpZiAobGVuU3EgPT09IDApIHJldHVybiBNYXRoLmh5cG90KHB4IC0geDEsIHB5IC0geTEpO1xuICAgIGNvbnN0IHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAoKHB4IC0geDEpICogZHggKyAocHkgLSB5MSkgKiBkeSkgLyBsZW5TcSkpO1xuICAgIHJldHVybiBNYXRoLmh5cG90KHB4IC0gKHgxICsgdCAqIGR4KSwgcHkgLSAoeTEgKyB0ICogZHkpKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoYzogRmxvYXRpbmdDYWxsb3V0KTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGMueCwgYy55LCBjLnRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjllYycsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogYy5jb2xvcixcbiAgICAgICAgcGFkZGluZzogeyB4OiA3LCB5OiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMzApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IGMueSAtIDM4LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTM1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGEgLyAxMDAwKTtcbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIHRoaXMucmVuZGVyUm91dGVzKCk7XG4gICAgdGhpcy5yZW5kZXJEcmFnU3RyaW5nKCk7XG4gICAgdGhpcy5yZW5kZXJSaXBwbGVzKGR0KTtcbiAgICB0aGlzLnN5bmNIdWJzKCk7XG4gICAgdGhpcy5zeW5jV2Fnb25zKCk7XG4gICAgdGhpcy5zeW5jQ2hlY2twb2ludHMoKTtcbiAgICB0aGlzLnN5bmNNZWNoYW5pYygpO1xuICAgIHRoaXMucmVuZGVyV2Fsa2VycygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSb3V0ZXMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucm91dGVHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGxldCBpZHggPSAwOyBpZHggPCB0aGlzLnNpbS5yb3V0ZXMubGVuZ3RoOyBpZHgrKykge1xuICAgICAgY29uc3QgciA9IHRoaXMuc2ltLnJvdXRlc1tpZHhdO1xuICAgICAgY29uc3Qgb2Zmc2V0ID0gKChpZHggJSAzKSAtIDEpICogMy41O1xuXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHIucGF0aE5vZGVzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBjb25zdCBhID0gTk9ERV9CWV9JRFtyLnBhdGhOb2Rlc1tpXV07XG4gICAgICAgIGNvbnN0IGIgPSBOT0RFX0JZX0lEW3IucGF0aE5vZGVzW2kgKyAxXV07XG5cbiAgICAgICAgaWYgKHIudXNlQmFja3JvYWRzKSB7XG4gICAgICAgICAgdGhpcy5kcmF3RGFzaGVkTGluZShcbiAgICAgICAgICAgIGcsXG4gICAgICAgICAgICBhLnggKyBvZmZzZXQsXG4gICAgICAgICAgICBhLnkgKyBvZmZzZXQsXG4gICAgICAgICAgICBiLnggKyBvZmZzZXQsXG4gICAgICAgICAgICBiLnkgKyBvZmZzZXQsXG4gICAgICAgICAgICAxMixcbiAgICAgICAgICAgIDcsXG4gICAgICAgICAgICA1LFxuICAgICAgICAgICAgMHgyZTZmNTYsXG4gICAgICAgICAgICAwLjksXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBXYXJtIHBpbi1hbmQtc3RyaW5nIGxvb2s6IHN1YnRsZSBzaGFkb3cgKyBicmFpZGVkIGNvbG9yZWQgY29yZFxuICAgICAgICAgIGcubGluZVN0eWxlKDcsIDB4MjQxYzE1LCAwLjIyKTtcbiAgICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICAgIGcubW92ZVRvKGEueCArIG9mZnNldCwgYS55ICsgb2Zmc2V0ICsgMik7XG4gICAgICAgICAgZy5saW5lVG8oYi54ICsgb2Zmc2V0LCBiLnkgKyBvZmZzZXQgKyAyKTtcbiAgICAgICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICAgIGcubGluZVN0eWxlKDQuNSwgci5jb2xvciwgMC45KTtcbiAgICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICAgIGcubW92ZVRvKGEueCArIG9mZnNldCwgYS55ICsgb2Zmc2V0KTtcbiAgICAgICAgICBnLmxpbmVUbyhiLnggKyBvZmZzZXQsIGIueSArIG9mZnNldCk7XG4gICAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRyYWdTdHJpbmcoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZHJhZ0dyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICBpZiAoIXRoaXMuc2VsZWN0ZWRDaHVyY2hJZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgY05vZGUgPSBOT0RFX0JZX0lEW3RoaXMuc2VsZWN0ZWRDaHVyY2hJZF07XG4gICAgaWYgKCFjTm9kZSkgcmV0dXJuO1xuXG4gICAgLy8gSGlnaGxpZ2h0IHNlbGVjdGVkIGNodXJjaCBodWIgd2l0aCBwdWxzaW5nIGJyYXNzIHJpbmdcbiAgICBnLmxpbmVTdHlsZSg0LCAweGU3Yjg1YywgMC45NSk7XG4gICAgZy5zdHJva2VDaXJjbGUoY05vZGUueCwgY05vZGUueSwgNDApO1xuXG4gICAgLy8gSGlnaGxpZ2h0IGFsbCBXb3JrcGxhY2UgZHJvcC1vZmYgdGFyZ2V0c1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiBNQVBfTk9ERVMpIHtcbiAgICAgIGlmIChub2RlLmtpbmQgPT09ICd3b3JrcGxhY2UnKSB7XG4gICAgICAgIGcubGluZVN0eWxlKDMsIDB4MWQzNTU3LCAwLjg1KTtcbiAgICAgICAgZy5zdHJva2VDaXJjbGUobm9kZS54LCBub2RlLnksIDM4KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEYXNoZWQgcGluLWFuZC1zdHJpbmcgcHJldmlldyB0byBwb2ludGVyXG4gICAgdGhpcy5kcmF3RGFzaGVkTGluZShcbiAgICAgIGcsXG4gICAgICBjTm9kZS54LFxuICAgICAgY05vZGUueSxcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkLngsXG4gICAgICB0aGlzLnBvaW50ZXJXb3JsZC55LFxuICAgICAgMTAsXG4gICAgICA3LFxuICAgICAgNCxcbiAgICAgIDB4Yzg5NjNlLFxuICAgICAgMC45NSxcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSaXBwbGVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5meEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5yaXBwbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBycCA9IHRoaXMucmlwcGxlc1tpXTtcbiAgICAgIHJwLnIgKz0gMTY1ICogZHQ7XG4gICAgICBycC5hbHBoYSA9IE1hdGgubWF4KDAsIDEgLSBycC5yIC8gcnAubWF4Uik7XG4gICAgICBpZiAocnAuciA+PSBycC5tYXhSKSB7XG4gICAgICAgIHRoaXMucmlwcGxlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgZy5saW5lU3R5bGUoNCwgcnAuY29sb3IsIHJwLmFscGhhKTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKHJwLngsIHJwLnksIHJwLnIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0h1YnMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5odWJWaXN1YWxzKSB7XG4gICAgICBjb25zdCBjaHVyY2ggPSB0aGlzLnNpbS5jaHVyY2hlcy5nZXQoaWQpO1xuICAgICAgaWYgKCFjaHVyY2gpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBjb3VudCA9IE1hdGguY2VpbChjaHVyY2gud2FpdGluZ1JpZGVycyk7XG4gICAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbihjaHVyY2gucHVsc2VUaW1lciAqIDMuMikgKiAwLjEyO1xuICAgICAgdmlzLmdsb3cuc2V0U2NhbGUocHVsc2UpO1xuXG4gICAgICAvLyBVcmdlbmN5IGNvbG9yIHNoaWZ0IGlmIHJpZGVycyBhcmUgcGlsaW5nIHVwXG4gICAgICBjb25zdCBjcm93ZGVkID0gY291bnQgPj0gMTM7XG4gICAgICB2aXMuZ2xvdy5zZXRGaWxsU3R5bGUoY3Jvd2RlZCA/IDB4YjgzYjJkIDogMHhlN2I4NWMsIGNyb3dkZWQgPyAwLjQ1IDogMC4zMik7XG5cbiAgICAgIGlmICh2aXMuYmFkZ2VCZyAmJiB2aXMuYmFkZ2VUZXh0KSB7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChTdHJpbmcoY291bnQpKTtcbiAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKGNyb3dkZWQgPyAweGI4M2IyZCA6IGNvdW50ID49IDggPyAweGQ5ODIyYiA6IDB4MmU2ZjU2KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNXYWdvbnMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldCh0aGlzLnNpbS53YWdvbnMubWFwKCh3KSA9PiB3LmlkKSk7XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByaXRlXSBvZiB0aGlzLndhZ29uU3ByaXRlcykge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBzcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLndhZ29uU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgdyBvZiB0aGlzLnNpbS53YWdvbnMpIHtcbiAgICAgIGxldCBjb250YWluZXIgPSB0aGlzLndhZ29uU3ByaXRlcy5nZXQody5pZCk7XG4gICAgICBpZiAoIWNvbnRhaW5lcikge1xuICAgICAgICBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIody54LCB3LnkpLnNldERlcHRoKDE0KTtcbiAgICAgICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgyLCA1LCA0MiwgMjAsIDB4MWExMjBhLCAwLjMpO1xuICAgICAgICAvLyBVbmlmb3JtIHNjYWxlIGJhc2VkIG9uIGNvcmUgYm9keSB3aWR0aCAoMjQ4cHgpIHNvIGFsbCAzIHdhZ29uIGNvbG9ycyBtYXRjaCAxOjFcbiAgICAgICAgY29uc3QgYm9keSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHcuc3ByaXRlS2V5KS5zZXRTY2FsZSg0OCAvIDI0OCk7XG4gICAgICAgIGNvbnN0IGFsZXJ0QmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KDAsIC0yNCwgJ1x1MjZBMCBGSVgnLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNiODNiMmQnLFxuICAgICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAyIH0sXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgICAgY29uc3QgaGl0ID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDI2LCAweDAwMDAwMCwgMCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgICBoaXQub24oJ3BvaW50ZXJkb3duJywgKHA6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgICAgcC5ldmVudD8uc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgICAgaWYgKHcuc3RhdHVzID09PSAnYnJva2VuJykge1xuICAgICAgICAgICAgaWYgKCF0aGlzLnNpbS5kZXBsb3lNZWNoYW5pYyh3LmlkKSkge1xuICAgICAgICAgICAgICB0aGlzLnNpbS53YWxrUmlkZXJzRnJvbVdhZ29uKHcuaWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnNpbS50b2dnbGVSb3V0ZUJhY2tyb2Fkcyh3LnJvdXRlSWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29udGFpbmVyLmFkZChbc2hhZG93LCBib2R5LCBhbGVydEJhZGdlLCBoaXRdKTtcbiAgICAgICAgY29udGFpbmVyLnNldERhdGEoJ2JvZHknLCBib2R5KTtcbiAgICAgICAgY29udGFpbmVyLnNldERhdGEoJ2FsZXJ0QmFkZ2UnLCBhbGVydEJhZGdlKTtcbiAgICAgICAgdGhpcy53YWdvblNwcml0ZXMuc2V0KHcuaWQsIGNvbnRhaW5lcik7XG4gICAgICB9XG5cbiAgICAgIGNvbnRhaW5lci5zZXRQb3NpdGlvbih3LngsIHcueSk7XG4gICAgICBjb25zdCBib2R5ID0gY29udGFpbmVyLmdldERhdGEoJ2JvZHknKSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgICBjb25zdCBiYWRnZSA9IGNvbnRhaW5lci5nZXREYXRhKCdhbGVydEJhZGdlJykgYXMgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAgICBib2R5LnNldFJvdGF0aW9uKHcuYW5nbGUpO1xuXG4gICAgICBpZiAody5zdGF0dXMgPT09ICdicm9rZW4nKSB7XG4gICAgICAgIGJhZGdlLnNldFRleHQoJ1x1MjZBMCBCUk9LRU4nKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICBib2R5LnNldFRpbnQoMHhmZmFhOTkpO1xuICAgICAgfSBlbHNlIGlmICh3LnN0YXR1cyA9PT0gJ2RlbGF5ZWQnKSB7XG4gICAgICAgIGJhZGdlLnNldFRleHQoJ1x1MjNGMyBERUxBWUVEJykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgYm9keS5zZXRUaW50KDB4ZmZlMDk5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBib2R5LmNsZWFyVGludCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0NoZWNrcG9pbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQodGhpcy5zaW0uY2hlY2twb2ludHMubWFwKChjKSA9PiBjLmlkKSk7XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByaXRlXSBvZiB0aGlzLmNoZWNrcG9pbnRTcHJpdGVzKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuY2hlY2twb2ludFNwcml0ZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGNwIG9mIHRoaXMuc2ltLmNoZWNrcG9pbnRzKSB7XG4gICAgICBsZXQgY29udGFpbmVyID0gdGhpcy5jaGVja3BvaW50U3ByaXRlcy5nZXQoY3AuaWQpO1xuICAgICAgaWYgKCFjb250YWluZXIpIHtcbiAgICAgICAgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKGNwLngsIGNwLnkpLnNldERlcHRoKDE2KTtcbiAgICAgICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzMiwgMHhiODNiMmQsIDAuMjgpLnNldFN0cm9rZVN0eWxlKDIsIDB4ZTA1MzQ0KTtcbiAgICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTIsICdjaGVja3BvaW50Jykuc2V0U2NhbGUoMC4yNCk7XG4gICAgICAgIGNvbnN0IHRhZyA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMCwgMjQsICdSRVJPVVRFJywge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnI2ZmZjZlNScsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjYjgzYjJkJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICAgIGNvbnN0IGhpdCA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzOCwgMHgwMDAwMDAsIDApLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgICAgaGl0Lm9uKCdwb2ludGVyZG93bicsIChwOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgICAgIHAuZXZlbnQ/LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICAgIHRoaXMuc2ltLnNjcmFtYmxlQXJvdW5kQ2hlY2twb2ludChjcC5pZCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnRhaW5lci5hZGQoW2hhbG8sIGltZywgdGFnLCBoaXRdKTtcbiAgICAgICAgdGhpcy5jaGVja3BvaW50U3ByaXRlcy5zZXQoY3AuaWQsIGNvbnRhaW5lcik7XG4gICAgICB9XG4gICAgICBjb250YWluZXIuc2V0UG9zaXRpb24oY3AueCwgY3AueSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jTWVjaGFuaWMoKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHRoaXMuc2ltLm1lY2hhbmljO1xuICAgIHRoaXMubWVjaGFuaWNTcHJpdGUuc2V0VmlzaWJsZShtLmFjdGl2ZSk7XG4gICAgaWYgKG0uYWN0aXZlKSB7XG4gICAgICB0aGlzLm1lY2hhbmljU3ByaXRlLnNldFBvc2l0aW9uKG0ueCwgbS55KTtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMubWVjaGFuaWNTcHJpdGUubGlzdFsxXSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgICBpbWcuc2V0Um90YXRpb24obS5hbmdsZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJXYWxrZXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndhbGtlckdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGdycCBvZiB0aGlzLnNpbS53YWxrZXJzKSB7XG4gICAgICBnLmZpbGxTdHlsZSgweGY1ZWJkNiwgMC45NSk7XG4gICAgICBnLmZpbGxDaXJjbGUoZ3JwLngsIGdycC55LCA3KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4MWQzNTU3LCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZShncnAueCAtIDMsIGdycC55LCAzLjIpO1xuICAgICAgZy5maWxsQ2lyY2xlKGdycC54ICsgMywgZ3JwLnkgLSAyLCAzLjIpO1xuICAgICAgZy5maWxsQ2lyY2xlKGdycC54LCBncnAueSArIDMsIDMuMik7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFBQVE7QUFFM0QsZUFBTztBQUFBLE1BQ1Q7QUFTQSxlQUFTLFdBQVcsU0FBUyxLQUFLO0FBQ2hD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QUFLO0FBQUEsTUFDckI7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLE1BQU07QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUFBLE1BQ0EsZUFBZTtBQUNiLGVBQU8sSUFBSSxtQkFBbUI7QUFBQSxNQUNoQztBQUFBLE1BQ0EsZ0JBQWdCO0FBQ2QsZUFBTyxJQUFJLHNCQUFzQjtBQUFBLE1BQ25DO0FBQUEsTUFDQSxpQkFBaUI7QUFDZixlQUFPLElBQUksZUFBZTtBQUFBLE1BQzVCO0FBQUEsSUFDRjtBQUdBLFdBQU8saUJBQWlCLGdCQUFnQixNQUFNO0FBQzVDLFVBQUksUUFBUTtBQUNaLFlBQU0sUUFBUTtBQUFBLElBQ2hCLENBQUM7QUFBQSxFQUNIO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiY05vZGUiLCAiUGhhc2VyIiwgImJvZHkiLCAiUGhhc2VyIl0KfQo=
