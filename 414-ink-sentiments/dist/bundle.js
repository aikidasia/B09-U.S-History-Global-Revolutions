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

  // ../tmp/pf-build-phaser-shim-KtqUgl/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-KtqUgl/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/campaignData.ts
  var MOVEMENTS = {
    abolition: {
      id: "abolition",
      name: "Abolition Movement",
      shortName: "Abolition",
      newspaper: "The North Star",
      billTitle: "Personal Liberty & Abolition Act",
      colorHex: "#8e2d2d",
      colorInt: 9317677,
      speakerName: "Thomas Hale",
      speakerTitle: "Rochester Printmaster & Orator",
      speakerBonusDesc: "+1 Printing Press each week"
    },
    suffrage: {
      id: "suffrage",
      name: "Women's Rights",
      shortName: "Suffrage",
      newspaper: "1848 Declaration of Sentiments",
      billTitle: "Married Women's Property & Suffrage Charter",
      colorHex: "#373c78",
      colorInt: 3619960,
      speakerName: "Eleanor Vance",
      speakerTitle: "Seneca Falls Convention Chair",
      speakerBonusDesc: "+1 Lecture Hall each week"
    },
    schooling: {
      id: "schooling",
      name: "Public Schooling",
      shortName: "Schools",
      newspaper: "Common School Advocate",
      billTitle: "Free Common Schools Act",
      colorHex: "#2d5e43",
      colorInt: 2973251,
      speakerName: "Clara Whitfield",
      speakerTitle: "Upstate Education Organizer",
      speakerBonusDesc: "+1 Petition Drive each week"
    }
  };
  var MOVEMENT_ORDER = ["abolition", "suffrage", "schooling"];
  function createInitialTowns() {
    return {
      rochester: {
        id: "rochester",
        name: "Rochester",
        subtitle: "Home of The North Star Press",
        specialty: "abolition",
        specialtyLabel: "+25% Abolition",
        xNorm: 0.322,
        yNorm: 0.388,
        opposition: 22,
        safehouseActive: false,
        editorialPublished: false,
        rivalPamphletActive: false,
        assignments: [],
        lastWeekGain: 0,
        localAllianceActive: false
      },
      seneca_falls: {
        id: "seneca_falls",
        name: "Seneca Falls",
        subtitle: "Cradle of the 1848 Declaration of Sentiments",
        specialty: "suffrage",
        specialtyLabel: "+25% Suffrage",
        xNorm: 0.418,
        yNorm: 0.465,
        opposition: 25,
        safehouseActive: false,
        editorialPublished: false,
        rivalPamphletActive: false,
        assignments: [],
        lastWeekGain: 0,
        localAllianceActive: false
      },
      syracuse: {
        id: "syracuse",
        name: "Syracuse",
        subtitle: "Erie Canal Coalition Crossroads",
        specialty: "schooling",
        specialtyLabel: "+25% Schools",
        xNorm: 0.515,
        yNorm: 0.345,
        opposition: 20,
        safehouseActive: false,
        editorialPublished: false,
        rivalPamphletActive: false,
        assignments: [],
        lastWeekGain: 0,
        localAllianceActive: false
      },
      albany: {
        id: "albany",
        name: "Albany",
        subtitle: "Seat of the New York State Legislature",
        specialty: "suffrage",
        specialtyLabel: "Capitol Leverage",
        xNorm: 0.725,
        yNorm: 0.425,
        opposition: 38,
        safehouseActive: false,
        editorialPublished: false,
        rivalPamphletActive: false,
        assignments: [],
        lastWeekGain: 0,
        localAllianceActive: false
      },
      nyc: {
        id: "nyc",
        name: "New York City",
        subtitle: "Harbor Metropolis & Broadsheet Hub",
        specialty: "schooling",
        specialtyLabel: "+25% Petitions",
        xNorm: 0.728,
        yNorm: 0.785,
        opposition: 34,
        safehouseActive: false,
        editorialPublished: false,
        rivalPamphletActive: false,
        assignments: [],
        lastWeekGain: 0,
        localAllianceActive: false
      }
    };
  }
  function createInitialRoutes() {
    return [
      {
        id: "roc-sen",
        from: "rochester",
        to: "seneca_falls",
        label: "Genesee Post Road",
        weatherDelayed: false,
        weatherTurnsLeft: 0,
        codedCourier: false,
        allianceFlowActive: false
      },
      {
        id: "roc-syr",
        from: "rochester",
        to: "syracuse",
        label: "Western Erie Canal",
        weatherDelayed: false,
        weatherTurnsLeft: 0,
        codedCourier: false,
        allianceFlowActive: false
      },
      {
        id: "sen-syr",
        from: "seneca_falls",
        to: "syracuse",
        label: "Cayuga Turnpike",
        weatherDelayed: false,
        weatherTurnsLeft: 0,
        codedCourier: false,
        allianceFlowActive: false
      },
      {
        id: "syr-alb",
        from: "syracuse",
        to: "albany",
        label: "Mohawk Valley Canal",
        weatherDelayed: false,
        weatherTurnsLeft: 0,
        codedCourier: false,
        allianceFlowActive: false
      },
      {
        id: "sen-alb",
        from: "seneca_falls",
        to: "albany",
        label: "Cherry Valley Stage",
        weatherDelayed: false,
        weatherTurnsLeft: 0,
        codedCourier: false,
        allianceFlowActive: false
      },
      {
        id: "alb-nyc",
        from: "albany",
        to: "nyc",
        label: "Hudson River Packet",
        weatherDelayed: false,
        weatherTurnsLeft: 0,
        codedCourier: false,
        allianceFlowActive: false
      }
    ];
  }
  function buildSpontaneousDebate(town, week) {
    const variants = [
      {
        title: `Podium Hijacked in ${town.name}!`,
        body: `During an evening reform assembly in ${town.name}, a vocal bloc of hostile merchants seized the hall podium, shouting down speakers and warning that rapid reform will unsettle trade.`
      },
      {
        title: `Town-Hall Clash at ${town.name}`,
        body: `Rival ward bosses packed the front benches in ${town.name} to interrupt your lecture, challenging your coalition's right to petition the Albany legislature.`
      }
    ];
    const pick = variants[week % variants.length];
    return {
      id: `debate-${town.id}-${week}`,
      kind: "debate",
      kicker: "Spontaneous Town-Hall Debate",
      title: pick.title,
      body: pick.body,
      townId: town.id,
      choices: [
        {
          id: "constitutional",
          label: "Deliver a Fiery Constitutional Rebuttal",
          effectHint: "+95 signatures to specialty cause, +8 Reputation, +10 local Opposition",
          apply: (ctx) => {
            ctx.addSignatures(town.specialty, 95);
            ctx.changeReputation(8);
            ctx.changeOpposition(town.id, 10);
            return `Your impassioned rebuttal in ${town.name} won loud applause and fresh signatures!`;
          }
        },
        {
          id: "coalition",
          label: "Invite All Three Movements to Share the Podium",
          effectHint: "+45 signatures to ALL 3 causes, +9 Coalition Unity, -4 Reputation",
          apply: (ctx) => {
            ctx.addAllSignatures(45);
            ctx.changeUnity(9);
            ctx.changeReputation(-4);
            return `Delegates from all three causes stood together in ${town.name}, strengthening Coalition Unity.`;
          }
        },
        {
          id: "safehouse",
          label: "Adjourn Calmly to the Secret Safehouse",
          effectHint: "Activates Safehouse in town, -16 local Opposition, +55 specialty signatures",
          apply: (ctx) => {
            ctx.setSafehouse(town.id, true);
            ctx.changeOpposition(town.id, -16);
            ctx.addSignatures(town.specialty, 55);
            return `Organizers slipped quietly to the ${town.name} safehouse, preserving safety and momentum.`;
          }
        }
      ]
    };
  }
  function buildCoalitionSplitEvent(leading, lagging, week) {
    const leadMeta = MOVEMENTS[leading];
    const lagMeta = MOVEMENTS[lagging];
    return {
      id: `split-${week}`,
      kind: "split",
      kicker: "Coalition Tension in the Convention",
      title: "Factional Split Threatens the Alliance",
      body: `With ${leadMeta.name} surging ahead while ${lagMeta.name} waits for signatures, several editors threaten to break from the joint convention unless priorities are balanced.`,
      choices: [
        {
          id: "rebalance",
          label: `Pledge Front-Page Space to ${lagMeta.shortName}`,
          effectHint: `+110 ${lagMeta.shortName} signatures, +10 Coalition Unity, -45 ${leadMeta.shortName} signatures`,
          apply: (ctx) => {
            ctx.addSignatures(lagging, 110);
            ctx.addSignatures(leading, -45);
            ctx.changeUnity(10);
            return `A shared editorial pledge healed the rift and boosted ${lagMeta.shortName}.`;
          }
        },
        {
          id: "press_ahead",
          label: `Keep Pressing ${leadMeta.shortName} Momentum`,
          effectHint: `+75 ${leadMeta.shortName} signatures, -12 Coalition Unity, +4 Reputation`,
          apply: (ctx) => {
            ctx.addSignatures(leading, 75);
            ctx.changeUnity(-12);
            ctx.changeReputation(4);
            return `${leadMeta.shortName} surged forward, though some allies grumbled at the convention.`;
          }
        },
        {
          id: "joint_charter",
          label: "Draft a Joint Unity Resolution",
          effectHint: "+6 Coalition Unity, +5 Reputation, +35 signatures to ALL causes",
          apply: (ctx) => {
            ctx.changeUnity(6);
            ctx.changeReputation(5);
            ctx.addAllSignatures(35);
            return "Delegates ratified a Joint Unity Resolution keeping all three scrolls moving together.";
          }
        }
      ]
    };
  }
  function buildGuestSpeakerEvent(mov) {
    const meta = MOVEMENTS[mov];
    const bonusRes = mov === "abolition" ? "press" : mov === "suffrage" ? "lecture" : "petition";
    return {
      id: `speaker-${mov}`,
      kind: "speaker",
      kicker: "Prominent Guest Speaker Arrives",
      title: `${meta.speakerName} Joins the Campaign!`,
      body: `Impressed by your growing ${meta.name} petition scrolls, ${meta.speakerName} (${meta.speakerTitle}) has arrived in New York to bolster your civic network (${meta.speakerBonusDesc}).`,
      movement: mov,
      choices: [
        {
          id: "expand_network",
          label: `Expand Weekly Capacity (${meta.speakerBonusDesc})`,
          effectHint: `Permanently adds +1 weekly resource & +6 Reputation`,
          apply: (ctx) => {
            ctx.grantBonusResource(bonusRes);
            ctx.changeReputation(6);
            return `${meta.speakerName} expanded your weekly organizing network!`;
          }
        },
        {
          id: "grand_tour",
          label: "Host an Immediate Grand Lecture Tour",
          effectHint: `+140 ${meta.shortName} signatures, +8 Coalition Unity, +12 Albany Opposition`,
          apply: (ctx) => {
            ctx.addSignatures(mov, 140);
            ctx.changeUnity(8);
            ctx.changeOpposition("albany", 12);
            return `${meta.speakerName}'s grand tour electrified halls across New York!`;
          }
        }
      ]
    };
  }
  function buildFloorDebateEvent(mov, rep, unity) {
    const meta = MOVEMENTS[mov];
    const strongSupport = rep >= 45 && unity >= 45;
    return {
      id: `floor-${mov}`,
      kind: "floor_debate",
      kicker: "Albany State Legislature \xB7 Floor Debate",
      title: `Vote on the ${meta.billTitle}`,
      body: `Over 1,000 verified New York signatures for ${meta.name} have been carried onto the Assembly floor in Albany! Lawmakers await your coalition's closing argument. (Current Reputation: ${rep}, Unity: ${unity})`,
      movement: mov,
      choices: [
        {
          id: "moral_mandate",
          label: "Present the Petition Scrolls with Unified Coalition Backing",
          effectHint: strongSupport ? `PASSES ${meta.billTitle}! (+8 Reputation, +12 Backlash Opposition in Albany/NYC)` : `PASSES ${meta.billTitle}, but costs -8 Unity to whip reluctant votes`,
          apply: (ctx) => {
            ctx.passBill(mov);
            if (strongSupport) {
              ctx.changeReputation(8);
              ctx.changeOpposition("albany", 12);
              ctx.changeOpposition("nyc", 10);
              return `VICTORY IN ALBANY! The ${meta.billTitle} passed into law!`;
            } else {
              ctx.changeUnity(-8);
              ctx.changeOpposition("albany", 14);
              return `The ${meta.billTitle} squeaked through the Assembly after intense floor bargaining!`;
            }
          }
        },
        {
          id: "bipartisan_amendment",
          label: "Offer a Pragmatic Civic Compromise Clause",
          effectHint: `PASSES ${meta.billTitle}, -10 statewide Opposition, +5 Unity, -4 Reputation`,
          apply: (ctx) => {
            ctx.passBill(mov);
            ctx.changeOpposition("all", -10);
            ctx.changeUnity(5);
            ctx.changeReputation(-4);
            return `The ${meta.billTitle} passed with broad backing, calming backlash across New York!`;
          }
        }
      ]
    };
  }

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    engine;
    mapImage;
    routeGraphics;
    weatherGraphics;
    courierDotGraphics;
    townVisuals = {};
    mapBounds = { x: 0, y: 0, w: 1280, h: 720 };
    elapsed = 0;
    latestSnapshot = null;
    onStateBound;
    onWeekBound;
    onResizeBound;
    constructor() {
      super({ key: "MapScene" });
    }
    bindEngine(engine) {
      this.engine = engine;
    }
    preload() {
      this.load.image("ny_map", "assets/backgrounds/ny_map_1840s.png");
      this.load.image("town_pin", "assets/sprites/town_hall_pin.png");
      this.load.image("safehouse_lantern", "assets/sprites/safehouse_lantern.png");
    }
    create() {
      this.townVisuals = {};
      this.elapsed = 0;
      this.mapImage = this.add.image(0, 0, "ny_map").setOrigin(0.5, 0.5).setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(2);
      this.courierDotGraphics = this.add.graphics().setDepth(3);
      this.weatherGraphics = this.add.graphics().setDepth(4);
      const snap = this.engine.getSnapshot();
      this.latestSnapshot = snap;
      for (const town of Object.values(snap.towns)) {
        const container = this.add.container(0, 0).setDepth(10);
        const glowRing = this.add.circle(0, 4, 34, 14133583, 0.28);
        const oppRing = this.add.circle(0, 4, 38, 10234659, 0).setStrokeStyle(3, 10234659, 0);
        const selectRing = this.add.circle(0, 4, 42, 16644075, 0).setStrokeStyle(3, 11765303, 0);
        const pinSprite = this.add.image(0, -10, "town_pin").setDisplaySize(54, 54);
        const lanternSprite = this.add.image(24, -18, "safehouse_lantern").setDisplaySize(28, 28).setVisible(false);
        const labelBg = this.add.rectangle(0, 26, 118, 22, 2366485, 0.86).setStrokeStyle(1.5, 13606984, 0.9);
        const labelText = this.add.text(0, 26, town.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#f8f0df"
        }).setOrigin(0.5, 0.5);
        const badgeText = this.add.text(0, 44, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#f7d98b",
          backgroundColor: "rgba(36, 28, 21, 0.85)",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5, 0.5).setVisible(false);
        const pipContainer = this.add.container(0, -40);
        container.add([glowRing, oppRing, selectRing, pinSprite, lanternSprite, labelBg, labelText, badgeText, pipContainer]);
        container.setInteractive(new import_phaser.default.Geom.Circle(0, 0, 44), import_phaser.default.Geom.Circle.Contains);
        if (container.input) container.input.cursor = "pointer";
        container.on("pointerdown", () => {
          this.engine.selectTown(town.id);
        });
        this.townVisuals[town.id] = {
          id: town.id,
          container,
          glowRing,
          selectRing,
          oppRing,
          pinSprite,
          lanternSprite,
          labelBg,
          labelText,
          badgeText,
          pipContainer,
          baseY: 0
        };
      }
      this.onStateBound = (nextSnap) => {
        this.latestSnapshot = nextSnap;
        this.refreshTownVisuals();
      };
      this.onWeekBound = (popups) => {
        this.spawnResolutionPopups(popups);
      };
      this.onResizeBound = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.engine.on("stateChanged", this.onStateBound);
      this.engine.on("weekResolved", this.onWeekBound);
      this.scale.on("resize", this.onResizeBound);
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        if (this.onStateBound) this.engine.off("stateChanged", this.onStateBound);
        if (this.onWeekBound) this.engine.off("weekResolved", this.onWeekBound);
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
      });
      this.layoutScene(this.scale.width, this.scale.height);
      this.refreshTownVisuals();
    }
    layoutScene(width, height) {
      if (!this.mapImage) return;
      const texW = 2048;
      const texH = 1024;
      const scale = Math.max(width / texW, height / texH) * 1.06;
      const drawW = texW * scale;
      const drawH = texH * scale;
      const maxShift = Math.max(0, (drawW - width) * 0.5);
      const desiredShift = width >= 900 ? width * 0.055 : width * 0.025;
      const offsetX = -Math.min(maxShift, desiredShift);
      const cx = width * 0.5 + offsetX;
      const cy = height * 0.5;
      this.mapImage.setPosition(cx, cy).setDisplaySize(drawW, drawH);
      this.mapBounds = {
        x: cx - drawW * 0.5,
        y: cy - drawH * 0.5,
        w: drawW,
        h: drawH
      };
      const pinScale = import_phaser.default.Math.Clamp(Math.min(width, height) / 720, 0.72, 1.05);
      const snap = this.latestSnapshot ?? this.engine.getSnapshot();
      for (const town of Object.values(snap.towns)) {
        const vis = this.townVisuals[town.id];
        if (!vis) continue;
        const pos = this.normToWorld(town.xNorm, town.yNorm);
        vis.container.setPosition(pos.x, pos.y).setScale(pinScale);
        vis.baseY = pos.y;
      }
    }
    normToWorld(xNorm, yNorm) {
      return {
        x: this.mapBounds.x + xNorm * this.mapBounds.w,
        y: this.mapBounds.y + yNorm * this.mapBounds.h
      };
    }
    refreshTownVisuals() {
      const snap = this.latestSnapshot;
      if (!snap) return;
      for (const town of Object.values(snap.towns)) {
        const vis = this.townVisuals[town.id];
        if (!vis) continue;
        const isSelected = snap.selectedTownId === town.id && snap.screen === "playing";
        vis.selectRing.setStrokeStyle(3, 16243083, isSelected ? 1 : 0);
        const highOpp = town.opposition >= 55;
        vis.oppRing.setStrokeStyle(3, 10234659, highOpp ? 0.9 : 0);
        vis.lanternSprite.setVisible(town.safehouseActive);
        if (town.rivalPamphletActive) {
          vis.badgeText.setText("! Rival Pamphlets").setColor("#ff9d94").setVisible(true);
        } else if (town.localAllianceActive) {
          vis.badgeText.setText("\u2605 Local Alliance").setColor("#f7d98b").setVisible(true);
        } else if (highOpp && !town.safehouseActive) {
          vis.badgeText.setText(`Opposition ${town.opposition}%`).setColor("#ffb5ad").setVisible(true);
        } else {
          vis.badgeText.setVisible(false);
        }
        vis.pipContainer.removeAll(true);
        const count = town.assignments.length;
        if (count > 0) {
          const spacing = 16;
          const startX = -((count - 1) * spacing) * 0.5;
          town.assignments.forEach((asg, idx) => {
            const color = MOVEMENTS[asg.movement].colorInt;
            const pip = this.add.circle(startX + idx * spacing, 0, 6.5, color, 1).setStrokeStyle(1.8, 16446178, 1);
            vis.pipContainer.add(pip);
          });
        }
      }
    }
    spawnResolutionPopups(popups) {
      const snap = this.latestSnapshot;
      if (!snap) return;
      popups.forEach((p, idx) => {
        const town = snap.towns[p.townId];
        if (!town) return;
        const pos = this.normToWorld(town.xNorm, town.yNorm);
        const txt = this.add.text(pos.x, pos.y - 44 - idx * 6, p.text, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#fdf7eb",
          backgroundColor: p.color,
          padding: { x: 8, y: 3 }
        }).setOrigin(0.5, 0.5).setDepth(25);
        this.tweens.add({
          targets: txt,
          y: txt.y - 52,
          alpha: 0,
          duration: 1750,
          ease: "Cubic.easeOut",
          onComplete: () => txt.destroy()
        });
      });
    }
    update(_time, delta) {
      this.elapsed += delta * 1e-3;
      const snap = this.latestSnapshot;
      if (!snap) return;
      for (const town of Object.values(snap.towns)) {
        const vis = this.townVisuals[town.id];
        if (!vis) continue;
        const pulse = 0.22 + 0.14 * Math.sin(this.elapsed * 2.6 + town.xNorm * 8);
        vis.glowRing.setAlpha(town.localAllianceActive ? pulse + 0.25 : pulse);
        vis.glowRing.setFillStyle(town.localAllianceActive ? 15909198 : 14133583, 1);
        const bob = Math.sin(this.elapsed * 2.1 + town.yNorm * 10) * 2.2;
        vis.pinSprite.setY(-10 + bob);
      }
      this.routeGraphics.clear();
      this.courierDotGraphics.clear();
      this.weatherGraphics.clear();
      for (const route of snap.routes) {
        const a = this.normToWorld(snap.towns[route.from].xNorm, snap.towns[route.from].yNorm);
        const b = this.normToWorld(snap.towns[route.to].xNorm, snap.towns[route.to].yNorm);
        if (route.codedCourier) {
          this.routeGraphics.lineStyle(4.5, 14133583, 0.95);
          this.drawDashedLine(this.routeGraphics, a.x, a.y, b.x, b.y, 12, 8);
        } else if (route.allianceFlowActive) {
          this.routeGraphics.lineStyle(4, 13605690, 0.85);
          this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
        } else if (route.weatherDelayed) {
          this.routeGraphics.lineStyle(3, 5071480, 0.7);
          this.drawDashedLine(this.routeGraphics, a.x, a.y, b.x, b.y, 6, 8);
        } else {
          this.routeGraphics.lineStyle(2.5, 4864297, 0.55);
          this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
        }
        if (route.allianceFlowActive || route.codedCourier) {
          const t = (this.elapsed * 0.42 + route.id.charCodeAt(0) % 5 * 0.19) % 1;
          const cx = import_phaser.default.Math.Linear(a.x, b.x, t);
          const cy = import_phaser.default.Math.Linear(a.y, b.y, t);
          this.courierDotGraphics.fillStyle(route.codedCourier ? 16774084 : 14133583, 0.95);
          this.courierDotGraphics.fillCircle(cx, cy, 4.5);
          this.courierDotGraphics.lineStyle(1.5, 2366485, 0.9);
          this.courierDotGraphics.strokeCircle(cx, cy, 4.5);
        }
        if (route.weatherDelayed) {
          const mx = (a.x + b.x) * 0.5;
          const my = (a.y + b.y) * 0.5;
          const drift = Math.sin(this.elapsed * 2.2) * 5;
          this.weatherGraphics.fillStyle(4939118, 0.45);
          this.weatherGraphics.fillEllipse(mx + drift, my - 4, 46, 22);
          this.weatherGraphics.fillEllipse(mx + drift - 14, my + 2, 30, 16);
          this.weatherGraphics.fillEllipse(mx + drift + 14, my + 2, 30, 16);
          this.weatherGraphics.lineStyle(1.5, 14477298, 0.75);
          for (let i = -1; i <= 1; i++) {
            const rx = mx + drift + i * 10;
            const ry = my + 8 + (this.elapsed * 24 + i * 5) % 10;
            this.weatherGraphics.lineBetween(rx, ry, rx - 3, ry + 6);
          }
        }
      }
    }
    drawDashedLine(g, x1, y1, x2, y2, dashLen, gapLen) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;
      const ux = dx / dist;
      const uy = dy / dist;
      let d = 0;
      while (d < dist) {
        const end = Math.min(d + dashLen, dist);
        g.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * end, y1 + uy * end);
        d += dashLen + gapLen;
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

  // src/systems/AudioSystem.ts
  var AudioSystem = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.55,
        muteStorageKey: "ink_sentiments_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm_parlor: "assets/audio/bgm_parlor.mp3",
        press_clack: "assets/audio/press_clack.wav",
        quill_rustle: "assets/audio/quill_rustle.wav",
        gavel_strike: "assets/audio/gavel_strike.wav",
        seal_stamp: "assets/audio/seal_stamp.wav",
        crowd_cheer: "assets/audio/crowd_cheer.wav",
        crowd_murmur: "assets/audio/crowd_murmur.wav",
        bell_chime: "assets/audio/bell_chime.wav",
        storm_wind: "assets/audio/storm_wind.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm_parlor", { loop: true, volume: 0.28, fadeMs: 900 });
      }
    }
    play(sfx, volume = 0.6) {
      this.manager.unlock();
      this.manager.playSfx(sfx, { volume, jitter: 0.05 });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/systems/CampaignEngine.ts
  var BILL_TARGET = 1e3;
  var MAX_WEEKS = 12;
  var CampaignEngine = class extends eventemitter3_default {
    screen = "title";
    week = 1;
    reputation = 68;
    unity = 72;
    score = 0;
    victory = false;
    endReason = "";
    selectedTownId = "seneca_falls";
    selectedMovement = "suffrage";
    resourcesMax = { press: 2, lecture: 2, petition: 2 };
    resourcesLeft = { press: 2, lecture: 2, petition: 2 };
    codedCouriersMax = 2;
    towns = createInitialTowns();
    routes = createInitialRoutes();
    bills = this.createInitialBills();
    eventQueue = [];
    activeEvent = null;
    tickerMessage = "Select any glowing town-hall pin to allocate Presses, Lectures, and Petitions. Pair movements to form Alliances!";
    alliancesThisWeek = 0;
    nextAssignSeq = 1;
    rngSeed = 1848;
    createInitialBills() {
      return {
        abolition: { movement: "abolition", signatures: 120, target: BILL_TARGET, passed: false, debatePending: false, speakerUnlocked: false },
        suffrage: { movement: "suffrage", signatures: 120, target: BILL_TARGET, passed: false, debatePending: false, speakerUnlocked: false },
        schooling: { movement: "schooling", signatures: 120, target: BILL_TARGET, passed: false, debatePending: false, speakerUnlocked: false }
      };
    }
    rand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967295;
    }
    startNewCampaign() {
      this.screen = "playing";
      this.week = 1;
      this.reputation = 68;
      this.unity = 72;
      this.score = 0;
      this.victory = false;
      this.endReason = "";
      this.selectedTownId = "seneca_falls";
      this.selectedMovement = "suffrage";
      this.resourcesMax = { press: 2, lecture: 2, petition: 2 };
      this.resourcesLeft = { press: 2, lecture: 2, petition: 2 };
      this.codedCouriersMax = 2;
      this.towns = createInitialTowns();
      this.routes = createInitialRoutes();
      this.bills = this.createInitialBills();
      this.eventQueue = [];
      this.activeEvent = null;
      this.alliancesThisWeek = 0;
      this.rngSeed = 1848;
      this.tickerMessage = "Week 1 opens in Albany! Tap any town pin to allocate Printing Presses, Lecture Halls, and Petition Drives.";
      this.recomputeLiveAlliances();
      this.emit("sfx", "bell_chime");
      this.emitState();
    }
    getSnapshot() {
      const codedUsed = this.routes.filter((r) => r.codedCourier).length;
      const totalSignatures = this.bills.abolition.signatures + this.bills.suffrage.signatures + this.bills.schooling.signatures;
      return {
        screen: this.screen,
        week: this.week,
        maxWeeks: MAX_WEEKS,
        reputation: this.reputation,
        unity: this.unity,
        score: this.score,
        victory: this.victory,
        endReason: this.endReason,
        selectedTownId: this.selectedTownId,
        selectedMovement: this.selectedMovement,
        resourcesMax: { ...this.resourcesMax },
        resourcesLeft: { ...this.resourcesLeft },
        codedCouriersMax: this.codedCouriersMax,
        codedCouriersUsed: codedUsed,
        towns: this.towns,
        routes: this.routes,
        bills: this.bills,
        activeEvent: this.activeEvent,
        tickerMessage: this.tickerMessage,
        alliancesThisWeek: this.alliancesThisWeek,
        totalSignatures
      };
    }
    selectTown(townId) {
      if (this.screen !== "playing") return;
      this.selectedTownId = townId;
      if (townId) {
        this.emit("sfx", "quill_rustle");
      }
      this.emitState();
    }
    selectMovement(mov) {
      this.selectedMovement = mov;
      this.emit("sfx", "quill_rustle");
      this.emitState();
    }
    allocateResource(townId, resource, movement) {
      if (this.screen !== "playing" || this.activeEvent) return false;
      if (this.resourcesLeft[resource] <= 0) return false;
      const town = this.towns[townId];
      if (!town) return false;
      const mov = movement ?? this.selectedMovement;
      this.resourcesLeft[resource] -= 1;
      town.assignments.push({
        id: `asg-${this.nextAssignSeq++}`,
        resource,
        movement: mov
      });
      const sfxMap = {
        press: "press_clack",
        lecture: "gavel_strike",
        petition: "quill_rustle"
      };
      this.emit("sfx", sfxMap[resource]);
      const prevAlliances = this.alliancesThisWeek;
      this.recomputeLiveAlliances();
      if (this.alliancesThisWeek > prevAlliances) {
        this.emit("sfx", "seal_stamp");
        this.tickerMessage = `Cross-Movement Alliance formed! Coordinating multiple causes amplifies petition signatures.`;
      } else {
        this.tickerMessage = `Assigned ${resource === "press" ? "Printing Press" : resource === "lecture" ? "Lecture Hall" : "Petition Drive"} for ${MOVEMENTS[mov].shortName} in ${town.name}.`;
      }
      this.emitState();
      return true;
    }
    recallAssignment(townId, assignmentId) {
      if (this.screen !== "playing" || this.activeEvent) return false;
      const town = this.towns[townId];
      if (!town) return false;
      const idx = town.assignments.findIndex((a) => a.id === assignmentId);
      if (idx === -1) return false;
      const [removed] = town.assignments.splice(idx, 1);
      this.resourcesLeft[removed.resource] += 1;
      this.recomputeLiveAlliances();
      this.emit("sfx", "quill_rustle");
      this.emitState();
      return true;
    }
    publishFieryEditorial(townId) {
      if (this.screen !== "playing" || this.activeEvent) return false;
      const town = this.towns[townId];
      if (!town || town.editorialPublished || this.resourcesLeft.press <= 0) return false;
      this.resourcesLeft.press -= 1;
      town.editorialPublished = true;
      const clearedPamphlet = town.rivalPamphletActive;
      town.rivalPamphletActive = false;
      town.opposition = Math.max(5, town.opposition - 22);
      this.changeReputation(clearedPamphlet ? 11 : 7);
      this.emit("sfx", "press_clack");
      this.tickerMessage = clearedPamphlet ? `Fiery Editorial in ${town.name} crushed Rival Pamphlets! (+11 Reputation, -22 Opposition)` : `Fiery Editorial published in ${town.name}! Public support rallies (+7 Reputation, -22 Opposition).`;
      this.emitState();
      return true;
    }
    toggleSafehouse(townId) {
      if (this.screen !== "playing" || this.activeEvent) return;
      const town = this.towns[townId];
      if (!town) return;
      town.safehouseActive = !town.safehouseActive;
      this.emit("sfx", "seal_stamp");
      this.tickerMessage = town.safehouseActive ? `Secret Safehouse lit in ${town.name}: shields meetings from opposition disruption.` : `${town.name} meetings returned to open town halls for wider public reach.`;
      this.emitState();
    }
    toggleCodedCourier(routeId) {
      if (this.screen !== "playing" || this.activeEvent) return false;
      const route = this.routes.find((r) => r.id === routeId);
      if (!route) return false;
      if (route.codedCourier) {
        route.codedCourier = false;
      } else {
        const used = this.routes.filter((r) => r.codedCourier).length;
        if (used >= this.codedCouriersMax) {
          this.tickerMessage = `All ${this.codedCouriersMax} Coded Courier lines are already active. Deactivate one to reassign.`;
          this.emitState();
          return false;
        }
        route.codedCourier = true;
      }
      this.recomputeLiveAlliances();
      this.emit("sfx", "seal_stamp");
      this.tickerMessage = route.codedCourier ? `Coded Courier Route active on ${route.label}: bypasses weather delays & boosts coalition flow!` : `Coded Courier Route recalled from ${route.label}.`;
      this.emitState();
      return true;
    }
    recomputeLiveAlliances() {
      let allianceCount = 0;
      for (const town of Object.values(this.towns)) {
        const uniqueMovs = new Set(town.assignments.map((a) => a.movement));
        town.localAllianceActive = uniqueMovs.size >= 2;
        if (town.localAllianceActive) allianceCount += 1;
      }
      for (const route of this.routes) {
        const fromMovs = new Set(this.towns[route.from].assignments.map((a) => a.movement));
        const toMovs = new Set(this.towns[route.to].assignments.map((a) => a.movement));
        let hasCross = false;
        for (const m1 of fromMovs) {
          for (const m2 of toMovs) {
            if (m1 !== m2) hasCross = true;
          }
        }
        route.allianceFlowActive = hasCross;
        if (hasCross) allianceCount += 1;
      }
      this.alliancesThisWeek = allianceCount;
    }
    advanceWeek() {
      if (this.screen !== "playing" || this.activeEvent) return;
      this.recomputeLiveAlliances();
      const popups = [];
      let totalWeekSigs = 0;
      let disruptionHappened = false;
      for (const town of Object.values(this.towns)) {
        let townGain = 0;
        const connectedRoutes = this.routes.filter((r) => r.from === town.id || r.to === town.id);
        const activeCrossRoutes = connectedRoutes.filter((r) => r.allianceFlowActive);
        if (town.rivalPamphletActive) {
          this.changeReputation(-6);
          popups.push({ townId: town.id, text: "Rival Pamphlets -6 Rep", color: "#9c2b23" });
        }
        if (town.assignments.length > 0) {
          let corridorBonus = 0;
          for (const r of activeCrossRoutes) {
            if (r.weatherDelayed && !r.codedCourier) {
              corridorBonus += 0.08;
            } else if (r.codedCourier) {
              corridorBonus += 0.28;
            } else {
              corridorBonus += 0.2;
            }
          }
          const localBonus = town.localAllianceActive ? 0.35 : 0;
          const repFactor = 0.8 + this.reputation / 100 * 0.4;
          const unityFactor = 0.82 + this.unity / 100 * 0.36;
          let oppFactor = 1;
          if (town.opposition >= 55 && !town.safehouseActive) {
            oppFactor = 0.58;
            disruptionHappened = true;
          } else if (town.safehouseActive) {
            const hasCoded = connectedRoutes.some((r) => r.codedCourier);
            oppFactor = hasCoded ? 1.05 : 0.88;
          }
          for (const asg of town.assignments) {
            let base = asg.resource === "press" ? 88 : asg.resource === "lecture" ? 82 : 76;
            if (asg.movement === town.specialty) base *= 1.25;
            if (town.id === "nyc" && asg.resource === "petition") base *= 1.2;
            if (town.id === "albany" && asg.resource === "lecture") base *= 1.18;
            const gain = Math.round(base * (1 + localBonus + corridorBonus) * repFactor * unityFactor * oppFactor);
            this.addSignatures(asg.movement, gain);
            townGain += gain;
            totalWeekSigs += gain;
            if (asg.resource === "press") {
              this.changeReputation(2);
              town.opposition = Math.min(95, town.opposition + 5);
            } else if (asg.resource === "lecture") {
              town.opposition = Math.max(5, town.opposition - 4);
              this.changeUnity(1);
            } else if (asg.resource === "petition") {
              town.opposition = Math.min(95, town.opposition + 3);
            }
          }
          if (town.localAllianceActive) {
            this.changeUnity(4);
          }
          town.lastWeekGain = townGain;
          const suffix = town.localAllianceActive ? " (Alliance!)" : disruptionHappened && town.opposition >= 55 && !town.safehouseActive ? " (Disrupted!)" : "";
          popups.push({
            townId: town.id,
            text: `+${townGain} sigs${suffix}`,
            color: town.localAllianceActive ? "#b38637" : "#2d5e43"
          });
        } else {
          town.lastWeekGain = 0;
          town.opposition = Math.max(10, town.opposition - 3);
        }
        town.assignments = [];
        town.editorialPublished = false;
        town.localAllianceActive = false;
      }
      const corridorAlliances = this.routes.filter((r) => r.allianceFlowActive).length;
      if (corridorAlliances > 0) {
        this.changeUnity(Math.min(6, corridorAlliances * 2));
      }
      for (const r of this.routes) {
        r.allianceFlowActive = false;
        if (r.weatherDelayed) {
          r.weatherTurnsLeft -= 1;
          if (r.weatherTurnsLeft <= 0) {
            r.weatherDelayed = false;
          }
        }
      }
      if ([2, 4, 7, 10].includes(this.week + 1)) {
        const clearRoutes = this.routes.filter((r) => !r.weatherDelayed);
        if (clearRoutes.length > 0) {
          const picked = clearRoutes[Math.floor(this.rand() * clearRoutes.length)];
          picked.weatherDelayed = true;
          picked.weatherTurnsLeft = 2;
          this.emit("sfx", "storm_wind");
        }
      }
      if (this.week >= 2 && this.week % 2 === 0) {
        const candidates = Object.values(this.towns).filter((t) => !t.rivalPamphletActive);
        if (candidates.length > 0) {
          candidates.sort((a, b) => b.opposition - a.opposition);
          const target = candidates[0];
          target.rivalPamphletActive = true;
          target.opposition = Math.min(95, target.opposition + 8);
        }
      }
      this.resourcesLeft = { ...this.resourcesMax };
      this.score += totalWeekSigs + corridorAlliances * 40;
      this.week += 1;
      for (const mov of MOVEMENT_ORDER) {
        const bill = this.bills[mov];
        if (!bill.speakerUnlocked && bill.signatures >= 400 && !bill.passed) {
          bill.speakerUnlocked = true;
          this.eventQueue.push(buildGuestSpeakerEvent(mov));
        }
        if (!bill.passed && !bill.debatePending && bill.signatures >= bill.target) {
          bill.debatePending = true;
          this.eventQueue.push(buildFloorDebateEvent(mov, this.reputation, this.unity));
        }
      }
      if (this.eventQueue.length === 0 && this.week <= MAX_WEEKS) {
        const sigs = MOVEMENT_ORDER.map((m) => ({ m, s: this.bills[m].signatures, p: this.bills[m].passed }));
        const unpassed = sigs.filter((x) => !x.p).sort((a, b) => b.s - a.s);
        if (unpassed.length >= 2 && unpassed[0].s - unpassed[unpassed.length - 1].s >= 260 && this.week >= 4) {
          this.eventQueue.push(buildCoalitionSplitEvent(unpassed[0].m, unpassed[unpassed.length - 1].m, this.week));
        } else if (this.week % 2 === 1 || disruptionHappened) {
          const townList = Object.values(this.towns);
          townList.sort((a, b) => b.opposition - a.opposition);
          const debateTown = townList[this.week % 2 === 0 ? 0 : Math.min(1, townList.length - 1)];
          this.eventQueue.push(buildSpontaneousDebate(debateTown, this.week));
        }
      }
      this.tickerMessage = totalWeekSigs > 0 ? `Week ${this.week - 1} Edition printed! Gathered +${totalWeekSigs} signatures across New York.` : `Week ${this.week} begins. Assign Presses, Lectures, and Petitions to build reform momentum!`;
      this.emit("sfx", totalWeekSigs > 0 ? "bell_chime" : "crowd_murmur");
      this.emit("weekResolved", popups);
      this.popNextEventOrCheckEnd();
      this.emitState();
    }
    resolveEventChoice(choiceIndex) {
      if (!this.activeEvent) return;
      const choice = this.activeEvent.choices[choiceIndex];
      if (!choice) return;
      const ctx = {
        addSignatures: (mov, amount) => this.addSignatures(mov, amount),
        addAllSignatures: (amount) => {
          for (const m of MOVEMENT_ORDER) this.addSignatures(m, amount);
        },
        changeReputation: (delta) => this.changeReputation(delta),
        changeUnity: (delta) => this.changeUnity(delta),
        changeOpposition: (townId, delta) => {
          if (townId === "all") {
            for (const t of Object.values(this.towns)) {
              t.opposition = Math.max(5, Math.min(95, t.opposition + delta));
            }
          } else {
            const t = this.towns[townId];
            if (t) t.opposition = Math.max(5, Math.min(95, t.opposition + delta));
          }
        },
        setSafehouse: (townId, active) => {
          if (this.towns[townId]) this.towns[townId].safehouseActive = active;
        },
        passBill: (mov) => {
          this.bills[mov].passed = true;
          this.bills[mov].debatePending = false;
          this.bills[mov].signatures = this.bills[mov].target;
          this.score += 1e3;
        },
        grantBonusResource: (res) => {
          this.resourcesMax[res] += 1;
          this.resourcesLeft[res] += 1;
        }
      };
      const outcomeMsg = choice.apply(ctx);
      const wasFloor = this.activeEvent.kind === "floor_debate";
      this.tickerMessage = outcomeMsg;
      this.activeEvent = null;
      this.emit("sfx", wasFloor ? "crowd_cheer" : "gavel_strike");
      for (const mov of MOVEMENT_ORDER) {
        const bill = this.bills[mov];
        if (!bill.passed && !bill.debatePending && bill.signatures >= bill.target) {
          bill.debatePending = true;
          this.eventQueue.push(buildFloorDebateEvent(mov, this.reputation, this.unity));
        }
      }
      this.popNextEventOrCheckEnd();
      this.emitState();
    }
    popNextEventOrCheckEnd() {
      if (this.reputation <= 0) {
        this.endGame(false, "Public Reputation collapsed under rival pamphlets and backlash.");
        return;
      }
      if (this.unity <= 0) {
        this.endGame(false, "Coalition Unity fractured before the legislature could vote.");
        return;
      }
      const passedCount = MOVEMENT_ORDER.filter((m) => this.bills[m].passed).length;
      if (passedCount === 3) {
        this.score += (MAX_WEEKS - Math.min(this.week, MAX_WEEKS)) * 250 + this.reputation * 10 + this.unity * 10;
        this.endGame(true, "All three historic reform bills passed the New York State Legislature!");
        return;
      }
      if (this.eventQueue.length > 0) {
        this.activeEvent = this.eventQueue.shift() ?? null;
        if (this.activeEvent?.kind === "debate" || this.activeEvent?.kind === "split") {
          this.emit("sfx", "crowd_murmur");
        }
        return;
      }
      if (this.week > MAX_WEEKS) {
        this.endGame(
          false,
          `The 1848 Albany legislative session adjourned with ${passedCount} of 3 reform bills enacted.`
        );
      }
    }
    endGame(victory, reason) {
      this.screen = "gameover";
      this.victory = victory;
      this.endReason = reason;
      this.activeEvent = null;
      this.eventQueue = [];
      this.emit("sfx", victory ? "crowd_cheer" : "crowd_murmur");
    }
    addSignatures(mov, delta) {
      const bill = this.bills[mov];
      if (bill.passed) return;
      bill.signatures = Math.max(0, Math.min(bill.target, bill.signatures + delta));
    }
    changeReputation(delta) {
      this.reputation = Math.max(0, Math.min(100, this.reputation + delta));
    }
    changeUnity(delta) {
      this.unity = Math.max(0, Math.min(100, this.unity + delta));
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/ui/EditorialUI.ts
  var EditorialUI = class {
    engine;
    audio;
    masthead = document.getElementById("masthead");
    middleRow = document.getElementById("middle-row");
    bottomBar = document.getElementById("bottom-bar");
    titleOverlay = document.getElementById("title-overlay");
    eventOverlay = document.getElementById("event-overlay");
    helpOverlay = document.getElementById("help-overlay");
    gameoverOverlay = document.getElementById("gameover-overlay");
    hudWeek = document.getElementById("hud-week");
    hudRep = document.getElementById("hud-rep");
    barRep = document.getElementById("bar-rep");
    hudUnity = document.getElementById("hud-unity");
    barUnity = document.getElementById("bar-unity");
    hudBills = document.getElementById("hud-bills");
    resPress = document.getElementById("res-press");
    resLecture = document.getElementById("res-lecture");
    resPetition = document.getElementById("res-petition");
    ticker = document.getElementById("dispatch-ticker");
    townPanel = document.getElementById("town-panel");
    tpName = document.getElementById("tp-name");
    tpSub = document.getElementById("tp-sub");
    tpBadges = document.getElementById("tp-badges");
    tpAssigned = document.getElementById("tp-assigned");
    tpRoutes = document.getElementById("tp-routes");
    allocPress = document.getElementById("alloc-press");
    allocLecture = document.getElementById("alloc-lecture");
    allocPetition = document.getElementById("alloc-petition");
    btnEditorial = document.getElementById("btn-editorial");
    btnSafehouse = document.getElementById("btn-safehouse");
    endWeekBtn = document.getElementById("end-week-btn");
    btnMute = document.getElementById("btn-mute");
    evKicker = document.getElementById("ev-kicker");
    evTitle = document.getElementById("ev-title");
    evBody = document.getElementById("ev-body");
    evChoices = document.getElementById("ev-choices");
    goKicker = document.getElementById("go-kicker");
    goTitle = document.getElementById("go-title");
    goBody = document.getElementById("go-body");
    goSummary = document.getElementById("go-summary");
    lastEventId = null;
    constructor(engine, audio) {
      this.engine = engine;
      this.audio = audio;
      this.bindStaticControls();
      this.engine.on("stateChanged", (snap) => this.render(snap));
      this.render(this.engine.getSnapshot());
    }
    bindStaticControls() {
      const triggerStart = () => {
        if (this.engine.getSnapshot().screen !== "title") return;
        this.audio.unlockAndStartBgm();
        this.engine.startNewCampaign();
      };
      document.getElementById("btn-start-campaign")?.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerStart();
      });
      this.titleOverlay.addEventListener("click", () => {
        triggerStart();
      });
      window.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && this.engine.getSnapshot().screen === "title") {
          e.preventDefault();
          triggerStart();
        }
      });
      document.getElementById("btn-restart-campaign")?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.startNewCampaign();
      });
      document.getElementById("btn-help")?.addEventListener("click", () => {
        this.audio.play("quill_rustle");
        this.helpOverlay.classList.remove("hidden");
      });
      document.getElementById("btn-close-help")?.addEventListener("click", () => {
        this.audio.play("quill_rustle");
        this.helpOverlay.classList.add("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      document.getElementById("tp-close")?.addEventListener("click", () => {
        this.engine.selectTown(null);
      });
      document.querySelectorAll(".mov-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mov = btn.dataset.mov;
          this.engine.selectMovement(mov);
        });
      });
      this.allocPress.addEventListener("click", () => {
        const id = this.engine.getSnapshot().selectedTownId;
        if (id) this.engine.allocateResource(id, "press");
      });
      this.allocLecture.addEventListener("click", () => {
        const id = this.engine.getSnapshot().selectedTownId;
        if (id) this.engine.allocateResource(id, "lecture");
      });
      this.allocPetition.addEventListener("click", () => {
        const id = this.engine.getSnapshot().selectedTownId;
        if (id) this.engine.allocateResource(id, "petition");
      });
      this.btnEditorial.addEventListener("click", () => {
        const id = this.engine.getSnapshot().selectedTownId;
        if (id) this.engine.publishFieryEditorial(id);
      });
      this.btnSafehouse.addEventListener("click", () => {
        const id = this.engine.getSnapshot().selectedTownId;
        if (id) this.engine.toggleSafehouse(id);
      });
      this.endWeekBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.advanceWeek();
      });
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      const isTitle = snap.screen === "title";
      const isGameOver = snap.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.masthead.classList.toggle("hidden", isTitle);
      this.middleRow.classList.toggle("hidden", isTitle);
      this.bottomBar.classList.toggle("hidden", isTitle);
      this.gameoverOverlay.classList.toggle("hidden", !isGameOver);
      const passedBills = MOVEMENT_ORDER.filter((m) => snap.bills[m].passed).length;
      this.hudWeek.textContent = `${Math.min(snap.week, snap.maxWeeks)} / ${snap.maxWeeks}`;
      this.hudRep.textContent = `${snap.reputation}`;
      this.barRep.style.width = `${snap.reputation}%`;
      this.barRep.style.background = snap.reputation <= 25 ? "#9c2b23" : "#b38637";
      this.hudUnity.textContent = `${snap.unity}`;
      this.barUnity.style.width = `${snap.unity}%`;
      this.barUnity.style.background = snap.unity <= 25 ? "#9c2b23" : "#2d5e43";
      this.hudBills.textContent = `${passedBills} / 3`;
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
      this.resPress.textContent = `${snap.resourcesLeft.press} / ${snap.resourcesMax.press}`;
      this.resLecture.textContent = `${snap.resourcesLeft.lecture} / ${snap.resourcesMax.lecture}`;
      this.resPetition.textContent = `${snap.resourcesLeft.petition} / ${snap.resourcesMax.petition}`;
      this.ticker.innerHTML = `<strong>Dispatch:</strong> ${this.escapeHtml(snap.tickerMessage)}`;
      for (const mov of MOVEMENT_ORDER) {
        const bill = snap.bills[mov];
        const pct = Math.min(100, Math.round(bill.signatures / bill.target * 100));
        const card = document.getElementById(`bill-card-${mov}`);
        const pctEl = document.getElementById(`bill-pct-${mov}`);
        const fillEl = document.getElementById(`bill-fill-${mov}`);
        const statusEl = document.getElementById(`bill-status-${mov}`);
        card.classList.toggle("passed", bill.passed);
        pctEl.textContent = bill.passed ? "PASSED" : `${pct}%`;
        fillEl.style.width = `${bill.passed ? 100 : pct}%`;
        statusEl.textContent = bill.passed ? "Enacted in Albany" : `${bill.signatures} / ${bill.target} sigs`;
      }
      if (isPlaying && snap.selectedTownId) {
        const town = snap.towns[snap.selectedTownId];
        this.townPanel.classList.remove("hidden");
        this.tpName.textContent = town.name;
        this.tpSub.textContent = town.subtitle;
        const oppClass = town.opposition >= 55 ? "badge badge-opp-high" : "badge";
        const badges = [
          `<span class="badge">${town.specialtyLabel}</span>`,
          `<span class="${oppClass}">Opposition: ${town.opposition}%</span>`
        ];
        if (town.localAllianceActive) badges.push('<span class="badge badge-alliance">\u2605 Local Alliance +35%</span>');
        if (town.safehouseActive) badges.push('<span class="badge badge-safe">Safehouse Shield</span>');
        if (town.rivalPamphletActive) badges.push('<span class="badge badge-opp-high">Rival Pamphlets!</span>');
        this.tpBadges.innerHTML = badges.join("");
        document.querySelectorAll(".mov-tab").forEach((tab) => {
          tab.classList.toggle("active", tab.dataset.mov === snap.selectedMovement);
        });
        this.allocPress.disabled = snap.resourcesLeft.press <= 0 || !!snap.activeEvent;
        this.allocLecture.disabled = snap.resourcesLeft.lecture <= 0 || !!snap.activeEvent;
        this.allocPetition.disabled = snap.resourcesLeft.petition <= 0 || !!snap.activeEvent;
        this.tpAssigned.innerHTML = "";
        if (town.assignments.length === 0) {
          this.tpAssigned.innerHTML = '<span style="font-size:12px;color:#6c5b4a;font-style:italic;">No resources assigned yet.</span>';
        } else {
          for (const asg of town.assignments) {
            const chip = document.createElement("button");
            chip.className = "assigned-chip";
            chip.dataset.mov = asg.movement;
            const resLabel = asg.resource === "press" ? "Press" : asg.resource === "lecture" ? "Lecture" : "Petition";
            chip.textContent = `${resLabel} \xB7 ${MOVEMENTS[asg.movement].shortName} \xD7`;
            chip.addEventListener("click", () => this.engine.recallAssignment(town.id, asg.id));
            this.tpAssigned.appendChild(chip);
          }
        }
        this.btnEditorial.disabled = town.editorialPublished || snap.resourcesLeft.press <= 0 || !!snap.activeEvent;
        this.btnEditorial.textContent = town.editorialPublished ? "Editorial Printed" : town.rivalPamphletActive ? "Counter Pamphlets (1 Press)" : "Fiery Editorial (1 Press)";
        this.btnSafehouse.textContent = town.safehouseActive ? "Safehouse: Active" : "Safehouse: Off";
        const connected = snap.routes.filter((r) => r.from === town.id || r.to === town.id);
        this.tpRoutes.innerHTML = `<div class="tray-heading">Courier Routes (${snap.codedCouriersUsed}/${snap.codedCouriersMax} Coded)</div>`;
        for (const r of connected) {
          const otherId = r.from === town.id ? r.to : r.from;
          const otherName = snap.towns[otherId].name;
          const row = document.createElement("div");
          row.className = "route-item";
          const status = r.weatherDelayed ? r.codedCourier ? "Storm Bypassed" : "Weather Delay!" : r.allianceFlowActive ? "Coalition Link" : "Clear";
          const left = document.createElement("span");
          left.innerHTML = `<strong>\u2192 ${this.escapeHtml(otherName)}</strong> <small style="color:${r.weatherDelayed && !r.codedCourier ? "#9c2b23" : "#5a4a3a"}">(${status})</small>`;
          const btn = document.createElement("button");
          btn.className = `ed-btn ed-btn-sm${r.codedCourier ? " ed-btn-brass" : ""}`;
          btn.textContent = r.codedCourier ? "Coded: On" : "Code Route";
          btn.addEventListener("click", () => this.engine.toggleCodedCourier(r.id));
          row.appendChild(left);
          row.appendChild(btn);
          this.tpRoutes.appendChild(row);
        }
      } else {
        this.townPanel.classList.add("hidden");
      }
      this.endWeekBtn.disabled = !!snap.activeEvent || !isPlaying;
      if (snap.activeEvent && isPlaying) {
        this.eventOverlay.classList.remove("hidden");
        if (this.lastEventId !== snap.activeEvent.id) {
          this.lastEventId = snap.activeEvent.id;
          this.evKicker.textContent = snap.activeEvent.kicker;
          this.evTitle.textContent = snap.activeEvent.title;
          this.evBody.textContent = snap.activeEvent.body;
          this.evChoices.innerHTML = "";
          snap.activeEvent.choices.forEach((choice, idx) => {
            const btn = document.createElement("button");
            btn.className = "choice-btn";
            btn.innerHTML = `<span class="choice-title">${this.escapeHtml(choice.label)}</span><span class="choice-effect">${this.escapeHtml(choice.effectHint)}</span>`;
            btn.addEventListener("click", () => this.engine.resolveEventChoice(idx));
            this.evChoices.appendChild(btn);
          });
        }
      } else {
        this.eventOverlay.classList.add("hidden");
        this.lastEventId = null;
      }
      if (isGameOver) {
        this.goKicker.textContent = snap.victory ? "Extra Edition \xB7 Historic Reform Enacted!" : "Extra Edition \xB7 Session Adjourned";
        this.goTitle.textContent = snap.victory ? "Reform Coalition Triumphant!" : "Campaign Adjourned";
        this.goBody.textContent = snap.endReason;
        this.goSummary.innerHTML = `
        <div class="summary-cell"><strong>Bills Enacted:</strong> ${passedBills} / 3</div>
        <div class="summary-cell"><strong>Total Signatures:</strong> ${snap.totalSignatures.toLocaleString()}</div>
        <div class="summary-cell"><strong>Final Reputation:</strong> ${snap.reputation} / 100</div>
        <div class="summary-cell"><strong>Coalition Unity:</strong> ${snap.unity} / 100</div>
      `;
      }
    }
    escapeHtml(str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const audio = new AudioSystem();
    void audio.preload();
    const engine = new CampaignEngine();
    engine.on("sfx", (name) => audio.play(name));
    const mapScene = new MapScene();
    mapScene.bindEngine(engine);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#2b2118",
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
    game.events.once(import_phaser2.default.Core.Events.READY, () => {
      game.canvas?.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
      });
    });
    new EditorialUI(engine, audio);
    const syncWindowState = () => {
      const snap = engine.getSnapshot();
      const billsPassed = MOVEMENT_ORDER.filter((m) => snap.bills[m].passed).length;
      const selTown = snap.selectedTownId ? snap.towns[snap.selectedTownId] : null;
      if (window.game) {
        window.game.state = {
          screen: snap.screen,
          score: snap.score,
          lives: Math.max(0, Math.min(snap.reputation, snap.unity)),
          week: snap.week,
          reputation: snap.reputation,
          unity: snap.unity,
          billsPassed,
          totalSignatures: snap.totalSignatures,
          player: {
            x: selTown ? Math.round(selTown.xNorm * 1e3) : 500,
            y: selTown ? Math.round(selTown.yNorm * 1e3) : 500,
            selectedTown: snap.selectedTownId
          }
        };
      }
    };
    window.game = {
      state: {
        screen: "title",
        score: 0,
        lives: 68,
        week: 1,
        reputation: 68,
        unity: 72,
        billsPassed: 0,
        totalSignatures: 360,
        player: { x: 418, y: 465, selectedTown: "seneca_falls" }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          game.step(performance.now() + i * 16.67, 16.67);
        }
        syncWindowState();
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      selectTown(townId) {
        engine.selectTown(townId);
      },
      allocate(townId, resource, movement) {
        return engine.allocateResource(townId, resource, movement);
      },
      advanceWeek() {
        engine.advanceWeek();
      },
      resolveEventChoice(choiceIndex) {
        engine.resolveEventChoice(choiceIndex);
      }
    };
    engine.on("stateChanged", syncWindowState);
    syncWindowState();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUt0cVVnbC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvZGF0YS9jYW1wYWlnbkRhdGEudHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvQXVkaW9TeXN0ZW0udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc3lzdGVtcy9DYW1wYWlnbkVuZ2luZS50cyIsICIuLi9zcmMvdWkvRWRpdG9yaWFsVUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IE1PVkVNRU5UX09SREVSIH0gZnJvbSAnLi9kYXRhL2NhbXBhaWduRGF0YSc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEF1ZGlvU3lzdGVtIH0gZnJvbSAnLi9zeXN0ZW1zL0F1ZGlvU3lzdGVtJztcbmltcG9ydCB7IENhbXBhaWduRW5naW5lIH0gZnJvbSAnLi9zeXN0ZW1zL0NhbXBhaWduRW5naW5lJztcbmltcG9ydCB7IE1vdmVtZW50SWQsIFJlc291cmNlVHlwZSwgVG93bklkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBFZGl0b3JpYWxVSSB9IGZyb20gJy4vdWkvRWRpdG9yaWFsVUknO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9TeXN0ZW0oKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3QgZW5naW5lID0gbmV3IENhbXBhaWduRW5naW5lKCk7XG4gIGVuZ2luZS5vbignc2Z4JywgKG5hbWUpID0+IGF1ZGlvLnBsYXkobmFtZSkpO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLmJpbmRFbmdpbmUoZW5naW5lKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyYjIxMTgnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUlxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUidcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKFBoYXNlci5Db3JlLkV2ZW50cy5SRUFEWSwgKCkgPT4ge1xuICAgIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfSk7XG5cbiAgbmV3IEVkaXRvcmlhbFVJKGVuZ2luZSwgYXVkaW8pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIGNvbnN0IHN5bmNXaW5kb3dTdGF0ZSA9ICgpID0+IHtcbiAgICBjb25zdCBzbmFwID0gZW5naW5lLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3QgYmlsbHNQYXNzZWQgPSBNT1ZFTUVOVF9PUkRFUi5maWx0ZXIoKG0pID0+IHNuYXAuYmlsbHNbbV0ucGFzc2VkKS5sZW5ndGg7XG4gICAgY29uc3Qgc2VsVG93biA9IHNuYXAuc2VsZWN0ZWRUb3duSWQgPyBzbmFwLnRvd25zW3NuYXAuc2VsZWN0ZWRUb3duSWRdIDogbnVsbDtcbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlID0ge1xuICAgICAgICBzY3JlZW46IHNuYXAuc2NyZWVuLFxuICAgICAgICBzY29yZTogc25hcC5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGgubWluKHNuYXAucmVwdXRhdGlvbiwgc25hcC51bml0eSkpLFxuICAgICAgICB3ZWVrOiBzbmFwLndlZWssXG4gICAgICAgIHJlcHV0YXRpb246IHNuYXAucmVwdXRhdGlvbixcbiAgICAgICAgdW5pdHk6IHNuYXAudW5pdHksXG4gICAgICAgIGJpbGxzUGFzc2VkLFxuICAgICAgICB0b3RhbFNpZ25hdHVyZXM6IHNuYXAudG90YWxTaWduYXR1cmVzLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICB4OiBzZWxUb3duID8gTWF0aC5yb3VuZChzZWxUb3duLnhOb3JtICogMTAwMCkgOiA1MDAsXG4gICAgICAgICAgeTogc2VsVG93biA/IE1hdGgucm91bmQoc2VsVG93bi55Tm9ybSAqIDEwMDApIDogNTAwLFxuICAgICAgICAgIHNlbGVjdGVkVG93bjogc25hcC5zZWxlY3RlZFRvd25JZFxuICAgICAgICB9XG4gICAgICB9O1xuICAgIH1cbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBzdGF0ZToge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBsaXZlczogNjgsXG4gICAgICB3ZWVrOiAxLFxuICAgICAgcmVwdXRhdGlvbjogNjgsXG4gICAgICB1bml0eTogNzIsXG4gICAgICBiaWxsc1Bhc3NlZDogMCxcbiAgICAgIHRvdGFsU2lnbmF0dXJlczogMzYwLFxuICAgICAgcGxheWVyOiB7IHg6IDQxOCwgeTogNDY1LCBzZWxlY3RlZFRvd246ICdzZW5lY2FfZmFsbHMnIH1cbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBnYW1lLnN0ZXAocGVyZm9ybWFuY2Uubm93KCkgKyBpICogMTYuNjcsIDE2LjY3KTtcbiAgICAgIH1cbiAgICAgIHN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICBzZWxlY3RUb3duKHRvd25JZDogVG93bklkKSB7XG4gICAgICBlbmdpbmUuc2VsZWN0VG93bih0b3duSWQpO1xuICAgIH0sXG4gICAgYWxsb2NhdGUodG93bklkOiBUb3duSWQsIHJlc291cmNlOiBSZXNvdXJjZVR5cGUsIG1vdmVtZW50OiBNb3ZlbWVudElkKSB7XG4gICAgICByZXR1cm4gZW5naW5lLmFsbG9jYXRlUmVzb3VyY2UodG93bklkLCByZXNvdXJjZSwgbW92ZW1lbnQpO1xuICAgIH0sXG4gICAgYWR2YW5jZVdlZWsoKSB7XG4gICAgICBlbmdpbmUuYWR2YW5jZVdlZWsoKTtcbiAgICB9LFxuICAgIHJlc29sdmVFdmVudENob2ljZShjaG9pY2VJbmRleDogbnVtYmVyKSB7XG4gICAgICBlbmdpbmUucmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUluZGV4KTtcbiAgICB9XG4gIH07XG5cbiAgZW5naW5lLm9uKCdzdGF0ZUNoYW5nZWQnLCBzeW5jV2luZG93U3RhdGUpO1xuICBzeW5jV2luZG93U3RhdGUoKTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICJpbXBvcnQgeyBHYXpldHRlRXZlbnQsIE1vdmVtZW50SWQsIE1vdmVtZW50TWV0YSwgUm91dGVTdGF0ZSwgVG93bklkLCBUb3duU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBNT1ZFTUVOVFM6IFJlY29yZDxNb3ZlbWVudElkLCBNb3ZlbWVudE1ldGE+ID0ge1xuICBhYm9saXRpb246IHtcbiAgICBpZDogJ2Fib2xpdGlvbicsXG4gICAgbmFtZTogJ0Fib2xpdGlvbiBNb3ZlbWVudCcsXG4gICAgc2hvcnROYW1lOiAnQWJvbGl0aW9uJyxcbiAgICBuZXdzcGFwZXI6ICdUaGUgTm9ydGggU3RhcicsXG4gICAgYmlsbFRpdGxlOiAnUGVyc29uYWwgTGliZXJ0eSAmIEFib2xpdGlvbiBBY3QnLFxuICAgIGNvbG9ySGV4OiAnIzhlMmQyZCcsXG4gICAgY29sb3JJbnQ6IDB4OGUyZDJkLFxuICAgIHNwZWFrZXJOYW1lOiAnVGhvbWFzIEhhbGUnLFxuICAgIHNwZWFrZXJUaXRsZTogJ1JvY2hlc3RlciBQcmludG1hc3RlciAmIE9yYXRvcicsXG4gICAgc3BlYWtlckJvbnVzRGVzYzogJysxIFByaW50aW5nIFByZXNzIGVhY2ggd2VlaydcbiAgfSxcbiAgc3VmZnJhZ2U6IHtcbiAgICBpZDogJ3N1ZmZyYWdlJyxcbiAgICBuYW1lOiBcIldvbWVuJ3MgUmlnaHRzXCIsXG4gICAgc2hvcnROYW1lOiAnU3VmZnJhZ2UnLFxuICAgIG5ld3NwYXBlcjogJzE4NDggRGVjbGFyYXRpb24gb2YgU2VudGltZW50cycsXG4gICAgYmlsbFRpdGxlOiBcIk1hcnJpZWQgV29tZW4ncyBQcm9wZXJ0eSAmIFN1ZmZyYWdlIENoYXJ0ZXJcIixcbiAgICBjb2xvckhleDogJyMzNzNjNzgnLFxuICAgIGNvbG9ySW50OiAweDM3M2M3OCxcbiAgICBzcGVha2VyTmFtZTogJ0VsZWFub3IgVmFuY2UnLFxuICAgIHNwZWFrZXJUaXRsZTogJ1NlbmVjYSBGYWxscyBDb252ZW50aW9uIENoYWlyJyxcbiAgICBzcGVha2VyQm9udXNEZXNjOiAnKzEgTGVjdHVyZSBIYWxsIGVhY2ggd2VlaydcbiAgfSxcbiAgc2Nob29saW5nOiB7XG4gICAgaWQ6ICdzY2hvb2xpbmcnLFxuICAgIG5hbWU6ICdQdWJsaWMgU2Nob29saW5nJyxcbiAgICBzaG9ydE5hbWU6ICdTY2hvb2xzJyxcbiAgICBuZXdzcGFwZXI6ICdDb21tb24gU2Nob29sIEFkdm9jYXRlJyxcbiAgICBiaWxsVGl0bGU6ICdGcmVlIENvbW1vbiBTY2hvb2xzIEFjdCcsXG4gICAgY29sb3JIZXg6ICcjMmQ1ZTQzJyxcbiAgICBjb2xvckludDogMHgyZDVlNDMsXG4gICAgc3BlYWtlck5hbWU6ICdDbGFyYSBXaGl0ZmllbGQnLFxuICAgIHNwZWFrZXJUaXRsZTogJ1Vwc3RhdGUgRWR1Y2F0aW9uIE9yZ2FuaXplcicsXG4gICAgc3BlYWtlckJvbnVzRGVzYzogJysxIFBldGl0aW9uIERyaXZlIGVhY2ggd2VlaydcbiAgfVxufTtcblxuZXhwb3J0IGNvbnN0IE1PVkVNRU5UX09SREVSOiBNb3ZlbWVudElkW10gPSBbJ2Fib2xpdGlvbicsICdzdWZmcmFnZScsICdzY2hvb2xpbmcnXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxUb3ducygpOiBSZWNvcmQ8VG93bklkLCBUb3duU3RhdGU+IHtcbiAgcmV0dXJuIHtcbiAgICByb2NoZXN0ZXI6IHtcbiAgICAgIGlkOiAncm9jaGVzdGVyJyxcbiAgICAgIG5hbWU6ICdSb2NoZXN0ZXInLFxuICAgICAgc3VidGl0bGU6ICdIb21lIG9mIFRoZSBOb3J0aCBTdGFyIFByZXNzJyxcbiAgICAgIHNwZWNpYWx0eTogJ2Fib2xpdGlvbicsXG4gICAgICBzcGVjaWFsdHlMYWJlbDogJysyNSUgQWJvbGl0aW9uJyxcbiAgICAgIHhOb3JtOiAwLjMyMixcbiAgICAgIHlOb3JtOiAwLjM4OCxcbiAgICAgIG9wcG9zaXRpb246IDIyLFxuICAgICAgc2FmZWhvdXNlQWN0aXZlOiBmYWxzZSxcbiAgICAgIGVkaXRvcmlhbFB1Ymxpc2hlZDogZmFsc2UsXG4gICAgICByaXZhbFBhbXBobGV0QWN0aXZlOiBmYWxzZSxcbiAgICAgIGFzc2lnbm1lbnRzOiBbXSxcbiAgICAgIGxhc3RXZWVrR2FpbjogMCxcbiAgICAgIGxvY2FsQWxsaWFuY2VBY3RpdmU6IGZhbHNlXG4gICAgfSxcbiAgICBzZW5lY2FfZmFsbHM6IHtcbiAgICAgIGlkOiAnc2VuZWNhX2ZhbGxzJyxcbiAgICAgIG5hbWU6ICdTZW5lY2EgRmFsbHMnLFxuICAgICAgc3VidGl0bGU6ICdDcmFkbGUgb2YgdGhlIDE4NDggRGVjbGFyYXRpb24gb2YgU2VudGltZW50cycsXG4gICAgICBzcGVjaWFsdHk6ICdzdWZmcmFnZScsXG4gICAgICBzcGVjaWFsdHlMYWJlbDogJysyNSUgU3VmZnJhZ2UnLFxuICAgICAgeE5vcm06IDAuNDE4LFxuICAgICAgeU5vcm06IDAuNDY1LFxuICAgICAgb3Bwb3NpdGlvbjogMjUsXG4gICAgICBzYWZlaG91c2VBY3RpdmU6IGZhbHNlLFxuICAgICAgZWRpdG9yaWFsUHVibGlzaGVkOiBmYWxzZSxcbiAgICAgIHJpdmFsUGFtcGhsZXRBY3RpdmU6IGZhbHNlLFxuICAgICAgYXNzaWdubWVudHM6IFtdLFxuICAgICAgbGFzdFdlZWtHYWluOiAwLFxuICAgICAgbG9jYWxBbGxpYW5jZUFjdGl2ZTogZmFsc2VcbiAgICB9LFxuICAgIHN5cmFjdXNlOiB7XG4gICAgICBpZDogJ3N5cmFjdXNlJyxcbiAgICAgIG5hbWU6ICdTeXJhY3VzZScsXG4gICAgICBzdWJ0aXRsZTogJ0VyaWUgQ2FuYWwgQ29hbGl0aW9uIENyb3Nzcm9hZHMnLFxuICAgICAgc3BlY2lhbHR5OiAnc2Nob29saW5nJyxcbiAgICAgIHNwZWNpYWx0eUxhYmVsOiAnKzI1JSBTY2hvb2xzJyxcbiAgICAgIHhOb3JtOiAwLjUxNSxcbiAgICAgIHlOb3JtOiAwLjM0NSxcbiAgICAgIG9wcG9zaXRpb246IDIwLFxuICAgICAgc2FmZWhvdXNlQWN0aXZlOiBmYWxzZSxcbiAgICAgIGVkaXRvcmlhbFB1Ymxpc2hlZDogZmFsc2UsXG4gICAgICByaXZhbFBhbXBobGV0QWN0aXZlOiBmYWxzZSxcbiAgICAgIGFzc2lnbm1lbnRzOiBbXSxcbiAgICAgIGxhc3RXZWVrR2FpbjogMCxcbiAgICAgIGxvY2FsQWxsaWFuY2VBY3RpdmU6IGZhbHNlXG4gICAgfSxcbiAgICBhbGJhbnk6IHtcbiAgICAgIGlkOiAnYWxiYW55JyxcbiAgICAgIG5hbWU6ICdBbGJhbnknLFxuICAgICAgc3VidGl0bGU6ICdTZWF0IG9mIHRoZSBOZXcgWW9yayBTdGF0ZSBMZWdpc2xhdHVyZScsXG4gICAgICBzcGVjaWFsdHk6ICdzdWZmcmFnZScsXG4gICAgICBzcGVjaWFsdHlMYWJlbDogJ0NhcGl0b2wgTGV2ZXJhZ2UnLFxuICAgICAgeE5vcm06IDAuNzI1LFxuICAgICAgeU5vcm06IDAuNDI1LFxuICAgICAgb3Bwb3NpdGlvbjogMzgsXG4gICAgICBzYWZlaG91c2VBY3RpdmU6IGZhbHNlLFxuICAgICAgZWRpdG9yaWFsUHVibGlzaGVkOiBmYWxzZSxcbiAgICAgIHJpdmFsUGFtcGhsZXRBY3RpdmU6IGZhbHNlLFxuICAgICAgYXNzaWdubWVudHM6IFtdLFxuICAgICAgbGFzdFdlZWtHYWluOiAwLFxuICAgICAgbG9jYWxBbGxpYW5jZUFjdGl2ZTogZmFsc2VcbiAgICB9LFxuICAgIG55Yzoge1xuICAgICAgaWQ6ICdueWMnLFxuICAgICAgbmFtZTogJ05ldyBZb3JrIENpdHknLFxuICAgICAgc3VidGl0bGU6ICdIYXJib3IgTWV0cm9wb2xpcyAmIEJyb2Fkc2hlZXQgSHViJyxcbiAgICAgIHNwZWNpYWx0eTogJ3NjaG9vbGluZycsXG4gICAgICBzcGVjaWFsdHlMYWJlbDogJysyNSUgUGV0aXRpb25zJyxcbiAgICAgIHhOb3JtOiAwLjcyOCxcbiAgICAgIHlOb3JtOiAwLjc4NSxcbiAgICAgIG9wcG9zaXRpb246IDM0LFxuICAgICAgc2FmZWhvdXNlQWN0aXZlOiBmYWxzZSxcbiAgICAgIGVkaXRvcmlhbFB1Ymxpc2hlZDogZmFsc2UsXG4gICAgICByaXZhbFBhbXBobGV0QWN0aXZlOiBmYWxzZSxcbiAgICAgIGFzc2lnbm1lbnRzOiBbXSxcbiAgICAgIGxhc3RXZWVrR2FpbjogMCxcbiAgICAgIGxvY2FsQWxsaWFuY2VBY3RpdmU6IGZhbHNlXG4gICAgfVxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFJvdXRlcygpOiBSb3V0ZVN0YXRlW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAncm9jLXNlbicsXG4gICAgICBmcm9tOiAncm9jaGVzdGVyJyxcbiAgICAgIHRvOiAnc2VuZWNhX2ZhbGxzJyxcbiAgICAgIGxhYmVsOiAnR2VuZXNlZSBQb3N0IFJvYWQnLFxuICAgICAgd2VhdGhlckRlbGF5ZWQ6IGZhbHNlLFxuICAgICAgd2VhdGhlclR1cm5zTGVmdDogMCxcbiAgICAgIGNvZGVkQ291cmllcjogZmFsc2UsXG4gICAgICBhbGxpYW5jZUZsb3dBY3RpdmU6IGZhbHNlXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3JvYy1zeXInLFxuICAgICAgZnJvbTogJ3JvY2hlc3RlcicsXG4gICAgICB0bzogJ3N5cmFjdXNlJyxcbiAgICAgIGxhYmVsOiAnV2VzdGVybiBFcmllIENhbmFsJyxcbiAgICAgIHdlYXRoZXJEZWxheWVkOiBmYWxzZSxcbiAgICAgIHdlYXRoZXJUdXJuc0xlZnQ6IDAsXG4gICAgICBjb2RlZENvdXJpZXI6IGZhbHNlLFxuICAgICAgYWxsaWFuY2VGbG93QWN0aXZlOiBmYWxzZVxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdzZW4tc3lyJyxcbiAgICAgIGZyb206ICdzZW5lY2FfZmFsbHMnLFxuICAgICAgdG86ICdzeXJhY3VzZScsXG4gICAgICBsYWJlbDogJ0NheXVnYSBUdXJucGlrZScsXG4gICAgICB3ZWF0aGVyRGVsYXllZDogZmFsc2UsXG4gICAgICB3ZWF0aGVyVHVybnNMZWZ0OiAwLFxuICAgICAgY29kZWRDb3VyaWVyOiBmYWxzZSxcbiAgICAgIGFsbGlhbmNlRmxvd0FjdGl2ZTogZmFsc2VcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc3lyLWFsYicsXG4gICAgICBmcm9tOiAnc3lyYWN1c2UnLFxuICAgICAgdG86ICdhbGJhbnknLFxuICAgICAgbGFiZWw6ICdNb2hhd2sgVmFsbGV5IENhbmFsJyxcbiAgICAgIHdlYXRoZXJEZWxheWVkOiBmYWxzZSxcbiAgICAgIHdlYXRoZXJUdXJuc0xlZnQ6IDAsXG4gICAgICBjb2RlZENvdXJpZXI6IGZhbHNlLFxuICAgICAgYWxsaWFuY2VGbG93QWN0aXZlOiBmYWxzZVxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdzZW4tYWxiJyxcbiAgICAgIGZyb206ICdzZW5lY2FfZmFsbHMnLFxuICAgICAgdG86ICdhbGJhbnknLFxuICAgICAgbGFiZWw6ICdDaGVycnkgVmFsbGV5IFN0YWdlJyxcbiAgICAgIHdlYXRoZXJEZWxheWVkOiBmYWxzZSxcbiAgICAgIHdlYXRoZXJUdXJuc0xlZnQ6IDAsXG4gICAgICBjb2RlZENvdXJpZXI6IGZhbHNlLFxuICAgICAgYWxsaWFuY2VGbG93QWN0aXZlOiBmYWxzZVxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdhbGItbnljJyxcbiAgICAgIGZyb206ICdhbGJhbnknLFxuICAgICAgdG86ICdueWMnLFxuICAgICAgbGFiZWw6ICdIdWRzb24gUml2ZXIgUGFja2V0JyxcbiAgICAgIHdlYXRoZXJEZWxheWVkOiBmYWxzZSxcbiAgICAgIHdlYXRoZXJUdXJuc0xlZnQ6IDAsXG4gICAgICBjb2RlZENvdXJpZXI6IGZhbHNlLFxuICAgICAgYWxsaWFuY2VGbG93QWN0aXZlOiBmYWxzZVxuICAgIH1cbiAgXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkU3BvbnRhbmVvdXNEZWJhdGUodG93bjogVG93blN0YXRlLCB3ZWVrOiBudW1iZXIpOiBHYXpldHRlRXZlbnQge1xuICBjb25zdCB2YXJpYW50cyA9IFtcbiAgICB7XG4gICAgICB0aXRsZTogYFBvZGl1bSBIaWphY2tlZCBpbiAke3Rvd24ubmFtZX0hYCxcbiAgICAgIGJvZHk6IGBEdXJpbmcgYW4gZXZlbmluZyByZWZvcm0gYXNzZW1ibHkgaW4gJHt0b3duLm5hbWV9LCBhIHZvY2FsIGJsb2Mgb2YgaG9zdGlsZSBtZXJjaGFudHMgc2VpemVkIHRoZSBoYWxsIHBvZGl1bSwgc2hvdXRpbmcgZG93biBzcGVha2VycyBhbmQgd2FybmluZyB0aGF0IHJhcGlkIHJlZm9ybSB3aWxsIHVuc2V0dGxlIHRyYWRlLmBcbiAgICB9LFxuICAgIHtcbiAgICAgIHRpdGxlOiBgVG93bi1IYWxsIENsYXNoIGF0ICR7dG93bi5uYW1lfWAsXG4gICAgICBib2R5OiBgUml2YWwgd2FyZCBib3NzZXMgcGFja2VkIHRoZSBmcm9udCBiZW5jaGVzIGluICR7dG93bi5uYW1lfSB0byBpbnRlcnJ1cHQgeW91ciBsZWN0dXJlLCBjaGFsbGVuZ2luZyB5b3VyIGNvYWxpdGlvbidzIHJpZ2h0IHRvIHBldGl0aW9uIHRoZSBBbGJhbnkgbGVnaXNsYXR1cmUuYFxuICAgIH1cbiAgXTtcbiAgY29uc3QgcGljayA9IHZhcmlhbnRzW3dlZWsgJSB2YXJpYW50cy5sZW5ndGhdO1xuICByZXR1cm4ge1xuICAgIGlkOiBgZGViYXRlLSR7dG93bi5pZH0tJHt3ZWVrfWAsXG4gICAga2luZDogJ2RlYmF0ZScsXG4gICAga2lja2VyOiAnU3BvbnRhbmVvdXMgVG93bi1IYWxsIERlYmF0ZScsXG4gICAgdGl0bGU6IHBpY2sudGl0bGUsXG4gICAgYm9keTogcGljay5ib2R5LFxuICAgIHRvd25JZDogdG93bi5pZCxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29uc3RpdHV0aW9uYWwnLFxuICAgICAgICBsYWJlbDogJ0RlbGl2ZXIgYSBGaWVyeSBDb25zdGl0dXRpb25hbCBSZWJ1dHRhbCcsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICcrOTUgc2lnbmF0dXJlcyB0byBzcGVjaWFsdHkgY2F1c2UsICs4IFJlcHV0YXRpb24sICsxMCBsb2NhbCBPcHBvc2l0aW9uJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkU2lnbmF0dXJlcyh0b3duLnNwZWNpYWx0eSwgOTUpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VSZXB1dGF0aW9uKDgpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VPcHBvc2l0aW9uKHRvd24uaWQsIDEwKTtcbiAgICAgICAgICByZXR1cm4gYFlvdXIgaW1wYXNzaW9uZWQgcmVidXR0YWwgaW4gJHt0b3duLm5hbWV9IHdvbiBsb3VkIGFwcGxhdXNlIGFuZCBmcmVzaCBzaWduYXR1cmVzIWA7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29hbGl0aW9uJyxcbiAgICAgICAgbGFiZWw6ICdJbnZpdGUgQWxsIFRocmVlIE1vdmVtZW50cyB0byBTaGFyZSB0aGUgUG9kaXVtJyxcbiAgICAgICAgZWZmZWN0SGludDogJys0NSBzaWduYXR1cmVzIHRvIEFMTCAzIGNhdXNlcywgKzkgQ29hbGl0aW9uIFVuaXR5LCAtNCBSZXB1dGF0aW9uJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkQWxsU2lnbmF0dXJlcyg0NSk7XG4gICAgICAgICAgY3R4LmNoYW5nZVVuaXR5KDkpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VSZXB1dGF0aW9uKC00KTtcbiAgICAgICAgICByZXR1cm4gYERlbGVnYXRlcyBmcm9tIGFsbCB0aHJlZSBjYXVzZXMgc3Rvb2QgdG9nZXRoZXIgaW4gJHt0b3duLm5hbWV9LCBzdHJlbmd0aGVuaW5nIENvYWxpdGlvbiBVbml0eS5gO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NhZmVob3VzZScsXG4gICAgICAgIGxhYmVsOiAnQWRqb3VybiBDYWxtbHkgdG8gdGhlIFNlY3JldCBTYWZlaG91c2UnLFxuICAgICAgICBlZmZlY3RIaW50OiAnQWN0aXZhdGVzIFNhZmVob3VzZSBpbiB0b3duLCAtMTYgbG9jYWwgT3Bwb3NpdGlvbiwgKzU1IHNwZWNpYWx0eSBzaWduYXR1cmVzJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguc2V0U2FmZWhvdXNlKHRvd24uaWQsIHRydWUpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VPcHBvc2l0aW9uKHRvd24uaWQsIC0xNik7XG4gICAgICAgICAgY3R4LmFkZFNpZ25hdHVyZXModG93bi5zcGVjaWFsdHksIDU1KTtcbiAgICAgICAgICByZXR1cm4gYE9yZ2FuaXplcnMgc2xpcHBlZCBxdWlldGx5IHRvIHRoZSAke3Rvd24ubmFtZX0gc2FmZWhvdXNlLCBwcmVzZXJ2aW5nIHNhZmV0eSBhbmQgbW9tZW50dW0uYDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIF1cbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQ29hbGl0aW9uU3BsaXRFdmVudChsZWFkaW5nOiBNb3ZlbWVudElkLCBsYWdnaW5nOiBNb3ZlbWVudElkLCB3ZWVrOiBudW1iZXIpOiBHYXpldHRlRXZlbnQge1xuICBjb25zdCBsZWFkTWV0YSA9IE1PVkVNRU5UU1tsZWFkaW5nXTtcbiAgY29uc3QgbGFnTWV0YSA9IE1PVkVNRU5UU1tsYWdnaW5nXTtcbiAgcmV0dXJuIHtcbiAgICBpZDogYHNwbGl0LSR7d2Vla31gLFxuICAgIGtpbmQ6ICdzcGxpdCcsXG4gICAga2lja2VyOiAnQ29hbGl0aW9uIFRlbnNpb24gaW4gdGhlIENvbnZlbnRpb24nLFxuICAgIHRpdGxlOiAnRmFjdGlvbmFsIFNwbGl0IFRocmVhdGVucyB0aGUgQWxsaWFuY2UnLFxuICAgIGJvZHk6IGBXaXRoICR7bGVhZE1ldGEubmFtZX0gc3VyZ2luZyBhaGVhZCB3aGlsZSAke2xhZ01ldGEubmFtZX0gd2FpdHMgZm9yIHNpZ25hdHVyZXMsIHNldmVyYWwgZWRpdG9ycyB0aHJlYXRlbiB0byBicmVhayBmcm9tIHRoZSBqb2ludCBjb252ZW50aW9uIHVubGVzcyBwcmlvcml0aWVzIGFyZSBiYWxhbmNlZC5gLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZWJhbGFuY2UnLFxuICAgICAgICBsYWJlbDogYFBsZWRnZSBGcm9udC1QYWdlIFNwYWNlIHRvICR7bGFnTWV0YS5zaG9ydE5hbWV9YCxcbiAgICAgICAgZWZmZWN0SGludDogYCsxMTAgJHtsYWdNZXRhLnNob3J0TmFtZX0gc2lnbmF0dXJlcywgKzEwIENvYWxpdGlvbiBVbml0eSwgLTQ1ICR7bGVhZE1ldGEuc2hvcnROYW1lfSBzaWduYXR1cmVzYCxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkU2lnbmF0dXJlcyhsYWdnaW5nLCAxMTApO1xuICAgICAgICAgIGN0eC5hZGRTaWduYXR1cmVzKGxlYWRpbmcsIC00NSk7XG4gICAgICAgICAgY3R4LmNoYW5nZVVuaXR5KDEwKTtcbiAgICAgICAgICByZXR1cm4gYEEgc2hhcmVkIGVkaXRvcmlhbCBwbGVkZ2UgaGVhbGVkIHRoZSByaWZ0IGFuZCBib29zdGVkICR7bGFnTWV0YS5zaG9ydE5hbWV9LmA7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncHJlc3NfYWhlYWQnLFxuICAgICAgICBsYWJlbDogYEtlZXAgUHJlc3NpbmcgJHtsZWFkTWV0YS5zaG9ydE5hbWV9IE1vbWVudHVtYCxcbiAgICAgICAgZWZmZWN0SGludDogYCs3NSAke2xlYWRNZXRhLnNob3J0TmFtZX0gc2lnbmF0dXJlcywgLTEyIENvYWxpdGlvbiBVbml0eSwgKzQgUmVwdXRhdGlvbmAsXG4gICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmFkZFNpZ25hdHVyZXMobGVhZGluZywgNzUpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VVbml0eSgtMTIpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VSZXB1dGF0aW9uKDQpO1xuICAgICAgICAgIHJldHVybiBgJHtsZWFkTWV0YS5zaG9ydE5hbWV9IHN1cmdlZCBmb3J3YXJkLCB0aG91Z2ggc29tZSBhbGxpZXMgZ3J1bWJsZWQgYXQgdGhlIGNvbnZlbnRpb24uYDtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdqb2ludF9jaGFydGVyJyxcbiAgICAgICAgbGFiZWw6ICdEcmFmdCBhIEpvaW50IFVuaXR5IFJlc29sdXRpb24nLFxuICAgICAgICBlZmZlY3RIaW50OiAnKzYgQ29hbGl0aW9uIFVuaXR5LCArNSBSZXB1dGF0aW9uLCArMzUgc2lnbmF0dXJlcyB0byBBTEwgY2F1c2VzJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguY2hhbmdlVW5pdHkoNik7XG4gICAgICAgICAgY3R4LmNoYW5nZVJlcHV0YXRpb24oNSk7XG4gICAgICAgICAgY3R4LmFkZEFsbFNpZ25hdHVyZXMoMzUpO1xuICAgICAgICAgIHJldHVybiAnRGVsZWdhdGVzIHJhdGlmaWVkIGEgSm9pbnQgVW5pdHkgUmVzb2x1dGlvbiBrZWVwaW5nIGFsbCB0aHJlZSBzY3JvbGxzIG1vdmluZyB0b2dldGhlci4nO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgXVxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRHdWVzdFNwZWFrZXJFdmVudChtb3Y6IE1vdmVtZW50SWQpOiBHYXpldHRlRXZlbnQge1xuICBjb25zdCBtZXRhID0gTU9WRU1FTlRTW21vdl07XG4gIGNvbnN0IGJvbnVzUmVzID0gbW92ID09PSAnYWJvbGl0aW9uJyA/ICdwcmVzcycgOiBtb3YgPT09ICdzdWZmcmFnZScgPyAnbGVjdHVyZScgOiAncGV0aXRpb24nO1xuICByZXR1cm4ge1xuICAgIGlkOiBgc3BlYWtlci0ke21vdn1gLFxuICAgIGtpbmQ6ICdzcGVha2VyJyxcbiAgICBraWNrZXI6ICdQcm9taW5lbnQgR3Vlc3QgU3BlYWtlciBBcnJpdmVzJyxcbiAgICB0aXRsZTogYCR7bWV0YS5zcGVha2VyTmFtZX0gSm9pbnMgdGhlIENhbXBhaWduIWAsXG4gICAgYm9keTogYEltcHJlc3NlZCBieSB5b3VyIGdyb3dpbmcgJHttZXRhLm5hbWV9IHBldGl0aW9uIHNjcm9sbHMsICR7bWV0YS5zcGVha2VyTmFtZX0gKCR7bWV0YS5zcGVha2VyVGl0bGV9KSBoYXMgYXJyaXZlZCBpbiBOZXcgWW9yayB0byBib2xzdGVyIHlvdXIgY2l2aWMgbmV0d29yayAoJHttZXRhLnNwZWFrZXJCb251c0Rlc2N9KS5gLFxuICAgIG1vdmVtZW50OiBtb3YsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2V4cGFuZF9uZXR3b3JrJyxcbiAgICAgICAgbGFiZWw6IGBFeHBhbmQgV2Vla2x5IENhcGFjaXR5ICgke21ldGEuc3BlYWtlckJvbnVzRGVzY30pYCxcbiAgICAgICAgZWZmZWN0SGludDogYFBlcm1hbmVudGx5IGFkZHMgKzEgd2Vla2x5IHJlc291cmNlICYgKzYgUmVwdXRhdGlvbmAsXG4gICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmdyYW50Qm9udXNSZXNvdXJjZShib251c1Jlcyk7XG4gICAgICAgICAgY3R4LmNoYW5nZVJlcHV0YXRpb24oNik7XG4gICAgICAgICAgcmV0dXJuIGAke21ldGEuc3BlYWtlck5hbWV9IGV4cGFuZGVkIHlvdXIgd2Vla2x5IG9yZ2FuaXppbmcgbmV0d29yayFgO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2dyYW5kX3RvdXInLFxuICAgICAgICBsYWJlbDogJ0hvc3QgYW4gSW1tZWRpYXRlIEdyYW5kIExlY3R1cmUgVG91cicsXG4gICAgICAgIGVmZmVjdEhpbnQ6IGArMTQwICR7bWV0YS5zaG9ydE5hbWV9IHNpZ25hdHVyZXMsICs4IENvYWxpdGlvbiBVbml0eSwgKzEyIEFsYmFueSBPcHBvc2l0aW9uYCxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkU2lnbmF0dXJlcyhtb3YsIDE0MCk7XG4gICAgICAgICAgY3R4LmNoYW5nZVVuaXR5KDgpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VPcHBvc2l0aW9uKCdhbGJhbnknLCAxMik7XG4gICAgICAgICAgcmV0dXJuIGAke21ldGEuc3BlYWtlck5hbWV9J3MgZ3JhbmQgdG91ciBlbGVjdHJpZmllZCBoYWxscyBhY3Jvc3MgTmV3IFlvcmshYDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIF1cbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkRmxvb3JEZWJhdGVFdmVudChtb3Y6IE1vdmVtZW50SWQsIHJlcDogbnVtYmVyLCB1bml0eTogbnVtYmVyKTogR2F6ZXR0ZUV2ZW50IHtcbiAgY29uc3QgbWV0YSA9IE1PVkVNRU5UU1ttb3ZdO1xuICBjb25zdCBzdHJvbmdTdXBwb3J0ID0gcmVwID49IDQ1ICYmIHVuaXR5ID49IDQ1O1xuICByZXR1cm4ge1xuICAgIGlkOiBgZmxvb3ItJHttb3Z9YCxcbiAgICBraW5kOiAnZmxvb3JfZGViYXRlJyxcbiAgICBraWNrZXI6ICdBbGJhbnkgU3RhdGUgTGVnaXNsYXR1cmUgXHUwMEI3IEZsb29yIERlYmF0ZScsXG4gICAgdGl0bGU6IGBWb3RlIG9uIHRoZSAke21ldGEuYmlsbFRpdGxlfWAsXG4gICAgYm9keTogYE92ZXIgMSwwMDAgdmVyaWZpZWQgTmV3IFlvcmsgc2lnbmF0dXJlcyBmb3IgJHttZXRhLm5hbWV9IGhhdmUgYmVlbiBjYXJyaWVkIG9udG8gdGhlIEFzc2VtYmx5IGZsb29yIGluIEFsYmFueSEgTGF3bWFrZXJzIGF3YWl0IHlvdXIgY29hbGl0aW9uJ3MgY2xvc2luZyBhcmd1bWVudC4gKEN1cnJlbnQgUmVwdXRhdGlvbjogJHtyZXB9LCBVbml0eTogJHt1bml0eX0pYCxcbiAgICBtb3ZlbWVudDogbW92LFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtb3JhbF9tYW5kYXRlJyxcbiAgICAgICAgbGFiZWw6ICdQcmVzZW50IHRoZSBQZXRpdGlvbiBTY3JvbGxzIHdpdGggVW5pZmllZCBDb2FsaXRpb24gQmFja2luZycsXG4gICAgICAgIGVmZmVjdEhpbnQ6IHN0cm9uZ1N1cHBvcnRcbiAgICAgICAgICA/IGBQQVNTRVMgJHttZXRhLmJpbGxUaXRsZX0hICgrOCBSZXB1dGF0aW9uLCArMTIgQmFja2xhc2ggT3Bwb3NpdGlvbiBpbiBBbGJhbnkvTllDKWBcbiAgICAgICAgICA6IGBQQVNTRVMgJHttZXRhLmJpbGxUaXRsZX0sIGJ1dCBjb3N0cyAtOCBVbml0eSB0byB3aGlwIHJlbHVjdGFudCB2b3Rlc2AsXG4gICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LnBhc3NCaWxsKG1vdik7XG4gICAgICAgICAgaWYgKHN0cm9uZ1N1cHBvcnQpIHtcbiAgICAgICAgICAgIGN0eC5jaGFuZ2VSZXB1dGF0aW9uKDgpO1xuICAgICAgICAgICAgY3R4LmNoYW5nZU9wcG9zaXRpb24oJ2FsYmFueScsIDEyKTtcbiAgICAgICAgICAgIGN0eC5jaGFuZ2VPcHBvc2l0aW9uKCdueWMnLCAxMCk7XG4gICAgICAgICAgICByZXR1cm4gYFZJQ1RPUlkgSU4gQUxCQU5ZISBUaGUgJHttZXRhLmJpbGxUaXRsZX0gcGFzc2VkIGludG8gbGF3IWA7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGN0eC5jaGFuZ2VVbml0eSgtOCk7XG4gICAgICAgICAgICBjdHguY2hhbmdlT3Bwb3NpdGlvbignYWxiYW55JywgMTQpO1xuICAgICAgICAgICAgcmV0dXJuIGBUaGUgJHttZXRhLmJpbGxUaXRsZX0gc3F1ZWFrZWQgdGhyb3VnaCB0aGUgQXNzZW1ibHkgYWZ0ZXIgaW50ZW5zZSBmbG9vciBiYXJnYWluaW5nIWA7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2JpcGFydGlzYW5fYW1lbmRtZW50JyxcbiAgICAgICAgbGFiZWw6ICdPZmZlciBhIFByYWdtYXRpYyBDaXZpYyBDb21wcm9taXNlIENsYXVzZScsXG4gICAgICAgIGVmZmVjdEhpbnQ6IGBQQVNTRVMgJHttZXRhLmJpbGxUaXRsZX0sIC0xMCBzdGF0ZXdpZGUgT3Bwb3NpdGlvbiwgKzUgVW5pdHksIC00IFJlcHV0YXRpb25gLFxuICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5wYXNzQmlsbChtb3YpO1xuICAgICAgICAgIGN0eC5jaGFuZ2VPcHBvc2l0aW9uKCdhbGwnLCAtMTApO1xuICAgICAgICAgIGN0eC5jaGFuZ2VVbml0eSg1KTtcbiAgICAgICAgICBjdHguY2hhbmdlUmVwdXRhdGlvbigtNCk7XG4gICAgICAgICAgcmV0dXJuIGBUaGUgJHttZXRhLmJpbGxUaXRsZX0gcGFzc2VkIHdpdGggYnJvYWQgYmFja2luZywgY2FsbWluZyBiYWNrbGFzaCBhY3Jvc3MgTmV3IFlvcmshYDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIF1cbiAgfTtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBNT1ZFTUVOVFMgfSBmcm9tICcuLi9kYXRhL2NhbXBhaWduRGF0YSc7XG5pbXBvcnQgeyBDYW1wYWlnbkVuZ2luZSB9IGZyb20gJy4uL3N5c3RlbXMvQ2FtcGFpZ25FbmdpbmUnO1xuaW1wb3J0IHsgQ2FtcGFpZ25TbmFwc2hvdCwgVG93bklkLCBXZWVrUmVzb2x1dGlvblBvcHVwIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgVG93blZpc3VhbCB7XG4gIGlkOiBUb3duSWQ7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgZ2xvd1Jpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHNlbGVjdFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIG9wcFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHBpblNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBsYW50ZXJuU3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHBpcENvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmFzZVk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBlbmdpbmUhOiBDYW1wYWlnbkVuZ2luZTtcbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdlYXRoZXJHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjb3VyaWVyRG90R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdG93blZpc3VhbHM6IFBhcnRpYWw8UmVjb3JkPFRvd25JZCwgVG93blZpc3VhbD4+ID0ge307XG4gIHByaXZhdGUgbWFwQm91bmRzID0geyB4OiAwLCB5OiAwLCB3OiAxMjgwLCBoOiA3MjAgfTtcbiAgcHJpdmF0ZSBlbGFwc2VkID0gMDtcbiAgcHJpdmF0ZSBsYXRlc3RTbmFwc2hvdDogQ2FtcGFpZ25TbmFwc2hvdCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uU3RhdGVCb3VuZD86IChzbmFwOiBDYW1wYWlnblNuYXBzaG90KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uV2Vla0JvdW5kPzogKHBvcHVwczogV2Vla1Jlc29sdXRpb25Qb3B1cFtdKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uUmVzaXplQm91bmQ/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZEVuZ2luZShlbmdpbmU6IENhbXBhaWduRW5naW5lKTogdm9pZCB7XG4gICAgdGhpcy5lbmdpbmUgPSBlbmdpbmU7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ255X21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvbnlfbWFwXzE4NDBzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndG93bl9waW4nLCAnYXNzZXRzL3Nwcml0ZXMvdG93bl9oYWxsX3Bpbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NhZmVob3VzZV9sYW50ZXJuJywgJ2Fzc2V0cy9zcHJpdGVzL3NhZmVob3VzZV9sYW50ZXJuLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRvd25WaXN1YWxzID0ge307XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgcGFyY2htZW50IG1hcFxuICAgIHRoaXMubWFwSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbnlfbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIEdyYXBoaWNzIGxheWVycyBmb3Igcm91dGVzLCBhbmltYXRlZCBjb3VyaWVycywgYW5kIHdlYXRoZXIgc3F1YWxsc1xuICAgIHRoaXMucm91dGVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5jb3VyaWVyRG90R3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMud2VhdGhlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIDMuIENyZWF0ZSBpbnRlcmFjdGl2ZSB0b3duLWhhbGwgcGluc1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLmVuZ2luZS5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMubGF0ZXN0U25hcHNob3QgPSBzbmFwO1xuXG4gICAgZm9yIChjb25zdCB0b3duIG9mIE9iamVjdC52YWx1ZXMoc25hcC50b3ducykpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMCk7XG5cbiAgICAgIGNvbnN0IGdsb3dSaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDQsIDM0LCAweGQ3YTk0ZiwgMC4yOCk7XG4gICAgICBjb25zdCBvcHBSaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDQsIDM4LCAweDljMmIyMywgMCkuc2V0U3Ryb2tlU3R5bGUoMywgMHg5YzJiMjMsIDApO1xuICAgICAgY29uc3Qgc2VsZWN0UmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCA0LCA0MiwgMHhmZGY3ZWIsIDApLnNldFN0cm9rZVN0eWxlKDMsIDB4YjM4NjM3LCAwKTtcblxuICAgICAgY29uc3QgcGluU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTEwLCAndG93bl9waW4nKS5zZXREaXNwbGF5U2l6ZSg1NCwgNTQpO1xuICAgICAgY29uc3QgbGFudGVyblNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgyNCwgLTE4LCAnc2FmZWhvdXNlX2xhbnRlcm4nKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoMjgsIDI4KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDI2LCAxMTgsIDIyLCAweDI0MWMxNSwgMC44NilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhjZmEwNDgsIDAuOSk7XG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyNiwgdG93bi5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmOGYwZGYnXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCBiYWRnZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA0NCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2Y3ZDk4YicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgzNiwgMjgsIDIxLCAwLjg1KScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAxIH1cbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb25zdCBwaXBDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgLTQwKTtcblxuICAgICAgY29udGFpbmVyLmFkZChbZ2xvd1JpbmcsIG9wcFJpbmcsIHNlbGVjdFJpbmcsIHBpblNwcml0ZSwgbGFudGVyblNwcml0ZSwgbGFiZWxCZywgbGFiZWxUZXh0LCBiYWRnZVRleHQsIHBpcENvbnRhaW5lcl0pO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMCwgMCwgNDQpLCBQaGFzZXIuR2VvbS5DaXJjbGUuQ29udGFpbnMpO1xuICAgICAgaWYgKGNvbnRhaW5lci5pbnB1dCkgY29udGFpbmVyLmlucHV0LmN1cnNvciA9ICdwb2ludGVyJztcblxuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0VG93bih0b3duLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnRvd25WaXN1YWxzW3Rvd24uaWRdID0ge1xuICAgICAgICBpZDogdG93bi5pZCxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBnbG93UmluZyxcbiAgICAgICAgc2VsZWN0UmluZyxcbiAgICAgICAgb3BwUmluZyxcbiAgICAgICAgcGluU3ByaXRlLFxuICAgICAgICBsYW50ZXJuU3ByaXRlLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIGJhZGdlVGV4dCxcbiAgICAgICAgcGlwQ29udGFpbmVyLFxuICAgICAgICBiYXNlWTogMFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyA0LiBCaW5kIGVuZ2luZSAmIHJlc2l6ZSBsaXN0ZW5lcnMgKGNsZWFudXAgb24gc2h1dGRvd24pXG4gICAgdGhpcy5vblN0YXRlQm91bmQgPSAobmV4dFNuYXA6IENhbXBhaWduU25hcHNob3QpID0+IHtcbiAgICAgIHRoaXMubGF0ZXN0U25hcHNob3QgPSBuZXh0U25hcDtcbiAgICAgIHRoaXMucmVmcmVzaFRvd25WaXN1YWxzKCk7XG4gICAgfTtcbiAgICB0aGlzLm9uV2Vla0JvdW5kID0gKHBvcHVwczogV2Vla1Jlc29sdXRpb25Qb3B1cFtdKSA9PiB7XG4gICAgICB0aGlzLnNwYXduUmVzb2x1dGlvblBvcHVwcyhwb3B1cHMpO1xuICAgIH07XG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG5cbiAgICB0aGlzLmVuZ2luZS5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5vblN0YXRlQm91bmQpO1xuICAgIHRoaXMuZW5naW5lLm9uKCd3ZWVrUmVzb2x2ZWQnLCB0aGlzLm9uV2Vla0JvdW5kKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZShQaGFzZXIuU2NlbmVzLkV2ZW50cy5TSFVURE9XTiwgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMub25TdGF0ZUJvdW5kKSB0aGlzLmVuZ2luZS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMub25TdGF0ZUJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uV2Vla0JvdW5kKSB0aGlzLmVuZ2luZS5vZmYoJ3dlZWtSZXNvbHZlZCcsIHRoaXMub25XZWVrQm91bmQpO1xuICAgICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dFNjZW5lKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlZnJlc2hUb3duVmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5tYXBJbWFnZSkgcmV0dXJuO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgY2xlYW5seSB3aGlsZSBrZWVwaW5nIE5ZIGNvcnJpZG9yIGNlbnRlcmVkXG4gICAgY29uc3QgdGV4VyA9IDIwNDg7XG4gICAgY29uc3QgdGV4SCA9IDEwMjQ7XG4gICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCh3aWR0aCAvIHRleFcsIGhlaWdodCAvIHRleEgpICogMS4wNjtcbiAgICBjb25zdCBkcmF3VyA9IHRleFcgKiBzY2FsZTtcbiAgICBjb25zdCBkcmF3SCA9IHRleEggKiBzY2FsZTtcblxuICAgIC8vIFNoaWZ0IHNsaWdodGx5IGxlZnQgb24gd2lkZSBkZXNrdG9wIHNvIHJpZ2h0IFRvd24gRGlzcGF0Y2ggRHJhd2VyIGRvZXNuJ3QgY292ZXIgQWxiYW55L05ZQyxcbiAgICAvLyBjbGFtcGVkIHNvIHRoZSBtYXAgYWx3YXlzIGNvdmVycyBib3RoIGxlZnQgYW5kIHJpZ2h0IHZpZXdwb3J0IGVkZ2VzLlxuICAgIGNvbnN0IG1heFNoaWZ0ID0gTWF0aC5tYXgoMCwgKGRyYXdXIC0gd2lkdGgpICogMC41KTtcbiAgICBjb25zdCBkZXNpcmVkU2hpZnQgPSB3aWR0aCA+PSA5MDAgPyB3aWR0aCAqIDAuMDU1IDogd2lkdGggKiAwLjAyNTtcbiAgICBjb25zdCBvZmZzZXRYID0gLU1hdGgubWluKG1heFNoaWZ0LCBkZXNpcmVkU2hpZnQpO1xuICAgIGNvbnN0IGN4ID0gd2lkdGggKiAwLjUgKyBvZmZzZXRYO1xuICAgIGNvbnN0IGN5ID0gaGVpZ2h0ICogMC41O1xuXG4gICAgdGhpcy5tYXBJbWFnZS5zZXRQb3NpdGlvbihjeCwgY3kpLnNldERpc3BsYXlTaXplKGRyYXdXLCBkcmF3SCk7XG4gICAgdGhpcy5tYXBCb3VuZHMgPSB7XG4gICAgICB4OiBjeCAtIGRyYXdXICogMC41LFxuICAgICAgeTogY3kgLSBkcmF3SCAqIDAuNSxcbiAgICAgIHc6IGRyYXdXLFxuICAgICAgaDogZHJhd0hcbiAgICB9O1xuXG4gICAgY29uc3QgcGluU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih3aWR0aCwgaGVpZ2h0KSAvIDcyMCwgMC43MiwgMS4wNSk7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMubGF0ZXN0U25hcHNob3QgPz8gdGhpcy5lbmdpbmUuZ2V0U25hcHNob3QoKTtcblxuICAgIGZvciAoY29uc3QgdG93biBvZiBPYmplY3QudmFsdWVzKHNuYXAudG93bnMpKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnRvd25WaXN1YWxzW3Rvd24uaWRdO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ub3JtVG9Xb3JsZCh0b3duLnhOb3JtLCB0b3duLnlOb3JtKTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KS5zZXRTY2FsZShwaW5TY2FsZSk7XG4gICAgICB2aXMuYmFzZVkgPSBwb3MueTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG5vcm1Ub1dvcmxkKHhOb3JtOiBudW1iZXIsIHlOb3JtOiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcEJvdW5kcy54ICsgeE5vcm0gKiB0aGlzLm1hcEJvdW5kcy53LFxuICAgICAgeTogdGhpcy5tYXBCb3VuZHMueSArIHlOb3JtICogdGhpcy5tYXBCb3VuZHMuaFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hUb3duVmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5sYXRlc3RTbmFwc2hvdDtcbiAgICBpZiAoIXNuYXApIHJldHVybjtcblxuICAgIGZvciAoY29uc3QgdG93biBvZiBPYmplY3QudmFsdWVzKHNuYXAudG93bnMpKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnRvd25WaXN1YWxzW3Rvd24uaWRdO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gc25hcC5zZWxlY3RlZFRvd25JZCA9PT0gdG93bi5pZCAmJiBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgICAgdmlzLnNlbGVjdFJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhmN2Q5OGIsIGlzU2VsZWN0ZWQgPyAxIDogMCk7XG5cbiAgICAgIGNvbnN0IGhpZ2hPcHAgPSB0b3duLm9wcG9zaXRpb24gPj0gNTU7XG4gICAgICB2aXMub3BwUmluZy5zZXRTdHJva2VTdHlsZSgzLCAweDljMmIyMywgaGlnaE9wcCA/IDAuOSA6IDApO1xuICAgICAgdmlzLmxhbnRlcm5TcHJpdGUuc2V0VmlzaWJsZSh0b3duLnNhZmVob3VzZUFjdGl2ZSk7XG5cbiAgICAgIC8vIFVwZGF0ZSBzdGF0dXMgYmFkZ2VcbiAgICAgIGlmICh0b3duLnJpdmFsUGFtcGhsZXRBY3RpdmUpIHtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KCchIFJpdmFsIFBhbXBobGV0cycpLnNldENvbG9yKCcjZmY5ZDk0Jykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAodG93bi5sb2NhbEFsbGlhbmNlQWN0aXZlKSB7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dCgnXHUyNjA1IExvY2FsIEFsbGlhbmNlJykuc2V0Q29sb3IoJyNmN2Q5OGInKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIGlmIChoaWdoT3BwICYmICF0b3duLnNhZmVob3VzZUFjdGl2ZSkge1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoYE9wcG9zaXRpb24gJHt0b3duLm9wcG9zaXRpb259JWApLnNldENvbG9yKCcjZmZiNWFkJykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgYXNzaWduZWQgcmVzb3VyY2UgcGlwcyBhYm92ZSBwaW5cbiAgICAgIHZpcy5waXBDb250YWluZXIucmVtb3ZlQWxsKHRydWUpO1xuICAgICAgY29uc3QgY291bnQgPSB0b3duLmFzc2lnbm1lbnRzLmxlbmd0aDtcbiAgICAgIGlmIChjb3VudCA+IDApIHtcbiAgICAgICAgY29uc3Qgc3BhY2luZyA9IDE2O1xuICAgICAgICBjb25zdCBzdGFydFggPSAtKChjb3VudCAtIDEpICogc3BhY2luZykgKiAwLjU7XG4gICAgICAgIHRvd24uYXNzaWdubWVudHMuZm9yRWFjaCgoYXNnLCBpZHgpID0+IHtcbiAgICAgICAgICBjb25zdCBjb2xvciA9IE1PVkVNRU5UU1thc2cubW92ZW1lbnRdLmNvbG9ySW50O1xuICAgICAgICAgIGNvbnN0IHBpcCA9IHRoaXMuYWRkLmNpcmNsZShzdGFydFggKyBpZHggKiBzcGFjaW5nLCAwLCA2LjUsIGNvbG9yLCAxKS5zZXRTdHJva2VTdHlsZSgxLjgsIDB4ZmFmMmUyLCAxKTtcbiAgICAgICAgICB2aXMucGlwQ29udGFpbmVyLmFkZChwaXApO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduUmVzb2x1dGlvblBvcHVwcyhwb3B1cHM6IFdlZWtSZXNvbHV0aW9uUG9wdXBbXSk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLmxhdGVzdFNuYXBzaG90O1xuICAgIGlmICghc25hcCkgcmV0dXJuO1xuXG4gICAgcG9wdXBzLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgdG93biA9IHNuYXAudG93bnNbcC50b3duSWRdO1xuICAgICAgaWYgKCF0b3duKSByZXR1cm47XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm5vcm1Ub1dvcmxkKHRvd24ueE5vcm0sIHRvd24ueU5vcm0pO1xuICAgICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQocG9zLngsIHBvcy55IC0gNDQgLSBpZHggKiA2LCBwLnRleHQsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZkZjdlYicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBwLmNvbG9yLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9XG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgyNSk7XG5cbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgICAgeTogdHh0LnkgLSA1MixcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIGR1cmF0aW9uOiAxNzUwLFxuICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KClcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGRlbHRhICogMC4wMDE7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMubGF0ZXN0U25hcHNob3Q7XG4gICAgaWYgKCFzbmFwKSByZXR1cm47XG5cbiAgICAvLyAxLiBBbmltYXRlIGdsb3dpbmcgdG93bi1oYWxsIHBpbnNcbiAgICBmb3IgKGNvbnN0IHRvd24gb2YgT2JqZWN0LnZhbHVlcyhzbmFwLnRvd25zKSkge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy50b3duVmlzdWFsc1t0b3duLmlkXTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC4yMiArIDAuMTQgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjYgKyB0b3duLnhOb3JtICogOCk7XG4gICAgICB2aXMuZ2xvd1Jpbmcuc2V0QWxwaGEodG93bi5sb2NhbEFsbGlhbmNlQWN0aXZlID8gcHVsc2UgKyAwLjI1IDogcHVsc2UpO1xuICAgICAgdmlzLmdsb3dSaW5nLnNldEZpbGxTdHlsZSh0b3duLmxvY2FsQWxsaWFuY2VBY3RpdmUgPyAweGYyYzE0ZSA6IDB4ZDdhOTRmLCAxKTtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDIuMSArIHRvd24ueU5vcm0gKiAxMCkgKiAyLjI7XG4gICAgICB2aXMucGluU3ByaXRlLnNldFkoLTEwICsgYm9iKTtcbiAgICB9XG5cbiAgICAvLyAyLiBSZW5kZXIgY291cmllciByb3V0ZXMsIGFsbGlhbmNlIGFyY3MsIGNvZGVkIGNvdXJpZXIgZGFzaGVzLCBhbmQgd2VhdGhlciBzcXVhbGxzXG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgdGhpcy5jb3VyaWVyRG90R3JhcGhpY3MuY2xlYXIoKTtcbiAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiBzbmFwLnJvdXRlcykge1xuICAgICAgY29uc3QgYSA9IHRoaXMubm9ybVRvV29ybGQoc25hcC50b3duc1tyb3V0ZS5mcm9tXS54Tm9ybSwgc25hcC50b3duc1tyb3V0ZS5mcm9tXS55Tm9ybSk7XG4gICAgICBjb25zdCBiID0gdGhpcy5ub3JtVG9Xb3JsZChzbmFwLnRvd25zW3JvdXRlLnRvXS54Tm9ybSwgc25hcC50b3duc1tyb3V0ZS50b10ueU5vcm0pO1xuXG4gICAgICAvLyBCYXNlIGluayBjb3VyaWVyIHJvdXRlXG4gICAgICBpZiAocm91dGUuY29kZWRDb3VyaWVyKSB7XG4gICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUoNC41LCAweGQ3YTk0ZiwgMC45NSk7XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUodGhpcy5yb3V0ZUdyYXBoaWNzLCBhLngsIGEueSwgYi54LCBiLnksIDEyLCA4KTtcbiAgICAgIH0gZWxzZSBpZiAocm91dGUuYWxsaWFuY2VGbG93QWN0aXZlKSB7XG4gICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUoNCwgMHhjZjliM2EsIDAuODUpO1xuICAgICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZUJldHdlZW4oYS54LCBhLnksIGIueCwgYi55KTtcbiAgICAgIH0gZWxzZSBpZiAocm91dGUud2VhdGhlckRlbGF5ZWQpIHtcbiAgICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmxpbmVTdHlsZSgzLCAweDRkNjI3OCwgMC43KTtcbiAgICAgICAgdGhpcy5kcmF3RGFzaGVkTGluZSh0aGlzLnJvdXRlR3JhcGhpY3MsIGEueCwgYS55LCBiLngsIGIueSwgNiwgOCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZVN0eWxlKDIuNSwgMHg0YTM5MjksIDAuNTUpO1xuICAgICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZUJldHdlZW4oYS54LCBhLnksIGIueCwgYi55KTtcbiAgICAgIH1cblxuICAgICAgLy8gQW5pbWF0ZWQgY291cmllciBwdWxzZSBhbG9uZyBhY3RpdmUgYWxsaWFuY2Ugb3IgY29kZWQgcm91dGVzXG4gICAgICBpZiAocm91dGUuYWxsaWFuY2VGbG93QWN0aXZlIHx8IHJvdXRlLmNvZGVkQ291cmllcikge1xuICAgICAgICBjb25zdCB0ID0gKHRoaXMuZWxhcHNlZCAqIDAuNDIgKyAocm91dGUuaWQuY2hhckNvZGVBdCgwKSAlIDUpICogMC4xOSkgJSAxO1xuICAgICAgICBjb25zdCBjeCA9IFBoYXNlci5NYXRoLkxpbmVhcihhLngsIGIueCwgdCk7XG4gICAgICAgIGNvbnN0IGN5ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueSwgYi55LCB0KTtcbiAgICAgICAgdGhpcy5jb3VyaWVyRG90R3JhcGhpY3MuZmlsbFN0eWxlKHJvdXRlLmNvZGVkQ291cmllciA/IDB4ZmZmM2M0IDogMHhkN2E5NGYsIDAuOTUpO1xuICAgICAgICB0aGlzLmNvdXJpZXJEb3RHcmFwaGljcy5maWxsQ2lyY2xlKGN4LCBjeSwgNC41KTtcbiAgICAgICAgdGhpcy5jb3VyaWVyRG90R3JhcGhpY3MubGluZVN0eWxlKDEuNSwgMHgyNDFjMTUsIDAuOSk7XG4gICAgICAgIHRoaXMuY291cmllckRvdEdyYXBoaWNzLnN0cm9rZUNpcmNsZShjeCwgY3ksIDQuNSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFdlYXRoZXIgZGVsYXkgc3Rvcm0gc3F1YWxsIGFuaW1hdGlvblxuICAgICAgaWYgKHJvdXRlLndlYXRoZXJEZWxheWVkKSB7XG4gICAgICAgIGNvbnN0IG14ID0gKGEueCArIGIueCkgKiAwLjU7XG4gICAgICAgIGNvbnN0IG15ID0gKGEueSArIGIueSkgKiAwLjU7XG4gICAgICAgIGNvbnN0IGRyaWZ0ID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi4yKSAqIDU7XG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmZpbGxTdHlsZSgweDRiNWQ2ZSwgMC40NSk7XG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmZpbGxFbGxpcHNlKG14ICsgZHJpZnQsIG15IC0gNCwgNDYsIDIyKTtcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MuZmlsbEVsbGlwc2UobXggKyBkcmlmdCAtIDE0LCBteSArIDIsIDMwLCAxNik7XG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmZpbGxFbGxpcHNlKG14ICsgZHJpZnQgKyAxNCwgbXkgKyAyLCAzMCwgMTYpO1xuICAgICAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5saW5lU3R5bGUoMS41LCAweGRjZTdmMiwgMC43NSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAtMTsgaSA8PSAxOyBpKyspIHtcbiAgICAgICAgICBjb25zdCByeCA9IG14ICsgZHJpZnQgKyBpICogMTA7XG4gICAgICAgICAgY29uc3QgcnkgPSBteSArIDggKyAoKHRoaXMuZWxhcHNlZCAqIDI0ICsgaSAqIDUpICUgMTApO1xuICAgICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmxpbmVCZXR3ZWVuKHJ4LCByeSwgcnggLSAzLCByeSArIDYpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkTGluZShcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgeDE6IG51bWJlcixcbiAgICB5MTogbnVtYmVyLFxuICAgIHgyOiBudW1iZXIsXG4gICAgeTI6IG51bWJlcixcbiAgICBkYXNoTGVuOiBudW1iZXIsXG4gICAgZ2FwTGVuOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZHggPSB4MiAtIHgxO1xuICAgIGNvbnN0IGR5ID0geTIgLSB5MTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgIGlmIChkaXN0IDwgMSkgcmV0dXJuO1xuICAgIGNvbnN0IHV4ID0gZHggLyBkaXN0O1xuICAgIGNvbnN0IHV5ID0gZHkgLyBkaXN0O1xuICAgIGxldCBkID0gMDtcbiAgICB3aGlsZSAoZCA8IGRpc3QpIHtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGQgKyBkYXNoTGVuLCBkaXN0KTtcbiAgICAgIGcubGluZUJldHdlZW4oeDEgKyB1eCAqIGQsIHkxICsgdXkgKiBkLCB4MSArIHV4ICogZW5kLCB5MSArIHV5ICogZW5kKTtcbiAgICAgIGQgKz0gZGFzaExlbiArIGdhcExlbjtcbiAgICB9XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeE5hbWUgPVxuICB8ICdwcmVzc19jbGFjaydcbiAgfCAncXVpbGxfcnVzdGxlJ1xuICB8ICdnYXZlbF9zdHJpa2UnXG4gIHwgJ3NlYWxfc3RhbXAnXG4gIHwgJ2Nyb3dkX2NoZWVyJ1xuICB8ICdjcm93ZF9tdXJtdXInXG4gIHwgJ2JlbGxfY2hpbWUnXG4gIHwgJ3N0b3JtX3dpbmQnO1xuXG5leHBvcnQgY2xhc3MgQXVkaW9TeXN0ZW0ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjI4LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjU1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdpbmtfc2VudGltZW50c19tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDYwXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgYmdtX3BhcmxvcjogJ2Fzc2V0cy9hdWRpby9iZ21fcGFybG9yLm1wMycsXG4gICAgICBwcmVzc19jbGFjazogJ2Fzc2V0cy9hdWRpby9wcmVzc19jbGFjay53YXYnLFxuICAgICAgcXVpbGxfcnVzdGxlOiAnYXNzZXRzL2F1ZGlvL3F1aWxsX3J1c3RsZS53YXYnLFxuICAgICAgZ2F2ZWxfc3RyaWtlOiAnYXNzZXRzL2F1ZGlvL2dhdmVsX3N0cmlrZS53YXYnLFxuICAgICAgc2VhbF9zdGFtcDogJ2Fzc2V0cy9hdWRpby9zZWFsX3N0YW1wLndhdicsXG4gICAgICBjcm93ZF9jaGVlcjogJ2Fzc2V0cy9hdWRpby9jcm93ZF9jaGVlci53YXYnLFxuICAgICAgY3Jvd2RfbXVybXVyOiAnYXNzZXRzL2F1ZGlvL2Nyb3dkX211cm11ci53YXYnLFxuICAgICAgYmVsbF9jaGltZTogJ2Fzc2V0cy9hdWRpby9iZWxsX2NoaW1lLndhdicsXG4gICAgICBzdG9ybV93aW5kOiAnYXNzZXRzL2F1ZGlvL3N0b3JtX3dpbmQud2F2J1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ21fcGFybG9yJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMjgsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KHNmeDogU2Z4TmFtZSwgdm9sdW1lID0gMC42KTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KHNmeCwgeyB2b2x1bWUsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBidWlsZENvYWxpdGlvblNwbGl0RXZlbnQsXG4gIGJ1aWxkRmxvb3JEZWJhdGVFdmVudCxcbiAgYnVpbGRHdWVzdFNwZWFrZXJFdmVudCxcbiAgYnVpbGRTcG9udGFuZW91c0RlYmF0ZSxcbiAgY3JlYXRlSW5pdGlhbFJvdXRlcyxcbiAgY3JlYXRlSW5pdGlhbFRvd25zLFxuICBNT1ZFTUVOVF9PUkRFUixcbiAgTU9WRU1FTlRTXG59IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7XG4gIEJpbGxTdGF0ZSxcbiAgQ2FtcGFpZ25TbmFwc2hvdCxcbiAgRXZlbnRFZmZlY3RDb250ZXh0LFxuICBHYXpldHRlRXZlbnQsXG4gIE1vdmVtZW50SWQsXG4gIFJlc291cmNlVHlwZSxcbiAgUm91dGVTdGF0ZSxcbiAgU2NyZWVuU3RhdGUsXG4gIFRvd25JZCxcbiAgVG93blN0YXRlLFxuICBXZWVrUmVzb2x1dGlvblBvcHVwXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBFbmdpbmVFdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IChzbmFwc2hvdDogQ2FtcGFpZ25TbmFwc2hvdCkgPT4gdm9pZDtcbiAgd2Vla1Jlc29sdmVkOiAocG9wdXBzOiBXZWVrUmVzb2x1dGlvblBvcHVwW10pID0+IHZvaWQ7XG4gIHNmeDogKG5hbWU6ICdwcmVzc19jbGFjaycgfCAncXVpbGxfcnVzdGxlJyB8ICdnYXZlbF9zdHJpa2UnIHwgJ3NlYWxfc3RhbXAnIHwgJ2Nyb3dkX2NoZWVyJyB8ICdjcm93ZF9tdXJtdXInIHwgJ2JlbGxfY2hpbWUnIHwgJ3N0b3JtX3dpbmQnKSA9PiB2b2lkO1xufVxuXG5jb25zdCBCSUxMX1RBUkdFVCA9IDEwMDA7XG5jb25zdCBNQVhfV0VFS1MgPSAxMjtcblxuZXhwb3J0IGNsYXNzIENhbXBhaWduRW5naW5lIGV4dGVuZHMgRXZlbnRFbWl0dGVyPEVuZ2luZUV2ZW50cz4ge1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwcml2YXRlIHdlZWsgPSAxO1xuICBwcml2YXRlIHJlcHV0YXRpb24gPSA2ODtcbiAgcHJpdmF0ZSB1bml0eSA9IDcyO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSB2aWN0b3J5ID0gZmFsc2U7XG4gIHByaXZhdGUgZW5kUmVhc29uID0gJyc7XG4gIHByaXZhdGUgc2VsZWN0ZWRUb3duSWQ6IFRvd25JZCB8IG51bGwgPSAnc2VuZWNhX2ZhbGxzJztcbiAgcHJpdmF0ZSBzZWxlY3RlZE1vdmVtZW50OiBNb3ZlbWVudElkID0gJ3N1ZmZyYWdlJztcbiAgcHJpdmF0ZSByZXNvdXJjZXNNYXg6IFJlY29yZDxSZXNvdXJjZVR5cGUsIG51bWJlcj4gPSB7IHByZXNzOiAyLCBsZWN0dXJlOiAyLCBwZXRpdGlvbjogMiB9O1xuICBwcml2YXRlIHJlc291cmNlc0xlZnQ6IFJlY29yZDxSZXNvdXJjZVR5cGUsIG51bWJlcj4gPSB7IHByZXNzOiAyLCBsZWN0dXJlOiAyLCBwZXRpdGlvbjogMiB9O1xuICBwcml2YXRlIGNvZGVkQ291cmllcnNNYXggPSAyO1xuICBwcml2YXRlIHRvd25zOiBSZWNvcmQ8VG93bklkLCBUb3duU3RhdGU+ID0gY3JlYXRlSW5pdGlhbFRvd25zKCk7XG4gIHByaXZhdGUgcm91dGVzOiBSb3V0ZVN0YXRlW10gPSBjcmVhdGVJbml0aWFsUm91dGVzKCk7XG4gIHByaXZhdGUgYmlsbHM6IFJlY29yZDxNb3ZlbWVudElkLCBCaWxsU3RhdGU+ID0gdGhpcy5jcmVhdGVJbml0aWFsQmlsbHMoKTtcbiAgcHJpdmF0ZSBldmVudFF1ZXVlOiBHYXpldHRlRXZlbnRbXSA9IFtdO1xuICBwcml2YXRlIGFjdGl2ZUV2ZW50OiBHYXpldHRlRXZlbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0aWNrZXJNZXNzYWdlID1cbiAgICAnU2VsZWN0IGFueSBnbG93aW5nIHRvd24taGFsbCBwaW4gdG8gYWxsb2NhdGUgUHJlc3NlcywgTGVjdHVyZXMsIGFuZCBQZXRpdGlvbnMuIFBhaXIgbW92ZW1lbnRzIHRvIGZvcm0gQWxsaWFuY2VzISc7XG4gIHByaXZhdGUgYWxsaWFuY2VzVGhpc1dlZWsgPSAwO1xuICBwcml2YXRlIG5leHRBc3NpZ25TZXEgPSAxO1xuICBwcml2YXRlIHJuZ1NlZWQgPSAxODQ4O1xuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbEJpbGxzKCk6IFJlY29yZDxNb3ZlbWVudElkLCBCaWxsU3RhdGU+IHtcbiAgICByZXR1cm4ge1xuICAgICAgYWJvbGl0aW9uOiB7IG1vdmVtZW50OiAnYWJvbGl0aW9uJywgc2lnbmF0dXJlczogMTIwLCB0YXJnZXQ6IEJJTExfVEFSR0VULCBwYXNzZWQ6IGZhbHNlLCBkZWJhdGVQZW5kaW5nOiBmYWxzZSwgc3BlYWtlclVubG9ja2VkOiBmYWxzZSB9LFxuICAgICAgc3VmZnJhZ2U6IHsgbW92ZW1lbnQ6ICdzdWZmcmFnZScsIHNpZ25hdHVyZXM6IDEyMCwgdGFyZ2V0OiBCSUxMX1RBUkdFVCwgcGFzc2VkOiBmYWxzZSwgZGViYXRlUGVuZGluZzogZmFsc2UsIHNwZWFrZXJVbmxvY2tlZDogZmFsc2UgfSxcbiAgICAgIHNjaG9vbGluZzogeyBtb3ZlbWVudDogJ3NjaG9vbGluZycsIHNpZ25hdHVyZXM6IDEyMCwgdGFyZ2V0OiBCSUxMX1RBUkdFVCwgcGFzc2VkOiBmYWxzZSwgZGViYXRlUGVuZGluZzogZmFsc2UsIHNwZWFrZXJVbmxvY2tlZDogZmFsc2UgfVxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICB0aGlzLnJuZ1NlZWQgPSAodGhpcy5ybmdTZWVkICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1NlZWQgLyAweGZmZmZmZmZmO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3Q2FtcGFpZ24oKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy53ZWVrID0gMTtcbiAgICB0aGlzLnJlcHV0YXRpb24gPSA2ODtcbiAgICB0aGlzLnVuaXR5ID0gNzI7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgdGhpcy5lbmRSZWFzb24gPSAnJztcbiAgICB0aGlzLnNlbGVjdGVkVG93bklkID0gJ3NlbmVjYV9mYWxscyc7XG4gICAgdGhpcy5zZWxlY3RlZE1vdmVtZW50ID0gJ3N1ZmZyYWdlJztcbiAgICB0aGlzLnJlc291cmNlc01heCA9IHsgcHJlc3M6IDIsIGxlY3R1cmU6IDIsIHBldGl0aW9uOiAyIH07XG4gICAgdGhpcy5yZXNvdXJjZXNMZWZ0ID0geyBwcmVzczogMiwgbGVjdHVyZTogMiwgcGV0aXRpb246IDIgfTtcbiAgICB0aGlzLmNvZGVkQ291cmllcnNNYXggPSAyO1xuICAgIHRoaXMudG93bnMgPSBjcmVhdGVJbml0aWFsVG93bnMoKTtcbiAgICB0aGlzLnJvdXRlcyA9IGNyZWF0ZUluaXRpYWxSb3V0ZXMoKTtcbiAgICB0aGlzLmJpbGxzID0gdGhpcy5jcmVhdGVJbml0aWFsQmlsbHMoKTtcbiAgICB0aGlzLmV2ZW50UXVldWUgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLmFsbGlhbmNlc1RoaXNXZWVrID0gMDtcbiAgICB0aGlzLnJuZ1NlZWQgPSAxODQ4O1xuICAgIHRoaXMudGlja2VyTWVzc2FnZSA9XG4gICAgICAnV2VlayAxIG9wZW5zIGluIEFsYmFueSEgVGFwIGFueSB0b3duIHBpbiB0byBhbGxvY2F0ZSBQcmludGluZyBQcmVzc2VzLCBMZWN0dXJlIEhhbGxzLCBhbmQgUGV0aXRpb24gRHJpdmVzLic7XG4gICAgdGhpcy5yZWNvbXB1dGVMaXZlQWxsaWFuY2VzKCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbF9jaGltZScpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogQ2FtcGFpZ25TbmFwc2hvdCB7XG4gICAgY29uc3QgY29kZWRVc2VkID0gdGhpcy5yb3V0ZXMuZmlsdGVyKChyKSA9PiByLmNvZGVkQ291cmllcikubGVuZ3RoO1xuICAgIGNvbnN0IHRvdGFsU2lnbmF0dXJlcyA9XG4gICAgICB0aGlzLmJpbGxzLmFib2xpdGlvbi5zaWduYXR1cmVzICsgdGhpcy5iaWxscy5zdWZmcmFnZS5zaWduYXR1cmVzICsgdGhpcy5iaWxscy5zY2hvb2xpbmcuc2lnbmF0dXJlcztcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHdlZWs6IHRoaXMud2VlayxcbiAgICAgIG1heFdlZWtzOiBNQVhfV0VFS1MsXG4gICAgICByZXB1dGF0aW9uOiB0aGlzLnJlcHV0YXRpb24sXG4gICAgICB1bml0eTogdGhpcy51bml0eSxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICAgIHNlbGVjdGVkVG93bklkOiB0aGlzLnNlbGVjdGVkVG93bklkLFxuICAgICAgc2VsZWN0ZWRNb3ZlbWVudDogdGhpcy5zZWxlY3RlZE1vdmVtZW50LFxuICAgICAgcmVzb3VyY2VzTWF4OiB7IC4uLnRoaXMucmVzb3VyY2VzTWF4IH0sXG4gICAgICByZXNvdXJjZXNMZWZ0OiB7IC4uLnRoaXMucmVzb3VyY2VzTGVmdCB9LFxuICAgICAgY29kZWRDb3VyaWVyc01heDogdGhpcy5jb2RlZENvdXJpZXJzTWF4LFxuICAgICAgY29kZWRDb3VyaWVyc1VzZWQ6IGNvZGVkVXNlZCxcbiAgICAgIHRvd25zOiB0aGlzLnRvd25zLFxuICAgICAgcm91dGVzOiB0aGlzLnJvdXRlcyxcbiAgICAgIGJpbGxzOiB0aGlzLmJpbGxzLFxuICAgICAgYWN0aXZlRXZlbnQ6IHRoaXMuYWN0aXZlRXZlbnQsXG4gICAgICB0aWNrZXJNZXNzYWdlOiB0aGlzLnRpY2tlck1lc3NhZ2UsXG4gICAgICBhbGxpYW5jZXNUaGlzV2VlazogdGhpcy5hbGxpYW5jZXNUaGlzV2VlayxcbiAgICAgIHRvdGFsU2lnbmF0dXJlc1xuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0VG93bih0b3duSWQ6IFRvd25JZCB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuc2VsZWN0ZWRUb3duSWQgPSB0b3duSWQ7XG4gICAgaWYgKHRvd25JZCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAncXVpbGxfcnVzdGxlJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0TW92ZW1lbnQobW92OiBNb3ZlbWVudElkKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZE1vdmVtZW50ID0gbW92O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3F1aWxsX3J1c3RsZScpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgYWxsb2NhdGVSZXNvdXJjZSh0b3duSWQ6IFRvd25JZCwgcmVzb3VyY2U6IFJlc291cmNlVHlwZSwgbW92ZW1lbnQ/OiBNb3ZlbWVudElkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hY3RpdmVFdmVudCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnJlc291cmNlc0xlZnRbcmVzb3VyY2VdIDw9IDApIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0b3duID0gdGhpcy50b3duc1t0b3duSWRdO1xuICAgIGlmICghdG93bikgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG1vdiA9IG1vdmVtZW50ID8/IHRoaXMuc2VsZWN0ZWRNb3ZlbWVudDtcblxuICAgIHRoaXMucmVzb3VyY2VzTGVmdFtyZXNvdXJjZV0gLT0gMTtcbiAgICB0b3duLmFzc2lnbm1lbnRzLnB1c2goe1xuICAgICAgaWQ6IGBhc2ctJHt0aGlzLm5leHRBc3NpZ25TZXErK31gLFxuICAgICAgcmVzb3VyY2UsXG4gICAgICBtb3ZlbWVudDogbW92XG4gICAgfSk7XG5cbiAgICBjb25zdCBzZnhNYXA6IFJlY29yZDxSZXNvdXJjZVR5cGUsICdwcmVzc19jbGFjaycgfCAnZ2F2ZWxfc3RyaWtlJyB8ICdxdWlsbF9ydXN0bGUnPiA9IHtcbiAgICAgIHByZXNzOiAncHJlc3NfY2xhY2snLFxuICAgICAgbGVjdHVyZTogJ2dhdmVsX3N0cmlrZScsXG4gICAgICBwZXRpdGlvbjogJ3F1aWxsX3J1c3RsZSdcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc2Z4Jywgc2Z4TWFwW3Jlc291cmNlXSk7XG5cbiAgICBjb25zdCBwcmV2QWxsaWFuY2VzID0gdGhpcy5hbGxpYW5jZXNUaGlzV2VlaztcbiAgICB0aGlzLnJlY29tcHV0ZUxpdmVBbGxpYW5jZXMoKTtcbiAgICBpZiAodGhpcy5hbGxpYW5jZXNUaGlzV2VlayA+IHByZXZBbGxpYW5jZXMpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NlYWxfc3RhbXAnKTtcbiAgICAgIHRoaXMudGlja2VyTWVzc2FnZSA9IGBDcm9zcy1Nb3ZlbWVudCBBbGxpYW5jZSBmb3JtZWQhIENvb3JkaW5hdGluZyBtdWx0aXBsZSBjYXVzZXMgYW1wbGlmaWVzIHBldGl0aW9uIHNpZ25hdHVyZXMuYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aWNrZXJNZXNzYWdlID0gYEFzc2lnbmVkICR7cmVzb3VyY2UgPT09ICdwcmVzcycgPyAnUHJpbnRpbmcgUHJlc3MnIDogcmVzb3VyY2UgPT09ICdsZWN0dXJlJyA/ICdMZWN0dXJlIEhhbGwnIDogJ1BldGl0aW9uIERyaXZlJ30gZm9yICR7TU9WRU1FTlRTW21vdl0uc2hvcnROYW1lfSBpbiAke3Rvd24ubmFtZX0uYDtcbiAgICB9XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZWNhbGxBc3NpZ25tZW50KHRvd25JZDogVG93bklkLCBhc3NpZ25tZW50SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlRXZlbnQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0b3duID0gdGhpcy50b3duc1t0b3duSWRdO1xuICAgIGlmICghdG93bikgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGlkeCA9IHRvd24uYXNzaWdubWVudHMuZmluZEluZGV4KChhKSA9PiBhLmlkID09PSBhc3NpZ25tZW50SWQpO1xuICAgIGlmIChpZHggPT09IC0xKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgW3JlbW92ZWRdID0gdG93bi5hc3NpZ25tZW50cy5zcGxpY2UoaWR4LCAxKTtcbiAgICB0aGlzLnJlc291cmNlc0xlZnRbcmVtb3ZlZC5yZXNvdXJjZV0gKz0gMTtcbiAgICB0aGlzLnJlY29tcHV0ZUxpdmVBbGxpYW5jZXMoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdxdWlsbF9ydXN0bGUnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHB1Ymxpc2hGaWVyeUVkaXRvcmlhbCh0b3duSWQ6IFRvd25JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlRXZlbnQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0b3duID0gdGhpcy50b3duc1t0b3duSWRdO1xuICAgIGlmICghdG93biB8fCB0b3duLmVkaXRvcmlhbFB1Ymxpc2hlZCB8fCB0aGlzLnJlc291cmNlc0xlZnQucHJlc3MgPD0gMCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5yZXNvdXJjZXNMZWZ0LnByZXNzIC09IDE7XG4gICAgdG93bi5lZGl0b3JpYWxQdWJsaXNoZWQgPSB0cnVlO1xuICAgIGNvbnN0IGNsZWFyZWRQYW1waGxldCA9IHRvd24ucml2YWxQYW1waGxldEFjdGl2ZTtcbiAgICB0b3duLnJpdmFsUGFtcGhsZXRBY3RpdmUgPSBmYWxzZTtcbiAgICB0b3duLm9wcG9zaXRpb24gPSBNYXRoLm1heCg1LCB0b3duLm9wcG9zaXRpb24gLSAyMik7XG4gICAgdGhpcy5jaGFuZ2VSZXB1dGF0aW9uKGNsZWFyZWRQYW1waGxldCA/IDExIDogNyk7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwcmVzc19jbGFjaycpO1xuICAgIHRoaXMudGlja2VyTWVzc2FnZSA9IGNsZWFyZWRQYW1waGxldFxuICAgICAgPyBgRmllcnkgRWRpdG9yaWFsIGluICR7dG93bi5uYW1lfSBjcnVzaGVkIFJpdmFsIFBhbXBobGV0cyEgKCsxMSBSZXB1dGF0aW9uLCAtMjIgT3Bwb3NpdGlvbilgXG4gICAgICA6IGBGaWVyeSBFZGl0b3JpYWwgcHVibGlzaGVkIGluICR7dG93bi5uYW1lfSEgUHVibGljIHN1cHBvcnQgcmFsbGllcyAoKzcgUmVwdXRhdGlvbiwgLTIyIE9wcG9zaXRpb24pLmA7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTYWZlaG91c2UodG93bklkOiBUb3duSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm47XG4gICAgY29uc3QgdG93biA9IHRoaXMudG93bnNbdG93bklkXTtcbiAgICBpZiAoIXRvd24pIHJldHVybjtcbiAgICB0b3duLnNhZmVob3VzZUFjdGl2ZSA9ICF0b3duLnNhZmVob3VzZUFjdGl2ZTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzZWFsX3N0YW1wJyk7XG4gICAgdGhpcy50aWNrZXJNZXNzYWdlID0gdG93bi5zYWZlaG91c2VBY3RpdmVcbiAgICAgID8gYFNlY3JldCBTYWZlaG91c2UgbGl0IGluICR7dG93bi5uYW1lfTogc2hpZWxkcyBtZWV0aW5ncyBmcm9tIG9wcG9zaXRpb24gZGlzcnVwdGlvbi5gXG4gICAgICA6IGAke3Rvd24ubmFtZX0gbWVldGluZ3MgcmV0dXJuZWQgdG8gb3BlbiB0b3duIGhhbGxzIGZvciB3aWRlciBwdWJsaWMgcmVhY2guYDtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZUNvZGVkQ291cmllcihyb3V0ZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgcm91dGUgPSB0aGlzLnJvdXRlcy5maW5kKChyKSA9PiByLmlkID09PSByb3V0ZUlkKTtcbiAgICBpZiAoIXJvdXRlKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHJvdXRlLmNvZGVkQ291cmllcikge1xuICAgICAgcm91dGUuY29kZWRDb3VyaWVyID0gZmFsc2U7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHVzZWQgPSB0aGlzLnJvdXRlcy5maWx0ZXIoKHIpID0+IHIuY29kZWRDb3VyaWVyKS5sZW5ndGg7XG4gICAgICBpZiAodXNlZCA+PSB0aGlzLmNvZGVkQ291cmllcnNNYXgpIHtcbiAgICAgICAgdGhpcy50aWNrZXJNZXNzYWdlID0gYEFsbCAke3RoaXMuY29kZWRDb3VyaWVyc01heH0gQ29kZWQgQ291cmllciBsaW5lcyBhcmUgYWxyZWFkeSBhY3RpdmUuIERlYWN0aXZhdGUgb25lIHRvIHJlYXNzaWduLmA7XG4gICAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHJvdXRlLmNvZGVkQ291cmllciA9IHRydWU7XG4gICAgfVxuICAgIHRoaXMucmVjb21wdXRlTGl2ZUFsbGlhbmNlcygpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NlYWxfc3RhbXAnKTtcbiAgICB0aGlzLnRpY2tlck1lc3NhZ2UgPSByb3V0ZS5jb2RlZENvdXJpZXJcbiAgICAgID8gYENvZGVkIENvdXJpZXIgUm91dGUgYWN0aXZlIG9uICR7cm91dGUubGFiZWx9OiBieXBhc3NlcyB3ZWF0aGVyIGRlbGF5cyAmIGJvb3N0cyBjb2FsaXRpb24gZmxvdyFgXG4gICAgICA6IGBDb2RlZCBDb3VyaWVyIFJvdXRlIHJlY2FsbGVkIGZyb20gJHtyb3V0ZS5sYWJlbH0uYDtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSByZWNvbXB1dGVMaXZlQWxsaWFuY2VzKCk6IHZvaWQge1xuICAgIGxldCBhbGxpYW5jZUNvdW50ID0gMDtcblxuICAgIGZvciAoY29uc3QgdG93biBvZiBPYmplY3QudmFsdWVzKHRoaXMudG93bnMpKSB7XG4gICAgICBjb25zdCB1bmlxdWVNb3ZzID0gbmV3IFNldCh0b3duLmFzc2lnbm1lbnRzLm1hcCgoYSkgPT4gYS5tb3ZlbWVudCkpO1xuICAgICAgdG93bi5sb2NhbEFsbGlhbmNlQWN0aXZlID0gdW5pcXVlTW92cy5zaXplID49IDI7XG4gICAgICBpZiAodG93bi5sb2NhbEFsbGlhbmNlQWN0aXZlKSBhbGxpYW5jZUNvdW50ICs9IDE7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLnJvdXRlcykge1xuICAgICAgY29uc3QgZnJvbU1vdnMgPSBuZXcgU2V0KHRoaXMudG93bnNbcm91dGUuZnJvbV0uYXNzaWdubWVudHMubWFwKChhKSA9PiBhLm1vdmVtZW50KSk7XG4gICAgICBjb25zdCB0b01vdnMgPSBuZXcgU2V0KHRoaXMudG93bnNbcm91dGUudG9dLmFzc2lnbm1lbnRzLm1hcCgoYSkgPT4gYS5tb3ZlbWVudCkpO1xuICAgICAgbGV0IGhhc0Nyb3NzID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IG0xIG9mIGZyb21Nb3ZzKSB7XG4gICAgICAgIGZvciAoY29uc3QgbTIgb2YgdG9Nb3ZzKSB7XG4gICAgICAgICAgaWYgKG0xICE9PSBtMikgaGFzQ3Jvc3MgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICByb3V0ZS5hbGxpYW5jZUZsb3dBY3RpdmUgPSBoYXNDcm9zcztcbiAgICAgIGlmIChoYXNDcm9zcykgYWxsaWFuY2VDb3VudCArPSAxO1xuICAgIH1cblxuICAgIHRoaXMuYWxsaWFuY2VzVGhpc1dlZWsgPSBhbGxpYW5jZUNvdW50O1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VXZWVrKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlRXZlbnQpIHJldHVybjtcblxuICAgIHRoaXMucmVjb21wdXRlTGl2ZUFsbGlhbmNlcygpO1xuICAgIGNvbnN0IHBvcHVwczogV2Vla1Jlc29sdXRpb25Qb3B1cFtdID0gW107XG4gICAgbGV0IHRvdGFsV2Vla1NpZ3MgPSAwO1xuICAgIGxldCBkaXNydXB0aW9uSGFwcGVuZWQgPSBmYWxzZTtcblxuICAgIC8vIDEuIEV2YWx1YXRlIGVhY2ggdG93bidzIHdlZWtseSBvdXRwdXRcbiAgICBmb3IgKGNvbnN0IHRvd24gb2YgT2JqZWN0LnZhbHVlcyh0aGlzLnRvd25zKSkge1xuICAgICAgbGV0IHRvd25HYWluID0gMDtcbiAgICAgIGNvbnN0IGNvbm5lY3RlZFJvdXRlcyA9IHRoaXMucm91dGVzLmZpbHRlcigocikgPT4gci5mcm9tID09PSB0b3duLmlkIHx8IHIudG8gPT09IHRvd24uaWQpO1xuICAgICAgY29uc3QgYWN0aXZlQ3Jvc3NSb3V0ZXMgPSBjb25uZWN0ZWRSb3V0ZXMuZmlsdGVyKChyKSA9PiByLmFsbGlhbmNlRmxvd0FjdGl2ZSk7XG5cbiAgICAgIC8vIFJpdmFsIHBhbXBobGV0IGRyYWluIGlmIGxlZnQgdW5hbnN3ZXJlZFxuICAgICAgaWYgKHRvd24ucml2YWxQYW1waGxldEFjdGl2ZSkge1xuICAgICAgICB0aGlzLmNoYW5nZVJlcHV0YXRpb24oLTYpO1xuICAgICAgICBwb3B1cHMucHVzaCh7IHRvd25JZDogdG93bi5pZCwgdGV4dDogJ1JpdmFsIFBhbXBobGV0cyAtNiBSZXAnLCBjb2xvcjogJyM5YzJiMjMnIH0pO1xuICAgICAgfVxuXG4gICAgICBpZiAodG93bi5hc3NpZ25tZW50cy5sZW5ndGggPiAwKSB7XG4gICAgICAgIC8vIENvbXB1dGUgY29ycmlkb3IgbXVsdGlwbGllclxuICAgICAgICBsZXQgY29ycmlkb3JCb251cyA9IDA7XG4gICAgICAgIGZvciAoY29uc3QgciBvZiBhY3RpdmVDcm9zc1JvdXRlcykge1xuICAgICAgICAgIGlmIChyLndlYXRoZXJEZWxheWVkICYmICFyLmNvZGVkQ291cmllcikge1xuICAgICAgICAgICAgY29ycmlkb3JCb251cyArPSAwLjA4O1xuICAgICAgICAgIH0gZWxzZSBpZiAoci5jb2RlZENvdXJpZXIpIHtcbiAgICAgICAgICAgIGNvcnJpZG9yQm9udXMgKz0gMC4yODtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29ycmlkb3JCb251cyArPSAwLjI7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgbG9jYWxCb251cyA9IHRvd24ubG9jYWxBbGxpYW5jZUFjdGl2ZSA/IDAuMzUgOiAwO1xuICAgICAgICBjb25zdCByZXBGYWN0b3IgPSAwLjggKyAodGhpcy5yZXB1dGF0aW9uIC8gMTAwKSAqIDAuNDsgLy8gMC44IC4uIDEuMlxuICAgICAgICBjb25zdCB1bml0eUZhY3RvciA9IDAuODIgKyAodGhpcy51bml0eSAvIDEwMCkgKiAwLjM2OyAvLyAwLjgyIC4uIDEuMThcblxuICAgICAgICAvLyBPcHBvc2l0aW9uIGRpc3J1cHRpb24gY2hlY2tcbiAgICAgICAgbGV0IG9wcEZhY3RvciA9IDEuMDtcbiAgICAgICAgaWYgKHRvd24ub3Bwb3NpdGlvbiA+PSA1NSAmJiAhdG93bi5zYWZlaG91c2VBY3RpdmUpIHtcbiAgICAgICAgICBvcHBGYWN0b3IgPSAwLjU4O1xuICAgICAgICAgIGRpc3J1cHRpb25IYXBwZW5lZCA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAodG93bi5zYWZlaG91c2VBY3RpdmUpIHtcbiAgICAgICAgICBjb25zdCBoYXNDb2RlZCA9IGNvbm5lY3RlZFJvdXRlcy5zb21lKChyKSA9PiByLmNvZGVkQ291cmllcik7XG4gICAgICAgICAgb3BwRmFjdG9yID0gaGFzQ29kZWQgPyAxLjA1IDogMC44ODtcbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAoY29uc3QgYXNnIG9mIHRvd24uYXNzaWdubWVudHMpIHtcbiAgICAgICAgICBsZXQgYmFzZSA9IGFzZy5yZXNvdXJjZSA9PT0gJ3ByZXNzJyA/IDg4IDogYXNnLnJlc291cmNlID09PSAnbGVjdHVyZScgPyA4MiA6IDc2O1xuICAgICAgICAgIGlmIChhc2cubW92ZW1lbnQgPT09IHRvd24uc3BlY2lhbHR5KSBiYXNlICo9IDEuMjU7XG4gICAgICAgICAgaWYgKHRvd24uaWQgPT09ICdueWMnICYmIGFzZy5yZXNvdXJjZSA9PT0gJ3BldGl0aW9uJykgYmFzZSAqPSAxLjI7XG4gICAgICAgICAgaWYgKHRvd24uaWQgPT09ICdhbGJhbnknICYmIGFzZy5yZXNvdXJjZSA9PT0gJ2xlY3R1cmUnKSBiYXNlICo9IDEuMTg7XG5cbiAgICAgICAgICBjb25zdCBnYWluID0gTWF0aC5yb3VuZChiYXNlICogKDEgKyBsb2NhbEJvbnVzICsgY29ycmlkb3JCb251cykgKiByZXBGYWN0b3IgKiB1bml0eUZhY3RvciAqIG9wcEZhY3Rvcik7XG4gICAgICAgICAgdGhpcy5hZGRTaWduYXR1cmVzKGFzZy5tb3ZlbWVudCwgZ2Fpbik7XG4gICAgICAgICAgdG93bkdhaW4gKz0gZ2FpbjtcbiAgICAgICAgICB0b3RhbFdlZWtTaWdzICs9IGdhaW47XG5cbiAgICAgICAgICAvLyBTZWNvbmRhcnkgZWZmZWN0c1xuICAgICAgICAgIGlmIChhc2cucmVzb3VyY2UgPT09ICdwcmVzcycpIHtcbiAgICAgICAgICAgIHRoaXMuY2hhbmdlUmVwdXRhdGlvbigyKTtcbiAgICAgICAgICAgIHRvd24ub3Bwb3NpdGlvbiA9IE1hdGgubWluKDk1LCB0b3duLm9wcG9zaXRpb24gKyA1KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGFzZy5yZXNvdXJjZSA9PT0gJ2xlY3R1cmUnKSB7XG4gICAgICAgICAgICB0b3duLm9wcG9zaXRpb24gPSBNYXRoLm1heCg1LCB0b3duLm9wcG9zaXRpb24gLSA0KTtcbiAgICAgICAgICAgIHRoaXMuY2hhbmdlVW5pdHkoMSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChhc2cucmVzb3VyY2UgPT09ICdwZXRpdGlvbicpIHtcbiAgICAgICAgICAgIHRvd24ub3Bwb3NpdGlvbiA9IE1hdGgubWluKDk1LCB0b3duLm9wcG9zaXRpb24gKyAzKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodG93bi5sb2NhbEFsbGlhbmNlQWN0aXZlKSB7XG4gICAgICAgICAgdGhpcy5jaGFuZ2VVbml0eSg0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRvd24ubGFzdFdlZWtHYWluID0gdG93bkdhaW47XG4gICAgICAgIGNvbnN0IHN1ZmZpeCA9IHRvd24ubG9jYWxBbGxpYW5jZUFjdGl2ZSA/ICcgKEFsbGlhbmNlISknIDogZGlzcnVwdGlvbkhhcHBlbmVkICYmIHRvd24ub3Bwb3NpdGlvbiA+PSA1NSAmJiAhdG93bi5zYWZlaG91c2VBY3RpdmUgPyAnIChEaXNydXB0ZWQhKScgOiAnJztcbiAgICAgICAgcG9wdXBzLnB1c2goe1xuICAgICAgICAgIHRvd25JZDogdG93bi5pZCxcbiAgICAgICAgICB0ZXh0OiBgKyR7dG93bkdhaW59IHNpZ3Mke3N1ZmZpeH1gLFxuICAgICAgICAgIGNvbG9yOiB0b3duLmxvY2FsQWxsaWFuY2VBY3RpdmUgPyAnI2IzODYzNycgOiAnIzJkNWU0MydcbiAgICAgICAgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0b3duLmxhc3RXZWVrR2FpbiA9IDA7XG4gICAgICAgIC8vIFF1aWV0IHRvd24gY29vbHMgc2xpZ2h0bHlcbiAgICAgICAgdG93bi5vcHBvc2l0aW9uID0gTWF0aC5tYXgoMTAsIHRvd24ub3Bwb3NpdGlvbiAtIDMpO1xuICAgICAgfVxuXG4gICAgICAvLyBDbGVhciB3ZWVrbHkgYXNzaWdubWVudHMgJiBlZGl0b3JpYWwgZmxhZ1xuICAgICAgdG93bi5hc3NpZ25tZW50cyA9IFtdO1xuICAgICAgdG93bi5lZGl0b3JpYWxQdWJsaXNoZWQgPSBmYWxzZTtcbiAgICAgIHRvd24ubG9jYWxBbGxpYW5jZUFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8vIEJvbnVzIHVuaXR5IGZyb20gY29ycmlkb3IgYWxsaWFuY2VzXG4gICAgY29uc3QgY29ycmlkb3JBbGxpYW5jZXMgPSB0aGlzLnJvdXRlcy5maWx0ZXIoKHIpID0+IHIuYWxsaWFuY2VGbG93QWN0aXZlKS5sZW5ndGg7XG4gICAgaWYgKGNvcnJpZG9yQWxsaWFuY2VzID4gMCkge1xuICAgICAgdGhpcy5jaGFuZ2VVbml0eShNYXRoLm1pbig2LCBjb3JyaWRvckFsbGlhbmNlcyAqIDIpKTtcbiAgICB9XG5cbiAgICAvLyAyLiBVcGRhdGUgd2VhdGhlciBkZWxheXNcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yb3V0ZXMpIHtcbiAgICAgIHIuYWxsaWFuY2VGbG93QWN0aXZlID0gZmFsc2U7XG4gICAgICBpZiAoci53ZWF0aGVyRGVsYXllZCkge1xuICAgICAgICByLndlYXRoZXJUdXJuc0xlZnQgLT0gMTtcbiAgICAgICAgaWYgKHIud2VhdGhlclR1cm5zTGVmdCA8PSAwKSB7XG4gICAgICAgICAgci53ZWF0aGVyRGVsYXllZCA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3Bhd24gYSB3ZWF0aGVyIGRlbGF5IHBlcmlvZGljYWxseSAod2Vla3MgMiwgNCwgNywgMTApXG4gICAgaWYgKFsyLCA0LCA3LCAxMF0uaW5jbHVkZXModGhpcy53ZWVrICsgMSkpIHtcbiAgICAgIGNvbnN0IGNsZWFyUm91dGVzID0gdGhpcy5yb3V0ZXMuZmlsdGVyKChyKSA9PiAhci53ZWF0aGVyRGVsYXllZCk7XG4gICAgICBpZiAoY2xlYXJSb3V0ZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBwaWNrZWQgPSBjbGVhclJvdXRlc1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogY2xlYXJSb3V0ZXMubGVuZ3RoKV07XG4gICAgICAgIHBpY2tlZC53ZWF0aGVyRGVsYXllZCA9IHRydWU7XG4gICAgICAgIHBpY2tlZC53ZWF0aGVyVHVybnNMZWZ0ID0gMjtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3Rvcm1fd2luZCcpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNwYXduIHJpdmFsIHBhbXBobGV0cyBvY2Nhc2lvbmFsbHkgaW4gaGlnaC1vcHBvc2l0aW9uIHRvd25zXG4gICAgaWYgKHRoaXMud2VlayA+PSAyICYmIHRoaXMud2VlayAlIDIgPT09IDApIHtcbiAgICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSBPYmplY3QudmFsdWVzKHRoaXMudG93bnMpLmZpbHRlcigodCkgPT4gIXQucml2YWxQYW1waGxldEFjdGl2ZSk7XG4gICAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNhbmRpZGF0ZXMuc29ydCgoYSwgYikgPT4gYi5vcHBvc2l0aW9uIC0gYS5vcHBvc2l0aW9uKTtcbiAgICAgICAgY29uc3QgdGFyZ2V0ID0gY2FuZGlkYXRlc1swXTtcbiAgICAgICAgdGFyZ2V0LnJpdmFsUGFtcGhsZXRBY3RpdmUgPSB0cnVlO1xuICAgICAgICB0YXJnZXQub3Bwb3NpdGlvbiA9IE1hdGgubWluKDk1LCB0YXJnZXQub3Bwb3NpdGlvbiArIDgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFJlcGxlbmlzaCB3ZWVrbHkgcmVzb3VyY2VzICYgYWR2YW5jZSB3ZWVrIGNvdW50ZXJcbiAgICB0aGlzLnJlc291cmNlc0xlZnQgPSB7IC4uLnRoaXMucmVzb3VyY2VzTWF4IH07XG4gICAgdGhpcy5zY29yZSArPSB0b3RhbFdlZWtTaWdzICsgY29ycmlkb3JBbGxpYW5jZXMgKiA0MDtcbiAgICB0aGlzLndlZWsgKz0gMTtcblxuICAgIC8vIDQuIFF1ZXVlIGR5bmFtaWMgZXZlbnRzIChGbG9vciBEZWJhdGVzLCBHdWVzdCBTcGVha2VycywgU3BvbnRhbmVvdXMgRGViYXRlcywgQ29hbGl0aW9uIFNwbGl0cylcbiAgICBmb3IgKGNvbnN0IG1vdiBvZiBNT1ZFTUVOVF9PUkRFUikge1xuICAgICAgY29uc3QgYmlsbCA9IHRoaXMuYmlsbHNbbW92XTtcbiAgICAgIGlmICghYmlsbC5zcGVha2VyVW5sb2NrZWQgJiYgYmlsbC5zaWduYXR1cmVzID49IDQwMCAmJiAhYmlsbC5wYXNzZWQpIHtcbiAgICAgICAgYmlsbC5zcGVha2VyVW5sb2NrZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmV2ZW50UXVldWUucHVzaChidWlsZEd1ZXN0U3BlYWtlckV2ZW50KG1vdikpO1xuICAgICAgfVxuICAgICAgaWYgKCFiaWxsLnBhc3NlZCAmJiAhYmlsbC5kZWJhdGVQZW5kaW5nICYmIGJpbGwuc2lnbmF0dXJlcyA+PSBiaWxsLnRhcmdldCkge1xuICAgICAgICBiaWxsLmRlYmF0ZVBlbmRpbmcgPSB0cnVlO1xuICAgICAgICB0aGlzLmV2ZW50UXVldWUucHVzaChidWlsZEZsb29yRGViYXRlRXZlbnQobW92LCB0aGlzLnJlcHV0YXRpb24sIHRoaXMudW5pdHkpKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTcG9udGFuZW91cyBkZWJhdGUgb3IgY29hbGl0aW9uIHNwbGl0IG9uIG5vbi1mbG9vci1kZWJhdGUgd2Vla3NcbiAgICBpZiAodGhpcy5ldmVudFF1ZXVlLmxlbmd0aCA9PT0gMCAmJiB0aGlzLndlZWsgPD0gTUFYX1dFRUtTKSB7XG4gICAgICBjb25zdCBzaWdzID0gTU9WRU1FTlRfT1JERVIubWFwKChtKSA9PiAoeyBtLCBzOiB0aGlzLmJpbGxzW21dLnNpZ25hdHVyZXMsIHA6IHRoaXMuYmlsbHNbbV0ucGFzc2VkIH0pKTtcbiAgICAgIGNvbnN0IHVucGFzc2VkID0gc2lncy5maWx0ZXIoKHgpID0+ICF4LnApLnNvcnQoKGEsIGIpID0+IGIucyAtIGEucyk7XG4gICAgICBpZiAodW5wYXNzZWQubGVuZ3RoID49IDIgJiYgdW5wYXNzZWRbMF0ucyAtIHVucGFzc2VkW3VucGFzc2VkLmxlbmd0aCAtIDFdLnMgPj0gMjYwICYmIHRoaXMud2VlayA+PSA0KSB7XG4gICAgICAgIHRoaXMuZXZlbnRRdWV1ZS5wdXNoKGJ1aWxkQ29hbGl0aW9uU3BsaXRFdmVudCh1bnBhc3NlZFswXS5tLCB1bnBhc3NlZFt1bnBhc3NlZC5sZW5ndGggLSAxXS5tLCB0aGlzLndlZWspKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy53ZWVrICUgMiA9PT0gMSB8fCBkaXNydXB0aW9uSGFwcGVuZWQpIHtcbiAgICAgICAgY29uc3QgdG93bkxpc3QgPSBPYmplY3QudmFsdWVzKHRoaXMudG93bnMpO1xuICAgICAgICB0b3duTGlzdC5zb3J0KChhLCBiKSA9PiBiLm9wcG9zaXRpb24gLSBhLm9wcG9zaXRpb24pO1xuICAgICAgICBjb25zdCBkZWJhdGVUb3duID0gdG93bkxpc3RbdGhpcy53ZWVrICUgMiA9PT0gMCA/IDAgOiBNYXRoLm1pbigxLCB0b3duTGlzdC5sZW5ndGggLSAxKV07XG4gICAgICAgIHRoaXMuZXZlbnRRdWV1ZS5wdXNoKGJ1aWxkU3BvbnRhbmVvdXNEZWJhdGUoZGViYXRlVG93biwgdGhpcy53ZWVrKSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy50aWNrZXJNZXNzYWdlID1cbiAgICAgIHRvdGFsV2Vla1NpZ3MgPiAwXG4gICAgICAgID8gYFdlZWsgJHt0aGlzLndlZWsgLSAxfSBFZGl0aW9uIHByaW50ZWQhIEdhdGhlcmVkICske3RvdGFsV2Vla1NpZ3N9IHNpZ25hdHVyZXMgYWNyb3NzIE5ldyBZb3JrLmBcbiAgICAgICAgOiBgV2VlayAke3RoaXMud2Vla30gYmVnaW5zLiBBc3NpZ24gUHJlc3NlcywgTGVjdHVyZXMsIGFuZCBQZXRpdGlvbnMgdG8gYnVpbGQgcmVmb3JtIG1vbWVudHVtIWA7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsIHRvdGFsV2Vla1NpZ3MgPiAwID8gJ2JlbGxfY2hpbWUnIDogJ2Nyb3dkX211cm11cicpO1xuICAgIHRoaXMuZW1pdCgnd2Vla1Jlc29sdmVkJywgcG9wdXBzKTtcblxuICAgIHRoaXMucG9wTmV4dEV2ZW50T3JDaGVja0VuZCgpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICBjb25zdCBjaG9pY2UgPSB0aGlzLmFjdGl2ZUV2ZW50LmNob2ljZXNbY2hvaWNlSW5kZXhdO1xuICAgIGlmICghY2hvaWNlKSByZXR1cm47XG5cbiAgICBjb25zdCBjdHg6IEV2ZW50RWZmZWN0Q29udGV4dCA9IHtcbiAgICAgIGFkZFNpZ25hdHVyZXM6IChtb3YsIGFtb3VudCkgPT4gdGhpcy5hZGRTaWduYXR1cmVzKG1vdiwgYW1vdW50KSxcbiAgICAgIGFkZEFsbFNpZ25hdHVyZXM6IChhbW91bnQpID0+IHtcbiAgICAgICAgZm9yIChjb25zdCBtIG9mIE1PVkVNRU5UX09SREVSKSB0aGlzLmFkZFNpZ25hdHVyZXMobSwgYW1vdW50KTtcbiAgICAgIH0sXG4gICAgICBjaGFuZ2VSZXB1dGF0aW9uOiAoZGVsdGEpID0+IHRoaXMuY2hhbmdlUmVwdXRhdGlvbihkZWx0YSksXG4gICAgICBjaGFuZ2VVbml0eTogKGRlbHRhKSA9PiB0aGlzLmNoYW5nZVVuaXR5KGRlbHRhKSxcbiAgICAgIGNoYW5nZU9wcG9zaXRpb246ICh0b3duSWQsIGRlbHRhKSA9PiB7XG4gICAgICAgIGlmICh0b3duSWQgPT09ICdhbGwnKSB7XG4gICAgICAgICAgZm9yIChjb25zdCB0IG9mIE9iamVjdC52YWx1ZXModGhpcy50b3ducykpIHtcbiAgICAgICAgICAgIHQub3Bwb3NpdGlvbiA9IE1hdGgubWF4KDUsIE1hdGgubWluKDk1LCB0Lm9wcG9zaXRpb24gKyBkZWx0YSkpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCB0ID0gdGhpcy50b3duc1t0b3duSWRdO1xuICAgICAgICAgIGlmICh0KSB0Lm9wcG9zaXRpb24gPSBNYXRoLm1heCg1LCBNYXRoLm1pbig5NSwgdC5vcHBvc2l0aW9uICsgZGVsdGEpKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHNldFNhZmVob3VzZTogKHRvd25JZCwgYWN0aXZlKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnRvd25zW3Rvd25JZF0pIHRoaXMudG93bnNbdG93bklkXS5zYWZlaG91c2VBY3RpdmUgPSBhY3RpdmU7XG4gICAgICB9LFxuICAgICAgcGFzc0JpbGw6IChtb3YpID0+IHtcbiAgICAgICAgdGhpcy5iaWxsc1ttb3ZdLnBhc3NlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuYmlsbHNbbW92XS5kZWJhdGVQZW5kaW5nID0gZmFsc2U7XG4gICAgICAgIHRoaXMuYmlsbHNbbW92XS5zaWduYXR1cmVzID0gdGhpcy5iaWxsc1ttb3ZdLnRhcmdldDtcbiAgICAgICAgdGhpcy5zY29yZSArPSAxMDAwO1xuICAgICAgfSxcbiAgICAgIGdyYW50Qm9udXNSZXNvdXJjZTogKHJlcykgPT4ge1xuICAgICAgICB0aGlzLnJlc291cmNlc01heFtyZXNdICs9IDE7XG4gICAgICAgIHRoaXMucmVzb3VyY2VzTGVmdFtyZXNdICs9IDE7XG4gICAgICB9XG4gICAgfTtcblxuICAgIGNvbnN0IG91dGNvbWVNc2cgPSBjaG9pY2UuYXBwbHkoY3R4KTtcbiAgICBjb25zdCB3YXNGbG9vciA9IHRoaXMuYWN0aXZlRXZlbnQua2luZCA9PT0gJ2Zsb29yX2RlYmF0ZSc7XG4gICAgdGhpcy50aWNrZXJNZXNzYWdlID0gb3V0Y29tZU1zZztcbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcblxuICAgIHRoaXMuZW1pdCgnc2Z4Jywgd2FzRmxvb3IgPyAnY3Jvd2RfY2hlZXInIDogJ2dhdmVsX3N0cmlrZScpO1xuXG4gICAgLy8gQ2hlY2sgaWYgc2lnbmF0dXJlcyBmcm9tIHRoZSBjaG9pY2UgdW5sb2NrZWQgYSBmbG9vciBkZWJhdGVcbiAgICBmb3IgKGNvbnN0IG1vdiBvZiBNT1ZFTUVOVF9PUkRFUikge1xuICAgICAgY29uc3QgYmlsbCA9IHRoaXMuYmlsbHNbbW92XTtcbiAgICAgIGlmICghYmlsbC5wYXNzZWQgJiYgIWJpbGwuZGViYXRlUGVuZGluZyAmJiBiaWxsLnNpZ25hdHVyZXMgPj0gYmlsbC50YXJnZXQpIHtcbiAgICAgICAgYmlsbC5kZWJhdGVQZW5kaW5nID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5ldmVudFF1ZXVlLnB1c2goYnVpbGRGbG9vckRlYmF0ZUV2ZW50KG1vdiwgdGhpcy5yZXB1dGF0aW9uLCB0aGlzLnVuaXR5KSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5wb3BOZXh0RXZlbnRPckNoZWNrRW5kKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgcG9wTmV4dEV2ZW50T3JDaGVja0VuZCgpOiB2b2lkIHtcbiAgICAvLyBDaGVjayBkZWZlYXQgYnkgY29sbGFwc2UgZmlyc3RcbiAgICBpZiAodGhpcy5yZXB1dGF0aW9uIDw9IDApIHtcbiAgICAgIHRoaXMuZW5kR2FtZShmYWxzZSwgJ1B1YmxpYyBSZXB1dGF0aW9uIGNvbGxhcHNlZCB1bmRlciByaXZhbCBwYW1waGxldHMgYW5kIGJhY2tsYXNoLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy51bml0eSA8PSAwKSB7XG4gICAgICB0aGlzLmVuZEdhbWUoZmFsc2UsICdDb2FsaXRpb24gVW5pdHkgZnJhY3R1cmVkIGJlZm9yZSB0aGUgbGVnaXNsYXR1cmUgY291bGQgdm90ZS4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayB2aWN0b3J5IChhbGwgMyBiaWxscyBwYXNzZWQpXG4gICAgY29uc3QgcGFzc2VkQ291bnQgPSBNT1ZFTUVOVF9PUkRFUi5maWx0ZXIoKG0pID0+IHRoaXMuYmlsbHNbbV0ucGFzc2VkKS5sZW5ndGg7XG4gICAgaWYgKHBhc3NlZENvdW50ID09PSAzKSB7XG4gICAgICB0aGlzLnNjb3JlICs9IChNQVhfV0VFS1MgLSBNYXRoLm1pbih0aGlzLndlZWssIE1BWF9XRUVLUykpICogMjUwICsgdGhpcy5yZXB1dGF0aW9uICogMTAgKyB0aGlzLnVuaXR5ICogMTA7XG4gICAgICB0aGlzLmVuZEdhbWUodHJ1ZSwgJ0FsbCB0aHJlZSBoaXN0b3JpYyByZWZvcm0gYmlsbHMgcGFzc2VkIHRoZSBOZXcgWW9yayBTdGF0ZSBMZWdpc2xhdHVyZSEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQb3AgcXVldWVkIGV2ZW50IGlmIGFueVxuICAgIGlmICh0aGlzLmV2ZW50UXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5hY3RpdmVFdmVudCA9IHRoaXMuZXZlbnRRdWV1ZS5zaGlmdCgpID8/IG51bGw7XG4gICAgICBpZiAodGhpcy5hY3RpdmVFdmVudD8ua2luZCA9PT0gJ2RlYmF0ZScgfHwgdGhpcy5hY3RpdmVFdmVudD8ua2luZCA9PT0gJ3NwbGl0Jykge1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjcm93ZF9tdXJtdXInKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBzZXNzaW9uIHRpbWVyIGV4cGlyeVxuICAgIGlmICh0aGlzLndlZWsgPiBNQVhfV0VFS1MpIHtcbiAgICAgIHRoaXMuZW5kR2FtZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgIGBUaGUgMTg0OCBBbGJhbnkgbGVnaXNsYXRpdmUgc2Vzc2lvbiBhZGpvdXJuZWQgd2l0aCAke3Bhc3NlZENvdW50fSBvZiAzIHJlZm9ybSBiaWxscyBlbmFjdGVkLmBcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBlbmRHYW1lKHZpY3Rvcnk6IGJvb2xlYW4sIHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMudmljdG9yeSA9IHZpY3Rvcnk7XG4gICAgdGhpcy5lbmRSZWFzb24gPSByZWFzb247XG4gICAgdGhpcy5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgdGhpcy5ldmVudFF1ZXVlID0gW107XG4gICAgdGhpcy5lbWl0KCdzZngnLCB2aWN0b3J5ID8gJ2Nyb3dkX2NoZWVyJyA6ICdjcm93ZF9tdXJtdXInKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkU2lnbmF0dXJlcyhtb3Y6IE1vdmVtZW50SWQsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBiaWxsID0gdGhpcy5iaWxsc1ttb3ZdO1xuICAgIGlmIChiaWxsLnBhc3NlZCkgcmV0dXJuO1xuICAgIGJpbGwuc2lnbmF0dXJlcyA9IE1hdGgubWF4KDAsIE1hdGgubWluKGJpbGwudGFyZ2V0LCBiaWxsLnNpZ25hdHVyZXMgKyBkZWx0YSkpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGFuZ2VSZXB1dGF0aW9uKGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnJlcHV0YXRpb24gPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHRoaXMucmVwdXRhdGlvbiArIGRlbHRhKSk7XG4gIH1cblxuICBwcml2YXRlIGNoYW5nZVVuaXR5KGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnVuaXR5ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0aGlzLnVuaXR5ICsgZGVsdGEpKTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFN0YXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IE1PVkVNRU5UX09SREVSLCBNT1ZFTUVOVFMgfSBmcm9tICcuLi9kYXRhL2NhbXBhaWduRGF0YSc7XG5pbXBvcnQgeyBBdWRpb1N5c3RlbSB9IGZyb20gJy4uL3N5c3RlbXMvQXVkaW9TeXN0ZW0nO1xuaW1wb3J0IHsgQ2FtcGFpZ25FbmdpbmUgfSBmcm9tICcuLi9zeXN0ZW1zL0NhbXBhaWduRW5naW5lJztcbmltcG9ydCB7IENhbXBhaWduU25hcHNob3QsIE1vdmVtZW50SWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBFZGl0b3JpYWxVSSB7XG4gIHByaXZhdGUgZW5naW5lOiBDYW1wYWlnbkVuZ2luZTtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9TeXN0ZW07XG5cbiAgcHJpdmF0ZSBtYXN0aGVhZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXN0aGVhZCcpITtcbiAgcHJpdmF0ZSBtaWRkbGVSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlkZGxlLXJvdycpITtcbiAgcHJpdmF0ZSBib3R0b21CYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWJhcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBldmVudE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBoZWxwT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgZ2FtZW92ZXJPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW92ZXJsYXknKSE7XG5cbiAgcHJpdmF0ZSBodWRXZWVrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13ZWVrJykhO1xuICBwcml2YXRlIGh1ZFJlcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcmVwJykhO1xuICBwcml2YXRlIGJhclJlcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItcmVwJykhO1xuICBwcml2YXRlIGh1ZFVuaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC11bml0eScpITtcbiAgcHJpdmF0ZSBiYXJVbml0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItdW5pdHknKSE7XG4gIHByaXZhdGUgaHVkQmlsbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJpbGxzJykhO1xuXG4gIHByaXZhdGUgcmVzUHJlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXByZXNzJykhO1xuICBwcml2YXRlIHJlc0xlY3R1cmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLWxlY3R1cmUnKSE7XG4gIHByaXZhdGUgcmVzUGV0aXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXBldGl0aW9uJykhO1xuICBwcml2YXRlIHRpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC10aWNrZXInKSE7XG5cbiAgcHJpdmF0ZSB0b3duUGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG93bi1wYW5lbCcpITtcbiAgcHJpdmF0ZSB0cE5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHAtbmFtZScpITtcbiAgcHJpdmF0ZSB0cFN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0cC1zdWInKSE7XG4gIHByaXZhdGUgdHBCYWRnZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHAtYmFkZ2VzJykhO1xuICBwcml2YXRlIHRwQXNzaWduZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHAtYXNzaWduZWQnKSE7XG4gIHByaXZhdGUgdHBSb3V0ZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHAtcm91dGVzJykhO1xuXG4gIHByaXZhdGUgYWxsb2NQcmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGxvYy1wcmVzcycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGFsbG9jTGVjdHVyZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGxvYy1sZWN0dXJlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYWxsb2NQZXRpdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGxvYy1wZXRpdGlvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkVkaXRvcmlhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZWRpdG9yaWFsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU2FmZWhvdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zYWZlaG91c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRXZWVrQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC13ZWVrLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGV2S2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2LWtpY2tlcicpITtcbiAgcHJpdmF0ZSBldlRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2LXRpdGxlJykhO1xuICBwcml2YXRlIGV2Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldi1ib2R5JykhO1xuICBwcml2YXRlIGV2Q2hvaWNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldi1jaG9pY2VzJykhO1xuXG4gIHByaXZhdGUgZ29LaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28ta2lja2VyJykhO1xuICBwcml2YXRlIGdvVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tdGl0bGUnKSE7XG4gIHByaXZhdGUgZ29Cb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWJvZHknKSE7XG4gIHByaXZhdGUgZ29TdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXN1bW1hcnknKSE7XG5cbiAgcHJpdmF0ZSBsYXN0RXZlbnRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoZW5naW5lOiBDYW1wYWlnbkVuZ2luZSwgYXVkaW86IEF1ZGlvU3lzdGVtKSB7XG4gICAgdGhpcy5lbmdpbmUgPSBlbmdpbmU7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuYmluZFN0YXRpY0NvbnRyb2xzKCk7XG4gICAgdGhpcy5lbmdpbmUub24oJ3N0YXRlQ2hhbmdlZCcsIChzbmFwKSA9PiB0aGlzLnJlbmRlcihzbmFwKSk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5lbmdpbmUuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTdGF0aWNDb250cm9scygpOiB2b2lkIHtcbiAgICBjb25zdCB0cmlnZ2VyU3RhcnQgPSAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5lbmdpbmUuZ2V0U25hcHNob3QoKS5zY3JlZW4gIT09ICd0aXRsZScpIHJldHVybjtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuZW5naW5lLnN0YXJ0TmV3Q2FtcGFpZ24oKTtcbiAgICB9O1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1jYW1wYWlnbicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdHJpZ2dlclN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRyaWdnZXJTdGFydCgpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSAmJiB0aGlzLmVuZ2luZS5nZXRTbmFwc2hvdCgpLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRyaWdnZXJTdGFydCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWNhbXBhaWduJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5lbmdpbmUuc3RhcnROZXdDYW1wYWlnbigpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdxdWlsbF9ydXN0bGUnKTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWhlbHAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3F1aWxsX3J1c3RsZScpO1xuICAgICAgdGhpcy5oZWxwT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RwLWNsb3NlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0VG93bihudWxsKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcubW92LXRhYicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBtb3YgPSBidG4uZGF0YXNldC5tb3YgYXMgTW92ZW1lbnRJZDtcbiAgICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0TW92ZW1lbnQobW92KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hbGxvY1ByZXNzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgaWQgPSB0aGlzLmVuZ2luZS5nZXRTbmFwc2hvdCgpLnNlbGVjdGVkVG93bklkO1xuICAgICAgaWYgKGlkKSB0aGlzLmVuZ2luZS5hbGxvY2F0ZVJlc291cmNlKGlkLCAncHJlc3MnKTtcbiAgICB9KTtcbiAgICB0aGlzLmFsbG9jTGVjdHVyZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGlkID0gdGhpcy5lbmdpbmUuZ2V0U25hcHNob3QoKS5zZWxlY3RlZFRvd25JZDtcbiAgICAgIGlmIChpZCkgdGhpcy5lbmdpbmUuYWxsb2NhdGVSZXNvdXJjZShpZCwgJ2xlY3R1cmUnKTtcbiAgICB9KTtcbiAgICB0aGlzLmFsbG9jUGV0aXRpb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBpZCA9IHRoaXMuZW5naW5lLmdldFNuYXBzaG90KCkuc2VsZWN0ZWRUb3duSWQ7XG4gICAgICBpZiAoaWQpIHRoaXMuZW5naW5lLmFsbG9jYXRlUmVzb3VyY2UoaWQsICdwZXRpdGlvbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5FZGl0b3JpYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBpZCA9IHRoaXMuZW5naW5lLmdldFNuYXBzaG90KCkuc2VsZWN0ZWRUb3duSWQ7XG4gICAgICBpZiAoaWQpIHRoaXMuZW5naW5lLnB1Ymxpc2hGaWVyeUVkaXRvcmlhbChpZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNhZmVob3VzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGlkID0gdGhpcy5lbmdpbmUuZ2V0U25hcHNob3QoKS5zZWxlY3RlZFRvd25JZDtcbiAgICAgIGlmIChpZCkgdGhpcy5lbmdpbmUudG9nZ2xlU2FmZWhvdXNlKGlkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZW5kV2Vla0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuZW5naW5lLmFkdmFuY2VXZWVrKCk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHNuYXA6IENhbXBhaWduU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBpc0dhbWVPdmVyID0gc25hcC5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy5tYXN0aGVhZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLm1pZGRsZVJvdy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLmJvdHRvbUJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNHYW1lT3Zlcik7XG5cbiAgICAvLyBUb3AgTWFzdGhlYWQgc3RhdHNcbiAgICBjb25zdCBwYXNzZWRCaWxscyA9IE1PVkVNRU5UX09SREVSLmZpbHRlcigobSkgPT4gc25hcC5iaWxsc1ttXS5wYXNzZWQpLmxlbmd0aDtcbiAgICB0aGlzLmh1ZFdlZWsudGV4dENvbnRlbnQgPSBgJHtNYXRoLm1pbihzbmFwLndlZWssIHNuYXAubWF4V2Vla3MpfSAvICR7c25hcC5tYXhXZWVrc31gO1xuICAgIHRoaXMuaHVkUmVwLnRleHRDb250ZW50ID0gYCR7c25hcC5yZXB1dGF0aW9ufWA7XG4gICAgdGhpcy5iYXJSZXAuc3R5bGUud2lkdGggPSBgJHtzbmFwLnJlcHV0YXRpb259JWA7XG4gICAgdGhpcy5iYXJSZXAuc3R5bGUuYmFja2dyb3VuZCA9IHNuYXAucmVwdXRhdGlvbiA8PSAyNSA/ICcjOWMyYjIzJyA6ICcjYjM4NjM3JztcblxuICAgIHRoaXMuaHVkVW5pdHkudGV4dENvbnRlbnQgPSBgJHtzbmFwLnVuaXR5fWA7XG4gICAgdGhpcy5iYXJVbml0eS5zdHlsZS53aWR0aCA9IGAke3NuYXAudW5pdHl9JWA7XG4gICAgdGhpcy5iYXJVbml0eS5zdHlsZS5iYWNrZ3JvdW5kID0gc25hcC51bml0eSA8PSAyNSA/ICcjOWMyYjIzJyA6ICcjMmQ1ZTQzJztcblxuICAgIHRoaXMuaHVkQmlsbHMudGV4dENvbnRlbnQgPSBgJHtwYXNzZWRCaWxsc30gLyAzYDtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuXG4gICAgLy8gUmVzb3VyY2UgdHJheVxuICAgIHRoaXMucmVzUHJlc3MudGV4dENvbnRlbnQgPSBgJHtzbmFwLnJlc291cmNlc0xlZnQucHJlc3N9IC8gJHtzbmFwLnJlc291cmNlc01heC5wcmVzc31gO1xuICAgIHRoaXMucmVzTGVjdHVyZS50ZXh0Q29udGVudCA9IGAke3NuYXAucmVzb3VyY2VzTGVmdC5sZWN0dXJlfSAvICR7c25hcC5yZXNvdXJjZXNNYXgubGVjdHVyZX1gO1xuICAgIHRoaXMucmVzUGV0aXRpb24udGV4dENvbnRlbnQgPSBgJHtzbmFwLnJlc291cmNlc0xlZnQucGV0aXRpb259IC8gJHtzbmFwLnJlc291cmNlc01heC5wZXRpdGlvbn1gO1xuXG4gICAgLy8gVGlja2VyXG4gICAgdGhpcy50aWNrZXIuaW5uZXJIVE1MID0gYDxzdHJvbmc+RGlzcGF0Y2g6PC9zdHJvbmc+ICR7dGhpcy5lc2NhcGVIdG1sKHNuYXAudGlja2VyTWVzc2FnZSl9YDtcblxuICAgIC8vIFBldGl0aW9uLVNjcm9sbCBCaWxsc1xuICAgIGZvciAoY29uc3QgbW92IG9mIE1PVkVNRU5UX09SREVSKSB7XG4gICAgICBjb25zdCBiaWxsID0gc25hcC5iaWxsc1ttb3ZdO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKChiaWxsLnNpZ25hdHVyZXMgLyBiaWxsLnRhcmdldCkgKiAxMDApKTtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgYmlsbC1jYXJkLSR7bW92fWApITtcbiAgICAgIGNvbnN0IHBjdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGJpbGwtcGN0LSR7bW92fWApITtcbiAgICAgIGNvbnN0IGZpbGxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBiaWxsLWZpbGwtJHttb3Z9YCkhO1xuICAgICAgY29uc3Qgc3RhdHVzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgYmlsbC1zdGF0dXMtJHttb3Z9YCkhO1xuXG4gICAgICBjYXJkLmNsYXNzTGlzdC50b2dnbGUoJ3Bhc3NlZCcsIGJpbGwucGFzc2VkKTtcbiAgICAgIHBjdEVsLnRleHRDb250ZW50ID0gYmlsbC5wYXNzZWQgPyAnUEFTU0VEJyA6IGAke3BjdH0lYDtcbiAgICAgIGZpbGxFbC5zdHlsZS53aWR0aCA9IGAke2JpbGwucGFzc2VkID8gMTAwIDogcGN0fSVgO1xuICAgICAgc3RhdHVzRWwudGV4dENvbnRlbnQgPSBiaWxsLnBhc3NlZCA/ICdFbmFjdGVkIGluIEFsYmFueScgOiBgJHtiaWxsLnNpZ25hdHVyZXN9IC8gJHtiaWxsLnRhcmdldH0gc2lnc2A7XG4gICAgfVxuXG4gICAgLy8gVG93biBEaXNwYXRjaCBEcmF3ZXJcbiAgICBpZiAoaXNQbGF5aW5nICYmIHNuYXAuc2VsZWN0ZWRUb3duSWQpIHtcbiAgICAgIGNvbnN0IHRvd24gPSBzbmFwLnRvd25zW3NuYXAuc2VsZWN0ZWRUb3duSWRdO1xuICAgICAgdGhpcy50b3duUGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRwTmFtZS50ZXh0Q29udGVudCA9IHRvd24ubmFtZTtcbiAgICAgIHRoaXMudHBTdWIudGV4dENvbnRlbnQgPSB0b3duLnN1YnRpdGxlO1xuXG4gICAgICBjb25zdCBvcHBDbGFzcyA9IHRvd24ub3Bwb3NpdGlvbiA+PSA1NSA/ICdiYWRnZSBiYWRnZS1vcHAtaGlnaCcgOiAnYmFkZ2UnO1xuICAgICAgY29uc3QgYmFkZ2VzOiBzdHJpbmdbXSA9IFtcbiAgICAgICAgYDxzcGFuIGNsYXNzPVwiYmFkZ2VcIj4ke3Rvd24uc3BlY2lhbHR5TGFiZWx9PC9zcGFuPmAsXG4gICAgICAgIGA8c3BhbiBjbGFzcz1cIiR7b3BwQ2xhc3N9XCI+T3Bwb3NpdGlvbjogJHt0b3duLm9wcG9zaXRpb259JTwvc3Bhbj5gXG4gICAgICBdO1xuICAgICAgaWYgKHRvd24ubG9jYWxBbGxpYW5jZUFjdGl2ZSkgYmFkZ2VzLnB1c2goJzxzcGFuIGNsYXNzPVwiYmFkZ2UgYmFkZ2UtYWxsaWFuY2VcIj5cdTI2MDUgTG9jYWwgQWxsaWFuY2UgKzM1JTwvc3Bhbj4nKTtcbiAgICAgIGlmICh0b3duLnNhZmVob3VzZUFjdGl2ZSkgYmFkZ2VzLnB1c2goJzxzcGFuIGNsYXNzPVwiYmFkZ2UgYmFkZ2Utc2FmZVwiPlNhZmVob3VzZSBTaGllbGQ8L3NwYW4+Jyk7XG4gICAgICBpZiAodG93bi5yaXZhbFBhbXBobGV0QWN0aXZlKSBiYWRnZXMucHVzaCgnPHNwYW4gY2xhc3M9XCJiYWRnZSBiYWRnZS1vcHAtaGlnaFwiPlJpdmFsIFBhbXBobGV0cyE8L3NwYW4+Jyk7XG4gICAgICB0aGlzLnRwQmFkZ2VzLmlubmVySFRNTCA9IGJhZGdlcy5qb2luKCcnKTtcblxuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5tb3YtdGFiJykuZm9yRWFjaCgodGFiKSA9PiB7XG4gICAgICAgIHRhYi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0YWIuZGF0YXNldC5tb3YgPT09IHNuYXAuc2VsZWN0ZWRNb3ZlbWVudCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5hbGxvY1ByZXNzLmRpc2FibGVkID0gc25hcC5yZXNvdXJjZXNMZWZ0LnByZXNzIDw9IDAgfHwgISFzbmFwLmFjdGl2ZUV2ZW50O1xuICAgICAgdGhpcy5hbGxvY0xlY3R1cmUuZGlzYWJsZWQgPSBzbmFwLnJlc291cmNlc0xlZnQubGVjdHVyZSA8PSAwIHx8ICEhc25hcC5hY3RpdmVFdmVudDtcbiAgICAgIHRoaXMuYWxsb2NQZXRpdGlvbi5kaXNhYmxlZCA9IHNuYXAucmVzb3VyY2VzTGVmdC5wZXRpdGlvbiA8PSAwIHx8ICEhc25hcC5hY3RpdmVFdmVudDtcblxuICAgICAgLy8gQXNzaWduZWQgY2hpcHNcbiAgICAgIHRoaXMudHBBc3NpZ25lZC5pbm5lckhUTUwgPSAnJztcbiAgICAgIGlmICh0b3duLmFzc2lnbm1lbnRzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aGlzLnRwQXNzaWduZWQuaW5uZXJIVE1MID0gJzxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6IzZjNWI0YTtmb250LXN0eWxlOml0YWxpYztcIj5ObyByZXNvdXJjZXMgYXNzaWduZWQgeWV0Ljwvc3Bhbj4nO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZm9yIChjb25zdCBhc2cgb2YgdG93bi5hc3NpZ25tZW50cykge1xuICAgICAgICAgIGNvbnN0IGNoaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgICBjaGlwLmNsYXNzTmFtZSA9ICdhc3NpZ25lZC1jaGlwJztcbiAgICAgICAgICBjaGlwLmRhdGFzZXQubW92ID0gYXNnLm1vdmVtZW50O1xuICAgICAgICAgIGNvbnN0IHJlc0xhYmVsID0gYXNnLnJlc291cmNlID09PSAncHJlc3MnID8gJ1ByZXNzJyA6IGFzZy5yZXNvdXJjZSA9PT0gJ2xlY3R1cmUnID8gJ0xlY3R1cmUnIDogJ1BldGl0aW9uJztcbiAgICAgICAgICBjaGlwLnRleHRDb250ZW50ID0gYCR7cmVzTGFiZWx9IFx1MDBCNyAke01PVkVNRU5UU1thc2cubW92ZW1lbnRdLnNob3J0TmFtZX0gXHUwMEQ3YDtcbiAgICAgICAgICBjaGlwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5lbmdpbmUucmVjYWxsQXNzaWdubWVudCh0b3duLmlkLCBhc2cuaWQpKTtcbiAgICAgICAgICB0aGlzLnRwQXNzaWduZWQuYXBwZW5kQ2hpbGQoY2hpcCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gVGFjdGljcyBidXR0b25zXG4gICAgICB0aGlzLmJ0bkVkaXRvcmlhbC5kaXNhYmxlZCA9IHRvd24uZWRpdG9yaWFsUHVibGlzaGVkIHx8IHNuYXAucmVzb3VyY2VzTGVmdC5wcmVzcyA8PSAwIHx8ICEhc25hcC5hY3RpdmVFdmVudDtcbiAgICAgIHRoaXMuYnRuRWRpdG9yaWFsLnRleHRDb250ZW50ID0gdG93bi5lZGl0b3JpYWxQdWJsaXNoZWRcbiAgICAgICAgPyAnRWRpdG9yaWFsIFByaW50ZWQnXG4gICAgICAgIDogdG93bi5yaXZhbFBhbXBobGV0QWN0aXZlXG4gICAgICAgICAgPyAnQ291bnRlciBQYW1waGxldHMgKDEgUHJlc3MpJ1xuICAgICAgICAgIDogJ0ZpZXJ5IEVkaXRvcmlhbCAoMSBQcmVzcyknO1xuICAgICAgdGhpcy5idG5TYWZlaG91c2UudGV4dENvbnRlbnQgPSB0b3duLnNhZmVob3VzZUFjdGl2ZSA/ICdTYWZlaG91c2U6IEFjdGl2ZScgOiAnU2FmZWhvdXNlOiBPZmYnO1xuXG4gICAgICAvLyBDb25uZWN0ZWQgcm91dGVzIChDb2RlZCBDb3VyaWVyIHRvZ2dsZSArIHdlYXRoZXIgc3RhdHVzKVxuICAgICAgY29uc3QgY29ubmVjdGVkID0gc25hcC5yb3V0ZXMuZmlsdGVyKChyKSA9PiByLmZyb20gPT09IHRvd24uaWQgfHwgci50byA9PT0gdG93bi5pZCk7XG4gICAgICB0aGlzLnRwUm91dGVzLmlubmVySFRNTCA9IGA8ZGl2IGNsYXNzPVwidHJheS1oZWFkaW5nXCI+Q291cmllciBSb3V0ZXMgKCR7c25hcC5jb2RlZENvdXJpZXJzVXNlZH0vJHtzbmFwLmNvZGVkQ291cmllcnNNYXh9IENvZGVkKTwvZGl2PmA7XG4gICAgICBmb3IgKGNvbnN0IHIgb2YgY29ubmVjdGVkKSB7XG4gICAgICAgIGNvbnN0IG90aGVySWQgPSByLmZyb20gPT09IHRvd24uaWQgPyByLnRvIDogci5mcm9tO1xuICAgICAgICBjb25zdCBvdGhlck5hbWUgPSBzbmFwLnRvd25zW290aGVySWRdLm5hbWU7XG4gICAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICByb3cuY2xhc3NOYW1lID0gJ3JvdXRlLWl0ZW0nO1xuXG4gICAgICAgIGNvbnN0IHN0YXR1cyA9IHIud2VhdGhlckRlbGF5ZWRcbiAgICAgICAgICA/IHIuY29kZWRDb3VyaWVyXG4gICAgICAgICAgICA/ICdTdG9ybSBCeXBhc3NlZCdcbiAgICAgICAgICAgIDogJ1dlYXRoZXIgRGVsYXkhJ1xuICAgICAgICAgIDogci5hbGxpYW5jZUZsb3dBY3RpdmVcbiAgICAgICAgICAgID8gJ0NvYWxpdGlvbiBMaW5rJ1xuICAgICAgICAgICAgOiAnQ2xlYXInO1xuXG4gICAgICAgIGNvbnN0IGxlZnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIGxlZnQuaW5uZXJIVE1MID0gYDxzdHJvbmc+XHUyMTkyICR7dGhpcy5lc2NhcGVIdG1sKG90aGVyTmFtZSl9PC9zdHJvbmc+IDxzbWFsbCBzdHlsZT1cImNvbG9yOiR7ci53ZWF0aGVyRGVsYXllZCAmJiAhci5jb2RlZENvdXJpZXIgPyAnIzljMmIyMycgOiAnIzVhNGEzYSd9XCI+KCR7c3RhdHVzfSk8L3NtYWxsPmA7XG5cbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSBgZWQtYnRuIGVkLWJ0bi1zbSR7ci5jb2RlZENvdXJpZXIgPyAnIGVkLWJ0bi1icmFzcycgOiAnJ31gO1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSByLmNvZGVkQ291cmllciA/ICdDb2RlZDogT24nIDogJ0NvZGUgUm91dGUnO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS50b2dnbGVDb2RlZENvdXJpZXIoci5pZCkpO1xuXG4gICAgICAgIHJvdy5hcHBlbmRDaGlsZChsZWZ0KTtcbiAgICAgICAgcm93LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICAgIHRoaXMudHBSb3V0ZXMuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50b3duUGFuZWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5lbmRXZWVrQnRuLmRpc2FibGVkID0gISFzbmFwLmFjdGl2ZUV2ZW50IHx8ICFpc1BsYXlpbmc7XG5cbiAgICAvLyBHYXpldHRlIEV2ZW50IE1vZGFsXG4gICAgaWYgKHNuYXAuYWN0aXZlRXZlbnQgJiYgaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLmV2ZW50T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLmxhc3RFdmVudElkICE9PSBzbmFwLmFjdGl2ZUV2ZW50LmlkKSB7XG4gICAgICAgIHRoaXMubGFzdEV2ZW50SWQgPSBzbmFwLmFjdGl2ZUV2ZW50LmlkO1xuICAgICAgICB0aGlzLmV2S2lja2VyLnRleHRDb250ZW50ID0gc25hcC5hY3RpdmVFdmVudC5raWNrZXI7XG4gICAgICAgIHRoaXMuZXZUaXRsZS50ZXh0Q29udGVudCA9IHNuYXAuYWN0aXZlRXZlbnQudGl0bGU7XG4gICAgICAgIHRoaXMuZXZCb2R5LnRleHRDb250ZW50ID0gc25hcC5hY3RpdmVFdmVudC5ib2R5O1xuICAgICAgICB0aGlzLmV2Q2hvaWNlcy5pbm5lckhUTUwgPSAnJztcbiAgICAgICAgc25hcC5hY3RpdmVFdmVudC5jaG9pY2VzLmZvckVhY2goKGNob2ljZSwgaWR4KSA9PiB7XG4gICAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdjaG9pY2UtYnRuJztcbiAgICAgICAgICBidG4uaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+JHt0aGlzLmVzY2FwZUh0bWwoY2hvaWNlLmxhYmVsKX08L3NwYW4+PHNwYW4gY2xhc3M9XCJjaG9pY2UtZWZmZWN0XCI+JHt0aGlzLmVzY2FwZUh0bWwoY2hvaWNlLmVmZmVjdEhpbnQpfTwvc3Bhbj5gO1xuICAgICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW5naW5lLnJlc29sdmVFdmVudENob2ljZShpZHgpKTtcbiAgICAgICAgICB0aGlzLmV2Q2hvaWNlcy5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ldmVudE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmxhc3RFdmVudElkID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyBWaWN0b3J5IC8gRGVmZWF0IEJyb2Fkc2hlZXRcbiAgICBpZiAoaXNHYW1lT3Zlcikge1xuICAgICAgdGhpcy5nb0tpY2tlci50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeVxuICAgICAgICA/ICdFeHRyYSBFZGl0aW9uIFx1MDBCNyBIaXN0b3JpYyBSZWZvcm0gRW5hY3RlZCEnXG4gICAgICAgIDogJ0V4dHJhIEVkaXRpb24gXHUwMEI3IFNlc3Npb24gQWRqb3VybmVkJztcbiAgICAgIHRoaXMuZ29UaXRsZS50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeSA/ICdSZWZvcm0gQ29hbGl0aW9uIFRyaXVtcGhhbnQhJyA6ICdDYW1wYWlnbiBBZGpvdXJuZWQnO1xuICAgICAgdGhpcy5nb0JvZHkudGV4dENvbnRlbnQgPSBzbmFwLmVuZFJlYXNvbjtcbiAgICAgIHRoaXMuZ29TdW1tYXJ5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPjxzdHJvbmc+QmlsbHMgRW5hY3RlZDo8L3N0cm9uZz4gJHtwYXNzZWRCaWxsc30gLyAzPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj48c3Ryb25nPlRvdGFsIFNpZ25hdHVyZXM6PC9zdHJvbmc+ICR7c25hcC50b3RhbFNpZ25hdHVyZXMudG9Mb2NhbGVTdHJpbmcoKX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPjxzdHJvbmc+RmluYWwgUmVwdXRhdGlvbjo8L3N0cm9uZz4gJHtzbmFwLnJlcHV0YXRpb259IC8gMTAwPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj48c3Ryb25nPkNvYWxpdGlvbiBVbml0eTo8L3N0cm9uZz4gJHtzbmFwLnVuaXR5fSAvIDEwMDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGVzY2FwZUh0bWwoc3RyOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHJldHVybiBzdHIucmVwbGFjZSgvJi9nLCAnJmFtcDsnKS5yZXBsYWNlKC88L2csICcmbHQ7JykucmVwbGFjZSgvPi9nLCAnJmd0OycpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFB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
