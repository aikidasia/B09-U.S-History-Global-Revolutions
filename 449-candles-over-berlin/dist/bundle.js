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

  // ../tmp/pf-build-phaser-shim-pEsMmg/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-pEsMmg/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/campaign.ts
  var WORLD_WIDTH = 1280;
  var WORLD_HEIGHT = 720;
  var WALL_X = 270;
  var CITY_CONFIGS = [
    {
      id: "warsaw",
      name: "Warsaw",
      subtitle: "Solidarity & Round Table Reforms",
      x: 925,
      y: 195,
      targets: ["leipzig", "bornholmer"],
      initialPressure: 36,
      hotkey: "4"
    },
    {
      id: "budapest",
      name: "Budapest",
      subtitle: "Iron Curtain Border Opening",
      x: 845,
      y: 495,
      targets: ["prague", "leipzig"],
      initialPressure: 42,
      hotkey: "5"
    },
    {
      id: "prague",
      name: "Prague",
      subtitle: "Civic Forum Candlelight Vigils",
      x: 640,
      y: 415,
      targets: ["leipzig", "oberbaum"],
      initialPressure: 28,
      hotkey: "6"
    },
    {
      id: "leipzig",
      name: "Leipzig",
      subtitle: "Monday Peaceful Demonstrations",
      x: 525,
      y: 255,
      targets: ["bornholmer", "charlie", "oberbaum"],
      initialPressure: 48,
      hotkey: "7"
    }
  ];
  var CHECKPOINT_CONFIGS = [
    {
      id: "bornholmer",
      name: "Bornholmer Str.",
      shortName: "Bornholmer",
      subtitle: "Northern Berlin Crossing",
      x: WALL_X,
      y: 212,
      openThreshold: 100,
      hotkey: "1"
    },
    {
      id: "charlie",
      name: "Checkpoint Charlie",
      shortName: "Charlie",
      subtitle: "Central Allied Crossing",
      x: WALL_X,
      y: 362,
      openThreshold: 100,
      hotkey: "2"
    },
    {
      id: "oberbaum",
      name: "Oberbaum Bridge",
      shortName: "Oberbaum",
      subtitle: "Spree River Crossing",
      x: WALL_X,
      y: 512,
      openThreshold: 100,
      hotkey: "3"
    }
  ];
  var DOMINO_ROUTES = [
    { from: "warsaw", to: "leipzig" },
    { from: "warsaw", to: "bornholmer" },
    { from: "budapest", to: "prague" },
    { from: "budapest", to: "leipzig" },
    { from: "prague", to: "leipzig" },
    { from: "prague", to: "oberbaum" },
    { from: "leipzig", to: "bornholmer" },
    { from: "leipzig", to: "charlie" },
    { from: "leipzig", to: "oberbaum" }
  ];
  var HISTORICAL_PHASES = [
    { minMomentum: 0, label: "GLASNOST & BORDER SIGNALS" },
    { minMomentum: 22, label: "HUNGARY OPENS THE BORDER" },
    { minMomentum: 45, label: "LEIPZIG MONDAY VIGILS" },
    { minMomentum: 70, label: "CROWDS CONVERGE ON BERLIN" },
    { minMomentum: 90, label: "NOV 9 \xB7 NIGHT OF THE FALL" }
  ];
  var HISTORICAL_DISPATCHES = [
    {
      threshold: 8,
      tag: "MOSCOW",
      text: "Glasnost & Perestroika signals confirm non-intervention across Eastern capitals."
    },
    {
      threshold: 22,
      tag: "BUDAPEST",
      text: "Hungary opens its western frontier\u2014thousands of East Germans cross peacefully."
    },
    {
      threshold: 38,
      tag: "WARSAW",
      text: "Solidarity civic leaders broadcast support for peaceful reforms across the bloc."
    },
    {
      threshold: 52,
      tag: "LEIPZIG",
      text: "70,000 candlelit demonstrators march around St. Nicholas Church without violence."
    },
    {
      threshold: 68,
      tag: "PRAGUE",
      text: "Civic vigils illuminate Wenceslas Square as border reform momentum accelerates."
    },
    {
      threshold: 84,
      tag: "BERLIN",
      text: "Evening press briefing announces immediate travel freedoms\u2014crowds gather at every gate!"
    }
  ];
  var ACTION_COSTS = {
    coordinate_march: 20,
    spark_breakthrough: 35,
    reroute_marchers: 15,
    diplomatic_gesture: 25
  };
  function formatHistoricalDate(dayProgress) {
    const clamped = Math.max(0, Math.min(60, Math.floor(dayProgress)));
    if (clamped <= 20) {
      return `SEP ${10 + clamped}, 1989`;
    }
    if (clamped <= 51) {
      return `OCT ${clamped - 20}, 1989`;
    }
    return `NOV ${clamped - 51}, 1989`;
  }

  // src/systems/simulation.ts
  var CITY_IDS = ["warsaw", "budapest", "prague", "leipzig"];
  var CHECKPOINT_IDS = ["bornholmer", "charlie", "oberbaum"];
  function isCityId(id) {
    return CITY_IDS.includes(id);
  }
  function isCheckpointId(id) {
    return CHECKPOINT_IDS.includes(id);
  }
  var TransitionSimulation = class {
    screen = "title";
    won = false;
    lossReason = "";
    elapsed = 0;
    momentum = 0;
    tension = 14;
    diplomacy = 65;
    demonstrators = 12e3;
    deescalations = 0;
    selectedNode = "leipzig";
    cities;
    checkpoints;
    marches = [];
    nextMarchId = 1;
    ticker = {
      tag: "DISPATCH",
      text: "Autumn 1989: Select a capital city or Berlin checkpoint to guide the peaceful transition.",
      urgent: false
    };
    firedDispatches = /* @__PURE__ */ new Set();
    eventCooldown = 7.5;
    ambientMarchTimer = 1.6;
    rngState = 19891109;
    pendingEvents = [];
    constructor() {
      this.reset("title");
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967296;
    }
    reset(nextScreen) {
      this.screen = nextScreen;
      this.won = false;
      this.lossReason = "";
      this.elapsed = 0;
      this.momentum = 6;
      this.tension = 14;
      this.diplomacy = 68;
      this.demonstrators = 18e3;
      this.deescalations = 0;
      this.selectedNode = "leipzig";
      this.marches = [];
      this.nextMarchId = 1;
      this.firedDispatches.clear();
      this.eventCooldown = 6.5;
      this.ambientMarchTimer = 1.2;
      this.rngState = 19891109;
      this.pendingEvents = [];
      const cities = {};
      for (const cfg of CITY_CONFIGS) {
        cities[cfg.id] = {
          id: cfg.id,
          name: cfg.name,
          subtitle: cfg.subtitle,
          x: cfg.x,
          y: cfg.y,
          pressure: cfg.initialPressure,
          demonstrators: Math.round(cfg.initialPressure * 180),
          stalled: false,
          stallTimer: 0,
          cooldown: 0,
          pulse: 0
        };
      }
      this.cities = cities;
      const checkpoints = {};
      for (const cfg of CHECKPOINT_CONFIGS) {
        checkpoints[cfg.id] = {
          id: cfg.id,
          name: cfg.name,
          shortName: cfg.shortName,
          subtitle: cfg.subtitle,
          x: cfg.x,
          y: cfg.y,
          queue: cfg.id === "bornholmer" ? 28 : cfg.id === "charlie" ? 22 : 18,
          peacefulProgress: 8,
          frozen: false,
          freezeTimer: 0,
          opened: false,
          cooldown: 0,
          pulse: 0
        };
      }
      this.checkpoints = checkpoints;
      this.ticker = {
        tag: "AUTUMN 1989",
        text: "Glasnost signals stir Eastern Europe. Coordinate marches from Warsaw, Budapest, Prague & Leipzig.",
        urgent: false
      };
      this.spawnMarch("budapest", "prague", 4, false);
      this.spawnMarch("leipzig", "bornholmer", 5, false);
    }
    start() {
      this.reset("playing");
    }
    selectNode(id) {
      this.selectedNode = id;
    }
    drainEvents() {
      if (this.pendingEvents.length === 0) return [];
      const out = this.pendingEvents;
      this.pendingEvents = [];
      return out;
    }
    pushEvent(ev) {
      this.pendingEvents.push(ev);
    }
    spawnMarch(from, to, strength, isBreakthrough) {
      this.marches.push({
        id: this.nextMarchId++,
        from,
        to,
        progress: 0,
        speed: isBreakthrough ? 0.42 : 0.31,
        strength,
        isBreakthrough
      });
    }
    triggerAction(action) {
      if (this.screen !== "playing") return false;
      const cost = ACTION_COSTS[action];
      if (this.diplomacy < cost) return false;
      if (action === "coordinate_march" && isCityId(this.selectedNode)) {
        const city = this.cities[this.selectedNode];
        if (city.cooldown > 0) return false;
        this.diplomacy -= cost;
        city.cooldown = 2.6;
        city.pulse = 1;
        city.pressure = Math.min(100, city.pressure + 16);
        city.demonstrators += 8500;
        this.demonstrators += 8500;
        this.momentum = Math.min(100, this.momentum + 5.5);
        if (city.stalled) {
          city.stalled = false;
          city.stallTimer = 0;
          this.tension = Math.max(0, this.tension - 5);
        }
        const cfg = CITY_CONFIGS.find((c) => c.id === city.id);
        for (const target of cfg.targets) {
          this.spawnMarch(city.id, target, 12, false);
        }
        this.ticker = {
          tag: city.name.toUpperCase(),
          text: `Peaceful candlelight march dispatched from ${city.name} along domino routes!`,
          urgent: false
        };
        this.pushEvent({
          type: "march",
          nodeId: city.id,
          label: "+MARCH COLUMN",
          color: "#ffd98a"
        });
        this.checkVictory();
        return true;
      }
      if (action === "spark_breakthrough" && isCityId(this.selectedNode)) {
        const city = this.cities[this.selectedNode];
        if (city.cooldown > 0) return false;
        this.diplomacy -= cost;
        city.cooldown = 4.2;
        city.pulse = 1;
        const wasStalled = city.stalled;
        city.stalled = false;
        city.stallTimer = 0;
        city.pressure = Math.min(100, city.pressure + 26);
        city.demonstrators += 16e3;
        this.demonstrators += 16e3;
        this.momentum = Math.min(100, this.momentum + (wasStalled ? 11 : 8.5));
        this.tension = Math.max(0, this.tension - (wasStalled ? 12 : 7));
        const cfg = CITY_CONFIGS.find((c) => c.id === city.id);
        for (const target of cfg.targets) {
          this.spawnMarch(city.id, target, 18, true);
        }
        this.ticker = {
          tag: "BREAKTHROUGH",
          text: `${city.name} sparks a Glasnost civic breakthrough\u2014domino momentum surges toward Berlin!`,
          urgent: false
        };
        this.pushEvent({
          type: "breakthrough",
          nodeId: city.id,
          label: wasStalled ? "STALL CLEARED!" : "BREAKTHROUGH!",
          color: "#72c8e8"
        });
        this.checkVictory();
        return true;
      }
      if (action === "reroute_marchers" && isCheckpointId(this.selectedNode)) {
        const cp = this.checkpoints[this.selectedNode];
        if (cp.cooldown > 0 || cp.opened || cp.queue < 10) return false;
        this.diplomacy -= cost;
        cp.cooldown = 2.4;
        cp.pulse = 1;
        const others = CHECKPOINT_IDS.filter((id) => id !== cp.id).map((id) => this.checkpoints[id]);
        others.sort((a, b) => (a.opened ? -100 : a.queue) - (b.opened ? -100 : b.queue));
        const dest = others[0];
        const transfer = Math.min(34, cp.queue * 0.55);
        cp.queue = Math.max(0, cp.queue - transfer);
        if (!dest.opened) {
          dest.queue = Math.min(92, dest.queue + transfer * 0.65);
          dest.peacefulProgress = Math.min(100, dest.peacefulProgress + 9);
        }
        cp.peacefulProgress = Math.min(100, cp.peacefulProgress + 8);
        this.tension = Math.max(0, this.tension - 9);
        this.momentum = Math.min(100, this.momentum + 3.5);
        this.spawnMarch(cp.id, dest.id, 8, false);
        this.ticker = {
          tag: "REROUTED",
          text: `Marchers smoothly rerouted from ${cp.shortName} toward ${dest.shortName}, easing queue pressure.`,
          urgent: false
        };
        this.pushEvent({
          type: "reroute",
          nodeId: cp.id,
          label: "QUEUE EASED",
          color: "#5cd69a"
        });
        this.checkCheckpointsOpen();
        this.checkVictory();
        return true;
      }
      if (action === "diplomatic_gesture" && isCheckpointId(this.selectedNode)) {
        const cp = this.checkpoints[this.selectedNode];
        if (cp.cooldown > 0 || cp.opened) return false;
        this.diplomacy -= cost;
        cp.cooldown = 3.2;
        cp.pulse = 1;
        const wasFrozen = cp.frozen;
        cp.frozen = false;
        cp.freezeTimer = 0;
        cp.queue = Math.max(0, cp.queue - (wasFrozen ? 24 : 14));
        cp.peacefulProgress = Math.min(100, cp.peacefulProgress + (wasFrozen ? 26 : 16));
        this.tension = Math.max(0, this.tension - (wasFrozen ? 18 : 10));
        this.momentum = Math.min(100, this.momentum + (wasFrozen ? 9.5 : 5.5));
        this.demonstrators += wasFrozen ? 14e3 : 6e3;
        if (wasFrozen) {
          this.deescalations += 1;
        }
        this.ticker = {
          tag: wasFrozen ? "DE-ESCALATED" : "DIPLOMACY",
          text: wasFrozen ? `Bold diplomatic gesture at ${cp.name} calms frozen guards\u2014crowds offer candles in peace!` : `Civic observers calm the line at ${cp.name}, building peaceful readiness.`,
          urgent: false
        };
        this.pushEvent({
          type: "diplomacy",
          nodeId: cp.id,
          label: wasFrozen ? "GUARDS CALMED!" : "+PEACEFUL CALM",
          color: "#ffd98a"
        });
        this.checkCheckpointsOpen();
        this.checkVictory();
        return true;
      }
      return false;
    }
    step(rawDt) {
      const dt = Math.min(Math.max(rawDt, 0), 0.1);
      if (dt <= 0) return;
      if (this.screen === "title") {
        this.elapsed += dt;
        this.stepMarches(dt, true);
        this.ambientMarchTimer -= dt;
        if (this.ambientMarchTimer <= 0) {
          this.ambientMarchTimer = 2.4;
          const cfg = CITY_CONFIGS[Math.floor(this.rand() * CITY_CONFIGS.length)];
          const target = cfg.targets[Math.floor(this.rand() * cfg.targets.length)];
          this.spawnMarch(cfg.id, target, 4, false);
        }
        return;
      }
      if (this.screen !== "playing") {
        this.stepMarches(dt, true);
        return;
      }
      this.elapsed += dt;
      this.diplomacy = Math.min(100, this.diplomacy + 8.5 * dt);
      let activeCityCount = 0;
      let stalledCount = 0;
      for (const id of CITY_IDS) {
        const city = this.cities[id];
        city.cooldown = Math.max(0, city.cooldown - dt);
        city.pulse = Math.max(0, city.pulse - dt * 1.4);
        if (city.stalled) {
          stalledCount += 1;
          city.stallTimer += dt;
          city.pressure = Math.max(10, city.pressure - 1.5 * dt);
        } else {
          activeCityCount += 1;
          city.pressure = Math.min(100, city.pressure + 1.4 * dt);
          city.demonstrators += Math.round(90 * dt);
        }
      }
      this.momentum = Math.min(100, this.momentum + activeCityCount * 0.24 * dt);
      this.demonstrators += Math.round(activeCityCount * 110 * dt);
      let tensionDelta = -0.65;
      let frozenCount = 0;
      let overloadedCount = 0;
      for (const id of CHECKPOINT_IDS) {
        const cp = this.checkpoints[id];
        cp.cooldown = Math.max(0, cp.cooldown - dt);
        cp.pulse = Math.max(0, cp.pulse - dt * 1.4);
        if (cp.opened) {
          cp.queue = Math.max(0, cp.queue - 12 * dt);
          continue;
        }
        const gatherRate = 1.6 + this.momentum / 100 * 2.4;
        cp.queue = Math.min(100, cp.queue + gatherRate * dt);
        if (cp.frozen) {
          frozenCount += 1;
          cp.freezeTimer += dt;
          cp.queue = Math.min(100, cp.queue + 2.5 * dt);
          tensionDelta += 3.6 + Math.min(2.2, cp.freezeTimer * 0.14);
        } else if (cp.queue > 75) {
          overloadedCount += 1;
          tensionDelta += 2.2;
        } else {
          cp.peacefulProgress = Math.min(100, cp.peacefulProgress + (0.65 + cp.queue / 100 * 0.9) * dt);
        }
      }
      if (stalledCount > 0) {
        tensionDelta += stalledCount * 1.15;
      }
      this.tension = Math.max(0, Math.min(100, this.tension + tensionDelta * dt));
      this.stepMarches(dt, false);
      this.ambientMarchTimer -= dt;
      if (this.ambientMarchTimer <= 0) {
        this.ambientMarchTimer = 3.8;
        const ready = CITY_IDS.map((id) => this.cities[id]).filter((c) => !c.stalled && c.pressure >= 45);
        if (ready.length > 0) {
          const pick = ready[Math.floor(this.rand() * ready.length)];
          const cfg = CITY_CONFIGS.find((c) => c.id === pick.id);
          const target = cfg.targets[Math.floor(this.rand() * cfg.targets.length)];
          this.spawnMarch(pick.id, target, 6, false);
        }
      }
      this.eventCooldown -= dt;
      if (this.eventCooldown <= 0) {
        this.triggerDynamicChallenge(frozenCount, stalledCount);
        this.eventCooldown = Math.max(6.2, 10.5 - this.momentum / 100 * 3.5);
      }
      for (const disp of HISTORICAL_DISPATCHES) {
        if (this.momentum >= disp.threshold && !this.firedDispatches.has(disp.threshold)) {
          this.firedDispatches.add(disp.threshold);
          if (frozenCount === 0) {
            this.ticker = { tag: disp.tag, text: disp.text, urgent: false };
          }
        }
      }
      this.checkCheckpointsOpen();
      this.checkVictory();
      if (this.screen === "playing" && this.tension >= 100) {
        this.screen = "gameover";
        this.won = false;
        this.lossReason = frozenCount > 0 ? "Border checkpoint guards remained frozen under pressure and talks deadlocked." : overloadedCount > 0 ? "Overflowing border queues escalated tension beyond peaceful control." : "Stalled political negotiations pushed border tension to the breaking point.";
        this.ticker = {
          tag: "DEADLOCK",
          text: this.lossReason,
          urgent: true
        };
        this.pushEvent({ type: "loss", label: "BORDER DEADLOCK", color: "#ef5b5b" });
      }
    }
    stepMarches(dt, ambientOnly) {
      const remaining = [];
      for (const m of this.marches) {
        m.progress += m.speed * dt;
        if (m.progress < 1) {
          remaining.push(m);
        } else if (!ambientOnly && this.screen === "playing") {
          this.resolveMarchArrival(m);
        }
      }
      this.marches = remaining;
    }
    resolveMarchArrival(m) {
      if (isCityId(m.to)) {
        const city = this.cities[m.to];
        city.pressure = Math.min(100, city.pressure + m.strength * 0.7);
        city.pulse = 0.75;
        if (m.isBreakthrough && city.stalled) {
          city.stalled = false;
          city.stallTimer = 0;
        }
        this.momentum = Math.min(100, this.momentum + (m.isBreakthrough ? 2.5 : 1.2));
      } else if (isCheckpointId(m.to)) {
        const cp = this.checkpoints[m.to];
        cp.pulse = 0.85;
        if (!cp.opened) {
          cp.queue = Math.min(100, cp.queue + m.strength * 0.95);
          if (!cp.frozen) {
            cp.peacefulProgress = Math.min(100, cp.peacefulProgress + m.strength * (m.isBreakthrough ? 1.25 : 0.9));
          }
          this.momentum = Math.min(100, this.momentum + (m.isBreakthrough ? 3.2 : 1.6));
        } else {
          this.momentum = Math.min(100, this.momentum + 1.8);
        }
      }
    }
    triggerDynamicChallenge(frozenCount, stalledCount) {
      const openCandidates = CHECKPOINT_IDS.map((id) => this.checkpoints[id]).filter(
        (cp) => !cp.opened && !cp.frozen && cp.queue >= 35
      );
      if (frozenCount === 0 && openCandidates.length > 0 && (this.rand() < 0.65 || stalledCount > 0)) {
        openCandidates.sort((a, b) => b.queue - a.queue);
        const target = openCandidates[0];
        target.frozen = true;
        target.freezeTimer = 0;
        target.pulse = 1;
        this.ticker = {
          tag: "ALERT \xB7 FROZEN",
          text: `Guards at ${target.name} have frozen under crowd pressure! Select it & use Diplomatic Gesture!`,
          urgent: true
        };
        this.pushEvent({
          type: "freeze",
          nodeId: target.id,
          label: "GUARDS FROZEN!",
          color: "#ef5b5b"
        });
        return;
      }
      if (stalledCount < 2) {
        const activeCities = CITY_IDS.map((id) => this.cities[id]).filter((c) => !c.stalled);
        if (activeCities.length > 0) {
          const pick = activeCities[Math.floor(this.rand() * activeCities.length)];
          pick.stalled = true;
          pick.stallTimer = 0;
          pick.pulse = 1;
          this.ticker = {
            tag: `${pick.name.toUpperCase()} STALLED`,
            text: `Negotiations stalled in ${pick.name}! Spark a Breakthrough or Coordinate a March.`,
            urgent: true
          };
          this.pushEvent({
            type: "stall",
            nodeId: pick.id,
            label: "TALKS STALLED",
            color: "#f6b95c"
          });
        }
      }
    }
    checkCheckpointsOpen() {
      for (const id of CHECKPOINT_IDS) {
        const cp = this.checkpoints[id];
        if (!cp.opened && !cp.frozen && cp.peacefulProgress >= 100) {
          cp.opened = true;
          cp.queue = Math.max(0, cp.queue - 40);
          cp.pulse = 1;
          this.tension = Math.max(0, this.tension - 16);
          this.momentum = Math.min(100, this.momentum + 14);
          this.demonstrators += 35e3;
          this.ticker = {
            tag: "GATE OPEN!",
            text: `${cp.name} lifts its barrier! Berliners cross peacefully beneath glowing candlelight!`,
            urgent: false
          };
          this.pushEvent({
            type: "gate_open",
            nodeId: cp.id,
            label: "CHECKPOINT OPEN!",
            color: "#ffd98a"
          });
        }
      }
    }
    checkVictory() {
      if (this.screen !== "playing") return;
      const gatesOpened = CHECKPOINT_IDS.filter((id) => this.checkpoints[id].opened).length;
      if (gatesOpened === CHECKPOINT_IDS.length || this.momentum >= 100) {
        for (const id of CHECKPOINT_IDS) {
          this.checkpoints[id].opened = true;
          this.checkpoints[id].frozen = false;
          this.checkpoints[id].peacefulProgress = 100;
        }
        this.momentum = 100;
        this.screen = "gameover";
        this.won = true;
        this.ticker = {
          tag: "NOV 9, 1989",
          text: "THE BERLIN WALL IS OPEN! Candles illuminate a reunited city without a single shot fired.",
          urgent: false
        };
        this.pushEvent({ type: "win", label: "WALL OPENED!", color: "#ffd98a" });
      }
    }
    getSnapshot() {
      const dayProgress = Math.min(60, this.momentum / 100 * 60);
      const gatesOpened = CHECKPOINT_IDS.filter((id) => this.checkpoints[id].opened).length;
      let phaseLabel = HISTORICAL_PHASES[0].label;
      for (const phase of HISTORICAL_PHASES) {
        if (this.momentum >= phase.minMomentum) {
          phaseLabel = phase.label;
        }
      }
      return {
        screen: this.screen,
        won: this.won,
        lossReason: this.lossReason,
        elapsed: this.elapsed,
        dayProgress,
        dateLabel: formatHistoricalDate(dayProgress),
        phaseLabel,
        momentum: Math.round(this.momentum * 10) / 10,
        tension: Math.round(this.tension * 10) / 10,
        diplomacy: Math.round(this.diplomacy),
        score: this.demonstrators,
        lives: Math.max(0, Math.round(100 - this.tension)),
        gatesOpened,
        deescalations: this.deescalations,
        selectedNode: this.selectedNode,
        cities: this.cities,
        checkpoints: this.checkpoints,
        marches: this.marches,
        ticker: this.ticker,
        player: {
          selectedNode: this.selectedNode,
          diplomacy: Math.round(this.diplomacy)
        }
      };
    }
  };

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    hooks;
    mapBg;
    dawnOverlay;
    wallCorridorGlow;
    wallSegments = [];
    routeGraphics;
    nodeVisuals = /* @__PURE__ */ new Map();
    marchPool = [];
    emberPool = [];
    paused = false;
    onResizeBound;
    constructor(hooks) {
      super("MapScene");
      this.hooks = hooks;
    }
    preload() {
      this.load.image("map_bg", "assets/backgrounds/map_bg.png");
      this.load.image("city_hub", "assets/sprites/city_hub.png");
      this.load.image("checkpoint_gate", "assets/sprites/checkpoint_gate.png");
      this.load.image("checkpoint_open", "assets/sprites/checkpoint_open.png");
      this.load.image("candle_vigil", "assets/sprites/candle_vigil.png");
      this.load.image("wall_segment", "assets/sprites/wall_segment.png");
    }
    create() {
      this.nodeVisuals.clear();
      this.wallSegments = [];
      this.marchPool = [];
      this.emberPool = [];
      this.mapBg = this.add.image(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5, "map_bg");
      this.mapBg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      this.mapBg.setTint(10465996);
      this.mapBg.setDepth(0);
      this.dawnOverlay = this.add.rectangle(
        WORLD_WIDTH * 0.5,
        WORLD_HEIGHT * 0.5,
        WORLD_WIDTH * 1.4,
        WORLD_HEIGHT * 1.4,
        16758876,
        0
      );
      this.dawnOverlay.setBlendMode(import_phaser.default.BlendModes.ADD);
      this.dawnOverlay.setDepth(1);
      this.wallCorridorGlow = this.add.rectangle(WALL_X, WORLD_HEIGHT * 0.49, 44, 460, 16765565, 0.06);
      this.wallCorridorGlow.setBlendMode(import_phaser.default.BlendModes.ADD);
      this.wallCorridorGlow.setDepth(2);
      this.add.text(WALL_X - 155, 100, "WEST BERLIN", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "12px",
        color: "#8ec7e8",
        letterSpacing: 3
      }).setOrigin(0.5).setAlpha(0.75).setDepth(4);
      this.add.text(WALL_X, 100, "BERLIN WALL", {
        fontFamily: "Spectral, serif",
        fontSize: "15px",
        color: "#ffd98a",
        stroke: "#0b111e",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(4);
      this.add.text(725, 100, "EASTERN EUROPEAN DOMINO CORRIDOR", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "12px",
        color: "#d9c49c",
        letterSpacing: 3
      }).setOrigin(0.5).setAlpha(0.72).setDepth(4);
      const wallYs = [154, 287, 437, 568];
      for (const wy of wallYs) {
        const seg = this.add.image(WALL_X, wy, "wall_segment");
        seg.setScale(0.32);
        seg.setDepth(3);
        this.wallSegments.push(seg);
      }
      this.routeGraphics = this.add.graphics();
      this.routeGraphics.setDepth(4);
      for (const cfg of CITY_CONFIGS) {
        this.createNodeVisual(cfg.id, cfg.name, cfg.x, cfg.y, "city_hub", 0.34, 0);
      }
      for (const cfg of CHECKPOINT_CONFIGS) {
        this.createNodeVisual(cfg.id, cfg.shortName, cfg.x, cfg.y, "checkpoint_gate", 0.34, Math.PI * 0.5);
      }
      for (let i = 0; i < 24; i++) {
        const ember = this.add.circle(
          import_phaser.default.Math.Between(120, WORLD_WIDTH - 120),
          import_phaser.default.Math.Between(120, WORLD_HEIGHT - 120),
          import_phaser.default.Math.FloatBetween(1.6, 3.2),
          16765562,
          import_phaser.default.Math.FloatBetween(0.12, 0.45)
        );
        ember.setBlendMode(import_phaser.default.BlendModes.ADD);
        ember.setDepth(11);
        this.emberPool.push({
          sprite: ember,
          vx: import_phaser.default.Math.FloatBetween(-8, 8),
          vy: import_phaser.default.Math.FloatBetween(-18, -7),
          life: import_phaser.default.Math.FloatBetween(0, 1)
        });
      }
      this.onResizeBound = () => this.updateCameraFraming();
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.onResizeBound);
      });
      this.updateCameraFraming();
      this.hooks.onReady();
    }
    setPaused(p) {
      this.paused = p;
    }
    updateCameraFraming() {
      const cam = this.cameras?.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      if (vw <= 0 || vh <= 0) return;
      const zoom = Math.min(vw / WORLD_WIDTH, vh / WORLD_HEIGHT);
      cam.setZoom(Math.max(0.35, zoom));
      cam.centerOn(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5);
    }
    createNodeVisual(id, title, x, y, texture, baseScale, rotation) {
      const container = this.add.container(x, y);
      container.setDepth(7);
      const halo = this.add.circle(0, 0, 52, 16169308, 0.16);
      halo.setBlendMode(import_phaser.default.BlendModes.ADD);
      const statusRing = this.add.circle(0, 0, 46, 0, 0);
      statusRing.setStrokeStyle(2.5, 16169308, 0.75);
      const selectRing = this.add.circle(0, 0, 54, 0, 0);
      selectRing.setStrokeStyle(3, 7522536, 0.95);
      selectRing.setVisible(false);
      const sprite = this.add.image(0, 0, texture);
      sprite.setScale(baseScale);
      sprite.setRotation(rotation);
      const label = this.add.text(0, 52, title.toUpperCase(), {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#f7f1e1",
        backgroundColor: "rgba(11, 17, 30, 0.82)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5, 0);
      const subLabel = this.add.text(0, -56, "", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#ffd98a",
        backgroundColor: "rgba(11, 17, 30, 0.85)",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5, 1);
      container.add([halo, statusRing, selectRing, sprite, label, subLabel]);
      const hitCircle = new import_phaser.default.Geom.Circle(0, 0, 56);
      container.setInteractive(hitCircle, import_phaser.default.Geom.Circle.Contains);
      container.on("pointerdown", () => {
        this.hooks.onSelectNode(id);
      });
      this.nodeVisuals.set(id, {
        id,
        container,
        sprite,
        halo,
        statusRing,
        selectRing,
        label,
        subLabel,
        baseScale
      });
    }
    getNodeCoords(id, snap) {
      if (isCityId(id)) {
        const c = snap.cities[id];
        return { x: c.x, y: c.y };
      }
      const cp = snap.checkpoints[id];
      return { x: cp.x, y: cp.y };
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      if (!this.paused) {
        this.hooks.onStep(dt);
      }
      this.syncVisuals(dt);
    }
    syncVisuals(dt) {
      const snap = this.hooks.getSnapshot();
      const events = this.hooks.drainEvents();
      const t = snap.elapsed;
      const momNorm = snap.momentum / 100;
      this.dawnOverlay.setAlpha(0.03 + momNorm * 0.24);
      this.wallCorridorGlow.setAlpha(0.06 + momNorm * 0.22 + snap.gatesOpened / 3 * 0.16);
      this.wallCorridorGlow.width = 44 + momNorm * 90 + snap.gatesOpened * 24;
      const r = Math.round(150 + momNorm * 95);
      const g = Math.round(170 + momNorm * 72);
      const b = Math.round(198 + momNorm * 30);
      this.mapBg.setTint(r << 16 | g << 8 | b);
      const openRatio = snap.gatesOpened / 3;
      this.wallSegments.forEach((seg, idx) => {
        seg.setAlpha(Math.max(0.22, 1 - openRatio * 0.72));
        const drift = (idx % 2 === 0 ? -1 : 1) * openRatio * 14;
        seg.x = WALL_X + drift;
      });
      this.routeGraphics.clear();
      for (const edge of DOMINO_ROUTES) {
        const a = this.getNodeCoords(edge.from, snap);
        const b2 = this.getNodeCoords(edge.to, snap);
        const midX = (a.x + b2.x) * 0.5;
        const midY = (a.y + b2.y) * 0.5 - 26;
        this.routeGraphics.lineStyle(5, 16169308, 0.1 + momNorm * 0.14);
        this.drawQuadCurve(a.x, a.y, midX, midY, b2.x, b2.y);
        this.routeGraphics.lineStyle(2, 16767370, 0.34 + momNorm * 0.3);
        this.drawQuadCurve(a.x, a.y, midX, midY, b2.x, b2.y);
      }
      for (const [id, vis] of this.nodeVisuals.entries()) {
        const isSelected = snap.selectedNode === id && snap.screen === "playing";
        vis.selectRing.setVisible(isSelected);
        if (isSelected) {
          vis.selectRing.setScale(1 + Math.sin(t * 5) * 0.05);
        }
        if (isCityId(id)) {
          const c = snap.cities[id];
          const glowScale = 0.85 + c.pressure / 100 * 0.55 + Math.sin(t * 2.5 + c.x) * 0.08 + c.pulse * 0.3;
          vis.halo.setScale(glowScale);
          vis.halo.setFillStyle(c.stalled ? 15686491 : 16169308, c.stalled ? 0.24 : 0.16 + c.pressure / 100 * 0.2);
          vis.statusRing.setStrokeStyle(
            c.stalled ? 3.5 : 2,
            c.stalled ? 16169308 : 7522536,
            c.stalled ? 0.65 + Math.sin(t * 7) * 0.3 : 0.45
          );
          vis.sprite.setScale(vis.baseScale * (1 + c.pulse * 0.12));
          if (c.stalled) {
            vis.subLabel.setText("STALLED");
            vis.subLabel.setColor("#ffd98a");
            vis.subLabel.setVisible(true);
          } else {
            vis.subLabel.setText(`${Math.round(c.pressure)}%`);
            vis.subLabel.setColor("#a9e3ff");
            vis.subLabel.setVisible(snap.screen === "playing");
          }
        } else if (isCheckpointId(id)) {
          const cp = snap.checkpoints[id];
          const desiredTex = cp.opened ? "checkpoint_open" : "checkpoint_gate";
          if (vis.sprite.texture.key !== desiredTex) {
            vis.sprite.setTexture(desiredTex);
          }
          const pulseOsc = Math.sin(t * (cp.frozen ? 9 : 3) + cp.y) * 0.1;
          vis.halo.setScale(0.9 + cp.queue / 100 * 0.5 + pulseOsc + cp.pulse * 0.35);
          if (cp.opened) {
            vis.halo.setFillStyle(16769162, 0.38);
            vis.statusRing.setStrokeStyle(3, 16769162, 0.9);
            vis.subLabel.setText("OPEN");
            vis.subLabel.setColor("#fff0b5");
            vis.subLabel.setVisible(true);
          } else if (cp.frozen) {
            vis.halo.setFillStyle(15686491, 0.38);
            vis.statusRing.setStrokeStyle(4, 15686491, 0.65 + Math.sin(t * 10) * 0.35);
            vis.subLabel.setText("FROZEN!");
            vis.subLabel.setColor("#ffb3b3");
            vis.subLabel.setVisible(true);
          } else if (cp.queue > 75) {
            vis.halo.setFillStyle(16169308, 0.32);
            vis.statusRing.setStrokeStyle(3, 16169308, 0.85);
            vis.subLabel.setText(`QUEUE ${Math.round(cp.queue)}%`);
            vis.subLabel.setColor("#ffd98a");
            vis.subLabel.setVisible(snap.screen === "playing");
          } else {
            vis.halo.setFillStyle(16169308, 0.14 + cp.queue / 100 * 0.18);
            vis.statusRing.setStrokeStyle(2, 6084250, 0.55);
            vis.subLabel.setText(`Q:${Math.round(cp.queue)}% \xB7 ${Math.round(cp.peacefulProgress)}%`);
            vis.subLabel.setColor("#c9f2dc");
            vis.subLabel.setVisible(snap.screen === "playing");
          }
          vis.sprite.setScale(vis.baseScale * (1 + cp.pulse * 0.14));
        }
      }
      while (this.marchPool.length < snap.marches.length) {
        const token = this.add.image(0, 0, "candle_vigil");
        token.setDepth(9);
        this.marchPool.push(token);
      }
      for (let i = 0; i < this.marchPool.length; i++) {
        const sprite = this.marchPool[i];
        if (i < snap.marches.length) {
          const m = snap.marches[i];
          const a = this.getNodeCoords(m.from, snap);
          const b2 = this.getNodeCoords(m.to, snap);
          const midX = (a.x + b2.x) * 0.5;
          const midY = (a.y + b2.y) * 0.5 - 26;
          const u = m.progress;
          const inv = 1 - u;
          const x = inv * inv * a.x + 2 * inv * u * midX + u * u * b2.x;
          const y = inv * inv * a.y + 2 * inv * u * midY + u * u * b2.y;
          sprite.setPosition(x, y);
          sprite.setScale(m.isBreakthrough ? 0.19 : 0.14);
          sprite.setAlpha(0.95);
          sprite.setVisible(true);
        } else {
          sprite.setVisible(false);
        }
      }
      for (const e of this.emberPool) {
        e.sprite.x += e.vx * dt;
        e.sprite.y += e.vy * dt * (1 + momNorm * 0.8);
        if (e.sprite.y < 70) {
          e.sprite.y = WORLD_HEIGHT - 80;
          e.sprite.x = import_phaser.default.Math.Between(120, WORLD_WIDTH - 120);
        }
        e.sprite.setAlpha(0.14 + momNorm * 0.32 + Math.sin(t * 2 + e.sprite.x) * 0.08);
      }
      for (const ev of events) {
        if (ev.nodeId && ev.label) {
          const pos = this.getNodeCoords(ev.nodeId, snap);
          this.spawnCallout(pos.x, pos.y - 42, ev.label, ev.color || "#ffd98a");
        }
      }
    }
    drawQuadCurve(x0, y0, cx, cy, x1, y1) {
      const steps = 16;
      this.routeGraphics.beginPath();
      this.routeGraphics.moveTo(x0, y0);
      for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const inv = 1 - u;
        const x = inv * inv * x0 + 2 * inv * u * cx + u * u * x1;
        const y = inv * inv * y0 + 2 * inv * u * cy + u * u * y1;
        this.routeGraphics.lineTo(x, y);
      }
      this.routeGraphics.strokePath();
    }
    spawnCallout(x, y, text, color) {
      const msg = this.add.text(x, y, text, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        fontStyle: "bold",
        color,
        stroke: "#0b111e",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(15);
      this.tweens.add({
        targets: msg,
        y: y - 34,
        alpha: 0,
        duration: 1200,
        ease: "Cubic.easeOut",
        onComplete: () => msg.destroy()
      });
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
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.42,
        sfxVolume: 0.65,
        muteStorageKey: "candles_berlin_mute_v1",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      await this.audio.load({
        bgm: "assets/audio/bgm_autumn89.mp3",
        click: "assets/audio/sfx_click.wav",
        march: "assets/audio/sfx_march.wav",
        diplomacy: "assets/audio/sfx_diplomacy.wav",
        freeze: "assets/audio/sfx_freeze.wav",
        open: "assets/audio/sfx_open.wav",
        reroute: "assets/audio/sfx_reroute.wav"
      });
      this.loaded = true;
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted && this.loaded) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 1200 });
      }
    }
    playClick() {
      this.audio.playSfx("click", { volume: 0.45, jitter: 0.05 });
    }
    playMarch() {
      this.audio.playSfx("march", { volume: 0.6, jitter: 0.04 });
    }
    playDiplomacy() {
      this.audio.playSfx("diplomacy", { volume: 0.72, jitter: 0.03 });
    }
    playFreeze() {
      this.audio.playSfx("freeze", { volume: 0.68, minGapMs: 350 });
    }
    playOpen() {
      this.audio.playSfx("open", { volume: 0.85, minGapMs: 300 });
    }
    playReroute() {
      this.audio.playSfx("reroute", { volume: 0.55, jitter: 0.05 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    hudLayer = document.getElementById("hud-layer");
    titleOverlay = document.getElementById("title-overlay");
    endOverlay = document.getElementById("end-overlay");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    btnMute = document.getElementById("btn-mute");
    hudDate = document.getElementById("hud-date");
    hudPhase = document.getElementById("hud-phase");
    hudMomentumVal = document.getElementById("hud-momentum-val");
    hudMomentumBar = document.getElementById("hud-momentum-bar");
    hudTensionVal = document.getElementById("hud-tension-val");
    hudTensionBar = document.getElementById("hud-tension-bar");
    hudDiplomacyVal = document.getElementById("hud-diplomacy-val");
    hudDiplomacyBar = document.getElementById("hud-diplomacy-bar");
    hudVigils = document.getElementById("hud-vigils");
    tickerTag = document.getElementById("ticker-tag");
    tickerText = document.getElementById("ticker-text");
    dockTitle = document.getElementById("dock-title");
    dockStatus = document.getElementById("dock-status");
    dockMeta = document.getElementById("dock-meta");
    dockActions = document.getElementById("dock-actions");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endVigils = document.getElementById("end-vigils");
    endGates = document.getElementById("end-gates");
    endDeesc = document.getElementById("end-deesc");
    lastDockMode = "";
    isTouch = window.matchMedia("(pointer: coarse)").matches;
    callbacks;
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.btnStart.addEventListener("click", () => {
        if (!this.btnStart.disabled) {
          this.callbacks.onStart();
        }
      });
      this.btnRestart.addEventListener("click", () => {
        this.callbacks.onRestart();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
      });
    }
    setReady(muted) {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "BEGIN WATCH";
      this.btnMute.textContent = muted ? "MUTE" : "SFX";
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      const isEnd = snap.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudLayer.classList.toggle("hidden", isTitle);
      this.endOverlay.classList.toggle("hidden", !isEnd);
      if (isTitle) return;
      this.hudDate.textContent = snap.dateLabel;
      this.hudPhase.textContent = snap.phaseLabel;
      const momPct = Math.round(snap.momentum);
      const tenPct = Math.round(snap.tension);
      const dipVal = Math.round(snap.diplomacy);
      this.hudMomentumVal.textContent = `${momPct}%`;
      this.hudMomentumBar.style.width = `${momPct}%`;
      this.hudTensionVal.textContent = `${tenPct}%`;
      this.hudTensionBar.style.width = `${tenPct}%`;
      this.hudDiplomacyVal.textContent = `${dipVal}`;
      this.hudDiplomacyBar.style.width = `${dipVal}%`;
      this.hudVigils.textContent = snap.score.toLocaleString("en-US");
      this.tickerTag.textContent = snap.ticker.tag;
      this.tickerTag.classList.toggle("urgent", snap.ticker.urgent);
      this.tickerText.textContent = snap.ticker.text;
      this.renderDock(snap);
      if (isEnd) {
        if (snap.won) {
          this.endKicker.textContent = "NOVEMBER 9, 1989 \xB7 PEACEFUL REUNIFICATION";
          this.endTitle.textContent = "The Wall Opens";
          this.endDesc.textContent = "Candlelight vigils from Warsaw, Budapest, Prague, and Leipzig converged in peace. Berlin\u2019s border gates lifted without bloodshed as dawn broke over a united city.";
          this.btnRestart.textContent = "PLAY AGAIN";
        } else {
          this.endKicker.textContent = `${snap.dateLabel} \xB7 TRANSITION HALTED`;
          this.endTitle.textContent = "Border Deadlock";
          this.endDesc.textContent = snap.lossReason;
          this.btnRestart.textContent = "RETRY WATCH";
        }
        this.endVigils.textContent = snap.score.toLocaleString("en-US");
        this.endGates.textContent = `${snap.gatesOpened} / 3`;
        this.endDeesc.textContent = `${snap.deescalations}`;
      }
    }
    renderDock(snap) {
      const id = snap.selectedNode;
      if (isCityId(id)) {
        const city = snap.cities[id];
        this.dockTitle.textContent = city.name;
        this.dockStatus.textContent = city.stalled ? "STALLED" : "ACTIVE";
        this.dockStatus.className = `dock-status ${city.stalled ? "warn" : ""}`;
        this.dockMeta.textContent = `${city.subtitle} \xB7 Pressure ${Math.round(city.pressure)}% \xB7 ${city.demonstrators.toLocaleString("en-US")} vigils`;
        const modeKey = `city:${id}`;
        if (this.lastDockMode !== modeKey) {
          this.lastDockMode = modeKey;
          this.dockActions.innerHTML = "";
          this.addActionBtn(
            "coordinate_march",
            this.isTouch ? "Coordinate March" : "Coordinate March [Q]",
            `Cost ${ACTION_COSTS.coordinate_march} Dip \xB7 Send column`
          );
          this.addActionBtn(
            "spark_breakthrough",
            this.isTouch ? "Spark Breakthrough" : "Spark Breakthrough [W]",
            `Cost ${ACTION_COSTS.spark_breakthrough} Dip \xB7 Clear stall`
          );
        }
        const buttons = this.dockActions.querySelectorAll("button");
        const marchBtn = buttons[0];
        const breakBtn = buttons[1];
        if (marchBtn) {
          marchBtn.disabled = snap.diplomacy < ACTION_COSTS.coordinate_march || city.cooldown > 0;
        }
        if (breakBtn) {
          breakBtn.disabled = snap.diplomacy < ACTION_COSTS.spark_breakthrough || city.cooldown > 0;
          breakBtn.classList.toggle("urgent-action", city.stalled && !breakBtn.disabled);
        }
      } else if (isCheckpointId(id)) {
        const cp = snap.checkpoints[id];
        this.dockTitle.textContent = cp.name;
        if (cp.opened) {
          this.dockStatus.textContent = "GATE OPEN";
          this.dockStatus.className = "dock-status open";
        } else if (cp.frozen) {
          this.dockStatus.textContent = "GUARDS FROZEN";
          this.dockStatus.className = "dock-status danger";
        } else if (cp.queue > 75) {
          this.dockStatus.textContent = "CROWDED";
          this.dockStatus.className = "dock-status warn";
        } else {
          this.dockStatus.textContent = "MONITORING";
          this.dockStatus.className = "dock-status";
        }
        this.dockMeta.textContent = cp.opened ? "Barrier raised! Citizens cross freely beneath candlelight." : `Queue ${Math.round(cp.queue)}% \xB7 Opening Progress ${Math.round(cp.peacefulProgress)}%`;
        const modeKey = `cp:${id}`;
        if (this.lastDockMode !== modeKey) {
          this.lastDockMode = modeKey;
          this.dockActions.innerHTML = "";
          this.addActionBtn(
            "reroute_marchers",
            this.isTouch ? "Reroute Marchers" : "Reroute Marchers [Q]",
            `Cost ${ACTION_COSTS.reroute_marchers} Dip \xB7 Ease queue`
          );
          this.addActionBtn(
            "diplomatic_gesture",
            this.isTouch ? "Diplomatic Gesture" : "Diplomatic Gesture [E]",
            `Cost ${ACTION_COSTS.diplomatic_gesture} Dip \xB7 Calm guards`
          );
        }
        const buttons = this.dockActions.querySelectorAll("button");
        const rerouteBtn = buttons[0];
        const dipBtn = buttons[1];
        if (rerouteBtn) {
          rerouteBtn.disabled = cp.opened || cp.queue < 10 || snap.diplomacy < ACTION_COSTS.reroute_marchers || cp.cooldown > 0;
          rerouteBtn.classList.toggle("urgent-action", !cp.frozen && cp.queue > 75 && !rerouteBtn.disabled);
        }
        if (dipBtn) {
          dipBtn.disabled = cp.opened || snap.diplomacy < ACTION_COSTS.diplomatic_gesture || cp.cooldown > 0;
          dipBtn.classList.toggle("urgent-action", cp.frozen && !dipBtn.disabled);
        }
      }
    }
    addActionBtn(action, name, sub) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-btn";
      btn.innerHTML = `<span class="btn-name">${name}</span><span class="btn-sub">${sub}</span>`;
      btn.addEventListener("click", () => {
        this.callbacks.onAction(action);
      });
      this.dockActions.appendChild(btn);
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
    const sim = new TransitionSimulation();
    const sound = new SoundController();
    const audioPreloadPromise = sound.preload();
    let sceneRef = null;
    let pendingVisualEvents = [];
    const handleEventsAudioAndQueue = () => {
      const events = sim.drainEvents();
      for (const ev of events) {
        pendingVisualEvents.push(ev);
        switch (ev.type) {
          case "march":
            sound.playMarch();
            break;
          case "breakthrough":
          case "diplomacy":
            sound.playDiplomacy();
            break;
          case "reroute":
            sound.playReroute();
            break;
          case "freeze":
          case "stall":
            sound.playFreeze();
            break;
          case "gate_open":
          case "win":
            sound.playOpen();
            break;
        }
      }
    };
    const syncAll = () => {
      handleEventsAudioAndQueue();
      const snap = sim.getSnapshot();
      hud.render(snap);
      if (window.game) {
        window.game.state = snap;
      }
    };
    const triggerAction = (action) => {
      sound.unlockAndStartBgm();
      const ok = sim.triggerAction(action);
      if (ok) {
        syncAll();
      }
      return ok;
    };
    const selectNode = (id) => {
      sound.unlockAndStartBgm();
      sound.playClick();
      sim.selectNode(id);
      syncAll();
    };
    const startGame = () => {
      sound.unlockAndStartBgm();
      sound.playDiplomacy();
      sim.start();
      syncAll();
    };
    const restartGame = () => {
      sound.unlockAndStartBgm();
      sound.playClick();
      sim.start();
      syncAll();
    };
    const hud = new HudController({
      onStart: startGame,
      onRestart: restartGame,
      onAction: triggerAction,
      onToggleMute: () => {
        sound.unlockAndStartBgm();
        return sound.toggleMute();
      }
    });
    const mapScene = new MapScene({
      getSnapshot: () => sim.getSnapshot(),
      drainEvents: () => {
        if (pendingVisualEvents.length === 0) return [];
        const out = pendingVisualEvents;
        pendingVisualEvents = [];
        return out;
      },
      onStep: (dt) => {
        sim.step(dt);
        syncAll();
      },
      onSelectNode: selectNode,
      onReady: () => {
        audioPreloadPromise.finally(() => {
          hud.setReady(sound.isMuted());
          syncAll();
        });
      }
    });
    sceneRef = mapScene;
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0b111e",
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
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      const snap = sim.getSnapshot();
      if (snap.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        startGame();
        return;
      }
      if (snap.screen !== "playing") return;
      const key = e.key.toLowerCase();
      const keyMap = {
        "1": "bornholmer",
        "2": "charlie",
        "3": "oberbaum",
        "4": "warsaw",
        "5": "budapest",
        "6": "prague",
        "7": "leipzig"
      };
      if (keyMap[key]) {
        selectNode(keyMap[key]);
        return;
      }
      if (key === "m") {
        sound.toggleMute();
        return;
      }
      if (isCityId(snap.selectedNode)) {
        if (key === "q") triggerAction("coordinate_march");
        else if (key === "w" || key === "e" || key === " ") triggerAction("spark_breakthrough");
      } else if (isCheckpointId(snap.selectedNode)) {
        if (key === "q") triggerAction("reroute_marchers");
        else if (key === "e" || key === "w" || key === " ") triggerAction("diplomatic_gesture");
      }
    });
    window.game = {
      state: sim.getSnapshot(),
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        syncAll();
        sceneRef?.syncVisuals(dt);
      },
      pause() {
        sceneRef?.setPaused(true);
      },
      resume() {
        sceneRef?.setPaused(false);
      },
      startGame,
      restartGame,
      selectNode,
      triggerAction
    };
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXBFc01tZy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvY2FtcGFpZ24udHMiLCAiLi4vc3JjL3N5c3RlbXMvc2ltdWxhdGlvbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3VpL2h1ZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBpc0NoZWNrcG9pbnRJZCwgaXNDaXR5SWQsIFRyYW5zaXRpb25TaW11bGF0aW9uIH0gZnJvbSAnLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQWN0aW9uSWQsIE5vZGVJZCwgU2ltRmVlZGJhY2tFdmVudCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvaHVkJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGNsZWFubHkgaWYgZm9udHMgcHJvbWlzZSByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFRyYW5zaXRpb25TaW11bGF0aW9uKCk7XG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuICBjb25zdCBhdWRpb1ByZWxvYWRQcm9taXNlID0gc291bmQucHJlbG9hZCgpO1xuXG4gIGxldCBzY2VuZVJlZjogTWFwU2NlbmUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdWaXN1YWxFdmVudHM6IFNpbUZlZWRiYWNrRXZlbnRbXSA9IFtdO1xuXG4gIGNvbnN0IGhhbmRsZUV2ZW50c0F1ZGlvQW5kUXVldWUgPSAoKTogdm9pZCA9PiB7XG4gICAgY29uc3QgZXZlbnRzID0gc2ltLmRyYWluRXZlbnRzKCk7XG4gICAgZm9yIChjb25zdCBldiBvZiBldmVudHMpIHtcbiAgICAgIHBlbmRpbmdWaXN1YWxFdmVudHMucHVzaChldik7XG4gICAgICBzd2l0Y2ggKGV2LnR5cGUpIHtcbiAgICAgICAgY2FzZSAnbWFyY2gnOlxuICAgICAgICAgIHNvdW5kLnBsYXlNYXJjaCgpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdicmVha3Rocm91Z2gnOlxuICAgICAgICBjYXNlICdkaXBsb21hY3knOlxuICAgICAgICAgIHNvdW5kLnBsYXlEaXBsb21hY3koKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAncmVyb3V0ZSc6XG4gICAgICAgICAgc291bmQucGxheVJlcm91dGUoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnZnJlZXplJzpcbiAgICAgICAgY2FzZSAnc3RhbGwnOlxuICAgICAgICAgIHNvdW5kLnBsYXlGcmVlemUoKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnZ2F0ZV9vcGVuJzpcbiAgICAgICAgY2FzZSAnd2luJzpcbiAgICAgICAgICBzb3VuZC5wbGF5T3BlbigpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICBjb25zdCBzeW5jQWxsID0gKCk6IHZvaWQgPT4ge1xuICAgIGhhbmRsZUV2ZW50c0F1ZGlvQW5kUXVldWUoKTtcbiAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgaHVkLnJlbmRlcihzbmFwKTtcbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlID0gc25hcDtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgdHJpZ2dlckFjdGlvbiA9IChhY3Rpb246IEFjdGlvbklkKTogYm9vbGVhbiA9PiB7XG4gICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBjb25zdCBvayA9IHNpbS50cmlnZ2VyQWN0aW9uKGFjdGlvbik7XG4gICAgaWYgKG9rKSB7XG4gICAgICBzeW5jQWxsKCk7XG4gICAgfVxuICAgIHJldHVybiBvaztcbiAgfTtcblxuICBjb25zdCBzZWxlY3ROb2RlID0gKGlkOiBOb2RlSWQpOiB2b2lkID0+IHtcbiAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgIHNpbS5zZWxlY3ROb2RlKGlkKTtcbiAgICBzeW5jQWxsKCk7XG4gIH07XG5cbiAgY29uc3Qgc3RhcnRHYW1lID0gKCk6IHZvaWQgPT4ge1xuICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgc291bmQucGxheURpcGxvbWFjeSgpO1xuICAgIHNpbS5zdGFydCgpO1xuICAgIHN5bmNBbGwoKTtcbiAgfTtcblxuICBjb25zdCByZXN0YXJ0R2FtZSA9ICgpOiB2b2lkID0+IHtcbiAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHNvdW5kLnBsYXlDbGljaygpO1xuICAgIHNpbS5zdGFydCgpO1xuICAgIHN5bmNBbGwoKTtcbiAgfTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcih7XG4gICAgb25TdGFydDogc3RhcnRHYW1lLFxuICAgIG9uUmVzdGFydDogcmVzdGFydEdhbWUsXG4gICAgb25BY3Rpb246IHRyaWdnZXJBY3Rpb24sXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgcmV0dXJuIHNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICB9LFxuICB9KTtcblxuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSh7XG4gICAgZ2V0U25hcHNob3Q6ICgpID0+IHNpbS5nZXRTbmFwc2hvdCgpLFxuICAgIGRyYWluRXZlbnRzOiAoKSA9PiB7XG4gICAgICBpZiAocGVuZGluZ1Zpc3VhbEV2ZW50cy5sZW5ndGggPT09IDApIHJldHVybiBbXTtcbiAgICAgIGNvbnN0IG91dCA9IHBlbmRpbmdWaXN1YWxFdmVudHM7XG4gICAgICBwZW5kaW5nVmlzdWFsRXZlbnRzID0gW107XG4gICAgICByZXR1cm4gb3V0O1xuICAgIH0sXG4gICAgb25TdGVwOiAoZHQpID0+IHtcbiAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIHN5bmNBbGwoKTtcbiAgICB9LFxuICAgIG9uU2VsZWN0Tm9kZTogc2VsZWN0Tm9kZSxcbiAgICBvblJlYWR5OiAoKSA9PiB7XG4gICAgICBhdWRpb1ByZWxvYWRQcm9taXNlLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICBodWQuc2V0UmVhZHkoc291bmQuaXNNdXRlZCgpKTtcbiAgICAgICAgc3luY0FsbCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgfSk7XG4gIHNjZW5lUmVmID0gbWFwU2NlbmU7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGIxMTFlJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIHBsYXllcnNcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICBzdGFydEdhbWUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGNvbnN0IGtleSA9IGUua2V5LnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3Qga2V5TWFwOiBSZWNvcmQ8c3RyaW5nLCBOb2RlSWQ+ID0ge1xuICAgICAgJzEnOiAnYm9ybmhvbG1lcicsXG4gICAgICAnMic6ICdjaGFybGllJyxcbiAgICAgICczJzogJ29iZXJiYXVtJyxcbiAgICAgICc0JzogJ3dhcnNhdycsXG4gICAgICAnNSc6ICdidWRhcGVzdCcsXG4gICAgICAnNic6ICdwcmFndWUnLFxuICAgICAgJzcnOiAnbGVpcHppZycsXG4gICAgfTtcbiAgICBpZiAoa2V5TWFwW2tleV0pIHtcbiAgICAgIHNlbGVjdE5vZGUoa2V5TWFwW2tleV0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChrZXkgPT09ICdtJykge1xuICAgICAgc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChpc0NpdHlJZChzbmFwLnNlbGVjdGVkTm9kZSkpIHtcbiAgICAgIGlmIChrZXkgPT09ICdxJykgdHJpZ2dlckFjdGlvbignY29vcmRpbmF0ZV9tYXJjaCcpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAndycgfHwga2V5ID09PSAnZScgfHwga2V5ID09PSAnICcpIHRyaWdnZXJBY3Rpb24oJ3NwYXJrX2JyZWFrdGhyb3VnaCcpO1xuICAgIH0gZWxzZSBpZiAoaXNDaGVja3BvaW50SWQoc25hcC5zZWxlY3RlZE5vZGUpKSB7XG4gICAgICBpZiAoa2V5ID09PSAncScpIHRyaWdnZXJBY3Rpb24oJ3Jlcm91dGVfbWFyY2hlcnMnKTtcbiAgICAgIGVsc2UgaWYgKGtleSA9PT0gJ2UnIHx8IGtleSA9PT0gJ3cnIHx8IGtleSA9PT0gJyAnKSB0cmlnZ2VyQWN0aW9uKCdkaXBsb21hdGljX2dlc3R1cmUnKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGYtaW5zcGVjdCAvIHBmLXBsYXl0ZXN0XG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiBzaW0uZ2V0U25hcHNob3QoKSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICBzeW5jQWxsKCk7XG4gICAgICBzY2VuZVJlZj8uc3luY1Zpc3VhbHMoZHQpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzY2VuZVJlZj8uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2NlbmVSZWY/LnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUsXG4gICAgcmVzdGFydEdhbWUsXG4gICAgc2VsZWN0Tm9kZSxcbiAgICB0cmlnZ2VyQWN0aW9uLFxuICB9O1xufVxuXG5ib290c3RyYXAoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBDSEVDS1BPSU5UX0NPTkZJR1MsXG4gIENJVFlfQ09ORklHUyxcbiAgRE9NSU5PX1JPVVRFUyxcbiAgV0FMTF9YLFxuICBXT1JMRF9IRUlHSFQsXG4gIFdPUkxEX1dJRFRILFxufSBmcm9tICcuLi9kYXRhL2NhbXBhaWduJztcbmltcG9ydCB7IGlzQ2hlY2twb2ludElkLCBpc0NpdHlJZCB9IGZyb20gJy4uL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBDaGVja3BvaW50SWQsIENpdHlJZCwgR2FtZVNuYXBzaG90LCBOb2RlSWQsIFNpbUZlZWRiYWNrRXZlbnQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgaWQ6IE5vZGVJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgc3RhdHVzUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgc2VsZWN0UmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdWJMYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGJhc2VTY2FsZTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE1hcFNjZW5lSG9va3Mge1xuICBnZXRTbmFwc2hvdDogKCkgPT4gR2FtZVNuYXBzaG90O1xuICBkcmFpbkV2ZW50czogKCkgPT4gU2ltRmVlZGJhY2tFdmVudFtdO1xuICBvblN0ZXA6IChkdDogbnVtYmVyKSA9PiB2b2lkO1xuICBvblNlbGVjdE5vZGU6IChpZDogTm9kZUlkKSA9PiB2b2lkO1xuICBvblJlYWR5OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGhvb2tzITogTWFwU2NlbmVIb29rcztcbiAgcHJpdmF0ZSBtYXBCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBkYXduT3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgd2FsbENvcnJpZG9yR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgd2FsbFNlZ21lbnRzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIHJvdXRlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbm9kZVZpc3VhbHMgPSBuZXcgTWFwPE5vZGVJZCwgTm9kZVZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBtYXJjaFBvb2w6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgZW1iZXJQb29sOiB7IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYzsgdng6IG51bWJlcjsgdnk6IG51bWJlcjsgbGlmZTogbnVtYmVyIH1bXSA9IFtdO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIG9uUmVzaXplQm91bmQhOiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoaG9va3M6IE1hcFNjZW5lSG9va3MpIHtcbiAgICBzdXBlcignTWFwU2NlbmUnKTtcbiAgICB0aGlzLmhvb2tzID0gaG9va3M7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWFwX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9tYXBfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaXR5X2h1YicsICdhc3NldHMvc3ByaXRlcy9jaXR5X2h1Yi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NoZWNrcG9pbnRfZ2F0ZScsICdhc3NldHMvc3ByaXRlcy9jaGVja3BvaW50X2dhdGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaGVja3BvaW50X29wZW4nLCAnYXNzZXRzL3Nwcml0ZXMvY2hlY2twb2ludF9vcGVuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FuZGxlX3ZpZ2lsJywgJ2Fzc2V0cy9zcHJpdGVzL2NhbmRsZV92aWdpbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dhbGxfc2VnbWVudCcsICdhc3NldHMvc3ByaXRlcy93YWxsX3NlZ21lbnQucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ub2RlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMud2FsbFNlZ21lbnRzID0gW107XG4gICAgdGhpcy5tYXJjaFBvb2wgPSBbXTtcbiAgICB0aGlzLmVtYmVyUG9vbCA9IFtdO1xuXG4gICAgLy8gMS4gU3R5bGl6ZWQgQ2VudHJhbC9FYXN0ZXJuIEV1cm9wZWFuIG1hcCBiYWNrZHJvcFxuICAgIHRoaXMubWFwQmcgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XSURUSCAqIDAuNSwgV09STERfSEVJR0hUICogMC41LCAnbWFwX2JnJyk7XG4gICAgdGhpcy5tYXBCZy5zZXREaXNwbGF5U2l6ZShXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcbiAgICB0aGlzLm1hcEJnLnNldFRpbnQoMHg5ZmIyY2MpO1xuICAgIHRoaXMubWFwQmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBBdG1vc3BoZXJpYyBuaWdodC10by1kYXduIHNreSBicmlnaHRlbmluZyBvdmVybGF5IChBREQgYmxlbmQgZ2xvd3Mgd2FybSBhcyBtb21lbnR1bSByaXNlcylcbiAgICB0aGlzLmRhd25PdmVybGF5ID0gdGhpcy5hZGQucmVjdGFuZ2xlKFxuICAgICAgV09STERfV0lEVEggKiAwLjUsXG4gICAgICBXT1JMRF9IRUlHSFQgKiAwLjUsXG4gICAgICBXT1JMRF9XSURUSCAqIDEuNCxcbiAgICAgIFdPUkxEX0hFSUdIVCAqIDEuNCxcbiAgICAgIDB4ZmZiODVjLFxuICAgICAgMFxuICAgICk7XG4gICAgdGhpcy5kYXduT3ZlcmxheS5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICB0aGlzLmRhd25PdmVybGF5LnNldERlcHRoKDEpO1xuXG4gICAgLy8gMy4gQmVybGluIFdhbGwgY29ycmlkb3IgZnJhbWluZyAmIGdvbGRlbiBkYXduIHJpZnQgYmVoaW5kIHRoZSB3YWxsXG4gICAgdGhpcy53YWxsQ29ycmlkb3JHbG93ID0gdGhpcy5hZGQucmVjdGFuZ2xlKFdBTExfWCwgV09STERfSEVJR0hUICogMC40OSwgNDQsIDQ2MCwgMHhmZmQyN2QsIDAuMDYpO1xuICAgIHRoaXMud2FsbENvcnJpZG9yR2xvdy5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICB0aGlzLndhbGxDb3JyaWRvckdsb3cuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBTdWJ0bGUgc2VjdG9yIGhlYWRlcnMgb24gbWFwIChXRVNUIEJFUkxJTiB8IEJFUkxJTiBXQUxMIHwgRUFTVEVSTiBCTE9DKVxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dChXQUxMX1ggLSAxNTUsIDEwMCwgJ1dFU1QgQkVSTElOJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBjb2xvcjogJyM4ZWM3ZTgnLFxuICAgICAgICBsZXR0ZXJTcGFjaW5nOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldEFscGhhKDAuNzUpXG4gICAgICAuc2V0RGVwdGgoNCk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoV0FMTF9YLCAxMDAsICdCRVJMSU4gV0FMTCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDk4YScsXG4gICAgICAgIHN0cm9rZTogJyMwYjExMWUnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNCk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoNzI1LCAxMDAsICdFQVNURVJOIEVVUk9QRUFOIERPTUlOTyBDT1JSSURPUicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgY29sb3I6ICcjZDljNDljJyxcbiAgICAgICAgbGV0dGVyU3BhY2luZzogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRBbHBoYSgwLjcyKVxuICAgICAgLnNldERlcHRoKDQpO1xuXG4gICAgLy8gNC4gQ29uY3JldGUgQmVybGluIFdhbGwgc2VnbWVudHMgcnVubmluZyB2ZXJ0aWNhbGx5IGJldHdlZW4gY2hlY2twb2ludHNcbiAgICBjb25zdCB3YWxsWXMgPSBbMTU0LCAyODcsIDQzNywgNTY4XTtcbiAgICBmb3IgKGNvbnN0IHd5IG9mIHdhbGxZcykge1xuICAgICAgY29uc3Qgc2VnID0gdGhpcy5hZGQuaW1hZ2UoV0FMTF9YLCB3eSwgJ3dhbGxfc2VnbWVudCcpO1xuICAgICAgc2VnLnNldFNjYWxlKDAuMzIpO1xuICAgICAgc2VnLnNldERlcHRoKDMpO1xuICAgICAgdGhpcy53YWxsU2VnbWVudHMucHVzaChzZWcpO1xuICAgIH1cblxuICAgIC8vIDUuIER5bmFtaWMgZG9taW5vIHJvdXRlIGxpbmVzIGxheWVyXG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3Muc2V0RGVwdGgoNCk7XG5cbiAgICAvLyA2LiBDcmVhdGUgQ2l0eSBIdWIgbm9kZXNcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBDSVRZX0NPTkZJR1MpIHtcbiAgICAgIHRoaXMuY3JlYXRlTm9kZVZpc3VhbChjZmcuaWQsIGNmZy5uYW1lLCBjZmcueCwgY2ZnLnksICdjaXR5X2h1YicsIDAuMzQsIDApO1xuICAgIH1cblxuICAgIC8vIDcuIENyZWF0ZSBCZXJsaW4gQ2hlY2twb2ludCBub2RlcyAocm90YXRlZCA5MFx1MDBCMCBzbyByb2FkIHJ1bnMgRWFzdC1XZXN0IGFjcm9zcyB2ZXJ0aWNhbCB3YWxsKVxuICAgIGZvciAoY29uc3QgY2ZnIG9mIENIRUNLUE9JTlRfQ09ORklHUykge1xuICAgICAgdGhpcy5jcmVhdGVOb2RlVmlzdWFsKGNmZy5pZCwgY2ZnLnNob3J0TmFtZSwgY2ZnLngsIGNmZy55LCAnY2hlY2twb2ludF9nYXRlJywgMC4zNCwgTWF0aC5QSSAqIDAuNSk7XG4gICAgfVxuXG4gICAgLy8gOC4gQW1iaWVudCByaXNpbmcgY2FuZGxlbGlnaHQgZW1iZXJzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNDsgaSsrKSB7XG4gICAgICBjb25zdCBlbWJlciA9IHRoaXMuYWRkLmNpcmNsZShcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigxMjAsIFdPUkxEX1dJRFRIIC0gMTIwKSxcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigxMjAsIFdPUkxEX0hFSUdIVCAtIDEyMCksXG4gICAgICAgIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxLjYsIDMuMiksXG4gICAgICAgIDB4ZmZkMjdhLFxuICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4xMiwgMC40NSlcbiAgICAgICk7XG4gICAgICBlbWJlci5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICAgIGVtYmVyLnNldERlcHRoKDExKTtcbiAgICAgIHRoaXMuZW1iZXJQb29sLnB1c2goe1xuICAgICAgICBzcHJpdGU6IGVtYmVyLFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC04LCA4KSxcbiAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMTgsIC03KSxcbiAgICAgICAgbGlmZTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIDEpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMub25SZXNpemVCb3VuZCA9ICgpID0+IHRoaXMudXBkYXRlQ2FtZXJhRnJhbWluZygpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICB9KTtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUZyYW1pbmcoKTtcblxuICAgIHRoaXMuaG9va3Mub25SZWFkeSgpO1xuICB9XG5cbiAgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUZyYW1pbmcoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzPy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgdncgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgaWYgKHZ3IDw9IDAgfHwgdmggPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gRml0IHZpcnR1YWwgMTI4MHg3MjAgbWFwIGNsZWFubHkgd2hpbGUgbGVhdmluZyBjb21mb3J0YWJsZSBicmVhdGhpbmcgcm9vbSBmb3IgSFVEXG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWluKHZ3IC8gV09STERfV0lEVEgsIHZoIC8gV09STERfSEVJR0hUKTtcbiAgICBjYW0uc2V0Wm9vbShNYXRoLm1heCgwLjM1LCB6b29tKSk7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIICogMC41LCBXT1JMRF9IRUlHSFQgKiAwLjUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVOb2RlVmlzdWFsKFxuICAgIGlkOiBOb2RlSWQsXG4gICAgdGl0bGU6IHN0cmluZyxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHRleHR1cmU6IHN0cmluZyxcbiAgICBiYXNlU2NhbGU6IG51bWJlcixcbiAgICByb3RhdGlvbjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KTtcbiAgICBjb250YWluZXIuc2V0RGVwdGgoNyk7XG5cbiAgICBjb25zdCBoYWxvID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDUyLCAweGY2Yjk1YywgMC4xNik7XG4gICAgaGFsby5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcblxuICAgIGNvbnN0IHN0YXR1c1JpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgNDYsIDB4MDAwMDAwLCAwKTtcbiAgICBzdGF0dXNSaW5nLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmNmI5NWMsIDAuNzUpO1xuXG4gICAgY29uc3Qgc2VsZWN0UmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA1NCwgMHgwMDAwMDAsIDApO1xuICAgIHNlbGVjdFJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHg3MmM4ZTgsIDAuOTUpO1xuICAgIHNlbGVjdFJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCB0ZXh0dXJlKTtcbiAgICBzcHJpdGUuc2V0U2NhbGUoYmFzZVNjYWxlKTtcbiAgICBzcHJpdGUuc2V0Um90YXRpb24ocm90YXRpb24pO1xuXG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgNTIsIHRpdGxlLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2Y3ZjFlMScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTEsIDE3LCAzMCwgMC44MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMCk7XG5cbiAgICBjb25zdCBzdWJMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtNTYsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmQ5OGEnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDExLCAxNywgMzAsIDAuODUpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpO1xuXG4gICAgY29udGFpbmVyLmFkZChbaGFsbywgc3RhdHVzUmluZywgc2VsZWN0UmluZywgc3ByaXRlLCBsYWJlbCwgc3ViTGFiZWxdKTtcblxuICAgIC8vIEdlbmVyb3VzIGhpdCBhcmVhIGZvciBjb21mb3J0YWJsZSBtb3VzZSAmIHBob25lIHRhcHBpbmdcbiAgICBjb25zdCBoaXRDaXJjbGUgPSBuZXcgUGhhc2VyLkdlb20uQ2lyY2xlKDAsIDAsIDU2KTtcbiAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoaGl0Q2lyY2xlLCBQaGFzZXIuR2VvbS5DaXJjbGUuQ29udGFpbnMpO1xuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmhvb2tzLm9uU2VsZWN0Tm9kZShpZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm5vZGVWaXN1YWxzLnNldChpZCwge1xuICAgICAgaWQsXG4gICAgICBjb250YWluZXIsXG4gICAgICBzcHJpdGUsXG4gICAgICBoYWxvLFxuICAgICAgc3RhdHVzUmluZyxcbiAgICAgIHNlbGVjdFJpbmcsXG4gICAgICBsYWJlbCxcbiAgICAgIHN1YkxhYmVsLFxuICAgICAgYmFzZVNjYWxlLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXROb2RlQ29vcmRzKGlkOiBOb2RlSWQsIHNuYXA6IEdhbWVTbmFwc2hvdCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgaWYgKGlzQ2l0eUlkKGlkKSkge1xuICAgICAgY29uc3QgYyA9IHNuYXAuY2l0aWVzW2lkXTtcbiAgICAgIHJldHVybiB7IHg6IGMueCwgeTogYy55IH07XG4gICAgfVxuICAgIGNvbnN0IGNwID0gc25hcC5jaGVja3BvaW50c1tpZF07XG4gICAgcmV0dXJuIHsgeDogY3AueCwgeTogY3AueSB9O1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgaWYgKCF0aGlzLnBhdXNlZCkge1xuICAgICAgdGhpcy5ob29rcy5vblN0ZXAoZHQpO1xuICAgIH1cbiAgICB0aGlzLnN5bmNWaXN1YWxzKGR0KTtcbiAgfVxuXG4gIHN5bmNWaXN1YWxzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5ob29rcy5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IGV2ZW50cyA9IHRoaXMuaG9va3MuZHJhaW5FdmVudHMoKTtcbiAgICBjb25zdCB0ID0gc25hcC5lbGFwc2VkO1xuXG4gICAgLy8gMS4gQXRtb3NwaGVyaWMgYnJpZ2h0ZW5pbmcgc2t5IGFzIHBlYWNlZnVsIG1vbWVudHVtIGdyb3dzXG4gICAgY29uc3QgbW9tTm9ybSA9IHNuYXAubW9tZW50dW0gLyAxMDA7XG4gICAgdGhpcy5kYXduT3ZlcmxheS5zZXRBbHBoYSgwLjAzICsgbW9tTm9ybSAqIDAuMjQpO1xuICAgIHRoaXMud2FsbENvcnJpZG9yR2xvdy5zZXRBbHBoYSgwLjA2ICsgbW9tTm9ybSAqIDAuMjIgKyAoc25hcC5nYXRlc09wZW5lZCAvIDMpICogMC4xNik7XG4gICAgdGhpcy53YWxsQ29ycmlkb3JHbG93LndpZHRoID0gNDQgKyBtb21Ob3JtICogOTAgKyBzbmFwLmdhdGVzT3BlbmVkICogMjQ7XG5cbiAgICAvLyBUaW50IG1hcCBnZW50bHkgZnJvbSBjb29sIHR3aWxpZ2h0IHNsYXRlIHRvIHdhcm1lciBnb2xkZW4gYXV0dW1uIGRhd25cbiAgICBjb25zdCByID0gTWF0aC5yb3VuZCgxNTAgKyBtb21Ob3JtICogOTUpO1xuICAgIGNvbnN0IGcgPSBNYXRoLnJvdW5kKDE3MCArIG1vbU5vcm0gKiA3Mik7XG4gICAgY29uc3QgYiA9IE1hdGgucm91bmQoMTk4ICsgbW9tTm9ybSAqIDMwKTtcbiAgICB0aGlzLm1hcEJnLnNldFRpbnQoKHIgPDwgMTYpIHwgKGcgPDwgOCkgfCBiKTtcblxuICAgIC8vIFBhcnQgY29uY3JldGUgQmVybGluIFdhbGwgc2VnbWVudHMgc2xpZ2h0bHkgYXMgZ2F0ZXMgb3BlblxuICAgIGNvbnN0IG9wZW5SYXRpbyA9IHNuYXAuZ2F0ZXNPcGVuZWQgLyAzO1xuICAgIHRoaXMud2FsbFNlZ21lbnRzLmZvckVhY2goKHNlZywgaWR4KSA9PiB7XG4gICAgICBzZWcuc2V0QWxwaGEoTWF0aC5tYXgoMC4yMiwgMSAtIG9wZW5SYXRpbyAqIDAuNzIpKTtcbiAgICAgIGNvbnN0IGRyaWZ0ID0gKGlkeCAlIDIgPT09IDAgPyAtMSA6IDEpICogb3BlblJhdGlvICogMTQ7XG4gICAgICBzZWcueCA9IFdBTExfWCArIGRyaWZ0O1xuICAgIH0pO1xuXG4gICAgLy8gMi4gUmVuZGVyIGdsb3dpbmcgZG9taW5vIHJvdXRlc1xuICAgIHRoaXMucm91dGVHcmFwaGljcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgZWRnZSBvZiBET01JTk9fUk9VVEVTKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5nZXROb2RlQ29vcmRzKGVkZ2UuZnJvbSwgc25hcCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5nZXROb2RlQ29vcmRzKGVkZ2UudG8sIHNuYXApO1xuICAgICAgY29uc3QgbWlkWCA9IChhLnggKyBiLngpICogMC41O1xuICAgICAgY29uc3QgbWlkWSA9IChhLnkgKyBiLnkpICogMC41IC0gMjY7XG5cbiAgICAgIC8vIFNvZnQgb3V0ZXIgZ2xvdyBsaW5lXG4gICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZVN0eWxlKDUsIDB4ZjZiOTVjLCAwLjEgKyBtb21Ob3JtICogMC4xNCk7XG4gICAgICB0aGlzLmRyYXdRdWFkQ3VydmUoYS54LCBhLnksIG1pZFgsIG1pZFksIGIueCwgYi55KTtcblxuICAgICAgLy8gQ29yZSByb3V0ZSBsaW5lXG4gICAgICB0aGlzLnJvdXRlR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4ZmZkOThhLCAwLjM0ICsgbW9tTm9ybSAqIDAuMyk7XG4gICAgICB0aGlzLmRyYXdRdWFkQ3VydmUoYS54LCBhLnksIG1pZFgsIG1pZFksIGIueCwgYi55KTtcbiAgICB9XG5cbiAgICAvLyAzLiBVcGRhdGUgQ2l0eSAmIENoZWNrcG9pbnQgbm9kZSB2aXN1YWxzXG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5ub2RlVmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzbmFwLnNlbGVjdGVkTm9kZSA9PT0gaWQgJiYgc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICAgIHZpcy5zZWxlY3RSaW5nLnNldFZpc2libGUoaXNTZWxlY3RlZCk7XG4gICAgICBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgICB2aXMuc2VsZWN0UmluZy5zZXRTY2FsZSgxICsgTWF0aC5zaW4odCAqIDUpICogMC4wNSk7XG4gICAgICB9XG5cbiAgICAgIGlmIChpc0NpdHlJZChpZCkpIHtcbiAgICAgICAgY29uc3QgYyA9IHNuYXAuY2l0aWVzW2lkXTtcbiAgICAgICAgY29uc3QgZ2xvd1NjYWxlID0gMC44NSArIChjLnByZXNzdXJlIC8gMTAwKSAqIDAuNTUgKyBNYXRoLnNpbih0ICogMi41ICsgYy54KSAqIDAuMDggKyBjLnB1bHNlICogMC4zO1xuICAgICAgICB2aXMuaGFsby5zZXRTY2FsZShnbG93U2NhbGUpO1xuICAgICAgICB2aXMuaGFsby5zZXRGaWxsU3R5bGUoYy5zdGFsbGVkID8gMHhlZjViNWIgOiAweGY2Yjk1YywgYy5zdGFsbGVkID8gMC4yNCA6IDAuMTYgKyAoYy5wcmVzc3VyZSAvIDEwMCkgKiAwLjIpO1xuXG4gICAgICAgIHZpcy5zdGF0dXNSaW5nLnNldFN0cm9rZVN0eWxlKFxuICAgICAgICAgIGMuc3RhbGxlZCA/IDMuNSA6IDIsXG4gICAgICAgICAgYy5zdGFsbGVkID8gMHhmNmI5NWMgOiAweDcyYzhlOCxcbiAgICAgICAgICBjLnN0YWxsZWQgPyAwLjY1ICsgTWF0aC5zaW4odCAqIDcpICogMC4zIDogMC40NVxuICAgICAgICApO1xuICAgICAgICB2aXMuc3ByaXRlLnNldFNjYWxlKHZpcy5iYXNlU2NhbGUgKiAoMSArIGMucHVsc2UgKiAwLjEyKSk7XG5cbiAgICAgICAgaWYgKGMuc3RhbGxlZCkge1xuICAgICAgICAgIHZpcy5zdWJMYWJlbC5zZXRUZXh0KCdTVEFMTEVEJyk7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldENvbG9yKCcjZmZkOThhJyk7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldFRleHQoYCR7TWF0aC5yb3VuZChjLnByZXNzdXJlKX0lYCk7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldENvbG9yKCcjYTllM2ZmJyk7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldFZpc2libGUoc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoaXNDaGVja3BvaW50SWQoaWQpKSB7XG4gICAgICAgIGNvbnN0IGNwID0gc25hcC5jaGVja3BvaW50c1tpZF07XG4gICAgICAgIGNvbnN0IGRlc2lyZWRUZXggPSBjcC5vcGVuZWQgPyAnY2hlY2twb2ludF9vcGVuJyA6ICdjaGVja3BvaW50X2dhdGUnO1xuICAgICAgICBpZiAodmlzLnNwcml0ZS50ZXh0dXJlLmtleSAhPT0gZGVzaXJlZFRleCkge1xuICAgICAgICAgIHZpcy5zcHJpdGUuc2V0VGV4dHVyZShkZXNpcmVkVGV4KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHB1bHNlT3NjID0gTWF0aC5zaW4odCAqIChjcC5mcm96ZW4gPyA5IDogMykgKyBjcC55KSAqIDAuMTtcbiAgICAgICAgdmlzLmhhbG8uc2V0U2NhbGUoMC45ICsgKGNwLnF1ZXVlIC8gMTAwKSAqIDAuNSArIHB1bHNlT3NjICsgY3AucHVsc2UgKiAwLjM1KTtcblxuICAgICAgICBpZiAoY3Aub3BlbmVkKSB7XG4gICAgICAgICAgdmlzLmhhbG8uc2V0RmlsbFN0eWxlKDB4ZmZlMDhhLCAwLjM4KTtcbiAgICAgICAgICB2aXMuc3RhdHVzUmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGZmZTA4YSwgMC45KTtcbiAgICAgICAgICB2aXMuc3ViTGFiZWwuc2V0VGV4dCgnT1BFTicpO1xuICAgICAgICAgIHZpcy5zdWJMYWJlbC5zZXRDb2xvcignI2ZmZjBiNScpO1xuICAgICAgICAgIHZpcy5zdWJMYWJlbC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB9IGVsc2UgaWYgKGNwLmZyb3plbikge1xuICAgICAgICAgIHZpcy5oYWxvLnNldEZpbGxTdHlsZSgweGVmNWI1YiwgMC4zOCk7XG4gICAgICAgICAgdmlzLnN0YXR1c1Jpbmcuc2V0U3Ryb2tlU3R5bGUoNCwgMHhlZjViNWIsIDAuNjUgKyBNYXRoLnNpbih0ICogMTApICogMC4zNSk7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldFRleHQoJ0ZST1pFTiEnKTtcbiAgICAgICAgICB2aXMuc3ViTGFiZWwuc2V0Q29sb3IoJyNmZmIzYjMnKTtcbiAgICAgICAgICB2aXMuc3ViTGFiZWwuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgfSBlbHNlIGlmIChjcC5xdWV1ZSA+IDc1KSB7XG4gICAgICAgICAgdmlzLmhhbG8uc2V0RmlsbFN0eWxlKDB4ZjZiOTVjLCAwLjMyKTtcbiAgICAgICAgICB2aXMuc3RhdHVzUmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGY2Yjk1YywgMC44NSk7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldFRleHQoYFFVRVVFICR7TWF0aC5yb3VuZChjcC5xdWV1ZSl9JWApO1xuICAgICAgICAgIHZpcy5zdWJMYWJlbC5zZXRDb2xvcignI2ZmZDk4YScpO1xuICAgICAgICAgIHZpcy5zdWJMYWJlbC5zZXRWaXNpYmxlKHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZpcy5oYWxvLnNldEZpbGxTdHlsZSgweGY2Yjk1YywgMC4xNCArIChjcC5xdWV1ZSAvIDEwMCkgKiAwLjE4KTtcbiAgICAgICAgICB2aXMuc3RhdHVzUmluZy5zZXRTdHJva2VTdHlsZSgyLCAweDVjZDY5YSwgMC41NSk7XG4gICAgICAgICAgdmlzLnN1YkxhYmVsLnNldFRleHQoYFE6JHtNYXRoLnJvdW5kKGNwLnF1ZXVlKX0lIFx1MDBCNyAke01hdGgucm91bmQoY3AucGVhY2VmdWxQcm9ncmVzcyl9JWApO1xuICAgICAgICAgIHZpcy5zdWJMYWJlbC5zZXRDb2xvcignI2M5ZjJkYycpO1xuICAgICAgICAgIHZpcy5zdWJMYWJlbC5zZXRWaXNpYmxlKHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuICAgICAgICB9XG5cbiAgICAgICAgdmlzLnNwcml0ZS5zZXRTY2FsZSh2aXMuYmFzZVNjYWxlICogKDEgKyBjcC5wdWxzZSAqIDAuMTQpKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBTeW5jIG1vdmluZyBjYW5kbGVsaWdodCBtYXJjaGVyIHRva2Vuc1xuICAgIHdoaWxlICh0aGlzLm1hcmNoUG9vbC5sZW5ndGggPCBzbmFwLm1hcmNoZXMubGVuZ3RoKSB7XG4gICAgICBjb25zdCB0b2tlbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjYW5kbGVfdmlnaWwnKTtcbiAgICAgIHRva2VuLnNldERlcHRoKDkpO1xuICAgICAgdGhpcy5tYXJjaFBvb2wucHVzaCh0b2tlbik7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5tYXJjaFBvb2wubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMubWFyY2hQb29sW2ldO1xuICAgICAgaWYgKGkgPCBzbmFwLm1hcmNoZXMubGVuZ3RoKSB7XG4gICAgICAgIGNvbnN0IG0gPSBzbmFwLm1hcmNoZXNbaV07XG4gICAgICAgIGNvbnN0IGEgPSB0aGlzLmdldE5vZGVDb29yZHMobS5mcm9tLCBzbmFwKTtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMuZ2V0Tm9kZUNvb3JkcyhtLnRvLCBzbmFwKTtcbiAgICAgICAgY29uc3QgbWlkWCA9IChhLnggKyBiLngpICogMC41O1xuICAgICAgICBjb25zdCBtaWRZID0gKGEueSArIGIueSkgKiAwLjUgLSAyNjtcbiAgICAgICAgY29uc3QgdSA9IG0ucHJvZ3Jlc3M7XG4gICAgICAgIGNvbnN0IGludiA9IDEgLSB1O1xuICAgICAgICBjb25zdCB4ID0gaW52ICogaW52ICogYS54ICsgMiAqIGludiAqIHUgKiBtaWRYICsgdSAqIHUgKiBiLng7XG4gICAgICAgIGNvbnN0IHkgPSBpbnYgKiBpbnYgKiBhLnkgKyAyICogaW52ICogdSAqIG1pZFkgKyB1ICogdSAqIGIueTtcbiAgICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKHgsIHkpO1xuICAgICAgICBzcHJpdGUuc2V0U2NhbGUobS5pc0JyZWFrdGhyb3VnaCA/IDAuMTkgOiAwLjE0KTtcbiAgICAgICAgc3ByaXRlLnNldEFscGhhKDAuOTUpO1xuICAgICAgICBzcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBGbG9hdGluZyB3YXJtIGNhbmRsZWxpZ2h0IGVtYmVyc1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVtYmVyUG9vbCkge1xuICAgICAgZS5zcHJpdGUueCArPSBlLnZ4ICogZHQ7XG4gICAgICBlLnNwcml0ZS55ICs9IGUudnkgKiBkdCAqICgxICsgbW9tTm9ybSAqIDAuOCk7XG4gICAgICBpZiAoZS5zcHJpdGUueSA8IDcwKSB7XG4gICAgICAgIGUuc3ByaXRlLnkgPSBXT1JMRF9IRUlHSFQgLSA4MDtcbiAgICAgICAgZS5zcHJpdGUueCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMTIwLCBXT1JMRF9XSURUSCAtIDEyMCk7XG4gICAgICB9XG4gICAgICBlLnNwcml0ZS5zZXRBbHBoYSgwLjE0ICsgbW9tTm9ybSAqIDAuMzIgKyBNYXRoLnNpbih0ICogMiArIGUuc3ByaXRlLngpICogMC4wOCk7XG4gICAgfVxuXG4gICAgLy8gNi4gRmxvYXRpbmcgZmVlZGJhY2sgY2FsbG91dHMgZm9yIHNpbXVsYXRpb24gZXZlbnRzXG4gICAgZm9yIChjb25zdCBldiBvZiBldmVudHMpIHtcbiAgICAgIGlmIChldi5ub2RlSWQgJiYgZXYubGFiZWwpIHtcbiAgICAgICAgY29uc3QgcG9zID0gdGhpcy5nZXROb2RlQ29vcmRzKGV2Lm5vZGVJZCwgc25hcCk7XG4gICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KHBvcy54LCBwb3MueSAtIDQyLCBldi5sYWJlbCwgZXYuY29sb3IgfHwgJyNmZmQ5OGEnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdRdWFkQ3VydmUoeDA6IG51bWJlciwgeTA6IG51bWJlciwgY3g6IG51bWJlciwgY3k6IG51bWJlciwgeDE6IG51bWJlciwgeTE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0ZXBzID0gMTY7XG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMucm91dGVHcmFwaGljcy5tb3ZlVG8oeDAsIHkwKTtcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8PSBzdGVwczsgaSsrKSB7XG4gICAgICBjb25zdCB1ID0gaSAvIHN0ZXBzO1xuICAgICAgY29uc3QgaW52ID0gMSAtIHU7XG4gICAgICBjb25zdCB4ID0gaW52ICogaW52ICogeDAgKyAyICogaW52ICogdSAqIGN4ICsgdSAqIHUgKiB4MTtcbiAgICAgIGNvbnN0IHkgPSBpbnYgKiBpbnYgKiB5MCArIDIgKiBpbnYgKiB1ICogY3kgKyB1ICogdSAqIHkxO1xuICAgICAgdGhpcy5yb3V0ZUdyYXBoaWNzLmxpbmVUbyh4LCB5KTtcbiAgICB9XG4gICAgdGhpcy5yb3V0ZUdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DYWxsb3V0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBtc2cgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMwYjExMWUnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IG1zZyxcbiAgICAgIHk6IHkgLSAzNCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEyMDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBtc2cuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ2hlY2twb2ludENvbmZpZywgQ2l0eUNvbmZpZywgTm9kZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSAxMjgwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDcyMDtcblxuLy8gQmVybGluIFdhbGwgdmVydGljYWwgYmFycmllciBjb3JyaWRvciAoc3R5bGVkIGluc2V0IG9uIG5vcnRod2VzdCBzaWRlIG9mIENlbnRyYWwgRXVyb3BlIG1hcClcbmV4cG9ydCBjb25zdCBXQUxMX1ggPSAyNzA7XG5cbmV4cG9ydCBjb25zdCBDSVRZX0NPTkZJR1M6IENpdHlDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnd2Fyc2F3JyxcbiAgICBuYW1lOiAnV2Fyc2F3JyxcbiAgICBzdWJ0aXRsZTogJ1NvbGlkYXJpdHkgJiBSb3VuZCBUYWJsZSBSZWZvcm1zJyxcbiAgICB4OiA5MjUsXG4gICAgeTogMTk1LFxuICAgIHRhcmdldHM6IFsnbGVpcHppZycsICdib3JuaG9sbWVyJ10sXG4gICAgaW5pdGlhbFByZXNzdXJlOiAzNixcbiAgICBob3RrZXk6ICc0JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYnVkYXBlc3QnLFxuICAgIG5hbWU6ICdCdWRhcGVzdCcsXG4gICAgc3VidGl0bGU6ICdJcm9uIEN1cnRhaW4gQm9yZGVyIE9wZW5pbmcnLFxuICAgIHg6IDg0NSxcbiAgICB5OiA0OTUsXG4gICAgdGFyZ2V0czogWydwcmFndWUnLCAnbGVpcHppZyddLFxuICAgIGluaXRpYWxQcmVzc3VyZTogNDIsXG4gICAgaG90a2V5OiAnNScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3ByYWd1ZScsXG4gICAgbmFtZTogJ1ByYWd1ZScsXG4gICAgc3VidGl0bGU6ICdDaXZpYyBGb3J1bSBDYW5kbGVsaWdodCBWaWdpbHMnLFxuICAgIHg6IDY0MCxcbiAgICB5OiA0MTUsXG4gICAgdGFyZ2V0czogWydsZWlwemlnJywgJ29iZXJiYXVtJ10sXG4gICAgaW5pdGlhbFByZXNzdXJlOiAyOCxcbiAgICBob3RrZXk6ICc2JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVpcHppZycsXG4gICAgbmFtZTogJ0xlaXB6aWcnLFxuICAgIHN1YnRpdGxlOiAnTW9uZGF5IFBlYWNlZnVsIERlbW9uc3RyYXRpb25zJyxcbiAgICB4OiA1MjUsXG4gICAgeTogMjU1LFxuICAgIHRhcmdldHM6IFsnYm9ybmhvbG1lcicsICdjaGFybGllJywgJ29iZXJiYXVtJ10sXG4gICAgaW5pdGlhbFByZXNzdXJlOiA0OCxcbiAgICBob3RrZXk6ICc3JyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDSEVDS1BPSU5UX0NPTkZJR1M6IENoZWNrcG9pbnRDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnYm9ybmhvbG1lcicsXG4gICAgbmFtZTogJ0Jvcm5ob2xtZXIgU3RyLicsXG4gICAgc2hvcnROYW1lOiAnQm9ybmhvbG1lcicsXG4gICAgc3VidGl0bGU6ICdOb3J0aGVybiBCZXJsaW4gQ3Jvc3NpbmcnLFxuICAgIHg6IFdBTExfWCxcbiAgICB5OiAyMTIsXG4gICAgb3BlblRocmVzaG9sZDogMTAwLFxuICAgIGhvdGtleTogJzEnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaGFybGllJyxcbiAgICBuYW1lOiAnQ2hlY2twb2ludCBDaGFybGllJyxcbiAgICBzaG9ydE5hbWU6ICdDaGFybGllJyxcbiAgICBzdWJ0aXRsZTogJ0NlbnRyYWwgQWxsaWVkIENyb3NzaW5nJyxcbiAgICB4OiBXQUxMX1gsXG4gICAgeTogMzYyLFxuICAgIG9wZW5UaHJlc2hvbGQ6IDEwMCxcbiAgICBob3RrZXk6ICcyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnb2JlcmJhdW0nLFxuICAgIG5hbWU6ICdPYmVyYmF1bSBCcmlkZ2UnLFxuICAgIHNob3J0TmFtZTogJ09iZXJiYXVtJyxcbiAgICBzdWJ0aXRsZTogJ1NwcmVlIFJpdmVyIENyb3NzaW5nJyxcbiAgICB4OiBXQUxMX1gsXG4gICAgeTogNTEyLFxuICAgIG9wZW5UaHJlc2hvbGQ6IDEwMCxcbiAgICBob3RrZXk6ICczJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm91dGVFZGdlIHtcbiAgZnJvbTogTm9kZUlkO1xuICB0bzogTm9kZUlkO1xufVxuXG5leHBvcnQgY29uc3QgRE9NSU5PX1JPVVRFUzogUm91dGVFZGdlW10gPSBbXG4gIHsgZnJvbTogJ3dhcnNhdycsIHRvOiAnbGVpcHppZycgfSxcbiAgeyBmcm9tOiAnd2Fyc2F3JywgdG86ICdib3JuaG9sbWVyJyB9LFxuICB7IGZyb206ICdidWRhcGVzdCcsIHRvOiAncHJhZ3VlJyB9LFxuICB7IGZyb206ICdidWRhcGVzdCcsIHRvOiAnbGVpcHppZycgfSxcbiAgeyBmcm9tOiAncHJhZ3VlJywgdG86ICdsZWlwemlnJyB9LFxuICB7IGZyb206ICdwcmFndWUnLCB0bzogJ29iZXJiYXVtJyB9LFxuICB7IGZyb206ICdsZWlwemlnJywgdG86ICdib3JuaG9sbWVyJyB9LFxuICB7IGZyb206ICdsZWlwemlnJywgdG86ICdjaGFybGllJyB9LFxuICB7IGZyb206ICdsZWlwemlnJywgdG86ICdvYmVyYmF1bScgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBISVNUT1JJQ0FMX1BIQVNFUyA9IFtcbiAgeyBtaW5Nb21lbnR1bTogMCwgbGFiZWw6ICdHTEFTTk9TVCAmIEJPUkRFUiBTSUdOQUxTJyB9LFxuICB7IG1pbk1vbWVudHVtOiAyMiwgbGFiZWw6ICdIVU5HQVJZIE9QRU5TIFRIRSBCT1JERVInIH0sXG4gIHsgbWluTW9tZW50dW06IDQ1LCBsYWJlbDogJ0xFSVBaSUcgTU9OREFZIFZJR0lMUycgfSxcbiAgeyBtaW5Nb21lbnR1bTogNzAsIGxhYmVsOiAnQ1JPV0RTIENPTlZFUkdFIE9OIEJFUkxJTicgfSxcbiAgeyBtaW5Nb21lbnR1bTogOTAsIGxhYmVsOiAnTk9WIDkgXHUwMEI3IE5JR0hUIE9GIFRIRSBGQUxMJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEhJU1RPUklDQUxfRElTUEFUQ0hFUzogeyB0aHJlc2hvbGQ6IG51bWJlcjsgdGFnOiBzdHJpbmc7IHRleHQ6IHN0cmluZyB9W10gPSBbXG4gIHtcbiAgICB0aHJlc2hvbGQ6IDgsXG4gICAgdGFnOiAnTU9TQ09XJyxcbiAgICB0ZXh0OiAnR2xhc25vc3QgJiBQZXJlc3Ryb2lrYSBzaWduYWxzIGNvbmZpcm0gbm9uLWludGVydmVudGlvbiBhY3Jvc3MgRWFzdGVybiBjYXBpdGFscy4nLFxuICB9LFxuICB7XG4gICAgdGhyZXNob2xkOiAyMixcbiAgICB0YWc6ICdCVURBUEVTVCcsXG4gICAgdGV4dDogJ0h1bmdhcnkgb3BlbnMgaXRzIHdlc3Rlcm4gZnJvbnRpZXJcdTIwMTR0aG91c2FuZHMgb2YgRWFzdCBHZXJtYW5zIGNyb3NzIHBlYWNlZnVsbHkuJyxcbiAgfSxcbiAge1xuICAgIHRocmVzaG9sZDogMzgsXG4gICAgdGFnOiAnV0FSU0FXJyxcbiAgICB0ZXh0OiAnU29saWRhcml0eSBjaXZpYyBsZWFkZXJzIGJyb2FkY2FzdCBzdXBwb3J0IGZvciBwZWFjZWZ1bCByZWZvcm1zIGFjcm9zcyB0aGUgYmxvYy4nLFxuICB9LFxuICB7XG4gICAgdGhyZXNob2xkOiA1MixcbiAgICB0YWc6ICdMRUlQWklHJyxcbiAgICB0ZXh0OiAnNzAsMDAwIGNhbmRsZWxpdCBkZW1vbnN0cmF0b3JzIG1hcmNoIGFyb3VuZCBTdC4gTmljaG9sYXMgQ2h1cmNoIHdpdGhvdXQgdmlvbGVuY2UuJyxcbiAgfSxcbiAge1xuICAgIHRocmVzaG9sZDogNjgsXG4gICAgdGFnOiAnUFJBR1VFJyxcbiAgICB0ZXh0OiAnQ2l2aWMgdmlnaWxzIGlsbHVtaW5hdGUgV2VuY2VzbGFzIFNxdWFyZSBhcyBib3JkZXIgcmVmb3JtIG1vbWVudHVtIGFjY2VsZXJhdGVzLicsXG4gIH0sXG4gIHtcbiAgICB0aHJlc2hvbGQ6IDg0LFxuICAgIHRhZzogJ0JFUkxJTicsXG4gICAgdGV4dDogJ0V2ZW5pbmcgcHJlc3MgYnJpZWZpbmcgYW5ub3VuY2VzIGltbWVkaWF0ZSB0cmF2ZWwgZnJlZWRvbXNcdTIwMTRjcm93ZHMgZ2F0aGVyIGF0IGV2ZXJ5IGdhdGUhJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBBQ1RJT05fQ09TVFMgPSB7XG4gIGNvb3JkaW5hdGVfbWFyY2g6IDIwLFxuICBzcGFya19icmVha3Rocm91Z2g6IDM1LFxuICByZXJvdXRlX21hcmNoZXJzOiAxNSxcbiAgZGlwbG9tYXRpY19nZXN0dXJlOiAyNSxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRIaXN0b3JpY2FsRGF0ZShkYXlQcm9ncmVzczogbnVtYmVyKTogc3RyaW5nIHtcbiAgLy8gTWFwcyAwLi42MCBkYXlzIGZyb20gU0VQIDEwLCAxOTg5IHRvIE5PViA5LCAxOTg5XG4gIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbig2MCwgTWF0aC5mbG9vcihkYXlQcm9ncmVzcykpKTtcbiAgaWYgKGNsYW1wZWQgPD0gMjApIHtcbiAgICByZXR1cm4gYFNFUCAkezEwICsgY2xhbXBlZH0sIDE5ODlgO1xuICB9XG4gIGlmIChjbGFtcGVkIDw9IDUxKSB7XG4gICAgcmV0dXJuIGBPQ1QgJHtjbGFtcGVkIC0gMjB9LCAxOTg5YDtcbiAgfVxuICByZXR1cm4gYE5PViAke2NsYW1wZWQgLSA1MX0sIDE5ODlgO1xufVxuIiwgImltcG9ydCB7XG4gIEFDVElPTl9DT1NUUyxcbiAgQ0hFQ0tQT0lOVF9DT05GSUdTLFxuICBDSVRZX0NPTkZJR1MsXG4gIEhJU1RPUklDQUxfRElTUEFUQ0hFUyxcbiAgSElTVE9SSUNBTF9QSEFTRVMsXG4gIGZvcm1hdEhpc3RvcmljYWxEYXRlLFxufSBmcm9tICcuLi9kYXRhL2NhbXBhaWduJztcbmltcG9ydCB7XG4gIEFjdGlvbklkLFxuICBDaGVja3BvaW50SWQsXG4gIENoZWNrcG9pbnRTdGF0ZSxcbiAgQ2l0eUlkLFxuICBDaXR5Tm9kZVN0YXRlLFxuICBHYW1lU2NyZWVuLFxuICBHYW1lU25hcHNob3QsXG4gIE1hcmNoUGFja2V0LFxuICBOb2RlSWQsXG4gIFNpbUZlZWRiYWNrRXZlbnQsXG4gIFRpY2tlckl0ZW0sXG59IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgQ0lUWV9JRFM6IENpdHlJZFtdID0gWyd3YXJzYXcnLCAnYnVkYXBlc3QnLCAncHJhZ3VlJywgJ2xlaXB6aWcnXTtcbmNvbnN0IENIRUNLUE9JTlRfSURTOiBDaGVja3BvaW50SWRbXSA9IFsnYm9ybmhvbG1lcicsICdjaGFybGllJywgJ29iZXJiYXVtJ107XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0NpdHlJZChpZDogTm9kZUlkKTogaWQgaXMgQ2l0eUlkIHtcbiAgcmV0dXJuIChDSVRZX0lEUyBhcyBzdHJpbmdbXSkuaW5jbHVkZXMoaWQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNDaGVja3BvaW50SWQoaWQ6IE5vZGVJZCk6IGlkIGlzIENoZWNrcG9pbnRJZCB7XG4gIHJldHVybiAoQ0hFQ0tQT0lOVF9JRFMgYXMgc3RyaW5nW10pLmluY2x1ZGVzKGlkKTtcbn1cblxuZXhwb3J0IGNsYXNzIFRyYW5zaXRpb25TaW11bGF0aW9uIHtcbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHdvbiA9IGZhbHNlO1xuICBwcml2YXRlIGxvc3NSZWFzb24gPSAnJztcbiAgcHJpdmF0ZSBlbGFwc2VkID0gMDtcbiAgcHJpdmF0ZSBtb21lbnR1bSA9IDA7XG4gIHByaXZhdGUgdGVuc2lvbiA9IDE0O1xuICBwcml2YXRlIGRpcGxvbWFjeSA9IDY1O1xuICBwcml2YXRlIGRlbW9uc3RyYXRvcnMgPSAxMjAwMDtcbiAgcHJpdmF0ZSBkZWVzY2FsYXRpb25zID0gMDtcbiAgcHJpdmF0ZSBzZWxlY3RlZE5vZGU6IE5vZGVJZCA9ICdsZWlwemlnJztcblxuICBwcml2YXRlIGNpdGllcyE6IFJlY29yZDxDaXR5SWQsIENpdHlOb2RlU3RhdGU+O1xuICBwcml2YXRlIGNoZWNrcG9pbnRzITogUmVjb3JkPENoZWNrcG9pbnRJZCwgQ2hlY2twb2ludFN0YXRlPjtcbiAgcHJpdmF0ZSBtYXJjaGVzOiBNYXJjaFBhY2tldFtdID0gW107XG4gIHByaXZhdGUgbmV4dE1hcmNoSWQgPSAxO1xuXG4gIHByaXZhdGUgdGlja2VyOiBUaWNrZXJJdGVtID0ge1xuICAgIHRhZzogJ0RJU1BBVENIJyxcbiAgICB0ZXh0OiAnQXV0dW1uIDE5ODk6IFNlbGVjdCBhIGNhcGl0YWwgY2l0eSBvciBCZXJsaW4gY2hlY2twb2ludCB0byBndWlkZSB0aGUgcGVhY2VmdWwgdHJhbnNpdGlvbi4nLFxuICAgIHVyZ2VudDogZmFsc2UsXG4gIH07XG5cbiAgcHJpdmF0ZSBmaXJlZERpc3BhdGNoZXMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgcHJpdmF0ZSBldmVudENvb2xkb3duID0gNy41O1xuICBwcml2YXRlIGFtYmllbnRNYXJjaFRpbWVyID0gMS42O1xuICBwcml2YXRlIHJuZ1N0YXRlID0gMTk4OTExMDk7XG4gIHByaXZhdGUgcGVuZGluZ0V2ZW50czogU2ltRmVlZGJhY2tFdmVudFtdID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5yZXNldCgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmFuZCgpOiBudW1iZXIge1xuICAgIC8vIERldGVybWluaXN0aWMgTENHIGZvciByZXByb2R1Y2libGUgcGYtcGxheXRlc3Qgc2ltdWxhdGlvbnNcbiAgICB0aGlzLnJuZ1N0YXRlID0gKHRoaXMucm5nU3RhdGUgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU3RhdGUgLyA0Mjk0OTY3Mjk2O1xuICB9XG5cbiAgcmVzZXQobmV4dFNjcmVlbjogR2FtZVNjcmVlbik6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gbmV4dFNjcmVlbjtcbiAgICB0aGlzLndvbiA9IGZhbHNlO1xuICAgIHRoaXMubG9zc1JlYXNvbiA9ICcnO1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy5tb21lbnR1bSA9IDY7XG4gICAgdGhpcy50ZW5zaW9uID0gMTQ7XG4gICAgdGhpcy5kaXBsb21hY3kgPSA2ODtcbiAgICB0aGlzLmRlbW9uc3RyYXRvcnMgPSAxODAwMDtcbiAgICB0aGlzLmRlZXNjYWxhdGlvbnMgPSAwO1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlID0gJ2xlaXB6aWcnO1xuICAgIHRoaXMubWFyY2hlcyA9IFtdO1xuICAgIHRoaXMubmV4dE1hcmNoSWQgPSAxO1xuICAgIHRoaXMuZmlyZWREaXNwYXRjaGVzLmNsZWFyKCk7XG4gICAgdGhpcy5ldmVudENvb2xkb3duID0gNi41O1xuICAgIHRoaXMuYW1iaWVudE1hcmNoVGltZXIgPSAxLjI7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDE5ODkxMTA5O1xuICAgIHRoaXMucGVuZGluZ0V2ZW50cyA9IFtdO1xuXG4gICAgY29uc3QgY2l0aWVzID0ge30gYXMgUmVjb3JkPENpdHlJZCwgQ2l0eU5vZGVTdGF0ZT47XG4gICAgZm9yIChjb25zdCBjZmcgb2YgQ0lUWV9DT05GSUdTKSB7XG4gICAgICBjaXRpZXNbY2ZnLmlkXSA9IHtcbiAgICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgICAgbmFtZTogY2ZnLm5hbWUsXG4gICAgICAgIHN1YnRpdGxlOiBjZmcuc3VidGl0bGUsXG4gICAgICAgIHg6IGNmZy54LFxuICAgICAgICB5OiBjZmcueSxcbiAgICAgICAgcHJlc3N1cmU6IGNmZy5pbml0aWFsUHJlc3N1cmUsXG4gICAgICAgIGRlbW9uc3RyYXRvcnM6IE1hdGgucm91bmQoY2ZnLmluaXRpYWxQcmVzc3VyZSAqIDE4MCksXG4gICAgICAgIHN0YWxsZWQ6IGZhbHNlLFxuICAgICAgICBzdGFsbFRpbWVyOiAwLFxuICAgICAgICBjb29sZG93bjogMCxcbiAgICAgICAgcHVsc2U6IDAsXG4gICAgICB9O1xuICAgIH1cbiAgICB0aGlzLmNpdGllcyA9IGNpdGllcztcblxuICAgIGNvbnN0IGNoZWNrcG9pbnRzID0ge30gYXMgUmVjb3JkPENoZWNrcG9pbnRJZCwgQ2hlY2twb2ludFN0YXRlPjtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBDSEVDS1BPSU5UX0NPTkZJR1MpIHtcbiAgICAgIGNoZWNrcG9pbnRzW2NmZy5pZF0gPSB7XG4gICAgICAgIGlkOiBjZmcuaWQsXG4gICAgICAgIG5hbWU6IGNmZy5uYW1lLFxuICAgICAgICBzaG9ydE5hbWU6IGNmZy5zaG9ydE5hbWUsXG4gICAgICAgIHN1YnRpdGxlOiBjZmcuc3VidGl0bGUsXG4gICAgICAgIHg6IGNmZy54LFxuICAgICAgICB5OiBjZmcueSxcbiAgICAgICAgcXVldWU6IGNmZy5pZCA9PT0gJ2Jvcm5ob2xtZXInID8gMjggOiBjZmcuaWQgPT09ICdjaGFybGllJyA/IDIyIDogMTgsXG4gICAgICAgIHBlYWNlZnVsUHJvZ3Jlc3M6IDgsXG4gICAgICAgIGZyb3plbjogZmFsc2UsXG4gICAgICAgIGZyZWV6ZVRpbWVyOiAwLFxuICAgICAgICBvcGVuZWQ6IGZhbHNlLFxuICAgICAgICBjb29sZG93bjogMCxcbiAgICAgICAgcHVsc2U6IDAsXG4gICAgICB9O1xuICAgIH1cbiAgICB0aGlzLmNoZWNrcG9pbnRzID0gY2hlY2twb2ludHM7XG5cbiAgICB0aGlzLnRpY2tlciA9IHtcbiAgICAgIHRhZzogJ0FVVFVNTiAxOTg5JyxcbiAgICAgIHRleHQ6ICdHbGFzbm9zdCBzaWduYWxzIHN0aXIgRWFzdGVybiBFdXJvcGUuIENvb3JkaW5hdGUgbWFyY2hlcyBmcm9tIFdhcnNhdywgQnVkYXBlc3QsIFByYWd1ZSAmIExlaXB6aWcuJyxcbiAgICAgIHVyZ2VudDogZmFsc2UsXG4gICAgfTtcblxuICAgIC8vIFNlZWQgdHdvIGluaXRpYWwgYW1iaWVudCBtYXJjaGVzIHNvIHRoZSBtYXAgaXMgaW1tZWRpYXRlbHkgYWxpdmVcbiAgICB0aGlzLnNwYXduTWFyY2goJ2J1ZGFwZXN0JywgJ3ByYWd1ZScsIDQsIGZhbHNlKTtcbiAgICB0aGlzLnNwYXduTWFyY2goJ2xlaXB6aWcnLCAnYm9ybmhvbG1lcicsIDUsIGZhbHNlKTtcbiAgfVxuXG4gIHN0YXJ0KCk6IHZvaWQge1xuICAgIHRoaXMucmVzZXQoJ3BsYXlpbmcnKTtcbiAgfVxuXG4gIHNlbGVjdE5vZGUoaWQ6IE5vZGVJZCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlID0gaWQ7XG4gIH1cblxuICBkcmFpbkV2ZW50cygpOiBTaW1GZWVkYmFja0V2ZW50W10ge1xuICAgIGlmICh0aGlzLnBlbmRpbmdFdmVudHMubGVuZ3RoID09PSAwKSByZXR1cm4gW107XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5wZW5kaW5nRXZlbnRzO1xuICAgIHRoaXMucGVuZGluZ0V2ZW50cyA9IFtdO1xuICAgIHJldHVybiBvdXQ7XG4gIH1cblxuICBwcml2YXRlIHB1c2hFdmVudChldjogU2ltRmVlZGJhY2tFdmVudCk6IHZvaWQge1xuICAgIHRoaXMucGVuZGluZ0V2ZW50cy5wdXNoKGV2KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25NYXJjaChmcm9tOiBOb2RlSWQsIHRvOiBOb2RlSWQsIHN0cmVuZ3RoOiBudW1iZXIsIGlzQnJlYWt0aHJvdWdoOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tYXJjaGVzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dE1hcmNoSWQrKyxcbiAgICAgIGZyb20sXG4gICAgICB0byxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgc3BlZWQ6IGlzQnJlYWt0aHJvdWdoID8gMC40MiA6IDAuMzEsXG4gICAgICBzdHJlbmd0aCxcbiAgICAgIGlzQnJlYWt0aHJvdWdoLFxuICAgIH0pO1xuICB9XG5cbiAgdHJpZ2dlckFjdGlvbihhY3Rpb246IEFjdGlvbklkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gQUNUSU9OX0NPU1RTW2FjdGlvbl07XG4gICAgaWYgKHRoaXMuZGlwbG9tYWN5IDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKGFjdGlvbiA9PT0gJ2Nvb3JkaW5hdGVfbWFyY2gnICYmIGlzQ2l0eUlkKHRoaXMuc2VsZWN0ZWROb2RlKSkge1xuICAgICAgY29uc3QgY2l0eSA9IHRoaXMuY2l0aWVzW3RoaXMuc2VsZWN0ZWROb2RlXTtcbiAgICAgIGlmIChjaXR5LmNvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuICAgICAgdGhpcy5kaXBsb21hY3kgLT0gY29zdDtcbiAgICAgIGNpdHkuY29vbGRvd24gPSAyLjY7XG4gICAgICBjaXR5LnB1bHNlID0gMS4wO1xuICAgICAgY2l0eS5wcmVzc3VyZSA9IE1hdGgubWluKDEwMCwgY2l0eS5wcmVzc3VyZSArIDE2KTtcbiAgICAgIGNpdHkuZGVtb25zdHJhdG9ycyArPSA4NTAwO1xuICAgICAgdGhpcy5kZW1vbnN0cmF0b3JzICs9IDg1MDA7XG4gICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vbWVudHVtICsgNS41KTtcblxuICAgICAgaWYgKGNpdHkuc3RhbGxlZCkge1xuICAgICAgICBjaXR5LnN0YWxsZWQgPSBmYWxzZTtcbiAgICAgICAgY2l0eS5zdGFsbFRpbWVyID0gMDtcbiAgICAgICAgdGhpcy50ZW5zaW9uID0gTWF0aC5tYXgoMCwgdGhpcy50ZW5zaW9uIC0gNSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNmZyA9IENJVFlfQ09ORklHUy5maW5kKChjKSA9PiBjLmlkID09PSBjaXR5LmlkKSE7XG4gICAgICBmb3IgKGNvbnN0IHRhcmdldCBvZiBjZmcudGFyZ2V0cykge1xuICAgICAgICB0aGlzLnNwYXduTWFyY2goY2l0eS5pZCwgdGFyZ2V0LCAxMiwgZmFsc2UpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnRpY2tlciA9IHtcbiAgICAgICAgdGFnOiBjaXR5Lm5hbWUudG9VcHBlckNhc2UoKSxcbiAgICAgICAgdGV4dDogYFBlYWNlZnVsIGNhbmRsZWxpZ2h0IG1hcmNoIGRpc3BhdGNoZWQgZnJvbSAke2NpdHkubmFtZX0gYWxvbmcgZG9taW5vIHJvdXRlcyFgLFxuICAgICAgICB1cmdlbnQ6IGZhbHNlLFxuICAgICAgfTtcbiAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgdHlwZTogJ21hcmNoJyxcbiAgICAgICAgbm9kZUlkOiBjaXR5LmlkLFxuICAgICAgICBsYWJlbDogJytNQVJDSCBDT0xVTU4nLFxuICAgICAgICBjb2xvcjogJyNmZmQ5OGEnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmNoZWNrVmljdG9yeSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKGFjdGlvbiA9PT0gJ3NwYXJrX2JyZWFrdGhyb3VnaCcgJiYgaXNDaXR5SWQodGhpcy5zZWxlY3RlZE5vZGUpKSB7XG4gICAgICBjb25zdCBjaXR5ID0gdGhpcy5jaXRpZXNbdGhpcy5zZWxlY3RlZE5vZGVdO1xuICAgICAgaWYgKGNpdHkuY29vbGRvd24gPiAwKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLmRpcGxvbWFjeSAtPSBjb3N0O1xuICAgICAgY2l0eS5jb29sZG93biA9IDQuMjtcbiAgICAgIGNpdHkucHVsc2UgPSAxLjA7XG4gICAgICBjb25zdCB3YXNTdGFsbGVkID0gY2l0eS5zdGFsbGVkO1xuICAgICAgY2l0eS5zdGFsbGVkID0gZmFsc2U7XG4gICAgICBjaXR5LnN0YWxsVGltZXIgPSAwO1xuICAgICAgY2l0eS5wcmVzc3VyZSA9IE1hdGgubWluKDEwMCwgY2l0eS5wcmVzc3VyZSArIDI2KTtcbiAgICAgIGNpdHkuZGVtb25zdHJhdG9ycyArPSAxNjAwMDtcbiAgICAgIHRoaXMuZGVtb25zdHJhdG9ycyArPSAxNjAwMDtcbiAgICAgIHRoaXMubW9tZW50dW0gPSBNYXRoLm1pbigxMDAsIHRoaXMubW9tZW50dW0gKyAod2FzU3RhbGxlZCA/IDExIDogOC41KSk7XG4gICAgICB0aGlzLnRlbnNpb24gPSBNYXRoLm1heCgwLCB0aGlzLnRlbnNpb24gLSAod2FzU3RhbGxlZCA/IDEyIDogNykpO1xuXG4gICAgICBjb25zdCBjZmcgPSBDSVRZX0NPTkZJR1MuZmluZCgoYykgPT4gYy5pZCA9PT0gY2l0eS5pZCkhO1xuICAgICAgZm9yIChjb25zdCB0YXJnZXQgb2YgY2ZnLnRhcmdldHMpIHtcbiAgICAgICAgdGhpcy5zcGF3bk1hcmNoKGNpdHkuaWQsIHRhcmdldCwgMTgsIHRydWUpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnRpY2tlciA9IHtcbiAgICAgICAgdGFnOiAnQlJFQUtUSFJPVUdIJyxcbiAgICAgICAgdGV4dDogYCR7Y2l0eS5uYW1lfSBzcGFya3MgYSBHbGFzbm9zdCBjaXZpYyBicmVha3Rocm91Z2hcdTIwMTRkb21pbm8gbW9tZW50dW0gc3VyZ2VzIHRvd2FyZCBCZXJsaW4hYCxcbiAgICAgICAgdXJnZW50OiBmYWxzZSxcbiAgICAgIH07XG4gICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgIHR5cGU6ICdicmVha3Rocm91Z2gnLFxuICAgICAgICBub2RlSWQ6IGNpdHkuaWQsXG4gICAgICAgIGxhYmVsOiB3YXNTdGFsbGVkID8gJ1NUQUxMIENMRUFSRUQhJyA6ICdCUkVBS1RIUk9VR0ghJyxcbiAgICAgICAgY29sb3I6ICcjNzJjOGU4JyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5jaGVja1ZpY3RvcnkoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmIChhY3Rpb24gPT09ICdyZXJvdXRlX21hcmNoZXJzJyAmJiBpc0NoZWNrcG9pbnRJZCh0aGlzLnNlbGVjdGVkTm9kZSkpIHtcbiAgICAgIGNvbnN0IGNwID0gdGhpcy5jaGVja3BvaW50c1t0aGlzLnNlbGVjdGVkTm9kZV07XG4gICAgICBpZiAoY3AuY29vbGRvd24gPiAwIHx8IGNwLm9wZW5lZCB8fCBjcC5xdWV1ZSA8IDEwKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLmRpcGxvbWFjeSAtPSBjb3N0O1xuICAgICAgY3AuY29vbGRvd24gPSAyLjQ7XG4gICAgICBjcC5wdWxzZSA9IDEuMDtcblxuICAgICAgLy8gRmluZCBsZWFzdCBjcm93ZGVkIG90aGVyIGNoZWNrcG9pbnRcbiAgICAgIGNvbnN0IG90aGVycyA9IENIRUNLUE9JTlRfSURTLmZpbHRlcigoaWQpID0+IGlkICE9PSBjcC5pZCkubWFwKChpZCkgPT4gdGhpcy5jaGVja3BvaW50c1tpZF0pO1xuICAgICAgb3RoZXJzLnNvcnQoKGEsIGIpID0+IChhLm9wZW5lZCA/IC0xMDAgOiBhLnF1ZXVlKSAtIChiLm9wZW5lZCA/IC0xMDAgOiBiLnF1ZXVlKSk7XG4gICAgICBjb25zdCBkZXN0ID0gb3RoZXJzWzBdO1xuXG4gICAgICBjb25zdCB0cmFuc2ZlciA9IE1hdGgubWluKDM0LCBjcC5xdWV1ZSAqIDAuNTUpO1xuICAgICAgY3AucXVldWUgPSBNYXRoLm1heCgwLCBjcC5xdWV1ZSAtIHRyYW5zZmVyKTtcbiAgICAgIGlmICghZGVzdC5vcGVuZWQpIHtcbiAgICAgICAgZGVzdC5xdWV1ZSA9IE1hdGgubWluKDkyLCBkZXN0LnF1ZXVlICsgdHJhbnNmZXIgKiAwLjY1KTtcbiAgICAgICAgZGVzdC5wZWFjZWZ1bFByb2dyZXNzID0gTWF0aC5taW4oMTAwLCBkZXN0LnBlYWNlZnVsUHJvZ3Jlc3MgKyA5KTtcbiAgICAgIH1cbiAgICAgIGNwLnBlYWNlZnVsUHJvZ3Jlc3MgPSBNYXRoLm1pbigxMDAsIGNwLnBlYWNlZnVsUHJvZ3Jlc3MgKyA4KTtcbiAgICAgIHRoaXMudGVuc2lvbiA9IE1hdGgubWF4KDAsIHRoaXMudGVuc2lvbiAtIDkpO1xuICAgICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb21lbnR1bSArIDMuNSk7XG4gICAgICB0aGlzLnNwYXduTWFyY2goY3AuaWQsIGRlc3QuaWQsIDgsIGZhbHNlKTtcblxuICAgICAgdGhpcy50aWNrZXIgPSB7XG4gICAgICAgIHRhZzogJ1JFUk9VVEVEJyxcbiAgICAgICAgdGV4dDogYE1hcmNoZXJzIHNtb290aGx5IHJlcm91dGVkIGZyb20gJHtjcC5zaG9ydE5hbWV9IHRvd2FyZCAke2Rlc3Quc2hvcnROYW1lfSwgZWFzaW5nIHF1ZXVlIHByZXNzdXJlLmAsXG4gICAgICAgIHVyZ2VudDogZmFsc2UsXG4gICAgICB9O1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAncmVyb3V0ZScsXG4gICAgICAgIG5vZGVJZDogY3AuaWQsXG4gICAgICAgIGxhYmVsOiAnUVVFVUUgRUFTRUQnLFxuICAgICAgICBjb2xvcjogJyM1Y2Q2OWEnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmNoZWNrQ2hlY2twb2ludHNPcGVuKCk7XG4gICAgICB0aGlzLmNoZWNrVmljdG9yeSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKGFjdGlvbiA9PT0gJ2RpcGxvbWF0aWNfZ2VzdHVyZScgJiYgaXNDaGVja3BvaW50SWQodGhpcy5zZWxlY3RlZE5vZGUpKSB7XG4gICAgICBjb25zdCBjcCA9IHRoaXMuY2hlY2twb2ludHNbdGhpcy5zZWxlY3RlZE5vZGVdO1xuICAgICAgaWYgKGNwLmNvb2xkb3duID4gMCB8fCBjcC5vcGVuZWQpIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuZGlwbG9tYWN5IC09IGNvc3Q7XG4gICAgICBjcC5jb29sZG93biA9IDMuMjtcbiAgICAgIGNwLnB1bHNlID0gMS4wO1xuXG4gICAgICBjb25zdCB3YXNGcm96ZW4gPSBjcC5mcm96ZW47XG4gICAgICBjcC5mcm96ZW4gPSBmYWxzZTtcbiAgICAgIGNwLmZyZWV6ZVRpbWVyID0gMDtcbiAgICAgIGNwLnF1ZXVlID0gTWF0aC5tYXgoMCwgY3AucXVldWUgLSAod2FzRnJvemVuID8gMjQgOiAxNCkpO1xuICAgICAgY3AucGVhY2VmdWxQcm9ncmVzcyA9IE1hdGgubWluKDEwMCwgY3AucGVhY2VmdWxQcm9ncmVzcyArICh3YXNGcm96ZW4gPyAyNiA6IDE2KSk7XG4gICAgICB0aGlzLnRlbnNpb24gPSBNYXRoLm1heCgwLCB0aGlzLnRlbnNpb24gLSAod2FzRnJvemVuID8gMTggOiAxMCkpO1xuICAgICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb21lbnR1bSArICh3YXNGcm96ZW4gPyA5LjUgOiA1LjUpKTtcbiAgICAgIHRoaXMuZGVtb25zdHJhdG9ycyArPSB3YXNGcm96ZW4gPyAxNDAwMCA6IDYwMDA7XG4gICAgICBpZiAod2FzRnJvemVuKSB7XG4gICAgICAgIHRoaXMuZGVlc2NhbGF0aW9ucyArPSAxO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnRpY2tlciA9IHtcbiAgICAgICAgdGFnOiB3YXNGcm96ZW4gPyAnREUtRVNDQUxBVEVEJyA6ICdESVBMT01BQ1knLFxuICAgICAgICB0ZXh0OiB3YXNGcm96ZW5cbiAgICAgICAgICA/IGBCb2xkIGRpcGxvbWF0aWMgZ2VzdHVyZSBhdCAke2NwLm5hbWV9IGNhbG1zIGZyb3plbiBndWFyZHNcdTIwMTRjcm93ZHMgb2ZmZXIgY2FuZGxlcyBpbiBwZWFjZSFgXG4gICAgICAgICAgOiBgQ2l2aWMgb2JzZXJ2ZXJzIGNhbG0gdGhlIGxpbmUgYXQgJHtjcC5uYW1lfSwgYnVpbGRpbmcgcGVhY2VmdWwgcmVhZGluZXNzLmAsXG4gICAgICAgIHVyZ2VudDogZmFsc2UsXG4gICAgICB9O1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAnZGlwbG9tYWN5JyxcbiAgICAgICAgbm9kZUlkOiBjcC5pZCxcbiAgICAgICAgbGFiZWw6IHdhc0Zyb3plbiA/ICdHVUFSRFMgQ0FMTUVEIScgOiAnK1BFQUNFRlVMIENBTE0nLFxuICAgICAgICBjb2xvcjogJyNmZmQ5OGEnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmNoZWNrQ2hlY2twb2ludHNPcGVuKCk7XG4gICAgICB0aGlzLmNoZWNrVmljdG9yeSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgc3RlcChyYXdEdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihNYXRoLm1heChyYXdEdCwgMCksIDAuMSk7XG4gICAgaWYgKGR0IDw9IDApIHJldHVybjtcblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuICAgICAgdGhpcy5zdGVwTWFyY2hlcyhkdCwgdHJ1ZSk7XG4gICAgICB0aGlzLmFtYmllbnRNYXJjaFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuYW1iaWVudE1hcmNoVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmFtYmllbnRNYXJjaFRpbWVyID0gMi40O1xuICAgICAgICBjb25zdCBjZmcgPSBDSVRZX0NPTkZJR1NbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIENJVFlfQ09ORklHUy5sZW5ndGgpXTtcbiAgICAgICAgY29uc3QgdGFyZ2V0ID0gY2ZnLnRhcmdldHNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIGNmZy50YXJnZXRzLmxlbmd0aCldO1xuICAgICAgICB0aGlzLnNwYXduTWFyY2goY2ZnLmlkLCB0YXJnZXQsIDQsIGZhbHNlKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zdGVwTWFyY2hlcyhkdCwgdHJ1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgLy8gUmVnZW5lcmF0ZSBkaXBsb21hY3kgZW5lcmd5XG4gICAgdGhpcy5kaXBsb21hY3kgPSBNYXRoLm1pbigxMDAsIHRoaXMuZGlwbG9tYWN5ICsgOC41ICogZHQpO1xuXG4gICAgLy8gUGFzc2l2ZSBjYW5kbGVsaWdodCBtb21lbnR1bSAmIGNpdHkgdXBkYXRlc1xuICAgIGxldCBhY3RpdmVDaXR5Q291bnQgPSAwO1xuICAgIGxldCBzdGFsbGVkQ291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgaWQgb2YgQ0lUWV9JRFMpIHtcbiAgICAgIGNvbnN0IGNpdHkgPSB0aGlzLmNpdGllc1tpZF07XG4gICAgICBjaXR5LmNvb2xkb3duID0gTWF0aC5tYXgoMCwgY2l0eS5jb29sZG93biAtIGR0KTtcbiAgICAgIGNpdHkucHVsc2UgPSBNYXRoLm1heCgwLCBjaXR5LnB1bHNlIC0gZHQgKiAxLjQpO1xuICAgICAgaWYgKGNpdHkuc3RhbGxlZCkge1xuICAgICAgICBzdGFsbGVkQ291bnQgKz0gMTtcbiAgICAgICAgY2l0eS5zdGFsbFRpbWVyICs9IGR0O1xuICAgICAgICBjaXR5LnByZXNzdXJlID0gTWF0aC5tYXgoMTAsIGNpdHkucHJlc3N1cmUgLSAxLjUgKiBkdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmVDaXR5Q291bnQgKz0gMTtcbiAgICAgICAgY2l0eS5wcmVzc3VyZSA9IE1hdGgubWluKDEwMCwgY2l0eS5wcmVzc3VyZSArIDEuNCAqIGR0KTtcbiAgICAgICAgY2l0eS5kZW1vbnN0cmF0b3JzICs9IE1hdGgucm91bmQoOTAgKiBkdCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gR2VudGxlIGJhc2VsaW5lIG1vbWVudHVtIGZyb20gbm9uLXN0YWxsZWQgY2l0aWVzXG4gICAgdGhpcy5tb21lbnR1bSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb21lbnR1bSArIGFjdGl2ZUNpdHlDb3VudCAqIDAuMjQgKiBkdCk7XG4gICAgdGhpcy5kZW1vbnN0cmF0b3JzICs9IE1hdGgucm91bmQoYWN0aXZlQ2l0eUNvdW50ICogMTEwICogZHQpO1xuXG4gICAgLy8gQ2hlY2twb2ludCBxdWV1ZXMsIGZyZWV6ZS11cHMsIGFuZCB0ZW5zaW9uIGNhbGN1bGF0aW9uXG4gICAgbGV0IHRlbnNpb25EZWx0YSA9IC0wLjY1OyAvLyBOYXR1cmFsIGNhbG0gYmFzZWxpbmUgd2hlbiBldmVyeXRoaW5nIGlzIHdlbGwtbWFuYWdlZFxuICAgIGxldCBmcm96ZW5Db3VudCA9IDA7XG4gICAgbGV0IG92ZXJsb2FkZWRDb3VudCA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIENIRUNLUE9JTlRfSURTKSB7XG4gICAgICBjb25zdCBjcCA9IHRoaXMuY2hlY2twb2ludHNbaWRdO1xuICAgICAgY3AuY29vbGRvd24gPSBNYXRoLm1heCgwLCBjcC5jb29sZG93biAtIGR0KTtcbiAgICAgIGNwLnB1bHNlID0gTWF0aC5tYXgoMCwgY3AucHVsc2UgLSBkdCAqIDEuNCk7XG5cbiAgICAgIGlmIChjcC5vcGVuZWQpIHtcbiAgICAgICAgY3AucXVldWUgPSBNYXRoLm1heCgwLCBjcC5xdWV1ZSAtIDEyICogZHQpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gQ3Jvd2RzIG5hdHVyYWxseSBnYXRoZXIgZmFzdGVyIGFzIG1vbWVudHVtIGNsaW1ic1xuICAgICAgY29uc3QgZ2F0aGVyUmF0ZSA9IDEuNiArICh0aGlzLm1vbWVudHVtIC8gMTAwKSAqIDIuNDtcbiAgICAgIGNwLnF1ZXVlID0gTWF0aC5taW4oMTAwLCBjcC5xdWV1ZSArIGdhdGhlclJhdGUgKiBkdCk7XG5cbiAgICAgIGlmIChjcC5mcm96ZW4pIHtcbiAgICAgICAgZnJvemVuQ291bnQgKz0gMTtcbiAgICAgICAgY3AuZnJlZXplVGltZXIgKz0gZHQ7XG4gICAgICAgIGNwLnF1ZXVlID0gTWF0aC5taW4oMTAwLCBjcC5xdWV1ZSArIDIuNSAqIGR0KTtcbiAgICAgICAgdGVuc2lvbkRlbHRhICs9IDMuNiArIE1hdGgubWluKDIuMiwgY3AuZnJlZXplVGltZXIgKiAwLjE0KTtcbiAgICAgIH0gZWxzZSBpZiAoY3AucXVldWUgPiA3NSkge1xuICAgICAgICBvdmVybG9hZGVkQ291bnQgKz0gMTtcbiAgICAgICAgdGVuc2lvbkRlbHRhICs9IDIuMjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIENhbG0gcXVldWVzIHNsb3dseSBhZHZhbmNlIHBlYWNlZnVsIHJlYWRpbmVzc1xuICAgICAgICBjcC5wZWFjZWZ1bFByb2dyZXNzID0gTWF0aC5taW4oMTAwLCBjcC5wZWFjZWZ1bFByb2dyZXNzICsgKDAuNjUgKyAoY3AucXVldWUgLyAxMDApICogMC45KSAqIGR0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoc3RhbGxlZENvdW50ID4gMCkge1xuICAgICAgdGVuc2lvbkRlbHRhICs9IHN0YWxsZWRDb3VudCAqIDEuMTU7XG4gICAgfVxuXG4gICAgdGhpcy50ZW5zaW9uID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0aGlzLnRlbnNpb24gKyB0ZW5zaW9uRGVsdGEgKiBkdCkpO1xuXG4gICAgLy8gQWR2YW5jZSB0cmF2ZWxpbmcgY2FuZGxlbGlnaHQgbWFyY2ggY29sdW1uc1xuICAgIHRoaXMuc3RlcE1hcmNoZXMoZHQsIGZhbHNlKTtcblxuICAgIC8vIFBlcmlvZGljIGFtYmllbnQgbWFyY2hlcyBmcm9tIGhpZ2gtcHJlc3N1cmUgY2l0aWVzXG4gICAgdGhpcy5hbWJpZW50TWFyY2hUaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5hbWJpZW50TWFyY2hUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmFtYmllbnRNYXJjaFRpbWVyID0gMy44O1xuICAgICAgY29uc3QgcmVhZHkgPSBDSVRZX0lEUy5tYXAoKGlkKSA9PiB0aGlzLmNpdGllc1tpZF0pLmZpbHRlcigoYykgPT4gIWMuc3RhbGxlZCAmJiBjLnByZXNzdXJlID49IDQ1KTtcbiAgICAgIGlmIChyZWFkeS5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHBpY2sgPSByZWFkeVtNYXRoLmZsb29yKHRoaXMucmFuZCgpICogcmVhZHkubGVuZ3RoKV07XG4gICAgICAgIGNvbnN0IGNmZyA9IENJVFlfQ09ORklHUy5maW5kKChjKSA9PiBjLmlkID09PSBwaWNrLmlkKSE7XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IGNmZy50YXJnZXRzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBjZmcudGFyZ2V0cy5sZW5ndGgpXTtcbiAgICAgICAgdGhpcy5zcGF3bk1hcmNoKHBpY2suaWQsIHRhcmdldCwgNiwgZmFsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgZHluYW1pYyBjaGFsbGVuZ2VzIChndWFyZCBmcmVlemUtdXBzICYgbmVnb3RpYXRpb24gc3RhbGxzKVxuICAgIHRoaXMuZXZlbnRDb29sZG93biAtPSBkdDtcbiAgICBpZiAodGhpcy5ldmVudENvb2xkb3duIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckR5bmFtaWNDaGFsbGVuZ2UoZnJvemVuQ291bnQsIHN0YWxsZWRDb3VudCk7XG4gICAgICB0aGlzLmV2ZW50Q29vbGRvd24gPSBNYXRoLm1heCg2LjIsIDEwLjUgLSAodGhpcy5tb21lbnR1bSAvIDEwMCkgKiAzLjUpO1xuICAgIH1cblxuICAgIC8vIEZpcmUgaGlzdG9yaWNhbCBtaWxlc3RvbmUgdGlja2VyIGRpc3BhdGNoZXNcbiAgICBmb3IgKGNvbnN0IGRpc3Agb2YgSElTVE9SSUNBTF9ESVNQQVRDSEVTKSB7XG4gICAgICBpZiAodGhpcy5tb21lbnR1bSA+PSBkaXNwLnRocmVzaG9sZCAmJiAhdGhpcy5maXJlZERpc3BhdGNoZXMuaGFzKGRpc3AudGhyZXNob2xkKSkge1xuICAgICAgICB0aGlzLmZpcmVkRGlzcGF0Y2hlcy5hZGQoZGlzcC50aHJlc2hvbGQpO1xuICAgICAgICBpZiAoZnJvemVuQ291bnQgPT09IDApIHtcbiAgICAgICAgICB0aGlzLnRpY2tlciA9IHsgdGFnOiBkaXNwLnRhZywgdGV4dDogZGlzcC50ZXh0LCB1cmdlbnQ6IGZhbHNlIH07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrQ2hlY2twb2ludHNPcGVuKCk7XG4gICAgdGhpcy5jaGVja1ZpY3RvcnkoKTtcblxuICAgIC8vIExvc3MgY29uZGl0aW9uOiB0ZW5zaW9uIGhpdHMgMTAwJVxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMudGVuc2lvbiA+PSAxMDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMud29uID0gZmFsc2U7XG4gICAgICB0aGlzLmxvc3NSZWFzb24gPVxuICAgICAgICBmcm96ZW5Db3VudCA+IDBcbiAgICAgICAgICA/ICdCb3JkZXIgY2hlY2twb2ludCBndWFyZHMgcmVtYWluZWQgZnJvemVuIHVuZGVyIHByZXNzdXJlIGFuZCB0YWxrcyBkZWFkbG9ja2VkLidcbiAgICAgICAgICA6IG92ZXJsb2FkZWRDb3VudCA+IDBcbiAgICAgICAgICAgID8gJ092ZXJmbG93aW5nIGJvcmRlciBxdWV1ZXMgZXNjYWxhdGVkIHRlbnNpb24gYmV5b25kIHBlYWNlZnVsIGNvbnRyb2wuJ1xuICAgICAgICAgICAgOiAnU3RhbGxlZCBwb2xpdGljYWwgbmVnb3RpYXRpb25zIHB1c2hlZCBib3JkZXIgdGVuc2lvbiB0byB0aGUgYnJlYWtpbmcgcG9pbnQuJztcbiAgICAgIHRoaXMudGlja2VyID0ge1xuICAgICAgICB0YWc6ICdERUFETE9DSycsXG4gICAgICAgIHRleHQ6IHRoaXMubG9zc1JlYXNvbixcbiAgICAgICAgdXJnZW50OiB0cnVlLFxuICAgICAgfTtcbiAgICAgIHRoaXMucHVzaEV2ZW50KHsgdHlwZTogJ2xvc3MnLCBsYWJlbDogJ0JPUkRFUiBERUFETE9DSycsIGNvbG9yOiAnI2VmNWI1YicgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwTWFyY2hlcyhkdDogbnVtYmVyLCBhbWJpZW50T25seTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHJlbWFpbmluZzogTWFyY2hQYWNrZXRbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1hcmNoZXMpIHtcbiAgICAgIG0ucHJvZ3Jlc3MgKz0gbS5zcGVlZCAqIGR0O1xuICAgICAgaWYgKG0ucHJvZ3Jlc3MgPCAxKSB7XG4gICAgICAgIHJlbWFpbmluZy5wdXNoKG0pO1xuICAgICAgfSBlbHNlIGlmICghYW1iaWVudE9ubHkgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICB0aGlzLnJlc29sdmVNYXJjaEFycml2YWwobSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMubWFyY2hlcyA9IHJlbWFpbmluZztcbiAgfVxuXG4gIHByaXZhdGUgcmVzb2x2ZU1hcmNoQXJyaXZhbChtOiBNYXJjaFBhY2tldCk6IHZvaWQge1xuICAgIGlmIChpc0NpdHlJZChtLnRvKSkge1xuICAgICAgY29uc3QgY2l0eSA9IHRoaXMuY2l0aWVzW20udG9dO1xuICAgICAgY2l0eS5wcmVzc3VyZSA9IE1hdGgubWluKDEwMCwgY2l0eS5wcmVzc3VyZSArIG0uc3RyZW5ndGggKiAwLjcpO1xuICAgICAgY2l0eS5wdWxzZSA9IDAuNzU7XG4gICAgICBpZiAobS5pc0JyZWFrdGhyb3VnaCAmJiBjaXR5LnN0YWxsZWQpIHtcbiAgICAgICAgY2l0eS5zdGFsbGVkID0gZmFsc2U7XG4gICAgICAgIGNpdHkuc3RhbGxUaW1lciA9IDA7XG4gICAgICB9XG4gICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vbWVudHVtICsgKG0uaXNCcmVha3Rocm91Z2ggPyAyLjUgOiAxLjIpKTtcbiAgICB9IGVsc2UgaWYgKGlzQ2hlY2twb2ludElkKG0udG8pKSB7XG4gICAgICBjb25zdCBjcCA9IHRoaXMuY2hlY2twb2ludHNbbS50b107XG4gICAgICBjcC5wdWxzZSA9IDAuODU7XG4gICAgICBpZiAoIWNwLm9wZW5lZCkge1xuICAgICAgICBjcC5xdWV1ZSA9IE1hdGgubWluKDEwMCwgY3AucXVldWUgKyBtLnN0cmVuZ3RoICogMC45NSk7XG4gICAgICAgIGlmICghY3AuZnJvemVuKSB7XG4gICAgICAgICAgY3AucGVhY2VmdWxQcm9ncmVzcyA9IE1hdGgubWluKDEwMCwgY3AucGVhY2VmdWxQcm9ncmVzcyArIG0uc3RyZW5ndGggKiAobS5pc0JyZWFrdGhyb3VnaCA/IDEuMjUgOiAwLjkpKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1vbWVudHVtID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vbWVudHVtICsgKG0uaXNCcmVha3Rocm91Z2ggPyAzLjIgOiAxLjYpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubW9tZW50dW0gPSBNYXRoLm1pbigxMDAsIHRoaXMubW9tZW50dW0gKyAxLjgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckR5bmFtaWNDaGFsbGVuZ2UoZnJvemVuQ291bnQ6IG51bWJlciwgc3RhbGxlZENvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBvcGVuQ2FuZGlkYXRlcyA9IENIRUNLUE9JTlRfSURTLm1hcCgoaWQpID0+IHRoaXMuY2hlY2twb2ludHNbaWRdKS5maWx0ZXIoXG4gICAgICAoY3ApID0+ICFjcC5vcGVuZWQgJiYgIWNwLmZyb3plbiAmJiBjcC5xdWV1ZSA+PSAzNVxuICAgICk7XG5cbiAgICAvLyBQcmVmZXIgdHJpZ2dlcmluZyBhIGd1YXJkIGZyZWV6ZS11cCBpZiBub25lIGFyZSBjdXJyZW50bHkgZnJvemVuXG4gICAgaWYgKGZyb3plbkNvdW50ID09PSAwICYmIG9wZW5DYW5kaWRhdGVzLmxlbmd0aCA+IDAgJiYgKHRoaXMucmFuZCgpIDwgMC42NSB8fCBzdGFsbGVkQ291bnQgPiAwKSkge1xuICAgICAgb3BlbkNhbmRpZGF0ZXMuc29ydCgoYSwgYikgPT4gYi5xdWV1ZSAtIGEucXVldWUpO1xuICAgICAgY29uc3QgdGFyZ2V0ID0gb3BlbkNhbmRpZGF0ZXNbMF07XG4gICAgICB0YXJnZXQuZnJvemVuID0gdHJ1ZTtcbiAgICAgIHRhcmdldC5mcmVlemVUaW1lciA9IDA7XG4gICAgICB0YXJnZXQucHVsc2UgPSAxLjA7XG4gICAgICB0aGlzLnRpY2tlciA9IHtcbiAgICAgICAgdGFnOiAnQUxFUlQgXHUwMEI3IEZST1pFTicsXG4gICAgICAgIHRleHQ6IGBHdWFyZHMgYXQgJHt0YXJnZXQubmFtZX0gaGF2ZSBmcm96ZW4gdW5kZXIgY3Jvd2QgcHJlc3N1cmUhIFNlbGVjdCBpdCAmIHVzZSBEaXBsb21hdGljIEdlc3R1cmUhYCxcbiAgICAgICAgdXJnZW50OiB0cnVlLFxuICAgICAgfTtcbiAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgdHlwZTogJ2ZyZWV6ZScsXG4gICAgICAgIG5vZGVJZDogdGFyZ2V0LmlkLFxuICAgICAgICBsYWJlbDogJ0dVQVJEUyBGUk9aRU4hJyxcbiAgICAgICAgY29sb3I6ICcjZWY1YjViJyxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIE90aGVyd2lzZSBzdGFsbCBhIGNpdHkncyBwb2xpdGljYWwgdGFsa3NcbiAgICBpZiAoc3RhbGxlZENvdW50IDwgMikge1xuICAgICAgY29uc3QgYWN0aXZlQ2l0aWVzID0gQ0lUWV9JRFMubWFwKChpZCkgPT4gdGhpcy5jaXRpZXNbaWRdKS5maWx0ZXIoKGMpID0+ICFjLnN0YWxsZWQpO1xuICAgICAgaWYgKGFjdGl2ZUNpdGllcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHBpY2sgPSBhY3RpdmVDaXRpZXNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIGFjdGl2ZUNpdGllcy5sZW5ndGgpXTtcbiAgICAgICAgcGljay5zdGFsbGVkID0gdHJ1ZTtcbiAgICAgICAgcGljay5zdGFsbFRpbWVyID0gMDtcbiAgICAgICAgcGljay5wdWxzZSA9IDEuMDtcbiAgICAgICAgdGhpcy50aWNrZXIgPSB7XG4gICAgICAgICAgdGFnOiBgJHtwaWNrLm5hbWUudG9VcHBlckNhc2UoKX0gU1RBTExFRGAsXG4gICAgICAgICAgdGV4dDogYE5lZ290aWF0aW9ucyBzdGFsbGVkIGluICR7cGljay5uYW1lfSEgU3BhcmsgYSBCcmVha3Rocm91Z2ggb3IgQ29vcmRpbmF0ZSBhIE1hcmNoLmAsXG4gICAgICAgICAgdXJnZW50OiB0cnVlLFxuICAgICAgICB9O1xuICAgICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgICAgdHlwZTogJ3N0YWxsJyxcbiAgICAgICAgICBub2RlSWQ6IHBpY2suaWQsXG4gICAgICAgICAgbGFiZWw6ICdUQUxLUyBTVEFMTEVEJyxcbiAgICAgICAgICBjb2xvcjogJyNmNmI5NWMnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrQ2hlY2twb2ludHNPcGVuKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgaWQgb2YgQ0hFQ0tQT0lOVF9JRFMpIHtcbiAgICAgIGNvbnN0IGNwID0gdGhpcy5jaGVja3BvaW50c1tpZF07XG4gICAgICBpZiAoIWNwLm9wZW5lZCAmJiAhY3AuZnJvemVuICYmIGNwLnBlYWNlZnVsUHJvZ3Jlc3MgPj0gMTAwKSB7XG4gICAgICAgIGNwLm9wZW5lZCA9IHRydWU7XG4gICAgICAgIGNwLnF1ZXVlID0gTWF0aC5tYXgoMCwgY3AucXVldWUgLSA0MCk7XG4gICAgICAgIGNwLnB1bHNlID0gMS4wO1xuICAgICAgICB0aGlzLnRlbnNpb24gPSBNYXRoLm1heCgwLCB0aGlzLnRlbnNpb24gLSAxNik7XG4gICAgICAgIHRoaXMubW9tZW50dW0gPSBNYXRoLm1pbigxMDAsIHRoaXMubW9tZW50dW0gKyAxNCk7XG4gICAgICAgIHRoaXMuZGVtb25zdHJhdG9ycyArPSAzNTAwMDtcbiAgICAgICAgdGhpcy50aWNrZXIgPSB7XG4gICAgICAgICAgdGFnOiAnR0FURSBPUEVOIScsXG4gICAgICAgICAgdGV4dDogYCR7Y3AubmFtZX0gbGlmdHMgaXRzIGJhcnJpZXIhIEJlcmxpbmVycyBjcm9zcyBwZWFjZWZ1bGx5IGJlbmVhdGggZ2xvd2luZyBjYW5kbGVsaWdodCFgLFxuICAgICAgICAgIHVyZ2VudDogZmFsc2UsXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICB0eXBlOiAnZ2F0ZV9vcGVuJyxcbiAgICAgICAgICBub2RlSWQ6IGNwLmlkLFxuICAgICAgICAgIGxhYmVsOiAnQ0hFQ0tQT0lOVCBPUEVOIScsXG4gICAgICAgICAgY29sb3I6ICcjZmZkOThhJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1ZpY3RvcnkoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBnYXRlc09wZW5lZCA9IENIRUNLUE9JTlRfSURTLmZpbHRlcigoaWQpID0+IHRoaXMuY2hlY2twb2ludHNbaWRdLm9wZW5lZCkubGVuZ3RoO1xuICAgIGlmIChnYXRlc09wZW5lZCA9PT0gQ0hFQ0tQT0lOVF9JRFMubGVuZ3RoIHx8IHRoaXMubW9tZW50dW0gPj0gMTAwKSB7XG4gICAgICAvLyBPcGVuIGFsbCByZW1haW5pbmcgY2hlY2twb2ludHMgZm9yIHRoZSB0cml1bXBoYW50IGZpbmFsZVxuICAgICAgZm9yIChjb25zdCBpZCBvZiBDSEVDS1BPSU5UX0lEUykge1xuICAgICAgICB0aGlzLmNoZWNrcG9pbnRzW2lkXS5vcGVuZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmNoZWNrcG9pbnRzW2lkXS5mcm96ZW4gPSBmYWxzZTtcbiAgICAgICAgdGhpcy5jaGVja3BvaW50c1tpZF0ucGVhY2VmdWxQcm9ncmVzcyA9IDEwMDtcbiAgICAgIH1cbiAgICAgIHRoaXMubW9tZW50dW0gPSAxMDA7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLndvbiA9IHRydWU7XG4gICAgICB0aGlzLnRpY2tlciA9IHtcbiAgICAgICAgdGFnOiAnTk9WIDksIDE5ODknLFxuICAgICAgICB0ZXh0OiAnVEhFIEJFUkxJTiBXQUxMIElTIE9QRU4hIENhbmRsZXMgaWxsdW1pbmF0ZSBhIHJldW5pdGVkIGNpdHkgd2l0aG91dCBhIHNpbmdsZSBzaG90IGZpcmVkLicsXG4gICAgICAgIHVyZ2VudDogZmFsc2UsXG4gICAgICB9O1xuICAgICAgdGhpcy5wdXNoRXZlbnQoeyB0eXBlOiAnd2luJywgbGFiZWw6ICdXQUxMIE9QRU5FRCEnLCBjb2xvcjogJyNmZmQ5OGEnIH0pO1xuICAgIH1cbiAgfVxuXG4gIGdldFNuYXBzaG90KCk6IEdhbWVTbmFwc2hvdCB7XG4gICAgY29uc3QgZGF5UHJvZ3Jlc3MgPSBNYXRoLm1pbig2MCwgKHRoaXMubW9tZW50dW0gLyAxMDApICogNjApO1xuICAgIGNvbnN0IGdhdGVzT3BlbmVkID0gQ0hFQ0tQT0lOVF9JRFMuZmlsdGVyKChpZCkgPT4gdGhpcy5jaGVja3BvaW50c1tpZF0ub3BlbmVkKS5sZW5ndGg7XG5cbiAgICBsZXQgcGhhc2VMYWJlbCA9IEhJU1RPUklDQUxfUEhBU0VTWzBdLmxhYmVsO1xuICAgIGZvciAoY29uc3QgcGhhc2Ugb2YgSElTVE9SSUNBTF9QSEFTRVMpIHtcbiAgICAgIGlmICh0aGlzLm1vbWVudHVtID49IHBoYXNlLm1pbk1vbWVudHVtKSB7XG4gICAgICAgIHBoYXNlTGFiZWwgPSBwaGFzZS5sYWJlbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHdvbjogdGhpcy53b24sXG4gICAgICBsb3NzUmVhc29uOiB0aGlzLmxvc3NSZWFzb24sXG4gICAgICBlbGFwc2VkOiB0aGlzLmVsYXBzZWQsXG4gICAgICBkYXlQcm9ncmVzcyxcbiAgICAgIGRhdGVMYWJlbDogZm9ybWF0SGlzdG9yaWNhbERhdGUoZGF5UHJvZ3Jlc3MpLFxuICAgICAgcGhhc2VMYWJlbCxcbiAgICAgIG1vbWVudHVtOiBNYXRoLnJvdW5kKHRoaXMubW9tZW50dW0gKiAxMCkgLyAxMCxcbiAgICAgIHRlbnNpb246IE1hdGgucm91bmQodGhpcy50ZW5zaW9uICogMTApIC8gMTAsXG4gICAgICBkaXBsb21hY3k6IE1hdGgucm91bmQodGhpcy5kaXBsb21hY3kpLFxuICAgICAgc2NvcmU6IHRoaXMuZGVtb25zdHJhdG9ycyxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKDEwMCAtIHRoaXMudGVuc2lvbikpLFxuICAgICAgZ2F0ZXNPcGVuZWQsXG4gICAgICBkZWVzY2FsYXRpb25zOiB0aGlzLmRlZXNjYWxhdGlvbnMsXG4gICAgICBzZWxlY3RlZE5vZGU6IHRoaXMuc2VsZWN0ZWROb2RlLFxuICAgICAgY2l0aWVzOiB0aGlzLmNpdGllcyxcbiAgICAgIGNoZWNrcG9pbnRzOiB0aGlzLmNoZWNrcG9pbnRzLFxuICAgICAgbWFyY2hlczogdGhpcy5tYXJjaGVzLFxuICAgICAgdGlja2VyOiB0aGlzLnRpY2tlcixcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBzZWxlY3RlZE5vZGU6IHRoaXMuc2VsZWN0ZWROb2RlLFxuICAgICAgICBkaXBsb21hY3k6IE1hdGgucm91bmQodGhpcy5kaXBsb21hY3kpLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgU291bmRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjQyLFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdjYW5kbGVzX2Jlcmxpbl9tdXRlX3YxJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNjAsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2F1dHVtbjg5Lm1wMycsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIG1hcmNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9tYXJjaC53YXYnLFxuICAgICAgZGlwbG9tYWN5OiAnYXNzZXRzL2F1ZGlvL3NmeF9kaXBsb21hY3kud2F2JyxcbiAgICAgIGZyZWV6ZTogJ2Fzc2V0cy9hdWRpby9zZnhfZnJlZXplLndhdicsXG4gICAgICBvcGVuOiAnYXNzZXRzL2F1ZGlvL3NmeF9vcGVuLndhdicsXG4gICAgICByZXJvdXRlOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZXJvdXRlLndhdicsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCAmJiB0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuNDIsIGZhZGVNczogMTIwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5Q2xpY2soKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIHsgdm9sdW1lOiAwLjQ1LCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwbGF5TWFyY2goKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdtYXJjaCcsIHsgdm9sdW1lOiAwLjYsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHBsYXlEaXBsb21hY3koKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkaXBsb21hY3knLCB7IHZvbHVtZTogMC43Miwgaml0dGVyOiAwLjAzIH0pO1xuICB9XG5cbiAgcGxheUZyZWV6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2ZyZWV6ZScsIHsgdm9sdW1lOiAwLjY4LCBtaW5HYXBNczogMzUwIH0pO1xuICB9XG5cbiAgcGxheU9wZW4oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdvcGVuJywgeyB2b2x1bWU6IDAuODUsIG1pbkdhcE1zOiAzMDAgfSk7XG4gIH1cblxuICBwbGF5UmVyb3V0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3Jlcm91dGUnLCB7IHZvbHVtZTogMC41NSwgaml0dGVyOiAwLjA1IH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQUNUSU9OX0NPU1RTIH0gZnJvbSAnLi4vZGF0YS9jYW1wYWlnbic7XG5pbXBvcnQgeyBpc0NoZWNrcG9pbnRJZCwgaXNDaXR5SWQgfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQWN0aW9uSWQsIEdhbWVTbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uQWN0aW9uOiAoYWN0aW9uOiBBY3Rpb25JZCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgaHVkTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxheWVyJykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGh1ZERhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRhdGUnKSE7XG4gIHByaXZhdGUgaHVkUGhhc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBoYXNlJykhO1xuICBwcml2YXRlIGh1ZE1vbWVudHVtVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1tb21lbnR1bS12YWwnKSE7XG4gIHByaXZhdGUgaHVkTW9tZW50dW1CYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1vbWVudHVtLWJhcicpITtcbiAgcHJpdmF0ZSBodWRUZW5zaW9uVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10ZW5zaW9uLXZhbCcpITtcbiAgcHJpdmF0ZSBodWRUZW5zaW9uQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10ZW5zaW9uLWJhcicpITtcbiAgcHJpdmF0ZSBodWREaXBsb21hY3lWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRpcGxvbWFjeS12YWwnKSE7XG4gIHByaXZhdGUgaHVkRGlwbG9tYWN5QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kaXBsb21hY3ktYmFyJykhO1xuICBwcml2YXRlIGh1ZFZpZ2lscyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdmlnaWxzJykhO1xuXG4gIHByaXZhdGUgdGlja2VyVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpY2tlci10YWcnKSE7XG4gIHByaXZhdGUgdGlja2VyVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aWNrZXItdGV4dCcpITtcblxuICBwcml2YXRlIGRvY2tUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb2NrLXRpdGxlJykhO1xuICBwcml2YXRlIGRvY2tTdGF0dXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9jay1zdGF0dXMnKSE7XG4gIHByaXZhdGUgZG9ja01ldGEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9jay1tZXRhJykhO1xuICBwcml2YXRlIGRvY2tBY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RvY2stYWN0aW9ucycpITtcblxuICBwcml2YXRlIGVuZEtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQta2lja2VyJykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kZXNjJykhO1xuICBwcml2YXRlIGVuZFZpZ2lscyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdmlnaWxzJykhO1xuICBwcml2YXRlIGVuZEdhdGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1nYXRlcycpITtcbiAgcHJpdmF0ZSBlbmREZWVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVlc2MnKSE7XG5cbiAgcHJpdmF0ZSBsYXN0RG9ja01vZGUgPSAnJztcbiAgcHJpdmF0ZSBpc1RvdWNoID0gd2luZG93Lm1hdGNoTWVkaWEoJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcztcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IEh1ZENhbGxiYWNrcztcblxuICBjb25zdHJ1Y3RvcihjYWxsYmFja3M6IEh1ZENhbGxiYWNrcykge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5idG5TdGFydC5kaXNhYmxlZCkge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXJ0KCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc3RhcnQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNVVRFJyA6ICdTRlgnO1xuICAgIH0pO1xuICB9XG5cbiAgc2V0UmVhZHkobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdCRUdJTiBXQVRDSCc7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTVVURScgOiAnU0ZYJztcbiAgfVxuXG4gIHJlbmRlcihzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1RpdGxlID0gc25hcC5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNFbmQgPSBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNFbmQpO1xuXG4gICAgaWYgKGlzVGl0bGUpIHJldHVybjtcblxuICAgIHRoaXMuaHVkRGF0ZS50ZXh0Q29udGVudCA9IHNuYXAuZGF0ZUxhYmVsO1xuICAgIHRoaXMuaHVkUGhhc2UudGV4dENvbnRlbnQgPSBzbmFwLnBoYXNlTGFiZWw7XG5cbiAgICBjb25zdCBtb21QY3QgPSBNYXRoLnJvdW5kKHNuYXAubW9tZW50dW0pO1xuICAgIGNvbnN0IHRlblBjdCA9IE1hdGgucm91bmQoc25hcC50ZW5zaW9uKTtcbiAgICBjb25zdCBkaXBWYWwgPSBNYXRoLnJvdW5kKHNuYXAuZGlwbG9tYWN5KTtcblxuICAgIHRoaXMuaHVkTW9tZW50dW1WYWwudGV4dENvbnRlbnQgPSBgJHttb21QY3R9JWA7XG4gICAgdGhpcy5odWRNb21lbnR1bUJhci5zdHlsZS53aWR0aCA9IGAke21vbVBjdH0lYDtcblxuICAgIHRoaXMuaHVkVGVuc2lvblZhbC50ZXh0Q29udGVudCA9IGAke3RlblBjdH0lYDtcbiAgICB0aGlzLmh1ZFRlbnNpb25CYXIuc3R5bGUud2lkdGggPSBgJHt0ZW5QY3R9JWA7XG5cbiAgICB0aGlzLmh1ZERpcGxvbWFjeVZhbC50ZXh0Q29udGVudCA9IGAke2RpcFZhbH1gO1xuICAgIHRoaXMuaHVkRGlwbG9tYWN5QmFyLnN0eWxlLndpZHRoID0gYCR7ZGlwVmFsfSVgO1xuXG4gICAgdGhpcy5odWRWaWdpbHMudGV4dENvbnRlbnQgPSBzbmFwLnNjb3JlLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycpO1xuXG4gICAgdGhpcy50aWNrZXJUYWcudGV4dENvbnRlbnQgPSBzbmFwLnRpY2tlci50YWc7XG4gICAgdGhpcy50aWNrZXJUYWcuY2xhc3NMaXN0LnRvZ2dsZSgndXJnZW50Jywgc25hcC50aWNrZXIudXJnZW50KTtcbiAgICB0aGlzLnRpY2tlclRleHQudGV4dENvbnRlbnQgPSBzbmFwLnRpY2tlci50ZXh0O1xuXG4gICAgdGhpcy5yZW5kZXJEb2NrKHNuYXApO1xuXG4gICAgaWYgKGlzRW5kKSB7XG4gICAgICBpZiAoc25hcC53b24pIHtcbiAgICAgICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSAnTk9WRU1CRVIgOSwgMTk4OSBcdTAwQjcgUEVBQ0VGVUwgUkVVTklGSUNBVElPTic7XG4gICAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnVGhlIFdhbGwgT3BlbnMnO1xuICAgICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdDYW5kbGVsaWdodCB2aWdpbHMgZnJvbSBXYXJzYXcsIEJ1ZGFwZXN0LCBQcmFndWUsIGFuZCBMZWlwemlnIGNvbnZlcmdlZCBpbiBwZWFjZS4gQmVybGluXHUyMDE5cyBib3JkZXIgZ2F0ZXMgbGlmdGVkIHdpdGhvdXQgYmxvb2RzaGVkIGFzIGRhd24gYnJva2Ugb3ZlciBhIHVuaXRlZCBjaXR5Lic7XG4gICAgICAgIHRoaXMuYnRuUmVzdGFydC50ZXh0Q29udGVudCA9ICdQTEFZIEFHQUlOJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gYCR7c25hcC5kYXRlTGFiZWx9IFx1MDBCNyBUUkFOU0lUSU9OIEhBTFRFRGA7XG4gICAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnQm9yZGVyIERlYWRsb2NrJztcbiAgICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID0gc25hcC5sb3NzUmVhc29uO1xuICAgICAgICB0aGlzLmJ0blJlc3RhcnQudGV4dENvbnRlbnQgPSAnUkVUUlkgV0FUQ0gnO1xuICAgICAgfVxuICAgICAgdGhpcy5lbmRWaWdpbHMudGV4dENvbnRlbnQgPSBzbmFwLnNjb3JlLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycpO1xuICAgICAgdGhpcy5lbmRHYXRlcy50ZXh0Q29udGVudCA9IGAke3NuYXAuZ2F0ZXNPcGVuZWR9IC8gM2A7XG4gICAgICB0aGlzLmVuZERlZXNjLnRleHRDb250ZW50ID0gYCR7c25hcC5kZWVzY2FsYXRpb25zfWA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEb2NrKHNuYXA6IEdhbWVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlkID0gc25hcC5zZWxlY3RlZE5vZGU7XG5cbiAgICBpZiAoaXNDaXR5SWQoaWQpKSB7XG4gICAgICBjb25zdCBjaXR5ID0gc25hcC5jaXRpZXNbaWRdO1xuICAgICAgdGhpcy5kb2NrVGl0bGUudGV4dENvbnRlbnQgPSBjaXR5Lm5hbWU7XG4gICAgICB0aGlzLmRvY2tTdGF0dXMudGV4dENvbnRlbnQgPSBjaXR5LnN0YWxsZWQgPyAnU1RBTExFRCcgOiAnQUNUSVZFJztcbiAgICAgIHRoaXMuZG9ja1N0YXR1cy5jbGFzc05hbWUgPSBgZG9jay1zdGF0dXMgJHtjaXR5LnN0YWxsZWQgPyAnd2FybicgOiAnJ31gO1xuICAgICAgdGhpcy5kb2NrTWV0YS50ZXh0Q29udGVudCA9IGAke2NpdHkuc3VidGl0bGV9IFx1MDBCNyBQcmVzc3VyZSAke01hdGgucm91bmQoY2l0eS5wcmVzc3VyZSl9JSBcdTAwQjcgJHtjaXR5LmRlbW9uc3RyYXRvcnMudG9Mb2NhbGVTdHJpbmcoJ2VuLVVTJyl9IHZpZ2lsc2A7XG5cbiAgICAgIGNvbnN0IG1vZGVLZXkgPSBgY2l0eToke2lkfWA7XG4gICAgICBpZiAodGhpcy5sYXN0RG9ja01vZGUgIT09IG1vZGVLZXkpIHtcbiAgICAgICAgdGhpcy5sYXN0RG9ja01vZGUgPSBtb2RlS2V5O1xuICAgICAgICB0aGlzLmRvY2tBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICAgICAgICB0aGlzLmFkZEFjdGlvbkJ0bihcbiAgICAgICAgICAnY29vcmRpbmF0ZV9tYXJjaCcsXG4gICAgICAgICAgdGhpcy5pc1RvdWNoID8gJ0Nvb3JkaW5hdGUgTWFyY2gnIDogJ0Nvb3JkaW5hdGUgTWFyY2ggW1FdJyxcbiAgICAgICAgICBgQ29zdCAke0FDVElPTl9DT1NUUy5jb29yZGluYXRlX21hcmNofSBEaXAgXHUwMEI3IFNlbmQgY29sdW1uYFxuICAgICAgICApO1xuICAgICAgICB0aGlzLmFkZEFjdGlvbkJ0bihcbiAgICAgICAgICAnc3BhcmtfYnJlYWt0aHJvdWdoJyxcbiAgICAgICAgICB0aGlzLmlzVG91Y2ggPyAnU3BhcmsgQnJlYWt0aHJvdWdoJyA6ICdTcGFyayBCcmVha3Rocm91Z2ggW1ddJyxcbiAgICAgICAgICBgQ29zdCAke0FDVElPTl9DT1NUUy5zcGFya19icmVha3Rocm91Z2h9IERpcCBcdTAwQjcgQ2xlYXIgc3RhbGxgXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGJ1dHRvbnMgPSB0aGlzLmRvY2tBY3Rpb25zLnF1ZXJ5U2VsZWN0b3JBbGwoJ2J1dHRvbicpO1xuICAgICAgY29uc3QgbWFyY2hCdG4gPSBidXR0b25zWzBdIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgYnJlYWtCdG4gPSBidXR0b25zWzFdIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKG1hcmNoQnRuKSB7XG4gICAgICAgIG1hcmNoQnRuLmRpc2FibGVkID0gc25hcC5kaXBsb21hY3kgPCBBQ1RJT05fQ09TVFMuY29vcmRpbmF0ZV9tYXJjaCB8fCBjaXR5LmNvb2xkb3duID4gMDtcbiAgICAgIH1cbiAgICAgIGlmIChicmVha0J0bikge1xuICAgICAgICBicmVha0J0bi5kaXNhYmxlZCA9IHNuYXAuZGlwbG9tYWN5IDwgQUNUSU9OX0NPU1RTLnNwYXJrX2JyZWFrdGhyb3VnaCB8fCBjaXR5LmNvb2xkb3duID4gMDtcbiAgICAgICAgYnJlYWtCdG4uY2xhc3NMaXN0LnRvZ2dsZSgndXJnZW50LWFjdGlvbicsIGNpdHkuc3RhbGxlZCAmJiAhYnJlYWtCdG4uZGlzYWJsZWQpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoaXNDaGVja3BvaW50SWQoaWQpKSB7XG4gICAgICBjb25zdCBjcCA9IHNuYXAuY2hlY2twb2ludHNbaWRdO1xuICAgICAgdGhpcy5kb2NrVGl0bGUudGV4dENvbnRlbnQgPSBjcC5uYW1lO1xuXG4gICAgICBpZiAoY3Aub3BlbmVkKSB7XG4gICAgICAgIHRoaXMuZG9ja1N0YXR1cy50ZXh0Q29udGVudCA9ICdHQVRFIE9QRU4nO1xuICAgICAgICB0aGlzLmRvY2tTdGF0dXMuY2xhc3NOYW1lID0gJ2RvY2stc3RhdHVzIG9wZW4nO1xuICAgICAgfSBlbHNlIGlmIChjcC5mcm96ZW4pIHtcbiAgICAgICAgdGhpcy5kb2NrU3RhdHVzLnRleHRDb250ZW50ID0gJ0dVQVJEUyBGUk9aRU4nO1xuICAgICAgICB0aGlzLmRvY2tTdGF0dXMuY2xhc3NOYW1lID0gJ2RvY2stc3RhdHVzIGRhbmdlcic7XG4gICAgICB9IGVsc2UgaWYgKGNwLnF1ZXVlID4gNzUpIHtcbiAgICAgICAgdGhpcy5kb2NrU3RhdHVzLnRleHRDb250ZW50ID0gJ0NST1dERUQnO1xuICAgICAgICB0aGlzLmRvY2tTdGF0dXMuY2xhc3NOYW1lID0gJ2RvY2stc3RhdHVzIHdhcm4nO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5kb2NrU3RhdHVzLnRleHRDb250ZW50ID0gJ01PTklUT1JJTkcnO1xuICAgICAgICB0aGlzLmRvY2tTdGF0dXMuY2xhc3NOYW1lID0gJ2RvY2stc3RhdHVzJztcbiAgICAgIH1cblxuICAgICAgdGhpcy5kb2NrTWV0YS50ZXh0Q29udGVudCA9IGNwLm9wZW5lZFxuICAgICAgICA/ICdCYXJyaWVyIHJhaXNlZCEgQ2l0aXplbnMgY3Jvc3MgZnJlZWx5IGJlbmVhdGggY2FuZGxlbGlnaHQuJ1xuICAgICAgICA6IGBRdWV1ZSAke01hdGgucm91bmQoY3AucXVldWUpfSUgXHUwMEI3IE9wZW5pbmcgUHJvZ3Jlc3MgJHtNYXRoLnJvdW5kKGNwLnBlYWNlZnVsUHJvZ3Jlc3MpfSVgO1xuXG4gICAgICBjb25zdCBtb2RlS2V5ID0gYGNwOiR7aWR9YDtcbiAgICAgIGlmICh0aGlzLmxhc3REb2NrTW9kZSAhPT0gbW9kZUtleSkge1xuICAgICAgICB0aGlzLmxhc3REb2NrTW9kZSA9IG1vZGVLZXk7XG4gICAgICAgIHRoaXMuZG9ja0FjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgICAgIHRoaXMuYWRkQWN0aW9uQnRuKFxuICAgICAgICAgICdyZXJvdXRlX21hcmNoZXJzJyxcbiAgICAgICAgICB0aGlzLmlzVG91Y2ggPyAnUmVyb3V0ZSBNYXJjaGVycycgOiAnUmVyb3V0ZSBNYXJjaGVycyBbUV0nLFxuICAgICAgICAgIGBDb3N0ICR7QUNUSU9OX0NPU1RTLnJlcm91dGVfbWFyY2hlcnN9IERpcCBcdTAwQjcgRWFzZSBxdWV1ZWBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5hZGRBY3Rpb25CdG4oXG4gICAgICAgICAgJ2RpcGxvbWF0aWNfZ2VzdHVyZScsXG4gICAgICAgICAgdGhpcy5pc1RvdWNoID8gJ0RpcGxvbWF0aWMgR2VzdHVyZScgOiAnRGlwbG9tYXRpYyBHZXN0dXJlIFtFXScsXG4gICAgICAgICAgYENvc3QgJHtBQ1RJT05fQ09TVFMuZGlwbG9tYXRpY19nZXN0dXJlfSBEaXAgXHUwMEI3IENhbG0gZ3VhcmRzYFxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBidXR0b25zID0gdGhpcy5kb2NrQWN0aW9ucy5xdWVyeVNlbGVjdG9yQWxsKCdidXR0b24nKTtcbiAgICAgIGNvbnN0IHJlcm91dGVCdG4gPSBidXR0b25zWzBdIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgZGlwQnRuID0gYnV0dG9uc1sxXSBhcyBIVE1MQnV0dG9uRWxlbWVudCB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChyZXJvdXRlQnRuKSB7XG4gICAgICAgIHJlcm91dGVCdG4uZGlzYWJsZWQgPVxuICAgICAgICAgIGNwLm9wZW5lZCB8fCBjcC5xdWV1ZSA8IDEwIHx8IHNuYXAuZGlwbG9tYWN5IDwgQUNUSU9OX0NPU1RTLnJlcm91dGVfbWFyY2hlcnMgfHwgY3AuY29vbGRvd24gPiAwO1xuICAgICAgICByZXJvdXRlQnRuLmNsYXNzTGlzdC50b2dnbGUoJ3VyZ2VudC1hY3Rpb24nLCAhY3AuZnJvemVuICYmIGNwLnF1ZXVlID4gNzUgJiYgIXJlcm91dGVCdG4uZGlzYWJsZWQpO1xuICAgICAgfVxuICAgICAgaWYgKGRpcEJ0bikge1xuICAgICAgICBkaXBCdG4uZGlzYWJsZWQgPSBjcC5vcGVuZWQgfHwgc25hcC5kaXBsb21hY3kgPCBBQ1RJT05fQ09TVFMuZGlwbG9tYXRpY19nZXN0dXJlIHx8IGNwLmNvb2xkb3duID4gMDtcbiAgICAgICAgZGlwQnRuLmNsYXNzTGlzdC50b2dnbGUoJ3VyZ2VudC1hY3Rpb24nLCBjcC5mcm96ZW4gJiYgIWRpcEJ0bi5kaXNhYmxlZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZGRBY3Rpb25CdG4oYWN0aW9uOiBBY3Rpb25JZCwgbmFtZTogc3RyaW5nLCBzdWI6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgYnRuLmNsYXNzTmFtZSA9ICdhY3Rpb24tYnRuJztcbiAgICBidG4uaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwiYnRuLW5hbWVcIj4ke25hbWV9PC9zcGFuPjxzcGFuIGNsYXNzPVwiYnRuLXN1YlwiPiR7c3VifTwvc3Bhbj5gO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQWN0aW9uKGFjdGlvbik7XG4gICAgfSk7XG4gICAgdGhpcy5kb2NrQWN0aW9ucy5hcHBlbmRDaGlsZChidG4pO1xuICB9XG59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QUFXLENBQUMsTUFBTTtBQUN4QyxZQUFNLE9BQU8sSUFBSSxZQUFZO0FBQzdCLFVBQUksS0FBSyxXQUFXLFlBQVksRUFBRSxRQUFRLFdBQVcsRUFBRSxRQUFRLE1BQU07QUFDbkUsa0JBQVU7QUFDVjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLEtBQUssV0FBVyxVQUFXO0FBRS9CLFlBQU0sTUFBTSxFQUFFLElBQUksWUFBWTtBQUM5QixZQUFNLFNBQWlDO0FBQUEsUUFDckMsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLE1BQ1A7QUFDQSxVQUFJLE9BQU8sR0FBRyxHQUFHO0FBQ2YsbUJBQVcsT0FBTyxHQUFHLENBQUM7QUFDdEI7QUFBQSxNQUNGO0FBRUEsVUFBSSxRQUFRLEtBQUs7QUFDZixjQUFNLFdBQVc7QUFDakI7QUFBQSxNQUNGO0FBRUEsVUFBSSxTQUFTLEtBQUssWUFBWSxHQUFHO0FBQy9CLFlBQUksUUFBUSxJQUFLLGVBQWMsa0JBQWtCO0FBQUEsaUJBQ3hDLFFBQVEsT0FBTyxRQUFRLE9BQU8sUUFBUSxJQUFLLGVBQWMsb0JBQW9CO0FBQUEsTUFDeEYsV0FBVyxlQUFlLEtBQUssWUFBWSxHQUFHO0FBQzVDLFlBQUksUUFBUSxJQUFLLGVBQWMsa0JBQWtCO0FBQUEsaUJBQ3hDLFFBQVEsT0FBTyxRQUFRLE9BQU8sUUFBUSxJQUFLLGVBQWMsb0JBQW9CO0FBQUEsTUFDeEY7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLE9BQU8sSUFBSSxZQUFZO0FBQUEsTUFDdkIsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLEtBQUssRUFBRTtBQUFBLFFBQ2I7QUFDQSxnQkFBUTtBQUNSLGtCQUFVLFlBQVksRUFBRTtBQUFBLE1BQzFCO0FBQUEsTUFDQSxRQUFRO0FBQ04sa0JBQVUsVUFBVSxJQUFJO0FBQUEsTUFDMUI7QUFBQSxNQUNBLFNBQVM7QUFDUCxrQkFBVSxVQUFVLEtBQUs7QUFBQSxNQUMzQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFlBQVU7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgImIiLCAiUGhhc2VyIl0KfQo=
