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

  // ../tmp/pf-build-phaser-shim-59Hxng/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-59Hxng/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/networkData.ts
  var START_YEAR = 1969;
  var VICTORY_YEAR = 1995;
  var NODE_CATALOG = [
    // 1969 Original 4 ARPANET IMP Nodes
    { id: "sri", label: "SRI", city: "Menlo Park, CA", nx: 0.168, ny: 0.395, kind: "imp", protocol: "NCP", unlockYear: 1969 },
    { id: "ucsb", label: "UCSB", city: "Santa Barbara, CA", nx: 0.188, ny: 0.505, kind: "imp", protocol: "NCP", unlockYear: 1969 },
    { id: "ucla", label: "UCLA", city: "Los Angeles, CA", nx: 0.242, ny: 0.58, kind: "imp", protocol: "NCP", unlockYear: 1969 },
    { id: "utah", label: "UTAH", city: "Salt Lake City, UT", nx: 0.325, ny: 0.395, kind: "imp", protocol: "NCP", unlockYear: 1969 },
    // 1971–1973 Early Expansion (NCP)
    { id: "cu", label: "BOULDER", city: "Boulder, CO", nx: 0.415, ny: 0.445, kind: "imp", protocol: "NCP", unlockYear: 1971 },
    { id: "uiuc", label: "UIUC", city: "Urbana, IL", nx: 0.615, ny: 0.405, kind: "imp", protocol: "NCP", unlockYear: 1972 },
    // 1974–1981 Incompatible Sub-Networks (CYCLADES East Coast & ALOHA South/Midwest)
    { id: "mit", label: "MIT/BBN", city: "Cambridge, MA", nx: 0.835, ny: 0.265, kind: "imp", protocol: "CYCLADES", unlockYear: 1974 },
    { id: "cmu", label: "CMU", city: "Pittsburgh, PA", nx: 0.735, ny: 0.365, kind: "imp", protocol: "CYCLADES", unlockYear: 1975 },
    { id: "utex", label: "UTEX", city: "Austin, TX", nx: 0.495, ny: 0.675, kind: "imp", protocol: "ALOHA", unlockYear: 1976 },
    { id: "gt", label: "GTECH", city: "Atlanta, GA", nx: 0.705, ny: 0.575, kind: "imp", protocol: "ALOHA", unlockYear: 1978 },
    { id: "nyu", label: "NYU", city: "New York, NY", nx: 0.805, ny: 0.325, kind: "hub", protocol: "CYCLADES", unlockYear: 1980 },
    // 1983–1995 Moore's Law & Personal Microcomputer Boom
    { id: "uw", label: "UW-SEA", city: "Seattle, WA", nx: 0.215, ny: 0.195, kind: "pc", protocol: "TCPIP", unlockYear: 1983 },
    { id: "parc", label: "PARC", city: "Palo Alto, CA", nx: 0.145, ny: 0.315, kind: "pc", protocol: "TCPIP", unlockYear: 1984 },
    { id: "umn", label: "UMN", city: "Minneapolis, MN", nx: 0.545, ny: 0.255, kind: "pc", protocol: "TCPIP", unlockYear: 1986 },
    { id: "kc", label: "KC-NET", city: "Kansas City, MO", nx: 0.535, ny: 0.465, kind: "pc", protocol: "TCPIP", unlockYear: 1988 },
    { id: "phx", label: "PHX-PC", city: "Phoenix, AZ", nx: 0.305, ny: 0.595, kind: "pc", protocol: "TCPIP", unlockYear: 1989 },
    { id: "unc", label: "UNC", city: "Raleigh, NC", nx: 0.768, ny: 0.495, kind: "pc", protocol: "TCPIP", unlockYear: 1991 },
    { id: "nola", label: "NOLA", city: "New Orleans, LA", nx: 0.615, ny: 0.685, kind: "pc", protocol: "TCPIP", unlockYear: 1992 },
    { id: "miami", label: "MIAMI", city: "Miami, FL", nx: 0.785, ny: 0.745, kind: "pc", protocol: "TCPIP", unlockYear: 1994 }
  ];
  var INITIAL_LINKS = [
    ["sri", "ucsb"],
    ["ucsb", "ucla"],
    ["ucla", "utah"]
  ];
  var ERA_INFO = {
    arpanet: {
      name: "ERA I: ARPANET 1969",
      sub: "Wire redundant mesh links",
      startYear: 1969
    },
    protocols: {
      name: "ERA II: PROTOCOL WARS",
      sub: "Research & adopt TCP/IP",
      startYear: 1974
    },
    moores_law: {
      name: "ERA III: MOORE'S LAW",
      sub: "Scale T1 trunks for PC boom",
      startYear: 1983
    },
    global: {
      name: "ERA IV: GLOBAL INTERNET",
      sub: "Maintain worldwide backbone",
      startYear: 1995
    }
  };
  var COSTS = {
    newLink: 30,
    upgradeLink: 45,
    repairLink: 10,
    repairNode: 15
  };
  var PROTOCOL_COLORS = {
    NCP: 2287359,
    CYCLADES: 16752430,
    ALOHA: 15099647,
    TCPIP: 3732152
  };

  // src/sim/NetworkSim.ts
  var MAX_PACKETS = 140;
  var PUNCHCARD_COOLDOWN = 12;
  var NetworkSim = class {
    events = new eventemitter3_default();
    screen = "title";
    year = START_YEAR;
    era = "arpanet";
    score = 0;
    uptime = 100;
    zeroUptimeTimer = 0;
    budget = 135;
    congestion = 0.08;
    packetsDelivered = 0;
    packetsDropped = 0;
    tcpIpProgress = 0;
    tcpIpUnlocked = false;
    tcpIpAdopted = false;
    endlessMode = false;
    tool = "wire";
    punchCardCooldown = 0;
    paused = false;
    nodes = [];
    links = [];
    packets = [];
    sparks = [];
    inspectSelection = {
      type: "global",
      id: "global"
    };
    ticker = {
      tag: "[ARPANET 1969]",
      text: "4 IMP nodes online. Drag between nodes to add redundant mesh trunks!",
      level: "info"
    };
    nextPacketId = 1;
    spawnAccum = 0;
    hazardTimer = 5.5;
    stormTimer = 26;
    earlyCutTriggered = false;
    earlyMeshTipShown = false;
    elapsedSim = 0;
    rngState = 19691029;
    constructor() {
      this.reset("title");
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967296;
    }
    reset(targetScreen = "playing") {
      this.screen = targetScreen;
      this.year = START_YEAR;
      this.era = "arpanet";
      this.score = 0;
      this.uptime = 100;
      this.zeroUptimeTimer = 0;
      this.budget = 135;
      this.congestion = 0.08;
      this.packetsDelivered = 0;
      this.packetsDropped = 0;
      this.tcpIpProgress = 0;
      this.tcpIpUnlocked = false;
      this.tcpIpAdopted = false;
      this.endlessMode = false;
      this.tool = "wire";
      this.punchCardCooldown = 0;
      this.paused = false;
      this.nodes = [];
      this.links = [];
      this.packets = [];
      this.sparks = [];
      this.inspectSelection = { type: "global", id: "global" };
      this.nextPacketId = 1;
      this.spawnAccum = 0;
      this.hazardTimer = 6.5;
      this.stormTimer = 28;
      this.earlyCutTriggered = false;
      this.earlyMeshTipShown = false;
      this.elapsedSim = 0;
      this.rngState = 19691029;
      for (const cfg of NODE_CATALOG) {
        if (cfg.unlockYear <= START_YEAR) {
          this.addNodeFromConfig(cfg, true);
        }
      }
      for (const [a, b] of INITIAL_LINKS) {
        this.createLinkInternal(a, b, 1);
      }
      this.setTicker(
        "[ARPANET 1969]",
        "4 IMP nodes online on a single-path chain. Drag between nodes to wire a resilient mesh!",
        "info"
      );
      for (let i = 0; i < 6; i++) {
        this.spawnPacket();
      }
      this.emitState();
    }
    startGame() {
      if (this.screen === "title") {
        this.reset("playing");
      } else if (this.screen === "gameover" || this.screen === "victory") {
        this.reset("playing");
      }
    }
    enterEndlessMode() {
      this.endlessMode = true;
      this.screen = "playing";
      this.paused = false;
      this.setTicker(
        "[ENDLESS BACKBONE]",
        "Global Internet online! Keep scaling fiber links as worldwide PC traffic surges.",
        "info"
      );
      this.emitState();
    }
    setTool(tool) {
      this.tool = tool;
      this.emitState();
    }
    setTicker(tag, text, level) {
      this.ticker = { tag, text, level };
    }
    addNodeFromConfig(cfg, instant = false) {
      const protocol = this.tcpIpAdopted ? "TCPIP" : cfg.protocol;
      const node = {
        id: cfg.id,
        label: cfg.label,
        city: cfg.city,
        nx: cfg.nx,
        ny: cfg.ny,
        kind: this.tcpIpAdopted && cfg.kind === "imp" ? "hub" : cfg.kind,
        protocol,
        load: 0,
        capacity: cfg.kind === "hub" ? 14 : cfg.kind === "pc" ? 8 : 10,
        overloaded: false,
        overloadTimer: 0,
        stormTimer: 0,
        pulsePhase: this.rand() * Math.PI * 2,
        spawnAnim: instant ? 1 : 0,
        deliveredHere: 0
      };
      this.nodes.push(node);
      return node;
    }
    createLinkInternal(aId, bId, tier) {
      if (aId === bId) return null;
      const existing = this.findLinkBetween(aId, bId);
      if (existing) return existing;
      const link = {
        id: `${aId}__${bId}`,
        fromId: aId,
        toId: bId,
        tier,
        capacity: tier === 2 ? 12 : 5,
        load: 0,
        activePackets: 0,
        cut: false,
        hiddenBreak: false,
        revealedBreak: false,
        priority: "normal",
        sparkTimer: 0,
        probeHighlight: 0,
        patchBoostTimer: 0
      };
      this.links.push(link);
      return link;
    }
    findNode(id) {
      return this.nodes.find((n) => n.id === id);
    }
    findLink(id) {
      return this.links.find((l) => l.id === id);
    }
    findLinkBetween(aId, bId) {
      return this.links.find(
        (l) => l.fromId === aId && l.toId === bId || l.fromId === bId && l.toId === aId
      );
    }
    connectNodes(fromId, toId) {
      if (this.screen !== "playing" || fromId === toId) return false;
      const a = this.findNode(fromId);
      const b = this.findNode(toId);
      if (!a || !b) return false;
      const existing = this.findLinkBetween(fromId, toId);
      if (existing) {
        if (existing.cut || existing.revealedBreak) {
          return this.repairLink(existing.id);
        }
        if (existing.tier === 1) {
          if (this.budget < COSTS.upgradeLink) {
            this.setTicker("[BUDGET LOW]", `Need ${COSTS.upgradeLink} BW budget to upgrade trunk to High-Cap T1.`, "warn");
            this.emitState();
            return false;
          }
          this.budget -= COSTS.upgradeLink;
          existing.tier = 2;
          existing.capacity = 12;
          this.score += 60;
          this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, "repair", 0.65);
          this.setTicker("[TRUNK UPGRADED]", `${a.label} \u2194 ${b.label} upgraded to High-Capacity T1 Fiber!`, "info");
          this.events.emit("sfx", "wire");
          this.emitState();
          return true;
        }
        return false;
      }
      if (this.budget < COSTS.newLink) {
        this.setTicker("[BUDGET LOW]", `Need ${COSTS.newLink} BW budget to lay a new trunk line.`, "warn");
        this.emitState();
        return false;
      }
      this.budget -= COSTS.newLink;
      this.createLinkInternal(fromId, toId, 1);
      this.score += 45;
      this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, "repair", 0.55);
      this.events.emit("sfx", "wire");
      if (!this.earlyMeshTipShown && this.links.length >= 4) {
        this.earlyMeshTipShown = true;
        this.setTicker(
          "[MESH REDUNDANCY]",
          "Redundant loop established! Packets now dynamically reroute around severed trunks.",
          "info"
        );
      } else {
        this.setTicker("[TRUNK ONLINE]", `Wired trunk ${a.label} \u2194 ${b.label}.`, "info");
      }
      this.emitState();
      return true;
    }
    repairLink(linkId) {
      const link = this.findLink(linkId);
      if (!link) return false;
      if (!link.cut && !link.revealedBreak) return false;
      if (this.budget < COSTS.repairLink) {
        this.setTicker("[BUDGET LOW]", `Need ${COSTS.repairLink} BW budget to splice trunk line.`, "warn");
        this.emitState();
        return false;
      }
      this.budget -= COSTS.repairLink;
      link.cut = false;
      link.hiddenBreak = false;
      link.revealedBreak = false;
      link.sparkTimer = 0;
      this.score += 35;
      this.uptime = Math.min(100, this.uptime + 4);
      const a = this.findNode(link.fromId);
      const b = this.findNode(link.toId);
      if (a && b) {
        this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, "repair", 0.6);
        this.setTicker("[LINE SPLICED]", `Repaired trunk ${a.label} \u2194 ${b.label}. Traffic resuming.`, "info");
      }
      this.events.emit("sfx", "repair");
      this.emitState();
      return true;
    }
    repairNode(nodeId) {
      const node = this.findNode(nodeId);
      if (!node || !node.overloaded) return false;
      if (this.budget < COSTS.repairNode) {
        this.setTicker("[BUDGET LOW]", `Need ${COSTS.repairNode} BW budget to replace blown vacuum tubes.`, "warn");
        this.emitState();
        return false;
      }
      this.budget -= COSTS.repairNode;
      node.overloaded = false;
      node.overloadTimer = 0;
      node.load = Math.min(node.load, 0.25);
      this.score += 50;
      this.uptime = Math.min(100, this.uptime + 5);
      this.addSpark(node.nx, node.ny, "repair", 0.7);
      this.setTicker("[NODE RESTORED]", `Replaced blown tubes at ${node.label}. Node back online!`, "info");
      this.events.emit("sfx", "repair");
      this.emitState();
      return true;
    }
    handleLinkClick(linkId) {
      const link = this.findLink(linkId);
      if (!link) return false;
      if (this.tool === "oscilloscope") {
        this.inspectSelection = { type: "link", id: link.id };
        this.events.emit("sfx", "probe");
        this.emitState();
        return true;
      }
      if (this.tool === "probe") {
        return this.useCopperProbeAtLink(link);
      }
      if (this.tool === "punchcard") {
        const a2 = this.findNode(link.fromId);
        const b2 = this.findNode(link.toId);
        if (a2 && b2) return this.triggerPunchCard((a2.nx + b2.nx) / 2, (a2.ny + b2.ny) / 2);
        return false;
      }
      if (link.cut || link.revealedBreak) {
        return this.repairLink(link.id);
      }
      if (link.tier === 1 && this.budget >= COSTS.upgradeLink) {
        return this.connectNodes(link.fromId, link.toId);
      }
      link.priority = link.priority === "normal" ? "high" : link.priority === "high" ? "avoid" : "normal";
      const a = this.findNode(link.fromId);
      const b = this.findNode(link.toId);
      this.setTicker(
        "[ROUTING TABLE]",
        `${a?.label ?? "?"} \u2194 ${b?.label ?? "?"} priority set to ${link.priority.toUpperCase()}.`,
        "info"
      );
      this.events.emit("sfx", "packet");
      this.emitState();
      return true;
    }
    handleNodeClick(nodeId) {
      const node = this.findNode(nodeId);
      if (!node) return false;
      if (this.tool === "oscilloscope") {
        this.inspectSelection = { type: "node", id: node.id };
        this.events.emit("sfx", "probe");
        this.emitState();
        return true;
      }
      if (this.tool === "punchcard") {
        return this.triggerPunchCard(node.nx, node.ny);
      }
      if (this.tool === "probe") {
        return this.useCopperProbe(node.nx, node.ny);
      }
      if (node.overloaded) {
        return this.repairNode(node.id);
      }
      this.inspectSelection = { type: "node", id: node.id };
      this.emitState();
      return true;
    }
    useCopperProbeAtLink(link) {
      const a = this.findNode(link.fromId);
      const b = this.findNode(link.toId);
      const mx = a && b ? (a.nx + b.nx) / 2 : 0.5;
      const my = a && b ? (a.ny + b.ny) / 2 : 0.5;
      return this.useCopperProbe(mx, my);
    }
    useCopperProbe(nx, ny) {
      if (this.screen !== "playing") return false;
      this.addSpark(nx, ny, "probe", 0.75);
      this.events.emit("sfx", "probe");
      let foundCount = 0;
      for (const link of this.links) {
        const a = this.findNode(link.fromId);
        const b = this.findNode(link.toId);
        if (!a || !b) continue;
        const dist = pointToSegmentDist(nx, ny, a.nx, a.ny, b.nx, b.ny);
        if (dist <= 0.14) {
          link.probeHighlight = 1.6;
          if (link.hiddenBreak && !link.revealedBreak) {
            link.revealedBreak = true;
            foundCount++;
            this.budget += 12;
            this.score += 55;
            this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, "cut", 0.7);
          }
        }
      }
      if (foundCount > 0) {
        this.setTicker(
          "[PROBE HIT]",
          `Continuity test revealed ${foundCount} silent line break${foundCount > 1 ? "s" : ""}! Click with Wire/Fix to splice.`,
          "warn"
        );
      } else {
        this.setTicker("[COPPER PROBE]", "Line continuity nominal in scanned sector.", "info");
      }
      this.emitState();
      return foundCount > 0;
    }
    triggerPunchCard(nx = 0.5, ny = 0.45) {
      if (this.screen !== "playing") return false;
      if (this.punchCardCooldown > 0) {
        this.setTicker(
          "[PUNCH CARD]",
          `Deck recharging (${Math.ceil(this.punchCardCooldown)}s remaining).`,
          "warn"
        );
        this.emitState();
        return false;
      }
      this.punchCardCooldown = PUNCHCARD_COOLDOWN;
      this.addSpark(nx, ny, "patch", 1);
      this.events.emit("sfx", "punchcard");
      let patched = 0;
      for (const link of this.links) {
        const a = this.findNode(link.fromId);
        const b = this.findNode(link.toId);
        if (!a || !b) continue;
        const d = pointToSegmentDist(nx, ny, a.nx, a.ny, b.nx, b.ny);
        if (d <= 0.28) {
          if (link.cut || link.hiddenBreak || link.revealedBreak) {
            link.cut = false;
            link.hiddenBreak = false;
            link.revealedBreak = false;
            patched++;
          }
          link.patchBoostTimer = 6;
          link.load = Math.max(0, link.load * 0.35);
        }
      }
      for (const node of this.nodes) {
        const d = Math.hypot(node.nx - nx, node.ny - ny);
        if (d <= 0.28) {
          if (node.overloaded) {
            node.overloaded = false;
            node.overloadTimer = 0;
            patched++;
          }
          node.load = Math.max(0, node.load * 0.35);
        }
      }
      for (const pkt of this.packets) {
        if (pkt.stalled) {
          pkt.stalled = false;
          pkt.stallTime = 0;
          pkt.grayFade = 0;
        }
      }
      this.score += 40 + patched * 25;
      this.uptime = Math.min(100, this.uptime + 6);
      this.setTicker(
        "[PUNCH CARD PATCH]",
        patched > 0 ? `Quick-patch deployed! Cleared ${patched} fault${patched > 1 ? "s" : ""} and boosted local routing.` : "Quick-patch routing table loaded! Local trunk throughput boosted for 6s.",
        "info"
      );
      this.emitState();
      return true;
    }
    adoptTcpIp() {
      if (this.screen !== "playing" || !this.tcpIpUnlocked || this.tcpIpAdopted) return false;
      this.tcpIpAdopted = true;
      this.tcpIpProgress = 100;
      this.score += 500;
      this.budget += 95;
      this.uptime = Math.min(100, this.uptime + 18);
      for (const node of this.nodes) {
        node.protocol = "TCPIP";
        if (node.kind === "imp") {
          node.kind = "hub";
          node.capacity = 14;
        }
      }
      for (const pkt of this.packets) {
        pkt.protocol = "TCPIP";
        pkt.mismatchBounce = false;
      }
      this.addSpark(0.5, 0.45, "tcpip", 1.4);
      this.events.emit("sfx", "milestone");
      this.setTicker(
        "[TCP/IP STANDARD ADOPTED]",
        "Open TCP/IP protocols unified all regional sub-networks into one continental Internet!",
        "info"
      );
      this.emitState();
      return true;
    }
    step(dtRaw) {
      const dt = Math.min(Math.max(dtRaw, 0), 0.1);
      if (this.paused) return;
      this.elapsedSim += dt;
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        this.sparks[i].age += dt;
        if (this.sparks[i].age >= this.sparks[i].maxAge) {
          this.sparks.splice(i, 1);
        }
      }
      for (const n of this.nodes) {
        n.pulsePhase += dt * (n.overloaded ? 7.5 : 2.2);
        if (n.spawnAnim < 1) {
          n.spawnAnim = Math.min(1, n.spawnAnim + dt * 2.5);
        }
      }
      if (this.screen === "title") {
        this.spawnAccum += dt * 1.6;
        if (this.spawnAccum >= 1) {
          this.spawnAccum -= 1;
          this.spawnPacket();
        }
        this.updatePackets(dt, true);
        return;
      }
      if (this.screen !== "playing") return;
      const prevYearFloor = Math.floor(this.year);
      const yearRate = this.era === "moores_law" ? 0.145 : 0.135;
      this.year += dt * yearRate;
      const currYearFloor = Math.floor(this.year);
      if (this.punchCardCooldown > 0) {
        this.punchCardCooldown = Math.max(0, this.punchCardCooldown - dt);
      }
      this.budget += dt * (this.era === "moores_law" ? 4.4 : 2.8);
      this.updateErasAndSpawns(prevYearFloor, currYearFloor);
      const mooreTrafficFactor = this.year >= 1983 ? 1 + (this.year - 1983) * 0.13 : 1;
      const baseSpawnRate = (1.15 + this.nodes.length * 0.24) * mooreTrafficFactor;
      this.spawnAccum += dt * baseSpawnRate;
      while (this.spawnAccum >= 1) {
        this.spawnAccum -= 1;
        if (this.packets.length < MAX_PACKETS) {
          this.spawnPacket();
        }
      }
      this.updateHazards(dt);
      this.updatePackets(dt, false);
      this.updateNetworkHealth(dt);
      if (!this.endlessMode && this.year >= VICTORY_YEAR && this.tcpIpAdopted && this.uptime >= 50) {
        this.screen = "victory";
        this.score += Math.round(this.uptime * 15);
        this.events.emit("sfx", "victory");
        this.emitState();
        return;
      }
      if (this.uptime <= 0.5) {
        this.zeroUptimeTimer += dt;
        if (this.zeroUptimeTimer >= 4) {
          this.screen = "gameover";
          this.events.emit("sfx", "collapse");
          this.emitState();
          return;
        }
      } else {
        this.zeroUptimeTimer = Math.max(0, this.zeroUptimeTimer - dt * 1.5);
      }
    }
    updateErasAndSpawns(prevYear, currYear) {
      if (this.year >= VICTORY_YEAR && this.tcpIpAdopted) {
        this.era = "global";
      } else if (this.year >= 1983 || this.tcpIpAdopted) {
        if (this.era !== "moores_law" && this.era !== "global") {
          this.era = "moores_law";
          this.setTicker(
            "[ERA III: MOORE'S LAW]",
            "Microprocessor density is doubling! Personal computers are surging across the continent.",
            "info"
          );
          this.events.emit("sfx", "milestone");
        }
      } else if (this.year >= 1974 && this.era === "arpanet") {
        this.era = "protocols";
        this.setTicker(
          "[ERA II: PROTOCOL WARS]",
          "Incompatible CYCLADES & ALOHA networks online! Deliver packets to unlock TCP/IP.",
          "warn"
        );
        this.events.emit("sfx", "milestone");
      }
      if (!this.tcpIpAdopted) {
        if (this.year >= 1974 || this.packetsDelivered >= 35) {
          const deliveryPct = Math.min(100, this.packetsDelivered / 85 * 100);
          const yearPct = Math.max(0, Math.min(100, (this.year - 1973) / 6 * 100));
          this.tcpIpProgress = Math.max(this.tcpIpProgress, Math.min(100, deliveryPct * 0.65 + yearPct * 0.35));
          if (this.tcpIpProgress >= 100 && !this.tcpIpUnlocked) {
            this.tcpIpUnlocked = true;
            this.setTicker(
              "[TCP/IP READY]",
              "Open TCP/IP Standard ready! Click ADOPT TCP/IP on the top bar to unify all networks.",
              "warn"
            );
            this.events.emit("sfx", "milestone");
          }
        }
      }
      if (currYear > prevYear) {
        for (const cfg of NODE_CATALOG) {
          if (cfg.unlockYear <= currYear && !this.findNode(cfg.id)) {
            const newNode = this.addNodeFromConfig(cfg, false);
            const nearest = this.findNearestNode(newNode.id);
            if (nearest) {
              this.createLinkInternal(newNode.id, nearest.id, 1);
            }
            this.addSpark(newNode.nx, newNode.ny, "repair", 0.7);
            const protoNote = !this.tcpIpAdopted && newNode.protocol !== "NCP" ? ` (${newNode.protocol} protocol)` : newNode.kind === "pc" ? " (PC Boom Node)" : "";
            this.setTicker(
              `[${currYear} NODE ONLINE]`,
              `${newNode.label} (${newNode.city}) joined the grid${protoNote}.`,
              "info"
            );
          }
        }
      }
    }
    findNearestNode(excludeId) {
      const src = this.findNode(excludeId);
      if (!src) return null;
      let best = null;
      let bestDist = Infinity;
      for (const n of this.nodes) {
        if (n.id === excludeId) continue;
        const d = Math.hypot(n.nx - src.nx, n.ny - src.ny);
        if (d < bestDist) {
          bestDist = d;
          best = n;
        }
      }
      return best;
    }
    updateHazards(dt) {
      if (!this.earlyCutTriggered && this.elapsedSim >= 6) {
        this.earlyCutTriggered = true;
        const target = this.findLinkBetween("ucsb", "ucla") ?? this.links[1];
        if (target && !target.cut) {
          this.severLink(target, true);
        }
        return;
      }
      this.hazardTimer -= dt;
      if (this.hazardTimer <= 0) {
        const interval = Math.max(7.5, 16.5 - (this.year - START_YEAR) * 0.32);
        this.hazardTimer = interval * (0.85 + this.rand() * 0.35);
        const roll = this.rand();
        if (roll < 0.44) {
          const healthyLinks = this.links.filter((l) => !l.cut && !l.hiddenBreak && l.patchBoostTimer <= 0);
          if (healthyLinks.length > 1) {
            const pick = healthyLinks[Math.floor(this.rand() * healthyLinks.length)];
            this.severLink(pick, false);
          }
        } else if (roll < 0.74 && this.year >= 1972) {
          const healthyLinks = this.links.filter((l) => !l.cut && !l.hiddenBreak && l.patchBoostTimer <= 0);
          if (healthyLinks.length > 1) {
            const pick = healthyLinks[Math.floor(this.rand() * healthyLinks.length)];
            pick.hiddenBreak = true;
            pick.revealedBreak = false;
            this.setTicker(
              "[SIGNAL DROP]",
              "Silent attenuation detected! Packets are stalling\u2014sweep lines with the COPPER PROBE.",
              "warn"
            );
          }
        } else {
          const candidates = this.nodes.filter((n) => !n.overloaded);
          if (candidates.length > 2) {
            candidates.sort((a, b) => b.load - a.load);
            const pick = candidates[Math.floor(this.rand() * Math.min(3, candidates.length))];
            pick.overloaded = true;
            pick.overloadTimer = 0;
            this.addSpark(pick.nx, pick.ny, "overload", 0.9);
            this.events.emit("sfx", "overload");
            this.setTicker(
              "[BLOWN TUBE]",
              `Hardware overload at ${pick.label}! Click node with WIRE/FIX or deploy PUNCH CARD.`,
              "alert"
            );
          }
        }
      }
      this.stormTimer -= dt;
      if (this.stormTimer <= 0 && this.nodes.length >= 5) {
        this.stormTimer = Math.max(18, 32 - (this.year - START_YEAR) * 0.4);
        const stormNode = this.nodes[Math.floor(this.rand() * this.nodes.length)];
        stormNode.stormTimer = 7;
        this.setTicker(
          "[DATA STORM]",
          `Academic file-sharing surge from ${stormNode.label}! Upgrade trunks or use PUNCH CARD.`,
          "warn"
        );
        for (let i = 0; i < 8; i++) {
          if (this.packets.length < MAX_PACKETS) {
            this.spawnPacket(stormNode.id);
          }
        }
      }
      for (const n of this.nodes) {
        if (n.stormTimer > 0) {
          n.stormTimer = Math.max(0, n.stormTimer - dt);
          if (this.rand() < dt * 2.4 && this.packets.length < MAX_PACKETS) {
            this.spawnPacket(n.id);
          }
        }
        if (n.overloaded) {
          n.overloadTimer += dt;
        }
      }
      for (const l of this.links) {
        if (l.sparkTimer > 0) l.sparkTimer = Math.max(0, l.sparkTimer - dt);
        if (l.probeHighlight > 0) l.probeHighlight = Math.max(0, l.probeHighlight - dt);
        if (l.patchBoostTimer > 0) l.patchBoostTimer = Math.max(0, l.patchBoostTimer - dt);
      }
    }
    severLink(link, isFirstLesson) {
      link.cut = true;
      link.sparkTimer = 1.4;
      const a = this.findNode(link.fromId);
      const b = this.findNode(link.toId);
      if (a && b) {
        this.addSpark((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, "cut", 0.95);
        this.setTicker(
          isFirstLesson ? "[CABLE CUT \u2022 LESSON]" : "[CABLE CUT]",
          isFirstLesson ? `${a.label} \u2194 ${b.label} severed! Click to splice, OR drag a backup mesh line to reroute.` : `Trunk ${a.label} \u2194 ${b.label} severed! Packets rerouting via alternate mesh paths.`,
          "alert"
        );
      }
      this.events.emit("sfx", "cut");
    }
    spawnPacket(forcedSourceId) {
      if (this.nodes.length < 2) return;
      const src = forcedSourceId ? this.findNode(forcedSourceId) ?? this.nodes[0] : this.nodes[Math.floor(this.rand() * this.nodes.length)];
      let dst = this.nodes[Math.floor(this.rand() * this.nodes.length)];
      let tries = 0;
      while (dst.id === src.id && tries < 6) {
        dst = this.nodes[Math.floor(this.rand() * this.nodes.length)];
        tries++;
      }
      if (dst.id === src.id) return;
      const firstHop = this.findNextHop(src.id, dst.id, src.protocol);
      if (!firstHop) return;
      this.packets.push({
        id: this.nextPacketId++,
        sourceId: src.id,
        targetId: dst.id,
        currentNodeId: src.id,
        nextNodeId: firstHop.nextNodeId,
        linkId: firstHop.link.id,
        progress: 0,
        speed: firstHop.link.tier === 2 ? 0.82 : 0.54,
        protocol: this.tcpIpAdopted ? "TCPIP" : src.protocol,
        stalled: false,
        stallTime: 0,
        grayFade: 0,
        mismatchBounce: false
      });
    }
    // Dynamic Dijkstra packet-switching router
    findNextHop(fromId, toId, protocol) {
      if (fromId === toId) return null;
      const dist = /* @__PURE__ */ new Map();
      const prev = /* @__PURE__ */ new Map();
      const unvisited = /* @__PURE__ */ new Set();
      for (const n of this.nodes) {
        dist.set(n.id, Infinity);
        unvisited.add(n.id);
      }
      dist.set(fromId, 0);
      while (unvisited.size > 0) {
        let u = null;
        let best = Infinity;
        for (const id of unvisited) {
          const d = dist.get(id) ?? Infinity;
          if (d < best) {
            best = d;
            u = id;
          }
        }
        if (!u || best === Infinity) break;
        if (u === toId) break;
        unvisited.delete(u);
        for (const link of this.links) {
          if (link.cut || link.revealedBreak) continue;
          const v = link.fromId === u ? link.toId : link.toId === u ? link.fromId : null;
          if (!v || !unvisited.has(v)) continue;
          const targetNode = this.findNode(v);
          if (!targetNode) continue;
          let weight = link.tier === 2 ? 0.65 : 1;
          weight += link.load * 2.2;
          if (link.priority === "high") weight *= 0.55;
          if (link.priority === "avoid") weight *= 3;
          if (link.patchBoostTimer > 0) weight *= 0.6;
          if (targetNode.overloaded) weight += 4.5;
          if (!this.tcpIpAdopted && targetNode.protocol !== protocol && v !== toId) {
            weight += 3;
          }
          const alt = best + weight;
          if (alt < (dist.get(v) ?? Infinity)) {
            dist.set(v, alt);
            prev.set(v, { nodeId: u, link });
          }
        }
      }
      if (!prev.has(toId)) return null;
      let cur = toId;
      let step = prev.get(cur);
      while (step && step.nodeId !== fromId) {
        cur = step.nodeId;
        step = prev.get(cur);
      }
      if (!step) return null;
      return { nextNodeId: cur, link: step.link };
    }
    updatePackets(dt, demoOnly) {
      for (const l of this.links) l.activePackets = 0;
      for (const p of this.packets) {
        const l = this.findLink(p.linkId);
        if (l) l.activePackets++;
      }
      for (let i = this.packets.length - 1; i >= 0; i--) {
        const pkt = this.packets[i];
        const link = this.findLink(pkt.linkId);
        const nextNode = this.findNode(pkt.nextNodeId);
        if (!link || !nextNode) {
          this.packets.splice(i, 1);
          continue;
        }
        const effectiveCap = link.capacity * (link.patchBoostTimer > 0 ? 1.8 : 1);
        const linkOverloaded = link.activePackets > effectiveCap;
        const blocked = link.cut || link.hiddenBreak || link.revealedBreak || nextNode.overloaded;
        if (blocked || linkOverloaded) {
          if ((link.cut || link.revealedBreak) && pkt.progress < 0.65) {
            const altHop = this.findNextHop(pkt.currentNodeId, pkt.targetId, pkt.protocol);
            if (altHop && altHop.link.id !== link.id) {
              pkt.nextNodeId = altHop.nextNodeId;
              pkt.linkId = altHop.link.id;
              pkt.progress = 0;
              pkt.stalled = false;
              pkt.stallTime = 0;
              pkt.grayFade = 0;
              continue;
            }
          }
          pkt.stalled = true;
          pkt.stallTime += dt;
          pkt.grayFade = Math.min(1, pkt.stallTime / 2.6);
          const crawlSpeed = link.cut ? 0 : link.hiddenBreak ? 0.06 : 0.14;
          pkt.progress = Math.min(0.85, pkt.progress + crawlSpeed * dt);
          if (pkt.stallTime >= 5.2) {
            this.packets.splice(i, 1);
            if (!demoOnly) this.packetsDropped++;
          }
          continue;
        }
        pkt.stalled = false;
        pkt.stallTime = Math.max(0, pkt.stallTime - dt * 2);
        pkt.grayFade = Math.max(0, pkt.grayFade - dt * 2.5);
        const boost = link.patchBoostTimer > 0 ? 1.45 : 1;
        const tierSpeed = link.tier === 2 ? 0.85 : 0.56;
        const congestionSlow = 1 - Math.min(0.45, link.load * 0.45);
        pkt.speed = tierSpeed * boost * congestionSlow;
        pkt.progress += pkt.speed * dt;
        if (pkt.progress >= 1) {
          if (!demoOnly && !this.tcpIpAdopted && nextNode.protocol !== pkt.protocol) {
            pkt.mismatchBounce = true;
            pkt.stalled = true;
            pkt.stallTime += dt * 4 + 1.8;
            pkt.grayFade = Math.min(1, pkt.grayFade + 0.55);
            pkt.progress = 0.72;
            if (pkt.stallTime >= 4.2) {
              this.packets.splice(i, 1);
              this.packetsDropped++;
            }
            continue;
          }
          if (pkt.nextNodeId === pkt.targetId) {
            this.packets.splice(i, 1);
            if (!demoOnly) {
              this.packetsDelivered++;
              nextNode.deliveredHere++;
              this.score += this.tcpIpAdopted ? 15 : 10;
              this.budget = Math.min(999, this.budget + (this.era === "moores_law" ? 2.6 : 2.1));
              if (this.packetsDelivered % 6 === 0) {
                this.events.emit("sfx", "packet");
              }
            }
            continue;
          }
          pkt.currentNodeId = pkt.nextNodeId;
          const hop = this.findNextHop(pkt.currentNodeId, pkt.targetId, pkt.protocol);
          if (!hop) {
            pkt.stalled = true;
            pkt.stallTime += 1.6;
            pkt.grayFade = Math.min(1, pkt.grayFade + 0.5);
            if (pkt.stallTime >= 4.5) {
              this.packets.splice(i, 1);
              if (!demoOnly) this.packetsDropped++;
            }
          } else {
            pkt.nextNodeId = hop.nextNodeId;
            pkt.linkId = hop.link.id;
            pkt.progress = 0;
          }
        }
      }
    }
    updateNetworkHealth(dt) {
      let totalLinkLoad = 0;
      let brokenLinks = 0;
      for (const l of this.links) {
        const cap = l.capacity * (l.patchBoostTimer > 0 ? 1.8 : 1);
        const rawLoad = l.cut || l.hiddenBreak ? 1 : Math.min(1.2, l.activePackets / Math.max(1, cap));
        l.load += (rawLoad - l.load) * Math.min(1, dt * 4);
        totalLinkLoad += Math.min(1, l.load);
        if (l.cut || l.hiddenBreak) brokenLinks++;
      }
      let overloadedNodes = 0;
      for (const n of this.nodes) {
        const connected = this.links.filter((l) => l.fromId === n.id || l.toId === n.id);
        const sumLoad = connected.reduce((acc, l) => acc + l.load, 0);
        const targetLoad = n.overloaded ? 1 : Math.min(1, sumLoad / Math.max(1, connected.length));
        n.load += (targetLoad - n.load) * Math.min(1, dt * 3.5);
        if (n.overloaded) overloadedNodes++;
      }
      const avgLoad = this.links.length > 0 ? totalLinkLoad / this.links.length : 0;
      const stalledCount = this.packets.filter((p) => p.stalled).length;
      const stalledRatio = this.packets.length > 0 ? stalledCount / this.packets.length : 0;
      const targetCongestion = Math.min(1, avgLoad * 0.55 + stalledRatio * 0.65 + overloadedNodes * 0.12);
      this.congestion += (targetCongestion - this.congestion) * Math.min(1, dt * 3);
      const penalty = brokenLinks * 0.72 + overloadedNodes * 1.25 + Math.max(0, stalledRatio - 0.22) * 5.2;
      const recovery = brokenLinks === 0 && overloadedNodes === 0 && stalledRatio < 0.22 ? 2.8 : 0.9;
      this.uptime = Math.max(0, Math.min(100, this.uptime + (recovery - penalty) * dt));
    }
    addSpark(x, y, kind, maxAge) {
      this.sparks.push({ x, y, kind, age: 0, maxAge });
    }
    getMooreTransistors() {
      const yearsElapsed = Math.max(0, this.year - START_YEAR);
      return Math.round(2300 * Math.pow(2, yearsElapsed / 2.25));
    }
    getInspectTelemetry() {
      if (this.inspectSelection.type === "node") {
        const n = this.findNode(this.inspectSelection.id);
        if (n) {
          const status = n.overloaded ? "OVERLOAD" : n.load > 0.75 ? "CONGESTED" : "NOMINAL";
          return {
            type: "node",
            id: n.id,
            label: `${n.label} [${n.protocol}]`,
            load: n.load,
            voltage: n.overloaded ? 0.8 : Math.max(2.6, 5 - n.load * 1.4),
            status
          };
        }
      } else if (this.inspectSelection.type === "link") {
        const l = this.findLink(this.inspectSelection.id);
        if (l) {
          const a = this.findNode(l.fromId);
          const b = this.findNode(l.toId);
          const label = `${a?.label ?? "?"}\u2194${b?.label ?? "?"}`;
          const status = l.cut ? "SEVERED" : l.hiddenBreak ? "SILENT BREAK" : l.load > 0.78 ? "CONGESTED" : "NOMINAL";
          return {
            type: "link",
            id: l.id,
            label,
            load: l.load,
            voltage: l.cut ? 0 : l.hiddenBreak ? 0.9 : Math.max(2.4, 5 - l.load * 1.5),
            status
          };
        }
      }
      const globalStatus = this.congestion > 0.68 ? "CONGESTED" : this.links.some((l) => l.cut) ? "SEVERED" : "NOMINAL";
      return {
        type: "global",
        id: "global",
        label: "GLOBAL BUS",
        load: this.congestion,
        voltage: Math.max(1.8, 5 - this.congestion * 2.1),
        status: globalStatus
      };
    }
    getSnapshot() {
      const eraMeta = ERA_INFO[this.era];
      return {
        screen: this.screen,
        year: Math.floor(this.year),
        era: this.era,
        eraName: eraMeta.name,
        eraSub: eraMeta.sub,
        score: Math.floor(this.score),
        uptime: Math.round(this.uptime),
        zeroUptimeTimer: this.zeroUptimeTimer,
        budget: Math.floor(this.budget),
        mooreTransistors: this.getMooreTransistors(),
        congestion: this.congestion,
        packetsDelivered: this.packetsDelivered,
        packetsDropped: this.packetsDropped,
        tcpIpProgress: Math.round(this.tcpIpProgress),
        tcpIpUnlocked: this.tcpIpUnlocked,
        tcpIpAdopted: this.tcpIpAdopted,
        endlessMode: this.endlessMode,
        tool: this.tool,
        punchCardCooldown: this.punchCardCooldown,
        punchCardMaxCooldown: PUNCHCARD_COOLDOWN,
        paused: this.paused,
        nodeCount: this.nodes.length,
        linkCount: this.links.length,
        activePacketCount: this.packets.length,
        ticker: this.ticker,
        inspect: this.getInspectTelemetry(),
        lives: Math.max(0, Math.ceil(this.uptime / 34)),
        player: {
          tool: this.tool,
          budget: Math.floor(this.budget),
          score: Math.floor(this.score)
        }
      };
    }
    emitState() {
      this.events.emit("stateChanged", this.getSnapshot());
    }
  };
  function pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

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

  // src/audio/SoundEngine.ts
  var SoundEngine = class {
    audio;
    loaded = false;
    bgmStarted = false;
    // Dynamic congestion static drone (connected to audio.sfxGain so mute/volume apply automatically)
    droneReady = false;
    droneGain = null;
    droneFilter = null;
    droneHumOsc = null;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "psp_audio_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_lab.mp3",
        packet: "assets/audio/sfx_packet.wav",
        wire: "assets/audio/sfx_wire.wav",
        cut: "assets/audio/sfx_cut.wav",
        repair: "assets/audio/sfx_repair.wav",
        overload: "assets/audio/sfx_overload.wav",
        punchcard: "assets/audio/sfx_punchcard.wav",
        probe: "assets/audio/sfx_probe.wav",
        milestone: "assets/audio/sfx_milestone.wav",
        victory: "assets/audio/sfx_victory.wav",
        collapse: "assets/audio/sfx_collapse.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
      this.ensureDrone();
    }
    ensureDrone() {
      if (this.droneReady) return;
      const ctx = this.audio.context;
      const out = this.audio.sfxGain;
      if (!ctx || !out) return;
      try {
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.03 * white) / 1.03;
          lastOut = data[i];
          data[i] *= 2.8;
        }
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuf;
        noiseSrc.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 140;
        filter.Q.value = 1.6;
        const humOsc = ctx.createOscillator();
        humOsc.type = "sawtooth";
        humOsc.frequency.value = 58;
        const humGain = ctx.createGain();
        humGain.gain.value = 0.28;
        const masterDrone = ctx.createGain();
        masterDrone.gain.value = 1e-4;
        noiseSrc.connect(filter);
        filter.connect(masterDrone);
        humOsc.connect(humGain);
        humGain.connect(filter);
        masterDrone.connect(out);
        noiseSrc.start();
        humOsc.start();
        this.droneFilter = filter;
        this.droneGain = masterDrone;
        this.droneHumOsc = humOsc;
        this.droneReady = true;
      } catch {
      }
    }
    updateCongestionDrone(congestion, active) {
      if (!this.droneReady || !this.droneGain || !this.droneFilter || !this.audio.context) return;
      const now = this.audio.context.currentTime;
      const intensity = active ? Math.max(0, (congestion - 0.28) / 0.72) : 0;
      const targetGain = intensity > 0.01 ? 0.015 + intensity * intensity * 0.26 : 1e-4;
      const targetFreq = 115 + intensity * 420;
      this.droneGain.gain.setTargetAtTime(targetGain, now, 0.14);
      this.droneFilter.frequency.setTargetAtTime(targetFreq, now, 0.14);
      if (this.droneHumOsc) {
        this.droneHumOsc.frequency.setTargetAtTime(55 + intensity * 26, now, 0.2);
      }
    }
    play(key, opts) {
      this.audio.playSfx(key, opts);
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

  // src/ui/HudController.ts
  var TOOL_HINTS = {
    wire: "Drag node-to-node to lay trunks (30 BW). Click broken lines/nodes to repair, or healthy trunks to upgrade to T1 (45 BW).",
    oscilloscope: "Click any node or trunk line to lock the CRT Oscilloscope and inspect live voltage & waveform.",
    punchcard: "Click anywhere on the network to deploy an instant Quick-Patch: repairs faults, clears tubes & boosts routing!",
    probe: "Click or sweep suspected trunk lines with the Copper Probe to expose silent/hidden line breaks."
  };
  var HudController = class {
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.toolButtons = document.querySelectorAll(".tool-btn");
      document.getElementById("btn-start")?.addEventListener("click", () => this.callbacks.onStart());
      document.getElementById("btn-retry")?.addEventListener("click", () => this.callbacks.onRestart());
      document.getElementById("btn-win-replay")?.addEventListener("click", () => this.callbacks.onRestart());
      document.getElementById("btn-endless")?.addEventListener("click", () => this.callbacks.onEndless());
      this.btnTcpIp.addEventListener("click", () => this.callbacks.onAdoptTcpIp());
      this.btnPause.addEventListener("click", () => this.callbacks.onTogglePause());
      this.btnMute.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.btnMute.textContent = muted ? "\u2715" : "\u266A";
        this.btnMute.style.opacity = muted ? "0.6" : "1";
      });
      this.toolButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const t = btn.dataset.tool;
          if (t) this.callbacks.onSelectTool(t);
        });
      });
      window.addEventListener("keydown", (ev) => {
        if (ev.key === "1") this.callbacks.onSelectTool("wire");
        else if (ev.key === "2") this.callbacks.onSelectTool("oscilloscope");
        else if (ev.key === "3") this.callbacks.onSelectTool("punchcard");
        else if (ev.key === "4") this.callbacks.onSelectTool("probe");
        else if (ev.key === " " || ev.key === "p" || ev.key === "P") {
          if (!this.overlayTitle.classList.contains("hud-hidden")) {
            this.callbacks.onStart();
          } else {
            this.callbacks.onTogglePause();
          }
        }
      });
    }
    callbacks;
    hudTop = document.getElementById("hud-top");
    hudMid = document.getElementById("hud-mid");
    hudBottom = document.getElementById("hud-bottom");
    overlayTitle = document.getElementById("overlay-title");
    overlayVictory = document.getElementById("overlay-victory");
    overlayCollapse = document.getElementById("overlay-collapse");
    elYear = document.getElementById("hud-year");
    elUptime = document.getElementById("hud-uptime");
    elUptimeBar = document.getElementById("hud-uptime-bar");
    elNodes = document.getElementById("hud-nodes");
    elBudget = document.getElementById("hud-budget");
    elMoore = document.getElementById("hud-moore");
    elEraName = document.getElementById("hud-era-name");
    elEraSub = document.getElementById("hud-era-sub");
    btnTcpIp = document.getElementById("btn-tcpip");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    elTicker = document.getElementById("hud-ticker");
    elTickerText = document.getElementById("hud-ticker-text");
    elHint = document.getElementById("hud-hint");
    elScopeTarget = document.getElementById("scope-target");
    elScopeLoad = document.getElementById("scope-load");
    elScopeVolt = document.getElementById("scope-volt");
    elScopeStatus = document.getElementById("scope-status");
    scopeCanvas = document.getElementById("scope-canvas");
    scopeCtx = this.scopeCanvas.getContext("2d");
    elPunchSub = document.getElementById("punchcard-sub");
    elPunchCd = document.getElementById("punchcard-cd");
    toolButtons;
    elWinPackets = document.getElementById("win-packets");
    elWinNodes = document.getElementById("win-nodes");
    elWinUptime = document.getElementById("win-uptime");
    elLoseYear = document.getElementById("lose-year");
    elLosePackets = document.getElementById("lose-packets");
    elLoseScore = document.getElementById("lose-score");
    wavePhase = 0;
    update(state, dt) {
      const isPlaying = state.screen === "playing";
      this.hudTop.classList.toggle("hud-hidden", !isPlaying);
      this.hudMid.classList.toggle("hud-hidden", !isPlaying);
      this.hudBottom.classList.toggle("hud-hidden", !isPlaying);
      this.overlayTitle.classList.toggle("hud-hidden", state.screen !== "title");
      this.overlayVictory.classList.toggle("hud-hidden", state.screen !== "victory");
      this.overlayCollapse.classList.toggle("hud-hidden", state.screen !== "gameover");
      if (state.screen === "victory") {
        this.elWinPackets.textContent = state.packetsDelivered.toLocaleString();
        this.elWinNodes.textContent = String(state.nodeCount);
        this.elWinUptime.textContent = `${state.uptime}%`;
        return;
      }
      if (state.screen === "gameover") {
        this.elLoseYear.textContent = String(state.year);
        this.elLosePackets.textContent = state.packetsDelivered.toLocaleString();
        this.elLoseScore.textContent = state.score.toLocaleString();
        return;
      }
      if (!isPlaying) return;
      this.elYear.textContent = String(state.year);
      this.elUptime.textContent = `${state.uptime}%`;
      this.elUptimeBar.style.width = `${state.uptime}%`;
      this.elUptimeBar.style.backgroundColor = state.uptime >= 65 ? "#38e896" : state.uptime >= 30 ? "#ffb020" : "#ff5630";
      this.elUptime.style.color = state.uptime >= 65 ? "#22e6ff" : state.uptime >= 30 ? "#ffb020" : "#ff5630";
      this.elNodes.textContent = String(state.nodeCount);
      this.elBudget.textContent = `${state.budget}`;
      this.elMoore.textContent = formatTransistors(state.mooreTransistors);
      this.elEraName.textContent = state.eraName;
      this.elEraSub.textContent = state.eraSub;
      if (state.tcpIpAdopted) {
        this.btnTcpIp.textContent = "TCP/IP UNIFIED";
        this.btnTcpIp.disabled = true;
        this.btnTcpIp.style.borderColor = "#38e896";
        this.btnTcpIp.style.color = "#38e896";
      } else if (state.tcpIpUnlocked) {
        this.btnTcpIp.textContent = "ADOPT TCP/IP!";
        this.btnTcpIp.disabled = false;
        this.btnTcpIp.style.borderColor = "";
        this.btnTcpIp.style.color = "";
      } else {
        this.btnTcpIp.textContent = `TCP/IP: ${state.tcpIpProgress}%`;
        this.btnTcpIp.disabled = true;
        this.btnTcpIp.style.borderColor = "";
        this.btnTcpIp.style.color = "";
      }
      this.btnPause.textContent = state.paused ? "\u25B6" : "II";
      this.elTicker.className = `ticker-box ${state.ticker.level === "info" ? "" : state.ticker.level}`;
      const tagEl = this.elTicker.querySelector(".ticker-tag");
      if (tagEl) tagEl.textContent = state.ticker.tag;
      this.elTickerText.textContent = state.ticker.text;
      this.toolButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === state.tool);
      });
      this.elHint.textContent = TOOL_HINTS[state.tool];
      if (state.punchCardCooldown > 0) {
        const pct = state.punchCardCooldown / state.punchCardMaxCooldown * 100;
        this.elPunchSub.textContent = `${Math.ceil(state.punchCardCooldown)}s CD`;
        this.elPunchCd.style.width = `${pct}%`;
      } else {
        this.elPunchSub.textContent = "READY";
        this.elPunchCd.style.width = "0%";
      }
      const ins = state.inspect;
      this.elScopeTarget.textContent = ins.label;
      this.elScopeLoad.textContent = `${Math.round(ins.load * 100)}%`;
      this.elScopeVolt.textContent = `${ins.voltage.toFixed(1)}V`;
      this.elScopeStatus.textContent = ins.status;
      this.elScopeStatus.style.color = ins.status === "NOMINAL" ? "#38e896" : ins.status === "CONGESTED" || ins.status === "SILENT BREAK" ? "#ffb020" : "#ff5630";
      this.renderOscilloscope(ins.load, ins.status, dt);
    }
    renderOscilloscope(load, status, dt) {
      const ctx = this.scopeCtx;
      if (!ctx) return;
      const w = this.scopeCanvas.width;
      const h = this.scopeCanvas.height;
      this.wavePhase += dt * (4.5 + load * 7.5);
      ctx.fillStyle = "#041116";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(34, 230, 255, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 22; x < w; x += 22) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = 17; y < h; y += 17) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
      const isFlat = status === "SEVERED";
      const isAttenuated = status === "SILENT BREAK";
      const isNoisy = status === "CONGESTED" || status === "OVERLOAD";
      ctx.strokeStyle = status === "SEVERED" || status === "OVERLOAD" ? "#ff5630" : status === "CONGESTED" || status === "SILENT BREAK" ? "#ffb020" : "#22e6ff";
      ctx.lineWidth = 2;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      const midY = h / 2;
      const amp = isFlat ? 1.5 : isAttenuated ? 5 : 14 + load * 12;
      for (let x = 0; x < w; x += 2) {
        const t = x / w * Math.PI * 5 + this.wavePhase;
        let y = Math.sin(t) * amp;
        if (isNoisy) {
          y += Math.sin(t * 4.3) * (6 * load) + Math.sin(x * 1.9 + this.wavePhase * 3) * 4;
        } else if (isAttenuated) {
          y *= 0.4 + 0.3 * Math.sin(x * 0.12);
        }
        const py = Math.max(4, Math.min(h - 4, midY + y));
        if (x === 0) ctx.moveTo(x, py);
        else ctx.lineTo(x, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  };
  function formatTransistors(n) {
    if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
    return String(n);
  }

  // src/scenes/NetworkScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var NetworkScene = class extends import_phaser.default.Scene {
    sim;
    soundEngine;
    hud;
    bgImage;
    linkGfx;
    packetGfx;
    fxGfx;
    nodeVisuals = /* @__PURE__ */ new Map();
    mapRect = { x: 0, y: 0, w: 1280, h: 640 };
    draggingFromId = null;
    pointerScreen = { x: 0, y: 0 };
    hoveredNodeId = null;
    hoveredLinkId = null;
    resizeHandler;
    constructor() {
      super({ key: "NetworkScene" });
    }
    bindRuntime(sim, soundEngine, hud) {
      this.sim = sim;
      this.soundEngine = soundEngine;
      this.hud = hud;
    }
    preload() {
      this.load.image("continental_map", "assets/backgrounds/continental_map.png");
      this.load.image("node_imp", "assets/sprites/node_imp.png");
      this.load.image("node_hub", "assets/sprites/node_hub.png");
      this.load.image("node_pc", "assets/sprites/node_pc.png");
    }
    create() {
      this.nodeVisuals.clear();
      this.draggingFromId = null;
      this.hoveredNodeId = null;
      this.hoveredLinkId = null;
      this.cameras.main.setBackgroundColor("#060a10");
      this.bgImage = this.add.image(0, 0, "continental_map").setOrigin(0.5, 0.5).setDepth(0);
      this.linkGfx = this.add.graphics().setDepth(2);
      this.packetGfx = this.add.graphics().setDepth(5);
      this.fxGfx = this.add.graphics().setDepth(12);
      this.updateLayout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.updateLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.bindPointerInput();
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
        this.nodeVisuals.clear();
      });
    }
    updateLayout(viewW, viewH) {
      if (!this.bgImage) return;
      const imgAspect = 2;
      const topSafe = Math.min(72, viewH * 0.12);
      const bottomSafe = Math.min(76, viewH * 0.14);
      const availW = Math.max(320, viewW);
      const availH = Math.max(200, viewH - topSafe - bottomSafe);
      let drawW = availW;
      let drawH = drawW / imgAspect;
      if (drawH < availH) {
        drawH = Math.min(viewH, availH * 1.12);
        drawW = drawH * imgAspect;
      }
      if (drawW > viewW * 1.08) {
        drawW = viewW * 1.04;
        drawH = drawW / imgAspect;
      }
      const cx = viewW * 0.5;
      const cy = topSafe + availH * 0.5;
      this.bgImage.setPosition(cx, cy);
      this.bgImage.setDisplaySize(drawW, drawH);
      this.mapRect = {
        x: cx - drawW * 0.5,
        y: cy - drawH * 0.5,
        w: drawW,
        h: drawH
      };
    }
    mapToScreen(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    screenToMap(sx, sy) {
      return {
        nx: (sx - this.mapRect.x) / Math.max(1, this.mapRect.w),
        ny: (sy - this.mapRect.y) / Math.max(1, this.mapRect.h)
      };
    }
    findNodeAtScreen(sx, sy) {
      const hitRadius = Math.max(26, Math.min(38, this.mapRect.w * 0.028));
      let best = null;
      let bestDist = hitRadius;
      for (const node of this.sim.nodes) {
        const p = this.mapToScreen(node.nx, node.ny);
        const d = Math.hypot(sx - p.x, sy - p.y);
        if (d <= bestDist) {
          bestDist = d;
          best = node;
        }
      }
      return best;
    }
    findLinkAtScreen(sx, sy) {
      const hitDist = Math.max(14, Math.min(22, this.mapRect.w * 0.016));
      let bestId = null;
      let bestDist = hitDist;
      for (const link of this.sim.links) {
        const a = this.sim.findNode(link.fromId);
        const b = this.sim.findNode(link.toId);
        if (!a || !b) continue;
        const pa = this.mapToScreen(a.nx, a.ny);
        const pb = this.mapToScreen(b.nx, b.ny);
        const d = pointToSegmentDist(sx, sy, pa.x, pa.y, pb.x, pb.y);
        if (d <= bestDist) {
          bestDist = d;
          bestId = link.id;
        }
      }
      return bestId;
    }
    bindPointerInput() {
      this.input.on("pointerdown", (pointer) => {
        if (!this.sim || this.sim.screen !== "playing") return;
        this.soundEngine.unlockAndStartBgm();
        this.pointerScreen = { x: pointer.x, y: pointer.y };
        const node = this.findNodeAtScreen(pointer.x, pointer.y);
        const linkId = node ? null : this.findLinkAtScreen(pointer.x, pointer.y);
        if (this.sim.tool === "wire") {
          if (node) {
            this.draggingFromId = node.id;
          } else if (linkId) {
            this.sim.handleLinkClick(linkId);
          }
        } else if (this.sim.tool === "oscilloscope") {
          if (node) this.sim.handleNodeClick(node.id);
          else if (linkId) this.sim.handleLinkClick(linkId);
          else {
            this.sim.inspectSelection = { type: "global", id: "global" };
            this.sim.emitState();
          }
        } else if (this.sim.tool === "punchcard") {
          const m = this.screenToMap(pointer.x, pointer.y);
          this.sim.triggerPunchCard(m.nx, m.ny);
        } else if (this.sim.tool === "probe") {
          const m = this.screenToMap(pointer.x, pointer.y);
          this.sim.useCopperProbe(m.nx, m.ny);
        }
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.sim) return;
        this.pointerScreen = { x: pointer.x, y: pointer.y };
        const node = this.findNodeAtScreen(pointer.x, pointer.y);
        this.hoveredNodeId = node ? node.id : null;
        this.hoveredLinkId = node ? null : this.findLinkAtScreen(pointer.x, pointer.y);
      });
      this.input.on("pointerup", (pointer) => {
        if (!this.sim || this.sim.screen !== "playing") {
          this.draggingFromId = null;
          return;
        }
        if (this.draggingFromId) {
          const fromId = this.draggingFromId;
          this.draggingFromId = null;
          const targetNode = this.findNodeAtScreen(pointer.x, pointer.y);
          if (targetNode && targetNode.id !== fromId) {
            this.sim.connectNodes(fromId, targetNode.id);
          } else {
            this.sim.handleNodeClick(fromId);
          }
        }
      });
    }
    update(_time, delta) {
      if (!this.sim) return;
      const dt = Math.min(delta / 1e3, 0.05);
      this.sim.step(dt);
      const snap = this.sim.getSnapshot();
      this.hud.update(snap, dt);
      this.soundEngine.updateCongestionDrone(snap.congestion, snap.screen === "playing" && !snap.paused);
      this.syncNodeVisuals();
      this.renderLinks();
      this.renderPackets();
      this.renderEffects();
    }
    syncNodeVisuals() {
      const activeIds = new Set(this.sim.nodes.map((n) => n.id));
      for (const [id, vis] of this.nodeVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.sprite.destroy();
          vis.label.destroy();
          vis.protoTag.destroy();
          this.nodeVisuals.delete(id);
        }
      }
      const baseScale = Math.max(0.14, Math.min(0.24, this.mapRect.w / 6200));
      for (const node of this.sim.nodes) {
        const pos = this.mapToScreen(node.nx, node.ny);
        const texKey = node.kind === "hub" ? "node_hub" : node.kind === "pc" ? "node_pc" : "node_imp";
        let vis = this.nodeVisuals.get(node.id);
        if (!vis) {
          const sprite = this.add.image(pos.x, pos.y, texKey).setDepth(8);
          const label = this.add.text(pos.x, pos.y + 24, node.label, {
            fontFamily: '"Space Mono", monospace',
            fontSize: "11px",
            fontStyle: "bold",
            color: "#e6f4fa",
            backgroundColor: "rgba(6, 11, 18, 0.78)",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 0).setDepth(10);
          const protoTag = this.add.text(pos.x, pos.y - 25, node.protocol, {
            fontFamily: '"Chakra Petch", sans-serif',
            fontSize: "9px",
            fontStyle: "bold",
            color: "#22e6ff"
          }).setOrigin(0.5, 1).setDepth(10);
          vis = { sprite, label, protoTag, lastKind: texKey };
          this.nodeVisuals.set(node.id, vis);
        }
        if (vis.lastKind !== texKey) {
          vis.sprite.setTexture(texKey);
          vis.lastKind = texKey;
        }
        const hoverBoost = this.hoveredNodeId === node.id || this.draggingFromId === node.id ? 1.16 : 1;
        const pop = 0.35 + 0.65 * node.spawnAnim;
        const kindScale = node.kind === "hub" ? 1.15 : node.kind === "pc" ? 0.88 : 1;
        vis.sprite.setPosition(pos.x, pos.y);
        vis.sprite.setScale(baseScale * kindScale * hoverBoost * pop);
        if (node.overloaded) {
          const flash = Math.sin(node.pulsePhase) > 0;
          vis.sprite.setTint(flash ? 16733744 : 16756768).setTintMode(import_phaser.default.TintModes.MULTIPLY);
        } else {
          vis.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
        }
        const labelOffset = Math.max(20, 128 * baseScale * kindScale + 6);
        vis.label.setPosition(pos.x, pos.y + labelOffset);
        vis.protoTag.setPosition(pos.x, pos.y - labelOffset + 2);
        vis.protoTag.setText(node.protocol);
        const protoHex = PROTOCOL_COLORS[node.protocol] ?? 2287359;
        vis.protoTag.setColor(`#${protoHex.toString(16).padStart(6, "0")}`);
        vis.protoTag.setVisible(!this.sim.tcpIpAdopted || node.kind === "hub");
      }
    }
    renderLinks() {
      const g = this.linkGfx;
      g.clear();
      for (const link of this.sim.links) {
        const a = this.sim.findNode(link.fromId);
        const b = this.sim.findNode(link.toId);
        if (!a || !b) continue;
        const pa = this.mapToScreen(a.nx, a.ny);
        const pb = this.mapToScreen(b.nx, b.ny);
        const isHovered = this.hoveredLinkId === link.id;
        const isInspected = this.sim.inspectSelection.type === "link" && this.sim.inspectSelection.id === link.id;
        if (link.cut || link.revealedBreak) {
          const mx = (pa.x + pb.x) * 0.5;
          const my = (pa.y + pb.y) * 0.5;
          const dx = pb.x - pa.x;
          const dy = pb.y - pa.y;
          const len = Math.max(1, Math.hypot(dx, dy));
          const gap = Math.min(18, len * 0.22);
          const ux = dx / len;
          const uy = dy / len;
          g.lineStyle(isHovered ? 4.5 : 3, 16733744, 0.85);
          g.beginPath();
          g.moveTo(pa.x, pa.y);
          g.lineTo(mx - ux * gap, my - uy * gap);
          g.moveTo(mx + ux * gap, my + uy * gap);
          g.lineTo(pb.x, pb.y);
          g.strokePath();
          const r = 7;
          g.lineStyle(2.5, 16756768, 0.95);
          g.beginPath();
          g.moveTo(mx - r, my - r);
          g.lineTo(mx + r, my + r);
          g.moveTo(mx + r, my - r);
          g.lineTo(mx - r, my + r);
          g.strokePath();
          continue;
        }
        let color = this.sim.tcpIpAdopted ? 3732152 : 2287359;
        if (link.patchBoostTimer > 0) color = 16769126;
        else if (link.load > 0.78) color = 16743209;
        else if (link.priority === "high") color = 16756768;
        else if (link.priority === "avoid") color = 5663872;
        const glowW = (link.tier === 2 ? 10 : 6.5) + (isHovered || isInspected ? 3 : 0);
        g.lineStyle(glowW, color, isHovered || isInspected ? 0.34 : 0.16);
        g.beginPath();
        g.moveTo(pa.x, pa.y);
        g.lineTo(pb.x, pb.y);
        g.strokePath();
        if (link.tier === 2) {
          const dx = pb.x - pa.x;
          const dy = pb.y - pa.y;
          const len = Math.max(1, Math.hypot(dx, dy));
          const nx = -dy / len * 2.4;
          const ny = dx / len * 2.4;
          g.lineStyle(2.2, color, 0.92);
          g.beginPath();
          g.moveTo(pa.x + nx, pa.y + ny);
          g.lineTo(pb.x + nx, pb.y + ny);
          g.moveTo(pa.x - nx, pa.y - ny);
          g.lineTo(pb.x - nx, pb.y - ny);
          g.strokePath();
        } else {
          g.lineStyle(isHovered ? 3.2 : 2.1, color, 0.88);
          g.beginPath();
          g.moveTo(pa.x, pa.y);
          g.lineTo(pb.x, pb.y);
          g.strokePath();
        }
        if (link.probeHighlight > 0) {
          g.lineStyle(4, 16756768, Math.min(0.8, link.probeHighlight * 0.5));
          g.beginPath();
          g.moveTo(pa.x, pa.y);
          g.lineTo(pb.x, pb.y);
          g.strokePath();
        }
      }
      for (const node of this.sim.nodes) {
        const p = this.mapToScreen(node.nx, node.ny);
        const isInspected = this.sim.inspectSelection.type === "node" && this.sim.inspectSelection.id === node.id;
        if (node.overloaded) {
          const pulse = 22 + Math.sin(node.pulsePhase) * 5;
          g.lineStyle(3, 16733744, 0.9);
          g.strokeCircle(p.x, p.y, pulse);
        } else if (node.stormTimer > 0) {
          const pulse = 24 + Math.sin(node.pulsePhase * 2) * 6;
          g.lineStyle(2.2, 16756768, 0.78);
          g.strokeCircle(p.x, p.y, pulse);
        }
        if (isInspected) {
          g.lineStyle(2, 2287359, 0.9);
          g.strokeCircle(p.x, p.y, 28);
        }
      }
      if (this.draggingFromId) {
        const fromNode = this.sim.findNode(this.draggingFromId);
        if (fromNode) {
          const pa = this.mapToScreen(fromNode.nx, fromNode.ny);
          const snapNode = this.hoveredNodeId && this.hoveredNodeId !== this.draggingFromId ? this.sim.findNode(this.hoveredNodeId) : null;
          const pb = snapNode ? this.mapToScreen(snapNode.nx, snapNode.ny) : this.pointerScreen;
          g.lineStyle(6, 2287359, 0.22);
          g.beginPath();
          g.moveTo(pa.x, pa.y);
          g.lineTo(pb.x, pb.y);
          g.strokePath();
          g.lineStyle(2.5, snapNode ? 16756768 : 2287359, 0.95);
          g.beginPath();
          g.moveTo(pa.x, pa.y);
          g.lineTo(pb.x, pb.y);
          g.strokePath();
          g.fillStyle(snapNode ? 16756768 : 2287359, 1);
          g.fillCircle(pb.x, pb.y, 5);
        }
      }
    }
    renderPackets() {
      const g = this.packetGfx;
      g.clear();
      for (const pkt of this.sim.packets) {
        const a = this.sim.findNode(pkt.currentNodeId);
        const b = this.sim.findNode(pkt.nextNodeId);
        if (!a || !b) continue;
        const pa = this.mapToScreen(a.nx, a.ny);
        const pb = this.mapToScreen(b.nx, b.ny);
        const t = pkt.progress;
        const x = pa.x + (pb.x - pa.x) * t;
        const y = pa.y + (pb.y - pa.y) * t;
        const baseColor = PROTOCOL_COLORS[pkt.protocol] ?? 2287359;
        const color = pkt.grayFade > 0.05 ? blendColor(baseColor, 7306375, pkt.grayFade) : baseColor;
        const alpha = pkt.stalled ? 0.45 + 0.3 * Math.sin(pkt.stallTime * 3.5) : 0.96;
        const tailT = Math.max(0, t - (pkt.stalled ? 0.02 : 0.09));
        const tx = pa.x + (pb.x - pa.x) * tailT;
        const ty = pa.y + (pb.y - pa.y) * tailT;
        g.lineStyle(3.2, color, alpha * 0.42);
        g.beginPath();
        g.moveTo(tx, ty);
        g.lineTo(x, y);
        g.strokePath();
        g.fillStyle(color, alpha * 0.32);
        g.fillCircle(x, y, pkt.stalled ? 6.5 : 8);
        g.fillStyle(pkt.grayFade > 0.6 ? 10135218 : 16777215, alpha);
        g.fillCircle(x, y, 3.2);
        g.fillStyle(color, alpha);
        g.fillCircle(x, y, 2.2);
      }
    }
    renderEffects() {
      const g = this.fxGfx;
      g.clear();
      for (const s of this.sim.sparks) {
        const p = this.mapToScreen(s.x, s.y);
        const progress = Math.min(1, s.age / s.maxAge);
        const inv = 1 - progress;
        if (s.kind === "cut" || s.kind === "overload") {
          const r = 10 + progress * 46;
          g.fillStyle(16747546, inv * 0.48);
          g.fillCircle(p.x, p.y, 18 * inv);
          g.lineStyle(2.5, 16756768, inv * 0.95);
          for (let k = 0; k < 8; k++) {
            const ang = k / 8 * Math.PI * 2 + progress * 0.6;
            g.beginPath();
            g.moveTo(p.x + Math.cos(ang) * (r * 0.35), p.y + Math.sin(ang) * (r * 0.35));
            g.lineTo(p.x + Math.cos(ang) * r, p.y + Math.sin(ang) * r);
            g.strokePath();
          }
        } else if (s.kind === "probe") {
          const r = 12 + progress * (this.mapRect.w * 0.14);
          g.lineStyle(2.6, 16756768, inv * 0.9);
          g.strokeCircle(p.x, p.y, r);
          g.lineStyle(1.4, 2287359, inv * 0.65);
          g.strokeCircle(p.x, p.y, r * 0.65);
        } else if (s.kind === "patch") {
          const r = 18 + progress * (this.mapRect.w * 0.26);
          g.lineStyle(3.5, 16756768, inv * 0.9);
          g.strokeCircle(p.x, p.y, r);
          g.fillStyle(2287359, inv * 0.14);
          g.fillCircle(p.x, p.y, r);
        } else if (s.kind === "tcpip") {
          const r = 30 + progress * (this.mapRect.w * 0.65);
          g.lineStyle(5, 3732152, inv * 0.95);
          g.strokeCircle(p.x, p.y, r);
          g.lineStyle(3, 16756768, inv * 0.75);
          g.strokeCircle(p.x, p.y, r * 0.78);
        } else if (s.kind === "repair") {
          const r = 8 + progress * 34;
          g.lineStyle(2.4, 3729558, inv * 0.9);
          g.strokeCircle(p.x, p.y, r);
        }
      }
    }
  };
  function blendColor(c1, c2, t) {
    const r1 = c1 >> 16 & 255;
    const g1 = c1 >> 8 & 255;
    const b1 = c1 & 255;
    const r2 = c2 >> 16 & 255;
    const g2 = c2 >> 8 & 255;
    const b2 = c2 & 255;
    const r = Math.round(r1 + (r2 - r1) * t);
    const g = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);
    return r << 16 | g << 8 | b;
  }

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new NetworkSim();
    const soundEngine = new SoundEngine();
    void soundEngine.preload();
    sim.events.on("sfx", (key) => {
      soundEngine.play(key);
    });
    const hud = new HudController({
      onStart: () => {
        soundEngine.unlockAndStartBgm();
        sim.startGame();
        hud.update(sim.getSnapshot(), 0.016);
      },
      onRestart: () => {
        soundEngine.unlockAndStartBgm();
        sim.reset("playing");
        hud.update(sim.getSnapshot(), 0.016);
      },
      onEndless: () => {
        soundEngine.unlockAndStartBgm();
        sim.enterEndlessMode();
        hud.update(sim.getSnapshot(), 0.016);
      },
      onSelectTool: (tool) => {
        soundEngine.unlockAndStartBgm();
        sim.setTool(tool);
        hud.update(sim.getSnapshot(), 0.016);
      },
      onAdoptTcpIp: () => {
        soundEngine.unlockAndStartBgm();
        sim.adoptTcpIp();
        hud.update(sim.getSnapshot(), 0.016);
      },
      onTogglePause: () => {
        if (sim.screen !== "playing") return;
        sim.paused = !sim.paused;
        sim.emitState();
        hud.update(sim.getSnapshot(), 0.016);
      },
      onToggleMute: () => {
        soundEngine.unlockAndStartBgm();
        return soundEngine.toggleMute();
      }
    });
    hud.update(sim.getSnapshot(), 0.016);
    const scene = new NetworkScene();
    scene.bindRuntime(sim, soundEngine, hud);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#060a10",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [scene]
    });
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
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.update(sim.getSnapshot(), 0.016);
      },
      pause() {
        sim.paused = true;
        hud.update(sim.getSnapshot(), 0.016);
      },
      resume() {
        sim.paused = false;
        hud.update(sim.getSnapshot(), 0.016);
      },
      start() {
        sim.startGame();
        hud.update(sim.getSnapshot(), 0.016);
      },
      restart() {
        sim.reset("playing");
        hud.update(sim.getSnapshot(), 0.016);
      },
      selectTool(tool) {
        sim.setTool(tool);
        hud.update(sim.getSnapshot(), 0.016);
      },
      adoptTcpIp() {
        const ok = sim.adoptTcpIp();
        hud.update(sim.getSnapshot(), 0.016);
        return ok;
      },
      triggerPunchCard(nx, ny) {
        const ok = sim.triggerPunchCard(nx, ny);
        hud.update(sim.getSnapshot(), 0.016);
        return ok;
      },
      connectNodes(fromId, toId) {
        const ok = sim.connectNodes(fromId, toId);
        hud.update(sim.getSnapshot(), 0.016);
        return ok;
      },
      repairTarget(kind, id) {
        const ok = kind === "node" ? sim.repairNode(id) : sim.repairLink(id);
        hud.update(sim.getSnapshot(), 0.016);
        return ok;
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTU5SHhuZy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL25ldHdvcmtEYXRhLnRzIiwgIi4uL3NyYy9zaW0vTmV0d29ya1NpbS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kRW5naW5lLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIiwgIi4uL3NyYy9zY2VuZXMvTmV0d29ya1NjZW5lLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBOZXR3b3JrU2ltIH0gZnJvbSAnLi9zaW0vTmV0d29ya1NpbSc7XG5pbXBvcnQgeyBTb3VuZEVuZ2luZSB9IGZyb20gJy4vYXVkaW8vU291bmRFbmdpbmUnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5pbXBvcnQgeyBOZXR3b3JrU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9OZXR3b3JrU2NlbmUnO1xuaW1wb3J0IHR5cGUgeyBUb29sTW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIEVuc3VyZSBvZmZsaW5lIE9GTCBmb250cyBhcmUgbG9hZGVkIGJlZm9yZSBDYW52YXMvV2ViR0wgdGV4dCByZW5kZXJpbmdcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGZvbnQgcmVhZGluZXNzIGVycm9ycyBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgTmV0d29ya1NpbSgpO1xuICBjb25zdCBzb3VuZEVuZ2luZSA9IG5ldyBTb3VuZEVuZ2luZSgpO1xuICB2b2lkIHNvdW5kRW5naW5lLnByZWxvYWQoKTtcblxuICBzaW0uZXZlbnRzLm9uKCdzZngnLCAoa2V5KSA9PiB7XG4gICAgc291bmRFbmdpbmUucGxheShrZXkpO1xuICB9KTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcih7XG4gICAgb25TdGFydDogKCkgPT4ge1xuICAgICAgc291bmRFbmdpbmUudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIDAuMDE2KTtcbiAgICB9LFxuICAgIG9uUmVzdGFydDogKCkgPT4ge1xuICAgICAgc291bmRFbmdpbmUudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5yZXNldCgncGxheWluZycpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgMC4wMTYpO1xuICAgIH0sXG4gICAgb25FbmRsZXNzOiAoKSA9PiB7XG4gICAgICBzb3VuZEVuZ2luZS51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLmVudGVyRW5kbGVzc01vZGUoKTtcbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIDAuMDE2KTtcbiAgICB9LFxuICAgIG9uU2VsZWN0VG9vbDogKHRvb2w6IFRvb2xNb2RlKSA9PiB7XG4gICAgICBzb3VuZEVuZ2luZS51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLnNldFRvb2wodG9vbCk7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCAwLjAxNik7XG4gICAgfSxcbiAgICBvbkFkb3B0VGNwSXA6ICgpID0+IHtcbiAgICAgIHNvdW5kRW5naW5lLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0uYWRvcHRUY3BJcCgpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgMC4wMTYpO1xuICAgIH0sXG4gICAgb25Ub2dnbGVQYXVzZTogKCkgPT4ge1xuICAgICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgc2ltLnBhdXNlZCA9ICFzaW0ucGF1c2VkO1xuICAgICAgc2ltLmVtaXRTdGF0ZSgpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgMC4wMTYpO1xuICAgIH0sXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICBzb3VuZEVuZ2luZS51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgcmV0dXJuIHNvdW5kRW5naW5lLnRvZ2dsZU11dGUoKTtcbiAgICB9LFxuICB9KTtcblxuICAvLyBJbml0aWFsIEhVRCBzeW5jIG9uIFRpdGxlIHNjcmVlblxuICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCAwLjAxNik7XG5cbiAgY29uc3Qgc2NlbmUgPSBuZXcgTmV0d29ya1NjZW5lKCk7XG4gIHNjZW5lLmJpbmRSdW50aW1lKHNpbSwgc291bmRFbmdpbmUsIGh1ZCk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMDYwYTEwJyxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICB9KTtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICAgICAgc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGF1dG9tYXRlZCBwbGF5dGVzdHMgJiBkZWJ1Z2dpbmdcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIDAuMDE2KTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCAwLjAxNik7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCAwLjAxNik7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIDAuMDE2KTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIDAuMDE2KTtcbiAgICB9LFxuICAgIHNlbGVjdFRvb2wodG9vbDogVG9vbE1vZGUpIHtcbiAgICAgIHNpbS5zZXRUb29sKHRvb2wpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgMC4wMTYpO1xuICAgIH0sXG4gICAgYWRvcHRUY3BJcCgpIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLmFkb3B0VGNwSXAoKTtcbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIDAuMDE2KTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIHRyaWdnZXJQdW5jaENhcmQobng/OiBudW1iZXIsIG55PzogbnVtYmVyKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS50cmlnZ2VyUHVuY2hDYXJkKG54LCBueSk7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCAwLjAxNik7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICBjb25uZWN0Tm9kZXMoZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZykge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uY29ubmVjdE5vZGVzKGZyb21JZCwgdG9JZCk7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCAwLjAxNik7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICByZXBhaXJUYXJnZXQoa2luZDogJ25vZGUnIHwgJ2xpbmsnLCBpZDogc3RyaW5nKSB7XG4gICAgICBjb25zdCBvayA9IGtpbmQgPT09ICdub2RlJyA/IHNpbS5yZXBhaXJOb2RlKGlkKSA6IHNpbS5yZXBhaXJMaW5rKGlkKTtcbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIDAuMDE2KTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB0eXBlIHsgRXJhSWQsIE5vZGVDb25maWcgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTVEFSVF9ZRUFSID0gMTk2OTtcbmV4cG9ydCBjb25zdCBWSUNUT1JZX1lFQVIgPSAxOTk1O1xuXG4vLyBHZW9ncmFwaGljIG5vcm1hbGl6ZWQgY29vcmRpbmF0ZXMgY2FsaWJyYXRlZCBkaXJlY3RseSB0byBhc3NldHMvYmFja2dyb3VuZHMvY29udGluZW50YWxfbWFwLnBuZ1xuZXhwb3J0IGNvbnN0IE5PREVfQ0FUQUxPRzogTm9kZUNvbmZpZ1tdID0gW1xuICAvLyAxOTY5IE9yaWdpbmFsIDQgQVJQQU5FVCBJTVAgTm9kZXNcbiAgeyBpZDogJ3NyaScsIGxhYmVsOiAnU1JJJywgY2l0eTogJ01lbmxvIFBhcmssIENBJywgbng6IDAuMTY4LCBueTogMC4zOTUsIGtpbmQ6ICdpbXAnLCBwcm90b2NvbDogJ05DUCcsIHVubG9ja1llYXI6IDE5NjkgfSxcbiAgeyBpZDogJ3Vjc2InLCBsYWJlbDogJ1VDU0InLCBjaXR5OiAnU2FudGEgQmFyYmFyYSwgQ0EnLCBueDogMC4xODgsIG55OiAwLjUwNSwga2luZDogJ2ltcCcsIHByb3RvY29sOiAnTkNQJywgdW5sb2NrWWVhcjogMTk2OSB9LFxuICB7IGlkOiAndWNsYScsIGxhYmVsOiAnVUNMQScsIGNpdHk6ICdMb3MgQW5nZWxlcywgQ0EnLCBueDogMC4yNDIsIG55OiAwLjU4MCwga2luZDogJ2ltcCcsIHByb3RvY29sOiAnTkNQJywgdW5sb2NrWWVhcjogMTk2OSB9LFxuICB7IGlkOiAndXRhaCcsIGxhYmVsOiAnVVRBSCcsIGNpdHk6ICdTYWx0IExha2UgQ2l0eSwgVVQnLCBueDogMC4zMjUsIG55OiAwLjM5NSwga2luZDogJ2ltcCcsIHByb3RvY29sOiAnTkNQJywgdW5sb2NrWWVhcjogMTk2OSB9LFxuXG4gIC8vIDE5NzFcdTIwMTMxOTczIEVhcmx5IEV4cGFuc2lvbiAoTkNQKVxuICB7IGlkOiAnY3UnLCBsYWJlbDogJ0JPVUxERVInLCBjaXR5OiAnQm91bGRlciwgQ08nLCBueDogMC40MTUsIG55OiAwLjQ0NSwga2luZDogJ2ltcCcsIHByb3RvY29sOiAnTkNQJywgdW5sb2NrWWVhcjogMTk3MSB9LFxuICB7IGlkOiAndWl1YycsIGxhYmVsOiAnVUlVQycsIGNpdHk6ICdVcmJhbmEsIElMJywgbng6IDAuNjE1LCBueTogMC40MDUsIGtpbmQ6ICdpbXAnLCBwcm90b2NvbDogJ05DUCcsIHVubG9ja1llYXI6IDE5NzIgfSxcblxuICAvLyAxOTc0XHUyMDEzMTk4MSBJbmNvbXBhdGlibGUgU3ViLU5ldHdvcmtzIChDWUNMQURFUyBFYXN0IENvYXN0ICYgQUxPSEEgU291dGgvTWlkd2VzdClcbiAgeyBpZDogJ21pdCcsIGxhYmVsOiAnTUlUL0JCTicsIGNpdHk6ICdDYW1icmlkZ2UsIE1BJywgbng6IDAuODM1LCBueTogMC4yNjUsIGtpbmQ6ICdpbXAnLCBwcm90b2NvbDogJ0NZQ0xBREVTJywgdW5sb2NrWWVhcjogMTk3NCB9LFxuICB7IGlkOiAnY211JywgbGFiZWw6ICdDTVUnLCBjaXR5OiAnUGl0dHNidXJnaCwgUEEnLCBueDogMC43MzUsIG55OiAwLjM2NSwga2luZDogJ2ltcCcsIHByb3RvY29sOiAnQ1lDTEFERVMnLCB1bmxvY2tZZWFyOiAxOTc1IH0sXG4gIHsgaWQ6ICd1dGV4JywgbGFiZWw6ICdVVEVYJywgY2l0eTogJ0F1c3RpbiwgVFgnLCBueDogMC40OTUsIG55OiAwLjY3NSwga2luZDogJ2ltcCcsIHByb3RvY29sOiAnQUxPSEEnLCB1bmxvY2tZZWFyOiAxOTc2IH0sXG4gIHsgaWQ6ICdndCcsIGxhYmVsOiAnR1RFQ0gnLCBjaXR5OiAnQXRsYW50YSwgR0EnLCBueDogMC43MDUsIG55OiAwLjU3NSwga2luZDogJ2ltcCcsIHByb3RvY29sOiAnQUxPSEEnLCB1bmxvY2tZZWFyOiAxOTc4IH0sXG4gIHsgaWQ6ICdueXUnLCBsYWJlbDogJ05ZVScsIGNpdHk6ICdOZXcgWW9yaywgTlknLCBueDogMC44MDUsIG55OiAwLjMyNSwga2luZDogJ2h1YicsIHByb3RvY29sOiAnQ1lDTEFERVMnLCB1bmxvY2tZZWFyOiAxOTgwIH0sXG5cbiAgLy8gMTk4M1x1MjAxMzE5OTUgTW9vcmUncyBMYXcgJiBQZXJzb25hbCBNaWNyb2NvbXB1dGVyIEJvb21cbiAgeyBpZDogJ3V3JywgbGFiZWw6ICdVVy1TRUEnLCBjaXR5OiAnU2VhdHRsZSwgV0EnLCBueDogMC4yMTUsIG55OiAwLjE5NSwga2luZDogJ3BjJywgcHJvdG9jb2w6ICdUQ1BJUCcsIHVubG9ja1llYXI6IDE5ODMgfSxcbiAgeyBpZDogJ3BhcmMnLCBsYWJlbDogJ1BBUkMnLCBjaXR5OiAnUGFsbyBBbHRvLCBDQScsIG54OiAwLjE0NSwgbnk6IDAuMzE1LCBraW5kOiAncGMnLCBwcm90b2NvbDogJ1RDUElQJywgdW5sb2NrWWVhcjogMTk4NCB9LFxuICB7IGlkOiAndW1uJywgbGFiZWw6ICdVTU4nLCBjaXR5OiAnTWlubmVhcG9saXMsIE1OJywgbng6IDAuNTQ1LCBueTogMC4yNTUsIGtpbmQ6ICdwYycsIHByb3RvY29sOiAnVENQSVAnLCB1bmxvY2tZZWFyOiAxOTg2IH0sXG4gIHsgaWQ6ICdrYycsIGxhYmVsOiAnS0MtTkVUJywgY2l0eTogJ0thbnNhcyBDaXR5LCBNTycsIG54OiAwLjUzNSwgbnk6IDAuNDY1LCBraW5kOiAncGMnLCBwcm90b2NvbDogJ1RDUElQJywgdW5sb2NrWWVhcjogMTk4OCB9LFxuICB7IGlkOiAncGh4JywgbGFiZWw6ICdQSFgtUEMnLCBjaXR5OiAnUGhvZW5peCwgQVonLCBueDogMC4zMDUsIG55OiAwLjU5NSwga2luZDogJ3BjJywgcHJvdG9jb2w6ICdUQ1BJUCcsIHVubG9ja1llYXI6IDE5ODkgfSxcbiAgeyBpZDogJ3VuYycsIGxhYmVsOiAnVU5DJywgY2l0eTogJ1JhbGVpZ2gsIE5DJywgbng6IDAuNzY4LCBueTogMC40OTUsIGtpbmQ6ICdwYycsIHByb3RvY29sOiAnVENQSVAnLCB1bmxvY2tZZWFyOiAxOTkxIH0sXG4gIHsgaWQ6ICdub2xhJywgbGFiZWw6ICdOT0xBJywgY2l0eTogJ05ldyBPcmxlYW5zLCBMQScsIG54OiAwLjYxNSwgbnk6IDAuNjg1LCBraW5kOiAncGMnLCBwcm90b2NvbDogJ1RDUElQJywgdW5sb2NrWWVhcjogMTk5MiB9LFxuICB7IGlkOiAnbWlhbWknLCBsYWJlbDogJ01JQU1JJywgY2l0eTogJ01pYW1pLCBGTCcsIG54OiAwLjc4NSwgbnk6IDAuNzQ1LCBraW5kOiAncGMnLCBwcm90b2NvbDogJ1RDUElQJywgdW5sb2NrWWVhcjogMTk5NCB9LFxuXTtcblxuLy8gSW5pdGlhbCAxOTY5IHNpbmdsZS1wYXRoIGNlbnRyYWxpemVkIGNoYWluIChpbnRlbnRpb25hbGx5IGZyYWdpbGUgdW50aWwgcGxheWVyIGFkZHMgbWVzaCByZWR1bmRhbmN5ISlcbmV4cG9ydCBjb25zdCBJTklUSUFMX0xJTktTOiBBcnJheTxbc3RyaW5nLCBzdHJpbmddPiA9IFtcbiAgWydzcmknLCAndWNzYiddLFxuICBbJ3Vjc2InLCAndWNsYSddLFxuICBbJ3VjbGEnLCAndXRhaCddLFxuXTtcblxuZXhwb3J0IGNvbnN0IEVSQV9JTkZPOiBSZWNvcmQ8RXJhSWQsIHsgbmFtZTogc3RyaW5nOyBzdWI6IHN0cmluZzsgc3RhcnRZZWFyOiBudW1iZXIgfT4gPSB7XG4gIGFycGFuZXQ6IHtcbiAgICBuYW1lOiAnRVJBIEk6IEFSUEFORVQgMTk2OScsXG4gICAgc3ViOiAnV2lyZSByZWR1bmRhbnQgbWVzaCBsaW5rcycsXG4gICAgc3RhcnRZZWFyOiAxOTY5LFxuICB9LFxuICBwcm90b2NvbHM6IHtcbiAgICBuYW1lOiAnRVJBIElJOiBQUk9UT0NPTCBXQVJTJyxcbiAgICBzdWI6ICdSZXNlYXJjaCAmIGFkb3B0IFRDUC9JUCcsXG4gICAgc3RhcnRZZWFyOiAxOTc0LFxuICB9LFxuICBtb29yZXNfbGF3OiB7XG4gICAgbmFtZTogXCJFUkEgSUlJOiBNT09SRSdTIExBV1wiLFxuICAgIHN1YjogJ1NjYWxlIFQxIHRydW5rcyBmb3IgUEMgYm9vbScsXG4gICAgc3RhcnRZZWFyOiAxOTgzLFxuICB9LFxuICBnbG9iYWw6IHtcbiAgICBuYW1lOiAnRVJBIElWOiBHTE9CQUwgSU5URVJORVQnLFxuICAgIHN1YjogJ01haW50YWluIHdvcmxkd2lkZSBiYWNrYm9uZScsXG4gICAgc3RhcnRZZWFyOiAxOTk1LFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IENPU1RTID0ge1xuICBuZXdMaW5rOiAzMCxcbiAgdXBncmFkZUxpbms6IDQ1LFxuICByZXBhaXJMaW5rOiAxMCxcbiAgcmVwYWlyTm9kZTogMTUsXG59O1xuXG5leHBvcnQgY29uc3QgUFJPVE9DT0xfQ09MT1JTOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge1xuICBOQ1A6IDB4MjJlNmZmLFxuICBDWUNMQURFUzogMHhmZjlmMmUsXG4gIEFMT0hBOiAweGU2NjZmZixcbiAgVENQSVA6IDB4MzhmMmI4LFxufTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ09TVFMsXG4gIEVSQV9JTkZPLFxuICBJTklUSUFMX0xJTktTLFxuICBOT0RFX0NBVEFMT0csXG4gIFNUQVJUX1lFQVIsXG4gIFZJQ1RPUllfWUVBUixcbn0gZnJvbSAnLi4vZGF0YS9uZXR3b3JrRGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIEVyYUlkLFxuICBJbnNwZWN0VGFyZ2V0LFxuICBMaW5rRW50aXR5LFxuICBOb2RlRW50aXR5LFxuICBQYWNrZXRFbnRpdHksXG4gIFByb3RvY29sVHlwZSxcbiAgU2NyZWVuTW9kZSxcbiAgU2ltU25hcHNob3QsXG4gIFNwYXJrRXZlbnQsXG4gIFRpY2tlck1lc3NhZ2UsXG4gIFRvb2xNb2RlLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc2Z4OiAoa2V5OiAncGFja2V0JyB8ICd3aXJlJyB8ICdjdXQnIHwgJ3JlcGFpcicgfCAnb3ZlcmxvYWQnIHwgJ3B1bmNoY2FyZCcgfCAncHJvYmUnIHwgJ21pbGVzdG9uZScgfCAndmljdG9yeScgfCAnY29sbGFwc2UnKSA9PiB2b2lkO1xuICBzdGF0ZUNoYW5nZWQ6IChzbmFwc2hvdDogU2ltU25hcHNob3QpID0+IHZvaWQ7XG59XG5cbmNvbnN0IE1BWF9QQUNLRVRTID0gMTQwO1xuY29uc3QgUFVOQ0hDQVJEX0NPT0xET1dOID0gMTI7XG5cbmV4cG9ydCBjbGFzcyBOZXR3b3JrU2ltIHtcbiAgcHVibGljIHJlYWRvbmx5IGV2ZW50cyA9IG5ldyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPigpO1xuXG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwdWJsaWMgeWVhciA9IFNUQVJUX1lFQVI7XG4gIHB1YmxpYyBlcmE6IEVyYUlkID0gJ2FycGFuZXQnO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgdXB0aW1lID0gMTAwO1xuICBwdWJsaWMgemVyb1VwdGltZVRpbWVyID0gMDtcbiAgcHVibGljIGJ1ZGdldCA9IDEzNTtcbiAgcHVibGljIGNvbmdlc3Rpb24gPSAwLjA4O1xuICBwdWJsaWMgcGFja2V0c0RlbGl2ZXJlZCA9IDA7XG4gIHB1YmxpYyBwYWNrZXRzRHJvcHBlZCA9IDA7XG4gIHB1YmxpYyB0Y3BJcFByb2dyZXNzID0gMDtcbiAgcHVibGljIHRjcElwVW5sb2NrZWQgPSBmYWxzZTtcbiAgcHVibGljIHRjcElwQWRvcHRlZCA9IGZhbHNlO1xuICBwdWJsaWMgZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgcHVibGljIHRvb2w6IFRvb2xNb2RlID0gJ3dpcmUnO1xuICBwdWJsaWMgcHVuY2hDYXJkQ29vbGRvd24gPSAwO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG5cbiAgcHVibGljIG5vZGVzOiBOb2RlRW50aXR5W10gPSBbXTtcbiAgcHVibGljIGxpbmtzOiBMaW5rRW50aXR5W10gPSBbXTtcbiAgcHVibGljIHBhY2tldHM6IFBhY2tldEVudGl0eVtdID0gW107XG4gIHB1YmxpYyBzcGFya3M6IFNwYXJrRXZlbnRbXSA9IFtdO1xuXG4gIHB1YmxpYyBpbnNwZWN0U2VsZWN0aW9uOiB7IHR5cGU6ICdnbG9iYWwnIHwgJ25vZGUnIHwgJ2xpbmsnOyBpZDogc3RyaW5nIH0gPSB7XG4gICAgdHlwZTogJ2dsb2JhbCcsXG4gICAgaWQ6ICdnbG9iYWwnLFxuICB9O1xuXG4gIHB1YmxpYyB0aWNrZXI6IFRpY2tlck1lc3NhZ2UgPSB7XG4gICAgdGFnOiAnW0FSUEFORVQgMTk2OV0nLFxuICAgIHRleHQ6ICc0IElNUCBub2RlcyBvbmxpbmUuIERyYWcgYmV0d2VlbiBub2RlcyB0byBhZGQgcmVkdW5kYW50IG1lc2ggdHJ1bmtzIScsXG4gICAgbGV2ZWw6ICdpbmZvJyxcbiAgfTtcblxuICBwcml2YXRlIG5leHRQYWNrZXRJZCA9IDE7XG4gIHByaXZhdGUgc3Bhd25BY2N1bSA9IDA7XG4gIHByaXZhdGUgaGF6YXJkVGltZXIgPSA1LjU7XG4gIHByaXZhdGUgc3Rvcm1UaW1lciA9IDI2O1xuICBwcml2YXRlIGVhcmx5Q3V0VHJpZ2dlcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgZWFybHlNZXNoVGlwU2hvd24gPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbGFwc2VkU2ltID0gMDtcbiAgcHJpdmF0ZSBybmdTdGF0ZSA9IDE5NjkxMDI5O1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMucmVzZXQoJ3RpdGxlJyk7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBzbyB3aW5kb3cuZ2FtZS5zaW0oKSBiZWhhdmVzIHByZWRpY3RhYmx5XG4gICAgdGhpcy5ybmdTdGF0ZSA9ICh0aGlzLnJuZ1N0YXRlICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1N0YXRlIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHB1YmxpYyByZXNldCh0YXJnZXRTY3JlZW46IFNjcmVlbk1vZGUgPSAncGxheWluZycpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHRhcmdldFNjcmVlbjtcbiAgICB0aGlzLnllYXIgPSBTVEFSVF9ZRUFSO1xuICAgIHRoaXMuZXJhID0gJ2FycGFuZXQnO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMudXB0aW1lID0gMTAwO1xuICAgIHRoaXMuemVyb1VwdGltZVRpbWVyID0gMDtcbiAgICB0aGlzLmJ1ZGdldCA9IDEzNTtcbiAgICB0aGlzLmNvbmdlc3Rpb24gPSAwLjA4O1xuICAgIHRoaXMucGFja2V0c0RlbGl2ZXJlZCA9IDA7XG4gICAgdGhpcy5wYWNrZXRzRHJvcHBlZCA9IDA7XG4gICAgdGhpcy50Y3BJcFByb2dyZXNzID0gMDtcbiAgICB0aGlzLnRjcElwVW5sb2NrZWQgPSBmYWxzZTtcbiAgICB0aGlzLnRjcElwQWRvcHRlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgICB0aGlzLnRvb2wgPSAnd2lyZSc7XG4gICAgdGhpcy5wdW5jaENhcmRDb29sZG93biA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcblxuICAgIHRoaXMubm9kZXMgPSBbXTtcbiAgICB0aGlzLmxpbmtzID0gW107XG4gICAgdGhpcy5wYWNrZXRzID0gW107XG4gICAgdGhpcy5zcGFya3MgPSBbXTtcbiAgICB0aGlzLmluc3BlY3RTZWxlY3Rpb24gPSB7IHR5cGU6ICdnbG9iYWwnLCBpZDogJ2dsb2JhbCcgfTtcblxuICAgIHRoaXMubmV4dFBhY2tldElkID0gMTtcbiAgICB0aGlzLnNwYXduQWNjdW0gPSAwO1xuICAgIHRoaXMuaGF6YXJkVGltZXIgPSA2LjU7XG4gICAgdGhpcy5zdG9ybVRpbWVyID0gMjg7XG4gICAgdGhpcy5lYXJseUN1dFRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIHRoaXMuZWFybHlNZXNoVGlwU2hvd24gPSBmYWxzZTtcbiAgICB0aGlzLmVsYXBzZWRTaW0gPSAwO1xuICAgIHRoaXMucm5nU3RhdGUgPSAxOTY5MTAyOTtcblxuICAgIC8vIFNlZWQgaW5pdGlhbCAxOTY5IDQgQVJQQU5FVCBub2Rlc1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIE5PREVfQ0FUQUxPRykge1xuICAgICAgaWYgKGNmZy51bmxvY2tZZWFyIDw9IFNUQVJUX1lFQVIpIHtcbiAgICAgICAgdGhpcy5hZGROb2RlRnJvbUNvbmZpZyhjZmcsIHRydWUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNlZWQgaW5pdGlhbCBzaW5nbGUtcGF0aCBjZW50cmFsaXplZCBjaGFpblxuICAgIGZvciAoY29uc3QgW2EsIGJdIG9mIElOSVRJQUxfTElOS1MpIHtcbiAgICAgIHRoaXMuY3JlYXRlTGlua0ludGVybmFsKGEsIGIsIDEpO1xuICAgIH1cblxuICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgJ1tBUlBBTkVUIDE5NjldJyxcbiAgICAgICc0IElNUCBub2RlcyBvbmxpbmUgb24gYSBzaW5nbGUtcGF0aCBjaGFpbi4gRHJhZyBiZXR3ZWVuIG5vZGVzIHRvIHdpcmUgYSByZXNpbGllbnQgbWVzaCEnLFxuICAgICAgJ2luZm8nXG4gICAgKTtcblxuICAgIC8vIFNlZWQgYSBmZXcgaW5pdGlhbCBwYWNrZXRzIHNvIGV2ZW4gdGhlIHRpdGxlIGJhY2tncm91bmQgaXMgYWxpdmUgd2l0aCBnbG93aW5nIHB1bHNlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgICB0aGlzLnNwYXduUGFja2V0KCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5yZXNldCgncGxheWluZycpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicgfHwgdGhpcy5zY3JlZW4gPT09ICd2aWN0b3J5Jykge1xuICAgICAgdGhpcy5yZXNldCgncGxheWluZycpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBlbnRlckVuZGxlc3NNb2RlKCk6IHZvaWQge1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSB0cnVlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zZXRUaWNrZXIoXG4gICAgICAnW0VORExFU1MgQkFDS0JPTkVdJyxcbiAgICAgICdHbG9iYWwgSW50ZXJuZXQgb25saW5lISBLZWVwIHNjYWxpbmcgZmliZXIgbGlua3MgYXMgd29ybGR3aWRlIFBDIHRyYWZmaWMgc3VyZ2VzLicsXG4gICAgICAnaW5mbydcbiAgICApO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0VG9vbCh0b29sOiBUb29sTW9kZSk6IHZvaWQge1xuICAgIHRoaXMudG9vbCA9IHRvb2w7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRUaWNrZXIodGFnOiBzdHJpbmcsIHRleHQ6IHN0cmluZywgbGV2ZWw6ICdpbmZvJyB8ICd3YXJuJyB8ICdhbGVydCcpOiB2b2lkIHtcbiAgICB0aGlzLnRpY2tlciA9IHsgdGFnLCB0ZXh0LCBsZXZlbCB9O1xuICB9XG5cbiAgcHJpdmF0ZSBhZGROb2RlRnJvbUNvbmZpZyhjZmc6ICh0eXBlb2YgTk9ERV9DQVRBTE9HKVtudW1iZXJdLCBpbnN0YW50ID0gZmFsc2UpOiBOb2RlRW50aXR5IHtcbiAgICBjb25zdCBwcm90b2NvbDogUHJvdG9jb2xUeXBlID0gdGhpcy50Y3BJcEFkb3B0ZWQgPyAnVENQSVAnIDogY2ZnLnByb3RvY29sO1xuICAgIGNvbnN0IG5vZGU6IE5vZGVFbnRpdHkgPSB7XG4gICAgICBpZDogY2ZnLmlkLFxuICAgICAgbGFiZWw6IGNmZy5sYWJlbCxcbiAgICAgIGNpdHk6IGNmZy5jaXR5LFxuICAgICAgbng6IGNmZy5ueCxcbiAgICAgIG55OiBjZmcubnksXG4gICAgICBraW5kOiB0aGlzLnRjcElwQWRvcHRlZCAmJiBjZmcua2luZCA9PT0gJ2ltcCcgPyAnaHViJyA6IGNmZy5raW5kLFxuICAgICAgcHJvdG9jb2wsXG4gICAgICBsb2FkOiAwLFxuICAgICAgY2FwYWNpdHk6IGNmZy5raW5kID09PSAnaHViJyA/IDE0IDogY2ZnLmtpbmQgPT09ICdwYycgPyA4IDogMTAsXG4gICAgICBvdmVybG9hZGVkOiBmYWxzZSxcbiAgICAgIG92ZXJsb2FkVGltZXI6IDAsXG4gICAgICBzdG9ybVRpbWVyOiAwLFxuICAgICAgcHVsc2VQaGFzZTogdGhpcy5yYW5kKCkgKiBNYXRoLlBJICogMixcbiAgICAgIHNwYXduQW5pbTogaW5zdGFudCA/IDEgOiAwLFxuICAgICAgZGVsaXZlcmVkSGVyZTogMCxcbiAgICB9O1xuICAgIHRoaXMubm9kZXMucHVzaChub2RlKTtcbiAgICByZXR1cm4gbm9kZTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTGlua0ludGVybmFsKGFJZDogc3RyaW5nLCBiSWQ6IHN0cmluZywgdGllcjogMSB8IDIpOiBMaW5rRW50aXR5IHwgbnVsbCB7XG4gICAgaWYgKGFJZCA9PT0gYklkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBleGlzdGluZyA9IHRoaXMuZmluZExpbmtCZXR3ZWVuKGFJZCwgYklkKTtcbiAgICBpZiAoZXhpc3RpbmcpIHJldHVybiBleGlzdGluZztcbiAgICBjb25zdCBsaW5rOiBMaW5rRW50aXR5ID0ge1xuICAgICAgaWQ6IGAke2FJZH1fXyR7YklkfWAsXG4gICAgICBmcm9tSWQ6IGFJZCxcbiAgICAgIHRvSWQ6IGJJZCxcbiAgICAgIHRpZXIsXG4gICAgICBjYXBhY2l0eTogdGllciA9PT0gMiA/IDEyIDogNSxcbiAgICAgIGxvYWQ6IDAsXG4gICAgICBhY3RpdmVQYWNrZXRzOiAwLFxuICAgICAgY3V0OiBmYWxzZSxcbiAgICAgIGhpZGRlbkJyZWFrOiBmYWxzZSxcbiAgICAgIHJldmVhbGVkQnJlYWs6IGZhbHNlLFxuICAgICAgcHJpb3JpdHk6ICdub3JtYWwnLFxuICAgICAgc3BhcmtUaW1lcjogMCxcbiAgICAgIHByb2JlSGlnaGxpZ2h0OiAwLFxuICAgICAgcGF0Y2hCb29zdFRpbWVyOiAwLFxuICAgIH07XG4gICAgdGhpcy5saW5rcy5wdXNoKGxpbmspO1xuICAgIHJldHVybiBsaW5rO1xuICB9XG5cbiAgcHVibGljIGZpbmROb2RlKGlkOiBzdHJpbmcpOiBOb2RlRW50aXR5IHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gdGhpcy5ub2Rlcy5maW5kKChuKSA9PiBuLmlkID09PSBpZCk7XG4gIH1cblxuICBwdWJsaWMgZmluZExpbmsoaWQ6IHN0cmluZyk6IExpbmtFbnRpdHkgfCB1bmRlZmluZWQge1xuICAgIHJldHVybiB0aGlzLmxpbmtzLmZpbmQoKGwpID0+IGwuaWQgPT09IGlkKTtcbiAgfVxuXG4gIHB1YmxpYyBmaW5kTGlua0JldHdlZW4oYUlkOiBzdHJpbmcsIGJJZDogc3RyaW5nKTogTGlua0VudGl0eSB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMubGlua3MuZmluZChcbiAgICAgIChsKSA9PiAobC5mcm9tSWQgPT09IGFJZCAmJiBsLnRvSWQgPT09IGJJZCkgfHwgKGwuZnJvbUlkID09PSBiSWQgJiYgbC50b0lkID09PSBhSWQpXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBjb25uZWN0Tm9kZXMoZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IGZyb21JZCA9PT0gdG9JZCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGEgPSB0aGlzLmZpbmROb2RlKGZyb21JZCk7XG4gICAgY29uc3QgYiA9IHRoaXMuZmluZE5vZGUodG9JZCk7XG4gICAgaWYgKCFhIHx8ICFiKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBleGlzdGluZyA9IHRoaXMuZmluZExpbmtCZXR3ZWVuKGZyb21JZCwgdG9JZCk7XG4gICAgaWYgKGV4aXN0aW5nKSB7XG4gICAgICAvLyBSZXBhaXIgaWYgYnJva2VuLCBvciB1cGdyYWRlIHRvIFRpZXIgMiBIaWdoLUNhcGFjaXR5IFQxXG4gICAgICBpZiAoZXhpc3RpbmcuY3V0IHx8IGV4aXN0aW5nLnJldmVhbGVkQnJlYWspIHtcbiAgICAgICAgcmV0dXJuIHRoaXMucmVwYWlyTGluayhleGlzdGluZy5pZCk7XG4gICAgICB9XG4gICAgICBpZiAoZXhpc3RpbmcudGllciA9PT0gMSkge1xuICAgICAgICBpZiAodGhpcy5idWRnZXQgPCBDT1NUUy51cGdyYWRlTGluaykge1xuICAgICAgICAgIHRoaXMuc2V0VGlja2VyKCdbQlVER0VUIExPV10nLCBgTmVlZCAke0NPU1RTLnVwZ3JhZGVMaW5rfSBCVyBidWRnZXQgdG8gdXBncmFkZSB0cnVuayB0byBIaWdoLUNhcCBUMS5gLCAnd2FybicpO1xuICAgICAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYnVkZ2V0IC09IENPU1RTLnVwZ3JhZGVMaW5rO1xuICAgICAgICBleGlzdGluZy50aWVyID0gMjtcbiAgICAgICAgZXhpc3RpbmcuY2FwYWNpdHkgPSAxMjtcbiAgICAgICAgdGhpcy5zY29yZSArPSA2MDtcbiAgICAgICAgdGhpcy5hZGRTcGFyaygoYS5ueCArIGIubngpIC8gMiwgKGEubnkgKyBiLm55KSAvIDIsICdyZXBhaXInLCAwLjY1KTtcbiAgICAgICAgdGhpcy5zZXRUaWNrZXIoJ1tUUlVOSyBVUEdSQURFRF0nLCBgJHthLmxhYmVsfSBcdTIxOTQgJHtiLmxhYmVsfSB1cGdyYWRlZCB0byBIaWdoLUNhcGFjaXR5IFQxIEZpYmVyIWAsICdpbmZvJyk7XG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICd3aXJlJyk7XG4gICAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmJ1ZGdldCA8IENPU1RTLm5ld0xpbmspIHtcbiAgICAgIHRoaXMuc2V0VGlja2VyKCdbQlVER0VUIExPV10nLCBgTmVlZCAke0NPU1RTLm5ld0xpbmt9IEJXIGJ1ZGdldCB0byBsYXkgYSBuZXcgdHJ1bmsgbGluZS5gLCAnd2FybicpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmJ1ZGdldCAtPSBDT1NUUy5uZXdMaW5rO1xuICAgIHRoaXMuY3JlYXRlTGlua0ludGVybmFsKGZyb21JZCwgdG9JZCwgMSk7XG4gICAgdGhpcy5zY29yZSArPSA0NTtcbiAgICB0aGlzLmFkZFNwYXJrKChhLm54ICsgYi5ueCkgLyAyLCAoYS5ueSArIGIubnkpIC8gMiwgJ3JlcGFpcicsIDAuNTUpO1xuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICd3aXJlJyk7XG5cbiAgICBpZiAoIXRoaXMuZWFybHlNZXNoVGlwU2hvd24gJiYgdGhpcy5saW5rcy5sZW5ndGggPj0gNCkge1xuICAgICAgdGhpcy5lYXJseU1lc2hUaXBTaG93biA9IHRydWU7XG4gICAgICB0aGlzLnNldFRpY2tlcihcbiAgICAgICAgJ1tNRVNIIFJFRFVOREFOQ1ldJyxcbiAgICAgICAgJ1JlZHVuZGFudCBsb29wIGVzdGFibGlzaGVkISBQYWNrZXRzIG5vdyBkeW5hbWljYWxseSByZXJvdXRlIGFyb3VuZCBzZXZlcmVkIHRydW5rcy4nLFxuICAgICAgICAnaW5mbydcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2V0VGlja2VyKCdbVFJVTksgT05MSU5FXScsIGBXaXJlZCB0cnVuayAke2EubGFiZWx9IFx1MjE5NCAke2IubGFiZWx9LmAsICdpbmZvJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVwYWlyTGluayhsaW5rSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGxpbmsgPSB0aGlzLmZpbmRMaW5rKGxpbmtJZCk7XG4gICAgaWYgKCFsaW5rKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKCFsaW5rLmN1dCAmJiAhbGluay5yZXZlYWxlZEJyZWFrKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuYnVkZ2V0IDwgQ09TVFMucmVwYWlyTGluaykge1xuICAgICAgdGhpcy5zZXRUaWNrZXIoJ1tCVURHRVQgTE9XXScsIGBOZWVkICR7Q09TVFMucmVwYWlyTGlua30gQlcgYnVkZ2V0IHRvIHNwbGljZSB0cnVuayBsaW5lLmAsICd3YXJuJyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuYnVkZ2V0IC09IENPU1RTLnJlcGFpckxpbms7XG4gICAgbGluay5jdXQgPSBmYWxzZTtcbiAgICBsaW5rLmhpZGRlbkJyZWFrID0gZmFsc2U7XG4gICAgbGluay5yZXZlYWxlZEJyZWFrID0gZmFsc2U7XG4gICAgbGluay5zcGFya1RpbWVyID0gMDtcbiAgICB0aGlzLnNjb3JlICs9IDM1O1xuICAgIHRoaXMudXB0aW1lID0gTWF0aC5taW4oMTAwLCB0aGlzLnVwdGltZSArIDQpO1xuXG4gICAgY29uc3QgYSA9IHRoaXMuZmluZE5vZGUobGluay5mcm9tSWQpO1xuICAgIGNvbnN0IGIgPSB0aGlzLmZpbmROb2RlKGxpbmsudG9JZCk7XG4gICAgaWYgKGEgJiYgYikge1xuICAgICAgdGhpcy5hZGRTcGFyaygoYS5ueCArIGIubngpIC8gMiwgKGEubnkgKyBiLm55KSAvIDIsICdyZXBhaXInLCAwLjYpO1xuICAgICAgdGhpcy5zZXRUaWNrZXIoJ1tMSU5FIFNQTElDRURdJywgYFJlcGFpcmVkIHRydW5rICR7YS5sYWJlbH0gXHUyMTk0ICR7Yi5sYWJlbH0uIFRyYWZmaWMgcmVzdW1pbmcuYCwgJ2luZm8nKTtcbiAgICB9XG4gICAgdGhpcy5ldmVudHMuZW1pdCgnc2Z4JywgJ3JlcGFpcicpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVwYWlyTm9kZShub2RlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLmZpbmROb2RlKG5vZGVJZCk7XG4gICAgaWYgKCFub2RlIHx8ICFub2RlLm92ZXJsb2FkZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5idWRnZXQgPCBDT1NUUy5yZXBhaXJOb2RlKSB7XG4gICAgICB0aGlzLnNldFRpY2tlcignW0JVREdFVCBMT1ddJywgYE5lZWQgJHtDT1NUUy5yZXBhaXJOb2RlfSBCVyBidWRnZXQgdG8gcmVwbGFjZSBibG93biB2YWN1dW0gdHViZXMuYCwgJ3dhcm4nKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5idWRnZXQgLT0gQ09TVFMucmVwYWlyTm9kZTtcbiAgICBub2RlLm92ZXJsb2FkZWQgPSBmYWxzZTtcbiAgICBub2RlLm92ZXJsb2FkVGltZXIgPSAwO1xuICAgIG5vZGUubG9hZCA9IE1hdGgubWluKG5vZGUubG9hZCwgMC4yNSk7XG4gICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICB0aGlzLnVwdGltZSA9IE1hdGgubWluKDEwMCwgdGhpcy51cHRpbWUgKyA1KTtcbiAgICB0aGlzLmFkZFNwYXJrKG5vZGUubngsIG5vZGUubnksICdyZXBhaXInLCAwLjcpO1xuICAgIHRoaXMuc2V0VGlja2VyKCdbTk9ERSBSRVNUT1JFRF0nLCBgUmVwbGFjZWQgYmxvd24gdHViZXMgYXQgJHtub2RlLmxhYmVsfS4gTm9kZSBiYWNrIG9ubGluZSFgLCAnaW5mbycpO1xuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdyZXBhaXInKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGhhbmRsZUxpbmtDbGljayhsaW5rSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGxpbmsgPSB0aGlzLmZpbmRMaW5rKGxpbmtJZCk7XG4gICAgaWYgKCFsaW5rKSByZXR1cm4gZmFsc2U7XG5cbiAgICBpZiAodGhpcy50b29sID09PSAnb3NjaWxsb3Njb3BlJykge1xuICAgICAgdGhpcy5pbnNwZWN0U2VsZWN0aW9uID0geyB0eXBlOiAnbGluaycsIGlkOiBsaW5rLmlkIH07XG4gICAgICB0aGlzLmV2ZW50cy5lbWl0KCdzZngnLCAncHJvYmUnKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy50b29sID09PSAncHJvYmUnKSB7XG4gICAgICByZXR1cm4gdGhpcy51c2VDb3BwZXJQcm9iZUF0TGluayhsaW5rKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy50b29sID09PSAncHVuY2hjYXJkJykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuZmluZE5vZGUobGluay5mcm9tSWQpO1xuICAgICAgY29uc3QgYiA9IHRoaXMuZmluZE5vZGUobGluay50b0lkKTtcbiAgICAgIGlmIChhICYmIGIpIHJldHVybiB0aGlzLnRyaWdnZXJQdW5jaENhcmQoKGEubnggKyBiLm54KSAvIDIsIChhLm55ICsgYi5ueSkgLyAyKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBXaXJlL1JlcGFpciB0b29sOiByZXBhaXIgYnJva2VuLCBlbHNlIHVwZ3JhZGUgVDEgb3IgY3ljbGUgcHJpb3JpdHlcbiAgICBpZiAobGluay5jdXQgfHwgbGluay5yZXZlYWxlZEJyZWFrKSB7XG4gICAgICByZXR1cm4gdGhpcy5yZXBhaXJMaW5rKGxpbmsuaWQpO1xuICAgIH1cblxuICAgIC8vIElmIGhlYWx0aHkgVGllciAxIGFuZCBwbGF5ZXIgaGFzIHVwZ3JhZGUgYnVkZ2V0LCB1cGdyYWRlOyBvdGhlcndpc2UgdG9nZ2xlIHJvdXRpbmcgcHJpb3JpdHlcbiAgICBpZiAobGluay50aWVyID09PSAxICYmIHRoaXMuYnVkZ2V0ID49IENPU1RTLnVwZ3JhZGVMaW5rKSB7XG4gICAgICByZXR1cm4gdGhpcy5jb25uZWN0Tm9kZXMobGluay5mcm9tSWQsIGxpbmsudG9JZCk7XG4gICAgfVxuXG4gICAgbGluay5wcmlvcml0eSA9IGxpbmsucHJpb3JpdHkgPT09ICdub3JtYWwnID8gJ2hpZ2gnIDogbGluay5wcmlvcml0eSA9PT0gJ2hpZ2gnID8gJ2F2b2lkJyA6ICdub3JtYWwnO1xuICAgIGNvbnN0IGEgPSB0aGlzLmZpbmROb2RlKGxpbmsuZnJvbUlkKTtcbiAgICBjb25zdCBiID0gdGhpcy5maW5kTm9kZShsaW5rLnRvSWQpO1xuICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgJ1tST1VUSU5HIFRBQkxFXScsXG4gICAgICBgJHthPy5sYWJlbCA/PyAnPyd9IFx1MjE5NCAke2I/LmxhYmVsID8/ICc/J30gcHJpb3JpdHkgc2V0IHRvICR7bGluay5wcmlvcml0eS50b1VwcGVyQ2FzZSgpfS5gLFxuICAgICAgJ2luZm8nXG4gICAgKTtcbiAgICB0aGlzLmV2ZW50cy5lbWl0KCdzZngnLCAncGFja2V0Jyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBoYW5kbGVOb2RlQ2xpY2sobm9kZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBub2RlID0gdGhpcy5maW5kTm9kZShub2RlSWQpO1xuICAgIGlmICghbm9kZSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKHRoaXMudG9vbCA9PT0gJ29zY2lsbG9zY29wZScpIHtcbiAgICAgIHRoaXMuaW5zcGVjdFNlbGVjdGlvbiA9IHsgdHlwZTogJ25vZGUnLCBpZDogbm9kZS5pZCB9O1xuICAgICAgdGhpcy5ldmVudHMuZW1pdCgnc2Z4JywgJ3Byb2JlJyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudG9vbCA9PT0gJ3B1bmNoY2FyZCcpIHtcbiAgICAgIHJldHVybiB0aGlzLnRyaWdnZXJQdW5jaENhcmQobm9kZS5ueCwgbm9kZS5ueSk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudG9vbCA9PT0gJ3Byb2JlJykge1xuICAgICAgcmV0dXJuIHRoaXMudXNlQ29wcGVyUHJvYmUobm9kZS5ueCwgbm9kZS5ueSk7XG4gICAgfVxuXG4gICAgaWYgKG5vZGUub3ZlcmxvYWRlZCkge1xuICAgICAgcmV0dXJuIHRoaXMucmVwYWlyTm9kZShub2RlLmlkKTtcbiAgICB9XG5cbiAgICAvLyBJbnNwZWN0IG5vZGUgZ2VudGx5IHdoZW4gdGFwcGVkXG4gICAgdGhpcy5pbnNwZWN0U2VsZWN0aW9uID0geyB0eXBlOiAnbm9kZScsIGlkOiBub2RlLmlkIH07XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB1c2VDb3BwZXJQcm9iZUF0TGluayhsaW5rOiBMaW5rRW50aXR5KTogYm9vbGVhbiB7XG4gICAgY29uc3QgYSA9IHRoaXMuZmluZE5vZGUobGluay5mcm9tSWQpO1xuICAgIGNvbnN0IGIgPSB0aGlzLmZpbmROb2RlKGxpbmsudG9JZCk7XG4gICAgY29uc3QgbXggPSBhICYmIGIgPyAoYS5ueCArIGIubngpIC8gMiA6IDAuNTtcbiAgICBjb25zdCBteSA9IGEgJiYgYiA/IChhLm55ICsgYi5ueSkgLyAyIDogMC41O1xuICAgIHJldHVybiB0aGlzLnVzZUNvcHBlclByb2JlKG14LCBteSk7XG4gIH1cblxuICBwdWJsaWMgdXNlQ29wcGVyUHJvYmUobng6IG51bWJlciwgbnk6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5hZGRTcGFyayhueCwgbnksICdwcm9iZScsIDAuNzUpO1xuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdwcm9iZScpO1xuXG4gICAgbGV0IGZvdW5kQ291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgbGluayBvZiB0aGlzLmxpbmtzKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5maW5kTm9kZShsaW5rLmZyb21JZCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5maW5kTm9kZShsaW5rLnRvSWQpO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGRpc3QgPSBwb2ludFRvU2VnbWVudERpc3QobngsIG55LCBhLm54LCBhLm55LCBiLm54LCBiLm55KTtcbiAgICAgIGlmIChkaXN0IDw9IDAuMTQpIHtcbiAgICAgICAgbGluay5wcm9iZUhpZ2hsaWdodCA9IDEuNjtcbiAgICAgICAgaWYgKGxpbmsuaGlkZGVuQnJlYWsgJiYgIWxpbmsucmV2ZWFsZWRCcmVhaykge1xuICAgICAgICAgIGxpbmsucmV2ZWFsZWRCcmVhayA9IHRydWU7XG4gICAgICAgICAgZm91bmRDb3VudCsrO1xuICAgICAgICAgIHRoaXMuYnVkZ2V0ICs9IDEyO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gNTU7XG4gICAgICAgICAgdGhpcy5hZGRTcGFyaygoYS5ueCArIGIubngpIC8gMiwgKGEubnkgKyBiLm55KSAvIDIsICdjdXQnLCAwLjcpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGZvdW5kQ291bnQgPiAwKSB7XG4gICAgICB0aGlzLnNldFRpY2tlcihcbiAgICAgICAgJ1tQUk9CRSBISVRdJyxcbiAgICAgICAgYENvbnRpbnVpdHkgdGVzdCByZXZlYWxlZCAke2ZvdW5kQ291bnR9IHNpbGVudCBsaW5lIGJyZWFrJHtmb3VuZENvdW50ID4gMSA/ICdzJyA6ICcnfSEgQ2xpY2sgd2l0aCBXaXJlL0ZpeCB0byBzcGxpY2UuYCxcbiAgICAgICAgJ3dhcm4nXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNldFRpY2tlcignW0NPUFBFUiBQUk9CRV0nLCAnTGluZSBjb250aW51aXR5IG5vbWluYWwgaW4gc2Nhbm5lZCBzZWN0b3IuJywgJ2luZm8nKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gZm91bmRDb3VudCA+IDA7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclB1bmNoQ2FyZChueCA9IDAuNSwgbnkgPSAwLjQ1KTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5wdW5jaENhcmRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgICAnW1BVTkNIIENBUkRdJyxcbiAgICAgICAgYERlY2sgcmVjaGFyZ2luZyAoJHtNYXRoLmNlaWwodGhpcy5wdW5jaENhcmRDb29sZG93bil9cyByZW1haW5pbmcpLmAsXG4gICAgICAgICd3YXJuJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5wdW5jaENhcmRDb29sZG93biA9IFBVTkNIQ0FSRF9DT09MRE9XTjtcbiAgICB0aGlzLmFkZFNwYXJrKG54LCBueSwgJ3BhdGNoJywgMS4wKTtcbiAgICB0aGlzLmV2ZW50cy5lbWl0KCdzZngnLCAncHVuY2hjYXJkJyk7XG5cbiAgICBsZXQgcGF0Y2hlZCA9IDA7XG4gICAgLy8gUXVpY2stcGF0Y2ggcmVwYWlycyBicm9rZW4vaGlkZGVuIGxpbmtzLCBjbGVhcnMgYmxvd24gdHViZXMsIGFuZCBib29zdHMgbmVhcmJ5IHRydW5rc1xuICAgIGZvciAoY29uc3QgbGluayBvZiB0aGlzLmxpbmtzKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5maW5kTm9kZShsaW5rLmZyb21JZCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5maW5kTm9kZShsaW5rLnRvSWQpO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGQgPSBwb2ludFRvU2VnbWVudERpc3QobngsIG55LCBhLm54LCBhLm55LCBiLm54LCBiLm55KTtcbiAgICAgIGlmIChkIDw9IDAuMjgpIHtcbiAgICAgICAgaWYgKGxpbmsuY3V0IHx8IGxpbmsuaGlkZGVuQnJlYWsgfHwgbGluay5yZXZlYWxlZEJyZWFrKSB7XG4gICAgICAgICAgbGluay5jdXQgPSBmYWxzZTtcbiAgICAgICAgICBsaW5rLmhpZGRlbkJyZWFrID0gZmFsc2U7XG4gICAgICAgICAgbGluay5yZXZlYWxlZEJyZWFrID0gZmFsc2U7XG4gICAgICAgICAgcGF0Y2hlZCsrO1xuICAgICAgICB9XG4gICAgICAgIGxpbmsucGF0Y2hCb29zdFRpbWVyID0gNi4wO1xuICAgICAgICBsaW5rLmxvYWQgPSBNYXRoLm1heCgwLCBsaW5rLmxvYWQgKiAwLjM1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5ub2Rlcykge1xuICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3Qobm9kZS5ueCAtIG54LCBub2RlLm55IC0gbnkpO1xuICAgICAgaWYgKGQgPD0gMC4yOCkge1xuICAgICAgICBpZiAobm9kZS5vdmVybG9hZGVkKSB7XG4gICAgICAgICAgbm9kZS5vdmVybG9hZGVkID0gZmFsc2U7XG4gICAgICAgICAgbm9kZS5vdmVybG9hZFRpbWVyID0gMDtcbiAgICAgICAgICBwYXRjaGVkKys7XG4gICAgICAgIH1cbiAgICAgICAgbm9kZS5sb2FkID0gTWF0aC5tYXgoMCwgbm9kZS5sb2FkICogMC4zNSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRmx1c2ggc3RhbGxlZCBwYWNrZXRzIGJhY2sgaW50byBtb3Rpb25cbiAgICBmb3IgKGNvbnN0IHBrdCBvZiB0aGlzLnBhY2tldHMpIHtcbiAgICAgIGlmIChwa3Quc3RhbGxlZCkge1xuICAgICAgICBwa3Quc3RhbGxlZCA9IGZhbHNlO1xuICAgICAgICBwa3Quc3RhbGxUaW1lID0gMDtcbiAgICAgICAgcGt0LmdyYXlGYWRlID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnNjb3JlICs9IDQwICsgcGF0Y2hlZCAqIDI1O1xuICAgIHRoaXMudXB0aW1lID0gTWF0aC5taW4oMTAwLCB0aGlzLnVwdGltZSArIDYpO1xuICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgJ1tQVU5DSCBDQVJEIFBBVENIXScsXG4gICAgICBwYXRjaGVkID4gMFxuICAgICAgICA/IGBRdWljay1wYXRjaCBkZXBsb3llZCEgQ2xlYXJlZCAke3BhdGNoZWR9IGZhdWx0JHtwYXRjaGVkID4gMSA/ICdzJyA6ICcnfSBhbmQgYm9vc3RlZCBsb2NhbCByb3V0aW5nLmBcbiAgICAgICAgOiAnUXVpY2stcGF0Y2ggcm91dGluZyB0YWJsZSBsb2FkZWQhIExvY2FsIHRydW5rIHRocm91Z2hwdXQgYm9vc3RlZCBmb3IgNnMuJyxcbiAgICAgICdpbmZvJ1xuICAgICk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBhZG9wdFRjcElwKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8ICF0aGlzLnRjcElwVW5sb2NrZWQgfHwgdGhpcy50Y3BJcEFkb3B0ZWQpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLnRjcElwQWRvcHRlZCA9IHRydWU7XG4gICAgdGhpcy50Y3BJcFByb2dyZXNzID0gMTAwO1xuICAgIHRoaXMuc2NvcmUgKz0gNTAwO1xuICAgIHRoaXMuYnVkZ2V0ICs9IDk1O1xuICAgIHRoaXMudXB0aW1lID0gTWF0aC5taW4oMTAwLCB0aGlzLnVwdGltZSArIDE4KTtcblxuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLm5vZGVzKSB7XG4gICAgICBub2RlLnByb3RvY29sID0gJ1RDUElQJztcbiAgICAgIGlmIChub2RlLmtpbmQgPT09ICdpbXAnKSB7XG4gICAgICAgIG5vZGUua2luZCA9ICdodWInO1xuICAgICAgICBub2RlLmNhcGFjaXR5ID0gMTQ7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgcGt0IG9mIHRoaXMucGFja2V0cykge1xuICAgICAgcGt0LnByb3RvY29sID0gJ1RDUElQJztcbiAgICAgIHBrdC5taXNtYXRjaEJvdW5jZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuYWRkU3BhcmsoMC41LCAwLjQ1LCAndGNwaXAnLCAxLjQpO1xuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdtaWxlc3RvbmUnKTtcbiAgICB0aGlzLnNldFRpY2tlcihcbiAgICAgICdbVENQL0lQIFNUQU5EQVJEIEFET1BURURdJyxcbiAgICAgICdPcGVuIFRDUC9JUCBwcm90b2NvbHMgdW5pZmllZCBhbGwgcmVnaW9uYWwgc3ViLW5ldHdvcmtzIGludG8gb25lIGNvbnRpbmVudGFsIEludGVybmV0IScsXG4gICAgICAnaW5mbydcbiAgICApO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdFJhdzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihNYXRoLm1heChkdFJhdywgMCksIDAuMSk7XG4gICAgaWYgKHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICB0aGlzLmVsYXBzZWRTaW0gKz0gZHQ7XG5cbiAgICAvLyBBbmltYXRlIHNwYXJrcyAmIG5vZGUgcG9wLWlucyBldmVuIG9uIHRpdGxlIHNjcmVlblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnNwYXJrcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgdGhpcy5zcGFya3NbaV0uYWdlICs9IGR0O1xuICAgICAgaWYgKHRoaXMuc3BhcmtzW2ldLmFnZSA+PSB0aGlzLnNwYXJrc1tpXS5tYXhBZ2UpIHtcbiAgICAgICAgdGhpcy5zcGFya3Muc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IG4gb2YgdGhpcy5ub2Rlcykge1xuICAgICAgbi5wdWxzZVBoYXNlICs9IGR0ICogKG4ub3ZlcmxvYWRlZCA/IDcuNSA6IDIuMik7XG4gICAgICBpZiAobi5zcGF3bkFuaW0gPCAxKSB7XG4gICAgICAgIG4uc3Bhd25BbmltID0gTWF0aC5taW4oMSwgbi5zcGF3bkFuaW0gKyBkdCAqIDIuNSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAvLyBHZW50bGUgbGl2ZSBwYWNrZXQgZGVtbyBvbiB0aGUgdGl0bGUgc2NyZWVuXG4gICAgICB0aGlzLnNwYXduQWNjdW0gKz0gZHQgKiAxLjY7XG4gICAgICBpZiAodGhpcy5zcGF3bkFjY3VtID49IDEpIHtcbiAgICAgICAgdGhpcy5zcGF3bkFjY3VtIC09IDE7XG4gICAgICAgIHRoaXMuc3Bhd25QYWNrZXQoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMudXBkYXRlUGFja2V0cyhkdCwgdHJ1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIC8vIDEuIEFkdmFuY2UgdGltZWxpbmUgKH4xIHllYXIgZXZlcnkgNy41IHNlY29uZHMgLT4gMTk2OSB0byAxOTk1IGluIH4zLjIgbWludXRlcyBvZiByaWNoIHBsYXkpXG4gICAgY29uc3QgcHJldlllYXJGbG9vciA9IE1hdGguZmxvb3IodGhpcy55ZWFyKTtcbiAgICBjb25zdCB5ZWFyUmF0ZSA9IHRoaXMuZXJhID09PSAnbW9vcmVzX2xhdycgPyAwLjE0NSA6IDAuMTM1O1xuICAgIHRoaXMueWVhciArPSBkdCAqIHllYXJSYXRlO1xuICAgIGNvbnN0IGN1cnJZZWFyRmxvb3IgPSBNYXRoLmZsb29yKHRoaXMueWVhcik7XG5cbiAgICBpZiAodGhpcy5wdW5jaENhcmRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMucHVuY2hDYXJkQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnB1bmNoQ2FyZENvb2xkb3duIC0gZHQpO1xuICAgIH1cblxuICAgIC8vIFBhc3NpdmUgYnVkZ2V0IHRyaWNrbGUgc28gcGxheWVyIGlzIG5ldmVyIGhhcmQtbG9ja2VkXG4gICAgdGhpcy5idWRnZXQgKz0gZHQgKiAodGhpcy5lcmEgPT09ICdtb29yZXNfbGF3JyA/IDQuNCA6IDIuOCk7XG5cbiAgICAvLyAyLiBDaGVjayBlcmEgdHJhbnNpdGlvbnMgJiBoaXN0b3JpY2FsIG5vZGUgc3Bhd25zXG4gICAgdGhpcy51cGRhdGVFcmFzQW5kU3Bhd25zKHByZXZZZWFyRmxvb3IsIGN1cnJZZWFyRmxvb3IpO1xuXG4gICAgLy8gMy4gU3Bhd24gdHJhZmZpYyBwcm9wb3J0aW9uYWwgdG8gbm9kZSBjb3VudCAmIE1vb3JlJ3MgTGF3IHNjYWxpbmdcbiAgICBjb25zdCBtb29yZVRyYWZmaWNGYWN0b3IgPSB0aGlzLnllYXIgPj0gMTk4MyA/IDEgKyAodGhpcy55ZWFyIC0gMTk4MykgKiAwLjEzIDogMTtcbiAgICBjb25zdCBiYXNlU3Bhd25SYXRlID0gKDEuMTUgKyB0aGlzLm5vZGVzLmxlbmd0aCAqIDAuMjQpICogbW9vcmVUcmFmZmljRmFjdG9yO1xuICAgIHRoaXMuc3Bhd25BY2N1bSArPSBkdCAqIGJhc2VTcGF3blJhdGU7XG4gICAgd2hpbGUgKHRoaXMuc3Bhd25BY2N1bSA+PSAxKSB7XG4gICAgICB0aGlzLnNwYXduQWNjdW0gLT0gMTtcbiAgICAgIGlmICh0aGlzLnBhY2tldHMubGVuZ3RoIDwgTUFYX1BBQ0tFVFMpIHtcbiAgICAgICAgdGhpcy5zcGF3blBhY2tldCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIEhhemFyZHM6IGVhcmx5IDE5NjkgbGVzc29uIGN1dCwgdGhlbiBwZXJpb2RpYyBjYWJsZSBjdXRzLCBzaWxlbnQgYnJlYWtzLCBub2RlIG92ZXJsb2FkcywgZGF0YSBzdG9ybXNcbiAgICB0aGlzLnVwZGF0ZUhhemFyZHMoZHQpO1xuXG4gICAgLy8gNS4gVXBkYXRlIHBhY2tldHMsIGxpbmsgbG9hZHMsIGNvbmdlc3Rpb24sIGFuZCB1cHRpbWVcbiAgICB0aGlzLnVwZGF0ZVBhY2tldHMoZHQsIGZhbHNlKTtcbiAgICB0aGlzLnVwZGF0ZU5ldHdvcmtIZWFsdGgoZHQpO1xuXG4gICAgLy8gNi4gVmljdG9yeSAvIENvbGxhcHNlIGNvbmRpdGlvbnNcbiAgICBpZiAoIXRoaXMuZW5kbGVzc01vZGUgJiYgdGhpcy55ZWFyID49IFZJQ1RPUllfWUVBUiAmJiB0aGlzLnRjcElwQWRvcHRlZCAmJiB0aGlzLnVwdGltZSA+PSA1MCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLnNjb3JlICs9IE1hdGgucm91bmQodGhpcy51cHRpbWUgKiAxNSk7XG4gICAgICB0aGlzLmV2ZW50cy5lbWl0KCdzZngnLCAndmljdG9yeScpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy51cHRpbWUgPD0gMC41KSB7XG4gICAgICB0aGlzLnplcm9VcHRpbWVUaW1lciArPSBkdDtcbiAgICAgIGlmICh0aGlzLnplcm9VcHRpbWVUaW1lciA+PSA0LjApIHtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICB0aGlzLmV2ZW50cy5lbWl0KCdzZngnLCAnY29sbGFwc2UnKTtcbiAgICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnplcm9VcHRpbWVUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuemVyb1VwdGltZVRpbWVyIC0gZHQgKiAxLjUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRXJhc0FuZFNwYXducyhwcmV2WWVhcjogbnVtYmVyLCBjdXJyWWVhcjogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gRXJhIHByb2dyZXNzaW9uXG4gICAgaWYgKHRoaXMueWVhciA+PSBWSUNUT1JZX1lFQVIgJiYgdGhpcy50Y3BJcEFkb3B0ZWQpIHtcbiAgICAgIHRoaXMuZXJhID0gJ2dsb2JhbCc7XG4gICAgfSBlbHNlIGlmICh0aGlzLnllYXIgPj0gMTk4MyB8fCB0aGlzLnRjcElwQWRvcHRlZCkge1xuICAgICAgaWYgKHRoaXMuZXJhICE9PSAnbW9vcmVzX2xhdycgJiYgdGhpcy5lcmEgIT09ICdnbG9iYWwnKSB7XG4gICAgICAgIHRoaXMuZXJhID0gJ21vb3Jlc19sYXcnO1xuICAgICAgICB0aGlzLnNldFRpY2tlcihcbiAgICAgICAgICBcIltFUkEgSUlJOiBNT09SRSdTIExBV11cIixcbiAgICAgICAgICAnTWljcm9wcm9jZXNzb3IgZGVuc2l0eSBpcyBkb3VibGluZyEgUGVyc29uYWwgY29tcHV0ZXJzIGFyZSBzdXJnaW5nIGFjcm9zcyB0aGUgY29udGluZW50LicsXG4gICAgICAgICAgJ2luZm8nXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdtaWxlc3RvbmUnKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMueWVhciA+PSAxOTc0ICYmIHRoaXMuZXJhID09PSAnYXJwYW5ldCcpIHtcbiAgICAgIHRoaXMuZXJhID0gJ3Byb3RvY29scyc7XG4gICAgICB0aGlzLnNldFRpY2tlcihcbiAgICAgICAgJ1tFUkEgSUk6IFBST1RPQ09MIFdBUlNdJyxcbiAgICAgICAgJ0luY29tcGF0aWJsZSBDWUNMQURFUyAmIEFMT0hBIG5ldHdvcmtzIG9ubGluZSEgRGVsaXZlciBwYWNrZXRzIHRvIHVubG9jayBUQ1AvSVAuJyxcbiAgICAgICAgJ3dhcm4nXG4gICAgICApO1xuICAgICAgdGhpcy5ldmVudHMuZW1pdCgnc2Z4JywgJ21pbGVzdG9uZScpO1xuICAgIH1cblxuICAgIC8vIFVubG9jayBUQ1AvSVAgbWlsZXN0b25lIHByb2dyZXNzXG4gICAgaWYgKCF0aGlzLnRjcElwQWRvcHRlZCkge1xuICAgICAgaWYgKHRoaXMueWVhciA+PSAxOTc0IHx8IHRoaXMucGFja2V0c0RlbGl2ZXJlZCA+PSAzNSkge1xuICAgICAgICBjb25zdCBkZWxpdmVyeVBjdCA9IE1hdGgubWluKDEwMCwgKHRoaXMucGFja2V0c0RlbGl2ZXJlZCAvIDg1KSAqIDEwMCk7XG4gICAgICAgIGNvbnN0IHllYXJQY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsICgodGhpcy55ZWFyIC0gMTk3MykgLyA2KSAqIDEwMCkpO1xuICAgICAgICB0aGlzLnRjcElwUHJvZ3Jlc3MgPSBNYXRoLm1heCh0aGlzLnRjcElwUHJvZ3Jlc3MsIE1hdGgubWluKDEwMCwgZGVsaXZlcnlQY3QgKiAwLjY1ICsgeWVhclBjdCAqIDAuMzUpKTtcbiAgICAgICAgaWYgKHRoaXMudGNwSXBQcm9ncmVzcyA+PSAxMDAgJiYgIXRoaXMudGNwSXBVbmxvY2tlZCkge1xuICAgICAgICAgIHRoaXMudGNwSXBVbmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5zZXRUaWNrZXIoXG4gICAgICAgICAgICAnW1RDUC9JUCBSRUFEWV0nLFxuICAgICAgICAgICAgJ09wZW4gVENQL0lQIFN0YW5kYXJkIHJlYWR5ISBDbGljayBBRE9QVCBUQ1AvSVAgb24gdGhlIHRvcCBiYXIgdG8gdW5pZnkgYWxsIG5ldHdvcmtzLicsXG4gICAgICAgICAgICAnd2FybidcbiAgICAgICAgICApO1xuICAgICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdtaWxlc3RvbmUnKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNwYXduIG5ldyBoaXN0b3JpY2FsIG5vZGVzIHdoZW4gdGhlaXIgdW5sb2NrWWVhciBhcnJpdmVzXG4gICAgaWYgKGN1cnJZZWFyID4gcHJldlllYXIpIHtcbiAgICAgIGZvciAoY29uc3QgY2ZnIG9mIE5PREVfQ0FUQUxPRykge1xuICAgICAgICBpZiAoY2ZnLnVubG9ja1llYXIgPD0gY3VyclllYXIgJiYgIXRoaXMuZmluZE5vZGUoY2ZnLmlkKSkge1xuICAgICAgICAgIGNvbnN0IG5ld05vZGUgPSB0aGlzLmFkZE5vZGVGcm9tQ29uZmlnKGNmZywgZmFsc2UpO1xuICAgICAgICAgIC8vIEF1dG8tY29ubmVjdCB0byBuZWFyZXN0IGV4aXN0aW5nIG5vZGUgc28gaXQgaW1tZWRpYXRlbHkgcGFydGljaXBhdGVzIGluIHRyYWZmaWNcbiAgICAgICAgICBjb25zdCBuZWFyZXN0ID0gdGhpcy5maW5kTmVhcmVzdE5vZGUobmV3Tm9kZS5pZCk7XG4gICAgICAgICAgaWYgKG5lYXJlc3QpIHtcbiAgICAgICAgICAgIHRoaXMuY3JlYXRlTGlua0ludGVybmFsKG5ld05vZGUuaWQsIG5lYXJlc3QuaWQsIDEpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLmFkZFNwYXJrKG5ld05vZGUubngsIG5ld05vZGUubnksICdyZXBhaXInLCAwLjcpO1xuICAgICAgICAgIGNvbnN0IHByb3RvTm90ZSA9XG4gICAgICAgICAgICAhdGhpcy50Y3BJcEFkb3B0ZWQgJiYgbmV3Tm9kZS5wcm90b2NvbCAhPT0gJ05DUCdcbiAgICAgICAgICAgICAgPyBgICgke25ld05vZGUucHJvdG9jb2x9IHByb3RvY29sKWBcbiAgICAgICAgICAgICAgOiBuZXdOb2RlLmtpbmQgPT09ICdwYydcbiAgICAgICAgICAgICAgPyAnIChQQyBCb29tIE5vZGUpJ1xuICAgICAgICAgICAgICA6ICcnO1xuICAgICAgICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgICAgICAgYFske2N1cnJZZWFyfSBOT0RFIE9OTElORV1gLFxuICAgICAgICAgICAgYCR7bmV3Tm9kZS5sYWJlbH0gKCR7bmV3Tm9kZS5jaXR5fSkgam9pbmVkIHRoZSBncmlkJHtwcm90b05vdGV9LmAsXG4gICAgICAgICAgICAnaW5mbydcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdE5vZGUoZXhjbHVkZUlkOiBzdHJpbmcpOiBOb2RlRW50aXR5IHwgbnVsbCB7XG4gICAgY29uc3Qgc3JjID0gdGhpcy5maW5kTm9kZShleGNsdWRlSWQpO1xuICAgIGlmICghc3JjKSByZXR1cm4gbnVsbDtcbiAgICBsZXQgYmVzdDogTm9kZUVudGl0eSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgbiBvZiB0aGlzLm5vZGVzKSB7XG4gICAgICBpZiAobi5pZCA9PT0gZXhjbHVkZUlkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KG4ubnggLSBzcmMubngsIG4ubnkgLSBzcmMubnkpO1xuICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3QgPSBuO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlSGF6YXJkcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gRWFybHkgMTk2OSBzaW5nbGUtcGF0aCBkZW1vbnN0cmF0aW9uIGN1dFxuICAgIGlmICghdGhpcy5lYXJseUN1dFRyaWdnZXJlZCAmJiB0aGlzLmVsYXBzZWRTaW0gPj0gNi4wKSB7XG4gICAgICB0aGlzLmVhcmx5Q3V0VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuZmluZExpbmtCZXR3ZWVuKCd1Y3NiJywgJ3VjbGEnKSA/PyB0aGlzLmxpbmtzWzFdO1xuICAgICAgaWYgKHRhcmdldCAmJiAhdGFyZ2V0LmN1dCkge1xuICAgICAgICB0aGlzLnNldmVyTGluayh0YXJnZXQsIHRydWUpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuaGF6YXJkVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuaGF6YXJkVGltZXIgPD0gMCkge1xuICAgICAgY29uc3QgaW50ZXJ2YWwgPSBNYXRoLm1heCg3LjUsIDE2LjUgLSAodGhpcy55ZWFyIC0gU1RBUlRfWUVBUikgKiAwLjMyKTtcbiAgICAgIHRoaXMuaGF6YXJkVGltZXIgPSBpbnRlcnZhbCAqICgwLjg1ICsgdGhpcy5yYW5kKCkgKiAwLjM1KTtcblxuICAgICAgY29uc3Qgcm9sbCA9IHRoaXMucmFuZCgpO1xuICAgICAgaWYgKHJvbGwgPCAwLjQ0KSB7XG4gICAgICAgIC8vIENhYmxlIGN1dFxuICAgICAgICBjb25zdCBoZWFsdGh5TGlua3MgPSB0aGlzLmxpbmtzLmZpbHRlcigobCkgPT4gIWwuY3V0ICYmICFsLmhpZGRlbkJyZWFrICYmIGwucGF0Y2hCb29zdFRpbWVyIDw9IDApO1xuICAgICAgICBpZiAoaGVhbHRoeUxpbmtzLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgICBjb25zdCBwaWNrID0gaGVhbHRoeUxpbmtzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBoZWFsdGh5TGlua3MubGVuZ3RoKV07XG4gICAgICAgICAgdGhpcy5zZXZlckxpbmsocGljaywgZmFsc2UpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHJvbGwgPCAwLjc0ICYmIHRoaXMueWVhciA+PSAxOTcyKSB7XG4gICAgICAgIC8vIFNpbGVudCAvIGhpZGRlbiBsaW5lIGJyZWFrIChDb3BwZXIgUHJvYmUgc2hpbmVzIGhlcmUhKVxuICAgICAgICBjb25zdCBoZWFsdGh5TGlua3MgPSB0aGlzLmxpbmtzLmZpbHRlcigobCkgPT4gIWwuY3V0ICYmICFsLmhpZGRlbkJyZWFrICYmIGwucGF0Y2hCb29zdFRpbWVyIDw9IDApO1xuICAgICAgICBpZiAoaGVhbHRoeUxpbmtzLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgICBjb25zdCBwaWNrID0gaGVhbHRoeUxpbmtzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBoZWFsdGh5TGlua3MubGVuZ3RoKV07XG4gICAgICAgICAgcGljay5oaWRkZW5CcmVhayA9IHRydWU7XG4gICAgICAgICAgcGljay5yZXZlYWxlZEJyZWFrID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5zZXRUaWNrZXIoXG4gICAgICAgICAgICAnW1NJR05BTCBEUk9QXScsXG4gICAgICAgICAgICAnU2lsZW50IGF0dGVudWF0aW9uIGRldGVjdGVkISBQYWNrZXRzIGFyZSBzdGFsbGluZ1x1MjAxNHN3ZWVwIGxpbmVzIHdpdGggdGhlIENPUFBFUiBQUk9CRS4nLFxuICAgICAgICAgICAgJ3dhcm4nXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gTm9kZSBvdmVybG9hZCAvIGJsb3duLXR1YmUgZmFpbHVyZVxuICAgICAgICBjb25zdCBjYW5kaWRhdGVzID0gdGhpcy5ub2Rlcy5maWx0ZXIoKG4pID0+ICFuLm92ZXJsb2FkZWQpO1xuICAgICAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPiAyKSB7XG4gICAgICAgICAgY2FuZGlkYXRlcy5zb3J0KChhLCBiKSA9PiBiLmxvYWQgLSBhLmxvYWQpO1xuICAgICAgICAgIGNvbnN0IHBpY2sgPSBjYW5kaWRhdGVzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBNYXRoLm1pbigzLCBjYW5kaWRhdGVzLmxlbmd0aCkpXTtcbiAgICAgICAgICBwaWNrLm92ZXJsb2FkZWQgPSB0cnVlO1xuICAgICAgICAgIHBpY2sub3ZlcmxvYWRUaW1lciA9IDA7XG4gICAgICAgICAgdGhpcy5hZGRTcGFyayhwaWNrLm54LCBwaWNrLm55LCAnb3ZlcmxvYWQnLCAwLjkpO1xuICAgICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdvdmVybG9hZCcpO1xuICAgICAgICAgIHRoaXMuc2V0VGlja2VyKFxuICAgICAgICAgICAgJ1tCTE9XTiBUVUJFXScsXG4gICAgICAgICAgICBgSGFyZHdhcmUgb3ZlcmxvYWQgYXQgJHtwaWNrLmxhYmVsfSEgQ2xpY2sgbm9kZSB3aXRoIFdJUkUvRklYIG9yIGRlcGxveSBQVU5DSCBDQVJELmAsXG4gICAgICAgICAgICAnYWxlcnQnXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFjYWRlbWljIERhdGEgU3Rvcm1zXG4gICAgdGhpcy5zdG9ybVRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLnN0b3JtVGltZXIgPD0gMCAmJiB0aGlzLm5vZGVzLmxlbmd0aCA+PSA1KSB7XG4gICAgICB0aGlzLnN0b3JtVGltZXIgPSBNYXRoLm1heCgxOCwgMzIgLSAodGhpcy55ZWFyIC0gU1RBUlRfWUVBUikgKiAwLjQpO1xuICAgICAgY29uc3Qgc3Rvcm1Ob2RlID0gdGhpcy5ub2Rlc1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogdGhpcy5ub2Rlcy5sZW5ndGgpXTtcbiAgICAgIHN0b3JtTm9kZS5zdG9ybVRpbWVyID0gNy4wO1xuICAgICAgdGhpcy5zZXRUaWNrZXIoXG4gICAgICAgICdbREFUQSBTVE9STV0nLFxuICAgICAgICBgQWNhZGVtaWMgZmlsZS1zaGFyaW5nIHN1cmdlIGZyb20gJHtzdG9ybU5vZGUubGFiZWx9ISBVcGdyYWRlIHRydW5rcyBvciB1c2UgUFVOQ0ggQ0FSRC5gLFxuICAgICAgICAnd2FybidcbiAgICAgICk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDg7IGkrKykge1xuICAgICAgICBpZiAodGhpcy5wYWNrZXRzLmxlbmd0aCA8IE1BWF9QQUNLRVRTKSB7XG4gICAgICAgICAgdGhpcy5zcGF3blBhY2tldChzdG9ybU5vZGUuaWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBuIG9mIHRoaXMubm9kZXMpIHtcbiAgICAgIGlmIChuLnN0b3JtVGltZXIgPiAwKSB7XG4gICAgICAgIG4uc3Rvcm1UaW1lciA9IE1hdGgubWF4KDAsIG4uc3Rvcm1UaW1lciAtIGR0KTtcbiAgICAgICAgaWYgKHRoaXMucmFuZCgpIDwgZHQgKiAyLjQgJiYgdGhpcy5wYWNrZXRzLmxlbmd0aCA8IE1BWF9QQUNLRVRTKSB7XG4gICAgICAgICAgdGhpcy5zcGF3blBhY2tldChuLmlkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKG4ub3ZlcmxvYWRlZCkge1xuICAgICAgICBuLm92ZXJsb2FkVGltZXIgKz0gZHQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBsIG9mIHRoaXMubGlua3MpIHtcbiAgICAgIGlmIChsLnNwYXJrVGltZXIgPiAwKSBsLnNwYXJrVGltZXIgPSBNYXRoLm1heCgwLCBsLnNwYXJrVGltZXIgLSBkdCk7XG4gICAgICBpZiAobC5wcm9iZUhpZ2hsaWdodCA+IDApIGwucHJvYmVIaWdobGlnaHQgPSBNYXRoLm1heCgwLCBsLnByb2JlSGlnaGxpZ2h0IC0gZHQpO1xuICAgICAgaWYgKGwucGF0Y2hCb29zdFRpbWVyID4gMCkgbC5wYXRjaEJvb3N0VGltZXIgPSBNYXRoLm1heCgwLCBsLnBhdGNoQm9vc3RUaW1lciAtIGR0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldmVyTGluayhsaW5rOiBMaW5rRW50aXR5LCBpc0ZpcnN0TGVzc29uOiBib29sZWFuKTogdm9pZCB7XG4gICAgbGluay5jdXQgPSB0cnVlO1xuICAgIGxpbmsuc3BhcmtUaW1lciA9IDEuNDtcbiAgICBjb25zdCBhID0gdGhpcy5maW5kTm9kZShsaW5rLmZyb21JZCk7XG4gICAgY29uc3QgYiA9IHRoaXMuZmluZE5vZGUobGluay50b0lkKTtcbiAgICBpZiAoYSAmJiBiKSB7XG4gICAgICB0aGlzLmFkZFNwYXJrKChhLm54ICsgYi5ueCkgLyAyLCAoYS5ueSArIGIubnkpIC8gMiwgJ2N1dCcsIDAuOTUpO1xuICAgICAgdGhpcy5zZXRUaWNrZXIoXG4gICAgICAgIGlzRmlyc3RMZXNzb24gPyAnW0NBQkxFIENVVCBcdTIwMjIgTEVTU09OXScgOiAnW0NBQkxFIENVVF0nLFxuICAgICAgICBpc0ZpcnN0TGVzc29uXG4gICAgICAgICAgPyBgJHthLmxhYmVsfSBcdTIxOTQgJHtiLmxhYmVsfSBzZXZlcmVkISBDbGljayB0byBzcGxpY2UsIE9SIGRyYWcgYSBiYWNrdXAgbWVzaCBsaW5lIHRvIHJlcm91dGUuYFxuICAgICAgICAgIDogYFRydW5rICR7YS5sYWJlbH0gXHUyMTk0ICR7Yi5sYWJlbH0gc2V2ZXJlZCEgUGFja2V0cyByZXJvdXRpbmcgdmlhIGFsdGVybmF0ZSBtZXNoIHBhdGhzLmAsXG4gICAgICAgICdhbGVydCdcbiAgICAgICk7XG4gICAgfVxuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdjdXQnKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25QYWNrZXQoZm9yY2VkU291cmNlSWQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5ub2Rlcy5sZW5ndGggPCAyKSByZXR1cm47XG4gICAgY29uc3Qgc3JjID0gZm9yY2VkU291cmNlSWRcbiAgICAgID8gdGhpcy5maW5kTm9kZShmb3JjZWRTb3VyY2VJZCkgPz8gdGhpcy5ub2Rlc1swXVxuICAgICAgOiB0aGlzLm5vZGVzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiB0aGlzLm5vZGVzLmxlbmd0aCldO1xuXG4gICAgbGV0IGRzdCA9IHRoaXMubm9kZXNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIHRoaXMubm9kZXMubGVuZ3RoKV07XG4gICAgbGV0IHRyaWVzID0gMDtcbiAgICB3aGlsZSAoZHN0LmlkID09PSBzcmMuaWQgJiYgdHJpZXMgPCA2KSB7XG4gICAgICBkc3QgPSB0aGlzLm5vZGVzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiB0aGlzLm5vZGVzLmxlbmd0aCldO1xuICAgICAgdHJpZXMrKztcbiAgICB9XG4gICAgaWYgKGRzdC5pZCA9PT0gc3JjLmlkKSByZXR1cm47XG5cbiAgICBjb25zdCBmaXJzdEhvcCA9IHRoaXMuZmluZE5leHRIb3Aoc3JjLmlkLCBkc3QuaWQsIHNyYy5wcm90b2NvbCk7XG4gICAgaWYgKCFmaXJzdEhvcCkgcmV0dXJuO1xuXG4gICAgdGhpcy5wYWNrZXRzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dFBhY2tldElkKyssXG4gICAgICBzb3VyY2VJZDogc3JjLmlkLFxuICAgICAgdGFyZ2V0SWQ6IGRzdC5pZCxcbiAgICAgIGN1cnJlbnROb2RlSWQ6IHNyYy5pZCxcbiAgICAgIG5leHROb2RlSWQ6IGZpcnN0SG9wLm5leHROb2RlSWQsXG4gICAgICBsaW5rSWQ6IGZpcnN0SG9wLmxpbmsuaWQsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIHNwZWVkOiBmaXJzdEhvcC5saW5rLnRpZXIgPT09IDIgPyAwLjgyIDogMC41NCxcbiAgICAgIHByb3RvY29sOiB0aGlzLnRjcElwQWRvcHRlZCA/ICdUQ1BJUCcgOiBzcmMucHJvdG9jb2wsXG4gICAgICBzdGFsbGVkOiBmYWxzZSxcbiAgICAgIHN0YWxsVGltZTogMCxcbiAgICAgIGdyYXlGYWRlOiAwLFxuICAgICAgbWlzbWF0Y2hCb3VuY2U6IGZhbHNlLFxuICAgIH0pO1xuICB9XG5cbiAgLy8gRHluYW1pYyBEaWprc3RyYSBwYWNrZXQtc3dpdGNoaW5nIHJvdXRlclxuICBwcml2YXRlIGZpbmROZXh0SG9wKFxuICAgIGZyb21JZDogc3RyaW5nLFxuICAgIHRvSWQ6IHN0cmluZyxcbiAgICBwcm90b2NvbDogUHJvdG9jb2xUeXBlXG4gICk6IHsgbmV4dE5vZGVJZDogc3RyaW5nOyBsaW5rOiBMaW5rRW50aXR5IH0gfCBudWxsIHtcbiAgICBpZiAoZnJvbUlkID09PSB0b0lkKSByZXR1cm4gbnVsbDtcblxuICAgIGNvbnN0IGRpc3QgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuICAgIGNvbnN0IHByZXYgPSBuZXcgTWFwPHN0cmluZywgeyBub2RlSWQ6IHN0cmluZzsgbGluazogTGlua0VudGl0eSB9PigpO1xuICAgIGNvbnN0IHVudmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gICAgZm9yIChjb25zdCBuIG9mIHRoaXMubm9kZXMpIHtcbiAgICAgIGRpc3Quc2V0KG4uaWQsIEluZmluaXR5KTtcbiAgICAgIHVudmlzaXRlZC5hZGQobi5pZCk7XG4gICAgfVxuICAgIGRpc3Quc2V0KGZyb21JZCwgMCk7XG5cbiAgICB3aGlsZSAodW52aXNpdGVkLnNpemUgPiAwKSB7XG4gICAgICBsZXQgdTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgYmVzdCA9IEluZmluaXR5O1xuICAgICAgZm9yIChjb25zdCBpZCBvZiB1bnZpc2l0ZWQpIHtcbiAgICAgICAgY29uc3QgZCA9IGRpc3QuZ2V0KGlkKSA/PyBJbmZpbml0eTtcbiAgICAgICAgaWYgKGQgPCBiZXN0KSB7XG4gICAgICAgICAgYmVzdCA9IGQ7XG4gICAgICAgICAgdSA9IGlkO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoIXUgfHwgYmVzdCA9PT0gSW5maW5pdHkpIGJyZWFrO1xuICAgICAgaWYgKHUgPT09IHRvSWQpIGJyZWFrO1xuICAgICAgdW52aXNpdGVkLmRlbGV0ZSh1KTtcblxuICAgICAgZm9yIChjb25zdCBsaW5rIG9mIHRoaXMubGlua3MpIHtcbiAgICAgICAgaWYgKGxpbmsuY3V0IHx8IGxpbmsucmV2ZWFsZWRCcmVhaykgY29udGludWU7XG4gICAgICAgIGNvbnN0IHYgPSBsaW5rLmZyb21JZCA9PT0gdSA/IGxpbmsudG9JZCA6IGxpbmsudG9JZCA9PT0gdSA/IGxpbmsuZnJvbUlkIDogbnVsbDtcbiAgICAgICAgaWYgKCF2IHx8ICF1bnZpc2l0ZWQuaGFzKHYpKSBjb250aW51ZTtcblxuICAgICAgICBjb25zdCB0YXJnZXROb2RlID0gdGhpcy5maW5kTm9kZSh2KTtcbiAgICAgICAgaWYgKCF0YXJnZXROb2RlKSBjb250aW51ZTtcblxuICAgICAgICBsZXQgd2VpZ2h0ID0gbGluay50aWVyID09PSAyID8gMC42NSA6IDEuMDtcbiAgICAgICAgd2VpZ2h0ICs9IGxpbmsubG9hZCAqIDIuMjtcbiAgICAgICAgaWYgKGxpbmsucHJpb3JpdHkgPT09ICdoaWdoJykgd2VpZ2h0ICo9IDAuNTU7XG4gICAgICAgIGlmIChsaW5rLnByaW9yaXR5ID09PSAnYXZvaWQnKSB3ZWlnaHQgKj0gMy4wO1xuICAgICAgICBpZiAobGluay5wYXRjaEJvb3N0VGltZXIgPiAwKSB3ZWlnaHQgKj0gMC42O1xuICAgICAgICBpZiAodGFyZ2V0Tm9kZS5vdmVybG9hZGVkKSB3ZWlnaHQgKz0gNC41O1xuICAgICAgICBpZiAoIXRoaXMudGNwSXBBZG9wdGVkICYmIHRhcmdldE5vZGUucHJvdG9jb2wgIT09IHByb3RvY29sICYmIHYgIT09IHRvSWQpIHtcbiAgICAgICAgICB3ZWlnaHQgKz0gMy4wO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgYWx0ID0gYmVzdCArIHdlaWdodDtcbiAgICAgICAgaWYgKGFsdCA8IChkaXN0LmdldCh2KSA/PyBJbmZpbml0eSkpIHtcbiAgICAgICAgICBkaXN0LnNldCh2LCBhbHQpO1xuICAgICAgICAgIHByZXYuc2V0KHYsIHsgbm9kZUlkOiB1LCBsaW5rIH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFwcmV2Lmhhcyh0b0lkKSkgcmV0dXJuIG51bGw7XG4gICAgbGV0IGN1ciA9IHRvSWQ7XG4gICAgbGV0IHN0ZXAgPSBwcmV2LmdldChjdXIpO1xuICAgIHdoaWxlIChzdGVwICYmIHN0ZXAubm9kZUlkICE9PSBmcm9tSWQpIHtcbiAgICAgIGN1ciA9IHN0ZXAubm9kZUlkO1xuICAgICAgc3RlcCA9IHByZXYuZ2V0KGN1cik7XG4gICAgfVxuICAgIGlmICghc3RlcCkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgbmV4dE5vZGVJZDogY3VyLCBsaW5rOiBzdGVwLmxpbmsgfTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGFja2V0cyhkdDogbnVtYmVyLCBkZW1vT25seTogYm9vbGVhbik6IHZvaWQge1xuICAgIC8vIENvdW50IGFjdGl2ZSBwYWNrZXRzIHBlciBsaW5rXG4gICAgZm9yIChjb25zdCBsIG9mIHRoaXMubGlua3MpIGwuYWN0aXZlUGFja2V0cyA9IDA7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGFja2V0cykge1xuICAgICAgY29uc3QgbCA9IHRoaXMuZmluZExpbmsocC5saW5rSWQpO1xuICAgICAgaWYgKGwpIGwuYWN0aXZlUGFja2V0cysrO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnBhY2tldHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHBrdCA9IHRoaXMucGFja2V0c1tpXTtcbiAgICAgIGNvbnN0IGxpbmsgPSB0aGlzLmZpbmRMaW5rKHBrdC5saW5rSWQpO1xuICAgICAgY29uc3QgbmV4dE5vZGUgPSB0aGlzLmZpbmROb2RlKHBrdC5uZXh0Tm9kZUlkKTtcblxuICAgICAgaWYgKCFsaW5rIHx8ICFuZXh0Tm9kZSkge1xuICAgICAgICB0aGlzLnBhY2tldHMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgZWZmZWN0aXZlQ2FwID0gbGluay5jYXBhY2l0eSAqIChsaW5rLnBhdGNoQm9vc3RUaW1lciA+IDAgPyAxLjggOiAxLjApO1xuICAgICAgY29uc3QgbGlua092ZXJsb2FkZWQgPSBsaW5rLmFjdGl2ZVBhY2tldHMgPiBlZmZlY3RpdmVDYXA7XG4gICAgICBjb25zdCBibG9ja2VkID0gbGluay5jdXQgfHwgbGluay5oaWRkZW5CcmVhayB8fCBsaW5rLnJldmVhbGVkQnJlYWsgfHwgbmV4dE5vZGUub3ZlcmxvYWRlZDtcblxuICAgICAgaWYgKGJsb2NrZWQgfHwgbGlua092ZXJsb2FkZWQpIHtcbiAgICAgICAgLy8gSWYgbGluayBpcyBjdXQgb3IgcmV2ZWFsZWQgYnJva2VuLCB0cnkgaW5zdGFudCBkeW5hbWljIHBhY2tldC1zd2l0Y2hpbmcgcmVyb3V0ZSBmcm9tIGN1cnJlbnROb2RlSWRcbiAgICAgICAgaWYgKChsaW5rLmN1dCB8fCBsaW5rLnJldmVhbGVkQnJlYWspICYmIHBrdC5wcm9ncmVzcyA8IDAuNjUpIHtcbiAgICAgICAgICBjb25zdCBhbHRIb3AgPSB0aGlzLmZpbmROZXh0SG9wKHBrdC5jdXJyZW50Tm9kZUlkLCBwa3QudGFyZ2V0SWQsIHBrdC5wcm90b2NvbCk7XG4gICAgICAgICAgaWYgKGFsdEhvcCAmJiBhbHRIb3AubGluay5pZCAhPT0gbGluay5pZCkge1xuICAgICAgICAgICAgcGt0Lm5leHROb2RlSWQgPSBhbHRIb3AubmV4dE5vZGVJZDtcbiAgICAgICAgICAgIHBrdC5saW5rSWQgPSBhbHRIb3AubGluay5pZDtcbiAgICAgICAgICAgIHBrdC5wcm9ncmVzcyA9IDA7XG4gICAgICAgICAgICBwa3Quc3RhbGxlZCA9IGZhbHNlO1xuICAgICAgICAgICAgcGt0LnN0YWxsVGltZSA9IDA7XG4gICAgICAgICAgICBwa3QuZ3JheUZhZGUgPSAwO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcGt0LnN0YWxsZWQgPSB0cnVlO1xuICAgICAgICBwa3Quc3RhbGxUaW1lICs9IGR0O1xuICAgICAgICAvLyBTbG93IHB1bHNlIGZhZGluZyB0byBncmF5IGFzIGRhdGEgc3RhbGxzIG91dFxuICAgICAgICBwa3QuZ3JheUZhZGUgPSBNYXRoLm1pbigxLCBwa3Quc3RhbGxUaW1lIC8gMi42KTtcbiAgICAgICAgY29uc3QgY3Jhd2xTcGVlZCA9IGxpbmsuY3V0ID8gMCA6IGxpbmsuaGlkZGVuQnJlYWsgPyAwLjA2IDogMC4xNDtcbiAgICAgICAgcGt0LnByb2dyZXNzID0gTWF0aC5taW4oMC44NSwgcGt0LnByb2dyZXNzICsgY3Jhd2xTcGVlZCAqIGR0KTtcblxuICAgICAgICBpZiAocGt0LnN0YWxsVGltZSA+PSA1LjIpIHtcbiAgICAgICAgICB0aGlzLnBhY2tldHMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGlmICghZGVtb09ubHkpIHRoaXMucGFja2V0c0Ryb3BwZWQrKztcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gSGVhbHRoeSBwYWNrZXQgdHJhbnNpdFxuICAgICAgcGt0LnN0YWxsZWQgPSBmYWxzZTtcbiAgICAgIHBrdC5zdGFsbFRpbWUgPSBNYXRoLm1heCgwLCBwa3Quc3RhbGxUaW1lIC0gZHQgKiAyKTtcbiAgICAgIHBrdC5ncmF5RmFkZSA9IE1hdGgubWF4KDAsIHBrdC5ncmF5RmFkZSAtIGR0ICogMi41KTtcblxuICAgICAgY29uc3QgYm9vc3QgPSBsaW5rLnBhdGNoQm9vc3RUaW1lciA+IDAgPyAxLjQ1IDogMS4wO1xuICAgICAgY29uc3QgdGllclNwZWVkID0gbGluay50aWVyID09PSAyID8gMC44NSA6IDAuNTY7XG4gICAgICBjb25zdCBjb25nZXN0aW9uU2xvdyA9IDEgLSBNYXRoLm1pbigwLjQ1LCBsaW5rLmxvYWQgKiAwLjQ1KTtcbiAgICAgIHBrdC5zcGVlZCA9IHRpZXJTcGVlZCAqIGJvb3N0ICogY29uZ2VzdGlvblNsb3c7XG4gICAgICBwa3QucHJvZ3Jlc3MgKz0gcGt0LnNwZWVkICogZHQ7XG5cbiAgICAgIGlmIChwa3QucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICAvLyBDaGVjayBwcm90b2NvbCBjb21wYXRpYmlsaXR5IGF0IGJvcmRlciBub2RlIGJlZm9yZSBUQ1AvSVAgYWRvcHRpb25cbiAgICAgICAgaWYgKCFkZW1vT25seSAmJiAhdGhpcy50Y3BJcEFkb3B0ZWQgJiYgbmV4dE5vZGUucHJvdG9jb2wgIT09IHBrdC5wcm90b2NvbCkge1xuICAgICAgICAgIHBrdC5taXNtYXRjaEJvdW5jZSA9IHRydWU7XG4gICAgICAgICAgcGt0LnN0YWxsZWQgPSB0cnVlO1xuICAgICAgICAgIHBrdC5zdGFsbFRpbWUgKz0gZHQgKiA0ICsgMS44O1xuICAgICAgICAgIHBrdC5ncmF5RmFkZSA9IE1hdGgubWluKDEsIHBrdC5ncmF5RmFkZSArIDAuNTUpO1xuICAgICAgICAgIHBrdC5wcm9ncmVzcyA9IDAuNzI7XG4gICAgICAgICAgaWYgKHBrdC5zdGFsbFRpbWUgPj0gNC4yKSB7XG4gICAgICAgICAgICB0aGlzLnBhY2tldHMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgICAgdGhpcy5wYWNrZXRzRHJvcHBlZCsrO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEFycml2ZWQgYXQgZGVzdGluYXRpb24hXG4gICAgICAgIGlmIChwa3QubmV4dE5vZGVJZCA9PT0gcGt0LnRhcmdldElkKSB7XG4gICAgICAgICAgdGhpcy5wYWNrZXRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBpZiAoIWRlbW9Pbmx5KSB7XG4gICAgICAgICAgICB0aGlzLnBhY2tldHNEZWxpdmVyZWQrKztcbiAgICAgICAgICAgIG5leHROb2RlLmRlbGl2ZXJlZEhlcmUrKztcbiAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gdGhpcy50Y3BJcEFkb3B0ZWQgPyAxNSA6IDEwO1xuICAgICAgICAgICAgdGhpcy5idWRnZXQgPSBNYXRoLm1pbig5OTksIHRoaXMuYnVkZ2V0ICsgKHRoaXMuZXJhID09PSAnbW9vcmVzX2xhdycgPyAyLjYgOiAyLjEpKTtcbiAgICAgICAgICAgIGlmICh0aGlzLnBhY2tldHNEZWxpdmVyZWQgJSA2ID09PSAwKSB7XG4gICAgICAgICAgICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3NmeCcsICdwYWNrZXQnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBSb3V0ZSB0byBuZXh0IGhvcFxuICAgICAgICBwa3QuY3VycmVudE5vZGVJZCA9IHBrdC5uZXh0Tm9kZUlkO1xuICAgICAgICBjb25zdCBob3AgPSB0aGlzLmZpbmROZXh0SG9wKHBrdC5jdXJyZW50Tm9kZUlkLCBwa3QudGFyZ2V0SWQsIHBrdC5wcm90b2NvbCk7XG4gICAgICAgIGlmICghaG9wKSB7XG4gICAgICAgICAgcGt0LnN0YWxsZWQgPSB0cnVlO1xuICAgICAgICAgIHBrdC5zdGFsbFRpbWUgKz0gMS42O1xuICAgICAgICAgIHBrdC5ncmF5RmFkZSA9IE1hdGgubWluKDEsIHBrdC5ncmF5RmFkZSArIDAuNSk7XG4gICAgICAgICAgaWYgKHBrdC5zdGFsbFRpbWUgPj0gNC41KSB7XG4gICAgICAgICAgICB0aGlzLnBhY2tldHMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgICAgaWYgKCFkZW1vT25seSkgdGhpcy5wYWNrZXRzRHJvcHBlZCsrO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBwa3QubmV4dE5vZGVJZCA9IGhvcC5uZXh0Tm9kZUlkO1xuICAgICAgICAgIHBrdC5saW5rSWQgPSBob3AubGluay5pZDtcbiAgICAgICAgICBwa3QucHJvZ3Jlc3MgPSAwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVOZXR3b3JrSGVhbHRoKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBsZXQgdG90YWxMaW5rTG9hZCA9IDA7XG4gICAgbGV0IGJyb2tlbkxpbmtzID0gMDtcblxuICAgIGZvciAoY29uc3QgbCBvZiB0aGlzLmxpbmtzKSB7XG4gICAgICBjb25zdCBjYXAgPSBsLmNhcGFjaXR5ICogKGwucGF0Y2hCb29zdFRpbWVyID4gMCA/IDEuOCA6IDEuMCk7XG4gICAgICBjb25zdCByYXdMb2FkID0gbC5jdXQgfHwgbC5oaWRkZW5CcmVhayA/IDEuMCA6IE1hdGgubWluKDEuMiwgbC5hY3RpdmVQYWNrZXRzIC8gTWF0aC5tYXgoMSwgY2FwKSk7XG4gICAgICBsLmxvYWQgKz0gKHJhd0xvYWQgLSBsLmxvYWQpICogTWF0aC5taW4oMSwgZHQgKiA0KTtcbiAgICAgIHRvdGFsTGlua0xvYWQgKz0gTWF0aC5taW4oMSwgbC5sb2FkKTtcbiAgICAgIGlmIChsLmN1dCB8fCBsLmhpZGRlbkJyZWFrKSBicm9rZW5MaW5rcysrO1xuICAgIH1cblxuICAgIGxldCBvdmVybG9hZGVkTm9kZXMgPSAwO1xuICAgIGZvciAoY29uc3QgbiBvZiB0aGlzLm5vZGVzKSB7XG4gICAgICBjb25zdCBjb25uZWN0ZWQgPSB0aGlzLmxpbmtzLmZpbHRlcigobCkgPT4gbC5mcm9tSWQgPT09IG4uaWQgfHwgbC50b0lkID09PSBuLmlkKTtcbiAgICAgIGNvbnN0IHN1bUxvYWQgPSBjb25uZWN0ZWQucmVkdWNlKChhY2MsIGwpID0+IGFjYyArIGwubG9hZCwgMCk7XG4gICAgICBjb25zdCB0YXJnZXRMb2FkID0gbi5vdmVybG9hZGVkID8gMS4wIDogTWF0aC5taW4oMSwgc3VtTG9hZCAvIE1hdGgubWF4KDEsIGNvbm5lY3RlZC5sZW5ndGgpKTtcbiAgICAgIG4ubG9hZCArPSAodGFyZ2V0TG9hZCAtIG4ubG9hZCkgKiBNYXRoLm1pbigxLCBkdCAqIDMuNSk7XG4gICAgICBpZiAobi5vdmVybG9hZGVkKSBvdmVybG9hZGVkTm9kZXMrKztcbiAgICB9XG5cbiAgICBjb25zdCBhdmdMb2FkID0gdGhpcy5saW5rcy5sZW5ndGggPiAwID8gdG90YWxMaW5rTG9hZCAvIHRoaXMubGlua3MubGVuZ3RoIDogMDtcbiAgICBjb25zdCBzdGFsbGVkQ291bnQgPSB0aGlzLnBhY2tldHMuZmlsdGVyKChwKSA9PiBwLnN0YWxsZWQpLmxlbmd0aDtcbiAgICBjb25zdCBzdGFsbGVkUmF0aW8gPSB0aGlzLnBhY2tldHMubGVuZ3RoID4gMCA/IHN0YWxsZWRDb3VudCAvIHRoaXMucGFja2V0cy5sZW5ndGggOiAwO1xuXG4gICAgY29uc3QgdGFyZ2V0Q29uZ2VzdGlvbiA9IE1hdGgubWluKDEsIGF2Z0xvYWQgKiAwLjU1ICsgc3RhbGxlZFJhdGlvICogMC42NSArIG92ZXJsb2FkZWROb2RlcyAqIDAuMTIpO1xuICAgIHRoaXMuY29uZ2VzdGlvbiArPSAodGFyZ2V0Q29uZ2VzdGlvbiAtIHRoaXMuY29uZ2VzdGlvbikgKiBNYXRoLm1pbigxLCBkdCAqIDMpO1xuXG4gICAgLy8gVXB0aW1lIGRyYWlucyB3aGVuIGxpbmVzIGFyZSBicm9rZW4sIG5vZGVzIG92ZXJsb2FkZWQsIG9yIHRyYWZmaWMgaGVhdmlseSBzdGFsbGVkOyByZWNvdmVycyB3aGVuIGhlYWx0aHlcbiAgICBjb25zdCBwZW5hbHR5ID1cbiAgICAgIGJyb2tlbkxpbmtzICogMC43MiArXG4gICAgICBvdmVybG9hZGVkTm9kZXMgKiAxLjI1ICtcbiAgICAgIE1hdGgubWF4KDAsIHN0YWxsZWRSYXRpbyAtIDAuMjIpICogNS4yO1xuICAgIGNvbnN0IHJlY292ZXJ5ID0gYnJva2VuTGlua3MgPT09IDAgJiYgb3ZlcmxvYWRlZE5vZGVzID09PSAwICYmIHN0YWxsZWRSYXRpbyA8IDAuMjIgPyAyLjggOiAwLjk7XG5cbiAgICB0aGlzLnVwdGltZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy51cHRpbWUgKyAocmVjb3ZlcnkgLSBwZW5hbHR5KSAqIGR0KSk7XG4gIH1cblxuICBwcml2YXRlIGFkZFNwYXJrKHg6IG51bWJlciwgeTogbnVtYmVyLCBraW5kOiBTcGFya0V2ZW50WydraW5kJ10sIG1heEFnZTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zcGFya3MucHVzaCh7IHgsIHksIGtpbmQsIGFnZTogMCwgbWF4QWdlIH0pO1xuICB9XG5cbiAgcHVibGljIGdldE1vb3JlVHJhbnNpc3RvcnMoKTogbnVtYmVyIHtcbiAgICAvLyBBdXRoZW50aWMgTW9vcmUncyBMYXcgZG91YmxpbmcgZXZlcnkgfjIgeWVhcnMgc3RhcnRpbmcgZnJvbSAyLDMwMCAoSW50ZWwgNDAwNCBlcmEpXG4gICAgY29uc3QgeWVhcnNFbGFwc2VkID0gTWF0aC5tYXgoMCwgdGhpcy55ZWFyIC0gU1RBUlRfWUVBUik7XG4gICAgcmV0dXJuIE1hdGgucm91bmQoMjMwMCAqIE1hdGgucG93KDIsIHllYXJzRWxhcHNlZCAvIDIuMjUpKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRJbnNwZWN0VGVsZW1ldHJ5KCk6IEluc3BlY3RUYXJnZXQge1xuICAgIGlmICh0aGlzLmluc3BlY3RTZWxlY3Rpb24udHlwZSA9PT0gJ25vZGUnKSB7XG4gICAgICBjb25zdCBuID0gdGhpcy5maW5kTm9kZSh0aGlzLmluc3BlY3RTZWxlY3Rpb24uaWQpO1xuICAgICAgaWYgKG4pIHtcbiAgICAgICAgY29uc3Qgc3RhdHVzID0gbi5vdmVybG9hZGVkXG4gICAgICAgICAgPyAnT1ZFUkxPQUQnXG4gICAgICAgICAgOiBuLmxvYWQgPiAwLjc1XG4gICAgICAgICAgPyAnQ09OR0VTVEVEJ1xuICAgICAgICAgIDogJ05PTUlOQUwnO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHR5cGU6ICdub2RlJyxcbiAgICAgICAgICBpZDogbi5pZCxcbiAgICAgICAgICBsYWJlbDogYCR7bi5sYWJlbH0gWyR7bi5wcm90b2NvbH1dYCxcbiAgICAgICAgICBsb2FkOiBuLmxvYWQsXG4gICAgICAgICAgdm9sdGFnZTogbi5vdmVybG9hZGVkID8gMC44IDogTWF0aC5tYXgoMi42LCA1LjAgLSBuLmxvYWQgKiAxLjQpLFxuICAgICAgICAgIHN0YXR1cyxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuaW5zcGVjdFNlbGVjdGlvbi50eXBlID09PSAnbGluaycpIHtcbiAgICAgIGNvbnN0IGwgPSB0aGlzLmZpbmRMaW5rKHRoaXMuaW5zcGVjdFNlbGVjdGlvbi5pZCk7XG4gICAgICBpZiAobCkge1xuICAgICAgICBjb25zdCBhID0gdGhpcy5maW5kTm9kZShsLmZyb21JZCk7XG4gICAgICAgIGNvbnN0IGIgPSB0aGlzLmZpbmROb2RlKGwudG9JZCk7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gYCR7YT8ubGFiZWwgPz8gJz8nfVx1MjE5NCR7Yj8ubGFiZWwgPz8gJz8nfWA7XG4gICAgICAgIGNvbnN0IHN0YXR1cyA9IGwuY3V0XG4gICAgICAgICAgPyAnU0VWRVJFRCdcbiAgICAgICAgICA6IGwuaGlkZGVuQnJlYWtcbiAgICAgICAgICA/ICdTSUxFTlQgQlJFQUsnXG4gICAgICAgICAgOiBsLmxvYWQgPiAwLjc4XG4gICAgICAgICAgPyAnQ09OR0VTVEVEJ1xuICAgICAgICAgIDogJ05PTUlOQUwnO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHR5cGU6ICdsaW5rJyxcbiAgICAgICAgICBpZDogbC5pZCxcbiAgICAgICAgICBsYWJlbCxcbiAgICAgICAgICBsb2FkOiBsLmxvYWQsXG4gICAgICAgICAgdm9sdGFnZTogbC5jdXQgPyAwLjAgOiBsLmhpZGRlbkJyZWFrID8gMC45IDogTWF0aC5tYXgoMi40LCA1LjAgLSBsLmxvYWQgKiAxLjUpLFxuICAgICAgICAgIHN0YXR1cyxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBnbG9iYWxTdGF0dXMgPVxuICAgICAgdGhpcy5jb25nZXN0aW9uID4gMC42OCA/ICdDT05HRVNURUQnIDogdGhpcy5saW5rcy5zb21lKChsKSA9PiBsLmN1dCkgPyAnU0VWRVJFRCcgOiAnTk9NSU5BTCc7XG4gICAgcmV0dXJuIHtcbiAgICAgIHR5cGU6ICdnbG9iYWwnLFxuICAgICAgaWQ6ICdnbG9iYWwnLFxuICAgICAgbGFiZWw6ICdHTE9CQUwgQlVTJyxcbiAgICAgIGxvYWQ6IHRoaXMuY29uZ2VzdGlvbixcbiAgICAgIHZvbHRhZ2U6IE1hdGgubWF4KDEuOCwgNS4wIC0gdGhpcy5jb25nZXN0aW9uICogMi4xKSxcbiAgICAgIHN0YXR1czogZ2xvYmFsU3RhdHVzLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogU2ltU25hcHNob3Qge1xuICAgIGNvbnN0IGVyYU1ldGEgPSBFUkFfSU5GT1t0aGlzLmVyYV07XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB5ZWFyOiBNYXRoLmZsb29yKHRoaXMueWVhciksXG4gICAgICBlcmE6IHRoaXMuZXJhLFxuICAgICAgZXJhTmFtZTogZXJhTWV0YS5uYW1lLFxuICAgICAgZXJhU3ViOiBlcmFNZXRhLnN1YixcbiAgICAgIHNjb3JlOiBNYXRoLmZsb29yKHRoaXMuc2NvcmUpLFxuICAgICAgdXB0aW1lOiBNYXRoLnJvdW5kKHRoaXMudXB0aW1lKSxcbiAgICAgIHplcm9VcHRpbWVUaW1lcjogdGhpcy56ZXJvVXB0aW1lVGltZXIsXG4gICAgICBidWRnZXQ6IE1hdGguZmxvb3IodGhpcy5idWRnZXQpLFxuICAgICAgbW9vcmVUcmFuc2lzdG9yczogdGhpcy5nZXRNb29yZVRyYW5zaXN0b3JzKCksXG4gICAgICBjb25nZXN0aW9uOiB0aGlzLmNvbmdlc3Rpb24sXG4gICAgICBwYWNrZXRzRGVsaXZlcmVkOiB0aGlzLnBhY2tldHNEZWxpdmVyZWQsXG4gICAgICBwYWNrZXRzRHJvcHBlZDogdGhpcy5wYWNrZXRzRHJvcHBlZCxcbiAgICAgIHRjcElwUHJvZ3Jlc3M6IE1hdGgucm91bmQodGhpcy50Y3BJcFByb2dyZXNzKSxcbiAgICAgIHRjcElwVW5sb2NrZWQ6IHRoaXMudGNwSXBVbmxvY2tlZCxcbiAgICAgIHRjcElwQWRvcHRlZDogdGhpcy50Y3BJcEFkb3B0ZWQsXG4gICAgICBlbmRsZXNzTW9kZTogdGhpcy5lbmRsZXNzTW9kZSxcbiAgICAgIHRvb2w6IHRoaXMudG9vbCxcbiAgICAgIHB1bmNoQ2FyZENvb2xkb3duOiB0aGlzLnB1bmNoQ2FyZENvb2xkb3duLFxuICAgICAgcHVuY2hDYXJkTWF4Q29vbGRvd246IFBVTkNIQ0FSRF9DT09MRE9XTixcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBub2RlQ291bnQ6IHRoaXMubm9kZXMubGVuZ3RoLFxuICAgICAgbGlua0NvdW50OiB0aGlzLmxpbmtzLmxlbmd0aCxcbiAgICAgIGFjdGl2ZVBhY2tldENvdW50OiB0aGlzLnBhY2tldHMubGVuZ3RoLFxuICAgICAgdGlja2VyOiB0aGlzLnRpY2tlcixcbiAgICAgIGluc3BlY3Q6IHRoaXMuZ2V0SW5zcGVjdFRlbGVtZXRyeSgpLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbCh0aGlzLnVwdGltZSAvIDM0KSksXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgdG9vbDogdGhpcy50b29sLFxuICAgICAgICBidWRnZXQ6IE1hdGguZmxvb3IodGhpcy5idWRnZXQpLFxuICAgICAgICBzY29yZTogTWF0aC5mbG9vcih0aGlzLnNjb3JlKSxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBlbWl0U3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ldmVudHMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcG9pbnRUb1NlZ21lbnREaXN0KFxuICBweDogbnVtYmVyLFxuICBweTogbnVtYmVyLFxuICB4MTogbnVtYmVyLFxuICB5MTogbnVtYmVyLFxuICB4MjogbnVtYmVyLFxuICB5MjogbnVtYmVyXG4pOiBudW1iZXIge1xuICBjb25zdCBkeCA9IHgyIC0geDE7XG4gIGNvbnN0IGR5ID0geTIgLSB5MTtcbiAgY29uc3QgbGVuU3EgPSBkeCAqIGR4ICsgZHkgKiBkeTtcbiAgaWYgKGxlblNxID09PSAwKSByZXR1cm4gTWF0aC5oeXBvdChweCAtIHgxLCBweSAtIHkxKTtcbiAgY29uc3QgdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICgocHggLSB4MSkgKiBkeCArIChweSAtIHkxKSAqIGR5KSAvIGxlblNxKSk7XG4gIHJldHVybiBNYXRoLmh5cG90KHB4IC0gKHgxICsgdCAqIGR4KSwgcHkgLSAoeTEgKyB0ICogZHkpKTtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3BhY2tldCdcbiAgfCAnd2lyZSdcbiAgfCAnY3V0J1xuICB8ICdyZXBhaXInXG4gIHwgJ292ZXJsb2FkJ1xuICB8ICdwdW5jaGNhcmQnXG4gIHwgJ3Byb2JlJ1xuICB8ICdtaWxlc3RvbmUnXG4gIHwgJ3ZpY3RvcnknXG4gIHwgJ2NvbGxhcHNlJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kRW5naW5lIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICAvLyBEeW5hbWljIGNvbmdlc3Rpb24gc3RhdGljIGRyb25lIChjb25uZWN0ZWQgdG8gYXVkaW8uc2Z4R2FpbiBzbyBtdXRlL3ZvbHVtZSBhcHBseSBhdXRvbWF0aWNhbGx5KVxuICBwcml2YXRlIGRyb25lUmVhZHkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcm9uZUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZHJvbmVGaWx0ZXI6IEJpcXVhZEZpbHRlck5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBkcm9uZUh1bU9zYzogT3NjaWxsYXRvck5vZGUgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdwc3BfYXVkaW9fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9sYWIubXAzJyxcbiAgICAgIHBhY2tldDogJ2Fzc2V0cy9hdWRpby9zZnhfcGFja2V0LndhdicsXG4gICAgICB3aXJlOiAnYXNzZXRzL2F1ZGlvL3NmeF93aXJlLndhdicsXG4gICAgICBjdXQ6ICdhc3NldHMvYXVkaW8vc2Z4X2N1dC53YXYnLFxuICAgICAgcmVwYWlyOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZXBhaXIud2F2JyxcbiAgICAgIG92ZXJsb2FkOiAnYXNzZXRzL2F1ZGlvL3NmeF9vdmVybG9hZC53YXYnLFxuICAgICAgcHVuY2hjYXJkOiAnYXNzZXRzL2F1ZGlvL3NmeF9wdW5jaGNhcmQud2F2JyxcbiAgICAgIHByb2JlOiAnYXNzZXRzL2F1ZGlvL3NmeF9wcm9iZS53YXYnLFxuICAgICAgbWlsZXN0b25lOiAnYXNzZXRzL2F1ZGlvL3NmeF9taWxlc3RvbmUud2F2JyxcbiAgICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2JyxcbiAgICAgIGNvbGxhcHNlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2xsYXBzZS53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gICAgdGhpcy5lbnN1cmVEcm9uZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVEcm9uZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kcm9uZVJlYWR5KSByZXR1cm47XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IG91dCA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhb3V0KSByZXR1cm47XG5cbiAgICB0cnkge1xuICAgICAgLy8gRmlsdGVyZWQgYnJvd24vcGluayBzdGF0aWMgKyA2MEh6IGRlZXAgaHVtXG4gICAgICBjb25zdCBidWZmZXJTaXplID0gY3R4LnNhbXBsZVJhdGUgKiAyO1xuICAgICAgY29uc3Qgbm9pc2VCdWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGJ1ZmZlclNpemUsIGN0eC5zYW1wbGVSYXRlKTtcbiAgICAgIGNvbnN0IGRhdGEgPSBub2lzZUJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICAgIGxldCBsYXN0T3V0ID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYnVmZmVyU2l6ZTsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHdoaXRlID0gTWF0aC5yYW5kb20oKSAqIDIgLSAxO1xuICAgICAgICBkYXRhW2ldID0gKGxhc3RPdXQgKyAwLjAzICogd2hpdGUpIC8gMS4wMztcbiAgICAgICAgbGFzdE91dCA9IGRhdGFbaV07XG4gICAgICAgIGRhdGFbaV0gKj0gMi44O1xuICAgICAgfVxuXG4gICAgICBjb25zdCBub2lzZVNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIG5vaXNlU3JjLmJ1ZmZlciA9IG5vaXNlQnVmO1xuICAgICAgbm9pc2VTcmMubG9vcCA9IHRydWU7XG5cbiAgICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICAgIGZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICAgIGZpbHRlci5mcmVxdWVuY3kudmFsdWUgPSAxNDA7XG4gICAgICBmaWx0ZXIuUS52YWx1ZSA9IDEuNjtcblxuICAgICAgY29uc3QgaHVtT3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGh1bU9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIGh1bU9zYy5mcmVxdWVuY3kudmFsdWUgPSA1ODtcblxuICAgICAgY29uc3QgaHVtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBodW1HYWluLmdhaW4udmFsdWUgPSAwLjI4O1xuXG4gICAgICBjb25zdCBtYXN0ZXJEcm9uZSA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBtYXN0ZXJEcm9uZS5nYWluLnZhbHVlID0gMC4wMDAxO1xuXG4gICAgICBub2lzZVNyYy5jb25uZWN0KGZpbHRlcik7XG4gICAgICBmaWx0ZXIuY29ubmVjdChtYXN0ZXJEcm9uZSk7XG4gICAgICBodW1Pc2MuY29ubmVjdChodW1HYWluKTtcbiAgICAgIGh1bUdhaW4uY29ubmVjdChmaWx0ZXIpO1xuICAgICAgbWFzdGVyRHJvbmUuY29ubmVjdChvdXQpO1xuXG4gICAgICBub2lzZVNyYy5zdGFydCgpO1xuICAgICAgaHVtT3NjLnN0YXJ0KCk7XG5cbiAgICAgIHRoaXMuZHJvbmVGaWx0ZXIgPSBmaWx0ZXI7XG4gICAgICB0aGlzLmRyb25lR2FpbiA9IG1hc3RlckRyb25lO1xuICAgICAgdGhpcy5kcm9uZUh1bU9zYyA9IGh1bU9zYztcbiAgICAgIHRoaXMuZHJvbmVSZWFkeSA9IHRydWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBBdWRpb0NvbnRleHQgbWF5IG5vdCBiZSByZWFkeSBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlQ29uZ2VzdGlvbkRyb25lKGNvbmdlc3Rpb246IG51bWJlciwgYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmRyb25lUmVhZHkgfHwgIXRoaXMuZHJvbmVHYWluIHx8ICF0aGlzLmRyb25lRmlsdGVyIHx8ICF0aGlzLmF1ZGlvLmNvbnRleHQpIHJldHVybjtcbiAgICBjb25zdCBub3cgPSB0aGlzLmF1ZGlvLmNvbnRleHQuY3VycmVudFRpbWU7XG4gICAgLy8gRGVlcCBzdGF0aWMgZHJvbmUgaW50ZW5zaWZpZXMgc21vb3RobHkgZHVyaW5nIHBlYWsgY29uZ2VzdGlvbiAoPiAwLjM1KVxuICAgIGNvbnN0IGludGVuc2l0eSA9IGFjdGl2ZSA/IE1hdGgubWF4KDAsIChjb25nZXN0aW9uIC0gMC4yOCkgLyAwLjcyKSA6IDA7XG4gICAgY29uc3QgdGFyZ2V0R2FpbiA9IGludGVuc2l0eSA+IDAuMDEgPyAwLjAxNSArIGludGVuc2l0eSAqIGludGVuc2l0eSAqIDAuMjYgOiAwLjAwMDE7XG4gICAgY29uc3QgdGFyZ2V0RnJlcSA9IDExNSArIGludGVuc2l0eSAqIDQyMDtcbiAgICB0aGlzLmRyb25lR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZSh0YXJnZXRHYWluLCBub3csIDAuMTQpO1xuICAgIHRoaXMuZHJvbmVGaWx0ZXIuZnJlcXVlbmN5LnNldFRhcmdldEF0VGltZSh0YXJnZXRGcmVxLCBub3csIDAuMTQpO1xuICAgIGlmICh0aGlzLmRyb25lSHVtT3NjKSB7XG4gICAgICB0aGlzLmRyb25lSHVtT3NjLmZyZXF1ZW5jeS5zZXRUYXJnZXRBdFRpbWUoNTUgKyBpbnRlbnNpdHkgKiAyNiwgbm93LCAwLjIpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlcjsgbWluR2FwTXM/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIG9wdHMpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IFNpbVNuYXBzaG90LCBUb29sTW9kZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uRW5kbGVzczogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RUb29sOiAodG9vbDogVG9vbE1vZGUpID0+IHZvaWQ7XG4gIG9uQWRvcHRUY3BJcDogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVQYXVzZTogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xufVxuXG5jb25zdCBUT09MX0hJTlRTOiBSZWNvcmQ8VG9vbE1vZGUsIHN0cmluZz4gPSB7XG4gIHdpcmU6ICdEcmFnIG5vZGUtdG8tbm9kZSB0byBsYXkgdHJ1bmtzICgzMCBCVykuIENsaWNrIGJyb2tlbiBsaW5lcy9ub2RlcyB0byByZXBhaXIsIG9yIGhlYWx0aHkgdHJ1bmtzIHRvIHVwZ3JhZGUgdG8gVDEgKDQ1IEJXKS4nLFxuICBvc2NpbGxvc2NvcGU6ICdDbGljayBhbnkgbm9kZSBvciB0cnVuayBsaW5lIHRvIGxvY2sgdGhlIENSVCBPc2NpbGxvc2NvcGUgYW5kIGluc3BlY3QgbGl2ZSB2b2x0YWdlICYgd2F2ZWZvcm0uJyxcbiAgcHVuY2hjYXJkOiAnQ2xpY2sgYW55d2hlcmUgb24gdGhlIG5ldHdvcmsgdG8gZGVwbG95IGFuIGluc3RhbnQgUXVpY2stUGF0Y2g6IHJlcGFpcnMgZmF1bHRzLCBjbGVhcnMgdHViZXMgJiBib29zdHMgcm91dGluZyEnLFxuICBwcm9iZTogJ0NsaWNrIG9yIHN3ZWVwIHN1c3BlY3RlZCB0cnVuayBsaW5lcyB3aXRoIHRoZSBDb3BwZXIgUHJvYmUgdG8gZXhwb3NlIHNpbGVudC9oaWRkZW4gbGluZSBicmVha3MuJyxcbn07XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRNaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1pZCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcblxuICBwcml2YXRlIHJlYWRvbmx5IG92ZXJsYXlUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdmVybGF5LXRpdGxlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IG92ZXJsYXlWaWN0b3J5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ292ZXJsYXktdmljdG9yeScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBvdmVybGF5Q29sbGFwc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3ZlcmxheS1jb2xsYXBzZScpITtcblxuICBwcml2YXRlIHJlYWRvbmx5IGVsWWVhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQteWVhcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbFVwdGltZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdXB0aW1lJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVsVXB0aW1lQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC11cHRpbWUtYmFyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVsTm9kZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW5vZGVzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVsQnVkZ2V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1idWRnZXQnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZWxNb29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbW9vcmUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZWxFcmFOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1lcmEtbmFtZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbEVyYVN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZXJhLXN1YicpITtcblxuICBwcml2YXRlIHJlYWRvbmx5IGJ0blRjcElwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10Y3BpcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHJlYWRvbmx5IGVsVGlja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aWNrZXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZWxUaWNrZXJUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aWNrZXItdGV4dCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbEhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWhpbnQnKSE7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBlbFNjb3BlVGFyZ2V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Njb3BlLXRhcmdldCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbFNjb3BlTG9hZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY29wZS1sb2FkJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVsU2NvcGVWb2x0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Njb3BlLXZvbHQnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZWxTY29wZVN0YXR1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY29wZS1zdGF0dXMnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2NvcGVDYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NvcGUtY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2NvcGVDdHggPSB0aGlzLnNjb3BlQ2FudmFzLmdldENvbnRleHQoJzJkJyk7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBlbFB1bmNoU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3B1bmNoY2FyZC1zdWInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZWxQdW5jaENkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3B1bmNoY2FyZC1jZCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSB0b29sQnV0dG9uczogTm9kZUxpc3RPZjxIVE1MQnV0dG9uRWxlbWVudD47XG5cbiAgcHJpdmF0ZSByZWFkb25seSBlbFdpblBhY2tldHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luLXBhY2tldHMnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZWxXaW5Ob2RlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW4tbm9kZXMnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZWxXaW5VcHRpbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luLXVwdGltZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbExvc2VZZWFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvc2UteWVhcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbExvc2VQYWNrZXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvc2UtcGFja2V0cycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbExvc2VTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb3NlLXNjb3JlJykhO1xuXG4gIHByaXZhdGUgd2F2ZVBoYXNlID0gMDtcblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIHJlYWRvbmx5IGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy50b29sQnV0dG9ucyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcudG9vbC1idG4nKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblN0YXJ0KCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblJlc3RhcnQoKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi13aW4tcmVwbGF5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25SZXN0YXJ0KCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW5kbGVzcycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRW5kbGVzcygpKTtcblxuICAgIHRoaXMuYnRuVGNwSXAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vbkFkb3B0VGNwSXAoKSk7XG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlUGF1c2UoKSk7XG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1MjcxNScgOiAnXHUyNjZBJztcbiAgICAgIHRoaXMuYnRuTXV0ZS5zdHlsZS5vcGFjaXR5ID0gbXV0ZWQgPyAnMC42JyA6ICcxJztcbiAgICB9KTtcblxuICAgIHRoaXMudG9vbEJ1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHQgPSBidG4uZGF0YXNldC50b29sIGFzIFRvb2xNb2RlIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAodCkgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RUb29sKHQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldikgPT4ge1xuICAgICAgaWYgKGV2LmtleSA9PT0gJzEnKSB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdFRvb2woJ3dpcmUnKTtcbiAgICAgIGVsc2UgaWYgKGV2LmtleSA9PT0gJzInKSB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdFRvb2woJ29zY2lsbG9zY29wZScpO1xuICAgICAgZWxzZSBpZiAoZXYua2V5ID09PSAnMycpIHRoaXMuY2FsbGJhY2tzLm9uU2VsZWN0VG9vbCgncHVuY2hjYXJkJyk7XG4gICAgICBlbHNlIGlmIChldi5rZXkgPT09ICc0JykgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RUb29sKCdwcm9iZScpO1xuICAgICAgZWxzZSBpZiAoZXYua2V5ID09PSAnICcgfHwgZXYua2V5ID09PSAncCcgfHwgZXYua2V5ID09PSAnUCcpIHtcbiAgICAgICAgaWYgKCF0aGlzLm92ZXJsYXlUaXRsZS5jbGFzc0xpc3QuY29udGFpbnMoJ2h1ZC1oaWRkZW4nKSkge1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhcnQoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZVBhdXNlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoc3RhdGU6IFNpbVNuYXBzaG90LCBkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc3RhdGUuc2NyZWVuID09PSAncGxheWluZyc7XG5cbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5odWRNaWQuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCAhaXNQbGF5aW5nKTtcblxuICAgIHRoaXMub3ZlcmxheVRpdGxlLmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCBzdGF0ZS5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMub3ZlcmxheVZpY3RvcnkuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsIHN0YXRlLnNjcmVlbiAhPT0gJ3ZpY3RvcnknKTtcbiAgICB0aGlzLm92ZXJsYXlDb2xsYXBzZS5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgc3RhdGUuc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcblxuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd2aWN0b3J5Jykge1xuICAgICAgdGhpcy5lbFdpblBhY2tldHMudGV4dENvbnRlbnQgPSBzdGF0ZS5wYWNrZXRzRGVsaXZlcmVkLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgICB0aGlzLmVsV2luTm9kZXMudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUubm9kZUNvdW50KTtcbiAgICAgIHRoaXMuZWxXaW5VcHRpbWUudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS51cHRpbWV9JWA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5lbExvc2VZZWFyLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnllYXIpO1xuICAgICAgdGhpcy5lbExvc2VQYWNrZXRzLnRleHRDb250ZW50ID0gc3RhdGUucGFja2V0c0RlbGl2ZXJlZC50b0xvY2FsZVN0cmluZygpO1xuICAgICAgdGhpcy5lbExvc2VTY29yZS50ZXh0Q29udGVudCA9IHN0YXRlLnNjb3JlLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCFpc1BsYXlpbmcpIHJldHVybjtcblxuICAgIHRoaXMuZWxZZWFyLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnllYXIpO1xuICAgIHRoaXMuZWxVcHRpbWUudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS51cHRpbWV9JWA7XG4gICAgdGhpcy5lbFVwdGltZUJhci5zdHlsZS53aWR0aCA9IGAke3N0YXRlLnVwdGltZX0lYDtcbiAgICB0aGlzLmVsVXB0aW1lQmFyLnN0eWxlLmJhY2tncm91bmRDb2xvciA9XG4gICAgICBzdGF0ZS51cHRpbWUgPj0gNjUgPyAnIzM4ZTg5NicgOiBzdGF0ZS51cHRpbWUgPj0gMzAgPyAnI2ZmYjAyMCcgOiAnI2ZmNTYzMCc7XG4gICAgdGhpcy5lbFVwdGltZS5zdHlsZS5jb2xvciA9XG4gICAgICBzdGF0ZS51cHRpbWUgPj0gNjUgPyAnIzIyZTZmZicgOiBzdGF0ZS51cHRpbWUgPj0gMzAgPyAnI2ZmYjAyMCcgOiAnI2ZmNTYzMCc7XG5cbiAgICB0aGlzLmVsTm9kZXMudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUubm9kZUNvdW50KTtcbiAgICB0aGlzLmVsQnVkZ2V0LnRleHRDb250ZW50ID0gYCR7c3RhdGUuYnVkZ2V0fWA7XG4gICAgdGhpcy5lbE1vb3JlLnRleHRDb250ZW50ID0gZm9ybWF0VHJhbnNpc3RvcnMoc3RhdGUubW9vcmVUcmFuc2lzdG9ycyk7XG4gICAgdGhpcy5lbEVyYU5hbWUudGV4dENvbnRlbnQgPSBzdGF0ZS5lcmFOYW1lO1xuICAgIHRoaXMuZWxFcmFTdWIudGV4dENvbnRlbnQgPSBzdGF0ZS5lcmFTdWI7XG5cbiAgICAvLyBUQ1AvSVAgTWlsZXN0b25lIEJ1dHRvblxuICAgIGlmIChzdGF0ZS50Y3BJcEFkb3B0ZWQpIHtcbiAgICAgIHRoaXMuYnRuVGNwSXAudGV4dENvbnRlbnQgPSAnVENQL0lQIFVOSUZJRUQnO1xuICAgICAgdGhpcy5idG5UY3BJcC5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmJ0blRjcElwLnN0eWxlLmJvcmRlckNvbG9yID0gJyMzOGU4OTYnO1xuICAgICAgdGhpcy5idG5UY3BJcC5zdHlsZS5jb2xvciA9ICcjMzhlODk2JztcbiAgICB9IGVsc2UgaWYgKHN0YXRlLnRjcElwVW5sb2NrZWQpIHtcbiAgICAgIHRoaXMuYnRuVGNwSXAudGV4dENvbnRlbnQgPSAnQURPUFQgVENQL0lQISc7XG4gICAgICB0aGlzLmJ0blRjcElwLmRpc2FibGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmJ0blRjcElwLnN0eWxlLmJvcmRlckNvbG9yID0gJyc7XG4gICAgICB0aGlzLmJ0blRjcElwLnN0eWxlLmNvbG9yID0gJyc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuVGNwSXAudGV4dENvbnRlbnQgPSBgVENQL0lQOiAke3N0YXRlLnRjcElwUHJvZ3Jlc3N9JWA7XG4gICAgICB0aGlzLmJ0blRjcElwLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYnRuVGNwSXAuc3R5bGUuYm9yZGVyQ29sb3IgPSAnJztcbiAgICAgIHRoaXMuYnRuVGNwSXAuc3R5bGUuY29sb3IgPSAnJztcbiAgICB9XG5cbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gc3RhdGUucGF1c2VkID8gJ1x1MjVCNicgOiAnSUknO1xuXG4gICAgLy8gVGlja2VyXG4gICAgdGhpcy5lbFRpY2tlci5jbGFzc05hbWUgPSBgdGlja2VyLWJveCAke3N0YXRlLnRpY2tlci5sZXZlbCA9PT0gJ2luZm8nID8gJycgOiBzdGF0ZS50aWNrZXIubGV2ZWx9YDtcbiAgICBjb25zdCB0YWdFbCA9IHRoaXMuZWxUaWNrZXIucXVlcnlTZWxlY3RvcignLnRpY2tlci10YWcnKTtcbiAgICBpZiAodGFnRWwpIHRhZ0VsLnRleHRDb250ZW50ID0gc3RhdGUudGlja2VyLnRhZztcbiAgICB0aGlzLmVsVGlja2VyVGV4dC50ZXh0Q29udGVudCA9IHN0YXRlLnRpY2tlci50ZXh0O1xuXG4gICAgLy8gVG9vbCBkb2NrIHN0YXRlXG4gICAgdGhpcy50b29sQnV0dG9ucy5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBidG4uZGF0YXNldC50b29sID09PSBzdGF0ZS50b29sKTtcbiAgICB9KTtcbiAgICB0aGlzLmVsSGludC50ZXh0Q29udGVudCA9IFRPT0xfSElOVFNbc3RhdGUudG9vbF07XG5cbiAgICBpZiAoc3RhdGUucHVuY2hDYXJkQ29vbGRvd24gPiAwKSB7XG4gICAgICBjb25zdCBwY3QgPSAoc3RhdGUucHVuY2hDYXJkQ29vbGRvd24gLyBzdGF0ZS5wdW5jaENhcmRNYXhDb29sZG93bikgKiAxMDA7XG4gICAgICB0aGlzLmVsUHVuY2hTdWIudGV4dENvbnRlbnQgPSBgJHtNYXRoLmNlaWwoc3RhdGUucHVuY2hDYXJkQ29vbGRvd24pfXMgQ0RgO1xuICAgICAgdGhpcy5lbFB1bmNoQ2Quc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxQdW5jaFN1Yi50ZXh0Q29udGVudCA9ICdSRUFEWSc7XG4gICAgICB0aGlzLmVsUHVuY2hDZC5zdHlsZS53aWR0aCA9ICcwJSc7XG4gICAgfVxuXG4gICAgLy8gT3NjaWxsb3Njb3BlIHJlYWRvdXQgJiB3YXZlZm9ybVxuICAgIGNvbnN0IGlucyA9IHN0YXRlLmluc3BlY3Q7XG4gICAgdGhpcy5lbFNjb3BlVGFyZ2V0LnRleHRDb250ZW50ID0gaW5zLmxhYmVsO1xuICAgIHRoaXMuZWxTY29wZUxvYWQudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKGlucy5sb2FkICogMTAwKX0lYDtcbiAgICB0aGlzLmVsU2NvcGVWb2x0LnRleHRDb250ZW50ID0gYCR7aW5zLnZvbHRhZ2UudG9GaXhlZCgxKX1WYDtcbiAgICB0aGlzLmVsU2NvcGVTdGF0dXMudGV4dENvbnRlbnQgPSBpbnMuc3RhdHVzO1xuICAgIHRoaXMuZWxTY29wZVN0YXR1cy5zdHlsZS5jb2xvciA9XG4gICAgICBpbnMuc3RhdHVzID09PSAnTk9NSU5BTCdcbiAgICAgICAgPyAnIzM4ZTg5NidcbiAgICAgICAgOiBpbnMuc3RhdHVzID09PSAnQ09OR0VTVEVEJyB8fCBpbnMuc3RhdHVzID09PSAnU0lMRU5UIEJSRUFLJ1xuICAgICAgICA/ICcjZmZiMDIwJ1xuICAgICAgICA6ICcjZmY1NjMwJztcblxuICAgIHRoaXMucmVuZGVyT3NjaWxsb3Njb3BlKGlucy5sb2FkLCBpbnMuc3RhdHVzLCBkdCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck9zY2lsbG9zY29wZShsb2FkOiBudW1iZXIsIHN0YXR1czogc3RyaW5nLCBkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5zY29wZUN0eDtcbiAgICBpZiAoIWN0eCkgcmV0dXJuO1xuXG4gICAgY29uc3QgdyA9IHRoaXMuc2NvcGVDYW52YXMud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NvcGVDYW52YXMuaGVpZ2h0O1xuICAgIHRoaXMud2F2ZVBoYXNlICs9IGR0ICogKDQuNSArIGxvYWQgKiA3LjUpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjMDQxMTE2JztcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgdywgaCk7XG5cbiAgICAvLyBTdWJ0bGUgQ1JUIGdyYXRpY3VsZSBncmlkXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMzQsIDIzMCwgMjU1LCAwLjE0KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGZvciAobGV0IHggPSAyMjsgeCA8IHc7IHggKz0gMjIpIHtcbiAgICAgIGN0eC5tb3ZlVG8oeCwgMCk7XG4gICAgICBjdHgubGluZVRvKHgsIGgpO1xuICAgIH1cbiAgICBmb3IgKGxldCB5ID0gMTc7IHkgPCBoOyB5ICs9IDE3KSB7XG4gICAgICBjdHgubW92ZVRvKDAsIHkpO1xuICAgICAgY3R4LmxpbmVUbyh3LCB5KTtcbiAgICB9XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gV2F2ZWZvcm0gdHJhY2VcbiAgICBjb25zdCBpc0ZsYXQgPSBzdGF0dXMgPT09ICdTRVZFUkVEJztcbiAgICBjb25zdCBpc0F0dGVudWF0ZWQgPSBzdGF0dXMgPT09ICdTSUxFTlQgQlJFQUsnO1xuICAgIGNvbnN0IGlzTm9pc3kgPSBzdGF0dXMgPT09ICdDT05HRVNURUQnIHx8IHN0YXR1cyA9PT0gJ09WRVJMT0FEJztcblxuICAgIGN0eC5zdHJva2VTdHlsZSA9XG4gICAgICBzdGF0dXMgPT09ICdTRVZFUkVEJyB8fCBzdGF0dXMgPT09ICdPVkVSTE9BRCdcbiAgICAgICAgPyAnI2ZmNTYzMCdcbiAgICAgICAgOiBzdGF0dXMgPT09ICdDT05HRVNURUQnIHx8IHN0YXR1cyA9PT0gJ1NJTEVOVCBCUkVBSydcbiAgICAgICAgPyAnI2ZmYjAyMCdcbiAgICAgICAgOiAnIzIyZTZmZic7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgY3R4LnNoYWRvd0NvbG9yID0gY3R4LnN0cm9rZVN0eWxlO1xuICAgIGN0eC5zaGFkb3dCbHVyID0gNjtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG5cbiAgICBjb25zdCBtaWRZID0gaCAvIDI7XG4gICAgY29uc3QgYW1wID0gaXNGbGF0ID8gMS41IDogaXNBdHRlbnVhdGVkID8gNSA6IDE0ICsgbG9hZCAqIDEyO1xuICAgIGZvciAobGV0IHggPSAwOyB4IDwgdzsgeCArPSAyKSB7XG4gICAgICBjb25zdCB0ID0gKHggLyB3KSAqIE1hdGguUEkgKiA1ICsgdGhpcy53YXZlUGhhc2U7XG4gICAgICBsZXQgeSA9IE1hdGguc2luKHQpICogYW1wO1xuICAgICAgaWYgKGlzTm9pc3kpIHtcbiAgICAgICAgeSArPSBNYXRoLnNpbih0ICogNC4zKSAqICg2ICogbG9hZCkgKyAoTWF0aC5zaW4oeCAqIDEuOSArIHRoaXMud2F2ZVBoYXNlICogMykgKiA0KTtcbiAgICAgIH0gZWxzZSBpZiAoaXNBdHRlbnVhdGVkKSB7XG4gICAgICAgIHkgKj0gMC40ICsgMC4zICogTWF0aC5zaW4oeCAqIDAuMTIpO1xuICAgICAgfVxuICAgICAgY29uc3QgcHkgPSBNYXRoLm1heCg0LCBNYXRoLm1pbihoIC0gNCwgbWlkWSArIHkpKTtcbiAgICAgIGlmICh4ID09PSAwKSBjdHgubW92ZVRvKHgsIHB5KTtcbiAgICAgIGVsc2UgY3R4LmxpbmVUbyh4LCBweSk7XG4gICAgfVxuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguc2hhZG93Qmx1ciA9IDA7XG4gIH1cbn1cblxuZnVuY3Rpb24gZm9ybWF0VHJhbnNpc3RvcnMobjogbnVtYmVyKTogc3RyaW5nIHtcbiAgaWYgKG4gPj0gMV8wMDBfMDAwKSByZXR1cm4gYCR7KG4gLyAxXzAwMF8wMDApLnRvRml4ZWQoMSl9TWA7XG4gIGlmIChuID49IDFfMDAwKSByZXR1cm4gYCR7KG4gLyAxXzAwMCkudG9GaXhlZCgxKX1LYDtcbiAgcmV0dXJuIFN0cmluZyhuKTtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQUk9UT0NPTF9DT0xPUlMgfSBmcm9tICcuLi9kYXRhL25ldHdvcmtEYXRhJztcbmltcG9ydCB7IE5ldHdvcmtTaW0sIHBvaW50VG9TZWdtZW50RGlzdCB9IGZyb20gJy4uL3NpbS9OZXR3b3JrU2ltJztcbmltcG9ydCB0eXBlIHsgU291bmRFbmdpbmUgfSBmcm9tICcuLi9hdWRpby9Tb3VuZEVuZ2luZSc7XG5pbXBvcnQgdHlwZSB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuLi91aS9IdWRDb250cm9sbGVyJztcbmltcG9ydCB0eXBlIHsgTm9kZUVudGl0eSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIE5vZGVWaXN1YWwge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcm90b1RhZzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxhc3RLaW5kOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBOZXR3b3JrU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IE5ldHdvcmtTaW07XG4gIHByaXZhdGUgc291bmRFbmdpbmUhOiBTb3VuZEVuZ2luZTtcbiAgcHJpdmF0ZSBodWQhOiBIdWRDb250cm9sbGVyO1xuXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsaW5rR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBhY2tldEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIG5vZGVWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIE5vZGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNjQwIH07XG5cbiAgcHJpdmF0ZSBkcmFnZ2luZ0Zyb21JZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcG9pbnRlclNjcmVlbiA9IHsgeDogMCwgeTogMCB9O1xuICBwcml2YXRlIGhvdmVyZWROb2RlSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGhvdmVyZWRMaW5rSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ05ldHdvcmtTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZFJ1bnRpbWUoc2ltOiBOZXR3b3JrU2ltLCBzb3VuZEVuZ2luZTogU291bmRFbmdpbmUsIGh1ZDogSHVkQ29udHJvbGxlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmRFbmdpbmUgPSBzb3VuZEVuZ2luZTtcbiAgICB0aGlzLmh1ZCA9IGh1ZDtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY29udGluZW50YWxfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jb250aW5lbnRhbF9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdub2RlX2ltcCcsICdhc3NldHMvc3ByaXRlcy9ub2RlX2ltcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25vZGVfaHViJywgJ2Fzc2V0cy9zcHJpdGVzL25vZGVfaHViLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbm9kZV9wYycsICdhc3NldHMvc3ByaXRlcy9ub2RlX3BjLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLm5vZGVWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5kcmFnZ2luZ0Zyb21JZCA9IG51bGw7XG4gICAgdGhpcy5ob3ZlcmVkTm9kZUlkID0gbnVsbDtcbiAgICB0aGlzLmhvdmVyZWRMaW5rSWQgPSBudWxsO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMDYwYTEwJyk7XG5cbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY29udGluZW50YWxfbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmxpbmtHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMucGFja2V0R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxMik7XG5cbiAgICB0aGlzLnVwZGF0ZUxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG5cbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMudXBkYXRlTGF5b3V0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIHRoaXMuYmluZFBvaW50ZXJJbnB1dCgpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICB0aGlzLm5vZGVWaXN1YWxzLmNsZWFyKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxheW91dCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJnSW1hZ2UpIHJldHVybjtcbiAgICAvLyBGcmFtZSB0aGUgMjoxIGNvbnRpbmVudGFsX21hcCBuaWNlbHkgaW5zaWRlIHRoZSB2aWV3cG9ydCwgbGVhdmluZyBjbGVhbiBtYXJnaW5zIGZvciB0b3AvYm90dG9tIEhVRFxuICAgIGNvbnN0IGltZ0FzcGVjdCA9IDIuMDsgLy8gMjA0OHgxMDI0XG4gICAgY29uc3QgdG9wU2FmZSA9IE1hdGgubWluKDcyLCB2aWV3SCAqIDAuMTIpO1xuICAgIGNvbnN0IGJvdHRvbVNhZmUgPSBNYXRoLm1pbig3Niwgdmlld0ggKiAwLjE0KTtcbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgzMjAsIHZpZXdXKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyMDAsIHZpZXdIIC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgbGV0IGRyYXdXID0gYXZhaWxXO1xuICAgIGxldCBkcmF3SCA9IGRyYXdXIC8gaW1nQXNwZWN0O1xuICAgIGlmIChkcmF3SCA8IGF2YWlsSCkge1xuICAgICAgLy8gRmlsbCBoZWlnaHQgc21vb3RobHkgc28gdGhlcmUgYXJlIG5vIGF3a3dhcmQgYmxhY2sgYmFycyBvbiB3aWRlIHNjcmVlbnNcbiAgICAgIGRyYXdIID0gTWF0aC5taW4odmlld0gsIGF2YWlsSCAqIDEuMTIpO1xuICAgICAgZHJhd1cgPSBkcmF3SCAqIGltZ0FzcGVjdDtcbiAgICB9XG4gICAgaWYgKGRyYXdXID4gdmlld1cgKiAxLjA4KSB7XG4gICAgICBkcmF3VyA9IHZpZXdXICogMS4wNDtcbiAgICAgIGRyYXdIID0gZHJhd1cgLyBpbWdBc3BlY3Q7XG4gICAgfVxuXG4gICAgY29uc3QgY3ggPSB2aWV3VyAqIDAuNTtcbiAgICBjb25zdCBjeSA9IHRvcFNhZmUgKyBhdmFpbEggKiAwLjU7XG5cbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24oY3gsIGN5KTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0RGlzcGxheVNpemUoZHJhd1csIGRyYXdIKTtcblxuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IGN4IC0gZHJhd1cgKiAwLjUsXG4gICAgICB5OiBjeSAtIGRyYXdIICogMC41LFxuICAgICAgdzogZHJhd1csXG4gICAgICBoOiBkcmF3SCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBtYXBUb1NjcmVlbihueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBSZWN0LnggKyBueCAqIHRoaXMubWFwUmVjdC53LFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyBueSAqIHRoaXMubWFwUmVjdC5oLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNjcmVlblRvTWFwKHN4OiBudW1iZXIsIHN5OiBudW1iZXIpOiB7IG54OiBudW1iZXI7IG55OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG54OiAoc3ggLSB0aGlzLm1hcFJlY3QueCkgLyBNYXRoLm1heCgxLCB0aGlzLm1hcFJlY3QudyksXG4gICAgICBueTogKHN5IC0gdGhpcy5tYXBSZWN0LnkpIC8gTWF0aC5tYXgoMSwgdGhpcy5tYXBSZWN0LmgpLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGZpbmROb2RlQXRTY3JlZW4oc3g6IG51bWJlciwgc3k6IG51bWJlcik6IE5vZGVFbnRpdHkgfCBudWxsIHtcbiAgICBjb25zdCBoaXRSYWRpdXMgPSBNYXRoLm1heCgyNiwgTWF0aC5taW4oMzgsIHRoaXMubWFwUmVjdC53ICogMC4wMjgpKTtcbiAgICBsZXQgYmVzdDogTm9kZUVudGl0eSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IGhpdFJhZGl1cztcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zaW0ubm9kZXMpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLm1hcFRvU2NyZWVuKG5vZGUubngsIG5vZGUubnkpO1xuICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3Qoc3ggLSBwLngsIHN5IC0gcC55KTtcbiAgICAgIGlmIChkIDw9IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgYmVzdCA9IG5vZGU7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTGlua0F0U2NyZWVuKHN4OiBudW1iZXIsIHN5OiBudW1iZXIpOiBzdHJpbmcgfCBudWxsIHtcbiAgICBjb25zdCBoaXREaXN0ID0gTWF0aC5tYXgoMTQsIE1hdGgubWluKDIyLCB0aGlzLm1hcFJlY3QudyAqIDAuMDE2KSk7XG4gICAgbGV0IGJlc3RJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REaXN0ID0gaGl0RGlzdDtcbiAgICBmb3IgKGNvbnN0IGxpbmsgb2YgdGhpcy5zaW0ubGlua3MpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5maW5kTm9kZShsaW5rLmZyb21JZCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0uZmluZE5vZGUobGluay50b0lkKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG4gICAgICBjb25zdCBwYSA9IHRoaXMubWFwVG9TY3JlZW4oYS5ueCwgYS5ueSk7XG4gICAgICBjb25zdCBwYiA9IHRoaXMubWFwVG9TY3JlZW4oYi5ueCwgYi5ueSk7XG4gICAgICBjb25zdCBkID0gcG9pbnRUb1NlZ21lbnREaXN0KHN4LCBzeSwgcGEueCwgcGEueSwgcGIueCwgcGIueSk7XG4gICAgICBpZiAoZCA8PSBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3RJZCA9IGxpbmsuaWQ7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0SWQ7XG4gIH1cblxuICBwcml2YXRlIGJpbmRQb2ludGVySW5wdXQoKTogdm9pZCB7XG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5zaW0gfHwgdGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuc291bmRFbmdpbmUudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMucG9pbnRlclNjcmVlbiA9IHsgeDogcG9pbnRlci54LCB5OiBwb2ludGVyLnkgfTtcblxuICAgICAgY29uc3Qgbm9kZSA9IHRoaXMuZmluZE5vZGVBdFNjcmVlbihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBjb25zdCBsaW5rSWQgPSBub2RlID8gbnVsbCA6IHRoaXMuZmluZExpbmtBdFNjcmVlbihwb2ludGVyLngsIHBvaW50ZXIueSk7XG5cbiAgICAgIGlmICh0aGlzLnNpbS50b29sID09PSAnd2lyZScpIHtcbiAgICAgICAgaWYgKG5vZGUpIHtcbiAgICAgICAgICB0aGlzLmRyYWdnaW5nRnJvbUlkID0gbm9kZS5pZDtcbiAgICAgICAgfSBlbHNlIGlmIChsaW5rSWQpIHtcbiAgICAgICAgICB0aGlzLnNpbS5oYW5kbGVMaW5rQ2xpY2sobGlua0lkKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLnNpbS50b29sID09PSAnb3NjaWxsb3Njb3BlJykge1xuICAgICAgICBpZiAobm9kZSkgdGhpcy5zaW0uaGFuZGxlTm9kZUNsaWNrKG5vZGUuaWQpO1xuICAgICAgICBlbHNlIGlmIChsaW5rSWQpIHRoaXMuc2ltLmhhbmRsZUxpbmtDbGljayhsaW5rSWQpO1xuICAgICAgICBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNpbS5pbnNwZWN0U2VsZWN0aW9uID0geyB0eXBlOiAnZ2xvYmFsJywgaWQ6ICdnbG9iYWwnIH07XG4gICAgICAgICAgdGhpcy5zaW0uZW1pdFN0YXRlKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zaW0udG9vbCA9PT0gJ3B1bmNoY2FyZCcpIHtcbiAgICAgICAgY29uc3QgbSA9IHRoaXMuc2NyZWVuVG9NYXAocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgICB0aGlzLnNpbS50cmlnZ2VyUHVuY2hDYXJkKG0ubngsIG0ubnkpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnNpbS50b29sID09PSAncHJvYmUnKSB7XG4gICAgICAgIGNvbnN0IG0gPSB0aGlzLnNjcmVlblRvTWFwKHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgICAgdGhpcy5zaW0udXNlQ29wcGVyUHJvYmUobS5ueCwgbS5ueSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgICAgdGhpcy5wb2ludGVyU2NyZWVuID0geyB4OiBwb2ludGVyLngsIHk6IHBvaW50ZXIueSB9O1xuICAgICAgY29uc3Qgbm9kZSA9IHRoaXMuZmluZE5vZGVBdFNjcmVlbihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICB0aGlzLmhvdmVyZWROb2RlSWQgPSBub2RlID8gbm9kZS5pZCA6IG51bGw7XG4gICAgICB0aGlzLmhvdmVyZWRMaW5rSWQgPSBub2RlID8gbnVsbCA6IHRoaXMuZmluZExpbmtBdFNjcmVlbihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5zaW0gfHwgdGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5kcmFnZ2luZ0Zyb21JZCA9IG51bGw7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmRyYWdnaW5nRnJvbUlkKSB7XG4gICAgICAgIGNvbnN0IGZyb21JZCA9IHRoaXMuZHJhZ2dpbmdGcm9tSWQ7XG4gICAgICAgIHRoaXMuZHJhZ2dpbmdGcm9tSWQgPSBudWxsO1xuICAgICAgICBjb25zdCB0YXJnZXROb2RlID0gdGhpcy5maW5kTm9kZUF0U2NyZWVuKHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgICAgaWYgKHRhcmdldE5vZGUgJiYgdGFyZ2V0Tm9kZS5pZCAhPT0gZnJvbUlkKSB7XG4gICAgICAgICAgdGhpcy5zaW0uY29ubmVjdE5vZGVzKGZyb21JZCwgdGFyZ2V0Tm9kZS5pZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gU2ltcGxlIHRhcCBvbiB0aGUgc2FtZSBub2RlIC0+IHJlcGFpciBpZiBvdmVybG9hZGVkIG9yIGluc3BlY3RcbiAgICAgICAgICB0aGlzLnNpbS5oYW5kbGVOb2RlQ2xpY2soZnJvbUlkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMuaHVkLnVwZGF0ZShzbmFwLCBkdCk7XG4gICAgdGhpcy5zb3VuZEVuZ2luZS51cGRhdGVDb25nZXN0aW9uRHJvbmUoc25hcC5jb25nZXN0aW9uLCBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICFzbmFwLnBhdXNlZCk7XG5cbiAgICB0aGlzLnN5bmNOb2RlVmlzdWFscygpO1xuICAgIHRoaXMucmVuZGVyTGlua3MoKTtcbiAgICB0aGlzLnJlbmRlclBhY2tldHMoKTtcbiAgICB0aGlzLnJlbmRlckVmZmVjdHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY05vZGVWaXN1YWxzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQodGhpcy5zaW0ubm9kZXMubWFwKChuKSA9PiBuLmlkKSk7XG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5ub2RlVmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgdmlzLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHZpcy5sYWJlbC5kZXN0cm95KCk7XG4gICAgICAgIHZpcy5wcm90b1RhZy5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMubm9kZVZpc3VhbHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBiYXNlU2NhbGUgPSBNYXRoLm1heCgwLjE0LCBNYXRoLm1pbigwLjI0LCB0aGlzLm1hcFJlY3QudyAvIDYyMDApKTtcblxuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLnNpbS5ub2Rlcykge1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5tYXBUb1NjcmVlbihub2RlLm54LCBub2RlLm55KTtcbiAgICAgIGNvbnN0IHRleEtleSA9IG5vZGUua2luZCA9PT0gJ2h1YicgPyAnbm9kZV9odWInIDogbm9kZS5raW5kID09PSAncGMnID8gJ25vZGVfcGMnIDogJ25vZGVfaW1wJztcbiAgICAgIGxldCB2aXMgPSB0aGlzLm5vZGVWaXN1YWxzLmdldChub2RlLmlkKTtcblxuICAgICAgaWYgKCF2aXMpIHtcbiAgICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UocG9zLngsIHBvcy55LCB0ZXhLZXkpLnNldERlcHRoKDgpO1xuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQocG9zLngsIHBvcy55ICsgMjQsIG5vZGUubGFiZWwsIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnI2U2ZjRmYScsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDYsIDExLCAxOCwgMC43OCknLFxuICAgICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgICAgICAuc2V0RGVwdGgoMTApO1xuXG4gICAgICAgIGNvbnN0IHByb3RvVGFnID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dChwb3MueCwgcG9zLnkgLSAyNSwgbm9kZS5wcm90b2NvbCwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1wiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICc5cHgnLFxuICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICBjb2xvcjogJyMyMmU2ZmYnLFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgICAgLnNldERlcHRoKDEwKTtcblxuICAgICAgICB2aXMgPSB7IHNwcml0ZSwgbGFiZWwsIHByb3RvVGFnLCBsYXN0S2luZDogdGV4S2V5IH07XG4gICAgICAgIHRoaXMubm9kZVZpc3VhbHMuc2V0KG5vZGUuaWQsIHZpcyk7XG4gICAgICB9XG5cbiAgICAgIGlmICh2aXMubGFzdEtpbmQgIT09IHRleEtleSkge1xuICAgICAgICB2aXMuc3ByaXRlLnNldFRleHR1cmUodGV4S2V5KTtcbiAgICAgICAgdmlzLmxhc3RLaW5kID0gdGV4S2V5O1xuICAgICAgfVxuXG4gICAgICBjb25zdCBob3ZlckJvb3N0ID0gdGhpcy5ob3ZlcmVkTm9kZUlkID09PSBub2RlLmlkIHx8IHRoaXMuZHJhZ2dpbmdGcm9tSWQgPT09IG5vZGUuaWQgPyAxLjE2IDogMS4wO1xuICAgICAgY29uc3QgcG9wID0gMC4zNSArIDAuNjUgKiBub2RlLnNwYXduQW5pbTtcbiAgICAgIGNvbnN0IGtpbmRTY2FsZSA9IG5vZGUua2luZCA9PT0gJ2h1YicgPyAxLjE1IDogbm9kZS5raW5kID09PSAncGMnID8gMC44OCA6IDEuMDtcbiAgICAgIHZpcy5zcHJpdGUuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcbiAgICAgIHZpcy5zcHJpdGUuc2V0U2NhbGUoYmFzZVNjYWxlICoga2luZFNjYWxlICogaG92ZXJCb29zdCAqIHBvcCk7XG5cbiAgICAgIGlmIChub2RlLm92ZXJsb2FkZWQpIHtcbiAgICAgICAgY29uc3QgZmxhc2ggPSBNYXRoLnNpbihub2RlLnB1bHNlUGhhc2UpID4gMDtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRUaW50KGZsYXNoID8gMHhmZjU2MzAgOiAweGZmYjAyMCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBsYWJlbE9mZnNldCA9IE1hdGgubWF4KDIwLCAxMjggKiBiYXNlU2NhbGUgKiBraW5kU2NhbGUgKyA2KTtcbiAgICAgIHZpcy5sYWJlbC5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkgKyBsYWJlbE9mZnNldCk7XG4gICAgICB2aXMucHJvdG9UYWcuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55IC0gbGFiZWxPZmZzZXQgKyAyKTtcbiAgICAgIHZpcy5wcm90b1RhZy5zZXRUZXh0KG5vZGUucHJvdG9jb2wpO1xuXG4gICAgICBjb25zdCBwcm90b0hleCA9IFBST1RPQ09MX0NPTE9SU1tub2RlLnByb3RvY29sXSA/PyAweDIyZTZmZjtcbiAgICAgIHZpcy5wcm90b1RhZy5zZXRDb2xvcihgIyR7cHJvdG9IZXgudG9TdHJpbmcoMTYpLnBhZFN0YXJ0KDYsICcwJyl9YCk7XG4gICAgICB2aXMucHJvdG9UYWcuc2V0VmlzaWJsZSghdGhpcy5zaW0udGNwSXBBZG9wdGVkIHx8IG5vZGUua2luZCA9PT0gJ2h1YicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTGlua3MoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMubGlua0dmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IGxpbmsgb2YgdGhpcy5zaW0ubGlua3MpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5maW5kTm9kZShsaW5rLmZyb21JZCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0uZmluZE5vZGUobGluay50b0lkKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHBhID0gdGhpcy5tYXBUb1NjcmVlbihhLm54LCBhLm55KTtcbiAgICAgIGNvbnN0IHBiID0gdGhpcy5tYXBUb1NjcmVlbihiLm54LCBiLm55KTtcbiAgICAgIGNvbnN0IGlzSG92ZXJlZCA9IHRoaXMuaG92ZXJlZExpbmtJZCA9PT0gbGluay5pZDtcbiAgICAgIGNvbnN0IGlzSW5zcGVjdGVkID1cbiAgICAgICAgdGhpcy5zaW0uaW5zcGVjdFNlbGVjdGlvbi50eXBlID09PSAnbGluaycgJiYgdGhpcy5zaW0uaW5zcGVjdFNlbGVjdGlvbi5pZCA9PT0gbGluay5pZDtcblxuICAgICAgaWYgKGxpbmsuY3V0IHx8IGxpbmsucmV2ZWFsZWRCcmVhaykge1xuICAgICAgICAvLyBTZXZlcmVkIHRydW5rOiBkcmF3IHR3byBicm9rZW4gaGFsdmVzICsgcHVsc2luZyBkYW5nZXIgZ2FwXG4gICAgICAgIGNvbnN0IG14ID0gKHBhLnggKyBwYi54KSAqIDAuNTtcbiAgICAgICAgY29uc3QgbXkgPSAocGEueSArIHBiLnkpICogMC41O1xuICAgICAgICBjb25zdCBkeCA9IHBiLnggLSBwYS54O1xuICAgICAgICBjb25zdCBkeSA9IHBiLnkgLSBwYS55O1xuICAgICAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmh5cG90KGR4LCBkeSkpO1xuICAgICAgICBjb25zdCBnYXAgPSBNYXRoLm1pbigxOCwgbGVuICogMC4yMik7XG4gICAgICAgIGNvbnN0IHV4ID0gZHggLyBsZW47XG4gICAgICAgIGNvbnN0IHV5ID0gZHkgLyBsZW47XG5cbiAgICAgICAgZy5saW5lU3R5bGUoaXNIb3ZlcmVkID8gNC41IDogMywgMHhmZjU2MzAsIDAuODUpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhwYS54LCBwYS55KTtcbiAgICAgICAgZy5saW5lVG8obXggLSB1eCAqIGdhcCwgbXkgLSB1eSAqIGdhcCk7XG4gICAgICAgIGcubW92ZVRvKG14ICsgdXggKiBnYXAsIG15ICsgdXkgKiBnYXApO1xuICAgICAgICBnLmxpbmVUbyhwYi54LCBwYi55KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgLy8gRmxhc2hpbmcgWCBtYXJrZXIgYXQgY3V0XG4gICAgICAgIGNvbnN0IHIgPSA3O1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4ZmZiMDIwLCAwLjk1KTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8obXggLSByLCBteSAtIHIpO1xuICAgICAgICBnLmxpbmVUbyhteCArIHIsIG15ICsgcik7XG4gICAgICAgIGcubW92ZVRvKG14ICsgciwgbXkgLSByKTtcbiAgICAgICAgZy5saW5lVG8obXggLSByLCBteSArIHIpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIEhlYWx0aHkgLyBjb25nZXN0ZWQgLyBib29zdGVkIHRydW5rIGNvbG9yc1xuICAgICAgbGV0IGNvbG9yID0gdGhpcy5zaW0udGNwSXBBZG9wdGVkID8gMHgzOGYyYjggOiAweDIyZTZmZjtcbiAgICAgIGlmIChsaW5rLnBhdGNoQm9vc3RUaW1lciA+IDApIGNvbG9yID0gMHhmZmUwNjY7XG4gICAgICBlbHNlIGlmIChsaW5rLmxvYWQgPiAwLjc4KSBjb2xvciA9IDB4ZmY3YjI5O1xuICAgICAgZWxzZSBpZiAobGluay5wcmlvcml0eSA9PT0gJ2hpZ2gnKSBjb2xvciA9IDB4ZmZiMDIwO1xuICAgICAgZWxzZSBpZiAobGluay5wcmlvcml0eSA9PT0gJ2F2b2lkJykgY29sb3IgPSAweDU2NmM4MDtcblxuICAgICAgLy8gT3V0ZXIgcGhvc3Bob3IgZ2xvd1xuICAgICAgY29uc3QgZ2xvd1cgPSAobGluay50aWVyID09PSAyID8gMTAgOiA2LjUpICsgKGlzSG92ZXJlZCB8fCBpc0luc3BlY3RlZCA/IDMgOiAwKTtcbiAgICAgIGcubGluZVN0eWxlKGdsb3dXLCBjb2xvciwgaXNIb3ZlcmVkIHx8IGlzSW5zcGVjdGVkID8gMC4zNCA6IDAuMTYpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHBhLngsIHBhLnkpO1xuICAgICAgZy5saW5lVG8ocGIueCwgcGIueSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gQ29yZSB0cmFjZVxuICAgICAgaWYgKGxpbmsudGllciA9PT0gMikge1xuICAgICAgICAvLyBIaWdoLUNhcGFjaXR5IFQxL0ZpYmVyIGRvdWJsZSBwYXJhbGxlbCB0cmFjZVxuICAgICAgICBjb25zdCBkeCA9IHBiLnggLSBwYS54O1xuICAgICAgICBjb25zdCBkeSA9IHBiLnkgLSBwYS55O1xuICAgICAgICBjb25zdCBsZW4gPSBNYXRoLm1heCgxLCBNYXRoLmh5cG90KGR4LCBkeSkpO1xuICAgICAgICBjb25zdCBueCA9ICgtZHkgLyBsZW4pICogMi40O1xuICAgICAgICBjb25zdCBueSA9IChkeCAvIGxlbikgKiAyLjQ7XG5cbiAgICAgICAgZy5saW5lU3R5bGUoMi4yLCBjb2xvciwgMC45Mik7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKHBhLnggKyBueCwgcGEueSArIG55KTtcbiAgICAgICAgZy5saW5lVG8ocGIueCArIG54LCBwYi55ICsgbnkpO1xuICAgICAgICBnLm1vdmVUbyhwYS54IC0gbngsIHBhLnkgLSBueSk7XG4gICAgICAgIGcubGluZVRvKHBiLnggLSBueCwgcGIueSAtIG55KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnLmxpbmVTdHlsZShpc0hvdmVyZWQgPyAzLjIgOiAyLjEsIGNvbG9yLCAwLjg4KTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8ocGEueCwgcGEueSk7XG4gICAgICAgIGcubGluZVRvKHBiLngsIHBiLnkpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cblxuICAgICAgLy8gU3VidGxlIGNvcHBlci1wcm9iZSBoaWdobGlnaHRcbiAgICAgIGlmIChsaW5rLnByb2JlSGlnaGxpZ2h0ID4gMCkge1xuICAgICAgICBnLmxpbmVTdHlsZSg0LCAweGZmYjAyMCwgTWF0aC5taW4oMC44LCBsaW5rLnByb2JlSGlnaGxpZ2h0ICogMC41KSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKHBhLngsIHBhLnkpO1xuICAgICAgICBnLmxpbmVUbyhwYi54LCBwYi55KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTm9kZSBzdGF0dXMgcmluZ3MgKG92ZXJsb2FkLCBkYXRhIHN0b3JtLCBvc2NpbGxvc2NvcGUgbG9jaylcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zaW0ubm9kZXMpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLm1hcFRvU2NyZWVuKG5vZGUubngsIG5vZGUubnkpO1xuICAgICAgY29uc3QgaXNJbnNwZWN0ZWQgPVxuICAgICAgICB0aGlzLnNpbS5pbnNwZWN0U2VsZWN0aW9uLnR5cGUgPT09ICdub2RlJyAmJiB0aGlzLnNpbS5pbnNwZWN0U2VsZWN0aW9uLmlkID09PSBub2RlLmlkO1xuXG4gICAgICBpZiAobm9kZS5vdmVybG9hZGVkKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMjIgKyBNYXRoLnNpbihub2RlLnB1bHNlUGhhc2UpICogNTtcbiAgICAgICAgZy5saW5lU3R5bGUoMywgMHhmZjU2MzAsIDAuOSk7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCBwdWxzZSk7XG4gICAgICB9IGVsc2UgaWYgKG5vZGUuc3Rvcm1UaW1lciA+IDApIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAyNCArIE1hdGguc2luKG5vZGUucHVsc2VQaGFzZSAqIDIpICogNjtcbiAgICAgICAgZy5saW5lU3R5bGUoMi4yLCAweGZmYjAyMCwgMC43OCk7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCBwdWxzZSk7XG4gICAgICB9XG5cbiAgICAgIGlmIChpc0luc3BlY3RlZCkge1xuICAgICAgICBnLmxpbmVTdHlsZSgyLCAweDIyZTZmZiwgMC45KTtcbiAgICAgICAgZy5zdHJva2VDaXJjbGUocC54LCBwLnksIDI4KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgZHJhZy10by13aXJlIHByZXZpZXcgbGluZVxuICAgIGlmICh0aGlzLmRyYWdnaW5nRnJvbUlkKSB7XG4gICAgICBjb25zdCBmcm9tTm9kZSA9IHRoaXMuc2ltLmZpbmROb2RlKHRoaXMuZHJhZ2dpbmdGcm9tSWQpO1xuICAgICAgaWYgKGZyb21Ob2RlKSB7XG4gICAgICAgIGNvbnN0IHBhID0gdGhpcy5tYXBUb1NjcmVlbihmcm9tTm9kZS5ueCwgZnJvbU5vZGUubnkpO1xuICAgICAgICBjb25zdCBzbmFwTm9kZSA9IHRoaXMuaG92ZXJlZE5vZGVJZCAmJiB0aGlzLmhvdmVyZWROb2RlSWQgIT09IHRoaXMuZHJhZ2dpbmdGcm9tSWRcbiAgICAgICAgICA/IHRoaXMuc2ltLmZpbmROb2RlKHRoaXMuaG92ZXJlZE5vZGVJZClcbiAgICAgICAgICA6IG51bGw7XG4gICAgICAgIGNvbnN0IHBiID0gc25hcE5vZGUgPyB0aGlzLm1hcFRvU2NyZWVuKHNuYXBOb2RlLm54LCBzbmFwTm9kZS5ueSkgOiB0aGlzLnBvaW50ZXJTY3JlZW47XG5cbiAgICAgICAgZy5saW5lU3R5bGUoNiwgMHgyMmU2ZmYsIDAuMjIpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhwYS54LCBwYS55KTtcbiAgICAgICAgZy5saW5lVG8ocGIueCwgcGIueSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIGcubGluZVN0eWxlKDIuNSwgc25hcE5vZGUgPyAweGZmYjAyMCA6IDB4MjJlNmZmLCAwLjk1KTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8ocGEueCwgcGEueSk7XG4gICAgICAgIGcubGluZVRvKHBiLngsIHBiLnkpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICBnLmZpbGxTdHlsZShzbmFwTm9kZSA/IDB4ZmZiMDIwIDogMHgyMmU2ZmYsIDEpO1xuICAgICAgICBnLmZpbGxDaXJjbGUocGIueCwgcGIueSwgNSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQYWNrZXRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnBhY2tldEdmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IHBrdCBvZiB0aGlzLnNpbS5wYWNrZXRzKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5zaW0uZmluZE5vZGUocGt0LmN1cnJlbnROb2RlSWQpO1xuICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLmZpbmROb2RlKHBrdC5uZXh0Tm9kZUlkKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHBhID0gdGhpcy5tYXBUb1NjcmVlbihhLm54LCBhLm55KTtcbiAgICAgIGNvbnN0IHBiID0gdGhpcy5tYXBUb1NjcmVlbihiLm54LCBiLm55KTtcbiAgICAgIGNvbnN0IHQgPSBwa3QucHJvZ3Jlc3M7XG4gICAgICBjb25zdCB4ID0gcGEueCArIChwYi54IC0gcGEueCkgKiB0O1xuICAgICAgY29uc3QgeSA9IHBhLnkgKyAocGIueSAtIHBhLnkpICogdDtcblxuICAgICAgY29uc3QgYmFzZUNvbG9yID0gUFJPVE9DT0xfQ09MT1JTW3BrdC5wcm90b2NvbF0gPz8gMHgyMmU2ZmY7XG4gICAgICAvLyBCbGVuZCB0b3dhcmQgZGVzYXR1cmF0ZWQgZ3JheSBhcyBwYWNrZXQgc3RhbGxzXG4gICAgICBjb25zdCBjb2xvciA9IHBrdC5ncmF5RmFkZSA+IDAuMDUgPyBibGVuZENvbG9yKGJhc2VDb2xvciwgMHg2ZjdjODcsIHBrdC5ncmF5RmFkZSkgOiBiYXNlQ29sb3I7XG4gICAgICBjb25zdCBhbHBoYSA9IHBrdC5zdGFsbGVkID8gMC40NSArIDAuMyAqIE1hdGguc2luKHBrdC5zdGFsbFRpbWUgKiAzLjUpIDogMC45NjtcblxuICAgICAgLy8gVHJhaWxpbmcgY29tZXQgd2FrZVxuICAgICAgY29uc3QgdGFpbFQgPSBNYXRoLm1heCgwLCB0IC0gKHBrdC5zdGFsbGVkID8gMC4wMiA6IDAuMDkpKTtcbiAgICAgIGNvbnN0IHR4ID0gcGEueCArIChwYi54IC0gcGEueCkgKiB0YWlsVDtcbiAgICAgIGNvbnN0IHR5ID0gcGEueSArIChwYi55IC0gcGEueSkgKiB0YWlsVDtcblxuICAgICAgZy5saW5lU3R5bGUoMy4yLCBjb2xvciwgYWxwaGEgKiAwLjQyKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyh0eCwgdHkpO1xuICAgICAgZy5saW5lVG8oeCwgeSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gT3V0ZXIgZ2xvdyBoYWxvXG4gICAgICBnLmZpbGxTdHlsZShjb2xvciwgYWxwaGEgKiAwLjMyKTtcbiAgICAgIGcuZmlsbENpcmNsZSh4LCB5LCBwa3Quc3RhbGxlZCA/IDYuNSA6IDguMCk7XG5cbiAgICAgIC8vIENyaXNwIHBhY2tldCBjb3JlXG4gICAgICBnLmZpbGxTdHlsZShwa3QuZ3JheUZhZGUgPiAwLjYgPyAweDlhYTZiMiA6IDB4ZmZmZmZmLCBhbHBoYSk7XG4gICAgICBnLmZpbGxDaXJjbGUoeCwgeSwgMy4yKTtcbiAgICAgIGcuZmlsbFN0eWxlKGNvbG9yLCBhbHBoYSk7XG4gICAgICBnLmZpbGxDaXJjbGUoeCwgeSwgMi4yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVmZmVjdHMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZnhHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc2ltLnNwYXJrcykge1xuICAgICAgY29uc3QgcCA9IHRoaXMubWFwVG9TY3JlZW4ocy54LCBzLnkpO1xuICAgICAgY29uc3QgcHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCBzLmFnZSAvIHMubWF4QWdlKTtcbiAgICAgIGNvbnN0IGludiA9IDEgLSBwcm9ncmVzcztcblxuICAgICAgaWYgKHMua2luZCA9PT0gJ2N1dCcgfHwgcy5raW5kID09PSAnb3ZlcmxvYWQnKSB7XG4gICAgICAgIC8vIFNoYXJwIG9yYW5nZSB0ZXJtaW5hbCBzcGFyayBmbGFzaCArIHJhZGlhdGluZyBhcmNzXG4gICAgICAgIGNvbnN0IHIgPSAxMCArIHByb2dyZXNzICogNDY7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4ZmY4YzFhLCBpbnYgKiAwLjQ4KTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKHAueCwgcC55LCAxOCAqIGludik7XG4gICAgICAgIGcubGluZVN0eWxlKDIuNSwgMHhmZmIwMjAsIGludiAqIDAuOTUpO1xuICAgICAgICBmb3IgKGxldCBrID0gMDsgayA8IDg7IGsrKykge1xuICAgICAgICAgIGNvbnN0IGFuZyA9IChrIC8gOCkgKiBNYXRoLlBJICogMiArIHByb2dyZXNzICogMC42O1xuICAgICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgZy5tb3ZlVG8ocC54ICsgTWF0aC5jb3MoYW5nKSAqIChyICogMC4zNSksIHAueSArIE1hdGguc2luKGFuZykgKiAociAqIDAuMzUpKTtcbiAgICAgICAgICBnLmxpbmVUbyhwLnggKyBNYXRoLmNvcyhhbmcpICogciwgcC55ICsgTWF0aC5zaW4oYW5nKSAqIHIpO1xuICAgICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHMua2luZCA9PT0gJ3Byb2JlJykge1xuICAgICAgICAvLyBDb3BwZXIgY29udGludWl0eSBzb25hciByaW5nXG4gICAgICAgIGNvbnN0IHIgPSAxMiArIHByb2dyZXNzICogKHRoaXMubWFwUmVjdC53ICogMC4xNCk7XG4gICAgICAgIGcubGluZVN0eWxlKDIuNiwgMHhmZmIwMjAsIGludiAqIDAuOSk7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCByKTtcbiAgICAgICAgZy5saW5lU3R5bGUoMS40LCAweDIyZTZmZiwgaW52ICogMC42NSk7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCByICogMC42NSk7XG4gICAgICB9IGVsc2UgaWYgKHMua2luZCA9PT0gJ3BhdGNoJykge1xuICAgICAgICAvLyBQdW5jaCBjYXJkIHF1aWNrLXBhdGNoIHJhZGlhbCBtYXRyaXggc3dlZXBcbiAgICAgICAgY29uc3QgciA9IDE4ICsgcHJvZ3Jlc3MgKiAodGhpcy5tYXBSZWN0LncgKiAwLjI2KTtcbiAgICAgICAgZy5saW5lU3R5bGUoMy41LCAweGZmYjAyMCwgaW52ICogMC45KTtcbiAgICAgICAgZy5zdHJva2VDaXJjbGUocC54LCBwLnksIHIpO1xuICAgICAgICBnLmZpbGxTdHlsZSgweDIyZTZmZiwgaW52ICogMC4xNCk7XG4gICAgICAgIGcuZmlsbENpcmNsZShwLngsIHAueSwgcik7XG4gICAgICB9IGVsc2UgaWYgKHMua2luZCA9PT0gJ3RjcGlwJykge1xuICAgICAgICAvLyBDb250aW5lbnRhbCBUQ1AvSVAgdW5pZmljYXRpb24gc2hvY2t3YXZlXG4gICAgICAgIGNvbnN0IHIgPSAzMCArIHByb2dyZXNzICogKHRoaXMubWFwUmVjdC53ICogMC42NSk7XG4gICAgICAgIGcubGluZVN0eWxlKDUsIDB4MzhmMmI4LCBpbnYgKiAwLjk1KTtcbiAgICAgICAgZy5zdHJva2VDaXJjbGUocC54LCBwLnksIHIpO1xuICAgICAgICBnLmxpbmVTdHlsZSgzLCAweGZmYjAyMCwgaW52ICogMC43NSk7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCByICogMC43OCk7XG4gICAgICB9IGVsc2UgaWYgKHMua2luZCA9PT0gJ3JlcGFpcicpIHtcbiAgICAgICAgY29uc3QgciA9IDggKyBwcm9ncmVzcyAqIDM0O1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjQsIDB4MzhlODk2LCBpbnYgKiAwLjkpO1xuICAgICAgICBnLnN0cm9rZUNpcmNsZShwLngsIHAueSwgcik7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIGJsZW5kQ29sb3IoYzE6IG51bWJlciwgYzI6IG51bWJlciwgdDogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgcjEgPSAoYzEgPj4gMTYpICYgMHhmZjtcbiAgY29uc3QgZzEgPSAoYzEgPj4gOCkgJiAweGZmO1xuICBjb25zdCBiMSA9IGMxICYgMHhmZjtcbiAgY29uc3QgcjIgPSAoYzIgPj4gMTYpICYgMHhmZjtcbiAgY29uc3QgZzIgPSAoYzIgPj4gOCkgJiAweGZmO1xuICBjb25zdCBiMiA9IGMyICYgMHhmZjtcbiAgY29uc3QgciA9IE1hdGgucm91bmQocjEgKyAocjIgLSByMSkgKiB0KTtcbiAgY29uc3QgZyA9IE1hdGgucm91bmQoZzEgKyAoZzIgLSBnMSkgKiB0KTtcbiAgY29uc3QgYiA9IE1hdGgucm91bmQoYjEgKyAoYjIgLSBiMSkgKiB0KTtcbiAgcmV0dXJuIChyIDw8IDE2KSB8IChnIDw8IDgpIHwgYjtcbn1cbiJdLAogICJtYXBwaW5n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LEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQ0EsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLEtBQUs7QUFBQSxNQUNyQztBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksU0FBUztBQUNiLFlBQUksT0FBTyxJQUFJLFlBQVksR0FBRyxLQUFLO0FBQUEsTUFDckM7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFNBQVM7QUFDYixZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsS0FBSztBQUFBLE1BQ3JDO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVO0FBQ2QsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLEtBQUs7QUFBQSxNQUNyQztBQUFBLE1BQ0EsVUFBVTtBQUNSLFlBQUksTUFBTSxTQUFTO0FBQ25CLFlBQUksT0FBTyxJQUFJLFlBQVksR0FBRyxLQUFLO0FBQUEsTUFDckM7QUFBQSxNQUNBLFdBQVcsTUFBZ0I7QUFDekIsWUFBSSxRQUFRLElBQUk7QUFDaEIsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLEtBQUs7QUFBQSxNQUNyQztBQUFBLE1BQ0EsYUFBYTtBQUNYLGNBQU0sS0FBSyxJQUFJLFdBQVc7QUFDMUIsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLEtBQUs7QUFDbkMsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLGlCQUFpQixJQUFhLElBQWE7QUFDekMsY0FBTSxLQUFLLElBQUksaUJBQWlCLElBQUksRUFBRTtBQUN0QyxZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsS0FBSztBQUNuQyxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsYUFBYSxRQUFnQixNQUFjO0FBQ3pDLGNBQU0sS0FBSyxJQUFJLGFBQWEsUUFBUSxJQUFJO0FBQ3hDLFlBQUksT0FBTyxJQUFJLFlBQVksR0FBRyxLQUFLO0FBQ25DLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxhQUFhLE1BQXVCLElBQVk7QUFDOUMsY0FBTSxLQUFLLFNBQVMsU0FBUyxJQUFJLFdBQVcsRUFBRSxJQUFJLElBQUksV0FBVyxFQUFFO0FBQ25FLFlBQUksT0FBTyxJQUFJLFlBQVksR0FBRyxLQUFLO0FBQ25DLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJhIiwgImIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
