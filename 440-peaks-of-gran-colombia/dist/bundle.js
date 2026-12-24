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

  // ../tmp/pf-build-phaser-shim-XjdHJO/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-XjdHJO/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/AtlasScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/campaignData.ts
  var CITIES = [
    {
      id: "caracas",
      name: "Caracas",
      region: "venezuela",
      nx: 0.642,
      ny: 0.242,
      isCapital: true,
      initialOwner: "republic",
      initialGarrison: 75,
      supplyYield: 10
    },
    {
      id: "angostura",
      name: "Angostura",
      region: "venezuela",
      nx: 0.715,
      ny: 0.368,
      initialOwner: "royalist",
      initialGarrison: 38,
      supplyYield: 8
    },
    {
      id: "cartagena",
      name: "Cartagena",
      region: "new_granada",
      nx: 0.486,
      ny: 0.248,
      initialOwner: "royalist",
      initialGarrison: 48,
      supplyYield: 9
    },
    {
      id: "tunja",
      name: "Tunja",
      region: "new_granada",
      nx: 0.542,
      ny: 0.365,
      initialOwner: "royalist",
      initialGarrison: 44,
      supplyYield: 7
    },
    {
      id: "bogota",
      name: "Bogot\xE1",
      region: "new_granada",
      nx: 0.495,
      ny: 0.452,
      isCapital: true,
      initialOwner: "royalist",
      initialGarrison: 62,
      supplyYield: 11
    },
    {
      id: "popayan",
      name: "Popay\xE1n",
      region: "quito",
      nx: 0.456,
      ny: 0.555,
      initialOwner: "royalist",
      initialGarrison: 52,
      supplyYield: 7
    },
    {
      id: "quito",
      name: "Quito",
      region: "quito",
      nx: 0.416,
      ny: 0.662,
      isCapital: true,
      initialOwner: "royalist",
      initialGarrison: 66,
      supplyYield: 10
    },
    {
      id: "guayaquil",
      name: "Guayaquil",
      region: "peru",
      nx: 0.382,
      ny: 0.758,
      initialOwner: "royalist",
      initialGarrison: 58,
      supplyYield: 9
    },
    {
      id: "lima",
      name: "Lima",
      region: "peru",
      nx: 0.454,
      ny: 0.902,
      isCapital: true,
      initialOwner: "royalist",
      initialGarrison: 78,
      supplyYield: 12
    }
  ];
  var INITIAL_REGIONS = {
    venezuela: {
      id: "venezuela",
      name: "Venezuela",
      unrest: 14,
      mountainIsolation: 1,
      coalitions: { creole: false, mestizo: false, indigenous: false },
      envoyCooldown: 0
    },
    new_granada: {
      id: "new_granada",
      name: "New Granada",
      unrest: 18,
      mountainIsolation: 0.75,
      coalitions: { creole: false, mestizo: false, indigenous: false },
      envoyCooldown: 0
    },
    quito: {
      id: "quito",
      name: "Quito",
      unrest: 24,
      mountainIsolation: 1.35,
      coalitions: { creole: false, mestizo: false, indigenous: false },
      envoyCooldown: 0
    },
    peru: {
      id: "peru",
      name: "Peru",
      unrest: 28,
      mountainIsolation: 1.5,
      coalitions: { creole: false, mestizo: false, indigenous: false },
      envoyCooldown: 0
    }
  };
  var ROUTES = [
    {
      id: "caracas-angostura",
      from: "caracas",
      to: "angostura",
      name: "Orinoco Valley Road",
      terrain: "valley",
      travelTime: 6.5,
      supplyCost: 18,
      hazardRisk: "flood"
    },
    {
      id: "caracas-cartagena",
      from: "caracas",
      to: "cartagena",
      name: "Caribbean Coastal Trail",
      terrain: "river",
      travelTime: 8.5,
      supplyCost: 22,
      hazardRisk: "flood"
    },
    {
      id: "angostura-tunja",
      from: "angostura",
      to: "tunja",
      name: "P\xE1ramo de Pisba Pass",
      terrain: "high_pass",
      travelTime: 9.5,
      supplyCost: 26,
      hazardRisk: "blizzard"
    },
    {
      id: "caracas-tunja",
      from: "caracas",
      to: "tunja",
      name: "M\xE9rida Cliff Shortcut",
      terrain: "cliff_shortcut",
      travelTime: 6.2,
      supplyCost: 24,
      hazardRisk: "cliff"
    },
    {
      id: "cartagena-tunja",
      from: "cartagena",
      to: "tunja",
      name: "Magdalena River Crossing",
      terrain: "river",
      travelTime: 7.5,
      supplyCost: 20,
      hazardRisk: "flood"
    },
    {
      id: "cartagena-bogota",
      from: "cartagena",
      to: "bogota",
      name: "Upper Magdalena Valley",
      terrain: "river",
      travelTime: 8.8,
      supplyCost: 22,
      hazardRisk: "flood"
    },
    {
      id: "tunja-bogota",
      from: "tunja",
      to: "bogota",
      name: "Boyac\xE1 Highland Road",
      terrain: "valley",
      travelTime: 5.5,
      supplyCost: 16,
      hazardRisk: "blizzard"
    },
    {
      id: "bogota-popayan",
      from: "bogota",
      to: "popayan",
      name: "Quind\xEDo Cordillera Pass",
      terrain: "high_pass",
      travelTime: 8,
      supplyCost: 24,
      hazardRisk: "blizzard"
    },
    {
      id: "popayan-quito",
      from: "popayan",
      to: "quito",
      name: "Pasto Highland Gorge",
      terrain: "high_pass",
      travelTime: 8.2,
      supplyCost: 24,
      hazardRisk: "blizzard"
    },
    {
      id: "popayan-guayaquil",
      from: "popayan",
      to: "guayaquil",
      name: "Pacific Cliff Shortcut",
      terrain: "cliff_shortcut",
      travelTime: 6.8,
      supplyCost: 25,
      hazardRisk: "cliff"
    },
    {
      id: "quito-guayaquil",
      from: "quito",
      to: "guayaquil",
      name: "Chimborazo Descent",
      terrain: "high_pass",
      travelTime: 7.2,
      supplyCost: 20,
      hazardRisk: "blizzard"
    },
    {
      id: "guayaquil-lima",
      from: "guayaquil",
      to: "lima",
      name: "Southern Andean Corridor",
      terrain: "cliff_shortcut",
      travelTime: 9,
      supplyCost: 28,
      hazardRisk: "cliff"
    },
    {
      id: "quito-lima",
      from: "quito",
      to: "lima",
      name: "Sierra Royal Highway",
      terrain: "high_pass",
      travelTime: 11,
      supplyCost: 30,
      hazardRisk: "blizzard"
    }
  ];
  var DECREES = [
    {
      id: "congress_angostura",
      year: 1813,
      title: "Congress of the Orinoco",
      prompt: "Delegates from the valleys and highlands debate how to govern newly liberated provinces separated by towering mountain passes.",
      federal: {
        title: "Provincial Assemblies",
        description: "Grant regional councils authority over local customs, militias, and highland road tolls.",
        effectsSummary: "+12 Cohesion \u2022 -16 Unrest everywhere \u2022 -10% Supply speed",
        cohesionDelta: 12,
        unrestDelta: -16,
        supplyDelta: 15,
        supplyRateBonus: -0.08,
        combatBonus: 0,
        federalShift: 1
      },
      centralized: {
        title: "Unified High Command",
        description: "Concentrate war requisitions and executive authority in one central liberation council.",
        effectsSummary: "+45 Supply \u2022 +15% Column Strength \u2022 +14 Unrest in distant regions",
        cohesionDelta: -6,
        unrestDelta: 14,
        supplyDelta: 45,
        supplyRateBonus: 0.14,
        combatBonus: 0.15,
        federalShift: -1
      }
    },
    {
      id: "charter_cucuta",
      year: 1817,
      title: "Charter of the Cordilleras",
      prompt: "With New Granada opening to the republic, merchants in Caracas and highland elders in Quito demand clarity on taxation and seats.",
      federal: {
        title: "Confederated Senate",
        description: "Guarantee equal regional representation and shared treasury disbursements across the Andes.",
        effectsSummary: "+14 Cohesion \u2022 -18 Unrest everywhere \u2022 +20 Supply",
        cohesionDelta: 14,
        unrestDelta: -18,
        supplyDelta: 20,
        supplyRateBonus: -0.05,
        combatBonus: 0.04,
        federalShift: 1
      },
      centralized: {
        title: "Centralized Republic",
        description: "Establish a single capital treasury and direct governors appointed from the highland center.",
        effectsSummary: "+55 Supply \u2022 +18% Supply Income \u2022 +16 Unrest in outer regions",
        cohesionDelta: -8,
        unrestDelta: 16,
        supplyDelta: 55,
        supplyRateBonus: 0.18,
        combatBonus: 0.12,
        federalShift: -1
      }
    },
    {
      id: "pact_guayas",
      year: 1821,
      title: "Andean Roads & Coalitions Pact",
      prompt: "Crossing the southern sierra strains supply lines. Regional leaders propose competing plans for Indigenous tribute and militia service.",
      federal: {
        title: "Autonomy & Mountain Guilds",
        description: "Recognize Indigenous highland councils and Mestizo town charters in exchange for guide networks.",
        effectsSummary: "+12 Cohesion \u2022 -15 Unrest \u2022 Halves mountain attrition",
        cohesionDelta: 12,
        unrestDelta: -15,
        supplyDelta: 25,
        supplyRateBonus: 0.05,
        combatBonus: 0.05,
        federalShift: 1
      },
      centralized: {
        title: "Continental Conscription",
        description: "Enforce uniform military levies across all departments to push swiftly toward Lima.",
        effectsSummary: "+40 Supply \u2022 +20% Column Strength \u2022 +18 Unrest in Quito & Peru",
        cohesionDelta: -10,
        unrestDelta: 18,
        supplyDelta: 40,
        supplyRateBonus: 0.12,
        combatBonus: 0.2,
        federalShift: -1
      }
    },
    {
      id: "convention_ocana",
      year: 1825,
      title: "Grand Constitutional Convention",
      prompt: "Rival generals warn that a vast mountainous republic cannot survive under rigid rule, while centralists fear splintering.",
      federal: {
        title: "Federal Union of Republics",
        description: "Transform Gran Colombia into a federated league of sovereign Andean states bound by mutual defense.",
        effectsSummary: "+18 Cohesion \u2022 -22 Unrest everywhere \u2022 Stabilizes Union",
        cohesionDelta: 18,
        unrestDelta: -22,
        supplyDelta: 20,
        supplyRateBonus: 0,
        combatBonus: 0.05,
        federalShift: 1
      },
      centralized: {
        title: "Supreme Executive Mandate",
        description: "Suspend provincial vetoes and rule by emergency decree until every royalist bastion falls.",
        effectsSummary: "+60 Supply \u2022 +22% Column Strength \u2022 +22 Unrest everywhere",
        cohesionDelta: -14,
        unrestDelta: 22,
        supplyDelta: 60,
        supplyRateBonus: 0.2,
        combatBonus: 0.22,
        federalShift: -1
      }
    }
  ];
  var COALITION_COSTS = {
    creole: 28,
    mestizo: 30,
    indigenous: 26
  };
  var ENVOY_COST = 22;
  var BRACE_HAZARD_COST = 15;

  // src/scenes/AtlasScene.ts
  var MAP_W = 2048;
  var MAP_H = 1024;
  var AtlasScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    mapImage;
    washGfx;
    routesGfx;
    effectsGfx;
    cityVisuals = /* @__PURE__ */ new Map();
    columnSprites = /* @__PURE__ */ new Map();
    hazardSprites = /* @__PURE__ */ new Map();
    inkBlooms = [];
    sparks = [];
    elapsed = 0;
    // Camera drag/pan state
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    dragMoved = false;
    resizeHandler;
    unbindSimListeners = [];
    constructor() {
      super({ key: "AtlasScene" });
    }
    init(data) {
      this.sim = data.sim;
      this.audio = data.audio;
      this.cityVisuals.clear();
      this.columnSprites.clear();
      this.hazardSprites.clear();
      this.inkBlooms = [];
      this.sparks = [];
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.dragMoved = false;
      this.elapsed = 0;
    }
    preload() {
      this.load.image("atlas_map", "assets/backgrounds/andean_atlas_map.png");
      this.load.image("col_republic", "assets/sprites/liberation_column.png");
      this.load.image("col_royalist", "assets/sprites/royalist_garrison.png");
      this.load.image("col_envoy", "assets/sprites/envoy_emblem.png");
      this.load.spritesheet("city_emblems", "assets/sprites/city_emblems_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("hazard_emblems", "assets/sprites/hazard_emblems_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.mapImage = this.add.image(MAP_W / 2, MAP_H / 2, "atlas_map").setDepth(0);
      this.washGfx = this.add.graphics().setDepth(2);
      this.routesGfx = this.add.graphics().setDepth(4);
      this.effectsGfx = this.add.graphics().setDepth(25);
      this.createCityNodes();
      this.cameras.main.setBounds(0, 0, MAP_W, MAP_H);
      this.cameras.main.setBackgroundColor("#1b2833");
      this.applyResponsiveCamera(this.scale.width, this.scale.height);
      this.setupCameraInput();
      this.bindSimEvents();
      this.resizeHandler = (gameSize) => {
        this.applyResponsiveCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
        for (const unbind of this.unbindSimListeners) {
          unbind();
        }
        this.unbindSimListeners = [];
      });
      this.redrawRoutes();
      this.redrawWashes();
      this.syncCities();
      this.syncColumns();
      this.syncHazards();
    }
    createCityNodes() {
      for (const def of CITIES) {
        const x = def.nx * MAP_W;
        const y = def.ny * MAP_H;
        const container = this.add.container(x, y).setDepth(10);
        const selectionRing = this.add.circle(0, 4, 42, 15054669, 0.16).setStrokeStyle(3, 15054669, 0.95).setVisible(false);
        const unrestArc = this.add.graphics();
        const sprite = this.add.sprite(0, -6, "city_emblems", def.initialOwner === "republic" ? 0 : 1).setScale(0.205).setOrigin(0.5, 0.56);
        const labelStr = def.name;
        const plateW = Math.max(82, labelStr.length * 10.5 + 32);
        const namePlate = this.add.graphics();
        namePlate.fillStyle(16314073, 0.94);
        namePlate.lineStyle(1.8, 6045990, 0.88);
        namePlate.fillRoundedRect(-plateW / 2, 26, plateW, 24, 6);
        namePlate.strokeRoundedRect(-plateW / 2, 26, plateW, 24, 6);
        const nameText = this.add.text(-10, 38, labelStr, {
          fontFamily: "SpectralAtlas, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#2b1d12"
        }).setOrigin(0.5, 0.5);
        const garrisonText = this.add.text(plateW / 2 - 15, 38, `${def.initialGarrison}`, {
          fontFamily: "SpectralAtlas, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#1f3b5c"
        }).setOrigin(0.5, 0.5);
        container.add([selectionRing, unrestArc, sprite, namePlate, nameText, garrisonText]);
        const hitZone = this.add.zone(0, 4, 86, 86).setInteractive({ useHandCursor: true });
        container.add(hitZone);
        hitZone.on("pointerup", () => {
          if (this.dragMoved) return;
          this.onCityClicked(def.id);
        });
        this.cityVisuals.set(def.id, {
          id: def.id,
          x,
          y,
          container,
          sprite,
          selectionRing,
          unrestArc,
          namePlate,
          nameText,
          garrisonText
        });
      }
    }
    onCityClicked(cityId) {
      this.audio.unlockAndStartBgm();
      if (this.sim.screen !== "playing") return;
      const currentSel = this.sim.selectedCityId;
      const origin = this.sim.cities[currentSel];
      const target = this.sim.cities[cityId];
      if (currentSel !== cityId && origin.owner === "republic" && this.sim.findRoute(currentSel, cityId)) {
        const dispatched = this.sim.dispatchColumn(currentSel, cityId);
        if (dispatched) {
          this.audio.playSfx("march");
          return;
        }
      }
      this.audio.playSfx("click", { volume: 0.5 });
      this.sim.selectCity(cityId);
      if (target) {
        this.redrawRoutes();
      }
    }
    setupCameraInput() {
      this.input.on("pointerdown", (pointer) => {
        this.audio.unlockAndStartBgm();
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = this.cameras.main.scrollX;
        this.camStartY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 8) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          const zoom = this.cameras.main.zoom;
          this.cameras.main.scrollX = this.camStartX - dx / zoom;
          this.cameras.main.scrollY = this.camStartY - dy / zoom;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.input.on(
        "wheel",
        (_pointer, _go, _dx, dy) => {
          const cam = this.cameras.main;
          const minZoom = this.computeFitZoom(this.scale.width, this.scale.height);
          const nextZoom = import_phaser.default.Math.Clamp(cam.zoom - dy * 8e-4, minZoom, 1.85);
          cam.setZoom(nextZoom);
        }
      );
    }
    computeFitZoom(viewW, viewH) {
      const zoomX = viewW / (MAP_W * 0.72);
      const zoomY = viewH / (MAP_H * 0.96);
      return Math.max(viewW / MAP_W, viewH / MAP_H, Math.min(zoomX, zoomY));
    }
    applyResponsiveCamera(viewW, viewH) {
      if (!this.cameras || !this.cameras.main) return;
      const cam = this.cameras.main;
      const zoom = this.computeFitZoom(viewW, viewH);
      cam.setZoom(zoom);
      cam.centerOn(MAP_W * 0.51, MAP_H * 0.55);
    }
    bindSimEvents() {
      const onLiberate = (p) => {
        const x = p.nx * MAP_W;
        const y = p.ny * MAP_H;
        this.spawnInkBloom(x, y, 2513285, 130);
        this.spawnInkBloom(x, y, 14197562, 95);
        this.spawnSparks(x, y, 15054669, 18);
        this.cameras.main.shake(180, 3e-3);
        this.audio.playSfx("liberate");
      };
      const onSkirmish = (p) => {
        const x = p.nx * MAP_W;
        const y = p.ny * MAP_H;
        this.spawnSparks(x, y, p.won ? 15911244 : 12597547, 14);
        this.audio.playSfx("skirmish");
      };
      const onEnvoy = (p) => {
        const x = p.nx * MAP_W;
        const y = p.ny * MAP_H;
        this.spawnInkBloom(x, y, 2976335, 110);
        this.spawnSparks(x, y, 16377248, 10);
        this.audio.playSfx("decree", { volume: 0.55 });
      };
      const onDecreeSigned = (p) => {
        const color = p.choice === "federal" ? 2976335 : 2046812;
        for (const c of Object.values(this.sim.cities)) {
          if (c.owner === "republic") {
            this.spawnInkBloom(c.nx * MAP_W, c.ny * MAP_H, color, 105);
          }
        }
        this.audio.playSfx("decree");
      };
      const onHazard = (p) => {
        const a = this.sim.cities[p.route.from];
        const b = this.sim.cities[p.route.to];
        if (a && b) {
          const mx = (a.nx + b.nx) * 0.5 * MAP_W;
          const my = (a.ny + b.ny) * 0.5 * MAP_H;
          this.spawnSparks(mx, my, 14413567, 10);
        }
        this.audio.playSfx("hazard", { volume: 0.55 });
      };
      const onBrace = () => {
        this.audio.playSfx("decree", { volume: 0.5 });
      };
      const onGameOver = (p) => {
        this.audio.playSfx(p.victory ? "victory" : "hazard");
      };
      const onStateChange = () => {
        this.redrawRoutes();
        this.syncCities();
      };
      this.sim.on("liberate", onLiberate);
      this.sim.on("skirmish", onSkirmish);
      this.sim.on("envoy", onEnvoy);
      this.sim.on("decree_signed", onDecreeSigned);
      this.sim.on("hazard", onHazard);
      this.sim.on("brace", onBrace);
      this.sim.on("gameover", onGameOver);
      this.sim.on("state_change", onStateChange);
      this.unbindSimListeners = [
        () => this.sim.off("liberate", onLiberate),
        () => this.sim.off("skirmish", onSkirmish),
        () => this.sim.off("envoy", onEnvoy),
        () => this.sim.off("decree_signed", onDecreeSigned),
        () => this.sim.off("hazard", onHazard),
        () => this.sim.off("brace", onBrace),
        () => this.sim.off("gameover", onGameOver),
        () => this.sim.off("state_change", onStateChange)
      ];
    }
    spawnInkBloom(x, y, color, maxRadius) {
      this.inkBlooms.push({
        x,
        y,
        radius: 14,
        maxRadius,
        color,
        alpha: 0.42,
        seed: Math.random() * Math.PI * 2
      });
    }
    spawnSparks(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.PI * 2 * i / count + Math.random() * 0.35;
        const spd = 28 + Math.random() * 68;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.45,
          color,
          size: 3 + Math.random() * 3.5
        });
      }
    }
    redrawWashes() {
      const g = this.washGfx;
      g.clear();
      for (const c of Object.values(this.sim.cities)) {
        const x = c.nx * MAP_W;
        const y = c.ny * MAP_H;
        const color = c.owner === "republic" ? 2513285 : c.owner === "rebel" ? 12877086 : 9185316;
        const baseR = c.isCapital ? 72 : 54;
        const pulse = c.inkPulse * 24;
        g.fillStyle(color, c.owner === "republic" ? 0.16 : 0.11);
        g.fillCircle(x, y, baseR + pulse);
        g.fillStyle(color, 0.08);
        g.fillCircle(x + 14, y - 8, (baseR + pulse) * 0.72);
        g.fillCircle(x - 12, y + 10, (baseR + pulse) * 0.65);
      }
    }
    redrawRoutes() {
      const g = this.routesGfx;
      g.clear();
      const sel = this.sim.selectedCityId;
      const selCity = this.sim.cities[sel];
      for (const route of ROUTES) {
        const a = this.sim.cities[route.from];
        const b = this.sim.cities[route.to];
        if (!a || !b) continue;
        const ax = a.nx * MAP_W;
        const ay = a.ny * MAP_H;
        const bx = b.nx * MAP_W;
        const by = b.ny * MAP_H;
        const isReachable = selCity?.owner === "republic" && (route.from === sel || route.to === sel);
        let color = 6046248;
        let width = 3;
        if (route.terrain === "high_pass") {
          color = 3890040;
          width = 3.5;
        } else if (route.terrain === "cliff_shortcut") {
          color = 11032354;
          width = 3;
        } else if (route.terrain === "river") {
          color = 2846348;
          width = 3.2;
        }
        if (isReachable) {
          g.lineStyle(width + 5, 15054669, 0.34);
          g.beginPath();
          g.moveTo(ax, ay);
          g.lineTo(bx, by);
          g.strokePath();
        }
        const dist = Math.hypot(bx - ax, by - ay);
        const dashLen = route.terrain === "cliff_shortcut" ? 8 : 13;
        const gapLen = 8;
        const steps = Math.max(2, Math.floor(dist / (dashLen + gapLen)));
        g.lineStyle(isReachable ? width + 1.2 : width, color, isReachable ? 0.95 : 0.68);
        for (let i = 0; i < steps; i++) {
          const t0 = i * (dashLen + gapLen) / dist;
          const t1 = Math.min(1, t0 + dashLen / dist);
          g.beginPath();
          g.moveTo(import_phaser.default.Math.Linear(ax, bx, t0), import_phaser.default.Math.Linear(ay, by, t0));
          g.lineTo(import_phaser.default.Math.Linear(ax, bx, t1), import_phaser.default.Math.Linear(ay, by, t1));
          g.strokePath();
        }
      }
    }
    syncCities() {
      for (const [id, vis] of this.cityVisuals.entries()) {
        const state = this.sim.cities[id];
        if (!state) continue;
        const frameIdx = state.owner === "republic" ? 0 : state.owner === "royalist" ? 1 : 2;
        if (vis.sprite.frame.name !== String(frameIdx)) {
          vis.sprite.setFrame(frameIdx);
        }
        const isSelected = this.sim.selectedCityId === id;
        vis.selectionRing.setVisible(isSelected);
        if (isSelected) {
          const s = 1 + Math.sin(this.elapsed * 5) * 0.07;
          vis.selectionRing.setScale(s);
        }
        if (state.skirmishTimer > 0) {
          vis.sprite.x = Math.sin(this.elapsed * 42) * 3;
        } else {
          vis.sprite.x = 0;
        }
        vis.garrisonText.setText(`${Math.round(state.garrison)}`);
        vis.garrisonText.setColor(
          state.owner === "republic" ? "#1f3b5c" : state.owner === "rebel" ? "#9b5916" : "#8c2824"
        );
        vis.unrestArc.clear();
        if (state.owner === "republic") {
          const unrest = this.sim.regions[state.region].unrest;
          if (unrest > 20) {
            const frac = Math.min(1, unrest / 100);
            const arcColor = unrest >= 65 ? 11875370 : 13931560;
            vis.unrestArc.lineStyle(4, arcColor, 0.85);
            vis.unrestArc.beginPath();
            vis.unrestArc.arc(
              0,
              4,
              34,
              -Math.PI / 2,
              -Math.PI / 2 + Math.PI * 2 * frac,
              false
            );
            vis.unrestArc.strokePath();
          }
        }
      }
    }
    syncColumns() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const col of this.sim.columns) {
        activeIds.add(col.id);
        const a = this.sim.cities[col.from];
        const b = this.sim.cities[col.to];
        if (!a || !b) continue;
        const x = import_phaser.default.Math.Linear(a.nx * MAP_W, b.nx * MAP_W, col.progress);
        const y = import_phaser.default.Math.Linear(a.ny * MAP_H, b.ny * MAP_H, col.progress);
        let container = this.columnSprites.get(col.id);
        if (!container) {
          container = this.add.container(x, y).setDepth(18);
          const texKey = col.faction === "republic" ? "col_republic" : col.faction === "envoy" ? "col_envoy" : "col_royalist";
          const token = this.add.image(0, 0, texKey).setScale(0.21);
          const badgeBg = this.add.rectangle(0, 26, 40, 18, 2825490, 0.88).setStrokeStyle(1.2, 15054669, 0.9);
          const strengthTxt2 = this.add.text(0, 26, `${Math.round(col.strength)}`, {
            fontFamily: "SpectralAtlas, Georgia, serif",
            fontSize: "12px",
            fontStyle: "bold",
            color: "#fdf6e3"
          }).setOrigin(0.5);
          const alertRing2 = this.add.circle(0, 0, 30, 14042426, 0.22).setStrokeStyle(3, 16765286, 0.95).setVisible(false);
          container.add([alertRing2, token, badgeBg, strengthTxt2]);
          container.setData("strengthTxt", strengthTxt2);
          container.setData("alertRing", alertRing2);
          const hit = this.add.zone(0, 0, 62, 62).setInteractive({ useHandCursor: true });
          container.add(hit);
          hit.on("pointerup", () => {
            if (col.hazardHit && !col.braced) {
              this.sim.braceHazard();
            }
          });
          this.columnSprites.set(col.id, container);
        }
        const bob = Math.sin(this.elapsed * 8 + col.progress * 10) * 3.5;
        container.setPosition(x, y + bob);
        const strengthTxt = container.getData("strengthTxt");
        strengthTxt?.setText(`${Math.round(col.strength)}`);
        const alertRing = container.getData("alertRing");
        if (alertRing) {
          const threatened = col.hazardHit !== null && !col.braced;
          alertRing.setVisible(threatened);
          if (threatened) {
            alertRing.setScale(1 + Math.sin(this.elapsed * 10) * 0.14);
          }
        }
      }
      for (const [id, cont] of this.columnSprites.entries()) {
        if (!activeIds.has(id)) {
          cont.destroy();
          this.columnSprites.delete(id);
        }
      }
    }
    syncHazards() {
      const activeIds = /* @__PURE__ */ new Set();
      const frameMap = {
        blizzard: 0,
        flood: 1,
        cliff: 2
      };
      for (const haz of this.sim.hazards) {
        activeIds.add(haz.id);
        const route = ROUTES.find((r) => r.id === haz.routeId);
        if (!route) continue;
        const a = this.sim.cities[route.from];
        const b = this.sim.cities[route.to];
        if (!a || !b) continue;
        const mx = (a.nx + b.nx) * 0.5 * MAP_W;
        const my = (a.ny + b.ny) * 0.5 * MAP_H;
        let container = this.hazardSprites.get(haz.id);
        if (!container) {
          container = this.add.container(mx, my).setDepth(14);
          const icon = this.add.sprite(0, 0, "hazard_emblems", frameMap[haz.type]).setScale(0.18);
          container.add(icon);
          this.hazardSprites.set(haz.id, container);
        }
        const pulse = 1 + Math.sin(this.elapsed * 4.5) * 0.08;
        container.setScale(pulse);
      }
      for (const [id, cont] of this.hazardSprites.entries()) {
        if (!activeIds.has(id)) {
          cont.destroy();
          this.hazardSprites.delete(id);
        }
      }
    }
    updateEffects(dt) {
      const g = this.effectsGfx;
      g.clear();
      for (let i = this.inkBlooms.length - 1; i >= 0; i--) {
        const b = this.inkBlooms[i];
        b.radius += (b.maxRadius - b.radius) * Math.min(1, dt * 3.8);
        b.alpha -= dt * 0.28;
        if (b.alpha <= 0.01) {
          this.inkBlooms.splice(i, 1);
          continue;
        }
        g.fillStyle(b.color, b.alpha * 0.55);
        g.fillCircle(b.x, b.y, b.radius);
        for (let k = 0; k < 5; k++) {
          const ang = b.seed + Math.PI * 2 * k / 5;
          const ox = Math.cos(ang) * b.radius * 0.36;
          const oy = Math.sin(ang) * b.radius * 0.36;
          g.fillStyle(b.color, b.alpha * 0.35);
          g.fillCircle(b.x + ox, b.y + oy, b.radius * 0.62);
        }
        g.lineStyle(2.5, 15054669, b.alpha * 0.9);
        g.strokeCircle(b.x, b.y, b.radius * 0.92);
      }
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          this.sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.94;
        s.vy *= 0.94;
        const a = 1 - s.life / s.maxLife;
        g.fillStyle(s.color, a);
        g.fillCircle(s.x, s.y, s.size * a);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.elapsed += dt;
      this.sim.step(dt);
      this.redrawWashes();
      this.syncCities();
      this.syncColumns();
      this.syncHazards();
      this.updateEffects(dt);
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
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "peaks_gran_colombia_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load({
          bgm_andes: "assets/audio/bgm_andes.mp3",
          march: "assets/audio/sfx_march.wav",
          skirmish: "assets/audio/sfx_skirmish.wav",
          liberate: "assets/audio/sfx_liberate.wav",
          decree: "assets/audio/sfx_decree.wav",
          hazard: "assets/audio/sfx_hazard.wav",
          click: "assets/audio/sfx_click.wav",
          victory: "assets/audio/sfx_victory.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm_andes", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.audio.playSfx(key, {
        volume: opts?.volume ?? 0.72,
        jitter: opts?.jitter ?? 0.05
      });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/systems/CampaignSim.ts
  var CampaignSim = class extends eventemitter3_default {
    screen = "title";
    year = 1810;
    supply = 125;
    cohesion = 80;
    score = 0;
    paused = false;
    speed = 1;
    victory = false;
    endReason = "";
    federalBalance = 0;
    // positive = federal, negative = centralized
    supplyRateMult = 1;
    combatMult = 1;
    cities = {};
    regions = {};
    columns = [];
    hazards = [];
    selectedCityId = "caracas";
    pendingDecree = null;
    decreeIndex = 0;
    nextId = 1;
    hazardTimer = 8.5;
    royalistTimer = 16;
    stateEmitAccum = 0;
    rngState = 18100720;
    constructor() {
      super();
      this.reset("title");
    }
    rand() {
      let t = this.rngState += 1831565813;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    reset(targetScreen = "playing") {
      this.screen = targetScreen;
      this.year = 1810;
      this.supply = 125;
      this.cohesion = 80;
      this.score = 0;
      this.paused = false;
      this.speed = 1;
      this.victory = false;
      this.endReason = "";
      this.federalBalance = 0;
      this.supplyRateMult = 1;
      this.combatMult = 1;
      this.columns = [];
      this.hazards = [];
      this.selectedCityId = "caracas";
      this.pendingDecree = null;
      this.decreeIndex = 0;
      this.nextId = 1;
      this.hazardTimer = 7;
      this.royalistTimer = 18;
      this.rngState = 18100720;
      this.cities = {};
      for (const def of CITIES) {
        this.cities[def.id] = {
          ...def,
          owner: def.initialOwner,
          garrison: def.initialGarrison,
          skirmishTimer: 0,
          inkPulse: 0
        };
      }
      this.regions = {};
      for (const key of Object.keys(INITIAL_REGIONS)) {
        const r = INITIAL_REGIONS[key];
        this.regions[key] = {
          ...r,
          coalitions: { ...r.coalitions }
        };
      }
      this.cities.angostura.skirmishTimer = 2.6;
      const openingRoute = this.findRoute("caracas", "angostura");
      if (openingRoute) {
        this.columns.push({
          id: `col_${this.nextId++}`,
          faction: "republic",
          from: "caracas",
          to: "angostura",
          routeId: openingRoute.id,
          progress: 0.35,
          duration: openingRoute.travelTime,
          strength: 46,
          supply: 100,
          maxSupply: 100,
          hazardHit: null,
          braced: false
        });
      }
      const pisba = ROUTES.find((r) => r.id === "angostura-tunja");
      if (pisba) {
        this.hazards.push({
          id: `haz_${this.nextId++}`,
          routeId: pisba.id,
          type: "blizzard",
          remaining: 18,
          duration: 18
        });
      }
      this.emit("state_change");
    }
    startCampaign() {
      if (this.screen === "playing") return;
      this.reset("playing");
      this.emit("toast", "1810: Frontline vanguard engages in the Orinoco valley!");
    }
    setPaused(p) {
      this.paused = p;
      this.emit("state_change");
    }
    setSpeed(s) {
      this.speed = s;
      this.paused = false;
      this.emit("state_change");
    }
    selectCity(id) {
      if (!this.cities[id]) return;
      this.selectedCityId = id;
      this.emit("state_change");
    }
    getConnectedRoutes(cityId) {
      return ROUTES.filter((r) => r.from === cityId || r.to === cityId);
    }
    findRoute(a, b) {
      return ROUTES.find(
        (r) => r.from === a && r.to === b || r.from === b && r.to === a
      );
    }
    dispatchColumn(from, to) {
      if (this.screen !== "playing") return false;
      const origin = this.cities[from];
      const dest = this.cities[to];
      const route = this.findRoute(from, to);
      if (!origin || !dest || !route) return false;
      if (origin.owner !== "republic") return false;
      if (origin.garrison < 18) {
        this.emit("toast", `${origin.name} garrison is too low to march.`);
        return false;
      }
      const region = this.regions[origin.region];
      const effectiveCost = region.coalitions.indigenous ? Math.round(route.supplyCost * 0.78) : route.supplyCost;
      if (this.supply < effectiveCost) {
        this.emit("toast", `Need ${effectiveCost} Supply to cross ${route.name}.`);
        return false;
      }
      this.supply -= effectiveCost;
      const sendStrength = Math.max(16, Math.round(origin.garrison * 0.62));
      origin.garrison = Math.max(12, origin.garrison - Math.round(sendStrength * 0.55));
      const mestizoBonus = region.coalitions.mestizo ? 1.18 : 1;
      const finalStrength = Math.round(sendStrength * this.combatMult * mestizoBonus);
      const duration = route.terrain === "cliff_shortcut" ? route.travelTime * 0.88 : route.travelTime;
      const column = {
        id: `col_${this.nextId++}`,
        faction: "republic",
        from,
        to,
        routeId: route.id,
        progress: 0,
        duration,
        strength: finalStrength,
        supply: 100,
        maxSupply: 100,
        hazardHit: null,
        braced: false
      };
      this.columns.push(column);
      this.emit("march", { column });
      this.emit("toast", `Column dispatched along ${route.name} to ${dest.name}.`);
      this.emit("state_change");
      return true;
    }
    rallyCoalition(regionId, type) {
      if (this.screen !== "playing") return false;
      const region = this.regions[regionId];
      if (!region || region.coalitions[type]) return false;
      const hasCity = Object.values(this.cities).some(
        (c) => c.region === regionId && c.owner === "republic"
      );
      if (!hasCity) {
        this.emit("toast", `Liberate a city in ${region.name} first.`);
        return false;
      }
      const cost = COALITION_COSTS[type];
      if (this.supply < cost) {
        this.emit("toast", `Need ${cost} Supply to rally ${type} coalition.`);
        return false;
      }
      this.supply -= cost;
      region.coalitions[type] = true;
      region.unrest = Math.max(0, region.unrest - 16);
      this.cohesion = Math.min(100, this.cohesion + 5);
      this.score += 180;
      const repCity = Object.values(this.cities).find(
        (c) => c.region === regionId && c.owner === "republic"
      );
      if (repCity) {
        repCity.inkPulse = 1;
        this.emit("envoy", {
          region: regionId,
          cityId: repCity.id,
          nx: repCity.nx,
          ny: repCity.ny
        });
      }
      const labels = {
        creole: "Creole Assembly (+Supply)",
        mestizo: "Mestizo Militia (+Combat)",
        indigenous: "Indigenous Guides (-Mountain Attrition)"
      };
      this.emit("toast", `${region.name}: ${labels[type]} rallied!`);
      this.emit("state_change");
      return true;
    }
    sendEnvoy(regionId) {
      if (this.screen !== "playing") return false;
      const region = this.regions[regionId];
      if (!region || region.envoyCooldown > 0) return false;
      if (this.supply < ENVOY_COST) {
        this.emit("toast", `Need ${ENVOY_COST} Supply to dispatch a diplomatic envoy.`);
        return false;
      }
      this.supply -= ENVOY_COST;
      region.envoyCooldown = 14;
      region.unrest = Math.max(0, region.unrest - 26);
      this.cohesion = Math.min(100, this.cohesion + 6);
      this.score += 120;
      const rebelCity = Object.values(this.cities).find(
        (c) => c.region === regionId && c.owner === "rebel"
      );
      if (rebelCity) {
        rebelCity.owner = "republic";
        rebelCity.garrison = Math.max(30, rebelCity.garrison);
        rebelCity.inkPulse = 1;
        this.emit("liberate", {
          cityId: rebelCity.id,
          region: regionId,
          nx: rebelCity.nx,
          ny: rebelCity.ny
        });
        this.emit("toast", `Envoy negotiated peace in ${rebelCity.name}!`);
      } else {
        const targetCity = Object.values(this.cities).find(
          (c) => c.region === regionId && c.owner === "republic"
        ) ?? Object.values(this.cities).find((c) => c.region === regionId);
        if (targetCity) {
          targetCity.inkPulse = 1;
          this.emit("envoy", {
            region: regionId,
            cityId: targetCity.id,
            nx: targetCity.nx,
            ny: targetCity.ny
          });
        }
        this.emit("toast", `Diplomatic envoy calms ${region.name} (-26 Unrest).`);
      }
      this.emit("state_change");
      return true;
    }
    getThreatenedColumn() {
      return this.columns.find(
        (c) => c.faction === "republic" && c.hazardHit !== null && !c.braced
      );
    }
    braceHazard() {
      if (this.screen !== "playing") return false;
      const col = this.getThreatenedColumn();
      if (!col) return false;
      if (this.supply < BRACE_HAZARD_COST) {
        this.emit("toast", `Need ${BRACE_HAZARD_COST} Supply to guide column.`);
        return false;
      }
      this.supply -= BRACE_HAZARD_COST;
      col.braced = true;
      col.hazardHit = null;
      col.supply = Math.min(col.maxSupply, col.supply + 30);
      this.score += 90;
      this.emit("brace", { columnId: col.id });
      this.emit("toast", "Mountain guides shielded the column from attrition!");
      this.emit("state_change");
      return true;
    }
    chooseDecree(choice) {
      if (!this.pendingDecree) return false;
      const decree = this.pendingDecree;
      const opt = choice === "federal" ? decree.federal : decree.centralized;
      this.cohesion = Math.max(0, Math.min(100, this.cohesion + opt.cohesionDelta));
      this.supply = Math.max(0, this.supply + opt.supplyDelta);
      this.supplyRateMult = Math.max(0.65, this.supplyRateMult + opt.supplyRateBonus);
      this.combatMult = Math.max(0.8, this.combatMult + opt.combatBonus);
      this.federalBalance += opt.federalShift;
      for (const r of Object.values(this.regions)) {
        const scaledDelta = opt.unrestDelta > 0 ? Math.round(opt.unrestDelta * r.mountainIsolation) : opt.unrestDelta;
        r.unrest = Math.max(0, Math.min(100, r.unrest + scaledDelta));
      }
      for (const c of Object.values(this.cities)) {
        if (c.owner === "republic") {
          c.inkPulse = 1;
        }
      }
      this.score += 250;
      this.pendingDecree = null;
      this.paused = false;
      this.emit("decree_signed", { choice, title: opt.title });
      this.emit("toast", `Signed: ${opt.title}`);
      this.emit("state_change");
      return true;
    }
    step(rawDt) {
      if (this.screen !== "playing" || this.paused || this.pendingDecree) return;
      const dt = Math.min(rawDt, 0.1) * this.speed;
      this.year += dt * 0.062;
      let supplyPerSec = 0;
      let liberatedCount = 0;
      for (const city of Object.values(this.cities)) {
        if (city.skirmishTimer > 0) {
          city.skirmishTimer = Math.max(0, city.skirmishTimer - dt);
        }
        if (city.inkPulse > 0) {
          city.inkPulse = Math.max(0, city.inkPulse - dt * 0.65);
        }
        if (city.owner === "republic") {
          liberatedCount++;
          const reg = this.regions[city.region];
          const creoleBonus = reg.coalitions.creole ? 1.35 : 1;
          const isolationPenalty = this.federalBalance < 0 ? 1 / (1 + reg.mountainIsolation * 0.14) : 1;
          supplyPerSec += city.supplyYield * 0.44 * creoleBonus * isolationPenalty;
          if (city.garrison < 75) {
            city.garrison = Math.min(75, city.garrison + dt * 2.4);
          }
        } else if (city.owner === "royalist") {
          if (city.garrison < city.initialGarrison) {
            city.garrison = Math.min(city.initialGarrison, city.garrison + dt * 0.85);
          }
        }
      }
      this.supply = Math.min(450, this.supply + supplyPerSec * this.supplyRateMult * dt);
      let highUnrestRegions = 0;
      for (const region of Object.values(this.regions)) {
        if (region.envoyCooldown > 0) {
          region.envoyCooldown = Math.max(0, region.envoyCooldown - dt);
        }
        const holdsRegion = Object.values(this.cities).some(
          (c) => c.region === region.id && c.owner === "republic"
        );
        if (!holdsRegion) continue;
        const coalitionCount = (region.coalitions.creole ? 1 : 0) + (region.coalitions.mestizo ? 1 : 0) + (region.coalitions.indigenous ? 1 : 0);
        const centralPressure = this.federalBalance < 0 ? Math.abs(this.federalBalance) * 0.55 : -this.federalBalance * 0.25;
        const unrestRate = (region.mountainIsolation * 0.65 + centralPressure - coalitionCount * 0.45) * dt;
        region.unrest = Math.max(0, Math.min(100, region.unrest + unrestRate));
        if (region.unrest >= 65) {
          highUnrestRegions++;
        }
        if (region.unrest >= 92) {
          const candidate = Object.values(this.cities).find(
            (c) => c.region === region.id && c.owner === "republic" && c.id !== "caracas"
          );
          if (candidate) {
            candidate.owner = "rebel";
            candidate.garrison = 36;
            candidate.skirmishTimer = 2;
            region.unrest = 64;
            this.cohesion = Math.max(0, this.cohesion - 10);
            this.emit("uprising", { cityId: candidate.id, region: region.id });
            this.emit(
              "toast",
              `Rival General Uprising in ${candidate.name}! Send an Envoy or Column!`
            );
          }
        }
      }
      if (highUnrestRegions > 0) {
        this.cohesion = Math.max(0, this.cohesion - highUnrestRegions * 1.15 * dt);
      } else if (this.cohesion < 92) {
        this.cohesion = Math.min(92, this.cohesion + 0.45 * dt);
      }
      this.hazardTimer -= dt;
      if (this.hazardTimer <= 0) {
        this.hazardTimer = 11 + this.rand() * 8;
        if (this.hazards.length < 3) {
          const idx = Math.floor(this.rand() * ROUTES.length);
          const route = ROUTES[idx];
          const exists = this.hazards.some((h) => h.routeId === route.id);
          if (!exists) {
            const hazard = {
              id: `haz_${this.nextId++}`,
              routeId: route.id,
              type: route.hazardRisk,
              remaining: 16,
              duration: 16
            };
            this.hazards.push(hazard);
            this.emit("hazard", { hazard, route });
          }
        }
      }
      for (let i = this.hazards.length - 1; i >= 0; i--) {
        this.hazards[i].remaining -= dt;
        if (this.hazards[i].remaining <= 0) {
          this.hazards.splice(i, 1);
        }
      }
      this.royalistTimer -= dt;
      if (this.royalistTimer <= 0) {
        this.royalistTimer = 22 + this.rand() * 10;
        this.tryRoyalistCounterMarch();
      }
      for (let i = this.columns.length - 1; i >= 0; i--) {
        const col = this.columns[i];
        const activeHaz = this.hazards.find((h) => h.routeId === col.routeId);
        const route = ROUTES.find((r) => r.id === col.routeId);
        if (col.faction === "republic" && activeHaz && !col.braced) {
          const originRegion = this.regions[this.cities[col.from].region];
          const guided = originRegion.coalitions.indigenous || this.federalBalance >= 2;
          if (!col.hazardHit) {
            col.hazardHit = activeHaz.type;
            const hazNames = {
              blizzard: "Andean Blizzard",
              flood: "Flooded River",
              cliff: "Cliff Rockslide"
            };
            this.emit(
              "toast",
              `${hazNames[activeHaz.type]} on ${route?.name ?? "mountain pass"}! Click Guide to shield column.`
            );
          }
          const attrition = guided ? 2.2 : 5.5;
          col.supply = Math.max(10, col.supply - attrition * dt * 2.2);
          col.strength = Math.max(10, col.strength - attrition * dt * 0.75);
        } else if (!activeHaz) {
          col.hazardHit = null;
        }
        const slowFactor = col.hazardHit && !col.braced ? 0.62 : 1;
        col.progress += dt * slowFactor / col.duration;
        if (col.progress >= 1) {
          this.resolveColumnArrival(col);
          this.columns.splice(i, 1);
        }
      }
      if (this.decreeIndex < DECREES.length && this.year >= DECREES[this.decreeIndex].year) {
        this.pendingDecree = DECREES[this.decreeIndex];
        this.decreeIndex++;
        this.paused = true;
        this.emit("decree_ready", { decree: this.pendingDecree });
        this.emit("state_change");
        return;
      }
      if (liberatedCount === CITIES.length && this.cohesion >= 40) {
        this.endGame(
          true,
          "From Caracas across the P\xE1ramo de Pisba to Lima, your coalitions and constitutional charter united Gran Colombia!"
        );
        return;
      }
      if (this.cohesion <= 0) {
        this.endGame(
          false,
          "Regional unrest and mountain transport barriers fractured Gran Colombia into separate republics."
        );
        return;
      }
      if (liberatedCount === 0) {
        this.endGame(
          false,
          "All liberation strongholds have fallen to royalist garrisons."
        );
        return;
      }
      if (this.year >= 1830) {
        if (liberatedCount >= 7 && this.cohesion >= 45) {
          this.endGame(
            true,
            "By 1830, a resilient Andean federation endures across the liberated cordilleras!"
          );
        } else {
          this.endGame(
            false,
            "By 1830, the independence campaign stalled before uniting and stabilizing the Andean republics."
          );
        }
        return;
      }
      this.stateEmitAccum += dt;
      if (this.stateEmitAccum >= 0.2) {
        this.stateEmitAccum = 0;
        this.emit("state_change");
      }
    }
    tryRoyalistCounterMarch() {
      const royalistCities = Object.values(this.cities).filter(
        (c) => c.owner === "royalist" && c.garrison >= 45
      );
      if (royalistCities.length === 0) return;
      const candidates = [];
      for (const rc of royalistCities) {
        for (const route of this.getConnectedRoutes(rc.id)) {
          const otherId = route.from === rc.id ? route.to : route.from;
          const other = this.cities[otherId];
          if (other.owner === "republic") {
            candidates.push({ from: rc, to: other, route });
          }
        }
      }
      if (candidates.length === 0) return;
      const pick = candidates[Math.floor(this.rand() * candidates.length)];
      const send = Math.round(pick.from.garrison * 0.45);
      pick.from.garrison = Math.max(20, pick.from.garrison - Math.round(send * 0.4));
      const col = {
        id: `col_${this.nextId++}`,
        faction: "royalist",
        from: pick.from.id,
        to: pick.to.id,
        routeId: pick.route.id,
        progress: 0,
        duration: pick.route.travelTime * 1.25,
        strength: send,
        supply: 100,
        maxSupply: 100,
        hazardHit: null,
        braced: false
      };
      this.columns.push(col);
      this.emit("toast", `Royalist column advancing from ${pick.from.name} toward ${pick.to.name}!`);
    }
    resolveColumnArrival(col) {
      const dest = this.cities[col.to];
      if (!dest) return;
      const route = ROUTES.find((r) => r.id === col.routeId);
      const shortcutSurprise = col.faction === "republic" && route?.terrain === "cliff_shortcut" ? 1.15 : 1;
      if (col.faction === "republic") {
        if (dest.owner === "republic") {
          dest.garrison = Math.min(95, dest.garrison + Math.round(col.strength * 0.85));
          dest.inkPulse = 0.6;
          this.emit("toast", `Reinforcements arrived at ${dest.name}.`);
        } else {
          const attackPower = col.strength * shortcutSurprise;
          dest.skirmishTimer = 2.4;
          if (attackPower >= dest.garrison) {
            const remaining = Math.max(22, Math.round(attackPower - dest.garrison * 0.55));
            dest.owner = "republic";
            dest.garrison = remaining;
            dest.inkPulse = 1;
            this.score += dest.isCapital ? 450 : 280;
            this.cohesion = Math.min(100, this.cohesion + 4);
            this.supply = Math.min(450, this.supply + 20);
            this.emit("skirmish", { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: true });
            this.emit("liberate", {
              cityId: dest.id,
              region: dest.region,
              nx: dest.nx,
              ny: dest.ny
            });
            this.emit("toast", `${dest.name} liberated! Regional assembly seat secured.`);
          } else {
            dest.garrison = Math.max(10, Math.round(dest.garrison - attackPower * 0.72));
            this.emit("skirmish", { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: false });
            this.emit(
              "toast",
              `Skirmish at ${dest.name} weakened enemy garrison to ${Math.round(dest.garrison)}!`
            );
          }
        }
      } else if (col.faction === "royalist") {
        if (dest.owner === "royalist") {
          dest.garrison = Math.min(90, dest.garrison + Math.round(col.strength * 0.7));
        } else {
          dest.skirmishTimer = 2.2;
          if (col.strength > dest.garrison) {
            dest.owner = "royalist";
            dest.garrison = Math.max(24, Math.round(col.strength - dest.garrison * 0.5));
            this.cohesion = Math.max(0, this.cohesion - 7);
            this.emit("skirmish", { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: false });
            this.emit("toast", `Royalists recaptured ${dest.name}!`);
          } else {
            dest.garrison = Math.max(14, Math.round(dest.garrison - col.strength * 0.6));
            this.score += 110;
            this.emit("skirmish", { cityId: dest.id, nx: dest.nx, ny: dest.ny, won: true });
            this.emit("toast", `${dest.name} repelled a royalist assault!`);
          }
        }
      }
      this.emit("state_change");
    }
    endGame(victory, reason) {
      this.screen = "gameover";
      this.victory = victory;
      this.endReason = reason;
      this.paused = true;
      if (victory) {
        this.score += Math.round(this.cohesion * 15);
      }
      this.emit("gameover", { victory, reason });
      this.emit("state_change");
    }
    getSnapshot() {
      const liberatedCount = Object.values(this.cities).filter(
        (c) => c.owner === "republic"
      ).length;
      const sel = this.cities[this.selectedCityId] ?? this.cities.caracas;
      return {
        screen: this.screen,
        year: Math.floor(this.year),
        supply: Math.round(this.supply),
        cohesion: Math.round(this.cohesion),
        score: Math.round(this.score),
        lives: Math.max(0, Math.ceil(this.cohesion / 25)),
        liberatedCount,
        totalCities: CITIES.length,
        paused: this.paused,
        speed: this.speed,
        victory: this.victory,
        endReason: this.endReason,
        federalBalance: this.federalBalance,
        selectedCityId: this.selectedCityId,
        pendingDecree: this.pendingDecree,
        activeHazardCount: this.hazards.length,
        columnCount: this.columns.length,
        player: {
          x: Math.round(sel.nx * 2048),
          y: Math.round(sel.ny * 1024),
          city: sel.id
        }
      };
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    hudTop;
    hudBottom;
    directiveBanner;
    elYear;
    elSupply;
    elCohesion;
    elCohesionBar;
    elCities;
    btnPause;
    btnSpeed1;
    btnSpeed2;
    btnMute;
    drawerCityName;
    drawerCityStatus;
    drawerMetrics;
    drawerMarchLabel;
    drawerMarchActions;
    drawerRegionActions;
    btnBrace;
    btnCongress;
    titleModal;
    btnStart;
    titleHint;
    decreeModal;
    decreeYearLabel;
    decreeTitle;
    decreePrompt;
    decreeFedTitle;
    decreeFedDesc;
    decreeFedEffects;
    decreeCenTitle;
    decreeCenDesc;
    decreeCenEffects;
    btnChooseFederal;
    btnChooseCentralized;
    gameoverModal;
    gameoverCrest;
    gameoverSubtitle;
    gameoverTitle;
    gameoverBody;
    endYear;
    endCities;
    endCohesion;
    endScore;
    btnRestart;
    toastStack;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.hudTop = document.getElementById("hud-top");
      this.hudBottom = document.getElementById("hud-bottom");
      this.directiveBanner = document.getElementById("directive-banner");
      this.elYear = document.getElementById("hud-year");
      this.elSupply = document.getElementById("hud-supply");
      this.elCohesion = document.getElementById("hud-cohesion");
      this.elCohesionBar = document.getElementById("hud-cohesion-bar");
      this.elCities = document.getElementById("hud-cities");
      this.btnPause = document.getElementById("btn-pause");
      this.btnSpeed1 = document.getElementById("btn-speed-1");
      this.btnSpeed2 = document.getElementById("btn-speed-2");
      this.btnMute = document.getElementById("btn-mute");
      this.drawerCityName = document.getElementById("drawer-city-name");
      this.drawerCityStatus = document.getElementById("drawer-city-status");
      this.drawerMetrics = document.getElementById("drawer-metrics");
      this.drawerMarchLabel = document.getElementById("drawer-march-label");
      this.drawerMarchActions = document.getElementById("drawer-march-actions");
      this.drawerRegionActions = document.getElementById("drawer-region-actions");
      this.btnBrace = document.getElementById("btn-brace-hazard");
      this.btnCongress = document.getElementById("btn-congress");
      this.titleModal = document.getElementById("title-modal");
      this.btnStart = document.getElementById("btn-start-game");
      this.titleHint = document.getElementById("title-control-hint");
      this.decreeModal = document.getElementById("decree-modal");
      this.decreeYearLabel = document.getElementById("decree-year-label");
      this.decreeTitle = document.getElementById("decree-title");
      this.decreePrompt = document.getElementById("decree-prompt");
      this.decreeFedTitle = document.getElementById("decree-fed-title");
      this.decreeFedDesc = document.getElementById("decree-fed-desc");
      this.decreeFedEffects = document.getElementById("decree-fed-effects");
      this.decreeCenTitle = document.getElementById("decree-cen-title");
      this.decreeCenDesc = document.getElementById("decree-cen-desc");
      this.decreeCenEffects = document.getElementById("decree-cen-effects");
      this.btnChooseFederal = document.getElementById("btn-choose-federal");
      this.btnChooseCentralized = document.getElementById("btn-choose-centralized");
      this.gameoverModal = document.getElementById("gameover-modal");
      this.gameoverCrest = document.getElementById("gameover-crest");
      this.gameoverSubtitle = document.getElementById("gameover-subtitle");
      this.gameoverTitle = document.getElementById("gameover-title");
      this.gameoverBody = document.getElementById("gameover-body");
      this.endYear = document.getElementById("end-year");
      this.endCities = document.getElementById("end-cities");
      this.endCohesion = document.getElementById("end-cohesion");
      this.endScore = document.getElementById("end-score");
      this.btnRestart = document.getElementById("btn-restart-game");
      this.toastStack = document.getElementById("toast-stack");
      this.setupControlHints();
      this.bindControls();
      this.bindSimEvents();
      this.render();
    }
    setupControlHints() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      this.titleHint.textContent = isCoarse ? "Tap cities to dispatch columns \u2022 Drag to pan map \u2022 Sign constitutional decrees" : "Click cities to dispatch columns \u2022 Drag to pan \u2022 Press Space to brace hazards \u2022 P to pause";
    }
    bindControls() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("decree", { volume: 0.6 });
        this.sim.startCampaign();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("decree", { volume: 0.6 });
        this.sim.reset("playing");
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.playSfx("click", { volume: 0.45 });
        this.sim.setPaused(!this.sim.paused);
      });
      this.btnSpeed1.addEventListener("click", () => {
        this.audio.playSfx("click", { volume: 0.45 });
        this.sim.setSpeed(1);
      });
      this.btnSpeed2.addEventListener("click", () => {
        this.audio.playSfx("click", { volume: 0.45 });
        this.sim.setSpeed(2);
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound";
      });
      this.btnBrace.addEventListener("click", () => {
        this.sim.braceHazard();
      });
      this.btnCongress.addEventListener("click", () => {
        if (this.sim.pendingDecree) {
          this.audio.playSfx("click", { volume: 0.5 });
          this.openDecreeModal(this.sim.pendingDecree);
        }
      });
      this.btnChooseFederal.addEventListener("click", () => {
        this.decreeModal.classList.add("hidden");
        this.sim.chooseDecree("federal");
      });
      this.btnChooseCentralized.addEventListener("click", () => {
        this.decreeModal.classList.add("hidden");
        this.sim.chooseDecree("centralized");
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.code === "KeyP") {
          this.sim.setPaused(!this.sim.paused);
        } else if (e.code === "Space") {
          if (this.sim.getThreatenedColumn()) {
            e.preventDefault();
            this.sim.braceHazard();
          }
        }
      });
    }
    bindSimEvents() {
      this.sim.on("state_change", () => this.render());
      this.sim.on("toast", (msg) => this.pushToast(msg));
      this.sim.on("decree_ready", ({ decree }) => {
        this.audio.playSfx("decree", { volume: 0.65 });
        this.openDecreeModal(decree);
      });
    }
    openDecreeModal(decree) {
      this.decreeYearLabel.textContent = `Constitutional Congress \u2022 ${decree.year}`;
      this.decreeTitle.textContent = decree.title;
      this.decreePrompt.textContent = decree.prompt;
      this.decreeFedTitle.textContent = `Federal: ${decree.federal.title}`;
      this.decreeFedDesc.textContent = decree.federal.description;
      this.decreeFedEffects.textContent = decree.federal.effectsSummary;
      this.decreeCenTitle.textContent = `Centralized: ${decree.centralized.title}`;
      this.decreeCenDesc.textContent = decree.centralized.description;
      this.decreeCenEffects.textContent = decree.centralized.effectsSummary;
      this.decreeModal.classList.remove("hidden");
    }
    pushToast(message) {
      const el = document.createElement("div");
      el.className = "toast-item";
      el.textContent = message;
      this.toastStack.appendChild(el);
      while (this.toastStack.children.length > 3) {
        this.toastStack.firstChild?.remove();
      }
      window.setTimeout(() => {
        el.remove();
      }, 4400);
    }
    render() {
      const snap = this.sim.getSnapshot();
      const isTitle = snap.screen === "title";
      const isPlaying = snap.screen === "playing";
      const isGameOver = snap.screen === "gameover";
      this.titleModal.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", !isPlaying);
      this.hudBottom.classList.toggle("hidden", !isPlaying);
      this.directiveBanner.classList.toggle("hidden", !isPlaying);
      this.gameoverModal.classList.toggle("hidden", !isGameOver);
      if (isGameOver) {
        this.decreeModal.classList.add("hidden");
        this.gameoverCrest.textContent = snap.victory ? "\u2600" : "\u2691";
        this.gameoverSubtitle.textContent = snap.victory ? "Constitutional Victory" : "Republic Fragmented";
        this.gameoverTitle.textContent = snap.victory ? "Gran Colombia United!" : "The Union Fractured";
        this.gameoverBody.textContent = snap.endReason;
        this.endYear.textContent = `${snap.year}`;
        this.endCities.textContent = `${snap.liberatedCount} / ${snap.totalCities}`;
        this.endCohesion.textContent = `${snap.cohesion}%`;
        this.endScore.textContent = `${snap.score}`;
        return;
      }
      if (!isPlaying) return;
      this.elYear.textContent = `${snap.year}`;
      this.elSupply.textContent = `${snap.supply}`;
      this.elCohesion.textContent = `${snap.cohesion}%`;
      this.elCohesionBar.style.width = `${snap.cohesion}%`;
      this.elCohesionBar.style.background = snap.cohesion >= 55 ? "linear-gradient(90deg, #b88424, #2d6a4f)" : snap.cohesion >= 30 ? "linear-gradient(90deg, #c77d1e, #d4a328)" : "linear-gradient(90deg, #8c2824, #c0392b)";
      this.elCities.textContent = `${snap.liberatedCount} / ${snap.totalCities}`;
      this.btnPause.textContent = snap.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnSpeed1.classList.toggle("active", !snap.paused && snap.speed === 1);
      this.btnSpeed2.classList.toggle("active", !snap.paused && snap.speed === 2);
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Sound";
      const threatenedCol = this.sim.getThreatenedColumn();
      if (snap.pendingDecree) {
        this.directiveBanner.textContent = `Congress Convened (${snap.pendingDecree.year})! Sign a Federal or Centralized decree.`;
      } else if (threatenedCol) {
        this.directiveBanner.textContent = `Andean Hazard! Click "Guide Through Hazard" (-${BRACE_HAZARD_COST} Supply) to shield column.`;
      } else if (snap.liberatedCount === 1) {
        this.directiveBanner.textContent = "Frontline Skirmish! Vanguard marches on Angostura \u2014 dispatch columns or rally coalitions.";
      } else if (snap.cohesion < 45) {
        this.directiveBanner.textContent = "Union Cohesion falling! Rally coalitions or send Diplomatic Envoys to calm unrest.";
      } else {
        this.directiveBanner.textContent = "Unite all 9 Andean seats from Caracas to Lima while preserving Gran Colombia.";
      }
      this.btnBrace.classList.toggle("hidden", !threatenedCol);
      this.btnBrace.disabled = snap.supply < BRACE_HAZARD_COST;
      const hasDecree = Boolean(snap.pendingDecree);
      this.btnCongress.classList.toggle("hidden", !hasDecree);
      this.btnCongress.classList.toggle("pulse", hasDecree);
      const city = this.sim.cities[snap.selectedCityId];
      const region = this.sim.regions[city.region];
      this.drawerCityName.textContent = city.name;
      this.drawerCityStatus.textContent = city.owner === "republic" ? "Republic Seat" : city.owner === "rebel" ? "Rival Uprising" : "Royalist Held";
      this.drawerCityStatus.className = "drawer-sub " + (city.owner === "republic" ? "" : city.owner === "rebel" ? "contested" : "royalist");
      this.drawerMetrics.innerHTML = `
      <span>Region: <strong>${region.name}</strong></span>
      <span>Garrison: <strong>${Math.round(city.garrison)}</strong></span>
      <span>Unrest: <strong>${Math.round(region.unrest)}%</strong></span>
    `;
      this.drawerMarchActions.innerHTML = "";
      const routes = this.sim.getConnectedRoutes(city.id);
      if (city.owner === "republic") {
        this.drawerMarchLabel.textContent = "Dispatch Column Along Andean Pass";
        for (const route of routes) {
          const destId = route.from === city.id ? route.to : route.from;
          const dest = this.sim.cities[destId];
          const cost = region.coalitions.indigenous ? Math.round(route.supplyCost * 0.78) : route.supplyCost;
          const btn = document.createElement("button");
          btn.className = "btn-atlas " + (dest.owner === "republic" ? "" : "primary");
          const tag = route.terrain === "cliff_shortcut" ? " \u26A1" : route.terrain === "high_pass" ? " \u2744" : "";
          btn.textContent = `\u2192 ${dest.name}${tag} (${cost})`;
          btn.disabled = snap.supply < cost || city.garrison < 18;
          btn.addEventListener("click", () => {
            if (this.sim.dispatchColumn(city.id, destId)) {
              this.audio.playSfx("march");
            }
          });
          this.drawerMarchActions.appendChild(btn);
        }
      } else {
        this.drawerMarchLabel.textContent = "Select a Republic city to march here";
        const hint = document.createElement("span");
        hint.style.fontSize = "13px";
        hint.style.color = "#5b4330";
        hint.textContent = city.owner === "rebel" ? "Send an Envoy below or march a column to restore unity." : "Click Caracas or another liberated city to launch an assault.";
        this.drawerMarchActions.appendChild(hint);
      }
      this.drawerRegionActions.innerHTML = "";
      const coalitionDefs = [
        { type: "creole", label: "Creole" },
        { type: "mestizo", label: "Mestizo" },
        { type: "indigenous", label: "Indigenous" }
      ];
      const holdsRegion = Object.values(this.sim.cities).some(
        (c) => c.region === region.id && c.owner === "republic"
      );
      for (const cdef of coalitionDefs) {
        const btn = document.createElement("button");
        const active = region.coalitions[cdef.type];
        const cost = COALITION_COSTS[cdef.type];
        btn.className = "btn-atlas" + (active ? " active" : "");
        btn.textContent = active ? `\u2713 ${cdef.label}` : `${cdef.label} (${cost})`;
        btn.disabled = active || !holdsRegion || snap.supply < cost;
        btn.addEventListener("click", () => {
          this.sim.rallyCoalition(region.id, cdef.type);
        });
        this.drawerRegionActions.appendChild(btn);
      }
      const envoyBtn = document.createElement("button");
      envoyBtn.className = "btn-atlas";
      const cd = Math.ceil(region.envoyCooldown);
      envoyBtn.textContent = cd > 0 ? `Envoy (${cd}s)` : `Send Envoy (${ENVOY_COST})`;
      envoyBtn.disabled = cd > 0 || snap.supply < ENVOY_COST;
      envoyBtn.addEventListener("click", () => {
        this.sim.sendEnvoy(region.id);
      });
      this.drawerRegionActions.appendChild(envoyBtn);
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
    const sim = new CampaignSim();
    const audio = new AudioSystem();
    void audio.preload();
    new HudController(sim, audio);
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#1b2833",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [AtlasScene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.scene.start("AtlasScene", { sim, audio });
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.setPaused(true);
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startCampaign() {
        audio.unlockAndStartBgm();
        sim.startCampaign();
      },
      restartCampaign() {
        sim.reset("playing");
      },
      selectCity(id) {
        sim.selectCity(id);
      },
      dispatchColumn(from, to) {
        return sim.dispatchColumn(from, to);
      },
      rallyCoalition(region, type) {
        return sim.rallyCoalition(region, type);
      },
      sendEnvoy(region) {
        return sim.sendEnvoy(region);
      },
      braceHazard() {
        return sim.braceHazard();
      },
      chooseDecree(choice) {
        return sim.chooseDecree(choice);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVhqZEhKTy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0F0bGFzU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvY2FtcGFpZ25EYXRhLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvc3lzdGVtcy9BdWRpb1N5c3RlbS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zeXN0ZW1zL0NhbXBhaWduU2ltLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBBdGxhc1NjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQXRsYXNTY2VuZSc7XG5pbXBvcnQgeyBBdWRpb1N5c3RlbSB9IGZyb20gJy4vc3lzdGVtcy9BdWRpb1N5c3RlbSc7XG5pbXBvcnQgeyBDYW1wYWlnblNpbSB9IGZyb20gJy4vc3lzdGVtcy9DYW1wYWlnblNpbSc7XG5pbXBvcnQgeyBDaXR5SWQsIENvYWxpdGlvblR5cGUsIFJlZ2lvbklkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCB3aXRoIGZhbGxiYWNrIHNlcmlmIGlmIGZvbnQgbG9hZGluZyBmYWlsc1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBDYW1wYWlnblNpbSgpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpb1N5c3RlbSgpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcblxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYjI4MzMnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbQXRsYXNTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuICBwaGFzZXJHYW1lLnNjZW5lLnN0YXJ0KCdBdGxhc1NjZW5lJywgeyBzaW0sIGF1ZGlvIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBwaGFzZXJHYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgYXV0b21hdGVkIHZlcmlmaWNhdGlvbiAmIHBsYXl0ZXN0aW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRDYW1wYWlnbigpIHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0uc3RhcnRDYW1wYWlnbigpO1xuICAgIH0sXG4gICAgcmVzdGFydENhbXBhaWduKCkge1xuICAgICAgc2ltLnJlc2V0KCdwbGF5aW5nJyk7XG4gICAgfSxcbiAgICBzZWxlY3RDaXR5KGlkOiBDaXR5SWQpIHtcbiAgICAgIHNpbS5zZWxlY3RDaXR5KGlkKTtcbiAgICB9LFxuICAgIGRpc3BhdGNoQ29sdW1uKGZyb206IENpdHlJZCwgdG86IENpdHlJZCkge1xuICAgICAgcmV0dXJuIHNpbS5kaXNwYXRjaENvbHVtbihmcm9tLCB0byk7XG4gICAgfSxcbiAgICByYWxseUNvYWxpdGlvbihyZWdpb246IFJlZ2lvbklkLCB0eXBlOiBDb2FsaXRpb25UeXBlKSB7XG4gICAgICByZXR1cm4gc2ltLnJhbGx5Q29hbGl0aW9uKHJlZ2lvbiwgdHlwZSk7XG4gICAgfSxcbiAgICBzZW5kRW52b3kocmVnaW9uOiBSZWdpb25JZCkge1xuICAgICAgcmV0dXJuIHNpbS5zZW5kRW52b3kocmVnaW9uKTtcbiAgICB9LFxuICAgIGJyYWNlSGF6YXJkKCkge1xuICAgICAgcmV0dXJuIHNpbS5icmFjZUhhemFyZCgpO1xuICAgIH0sXG4gICAgY2hvb3NlRGVjcmVlKGNob2ljZTogJ2ZlZGVyYWwnIHwgJ2NlbnRyYWxpemVkJykge1xuICAgICAgcmV0dXJuIHNpbS5jaG9vc2VEZWNyZWUoY2hvaWNlKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDSVRJRVMsIFJPVVRFUyB9IGZyb20gJy4uL2RhdGEvY2FtcGFpZ25EYXRhJztcbmltcG9ydCB7IEF1ZGlvU3lzdGVtIH0gZnJvbSAnLi4vc3lzdGVtcy9BdWRpb1N5c3RlbSc7XG5pbXBvcnQgeyBDYW1wYWlnblNpbSB9IGZyb20gJy4uL3N5c3RlbXMvQ2FtcGFpZ25TaW0nO1xuaW1wb3J0IHsgQ2l0eUlkLCBIYXphcmRUeXBlLCBSb3V0ZURlZiB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgTUFQX1cgPSAyMDQ4O1xuY29uc3QgTUFQX0ggPSAxMDI0O1xuXG5pbnRlcmZhY2UgQ2l0eVZpc3VhbCB7XG4gIGlkOiBDaXR5SWQ7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgc2VsZWN0aW9uUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgdW5yZXN0QXJjOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIG5hbWVQbGF0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGdhcnJpc29uVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBJbmtCbG9vbSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgbWF4UmFkaXVzOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIHNlZWQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNraXJtaXNoU3Bhcmsge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIHNpemU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEF0bGFzU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IENhbXBhaWduU2ltO1xuICBwcml2YXRlIGF1ZGlvITogQXVkaW9TeXN0ZW07XG5cbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB3YXNoR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJvdXRlc0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBlZmZlY3RzR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgY2l0eVZpc3VhbHM6IE1hcDxDaXR5SWQsIENpdHlWaXN1YWw+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIGNvbHVtblNwcml0ZXM6IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIGhhemFyZFNwcml0ZXM6IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI+ID0gbmV3IE1hcCgpO1xuXG4gIHByaXZhdGUgaW5rQmxvb21zOiBJbmtCbG9vbVtdID0gW107XG4gIHByaXZhdGUgc3BhcmtzOiBTa2lybWlzaFNwYXJrW10gPSBbXTtcbiAgcHJpdmF0ZSBlbGFwc2VkID0gMDtcblxuICAvLyBDYW1lcmEgZHJhZy9wYW4gc3RhdGVcbiAgcHJpdmF0ZSBpc0RyYWdnaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WCA9IDA7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WSA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFkgPSAwO1xuICBwcml2YXRlIGRyYWdNb3ZlZCA9IGZhbHNlO1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSB1bmJpbmRTaW1MaXN0ZW5lcnM6IEFycmF5PCgpID0+IHZvaWQ+ID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdBdGxhc1NjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KGRhdGE6IHsgc2ltOiBDYW1wYWlnblNpbTsgYXVkaW86IEF1ZGlvU3lzdGVtIH0pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IGRhdGEuc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBkYXRhLmF1ZGlvO1xuICAgIHRoaXMuY2l0eVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmNvbHVtblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmhhemFyZFNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmlua0Jsb29tcyA9IFtdO1xuICAgIHRoaXMuc3BhcmtzID0gW107XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnU3RhcnRYID0gMDtcbiAgICB0aGlzLmRyYWdTdGFydFkgPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRYID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WSA9IDA7XG4gICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhdGxhc19tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL2FuZGVhbl9hdGxhc19tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb2xfcmVwdWJsaWMnLCAnYXNzZXRzL3Nwcml0ZXMvbGliZXJhdGlvbl9jb2x1bW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb2xfcm95YWxpc3QnLCAnYXNzZXRzL3Nwcml0ZXMvcm95YWxpc3RfZ2Fycmlzb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb2xfZW52b3knLCAnYXNzZXRzL3Nwcml0ZXMvZW52b3lfZW1ibGVtLnBuZycpO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnY2l0eV9lbWJsZW1zJywgJ2Fzc2V0cy9zcHJpdGVzL2NpdHlfZW1ibGVtc180eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2hhemFyZF9lbWJsZW1zJywgJ2Fzc2V0cy9zcHJpdGVzL2hhemFyZF9lbWJsZW1zXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBCYXNlIHBhaW50ZWQgU291dGggQW1lcmljYW4gYXRsYXNcbiAgICB0aGlzLm1hcEltYWdlID0gdGhpcy5hZGQuaW1hZ2UoTUFQX1cgLyAyLCBNQVBfSCAvIDIsICdhdGxhc19tYXAnKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSB3YXRlcmNvbG9yIHRlcnJpdG9yeSB3YXNoICYgaW5rLXNwcmVhZCBsYXllclxuICAgIHRoaXMud2FzaEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBDYXJ0b2dyYXBoaWMgbW91bnRhaW4gcGFzcyByb3V0ZXNcbiAgICB0aGlzLnJvdXRlc0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG5cbiAgICAvLyBEeW5hbWljIHBhcnRpY2xlcyAvIGluayByaW5ncyAvIHNraXJtaXNoIGJ1cnN0c1xuICAgIHRoaXMuZWZmZWN0c0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjUpO1xuXG4gICAgLy8gQ3JlYXRlIGludGVyYWN0aXZlIGNpdHkgbm9kZXNcbiAgICB0aGlzLmNyZWF0ZUNpdHlOb2RlcygpO1xuXG4gICAgLy8gQ2FtZXJhIHNldHVwICYgcmVzcG9uc2l2ZSBmcmFtaW5nXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIE1BUF9XLCBNQVBfSCk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMWIyODMzJyk7XG4gICAgdGhpcy5hcHBseVJlc3BvbnNpdmVDYW1lcmEodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgLy8gUG9pbnRlciBwYW4gJiB3aGVlbCB6b29tXG4gICAgdGhpcy5zZXR1cENhbWVyYUlucHV0KCk7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gc2ltdWxhdGlvbiBldmVudHMgZm9yIFZGWCArIFNGWFxuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuXG4gICAgLy8gUmVzaXplIGxpc3RlbmVyIHdpdGggY2xlYW4gdGVhcmRvd25cbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMuYXBwbHlSZXNwb25zaXZlQ2FtZXJhKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgICAgdGhpcy5yZXNpemVIYW5kbGVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCB1bmJpbmQgb2YgdGhpcy51bmJpbmRTaW1MaXN0ZW5lcnMpIHtcbiAgICAgICAgdW5iaW5kKCk7XG4gICAgICB9XG4gICAgICB0aGlzLnVuYmluZFNpbUxpc3RlbmVycyA9IFtdO1xuICAgIH0pO1xuXG4gICAgLy8gSW5pdGlhbCByZW5kZXJcbiAgICB0aGlzLnJlZHJhd1JvdXRlcygpO1xuICAgIHRoaXMucmVkcmF3V2FzaGVzKCk7XG4gICAgdGhpcy5zeW5jQ2l0aWVzKCk7XG4gICAgdGhpcy5zeW5jQ29sdW1ucygpO1xuICAgIHRoaXMuc3luY0hhemFyZHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQ2l0eU5vZGVzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZGVmIG9mIENJVElFUykge1xuICAgICAgY29uc3QgeCA9IGRlZi5ueCAqIE1BUF9XO1xuICAgICAgY29uc3QgeSA9IGRlZi5ueSAqIE1BUF9IO1xuXG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSkuc2V0RGVwdGgoMTApO1xuXG4gICAgICBjb25zdCBzZWxlY3Rpb25SaW5nID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCA0LCA0MiwgMHhlNWI3NGQsIDAuMTYpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGU1Yjc0ZCwgMC45NSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb25zdCB1bnJlc3RBcmMgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAuc3ByaXRlKDAsIC02LCAnY2l0eV9lbWJsZW1zJywgZGVmLmluaXRpYWxPd25lciA9PT0gJ3JlcHVibGljJyA/IDAgOiAxKVxuICAgICAgICAuc2V0U2NhbGUoMC4yMDUpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjU2KTtcblxuICAgICAgLy8gUGFyY2htZW50IG5hbWVwbGF0ZSBiZWxvdyBjaXRhZGVsXG4gICAgICBjb25zdCBsYWJlbFN0ciA9IGRlZi5uYW1lO1xuICAgICAgY29uc3QgcGxhdGVXID0gTWF0aC5tYXgoODIsIGxhYmVsU3RyLmxlbmd0aCAqIDEwLjUgKyAzMik7XG4gICAgICBjb25zdCBuYW1lUGxhdGUgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgbmFtZVBsYXRlLmZpbGxTdHlsZSgweGY4ZWVkOSwgMC45NCk7XG4gICAgICBuYW1lUGxhdGUubGluZVN0eWxlKDEuOCwgMHg1YzQxMjYsIDAuODgpO1xuICAgICAgbmFtZVBsYXRlLmZpbGxSb3VuZGVkUmVjdCgtcGxhdGVXIC8gMiwgMjYsIHBsYXRlVywgMjQsIDYpO1xuICAgICAgbmFtZVBsYXRlLnN0cm9rZVJvdW5kZWRSZWN0KC1wbGF0ZVcgLyAyLCAyNiwgcGxhdGVXLCAyNCwgNik7XG5cbiAgICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoLTEwLCAzOCwgbGFiZWxTdHIsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWxBdGxhcywgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMmIxZDEyJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgIGNvbnN0IGdhcnJpc29uVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHBsYXRlVyAvIDIgLSAxNSwgMzgsIGAke2RlZi5pbml0aWFsR2Fycmlzb259YCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbEF0bGFzLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMxZjNiNWMnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbc2VsZWN0aW9uUmluZywgdW5yZXN0QXJjLCBzcHJpdGUsIG5hbWVQbGF0ZSwgbmFtZVRleHQsIGdhcnJpc29uVGV4dF0pO1xuXG4gICAgICAvLyBJbnRlcmFjdGl2ZSBoaXQgYXJlYVxuICAgICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkXG4gICAgICAgIC56b25lKDAsIDQsIDg2LCA4NilcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGNvbnRhaW5lci5hZGQoaGl0Wm9uZSk7XG5cbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkKSByZXR1cm47XG4gICAgICAgIHRoaXMub25DaXR5Q2xpY2tlZChkZWYuaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuY2l0eVZpc3VhbHMuc2V0KGRlZi5pZCwge1xuICAgICAgICBpZDogZGVmLmlkLFxuICAgICAgICB4LFxuICAgICAgICB5LFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgc2VsZWN0aW9uUmluZyxcbiAgICAgICAgdW5yZXN0QXJjLFxuICAgICAgICBuYW1lUGxhdGUsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICBnYXJyaXNvblRleHQsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9uQ2l0eUNsaWNrZWQoY2l0eUlkOiBDaXR5SWQpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBjb25zdCBjdXJyZW50U2VsID0gdGhpcy5zaW0uc2VsZWN0ZWRDaXR5SWQ7XG4gICAgY29uc3Qgb3JpZ2luID0gdGhpcy5zaW0uY2l0aWVzW2N1cnJlbnRTZWxdO1xuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuc2ltLmNpdGllc1tjaXR5SWRdO1xuXG4gICAgLy8gSWYgY2xpY2tpbmcgYSBjb25uZWN0ZWQgY2l0eSBmcm9tIGEgc2VsZWN0ZWQgUmVwdWJsaWMgc3Ryb25naG9sZCwgZGlzcGF0Y2ggYSBjb2x1bW4hXG4gICAgaWYgKFxuICAgICAgY3VycmVudFNlbCAhPT0gY2l0eUlkICYmXG4gICAgICBvcmlnaW4ub3duZXIgPT09ICdyZXB1YmxpYycgJiZcbiAgICAgIHRoaXMuc2ltLmZpbmRSb3V0ZShjdXJyZW50U2VsLCBjaXR5SWQpXG4gICAgKSB7XG4gICAgICBjb25zdCBkaXNwYXRjaGVkID0gdGhpcy5zaW0uZGlzcGF0Y2hDb2x1bW4oY3VycmVudFNlbCwgY2l0eUlkKTtcbiAgICAgIGlmIChkaXNwYXRjaGVkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnbWFyY2gnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snLCB7IHZvbHVtZTogMC41IH0pO1xuICAgIHRoaXMuc2ltLnNlbGVjdENpdHkoY2l0eUlkKTtcbiAgICBpZiAodGFyZ2V0KSB7XG4gICAgICB0aGlzLnJlZHJhd1JvdXRlcygpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBDYW1lcmFJbnB1dCgpOiB2b2lkIHtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZHJhZ01vdmVkID0gZmFsc2U7XG4gICAgICB0aGlzLmRyYWdTdGFydFggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLmRyYWdTdGFydFkgPSBwb2ludGVyLnk7XG4gICAgICB0aGlzLmNhbVN0YXJ0WCA9IHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFg7XG4gICAgICB0aGlzLmNhbVN0YXJ0WSA9IHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmcgfHwgIXBvaW50ZXIuaXNEb3duKSByZXR1cm47XG4gICAgICBjb25zdCBkeCA9IHBvaW50ZXIueCAtIHRoaXMuZHJhZ1N0YXJ0WDtcbiAgICAgIGNvbnN0IGR5ID0gcG9pbnRlci55IC0gdGhpcy5kcmFnU3RhcnRZO1xuICAgICAgaWYgKE1hdGguaHlwb3QoZHgsIGR5KSA+IDgpIHtcbiAgICAgICAgdGhpcy5kcmFnTW92ZWQgPSB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkKSB7XG4gICAgICAgIGNvbnN0IHpvb20gPSB0aGlzLmNhbWVyYXMubWFpbi56b29tO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYID0gdGhpcy5jYW1TdGFydFggLSBkeCAvIHpvb207XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFkgPSB0aGlzLmNhbVN0YXJ0WSAtIGR5IC8gem9vbTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbihcbiAgICAgICd3aGVlbCcsXG4gICAgICAoXG4gICAgICAgIF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcixcbiAgICAgICAgX2dvOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdLFxuICAgICAgICBfZHg6IG51bWJlcixcbiAgICAgICAgZHk6IG51bWJlclxuICAgICAgKSA9PiB7XG4gICAgICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgICAgICBjb25zdCBtaW5ab29tID0gdGhpcy5jb21wdXRlRml0Wm9vbSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgICAgIGNvbnN0IG5leHRab29tID0gUGhhc2VyLk1hdGguQ2xhbXAoY2FtLnpvb20gLSBkeSAqIDAuMDAwOCwgbWluWm9vbSwgMS44NSk7XG4gICAgICAgIGNhbS5zZXRab29tKG5leHRab29tKTtcbiAgICAgIH1cbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlRml0Wm9vbSh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAvLyBDb3ZlciB0aGUgdmlld3BvcnQgY2xlYW5seSB3aGlsZSBzaG93aW5nIHRoZSBBbmRlYW4gY29ycmlkb3IgZnJvbSBDYXJhY2FzIHRvIExpbWFcbiAgICBjb25zdCB6b29tWCA9IHZpZXdXIC8gKE1BUF9XICogMC43Mik7XG4gICAgY29uc3Qgem9vbVkgPSB2aWV3SCAvIChNQVBfSCAqIDAuOTYpO1xuICAgIHJldHVybiBNYXRoLm1heCh2aWV3VyAvIE1BUF9XLCB2aWV3SCAvIE1BUF9ILCBNYXRoLm1pbih6b29tWCwgem9vbVkpKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlSZXNwb25zaXZlQ2FtZXJhKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY2FtZXJhcyB8fCAhdGhpcy5jYW1lcmFzLm1haW4pIHJldHVybjtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjb25zdCB6b29tID0gdGhpcy5jb21wdXRlRml0Wm9vbSh2aWV3Vywgdmlld0gpO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIC8vIEZvY3VzIG92ZXIgdGhlIEFuZGVhbiBzcGluZSAoQ2FyYWNhcyB0byBMaW1hKSB3aXRoIGNvbXBhc3Mgcm9zZSBvbiBsZWZ0XG4gICAgY2FtLmNlbnRlck9uKE1BUF9XICogMC41MSwgTUFQX0ggKiAwLjU1KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBvbkxpYmVyYXRlID0gKHA6IHsgY2l0eUlkOiBDaXR5SWQ7IG54OiBudW1iZXI7IG55OiBudW1iZXIgfSkgPT4ge1xuICAgICAgY29uc3QgeCA9IHAubnggKiBNQVBfVztcbiAgICAgIGNvbnN0IHkgPSBwLm55ICogTUFQX0g7XG4gICAgICB0aGlzLnNwYXduSW5rQmxvb20oeCwgeSwgMHgyNjU5ODUsIDEzMCk7XG4gICAgICB0aGlzLnNwYXduSW5rQmxvb20oeCwgeSwgMHhkOGEzM2EsIDk1KTtcbiAgICAgIHRoaXMuc3Bhd25TcGFya3MoeCwgeSwgMHhlNWI3NGQsIDE4KTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE4MCwgMC4wMDMpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdsaWJlcmF0ZScpO1xuICAgIH07XG5cbiAgICBjb25zdCBvblNraXJtaXNoID0gKHA6IHsgbng6IG51bWJlcjsgbnk6IG51bWJlcjsgd29uOiBib29sZWFuIH0pID0+IHtcbiAgICAgIGNvbnN0IHggPSBwLm54ICogTUFQX1c7XG4gICAgICBjb25zdCB5ID0gcC5ueSAqIE1BUF9IO1xuICAgICAgdGhpcy5zcGF3blNwYXJrcyh4LCB5LCBwLndvbiA/IDB4ZjJjOTRjIDogMHhjMDM5MmIsIDE0KTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2tpcm1pc2gnKTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25FbnZveSA9IChwOiB7IG54OiBudW1iZXI7IG55OiBudW1iZXIgfSkgPT4ge1xuICAgICAgY29uc3QgeCA9IHAubnggKiBNQVBfVztcbiAgICAgIGNvbnN0IHkgPSBwLm55ICogTUFQX0g7XG4gICAgICB0aGlzLnNwYXduSW5rQmxvb20oeCwgeSwgMHgyZDZhNGYsIDExMCk7XG4gICAgICB0aGlzLnNwYXduU3BhcmtzKHgsIHksIDB4ZjllNWEwLCAxMCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RlY3JlZScsIHsgdm9sdW1lOiAwLjU1IH0pO1xuICAgIH07XG5cbiAgICBjb25zdCBvbkRlY3JlZVNpZ25lZCA9IChwOiB7IGNob2ljZTogJ2ZlZGVyYWwnIHwgJ2NlbnRyYWxpemVkJyB9KSA9PiB7XG4gICAgICBjb25zdCBjb2xvciA9IHAuY2hvaWNlID09PSAnZmVkZXJhbCcgPyAweDJkNmE0ZiA6IDB4MWYzYjVjO1xuICAgICAgZm9yIChjb25zdCBjIG9mIE9iamVjdC52YWx1ZXModGhpcy5zaW0uY2l0aWVzKSkge1xuICAgICAgICBpZiAoYy5vd25lciA9PT0gJ3JlcHVibGljJykge1xuICAgICAgICAgIHRoaXMuc3Bhd25JbmtCbG9vbShjLm54ICogTUFQX1csIGMubnkgKiBNQVBfSCwgY29sb3IsIDEwNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZGVjcmVlJyk7XG4gICAgfTtcblxuICAgIGNvbnN0IG9uSGF6YXJkID0gKHA6IHsgcm91dGU6IFJvdXRlRGVmIH0pID0+IHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5jaXRpZXNbcC5yb3V0ZS5mcm9tXTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnNpbS5jaXRpZXNbcC5yb3V0ZS50b107XG4gICAgICBpZiAoYSAmJiBiKSB7XG4gICAgICAgIGNvbnN0IG14ID0gKChhLm54ICsgYi5ueCkgKiAwLjUpICogTUFQX1c7XG4gICAgICAgIGNvbnN0IG15ID0gKChhLm55ICsgYi5ueSkgKiAwLjUpICogTUFQX0g7XG4gICAgICAgIHRoaXMuc3Bhd25TcGFya3MobXgsIG15LCAweGRiZWVmZiwgMTApO1xuICAgICAgfVxuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdoYXphcmQnLCB7IHZvbHVtZTogMC41NSB9KTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25CcmFjZSA9ICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZGVjcmVlJywgeyB2b2x1bWU6IDAuNSB9KTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25HYW1lT3ZlciA9IChwOiB7IHZpY3Rvcnk6IGJvb2xlYW4gfSkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KHAudmljdG9yeSA/ICd2aWN0b3J5JyA6ICdoYXphcmQnKTtcbiAgICB9O1xuXG4gICAgY29uc3Qgb25TdGF0ZUNoYW5nZSA9ICgpID0+IHtcbiAgICAgIHRoaXMucmVkcmF3Um91dGVzKCk7XG4gICAgICB0aGlzLnN5bmNDaXRpZXMoKTtcbiAgICB9O1xuXG4gICAgdGhpcy5zaW0ub24oJ2xpYmVyYXRlJywgb25MaWJlcmF0ZSk7XG4gICAgdGhpcy5zaW0ub24oJ3NraXJtaXNoJywgb25Ta2lybWlzaCk7XG4gICAgdGhpcy5zaW0ub24oJ2Vudm95Jywgb25FbnZveSk7XG4gICAgdGhpcy5zaW0ub24oJ2RlY3JlZV9zaWduZWQnLCBvbkRlY3JlZVNpZ25lZCk7XG4gICAgdGhpcy5zaW0ub24oJ2hhemFyZCcsIG9uSGF6YXJkKTtcbiAgICB0aGlzLnNpbS5vbignYnJhY2UnLCBvbkJyYWNlKTtcbiAgICB0aGlzLnNpbS5vbignZ2FtZW92ZXInLCBvbkdhbWVPdmVyKTtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVfY2hhbmdlJywgb25TdGF0ZUNoYW5nZSk7XG5cbiAgICB0aGlzLnVuYmluZFNpbUxpc3RlbmVycyA9IFtcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignbGliZXJhdGUnLCBvbkxpYmVyYXRlKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignc2tpcm1pc2gnLCBvblNraXJtaXNoKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignZW52b3knLCBvbkVudm95KSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignZGVjcmVlX3NpZ25lZCcsIG9uRGVjcmVlU2lnbmVkKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignaGF6YXJkJywgb25IYXphcmQpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdicmFjZScsIG9uQnJhY2UpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdnYW1lb3ZlcicsIG9uR2FtZU92ZXIpLFxuICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdzdGF0ZV9jaGFuZ2UnLCBvblN0YXRlQ2hhbmdlKSxcbiAgICBdO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bklua0Jsb29tKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBtYXhSYWRpdXM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuaW5rQmxvb21zLnB1c2goe1xuICAgICAgeCxcbiAgICAgIHksXG4gICAgICByYWRpdXM6IDE0LFxuICAgICAgbWF4UmFkaXVzLFxuICAgICAgY29sb3IsXG4gICAgICBhbHBoYTogMC40MixcbiAgICAgIHNlZWQ6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TcGFya3MoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvbG9yOiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChNYXRoLlBJICogMiAqIGkpIC8gY291bnQgKyBNYXRoLnJhbmRvbSgpICogMC4zNTtcbiAgICAgIGNvbnN0IHNwZCA9IDI4ICsgTWF0aC5yYW5kb20oKSAqIDY4O1xuICAgICAgdGhpcy5zcGFya3MucHVzaCh7XG4gICAgICAgIHgsXG4gICAgICAgIHksXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nKSAqIHNwZCxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC41NSArIE1hdGgucmFuZG9tKCkgKiAwLjQ1LFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc2l6ZTogMyArIE1hdGgucmFuZG9tKCkgKiAzLjUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1dhc2hlcygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy53YXNoR2Z4O1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIFN1YnRsZSBwZXJtYW5lbnQgd2F0ZXJjb2xvciBhdXJhIHVuZGVyIGVhY2ggY2l0eSBzaG93aW5nIGFsbGVnaWFuY2VcbiAgICBmb3IgKGNvbnN0IGMgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLnNpbS5jaXRpZXMpKSB7XG4gICAgICBjb25zdCB4ID0gYy5ueCAqIE1BUF9XO1xuICAgICAgY29uc3QgeSA9IGMubnkgKiBNQVBfSDtcbiAgICAgIGNvbnN0IGNvbG9yID1cbiAgICAgICAgYy5vd25lciA9PT0gJ3JlcHVibGljJ1xuICAgICAgICAgID8gMHgyNjU5ODVcbiAgICAgICAgICA6IGMub3duZXIgPT09ICdyZWJlbCdcbiAgICAgICAgICA/IDB4YzQ3ZDFlXG4gICAgICAgICAgOiAweDhjMjgyNDtcbiAgICAgIGNvbnN0IGJhc2VSID0gYy5pc0NhcGl0YWwgPyA3MiA6IDU0O1xuICAgICAgY29uc3QgcHVsc2UgPSBjLmlua1B1bHNlICogMjQ7XG5cbiAgICAgIGcuZmlsbFN0eWxlKGNvbG9yLCBjLm93bmVyID09PSAncmVwdWJsaWMnID8gMC4xNiA6IDAuMTEpO1xuICAgICAgZy5maWxsQ2lyY2xlKHgsIHksIGJhc2VSICsgcHVsc2UpO1xuICAgICAgZy5maWxsU3R5bGUoY29sb3IsIDAuMDgpO1xuICAgICAgZy5maWxsQ2lyY2xlKHggKyAxNCwgeSAtIDgsIChiYXNlUiArIHB1bHNlKSAqIDAuNzIpO1xuICAgICAgZy5maWxsQ2lyY2xlKHggLSAxMiwgeSArIDEwLCAoYmFzZVIgKyBwdWxzZSkgKiAwLjY1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1JvdXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5yb3V0ZXNHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3Qgc2VsID0gdGhpcy5zaW0uc2VsZWN0ZWRDaXR5SWQ7XG4gICAgY29uc3Qgc2VsQ2l0eSA9IHRoaXMuc2ltLmNpdGllc1tzZWxdO1xuXG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiBST1VURVMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5jaXRpZXNbcm91dGUuZnJvbV07XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0uY2l0aWVzW3JvdXRlLnRvXTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGF4ID0gYS5ueCAqIE1BUF9XO1xuICAgICAgY29uc3QgYXkgPSBhLm55ICogTUFQX0g7XG4gICAgICBjb25zdCBieCA9IGIubnggKiBNQVBfVztcbiAgICAgIGNvbnN0IGJ5ID0gYi5ueSAqIE1BUF9IO1xuXG4gICAgICBjb25zdCBpc1JlYWNoYWJsZSA9XG4gICAgICAgIHNlbENpdHk/Lm93bmVyID09PSAncmVwdWJsaWMnICYmIChyb3V0ZS5mcm9tID09PSBzZWwgfHwgcm91dGUudG8gPT09IHNlbCk7XG5cbiAgICAgIGxldCBjb2xvciA9IDB4NWM0MjI4O1xuICAgICAgbGV0IHdpZHRoID0gMztcbiAgICAgIGlmIChyb3V0ZS50ZXJyYWluID09PSAnaGlnaF9wYXNzJykge1xuICAgICAgICBjb2xvciA9IDB4M2I1Yjc4O1xuICAgICAgICB3aWR0aCA9IDMuNTtcbiAgICAgIH0gZWxzZSBpZiAocm91dGUudGVycmFpbiA9PT0gJ2NsaWZmX3Nob3J0Y3V0Jykge1xuICAgICAgICBjb2xvciA9IDB4YTg1NzIyO1xuICAgICAgICB3aWR0aCA9IDM7XG4gICAgICB9IGVsc2UgaWYgKHJvdXRlLnRlcnJhaW4gPT09ICdyaXZlcicpIHtcbiAgICAgICAgY29sb3IgPSAweDJiNmU4YztcbiAgICAgICAgd2lkdGggPSAzLjI7XG4gICAgICB9XG5cbiAgICAgIGlmIChpc1JlYWNoYWJsZSkge1xuICAgICAgICBnLmxpbmVTdHlsZSh3aWR0aCArIDUsIDB4ZTViNzRkLCAwLjM0KTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oYXgsIGF5KTtcbiAgICAgICAgZy5saW5lVG8oYngsIGJ5KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgY3Jpc3AgY2FydG9ncmFwaGljIGRhc2hlZCB0cmFpbFxuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoYnggLSBheCwgYnkgLSBheSk7XG4gICAgICBjb25zdCBkYXNoTGVuID0gcm91dGUudGVycmFpbiA9PT0gJ2NsaWZmX3Nob3J0Y3V0JyA/IDggOiAxMztcbiAgICAgIGNvbnN0IGdhcExlbiA9IDg7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDIsIE1hdGguZmxvb3IoZGlzdCAvIChkYXNoTGVuICsgZ2FwTGVuKSkpO1xuICAgICAgZy5saW5lU3R5bGUoaXNSZWFjaGFibGUgPyB3aWR0aCArIDEuMiA6IHdpZHRoLCBjb2xvciwgaXNSZWFjaGFibGUgPyAwLjk1IDogMC42OCk7XG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBjb25zdCB0MCA9IChpICogKGRhc2hMZW4gKyBnYXBMZW4pKSAvIGRpc3Q7XG4gICAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgdDAgKyBkYXNoTGVuIC8gZGlzdCk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKFBoYXNlci5NYXRoLkxpbmVhcihheCwgYngsIHQwKSwgUGhhc2VyLk1hdGguTGluZWFyKGF5LCBieSwgdDApKTtcbiAgICAgICAgZy5saW5lVG8oUGhhc2VyLk1hdGguTGluZWFyKGF4LCBieCwgdDEpLCBQaGFzZXIuTWF0aC5MaW5lYXIoYXksIGJ5LCB0MSkpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNDaXRpZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5jaXR5VmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IHN0YXRlID0gdGhpcy5zaW0uY2l0aWVzW2lkXTtcbiAgICAgIGlmICghc3RhdGUpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBmcmFtZUlkeCA9XG4gICAgICAgIHN0YXRlLm93bmVyID09PSAncmVwdWJsaWMnID8gMCA6IHN0YXRlLm93bmVyID09PSAncm95YWxpc3QnID8gMSA6IDI7XG4gICAgICBpZiAodmlzLnNwcml0ZS5mcmFtZS5uYW1lICE9PSBTdHJpbmcoZnJhbWVJZHgpKSB7XG4gICAgICAgIHZpcy5zcHJpdGUuc2V0RnJhbWUoZnJhbWVJZHgpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gdGhpcy5zaW0uc2VsZWN0ZWRDaXR5SWQgPT09IGlkO1xuICAgICAgdmlzLnNlbGVjdGlvblJpbmcuc2V0VmlzaWJsZShpc1NlbGVjdGVkKTtcbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIGNvbnN0IHMgPSAxICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNSkgKiAwLjA3O1xuICAgICAgICB2aXMuc2VsZWN0aW9uUmluZy5zZXRTY2FsZShzKTtcbiAgICAgIH1cblxuICAgICAgLy8gU3VidGxlIHNoYWtlIGR1cmluZyBhY3RpdmUgZnJvbnRsaW5lIHNraXJtaXNoXG4gICAgICBpZiAoc3RhdGUuc2tpcm1pc2hUaW1lciA+IDApIHtcbiAgICAgICAgdmlzLnNwcml0ZS54ID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNDIpICogMztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5zcHJpdGUueCA9IDA7XG4gICAgICB9XG5cbiAgICAgIC8vIFVwZGF0ZSBnYXJyaXNvbiB0ZXh0ICYgY29sb3JcbiAgICAgIHZpcy5nYXJyaXNvblRleHQuc2V0VGV4dChgJHtNYXRoLnJvdW5kKHN0YXRlLmdhcnJpc29uKX1gKTtcbiAgICAgIHZpcy5nYXJyaXNvblRleHQuc2V0Q29sb3IoXG4gICAgICAgIHN0YXRlLm93bmVyID09PSAncmVwdWJsaWMnXG4gICAgICAgICAgPyAnIzFmM2I1YydcbiAgICAgICAgICA6IHN0YXRlLm93bmVyID09PSAncmViZWwnXG4gICAgICAgICAgPyAnIzliNTkxNidcbiAgICAgICAgICA6ICcjOGMyODI0J1xuICAgICAgKTtcblxuICAgICAgLy8gUmVnaW9uYWwgdW5yZXN0IGFyYyBhcm91bmQgcmVwdWJsaWMgY2l0aWVzXG4gICAgICB2aXMudW5yZXN0QXJjLmNsZWFyKCk7XG4gICAgICBpZiAoc3RhdGUub3duZXIgPT09ICdyZXB1YmxpYycpIHtcbiAgICAgICAgY29uc3QgdW5yZXN0ID0gdGhpcy5zaW0ucmVnaW9uc1tzdGF0ZS5yZWdpb25dLnVucmVzdDtcbiAgICAgICAgaWYgKHVucmVzdCA+IDIwKSB7XG4gICAgICAgICAgY29uc3QgZnJhYyA9IE1hdGgubWluKDEsIHVucmVzdCAvIDEwMCk7XG4gICAgICAgICAgY29uc3QgYXJjQ29sb3IgPSB1bnJlc3QgPj0gNjUgPyAweGI1MzQyYSA6IDB4ZDQ5NDI4O1xuICAgICAgICAgIHZpcy51bnJlc3RBcmMubGluZVN0eWxlKDQsIGFyY0NvbG9yLCAwLjg1KTtcbiAgICAgICAgICB2aXMudW5yZXN0QXJjLmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHZpcy51bnJlc3RBcmMuYXJjKFxuICAgICAgICAgICAgMCxcbiAgICAgICAgICAgIDQsXG4gICAgICAgICAgICAzNCxcbiAgICAgICAgICAgIC1NYXRoLlBJIC8gMixcbiAgICAgICAgICAgIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogZnJhYyxcbiAgICAgICAgICAgIGZhbHNlXG4gICAgICAgICAgKTtcbiAgICAgICAgICB2aXMudW5yZXN0QXJjLnN0cm9rZVBhdGgoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0NvbHVtbnMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG5cbiAgICBmb3IgKGNvbnN0IGNvbCBvZiB0aGlzLnNpbS5jb2x1bW5zKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKGNvbC5pZCk7XG4gICAgICBjb25zdCBhID0gdGhpcy5zaW0uY2l0aWVzW2NvbC5mcm9tXTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnNpbS5jaXRpZXNbY29sLnRvXTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHggPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS5ueCAqIE1BUF9XLCBiLm54ICogTUFQX1csIGNvbC5wcm9ncmVzcyk7XG4gICAgICBjb25zdCB5ID0gUGhhc2VyLk1hdGguTGluZWFyKGEubnkgKiBNQVBfSCwgYi5ueSAqIE1BUF9ILCBjb2wucHJvZ3Jlc3MpO1xuXG4gICAgICBsZXQgY29udGFpbmVyID0gdGhpcy5jb2x1bW5TcHJpdGVzLmdldChjb2wuaWQpO1xuICAgICAgaWYgKCFjb250YWluZXIpIHtcbiAgICAgICAgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkpLnNldERlcHRoKDE4KTtcbiAgICAgICAgY29uc3QgdGV4S2V5ID1cbiAgICAgICAgICBjb2wuZmFjdGlvbiA9PT0gJ3JlcHVibGljJ1xuICAgICAgICAgICAgPyAnY29sX3JlcHVibGljJ1xuICAgICAgICAgICAgOiBjb2wuZmFjdGlvbiA9PT0gJ2Vudm95J1xuICAgICAgICAgICAgPyAnY29sX2Vudm95J1xuICAgICAgICAgICAgOiAnY29sX3JveWFsaXN0JztcbiAgICAgICAgY29uc3QgdG9rZW4gPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCB0ZXhLZXkpLnNldFNjYWxlKDAuMjEpO1xuICAgICAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGRcbiAgICAgICAgICAucmVjdGFuZ2xlKDAsIDI2LCA0MCwgMTgsIDB4MmIxZDEyLCAwLjg4KVxuICAgICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjIsIDB4ZTViNzRkLCAwLjkpO1xuICAgICAgICBjb25zdCBzdHJlbmd0aFR4dCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMCwgMjYsIGAke01hdGgucm91bmQoY29sLnN0cmVuZ3RoKX1gLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWxBdGxhcywgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgICAgY29sb3I6ICcjZmRmNmUzJyxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICAgICAgY29uc3QgYWxlcnRSaW5nID0gdGhpcy5hZGRcbiAgICAgICAgICAuY2lyY2xlKDAsIDAsIDMwLCAweGQ2NDUzYSwgMC4yMilcbiAgICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmQxNjYsIDAuOTUpXG4gICAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICAgIGNvbnRhaW5lci5hZGQoW2FsZXJ0UmluZywgdG9rZW4sIGJhZGdlQmcsIHN0cmVuZ3RoVHh0XSk7XG4gICAgICAgIGNvbnRhaW5lci5zZXREYXRhKCdzdHJlbmd0aFR4dCcsIHN0cmVuZ3RoVHh0KTtcbiAgICAgICAgY29udGFpbmVyLnNldERhdGEoJ2FsZXJ0UmluZycsIGFsZXJ0UmluZyk7XG5cbiAgICAgICAgLy8gQWxsb3cgdGFwcGluZyBhIHRocmVhdGVuZWQgY29sdW1uIGRpcmVjdGx5IHRvIEJyYWNlL0d1aWRlIGl0XG4gICAgICAgIGNvbnN0IGhpdCA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgNjIsIDYyKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICAgIGNvbnRhaW5lci5hZGQoaGl0KTtcbiAgICAgICAgaGl0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKGNvbC5oYXphcmRIaXQgJiYgIWNvbC5icmFjZWQpIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLmJyYWNlSGF6YXJkKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLmNvbHVtblNwcml0ZXMuc2V0KGNvbC5pZCwgY29udGFpbmVyKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogOCArIGNvbC5wcm9ncmVzcyAqIDEwKSAqIDMuNTtcbiAgICAgIGNvbnRhaW5lci5zZXRQb3NpdGlvbih4LCB5ICsgYm9iKTtcblxuICAgICAgY29uc3Qgc3RyZW5ndGhUeHQgPSBjb250YWluZXIuZ2V0RGF0YSgnc3RyZW5ndGhUeHQnKSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgICAgIHN0cmVuZ3RoVHh0Py5zZXRUZXh0KGAke01hdGgucm91bmQoY29sLnN0cmVuZ3RoKX1gKTtcblxuICAgICAgY29uc3QgYWxlcnRSaW5nID0gY29udGFpbmVyLmdldERhdGEoJ2FsZXJ0UmluZycpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gICAgICBpZiAoYWxlcnRSaW5nKSB7XG4gICAgICAgIGNvbnN0IHRocmVhdGVuZWQgPSBjb2wuaGF6YXJkSGl0ICE9PSBudWxsICYmICFjb2wuYnJhY2VkO1xuICAgICAgICBhbGVydFJpbmcuc2V0VmlzaWJsZSh0aHJlYXRlbmVkKTtcbiAgICAgICAgaWYgKHRocmVhdGVuZWQpIHtcbiAgICAgICAgICBhbGVydFJpbmcuc2V0U2NhbGUoMSArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEwKSAqIDAuMTQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmVtb3ZlIGZpbmlzaGVkIGNvbHVtbnNcbiAgICBmb3IgKGNvbnN0IFtpZCwgY29udF0gb2YgdGhpcy5jb2x1bW5TcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBjb250LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jb2x1bW5TcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jSGF6YXJkcygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBjb25zdCBmcmFtZU1hcDogUmVjb3JkPEhhemFyZFR5cGUsIG51bWJlcj4gPSB7XG4gICAgICBibGl6emFyZDogMCxcbiAgICAgIGZsb29kOiAxLFxuICAgICAgY2xpZmY6IDIsXG4gICAgfTtcblxuICAgIGZvciAoY29uc3QgaGF6IG9mIHRoaXMuc2ltLmhhemFyZHMpIHtcbiAgICAgIGFjdGl2ZUlkcy5hZGQoaGF6LmlkKTtcbiAgICAgIGNvbnN0IHJvdXRlID0gUk9VVEVTLmZpbmQoKHIpID0+IHIuaWQgPT09IGhhei5yb3V0ZUlkKTtcbiAgICAgIGlmICghcm91dGUpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgYSA9IHRoaXMuc2ltLmNpdGllc1tyb3V0ZS5mcm9tXTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnNpbS5jaXRpZXNbcm91dGUudG9dO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgbXggPSAoKGEubnggKyBiLm54KSAqIDAuNSkgKiBNQVBfVztcbiAgICAgIGNvbnN0IG15ID0gKChhLm55ICsgYi5ueSkgKiAwLjUpICogTUFQX0g7XG5cbiAgICAgIGxldCBjb250YWluZXIgPSB0aGlzLmhhemFyZFNwcml0ZXMuZ2V0KGhhei5pZCk7XG4gICAgICBpZiAoIWNvbnRhaW5lcikge1xuICAgICAgICBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIobXgsIG15KS5zZXREZXB0aCgxNCk7XG4gICAgICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZFxuICAgICAgICAgIC5zcHJpdGUoMCwgMCwgJ2hhemFyZF9lbWJsZW1zJywgZnJhbWVNYXBbaGF6LnR5cGVdKVxuICAgICAgICAgIC5zZXRTY2FsZSgwLjE4KTtcbiAgICAgICAgY29udGFpbmVyLmFkZChpY29uKTtcbiAgICAgICAgdGhpcy5oYXphcmRTcHJpdGVzLnNldChoYXouaWQsIGNvbnRhaW5lcik7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDQuNSkgKiAwLjA4O1xuICAgICAgY29udGFpbmVyLnNldFNjYWxlKHB1bHNlKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgY29udF0gb2YgdGhpcy5oYXphcmRTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBjb250LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5oYXphcmRTcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFZmZlY3RzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5lZmZlY3RzR2Z4O1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIEV4cGFuZGluZyB3YXRlcmNvbG9yIGluay1zcHJlYWQgcmluZ3NcbiAgICBmb3IgKGxldCBpID0gdGhpcy5pbmtCbG9vbXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmlua0Jsb29tc1tpXTtcbiAgICAgIGIucmFkaXVzICs9IChiLm1heFJhZGl1cyAtIGIucmFkaXVzKSAqIE1hdGgubWluKDEsIGR0ICogMy44KTtcbiAgICAgIGIuYWxwaGEgLT0gZHQgKiAwLjI4O1xuICAgICAgaWYgKGIuYWxwaGEgPD0gMC4wMSkge1xuICAgICAgICB0aGlzLmlua0Jsb29tcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBNdWx0aS1sb2JlIG9yZ2FuaWMgd2F0ZXJjb2xvciBibG90Y2hcbiAgICAgIGcuZmlsbFN0eWxlKGIuY29sb3IsIGIuYWxwaGEgKiAwLjU1KTtcbiAgICAgIGcuZmlsbENpcmNsZShiLngsIGIueSwgYi5yYWRpdXMpO1xuICAgICAgZm9yIChsZXQgayA9IDA7IGsgPCA1OyBrKyspIHtcbiAgICAgICAgY29uc3QgYW5nID0gYi5zZWVkICsgKE1hdGguUEkgKiAyICogaykgLyA1O1xuICAgICAgICBjb25zdCBveCA9IE1hdGguY29zKGFuZykgKiBiLnJhZGl1cyAqIDAuMzY7XG4gICAgICAgIGNvbnN0IG95ID0gTWF0aC5zaW4oYW5nKSAqIGIucmFkaXVzICogMC4zNjtcbiAgICAgICAgZy5maWxsU3R5bGUoYi5jb2xvciwgYi5hbHBoYSAqIDAuMzUpO1xuICAgICAgICBnLmZpbGxDaXJjbGUoYi54ICsgb3gsIGIueSArIG95LCBiLnJhZGl1cyAqIDAuNjIpO1xuICAgICAgfVxuICAgICAgZy5saW5lU3R5bGUoMi41LCAweGU1Yjc0ZCwgYi5hbHBoYSAqIDAuOSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZShiLngsIGIueSwgYi5yYWRpdXMgKiAwLjkyKTtcbiAgICB9XG5cbiAgICAvLyBTa2lybWlzaCAmIGdvbGRlbiBzdW4gcGFydGljbGVzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3BhcmtzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBzID0gdGhpcy5zcGFya3NbaV07XG4gICAgICBzLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAocy5saWZlID49IHMubWF4TGlmZSkge1xuICAgICAgICB0aGlzLnNwYXJrcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcy54ICs9IHMudnggKiBkdDtcbiAgICAgIHMueSArPSBzLnZ5ICogZHQ7XG4gICAgICBzLnZ4ICo9IDAuOTQ7XG4gICAgICBzLnZ5ICo9IDAuOTQ7XG4gICAgICBjb25zdCBhID0gMSAtIHMubGlmZSAvIHMubWF4TGlmZTtcbiAgICAgIGcuZmlsbFN0eWxlKHMuY29sb3IsIGEpO1xuICAgICAgZy5maWxsQ2lyY2xlKHMueCwgcy55LCBzLnNpemUgKiBhKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG4gICAgdGhpcy5yZWRyYXdXYXNoZXMoKTtcbiAgICB0aGlzLnN5bmNDaXRpZXMoKTtcbiAgICB0aGlzLnN5bmNDb2x1bW5zKCk7XG4gICAgdGhpcy5zeW5jSGF6YXJkcygpO1xuICAgIHRoaXMudXBkYXRlRWZmZWN0cyhkdCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDaXR5RGVmLCBDb25zdGl0dXRpb25hbERlY3JlZSwgUmVnaW9uSWQsIFJlZ2lvblN0YXRlLCBSb3V0ZURlZiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IENJVElFUzogQ2l0eURlZltdID0gW1xuICB7XG4gICAgaWQ6ICdjYXJhY2FzJyxcbiAgICBuYW1lOiAnQ2FyYWNhcycsXG4gICAgcmVnaW9uOiAndmVuZXp1ZWxhJyxcbiAgICBueDogMC42NDIsXG4gICAgbnk6IDAuMjQyLFxuICAgIGlzQ2FwaXRhbDogdHJ1ZSxcbiAgICBpbml0aWFsT3duZXI6ICdyZXB1YmxpYycsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA3NSxcbiAgICBzdXBwbHlZaWVsZDogMTAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FuZ29zdHVyYScsXG4gICAgbmFtZTogJ0FuZ29zdHVyYScsXG4gICAgcmVnaW9uOiAndmVuZXp1ZWxhJyxcbiAgICBueDogMC43MTUsXG4gICAgbnk6IDAuMzY4LFxuICAgIGluaXRpYWxPd25lcjogJ3JveWFsaXN0JyxcbiAgICBpbml0aWFsR2Fycmlzb246IDM4LFxuICAgIHN1cHBseVlpZWxkOiA4LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXJ0YWdlbmEnLFxuICAgIG5hbWU6ICdDYXJ0YWdlbmEnLFxuICAgIHJlZ2lvbjogJ25ld19ncmFuYWRhJyxcbiAgICBueDogMC40ODYsXG4gICAgbnk6IDAuMjQ4LFxuICAgIGluaXRpYWxPd25lcjogJ3JveWFsaXN0JyxcbiAgICBpbml0aWFsR2Fycmlzb246IDQ4LFxuICAgIHN1cHBseVlpZWxkOiA5LFxuICB9LFxuICB7XG4gICAgaWQ6ICd0dW5qYScsXG4gICAgbmFtZTogJ1R1bmphJyxcbiAgICByZWdpb246ICduZXdfZ3JhbmFkYScsXG4gICAgbng6IDAuNTQyLFxuICAgIG55OiAwLjM2NSxcbiAgICBpbml0aWFsT3duZXI6ICdyb3lhbGlzdCcsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA0NCxcbiAgICBzdXBwbHlZaWVsZDogNyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYm9nb3RhJyxcbiAgICBuYW1lOiAnQm9nb3RcdTAwRTEnLFxuICAgIHJlZ2lvbjogJ25ld19ncmFuYWRhJyxcbiAgICBueDogMC40OTUsXG4gICAgbnk6IDAuNDUyLFxuICAgIGlzQ2FwaXRhbDogdHJ1ZSxcbiAgICBpbml0aWFsT3duZXI6ICdyb3lhbGlzdCcsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA2MixcbiAgICBzdXBwbHlZaWVsZDogMTEsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BvcGF5YW4nLFxuICAgIG5hbWU6ICdQb3BheVx1MDBFMW4nLFxuICAgIHJlZ2lvbjogJ3F1aXRvJyxcbiAgICBueDogMC40NTYsXG4gICAgbnk6IDAuNTU1LFxuICAgIGluaXRpYWxPd25lcjogJ3JveWFsaXN0JyxcbiAgICBpbml0aWFsR2Fycmlzb246IDUyLFxuICAgIHN1cHBseVlpZWxkOiA3LFxuICB9LFxuICB7XG4gICAgaWQ6ICdxdWl0bycsXG4gICAgbmFtZTogJ1F1aXRvJyxcbiAgICByZWdpb246ICdxdWl0bycsXG4gICAgbng6IDAuNDE2LFxuICAgIG55OiAwLjY2MixcbiAgICBpc0NhcGl0YWw6IHRydWUsXG4gICAgaW5pdGlhbE93bmVyOiAncm95YWxpc3QnLFxuICAgIGluaXRpYWxHYXJyaXNvbjogNjYsXG4gICAgc3VwcGx5WWllbGQ6IDEwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdndWF5YXF1aWwnLFxuICAgIG5hbWU6ICdHdWF5YXF1aWwnLFxuICAgIHJlZ2lvbjogJ3BlcnUnLFxuICAgIG54OiAwLjM4MixcbiAgICBueTogMC43NTgsXG4gICAgaW5pdGlhbE93bmVyOiAncm95YWxpc3QnLFxuICAgIGluaXRpYWxHYXJyaXNvbjogNTgsXG4gICAgc3VwcGx5WWllbGQ6IDksXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xpbWEnLFxuICAgIG5hbWU6ICdMaW1hJyxcbiAgICByZWdpb246ICdwZXJ1JyxcbiAgICBueDogMC40NTQsXG4gICAgbnk6IDAuOTAyLFxuICAgIGlzQ2FwaXRhbDogdHJ1ZSxcbiAgICBpbml0aWFsT3duZXI6ICdyb3lhbGlzdCcsXG4gICAgaW5pdGlhbEdhcnJpc29uOiA3OCxcbiAgICBzdXBwbHlZaWVsZDogMTIsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgSU5JVElBTF9SRUdJT05TOiBSZWNvcmQ8UmVnaW9uSWQsIFJlZ2lvblN0YXRlPiA9IHtcbiAgdmVuZXp1ZWxhOiB7XG4gICAgaWQ6ICd2ZW5lenVlbGEnLFxuICAgIG5hbWU6ICdWZW5lenVlbGEnLFxuICAgIHVucmVzdDogMTQsXG4gICAgbW91bnRhaW5Jc29sYXRpb246IDEuMCxcbiAgICBjb2FsaXRpb25zOiB7IGNyZW9sZTogZmFsc2UsIG1lc3Rpem86IGZhbHNlLCBpbmRpZ2Vub3VzOiBmYWxzZSB9LFxuICAgIGVudm95Q29vbGRvd246IDAsXG4gIH0sXG4gIG5ld19ncmFuYWRhOiB7XG4gICAgaWQ6ICduZXdfZ3JhbmFkYScsXG4gICAgbmFtZTogJ05ldyBHcmFuYWRhJyxcbiAgICB1bnJlc3Q6IDE4LFxuICAgIG1vdW50YWluSXNvbGF0aW9uOiAwLjc1LFxuICAgIGNvYWxpdGlvbnM6IHsgY3Jlb2xlOiBmYWxzZSwgbWVzdGl6bzogZmFsc2UsIGluZGlnZW5vdXM6IGZhbHNlIH0sXG4gICAgZW52b3lDb29sZG93bjogMCxcbiAgfSxcbiAgcXVpdG86IHtcbiAgICBpZDogJ3F1aXRvJyxcbiAgICBuYW1lOiAnUXVpdG8nLFxuICAgIHVucmVzdDogMjQsXG4gICAgbW91bnRhaW5Jc29sYXRpb246IDEuMzUsXG4gICAgY29hbGl0aW9uczogeyBjcmVvbGU6IGZhbHNlLCBtZXN0aXpvOiBmYWxzZSwgaW5kaWdlbm91czogZmFsc2UgfSxcbiAgICBlbnZveUNvb2xkb3duOiAwLFxuICB9LFxuICBwZXJ1OiB7XG4gICAgaWQ6ICdwZXJ1JyxcbiAgICBuYW1lOiAnUGVydScsXG4gICAgdW5yZXN0OiAyOCxcbiAgICBtb3VudGFpbklzb2xhdGlvbjogMS41LFxuICAgIGNvYWxpdGlvbnM6IHsgY3Jlb2xlOiBmYWxzZSwgbWVzdGl6bzogZmFsc2UsIGluZGlnZW5vdXM6IGZhbHNlIH0sXG4gICAgZW52b3lDb29sZG93bjogMCxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBST1VURVM6IFJvdXRlRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2NhcmFjYXMtYW5nb3N0dXJhJyxcbiAgICBmcm9tOiAnY2FyYWNhcycsXG4gICAgdG86ICdhbmdvc3R1cmEnLFxuICAgIG5hbWU6ICdPcmlub2NvIFZhbGxleSBSb2FkJyxcbiAgICB0ZXJyYWluOiAndmFsbGV5JyxcbiAgICB0cmF2ZWxUaW1lOiA2LjUsXG4gICAgc3VwcGx5Q29zdDogMTgsXG4gICAgaGF6YXJkUmlzazogJ2Zsb29kJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FyYWNhcy1jYXJ0YWdlbmEnLFxuICAgIGZyb206ICdjYXJhY2FzJyxcbiAgICB0bzogJ2NhcnRhZ2VuYScsXG4gICAgbmFtZTogJ0NhcmliYmVhbiBDb2FzdGFsIFRyYWlsJyxcbiAgICB0ZXJyYWluOiAncml2ZXInLFxuICAgIHRyYXZlbFRpbWU6IDguNSxcbiAgICBzdXBwbHlDb3N0OiAyMixcbiAgICBoYXphcmRSaXNrOiAnZmxvb2QnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbmdvc3R1cmEtdHVuamEnLFxuICAgIGZyb206ICdhbmdvc3R1cmEnLFxuICAgIHRvOiAndHVuamEnLFxuICAgIG5hbWU6ICdQXHUwMEUxcmFtbyBkZSBQaXNiYSBQYXNzJyxcbiAgICB0ZXJyYWluOiAnaGlnaF9wYXNzJyxcbiAgICB0cmF2ZWxUaW1lOiA5LjUsXG4gICAgc3VwcGx5Q29zdDogMjYsXG4gICAgaGF6YXJkUmlzazogJ2JsaXp6YXJkJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FyYWNhcy10dW5qYScsXG4gICAgZnJvbTogJ2NhcmFjYXMnLFxuICAgIHRvOiAndHVuamEnLFxuICAgIG5hbWU6ICdNXHUwMEU5cmlkYSBDbGlmZiBTaG9ydGN1dCcsXG4gICAgdGVycmFpbjogJ2NsaWZmX3Nob3J0Y3V0JyxcbiAgICB0cmF2ZWxUaW1lOiA2LjIsXG4gICAgc3VwcGx5Q29zdDogMjQsXG4gICAgaGF6YXJkUmlzazogJ2NsaWZmJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FydGFnZW5hLXR1bmphJyxcbiAgICBmcm9tOiAnY2FydGFnZW5hJyxcbiAgICB0bzogJ3R1bmphJyxcbiAgICBuYW1lOiAnTWFnZGFsZW5hIFJpdmVyIENyb3NzaW5nJyxcbiAgICB0ZXJyYWluOiAncml2ZXInLFxuICAgIHRyYXZlbFRpbWU6IDcuNSxcbiAgICBzdXBwbHlDb3N0OiAyMCxcbiAgICBoYXphcmRSaXNrOiAnZmxvb2QnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXJ0YWdlbmEtYm9nb3RhJyxcbiAgICBmcm9tOiAnY2FydGFnZW5hJyxcbiAgICB0bzogJ2JvZ290YScsXG4gICAgbmFtZTogJ1VwcGVyIE1hZ2RhbGVuYSBWYWxsZXknLFxuICAgIHRlcnJhaW46ICdyaXZlcicsXG4gICAgdHJhdmVsVGltZTogOC44LFxuICAgIHN1cHBseUNvc3Q6IDIyLFxuICAgIGhhemFyZFJpc2s6ICdmbG9vZCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3R1bmphLWJvZ290YScsXG4gICAgZnJvbTogJ3R1bmphJyxcbiAgICB0bzogJ2JvZ290YScsXG4gICAgbmFtZTogJ0JveWFjXHUwMEUxIEhpZ2hsYW5kIFJvYWQnLFxuICAgIHRlcnJhaW46ICd2YWxsZXknLFxuICAgIHRyYXZlbFRpbWU6IDUuNSxcbiAgICBzdXBwbHlDb3N0OiAxNixcbiAgICBoYXphcmRSaXNrOiAnYmxpenphcmQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib2dvdGEtcG9wYXlhbicsXG4gICAgZnJvbTogJ2JvZ290YScsXG4gICAgdG86ICdwb3BheWFuJyxcbiAgICBuYW1lOiAnUXVpbmRcdTAwRURvIENvcmRpbGxlcmEgUGFzcycsXG4gICAgdGVycmFpbjogJ2hpZ2hfcGFzcycsXG4gICAgdHJhdmVsVGltZTogOC4wLFxuICAgIHN1cHBseUNvc3Q6IDI0LFxuICAgIGhhemFyZFJpc2s6ICdibGl6emFyZCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BvcGF5YW4tcXVpdG8nLFxuICAgIGZyb206ICdwb3BheWFuJyxcbiAgICB0bzogJ3F1aXRvJyxcbiAgICBuYW1lOiAnUGFzdG8gSGlnaGxhbmQgR29yZ2UnLFxuICAgIHRlcnJhaW46ICdoaWdoX3Bhc3MnLFxuICAgIHRyYXZlbFRpbWU6IDguMixcbiAgICBzdXBwbHlDb3N0OiAyNCxcbiAgICBoYXphcmRSaXNrOiAnYmxpenphcmQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwb3BheWFuLWd1YXlhcXVpbCcsXG4gICAgZnJvbTogJ3BvcGF5YW4nLFxuICAgIHRvOiAnZ3VheWFxdWlsJyxcbiAgICBuYW1lOiAnUGFjaWZpYyBDbGlmZiBTaG9ydGN1dCcsXG4gICAgdGVycmFpbjogJ2NsaWZmX3Nob3J0Y3V0JyxcbiAgICB0cmF2ZWxUaW1lOiA2LjgsXG4gICAgc3VwcGx5Q29zdDogMjUsXG4gICAgaGF6YXJkUmlzazogJ2NsaWZmJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncXVpdG8tZ3VheWFxdWlsJyxcbiAgICBmcm9tOiAncXVpdG8nLFxuICAgIHRvOiAnZ3VheWFxdWlsJyxcbiAgICBuYW1lOiAnQ2hpbWJvcmF6byBEZXNjZW50JyxcbiAgICB0ZXJyYWluOiAnaGlnaF9wYXNzJyxcbiAgICB0cmF2ZWxUaW1lOiA3LjIsXG4gICAgc3VwcGx5Q29zdDogMjAsXG4gICAgaGF6YXJkUmlzazogJ2JsaXp6YXJkJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3VheWFxdWlsLWxpbWEnLFxuICAgIGZyb206ICdndWF5YXF1aWwnLFxuICAgIHRvOiAnbGltYScsXG4gICAgbmFtZTogJ1NvdXRoZXJuIEFuZGVhbiBDb3JyaWRvcicsXG4gICAgdGVycmFpbjogJ2NsaWZmX3Nob3J0Y3V0JyxcbiAgICB0cmF2ZWxUaW1lOiA5LjAsXG4gICAgc3VwcGx5Q29zdDogMjgsXG4gICAgaGF6YXJkUmlzazogJ2NsaWZmJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncXVpdG8tbGltYScsXG4gICAgZnJvbTogJ3F1aXRvJyxcbiAgICB0bzogJ2xpbWEnLFxuICAgIG5hbWU6ICdTaWVycmEgUm95YWwgSGlnaHdheScsXG4gICAgdGVycmFpbjogJ2hpZ2hfcGFzcycsXG4gICAgdHJhdmVsVGltZTogMTEuMCxcbiAgICBzdXBwbHlDb3N0OiAzMCxcbiAgICBoYXphcmRSaXNrOiAnYmxpenphcmQnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IERFQ1JFRVM6IENvbnN0aXR1dGlvbmFsRGVjcmVlW10gPSBbXG4gIHtcbiAgICBpZDogJ2NvbmdyZXNzX2FuZ29zdHVyYScsXG4gICAgeWVhcjogMTgxMyxcbiAgICB0aXRsZTogJ0NvbmdyZXNzIG9mIHRoZSBPcmlub2NvJyxcbiAgICBwcm9tcHQ6XG4gICAgICAnRGVsZWdhdGVzIGZyb20gdGhlIHZhbGxleXMgYW5kIGhpZ2hsYW5kcyBkZWJhdGUgaG93IHRvIGdvdmVybiBuZXdseSBsaWJlcmF0ZWQgcHJvdmluY2VzIHNlcGFyYXRlZCBieSB0b3dlcmluZyBtb3VudGFpbiBwYXNzZXMuJyxcbiAgICBmZWRlcmFsOiB7XG4gICAgICB0aXRsZTogJ1Byb3ZpbmNpYWwgQXNzZW1ibGllcycsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ0dyYW50IHJlZ2lvbmFsIGNvdW5jaWxzIGF1dGhvcml0eSBvdmVyIGxvY2FsIGN1c3RvbXMsIG1pbGl0aWFzLCBhbmQgaGlnaGxhbmQgcm9hZCB0b2xscy4nLFxuICAgICAgZWZmZWN0c1N1bW1hcnk6ICcrMTIgQ29oZXNpb24gXHUyMDIyIC0xNiBVbnJlc3QgZXZlcnl3aGVyZSBcdTIwMjIgLTEwJSBTdXBwbHkgc3BlZWQnLFxuICAgICAgY29oZXNpb25EZWx0YTogMTIsXG4gICAgICB1bnJlc3REZWx0YTogLTE2LFxuICAgICAgc3VwcGx5RGVsdGE6IDE1LFxuICAgICAgc3VwcGx5UmF0ZUJvbnVzOiAtMC4wOCxcbiAgICAgIGNvbWJhdEJvbnVzOiAwLFxuICAgICAgZmVkZXJhbFNoaWZ0OiAxLFxuICAgIH0sXG4gICAgY2VudHJhbGl6ZWQ6IHtcbiAgICAgIHRpdGxlOiAnVW5pZmllZCBIaWdoIENvbW1hbmQnLFxuICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICdDb25jZW50cmF0ZSB3YXIgcmVxdWlzaXRpb25zIGFuZCBleGVjdXRpdmUgYXV0aG9yaXR5IGluIG9uZSBjZW50cmFsIGxpYmVyYXRpb24gY291bmNpbC4nLFxuICAgICAgZWZmZWN0c1N1bW1hcnk6ICcrNDUgU3VwcGx5IFx1MjAyMiArMTUlIENvbHVtbiBTdHJlbmd0aCBcdTIwMjIgKzE0IFVucmVzdCBpbiBkaXN0YW50IHJlZ2lvbnMnLFxuICAgICAgY29oZXNpb25EZWx0YTogLTYsXG4gICAgICB1bnJlc3REZWx0YTogMTQsXG4gICAgICBzdXBwbHlEZWx0YTogNDUsXG4gICAgICBzdXBwbHlSYXRlQm9udXM6IDAuMTQsXG4gICAgICBjb21iYXRCb251czogMC4xNSxcbiAgICAgIGZlZGVyYWxTaGlmdDogLTEsXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2hhcnRlcl9jdWN1dGEnLFxuICAgIHllYXI6IDE4MTcsXG4gICAgdGl0bGU6ICdDaGFydGVyIG9mIHRoZSBDb3JkaWxsZXJhcycsXG4gICAgcHJvbXB0OlxuICAgICAgJ1dpdGggTmV3IEdyYW5hZGEgb3BlbmluZyB0byB0aGUgcmVwdWJsaWMsIG1lcmNoYW50cyBpbiBDYXJhY2FzIGFuZCBoaWdobGFuZCBlbGRlcnMgaW4gUXVpdG8gZGVtYW5kIGNsYXJpdHkgb24gdGF4YXRpb24gYW5kIHNlYXRzLicsXG4gICAgZmVkZXJhbDoge1xuICAgICAgdGl0bGU6ICdDb25mZWRlcmF0ZWQgU2VuYXRlJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnR3VhcmFudGVlIGVxdWFsIHJlZ2lvbmFsIHJlcHJlc2VudGF0aW9uIGFuZCBzaGFyZWQgdHJlYXN1cnkgZGlzYnVyc2VtZW50cyBhY3Jvc3MgdGhlIEFuZGVzLicsXG4gICAgICBlZmZlY3RzU3VtbWFyeTogJysxNCBDb2hlc2lvbiBcdTIwMjIgLTE4IFVucmVzdCBldmVyeXdoZXJlIFx1MjAyMiArMjAgU3VwcGx5JyxcbiAgICAgIGNvaGVzaW9uRGVsdGE6IDE0LFxuICAgICAgdW5yZXN0RGVsdGE6IC0xOCxcbiAgICAgIHN1cHBseURlbHRhOiAyMCxcbiAgICAgIHN1cHBseVJhdGVCb251czogLTAuMDUsXG4gICAgICBjb21iYXRCb251czogMC4wNCxcbiAgICAgIGZlZGVyYWxTaGlmdDogMSxcbiAgICB9LFxuICAgIGNlbnRyYWxpemVkOiB7XG4gICAgICB0aXRsZTogJ0NlbnRyYWxpemVkIFJlcHVibGljJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnRXN0YWJsaXNoIGEgc2luZ2xlIGNhcGl0YWwgdHJlYXN1cnkgYW5kIGRpcmVjdCBnb3Zlcm5vcnMgYXBwb2ludGVkIGZyb20gdGhlIGhpZ2hsYW5kIGNlbnRlci4nLFxuICAgICAgZWZmZWN0c1N1bW1hcnk6ICcrNTUgU3VwcGx5IFx1MjAyMiArMTglIFN1cHBseSBJbmNvbWUgXHUyMDIyICsxNiBVbnJlc3QgaW4gb3V0ZXIgcmVnaW9ucycsXG4gICAgICBjb2hlc2lvbkRlbHRhOiAtOCxcbiAgICAgIHVucmVzdERlbHRhOiAxNixcbiAgICAgIHN1cHBseURlbHRhOiA1NSxcbiAgICAgIHN1cHBseVJhdGVCb251czogMC4xOCxcbiAgICAgIGNvbWJhdEJvbnVzOiAwLjEyLFxuICAgICAgZmVkZXJhbFNoaWZ0OiAtMSxcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdwYWN0X2d1YXlhcycsXG4gICAgeWVhcjogMTgyMSxcbiAgICB0aXRsZTogJ0FuZGVhbiBSb2FkcyAmIENvYWxpdGlvbnMgUGFjdCcsXG4gICAgcHJvbXB0OlxuICAgICAgJ0Nyb3NzaW5nIHRoZSBzb3V0aGVybiBzaWVycmEgc3RyYWlucyBzdXBwbHkgbGluZXMuIFJlZ2lvbmFsIGxlYWRlcnMgcHJvcG9zZSBjb21wZXRpbmcgcGxhbnMgZm9yIEluZGlnZW5vdXMgdHJpYnV0ZSBhbmQgbWlsaXRpYSBzZXJ2aWNlLicsXG4gICAgZmVkZXJhbDoge1xuICAgICAgdGl0bGU6ICdBdXRvbm9teSAmIE1vdW50YWluIEd1aWxkcycsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ1JlY29nbml6ZSBJbmRpZ2Vub3VzIGhpZ2hsYW5kIGNvdW5jaWxzIGFuZCBNZXN0aXpvIHRvd24gY2hhcnRlcnMgaW4gZXhjaGFuZ2UgZm9yIGd1aWRlIG5ldHdvcmtzLicsXG4gICAgICBlZmZlY3RzU3VtbWFyeTogJysxMiBDb2hlc2lvbiBcdTIwMjIgLTE1IFVucmVzdCBcdTIwMjIgSGFsdmVzIG1vdW50YWluIGF0dHJpdGlvbicsXG4gICAgICBjb2hlc2lvbkRlbHRhOiAxMixcbiAgICAgIHVucmVzdERlbHRhOiAtMTUsXG4gICAgICBzdXBwbHlEZWx0YTogMjUsXG4gICAgICBzdXBwbHlSYXRlQm9udXM6IDAuMDUsXG4gICAgICBjb21iYXRCb251czogMC4wNSxcbiAgICAgIGZlZGVyYWxTaGlmdDogMSxcbiAgICB9LFxuICAgIGNlbnRyYWxpemVkOiB7XG4gICAgICB0aXRsZTogJ0NvbnRpbmVudGFsIENvbnNjcmlwdGlvbicsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ0VuZm9yY2UgdW5pZm9ybSBtaWxpdGFyeSBsZXZpZXMgYWNyb3NzIGFsbCBkZXBhcnRtZW50cyB0byBwdXNoIHN3aWZ0bHkgdG93YXJkIExpbWEuJyxcbiAgICAgIGVmZmVjdHNTdW1tYXJ5OiAnKzQwIFN1cHBseSBcdTIwMjIgKzIwJSBDb2x1bW4gU3RyZW5ndGggXHUyMDIyICsxOCBVbnJlc3QgaW4gUXVpdG8gJiBQZXJ1JyxcbiAgICAgIGNvaGVzaW9uRGVsdGE6IC0xMCxcbiAgICAgIHVucmVzdERlbHRhOiAxOCxcbiAgICAgIHN1cHBseURlbHRhOiA0MCxcbiAgICAgIHN1cHBseVJhdGVCb251czogMC4xMixcbiAgICAgIGNvbWJhdEJvbnVzOiAwLjIsXG4gICAgICBmZWRlcmFsU2hpZnQ6IC0xLFxuICAgIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbnZlbnRpb25fb2NhbmEnLFxuICAgIHllYXI6IDE4MjUsXG4gICAgdGl0bGU6ICdHcmFuZCBDb25zdGl0dXRpb25hbCBDb252ZW50aW9uJyxcbiAgICBwcm9tcHQ6XG4gICAgICAnUml2YWwgZ2VuZXJhbHMgd2FybiB0aGF0IGEgdmFzdCBtb3VudGFpbm91cyByZXB1YmxpYyBjYW5ub3Qgc3Vydml2ZSB1bmRlciByaWdpZCBydWxlLCB3aGlsZSBjZW50cmFsaXN0cyBmZWFyIHNwbGludGVyaW5nLicsXG4gICAgZmVkZXJhbDoge1xuICAgICAgdGl0bGU6ICdGZWRlcmFsIFVuaW9uIG9mIFJlcHVibGljcycsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ1RyYW5zZm9ybSBHcmFuIENvbG9tYmlhIGludG8gYSBmZWRlcmF0ZWQgbGVhZ3VlIG9mIHNvdmVyZWlnbiBBbmRlYW4gc3RhdGVzIGJvdW5kIGJ5IG11dHVhbCBkZWZlbnNlLicsXG4gICAgICBlZmZlY3RzU3VtbWFyeTogJysxOCBDb2hlc2lvbiBcdTIwMjIgLTIyIFVucmVzdCBldmVyeXdoZXJlIFx1MjAyMiBTdGFiaWxpemVzIFVuaW9uJyxcbiAgICAgIGNvaGVzaW9uRGVsdGE6IDE4LFxuICAgICAgdW5yZXN0RGVsdGE6IC0yMixcbiAgICAgIHN1cHBseURlbHRhOiAyMCxcbiAgICAgIHN1cHBseVJhdGVCb251czogMCxcbiAgICAgIGNvbWJhdEJvbnVzOiAwLjA1LFxuICAgICAgZmVkZXJhbFNoaWZ0OiAxLFxuICAgIH0sXG4gICAgY2VudHJhbGl6ZWQ6IHtcbiAgICAgIHRpdGxlOiAnU3VwcmVtZSBFeGVjdXRpdmUgTWFuZGF0ZScsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ1N1c3BlbmQgcHJvdmluY2lhbCB2ZXRvZXMgYW5kIHJ1bGUgYnkgZW1lcmdlbmN5IGRlY3JlZSB1bnRpbCBldmVyeSByb3lhbGlzdCBiYXN0aW9uIGZhbGxzLicsXG4gICAgICBlZmZlY3RzU3VtbWFyeTogJys2MCBTdXBwbHkgXHUyMDIyICsyMiUgQ29sdW1uIFN0cmVuZ3RoIFx1MjAyMiArMjIgVW5yZXN0IGV2ZXJ5d2hlcmUnLFxuICAgICAgY29oZXNpb25EZWx0YTogLTE0LFxuICAgICAgdW5yZXN0RGVsdGE6IDIyLFxuICAgICAgc3VwcGx5RGVsdGE6IDYwLFxuICAgICAgc3VwcGx5UmF0ZUJvbnVzOiAwLjIsXG4gICAgICBjb21iYXRCb251czogMC4yMixcbiAgICAgIGZlZGVyYWxTaGlmdDogLTEsXG4gICAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT0FMSVRJT05fQ09TVFM6IFJlY29yZDwnY3Jlb2xlJyB8ICdtZXN0aXpvJyB8ICdpbmRpZ2Vub3VzJywgbnVtYmVyPiA9IHtcbiAgY3Jlb2xlOiAyOCxcbiAgbWVzdGl6bzogMzAsXG4gIGluZGlnZW5vdXM6IDI2LFxufTtcblxuZXhwb3J0IGNvbnN0IEVOVk9ZX0NPU1QgPSAyMjtcbmV4cG9ydCBjb25zdCBCUkFDRV9IQVpBUkRfQ09TVCA9IDE1O1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvU3lzdGVtIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdwZWFrc19ncmFuX2NvbG9tYmlhX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICAgIGJnbV9hbmRlczogJ2Fzc2V0cy9hdWRpby9iZ21fYW5kZXMubXAzJyxcbiAgICAgICAgbWFyY2g6ICdhc3NldHMvYXVkaW8vc2Z4X21hcmNoLndhdicsXG4gICAgICAgIHNraXJtaXNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9za2lybWlzaC53YXYnLFxuICAgICAgICBsaWJlcmF0ZTogJ2Fzc2V0cy9hdWRpby9zZnhfbGliZXJhdGUud2F2JyxcbiAgICAgICAgZGVjcmVlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWNyZWUud2F2JyxcbiAgICAgICAgaGF6YXJkOiAnYXNzZXRzL2F1ZGlvL3NmeF9oYXphcmQud2F2JyxcbiAgICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2JyxcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1ZGlvIGxvYWQgZXJyb3JzIGluIGhlYWRsZXNzIG9yIHJlc3RyaWN0ZWQgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbV9hbmRlcycsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChcbiAgICBrZXk6ICdtYXJjaCcgfCAnc2tpcm1pc2gnIHwgJ2xpYmVyYXRlJyB8ICdkZWNyZWUnIHwgJ2hhemFyZCcgfCAnY2xpY2snIHwgJ3ZpY3RvcnknLFxuICAgIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH1cbiAgKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwge1xuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC43MixcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQlJBQ0VfSEFaQVJEX0NPU1QsXG4gIENJVElFUyxcbiAgQ09BTElUSU9OX0NPU1RTLFxuICBERUNSRUVTLFxuICBFTlZPWV9DT1NULFxuICBJTklUSUFMX1JFR0lPTlMsXG4gIFJPVVRFUyxcbn0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHtcbiAgQWN0aXZlSGF6YXJkLFxuICBDaXR5SWQsXG4gIENpdHlTdGF0ZSxcbiAgQ29hbGl0aW9uVHlwZSxcbiAgQ29sdW1uVW5pdCxcbiAgQ29uc3RpdHV0aW9uYWxEZWNyZWUsXG4gIEdhbWVTbmFwc2hvdCxcbiAgSGF6YXJkVHlwZSxcbiAgUmVnaW9uSWQsXG4gIFJlZ2lvblN0YXRlLFxuICBSb3V0ZURlZixcbiAgU2NyZWVuTW9kZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlX2NoYW5nZTogKCkgPT4gdm9pZDtcbiAgbGliZXJhdGU6IChwYXlsb2FkOiB7IGNpdHlJZDogQ2l0eUlkOyByZWdpb246IFJlZ2lvbklkOyBueDogbnVtYmVyOyBueTogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIHNraXJtaXNoOiAocGF5bG9hZDogeyBjaXR5SWQ6IENpdHlJZDsgbng6IG51bWJlcjsgbnk6IG51bWJlcjsgd29uOiBib29sZWFuIH0pID0+IHZvaWQ7XG4gIG1hcmNoOiAocGF5bG9hZDogeyBjb2x1bW46IENvbHVtblVuaXQgfSkgPT4gdm9pZDtcbiAgZW52b3k6IChwYXlsb2FkOiB7IHJlZ2lvbjogUmVnaW9uSWQ7IGNpdHlJZDogQ2l0eUlkOyBueDogbnVtYmVyOyBueTogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIGhhemFyZDogKHBheWxvYWQ6IHsgaGF6YXJkOiBBY3RpdmVIYXphcmQ7IHJvdXRlOiBSb3V0ZURlZiB9KSA9PiB2b2lkO1xuICBicmFjZTogKHBheWxvYWQ6IHsgY29sdW1uSWQ6IHN0cmluZyB9KSA9PiB2b2lkO1xuICBkZWNyZWVfcmVhZHk6IChwYXlsb2FkOiB7IGRlY3JlZTogQ29uc3RpdHV0aW9uYWxEZWNyZWUgfSkgPT4gdm9pZDtcbiAgZGVjcmVlX3NpZ25lZDogKHBheWxvYWQ6IHsgY2hvaWNlOiAnZmVkZXJhbCcgfCAnY2VudHJhbGl6ZWQnOyB0aXRsZTogc3RyaW5nIH0pID0+IHZvaWQ7XG4gIHVwcmlzaW5nOiAocGF5bG9hZDogeyBjaXR5SWQ6IENpdHlJZDsgcmVnaW9uOiBSZWdpb25JZCB9KSA9PiB2b2lkO1xuICB0b2FzdDogKG1lc3NhZ2U6IHN0cmluZykgPT4gdm9pZDtcbiAgZ2FtZW92ZXI6IChwYXlsb2FkOiB7IHZpY3Rvcnk6IGJvb2xlYW47IHJlYXNvbjogc3RyaW5nIH0pID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBDYW1wYWlnblNpbSBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyB5ZWFyID0gMTgxMC4wO1xuICBwdWJsaWMgc3VwcGx5ID0gMTI1O1xuICBwdWJsaWMgY29oZXNpb24gPSA4MDtcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgc3BlZWQ6IDEgfCAyID0gMTtcbiAgcHVibGljIHZpY3RvcnkgPSBmYWxzZTtcbiAgcHVibGljIGVuZFJlYXNvbiA9ICcnO1xuICBwdWJsaWMgZmVkZXJhbEJhbGFuY2UgPSAwOyAvLyBwb3NpdGl2ZSA9IGZlZGVyYWwsIG5lZ2F0aXZlID0gY2VudHJhbGl6ZWRcbiAgcHVibGljIHN1cHBseVJhdGVNdWx0ID0gMS4wO1xuICBwdWJsaWMgY29tYmF0TXVsdCA9IDEuMDtcblxuICBwdWJsaWMgY2l0aWVzOiBSZWNvcmQ8Q2l0eUlkLCBDaXR5U3RhdGU+ID0ge30gYXMgUmVjb3JkPENpdHlJZCwgQ2l0eVN0YXRlPjtcbiAgcHVibGljIHJlZ2lvbnM6IFJlY29yZDxSZWdpb25JZCwgUmVnaW9uU3RhdGU+ID0ge30gYXMgUmVjb3JkPFJlZ2lvbklkLCBSZWdpb25TdGF0ZT47XG4gIHB1YmxpYyBjb2x1bW5zOiBDb2x1bW5Vbml0W10gPSBbXTtcbiAgcHVibGljIGhhemFyZHM6IEFjdGl2ZUhhemFyZFtdID0gW107XG4gIHB1YmxpYyBzZWxlY3RlZENpdHlJZDogQ2l0eUlkID0gJ2NhcmFjYXMnO1xuICBwdWJsaWMgcGVuZGluZ0RlY3JlZTogQ29uc3RpdHV0aW9uYWxEZWNyZWUgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGRlY3JlZUluZGV4ID0gMDtcbiAgcHJpdmF0ZSBuZXh0SWQgPSAxO1xuICBwcml2YXRlIGhhemFyZFRpbWVyID0gOC41O1xuICBwcml2YXRlIHJveWFsaXN0VGltZXIgPSAxNi4wO1xuICBwcml2YXRlIHN0YXRlRW1pdEFjY3VtID0gMDtcbiAgcHJpdmF0ZSBybmdTdGF0ZSA9IDE4MTAwNzIwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5yZXNldCgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmFuZCgpOiBudW1iZXIge1xuICAgIC8vIERldGVybWluaXN0aWMgTXVsYmVycnkzMi1zdHlsZSBzdGVwXG4gICAgbGV0IHQgPSAodGhpcy5ybmdTdGF0ZSArPSAweDZkMmI3OWY1KTtcbiAgICB0ID0gTWF0aC5pbXVsKHQgXiAodCA+Pj4gMTUpLCB0IHwgMSk7XG4gICAgdCBePSB0ICsgTWF0aC5pbXVsKHQgXiAodCA+Pj4gNyksIHQgfCA2MSk7XG4gICAgcmV0dXJuICgodCBeICh0ID4+PiAxNCkpID4+PiAwKSAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQodGFyZ2V0U2NyZWVuOiBTY3JlZW5Nb2RlID0gJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB0YXJnZXRTY3JlZW47XG4gICAgdGhpcy55ZWFyID0gMTgxMC4wO1xuICAgIHRoaXMuc3VwcGx5ID0gMTI1O1xuICAgIHRoaXMuY29oZXNpb24gPSA4MDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgIHRoaXMuZW5kUmVhc29uID0gJyc7XG4gICAgdGhpcy5mZWRlcmFsQmFsYW5jZSA9IDA7XG4gICAgdGhpcy5zdXBwbHlSYXRlTXVsdCA9IDEuMDtcbiAgICB0aGlzLmNvbWJhdE11bHQgPSAxLjA7XG4gICAgdGhpcy5jb2x1bW5zID0gW107XG4gICAgdGhpcy5oYXphcmRzID0gW107XG4gICAgdGhpcy5zZWxlY3RlZENpdHlJZCA9ICdjYXJhY2FzJztcbiAgICB0aGlzLnBlbmRpbmdEZWNyZWUgPSBudWxsO1xuICAgIHRoaXMuZGVjcmVlSW5kZXggPSAwO1xuICAgIHRoaXMubmV4dElkID0gMTtcbiAgICB0aGlzLmhhemFyZFRpbWVyID0gNy4wO1xuICAgIHRoaXMucm95YWxpc3RUaW1lciA9IDE4LjA7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDE4MTAwNzIwO1xuXG4gICAgdGhpcy5jaXRpZXMgPSB7fSBhcyBSZWNvcmQ8Q2l0eUlkLCBDaXR5U3RhdGU+O1xuICAgIGZvciAoY29uc3QgZGVmIG9mIENJVElFUykge1xuICAgICAgdGhpcy5jaXRpZXNbZGVmLmlkXSA9IHtcbiAgICAgICAgLi4uZGVmLFxuICAgICAgICBvd25lcjogZGVmLmluaXRpYWxPd25lcixcbiAgICAgICAgZ2Fycmlzb246IGRlZi5pbml0aWFsR2Fycmlzb24sXG4gICAgICAgIHNraXJtaXNoVGltZXI6IDAsXG4gICAgICAgIGlua1B1bHNlOiAwLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLnJlZ2lvbnMgPSB7fSBhcyBSZWNvcmQ8UmVnaW9uSWQsIFJlZ2lvblN0YXRlPjtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhJTklUSUFMX1JFR0lPTlMpIGFzIFJlZ2lvbklkW10pIHtcbiAgICAgIGNvbnN0IHIgPSBJTklUSUFMX1JFR0lPTlNba2V5XTtcbiAgICAgIHRoaXMucmVnaW9uc1trZXldID0ge1xuICAgICAgICAuLi5yLFxuICAgICAgICBjb2FsaXRpb25zOiB7IC4uLnIuY29hbGl0aW9ucyB9LFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBJbW1lZGlhdGUgZnJvbnRsaW5lIHNraXJtaXNoIGluIHRoZSBWZW5lenVlbGFuIHZhbGxleXMhXG4gICAgLy8gQSB2YW5ndWFyZCBjb2x1bW4gaXMgYWxyZWFkeSBtYXJjaGluZyBmcm9tIENhcmFjYXMgdG93YXJkIEFuZ29zdHVyYSxcbiAgICAvLyB3aGlsZSBBbmdvc3R1cmEgaXMgYWN0aXZlbHkgY29udGVzdGVkIHNvIGdhbWVwbGF5IGZlZWxzIGFsaXZlIGltbWVkaWF0ZWx5LlxuICAgIHRoaXMuY2l0aWVzLmFuZ29zdHVyYS5za2lybWlzaFRpbWVyID0gMi42O1xuICAgIGNvbnN0IG9wZW5pbmdSb3V0ZSA9IHRoaXMuZmluZFJvdXRlKCdjYXJhY2FzJywgJ2FuZ29zdHVyYScpO1xuICAgIGlmIChvcGVuaW5nUm91dGUpIHtcbiAgICAgIHRoaXMuY29sdW1ucy5wdXNoKHtcbiAgICAgICAgaWQ6IGBjb2xfJHt0aGlzLm5leHRJZCsrfWAsXG4gICAgICAgIGZhY3Rpb246ICdyZXB1YmxpYycsXG4gICAgICAgIGZyb206ICdjYXJhY2FzJyxcbiAgICAgICAgdG86ICdhbmdvc3R1cmEnLFxuICAgICAgICByb3V0ZUlkOiBvcGVuaW5nUm91dGUuaWQsXG4gICAgICAgIHByb2dyZXNzOiAwLjM1LFxuICAgICAgICBkdXJhdGlvbjogb3BlbmluZ1JvdXRlLnRyYXZlbFRpbWUsXG4gICAgICAgIHN0cmVuZ3RoOiA0NixcbiAgICAgICAgc3VwcGx5OiAxMDAsXG4gICAgICAgIG1heFN1cHBseTogMTAwLFxuICAgICAgICBoYXphcmRIaXQ6IG51bGwsXG4gICAgICAgIGJyYWNlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBTcGF3biBhbiBlYXJseSBibGl6emFyZCBvbiBQXHUwMEUxcmFtbyBkZSBQaXNiYSBzbyBoaWdoLWFsdGl0dWRlIGhhemFyZHMgYXJlIGltbWVkaWF0ZWx5IHZpc2libGVcbiAgICBjb25zdCBwaXNiYSA9IFJPVVRFUy5maW5kKChyKSA9PiByLmlkID09PSAnYW5nb3N0dXJhLXR1bmphJyk7XG4gICAgaWYgKHBpc2JhKSB7XG4gICAgICB0aGlzLmhhemFyZHMucHVzaCh7XG4gICAgICAgIGlkOiBgaGF6XyR7dGhpcy5uZXh0SWQrK31gLFxuICAgICAgICByb3V0ZUlkOiBwaXNiYS5pZCxcbiAgICAgICAgdHlwZTogJ2JsaXp6YXJkJyxcbiAgICAgICAgcmVtYWluaW5nOiAxOCxcbiAgICAgICAgZHVyYXRpb246IDE4LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydENhbXBhaWduKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5yZXNldCgncGxheWluZycpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnMTgxMDogRnJvbnRsaW5lIHZhbmd1YXJkIGVuZ2FnZXMgaW4gdGhlIE9yaW5vY28gdmFsbGV5IScpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVfY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgc2V0U3BlZWQoczogMSB8IDIpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkID0gcztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVfY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2l0eShpZDogQ2l0eUlkKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmNpdGllc1tpZF0pIHJldHVybjtcbiAgICB0aGlzLnNlbGVjdGVkQ2l0eUlkID0gaWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDb25uZWN0ZWRSb3V0ZXMoY2l0eUlkOiBDaXR5SWQpOiBSb3V0ZURlZltdIHtcbiAgICByZXR1cm4gUk9VVEVTLmZpbHRlcigocikgPT4gci5mcm9tID09PSBjaXR5SWQgfHwgci50byA9PT0gY2l0eUlkKTtcbiAgfVxuXG4gIHB1YmxpYyBmaW5kUm91dGUoYTogQ2l0eUlkLCBiOiBDaXR5SWQpOiBSb3V0ZURlZiB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIFJPVVRFUy5maW5kKFxuICAgICAgKHIpID0+IChyLmZyb20gPT09IGEgJiYgci50byA9PT0gYikgfHwgKHIuZnJvbSA9PT0gYiAmJiByLnRvID09PSBhKVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hDb2x1bW4oZnJvbTogQ2l0eUlkLCB0bzogQ2l0eUlkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBvcmlnaW4gPSB0aGlzLmNpdGllc1tmcm9tXTtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5jaXRpZXNbdG9dO1xuICAgIGNvbnN0IHJvdXRlID0gdGhpcy5maW5kUm91dGUoZnJvbSwgdG8pO1xuICAgIGlmICghb3JpZ2luIHx8ICFkZXN0IHx8ICFyb3V0ZSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChvcmlnaW4ub3duZXIgIT09ICdyZXB1YmxpYycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAob3JpZ2luLmdhcnJpc29uIDwgMTgpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtvcmlnaW4ubmFtZX0gZ2Fycmlzb24gaXMgdG9vIGxvdyB0byBtYXJjaC5gKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBjb25zdCByZWdpb24gPSB0aGlzLnJlZ2lvbnNbb3JpZ2luLnJlZ2lvbl07XG4gICAgY29uc3QgZWZmZWN0aXZlQ29zdCA9IHJlZ2lvbi5jb2FsaXRpb25zLmluZGlnZW5vdXNcbiAgICAgID8gTWF0aC5yb3VuZChyb3V0ZS5zdXBwbHlDb3N0ICogMC43OClcbiAgICAgIDogcm91dGUuc3VwcGx5Q29zdDtcblxuICAgIGlmICh0aGlzLnN1cHBseSA8IGVmZmVjdGl2ZUNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke2VmZmVjdGl2ZUNvc3R9IFN1cHBseSB0byBjcm9zcyAke3JvdXRlLm5hbWV9LmApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuc3VwcGx5IC09IGVmZmVjdGl2ZUNvc3Q7XG4gICAgY29uc3Qgc2VuZFN0cmVuZ3RoID0gTWF0aC5tYXgoMTYsIE1hdGgucm91bmQob3JpZ2luLmdhcnJpc29uICogMC42MikpO1xuICAgIG9yaWdpbi5nYXJyaXNvbiA9IE1hdGgubWF4KDEyLCBvcmlnaW4uZ2Fycmlzb24gLSBNYXRoLnJvdW5kKHNlbmRTdHJlbmd0aCAqIDAuNTUpKTtcblxuICAgIGNvbnN0IG1lc3Rpem9Cb251cyA9IHJlZ2lvbi5jb2FsaXRpb25zLm1lc3Rpem8gPyAxLjE4IDogMS4wO1xuICAgIGNvbnN0IGZpbmFsU3RyZW5ndGggPSBNYXRoLnJvdW5kKHNlbmRTdHJlbmd0aCAqIHRoaXMuY29tYmF0TXVsdCAqIG1lc3Rpem9Cb251cyk7XG5cbiAgICBjb25zdCBkdXJhdGlvbiA9XG4gICAgICByb3V0ZS50ZXJyYWluID09PSAnY2xpZmZfc2hvcnRjdXQnXG4gICAgICAgID8gcm91dGUudHJhdmVsVGltZSAqIDAuODhcbiAgICAgICAgOiByb3V0ZS50cmF2ZWxUaW1lO1xuXG4gICAgY29uc3QgY29sdW1uOiBDb2x1bW5Vbml0ID0ge1xuICAgICAgaWQ6IGBjb2xfJHt0aGlzLm5leHRJZCsrfWAsXG4gICAgICBmYWN0aW9uOiAncmVwdWJsaWMnLFxuICAgICAgZnJvbSxcbiAgICAgIHRvLFxuICAgICAgcm91dGVJZDogcm91dGUuaWQsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIGR1cmF0aW9uLFxuICAgICAgc3RyZW5ndGg6IGZpbmFsU3RyZW5ndGgsXG4gICAgICBzdXBwbHk6IDEwMCxcbiAgICAgIG1heFN1cHBseTogMTAwLFxuICAgICAgaGF6YXJkSGl0OiBudWxsLFxuICAgICAgYnJhY2VkOiBmYWxzZSxcbiAgICB9O1xuXG4gICAgdGhpcy5jb2x1bW5zLnB1c2goY29sdW1uKTtcbiAgICB0aGlzLmVtaXQoJ21hcmNoJywgeyBjb2x1bW4gfSk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBDb2x1bW4gZGlzcGF0Y2hlZCBhbG9uZyAke3JvdXRlLm5hbWV9IHRvICR7ZGVzdC5uYW1lfS5gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJhbGx5Q29hbGl0aW9uKHJlZ2lvbklkOiBSZWdpb25JZCwgdHlwZTogQ29hbGl0aW9uVHlwZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcmVnaW9uID0gdGhpcy5yZWdpb25zW3JlZ2lvbklkXTtcbiAgICBpZiAoIXJlZ2lvbiB8fCByZWdpb24uY29hbGl0aW9uc1t0eXBlXSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgLy8gTXVzdCBob2xkIGF0IGxlYXN0IG9uZSBjaXR5IGluIHRoYXQgcmVnaW9uXG4gICAgY29uc3QgaGFzQ2l0eSA9IE9iamVjdC52YWx1ZXModGhpcy5jaXRpZXMpLnNvbWUoXG4gICAgICAoYykgPT4gYy5yZWdpb24gPT09IHJlZ2lvbklkICYmIGMub3duZXIgPT09ICdyZXB1YmxpYydcbiAgICApO1xuICAgIGlmICghaGFzQ2l0eSkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBMaWJlcmF0ZSBhIGNpdHkgaW4gJHtyZWdpb24ubmFtZX0gZmlyc3QuYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3QgY29zdCA9IENPQUxJVElPTl9DT1NUU1t0eXBlXTtcbiAgICBpZiAodGhpcy5zdXBwbHkgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5lZWQgJHtjb3N0fSBTdXBwbHkgdG8gcmFsbHkgJHt0eXBlfSBjb2FsaXRpb24uYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5zdXBwbHkgLT0gY29zdDtcbiAgICByZWdpb24uY29hbGl0aW9uc1t0eXBlXSA9IHRydWU7XG4gICAgcmVnaW9uLnVucmVzdCA9IE1hdGgubWF4KDAsIHJlZ2lvbi51bnJlc3QgLSAxNik7XG4gICAgdGhpcy5jb2hlc2lvbiA9IE1hdGgubWluKDEwMCwgdGhpcy5jb2hlc2lvbiArIDUpO1xuICAgIHRoaXMuc2NvcmUgKz0gMTgwO1xuXG4gICAgLy8gVHJpZ2dlciBpbmsgcHVsc2Ugb24gYSBsaWJlcmF0ZWQgY2l0eSBpbiB0aGF0IHJlZ2lvblxuICAgIGNvbnN0IHJlcENpdHkgPSBPYmplY3QudmFsdWVzKHRoaXMuY2l0aWVzKS5maW5kKFxuICAgICAgKGMpID0+IGMucmVnaW9uID09PSByZWdpb25JZCAmJiBjLm93bmVyID09PSAncmVwdWJsaWMnXG4gICAgKTtcbiAgICBpZiAocmVwQ2l0eSkge1xuICAgICAgcmVwQ2l0eS5pbmtQdWxzZSA9IDEuMDtcbiAgICAgIHRoaXMuZW1pdCgnZW52b3knLCB7XG4gICAgICAgIHJlZ2lvbjogcmVnaW9uSWQsXG4gICAgICAgIGNpdHlJZDogcmVwQ2l0eS5pZCxcbiAgICAgICAgbng6IHJlcENpdHkubngsXG4gICAgICAgIG55OiByZXBDaXR5Lm55LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgbGFiZWxzOiBSZWNvcmQ8Q29hbGl0aW9uVHlwZSwgc3RyaW5nPiA9IHtcbiAgICAgIGNyZW9sZTogJ0NyZW9sZSBBc3NlbWJseSAoK1N1cHBseSknLFxuICAgICAgbWVzdGl6bzogJ01lc3Rpem8gTWlsaXRpYSAoK0NvbWJhdCknLFxuICAgICAgaW5kaWdlbm91czogJ0luZGlnZW5vdXMgR3VpZGVzICgtTW91bnRhaW4gQXR0cml0aW9uKScsXG4gICAgfTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7cmVnaW9uLm5hbWV9OiAke2xhYmVsc1t0eXBlXX0gcmFsbGllZCFgKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNlbmRFbnZveShyZWdpb25JZDogUmVnaW9uSWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHJlZ2lvbiA9IHRoaXMucmVnaW9uc1tyZWdpb25JZF07XG4gICAgaWYgKCFyZWdpb24gfHwgcmVnaW9uLmVudm95Q29vbGRvd24gPiAwKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3VwcGx5IDwgRU5WT1lfQ09TVCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7RU5WT1lfQ09TVH0gU3VwcGx5IHRvIGRpc3BhdGNoIGEgZGlwbG9tYXRpYyBlbnZveS5gKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN1cHBseSAtPSBFTlZPWV9DT1NUO1xuICAgIHJlZ2lvbi5lbnZveUNvb2xkb3duID0gMTQ7XG4gICAgcmVnaW9uLnVucmVzdCA9IE1hdGgubWF4KDAsIHJlZ2lvbi51bnJlc3QgLSAyNik7XG4gICAgdGhpcy5jb2hlc2lvbiA9IE1hdGgubWluKDEwMCwgdGhpcy5jb2hlc2lvbiArIDYpO1xuICAgIHRoaXMuc2NvcmUgKz0gMTIwO1xuXG4gICAgLy8gSWYgYSBjaXR5IGluIHRoaXMgcmVnaW9uIGlzIGluIHJlYmVsIHVwcmlzaW5nLCBlbnZveSBjYWxtcyBpdCBiYWNrIHRvIHJlcHVibGljXG4gICAgY29uc3QgcmViZWxDaXR5ID0gT2JqZWN0LnZhbHVlcyh0aGlzLmNpdGllcykuZmluZChcbiAgICAgIChjKSA9PiBjLnJlZ2lvbiA9PT0gcmVnaW9uSWQgJiYgYy5vd25lciA9PT0gJ3JlYmVsJ1xuICAgICk7XG4gICAgaWYgKHJlYmVsQ2l0eSkge1xuICAgICAgcmViZWxDaXR5Lm93bmVyID0gJ3JlcHVibGljJztcbiAgICAgIHJlYmVsQ2l0eS5nYXJyaXNvbiA9IE1hdGgubWF4KDMwLCByZWJlbENpdHkuZ2Fycmlzb24pO1xuICAgICAgcmViZWxDaXR5Lmlua1B1bHNlID0gMS4wO1xuICAgICAgdGhpcy5lbWl0KCdsaWJlcmF0ZScsIHtcbiAgICAgICAgY2l0eUlkOiByZWJlbENpdHkuaWQsXG4gICAgICAgIHJlZ2lvbjogcmVnaW9uSWQsXG4gICAgICAgIG54OiByZWJlbENpdHkubngsXG4gICAgICAgIG55OiByZWJlbENpdHkubnksXG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgRW52b3kgbmVnb3RpYXRlZCBwZWFjZSBpbiAke3JlYmVsQ2l0eS5uYW1lfSFgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgdGFyZ2V0Q2l0eSA9XG4gICAgICAgIE9iamVjdC52YWx1ZXModGhpcy5jaXRpZXMpLmZpbmQoXG4gICAgICAgICAgKGMpID0+IGMucmVnaW9uID09PSByZWdpb25JZCAmJiBjLm93bmVyID09PSAncmVwdWJsaWMnXG4gICAgICAgICkgPz8gT2JqZWN0LnZhbHVlcyh0aGlzLmNpdGllcykuZmluZCgoYykgPT4gYy5yZWdpb24gPT09IHJlZ2lvbklkKTtcbiAgICAgIGlmICh0YXJnZXRDaXR5KSB7XG4gICAgICAgIHRhcmdldENpdHkuaW5rUHVsc2UgPSAxLjA7XG4gICAgICAgIHRoaXMuZW1pdCgnZW52b3knLCB7XG4gICAgICAgICAgcmVnaW9uOiByZWdpb25JZCxcbiAgICAgICAgICBjaXR5SWQ6IHRhcmdldENpdHkuaWQsXG4gICAgICAgICAgbng6IHRhcmdldENpdHkubngsXG4gICAgICAgICAgbnk6IHRhcmdldENpdHkubnksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBEaXBsb21hdGljIGVudm95IGNhbG1zICR7cmVnaW9uLm5hbWV9ICgtMjYgVW5yZXN0KS5gKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGdldFRocmVhdGVuZWRDb2x1bW4oKTogQ29sdW1uVW5pdCB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMuY29sdW1ucy5maW5kKFxuICAgICAgKGMpID0+IGMuZmFjdGlvbiA9PT0gJ3JlcHVibGljJyAmJiBjLmhhemFyZEhpdCAhPT0gbnVsbCAmJiAhYy5icmFjZWRcbiAgICApO1xuICB9XG5cbiAgcHVibGljIGJyYWNlSGF6YXJkKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29sID0gdGhpcy5nZXRUaHJlYXRlbmVkQ29sdW1uKCk7XG4gICAgaWYgKCFjb2wpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdXBwbHkgPCBCUkFDRV9IQVpBUkRfQ09TVCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7QlJBQ0VfSEFaQVJEX0NPU1R9IFN1cHBseSB0byBndWlkZSBjb2x1bW4uYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5zdXBwbHkgLT0gQlJBQ0VfSEFaQVJEX0NPU1Q7XG4gICAgY29sLmJyYWNlZCA9IHRydWU7XG4gICAgY29sLmhhemFyZEhpdCA9IG51bGw7XG4gICAgY29sLnN1cHBseSA9IE1hdGgubWluKGNvbC5tYXhTdXBwbHksIGNvbC5zdXBwbHkgKyAzMCk7XG4gICAgdGhpcy5zY29yZSArPSA5MDtcbiAgICB0aGlzLmVtaXQoJ2JyYWNlJywgeyBjb2x1bW5JZDogY29sLmlkIH0pO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTW91bnRhaW4gZ3VpZGVzIHNoaWVsZGVkIHRoZSBjb2x1bW4gZnJvbSBhdHRyaXRpb24hJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2UnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBjaG9vc2VEZWNyZWUoY2hvaWNlOiAnZmVkZXJhbCcgfCAnY2VudHJhbGl6ZWQnKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLnBlbmRpbmdEZWNyZWUpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBkZWNyZWUgPSB0aGlzLnBlbmRpbmdEZWNyZWU7XG4gICAgY29uc3Qgb3B0ID0gY2hvaWNlID09PSAnZmVkZXJhbCcgPyBkZWNyZWUuZmVkZXJhbCA6IGRlY3JlZS5jZW50cmFsaXplZDtcblxuICAgIHRoaXMuY29oZXNpb24gPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHRoaXMuY29oZXNpb24gKyBvcHQuY29oZXNpb25EZWx0YSkpO1xuICAgIHRoaXMuc3VwcGx5ID0gTWF0aC5tYXgoMCwgdGhpcy5zdXBwbHkgKyBvcHQuc3VwcGx5RGVsdGEpO1xuICAgIHRoaXMuc3VwcGx5UmF0ZU11bHQgPSBNYXRoLm1heCgwLjY1LCB0aGlzLnN1cHBseVJhdGVNdWx0ICsgb3B0LnN1cHBseVJhdGVCb251cyk7XG4gICAgdGhpcy5jb21iYXRNdWx0ID0gTWF0aC5tYXgoMC44LCB0aGlzLmNvbWJhdE11bHQgKyBvcHQuY29tYmF0Qm9udXMpO1xuICAgIHRoaXMuZmVkZXJhbEJhbGFuY2UgKz0gb3B0LmZlZGVyYWxTaGlmdDtcblxuICAgIGZvciAoY29uc3QgciBvZiBPYmplY3QudmFsdWVzKHRoaXMucmVnaW9ucykpIHtcbiAgICAgIGNvbnN0IHNjYWxlZERlbHRhID1cbiAgICAgICAgb3B0LnVucmVzdERlbHRhID4gMFxuICAgICAgICAgID8gTWF0aC5yb3VuZChvcHQudW5yZXN0RGVsdGEgKiByLm1vdW50YWluSXNvbGF0aW9uKVxuICAgICAgICAgIDogb3B0LnVucmVzdERlbHRhO1xuICAgICAgci51bnJlc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHIudW5yZXN0ICsgc2NhbGVkRGVsdGEpKTtcbiAgICB9XG5cbiAgICAvLyBWaXN1YWwgaW5rIHdhc2ggYWNyb3NzIGFsbCBsaWJlcmF0ZWQgY2FwaXRhbHNcbiAgICBmb3IgKGNvbnN0IGMgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLmNpdGllcykpIHtcbiAgICAgIGlmIChjLm93bmVyID09PSAncmVwdWJsaWMnKSB7XG4gICAgICAgIGMuaW5rUHVsc2UgPSAxLjA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zY29yZSArPSAyNTA7XG4gICAgdGhpcy5wZW5kaW5nRGVjcmVlID0gbnVsbDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnZGVjcmVlX3NpZ25lZCcsIHsgY2hvaWNlLCB0aXRsZTogb3B0LnRpdGxlIH0pO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgU2lnbmVkOiAke29wdC50aXRsZX1gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkIHx8IHRoaXMucGVuZGluZ0RlY3JlZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihyYXdEdCwgMC4xKSAqIHRoaXMuc3BlZWQ7XG5cbiAgICAvLyAxLiBBZHZhbmNlIGhpc3RvcmljYWwgeWVhciAoMTgxMCAtPiAxODMwIG92ZXIgfjUuNSBtaW51dGVzIGF0IDF4KVxuICAgIHRoaXMueWVhciArPSBkdCAqIDAuMDYyO1xuXG4gICAgLy8gMi4gU3VwcGx5IGluY29tZSwgZ2Fycmlzb24gcmVjb3ZlcnksIGFuZCBpbmsvc2tpcm1pc2ggZGVjYXlcbiAgICBsZXQgc3VwcGx5UGVyU2VjID0gMDtcbiAgICBsZXQgbGliZXJhdGVkQ291bnQgPSAwO1xuXG4gICAgZm9yIChjb25zdCBjaXR5IG9mIE9iamVjdC52YWx1ZXModGhpcy5jaXRpZXMpKSB7XG4gICAgICBpZiAoY2l0eS5za2lybWlzaFRpbWVyID4gMCkge1xuICAgICAgICBjaXR5LnNraXJtaXNoVGltZXIgPSBNYXRoLm1heCgwLCBjaXR5LnNraXJtaXNoVGltZXIgLSBkdCk7XG4gICAgICB9XG4gICAgICBpZiAoY2l0eS5pbmtQdWxzZSA+IDApIHtcbiAgICAgICAgY2l0eS5pbmtQdWxzZSA9IE1hdGgubWF4KDAsIGNpdHkuaW5rUHVsc2UgLSBkdCAqIDAuNjUpO1xuICAgICAgfVxuXG4gICAgICBpZiAoY2l0eS5vd25lciA9PT0gJ3JlcHVibGljJykge1xuICAgICAgICBsaWJlcmF0ZWRDb3VudCsrO1xuICAgICAgICBjb25zdCByZWcgPSB0aGlzLnJlZ2lvbnNbY2l0eS5yZWdpb25dO1xuICAgICAgICBjb25zdCBjcmVvbGVCb251cyA9IHJlZy5jb2FsaXRpb25zLmNyZW9sZSA/IDEuMzUgOiAxLjA7XG4gICAgICAgIGNvbnN0IGlzb2xhdGlvblBlbmFsdHkgPVxuICAgICAgICAgIHRoaXMuZmVkZXJhbEJhbGFuY2UgPCAwID8gMSAvICgxICsgcmVnLm1vdW50YWluSXNvbGF0aW9uICogMC4xNCkgOiAxLjA7XG4gICAgICAgIHN1cHBseVBlclNlYyArPSBjaXR5LnN1cHBseVlpZWxkICogMC40NCAqIGNyZW9sZUJvbnVzICogaXNvbGF0aW9uUGVuYWx0eTtcblxuICAgICAgICAvLyBHYXJyaXNvbiBzbG93bHkgcmVwbGVuaXNoZXMgdXAgdG8gNzVcbiAgICAgICAgaWYgKGNpdHkuZ2Fycmlzb24gPCA3NSkge1xuICAgICAgICAgIGNpdHkuZ2Fycmlzb24gPSBNYXRoLm1pbig3NSwgY2l0eS5nYXJyaXNvbiArIGR0ICogMi40KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChjaXR5Lm93bmVyID09PSAncm95YWxpc3QnKSB7XG4gICAgICAgIC8vIFJveWFsaXN0cyBzbG93bHkgZm9ydGlmeSB1cCB0byBpbml0aWFsIGdhcnJpc29uXG4gICAgICAgIGlmIChjaXR5LmdhcnJpc29uIDwgY2l0eS5pbml0aWFsR2Fycmlzb24pIHtcbiAgICAgICAgICBjaXR5LmdhcnJpc29uID0gTWF0aC5taW4oY2l0eS5pbml0aWFsR2Fycmlzb24sIGNpdHkuZ2Fycmlzb24gKyBkdCAqIDAuODUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zdXBwbHkgPSBNYXRoLm1pbig0NTAsIHRoaXMuc3VwcGx5ICsgc3VwcGx5UGVyU2VjICogdGhpcy5zdXBwbHlSYXRlTXVsdCAqIGR0KTtcblxuICAgIC8vIDMuIFJlZ2lvbmFsIHVucmVzdCAmIGNvaGVzaW9uIGR5bmFtaWNzXG4gICAgbGV0IGhpZ2hVbnJlc3RSZWdpb25zID0gMDtcbiAgICBmb3IgKGNvbnN0IHJlZ2lvbiBvZiBPYmplY3QudmFsdWVzKHRoaXMucmVnaW9ucykpIHtcbiAgICAgIGlmIChyZWdpb24uZW52b3lDb29sZG93biA+IDApIHtcbiAgICAgICAgcmVnaW9uLmVudm95Q29vbGRvd24gPSBNYXRoLm1heCgwLCByZWdpb24uZW52b3lDb29sZG93biAtIGR0KTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaG9sZHNSZWdpb24gPSBPYmplY3QudmFsdWVzKHRoaXMuY2l0aWVzKS5zb21lKFxuICAgICAgICAoYykgPT4gYy5yZWdpb24gPT09IHJlZ2lvbi5pZCAmJiBjLm93bmVyID09PSAncmVwdWJsaWMnXG4gICAgICApO1xuICAgICAgaWYgKCFob2xkc1JlZ2lvbikgY29udGludWU7XG5cbiAgICAgIC8vIE1vdW50YWluIGlzb2xhdGlvbiBzbG93bHkgcmFpc2VzIHVucmVzdCBpZiBjZW50cmFsaXplZCBvciBsYWNraW5nIGNvYWxpdGlvbnNcbiAgICAgIGNvbnN0IGNvYWxpdGlvbkNvdW50ID1cbiAgICAgICAgKHJlZ2lvbi5jb2FsaXRpb25zLmNyZW9sZSA/IDEgOiAwKSArXG4gICAgICAgIChyZWdpb24uY29hbGl0aW9ucy5tZXN0aXpvID8gMSA6IDApICtcbiAgICAgICAgKHJlZ2lvbi5jb2FsaXRpb25zLmluZGlnZW5vdXMgPyAxIDogMCk7XG5cbiAgICAgIGNvbnN0IGNlbnRyYWxQcmVzc3VyZSA9IHRoaXMuZmVkZXJhbEJhbGFuY2UgPCAwID8gTWF0aC5hYnModGhpcy5mZWRlcmFsQmFsYW5jZSkgKiAwLjU1IDogLXRoaXMuZmVkZXJhbEJhbGFuY2UgKiAwLjI1O1xuICAgICAgY29uc3QgdW5yZXN0UmF0ZSA9XG4gICAgICAgIChyZWdpb24ubW91bnRhaW5Jc29sYXRpb24gKiAwLjY1ICsgY2VudHJhbFByZXNzdXJlIC0gY29hbGl0aW9uQ291bnQgKiAwLjQ1KSAqIGR0O1xuXG4gICAgICByZWdpb24udW5yZXN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCByZWdpb24udW5yZXN0ICsgdW5yZXN0UmF0ZSkpO1xuXG4gICAgICBpZiAocmVnaW9uLnVucmVzdCA+PSA2NSkge1xuICAgICAgICBoaWdoVW5yZXN0UmVnaW9ucysrO1xuICAgICAgfVxuXG4gICAgICAvLyBSaXZhbCBHZW5lcmFsIFVwcmlzaW5nIGlmIHVucmVzdCBoaXRzIDkyK1xuICAgICAgaWYgKHJlZ2lvbi51bnJlc3QgPj0gOTIpIHtcbiAgICAgICAgY29uc3QgY2FuZGlkYXRlID0gT2JqZWN0LnZhbHVlcyh0aGlzLmNpdGllcykuZmluZChcbiAgICAgICAgICAoYykgPT4gYy5yZWdpb24gPT09IHJlZ2lvbi5pZCAmJiBjLm93bmVyID09PSAncmVwdWJsaWMnICYmIGMuaWQgIT09ICdjYXJhY2FzJ1xuICAgICAgICApO1xuICAgICAgICBpZiAoY2FuZGlkYXRlKSB7XG4gICAgICAgICAgY2FuZGlkYXRlLm93bmVyID0gJ3JlYmVsJztcbiAgICAgICAgICBjYW5kaWRhdGUuZ2Fycmlzb24gPSAzNjtcbiAgICAgICAgICBjYW5kaWRhdGUuc2tpcm1pc2hUaW1lciA9IDIuMDtcbiAgICAgICAgICByZWdpb24udW5yZXN0ID0gNjQ7XG4gICAgICAgICAgdGhpcy5jb2hlc2lvbiA9IE1hdGgubWF4KDAsIHRoaXMuY29oZXNpb24gLSAxMCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCd1cHJpc2luZycsIHsgY2l0eUlkOiBjYW5kaWRhdGUuaWQsIHJlZ2lvbjogcmVnaW9uLmlkIH0pO1xuICAgICAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgICAgICd0b2FzdCcsXG4gICAgICAgICAgICBgUml2YWwgR2VuZXJhbCBVcHJpc2luZyBpbiAke2NhbmRpZGF0ZS5uYW1lfSEgU2VuZCBhbiBFbnZveSBvciBDb2x1bW4hYFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDb2hlc2lvbiBkcmlmdHMgYmFzZWQgb24gdW5yZXN0ICYgZmVkZXJhdGlvbiBiYWxhbmNlXG4gICAgaWYgKGhpZ2hVbnJlc3RSZWdpb25zID4gMCkge1xuICAgICAgdGhpcy5jb2hlc2lvbiA9IE1hdGgubWF4KDAsIHRoaXMuY29oZXNpb24gLSBoaWdoVW5yZXN0UmVnaW9ucyAqIDEuMTUgKiBkdCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNvaGVzaW9uIDwgOTIpIHtcbiAgICAgIHRoaXMuY29oZXNpb24gPSBNYXRoLm1pbig5MiwgdGhpcy5jb2hlc2lvbiArIDAuNDUgKiBkdCk7XG4gICAgfVxuXG4gICAgLy8gNC4gSGF6YXJkcyBsaWZlY3ljbGVcbiAgICB0aGlzLmhhemFyZFRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmhhemFyZFRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMuaGF6YXJkVGltZXIgPSAxMSArIHRoaXMucmFuZCgpICogODtcbiAgICAgIGlmICh0aGlzLmhhemFyZHMubGVuZ3RoIDwgMykge1xuICAgICAgICBjb25zdCBpZHggPSBNYXRoLmZsb29yKHRoaXMucmFuZCgpICogUk9VVEVTLmxlbmd0aCk7XG4gICAgICAgIGNvbnN0IHJvdXRlID0gUk9VVEVTW2lkeF07XG4gICAgICAgIGNvbnN0IGV4aXN0cyA9IHRoaXMuaGF6YXJkcy5zb21lKChoKSA9PiBoLnJvdXRlSWQgPT09IHJvdXRlLmlkKTtcbiAgICAgICAgaWYgKCFleGlzdHMpIHtcbiAgICAgICAgICBjb25zdCBoYXphcmQ6IEFjdGl2ZUhhemFyZCA9IHtcbiAgICAgICAgICAgIGlkOiBgaGF6XyR7dGhpcy5uZXh0SWQrK31gLFxuICAgICAgICAgICAgcm91dGVJZDogcm91dGUuaWQsXG4gICAgICAgICAgICB0eXBlOiByb3V0ZS5oYXphcmRSaXNrLFxuICAgICAgICAgICAgcmVtYWluaW5nOiAxNixcbiAgICAgICAgICAgIGR1cmF0aW9uOiAxNixcbiAgICAgICAgICB9O1xuICAgICAgICAgIHRoaXMuaGF6YXJkcy5wdXNoKGhhemFyZCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdoYXphcmQnLCB7IGhhemFyZCwgcm91dGUgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5oYXphcmRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICB0aGlzLmhhemFyZHNbaV0ucmVtYWluaW5nIC09IGR0O1xuICAgICAgaWYgKHRoaXMuaGF6YXJkc1tpXS5yZW1haW5pbmcgPD0gMCkge1xuICAgICAgICB0aGlzLmhhemFyZHMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFJveWFsaXN0IGNvdW50ZXItbWFyY2ggQUlcbiAgICB0aGlzLnJveWFsaXN0VGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMucm95YWxpc3RUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnJveWFsaXN0VGltZXIgPSAyMiArIHRoaXMucmFuZCgpICogMTA7XG4gICAgICB0aGlzLnRyeVJveWFsaXN0Q291bnRlck1hcmNoKCk7XG4gICAgfVxuXG4gICAgLy8gNi4gQWR2YW5jZSBtYXJjaGluZyBjb2x1bW5zXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY29sdW1ucy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgY29sID0gdGhpcy5jb2x1bW5zW2ldO1xuICAgICAgY29uc3QgYWN0aXZlSGF6ID0gdGhpcy5oYXphcmRzLmZpbmQoKGgpID0+IGgucm91dGVJZCA9PT0gY29sLnJvdXRlSWQpO1xuICAgICAgY29uc3Qgcm91dGUgPSBST1VURVMuZmluZCgocikgPT4gci5pZCA9PT0gY29sLnJvdXRlSWQpO1xuXG4gICAgICAvLyBDaGVjayBoYXphcmQgYXR0cml0aW9uIGZvciBSZXB1YmxpYyBjb2x1bW5zXG4gICAgICBpZiAoY29sLmZhY3Rpb24gPT09ICdyZXB1YmxpYycgJiYgYWN0aXZlSGF6ICYmICFjb2wuYnJhY2VkKSB7XG4gICAgICAgIGNvbnN0IG9yaWdpblJlZ2lvbiA9IHRoaXMucmVnaW9uc1t0aGlzLmNpdGllc1tjb2wuZnJvbV0ucmVnaW9uXTtcbiAgICAgICAgY29uc3QgZ3VpZGVkID0gb3JpZ2luUmVnaW9uLmNvYWxpdGlvbnMuaW5kaWdlbm91cyB8fCB0aGlzLmZlZGVyYWxCYWxhbmNlID49IDI7XG4gICAgICAgIGlmICghY29sLmhhemFyZEhpdCkge1xuICAgICAgICAgIGNvbC5oYXphcmRIaXQgPSBhY3RpdmVIYXoudHlwZTtcbiAgICAgICAgICBjb25zdCBoYXpOYW1lczogUmVjb3JkPEhhemFyZFR5cGUsIHN0cmluZz4gPSB7XG4gICAgICAgICAgICBibGl6emFyZDogJ0FuZGVhbiBCbGl6emFyZCcsXG4gICAgICAgICAgICBmbG9vZDogJ0Zsb29kZWQgUml2ZXInLFxuICAgICAgICAgICAgY2xpZmY6ICdDbGlmZiBSb2Nrc2xpZGUnLFxuICAgICAgICAgIH07XG4gICAgICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAgICAgJ3RvYXN0JyxcbiAgICAgICAgICAgIGAke2hhek5hbWVzW2FjdGl2ZUhhei50eXBlXX0gb24gJHtyb3V0ZT8ubmFtZSA/PyAnbW91bnRhaW4gcGFzcyd9ISBDbGljayBHdWlkZSB0byBzaGllbGQgY29sdW1uLmBcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF0dHJpdGlvbiA9IGd1aWRlZCA/IDIuMiA6IDUuNTtcbiAgICAgICAgY29sLnN1cHBseSA9IE1hdGgubWF4KDEwLCBjb2wuc3VwcGx5IC0gYXR0cml0aW9uICogZHQgKiAyLjIpO1xuICAgICAgICBjb2wuc3RyZW5ndGggPSBNYXRoLm1heCgxMCwgY29sLnN0cmVuZ3RoIC0gYXR0cml0aW9uICogZHQgKiAwLjc1KTtcbiAgICAgIH0gZWxzZSBpZiAoIWFjdGl2ZUhheikge1xuICAgICAgICBjb2wuaGF6YXJkSGl0ID0gbnVsbDtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc2xvd0ZhY3RvciA9IGNvbC5oYXphcmRIaXQgJiYgIWNvbC5icmFjZWQgPyAwLjYyIDogMS4wO1xuICAgICAgY29sLnByb2dyZXNzICs9IChkdCAqIHNsb3dGYWN0b3IpIC8gY29sLmR1cmF0aW9uO1xuXG4gICAgICBpZiAoY29sLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgdGhpcy5yZXNvbHZlQ29sdW1uQXJyaXZhbChjb2wpO1xuICAgICAgICB0aGlzLmNvbHVtbnMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDcuIFRyaWdnZXIgQ29uc3RpdHV0aW9uYWwgQ29uZ3Jlc3MgZGVjcmVlcyBhdCBrZXkgeWVhcnNcbiAgICBpZiAoXG4gICAgICB0aGlzLmRlY3JlZUluZGV4IDwgREVDUkVFUy5sZW5ndGggJiZcbiAgICAgIHRoaXMueWVhciA+PSBERUNSRUVTW3RoaXMuZGVjcmVlSW5kZXhdLnllYXJcbiAgICApIHtcbiAgICAgIHRoaXMucGVuZGluZ0RlY3JlZSA9IERFQ1JFRVNbdGhpcy5kZWNyZWVJbmRleF07XG4gICAgICB0aGlzLmRlY3JlZUluZGV4Kys7XG4gICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ2RlY3JlZV9yZWFkeScsIHsgZGVjcmVlOiB0aGlzLnBlbmRpbmdEZWNyZWUgfSk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDguIENoZWNrIFZpY3RvcnkgLyBEZWZlYXQgY29uZGl0aW9uc1xuICAgIGlmIChsaWJlcmF0ZWRDb3VudCA9PT0gQ0lUSUVTLmxlbmd0aCAmJiB0aGlzLmNvaGVzaW9uID49IDQwKSB7XG4gICAgICB0aGlzLmVuZEdhbWUoXG4gICAgICAgIHRydWUsXG4gICAgICAgICdGcm9tIENhcmFjYXMgYWNyb3NzIHRoZSBQXHUwMEUxcmFtbyBkZSBQaXNiYSB0byBMaW1hLCB5b3VyIGNvYWxpdGlvbnMgYW5kIGNvbnN0aXR1dGlvbmFsIGNoYXJ0ZXIgdW5pdGVkIEdyYW4gQ29sb21iaWEhJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jb2hlc2lvbiA8PSAwKSB7XG4gICAgICB0aGlzLmVuZEdhbWUoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAnUmVnaW9uYWwgdW5yZXN0IGFuZCBtb3VudGFpbiB0cmFuc3BvcnQgYmFycmllcnMgZnJhY3R1cmVkIEdyYW4gQ29sb21iaWEgaW50byBzZXBhcmF0ZSByZXB1YmxpY3MuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAobGliZXJhdGVkQ291bnQgPT09IDApIHtcbiAgICAgIHRoaXMuZW5kR2FtZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdBbGwgbGliZXJhdGlvbiBzdHJvbmdob2xkcyBoYXZlIGZhbGxlbiB0byByb3lhbGlzdCBnYXJyaXNvbnMuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy55ZWFyID49IDE4MzAuMCkge1xuICAgICAgaWYgKGxpYmVyYXRlZENvdW50ID49IDcgJiYgdGhpcy5jb2hlc2lvbiA+PSA0NSkge1xuICAgICAgICB0aGlzLmVuZEdhbWUoXG4gICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICAnQnkgMTgzMCwgYSByZXNpbGllbnQgQW5kZWFuIGZlZGVyYXRpb24gZW5kdXJlcyBhY3Jvc3MgdGhlIGxpYmVyYXRlZCBjb3JkaWxsZXJhcyEnXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmVuZEdhbWUoXG4gICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgJ0J5IDE4MzAsIHRoZSBpbmRlcGVuZGVuY2UgY2FtcGFpZ24gc3RhbGxlZCBiZWZvcmUgdW5pdGluZyBhbmQgc3RhYmlsaXppbmcgdGhlIEFuZGVhbiByZXB1YmxpY3MuJ1xuICAgICAgICApO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGVFbWl0QWNjdW0gKz0gZHQ7XG4gICAgaWYgKHRoaXMuc3RhdGVFbWl0QWNjdW0gPj0gMC4yKSB7XG4gICAgICB0aGlzLnN0YXRlRW1pdEFjY3VtID0gMDtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVfY2hhbmdlJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cnlSb3lhbGlzdENvdW50ZXJNYXJjaCgpOiB2b2lkIHtcbiAgICBjb25zdCByb3lhbGlzdENpdGllcyA9IE9iamVjdC52YWx1ZXModGhpcy5jaXRpZXMpLmZpbHRlcihcbiAgICAgIChjKSA9PiBjLm93bmVyID09PSAncm95YWxpc3QnICYmIGMuZ2Fycmlzb24gPj0gNDVcbiAgICApO1xuICAgIGlmIChyb3lhbGlzdENpdGllcy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIC8vIFBpY2sgYSByb3lhbGlzdCBjaXR5IGFkamFjZW50IHRvIGEgcmVwdWJsaWMgY2l0eVxuICAgIGNvbnN0IGNhbmRpZGF0ZXM6IHsgZnJvbTogQ2l0eVN0YXRlOyB0bzogQ2l0eVN0YXRlOyByb3V0ZTogUm91dGVEZWYgfVtdID0gW107XG4gICAgZm9yIChjb25zdCByYyBvZiByb3lhbGlzdENpdGllcykge1xuICAgICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLmdldENvbm5lY3RlZFJvdXRlcyhyYy5pZCkpIHtcbiAgICAgICAgY29uc3Qgb3RoZXJJZCA9IHJvdXRlLmZyb20gPT09IHJjLmlkID8gcm91dGUudG8gOiByb3V0ZS5mcm9tO1xuICAgICAgICBjb25zdCBvdGhlciA9IHRoaXMuY2l0aWVzW290aGVySWRdO1xuICAgICAgICBpZiAob3RoZXIub3duZXIgPT09ICdyZXB1YmxpYycpIHtcbiAgICAgICAgICBjYW5kaWRhdGVzLnB1c2goeyBmcm9tOiByYywgdG86IG90aGVyLCByb3V0ZSB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGNvbnN0IHBpY2sgPSBjYW5kaWRhdGVzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBjYW5kaWRhdGVzLmxlbmd0aCldO1xuICAgIGNvbnN0IHNlbmQgPSBNYXRoLnJvdW5kKHBpY2suZnJvbS5nYXJyaXNvbiAqIDAuNDUpO1xuICAgIHBpY2suZnJvbS5nYXJyaXNvbiA9IE1hdGgubWF4KDIwLCBwaWNrLmZyb20uZ2Fycmlzb24gLSBNYXRoLnJvdW5kKHNlbmQgKiAwLjQpKTtcblxuICAgIGNvbnN0IGNvbDogQ29sdW1uVW5pdCA9IHtcbiAgICAgIGlkOiBgY29sXyR7dGhpcy5uZXh0SWQrK31gLFxuICAgICAgZmFjdGlvbjogJ3JveWFsaXN0JyxcbiAgICAgIGZyb206IHBpY2suZnJvbS5pZCxcbiAgICAgIHRvOiBwaWNrLnRvLmlkLFxuICAgICAgcm91dGVJZDogcGljay5yb3V0ZS5pZCxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgZHVyYXRpb246IHBpY2sucm91dGUudHJhdmVsVGltZSAqIDEuMjUsXG4gICAgICBzdHJlbmd0aDogc2VuZCxcbiAgICAgIHN1cHBseTogMTAwLFxuICAgICAgbWF4U3VwcGx5OiAxMDAsXG4gICAgICBoYXphcmRIaXQ6IG51bGwsXG4gICAgICBicmFjZWQ6IGZhbHNlLFxuICAgIH07XG4gICAgdGhpcy5jb2x1bW5zLnB1c2goY29sKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFJveWFsaXN0IGNvbHVtbiBhZHZhbmNpbmcgZnJvbSAke3BpY2suZnJvbS5uYW1lfSB0b3dhcmQgJHtwaWNrLnRvLm5hbWV9IWApO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlQ29sdW1uQXJyaXZhbChjb2w6IENvbHVtblVuaXQpOiB2b2lkIHtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5jaXRpZXNbY29sLnRvXTtcbiAgICBpZiAoIWRlc3QpIHJldHVybjtcblxuICAgIGNvbnN0IHJvdXRlID0gUk9VVEVTLmZpbmQoKHIpID0+IHIuaWQgPT09IGNvbC5yb3V0ZUlkKTtcbiAgICBjb25zdCBzaG9ydGN1dFN1cnByaXNlID1cbiAgICAgIGNvbC5mYWN0aW9uID09PSAncmVwdWJsaWMnICYmIHJvdXRlPy50ZXJyYWluID09PSAnY2xpZmZfc2hvcnRjdXQnID8gMS4xNSA6IDEuMDtcblxuICAgIGlmIChjb2wuZmFjdGlvbiA9PT0gJ3JlcHVibGljJykge1xuICAgICAgaWYgKGRlc3Qub3duZXIgPT09ICdyZXB1YmxpYycpIHtcbiAgICAgICAgZGVzdC5nYXJyaXNvbiA9IE1hdGgubWluKDk1LCBkZXN0LmdhcnJpc29uICsgTWF0aC5yb3VuZChjb2wuc3RyZW5ndGggKiAwLjg1KSk7XG4gICAgICAgIGRlc3QuaW5rUHVsc2UgPSAwLjY7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgUmVpbmZvcmNlbWVudHMgYXJyaXZlZCBhdCAke2Rlc3QubmFtZX0uYCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBGcm9udGxpbmUgc2tpcm1pc2ghXG4gICAgICAgIGNvbnN0IGF0dGFja1Bvd2VyID0gY29sLnN0cmVuZ3RoICogc2hvcnRjdXRTdXJwcmlzZTtcbiAgICAgICAgZGVzdC5za2lybWlzaFRpbWVyID0gMi40O1xuXG4gICAgICAgIGlmIChhdHRhY2tQb3dlciA+PSBkZXN0LmdhcnJpc29uKSB7XG4gICAgICAgICAgY29uc3QgcmVtYWluaW5nID0gTWF0aC5tYXgoMjIsIE1hdGgucm91bmQoYXR0YWNrUG93ZXIgLSBkZXN0LmdhcnJpc29uICogMC41NSkpO1xuICAgICAgICAgIGRlc3Qub3duZXIgPSAncmVwdWJsaWMnO1xuICAgICAgICAgIGRlc3QuZ2Fycmlzb24gPSByZW1haW5pbmc7XG4gICAgICAgICAgZGVzdC5pbmtQdWxzZSA9IDEuMDtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IGRlc3QuaXNDYXBpdGFsID8gNDUwIDogMjgwO1xuICAgICAgICAgIHRoaXMuY29oZXNpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuY29oZXNpb24gKyA0KTtcbiAgICAgICAgICB0aGlzLnN1cHBseSA9IE1hdGgubWluKDQ1MCwgdGhpcy5zdXBwbHkgKyAyMCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdza2lybWlzaCcsIHsgY2l0eUlkOiBkZXN0LmlkLCBueDogZGVzdC5ueCwgbnk6IGRlc3QubnksIHdvbjogdHJ1ZSB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ2xpYmVyYXRlJywge1xuICAgICAgICAgICAgY2l0eUlkOiBkZXN0LmlkLFxuICAgICAgICAgICAgcmVnaW9uOiBkZXN0LnJlZ2lvbixcbiAgICAgICAgICAgIG54OiBkZXN0Lm54LFxuICAgICAgICAgICAgbnk6IGRlc3QubnksXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2Rlc3QubmFtZX0gbGliZXJhdGVkISBSZWdpb25hbCBhc3NlbWJseSBzZWF0IHNlY3VyZWQuYCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZGVzdC5nYXJyaXNvbiA9IE1hdGgubWF4KDEwLCBNYXRoLnJvdW5kKGRlc3QuZ2Fycmlzb24gLSBhdHRhY2tQb3dlciAqIDAuNzIpKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NraXJtaXNoJywgeyBjaXR5SWQ6IGRlc3QuaWQsIG54OiBkZXN0Lm54LCBueTogZGVzdC5ueSwgd29uOiBmYWxzZSB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoXG4gICAgICAgICAgICAndG9hc3QnLFxuICAgICAgICAgICAgYFNraXJtaXNoIGF0ICR7ZGVzdC5uYW1lfSB3ZWFrZW5lZCBlbmVteSBnYXJyaXNvbiB0byAke01hdGgucm91bmQoZGVzdC5nYXJyaXNvbil9IWBcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChjb2wuZmFjdGlvbiA9PT0gJ3JveWFsaXN0Jykge1xuICAgICAgaWYgKGRlc3Qub3duZXIgPT09ICdyb3lhbGlzdCcpIHtcbiAgICAgICAgZGVzdC5nYXJyaXNvbiA9IE1hdGgubWluKDkwLCBkZXN0LmdhcnJpc29uICsgTWF0aC5yb3VuZChjb2wuc3RyZW5ndGggKiAwLjcpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRlc3Quc2tpcm1pc2hUaW1lciA9IDIuMjtcbiAgICAgICAgaWYgKGNvbC5zdHJlbmd0aCA+IGRlc3QuZ2Fycmlzb24pIHtcbiAgICAgICAgICBkZXN0Lm93bmVyID0gJ3JveWFsaXN0JztcbiAgICAgICAgICBkZXN0LmdhcnJpc29uID0gTWF0aC5tYXgoMjQsIE1hdGgucm91bmQoY29sLnN0cmVuZ3RoIC0gZGVzdC5nYXJyaXNvbiAqIDAuNSkpO1xuICAgICAgICAgIHRoaXMuY29oZXNpb24gPSBNYXRoLm1heCgwLCB0aGlzLmNvaGVzaW9uIC0gNyk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdza2lybWlzaCcsIHsgY2l0eUlkOiBkZXN0LmlkLCBueDogZGVzdC5ueCwgbnk6IGRlc3QubnksIHdvbjogZmFsc2UgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBSb3lhbGlzdHMgcmVjYXB0dXJlZCAke2Rlc3QubmFtZX0hYCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZGVzdC5nYXJyaXNvbiA9IE1hdGgubWF4KDE0LCBNYXRoLnJvdW5kKGRlc3QuZ2Fycmlzb24gLSBjb2wuc3RyZW5ndGggKiAwLjYpKTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDExMDtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NraXJtaXNoJywgeyBjaXR5SWQ6IGRlc3QuaWQsIG54OiBkZXN0Lm54LCBueTogZGVzdC5ueSwgd29uOiB0cnVlIH0pO1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtkZXN0Lm5hbWV9IHJlcGVsbGVkIGEgcm95YWxpc3QgYXNzYXVsdCFgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVfY2hhbmdlJyk7XG4gIH1cblxuICBwcml2YXRlIGVuZEdhbWUodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy52aWN0b3J5ID0gdmljdG9yeTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgaWYgKHZpY3RvcnkpIHtcbiAgICAgIHRoaXMuc2NvcmUgKz0gTWF0aC5yb3VuZCh0aGlzLmNvaGVzaW9uICogMTUpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ2dhbWVvdmVyJywgeyB2aWN0b3J5LCByZWFzb24gfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU25hcHNob3Qge1xuICAgIGNvbnN0IGxpYmVyYXRlZENvdW50ID0gT2JqZWN0LnZhbHVlcyh0aGlzLmNpdGllcykuZmlsdGVyKFxuICAgICAgKGMpID0+IGMub3duZXIgPT09ICdyZXB1YmxpYydcbiAgICApLmxlbmd0aDtcbiAgICBjb25zdCBzZWwgPSB0aGlzLmNpdGllc1t0aGlzLnNlbGVjdGVkQ2l0eUlkXSA/PyB0aGlzLmNpdGllcy5jYXJhY2FzO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgeWVhcjogTWF0aC5mbG9vcih0aGlzLnllYXIpLFxuICAgICAgc3VwcGx5OiBNYXRoLnJvdW5kKHRoaXMuc3VwcGx5KSxcbiAgICAgIGNvaGVzaW9uOiBNYXRoLnJvdW5kKHRoaXMuY29oZXNpb24pLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5zY29yZSksXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgTWF0aC5jZWlsKHRoaXMuY29oZXNpb24gLyAyNSkpLFxuICAgICAgbGliZXJhdGVkQ291bnQsXG4gICAgICB0b3RhbENpdGllczogQ0lUSUVTLmxlbmd0aCxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgICBmZWRlcmFsQmFsYW5jZTogdGhpcy5mZWRlcmFsQmFsYW5jZSxcbiAgICAgIHNlbGVjdGVkQ2l0eUlkOiB0aGlzLnNlbGVjdGVkQ2l0eUlkLFxuICAgICAgcGVuZGluZ0RlY3JlZTogdGhpcy5wZW5kaW5nRGVjcmVlLFxuICAgICAgYWN0aXZlSGF6YXJkQ291bnQ6IHRoaXMuaGF6YXJkcy5sZW5ndGgsXG4gICAgICBjb2x1bW5Db3VudDogdGhpcy5jb2x1bW5zLmxlbmd0aCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKHNlbC5ueCAqIDIwNDgpLFxuICAgICAgICB5OiBNYXRoLnJvdW5kKHNlbC5ueSAqIDEwMjQpLFxuICAgICAgICBjaXR5OiBzZWwuaWQsXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBCUkFDRV9IQVpBUkRfQ09TVCwgQ09BTElUSU9OX0NPU1RTLCBFTlZPWV9DT1NUIH0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbkRhdGEnO1xuaW1wb3J0IHsgQXVkaW9TeXN0ZW0gfSBmcm9tICcuLi9zeXN0ZW1zL0F1ZGlvU3lzdGVtJztcbmltcG9ydCB7IENhbXBhaWduU2ltIH0gZnJvbSAnLi4vc3lzdGVtcy9DYW1wYWlnblNpbSc7XG5pbXBvcnQgeyBDb2FsaXRpb25UeXBlLCBDb25zdGl0dXRpb25hbERlY3JlZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogQ2FtcGFpZ25TaW07XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvU3lzdGVtO1xuXG4gIHByaXZhdGUgaHVkVG9wOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRCb3R0b206IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRpcmVjdGl2ZUJhbm5lcjogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbFllYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVsU3VwcGx5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbENvaGVzaW9uOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbENvaGVzaW9uQmFyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbENpdGllczogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3BlZWQxOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDI6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGU6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZHJhd2VyQ2l0eU5hbWU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRyYXdlckNpdHlTdGF0dXM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRyYXdlck1ldHJpY3M6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRyYXdlck1hcmNoTGFiZWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRyYXdlck1hcmNoQWN0aW9uczogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZHJhd2VyUmVnaW9uQWN0aW9uczogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5CcmFjZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ29uZ3Jlc3M6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdGl0bGVNb2RhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3RhcnQ6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlSGludDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBkZWNyZWVNb2RhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVjcmVlWWVhckxhYmVsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkZWNyZWVUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVjcmVlUHJvbXB0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkZWNyZWVGZWRUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVjcmVlRmVkRGVzYzogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVjcmVlRmVkRWZmZWN0czogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVjcmVlQ2VuVGl0bGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRlY3JlZUNlbkRlc2M6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRlY3JlZUNlbkVmZmVjdHM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0bkNob29zZUZlZGVyYWw6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNob29zZUNlbnRyYWxpemVkOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGdhbWVvdmVyTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyQ3Jlc3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyU3VidGl0bGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyVGl0bGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyQm9keTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kWWVhcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kQ2l0aWVzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRDb2hlc2lvbjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kU2NvcmU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQ6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdG9hc3RTdGFjazogSFRNTEVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBDYW1wYWlnblNpbSwgYXVkaW86IEF1ZGlvU3lzdGVtKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5odWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgICB0aGlzLmh1ZEJvdHRvbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm90dG9tJykhO1xuICAgIHRoaXMuZGlyZWN0aXZlQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RpcmVjdGl2ZS1iYW5uZXInKSE7XG5cbiAgICB0aGlzLmVsWWVhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQteWVhcicpITtcbiAgICB0aGlzLmVsU3VwcGx5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdXBwbHknKSE7XG4gICAgdGhpcy5lbENvaGVzaW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jb2hlc2lvbicpITtcbiAgICB0aGlzLmVsQ29oZXNpb25CYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvaGVzaW9uLWJhcicpITtcbiAgICB0aGlzLmVsQ2l0aWVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jaXRpZXMnKSE7XG5cbiAgICB0aGlzLmJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuU3BlZWQxID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZC0xJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5TcGVlZDIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuZHJhd2VyQ2l0eU5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLWNpdHktbmFtZScpITtcbiAgICB0aGlzLmRyYXdlckNpdHlTdGF0dXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLWNpdHktc3RhdHVzJykhO1xuICAgIHRoaXMuZHJhd2VyTWV0cmljcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItbWV0cmljcycpITtcbiAgICB0aGlzLmRyYXdlck1hcmNoTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLW1hcmNoLWxhYmVsJykhO1xuICAgIHRoaXMuZHJhd2VyTWFyY2hBY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci1tYXJjaC1hY3Rpb25zJykhO1xuICAgIHRoaXMuZHJhd2VyUmVnaW9uQWN0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItcmVnaW9uLWFjdGlvbnMnKSE7XG5cbiAgICB0aGlzLmJ0bkJyYWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1icmFjZS1oYXphcmQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0bkNvbmdyZXNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb25ncmVzcycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy50aXRsZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1vZGFsJykhO1xuICAgIHRoaXMuYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLnRpdGxlSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1jb250cm9sLWhpbnQnKSE7XG5cbiAgICB0aGlzLmRlY3JlZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlY3JlZS1tb2RhbCcpITtcbiAgICB0aGlzLmRlY3JlZVllYXJMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWNyZWUteWVhci1sYWJlbCcpITtcbiAgICB0aGlzLmRlY3JlZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlY3JlZS10aXRsZScpITtcbiAgICB0aGlzLmRlY3JlZVByb21wdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWNyZWUtcHJvbXB0JykhO1xuICAgIHRoaXMuZGVjcmVlRmVkVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVjcmVlLWZlZC10aXRsZScpITtcbiAgICB0aGlzLmRlY3JlZUZlZERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVjcmVlLWZlZC1kZXNjJykhO1xuICAgIHRoaXMuZGVjcmVlRmVkRWZmZWN0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWNyZWUtZmVkLWVmZmVjdHMnKSE7XG4gICAgdGhpcy5kZWNyZWVDZW5UaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWNyZWUtY2VuLXRpdGxlJykhO1xuICAgIHRoaXMuZGVjcmVlQ2VuRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWNyZWUtY2VuLWRlc2MnKSE7XG4gICAgdGhpcy5kZWNyZWVDZW5FZmZlY3RzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlY3JlZS1jZW4tZWZmZWN0cycpITtcbiAgICB0aGlzLmJ0bkNob29zZUZlZGVyYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNob29zZS1mZWRlcmFsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5DaG9vc2VDZW50cmFsaXplZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2hvb3NlLWNlbnRyYWxpemVkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLmdhbWVvdmVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItbW9kYWwnKSE7XG4gICAgdGhpcy5nYW1lb3ZlckNyZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLWNyZXN0JykhO1xuICAgIHRoaXMuZ2FtZW92ZXJTdWJ0aXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1zdWJ0aXRsZScpITtcbiAgICB0aGlzLmdhbWVvdmVyVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItdGl0bGUnKSE7XG4gICAgdGhpcy5nYW1lb3ZlckJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItYm9keScpITtcbiAgICB0aGlzLmVuZFllYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXllYXInKSE7XG4gICAgdGhpcy5lbmRDaXRpZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWNpdGllcycpITtcbiAgICB0aGlzLmVuZENvaGVzaW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1jb2hlc2lvbicpITtcbiAgICB0aGlzLmVuZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zY29yZScpITtcbiAgICB0aGlzLmJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy50b2FzdFN0YWNrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LXN0YWNrJykhO1xuXG4gICAgdGhpcy5zZXR1cENvbnRyb2xIaW50cygpO1xuICAgIHRoaXMuYmluZENvbnRyb2xzKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBDb250cm9sSGludHMoKTogdm9pZCB7XG4gICAgY29uc3QgaXNDb2Fyc2UgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgdGhpcy50aXRsZUhpbnQudGV4dENvbnRlbnQgPSBpc0NvYXJzZVxuICAgICAgPyAnVGFwIGNpdGllcyB0byBkaXNwYXRjaCBjb2x1bW5zIFx1MjAyMiBEcmFnIHRvIHBhbiBtYXAgXHUyMDIyIFNpZ24gY29uc3RpdHV0aW9uYWwgZGVjcmVlcydcbiAgICAgIDogJ0NsaWNrIGNpdGllcyB0byBkaXNwYXRjaCBjb2x1bW5zIFx1MjAyMiBEcmFnIHRvIHBhbiBcdTIwMjIgUHJlc3MgU3BhY2UgdG8gYnJhY2UgaGF6YXJkcyBcdTIwMjIgUCB0byBwYXVzZSc7XG4gIH1cblxuICBwcml2YXRlIGJpbmRDb250cm9scygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkZWNyZWUnLCB7IHZvbHVtZTogMC42IH0pO1xuICAgICAgdGhpcy5zaW0uc3RhcnRDYW1wYWlnbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkZWNyZWUnLCB7IHZvbHVtZTogMC42IH0pO1xuICAgICAgdGhpcy5zaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoIXRoaXMuc2ltLnBhdXNlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkMS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDEpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgyKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5CcmFjZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmJyYWNlSGF6YXJkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbmdyZXNzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnBlbmRpbmdEZWNyZWUpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIHsgdm9sdW1lOiAwLjUgfSk7XG4gICAgICAgIHRoaXMub3BlbkRlY3JlZU1vZGFsKHRoaXMuc2ltLnBlbmRpbmdEZWNyZWUpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DaG9vc2VGZWRlcmFsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5kZWNyZWVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLmNob29zZURlY3JlZSgnZmVkZXJhbCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DaG9vc2VDZW50cmFsaXplZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZGVjcmVlTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5jaG9vc2VEZWNyZWUoJ2NlbnRyYWxpemVkJyk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGRlc2t0b3AgYWNjZXNzaWJpbGl0eVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKGUuY29kZSA9PT0gJ0tleVAnKSB7XG4gICAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5nZXRUaHJlYXRlbmVkQ29sdW1uKCkpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5zaW0uYnJhY2VIYXphcmQoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZV9jaGFuZ2UnLCAoKSA9PiB0aGlzLnJlbmRlcigpKTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAobXNnKSA9PiB0aGlzLnB1c2hUb2FzdChtc2cpKTtcbiAgICB0aGlzLnNpbS5vbignZGVjcmVlX3JlYWR5JywgKHsgZGVjcmVlIH0pID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZGVjcmVlJywgeyB2b2x1bWU6IDAuNjUgfSk7XG4gICAgICB0aGlzLm9wZW5EZWNyZWVNb2RhbChkZWNyZWUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuRGVjcmVlTW9kYWwoZGVjcmVlOiBDb25zdGl0dXRpb25hbERlY3JlZSk6IHZvaWQge1xuICAgIHRoaXMuZGVjcmVlWWVhckxhYmVsLnRleHRDb250ZW50ID0gYENvbnN0aXR1dGlvbmFsIENvbmdyZXNzIFx1MjAyMiAke2RlY3JlZS55ZWFyfWA7XG4gICAgdGhpcy5kZWNyZWVUaXRsZS50ZXh0Q29udGVudCA9IGRlY3JlZS50aXRsZTtcbiAgICB0aGlzLmRlY3JlZVByb21wdC50ZXh0Q29udGVudCA9IGRlY3JlZS5wcm9tcHQ7XG5cbiAgICB0aGlzLmRlY3JlZUZlZFRpdGxlLnRleHRDb250ZW50ID0gYEZlZGVyYWw6ICR7ZGVjcmVlLmZlZGVyYWwudGl0bGV9YDtcbiAgICB0aGlzLmRlY3JlZUZlZERlc2MudGV4dENvbnRlbnQgPSBkZWNyZWUuZmVkZXJhbC5kZXNjcmlwdGlvbjtcbiAgICB0aGlzLmRlY3JlZUZlZEVmZmVjdHMudGV4dENvbnRlbnQgPSBkZWNyZWUuZmVkZXJhbC5lZmZlY3RzU3VtbWFyeTtcblxuICAgIHRoaXMuZGVjcmVlQ2VuVGl0bGUudGV4dENvbnRlbnQgPSBgQ2VudHJhbGl6ZWQ6ICR7ZGVjcmVlLmNlbnRyYWxpemVkLnRpdGxlfWA7XG4gICAgdGhpcy5kZWNyZWVDZW5EZXNjLnRleHRDb250ZW50ID0gZGVjcmVlLmNlbnRyYWxpemVkLmRlc2NyaXB0aW9uO1xuICAgIHRoaXMuZGVjcmVlQ2VuRWZmZWN0cy50ZXh0Q29udGVudCA9IGRlY3JlZS5jZW50cmFsaXplZC5lZmZlY3RzU3VtbWFyeTtcblxuICAgIHRoaXMuZGVjcmVlTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHB1c2hUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGVsLmNsYXNzTmFtZSA9ICd0b2FzdC1pdGVtJztcbiAgICBlbC50ZXh0Q29udGVudCA9IG1lc3NhZ2U7XG4gICAgdGhpcy50b2FzdFN0YWNrLmFwcGVuZENoaWxkKGVsKTtcbiAgICB3aGlsZSAodGhpcy50b2FzdFN0YWNrLmNoaWxkcmVuLmxlbmd0aCA+IDMpIHtcbiAgICAgIHRoaXMudG9hc3RTdGFjay5maXJzdENoaWxkPy5yZW1vdmUoKTtcbiAgICB9XG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgZWwucmVtb3ZlKCk7XG4gICAgfSwgNDQwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICBjb25zdCBpc1RpdGxlID0gc25hcC5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBjb25zdCBpc0dhbWVPdmVyID0gc25hcC5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG5cbiAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZGlyZWN0aXZlQmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZ2FtZW92ZXJNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNHYW1lT3Zlcik7XG5cbiAgICBpZiAoaXNHYW1lT3Zlcikge1xuICAgICAgdGhpcy5kZWNyZWVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZ2FtZW92ZXJDcmVzdC50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeSA/ICdcdTI2MDAnIDogJ1x1MjY5MSc7XG4gICAgICB0aGlzLmdhbWVvdmVyU3VidGl0bGUudGV4dENvbnRlbnQgPSBzbmFwLnZpY3RvcnlcbiAgICAgICAgPyAnQ29uc3RpdHV0aW9uYWwgVmljdG9yeSdcbiAgICAgICAgOiAnUmVwdWJsaWMgRnJhZ21lbnRlZCc7XG4gICAgICB0aGlzLmdhbWVvdmVyVGl0bGUudGV4dENvbnRlbnQgPSBzbmFwLnZpY3RvcnlcbiAgICAgICAgPyAnR3JhbiBDb2xvbWJpYSBVbml0ZWQhJ1xuICAgICAgICA6ICdUaGUgVW5pb24gRnJhY3R1cmVkJztcbiAgICAgIHRoaXMuZ2FtZW92ZXJCb2R5LnRleHRDb250ZW50ID0gc25hcC5lbmRSZWFzb247XG4gICAgICB0aGlzLmVuZFllYXIudGV4dENvbnRlbnQgPSBgJHtzbmFwLnllYXJ9YDtcbiAgICAgIHRoaXMuZW5kQ2l0aWVzLnRleHRDb250ZW50ID0gYCR7c25hcC5saWJlcmF0ZWRDb3VudH0gLyAke3NuYXAudG90YWxDaXRpZXN9YDtcbiAgICAgIHRoaXMuZW5kQ29oZXNpb24udGV4dENvbnRlbnQgPSBgJHtzbmFwLmNvaGVzaW9ufSVgO1xuICAgICAgdGhpcy5lbmRTY29yZS50ZXh0Q29udGVudCA9IGAke3NuYXAuc2NvcmV9YDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoIWlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgLy8gVG9wIEhVRCBzdGF0c1xuICAgIHRoaXMuZWxZZWFyLnRleHRDb250ZW50ID0gYCR7c25hcC55ZWFyfWA7XG4gICAgdGhpcy5lbFN1cHBseS50ZXh0Q29udGVudCA9IGAke3NuYXAuc3VwcGx5fWA7XG4gICAgdGhpcy5lbENvaGVzaW9uLnRleHRDb250ZW50ID0gYCR7c25hcC5jb2hlc2lvbn0lYDtcbiAgICB0aGlzLmVsQ29oZXNpb25CYXIuc3R5bGUud2lkdGggPSBgJHtzbmFwLmNvaGVzaW9ufSVgO1xuICAgIHRoaXMuZWxDb2hlc2lvbkJhci5zdHlsZS5iYWNrZ3JvdW5kID1cbiAgICAgIHNuYXAuY29oZXNpb24gPj0gNTVcbiAgICAgICAgPyAnbGluZWFyLWdyYWRpZW50KDkwZGVnLCAjYjg4NDI0LCAjMmQ2YTRmKSdcbiAgICAgICAgOiBzbmFwLmNvaGVzaW9uID49IDMwXG4gICAgICAgID8gJ2xpbmVhci1ncmFkaWVudCg5MGRlZywgI2M3N2QxZSwgI2Q0YTMyOCknXG4gICAgICAgIDogJ2xpbmVhci1ncmFkaWVudCg5MGRlZywgIzhjMjgyNCwgI2MwMzkyYiknO1xuICAgIHRoaXMuZWxDaXRpZXMudGV4dENvbnRlbnQgPSBgJHtzbmFwLmxpYmVyYXRlZENvdW50fSAvICR7c25hcC50b3RhbENpdGllc31gO1xuXG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHNuYXAucGF1c2VkID8gJ1Jlc3VtZScgOiAnUGF1c2UnO1xuICAgIHRoaXMuYnRuUGF1c2UuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wYXVzZWQpO1xuICAgIHRoaXMuYnRuU3BlZWQxLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFzbmFwLnBhdXNlZCAmJiBzbmFwLnNwZWVkID09PSAxKTtcbiAgICB0aGlzLmJ0blNwZWVkMi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhc25hcC5wYXVzZWQgJiYgc25hcC5zcGVlZCA9PT0gMik7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnTXV0ZWQnIDogJ1NvdW5kJztcblxuICAgIC8vIERpcmVjdGl2ZSBiYW5uZXIgY29weVxuICAgIGNvbnN0IHRocmVhdGVuZWRDb2wgPSB0aGlzLnNpbS5nZXRUaHJlYXRlbmVkQ29sdW1uKCk7XG4gICAgaWYgKHNuYXAucGVuZGluZ0RlY3JlZSkge1xuICAgICAgdGhpcy5kaXJlY3RpdmVCYW5uZXIudGV4dENvbnRlbnQgPSBgQ29uZ3Jlc3MgQ29udmVuZWQgKCR7c25hcC5wZW5kaW5nRGVjcmVlLnllYXJ9KSEgU2lnbiBhIEZlZGVyYWwgb3IgQ2VudHJhbGl6ZWQgZGVjcmVlLmA7XG4gICAgfSBlbHNlIGlmICh0aHJlYXRlbmVkQ29sKSB7XG4gICAgICB0aGlzLmRpcmVjdGl2ZUJhbm5lci50ZXh0Q29udGVudCA9IGBBbmRlYW4gSGF6YXJkISBDbGljayBcIkd1aWRlIFRocm91Z2ggSGF6YXJkXCIgKC0ke0JSQUNFX0hBWkFSRF9DT1NUfSBTdXBwbHkpIHRvIHNoaWVsZCBjb2x1bW4uYDtcbiAgICB9IGVsc2UgaWYgKHNuYXAubGliZXJhdGVkQ291bnQgPT09IDEpIHtcbiAgICAgIHRoaXMuZGlyZWN0aXZlQmFubmVyLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0Zyb250bGluZSBTa2lybWlzaCEgVmFuZ3VhcmQgbWFyY2hlcyBvbiBBbmdvc3R1cmEgXHUyMDE0IGRpc3BhdGNoIGNvbHVtbnMgb3IgcmFsbHkgY29hbGl0aW9ucy4nO1xuICAgIH0gZWxzZSBpZiAoc25hcC5jb2hlc2lvbiA8IDQ1KSB7XG4gICAgICB0aGlzLmRpcmVjdGl2ZUJhbm5lci50ZXh0Q29udGVudCA9XG4gICAgICAgICdVbmlvbiBDb2hlc2lvbiBmYWxsaW5nISBSYWxseSBjb2FsaXRpb25zIG9yIHNlbmQgRGlwbG9tYXRpYyBFbnZveXMgdG8gY2FsbSB1bnJlc3QuJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kaXJlY3RpdmVCYW5uZXIudGV4dENvbnRlbnQgPVxuICAgICAgICAnVW5pdGUgYWxsIDkgQW5kZWFuIHNlYXRzIGZyb20gQ2FyYWNhcyB0byBMaW1hIHdoaWxlIHByZXNlcnZpbmcgR3JhbiBDb2xvbWJpYS4nO1xuICAgIH1cblxuICAgIC8vIFJpZ2h0IGRvY2sgYnV0dG9uc1xuICAgIHRoaXMuYnRuQnJhY2UuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXRocmVhdGVuZWRDb2wpO1xuICAgIHRoaXMuYnRuQnJhY2UuZGlzYWJsZWQgPSBzbmFwLnN1cHBseSA8IEJSQUNFX0hBWkFSRF9DT1NUO1xuXG4gICAgY29uc3QgaGFzRGVjcmVlID0gQm9vbGVhbihzbmFwLnBlbmRpbmdEZWNyZWUpO1xuICAgIHRoaXMuYnRuQ29uZ3Jlc3MuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWhhc0RlY3JlZSk7XG4gICAgdGhpcy5idG5Db25ncmVzcy5jbGFzc0xpc3QudG9nZ2xlKCdwdWxzZScsIGhhc0RlY3JlZSk7XG5cbiAgICAvLyBTZWxlY3RlZCBDaXR5IC8gUmVnaW9uIERyYXdlclxuICAgIGNvbnN0IGNpdHkgPSB0aGlzLnNpbS5jaXRpZXNbc25hcC5zZWxlY3RlZENpdHlJZF07XG4gICAgY29uc3QgcmVnaW9uID0gdGhpcy5zaW0ucmVnaW9uc1tjaXR5LnJlZ2lvbl07XG5cbiAgICB0aGlzLmRyYXdlckNpdHlOYW1lLnRleHRDb250ZW50ID0gY2l0eS5uYW1lO1xuICAgIHRoaXMuZHJhd2VyQ2l0eVN0YXR1cy50ZXh0Q29udGVudCA9XG4gICAgICBjaXR5Lm93bmVyID09PSAncmVwdWJsaWMnXG4gICAgICAgID8gJ1JlcHVibGljIFNlYXQnXG4gICAgICAgIDogY2l0eS5vd25lciA9PT0gJ3JlYmVsJ1xuICAgICAgICA/ICdSaXZhbCBVcHJpc2luZydcbiAgICAgICAgOiAnUm95YWxpc3QgSGVsZCc7XG4gICAgdGhpcy5kcmF3ZXJDaXR5U3RhdHVzLmNsYXNzTmFtZSA9XG4gICAgICAnZHJhd2VyLXN1YiAnICtcbiAgICAgIChjaXR5Lm93bmVyID09PSAncmVwdWJsaWMnXG4gICAgICAgID8gJydcbiAgICAgICAgOiBjaXR5Lm93bmVyID09PSAncmViZWwnXG4gICAgICAgID8gJ2NvbnRlc3RlZCdcbiAgICAgICAgOiAncm95YWxpc3QnKTtcblxuICAgIHRoaXMuZHJhd2VyTWV0cmljcy5pbm5lckhUTUwgPSBgXG4gICAgICA8c3Bhbj5SZWdpb246IDxzdHJvbmc+JHtyZWdpb24ubmFtZX08L3N0cm9uZz48L3NwYW4+XG4gICAgICA8c3Bhbj5HYXJyaXNvbjogPHN0cm9uZz4ke01hdGgucm91bmQoY2l0eS5nYXJyaXNvbil9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgPHNwYW4+VW5yZXN0OiA8c3Ryb25nPiR7TWF0aC5yb3VuZChyZWdpb24udW5yZXN0KX0lPC9zdHJvbmc+PC9zcGFuPlxuICAgIGA7XG5cbiAgICAvLyBDb25uZWN0ZWQgTWFyY2ggQnV0dG9uc1xuICAgIHRoaXMuZHJhd2VyTWFyY2hBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IHJvdXRlcyA9IHRoaXMuc2ltLmdldENvbm5lY3RlZFJvdXRlcyhjaXR5LmlkKTtcbiAgICBpZiAoY2l0eS5vd25lciA9PT0gJ3JlcHVibGljJykge1xuICAgICAgdGhpcy5kcmF3ZXJNYXJjaExhYmVsLnRleHRDb250ZW50ID0gJ0Rpc3BhdGNoIENvbHVtbiBBbG9uZyBBbmRlYW4gUGFzcyc7XG4gICAgICBmb3IgKGNvbnN0IHJvdXRlIG9mIHJvdXRlcykge1xuICAgICAgICBjb25zdCBkZXN0SWQgPSByb3V0ZS5mcm9tID09PSBjaXR5LmlkID8gcm91dGUudG8gOiByb3V0ZS5mcm9tO1xuICAgICAgICBjb25zdCBkZXN0ID0gdGhpcy5zaW0uY2l0aWVzW2Rlc3RJZF07XG4gICAgICAgIGNvbnN0IGNvc3QgPSByZWdpb24uY29hbGl0aW9ucy5pbmRpZ2Vub3VzXG4gICAgICAgICAgPyBNYXRoLnJvdW5kKHJvdXRlLnN1cHBseUNvc3QgKiAwLjc4KVxuICAgICAgICAgIDogcm91dGUuc3VwcGx5Q29zdDtcblxuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9XG4gICAgICAgICAgJ2J0bi1hdGxhcyAnICsgKGRlc3Qub3duZXIgPT09ICdyZXB1YmxpYycgPyAnJyA6ICdwcmltYXJ5Jyk7XG4gICAgICAgIGNvbnN0IHRhZyA9XG4gICAgICAgICAgcm91dGUudGVycmFpbiA9PT0gJ2NsaWZmX3Nob3J0Y3V0J1xuICAgICAgICAgICAgPyAnIFx1MjZBMSdcbiAgICAgICAgICAgIDogcm91dGUudGVycmFpbiA9PT0gJ2hpZ2hfcGFzcydcbiAgICAgICAgICAgID8gJyBcdTI3NDQnXG4gICAgICAgICAgICA6ICcnO1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSBgXHUyMTkyICR7ZGVzdC5uYW1lfSR7dGFnfSAoJHtjb3N0fSlgO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSBzbmFwLnN1cHBseSA8IGNvc3QgfHwgY2l0eS5nYXJyaXNvbiA8IDE4O1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMuc2ltLmRpc3BhdGNoQ29sdW1uKGNpdHkuaWQsIGRlc3RJZCkpIHtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnbWFyY2gnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmRyYXdlck1hcmNoQWN0aW9ucy5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRyYXdlck1hcmNoTGFiZWwudGV4dENvbnRlbnQgPSAnU2VsZWN0IGEgUmVwdWJsaWMgY2l0eSB0byBtYXJjaCBoZXJlJztcbiAgICAgIGNvbnN0IGhpbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBoaW50LnN0eWxlLmZvbnRTaXplID0gJzEzcHgnO1xuICAgICAgaGludC5zdHlsZS5jb2xvciA9ICcjNWI0MzMwJztcbiAgICAgIGhpbnQudGV4dENvbnRlbnQgPVxuICAgICAgICBjaXR5Lm93bmVyID09PSAncmViZWwnXG4gICAgICAgICAgPyAnU2VuZCBhbiBFbnZveSBiZWxvdyBvciBtYXJjaCBhIGNvbHVtbiB0byByZXN0b3JlIHVuaXR5LidcbiAgICAgICAgICA6ICdDbGljayBDYXJhY2FzIG9yIGFub3RoZXIgbGliZXJhdGVkIGNpdHkgdG8gbGF1bmNoIGFuIGFzc2F1bHQuJztcbiAgICAgIHRoaXMuZHJhd2VyTWFyY2hBY3Rpb25zLmFwcGVuZENoaWxkKGhpbnQpO1xuICAgIH1cblxuICAgIC8vIENvYWxpdGlvbiAmIEVudm95IEFjdGlvbnNcbiAgICB0aGlzLmRyYXdlclJlZ2lvbkFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgY29uc3QgY29hbGl0aW9uRGVmczogeyB0eXBlOiBDb2FsaXRpb25UeXBlOyBsYWJlbDogc3RyaW5nIH1bXSA9IFtcbiAgICAgIHsgdHlwZTogJ2NyZW9sZScsIGxhYmVsOiAnQ3Jlb2xlJyB9LFxuICAgICAgeyB0eXBlOiAnbWVzdGl6bycsIGxhYmVsOiAnTWVzdGl6bycgfSxcbiAgICAgIHsgdHlwZTogJ2luZGlnZW5vdXMnLCBsYWJlbDogJ0luZGlnZW5vdXMnIH0sXG4gICAgXTtcblxuICAgIGNvbnN0IGhvbGRzUmVnaW9uID0gT2JqZWN0LnZhbHVlcyh0aGlzLnNpbS5jaXRpZXMpLnNvbWUoXG4gICAgICAoYykgPT4gYy5yZWdpb24gPT09IHJlZ2lvbi5pZCAmJiBjLm93bmVyID09PSAncmVwdWJsaWMnXG4gICAgKTtcblxuICAgIGZvciAoY29uc3QgY2RlZiBvZiBjb2FsaXRpb25EZWZzKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGNvbnN0IGFjdGl2ZSA9IHJlZ2lvbi5jb2FsaXRpb25zW2NkZWYudHlwZV07XG4gICAgICBjb25zdCBjb3N0ID0gQ09BTElUSU9OX0NPU1RTW2NkZWYudHlwZV07XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2J0bi1hdGxhcycgKyAoYWN0aXZlID8gJyBhY3RpdmUnIDogJycpO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gYWN0aXZlID8gYFx1MjcxMyAke2NkZWYubGFiZWx9YCA6IGAke2NkZWYubGFiZWx9ICgke2Nvc3R9KWA7XG4gICAgICBidG4uZGlzYWJsZWQgPSBhY3RpdmUgfHwgIWhvbGRzUmVnaW9uIHx8IHNuYXAuc3VwcGx5IDwgY29zdDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0ucmFsbHlDb2FsaXRpb24ocmVnaW9uLmlkLCBjZGVmLnR5cGUpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmRyYXdlclJlZ2lvbkFjdGlvbnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG5cbiAgICBjb25zdCBlbnZveUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGVudm95QnRuLmNsYXNzTmFtZSA9ICdidG4tYXRsYXMnO1xuICAgIGNvbnN0IGNkID0gTWF0aC5jZWlsKHJlZ2lvbi5lbnZveUNvb2xkb3duKTtcbiAgICBlbnZveUJ0bi50ZXh0Q29udGVudCA9XG4gICAgICBjZCA+IDAgPyBgRW52b3kgKCR7Y2R9cylgIDogYFNlbmQgRW52b3kgKCR7RU5WT1lfQ09TVH0pYDtcbiAgICBlbnZveUJ0bi5kaXNhYmxlZCA9IGNkID4gMCB8fCBzbmFwLnN1cHBseSA8IEVOVk9ZX0NPU1Q7XG4gICAgZW52b3lCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zZW5kRW52b3kocmVnaW9uLmlkKTtcbiAgICB9KTtcbiAgICB0aGlzLmRyYXdlclJlZ2lvbkFjdGlvbnMuYXBwZW5kQ2hpbGQoZW52b3lCdG4pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFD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QUFZLE1BQU07QUFBQSxNQUMvRCxlQUFlO0FBQUEsSUFDakI7QUFBQSxFQUNGO0FBRU8sTUFBTSxTQUFxQjtBQUFBLElBQ2hDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxNQUNaLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLE1BQ1osWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FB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
