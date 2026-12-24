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

  // ../tmp/pf-build-phaser-shim-8VGv6v/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-8VGv6v/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/TrailScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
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
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser.default.Textures.WrapMode.REPEAT && f?.u0 === 0 && f?.v0 === 1 && f?.u1 === 1 && f?.v1 === 0;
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
  var TrailScene = class extends import_phaser.default.Scene {
    sim;
    bgPrairie;
    bgMountains;
    bgTrail;
    riverGraphics;
    propLandmark;
    propSettlement;
    propBison;
    wagonSprite;
    fxGraphics;
    overlayGraphics;
    overlayBannerText;
    overlaySubText;
    scrollDist = 0;
    animTime = 0;
    weatherDrops = [];
    dustPuffs = [];
    resizeHandler;
    constructor() {
      super({ key: "TrailScene" });
    }
    bindSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("bg_prairie", "assets/backgrounds/bg_prairie.png");
      this.load.image("bg_mountains", "assets/backgrounds/bg_mountains.png");
      this.load.image("bg_trail", "assets/backgrounds/bg_foreground_trail.png");
      this.load.image("wagon", "assets/sprites/wagon.png");
      this.load.image("bison_herd", "assets/sprites/bison_herd.png");
      this.load.image("settlement", "assets/sprites/settlement.png");
      this.load.image("landmark_rock", "assets/sprites/landmark_rock.png");
    }
    create() {
      this.scrollDist = 0;
      this.animTime = 0;
      this.weatherDrops = [];
      this.dustPuffs = [];
      const w = this.scale.width;
      const h = this.scale.height;
      this.bgPrairie = this.add.tileSprite(0, 0, w, h, "bg_prairie").setOrigin(0, 0).setDepth(1);
      this.bgMountains = this.add.tileSprite(0, 0, w, h, "bg_mountains").setOrigin(0, 0).setDepth(2);
      this.riverGraphics = this.add.graphics().setDepth(3);
      this.propLandmark = this.add.image(w * 0.85, h * 0.56, "landmark_rock").setOrigin(0.5, 1).setDepth(4).setVisible(false);
      this.propSettlement = this.add.image(w * 0.78, h * 0.64, "settlement").setOrigin(0.5, 1).setDepth(5).setVisible(false);
      this.propBison = this.add.image(w * 0.7, h * 0.66, "bison_herd").setOrigin(0.5, 1).setDepth(6).setVisible(false);
      this.bgTrail = this.add.tileSprite(0, 0, w, h, "bg_trail").setOrigin(0, 0).setDepth(7);
      this.wagonSprite = this.add.image(w * 0.28, h * 0.74, "wagon").setOrigin(0.5, 0.92).setDepth(8);
      this.fxGraphics = this.add.graphics().setDepth(9);
      this.overlayGraphics = this.add.graphics().setDepth(10);
      this.overlayBannerText = this.add.text(w * 0.5, h * 0.22, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#fdf3dc",
        stroke: "#1d2c34",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(11).setVisible(false);
      this.overlaySubText = this.add.text(w * 0.5, h * 0.27, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        color: "#f3d492",
        stroke: "#1d2c34",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5).setDepth(11).setVisible(false);
      for (let i = 0; i < 65; i++) {
        this.weatherDrops.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: -40 - Math.random() * 50,
          vy: 140 + Math.random() * 140,
          size: 1.5 + Math.random() * 2.5,
          alpha: 0.35 + Math.random() * 0.45
        });
      }
      this.layoutScene(w, h);
      this.resizeHandler = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
    }
    layoutScene(w, h) {
      const skyScale = Math.max(w / 2048, h / 1024);
      this.bgPrairie.setPosition(0, 0).setSize(w, h).setTileScale(skyScale, skyScale);
      const mScale = Math.max(w / 2048, h * 0.72 / 1024);
      const mHeight = 1024 * mScale;
      this.bgMountains.setPosition(0, Math.round(h * 0.68 - mHeight * 0.72)).setSize(w, Math.round(mHeight)).setTileScale(mScale, mScale);
      const tScale = Math.max(w / 2048, h * 0.64 / 1024);
      const tHeight = 1024 * tScale;
      this.bgTrail.setPosition(0, Math.round(h - tHeight * 0.86)).setSize(w, Math.round(tHeight)).setTileScale(tScale, tScale);
      const wagonScale = Math.max(0.32, Math.min(0.68, h / 860));
      this.wagonSprite.setScale(wagonScale);
      this.wagonSprite.setPosition(w * 0.28, h * 0.78);
      const propScale = wagonScale * 0.92;
      this.propLandmark.setScale(propScale * 1.15);
      this.propSettlement.setScale(propScale * 0.85);
      this.propBison.setScale(propScale * 0.68);
      this.overlayBannerText.setPosition(w * 0.5, Math.max(92, h * 0.2));
      this.overlaySubText.setPosition(w * 0.5, Math.max(114, h * 0.25));
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      if (this.sim) {
        this.sim.step(dt);
      }
      const st = this.sim?.state;
      const w = this.scale.width;
      const h = this.scale.height;
      const isTitleRolling = !st || st.screen === "title" || st.screen === "outfitting";
      const isMoving = isTitleRolling || st.screen === "playing" && !st.paused && !st.activeEncounter && st.pace !== "halt";
      const speed = isTitleRolling ? 52 : !isMoving ? 0 : st.pace === "grueling" ? 112 : 72;
      this.scrollDist += speed * dt;
      this.bgPrairie.tilePositionX = this.scrollDist * 0.12;
      this.bgMountains.tilePositionX = this.scrollDist * 0.34;
      this.bgTrail.tilePositionX = this.scrollDist * 1.05;
      if (st) {
        const elevNorm = Math.max(0, Math.min(1, (st.player.elevation - 800) / 7400));
        const mScale = Math.max(w / 2048, h * 0.72 / 1024);
        const mHeight = 1024 * mScale;
        const targetY = Math.round(h * (0.72 - elevNorm * 0.16) - mHeight * 0.72);
        this.bgMountains.y = import_phaser.default.Math.Linear(this.bgMountains.y, targetY, 0.05);
        this.applySeasonalTint(st);
      }
      const baseWagonY = h * 0.78;
      if (isMoving) {
        const bobFreq = st?.pace === "grueling" ? 11 : 7.5;
        this.wagonSprite.y = baseWagonY + Math.sin(this.animTime * bobFreq) * 2.5;
        this.wagonSprite.rotation = Math.sin(this.animTime * (bobFreq * 0.5)) * 0.012;
        if (Math.random() < 0.35) {
          this.dustPuffs.push({
            x: this.wagonSprite.x - this.wagonSprite.displayWidth * 0.24,
            y: baseWagonY - 4 + (Math.random() - 0.5) * 8,
            vx: -speed * 0.65 - Math.random() * 20,
            vy: -12 - Math.random() * 16,
            r: 4 + Math.random() * 5,
            life: 0,
            maxLife: 0.55 + Math.random() * 0.35
          });
        }
      } else {
        this.wagonSprite.y = import_phaser.default.Math.Linear(this.wagonSprite.y, baseWagonY, 0.15);
        this.wagonSprite.rotation = import_phaser.default.Math.Linear(this.wagonSprite.rotation, 0, 0.15);
      }
      this.updateScenicProps(st, w, h);
      this.drawRiverBand(st, w, h);
      this.drawFx(st, dt, w, h);
      this.drawEcologicalOverlay(st, w, h);
    }
    applySeasonalTint(st) {
      let skyTint = 16777215;
      if (st.weather === "October Snow") {
        skyTint = 12966122;
      } else if (st.weather === "Autumn Chill") {
        skyTint = 15916998;
      } else if (st.weather === "Summer Heat" || st.weather === "Dust Squall") {
        skyTint = 16773332;
      } else if (st.weather === "Spring Rain") {
        skyTint = 14148842;
      }
      this.bgPrairie.setTint(skyTint);
      this.bgMountains.setTint(st.weather === "October Snow" ? 14280949 : skyTint);
    }
    updateScenicProps(st, w, h) {
      if (!st || st.screen === "title" || st.screen === "outfitting") {
        this.propBison.setVisible(true);
        const bx = (w * 1.2 - this.scrollDist * 0.42 % (w * 1.5) + w * 1.5) % (w * 1.5) - w * 0.2;
        this.propBison.setPosition(bx, h * 0.64);
        this.propLandmark.setVisible(false);
        this.propSettlement.setVisible(false);
        return;
      }
      if (st.bisonNearby) {
        this.propBison.setVisible(true);
        const bx = (w * 1.15 - this.scrollDist * 0.45 % (w * 1.45) + w * 1.45) % (w * 1.45) - w * 0.15;
        this.propBison.setPosition(bx, h * 0.635 + Math.sin(this.animTime * 2) * 1.5);
      } else {
        this.propBison.setVisible(false);
      }
      if (st.settlementNearby) {
        this.propSettlement.setVisible(true);
        this.propSettlement.setPosition(w * 0.74, h * 0.63);
      } else {
        this.propSettlement.setVisible(false);
      }
      if (st.landmarkNearby) {
        this.propLandmark.setVisible(true);
        this.propLandmark.setPosition(w * 0.66, h * 0.58);
      } else {
        this.propLandmark.setVisible(false);
      }
    }
    drawRiverBand(st, w, h) {
      this.riverGraphics.clear();
      if (!st || !st.riverApproaching) return;
      const ry = h * 0.64;
      this.riverGraphics.fillStyle(3896985, 0.72);
      this.riverGraphics.fillRect(0, ry, w, h * 0.055);
      this.riverGraphics.lineStyle(2, 13232373, 0.55);
      for (let i = 0; i < 10; i++) {
        const rx = ((i * 170 - this.animTime * 55) % (w + 120) + w + 120) % (w + 120) - 60;
        const wy = ry + 6 + i % 3 * 8;
        this.riverGraphics.beginPath();
        this.riverGraphics.moveTo(rx, wy);
        this.riverGraphics.lineTo(rx + 46, wy);
        this.riverGraphics.strokePath();
      }
    }
    drawFx(st, dt, w, h) {
      this.fxGraphics.clear();
      for (let i = this.dustPuffs.length - 1; i >= 0; i--) {
        const p = this.dustPuffs[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.dustPuffs.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const alpha = (1 - p.life / p.maxLife) * 0.35;
        this.fxGraphics.fillStyle(14271132, alpha);
        this.fxGraphics.fillCircle(p.x, p.y, p.r * (1 + p.life * 1.4));
      }
      if (!st) return;
      const weather = st.weather;
      if (weather === "Spring Rain" || weather === "October Snow" || weather === "Dust Squall") {
        for (const d of this.weatherDrops) {
          if (weather === "Spring Rain") {
            d.x += d.vx * 1.4 * dt;
            d.y += d.vy * 2.1 * dt;
            this.fxGraphics.lineStyle(1.3, 13098990, d.alpha);
            this.fxGraphics.beginPath();
            this.fxGraphics.moveTo(d.x, d.y);
            this.fxGraphics.lineTo(d.x - 5, d.y + 13);
            this.fxGraphics.strokePath();
          } else if (weather === "October Snow") {
            d.x += (d.vx * 0.6 + Math.sin(this.animTime * 2 + d.y * 0.02) * 24) * dt;
            d.y += d.vy * 0.55 * dt;
            this.fxGraphics.fillStyle(16777215, d.alpha + 0.2);
            this.fxGraphics.fillCircle(d.x, d.y, d.size + 0.6);
          } else if (weather === "Dust Squall") {
            d.x += -220 * dt;
            d.y += Math.sin(this.animTime * 3 + d.x * 0.01) * 18 * dt;
            this.fxGraphics.fillStyle(13477489, d.alpha * 0.7);
            this.fxGraphics.fillCircle(d.x, d.y, d.size * 1.1);
          }
          if (d.y > h) {
            d.y = -10;
            d.x = Math.random() * (w + 120);
          }
          if (d.x < -20) {
            d.x = w + 15;
            d.y = Math.random() * h;
          }
        }
      }
    }
    drawEcologicalOverlay(st, w, h) {
      this.overlayGraphics.clear();
      if (!st || !st.overlayEnabled || st.screen !== "playing") {
        this.overlayBannerText.setVisible(false);
        this.overlaySubText.setVisible(false);
        return;
      }
      this.overlayGraphics.fillStyle(1452854, 0.24);
      this.overlayGraphics.fillRect(0, 0, w, h);
      this.overlayGraphics.lineStyle(1, 15976568, 0.22);
      const gridSpacing = 120;
      const offset = -(this.scrollDist * 0.5) % gridSpacing;
      for (let x = offset; x < w; x += gridSpacing) {
        this.overlayGraphics.beginPath();
        this.overlayGraphics.moveTo(x, 60);
        this.overlayGraphics.lineTo(x, h - 110);
        this.overlayGraphics.strokePath();
      }
      const treatyX = w * 0.62;
      this.overlayGraphics.lineStyle(2.5, 15976568, 0.85);
      this.overlayGraphics.beginPath();
      this.overlayGraphics.moveTo(treatyX, h * 0.32);
      this.overlayGraphics.lineTo(treatyX, h * 0.78);
      this.overlayGraphics.strokePath();
      this.overlayGraphics.fillStyle(15976568, 0.9);
      this.overlayGraphics.fillCircle(treatyX, h * 0.32, 6);
      if (st.territory.bisonDensity >= 0.25) {
        const corridorColor = st.impact.bisonDisruption > 55 ? 14708051 : 8246427;
        this.overlayGraphics.lineStyle(2.5, corridorColor, 0.78);
        const yMid = h * 0.56;
        for (let seg = 0; seg < 10; seg++) {
          const sx = w * 0.14 + seg * (w * 0.075);
          const sy = yMid + Math.sin(seg * 0.6 + this.animTime * 1.8) * 14;
          this.overlayGraphics.beginPath();
          this.overlayGraphics.moveTo(sx, sy);
          this.overlayGraphics.lineTo(sx + w * 0.04, sy + Math.cos(seg * 0.6) * 5);
          this.overlayGraphics.strokePath();
        }
      }
      const grazingColor = st.impact.grazingFootprint < 35 ? 6472836 : st.impact.grazingFootprint < 68 ? 15249994 : 14242639;
      this.overlayGraphics.fillStyle(grazingColor, 0.32);
      this.overlayGraphics.fillRect(0, h * 0.72, w, 16);
      const logged = st.impact.loggedTerritories.includes(st.territory.id);
      this.overlayBannerText.setText(`${st.territory.name.toUpperCase()}  ${logged ? "\u2713 SURVEYED" : "\u2022 UNLOGGED"}`).setVisible(true);
      this.overlaySubText.setText(`${st.territory.nations}  |  Bison Corridor Density: ${Math.round(st.territory.bisonDensity * 100)}%`).setVisible(true);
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
  var AUDIO_TRACKS = {
    bgm_frontier: "assets/audio/bgm_frontier.mp3",
    click: "assets/audio/sfx_click.wav",
    creak: "assets/audio/sfx_wagon_creak.wav",
    splash: "assets/audio/sfx_river_splash.wav",
    hazard: "assets/audio/sfx_hazard.wav",
    diplomacy: "assets/audio/sfx_diplomacy.wav",
    repair: "assets/audio/sfx_repair.wav",
    camp: "assets/audio/sfx_camp.wav",
    victory: "assets/audio/sfx_victory.wav"
  };
  var AudioController = class {
    audio;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.62,
        muteStorageKey: "overland_steward_muted",
        defaultSfxMinGapMs: 80
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.loadingPromise) {
        this.loadingPromise = this.audio.load(AUDIO_TRACKS).then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.audio.playBgm("bgm_frontier", { loop: true, volume: 0.34, fadeMs: 600 });
          }
        }).catch(() => {
        });
      } else if (this.loaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm_frontier", { loop: true, volume: 0.34, fadeMs: 400 });
      }
    }
    playSfx(key, volume = 0.65) {
      if (!this.loaded) return;
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.unlock();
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/trailData.ts
  var TOTAL_TRAIL_MILES = 2e3;
  var MAX_WAGON_CAPACITY_LB = 2e3;
  var STARTING_BUDGET = 420;
  var OCTOBER_SNOW_DAY = 274;
  var HARD_WINTER_DAY = 298;
  var CARGO_ITEMS = [
    {
      key: "flour",
      label: "Flour & Provisions",
      unit: "lb",
      weightPerUnit: 1,
      costPerUnit: 0.25,
      step: 50,
      min: 100,
      max: 1100,
      hint: "Feeds the party daily; heavy in large amounts."
    },
    {
      key: "water",
      label: "Water Barrels",
      unit: "gal",
      weightPerUnit: 8,
      costPerUnit: 0.6,
      step: 10,
      min: 20,
      max: 120,
      hint: "8 lb/gal. Essential on the arid High Plains."
    },
    {
      key: "axles",
      label: "Spare Axles & Timber",
      unit: "sets",
      weightPerUnit: 45,
      costPerUnit: 22,
      step: 1,
      min: 0,
      max: 8,
      hint: "45 lb each. Enables thorough repairs on rough terrain."
    },
    {
      key: "tradeGoods",
      label: "Trade Goods",
      unit: "crates",
      weightPerUnit: 25,
      costPerUnit: 18,
      step: 1,
      min: 0,
      max: 12,
      hint: "25 lb each. Used for respectful treaty barter & ferries."
    },
    {
      key: "herbs",
      label: "Medicinal Herbs",
      unit: "bundles",
      weightPerUnit: 4,
      costPerUnit: 8,
      step: 1,
      min: 0,
      max: 10,
      hint: "4 lb each. Brew natural remedies to restore health."
    }
  ];
  var DEFAULT_CARGO = {
    flour: 550,
    water: 60,
    axles: 3,
    tradeGoods: 5,
    herbs: 4
  };
  var DEPARTURE_OPTIONS = [
    {
      id: "early_spring",
      label: "Early Spring (April 1)",
      startDayOfYear: 91,
      dateLabel: "Apr 1",
      description: "Generous margin before October snows, but swollen rivers and spring mud raise fording risk.",
      riverRiskBonus: 0.16
    },
    {
      id: "mid_spring",
      label: "Mid Spring (April 22)",
      startDayOfYear: 112,
      dateLabel: "Apr 22",
      description: "Balanced window: firm trails and green forage, with steady pacing needed before autumn.",
      riverRiskBonus: 0.04
    },
    {
      id: "late_spring",
      label: "Late Spring (May 14)",
      startDayOfYear: 134,
      dateLabel: "May 14",
      description: "Low, safer rivers at first, but a tight race to cross the Mountain Passes before October snows.",
      riverRiskBonus: -0.08
    }
  ];
  var REGIONS = [
    {
      id: "prairie",
      name: "Prairie",
      startMile: 0,
      endMile: 400,
      baseElevation: 820,
      peakElevation: 1500,
      tintHex: 14280912
    },
    {
      id: "river_valleys",
      name: "River Valleys",
      startMile: 400,
      endMile: 850,
      baseElevation: 1500,
      peakElevation: 3400,
      tintHex: 15130306
    },
    {
      id: "high_plains",
      name: "High Plains",
      startMile: 850,
      endMile: 1350,
      baseElevation: 3400,
      peakElevation: 6900,
      tintHex: 15455410
    },
    {
      id: "mountain_passes",
      name: "Mountain Passes",
      startMile: 1350,
      endMile: 1750,
      baseElevation: 6900,
      peakElevation: 8250,
      tintHex: 13162982
    },
    {
      id: "oregon_valley",
      name: "Oregon Valley",
      startMile: 1750,
      endMile: 2e3,
      baseElevation: 5200,
      peakElevation: 420,
      tintHex: 13624271
    }
  ];
  var TERRITORIES = [
    {
      id: "kaw_osage",
      name: "Kaw & Osage Riverlands",
      nations: "Kaw & Osage Nations",
      startMile: 0,
      endMile: 260,
      treatyNote: "Tallgrass watershed and river crossings bordered by 1825 treaty lines.",
      bisonDensity: 0.25,
      color: "#5c8f6c"
    },
    {
      id: "pawnee_plains",
      name: "Pawnee Confederacy Homelands",
      nations: "Pawnee Nation",
      startMile: 260,
      endMile: 560,
      treatyNote: "Platte River earthlodge valleys; heavy wagon traffic strains riverside timber & grass.",
      bisonDensity: 0.65,
      color: "#889948"
    },
    {
      id: "lakota_cheyenne",
      name: "Lakota & Cheyenne Bison Corridor",
      nations: "Lakota, Dakota & Cheyenne Nations",
      startMile: 560,
      endMile: 1080,
      treatyNote: "Primary seasonal bison migration corridor; wagon ruts and overgrazing disrupt herds.",
      bisonDensity: 0.95,
      color: "#c47b34"
    },
    {
      id: "shoshone_arapaho",
      name: "Shoshone & Arapaho Mountain Passes",
      nations: "Eastern Shoshone & Arapaho Nations",
      startMile: 1080,
      endMile: 1560,
      treatyNote: "High-altitude South Pass watershed and summer hunting grounds.",
      bisonDensity: 0.45,
      color: "#4e7c96"
    },
    {
      id: "columbia_nations",
      name: "Cayuse, Nez Perce & Columbia Lands",
      nations: "Cayuse, Umatilla & Nez Perce Nations",
      startMile: 1560,
      endMile: 2e3,
      treatyNote: "Blue Mountain ridges and salmon-rich Columbia tributaries.",
      bisonDensity: 0.15,
      color: "#6b5c8a"
    }
  ];
  var TRAIL_MILESTONES = [
    {
      id: "river_kansas",
      mile: 145,
      type: "river",
      name: "Kansas River Crossing",
      description: "Spring runoff rushes between muddy banks. Heavy wagons risk bogging down or losing barrels in the current.",
      riverDepth: 4.1
    },
    {
      id: "dip_pawnee",
      mile: 330,
      type: "diplomacy",
      name: "Pawnee Riverlands Council",
      description: "Pawnee scouts meet your train near the Platte meadows. Heavy wagon herds have already trampled riverside grazing plots.",
      territoryId: "pawnee_plains"
    },
    {
      id: "landmark_chimney",
      mile: 585,
      type: "landmark",
      name: "Chimney Rock & Bison Migration",
      description: "A vast dark ribbon of Plains bison crosses the valley beneath Chimney Rock. Pushing straight through will scatter the herd.",
      territoryId: "lakota_cheyenne"
    },
    {
      id: "river_north_platte",
      mile: 770,
      type: "river",
      name: "North Platte River Ford",
      description: "Broad, braided currents carve across sandy shoals. Local ferrymen and traders have set up rope crossings along the bend.",
      riverDepth: 4.8
    },
    {
      id: "dip_lakota",
      mile: 980,
      type: "diplomacy",
      name: "Lakota & Cheyenne Treaty Boundary",
      description: "Painted lodgepoles mark an active summer hunting territory. Emigrant caravans have strained forage and timber along this corridor.",
      territoryId: "lakota_cheyenne"
    },
    {
      id: "dip_shoshone",
      mile: 1320,
      type: "diplomacy",
      name: "South Pass Divide & Shoshone Camp",
      description: "At 7,500 feet across the Continental Divide, Shoshone guides know the dry cutoffs and early snow pockets ahead.",
      territoryId: "shoshone_arapaho"
    },
    {
      id: "river_snake",
      mile: 1550,
      type: "river",
      name: "Snake River Canyon Crossing",
      description: "Cold snowmelt surges through basalt banks. A heavy payload could swamp the wagon bed in the deep channel.",
      riverDepth: 5.4
    },
    {
      id: "dip_columbia",
      mile: 1810,
      type: "diplomacy",
      name: "Blue Mountains & Cayuse Valley",
      description: "Steep pine descents open toward the Columbia Basin. Cayuse elders offer trail knowledge and river-rafting passage.",
      territoryId: "columbia_nations"
    }
  ];
  var ELEVATION_KNOTS = [
    [0, 820],
    [200, 1100],
    [400, 1520],
    [600, 2650],
    [850, 3950],
    [1050, 5600],
    [1250, 6950],
    [1360, 7550],
    // South Pass
    [1520, 6200],
    [1680, 8150],
    // Blue Mountains / High Pass
    [1820, 4400],
    [1920, 1600],
    [2e3, 420]
    // Oregon Valley
  ];
  function getElevationAtMile(mile) {
    const m = Math.max(0, Math.min(TOTAL_TRAIL_MILES, mile));
    for (let i = 0; i < ELEVATION_KNOTS.length - 1; i++) {
      const [m0, e0] = ELEVATION_KNOTS[i];
      const [m1, e1] = ELEVATION_KNOTS[i + 1];
      if (m >= m0 && m <= m1) {
        const t = (m - m0) / (m1 - m0);
        return Math.round(e0 + (e1 - e0) * t);
      }
    }
    return 420;
  }
  function getRegionAtMile(mile) {
    for (const r of REGIONS) {
      if (mile >= r.startMile && mile <= r.endMile) return r;
    }
    return REGIONS[REGIONS.length - 1];
  }
  function getTerritoryAtMile(mile) {
    for (const t of TERRITORIES) {
      if (mile >= t.startMile && mile <= t.endMile) return t;
    }
    return TERRITORIES[TERRITORIES.length - 1];
  }
  function getSeasonBand(dayOfYear) {
    if (dayOfYear < 152) return "spring";
    if (dayOfYear < 244) return "summer";
    if (dayOfYear < OCTOBER_SNOW_DAY) return "autumn";
    return "october_snow";
  }
  var MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function formatDayOfYear(dayOfYear) {
    let d = Math.max(1, Math.min(365, Math.floor(dayOfYear)));
    for (let m = 0; m < 12; m++) {
      if (d <= MONTH_DAYS[m]) {
        return `${MONTH_NAMES[m]} ${d}`;
      }
      d -= MONTH_DAYS[m];
    }
    return "Dec 31";
  }
  function calculatePayloadWeight(cargo) {
    let total = 0;
    for (const item of CARGO_ITEMS) {
      total += cargo[item.key] * item.weightPerUnit;
    }
    return Math.round(total);
  }
  function calculateManifestCost(cargo) {
    let total = 0;
    for (const item of CARGO_ITEMS) {
      total += cargo[item.key] * item.costPerUnit;
    }
    return Math.round(total);
  }

  // src/systems/simulation.ts
  var DEFAULT_LEDGER = {
    schemaVersion: 1,
    bestScore: 0,
    expeditionsCompleted: 0,
    bestGrade: "\u2014"
  };
  var LEDGER_KEY = "overland_steward_ledger_v1";
  var TrailSimulation = class extends eventemitter3_default {
    state;
    ledger = { ...DEFAULT_LEDGER };
    triggeredMilestones = /* @__PURE__ */ new Set();
    dayAccumulator = 0;
    eventCooldownDays = 4;
    creakCooldown = 0;
    rngSeed = 184605;
    constructor() {
      super();
      this.state = this.createInitialState("title");
      void this.hydrateLedger();
    }
    nextRand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    async hydrateLedger() {
      try {
        const raw = await loadState(LEDGER_KEY, DEFAULT_LEDGER);
        if (raw && typeof raw === "object") {
          this.ledger = {
            schemaVersion: 1,
            bestScore: Number.isFinite(raw.bestScore) ? Number(raw.bestScore) : 0,
            expeditionsCompleted: Number.isFinite(raw.expeditionsCompleted) ? Number(raw.expeditionsCompleted) : 0,
            bestGrade: typeof raw.bestGrade === "string" ? raw.bestGrade : "\u2014"
          };
          this.emit("ledgerLoaded", this.ledger);
        }
      } catch {
      }
    }
    createInitialState(screen) {
      const cargo = { ...DEFAULT_CARGO };
      const departure = "mid_spring";
      const depOpt = DEPARTURE_OPTIONS.find((d) => d.id === departure);
      const dayOfYear = depOpt.startDayOfYear;
      const region = getRegionAtMile(0);
      const territory = getTerritoryAtMile(0);
      const payloadWeight = calculatePayloadWeight(cargo);
      const cost = calculateManifestCost(cargo);
      return {
        screen,
        score: 0,
        lives: 1,
        player: {
          miles: 0,
          elevation: getElevationAtMile(0),
          health: 100,
          morale: 92,
          wagonCondition: 100
        },
        dayOfYear,
        daysElapsed: 0,
        dateLabel: formatDayOfYear(dayOfYear),
        season: getSeasonBand(dayOfYear),
        weather: "Clear Prairie",
        region,
        territory,
        departureWindow: departure,
        pace: "steady",
        rations: "filling",
        cargo,
        payloadWeight,
        maxCapacity: MAX_WAGON_CAPACITY_LB,
        budgetRemaining: STARTING_BUDGET - cost,
        overlayEnabled: false,
        cargoDrawerOpen: false,
        paused: false,
        fragilePatch: false,
        riverApproaching: false,
        bisonNearby: false,
        settlementNearby: false,
        landmarkNearby: false,
        impact: {
          treatyRespect: 85,
          bisonDisruption: 8,
          grazingFootprint: 10,
          loggedTerritories: [],
          diplomaticAlliances: 0
        },
        activeEncounter: null,
        report: null,
        lastToast: ""
      };
    }
    openOutfitting() {
      this.triggeredMilestones.clear();
      this.dayAccumulator = 0;
      this.eventCooldownDays = 4;
      this.state = this.createInitialState("outfitting");
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    applyBalancedPreset() {
      this.state.cargo = { ...DEFAULT_CARGO };
      this.recomputeCargoTotals();
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    adjustCargo(key, deltaSteps) {
      if (this.state.screen !== "outfitting") return;
      const def = CARGO_ITEMS.find((i) => i.key === key);
      if (!def) return;
      const nextVal = Math.max(def.min, Math.min(def.max, this.state.cargo[key] + deltaSteps * def.step));
      const trialCargo = { ...this.state.cargo, [key]: nextVal };
      const trialWeight = calculatePayloadWeight(trialCargo);
      const trialCost = calculateManifestCost(trialCargo);
      if (deltaSteps > 0 && trialWeight > MAX_WAGON_CAPACITY_LB) {
        this.pushToast("Wagon at maximum 2,000 lb capacity!");
        return;
      }
      if (deltaSteps > 0 && trialCost > STARTING_BUDGET) {
        this.pushToast("Not enough outfitting funds remaining.");
        return;
      }
      this.state.cargo = trialCargo;
      this.recomputeCargoTotals();
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    setDepartureWindow(id) {
      if (this.state.screen !== "outfitting") return;
      const opt = DEPARTURE_OPTIONS.find((d) => d.id === id);
      if (!opt) return;
      this.state.departureWindow = id;
      this.state.dayOfYear = opt.startDayOfYear;
      this.state.dateLabel = formatDayOfYear(opt.startDayOfYear);
      this.state.season = getSeasonBand(opt.startDayOfYear);
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    departTrail() {
      this.triggeredMilestones.clear();
      this.dayAccumulator = 0;
      this.eventCooldownDays = 5;
      this.state.screen = "playing";
      this.state.paused = false;
      this.state.activeEncounter = null;
      this.state.report = null;
      this.recomputeCargoTotals();
      this.updateWeatherForDay();
      this.emit("sfx", "creak");
      this.pushToast(`Departed Independence on ${this.state.dateLabel}. Clear the passes before October!`);
      this.emit("stateChanged", this.state);
    }
    startQuickJourney() {
      this.state = this.createInitialState("outfitting");
      this.departTrail();
    }
    setPace(pace) {
      if (this.state.screen !== "playing") return;
      this.state.pace = pace;
      this.emit("sfx", pace === "halt" ? "camp" : "click");
      const msg = pace === "steady" ? "Pace set to Steady: balanced miles and low wagon strain." : pace === "grueling" ? "Pace set to Grueling: faster miles, higher axle wear & grazing impact." : "Caravan halted to rest and recover health & morale.";
      this.pushToast(msg);
      this.emit("stateChanged", this.state);
    }
    setRations(rations) {
      if (this.state.screen !== "playing") return;
      this.state.rations = rations;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    setOverlay(enabled) {
      this.state.overlayEnabled = enabled;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    toggleOverlay() {
      this.setOverlay(!this.state.overlayEnabled);
    }
    toggleCargoDrawer() {
      this.state.cargoDrawerOpen = !this.state.cargoDrawerOpen;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    logCurrentTerritory() {
      if (this.state.screen !== "playing") return;
      const t = this.state.territory;
      if (this.state.impact.loggedTerritories.includes(t.id)) {
        this.pushToast(`${t.name} is already recorded in your survey journal.`);
        return;
      }
      this.state.impact.loggedTerritories.push(t.id);
      this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 5);
      this.state.score += 120;
      this.emit("sfx", "diplomacy");
      this.pushToast(`Survey logged: ${t.name} (${this.state.impact.loggedTerritories.length}/${TERRITORIES.length})`);
      this.emit("stateChanged", this.state);
    }
    actionScavenge() {
      if (this.state.screen !== "playing" || this.state.activeEncounter) return;
      this.advanceDays(1);
      const r = this.nextRand();
      const flourFound = 20 + Math.round(r * 25);
      const waterFound = this.state.region.id === "high_plains" ? 6 : 12;
      const herbsFound = r > 0.45 ? 1 : 0;
      this.state.cargo.flour += flourFound;
      this.state.cargo.water = Math.min(140, this.state.cargo.water + waterFound);
      this.state.cargo.herbs += herbsFound;
      this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 3);
      this.recomputeCargoTotals();
      this.emit("sfx", "camp");
      this.pushToast(
        `Scavenged +${flourFound} lb provisions, +${waterFound} gal water${herbsFound ? ", +1 herb bundle" : ""} (1 day).`
      );
      this.emit("stateChanged", this.state);
    }
    actionBrewMedicine() {
      if (this.state.screen !== "playing" || this.state.activeEncounter) return;
      if (this.state.cargo.herbs <= 0) {
        this.pushToast("No medicinal herbs left. Scavenge or barter for trail plants.");
        return;
      }
      this.state.cargo.herbs -= 1;
      this.state.player.health = Math.min(100, this.state.player.health + 22);
      this.state.player.morale = Math.min(100, this.state.player.morale + 10);
      this.recomputeCargoTotals();
      this.emit("sfx", "camp");
      this.pushToast("Brewed natural trail medicine: +22% Health, +10% Morale.");
      this.emit("stateChanged", this.state);
    }
    actionQuickRepair() {
      if (this.state.screen !== "playing" || this.state.activeEncounter) return;
      if (this.state.player.wagonCondition >= 96 && !this.state.fragilePatch) {
        this.pushToast("Wagon wheels and axles are already in sturdy condition.");
        return;
      }
      if (this.state.cargo.axles > 0) {
        this.state.cargo.axles -= 1;
        this.state.player.wagonCondition = Math.min(100, this.state.player.wagonCondition + 38);
        this.state.fragilePatch = false;
        this.advanceDays(1);
        this.recomputeCargoTotals();
        this.emit("sfx", "repair");
        this.pushToast("Thorough repair complete: +38% Wagon Condition (-1 Spare Axle, 1 day).");
      } else {
        this.state.player.wagonCondition = Math.min(82, this.state.player.wagonCondition + 16);
        this.state.fragilePatch = true;
        this.emit("sfx", "repair");
        this.pushToast("Applied makeshift timber patch (+16% Wagon, fragile).");
      }
      this.emit("stateChanged", this.state);
    }
    actionQuickBarter() {
      if (this.state.screen !== "playing" || this.state.activeEncounter) return;
      if (this.state.cargo.tradeGoods <= 0) {
        this.pushToast("No trade goods left to barter.");
        return;
      }
      this.state.cargo.tradeGoods -= 1;
      this.state.cargo.flour += 75;
      this.state.cargo.water = Math.min(140, this.state.cargo.water + 15);
      this.state.cargo.herbs += 1;
      this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 4);
      this.recomputeCargoTotals();
      this.emit("sfx", "diplomacy");
      this.pushToast("Bartered 1 Trade Crate for +75 lb flour, +15 gal water & +1 herb bundle.");
      this.emit("stateChanged", this.state);
    }
    pause() {
      this.state.paused = true;
      this.emit("stateChanged", this.state);
    }
    resume() {
      this.state.paused = false;
      this.emit("stateChanged", this.state);
    }
    /**
     * Advances simulation deterministically by `dtSeconds`.
     * 1 real second ≈ 0.85 trail days at Steady pace (smooth, engaging cadence).
     */
    step(dtSeconds) {
      if (this.state.screen !== "playing" || this.state.paused || this.state.activeEncounter || dtSeconds <= 0) {
        return;
      }
      const clampedDt = Math.min(dtSeconds, 0.25);
      const daysPerSecond = 0.85;
      const deltaDays = clampedDt * daysPerSecond;
      this.dayAccumulator += deltaDays;
      this.creakCooldown = Math.max(0, this.creakCooldown - clampedDt);
      if (this.state.pace !== "halt") {
        const weightRatio = this.state.payloadWeight / MAX_WAGON_CAPACITY_LB;
        const weightFactor = 1.12 - weightRatio * 0.26;
        const paceMilesPerDay = this.state.pace === "grueling" ? 22.5 : 15.5;
        const weatherFactor = this.state.weather === "October Snow" ? 0.55 : this.state.weather === "Spring Rain" || this.state.weather === "Dust Squall" ? 0.82 : 1;
        const wagonFactor = 0.65 + this.state.player.wagonCondition / 100 * 0.35;
        const milesDelta = paceMilesPerDay * weightFactor * weatherFactor * wagonFactor * deltaDays;
        this.state.player.miles = Math.min(TOTAL_TRAIL_MILES, this.state.player.miles + milesDelta);
        this.state.player.elevation = getElevationAtMile(this.state.player.miles);
        this.state.region = getRegionAtMile(this.state.player.miles);
        this.state.territory = getTerritoryAtMile(this.state.player.miles);
        this.updateWorldProximity();
        if (this.creakCooldown <= 0 && this.nextRand() < 0.08) {
          this.emit("sfx", "creak");
          this.creakCooldown = 6.5;
        }
      }
      while (this.dayAccumulator >= 1) {
        this.dayAccumulator -= 1;
        this.processSingleTrailDay();
        if (this.state.screen !== "playing" || this.state.activeEncounter) {
          break;
        }
      }
      if (this.state.screen === "playing" && !this.state.activeEncounter) {
        this.checkMilestones();
      }
      if (this.state.screen === "playing" && this.state.player.miles >= TOTAL_TRAIL_MILES) {
        this.finishExpedition(true, "Your wagon train descended into the lush Oregon Valley!");
        return;
      }
      this.state.score = this.computeLiveScore();
      this.emit("stateChanged", this.state);
    }
    updateWorldProximity() {
      const m = this.state.player.miles;
      this.state.riverApproaching = TRAIL_MILESTONES.some(
        (ms) => ms.type === "river" && Math.abs(ms.mile - m) < 35
      );
      this.state.settlementNearby = TRAIL_MILESTONES.some(
        (ms) => ms.type === "diplomacy" && Math.abs(ms.mile - m) < 42
      );
      this.state.landmarkNearby = Math.abs(585 - m) < 55 || Math.abs(1140 - m) < 50;
      this.state.bisonNearby = this.state.territory.bisonDensity >= 0.45;
    }
    advanceDays(days) {
      for (let i = 0; i < days; i++) {
        this.state.dayOfYear += 1;
        this.state.daysElapsed += 1;
        this.state.dateLabel = formatDayOfYear(this.state.dayOfYear);
        this.state.season = getSeasonBand(this.state.dayOfYear);
      }
      this.updateWeatherForDay();
    }
    processSingleTrailDay() {
      this.state.dayOfYear += 1;
      this.state.daysElapsed += 1;
      this.state.dateLabel = formatDayOfYear(this.state.dayOfYear);
      this.state.season = getSeasonBand(this.state.dayOfYear);
      this.updateWeatherForDay();
      const flourUse = this.state.rations === "filling" ? 5.2 : this.state.rations === "meager" ? 3.4 : 2.1;
      const waterUse = (this.state.weather === "Summer Heat" || this.state.weather === "Dust Squall" ? 1.55 : 1) * (this.state.pace === "grueling" ? 1.25 : 1);
      this.state.cargo.flour = Math.max(0, +(this.state.cargo.flour - flourUse).toFixed(1));
      this.state.cargo.water = Math.max(0, +(this.state.cargo.water - waterUse).toFixed(1));
      if (this.state.weather === "Spring Rain" || this.state.region.id === "river_valleys" || this.state.region.id === "oregon_valley") {
        this.state.cargo.water = Math.min(120, +(this.state.cargo.water + 0.65).toFixed(1));
      }
      this.recomputeCargoTotals();
      let healthDelta = 0;
      let moraleDelta = 0;
      let wagonWear = 0;
      if (this.state.pace === "halt") {
        healthDelta += 5.5;
        moraleDelta += 4.5;
      } else if (this.state.pace === "grueling") {
        healthDelta -= 2.4;
        moraleDelta -= 2;
        wagonWear += this.state.fragilePatch ? 4.2 : 2.3;
        this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 0.65);
        if (this.state.territory.bisonDensity > 0.5) {
          this.state.impact.bisonDisruption = Math.min(100, this.state.impact.bisonDisruption + 0.75);
        }
      } else {
        wagonWear += this.state.fragilePatch ? 2.4 : 1.05;
        this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 0.25);
        if (this.state.territory.bisonDensity > 0.6) {
          this.state.impact.bisonDisruption = Math.min(100, this.state.impact.bisonDisruption + 0.25);
        }
      }
      if (this.state.rations === "filling" && this.state.cargo.flour > 0) {
        healthDelta += 1;
        moraleDelta += 0.6;
      } else if (this.state.rations === "bare") {
        healthDelta -= 2.2;
        moraleDelta -= 2;
      } else if (this.state.rations === "meager") {
        moraleDelta -= 0.4;
      }
      if (this.state.cargo.flour <= 0) {
        healthDelta -= 5.5;
        moraleDelta -= 4;
      }
      if (this.state.cargo.water <= 0) {
        healthDelta -= 6.5;
        moraleDelta -= 4.5;
      }
      if (this.state.weather === "October Snow") {
        healthDelta -= 3.2;
        moraleDelta -= 2.4;
        wagonWear += 1.2;
      }
      this.state.player.health = Math.max(0, Math.min(100, +(this.state.player.health + healthDelta).toFixed(1)));
      this.state.player.morale = Math.max(0, Math.min(100, +(this.state.player.morale + moraleDelta).toFixed(1)));
      this.state.player.wagonCondition = Math.max(
        0,
        Math.min(100, +(this.state.player.wagonCondition - wagonWear).toFixed(1))
      );
      if (this.state.player.health <= 0) {
        this.finishExpedition(false, "Exhaustion and dwindling provisions overwhelmed the wagon party.");
        return;
      }
      if (this.state.player.wagonCondition <= 0) {
        this.finishExpedition(false, "The wagon frame collapsed beyond repair on the open trail.");
        return;
      }
      if (this.state.dayOfYear >= HARD_WINTER_DAY && this.state.player.miles < 1760) {
        this.finishExpedition(
          false,
          "Heavy October snows sealed the Mountain Passes before your wagon train could descend."
        );
        return;
      }
      this.eventCooldownDays -= 1;
      if (this.eventCooldownDays <= 0 && this.state.pace !== "halt" && this.state.player.miles > 60 && this.state.player.miles < 1940) {
        const roll = this.nextRand();
        if (this.state.cargo.flour < 85 && roll < 0.4) {
          this.triggerLowSupplyEncounter();
          this.eventCooldownDays = 14;
        } else if (roll < 0.16) {
          this.triggerGearHazardEncounter();
          this.eventCooldownDays = 16;
        } else if (this.state.player.health < 68 && roll < 0.34) {
          this.triggerIllnessEncounter();
          this.eventCooldownDays = 15;
        }
      }
    }
    updateWeatherForDay() {
      const s = this.state.season;
      const r = this.nextRand();
      if (s === "october_snow") {
        this.state.weather = this.state.player.elevation > 4e3 || this.state.dayOfYear > OCTOBER_SNOW_DAY + 6 ? "October Snow" : "Autumn Chill";
      } else if (s === "autumn") {
        this.state.weather = r < 0.6 ? "Autumn Chill" : "Clear Prairie";
      } else if (s === "summer") {
        if (this.state.region.id === "high_plains" && r < 0.38) {
          this.state.weather = "Dust Squall";
        } else {
          this.state.weather = r < 0.65 ? "Summer Heat" : "Clear Prairie";
        }
      } else {
        this.state.weather = r < 0.45 ? "Spring Rain" : "Clear Prairie";
      }
    }
    checkMilestones() {
      for (const ms of TRAIL_MILESTONES) {
        if (!this.triggeredMilestones.has(ms.id) && this.state.player.miles >= ms.mile) {
          this.triggeredMilestones.add(ms.id);
          this.openMilestoneEncounter(ms);
          return;
        }
      }
    }
    openMilestoneEncounter(ms) {
      if (ms.type === "river") {
        const dep = DEPARTURE_OPTIONS.find((d) => d.id === this.state.departureWindow);
        const depth = +((ms.riverDepth ?? 4.2) + (this.state.season === "spring" ? 0.6 : 0) + dep.riverRiskBonus * 2).toFixed(1);
        const weightPct = Math.round(this.state.payloadWeight / MAX_WAGON_CAPACITY_LB * 100);
        const fordRisk = Math.min(82, Math.max(12, Math.round(depth * 9 + weightPct * 0.35 - 22)));
        this.emit("sfx", "splash");
        this.state.activeEncounter = {
          id: ms.id,
          category: "river",
          title: ms.name,
          body: `${ms.description} Current depth: ${depth} ft. Your payload is ${this.state.payloadWeight} lb (${weightPct}% capacity).`,
          riverWaterDepth: depth,
          choices: [
            {
              id: "river_ford",
              label: "Ford the River",
              description: `Drive oxen straight across the shoal. Est. swamping risk: ${fordRisk}%.`,
              costBadge: "Fast \u2022 Risky"
            },
            {
              id: "river_caulk",
              label: "Caulk Wagon & Float",
              description: "Pitch-seal the wagon bed and float across safely using timber & time.",
              costBadge: "2 Days \u2022 -20 lb Flour"
            },
            {
              id: "river_ferry",
              label: "Hire Local Ferry / Wait for Low Water",
              description: this.state.cargo.tradeGoods > 0 ? "Trade 1 crate with river ferrymen for a dry, safe crossing." : "Wait 3 days for runoff to subside before crossing.",
              costBadge: this.state.cargo.tradeGoods > 0 ? "-1 Trade Crate \u2022 Safe" : "3 Days \u2022 Safe"
            }
          ]
        };
      } else if (ms.type === "diplomacy") {
        this.emit("sfx", "diplomacy");
        this.state.activeEncounter = {
          id: ms.id,
          category: "diplomacy",
          title: ms.name,
          body: ms.description,
          territoryId: ms.territoryId,
          choices: [
            {
              id: "dip_trade",
              label: "Negotiate & Trade Goods",
              description: "Honor treaty boundaries, offer trade crates, and receive grazing etiquette guidance.",
              costBadge: "-1 Trade Crate \u2022 +Treaty",
              disabled: this.state.cargo.tradeGoods < 1,
              disabledReason: "Needs 1 Trade Crate"
            },
            {
              id: "dip_share",
              label: "Share Surplus Provisions for Guidance",
              description: "Share flour to build goodwill; local guides mark safer river bends and forage.",
              costBadge: "-45 lb Flour \u2022 +Allies",
              disabled: this.state.cargo.flour < 45,
              disabledReason: "Needs 45 lb Flour"
            },
            {
              id: "dip_independent",
              label: "Forge an Independent Path",
              description: "Skirt around settlements over rougher terrain to avoid disturbance, costing time & axle wear.",
              costBadge: "2 Days \u2022 -10% Wagon"
            }
          ]
        };
      } else {
        this.emit("sfx", "diplomacy");
        this.state.activeEncounter = {
          id: ms.id,
          category: "ecology",
          title: ms.name,
          body: ms.description,
          territoryId: ms.territoryId,
          choices: [
            {
              id: "eco_wait_bison",
              label: "Halt & Let Bison Herd Cross",
              description: "Wait 1 day while logging migration patterns in your Steward journal.",
              costBadge: "1 Day \u2022 -Bison Impact"
            },
            {
              id: "eco_wide_berth",
              label: "Take Wide Northern Detour",
              description: "Keep distance from the herd along gravelly ridges.",
              costBadge: "1 Day \u2022 -8% Wagon"
            },
            {
              id: "eco_push_through",
              label: "Push Straight Through Corridor",
              description: "Save time on the trail, but scatter the herd and damage prairie forage.",
              costBadge: "Fast \u2022 High Eco Impact"
            }
          ]
        };
      }
      this.emit("stateChanged", this.state);
    }
    triggerGearHazardEncounter() {
      this.emit("sfx", "hazard");
      this.state.activeEncounter = {
        id: `hazard_${this.state.daysElapsed}`,
        category: "hazard",
        title: "Cracked Wagon Axle & Loose Tire",
        body: "Deep rutted washes and boulder ledges have split a rear axle beam. How will your party handle the breakdown?",
        choices: [
          {
            id: "haz_thorough",
            label: "Thorough Repair",
            description: "Spend extra time fitting a fresh spare axle for full strength.",
            costBadge: "2 Days \u2022 -1 Spare Axle",
            disabled: this.state.cargo.axles < 1,
            disabledReason: "No Spare Axles"
          },
          {
            id: "haz_makeshift",
            label: "Makeshift Patch",
            description: "Lash green timber splints with rawhide\u2014fast, but fragile on steep terrain.",
            costBadge: "Fast \u2022 Fragile"
          }
        ]
      };
    }
    triggerLowSupplyEncounter() {
      this.emit("sfx", "hazard");
      this.state.activeEncounter = {
        id: `supply_${this.state.daysElapsed}`,
        category: "survival",
        title: "Low Trail Provisions",
        body: "Flour sacks are running dangerously thin ahead of the next valley stretch. Choose how to sustain the train.",
        choices: [
          {
            id: "sup_scavenge",
            label: "Scavenge Along the Trail",
            description: "Spend a day gathering edible roots, berries, and stream water.",
            costBadge: "1 Day \u2022 +55 lb Flour"
          },
          {
            id: "sup_barter",
            label: "Barter with Local Traders",
            description: "Exchange a crate of trade goods for hearty dried provisions and herbs.",
            costBadge: "-1 Trade Crate \u2022 +110 lb",
            disabled: this.state.cargo.tradeGoods < 1,
            disabledReason: "No Trade Goods"
          },
          {
            id: "sup_ration",
            label: "Tighten to Bare Rations",
            description: "Conserve remaining stores without losing travel days, though morale will dip.",
            costBadge: "Fast \u2022 -Morale"
          }
        ]
      };
    }
    triggerIllnessEncounter() {
      this.emit("sfx", "hazard");
      this.state.activeEncounter = {
        id: `health_${this.state.daysElapsed}`,
        category: "survival",
        title: "Trail Fever & Exhaustion",
        body: "Long dust-filled stretches and chill nights have worn down the wagon party.",
        choices: [
          {
            id: "hlth_brew",
            label: "Brew Natural Trail Medicine",
            description: "Prepare willow-bark and sage infusions from gathered herbs.",
            costBadge: "-1 Herb Bundle \u2022 +25% Health",
            disabled: this.state.cargo.herbs < 1,
            disabledReason: "No Herbs"
          },
          {
            id: "hlth_rest",
            label: "Halt & Rest for 2 Days",
            description: "Make camp near fresh water to restore health and lift spirits.",
            costBadge: "2 Days \u2022 +20% Health/Morale"
          }
        ]
      };
    }
    resolveEncounter(choiceId) {
      const enc = this.state.activeEncounter;
      if (!enc) return;
      let msg = "";
      switch (choiceId) {
        case "river_ford": {
          const weightRatio = this.state.payloadWeight / MAX_WAGON_CAPACITY_LB;
          const risk = Math.min(0.8, (enc.riverWaterDepth ?? 4) * 0.08 + weightRatio * 0.35 - 0.18);
          if (this.nextRand() < risk) {
            const lostFlour = Math.min(this.state.cargo.flour, 65);
            this.state.cargo.flour = Math.max(0, this.state.cargo.flour - lostFlour);
            this.state.player.wagonCondition = Math.max(15, this.state.player.wagonCondition - 16);
            this.state.player.morale = Math.max(10, this.state.player.morale - 10);
            this.emit("sfx", "hazard");
            msg = `Strong currents swamped the rear wheels! Lost ${lostFlour} lb flour & -16% Wagon.`;
          } else {
            this.emit("sfx", "splash");
            this.state.score += 75;
            msg = "Skilled driving! Your oxen forded the river cleanly without losing cargo.";
          }
          break;
        }
        case "river_caulk": {
          this.advanceDays(2);
          this.state.cargo.flour = Math.max(0, this.state.cargo.flour - 20);
          this.emit("sfx", "splash");
          this.state.score += 60;
          msg = "Caulked wagon floated safely across the channel (2 days).";
          break;
        }
        case "river_ferry": {
          if (this.state.cargo.tradeGoods > 0) {
            this.state.cargo.tradeGoods -= 1;
            this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 4);
            this.emit("sfx", "diplomacy");
            msg = "Hired local ferrymen for a dry crossing (-1 Trade Crate).";
          } else {
            this.advanceDays(3);
            this.emit("sfx", "splash");
            msg = "Waited 3 days for runoff to drop and crossed safely.";
          }
          this.state.score += 60;
          break;
        }
        case "dip_trade": {
          this.state.cargo.tradeGoods = Math.max(0, this.state.cargo.tradeGoods - 1);
          this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 12);
          this.state.impact.grazingFootprint = Math.max(0, this.state.impact.grazingFootprint - 6);
          this.state.impact.diplomaticAlliances += 1;
          this.state.player.morale = Math.min(100, this.state.player.morale + 10);
          this.state.cargo.herbs += 1;
          if (enc.territoryId && !this.state.impact.loggedTerritories.includes(enc.territoryId)) {
            this.state.impact.loggedTerritories.push(enc.territoryId);
          }
          this.emit("sfx", "diplomacy");
          this.state.score += 150;
          msg = "Respectful trade honored treaty boundaries (+Treaty Respect, +1 Herbs, +Morale).";
          break;
        }
        case "dip_share": {
          this.state.cargo.flour = Math.max(0, this.state.cargo.flour - 45);
          this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 10);
          this.state.impact.bisonDisruption = Math.max(0, this.state.impact.bisonDisruption - 6);
          this.state.impact.diplomaticAlliances += 1;
          this.state.player.miles = Math.min(TOTAL_TRAIL_MILES - 5, this.state.player.miles + 35);
          this.emit("sfx", "diplomacy");
          this.state.score += 140;
          msg = "Local guides shared a safer low-grade cutoff (+35 mi, +Treaty Respect)!";
          break;
        }
        case "dip_independent": {
          this.advanceDays(2);
          this.state.player.wagonCondition = Math.max(10, this.state.player.wagonCondition - 10);
          this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 3);
          this.emit("sfx", "creak");
          msg = "Skirted settlements over rocky ridges (2 days, -10% Wagon, settlements undisturbed).";
          break;
        }
        case "eco_wait_bison": {
          this.advanceDays(1);
          this.state.impact.bisonDisruption = Math.max(0, this.state.impact.bisonDisruption - 10);
          this.state.impact.treatyRespect = Math.min(100, this.state.impact.treatyRespect + 8);
          this.state.player.morale = Math.min(100, this.state.player.morale + 8);
          this.emit("sfx", "diplomacy");
          this.state.score += 140;
          msg = "Halted peacefully as the bison herd passed (-Bison Disruption, +Morale).";
          break;
        }
        case "eco_wide_berth": {
          this.advanceDays(1);
          this.state.player.wagonCondition = Math.max(10, this.state.player.wagonCondition - 8);
          this.state.impact.bisonDisruption = Math.max(0, this.state.impact.bisonDisruption - 4);
          this.emit("sfx", "creak");
          msg = "Took the northern ridge detour around the herd (1 day, -8% Wagon).";
          break;
        }
        case "eco_push_through": {
          this.state.impact.bisonDisruption = Math.min(100, this.state.impact.bisonDisruption + 18);
          this.state.impact.grazingFootprint = Math.min(100, this.state.impact.grazingFootprint + 12);
          this.state.impact.treatyRespect = Math.max(0, this.state.impact.treatyRespect - 10);
          this.emit("sfx", "hazard");
          msg = "Pushed through the corridor; the herd scattered across the valley (+Bison Impact).";
          break;
        }
        case "haz_thorough": {
          this.advanceDays(2);
          this.state.cargo.axles = Math.max(0, this.state.cargo.axles - 1);
          this.state.player.wagonCondition = Math.min(100, this.state.player.wagonCondition + 28);
          this.state.fragilePatch = false;
          this.emit("sfx", "repair");
          msg = "Fitted a sturdy spare axle (2 days, Wagon restored).";
          break;
        }
        case "haz_makeshift": {
          this.state.player.wagonCondition = Math.max(20, this.state.player.wagonCondition - 12);
          this.state.fragilePatch = true;
          this.emit("sfx", "repair");
          msg = "Lashed a quick makeshift splint\u2014watch for faster wagon wear!";
          break;
        }
        case "sup_scavenge": {
          this.advanceDays(1);
          this.state.cargo.flour += 55;
          this.state.cargo.water = Math.min(130, this.state.cargo.water + 12);
          this.emit("sfx", "camp");
          msg = "Foraged +55 lb trail provisions & +12 gal water (1 day).";
          break;
        }
        case "sup_barter": {
          this.state.cargo.tradeGoods = Math.max(0, this.state.cargo.tradeGoods - 1);
          this.state.cargo.flour += 110;
          this.state.cargo.herbs += 1;
          this.emit("sfx", "diplomacy");
          msg = "Bartered 1 crate for +110 lb provisions & +1 herb bundle.";
          break;
        }
        case "sup_ration": {
          this.state.rations = "bare";
          this.state.player.morale = Math.max(10, this.state.player.morale - 8);
          this.emit("sfx", "click");
          msg = "Switched to Bare rations to stretch remaining flour.";
          break;
        }
        case "hlth_brew": {
          this.state.cargo.herbs = Math.max(0, this.state.cargo.herbs - 1);
          this.state.player.health = Math.min(100, this.state.player.health + 25);
          this.state.player.morale = Math.min(100, this.state.player.morale + 10);
          this.emit("sfx", "camp");
          msg = "Herbal remedy eased the fever (+25% Health, +10% Morale).";
          break;
        }
        case "hlth_rest": {
          this.advanceDays(2);
          this.state.player.health = Math.min(100, this.state.player.health + 20);
          this.state.player.morale = Math.min(100, this.state.player.morale + 18);
          this.emit("sfx", "camp");
          msg = "Two days of camp rest restored party strength (+20% Health, +18% Morale).";
          break;
        }
      }
      this.recomputeCargoTotals();
      this.state.activeEncounter = null;
      this.state.score = this.computeLiveScore();
      if (msg) this.pushToast(msg);
      this.emit("stateChanged", this.state);
    }
    computeLiveScore() {
      const milesPts = Math.round(this.state.player.miles * 0.5);
      const treatyPts = Math.round(this.state.impact.treatyRespect * 4);
      const ecoPts = Math.round(
        (100 - this.state.impact.bisonDisruption) * 2.5 + (100 - this.state.impact.grazingFootprint) * 2
      );
      const surveyPts = this.state.impact.loggedTerritories.length * 120;
      return milesPts + treatyPts + ecoPts + surveyPts;
    }
    finishExpedition(won, reason) {
      this.state.screen = "gameover";
      this.state.activeEncounter = null;
      this.state.lives = won ? 1 : 0;
      const survivalScore = Math.round(
        (this.state.player.health + this.state.player.morale + this.state.player.wagonCondition) / 3
      );
      const ecoBalance = Math.round(
        (this.state.impact.treatyRespect + (100 - this.state.impact.bisonDisruption) + (100 - this.state.impact.grazingFootprint)) / 3
      );
      const surveyBonus = Math.round(
        this.state.impact.loggedTerritories.length / TERRITORIES.length * 15
      );
      const stewardshipScore = Math.min(100, ecoBalance + surveyBonus);
      const totalScore = this.computeLiveScore() + (won ? 500 : 0);
      this.state.score = totalScore;
      const grade = !won ? "Incomplete" : stewardshipScore >= 85 ? "A \u2014 Model Steward" : stewardshipScore >= 70 ? "B \u2014 Thoughtful Surveyor" : stewardshipScore >= 55 ? "C \u2014 Strained Passage" : "D \u2014 Heavy Footprint";
      const reflection = stewardshipScore >= 75 ? "Your survey ledger demonstrates that pacing, diplomatic trade, and respecting bison corridors reduced harm across Indigenous homelands while clearing the mountain passes." : "Rapid migration across the 1840s trails placed severe pressure on bison herds, river timber, and sovereign Indigenous territories. Future runs can balance speed with respectful treaties and field surveys.";
      const report = {
        won,
        headline: won ? "Oregon Valley Reached!" : "Expedition Halted Short of Oregon",
        reason,
        arrivalDate: this.state.dateLabel,
        milesTraveled: Math.round(this.state.player.miles),
        daysElapsed: this.state.daysElapsed,
        survivalScore,
        stewardshipScore,
        totalScore,
        grade,
        reflection
      };
      this.state.report = report;
      this.emit("sfx", won ? "victory" : "hazard");
      void this.persistLedger(won, totalScore, grade);
      this.emit("stateChanged", this.state);
    }
    async persistLedger(won, score, grade) {
      const next = {
        schemaVersion: 1,
        bestScore: Math.max(this.ledger.bestScore, score),
        expeditionsCompleted: this.ledger.expeditionsCompleted + (won ? 1 : 0),
        bestGrade: won && (this.ledger.bestGrade === "\u2014" || grade < this.ledger.bestGrade) ? grade : this.ledger.bestGrade
      };
      this.ledger = next;
      try {
        await saveState(LEDGER_KEY, next);
        this.emit("ledgerLoaded", next);
      } catch {
      }
    }
    recomputeCargoTotals() {
      this.state.payloadWeight = calculatePayloadWeight(this.state.cargo);
      this.state.budgetRemaining = STARTING_BUDGET - calculateManifestCost(this.state.cargo);
    }
    pushToast(message) {
      this.state.lastToast = message;
      this.emit("toast", message);
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    toastTimer = null;
    lastEncounterId = null;
    lastReportState = false;
    // Cached DOM elements
    titleScreen = document.getElementById("title-screen");
    outfitScreen = document.getElementById("outfit-screen");
    trailHud = document.getElementById("trail-hud");
    encounterModal = document.getElementById("encounter-modal");
    reportModal = document.getElementById("report-modal");
    btnStart = document.getElementById("btn-start-game");
    btnTitleMute = document.getElementById("btn-title-mute");
    titleLedger = document.getElementById("title-ledger");
    outfitBudget = document.getElementById("outfit-budget");
    outfitCargoList = document.getElementById("outfit-cargo-list");
    outfitWeightLabel = document.getElementById("outfit-weight-label");
    outfitWeightFill = document.getElementById("outfit-weight-fill");
    outfitWeightHint = document.getElementById("outfit-weight-hint");
    outfitDepartureList = document.getElementById("outfit-departure-list");
    btnOutfitPreset = document.getElementById("btn-outfit-preset");
    btnDepartTrail = document.getElementById("btn-depart-trail");
    hudDate = document.getElementById("hud-date");
    hudMiles = document.getElementById("hud-miles");
    hudWeather = document.getElementById("hud-weather");
    hudHealth = document.getElementById("hud-health");
    hudMorale = document.getElementById("hud-morale");
    hudWagon = document.getElementById("hud-wagon");
    btnToggleOverlay = document.getElementById("btn-toggle-overlay");
    btnToggleCargo = document.getElementById("btn-toggle-cargo");
    btnHudMute = document.getElementById("btn-hud-mute");
    overlayLegend = document.getElementById("overlay-legend");
    overlayTerritoryName = document.getElementById("overlay-territory-name");
    overlayTerritoryNote = document.getElementById("overlay-territory-note");
    ovTreaty = document.getElementById("ov-treaty");
    ovBison = document.getElementById("ov-bison");
    ovGrazing = document.getElementById("ov-grazing");
    btnLogTerritory = document.getElementById("btn-log-territory");
    trailToast = document.getElementById("trail-toast");
    cargoDrawer = document.getElementById("cargo-drawer");
    cargoWeightSummary = document.getElementById("cargo-weight-summary");
    cargoManifestRows = document.getElementById("cargo-manifest-rows");
    btnQuickRepair = document.getElementById("btn-quick-repair");
    btnQuickBarter = document.getElementById("btn-quick-barter");
    topoRegionLabel = document.getElementById("topo-region-label");
    topoSvg = document.getElementById("topo-svg");
    btnPaceSteady = document.getElementById("btn-pace-steady");
    btnPaceGrueling = document.getElementById("btn-pace-grueling");
    btnPaceHalt = document.getElementById("btn-pace-halt");
    btnRatFilling = document.getElementById("btn-rat-filling");
    btnRatMeager = document.getElementById("btn-rat-meager");
    btnRatBare = document.getElementById("btn-rat-bare");
    btnActScavenge = document.getElementById("btn-act-scavenge");
    btnActMedicine = document.getElementById("btn-act-medicine");
    encTag = document.getElementById("enc-tag");
    encTitle = document.getElementById("enc-title");
    encBody = document.getElementById("enc-body");
    encChoices = document.getElementById("enc-choices");
    repTag = document.getElementById("rep-tag");
    repTitle = document.getElementById("rep-title");
    repSummary = document.getElementById("rep-summary");
    repGrid = document.getElementById("rep-grid");
    repReflection = document.getElementById("rep-reflection");
    btnRestart = document.getElementById("btn-restart-expedition");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.render(this.sim.state);
      this.renderLedger(this.sim.ledger);
    }
    bindEvents() {
      const unlockAudio = () => this.audio.unlockAndStartBgm();
      this.btnStart.addEventListener("click", () => {
        unlockAudio();
        this.sim.openOutfitting();
      });
      const handleMute = () => {
        unlockAudio();
        const muted = this.audio.toggleMute();
        this.updateMuteLabels(muted);
      };
      this.btnTitleMute.addEventListener("click", handleMute);
      this.btnHudMute.addEventListener("click", handleMute);
      this.btnOutfitPreset.addEventListener("click", () => {
        unlockAudio();
        this.sim.applyBalancedPreset();
      });
      this.btnDepartTrail.addEventListener("click", () => {
        unlockAudio();
        this.sim.departTrail();
      });
      this.btnToggleOverlay.addEventListener("click", () => {
        unlockAudio();
        this.sim.toggleOverlay();
      });
      this.btnToggleCargo.addEventListener("click", () => {
        unlockAudio();
        this.sim.toggleCargoDrawer();
      });
      this.btnLogTerritory.addEventListener("click", () => {
        unlockAudio();
        this.sim.logCurrentTerritory();
      });
      this.btnQuickRepair.addEventListener("click", () => {
        unlockAudio();
        this.sim.actionQuickRepair();
      });
      this.btnQuickBarter.addEventListener("click", () => {
        unlockAudio();
        this.sim.actionQuickBarter();
      });
      this.btnPaceSteady.addEventListener("click", () => this.sim.setPace("steady"));
      this.btnPaceGrueling.addEventListener("click", () => this.sim.setPace("grueling"));
      this.btnPaceHalt.addEventListener("click", () => this.sim.setPace("halt"));
      this.btnRatFilling.addEventListener("click", () => this.sim.setRations("filling"));
      this.btnRatMeager.addEventListener("click", () => this.sim.setRations("meager"));
      this.btnRatBare.addEventListener("click", () => this.sim.setRations("bare"));
      this.btnActScavenge.addEventListener("click", () => this.sim.actionScavenge());
      this.btnActMedicine.addEventListener("click", () => this.sim.actionBrewMedicine());
      this.btnRestart.addEventListener("click", () => {
        unlockAudio();
        this.sim.openOutfitting();
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.state.screen !== "playing") return;
        if (e.code === "KeyO") {
          this.sim.toggleOverlay();
        } else if (e.code === "KeyC") {
          this.sim.toggleCargoDrawer();
        } else if (e.code === "KeyM") {
          handleMute();
        } else if (e.code === "Space" && !this.sim.state.activeEncounter) {
          e.preventDefault();
          this.sim.setPace(this.sim.state.pace === "halt" ? "steady" : "halt");
        }
      });
      this.sim.on("stateChanged", (st) => this.render(st));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("sfx", (key) => this.audio.playSfx(key));
      this.sim.on("ledgerLoaded", (ledger) => this.renderLedger(ledger));
    }
    updateMuteLabels(muted) {
      this.btnTitleMute.textContent = muted ? "Sound: Off" : "Sound: On";
      this.btnHudMute.textContent = muted ? "Muted" : "Sound";
    }
    renderLedger(ledger) {
      if (ledger.expeditionsCompleted > 0 || ledger.bestScore > 0) {
        this.titleLedger.textContent = `Steward's Ledger: ${ledger.expeditionsCompleted} completed \u2022 Best Score ${ledger.bestScore} (${ledger.bestGrade})`;
      } else {
        this.titleLedger.textContent = "1846 Independence, Missouri to Oregon Valley \u2022 2,000 Miles";
      }
    }
    showToast(message) {
      this.trailToast.textContent = message;
      this.trailToast.classList.remove("hidden");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.trailToast.classList.add("hidden");
        this.toastTimer = null;
      }, 3600);
    }
    render(st) {
      this.titleScreen.classList.toggle("hidden", st.screen !== "title");
      this.outfitScreen.classList.toggle("hidden", st.screen !== "outfitting");
      this.trailHud.classList.toggle("hidden", st.screen !== "playing" && st.screen !== "gameover");
      this.updateMuteLabels(this.audio.isMuted());
      if (st.screen === "outfitting") {
        this.renderOutfitting(st);
      }
      if (st.screen === "playing" || st.screen === "gameover") {
        this.renderTrailHud(st);
        this.renderTopoSvg(st);
      }
      if (st.activeEncounter && st.screen === "playing") {
        this.encounterModal.classList.remove("hidden");
        if (this.lastEncounterId !== st.activeEncounter.id) {
          this.lastEncounterId = st.activeEncounter.id;
          this.renderEncounterModal(st);
        }
      } else {
        this.encounterModal.classList.add("hidden");
        this.lastEncounterId = null;
      }
      if (st.screen === "gameover" && st.report) {
        this.reportModal.classList.remove("hidden");
        if (!this.lastReportState) {
          this.lastReportState = true;
          this.renderReportModal(st);
        }
      } else {
        this.reportModal.classList.add("hidden");
        this.lastReportState = false;
      }
    }
    renderOutfitting(st) {
      this.outfitBudget.textContent = `Outfitting Funds: $${st.budgetRemaining}`;
      this.outfitCargoList.innerHTML = "";
      for (const def of CARGO_ITEMS) {
        const qty = st.cargo[def.key];
        const weight = Math.round(qty * def.weightPerUnit);
        const row = document.createElement("div");
        row.className = "cargo-row";
        row.innerHTML = `
        <div class="cargo-info">
          <strong>${def.label}</strong>
          <small>${def.hint}</small>
        </div>
        <div style="font-size:12px; color:var(--ink-muted); text-align:right; min-width:56px;">${weight} lb</div>
        <div class="stepper">
          <button class="btn btn-sm" data-key="${def.key}" data-dir="-1">\u2212</button>
          <span>${qty} ${def.unit}</span>
          <button class="btn btn-sm" data-key="${def.key}" data-dir="1">+</button>
        </div>
      `;
        row.querySelectorAll("button").forEach((btn) => {
          btn.addEventListener("click", () => {
            const dir = Number(btn.getAttribute("data-dir"));
            this.sim.adjustCargo(def.key, dir);
          });
        });
        this.outfitCargoList.appendChild(row);
      }
      const pct = Math.min(100, Math.round(st.payloadWeight / MAX_WAGON_CAPACITY_LB * 100));
      this.outfitWeightLabel.textContent = `${st.payloadWeight.toLocaleString()} / ${MAX_WAGON_CAPACITY_LB.toLocaleString()} lb (${pct}%)`;
      this.outfitWeightFill.style.width = `${pct}%`;
      this.outfitWeightFill.style.background = pct > 85 ? "var(--crimson)" : pct > 68 ? "var(--sienna)" : "var(--sage)";
      this.outfitWeightHint.textContent = pct > 85 ? "Heavy load: slower daily miles & elevated river-fording swamping risk." : pct > 62 ? "Balanced load: steady travel pace with solid supply margin." : "Light load: fast daily travel & safer river crossings, watch provisions.";
      this.outfitDepartureList.innerHTML = "";
      for (const opt of DEPARTURE_OPTIONS) {
        const btn = document.createElement("button");
        btn.className = `departure-option${st.departureWindow === opt.id ? " selected" : ""}`;
        btn.innerHTML = `<strong>${opt.label}</strong><small>${opt.description}</small>`;
        btn.addEventListener("click", () => this.sim.setDepartureWindow(opt.id));
        this.outfitDepartureList.appendChild(btn);
      }
    }
    renderTrailHud(st) {
      this.hudDate.textContent = st.dateLabel;
      this.hudDate.className = `stat-value${st.season === "october_snow" ? " danger" : st.season === "autumn" ? " warn" : ""}`;
      this.hudMiles.textContent = `${Math.round(st.player.miles).toLocaleString()} / 2,000 mi`;
      this.hudWeather.textContent = st.weather;
      this.hudWeather.className = `stat-value${st.weather === "October Snow" ? " danger" : st.weather === "Dust Squall" || st.weather === "Spring Rain" ? " warn" : ""}`;
      const setPct = (el, val) => {
        const v = Math.round(val);
        el.textContent = `${v}%`;
        el.className = `stat-value ${v >= 65 ? "good" : v >= 35 ? "warn" : "danger"}`;
      };
      setPct(this.hudHealth, st.player.health);
      setPct(this.hudMorale, st.player.morale);
      setPct(this.hudWagon, st.player.wagonCondition);
      this.btnToggleOverlay.classList.toggle("btn-active", st.overlayEnabled);
      this.overlayLegend.classList.toggle("hidden", !st.overlayEnabled);
      if (st.overlayEnabled) {
        this.overlayTerritoryName.textContent = st.territory.name;
        this.overlayTerritoryNote.textContent = st.territory.treatyNote;
        this.ovTreaty.textContent = `${Math.round(st.impact.treatyRespect)}%`;
        this.ovBison.textContent = st.impact.bisonDisruption < 28 ? "Low" : st.impact.bisonDisruption < 58 ? "Moderate" : "High";
        this.ovGrazing.textContent = st.impact.grazingFootprint < 30 ? "Light" : st.impact.grazingFootprint < 62 ? "Noticeable" : "Heavy";
        const alreadyLogged = st.impact.loggedTerritories.includes(st.territory.id);
        this.btnLogTerritory.disabled = alreadyLogged;
        this.btnLogTerritory.textContent = alreadyLogged ? `\u2713 Logged (${st.impact.loggedTerritories.length}/${TERRITORIES.length})` : "Log Treaty & Grazing Survey";
      }
      this.btnToggleCargo.classList.toggle("btn-active", st.cargoDrawerOpen);
      this.cargoDrawer.classList.toggle("hidden", !st.cargoDrawerOpen);
      if (st.cargoDrawerOpen) {
        this.cargoWeightSummary.textContent = `${st.payloadWeight} / ${st.maxCapacity} lb`;
        this.cargoManifestRows.innerHTML = `
        <div class="manifest-line"><span>Flour &amp; Provisions</span><strong>${Math.round(st.cargo.flour)} lb</strong></div>
        <div class="manifest-line"><span>Water Barrels</span><strong>${Math.round(st.cargo.water)} gal</strong></div>
        <div class="manifest-line"><span>Spare Axles</span><strong>${st.cargo.axles} sets</strong></div>
        <div class="manifest-line"><span>Trade Goods</span><strong>${st.cargo.tradeGoods} crates</strong></div>
        <div class="manifest-line"><span>Medicinal Herbs</span><strong>${st.cargo.herbs} bundles</strong></div>
        ${st.fragilePatch ? '<div class="manifest-line" style="color:var(--crimson);"><span>Axle Status</span><strong>Fragile Patch</strong></div>' : ""}
      `;
        this.btnQuickBarter.disabled = st.cargo.tradeGoods <= 0;
      }
      this.btnPaceSteady.classList.toggle("btn-active", st.pace === "steady");
      this.btnPaceGrueling.classList.toggle("btn-active", st.pace === "grueling");
      this.btnPaceHalt.classList.toggle("btn-active", st.pace === "halt");
      this.btnRatFilling.classList.toggle("btn-active", st.rations === "filling");
      this.btnRatMeager.classList.toggle("btn-active", st.rations === "meager");
      this.btnRatBare.classList.toggle("btn-active", st.rations === "bare");
      this.btnActMedicine.disabled = st.cargo.herbs <= 0;
      this.btnActMedicine.textContent = `Brew Medicine (${st.cargo.herbs})`;
      this.topoRegionLabel.innerHTML = `<strong>${st.region.name}</strong> \u2022 ${st.player.elevation.toLocaleString()} ft \u2022 ${st.territory.nations}`;
    }
    renderTopoSvg(st) {
      const W = 1e3;
      const H = 56;
      const baseY = 44;
      const maxElev = 8600;
      const pts = [`0,${baseY}`];
      for (let i = 0; i <= 40; i++) {
        const m = i / 40 * TOTAL_TRAIL_MILES;
        const e = getElevationAtMile(m);
        const x = m / TOTAL_TRAIL_MILES * W;
        const y = baseY - e / maxElev * 34;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      pts.push(`${W},${baseY}`);
      const regionSpans = REGIONS.map((r) => {
        const x0 = r.startMile / TOTAL_TRAIL_MILES * W;
        const x1 = r.endMile / TOTAL_TRAIL_MILES * W;
        const cx = (x0 + x1) / 2;
        return `
        <line x1="${x0}" y1="4" x2="${x0}" y2="${baseY}" stroke="rgba(92,73,56,0.22)" stroke-dasharray="2,2" />
        <text x="${cx}" y="11" text-anchor="middle" font-size="9.5" fill="#5c4938" font-family="Spectral, serif" font-weight="700">${r.name}</text>
      `;
      }).join("");
      const seasonBar = `
      <rect x="0" y="46" width="260" height="8" fill="#5c8f6c" opacity="0.85" />
      <rect x="260" y="46" width="380" height="8" fill="#d9a441" opacity="0.85" />
      <rect x="640" y="46" width="180" height="8" fill="#c46a34" opacity="0.85" />
      <rect x="820" y="46" width="180" height="8" fill="#7a9eb8" opacity="0.9" />
    `;
      const territoryOverlay = st.overlayEnabled ? TERRITORIES.map((t) => {
        const x0 = t.startMile / TOTAL_TRAIL_MILES * W;
        const w = (t.endMile - t.startMile) / TOTAL_TRAIL_MILES * W;
        const logged = st.impact.loggedTerritories.includes(t.id);
        return `<rect x="${x0}" y="14" width="${w}" height="30" fill="${t.color}" opacity="${logged ? 0.28 : 0.16}" stroke="${t.color}" stroke-width="1" />`;
      }).join("") : "";
      const rivers = TRAIL_MILESTONES.filter((m) => m.type === "river").map((r) => {
        const rx = r.mile / TOTAL_TRAIL_MILES * W;
        return `<circle cx="${rx}" cy="${baseY - 3}" r="3.2" fill="#2c5e7a" stroke="#f5ebd6" stroke-width="1" />`;
      }).join("");
      const wx = st.player.miles / TOTAL_TRAIL_MILES * W;
      const wy = baseY - st.player.elevation / maxElev * 34;
      this.topoSvg.innerHTML = `
      ${territoryOverlay}
      <polygon points="${pts.join(" ")}" fill="rgba(155,107,47,0.22)" stroke="#875a26" stroke-width="1.8" />
      ${regionSpans}
      ${seasonBar}
      ${rivers}
      <line x1="${wx.toFixed(1)}" y1="4" x2="${wx.toFixed(1)}" y2="${baseY}" stroke="#9c4221" stroke-width="2" />
      <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="5" fill="#9c4221" stroke="#fff8eb" stroke-width="1.8" />
    `;
    }
    renderEncounterModal(st) {
      const enc = st.activeEncounter;
      if (!enc) return;
      this.encTag.className = `modal-tag ${enc.category}`;
      this.encTag.textContent = enc.category === "river" ? "River Crossing" : enc.category === "diplomacy" ? "Diplomatic Encounter" : enc.category === "ecology" ? "Ecological Survey" : enc.category === "hazard" ? "Trail Hazard" : "Survival Decision";
      this.encTitle.textContent = enc.title;
      this.encBody.textContent = enc.body;
      this.encChoices.innerHTML = "";
      for (const ch of enc.choices) {
        const btn = document.createElement("button");
        btn.className = "btn choice-btn";
        btn.disabled = Boolean(ch.disabled);
        btn.innerHTML = `
        <span style="text-align:left; flex:1; min-width:180px;">
          <span class="choice-title">${ch.label}</span>
          <span class="choice-desc">${ch.disabled && ch.disabledReason ? ch.disabledReason : ch.description}</span>
        </span>
        ${ch.costBadge ? `<span class="choice-cost">${ch.costBadge}</span>` : ""}
      `;
        btn.addEventListener("click", () => {
          this.sim.resolveEncounter(ch.id);
        });
        this.encChoices.appendChild(btn);
      }
    }
    renderReportModal(st) {
      const rep = st.report;
      if (!rep) return;
      this.repTag.className = `modal-tag ${rep.won ? "ecology" : ""}`;
      this.repTag.textContent = rep.won ? "Steward\u2019s Final Report \u2022 Victory" : "Steward\u2019s Final Report \u2022 Halted";
      this.repTitle.textContent = rep.headline;
      this.repSummary.textContent = `${rep.reason} Final Date: ${rep.arrivalDate} (${rep.daysElapsed} days on trail).`;
      const bisonLabel = st.impact.bisonDisruption < 28 ? "Minimal Disruption" : st.impact.bisonDisruption < 58 ? "Moderate Disruption" : "Severe Disruption";
      const grazingLabel = st.impact.grazingFootprint < 32 ? "Light Footprint" : st.impact.grazingFootprint < 64 ? "Moderate Strain" : "Heavy Overgrazing";
      this.repGrid.innerHTML = `
      <div class="report-box">
        <small>Distance &amp; Arrival</small>
        <strong>${rep.milesTraveled.toLocaleString()} / 2,000 mi</strong>
      </div>
      <div class="report-box">
        <small>Stewardship Grade</small>
        <strong>${rep.grade}</strong>
      </div>
      <div class="report-box">
        <small>Treaty Respect &amp; Surveys</small>
        <strong>${Math.round(st.impact.treatyRespect)}% (${st.impact.loggedTerritories.length}/${TERRITORIES.length})</strong>
      </div>
      <div class="report-box">
        <small>Bison &amp; Grazing Impact</small>
        <strong style="font-size:15px;">${bisonLabel} \u2022 ${grazingLabel}</strong>
      </div>
    `;
      this.repReflection.textContent = rep.reflection;
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new AudioController();
    const sim = new TrailSimulation();
    const trailScene = new TrailScene();
    trailScene.bindSimulation(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#231b14",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: (g) => {
          enableTileSpriteHardwareRepeat(g);
          const canvas = g.canvas;
          if (canvas) {
            canvas.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
            });
          }
        }
      },
      scene: [trailScene]
    });
    new HudController(sim, audio);
    let lastGpButtons = [];
    window.setInterval(() => {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads?.[0];
      if (!pad || sim.state.screen !== "playing") return;
      const pressed = (idx) => Boolean(pad.buttons[idx]?.pressed && !lastGpButtons[idx]);
      if (pressed(0)) {
        sim.setPace(sim.state.pace === "halt" ? "steady" : "halt");
      } else if (pressed(2)) {
        sim.toggleOverlay();
      } else if (pressed(3)) {
        sim.toggleCargoDrawer();
      }
      lastGpButtons = pad.buttons.map((b) => Boolean(b.pressed));
    }, 120);
    window.game = {
      get state() {
        return sim.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds * 10));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        sim.pause();
      },
      resume() {
        sim.resume();
      },
      setOverlay(enabled) {
        sim.setOverlay(enabled);
      },
      startQuickJourney() {
        sim.startQuickJourney();
      }
    };
    void game;
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLThWR3Y2di9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL1RyYWlsU2NlbmUudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL2F1ZGlvLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2RhdGEvdHJhaWxEYXRhLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFRyYWlsU2NlbmUsIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdCB9IGZyb20gJy4vc2NlbmVzL1RyYWlsU2NlbmUnO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IFRyYWlsU2ltdWxhdGlvbiB9IGZyb20gJy4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBQcm9jZWVkIGV2ZW4gaWYgZm9udCByZWFkaW5lc3MgcmVqZWN0c1xuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9Db250cm9sbGVyKCk7XG4gIGNvbnN0IHNpbSA9IG5ldyBUcmFpbFNpbXVsYXRpb24oKTtcbiAgY29uc3QgdHJhaWxTY2VuZSA9IG5ldyBUcmFpbFNjZW5lKCk7XG4gIHRyYWlsU2NlbmUuYmluZFNpbXVsYXRpb24oc2ltKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyMzFiMTQnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGcpID0+IHtcbiAgICAgICAgZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGcpO1xuICAgICAgICBjb25zdCBjYW52YXMgPSBnLmNhbnZhcztcbiAgICAgICAgaWYgKGNhbnZhcykge1xuICAgICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICB9LFxuICAgIHNjZW5lOiBbdHJhaWxTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIE1vdW50IGRpZWdldGljIEhUTUwvQ1NTIEhVRCBzeW5jaHJvbml6ZWQgd2l0aCBzaW11bGF0aW9uXG4gIG5ldyBIdWRDb250cm9sbGVyKHNpbSwgYXVkaW8pO1xuXG4gIC8vIEJhc2ljIGhhcmR3YXJlIGdhbWVwYWQgcG9sbGluZyBmb3IgcGFjZS9vdmVybGF5IGNvbnZlbmllbmNlXG4gIGxldCBsYXN0R3BCdXR0b25zOiBib29sZWFuW10gPSBbXTtcbiAgd2luZG93LnNldEludGVydmFsKCgpID0+IHtcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBjb25zdCBwYWQgPSBwYWRzPy5bMF07XG4gICAgaWYgKCFwYWQgfHwgc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgcHJlc3NlZCA9IChpZHg6IG51bWJlcikgPT4gQm9vbGVhbihwYWQuYnV0dG9uc1tpZHhdPy5wcmVzc2VkICYmICFsYXN0R3BCdXR0b25zW2lkeF0pO1xuICAgIGlmIChwcmVzc2VkKDApKSB7XG4gICAgICBzaW0uc2V0UGFjZShzaW0uc3RhdGUucGFjZSA9PT0gJ2hhbHQnID8gJ3N0ZWFkeScgOiAnaGFsdCcpO1xuICAgIH0gZWxzZSBpZiAocHJlc3NlZCgyKSkge1xuICAgICAgc2ltLnRvZ2dsZU92ZXJsYXkoKTtcbiAgICB9IGVsc2UgaWYgKHByZXNzZWQoMykpIHtcbiAgICAgIHNpbS50b2dnbGVDYXJnb0RyYXdlcigpO1xuICAgIH1cbiAgICBsYXN0R3BCdXR0b25zID0gcGFkLmJ1dHRvbnMubWFwKChiKSA9PiBCb29sZWFuKGIucHJlc3NlZCkpO1xuICB9LCAxMjApO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIGRlYnVnICYgcGxheXRlc3QgaGFuZGxlXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uc3RhdGU7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzICogMTApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucmVzdW1lKCk7XG4gICAgfSxcbiAgICBzZXRPdmVybGF5KGVuYWJsZWQ6IGJvb2xlYW4pIHtcbiAgICAgIHNpbS5zZXRPdmVybGF5KGVuYWJsZWQpO1xuICAgIH0sXG4gICAgc3RhcnRRdWlja0pvdXJuZXkoKSB7XG4gICAgICBzaW0uc3RhcnRRdWlja0pvdXJuZXkoKTtcbiAgICB9LFxuICB9O1xuXG4gIHZvaWQgZ2FtZTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBUcmFpbFNpbXVsYXRpb24gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBUcmFpbFN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKGs6IHN0cmluZykgPT4gdW5rbm93biB9IH0pXG4gICAgPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpIGFzXG4gICAgfCB7IF9yZW5kZXJPcHRpb25zOiB7IHdyYXBGcmFtZTogYm9vbGVhbiB9IH1cbiAgICB8IHVuZGVmaW5lZDtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKSBhc1xuICAgIHwge1xuICAgICAgICBfaHdSZXBlYXRQYXRjaGVkPzogYm9vbGVhbjtcbiAgICAgICAgcnVuOiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSA9PiB2b2lkO1xuICAgICAgICBmcmFtZT86IHtcbiAgICAgICAgICBzb3VyY2U/OiB7IGdsVGV4dHVyZT86IHsgd3JhcFM6IG51bWJlcjsgd3JhcFQ6IG51bWJlciB9IH07XG4gICAgICAgICAgdTA6IG51bWJlcjtcbiAgICAgICAgICB2MDogbnVtYmVyO1xuICAgICAgICAgIHUxOiBudW1iZXI7XG4gICAgICAgICAgdjE6IG51bWJlcjtcbiAgICAgICAgfTtcbiAgICAgICAgdXZNYXRyaXg6IHsgcXVhZDogbnVtYmVyW10gfTtcbiAgICAgIH1cbiAgICB8IHVuZGVmaW5lZDtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uIChjdHgsIGdvLCBlbCkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZj8udTAgPT09IDAgJiZcbiAgICAgIGY/LnYwID09PSAxICYmXG4gICAgICBmPy51MSA9PT0gMSAmJlxuICAgICAgZj8udjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5pbnRlcmZhY2UgV2VhdGhlckRyb3Age1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRHVzdFB1ZmYge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFRyYWlsU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFRyYWlsU2ltdWxhdGlvbjtcblxuICBwcml2YXRlIGJnUHJhaXJpZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIGJnTW91bnRhaW5zITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgYmdUcmFpbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuXG4gIHByaXZhdGUgcml2ZXJHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwcm9wTGFuZG1hcmshOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcHJvcFNldHRsZW1lbnQhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcHJvcEJpc29uITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHdhZ29uU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgZnhHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBvdmVybGF5R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgb3ZlcmxheUJhbm5lclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBvdmVybGF5U3ViVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgc2Nyb2xsRGlzdCA9IDA7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIHdlYXRoZXJEcm9wczogV2VhdGhlckRyb3BbXSA9IFtdO1xuICBwcml2YXRlIGR1c3RQdWZmczogRHVzdFB1ZmZbXSA9IFtdO1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1RyYWlsU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRTaW11bGF0aW9uKHNpbTogVHJhaWxTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3ByYWlyaWUnLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX3ByYWlyaWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19tb3VudGFpbnMnLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX21vdW50YWlucy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3RyYWlsJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9iZ19mb3JlZ3JvdW5kX3RyYWlsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2Fnb24nLCAnYXNzZXRzL3Nwcml0ZXMvd2Fnb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiaXNvbl9oZXJkJywgJ2Fzc2V0cy9zcHJpdGVzL2Jpc29uX2hlcmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzZXR0bGVtZW50JywgJ2Fzc2V0cy9zcHJpdGVzL3NldHRsZW1lbnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsYW5kbWFya19yb2NrJywgJ2Fzc2V0cy9zcHJpdGVzL2xhbmRtYXJrX3JvY2sucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2Nyb2xsRGlzdCA9IDA7XG4gICAgdGhpcy5hbmltVGltZSA9IDA7XG4gICAgdGhpcy53ZWF0aGVyRHJvcHMgPSBbXTtcbiAgICB0aGlzLmR1c3RQdWZmcyA9IFtdO1xuXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gUGFyYWxsYXggbGF5ZXJzXG4gICAgdGhpcy5iZ1ByYWlyaWUgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIHcsIGgsICdiZ19wcmFpcmllJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDEpO1xuICAgIHRoaXMuYmdNb3VudGFpbnMgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIHcsIGgsICdiZ19tb3VudGFpbnMnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBNaWRncm91bmQgcml2ZXIgc2hpbW1lciBiYW5kXG4gICAgdGhpcy5yaXZlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcblxuICAgIC8vIE1pZGdyb3VuZCBzY2VuaWMgcHJvcHMgKGxhbmRtYXJrLCBJbmRpZ2Vub3VzIGVuY2FtcG1lbnQsIGJpc29uIGhlcmQpXG4gICAgdGhpcy5wcm9wTGFuZG1hcmsgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHcgKiAwLjg1LCBoICogMC41NiwgJ2xhbmRtYXJrX3JvY2snKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0RGVwdGgoNClcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIHRoaXMucHJvcFNldHRsZW1lbnQgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHcgKiAwLjc4LCBoICogMC42NCwgJ3NldHRsZW1lbnQnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0RGVwdGgoNSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIHRoaXMucHJvcEJpc29uID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh3ICogMC43LCBoICogMC42NiwgJ2Jpc29uX2hlcmQnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0RGVwdGgoNilcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIEZvcmVncm91bmQgd2lsZGZsb3dlciB0cmFpbFxuICAgIHRoaXMuYmdUcmFpbCA9IHRoaXMuYWRkLnRpbGVTcHJpdGUoMCwgMCwgdywgaCwgJ2JnX3RyYWlsJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDcpO1xuXG4gICAgLy8gSGVybyBjb3ZlcmVkIHdhZ29uICYgb3hlblxuICAgIHRoaXMud2Fnb25TcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHcgKiAwLjI4LCBoICogMC43NCwgJ3dhZ29uJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjkyKVxuICAgICAgLnNldERlcHRoKDgpO1xuXG4gICAgLy8gRHVzdCAmIHdlYXRoZXIgcGFydGljbGUgZ3JhcGhpY3NcbiAgICB0aGlzLmZ4R3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDkpO1xuXG4gICAgLy8gSW4td29ybGQgRWNvbG9naWNhbCAmIERpcGxvbWF0aWMgT3ZlcmxheSBsYXllclxuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxMCk7XG4gICAgdGhpcy5vdmVybGF5QmFubmVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3ICogMC41LCBoICogMC4yMiwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZGYzZGMnLFxuICAgICAgICBzdHJva2U6ICcjMWQyYzM0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTEpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICB0aGlzLm92ZXJsYXlTdWJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHcgKiAwLjUsIGggKiAwLjI3LCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjZjNkNDkyJyxcbiAgICAgICAgc3Ryb2tlOiAnIzFkMmMzNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDExKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gU2VlZCB3ZWF0aGVyIGRyb3BzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2NTsgaSsrKSB7XG4gICAgICB0aGlzLndlYXRoZXJEcm9wcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIHcsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBoLFxuICAgICAgICB2eDogLTQwIC0gTWF0aC5yYW5kb20oKSAqIDUwLFxuICAgICAgICB2eTogMTQwICsgTWF0aC5yYW5kb20oKSAqIDE0MCxcbiAgICAgICAgc2l6ZTogMS41ICsgTWF0aC5yYW5kb20oKSAqIDIuNSxcbiAgICAgICAgYWxwaGE6IDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC40NSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMubGF5b3V0U2NlbmUodywgaCk7XG5cbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0U2NlbmUoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgICAgdGhpcy5yZXNpemVIYW5kbGVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNreVNjYWxlID0gTWF0aC5tYXgodyAvIDIwNDgsIGggLyAxMDI0KTtcbiAgICB0aGlzLmJnUHJhaXJpZS5zZXRQb3NpdGlvbigwLCAwKS5zZXRTaXplKHcsIGgpLnNldFRpbGVTY2FsZShza3lTY2FsZSwgc2t5U2NhbGUpO1xuXG4gICAgLy8gTW91bnRhaW5zIHNpdCBhY3Jvc3MgdGhlIG1pZGRsZSBob3Jpem9uXG4gICAgY29uc3QgbVNjYWxlID0gTWF0aC5tYXgodyAvIDIwNDgsIChoICogMC43MikgLyAxMDI0KTtcbiAgICBjb25zdCBtSGVpZ2h0ID0gMTAyNCAqIG1TY2FsZTtcbiAgICB0aGlzLmJnTW91bnRhaW5zXG4gICAgICAuc2V0UG9zaXRpb24oMCwgTWF0aC5yb3VuZChoICogMC42OCAtIG1IZWlnaHQgKiAwLjcyKSlcbiAgICAgIC5zZXRTaXplKHcsIE1hdGgucm91bmQobUhlaWdodCkpXG4gICAgICAuc2V0VGlsZVNjYWxlKG1TY2FsZSwgbVNjYWxlKTtcblxuICAgIC8vIEZvcmVncm91bmQgdHJhaWwgYW5jaG9yZWQgYWxvbmcgdGhlIGJvdHRvbSBoYWxmIHNvIHRoZSBkaXJ0IHRyYWNrIHNpdHMgYXJvdW5kIDcyJSBoZWlnaHRcbiAgICBjb25zdCB0U2NhbGUgPSBNYXRoLm1heCh3IC8gMjA0OCwgKGggKiAwLjY0KSAvIDEwMjQpO1xuICAgIGNvbnN0IHRIZWlnaHQgPSAxMDI0ICogdFNjYWxlO1xuICAgIHRoaXMuYmdUcmFpbFxuICAgICAgLnNldFBvc2l0aW9uKDAsIE1hdGgucm91bmQoaCAtIHRIZWlnaHQgKiAwLjg2KSlcbiAgICAgIC5zZXRTaXplKHcsIE1hdGgucm91bmQodEhlaWdodCkpXG4gICAgICAuc2V0VGlsZVNjYWxlKHRTY2FsZSwgdFNjYWxlKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgd2Fnb24gJiBwcm9wIHNpemluZ1xuICAgIGNvbnN0IHdhZ29uU2NhbGUgPSBNYXRoLm1heCgwLjMyLCBNYXRoLm1pbigwLjY4LCBoIC8gODYwKSk7XG4gICAgdGhpcy53YWdvblNwcml0ZS5zZXRTY2FsZSh3YWdvblNjYWxlKTtcbiAgICB0aGlzLndhZ29uU3ByaXRlLnNldFBvc2l0aW9uKHcgKiAwLjI4LCBoICogMC43OCk7XG5cbiAgICBjb25zdCBwcm9wU2NhbGUgPSB3YWdvblNjYWxlICogMC45MjtcbiAgICB0aGlzLnByb3BMYW5kbWFyay5zZXRTY2FsZShwcm9wU2NhbGUgKiAxLjE1KTtcbiAgICB0aGlzLnByb3BTZXR0bGVtZW50LnNldFNjYWxlKHByb3BTY2FsZSAqIDAuODUpO1xuICAgIHRoaXMucHJvcEJpc29uLnNldFNjYWxlKHByb3BTY2FsZSAqIDAuNjgpO1xuXG4gICAgdGhpcy5vdmVybGF5QmFubmVyVGV4dC5zZXRQb3NpdGlvbih3ICogMC41LCBNYXRoLm1heCg5MiwgaCAqIDAuMikpO1xuICAgIHRoaXMub3ZlcmxheVN1YlRleHQuc2V0UG9zaXRpb24odyAqIDAuNSwgTWF0aC5tYXgoMTE0LCBoICogMC4yNSkpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zaW0uc3RlcChkdCk7XG4gICAgfVxuXG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbT8uc3RhdGU7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgY29uc3QgaXNUaXRsZVJvbGxpbmcgPSAhc3QgfHwgc3Quc2NyZWVuID09PSAndGl0bGUnIHx8IHN0LnNjcmVlbiA9PT0gJ291dGZpdHRpbmcnO1xuICAgIGNvbnN0IGlzTW92aW5nID1cbiAgICAgIGlzVGl0bGVSb2xsaW5nIHx8XG4gICAgICAoc3Quc2NyZWVuID09PSAncGxheWluZycgJiYgIXN0LnBhdXNlZCAmJiAhc3QuYWN0aXZlRW5jb3VudGVyICYmIHN0LnBhY2UgIT09ICdoYWx0Jyk7XG5cbiAgICBjb25zdCBzcGVlZCA9IGlzVGl0bGVSb2xsaW5nXG4gICAgICA/IDUyXG4gICAgICA6ICFpc01vdmluZ1xuICAgICAgICA/IDBcbiAgICAgICAgOiBzdC5wYWNlID09PSAnZ3J1ZWxpbmcnXG4gICAgICAgICAgPyAxMTJcbiAgICAgICAgICA6IDcyO1xuXG4gICAgdGhpcy5zY3JvbGxEaXN0ICs9IHNwZWVkICogZHQ7XG5cbiAgICAvLyBTY3JvbGwgcGFyYWxsYXggbGF5ZXJzXG4gICAgdGhpcy5iZ1ByYWlyaWUudGlsZVBvc2l0aW9uWCA9IHRoaXMuc2Nyb2xsRGlzdCAqIDAuMTI7XG4gICAgdGhpcy5iZ01vdW50YWlucy50aWxlUG9zaXRpb25YID0gdGhpcy5zY3JvbGxEaXN0ICogMC4zNDtcbiAgICB0aGlzLmJnVHJhaWwudGlsZVBvc2l0aW9uWCA9IHRoaXMuc2Nyb2xsRGlzdCAqIDEuMDU7XG5cbiAgICAvLyBSYWlzZSBtb3VudGFpbiBwcm9taW5lbmNlIGFzIGVsZXZhdGlvbiBjbGltYnMhXG4gICAgaWYgKHN0KSB7XG4gICAgICBjb25zdCBlbGV2Tm9ybSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIChzdC5wbGF5ZXIuZWxldmF0aW9uIC0gODAwKSAvIDc0MDApKTtcbiAgICAgIGNvbnN0IG1TY2FsZSA9IE1hdGgubWF4KHcgLyAyMDQ4LCAoaCAqIDAuNzIpIC8gMTAyNCk7XG4gICAgICBjb25zdCBtSGVpZ2h0ID0gMTAyNCAqIG1TY2FsZTtcbiAgICAgIGNvbnN0IHRhcmdldFkgPSBNYXRoLnJvdW5kKGggKiAoMC43MiAtIGVsZXZOb3JtICogMC4xNikgLSBtSGVpZ2h0ICogMC43Mik7XG4gICAgICB0aGlzLmJnTW91bnRhaW5zLnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5iZ01vdW50YWlucy55LCB0YXJnZXRZLCAwLjA1KTtcbiAgICAgIHRoaXMuYXBwbHlTZWFzb25hbFRpbnQoc3QpO1xuICAgIH1cblxuICAgIC8vIEdlbnRsZSB3YWdvbiBzdXNwZW5zaW9uIGJvYiB3aGVuIG1vdmluZ1xuICAgIGNvbnN0IGJhc2VXYWdvblkgPSBoICogMC43ODtcbiAgICBpZiAoaXNNb3ZpbmcpIHtcbiAgICAgIGNvbnN0IGJvYkZyZXEgPSBzdD8ucGFjZSA9PT0gJ2dydWVsaW5nJyA/IDExIDogNy41O1xuICAgICAgdGhpcy53YWdvblNwcml0ZS55ID0gYmFzZVdhZ29uWSArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiBib2JGcmVxKSAqIDIuNTtcbiAgICAgIHRoaXMud2Fnb25TcHJpdGUucm90YXRpb24gPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogKGJvYkZyZXEgKiAwLjUpKSAqIDAuMDEyO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjM1KSB7XG4gICAgICAgIHRoaXMuZHVzdFB1ZmZzLnB1c2goe1xuICAgICAgICAgIHg6IHRoaXMud2Fnb25TcHJpdGUueCAtIHRoaXMud2Fnb25TcHJpdGUuZGlzcGxheVdpZHRoICogMC4yNCxcbiAgICAgICAgICB5OiBiYXNlV2Fnb25ZIC0gNCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDgsXG4gICAgICAgICAgdng6IC1zcGVlZCAqIDAuNjUgLSBNYXRoLnJhbmRvbSgpICogMjAsXG4gICAgICAgICAgdnk6IC0xMiAtIE1hdGgucmFuZG9tKCkgKiAxNixcbiAgICAgICAgICByOiA0ICsgTWF0aC5yYW5kb20oKSAqIDUsXG4gICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICBtYXhMaWZlOiAwLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuMzUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLndhZ29uU3ByaXRlLnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy53YWdvblNwcml0ZS55LCBiYXNlV2Fnb25ZLCAwLjE1KTtcbiAgICAgIHRoaXMud2Fnb25TcHJpdGUucm90YXRpb24gPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy53YWdvblNwcml0ZS5yb3RhdGlvbiwgMCwgMC4xNSk7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVTY2VuaWNQcm9wcyhzdCwgdywgaCk7XG4gICAgdGhpcy5kcmF3Uml2ZXJCYW5kKHN0LCB3LCBoKTtcbiAgICB0aGlzLmRyYXdGeChzdCwgZHQsIHcsIGgpO1xuICAgIHRoaXMuZHJhd0Vjb2xvZ2ljYWxPdmVybGF5KHN0LCB3LCBoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlTZWFzb25hbFRpbnQoc3Q6IFRyYWlsU3RhdGUpOiB2b2lkIHtcbiAgICBsZXQgc2t5VGludCA9IDB4ZmZmZmZmO1xuICAgIGlmIChzdC53ZWF0aGVyID09PSAnT2N0b2JlciBTbm93Jykge1xuICAgICAgc2t5VGludCA9IDB4YzVkOGVhO1xuICAgIH0gZWxzZSBpZiAoc3Qud2VhdGhlciA9PT0gJ0F1dHVtbiBDaGlsbCcpIHtcbiAgICAgIHNreVRpbnQgPSAweGYyZGZjNjtcbiAgICB9IGVsc2UgaWYgKHN0LndlYXRoZXIgPT09ICdTdW1tZXIgSGVhdCcgfHwgc3Qud2VhdGhlciA9PT0gJ0R1c3QgU3F1YWxsJykge1xuICAgICAgc2t5VGludCA9IDB4ZmZmMGQ0O1xuICAgIH0gZWxzZSBpZiAoc3Qud2VhdGhlciA9PT0gJ1NwcmluZyBSYWluJykge1xuICAgICAgc2t5VGludCA9IDB4ZDdlNGVhO1xuICAgIH1cbiAgICB0aGlzLmJnUHJhaXJpZS5zZXRUaW50KHNreVRpbnQpO1xuICAgIHRoaXMuYmdNb3VudGFpbnMuc2V0VGludChzdC53ZWF0aGVyID09PSAnT2N0b2JlciBTbm93JyA/IDB4ZDllOGY1IDogc2t5VGludCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNjZW5pY1Byb3BzKHN0OiBUcmFpbFN0YXRlIHwgdW5kZWZpbmVkLCB3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghc3QgfHwgc3Quc2NyZWVuID09PSAndGl0bGUnIHx8IHN0LnNjcmVlbiA9PT0gJ291dGZpdHRpbmcnKSB7XG4gICAgICAvLyBEZWNvcmF0aXZlIGRpc3RhbnQgYmlzb24gaGVyZCBvbiB0aXRsZSBwYW5vcmFtYVxuICAgICAgdGhpcy5wcm9wQmlzb24uc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIGNvbnN0IGJ4ID0gKCh3ICogMS4yIC0gKHRoaXMuc2Nyb2xsRGlzdCAqIDAuNDIpICUgKHcgKiAxLjUpKSArIHcgKiAxLjUpICUgKHcgKiAxLjUpIC0gdyAqIDAuMjtcbiAgICAgIHRoaXMucHJvcEJpc29uLnNldFBvc2l0aW9uKGJ4LCBoICogMC42NCk7XG4gICAgICB0aGlzLnByb3BMYW5kbWFyay5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMucHJvcFNldHRsZW1lbnQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQmlzb24gaGVyZCBzY3JvbGxpbmcgaW4gbWlkZ3JvdW5kIHdoZW4gaW4gYmlzb24gdGVycml0b3J5XG4gICAgaWYgKHN0LmJpc29uTmVhcmJ5KSB7XG4gICAgICB0aGlzLnByb3BCaXNvbi5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgY29uc3QgYnggPSAoKHcgKiAxLjE1IC0gKHRoaXMuc2Nyb2xsRGlzdCAqIDAuNDUpICUgKHcgKiAxLjQ1KSkgKyB3ICogMS40NSkgJSAodyAqIDEuNDUpIC0gdyAqIDAuMTU7XG4gICAgICB0aGlzLnByb3BCaXNvbi5zZXRQb3NpdGlvbihieCwgaCAqIDAuNjM1ICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIpICogMS41KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wcm9wQmlzb24uc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gSW5kaWdlbm91cyBlbmNhbXBtZW50IHdoZW4gbmVhciBkaXBsb21hdGljIG1pbGVzdG9uZVxuICAgIGlmIChzdC5zZXR0bGVtZW50TmVhcmJ5KSB7XG4gICAgICB0aGlzLnByb3BTZXR0bGVtZW50LnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB0aGlzLnByb3BTZXR0bGVtZW50LnNldFBvc2l0aW9uKHcgKiAwLjc0LCBoICogMC42Myk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucHJvcFNldHRsZW1lbnQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gU2FuZHN0b25lIGxhbmRtYXJrIHdoZW4gbmVhciBDaGltbmV5IC8gSW5kZXBlbmRlbmNlIFJvY2tcbiAgICBpZiAoc3QubGFuZG1hcmtOZWFyYnkpIHtcbiAgICAgIHRoaXMucHJvcExhbmRtYXJrLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB0aGlzLnByb3BMYW5kbWFyay5zZXRQb3NpdGlvbih3ICogMC42NiwgaCAqIDAuNTgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnByb3BMYW5kbWFyay5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSaXZlckJhbmQoc3Q6IFRyYWlsU3RhdGUgfCB1bmRlZmluZWQsIHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5yaXZlckdyYXBoaWNzLmNsZWFyKCk7XG4gICAgaWYgKCFzdCB8fCAhc3Qucml2ZXJBcHByb2FjaGluZykgcmV0dXJuO1xuXG4gICAgY29uc3QgcnkgPSBoICogMC42NDtcbiAgICB0aGlzLnJpdmVyR3JhcGhpY3MuZmlsbFN0eWxlKDB4M2I3Njk5LCAwLjcyKTtcbiAgICB0aGlzLnJpdmVyR3JhcGhpY3MuZmlsbFJlY3QoMCwgcnksIHcsIGggKiAwLjA1NSk7XG5cbiAgICB0aGlzLnJpdmVyR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4YzllOGY1LCAwLjU1KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIGNvbnN0IHJ4ID0gKChpICogMTcwIC0gdGhpcy5hbmltVGltZSAqIDU1KSAlICh3ICsgMTIwKSArIHcgKyAxMjApICUgKHcgKyAxMjApIC0gNjA7XG4gICAgICBjb25zdCB3eSA9IHJ5ICsgNiArIChpICUgMykgKiA4O1xuICAgICAgdGhpcy5yaXZlckdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5yaXZlckdyYXBoaWNzLm1vdmVUbyhyeCwgd3kpO1xuICAgICAgdGhpcy5yaXZlckdyYXBoaWNzLmxpbmVUbyhyeCArIDQ2LCB3eSk7XG4gICAgICB0aGlzLnJpdmVyR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Z4KHN0OiBUcmFpbFN0YXRlIHwgdW5kZWZpbmVkLCBkdDogbnVtYmVyLCB3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZnhHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgLy8gV2Fnb24gZHVzdCBwdWZmc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmR1c3RQdWZmcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMuZHVzdFB1ZmZzW2ldO1xuICAgICAgcC5saWZlICs9IGR0O1xuICAgICAgaWYgKHAubGlmZSA+PSBwLm1heExpZmUpIHtcbiAgICAgICAgdGhpcy5kdXN0UHVmZnMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGR0O1xuICAgICAgY29uc3QgYWxwaGEgPSAoMSAtIHAubGlmZSAvIHAubWF4TGlmZSkgKiAwLjM1O1xuICAgICAgdGhpcy5meEdyYXBoaWNzLmZpbGxTdHlsZSgweGQ5YzI5YywgYWxwaGEpO1xuICAgICAgdGhpcy5meEdyYXBoaWNzLmZpbGxDaXJjbGUocC54LCBwLnksIHAuciAqICgxICsgcC5saWZlICogMS40KSk7XG4gICAgfVxuXG4gICAgaWYgKCFzdCkgcmV0dXJuO1xuXG4gICAgLy8gU2Vhc29uYWwgd2VhdGhlciBwYXJ0aWNsZXNcbiAgICBjb25zdCB3ZWF0aGVyID0gc3Qud2VhdGhlcjtcbiAgICBpZiAod2VhdGhlciA9PT0gJ1NwcmluZyBSYWluJyB8fCB3ZWF0aGVyID09PSAnT2N0b2JlciBTbm93JyB8fCB3ZWF0aGVyID09PSAnRHVzdCBTcXVhbGwnKSB7XG4gICAgICBmb3IgKGNvbnN0IGQgb2YgdGhpcy53ZWF0aGVyRHJvcHMpIHtcbiAgICAgICAgaWYgKHdlYXRoZXIgPT09ICdTcHJpbmcgUmFpbicpIHtcbiAgICAgICAgICBkLnggKz0gZC52eCAqIDEuNCAqIGR0O1xuICAgICAgICAgIGQueSArPSBkLnZ5ICogMi4xICogZHQ7XG4gICAgICAgICAgdGhpcy5meEdyYXBoaWNzLmxpbmVTdHlsZSgxLjMsIDB4YzdkZmVlLCBkLmFscGhhKTtcbiAgICAgICAgICB0aGlzLmZ4R3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGhpcy5meEdyYXBoaWNzLm1vdmVUbyhkLngsIGQueSk7XG4gICAgICAgICAgdGhpcy5meEdyYXBoaWNzLmxpbmVUbyhkLnggLSA1LCBkLnkgKyAxMyk7XG4gICAgICAgICAgdGhpcy5meEdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICAgICAgfSBlbHNlIGlmICh3ZWF0aGVyID09PSAnT2N0b2JlciBTbm93Jykge1xuICAgICAgICAgIGQueCArPSAoZC52eCAqIDAuNiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyICsgZC55ICogMC4wMikgKiAyNCkgKiBkdDtcbiAgICAgICAgICBkLnkgKz0gZC52eSAqIDAuNTUgKiBkdDtcbiAgICAgICAgICB0aGlzLmZ4R3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZmZmZmLCBkLmFscGhhICsgMC4yKTtcbiAgICAgICAgICB0aGlzLmZ4R3JhcGhpY3MuZmlsbENpcmNsZShkLngsIGQueSwgZC5zaXplICsgMC42KTtcbiAgICAgICAgfSBlbHNlIGlmICh3ZWF0aGVyID09PSAnRHVzdCBTcXVhbGwnKSB7XG4gICAgICAgICAgZC54ICs9IC0yMjAgKiBkdDtcbiAgICAgICAgICBkLnkgKz0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDMgKyBkLnggKiAwLjAxKSAqIDE4ICogZHQ7XG4gICAgICAgICAgdGhpcy5meEdyYXBoaWNzLmZpbGxTdHlsZSgweGNkYTY3MSwgZC5hbHBoYSAqIDAuNyk7XG4gICAgICAgICAgdGhpcy5meEdyYXBoaWNzLmZpbGxDaXJjbGUoZC54LCBkLnksIGQuc2l6ZSAqIDEuMSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZC55ID4gaCkge1xuICAgICAgICAgIGQueSA9IC0xMDtcbiAgICAgICAgICBkLnggPSBNYXRoLnJhbmRvbSgpICogKHcgKyAxMjApO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkLnggPCAtMjApIHtcbiAgICAgICAgICBkLnggPSB3ICsgMTU7XG4gICAgICAgICAgZC55ID0gTWF0aC5yYW5kb20oKSAqIGg7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdFY29sb2dpY2FsT3ZlcmxheShzdDogVHJhaWxTdGF0ZSB8IHVuZGVmaW5lZCwgdzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLm92ZXJsYXlHcmFwaGljcy5jbGVhcigpO1xuICAgIGlmICghc3QgfHwgIXN0Lm92ZXJsYXlFbmFibGVkIHx8IHN0LnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLm92ZXJsYXlCYW5uZXJUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5vdmVybGF5U3ViVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgY2FydG9ncmFwaGljIHRlYWwgd2FzaCBvdmVyIHRoZSB3b3JsZFxuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmZpbGxTdHlsZSgweDE2MmIzNiwgMC4yNCk7XG4gICAgdGhpcy5vdmVybGF5R3JhcGhpY3MuZmlsbFJlY3QoMCwgMCwgdywgaCk7XG5cbiAgICAvLyBDYXJ0b2dyYXBoaWMgbG9uZ2l0dWRlIHN1cnZleSBsaW5lc1xuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmxpbmVTdHlsZSgxLCAweGYzYzg3OCwgMC4yMik7XG4gICAgY29uc3QgZ3JpZFNwYWNpbmcgPSAxMjA7XG4gICAgY29uc3Qgb2Zmc2V0ID0gLSh0aGlzLnNjcm9sbERpc3QgKiAwLjUpICUgZ3JpZFNwYWNpbmc7XG4gICAgZm9yIChsZXQgeCA9IG9mZnNldDsgeCA8IHc7IHggKz0gZ3JpZFNwYWNpbmcpIHtcbiAgICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5vdmVybGF5R3JhcGhpY3MubW92ZVRvKHgsIDYwKTtcbiAgICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmxpbmVUbyh4LCBoIC0gMTEwKTtcbiAgICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBUcmVhdHkgYm91bmRhcnkgYmVhY29uIGxpbmUgcmlzaW5nIGZyb20gdGhlIGhvcml6b25cbiAgICBjb25zdCB0cmVhdHlYID0gdyAqIDAuNjI7XG4gICAgdGhpcy5vdmVybGF5R3JhcGhpY3MubGluZVN0eWxlKDIuNSwgMHhmM2M4NzgsIDAuODUpO1xuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLm1vdmVUbyh0cmVhdHlYLCBoICogMC4zMik7XG4gICAgdGhpcy5vdmVybGF5R3JhcGhpY3MubGluZVRvKHRyZWF0eVgsIGggKiAwLjc4KTtcbiAgICB0aGlzLm92ZXJsYXlHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgdGhpcy5vdmVybGF5R3JhcGhpY3MuZmlsbFN0eWxlKDB4ZjNjODc4LCAwLjkpO1xuICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmZpbGxDaXJjbGUodHJlYXR5WCwgaCAqIDAuMzIsIDYpO1xuXG4gICAgLy8gQmlzb24gbWlncmF0aW9uIGNvcnJpZG9yIGN1cnZlZCBkYXNoZWQgYXJjcyBhY3Jvc3MgdGhlIHBsYWluc1xuICAgIGlmIChzdC50ZXJyaXRvcnkuYmlzb25EZW5zaXR5ID49IDAuMjUpIHtcbiAgICAgIGNvbnN0IGNvcnJpZG9yQ29sb3IgPSBzdC5pbXBhY3QuYmlzb25EaXNydXB0aW9uID4gNTUgPyAweGUwNmQ1MyA6IDB4N2RkNDliO1xuICAgICAgdGhpcy5vdmVybGF5R3JhcGhpY3MubGluZVN0eWxlKDIuNSwgY29ycmlkb3JDb2xvciwgMC43OCk7XG4gICAgICBjb25zdCB5TWlkID0gaCAqIDAuNTY7XG4gICAgICBmb3IgKGxldCBzZWcgPSAwOyBzZWcgPCAxMDsgc2VnKyspIHtcbiAgICAgICAgY29uc3Qgc3ggPSB3ICogMC4xNCArIHNlZyAqICh3ICogMC4wNzUpO1xuICAgICAgICBjb25zdCBzeSA9IHlNaWQgKyBNYXRoLnNpbihzZWcgKiAwLjYgKyB0aGlzLmFuaW1UaW1lICogMS44KSAqIDE0O1xuICAgICAgICB0aGlzLm92ZXJsYXlHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5vdmVybGF5R3JhcGhpY3MubW92ZVRvKHN4LCBzeSk7XG4gICAgICAgIHRoaXMub3ZlcmxheUdyYXBoaWNzLmxpbmVUbyhzeCArIHcgKiAwLjA0LCBzeSArIE1hdGguY29zKHNlZyAqIDAuNikgKiA1KTtcbiAgICAgICAgdGhpcy5vdmVybGF5R3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEdyYXppbmcgZm9vdHByaW50IGluZGljYXRvciBzdHJpcCBhbG9uZyB0aGUgZGlydCB0cmFpbFxuICAgIGNvbnN0IGdyYXppbmdDb2xvciA9XG4gICAgICBzdC5pbXBhY3QuZ3JhemluZ0Zvb3RwcmludCA8IDM1XG4gICAgICAgID8gMHg2MmM0ODRcbiAgICAgICAgOiBzdC5pbXBhY3QuZ3JhemluZ0Zvb3RwcmludCA8IDY4XG4gICAgICAgICAgPyAweGU4YjI0YVxuICAgICAgICAgIDogMHhkOTUzNGY7XG4gICAgdGhpcy5vdmVybGF5R3JhcGhpY3MuZmlsbFN0eWxlKGdyYXppbmdDb2xvciwgMC4zMik7XG4gICAgdGhpcy5vdmVybGF5R3JhcGhpY3MuZmlsbFJlY3QoMCwgaCAqIDAuNzIsIHcsIDE2KTtcblxuICAgIC8vIFRlcnJpdG9yeSBoZWFkZXIgZGlyZWN0bHkgb24gdGhlIHBhbm9yYW1pYyBtYXBcbiAgICBjb25zdCBsb2dnZWQgPSBzdC5pbXBhY3QubG9nZ2VkVGVycml0b3JpZXMuaW5jbHVkZXMoc3QudGVycml0b3J5LmlkKTtcbiAgICB0aGlzLm92ZXJsYXlCYW5uZXJUZXh0XG4gICAgICAuc2V0VGV4dChgJHtzdC50ZXJyaXRvcnkubmFtZS50b1VwcGVyQ2FzZSgpfSAgJHtsb2dnZWQgPyAnXHUyNzEzIFNVUlZFWUVEJyA6ICdcdTIwMjIgVU5MT0dHRUQnfWApXG4gICAgICAuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLm92ZXJsYXlTdWJUZXh0XG4gICAgICAuc2V0VGV4dChgJHtzdC50ZXJyaXRvcnkubmF0aW9uc30gIHwgIEJpc29uIENvcnJpZG9yIERlbnNpdHk6ICR7TWF0aC5yb3VuZChzdC50ZXJyaXRvcnkuYmlzb25EZW5zaXR5ICogMTAwKX0lYClcbiAgICAgIC5zZXRWaXNpYmxlKHRydWUpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjbGljaydcbiAgfCAnY3JlYWsnXG4gIHwgJ3NwbGFzaCdcbiAgfCAnaGF6YXJkJ1xuICB8ICdkaXBsb21hY3knXG4gIHwgJ3JlcGFpcidcbiAgfCAnY2FtcCdcbiAgfCAndmljdG9yeSc7XG5cbmNvbnN0IEFVRElPX1RSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtX2Zyb250aWVyOiAnYXNzZXRzL2F1ZGlvL2JnbV9mcm9udGllci5tcDMnLFxuICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgY3JlYWs6ICdhc3NldHMvYXVkaW8vc2Z4X3dhZ29uX2NyZWFrLndhdicsXG4gIHNwbGFzaDogJ2Fzc2V0cy9hdWRpby9zZnhfcml2ZXJfc3BsYXNoLndhdicsXG4gIGhhemFyZDogJ2Fzc2V0cy9hdWRpby9zZnhfaGF6YXJkLndhdicsXG4gIGRpcGxvbWFjeTogJ2Fzc2V0cy9hdWRpby9zZnhfZGlwbG9tYWN5LndhdicsXG4gIHJlcGFpcjogJ2Fzc2V0cy9hdWRpby9zZnhfcmVwYWlyLndhdicsXG4gIGNhbXA6ICdhc3NldHMvYXVkaW8vc2Z4X2NhbXAud2F2JyxcbiAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIEF1ZGlvQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjYyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdvdmVybGFuZF9zdGV3YXJkX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogODAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGluZ1Byb21pc2UpIHtcbiAgICAgIHRoaXMubG9hZGluZ1Byb21pc2UgPSB0aGlzLmF1ZGlvXG4gICAgICAgIC5sb2FkKEFVRElPX1RSQUNLUylcbiAgICAgICAgLnRoZW4oKCkgPT4ge1xuICAgICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtX2Zyb250aWVyJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAvLyBBdWRpbyBsb2FkIGZhaWx1cmUgc2hvdWxkIG5ldmVyIGJsb2NrIGdhbWVwbGF5XG4gICAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAodGhpcy5sb2FkZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtX2Zyb250aWVyJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNDAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjY1KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHR5cGUge1xuICBDYXJnb0l0ZW1EZWYsXG4gIENhcmdvTWFuaWZlc3QsXG4gIERlcGFydHVyZU9wdGlvbixcbiAgUmVnaW9uRGVmLFxuICBTZWFzb25CYW5kLFxuICBUZXJyaXRvcnlab25lLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBUT1RBTF9UUkFJTF9NSUxFUyA9IDIwMDA7XG5leHBvcnQgY29uc3QgTUFYX1dBR09OX0NBUEFDSVRZX0xCID0gMjAwMDtcbmV4cG9ydCBjb25zdCBTVEFSVElOR19CVURHRVQgPSA0MjA7XG5leHBvcnQgY29uc3QgT0NUT0JFUl9TTk9XX0RBWSA9IDI3NDsgLy8gT2N0b2JlciAxIChkYXkgMjc0KVxuZXhwb3J0IGNvbnN0IEhBUkRfV0lOVEVSX0RBWSA9IDI5ODsgIC8vIE9jdG9iZXIgMjUgKGJsaXp6YXJkIHRyYXAgaW4gbW91bnRhaW4gcGFzc2VzKVxuXG5leHBvcnQgY29uc3QgQ0FSR09fSVRFTVM6IENhcmdvSXRlbURlZltdID0gW1xuICB7XG4gICAga2V5OiAnZmxvdXInLFxuICAgIGxhYmVsOiAnRmxvdXIgJiBQcm92aXNpb25zJyxcbiAgICB1bml0OiAnbGInLFxuICAgIHdlaWdodFBlclVuaXQ6IDEsXG4gICAgY29zdFBlclVuaXQ6IDAuMjUsXG4gICAgc3RlcDogNTAsXG4gICAgbWluOiAxMDAsXG4gICAgbWF4OiAxMTAwLFxuICAgIGhpbnQ6ICdGZWVkcyB0aGUgcGFydHkgZGFpbHk7IGhlYXZ5IGluIGxhcmdlIGFtb3VudHMuJyxcbiAgfSxcbiAge1xuICAgIGtleTogJ3dhdGVyJyxcbiAgICBsYWJlbDogJ1dhdGVyIEJhcnJlbHMnLFxuICAgIHVuaXQ6ICdnYWwnLFxuICAgIHdlaWdodFBlclVuaXQ6IDgsXG4gICAgY29zdFBlclVuaXQ6IDAuNixcbiAgICBzdGVwOiAxMCxcbiAgICBtaW46IDIwLFxuICAgIG1heDogMTIwLFxuICAgIGhpbnQ6ICc4IGxiL2dhbC4gRXNzZW50aWFsIG9uIHRoZSBhcmlkIEhpZ2ggUGxhaW5zLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdheGxlcycsXG4gICAgbGFiZWw6ICdTcGFyZSBBeGxlcyAmIFRpbWJlcicsXG4gICAgdW5pdDogJ3NldHMnLFxuICAgIHdlaWdodFBlclVuaXQ6IDQ1LFxuICAgIGNvc3RQZXJVbml0OiAyMixcbiAgICBzdGVwOiAxLFxuICAgIG1pbjogMCxcbiAgICBtYXg6IDgsXG4gICAgaGludDogJzQ1IGxiIGVhY2guIEVuYWJsZXMgdGhvcm91Z2ggcmVwYWlycyBvbiByb3VnaCB0ZXJyYWluLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICd0cmFkZUdvb2RzJyxcbiAgICBsYWJlbDogJ1RyYWRlIEdvb2RzJyxcbiAgICB1bml0OiAnY3JhdGVzJyxcbiAgICB3ZWlnaHRQZXJVbml0OiAyNSxcbiAgICBjb3N0UGVyVW5pdDogMTgsXG4gICAgc3RlcDogMSxcbiAgICBtaW46IDAsXG4gICAgbWF4OiAxMixcbiAgICBoaW50OiAnMjUgbGIgZWFjaC4gVXNlZCBmb3IgcmVzcGVjdGZ1bCB0cmVhdHkgYmFydGVyICYgZmVycmllcy4nLFxuICB9LFxuICB7XG4gICAga2V5OiAnaGVyYnMnLFxuICAgIGxhYmVsOiAnTWVkaWNpbmFsIEhlcmJzJyxcbiAgICB1bml0OiAnYnVuZGxlcycsXG4gICAgd2VpZ2h0UGVyVW5pdDogNCxcbiAgICBjb3N0UGVyVW5pdDogOCxcbiAgICBzdGVwOiAxLFxuICAgIG1pbjogMCxcbiAgICBtYXg6IDEwLFxuICAgIGhpbnQ6ICc0IGxiIGVhY2guIEJyZXcgbmF0dXJhbCByZW1lZGllcyB0byByZXN0b3JlIGhlYWx0aC4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfQ0FSR086IENhcmdvTWFuaWZlc3QgPSB7XG4gIGZsb3VyOiA1NTAsXG4gIHdhdGVyOiA2MCxcbiAgYXhsZXM6IDMsXG4gIHRyYWRlR29vZHM6IDUsXG4gIGhlcmJzOiA0LFxufTtcblxuZXhwb3J0IGNvbnN0IERFUEFSVFVSRV9PUFRJT05TOiBEZXBhcnR1cmVPcHRpb25bXSA9IFtcbiAge1xuICAgIGlkOiAnZWFybHlfc3ByaW5nJyxcbiAgICBsYWJlbDogJ0Vhcmx5IFNwcmluZyAoQXByaWwgMSknLFxuICAgIHN0YXJ0RGF5T2ZZZWFyOiA5MSxcbiAgICBkYXRlTGFiZWw6ICdBcHIgMScsXG4gICAgZGVzY3JpcHRpb246ICdHZW5lcm91cyBtYXJnaW4gYmVmb3JlIE9jdG9iZXIgc25vd3MsIGJ1dCBzd29sbGVuIHJpdmVycyBhbmQgc3ByaW5nIG11ZCByYWlzZSBmb3JkaW5nIHJpc2suJyxcbiAgICByaXZlclJpc2tCb251czogMC4xNixcbiAgfSxcbiAge1xuICAgIGlkOiAnbWlkX3NwcmluZycsXG4gICAgbGFiZWw6ICdNaWQgU3ByaW5nIChBcHJpbCAyMiknLFxuICAgIHN0YXJ0RGF5T2ZZZWFyOiAxMTIsXG4gICAgZGF0ZUxhYmVsOiAnQXByIDIyJyxcbiAgICBkZXNjcmlwdGlvbjogJ0JhbGFuY2VkIHdpbmRvdzogZmlybSB0cmFpbHMgYW5kIGdyZWVuIGZvcmFnZSwgd2l0aCBzdGVhZHkgcGFjaW5nIG5lZWRlZCBiZWZvcmUgYXV0dW1uLicsXG4gICAgcml2ZXJSaXNrQm9udXM6IDAuMDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xhdGVfc3ByaW5nJyxcbiAgICBsYWJlbDogJ0xhdGUgU3ByaW5nIChNYXkgMTQpJyxcbiAgICBzdGFydERheU9mWWVhcjogMTM0LFxuICAgIGRhdGVMYWJlbDogJ01heSAxNCcsXG4gICAgZGVzY3JpcHRpb246ICdMb3csIHNhZmVyIHJpdmVycyBhdCBmaXJzdCwgYnV0IGEgdGlnaHQgcmFjZSB0byBjcm9zcyB0aGUgTW91bnRhaW4gUGFzc2VzIGJlZm9yZSBPY3RvYmVyIHNub3dzLicsXG4gICAgcml2ZXJSaXNrQm9udXM6IC0wLjA4LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFJFR0lPTlM6IFJlZ2lvbkRlZltdID0gW1xuICB7XG4gICAgaWQ6ICdwcmFpcmllJyxcbiAgICBuYW1lOiAnUHJhaXJpZScsXG4gICAgc3RhcnRNaWxlOiAwLFxuICAgIGVuZE1pbGU6IDQwMCxcbiAgICBiYXNlRWxldmF0aW9uOiA4MjAsXG4gICAgcGVha0VsZXZhdGlvbjogMTUwMCxcbiAgICB0aW50SGV4OiAweGQ5ZThkMCxcbiAgfSxcbiAge1xuICAgIGlkOiAncml2ZXJfdmFsbGV5cycsXG4gICAgbmFtZTogJ1JpdmVyIFZhbGxleXMnLFxuICAgIHN0YXJ0TWlsZTogNDAwLFxuICAgIGVuZE1pbGU6IDg1MCxcbiAgICBiYXNlRWxldmF0aW9uOiAxNTAwLFxuICAgIHBlYWtFbGV2YXRpb246IDM0MDAsXG4gICAgdGludEhleDogMHhlNmRlYzIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hpZ2hfcGxhaW5zJyxcbiAgICBuYW1lOiAnSGlnaCBQbGFpbnMnLFxuICAgIHN0YXJ0TWlsZTogODUwLFxuICAgIGVuZE1pbGU6IDEzNTAsXG4gICAgYmFzZUVsZXZhdGlvbjogMzQwMCxcbiAgICBwZWFrRWxldmF0aW9uOiA2OTAwLFxuICAgIHRpbnRIZXg6IDB4ZWJkNGIyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtb3VudGFpbl9wYXNzZXMnLFxuICAgIG5hbWU6ICdNb3VudGFpbiBQYXNzZXMnLFxuICAgIHN0YXJ0TWlsZTogMTM1MCxcbiAgICBlbmRNaWxlOiAxNzUwLFxuICAgIGJhc2VFbGV2YXRpb246IDY5MDAsXG4gICAgcGVha0VsZXZhdGlvbjogODI1MCxcbiAgICB0aW50SGV4OiAweGM4ZDllNixcbiAgfSxcbiAge1xuICAgIGlkOiAnb3JlZ29uX3ZhbGxleScsXG4gICAgbmFtZTogJ09yZWdvbiBWYWxsZXknLFxuICAgIHN0YXJ0TWlsZTogMTc1MCxcbiAgICBlbmRNaWxlOiAyMDAwLFxuICAgIGJhc2VFbGV2YXRpb246IDUyMDAsXG4gICAgcGVha0VsZXZhdGlvbjogNDIwLFxuICAgIHRpbnRIZXg6IDB4Y2ZlM2NmLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFRFUlJJVE9SSUVTOiBUZXJyaXRvcnlab25lW10gPSBbXG4gIHtcbiAgICBpZDogJ2thd19vc2FnZScsXG4gICAgbmFtZTogJ0thdyAmIE9zYWdlIFJpdmVybGFuZHMnLFxuICAgIG5hdGlvbnM6ICdLYXcgJiBPc2FnZSBOYXRpb25zJyxcbiAgICBzdGFydE1pbGU6IDAsXG4gICAgZW5kTWlsZTogMjYwLFxuICAgIHRyZWF0eU5vdGU6ICdUYWxsZ3Jhc3Mgd2F0ZXJzaGVkIGFuZCByaXZlciBjcm9zc2luZ3MgYm9yZGVyZWQgYnkgMTgyNSB0cmVhdHkgbGluZXMuJyxcbiAgICBiaXNvbkRlbnNpdHk6IDAuMjUsXG4gICAgY29sb3I6ICcjNWM4ZjZjJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncGF3bmVlX3BsYWlucycsXG4gICAgbmFtZTogJ1Bhd25lZSBDb25mZWRlcmFjeSBIb21lbGFuZHMnLFxuICAgIG5hdGlvbnM6ICdQYXduZWUgTmF0aW9uJyxcbiAgICBzdGFydE1pbGU6IDI2MCxcbiAgICBlbmRNaWxlOiA1NjAsXG4gICAgdHJlYXR5Tm90ZTogJ1BsYXR0ZSBSaXZlciBlYXJ0aGxvZGdlIHZhbGxleXM7IGhlYXZ5IHdhZ29uIHRyYWZmaWMgc3RyYWlucyByaXZlcnNpZGUgdGltYmVyICYgZ3Jhc3MuJyxcbiAgICBiaXNvbkRlbnNpdHk6IDAuNjUsXG4gICAgY29sb3I6ICcjODg5OTQ4JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGFrb3RhX2NoZXllbm5lJyxcbiAgICBuYW1lOiAnTGFrb3RhICYgQ2hleWVubmUgQmlzb24gQ29ycmlkb3InLFxuICAgIG5hdGlvbnM6ICdMYWtvdGEsIERha290YSAmIENoZXllbm5lIE5hdGlvbnMnLFxuICAgIHN0YXJ0TWlsZTogNTYwLFxuICAgIGVuZE1pbGU6IDEwODAsXG4gICAgdHJlYXR5Tm90ZTogJ1ByaW1hcnkgc2Vhc29uYWwgYmlzb24gbWlncmF0aW9uIGNvcnJpZG9yOyB3YWdvbiBydXRzIGFuZCBvdmVyZ3JhemluZyBkaXNydXB0IGhlcmRzLicsXG4gICAgYmlzb25EZW5zaXR5OiAwLjk1LFxuICAgIGNvbG9yOiAnI2M0N2IzNCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Nob3Nob25lX2FyYXBhaG8nLFxuICAgIG5hbWU6ICdTaG9zaG9uZSAmIEFyYXBhaG8gTW91bnRhaW4gUGFzc2VzJyxcbiAgICBuYXRpb25zOiAnRWFzdGVybiBTaG9zaG9uZSAmIEFyYXBhaG8gTmF0aW9ucycsXG4gICAgc3RhcnRNaWxlOiAxMDgwLFxuICAgIGVuZE1pbGU6IDE1NjAsXG4gICAgdHJlYXR5Tm90ZTogJ0hpZ2gtYWx0aXR1ZGUgU291dGggUGFzcyB3YXRlcnNoZWQgYW5kIHN1bW1lciBodW50aW5nIGdyb3VuZHMuJyxcbiAgICBiaXNvbkRlbnNpdHk6IDAuNDUsXG4gICAgY29sb3I6ICcjNGU3Yzk2JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29sdW1iaWFfbmF0aW9ucycsXG4gICAgbmFtZTogJ0NheXVzZSwgTmV6IFBlcmNlICYgQ29sdW1iaWEgTGFuZHMnLFxuICAgIG5hdGlvbnM6ICdDYXl1c2UsIFVtYXRpbGxhICYgTmV6IFBlcmNlIE5hdGlvbnMnLFxuICAgIHN0YXJ0TWlsZTogMTU2MCxcbiAgICBlbmRNaWxlOiAyMDAwLFxuICAgIHRyZWF0eU5vdGU6ICdCbHVlIE1vdW50YWluIHJpZGdlcyBhbmQgc2FsbW9uLXJpY2ggQ29sdW1iaWEgdHJpYnV0YXJpZXMuJyxcbiAgICBiaXNvbkRlbnNpdHk6IDAuMTUsXG4gICAgY29sb3I6ICcjNmI1YzhhJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgTWlsZXN0b25lVHJpZ2dlciB7XG4gIGlkOiBzdHJpbmc7XG4gIG1pbGU6IG51bWJlcjtcbiAgdHlwZTogJ3JpdmVyJyB8ICdkaXBsb21hY3knIHwgJ2xhbmRtYXJrJztcbiAgbmFtZTogc3RyaW5nO1xuICBkZXNjcmlwdGlvbjogc3RyaW5nO1xuICByaXZlckRlcHRoPzogbnVtYmVyOyAvLyBmZWV0XG4gIHRlcnJpdG9yeUlkPzogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgVFJBSUxfTUlMRVNUT05FUzogTWlsZXN0b25lVHJpZ2dlcltdID0gW1xuICB7XG4gICAgaWQ6ICdyaXZlcl9rYW5zYXMnLFxuICAgIG1pbGU6IDE0NSxcbiAgICB0eXBlOiAncml2ZXInLFxuICAgIG5hbWU6ICdLYW5zYXMgUml2ZXIgQ3Jvc3NpbmcnLFxuICAgIGRlc2NyaXB0aW9uOiAnU3ByaW5nIHJ1bm9mZiBydXNoZXMgYmV0d2VlbiBtdWRkeSBiYW5rcy4gSGVhdnkgd2Fnb25zIHJpc2sgYm9nZ2luZyBkb3duIG9yIGxvc2luZyBiYXJyZWxzIGluIHRoZSBjdXJyZW50LicsXG4gICAgcml2ZXJEZXB0aDogNC4xLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkaXBfcGF3bmVlJyxcbiAgICBtaWxlOiAzMzAsXG4gICAgdHlwZTogJ2RpcGxvbWFjeScsXG4gICAgbmFtZTogJ1Bhd25lZSBSaXZlcmxhbmRzIENvdW5jaWwnLFxuICAgIGRlc2NyaXB0aW9uOiAnUGF3bmVlIHNjb3V0cyBtZWV0IHlvdXIgdHJhaW4gbmVhciB0aGUgUGxhdHRlIG1lYWRvd3MuIEhlYXZ5IHdhZ29uIGhlcmRzIGhhdmUgYWxyZWFkeSB0cmFtcGxlZCByaXZlcnNpZGUgZ3JhemluZyBwbG90cy4nLFxuICAgIHRlcnJpdG9yeUlkOiAncGF3bmVlX3BsYWlucycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xhbmRtYXJrX2NoaW1uZXknLFxuICAgIG1pbGU6IDU4NSxcbiAgICB0eXBlOiAnbGFuZG1hcmsnLFxuICAgIG5hbWU6ICdDaGltbmV5IFJvY2sgJiBCaXNvbiBNaWdyYXRpb24nLFxuICAgIGRlc2NyaXB0aW9uOiAnQSB2YXN0IGRhcmsgcmliYm9uIG9mIFBsYWlucyBiaXNvbiBjcm9zc2VzIHRoZSB2YWxsZXkgYmVuZWF0aCBDaGltbmV5IFJvY2suIFB1c2hpbmcgc3RyYWlnaHQgdGhyb3VnaCB3aWxsIHNjYXR0ZXIgdGhlIGhlcmQuJyxcbiAgICB0ZXJyaXRvcnlJZDogJ2xha290YV9jaGV5ZW5uZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JpdmVyX25vcnRoX3BsYXR0ZScsXG4gICAgbWlsZTogNzcwLFxuICAgIHR5cGU6ICdyaXZlcicsXG4gICAgbmFtZTogJ05vcnRoIFBsYXR0ZSBSaXZlciBGb3JkJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Jyb2FkLCBicmFpZGVkIGN1cnJlbnRzIGNhcnZlIGFjcm9zcyBzYW5keSBzaG9hbHMuIExvY2FsIGZlcnJ5bWVuIGFuZCB0cmFkZXJzIGhhdmUgc2V0IHVwIHJvcGUgY3Jvc3NpbmdzIGFsb25nIHRoZSBiZW5kLicsXG4gICAgcml2ZXJEZXB0aDogNC44LFxuICB9LFxuICB7XG4gICAgaWQ6ICdkaXBfbGFrb3RhJyxcbiAgICBtaWxlOiA5ODAsXG4gICAgdHlwZTogJ2RpcGxvbWFjeScsXG4gICAgbmFtZTogJ0xha290YSAmIENoZXllbm5lIFRyZWF0eSBCb3VuZGFyeScsXG4gICAgZGVzY3JpcHRpb246ICdQYWludGVkIGxvZGdlcG9sZXMgbWFyayBhbiBhY3RpdmUgc3VtbWVyIGh1bnRpbmcgdGVycml0b3J5LiBFbWlncmFudCBjYXJhdmFucyBoYXZlIHN0cmFpbmVkIGZvcmFnZSBhbmQgdGltYmVyIGFsb25nIHRoaXMgY29ycmlkb3IuJyxcbiAgICB0ZXJyaXRvcnlJZDogJ2xha290YV9jaGV5ZW5uZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2RpcF9zaG9zaG9uZScsXG4gICAgbWlsZTogMTMyMCxcbiAgICB0eXBlOiAnZGlwbG9tYWN5JyxcbiAgICBuYW1lOiAnU291dGggUGFzcyBEaXZpZGUgJiBTaG9zaG9uZSBDYW1wJyxcbiAgICBkZXNjcmlwdGlvbjogJ0F0IDcsNTAwIGZlZXQgYWNyb3NzIHRoZSBDb250aW5lbnRhbCBEaXZpZGUsIFNob3Nob25lIGd1aWRlcyBrbm93IHRoZSBkcnkgY3V0b2ZmcyBhbmQgZWFybHkgc25vdyBwb2NrZXRzIGFoZWFkLicsXG4gICAgdGVycml0b3J5SWQ6ICdzaG9zaG9uZV9hcmFwYWhvJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncml2ZXJfc25ha2UnLFxuICAgIG1pbGU6IDE1NTAsXG4gICAgdHlwZTogJ3JpdmVyJyxcbiAgICBuYW1lOiAnU25ha2UgUml2ZXIgQ2FueW9uIENyb3NzaW5nJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NvbGQgc25vd21lbHQgc3VyZ2VzIHRocm91Z2ggYmFzYWx0IGJhbmtzLiBBIGhlYXZ5IHBheWxvYWQgY291bGQgc3dhbXAgdGhlIHdhZ29uIGJlZCBpbiB0aGUgZGVlcCBjaGFubmVsLicsXG4gICAgcml2ZXJEZXB0aDogNS40LFxuICB9LFxuICB7XG4gICAgaWQ6ICdkaXBfY29sdW1iaWEnLFxuICAgIG1pbGU6IDE4MTAsXG4gICAgdHlwZTogJ2RpcGxvbWFjeScsXG4gICAgbmFtZTogJ0JsdWUgTW91bnRhaW5zICYgQ2F5dXNlIFZhbGxleScsXG4gICAgZGVzY3JpcHRpb246ICdTdGVlcCBwaW5lIGRlc2NlbnRzIG9wZW4gdG93YXJkIHRoZSBDb2x1bWJpYSBCYXNpbi4gQ2F5dXNlIGVsZGVycyBvZmZlciB0cmFpbCBrbm93bGVkZ2UgYW5kIHJpdmVyLXJhZnRpbmcgcGFzc2FnZS4nLFxuICAgIHRlcnJpdG9yeUlkOiAnY29sdW1iaWFfbmF0aW9ucycsXG4gIH0sXG5dO1xuXG4vLyBFbGV2YXRpb24gcHJvZmlsZSBjdXJ2ZSBzYW1wbGVkIGFjcm9zcyAwLi4yMDAwIG1pbGVzXG5jb25zdCBFTEVWQVRJT05fS05PVFM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICBbMCwgODIwXSxcbiAgWzIwMCwgMTEwMF0sXG4gIFs0MDAsIDE1MjBdLFxuICBbNjAwLCAyNjUwXSxcbiAgWzg1MCwgMzk1MF0sXG4gIFsxMDUwLCA1NjAwXSxcbiAgWzEyNTAsIDY5NTBdLFxuICBbMTM2MCwgNzU1MF0sIC8vIFNvdXRoIFBhc3NcbiAgWzE1MjAsIDYyMDBdLFxuICBbMTY4MCwgODE1MF0sIC8vIEJsdWUgTW91bnRhaW5zIC8gSGlnaCBQYXNzXG4gIFsxODIwLCA0NDAwXSxcbiAgWzE5MjAsIDE2MDBdLFxuICBbMjAwMCwgNDIwXSwgIC8vIE9yZWdvbiBWYWxsZXlcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRFbGV2YXRpb25BdE1pbGUobWlsZTogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgbSA9IE1hdGgubWF4KDAsIE1hdGgubWluKFRPVEFMX1RSQUlMX01JTEVTLCBtaWxlKSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgRUxFVkFUSU9OX0tOT1RTLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IFttMCwgZTBdID0gRUxFVkFUSU9OX0tOT1RTW2ldO1xuICAgIGNvbnN0IFttMSwgZTFdID0gRUxFVkFUSU9OX0tOT1RTW2kgKyAxXTtcbiAgICBpZiAobSA+PSBtMCAmJiBtIDw9IG0xKSB7XG4gICAgICBjb25zdCB0ID0gKG0gLSBtMCkgLyAobTEgLSBtMCk7XG4gICAgICByZXR1cm4gTWF0aC5yb3VuZChlMCArIChlMSAtIGUwKSAqIHQpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gNDIwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UmVnaW9uQXRNaWxlKG1pbGU6IG51bWJlcik6IFJlZ2lvbkRlZiB7XG4gIGZvciAoY29uc3QgciBvZiBSRUdJT05TKSB7XG4gICAgaWYgKG1pbGUgPj0gci5zdGFydE1pbGUgJiYgbWlsZSA8PSByLmVuZE1pbGUpIHJldHVybiByO1xuICB9XG4gIHJldHVybiBSRUdJT05TW1JFR0lPTlMubGVuZ3RoIC0gMV07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRUZXJyaXRvcnlBdE1pbGUobWlsZTogbnVtYmVyKTogVGVycml0b3J5Wm9uZSB7XG4gIGZvciAoY29uc3QgdCBvZiBURVJSSVRPUklFUykge1xuICAgIGlmIChtaWxlID49IHQuc3RhcnRNaWxlICYmIG1pbGUgPD0gdC5lbmRNaWxlKSByZXR1cm4gdDtcbiAgfVxuICByZXR1cm4gVEVSUklUT1JJRVNbVEVSUklUT1JJRVMubGVuZ3RoIC0gMV07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTZWFzb25CYW5kKGRheU9mWWVhcjogbnVtYmVyKTogU2Vhc29uQmFuZCB7XG4gIGlmIChkYXlPZlllYXIgPCAxNTIpIHJldHVybiAnc3ByaW5nJzsgICAgICAgLy8gQmVmb3JlIEp1biAxXG4gIGlmIChkYXlPZlllYXIgPCAyNDQpIHJldHVybiAnc3VtbWVyJzsgICAgICAgLy8gSnVuIDEgLSBBdWcgMzFcbiAgaWYgKGRheU9mWWVhciA8IE9DVE9CRVJfU05PV19EQVkpIHJldHVybiAnYXV0dW1uJzsgLy8gU2VwIDEgLSBTZXAgMzBcbiAgcmV0dXJuICdvY3RvYmVyX3Nub3cnOyAgICAgICAgICAgICAgICAgICAgICAvLyBPY3QgMStcbn1cblxuY29uc3QgTU9OVEhfTkFNRVMgPSBbJ0phbicsICdGZWInLCAnTWFyJywgJ0FwcicsICdNYXknLCAnSnVuJywgJ0p1bCcsICdBdWcnLCAnU2VwJywgJ09jdCcsICdOb3YnLCAnRGVjJ107XG5jb25zdCBNT05USF9EQVlTID0gWzMxLCAyOCwgMzEsIDMwLCAzMSwgMzAsIDMxLCAzMSwgMzAsIDMxLCAzMCwgMzFdO1xuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0RGF5T2ZZZWFyKGRheU9mWWVhcjogbnVtYmVyKTogc3RyaW5nIHtcbiAgbGV0IGQgPSBNYXRoLm1heCgxLCBNYXRoLm1pbigzNjUsIE1hdGguZmxvb3IoZGF5T2ZZZWFyKSkpO1xuICBmb3IgKGxldCBtID0gMDsgbSA8IDEyOyBtKyspIHtcbiAgICBpZiAoZCA8PSBNT05USF9EQVlTW21dKSB7XG4gICAgICByZXR1cm4gYCR7TU9OVEhfTkFNRVNbbV19ICR7ZH1gO1xuICAgIH1cbiAgICBkIC09IE1PTlRIX0RBWVNbbV07XG4gIH1cbiAgcmV0dXJuICdEZWMgMzEnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlUGF5bG9hZFdlaWdodChjYXJnbzogQ2FyZ29NYW5pZmVzdCk6IG51bWJlciB7XG4gIGxldCB0b3RhbCA9IDA7XG4gIGZvciAoY29uc3QgaXRlbSBvZiBDQVJHT19JVEVNUykge1xuICAgIHRvdGFsICs9IGNhcmdvW2l0ZW0ua2V5XSAqIGl0ZW0ud2VpZ2h0UGVyVW5pdDtcbiAgfVxuICByZXR1cm4gTWF0aC5yb3VuZCh0b3RhbCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVNYW5pZmVzdENvc3QoY2FyZ286IENhcmdvTWFuaWZlc3QpOiBudW1iZXIge1xuICBsZXQgdG90YWwgPSAwO1xuICBmb3IgKGNvbnN0IGl0ZW0gb2YgQ0FSR09fSVRFTVMpIHtcbiAgICB0b3RhbCArPSBjYXJnb1tpdGVtLmtleV0gKiBpdGVtLmNvc3RQZXJVbml0O1xuICB9XG4gIHJldHVybiBNYXRoLnJvdW5kKHRvdGFsKTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7XG4gIENBUkdPX0lURU1TLFxuICBERUZBVUxUX0NBUkdPLFxuICBERVBBUlRVUkVfT1BUSU9OUyxcbiAgSEFSRF9XSU5URVJfREFZLFxuICBNQVhfV0FHT05fQ0FQQUNJVFlfTEIsXG4gIE9DVE9CRVJfU05PV19EQVksXG4gIFNUQVJUSU5HX0JVREdFVCxcbiAgVEVSUklUT1JJRVMsXG4gIFRPVEFMX1RSQUlMX01JTEVTLFxuICBUUkFJTF9NSUxFU1RPTkVTLFxuICBjYWxjdWxhdGVNYW5pZmVzdENvc3QsXG4gIGNhbGN1bGF0ZVBheWxvYWRXZWlnaHQsXG4gIGZvcm1hdERheU9mWWVhcixcbiAgZ2V0RWxldmF0aW9uQXRNaWxlLFxuICBnZXRSZWdpb25BdE1pbGUsXG4gIGdldFNlYXNvbkJhbmQsXG4gIGdldFRlcnJpdG9yeUF0TWlsZSxcbiAgdHlwZSBNaWxlc3RvbmVUcmlnZ2VyLFxufSBmcm9tICcuLi9kYXRhL3RyYWlsRGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZUVuY291bnRlcixcbiAgQ2FyZ29NYW5pZmVzdCxcbiAgRGVwYXJ0dXJlV2luZG93SWQsXG4gIEZpbmFsUmVwb3J0LFxuICBQYWNlTW9kZSxcbiAgUmF0aW9uTW9kZSxcbiAgU2F2ZWRMZWRnZXIsXG4gIFRyYWlsU3RhdGUsXG4gIFdlYXRoZXJUeXBlLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgdHlwZSB7IFNmeEtleSB9IGZyb20gJy4vYXVkaW8nO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogKHN0YXRlOiBUcmFpbFN0YXRlKSA9PiB2b2lkO1xuICB0b2FzdDogKG1lc3NhZ2U6IHN0cmluZykgPT4gdm9pZDtcbiAgc2Z4OiAoa2V5OiBTZnhLZXkpID0+IHZvaWQ7XG4gIGxlZGdlckxvYWRlZDogKGxlZGdlcjogU2F2ZWRMZWRnZXIpID0+IHZvaWQ7XG59XG5cbmNvbnN0IERFRkFVTFRfTEVER0VSOiBTYXZlZExlZGdlciA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgYmVzdFNjb3JlOiAwLFxuICBleHBlZGl0aW9uc0NvbXBsZXRlZDogMCxcbiAgYmVzdEdyYWRlOiAnXHUyMDE0Jyxcbn07XG5cbmNvbnN0IExFREdFUl9LRVkgPSAnb3ZlcmxhbmRfc3Rld2FyZF9sZWRnZXJfdjEnO1xuXG5leHBvcnQgY2xhc3MgVHJhaWxTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IFRyYWlsU3RhdGU7XG4gIHB1YmxpYyBsZWRnZXI6IFNhdmVkTGVkZ2VyID0geyAuLi5ERUZBVUxUX0xFREdFUiB9O1xuXG4gIHByaXZhdGUgdHJpZ2dlcmVkTWlsZXN0b25lcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIGRheUFjY3VtdWxhdG9yID0gMDtcbiAgcHJpdmF0ZSBldmVudENvb2xkb3duRGF5cyA9IDQ7XG4gIHByaXZhdGUgY3JlYWtDb29sZG93biA9IDA7XG4gIHByaXZhdGUgcm5nU2VlZCA9IDE4NDYwNTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgICB2b2lkIHRoaXMuaHlkcmF0ZUxlZGdlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIHRoaXMucm5nU2VlZCA9ICh0aGlzLnJuZ1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU2VlZCAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGh5ZHJhdGVMZWRnZXIoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IGF3YWl0IGxvYWRTdGF0ZTxQYXJ0aWFsPFNhdmVkTGVkZ2VyPj4oTEVER0VSX0tFWSwgREVGQVVMVF9MRURHRVIpO1xuICAgICAgaWYgKHJhdyAmJiB0eXBlb2YgcmF3ID09PSAnb2JqZWN0Jykge1xuICAgICAgICB0aGlzLmxlZGdlciA9IHtcbiAgICAgICAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgICAgICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKHJhdy5iZXN0U2NvcmUpID8gTnVtYmVyKHJhdy5iZXN0U2NvcmUpIDogMCxcbiAgICAgICAgICBleHBlZGl0aW9uc0NvbXBsZXRlZDogTnVtYmVyLmlzRmluaXRlKHJhdy5leHBlZGl0aW9uc0NvbXBsZXRlZClcbiAgICAgICAgICAgID8gTnVtYmVyKHJhdy5leHBlZGl0aW9uc0NvbXBsZXRlZClcbiAgICAgICAgICAgIDogMCxcbiAgICAgICAgICBiZXN0R3JhZGU6IHR5cGVvZiByYXcuYmVzdEdyYWRlID09PSAnc3RyaW5nJyA/IHJhdy5iZXN0R3JhZGUgOiAnXHUyMDE0JyxcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5lbWl0KCdsZWRnZXJMb2FkZWQnLCB0aGlzLmxlZGdlcik7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgc3RvcmFnZSBlcnJvcnNcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxTdGF0ZShzY3JlZW46IFRyYWlsU3RhdGVbJ3NjcmVlbiddKTogVHJhaWxTdGF0ZSB7XG4gICAgY29uc3QgY2FyZ286IENhcmdvTWFuaWZlc3QgPSB7IC4uLkRFRkFVTFRfQ0FSR08gfTtcbiAgICBjb25zdCBkZXBhcnR1cmU6IERlcGFydHVyZVdpbmRvd0lkID0gJ21pZF9zcHJpbmcnO1xuICAgIGNvbnN0IGRlcE9wdCA9IERFUEFSVFVSRV9PUFRJT05TLmZpbmQoKGQpID0+IGQuaWQgPT09IGRlcGFydHVyZSkhO1xuICAgIGNvbnN0IGRheU9mWWVhciA9IGRlcE9wdC5zdGFydERheU9mWWVhcjtcbiAgICBjb25zdCByZWdpb24gPSBnZXRSZWdpb25BdE1pbGUoMCk7XG4gICAgY29uc3QgdGVycml0b3J5ID0gZ2V0VGVycml0b3J5QXRNaWxlKDApO1xuICAgIGNvbnN0IHBheWxvYWRXZWlnaHQgPSBjYWxjdWxhdGVQYXlsb2FkV2VpZ2h0KGNhcmdvKTtcbiAgICBjb25zdCBjb3N0ID0gY2FsY3VsYXRlTWFuaWZlc3RDb3N0KGNhcmdvKTtcblxuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW4sXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAxLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIG1pbGVzOiAwLFxuICAgICAgICBlbGV2YXRpb246IGdldEVsZXZhdGlvbkF0TWlsZSgwKSxcbiAgICAgICAgaGVhbHRoOiAxMDAsXG4gICAgICAgIG1vcmFsZTogOTIsXG4gICAgICAgIHdhZ29uQ29uZGl0aW9uOiAxMDAsXG4gICAgICB9LFxuICAgICAgZGF5T2ZZZWFyLFxuICAgICAgZGF5c0VsYXBzZWQ6IDAsXG4gICAgICBkYXRlTGFiZWw6IGZvcm1hdERheU9mWWVhcihkYXlPZlllYXIpLFxuICAgICAgc2Vhc29uOiBnZXRTZWFzb25CYW5kKGRheU9mWWVhciksXG4gICAgICB3ZWF0aGVyOiAnQ2xlYXIgUHJhaXJpZScsXG4gICAgICByZWdpb24sXG4gICAgICB0ZXJyaXRvcnksXG4gICAgICBkZXBhcnR1cmVXaW5kb3c6IGRlcGFydHVyZSxcbiAgICAgIHBhY2U6ICdzdGVhZHknLFxuICAgICAgcmF0aW9uczogJ2ZpbGxpbmcnLFxuICAgICAgY2FyZ28sXG4gICAgICBwYXlsb2FkV2VpZ2h0LFxuICAgICAgbWF4Q2FwYWNpdHk6IE1BWF9XQUdPTl9DQVBBQ0lUWV9MQixcbiAgICAgIGJ1ZGdldFJlbWFpbmluZzogU1RBUlRJTkdfQlVER0VUIC0gY29zdCxcbiAgICAgIG92ZXJsYXlFbmFibGVkOiBmYWxzZSxcbiAgICAgIGNhcmdvRHJhd2VyT3BlbjogZmFsc2UsXG4gICAgICBwYXVzZWQ6IGZhbHNlLFxuICAgICAgZnJhZ2lsZVBhdGNoOiBmYWxzZSxcbiAgICAgIHJpdmVyQXBwcm9hY2hpbmc6IGZhbHNlLFxuICAgICAgYmlzb25OZWFyYnk6IGZhbHNlLFxuICAgICAgc2V0dGxlbWVudE5lYXJieTogZmFsc2UsXG4gICAgICBsYW5kbWFya05lYXJieTogZmFsc2UsXG4gICAgICBpbXBhY3Q6IHtcbiAgICAgICAgdHJlYXR5UmVzcGVjdDogODUsXG4gICAgICAgIGJpc29uRGlzcnVwdGlvbjogOCxcbiAgICAgICAgZ3JhemluZ0Zvb3RwcmludDogMTAsXG4gICAgICAgIGxvZ2dlZFRlcnJpdG9yaWVzOiBbXSxcbiAgICAgICAgZGlwbG9tYXRpY0FsbGlhbmNlczogMCxcbiAgICAgIH0sXG4gICAgICBhY3RpdmVFbmNvdW50ZXI6IG51bGwsXG4gICAgICByZXBvcnQ6IG51bGwsXG4gICAgICBsYXN0VG9hc3Q6ICcnLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgb3Blbk91dGZpdHRpbmcoKTogdm9pZCB7XG4gICAgdGhpcy50cmlnZ2VyZWRNaWxlc3RvbmVzLmNsZWFyKCk7XG4gICAgdGhpcy5kYXlBY2N1bXVsYXRvciA9IDA7XG4gICAgdGhpcy5ldmVudENvb2xkb3duRGF5cyA9IDQ7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCdvdXRmaXR0aW5nJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGFwcGx5QmFsYW5jZWRQcmVzZXQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5jYXJnbyA9IHsgLi4uREVGQVVMVF9DQVJHTyB9O1xuICAgIHRoaXMucmVjb21wdXRlQ2FyZ29Ub3RhbHMoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgYWRqdXN0Q2FyZ28oa2V5OiBrZXlvZiBDYXJnb01hbmlmZXN0LCBkZWx0YVN0ZXBzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdvdXRmaXR0aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IGRlZiA9IENBUkdPX0lURU1TLmZpbmQoKGkpID0+IGkua2V5ID09PSBrZXkpO1xuICAgIGlmICghZGVmKSByZXR1cm47XG4gICAgY29uc3QgbmV4dFZhbCA9IE1hdGgubWF4KGRlZi5taW4sIE1hdGgubWluKGRlZi5tYXgsIHRoaXMuc3RhdGUuY2FyZ29ba2V5XSArIGRlbHRhU3RlcHMgKiBkZWYuc3RlcCkpO1xuICAgIGNvbnN0IHRyaWFsQ2FyZ286IENhcmdvTWFuaWZlc3QgPSB7IC4uLnRoaXMuc3RhdGUuY2FyZ28sIFtrZXldOiBuZXh0VmFsIH07XG4gICAgY29uc3QgdHJpYWxXZWlnaHQgPSBjYWxjdWxhdGVQYXlsb2FkV2VpZ2h0KHRyaWFsQ2FyZ28pO1xuICAgIGNvbnN0IHRyaWFsQ29zdCA9IGNhbGN1bGF0ZU1hbmlmZXN0Q29zdCh0cmlhbENhcmdvKTtcblxuICAgIGlmIChkZWx0YVN0ZXBzID4gMCAmJiB0cmlhbFdlaWdodCA+IE1BWF9XQUdPTl9DQVBBQ0lUWV9MQikge1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ1dhZ29uIGF0IG1heGltdW0gMiwwMDAgbGIgY2FwYWNpdHkhJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChkZWx0YVN0ZXBzID4gMCAmJiB0cmlhbENvc3QgPiBTVEFSVElOR19CVURHRVQpIHtcbiAgICAgIHRoaXMucHVzaFRvYXN0KCdOb3QgZW5vdWdoIG91dGZpdHRpbmcgZnVuZHMgcmVtYWluaW5nLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuY2FyZ28gPSB0cmlhbENhcmdvO1xuICAgIHRoaXMucmVjb21wdXRlQ2FyZ29Ub3RhbHMoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0RGVwYXJ0dXJlV2luZG93KGlkOiBEZXBhcnR1cmVXaW5kb3dJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ291dGZpdHRpbmcnKSByZXR1cm47XG4gICAgY29uc3Qgb3B0ID0gREVQQVJUVVJFX09QVElPTlMuZmluZCgoZCkgPT4gZC5pZCA9PT0gaWQpO1xuICAgIGlmICghb3B0KSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5kZXBhcnR1cmVXaW5kb3cgPSBpZDtcbiAgICB0aGlzLnN0YXRlLmRheU9mWWVhciA9IG9wdC5zdGFydERheU9mWWVhcjtcbiAgICB0aGlzLnN0YXRlLmRhdGVMYWJlbCA9IGZvcm1hdERheU9mWWVhcihvcHQuc3RhcnREYXlPZlllYXIpO1xuICAgIHRoaXMuc3RhdGUuc2Vhc29uID0gZ2V0U2Vhc29uQmFuZChvcHQuc3RhcnREYXlPZlllYXIpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBkZXBhcnRUcmFpbCgpOiB2b2lkIHtcbiAgICB0aGlzLnRyaWdnZXJlZE1pbGVzdG9uZXMuY2xlYXIoKTtcbiAgICB0aGlzLmRheUFjY3VtdWxhdG9yID0gMDtcbiAgICB0aGlzLmV2ZW50Q29vbGRvd25EYXlzID0gNTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLnJlcG9ydCA9IG51bGw7XG4gICAgdGhpcy5yZWNvbXB1dGVDYXJnb1RvdGFscygpO1xuICAgIHRoaXMudXBkYXRlV2VhdGhlckZvckRheSgpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NyZWFrJyk7XG4gICAgdGhpcy5wdXNoVG9hc3QoYERlcGFydGVkIEluZGVwZW5kZW5jZSBvbiAke3RoaXMuc3RhdGUuZGF0ZUxhYmVsfS4gQ2xlYXIgdGhlIHBhc3NlcyBiZWZvcmUgT2N0b2JlciFgKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0UXVpY2tKb3VybmV5KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgnb3V0Zml0dGluZycpO1xuICAgIHRoaXMuZGVwYXJ0VHJhaWwoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYWNlKHBhY2U6IFBhY2VNb2RlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBhY2UgPSBwYWNlO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgcGFjZSA9PT0gJ2hhbHQnID8gJ2NhbXAnIDogJ2NsaWNrJyk7XG4gICAgY29uc3QgbXNnID1cbiAgICAgIHBhY2UgPT09ICdzdGVhZHknXG4gICAgICAgID8gJ1BhY2Ugc2V0IHRvIFN0ZWFkeTogYmFsYW5jZWQgbWlsZXMgYW5kIGxvdyB3YWdvbiBzdHJhaW4uJ1xuICAgICAgICA6IHBhY2UgPT09ICdncnVlbGluZydcbiAgICAgICAgICA/ICdQYWNlIHNldCB0byBHcnVlbGluZzogZmFzdGVyIG1pbGVzLCBoaWdoZXIgYXhsZSB3ZWFyICYgZ3JhemluZyBpbXBhY3QuJ1xuICAgICAgICAgIDogJ0NhcmF2YW4gaGFsdGVkIHRvIHJlc3QgYW5kIHJlY292ZXIgaGVhbHRoICYgbW9yYWxlLic7XG4gICAgdGhpcy5wdXNoVG9hc3QobXNnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNldFJhdGlvbnMocmF0aW9uczogUmF0aW9uTW9kZSk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5yYXRpb25zID0gcmF0aW9ucztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0T3ZlcmxheShlbmFibGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5vdmVybGF5RW5hYmxlZCA9IGVuYWJsZWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU92ZXJsYXkoKTogdm9pZCB7XG4gICAgdGhpcy5zZXRPdmVybGF5KCF0aGlzLnN0YXRlLm92ZXJsYXlFbmFibGVkKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVDYXJnb0RyYXdlcigpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmNhcmdvRHJhd2VyT3BlbiA9ICF0aGlzLnN0YXRlLmNhcmdvRHJhd2VyT3BlbjtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgbG9nQ3VycmVudFRlcnJpdG9yeSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHQgPSB0aGlzLnN0YXRlLnRlcnJpdG9yeTtcbiAgICBpZiAodGhpcy5zdGF0ZS5pbXBhY3QubG9nZ2VkVGVycml0b3JpZXMuaW5jbHVkZXModC5pZCkpIHtcbiAgICAgIHRoaXMucHVzaFRvYXN0KGAke3QubmFtZX0gaXMgYWxyZWFkeSByZWNvcmRlZCBpbiB5b3VyIHN1cnZleSBqb3VybmFsLmApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLmltcGFjdC5sb2dnZWRUZXJyaXRvcmllcy5wdXNoKHQuaWQpO1xuICAgIHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgKyA1KTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDEyMDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXBsb21hY3knKTtcbiAgICB0aGlzLnB1c2hUb2FzdChgU3VydmV5IGxvZ2dlZDogJHt0Lm5hbWV9ICgke3RoaXMuc3RhdGUuaW1wYWN0LmxvZ2dlZFRlcnJpdG9yaWVzLmxlbmd0aH0vJHtURVJSSVRPUklFUy5sZW5ndGh9KWApO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgYWN0aW9uU2NhdmVuZ2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFbmNvdW50ZXIpIHJldHVybjtcbiAgICB0aGlzLmFkdmFuY2VEYXlzKDEpO1xuICAgIGNvbnN0IHIgPSB0aGlzLm5leHRSYW5kKCk7XG4gICAgY29uc3QgZmxvdXJGb3VuZCA9IDIwICsgTWF0aC5yb3VuZChyICogMjUpO1xuICAgIGNvbnN0IHdhdGVyRm91bmQgPSB0aGlzLnN0YXRlLnJlZ2lvbi5pZCA9PT0gJ2hpZ2hfcGxhaW5zJyA/IDYgOiAxMjtcbiAgICBjb25zdCBoZXJic0ZvdW5kID0gciA+IDAuNDUgPyAxIDogMDtcblxuICAgIHRoaXMuc3RhdGUuY2FyZ28uZmxvdXIgKz0gZmxvdXJGb3VuZDtcbiAgICB0aGlzLnN0YXRlLmNhcmdvLndhdGVyID0gTWF0aC5taW4oMTQwLCB0aGlzLnN0YXRlLmNhcmdvLndhdGVyICsgd2F0ZXJGb3VuZCk7XG4gICAgdGhpcy5zdGF0ZS5jYXJnby5oZXJicyArPSBoZXJic0ZvdW5kO1xuICAgIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgKyAzKTtcbiAgICB0aGlzLnJlY29tcHV0ZUNhcmdvVG90YWxzKCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2FtcCcpO1xuICAgIHRoaXMucHVzaFRvYXN0KFxuICAgICAgYFNjYXZlbmdlZCArJHtmbG91ckZvdW5kfSBsYiBwcm92aXNpb25zLCArJHt3YXRlckZvdW5kfSBnYWwgd2F0ZXIke2hlcmJzRm91bmQgPyAnLCArMSBoZXJiIGJ1bmRsZScgOiAnJ30gKDEgZGF5KS5gLFxuICAgICk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBhY3Rpb25CcmV3TWVkaWNpbmUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFbmNvdW50ZXIpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5jYXJnby5oZXJicyA8PSAwKSB7XG4gICAgICB0aGlzLnB1c2hUb2FzdCgnTm8gbWVkaWNpbmFsIGhlcmJzIGxlZnQuIFNjYXZlbmdlIG9yIGJhcnRlciBmb3IgdHJhaWwgcGxhbnRzLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLmNhcmdvLmhlcmJzIC09IDE7XG4gICAgdGhpcy5zdGF0ZS5wbGF5ZXIuaGVhbHRoID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnBsYXllci5oZWFsdGggKyAyMik7XG4gICAgdGhpcy5zdGF0ZS5wbGF5ZXIubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnBsYXllci5tb3JhbGUgKyAxMCk7XG4gICAgdGhpcy5yZWNvbXB1dGVDYXJnb1RvdGFscygpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NhbXAnKTtcbiAgICB0aGlzLnB1c2hUb2FzdCgnQnJld2VkIG5hdHVyYWwgdHJhaWwgbWVkaWNpbmU6ICsyMiUgSGVhbHRoLCArMTAlIE1vcmFsZS4nKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGFjdGlvblF1aWNrUmVwYWlyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uID49IDk2ICYmICF0aGlzLnN0YXRlLmZyYWdpbGVQYXRjaCkge1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ1dhZ29uIHdoZWVscyBhbmQgYXhsZXMgYXJlIGFscmVhZHkgaW4gc3R1cmR5IGNvbmRpdGlvbi4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuY2FyZ28uYXhsZXMgPiAwKSB7XG4gICAgICB0aGlzLnN0YXRlLmNhcmdvLmF4bGVzIC09IDE7XG4gICAgICB0aGlzLnN0YXRlLnBsYXllci53YWdvbkNvbmRpdGlvbiA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5wbGF5ZXIud2Fnb25Db25kaXRpb24gKyAzOCk7XG4gICAgICB0aGlzLnN0YXRlLmZyYWdpbGVQYXRjaCA9IGZhbHNlO1xuICAgICAgdGhpcy5hZHZhbmNlRGF5cygxKTtcbiAgICAgIHRoaXMucmVjb21wdXRlQ2FyZ29Ub3RhbHMoKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3JlcGFpcicpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ1Rob3JvdWdoIHJlcGFpciBjb21wbGV0ZTogKzM4JSBXYWdvbiBDb25kaXRpb24gKC0xIFNwYXJlIEF4bGUsIDEgZGF5KS4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5wbGF5ZXIud2Fnb25Db25kaXRpb24gPSBNYXRoLm1pbig4MiwgdGhpcy5zdGF0ZS5wbGF5ZXIud2Fnb25Db25kaXRpb24gKyAxNik7XG4gICAgICB0aGlzLnN0YXRlLmZyYWdpbGVQYXRjaCA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdyZXBhaXInKTtcbiAgICAgIHRoaXMucHVzaFRvYXN0KCdBcHBsaWVkIG1ha2VzaGlmdCB0aW1iZXIgcGF0Y2ggKCsxNiUgV2Fnb24sIGZyYWdpbGUpLicpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGFjdGlvblF1aWNrQmFydGVyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUuY2FyZ28udHJhZGVHb29kcyA8PSAwKSB7XG4gICAgICB0aGlzLnB1c2hUb2FzdCgnTm8gdHJhZGUgZ29vZHMgbGVmdCB0byBiYXJ0ZXIuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuY2FyZ28udHJhZGVHb29kcyAtPSAxO1xuICAgIHRoaXMuc3RhdGUuY2FyZ28uZmxvdXIgKz0gNzU7XG4gICAgdGhpcy5zdGF0ZS5jYXJnby53YXRlciA9IE1hdGgubWluKDE0MCwgdGhpcy5zdGF0ZS5jYXJnby53YXRlciArIDE1KTtcbiAgICB0aGlzLnN0YXRlLmNhcmdvLmhlcmJzICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5pbXBhY3QudHJlYXR5UmVzcGVjdCA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5pbXBhY3QudHJlYXR5UmVzcGVjdCArIDQpO1xuICAgIHRoaXMucmVjb21wdXRlQ2FyZ29Ub3RhbHMoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXBsb21hY3knKTtcbiAgICB0aGlzLnB1c2hUb2FzdCgnQmFydGVyZWQgMSBUcmFkZSBDcmF0ZSBmb3IgKzc1IGxiIGZsb3VyLCArMTUgZ2FsIHdhdGVyICYgKzEgaGVyYiBidW5kbGUuJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBwYXVzZSgpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZXN1bWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgLyoqXG4gICAqIEFkdmFuY2VzIHNpbXVsYXRpb24gZGV0ZXJtaW5pc3RpY2FsbHkgYnkgYGR0U2Vjb25kc2AuXG4gICAqIDEgcmVhbCBzZWNvbmQgXHUyMjQ4IDAuODUgdHJhaWwgZGF5cyBhdCBTdGVhZHkgcGFjZSAoc21vb3RoLCBlbmdhZ2luZyBjYWRlbmNlKS5cbiAgICovXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKFxuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgfHxcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyIHx8XG4gICAgICBkdFNlY29uZHMgPD0gMFxuICAgICkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGNsYW1wZWREdCA9IE1hdGgubWluKGR0U2Vjb25kcywgMC4yNSk7XG4gICAgY29uc3QgZGF5c1BlclNlY29uZCA9IDAuODU7XG4gICAgY29uc3QgZGVsdGFEYXlzID0gY2xhbXBlZER0ICogZGF5c1BlclNlY29uZDtcbiAgICB0aGlzLmRheUFjY3VtdWxhdG9yICs9IGRlbHRhRGF5cztcbiAgICB0aGlzLmNyZWFrQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmNyZWFrQ29vbGRvd24gLSBjbGFtcGVkRHQpO1xuXG4gICAgLy8gQ29tcHV0ZSBjb250aW51b3VzIG1pbGUgcHJvZ3Jlc3Mgd2hpbGUgbW92aW5nXG4gICAgaWYgKHRoaXMuc3RhdGUucGFjZSAhPT0gJ2hhbHQnKSB7XG4gICAgICBjb25zdCB3ZWlnaHRSYXRpbyA9IHRoaXMuc3RhdGUucGF5bG9hZFdlaWdodCAvIE1BWF9XQUdPTl9DQVBBQ0lUWV9MQjtcbiAgICAgIGNvbnN0IHdlaWdodEZhY3RvciA9IDEuMTIgLSB3ZWlnaHRSYXRpbyAqIDAuMjY7IC8vIGxpZ2h0ZXIgd2Fnb25zIG1vdmUgZmFzdGVyXG4gICAgICBjb25zdCBwYWNlTWlsZXNQZXJEYXkgPSB0aGlzLnN0YXRlLnBhY2UgPT09ICdncnVlbGluZycgPyAyMi41IDogMTUuNTtcbiAgICAgIGNvbnN0IHdlYXRoZXJGYWN0b3IgPVxuICAgICAgICB0aGlzLnN0YXRlLndlYXRoZXIgPT09ICdPY3RvYmVyIFNub3cnXG4gICAgICAgICAgPyAwLjU1XG4gICAgICAgICAgOiB0aGlzLnN0YXRlLndlYXRoZXIgPT09ICdTcHJpbmcgUmFpbicgfHwgdGhpcy5zdGF0ZS53ZWF0aGVyID09PSAnRHVzdCBTcXVhbGwnXG4gICAgICAgICAgICA/IDAuODJcbiAgICAgICAgICAgIDogMS4wO1xuICAgICAgY29uc3Qgd2Fnb25GYWN0b3IgPSAwLjY1ICsgKHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uIC8gMTAwKSAqIDAuMzU7XG5cbiAgICAgIGNvbnN0IG1pbGVzRGVsdGEgPSBwYWNlTWlsZXNQZXJEYXkgKiB3ZWlnaHRGYWN0b3IgKiB3ZWF0aGVyRmFjdG9yICogd2Fnb25GYWN0b3IgKiBkZWx0YURheXM7XG4gICAgICB0aGlzLnN0YXRlLnBsYXllci5taWxlcyA9IE1hdGgubWluKFRPVEFMX1RSQUlMX01JTEVTLCB0aGlzLnN0YXRlLnBsYXllci5taWxlcyArIG1pbGVzRGVsdGEpO1xuICAgICAgdGhpcy5zdGF0ZS5wbGF5ZXIuZWxldmF0aW9uID0gZ2V0RWxldmF0aW9uQXRNaWxlKHRoaXMuc3RhdGUucGxheWVyLm1pbGVzKTtcbiAgICAgIHRoaXMuc3RhdGUucmVnaW9uID0gZ2V0UmVnaW9uQXRNaWxlKHRoaXMuc3RhdGUucGxheWVyLm1pbGVzKTtcbiAgICAgIHRoaXMuc3RhdGUudGVycml0b3J5ID0gZ2V0VGVycml0b3J5QXRNaWxlKHRoaXMuc3RhdGUucGxheWVyLm1pbGVzKTtcblxuICAgICAgLy8gVmlzdWFsIHByb3hpbWl0eSBpbmRpY2F0b3JzIGZvciBQaGFzZXIgc2NlbmUgcHJvcHNcbiAgICAgIHRoaXMudXBkYXRlV29ybGRQcm94aW1pdHkoKTtcblxuICAgICAgaWYgKHRoaXMuY3JlYWtDb29sZG93biA8PSAwICYmIHRoaXMubmV4dFJhbmQoKSA8IDAuMDgpIHtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY3JlYWsnKTtcbiAgICAgICAgdGhpcy5jcmVha0Nvb2xkb3duID0gNi41O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFByb2Nlc3MgZnVsbCB0cmFpbCBkYXlzXG4gICAgd2hpbGUgKHRoaXMuZGF5QWNjdW11bGF0b3IgPj0gMS4wKSB7XG4gICAgICB0aGlzLmRheUFjY3VtdWxhdG9yIC09IDEuMDtcbiAgICAgIHRoaXMucHJvY2Vzc1NpbmdsZVRyYWlsRGF5KCk7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUVuY291bnRlcikge1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayBtaWxlc3RvbmVzXG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyKSB7XG4gICAgICB0aGlzLmNoZWNrTWlsZXN0b25lcygpO1xuICAgIH1cblxuICAgIC8vIENoZWNrIHZpY3RvcnlcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLnN0YXRlLnBsYXllci5taWxlcyA+PSBUT1RBTF9UUkFJTF9NSUxFUykge1xuICAgICAgdGhpcy5maW5pc2hFeHBlZGl0aW9uKHRydWUsICdZb3VyIHdhZ29uIHRyYWluIGRlc2NlbmRlZCBpbnRvIHRoZSBsdXNoIE9yZWdvbiBWYWxsZXkhJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IHRoaXMuY29tcHV0ZUxpdmVTY29yZSgpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVdvcmxkUHJveGltaXR5KCk6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLnN0YXRlLnBsYXllci5taWxlcztcbiAgICB0aGlzLnN0YXRlLnJpdmVyQXBwcm9hY2hpbmcgPSBUUkFJTF9NSUxFU1RPTkVTLnNvbWUoXG4gICAgICAobXMpID0+IG1zLnR5cGUgPT09ICdyaXZlcicgJiYgTWF0aC5hYnMobXMubWlsZSAtIG0pIDwgMzUsXG4gICAgKTtcbiAgICB0aGlzLnN0YXRlLnNldHRsZW1lbnROZWFyYnkgPSBUUkFJTF9NSUxFU1RPTkVTLnNvbWUoXG4gICAgICAobXMpID0+IG1zLnR5cGUgPT09ICdkaXBsb21hY3knICYmIE1hdGguYWJzKG1zLm1pbGUgLSBtKSA8IDQyLFxuICAgICk7XG4gICAgdGhpcy5zdGF0ZS5sYW5kbWFya05lYXJieSA9IE1hdGguYWJzKDU4NSAtIG0pIDwgNTUgfHwgTWF0aC5hYnMoMTE0MCAtIG0pIDwgNTA7XG4gICAgdGhpcy5zdGF0ZS5iaXNvbk5lYXJieSA9IHRoaXMuc3RhdGUudGVycml0b3J5LmJpc29uRGVuc2l0eSA+PSAwLjQ1O1xuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlRGF5cyhkYXlzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGRheXM7IGkrKykge1xuICAgICAgdGhpcy5zdGF0ZS5kYXlPZlllYXIgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUuZGF5c0VsYXBzZWQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUuZGF0ZUxhYmVsID0gZm9ybWF0RGF5T2ZZZWFyKHRoaXMuc3RhdGUuZGF5T2ZZZWFyKTtcbiAgICAgIHRoaXMuc3RhdGUuc2Vhc29uID0gZ2V0U2Vhc29uQmFuZCh0aGlzLnN0YXRlLmRheU9mWWVhcik7XG4gICAgfVxuICAgIHRoaXMudXBkYXRlV2VhdGhlckZvckRheSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwcm9jZXNzU2luZ2xlVHJhaWxEYXkoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5kYXlPZlllYXIgKz0gMTtcbiAgICB0aGlzLnN0YXRlLmRheXNFbGFwc2VkICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5kYXRlTGFiZWwgPSBmb3JtYXREYXlPZlllYXIodGhpcy5zdGF0ZS5kYXlPZlllYXIpO1xuICAgIHRoaXMuc3RhdGUuc2Vhc29uID0gZ2V0U2Vhc29uQmFuZCh0aGlzLnN0YXRlLmRheU9mWWVhcik7XG4gICAgdGhpcy51cGRhdGVXZWF0aGVyRm9yRGF5KCk7XG5cbiAgICAvLyBEYWlseSByYXRpb25zIGNvbnN1bXB0aW9uXG4gICAgY29uc3QgZmxvdXJVc2UgPVxuICAgICAgdGhpcy5zdGF0ZS5yYXRpb25zID09PSAnZmlsbGluZycgPyA1LjIgOiB0aGlzLnN0YXRlLnJhdGlvbnMgPT09ICdtZWFnZXInID8gMy40IDogMi4xO1xuICAgIGNvbnN0IHdhdGVyVXNlID1cbiAgICAgICh0aGlzLnN0YXRlLndlYXRoZXIgPT09ICdTdW1tZXIgSGVhdCcgfHwgdGhpcy5zdGF0ZS53ZWF0aGVyID09PSAnRHVzdCBTcXVhbGwnID8gMS41NSA6IDEuMCkgKlxuICAgICAgKHRoaXMuc3RhdGUucGFjZSA9PT0gJ2dydWVsaW5nJyA/IDEuMjUgOiAxLjApO1xuXG4gICAgdGhpcy5zdGF0ZS5jYXJnby5mbG91ciA9IE1hdGgubWF4KDAsICsodGhpcy5zdGF0ZS5jYXJnby5mbG91ciAtIGZsb3VyVXNlKS50b0ZpeGVkKDEpKTtcbiAgICB0aGlzLnN0YXRlLmNhcmdvLndhdGVyID0gTWF0aC5tYXgoMCwgKyh0aGlzLnN0YXRlLmNhcmdvLndhdGVyIC0gd2F0ZXJVc2UpLnRvRml4ZWQoMSkpO1xuICAgIC8vIE5hdHVyYWwgcml2ZXIvcmFpbiB3YXRlciByZWZpbGwgaW4gUHJhaXJpZS9SaXZlciBWYWxsZXlzL09yZWdvblxuICAgIGlmIChcbiAgICAgIHRoaXMuc3RhdGUud2VhdGhlciA9PT0gJ1NwcmluZyBSYWluJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5yZWdpb24uaWQgPT09ICdyaXZlcl92YWxsZXlzJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5yZWdpb24uaWQgPT09ICdvcmVnb25fdmFsbGV5J1xuICAgICkge1xuICAgICAgdGhpcy5zdGF0ZS5jYXJnby53YXRlciA9IE1hdGgubWluKDEyMCwgKyh0aGlzLnN0YXRlLmNhcmdvLndhdGVyICsgMC42NSkudG9GaXhlZCgxKSk7XG4gICAgfVxuICAgIHRoaXMucmVjb21wdXRlQ2FyZ29Ub3RhbHMoKTtcblxuICAgIC8vIEhlYWx0aCwgbW9yYWxlLCB3YWdvbiB3ZWFyXG4gICAgbGV0IGhlYWx0aERlbHRhID0gMDtcbiAgICBsZXQgbW9yYWxlRGVsdGEgPSAwO1xuICAgIGxldCB3YWdvbldlYXIgPSAwO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUucGFjZSA9PT0gJ2hhbHQnKSB7XG4gICAgICBoZWFsdGhEZWx0YSArPSA1LjU7XG4gICAgICBtb3JhbGVEZWx0YSArPSA0LjU7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnBhY2UgPT09ICdncnVlbGluZycpIHtcbiAgICAgIGhlYWx0aERlbHRhIC09IDIuNDtcbiAgICAgIG1vcmFsZURlbHRhIC09IDIuMDtcbiAgICAgIHdhZ29uV2VhciArPSB0aGlzLnN0YXRlLmZyYWdpbGVQYXRjaCA/IDQuMiA6IDIuMztcbiAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgKyAwLjY1KTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnRlcnJpdG9yeS5iaXNvbkRlbnNpdHkgPiAwLjUpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5pbXBhY3QuYmlzb25EaXNydXB0aW9uID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmltcGFjdC5iaXNvbkRpc3J1cHRpb24gKyAwLjc1KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgd2Fnb25XZWFyICs9IHRoaXMuc3RhdGUuZnJhZ2lsZVBhdGNoID8gMi40IDogMS4wNTtcbiAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgKyAwLjI1KTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnRlcnJpdG9yeS5iaXNvbkRlbnNpdHkgPiAwLjYpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5pbXBhY3QuYmlzb25EaXNydXB0aW9uID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmltcGFjdC5iaXNvbkRpc3J1cHRpb24gKyAwLjI1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5yYXRpb25zID09PSAnZmlsbGluZycgJiYgdGhpcy5zdGF0ZS5jYXJnby5mbG91ciA+IDApIHtcbiAgICAgIGhlYWx0aERlbHRhICs9IDEuMDtcbiAgICAgIG1vcmFsZURlbHRhICs9IDAuNjtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUucmF0aW9ucyA9PT0gJ2JhcmUnKSB7XG4gICAgICBoZWFsdGhEZWx0YSAtPSAyLjI7XG4gICAgICBtb3JhbGVEZWx0YSAtPSAyLjA7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnJhdGlvbnMgPT09ICdtZWFnZXInKSB7XG4gICAgICBtb3JhbGVEZWx0YSAtPSAwLjQ7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUuY2FyZ28uZmxvdXIgPD0gMCkge1xuICAgICAgaGVhbHRoRGVsdGEgLT0gNS41O1xuICAgICAgbW9yYWxlRGVsdGEgLT0gNC4wO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5jYXJnby53YXRlciA8PSAwKSB7XG4gICAgICBoZWFsdGhEZWx0YSAtPSA2LjU7XG4gICAgICBtb3JhbGVEZWx0YSAtPSA0LjU7XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLndlYXRoZXIgPT09ICdPY3RvYmVyIFNub3cnKSB7XG4gICAgICBoZWFsdGhEZWx0YSAtPSAzLjI7XG4gICAgICBtb3JhbGVEZWx0YSAtPSAyLjQ7XG4gICAgICB3YWdvbldlYXIgKz0gMS4yO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUucGxheWVyLmhlYWx0aCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKyh0aGlzLnN0YXRlLnBsYXllci5oZWFsdGggKyBoZWFsdGhEZWx0YSkudG9GaXhlZCgxKSkpO1xuICAgIHRoaXMuc3RhdGUucGxheWVyLm1vcmFsZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKyh0aGlzLnN0YXRlLnBsYXllci5tb3JhbGUgKyBtb3JhbGVEZWx0YSkudG9GaXhlZCgxKSkpO1xuICAgIHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5taW4oMTAwLCArKHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uIC0gd2Fnb25XZWFyKS50b0ZpeGVkKDEpKSxcbiAgICApO1xuXG4gICAgLy8gQ2hlY2sgZGVmZWF0IGNvbmRpdGlvbnNcbiAgICBpZiAodGhpcy5zdGF0ZS5wbGF5ZXIuaGVhbHRoIDw9IDApIHtcbiAgICAgIHRoaXMuZmluaXNoRXhwZWRpdGlvbihmYWxzZSwgJ0V4aGF1c3Rpb24gYW5kIGR3aW5kbGluZyBwcm92aXNpb25zIG92ZXJ3aGVsbWVkIHRoZSB3YWdvbiBwYXJ0eS4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uIDw9IDApIHtcbiAgICAgIHRoaXMuZmluaXNoRXhwZWRpdGlvbihmYWxzZSwgJ1RoZSB3YWdvbiBmcmFtZSBjb2xsYXBzZWQgYmV5b25kIHJlcGFpciBvbiB0aGUgb3BlbiB0cmFpbC4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuZGF5T2ZZZWFyID49IEhBUkRfV0lOVEVSX0RBWSAmJiB0aGlzLnN0YXRlLnBsYXllci5taWxlcyA8IDE3NjApIHtcbiAgICAgIHRoaXMuZmluaXNoRXhwZWRpdGlvbihcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdIZWF2eSBPY3RvYmVyIHNub3dzIHNlYWxlZCB0aGUgTW91bnRhaW4gUGFzc2VzIGJlZm9yZSB5b3VyIHdhZ29uIHRyYWluIGNvdWxkIGRlc2NlbmQuJyxcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gRHluYW1pYyByYW5kb20gdHJhaWwgZXZlbnRzIChoYXphcmRzLCBzaG9ydGFnZXMsIHN0b3JtcylcbiAgICB0aGlzLmV2ZW50Q29vbGRvd25EYXlzIC09IDE7XG4gICAgaWYgKHRoaXMuZXZlbnRDb29sZG93bkRheXMgPD0gMCAmJiB0aGlzLnN0YXRlLnBhY2UgIT09ICdoYWx0JyAmJiB0aGlzLnN0YXRlLnBsYXllci5taWxlcyA+IDYwICYmIHRoaXMuc3RhdGUucGxheWVyLm1pbGVzIDwgMTk0MCkge1xuICAgICAgY29uc3Qgcm9sbCA9IHRoaXMubmV4dFJhbmQoKTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmNhcmdvLmZsb3VyIDwgODUgJiYgcm9sbCA8IDAuNCkge1xuICAgICAgICB0aGlzLnRyaWdnZXJMb3dTdXBwbHlFbmNvdW50ZXIoKTtcbiAgICAgICAgdGhpcy5ldmVudENvb2xkb3duRGF5cyA9IDE0O1xuICAgICAgfSBlbHNlIGlmIChyb2xsIDwgMC4xNikge1xuICAgICAgICB0aGlzLnRyaWdnZXJHZWFySGF6YXJkRW5jb3VudGVyKCk7XG4gICAgICAgIHRoaXMuZXZlbnRDb29sZG93bkRheXMgPSAxNjtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5wbGF5ZXIuaGVhbHRoIDwgNjggJiYgcm9sbCA8IDAuMzQpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VySWxsbmVzc0VuY291bnRlcigpO1xuICAgICAgICB0aGlzLmV2ZW50Q29vbGRvd25EYXlzID0gMTU7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXZWF0aGVyRm9yRGF5KCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlLnNlYXNvbjtcbiAgICBjb25zdCByID0gdGhpcy5uZXh0UmFuZCgpO1xuICAgIGlmIChzID09PSAnb2N0b2Jlcl9zbm93Jykge1xuICAgICAgdGhpcy5zdGF0ZS53ZWF0aGVyID1cbiAgICAgICAgdGhpcy5zdGF0ZS5wbGF5ZXIuZWxldmF0aW9uID4gNDAwMCB8fCB0aGlzLnN0YXRlLmRheU9mWWVhciA+IE9DVE9CRVJfU05PV19EQVkgKyA2XG4gICAgICAgICAgPyAnT2N0b2JlciBTbm93J1xuICAgICAgICAgIDogJ0F1dHVtbiBDaGlsbCc7XG4gICAgfSBlbHNlIGlmIChzID09PSAnYXV0dW1uJykge1xuICAgICAgdGhpcy5zdGF0ZS53ZWF0aGVyID0gciA8IDAuNiA/ICdBdXR1bW4gQ2hpbGwnIDogJ0NsZWFyIFByYWlyaWUnO1xuICAgIH0gZWxzZSBpZiAocyA9PT0gJ3N1bW1lcicpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnJlZ2lvbi5pZCA9PT0gJ2hpZ2hfcGxhaW5zJyAmJiByIDwgMC4zOCkge1xuICAgICAgICB0aGlzLnN0YXRlLndlYXRoZXIgPSAnRHVzdCBTcXVhbGwnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zdGF0ZS53ZWF0aGVyID0gciA8IDAuNjUgPyAnU3VtbWVyIEhlYXQnIDogJ0NsZWFyIFByYWlyaWUnO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLndlYXRoZXIgPSByIDwgMC40NSA/ICdTcHJpbmcgUmFpbicgOiAnQ2xlYXIgUHJhaXJpZSc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja01pbGVzdG9uZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBtcyBvZiBUUkFJTF9NSUxFU1RPTkVTKSB7XG4gICAgICBpZiAoIXRoaXMudHJpZ2dlcmVkTWlsZXN0b25lcy5oYXMobXMuaWQpICYmIHRoaXMuc3RhdGUucGxheWVyLm1pbGVzID49IG1zLm1pbGUpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyZWRNaWxlc3RvbmVzLmFkZChtcy5pZCk7XG4gICAgICAgIHRoaXMub3Blbk1pbGVzdG9uZUVuY291bnRlcihtcyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5NaWxlc3RvbmVFbmNvdW50ZXIobXM6IE1pbGVzdG9uZVRyaWdnZXIpOiB2b2lkIHtcbiAgICBpZiAobXMudHlwZSA9PT0gJ3JpdmVyJykge1xuICAgICAgY29uc3QgZGVwID0gREVQQVJUVVJFX09QVElPTlMuZmluZCgoZCkgPT4gZC5pZCA9PT0gdGhpcy5zdGF0ZS5kZXBhcnR1cmVXaW5kb3cpITtcbiAgICAgIGNvbnN0IGRlcHRoID0gKyhcbiAgICAgICAgKG1zLnJpdmVyRGVwdGggPz8gNC4yKSArXG4gICAgICAgICh0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ3NwcmluZycgPyAwLjYgOiAwKSArXG4gICAgICAgIGRlcC5yaXZlclJpc2tCb251cyAqIDJcbiAgICAgICkudG9GaXhlZCgxKTtcbiAgICAgIGNvbnN0IHdlaWdodFBjdCA9IE1hdGgucm91bmQoKHRoaXMuc3RhdGUucGF5bG9hZFdlaWdodCAvIE1BWF9XQUdPTl9DQVBBQ0lUWV9MQikgKiAxMDApO1xuICAgICAgY29uc3QgZm9yZFJpc2sgPSBNYXRoLm1pbig4MiwgTWF0aC5tYXgoMTIsIE1hdGgucm91bmQoZGVwdGggKiA5ICsgd2VpZ2h0UGN0ICogMC4zNSAtIDIyKSkpO1xuXG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzcGxhc2gnKTtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyID0ge1xuICAgICAgICBpZDogbXMuaWQsXG4gICAgICAgIGNhdGVnb3J5OiAncml2ZXInLFxuICAgICAgICB0aXRsZTogbXMubmFtZSxcbiAgICAgICAgYm9keTogYCR7bXMuZGVzY3JpcHRpb259IEN1cnJlbnQgZGVwdGg6ICR7ZGVwdGh9IGZ0LiBZb3VyIHBheWxvYWQgaXMgJHt0aGlzLnN0YXRlLnBheWxvYWRXZWlnaHR9IGxiICgke3dlaWdodFBjdH0lIGNhcGFjaXR5KS5gLFxuICAgICAgICByaXZlcldhdGVyRGVwdGg6IGRlcHRoLFxuICAgICAgICBjaG9pY2VzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdyaXZlcl9mb3JkJyxcbiAgICAgICAgICAgIGxhYmVsOiAnRm9yZCB0aGUgUml2ZXInLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246IGBEcml2ZSBveGVuIHN0cmFpZ2h0IGFjcm9zcyB0aGUgc2hvYWwuIEVzdC4gc3dhbXBpbmcgcmlzazogJHtmb3JkUmlza30lLmAsXG4gICAgICAgICAgICBjb3N0QmFkZ2U6ICdGYXN0IFx1MjAyMiBSaXNreScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JpdmVyX2NhdWxrJyxcbiAgICAgICAgICAgIGxhYmVsOiAnQ2F1bGsgV2Fnb24gJiBGbG9hdCcsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1BpdGNoLXNlYWwgdGhlIHdhZ29uIGJlZCBhbmQgZmxvYXQgYWNyb3NzIHNhZmVseSB1c2luZyB0aW1iZXIgJiB0aW1lLicsXG4gICAgICAgICAgICBjb3N0QmFkZ2U6ICcyIERheXMgXHUyMDIyIC0yMCBsYiBGbG91cicsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ3JpdmVyX2ZlcnJ5JyxcbiAgICAgICAgICAgIGxhYmVsOiAnSGlyZSBMb2NhbCBGZXJyeSAvIFdhaXQgZm9yIExvdyBXYXRlcicsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby50cmFkZUdvb2RzID4gMFxuICAgICAgICAgICAgICAgID8gJ1RyYWRlIDEgY3JhdGUgd2l0aCByaXZlciBmZXJyeW1lbiBmb3IgYSBkcnksIHNhZmUgY3Jvc3NpbmcuJ1xuICAgICAgICAgICAgICAgIDogJ1dhaXQgMyBkYXlzIGZvciBydW5vZmYgdG8gc3Vic2lkZSBiZWZvcmUgY3Jvc3NpbmcuJyxcbiAgICAgICAgICAgIGNvc3RCYWRnZTogdGhpcy5zdGF0ZS5jYXJnby50cmFkZUdvb2RzID4gMCA/ICctMSBUcmFkZSBDcmF0ZSBcdTIwMjIgU2FmZScgOiAnMyBEYXlzIFx1MjAyMiBTYWZlJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcbiAgICB9IGVsc2UgaWYgKG1zLnR5cGUgPT09ICdkaXBsb21hY3knKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXBsb21hY3knKTtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyID0ge1xuICAgICAgICBpZDogbXMuaWQsXG4gICAgICAgIGNhdGVnb3J5OiAnZGlwbG9tYWN5JyxcbiAgICAgICAgdGl0bGU6IG1zLm5hbWUsXG4gICAgICAgIGJvZHk6IG1zLmRlc2NyaXB0aW9uLFxuICAgICAgICB0ZXJyaXRvcnlJZDogbXMudGVycml0b3J5SWQsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2RpcF90cmFkZScsXG4gICAgICAgICAgICBsYWJlbDogJ05lZ290aWF0ZSAmIFRyYWRlIEdvb2RzJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnSG9ub3IgdHJlYXR5IGJvdW5kYXJpZXMsIG9mZmVyIHRyYWRlIGNyYXRlcywgYW5kIHJlY2VpdmUgZ3JhemluZyBldGlxdWV0dGUgZ3VpZGFuY2UuJyxcbiAgICAgICAgICAgIGNvc3RCYWRnZTogJy0xIFRyYWRlIENyYXRlIFx1MjAyMiArVHJlYXR5JyxcbiAgICAgICAgICAgIGRpc2FibGVkOiB0aGlzLnN0YXRlLmNhcmdvLnRyYWRlR29vZHMgPCAxLFxuICAgICAgICAgICAgZGlzYWJsZWRSZWFzb246ICdOZWVkcyAxIFRyYWRlIENyYXRlJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZGlwX3NoYXJlJyxcbiAgICAgICAgICAgIGxhYmVsOiAnU2hhcmUgU3VycGx1cyBQcm92aXNpb25zIGZvciBHdWlkYW5jZScsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1NoYXJlIGZsb3VyIHRvIGJ1aWxkIGdvb2R3aWxsOyBsb2NhbCBndWlkZXMgbWFyayBzYWZlciByaXZlciBiZW5kcyBhbmQgZm9yYWdlLicsXG4gICAgICAgICAgICBjb3N0QmFkZ2U6ICctNDUgbGIgRmxvdXIgXHUyMDIyICtBbGxpZXMnLFxuICAgICAgICAgICAgZGlzYWJsZWQ6IHRoaXMuc3RhdGUuY2FyZ28uZmxvdXIgPCA0NSxcbiAgICAgICAgICAgIGRpc2FibGVkUmVhc29uOiAnTmVlZHMgNDUgbGIgRmxvdXInLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdkaXBfaW5kZXBlbmRlbnQnLFxuICAgICAgICAgICAgbGFiZWw6ICdGb3JnZSBhbiBJbmRlcGVuZGVudCBQYXRoJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnU2tpcnQgYXJvdW5kIHNldHRsZW1lbnRzIG92ZXIgcm91Z2hlciB0ZXJyYWluIHRvIGF2b2lkIGRpc3R1cmJhbmNlLCBjb3N0aW5nIHRpbWUgJiBheGxlIHdlYXIuJyxcbiAgICAgICAgICAgIGNvc3RCYWRnZTogJzIgRGF5cyBcdTIwMjIgLTEwJSBXYWdvbicsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIExhbmRtYXJrICYgQmlzb24gY29ycmlkb3JcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RpcGxvbWFjeScpO1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVFbmNvdW50ZXIgPSB7XG4gICAgICAgIGlkOiBtcy5pZCxcbiAgICAgICAgY2F0ZWdvcnk6ICdlY29sb2d5JyxcbiAgICAgICAgdGl0bGU6IG1zLm5hbWUsXG4gICAgICAgIGJvZHk6IG1zLmRlc2NyaXB0aW9uLFxuICAgICAgICB0ZXJyaXRvcnlJZDogbXMudGVycml0b3J5SWQsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2Vjb193YWl0X2Jpc29uJyxcbiAgICAgICAgICAgIGxhYmVsOiAnSGFsdCAmIExldCBCaXNvbiBIZXJkIENyb3NzJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnV2FpdCAxIGRheSB3aGlsZSBsb2dnaW5nIG1pZ3JhdGlvbiBwYXR0ZXJucyBpbiB5b3VyIFN0ZXdhcmQgam91cm5hbC4nLFxuICAgICAgICAgICAgY29zdEJhZGdlOiAnMSBEYXkgXHUyMDIyIC1CaXNvbiBJbXBhY3QnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdlY29fd2lkZV9iZXJ0aCcsXG4gICAgICAgICAgICBsYWJlbDogJ1Rha2UgV2lkZSBOb3J0aGVybiBEZXRvdXInLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdLZWVwIGRpc3RhbmNlIGZyb20gdGhlIGhlcmQgYWxvbmcgZ3JhdmVsbHkgcmlkZ2VzLicsXG4gICAgICAgICAgICBjb3N0QmFkZ2U6ICcxIERheSBcdTIwMjIgLTglIFdhZ29uJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZWNvX3B1c2hfdGhyb3VnaCcsXG4gICAgICAgICAgICBsYWJlbDogJ1B1c2ggU3RyYWlnaHQgVGhyb3VnaCBDb3JyaWRvcicsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1NhdmUgdGltZSBvbiB0aGUgdHJhaWwsIGJ1dCBzY2F0dGVyIHRoZSBoZXJkIGFuZCBkYW1hZ2UgcHJhaXJpZSBmb3JhZ2UuJyxcbiAgICAgICAgICAgIGNvc3RCYWRnZTogJ0Zhc3QgXHUyMDIyIEhpZ2ggRWNvIEltcGFjdCcsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJHZWFySGF6YXJkRW5jb3VudGVyKCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2hhemFyZCcpO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyID0ge1xuICAgICAgaWQ6IGBoYXphcmRfJHt0aGlzLnN0YXRlLmRheXNFbGFwc2VkfWAsXG4gICAgICBjYXRlZ29yeTogJ2hhemFyZCcsXG4gICAgICB0aXRsZTogJ0NyYWNrZWQgV2Fnb24gQXhsZSAmIExvb3NlIFRpcmUnLFxuICAgICAgYm9keTogJ0RlZXAgcnV0dGVkIHdhc2hlcyBhbmQgYm91bGRlciBsZWRnZXMgaGF2ZSBzcGxpdCBhIHJlYXIgYXhsZSBiZWFtLiBIb3cgd2lsbCB5b3VyIHBhcnR5IGhhbmRsZSB0aGUgYnJlYWtkb3duPycsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2hhel90aG9yb3VnaCcsXG4gICAgICAgICAgbGFiZWw6ICdUaG9yb3VnaCBSZXBhaXInLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnU3BlbmQgZXh0cmEgdGltZSBmaXR0aW5nIGEgZnJlc2ggc3BhcmUgYXhsZSBmb3IgZnVsbCBzdHJlbmd0aC4nLFxuICAgICAgICAgIGNvc3RCYWRnZTogJzIgRGF5cyBcdTIwMjIgLTEgU3BhcmUgQXhsZScsXG4gICAgICAgICAgZGlzYWJsZWQ6IHRoaXMuc3RhdGUuY2FyZ28uYXhsZXMgPCAxLFxuICAgICAgICAgIGRpc2FibGVkUmVhc29uOiAnTm8gU3BhcmUgQXhsZXMnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdoYXpfbWFrZXNoaWZ0JyxcbiAgICAgICAgICBsYWJlbDogJ01ha2VzaGlmdCBQYXRjaCcsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdMYXNoIGdyZWVuIHRpbWJlciBzcGxpbnRzIHdpdGggcmF3aGlkZVx1MjAxNGZhc3QsIGJ1dCBmcmFnaWxlIG9uIHN0ZWVwIHRlcnJhaW4uJyxcbiAgICAgICAgICBjb3N0QmFkZ2U6ICdGYXN0IFx1MjAyMiBGcmFnaWxlJyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckxvd1N1cHBseUVuY291bnRlcigpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdoYXphcmQnKTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUVuY291bnRlciA9IHtcbiAgICAgIGlkOiBgc3VwcGx5XyR7dGhpcy5zdGF0ZS5kYXlzRWxhcHNlZH1gLFxuICAgICAgY2F0ZWdvcnk6ICdzdXJ2aXZhbCcsXG4gICAgICB0aXRsZTogJ0xvdyBUcmFpbCBQcm92aXNpb25zJyxcbiAgICAgIGJvZHk6ICdGbG91ciBzYWNrcyBhcmUgcnVubmluZyBkYW5nZXJvdXNseSB0aGluIGFoZWFkIG9mIHRoZSBuZXh0IHZhbGxleSBzdHJldGNoLiBDaG9vc2UgaG93IHRvIHN1c3RhaW4gdGhlIHRyYWluLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3N1cF9zY2F2ZW5nZScsXG4gICAgICAgICAgbGFiZWw6ICdTY2F2ZW5nZSBBbG9uZyB0aGUgVHJhaWwnLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnU3BlbmQgYSBkYXkgZ2F0aGVyaW5nIGVkaWJsZSByb290cywgYmVycmllcywgYW5kIHN0cmVhbSB3YXRlci4nLFxuICAgICAgICAgIGNvc3RCYWRnZTogJzEgRGF5IFx1MjAyMiArNTUgbGIgRmxvdXInLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdzdXBfYmFydGVyJyxcbiAgICAgICAgICBsYWJlbDogJ0JhcnRlciB3aXRoIExvY2FsIFRyYWRlcnMnLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnRXhjaGFuZ2UgYSBjcmF0ZSBvZiB0cmFkZSBnb29kcyBmb3IgaGVhcnR5IGRyaWVkIHByb3Zpc2lvbnMgYW5kIGhlcmJzLicsXG4gICAgICAgICAgY29zdEJhZGdlOiAnLTEgVHJhZGUgQ3JhdGUgXHUyMDIyICsxMTAgbGInLFxuICAgICAgICAgIGRpc2FibGVkOiB0aGlzLnN0YXRlLmNhcmdvLnRyYWRlR29vZHMgPCAxLFxuICAgICAgICAgIGRpc2FibGVkUmVhc29uOiAnTm8gVHJhZGUgR29vZHMnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdzdXBfcmF0aW9uJyxcbiAgICAgICAgICBsYWJlbDogJ1RpZ2h0ZW4gdG8gQmFyZSBSYXRpb25zJyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ0NvbnNlcnZlIHJlbWFpbmluZyBzdG9yZXMgd2l0aG91dCBsb3NpbmcgdHJhdmVsIGRheXMsIHRob3VnaCBtb3JhbGUgd2lsbCBkaXAuJyxcbiAgICAgICAgICBjb3N0QmFkZ2U6ICdGYXN0IFx1MjAyMiAtTW9yYWxlJyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlcklsbG5lc3NFbmNvdW50ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnaGF6YXJkJyk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVFbmNvdW50ZXIgPSB7XG4gICAgICBpZDogYGhlYWx0aF8ke3RoaXMuc3RhdGUuZGF5c0VsYXBzZWR9YCxcbiAgICAgIGNhdGVnb3J5OiAnc3Vydml2YWwnLFxuICAgICAgdGl0bGU6ICdUcmFpbCBGZXZlciAmIEV4aGF1c3Rpb24nLFxuICAgICAgYm9keTogJ0xvbmcgZHVzdC1maWxsZWQgc3RyZXRjaGVzIGFuZCBjaGlsbCBuaWdodHMgaGF2ZSB3b3JuIGRvd24gdGhlIHdhZ29uIHBhcnR5LicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2hsdGhfYnJldycsXG4gICAgICAgICAgbGFiZWw6ICdCcmV3IE5hdHVyYWwgVHJhaWwgTWVkaWNpbmUnLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnUHJlcGFyZSB3aWxsb3ctYmFyayBhbmQgc2FnZSBpbmZ1c2lvbnMgZnJvbSBnYXRoZXJlZCBoZXJicy4nLFxuICAgICAgICAgIGNvc3RCYWRnZTogJy0xIEhlcmIgQnVuZGxlIFx1MjAyMiArMjUlIEhlYWx0aCcsXG4gICAgICAgICAgZGlzYWJsZWQ6IHRoaXMuc3RhdGUuY2FyZ28uaGVyYnMgPCAxLFxuICAgICAgICAgIGRpc2FibGVkUmVhc29uOiAnTm8gSGVyYnMnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdobHRoX3Jlc3QnLFxuICAgICAgICAgIGxhYmVsOiAnSGFsdCAmIFJlc3QgZm9yIDIgRGF5cycsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdNYWtlIGNhbXAgbmVhciBmcmVzaCB3YXRlciB0byByZXN0b3JlIGhlYWx0aCBhbmQgbGlmdCBzcGlyaXRzLicsXG4gICAgICAgICAgY29zdEJhZGdlOiAnMiBEYXlzIFx1MjAyMiArMjAlIEhlYWx0aC9Nb3JhbGUnLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHJlc29sdmVFbmNvdW50ZXIoY2hvaWNlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGVuYyA9IHRoaXMuc3RhdGUuYWN0aXZlRW5jb3VudGVyO1xuICAgIGlmICghZW5jKSByZXR1cm47XG5cbiAgICBsZXQgbXNnID0gJyc7XG5cbiAgICBzd2l0Y2ggKGNob2ljZUlkKSB7XG4gICAgICBjYXNlICdyaXZlcl9mb3JkJzoge1xuICAgICAgICBjb25zdCB3ZWlnaHRSYXRpbyA9IHRoaXMuc3RhdGUucGF5bG9hZFdlaWdodCAvIE1BWF9XQUdPTl9DQVBBQ0lUWV9MQjtcbiAgICAgICAgY29uc3QgcmlzayA9IE1hdGgubWluKDAuOCwgKChlbmMucml2ZXJXYXRlckRlcHRoID8/IDQpICogMC4wOCArIHdlaWdodFJhdGlvICogMC4zNSkgLSAwLjE4KTtcbiAgICAgICAgaWYgKHRoaXMubmV4dFJhbmQoKSA8IHJpc2spIHtcbiAgICAgICAgICBjb25zdCBsb3N0RmxvdXIgPSBNYXRoLm1pbih0aGlzLnN0YXRlLmNhcmdvLmZsb3VyLCA2NSk7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby5mbG91ciA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuY2FyZ28uZmxvdXIgLSBsb3N0RmxvdXIpO1xuICAgICAgICAgIHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uID0gTWF0aC5tYXgoMTUsIHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uIC0gMTYpO1xuICAgICAgICAgIHRoaXMuc3RhdGUucGxheWVyLm1vcmFsZSA9IE1hdGgubWF4KDEwLCB0aGlzLnN0YXRlLnBsYXllci5tb3JhbGUgLSAxMCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnaGF6YXJkJyk7XG4gICAgICAgICAgbXNnID0gYFN0cm9uZyBjdXJyZW50cyBzd2FtcGVkIHRoZSByZWFyIHdoZWVscyEgTG9zdCAke2xvc3RGbG91cn0gbGIgZmxvdXIgJiAtMTYlIFdhZ29uLmA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3BsYXNoJyk7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSA3NTtcbiAgICAgICAgICBtc2cgPSAnU2tpbGxlZCBkcml2aW5nISBZb3VyIG94ZW4gZm9yZGVkIHRoZSByaXZlciBjbGVhbmx5IHdpdGhvdXQgbG9zaW5nIGNhcmdvLic7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdyaXZlcl9jYXVsayc6IHtcbiAgICAgICAgdGhpcy5hZHZhbmNlRGF5cygyKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby5mbG91ciA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuY2FyZ28uZmxvdXIgLSAyMCk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NwbGFzaCcpO1xuICAgICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDYwO1xuICAgICAgICBtc2cgPSAnQ2F1bGtlZCB3YWdvbiBmbG9hdGVkIHNhZmVseSBhY3Jvc3MgdGhlIGNoYW5uZWwgKDIgZGF5cykuJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdyaXZlcl9mZXJyeSc6IHtcbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuY2FyZ28udHJhZGVHb29kcyA+IDApIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLmNhcmdvLnRyYWRlR29vZHMgLT0gMTtcbiAgICAgICAgICB0aGlzLnN0YXRlLmltcGFjdC50cmVhdHlSZXNwZWN0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmltcGFjdC50cmVhdHlSZXNwZWN0ICsgNCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlwbG9tYWN5Jyk7XG4gICAgICAgICAgbXNnID0gJ0hpcmVkIGxvY2FsIGZlcnJ5bWVuIGZvciBhIGRyeSBjcm9zc2luZyAoLTEgVHJhZGUgQ3JhdGUpLic7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5hZHZhbmNlRGF5cygzKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzcGxhc2gnKTtcbiAgICAgICAgICBtc2cgPSAnV2FpdGVkIDMgZGF5cyBmb3IgcnVub2ZmIHRvIGRyb3AgYW5kIGNyb3NzZWQgc2FmZWx5Lic7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSA2MDtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdkaXBfdHJhZGUnOiB7XG4gICAgICAgIHRoaXMuc3RhdGUuY2FyZ28udHJhZGVHb29kcyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuY2FyZ28udHJhZGVHb29kcyAtIDEpO1xuICAgICAgICB0aGlzLnN0YXRlLmltcGFjdC50cmVhdHlSZXNwZWN0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmltcGFjdC50cmVhdHlSZXNwZWN0ICsgMTIpO1xuICAgICAgICB0aGlzLnN0YXRlLmltcGFjdC5ncmF6aW5nRm9vdHByaW50ID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5pbXBhY3QuZ3JhemluZ0Zvb3RwcmludCAtIDYpO1xuICAgICAgICB0aGlzLnN0YXRlLmltcGFjdC5kaXBsb21hdGljQWxsaWFuY2VzICs9IDE7XG4gICAgICAgIHRoaXMuc3RhdGUucGxheWVyLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5wbGF5ZXIubW9yYWxlICsgMTApO1xuICAgICAgICB0aGlzLnN0YXRlLmNhcmdvLmhlcmJzICs9IDE7XG4gICAgICAgIGlmIChlbmMudGVycml0b3J5SWQgJiYgIXRoaXMuc3RhdGUuaW1wYWN0LmxvZ2dlZFRlcnJpdG9yaWVzLmluY2x1ZGVzKGVuYy50ZXJyaXRvcnlJZCkpIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLmltcGFjdC5sb2dnZWRUZXJyaXRvcmllcy5wdXNoKGVuYy50ZXJyaXRvcnlJZCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlwbG9tYWN5Jyk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTUwO1xuICAgICAgICBtc2cgPSAnUmVzcGVjdGZ1bCB0cmFkZSBob25vcmVkIHRyZWF0eSBib3VuZGFyaWVzICgrVHJlYXR5IFJlc3BlY3QsICsxIEhlcmJzLCArTW9yYWxlKS4nO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2RpcF9zaGFyZSc6IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby5mbG91ciA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuY2FyZ28uZmxvdXIgLSA0NSk7XG4gICAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgKyAxMCk7XG4gICAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LmJpc29uRGlzcnVwdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuaW1wYWN0LmJpc29uRGlzcnVwdGlvbiAtIDYpO1xuICAgICAgICB0aGlzLnN0YXRlLmltcGFjdC5kaXBsb21hdGljQWxsaWFuY2VzICs9IDE7XG4gICAgICAgIHRoaXMuc3RhdGUucGxheWVyLm1pbGVzID0gTWF0aC5taW4oVE9UQUxfVFJBSUxfTUlMRVMgLSA1LCB0aGlzLnN0YXRlLnBsYXllci5taWxlcyArIDM1KTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGlwbG9tYWN5Jyk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTQwO1xuICAgICAgICBtc2cgPSAnTG9jYWwgZ3VpZGVzIHNoYXJlZCBhIHNhZmVyIGxvdy1ncmFkZSBjdXRvZmYgKCszNSBtaSwgK1RyZWF0eSBSZXNwZWN0KSEnO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2RpcF9pbmRlcGVuZGVudCc6IHtcbiAgICAgICAgdGhpcy5hZHZhbmNlRGF5cygyKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5wbGF5ZXIud2Fnb25Db25kaXRpb24gPSBNYXRoLm1heCgxMCwgdGhpcy5zdGF0ZS5wbGF5ZXIud2Fnb25Db25kaXRpb24gLSAxMCk7XG4gICAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgKyAzKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY3JlYWsnKTtcbiAgICAgICAgbXNnID0gJ1NraXJ0ZWQgc2V0dGxlbWVudHMgb3ZlciByb2NreSByaWRnZXMgKDIgZGF5cywgLTEwJSBXYWdvbiwgc2V0dGxlbWVudHMgdW5kaXN0dXJiZWQpLic7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnZWNvX3dhaXRfYmlzb24nOiB7XG4gICAgICAgIHRoaXMuYWR2YW5jZURheXMoMSk7XG4gICAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LmJpc29uRGlzcnVwdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuaW1wYWN0LmJpc29uRGlzcnVwdGlvbiAtIDEwKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5pbXBhY3QudHJlYXR5UmVzcGVjdCA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5pbXBhY3QudHJlYXR5UmVzcGVjdCArIDgpO1xuICAgICAgICB0aGlzLnN0YXRlLnBsYXllci5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUucGxheWVyLm1vcmFsZSArIDgpO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXBsb21hY3knKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxNDA7XG4gICAgICAgIG1zZyA9ICdIYWx0ZWQgcGVhY2VmdWxseSBhcyB0aGUgYmlzb24gaGVyZCBwYXNzZWQgKC1CaXNvbiBEaXNydXB0aW9uLCArTW9yYWxlKS4nO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2Vjb193aWRlX2JlcnRoJzoge1xuICAgICAgICB0aGlzLmFkdmFuY2VEYXlzKDEpO1xuICAgICAgICB0aGlzLnN0YXRlLnBsYXllci53YWdvbkNvbmRpdGlvbiA9IE1hdGgubWF4KDEwLCB0aGlzLnN0YXRlLnBsYXllci53YWdvbkNvbmRpdGlvbiAtIDgpO1xuICAgICAgICB0aGlzLnN0YXRlLmltcGFjdC5iaXNvbkRpc3J1cHRpb24gPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmltcGFjdC5iaXNvbkRpc3J1cHRpb24gLSA0KTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY3JlYWsnKTtcbiAgICAgICAgbXNnID0gJ1Rvb2sgdGhlIG5vcnRoZXJuIHJpZGdlIGRldG91ciBhcm91bmQgdGhlIGhlcmQgKDEgZGF5LCAtOCUgV2Fnb24pLic7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnZWNvX3B1c2hfdGhyb3VnaCc6IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5pbXBhY3QuYmlzb25EaXNydXB0aW9uID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmltcGFjdC5iaXNvbkRpc3J1cHRpb24gKyAxOCk7XG4gICAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQgKyAxMik7XG4gICAgICAgIHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmltcGFjdC50cmVhdHlSZXNwZWN0IC0gMTApO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdoYXphcmQnKTtcbiAgICAgICAgbXNnID0gJ1B1c2hlZCB0aHJvdWdoIHRoZSBjb3JyaWRvcjsgdGhlIGhlcmQgc2NhdHRlcmVkIGFjcm9zcyB0aGUgdmFsbGV5ICgrQmlzb24gSW1wYWN0KS4nO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2hhel90aG9yb3VnaCc6IHtcbiAgICAgICAgdGhpcy5hZHZhbmNlRGF5cygyKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby5heGxlcyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuY2FyZ28uYXhsZXMgLSAxKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5wbGF5ZXIud2Fnb25Db25kaXRpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uICsgMjgpO1xuICAgICAgICB0aGlzLnN0YXRlLmZyYWdpbGVQYXRjaCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdyZXBhaXInKTtcbiAgICAgICAgbXNnID0gJ0ZpdHRlZCBhIHN0dXJkeSBzcGFyZSBheGxlICgyIGRheXMsIFdhZ29uIHJlc3RvcmVkKS4nO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2hhel9tYWtlc2hpZnQnOiB7XG4gICAgICAgIHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uID0gTWF0aC5tYXgoMjAsIHRoaXMuc3RhdGUucGxheWVyLndhZ29uQ29uZGl0aW9uIC0gMTIpO1xuICAgICAgICB0aGlzLnN0YXRlLmZyYWdpbGVQYXRjaCA9IHRydWU7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3JlcGFpcicpO1xuICAgICAgICBtc2cgPSAnTGFzaGVkIGEgcXVpY2sgbWFrZXNoaWZ0IHNwbGludFx1MjAxNHdhdGNoIGZvciBmYXN0ZXIgd2Fnb24gd2VhciEnO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3N1cF9zY2F2ZW5nZSc6IHtcbiAgICAgICAgdGhpcy5hZHZhbmNlRGF5cygxKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby5mbG91ciArPSA1NTtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby53YXRlciA9IE1hdGgubWluKDEzMCwgdGhpcy5zdGF0ZS5jYXJnby53YXRlciArIDEyKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2FtcCcpO1xuICAgICAgICBtc2cgPSAnRm9yYWdlZCArNTUgbGIgdHJhaWwgcHJvdmlzaW9ucyAmICsxMiBnYWwgd2F0ZXIgKDEgZGF5KS4nO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3N1cF9iYXJ0ZXInOiB7XG4gICAgICAgIHRoaXMuc3RhdGUuY2FyZ28udHJhZGVHb29kcyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuY2FyZ28udHJhZGVHb29kcyAtIDEpO1xuICAgICAgICB0aGlzLnN0YXRlLmNhcmdvLmZsb3VyICs9IDExMDtcbiAgICAgICAgdGhpcy5zdGF0ZS5jYXJnby5oZXJicyArPSAxO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXBsb21hY3knKTtcbiAgICAgICAgbXNnID0gJ0JhcnRlcmVkIDEgY3JhdGUgZm9yICsxMTAgbGIgcHJvdmlzaW9ucyAmICsxIGhlcmIgYnVuZGxlLic7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnc3VwX3JhdGlvbic6IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5yYXRpb25zID0gJ2JhcmUnO1xuICAgICAgICB0aGlzLnN0YXRlLnBsYXllci5tb3JhbGUgPSBNYXRoLm1heCgxMCwgdGhpcy5zdGF0ZS5wbGF5ZXIubW9yYWxlIC0gOCk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgICAgIG1zZyA9ICdTd2l0Y2hlZCB0byBCYXJlIHJhdGlvbnMgdG8gc3RyZXRjaCByZW1haW5pbmcgZmxvdXIuJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdobHRoX2JyZXcnOiB7XG4gICAgICAgIHRoaXMuc3RhdGUuY2FyZ28uaGVyYnMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmNhcmdvLmhlcmJzIC0gMSk7XG4gICAgICAgIHRoaXMuc3RhdGUucGxheWVyLmhlYWx0aCA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5wbGF5ZXIuaGVhbHRoICsgMjUpO1xuICAgICAgICB0aGlzLnN0YXRlLnBsYXllci5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUucGxheWVyLm1vcmFsZSArIDEwKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2FtcCcpO1xuICAgICAgICBtc2cgPSAnSGVyYmFsIHJlbWVkeSBlYXNlZCB0aGUgZmV2ZXIgKCsyNSUgSGVhbHRoLCArMTAlIE1vcmFsZSkuJztcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdobHRoX3Jlc3QnOiB7XG4gICAgICAgIHRoaXMuYWR2YW5jZURheXMoMik7XG4gICAgICAgIHRoaXMuc3RhdGUucGxheWVyLmhlYWx0aCA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5wbGF5ZXIuaGVhbHRoICsgMjApO1xuICAgICAgICB0aGlzLnN0YXRlLnBsYXllci5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUucGxheWVyLm1vcmFsZSArIDE4KTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2FtcCcpO1xuICAgICAgICBtc2cgPSAnVHdvIGRheXMgb2YgY2FtcCByZXN0IHJlc3RvcmVkIHBhcnR5IHN0cmVuZ3RoICgrMjAlIEhlYWx0aCwgKzE4JSBNb3JhbGUpLic7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlQ2FyZ29Ub3RhbHMoKTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUVuY291bnRlciA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IHRoaXMuY29tcHV0ZUxpdmVTY29yZSgpO1xuICAgIGlmIChtc2cpIHRoaXMucHVzaFRvYXN0KG1zZyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUxpdmVTY29yZSgpOiBudW1iZXIge1xuICAgIGNvbnN0IG1pbGVzUHRzID0gTWF0aC5yb3VuZCh0aGlzLnN0YXRlLnBsYXllci5taWxlcyAqIDAuNSk7XG4gICAgY29uc3QgdHJlYXR5UHRzID0gTWF0aC5yb3VuZCh0aGlzLnN0YXRlLmltcGFjdC50cmVhdHlSZXNwZWN0ICogNCk7XG4gICAgY29uc3QgZWNvUHRzID0gTWF0aC5yb3VuZChcbiAgICAgICgxMDAgLSB0aGlzLnN0YXRlLmltcGFjdC5iaXNvbkRpc3J1cHRpb24pICogMi41ICtcbiAgICAgICAgKDEwMCAtIHRoaXMuc3RhdGUuaW1wYWN0LmdyYXppbmdGb290cHJpbnQpICogMixcbiAgICApO1xuICAgIGNvbnN0IHN1cnZleVB0cyA9IHRoaXMuc3RhdGUuaW1wYWN0LmxvZ2dlZFRlcnJpdG9yaWVzLmxlbmd0aCAqIDEyMDtcbiAgICByZXR1cm4gbWlsZXNQdHMgKyB0cmVhdHlQdHMgKyBlY29QdHMgKyBzdXJ2ZXlQdHM7XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEV4cGVkaXRpb24od29uOiBib29sZWFuLCByZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUVuY291bnRlciA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5saXZlcyA9IHdvbiA/IDEgOiAwO1xuXG4gICAgY29uc3Qgc3Vydml2YWxTY29yZSA9IE1hdGgucm91bmQoXG4gICAgICAodGhpcy5zdGF0ZS5wbGF5ZXIuaGVhbHRoICsgdGhpcy5zdGF0ZS5wbGF5ZXIubW9yYWxlICsgdGhpcy5zdGF0ZS5wbGF5ZXIud2Fnb25Db25kaXRpb24pIC8gMyxcbiAgICApO1xuICAgIGNvbnN0IGVjb0JhbGFuY2UgPSBNYXRoLnJvdW5kKFxuICAgICAgKHRoaXMuc3RhdGUuaW1wYWN0LnRyZWF0eVJlc3BlY3QgK1xuICAgICAgICAoMTAwIC0gdGhpcy5zdGF0ZS5pbXBhY3QuYmlzb25EaXNydXB0aW9uKSArXG4gICAgICAgICgxMDAgLSB0aGlzLnN0YXRlLmltcGFjdC5ncmF6aW5nRm9vdHByaW50KSkgL1xuICAgICAgICAzLFxuICAgICk7XG4gICAgY29uc3Qgc3VydmV5Qm9udXMgPSBNYXRoLnJvdW5kKFxuICAgICAgKHRoaXMuc3RhdGUuaW1wYWN0LmxvZ2dlZFRlcnJpdG9yaWVzLmxlbmd0aCAvIFRFUlJJVE9SSUVTLmxlbmd0aCkgKiAxNSxcbiAgICApO1xuICAgIGNvbnN0IHN0ZXdhcmRzaGlwU2NvcmUgPSBNYXRoLm1pbigxMDAsIGVjb0JhbGFuY2UgKyBzdXJ2ZXlCb251cyk7XG4gICAgY29uc3QgdG90YWxTY29yZSA9IHRoaXMuY29tcHV0ZUxpdmVTY29yZSgpICsgKHdvbiA/IDUwMCA6IDApO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgPSB0b3RhbFNjb3JlO1xuXG4gICAgY29uc3QgZ3JhZGUgPSAhd29uXG4gICAgICA/ICdJbmNvbXBsZXRlJ1xuICAgICAgOiBzdGV3YXJkc2hpcFNjb3JlID49IDg1XG4gICAgICAgID8gJ0EgXHUyMDE0IE1vZGVsIFN0ZXdhcmQnXG4gICAgICAgIDogc3Rld2FyZHNoaXBTY29yZSA+PSA3MFxuICAgICAgICAgID8gJ0IgXHUyMDE0IFRob3VnaHRmdWwgU3VydmV5b3InXG4gICAgICAgICAgOiBzdGV3YXJkc2hpcFNjb3JlID49IDU1XG4gICAgICAgICAgICA/ICdDIFx1MjAxNCBTdHJhaW5lZCBQYXNzYWdlJ1xuICAgICAgICAgICAgOiAnRCBcdTIwMTQgSGVhdnkgRm9vdHByaW50JztcblxuICAgIGNvbnN0IHJlZmxlY3Rpb24gPVxuICAgICAgc3Rld2FyZHNoaXBTY29yZSA+PSA3NVxuICAgICAgICA/ICdZb3VyIHN1cnZleSBsZWRnZXIgZGVtb25zdHJhdGVzIHRoYXQgcGFjaW5nLCBkaXBsb21hdGljIHRyYWRlLCBhbmQgcmVzcGVjdGluZyBiaXNvbiBjb3JyaWRvcnMgcmVkdWNlZCBoYXJtIGFjcm9zcyBJbmRpZ2Vub3VzIGhvbWVsYW5kcyB3aGlsZSBjbGVhcmluZyB0aGUgbW91bnRhaW4gcGFzc2VzLidcbiAgICAgICAgOiAnUmFwaWQgbWlncmF0aW9uIGFjcm9zcyB0aGUgMTg0MHMgdHJhaWxzIHBsYWNlZCBzZXZlcmUgcHJlc3N1cmUgb24gYmlzb24gaGVyZHMsIHJpdmVyIHRpbWJlciwgYW5kIHNvdmVyZWlnbiBJbmRpZ2Vub3VzIHRlcnJpdG9yaWVzLiBGdXR1cmUgcnVucyBjYW4gYmFsYW5jZSBzcGVlZCB3aXRoIHJlc3BlY3RmdWwgdHJlYXRpZXMgYW5kIGZpZWxkIHN1cnZleXMuJztcblxuICAgIGNvbnN0IHJlcG9ydDogRmluYWxSZXBvcnQgPSB7XG4gICAgICB3b24sXG4gICAgICBoZWFkbGluZTogd29uID8gJ09yZWdvbiBWYWxsZXkgUmVhY2hlZCEnIDogJ0V4cGVkaXRpb24gSGFsdGVkIFNob3J0IG9mIE9yZWdvbicsXG4gICAgICByZWFzb24sXG4gICAgICBhcnJpdmFsRGF0ZTogdGhpcy5zdGF0ZS5kYXRlTGFiZWwsXG4gICAgICBtaWxlc1RyYXZlbGVkOiBNYXRoLnJvdW5kKHRoaXMuc3RhdGUucGxheWVyLm1pbGVzKSxcbiAgICAgIGRheXNFbGFwc2VkOiB0aGlzLnN0YXRlLmRheXNFbGFwc2VkLFxuICAgICAgc3Vydml2YWxTY29yZSxcbiAgICAgIHN0ZXdhcmRzaGlwU2NvcmUsXG4gICAgICB0b3RhbFNjb3JlLFxuICAgICAgZ3JhZGUsXG4gICAgICByZWZsZWN0aW9uLFxuICAgIH07XG5cbiAgICB0aGlzLnN0YXRlLnJlcG9ydCA9IHJlcG9ydDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsIHdvbiA/ICd2aWN0b3J5JyA6ICdoYXphcmQnKTtcbiAgICB2b2lkIHRoaXMucGVyc2lzdExlZGdlcih3b24sIHRvdGFsU2NvcmUsIGdyYWRlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBwZXJzaXN0TGVkZ2VyKHdvbjogYm9vbGVhbiwgc2NvcmU6IG51bWJlciwgZ3JhZGU6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IG5leHQ6IFNhdmVkTGVkZ2VyID0ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIGJlc3RTY29yZTogTWF0aC5tYXgodGhpcy5sZWRnZXIuYmVzdFNjb3JlLCBzY29yZSksXG4gICAgICBleHBlZGl0aW9uc0NvbXBsZXRlZDogdGhpcy5sZWRnZXIuZXhwZWRpdGlvbnNDb21wbGV0ZWQgKyAod29uID8gMSA6IDApLFxuICAgICAgYmVzdEdyYWRlOlxuICAgICAgICB3b24gJiYgKHRoaXMubGVkZ2VyLmJlc3RHcmFkZSA9PT0gJ1x1MjAxNCcgfHwgZ3JhZGUgPCB0aGlzLmxlZGdlci5iZXN0R3JhZGUpXG4gICAgICAgICAgPyBncmFkZVxuICAgICAgICAgIDogdGhpcy5sZWRnZXIuYmVzdEdyYWRlLFxuICAgIH07XG4gICAgdGhpcy5sZWRnZXIgPSBuZXh0O1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzYXZlU3RhdGUoTEVER0VSX0tFWSwgbmV4dCk7XG4gICAgICB0aGlzLmVtaXQoJ2xlZGdlckxvYWRlZCcsIG5leHQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gTm9uLWZhdGFsXG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWNvbXB1dGVDYXJnb1RvdGFscygpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnBheWxvYWRXZWlnaHQgPSBjYWxjdWxhdGVQYXlsb2FkV2VpZ2h0KHRoaXMuc3RhdGUuY2FyZ28pO1xuICAgIHRoaXMuc3RhdGUuYnVkZ2V0UmVtYWluaW5nID0gU1RBUlRJTkdfQlVER0VUIC0gY2FsY3VsYXRlTWFuaWZlc3RDb3N0KHRoaXMuc3RhdGUuY2FyZ28pO1xuICB9XG5cbiAgcHJpdmF0ZSBwdXNoVG9hc3QobWVzc2FnZTogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5sYXN0VG9hc3QgPSBtZXNzYWdlO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBtZXNzYWdlKTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIENBUkdPX0lURU1TLFxuICBERVBBUlRVUkVfT1BUSU9OUyxcbiAgTUFYX1dBR09OX0NBUEFDSVRZX0xCLFxuICBSRUdJT05TLFxuICBURVJSSVRPUklFUyxcbiAgVE9UQUxfVFJBSUxfTUlMRVMsXG4gIFRSQUlMX01JTEVTVE9ORVMsXG4gIGdldEVsZXZhdGlvbkF0TWlsZSxcbn0gZnJvbSAnLi4vZGF0YS90cmFpbERhdGEnO1xuaW1wb3J0IHR5cGUgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgVHJhaWxTaW11bGF0aW9uIH0gZnJvbSAnLi4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgU2F2ZWRMZWRnZXIsIFRyYWlsU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IFRyYWlsU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9Db250cm9sbGVyO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RFbmNvdW50ZXJJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdFJlcG9ydFN0YXRlID0gZmFsc2U7XG5cbiAgLy8gQ2FjaGVkIERPTSBlbGVtZW50c1xuICBwcml2YXRlIHRpdGxlU2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXNjcmVlbicpITtcbiAgcHJpdmF0ZSBvdXRmaXRTY3JlZW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3V0Zml0LXNjcmVlbicpITtcbiAgcHJpdmF0ZSB0cmFpbEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0cmFpbC1odWQnKSE7XG4gIHByaXZhdGUgZW5jb3VudGVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5jb3VudGVyLW1vZGFsJykhO1xuICBwcml2YXRlIHJlcG9ydE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcG9ydC1tb2RhbCcpITtcblxuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVGl0bGVNdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10aXRsZS1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVMZWRnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbGVkZ2VyJykhO1xuXG4gIHByaXZhdGUgb3V0Zml0QnVkZ2V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ291dGZpdC1idWRnZXQnKSE7XG4gIHByaXZhdGUgb3V0Zml0Q2FyZ29MaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ291dGZpdC1jYXJnby1saXN0JykhO1xuICBwcml2YXRlIG91dGZpdFdlaWdodExhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ291dGZpdC13ZWlnaHQtbGFiZWwnKSE7XG4gIHByaXZhdGUgb3V0Zml0V2VpZ2h0RmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdXRmaXQtd2VpZ2h0LWZpbGwnKSE7XG4gIHByaXZhdGUgb3V0Zml0V2VpZ2h0SGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdXRmaXQtd2VpZ2h0LWhpbnQnKSE7XG4gIHByaXZhdGUgb3V0Zml0RGVwYXJ0dXJlTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdXRmaXQtZGVwYXJ0dXJlLWxpc3QnKSE7XG4gIHByaXZhdGUgYnRuT3V0Zml0UHJlc2V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1vdXRmaXQtcHJlc2V0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRGVwYXJ0VHJhaWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRlcGFydC10cmFpbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgaHVkRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF0ZScpITtcbiAgcHJpdmF0ZSBodWRNaWxlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbWlsZXMnKSE7XG4gIHByaXZhdGUgaHVkV2VhdGhlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2VhdGhlcicpITtcbiAgcHJpdmF0ZSBodWRIZWFsdGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWhlYWx0aCcpITtcbiAgcHJpdmF0ZSBodWRNb3JhbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1vcmFsZScpITtcbiAgcHJpdmF0ZSBodWRXYWdvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2Fnb24nKSE7XG5cbiAgcHJpdmF0ZSBidG5Ub2dnbGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10b2dnbGUtb3ZlcmxheScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blRvZ2dsZUNhcmdvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10b2dnbGUtY2FyZ28nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IdWRNdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1odWQtbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgb3ZlcmxheUxlZ2VuZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdmVybGF5LWxlZ2VuZCcpITtcbiAgcHJpdmF0ZSBvdmVybGF5VGVycml0b3J5TmFtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdmVybGF5LXRlcnJpdG9yeS1uYW1lJykhO1xuICBwcml2YXRlIG92ZXJsYXlUZXJyaXRvcnlOb3RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ292ZXJsYXktdGVycml0b3J5LW5vdGUnKSE7XG4gIHByaXZhdGUgb3ZUcmVhdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3YtdHJlYXR5JykhO1xuICBwcml2YXRlIG92Qmlzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3YtYmlzb24nKSE7XG4gIHByaXZhdGUgb3ZHcmF6aW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ292LWdyYXppbmcnKSE7XG4gIHByaXZhdGUgYnRuTG9nVGVycml0b3J5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sb2ctdGVycml0b3J5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0cmFpbFRvYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RyYWlsLXRvYXN0JykhO1xuXG4gIHByaXZhdGUgY2FyZ29EcmF3ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FyZ28tZHJhd2VyJykhO1xuICBwcml2YXRlIGNhcmdvV2VpZ2h0U3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYXJnby13ZWlnaHQtc3VtbWFyeScpITtcbiAgcHJpdmF0ZSBjYXJnb01hbmlmZXN0Um93cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYXJnby1tYW5pZmVzdC1yb3dzJykhO1xuICBwcml2YXRlIGJ0blF1aWNrUmVwYWlyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1xdWljay1yZXBhaXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5RdWlja0JhcnRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcXVpY2stYmFydGVyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0b3BvUmVnaW9uTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wby1yZWdpb24tbGFiZWwnKSE7XG4gIHByaXZhdGUgdG9wb1N2ZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3BvLXN2ZycpIGFzIHVua25vd24gYXMgU1ZHU1ZHRWxlbWVudDtcblxuICBwcml2YXRlIGJ0blBhY2VTdGVhZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhY2Utc3RlYWR5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUGFjZUdydWVsaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYWNlLWdydWVsaW5nJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUGFjZUhhbHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhY2UtaGFsdCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuUmF0RmlsbGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmF0LWZpbGxpbmcnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SYXRNZWFnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJhdC1tZWFnZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SYXRCYXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yYXQtYmFyZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuQWN0U2NhdmVuZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFjdC1zY2F2ZW5nZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkFjdE1lZGljaW5lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hY3QtbWVkaWNpbmUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuY1RhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmMtdGFnJykhO1xuICBwcml2YXRlIGVuY1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuYy10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmNCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuYy1ib2R5JykhO1xuICBwcml2YXRlIGVuY0Nob2ljZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5jLWNob2ljZXMnKSE7XG5cbiAgcHJpdmF0ZSByZXBUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwLXRhZycpITtcbiAgcHJpdmF0ZSByZXBUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXAtdGl0bGUnKSE7XG4gIHByaXZhdGUgcmVwU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXAtc3VtbWFyeScpITtcbiAgcHJpdmF0ZSByZXBHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcC1ncmlkJykhO1xuICBwcml2YXRlIHJlcFJlZmxlY3Rpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwLXJlZmxlY3Rpb24nKSE7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydC1leHBlZGl0aW9uJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBUcmFpbFNpbXVsYXRpb24sIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXIpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5zdGF0ZSk7XG4gICAgdGhpcy5yZW5kZXJMZWRnZXIodGhpcy5zaW0ubGVkZ2VyKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCB1bmxvY2tBdWRpbyA9ICgpID0+IHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcblxuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0ub3Blbk91dGZpdHRpbmcoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGhhbmRsZU11dGUgPSAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMudXBkYXRlTXV0ZUxhYmVscyhtdXRlZCk7XG4gICAgfTtcbiAgICB0aGlzLmJ0blRpdGxlTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGhhbmRsZU11dGUpO1xuICAgIHRoaXMuYnRuSHVkTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGhhbmRsZU11dGUpO1xuXG4gICAgdGhpcy5idG5PdXRmaXRQcmVzZXQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0uYXBwbHlCYWxhbmNlZFByZXNldCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5EZXBhcnRUcmFpbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLnNpbS5kZXBhcnRUcmFpbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Ub2dnbGVPdmVybGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZU92ZXJsYXkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVG9nZ2xlQ2FyZ28uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0udG9nZ2xlQ2FyZ29EcmF3ZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTG9nVGVycml0b3J5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLmxvZ0N1cnJlbnRUZXJyaXRvcnkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUXVpY2tSZXBhaXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0uYWN0aW9uUXVpY2tSZXBhaXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUXVpY2tCYXJ0ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0uYWN0aW9uUXVpY2tCYXJ0ZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGFjZVN0ZWFkeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFBhY2UoJ3N0ZWFkeScpKTtcbiAgICB0aGlzLmJ0blBhY2VHcnVlbGluZy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFBhY2UoJ2dydWVsaW5nJykpO1xuICAgIHRoaXMuYnRuUGFjZUhhbHQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRQYWNlKCdoYWx0JykpO1xuXG4gICAgdGhpcy5idG5SYXRGaWxsaW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2V0UmF0aW9ucygnZmlsbGluZycpKTtcbiAgICB0aGlzLmJ0blJhdE1lYWdlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFJhdGlvbnMoJ21lYWdlcicpKTtcbiAgICB0aGlzLmJ0blJhdEJhcmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRSYXRpb25zKCdiYXJlJykpO1xuXG4gICAgdGhpcy5idG5BY3RTY2F2ZW5nZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmFjdGlvblNjYXZlbmdlKCkpO1xuICAgIHRoaXMuYnRuQWN0TWVkaWNpbmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5hY3Rpb25CcmV3TWVkaWNpbmUoKSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0ub3Blbk91dGZpdHRpbmcoKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKGUuY29kZSA9PT0gJ0tleU8nKSB7XG4gICAgICAgIHRoaXMuc2ltLnRvZ2dsZU92ZXJsYXkoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5QycpIHtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlQ2FyZ29EcmF3ZXIoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5TScpIHtcbiAgICAgICAgaGFuZGxlTXV0ZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdTcGFjZScgJiYgIXRoaXMuc2ltLnN0YXRlLmFjdGl2ZUVuY291bnRlcikge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2ltLnNldFBhY2UodGhpcy5zaW0uc3RhdGUucGFjZSA9PT0gJ2hhbHQnID8gJ3N0ZWFkeScgOiAnaGFsdCcpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gU2ltdWxhdGlvbiBsaXN0ZW5lcnNcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHN0KSA9PiB0aGlzLnJlbmRlcihzdCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2cpID0+IHRoaXMuc2hvd1RvYXN0KG1zZykpO1xuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAoa2V5KSA9PiB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5KSk7XG4gICAgdGhpcy5zaW0ub24oJ2xlZGdlckxvYWRlZCcsIChsZWRnZXIpID0+IHRoaXMucmVuZGVyTGVkZ2VyKGxlZGdlcikpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNdXRlTGFiZWxzKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5UaXRsZU11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIHRoaXMuYnRuSHVkTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxlZGdlcihsZWRnZXI6IFNhdmVkTGVkZ2VyKTogdm9pZCB7XG4gICAgaWYgKGxlZGdlci5leHBlZGl0aW9uc0NvbXBsZXRlZCA+IDAgfHwgbGVkZ2VyLmJlc3RTY29yZSA+IDApIHtcbiAgICAgIHRoaXMudGl0bGVMZWRnZXIudGV4dENvbnRlbnQgPSBgU3Rld2FyZCdzIExlZGdlcjogJHtsZWRnZXIuZXhwZWRpdGlvbnNDb21wbGV0ZWR9IGNvbXBsZXRlZCBcdTIwMjIgQmVzdCBTY29yZSAke2xlZGdlci5iZXN0U2NvcmV9ICgke2xlZGdlci5iZXN0R3JhZGV9KWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVMZWRnZXIudGV4dENvbnRlbnQgPSAnMTg0NiBJbmRlcGVuZGVuY2UsIE1pc3NvdXJpIHRvIE9yZWdvbiBWYWxsZXkgXHUyMDIyIDIsMDAwIE1pbGVzJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRyYWlsVG9hc3QudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMudHJhaWxUb2FzdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudHJhaWxUb2FzdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMudG9hc3RUaW1lciA9IG51bGw7XG4gICAgfSwgMzYwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0OiBUcmFpbFN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZVNjcmVlbi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMub3V0Zml0U2NyZWVuLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ291dGZpdHRpbmcnKTtcbiAgICB0aGlzLnRyYWlsSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ3BsYXlpbmcnICYmIHN0LnNjcmVlbiAhPT0gJ2dhbWVvdmVyJyk7XG5cbiAgICB0aGlzLnVwZGF0ZU11dGVMYWJlbHModGhpcy5hdWRpby5pc011dGVkKCkpO1xuXG4gICAgaWYgKHN0LnNjcmVlbiA9PT0gJ291dGZpdHRpbmcnKSB7XG4gICAgICB0aGlzLnJlbmRlck91dGZpdHRpbmcoc3QpO1xuICAgIH1cblxuICAgIGlmIChzdC5zY3JlZW4gPT09ICdwbGF5aW5nJyB8fCBzdC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyVHJhaWxIdWQoc3QpO1xuICAgICAgdGhpcy5yZW5kZXJUb3BvU3ZnKHN0KTtcbiAgICB9XG5cbiAgICAvLyBFbmNvdW50ZXIgbW9kYWxcbiAgICBpZiAoc3QuYWN0aXZlRW5jb3VudGVyICYmIHN0LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmVuY291bnRlck1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgaWYgKHRoaXMubGFzdEVuY291bnRlcklkICE9PSBzdC5hY3RpdmVFbmNvdW50ZXIuaWQpIHtcbiAgICAgICAgdGhpcy5sYXN0RW5jb3VudGVySWQgPSBzdC5hY3RpdmVFbmNvdW50ZXIuaWQ7XG4gICAgICAgIHRoaXMucmVuZGVyRW5jb3VudGVyTW9kYWwoc3QpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuY291bnRlck1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5sYXN0RW5jb3VudGVySWQgPSBudWxsO1xuICAgIH1cblxuICAgIC8vIEZpbmFsIFN0ZXdhcmQncyBSZXBvcnRcbiAgICBpZiAoc3Quc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIHN0LnJlcG9ydCkge1xuICAgICAgdGhpcy5yZXBvcnRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGlmICghdGhpcy5sYXN0UmVwb3J0U3RhdGUpIHtcbiAgICAgICAgdGhpcy5sYXN0UmVwb3J0U3RhdGUgPSB0cnVlO1xuICAgICAgICB0aGlzLnJlbmRlclJlcG9ydE1vZGFsKHN0KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5yZXBvcnRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubGFzdFJlcG9ydFN0YXRlID0gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJPdXRmaXR0aW5nKHN0OiBUcmFpbFN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5vdXRmaXRCdWRnZXQudGV4dENvbnRlbnQgPSBgT3V0Zml0dGluZyBGdW5kczogJCR7c3QuYnVkZ2V0UmVtYWluaW5nfWA7XG4gICAgdGhpcy5vdXRmaXRDYXJnb0xpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IGRlZiBvZiBDQVJHT19JVEVNUykge1xuICAgICAgY29uc3QgcXR5ID0gc3QuY2FyZ29bZGVmLmtleV07XG4gICAgICBjb25zdCB3ZWlnaHQgPSBNYXRoLnJvdW5kKHF0eSAqIGRlZi53ZWlnaHRQZXJVbml0KTtcbiAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcm93LmNsYXNzTmFtZSA9ICdjYXJnby1yb3cnO1xuICAgICAgcm93LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmdvLWluZm9cIj5cbiAgICAgICAgICA8c3Ryb25nPiR7ZGVmLmxhYmVsfTwvc3Ryb25nPlxuICAgICAgICAgIDxzbWFsbD4ke2RlZi5oaW50fTwvc21hbGw+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7IGNvbG9yOnZhcigtLWluay1tdXRlZCk7IHRleHQtYWxpZ246cmlnaHQ7IG1pbi13aWR0aDo1NnB4O1wiPiR7d2VpZ2h0fSBsYjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RlcHBlclwiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXNtXCIgZGF0YS1rZXk9XCIke2RlZi5rZXl9XCIgZGF0YS1kaXI9XCItMVwiPlx1MjIxMjwvYnV0dG9uPlxuICAgICAgICAgIDxzcGFuPiR7cXR5fSAke2RlZi51bml0fTwvc3Bhbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1zbVwiIGRhdGEta2V5PVwiJHtkZWYua2V5fVwiIGRhdGEtZGlyPVwiMVwiPis8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgcm93LnF1ZXJ5U2VsZWN0b3JBbGwoJ2J1dHRvbicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgZGlyID0gTnVtYmVyKGJ0bi5nZXRBdHRyaWJ1dGUoJ2RhdGEtZGlyJykpO1xuICAgICAgICAgIHRoaXMuc2ltLmFkanVzdENhcmdvKGRlZi5rZXksIGRpcik7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICB0aGlzLm91dGZpdENhcmdvTGlzdC5hcHBlbmRDaGlsZChyb3cpO1xuICAgIH1cblxuICAgIGNvbnN0IHBjdCA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCgoc3QucGF5bG9hZFdlaWdodCAvIE1BWF9XQUdPTl9DQVBBQ0lUWV9MQikgKiAxMDApKTtcbiAgICB0aGlzLm91dGZpdFdlaWdodExhYmVsLnRleHRDb250ZW50ID0gYCR7c3QucGF5bG9hZFdlaWdodC50b0xvY2FsZVN0cmluZygpfSAvICR7TUFYX1dBR09OX0NBUEFDSVRZX0xCLnRvTG9jYWxlU3RyaW5nKCl9IGxiICgke3BjdH0lKWA7XG4gICAgdGhpcy5vdXRmaXRXZWlnaHRGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICAgIHRoaXMub3V0Zml0V2VpZ2h0RmlsbC5zdHlsZS5iYWNrZ3JvdW5kID1cbiAgICAgIHBjdCA+IDg1ID8gJ3ZhcigtLWNyaW1zb24pJyA6IHBjdCA+IDY4ID8gJ3ZhcigtLXNpZW5uYSknIDogJ3ZhcigtLXNhZ2UpJztcbiAgICB0aGlzLm91dGZpdFdlaWdodEhpbnQudGV4dENvbnRlbnQgPVxuICAgICAgcGN0ID4gODVcbiAgICAgICAgPyAnSGVhdnkgbG9hZDogc2xvd2VyIGRhaWx5IG1pbGVzICYgZWxldmF0ZWQgcml2ZXItZm9yZGluZyBzd2FtcGluZyByaXNrLidcbiAgICAgICAgOiBwY3QgPiA2MlxuICAgICAgICAgID8gJ0JhbGFuY2VkIGxvYWQ6IHN0ZWFkeSB0cmF2ZWwgcGFjZSB3aXRoIHNvbGlkIHN1cHBseSBtYXJnaW4uJ1xuICAgICAgICAgIDogJ0xpZ2h0IGxvYWQ6IGZhc3QgZGFpbHkgdHJhdmVsICYgc2FmZXIgcml2ZXIgY3Jvc3NpbmdzLCB3YXRjaCBwcm92aXNpb25zLic7XG5cbiAgICB0aGlzLm91dGZpdERlcGFydHVyZUxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBvcHQgb2YgREVQQVJUVVJFX09QVElPTlMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBkZXBhcnR1cmUtb3B0aW9uJHtzdC5kZXBhcnR1cmVXaW5kb3cgPT09IG9wdC5pZCA/ICcgc2VsZWN0ZWQnIDogJyd9YDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgPHN0cm9uZz4ke29wdC5sYWJlbH08L3N0cm9uZz48c21hbGw+JHtvcHQuZGVzY3JpcHRpb259PC9zbWFsbD5gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2V0RGVwYXJ0dXJlV2luZG93KG9wdC5pZCkpO1xuICAgICAgdGhpcy5vdXRmaXREZXBhcnR1cmVMaXN0LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUcmFpbEh1ZChzdDogVHJhaWxTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuaHVkRGF0ZS50ZXh0Q29udGVudCA9IHN0LmRhdGVMYWJlbDtcbiAgICB0aGlzLmh1ZERhdGUuY2xhc3NOYW1lID0gYHN0YXQtdmFsdWUke3N0LnNlYXNvbiA9PT0gJ29jdG9iZXJfc25vdycgPyAnIGRhbmdlcicgOiBzdC5zZWFzb24gPT09ICdhdXR1bW4nID8gJyB3YXJuJyA6ICcnfWA7XG5cbiAgICB0aGlzLmh1ZE1pbGVzLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzdC5wbGF5ZXIubWlsZXMpLnRvTG9jYWxlU3RyaW5nKCl9IC8gMiwwMDAgbWlgO1xuICAgIHRoaXMuaHVkV2VhdGhlci50ZXh0Q29udGVudCA9IHN0LndlYXRoZXI7XG4gICAgdGhpcy5odWRXZWF0aGVyLmNsYXNzTmFtZSA9IGBzdGF0LXZhbHVlJHtzdC53ZWF0aGVyID09PSAnT2N0b2JlciBTbm93JyA/ICcgZGFuZ2VyJyA6IHN0LndlYXRoZXIgPT09ICdEdXN0IFNxdWFsbCcgfHwgc3Qud2VhdGhlciA9PT0gJ1NwcmluZyBSYWluJyA/ICcgd2FybicgOiAnJ31gO1xuXG4gICAgY29uc3Qgc2V0UGN0ID0gKGVsOiBIVE1MRWxlbWVudCwgdmFsOiBudW1iZXIpID0+IHtcbiAgICAgIGNvbnN0IHYgPSBNYXRoLnJvdW5kKHZhbCk7XG4gICAgICBlbC50ZXh0Q29udGVudCA9IGAke3Z9JWA7XG4gICAgICBlbC5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke3YgPj0gNjUgPyAnZ29vZCcgOiB2ID49IDM1ID8gJ3dhcm4nIDogJ2Rhbmdlcid9YDtcbiAgICB9O1xuICAgIHNldFBjdCh0aGlzLmh1ZEhlYWx0aCwgc3QucGxheWVyLmhlYWx0aCk7XG4gICAgc2V0UGN0KHRoaXMuaHVkTW9yYWxlLCBzdC5wbGF5ZXIubW9yYWxlKTtcbiAgICBzZXRQY3QodGhpcy5odWRXYWdvbiwgc3QucGxheWVyLndhZ29uQ29uZGl0aW9uKTtcblxuICAgIC8vIE92ZXJsYXkgdG9nZ2xlICYgbGVnZW5kXG4gICAgdGhpcy5idG5Ub2dnbGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2J0bi1hY3RpdmUnLCBzdC5vdmVybGF5RW5hYmxlZCk7XG4gICAgdGhpcy5vdmVybGF5TGVnZW5kLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzdC5vdmVybGF5RW5hYmxlZCk7XG4gICAgaWYgKHN0Lm92ZXJsYXlFbmFibGVkKSB7XG4gICAgICB0aGlzLm92ZXJsYXlUZXJyaXRvcnlOYW1lLnRleHRDb250ZW50ID0gc3QudGVycml0b3J5Lm5hbWU7XG4gICAgICB0aGlzLm92ZXJsYXlUZXJyaXRvcnlOb3RlLnRleHRDb250ZW50ID0gc3QudGVycml0b3J5LnRyZWF0eU5vdGU7XG4gICAgICB0aGlzLm92VHJlYXR5LnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzdC5pbXBhY3QudHJlYXR5UmVzcGVjdCl9JWA7XG4gICAgICB0aGlzLm92Qmlzb24udGV4dENvbnRlbnQgPVxuICAgICAgICBzdC5pbXBhY3QuYmlzb25EaXNydXB0aW9uIDwgMjhcbiAgICAgICAgICA/ICdMb3cnXG4gICAgICAgICAgOiBzdC5pbXBhY3QuYmlzb25EaXNydXB0aW9uIDwgNThcbiAgICAgICAgICAgID8gJ01vZGVyYXRlJ1xuICAgICAgICAgICAgOiAnSGlnaCc7XG4gICAgICB0aGlzLm92R3JhemluZy50ZXh0Q29udGVudCA9XG4gICAgICAgIHN0LmltcGFjdC5ncmF6aW5nRm9vdHByaW50IDwgMzBcbiAgICAgICAgICA/ICdMaWdodCdcbiAgICAgICAgICA6IHN0LmltcGFjdC5ncmF6aW5nRm9vdHByaW50IDwgNjJcbiAgICAgICAgICAgID8gJ05vdGljZWFibGUnXG4gICAgICAgICAgICA6ICdIZWF2eSc7XG5cbiAgICAgIGNvbnN0IGFscmVhZHlMb2dnZWQgPSBzdC5pbXBhY3QubG9nZ2VkVGVycml0b3JpZXMuaW5jbHVkZXMoc3QudGVycml0b3J5LmlkKTtcbiAgICAgIHRoaXMuYnRuTG9nVGVycml0b3J5LmRpc2FibGVkID0gYWxyZWFkeUxvZ2dlZDtcbiAgICAgIHRoaXMuYnRuTG9nVGVycml0b3J5LnRleHRDb250ZW50ID0gYWxyZWFkeUxvZ2dlZFxuICAgICAgICA/IGBcdTI3MTMgTG9nZ2VkICgke3N0LmltcGFjdC5sb2dnZWRUZXJyaXRvcmllcy5sZW5ndGh9LyR7VEVSUklUT1JJRVMubGVuZ3RofSlgXG4gICAgICAgIDogJ0xvZyBUcmVhdHkgJiBHcmF6aW5nIFN1cnZleSc7XG4gICAgfVxuXG4gICAgLy8gQ2FyZ28gZHJhd2VyXG4gICAgdGhpcy5idG5Ub2dnbGVDYXJnby5jbGFzc0xpc3QudG9nZ2xlKCdidG4tYWN0aXZlJywgc3QuY2FyZ29EcmF3ZXJPcGVuKTtcbiAgICB0aGlzLmNhcmdvRHJhd2VyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzdC5jYXJnb0RyYXdlck9wZW4pO1xuICAgIGlmIChzdC5jYXJnb0RyYXdlck9wZW4pIHtcbiAgICAgIHRoaXMuY2FyZ29XZWlnaHRTdW1tYXJ5LnRleHRDb250ZW50ID0gYCR7c3QucGF5bG9hZFdlaWdodH0gLyAke3N0Lm1heENhcGFjaXR5fSBsYmA7XG4gICAgICB0aGlzLmNhcmdvTWFuaWZlc3RSb3dzLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1hbmlmZXN0LWxpbmVcIj48c3Bhbj5GbG91ciAmYW1wOyBQcm92aXNpb25zPC9zcGFuPjxzdHJvbmc+JHtNYXRoLnJvdW5kKHN0LmNhcmdvLmZsb3VyKX0gbGI8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1hbmlmZXN0LWxpbmVcIj48c3Bhbj5XYXRlciBCYXJyZWxzPC9zcGFuPjxzdHJvbmc+JHtNYXRoLnJvdW5kKHN0LmNhcmdvLndhdGVyKX0gZ2FsPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtYW5pZmVzdC1saW5lXCI+PHNwYW4+U3BhcmUgQXhsZXM8L3NwYW4+PHN0cm9uZz4ke3N0LmNhcmdvLmF4bGVzfSBzZXRzPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtYW5pZmVzdC1saW5lXCI+PHNwYW4+VHJhZGUgR29vZHM8L3NwYW4+PHN0cm9uZz4ke3N0LmNhcmdvLnRyYWRlR29vZHN9IGNyYXRlczwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWFuaWZlc3QtbGluZVwiPjxzcGFuPk1lZGljaW5hbCBIZXJiczwvc3Bhbj48c3Ryb25nPiR7c3QuY2FyZ28uaGVyYnN9IGJ1bmRsZXM8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgJHtzdC5mcmFnaWxlUGF0Y2ggPyAnPGRpdiBjbGFzcz1cIm1hbmlmZXN0LWxpbmVcIiBzdHlsZT1cImNvbG9yOnZhcigtLWNyaW1zb24pO1wiPjxzcGFuPkF4bGUgU3RhdHVzPC9zcGFuPjxzdHJvbmc+RnJhZ2lsZSBQYXRjaDwvc3Ryb25nPjwvZGl2PicgOiAnJ31cbiAgICAgIGA7XG4gICAgICB0aGlzLmJ0blF1aWNrQmFydGVyLmRpc2FibGVkID0gc3QuY2FyZ28udHJhZGVHb29kcyA8PSAwO1xuICAgIH1cblxuICAgIC8vIFBhY2UgJiBSYXRpb25zIGFjdGl2ZSBidXR0b25zXG4gICAgdGhpcy5idG5QYWNlU3RlYWR5LmNsYXNzTGlzdC50b2dnbGUoJ2J0bi1hY3RpdmUnLCBzdC5wYWNlID09PSAnc3RlYWR5Jyk7XG4gICAgdGhpcy5idG5QYWNlR3J1ZWxpbmcuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIHN0LnBhY2UgPT09ICdncnVlbGluZycpO1xuICAgIHRoaXMuYnRuUGFjZUhhbHQuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIHN0LnBhY2UgPT09ICdoYWx0Jyk7XG5cbiAgICB0aGlzLmJ0blJhdEZpbGxpbmcuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIHN0LnJhdGlvbnMgPT09ICdmaWxsaW5nJyk7XG4gICAgdGhpcy5idG5SYXRNZWFnZXIuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIHN0LnJhdGlvbnMgPT09ICdtZWFnZXInKTtcbiAgICB0aGlzLmJ0blJhdEJhcmUuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIHN0LnJhdGlvbnMgPT09ICdiYXJlJyk7XG5cbiAgICB0aGlzLmJ0bkFjdE1lZGljaW5lLmRpc2FibGVkID0gc3QuY2FyZ28uaGVyYnMgPD0gMDtcbiAgICB0aGlzLmJ0bkFjdE1lZGljaW5lLnRleHRDb250ZW50ID0gYEJyZXcgTWVkaWNpbmUgKCR7c3QuY2FyZ28uaGVyYnN9KWA7XG5cbiAgICB0aGlzLnRvcG9SZWdpb25MYWJlbC5pbm5lckhUTUwgPSBgPHN0cm9uZz4ke3N0LnJlZ2lvbi5uYW1lfTwvc3Ryb25nPiBcdTIwMjIgJHtzdC5wbGF5ZXIuZWxldmF0aW9uLnRvTG9jYWxlU3RyaW5nKCl9IGZ0IFx1MjAyMiAke3N0LnRlcnJpdG9yeS5uYXRpb25zfWA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRvcG9Tdmcoc3Q6IFRyYWlsU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBXID0gMTAwMDtcbiAgICBjb25zdCBIID0gNTY7XG4gICAgY29uc3QgYmFzZVkgPSA0NDtcbiAgICBjb25zdCBtYXhFbGV2ID0gODYwMDtcblxuICAgIC8vIEJ1aWxkIGVsZXZhdGlvbiBwb2x5bGluZSBwb2ludHNcbiAgICBjb25zdCBwdHM6IHN0cmluZ1tdID0gW2AwLCR7YmFzZVl9YF07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gNDA7IGkrKykge1xuICAgICAgY29uc3QgbSA9IChpIC8gNDApICogVE9UQUxfVFJBSUxfTUlMRVM7XG4gICAgICBjb25zdCBlID0gZ2V0RWxldmF0aW9uQXRNaWxlKG0pO1xuICAgICAgY29uc3QgeCA9IChtIC8gVE9UQUxfVFJBSUxfTUlMRVMpICogVztcbiAgICAgIGNvbnN0IHkgPSBiYXNlWSAtIChlIC8gbWF4RWxldikgKiAzNDtcbiAgICAgIHB0cy5wdXNoKGAke3gudG9GaXhlZCgxKX0sJHt5LnRvRml4ZWQoMSl9YCk7XG4gICAgfVxuICAgIHB0cy5wdXNoKGAke1d9LCR7YmFzZVl9YCk7XG5cbiAgICAvLyBSZWdpb24gZGl2aWRlcnMgJiBsYWJlbHNcbiAgICBjb25zdCByZWdpb25TcGFucyA9IFJFR0lPTlMubWFwKChyKSA9PiB7XG4gICAgICBjb25zdCB4MCA9IChyLnN0YXJ0TWlsZSAvIFRPVEFMX1RSQUlMX01JTEVTKSAqIFc7XG4gICAgICBjb25zdCB4MSA9IChyLmVuZE1pbGUgLyBUT1RBTF9UUkFJTF9NSUxFUykgKiBXO1xuICAgICAgY29uc3QgY3ggPSAoeDAgKyB4MSkgLyAyO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGxpbmUgeDE9XCIke3gwfVwiIHkxPVwiNFwiIHgyPVwiJHt4MH1cIiB5Mj1cIiR7YmFzZVl9XCIgc3Ryb2tlPVwicmdiYSg5Miw3Myw1NiwwLjIyKVwiIHN0cm9rZS1kYXNoYXJyYXk9XCIyLDJcIiAvPlxuICAgICAgICA8dGV4dCB4PVwiJHtjeH1cIiB5PVwiMTFcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiIGZvbnQtc2l6ZT1cIjkuNVwiIGZpbGw9XCIjNWM0OTM4XCIgZm9udC1mYW1pbHk9XCJTcGVjdHJhbCwgc2VyaWZcIiBmb250LXdlaWdodD1cIjcwMFwiPiR7ci5uYW1lfTwvdGV4dD5cbiAgICAgIGA7XG4gICAgfSkuam9pbignJyk7XG5cbiAgICAvLyBTZWFzb25hbCB3ZWF0aGVyIGJhbmQgc3RyaXAgYXQgYm90dG9tIChTcHJpbmcgLT4gU3VtbWVyIC0+IEF1dHVtbiAtPiBPY3QgU25vdylcbiAgICBjb25zdCBzZWFzb25CYXIgPSBgXG4gICAgICA8cmVjdCB4PVwiMFwiIHk9XCI0NlwiIHdpZHRoPVwiMjYwXCIgaGVpZ2h0PVwiOFwiIGZpbGw9XCIjNWM4ZjZjXCIgb3BhY2l0eT1cIjAuODVcIiAvPlxuICAgICAgPHJlY3QgeD1cIjI2MFwiIHk9XCI0NlwiIHdpZHRoPVwiMzgwXCIgaGVpZ2h0PVwiOFwiIGZpbGw9XCIjZDlhNDQxXCIgb3BhY2l0eT1cIjAuODVcIiAvPlxuICAgICAgPHJlY3QgeD1cIjY0MFwiIHk9XCI0NlwiIHdpZHRoPVwiMTgwXCIgaGVpZ2h0PVwiOFwiIGZpbGw9XCIjYzQ2YTM0XCIgb3BhY2l0eT1cIjAuODVcIiAvPlxuICAgICAgPHJlY3QgeD1cIjgyMFwiIHk9XCI0NlwiIHdpZHRoPVwiMTgwXCIgaGVpZ2h0PVwiOFwiIGZpbGw9XCIjN2E5ZWI4XCIgb3BhY2l0eT1cIjAuOVwiIC8+XG4gICAgYDtcblxuICAgIC8vIFRlcnJpdG9yeSB0cmVhdHkgYmFuZHMgd2hlbiBvdmVybGF5IGlzIGFjdGl2ZVxuICAgIGNvbnN0IHRlcnJpdG9yeU92ZXJsYXkgPSBzdC5vdmVybGF5RW5hYmxlZFxuICAgICAgPyBURVJSSVRPUklFUy5tYXAoKHQpID0+IHtcbiAgICAgICAgICBjb25zdCB4MCA9ICh0LnN0YXJ0TWlsZSAvIFRPVEFMX1RSQUlMX01JTEVTKSAqIFc7XG4gICAgICAgICAgY29uc3QgdyA9ICgodC5lbmRNaWxlIC0gdC5zdGFydE1pbGUpIC8gVE9UQUxfVFJBSUxfTUlMRVMpICogVztcbiAgICAgICAgICBjb25zdCBsb2dnZWQgPSBzdC5pbXBhY3QubG9nZ2VkVGVycml0b3JpZXMuaW5jbHVkZXModC5pZCk7XG4gICAgICAgICAgcmV0dXJuIGA8cmVjdCB4PVwiJHt4MH1cIiB5PVwiMTRcIiB3aWR0aD1cIiR7d31cIiBoZWlnaHQ9XCIzMFwiIGZpbGw9XCIke3QuY29sb3J9XCIgb3BhY2l0eT1cIiR7bG9nZ2VkID8gMC4yOCA6IDAuMTZ9XCIgc3Ryb2tlPVwiJHt0LmNvbG9yfVwiIHN0cm9rZS13aWR0aD1cIjFcIiAvPmA7XG4gICAgICAgIH0pLmpvaW4oJycpXG4gICAgICA6ICcnO1xuXG4gICAgLy8gUml2ZXIgY3Jvc3NpbmcgbWFya2Vyc1xuICAgIGNvbnN0IHJpdmVycyA9IFRSQUlMX01JTEVTVE9ORVMuZmlsdGVyKChtKSA9PiBtLnR5cGUgPT09ICdyaXZlcicpXG4gICAgICAubWFwKChyKSA9PiB7XG4gICAgICAgIGNvbnN0IHJ4ID0gKHIubWlsZSAvIFRPVEFMX1RSQUlMX01JTEVTKSAqIFc7XG4gICAgICAgIHJldHVybiBgPGNpcmNsZSBjeD1cIiR7cnh9XCIgY3k9XCIke2Jhc2VZIC0gM31cIiByPVwiMy4yXCIgZmlsbD1cIiMyYzVlN2FcIiBzdHJva2U9XCIjZjVlYmQ2XCIgc3Ryb2tlLXdpZHRoPVwiMVwiIC8+YDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICAvLyBMaXZlIHdhZ29uIHBpblxuICAgIGNvbnN0IHd4ID0gKHN0LnBsYXllci5taWxlcyAvIFRPVEFMX1RSQUlMX01JTEVTKSAqIFc7XG4gICAgY29uc3Qgd3kgPSBiYXNlWSAtIChzdC5wbGF5ZXIuZWxldmF0aW9uIC8gbWF4RWxldikgKiAzNDtcblxuICAgIHRoaXMudG9wb1N2Zy5pbm5lckhUTUwgPSBgXG4gICAgICAke3RlcnJpdG9yeU92ZXJsYXl9XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCIke3B0cy5qb2luKCcgJyl9XCIgZmlsbD1cInJnYmEoMTU1LDEwNyw0NywwLjIyKVwiIHN0cm9rZT1cIiM4NzVhMjZcIiBzdHJva2Utd2lkdGg9XCIxLjhcIiAvPlxuICAgICAgJHtyZWdpb25TcGFuc31cbiAgICAgICR7c2Vhc29uQmFyfVxuICAgICAgJHtyaXZlcnN9XG4gICAgICA8bGluZSB4MT1cIiR7d3gudG9GaXhlZCgxKX1cIiB5MT1cIjRcIiB4Mj1cIiR7d3gudG9GaXhlZCgxKX1cIiB5Mj1cIiR7YmFzZVl9XCIgc3Ryb2tlPVwiIzljNDIyMVwiIHN0cm9rZS13aWR0aD1cIjJcIiAvPlxuICAgICAgPGNpcmNsZSBjeD1cIiR7d3gudG9GaXhlZCgxKX1cIiBjeT1cIiR7d3kudG9GaXhlZCgxKX1cIiByPVwiNVwiIGZpbGw9XCIjOWM0MjIxXCIgc3Ryb2tlPVwiI2ZmZjhlYlwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIC8+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5jb3VudGVyTW9kYWwoc3Q6IFRyYWlsU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBlbmMgPSBzdC5hY3RpdmVFbmNvdW50ZXI7XG4gICAgaWYgKCFlbmMpIHJldHVybjtcblxuICAgIHRoaXMuZW5jVGFnLmNsYXNzTmFtZSA9IGBtb2RhbC10YWcgJHtlbmMuY2F0ZWdvcnl9YDtcbiAgICB0aGlzLmVuY1RhZy50ZXh0Q29udGVudCA9XG4gICAgICBlbmMuY2F0ZWdvcnkgPT09ICdyaXZlcidcbiAgICAgICAgPyAnUml2ZXIgQ3Jvc3NpbmcnXG4gICAgICAgIDogZW5jLmNhdGVnb3J5ID09PSAnZGlwbG9tYWN5J1xuICAgICAgICAgID8gJ0RpcGxvbWF0aWMgRW5jb3VudGVyJ1xuICAgICAgICAgIDogZW5jLmNhdGVnb3J5ID09PSAnZWNvbG9neSdcbiAgICAgICAgICAgID8gJ0Vjb2xvZ2ljYWwgU3VydmV5J1xuICAgICAgICAgICAgOiBlbmMuY2F0ZWdvcnkgPT09ICdoYXphcmQnXG4gICAgICAgICAgICAgID8gJ1RyYWlsIEhhemFyZCdcbiAgICAgICAgICAgICAgOiAnU3Vydml2YWwgRGVjaXNpb24nO1xuXG4gICAgdGhpcy5lbmNUaXRsZS50ZXh0Q29udGVudCA9IGVuYy50aXRsZTtcbiAgICB0aGlzLmVuY0JvZHkudGV4dENvbnRlbnQgPSBlbmMuYm9keTtcbiAgICB0aGlzLmVuY0Nob2ljZXMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IGNoIG9mIGVuYy5jaG9pY2VzKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnYnRuIGNob2ljZS1idG4nO1xuICAgICAgYnRuLmRpc2FibGVkID0gQm9vbGVhbihjaC5kaXNhYmxlZCk7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBzdHlsZT1cInRleHQtYWxpZ246bGVmdDsgZmxleDoxOyBtaW4td2lkdGg6MTgwcHg7XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj4ke2NoLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1kZXNjXCI+JHtjaC5kaXNhYmxlZCAmJiBjaC5kaXNhYmxlZFJlYXNvbiA/IGNoLmRpc2FibGVkUmVhc29uIDogY2guZGVzY3JpcHRpb259PC9zcGFuPlxuICAgICAgICA8L3NwYW4+XG4gICAgICAgICR7Y2guY29zdEJhZGdlID8gYDxzcGFuIGNsYXNzPVwiY2hvaWNlLWNvc3RcIj4ke2NoLmNvc3RCYWRnZX08L3NwYW4+YCA6ICcnfVxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0ucmVzb2x2ZUVuY291bnRlcihjaC5pZCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW5jQ2hvaWNlcy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmVwb3J0TW9kYWwoc3Q6IFRyYWlsU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCByZXAgPSBzdC5yZXBvcnQ7XG4gICAgaWYgKCFyZXApIHJldHVybjtcblxuICAgIHRoaXMucmVwVGFnLmNsYXNzTmFtZSA9IGBtb2RhbC10YWcgJHtyZXAud29uID8gJ2Vjb2xvZ3knIDogJyd9YDtcbiAgICB0aGlzLnJlcFRhZy50ZXh0Q29udGVudCA9IHJlcC53b24gPyAnU3Rld2FyZFx1MjAxOXMgRmluYWwgUmVwb3J0IFx1MjAyMiBWaWN0b3J5JyA6ICdTdGV3YXJkXHUyMDE5cyBGaW5hbCBSZXBvcnQgXHUyMDIyIEhhbHRlZCc7XG4gICAgdGhpcy5yZXBUaXRsZS50ZXh0Q29udGVudCA9IHJlcC5oZWFkbGluZTtcbiAgICB0aGlzLnJlcFN1bW1hcnkudGV4dENvbnRlbnQgPSBgJHtyZXAucmVhc29ufSBGaW5hbCBEYXRlOiAke3JlcC5hcnJpdmFsRGF0ZX0gKCR7cmVwLmRheXNFbGFwc2VkfSBkYXlzIG9uIHRyYWlsKS5gO1xuXG4gICAgY29uc3QgYmlzb25MYWJlbCA9XG4gICAgICBzdC5pbXBhY3QuYmlzb25EaXNydXB0aW9uIDwgMjhcbiAgICAgICAgPyAnTWluaW1hbCBEaXNydXB0aW9uJ1xuICAgICAgICA6IHN0LmltcGFjdC5iaXNvbkRpc3J1cHRpb24gPCA1OFxuICAgICAgICAgID8gJ01vZGVyYXRlIERpc3J1cHRpb24nXG4gICAgICAgICAgOiAnU2V2ZXJlIERpc3J1cHRpb24nO1xuXG4gICAgY29uc3QgZ3JhemluZ0xhYmVsID1cbiAgICAgIHN0LmltcGFjdC5ncmF6aW5nRm9vdHByaW50IDwgMzJcbiAgICAgICAgPyAnTGlnaHQgRm9vdHByaW50J1xuICAgICAgICA6IHN0LmltcGFjdC5ncmF6aW5nRm9vdHByaW50IDwgNjRcbiAgICAgICAgICA/ICdNb2RlcmF0ZSBTdHJhaW4nXG4gICAgICAgICAgOiAnSGVhdnkgT3ZlcmdyYXppbmcnO1xuXG4gICAgdGhpcy5yZXBHcmlkLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJyZXBvcnQtYm94XCI+XG4gICAgICAgIDxzbWFsbD5EaXN0YW5jZSAmYW1wOyBBcnJpdmFsPC9zbWFsbD5cbiAgICAgICAgPHN0cm9uZz4ke3JlcC5taWxlc1RyYXZlbGVkLnRvTG9jYWxlU3RyaW5nKCl9IC8gMiwwMDAgbWk8L3N0cm9uZz5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1ib3hcIj5cbiAgICAgICAgPHNtYWxsPlN0ZXdhcmRzaGlwIEdyYWRlPC9zbWFsbD5cbiAgICAgICAgPHN0cm9uZz4ke3JlcC5ncmFkZX08L3N0cm9uZz5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1ib3hcIj5cbiAgICAgICAgPHNtYWxsPlRyZWF0eSBSZXNwZWN0ICZhbXA7IFN1cnZleXM8L3NtYWxsPlxuICAgICAgICA8c3Ryb25nPiR7TWF0aC5yb3VuZChzdC5pbXBhY3QudHJlYXR5UmVzcGVjdCl9JSAoJHtzdC5pbXBhY3QubG9nZ2VkVGVycml0b3JpZXMubGVuZ3RofS8ke1RFUlJJVE9SSUVTLmxlbmd0aH0pPC9zdHJvbmc+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJyZXBvcnQtYm94XCI+XG4gICAgICAgIDxzbWFsbD5CaXNvbiAmYW1wOyBHcmF6aW5nIEltcGFjdDwvc21hbGw+XG4gICAgICAgIDxzdHJvbmcgc3R5bGU9XCJmb250LXNpemU6MTVweDtcIj4ke2Jpc29uTGFiZWx9IFx1MjAyMiAke2dyYXppbmdMYWJlbH08L3N0cm9uZz5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLnJlcFJlZmxlY3Rpb24udGV4dENvbnRlbnQgPSByZXAucmVmbGVjdGlvbjtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FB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QSxzQkFBZ0IsSUFBSSxRQUFRLElBQUksQ0FBQyxNQUFNLFFBQVEsRUFBRSxPQUFPLENBQUM7QUFBQSxJQUMzRCxHQUFHLEdBQUc7QUFHTixXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSTtBQUFBLE1BQ2I7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLEVBQUUsQ0FBQztBQUNqRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksTUFBTTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBQUEsTUFDQSxXQUFXLFNBQWtCO0FBQzNCLFlBQUksV0FBVyxPQUFPO0FBQUEsTUFDeEI7QUFBQSxNQUNBLG9CQUFvQjtBQUNsQixZQUFJLGtCQUFrQjtBQUFBLE1BQ3hCO0FBQUEsSUFDRjtBQUVBLFNBQUs7QUFBQSxFQUNQO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
