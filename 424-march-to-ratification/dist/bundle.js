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

  // ../tmp/pf-build-phaser-shim-azVPUG/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-azVPUG/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/usStates.ts
  var MAP_WIDTH = 1200;
  var MAP_HEIGHT = 700;
  var REGION_NAMES = {
    west: "West",
    midwest: "Midwest",
    south: "South",
    northeast: "Northeast"
  };
  var REGION_HUBS = {
    west: [230, 320],
    midwest: [600, 260],
    south: [690, 470],
    northeast: [985, 225]
  };
  var RAIL_CORRIDORS = [
    { from: [125, 115], to: [310, 150], regions: ["west"] },
    { from: [310, 150], to: [515, 165], regions: ["west", "midwest"] },
    { from: [108, 325], to: [255, 330], regions: ["west"] },
    { from: [255, 330], to: [410, 340], regions: ["west"] },
    { from: [410, 340], to: [575, 325], regions: ["west", "midwest"] },
    { from: [215, 455], to: [455, 515], regions: ["west", "south"] },
    { from: [515, 165], to: [695, 250], regions: ["midwest"] },
    { from: [575, 325], to: [695, 250], regions: ["midwest"] },
    { from: [695, 250], to: [905, 255], regions: ["midwest", "northeast"] },
    { from: [905, 255], to: [1035, 195], regions: ["northeast"] },
    { from: [695, 250], to: [770, 395], regions: ["midwest", "south"] },
    { from: [575, 325], to: [570, 475], regions: ["midwest", "south"] },
    { from: [455, 515], to: [645, 515], regions: ["south"] },
    { from: [645, 515], to: [835, 480], regions: ["south"] },
    { from: [835, 480], to: [905, 315], regions: ["south", "northeast"] },
    { from: [905, 315], to: [905, 255], regions: ["northeast"] }
  ];
  var TURN_SCHEDULE = [
    { turn: 1, label: "Spring 1913", year: 1913, headline: "March 1913: Thousands march down Pennsylvania Avenue for suffrage!" },
    { turn: 2, label: "Autumn 1913", year: 1913, headline: "Illinois opens presidential suffrage\u2014momentum builds across the Midwest." },
    { turn: 3, label: "Spring 1914", year: 1914, headline: "Western organizers rally Montana and Nevada ahead of autumn ballots." },
    { turn: 4, label: "Autumn 1914", year: 1914, headline: "Parlor fundraisers and speaking tours spread across pivotal states." },
    { turn: 5, label: "Spring 1915", year: 1915, headline: "State delegations press Congress for a federal suffrage amendment." },
    { turn: 6, label: "Autumn 1915", year: 1915, headline: "East Coast campaigns intensify in New York, Pennsylvania, and Massachusetts." },
    { turn: 7, label: "Spring 1916", year: 1916, headline: "National conventions debate women\u2019s suffrage planks." },
    { turn: 8, label: "Autumn 1916", year: 1916, headline: "Western women voters prove decisive in national elections." },
    { turn: 9, label: "Spring 1917", year: 1917, headline: "Pickets gather outside the White House as wartime service expands." },
    { turn: 10, label: "Autumn 1917", year: 1917, headline: "New York voters consider full suffrage\u2014a turning point in the East!" },
    { turn: 11, label: "Spring 1918", year: 1918, headline: "House passes the Susan B. Anthony Amendment; Senate pressure mounts." },
    { turn: 12, label: "Autumn 1918", year: 1918, headline: "Midterm elections reshape key state legislatures for the coming vote." },
    { turn: 13, label: "Spring 1919", year: 1919, headline: "Special session approaches\u2014Congress nears the decisive federal vote!" },
    { turn: 14, label: "June 1919", year: 1919, headline: "Summer 1919: The race to secure 36 state legislatures accelerates!" },
    { turn: 15, label: "Aug 1919", year: 1919, headline: "Midwestern and Western legislatures convene special ratification sessions." },
    { turn: 16, label: "Oct 1919", year: 1919, headline: "Opposition groups mobilize well-funded counter-campaigns in swing states." },
    { turn: 17, label: "Dec 1919", year: 1919, headline: "Winter railway delays test campaign logistics across the heartland." },
    { turn: 18, label: "Feb 1920", year: 1920, headline: "1920 dawns! Over two dozen states have already weighed in." },
    { turn: 19, label: "Apr 1920", year: 1920, headline: "Border states become the decisive battleground for the 36th ribbon." },
    { turn: 20, label: "June 1920", year: 1920, headline: "Only a handful of legislatures remain before the August deadline!" },
    { turn: 21, label: "July 1920", year: 1920, headline: "Every vote counts\u2014lobbying coalitions converge on final holdouts." },
    { turn: 22, label: "Aug 1920", year: 1920, headline: "FINAL SEASON: August 1920! Secure the 36th state ratification now!" }
  ];
  var US_STATES = [
    // === WEST (11 states) ===
    {
      id: "WA",
      name: "Washington",
      region: "west",
      polygon: [[78, 72], [186, 80], [180, 152], [95, 148], [72, 118]],
      centroid: [132, 114],
      initialSupport: 84,
      earlySuffrage: true,
      difficulty: 0.85,
      neighbors: ["OR", "ID"],
      historicalNote: "Won full state suffrage in 1910."
    },
    {
      id: "OR",
      name: "Oregon",
      region: "west",
      polygon: [[74, 148], [180, 152], [174, 238], [62, 232]],
      centroid: [122, 194],
      initialSupport: 82,
      earlySuffrage: true,
      difficulty: 0.85,
      neighbors: ["WA", "ID", "NV", "CA"],
      historicalNote: "Won full state suffrage in 1912."
    },
    {
      id: "CA",
      name: "California",
      region: "west",
      polygon: [[62, 232], [134, 236], [132, 304], [184, 412], [150, 444], [102, 416], [68, 326]],
      centroid: [114, 336],
      initialSupport: 85,
      earlySuffrage: true,
      difficulty: 0.85,
      neighbors: ["OR", "NV", "AZ"],
      historicalNote: "Won full state suffrage in 1911."
    },
    {
      id: "ID",
      name: "Idaho",
      region: "west",
      polygon: [[186, 80], [218, 86], [224, 165], [268, 178], [264, 248], [174, 238]],
      centroid: [215, 196],
      initialSupport: 84,
      earlySuffrage: true,
      difficulty: 0.85,
      neighbors: ["WA", "OR", "MT", "WY", "UT", "NV"],
      historicalNote: "Won full state suffrage in 1896."
    },
    {
      id: "NV",
      name: "Nevada",
      region: "west",
      polygon: [[134, 236], [220, 244], [210, 386], [184, 412], [132, 304]],
      centroid: [176, 308],
      initialSupport: 64,
      earlySuffrage: false,
      difficulty: 0.9,
      neighbors: ["OR", "ID", "UT", "AZ", "CA"],
      historicalNote: "Won state suffrage in 1914."
    },
    {
      id: "MT",
      name: "Montana",
      region: "west",
      polygon: [[218, 86], [386, 98], [382, 192], [268, 184], [224, 165]],
      centroid: [305, 142],
      initialSupport: 66,
      earlySuffrage: false,
      difficulty: 0.9,
      neighbors: ["ID", "ND", "SD", "WY"],
      historicalNote: "Won state suffrage in 1914; elected first woman to Congress."
    },
    {
      id: "WY",
      name: "Wyoming",
      region: "west",
      polygon: [[268, 184], [382, 192], [378, 282], [264, 276]],
      centroid: [324, 234],
      initialSupport: 90,
      earlySuffrage: true,
      difficulty: 0.8,
      neighbors: ["MT", "SD", "NE", "CO", "UT", "ID"],
      historicalNote: "The Equality State\u2014first to grant women suffrage in 1869."
    },
    {
      id: "UT",
      name: "Utah",
      region: "west",
      polygon: [[220, 244], [264, 248], [264, 276], [306, 278], [300, 380], [210, 376]],
      centroid: [256, 326],
      initialSupport: 86,
      earlySuffrage: true,
      difficulty: 0.85,
      neighbors: ["ID", "WY", "CO", "AZ", "NV"],
      historicalNote: "Granted full women\u2019s suffrage in 1896."
    },
    {
      id: "CO",
      name: "Colorado",
      region: "west",
      polygon: [[306, 278], [418, 284], [414, 384], [300, 380]],
      centroid: [360, 332],
      initialSupport: 86,
      earlySuffrage: true,
      difficulty: 0.85,
      neighbors: ["WY", "NE", "KS", "OK", "NM", "UT"],
      historicalNote: "First state to enact suffrage by popular referendum in 1893."
    },
    {
      id: "AZ",
      name: "Arizona",
      region: "west",
      polygon: [[184, 412], [210, 376], [296, 380], [286, 494], [216, 488], [162, 448]],
      centroid: [238, 436],
      initialSupport: 80,
      earlySuffrage: true,
      difficulty: 0.9,
      neighbors: ["CA", "NV", "UT", "NM"],
      historicalNote: "Won full state suffrage in 1912 upon statehood."
    },
    {
      id: "NM",
      name: "New Mexico",
      region: "west",
      polygon: [[296, 380], [398, 384], [392, 498], [286, 494]],
      centroid: [344, 440],
      initialSupport: 50,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["AZ", "CO", "OK", "TX"],
      historicalNote: "Admitted in 1912; ratified the 19th Amendment in Feb 1920."
    },
    // === MIDWEST (12 states) ===
    {
      id: "ND",
      name: "North Dakota",
      region: "midwest",
      polygon: [[386, 98], [506, 102], [508, 174], [382, 170]],
      centroid: [446, 136],
      initialSupport: 54,
      earlySuffrage: false,
      difficulty: 0.95,
      neighbors: ["MT", "MN", "SD"],
      historicalNote: "Passed presidential suffrage in 1917."
    },
    {
      id: "SD",
      name: "South Dakota",
      region: "midwest",
      polygon: [[382, 170], [508, 174], [512, 244], [380, 240]],
      centroid: [446, 207],
      initialSupport: 58,
      earlySuffrage: false,
      difficulty: 0.95,
      neighbors: ["ND", "MN", "IA", "NE", "WY", "MT"],
      historicalNote: "Won full state suffrage in 1918."
    },
    {
      id: "NE",
      name: "Nebraska",
      region: "midwest",
      polygon: [[380, 240], [514, 244], [526, 314], [418, 312], [378, 282]],
      centroid: [454, 278],
      initialSupport: 54,
      earlySuffrage: false,
      difficulty: 0.95,
      neighbors: ["SD", "IA", "MO", "KS", "CO", "WY"],
      historicalNote: "Ratified the 19th Amendment unanimously in Aug 1919."
    },
    {
      id: "KS",
      name: "Kansas",
      region: "midwest",
      polygon: [[418, 312], [534, 314], [538, 386], [414, 384]],
      centroid: [476, 350],
      initialSupport: 82,
      earlySuffrage: true,
      difficulty: 0.85,
      neighbors: ["NE", "MO", "OK", "CO"],
      historicalNote: "Won full state suffrage in 1912."
    },
    {
      id: "MN",
      name: "Minnesota",
      region: "midwest",
      polygon: [[506, 102], [596, 114], [584, 180], [608, 228], [512, 228]],
      centroid: [552, 172],
      initialSupport: 56,
      earlySuffrage: false,
      difficulty: 0.95,
      neighbors: ["ND", "SD", "IA", "WI"],
      historicalNote: "Strong Midwest suffrage leagues; ratified Sept 1919."
    },
    {
      id: "IA",
      name: "Iowa",
      region: "midwest",
      polygon: [[512, 228], [612, 228], [622, 298], [526, 298]],
      centroid: [566, 263],
      initialSupport: 58,
      earlySuffrage: false,
      difficulty: 0.95,
      neighbors: ["MN", "WI", "IL", "MO", "NE", "SD"],
      historicalNote: "Early ratifier in July 1919."
    },
    {
      id: "MO",
      name: "Missouri",
      region: "midwest",
      polygon: [[526, 298], [622, 298], [648, 392], [538, 386]],
      centroid: [584, 344],
      initialSupport: 50,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["IA", "IL", "KY", "TN", "AR", "OK", "KS", "NE"],
      historicalNote: "Ratified in July 1919."
    },
    {
      id: "WI",
      name: "Wisconsin",
      region: "midwest",
      polygon: [[584, 146], [662, 160], [668, 236], [608, 236]],
      centroid: [628, 196],
      initialSupport: 64,
      earlySuffrage: false,
      difficulty: 0.9,
      neighbors: ["MN", "IA", "IL", "MI"],
      historicalNote: "First state to file ratification papers in June 1919!"
    },
    {
      id: "IL",
      name: "Illinois",
      region: "midwest",
      polygon: [[612, 236], [674, 236], [680, 356], [648, 372], [622, 298]],
      centroid: [648, 296],
      initialSupport: 66,
      earlySuffrage: false,
      difficulty: 0.9,
      neighbors: ["WI", "IN", "KY", "MO", "IA"],
      historicalNote: "First state east of the Mississippi to pass presidential suffrage (1913)."
    },
    {
      id: "MI",
      name: "Michigan",
      region: "midwest",
      polygon: [[676, 154], [744, 178], [752, 254], [686, 254], [680, 198]],
      centroid: [715, 214],
      initialSupport: 62,
      earlySuffrage: false,
      difficulty: 0.9,
      neighbors: ["WI", "IN", "OH"],
      historicalNote: "Won state suffrage in 1918; ratified June 10, 1919."
    },
    {
      id: "IN",
      name: "Indiana",
      region: "midwest",
      polygon: [[674, 254], [732, 254], [730, 346], [680, 352]],
      centroid: [704, 302],
      initialSupport: 52,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["MI", "OH", "KY", "IL"],
      historicalNote: "Ratified in January 1920."
    },
    {
      id: "OH",
      name: "Ohio",
      region: "midwest",
      polygon: [[732, 254], [806, 248], [804, 326], [730, 336]],
      centroid: [768, 290],
      initialSupport: 56,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["MI", "PA", "WV", "KY", "IN"],
      historicalNote: "Pivotal Midwest state; ratified June 1919."
    },
    // === SOUTH (16 states) ===
    {
      id: "OK",
      name: "Oklahoma",
      region: "south",
      polygon: [[400, 384], [540, 386], [544, 450], [446, 448], [444, 408], [398, 408]],
      centroid: [484, 418],
      initialSupport: 54,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["KS", "MO", "AR", "TX", "NM", "CO"],
      historicalNote: "Won full state suffrage in 1918."
    },
    {
      id: "TX",
      name: "Texas",
      region: "south",
      polygon: [[396, 408], [444, 408], [446, 448], [548, 454], [560, 536], [492, 622], [444, 578], [392, 502]],
      centroid: [478, 520],
      initialSupport: 48,
      earlySuffrage: false,
      difficulty: 1.05,
      neighbors: ["NM", "OK", "AR", "LA"],
      historicalNote: "First Southern state to ratify the 19th Amendment (June 1919)."
    },
    {
      id: "AR",
      name: "Arkansas",
      region: "south",
      polygon: [[540, 388], [634, 392], [618, 466], [546, 462]],
      centroid: [586, 428],
      initialSupport: 44,
      earlySuffrage: false,
      difficulty: 1.1,
      neighbors: ["MO", "TN", "MS", "LA", "TX", "OK"],
      historicalNote: "Granted primary suffrage in 1917; ratified July 1919."
    },
    {
      id: "LA",
      name: "Louisiana",
      region: "south",
      polygon: [[548, 462], [614, 466], [628, 524], [648, 548], [562, 546]],
      centroid: [588, 512],
      initialSupport: 26,
      earlySuffrage: false,
      difficulty: 1.3,
      neighbors: ["AR", "MS", "TX"],
      historicalNote: "Strong anti-suffrage opposition in the Deep South."
    },
    {
      id: "KY",
      name: "Kentucky",
      region: "south",
      polygon: [[662, 356], [776, 336], [790, 382], [656, 392]],
      centroid: [726, 368],
      initialSupport: 46,
      earlySuffrage: false,
      difficulty: 1.05,
      neighbors: ["IL", "IN", "OH", "WV", "VA", "TN", "MO"],
      historicalNote: "Ratified on January 6, 1920."
    },
    {
      id: "TN",
      name: "Tennessee",
      region: "south",
      polygon: [[640, 392], [796, 382], [774, 430], [630, 434]],
      centroid: [712, 410],
      initialSupport: 45,
      earlySuffrage: false,
      difficulty: 1.1,
      neighbors: ["KY", "VA", "NC", "GA", "AL", "MS", "AR", "MO"],
      historicalNote: "Historically became the decisive 36th state on August 18, 1920!"
    },
    {
      id: "MS",
      name: "Mississippi",
      region: "south",
      polygon: [[624, 434], [678, 434], [676, 534], [630, 524]],
      centroid: [652, 482],
      initialSupport: 24,
      earlySuffrage: false,
      difficulty: 1.35,
      neighbors: ["TN", "AL", "LA", "AR"],
      historicalNote: "Heavily contested Deep South legislature."
    },
    {
      id: "AL",
      name: "Alabama",
      region: "south",
      polygon: [[678, 434], [738, 432], [744, 526], [676, 532]],
      centroid: [708, 482],
      initialSupport: 26,
      earlySuffrage: false,
      difficulty: 1.3,
      neighbors: ["TN", "GA", "FL", "MS"],
      historicalNote: "Strong opposition coalition."
    },
    {
      id: "GA",
      name: "Georgia",
      region: "south",
      polygon: [[738, 432], [808, 430], [834, 514], [748, 520]],
      centroid: [782, 476],
      initialSupport: 25,
      earlySuffrage: false,
      difficulty: 1.35,
      neighbors: ["TN", "NC", "SC", "FL", "AL"],
      historicalNote: "First state to formally reject ratification in 1919."
    },
    {
      id: "FL",
      name: "Florida",
      region: "south",
      polygon: [[746, 520], [834, 514], [872, 624], [838, 634], [802, 554], [742, 540]],
      centroid: [824, 566],
      initialSupport: 32,
      earlySuffrage: false,
      difficulty: 1.25,
      neighbors: ["AL", "GA"],
      historicalNote: "Slow to convene on the federal amendment."
    },
    {
      id: "SC",
      name: "South Carolina",
      region: "south",
      polygon: [[796, 424], [866, 422], [834, 480], [802, 452]],
      centroid: [830, 446],
      initialSupport: 26,
      earlySuffrage: false,
      difficulty: 1.3,
      neighbors: ["NC", "GA"],
      historicalNote: "Strong anti-suffrage legislative bloc."
    },
    {
      id: "NC",
      name: "North Carolina",
      region: "south",
      polygon: [[774, 384], [912, 376], [892, 424], [774, 426]],
      centroid: [842, 402],
      initialSupport: 34,
      earlySuffrage: false,
      difficulty: 1.2,
      neighbors: ["VA", "TN", "GA", "SC"],
      historicalNote: "Narrowly tabled ratification in August 1920."
    },
    {
      id: "VA",
      name: "Virginia",
      region: "south",
      polygon: [[792, 342], [896, 326], [914, 376], [786, 384]],
      centroid: [854, 358],
      initialSupport: 32,
      earlySuffrage: false,
      difficulty: 1.25,
      neighbors: ["MD", "WV", "KY", "TN", "NC"],
      historicalNote: "Organized suffrage leagues faced stiff legislative resistance."
    },
    {
      id: "WV",
      name: "West Virginia",
      region: "south",
      polygon: [[804, 294], [848, 300], [836, 350], [790, 356], [786, 322]],
      centroid: [816, 326],
      initialSupport: 48,
      earlySuffrage: false,
      difficulty: 1.05,
      neighbors: ["OH", "PA", "MD", "VA", "KY"],
      historicalNote: "Dramatic March 1920 tie-breaking ratification!"
    },
    {
      id: "MD",
      name: "Maryland",
      region: "south",
      polygon: [[854, 294], [920, 292], [924, 326], [864, 326]],
      centroid: [888, 310],
      calloutPos: [988, 346],
      initialSupport: 36,
      earlySuffrage: false,
      difficulty: 1.2,
      neighbors: ["PA", "DE", "VA", "WV"],
      historicalNote: "Border state next to Washington, D.C."
    },
    {
      id: "DE",
      name: "Delaware",
      region: "south",
      polygon: [[920, 286], [944, 286], [948, 326], [922, 326]],
      centroid: [934, 306],
      calloutPos: [1018, 312],
      initialSupport: 40,
      earlySuffrage: false,
      difficulty: 1.15,
      neighbors: ["PA", "NJ", "MD"],
      historicalNote: "Fiercely fought battleground in spring 1920."
    },
    // === NORTHEAST (9 states) ===
    {
      id: "PA",
      name: "Pennsylvania",
      region: "northeast",
      polygon: [[806, 238], [918, 232], [922, 292], [804, 294]],
      centroid: [862, 264],
      initialSupport: 54,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["NY", "NJ", "DE", "MD", "WV", "OH"],
      historicalNote: "Ratified on June 24, 1919."
    },
    {
      id: "NJ",
      name: "New Jersey",
      region: "northeast",
      polygon: [[920, 234], [952, 234], [956, 288], [922, 288]],
      centroid: [938, 262],
      calloutPos: [1020, 274],
      initialSupport: 50,
      earlySuffrage: false,
      difficulty: 1.05,
      neighbors: ["NY", "PA", "DE"],
      historicalNote: "Ratified in February 1920."
    },
    {
      id: "NY",
      name: "New York",
      region: "northeast",
      polygon: [[834, 178], [938, 158], [956, 232], [824, 236]],
      centroid: [894, 202],
      initialSupport: 58,
      earlySuffrage: false,
      difficulty: 0.95,
      neighbors: ["VT", "MA", "CT", "NJ", "PA"],
      historicalNote: "Won full state suffrage in 1917\u2014crucial Eastern breakthrough!"
    },
    {
      id: "CT",
      name: "Connecticut",
      region: "northeast",
      polygon: [[956, 212], [1002, 206], [1004, 236], [956, 240]],
      centroid: [980, 224],
      calloutPos: [1052, 244],
      initialSupport: 46,
      earlySuffrage: false,
      difficulty: 1.1,
      neighbors: ["NY", "MA", "RI"],
      historicalNote: "Governor resisted calling a special session until late 1920."
    },
    {
      id: "RI",
      name: "Rhode Island",
      region: "northeast",
      polygon: [[1002, 204], [1026, 202], [1028, 232], [1004, 234]],
      centroid: [1014, 218],
      calloutPos: [1082, 216],
      initialSupport: 54,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["CT", "MA"],
      historicalNote: "Ratified in January 1920."
    },
    {
      id: "MA",
      name: "Massachusetts",
      region: "northeast",
      polygon: [[954, 182], [1032, 174], [1038, 204], [956, 212]],
      centroid: [994, 194],
      calloutPos: [1084, 184],
      initialSupport: 56,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["NY", "VT", "NH", "RI", "CT"],
      historicalNote: "Ratified on June 25, 1919."
    },
    {
      id: "VT",
      name: "Vermont",
      region: "northeast",
      polygon: [[938, 124], [976, 122], [978, 180], [946, 182]],
      centroid: [960, 152],
      initialSupport: 46,
      earlySuffrage: false,
      difficulty: 1.05,
      neighbors: ["NY", "NH", "MA"],
      historicalNote: "Debated special session throughout 1920."
    },
    {
      id: "NH",
      name: "New Hampshire",
      region: "northeast",
      polygon: [[976, 118], [1012, 122], [1018, 176], [978, 180]],
      centroid: [996, 150],
      initialSupport: 52,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["VT", "ME", "MA"],
      historicalNote: "Ratified in September 1919."
    },
    {
      id: "ME",
      name: "Maine",
      region: "northeast",
      polygon: [[1012, 62], [1068, 72], [1086, 122], [1034, 166], [1012, 122]],
      centroid: [1044, 114],
      initialSupport: 52,
      earlySuffrage: false,
      difficulty: 1,
      neighbors: ["NH"],
      historicalNote: "Ratified in November 1919."
    }
  ];
  var STATE_BY_ID = Object.fromEntries(
    US_STATES.map((s) => [s.id, s])
  );

  // src/state/campaignEngine.ts
  var RATIFY_THRESHOLD = 75;
  var TARGET_RATIFICATIONS = 36;
  var HIGH_SCORE_KEY = "march_ratification_high_score";
  var CampaignEngine = class extends eventemitter3_default {
    screen = "title";
    phase = "federal";
    turn = 1;
    maxTurns = TURN_SCHEDULE.length;
    federalPressure = 25;
    funds = 85;
    speakers = 3;
    flyers = 3;
    coalitions = 2;
    fundraisedThisTurn = false;
    delayedRegion = null;
    selectedStateId = null;
    decisiveStateName = null;
    won = false;
    score = 0;
    highScore = 0;
    lastHeadline = TURN_SCHEDULE[0].headline;
    lastHeadlineTone = "normal";
    states = {};
    rngSeed = 1913;
    simAccumulator = 0;
    constructor() {
      super();
      this.resetCampaign("title");
      void this.hydrateHighScore();
    }
    async hydrateHighScore() {
      const saved = await loadState(HIGH_SCORE_KEY, 0);
      if (Number.isFinite(saved) && saved > this.highScore) {
        this.highScore = saved;
        this.emitChange();
      }
    }
    nextRand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    resetCampaign(initialScreen = "playing") {
      this.screen = initialScreen;
      this.phase = "federal";
      this.turn = 1;
      this.federalPressure = 25;
      this.funds = 85;
      this.speakers = 3;
      this.flyers = 3;
      this.coalitions = 2;
      this.fundraisedThisTurn = false;
      this.delayedRegion = null;
      this.selectedStateId = null;
      this.decisiveStateName = null;
      this.won = false;
      this.score = 0;
      this.rngSeed = 1913 + Math.floor(Date.now() % 1e4);
      this.lastHeadline = TURN_SCHEDULE[0].headline;
      this.lastHeadlineTone = "normal";
      this.states = {};
      for (const def of US_STATES) {
        this.states[def.id] = {
          id: def.id,
          name: def.name,
          region: def.region,
          support: def.initialSupport,
          status: def.earlySuffrage ? "grassroots" : "uncommitted",
          oppositionActive: false,
          actedThisTurn: false,
          ratifiedTurn: null
        };
      }
      this.recomputeScore();
      this.emitChange();
    }
    startCampaign() {
      if (this.screen !== "playing") {
        this.resetCampaign("playing");
        this.selectState("IL");
      }
    }
    selectState(stateId) {
      if (stateId !== null && !this.states[stateId]) return;
      this.selectedStateId = stateId;
      this.emitChange();
    }
    getRatifiedCount() {
      let count = 0;
      for (const st of Object.values(this.states)) {
        if (st.status === "ratified") count++;
      }
      return count;
    }
    getGrassrootsCount() {
      let count = 0;
      for (const st of Object.values(this.states)) {
        if (st.status === "grassroots" || st.status === "ratified") count++;
      }
      return count;
    }
    getDateLabel(turnNumber = this.turn) {
      const idx = Math.max(0, Math.min(TURN_SCHEDULE.length - 1, turnNumber - 1));
      return TURN_SCHEDULE[idx].label;
    }
    getSpeakerCost(stateId) {
      const st = this.states[stateId];
      if (!st) return 15;
      return 15 + (this.delayedRegion === st.region ? 10 : 0);
    }
    getFlyerCost() {
      return 10;
    }
    getCoalitionCost(stateId) {
      const st = this.states[stateId];
      if (!st) return 25;
      return 25 + (this.delayedRegion === st.region ? 10 : 0);
    }
    getFundraiserGain() {
      const supportive = this.getGrassrootsCount();
      return 25 + Math.min(35, supportive * 2);
    }
    sendSpeaker(stateId) {
      if (this.screen !== "playing") return false;
      const st = this.states[stateId];
      const def = STATE_BY_ID[stateId];
      if (!st || !def || st.status === "ratified") return false;
      const cost = this.getSpeakerCost(stateId);
      if (this.funds < cost || this.speakers < 1) return false;
      this.funds -= cost;
      this.speakers -= 1;
      st.actedThisTurn = true;
      let gain = Math.round(22 / def.difficulty);
      if (st.oppositionActive) {
        gain = Math.max(8, Math.round(gain * 0.6));
      }
      st.support = Math.min(100, st.support + gain);
      for (const nId of def.neighbors) {
        const nb = this.states[nId];
        if (nb && nb.status !== "ratified") {
          nb.support = Math.min(100, nb.support + 2);
        }
      }
      if (this.phase === "federal") {
        this.addFederalPressure(5);
      }
      this.emit("floatingText", {
        stateId,
        text: `+${gain}% Support`,
        color: "#532675"
      });
      this.emit("sfx", "rally");
      this.setHeadline(
        `Speakers energized ${st.name} (+${gain}% legislative support).`,
        "normal"
      );
      this.evaluateStateProgression(stateId);
      this.recomputeScore();
      this.emitChange();
      return true;
    }
    printFlyers(stateId) {
      if (this.screen !== "playing") return false;
      const st = this.states[stateId];
      const def = STATE_BY_ID[stateId];
      if (!st || !def || st.status === "ratified") return false;
      const cost = this.getFlyerCost();
      if (this.funds < cost || this.flyers < 1) return false;
      this.funds -= cost;
      this.flyers -= 1;
      st.actedThisTurn = true;
      let gain = Math.round(14 / def.difficulty);
      if (st.oppositionActive) {
        gain = Math.max(6, Math.round(gain * 0.65));
      }
      st.support = Math.min(100, st.support + gain);
      if (this.phase === "federal") {
        this.addFederalPressure(4);
      }
      this.emit("floatingText", {
        stateId,
        text: `+${gain}% Flyers`,
        color: "#76449e"
      });
      this.emit("sfx", "flyer");
      this.setHeadline(
        `Local presses distributed suffrage flyers across ${st.name} (+${gain}%).`,
        "normal"
      );
      this.evaluateStateProgression(stateId);
      this.recomputeScore();
      this.emitChange();
      return true;
    }
    deployCoalition(stateId) {
      if (this.screen !== "playing") return false;
      const st = this.states[stateId];
      const def = STATE_BY_ID[stateId];
      if (!st || !def || st.status === "ratified") return false;
      const cost = this.getCoalitionCost(stateId);
      if (this.funds < cost || this.coalitions < 1) return false;
      this.funds -= cost;
      this.coalitions -= 1;
      st.actedThisTurn = true;
      const clearedOpp = st.oppositionActive;
      st.oppositionActive = false;
      const gain = Math.round(26 / def.difficulty);
      st.support = Math.min(100, st.support + gain);
      if (this.phase === "federal") {
        this.addFederalPressure(8);
      }
      this.emit("floatingText", {
        stateId,
        text: clearedOpp ? `Opposition Cleared! +${gain}%` : `+${gain}% Coalition`,
        color: "#b87c14"
      });
      this.emit("sfx", "gavel");
      this.setHeadline(
        clearedOpp ? `Lobbying coalition broke opposition in ${st.name} (+${gain}% support)!` : `Lobbying coalition rallied legislators in ${st.name} (+${gain}% support).`,
        clearedOpp ? "celebrate" : "normal"
      );
      this.evaluateStateProgression(stateId, true);
      this.recomputeScore();
      this.emitChange();
      return true;
    }
    hostParlorFundraiser() {
      if (this.screen !== "playing" || this.fundraisedThisTurn) return false;
      const gain = this.getFundraiserGain();
      this.funds += gain;
      this.fundraisedThisTurn = true;
      this.emit("sfx", "rally");
      this.setHeadline(
        `Ticketed parlor rallies & suffragist teas raised +$${gain} in campaign funds!`,
        "celebrate"
      );
      this.emitChange();
      return true;
    }
    runNationalPush() {
      if (this.screen !== "playing") return false;
      if (this.phase === "federal") {
        if (this.funds < 20 || this.coalitions < 1) return false;
        this.funds -= 20;
        this.coalitions -= 1;
        this.addFederalPressure(20);
        this.emit("sfx", "rally");
        if (this.phase === "federal") {
          this.setHeadline(
            `National Suffrage Parade & Washington lobbying raised Congressional pressure to ${this.federalPressure}%!`,
            "celebrate"
          );
        }
        this.recomputeScore();
        this.emitChange();
        return true;
      }
      if (this.funds < 25 || this.flyers < 1) return false;
      this.funds -= 25;
      this.flyers -= 1;
      const candidates = Object.values(this.states).filter((s) => s.status !== "ratified").sort((a, b) => b.support - a.support).slice(0, 3);
      const names = [];
      for (const st of candidates) {
        st.support = Math.min(100, st.support + 9);
        names.push(st.id);
        this.emit("floatingText", {
          stateId: st.id,
          text: "+9% Press Blitz",
          color: "#532675"
        });
        this.evaluateStateProgression(st.id);
      }
      this.emit("sfx", "flyer");
      if (this.screen === "playing") {
        this.setHeadline(
          `National Press Blitz boosted support in ${names.join(", ")} (+9% each)!`,
          "celebrate"
        );
      }
      this.recomputeScore();
      this.emitChange();
      return true;
    }
    addFederalPressure(amount) {
      if (this.phase !== "federal") return;
      this.federalPressure = Math.min(100, this.federalPressure + amount);
      if (this.federalPressure >= 100) {
        this.unlockRatificationPhase();
      }
    }
    unlockRatificationPhase() {
      if (this.phase === "ratification") return;
      this.phase = "ratification";
      this.federalPressure = 100;
      this.emit("congressPassed");
      this.emit("sfx", "victory");
      const autoRatified = [];
      for (const st of Object.values(this.states)) {
        if (st.support >= RATIFY_THRESHOLD && st.status !== "ratified") {
          this.ratifyState(st.id, false);
          autoRatified.push(st.id);
          if (this.screen === "gameover") break;
        }
      }
      if (this.screen === "playing") {
        this.setHeadline(
          `CONGRESS PASSES THE 19TH AMENDMENT! ${autoRatified.length} stronghold states immediately ratified\u2014secure 36 total!`,
          "celebrate"
        );
      }
    }
    evaluateStateProgression(stateId, coalitionPush = false) {
      const st = this.states[stateId];
      if (!st || st.status === "ratified") return;
      if (this.phase === "federal") {
        if (st.status === "uncommitted" && st.support >= 72) {
          st.status = "grassroots";
          this.addFederalPressure(6);
          this.emit("sfx", "ribbon");
          this.emit("floatingText", {
            stateId,
            text: "Grassroots Win! +6% Congress",
            color: "#c8942d"
          });
          if (this.phase === "federal") {
            this.setHeadline(
              `${st.name} achieved a Grassroots Suffrage Victory! (+6% Congressional Pressure)`,
              "celebrate"
            );
          }
        }
      } else {
        const threshold = coalitionPush ? RATIFY_THRESHOLD - 5 : RATIFY_THRESHOLD;
        if (st.support >= threshold) {
          this.ratifyState(stateId, true);
        }
      }
    }
    ratifyState(stateId, announceSingle) {
      const st = this.states[stateId];
      if (!st || st.status === "ratified") return;
      st.status = "ratified";
      st.oppositionActive = false;
      st.support = Math.max(st.support, 100);
      st.ratifiedTurn = this.turn;
      this.emit("ribbonPinned", stateId);
      if (announceSingle) {
        this.emit("sfx", "ribbon");
      }
      const total = this.getRatifiedCount();
      if (total >= TARGET_RATIFICATIONS && this.screen === "playing") {
        this.decisiveStateName = st.name;
        this.won = true;
        this.screen = "gameover";
        this.recomputeScore();
        void this.persistHighScore();
        this.setHeadline(
          `VICTORY! ${st.name} is the decisive 36th state\u2014the 19th Amendment is now law!`,
          "celebrate"
        );
        this.emit("sfx", "victory");
        this.emit("campaignEnded", { won: true, decisiveState: st.name });
        return;
      }
      if (announceSingle) {
        this.setHeadline(
          `${st.name} RATIFIED the 19th Amendment! (${total} / ${TARGET_RATIFICATIONS} states pinned)`,
          "celebrate"
        );
      }
    }
    advanceTurn() {
      if (this.screen !== "playing") return;
      if (this.turn >= this.maxTurns) {
        this.won = false;
        this.screen = "gameover";
        this.recomputeScore();
        void this.persistHighScore();
        this.setHeadline(
          `August 1920 passed with ${this.getRatifiedCount()} / ${TARGET_RATIFICATIONS} states ratified.`,
          "warn"
        );
        this.emit("sfx", "gavel");
        this.emit("campaignEnded", { won: false, decisiveState: null });
        this.emitChange();
        return;
      }
      this.turn += 1;
      this.fundraisedThisTurn = false;
      const grassrootsBonus = Math.floor(this.getGrassrootsCount() / 6);
      const passiveFunds = 24 + grassrootsBonus * 5;
      this.funds += passiveFunds;
      this.speakers = this.phase === "ratification" ? 4 : 3;
      this.flyers = this.phase === "ratification" ? 4 : 3;
      this.coalitions = this.phase === "ratification" ? 3 : 2;
      for (const st of Object.values(this.states)) {
        st.actedThisTurn = false;
      }
      if (this.phase === "federal" && this.turn >= 14 && this.federalPressure >= 80) {
        this.unlockRatificationPhase();
      } else if (this.phase === "federal") {
        const momentum = Math.min(8, Math.floor(this.getGrassrootsCount() / 3));
        if (momentum > 0) {
          this.addFederalPressure(momentum);
        }
      }
      if (this.phase === "ratification" && this.screen === "playing") {
        for (const st of Object.values(this.states)) {
          if (st.status !== "ratified" && st.support >= RATIFY_THRESHOLD) {
            this.ratifyState(st.id, false);
            if (this.screen === "gameover") {
              this.emitChange();
              return;
            }
          }
        }
      }
      this.delayedRegion = null;
      let eventMsg = TURN_SCHEDULE[this.turn - 1]?.headline ?? "";
      let tone = "normal";
      if (this.turn >= 3 && this.nextRand() < 0.42) {
        const regions = ["west", "midwest", "south", "northeast"];
        this.delayedRegion = regions[Math.floor(this.nextRand() * regions.length)];
        this.emit("railDelay", this.delayedRegion);
        this.emit("sfx", "train");
        eventMsg = `Railway Delay in the ${REGION_NAMES[this.delayedRegion]}! Speaker & Coalition travel costs +$10 there.`;
        tone = "warn";
      }
      if (this.turn >= 2) {
        const strikeCount = this.phase === "ratification" && this.turn >= 15 ? 2 : 1;
        const targets = Object.values(this.states).filter((s) => s.status !== "ratified" && s.support >= 38 && s.support < 86).sort((a, b) => b.support - a.support);
        const struckNames = [];
        for (let i = 0; i < strikeCount && targets.length > 0; i++) {
          const poolSize = Math.min(6, targets.length);
          const pickIdx = Math.floor(this.nextRand() * poolSize);
          const target = targets.splice(pickIdx, 1)[0];
          if (!target) continue;
          const drop = this.phase === "ratification" ? 10 : 8;
          target.support = Math.max(15, target.support - drop);
          target.oppositionActive = true;
          struckNames.push(target.name);
          this.emit("oppositionStrike", target.id);
          this.emit("floatingText", {
            stateId: target.id,
            text: `Opposition -${drop}%`,
            color: "#a82834"
          });
        }
        if (struckNames.length > 0) {
          this.emit("sfx", "gavel");
          if (tone !== "warn") {
            eventMsg = `Opposition counter-campaign struck ${struckNames.join(" & ")}! Deploy a Coalition to clear it.`;
            tone = "warn";
          }
        }
      }
      this.setHeadline(eventMsg, tone);
      this.recomputeScore();
      this.emitChange();
    }
    sim(seconds) {
      this.simAccumulator += seconds;
      if (this.simAccumulator >= 10 && this.screen === "playing") {
        this.simAccumulator -= 10;
      }
    }
    recomputeScore() {
      const ratified = this.getRatifiedCount();
      const grassroots = this.getGrassrootsCount();
      const turnsSaved = this.won ? (this.maxTurns - this.turn) * 150 : 0;
      this.score = ratified * 200 + grassroots * 40 + this.federalPressure * 5 + Math.floor(this.funds) + turnsSaved;
      if (this.score > this.highScore) {
        this.highScore = this.score;
      }
    }
    async persistHighScore() {
      await saveState(HIGH_SCORE_KEY, this.highScore);
    }
    setHeadline(text, tone) {
      this.lastHeadline = text;
      this.lastHeadlineTone = tone;
    }
    getSnapshot() {
      return {
        screen: this.screen,
        phase: this.phase,
        turn: this.turn,
        maxTurns: this.maxTurns,
        dateLabel: this.getDateLabel(),
        federalPressure: this.federalPressure,
        ratifiedCount: this.getRatifiedCount(),
        targetRatifications: TARGET_RATIFICATIONS,
        funds: this.funds,
        speakers: this.speakers,
        flyers: this.flyers,
        coalitions: this.coalitions,
        fundraisedThisTurn: this.fundraisedThisTurn,
        delayedRegion: this.delayedRegion,
        selectedStateId: this.selectedStateId,
        decisiveStateName: this.decisiveStateName,
        won: this.won,
        score: this.score,
        highScore: this.highScore,
        lastHeadline: this.lastHeadline,
        lastHeadlineTone: this.lastHeadlineTone
      };
    }
    emitChange() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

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

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.75,
        muteStorageKey: "march_ratification_muted",
        defaultSfxMinGapMs: 50
      });
    }
    async initAndUnlock() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/bgm_suffrage_march.mp3",
          ribbon: "assets/audio/sfx_ribbon_pin.wav",
          gavel: "assets/audio/sfx_gavel.wav",
          train: "assets/audio/sfx_train_whistle.wav",
          rally: "assets/audio/sfx_rally_applause.wav",
          flyer: "assets/audio/sfx_paper_flyer.wav",
          click: "assets/audio/sfx_ui_click.wav",
          victory: "assets/audio/sfx_victory_fanfare.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    playClick() {
      this.audio.playSfx("click", { volume: 0.45, jitter: 0.05 });
    }
    playRibbonPin() {
      this.audio.playSfx("ribbon", { volume: 0.85, jitter: 0.04 });
    }
    playGavel() {
      this.audio.playSfx("gavel", { volume: 0.72, jitter: 0.05 });
    }
    playTrainWhistle() {
      this.audio.playSfx("train", { volume: 0.65 });
    }
    playRally() {
      this.audio.playSfx("rally", { volume: 0.72, jitter: 0.03 });
    }
    playFlyer() {
      this.audio.playSfx("flyer", { volume: 0.65, jitter: 0.08 });
    }
    playVictory() {
      this.audio.playSfx("victory", { volume: 0.9 });
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    engine;
    sound;
    onResetCamera;
    // DOM elements
    topHud = document.getElementById("top-hud");
    bottomHud = document.getElementById("bottom-hud");
    eventBannerWrap = document.getElementById("event-banner-wrap");
    eventBanner = document.getElementById("event-banner");
    titleOverlay = document.getElementById("title-overlay");
    endModal = document.getElementById("end-modal");
    stateDossier = document.getElementById("state-dossier");
    btnStart = document.getElementById("btn-start-game");
    btnReplay = document.getElementById("btn-replay");
    btnMute = document.getElementById("btn-mute");
    btnResetView = document.getElementById("btn-reset-view");
    btnCloseDossier = document.getElementById("btn-close-dossier");
    btnFundraise = document.getElementById("btn-fundraise");
    btnNationalPush = document.getElementById("btn-national-push");
    btnAdvanceTurn = document.getElementById("btn-advance-turn");
    btnActSpeaker = document.getElementById("btn-act-speaker");
    btnActFlyer = document.getElementById("btn-act-flyer");
    btnActCoalition = document.getElementById("btn-act-coalition");
    constructor(engine, sound, onResetCamera) {
      this.engine = engine;
      this.sound = sound;
      this.onResetCamera = onResetCamera;
      this.bindEvents();
      this.engine.on("stateChanged", (snap) => this.render(snap));
      this.engine.on("sfx", (key) => this.handleSfx(key));
    }
    markSceneReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Campaign";
      this.render(this.engine.getSnapshot());
    }
    handleSfx(key) {
      switch (key) {
        case "ribbon":
          this.sound.playRibbonPin();
          break;
        case "gavel":
          this.sound.playGavel();
          break;
        case "train":
          this.sound.playTrainWhistle();
          break;
        case "rally":
          this.sound.playRally();
          break;
        case "flyer":
          this.sound.playFlyer();
          break;
        case "victory":
          this.sound.playVictory();
          break;
        default:
          this.sound.playClick();
      }
    }
    bindEvents() {
      const startAction = () => {
        if (this.btnStart.disabled) return;
        this.engine.startCampaign();
        void this.sound.initAndUnlock().then(() => {
          this.sound.playClick();
        });
      };
      this.btnStart.addEventListener("click", () => {
        startAction();
      });
      this.titleOverlay.addEventListener("click", (ev) => {
        if (ev.target === this.titleOverlay && !this.btnStart.disabled) {
          startAction();
        }
      });
      this.btnReplay.addEventListener("click", () => {
        this.sound.playClick();
        this.engine.resetCampaign("playing");
        this.engine.selectState("IL");
        this.onResetCamera();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.sound.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnResetView.addEventListener("click", () => {
        this.sound.playClick();
        this.onResetCamera();
      });
      this.btnCloseDossier.addEventListener("click", () => {
        this.sound.playClick();
        this.engine.selectState(null);
      });
      this.btnActSpeaker.addEventListener("click", () => {
        if (this.engine.selectedStateId) {
          this.engine.sendSpeaker(this.engine.selectedStateId);
        }
      });
      this.btnActFlyer.addEventListener("click", () => {
        if (this.engine.selectedStateId) {
          this.engine.printFlyers(this.engine.selectedStateId);
        }
      });
      this.btnActCoalition.addEventListener("click", () => {
        if (this.engine.selectedStateId) {
          this.engine.deployCoalition(this.engine.selectedStateId);
        }
      });
      this.btnFundraise.addEventListener("click", () => {
        this.engine.hostParlorFundraiser();
      });
      this.btnNationalPush.addEventListener("click", () => {
        this.engine.runNationalPush();
      });
      this.btnAdvanceTurn.addEventListener("click", () => {
        this.sound.playClick();
        this.engine.advanceTurn();
      });
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      const isTitle = snap.screen === "title";
      const isOver = snap.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.topHud.classList.toggle("hidden", isTitle);
      this.bottomHud.classList.toggle("hidden", !isPlaying);
      this.eventBannerWrap.classList.toggle("hidden", !isPlaying);
      this.endModal.classList.toggle("hidden", !isOver);
      const elDate = document.getElementById("hud-date");
      const elTurn = document.getElementById("hud-turn");
      elDate.textContent = snap.dateLabel;
      elTurn.textContent = `Turn ${snap.turn}/${snap.maxTurns} \u2022 ${snap.phase === "federal" ? "Phase I: Congress" : "Phase II: Ratification"}`;
      const elFedVal = document.getElementById("hud-federal-val");
      const elFedBar = document.getElementById("hud-federal-bar");
      elFedVal.textContent = snap.phase === "ratification" ? "PASSED \u2713" : `${snap.federalPressure}%`;
      elFedBar.style.width = `${snap.federalPressure}%`;
      const elRatVal = document.getElementById("hud-ratified-val");
      const elRatBar = document.getElementById("hud-ratified-bar");
      elRatVal.textContent = `${snap.ratifiedCount} / ${snap.targetRatifications}`;
      elRatBar.style.width = `${Math.min(100, snap.ratifiedCount / snap.targetRatifications * 100)}%`;
      document.getElementById("hud-funds").textContent = `$${snap.funds}`;
      document.getElementById("hud-speakers").textContent = `${snap.speakers}`;
      document.getElementById("hud-flyers").textContent = `${snap.flyers}`;
      document.getElementById("hud-coalitions").textContent = `${snap.coalitions}`;
      this.eventBanner.textContent = snap.lastHeadline;
      this.eventBanner.classList.remove("warn", "celebrate");
      if (snap.lastHeadlineTone === "warn") this.eventBanner.classList.add("warn");
      if (snap.lastHeadlineTone === "celebrate") this.eventBanner.classList.add("celebrate");
      document.getElementById("fundraise-gain").textContent = `+$${this.engine.getFundraiserGain()}`;
      this.btnFundraise.disabled = snap.fundraisedThisTurn;
      const lblNat = document.getElementById("lbl-national-push");
      const costNat = document.getElementById("cost-national-push");
      if (snap.phase === "federal") {
        lblNat.textContent = "Lobby Congress (+20%)";
        costNat.textContent = "$20 \u2022 1 Coa";
        this.btnNationalPush.disabled = snap.funds < 20 || snap.coalitions < 1;
      } else {
        lblNat.textContent = "Press Blitz (3 States)";
        costNat.textContent = "$25 \u2022 1 Fly";
        this.btnNationalPush.disabled = snap.funds < 25 || snap.flyers < 1;
      }
      const nextDate = snap.turn < snap.maxTurns ? `Next: ${this.engine.getDateLabel(snap.turn + 1)} \u2192` : "Final Tally \u2192";
      this.btnAdvanceTurn.textContent = nextDate;
      if (isPlaying && snap.selectedStateId && this.engine.states[snap.selectedStateId]) {
        this.stateDossier.classList.remove("hidden");
        this.renderDossier(snap.selectedStateId, snap);
      } else {
        this.stateDossier.classList.add("hidden");
      }
      if (isOver) {
        const emblem = document.getElementById("end-emblem");
        const title = document.getElementById("end-title");
        const sub = document.getElementById("end-subtitle");
        const msg = document.getElementById("end-message");
        if (snap.won) {
          emblem.src = "assets/sprites/suffrage_ribbon.png";
          title.textContent = "19th Amendment Ratified!";
          sub.textContent = `${snap.decisiveStateName ?? "36th State"} \u2014 The Perfect 36!`;
          msg.textContent = `Historic victory in ${snap.dateLabel}! With ${snap.decisiveStateName ?? "the 36th state"} pinning the decisive purple, white, and gold ribbon, women\u2019s suffrage is enshrined in the U.S. Constitution.`;
        } else {
          emblem.src = "assets/sprites/opposition_icon.png";
          title.textContent = "Ratification Stalled";
          sub.textContent = "August 1920 Deadline Reached";
          msg.textContent = `Your campaign rallied ${snap.ratifiedCount} of 36 required states by August 1920. Regroup your speakers, fundraisers, and lobbying coalitions to carry the 19th Amendment across the finish line!`;
        }
        document.getElementById("end-stat-ratified").textContent = `${snap.ratifiedCount} / 36`;
        document.getElementById("end-stat-date").textContent = snap.dateLabel;
        document.getElementById("end-stat-score").textContent = `${snap.score}`;
      }
    }
    renderDossier(stateId, snap) {
      const st = this.engine.states[stateId];
      const def = STATE_BY_ID[stateId];
      if (!st || !def) return;
      document.getElementById("dossier-name").textContent = st.name;
      document.getElementById("dossier-region").textContent = `${REGION_NAMES[st.region]} \u2022 ${def.historicalNote}`;
      const statusChip = document.getElementById("dossier-status");
      statusChip.className = "status-chip";
      if (st.status === "ratified") {
        statusChip.classList.add("ratified");
        statusChip.textContent = "\u2605 Ratified (Ribbon Pinned)";
      } else if (st.oppositionActive) {
        statusChip.classList.add("contested");
        statusChip.textContent = "Contested by Opposition";
      } else if (st.status === "grassroots") {
        statusChip.classList.add("grassroots");
        statusChip.textContent = "Grassroots Suffrage Won";
      } else {
        statusChip.classList.add("uncommitted");
        statusChip.textContent = "Uncommitted Legislature";
      }
      const supportVal = document.getElementById("dossier-support-val");
      const supportBar = document.getElementById("dossier-support-bar");
      supportVal.textContent = st.status === "ratified" ? "RATIFIED" : `${st.support}% / ${RATIFY_THRESHOLD}%`;
      supportBar.style.width = `${st.support}%`;
      supportBar.classList.toggle("ready", st.support >= RATIFY_THRESHOLD || st.status === "ratified");
      const oppNote = document.getElementById("dossier-opp-note");
      const railNote = document.getElementById("dossier-rail-note");
      oppNote.classList.toggle("hidden", !st.oppositionActive);
      railNote.classList.toggle("hidden", snap.delayedRegion !== st.region);
      const spkCost = this.engine.getSpeakerCost(stateId);
      const flyCost = this.engine.getFlyerCost();
      const coaCost = this.engine.getCoalitionCost(stateId);
      document.getElementById("cost-speaker").textContent = `$${spkCost} \u2022 1 Spk`;
      document.getElementById("cost-flyer").textContent = `$${flyCost} \u2022 1 Fly`;
      document.getElementById("cost-coalition").textContent = `$${coaCost} \u2022 1 Coa`;
      const lblCoa = document.getElementById("lbl-act-coalition");
      if (st.oppositionActive) {
        lblCoa.innerHTML = 'Counter &amp; Lobby <small style="font-weight:400">(+26%)</small>';
      } else if (snap.phase === "ratification" && st.support >= RATIFY_THRESHOLD - 26) {
        lblCoa.innerHTML = 'Coalition Vote <small style="font-weight:400">(Ratify!)</small>';
      } else {
        lblCoa.innerHTML = 'Lobby Coalition <small style="font-weight:400">(+26%)</small>';
      }
      const locked = st.status === "ratified";
      this.btnActSpeaker.disabled = locked || snap.funds < spkCost || snap.speakers < 1;
      this.btnActFlyer.disabled = locked || snap.funds < flyCost || snap.flyers < 1;
      this.btnActCoalition.disabled = locked || snap.funds < coaCost || snap.coalitions < 1;
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    engine;
    soundMgr;
    onSceneReady;
    bgImage;
    mapGraphics;
    railGraphics;
    highlightGraphics;
    compassSprite;
    capitolSprite;
    railDelayBadge;
    railDelayTween;
    stateVisuals = {};
    hoveredStateId = null;
    // Camera pan/zoom state
    isDragging = false;
    dragMoved = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartScrollX = 0;
    camStartScrollY = 0;
    baseZoom = 1;
    // Bound listener cleanup references
    boundOnStateChanged;
    boundOnRibbonPinned;
    boundOnFloatingText;
    boundOnCongressPassed;
    boundOnResize;
    constructor() {
      super({ key: "MapScene" });
    }
    bindExternal(engine, soundMgr, onSceneReady) {
      this.engine = engine;
      this.soundMgr = soundMgr;
      this.onSceneReady = onSceneReady;
    }
    preload() {
      this.load.image("parchment_desk", "assets/backgrounds/parchment_desk.png");
      this.load.image("suffrage_ribbon", "assets/sprites/suffrage_ribbon.png");
      this.load.image("opposition_icon", "assets/sprites/opposition_icon.png");
      this.load.image("rail_delay_icon", "assets/sprites/rail_delay_icon.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
      this.load.image("capitol_emblem", "assets/sprites/capitol_emblem.png");
    }
    create() {
      this.stateVisuals = {};
      this.hoveredStateId = null;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartScrollX = 0;
      this.camStartScrollY = 0;
      this.floatStackCount = {};
      if (!this.textures.exists("spark_dot")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 1);
        g.fillCircle(6, 6, 6);
        g.generateTexture("spark_dot", 12, 12);
        g.destroy();
      }
      this.bgImage = this.add.image(MAP_WIDTH * 0.5, MAP_HEIGHT * 0.5, "parchment_desk").setDepth(0);
      this.bgImage.setDisplaySize(MAP_WIDTH * 1.38, MAP_HEIGHT * 1.48);
      this.compassSprite = this.add.image(118, 560, "compass_rose").setScale(0.42).setAlpha(0.82).setDepth(2);
      this.capitolSprite = this.add.image(1098, 495, "capitol_emblem").setScale(0.36).setAlpha(0.88).setDepth(2);
      this.mapGraphics = this.add.graphics().setDepth(5);
      this.railGraphics = this.add.graphics().setDepth(6);
      this.highlightGraphics = this.add.graphics().setDepth(7);
      for (const def of US_STATES) {
        const flatPts = def.polygon.flatMap(([x, y]) => [x, y]);
        const poly = new import_phaser.default.Geom.Polygon(flatPts);
        const labelPos = def.calloutPos ?? def.centroid;
        const label = this.add.text(labelPos[0], labelPos[1], def.id, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: def.calloutPos ? "13px" : "15px",
          fontStyle: "bold",
          color: "#2a1829",
          stroke: "#faf2df",
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(12);
        const ribbonAnchor = def.calloutPos ?? def.centroid;
        const ribbon = this.add.image(ribbonAnchor[0], ribbonAnchor[1] - 4, "suffrage_ribbon").setScale(def.calloutPos ? 0.13 : 0.17).setDepth(14).setVisible(false);
        const oppBadge = this.add.image(ribbonAnchor[0] + 14, ribbonAnchor[1] - 12, "opposition_icon").setScale(0.13).setDepth(15).setVisible(false);
        const calloutRect = def.calloutPos ? new import_phaser.default.Geom.Rectangle(def.calloutPos[0] - 20, def.calloutPos[1] - 11, 40, 22) : void 0;
        this.stateVisuals[def.id] = {
          def,
          poly,
          label,
          ribbon,
          oppBadge,
          calloutRect
        };
      }
      this.railDelayBadge = this.add.image(REGION_HUBS.midwest[0], REGION_HUBS.midwest[1], "rail_delay_icon").setScale(0.24).setDepth(16).setVisible(false);
      this.setupInput();
      this.setupKeyboard();
      this.fitMapToViewport();
      this.boundOnStateChanged = (snap) => this.syncFromEngine(snap);
      this.boundOnRibbonPinned = (stateId) => this.playRibbonPinAnimation(stateId);
      this.boundOnFloatingText = (ev) => this.spawnFloatingFeedback(ev);
      this.boundOnCongressPassed = () => this.playCongressCelebration();
      this.boundOnResize = () => this.fitMapToViewport();
      this.engine.on("stateChanged", this.boundOnStateChanged);
      this.engine.on("ribbonPinned", this.boundOnRibbonPinned);
      this.engine.on("floatingText", this.boundOnFloatingText);
      this.engine.on("congressPassed", this.boundOnCongressPassed);
      this.scale.on("resize", this.boundOnResize);
      this.events.once("shutdown", () => {
        this.engine.off("stateChanged", this.boundOnStateChanged);
        this.engine.off("ribbonPinned", this.boundOnRibbonPinned);
        this.engine.off("floatingText", this.boundOnFloatingText);
        this.engine.off("congressPassed", this.boundOnCongressPassed);
        this.scale.off("resize", this.boundOnResize);
      });
      this.syncFromEngine(this.engine.getSnapshot());
      this.onSceneReady?.();
    }
    fitMapToViewport() {
      const cam = this.cameras?.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const topReserve = vh < 460 ? 52 : 92;
      const bottomReserve = vh < 460 ? 50 : 72;
      const rightReserve = vw > 920 ? 300 : vw > 640 ? 255 : 24;
      const usableW = Math.max(300, vw - rightReserve);
      const usableH = Math.max(220, vh - topReserve - bottomReserve);
      const zoomX = usableW / (MAP_WIDTH * 0.96);
      const zoomY = usableH / (MAP_HEIGHT * 0.92);
      this.baseZoom = import_phaser.default.Math.Clamp(Math.min(zoomX, zoomY), 0.4, 1.5);
      cam.setZoom(this.baseZoom);
      const horizontalShiftWorld = rightReserve * 0.48 / this.baseZoom;
      const centerX = MAP_WIDTH * 0.49 + horizontalShiftWorld;
      const centerY = MAP_HEIGHT * 0.5 + (bottomReserve - topReserve) * 0.14;
      cam.centerOn(centerX, centerY);
    }
    setupInput() {
      this.input.on("pointerdown", (pointer) => {
        if (this.engine.screen !== "playing") return;
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartScrollX = this.cameras.main.scrollX;
        this.camStartScrollY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (this.engine.screen !== "playing") return;
        const cam = this.cameras.main;
        if (this.isDragging && pointer.isDown) {
          const dx = pointer.x - this.dragStartX;
          const dy = pointer.y - this.dragStartY;
          if (Math.hypot(dx, dy) > 8) {
            this.dragMoved = true;
            cam.scrollX = import_phaser.default.Math.Clamp(
              this.camStartScrollX - dx / cam.zoom,
              -260,
              MAP_WIDTH - 240
            );
            cam.scrollY = import_phaser.default.Math.Clamp(
              this.camStartScrollY - dy / cam.zoom,
              -180,
              MAP_HEIGHT - 160
            );
          }
          return;
        }
        const hit = this.pickStateAt(pointer.worldX, pointer.worldY);
        if (hit !== this.hoveredStateId) {
          this.hoveredStateId = hit;
          this.input.setDefaultCursor(hit ? "pointer" : "default");
          this.redrawHighlights();
        }
      });
      this.input.on("pointerup", (pointer) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        if (this.dragMoved || this.engine.screen !== "playing") return;
        const hit = this.pickStateAt(pointer.worldX, pointer.worldY);
        if (hit) {
          this.soundMgr.playClick();
          this.engine.selectState(hit);
        }
      });
      this.input.on(
        "wheel",
        (_pointer, _gos, _dx, dy) => {
          if (this.engine.screen !== "playing") return;
          const cam = this.cameras.main;
          const factor = dy > 0 ? 0.92 : 1.09;
          const nextZoom = import_phaser.default.Math.Clamp(
            cam.zoom * factor,
            this.baseZoom * 0.85,
            this.baseZoom * 2.2
          );
          cam.setZoom(nextZoom);
        }
      );
    }
    setupKeyboard() {
      this.input.keyboard?.on("keydown", (ev) => {
        if (this.engine.screen === "title" && (ev.code === "Space" || ev.code === "Enter")) {
          void this.soundMgr.initAndUnlock();
          this.engine.startCampaign();
          return;
        }
        if (this.engine.screen !== "playing") return;
        const sel = this.engine.selectedStateId;
        if (ev.key === "1" && sel) this.engine.sendSpeaker(sel);
        else if (ev.key === "2" && sel) this.engine.printFlyers(sel);
        else if (ev.key === "3" && sel) this.engine.deployCoalition(sel);
        else if (ev.key === "f" || ev.key === "F") this.engine.hostParlorFundraiser();
        else if (ev.key === "e" || ev.key === "E") this.engine.advanceTurn();
        else if (ev.key === "r" || ev.key === "R") this.fitMapToViewport();
        else if (ev.key === "m" || ev.key === "M") {
          const muted = this.soundMgr.toggleMute();
          const btn = document.getElementById("btn-mute");
          if (btn) btn.textContent = muted ? "Sound: Off" : "Sound: On";
        }
      });
    }
    pickStateAt(wx, wy) {
      for (const def of US_STATES) {
        const vis = this.stateVisuals[def.id];
        if (vis?.calloutRect && vis.calloutRect.contains(wx, wy)) {
          return def.id;
        }
      }
      for (const def of US_STATES) {
        const vis = this.stateVisuals[def.id];
        if (vis && import_phaser.default.Geom.Polygon.Contains(vis.poly, wx, wy)) {
          return def.id;
        }
      }
      return null;
    }
    syncFromEngine(snap) {
      this.redrawMap(snap);
      this.redrawRails(snap.delayedRegion);
      this.redrawHighlights();
      for (const def of US_STATES) {
        const st = this.engine.states[def.id];
        const vis = this.stateVisuals[def.id];
        if (!st || !vis) continue;
        const isRatified = st.status === "ratified";
        vis.ribbon.setVisible(isRatified);
        vis.oppBadge.setVisible(st.oppositionActive && !isRatified);
        if (isRatified) {
          vis.label.setColor("#fff5d6");
          vis.label.setStroke("#34164a", 3.5);
          vis.label.setY((def.calloutPos ? def.calloutPos[1] : def.centroid[1]) + 15);
        } else {
          vis.label.setColor("#2a1829");
          vis.label.setStroke("#faf2df", 3);
          vis.label.setY(def.calloutPos ? def.calloutPos[1] : def.centroid[1]);
        }
      }
      if (snap.delayedRegion) {
        const hub = REGION_HUBS[snap.delayedRegion];
        this.railDelayBadge.setPosition(hub[0], hub[1]);
        this.railDelayBadge.setVisible(true);
        this.railDelayTween?.stop();
        this.railDelayTween = this.tweens.add({
          targets: this.railDelayBadge,
          scale: { from: 0.22, to: 0.27 },
          duration: 650,
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut"
        });
      } else {
        this.railDelayBadge.setVisible(false);
        this.railDelayTween?.stop();
      }
    }
    getStateFillColor(stateId) {
      const st = this.engine.states[stateId];
      if (!st) return 15127469;
      if (st.status === "ratified") return 5843328;
      if (st.oppositionActive) return 13197160;
      if (st.status === "grassroots" || st.support >= 72) return 12095448;
      if (st.support >= 55) return 14467302;
      if (st.support >= 40) return 15259056;
      return 14270363;
    }
    redrawMap(snap) {
      const g = this.mapGraphics;
      g.clear();
      g.fillStyle(3810109, 0.14);
      for (const def of US_STATES) {
        g.beginPath();
        def.polygon.forEach(([x, y], idx) => {
          if (idx === 0) g.moveTo(x + 5, y + 6);
          else g.lineTo(x + 5, y + 6);
        });
        g.closePath();
        g.fillPath();
      }
      for (const def of US_STATES) {
        const st = this.engine.states[def.id];
        const fill = this.getStateFillColor(def.id);
        const isDelayed = snap.delayedRegion === def.region;
        g.fillStyle(fill, 0.95);
        g.beginPath();
        def.polygon.forEach(([x, y], idx) => {
          if (idx === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        });
        g.closePath();
        g.fillPath();
        g.lineStyle(isDelayed ? 2.2 : 1.6, isDelayed ? 12085268 : 4928072, 0.92);
        g.strokePath();
        if (def.calloutPos) {
          const [cx, cy] = def.centroid;
          const [px, py] = def.calloutPos;
          g.lineStyle(1.4, 4928072, 0.75);
          g.beginPath();
          g.moveTo(cx, cy);
          g.lineTo(px - 18, py);
          g.strokePath();
          g.fillStyle(fill, 0.96);
          g.fillRoundedRect(px - 20, py - 11, 40, 22, 5);
          g.lineStyle(1.5, 4928072, 0.9);
          g.strokeRoundedRect(px - 20, py - 11, 40, 22, 5);
        } else if (st && st.status !== "ratified") {
          const [cx, cy] = def.centroid;
          const bw = 28;
          const bh = 4;
          g.fillStyle(3413578, 0.25);
          g.fillRect(cx - bw / 2, cy + 11, bw, bh);
          const fillW = Math.round(bw * st.support / 100);
          g.fillStyle(st.support >= 75 ? 13145133 : 5449333, 0.9);
          g.fillRect(cx - bw / 2, cy + 11, fillW, bh);
        }
      }
    }
    redrawRails(delayedRegion) {
      const g = this.railGraphics;
      g.clear();
      for (const seg of RAIL_CORRIDORS) {
        const delayed = delayedRegion !== null && seg.regions.includes(delayedRegion);
        const color = delayed ? 14248724 : 7033668;
        const alpha = delayed ? 0.88 : 0.34;
        const width = delayed ? 3.2 : 1.6;
        g.lineStyle(width, color, alpha);
        this.drawDashedLine(g, seg.from[0], seg.from[1], seg.to[0], seg.to[1], 10, 7);
      }
    }
    drawDashedLine(g, x1, y1, x2, y2, dashLen, gapLen) {
      const dist = import_phaser.default.Math.Distance.Between(x1, y1, x2, y2);
      const step = dashLen + gapLen;
      const dx = (x2 - x1) / dist;
      const dy = (y2 - y1) / dist;
      for (let d = 0; d < dist; d += step) {
        const end = Math.min(d + dashLen, dist);
        g.beginPath();
        g.moveTo(x1 + dx * d, y1 + dy * d);
        g.lineTo(x1 + dx * end, y1 + dy * end);
        g.strokePath();
      }
    }
    redrawHighlights() {
      const g = this.highlightGraphics;
      g.clear();
      const drawOutline = (stateId, color, width) => {
        const def = STATE_BY_ID[stateId];
        if (!def) return;
        g.lineStyle(width, color, 1);
        g.beginPath();
        def.polygon.forEach(([x, y], idx) => {
          if (idx === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        });
        g.closePath();
        g.strokePath();
        if (def.calloutPos) {
          g.strokeRoundedRect(def.calloutPos[0] - 21, def.calloutPos[1] - 12, 42, 24, 5);
        }
      };
      if (this.hoveredStateId && this.hoveredStateId !== this.engine.selectedStateId) {
        drawOutline(this.hoveredStateId, 15911275, 3);
      }
      if (this.engine.selectedStateId) {
        drawOutline(this.engine.selectedStateId, 3413578, 5);
        drawOutline(this.engine.selectedStateId, 16766315, 2.5);
      }
    }
    playRibbonPinAnimation(stateId) {
      const vis = this.stateVisuals[stateId];
      if (!vis) return;
      const targetScale = vis.def.calloutPos ? 0.13 : 0.17;
      vis.ribbon.setVisible(true);
      vis.ribbon.setScale(targetScale * 2.2);
      vis.ribbon.setAlpha(0.3);
      this.tweens.add({
        targets: vis.ribbon,
        scale: targetScale,
        alpha: 1,
        duration: 380,
        ease: "Back.easeOut"
      });
      const anchor = vis.def.calloutPos ?? vis.def.centroid;
      const emitter = this.add.particles(anchor[0], anchor[1], "spark_dot", {
        speed: { min: 40, max: 135 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.75, end: 0 },
        lifespan: { min: 420, max: 720 },
        tint: [5843328, 16777215, 15318619, 13145133],
        emitting: false
      });
      emitter.setDepth(20);
      emitter.explode(22);
      this.time.delayedCall(800, () => emitter.destroy());
    }
    playCongressCelebration() {
      const emitter = this.add.particles(this.capitolSprite.x, this.capitolSprite.y, "spark_dot", {
        speed: { min: 60, max: 190 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.9, end: 0 },
        lifespan: { min: 550, max: 950 },
        tint: [5843328, 16777215, 15318619],
        emitting: false
      });
      emitter.setDepth(22);
      emitter.explode(38);
      this.time.delayedCall(1e3, () => emitter.destroy());
      this.tweens.add({
        targets: this.capitolSprite,
        scale: { from: 0.36, to: 0.48 },
        duration: 280,
        yoyo: true,
        repeat: 1,
        ease: "Sine.easeInOut"
      });
    }
    floatStackCount = {};
    spawnFloatingFeedback(ev) {
      const def = STATE_BY_ID[ev.stateId];
      if (!def) return;
      const anchor = def.calloutPos ?? def.centroid;
      const stackIdx = this.floatStackCount[ev.stateId] ?? 0;
      this.floatStackCount[ev.stateId] = stackIdx + 1;
      const startY = anchor[1] - 14 - stackIdx * 22;
      const txt = this.add.text(anchor[0], startY, ev.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: ev.color,
        stroke: "#fffaf0",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(25);
      this.tweens.add({
        targets: txt,
        y: startY - 40,
        alpha: 0,
        duration: 1150,
        ease: "Cubic.easeOut",
        onComplete: () => {
          this.floatStackCount[ev.stateId] = Math.max(0, (this.floatStackCount[ev.stateId] ?? 1) - 1);
          txt.destroy();
        }
      });
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const engine = new CampaignEngine();
    const sound = new SoundManager();
    const mapScene = new MapScene();
    const hud = new HudController(engine, sound, () => {
      mapScene.fitMapToViewport();
    });
    mapScene.bindExternal(engine, sound, () => {
      hud.markSceneReady();
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#e9dcc0",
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
    game.events.once(import_phaser2.default.Core.Events.READY, () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    const syncWindowHandle = () => {
      const snap = engine.getSnapshot();
      window.game = {
        state: {
          screen: snap.screen,
          score: snap.score,
          lives: Math.max(0, snap.maxTurns - snap.turn + 1),
          player: {
            turn: snap.turn,
            phase: snap.phase,
            funds: snap.funds,
            ratifiedCount: snap.ratifiedCount,
            federalPressure: snap.federalPressure,
            selectedStateId: snap.selectedStateId
          }
        },
        sim(seconds) {
          engine.sim(seconds);
        },
        pause() {
          game.scene.pause("MapScene");
        },
        resume() {
          game.scene.resume("MapScene");
        },
        startCampaign() {
          engine.startCampaign();
        },
        selectState(stateId) {
          engine.selectState(stateId);
        },
        advanceTurn() {
          engine.advanceTurn();
        }
      };
    };
    engine.on("stateChanged", syncWindowHandle);
    syncWindowHandle();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWF6VlBVRy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2RhdGEvdXNTdGF0ZXMudHMiLCAiLi4vc3JjL3N0YXRlL2NhbXBhaWduRW5naW5lLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kTWFuYWdlci50cyIsICIuLi9zcmMvdWkvaHVkQ29udHJvbGxlci50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDYW1wYWlnbkVuZ2luZSB9IGZyb20gJy4vc3RhdGUvY2FtcGFpZ25FbmdpbmUnO1xuaW1wb3J0IHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi9hdWRpby9zb3VuZE1hbmFnZXInO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvaHVkQ29udHJvbGxlcic7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGZvbnQgbG9hZCBlcnJvcnMgYW5kIHByb2NlZWQgd2l0aCBmYWxsYmFjayBzZXJpZlxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGVuZ2luZSA9IG5ldyBDYW1wYWlnbkVuZ2luZSgpO1xuICBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZE1hbmFnZXIoKTtcbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihlbmdpbmUsIHNvdW5kLCAoKSA9PiB7XG4gICAgbWFwU2NlbmUuZml0TWFwVG9WaWV3cG9ydCgpO1xuICB9KTtcblxuICBtYXBTY2VuZS5iaW5kRXh0ZXJuYWwoZW5naW5lLCBzb3VuZCwgKCkgPT4ge1xuICAgIGh1ZC5tYXJrU2NlbmVSZWFkeSgpO1xuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2U5ZGNjMCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKFBoYXNlci5Db3JlLkV2ZW50cy5SRUFEWSwgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBSZWdpc3RlciBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgYW5kIGluc3BlY3Rpb25cbiAgY29uc3Qgc3luY1dpbmRvd0hhbmRsZSA9ICgpID0+IHtcbiAgICBjb25zdCBzbmFwID0gZW5naW5lLmdldFNuYXBzaG90KCk7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46IHNuYXAuc2NyZWVuLFxuICAgICAgICBzY29yZTogc25hcC5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIHNuYXAubWF4VHVybnMgLSBzbmFwLnR1cm4gKyAxKSxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgdHVybjogc25hcC50dXJuLFxuICAgICAgICAgIHBoYXNlOiBzbmFwLnBoYXNlLFxuICAgICAgICAgIGZ1bmRzOiBzbmFwLmZ1bmRzLFxuICAgICAgICAgIHJhdGlmaWVkQ291bnQ6IHNuYXAucmF0aWZpZWRDb3VudCxcbiAgICAgICAgICBmZWRlcmFsUHJlc3N1cmU6IHNuYXAuZmVkZXJhbFByZXNzdXJlLFxuICAgICAgICAgIHNlbGVjdGVkU3RhdGVJZDogc25hcC5zZWxlY3RlZFN0YXRlSWQsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgICBlbmdpbmUuc2ltKHNlY29uZHMpO1xuICAgICAgfSxcbiAgICAgIHBhdXNlKCkge1xuICAgICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZSgpIHtcbiAgICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgICB9LFxuICAgICAgc3RhcnRDYW1wYWlnbigpIHtcbiAgICAgICAgZW5naW5lLnN0YXJ0Q2FtcGFpZ24oKTtcbiAgICAgIH0sXG4gICAgICBzZWxlY3RTdGF0ZShzdGF0ZUlkOiBzdHJpbmcgfCBudWxsKSB7XG4gICAgICAgIGVuZ2luZS5zZWxlY3RTdGF0ZShzdGF0ZUlkKTtcbiAgICAgIH0sXG4gICAgICBhZHZhbmNlVHVybigpIHtcbiAgICAgICAgZW5naW5lLmFkdmFuY2VUdXJuKCk7XG4gICAgICB9LFxuICAgIH07XG4gIH07XG5cbiAgZW5naW5lLm9uKCdzdGF0ZUNoYW5nZWQnLCBzeW5jV2luZG93SGFuZGxlKTtcbiAgc3luY1dpbmRvd0hhbmRsZSgpO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgImltcG9ydCB7IFJlZ2lvbklkLCBTdGF0ZURlZmluaXRpb24sIFR1cm5TY2hlZHVsZUVudHJ5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFQX1dJRFRIID0gMTIwMDtcbmV4cG9ydCBjb25zdCBNQVBfSEVJR0hUID0gNzAwO1xuXG5leHBvcnQgY29uc3QgUkVHSU9OX05BTUVTOiBSZWNvcmQ8UmVnaW9uSWQsIHN0cmluZz4gPSB7XG4gIHdlc3Q6ICdXZXN0JyxcbiAgbWlkd2VzdDogJ01pZHdlc3QnLFxuICBzb3V0aDogJ1NvdXRoJyxcbiAgbm9ydGhlYXN0OiAnTm9ydGhlYXN0Jyxcbn07XG5cbmV4cG9ydCBjb25zdCBSRUdJT05fSFVCUzogUmVjb3JkPFJlZ2lvbklkLCBbbnVtYmVyLCBudW1iZXJdPiA9IHtcbiAgd2VzdDogWzIzMCwgMzIwXSxcbiAgbWlkd2VzdDogWzYwMCwgMjYwXSxcbiAgc291dGg6IFs2OTAsIDQ3MF0sXG4gIG5vcnRoZWFzdDogWzk4NSwgMjI1XSxcbn07XG5cbi8qKiBUcmFuc2NvbnRpbmVudGFsICYgcmVnaW9uYWwgcmFpbCBjb3JyaWRvcnMgZHJhd24gb24gdGhlIHBhcmNobWVudCBtYXAgKi9cbmV4cG9ydCBjb25zdCBSQUlMX0NPUlJJRE9SUzogQXJyYXk8eyBmcm9tOiBbbnVtYmVyLCBudW1iZXJdOyB0bzogW251bWJlciwgbnVtYmVyXTsgcmVnaW9uczogUmVnaW9uSWRbXSB9PiA9IFtcbiAgeyBmcm9tOiBbMTI1LCAxMTVdLCB0bzogWzMxMCwgMTUwXSwgcmVnaW9uczogWyd3ZXN0J10gfSxcbiAgeyBmcm9tOiBbMzEwLCAxNTBdLCB0bzogWzUxNSwgMTY1XSwgcmVnaW9uczogWyd3ZXN0JywgJ21pZHdlc3QnXSB9LFxuICB7IGZyb206IFsxMDgsIDMyNV0sIHRvOiBbMjU1LCAzMzBdLCByZWdpb25zOiBbJ3dlc3QnXSB9LFxuICB7IGZyb206IFsyNTUsIDMzMF0sIHRvOiBbNDEwLCAzNDBdLCByZWdpb25zOiBbJ3dlc3QnXSB9LFxuICB7IGZyb206IFs0MTAsIDM0MF0sIHRvOiBbNTc1LCAzMjVdLCByZWdpb25zOiBbJ3dlc3QnLCAnbWlkd2VzdCddIH0sXG4gIHsgZnJvbTogWzIxNSwgNDU1XSwgdG86IFs0NTUsIDUxNV0sIHJlZ2lvbnM6IFsnd2VzdCcsICdzb3V0aCddIH0sXG4gIHsgZnJvbTogWzUxNSwgMTY1XSwgdG86IFs2OTUsIDI1MF0sIHJlZ2lvbnM6IFsnbWlkd2VzdCddIH0sXG4gIHsgZnJvbTogWzU3NSwgMzI1XSwgdG86IFs2OTUsIDI1MF0sIHJlZ2lvbnM6IFsnbWlkd2VzdCddIH0sXG4gIHsgZnJvbTogWzY5NSwgMjUwXSwgdG86IFs5MDUsIDI1NV0sIHJlZ2lvbnM6IFsnbWlkd2VzdCcsICdub3J0aGVhc3QnXSB9LFxuICB7IGZyb206IFs5MDUsIDI1NV0sIHRvOiBbMTAzNSwgMTk1XSwgcmVnaW9uczogWydub3J0aGVhc3QnXSB9LFxuICB7IGZyb206IFs2OTUsIDI1MF0sIHRvOiBbNzcwLCAzOTVdLCByZWdpb25zOiBbJ21pZHdlc3QnLCAnc291dGgnXSB9LFxuICB7IGZyb206IFs1NzUsIDMyNV0sIHRvOiBbNTcwLCA0NzVdLCByZWdpb25zOiBbJ21pZHdlc3QnLCAnc291dGgnXSB9LFxuICB7IGZyb206IFs0NTUsIDUxNV0sIHRvOiBbNjQ1LCA1MTVdLCByZWdpb25zOiBbJ3NvdXRoJ10gfSxcbiAgeyBmcm9tOiBbNjQ1LCA1MTVdLCB0bzogWzgzNSwgNDgwXSwgcmVnaW9uczogWydzb3V0aCddIH0sXG4gIHsgZnJvbTogWzgzNSwgNDgwXSwgdG86IFs5MDUsIDMxNV0sIHJlZ2lvbnM6IFsnc291dGgnLCAnbm9ydGhlYXN0J10gfSxcbiAgeyBmcm9tOiBbOTA1LCAzMTVdLCB0bzogWzkwNSwgMjU1XSwgcmVnaW9uczogWydub3J0aGVhc3QnXSB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFRVUk5fU0NIRURVTEU6IFR1cm5TY2hlZHVsZUVudHJ5W10gPSBbXG4gIHsgdHVybjogMSwgbGFiZWw6ICdTcHJpbmcgMTkxMycsIHllYXI6IDE5MTMsIGhlYWRsaW5lOiAnTWFyY2ggMTkxMzogVGhvdXNhbmRzIG1hcmNoIGRvd24gUGVubnN5bHZhbmlhIEF2ZW51ZSBmb3Igc3VmZnJhZ2UhJyB9LFxuICB7IHR1cm46IDIsIGxhYmVsOiAnQXV0dW1uIDE5MTMnLCB5ZWFyOiAxOTEzLCBoZWFkbGluZTogJ0lsbGlub2lzIG9wZW5zIHByZXNpZGVudGlhbCBzdWZmcmFnZVx1MjAxNG1vbWVudHVtIGJ1aWxkcyBhY3Jvc3MgdGhlIE1pZHdlc3QuJyB9LFxuICB7IHR1cm46IDMsIGxhYmVsOiAnU3ByaW5nIDE5MTQnLCB5ZWFyOiAxOTE0LCBoZWFkbGluZTogJ1dlc3Rlcm4gb3JnYW5pemVycyByYWxseSBNb250YW5hIGFuZCBOZXZhZGEgYWhlYWQgb2YgYXV0dW1uIGJhbGxvdHMuJyB9LFxuICB7IHR1cm46IDQsIGxhYmVsOiAnQXV0dW1uIDE5MTQnLCB5ZWFyOiAxOTE0LCBoZWFkbGluZTogJ1BhcmxvciBmdW5kcmFpc2VycyBhbmQgc3BlYWtpbmcgdG91cnMgc3ByZWFkIGFjcm9zcyBwaXZvdGFsIHN0YXRlcy4nIH0sXG4gIHsgdHVybjogNSwgbGFiZWw6ICdTcHJpbmcgMTkxNScsIHllYXI6IDE5MTUsIGhlYWRsaW5lOiAnU3RhdGUgZGVsZWdhdGlvbnMgcHJlc3MgQ29uZ3Jlc3MgZm9yIGEgZmVkZXJhbCBzdWZmcmFnZSBhbWVuZG1lbnQuJyB9LFxuICB7IHR1cm46IDYsIGxhYmVsOiAnQXV0dW1uIDE5MTUnLCB5ZWFyOiAxOTE1LCBoZWFkbGluZTogJ0Vhc3QgQ29hc3QgY2FtcGFpZ25zIGludGVuc2lmeSBpbiBOZXcgWW9yaywgUGVubnN5bHZhbmlhLCBhbmQgTWFzc2FjaHVzZXR0cy4nIH0sXG4gIHsgdHVybjogNywgbGFiZWw6ICdTcHJpbmcgMTkxNicsIHllYXI6IDE5MTYsIGhlYWRsaW5lOiAnTmF0aW9uYWwgY29udmVudGlvbnMgZGViYXRlIHdvbWVuXHUyMDE5cyBzdWZmcmFnZSBwbGFua3MuJyB9LFxuICB7IHR1cm46IDgsIGxhYmVsOiAnQXV0dW1uIDE5MTYnLCB5ZWFyOiAxOTE2LCBoZWFkbGluZTogJ1dlc3Rlcm4gd29tZW4gdm90ZXJzIHByb3ZlIGRlY2lzaXZlIGluIG5hdGlvbmFsIGVsZWN0aW9ucy4nIH0sXG4gIHsgdHVybjogOSwgbGFiZWw6ICdTcHJpbmcgMTkxNycsIHllYXI6IDE5MTcsIGhlYWRsaW5lOiAnUGlja2V0cyBnYXRoZXIgb3V0c2lkZSB0aGUgV2hpdGUgSG91c2UgYXMgd2FydGltZSBzZXJ2aWNlIGV4cGFuZHMuJyB9LFxuICB7IHR1cm46IDEwLCBsYWJlbDogJ0F1dHVtbiAxOTE3JywgeWVhcjogMTkxNywgaGVhZGxpbmU6ICdOZXcgWW9yayB2b3RlcnMgY29uc2lkZXIgZnVsbCBzdWZmcmFnZVx1MjAxNGEgdHVybmluZyBwb2ludCBpbiB0aGUgRWFzdCEnIH0sXG4gIHsgdHVybjogMTEsIGxhYmVsOiAnU3ByaW5nIDE5MTgnLCB5ZWFyOiAxOTE4LCBoZWFkbGluZTogJ0hvdXNlIHBhc3NlcyB0aGUgU3VzYW4gQi4gQW50aG9ueSBBbWVuZG1lbnQ7IFNlbmF0ZSBwcmVzc3VyZSBtb3VudHMuJyB9LFxuICB7IHR1cm46IDEyLCBsYWJlbDogJ0F1dHVtbiAxOTE4JywgeWVhcjogMTkxOCwgaGVhZGxpbmU6ICdNaWR0ZXJtIGVsZWN0aW9ucyByZXNoYXBlIGtleSBzdGF0ZSBsZWdpc2xhdHVyZXMgZm9yIHRoZSBjb21pbmcgdm90ZS4nIH0sXG4gIHsgdHVybjogMTMsIGxhYmVsOiAnU3ByaW5nIDE5MTknLCB5ZWFyOiAxOTE5LCBoZWFkbGluZTogJ1NwZWNpYWwgc2Vzc2lvbiBhcHByb2FjaGVzXHUyMDE0Q29uZ3Jlc3MgbmVhcnMgdGhlIGRlY2lzaXZlIGZlZGVyYWwgdm90ZSEnIH0sXG4gIHsgdHVybjogMTQsIGxhYmVsOiAnSnVuZSAxOTE5JywgeWVhcjogMTkxOSwgaGVhZGxpbmU6ICdTdW1tZXIgMTkxOTogVGhlIHJhY2UgdG8gc2VjdXJlIDM2IHN0YXRlIGxlZ2lzbGF0dXJlcyBhY2NlbGVyYXRlcyEnIH0sXG4gIHsgdHVybjogMTUsIGxhYmVsOiAnQXVnIDE5MTknLCB5ZWFyOiAxOTE5LCBoZWFkbGluZTogJ01pZHdlc3Rlcm4gYW5kIFdlc3Rlcm4gbGVnaXNsYXR1cmVzIGNvbnZlbmUgc3BlY2lhbCByYXRpZmljYXRpb24gc2Vzc2lvbnMuJyB9LFxuICB7IHR1cm46IDE2LCBsYWJlbDogJ09jdCAxOTE5JywgeWVhcjogMTkxOSwgaGVhZGxpbmU6ICdPcHBvc2l0aW9uIGdyb3VwcyBtb2JpbGl6ZSB3ZWxsLWZ1bmRlZCBjb3VudGVyLWNhbXBhaWducyBpbiBzd2luZyBzdGF0ZXMuJyB9LFxuICB7IHR1cm46IDE3LCBsYWJlbDogJ0RlYyAxOTE5JywgeWVhcjogMTkxOSwgaGVhZGxpbmU6ICdXaW50ZXIgcmFpbHdheSBkZWxheXMgdGVzdCBjYW1wYWlnbiBsb2dpc3RpY3MgYWNyb3NzIHRoZSBoZWFydGxhbmQuJyB9LFxuICB7IHR1cm46IDE4LCBsYWJlbDogJ0ZlYiAxOTIwJywgeWVhcjogMTkyMCwgaGVhZGxpbmU6ICcxOTIwIGRhd25zISBPdmVyIHR3byBkb3plbiBzdGF0ZXMgaGF2ZSBhbHJlYWR5IHdlaWdoZWQgaW4uJyB9LFxuICB7IHR1cm46IDE5LCBsYWJlbDogJ0FwciAxOTIwJywgeWVhcjogMTkyMCwgaGVhZGxpbmU6ICdCb3JkZXIgc3RhdGVzIGJlY29tZSB0aGUgZGVjaXNpdmUgYmF0dGxlZ3JvdW5kIGZvciB0aGUgMzZ0aCByaWJib24uJyB9LFxuICB7IHR1cm46IDIwLCBsYWJlbDogJ0p1bmUgMTkyMCcsIHllYXI6IDE5MjAsIGhlYWRsaW5lOiAnT25seSBhIGhhbmRmdWwgb2YgbGVnaXNsYXR1cmVzIHJlbWFpbiBiZWZvcmUgdGhlIEF1Z3VzdCBkZWFkbGluZSEnIH0sXG4gIHsgdHVybjogMjEsIGxhYmVsOiAnSnVseSAxOTIwJywgeWVhcjogMTkyMCwgaGVhZGxpbmU6ICdFdmVyeSB2b3RlIGNvdW50c1x1MjAxNGxvYmJ5aW5nIGNvYWxpdGlvbnMgY29udmVyZ2Ugb24gZmluYWwgaG9sZG91dHMuJyB9LFxuICB7IHR1cm46IDIyLCBsYWJlbDogJ0F1ZyAxOTIwJywgeWVhcjogMTkyMCwgaGVhZGxpbmU6ICdGSU5BTCBTRUFTT046IEF1Z3VzdCAxOTIwISBTZWN1cmUgdGhlIDM2dGggc3RhdGUgcmF0aWZpY2F0aW9uIG5vdyEnIH0sXG5dO1xuXG4vKipcbiAqIENsZWFuLCBzdHlsaXplZCwgZ2VvZ3JhcGhpY2FsbHkgYWNjdXJhdGUgNDggY29udGlndW91cyBzdGF0ZXMgKDE5MTMtMTkyMCBlcmEpXG4gKiBpbiBhIDEyMDB4NzAwIGNvb3JkaW5hdGUgc3BhY2UuIENvbXBhY3QgTm9ydGhlYXN0IHN0YXRlcyBpbmNsdWRlIGNhbGxvdXRQb3NcbiAqIHNvIGV2ZXJ5IHNpbmdsZSBzdGF0ZSBpcyBlZmZvcnRsZXNzbHkgY2xpY2thYmxlIGFuZCByZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGNvbnN0IFVTX1NUQVRFUzogU3RhdGVEZWZpbml0aW9uW10gPSBbXG4gIC8vID09PSBXRVNUICgxMSBzdGF0ZXMpID09PVxuICB7XG4gICAgaWQ6ICdXQScsIG5hbWU6ICdXYXNoaW5ndG9uJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1s3OCwgNzJdLCBbMTg2LCA4MF0sIFsxODAsIDE1Ml0sIFs5NSwgMTQ4XSwgWzcyLCAxMThdXSxcbiAgICBjZW50cm9pZDogWzEzMiwgMTE0XSxcbiAgICBpbml0aWFsU3VwcG9ydDogODQsIGVhcmx5U3VmZnJhZ2U6IHRydWUsIGRpZmZpY3VsdHk6IDAuODUsXG4gICAgbmVpZ2hib3JzOiBbJ09SJywgJ0lEJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXb24gZnVsbCBzdGF0ZSBzdWZmcmFnZSBpbiAxOTEwLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ09SJywgbmFtZTogJ09yZWdvbicsIHJlZ2lvbjogJ3dlc3QnLFxuICAgIHBvbHlnb246IFtbNzQsIDE0OF0sIFsxODAsIDE1Ml0sIFsxNzQsIDIzOF0sIFs2MiwgMjMyXV0sXG4gICAgY2VudHJvaWQ6IFsxMjIsIDE5NF0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDgyLCBlYXJseVN1ZmZyYWdlOiB0cnVlLCBkaWZmaWN1bHR5OiAwLjg1LFxuICAgIG5laWdoYm9yczogWydXQScsICdJRCcsICdOVicsICdDQSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnV29uIGZ1bGwgc3RhdGUgc3VmZnJhZ2UgaW4gMTkxMi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdDQScsIG5hbWU6ICdDYWxpZm9ybmlhJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1s2MiwgMjMyXSwgWzEzNCwgMjM2XSwgWzEzMiwgMzA0XSwgWzE4NCwgNDEyXSwgWzE1MCwgNDQ0XSwgWzEwMiwgNDE2XSwgWzY4LCAzMjZdXSxcbiAgICBjZW50cm9pZDogWzExNCwgMzM2XSxcbiAgICBpbml0aWFsU3VwcG9ydDogODUsIGVhcmx5U3VmZnJhZ2U6IHRydWUsIGRpZmZpY3VsdHk6IDAuODUsXG4gICAgbmVpZ2hib3JzOiBbJ09SJywgJ05WJywgJ0FaJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXb24gZnVsbCBzdGF0ZSBzdWZmcmFnZSBpbiAxOTExLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ0lEJywgbmFtZTogJ0lkYWhvJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1sxODYsIDgwXSwgWzIxOCwgODZdLCBbMjI0LCAxNjVdLCBbMjY4LCAxNzhdLCBbMjY0LCAyNDhdLCBbMTc0LCAyMzhdXSxcbiAgICBjZW50cm9pZDogWzIxNSwgMTk2XSxcbiAgICBpbml0aWFsU3VwcG9ydDogODQsIGVhcmx5U3VmZnJhZ2U6IHRydWUsIGRpZmZpY3VsdHk6IDAuODUsXG4gICAgbmVpZ2hib3JzOiBbJ1dBJywgJ09SJywgJ01UJywgJ1dZJywgJ1VUJywgJ05WJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXb24gZnVsbCBzdGF0ZSBzdWZmcmFnZSBpbiAxODk2LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ05WJywgbmFtZTogJ05ldmFkYScsIHJlZ2lvbjogJ3dlc3QnLFxuICAgIHBvbHlnb246IFtbMTM0LCAyMzZdLCBbMjIwLCAyNDRdLCBbMjEwLCAzODZdLCBbMTg0LCA0MTJdLCBbMTMyLCAzMDRdXSxcbiAgICBjZW50cm9pZDogWzE3NiwgMzA4XSxcbiAgICBpbml0aWFsU3VwcG9ydDogNjQsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAwLjksXG4gICAgbmVpZ2hib3JzOiBbJ09SJywgJ0lEJywgJ1VUJywgJ0FaJywgJ0NBJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXb24gc3RhdGUgc3VmZnJhZ2UgaW4gMTkxNC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdNVCcsIG5hbWU6ICdNb250YW5hJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1syMTgsIDg2XSwgWzM4NiwgOThdLCBbMzgyLCAxOTJdLCBbMjY4LCAxODRdLCBbMjI0LCAxNjVdXSxcbiAgICBjZW50cm9pZDogWzMwNSwgMTQyXSxcbiAgICBpbml0aWFsU3VwcG9ydDogNjYsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAwLjksXG4gICAgbmVpZ2hib3JzOiBbJ0lEJywgJ05EJywgJ1NEJywgJ1dZJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXb24gc3RhdGUgc3VmZnJhZ2UgaW4gMTkxNDsgZWxlY3RlZCBmaXJzdCB3b21hbiB0byBDb25ncmVzcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdXWScsIG5hbWU6ICdXeW9taW5nJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1syNjgsIDE4NF0sIFszODIsIDE5Ml0sIFszNzgsIDI4Ml0sIFsyNjQsIDI3Nl1dLFxuICAgIGNlbnRyb2lkOiBbMzI0LCAyMzRdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA5MCwgZWFybHlTdWZmcmFnZTogdHJ1ZSwgZGlmZmljdWx0eTogMC44LFxuICAgIG5laWdoYm9yczogWydNVCcsICdTRCcsICdORScsICdDTycsICdVVCcsICdJRCddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnVGhlIEVxdWFsaXR5IFN0YXRlXHUyMDE0Zmlyc3QgdG8gZ3JhbnQgd29tZW4gc3VmZnJhZ2UgaW4gMTg2OS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdVVCcsIG5hbWU6ICdVdGFoJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1syMjAsIDI0NF0sIFsyNjQsIDI0OF0sIFsyNjQsIDI3Nl0sIFszMDYsIDI3OF0sIFszMDAsIDM4MF0sIFsyMTAsIDM3Nl1dLFxuICAgIGNlbnRyb2lkOiBbMjU2LCAzMjZdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA4NiwgZWFybHlTdWZmcmFnZTogdHJ1ZSwgZGlmZmljdWx0eTogMC44NSxcbiAgICBuZWlnaGJvcnM6IFsnSUQnLCAnV1knLCAnQ08nLCAnQVonLCAnTlYnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0dyYW50ZWQgZnVsbCB3b21lblx1MjAxOXMgc3VmZnJhZ2UgaW4gMTg5Ni4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdDTycsIG5hbWU6ICdDb2xvcmFkbycsIHJlZ2lvbjogJ3dlc3QnLFxuICAgIHBvbHlnb246IFtbMzA2LCAyNzhdLCBbNDE4LCAyODRdLCBbNDE0LCAzODRdLCBbMzAwLCAzODBdXSxcbiAgICBjZW50cm9pZDogWzM2MCwgMzMyXSxcbiAgICBpbml0aWFsU3VwcG9ydDogODYsIGVhcmx5U3VmZnJhZ2U6IHRydWUsIGRpZmZpY3VsdHk6IDAuODUsXG4gICAgbmVpZ2hib3JzOiBbJ1dZJywgJ05FJywgJ0tTJywgJ09LJywgJ05NJywgJ1VUJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdGaXJzdCBzdGF0ZSB0byBlbmFjdCBzdWZmcmFnZSBieSBwb3B1bGFyIHJlZmVyZW5kdW0gaW4gMTg5My4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdBWicsIG5hbWU6ICdBcml6b25hJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1sxODQsIDQxMl0sIFsyMTAsIDM3Nl0sIFsyOTYsIDM4MF0sIFsyODYsIDQ5NF0sIFsyMTYsIDQ4OF0sIFsxNjIsIDQ0OF1dLFxuICAgIGNlbnRyb2lkOiBbMjM4LCA0MzZdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA4MCwgZWFybHlTdWZmcmFnZTogdHJ1ZSwgZGlmZmljdWx0eTogMC45LFxuICAgIG5laWdoYm9yczogWydDQScsICdOVicsICdVVCcsICdOTSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnV29uIGZ1bGwgc3RhdGUgc3VmZnJhZ2UgaW4gMTkxMiB1cG9uIHN0YXRlaG9vZC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdOTScsIG5hbWU6ICdOZXcgTWV4aWNvJywgcmVnaW9uOiAnd2VzdCcsXG4gICAgcG9seWdvbjogW1syOTYsIDM4MF0sIFszOTgsIDM4NF0sIFszOTIsIDQ5OF0sIFsyODYsIDQ5NF1dLFxuICAgIGNlbnRyb2lkOiBbMzQ0LCA0NDBdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA1MCwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMCxcbiAgICBuZWlnaGJvcnM6IFsnQVonLCAnQ08nLCAnT0snLCAnVFgnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0FkbWl0dGVkIGluIDE5MTI7IHJhdGlmaWVkIHRoZSAxOXRoIEFtZW5kbWVudCBpbiBGZWIgMTkyMC4nLFxuICB9LFxuXG4gIC8vID09PSBNSURXRVNUICgxMiBzdGF0ZXMpID09PVxuICB7XG4gICAgaWQ6ICdORCcsIG5hbWU6ICdOb3J0aCBEYWtvdGEnLCByZWdpb246ICdtaWR3ZXN0JyxcbiAgICBwb2x5Z29uOiBbWzM4NiwgOThdLCBbNTA2LCAxMDJdLCBbNTA4LCAxNzRdLCBbMzgyLCAxNzBdXSxcbiAgICBjZW50cm9pZDogWzQ0NiwgMTM2XSxcbiAgICBpbml0aWFsU3VwcG9ydDogNTQsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAwLjk1LFxuICAgIG5laWdoYm9yczogWydNVCcsICdNTicsICdTRCddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUGFzc2VkIHByZXNpZGVudGlhbCBzdWZmcmFnZSBpbiAxOTE3LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ1NEJywgbmFtZTogJ1NvdXRoIERha290YScsIHJlZ2lvbjogJ21pZHdlc3QnLFxuICAgIHBvbHlnb246IFtbMzgyLCAxNzBdLCBbNTA4LCAxNzRdLCBbNTEyLCAyNDRdLCBbMzgwLCAyNDBdXSxcbiAgICBjZW50cm9pZDogWzQ0NiwgMjA3XSxcbiAgICBpbml0aWFsU3VwcG9ydDogNTgsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAwLjk1LFxuICAgIG5laWdoYm9yczogWydORCcsICdNTicsICdJQScsICdORScsICdXWScsICdNVCddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnV29uIGZ1bGwgc3RhdGUgc3VmZnJhZ2UgaW4gMTkxOC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdORScsIG5hbWU6ICdOZWJyYXNrYScsIHJlZ2lvbjogJ21pZHdlc3QnLFxuICAgIHBvbHlnb246IFtbMzgwLCAyNDBdLCBbNTE0LCAyNDRdLCBbNTI2LCAzMTRdLCBbNDE4LCAzMTJdLCBbMzc4LCAyODJdXSxcbiAgICBjZW50cm9pZDogWzQ1NCwgMjc4XSxcbiAgICBpbml0aWFsU3VwcG9ydDogNTQsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAwLjk1LFxuICAgIG5laWdoYm9yczogWydTRCcsICdJQScsICdNTycsICdLUycsICdDTycsICdXWSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUmF0aWZpZWQgdGhlIDE5dGggQW1lbmRtZW50IHVuYW5pbW91c2x5IGluIEF1ZyAxOTE5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ0tTJywgbmFtZTogJ0thbnNhcycsIHJlZ2lvbjogJ21pZHdlc3QnLFxuICAgIHBvbHlnb246IFtbNDE4LCAzMTJdLCBbNTM0LCAzMTRdLCBbNTM4LCAzODZdLCBbNDE0LCAzODRdXSxcbiAgICBjZW50cm9pZDogWzQ3NiwgMzUwXSxcbiAgICBpbml0aWFsU3VwcG9ydDogODIsIGVhcmx5U3VmZnJhZ2U6IHRydWUsIGRpZmZpY3VsdHk6IDAuODUsXG4gICAgbmVpZ2hib3JzOiBbJ05FJywgJ01PJywgJ09LJywgJ0NPJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXb24gZnVsbCBzdGF0ZSBzdWZmcmFnZSBpbiAxOTEyLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ01OJywgbmFtZTogJ01pbm5lc290YScsIHJlZ2lvbjogJ21pZHdlc3QnLFxuICAgIHBvbHlnb246IFtbNTA2LCAxMDJdLCBbNTk2LCAxMTRdLCBbNTg0LCAxODBdLCBbNjA4LCAyMjhdLCBbNTEyLCAyMjhdXSxcbiAgICBjZW50cm9pZDogWzU1MiwgMTcyXSxcbiAgICBpbml0aWFsU3VwcG9ydDogNTYsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAwLjk1LFxuICAgIG5laWdoYm9yczogWydORCcsICdTRCcsICdJQScsICdXSSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnU3Ryb25nIE1pZHdlc3Qgc3VmZnJhZ2UgbGVhZ3VlczsgcmF0aWZpZWQgU2VwdCAxOTE5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ0lBJywgbmFtZTogJ0lvd2EnLCByZWdpb246ICdtaWR3ZXN0JyxcbiAgICBwb2x5Z29uOiBbWzUxMiwgMjI4XSwgWzYxMiwgMjI4XSwgWzYyMiwgMjk4XSwgWzUyNiwgMjk4XV0sXG4gICAgY2VudHJvaWQ6IFs1NjYsIDI2M10sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDU4LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMC45NSxcbiAgICBuZWlnaGJvcnM6IFsnTU4nLCAnV0knLCAnSUwnLCAnTU8nLCAnTkUnLCAnU0QnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0Vhcmx5IHJhdGlmaWVyIGluIEp1bHkgMTkxOS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdNTycsIG5hbWU6ICdNaXNzb3VyaScsIHJlZ2lvbjogJ21pZHdlc3QnLFxuICAgIHBvbHlnb246IFtbNTI2LCAyOThdLCBbNjIyLCAyOThdLCBbNjQ4LCAzOTJdLCBbNTM4LCAzODZdXSxcbiAgICBjZW50cm9pZDogWzU4NCwgMzQ0XSxcbiAgICBpbml0aWFsU3VwcG9ydDogNTAsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAxLjAsXG4gICAgbmVpZ2hib3JzOiBbJ0lBJywgJ0lMJywgJ0tZJywgJ1ROJywgJ0FSJywgJ09LJywgJ0tTJywgJ05FJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdSYXRpZmllZCBpbiBKdWx5IDE5MTkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnV0knLCBuYW1lOiAnV2lzY29uc2luJywgcmVnaW9uOiAnbWlkd2VzdCcsXG4gICAgcG9seWdvbjogW1s1ODQsIDE0Nl0sIFs2NjIsIDE2MF0sIFs2NjgsIDIzNl0sIFs2MDgsIDIzNl1dLFxuICAgIGNlbnRyb2lkOiBbNjI4LCAxOTZdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA2NCwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDAuOSxcbiAgICBuZWlnaGJvcnM6IFsnTU4nLCAnSUEnLCAnSUwnLCAnTUknXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0ZpcnN0IHN0YXRlIHRvIGZpbGUgcmF0aWZpY2F0aW9uIHBhcGVycyBpbiBKdW5lIDE5MTkhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnSUwnLCBuYW1lOiAnSWxsaW5vaXMnLCByZWdpb246ICdtaWR3ZXN0JyxcbiAgICBwb2x5Z29uOiBbWzYxMiwgMjM2XSwgWzY3NCwgMjM2XSwgWzY4MCwgMzU2XSwgWzY0OCwgMzcyXSwgWzYyMiwgMjk4XV0sXG4gICAgY2VudHJvaWQ6IFs2NDgsIDI5Nl0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDY2LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMC45LFxuICAgIG5laWdoYm9yczogWydXSScsICdJTicsICdLWScsICdNTycsICdJQSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnRmlyc3Qgc3RhdGUgZWFzdCBvZiB0aGUgTWlzc2lzc2lwcGkgdG8gcGFzcyBwcmVzaWRlbnRpYWwgc3VmZnJhZ2UgKDE5MTMpLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ01JJywgbmFtZTogJ01pY2hpZ2FuJywgcmVnaW9uOiAnbWlkd2VzdCcsXG4gICAgcG9seWdvbjogW1s2NzYsIDE1NF0sIFs3NDQsIDE3OF0sIFs3NTIsIDI1NF0sIFs2ODYsIDI1NF0sIFs2ODAsIDE5OF1dLFxuICAgIGNlbnRyb2lkOiBbNzE1LCAyMTRdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA2MiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDAuOSxcbiAgICBuZWlnaGJvcnM6IFsnV0knLCAnSU4nLCAnT0gnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1dvbiBzdGF0ZSBzdWZmcmFnZSBpbiAxOTE4OyByYXRpZmllZCBKdW5lIDEwLCAxOTE5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ0lOJywgbmFtZTogJ0luZGlhbmEnLCByZWdpb246ICdtaWR3ZXN0JyxcbiAgICBwb2x5Z29uOiBbWzY3NCwgMjU0XSwgWzczMiwgMjU0XSwgWzczMCwgMzQ2XSwgWzY4MCwgMzUyXV0sXG4gICAgY2VudHJvaWQ6IFs3MDQsIDMwMl0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDUyLCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4wLFxuICAgIG5laWdoYm9yczogWydNSScsICdPSCcsICdLWScsICdJTCddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUmF0aWZpZWQgaW4gSmFudWFyeSAxOTIwLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ09IJywgbmFtZTogJ09oaW8nLCByZWdpb246ICdtaWR3ZXN0JyxcbiAgICBwb2x5Z29uOiBbWzczMiwgMjU0XSwgWzgwNiwgMjQ4XSwgWzgwNCwgMzI2XSwgWzczMCwgMzM2XV0sXG4gICAgY2VudHJvaWQ6IFs3NjgsIDI5MF0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDU2LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4wLFxuICAgIG5laWdoYm9yczogWydNSScsICdQQScsICdXVicsICdLWScsICdJTiddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUGl2b3RhbCBNaWR3ZXN0IHN0YXRlOyByYXRpZmllZCBKdW5lIDE5MTkuJyxcbiAgfSxcblxuICAvLyA9PT0gU09VVEggKDE2IHN0YXRlcykgPT09XG4gIHtcbiAgICBpZDogJ09LJywgbmFtZTogJ09rbGFob21hJywgcmVnaW9uOiAnc291dGgnLFxuICAgIHBvbHlnb246IFtbNDAwLCAzODRdLCBbNTQwLCAzODZdLCBbNTQ0LCA0NTBdLCBbNDQ2LCA0NDhdLCBbNDQ0LCA0MDhdLCBbMzk4LCA0MDhdXSxcbiAgICBjZW50cm9pZDogWzQ4NCwgNDE4XSxcbiAgICBpbml0aWFsU3VwcG9ydDogNTQsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAxLjAsXG4gICAgbmVpZ2hib3JzOiBbJ0tTJywgJ01PJywgJ0FSJywgJ1RYJywgJ05NJywgJ0NPJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdXb24gZnVsbCBzdGF0ZSBzdWZmcmFnZSBpbiAxOTE4LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ1RYJywgbmFtZTogJ1RleGFzJywgcmVnaW9uOiAnc291dGgnLFxuICAgIHBvbHlnb246IFtbMzk2LCA0MDhdLCBbNDQ0LCA0MDhdLCBbNDQ2LCA0NDhdLCBbNTQ4LCA0NTRdLCBbNTYwLCA1MzZdLCBbNDkyLCA2MjJdLCBbNDQ0LCA1NzhdLCBbMzkyLCA1MDJdXSxcbiAgICBjZW50cm9pZDogWzQ3OCwgNTIwXSxcbiAgICBpbml0aWFsU3VwcG9ydDogNDgsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAxLjA1LFxuICAgIG5laWdoYm9yczogWydOTScsICdPSycsICdBUicsICdMQSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnRmlyc3QgU291dGhlcm4gc3RhdGUgdG8gcmF0aWZ5IHRoZSAxOXRoIEFtZW5kbWVudCAoSnVuZSAxOTE5KS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdBUicsIG5hbWU6ICdBcmthbnNhcycsIHJlZ2lvbjogJ3NvdXRoJyxcbiAgICBwb2x5Z29uOiBbWzU0MCwgMzg4XSwgWzYzNCwgMzkyXSwgWzYxOCwgNDY2XSwgWzU0NiwgNDYyXV0sXG4gICAgY2VudHJvaWQ6IFs1ODYsIDQyOF0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDQ0LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4xLFxuICAgIG5laWdoYm9yczogWydNTycsICdUTicsICdNUycsICdMQScsICdUWCcsICdPSyddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnR3JhbnRlZCBwcmltYXJ5IHN1ZmZyYWdlIGluIDE5MTc7IHJhdGlmaWVkIEp1bHkgMTkxOS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdMQScsIG5hbWU6ICdMb3Vpc2lhbmEnLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s1NDgsIDQ2Ml0sIFs2MTQsIDQ2Nl0sIFs2MjgsIDUyNF0sIFs2NDgsIDU0OF0sIFs1NjIsIDU0Nl1dLFxuICAgIGNlbnRyb2lkOiBbNTg4LCA1MTJdLFxuICAgIGluaXRpYWxTdXBwb3J0OiAyNiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMyxcbiAgICBuZWlnaGJvcnM6IFsnQVInLCAnTVMnLCAnVFgnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1N0cm9uZyBhbnRpLXN1ZmZyYWdlIG9wcG9zaXRpb24gaW4gdGhlIERlZXAgU291dGguJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnS1knLCBuYW1lOiAnS2VudHVja3knLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s2NjIsIDM1Nl0sIFs3NzYsIDMzNl0sIFs3OTAsIDM4Ml0sIFs2NTYsIDM5Ml1dLFxuICAgIGNlbnRyb2lkOiBbNzI2LCAzNjhdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA0NiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMDUsXG4gICAgbmVpZ2hib3JzOiBbJ0lMJywgJ0lOJywgJ09IJywgJ1dWJywgJ1ZBJywgJ1ROJywgJ01PJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdSYXRpZmllZCBvbiBKYW51YXJ5IDYsIDE5MjAuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnVE4nLCBuYW1lOiAnVGVubmVzc2VlJywgcmVnaW9uOiAnc291dGgnLFxuICAgIHBvbHlnb246IFtbNjQwLCAzOTJdLCBbNzk2LCAzODJdLCBbNzc0LCA0MzBdLCBbNjMwLCA0MzRdXSxcbiAgICBjZW50cm9pZDogWzcxMiwgNDEwXSxcbiAgICBpbml0aWFsU3VwcG9ydDogNDUsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAxLjEsXG4gICAgbmVpZ2hib3JzOiBbJ0tZJywgJ1ZBJywgJ05DJywgJ0dBJywgJ0FMJywgJ01TJywgJ0FSJywgJ01PJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdIaXN0b3JpY2FsbHkgYmVjYW1lIHRoZSBkZWNpc2l2ZSAzNnRoIHN0YXRlIG9uIEF1Z3VzdCAxOCwgMTkyMCEnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdNUycsIG5hbWU6ICdNaXNzaXNzaXBwaScsIHJlZ2lvbjogJ3NvdXRoJyxcbiAgICBwb2x5Z29uOiBbWzYyNCwgNDM0XSwgWzY3OCwgNDM0XSwgWzY3NiwgNTM0XSwgWzYzMCwgNTI0XV0sXG4gICAgY2VudHJvaWQ6IFs2NTIsIDQ4Ml0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDI0LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4zNSxcbiAgICBuZWlnaGJvcnM6IFsnVE4nLCAnQUwnLCAnTEEnLCAnQVInXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0hlYXZpbHkgY29udGVzdGVkIERlZXAgU291dGggbGVnaXNsYXR1cmUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnQUwnLCBuYW1lOiAnQWxhYmFtYScsIHJlZ2lvbjogJ3NvdXRoJyxcbiAgICBwb2x5Z29uOiBbWzY3OCwgNDM0XSwgWzczOCwgNDMyXSwgWzc0NCwgNTI2XSwgWzY3NiwgNTMyXV0sXG4gICAgY2VudHJvaWQ6IFs3MDgsIDQ4Ml0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDI2LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4zLFxuICAgIG5laWdoYm9yczogWydUTicsICdHQScsICdGTCcsICdNUyddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnU3Ryb25nIG9wcG9zaXRpb24gY29hbGl0aW9uLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ0dBJywgbmFtZTogJ0dlb3JnaWEnLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s3MzgsIDQzMl0sIFs4MDgsIDQzMF0sIFs4MzQsIDUxNF0sIFs3NDgsIDUyMF1dLFxuICAgIGNlbnRyb2lkOiBbNzgyLCA0NzZdLFxuICAgIGluaXRpYWxTdXBwb3J0OiAyNSwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMzUsXG4gICAgbmVpZ2hib3JzOiBbJ1ROJywgJ05DJywgJ1NDJywgJ0ZMJywgJ0FMJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdGaXJzdCBzdGF0ZSB0byBmb3JtYWxseSByZWplY3QgcmF0aWZpY2F0aW9uIGluIDE5MTkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnRkwnLCBuYW1lOiAnRmxvcmlkYScsIHJlZ2lvbjogJ3NvdXRoJyxcbiAgICBwb2x5Z29uOiBbWzc0NiwgNTIwXSwgWzgzNCwgNTE0XSwgWzg3MiwgNjI0XSwgWzgzOCwgNjM0XSwgWzgwMiwgNTU0XSwgWzc0MiwgNTQwXV0sXG4gICAgY2VudHJvaWQ6IFs4MjQsIDU2Nl0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDMyLCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4yNSxcbiAgICBuZWlnaGJvcnM6IFsnQUwnLCAnR0EnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1Nsb3cgdG8gY29udmVuZSBvbiB0aGUgZmVkZXJhbCBhbWVuZG1lbnQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnU0MnLCBuYW1lOiAnU291dGggQ2Fyb2xpbmEnLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s3OTYsIDQyNF0sIFs4NjYsIDQyMl0sIFs4MzQsIDQ4MF0sIFs4MDIsIDQ1Ml1dLFxuICAgIGNlbnRyb2lkOiBbODMwLCA0NDZdLFxuICAgIGluaXRpYWxTdXBwb3J0OiAyNiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMyxcbiAgICBuZWlnaGJvcnM6IFsnTkMnLCAnR0EnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1N0cm9uZyBhbnRpLXN1ZmZyYWdlIGxlZ2lzbGF0aXZlIGJsb2MuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnTkMnLCBuYW1lOiAnTm9ydGggQ2Fyb2xpbmEnLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s3NzQsIDM4NF0sIFs5MTIsIDM3Nl0sIFs4OTIsIDQyNF0sIFs3NzQsIDQyNl1dLFxuICAgIGNlbnRyb2lkOiBbODQyLCA0MDJdLFxuICAgIGluaXRpYWxTdXBwb3J0OiAzNCwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMixcbiAgICBuZWlnaGJvcnM6IFsnVkEnLCAnVE4nLCAnR0EnLCAnU0MnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ05hcnJvd2x5IHRhYmxlZCByYXRpZmljYXRpb24gaW4gQXVndXN0IDE5MjAuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnVkEnLCBuYW1lOiAnVmlyZ2luaWEnLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s3OTIsIDM0Ml0sIFs4OTYsIDMyNl0sIFs5MTQsIDM3Nl0sIFs3ODYsIDM4NF1dLFxuICAgIGNlbnRyb2lkOiBbODU0LCAzNThdLFxuICAgIGluaXRpYWxTdXBwb3J0OiAzMiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMjUsXG4gICAgbmVpZ2hib3JzOiBbJ01EJywgJ1dWJywgJ0tZJywgJ1ROJywgJ05DJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdPcmdhbml6ZWQgc3VmZnJhZ2UgbGVhZ3VlcyBmYWNlZCBzdGlmZiBsZWdpc2xhdGl2ZSByZXNpc3RhbmNlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ1dWJywgbmFtZTogJ1dlc3QgVmlyZ2luaWEnLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s4MDQsIDI5NF0sIFs4NDgsIDMwMF0sIFs4MzYsIDM1MF0sIFs3OTAsIDM1Nl0sIFs3ODYsIDMyMl1dLFxuICAgIGNlbnRyb2lkOiBbODE2LCAzMjZdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA0OCwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMDUsXG4gICAgbmVpZ2hib3JzOiBbJ09IJywgJ1BBJywgJ01EJywgJ1ZBJywgJ0tZJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdEcmFtYXRpYyBNYXJjaCAxOTIwIHRpZS1icmVha2luZyByYXRpZmljYXRpb24hJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnTUQnLCBuYW1lOiAnTWFyeWxhbmQnLCByZWdpb246ICdzb3V0aCcsXG4gICAgcG9seWdvbjogW1s4NTQsIDI5NF0sIFs5MjAsIDI5Ml0sIFs5MjQsIDMyNl0sIFs4NjQsIDMyNl1dLFxuICAgIGNlbnRyb2lkOiBbODg4LCAzMTBdLFxuICAgIGNhbGxvdXRQb3M6IFs5ODgsIDM0Nl0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDM2LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4yLFxuICAgIG5laWdoYm9yczogWydQQScsICdERScsICdWQScsICdXViddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQm9yZGVyIHN0YXRlIG5leHQgdG8gV2FzaGluZ3RvbiwgRC5DLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ0RFJywgbmFtZTogJ0RlbGF3YXJlJywgcmVnaW9uOiAnc291dGgnLFxuICAgIHBvbHlnb246IFtbOTIwLCAyODZdLCBbOTQ0LCAyODZdLCBbOTQ4LCAzMjZdLCBbOTIyLCAzMjZdXSxcbiAgICBjZW50cm9pZDogWzkzNCwgMzA2XSxcbiAgICBjYWxsb3V0UG9zOiBbMTAxOCwgMzEyXSxcbiAgICBpbml0aWFsU3VwcG9ydDogNDAsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAxLjE1LFxuICAgIG5laWdoYm9yczogWydQQScsICdOSicsICdNRCddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnRmllcmNlbHkgZm91Z2h0IGJhdHRsZWdyb3VuZCBpbiBzcHJpbmcgMTkyMC4nLFxuICB9LFxuXG4gIC8vID09PSBOT1JUSEVBU1QgKDkgc3RhdGVzKSA9PT1cbiAge1xuICAgIGlkOiAnUEEnLCBuYW1lOiAnUGVubnN5bHZhbmlhJywgcmVnaW9uOiAnbm9ydGhlYXN0JyxcbiAgICBwb2x5Z29uOiBbWzgwNiwgMjM4XSwgWzkxOCwgMjMyXSwgWzkyMiwgMjkyXSwgWzgwNCwgMjk0XV0sXG4gICAgY2VudHJvaWQ6IFs4NjIsIDI2NF0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDU0LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4wLFxuICAgIG5laWdoYm9yczogWydOWScsICdOSicsICdERScsICdNRCcsICdXVicsICdPSCddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUmF0aWZpZWQgb24gSnVuZSAyNCwgMTkxOS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdOSicsIG5hbWU6ICdOZXcgSmVyc2V5JywgcmVnaW9uOiAnbm9ydGhlYXN0JyxcbiAgICBwb2x5Z29uOiBbWzkyMCwgMjM0XSwgWzk1MiwgMjM0XSwgWzk1NiwgMjg4XSwgWzkyMiwgMjg4XV0sXG4gICAgY2VudHJvaWQ6IFs5MzgsIDI2Ml0sXG4gICAgY2FsbG91dFBvczogWzEwMjAsIDI3NF0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDUwLCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4wNSxcbiAgICBuZWlnaGJvcnM6IFsnTlknLCAnUEEnLCAnREUnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1JhdGlmaWVkIGluIEZlYnJ1YXJ5IDE5MjAuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnTlknLCBuYW1lOiAnTmV3IFlvcmsnLCByZWdpb246ICdub3J0aGVhc3QnLFxuICAgIHBvbHlnb246IFtbODM0LCAxNzhdLCBbOTM4LCAxNThdLCBbOTU2LCAyMzJdLCBbODI0LCAyMzZdXSxcbiAgICBjZW50cm9pZDogWzg5NCwgMjAyXSxcbiAgICBpbml0aWFsU3VwcG9ydDogNTgsIGVhcmx5U3VmZnJhZ2U6IGZhbHNlLCBkaWZmaWN1bHR5OiAwLjk1LFxuICAgIG5laWdoYm9yczogWydWVCcsICdNQScsICdDVCcsICdOSicsICdQQSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnV29uIGZ1bGwgc3RhdGUgc3VmZnJhZ2UgaW4gMTkxN1x1MjAxNGNydWNpYWwgRWFzdGVybiBicmVha3Rocm91Z2ghJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnQ1QnLCBuYW1lOiAnQ29ubmVjdGljdXQnLCByZWdpb246ICdub3J0aGVhc3QnLFxuICAgIHBvbHlnb246IFtbOTU2LCAyMTJdLCBbMTAwMiwgMjA2XSwgWzEwMDQsIDIzNl0sIFs5NTYsIDI0MF1dLFxuICAgIGNlbnRyb2lkOiBbOTgwLCAyMjRdLFxuICAgIGNhbGxvdXRQb3M6IFsxMDUyLCAyNDRdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA0NiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMSxcbiAgICBuZWlnaGJvcnM6IFsnTlknLCAnTUEnLCAnUkknXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0dvdmVybm9yIHJlc2lzdGVkIGNhbGxpbmcgYSBzcGVjaWFsIHNlc3Npb24gdW50aWwgbGF0ZSAxOTIwLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ1JJJywgbmFtZTogJ1Job2RlIElzbGFuZCcsIHJlZ2lvbjogJ25vcnRoZWFzdCcsXG4gICAgcG9seWdvbjogW1sxMDAyLCAyMDRdLCBbMTAyNiwgMjAyXSwgWzEwMjgsIDIzMl0sIFsxMDA0LCAyMzRdXSxcbiAgICBjZW50cm9pZDogWzEwMTQsIDIxOF0sXG4gICAgY2FsbG91dFBvczogWzEwODIsIDIxNl0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDU0LCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4wLFxuICAgIG5laWdoYm9yczogWydDVCcsICdNQSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUmF0aWZpZWQgaW4gSmFudWFyeSAxOTIwLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ01BJywgbmFtZTogJ01hc3NhY2h1c2V0dHMnLCByZWdpb246ICdub3J0aGVhc3QnLFxuICAgIHBvbHlnb246IFtbOTU0LCAxODJdLCBbMTAzMiwgMTc0XSwgWzEwMzgsIDIwNF0sIFs5NTYsIDIxMl1dLFxuICAgIGNlbnRyb2lkOiBbOTk0LCAxOTRdLFxuICAgIGNhbGxvdXRQb3M6IFsxMDg0LCAxODRdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA1NiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMCxcbiAgICBuZWlnaGJvcnM6IFsnTlknLCAnVlQnLCAnTkgnLCAnUkknLCAnQ1QnXSxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1JhdGlmaWVkIG9uIEp1bmUgMjUsIDE5MTkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnVlQnLCBuYW1lOiAnVmVybW9udCcsIHJlZ2lvbjogJ25vcnRoZWFzdCcsXG4gICAgcG9seWdvbjogW1s5MzgsIDEyNF0sIFs5NzYsIDEyMl0sIFs5NzgsIDE4MF0sIFs5NDYsIDE4Ml1dLFxuICAgIGNlbnRyb2lkOiBbOTYwLCAxNTJdLFxuICAgIGluaXRpYWxTdXBwb3J0OiA0NiwgZWFybHlTdWZmcmFnZTogZmFsc2UsIGRpZmZpY3VsdHk6IDEuMDUsXG4gICAgbmVpZ2hib3JzOiBbJ05ZJywgJ05IJywgJ01BJ10sXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdEZWJhdGVkIHNwZWNpYWwgc2Vzc2lvbiB0aHJvdWdob3V0IDE5MjAuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnTkgnLCBuYW1lOiAnTmV3IEhhbXBzaGlyZScsIHJlZ2lvbjogJ25vcnRoZWFzdCcsXG4gICAgcG9seWdvbjogW1s5NzYsIDExOF0sIFsxMDEyLCAxMjJdLCBbMTAxOCwgMTc2XSwgWzk3OCwgMTgwXV0sXG4gICAgY2VudHJvaWQ6IFs5OTYsIDE1MF0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDUyLCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4wLFxuICAgIG5laWdoYm9yczogWydWVCcsICdNRScsICdNQSddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUmF0aWZpZWQgaW4gU2VwdGVtYmVyIDE5MTkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnTUUnLCBuYW1lOiAnTWFpbmUnLCByZWdpb246ICdub3J0aGVhc3QnLFxuICAgIHBvbHlnb246IFtbMTAxMiwgNjJdLCBbMTA2OCwgNzJdLCBbMTA4NiwgMTIyXSwgWzEwMzQsIDE2Nl0sIFsxMDEyLCAxMjJdXSxcbiAgICBjZW50cm9pZDogWzEwNDQsIDExNF0sXG4gICAgaW5pdGlhbFN1cHBvcnQ6IDUyLCBlYXJseVN1ZmZyYWdlOiBmYWxzZSwgZGlmZmljdWx0eTogMS4wLFxuICAgIG5laWdoYm9yczogWydOSCddLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUmF0aWZpZWQgaW4gTm92ZW1iZXIgMTkxOS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNUQVRFX0JZX0lEOiBSZWNvcmQ8c3RyaW5nLCBTdGF0ZURlZmluaXRpb24+ID0gT2JqZWN0LmZyb21FbnRyaWVzKFxuICBVU19TVEFURVMubWFwKChzKSA9PiBbcy5pZCwgc10pXG4pO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHtcbiAgQ2FtcGFpZ25QaGFzZSxcbiAgQ2FtcGFpZ25TbmFwc2hvdCxcbiAgUmVnaW9uSWQsXG4gIFNjcmVlbk1vZGUsXG4gIFN0YXRlUnVudGltZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgUkVHSU9OX05BTUVTLCBTVEFURV9CWV9JRCwgVFVSTl9TQ0hFRFVMRSwgVVNfU1RBVEVTIH0gZnJvbSAnLi4vZGF0YS91c1N0YXRlcyc7XG5cbmV4cG9ydCBjb25zdCBSQVRJRllfVEhSRVNIT0xEID0gNzU7XG5leHBvcnQgY29uc3QgVEFSR0VUX1JBVElGSUNBVElPTlMgPSAzNjtcbmNvbnN0IEhJR0hfU0NPUkVfS0VZID0gJ21hcmNoX3JhdGlmaWNhdGlvbl9oaWdoX3Njb3JlJztcblxuZXhwb3J0IGludGVyZmFjZSBGbG9hdGluZ0ZlZWRiYWNrRXZlbnQge1xuICBzdGF0ZUlkOiBzdHJpbmc7XG4gIHRleHQ6IHN0cmluZztcbiAgY29sb3I6IHN0cmluZztcbn1cblxuZXhwb3J0IGNsYXNzIENhbXBhaWduRW5naW5lIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBwaGFzZTogQ2FtcGFpZ25QaGFzZSA9ICdmZWRlcmFsJztcbiAgcHVibGljIHR1cm4gPSAxO1xuICBwdWJsaWMgcmVhZG9ubHkgbWF4VHVybnMgPSBUVVJOX1NDSEVEVUxFLmxlbmd0aDtcbiAgcHVibGljIGZlZGVyYWxQcmVzc3VyZSA9IDI1O1xuICBwdWJsaWMgZnVuZHMgPSA4NTtcbiAgcHVibGljIHNwZWFrZXJzID0gMztcbiAgcHVibGljIGZseWVycyA9IDM7XG4gIHB1YmxpYyBjb2FsaXRpb25zID0gMjtcbiAgcHVibGljIGZ1bmRyYWlzZWRUaGlzVHVybiA9IGZhbHNlO1xuICBwdWJsaWMgZGVsYXllZFJlZ2lvbjogUmVnaW9uSWQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHNlbGVjdGVkU3RhdGVJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBkZWNpc2l2ZVN0YXRlTmFtZTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyB3b24gPSBmYWxzZTtcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGhpZ2hTY29yZSA9IDA7XG4gIHB1YmxpYyBsYXN0SGVhZGxpbmUgPSBUVVJOX1NDSEVEVUxFWzBdLmhlYWRsaW5lO1xuICBwdWJsaWMgbGFzdEhlYWRsaW5lVG9uZTogJ25vcm1hbCcgfCAnd2FybicgfCAnY2VsZWJyYXRlJyA9ICdub3JtYWwnO1xuXG4gIHB1YmxpYyBzdGF0ZXM6IFJlY29yZDxzdHJpbmcsIFN0YXRlUnVudGltZT4gPSB7fTtcbiAgcHJpdmF0ZSBybmdTZWVkID0gMTkxMztcbiAgcHJpdmF0ZSBzaW1BY2N1bXVsYXRvciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnJlc2V0Q2FtcGFpZ24oJ3RpdGxlJyk7XG4gICAgdm9pZCB0aGlzLmh5ZHJhdGVIaWdoU2NvcmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgaHlkcmF0ZUhpZ2hTY29yZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGxvYWRTdGF0ZTxudW1iZXI+KEhJR0hfU0NPUkVfS0VZLCAwKTtcbiAgICBpZiAoTnVtYmVyLmlzRmluaXRlKHNhdmVkKSAmJiBzYXZlZCA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHNhdmVkO1xuICAgICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIHRoaXMucm5nU2VlZCA9ICh0aGlzLnJuZ1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU2VlZCAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRDYW1wYWlnbihpbml0aWFsU2NyZWVuOiBTY3JlZW5Nb2RlID0gJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSBpbml0aWFsU2NyZWVuO1xuICAgIHRoaXMucGhhc2UgPSAnZmVkZXJhbCc7XG4gICAgdGhpcy50dXJuID0gMTtcbiAgICB0aGlzLmZlZGVyYWxQcmVzc3VyZSA9IDI1O1xuICAgIHRoaXMuZnVuZHMgPSA4NTtcbiAgICB0aGlzLnNwZWFrZXJzID0gMztcbiAgICB0aGlzLmZseWVycyA9IDM7XG4gICAgdGhpcy5jb2FsaXRpb25zID0gMjtcbiAgICB0aGlzLmZ1bmRyYWlzZWRUaGlzVHVybiA9IGZhbHNlO1xuICAgIHRoaXMuZGVsYXllZFJlZ2lvbiA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZFN0YXRlSWQgPSBudWxsO1xuICAgIHRoaXMuZGVjaXNpdmVTdGF0ZU5hbWUgPSBudWxsO1xuICAgIHRoaXMud29uID0gZmFsc2U7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5ybmdTZWVkID0gMTkxMyArIE1hdGguZmxvb3IoRGF0ZS5ub3coKSAlIDEwMDAwKTtcbiAgICB0aGlzLmxhc3RIZWFkbGluZSA9IFRVUk5fU0NIRURVTEVbMF0uaGVhZGxpbmU7XG4gICAgdGhpcy5sYXN0SGVhZGxpbmVUb25lID0gJ25vcm1hbCc7XG5cbiAgICB0aGlzLnN0YXRlcyA9IHt9O1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFVTX1NUQVRFUykge1xuICAgICAgdGhpcy5zdGF0ZXNbZGVmLmlkXSA9IHtcbiAgICAgICAgaWQ6IGRlZi5pZCxcbiAgICAgICAgbmFtZTogZGVmLm5hbWUsXG4gICAgICAgIHJlZ2lvbjogZGVmLnJlZ2lvbixcbiAgICAgICAgc3VwcG9ydDogZGVmLmluaXRpYWxTdXBwb3J0LFxuICAgICAgICBzdGF0dXM6IGRlZi5lYXJseVN1ZmZyYWdlID8gJ2dyYXNzcm9vdHMnIDogJ3VuY29tbWl0dGVkJyxcbiAgICAgICAgb3Bwb3NpdGlvbkFjdGl2ZTogZmFsc2UsXG4gICAgICAgIGFjdGVkVGhpc1R1cm46IGZhbHNlLFxuICAgICAgICByYXRpZmllZFR1cm46IG51bGwsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydENhbXBhaWduKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnJlc2V0Q2FtcGFpZ24oJ3BsYXlpbmcnKTtcbiAgICAgIHRoaXMuc2VsZWN0U3RhdGUoJ0lMJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNlbGVjdFN0YXRlKHN0YXRlSWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoc3RhdGVJZCAhPT0gbnVsbCAmJiAhdGhpcy5zdGF0ZXNbc3RhdGVJZF0pIHJldHVybjtcbiAgICB0aGlzLnNlbGVjdGVkU3RhdGVJZCA9IHN0YXRlSWQ7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UmF0aWZpZWRDb3VudCgpOiBudW1iZXIge1xuICAgIGxldCBjb3VudCA9IDA7XG4gICAgZm9yIChjb25zdCBzdCBvZiBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGVzKSkge1xuICAgICAgaWYgKHN0LnN0YXR1cyA9PT0gJ3JhdGlmaWVkJykgY291bnQrKztcbiAgICB9XG4gICAgcmV0dXJuIGNvdW50O1xuICB9XG5cbiAgcHVibGljIGdldEdyYXNzcm9vdHNDb3VudCgpOiBudW1iZXIge1xuICAgIGxldCBjb3VudCA9IDA7XG4gICAgZm9yIChjb25zdCBzdCBvZiBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGVzKSkge1xuICAgICAgaWYgKHN0LnN0YXR1cyA9PT0gJ2dyYXNzcm9vdHMnIHx8IHN0LnN0YXR1cyA9PT0gJ3JhdGlmaWVkJykgY291bnQrKztcbiAgICB9XG4gICAgcmV0dXJuIGNvdW50O1xuICB9XG5cbiAgcHVibGljIGdldERhdGVMYWJlbCh0dXJuTnVtYmVyID0gdGhpcy50dXJuKTogc3RyaW5nIHtcbiAgICBjb25zdCBpZHggPSBNYXRoLm1heCgwLCBNYXRoLm1pbihUVVJOX1NDSEVEVUxFLmxlbmd0aCAtIDEsIHR1cm5OdW1iZXIgLSAxKSk7XG4gICAgcmV0dXJuIFRVUk5fU0NIRURVTEVbaWR4XS5sYWJlbDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTcGVha2VyQ29zdChzdGF0ZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zdGF0ZXNbc3RhdGVJZF07XG4gICAgaWYgKCFzdCkgcmV0dXJuIDE1O1xuICAgIHJldHVybiAxNSArICh0aGlzLmRlbGF5ZWRSZWdpb24gPT09IHN0LnJlZ2lvbiA/IDEwIDogMCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Rmx5ZXJDb3N0KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIDEwO1xuICB9XG5cbiAgcHVibGljIGdldENvYWxpdGlvbkNvc3Qoc3RhdGVJZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGVzW3N0YXRlSWRdO1xuICAgIGlmICghc3QpIHJldHVybiAyNTtcbiAgICByZXR1cm4gMjUgKyAodGhpcy5kZWxheWVkUmVnaW9uID09PSBzdC5yZWdpb24gPyAxMCA6IDApO1xuICB9XG5cbiAgcHVibGljIGdldEZ1bmRyYWlzZXJHYWluKCk6IG51bWJlciB7XG4gICAgY29uc3Qgc3VwcG9ydGl2ZSA9IHRoaXMuZ2V0R3Jhc3Nyb290c0NvdW50KCk7XG4gICAgcmV0dXJuIDI1ICsgTWF0aC5taW4oMzUsIHN1cHBvcnRpdmUgKiAyKTtcbiAgfVxuXG4gIHB1YmxpYyBzZW5kU3BlYWtlcihzdGF0ZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zdGF0ZXNbc3RhdGVJZF07XG4gICAgY29uc3QgZGVmID0gU1RBVEVfQllfSURbc3RhdGVJZF07XG4gICAgaWYgKCFzdCB8fCAhZGVmIHx8IHN0LnN0YXR1cyA9PT0gJ3JhdGlmaWVkJykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0U3BlYWtlckNvc3Qoc3RhdGVJZCk7XG4gICAgaWYgKHRoaXMuZnVuZHMgPCBjb3N0IHx8IHRoaXMuc3BlYWtlcnMgPCAxKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmZ1bmRzIC09IGNvc3Q7XG4gICAgdGhpcy5zcGVha2VycyAtPSAxO1xuICAgIHN0LmFjdGVkVGhpc1R1cm4gPSB0cnVlO1xuXG4gICAgbGV0IGdhaW4gPSBNYXRoLnJvdW5kKDIyIC8gZGVmLmRpZmZpY3VsdHkpO1xuICAgIGlmIChzdC5vcHBvc2l0aW9uQWN0aXZlKSB7XG4gICAgICBnYWluID0gTWF0aC5tYXgoOCwgTWF0aC5yb3VuZChnYWluICogMC42KSk7XG4gICAgfVxuICAgIHN0LnN1cHBvcnQgPSBNYXRoLm1pbigxMDAsIHN0LnN1cHBvcnQgKyBnYWluKTtcblxuICAgIC8vIFN1YnRsZSBncmFzc3Jvb3RzIHNwaWxsb3ZlciB0byBuZWlnaGJvcmluZyBzdGF0ZXNcbiAgICBmb3IgKGNvbnN0IG5JZCBvZiBkZWYubmVpZ2hib3JzKSB7XG4gICAgICBjb25zdCBuYiA9IHRoaXMuc3RhdGVzW25JZF07XG4gICAgICBpZiAobmIgJiYgbmIuc3RhdHVzICE9PSAncmF0aWZpZWQnKSB7XG4gICAgICAgIG5iLnN1cHBvcnQgPSBNYXRoLm1pbigxMDAsIG5iLnN1cHBvcnQgKyAyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ZlZGVyYWwnKSB7XG4gICAgICB0aGlzLmFkZEZlZGVyYWxQcmVzc3VyZSg1KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIHtcbiAgICAgIHN0YXRlSWQsXG4gICAgICB0ZXh0OiBgKyR7Z2Fpbn0lIFN1cHBvcnRgLFxuICAgICAgY29sb3I6ICcjNTMyNjc1JyxcbiAgICB9IHNhdGlzZmllcyBGbG9hdGluZ0ZlZWRiYWNrRXZlbnQpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3JhbGx5Jyk7XG5cbiAgICB0aGlzLnNldEhlYWRsaW5lKFxuICAgICAgYFNwZWFrZXJzIGVuZXJnaXplZCAke3N0Lm5hbWV9ICgrJHtnYWlufSUgbGVnaXNsYXRpdmUgc3VwcG9ydCkuYCxcbiAgICAgICdub3JtYWwnXG4gICAgKTtcbiAgICB0aGlzLmV2YWx1YXRlU3RhdGVQcm9ncmVzc2lvbihzdGF0ZUlkKTtcbiAgICB0aGlzLnJlY29tcHV0ZVNjb3JlKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcHJpbnRGbHllcnMoc3RhdGVJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGVzW3N0YXRlSWRdO1xuICAgIGNvbnN0IGRlZiA9IFNUQVRFX0JZX0lEW3N0YXRlSWRdO1xuICAgIGlmICghc3QgfHwgIWRlZiB8fCBzdC5zdGF0dXMgPT09ICdyYXRpZmllZCcpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGNvc3QgPSB0aGlzLmdldEZseWVyQ29zdCgpO1xuICAgIGlmICh0aGlzLmZ1bmRzIDwgY29zdCB8fCB0aGlzLmZseWVycyA8IDEpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuZnVuZHMgLT0gY29zdDtcbiAgICB0aGlzLmZseWVycyAtPSAxO1xuICAgIHN0LmFjdGVkVGhpc1R1cm4gPSB0cnVlO1xuXG4gICAgbGV0IGdhaW4gPSBNYXRoLnJvdW5kKDE0IC8gZGVmLmRpZmZpY3VsdHkpO1xuICAgIGlmIChzdC5vcHBvc2l0aW9uQWN0aXZlKSB7XG4gICAgICBnYWluID0gTWF0aC5tYXgoNiwgTWF0aC5yb3VuZChnYWluICogMC42NSkpO1xuICAgIH1cbiAgICBzdC5zdXBwb3J0ID0gTWF0aC5taW4oMTAwLCBzdC5zdXBwb3J0ICsgZ2Fpbik7XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ZlZGVyYWwnKSB7XG4gICAgICB0aGlzLmFkZEZlZGVyYWxQcmVzc3VyZSg0KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIHtcbiAgICAgIHN0YXRlSWQsXG4gICAgICB0ZXh0OiBgKyR7Z2Fpbn0lIEZseWVyc2AsXG4gICAgICBjb2xvcjogJyM3NjQ0OWUnLFxuICAgIH0gc2F0aXNmaWVzIEZsb2F0aW5nRmVlZGJhY2tFdmVudCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZmx5ZXInKTtcblxuICAgIHRoaXMuc2V0SGVhZGxpbmUoXG4gICAgICBgTG9jYWwgcHJlc3NlcyBkaXN0cmlidXRlZCBzdWZmcmFnZSBmbHllcnMgYWNyb3NzICR7c3QubmFtZX0gKCske2dhaW59JSkuYCxcbiAgICAgICdub3JtYWwnXG4gICAgKTtcbiAgICB0aGlzLmV2YWx1YXRlU3RhdGVQcm9ncmVzc2lvbihzdGF0ZUlkKTtcbiAgICB0aGlzLnJlY29tcHV0ZVNjb3JlKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZGVwbG95Q29hbGl0aW9uKHN0YXRlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnN0YXRlc1tzdGF0ZUlkXTtcbiAgICBjb25zdCBkZWYgPSBTVEFURV9CWV9JRFtzdGF0ZUlkXTtcbiAgICBpZiAoIXN0IHx8ICFkZWYgfHwgc3Quc3RhdHVzID09PSAncmF0aWZpZWQnKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBjb3N0ID0gdGhpcy5nZXRDb2FsaXRpb25Db3N0KHN0YXRlSWQpO1xuICAgIGlmICh0aGlzLmZ1bmRzIDwgY29zdCB8fCB0aGlzLmNvYWxpdGlvbnMgPCAxKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmZ1bmRzIC09IGNvc3Q7XG4gICAgdGhpcy5jb2FsaXRpb25zIC09IDE7XG4gICAgc3QuYWN0ZWRUaGlzVHVybiA9IHRydWU7XG5cbiAgICBjb25zdCBjbGVhcmVkT3BwID0gc3Qub3Bwb3NpdGlvbkFjdGl2ZTtcbiAgICBzdC5vcHBvc2l0aW9uQWN0aXZlID0gZmFsc2U7XG5cbiAgICBjb25zdCBnYWluID0gTWF0aC5yb3VuZCgyNiAvIGRlZi5kaWZmaWN1bHR5KTtcbiAgICBzdC5zdXBwb3J0ID0gTWF0aC5taW4oMTAwLCBzdC5zdXBwb3J0ICsgZ2Fpbik7XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ZlZGVyYWwnKSB7XG4gICAgICB0aGlzLmFkZEZlZGVyYWxQcmVzc3VyZSg4KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIHtcbiAgICAgIHN0YXRlSWQsXG4gICAgICB0ZXh0OiBjbGVhcmVkT3BwID8gYE9wcG9zaXRpb24gQ2xlYXJlZCEgKyR7Z2Fpbn0lYCA6IGArJHtnYWlufSUgQ29hbGl0aW9uYCxcbiAgICAgIGNvbG9yOiAnI2I4N2MxNCcsXG4gICAgfSBzYXRpc2ZpZXMgRmxvYXRpbmdGZWVkYmFja0V2ZW50KTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdnYXZlbCcpO1xuXG4gICAgdGhpcy5zZXRIZWFkbGluZShcbiAgICAgIGNsZWFyZWRPcHBcbiAgICAgICAgPyBgTG9iYnlpbmcgY29hbGl0aW9uIGJyb2tlIG9wcG9zaXRpb24gaW4gJHtzdC5uYW1lfSAoKyR7Z2Fpbn0lIHN1cHBvcnQpIWBcbiAgICAgICAgOiBgTG9iYnlpbmcgY29hbGl0aW9uIHJhbGxpZWQgbGVnaXNsYXRvcnMgaW4gJHtzdC5uYW1lfSAoKyR7Z2Fpbn0lIHN1cHBvcnQpLmAsXG4gICAgICBjbGVhcmVkT3BwID8gJ2NlbGVicmF0ZScgOiAnbm9ybWFsJ1xuICAgICk7XG5cbiAgICAvLyBDb2FsaXRpb24gY2FuIGZvcmNlIGEgcmF0aWZpY2F0aW9uIHZvdGUgYXQgPj0gNzAlIGR1cmluZyBQaGFzZSAyIVxuICAgIHRoaXMuZXZhbHVhdGVTdGF0ZVByb2dyZXNzaW9uKHN0YXRlSWQsIHRydWUpO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBob3N0UGFybG9yRnVuZHJhaXNlcigpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmZ1bmRyYWlzZWRUaGlzVHVybikgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGdhaW4gPSB0aGlzLmdldEZ1bmRyYWlzZXJHYWluKCk7XG4gICAgdGhpcy5mdW5kcyArPSBnYWluO1xuICAgIHRoaXMuZnVuZHJhaXNlZFRoaXNUdXJuID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdyYWxseScpO1xuICAgIHRoaXMuc2V0SGVhZGxpbmUoXG4gICAgICBgVGlja2V0ZWQgcGFybG9yIHJhbGxpZXMgJiBzdWZmcmFnaXN0IHRlYXMgcmFpc2VkICskJHtnYWlufSBpbiBjYW1wYWlnbiBmdW5kcyFgLFxuICAgICAgJ2NlbGVicmF0ZSdcbiAgICApO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJ1bk5hdGlvbmFsUHVzaCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdmZWRlcmFsJykge1xuICAgICAgaWYgKHRoaXMuZnVuZHMgPCAyMCB8fCB0aGlzLmNvYWxpdGlvbnMgPCAxKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLmZ1bmRzIC09IDIwO1xuICAgICAgdGhpcy5jb2FsaXRpb25zIC09IDE7XG4gICAgICB0aGlzLmFkZEZlZGVyYWxQcmVzc3VyZSgyMCk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdyYWxseScpO1xuICAgICAgaWYgKHRoaXMucGhhc2UgPT09ICdmZWRlcmFsJykge1xuICAgICAgICB0aGlzLnNldEhlYWRsaW5lKFxuICAgICAgICAgIGBOYXRpb25hbCBTdWZmcmFnZSBQYXJhZGUgJiBXYXNoaW5ndG9uIGxvYmJ5aW5nIHJhaXNlZCBDb25ncmVzc2lvbmFsIHByZXNzdXJlIHRvICR7dGhpcy5mZWRlcmFsUHJlc3N1cmV9JSFgLFxuICAgICAgICAgICdjZWxlYnJhdGUnXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICB0aGlzLnJlY29tcHV0ZVNjb3JlKCk7XG4gICAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIFBoYXNlIDI6IE5hdGlvbmFsIFByZXNzIEJsaXR6ICgrOSUgdG8gMyBjbG9zZXN0IHVucmF0aWZpZWQgc3RhdGVzKVxuICAgIGlmICh0aGlzLmZ1bmRzIDwgMjUgfHwgdGhpcy5mbHllcnMgPCAxKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5mdW5kcyAtPSAyNTtcbiAgICB0aGlzLmZseWVycyAtPSAxO1xuXG4gICAgY29uc3QgY2FuZGlkYXRlcyA9IE9iamVjdC52YWx1ZXModGhpcy5zdGF0ZXMpXG4gICAgICAuZmlsdGVyKChzKSA9PiBzLnN0YXR1cyAhPT0gJ3JhdGlmaWVkJylcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBiLnN1cHBvcnQgLSBhLnN1cHBvcnQpXG4gICAgICAuc2xpY2UoMCwgMyk7XG5cbiAgICBjb25zdCBuYW1lczogc3RyaW5nW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIGNhbmRpZGF0ZXMpIHtcbiAgICAgIHN0LnN1cHBvcnQgPSBNYXRoLm1pbigxMDAsIHN0LnN1cHBvcnQgKyA5KTtcbiAgICAgIG5hbWVzLnB1c2goc3QuaWQpO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICAgIHN0YXRlSWQ6IHN0LmlkLFxuICAgICAgICB0ZXh0OiAnKzklIFByZXNzIEJsaXR6JyxcbiAgICAgICAgY29sb3I6ICcjNTMyNjc1JyxcbiAgICAgIH0gc2F0aXNmaWVzIEZsb2F0aW5nRmVlZGJhY2tFdmVudCk7XG4gICAgICB0aGlzLmV2YWx1YXRlU3RhdGVQcm9ncmVzc2lvbihzdC5pZCk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZmx5ZXInKTtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zZXRIZWFkbGluZShcbiAgICAgICAgYE5hdGlvbmFsIFByZXNzIEJsaXR6IGJvb3N0ZWQgc3VwcG9ydCBpbiAke25hbWVzLmpvaW4oJywgJyl9ICgrOSUgZWFjaCkhYCxcbiAgICAgICAgJ2NlbGVicmF0ZSdcbiAgICAgICk7XG4gICAgfVxuICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkRmVkZXJhbFByZXNzdXJlKGFtb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGhhc2UgIT09ICdmZWRlcmFsJykgcmV0dXJuO1xuICAgIHRoaXMuZmVkZXJhbFByZXNzdXJlID0gTWF0aC5taW4oMTAwLCB0aGlzLmZlZGVyYWxQcmVzc3VyZSArIGFtb3VudCk7XG4gICAgaWYgKHRoaXMuZmVkZXJhbFByZXNzdXJlID49IDEwMCkge1xuICAgICAgdGhpcy51bmxvY2tSYXRpZmljYXRpb25QaGFzZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdW5sb2NrUmF0aWZpY2F0aW9uUGhhc2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdyYXRpZmljYXRpb24nKSByZXR1cm47XG4gICAgdGhpcy5waGFzZSA9ICdyYXRpZmljYXRpb24nO1xuICAgIHRoaXMuZmVkZXJhbFByZXNzdXJlID0gMTAwO1xuICAgIHRoaXMuZW1pdCgnY29uZ3Jlc3NQYXNzZWQnKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG5cbiAgICAvLyBJbW1lZGlhdGVseSByYXRpZnkgYW55IHN0YXRlcyBhbHJlYWR5ID49IFJBVElGWV9USFJFU0hPTEQgKGxpa2UgZWFybHkgd2VzdGVybiBzdWZmcmFnZSBzdGF0ZXMhKVxuICAgIGNvbnN0IGF1dG9SYXRpZmllZDogc3RyaW5nW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIE9iamVjdC52YWx1ZXModGhpcy5zdGF0ZXMpKSB7XG4gICAgICBpZiAoc3Quc3VwcG9ydCA+PSBSQVRJRllfVEhSRVNIT0xEICYmIHN0LnN0YXR1cyAhPT0gJ3JhdGlmaWVkJykge1xuICAgICAgICB0aGlzLnJhdGlmeVN0YXRlKHN0LmlkLCBmYWxzZSk7XG4gICAgICAgIGF1dG9SYXRpZmllZC5wdXNoKHN0LmlkKTtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAnZ2FtZW92ZXInKSBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zZXRIZWFkbGluZShcbiAgICAgICAgYENPTkdSRVNTIFBBU1NFUyBUSEUgMTlUSCBBTUVORE1FTlQhICR7YXV0b1JhdGlmaWVkLmxlbmd0aH0gc3Ryb25naG9sZCBzdGF0ZXMgaW1tZWRpYXRlbHkgcmF0aWZpZWRcdTIwMTRzZWN1cmUgMzYgdG90YWwhYCxcbiAgICAgICAgJ2NlbGVicmF0ZSdcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBldmFsdWF0ZVN0YXRlUHJvZ3Jlc3Npb24oc3RhdGVJZDogc3RyaW5nLCBjb2FsaXRpb25QdXNoID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGVzW3N0YXRlSWRdO1xuICAgIGlmICghc3QgfHwgc3Quc3RhdHVzID09PSAncmF0aWZpZWQnKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ZlZGVyYWwnKSB7XG4gICAgICBpZiAoc3Quc3RhdHVzID09PSAndW5jb21taXR0ZWQnICYmIHN0LnN1cHBvcnQgPj0gNzIpIHtcbiAgICAgICAgc3Quc3RhdHVzID0gJ2dyYXNzcm9vdHMnO1xuICAgICAgICB0aGlzLmFkZEZlZGVyYWxQcmVzc3VyZSg2KTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAncmliYm9uJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywge1xuICAgICAgICAgIHN0YXRlSWQsXG4gICAgICAgICAgdGV4dDogJ0dyYXNzcm9vdHMgV2luISArNiUgQ29uZ3Jlc3MnLFxuICAgICAgICAgIGNvbG9yOiAnI2M4OTQyZCcsXG4gICAgICAgIH0gc2F0aXNmaWVzIEZsb2F0aW5nRmVlZGJhY2tFdmVudCk7XG4gICAgICAgIGlmICh0aGlzLnBoYXNlID09PSAnZmVkZXJhbCcpIHtcbiAgICAgICAgICB0aGlzLnNldEhlYWRsaW5lKFxuICAgICAgICAgICAgYCR7c3QubmFtZX0gYWNoaWV2ZWQgYSBHcmFzc3Jvb3RzIFN1ZmZyYWdlIFZpY3RvcnkhICgrNiUgQ29uZ3Jlc3Npb25hbCBQcmVzc3VyZSlgLFxuICAgICAgICAgICAgJ2NlbGVicmF0ZSdcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHRocmVzaG9sZCA9IGNvYWxpdGlvblB1c2ggPyBSQVRJRllfVEhSRVNIT0xEIC0gNSA6IFJBVElGWV9USFJFU0hPTEQ7XG4gICAgICBpZiAoc3Quc3VwcG9ydCA+PSB0aHJlc2hvbGQpIHtcbiAgICAgICAgdGhpcy5yYXRpZnlTdGF0ZShzdGF0ZUlkLCB0cnVlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJhdGlmeVN0YXRlKHN0YXRlSWQ6IHN0cmluZywgYW5ub3VuY2VTaW5nbGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGVzW3N0YXRlSWRdO1xuICAgIGlmICghc3QgfHwgc3Quc3RhdHVzID09PSAncmF0aWZpZWQnKSByZXR1cm47XG4gICAgc3Quc3RhdHVzID0gJ3JhdGlmaWVkJztcbiAgICBzdC5vcHBvc2l0aW9uQWN0aXZlID0gZmFsc2U7XG4gICAgc3Quc3VwcG9ydCA9IE1hdGgubWF4KHN0LnN1cHBvcnQsIDEwMCk7XG4gICAgc3QucmF0aWZpZWRUdXJuID0gdGhpcy50dXJuO1xuXG4gICAgdGhpcy5lbWl0KCdyaWJib25QaW5uZWQnLCBzdGF0ZUlkKTtcbiAgICBpZiAoYW5ub3VuY2VTaW5nbGUpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3JpYmJvbicpO1xuICAgIH1cblxuICAgIGNvbnN0IHRvdGFsID0gdGhpcy5nZXRSYXRpZmllZENvdW50KCk7XG4gICAgaWYgKHRvdGFsID49IFRBUkdFVF9SQVRJRklDQVRJT05TICYmIHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZGVjaXNpdmVTdGF0ZU5hbWUgPSBzdC5uYW1lO1xuICAgICAgdGhpcy53b24gPSB0cnVlO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5yZWNvbXB1dGVTY29yZSgpO1xuICAgICAgdm9pZCB0aGlzLnBlcnNpc3RIaWdoU2NvcmUoKTtcbiAgICAgIHRoaXMuc2V0SGVhZGxpbmUoXG4gICAgICAgIGBWSUNUT1JZISAke3N0Lm5hbWV9IGlzIHRoZSBkZWNpc2l2ZSAzNnRoIHN0YXRlXHUyMDE0dGhlIDE5dGggQW1lbmRtZW50IGlzIG5vdyBsYXchYCxcbiAgICAgICAgJ2NlbGVicmF0ZSdcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG4gICAgICB0aGlzLmVtaXQoJ2NhbXBhaWduRW5kZWQnLCB7IHdvbjogdHJ1ZSwgZGVjaXNpdmVTdGF0ZTogc3QubmFtZSB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoYW5ub3VuY2VTaW5nbGUpIHtcbiAgICAgIHRoaXMuc2V0SGVhZGxpbmUoXG4gICAgICAgIGAke3N0Lm5hbWV9IFJBVElGSUVEIHRoZSAxOXRoIEFtZW5kbWVudCEgKCR7dG90YWx9IC8gJHtUQVJHRVRfUkFUSUZJQ0FUSU9OU30gc3RhdGVzIHBpbm5lZClgLFxuICAgICAgICAnY2VsZWJyYXRlJ1xuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVR1cm4oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIC8vIENoZWNrIGRlYWRsaW5lIEJFRk9SRSBhZHZhbmNpbmcgcGFzdCBBdWcgMTkyMFxuICAgIGlmICh0aGlzLnR1cm4gPj0gdGhpcy5tYXhUdXJucykge1xuICAgICAgdGhpcy53b24gPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMucmVjb21wdXRlU2NvcmUoKTtcbiAgICAgIHZvaWQgdGhpcy5wZXJzaXN0SGlnaFNjb3JlKCk7XG4gICAgICB0aGlzLnNldEhlYWRsaW5lKFxuICAgICAgICBgQXVndXN0IDE5MjAgcGFzc2VkIHdpdGggJHt0aGlzLmdldFJhdGlmaWVkQ291bnQoKX0gLyAke1RBUkdFVF9SQVRJRklDQVRJT05TfSBzdGF0ZXMgcmF0aWZpZWQuYCxcbiAgICAgICAgJ3dhcm4nXG4gICAgICApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZ2F2ZWwnKTtcbiAgICAgIHRoaXMuZW1pdCgnY2FtcGFpZ25FbmRlZCcsIHsgd29uOiBmYWxzZSwgZGVjaXNpdmVTdGF0ZTogbnVsbCB9KTtcbiAgICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMudHVybiArPSAxO1xuICAgIHRoaXMuZnVuZHJhaXNlZFRoaXNUdXJuID0gZmFsc2U7XG5cbiAgICAvLyBSZXBsZW5pc2ggc2Vhc29uYWwgcmVzb3VyY2VzXG4gICAgY29uc3QgZ3Jhc3Nyb290c0JvbnVzID0gTWF0aC5mbG9vcih0aGlzLmdldEdyYXNzcm9vdHNDb3VudCgpIC8gNik7XG4gICAgY29uc3QgcGFzc2l2ZUZ1bmRzID0gMjQgKyBncmFzc3Jvb3RzQm9udXMgKiA1O1xuICAgIHRoaXMuZnVuZHMgKz0gcGFzc2l2ZUZ1bmRzO1xuICAgIHRoaXMuc3BlYWtlcnMgPSB0aGlzLnBoYXNlID09PSAncmF0aWZpY2F0aW9uJyA/IDQgOiAzO1xuICAgIHRoaXMuZmx5ZXJzID0gdGhpcy5waGFzZSA9PT0gJ3JhdGlmaWNhdGlvbicgPyA0IDogMztcbiAgICB0aGlzLmNvYWxpdGlvbnMgPSB0aGlzLnBoYXNlID09PSAncmF0aWZpY2F0aW9uJyA/IDMgOiAyO1xuXG4gICAgZm9yIChjb25zdCBzdCBvZiBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGVzKSkge1xuICAgICAgc3QuYWN0ZWRUaGlzVHVybiA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8vIEhpc3RvcmljYWwgbnVkZ2U6IGJ5IEp1bmUgMTkxOSAoVHVybiAxNCksIGlmIGZlZGVyYWwgcHJlc3N1cmUgPj0gODAlLCBDb25ncmVzcyB2b3RlcyFcbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ZlZGVyYWwnICYmIHRoaXMudHVybiA+PSAxNCAmJiB0aGlzLmZlZGVyYWxQcmVzc3VyZSA+PSA4MCkge1xuICAgICAgdGhpcy51bmxvY2tSYXRpZmljYXRpb25QaGFzZSgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5waGFzZSA9PT0gJ2ZlZGVyYWwnKSB7XG4gICAgICAvLyBHcmFzc3Jvb3RzIHN0YXRlcyBnZW5lcmF0ZSBzdGVhZHkgZmVkZXJhbCBtb21lbnR1bSBlYWNoIHR1cm5cbiAgICAgIGNvbnN0IG1vbWVudHVtID0gTWF0aC5taW4oOCwgTWF0aC5mbG9vcih0aGlzLmdldEdyYXNzcm9vdHNDb3VudCgpIC8gMykpO1xuICAgICAgaWYgKG1vbWVudHVtID4gMCkge1xuICAgICAgICB0aGlzLmFkZEZlZGVyYWxQcmVzc3VyZShtb21lbnR1bSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgYW55IHN0YXRlcyB0aGF0IHBhc3NpdmVseSBjcm9zc2VkIHRocmVzaG9sZCBpbiByYXRpZmljYXRpb24gcGhhc2VcbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ3JhdGlmaWNhdGlvbicgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgZm9yIChjb25zdCBzdCBvZiBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGVzKSkge1xuICAgICAgICBpZiAoc3Quc3RhdHVzICE9PSAncmF0aWZpZWQnICYmIHN0LnN1cHBvcnQgPj0gUkFUSUZZX1RIUkVTSE9MRCkge1xuICAgICAgICAgIHRoaXMucmF0aWZ5U3RhdGUoc3QuaWQsIGZhbHNlKTtcbiAgICAgICAgICBpZiAoKHRoaXMuc2NyZWVuIGFzIFNjcmVlbk1vZGUpID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgICAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZWdpb25hbCBSYWlsd2F5IERlbGF5IGV2ZW50ICh+NDIlIGNoYW5jZSBmcm9tIHR1cm4gMyBvbndhcmQpXG4gICAgdGhpcy5kZWxheWVkUmVnaW9uID0gbnVsbDtcbiAgICBsZXQgZXZlbnRNc2cgPSBUVVJOX1NDSEVEVUxFW3RoaXMudHVybiAtIDFdPy5oZWFkbGluZSA/PyAnJztcbiAgICBsZXQgdG9uZTogJ25vcm1hbCcgfCAnd2FybicgfCAnY2VsZWJyYXRlJyA9ICdub3JtYWwnO1xuXG4gICAgaWYgKHRoaXMudHVybiA+PSAzICYmIHRoaXMubmV4dFJhbmQoKSA8IDAuNDIpIHtcbiAgICAgIGNvbnN0IHJlZ2lvbnM6IFJlZ2lvbklkW10gPSBbJ3dlc3QnLCAnbWlkd2VzdCcsICdzb3V0aCcsICdub3J0aGVhc3QnXTtcbiAgICAgIHRoaXMuZGVsYXllZFJlZ2lvbiA9IHJlZ2lvbnNbTWF0aC5mbG9vcih0aGlzLm5leHRSYW5kKCkgKiByZWdpb25zLmxlbmd0aCldO1xuICAgICAgdGhpcy5lbWl0KCdyYWlsRGVsYXknLCB0aGlzLmRlbGF5ZWRSZWdpb24pO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndHJhaW4nKTtcbiAgICAgIGV2ZW50TXNnID0gYFJhaWx3YXkgRGVsYXkgaW4gdGhlICR7UkVHSU9OX05BTUVTW3RoaXMuZGVsYXllZFJlZ2lvbl19ISBTcGVha2VyICYgQ29hbGl0aW9uIHRyYXZlbCBjb3N0cyArJDEwIHRoZXJlLmA7XG4gICAgICB0b25lID0gJ3dhcm4nO1xuICAgIH1cblxuICAgIC8vIE9wcG9zaXRpb24gQ291bnRlci1DYW1wYWlnbiBzdHJpa2VzICgxIHN0YXRlIGluIFBoYXNlIDEsIDEtMiBzdGF0ZXMgaW4gUGhhc2UgMilcbiAgICBpZiAodGhpcy50dXJuID49IDIpIHtcbiAgICAgIGNvbnN0IHN0cmlrZUNvdW50ID0gdGhpcy5waGFzZSA9PT0gJ3JhdGlmaWNhdGlvbicgJiYgdGhpcy50dXJuID49IDE1ID8gMiA6IDE7XG4gICAgICBjb25zdCB0YXJnZXRzID0gT2JqZWN0LnZhbHVlcyh0aGlzLnN0YXRlcylcbiAgICAgICAgLmZpbHRlcigocykgPT4gcy5zdGF0dXMgIT09ICdyYXRpZmllZCcgJiYgcy5zdXBwb3J0ID49IDM4ICYmIHMuc3VwcG9ydCA8IDg2KVxuICAgICAgICAuc29ydCgoYSwgYikgPT4gYi5zdXBwb3J0IC0gYS5zdXBwb3J0KTtcblxuICAgICAgY29uc3Qgc3RydWNrTmFtZXM6IHN0cmluZ1tdID0gW107XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0cmlrZUNvdW50ICYmIHRhcmdldHMubGVuZ3RoID4gMDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHBvb2xTaXplID0gTWF0aC5taW4oNiwgdGFyZ2V0cy5sZW5ndGgpO1xuICAgICAgICBjb25zdCBwaWNrSWR4ID0gTWF0aC5mbG9vcih0aGlzLm5leHRSYW5kKCkgKiBwb29sU2l6ZSk7XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IHRhcmdldHMuc3BsaWNlKHBpY2tJZHgsIDEpWzBdO1xuICAgICAgICBpZiAoIXRhcmdldCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGRyb3AgPSB0aGlzLnBoYXNlID09PSAncmF0aWZpY2F0aW9uJyA/IDEwIDogODtcbiAgICAgICAgdGFyZ2V0LnN1cHBvcnQgPSBNYXRoLm1heCgxNSwgdGFyZ2V0LnN1cHBvcnQgLSBkcm9wKTtcbiAgICAgICAgdGFyZ2V0Lm9wcG9zaXRpb25BY3RpdmUgPSB0cnVlO1xuICAgICAgICBzdHJ1Y2tOYW1lcy5wdXNoKHRhcmdldC5uYW1lKTtcbiAgICAgICAgdGhpcy5lbWl0KCdvcHBvc2l0aW9uU3RyaWtlJywgdGFyZ2V0LmlkKTtcbiAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7XG4gICAgICAgICAgc3RhdGVJZDogdGFyZ2V0LmlkLFxuICAgICAgICAgIHRleHQ6IGBPcHBvc2l0aW9uIC0ke2Ryb3B9JWAsXG4gICAgICAgICAgY29sb3I6ICcjYTgyODM0JyxcbiAgICAgICAgfSBzYXRpc2ZpZXMgRmxvYXRpbmdGZWVkYmFja0V2ZW50KTtcbiAgICAgIH1cblxuICAgICAgaWYgKHN0cnVja05hbWVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZ2F2ZWwnKTtcbiAgICAgICAgaWYgKHRvbmUgIT09ICd3YXJuJykge1xuICAgICAgICAgIGV2ZW50TXNnID0gYE9wcG9zaXRpb24gY291bnRlci1jYW1wYWlnbiBzdHJ1Y2sgJHtzdHJ1Y2tOYW1lcy5qb2luKCcgJiAnKX0hIERlcGxveSBhIENvYWxpdGlvbiB0byBjbGVhciBpdC5gO1xuICAgICAgICAgIHRvbmUgPSAnd2Fybic7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnNldEhlYWRsaW5lKGV2ZW50TXNnLCB0b25lKTtcbiAgICB0aGlzLnJlY29tcHV0ZVNjb3JlKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltQWNjdW11bGF0b3IgKz0gc2Vjb25kcztcbiAgICAvLyBEZXRlcm1pbmlzdGljIHRpbWUgcHJvZ3Jlc3Npb24gaG9vayBmb3IgYXV0b21hdGVkIHZlcmlmaWNhdGlvblxuICAgIGlmICh0aGlzLnNpbUFjY3VtdWxhdG9yID49IDEwICYmIHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuc2ltQWNjdW11bGF0b3IgLT0gMTA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWNvbXB1dGVTY29yZSgpOiB2b2lkIHtcbiAgICBjb25zdCByYXRpZmllZCA9IHRoaXMuZ2V0UmF0aWZpZWRDb3VudCgpO1xuICAgIGNvbnN0IGdyYXNzcm9vdHMgPSB0aGlzLmdldEdyYXNzcm9vdHNDb3VudCgpO1xuICAgIGNvbnN0IHR1cm5zU2F2ZWQgPSB0aGlzLndvbiA/ICh0aGlzLm1heFR1cm5zIC0gdGhpcy50dXJuKSAqIDE1MCA6IDA7XG4gICAgdGhpcy5zY29yZSA9XG4gICAgICByYXRpZmllZCAqIDIwMCArXG4gICAgICBncmFzc3Jvb3RzICogNDAgK1xuICAgICAgdGhpcy5mZWRlcmFsUHJlc3N1cmUgKiA1ICtcbiAgICAgIE1hdGguZmxvb3IodGhpcy5mdW5kcykgK1xuICAgICAgdHVybnNTYXZlZDtcbiAgICBpZiAodGhpcy5zY29yZSA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHRoaXMuc2NvcmU7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBwZXJzaXN0SGlnaFNjb3JlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShISUdIX1NDT1JFX0tFWSwgdGhpcy5oaWdoU2NvcmUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRIZWFkbGluZSh0ZXh0OiBzdHJpbmcsIHRvbmU6ICdub3JtYWwnIHwgJ3dhcm4nIHwgJ2NlbGVicmF0ZScpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RIZWFkbGluZSA9IHRleHQ7XG4gICAgdGhpcy5sYXN0SGVhZGxpbmVUb25lID0gdG9uZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBDYW1wYWlnblNuYXBzaG90IHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHBoYXNlOiB0aGlzLnBoYXNlLFxuICAgICAgdHVybjogdGhpcy50dXJuLFxuICAgICAgbWF4VHVybnM6IHRoaXMubWF4VHVybnMsXG4gICAgICBkYXRlTGFiZWw6IHRoaXMuZ2V0RGF0ZUxhYmVsKCksXG4gICAgICBmZWRlcmFsUHJlc3N1cmU6IHRoaXMuZmVkZXJhbFByZXNzdXJlLFxuICAgICAgcmF0aWZpZWRDb3VudDogdGhpcy5nZXRSYXRpZmllZENvdW50KCksXG4gICAgICB0YXJnZXRSYXRpZmljYXRpb25zOiBUQVJHRVRfUkFUSUZJQ0FUSU9OUyxcbiAgICAgIGZ1bmRzOiB0aGlzLmZ1bmRzLFxuICAgICAgc3BlYWtlcnM6IHRoaXMuc3BlYWtlcnMsXG4gICAgICBmbHllcnM6IHRoaXMuZmx5ZXJzLFxuICAgICAgY29hbGl0aW9uczogdGhpcy5jb2FsaXRpb25zLFxuICAgICAgZnVuZHJhaXNlZFRoaXNUdXJuOiB0aGlzLmZ1bmRyYWlzZWRUaGlzVHVybixcbiAgICAgIGRlbGF5ZWRSZWdpb246IHRoaXMuZGVsYXllZFJlZ2lvbixcbiAgICAgIHNlbGVjdGVkU3RhdGVJZDogdGhpcy5zZWxlY3RlZFN0YXRlSWQsXG4gICAgICBkZWNpc2l2ZVN0YXRlTmFtZTogdGhpcy5kZWNpc2l2ZVN0YXRlTmFtZSxcbiAgICAgIHdvbjogdGhpcy53b24sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGhpZ2hTY29yZTogdGhpcy5oaWdoU2NvcmUsXG4gICAgICBsYXN0SGVhZGxpbmU6IHRoaXMubGFzdEhlYWRsaW5lLFxuICAgICAgbGFzdEhlYWRsaW5lVG9uZTogdGhpcy5sYXN0SGVhZGxpbmVUb25lLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXRDaGFuZ2UoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgU291bmRNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjc1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdtYXJjaF9yYXRpZmljYXRpb25fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXRBbmRVbmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3N1ZmZyYWdlX21hcmNoLm1wMycsXG4gICAgICAgIHJpYmJvbjogJ2Fzc2V0cy9hdWRpby9zZnhfcmliYm9uX3Bpbi53YXYnLFxuICAgICAgICBnYXZlbDogJ2Fzc2V0cy9hdWRpby9zZnhfZ2F2ZWwud2F2JyxcbiAgICAgICAgdHJhaW46ICdhc3NldHMvYXVkaW8vc2Z4X3RyYWluX3doaXN0bGUud2F2JyxcbiAgICAgICAgcmFsbHk6ICdhc3NldHMvYXVkaW8vc2Z4X3JhbGx5X2FwcGxhdXNlLndhdicsXG4gICAgICAgIGZseWVyOiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXBlcl9mbHllci53YXYnLFxuICAgICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfdWlfY2xpY2sud2F2JyxcbiAgICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeV9mYW5mYXJlLndhdicsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snLCB7IHZvbHVtZTogMC40NSwgaml0dGVyOiAwLjA1IH0pO1xuICB9XG5cbiAgcGxheVJpYmJvblBpbigpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3JpYmJvbicsIHsgdm9sdW1lOiAwLjg1LCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwbGF5R2F2ZWwoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdnYXZlbCcsIHsgdm9sdW1lOiAwLjcyLCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwbGF5VHJhaW5XaGlzdGxlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndHJhaW4nLCB7IHZvbHVtZTogMC42NSB9KTtcbiAgfVxuXG4gIHBsYXlSYWxseSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3JhbGx5JywgeyB2b2x1bWU6IDAuNzIsIGppdHRlcjogMC4wMyB9KTtcbiAgfVxuXG4gIHBsYXlGbHllcigpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2ZseWVyJywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wOCB9KTtcbiAgfVxuXG4gIHBsYXlWaWN0b3J5KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndmljdG9yeScsIHsgdm9sdW1lOiAwLjkgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDYW1wYWlnbkVuZ2luZSwgUkFUSUZZX1RIUkVTSE9MRCB9IGZyb20gJy4uL3N0YXRlL2NhbXBhaWduRW5naW5lJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBDYW1wYWlnblNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgUkVHSU9OX05BTUVTLCBTVEFURV9CWV9JRCB9IGZyb20gJy4uL2RhdGEvdXNTdGF0ZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgZW5naW5lOiBDYW1wYWlnbkVuZ2luZTtcbiAgcHJpdmF0ZSBzb3VuZDogU291bmRNYW5hZ2VyO1xuICBwcml2YXRlIG9uUmVzZXRDYW1lcmE6ICgpID0+IHZvaWQ7XG5cbiAgLy8gRE9NIGVsZW1lbnRzXG4gIHByaXZhdGUgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgYm90dG9tSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1odWQnKSE7XG4gIHByaXZhdGUgZXZlbnRCYW5uZXJXcmFwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lci13cmFwJykhO1xuICBwcml2YXRlIGV2ZW50QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgc3RhdGVEb3NzaWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXRlLWRvc3NpZXInKSE7XG5cbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlcGxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc2V0VmlldyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzZXQtdmlldycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNsb3NlRG9zc2llciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZG9zc2llcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkZ1bmRyYWlzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZnVuZHJhaXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTmF0aW9uYWxQdXNoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uYXRpb25hbC1wdXNoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQWR2YW5jZVR1cm4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFkdmFuY2UtdHVybicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuQWN0U3BlYWtlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWN0LXNwZWFrZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5BY3RGbHllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWN0LWZseWVyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQWN0Q29hbGl0aW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hY3QtY29hbGl0aW9uJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgZW5naW5lOiBDYW1wYWlnbkVuZ2luZSxcbiAgICBzb3VuZDogU291bmRNYW5hZ2VyLFxuICAgIG9uUmVzZXRDYW1lcmE6ICgpID0+IHZvaWRcbiAgKSB7XG4gICAgdGhpcy5lbmdpbmUgPSBlbmdpbmU7XG4gICAgdGhpcy5zb3VuZCA9IHNvdW5kO1xuICAgIHRoaXMub25SZXNldENhbWVyYSA9IG9uUmVzZXRDYW1lcmE7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLmVuZ2luZS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXA6IENhbXBhaWduU25hcHNob3QpID0+IHRoaXMucmVuZGVyKHNuYXApKTtcbiAgICB0aGlzLmVuZ2luZS5vbignc2Z4JywgKGtleTogc3RyaW5nKSA9PiB0aGlzLmhhbmRsZVNmeChrZXkpKTtcbiAgfVxuXG4gIHB1YmxpYyBtYXJrU2NlbmVSZWFkeSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdCZWdpbiBDYW1wYWlnbic7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5lbmdpbmUuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVNmeChrZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIHN3aXRjaCAoa2V5KSB7XG4gICAgICBjYXNlICdyaWJib24nOlxuICAgICAgICB0aGlzLnNvdW5kLnBsYXlSaWJib25QaW4oKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdnYXZlbCc6XG4gICAgICAgIHRoaXMuc291bmQucGxheUdhdmVsKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAndHJhaW4nOlxuICAgICAgICB0aGlzLnNvdW5kLnBsYXlUcmFpbldoaXN0bGUoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdyYWxseSc6XG4gICAgICAgIHRoaXMuc291bmQucGxheVJhbGx5KCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZmx5ZXInOlxuICAgICAgICB0aGlzLnNvdW5kLnBsYXlGbHllcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3ZpY3RvcnknOlxuICAgICAgICB0aGlzLnNvdW5kLnBsYXlWaWN0b3J5KCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5Q2xpY2soKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRBY3Rpb24gPSAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5idG5TdGFydC5kaXNhYmxlZCkgcmV0dXJuO1xuICAgICAgdGhpcy5lbmdpbmUuc3RhcnRDYW1wYWlnbigpO1xuICAgICAgdm9pZCB0aGlzLnNvdW5kLmluaXRBbmRVbmxvY2soKS50aGVuKCgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5Q2xpY2soKTtcbiAgICAgIH0pO1xuICAgIH07XG5cbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc3RhcnRBY3Rpb24oKTtcbiAgICB9KTtcblxuICAgIC8vIEFsbG93IHRhcHBpbmcgYW55d2hlcmUgb24gdGl0bGUgYmFja2Ryb3AgdG8gc3RhcnQgb25jZSByZWFkeVxuICAgIHRoaXMudGl0bGVPdmVybGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGV2KSA9PiB7XG4gICAgICBpZiAoZXYudGFyZ2V0ID09PSB0aGlzLnRpdGxlT3ZlcmxheSAmJiAhdGhpcy5idG5TdGFydC5kaXNhYmxlZCkge1xuICAgICAgICBzdGFydEFjdGlvbigpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXBsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5lbmdpbmUucmVzZXRDYW1wYWlnbigncGxheWluZycpO1xuICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0U3RhdGUoJ0lMJyk7XG4gICAgICB0aGlzLm9uUmVzZXRDYW1lcmEoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5zb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXNldFZpZXcuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5vblJlc2V0Q2FtZXJhKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlRG9zc2llci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmVuZ2luZS5zZWxlY3RTdGF0ZShudWxsKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQWN0U3BlYWtlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS5zZWxlY3RlZFN0YXRlSWQpIHtcbiAgICAgICAgdGhpcy5lbmdpbmUuc2VuZFNwZWFrZXIodGhpcy5lbmdpbmUuc2VsZWN0ZWRTdGF0ZUlkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQWN0Rmx5ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5lbmdpbmUuc2VsZWN0ZWRTdGF0ZUlkKSB7XG4gICAgICAgIHRoaXMuZW5naW5lLnByaW50Rmx5ZXJzKHRoaXMuZW5naW5lLnNlbGVjdGVkU3RhdGVJZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkFjdENvYWxpdGlvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS5zZWxlY3RlZFN0YXRlSWQpIHtcbiAgICAgICAgdGhpcy5lbmdpbmUuZGVwbG95Q29hbGl0aW9uKHRoaXMuZW5naW5lLnNlbGVjdGVkU3RhdGVJZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkZ1bmRyYWlzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLmhvc3RQYXJsb3JGdW5kcmFpc2VyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk5hdGlvbmFsUHVzaC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5naW5lLnJ1bk5hdGlvbmFsUHVzaCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5BZHZhbmNlVHVybi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmVuZ2luZS5hZHZhbmNlVHVybigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzT3ZlciA9IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuICAgIHRoaXMuYm90dG9tSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZXZlbnRCYW5uZXJXcmFwLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzT3Zlcik7XG5cbiAgICAvLyBUb3AgSFVEIHZhbHVlc1xuICAgIGNvbnN0IGVsRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF0ZScpITtcbiAgICBjb25zdCBlbFR1cm4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXR1cm4nKSE7XG4gICAgZWxEYXRlLnRleHRDb250ZW50ID0gc25hcC5kYXRlTGFiZWw7XG4gICAgZWxUdXJuLnRleHRDb250ZW50ID0gYFR1cm4gJHtzbmFwLnR1cm59LyR7c25hcC5tYXhUdXJuc30gXHUyMDIyICR7XG4gICAgICBzbmFwLnBoYXNlID09PSAnZmVkZXJhbCcgPyAnUGhhc2UgSTogQ29uZ3Jlc3MnIDogJ1BoYXNlIElJOiBSYXRpZmljYXRpb24nXG4gICAgfWA7XG5cbiAgICBjb25zdCBlbEZlZFZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZmVkZXJhbC12YWwnKSE7XG4gICAgY29uc3QgZWxGZWRCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWZlZGVyYWwtYmFyJykhO1xuICAgIGVsRmVkVmFsLnRleHRDb250ZW50ID0gc25hcC5waGFzZSA9PT0gJ3JhdGlmaWNhdGlvbicgPyAnUEFTU0VEIFx1MjcxMycgOiBgJHtzbmFwLmZlZGVyYWxQcmVzc3VyZX0lYDtcbiAgICBlbEZlZEJhci5zdHlsZS53aWR0aCA9IGAke3NuYXAuZmVkZXJhbFByZXNzdXJlfSVgO1xuXG4gICAgY29uc3QgZWxSYXRWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJhdGlmaWVkLXZhbCcpITtcbiAgICBjb25zdCBlbFJhdEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcmF0aWZpZWQtYmFyJykhO1xuICAgIGVsUmF0VmFsLnRleHRDb250ZW50ID0gYCR7c25hcC5yYXRpZmllZENvdW50fSAvICR7c25hcC50YXJnZXRSYXRpZmljYXRpb25zfWA7XG4gICAgZWxSYXRCYXIuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsIChzbmFwLnJhdGlmaWVkQ291bnQgLyBzbmFwLnRhcmdldFJhdGlmaWNhdGlvbnMpICogMTAwKX0lYDtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZnVuZHMnKSEudGV4dENvbnRlbnQgPSBgJCR7c25hcC5mdW5kc31gO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3BlYWtlcnMnKSEudGV4dENvbnRlbnQgPSBgJHtzbmFwLnNwZWFrZXJzfWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mbHllcnMnKSEudGV4dENvbnRlbnQgPSBgJHtzbmFwLmZseWVyc31gO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY29hbGl0aW9ucycpIS50ZXh0Q29udGVudCA9IGAke3NuYXAuY29hbGl0aW9uc31gO1xuXG4gICAgLy8gRXZlbnQgYmFubmVyXG4gICAgdGhpcy5ldmVudEJhbm5lci50ZXh0Q29udGVudCA9IHNuYXAubGFzdEhlYWRsaW5lO1xuICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnd2FybicsICdjZWxlYnJhdGUnKTtcbiAgICBpZiAoc25hcC5sYXN0SGVhZGxpbmVUb25lID09PSAnd2FybicpIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnd2FybicpO1xuICAgIGlmIChzbmFwLmxhc3RIZWFkbGluZVRvbmUgPT09ICdjZWxlYnJhdGUnKSB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2NlbGVicmF0ZScpO1xuXG4gICAgLy8gQm90dG9tIGJhciBhY3Rpb25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Z1bmRyYWlzZS1nYWluJykhLnRleHRDb250ZW50ID0gYCskJHt0aGlzLmVuZ2luZS5nZXRGdW5kcmFpc2VyR2FpbigpfWA7XG4gICAgdGhpcy5idG5GdW5kcmFpc2UuZGlzYWJsZWQgPSBzbmFwLmZ1bmRyYWlzZWRUaGlzVHVybjtcblxuICAgIGNvbnN0IGxibE5hdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtbmF0aW9uYWwtcHVzaCcpITtcbiAgICBjb25zdCBjb3N0TmF0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nvc3QtbmF0aW9uYWwtcHVzaCcpITtcbiAgICBpZiAoc25hcC5waGFzZSA9PT0gJ2ZlZGVyYWwnKSB7XG4gICAgICBsYmxOYXQudGV4dENvbnRlbnQgPSAnTG9iYnkgQ29uZ3Jlc3MgKCsyMCUpJztcbiAgICAgIGNvc3ROYXQudGV4dENvbnRlbnQgPSAnJDIwIFx1MjAyMiAxIENvYSc7XG4gICAgICB0aGlzLmJ0bk5hdGlvbmFsUHVzaC5kaXNhYmxlZCA9IHNuYXAuZnVuZHMgPCAyMCB8fCBzbmFwLmNvYWxpdGlvbnMgPCAxO1xuICAgIH0gZWxzZSB7XG4gICAgICBsYmxOYXQudGV4dENvbnRlbnQgPSAnUHJlc3MgQmxpdHogKDMgU3RhdGVzKSc7XG4gICAgICBjb3N0TmF0LnRleHRDb250ZW50ID0gJyQyNSBcdTIwMjIgMSBGbHknO1xuICAgICAgdGhpcy5idG5OYXRpb25hbFB1c2guZGlzYWJsZWQgPSBzbmFwLmZ1bmRzIDwgMjUgfHwgc25hcC5mbHllcnMgPCAxO1xuICAgIH1cblxuICAgIGNvbnN0IG5leHREYXRlID1cbiAgICAgIHNuYXAudHVybiA8IHNuYXAubWF4VHVybnNcbiAgICAgICAgPyBgTmV4dDogJHt0aGlzLmVuZ2luZS5nZXREYXRlTGFiZWwoc25hcC50dXJuICsgMSl9IFx1MjE5MmBcbiAgICAgICAgOiAnRmluYWwgVGFsbHkgXHUyMTkyJztcbiAgICB0aGlzLmJ0bkFkdmFuY2VUdXJuLnRleHRDb250ZW50ID0gbmV4dERhdGU7XG5cbiAgICAvLyBTdGF0ZSBEb3NzaWVyXG4gICAgaWYgKGlzUGxheWluZyAmJiBzbmFwLnNlbGVjdGVkU3RhdGVJZCAmJiB0aGlzLmVuZ2luZS5zdGF0ZXNbc25hcC5zZWxlY3RlZFN0YXRlSWRdKSB7XG4gICAgICB0aGlzLnN0YXRlRG9zc2llci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMucmVuZGVyRG9zc2llcihzbmFwLnNlbGVjdGVkU3RhdGVJZCwgc25hcCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGVEb3NzaWVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIEVuZCBNb2RhbFxuICAgIGlmIChpc092ZXIpIHtcbiAgICAgIGNvbnN0IGVtYmxlbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZW1ibGVtJykgYXMgSFRNTEltYWdlRWxlbWVudDtcbiAgICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgICAgIGNvbnN0IHN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3VidGl0bGUnKSE7XG4gICAgICBjb25zdCBtc2cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW1lc3NhZ2UnKSE7XG5cbiAgICAgIGlmIChzbmFwLndvbikge1xuICAgICAgICBlbWJsZW0uc3JjID0gJ2Fzc2V0cy9zcHJpdGVzL3N1ZmZyYWdlX3JpYmJvbi5wbmcnO1xuICAgICAgICB0aXRsZS50ZXh0Q29udGVudCA9ICcxOXRoIEFtZW5kbWVudCBSYXRpZmllZCEnO1xuICAgICAgICBzdWIudGV4dENvbnRlbnQgPSBgJHtzbmFwLmRlY2lzaXZlU3RhdGVOYW1lID8/ICczNnRoIFN0YXRlJ30gXHUyMDE0IFRoZSBQZXJmZWN0IDM2IWA7XG4gICAgICAgIG1zZy50ZXh0Q29udGVudCA9IGBIaXN0b3JpYyB2aWN0b3J5IGluICR7c25hcC5kYXRlTGFiZWx9ISBXaXRoICR7c25hcC5kZWNpc2l2ZVN0YXRlTmFtZSA/PyAndGhlIDM2dGggc3RhdGUnfSBwaW5uaW5nIHRoZSBkZWNpc2l2ZSBwdXJwbGUsIHdoaXRlLCBhbmQgZ29sZCByaWJib24sIHdvbWVuXHUyMDE5cyBzdWZmcmFnZSBpcyBlbnNocmluZWQgaW4gdGhlIFUuUy4gQ29uc3RpdHV0aW9uLmA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBlbWJsZW0uc3JjID0gJ2Fzc2V0cy9zcHJpdGVzL29wcG9zaXRpb25faWNvbi5wbmcnO1xuICAgICAgICB0aXRsZS50ZXh0Q29udGVudCA9ICdSYXRpZmljYXRpb24gU3RhbGxlZCc7XG4gICAgICAgIHN1Yi50ZXh0Q29udGVudCA9ICdBdWd1c3QgMTkyMCBEZWFkbGluZSBSZWFjaGVkJztcbiAgICAgICAgbXNnLnRleHRDb250ZW50ID0gYFlvdXIgY2FtcGFpZ24gcmFsbGllZCAke3NuYXAucmF0aWZpZWRDb3VudH0gb2YgMzYgcmVxdWlyZWQgc3RhdGVzIGJ5IEF1Z3VzdCAxOTIwLiBSZWdyb3VwIHlvdXIgc3BlYWtlcnMsIGZ1bmRyYWlzZXJzLCBhbmQgbG9iYnlpbmcgY29hbGl0aW9ucyB0byBjYXJyeSB0aGUgMTl0aCBBbWVuZG1lbnQgYWNyb3NzIHRoZSBmaW5pc2ggbGluZSFgO1xuICAgICAgfVxuXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXQtcmF0aWZpZWQnKSEudGV4dENvbnRlbnQgPSBgJHtzbmFwLnJhdGlmaWVkQ291bnR9IC8gMzZgO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0LWRhdGUnKSEudGV4dENvbnRlbnQgPSBzbmFwLmRhdGVMYWJlbDtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdC1zY29yZScpIS50ZXh0Q29udGVudCA9IGAke3NuYXAuc2NvcmV9YDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRvc3NpZXIoc3RhdGVJZDogc3RyaW5nLCBzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLmVuZ2luZS5zdGF0ZXNbc3RhdGVJZF07XG4gICAgY29uc3QgZGVmID0gU1RBVEVfQllfSURbc3RhdGVJZF07XG4gICAgaWYgKCFzdCB8fCAhZGVmKSByZXR1cm47XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9zc2llci1uYW1lJykhLnRleHRDb250ZW50ID0gc3QubmFtZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9zc2llci1yZWdpb24nKSEudGV4dENvbnRlbnQgPSBgJHtSRUdJT05fTkFNRVNbc3QucmVnaW9uXX0gXHUyMDIyICR7ZGVmLmhpc3RvcmljYWxOb3RlfWA7XG5cbiAgICBjb25zdCBzdGF0dXNDaGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rvc3NpZXItc3RhdHVzJykhO1xuICAgIHN0YXR1c0NoaXAuY2xhc3NOYW1lID0gJ3N0YXR1cy1jaGlwJztcbiAgICBpZiAoc3Quc3RhdHVzID09PSAncmF0aWZpZWQnKSB7XG4gICAgICBzdGF0dXNDaGlwLmNsYXNzTGlzdC5hZGQoJ3JhdGlmaWVkJyk7XG4gICAgICBzdGF0dXNDaGlwLnRleHRDb250ZW50ID0gJ1x1MjYwNSBSYXRpZmllZCAoUmliYm9uIFBpbm5lZCknO1xuICAgIH0gZWxzZSBpZiAoc3Qub3Bwb3NpdGlvbkFjdGl2ZSkge1xuICAgICAgc3RhdHVzQ2hpcC5jbGFzc0xpc3QuYWRkKCdjb250ZXN0ZWQnKTtcbiAgICAgIHN0YXR1c0NoaXAudGV4dENvbnRlbnQgPSAnQ29udGVzdGVkIGJ5IE9wcG9zaXRpb24nO1xuICAgIH0gZWxzZSBpZiAoc3Quc3RhdHVzID09PSAnZ3Jhc3Nyb290cycpIHtcbiAgICAgIHN0YXR1c0NoaXAuY2xhc3NMaXN0LmFkZCgnZ3Jhc3Nyb290cycpO1xuICAgICAgc3RhdHVzQ2hpcC50ZXh0Q29udGVudCA9ICdHcmFzc3Jvb3RzIFN1ZmZyYWdlIFdvbic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0YXR1c0NoaXAuY2xhc3NMaXN0LmFkZCgndW5jb21taXR0ZWQnKTtcbiAgICAgIHN0YXR1c0NoaXAudGV4dENvbnRlbnQgPSAnVW5jb21taXR0ZWQgTGVnaXNsYXR1cmUnO1xuICAgIH1cblxuICAgIGNvbnN0IHN1cHBvcnRWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9zc2llci1zdXBwb3J0LXZhbCcpITtcbiAgICBjb25zdCBzdXBwb3J0QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rvc3NpZXItc3VwcG9ydC1iYXInKSE7XG4gICAgc3VwcG9ydFZhbC50ZXh0Q29udGVudCA9XG4gICAgICBzdC5zdGF0dXMgPT09ICdyYXRpZmllZCcgPyAnUkFUSUZJRUQnIDogYCR7c3Quc3VwcG9ydH0lIC8gJHtSQVRJRllfVEhSRVNIT0xEfSVgO1xuICAgIHN1cHBvcnRCYXIuc3R5bGUud2lkdGggPSBgJHtzdC5zdXBwb3J0fSVgO1xuICAgIHN1cHBvcnRCYXIuY2xhc3NMaXN0LnRvZ2dsZSgncmVhZHknLCBzdC5zdXBwb3J0ID49IFJBVElGWV9USFJFU0hPTEQgfHwgc3Quc3RhdHVzID09PSAncmF0aWZpZWQnKTtcblxuICAgIGNvbnN0IG9wcE5vdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9zc2llci1vcHAtbm90ZScpITtcbiAgICBjb25zdCByYWlsTm90ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb3NzaWVyLXJhaWwtbm90ZScpITtcbiAgICBvcHBOb3RlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzdC5vcHBvc2l0aW9uQWN0aXZlKTtcbiAgICByYWlsTm90ZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLmRlbGF5ZWRSZWdpb24gIT09IHN0LnJlZ2lvbik7XG5cbiAgICBjb25zdCBzcGtDb3N0ID0gdGhpcy5lbmdpbmUuZ2V0U3BlYWtlckNvc3Qoc3RhdGVJZCk7XG4gICAgY29uc3QgZmx5Q29zdCA9IHRoaXMuZW5naW5lLmdldEZseWVyQ29zdCgpO1xuICAgIGNvbnN0IGNvYUNvc3QgPSB0aGlzLmVuZ2luZS5nZXRDb2FsaXRpb25Db3N0KHN0YXRlSWQpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nvc3Qtc3BlYWtlcicpIS50ZXh0Q29udGVudCA9IGAkJHtzcGtDb3N0fSBcdTIwMjIgMSBTcGtgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3N0LWZseWVyJykhLnRleHRDb250ZW50ID0gYCQke2ZseUNvc3R9IFx1MjAyMiAxIEZseWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nvc3QtY29hbGl0aW9uJykhLnRleHRDb250ZW50ID0gYCQke2NvYUNvc3R9IFx1MjAyMiAxIENvYWA7XG5cbiAgICBjb25zdCBsYmxDb2EgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLWFjdC1jb2FsaXRpb24nKSE7XG4gICAgaWYgKHN0Lm9wcG9zaXRpb25BY3RpdmUpIHtcbiAgICAgIGxibENvYS5pbm5lckhUTUwgPSAnQ291bnRlciAmYW1wOyBMb2JieSA8c21hbGwgc3R5bGU9XCJmb250LXdlaWdodDo0MDBcIj4oKzI2JSk8L3NtYWxsPic7XG4gICAgfSBlbHNlIGlmIChzbmFwLnBoYXNlID09PSAncmF0aWZpY2F0aW9uJyAmJiBzdC5zdXBwb3J0ID49IFJBVElGWV9USFJFU0hPTEQgLSAyNikge1xuICAgICAgbGJsQ29hLmlubmVySFRNTCA9ICdDb2FsaXRpb24gVm90ZSA8c21hbGwgc3R5bGU9XCJmb250LXdlaWdodDo0MDBcIj4oUmF0aWZ5ISk8L3NtYWxsPic7XG4gICAgfSBlbHNlIHtcbiAgICAgIGxibENvYS5pbm5lckhUTUwgPSAnTG9iYnkgQ29hbGl0aW9uIDxzbWFsbCBzdHlsZT1cImZvbnQtd2VpZ2h0OjQwMFwiPigrMjYlKTwvc21hbGw+JztcbiAgICB9XG5cbiAgICBjb25zdCBsb2NrZWQgPSBzdC5zdGF0dXMgPT09ICdyYXRpZmllZCc7XG4gICAgdGhpcy5idG5BY3RTcGVha2VyLmRpc2FibGVkID0gbG9ja2VkIHx8IHNuYXAuZnVuZHMgPCBzcGtDb3N0IHx8IHNuYXAuc3BlYWtlcnMgPCAxO1xuICAgIHRoaXMuYnRuQWN0Rmx5ZXIuZGlzYWJsZWQgPSBsb2NrZWQgfHwgc25hcC5mdW5kcyA8IGZseUNvc3QgfHwgc25hcC5mbHllcnMgPCAxO1xuICAgIHRoaXMuYnRuQWN0Q29hbGl0aW9uLmRpc2FibGVkID0gbG9ja2VkIHx8IHNuYXAuZnVuZHMgPCBjb2FDb3N0IHx8IHNuYXAuY29hbGl0aW9ucyA8IDE7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBNQVBfSEVJR0hULFxuICBNQVBfV0lEVEgsXG4gIFJBSUxfQ09SUklET1JTLFxuICBSRUdJT05fSFVCUyxcbiAgU1RBVEVfQllfSUQsXG4gIFVTX1NUQVRFUyxcbn0gZnJvbSAnLi4vZGF0YS91c1N0YXRlcyc7XG5pbXBvcnQgeyBDYW1wYWlnbkVuZ2luZSwgRmxvYXRpbmdGZWVkYmFja0V2ZW50IH0gZnJvbSAnLi4vc3RhdGUvY2FtcGFpZ25FbmdpbmUnO1xuaW1wb3J0IHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB7IENhbXBhaWduU25hcHNob3QsIFJlZ2lvbklkLCBTdGF0ZURlZmluaXRpb24gfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBTdGF0ZVZpc3VhbCB7XG4gIGRlZjogU3RhdGVEZWZpbml0aW9uO1xuICBwb2x5OiBQaGFzZXIuR2VvbS5Qb2x5Z29uO1xuICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHJpYmJvbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBvcHBCYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBjYWxsb3V0UmVjdD86IFBoYXNlci5HZW9tLlJlY3RhbmdsZTtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBlbmdpbmUhOiBDYW1wYWlnbkVuZ2luZTtcbiAgcHJpdmF0ZSBzb3VuZE1nciE6IFNvdW5kTWFuYWdlcjtcbiAgcHJpdmF0ZSBvblNjZW5lUmVhZHk/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtYXBHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByYWlsR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaGlnaGxpZ2h0R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY29tcGFzc1Nwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBjYXBpdG9sU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJhaWxEZWxheUJhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJhaWxEZWxheVR3ZWVuPzogUGhhc2VyLlR3ZWVucy5Ud2VlbjtcblxuICBwcml2YXRlIHN0YXRlVmlzdWFsczogUmVjb3JkPHN0cmluZywgU3RhdGVWaXN1YWw+ID0ge307XG4gIHByaXZhdGUgaG92ZXJlZFN0YXRlSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIC8vIENhbWVyYSBwYW4vem9vbSBzdGF0ZVxuICBwcml2YXRlIGlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnTW92ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFNjcm9sbFggPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0U2Nyb2xsWSA9IDA7XG4gIHByaXZhdGUgYmFzZVpvb20gPSAxO1xuXG4gIC8vIEJvdW5kIGxpc3RlbmVyIGNsZWFudXAgcmVmZXJlbmNlc1xuICBwcml2YXRlIGJvdW5kT25TdGF0ZUNoYW5nZWQhOiAoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uUmliYm9uUGlubmVkITogKHN0YXRlSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uRmxvYXRpbmdUZXh0ITogKGV2OiBGbG9hdGluZ0ZlZWRiYWNrRXZlbnQpID0+IHZvaWQ7XG4gIHByaXZhdGUgYm91bmRPbkNvbmdyZXNzUGFzc2VkITogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uUmVzaXplITogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRFeHRlcm5hbChcbiAgICBlbmdpbmU6IENhbXBhaWduRW5naW5lLFxuICAgIHNvdW5kTWdyOiBTb3VuZE1hbmFnZXIsXG4gICAgb25TY2VuZVJlYWR5OiAoKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIHRoaXMuZW5naW5lID0gZW5naW5lO1xuICAgIHRoaXMuc291bmRNZ3IgPSBzb3VuZE1ncjtcbiAgICB0aGlzLm9uU2NlbmVSZWFkeSA9IG9uU2NlbmVSZWFkeTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwYXJjaG1lbnRfZGVzaycsICdhc3NldHMvYmFja2dyb3VuZHMvcGFyY2htZW50X2Rlc2sucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdWZmcmFnZV9yaWJib24nLCAnYXNzZXRzL3Nwcml0ZXMvc3VmZnJhZ2VfcmliYm9uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb3Bwb3NpdGlvbl9pY29uJywgJ2Fzc2V0cy9zcHJpdGVzL29wcG9zaXRpb25faWNvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JhaWxfZGVsYXlfaWNvbicsICdhc3NldHMvc3ByaXRlcy9yYWlsX2RlbGF5X2ljb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb21wYXNzX3Jvc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY29tcGFzc19yb3NlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FwaXRvbF9lbWJsZW0nLCAnYXNzZXRzL3Nwcml0ZXMvY2FwaXRvbF9lbWJsZW0ucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZVZpc3VhbHMgPSB7fTtcbiAgICB0aGlzLmhvdmVyZWRTdGF0ZUlkID0gbnVsbDtcbiAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IDA7XG4gICAgdGhpcy5kcmFnU3RhcnRZID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0U2Nyb2xsWCA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFNjcm9sbFkgPSAwO1xuICAgIHRoaXMuZmxvYXRTdGFja0NvdW50ID0ge307XG5cbiAgICAvLyBDcmVhdGUgdGlueSBjcmlzcCBzcGFyayBwYXJ0aWNsZSB0ZXh0dXJlIG9uY2VcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdzcGFya19kb3QnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoNiwgNiwgNik7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnc3BhcmtfZG90JywgMTIsIDEyKTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIC8vIFBhcmNobWVudCBkZXNrIGJhY2tncm91bmQgY292ZXJpbmcgd2lkZSB3b3JsZCBhcmVhIGFyb3VuZCBtYXBcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKE1BUF9XSURUSCAqIDAuNSwgTUFQX0hFSUdIVCAqIDAuNSwgJ3BhcmNobWVudF9kZXNrJylcbiAgICAgIC5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0RGlzcGxheVNpemUoTUFQX1dJRFRIICogMS4zOCwgTUFQX0hFSUdIVCAqIDEuNDgpO1xuXG4gICAgLy8gU3VidGxlIHZpbnRhZ2UgbWFwIGNhcnRvdWNoZSAmIG9jZWFuIG9ybmFtZW50c1xuICAgIHRoaXMuY29tcGFzc1Nwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMTE4LCA1NjAsICdjb21wYXNzX3Jvc2UnKVxuICAgICAgLnNldFNjYWxlKDAuNDIpXG4gICAgICAuc2V0QWxwaGEoMC44MilcbiAgICAgIC5zZXREZXB0aCgyKTtcblxuICAgIHRoaXMuY2FwaXRvbFNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMTA5OCwgNDk1LCAnY2FwaXRvbF9lbWJsZW0nKVxuICAgICAgLnNldFNjYWxlKDAuMzYpXG4gICAgICAuc2V0QWxwaGEoMC44OClcbiAgICAgIC5zZXREZXB0aCgyKTtcblxuICAgIC8vIExheWVyZWQgbWFwIGdyYXBoaWNzXG4gICAgdGhpcy5tYXBHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy5yYWlsR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDYpO1xuICAgIHRoaXMuaGlnaGxpZ2h0R3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDcpO1xuXG4gICAgLy8gQnVpbGQgYWxsIDQ4IHN0YXRlIHZpc3VhbHNcbiAgICBmb3IgKGNvbnN0IGRlZiBvZiBVU19TVEFURVMpIHtcbiAgICAgIGNvbnN0IGZsYXRQdHMgPSBkZWYucG9seWdvbi5mbGF0TWFwKChbeCwgeV0pID0+IFt4LCB5XSk7XG4gICAgICBjb25zdCBwb2x5ID0gbmV3IFBoYXNlci5HZW9tLlBvbHlnb24oZmxhdFB0cyk7XG5cbiAgICAgIGNvbnN0IGxhYmVsUG9zID0gZGVmLmNhbGxvdXRQb3MgPz8gZGVmLmNlbnRyb2lkO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChsYWJlbFBvc1swXSwgbGFiZWxQb3NbMV0sIGRlZi5pZCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBkZWYuY2FsbG91dFBvcyA/ICcxM3B4JyA6ICcxNXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMyYTE4MjknLFxuICAgICAgICAgIHN0cm9rZTogJyNmYWYyZGYnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG5cbiAgICAgIGNvbnN0IHJpYmJvbkFuY2hvciA9IGRlZi5jYWxsb3V0UG9zID8/IGRlZi5jZW50cm9pZDtcbiAgICAgIGNvbnN0IHJpYmJvbiA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShyaWJib25BbmNob3JbMF0sIHJpYmJvbkFuY2hvclsxXSAtIDQsICdzdWZmcmFnZV9yaWJib24nKVxuICAgICAgICAuc2V0U2NhbGUoZGVmLmNhbGxvdXRQb3MgPyAwLjEzIDogMC4xNylcbiAgICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnN0IG9wcEJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHJpYmJvbkFuY2hvclswXSArIDE0LCByaWJib25BbmNob3JbMV0gLSAxMiwgJ29wcG9zaXRpb25faWNvbicpXG4gICAgICAgIC5zZXRTY2FsZSgwLjEzKVxuICAgICAgICAuc2V0RGVwdGgoMTUpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgY29uc3QgY2FsbG91dFJlY3QgPSBkZWYuY2FsbG91dFBvc1xuICAgICAgICA/IG5ldyBQaGFzZXIuR2VvbS5SZWN0YW5nbGUoZGVmLmNhbGxvdXRQb3NbMF0gLSAyMCwgZGVmLmNhbGxvdXRQb3NbMV0gLSAxMSwgNDAsIDIyKVxuICAgICAgICA6IHVuZGVmaW5lZDtcblxuICAgICAgdGhpcy5zdGF0ZVZpc3VhbHNbZGVmLmlkXSA9IHtcbiAgICAgICAgZGVmLFxuICAgICAgICBwb2x5LFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgcmliYm9uLFxuICAgICAgICBvcHBCYWRnZSxcbiAgICAgICAgY2FsbG91dFJlY3QsXG4gICAgICB9O1xuICAgIH1cblxuICAgIC8vIFJhaWwgZGVsYXkgYmFkZ2UgKHNob3duIGF0IGRlbGF5ZWQgcmVnaW9uYWwgaHViKVxuICAgIHRoaXMucmFpbERlbGF5QmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFJFR0lPTl9IVUJTLm1pZHdlc3RbMF0sIFJFR0lPTl9IVUJTLm1pZHdlc3RbMV0sICdyYWlsX2RlbGF5X2ljb24nKVxuICAgICAgLnNldFNjYWxlKDAuMjQpXG4gICAgICAuc2V0RGVwdGgoMTYpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBQb2ludGVyIGlucHV0OiBob3ZlciwgY2xpY2stdG8tc2VsZWN0LCBkcmFnLXRvLXBhbiwgd2hlZWwtdG8tem9vbVxuICAgIHRoaXMuc2V0dXBJbnB1dCgpO1xuICAgIHRoaXMuc2V0dXBLZXlib2FyZCgpO1xuXG4gICAgLy8gQ2FtZXJhIGZyYW1pbmdcbiAgICB0aGlzLmZpdE1hcFRvVmlld3BvcnQoKTtcblxuICAgIC8vIFN1YnNjcmliZSB0byBlbmdpbmUgJiByZXNpemUgZXZlbnRzXG4gICAgdGhpcy5ib3VuZE9uU3RhdGVDaGFuZ2VkID0gKHNuYXApID0+IHRoaXMuc3luY0Zyb21FbmdpbmUoc25hcCk7XG4gICAgdGhpcy5ib3VuZE9uUmliYm9uUGlubmVkID0gKHN0YXRlSWQpID0+IHRoaXMucGxheVJpYmJvblBpbkFuaW1hdGlvbihzdGF0ZUlkKTtcbiAgICB0aGlzLmJvdW5kT25GbG9hdGluZ1RleHQgPSAoZXYpID0+IHRoaXMuc3Bhd25GbG9hdGluZ0ZlZWRiYWNrKGV2KTtcbiAgICB0aGlzLmJvdW5kT25Db25ncmVzc1Bhc3NlZCA9ICgpID0+IHRoaXMucGxheUNvbmdyZXNzQ2VsZWJyYXRpb24oKTtcbiAgICB0aGlzLmJvdW5kT25SZXNpemUgPSAoKSA9PiB0aGlzLmZpdE1hcFRvVmlld3BvcnQoKTtcblxuICAgIHRoaXMuZW5naW5lLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmJvdW5kT25TdGF0ZUNoYW5nZWQpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdyaWJib25QaW5uZWQnLCB0aGlzLmJvdW5kT25SaWJib25QaW5uZWQpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdmbG9hdGluZ1RleHQnLCB0aGlzLmJvdW5kT25GbG9hdGluZ1RleHQpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdjb25ncmVzc1Bhc3NlZCcsIHRoaXMuYm91bmRPbkNvbmdyZXNzUGFzc2VkKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kT25SZXNpemUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuYm91bmRPblN0YXRlQ2hhbmdlZCk7XG4gICAgICB0aGlzLmVuZ2luZS5vZmYoJ3JpYmJvblBpbm5lZCcsIHRoaXMuYm91bmRPblJpYmJvblBpbm5lZCk7XG4gICAgICB0aGlzLmVuZ2luZS5vZmYoJ2Zsb2F0aW5nVGV4dCcsIHRoaXMuYm91bmRPbkZsb2F0aW5nVGV4dCk7XG4gICAgICB0aGlzLmVuZ2luZS5vZmYoJ2NvbmdyZXNzUGFzc2VkJywgdGhpcy5ib3VuZE9uQ29uZ3Jlc3NQYXNzZWQpO1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRPblJlc2l6ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNGcm9tRW5naW5lKHRoaXMuZW5naW5lLmdldFNuYXBzaG90KCkpO1xuICAgIHRoaXMub25TY2VuZVJlYWR5Py4oKTtcbiAgfVxuXG4gIHB1YmxpYyBmaXRNYXBUb1ZpZXdwb3J0KCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcz8ubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gUmVzZXJ2ZSBicmVhdGhpbmcgcm9vbSBmb3IgdG9wIEhVRCwgYm90dG9tIGFjdGlvbiBiYXIsIGFuZCByaWdodC1oYW5kIFN0YXRlIERvc3NpZXJcbiAgICBjb25zdCB0b3BSZXNlcnZlID0gdmggPCA0NjAgPyA1MiA6IDkyO1xuICAgIGNvbnN0IGJvdHRvbVJlc2VydmUgPSB2aCA8IDQ2MCA/IDUwIDogNzI7XG4gICAgY29uc3QgcmlnaHRSZXNlcnZlID0gdncgPiA5MjAgPyAzMDAgOiB2dyA+IDY0MCA/IDI1NSA6IDI0O1xuICAgIGNvbnN0IHVzYWJsZVcgPSBNYXRoLm1heCgzMDAsIHZ3IC0gcmlnaHRSZXNlcnZlKTtcbiAgICBjb25zdCB1c2FibGVIID0gTWF0aC5tYXgoMjIwLCB2aCAtIHRvcFJlc2VydmUgLSBib3R0b21SZXNlcnZlKTtcblxuICAgIGNvbnN0IHpvb21YID0gdXNhYmxlVyAvIChNQVBfV0lEVEggKiAwLjk2KTtcbiAgICBjb25zdCB6b29tWSA9IHVzYWJsZUggLyAoTUFQX0hFSUdIVCAqIDAuOTIpO1xuICAgIHRoaXMuYmFzZVpvb20gPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih6b29tWCwgem9vbVkpLCAwLjQsIDEuNSk7XG5cbiAgICBjYW0uc2V0Wm9vbSh0aGlzLmJhc2Vab29tKTtcbiAgICAvLyBTaGlmdCBjYW1lcmEgY2VudGVyIHJpZ2h0IHNvIHRoZSBtYXAgc2l0cyBjbGVhbmx5IGluIHRoZSBsZWZ0IGNsZWFyIHpvbmUgbmV4dCB0byB0aGUgZG9zc2llclxuICAgIGNvbnN0IGhvcml6b250YWxTaGlmdFdvcmxkID0gKHJpZ2h0UmVzZXJ2ZSAqIDAuNDgpIC8gdGhpcy5iYXNlWm9vbTtcbiAgICBjb25zdCBjZW50ZXJYID0gTUFQX1dJRFRIICogMC40OSArIGhvcml6b250YWxTaGlmdFdvcmxkO1xuICAgIGNvbnN0IGNlbnRlclkgPSBNQVBfSEVJR0hUICogMC41ICsgKGJvdHRvbVJlc2VydmUgLSB0b3BSZXNlcnZlKSAqIDAuMTQ7XG4gICAgY2FtLmNlbnRlck9uKGNlbnRlclgsIGNlbnRlclkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cElucHV0KCk6IHZvaWQge1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5lbmdpbmUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5jYW1TdGFydFNjcm9sbFggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYO1xuICAgICAgdGhpcy5jYW1TdGFydFNjcm9sbFkgPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG5cbiAgICAgIGlmICh0aGlzLmlzRHJhZ2dpbmcgJiYgcG9pbnRlci5pc0Rvd24pIHtcbiAgICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICAgIGNvbnN0IGR5ID0gcG9pbnRlci55IC0gdGhpcy5kcmFnU3RhcnRZO1xuICAgICAgICBpZiAoTWF0aC5oeXBvdChkeCwgZHkpID4gOCkge1xuICAgICAgICAgIHRoaXMuZHJhZ01vdmVkID0gdHJ1ZTtcbiAgICAgICAgICBjYW0uc2Nyb2xsWCA9IFBoYXNlci5NYXRoLkNsYW1wKFxuICAgICAgICAgICAgdGhpcy5jYW1TdGFydFNjcm9sbFggLSBkeCAvIGNhbS56b29tLFxuICAgICAgICAgICAgLTI2MCxcbiAgICAgICAgICAgIE1BUF9XSURUSCAtIDI0MFxuICAgICAgICAgICk7XG4gICAgICAgICAgY2FtLnNjcm9sbFkgPSBQaGFzZXIuTWF0aC5DbGFtcChcbiAgICAgICAgICAgIHRoaXMuY2FtU3RhcnRTY3JvbGxZIC0gZHkgLyBjYW0uem9vbSxcbiAgICAgICAgICAgIC0xODAsXG4gICAgICAgICAgICBNQVBfSEVJR0hUIC0gMTYwXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGhpdCA9IHRoaXMucGlja1N0YXRlQXQocG9pbnRlci53b3JsZFgsIHBvaW50ZXIud29ybGRZKTtcbiAgICAgIGlmIChoaXQgIT09IHRoaXMuaG92ZXJlZFN0YXRlSWQpIHtcbiAgICAgICAgdGhpcy5ob3ZlcmVkU3RhdGVJZCA9IGhpdDtcbiAgICAgICAgdGhpcy5pbnB1dC5zZXREZWZhdWx0Q3Vyc29yKGhpdCA/ICdwb2ludGVyJyA6ICdkZWZhdWx0Jyk7XG4gICAgICAgIHRoaXMucmVkcmF3SGlnaGxpZ2h0cygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNEcmFnZ2luZykgcmV0dXJuO1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgICBpZiAodGhpcy5kcmFnTW92ZWQgfHwgdGhpcy5lbmdpbmUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgICAgY29uc3QgaGl0ID0gdGhpcy5waWNrU3RhdGVBdChwb2ludGVyLndvcmxkWCwgcG9pbnRlci53b3JsZFkpO1xuICAgICAgaWYgKGhpdCkge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLmVuZ2luZS5zZWxlY3RTdGF0ZShoaXQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbihcbiAgICAgICd3aGVlbCcsXG4gICAgICAoXG4gICAgICAgIF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcixcbiAgICAgICAgX2dvczogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSxcbiAgICAgICAgX2R4OiBudW1iZXIsXG4gICAgICAgIGR5OiBudW1iZXJcbiAgICAgICkgPT4ge1xuICAgICAgICBpZiAodGhpcy5lbmdpbmUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgICAgIGNvbnN0IGZhY3RvciA9IGR5ID4gMCA/IDAuOTIgOiAxLjA5O1xuICAgICAgICBjb25zdCBuZXh0Wm9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKFxuICAgICAgICAgIGNhbS56b29tICogZmFjdG9yLFxuICAgICAgICAgIHRoaXMuYmFzZVpvb20gKiAwLjg1LFxuICAgICAgICAgIHRoaXMuYmFzZVpvb20gKiAyLjJcbiAgICAgICAgKTtcbiAgICAgICAgY2FtLnNldFpvb20obmV4dFpvb20pO1xuICAgICAgfVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHNldHVwS2V5Ym9hcmQoKTogdm9pZCB7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24nLCAoZXY6IEtleWJvYXJkRXZlbnQpID0+IHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGV2LmNvZGUgPT09ICdTcGFjZScgfHwgZXYuY29kZSA9PT0gJ0VudGVyJykpIHtcbiAgICAgICAgdm9pZCB0aGlzLnNvdW5kTWdyLmluaXRBbmRVbmxvY2soKTtcbiAgICAgICAgdGhpcy5lbmdpbmUuc3RhcnRDYW1wYWlnbigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5lbmdpbmUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgICAgY29uc3Qgc2VsID0gdGhpcy5lbmdpbmUuc2VsZWN0ZWRTdGF0ZUlkO1xuICAgICAgaWYgKGV2LmtleSA9PT0gJzEnICYmIHNlbCkgdGhpcy5lbmdpbmUuc2VuZFNwZWFrZXIoc2VsKTtcbiAgICAgIGVsc2UgaWYgKGV2LmtleSA9PT0gJzInICYmIHNlbCkgdGhpcy5lbmdpbmUucHJpbnRGbHllcnMoc2VsKTtcbiAgICAgIGVsc2UgaWYgKGV2LmtleSA9PT0gJzMnICYmIHNlbCkgdGhpcy5lbmdpbmUuZGVwbG95Q29hbGl0aW9uKHNlbCk7XG4gICAgICBlbHNlIGlmIChldi5rZXkgPT09ICdmJyB8fCBldi5rZXkgPT09ICdGJykgdGhpcy5lbmdpbmUuaG9zdFBhcmxvckZ1bmRyYWlzZXIoKTtcbiAgICAgIGVsc2UgaWYgKGV2LmtleSA9PT0gJ2UnIHx8IGV2LmtleSA9PT0gJ0UnKSB0aGlzLmVuZ2luZS5hZHZhbmNlVHVybigpO1xuICAgICAgZWxzZSBpZiAoZXYua2V5ID09PSAncicgfHwgZXYua2V5ID09PSAnUicpIHRoaXMuZml0TWFwVG9WaWV3cG9ydCgpO1xuICAgICAgZWxzZSBpZiAoZXYua2V5ID09PSAnbScgfHwgZXYua2V5ID09PSAnTScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kTWdyLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJyk7XG4gICAgICAgIGlmIChidG4pIGJ0bi50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHBpY2tTdGF0ZUF0KHd4OiBudW1iZXIsIHd5OiBudW1iZXIpOiBzdHJpbmcgfCBudWxsIHtcbiAgICAvLyBDaGVjayBjb21wYWN0IEVhc3QgQ29hc3QgY2FsbG91dCBwaWxscyBmaXJzdCBzbyB0aGV5J3JlIGFsd2F5cyBlYXN5IHRvIHRhcFxuICAgIGZvciAoY29uc3QgZGVmIG9mIFVTX1NUQVRFUykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5zdGF0ZVZpc3VhbHNbZGVmLmlkXTtcbiAgICAgIGlmICh2aXM/LmNhbGxvdXRSZWN0ICYmIHZpcy5jYWxsb3V0UmVjdC5jb250YWlucyh3eCwgd3kpKSB7XG4gICAgICAgIHJldHVybiBkZWYuaWQ7XG4gICAgICB9XG4gICAgfVxuICAgIC8vIENoZWNrIHN0YXRlIHBvbHlnb25zXG4gICAgZm9yIChjb25zdCBkZWYgb2YgVVNfU1RBVEVTKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnN0YXRlVmlzdWFsc1tkZWYuaWRdO1xuICAgICAgaWYgKHZpcyAmJiBQaGFzZXIuR2VvbS5Qb2x5Z29uLkNvbnRhaW5zKHZpcy5wb2x5LCB3eCwgd3kpKSB7XG4gICAgICAgIHJldHVybiBkZWYuaWQ7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRnJvbUVuZ2luZShzbmFwOiBDYW1wYWlnblNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5yZWRyYXdNYXAoc25hcCk7XG4gICAgdGhpcy5yZWRyYXdSYWlscyhzbmFwLmRlbGF5ZWRSZWdpb24pO1xuICAgIHRoaXMucmVkcmF3SGlnaGxpZ2h0cygpO1xuXG4gICAgZm9yIChjb25zdCBkZWYgb2YgVVNfU1RBVEVTKSB7XG4gICAgICBjb25zdCBzdCA9IHRoaXMuZW5naW5lLnN0YXRlc1tkZWYuaWRdO1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5zdGF0ZVZpc3VhbHNbZGVmLmlkXTtcbiAgICAgIGlmICghc3QgfHwgIXZpcykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGlzUmF0aWZpZWQgPSBzdC5zdGF0dXMgPT09ICdyYXRpZmllZCc7XG4gICAgICB2aXMucmliYm9uLnNldFZpc2libGUoaXNSYXRpZmllZCk7XG4gICAgICB2aXMub3BwQmFkZ2Uuc2V0VmlzaWJsZShzdC5vcHBvc2l0aW9uQWN0aXZlICYmICFpc1JhdGlmaWVkKTtcblxuICAgICAgLy8gVXBkYXRlIGxhYmVsIGNvbG9yIGZvciBoaWdoIGNvbnRyYXN0IG92ZXIgZGVlcCBwbHVtIHJhdGlmaWVkIHN0YXRlc1xuICAgICAgaWYgKGlzUmF0aWZpZWQpIHtcbiAgICAgICAgdmlzLmxhYmVsLnNldENvbG9yKCcjZmZmNWQ2Jyk7XG4gICAgICAgIHZpcy5sYWJlbC5zZXRTdHJva2UoJyMzNDE2NGEnLCAzLjUpO1xuICAgICAgICB2aXMubGFiZWwuc2V0WSgoZGVmLmNhbGxvdXRQb3MgPyBkZWYuY2FsbG91dFBvc1sxXSA6IGRlZi5jZW50cm9pZFsxXSkgKyAxNSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMubGFiZWwuc2V0Q29sb3IoJyMyYTE4MjknKTtcbiAgICAgICAgdmlzLmxhYmVsLnNldFN0cm9rZSgnI2ZhZjJkZicsIDMpO1xuICAgICAgICB2aXMubGFiZWwuc2V0WShkZWYuY2FsbG91dFBvcyA/IGRlZi5jYWxsb3V0UG9zWzFdIDogZGVmLmNlbnRyb2lkWzFdKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcmFpbCBkZWxheSBiYWRnZVxuICAgIGlmIChzbmFwLmRlbGF5ZWRSZWdpb24pIHtcbiAgICAgIGNvbnN0IGh1YiA9IFJFR0lPTl9IVUJTW3NuYXAuZGVsYXllZFJlZ2lvbl07XG4gICAgICB0aGlzLnJhaWxEZWxheUJhZGdlLnNldFBvc2l0aW9uKGh1YlswXSwgaHViWzFdKTtcbiAgICAgIHRoaXMucmFpbERlbGF5QmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMucmFpbERlbGF5VHdlZW4/LnN0b3AoKTtcbiAgICAgIHRoaXMucmFpbERlbGF5VHdlZW4gPSB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLnJhaWxEZWxheUJhZGdlLFxuICAgICAgICBzY2FsZTogeyBmcm9tOiAwLjIyLCB0bzogMC4yNyB9LFxuICAgICAgICBkdXJhdGlvbjogNjUwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmFpbERlbGF5QmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnJhaWxEZWxheVR3ZWVuPy5zdG9wKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRTdGF0ZUZpbGxDb2xvcihzdGF0ZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICAgIGNvbnN0IHN0ID0gdGhpcy5lbmdpbmUuc3RhdGVzW3N0YXRlSWRdO1xuICAgIGlmICghc3QpIHJldHVybiAweGU2ZDNhZDtcbiAgICBpZiAoc3Quc3RhdHVzID09PSAncmF0aWZpZWQnKSByZXR1cm4gMHg1OTI5ODA7IC8vIFJveWFsIHN1ZmZyYWdlIHZpb2xldFxuICAgIGlmIChzdC5vcHBvc2l0aW9uQWN0aXZlKSByZXR1cm4gMHhjOTVmNjg7IC8vIENvbnRlc3RlZCBjcmltc29uIHJvc2VcbiAgICBpZiAoc3Quc3RhdHVzID09PSAnZ3Jhc3Nyb290cycgfHwgc3Quc3VwcG9ydCA+PSA3MikgcmV0dXJuIDB4Yjg4ZmQ4OyAvLyBMaWxhYyBncmFzc3Jvb3RzIHdpblxuICAgIGlmIChzdC5zdXBwb3J0ID49IDU1KSByZXR1cm4gMHhkY2MwZTY7IC8vIFdhcm0gbGF2ZW5kZXIgbGVhbmluZ1xuICAgIGlmIChzdC5zdXBwb3J0ID49IDQwKSByZXR1cm4gMHhlOGQ1YjA7IC8vIFdhcm0gY3JlYW0gcGFyY2htZW50XG4gICAgcmV0dXJuIDB4ZDliZjliOyAvLyBSZXNpc3RhbnQgdGFuIHBhcmNobWVudFxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdNYXAoc25hcDogQ2FtcGFpZ25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLm1hcEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIFNvZnQgZHJvcCBzaGFkb3cgYmVoaW5kIGNvbnRpbmVudGFsIFVTIHNpbGhvdWV0dGVcbiAgICBnLmZpbGxTdHlsZSgweDNhMjMzZCwgMC4xNCk7XG4gICAgZm9yIChjb25zdCBkZWYgb2YgVVNfU1RBVEVTKSB7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZGVmLnBvbHlnb24uZm9yRWFjaCgoW3gsIHldLCBpZHgpID0+IHtcbiAgICAgICAgaWYgKGlkeCA9PT0gMCkgZy5tb3ZlVG8oeCArIDUsIHkgKyA2KTtcbiAgICAgICAgZWxzZSBnLmxpbmVUbyh4ICsgNSwgeSArIDYpO1xuICAgICAgfSk7XG4gICAgICBnLmNsb3NlUGF0aCgpO1xuICAgICAgZy5maWxsUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIFN0YXRlIGZpbGxzICYgYm9yZGVyc1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFVTX1NUQVRFUykge1xuICAgICAgY29uc3Qgc3QgPSB0aGlzLmVuZ2luZS5zdGF0ZXNbZGVmLmlkXTtcbiAgICAgIGNvbnN0IGZpbGwgPSB0aGlzLmdldFN0YXRlRmlsbENvbG9yKGRlZi5pZCk7XG4gICAgICBjb25zdCBpc0RlbGF5ZWQgPSBzbmFwLmRlbGF5ZWRSZWdpb24gPT09IGRlZi5yZWdpb247XG5cbiAgICAgIGcuZmlsbFN0eWxlKGZpbGwsIDAuOTUpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGRlZi5wb2x5Z29uLmZvckVhY2goKFt4LCB5XSwgaWR4KSA9PiB7XG4gICAgICAgIGlmIChpZHggPT09IDApIGcubW92ZVRvKHgsIHkpO1xuICAgICAgICBlbHNlIGcubGluZVRvKHgsIHkpO1xuICAgICAgfSk7XG4gICAgICBnLmNsb3NlUGF0aCgpO1xuICAgICAgZy5maWxsUGF0aCgpO1xuXG4gICAgICAvLyBJbmtlZCBib3JkZXJcbiAgICAgIGcubGluZVN0eWxlKGlzRGVsYXllZCA/IDIuMiA6IDEuNiwgaXNEZWxheWVkID8gMHhiODY4MTQgOiAweDRiMzI0OCwgMC45Mik7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gQ2FsbG91dCBjb25uZWN0b3IgJiBwaWxsIGZvciBjb21wYWN0IEVhc3QgQ29hc3Qgc3RhdGVzXG4gICAgICBpZiAoZGVmLmNhbGxvdXRQb3MpIHtcbiAgICAgICAgY29uc3QgW2N4LCBjeV0gPSBkZWYuY2VudHJvaWQ7XG4gICAgICAgIGNvbnN0IFtweCwgcHldID0gZGVmLmNhbGxvdXRQb3M7XG4gICAgICAgIGcubGluZVN0eWxlKDEuNCwgMHg0YjMyNDgsIDAuNzUpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhjeCwgY3kpO1xuICAgICAgICBnLmxpbmVUbyhweCAtIDE4LCBweSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIGcuZmlsbFN0eWxlKGZpbGwsIDAuOTYpO1xuICAgICAgICBnLmZpbGxSb3VuZGVkUmVjdChweCAtIDIwLCBweSAtIDExLCA0MCwgMjIsIDUpO1xuICAgICAgICBnLmxpbmVTdHlsZSgxLjUsIDB4NGIzMjQ4LCAwLjkpO1xuICAgICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHB4IC0gMjAsIHB5IC0gMTEsIDQwLCAyMiwgNSk7XG4gICAgICB9IGVsc2UgaWYgKHN0ICYmIHN0LnN0YXR1cyAhPT0gJ3JhdGlmaWVkJykge1xuICAgICAgICAvLyBTdWJ0bGUgbWluaSBzdXBwb3J0IGdhdWdlIHVuZGVyIHN0YXRlIGFiYnJldmlhdGlvblxuICAgICAgICBjb25zdCBbY3gsIGN5XSA9IGRlZi5jZW50cm9pZDtcbiAgICAgICAgY29uc3QgYncgPSAyODtcbiAgICAgICAgY29uc3QgYmggPSA0O1xuICAgICAgICBnLmZpbGxTdHlsZSgweDM0MTY0YSwgMC4yNSk7XG4gICAgICAgIGcuZmlsbFJlY3QoY3ggLSBidyAvIDIsIGN5ICsgMTEsIGJ3LCBiaCk7XG4gICAgICAgIGNvbnN0IGZpbGxXID0gTWF0aC5yb3VuZCgoYncgKiBzdC5zdXBwb3J0KSAvIDEwMCk7XG4gICAgICAgIGcuZmlsbFN0eWxlKHN0LnN1cHBvcnQgPj0gNzUgPyAweGM4OTQyZCA6IDB4NTMyNjc1LCAwLjkpO1xuICAgICAgICBnLmZpbGxSZWN0KGN4IC0gYncgLyAyLCBjeSArIDExLCBmaWxsVywgYmgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3UmFpbHMoZGVsYXllZFJlZ2lvbjogUmVnaW9uSWQgfCBudWxsKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucmFpbEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGZvciAoY29uc3Qgc2VnIG9mIFJBSUxfQ09SUklET1JTKSB7XG4gICAgICBjb25zdCBkZWxheWVkID0gZGVsYXllZFJlZ2lvbiAhPT0gbnVsbCAmJiBzZWcucmVnaW9ucy5pbmNsdWRlcyhkZWxheWVkUmVnaW9uKTtcbiAgICAgIGNvbnN0IGNvbG9yID0gZGVsYXllZCA/IDB4ZDk2YjE0IDogMHg2YjUzNDQ7XG4gICAgICBjb25zdCBhbHBoYSA9IGRlbGF5ZWQgPyAwLjg4IDogMC4zNDtcbiAgICAgIGNvbnN0IHdpZHRoID0gZGVsYXllZCA/IDMuMiA6IDEuNjtcblxuICAgICAgZy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKGcsIHNlZy5mcm9tWzBdLCBzZWcuZnJvbVsxXSwgc2VnLnRvWzBdLCBzZWcudG9bMV0sIDEwLCA3KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRMaW5lKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgeDI6IG51bWJlcixcbiAgICB5MjogbnVtYmVyLFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih4MSwgeTEsIHgyLCB5Mik7XG4gICAgY29uc3Qgc3RlcCA9IGRhc2hMZW4gKyBnYXBMZW47XG4gICAgY29uc3QgZHggPSAoeDIgLSB4MSkgLyBkaXN0O1xuICAgIGNvbnN0IGR5ID0gKHkyIC0geTEpIC8gZGlzdDtcblxuICAgIGZvciAobGV0IGQgPSAwOyBkIDwgZGlzdDsgZCArPSBzdGVwKSB7XG4gICAgICBjb25zdCBlbmQgPSBNYXRoLm1pbihkICsgZGFzaExlbiwgZGlzdCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oeDEgKyBkeCAqIGQsIHkxICsgZHkgKiBkKTtcbiAgICAgIGcubGluZVRvKHgxICsgZHggKiBlbmQsIHkxICsgZHkgKiBlbmQpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdIaWdobGlnaHRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmhpZ2hsaWdodEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGNvbnN0IGRyYXdPdXRsaW5lID0gKHN0YXRlSWQ6IHN0cmluZywgY29sb3I6IG51bWJlciwgd2lkdGg6IG51bWJlcikgPT4ge1xuICAgICAgY29uc3QgZGVmID0gU1RBVEVfQllfSURbc3RhdGVJZF07XG4gICAgICBpZiAoIWRlZikgcmV0dXJuO1xuICAgICAgZy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCAxKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBkZWYucG9seWdvbi5mb3JFYWNoKChbeCwgeV0sIGlkeCkgPT4ge1xuICAgICAgICBpZiAoaWR4ID09PSAwKSBnLm1vdmVUbyh4LCB5KTtcbiAgICAgICAgZWxzZSBnLmxpbmVUbyh4LCB5KTtcbiAgICAgIH0pO1xuICAgICAgZy5jbG9zZVBhdGgoKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBpZiAoZGVmLmNhbGxvdXRQb3MpIHtcbiAgICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdChkZWYuY2FsbG91dFBvc1swXSAtIDIxLCBkZWYuY2FsbG91dFBvc1sxXSAtIDEyLCA0MiwgMjQsIDUpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICBpZiAodGhpcy5ob3ZlcmVkU3RhdGVJZCAmJiB0aGlzLmhvdmVyZWRTdGF0ZUlkICE9PSB0aGlzLmVuZ2luZS5zZWxlY3RlZFN0YXRlSWQpIHtcbiAgICAgIGRyYXdPdXRsaW5lKHRoaXMuaG92ZXJlZFN0YXRlSWQsIDB4ZjJjOTZiLCAzKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuZW5naW5lLnNlbGVjdGVkU3RhdGVJZCkge1xuICAgICAgZHJhd091dGxpbmUodGhpcy5lbmdpbmUuc2VsZWN0ZWRTdGF0ZUlkLCAweDM0MTY0YSwgNSk7XG4gICAgICBkcmF3T3V0bGluZSh0aGlzLmVuZ2luZS5zZWxlY3RlZFN0YXRlSWQsIDB4ZmZkNTZiLCAyLjUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheVJpYmJvblBpbkFuaW1hdGlvbihzdGF0ZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB2aXMgPSB0aGlzLnN0YXRlVmlzdWFsc1tzdGF0ZUlkXTtcbiAgICBpZiAoIXZpcykgcmV0dXJuO1xuXG4gICAgY29uc3QgdGFyZ2V0U2NhbGUgPSB2aXMuZGVmLmNhbGxvdXRQb3MgPyAwLjEzIDogMC4xNztcbiAgICB2aXMucmliYm9uLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdmlzLnJpYmJvbi5zZXRTY2FsZSh0YXJnZXRTY2FsZSAqIDIuMik7XG4gICAgdmlzLnJpYmJvbi5zZXRBbHBoYSgwLjMpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHZpcy5yaWJib24sXG4gICAgICBzY2FsZTogdGFyZ2V0U2NhbGUsXG4gICAgICBhbHBoYTogMSxcbiAgICAgIGR1cmF0aW9uOiAzODAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIC8vIENlbGVicmF0b3J5IHN1ZmZyYWdlIHB1cnBsZSwgd2hpdGUsIGFuZCBnb2xkIHNwYXJrIGJ1cnN0IVxuICAgIGNvbnN0IGFuY2hvciA9IHZpcy5kZWYuY2FsbG91dFBvcyA/PyB2aXMuZGVmLmNlbnRyb2lkO1xuICAgIGNvbnN0IGVtaXR0ZXIgPSB0aGlzLmFkZC5wYXJ0aWNsZXMoYW5jaG9yWzBdLCBhbmNob3JbMV0sICdzcGFya19kb3QnLCB7XG4gICAgICBzcGVlZDogeyBtaW46IDQwLCBtYXg6IDEzNSB9LFxuICAgICAgYW5nbGU6IHsgbWluOiAwLCBtYXg6IDM2MCB9LFxuICAgICAgc2NhbGU6IHsgc3RhcnQ6IDAuNzUsIGVuZDogMCB9LFxuICAgICAgbGlmZXNwYW46IHsgbWluOiA0MjAsIG1heDogNzIwIH0sXG4gICAgICB0aW50OiBbMHg1OTI5ODAsIDB4ZmZmZmZmLCAweGU5YmU1YiwgMHhjODk0MmRdLFxuICAgICAgZW1pdHRpbmc6IGZhbHNlLFxuICAgIH0pO1xuICAgIGVtaXR0ZXIuc2V0RGVwdGgoMjApO1xuICAgIGVtaXR0ZXIuZXhwbG9kZSgyMik7XG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDgwMCwgKCkgPT4gZW1pdHRlci5kZXN0cm95KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5Q29uZ3Jlc3NDZWxlYnJhdGlvbigpOiB2b2lkIHtcbiAgICAvLyBGZXN0aXZlIGJ1cnN0IGZyb20gdGhlIENhcGl0b2wgZW1ibGVtXG4gICAgY29uc3QgZW1pdHRlciA9IHRoaXMuYWRkLnBhcnRpY2xlcyh0aGlzLmNhcGl0b2xTcHJpdGUueCwgdGhpcy5jYXBpdG9sU3ByaXRlLnksICdzcGFya19kb3QnLCB7XG4gICAgICBzcGVlZDogeyBtaW46IDYwLCBtYXg6IDE5MCB9LFxuICAgICAgYW5nbGU6IHsgbWluOiAwLCBtYXg6IDM2MCB9LFxuICAgICAgc2NhbGU6IHsgc3RhcnQ6IDAuOSwgZW5kOiAwIH0sXG4gICAgICBsaWZlc3BhbjogeyBtaW46IDU1MCwgbWF4OiA5NTAgfSxcbiAgICAgIHRpbnQ6IFsweDU5Mjk4MCwgMHhmZmZmZmYsIDB4ZTliZTViXSxcbiAgICAgIGVtaXR0aW5nOiBmYWxzZSxcbiAgICB9KTtcbiAgICBlbWl0dGVyLnNldERlcHRoKDIyKTtcbiAgICBlbWl0dGVyLmV4cGxvZGUoMzgpO1xuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgxMDAwLCAoKSA9PiBlbWl0dGVyLmRlc3Ryb3koKSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5jYXBpdG9sU3ByaXRlLFxuICAgICAgc2NhbGU6IHsgZnJvbTogMC4zNiwgdG86IDAuNDggfSxcbiAgICAgIGR1cmF0aW9uOiAyODAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAxLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZmxvYXRTdGFja0NvdW50OiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nRmVlZGJhY2soZXY6IEZsb2F0aW5nRmVlZGJhY2tFdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IGRlZiA9IFNUQVRFX0JZX0lEW2V2LnN0YXRlSWRdO1xuICAgIGlmICghZGVmKSByZXR1cm47XG4gICAgY29uc3QgYW5jaG9yID0gZGVmLmNhbGxvdXRQb3MgPz8gZGVmLmNlbnRyb2lkO1xuICAgIGNvbnN0IHN0YWNrSWR4ID0gdGhpcy5mbG9hdFN0YWNrQ291bnRbZXYuc3RhdGVJZF0gPz8gMDtcbiAgICB0aGlzLmZsb2F0U3RhY2tDb3VudFtldi5zdGF0ZUlkXSA9IHN0YWNrSWR4ICsgMTtcblxuICAgIGNvbnN0IHN0YXJ0WSA9IGFuY2hvclsxXSAtIDE0IC0gc3RhY2tJZHggKiAyMjtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoYW5jaG9yWzBdLCBzdGFydFksIGV2LnRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogZXYuY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyNmZmZhZjAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHN0YXJ0WSAtIDQwLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTE1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5mbG9hdFN0YWNrQ291bnRbZXYuc3RhdGVJZF0gPSBNYXRoLm1heCgwLCAodGhpcy5mbG9hdFN0YWNrQ291bnRbZXYuc3RhdGVJZF0gPz8gMSkgLSAxKTtcbiAgICAgICAgdHh0LmRlc3Ryb3koKTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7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QUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLE9BQU8sT0FBTztBQUFBLFFBQ2QsUUFBUSxPQUFPO0FBQUEsTUFDakI7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFFBQVE7QUFBQSxJQUNsQixDQUFDO0FBR0QsU0FBSyxPQUFPLEtBQUssZUFBQUEsUUFBTyxLQUFLLE9BQU8sT0FBTyxNQUFNO0FBQy9DLFlBQU0sU0FBUyxLQUFLO0FBQ3BCLFVBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDakQsWUFBRSxlQUFlO0FBQUEsUUFDbkIsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFHRCxVQUFNLG1CQUFtQixNQUFNO0FBQzdCLFlBQU0sT0FBTyxPQUFPLFlBQVk7QUFDaEMsYUFBTyxPQUFPO0FBQUEsUUFDWixPQUFPO0FBQUEsVUFDTCxRQUFRLEtBQUs7QUFBQSxVQUNiLE9BQU8sS0FBSztBQUFBLFVBQ1osT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLFdBQVcsS0FBSyxPQUFPLENBQUM7QUFBQSxVQUNoRCxRQUFRO0FBQUEsWUFDTixNQUFNLEtBQUs7QUFBQSxZQUNYLE9BQU8sS0FBSztBQUFBLFlBQ1osT0FBTyxLQUFLO0FBQUEsWUFDWixlQUFlLEtBQUs7QUFBQSxZQUNwQixpQkFBaUIsS0FBSztBQUFBLFlBQ3RCLGlCQUFpQixLQUFLO0FBQUEsVUFDeEI7QUFBQSxRQUNGO0FBQUEsUUFDQSxJQUFJLFNBQWlCO0FBQ25CLGlCQUFPLElBQUksT0FBTztBQUFBLFFBQ3BCO0FBQUEsUUFDQSxRQUFRO0FBQ04sZUFBSyxNQUFNLE1BQU0sVUFBVTtBQUFBLFFBQzdCO0FBQUEsUUFDQSxTQUFTO0FBQ1AsZUFBSyxNQUFNLE9BQU8sVUFBVTtBQUFBLFFBQzlCO0FBQUEsUUFDQSxnQkFBZ0I7QUFDZCxpQkFBTyxjQUFjO0FBQUEsUUFDdkI7QUFBQSxRQUNBLFlBQVksU0FBd0I7QUFDbEMsaUJBQU8sWUFBWSxPQUFPO0FBQUEsUUFDNUI7QUFBQSxRQUNBLGNBQWM7QUFDWixpQkFBTyxZQUFZO0FBQUEsUUFDckI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFdBQU8sR0FBRyxnQkFBZ0IsZ0JBQWdCO0FBQzFDLHFCQUFpQjtBQUFBLEVBQ25CO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
