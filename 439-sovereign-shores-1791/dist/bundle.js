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

  // ../tmp/pf-build-phaser-shim-E3KHtb/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-E3KHtb/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/campaignData.ts
  var FACTION_META = {
    liberation: {
      name: "Liberation Army",
      textureKey: "token_liberation",
      color: 1993544,
      hex: "#2f9668"
    },
    france: {
      name: "France",
      textureKey: "token_france",
      color: 2512028,
      hex: "#3b73c9"
    },
    spain: {
      name: "Spain",
      textureKey: "token_spain",
      color: 12749342,
      hex: "#d69d2c"
    },
    britain: {
      name: "Britain",
      textureKey: "token_britain",
      color: 10889510,
      hex: "#c93a36"
    }
  };
  var TERRAIN_DEFENSE_BONUS = {
    mountain: 0.75,
    port: 0.25,
    valley: 0.15
  };
  var TERRAIN_LABELS = {
    mountain: "Mountain Ridge",
    valley: "Fertile Valley",
    port: "Coastal Harbor"
  };
  var INITIAL_REGIONS = [
    {
      id: "plaine_du_nord",
      name: "Plaine du Nord",
      terrain: "valley",
      nx: 0.43,
      ny: 0.24,
      neighbors: ["cap_francais", "massif_du_nord", "gonaives"],
      initialOwner: "liberation",
      initialGarrison: 7,
      baseFood: 10,
      initialCropLevel: 1,
      description: "Cradle of the 1791 uprising. Rich plains linking northern ports to the mountains."
    },
    {
      id: "cap_francais",
      name: "Cap-Fran\xE7ais",
      terrain: "port",
      nx: 0.57,
      ny: 0.21,
      neighbors: ["plaine_du_nord", "massif_du_nord"],
      initialOwner: "france",
      initialGarrison: 6,
      baseFood: 6,
      initialCropLevel: 0,
      description: "Wealthiest harbor in the Caribbean. Key French expeditionary landing port."
    },
    {
      id: "massif_du_nord",
      name: "Massif du Nord",
      terrain: "mountain",
      nx: 0.65,
      ny: 0.32,
      neighbors: ["cap_francais", "plaine_du_nord", "artibonite", "mornes_matheux"],
      initialOwner: "liberation",
      initialGarrison: 8,
      baseFood: 6,
      initialCropLevel: 0,
      description: "Emerald mountain passes granting +75% defense and devastating ambush attrition."
    },
    {
      id: "gonaives",
      name: "Gona\xEFves",
      terrain: "port",
      nx: 0.32,
      ny: 0.39,
      neighbors: ["plaine_du_nord", "artibonite", "port_au_prince"],
      initialOwner: "france",
      initialGarrison: 5,
      baseFood: 7,
      initialCropLevel: 0,
      description: "Sunlit western cove & crossroads. Historic site destined for the 1804 Declaration."
    },
    {
      id: "artibonite",
      name: "Artibonite Valley",
      terrain: "valley",
      nx: 0.55,
      ny: 0.44,
      neighbors: ["massif_du_nord", "gonaives", "mornes_matheux", "port_au_prince"],
      initialOwner: "liberation",
      initialGarrison: 6,
      baseFood: 12,
      initialCropLevel: 0,
      description: "River breadbasket of Saint-Domingue. Prime soil for cassava, maize, and plantains."
    },
    {
      id: "mornes_matheux",
      name: "Mornes des Matheux",
      terrain: "mountain",
      nx: 0.79,
      ny: 0.44,
      neighbors: ["massif_du_nord", "artibonite", "port_au_prince", "jacmel"],
      initialOwner: "spain",
      initialGarrison: 6,
      baseFood: 6,
      initialCropLevel: 0,
      description: "Eastern mountain ridge guarding the frontier. Grants +75% defense and ambush terrain."
    },
    {
      id: "port_au_prince",
      name: "Port-au-Prince",
      terrain: "port",
      nx: 0.47,
      ny: 0.59,
      neighbors: ["gonaives", "artibonite", "mornes_matheux", "les_cayes", "jacmel"],
      initialOwner: "france",
      initialGarrison: 7,
      baseFood: 7,
      initialCropLevel: 0,
      description: "Grand bay colonial seat and central harbor connecting north and south."
    },
    {
      id: "les_cayes",
      name: "Les Cayes & La Hotte",
      terrain: "mountain",
      nx: 0.57,
      ny: 0.74,
      neighbors: ["port_au_prince", "jacmel"],
      initialOwner: "liberation",
      initialGarrison: 6,
      baseFood: 8,
      initialCropLevel: 0,
      description: "Rugged southern peaks above coastal coves. Strong mountain bastion (+75% defense)."
    },
    {
      id: "jacmel",
      name: "Jacmel",
      terrain: "port",
      nx: 0.78,
      ny: 0.78,
      neighbors: ["mornes_matheux", "port_au_prince", "les_cayes"],
      initialOwner: "britain",
      initialGarrison: 6,
      baseFood: 7,
      initialCropLevel: 0,
      description: "Sunlit southern trading harbor coveted by British maritime squadrons."
    }
  ];
  function createInitialEmpires() {
    return {
      france: {
        id: "france",
        name: "France",
        status: "hostile",
        attitude: 28,
        pactTurnsLeft: 0,
        rivalryCooldown: 0,
        colorHex: "#3b73c9"
      },
      spain: {
        id: "spain",
        name: "Spain",
        status: "neutral",
        attitude: 52,
        pactTurnsLeft: 0,
        rivalryCooldown: 0,
        colorHex: "#d69d2c"
      },
      britain: {
        id: "britain",
        name: "Britain",
        status: "neutral",
        attitude: 42,
        pactTurnsLeft: 0,
        rivalryCooldown: 0,
        colorHex: "#c93a36"
      }
    };
  }
  var CAMPAIGN_EVENTS = [
    {
      id: "ev_1793_spanish_muskets",
      year: 1793,
      kicker: "1793 \xB7 Frontier Envoy",
      title: "Spanish Crown Offers Arms Against France",
      description: "Madrid seeks to seize Saint-Domingue from revolutionary France and offers muskets and provisions along the eastern ridges\u2014if you strike French harbors.",
      choices: [
        {
          id: "accept_spain",
          label: "Accept Spanish Arms & Tactical Truce",
          effectText: "+20 Food, +3 Regiments, Spain +25 Attitude, France -15 Attitude",
          apply: (ctx) => {
            ctx.addFood(20);
            ctx.reinforceLiberation(3);
            ctx.shiftEmpire("spain", 25, "allied");
            ctx.shiftEmpire("france", -15, "hostile");
            return "Spanish crates of powder reach Massif du Nord; temporary frontier truce sealed.";
          }
        },
        {
          id: "stay_independent",
          label: "Refuse Foreign Terms & Rally Autonomous Militias",
          effectText: "+12 Morale, +18 Leverage, Spain -10 Attitude",
          apply: (ctx) => {
            ctx.addMorale(12);
            ctx.addLeverage(18);
            ctx.shiftEmpire("spain", -10);
            return "Your refusal inspires island-wide resolve and boosts Diplomatic Leverage.";
          }
        }
      ]
    },
    {
      id: "ev_1794_abolition_decree",
      year: 1794,
      kicker: "1794 \xB7 Shifting Alliances",
      title: "Paris Decree of Abolition vs. British Landing",
      description: "The French Republic proclaims emancipation to win your support against invading British fleets\u2014yet colonial planters still whisper betrayal.",
      choices: [
        {
          id: "align_france",
          label: "Leverage the Decree & Turn Against Britain",
          effectText: "+15 Morale, France becomes Allied (+35), Britain Hostile (-25)",
          apply: (ctx) => {
            ctx.addMorale(15);
            ctx.shiftEmpire("france", 35, "allied");
            ctx.shiftEmpire("britain", -25, "hostile");
            return "Emancipation is proclaimed across the valleys! French ports stand down while Britain attacks.";
          }
        },
        {
          id: "play_both",
          label: "Demand Autonomous Command & Sow Anglo-French Strife",
          effectText: "+22 Leverage, +10 Food, Both Empires Distracted",
          apply: (ctx) => {
            ctx.addLeverage(22);
            ctx.addFood(10);
            ctx.shiftEmpire("france", 10);
            ctx.shiftEmpire("britain", -10);
            return "Rival European admirals clash at sea while your mountain strongholds grow stronger.";
          }
        }
      ]
    },
    {
      id: "ev_1796_tribute_demand",
      year: 1796,
      kicker: "1796 \xB7 Sudden Tribute Demand",
      title: "British Admiralty Demands Sugar Tribute",
      description: "A British squadron off Jacmel threatens a total coastal blockade unless you surrender 30 Provisions in export tribute.",
      choices: [
        {
          id: "defy_tribute",
          label: "Defy the Blockade & Feed the People",
          effectText: "+14 Morale, +15 Leverage, Britain launches +3 Regiments",
          apply: (ctx) => {
            ctx.addMorale(14);
            ctx.addLeverage(15);
            ctx.shiftEmpire("britain", -20, "hostile");
            const loc = ctx.spawnExpedition("britain", 3);
            return `You reject colonial tribute! British marines reinforce ${loc}, but morale surges.`;
          }
        },
        {
          id: "pay_tribute",
          label: "Pay Temporary Tribute to Buy Time",
          effectText: "-28 Food, -6 Morale, Britain Neutral (+25)",
          apply: (ctx) => {
            ctx.addFood(-28);
            ctx.addMorale(-6);
            ctx.shiftEmpire("britain", 25, "neutral");
            return "Merchant sloops deliver provisions to lift the blockade, buying precious seasons.";
          }
        }
      ]
    },
    {
      id: "ev_1799_betrayed_pact",
      year: 1799,
      kicker: "1799 \xB7 Betrayed Pact!",
      title: "Secret European Treaty Leaks from Madrid",
      description: "Envoys uncover a secret European pact: rival powers conspired to partition Saint-Domingue and restore plantation rule!",
      choices: [
        {
          id: "expose_betrayal",
          label: "Expose the Treachery & Fortify the Mornes",
          effectText: "+16 Morale, +3 Regiments, Spain & France marked Betrayed",
          apply: (ctx) => {
            ctx.addMorale(16);
            ctx.reinforceLiberation(3);
            ctx.shiftEmpire("spain", -25, "betrayed");
            ctx.shiftEmpire("france", -20, "betrayed");
            return "News of European treachery unites the mountains; volunteers pour into the Liberation Army!";
          }
        },
        {
          id: "trade_britain",
          label: "Sign Secret Maritime Trade Convention with Britain",
          effectText: "+30 Food, +15 Leverage, Britain Neutral (+22), France -20",
          apply: (ctx) => {
            ctx.addFood(30);
            ctx.addLeverage(15);
            ctx.shiftEmpire("britain", 22, "neutral");
            ctx.shiftEmpire("france", -20, "betrayed");
            return "Open trade ships unload grain at coastal ports while European rivals fume.";
          }
        }
      ]
    },
    {
      id: "ev_1802_expedition_armada",
      year: 1802,
      kicker: "1802 \xB7 Great Expeditionary Wave",
      title: "Imperial Armada Sails to Restore Slavery",
      description: "A massive European expeditionary fleet appears on the northern horizon with orders to disarm the Liberation Army and undo universal emancipation!",
      choices: [
        {
          id: "scorched_mountains",
          label: "Retreat to Emerald Ridges & Unleash Mountain Ambush",
          effectText: "+15 Morale, +4 Regiments, France lands +4 Regiments",
          apply: (ctx) => {
            ctx.addMorale(15);
            ctx.reinforceLiberation(4);
            ctx.shiftEmpire("france", -40, "betrayed");
            const loc = ctx.spawnExpedition("france", 4);
            return `Expeditionary troops storm ${loc}, but mountain citadels stand ready for decisive resistance!`;
          }
        },
        {
          id: "diplomatic_wedge",
          label: "Play Britain Against the Armada with Urgent Envoys",
          effectText: "-20 Leverage, France lands only +2 Regiments, Britain Neutral",
          apply: (ctx) => {
            ctx.addLeverage(-20);
            ctx.shiftEmpire("france", -30, "hostile");
            ctx.shiftEmpire("britain", 20, "neutral");
            const loc = ctx.spawnExpedition("france", 2);
            return `British frigates harass the armada's supply lines, cutting the landing at ${loc} in half!`;
          }
        }
      ]
    }
  ];

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onSceneReady;
    mapImage;
    routeGraphics;
    pulseGraphics;
    nodes = {};
    glints = [];
    mapBounds = { x: 0, y: 0, width: 1280, height: 640 };
    elapsed = 0;
    resizeHandler;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim, onReady) {
      this.sim = sim;
      this.onSceneReady = onReady;
    }
    preload() {
      this.load.image("map_bg", "assets/backgrounds/saint_domingue_map.png");
      this.load.image("token_liberation", "assets/sprites/token_liberation.png");
      this.load.image("token_france", "assets/sprites/token_france.png");
      this.load.image("token_spain", "assets/sprites/token_spain.png");
      this.load.image("token_britain", "assets/sprites/token_britain.png");
      this.load.image("icon_crops", "assets/sprites/icon_crops.png");
    }
    create() {
      this.nodes = {};
      this.glints = [];
      this.elapsed = 0;
      this.mapImage = this.add.image(0, 0, "map_bg").setOrigin(0.5, 0.5).setDepth(0);
      const seaPoints = [
        [0.14, 0.22],
        [0.22, 0.16],
        [0.09, 0.44],
        [0.26, 0.56],
        [0.34, 0.72],
        [0.42, 0.85],
        [0.89, 0.86],
        [0.92, 0.24]
      ];
      for (let i = 0; i < seaPoints.length; i++) {
        const [nx, ny] = seaPoints[i];
        const dot = this.add.circle(0, 0, 3.5, 16643548, 0.35).setDepth(1);
        this.glints.push({ sprite: dot, baseX: nx, baseY: ny, phase: i * 0.9, speed: 1.4 + i % 3 * 0.3 });
      }
      this.routeGraphics = this.add.graphics().setDepth(2);
      this.pulseGraphics = this.add.graphics().setDepth(3);
      for (const region of Object.values(this.sim.state.regions)) {
        this.createRegionNode(region);
      }
      const onState = (st) => this.syncFromState(st);
      const onMarch = (fromId, toId, faction) => this.playMarchAnimation(fromId, toId, faction);
      const onBattle = (res) => this.playBattleFeedback(res);
      const onCrops = (regionId) => this.playSparkleBurst(regionId, 7135390, "+12 Food/yr");
      const onFortify = (regionId) => this.playSparkleBurst(regionId, 15188589, "+25% Fortified");
      const onIndependence = () => this.playVictoryCelebration();
      this.sim.on("stateChanged", onState);
      this.sim.on("troopsMarched", onMarch);
      this.sim.on("battleResolved", onBattle);
      this.sim.on("cropsDiversified", onCrops);
      this.sim.on("regionFortified", onFortify);
      this.sim.on("independenceProclaimed", onIndependence);
      this.layoutMap(this.scale.width, this.scale.height);
      this.syncFromState(this.sim.state);
      this.resizeHandler = (gameSize) => {
        this.layoutMap(gameSize.width, gameSize.height);
        this.syncFromState(this.sim.state);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        this.sim.off("stateChanged", onState);
        this.sim.off("troopsMarched", onMarch);
        this.sim.off("battleResolved", onBattle);
        this.sim.off("cropsDiversified", onCrops);
        this.sim.off("regionFortified", onFortify);
        this.sim.off("independenceProclaimed", onIndependence);
      });
      if (this.onSceneReady) {
        this.onSceneReady();
      }
    }
    createRegionNode(region) {
      const container = this.add.container(0, 0).setDepth(5);
      const ring = this.add.circle(0, 0, 32, 15188589, 0).setStrokeStyle(3, 15188589, 0);
      const shieldRing = this.add.circle(0, 0, 27, 0, 0).setStrokeStyle(2.5, 16245665, 0);
      const backdrop = this.add.circle(0, 0, 24, 1708555, 0.92).setStrokeStyle(2, 12884549, 0.9);
      const emblem = this.add.image(0, 0, FACTION_META[region.owner].textureKey).setDisplaySize(44, 44);
      const cropBadge = this.add.image(-20, -18, "icon_crops").setDisplaySize(22, 22).setVisible(region.cropLevel > 0);
      const garrisonBg = this.add.circle(19, 16, 12, 2037005, 0.96).setStrokeStyle(1.8, 15188589, 1);
      const garrisonText = this.add.text(19, 16, String(region.garrison), {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#fff6de"
      }).setOrigin(0.5);
      const namePlate = this.add.text(0, 33, region.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#fff6e0",
        backgroundColor: "rgba(24, 16, 10, 0.86)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0);
      const defPct = Math.round(TERRAIN_DEFENSE_BONUS[region.terrain] * 100);
      const terrainIcon = region.terrain === "mountain" ? "\u25B2" : region.terrain === "port" ? "\u2693" : "\u273F";
      const terrainTag = this.add.text(0, -34, `${terrainIcon} +${defPct}%`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: region.terrain === "mountain" ? "#9cf5c5" : "#f2d99b",
        backgroundColor: "rgba(22, 16, 11, 0.82)",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5, 1);
      container.add([ring, shieldRing, backdrop, emblem, cropBadge, garrisonBg, garrisonText, namePlate, terrainTag]);
      const hitZone = this.add.circle(0, 0, 34, 16777215, 1e-3).setInteractive({ useHandCursor: true });
      container.add(hitZone);
      hitZone.on("pointerdown", () => {
        this.sim.selectRegion(region.id);
      });
      hitZone.on("pointerover", () => {
        this.tweens.add({ targets: emblem, scale: 44 / 256 * 1.12, duration: 110, ease: "Quad.easeOut" });
      });
      hitZone.on("pointerout", () => {
        this.tweens.add({ targets: emblem, scale: 44 / 256, duration: 110, ease: "Quad.easeOut" });
      });
      this.nodes[region.id] = {
        id: region.id,
        container,
        ring,
        shieldRing,
        backdrop,
        emblem,
        cropBadge,
        garrisonBg,
        garrisonText,
        namePlate,
        terrainTag
      };
    }
    mapToWorld(nx, ny) {
      return {
        x: this.mapBounds.x + nx * this.mapBounds.width,
        y: this.mapBounds.y + ny * this.mapBounds.height
      };
    }
    layoutMap(viewW, viewH) {
      const texW = 2048;
      const texH = 1024;
      const coverScale = Math.max(viewW / texW, viewH / texH);
      const containScale = Math.min(viewW / texW, viewH / texH);
      const scale = Math.min(coverScale, containScale * 1.16);
      const dispW = texW * scale;
      const dispH = texH * scale;
      this.mapImage.setPosition(viewW * 0.5, viewH * 0.5).setDisplaySize(dispW, dispH);
      this.mapBounds = {
        x: viewW * 0.5 - dispW * 0.5,
        y: viewH * 0.5 - dispH * 0.5,
        width: dispW,
        height: dispH
      };
      const nodeScale = import_phaser.default.Math.Clamp(Math.min(viewW, viewH) / 720, 0.72, 1.08);
      for (const region of Object.values(this.sim.state.regions)) {
        const node = this.nodes[region.id];
        if (!node) continue;
        const pos = this.mapToWorld(region.nx, region.ny);
        node.container.setPosition(pos.x, pos.y).setScale(nodeScale);
      }
      for (const g of this.glints) {
        const p = this.mapToWorld(g.baseX, g.baseY);
        g.sprite.setPosition(p.x, p.y);
      }
      this.drawRoutes(this.sim.state);
    }
    syncFromState(st) {
      if (!this.routeGraphics) return;
      const marchSrc = st.marchSourceId ? st.regions[st.marchSourceId] : null;
      for (const region of Object.values(st.regions)) {
        const node = this.nodes[region.id];
        if (!node) continue;
        const meta = FACTION_META[region.owner];
        node.emblem.setTexture(meta.textureKey).setDisplaySize(44, 44);
        node.garrisonText.setText(String(region.garrison));
        node.garrisonBg.setFillStyle(region.owner === "liberation" ? 1460786 : 2758675, 0.96);
        node.cropBadge.setVisible(region.cropLevel > 0);
        node.shieldRing.setStrokeStyle(2.5, 16245665, region.fortified ? 0.95 : 0);
        const isSelected = st.selectedRegionId === region.id;
        const isMarchTarget = Boolean(marchSrc && marchSrc.neighbors.includes(region.id));
        if (isMarchTarget) {
          const targetColor = region.owner === "liberation" ? 7135390 : 16739164;
          node.ring.setStrokeStyle(4, targetColor, 0.95).setFillStyle(targetColor, 0.18);
        } else if (isSelected) {
          node.ring.setStrokeStyle(3.5, 16110202, 0.95).setFillStyle(16110202, 0.14);
        } else {
          node.ring.setStrokeStyle(2, 15188589, 0).setFillStyle(15188589, 0);
        }
      }
      this.drawRoutes(st);
    }
    drawRoutes(st) {
      this.routeGraphics.clear();
      const drawn = /* @__PURE__ */ new Set();
      const marchSrc = st.marchSourceId ? st.regions[st.marchSourceId] : null;
      for (const region of Object.values(st.regions)) {
        const p1 = this.mapToWorld(region.nx, region.ny);
        for (const nId of region.neighbors) {
          const pairKey = [region.id, nId].sort().join("--");
          if (drawn.has(pairKey)) continue;
          drawn.add(pairKey);
          const other = st.regions[nId];
          if (!other) continue;
          const p2 = this.mapToWorld(other.nx, other.ny);
          const isActiveRoute = marchSrc && (marchSrc.id === region.id && marchSrc.neighbors.includes(nId) || marchSrc.id === nId && marchSrc.neighbors.includes(region.id));
          if (isActiveRoute) {
            const target = marchSrc.id === region.id ? other : region;
            const color = target.owner === "liberation" ? 7135390 : 16739164;
            this.routeGraphics.lineStyle(4, color, 0.9);
            this.routeGraphics.lineBetween(p1.x, p1.y, p2.x, p2.y);
          } else {
            this.routeGraphics.lineStyle(2.5, 2957074, 0.55);
            this.drawDashedLine(p1.x, p1.y, p2.x, p2.y, 8, 6);
          }
        }
      }
    }
    drawDashedLine(x1, y1, x2, y2, dash, gap) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist <= 0) return;
      const step = dash + gap;
      const ux = dx / dist;
      const uy = dy / dist;
      for (let d = 0; d < dist; d += step) {
        const end = Math.min(d + dash, dist);
        this.routeGraphics.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * end, y1 + uy * end);
      }
    }
    playMarchAnimation(fromId, toId, faction) {
      const from = this.sim.state.regions[fromId];
      const to = this.sim.state.regions[toId];
      if (!from || !to) return;
      const p1 = this.mapToWorld(from.nx, from.ny);
      const p2 = this.mapToWorld(to.nx, to.ny);
      const token = this.add.image(p1.x, p1.y, FACTION_META[faction].textureKey).setDisplaySize(32, 32).setDepth(12);
      this.tweens.add({
        targets: token,
        x: p2.x,
        y: p2.y,
        duration: 420,
        ease: "Cubic.easeInOut",
        onComplete: () => token.destroy()
      });
    }
    playBattleFeedback(res) {
      const target = this.sim.state.regions[res.toId];
      if (!target) return;
      const pos = this.mapToWorld(target.nx, target.ny);
      const color = res.ambushTriggered ? 7135390 : res.attacker === "liberation" && res.attackerWon ? 16110202 : 16739164;
      const wave = this.add.circle(pos.x, pos.y, 16, color, 0.35).setStrokeStyle(3, color, 1).setDepth(11);
      this.tweens.add({
        targets: wave,
        radius: 56,
        alpha: 0,
        duration: 520,
        ease: "Quad.easeOut",
        onComplete: () => wave.destroy()
      });
      const label = res.ambushTriggered ? "MOUNTAIN AMBUSH!" : res.attacker === "liberation" && res.attackerWon ? "LIBERATED!" : res.attackerWon ? "SEIZED!" : "HELD!";
      this.spawnFloatingText(pos.x, pos.y - 26, label, res.ambushTriggered ? "#8ff5be" : "#ffe394");
    }
    playSparkleBurst(regionId, color, text) {
      const reg = this.sim.state.regions[regionId];
      if (!reg) return;
      const pos = this.mapToWorld(reg.nx, reg.ny);
      const ring = this.add.circle(pos.x, pos.y, 18, color, 0.2).setStrokeStyle(3, color, 0.95).setDepth(11);
      this.tweens.add({
        targets: ring,
        radius: 48,
        alpha: 0,
        duration: 460,
        ease: "Quad.easeOut",
        onComplete: () => ring.destroy()
      });
      this.spawnFloatingText(pos.x, pos.y - 26, text, "#a8f7c9");
    }
    playVictoryCelebration() {
      for (const region of Object.values(this.sim.state.regions)) {
        if (region.owner === "liberation") {
          const pos = this.mapToWorld(region.nx, region.ny);
          const burst = this.add.circle(pos.x, pos.y, 14, 16242812, 0.4).setDepth(12);
          this.tweens.add({
            targets: burst,
            radius: 72,
            alpha: 0,
            duration: 900,
            ease: "Cubic.easeOut",
            onComplete: () => burst.destroy()
          });
        }
      }
    }
    spawnFloatingText(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        stroke: "#1c120a",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(15);
      this.tweens.add({
        targets: t,
        y: y - 34,
        alpha: 0,
        duration: 1100,
        ease: "Quad.easeOut",
        onComplete: () => t.destroy()
      });
    }
    update(_time, delta) {
      this.elapsed += delta * 1e-3;
      for (const g of this.glints) {
        const a = 0.16 + 0.24 * (0.5 + 0.5 * Math.sin(this.elapsed * g.speed + g.phase));
        g.sprite.setAlpha(a);
      }
      this.pulseGraphics.clear();
      const selId = this.sim?.state?.selectedRegionId;
      if (selId && this.sim.state.screen === "playing") {
        const reg = this.sim.state.regions[selId];
        if (reg) {
          const p = this.mapToWorld(reg.nx, reg.ny);
          const r = 34 + Math.sin(this.elapsed * 4.5) * 4;
          this.pulseGraphics.lineStyle(2, 16110202, 0.55);
          this.pulseGraphics.strokeCircle(p.x, p.y, r);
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

  // src/systems/audio.ts
  var SFX_TRACKS = {
    bgm: "assets/audio/bgm_caribbean_strategy.mp3",
    click: "assets/audio/sfx_click.wav",
    march: "assets/audio/sfx_march.wav",
    seal: "assets/audio/sfx_seal.wav",
    drums: "assets/audio/sfx_drums.wav",
    harvest: "assets/audio/sfx_harvest.wav",
    alert: "assets/audio/sfx_alert.wav",
    fanfare: "assets/audio/sfx_fanfare.wav"
  };
  var StrategyAudio = class {
    audio;
    loadingPromise = null;
    ready = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.72,
        muteStorageKey: "sovereign_shores_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async unlockAndStart() {
      await this.audio.unlock();
      if (!this.loadingPromise) {
        this.loadingPromise = this.audio.load(SFX_TRACKS).then(() => {
          this.ready = true;
        });
      }
      await this.loadingPromise;
      if (!this.bgmStarted && this.ready) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playSafe(key, opts) {
      if (!this.ready) return;
      this.audio.playSfx(key, opts);
    }
    playClick() {
      this.playSafe("click", { volume: 0.65, jitter: 0.06 });
    }
    playMarch() {
      this.playSafe("march", { volume: 0.75, jitter: 0.04 });
    }
    playSeal() {
      this.playSafe("seal", { volume: 0.75 });
    }
    playDrums() {
      this.playSafe("drums", { volume: 0.8 });
    }
    playHarvest() {
      this.playSafe("harvest", { volume: 0.72 });
    }
    playAlert() {
      this.playSafe("alert", { volume: 0.75 });
    }
    playFanfare() {
      this.playSafe("fanfare", { volume: 0.9 });
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/systems/simulation.ts
  var CampaignSimulation = class extends eventemitter3_default {
    state;
    triggeredEventIds = /* @__PURE__ */ new Set();
    constructor() {
      super();
      this.state = this.createFreshState("title");
    }
    createFreshState(screen) {
      const regions = {};
      for (const cfg of INITIAL_REGIONS) {
        regions[cfg.id] = {
          ...cfg,
          owner: cfg.initialOwner,
          garrison: cfg.initialGarrison,
          cropLevel: cfg.initialCropLevel,
          fortified: cfg.id === "massif_du_nord",
          blockaded: false
        };
      }
      const base = {
        screen,
        victory: false,
        endReason: "",
        year: 1791,
        turn: 1,
        ap: 3,
        maxAp: 3,
        food: 62,
        netFoodPerYear: 0,
        morale: 72,
        leverage: 35,
        score: 0,
        selectedRegionId: "massif_du_nord",
        marchSourceId: null,
        regions,
        empires: createInitialEmpires(),
        activeEvent: null,
        lastChronicle: "The uprising ignites across Plaine du Nord! Hold the emerald mountains, diversify food crops, and outmaneuver rival European powers.",
        battlesWon: 0,
        pactsSigned: 0,
        rivalriesSown: 0,
        canProclaimIndependence: false,
        independenceHint: ""
      };
      this.recomputeDerived(base);
      return base;
    }
    startNewCampaign() {
      this.triggeredEventIds.clear();
      this.state = this.createFreshState("playing");
      this.emit("stateChanged", this.state);
    }
    getControlledRegions(faction = "liberation") {
      return Object.values(this.state.regions).filter((r) => r.owner === faction);
    }
    getDiversifiedCount() {
      return this.getControlledRegions("liberation").filter((r) => r.cropLevel >= 1).length;
    }
    getRegionDefenseMultiplier(region) {
      let bonus = TERRAIN_DEFENSE_BONUS[region.terrain];
      if (region.fortified) bonus += 0.25;
      if (region.owner === "liberation" && this.state.morale >= 70) {
        bonus += 0.15;
      }
      return 1 + bonus;
    }
    recomputeDerived(st) {
      const libRegions = Object.values(st.regions).filter((r) => r.owner === "liberation");
      let foodIncome = 0;
      let totalRegiments = 0;
      for (const r of libRegions) {
        const blockadePenalty = r.blockaded && r.cropLevel === 0 ? 0.5 : 1;
        foodIncome += Math.round((r.baseFood + r.cropLevel * 12) * blockadePenalty);
        totalRegiments += r.garrison;
      }
      const upkeep = Math.ceil(totalRegiments * 0.75);
      st.netFoodPerYear = foodIncome - upkeep;
      const diversified = libRegions.filter((r) => r.cropLevel >= 1).length;
      const controlledCount = libRegions.length;
      const hasTerritory = controlledCount >= 6;
      const hasCrops = diversified >= 3;
      const hasMorale = st.morale >= 55;
      const timeOrDominance = st.year >= 1800 || controlledCount >= 7;
      st.canProclaimIndependence = st.screen === "playing" && !st.activeEvent && hasTerritory && hasCrops && hasMorale && timeOrDominance;
      if (st.canProclaimIndependence) {
        st.independenceHint = "All conditions met! Proclaim the Independent Republic of Haiti (1804).";
      } else {
        const missing = [];
        if (!hasTerritory) missing.push(`${controlledCount}/6 Regions`);
        if (!hasCrops) missing.push(`${diversified}/3 Diversified Crops`);
        if (!hasMorale) missing.push(`Morale ${st.morale}%/55%`);
        if (!timeOrDominance) missing.push(`Year ${st.year}/1800 (or 7 Regions)`);
        st.independenceHint = `Requires: ${missing.join(" \xB7 ")}`;
      }
      st.score = controlledCount * 180 + diversified * 140 + st.battlesWon * 90 + st.rivalriesSown * 75 + st.morale * 5 + (st.victory ? 1500 : 0);
    }
    selectRegion(regionId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      if (this.state.marchSourceId && regionId && regionId !== this.state.marchSourceId) {
        const src = this.state.regions[this.state.marchSourceId];
        if (src && src.neighbors.includes(regionId)) {
          this.marchOrAttack(this.state.marchSourceId, regionId);
          return;
        }
      }
      this.state.marchSourceId = null;
      this.state.selectedRegionId = regionId;
      this.emit("stateChanged", this.state);
    }
    startMarchMode(regionId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      const reg = this.state.regions[regionId];
      if (!reg || reg.owner !== "liberation" || reg.garrison <= 1 || this.state.ap < 1) {
        return false;
      }
      this.state.selectedRegionId = regionId;
      this.state.marchSourceId = regionId;
      this.emit("stateChanged", this.state);
      return true;
    }
    cancelMarchMode() {
      if (!this.state.marchSourceId) return;
      this.state.marchSourceId = null;
      this.emit("stateChanged", this.state);
    }
    marchOrAttack(fromId, toId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      const from = this.state.regions[fromId];
      const to = this.state.regions[toId];
      if (!from || !to || from.owner !== "liberation") return false;
      if (!from.neighbors.includes(toId)) return false;
      if (from.garrison <= 1 || this.state.ap < 1) return false;
      this.state.ap -= 1;
      this.state.marchSourceId = null;
      if (to.owner === "liberation") {
        const moved = Math.max(1, Math.floor(from.garrison * 0.6));
        from.garrison -= moved;
        to.garrison += moved;
        this.state.selectedRegionId = toId;
        this.state.lastChronicle = `${moved} Liberation regiments marched from ${from.name} to reinforce ${to.name}.`;
        this.recomputeDerived(this.state);
        this.emit("troopsMarched", fromId, toId, "liberation");
        this.emit("stateChanged", this.state);
        return true;
      }
      const attackingForce = from.garrison - 1;
      const defMult = this.getRegionDefenseMultiplier(to);
      const atkMult = this.state.morale >= 70 ? 1.15 : this.state.morale < 35 ? 0.85 : 1;
      const defenderFaction = to.owner;
      const empire = this.state.empires[defenderFaction];
      if (empire.status === "allied") {
        empire.status = "hostile";
        empire.attitude = Math.max(10, empire.attitude - 35);
        empire.pactTurnsLeft = 0;
      } else {
        empire.attitude = Math.max(0, empire.attitude - 10);
        if (empire.attitude < 35 && empire.status === "neutral") {
          empire.status = "hostile";
        }
      }
      const atkPower = attackingForce * atkMult;
      const defPower = to.garrison * defMult;
      const attackerWon = atkPower >= defPower;
      let attackerLosses = 0;
      let defenderLosses = 0;
      let summary = "";
      if (attackerWon) {
        defenderLosses = to.garrison;
        attackerLosses = Math.min(
          attackingForce - 1,
          Math.max(1, Math.round(defPower / Math.max(atkPower, 1) * attackingForce * 0.55))
        );
        const survivors = Math.max(1, attackingForce - attackerLosses);
        from.garrison = 1;
        to.owner = "liberation";
        to.garrison = survivors;
        to.fortified = false;
        to.blockaded = false;
        this.state.battlesWon += 1;
        this.state.morale = Math.min(100, this.state.morale + 7);
        this.state.leverage += 12;
        this.state.selectedRegionId = toId;
        summary = `Victory at ${to.name}! Liberation forces drove out ${FACTION_META[defenderFaction].name} (${survivors} regiments hold the ground, +7% Morale, +12 Leverage).`;
      } else {
        attackerLosses = Math.max(1, Math.ceil(attackingForce * 0.5));
        defenderLosses = Math.max(1, Math.min(to.garrison - 1, Math.floor(attackingForce * 0.45)));
        from.garrison = Math.max(1, from.garrison - attackerLosses);
        to.garrison = Math.max(1, to.garrison - defenderLosses);
        this.state.morale = Math.max(5, this.state.morale - 4);
        summary = `Assault on ${to.name} repulsed by ${Math.round((defMult - 1) * 100)}% terrain defense! Enemy lost ${defenderLosses}, Liberation lost ${attackerLosses}.`;
      }
      this.state.lastChronicle = summary;
      this.recomputeDerived(this.state);
      const result = {
        fromId,
        toId,
        attacker: "liberation",
        defender: defenderFaction,
        attackerWon,
        attackerLosses,
        defenderLosses,
        ambushTriggered: false,
        summary
      };
      this.emit("troopsMarched", fromId, toId, "liberation");
      this.emit("battleResolved", result);
      this.emit("stateChanged", this.state);
      return true;
    }
    diversifyCrops(regionId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      const reg = this.state.regions[regionId];
      if (!reg || reg.owner !== "liberation" || reg.cropLevel >= 2 || this.state.ap < 1) return false;
      const foodCost = 14;
      if (this.state.food < foodCost) return false;
      this.state.ap -= 1;
      this.state.food -= foodCost;
      reg.cropLevel += 1;
      reg.blockaded = false;
      this.state.morale = Math.min(100, this.state.morale + 4);
      this.state.lastChronicle = `Food-crop diversification expanded in ${reg.name} (Lv ${reg.cropLevel}): +12 Provisions/yr & blockade-resistant harvests!`;
      this.recomputeDerived(this.state);
      this.emit("cropsDiversified", regionId);
      this.emit("stateChanged", this.state);
      return true;
    }
    rallyRegiments(regionId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      const reg = this.state.regions[regionId];
      if (!reg || reg.owner !== "liberation" || this.state.ap < 1) return false;
      const foodCost = 16;
      if (this.state.food < foodCost) return false;
      this.state.ap -= 1;
      this.state.food -= foodCost;
      const gained = this.state.morale >= 70 ? 4 : 3;
      reg.garrison += gained;
      this.state.lastChronicle = `Rallied +${gained} Liberation regiments in ${reg.name} (${reg.garrison} total).`;
      this.recomputeDerived(this.state);
      this.emit("stateChanged", this.state);
      return true;
    }
    fortifyRegion(regionId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      const reg = this.state.regions[regionId];
      if (!reg || reg.owner !== "liberation" || reg.fortified || this.state.ap < 1) return false;
      const foodCost = 10;
      if (this.state.food < foodCost) return false;
      this.state.ap -= 1;
      this.state.food -= foodCost;
      reg.fortified = true;
      this.state.lastChronicle = `Earthworks and ridge redoubts built in ${reg.name} (+25% Defense).`;
      this.recomputeDerived(this.state);
      this.emit("regionFortified", regionId);
      this.emit("stateChanged", this.state);
      return true;
    }
    conductDiplomacy(empireId, action) {
      if (this.state.screen !== "playing" || this.state.activeEvent || this.state.ap < 1) return false;
      const empire = this.state.empires[empireId];
      if (action === "pact") {
        const cost = 20;
        if (this.state.leverage < cost || empire.status === "allied") return false;
        this.state.ap -= 1;
        this.state.leverage -= cost;
        empire.attitude = Math.min(95, empire.attitude + 32);
        empire.status = "allied";
        empire.pactTurnsLeft = 3;
        this.state.pactsSigned += 1;
        const rivalId = empireId === "france" ? "britain" : empireId === "britain" ? "france" : "france";
        const rival = this.state.empires[rivalId];
        rival.attitude = Math.max(5, rival.attitude - 12);
        if (rival.attitude < 35 && rival.status !== "betrayed") rival.status = "hostile";
        this.state.food += 10;
        this.state.lastChronicle = `Tactical Pact sealed with ${empire.name} (3-year truce & +10 Food), unsettling ${rival.name}.`;
        this.recomputeDerived(this.state);
        this.emit("diplomacyChanged", empireId, action);
        this.emit("stateChanged", this.state);
        return true;
      }
      if (action === "rivalry") {
        const cost = 18;
        if (this.state.leverage < cost || empire.rivalryCooldown > 0) return false;
        this.state.ap -= 1;
        this.state.leverage -= cost;
        empire.rivalryCooldown = 2;
        this.state.rivalriesSown += 1;
        const otherIds = ["france", "spain", "britain"].filter((id) => id !== empireId);
        const secondId = otherIds[this.state.turn % otherIds.length];
        let reduced = 0;
        for (const r of Object.values(this.state.regions)) {
          if ((r.owner === empireId || r.owner === secondId) && r.garrison > 2) {
            r.garrison -= 2;
            reduced += 2;
          }
        }
        this.state.empires[secondId].attitude = Math.max(10, this.state.empires[secondId].attitude - 8);
        this.state.lastChronicle = `Envoys play ${empire.name} against ${this.state.empires[secondId].name}! Rival fleets clash, draining ${reduced} colonial regiments from the island.`;
        this.recomputeDerived(this.state);
        this.emit("diplomacyChanged", empireId, action);
        this.emit("stateChanged", this.state);
        return true;
      }
      if (action === "defy") {
        this.state.ap -= 1;
        this.state.morale = Math.min(100, this.state.morale + 10);
        this.state.leverage += 16;
        empire.attitude = Math.max(0, empire.attitude - 15);
        if (empire.status !== "betrayed") empire.status = "hostile";
        this.state.lastChronicle = `Publicly defied ${empire.name}'s colonial demands! +10% Morale, +16 Leverage.`;
        this.recomputeDerived(this.state);
        this.emit("diplomacyChanged", empireId, action);
        this.emit("stateChanged", this.state);
        return true;
      }
      return false;
    }
    resolveEventChoice(choiceId) {
      const ev = this.state.activeEvent;
      if (!ev) return false;
      const choice = ev.choices.find((c) => c.id === choiceId);
      if (!choice) return false;
      const note = choice.apply({
        addFood: (d) => {
          this.state.food = Math.max(0, this.state.food + d);
        },
        addMorale: (d) => {
          this.state.morale = Math.max(0, Math.min(100, this.state.morale + d));
        },
        addLeverage: (d) => {
          this.state.leverage = Math.max(0, this.state.leverage + d);
        },
        shiftEmpire: (id, delta, forceStatus) => {
          const emp = this.state.empires[id];
          emp.attitude = Math.max(0, Math.min(100, emp.attitude + delta));
          if (forceStatus) {
            emp.status = forceStatus;
            if (forceStatus === "allied") emp.pactTurnsLeft = 2;
            if (forceStatus === "hostile" || forceStatus === "betrayed") emp.pactTurnsLeft = 0;
          }
        },
        spawnExpedition: (empire, regiments) => {
          const ports = Object.values(this.state.regions).filter(
            (r) => r.owner === empire || r.terrain === "port"
          );
          const target = ports.find((p) => p.owner === empire) ?? ports.find((p) => p.owner !== "liberation") ?? ports[0];
          if (target) {
            if (target.owner === empire) {
              target.garrison += regiments;
            } else if (target.owner !== "liberation") {
              target.owner = empire;
              target.garrison = Math.max(target.garrison, regiments + 2);
            } else {
              target.blockaded = true;
            }
            return target.name;
          }
          return "the coast";
        },
        reinforceLiberation: (regiments) => {
          const stronghold = this.state.regions["massif_du_nord"]?.owner === "liberation" ? this.state.regions["massif_du_nord"] : this.getControlledRegions("liberation")[0];
          if (stronghold) stronghold.garrison += regiments;
        }
      });
      this.state.activeEvent = null;
      this.state.lastChronicle = note;
      this.checkEndConditions();
      this.recomputeDerived(this.state);
      this.emit("stateChanged", this.state);
      return true;
    }
    proclaimIndependence() {
      if (!this.state.canProclaimIndependence) return false;
      this.state.victory = true;
      this.state.screen = "gameover";
      this.state.year = Math.max(this.state.year, 1804);
      this.state.endReason = "On January 1, 1804, Universal Abolition and the Independent Constitution of Haiti are ratified! European expeditionary ambitions are permanently broken.";
      this.state.lastChronicle = this.state.endReason;
      this.recomputeDerived(this.state);
      this.emit("independenceProclaimed");
      this.emit("gameOver", true, this.state.endReason);
      this.emit("stateChanged", this.state);
      return true;
    }
    endTurn() {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      this.state.marchSourceId = null;
      const notes = [];
      this.recomputeDerived(this.state);
      this.state.food += this.state.netFoodPerYear;
      if (this.state.food < 0) {
        this.state.food = 0;
        this.state.morale = Math.max(0, this.state.morale - 10);
        const libRegions = this.getControlledRegions("liberation").sort((a, b) => b.garrison - a.garrison);
        if (libRegions[0] && libRegions[0].garrison > 1) {
          libRegions[0].garrison -= 1;
        }
        notes.push("Provision shortage! Diversify food crops to prevent famine (-10% Morale).");
      } else if (this.state.netFoodPerYear >= 12) {
        this.state.morale = Math.min(100, this.state.morale + 2);
      }
      const libPorts = this.getControlledRegions("liberation").filter((r) => r.terrain === "port").length;
      this.state.leverage += 8 + libPorts * 4;
      for (const emp of Object.values(this.state.empires)) {
        if (emp.rivalryCooldown > 0) emp.rivalryCooldown -= 1;
        if (emp.status === "allied") {
          emp.pactTurnsLeft -= 1;
          if (emp.pactTurnsLeft <= 0) {
            if (this.state.year >= 1796 && (this.state.turn + emp.attitude) % 2 === 0) {
              emp.status = "betrayed";
              emp.attitude = 18;
              notes.push(`${emp.name} betrayed your pact and mobilized colonial regiments!`);
            } else {
              emp.status = "neutral";
              emp.attitude = 48;
              notes.push(`Truce with ${emp.name} expired.`);
            }
          }
        }
      }
      const hostileEmpires = Object.values(this.state.empires).filter(
        (e) => e.status === "hostile" || e.status === "betrayed"
      );
      for (const emp of hostileEmpires) {
        const owned = this.getControlledRegions(emp.id);
        if (owned.length === 0) continue;
        const port = owned.find((r) => r.terrain === "port") ?? owned[0];
        port.garrison = Math.min(11, port.garrison + 1);
        const attackerReg = owned.find((r) => r.garrison >= 5 && r.neighbors.some((n) => this.state.regions[n].owner === "liberation"));
        if (attackerReg) {
          const targetId = attackerReg.neighbors.find((n) => this.state.regions[n].owner === "liberation");
          if (targetId) {
            const target = this.state.regions[targetId];
            const battleNote = this.resolveEnemyAttack(attackerReg, target, emp);
            notes.push(battleNote);
          }
        }
      }
      this.state.turn += 1;
      this.state.year += 1;
      this.state.ap = this.state.maxAp;
      const nextEvent = CAMPAIGN_EVENTS.find(
        (ev) => ev.year <= this.state.year && !this.triggeredEventIds.has(ev.id)
      );
      if (nextEvent) {
        this.triggeredEventIds.add(nextEvent.id);
        this.state.activeEvent = nextEvent;
        this.emit("eventTriggered", nextEvent);
      }
      this.state.lastChronicle = notes.length > 0 ? notes.join(" ") : `Harvests gathered (${this.state.netFoodPerYear >= 0 ? "+" : ""}${this.state.netFoodPerYear} Food). 3 AP ready.`;
      this.checkEndConditions();
      this.recomputeDerived(this.state);
      this.emit("stateChanged", this.state);
    }
    resolveEnemyAttack(from, to, emp) {
      const atkForce = from.garrison - 2;
      const defMult = this.getRegionDefenseMultiplier(to);
      const isMountain = to.terrain === "mountain";
      const atkPower = atkForce * (isMountain ? 0.8 : 1);
      const defPower = to.garrison * defMult;
      const attackerWon = atkPower > defPower;
      let summary = "";
      if (attackerWon) {
        const survivors = Math.max(2, atkForce - Math.ceil(to.garrison * 0.7));
        from.garrison = 2;
        to.owner = emp.id;
        to.garrison = survivors;
        to.fortified = false;
        this.state.morale = Math.max(0, this.state.morale - 9);
        summary = `${emp.name} seized ${to.name}! (-9% Morale)`;
      } else {
        const enemyLosses = Math.max(2, Math.ceil(atkForce * (isMountain ? 0.75 : 0.55)));
        const libLosses = isMountain ? Math.min(1, to.garrison - 1) : Math.min(2, Math.max(0, to.garrison - 1));
        from.garrison = Math.max(2, from.garrison - enemyLosses);
        to.garrison = Math.max(1, to.garrison - libLosses);
        this.state.battlesWon += 1;
        this.state.morale = Math.min(100, this.state.morale + 3);
        summary = isMountain ? `Mountain Ambush at ${to.name}! ${emp.name} lost ${enemyLosses} regiments in the emerald passes.` : `${to.name} held against ${emp.name} (enemy lost ${enemyLosses}).`;
      }
      this.emit("troopsMarched", from.id, to.id, emp.id);
      this.emit("battleResolved", {
        fromId: from.id,
        toId: to.id,
        attacker: emp.id,
        defender: "liberation",
        attackerWon,
        attackerLosses: attackerWon ? 1 : 2,
        defenderLosses: attackerWon ? 3 : 1,
        ambushTriggered: isMountain && !attackerWon,
        summary
      });
      return summary;
    }
    checkEndConditions() {
      if (this.state.screen !== "playing") return;
      const libCount = this.getControlledRegions("liberation").length;
      if (libCount === 0) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.endReason = "All revolutionary strongholds fell to colonial expeditionary forces. Regroup in the mountains and try again!";
        this.emit("gameOver", false, this.state.endReason);
        return;
      }
      if (this.state.morale <= 0) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.endReason = "Revolutionary morale collapsed under famine and blockade. Diversify food crops early to sustain the struggle!";
        this.emit("gameOver", false, this.state.endReason);
        return;
      }
      if (this.state.year > 1806) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.endReason = "The historical window for the 1804 Declaration closed before independence was secured.";
        this.emit("gameOver", false, this.state.endReason);
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    diplomacyOpen = false;
    mapReady = false;
    // DOM references
    topHud = document.getElementById("top-hud");
    midLayer = document.getElementById("mid-layer");
    bottomHud = document.getElementById("bottom-hud");
    titleModal = document.getElementById("title-modal");
    btnStart = document.getElementById("btn-start-game");
    hudYear = document.getElementById("hud-year");
    valFood = document.getElementById("val-food");
    deltaFood = document.getElementById("delta-food");
    valMorale = document.getElementById("val-morale");
    valLeverage = document.getElementById("val-leverage");
    valObjective = document.getElementById("val-objective");
    marchBanner = document.getElementById("march-banner");
    marchBannerText = document.getElementById("march-banner-text");
    btnCancelMarch = document.getElementById("btn-cancel-march");
    regionPanel = document.getElementById("region-panel");
    regName = document.getElementById("reg-name");
    regSub = document.getElementById("reg-sub");
    regGarrison = document.getElementById("reg-garrison");
    regDefense = document.getElementById("reg-defense");
    regFood = document.getElementById("reg-food");
    regCrops = document.getElementById("reg-crops");
    regNote = document.getElementById("reg-note");
    regActions = document.getElementById("reg-actions");
    diplomacyPanel = document.getElementById("diplomacy-panel");
    diplomacyList = document.getElementById("diplomacy-list");
    btnToggleDiplomacy = document.getElementById("btn-toggle-diplomacy");
    btnCloseDiplomacy = document.getElementById("btn-close-diplomacy");
    btnCloseRegion = document.getElementById("btn-close-region");
    btnOpenGuide = document.getElementById("btn-open-guide");
    btnCloseGuide = document.getElementById("btn-close-guide");
    guideModal = document.getElementById("guide-modal");
    btnMute = document.getElementById("btn-mute");
    chronicleBox = document.getElementById("chronicle-box");
    chronicleText = document.getElementById("chronicle-text");
    btnEndTurn = document.getElementById("btn-end-turn");
    btnDeclare = document.getElementById("btn-declare");
    eventModal = document.getElementById("event-modal");
    eventYear = document.getElementById("event-year");
    eventTitle = document.getElementById("event-title");
    eventDesc = document.getElementById("event-desc");
    eventChoices = document.getElementById("event-choices");
    endModal = document.getElementById("end-modal");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endStats = document.getElementById("end-stats");
    btnRestart = document.getElementById("btn-restart");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.render(this.sim.state);
    }
    setMapReady() {
      this.mapReady = true;
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Revolution";
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        if (!this.mapReady) return;
        void this.audio.unlockAndStart();
        this.audio.playSeal();
        this.diplomacyOpen = false;
        this.sim.startNewCampaign();
      });
      this.btnRestart.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.playSeal();
        this.diplomacyOpen = false;
        this.sim.startNewCampaign();
      });
      this.btnEndTurn.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.playClick();
        this.sim.endTurn();
      });
      this.btnDeclare.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        if (this.sim.proclaimIndependence()) {
          this.audio.playFanfare();
        }
      });
      this.btnToggleDiplomacy.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        this.audio.playClick();
        this.diplomacyOpen = !this.diplomacyOpen;
        if (this.diplomacyOpen && window.innerWidth <= 920) {
          this.sim.selectRegion(null);
        }
        this.render(this.sim.state);
      });
      this.btnCloseDiplomacy.addEventListener("click", () => {
        this.audio.playClick();
        this.diplomacyOpen = false;
        this.render(this.sim.state);
      });
      this.btnCloseRegion.addEventListener("click", () => {
        this.audio.playClick();
        this.sim.selectRegion(null);
      });
      this.btnCancelMarch.addEventListener("click", () => {
        this.audio.playClick();
        this.sim.cancelMarchMode();
      });
      this.btnOpenGuide.addEventListener("click", () => {
        this.audio.playClick();
        this.guideModal.classList.remove("hidden");
      });
      this.btnCloseGuide.addEventListener("click", () => {
        this.audio.playClick();
        this.guideModal.classList.add("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.guideModal.classList.add("hidden");
          this.sim.cancelMarchMode();
        }
      });
      this.sim.on("stateChanged", (st) => this.render(st));
      this.sim.on("troopsMarched", () => this.audio.playMarch());
      this.sim.on("battleResolved", () => this.audio.playDrums());
      this.sim.on("cropsDiversified", () => this.audio.playHarvest());
      this.sim.on("regionFortified", () => this.audio.playSeal());
      this.sim.on("diplomacyChanged", () => this.audio.playSeal());
      this.sim.on("eventTriggered", (ev) => {
        this.audio.playAlert();
        this.renderEventModal(ev);
      });
      this.sim.on("gameOver", (victory) => {
        if (victory) this.audio.playFanfare();
        else this.audio.playAlert();
      });
    }
    render(st) {
      const isPlaying = st.screen === "playing";
      this.titleModal.classList.toggle("hidden", st.screen !== "title");
      this.topHud.classList.toggle("hidden", !isPlaying);
      this.midLayer.classList.toggle("hidden", !isPlaying);
      this.bottomHud.classList.toggle("hidden", !isPlaying);
      this.endModal.classList.toggle("hidden", st.screen !== "gameover");
      if (st.screen === "gameover") {
        this.renderEndModal(st);
        return;
      }
      if (!isPlaying) return;
      this.hudYear.textContent = `${st.year} \xB7 ${st.ap}/${st.maxAp} AP`;
      this.valFood.textContent = String(st.food);
      this.deltaFood.textContent = `${st.netFoodPerYear >= 0 ? "+" : ""}${st.netFoodPerYear}/yr`;
      this.deltaFood.className = `delta ${st.netFoodPerYear >= 0 ? "pos" : "neg"}`;
      this.valMorale.textContent = `${st.morale}%`;
      this.valLeverage.textContent = String(st.leverage);
      const controlled = this.sim.getControlledRegions("liberation").length;
      const diversified = this.sim.getDiversifiedCount();
      this.valObjective.textContent = `${controlled}/6 Regions \xB7 ${diversified}/3 Crops`;
      const tagEl = this.chronicleBox.querySelector(".chronicle-tag");
      if (tagEl) tagEl.textContent = String(st.year);
      this.chronicleText.textContent = st.lastChronicle;
      this.btnDeclare.disabled = !st.canProclaimIndependence;
      this.btnDeclare.title = st.independenceHint;
      this.btnDeclare.classList.toggle("ready-pulse", st.canProclaimIndependence);
      this.btnDeclare.textContent = st.canProclaimIndependence ? "Proclaim 1804!" : "Proclaim 1804";
      if (st.marchSourceId) {
        const src = st.regions[st.marchSourceId];
        this.marchBannerText.textContent = `March from ${src.name}: Tap an adjacent highlighted region`;
        this.marchBanner.classList.remove("hidden");
      } else {
        this.marchBanner.classList.add("hidden");
      }
      if (st.selectedRegionId && st.regions[st.selectedRegionId]) {
        this.renderRegionPanel(st, st.selectedRegionId);
        this.regionPanel.classList.remove("hidden");
      } else {
        this.regionPanel.classList.add("hidden");
      }
      this.diplomacyPanel.classList.toggle("hidden", !this.diplomacyOpen);
      if (this.diplomacyOpen) {
        this.renderDiplomacyPanel(st);
      }
      if (st.activeEvent) {
        this.renderEventModal(st.activeEvent);
      } else {
        this.eventModal.classList.add("hidden");
      }
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
    }
    renderRegionPanel(st, regionId) {
      const reg = st.regions[regionId];
      const ownerMeta = FACTION_META[reg.owner];
      const defPct = Math.round((this.sim.getRegionDefenseMultiplier(reg) - 1) * 100);
      const foodOut = reg.baseFood + reg.cropLevel * 12;
      this.regName.textContent = reg.name;
      this.regSub.textContent = `${TERRAIN_LABELS[reg.terrain]} \xB7 ${ownerMeta.name}`;
      this.regGarrison.textContent = `${reg.garrison} Regiments`;
      this.regDefense.textContent = `+${defPct}%`;
      this.regFood.textContent = `+${foodOut} / yr`;
      this.regCrops.textContent = `Lv ${reg.cropLevel} / 2`;
      this.regNote.textContent = reg.description;
      this.regActions.innerHTML = "";
      if (reg.owner === "liberation") {
        const canMarch = st.ap >= 1 && reg.garrison > 1;
        const btnMarch = this.makeActionButton(
          st.marchSourceId === reg.id ? "Select Target on Map\u2026" : "March / Attack",
          "1 AP",
          canMarch,
          "btn-crimson",
          () => {
            this.audio.playClick();
            this.sim.startMarchMode(reg.id);
          }
        );
        const canCrops = st.ap >= 1 && reg.cropLevel < 2 && st.food >= 14;
        const btnCrops = this.makeActionButton(
          reg.cropLevel >= 2 ? "Crops Maximized" : "Diversify Crops (+12/yr)",
          reg.cropLevel >= 2 ? "Max" : "1 AP \xB7 14 Food",
          canCrops,
          "btn-primary",
          () => this.sim.diversifyCrops(reg.id)
        );
        const canRally = st.ap >= 1 && st.food >= 16;
        const rallyGain = st.morale >= 70 ? 4 : 3;
        const btnRally = this.makeActionButton(
          `Rally +${rallyGain} Regiments`,
          "1 AP \xB7 16 Food",
          canRally,
          "",
          () => {
            this.audio.playMarch();
            this.sim.rallyRegiments(reg.id);
          }
        );
        const canFortify = st.ap >= 1 && !reg.fortified && st.food >= 10;
        const btnFortify = this.makeActionButton(
          reg.fortified ? "Ridge Fortified (+25%)" : "Fortify Ridge (+25%)",
          reg.fortified ? "Built" : "1 AP \xB7 10 Food",
          canFortify,
          "",
          () => this.sim.fortifyRegion(reg.id)
        );
        this.regActions.append(btnMarch, btnCrops, btnRally, btnFortify);
      } else {
        const baseDef = Math.round(TERRAIN_DEFENSE_BONUS[reg.terrain] * 100);
        const hint = document.createElement("div");
        hint.className = "card-subtitle";
        hint.style.lineHeight = "1.35";
        hint.textContent = `Held by ${ownerMeta.name} (+${baseDef}% terrain defense). Select an adjacent Liberation region and click March / Attack to strike here.`;
        this.regActions.append(hint);
      }
    }
    makeActionButton(label, cost, enabled, extraClass, onClick) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn-brass ${extraClass}`.trim();
      btn.disabled = !enabled;
      btn.innerHTML = `<span>${label}</span><span class="btn-cost">${cost}</span>`;
      btn.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        onClick();
      });
      return btn;
    }
    renderDiplomacyPanel(st) {
      this.diplomacyList.innerHTML = "";
      const order = ["france", "spain", "britain"];
      for (const id of order) {
        const emp = st.empires[id];
        const meta = FACTION_META[id];
        const row = document.createElement("div");
        row.className = "empire-row";
        const statusClass = `status-${emp.status}`;
        const pactNote = emp.status === "allied" ? ` (${emp.pactTurnsLeft}yr)` : "";
        row.innerHTML = `
        <div class="empire-top">
          <img class="empire-crest" src="assets/sprites/${meta.textureKey}.png" alt="${emp.name} Crest" />
          <div class="empire-meta">
            <div class="empire-name-row">
              <span class="empire-name">${emp.name}</span>
              <span class="status-badge ${statusClass}">${emp.status}${pactNote}</span>
            </div>
            <div class="attitude-bar">
              <div class="attitude-fill" style="width:${emp.attitude}%; background:${emp.colorHex};"></div>
            </div>
          </div>
        </div>
      `;
        const actions = document.createElement("div");
        actions.className = "empire-actions";
        const btnPact = document.createElement("button");
        btnPact.type = "button";
        btnPact.className = "btn-brass btn-primary";
        btnPact.disabled = st.ap < 1 || st.leverage < 20 || emp.status === "allied";
        btnPact.textContent = emp.status === "allied" ? "Pact Active" : "Sign Pact (20)";
        btnPact.addEventListener("click", () => this.sim.conductDiplomacy(id, "pact"));
        const btnRivalry = document.createElement("button");
        btnRivalry.type = "button";
        btnRivalry.className = "btn-brass btn-gold";
        btnRivalry.disabled = st.ap < 1 || st.leverage < 18 || emp.rivalryCooldown > 0;
        btnRivalry.textContent = emp.rivalryCooldown > 0 ? "Cooling..." : "Sow Rivalry (18)";
        btnRivalry.addEventListener("click", () => this.sim.conductDiplomacy(id, "rivalry"));
        const btnDefy = document.createElement("button");
        btnDefy.type = "button";
        btnDefy.className = "btn-brass btn-crimson";
        btnDefy.style.gridColumn = "1 / -1";
        btnDefy.disabled = st.ap < 1;
        btnDefy.textContent = "Defy Tribute (+10% Morale, +16 Lev)";
        btnDefy.addEventListener("click", () => this.sim.conductDiplomacy(id, "defy"));
        actions.append(btnPact, btnRivalry, btnDefy);
        row.append(actions);
        this.diplomacyList.append(row);
      }
    }
    renderEventModal(ev) {
      this.eventYear.textContent = ev.kicker;
      this.eventTitle.textContent = ev.title;
      this.eventDesc.textContent = ev.description;
      this.eventChoices.innerHTML = "";
      for (const choice of ev.choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-brass choice-btn";
        btn.innerHTML = `<span>${choice.label}</span><span class="choice-effect">${choice.effectText}</span>`;
        btn.addEventListener("click", () => {
          this.audio.playSeal();
          this.sim.resolveEventChoice(choice.id);
        });
        this.eventChoices.append(btn);
      }
      this.eventModal.classList.remove("hidden");
    }
    renderEndModal(st) {
      this.endKicker.textContent = st.victory ? `January 1, ${st.year} \xB7 Gona\xEFves` : `Campaign Ended \xB7 ${st.year}`;
      this.endTitle.textContent = st.victory ? "Republic of Haiti Proclaimed!" : "The Revolution Stalled";
      this.endDesc.textContent = st.endReason;
      const controlled = this.sim.getControlledRegions("liberation").length;
      const diversified = this.sim.getDiversifiedCount();
      this.endStats.innerHTML = `
      <div class="stat-box"><div class="k">Regions Held</div><div class="v">${controlled} / 9</div></div>
      <div class="stat-box"><div class="k">Diversified Crops</div><div class="v">${diversified} Regions</div></div>
      <div class="stat-box"><div class="k">Battles Won</div><div class="v">${st.battlesWon}</div></div>
      <div class="stat-box"><div class="k">Campaign Score</div><div class="v">${st.score}</div></div>
    `;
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
    const sim = new CampaignSimulation();
    const audio = new StrategyAudio();
    const hud = new HudController(sim, audio);
    const mapScene = new MapScene();
    mapScene.bindSimulation(sim, () => {
      hud.setMapReady();
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1a2d33",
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
        });
      }
    });
    const buildPublicState = () => {
      const st = sim.state;
      const controlledRegions = sim.getControlledRegions("liberation").length;
      const diversifiedRegions = sim.getDiversifiedCount();
      return {
        screen: st.screen,
        score: st.score,
        lives: controlledRegions,
        year: st.year,
        ap: st.ap,
        food: st.food,
        morale: st.morale,
        leverage: st.leverage,
        controlledRegions,
        diversifiedRegions,
        canProclaim: st.canProclaimIndependence,
        player: { x: 0.65, y: 0.32 }
      };
    };
    window.game = {
      get state() {
        return buildPublicState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(performance.now(), 16.667);
        }
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      startCampaign() {
        sim.startNewCampaign();
      },
      endTurn() {
        sim.endTurn();
      },
      selectRegion(id) {
        sim.selectRegion(id);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUUzS0h0Yi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2NhbXBhaWduRGF0YS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc3lzdGVtcy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IFN0cmF0ZWd5QXVkaW8gfSBmcm9tICcuL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgQ2FtcGFpZ25TaW11bGF0aW9uIH0gZnJvbSAnLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCB3aXRoIGZhbGxiYWNrIHNlcmlmIGlmIGZvbnQgbG9hZGluZyBpcyBpbnRlcnJ1cHRlZFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBDYW1wYWlnblNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgU3RyYXRlZ3lBdWRpbygpO1xuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcblxuICBtYXBTY2VuZS5iaW5kU2ltdWxhdGlvbihzaW0sICgpID0+IHtcbiAgICBodWQuc2V0TWFwUmVhZHkoKTtcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWEyZDMzJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBXZWJHTCBjb250ZXh0IGxvc3Mgc2FmZWd1YXJkXG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHN0YXRlICYgdGVzdCBoYW5kbGUgb24gd2luZG93LmdhbWVcbiAgY29uc3QgYnVpbGRQdWJsaWNTdGF0ZSA9ICgpID0+IHtcbiAgICBjb25zdCBzdCA9IHNpbS5zdGF0ZTtcbiAgICBjb25zdCBjb250cm9sbGVkUmVnaW9ucyA9IHNpbS5nZXRDb250cm9sbGVkUmVnaW9ucygnbGliZXJhdGlvbicpLmxlbmd0aDtcbiAgICBjb25zdCBkaXZlcnNpZmllZFJlZ2lvbnMgPSBzaW0uZ2V0RGl2ZXJzaWZpZWRDb3VudCgpO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHN0LnNjcmVlbixcbiAgICAgIHNjb3JlOiBzdC5zY29yZSxcbiAgICAgIGxpdmVzOiBjb250cm9sbGVkUmVnaW9ucyxcbiAgICAgIHllYXI6IHN0LnllYXIsXG4gICAgICBhcDogc3QuYXAsXG4gICAgICBmb29kOiBzdC5mb29kLFxuICAgICAgbW9yYWxlOiBzdC5tb3JhbGUsXG4gICAgICBsZXZlcmFnZTogc3QubGV2ZXJhZ2UsXG4gICAgICBjb250cm9sbGVkUmVnaW9ucyxcbiAgICAgIGRpdmVyc2lmaWVkUmVnaW9ucyxcbiAgICAgIGNhblByb2NsYWltOiBzdC5jYW5Qcm9jbGFpbUluZGVwZW5kZW5jZSxcbiAgICAgIHBsYXllcjogeyB4OiAwLjY1LCB5OiAwLjMyIH0sXG4gICAgfTtcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gYnVpbGRQdWJsaWNTdGF0ZSgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIG1hcFNjZW5lLnVwZGF0ZShwZXJmb3JtYW5jZS5ub3coKSwgMTYuNjY3KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRDYW1wYWlnbigpIHtcbiAgICAgIHNpbS5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgfSxcbiAgICBlbmRUdXJuKCkge1xuICAgICAgc2ltLmVuZFR1cm4oKTtcbiAgICB9LFxuICAgIHNlbGVjdFJlZ2lvbihpZDogc3RyaW5nKSB7XG4gICAgICBzaW0uc2VsZWN0UmVnaW9uKGlkKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEZBQ1RJT05fTUVUQSwgVEVSUkFJTl9ERUZFTlNFX0JPTlVTIH0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHsgQ2FtcGFpZ25TaW11bGF0aW9uIH0gZnJvbSAnLi4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IEJhdHRsZVJlc3VsdCwgQ2FtcGFpZ25TdGF0ZSwgRmFjdGlvbklkLCBSZWdpb25TdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFJlZ2lvbk5vZGVWaXN1YWwge1xuICBpZDogc3RyaW5nO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHNoaWVsZFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhY2tkcm9wOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBlbWJsZW06IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgY3JvcEJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGdhcnJpc29uQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGdhcnJpc29uVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG5hbWVQbGF0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHRlcnJhaW5UYWc6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgU2VhR2xpbnQge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhc2VYOiBudW1iZXI7XG4gIGJhc2VZOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogQ2FtcGFpZ25TaW11bGF0aW9uO1xuICBwcml2YXRlIG9uU2NlbmVSZWFkeT86ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHB1bHNlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbm9kZXM6IFJlY29yZDxzdHJpbmcsIFJlZ2lvbk5vZGVWaXN1YWw+ID0ge307XG4gIHByaXZhdGUgZ2xpbnRzOiBTZWFHbGludFtdID0gW107XG5cbiAgcHJpdmF0ZSBtYXBCb3VuZHMgPSB7IHg6IDAsIHk6IDAsIHdpZHRoOiAxMjgwLCBoZWlnaHQ6IDY0MCB9O1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZFNpbXVsYXRpb24oc2ltOiBDYW1wYWlnblNpbXVsYXRpb24sIG9uUmVhZHk/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5vblNjZW5lUmVhZHkgPSBvblJlYWR5O1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYXBfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL3NhaW50X2RvbWluZ3VlX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Rva2VuX2xpYmVyYXRpb24nLCAnYXNzZXRzL3Nwcml0ZXMvdG9rZW5fbGliZXJhdGlvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Rva2VuX2ZyYW5jZScsICdhc3NldHMvc3ByaXRlcy90b2tlbl9mcmFuY2UucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0b2tlbl9zcGFpbicsICdhc3NldHMvc3ByaXRlcy90b2tlbl9zcGFpbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Rva2VuX2JyaXRhaW4nLCAnYXNzZXRzL3Nwcml0ZXMvdG9rZW5fYnJpdGFpbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25fY3JvcHMnLCAnYXNzZXRzL3Nwcml0ZXMvaWNvbl9jcm9wcy5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ub2RlcyA9IHt9O1xuICAgIHRoaXMuZ2xpbnRzID0gW107XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgY2FydG9ncmFwaGljIG1hcFxuICAgIHRoaXMubWFwSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbWFwX2JnJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIFN1YnRsZSBhbmltYXRlZCBvY2VhbiBzaGltbWVyIGdsaW50cyBvdmVyIHRoZSBDYXJpYmJlYW4gc2VhIGNvcm5lcnNcbiAgICBjb25zdCBzZWFQb2ludHMgPSBbXG4gICAgICBbMC4xNCwgMC4yMl0sIFswLjIyLCAwLjE2XSwgWzAuMDksIDAuNDRdLCBbMC4yNiwgMC41Nl0sXG4gICAgICBbMC4zNCwgMC43Ml0sIFswLjQyLCAwLjg1XSwgWzAuODksIDAuODZdLCBbMC45MiwgMC4yNF0sXG4gICAgXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNlYVBvaW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgW254LCBueV0gPSBzZWFQb2ludHNbaV07XG4gICAgICBjb25zdCBkb3QgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMy41LCAweGZkZjVkYywgMC4zNSkuc2V0RGVwdGgoMSk7XG4gICAgICB0aGlzLmdsaW50cy5wdXNoKHsgc3ByaXRlOiBkb3QsIGJhc2VYOiBueCwgYmFzZVk6IG55LCBwaGFzZTogaSAqIDAuOSwgc3BlZWQ6IDEuNCArIChpICUgMykgKiAwLjMgfSk7XG4gICAgfVxuXG4gICAgLy8gMy4gUm91dGUgJiBzZWxlY3Rpb24gcHVsc2UgZ3JhcGhpY3MgbGF5ZXJzXG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnB1bHNlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuXG4gICAgLy8gNC4gQ3JlYXRlIGludGVyYWN0aXZlIHJlZ2lvbiBub2Rlc1xuICAgIGZvciAoY29uc3QgcmVnaW9uIG9mIE9iamVjdC52YWx1ZXModGhpcy5zaW0uc3RhdGUucmVnaW9ucykpIHtcbiAgICAgIHRoaXMuY3JlYXRlUmVnaW9uTm9kZShyZWdpb24pO1xuICAgIH1cblxuICAgIC8vIDUuIFN1YnNjcmliZSB0byBzaW11bGF0aW9uIGV2ZW50cyAoY2xlYW5lZCB1cCBvbiBzaHV0ZG93bilcbiAgICBjb25zdCBvblN0YXRlID0gKHN0OiBDYW1wYWlnblN0YXRlKSA9PiB0aGlzLnN5bmNGcm9tU3RhdGUoc3QpO1xuICAgIGNvbnN0IG9uTWFyY2ggPSAoZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZywgZmFjdGlvbjogRmFjdGlvbklkKSA9PlxuICAgICAgdGhpcy5wbGF5TWFyY2hBbmltYXRpb24oZnJvbUlkLCB0b0lkLCBmYWN0aW9uKTtcbiAgICBjb25zdCBvbkJhdHRsZSA9IChyZXM6IEJhdHRsZVJlc3VsdCkgPT4gdGhpcy5wbGF5QmF0dGxlRmVlZGJhY2socmVzKTtcbiAgICBjb25zdCBvbkNyb3BzID0gKHJlZ2lvbklkOiBzdHJpbmcpID0+IHRoaXMucGxheVNwYXJrbGVCdXJzdChyZWdpb25JZCwgMHg2Y2UwOWUsICcrMTIgRm9vZC95cicpO1xuICAgIGNvbnN0IG9uRm9ydGlmeSA9IChyZWdpb25JZDogc3RyaW5nKSA9PiB0aGlzLnBsYXlTcGFya2xlQnVyc3QocmVnaW9uSWQsIDB4ZTdjMjZkLCAnKzI1JSBGb3J0aWZpZWQnKTtcbiAgICBjb25zdCBvbkluZGVwZW5kZW5jZSA9ICgpID0+IHRoaXMucGxheVZpY3RvcnlDZWxlYnJhdGlvbigpO1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIG9uU3RhdGUpO1xuICAgIHRoaXMuc2ltLm9uKCd0cm9vcHNNYXJjaGVkJywgb25NYXJjaCk7XG4gICAgdGhpcy5zaW0ub24oJ2JhdHRsZVJlc29sdmVkJywgb25CYXR0bGUpO1xuICAgIHRoaXMuc2ltLm9uKCdjcm9wc0RpdmVyc2lmaWVkJywgb25Dcm9wcyk7XG4gICAgdGhpcy5zaW0ub24oJ3JlZ2lvbkZvcnRpZmllZCcsIG9uRm9ydGlmeSk7XG4gICAgdGhpcy5zaW0ub24oJ2luZGVwZW5kZW5jZVByb2NsYWltZWQnLCBvbkluZGVwZW5kZW5jZSk7XG5cbiAgICAvLyA2LiBSZXNwb25zaXZlIGxheW91dFxuICAgIHRoaXMubGF5b3V0TWFwKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnN5bmNGcm9tU3RhdGUodGhpcy5zaW0uc3RhdGUpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dE1hcChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICAgIHRoaXMuc3luY0Zyb21TdGF0ZSh0aGlzLnNpbS5zdGF0ZSk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZSk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ3Ryb29wc01hcmNoZWQnLCBvbk1hcmNoKTtcbiAgICAgIHRoaXMuc2ltLm9mZignYmF0dGxlUmVzb2x2ZWQnLCBvbkJhdHRsZSk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2Nyb3BzRGl2ZXJzaWZpZWQnLCBvbkNyb3BzKTtcbiAgICAgIHRoaXMuc2ltLm9mZigncmVnaW9uRm9ydGlmaWVkJywgb25Gb3J0aWZ5KTtcbiAgICAgIHRoaXMuc2ltLm9mZignaW5kZXBlbmRlbmNlUHJvY2xhaW1lZCcsIG9uSW5kZXBlbmRlbmNlKTtcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLm9uU2NlbmVSZWFkeSkge1xuICAgICAgdGhpcy5vblNjZW5lUmVhZHkoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVJlZ2lvbk5vZGUocmVnaW9uOiBSZWdpb25TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg1KTtcblxuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMzIsIDB4ZTdjMjZkLCAwKS5zZXRTdHJva2VTdHlsZSgzLCAweGU3YzI2ZCwgMCk7XG4gICAgY29uc3Qgc2hpZWxkUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyNywgMHgwMDAwMDAsIDApLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmN2UzYTEsIDApO1xuICAgIGNvbnN0IGJhY2tkcm9wID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDI0LCAweDFhMTIwYiwgMC45Mikuc2V0U3Ryb2tlU3R5bGUoMiwgMHhjNDlhNDUsIDAuOSk7XG4gICAgY29uc3QgZW1ibGVtID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgRkFDVElPTl9NRVRBW3JlZ2lvbi5vd25lcl0udGV4dHVyZUtleSkuc2V0RGlzcGxheVNpemUoNDQsIDQ0KTtcblxuICAgIC8vIE1pbmlhdHVyZSBjcm9wIGJhZGdlICh0b3AtbGVmdCBvZiBub2RlIHdoZW4gZGl2ZXJzaWZpZWQpXG4gICAgY29uc3QgY3JvcEJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgtMjAsIC0xOCwgJ2ljb25fY3JvcHMnKVxuICAgICAgLnNldERpc3BsYXlTaXplKDIyLCAyMilcbiAgICAgIC5zZXRWaXNpYmxlKHJlZ2lvbi5jcm9wTGV2ZWwgPiAwKTtcblxuICAgIC8vIEdhcnJpc29uIHN0cmVuZ3RoIHBpbGwgKGJvdHRvbS1yaWdodCBvZiBtZWRhbGxpb24pXG4gICAgY29uc3QgZ2Fycmlzb25CZyA9IHRoaXMuYWRkLmNpcmNsZSgxOSwgMTYsIDEyLCAweDFmMTUwZCwgMC45Nikuc2V0U3Ryb2tlU3R5bGUoMS44LCAweGU3YzI2ZCwgMSk7XG4gICAgY29uc3QgZ2Fycmlzb25UZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDE5LCAxNiwgU3RyaW5nKHJlZ2lvbi5nYXJyaXNvbiksIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY2ZGUnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIENyaXNwIG5hbWUgcGxhdGUgYmVuZWF0aCBtZWRhbGxpb25cbiAgICBjb25zdCBuYW1lUGxhdGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzMsIHJlZ2lvbi5uYW1lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmNmUwJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNCwgMTYsIDEwLCAwLjg2KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgIGNvbnN0IGRlZlBjdCA9IE1hdGgucm91bmQoVEVSUkFJTl9ERUZFTlNFX0JPTlVTW3JlZ2lvbi50ZXJyYWluXSAqIDEwMCk7XG4gICAgY29uc3QgdGVycmFpbkljb24gPSByZWdpb24udGVycmFpbiA9PT0gJ21vdW50YWluJyA/ICdcdTI1QjInIDogcmVnaW9uLnRlcnJhaW4gPT09ICdwb3J0JyA/ICdcdTI2OTMnIDogJ1x1MjczRic7XG4gICAgY29uc3QgdGVycmFpblRhZyA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtMzQsIGAke3RlcnJhaW5JY29ufSArJHtkZWZQY3R9JWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogcmVnaW9uLnRlcnJhaW4gPT09ICdtb3VudGFpbicgPyAnIzljZjVjNScgOiAnI2YyZDk5YicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjIsIDE2LCAxMSwgMC44MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSk7XG5cbiAgICBjb250YWluZXIuYWRkKFtyaW5nLCBzaGllbGRSaW5nLCBiYWNrZHJvcCwgZW1ibGVtLCBjcm9wQmFkZ2UsIGdhcnJpc29uQmcsIGdhcnJpc29uVGV4dCwgbmFtZVBsYXRlLCB0ZXJyYWluVGFnXSk7XG5cbiAgICAvLyBHZW5lcm91cyBoaXQgYXJlYSBmb3IgYm90aCBtb3VzZSBhbmQgdG91Y2hcbiAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDM0LCAweGZmZmZmZiwgMC4wMDEpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjb250YWluZXIuYWRkKGhpdFpvbmUpO1xuXG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zZWxlY3RSZWdpb24ocmVnaW9uLmlkKTtcbiAgICB9KTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogZW1ibGVtLCBzY2FsZTogKDQ0IC8gMjU2KSAqIDEuMTIsIGR1cmF0aW9uOiAxMTAsIGVhc2U6ICdRdWFkLmVhc2VPdXQnIH0pO1xuICAgIH0pO1xuXG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGVtYmxlbSwgc2NhbGU6IDQ0IC8gMjU2LCBkdXJhdGlvbjogMTEwLCBlYXNlOiAnUXVhZC5lYXNlT3V0JyB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMubm9kZXNbcmVnaW9uLmlkXSA9IHtcbiAgICAgIGlkOiByZWdpb24uaWQsXG4gICAgICBjb250YWluZXIsXG4gICAgICByaW5nLFxuICAgICAgc2hpZWxkUmluZyxcbiAgICAgIGJhY2tkcm9wLFxuICAgICAgZW1ibGVtLFxuICAgICAgY3JvcEJhZGdlLFxuICAgICAgZ2Fycmlzb25CZyxcbiAgICAgIGdhcnJpc29uVGV4dCxcbiAgICAgIG5hbWVQbGF0ZSxcbiAgICAgIHRlcnJhaW5UYWcsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbWFwVG9Xb3JsZChueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBCb3VuZHMueCArIG54ICogdGhpcy5tYXBCb3VuZHMud2lkdGgsXG4gICAgICB5OiB0aGlzLm1hcEJvdW5kcy55ICsgbnkgKiB0aGlzLm1hcEJvdW5kcy5oZWlnaHQsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0TWFwKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB0ZXhXID0gMjA0ODtcbiAgICBjb25zdCB0ZXhIID0gMTAyNDtcbiAgICAvLyBDb3ZlciB0aGUgdmlld3BvcnQgY2xlYW5seSB3aGlsZSBrZWVwaW5nIGFsbCA5IGlzbGFuZCBub2RlcyBjb21mb3J0YWJseSB2aXNpYmxlIGluc2lkZSBzYWZlIEhVRCBtYXJnaW5zXG4gICAgY29uc3QgY292ZXJTY2FsZSA9IE1hdGgubWF4KHZpZXdXIC8gdGV4Vywgdmlld0ggLyB0ZXhIKTtcbiAgICBjb25zdCBjb250YWluU2NhbGUgPSBNYXRoLm1pbih2aWV3VyAvIHRleFcsIHZpZXdIIC8gdGV4SCk7XG4gICAgLy8gQmxlbmQgc28gbWFwIGZpbGxzIHNjcmVlbiB3aXRob3V0IGNyb3BwaW5nIG91dCB0aGUgaXNsYW5kIG5vZGVzIChueCAwLjMyLi4wLjc5LCBueSAwLjIxLi4wLjc4KVxuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5taW4oY292ZXJTY2FsZSwgY29udGFpblNjYWxlICogMS4xNik7XG4gICAgY29uc3QgZGlzcFcgPSB0ZXhXICogc2NhbGU7XG4gICAgY29uc3QgZGlzcEggPSB0ZXhIICogc2NhbGU7XG5cbiAgICB0aGlzLm1hcEltYWdlLnNldFBvc2l0aW9uKHZpZXdXICogMC41LCB2aWV3SCAqIDAuNSkuc2V0RGlzcGxheVNpemUoZGlzcFcsIGRpc3BIKTtcblxuICAgIHRoaXMubWFwQm91bmRzID0ge1xuICAgICAgeDogdmlld1cgKiAwLjUgLSBkaXNwVyAqIDAuNSxcbiAgICAgIHk6IHZpZXdIICogMC41IC0gZGlzcEggKiAwLjUsXG4gICAgICB3aWR0aDogZGlzcFcsXG4gICAgICBoZWlnaHQ6IGRpc3BILFxuICAgIH07XG5cbiAgICBjb25zdCBub2RlU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih2aWV3Vywgdmlld0gpIC8gNzIwLCAwLjcyLCAxLjA4KTtcbiAgICBmb3IgKGNvbnN0IHJlZ2lvbiBvZiBPYmplY3QudmFsdWVzKHRoaXMuc2ltLnN0YXRlLnJlZ2lvbnMpKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5ub2Rlc1tyZWdpb24uaWRdO1xuICAgICAgaWYgKCFub2RlKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMubWFwVG9Xb3JsZChyZWdpb24ubngsIHJlZ2lvbi5ueSk7XG4gICAgICBub2RlLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpLnNldFNjYWxlKG5vZGVTY2FsZSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBnIG9mIHRoaXMuZ2xpbnRzKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5tYXBUb1dvcmxkKGcuYmFzZVgsIGcuYmFzZVkpO1xuICAgICAgZy5zcHJpdGUuc2V0UG9zaXRpb24ocC54LCBwLnkpO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1JvdXRlcyh0aGlzLnNpbS5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU3RhdGUoc3Q6IENhbXBhaWduU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucm91dGVHcmFwaGljcykgcmV0dXJuO1xuXG4gICAgY29uc3QgbWFyY2hTcmMgPSBzdC5tYXJjaFNvdXJjZUlkID8gc3QucmVnaW9uc1tzdC5tYXJjaFNvdXJjZUlkXSA6IG51bGw7XG5cbiAgICBmb3IgKGNvbnN0IHJlZ2lvbiBvZiBPYmplY3QudmFsdWVzKHN0LnJlZ2lvbnMpKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5ub2Rlc1tyZWdpb24uaWRdO1xuICAgICAgaWYgKCFub2RlKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgbWV0YSA9IEZBQ1RJT05fTUVUQVtyZWdpb24ub3duZXJdO1xuICAgICAgbm9kZS5lbWJsZW0uc2V0VGV4dHVyZShtZXRhLnRleHR1cmVLZXkpLnNldERpc3BsYXlTaXplKDQ0LCA0NCk7XG4gICAgICBub2RlLmdhcnJpc29uVGV4dC5zZXRUZXh0KFN0cmluZyhyZWdpb24uZ2Fycmlzb24pKTtcbiAgICAgIG5vZGUuZ2Fycmlzb25CZy5zZXRGaWxsU3R5bGUocmVnaW9uLm93bmVyID09PSAnbGliZXJhdGlvbicgPyAweDE2NGEzMiA6IDB4MmExODEzLCAwLjk2KTtcbiAgICAgIG5vZGUuY3JvcEJhZGdlLnNldFZpc2libGUocmVnaW9uLmNyb3BMZXZlbCA+IDApO1xuICAgICAgbm9kZS5zaGllbGRSaW5nLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmN2UzYTEsIHJlZ2lvbi5mb3J0aWZpZWQgPyAwLjk1IDogMCk7XG5cbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzdC5zZWxlY3RlZFJlZ2lvbklkID09PSByZWdpb24uaWQ7XG4gICAgICBjb25zdCBpc01hcmNoVGFyZ2V0ID0gQm9vbGVhbihtYXJjaFNyYyAmJiBtYXJjaFNyYy5uZWlnaGJvcnMuaW5jbHVkZXMocmVnaW9uLmlkKSk7XG5cbiAgICAgIGlmIChpc01hcmNoVGFyZ2V0KSB7XG4gICAgICAgIGNvbnN0IHRhcmdldENvbG9yID0gcmVnaW9uLm93bmVyID09PSAnbGliZXJhdGlvbicgPyAweDZjZTA5ZSA6IDB4ZmY2YjVjO1xuICAgICAgICBub2RlLnJpbmcuc2V0U3Ryb2tlU3R5bGUoNCwgdGFyZ2V0Q29sb3IsIDAuOTUpLnNldEZpbGxTdHlsZSh0YXJnZXRDb2xvciwgMC4xOCk7XG4gICAgICB9IGVsc2UgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgbm9kZS5yaW5nLnNldFN0cm9rZVN0eWxlKDMuNSwgMHhmNWQyN2EsIDAuOTUpLnNldEZpbGxTdHlsZSgweGY1ZDI3YSwgMC4xNCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBub2RlLnJpbmcuc2V0U3Ryb2tlU3R5bGUoMiwgMHhlN2MyNmQsIDApLnNldEZpbGxTdHlsZSgweGU3YzI2ZCwgMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3Um91dGVzKHN0KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JvdXRlcyhzdDogQ2FtcGFpZ25TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMucm91dGVHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IGRyYXduID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgY29uc3QgbWFyY2hTcmMgPSBzdC5tYXJjaFNvdXJjZUlkID8gc3QucmVnaW9uc1tzdC5tYXJjaFNvdXJjZUlkXSA6IG51bGw7XG5cbiAgICBmb3IgKGNvbnN0IHJlZ2lvbiBvZiBPYmplY3QudmFsdWVzKHN0LnJlZ2lvbnMpKSB7XG4gICAgICBjb25zdCBwMSA9IHRoaXMubWFwVG9Xb3JsZChyZWdpb24ubngsIHJlZ2lvbi5ueSk7XG4gICAgICBmb3IgKGNvbnN0IG5JZCBvZiByZWdpb24ubmVpZ2hib3JzKSB7XG4gICAgICAgIGNvbnN0IHBhaXJLZXkgPSBbcmVnaW9uLmlkLCBuSWRdLnNvcnQoKS5qb2luKCctLScpO1xuICAgICAgICBpZiAoZHJhd24uaGFzKHBhaXJLZXkpKSBjb250aW51ZTtcbiAgICAgICAgZHJhd24uYWRkKHBhaXJLZXkpO1xuXG4gICAgICAgIGNvbnN0IG90aGVyID0gc3QucmVnaW9uc1tuSWRdO1xuICAgICAgICBpZiAoIW90aGVyKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgcDIgPSB0aGlzLm1hcFRvV29ybGQob3RoZXIubngsIG90aGVyLm55KTtcblxuICAgICAgICBjb25zdCBpc0FjdGl2ZVJvdXRlID1cbiAgICAgICAgICBtYXJjaFNyYyAmJlxuICAgICAgICAgICgobWFyY2hTcmMuaWQgPT09IHJlZ2lvbi5pZCAmJiBtYXJjaFNyYy5uZWlnaGJvcnMuaW5jbHVkZXMobklkKSkgfHxcbiAgICAgICAgICAgIChtYXJjaFNyYy5pZCA9PT0gbklkICYmIG1hcmNoU3JjLm5laWdoYm9ycy5pbmNsdWRlcyhyZWdpb24uaWQpKSk7XG5cbiAgICAgICAgaWYgKGlzQWN0aXZlUm91dGUpIHtcbiAgICAgICAgICBjb25zdCB0YXJnZXQgPSBtYXJjaFNyYy5pZCA9PT0gcmVnaW9uLmlkID8gb3RoZXIgOiByZWdpb247XG4gICAgICAgICAgY29uc3QgY29sb3IgPSB0YXJnZXQub3duZXIgPT09ICdsaWJlcmF0aW9uJyA/IDB4NmNlMDllIDogMHhmZjZiNWM7XG4gICAgICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmxpbmVTdHlsZSg0LCBjb2xvciwgMC45KTtcbiAgICAgICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZUJldHdlZW4ocDEueCwgcDEueSwgcDIueCwgcDIueSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gSGFuZC1pbmtlZCBjYXJ0b2dyYXBoaWMgZG90dGVkL2Rhc2hlZCB0cmFpbFxuICAgICAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lU3R5bGUoMi41LCAweDJkMWYxMiwgMC41NSk7XG4gICAgICAgICAgdGhpcy5kcmF3RGFzaGVkTGluZShwMS54LCBwMS55LCBwMi54LCBwMi55LCA4LCA2KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZExpbmUoeDE6IG51bWJlciwgeTE6IG51bWJlciwgeDI6IG51bWJlciwgeTI6IG51bWJlciwgZGFzaDogbnVtYmVyLCBnYXA6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR4ID0geDIgLSB4MTtcbiAgICBjb25zdCBkeSA9IHkyIC0geTE7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAoZGlzdCA8PSAwKSByZXR1cm47XG4gICAgY29uc3Qgc3RlcCA9IGRhc2ggKyBnYXA7XG4gICAgY29uc3QgdXggPSBkeCAvIGRpc3Q7XG4gICAgY29uc3QgdXkgPSBkeSAvIGRpc3Q7XG4gICAgZm9yIChsZXQgZCA9IDA7IGQgPCBkaXN0OyBkICs9IHN0ZXApIHtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGQgKyBkYXNoLCBkaXN0KTtcbiAgICAgIHRoaXMucm91dGVHcmFwaGljcy5saW5lQmV0d2Vlbih4MSArIHV4ICogZCwgeTEgKyB1eSAqIGQsIHgxICsgdXggKiBlbmQsIHkxICsgdXkgKiBlbmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheU1hcmNoQW5pbWF0aW9uKGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcsIGZhY3Rpb246IEZhY3Rpb25JZCk6IHZvaWQge1xuICAgIGNvbnN0IGZyb20gPSB0aGlzLnNpbS5zdGF0ZS5yZWdpb25zW2Zyb21JZF07XG4gICAgY29uc3QgdG8gPSB0aGlzLnNpbS5zdGF0ZS5yZWdpb25zW3RvSWRdO1xuICAgIGlmICghZnJvbSB8fCAhdG8pIHJldHVybjtcblxuICAgIGNvbnN0IHAxID0gdGhpcy5tYXBUb1dvcmxkKGZyb20ubngsIGZyb20ubnkpO1xuICAgIGNvbnN0IHAyID0gdGhpcy5tYXBUb1dvcmxkKHRvLm54LCB0by5ueSk7XG4gICAgY29uc3QgdG9rZW4gPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHAxLngsIHAxLnksIEZBQ1RJT05fTUVUQVtmYWN0aW9uXS50ZXh0dXJlS2V5KVxuICAgICAgLnNldERpc3BsYXlTaXplKDMyLCAzMilcbiAgICAgIC5zZXREZXB0aCgxMik7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdG9rZW4sXG4gICAgICB4OiBwMi54LFxuICAgICAgeTogcDIueSxcbiAgICAgIGR1cmF0aW9uOiA0MjAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZUluT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHRva2VuLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheUJhdHRsZUZlZWRiYWNrKHJlczogQmF0dGxlUmVzdWx0KTogdm9pZCB7XG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5zaW0uc3RhdGUucmVnaW9uc1tyZXMudG9JZF07XG4gICAgaWYgKCF0YXJnZXQpIHJldHVybjtcbiAgICBjb25zdCBwb3MgPSB0aGlzLm1hcFRvV29ybGQodGFyZ2V0Lm54LCB0YXJnZXQubnkpO1xuXG4gICAgY29uc3QgY29sb3IgPSByZXMuYW1idXNoVHJpZ2dlcmVkID8gMHg2Y2UwOWUgOiByZXMuYXR0YWNrZXIgPT09ICdsaWJlcmF0aW9uJyAmJiByZXMuYXR0YWNrZXJXb24gPyAweGY1ZDI3YSA6IDB4ZmY2YjVjO1xuICAgIGNvbnN0IHdhdmUgPSB0aGlzLmFkZC5jaXJjbGUocG9zLngsIHBvcy55LCAxNiwgY29sb3IsIDAuMzUpLnNldFN0cm9rZVN0eWxlKDMsIGNvbG9yLCAxKS5zZXREZXB0aCgxMSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHdhdmUsXG4gICAgICByYWRpdXM6IDU2LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogNTIwLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB3YXZlLmRlc3Ryb3koKSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGxhYmVsID0gcmVzLmFtYnVzaFRyaWdnZXJlZFxuICAgICAgPyAnTU9VTlRBSU4gQU1CVVNIISdcbiAgICAgIDogcmVzLmF0dGFja2VyID09PSAnbGliZXJhdGlvbicgJiYgcmVzLmF0dGFja2VyV29uXG4gICAgICAgID8gJ0xJQkVSQVRFRCEnXG4gICAgICAgIDogcmVzLmF0dGFja2VyV29uXG4gICAgICAgICAgPyAnU0VJWkVEISdcbiAgICAgICAgICA6ICdIRUxEISc7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChwb3MueCwgcG9zLnkgLSAyNiwgbGFiZWwsIHJlcy5hbWJ1c2hUcmlnZ2VyZWQgPyAnIzhmZjViZScgOiAnI2ZmZTM5NCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5U3BhcmtsZUJ1cnN0KHJlZ2lvbklkOiBzdHJpbmcsIGNvbG9yOiBudW1iZXIsIHRleHQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHJlZyA9IHRoaXMuc2ltLnN0YXRlLnJlZ2lvbnNbcmVnaW9uSWRdO1xuICAgIGlmICghcmVnKSByZXR1cm47XG4gICAgY29uc3QgcG9zID0gdGhpcy5tYXBUb1dvcmxkKHJlZy5ueCwgcmVnLm55KTtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKHBvcy54LCBwb3MueSwgMTgsIGNvbG9yLCAwLjIpLnNldFN0cm9rZVN0eWxlKDMsIGNvbG9yLCAwLjk1KS5zZXREZXB0aCgxMSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHJpbmcsXG4gICAgICByYWRpdXM6IDQ4LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogNDYwLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaW5nLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHBvcy54LCBwb3MueSAtIDI2LCB0ZXh0LCAnI2E4ZjdjOScpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5VmljdG9yeUNlbGVicmF0aW9uKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcmVnaW9uIG9mIE9iamVjdC52YWx1ZXModGhpcy5zaW0uc3RhdGUucmVnaW9ucykpIHtcbiAgICAgIGlmIChyZWdpb24ub3duZXIgPT09ICdsaWJlcmF0aW9uJykge1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLm1hcFRvV29ybGQocmVnaW9uLm54LCByZWdpb24ubnkpO1xuICAgICAgICBjb25zdCBidXJzdCA9IHRoaXMuYWRkLmNpcmNsZShwb3MueCwgcG9zLnksIDE0LCAweGY3ZDg3YywgMC40KS5zZXREZXB0aCgxMik7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogYnVyc3QsXG4gICAgICAgICAgcmFkaXVzOiA3MixcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogOTAwLFxuICAgICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBidXJzdC5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMWMxMjBhJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTEwMCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZGVsdGEgKiAwLjAwMTtcblxuICAgIC8vIEdlbnRsZSBDYXJpYmJlYW4gc2VhIHNoaW1tZXJcbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5nbGludHMpIHtcbiAgICAgIGNvbnN0IGEgPSAwLjE2ICsgMC4yNCAqICgwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiBnLnNwZWVkICsgZy5waGFzZSkpO1xuICAgICAgZy5zcHJpdGUuc2V0QWxwaGEoYSk7XG4gICAgfVxuXG4gICAgLy8gUHVsc2Ugc2VsZWN0ZWQgb3IgbWFyY2gtdGFyZ2V0IHJlZ2lvbiByaW5nIHN1YnRseVxuICAgIHRoaXMucHVsc2VHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IHNlbElkID0gdGhpcy5zaW0/LnN0YXRlPy5zZWxlY3RlZFJlZ2lvbklkO1xuICAgIGlmIChzZWxJZCAmJiB0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3QgcmVnID0gdGhpcy5zaW0uc3RhdGUucmVnaW9uc1tzZWxJZF07XG4gICAgICBpZiAocmVnKSB7XG4gICAgICAgIGNvbnN0IHAgPSB0aGlzLm1hcFRvV29ybGQocmVnLm54LCByZWcubnkpO1xuICAgICAgICBjb25zdCByID0gMzQgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA0LjUpICogNDtcbiAgICAgICAgdGhpcy5wdWxzZUdyYXBoaWNzLmxpbmVTdHlsZSgyLCAweGY1ZDI3YSwgMC41NSk7XG4gICAgICAgIHRoaXMucHVsc2VHcmFwaGljcy5zdHJva2VDaXJjbGUocC54LCBwLnksIHIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IERpcGxvbWF0aWNFdmVudCwgRW1waXJlU3RhdGUsIEZhY3Rpb25JZCwgUmVnaW9uQ29uZmlnIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgRkFDVElPTl9NRVRBOiBSZWNvcmQ8XG4gIEZhY3Rpb25JZCxcbiAgeyBuYW1lOiBzdHJpbmc7IHRleHR1cmVLZXk6IHN0cmluZzsgY29sb3I6IG51bWJlcjsgaGV4OiBzdHJpbmcgfVxuPiA9IHtcbiAgbGliZXJhdGlvbjoge1xuICAgIG5hbWU6ICdMaWJlcmF0aW9uIEFybXknLFxuICAgIHRleHR1cmVLZXk6ICd0b2tlbl9saWJlcmF0aW9uJyxcbiAgICBjb2xvcjogMHgxZTZiNDgsXG4gICAgaGV4OiAnIzJmOTY2OCcsXG4gIH0sXG4gIGZyYW5jZToge1xuICAgIG5hbWU6ICdGcmFuY2UnLFxuICAgIHRleHR1cmVLZXk6ICd0b2tlbl9mcmFuY2UnLFxuICAgIGNvbG9yOiAweDI2NTQ5YyxcbiAgICBoZXg6ICcjM2I3M2M5JyxcbiAgfSxcbiAgc3BhaW46IHtcbiAgICBuYW1lOiAnU3BhaW4nLFxuICAgIHRleHR1cmVLZXk6ICd0b2tlbl9zcGFpbicsXG4gICAgY29sb3I6IDB4YzI4YTFlLFxuICAgIGhleDogJyNkNjlkMmMnLFxuICB9LFxuICBicml0YWluOiB7XG4gICAgbmFtZTogJ0JyaXRhaW4nLFxuICAgIHRleHR1cmVLZXk6ICd0b2tlbl9icml0YWluJyxcbiAgICBjb2xvcjogMHhhNjI5MjYsXG4gICAgaGV4OiAnI2M5M2EzNicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVEVSUkFJTl9ERUZFTlNFX0JPTlVTOiBSZWNvcmQ8J21vdW50YWluJyB8ICd2YWxsZXknIHwgJ3BvcnQnLCBudW1iZXI+ID0ge1xuICBtb3VudGFpbjogMC43NSxcbiAgcG9ydDogMC4yNSxcbiAgdmFsbGV5OiAwLjE1LFxufTtcblxuZXhwb3J0IGNvbnN0IFRFUlJBSU5fTEFCRUxTOiBSZWNvcmQ8J21vdW50YWluJyB8ICd2YWxsZXknIHwgJ3BvcnQnLCBzdHJpbmc+ID0ge1xuICBtb3VudGFpbjogJ01vdW50YWluIFJpZGdlJyxcbiAgdmFsbGV5OiAnRmVydGlsZSBWYWxsZXknLFxuICBwb3J0OiAnQ29hc3RhbCBIYXJib3InLFxufTtcblxuZXhwb3J0IGNvbnN0IElOSVRJQUxfUkVHSU9OUzogUmVnaW9uQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ3BsYWluZV9kdV9ub3JkJyxcbiAgICBuYW1lOiAnUGxhaW5lIGR1IE5vcmQnLFxuICAgIHRlcnJhaW46ICd2YWxsZXknLFxuICAgIG54OiAwLjQzLFxuICAgIG55OiAwLjI0LFxuICAgIG5laWdoYm9yczogWydjYXBfZnJhbmNhaXMnLCAnbWFzc2lmX2R1X25vcmQnLCAnZ29uYWl2ZXMnXSxcbiAgICBpbml0aWFsT3duZXI6ICdsaWJlcmF0aW9uJyxcbiAgICBpbml0aWFsR2Fycmlzb246IDcsXG4gICAgYmFzZUZvb2Q6IDEwLFxuICAgIGluaXRpYWxDcm9wTGV2ZWw6IDEsXG4gICAgZGVzY3JpcHRpb246ICdDcmFkbGUgb2YgdGhlIDE3OTEgdXByaXNpbmcuIFJpY2ggcGxhaW5zIGxpbmtpbmcgbm9ydGhlcm4gcG9ydHMgdG8gdGhlIG1vdW50YWlucy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXBfZnJhbmNhaXMnLFxuICAgIG5hbWU6ICdDYXAtRnJhblx1MDBFN2FpcycsXG4gICAgdGVycmFpbjogJ3BvcnQnLFxuICAgIG54OiAwLjU3LFxuICAgIG55OiAwLjIxLFxuICAgIG5laWdoYm9yczogWydwbGFpbmVfZHVfbm9yZCcsICdtYXNzaWZfZHVfbm9yZCddLFxuICAgIGluaXRpYWxPd25lcjogJ2ZyYW5jZScsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA2LFxuICAgIGJhc2VGb29kOiA2LFxuICAgIGluaXRpYWxDcm9wTGV2ZWw6IDAsXG4gICAgZGVzY3JpcHRpb246ICdXZWFsdGhpZXN0IGhhcmJvciBpbiB0aGUgQ2FyaWJiZWFuLiBLZXkgRnJlbmNoIGV4cGVkaXRpb25hcnkgbGFuZGluZyBwb3J0LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hc3NpZl9kdV9ub3JkJyxcbiAgICBuYW1lOiAnTWFzc2lmIGR1IE5vcmQnLFxuICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgbng6IDAuNjUsXG4gICAgbnk6IDAuMzIsXG4gICAgbmVpZ2hib3JzOiBbJ2NhcF9mcmFuY2FpcycsICdwbGFpbmVfZHVfbm9yZCcsICdhcnRpYm9uaXRlJywgJ21vcm5lc19tYXRoZXV4J10sXG4gICAgaW5pdGlhbE93bmVyOiAnbGliZXJhdGlvbicsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA4LFxuICAgIGJhc2VGb29kOiA2LFxuICAgIGluaXRpYWxDcm9wTGV2ZWw6IDAsXG4gICAgZGVzY3JpcHRpb246ICdFbWVyYWxkIG1vdW50YWluIHBhc3NlcyBncmFudGluZyArNzUlIGRlZmVuc2UgYW5kIGRldmFzdGF0aW5nIGFtYnVzaCBhdHRyaXRpb24uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ29uYWl2ZXMnLFxuICAgIG5hbWU6ICdHb25hXHUwMEVGdmVzJyxcbiAgICB0ZXJyYWluOiAncG9ydCcsXG4gICAgbng6IDAuMzIsXG4gICAgbnk6IDAuMzksXG4gICAgbmVpZ2hib3JzOiBbJ3BsYWluZV9kdV9ub3JkJywgJ2FydGlib25pdGUnLCAncG9ydF9hdV9wcmluY2UnXSxcbiAgICBpbml0aWFsT3duZXI6ICdmcmFuY2UnLFxuICAgIGluaXRpYWxHYXJyaXNvbjogNSxcbiAgICBiYXNlRm9vZDogNyxcbiAgICBpbml0aWFsQ3JvcExldmVsOiAwLFxuICAgIGRlc2NyaXB0aW9uOiAnU3VubGl0IHdlc3Rlcm4gY292ZSAmIGNyb3Nzcm9hZHMuIEhpc3RvcmljIHNpdGUgZGVzdGluZWQgZm9yIHRoZSAxODA0IERlY2xhcmF0aW9uLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FydGlib25pdGUnLFxuICAgIG5hbWU6ICdBcnRpYm9uaXRlIFZhbGxleScsXG4gICAgdGVycmFpbjogJ3ZhbGxleScsXG4gICAgbng6IDAuNTUsXG4gICAgbnk6IDAuNDQsXG4gICAgbmVpZ2hib3JzOiBbJ21hc3NpZl9kdV9ub3JkJywgJ2dvbmFpdmVzJywgJ21vcm5lc19tYXRoZXV4JywgJ3BvcnRfYXVfcHJpbmNlJ10sXG4gICAgaW5pdGlhbE93bmVyOiAnbGliZXJhdGlvbicsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA2LFxuICAgIGJhc2VGb29kOiAxMixcbiAgICBpbml0aWFsQ3JvcExldmVsOiAwLFxuICAgIGRlc2NyaXB0aW9uOiAnUml2ZXIgYnJlYWRiYXNrZXQgb2YgU2FpbnQtRG9taW5ndWUuIFByaW1lIHNvaWwgZm9yIGNhc3NhdmEsIG1haXplLCBhbmQgcGxhbnRhaW5zLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21vcm5lc19tYXRoZXV4JyxcbiAgICBuYW1lOiAnTW9ybmVzIGRlcyBNYXRoZXV4JyxcbiAgICB0ZXJyYWluOiAnbW91bnRhaW4nLFxuICAgIG54OiAwLjc5LFxuICAgIG55OiAwLjQ0LFxuICAgIG5laWdoYm9yczogWydtYXNzaWZfZHVfbm9yZCcsICdhcnRpYm9uaXRlJywgJ3BvcnRfYXVfcHJpbmNlJywgJ2phY21lbCddLFxuICAgIGluaXRpYWxPd25lcjogJ3NwYWluJyxcbiAgICBpbml0aWFsR2Fycmlzb246IDYsXG4gICAgYmFzZUZvb2Q6IDYsXG4gICAgaW5pdGlhbENyb3BMZXZlbDogMCxcbiAgICBkZXNjcmlwdGlvbjogJ0Vhc3Rlcm4gbW91bnRhaW4gcmlkZ2UgZ3VhcmRpbmcgdGhlIGZyb250aWVyLiBHcmFudHMgKzc1JSBkZWZlbnNlIGFuZCBhbWJ1c2ggdGVycmFpbi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwb3J0X2F1X3ByaW5jZScsXG4gICAgbmFtZTogJ1BvcnQtYXUtUHJpbmNlJyxcbiAgICB0ZXJyYWluOiAncG9ydCcsXG4gICAgbng6IDAuNDcsXG4gICAgbnk6IDAuNTksXG4gICAgbmVpZ2hib3JzOiBbJ2dvbmFpdmVzJywgJ2FydGlib25pdGUnLCAnbW9ybmVzX21hdGhldXgnLCAnbGVzX2NheWVzJywgJ2phY21lbCddLFxuICAgIGluaXRpYWxPd25lcjogJ2ZyYW5jZScsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA3LFxuICAgIGJhc2VGb29kOiA3LFxuICAgIGluaXRpYWxDcm9wTGV2ZWw6IDAsXG4gICAgZGVzY3JpcHRpb246ICdHcmFuZCBiYXkgY29sb25pYWwgc2VhdCBhbmQgY2VudHJhbCBoYXJib3IgY29ubmVjdGluZyBub3J0aCBhbmQgc291dGguJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVzX2NheWVzJyxcbiAgICBuYW1lOiAnTGVzIENheWVzICYgTGEgSG90dGUnLFxuICAgIHRlcnJhaW46ICdtb3VudGFpbicsXG4gICAgbng6IDAuNTcsXG4gICAgbnk6IDAuNzQsXG4gICAgbmVpZ2hib3JzOiBbJ3BvcnRfYXVfcHJpbmNlJywgJ2phY21lbCddLFxuICAgIGluaXRpYWxPd25lcjogJ2xpYmVyYXRpb24nLFxuICAgIGluaXRpYWxHYXJyaXNvbjogNixcbiAgICBiYXNlRm9vZDogOCxcbiAgICBpbml0aWFsQ3JvcExldmVsOiAwLFxuICAgIGRlc2NyaXB0aW9uOiAnUnVnZ2VkIHNvdXRoZXJuIHBlYWtzIGFib3ZlIGNvYXN0YWwgY292ZXMuIFN0cm9uZyBtb3VudGFpbiBiYXN0aW9uICgrNzUlIGRlZmVuc2UpLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2phY21lbCcsXG4gICAgbmFtZTogJ0phY21lbCcsXG4gICAgdGVycmFpbjogJ3BvcnQnLFxuICAgIG54OiAwLjc4LFxuICAgIG55OiAwLjc4LFxuICAgIG5laWdoYm9yczogWydtb3JuZXNfbWF0aGV1eCcsICdwb3J0X2F1X3ByaW5jZScsICdsZXNfY2F5ZXMnXSxcbiAgICBpbml0aWFsT3duZXI6ICdicml0YWluJyxcbiAgICBpbml0aWFsR2Fycmlzb246IDYsXG4gICAgYmFzZUZvb2Q6IDcsXG4gICAgaW5pdGlhbENyb3BMZXZlbDogMCxcbiAgICBkZXNjcmlwdGlvbjogJ1N1bmxpdCBzb3V0aGVybiB0cmFkaW5nIGhhcmJvciBjb3ZldGVkIGJ5IEJyaXRpc2ggbWFyaXRpbWUgc3F1YWRyb25zLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbEVtcGlyZXMoKTogUmVjb3JkPEV4Y2x1ZGU8RmFjdGlvbklkLCAnbGliZXJhdGlvbic+LCBFbXBpcmVTdGF0ZT4ge1xuICByZXR1cm4ge1xuICAgIGZyYW5jZToge1xuICAgICAgaWQ6ICdmcmFuY2UnLFxuICAgICAgbmFtZTogJ0ZyYW5jZScsXG4gICAgICBzdGF0dXM6ICdob3N0aWxlJyxcbiAgICAgIGF0dGl0dWRlOiAyOCxcbiAgICAgIHBhY3RUdXJuc0xlZnQ6IDAsXG4gICAgICByaXZhbHJ5Q29vbGRvd246IDAsXG4gICAgICBjb2xvckhleDogJyMzYjczYzknLFxuICAgIH0sXG4gICAgc3BhaW46IHtcbiAgICAgIGlkOiAnc3BhaW4nLFxuICAgICAgbmFtZTogJ1NwYWluJyxcbiAgICAgIHN0YXR1czogJ25ldXRyYWwnLFxuICAgICAgYXR0aXR1ZGU6IDUyLFxuICAgICAgcGFjdFR1cm5zTGVmdDogMCxcbiAgICAgIHJpdmFscnlDb29sZG93bjogMCxcbiAgICAgIGNvbG9ySGV4OiAnI2Q2OWQyYycsXG4gICAgfSxcbiAgICBicml0YWluOiB7XG4gICAgICBpZDogJ2JyaXRhaW4nLFxuICAgICAgbmFtZTogJ0JyaXRhaW4nLFxuICAgICAgc3RhdHVzOiAnbmV1dHJhbCcsXG4gICAgICBhdHRpdHVkZTogNDIsXG4gICAgICBwYWN0VHVybnNMZWZ0OiAwLFxuICAgICAgcml2YWxyeUNvb2xkb3duOiAwLFxuICAgICAgY29sb3JIZXg6ICcjYzkzYTM2JyxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgY29uc3QgQ0FNUEFJR05fRVZFTlRTOiBEaXBsb21hdGljRXZlbnRbXSA9IFtcbiAge1xuICAgIGlkOiAnZXZfMTc5M19zcGFuaXNoX211c2tldHMnLFxuICAgIHllYXI6IDE3OTMsXG4gICAga2lja2VyOiAnMTc5MyBcdTAwQjcgRnJvbnRpZXIgRW52b3knLFxuICAgIHRpdGxlOiAnU3BhbmlzaCBDcm93biBPZmZlcnMgQXJtcyBBZ2FpbnN0IEZyYW5jZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnTWFkcmlkIHNlZWtzIHRvIHNlaXplIFNhaW50LURvbWluZ3VlIGZyb20gcmV2b2x1dGlvbmFyeSBGcmFuY2UgYW5kIG9mZmVycyBtdXNrZXRzIGFuZCBwcm92aXNpb25zIGFsb25nIHRoZSBlYXN0ZXJuIHJpZGdlc1x1MjAxNGlmIHlvdSBzdHJpa2UgRnJlbmNoIGhhcmJvcnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWNjZXB0X3NwYWluJyxcbiAgICAgICAgbGFiZWw6ICdBY2NlcHQgU3BhbmlzaCBBcm1zICYgVGFjdGljYWwgVHJ1Y2UnLFxuICAgICAgICBlZmZlY3RUZXh0OiAnKzIwIEZvb2QsICszIFJlZ2ltZW50cywgU3BhaW4gKzI1IEF0dGl0dWRlLCBGcmFuY2UgLTE1IEF0dGl0dWRlJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkRm9vZCgyMCk7XG4gICAgICAgICAgY3R4LnJlaW5mb3JjZUxpYmVyYXRpb24oMyk7XG4gICAgICAgICAgY3R4LnNoaWZ0RW1waXJlKCdzcGFpbicsIDI1LCAnYWxsaWVkJyk7XG4gICAgICAgICAgY3R4LnNoaWZ0RW1waXJlKCdmcmFuY2UnLCAtMTUsICdob3N0aWxlJyk7XG4gICAgICAgICAgcmV0dXJuICdTcGFuaXNoIGNyYXRlcyBvZiBwb3dkZXIgcmVhY2ggTWFzc2lmIGR1IE5vcmQ7IHRlbXBvcmFyeSBmcm9udGllciB0cnVjZSBzZWFsZWQuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3RheV9pbmRlcGVuZGVudCcsXG4gICAgICAgIGxhYmVsOiAnUmVmdXNlIEZvcmVpZ24gVGVybXMgJiBSYWxseSBBdXRvbm9tb3VzIE1pbGl0aWFzJyxcbiAgICAgICAgZWZmZWN0VGV4dDogJysxMiBNb3JhbGUsICsxOCBMZXZlcmFnZSwgU3BhaW4gLTEwIEF0dGl0dWRlJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkTW9yYWxlKDEyKTtcbiAgICAgICAgICBjdHguYWRkTGV2ZXJhZ2UoMTgpO1xuICAgICAgICAgIGN0eC5zaGlmdEVtcGlyZSgnc3BhaW4nLCAtMTApO1xuICAgICAgICAgIHJldHVybiAnWW91ciByZWZ1c2FsIGluc3BpcmVzIGlzbGFuZC13aWRlIHJlc29sdmUgYW5kIGJvb3N0cyBEaXBsb21hdGljIExldmVyYWdlLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2V2XzE3OTRfYWJvbGl0aW9uX2RlY3JlZScsXG4gICAgeWVhcjogMTc5NCxcbiAgICBraWNrZXI6ICcxNzk0IFx1MDBCNyBTaGlmdGluZyBBbGxpYW5jZXMnLFxuICAgIHRpdGxlOiAnUGFyaXMgRGVjcmVlIG9mIEFib2xpdGlvbiB2cy4gQnJpdGlzaCBMYW5kaW5nJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdUaGUgRnJlbmNoIFJlcHVibGljIHByb2NsYWltcyBlbWFuY2lwYXRpb24gdG8gd2luIHlvdXIgc3VwcG9ydCBhZ2FpbnN0IGludmFkaW5nIEJyaXRpc2ggZmxlZXRzXHUyMDE0eWV0IGNvbG9uaWFsIHBsYW50ZXJzIHN0aWxsIHdoaXNwZXIgYmV0cmF5YWwuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWxpZ25fZnJhbmNlJyxcbiAgICAgICAgbGFiZWw6ICdMZXZlcmFnZSB0aGUgRGVjcmVlICYgVHVybiBBZ2FpbnN0IEJyaXRhaW4nLFxuICAgICAgICBlZmZlY3RUZXh0OiAnKzE1IE1vcmFsZSwgRnJhbmNlIGJlY29tZXMgQWxsaWVkICgrMzUpLCBCcml0YWluIEhvc3RpbGUgKC0yNSknLFxuICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGRNb3JhbGUoMTUpO1xuICAgICAgICAgIGN0eC5zaGlmdEVtcGlyZSgnZnJhbmNlJywgMzUsICdhbGxpZWQnKTtcbiAgICAgICAgICBjdHguc2hpZnRFbXBpcmUoJ2JyaXRhaW4nLCAtMjUsICdob3N0aWxlJyk7XG4gICAgICAgICAgcmV0dXJuICdFbWFuY2lwYXRpb24gaXMgcHJvY2xhaW1lZCBhY3Jvc3MgdGhlIHZhbGxleXMhIEZyZW5jaCBwb3J0cyBzdGFuZCBkb3duIHdoaWxlIEJyaXRhaW4gYXR0YWNrcy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwbGF5X2JvdGgnLFxuICAgICAgICBsYWJlbDogJ0RlbWFuZCBBdXRvbm9tb3VzIENvbW1hbmQgJiBTb3cgQW5nbG8tRnJlbmNoIFN0cmlmZScsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrMjIgTGV2ZXJhZ2UsICsxMCBGb29kLCBCb3RoIEVtcGlyZXMgRGlzdHJhY3RlZCcsXG4gICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmFkZExldmVyYWdlKDIyKTtcbiAgICAgICAgICBjdHguYWRkRm9vZCgxMCk7XG4gICAgICAgICAgY3R4LnNoaWZ0RW1waXJlKCdmcmFuY2UnLCAxMCk7XG4gICAgICAgICAgY3R4LnNoaWZ0RW1waXJlKCdicml0YWluJywgLTEwKTtcbiAgICAgICAgICByZXR1cm4gJ1JpdmFsIEV1cm9wZWFuIGFkbWlyYWxzIGNsYXNoIGF0IHNlYSB3aGlsZSB5b3VyIG1vdW50YWluIHN0cm9uZ2hvbGRzIGdyb3cgc3Ryb25nZXIuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZXZfMTc5Nl90cmlidXRlX2RlbWFuZCcsXG4gICAgeWVhcjogMTc5NixcbiAgICBraWNrZXI6ICcxNzk2IFx1MDBCNyBTdWRkZW4gVHJpYnV0ZSBEZW1hbmQnLFxuICAgIHRpdGxlOiAnQnJpdGlzaCBBZG1pcmFsdHkgRGVtYW5kcyBTdWdhciBUcmlidXRlJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdBIEJyaXRpc2ggc3F1YWRyb24gb2ZmIEphY21lbCB0aHJlYXRlbnMgYSB0b3RhbCBjb2FzdGFsIGJsb2NrYWRlIHVubGVzcyB5b3Ugc3VycmVuZGVyIDMwIFByb3Zpc2lvbnMgaW4gZXhwb3J0IHRyaWJ1dGUuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVmeV90cmlidXRlJyxcbiAgICAgICAgbGFiZWw6ICdEZWZ5IHRoZSBCbG9ja2FkZSAmIEZlZWQgdGhlIFBlb3BsZScsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrMTQgTW9yYWxlLCArMTUgTGV2ZXJhZ2UsIEJyaXRhaW4gbGF1bmNoZXMgKzMgUmVnaW1lbnRzJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkTW9yYWxlKDE0KTtcbiAgICAgICAgICBjdHguYWRkTGV2ZXJhZ2UoMTUpO1xuICAgICAgICAgIGN0eC5zaGlmdEVtcGlyZSgnYnJpdGFpbicsIC0yMCwgJ2hvc3RpbGUnKTtcbiAgICAgICAgICBjb25zdCBsb2MgPSBjdHguc3Bhd25FeHBlZGl0aW9uKCdicml0YWluJywgMyk7XG4gICAgICAgICAgcmV0dXJuIGBZb3UgcmVqZWN0IGNvbG9uaWFsIHRyaWJ1dGUhIEJyaXRpc2ggbWFyaW5lcyByZWluZm9yY2UgJHtsb2N9LCBidXQgbW9yYWxlIHN1cmdlcy5gO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwYXlfdHJpYnV0ZScsXG4gICAgICAgIGxhYmVsOiAnUGF5IFRlbXBvcmFyeSBUcmlidXRlIHRvIEJ1eSBUaW1lJyxcbiAgICAgICAgZWZmZWN0VGV4dDogJy0yOCBGb29kLCAtNiBNb3JhbGUsIEJyaXRhaW4gTmV1dHJhbCAoKzI1KScsXG4gICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmFkZEZvb2QoLTI4KTtcbiAgICAgICAgICBjdHguYWRkTW9yYWxlKC02KTtcbiAgICAgICAgICBjdHguc2hpZnRFbXBpcmUoJ2JyaXRhaW4nLCAyNSwgJ25ldXRyYWwnKTtcbiAgICAgICAgICByZXR1cm4gJ01lcmNoYW50IHNsb29wcyBkZWxpdmVyIHByb3Zpc2lvbnMgdG8gbGlmdCB0aGUgYmxvY2thZGUsIGJ1eWluZyBwcmVjaW91cyBzZWFzb25zLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2V2XzE3OTlfYmV0cmF5ZWRfcGFjdCcsXG4gICAgeWVhcjogMTc5OSxcbiAgICBraWNrZXI6ICcxNzk5IFx1MDBCNyBCZXRyYXllZCBQYWN0IScsXG4gICAgdGl0bGU6ICdTZWNyZXQgRXVyb3BlYW4gVHJlYXR5IExlYWtzIGZyb20gTWFkcmlkJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdFbnZveXMgdW5jb3ZlciBhIHNlY3JldCBFdXJvcGVhbiBwYWN0OiByaXZhbCBwb3dlcnMgY29uc3BpcmVkIHRvIHBhcnRpdGlvbiBTYWludC1Eb21pbmd1ZSBhbmQgcmVzdG9yZSBwbGFudGF0aW9uIHJ1bGUhJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZXhwb3NlX2JldHJheWFsJyxcbiAgICAgICAgbGFiZWw6ICdFeHBvc2UgdGhlIFRyZWFjaGVyeSAmIEZvcnRpZnkgdGhlIE1vcm5lcycsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrMTYgTW9yYWxlLCArMyBSZWdpbWVudHMsIFNwYWluICYgRnJhbmNlIG1hcmtlZCBCZXRyYXllZCcsXG4gICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmFkZE1vcmFsZSgxNik7XG4gICAgICAgICAgY3R4LnJlaW5mb3JjZUxpYmVyYXRpb24oMyk7XG4gICAgICAgICAgY3R4LnNoaWZ0RW1waXJlKCdzcGFpbicsIC0yNSwgJ2JldHJheWVkJyk7XG4gICAgICAgICAgY3R4LnNoaWZ0RW1waXJlKCdmcmFuY2UnLCAtMjAsICdiZXRyYXllZCcpO1xuICAgICAgICAgIHJldHVybiAnTmV3cyBvZiBFdXJvcGVhbiB0cmVhY2hlcnkgdW5pdGVzIHRoZSBtb3VudGFpbnM7IHZvbHVudGVlcnMgcG91ciBpbnRvIHRoZSBMaWJlcmF0aW9uIEFybXkhJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHJhZGVfYnJpdGFpbicsXG4gICAgICAgIGxhYmVsOiAnU2lnbiBTZWNyZXQgTWFyaXRpbWUgVHJhZGUgQ29udmVudGlvbiB3aXRoIEJyaXRhaW4nLFxuICAgICAgICBlZmZlY3RUZXh0OiAnKzMwIEZvb2QsICsxNSBMZXZlcmFnZSwgQnJpdGFpbiBOZXV0cmFsICgrMjIpLCBGcmFuY2UgLTIwJyxcbiAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRkRm9vZCgzMCk7XG4gICAgICAgICAgY3R4LmFkZExldmVyYWdlKDE1KTtcbiAgICAgICAgICBjdHguc2hpZnRFbXBpcmUoJ2JyaXRhaW4nLCAyMiwgJ25ldXRyYWwnKTtcbiAgICAgICAgICBjdHguc2hpZnRFbXBpcmUoJ2ZyYW5jZScsIC0yMCwgJ2JldHJheWVkJyk7XG4gICAgICAgICAgcmV0dXJuICdPcGVuIHRyYWRlIHNoaXBzIHVubG9hZCBncmFpbiBhdCBjb2FzdGFsIHBvcnRzIHdoaWxlIEV1cm9wZWFuIHJpdmFscyBmdW1lLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2V2XzE4MDJfZXhwZWRpdGlvbl9hcm1hZGEnLFxuICAgIHllYXI6IDE4MDIsXG4gICAga2lja2VyOiAnMTgwMiBcdTAwQjcgR3JlYXQgRXhwZWRpdGlvbmFyeSBXYXZlJyxcbiAgICB0aXRsZTogJ0ltcGVyaWFsIEFybWFkYSBTYWlscyB0byBSZXN0b3JlIFNsYXZlcnknLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0EgbWFzc2l2ZSBFdXJvcGVhbiBleHBlZGl0aW9uYXJ5IGZsZWV0IGFwcGVhcnMgb24gdGhlIG5vcnRoZXJuIGhvcml6b24gd2l0aCBvcmRlcnMgdG8gZGlzYXJtIHRoZSBMaWJlcmF0aW9uIEFybXkgYW5kIHVuZG8gdW5pdmVyc2FsIGVtYW5jaXBhdGlvbiEnLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzY29yY2hlZF9tb3VudGFpbnMnLFxuICAgICAgICBsYWJlbDogJ1JldHJlYXQgdG8gRW1lcmFsZCBSaWRnZXMgJiBVbmxlYXNoIE1vdW50YWluIEFtYnVzaCcsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrMTUgTW9yYWxlLCArNCBSZWdpbWVudHMsIEZyYW5jZSBsYW5kcyArNCBSZWdpbWVudHMnLFxuICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGRNb3JhbGUoMTUpO1xuICAgICAgICAgIGN0eC5yZWluZm9yY2VMaWJlcmF0aW9uKDQpO1xuICAgICAgICAgIGN0eC5zaGlmdEVtcGlyZSgnZnJhbmNlJywgLTQwLCAnYmV0cmF5ZWQnKTtcbiAgICAgICAgICBjb25zdCBsb2MgPSBjdHguc3Bhd25FeHBlZGl0aW9uKCdmcmFuY2UnLCA0KTtcbiAgICAgICAgICByZXR1cm4gYEV4cGVkaXRpb25hcnkgdHJvb3BzIHN0b3JtICR7bG9jfSwgYnV0IG1vdW50YWluIGNpdGFkZWxzIHN0YW5kIHJlYWR5IGZvciBkZWNpc2l2ZSByZXNpc3RhbmNlIWA7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RpcGxvbWF0aWNfd2VkZ2UnLFxuICAgICAgICBsYWJlbDogJ1BsYXkgQnJpdGFpbiBBZ2FpbnN0IHRoZSBBcm1hZGEgd2l0aCBVcmdlbnQgRW52b3lzJyxcbiAgICAgICAgZWZmZWN0VGV4dDogJy0yMCBMZXZlcmFnZSwgRnJhbmNlIGxhbmRzIG9ubHkgKzIgUmVnaW1lbnRzLCBCcml0YWluIE5ldXRyYWwnLFxuICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGRMZXZlcmFnZSgtMjApO1xuICAgICAgICAgIGN0eC5zaGlmdEVtcGlyZSgnZnJhbmNlJywgLTMwLCAnaG9zdGlsZScpO1xuICAgICAgICAgIGN0eC5zaGlmdEVtcGlyZSgnYnJpdGFpbicsIDIwLCAnbmV1dHJhbCcpO1xuICAgICAgICAgIGNvbnN0IGxvYyA9IGN0eC5zcGF3bkV4cGVkaXRpb24oJ2ZyYW5jZScsIDIpO1xuICAgICAgICAgIHJldHVybiBgQnJpdGlzaCBmcmlnYXRlcyBoYXJhc3MgdGhlIGFybWFkYSdzIHN1cHBseSBsaW5lcywgY3V0dGluZyB0aGUgbGFuZGluZyBhdCAke2xvY30gaW4gaGFsZiFgO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFNGWF9UUkFDS1MgPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fY2FyaWJiZWFuX3N0cmF0ZWd5Lm1wMycsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICBtYXJjaDogJ2Fzc2V0cy9hdWRpby9zZnhfbWFyY2gud2F2JyxcbiAgc2VhbDogJ2Fzc2V0cy9hdWRpby9zZnhfc2VhbC53YXYnLFxuICBkcnVtczogJ2Fzc2V0cy9hdWRpby9zZnhfZHJ1bXMud2F2JyxcbiAgaGFydmVzdDogJ2Fzc2V0cy9hdWRpby9zZnhfaGFydmVzdC53YXYnLFxuICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgZmFuZmFyZTogJ2Fzc2V0cy9hdWRpby9zZnhfZmFuZmFyZS53YXYnLFxufSBhcyBjb25zdDtcblxuZXhwb3J0IGNsYXNzIFN0cmF0ZWd5QXVkaW8ge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGluZ1Byb21pc2U6IFByb21pc2U8dm9pZD4gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZWFkeSA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjMyLFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzb3ZlcmVpZ25fc2hvcmVzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgdW5sb2NrQW5kU3RhcnQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGluZ1Byb21pc2UpIHtcbiAgICAgIHRoaXMubG9hZGluZ1Byb21pc2UgPSB0aGlzLmF1ZGlvLmxvYWQoU0ZYX1RSQUNLUykudGhlbigoKSA9PiB7XG4gICAgICAgIHRoaXMucmVhZHkgPSB0cnVlO1xuICAgICAgfSk7XG4gICAgfVxuICAgIGF3YWl0IHRoaXMubG9hZGluZ1Byb21pc2U7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQgJiYgdGhpcy5yZWFkeSkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheVNhZmUoa2V5OiBFeGNsdWRlPGtleW9mIHR5cGVvZiBTRlhfVFJBQ0tTLCAnYmdtJz4sIG9wdHM6IHsgdm9sdW1lPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5yZWFkeSkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIG9wdHMpO1xuICB9XG5cbiAgcHVibGljIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlTYWZlKCdjbGljaycsIHsgdm9sdW1lOiAwLjY1LCBqaXR0ZXI6IDAuMDYgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheU1hcmNoKCk6IHZvaWQge1xuICAgIHRoaXMucGxheVNhZmUoJ21hcmNoJywgeyB2b2x1bWU6IDAuNzUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2VhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlTYWZlKCdzZWFsJywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheURydW1zKCk6IHZvaWQge1xuICAgIHRoaXMucGxheVNhZmUoJ2RydW1zJywgeyB2b2x1bWU6IDAuOCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5SGFydmVzdCgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlTYWZlKCdoYXJ2ZXN0JywgeyB2b2x1bWU6IDAuNzIgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUFsZXJ0KCk6IHZvaWQge1xuICAgIHRoaXMucGxheVNhZmUoJ2FsZXJ0JywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUZhbmZhcmUoKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5U2FmZSgnZmFuZmFyZScsIHsgdm9sdW1lOiAwLjkgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ0FNUEFJR05fRVZFTlRTLFxuICBjcmVhdGVJbml0aWFsRW1waXJlcyxcbiAgRkFDVElPTl9NRVRBLFxuICBJTklUSUFMX1JFR0lPTlMsXG4gIFRFUlJBSU5fREVGRU5TRV9CT05VUyxcbn0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHtcbiAgQmF0dGxlUmVzdWx0LFxuICBDYW1wYWlnblN0YXRlLFxuICBEaXBsb21hdGljRXZlbnQsXG4gIERpcGxvbWF0aWNTdGF0dXMsXG4gIEVtcGlyZVN0YXRlLFxuICBGYWN0aW9uSWQsXG4gIFJlZ2lvblN0YXRlLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltdWxhdGlvbkV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogKHN0YXRlOiBDYW1wYWlnblN0YXRlKSA9PiB2b2lkO1xuICBiYXR0bGVSZXNvbHZlZDogKHJlc3VsdDogQmF0dGxlUmVzdWx0KSA9PiB2b2lkO1xuICB0cm9vcHNNYXJjaGVkOiAoZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZywgZmFjdGlvbjogRmFjdGlvbklkKSA9PiB2b2lkO1xuICBjcm9wc0RpdmVyc2lmaWVkOiAocmVnaW9uSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgcmVnaW9uRm9ydGlmaWVkOiAocmVnaW9uSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgZXZlbnRUcmlnZ2VyZWQ6IChldjogRGlwbG9tYXRpY0V2ZW50KSA9PiB2b2lkO1xuICBkaXBsb21hY3lDaGFuZ2VkOiAoZW1waXJlSWQ6IEV4Y2x1ZGU8RmFjdGlvbklkLCAnbGliZXJhdGlvbic+LCBhY3Rpb246IHN0cmluZykgPT4gdm9pZDtcbiAgaW5kZXBlbmRlbmNlUHJvY2xhaW1lZDogKCkgPT4gdm9pZDtcbiAgZ2FtZU92ZXI6ICh2aWN0b3J5OiBib29sZWFuLCByZWFzb246IHN0cmluZykgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIENhbXBhaWduU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW11bGF0aW9uRXZlbnRzPiB7XG4gIHB1YmxpYyBzdGF0ZTogQ2FtcGFpZ25TdGF0ZTtcbiAgcHJpdmF0ZSB0cmlnZ2VyZWRFdmVudElkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlRnJlc2hTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRnJlc2hTdGF0ZShzY3JlZW46IENhbXBhaWduU3RhdGVbJ3NjcmVlbiddKTogQ2FtcGFpZ25TdGF0ZSB7XG4gICAgY29uc3QgcmVnaW9uczogUmVjb3JkPHN0cmluZywgUmVnaW9uU3RhdGU+ID0ge307XG4gICAgZm9yIChjb25zdCBjZmcgb2YgSU5JVElBTF9SRUdJT05TKSB7XG4gICAgICByZWdpb25zW2NmZy5pZF0gPSB7XG4gICAgICAgIC4uLmNmZyxcbiAgICAgICAgb3duZXI6IGNmZy5pbml0aWFsT3duZXIsXG4gICAgICAgIGdhcnJpc29uOiBjZmcuaW5pdGlhbEdhcnJpc29uLFxuICAgICAgICBjcm9wTGV2ZWw6IGNmZy5pbml0aWFsQ3JvcExldmVsLFxuICAgICAgICBmb3J0aWZpZWQ6IGNmZy5pZCA9PT0gJ21hc3NpZl9kdV9ub3JkJyxcbiAgICAgICAgYmxvY2thZGVkOiBmYWxzZSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgY29uc3QgYmFzZTogQ2FtcGFpZ25TdGF0ZSA9IHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgZW5kUmVhc29uOiAnJyxcbiAgICAgIHllYXI6IDE3OTEsXG4gICAgICB0dXJuOiAxLFxuICAgICAgYXA6IDMsXG4gICAgICBtYXhBcDogMyxcbiAgICAgIGZvb2Q6IDYyLFxuICAgICAgbmV0Rm9vZFBlclllYXI6IDAsXG4gICAgICBtb3JhbGU6IDcyLFxuICAgICAgbGV2ZXJhZ2U6IDM1LFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBzZWxlY3RlZFJlZ2lvbklkOiAnbWFzc2lmX2R1X25vcmQnLFxuICAgICAgbWFyY2hTb3VyY2VJZDogbnVsbCxcbiAgICAgIHJlZ2lvbnMsXG4gICAgICBlbXBpcmVzOiBjcmVhdGVJbml0aWFsRW1waXJlcygpLFxuICAgICAgYWN0aXZlRXZlbnQ6IG51bGwsXG4gICAgICBsYXN0Q2hyb25pY2xlOlxuICAgICAgICAnVGhlIHVwcmlzaW5nIGlnbml0ZXMgYWNyb3NzIFBsYWluZSBkdSBOb3JkISBIb2xkIHRoZSBlbWVyYWxkIG1vdW50YWlucywgZGl2ZXJzaWZ5IGZvb2QgY3JvcHMsIGFuZCBvdXRtYW5ldXZlciByaXZhbCBFdXJvcGVhbiBwb3dlcnMuJyxcbiAgICAgIGJhdHRsZXNXb246IDAsXG4gICAgICBwYWN0c1NpZ25lZDogMCxcbiAgICAgIHJpdmFscmllc1Nvd246IDAsXG4gICAgICBjYW5Qcm9jbGFpbUluZGVwZW5kZW5jZTogZmFsc2UsXG4gICAgICBpbmRlcGVuZGVuY2VIaW50OiAnJyxcbiAgICB9O1xuXG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKGJhc2UpO1xuICAgIHJldHVybiBiYXNlO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3Q2FtcGFpZ24oKTogdm9pZCB7XG4gICAgdGhpcy50cmlnZ2VyZWRFdmVudElkcy5jbGVhcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGdldENvbnRyb2xsZWRSZWdpb25zKGZhY3Rpb246IEZhY3Rpb25JZCA9ICdsaWJlcmF0aW9uJyk6IFJlZ2lvblN0YXRlW10ge1xuICAgIHJldHVybiBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUucmVnaW9ucykuZmlsdGVyKChyKSA9PiByLm93bmVyID09PSBmYWN0aW9uKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXREaXZlcnNpZmllZENvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0Q29udHJvbGxlZFJlZ2lvbnMoJ2xpYmVyYXRpb24nKS5maWx0ZXIoKHIpID0+IHIuY3JvcExldmVsID49IDEpLmxlbmd0aDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSZWdpb25EZWZlbnNlTXVsdGlwbGllcihyZWdpb246IFJlZ2lvblN0YXRlKTogbnVtYmVyIHtcbiAgICBsZXQgYm9udXMgPSBURVJSQUlOX0RFRkVOU0VfQk9OVVNbcmVnaW9uLnRlcnJhaW5dO1xuICAgIGlmIChyZWdpb24uZm9ydGlmaWVkKSBib251cyArPSAwLjI1O1xuICAgIGlmIChyZWdpb24ub3duZXIgPT09ICdsaWJlcmF0aW9uJyAmJiB0aGlzLnN0YXRlLm1vcmFsZSA+PSA3MCkge1xuICAgICAgYm9udXMgKz0gMC4xNTtcbiAgICB9XG4gICAgcmV0dXJuIDEgKyBib251cztcbiAgfVxuXG4gIHByaXZhdGUgcmVjb21wdXRlRGVyaXZlZChzdDogQ2FtcGFpZ25TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGxpYlJlZ2lvbnMgPSBPYmplY3QudmFsdWVzKHN0LnJlZ2lvbnMpLmZpbHRlcigocikgPT4gci5vd25lciA9PT0gJ2xpYmVyYXRpb24nKTtcbiAgICBsZXQgZm9vZEluY29tZSA9IDA7XG4gICAgbGV0IHRvdGFsUmVnaW1lbnRzID0gMDtcbiAgICBmb3IgKGNvbnN0IHIgb2YgbGliUmVnaW9ucykge1xuICAgICAgY29uc3QgYmxvY2thZGVQZW5hbHR5ID0gci5ibG9ja2FkZWQgJiYgci5jcm9wTGV2ZWwgPT09IDAgPyAwLjUgOiAxO1xuICAgICAgZm9vZEluY29tZSArPSBNYXRoLnJvdW5kKChyLmJhc2VGb29kICsgci5jcm9wTGV2ZWwgKiAxMikgKiBibG9ja2FkZVBlbmFsdHkpO1xuICAgICAgdG90YWxSZWdpbWVudHMgKz0gci5nYXJyaXNvbjtcbiAgICB9XG4gICAgY29uc3QgdXBrZWVwID0gTWF0aC5jZWlsKHRvdGFsUmVnaW1lbnRzICogMC43NSk7XG4gICAgc3QubmV0Rm9vZFBlclllYXIgPSBmb29kSW5jb21lIC0gdXBrZWVwO1xuXG4gICAgY29uc3QgZGl2ZXJzaWZpZWQgPSBsaWJSZWdpb25zLmZpbHRlcigocikgPT4gci5jcm9wTGV2ZWwgPj0gMSkubGVuZ3RoO1xuICAgIGNvbnN0IGNvbnRyb2xsZWRDb3VudCA9IGxpYlJlZ2lvbnMubGVuZ3RoO1xuXG4gICAgLy8gVW5sb2NrIEZpbmFsIERlY2xhcmF0aW9uICgxODA0KSB3aGVuOlxuICAgIC8vIC0gKHllYXIgPj0gMTgwMCBhbmQgY29udHJvbGxlZCA+PSA2IGFuZCBkaXZlcnNpZmllZCA+PSAzIGFuZCBtb3JhbGUgPj0gNTUpXG4gICAgLy8gLSBPUiBlYXJseSBkZWNpc2l2ZSB2aWN0b3J5OiBjb250cm9sbGVkID49IDcgYW5kIGRpdmVyc2lmaWVkID49IDMgYW5kIG1vcmFsZSA+PSA1NVxuICAgIGNvbnN0IGhhc1RlcnJpdG9yeSA9IGNvbnRyb2xsZWRDb3VudCA+PSA2O1xuICAgIGNvbnN0IGhhc0Nyb3BzID0gZGl2ZXJzaWZpZWQgPj0gMztcbiAgICBjb25zdCBoYXNNb3JhbGUgPSBzdC5tb3JhbGUgPj0gNTU7XG4gICAgY29uc3QgdGltZU9yRG9taW5hbmNlID0gc3QueWVhciA+PSAxODAwIHx8IGNvbnRyb2xsZWRDb3VudCA+PSA3O1xuXG4gICAgc3QuY2FuUHJvY2xhaW1JbmRlcGVuZGVuY2UgPVxuICAgICAgc3Quc2NyZWVuID09PSAncGxheWluZycgJiYgIXN0LmFjdGl2ZUV2ZW50ICYmIGhhc1RlcnJpdG9yeSAmJiBoYXNDcm9wcyAmJiBoYXNNb3JhbGUgJiYgdGltZU9yRG9taW5hbmNlO1xuXG4gICAgaWYgKHN0LmNhblByb2NsYWltSW5kZXBlbmRlbmNlKSB7XG4gICAgICBzdC5pbmRlcGVuZGVuY2VIaW50ID0gJ0FsbCBjb25kaXRpb25zIG1ldCEgUHJvY2xhaW0gdGhlIEluZGVwZW5kZW50IFJlcHVibGljIG9mIEhhaXRpICgxODA0KS4nO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBtaXNzaW5nOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaWYgKCFoYXNUZXJyaXRvcnkpIG1pc3NpbmcucHVzaChgJHtjb250cm9sbGVkQ291bnR9LzYgUmVnaW9uc2ApO1xuICAgICAgaWYgKCFoYXNDcm9wcykgbWlzc2luZy5wdXNoKGAke2RpdmVyc2lmaWVkfS8zIERpdmVyc2lmaWVkIENyb3BzYCk7XG4gICAgICBpZiAoIWhhc01vcmFsZSkgbWlzc2luZy5wdXNoKGBNb3JhbGUgJHtzdC5tb3JhbGV9JS81NSVgKTtcbiAgICAgIGlmICghdGltZU9yRG9taW5hbmNlKSBtaXNzaW5nLnB1c2goYFllYXIgJHtzdC55ZWFyfS8xODAwIChvciA3IFJlZ2lvbnMpYCk7XG4gICAgICBzdC5pbmRlcGVuZGVuY2VIaW50ID0gYFJlcXVpcmVzOiAke21pc3Npbmcuam9pbignIFx1MDBCNyAnKX1gO1xuICAgIH1cblxuICAgIHN0LnNjb3JlID1cbiAgICAgIGNvbnRyb2xsZWRDb3VudCAqIDE4MCArXG4gICAgICBkaXZlcnNpZmllZCAqIDE0MCArXG4gICAgICBzdC5iYXR0bGVzV29uICogOTAgK1xuICAgICAgc3Qucml2YWxyaWVzU293biAqIDc1ICtcbiAgICAgIHN0Lm1vcmFsZSAqIDUgK1xuICAgICAgKHN0LnZpY3RvcnkgPyAxNTAwIDogMCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0UmVnaW9uKHJlZ2lvbklkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCkgcmV0dXJuO1xuXG4gICAgLy8gSWYgd2UgYXJlIGluIG1hcmNoIG1vZGUgYW5kIGNsaWNrZWQgYSB2YWxpZCBuZWlnaGJvciwgZXhlY3V0ZSBtYXJjaC9hdHRhY2shXG4gICAgaWYgKHRoaXMuc3RhdGUubWFyY2hTb3VyY2VJZCAmJiByZWdpb25JZCAmJiByZWdpb25JZCAhPT0gdGhpcy5zdGF0ZS5tYXJjaFNvdXJjZUlkKSB7XG4gICAgICBjb25zdCBzcmMgPSB0aGlzLnN0YXRlLnJlZ2lvbnNbdGhpcy5zdGF0ZS5tYXJjaFNvdXJjZUlkXTtcbiAgICAgIGlmIChzcmMgJiYgc3JjLm5laWdoYm9ycy5pbmNsdWRlcyhyZWdpb25JZCkpIHtcbiAgICAgICAgdGhpcy5tYXJjaE9yQXR0YWNrKHRoaXMuc3RhdGUubWFyY2hTb3VyY2VJZCwgcmVnaW9uSWQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5tYXJjaFNvdXJjZUlkID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkUmVnaW9uSWQgPSByZWdpb25JZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TWFyY2hNb2RlKHJlZ2lvbklkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcmVnID0gdGhpcy5zdGF0ZS5yZWdpb25zW3JlZ2lvbklkXTtcbiAgICBpZiAoIXJlZyB8fCByZWcub3duZXIgIT09ICdsaWJlcmF0aW9uJyB8fCByZWcuZ2Fycmlzb24gPD0gMSB8fCB0aGlzLnN0YXRlLmFwIDwgMSkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkUmVnaW9uSWQgPSByZWdpb25JZDtcbiAgICB0aGlzLnN0YXRlLm1hcmNoU291cmNlSWQgPSByZWdpb25JZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGNhbmNlbE1hcmNoTW9kZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUubWFyY2hTb3VyY2VJZCkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUubWFyY2hTb3VyY2VJZCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBtYXJjaE9yQXR0YWNrKGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZnJvbSA9IHRoaXMuc3RhdGUucmVnaW9uc1tmcm9tSWRdO1xuICAgIGNvbnN0IHRvID0gdGhpcy5zdGF0ZS5yZWdpb25zW3RvSWRdO1xuICAgIGlmICghZnJvbSB8fCAhdG8gfHwgZnJvbS5vd25lciAhPT0gJ2xpYmVyYXRpb24nKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKCFmcm9tLm5laWdoYm9ycy5pbmNsdWRlcyh0b0lkKSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChmcm9tLmdhcnJpc29uIDw9IDEgfHwgdGhpcy5zdGF0ZS5hcCA8IDEpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuc3RhdGUuYXAgLT0gMTtcbiAgICB0aGlzLnN0YXRlLm1hcmNoU291cmNlSWQgPSBudWxsO1xuXG4gICAgLy8gRnJpZW5kbHkgcmVpbmZvcmNlbWVudCB0cmFuc2ZlclxuICAgIGlmICh0by5vd25lciA9PT0gJ2xpYmVyYXRpb24nKSB7XG4gICAgICBjb25zdCBtb3ZlZCA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3IoZnJvbS5nYXJyaXNvbiAqIDAuNikpO1xuICAgICAgZnJvbS5nYXJyaXNvbiAtPSBtb3ZlZDtcbiAgICAgIHRvLmdhcnJpc29uICs9IG1vdmVkO1xuICAgICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFJlZ2lvbklkID0gdG9JZDtcbiAgICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGAke21vdmVkfSBMaWJlcmF0aW9uIHJlZ2ltZW50cyBtYXJjaGVkIGZyb20gJHtmcm9tLm5hbWV9IHRvIHJlaW5mb3JjZSAke3RvLm5hbWV9LmA7XG4gICAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgICB0aGlzLmVtaXQoJ3Ryb29wc01hcmNoZWQnLCBmcm9tSWQsIHRvSWQsICdsaWJlcmF0aW9uJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy8gQ29tYmF0IGFnYWluc3QgRXVyb3BlYW4gZ2Fycmlzb25cbiAgICBjb25zdCBhdHRhY2tpbmdGb3JjZSA9IGZyb20uZ2Fycmlzb24gLSAxO1xuICAgIGNvbnN0IGRlZk11bHQgPSB0aGlzLmdldFJlZ2lvbkRlZmVuc2VNdWx0aXBsaWVyKHRvKTtcbiAgICBjb25zdCBhdGtNdWx0ID0gdGhpcy5zdGF0ZS5tb3JhbGUgPj0gNzAgPyAxLjE1IDogdGhpcy5zdGF0ZS5tb3JhbGUgPCAzNSA/IDAuODUgOiAxLjA7XG5cbiAgICAvLyBBdHRhY2tpbmcgaW50byBhbiBhbGxpZWQgRXVyb3BlYW4gcG93ZXIgYnJlYWtzIHRoZSBwYWN0XG4gICAgY29uc3QgZGVmZW5kZXJGYWN0aW9uID0gdG8ub3duZXIgYXMgRXhjbHVkZTxGYWN0aW9uSWQsICdsaWJlcmF0aW9uJz47XG4gICAgY29uc3QgZW1waXJlID0gdGhpcy5zdGF0ZS5lbXBpcmVzW2RlZmVuZGVyRmFjdGlvbl07XG4gICAgaWYgKGVtcGlyZS5zdGF0dXMgPT09ICdhbGxpZWQnKSB7XG4gICAgICBlbXBpcmUuc3RhdHVzID0gJ2hvc3RpbGUnO1xuICAgICAgZW1waXJlLmF0dGl0dWRlID0gTWF0aC5tYXgoMTAsIGVtcGlyZS5hdHRpdHVkZSAtIDM1KTtcbiAgICAgIGVtcGlyZS5wYWN0VHVybnNMZWZ0ID0gMDtcbiAgICB9IGVsc2Uge1xuICAgICAgZW1waXJlLmF0dGl0dWRlID0gTWF0aC5tYXgoMCwgZW1waXJlLmF0dGl0dWRlIC0gMTApO1xuICAgICAgaWYgKGVtcGlyZS5hdHRpdHVkZSA8IDM1ICYmIGVtcGlyZS5zdGF0dXMgPT09ICduZXV0cmFsJykge1xuICAgICAgICBlbXBpcmUuc3RhdHVzID0gJ2hvc3RpbGUnO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGF0a1Bvd2VyID0gYXR0YWNraW5nRm9yY2UgKiBhdGtNdWx0O1xuICAgIGNvbnN0IGRlZlBvd2VyID0gdG8uZ2Fycmlzb24gKiBkZWZNdWx0O1xuICAgIGNvbnN0IGF0dGFja2VyV29uID0gYXRrUG93ZXIgPj0gZGVmUG93ZXI7XG5cbiAgICBsZXQgYXR0YWNrZXJMb3NzZXMgPSAwO1xuICAgIGxldCBkZWZlbmRlckxvc3NlcyA9IDA7XG4gICAgbGV0IHN1bW1hcnkgPSAnJztcblxuICAgIGlmIChhdHRhY2tlcldvbikge1xuICAgICAgZGVmZW5kZXJMb3NzZXMgPSB0by5nYXJyaXNvbjtcbiAgICAgIGF0dGFja2VyTG9zc2VzID0gTWF0aC5taW4oXG4gICAgICAgIGF0dGFja2luZ0ZvcmNlIC0gMSxcbiAgICAgICAgTWF0aC5tYXgoMSwgTWF0aC5yb3VuZCgoZGVmUG93ZXIgLyBNYXRoLm1heChhdGtQb3dlciwgMSkpICogYXR0YWNraW5nRm9yY2UgKiAwLjU1KSksXG4gICAgICApO1xuICAgICAgY29uc3Qgc3Vydml2b3JzID0gTWF0aC5tYXgoMSwgYXR0YWNraW5nRm9yY2UgLSBhdHRhY2tlckxvc3Nlcyk7XG4gICAgICBmcm9tLmdhcnJpc29uID0gMTtcbiAgICAgIHRvLm93bmVyID0gJ2xpYmVyYXRpb24nO1xuICAgICAgdG8uZ2Fycmlzb24gPSBzdXJ2aXZvcnM7XG4gICAgICB0by5mb3J0aWZpZWQgPSBmYWxzZTtcbiAgICAgIHRvLmJsb2NrYWRlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS5iYXR0bGVzV29uICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyA3KTtcbiAgICAgIHRoaXMuc3RhdGUubGV2ZXJhZ2UgKz0gMTI7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkUmVnaW9uSWQgPSB0b0lkO1xuICAgICAgc3VtbWFyeSA9IGBWaWN0b3J5IGF0ICR7dG8ubmFtZX0hIExpYmVyYXRpb24gZm9yY2VzIGRyb3ZlIG91dCAke0ZBQ1RJT05fTUVUQVtkZWZlbmRlckZhY3Rpb25dLm5hbWV9ICgke3N1cnZpdm9yc30gcmVnaW1lbnRzIGhvbGQgdGhlIGdyb3VuZCwgKzclIE1vcmFsZSwgKzEyIExldmVyYWdlKS5gO1xuICAgIH0gZWxzZSB7XG4gICAgICBhdHRhY2tlckxvc3NlcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChhdHRhY2tpbmdGb3JjZSAqIDAuNSkpO1xuICAgICAgZGVmZW5kZXJMb3NzZXMgPSBNYXRoLm1heCgxLCBNYXRoLm1pbih0by5nYXJyaXNvbiAtIDEsIE1hdGguZmxvb3IoYXR0YWNraW5nRm9yY2UgKiAwLjQ1KSkpO1xuICAgICAgZnJvbS5nYXJyaXNvbiA9IE1hdGgubWF4KDEsIGZyb20uZ2Fycmlzb24gLSBhdHRhY2tlckxvc3Nlcyk7XG4gICAgICB0by5nYXJyaXNvbiA9IE1hdGgubWF4KDEsIHRvLmdhcnJpc29uIC0gZGVmZW5kZXJMb3NzZXMpO1xuICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1heCg1LCB0aGlzLnN0YXRlLm1vcmFsZSAtIDQpO1xuICAgICAgc3VtbWFyeSA9IGBBc3NhdWx0IG9uICR7dG8ubmFtZX0gcmVwdWxzZWQgYnkgJHtNYXRoLnJvdW5kKChkZWZNdWx0IC0gMSkgKiAxMDApfSUgdGVycmFpbiBkZWZlbnNlISBFbmVteSBsb3N0ICR7ZGVmZW5kZXJMb3NzZXN9LCBMaWJlcmF0aW9uIGxvc3QgJHthdHRhY2tlckxvc3Nlc30uYDtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBzdW1tYXJ5O1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCh0aGlzLnN0YXRlKTtcblxuICAgIGNvbnN0IHJlc3VsdDogQmF0dGxlUmVzdWx0ID0ge1xuICAgICAgZnJvbUlkLFxuICAgICAgdG9JZCxcbiAgICAgIGF0dGFja2VyOiAnbGliZXJhdGlvbicsXG4gICAgICBkZWZlbmRlcjogZGVmZW5kZXJGYWN0aW9uLFxuICAgICAgYXR0YWNrZXJXb24sXG4gICAgICBhdHRhY2tlckxvc3NlcyxcbiAgICAgIGRlZmVuZGVyTG9zc2VzLFxuICAgICAgYW1idXNoVHJpZ2dlcmVkOiBmYWxzZSxcbiAgICAgIHN1bW1hcnksXG4gICAgfTtcbiAgICB0aGlzLmVtaXQoJ3Ryb29wc01hcmNoZWQnLCBmcm9tSWQsIHRvSWQsICdsaWJlcmF0aW9uJyk7XG4gICAgdGhpcy5lbWl0KCdiYXR0bGVSZXNvbHZlZCcsIHJlc3VsdCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkaXZlcnNpZnlDcm9wcyhyZWdpb25JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHJlZyA9IHRoaXMuc3RhdGUucmVnaW9uc1tyZWdpb25JZF07XG4gICAgaWYgKCFyZWcgfHwgcmVnLm93bmVyICE9PSAnbGliZXJhdGlvbicgfHwgcmVnLmNyb3BMZXZlbCA+PSAyIHx8IHRoaXMuc3RhdGUuYXAgPCAxKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZm9vZENvc3QgPSAxNDtcbiAgICBpZiAodGhpcy5zdGF0ZS5mb29kIDwgZm9vZENvc3QpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuc3RhdGUuYXAgLT0gMTtcbiAgICB0aGlzLnN0YXRlLmZvb2QgLT0gZm9vZENvc3Q7XG4gICAgcmVnLmNyb3BMZXZlbCArPSAxO1xuICAgIHJlZy5ibG9ja2FkZWQgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyA0KTtcbiAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBgRm9vZC1jcm9wIGRpdmVyc2lmaWNhdGlvbiBleHBhbmRlZCBpbiAke3JlZy5uYW1lfSAoTHYgJHtyZWcuY3JvcExldmVsfSk6ICsxMiBQcm92aXNpb25zL3lyICYgYmxvY2thZGUtcmVzaXN0YW50IGhhcnZlc3RzIWA7XG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnY3JvcHNEaXZlcnNpZmllZCcsIHJlZ2lvbklkKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJhbGx5UmVnaW1lbnRzKHJlZ2lvbklkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcmVnID0gdGhpcy5zdGF0ZS5yZWdpb25zW3JlZ2lvbklkXTtcbiAgICBpZiAoIXJlZyB8fCByZWcub3duZXIgIT09ICdsaWJlcmF0aW9uJyB8fCB0aGlzLnN0YXRlLmFwIDwgMSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGZvb2RDb3N0ID0gMTY7XG4gICAgaWYgKHRoaXMuc3RhdGUuZm9vZCA8IGZvb2RDb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLmFwIC09IDE7XG4gICAgdGhpcy5zdGF0ZS5mb29kIC09IGZvb2RDb3N0O1xuICAgIGNvbnN0IGdhaW5lZCA9IHRoaXMuc3RhdGUubW9yYWxlID49IDcwID8gNCA6IDM7XG4gICAgcmVnLmdhcnJpc29uICs9IGdhaW5lZDtcbiAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBgUmFsbGllZCArJHtnYWluZWR9IExpYmVyYXRpb24gcmVnaW1lbnRzIGluICR7cmVnLm5hbWV9ICgke3JlZy5nYXJyaXNvbn0gdG90YWwpLmA7XG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZm9ydGlmeVJlZ2lvbihyZWdpb25JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHJlZyA9IHRoaXMuc3RhdGUucmVnaW9uc1tyZWdpb25JZF07XG4gICAgaWYgKCFyZWcgfHwgcmVnLm93bmVyICE9PSAnbGliZXJhdGlvbicgfHwgcmVnLmZvcnRpZmllZCB8fCB0aGlzLnN0YXRlLmFwIDwgMSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGZvb2RDb3N0ID0gMTA7XG4gICAgaWYgKHRoaXMuc3RhdGUuZm9vZCA8IGZvb2RDb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLmFwIC09IDE7XG4gICAgdGhpcy5zdGF0ZS5mb29kIC09IGZvb2RDb3N0O1xuICAgIHJlZy5mb3J0aWZpZWQgPSB0cnVlO1xuICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGBFYXJ0aHdvcmtzIGFuZCByaWRnZSByZWRvdWJ0cyBidWlsdCBpbiAke3JlZy5uYW1lfSAoKzI1JSBEZWZlbnNlKS5gO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ3JlZ2lvbkZvcnRpZmllZCcsIHJlZ2lvbklkKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGNvbmR1Y3REaXBsb21hY3koXG4gICAgZW1waXJlSWQ6IEV4Y2x1ZGU8RmFjdGlvbklkLCAnbGliZXJhdGlvbic+LFxuICAgIGFjdGlvbjogJ3BhY3QnIHwgJ3JpdmFscnknIHwgJ2RlZnknLFxuICApOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50IHx8IHRoaXMuc3RhdGUuYXAgPCAxKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZW1waXJlID0gdGhpcy5zdGF0ZS5lbXBpcmVzW2VtcGlyZUlkXTtcblxuICAgIGlmIChhY3Rpb24gPT09ICdwYWN0Jykge1xuICAgICAgY29uc3QgY29zdCA9IDIwO1xuICAgICAgaWYgKHRoaXMuc3RhdGUubGV2ZXJhZ2UgPCBjb3N0IHx8IGVtcGlyZS5zdGF0dXMgPT09ICdhbGxpZWQnKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLmFwIC09IDE7XG4gICAgICB0aGlzLnN0YXRlLmxldmVyYWdlIC09IGNvc3Q7XG4gICAgICBlbXBpcmUuYXR0aXR1ZGUgPSBNYXRoLm1pbig5NSwgZW1waXJlLmF0dGl0dWRlICsgMzIpO1xuICAgICAgZW1waXJlLnN0YXR1cyA9ICdhbGxpZWQnO1xuICAgICAgZW1waXJlLnBhY3RUdXJuc0xlZnQgPSAzO1xuICAgICAgdGhpcy5zdGF0ZS5wYWN0c1NpZ25lZCArPSAxO1xuXG4gICAgICAvLyBTaWduaW5nIGEgcGFjdCB3aXRoIG9uZSByaXZhbCBpcnJpdGF0ZXMgYW5vdGhlciBFdXJvcGVhbiBwb3dlclxuICAgICAgY29uc3Qgcml2YWxJZDogRXhjbHVkZTxGYWN0aW9uSWQsICdsaWJlcmF0aW9uJz4gPVxuICAgICAgICBlbXBpcmVJZCA9PT0gJ2ZyYW5jZScgPyAnYnJpdGFpbicgOiBlbXBpcmVJZCA9PT0gJ2JyaXRhaW4nID8gJ2ZyYW5jZScgOiAnZnJhbmNlJztcbiAgICAgIGNvbnN0IHJpdmFsID0gdGhpcy5zdGF0ZS5lbXBpcmVzW3JpdmFsSWRdO1xuICAgICAgcml2YWwuYXR0aXR1ZGUgPSBNYXRoLm1heCg1LCByaXZhbC5hdHRpdHVkZSAtIDEyKTtcbiAgICAgIGlmIChyaXZhbC5hdHRpdHVkZSA8IDM1ICYmIHJpdmFsLnN0YXR1cyAhPT0gJ2JldHJheWVkJykgcml2YWwuc3RhdHVzID0gJ2hvc3RpbGUnO1xuXG4gICAgICB0aGlzLnN0YXRlLmZvb2QgKz0gMTA7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBgVGFjdGljYWwgUGFjdCBzZWFsZWQgd2l0aCAke2VtcGlyZS5uYW1lfSAoMy15ZWFyIHRydWNlICYgKzEwIEZvb2QpLCB1bnNldHRsaW5nICR7cml2YWwubmFtZX0uYDtcbiAgICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCh0aGlzLnN0YXRlKTtcbiAgICAgIHRoaXMuZW1pdCgnZGlwbG9tYWN5Q2hhbmdlZCcsIGVtcGlyZUlkLCBhY3Rpb24pO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmIChhY3Rpb24gPT09ICdyaXZhbHJ5Jykge1xuICAgICAgY29uc3QgY29zdCA9IDE4O1xuICAgICAgaWYgKHRoaXMuc3RhdGUubGV2ZXJhZ2UgPCBjb3N0IHx8IGVtcGlyZS5yaXZhbHJ5Q29vbGRvd24gPiAwKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLmFwIC09IDE7XG4gICAgICB0aGlzLnN0YXRlLmxldmVyYWdlIC09IGNvc3Q7XG4gICAgICBlbXBpcmUucml2YWxyeUNvb2xkb3duID0gMjtcbiAgICAgIHRoaXMuc3RhdGUucml2YWxyaWVzU293biArPSAxO1xuXG4gICAgICAvLyBXZWFrZW4gZW5lbXkgZ2Fycmlzb25zIG9mIHRoaXMgZW1waXJlIGFuZCBvbmUgb3RoZXIgRXVyb3BlYW4gZW1waXJlIGFzIHRoZXkgY2xhc2ghXG4gICAgICBjb25zdCBvdGhlcklkcyA9IChbJ2ZyYW5jZScsICdzcGFpbicsICdicml0YWluJ10gYXMgY29uc3QpLmZpbHRlcigoaWQpID0+IGlkICE9PSBlbXBpcmVJZCk7XG4gICAgICBjb25zdCBzZWNvbmRJZCA9IG90aGVySWRzW3RoaXMuc3RhdGUudHVybiAlIG90aGVySWRzLmxlbmd0aF07XG4gICAgICBsZXQgcmVkdWNlZCA9IDA7XG4gICAgICBmb3IgKGNvbnN0IHIgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLnN0YXRlLnJlZ2lvbnMpKSB7XG4gICAgICAgIGlmICgoci5vd25lciA9PT0gZW1waXJlSWQgfHwgci5vd25lciA9PT0gc2Vjb25kSWQpICYmIHIuZ2Fycmlzb24gPiAyKSB7XG4gICAgICAgICAgci5nYXJyaXNvbiAtPSAyO1xuICAgICAgICAgIHJlZHVjZWQgKz0gMjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5zdGF0ZS5lbXBpcmVzW3NlY29uZElkXS5hdHRpdHVkZSA9IE1hdGgubWF4KDEwLCB0aGlzLnN0YXRlLmVtcGlyZXNbc2Vjb25kSWRdLmF0dGl0dWRlIC0gOCk7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBgRW52b3lzIHBsYXkgJHtlbXBpcmUubmFtZX0gYWdhaW5zdCAke3RoaXMuc3RhdGUuZW1waXJlc1tzZWNvbmRJZF0ubmFtZX0hIFJpdmFsIGZsZWV0cyBjbGFzaCwgZHJhaW5pbmcgJHtyZWR1Y2VkfSBjb2xvbmlhbCByZWdpbWVudHMgZnJvbSB0aGUgaXNsYW5kLmA7XG4gICAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgICB0aGlzLmVtaXQoJ2RpcGxvbWFjeUNoYW5nZWQnLCBlbXBpcmVJZCwgYWN0aW9uKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoYWN0aW9uID09PSAnZGVmeScpIHtcbiAgICAgIHRoaXMuc3RhdGUuYXAgLT0gMTtcbiAgICAgIHRoaXMuc3RhdGUubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLm1vcmFsZSArIDEwKTtcbiAgICAgIHRoaXMuc3RhdGUubGV2ZXJhZ2UgKz0gMTY7XG4gICAgICBlbXBpcmUuYXR0aXR1ZGUgPSBNYXRoLm1heCgwLCBlbXBpcmUuYXR0aXR1ZGUgLSAxNSk7XG4gICAgICBpZiAoZW1waXJlLnN0YXR1cyAhPT0gJ2JldHJheWVkJykgZW1waXJlLnN0YXR1cyA9ICdob3N0aWxlJztcbiAgICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGBQdWJsaWNseSBkZWZpZWQgJHtlbXBpcmUubmFtZX0ncyBjb2xvbmlhbCBkZW1hbmRzISArMTAlIE1vcmFsZSwgKzE2IExldmVyYWdlLmA7XG4gICAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgICB0aGlzLmVtaXQoJ2RpcGxvbWFjeUNoYW5nZWQnLCBlbXBpcmVJZCwgYWN0aW9uKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBldiA9IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQ7XG4gICAgaWYgKCFldikgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNob2ljZSA9IGV2LmNob2ljZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gY2hvaWNlSWQpO1xuICAgIGlmICghY2hvaWNlKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBub3RlID0gY2hvaWNlLmFwcGx5KHtcbiAgICAgIGFkZEZvb2Q6IChkKSA9PiB7XG4gICAgICAgIHRoaXMuc3RhdGUuZm9vZCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuZm9vZCArIGQpO1xuICAgICAgfSxcbiAgICAgIGFkZE1vcmFsZTogKGQpID0+IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgZCkpO1xuICAgICAgfSxcbiAgICAgIGFkZExldmVyYWdlOiAoZCkgPT4ge1xuICAgICAgICB0aGlzLnN0YXRlLmxldmVyYWdlID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5sZXZlcmFnZSArIGQpO1xuICAgICAgfSxcbiAgICAgIHNoaWZ0RW1waXJlOiAoaWQsIGRlbHRhLCBmb3JjZVN0YXR1cykgPT4ge1xuICAgICAgICBjb25zdCBlbXAgPSB0aGlzLnN0YXRlLmVtcGlyZXNbaWRdO1xuICAgICAgICBlbXAuYXR0aXR1ZGUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIGVtcC5hdHRpdHVkZSArIGRlbHRhKSk7XG4gICAgICAgIGlmIChmb3JjZVN0YXR1cykge1xuICAgICAgICAgIGVtcC5zdGF0dXMgPSBmb3JjZVN0YXR1cztcbiAgICAgICAgICBpZiAoZm9yY2VTdGF0dXMgPT09ICdhbGxpZWQnKSBlbXAucGFjdFR1cm5zTGVmdCA9IDI7XG4gICAgICAgICAgaWYgKGZvcmNlU3RhdHVzID09PSAnaG9zdGlsZScgfHwgZm9yY2VTdGF0dXMgPT09ICdiZXRyYXllZCcpIGVtcC5wYWN0VHVybnNMZWZ0ID0gMDtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHNwYXduRXhwZWRpdGlvbjogKGVtcGlyZSwgcmVnaW1lbnRzKSA9PiB7XG4gICAgICAgIGNvbnN0IHBvcnRzID0gT2JqZWN0LnZhbHVlcyh0aGlzLnN0YXRlLnJlZ2lvbnMpLmZpbHRlcihcbiAgICAgICAgICAocikgPT4gci5vd25lciA9PT0gZW1waXJlIHx8IHIudGVycmFpbiA9PT0gJ3BvcnQnLFxuICAgICAgICApO1xuICAgICAgICBjb25zdCB0YXJnZXQgPVxuICAgICAgICAgIHBvcnRzLmZpbmQoKHApID0+IHAub3duZXIgPT09IGVtcGlyZSkgPz9cbiAgICAgICAgICBwb3J0cy5maW5kKChwKSA9PiBwLm93bmVyICE9PSAnbGliZXJhdGlvbicpID8/XG4gICAgICAgICAgcG9ydHNbMF07XG4gICAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgICBpZiAodGFyZ2V0Lm93bmVyID09PSBlbXBpcmUpIHtcbiAgICAgICAgICAgIHRhcmdldC5nYXJyaXNvbiArPSByZWdpbWVudHM7XG4gICAgICAgICAgfSBlbHNlIGlmICh0YXJnZXQub3duZXIgIT09ICdsaWJlcmF0aW9uJykge1xuICAgICAgICAgICAgdGFyZ2V0Lm93bmVyID0gZW1waXJlO1xuICAgICAgICAgICAgdGFyZ2V0LmdhcnJpc29uID0gTWF0aC5tYXgodGFyZ2V0LmdhcnJpc29uLCByZWdpbWVudHMgKyAyKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gQ29hc3RhbCBsYW5kaW5nIHJhaWRcbiAgICAgICAgICAgIHRhcmdldC5ibG9ja2FkZWQgPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gdGFyZ2V0Lm5hbWU7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuICd0aGUgY29hc3QnO1xuICAgICAgfSxcbiAgICAgIHJlaW5mb3JjZUxpYmVyYXRpb246IChyZWdpbWVudHMpID0+IHtcbiAgICAgICAgY29uc3Qgc3Ryb25naG9sZCA9XG4gICAgICAgICAgdGhpcy5zdGF0ZS5yZWdpb25zWydtYXNzaWZfZHVfbm9yZCddPy5vd25lciA9PT0gJ2xpYmVyYXRpb24nXG4gICAgICAgICAgICA/IHRoaXMuc3RhdGUucmVnaW9uc1snbWFzc2lmX2R1X25vcmQnXVxuICAgICAgICAgICAgOiB0aGlzLmdldENvbnRyb2xsZWRSZWdpb25zKCdsaWJlcmF0aW9uJylbMF07XG4gICAgICAgIGlmIChzdHJvbmdob2xkKSBzdHJvbmdob2xkLmdhcnJpc29uICs9IHJlZ2ltZW50cztcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBub3RlO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcHJvY2xhaW1JbmRlcGVuZGVuY2UoKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLmNhblByb2NsYWltSW5kZXBlbmRlbmNlKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5zdGF0ZS55ZWFyID0gTWF0aC5tYXgodGhpcy5zdGF0ZS55ZWFyLCAxODA0KTtcbiAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9XG4gICAgICAnT24gSmFudWFyeSAxLCAxODA0LCBVbml2ZXJzYWwgQWJvbGl0aW9uIGFuZCB0aGUgSW5kZXBlbmRlbnQgQ29uc3RpdHV0aW9uIG9mIEhhaXRpIGFyZSByYXRpZmllZCEgRXVyb3BlYW4gZXhwZWRpdGlvbmFyeSBhbWJpdGlvbnMgYXJlIHBlcm1hbmVudGx5IGJyb2tlbi4nO1xuICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IHRoaXMuc3RhdGUuZW5kUmVhc29uO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ2luZGVwZW5kZW5jZVByb2NsYWltZWQnKTtcbiAgICB0aGlzLmVtaXQoJ2dhbWVPdmVyJywgdHJ1ZSwgdGhpcy5zdGF0ZS5lbmRSZWFzb24pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZW5kVHVybigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLm1hcmNoU291cmNlSWQgPSBudWxsO1xuICAgIGNvbnN0IG5vdGVzOiBzdHJpbmdbXSA9IFtdO1xuXG4gICAgLy8gMS4gSGFydmVzdCAmIFByb3Zpc2lvbnMgdXBrZWVwXG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuc3RhdGUuZm9vZCArPSB0aGlzLnN0YXRlLm5ldEZvb2RQZXJZZWFyO1xuICAgIGlmICh0aGlzLnN0YXRlLmZvb2QgPCAwKSB7XG4gICAgICB0aGlzLnN0YXRlLmZvb2QgPSAwO1xuICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLm1vcmFsZSAtIDEwKTtcbiAgICAgIC8vIEZhbWluZSBhdHRyaXRpb24gb24gbGFyZ2VzdCBMaWJlcmF0aW9uIGdhcnJpc29uXG4gICAgICBjb25zdCBsaWJSZWdpb25zID0gdGhpcy5nZXRDb250cm9sbGVkUmVnaW9ucygnbGliZXJhdGlvbicpLnNvcnQoKGEsIGIpID0+IGIuZ2Fycmlzb24gLSBhLmdhcnJpc29uKTtcbiAgICAgIGlmIChsaWJSZWdpb25zWzBdICYmIGxpYlJlZ2lvbnNbMF0uZ2Fycmlzb24gPiAxKSB7XG4gICAgICAgIGxpYlJlZ2lvbnNbMF0uZ2Fycmlzb24gLT0gMTtcbiAgICAgIH1cbiAgICAgIG5vdGVzLnB1c2goJ1Byb3Zpc2lvbiBzaG9ydGFnZSEgRGl2ZXJzaWZ5IGZvb2QgY3JvcHMgdG8gcHJldmVudCBmYW1pbmUgKC0xMCUgTW9yYWxlKS4nKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUubmV0Rm9vZFBlclllYXIgPj0gMTIpIHtcbiAgICAgIHRoaXMuc3RhdGUubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLm1vcmFsZSArIDIpO1xuICAgIH1cblxuICAgIC8vIExldmVyYWdlIGZyb20gcG9ydHNcbiAgICBjb25zdCBsaWJQb3J0cyA9IHRoaXMuZ2V0Q29udHJvbGxlZFJlZ2lvbnMoJ2xpYmVyYXRpb24nKS5maWx0ZXIoKHIpID0+IHIudGVycmFpbiA9PT0gJ3BvcnQnKS5sZW5ndGg7XG4gICAgdGhpcy5zdGF0ZS5sZXZlcmFnZSArPSA4ICsgbGliUG9ydHMgKiA0O1xuXG4gICAgLy8gMi4gVGljayBFdXJvcGVhbiBkaXBsb21hY3kgJiB1bnByZWRpY3RhYmxlIGJldHJheWFsc1xuICAgIGZvciAoY29uc3QgZW1wIG9mIE9iamVjdC52YWx1ZXModGhpcy5zdGF0ZS5lbXBpcmVzKSkge1xuICAgICAgaWYgKGVtcC5yaXZhbHJ5Q29vbGRvd24gPiAwKSBlbXAucml2YWxyeUNvb2xkb3duIC09IDE7XG4gICAgICBpZiAoZW1wLnN0YXR1cyA9PT0gJ2FsbGllZCcpIHtcbiAgICAgICAgZW1wLnBhY3RUdXJuc0xlZnQgLT0gMTtcbiAgICAgICAgaWYgKGVtcC5wYWN0VHVybnNMZWZ0IDw9IDApIHtcbiAgICAgICAgICAvLyBTdWRkZW4gYmV0cmF5YWwgcmlzayBhZnRlciAxNzk2XG4gICAgICAgICAgaWYgKHRoaXMuc3RhdGUueWVhciA+PSAxNzk2ICYmICh0aGlzLnN0YXRlLnR1cm4gKyBlbXAuYXR0aXR1ZGUpICUgMiA9PT0gMCkge1xuICAgICAgICAgICAgZW1wLnN0YXR1cyA9ICdiZXRyYXllZCc7XG4gICAgICAgICAgICBlbXAuYXR0aXR1ZGUgPSAxODtcbiAgICAgICAgICAgIG5vdGVzLnB1c2goYCR7ZW1wLm5hbWV9IGJldHJheWVkIHlvdXIgcGFjdCBhbmQgbW9iaWxpemVkIGNvbG9uaWFsIHJlZ2ltZW50cyFgKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZW1wLnN0YXR1cyA9ICduZXV0cmFsJztcbiAgICAgICAgICAgIGVtcC5hdHRpdHVkZSA9IDQ4O1xuICAgICAgICAgICAgbm90ZXMucHVzaChgVHJ1Y2Ugd2l0aCAke2VtcC5uYW1lfSBleHBpcmVkLmApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIEhvc3RpbGUgRXVyb3BlYW4gQUkgbW92ZXMgKHJlc3BlY3RpbmcgbW91bnRhaW4gYW1idXNoZXMhKVxuICAgIGNvbnN0IGhvc3RpbGVFbXBpcmVzID0gT2JqZWN0LnZhbHVlcyh0aGlzLnN0YXRlLmVtcGlyZXMpLmZpbHRlcihcbiAgICAgIChlKSA9PiBlLnN0YXR1cyA9PT0gJ2hvc3RpbGUnIHx8IGUuc3RhdHVzID09PSAnYmV0cmF5ZWQnLFxuICAgICk7XG4gICAgZm9yIChjb25zdCBlbXAgb2YgaG9zdGlsZUVtcGlyZXMpIHtcbiAgICAgIGNvbnN0IG93bmVkID0gdGhpcy5nZXRDb250cm9sbGVkUmVnaW9ucyhlbXAuaWQpO1xuICAgICAgaWYgKG93bmVkLmxlbmd0aCA9PT0gMCkgY29udGludWU7XG5cbiAgICAgIC8vIFJlaW5mb3JjZSBvbmUgY29hc3RhbCBwb3J0IHNsaWdodGx5XG4gICAgICBjb25zdCBwb3J0ID0gb3duZWQuZmluZCgocikgPT4gci50ZXJyYWluID09PSAncG9ydCcpID8/IG93bmVkWzBdO1xuICAgICAgcG9ydC5nYXJyaXNvbiA9IE1hdGgubWluKDExLCBwb3J0LmdhcnJpc29uICsgMSk7XG5cbiAgICAgIC8vIEZpbmQgYmVzdCBhdHRhY2sgdGFyZ2V0IGFkamFjZW50IHRvIGFuIG93bmVkIHJlZ2lvbiB3aXRoID49IDUgcmVnaW1lbnRzXG4gICAgICBjb25zdCBhdHRhY2tlclJlZyA9IG93bmVkLmZpbmQoKHIpID0+IHIuZ2Fycmlzb24gPj0gNSAmJiByLm5laWdoYm9ycy5zb21lKChuKSA9PiB0aGlzLnN0YXRlLnJlZ2lvbnNbbl0ub3duZXIgPT09ICdsaWJlcmF0aW9uJykpO1xuICAgICAgaWYgKGF0dGFja2VyUmVnKSB7XG4gICAgICAgIGNvbnN0IHRhcmdldElkID0gYXR0YWNrZXJSZWcubmVpZ2hib3JzLmZpbmQoKG4pID0+IHRoaXMuc3RhdGUucmVnaW9uc1tuXS5vd25lciA9PT0gJ2xpYmVyYXRpb24nKTtcbiAgICAgICAgaWYgKHRhcmdldElkKSB7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5zdGF0ZS5yZWdpb25zW3RhcmdldElkXTtcbiAgICAgICAgICBjb25zdCBiYXR0bGVOb3RlID0gdGhpcy5yZXNvbHZlRW5lbXlBdHRhY2soYXR0YWNrZXJSZWcsIHRhcmdldCwgZW1wKTtcbiAgICAgICAgICBub3Rlcy5wdXNoKGJhdHRsZU5vdGUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gQWR2YW5jZSB5ZWFyXG4gICAgdGhpcy5zdGF0ZS50dXJuICs9IDE7XG4gICAgdGhpcy5zdGF0ZS55ZWFyICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5hcCA9IHRoaXMuc3RhdGUubWF4QXA7XG5cbiAgICAvLyA1LiBDaGVjayBzY2hlZHVsZWQgaGlzdG9yaWNhbCBkaXBsb21hdGljIGV2ZW50c1xuICAgIGNvbnN0IG5leHRFdmVudCA9IENBTVBBSUdOX0VWRU5UUy5maW5kKFxuICAgICAgKGV2KSA9PiBldi55ZWFyIDw9IHRoaXMuc3RhdGUueWVhciAmJiAhdGhpcy50cmlnZ2VyZWRFdmVudElkcy5oYXMoZXYuaWQpLFxuICAgICk7XG4gICAgaWYgKG5leHRFdmVudCkge1xuICAgICAgdGhpcy50cmlnZ2VyZWRFdmVudElkcy5hZGQobmV4dEV2ZW50LmlkKTtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQgPSBuZXh0RXZlbnQ7XG4gICAgICB0aGlzLmVtaXQoJ2V2ZW50VHJpZ2dlcmVkJywgbmV4dEV2ZW50KTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPVxuICAgICAgbm90ZXMubGVuZ3RoID4gMFxuICAgICAgICA/IG5vdGVzLmpvaW4oJyAnKVxuICAgICAgICA6IGBIYXJ2ZXN0cyBnYXRoZXJlZCAoJHt0aGlzLnN0YXRlLm5ldEZvb2RQZXJZZWFyID49IDAgPyAnKycgOiAnJ30ke3RoaXMuc3RhdGUubmV0Rm9vZFBlclllYXJ9IEZvb2QpLiAzIEFQIHJlYWR5LmA7XG5cbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlRW5lbXlBdHRhY2soXG4gICAgZnJvbTogUmVnaW9uU3RhdGUsXG4gICAgdG86IFJlZ2lvblN0YXRlLFxuICAgIGVtcDogRW1waXJlU3RhdGUsXG4gICk6IHN0cmluZyB7XG4gICAgY29uc3QgYXRrRm9yY2UgPSBmcm9tLmdhcnJpc29uIC0gMjtcbiAgICBjb25zdCBkZWZNdWx0ID0gdGhpcy5nZXRSZWdpb25EZWZlbnNlTXVsdGlwbGllcih0byk7XG4gICAgY29uc3QgaXNNb3VudGFpbiA9IHRvLnRlcnJhaW4gPT09ICdtb3VudGFpbic7XG4gICAgY29uc3QgYXRrUG93ZXIgPSBhdGtGb3JjZSAqIChpc01vdW50YWluID8gMC44IDogMS4wKTsgLy8gTW91bnRhaW4gYW1idXNoIHBlbmFsdHkgb24gaW52YWRlcnNcbiAgICBjb25zdCBkZWZQb3dlciA9IHRvLmdhcnJpc29uICogZGVmTXVsdDtcblxuICAgIGNvbnN0IGF0dGFja2VyV29uID0gYXRrUG93ZXIgPiBkZWZQb3dlcjtcbiAgICBsZXQgc3VtbWFyeSA9ICcnO1xuXG4gICAgaWYgKGF0dGFja2VyV29uKSB7XG4gICAgICBjb25zdCBzdXJ2aXZvcnMgPSBNYXRoLm1heCgyLCBhdGtGb3JjZSAtIE1hdGguY2VpbCh0by5nYXJyaXNvbiAqIDAuNykpO1xuICAgICAgZnJvbS5nYXJyaXNvbiA9IDI7XG4gICAgICB0by5vd25lciA9IGVtcC5pZDtcbiAgICAgIHRvLmdhcnJpc29uID0gc3Vydml2b3JzO1xuICAgICAgdG8uZm9ydGlmaWVkID0gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUubW9yYWxlIC0gOSk7XG4gICAgICBzdW1tYXJ5ID0gYCR7ZW1wLm5hbWV9IHNlaXplZCAke3RvLm5hbWV9ISAoLTklIE1vcmFsZSlgO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBlbmVteUxvc3NlcyA9IE1hdGgubWF4KDIsIE1hdGguY2VpbChhdGtGb3JjZSAqIChpc01vdW50YWluID8gMC43NSA6IDAuNTUpKSk7XG4gICAgICBjb25zdCBsaWJMb3NzZXMgPSBpc01vdW50YWluID8gTWF0aC5taW4oMSwgdG8uZ2Fycmlzb24gLSAxKSA6IE1hdGgubWluKDIsIE1hdGgubWF4KDAsIHRvLmdhcnJpc29uIC0gMSkpO1xuICAgICAgZnJvbS5nYXJyaXNvbiA9IE1hdGgubWF4KDIsIGZyb20uZ2Fycmlzb24gLSBlbmVteUxvc3Nlcyk7XG4gICAgICB0by5nYXJyaXNvbiA9IE1hdGgubWF4KDEsIHRvLmdhcnJpc29uIC0gbGliTG9zc2VzKTtcbiAgICAgIHRoaXMuc3RhdGUuYmF0dGxlc1dvbiArPSAxO1xuICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgMyk7XG4gICAgICBzdW1tYXJ5ID0gaXNNb3VudGFpblxuICAgICAgICA/IGBNb3VudGFpbiBBbWJ1c2ggYXQgJHt0by5uYW1lfSEgJHtlbXAubmFtZX0gbG9zdCAke2VuZW15TG9zc2VzfSByZWdpbWVudHMgaW4gdGhlIGVtZXJhbGQgcGFzc2VzLmBcbiAgICAgICAgOiBgJHt0by5uYW1lfSBoZWxkIGFnYWluc3QgJHtlbXAubmFtZX0gKGVuZW15IGxvc3QgJHtlbmVteUxvc3Nlc30pLmA7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCd0cm9vcHNNYXJjaGVkJywgZnJvbS5pZCwgdG8uaWQsIGVtcC5pZCk7XG4gICAgdGhpcy5lbWl0KCdiYXR0bGVSZXNvbHZlZCcsIHtcbiAgICAgIGZyb21JZDogZnJvbS5pZCxcbiAgICAgIHRvSWQ6IHRvLmlkLFxuICAgICAgYXR0YWNrZXI6IGVtcC5pZCxcbiAgICAgIGRlZmVuZGVyOiAnbGliZXJhdGlvbicsXG4gICAgICBhdHRhY2tlcldvbixcbiAgICAgIGF0dGFja2VyTG9zc2VzOiBhdHRhY2tlcldvbiA/IDEgOiAyLFxuICAgICAgZGVmZW5kZXJMb3NzZXM6IGF0dGFja2VyV29uID8gMyA6IDEsXG4gICAgICBhbWJ1c2hUcmlnZ2VyZWQ6IGlzTW91bnRhaW4gJiYgIWF0dGFja2VyV29uLFxuICAgICAgc3VtbWFyeSxcbiAgICB9KTtcbiAgICByZXR1cm4gc3VtbWFyeTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tFbmRDb25kaXRpb25zKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgbGliQ291bnQgPSB0aGlzLmdldENvbnRyb2xsZWRSZWdpb25zKCdsaWJlcmF0aW9uJykubGVuZ3RoO1xuICAgIGlmIChsaWJDb3VudCA9PT0gMCkge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9XG4gICAgICAgICdBbGwgcmV2b2x1dGlvbmFyeSBzdHJvbmdob2xkcyBmZWxsIHRvIGNvbG9uaWFsIGV4cGVkaXRpb25hcnkgZm9yY2VzLiBSZWdyb3VwIGluIHRoZSBtb3VudGFpbnMgYW5kIHRyeSBhZ2FpbiEnO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lT3ZlcicsIGZhbHNlLCB0aGlzLnN0YXRlLmVuZFJlYXNvbik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLm1vcmFsZSA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ1Jldm9sdXRpb25hcnkgbW9yYWxlIGNvbGxhcHNlZCB1bmRlciBmYW1pbmUgYW5kIGJsb2NrYWRlLiBEaXZlcnNpZnkgZm9vZCBjcm9wcyBlYXJseSB0byBzdXN0YWluIHRoZSBzdHJ1Z2dsZSEnO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lT3ZlcicsIGZhbHNlLCB0aGlzLnN0YXRlLmVuZFJlYXNvbik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLnllYXIgPiAxODA2KSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ1RoZSBoaXN0b3JpY2FsIHdpbmRvdyBmb3IgdGhlIDE4MDQgRGVjbGFyYXRpb24gY2xvc2VkIGJlZm9yZSBpbmRlcGVuZGVuY2Ugd2FzIHNlY3VyZWQuJztcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZU92ZXInLCBmYWxzZSwgdGhpcy5zdGF0ZS5lbmRSZWFzb24pO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IEZBQ1RJT05fTUVUQSwgVEVSUkFJTl9ERUZFTlNFX0JPTlVTLCBURVJSQUlOX0xBQkVMUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IFN0cmF0ZWd5QXVkaW8gfSBmcm9tICcuLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IENhbXBhaWduU2ltdWxhdGlvbiB9IGZyb20gJy4uL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBDYW1wYWlnblN0YXRlLCBEaXBsb21hdGljRXZlbnQsIEVtcGlyZVN0YXRlLCBGYWN0aW9uSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IENhbXBhaWduU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogU3RyYXRlZ3lBdWRpbztcbiAgcHJpdmF0ZSBkaXBsb21hY3lPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgbWFwUmVhZHkgPSBmYWxzZTtcblxuICAvLyBET00gcmVmZXJlbmNlc1xuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIG1pZExheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21pZC1sYXllcicpITtcbiAgcHJpdmF0ZSBib3R0b21IdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWh1ZCcpITtcbiAgcHJpdmF0ZSB0aXRsZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1vZGFsJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBodWRZZWFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC15ZWFyJykhO1xuICBwcml2YXRlIHZhbEZvb2QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWZvb2QnKSE7XG4gIHByaXZhdGUgZGVsdGFGb29kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbHRhLWZvb2QnKSE7XG4gIHByaXZhdGUgdmFsTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1tb3JhbGUnKSE7XG4gIHByaXZhdGUgdmFsTGV2ZXJhZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWxldmVyYWdlJykhO1xuICBwcml2YXRlIHZhbE9iamVjdGl2ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtb2JqZWN0aXZlJykhO1xuXG4gIHByaXZhdGUgbWFyY2hCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFyY2gtYmFubmVyJykhO1xuICBwcml2YXRlIG1hcmNoQmFubmVyVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXJjaC1iYW5uZXItdGV4dCcpITtcbiAgcHJpdmF0ZSBidG5DYW5jZWxNYXJjaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2FuY2VsLW1hcmNoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSByZWdpb25QYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZWdpb24tcGFuZWwnKSE7XG4gIHByaXZhdGUgcmVnTmFtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZWctbmFtZScpITtcbiAgcHJpdmF0ZSByZWdTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVnLXN1YicpITtcbiAgcHJpdmF0ZSByZWdHYXJyaXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZWctZ2Fycmlzb24nKSE7XG4gIHByaXZhdGUgcmVnRGVmZW5zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZWctZGVmZW5zZScpITtcbiAgcHJpdmF0ZSByZWdGb29kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlZy1mb29kJykhO1xuICBwcml2YXRlIHJlZ0Nyb3BzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlZy1jcm9wcycpITtcbiAgcHJpdmF0ZSByZWdOb3RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlZy1ub3RlJykhO1xuICBwcml2YXRlIHJlZ0FjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVnLWFjdGlvbnMnKSE7XG5cbiAgcHJpdmF0ZSBkaXBsb21hY3lQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXBsb21hY3ktcGFuZWwnKSE7XG4gIHByaXZhdGUgZGlwbG9tYWN5TGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXBsb21hY3ktbGlzdCcpITtcbiAgcHJpdmF0ZSBidG5Ub2dnbGVEaXBsb21hY3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1kaXBsb21hY3knKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DbG9zZURpcGxvbWFjeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZGlwbG9tYWN5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ2xvc2VSZWdpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLXJlZ2lvbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuT3Blbkd1aWRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1vcGVuLWd1aWRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ2xvc2VHdWlkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZ3VpZGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBndWlkZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2d1aWRlLW1vZGFsJykhO1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGNocm9uaWNsZUJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaHJvbmljbGUtYm94JykhO1xuICBwcml2YXRlIGNocm9uaWNsZVRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hyb25pY2xlLXRleHQnKSE7XG4gIHByaXZhdGUgYnRuRW5kVHVybiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW5kLXR1cm4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5EZWNsYXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kZWNsYXJlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBldmVudE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LW1vZGFsJykhO1xuICBwcml2YXRlIGV2ZW50WWVhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC15ZWFyJykhO1xuICBwcml2YXRlIGV2ZW50VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZXZlbnREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWRlc2MnKSE7XG4gIHByaXZhdGUgZXZlbnRDaG9pY2VzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWNob2ljZXMnKSE7XG5cbiAgcHJpdmF0ZSBlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZW5kS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1raWNrZXInKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlc2MnKSE7XG4gIHByaXZhdGUgZW5kU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRzJykhO1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihzaW06IENhbXBhaWduU2ltdWxhdGlvbiwgYXVkaW86IFN0cmF0ZWd5QXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNldE1hcFJlYWR5KCk6IHZvaWQge1xuICAgIHRoaXMubWFwUmVhZHkgPSB0cnVlO1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gJ0JlZ2luIFJldm9sdXRpb24nO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMubWFwUmVhZHkpIHJldHVybjtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2VhbCgpO1xuICAgICAgdGhpcy5kaXBsb21hY3lPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNlYWwoKTtcbiAgICAgIHRoaXMuZGlwbG9tYWN5T3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdDYW1wYWlnbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5FbmRUdXJuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uZW5kVHVybigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5EZWNsYXJlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICBpZiAodGhpcy5zaW0ucHJvY2xhaW1JbmRlcGVuZGVuY2UoKSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlGYW5mYXJlKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blRvZ2dsZURpcGxvbWFjeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuZGlwbG9tYWN5T3BlbiA9ICF0aGlzLmRpcGxvbWFjeU9wZW47XG4gICAgICBpZiAodGhpcy5kaXBsb21hY3lPcGVuICYmIHdpbmRvdy5pbm5lcldpZHRoIDw9IDkyMCkge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RSZWdpb24obnVsbCk7XG4gICAgICB9XG4gICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5zdGF0ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlRGlwbG9tYWN5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuZGlwbG9tYWN5T3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uc3RhdGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZVJlZ2lvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS5zZWxlY3RSZWdpb24obnVsbCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNhbmNlbE1hcmNoLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLmNhbmNlbE1hcmNoTW9kZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5PcGVuR3VpZGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5ndWlkZU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZUd1aWRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuZ3VpZGVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgKEVzY2FwZSBjYW5jZWxzIG1hcmNoL21vZGFscywgU3BhY2UvRW50ZXIgZW5kcyB5ZWFyIGlmIHBsYXlpbmcpXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICB0aGlzLmd1aWRlTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMuc2ltLmNhbmNlbE1hcmNoTW9kZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gU2ltdWxhdGlvbiBob29rc1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc3QpID0+IHRoaXMucmVuZGVyKHN0KSk7XG4gICAgdGhpcy5zaW0ub24oJ3Ryb29wc01hcmNoZWQnLCAoKSA9PiB0aGlzLmF1ZGlvLnBsYXlNYXJjaCgpKTtcbiAgICB0aGlzLnNpbS5vbignYmF0dGxlUmVzb2x2ZWQnLCAoKSA9PiB0aGlzLmF1ZGlvLnBsYXlEcnVtcygpKTtcbiAgICB0aGlzLnNpbS5vbignY3JvcHNEaXZlcnNpZmllZCcsICgpID0+IHRoaXMuYXVkaW8ucGxheUhhcnZlc3QoKSk7XG4gICAgdGhpcy5zaW0ub24oJ3JlZ2lvbkZvcnRpZmllZCcsICgpID0+IHRoaXMuYXVkaW8ucGxheVNlYWwoKSk7XG4gICAgdGhpcy5zaW0ub24oJ2RpcGxvbWFjeUNoYW5nZWQnLCAoKSA9PiB0aGlzLmF1ZGlvLnBsYXlTZWFsKCkpO1xuICAgIHRoaXMuc2ltLm9uKCdldmVudFRyaWdnZXJlZCcsIChldikgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5QWxlcnQoKTtcbiAgICAgIHRoaXMucmVuZGVyRXZlbnRNb2RhbChldik7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ2dhbWVPdmVyJywgKHZpY3RvcnkpID0+IHtcbiAgICAgIGlmICh2aWN0b3J5KSB0aGlzLmF1ZGlvLnBsYXlGYW5mYXJlKCk7XG4gICAgICBlbHNlIHRoaXMuYXVkaW8ucGxheUFsZXJ0KCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzdDogQ2FtcGFpZ25TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHN0LnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMubWlkTGF5ZXIuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5ib3R0b21IdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgaWYgKHN0LnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5yZW5kZXJFbmRNb2RhbChzdCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghaXNQbGF5aW5nKSByZXR1cm47XG5cbiAgICAvLyBUb3AgSFVEIHZhbHVlc1xuICAgIHRoaXMuaHVkWWVhci50ZXh0Q29udGVudCA9IGAke3N0LnllYXJ9IFx1MDBCNyAke3N0LmFwfS8ke3N0Lm1heEFwfSBBUGA7XG4gICAgdGhpcy52YWxGb29kLnRleHRDb250ZW50ID0gU3RyaW5nKHN0LmZvb2QpO1xuICAgIHRoaXMuZGVsdGFGb29kLnRleHRDb250ZW50ID0gYCR7c3QubmV0Rm9vZFBlclllYXIgPj0gMCA/ICcrJyA6ICcnfSR7c3QubmV0Rm9vZFBlclllYXJ9L3lyYDtcbiAgICB0aGlzLmRlbHRhRm9vZC5jbGFzc05hbWUgPSBgZGVsdGEgJHtzdC5uZXRGb29kUGVyWWVhciA+PSAwID8gJ3BvcycgOiAnbmVnJ31gO1xuICAgIHRoaXMudmFsTW9yYWxlLnRleHRDb250ZW50ID0gYCR7c3QubW9yYWxlfSVgO1xuICAgIHRoaXMudmFsTGV2ZXJhZ2UudGV4dENvbnRlbnQgPSBTdHJpbmcoc3QubGV2ZXJhZ2UpO1xuXG4gICAgY29uc3QgY29udHJvbGxlZCA9IHRoaXMuc2ltLmdldENvbnRyb2xsZWRSZWdpb25zKCdsaWJlcmF0aW9uJykubGVuZ3RoO1xuICAgIGNvbnN0IGRpdmVyc2lmaWVkID0gdGhpcy5zaW0uZ2V0RGl2ZXJzaWZpZWRDb3VudCgpO1xuICAgIHRoaXMudmFsT2JqZWN0aXZlLnRleHRDb250ZW50ID0gYCR7Y29udHJvbGxlZH0vNiBSZWdpb25zIFx1MDBCNyAke2RpdmVyc2lmaWVkfS8zIENyb3BzYDtcblxuICAgIC8vIENocm9uaWNsZVxuICAgIGNvbnN0IHRhZ0VsID0gdGhpcy5jaHJvbmljbGVCb3gucXVlcnlTZWxlY3RvcignLmNocm9uaWNsZS10YWcnKTtcbiAgICBpZiAodGFnRWwpIHRhZ0VsLnRleHRDb250ZW50ID0gU3RyaW5nKHN0LnllYXIpO1xuICAgIHRoaXMuY2hyb25pY2xlVGV4dC50ZXh0Q29udGVudCA9IHN0Lmxhc3RDaHJvbmljbGU7XG5cbiAgICAvLyBGaW5hbCBEZWNsYXJhdGlvbiBidXR0b25cbiAgICB0aGlzLmJ0bkRlY2xhcmUuZGlzYWJsZWQgPSAhc3QuY2FuUHJvY2xhaW1JbmRlcGVuZGVuY2U7XG4gICAgdGhpcy5idG5EZWNsYXJlLnRpdGxlID0gc3QuaW5kZXBlbmRlbmNlSGludDtcbiAgICB0aGlzLmJ0bkRlY2xhcmUuY2xhc3NMaXN0LnRvZ2dsZSgncmVhZHktcHVsc2UnLCBzdC5jYW5Qcm9jbGFpbUluZGVwZW5kZW5jZSk7XG4gICAgdGhpcy5idG5EZWNsYXJlLnRleHRDb250ZW50ID0gc3QuY2FuUHJvY2xhaW1JbmRlcGVuZGVuY2UgPyAnUHJvY2xhaW0gMTgwNCEnIDogJ1Byb2NsYWltIDE4MDQnO1xuXG4gICAgLy8gTWFyY2ggYmFubmVyXG4gICAgaWYgKHN0Lm1hcmNoU291cmNlSWQpIHtcbiAgICAgIGNvbnN0IHNyYyA9IHN0LnJlZ2lvbnNbc3QubWFyY2hTb3VyY2VJZF07XG4gICAgICB0aGlzLm1hcmNoQmFubmVyVGV4dC50ZXh0Q29udGVudCA9IGBNYXJjaCBmcm9tICR7c3JjLm5hbWV9OiBUYXAgYW4gYWRqYWNlbnQgaGlnaGxpZ2h0ZWQgcmVnaW9uYDtcbiAgICAgIHRoaXMubWFyY2hCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubWFyY2hCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gUmVnaW9uIGluc3BlY3RvciBjYXJkXG4gICAgaWYgKHN0LnNlbGVjdGVkUmVnaW9uSWQgJiYgc3QucmVnaW9uc1tzdC5zZWxlY3RlZFJlZ2lvbklkXSkge1xuICAgICAgdGhpcy5yZW5kZXJSZWdpb25QYW5lbChzdCwgc3Quc2VsZWN0ZWRSZWdpb25JZCk7XG4gICAgICB0aGlzLnJlZ2lvblBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlZ2lvblBhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIERpcGxvbWFjeSBkcmF3ZXJcbiAgICB0aGlzLmRpcGxvbWFjeVBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICF0aGlzLmRpcGxvbWFjeU9wZW4pO1xuICAgIGlmICh0aGlzLmRpcGxvbWFjeU9wZW4pIHtcbiAgICAgIHRoaXMucmVuZGVyRGlwbG9tYWN5UGFuZWwoc3QpO1xuICAgIH1cblxuICAgIC8vIEV2ZW50IG1vZGFsXG4gICAgaWYgKHN0LmFjdGl2ZUV2ZW50KSB7XG4gICAgICB0aGlzLnJlbmRlckV2ZW50TW9kYWwoc3QuYWN0aXZlRXZlbnQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmV2ZW50TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmVnaW9uUGFuZWwoc3Q6IENhbXBhaWduU3RhdGUsIHJlZ2lvbklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCByZWcgPSBzdC5yZWdpb25zW3JlZ2lvbklkXTtcbiAgICBjb25zdCBvd25lck1ldGEgPSBGQUNUSU9OX01FVEFbcmVnLm93bmVyXTtcbiAgICBjb25zdCBkZWZQY3QgPSBNYXRoLnJvdW5kKCh0aGlzLnNpbS5nZXRSZWdpb25EZWZlbnNlTXVsdGlwbGllcihyZWcpIC0gMSkgKiAxMDApO1xuICAgIGNvbnN0IGZvb2RPdXQgPSByZWcuYmFzZUZvb2QgKyByZWcuY3JvcExldmVsICogMTI7XG5cbiAgICB0aGlzLnJlZ05hbWUudGV4dENvbnRlbnQgPSByZWcubmFtZTtcbiAgICB0aGlzLnJlZ1N1Yi50ZXh0Q29udGVudCA9IGAke1RFUlJBSU5fTEFCRUxTW3JlZy50ZXJyYWluXX0gXHUwMEI3ICR7b3duZXJNZXRhLm5hbWV9YDtcbiAgICB0aGlzLnJlZ0dhcnJpc29uLnRleHRDb250ZW50ID0gYCR7cmVnLmdhcnJpc29ufSBSZWdpbWVudHNgO1xuICAgIHRoaXMucmVnRGVmZW5zZS50ZXh0Q29udGVudCA9IGArJHtkZWZQY3R9JWA7XG4gICAgdGhpcy5yZWdGb29kLnRleHRDb250ZW50ID0gYCske2Zvb2RPdXR9IC8geXJgO1xuICAgIHRoaXMucmVnQ3JvcHMudGV4dENvbnRlbnQgPSBgTHYgJHtyZWcuY3JvcExldmVsfSAvIDJgO1xuICAgIHRoaXMucmVnTm90ZS50ZXh0Q29udGVudCA9IHJlZy5kZXNjcmlwdGlvbjtcblxuICAgIHRoaXMucmVnQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmIChyZWcub3duZXIgPT09ICdsaWJlcmF0aW9uJykge1xuICAgICAgY29uc3QgY2FuTWFyY2ggPSBzdC5hcCA+PSAxICYmIHJlZy5nYXJyaXNvbiA+IDE7XG4gICAgICBjb25zdCBidG5NYXJjaCA9IHRoaXMubWFrZUFjdGlvbkJ1dHRvbihcbiAgICAgICAgc3QubWFyY2hTb3VyY2VJZCA9PT0gcmVnLmlkID8gJ1NlbGVjdCBUYXJnZXQgb24gTWFwXHUyMDI2JyA6ICdNYXJjaCAvIEF0dGFjaycsXG4gICAgICAgICcxIEFQJyxcbiAgICAgICAgY2FuTWFyY2gsXG4gICAgICAgICdidG4tY3JpbXNvbicsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgICAgIHRoaXMuc2ltLnN0YXJ0TWFyY2hNb2RlKHJlZy5pZCk7XG4gICAgICAgIH0sXG4gICAgICApO1xuXG4gICAgICBjb25zdCBjYW5Dcm9wcyA9IHN0LmFwID49IDEgJiYgcmVnLmNyb3BMZXZlbCA8IDIgJiYgc3QuZm9vZCA+PSAxNDtcbiAgICAgIGNvbnN0IGJ0bkNyb3BzID0gdGhpcy5tYWtlQWN0aW9uQnV0dG9uKFxuICAgICAgICByZWcuY3JvcExldmVsID49IDIgPyAnQ3JvcHMgTWF4aW1pemVkJyA6ICdEaXZlcnNpZnkgQ3JvcHMgKCsxMi95ciknLFxuICAgICAgICByZWcuY3JvcExldmVsID49IDIgPyAnTWF4JyA6ICcxIEFQIFx1MDBCNyAxNCBGb29kJyxcbiAgICAgICAgY2FuQ3JvcHMsXG4gICAgICAgICdidG4tcHJpbWFyeScsXG4gICAgICAgICgpID0+IHRoaXMuc2ltLmRpdmVyc2lmeUNyb3BzKHJlZy5pZCksXG4gICAgICApO1xuXG4gICAgICBjb25zdCBjYW5SYWxseSA9IHN0LmFwID49IDEgJiYgc3QuZm9vZCA+PSAxNjtcbiAgICAgIGNvbnN0IHJhbGx5R2FpbiA9IHN0Lm1vcmFsZSA+PSA3MCA/IDQgOiAzO1xuICAgICAgY29uc3QgYnRuUmFsbHkgPSB0aGlzLm1ha2VBY3Rpb25CdXR0b24oXG4gICAgICAgIGBSYWxseSArJHtyYWxseUdhaW59IFJlZ2ltZW50c2AsXG4gICAgICAgICcxIEFQIFx1MDBCNyAxNiBGb29kJyxcbiAgICAgICAgY2FuUmFsbHksXG4gICAgICAgICcnLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5TWFyY2goKTtcbiAgICAgICAgICB0aGlzLnNpbS5yYWxseVJlZ2ltZW50cyhyZWcuaWQpO1xuICAgICAgICB9LFxuICAgICAgKTtcblxuICAgICAgY29uc3QgY2FuRm9ydGlmeSA9IHN0LmFwID49IDEgJiYgIXJlZy5mb3J0aWZpZWQgJiYgc3QuZm9vZCA+PSAxMDtcbiAgICAgIGNvbnN0IGJ0bkZvcnRpZnkgPSB0aGlzLm1ha2VBY3Rpb25CdXR0b24oXG4gICAgICAgIHJlZy5mb3J0aWZpZWQgPyAnUmlkZ2UgRm9ydGlmaWVkICgrMjUlKScgOiAnRm9ydGlmeSBSaWRnZSAoKzI1JSknLFxuICAgICAgICByZWcuZm9ydGlmaWVkID8gJ0J1aWx0JyA6ICcxIEFQIFx1MDBCNyAxMCBGb29kJyxcbiAgICAgICAgY2FuRm9ydGlmeSxcbiAgICAgICAgJycsXG4gICAgICAgICgpID0+IHRoaXMuc2ltLmZvcnRpZnlSZWdpb24ocmVnLmlkKSxcbiAgICAgICk7XG5cbiAgICAgIHRoaXMucmVnQWN0aW9ucy5hcHBlbmQoYnRuTWFyY2gsIGJ0bkNyb3BzLCBidG5SYWxseSwgYnRuRm9ydGlmeSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGJhc2VEZWYgPSBNYXRoLnJvdW5kKFRFUlJBSU5fREVGRU5TRV9CT05VU1tyZWcudGVycmFpbl0gKiAxMDApO1xuICAgICAgY29uc3QgaGludCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgaGludC5jbGFzc05hbWUgPSAnY2FyZC1zdWJ0aXRsZSc7XG4gICAgICBoaW50LnN0eWxlLmxpbmVIZWlnaHQgPSAnMS4zNSc7XG4gICAgICBoaW50LnRleHRDb250ZW50ID0gYEhlbGQgYnkgJHtvd25lck1ldGEubmFtZX0gKCske2Jhc2VEZWZ9JSB0ZXJyYWluIGRlZmVuc2UpLiBTZWxlY3QgYW4gYWRqYWNlbnQgTGliZXJhdGlvbiByZWdpb24gYW5kIGNsaWNrIE1hcmNoIC8gQXR0YWNrIHRvIHN0cmlrZSBoZXJlLmA7XG4gICAgICB0aGlzLnJlZ0FjdGlvbnMuYXBwZW5kKGhpbnQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbWFrZUFjdGlvbkJ1dHRvbihcbiAgICBsYWJlbDogc3RyaW5nLFxuICAgIGNvc3Q6IHN0cmluZyxcbiAgICBlbmFibGVkOiBib29sZWFuLFxuICAgIGV4dHJhQ2xhc3M6IHN0cmluZyxcbiAgICBvbkNsaWNrOiAoKSA9PiB2b2lkLFxuICApOiBIVE1MQnV0dG9uRWxlbWVudCB7XG4gICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICBidG4uY2xhc3NOYW1lID0gYGJ0bi1icmFzcyAke2V4dHJhQ2xhc3N9YC50cmltKCk7XG4gICAgYnRuLmRpc2FibGVkID0gIWVuYWJsZWQ7XG4gICAgYnRuLmlubmVySFRNTCA9IGA8c3Bhbj4ke2xhYmVsfTwvc3Bhbj48c3BhbiBjbGFzcz1cImJ0bi1jb3N0XCI+JHtjb3N0fTwvc3Bhbj5gO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgb25DbGljaygpO1xuICAgIH0pO1xuICAgIHJldHVybiBidG47XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRpcGxvbWFjeVBhbmVsKHN0OiBDYW1wYWlnblN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5kaXBsb21hY3lMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IG9yZGVyOiBBcnJheTxFeGNsdWRlPEZhY3Rpb25JZCwgJ2xpYmVyYXRpb24nPj4gPSBbJ2ZyYW5jZScsICdzcGFpbicsICdicml0YWluJ107XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIG9yZGVyKSB7XG4gICAgICBjb25zdCBlbXA6IEVtcGlyZVN0YXRlID0gc3QuZW1waXJlc1tpZF07XG4gICAgICBjb25zdCBtZXRhID0gRkFDVElPTl9NRVRBW2lkXTtcblxuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gJ2VtcGlyZS1yb3cnO1xuXG4gICAgICBjb25zdCBzdGF0dXNDbGFzcyA9IGBzdGF0dXMtJHtlbXAuc3RhdHVzfWA7XG4gICAgICBjb25zdCBwYWN0Tm90ZSA9IGVtcC5zdGF0dXMgPT09ICdhbGxpZWQnID8gYCAoJHtlbXAucGFjdFR1cm5zTGVmdH15cilgIDogJyc7XG5cbiAgICAgIHJvdy5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbXBpcmUtdG9wXCI+XG4gICAgICAgICAgPGltZyBjbGFzcz1cImVtcGlyZS1jcmVzdFwiIHNyYz1cImFzc2V0cy9zcHJpdGVzLyR7bWV0YS50ZXh0dXJlS2V5fS5wbmdcIiBhbHQ9XCIke2VtcC5uYW1lfSBDcmVzdFwiIC8+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVtcGlyZS1tZXRhXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZW1waXJlLW5hbWUtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZW1waXJlLW5hbWVcIj4ke2VtcC5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0dXMtYmFkZ2UgJHtzdGF0dXNDbGFzc31cIj4ke2VtcC5zdGF0dXN9JHtwYWN0Tm90ZX08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhdHRpdHVkZS1iYXJcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImF0dGl0dWRlLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7ZW1wLmF0dGl0dWRlfSU7IGJhY2tncm91bmQ6JHtlbXAuY29sb3JIZXh9O1wiPjwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgYWN0aW9ucyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgYWN0aW9ucy5jbGFzc05hbWUgPSAnZW1waXJlLWFjdGlvbnMnO1xuXG4gICAgICBjb25zdCBidG5QYWN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG5QYWN0LnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0blBhY3QuY2xhc3NOYW1lID0gJ2J0bi1icmFzcyBidG4tcHJpbWFyeSc7XG4gICAgICBidG5QYWN0LmRpc2FibGVkID0gc3QuYXAgPCAxIHx8IHN0LmxldmVyYWdlIDwgMjAgfHwgZW1wLnN0YXR1cyA9PT0gJ2FsbGllZCc7XG4gICAgICBidG5QYWN0LnRleHRDb250ZW50ID0gZW1wLnN0YXR1cyA9PT0gJ2FsbGllZCcgPyAnUGFjdCBBY3RpdmUnIDogJ1NpZ24gUGFjdCAoMjApJztcbiAgICAgIGJ0blBhY3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5jb25kdWN0RGlwbG9tYWN5KGlkLCAncGFjdCcpKTtcblxuICAgICAgY29uc3QgYnRuUml2YWxyeSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuUml2YWxyeS50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG5SaXZhbHJ5LmNsYXNzTmFtZSA9ICdidG4tYnJhc3MgYnRuLWdvbGQnO1xuICAgICAgYnRuUml2YWxyeS5kaXNhYmxlZCA9IHN0LmFwIDwgMSB8fCBzdC5sZXZlcmFnZSA8IDE4IHx8IGVtcC5yaXZhbHJ5Q29vbGRvd24gPiAwO1xuICAgICAgYnRuUml2YWxyeS50ZXh0Q29udGVudCA9IGVtcC5yaXZhbHJ5Q29vbGRvd24gPiAwID8gJ0Nvb2xpbmcuLi4nIDogJ1NvdyBSaXZhbHJ5ICgxOCknO1xuICAgICAgYnRuUml2YWxyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmNvbmR1Y3REaXBsb21hY3koaWQsICdyaXZhbHJ5JykpO1xuXG4gICAgICBjb25zdCBidG5EZWZ5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG5EZWZ5LnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bkRlZnkuY2xhc3NOYW1lID0gJ2J0bi1icmFzcyBidG4tY3JpbXNvbic7XG4gICAgICBidG5EZWZ5LnN0eWxlLmdyaWRDb2x1bW4gPSAnMSAvIC0xJztcbiAgICAgIGJ0bkRlZnkuZGlzYWJsZWQgPSBzdC5hcCA8IDE7XG4gICAgICBidG5EZWZ5LnRleHRDb250ZW50ID0gJ0RlZnkgVHJpYnV0ZSAoKzEwJSBNb3JhbGUsICsxNiBMZXYpJztcbiAgICAgIGJ0bkRlZnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5jb25kdWN0RGlwbG9tYWN5KGlkLCAnZGVmeScpKTtcblxuICAgICAgYWN0aW9ucy5hcHBlbmQoYnRuUGFjdCwgYnRuUml2YWxyeSwgYnRuRGVmeSk7XG4gICAgICByb3cuYXBwZW5kKGFjdGlvbnMpO1xuICAgICAgdGhpcy5kaXBsb21hY3lMaXN0LmFwcGVuZChyb3cpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRXZlbnRNb2RhbChldjogRGlwbG9tYXRpY0V2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5ldmVudFllYXIudGV4dENvbnRlbnQgPSBldi5raWNrZXI7XG4gICAgdGhpcy5ldmVudFRpdGxlLnRleHRDb250ZW50ID0gZXYudGl0bGU7XG4gICAgdGhpcy5ldmVudERlc2MudGV4dENvbnRlbnQgPSBldi5kZXNjcmlwdGlvbjtcbiAgICB0aGlzLmV2ZW50Q2hvaWNlcy5pbm5lckhUTUwgPSAnJztcblxuICAgIGZvciAoY29uc3QgY2hvaWNlIG9mIGV2LmNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnYnRuLWJyYXNzIGNob2ljZS1idG4nO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3Bhbj4ke2Nob2ljZS5sYWJlbH08L3NwYW4+PHNwYW4gY2xhc3M9XCJjaG9pY2UtZWZmZWN0XCI+JHtjaG9pY2UuZWZmZWN0VGV4dH08L3NwYW4+YDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2VhbCgpO1xuICAgICAgICB0aGlzLnNpbS5yZXNvbHZlRXZlbnRDaG9pY2UoY2hvaWNlLmlkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5ldmVudENob2ljZXMuYXBwZW5kKGJ0bik7XG4gICAgfVxuXG4gICAgdGhpcy5ldmVudE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFbmRNb2RhbChzdDogQ2FtcGFpZ25TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gc3QudmljdG9yeVxuICAgICAgPyBgSmFudWFyeSAxLCAke3N0LnllYXJ9IFx1MDBCNyBHb25hXHUwMEVGdmVzYFxuICAgICAgOiBgQ2FtcGFpZ24gRW5kZWQgXHUwMEI3ICR7c3QueWVhcn1gO1xuICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSBzdC52aWN0b3J5XG4gICAgICA/ICdSZXB1YmxpYyBvZiBIYWl0aSBQcm9jbGFpbWVkISdcbiAgICAgIDogJ1RoZSBSZXZvbHV0aW9uIFN0YWxsZWQnO1xuICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9IHN0LmVuZFJlYXNvbjtcblxuICAgIGNvbnN0IGNvbnRyb2xsZWQgPSB0aGlzLnNpbS5nZXRDb250cm9sbGVkUmVnaW9ucygnbGliZXJhdGlvbicpLmxlbmd0aDtcbiAgICBjb25zdCBkaXZlcnNpZmllZCA9IHRoaXMuc2ltLmdldERpdmVyc2lmaWVkQ291bnQoKTtcbiAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxkaXYgY2xhc3M9XCJrXCI+UmVnaW9ucyBIZWxkPC9kaXY+PGRpdiBjbGFzcz1cInZcIj4ke2NvbnRyb2xsZWR9IC8gOTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PGRpdiBjbGFzcz1cImtcIj5EaXZlcnNpZmllZCBDcm9wczwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHtkaXZlcnNpZmllZH0gUmVnaW9uczwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PGRpdiBjbGFzcz1cImtcIj5CYXR0bGVzIFdvbjwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHtzdC5iYXR0bGVzV29ufTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PGRpdiBjbGFzcz1cImtcIj5DYW1wYWlnbiBTY29yZTwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHtzdC5zY29yZX08L2Rpdj48L2Rpdj5cbiAgICBgO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FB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UUFBUSxHQUFHO0FBQUEsUUFDWCxVQUFVLEdBQUc7QUFBQSxRQUNiO0FBQUEsUUFDQTtBQUFBLFFBQ0EsYUFBYSxHQUFHO0FBQUEsUUFDaEIsUUFBUSxFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUs7QUFBQSxNQUM3QjtBQUFBLElBQ0Y7QUFFQSxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCO0FBQUEsTUFDMUI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsbUJBQVMsT0FBTyxZQUFZLElBQUksR0FBRyxNQUFNO0FBQUEsUUFDM0M7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sYUFBSyxNQUFNLE1BQU0sVUFBVTtBQUFBLE1BQzdCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsYUFBSyxNQUFNLE9BQU8sVUFBVTtBQUFBLE1BQzlCO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxZQUFJLGlCQUFpQjtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUFBLE1BQ0EsYUFBYSxJQUFZO0FBQ3ZCLFlBQUksYUFBYSxFQUFFO0FBQUEsTUFDckI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
