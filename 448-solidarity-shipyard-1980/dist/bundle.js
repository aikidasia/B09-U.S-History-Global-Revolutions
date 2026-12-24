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

  // ../tmp/pf-build-phaser-shim-kpV8fN/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-kpV8fN/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/ShipyardScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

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

  // src/data/demands.ts
  var TWENTY_ONE_DEMANDS = [
    // UNIONS & RIGHTS (1–6)
    {
      id: 1,
      title: "Independent Trade Unions",
      description: "Accept free trade unions independent of the Party and employers.",
      category: "unions",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 6,
      chipValue: 2
    },
    {
      id: 2,
      title: "Guarantee the Right to Strike",
      description: "Protect the legal right to strike and ensure safety for all strikers.",
      category: "unions",
      leafletCost: 2,
      fundCost: 10,
      solidarityReward: 5,
      chipValue: 2
    },
    {
      id: 3,
      title: "Workers\u2019 Self-Management",
      description: "Allow shipyard and factory crews to elect genuine workplace councils.",
      category: "unions",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 4,
      chipValue: 1
    },
    {
      id: 4,
      title: "Merit-Based Appointments",
      description: "Select managers by professional competence rather than political affiliation.",
      category: "unions",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 4,
      chipValue: 1
    },
    {
      id: 5,
      title: "All Saturdays Free of Work",
      description: "Establish a five-day workweek with compensated rest days for shift crews.",
      category: "unions",
      leafletCost: 2,
      fundCost: 20,
      solidarityReward: 5,
      chipValue: 1
    },
    {
      id: 6,
      title: "Strike Pay Guarantee",
      description: "Pay full wages from the central union fund for the duration of peaceful strikes.",
      category: "unions",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 4,
      chipValue: 1
    },
    // PRESS & SPEECH (7–11)
    {
      id: 7,
      title: "Freedom of Press & Publication",
      description: "Respect constitutional freedom of speech and end repression of independent publishers.",
      category: "press",
      leafletCost: 3,
      fundCost: 15,
      solidarityReward: 6,
      chipValue: 2
    },
    {
      id: 8,
      title: "Broadcast Strike Demands",
      description: "Publish the Inter-Enterprise Strike Committee demands openly in national media.",
      category: "press",
      leafletCost: 2,
      fundCost: 10,
      solidarityReward: 5,
      chipValue: 1
    },
    {
      id: 9,
      title: "Public Economic Transparency",
      description: "Inform citizens honestly about the country\u2019s socio-economic situation and debt.",
      category: "press",
      leafletCost: 3,
      fundCost: 15,
      solidarityReward: 5,
      chipValue: 1
    },
    {
      id: 10,
      title: "Access to Radio & Television",
      description: "Grant all religious and civic communities fair broadcast access on public radio.",
      category: "press",
      leafletCost: 3,
      fundCost: 20,
      solidarityReward: 5,
      chipValue: 1
    },
    {
      id: 11,
      title: "Open Public Debate on Reform",
      description: "Invite workers, economists, and intellectuals into open national reform discussions.",
      category: "press",
      leafletCost: 3,
      fundCost: 20,
      solidarityReward: 6,
      chipValue: 2
    },
    // FOOD & WELFARE (12–17)
    {
      id: 12,
      title: "Fair Domestic Food Supply",
      description: "Supply the domestic market first; export food only when local families are fed.",
      category: "economy",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 6,
      chipValue: 2
    },
    {
      id: 13,
      title: "End Commercial Price Shops",
      description: "Abolish privileged hard-currency and special-price meat stores for elites.",
      category: "economy",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 5,
      chipValue: 1
    },
    {
      id: 14,
      title: "Fair Rationing of Staples",
      description: "Introduce equitable ration cards for meat and staples until supplies stabilize.",
      category: "economy",
      leafletCost: 2,
      fundCost: 10,
      solidarityReward: 4,
      chipValue: 1
    },
    {
      id: 15,
      title: "Cost-of-Living Wage Index",
      description: "Raise base worker wages by 2,000 zl and index pay to inflation.",
      category: "economy",
      leafletCost: 2,
      fundCost: 20,
      solidarityReward: 5,
      chipValue: 1
    },
    {
      id: 16,
      title: "Lower Retirement Age",
      description: "Reduce retirement age to 50 for women and 55 for men in heavy shipyard labor.",
      category: "economy",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 4,
      chipValue: 1
    },
    {
      id: 17,
      title: "Health Care & Childcare",
      description: "Improve clinic staffing, paid maternity leave, and shipyard nursery places.",
      category: "economy",
      leafletCost: 2,
      fundCost: 20,
      solidarityReward: 5,
      chipValue: 1
    },
    // JUSTICE & AMNESTY (18–21)
    {
      id: 18,
      title: "Release Political Prisoners",
      description: "Free all citizens detained for peaceful dissent and union organizing.",
      category: "justice",
      leafletCost: 3,
      fundCost: 20,
      solidarityReward: 7,
      chipValue: 2
    },
    {
      id: 19,
      title: "Reinstate Dismissed Workers",
      description: "Restore jobs to workers and students expelled after the 1970 and 1976 protests.",
      category: "justice",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 6,
      chipValue: 2
    },
    {
      id: 20,
      title: "End Police Privileges",
      description: "Eliminate special Party and security-service housing and supply privileges.",
      category: "justice",
      leafletCost: 3,
      fundCost: 20,
      solidarityReward: 5,
      chipValue: 1
    },
    {
      id: 21,
      title: "Shorter Housing Waitlists",
      description: "Reform municipal housing allocation so young worker families wait years, not decades.",
      category: "justice",
      leafletCost: 2,
      fundCost: 15,
      solidarityReward: 5,
      chipValue: 1
    }
  ];

  // src/data/scenarios.ts
  var ERAS = [
    {
      id: "strike_1980",
      name: "Gdansk Strike",
      yearsLabel: "1980\u20131981",
      startMonth: 0,
      // Aug 1980
      endMonth: 16,
      // Dec 1981
      solidarityDriftPerSec: -0.18,
      provocationDriftPerSec: 0.14,
      smuggleRiskBonus: 0,
      informantChance: 0.3,
      bannerText: "August 1980: Shipyard workers raise the 21 plywood demands at Gate #2."
    },
    {
      id: "martial_law",
      name: "Martial Law",
      yearsLabel: "1981\u20131983",
      startMonth: 16,
      // Dec 1981
      endMonth: 40,
      // Dec 1983
      solidarityDriftPerSec: -0.34,
      provocationDriftPerSec: 0.3,
      smuggleRiskBonus: 18,
      informantChance: 0.5,
      bannerText: "December 1981: Martial Law declared! Roadblocks tighten and informants prowl Gate #2."
    },
    {
      id: "underground",
      name: "Underground Network",
      yearsLabel: "1984\u20131988",
      startMonth: 40,
      // Dec 1983
      endMonth: 98,
      // Oct 1988
      solidarityDriftPerSec: -0.24,
      provocationDriftPerSec: 0.18,
      smuggleRiskBonus: 8,
      informantChance: 0.4,
      bannerText: "1984\u20131988: Keep the underground press alive and unite society for peaceful talks."
    },
    {
      id: "round_table",
      name: "1989 Round Table",
      yearsLabel: "Spring 1989",
      startMonth: 98,
      // Oct 1988
      endMonth: 106,
      // Jun 1989
      solidarityDriftPerSec: -0.15,
      provocationDriftPerSec: 0.1,
      smuggleRiskBonus: 0,
      informantChance: 0.25,
      bannerText: "1989 Round Table Talks open! Bring your ratified demands and Civic Solidarity to the table."
    }
  ];
  var SMUGGLE_ROUTES = [
    {
      id: "canal_barge",
      name: "Dead Vistula Canal Barge",
      subtitle: "Slow timber barge hidden under scrap timber tarps.",
      fundCost: 15,
      inkMin: 3,
      inkMax: 4,
      baseRiskPct: 12,
      provocationOnFail: 9,
      provocationOnSuccess: 1,
      svgPath: "M 25 102 Q 140 112 245 86 T 475 74",
      color: "#4ea8de"
    },
    {
      id: "coal_convoy",
      name: "Shipyard Coal Truck",
      subtitle: "Concealed ink tins inside boiler-house coal deliveries.",
      fundCost: 25,
      inkMin: 5,
      inkMax: 7,
      baseRiskPct: 26,
      provocationOnFail: 14,
      provocationOnSuccess: 3,
      svgPath: "M 25 65 L 155 62 L 265 44 L 385 52 L 475 68",
      color: "#dfa628"
    },
    {
      id: "night_rail",
      name: "Midnight Port Rail Siding",
      subtitle: "High-volume paper rolls switched past militia checkpoints.",
      fundCost: 35,
      inkMin: 8,
      inkMax: 11,
      baseRiskPct: 40,
      provocationOnFail: 20,
      provocationOnSuccess: 5,
      svgPath: "M 25 26 Q 170 18 290 28 T 475 60",
      color: "#e05a47"
    }
  ];
  var VISITOR_TEMPLATES = [
    {
      name: "Marek Kowalski",
      claimedRole: "Crane Electrician (Dock K-3)",
      summary: "Asks for fresh strike bulletins to share with the night shift.",
      clues: [
        "Hands stained with crane-grease; carries a worn Dock K-3 brass tag.",
        "Knows the exact lunch whistle schedule and foreman\u2019s nickname.",
        "Vouched for by two welders from Hull Assembly Hall B."
      ],
      isInformant: false,
      rewardFunds: 22,
      rewardSolidarity: 6
    },
    {
      name: "Anna Zielinska",
      claimedRole: "Gdansk University Historian",
      summary: "Offers legal drafting notes and a modest collection from faculty.",
      clues: [
        "Carries typewritten labor-law citations and a worn library pass.",
        "Speaks calmly about nonviolent constitutional precedent.",
        "Recognized by the canteen committee from last week\u2019s open forum."
      ],
      isInformant: false,
      rewardFunds: 30,
      rewardSolidarity: 7
    },
    {
      name: "Piotr Nowak",
      claimedRole: "Delivery Driver from Gdynia",
      summary: "Wants a stack of underground leaflets and names of press operators.",
      clues: [
        "Crisp spotless boots and brand-new leather satchel despite muddy rain.",
        "Repeatedly asks which exact basement room houses the mimeograph press.",
        "Cannot name a single Gdynia dock gate or dispatcher."
      ],
      isInformant: true,
      rewardFunds: 0,
      rewardSolidarity: 0
    },
    {
      name: "Zofia Majewska",
      claimedRole: "Tramway Union Delegate",
      summary: "Brings solidarity greetings and pooled strike dues from city drivers.",
      clues: [
        "Wears a faded municipal transit lapel pin and smells of rain and coffee.",
        "Shows a handwritten list of tram depot shift numbers matching morning routes.",
        "Carries a sealed envelope of small-bill solidarity contributions."
      ],
      isInformant: false,
      rewardFunds: 35,
      rewardSolidarity: 6
    },
    {
      name: "Tomasz Wrona",
      claimedRole: "Visiting Journalist",
      summary: 'Requests full names of ink smugglers for an "international feature."',
      clues: [
        "No press credentials; nervously checks a shiny wrist chronograph.",
        "Pushes aggressively to photograph workers\u2019 faces near the printing shed.",
        "A gate watchman saw him stepping out of an unmarked sedan two blocks away."
      ],
      isInformant: true,
      rewardFunds: 0,
      rewardSolidarity: 0
    },
    {
      name: "Janusz Bialecki",
      claimedRole: "Retired Hull Welder",
      summary: "Offers spare mimeograph stencils stored in his attic since 1976.",
      clues: [
        "Old welding scars on wrists; greets three shipyard guards by first name.",
        "Remembers the 1970 winter march down to the exact street corner.",
        "Hands over a wrapped parcel of genuine wax-paper stencils."
      ],
      isInformant: false,
      rewardFunds: 18,
      rewardSolidarity: 7
    },
    {
      name: "Wiktor Krol",
      claimedRole: "Steel Mill Delegate from Krakow",
      summary: "Urges workers to march on militia headquarters immediately.",
      clues: [
        "Talks loudly about seizing weapons\u2014violating the shipyard\u2019s nonviolent pledge.",
        "Calls the Gdansk canteen by the wrong name and dodges questions about Krakow.",
        "His rail ticket stub is actually from a local provincial office."
      ],
      isInformant: true,
      rewardFunds: 0,
      rewardSolidarity: 0
    },
    {
      name: "Ewa Dabrowska",
      claimedRole: "Shipyard Clinic Nurse",
      summary: "Delivers warm thermos soup and asks for leaflets for hospital staff.",
      clues: [
        "Carries clinic bandages and wears a wool scarf knit in red-and-white.",
        "Checks on an injured rigger by name before asking for any bulletins.",
        "Well known by every family in the shipyard housing block."
      ],
      isInformant: false,
      rewardFunds: 24,
      rewardSolidarity: 6
    }
  ];
  var visitorCounter = 0;
  function createRandomVisitor(informantChance) {
    const wantInformant = Math.random() < informantChance;
    const pool = VISITOR_TEMPLATES.filter((v) => v.isInformant === wantInformant);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? VISITOR_TEMPLATES[0];
    visitorCounter += 1;
    return {
      id: `visitor_${visitorCounter}`,
      name: pick.name,
      claimedRole: pick.claimedRole,
      summary: pick.summary,
      clues: [...pick.clues],
      isInformant: pick.isInformant,
      rewardFunds: pick.rewardFunds,
      rewardSolidarity: pick.rewardSolidarity,
      revealedExtraClue: false
    };
  }
  var HISTORICAL_EVENTS = [
    {
      id: "evt_crane_operator",
      era: "strike_1980",
      headline: "Veteran Crane Operator Dismissed!",
      body: "Management abruptly fired a beloved shipyard crane operator months before retirement. Thousands gather beneath Crane #4 demanding solidarity.",
      choices: [
        {
          label: "Hold Peaceful Sit-In & Draft Demands",
          detail: "+10 Solidarity, -10 Funds, +4 Provocation",
          solidarityDelta: 10,
          fundsDelta: -10,
          inkDelta: 1,
          leafletsDelta: 2,
          provocationDelta: 4,
          resultText: "Workers stay calmly inside the gates\u2014the peaceful sit-in inspires coastal factories."
        },
        {
          label: "Issue Quiet Legal Petition",
          detail: "+4 Solidarity, -4 Provocation",
          solidarityDelta: 4,
          fundsDelta: 5,
          inkDelta: 0,
          leafletsDelta: 0,
          provocationDelta: -4,
          resultText: "Tensions remain low, though crews still urge bolder unity."
        }
      ]
    },
    {
      id: "evt_bishops_appeal",
      era: "strike_1980",
      headline: "Civic Mediators Urge Nonviolent Discipline",
      body: "Allied intellectuals and parish leaders remind the shipyard committee that staying strictly nonviolent prevents any pretext for armed intervention.",
      choices: [
        {
          label: "Publish Nonviolent Charter",
          detail: "-2 Leaflets, +8 Solidarity, -8 Provocation",
          solidarityDelta: 8,
          fundsDelta: 0,
          inkDelta: 0,
          leafletsDelta: -2,
          provocationDelta: -8,
          resultText: "Clear nonviolent rules calm nerves across Gdansk and win broad public trust."
        },
        {
          label: "Collect Solidarity Dues First",
          detail: "+35 Funds, +3 Solidarity",
          solidarityDelta: 3,
          fundsDelta: 35,
          inkDelta: 0,
          leafletsDelta: 0,
          provocationDelta: 2,
          resultText: "Community donations bolster the shipyard strike fund."
        }
      ]
    },
    {
      id: "evt_martial_crackdown",
      era: "martial_law",
      headline: "Winter Checkpoints Surround the Harbor",
      body: "Armored patrols seal the main boulevard and cut phone lines. Underground couriers await your instructions.",
      choices: [
        {
          label: "Disperse Presses to Cellars",
          detail: "-20 Funds, +4 Ink, -6 Provocation",
          solidarityDelta: 5,
          fundsDelta: -20,
          inkDelta: 4,
          leafletsDelta: 0,
          provocationDelta: -6,
          resultText: "Quiet cellars keep the presses safe while patrols search empty halls."
        },
        {
          label: "Hang Banners on Gantry Cranes",
          detail: "+11 Solidarity, +10 Provocation",
          solidarityDelta: 11,
          fundsDelta: 0,
          inkDelta: 0,
          leafletsDelta: 0,
          provocationDelta: 10,
          resultText: "The bold yellow-crane banner lifts spirits citywide, though patrols tighten."
        }
      ]
    },
    {
      id: "evt_underground_radio",
      era: "underground",
      headline: "Five-Minute Underground Radio Broadcast",
      body: "Engineers built a portable FM transmitter hidden in an apartment attic. A brief broadcast could reach the entire Baltic coast.",
      choices: [
        {
          label: "Broadcast Solidarity News",
          detail: "-25 Funds, +12 Solidarity, +5 Provocation",
          solidarityDelta: 12,
          fundsDelta: -25,
          inkDelta: 0,
          leafletsDelta: 3,
          provocationDelta: 5,
          resultText: "Families tune in across Gdansk\u2014morale surges before the van moves on safely."
        },
        {
          label: "Trade Spare Parts for Ink",
          detail: "+5 Ink, +15 Funds, -3 Provocation",
          solidarityDelta: 2,
          fundsDelta: 15,
          inkDelta: 5,
          leafletsDelta: 0,
          provocationDelta: -3,
          resultText: "The underground press is well-stocked for the coming months."
        }
      ]
    },
    {
      id: "evt_international_support",
      era: "underground",
      headline: "Dockworkers Abroad Send Aid Parcel",
      body: "Sympathetic Baltic and European dockworkers quietly route funds and paper rolls through harbor sailors.",
      choices: [
        {
          label: "Invest in Paper & Printing Ink",
          detail: "+6 Ink, +4 Leaflets",
          solidarityDelta: 4,
          fundsDelta: 10,
          inkDelta: 6,
          leafletsDelta: 4,
          provocationDelta: 2,
          resultText: "Fresh paper crates arrive safely at the printing shed."
        },
        {
          label: "Support Striker Families & Canteen",
          detail: "+45 Funds, +7 Solidarity, -5 Provocation",
          solidarityDelta: 7,
          fundsDelta: 45,
          inkDelta: 0,
          leafletsDelta: 0,
          provocationDelta: -5,
          resultText: "Families are fed and community bonds grow unbreakable."
        }
      ]
    }
  ];
  var ROUND_TABLE_ROUNDS = [
    {
      id: 1,
      topic: "Accord I: Re-Legalize Independent Trade Unions",
      description: "Present your ratified union demands to restore Solidarity as a lawful, independent civic union.",
      requiredDemands: 5,
      requiredSolidarity: 45,
      chipCost: 4,
      provocationRisk: 6
    },
    {
      id: 2,
      topic: "Accord II: Press Access & Civic Transparency",
      description: "Negotiate legal independent newspapers, campaign broadcasts, and amnesty for peaceful organizers.",
      requiredDemands: 9,
      requiredSolidarity: 58,
      chipCost: 5,
      provocationRisk: 8
    },
    {
      id: 3,
      topic: "Accord III: Semi-Free Parliamentary Elections (June 1989)",
      description: "Commit your broad cross-society unity to win peaceful, contested national elections without bloodshed.",
      requiredDemands: 12,
      requiredSolidarity: 68,
      chipCost: 6,
      provocationRisk: 5
    }
  ];
  var MONTH_NAMES = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  function formatShipyardDate(monthIndex) {
    const totalMonths = 1980 * 12 + 7 + Math.floor(monthIndex);
    const year = Math.floor(totalMonths / 12);
    const month = totalMonths % 12;
    return `${MONTH_NAMES[month]} ${year}`;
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

  // src/systems/audioSystem.ts
  var ShipyardAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "solidarity_shipyard_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async initAndUnlock() {
      this.manager.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.manager.load({
          bgm: "assets/audio/bgm_shipyard.mp3",
          press: "assets/audio/sfx_press.wav",
          wood: "assets/audio/sfx_wood_click.wav",
          applause: "assets/audio/sfx_applause.wav",
          alert: "assets/audio/sfx_alert.wav",
          stamp: "assets/audio/sfx_stamp.wav",
          guitar: "assets/audio/sfx_guitar.wav",
          smuggle: "assets/audio/sfx_smuggle.wav",
          victory: "assets/audio/sfx_victory.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 700 });
      }
    }
    play(key, volume = 0.7) {
      if (!this.loaded) return;
      this.manager.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var shipyardAudio = new ShipyardAudio();

  // src/systems/gameStore.ts
  var MONTHS_PER_SECOND = 0.42;
  var GameStore = class extends eventemitter3_default {
    screen = "title";
    monthIndex = 0;
    // 0..106
    era = "strike_1980";
    solidarity = 48;
    provocation = 14;
    funds = 120;
    ink = 6;
    leaflets = 5;
    ratifiedDemandIds = [];
    bargainingChips = 0;
    activeVisitor = null;
    pendingEvent = null;
    triggeredEventIds = /* @__PURE__ */ new Set();
    roundTableStage = 0;
    roundTableUnlocked = false;
    ending = null;
    paused = false;
    activeModal = null;
    playerPos = { x: 800, y: 540 };
    highScore = 0;
    visitorCooldown = 7;
    duesTimer = 0;
    eventCheckTimer = 14;
    stats = {
      leafletsPrinted: 0,
      smuggleSuccesses: 0,
      smuggleCaught: 0,
      alliesTrusted: 0,
      informantsRejected: 0,
      informantsMissed: 0,
      concertsHosted: 0,
      forumsHosted: 0
    };
    constructor() {
      super();
      void loadState("solidarity_high_score", 0).then((v) => {
        if (Number.isFinite(v)) this.highScore = v;
      });
    }
    getEraDef(eraId = this.era) {
      return ERAS.find((e) => e.id === eraId) ?? ERAS[0];
    }
    computeScore() {
      return Math.round(
        this.ratifiedDemandIds.length * 100 + this.solidarity * 5 + this.roundTableStage * 300 + this.stats.alliesTrusted * 35 + this.stats.informantsRejected * 45 + this.stats.concertsHosted * 30
      );
    }
    getSnapshot() {
      const eraDef = this.getEraDef();
      return {
        screen: this.screen,
        score: this.computeScore(),
        lives: this.provocation >= 100 ? 0 : 1,
        monthIndex: Math.floor(this.monthIndex),
        dateLabel: formatShipyardDate(this.monthIndex),
        era: this.era,
        eraName: eraDef.name,
        solidarity: Math.round(this.solidarity),
        provocation: Math.round(this.provocation),
        funds: Math.round(this.funds),
        ink: this.ink,
        leaflets: this.leaflets,
        ratifiedDemandIds: [...this.ratifiedDemandIds],
        bargainingChips: this.bargainingChips,
        activeVisitor: this.activeVisitor ? { ...this.activeVisitor } : null,
        pendingEvent: this.pendingEvent,
        roundTableStage: this.roundTableStage,
        roundTableUnlocked: this.roundTableUnlocked,
        ending: this.ending ? { ...this.ending } : null,
        stats: { ...this.stats },
        player: { ...this.playerPos },
        paused: this.paused,
        activeModal: this.activeModal
      };
    }
    getHighScore() {
      return Math.max(this.highScore, this.computeScore());
    }
    setPlayerPosition(x, y) {
      this.playerPos.x = Math.round(x);
      this.playerPos.y = Math.round(y);
    }
    startNewGame() {
      this.screen = "playing";
      this.monthIndex = 0;
      this.era = "strike_1980";
      this.solidarity = 48;
      this.provocation = 14;
      this.funds = 120;
      this.ink = 6;
      this.leaflets = 5;
      this.ratifiedDemandIds = [];
      this.bargainingChips = 0;
      this.activeVisitor = null;
      this.pendingEvent = null;
      this.triggeredEventIds.clear();
      this.roundTableStage = 0;
      this.roundTableUnlocked = false;
      this.ending = null;
      this.paused = false;
      this.activeModal = null;
      this.playerPos = { x: 800, y: 540 };
      this.visitorCooldown = 6;
      this.duesTimer = 0;
      this.eventCheckTimer = 15;
      this.stats = {
        leafletsPrinted: 0,
        smuggleSuccesses: 0,
        smuggleCaught: 0,
        alliesTrusted: 0,
        informantsRejected: 0,
        informantsMissed: 0,
        concertsHosted: 0,
        forumsHosted: 0
      };
      this.emit("stateChanged", this.getSnapshot());
      this.emitToast("August 1980: Ratify the 21 demands, print leaflets, and keep Provocation below 100%!");
    }
    setPaused(p) {
      this.paused = p;
      this.emit("stateChanged", this.getSnapshot());
    }
    openModal(modal) {
      if (this.screen !== "playing" && modal !== null) return;
      if (modal === "roundtable" && !this.roundTableUnlocked) {
        this.emitToast("The 1989 Round Table opens once you reach Spring 1989 (or ratify 12+ demands).");
        return;
      }
      this.activeModal = modal;
      this.emit("modalChanged", modal);
      this.emit("stateChanged", this.getSnapshot());
    }
    emitToast(msg) {
      this.emit("toast", msg);
    }
    clampGauges() {
      this.solidarity = Math.max(0, Math.min(100, this.solidarity));
      this.provocation = Math.max(0, Math.min(100, this.provocation));
      this.funds = Math.max(0, this.funds);
      this.ink = Math.max(0, this.ink);
      this.leaflets = Math.max(0, this.leaflets);
    }
    checkEndConditions() {
      if (this.screen !== "playing") return;
      if (this.provocation >= 100) {
        this.finishGame(
          false,
          "military_intervention",
          "External Military Intervention",
          "Provocation crossed the breaking point. External armored divisions intervened to crush the strike before peaceful talks could take hold. Keep nonviolent discipline, turn away informants, and cool tensions in the canteen."
        );
        return;
      }
      if (this.solidarity <= 0) {
        this.finishGame(
          false,
          "solidarity_collapsed",
          "Movement Exhausted",
          "Civic Solidarity faded under economic hardship and isolation. Keep the underground printing press running and rally workers in the canteen to hold society together."
        );
        return;
      }
      if (this.roundTableStage >= ROUND_TABLE_ROUNDS.length) {
        shipyardAudio.play("victory", 0.8);
        this.finishGame(
          true,
          "round_table_victory",
          "1989 Round Table Victory!",
          `Through nine years of nonviolent solidarity, you ratified ${this.ratifiedDemandIds.length} of the 21 demands and united shipyard workers, intellectuals, and citizens to win peaceful semi-free elections in June 1989!`
        );
      }
    }
    finishGame(victory, reason, title, summary) {
      this.screen = "gameover";
      this.activeModal = null;
      this.ending = { victory, reason, title, summary };
      const finalScore = this.computeScore();
      if (finalScore > this.highScore) {
        this.highScore = finalScore;
        void saveState("solidarity_high_score", this.highScore);
      }
      this.emit("modalChanged", null);
      this.emit("stateChanged", this.getSnapshot());
    }
    tick(dt) {
      if (this.screen !== "playing" || this.paused || this.activeModal !== null) return;
      const eraDef = this.getEraDef();
      if (this.monthIndex < 106) {
        this.monthIndex = Math.min(106, this.monthIndex + dt * MONTHS_PER_SECOND);
        this.checkEraTransition();
      }
      const demandBuffer = this.ratifiedDemandIds.length * 8e-3;
      this.solidarity += (eraDef.solidarityDriftPerSec + demandBuffer) * dt;
      this.provocation += eraDef.provocationDriftPerSec * dt;
      this.duesTimer += dt;
      if (this.duesTimer >= 5.5) {
        this.duesTimer = 0;
        const dues = Math.max(4, Math.round(4 + this.solidarity * 0.14));
        this.funds += dues;
      }
      if (!this.activeVisitor) {
        this.visitorCooldown -= dt;
        if (this.visitorCooldown <= 0) {
          this.activeVisitor = createRandomVisitor(eraDef.informantChance);
          this.visitorCooldown = 14 + Math.random() * 8;
          shipyardAudio.play("alert", 0.55);
          this.emitToast(`Visitor arrived at Gate #2: ${this.activeVisitor.name} (${this.activeVisitor.claimedRole}).`);
          this.emit("visitorArrived", this.activeVisitor);
        }
      }
      if (!this.pendingEvent) {
        this.eventCheckTimer -= dt;
        if (this.eventCheckTimer <= 0) {
          this.eventCheckTimer = 26 + Math.random() * 10;
          const candidates = HISTORICAL_EVENTS.filter(
            (e) => e.era === this.era && !this.triggeredEventIds.has(e.id)
          );
          if (candidates.length > 0) {
            const picked = candidates[0];
            this.triggeredEventIds.add(picked.id);
            this.pendingEvent = picked;
            shipyardAudio.play("alert", 0.65);
            this.openModal("event");
          }
        }
      }
      this.clampGauges();
      this.checkEndConditions();
      this.emit("stateChanged", this.getSnapshot());
    }
    checkEraTransition() {
      const m = this.monthIndex;
      let nextEra = "strike_1980";
      if (m >= 98) nextEra = "round_table";
      else if (m >= 40) nextEra = "underground";
      else if (m >= 16) nextEra = "martial_law";
      if (nextEra !== this.era) {
        this.era = nextEra;
        const def = this.getEraDef(nextEra);
        shipyardAudio.play("alert", 0.7);
        this.emitToast(def.bannerText);
        this.emit("worldEffect", { type: "era", text: def.name });
        if (nextEra === "round_table") {
          this.roundTableUnlocked = true;
        }
      }
    }
    // --- PLAYER ACTIONS ---
    ratifyDemand(demandId) {
      const demand = TWENTY_ONE_DEMANDS.find((d) => d.id === demandId);
      if (!demand) return { ok: false, message: "Demand not found." };
      if (this.ratifiedDemandIds.includes(demandId)) {
        return { ok: false, message: "Already ratified on the plywood board." };
      }
      if (this.leaflets < demand.leafletCost) {
        return { ok: false, message: `Need ${demand.leafletCost} Leaflets (print more at the Press).` };
      }
      if (this.funds < demand.fundCost) {
        return { ok: false, message: `Need ${demand.fundCost} zl Strike Funds.` };
      }
      this.leaflets -= demand.leafletCost;
      this.funds -= demand.fundCost;
      this.solidarity += demand.solidarityReward;
      this.provocation += 2;
      this.ratifiedDemandIds.push(demandId);
      this.bargainingChips += demand.chipValue;
      if (this.ratifiedDemandIds.length >= 12 && !this.roundTableUnlocked) {
        this.roundTableUnlocked = true;
        this.emitToast("12+ Demands ratified! Early Round Table Talks unlocked!");
      }
      this.clampGauges();
      shipyardAudio.play("wood", 0.75);
      this.emit("worldEffect", {
        type: "demand",
        station: "board",
        text: `Demand #${demand.id} Ratified!`
      });
      this.emitToast(`Ratified Demand #${demand.id}: ${demand.title} (+${demand.chipValue} Chips).`);
      this.checkEndConditions();
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true, message: "Demand ratified!" };
    }
    printLeaflets(batchSize = 1) {
      const inkCost = batchSize;
      if (this.ink < inkCost) {
        return { ok: false, message: `Need ${inkCost} Ink crates. Smuggle more at the Harbor Dock!` };
      }
      const produced = batchSize * 2;
      this.ink -= inkCost;
      this.leaflets += produced;
      this.solidarity += batchSize * 3;
      this.provocation += batchSize * 1.5;
      this.stats.leafletsPrinted += produced;
      this.clampGauges();
      shipyardAudio.play("press", 0.75);
      this.emit("worldEffect", {
        type: "print",
        station: "press",
        text: `+${produced} Leaflets`
      });
      this.emitToast(`Mimeograph clatters! Printed +${produced} Leaflets (+${batchSize * 3} Solidarity).`);
      this.checkEndConditions();
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true, message: `Printed ${produced} leaflets.` };
    }
    runSmuggleRoute(routeId) {
      const route = SMUGGLE_ROUTES.find((r) => r.id === routeId);
      if (!route) return { ok: false, caught: false, message: "Unknown route." };
      if (this.funds < route.fundCost) {
        return { ok: false, caught: false, message: `Need ${route.fundCost} zl Strike Funds.` };
      }
      this.funds -= route.fundCost;
      const eraDef = this.getEraDef();
      const totalRisk = Math.min(82, route.baseRiskPct + eraDef.smuggleRiskBonus);
      const roll = Math.random() * 100;
      if (roll < totalRisk) {
        this.provocation += route.provocationOnFail;
        this.stats.smuggleCaught += 1;
        const salvaged = 1;
        this.ink += salvaged;
        this.clampGauges();
        shipyardAudio.play("alert", 0.7);
        const msg = `Roadblock spotted on ${route.name}! Salvaged ${salvaged} Ink, +${route.provocationOnFail} Provocation.`;
        this.emit("worldEffect", { type: "smuggle_fail", station: "dock", text: "Roadblock!" });
        this.emitToast(msg);
        this.checkEndConditions();
        this.emit("stateChanged", this.getSnapshot());
        return { ok: true, caught: true, message: msg };
      } else {
        const gained = route.inkMin + Math.floor(Math.random() * (route.inkMax - route.inkMin + 1));
        this.ink += gained;
        this.provocation += route.provocationOnSuccess;
        this.stats.smuggleSuccesses += 1;
        this.clampGauges();
        shipyardAudio.play("smuggle", 0.7);
        const msg = `Cargo slipped past checkpoints via ${route.name}! +${gained} Ink crates delivered.`;
        this.emit("worldEffect", { type: "smuggle_ok", station: "dock", text: `+${gained} Ink` });
        this.emitToast(msg);
        this.checkEndConditions();
        this.emit("stateChanged", this.getSnapshot());
        return { ok: true, caught: false, message: msg };
      }
    }
    questionVisitor() {
      if (!this.activeVisitor) return { ok: false, message: "No visitor at Gate #2." };
      if (this.activeVisitor.revealedExtraClue) return { ok: false, message: "All clues already gathered." };
      this.activeVisitor.revealedExtraClue = true;
      shipyardAudio.play("wood", 0.55);
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true, message: this.activeVisitor.clues[2] };
    }
    decideVisitor(shareLeaflets) {
      const v = this.activeVisitor;
      if (!v) return { ok: false, message: "No visitor waiting." };
      let msg = "";
      if (shareLeaflets) {
        if (this.leaflets < 1) {
          return { ok: false, message: "Need at least 1 Leaflet to share. Print some at the Press!" };
        }
        this.leaflets -= 1;
        if (v.isInformant) {
          this.provocation += 16;
          this.solidarity -= 5;
          this.stats.informantsMissed += 1;
          shipyardAudio.play("alert", 0.75);
          msg = `Informant! ${v.name} leaked press rumors to militia patrols (+16 Provocation, -5 Solidarity).`;
          this.emit("worldEffect", { type: "vet_bad", station: "gate", text: "Informant!" });
        } else {
          this.solidarity += v.rewardSolidarity;
          this.funds += v.rewardFunds;
          this.stats.alliesTrusted += 1;
          shipyardAudio.play("stamp", 0.7);
          msg = `Trusted Ally! ${v.name} spread bulletins across Gdansk (+${v.rewardSolidarity} Solidarity, +${v.rewardFunds} zl).`;
          this.emit("worldEffect", { type: "vet_good", station: "gate", text: "+Solidarity!" });
        }
      } else {
        if (v.isInformant) {
          this.provocation -= 4;
          this.solidarity += 2;
          this.stats.informantsRejected += 1;
          shipyardAudio.play("stamp", 0.65);
          msg = `Sharp eye! ${v.name} was a state informant\u2014turned away safely (-4 Provocation).`;
          this.emit("worldEffect", { type: "vet_good", station: "gate", text: "Informant Blocked" });
        } else {
          this.solidarity -= 2;
          shipyardAudio.play("wood", 0.5);
          msg = `Turned away ${v.name} out of caution (-2 Solidarity).`;
        }
      }
      this.activeVisitor = null;
      this.clampGauges();
      this.emitToast(msg);
      this.emit("visitorCleared");
      this.checkEndConditions();
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true, message: msg };
    }
    hostCanteenAction(kind) {
      if (kind === "forum") {
        const cost = 25;
        if (this.funds < cost) return { ok: false, message: `Need ${cost} zl Strike Funds.` };
        this.funds -= cost;
        this.solidarity += 7;
        this.provocation -= 10;
        this.stats.forumsHosted += 1;
        shipyardAudio.play("applause", 0.7);
        const msg = "Open Worker Forum held in the canteen! (+7 Solidarity, -10 Provocation)";
        this.emit("worldEffect", { type: "forum", station: "canteen", text: "Open Forum!" });
        this.emitToast(msg);
      } else {
        const cost = 40;
        if (this.funds < cost) return { ok: false, message: `Need ${cost} zl Strike Funds.` };
        this.funds -= cost;
        this.solidarity += 14;
        this.provocation -= 6;
        this.stats.concertsHosted += 1;
        shipyardAudio.play("guitar", 0.8);
        setTimeout(() => shipyardAudio.play("applause", 0.55), 350);
        const msg = "Acoustic Solidarity Concert! Workers sing beneath the cranes (+14 Solidarity, -6 Provocation).";
        this.emit("worldEffect", { type: "concert", station: "canteen", text: "Solidarity Concert!" });
        this.emitToast(msg);
      }
      this.clampGauges();
      this.checkEndConditions();
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true, message: "Canteen morale boosted!" };
    }
    resolveHistoricalEvent(choiceIdx) {
      const evt = this.pendingEvent;
      if (!evt) return;
      const c = evt.choices[choiceIdx];
      this.solidarity += c.solidarityDelta;
      this.funds += c.fundsDelta;
      this.ink += c.inkDelta;
      this.leaflets += c.leafletsDelta;
      this.provocation += c.provocationDelta;
      this.pendingEvent = null;
      this.activeModal = null;
      this.clampGauges();
      shipyardAudio.play("stamp", 0.7);
      this.emitToast(c.resultText);
      this.emit("modalChanged", null);
      this.checkEndConditions();
      this.emit("stateChanged", this.getSnapshot());
    }
    bargainRoundTable() {
      const round = ROUND_TABLE_ROUNDS[this.roundTableStage];
      if (!round) return { ok: false, message: "All Round Table accords already signed!" };
      if (this.ratifiedDemandIds.length < round.requiredDemands) {
        return {
          ok: false,
          message: `Need at least ${round.requiredDemands} ratified demands on the plywood board.`
        };
      }
      if (this.solidarity < round.requiredSolidarity) {
        return {
          ok: false,
          message: `Need at least ${round.requiredSolidarity}% Civic Solidarity.`
        };
      }
      if (this.bargainingChips < round.chipCost) {
        return {
          ok: false,
          message: `Need ${round.chipCost} Bargaining Chips (ratify more demands).`
        };
      }
      this.bargainingChips -= round.chipCost;
      this.provocation = Math.max(0, this.provocation - 5);
      this.roundTableStage += 1;
      shipyardAudio.play("stamp", 0.8);
      const msg = `Signed ${round.topic}!`;
      this.emitToast(msg);
      this.checkEndConditions();
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true, message: msg };
    }
  };
  var gameStore = new GameStore();

  // src/scenes/ShipyardScene.ts
  var WORLD_W = 1600;
  var WORLD_H = 1040;
  var ShipyardScene = class extends import_phaser.default.Scene {
    player;
    playerShadow;
    moveTarget = null;
    cursors;
    wasd;
    stations = [];
    workers = [];
    visitorSprite = null;
    visitorAlert = null;
    militiaSprites = [];
    martialOverlay;
    promptText;
    nearestStation = null;
    playerAnimState = "idle";
    animOrigins = /* @__PURE__ */ new Map();
    resizeHandler;
    worldEffectHandler;
    visitorArrivedHandler;
    visitorClearedHandler;
    stateChangedHandler;
    constructor() {
      super({ key: "ShipyardScene" });
    }
    preload() {
      this.load.image("shipyard_ground", "assets/bg/shipyard_ground.png");
      this.load.image("gantry_crane", "assets/props/gantry_crane.png");
      this.load.image("shipyard_gate", "assets/props/shipyard_gate.png");
      this.load.image("demand_board", "assets/props/demand_board.png");
      this.load.image("printing_press", "assets/props/printing_press.png");
      this.load.image("canteen_hall", "assets/props/canteen_hall.png");
      this.load.image("cargo_dock", "assets/props/cargo_dock.png");
      this.load.image("negotiator_static", "assets/negotiator_idle.png");
      this.load.image("worker_static", "assets/worker_idle.png");
      this.load.image("visitor_static", "assets/visitor_idle.png");
      this.load.image("militia_static", "assets/militia_idle.png");
      const packs = [
        "negotiator_idle",
        "negotiator_walk",
        "worker_idle",
        "worker_walk",
        "visitor_idle",
        "visitor_walk",
        "militia_idle"
      ];
      for (const anim of packs) {
        this.load.pack(`${anim}_pack`, `assets/${anim}/pack.json`);
      }
    }
    create() {
      this.stations = [];
      this.workers = [];
      this.militiaSprites = [];
      this.visitorSprite = null;
      this.visitorAlert = null;
      this.moveTarget = null;
      this.nearestStation = null;
      this.playerAnimState = "idle";
      this.animOrigins.clear();
      for (const anim of [
        "negotiator_idle",
        "negotiator_walk",
        "worker_idle",
        "worker_walk",
        "visitor_idle",
        "visitor_walk",
        "militia_idle"
      ]) {
        const meta = this.cache.json.get(`${anim}__anims`);
        this.animOrigins.set(anim, meta?.origin ?? [0.5, 0.9844]);
      }
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      const ground = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, "shipyard_ground");
      ground.setDepth(0);
      this.drawShipyardGroundDetails();
      const crane1 = this.add.image(255, 195, "gantry_crane").setScale(0.74).setDepth(180);
      const crane2 = this.add.image(1350, 210, "gantry_crane").setScale(0.72).setFlipX(true).setDepth(180);
      this.tweens.add({
        targets: [crane1, crane2],
        angle: { from: -0.45, to: 0.45 },
        duration: 4200,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.createStation("gate", "Gate #2 \u2022 Vet Visitors", "shipyard_gate", 800, 220, 800, 320, 0.62);
      this.createStation("board", "21-Demand Board", "demand_board", 800, 415, 800, 510, 0.44);
      this.createStation("press", "Underground Press", "printing_press", 370, 520, 455, 570, 0.6);
      this.createStation("canteen", "Factory Canteen", "canteen_hall", 1220, 515, 1140, 585, 0.64);
      this.createStation("dock", "Harbor Cargo Dock", "cargo_dock", 440, 835, 525, 765, 0.68);
      const workerSpots = [
        { x: 675, y: 445 },
        { x: 925, y: 455 },
        { x: 1120, y: 635 },
        { x: 1275, y: 660 },
        { x: 520, y: 600 },
        { x: 750, y: 660 }
      ];
      for (const spot of workerSpots) {
        this.spawnWorkerNpc(spot.x, spot.y);
      }
      for (const mx of [655, 945]) {
        const guard = this.createAnimatedChar(mx, 175, "militia_idle", "militia_static");
        guard.setDepth(175).setVisible(false);
        this.militiaSprites.push(guard);
      }
      this.playerShadow = this.add.ellipse(800, 585, 34, 13, 987669, 0.35).setDepth(584);
      this.player = this.createAnimatedChar(800, 585, "negotiator_idle", "negotiator_static");
      this.player.setDepth(585);
      this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
      this.promptText = this.add.text(0, 0, "[E] Interact", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        color: "#efe6d5",
        backgroundColor: "#1e1b18",
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5, 1).setDepth(2e3).setVisible(false);
      this.martialOverlay = this.add.rectangle(0, 0, 4e3, 4e3, 1451318, 0).setScrollFactor(0).setDepth(1500);
      if (this.input.keyboard) {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = {
          W: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          A: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          S: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          D: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          E: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E)
        };
        this.wasd.E.on("down", () => {
          if (this.nearestStation && gameStore.getSnapshot().screen === "playing" && !gameStore.getSnapshot().activeModal) {
            gameStore.openModal(this.nearestStation.id);
          }
        });
      }
      this.input.on("pointerdown", (pointer, currentlyOver) => {
        const snap = gameStore.getSnapshot();
        if (snap.screen !== "playing" || snap.activeModal) return;
        if (currentlyOver.length > 0) return;
        const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        this.moveTarget = {
          x: import_phaser.default.Math.Clamp(wp.x, 110, WORLD_W - 110),
          y: import_phaser.default.Math.Clamp(wp.y, 260, WORLD_H - 120)
        };
        this.spawnWalkRipple(this.moveTarget.x, this.moveTarget.y);
      });
      this.worldEffectHandler = (payload) => this.handleWorldEffect(payload);
      this.visitorArrivedHandler = () => this.spawnVisitorAtGate();
      this.visitorClearedHandler = () => this.dismissVisitorAtGate();
      this.stateChangedHandler = () => this.syncAtmosphere();
      gameStore.on("worldEffect", this.worldEffectHandler);
      gameStore.on("visitorArrived", this.visitorArrivedHandler);
      gameStore.on("visitorCleared", this.visitorClearedHandler);
      gameStore.on("stateChanged", this.stateChangedHandler);
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.updateCameraLayout();
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.worldEffectHandler) gameStore.off("worldEffect", this.worldEffectHandler);
        if (this.visitorArrivedHandler) gameStore.off("visitorArrived", this.visitorArrivedHandler);
        if (this.visitorClearedHandler) gameStore.off("visitorCleared", this.visitorClearedHandler);
        if (this.stateChangedHandler) gameStore.off("stateChanged", this.stateChangedHandler);
      });
      this.game.events.emit("shipyard-ready");
    }
    drawShipyardGroundDetails() {
      const g = this.add.graphics().setDepth(5);
      g.fillStyle(2572630, 0.92);
      g.fillRect(0, 815, 760, 230);
      g.lineStyle(6, 3885138, 1);
      g.lineBetween(0, 815, 760, 815);
      g.lineBetween(760, 815, 760, 1045);
      g.lineStyle(2, 5207441, 0.45);
      for (let i = 0; i < 8; i++) {
        g.lineBetween(60 + i * 85, 860 + i % 3 * 45, 115 + i * 85, 860 + i % 3 * 45);
      }
      g.lineStyle(3, 14657064, 0.28);
      g.strokeRoundedRect(290, 275, 1020, 480, 18);
      g.lineStyle(2, 15722197, 0.18);
      g.lineBetween(800, 300, 800, 720);
      g.lineBetween(430, 560, 1170, 560);
      g.fillStyle(3813933, 0.85);
      g.fillRect(0, 145, 680, 14);
      g.fillRect(920, 145, 680, 14);
    }
    createAnimatedChar(x, y, animKey, fallbackKey) {
      const hasAnim = this.anims.exists(animKey);
      const initialTex = hasAnim ? `${animKey}__f000` : fallbackKey;
      const sprite = this.add.sprite(x, y, initialTex);
      if (hasAnim) {
        const origin = this.animOrigins.get(animKey) ?? [0.5, 0.9844];
        sprite.setOrigin(origin[0], origin[1]);
        sprite.play(animKey);
      } else {
        sprite.setOrigin(0.5, 0.95);
      }
      return sprite;
    }
    playCharAnim(sprite, animKey) {
      if (!this.anims.exists(animKey)) return;
      if (sprite.anims.currentAnim?.key === animKey) return;
      const origin = this.animOrigins.get(animKey) ?? [0.5, 0.9844];
      sprite.setOrigin(origin[0], origin[1]);
      sprite.play(animKey);
    }
    createStation(id, label, textureKey, x, y, interactX, interactY, scale) {
      const ring = this.add.circle(interactX, interactY, 34, 14657064, 0.15).setStrokeStyle(2, 14657064, 0.65).setDepth(20);
      const sprite = this.add.image(x, y, textureKey).setScale(scale).setDepth(Math.round(y)).setInteractive({ useHandCursor: true });
      const labelText = this.add.text(0, 0, label, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "12px",
        color: "#1e1b18"
      }).setOrigin(0.5);
      const padW = labelText.width + 18;
      const padH = 24;
      const plate = this.add.rectangle(0, 0, padW, padH, 15722197, 0.94).setStrokeStyle(2, 1973016);
      const badge = this.add.container(x, y + (textureKey === "demand_board" ? 68 : 96), [plate, labelText]);
      badge.setDepth(1200);
      let alertDot;
      if (id === "gate") {
        alertDot = this.add.circle(padW / 2 - 2, -padH / 2 + 2, 7, 12069157).setStrokeStyle(2, 16777215).setVisible(false);
        badge.add(alertDot);
      }
      sprite.on("pointerdown", () => {
        const snap = gameStore.getSnapshot();
        if (snap.screen !== "playing" || snap.activeModal) return;
        const dist = import_phaser.default.Math.Distance.Between(this.player.x, this.player.y, interactX, interactY);
        if (dist < 130) {
          gameStore.openModal(id);
        } else {
          this.moveTarget = { x: interactX, y: interactY, openStation: id };
          this.spawnWalkRipple(interactX, interactY);
        }
      });
      sprite.on("pointerover", () => {
        ring.setFillStyle(14657064, 0.34);
      });
      sprite.on("pointerout", () => {
        ring.setFillStyle(14657064, 0.15);
      });
      this.stations.push({ id, label, x, y, interactX, interactY, sprite, ring, badge, alertDot });
    }
    spawnWorkerNpc(x, y) {
      const sprite = this.createAnimatedChar(x, y, "worker_idle", "worker_static");
      sprite.setDepth(Math.round(y));
      this.workers.push({
        sprite,
        homeX: x,
        homeY: y,
        targetX: x,
        targetY: y,
        waitTimer: 1.5 + Math.random() * 4,
        speed: 52 + Math.random() * 18
      });
    }
    spawnVisitorAtGate() {
      this.dismissVisitorAtGate();
      const gateStation = this.stations.find((s) => s.id === "gate");
      if (gateStation?.alertDot) gateStation.alertDot.setVisible(true);
      const sprite = this.createAnimatedChar(800, 120, "visitor_walk", "visitor_static");
      sprite.setDepth(280);
      this.visitorSprite = sprite;
      this.tweens.add({
        targets: sprite,
        y: 295,
        x: 845,
        duration: 1800,
        ease: "Sine.easeOut",
        onComplete: () => {
          if (!this.visitorSprite) return;
          this.playCharAnim(this.visitorSprite, "visitor_idle");
          this.visitorAlert = this.add.text(845, 200, "!", {
            fontFamily: "SpaceMono, monospace",
            fontSize: "18px",
            color: "#fff8ef",
            backgroundColor: "#b82925",
            padding: { x: 8, y: 2 }
          }).setOrigin(0.5).setDepth(1300);
          this.tweens.add({
            targets: this.visitorAlert,
            y: 192,
            duration: 500,
            yoyo: true,
            repeat: -1
          });
        }
      });
    }
    dismissVisitorAtGate() {
      const gateStation = this.stations.find((s) => s.id === "gate");
      if (gateStation?.alertDot) gateStation.alertDot.setVisible(false);
      if (this.visitorAlert) {
        this.visitorAlert.destroy();
        this.visitorAlert = null;
      }
      if (this.visitorSprite) {
        const departing = this.visitorSprite;
        this.visitorSprite = null;
        this.playCharAnim(departing, "visitor_walk");
        this.tweens.add({
          targets: departing,
          y: 110,
          alpha: 0,
          duration: 900,
          onComplete: () => departing.destroy()
        });
      }
    }
    spawnWalkRipple(x, y) {
      const c = this.add.circle(x, y, 8, 14657064, 0.15).setStrokeStyle(2, 14657064, 0.9).setDepth(30);
      this.tweens.add({
        targets: c,
        scale: 2.8,
        alpha: 0,
        duration: 360,
        onComplete: () => c.destroy()
      });
    }
    handleWorldEffect(payload) {
      const station = payload.station ? this.stations.find((s) => s.id === payload.station) : void 0;
      const fx = station ? station.x : this.player.x;
      const fy = station ? station.y - 30 : this.player.y - 60;
      if (payload.text) {
        const color = payload.type === "smuggle_fail" || payload.type === "vet_bad" ? "#ff6b6b" : "#ffe082";
        const floater = this.add.text(fx, fy, payload.text, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "15px",
          color,
          stroke: "#1e1b18",
          strokeThickness: 4
        }).setOrigin(0.5).setDepth(2100);
        this.tweens.add({
          targets: floater,
          y: fy - 48,
          alpha: 0,
          duration: 1350,
          ease: "Cubic.easeOut",
          onComplete: () => floater.destroy()
        });
      }
      if (payload.type === "print" || payload.type === "concert" || payload.type === "demand") {
        const count = payload.type === "concert" ? 8 : 5;
        for (let i = 0; i < count; i++) {
          const sym = payload.type === "concert" ? "\u266A" : payload.type === "demand" ? "\u2605" : "\u25A4";
          const p = this.add.text(fx + import_phaser.default.Math.Between(-30, 30), fy, sym, {
            fontSize: "18px",
            color: payload.type === "demand" ? "#b82925" : "#efe6d5",
            stroke: "#1e1b18",
            strokeThickness: 3
          }).setOrigin(0.5).setDepth(2050);
          this.tweens.add({
            targets: p,
            x: p.x + import_phaser.default.Math.Between(-55, 55),
            y: p.y - import_phaser.default.Math.Between(45, 95),
            alpha: 0,
            duration: 900 + i * 90,
            onComplete: () => p.destroy()
          });
        }
      }
    }
    syncAtmosphere() {
      const snap = gameStore.getSnapshot();
      const isMartial = snap.era === "martial_law";
      for (const guard of this.militiaSprites) {
        guard.setVisible(isMartial || snap.provocation >= 65);
      }
      const targetAlpha = isMartial ? 0.16 : snap.provocation > 75 ? 0.12 : 0;
      this.martialOverlay.setFillStyle(snap.provocation > 75 ? 6035480 : 1451318, targetAlpha);
    }
    walkToStation(stationId) {
      const st = this.stations.find((s) => s.id === stationId);
      if (!st) {
        gameStore.openModal(stationId);
        return;
      }
      const dist = import_phaser.default.Math.Distance.Between(this.player.x, this.player.y, st.interactX, st.interactY);
      if (dist < 140) {
        gameStore.openModal(stationId);
      } else {
        this.moveTarget = { x: st.interactX, y: st.interactY, openStation: stationId };
        this.spawnWalkRipple(st.interactX, st.interactY);
      }
    }
    updateCameraLayout() {
      const w = this.scale.width;
      const h = this.scale.height;
      const zoom = import_phaser.default.Math.Clamp(Math.min(w / 1080, h / 680), 0.72, 1.12);
      this.cameras.main.setZoom(zoom);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      const snap = gameStore.getSnapshot();
      gameStore.tick(dt);
      this.updateWorkers(dt);
      if (snap.screen !== "playing" || snap.activeModal) {
        this.setPlayerIdle();
        this.promptText.setVisible(false);
        return;
      }
      const speed = 215;
      let vx = 0;
      let vy = 0;
      if (this.cursors?.left.isDown || this.wasd?.A.isDown) vx -= 1;
      if (this.cursors?.right.isDown || this.wasd?.D.isDown) vx += 1;
      if (this.cursors?.up.isDown || this.wasd?.W.isDown) vy -= 1;
      if (this.cursors?.down.isDown || this.wasd?.S.isDown) vy += 1;
      if (vx !== 0 || vy !== 0) {
        this.moveTarget = null;
        const len = Math.hypot(vx, vy);
        vx = vx / len * speed;
        vy = vy / len * speed;
      } else if (this.moveTarget) {
        const dx = this.moveTarget.x - this.player.x;
        const dy = this.moveTarget.y - this.player.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 12) {
          const stationToOpen = this.moveTarget.openStation;
          this.moveTarget = null;
          if (stationToOpen) {
            gameStore.openModal(stationToOpen);
          }
        } else {
          vx = dx / dist * speed;
          vy = dy / dist * speed;
        }
      }
      if (vx !== 0 || vy !== 0) {
        this.player.x = import_phaser.default.Math.Clamp(this.player.x + vx * dt, 90, WORLD_W - 90);
        this.player.y = import_phaser.default.Math.Clamp(this.player.y + vy * dt, 250, WORLD_H - 95);
        this.player.setDepth(Math.round(this.player.y));
        this.playerShadow.setPosition(this.player.x, this.player.y - 2).setDepth(Math.round(this.player.y) - 1);
        if (vx < -5) this.player.setFlipX(true);
        else if (vx > 5) this.player.setFlipX(false);
        if (this.playerAnimState !== "walk") {
          this.playerAnimState = "walk";
          this.playCharAnim(this.player, "negotiator_walk");
        }
        gameStore.setPlayerPosition(this.player.x, this.player.y);
      } else {
        this.setPlayerIdle();
      }
      let closest = null;
      let bestDist = 115;
      for (const st of this.stations) {
        const d = import_phaser.default.Math.Distance.Between(this.player.x, this.player.y, st.interactX, st.interactY);
        if (d < bestDist) {
          bestDist = d;
          closest = st;
        }
      }
      this.nearestStation = closest;
      if (closest) {
        this.promptText.setText(`[E] ${closest.label}`).setPosition(closest.interactX, closest.interactY - 46).setVisible(true);
      } else {
        this.promptText.setVisible(false);
      }
    }
    setPlayerIdle() {
      if (this.playerAnimState !== "idle") {
        this.playerAnimState = "idle";
        this.playCharAnim(this.player, "negotiator_idle");
      }
    }
    updateWorkers(dt) {
      for (const w of this.workers) {
        const dx = w.targetX - w.sprite.x;
        const dy = w.targetY - w.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 6) {
          w.sprite.x += dx / dist * w.speed * dt;
          w.sprite.y += dy / dist * w.speed * dt;
          w.sprite.setDepth(Math.round(w.sprite.y));
          if (dx < -2) w.sprite.setFlipX(true);
          else if (dx > 2) w.sprite.setFlipX(false);
          this.playCharAnim(w.sprite, "worker_walk");
        } else {
          this.playCharAnim(w.sprite, "worker_idle");
          w.waitTimer -= dt;
          if (w.waitTimer <= 0) {
            w.waitTimer = 2.5 + Math.random() * 4.5;
            w.targetX = import_phaser.default.Math.Clamp(w.homeX + import_phaser.default.Math.Between(-65, 65), 140, WORLD_W - 140);
            w.targetY = import_phaser.default.Math.Clamp(w.homeY + import_phaser.default.Math.Between(-35, 35), 290, 790);
          }
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    titleOverlay = document.getElementById("title-overlay");
    endingOverlay = document.getElementById("ending-overlay");
    modalBackdrop = document.getElementById("modal-backdrop");
    modalSheet = document.getElementById("modal-sheet");
    modalSubtitle = document.getElementById("modal-subtitle");
    modalTitle = document.getElementById("modal-title");
    modalBody = document.getElementById("modal-body");
    toastBanner = document.getElementById("toast-banner");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnCloseModal = document.getElementById("modal-close");
    btnRoundTable = document.getElementById("btn-round-table");
    toastTimer = null;
    demandFilter = "all";
    onStationJump;
    constructor(onStationJump) {
      this.onStationJump = onStationJump;
      this.bindEvents();
    }
    markSceneReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Enter Shipyard (Aug 1980)";
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        void shipyardAudio.initAndUnlock();
        shipyardAudio.play("wood", 0.65);
        gameStore.startNewGame();
      });
      this.btnRestart.addEventListener("click", () => {
        void shipyardAudio.initAndUnlock();
        shipyardAudio.play("wood", 0.65);
        gameStore.startNewGame();
      });
      this.btnMute.addEventListener("click", () => {
        void shipyardAudio.initAndUnlock();
        const muted = shipyardAudio.toggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
      });
      this.btnHelp.addEventListener("click", () => {
        gameStore.openModal("help");
      });
      this.btnCloseModal.addEventListener("click", () => {
        if (gameStore.getSnapshot().activeModal === "event") return;
        gameStore.openModal(null);
      });
      this.modalBackdrop.addEventListener("click", (e) => {
        if (e.target === this.modalBackdrop && gameStore.getSnapshot().activeModal !== "event") {
          gameStore.openModal(null);
        }
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          const active = gameStore.getSnapshot().activeModal;
          if (active && active !== "event") {
            gameStore.openModal(null);
          }
        }
      });
      document.querySelectorAll(".station-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const station = btn.dataset.station;
          if (!station) return;
          if (station === "roundtable") {
            gameStore.openModal("roundtable");
          } else {
            this.onStationJump(station);
          }
        });
      });
      gameStore.on("stateChanged", (snap) => this.renderState(snap));
      gameStore.on("modalChanged", () => this.renderModal(gameStore.getSnapshot()));
      gameStore.on("toast", (msg) => this.showToast(msg));
    }
    showToast(msg) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.add("visible");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("visible");
      }, 4200);
    }
    renderState(snap) {
      const isPlaying = snap.screen === "playing";
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.hudTop.classList.toggle("hidden", !isPlaying);
      this.hudBottom.classList.toggle("hidden", !isPlaying);
      this.endingOverlay.classList.toggle("hidden", snap.screen !== "gameover");
      if (snap.screen === "gameover" && snap.ending) {
        this.renderEnding(snap);
        return;
      }
      if (!isPlaying) return;
      document.getElementById("hud-date").textContent = snap.dateLabel;
      document.getElementById("hud-era").textContent = snap.eraName;
      document.getElementById("hud-solidarity-val").textContent = `${snap.solidarity}%`;
      document.getElementById("hud-solidarity-bar").style.width = `${snap.solidarity}%`;
      const provVal = document.getElementById("hud-provocation-val");
      const provBar = document.getElementById("hud-provocation-bar");
      provVal.textContent = `${snap.provocation}%`;
      provBar.style.width = `${snap.provocation}%`;
      provBar.classList.toggle("danger", snap.provocation >= 70);
      document.getElementById("hud-funds").textContent = `${snap.funds}zl`;
      document.getElementById("hud-ink").textContent = `${snap.ink}`;
      document.getElementById("hud-leaflets").textContent = `${snap.leaflets}`;
      document.getElementById("hud-demands").textContent = `${snap.ratifiedDemandIds.length}/21`;
      const gateBtn = document.querySelector('[data-station="gate"]');
      if (gateBtn) gateBtn.classList.toggle("has-alert", snap.activeVisitor !== null);
      this.btnRoundTable.classList.toggle("hidden", !snap.roundTableUnlocked);
      this.btnRoundTable.classList.toggle("round-table-ready", snap.roundTableUnlocked);
      this.btnRoundTable.classList.toggle("has-alert", snap.roundTableUnlocked && snap.roundTableStage < 3);
      if (snap.activeModal) {
        this.renderModal(snap);
      }
    }
    renderModal(snap) {
      const modal = snap.activeModal;
      if (!modal) {
        this.modalBackdrop.classList.add("hidden");
        return;
      }
      this.modalBackdrop.classList.remove("hidden");
      this.modalSheet.classList.toggle("plywood-theme", modal === "board");
      this.btnCloseModal.classList.toggle("hidden", modal === "event");
      switch (modal) {
        case "board":
          this.renderDemandBoard(snap);
          break;
        case "press":
          this.renderPrintingPress(snap);
          break;
        case "dock":
          this.renderSmuggleDock(snap);
          break;
        case "gate":
          this.renderGateVetting(snap);
          break;
        case "canteen":
          this.renderCanteen(snap);
          break;
        case "roundtable":
          this.renderRoundTable(snap);
          break;
        case "event":
          this.renderHistoricalEvent(snap);
          break;
        case "help":
          this.renderHelpModal();
          break;
      }
    }
    renderDemandBoard(snap) {
      this.modalSubtitle.textContent = "PLYWOOD BOARD \u2022 GDANSK GATE #2";
      this.modalTitle.textContent = `21 Nonviolent Demands (${snap.ratifiedDemandIds.length}/21 Ratified)`;
      const filtered = this.demandFilter === "all" ? TWENTY_ONE_DEMANDS : TWENTY_ONE_DEMANDS.filter((d) => d.category === this.demandFilter);
      const tabs = [
        { id: "all", label: "All 21" },
        { id: "unions", label: "Unions (1\u20136)" },
        { id: "press", label: "Press (7\u201311)" },
        { id: "economy", label: "Food & Pay (12\u201317)" },
        { id: "justice", label: "Justice (18\u201321)" }
      ];
      this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Bargaining Chips:</strong> ${snap.bargainingChips} &bull; <strong>Leaflets:</strong> ${snap.leaflets} &bull; <strong>Funds:</strong> ${snap.funds}zl</div>
        <div class="cat-tabs">
          ${tabs.map(
        (t) => `<button class="cat-tab ${this.demandFilter === t.id ? "active" : ""}" data-cat="${t.id}">${t.label}</button>`
      ).join("")}
        </div>
      </div>
      <div class="demands-grid">
        ${filtered.map((d) => {
        const done = snap.ratifiedDemandIds.includes(d.id);
        const canAfford = snap.leaflets >= d.leafletCost && snap.funds >= d.fundCost;
        return `
              <div class="demand-card ${done ? "ratified" : ""}">
                <div>
                  <div class="demand-num">DEMAND #${d.id} ${done ? "\u2713 RATIFIED" : `\u2022 +${d.chipValue} CHIPS`}</div>
                  <div class="demand-title">${d.title}</div>
                  <div class="demand-desc">${d.description}</div>
                </div>
                <div class="demand-footer">
                  <span class="cost-tag">${done ? `+${d.solidarityReward}% Solidarity gained` : `${d.leafletCost} Leaflets, ${d.fundCost}zl`}</span>
                  ${done ? `<span class="tag tag-risk-low">Signed</span>` : `<button class="btn btn-primary" data-ratify="${d.id}" ${canAfford ? "" : "disabled"}>Ratify</button>`}
                </div>
              </div>
            `;
      }).join("")}
      </div>
    `;
      this.modalBody.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.demandFilter = btn.dataset.cat;
          this.renderDemandBoard(gameStore.getSnapshot());
        });
      });
      this.modalBody.querySelectorAll("[data-ratify]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.dataset.ratify);
          gameStore.ratifyDemand(id);
        });
      });
    }
    renderPrintingPress(snap) {
      this.modalSubtitle.textContent = "WEST WORKSHOP \u2022 MIMEOGRAPH ROOM";
      this.modalTitle.textContent = "Underground Printing Press";
      this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Ink &amp; Paper Crates:</strong> ${snap.ink} &bull; <strong>Printed Leaflets:</strong> ${snap.leaflets} &bull; <strong>Total Printed:</strong> ${snap.stats.leafletsPrinted}</div>
        <button class="btn btn-gold" id="btn-go-smuggle">Open Smuggling Map &rarr;</button>
      </div>
      <div class="cards-row">
        <div class="action-card">
          <div>
            <h3>Print Strike Bulletin</h3>
            <p>Hand-crank a quick stack of newsprint leaflets for shipyard crews and gate visitors.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 1 Ink</span>
            <span class="tag tag-risk-low">+2 Leaflets</span>
            <span class="tag tag-risk-low">+3% Solidarity</span>
            <span class="tag tag-risk-med">+2 Provocation</span>
          </div>
          <button class="btn btn-primary" id="btn-print-1" ${snap.ink >= 1 ? "" : "disabled"}>Print Batch (1 Ink)</button>
        </div>
        <div class="action-card">
          <div>
            <h3>Night-Shift Broadsheet Run</h3>
            <p>Run the mimeograph through the night to flood coastal factories with 21-Demand sheets.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 3 Ink</span>
            <span class="tag tag-risk-low">+6 Leaflets</span>
            <span class="tag tag-risk-low">+9% Solidarity</span>
            <span class="tag tag-risk-med">+5 Provocation</span>
          </div>
          <button class="btn btn-primary" id="btn-print-3" ${snap.ink >= 3 ? "" : "disabled"}>Night Run (3 Ink)</button>
        </div>
      </div>
    `;
      this.modalBody.querySelector("#btn-print-1")?.addEventListener("click", () => gameStore.printLeaflets(1));
      this.modalBody.querySelector("#btn-print-3")?.addEventListener("click", () => gameStore.printLeaflets(3));
      this.modalBody.querySelector("#btn-go-smuggle")?.addEventListener("click", () => gameStore.openModal("dock"));
    }
    renderSmuggleDock(snap) {
      const eraDef = gameStore.getEraDef(snap.era);
      this.modalSubtitle.textContent = "SOUTH-WEST HARBOR \u2022 HIDDEN CARGO ROUTES";
      this.modalTitle.textContent = "Smuggle Ink Past Roadblocks";
      this.modalBody.innerHTML = `
      <div class="smuggle-map">
        <svg viewBox="0 0 500 130" aria-label="Baltic cargo smuggling routes">
          <rect x="0" y="0" width="500" height="130" fill="#23303b" />
          <path d="M 0 92 Q 160 116 320 96 T 500 105 L 500 130 L 0 130 Z" fill="#1b3a4b" />
          ${SMUGGLE_ROUTES.map(
        (r) => `<path d="${r.svgPath}" fill="none" stroke="${r.color}" stroke-width="4" stroke-dasharray="7 5" />`
      ).join("")}
          <!-- Roadblock icons -->
          <circle cx="245" cy="86" r="6" fill="#b82925" stroke="#fff" stroke-width="1.5" />
          <circle cx="265" cy="44" r="7" fill="#b82925" stroke="#fff" stroke-width="1.5" />
          <circle cx="290" cy="28" r="8" fill="#b82925" stroke="#fff" stroke-width="1.5" />
          <text x="16" y="18" fill="#efe6d5" font-family="SpaceMono" font-size="10">GDYNIA DEPOT</text>
          <text x="405" y="18" fill="#dfa628" font-family="SpaceMono" font-size="10">SHIPYARD DOCK</text>
          <text x="215" y="122" fill="#f6cdca" font-family="SpaceMono" font-size="10">\u25CF POLICE ROADBLOCKS (${snap.eraName.toUpperCase()})</text>
        </svg>
      </div>
      <div class="cards-row">
        ${SMUGGLE_ROUTES.map((r) => {
        const totalRisk = Math.min(82, r.baseRiskPct + eraDef.smuggleRiskBonus);
        const riskClass = totalRisk <= 20 ? "tag-risk-low" : totalRisk <= 38 ? "tag-risk-med" : "tag-risk-high";
        return `
            <div class="action-card">
              <div>
                <h3>${r.name}</h3>
                <p>${r.subtitle}</p>
              </div>
              <div class="meta-tags">
                <span class="tag">Cost: ${r.fundCost}zl</span>
                <span class="tag tag-risk-low">+${r.inkMin}\u2013${r.inkMax} Ink</span>
                <span class="tag ${riskClass}">${totalRisk}% Roadblock Risk</span>
              </div>
              <button class="btn btn-gold" data-route="${r.id}" ${snap.funds >= r.fundCost ? "" : "disabled"}>Dispatch Cargo</button>
            </div>
          `;
      }).join("")}
      </div>
    `;
      this.modalBody.querySelectorAll("[data-route]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const routeId = btn.dataset.route;
          gameStore.runSmuggleRoute(routeId);
        });
      });
    }
    renderGateVetting(snap) {
      this.modalSubtitle.textContent = "SHIPYARD GATE #2 \u2022 SECURITY & SOLIDARITY DESK";
      this.modalTitle.textContent = "Vet Arriving Visitors";
      const v = snap.activeVisitor;
      if (!v) {
        this.modalBody.innerHTML = `
        <div class="dossier-box">
          <p style="margin:0;font-size:16px;"><strong>No visitor is currently waiting at Gate #2.</strong></p>
          <p style="margin:0;color:var(--ink-muted);">Allied workers, students, and occasional state informants arrive periodically. Watch for the red alert badge on Gate #2 and vet their clues carefully before sharing secret leaflets!</p>
        </div>
      `;
        return;
      }
      const visibleClues = v.revealedExtraClue ? v.clues : v.clues.slice(0, 2);
      this.modalBody.innerHTML = `
      <div class="dossier-box">
        <div>
          <div class="demand-num">VISITOR AT GATE #2</div>
          <h3 style="margin:2px 0;font-size:20px;">${v.name} &mdash; ${v.claimedRole}</h3>
          <p style="margin:4px 0 0;color:var(--ink-muted);">${v.summary}</p>
        </div>
        <div>
          <strong>Background Observations:</strong>
          <ul class="clue-list">
            ${visibleClues.map((c) => `<li>${c}</li>`).join("")}
          </ul>
        </div>
        <div class="dossier-actions">
          <button class="btn" id="btn-ask-clue" ${v.revealedExtraClue ? "disabled" : ""}>
            ${v.revealedExtraClue ? "Follow-Up Asked" : "Ask Follow-Up Question"}
          </button>
          <button class="btn btn-green" id="btn-share-leaflet" ${snap.leaflets >= 1 ? "" : "disabled"}>
            Share Leaflet (1 Leaflet)
          </button>
          <button class="btn btn-primary" id="btn-turn-away">
            Turn Away Politely
          </button>
        </div>
      </div>
    `;
      this.modalBody.querySelector("#btn-ask-clue")?.addEventListener("click", () => gameStore.questionVisitor());
      this.modalBody.querySelector("#btn-share-leaflet")?.addEventListener("click", () => gameStore.decideVisitor(true));
      this.modalBody.querySelector("#btn-turn-away")?.addEventListener("click", () => gameStore.decideVisitor(false));
    }
    renderCanteen(snap) {
      this.modalSubtitle.textContent = "EAST HALL \u2022 WORKER MORALE & SOLIDARITY STAGE";
      this.modalTitle.textContent = "Factory Canteen & Forums";
      this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Strike Funds:</strong> ${snap.funds}zl &bull; <strong>Civic Solidarity:</strong> ${snap.solidarity}% &bull; <strong>Provocation:</strong> ${snap.provocation}%</div>
      </div>
      <div class="cards-row">
        <div class="action-card">
          <div>
            <h3>Open Worker Forum</h3>
            <p>Gather welders, crane operators, and intellectuals for calm nonviolent debate\u2014de-escalating rumors and lowering tension.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 25zl</span>
            <span class="tag tag-risk-low">+7% Solidarity</span>
            <span class="tag tag-risk-low">-10% Provocation</span>
          </div>
          <button class="btn btn-green" id="btn-forum" ${snap.funds >= 25 ? "" : "disabled"}>Host Open Forum</button>
        </div>
        <div class="action-card">
          <div>
            <h3>Acoustic Solidarity Concert</h3>
            <p>Invite shipyard balladeers and acoustic guitarists onto the timber stage to lift collective morale across the harbor.</p>
          </div>
          <div class="meta-tags">
            <span class="tag">Cost: 40zl</span>
            <span class="tag tag-risk-low">+14% Solidarity</span>
            <span class="tag tag-risk-low">-6% Provocation</span>
          </div>
          <button class="btn btn-gold" id="btn-concert" ${snap.funds >= 40 ? "" : "disabled"}>Host Acoustic Concert</button>
        </div>
      </div>
    `;
      this.modalBody.querySelector("#btn-forum")?.addEventListener("click", () => gameStore.hostCanteenAction("forum"));
      this.modalBody.querySelector("#btn-concert")?.addEventListener("click", () => gameStore.hostCanteenAction("concert"));
    }
    renderRoundTable(snap) {
      this.modalSubtitle.textContent = "SPRING 1989 \u2022 NATIONAL BARGAINING SUMMIT";
      this.modalTitle.textContent = `1989 Round Table Talks (${snap.roundTableStage}/3 Accords Signed)`;
      this.modalBody.innerHTML = `
      <div class="board-summary">
        <div><strong>Bargaining Chips:</strong> ${snap.bargainingChips} &bull; <strong>Ratified Demands:</strong> ${snap.ratifiedDemandIds.length}/21 &bull; <strong>Civic Solidarity:</strong> ${snap.solidarity}%</div>
      </div>
      <div class="cards-row">
        ${ROUND_TABLE_ROUNDS.map((r, idx) => {
        const signed = idx < snap.roundTableStage;
        const isCurrent = idx === snap.roundTableStage;
        const meetsAll = snap.ratifiedDemandIds.length >= r.requiredDemands && snap.solidarity >= r.requiredSolidarity && snap.bargainingChips >= r.chipCost;
        return `
            <div class="action-card" style="${signed ? "background:#e2f0e4;" : ""}">
              <div>
                <div class="demand-num">ROUND ${r.id} ${signed ? "\u2713 SIGNED" : ""}</div>
                <h3>${r.topic}</h3>
                <p>${r.description}</p>
              </div>
              <div class="meta-tags">
                <span class="tag">${r.requiredDemands}+ Demands</span>
                <span class="tag">${r.requiredSolidarity}%+ Solidarity</span>
                <span class="tag">${r.chipCost} Chips</span>
              </div>
              ${signed ? `<button class="btn btn-green" disabled>Accord Signed</button>` : isCurrent ? `<button class="btn btn-primary" id="btn-sign-accord" ${meetsAll ? "" : "disabled"}>Sign Nonviolent Accord</button>` : `<button class="btn" disabled>Locked (Sign Previous)</button>`}
            </div>
          `;
      }).join("")}
      </div>
    `;
      this.modalBody.querySelector("#btn-sign-accord")?.addEventListener("click", () => {
        gameStore.bargainRoundTable();
      });
    }
    renderHistoricalEvent(snap) {
      const evt = snap.pendingEvent;
      if (!evt) return;
      this.modalSubtitle.textContent = `SHIPYARD DISPATCH \u2022 ${snap.dateLabel}`;
      this.modalTitle.textContent = evt.headline;
      this.modalBody.innerHTML = `
      <p style="margin:0;font-size:16px;line-height:1.45;">${evt.body}</p>
      <div class="cards-row">
        ${evt.choices.map(
        (c, idx) => `
            <div class="action-card">
              <div>
                <h3>${c.label}</h3>
                <p>${c.detail}</p>
              </div>
              <button class="btn btn-primary" data-evt-choice="${idx}">Choose Policy</button>
            </div>
          `
      ).join("")}
      </div>
    `;
      this.modalBody.querySelectorAll("[data-evt-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.evtChoice);
          gameStore.resolveHistoricalEvent(idx);
        });
      });
    }
    renderHelpModal() {
      this.modalSubtitle.textContent = "NEGOTIATOR HANDBOOK (1980\u20131989)";
      this.modalTitle.textContent = "How to Play Solidarity Shipyard 1980";
      this.modalBody.innerHTML = `
      <div class="cards-row">
        <div class="action-card">
          <h3>1. Move &amp; Interact</h3>
          <p>Use <strong>WASD / Arrow Keys</strong> + <strong>E</strong>, click/tap anywhere in the courtyard to walk, or tap any bottom station button to walk straight there.</p>
        </div>
        <div class="action-card">
          <h3>2. Smuggle Ink &amp; Print</h3>
          <p>Dispatch hidden cargo at the <strong>Harbor Dock</strong> to get Ink past roadblocks. Use the <strong>Underground Press</strong> to print Leaflets &amp; boost Solidarity.</p>
        </div>
        <div class="action-card">
          <h3>3. Vet Gate #2 Visitors</h3>
          <p>When a red alert appears on <strong>Gate #2</strong>, inspect the visitor's clues and ask a follow-up question. Share leaflets with genuine allies; turn away informants!</p>
        </div>
        <div class="action-card">
          <h3>4. 21 Demands &amp; 1989 Win</h3>
          <p>Ratify demands on the <strong>Plywood Board</strong> for Bargaining Chips. Keep <strong>Provocation &lt; 100%</strong> via Canteen Forums, then sign all 3 <strong>1989 Round Table Accords</strong>!</p>
        </div>
      </div>
    `;
    }
    renderEnding(snap) {
      const end = snap.ending;
      document.getElementById("ending-kicker").textContent = end.victory ? "JUNE 1989 \u2022 PEACEFUL DEMOCRATIC REFORM" : `SHIPYARD ARCHIVE \u2022 ${snap.dateLabel}`;
      document.getElementById("ending-title").textContent = end.title;
      document.getElementById("ending-summary").textContent = end.summary;
      const statsEl = document.getElementById("ending-stats");
      statsEl.innerHTML = `
      <div class="pillar"><strong>Demands Ratified</strong>${snap.ratifiedDemandIds.length} / 21 on Plywood Board</div>
      <div class="pillar"><strong>Civic Solidarity</strong>${snap.solidarity}% &bull; Score: ${snap.score}</div>
      <div class="pillar"><strong>Underground Record</strong>${snap.stats.leafletsPrinted} Leaflets &bull; ${snap.stats.informantsRejected} Informants Blocked</div>
    `;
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
  var activeScene = null;
  var hud = new HudController((station) => {
    if (activeScene) {
      activeScene.walkToStation(station);
    } else {
      gameStore.openModal(station);
    }
  });
  var config = {
    type: import_phaser2.default.AUTO,
    parent: "game-container",
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: "#232c33",
    scale: {
      mode: import_phaser2.default.Scale.RESIZE,
      autoCenter: import_phaser2.default.Scale.NO_CENTER
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR"
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat
    },
    scene: [ShipyardScene]
  };
  async function boot() {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => void 0);
    }
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.events.once("shipyard-ready", () => {
      activeScene = phaserGame.scene.getScene("ShipyardScene");
      hud.markSceneReady();
    });
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return gameStore.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          gameStore.tick(dt);
        }
      },
      pause() {
        gameStore.setPaused(true);
      },
      resume() {
        gameStore.setPaused(false);
      },
      startGame() {
        gameStore.startNewGame();
      },
      openStation(station) {
        gameStore.openModal(station);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWtwVjhmTi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL1NoaXB5YXJkU2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9kYXRhL2RlbWFuZHMudHMiLCAiLi4vc3JjL2RhdGEvc2NlbmFyaW9zLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW9TeXN0ZW0udHMiLCAiLi4vc3JjL3N5c3RlbXMvZ2FtZVN0b3JlLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBTaGlweWFyZFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvU2hpcHlhcmRTY2VuZSc7XG5pbXBvcnQgeyBnYW1lU3RvcmUgfSBmcm9tICcuL3N5c3RlbXMvZ2FtZVN0b3JlJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgU3RhdGlvbklkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChrOiBzdHJpbmcpID0+IGFueSB9IH0pXG4gICAgPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5sZXQgYWN0aXZlU2NlbmU6IFNoaXB5YXJkU2NlbmUgfCBudWxsID0gbnVsbDtcblxuY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoKHN0YXRpb246IFN0YXRpb25JZCkgPT4ge1xuICBpZiAoYWN0aXZlU2NlbmUpIHtcbiAgICBhY3RpdmVTY2VuZS53YWxrVG9TdGF0aW9uKHN0YXRpb24pO1xuICB9IGVsc2Uge1xuICAgIGdhbWVTdG9yZS5vcGVuTW9kYWwoc3RhdGlvbik7XG4gIH1cbn0pO1xuXG5jb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gIHR5cGU6IFBoYXNlci5BVVRPLFxuICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gIGJhY2tncm91bmRDb2xvcjogJyMyMzJjMzMnLFxuICBzY2FsZToge1xuICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgfSxcbiAgcmVuZGVyOiB7XG4gICAgYW50aWFsaWFzOiB0cnVlLFxuICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgfSxcbiAgY2FsbGJhY2tzOiB7XG4gICAgcG9zdEJvb3Q6IGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdCxcbiAgfSxcbiAgc2NlbmU6IFtTaGlweWFyZFNjZW5lXSxcbn07XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xuICB9XG4gIGNvbnN0IHBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcbiAgcGhhc2VyR2FtZS5ldmVudHMub25jZSgnc2hpcHlhcmQtcmVhZHknLCAoKSA9PiB7XG4gICAgYWN0aXZlU2NlbmUgPSBwaGFzZXJHYW1lLnNjZW5lLmdldFNjZW5lKCdTaGlweWFyZFNjZW5lJykgYXMgU2hpcHlhcmRTY2VuZTtcbiAgICBodWQubWFya1NjZW5lUmVhZHkoKTtcbiAgfSk7XG5cbiAgLy8gV2ViR0wgY29udGV4dCBsb3NzIHNhZmV0eVxuICBwaGFzZXJHYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBEZXRlcm1pbmlzdGljIGRlYnVnICYgcGxheXRlc3QgaGFuZGxlXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBnYW1lU3RvcmUuZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjEpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGdhbWVTdG9yZS50aWNrKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZ2FtZVN0b3JlLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGdhbWVTdG9yZS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgZ2FtZVN0b3JlLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0sXG4gICAgb3BlblN0YXRpb24oc3RhdGlvbjogU3RhdGlvbklkKSB7XG4gICAgICBnYW1lU3RvcmUub3Blbk1vZGFsKHN0YXRpb24pO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGdhbWVTdG9yZSwgV29ybGRFZmZlY3RQYXlsb2FkIH0gZnJvbSAnLi4vc3lzdGVtcy9nYW1lU3RvcmUnO1xuaW1wb3J0IHsgU3RhdGlvbklkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgU3RhdGlvbk5vZGUge1xuICBpZDogU3RhdGlvbklkO1xuICBsYWJlbDogc3RyaW5nO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgaW50ZXJhY3RYOiBudW1iZXI7XG4gIGludGVyYWN0WTogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGFsZXJ0RG90PzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbn1cblxuaW50ZXJmYWNlIFdvcmtlck5wYyB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgaG9tZVg6IG51bWJlcjtcbiAgaG9tZVk6IG51bWJlcjtcbiAgdGFyZ2V0WDogbnVtYmVyO1xuICB0YXJnZXRZOiBudW1iZXI7XG4gIHdhaXRUaW1lcjogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xufVxuXG5jb25zdCBXT1JMRF9XID0gMTYwMDtcbmNvbnN0IFdPUkxEX0ggPSAxMDQwO1xuXG5leHBvcnQgY2xhc3MgU2hpcHlhcmRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgcGxheWVyITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSBwbGF5ZXJTaGFkb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgcHJpdmF0ZSBtb3ZlVGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBvcGVuU3RhdGlvbj86IFN0YXRpb25JZCB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY3Vyc29ycz86IFBoYXNlci5UeXBlcy5JbnB1dC5LZXlib2FyZC5DdXJzb3JLZXlzO1xuICBwcml2YXRlIHdhc2Q/OiB7XG4gICAgVzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBBOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIFM6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgRDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBFOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuICBwcml2YXRlIHN0YXRpb25zOiBTdGF0aW9uTm9kZVtdID0gW107XG4gIHByaXZhdGUgd29ya2VyczogV29ya2VyTnBjW10gPSBbXTtcbiAgcHJpdmF0ZSB2aXNpdG9yU3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdmlzaXRvckFsZXJ0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1pbGl0aWFTcHJpdGVzOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlW10gPSBbXTtcbiAgcHJpdmF0ZSBtYXJ0aWFsT3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgcHJvbXB0VGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIG5lYXJlc3RTdGF0aW9uOiBTdGF0aW9uTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBsYXllckFuaW1TdGF0ZTogJ2lkbGUnIHwgJ3dhbGsnID0gJ2lkbGUnO1xuICBwcml2YXRlIGFuaW1PcmlnaW5zID0gbmV3IE1hcDxzdHJpbmcsIFtudW1iZXIsIG51bWJlcl0+KCk7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgd29ybGRFZmZlY3RIYW5kbGVyPzogKHBheWxvYWQ6IFdvcmxkRWZmZWN0UGF5bG9hZCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSB2aXNpdG9yQXJyaXZlZEhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIHZpc2l0b3JDbGVhcmVkSGFuZGxlcj86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgc3RhdGVDaGFuZ2VkSGFuZGxlcj86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdTaGlweWFyZFNjZW5lJyB9KTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgLy8gTG9hZCBzZWFtbGVzcyBncm91bmQgJiBsYW5kbWFyayBwcm9wc1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2hpcHlhcmRfZ3JvdW5kJywgJ2Fzc2V0cy9iZy9zaGlweWFyZF9ncm91bmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdnYW50cnlfY3JhbmUnLCAnYXNzZXRzL3Byb3BzL2dhbnRyeV9jcmFuZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NoaXB5YXJkX2dhdGUnLCAnYXNzZXRzL3Byb3BzL3NoaXB5YXJkX2dhdGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkZW1hbmRfYm9hcmQnLCAnYXNzZXRzL3Byb3BzL2RlbWFuZF9ib2FyZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3ByaW50aW5nX3ByZXNzJywgJ2Fzc2V0cy9wcm9wcy9wcmludGluZ19wcmVzcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhbnRlZW5faGFsbCcsICdhc3NldHMvcHJvcHMvY2FudGVlbl9oYWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FyZ29fZG9jaycsICdhc3NldHMvcHJvcHMvY2FyZ29fZG9jay5wbmcnKTtcblxuICAgIC8vIEZhbGxiYWNrIHN0YXRpYyBjaGFyYWN0ZXIgc3ByaXRlc1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbmVnb3RpYXRvcl9zdGF0aWMnLCAnYXNzZXRzL25lZ290aWF0b3JfaWRsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dvcmtlcl9zdGF0aWMnLCAnYXNzZXRzL3dvcmtlcl9pZGxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndmlzaXRvcl9zdGF0aWMnLCAnYXNzZXRzL3Zpc2l0b3JfaWRsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21pbGl0aWFfc3RhdGljJywgJ2Fzc2V0cy9taWxpdGlhX2lkbGUucG5nJyk7XG5cbiAgICAvLyBMb2FkIHZpZGVvLWdlbmVyYXRlZCBzcHJpdGUgYW5pbWF0aW9uIHBhY2tzXG4gICAgY29uc3QgcGFja3MgPSBbXG4gICAgICAnbmVnb3RpYXRvcl9pZGxlJyxcbiAgICAgICduZWdvdGlhdG9yX3dhbGsnLFxuICAgICAgJ3dvcmtlcl9pZGxlJyxcbiAgICAgICd3b3JrZXJfd2FsaycsXG4gICAgICAndmlzaXRvcl9pZGxlJyxcbiAgICAgICd2aXNpdG9yX3dhbGsnLFxuICAgICAgJ21pbGl0aWFfaWRsZScsXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGFuaW0gb2YgcGFja3MpIHtcbiAgICAgIHRoaXMubG9hZC5wYWNrKGAke2FuaW19X3BhY2tgLCBgYXNzZXRzLyR7YW5pbX0vcGFjay5qc29uYCk7XG4gICAgfVxuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFJlc2V0IHBlci1zY2VuZSBhcnJheXMgb24gcmVzdGFydFxuICAgIHRoaXMuc3RhdGlvbnMgPSBbXTtcbiAgICB0aGlzLndvcmtlcnMgPSBbXTtcbiAgICB0aGlzLm1pbGl0aWFTcHJpdGVzID0gW107XG4gICAgdGhpcy52aXNpdG9yU3ByaXRlID0gbnVsbDtcbiAgICB0aGlzLnZpc2l0b3JBbGVydCA9IG51bGw7XG4gICAgdGhpcy5tb3ZlVGFyZ2V0ID0gbnVsbDtcbiAgICB0aGlzLm5lYXJlc3RTdGF0aW9uID0gbnVsbDtcbiAgICB0aGlzLnBsYXllckFuaW1TdGF0ZSA9ICdpZGxlJztcblxuICAgIC8vIENhY2hlIGFuaW1hdGlvbiBvcmlnaW5zIGZyb20gbG9hZGVkIGFuaW1hdGlvbi5qc29uIG1hbmlmZXN0c1xuICAgIHRoaXMuYW5pbU9yaWdpbnMuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGFuaW0gb2YgW1xuICAgICAgJ25lZ290aWF0b3JfaWRsZScsXG4gICAgICAnbmVnb3RpYXRvcl93YWxrJyxcbiAgICAgICd3b3JrZXJfaWRsZScsXG4gICAgICAnd29ya2VyX3dhbGsnLFxuICAgICAgJ3Zpc2l0b3JfaWRsZScsXG4gICAgICAndmlzaXRvcl93YWxrJyxcbiAgICAgICdtaWxpdGlhX2lkbGUnLFxuICAgIF0pIHtcbiAgICAgIGNvbnN0IG1ldGEgPSB0aGlzLmNhY2hlLmpzb24uZ2V0KGAke2FuaW19X19hbmltc2ApIGFzIHsgb3JpZ2luPzogW251bWJlciwgbnVtYmVyXSB9IHwgdW5kZWZpbmVkO1xuICAgICAgdGhpcy5hbmltT3JpZ2lucy5zZXQoYW5pbSwgbWV0YT8ub3JpZ2luID8/IFswLjUsIDAuOTg0NF0pO1xuICAgIH1cblxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBXT1JMRF9XLCBXT1JMRF9IKTtcblxuICAgIC8vIDEuIFNlYW1sZXNzIFNoaXB5YXJkIENvdXJ0eWFyZCBHcm91bmRcbiAgICBjb25zdCBncm91bmQgPSB0aGlzLmFkZC50aWxlU3ByaXRlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgV09STERfVywgV09STERfSCwgJ3NoaXB5YXJkX2dyb3VuZCcpO1xuICAgIGdyb3VuZC5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIEJhbHRpYyBIYXJib3IgV2F0ZXIgc3RyaXAgYWxvbmcgU291dGgtV2VzdCAmIENvdXJ0eWFyZCBMYW5lIE1hcmtpbmdzXG4gICAgdGhpcy5kcmF3U2hpcHlhcmRHcm91bmREZXRhaWxzKCk7XG5cbiAgICAvLyAzLiBUb3dlcmluZyBZZWxsb3cgR2FudHJ5IENyYW5lcyAoaWNvbmljIEJhbHRpYyBza3lsaW5lIGZyYW1pbmchKVxuICAgIGNvbnN0IGNyYW5lMSA9IHRoaXMuYWRkLmltYWdlKDI1NSwgMTk1LCAnZ2FudHJ5X2NyYW5lJykuc2V0U2NhbGUoMC43NCkuc2V0RGVwdGgoMTgwKTtcbiAgICBjb25zdCBjcmFuZTIgPSB0aGlzLmFkZC5pbWFnZSgxMzUwLCAyMTAsICdnYW50cnlfY3JhbmUnKS5zZXRTY2FsZSgwLjcyKS5zZXRGbGlwWCh0cnVlKS5zZXREZXB0aCgxODApO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBbY3JhbmUxLCBjcmFuZTJdLFxuICAgICAgYW5nbGU6IHsgZnJvbTogLTAuNDUsIHRvOiAwLjQ1IH0sXG4gICAgICBkdXJhdGlvbjogNDIwMCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICByZXBlYXQ6IC0xLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICB9KTtcblxuICAgIC8vIDQuIEludGVyYWN0aXZlIFNoaXB5YXJkIFN0YXRpb25zXG4gICAgdGhpcy5jcmVhdGVTdGF0aW9uKCdnYXRlJywgJ0dhdGUgIzIgXHUyMDIyIFZldCBWaXNpdG9ycycsICdzaGlweWFyZF9nYXRlJywgODAwLCAyMjAsIDgwMCwgMzIwLCAwLjYyKTtcbiAgICB0aGlzLmNyZWF0ZVN0YXRpb24oJ2JvYXJkJywgJzIxLURlbWFuZCBCb2FyZCcsICdkZW1hbmRfYm9hcmQnLCA4MDAsIDQxNSwgODAwLCA1MTAsIDAuNDQpO1xuICAgIHRoaXMuY3JlYXRlU3RhdGlvbigncHJlc3MnLCAnVW5kZXJncm91bmQgUHJlc3MnLCAncHJpbnRpbmdfcHJlc3MnLCAzNzAsIDUyMCwgNDU1LCA1NzAsIDAuNjApO1xuICAgIHRoaXMuY3JlYXRlU3RhdGlvbignY2FudGVlbicsICdGYWN0b3J5IENhbnRlZW4nLCAnY2FudGVlbl9oYWxsJywgMTIyMCwgNTE1LCAxMTQwLCA1ODUsIDAuNjQpO1xuICAgIHRoaXMuY3JlYXRlU3RhdGlvbignZG9jaycsICdIYXJib3IgQ2FyZ28gRG9jaycsICdjYXJnb19kb2NrJywgNDQwLCA4MzUsIDUyNSwgNzY1LCAwLjY4KTtcblxuICAgIC8vIDUuIEFuaW1hdGVkIFN0cmlraW5nIFdvcmtlcnMgYXJvdW5kIHRoZSBzaGlweWFyZFxuICAgIGNvbnN0IHdvcmtlclNwb3RzID0gW1xuICAgICAgeyB4OiA2NzUsIHk6IDQ0NSB9LFxuICAgICAgeyB4OiA5MjUsIHk6IDQ1NSB9LFxuICAgICAgeyB4OiAxMTIwLCB5OiA2MzUgfSxcbiAgICAgIHsgeDogMTI3NSwgeTogNjYwIH0sXG4gICAgICB7IHg6IDUyMCwgeTogNjAwIH0sXG4gICAgICB7IHg6IDc1MCwgeTogNjYwIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IHNwb3Qgb2Ygd29ya2VyU3BvdHMpIHtcbiAgICAgIHRoaXMuc3Bhd25Xb3JrZXJOcGMoc3BvdC54LCBzcG90LnkpO1xuICAgIH1cblxuICAgIC8vIDYuIE1pbGl0aWEgR3VhcmRzIG91dHNpZGUgR2F0ZSAjMiAodmlzaWJsZSBkdXJpbmcgTWFydGlhbCBMYXcpXG4gICAgZm9yIChjb25zdCBteCBvZiBbNjU1LCA5NDVdKSB7XG4gICAgICBjb25zdCBndWFyZCA9IHRoaXMuY3JlYXRlQW5pbWF0ZWRDaGFyKG14LCAxNzUsICdtaWxpdGlhX2lkbGUnLCAnbWlsaXRpYV9zdGF0aWMnKTtcbiAgICAgIGd1YXJkLnNldERlcHRoKDE3NSkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLm1pbGl0aWFTcHJpdGVzLnB1c2goZ3VhcmQpO1xuICAgIH1cblxuICAgIC8vIDcuIFBsYXllciBOZWdvdGlhdG9yXG4gICAgdGhpcy5wbGF5ZXJTaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKDgwMCwgNTg1LCAzNCwgMTMsIDB4MGYxMjE1LCAwLjM1KS5zZXREZXB0aCg1ODQpO1xuICAgIHRoaXMucGxheWVyID0gdGhpcy5jcmVhdGVBbmltYXRlZENoYXIoODAwLCA1ODUsICduZWdvdGlhdG9yX2lkbGUnLCAnbmVnb3RpYXRvcl9zdGF0aWMnKTtcbiAgICB0aGlzLnBsYXllci5zZXREZXB0aCg1ODUpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnN0YXJ0Rm9sbG93KHRoaXMucGxheWVyLCB0cnVlLCAwLjEsIDAuMSk7XG5cbiAgICAvLyA4LiBJbi13b3JsZCBwcm94aW1pdHkgcHJvbXB0XG4gICAgdGhpcy5wcm9tcHRUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdbRV0gSW50ZXJhY3QnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI2VmZTZkNScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMxZTFiMTgnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDQgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXREZXB0aCgyMDAwKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gOS4gU3VidGxlIE1hcnRpYWwgTGF3IGNvbGQgc2xhdGUgYXRtb3NwaGVyZSB0aW50XG4gICAgdGhpcy5tYXJ0aWFsT3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDQwMDAsIDQwMDAsIDB4MTYyNTM2LCAwKVxuICAgICAgLnNldFNjcm9sbEZhY3RvcigwKVxuICAgICAgLnNldERlcHRoKDE1MDApO1xuXG4gICAgLy8gMTAuIElucHV0OiBLZXlib2FyZCArIFRhcC9DbGljayB0byBXYWxrXG4gICAgaWYgKHRoaXMuaW5wdXQua2V5Ym9hcmQpIHtcbiAgICAgIHRoaXMuY3Vyc29ycyA9IHRoaXMuaW5wdXQua2V5Ym9hcmQuY3JlYXRlQ3Vyc29yS2V5cygpO1xuICAgICAgdGhpcy53YXNkID0ge1xuICAgICAgICBXOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVyksXG4gICAgICAgIEE6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5BKSxcbiAgICAgICAgUzogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgICBEOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRCksXG4gICAgICAgIEU6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FKSxcbiAgICAgIH07XG4gICAgICB0aGlzLndhc2QuRS5vbignZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMubmVhcmVzdFN0YXRpb24gJiYgZ2FtZVN0b3JlLmdldFNuYXBzaG90KCkuc2NyZWVuID09PSAncGxheWluZycgJiYgIWdhbWVTdG9yZS5nZXRTbmFwc2hvdCgpLmFjdGl2ZU1vZGFsKSB7XG4gICAgICAgICAgZ2FtZVN0b3JlLm9wZW5Nb2RhbCh0aGlzLm5lYXJlc3RTdGF0aW9uLmlkKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIGNvbnN0IHNuYXAgPSBnYW1lU3RvcmUuZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHNuYXAuYWN0aXZlTW9kYWwpIHJldHVybjtcbiAgICAgIGlmIChjdXJyZW50bHlPdmVyLmxlbmd0aCA+IDApIHJldHVybjsgLy8gSGFuZGxlZCBieSBzdGF0aW9uIGNsaWNrXG4gICAgICBjb25zdCB3cCA9IHRoaXMuY2FtZXJhcy5tYWluLmdldFdvcmxkUG9pbnQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgdGhpcy5tb3ZlVGFyZ2V0ID0ge1xuICAgICAgICB4OiBQaGFzZXIuTWF0aC5DbGFtcCh3cC54LCAxMTAsIFdPUkxEX1cgLSAxMTApLFxuICAgICAgICB5OiBQaGFzZXIuTWF0aC5DbGFtcCh3cC55LCAyNjAsIFdPUkxEX0ggLSAxMjApLFxuICAgICAgfTtcbiAgICAgIHRoaXMuc3Bhd25XYWxrUmlwcGxlKHRoaXMubW92ZVRhcmdldC54LCB0aGlzLm1vdmVUYXJnZXQueSk7XG4gICAgfSk7XG5cbiAgICAvLyAxMS4gU3Vic2NyaWJlIHRvIEdhbWVTdG9yZSBldmVudHNcbiAgICB0aGlzLndvcmxkRWZmZWN0SGFuZGxlciA9IChwYXlsb2FkOiBXb3JsZEVmZmVjdFBheWxvYWQpID0+IHRoaXMuaGFuZGxlV29ybGRFZmZlY3QocGF5bG9hZCk7XG4gICAgdGhpcy52aXNpdG9yQXJyaXZlZEhhbmRsZXIgPSAoKSA9PiB0aGlzLnNwYXduVmlzaXRvckF0R2F0ZSgpO1xuICAgIHRoaXMudmlzaXRvckNsZWFyZWRIYW5kbGVyID0gKCkgPT4gdGhpcy5kaXNtaXNzVmlzaXRvckF0R2F0ZSgpO1xuICAgIHRoaXMuc3RhdGVDaGFuZ2VkSGFuZGxlciA9ICgpID0+IHRoaXMuc3luY0F0bW9zcGhlcmUoKTtcblxuICAgIGdhbWVTdG9yZS5vbignd29ybGRFZmZlY3QnLCB0aGlzLndvcmxkRWZmZWN0SGFuZGxlcik7XG4gICAgZ2FtZVN0b3JlLm9uKCd2aXNpdG9yQXJyaXZlZCcsIHRoaXMudmlzaXRvckFycml2ZWRIYW5kbGVyKTtcbiAgICBnYW1lU3RvcmUub24oJ3Zpc2l0b3JDbGVhcmVkJywgdGhpcy52aXNpdG9yQ2xlYXJlZEhhbmRsZXIpO1xuICAgIGdhbWVTdG9yZS5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZUNoYW5nZWRIYW5kbGVyKTtcblxuICAgIC8vIDEyLiBSZXNwb25zaXZlIGNhbWVyYSB6b29tICYgbGF5b3V0XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgaWYgKHRoaXMud29ybGRFZmZlY3RIYW5kbGVyKSBnYW1lU3RvcmUub2ZmKCd3b3JsZEVmZmVjdCcsIHRoaXMud29ybGRFZmZlY3RIYW5kbGVyKTtcbiAgICAgIGlmICh0aGlzLnZpc2l0b3JBcnJpdmVkSGFuZGxlcikgZ2FtZVN0b3JlLm9mZigndmlzaXRvckFycml2ZWQnLCB0aGlzLnZpc2l0b3JBcnJpdmVkSGFuZGxlcik7XG4gICAgICBpZiAodGhpcy52aXNpdG9yQ2xlYXJlZEhhbmRsZXIpIGdhbWVTdG9yZS5vZmYoJ3Zpc2l0b3JDbGVhcmVkJywgdGhpcy52aXNpdG9yQ2xlYXJlZEhhbmRsZXIpO1xuICAgICAgaWYgKHRoaXMuc3RhdGVDaGFuZ2VkSGFuZGxlcikgZ2FtZVN0b3JlLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZUNoYW5nZWRIYW5kbGVyKTtcbiAgICB9KTtcblxuICAgIC8vIE5vdGlmeSBVSSB0aGF0IFBoYXNlciBzY2VuZSBhbmQgYXNzZXRzIGFyZSByZWFkeSFcbiAgICB0aGlzLmdhbWUuZXZlbnRzLmVtaXQoJ3NoaXB5YXJkLXJlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTaGlweWFyZEdyb3VuZERldGFpbHMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG5cbiAgICAvLyBCYWx0aWMgSGFyYm9yIFdhdGVyIGluIFNvdXRoLVdlc3QgY29ybmVyXG4gICAgZy5maWxsU3R5bGUoMHgyNzQxNTYsIDAuOTIpO1xuICAgIGcuZmlsbFJlY3QoMCwgODE1LCA3NjAsIDIzMCk7XG4gICAgZy5saW5lU3R5bGUoNiwgMHgzYjQ4NTIsIDEpO1xuICAgIGcubGluZUJldHdlZW4oMCwgODE1LCA3NjAsIDgxNSk7XG4gICAgZy5saW5lQmV0d2Vlbig3NjAsIDgxNSwgNzYwLCAxMDQ1KTtcblxuICAgIC8vIFN1YnRsZSBoYXJib3IgcmlwcGxlc1xuICAgIGcubGluZVN0eWxlKDIsIDB4NGY3NTkxLCAwLjQ1KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDg7IGkrKykge1xuICAgICAgZy5saW5lQmV0d2Vlbig2MCArIGkgKiA4NSwgODYwICsgKGkgJSAzKSAqIDQ1LCAxMTUgKyBpICogODUsIDg2MCArIChpICUgMykgKiA0NSk7XG4gICAgfVxuXG4gICAgLy8gQ291cnR5YXJkIGNlbnRyYWwgcGFpbnRlZCBwYXRod2F5cyBjb25uZWN0aW5nIHN0YXRpb25zXG4gICAgZy5saW5lU3R5bGUoMywgMHhkZmE2MjgsIDAuMjgpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoMjkwLCAyNzUsIDEwMjAsIDQ4MCwgMTgpO1xuXG4gICAgLy8gQ3Jvc3MtY291cnR5YXJkIHN1YnRsZSBndWlkZSBsaW5lc1xuICAgIGcubGluZVN0eWxlKDIsIDB4ZWZlNmQ1LCAwLjE4KTtcbiAgICBnLmxpbmVCZXR3ZWVuKDgwMCwgMzAwLCA4MDAsIDcyMCk7XG4gICAgZy5saW5lQmV0d2Vlbig0MzAsIDU2MCwgMTE3MCwgNTYwKTtcblxuICAgIC8vIE91dGVyIHBlcmltZXRlciBicmljay9pcm9uIGZlbmNlIGxpbmUgYWxvbmcgTm9ydGggcm9hZFxuICAgIGcuZmlsbFN0eWxlKDB4M2EzMjJkLCAwLjg1KTtcbiAgICBnLmZpbGxSZWN0KDAsIDE0NSwgNjgwLCAxNCk7XG4gICAgZy5maWxsUmVjdCg5MjAsIDE0NSwgNjgwLCAxNCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUFuaW1hdGVkQ2hhcihcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIGFuaW1LZXk6IHN0cmluZyxcbiAgICBmYWxsYmFja0tleTogc3RyaW5nLFxuICApOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlIHtcbiAgICBjb25zdCBoYXNBbmltID0gdGhpcy5hbmltcy5leGlzdHMoYW5pbUtleSk7XG4gICAgY29uc3QgaW5pdGlhbFRleCA9IGhhc0FuaW0gPyBgJHthbmltS2V5fV9fZjAwMGAgOiBmYWxsYmFja0tleTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoeCwgeSwgaW5pdGlhbFRleCk7XG4gICAgaWYgKGhhc0FuaW0pIHtcbiAgICAgIGNvbnN0IG9yaWdpbiA9IHRoaXMuYW5pbU9yaWdpbnMuZ2V0KGFuaW1LZXkpID8/IFswLjUsIDAuOTg0NF07XG4gICAgICBzcHJpdGUuc2V0T3JpZ2luKG9yaWdpblswXSwgb3JpZ2luWzFdKTtcbiAgICAgIHNwcml0ZS5wbGF5KGFuaW1LZXkpO1xuICAgIH0gZWxzZSB7XG4gICAgICBzcHJpdGUuc2V0T3JpZ2luKDAuNSwgMC45NSk7XG4gICAgfVxuICAgIHJldHVybiBzcHJpdGU7XG4gIH1cblxuICBwcml2YXRlIHBsYXlDaGFyQW5pbShzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUsIGFuaW1LZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hbmltcy5leGlzdHMoYW5pbUtleSkpIHJldHVybjtcbiAgICBpZiAoc3ByaXRlLmFuaW1zLmN1cnJlbnRBbmltPy5rZXkgPT09IGFuaW1LZXkpIHJldHVybjtcbiAgICBjb25zdCBvcmlnaW4gPSB0aGlzLmFuaW1PcmlnaW5zLmdldChhbmltS2V5KSA/PyBbMC41LCAwLjk4NDRdO1xuICAgIHNwcml0ZS5zZXRPcmlnaW4ob3JpZ2luWzBdLCBvcmlnaW5bMV0pO1xuICAgIHNwcml0ZS5wbGF5KGFuaW1LZXkpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTdGF0aW9uKFxuICAgIGlkOiBTdGF0aW9uSWQsXG4gICAgbGFiZWw6IHN0cmluZyxcbiAgICB0ZXh0dXJlS2V5OiBzdHJpbmcsXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICBpbnRlcmFjdFg6IG51bWJlcixcbiAgICBpbnRlcmFjdFk6IG51bWJlcixcbiAgICBzY2FsZTogbnVtYmVyLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoaW50ZXJhY3RYLCBpbnRlcmFjdFksIDM0LCAweGRmYTYyOCwgMC4xNSlcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweGRmYTYyOCwgMC42NSlcbiAgICAgIC5zZXREZXB0aCgyMCk7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHgsIHksIHRleHR1cmVLZXkpXG4gICAgICAuc2V0U2NhbGUoc2NhbGUpXG4gICAgICAuc2V0RGVwdGgoTWF0aC5yb3VuZCh5KSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAvLyBEaWVnZXRpYyB3b29kZW4vbmV3c3ByaW50IHN0YXRpb24gcGxhcXVlXG4gICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnIzFlMWIxOCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgcGFkVyA9IGxhYmVsVGV4dC53aWR0aCArIDE4O1xuICAgIGNvbnN0IHBhZEggPSAyNDtcbiAgICBjb25zdCBwbGF0ZSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIHBhZFcsIHBhZEgsIDB4ZWZlNmQ1LCAwLjk0KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4MWUxYjE4KTtcblxuICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkgKyAodGV4dHVyZUtleSA9PT0gJ2RlbWFuZF9ib2FyZCcgPyA2OCA6IDk2KSwgW3BsYXRlLCBsYWJlbFRleHRdKTtcbiAgICBiYWRnZS5zZXREZXB0aCgxMjAwKTtcblxuICAgIGxldCBhbGVydERvdDogUGhhc2VyLkdhbWVPYmplY3RzLkFyYyB8IHVuZGVmaW5lZDtcbiAgICBpZiAoaWQgPT09ICdnYXRlJykge1xuICAgICAgYWxlcnREb3QgPSB0aGlzLmFkZC5jaXJjbGUocGFkVyAvIDIgLSAyLCAtcGFkSCAvIDIgKyAyLCA3LCAweGI4MjkyNSkuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZmZmZmYpLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgYmFkZ2UuYWRkKGFsZXJ0RG90KTtcbiAgICB9XG5cbiAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgY29uc3Qgc25hcCA9IGdhbWVTdG9yZS5nZXRTbmFwc2hvdCgpO1xuICAgICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycgfHwgc25hcC5hY3RpdmVNb2RhbCkgcmV0dXJuO1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5wbGF5ZXIueCwgdGhpcy5wbGF5ZXIueSwgaW50ZXJhY3RYLCBpbnRlcmFjdFkpO1xuICAgICAgaWYgKGRpc3QgPCAxMzApIHtcbiAgICAgICAgZ2FtZVN0b3JlLm9wZW5Nb2RhbChpZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLm1vdmVUYXJnZXQgPSB7IHg6IGludGVyYWN0WCwgeTogaW50ZXJhY3RZLCBvcGVuU3RhdGlvbjogaWQgfTtcbiAgICAgICAgdGhpcy5zcGF3bldhbGtSaXBwbGUoaW50ZXJhY3RYLCBpbnRlcmFjdFkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgc3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIHJpbmcuc2V0RmlsbFN0eWxlKDB4ZGZhNjI4LCAwLjM0KTtcbiAgICB9KTtcbiAgICBzcHJpdGUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICByaW5nLnNldEZpbGxTdHlsZSgweGRmYTYyOCwgMC4xNSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN0YXRpb25zLnB1c2goeyBpZCwgbGFiZWwsIHgsIHksIGludGVyYWN0WCwgaW50ZXJhY3RZLCBzcHJpdGUsIHJpbmcsIGJhZGdlLCBhbGVydERvdCB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Xb3JrZXJOcGMoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmNyZWF0ZUFuaW1hdGVkQ2hhcih4LCB5LCAnd29ya2VyX2lkbGUnLCAnd29ya2VyX3N0YXRpYycpO1xuICAgIHNwcml0ZS5zZXREZXB0aChNYXRoLnJvdW5kKHkpKTtcbiAgICB0aGlzLndvcmtlcnMucHVzaCh7XG4gICAgICBzcHJpdGUsXG4gICAgICBob21lWDogeCxcbiAgICAgIGhvbWVZOiB5LFxuICAgICAgdGFyZ2V0WDogeCxcbiAgICAgIHRhcmdldFk6IHksXG4gICAgICB3YWl0VGltZXI6IDEuNSArIE1hdGgucmFuZG9tKCkgKiA0LFxuICAgICAgc3BlZWQ6IDUyICsgTWF0aC5yYW5kb20oKSAqIDE4LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blZpc2l0b3JBdEdhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5kaXNtaXNzVmlzaXRvckF0R2F0ZSgpO1xuICAgIGNvbnN0IGdhdGVTdGF0aW9uID0gdGhpcy5zdGF0aW9ucy5maW5kKChzKSA9PiBzLmlkID09PSAnZ2F0ZScpO1xuICAgIGlmIChnYXRlU3RhdGlvbj8uYWxlcnREb3QpIGdhdGVTdGF0aW9uLmFsZXJ0RG90LnNldFZpc2libGUodHJ1ZSk7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmNyZWF0ZUFuaW1hdGVkQ2hhcig4MDAsIDEyMCwgJ3Zpc2l0b3Jfd2FsaycsICd2aXNpdG9yX3N0YXRpYycpO1xuICAgIHNwcml0ZS5zZXREZXB0aCgyODApO1xuICAgIHRoaXMudmlzaXRvclNwcml0ZSA9IHNwcml0ZTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBzcHJpdGUsXG4gICAgICB5OiAyOTUsXG4gICAgICB4OiA4NDUsXG4gICAgICBkdXJhdGlvbjogMTgwMCxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMudmlzaXRvclNwcml0ZSkgcmV0dXJuO1xuICAgICAgICB0aGlzLnBsYXlDaGFyQW5pbSh0aGlzLnZpc2l0b3JTcHJpdGUsICd2aXNpdG9yX2lkbGUnKTtcbiAgICAgICAgdGhpcy52aXNpdG9yQWxlcnQgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KDg0NSwgMjAwLCAnIScsIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICAgICAgY29sb3I6ICcjZmZmOGVmJyxcbiAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNiODI5MjUnLFxuICAgICAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAyIH0sXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTMwMCk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdGhpcy52aXNpdG9yQWxlcnQsXG4gICAgICAgICAgeTogMTkyLFxuICAgICAgICAgIGR1cmF0aW9uOiA1MDAsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRpc21pc3NWaXNpdG9yQXRHYXRlKCk6IHZvaWQge1xuICAgIGNvbnN0IGdhdGVTdGF0aW9uID0gdGhpcy5zdGF0aW9ucy5maW5kKChzKSA9PiBzLmlkID09PSAnZ2F0ZScpO1xuICAgIGlmIChnYXRlU3RhdGlvbj8uYWxlcnREb3QpIGdhdGVTdGF0aW9uLmFsZXJ0RG90LnNldFZpc2libGUoZmFsc2UpO1xuICAgIGlmICh0aGlzLnZpc2l0b3JBbGVydCkge1xuICAgICAgdGhpcy52aXNpdG9yQWxlcnQuZGVzdHJveSgpO1xuICAgICAgdGhpcy52aXNpdG9yQWxlcnQgPSBudWxsO1xuICAgIH1cbiAgICBpZiAodGhpcy52aXNpdG9yU3ByaXRlKSB7XG4gICAgICBjb25zdCBkZXBhcnRpbmcgPSB0aGlzLnZpc2l0b3JTcHJpdGU7XG4gICAgICB0aGlzLnZpc2l0b3JTcHJpdGUgPSBudWxsO1xuICAgICAgdGhpcy5wbGF5Q2hhckFuaW0oZGVwYXJ0aW5nLCAndmlzaXRvcl93YWxrJyk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBkZXBhcnRpbmcsXG4gICAgICAgIHk6IDExMCxcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIGR1cmF0aW9uOiA5MDAsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGRlcGFydGluZy5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduV2Fsa1JpcHBsZSh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGMgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgOCwgMHhkZmE2MjgsIDAuMTUpLnNldFN0cm9rZVN0eWxlKDIsIDB4ZGZhNjI4LCAwLjkpLnNldERlcHRoKDMwKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogYyxcbiAgICAgIHNjYWxlOiAyLjgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAzNjAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBjLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlV29ybGRFZmZlY3QocGF5bG9hZDogV29ybGRFZmZlY3RQYXlsb2FkKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhdGlvbiA9IHBheWxvYWQuc3RhdGlvbiA/IHRoaXMuc3RhdGlvbnMuZmluZCgocykgPT4gcy5pZCA9PT0gcGF5bG9hZC5zdGF0aW9uKSA6IHVuZGVmaW5lZDtcbiAgICBjb25zdCBmeCA9IHN0YXRpb24gPyBzdGF0aW9uLnggOiB0aGlzLnBsYXllci54O1xuICAgIGNvbnN0IGZ5ID0gc3RhdGlvbiA/IHN0YXRpb24ueSAtIDMwIDogdGhpcy5wbGF5ZXIueSAtIDYwO1xuXG4gICAgaWYgKHBheWxvYWQudGV4dCkge1xuICAgICAgY29uc3QgY29sb3IgPVxuICAgICAgICBwYXlsb2FkLnR5cGUgPT09ICdzbXVnZ2xlX2ZhaWwnIHx8IHBheWxvYWQudHlwZSA9PT0gJ3ZldF9iYWQnID8gJyNmZjZiNmInIDogJyNmZmUwODInO1xuICAgICAgY29uc3QgZmxvYXRlciA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGZ4LCBmeSwgcGF5bG9hZC50ZXh0LCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGNvbG9yLFxuICAgICAgICAgIHN0cm9rZTogJyMxZTFiMTgnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgyMTAwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGZsb2F0ZXIsXG4gICAgICAgIHk6IGZ5IC0gNDgsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBkdXJhdGlvbjogMTM1MCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBmbG9hdGVyLmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFZpc3VhbCBidXJzdCBwYXJ0aWNsZXMgKGxlYWZsZXRzIG9yIG11c2ljYWwgbm90ZXMpXG4gICAgaWYgKHBheWxvYWQudHlwZSA9PT0gJ3ByaW50JyB8fCBwYXlsb2FkLnR5cGUgPT09ICdjb25jZXJ0JyB8fCBwYXlsb2FkLnR5cGUgPT09ICdkZW1hbmQnKSB7XG4gICAgICBjb25zdCBjb3VudCA9IHBheWxvYWQudHlwZSA9PT0gJ2NvbmNlcnQnID8gOCA6IDU7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgY29uc3Qgc3ltID0gcGF5bG9hZC50eXBlID09PSAnY29uY2VydCcgPyAnXHUyNjZBJyA6IHBheWxvYWQudHlwZSA9PT0gJ2RlbWFuZCcgPyAnXHUyNjA1JyA6ICdcdTI1QTQnO1xuICAgICAgICBjb25zdCBwID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dChmeCArIFBoYXNlci5NYXRoLkJldHdlZW4oLTMwLCAzMCksIGZ5LCBzeW0sIHtcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgICAgICBjb2xvcjogcGF5bG9hZC50eXBlID09PSAnZGVtYW5kJyA/ICcjYjgyOTI1JyA6ICcjZWZlNmQ1JyxcbiAgICAgICAgICAgIHN0cm9rZTogJyMxZTFiMTgnLFxuICAgICAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgICAgLnNldERlcHRoKDIwNTApO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgICAgeDogcC54ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtNTUsIDU1KSxcbiAgICAgICAgICB5OiBwLnkgLSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDQ1LCA5NSksXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgZHVyYXRpb246IDkwMCArIGkgKiA5MCxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwLmRlc3Ryb3koKSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQXRtb3NwaGVyZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gZ2FtZVN0b3JlLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3QgaXNNYXJ0aWFsID0gc25hcC5lcmEgPT09ICdtYXJ0aWFsX2xhdyc7XG4gICAgZm9yIChjb25zdCBndWFyZCBvZiB0aGlzLm1pbGl0aWFTcHJpdGVzKSB7XG4gICAgICBndWFyZC5zZXRWaXNpYmxlKGlzTWFydGlhbCB8fCBzbmFwLnByb3ZvY2F0aW9uID49IDY1KTtcbiAgICB9XG4gICAgY29uc3QgdGFyZ2V0QWxwaGEgPSBpc01hcnRpYWwgPyAwLjE2IDogc25hcC5wcm92b2NhdGlvbiA+IDc1ID8gMC4xMiA6IDA7XG4gICAgdGhpcy5tYXJ0aWFsT3ZlcmxheS5zZXRGaWxsU3R5bGUoc25hcC5wcm92b2NhdGlvbiA+IDc1ID8gMHg1YzE4MTggOiAweDE2MjUzNiwgdGFyZ2V0QWxwaGEpO1xuICB9XG5cbiAgcHVibGljIHdhbGtUb1N0YXRpb24oc3RhdGlvbklkOiBTdGF0aW9uSWQpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGlvbnMuZmluZCgocykgPT4gcy5pZCA9PT0gc3RhdGlvbklkKTtcbiAgICBpZiAoIXN0KSB7XG4gICAgICBnYW1lU3RvcmUub3Blbk1vZGFsKHN0YXRpb25JZCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnksIHN0LmludGVyYWN0WCwgc3QuaW50ZXJhY3RZKTtcbiAgICBpZiAoZGlzdCA8IDE0MCkge1xuICAgICAgZ2FtZVN0b3JlLm9wZW5Nb2RhbChzdGF0aW9uSWQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1vdmVUYXJnZXQgPSB7IHg6IHN0LmludGVyYWN0WCwgeTogc3QuaW50ZXJhY3RZLCBvcGVuU3RhdGlvbjogc3RhdGlvbklkIH07XG4gICAgICB0aGlzLnNwYXduV2Fsa1JpcHBsZShzdC5pbnRlcmFjdFgsIHN0LmludGVyYWN0WSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmFMYXlvdXQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IHpvb20gPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih3IC8gMTA4MCwgaCAvIDY4MCksIDAuNzIsIDEuMTIpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFpvb20oem9vbSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIGNvbnN0IHNuYXAgPSBnYW1lU3RvcmUuZ2V0U25hcHNob3QoKTtcblxuICAgIC8vIFVwZGF0ZSBzaW11bGF0aW9uIGNsb2NrXG4gICAgZ2FtZVN0b3JlLnRpY2soZHQpO1xuXG4gICAgLy8gVXBkYXRlIGFtYmllbnQgc2hpcHlhcmQgd29ya2Vyc1xuICAgIHRoaXMudXBkYXRlV29ya2VycyhkdCk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzbmFwLmFjdGl2ZU1vZGFsKSB7XG4gICAgICB0aGlzLnNldFBsYXllcklkbGUoKTtcbiAgICAgIHRoaXMucHJvbXB0VGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQbGF5ZXIgbW92ZW1lbnQgKFdBU0QgLyBBcnJvd3MgLyBDbGljay10by13YWxrKVxuICAgIGNvbnN0IHNwZWVkID0gMjE1O1xuICAgIGxldCB2eCA9IDA7XG4gICAgbGV0IHZ5ID0gMDtcblxuICAgIGlmICh0aGlzLmN1cnNvcnM/LmxlZnQuaXNEb3duIHx8IHRoaXMud2FzZD8uQS5pc0Rvd24pIHZ4IC09IDE7XG4gICAgaWYgKHRoaXMuY3Vyc29ycz8ucmlnaHQuaXNEb3duIHx8IHRoaXMud2FzZD8uRC5pc0Rvd24pIHZ4ICs9IDE7XG4gICAgaWYgKHRoaXMuY3Vyc29ycz8udXAuaXNEb3duIHx8IHRoaXMud2FzZD8uVy5pc0Rvd24pIHZ5IC09IDE7XG4gICAgaWYgKHRoaXMuY3Vyc29ycz8uZG93bi5pc0Rvd24gfHwgdGhpcy53YXNkPy5TLmlzRG93bikgdnkgKz0gMTtcblxuICAgIGlmICh2eCAhPT0gMCB8fCB2eSAhPT0gMCkge1xuICAgICAgdGhpcy5tb3ZlVGFyZ2V0ID0gbnVsbDtcbiAgICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QodngsIHZ5KTtcbiAgICAgIHZ4ID0gKHZ4IC8gbGVuKSAqIHNwZWVkO1xuICAgICAgdnkgPSAodnkgLyBsZW4pICogc3BlZWQ7XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vdmVUYXJnZXQpIHtcbiAgICAgIGNvbnN0IGR4ID0gdGhpcy5tb3ZlVGFyZ2V0LnggLSB0aGlzLnBsYXllci54O1xuICAgICAgY29uc3QgZHkgPSB0aGlzLm1vdmVUYXJnZXQueSAtIHRoaXMucGxheWVyLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPCAxMikge1xuICAgICAgICBjb25zdCBzdGF0aW9uVG9PcGVuID0gdGhpcy5tb3ZlVGFyZ2V0Lm9wZW5TdGF0aW9uO1xuICAgICAgICB0aGlzLm1vdmVUYXJnZXQgPSBudWxsO1xuICAgICAgICBpZiAoc3RhdGlvblRvT3Blbikge1xuICAgICAgICAgIGdhbWVTdG9yZS5vcGVuTW9kYWwoc3RhdGlvblRvT3Blbik7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZ4ID0gKGR4IC8gZGlzdCkgKiBzcGVlZDtcbiAgICAgICAgdnkgPSAoZHkgLyBkaXN0KSAqIHNwZWVkO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh2eCAhPT0gMCB8fCB2eSAhPT0gMCkge1xuICAgICAgdGhpcy5wbGF5ZXIueCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucGxheWVyLnggKyB2eCAqIGR0LCA5MCwgV09STERfVyAtIDkwKTtcbiAgICAgIHRoaXMucGxheWVyLnkgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnBsYXllci55ICsgdnkgKiBkdCwgMjUwLCBXT1JMRF9IIC0gOTUpO1xuICAgICAgdGhpcy5wbGF5ZXIuc2V0RGVwdGgoTWF0aC5yb3VuZCh0aGlzLnBsYXllci55KSk7XG4gICAgICB0aGlzLnBsYXllclNoYWRvdy5zZXRQb3NpdGlvbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55IC0gMikuc2V0RGVwdGgoTWF0aC5yb3VuZCh0aGlzLnBsYXllci55KSAtIDEpO1xuICAgICAgaWYgKHZ4IDwgLTUpIHRoaXMucGxheWVyLnNldEZsaXBYKHRydWUpO1xuICAgICAgZWxzZSBpZiAodnggPiA1KSB0aGlzLnBsYXllci5zZXRGbGlwWChmYWxzZSk7XG5cbiAgICAgIGlmICh0aGlzLnBsYXllckFuaW1TdGF0ZSAhPT0gJ3dhbGsnKSB7XG4gICAgICAgIHRoaXMucGxheWVyQW5pbVN0YXRlID0gJ3dhbGsnO1xuICAgICAgICB0aGlzLnBsYXlDaGFyQW5pbSh0aGlzLnBsYXllciwgJ25lZ290aWF0b3Jfd2FsaycpO1xuICAgICAgfVxuICAgICAgZ2FtZVN0b3JlLnNldFBsYXllclBvc2l0aW9uKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNldFBsYXllcklkbGUoKTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBuZWFyZXN0IHN0YXRpb24gZm9yIHByb3hpbWl0eSBwcm9tcHRcbiAgICBsZXQgY2xvc2VzdDogU3RhdGlvbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSAxMTU7XG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXRpb25zKSB7XG4gICAgICBjb25zdCBkID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCBzdC5pbnRlcmFjdFgsIHN0LmludGVyYWN0WSk7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgY2xvc2VzdCA9IHN0O1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLm5lYXJlc3RTdGF0aW9uID0gY2xvc2VzdDtcbiAgICBpZiAoY2xvc2VzdCkge1xuICAgICAgdGhpcy5wcm9tcHRUZXh0XG4gICAgICAgIC5zZXRUZXh0KGBbRV0gJHtjbG9zZXN0LmxhYmVsfWApXG4gICAgICAgIC5zZXRQb3NpdGlvbihjbG9zZXN0LmludGVyYWN0WCwgY2xvc2VzdC5pbnRlcmFjdFkgLSA0NilcbiAgICAgICAgLnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucHJvbXB0VGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldFBsYXllcklkbGUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGxheWVyQW5pbVN0YXRlICE9PSAnaWRsZScpIHtcbiAgICAgIHRoaXMucGxheWVyQW5pbVN0YXRlID0gJ2lkbGUnO1xuICAgICAgdGhpcy5wbGF5Q2hhckFuaW0odGhpcy5wbGF5ZXIsICduZWdvdGlhdG9yX2lkbGUnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVdvcmtlcnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAoY29uc3QgdyBvZiB0aGlzLndvcmtlcnMpIHtcbiAgICAgIGNvbnN0IGR4ID0gdy50YXJnZXRYIC0gdy5zcHJpdGUueDtcbiAgICAgIGNvbnN0IGR5ID0gdy50YXJnZXRZIC0gdy5zcHJpdGUueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoZGlzdCA+IDYpIHtcbiAgICAgICAgdy5zcHJpdGUueCArPSAoZHggLyBkaXN0KSAqIHcuc3BlZWQgKiBkdDtcbiAgICAgICAgdy5zcHJpdGUueSArPSAoZHkgLyBkaXN0KSAqIHcuc3BlZWQgKiBkdDtcbiAgICAgICAgdy5zcHJpdGUuc2V0RGVwdGgoTWF0aC5yb3VuZCh3LnNwcml0ZS55KSk7XG4gICAgICAgIGlmIChkeCA8IC0yKSB3LnNwcml0ZS5zZXRGbGlwWCh0cnVlKTtcbiAgICAgICAgZWxzZSBpZiAoZHggPiAyKSB3LnNwcml0ZS5zZXRGbGlwWChmYWxzZSk7XG4gICAgICAgIHRoaXMucGxheUNoYXJBbmltKHcuc3ByaXRlLCAnd29ya2VyX3dhbGsnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucGxheUNoYXJBbmltKHcuc3ByaXRlLCAnd29ya2VyX2lkbGUnKTtcbiAgICAgICAgdy53YWl0VGltZXIgLT0gZHQ7XG4gICAgICAgIGlmICh3LndhaXRUaW1lciA8PSAwKSB7XG4gICAgICAgICAgdy53YWl0VGltZXIgPSAyLjUgKyBNYXRoLnJhbmRvbSgpICogNC41O1xuICAgICAgICAgIHcudGFyZ2V0WCA9IFBoYXNlci5NYXRoLkNsYW1wKHcuaG9tZVggKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC02NSwgNjUpLCAxNDAsIFdPUkxEX1cgLSAxNDApO1xuICAgICAgICAgIHcudGFyZ2V0WSA9IFBoYXNlci5NYXRoLkNsYW1wKHcuaG9tZVkgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0zNSwgMzUpLCAyOTAsIDc5MCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgeyBEZW1hbmREZWYgfSBmcm9tICcuLi90eXBlcyc7XG5cbi8qKlxuICogVGhlIGhpc3RvcmljIDIxIERlbWFuZHMgb2YgdGhlIEdkYW5zayBJbnRlci1FbnRlcnByaXNlIFN0cmlrZSBDb21taXR0ZWUgKEF1Z3VzdCAxOTgwKSxcbiAqIG9yZ2FuaXplZCBpbnRvIDQgdGhlbWF0aWMgZ3JvdXBzIGZvciB0aGUgaGFuZC1wYWludGVkIHBseXdvb2QgYm9hcmQuXG4gKi9cbmV4cG9ydCBjb25zdCBUV0VOVFlfT05FX0RFTUFORFM6IERlbWFuZERlZltdID0gW1xuICAvLyBVTklPTlMgJiBSSUdIVFMgKDFcdTIwMTM2KVxuICB7XG4gICAgaWQ6IDEsXG4gICAgdGl0bGU6ICdJbmRlcGVuZGVudCBUcmFkZSBVbmlvbnMnLFxuICAgIGRlc2NyaXB0aW9uOiAnQWNjZXB0IGZyZWUgdHJhZGUgdW5pb25zIGluZGVwZW5kZW50IG9mIHRoZSBQYXJ0eSBhbmQgZW1wbG95ZXJzLicsXG4gICAgY2F0ZWdvcnk6ICd1bmlvbnMnLFxuICAgIGxlYWZsZXRDb3N0OiAyLFxuICAgIGZ1bmRDb3N0OiAxNSxcbiAgICBzb2xpZGFyaXR5UmV3YXJkOiA2LFxuICAgIGNoaXBWYWx1ZTogMixcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIHRpdGxlOiAnR3VhcmFudGVlIHRoZSBSaWdodCB0byBTdHJpa2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnUHJvdGVjdCB0aGUgbGVnYWwgcmlnaHQgdG8gc3RyaWtlIGFuZCBlbnN1cmUgc2FmZXR5IGZvciBhbGwgc3RyaWtlcnMuJyxcbiAgICBjYXRlZ29yeTogJ3VuaW9ucycsXG4gICAgbGVhZmxldENvc3Q6IDIsXG4gICAgZnVuZENvc3Q6IDEwLFxuICAgIHNvbGlkYXJpdHlSZXdhcmQ6IDUsXG4gICAgY2hpcFZhbHVlOiAyLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgdGl0bGU6ICdXb3JrZXJzXHUyMDE5IFNlbGYtTWFuYWdlbWVudCcsXG4gICAgZGVzY3JpcHRpb246ICdBbGxvdyBzaGlweWFyZCBhbmQgZmFjdG9yeSBjcmV3cyB0byBlbGVjdCBnZW51aW5lIHdvcmtwbGFjZSBjb3VuY2lscy4nLFxuICAgIGNhdGVnb3J5OiAndW5pb25zJyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMTUsXG4gICAgc29saWRhcml0eVJld2FyZDogNCxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogNCxcbiAgICB0aXRsZTogJ01lcml0LUJhc2VkIEFwcG9pbnRtZW50cycsXG4gICAgZGVzY3JpcHRpb246ICdTZWxlY3QgbWFuYWdlcnMgYnkgcHJvZmVzc2lvbmFsIGNvbXBldGVuY2UgcmF0aGVyIHRoYW4gcG9saXRpY2FsIGFmZmlsaWF0aW9uLicsXG4gICAgY2F0ZWdvcnk6ICd1bmlvbnMnLFxuICAgIGxlYWZsZXRDb3N0OiAyLFxuICAgIGZ1bmRDb3N0OiAxNSxcbiAgICBzb2xpZGFyaXR5UmV3YXJkOiA0LFxuICAgIGNoaXBWYWx1ZTogMSxcbiAgfSxcbiAge1xuICAgIGlkOiA1LFxuICAgIHRpdGxlOiAnQWxsIFNhdHVyZGF5cyBGcmVlIG9mIFdvcmsnLFxuICAgIGRlc2NyaXB0aW9uOiAnRXN0YWJsaXNoIGEgZml2ZS1kYXkgd29ya3dlZWsgd2l0aCBjb21wZW5zYXRlZCByZXN0IGRheXMgZm9yIHNoaWZ0IGNyZXdzLicsXG4gICAgY2F0ZWdvcnk6ICd1bmlvbnMnLFxuICAgIGxlYWZsZXRDb3N0OiAyLFxuICAgIGZ1bmRDb3N0OiAyMCxcbiAgICBzb2xpZGFyaXR5UmV3YXJkOiA1LFxuICAgIGNoaXBWYWx1ZTogMSxcbiAgfSxcbiAge1xuICAgIGlkOiA2LFxuICAgIHRpdGxlOiAnU3RyaWtlIFBheSBHdWFyYW50ZWUnLFxuICAgIGRlc2NyaXB0aW9uOiAnUGF5IGZ1bGwgd2FnZXMgZnJvbSB0aGUgY2VudHJhbCB1bmlvbiBmdW5kIGZvciB0aGUgZHVyYXRpb24gb2YgcGVhY2VmdWwgc3RyaWtlcy4nLFxuICAgIGNhdGVnb3J5OiAndW5pb25zJyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMTUsXG4gICAgc29saWRhcml0eVJld2FyZDogNCxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG5cbiAgLy8gUFJFU1MgJiBTUEVFQ0ggKDdcdTIwMTMxMSlcbiAge1xuICAgIGlkOiA3LFxuICAgIHRpdGxlOiAnRnJlZWRvbSBvZiBQcmVzcyAmIFB1YmxpY2F0aW9uJyxcbiAgICBkZXNjcmlwdGlvbjogJ1Jlc3BlY3QgY29uc3RpdHV0aW9uYWwgZnJlZWRvbSBvZiBzcGVlY2ggYW5kIGVuZCByZXByZXNzaW9uIG9mIGluZGVwZW5kZW50IHB1Ymxpc2hlcnMuJyxcbiAgICBjYXRlZ29yeTogJ3ByZXNzJyxcbiAgICBsZWFmbGV0Q29zdDogMyxcbiAgICBmdW5kQ29zdDogMTUsXG4gICAgc29saWRhcml0eVJld2FyZDogNixcbiAgICBjaGlwVmFsdWU6IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogOCxcbiAgICB0aXRsZTogJ0Jyb2FkY2FzdCBTdHJpa2UgRGVtYW5kcycsXG4gICAgZGVzY3JpcHRpb246ICdQdWJsaXNoIHRoZSBJbnRlci1FbnRlcnByaXNlIFN0cmlrZSBDb21taXR0ZWUgZGVtYW5kcyBvcGVubHkgaW4gbmF0aW9uYWwgbWVkaWEuJyxcbiAgICBjYXRlZ29yeTogJ3ByZXNzJyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMTAsXG4gICAgc29saWRhcml0eVJld2FyZDogNSxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogOSxcbiAgICB0aXRsZTogJ1B1YmxpYyBFY29ub21pYyBUcmFuc3BhcmVuY3knLFxuICAgIGRlc2NyaXB0aW9uOiAnSW5mb3JtIGNpdGl6ZW5zIGhvbmVzdGx5IGFib3V0IHRoZSBjb3VudHJ5XHUyMDE5cyBzb2Npby1lY29ub21pYyBzaXR1YXRpb24gYW5kIGRlYnQuJyxcbiAgICBjYXRlZ29yeTogJ3ByZXNzJyxcbiAgICBsZWFmbGV0Q29zdDogMyxcbiAgICBmdW5kQ29zdDogMTUsXG4gICAgc29saWRhcml0eVJld2FyZDogNSxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogMTAsXG4gICAgdGl0bGU6ICdBY2Nlc3MgdG8gUmFkaW8gJiBUZWxldmlzaW9uJyxcbiAgICBkZXNjcmlwdGlvbjogJ0dyYW50IGFsbCByZWxpZ2lvdXMgYW5kIGNpdmljIGNvbW11bml0aWVzIGZhaXIgYnJvYWRjYXN0IGFjY2VzcyBvbiBwdWJsaWMgcmFkaW8uJyxcbiAgICBjYXRlZ29yeTogJ3ByZXNzJyxcbiAgICBsZWFmbGV0Q29zdDogMyxcbiAgICBmdW5kQ29zdDogMjAsXG4gICAgc29saWRhcml0eVJld2FyZDogNSxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogMTEsXG4gICAgdGl0bGU6ICdPcGVuIFB1YmxpYyBEZWJhdGUgb24gUmVmb3JtJyxcbiAgICBkZXNjcmlwdGlvbjogJ0ludml0ZSB3b3JrZXJzLCBlY29ub21pc3RzLCBhbmQgaW50ZWxsZWN0dWFscyBpbnRvIG9wZW4gbmF0aW9uYWwgcmVmb3JtIGRpc2N1c3Npb25zLicsXG4gICAgY2F0ZWdvcnk6ICdwcmVzcycsXG4gICAgbGVhZmxldENvc3Q6IDMsXG4gICAgZnVuZENvc3Q6IDIwLFxuICAgIHNvbGlkYXJpdHlSZXdhcmQ6IDYsXG4gICAgY2hpcFZhbHVlOiAyLFxuICB9LFxuXG4gIC8vIEZPT0QgJiBXRUxGQVJFICgxMlx1MjAxMzE3KVxuICB7XG4gICAgaWQ6IDEyLFxuICAgIHRpdGxlOiAnRmFpciBEb21lc3RpYyBGb29kIFN1cHBseScsXG4gICAgZGVzY3JpcHRpb246ICdTdXBwbHkgdGhlIGRvbWVzdGljIG1hcmtldCBmaXJzdDsgZXhwb3J0IGZvb2Qgb25seSB3aGVuIGxvY2FsIGZhbWlsaWVzIGFyZSBmZWQuJyxcbiAgICBjYXRlZ29yeTogJ2Vjb25vbXknLFxuICAgIGxlYWZsZXRDb3N0OiAyLFxuICAgIGZ1bmRDb3N0OiAxNSxcbiAgICBzb2xpZGFyaXR5UmV3YXJkOiA2LFxuICAgIGNoaXBWYWx1ZTogMixcbiAgfSxcbiAge1xuICAgIGlkOiAxMyxcbiAgICB0aXRsZTogJ0VuZCBDb21tZXJjaWFsIFByaWNlIFNob3BzJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Fib2xpc2ggcHJpdmlsZWdlZCBoYXJkLWN1cnJlbmN5IGFuZCBzcGVjaWFsLXByaWNlIG1lYXQgc3RvcmVzIGZvciBlbGl0ZXMuJyxcbiAgICBjYXRlZ29yeTogJ2Vjb25vbXknLFxuICAgIGxlYWZsZXRDb3N0OiAyLFxuICAgIGZ1bmRDb3N0OiAxNSxcbiAgICBzb2xpZGFyaXR5UmV3YXJkOiA1LFxuICAgIGNoaXBWYWx1ZTogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAxNCxcbiAgICB0aXRsZTogJ0ZhaXIgUmF0aW9uaW5nIG9mIFN0YXBsZXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnSW50cm9kdWNlIGVxdWl0YWJsZSByYXRpb24gY2FyZHMgZm9yIG1lYXQgYW5kIHN0YXBsZXMgdW50aWwgc3VwcGxpZXMgc3RhYmlsaXplLicsXG4gICAgY2F0ZWdvcnk6ICdlY29ub215JyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMTAsXG4gICAgc29saWRhcml0eVJld2FyZDogNCxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogMTUsXG4gICAgdGl0bGU6ICdDb3N0LW9mLUxpdmluZyBXYWdlIEluZGV4JyxcbiAgICBkZXNjcmlwdGlvbjogJ1JhaXNlIGJhc2Ugd29ya2VyIHdhZ2VzIGJ5IDIsMDAwIHpsIGFuZCBpbmRleCBwYXkgdG8gaW5mbGF0aW9uLicsXG4gICAgY2F0ZWdvcnk6ICdlY29ub215JyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMjAsXG4gICAgc29saWRhcml0eVJld2FyZDogNSxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogMTYsXG4gICAgdGl0bGU6ICdMb3dlciBSZXRpcmVtZW50IEFnZScsXG4gICAgZGVzY3JpcHRpb246ICdSZWR1Y2UgcmV0aXJlbWVudCBhZ2UgdG8gNTAgZm9yIHdvbWVuIGFuZCA1NSBmb3IgbWVuIGluIGhlYXZ5IHNoaXB5YXJkIGxhYm9yLicsXG4gICAgY2F0ZWdvcnk6ICdlY29ub215JyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMTUsXG4gICAgc29saWRhcml0eVJld2FyZDogNCxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogMTcsXG4gICAgdGl0bGU6ICdIZWFsdGggQ2FyZSAmIENoaWxkY2FyZScsXG4gICAgZGVzY3JpcHRpb246ICdJbXByb3ZlIGNsaW5pYyBzdGFmZmluZywgcGFpZCBtYXRlcm5pdHkgbGVhdmUsIGFuZCBzaGlweWFyZCBudXJzZXJ5IHBsYWNlcy4nLFxuICAgIGNhdGVnb3J5OiAnZWNvbm9teScsXG4gICAgbGVhZmxldENvc3Q6IDIsXG4gICAgZnVuZENvc3Q6IDIwLFxuICAgIHNvbGlkYXJpdHlSZXdhcmQ6IDUsXG4gICAgY2hpcFZhbHVlOiAxLFxuICB9LFxuXG4gIC8vIEpVU1RJQ0UgJiBBTU5FU1RZICgxOFx1MjAxMzIxKVxuICB7XG4gICAgaWQ6IDE4LFxuICAgIHRpdGxlOiAnUmVsZWFzZSBQb2xpdGljYWwgUHJpc29uZXJzJyxcbiAgICBkZXNjcmlwdGlvbjogJ0ZyZWUgYWxsIGNpdGl6ZW5zIGRldGFpbmVkIGZvciBwZWFjZWZ1bCBkaXNzZW50IGFuZCB1bmlvbiBvcmdhbml6aW5nLicsXG4gICAgY2F0ZWdvcnk6ICdqdXN0aWNlJyxcbiAgICBsZWFmbGV0Q29zdDogMyxcbiAgICBmdW5kQ29zdDogMjAsXG4gICAgc29saWRhcml0eVJld2FyZDogNyxcbiAgICBjaGlwVmFsdWU6IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogMTksXG4gICAgdGl0bGU6ICdSZWluc3RhdGUgRGlzbWlzc2VkIFdvcmtlcnMnLFxuICAgIGRlc2NyaXB0aW9uOiAnUmVzdG9yZSBqb2JzIHRvIHdvcmtlcnMgYW5kIHN0dWRlbnRzIGV4cGVsbGVkIGFmdGVyIHRoZSAxOTcwIGFuZCAxOTc2IHByb3Rlc3RzLicsXG4gICAgY2F0ZWdvcnk6ICdqdXN0aWNlJyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMTUsXG4gICAgc29saWRhcml0eVJld2FyZDogNixcbiAgICBjaGlwVmFsdWU6IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogMjAsXG4gICAgdGl0bGU6ICdFbmQgUG9saWNlIFByaXZpbGVnZXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnRWxpbWluYXRlIHNwZWNpYWwgUGFydHkgYW5kIHNlY3VyaXR5LXNlcnZpY2UgaG91c2luZyBhbmQgc3VwcGx5IHByaXZpbGVnZXMuJyxcbiAgICBjYXRlZ29yeTogJ2p1c3RpY2UnLFxuICAgIGxlYWZsZXRDb3N0OiAzLFxuICAgIGZ1bmRDb3N0OiAyMCxcbiAgICBzb2xpZGFyaXR5UmV3YXJkOiA1LFxuICAgIGNoaXBWYWx1ZTogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAyMSxcbiAgICB0aXRsZTogJ1Nob3J0ZXIgSG91c2luZyBXYWl0bGlzdHMnLFxuICAgIGRlc2NyaXB0aW9uOiAnUmVmb3JtIG11bmljaXBhbCBob3VzaW5nIGFsbG9jYXRpb24gc28geW91bmcgd29ya2VyIGZhbWlsaWVzIHdhaXQgeWVhcnMsIG5vdCBkZWNhZGVzLicsXG4gICAgY2F0ZWdvcnk6ICdqdXN0aWNlJyxcbiAgICBsZWFmbGV0Q29zdDogMixcbiAgICBmdW5kQ29zdDogMTUsXG4gICAgc29saWRhcml0eVJld2FyZDogNSxcbiAgICBjaGlwVmFsdWU6IDEsXG4gIH0sXG5dO1xuIiwgImltcG9ydCB7XG4gIEVyYURlZixcbiAgSGlzdG9yaWNhbEV2ZW50RGVmLFxuICBSb3VuZFRhYmxlUm91bmREZWYsXG4gIFNtdWdnbGVSb3V0ZURlZixcbiAgVmlzaXRvckRvc3NpZXIsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEVSQVM6IEVyYURlZltdID0gW1xuICB7XG4gICAgaWQ6ICdzdHJpa2VfMTk4MCcsXG4gICAgbmFtZTogJ0dkYW5zayBTdHJpa2UnLFxuICAgIHllYXJzTGFiZWw6ICcxOTgwXHUyMDEzMTk4MScsXG4gICAgc3RhcnRNb250aDogMCwgICAvLyBBdWcgMTk4MFxuICAgIGVuZE1vbnRoOiAxNiwgICAgLy8gRGVjIDE5ODFcbiAgICBzb2xpZGFyaXR5RHJpZnRQZXJTZWM6IC0wLjE4LFxuICAgIHByb3ZvY2F0aW9uRHJpZnRQZXJTZWM6IDAuMTQsXG4gICAgc211Z2dsZVJpc2tCb251czogMCxcbiAgICBpbmZvcm1hbnRDaGFuY2U6IDAuMzAsXG4gICAgYmFubmVyVGV4dDogJ0F1Z3VzdCAxOTgwOiBTaGlweWFyZCB3b3JrZXJzIHJhaXNlIHRoZSAyMSBwbHl3b29kIGRlbWFuZHMgYXQgR2F0ZSAjMi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtYXJ0aWFsX2xhdycsXG4gICAgbmFtZTogJ01hcnRpYWwgTGF3JyxcbiAgICB5ZWFyc0xhYmVsOiAnMTk4MVx1MjAxMzE5ODMnLFxuICAgIHN0YXJ0TW9udGg6IDE2LCAgLy8gRGVjIDE5ODFcbiAgICBlbmRNb250aDogNDAsICAgIC8vIERlYyAxOTgzXG4gICAgc29saWRhcml0eURyaWZ0UGVyU2VjOiAtMC4zNCxcbiAgICBwcm92b2NhdGlvbkRyaWZ0UGVyU2VjOiAwLjMwLFxuICAgIHNtdWdnbGVSaXNrQm9udXM6IDE4LFxuICAgIGluZm9ybWFudENoYW5jZTogMC41MCxcbiAgICBiYW5uZXJUZXh0OiAnRGVjZW1iZXIgMTk4MTogTWFydGlhbCBMYXcgZGVjbGFyZWQhIFJvYWRibG9ja3MgdGlnaHRlbiBhbmQgaW5mb3JtYW50cyBwcm93bCBHYXRlICMyLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3VuZGVyZ3JvdW5kJyxcbiAgICBuYW1lOiAnVW5kZXJncm91bmQgTmV0d29yaycsXG4gICAgeWVhcnNMYWJlbDogJzE5ODRcdTIwMTMxOTg4JyxcbiAgICBzdGFydE1vbnRoOiA0MCwgIC8vIERlYyAxOTgzXG4gICAgZW5kTW9udGg6IDk4LCAgICAvLyBPY3QgMTk4OFxuICAgIHNvbGlkYXJpdHlEcmlmdFBlclNlYzogLTAuMjQsXG4gICAgcHJvdm9jYXRpb25EcmlmdFBlclNlYzogMC4xOCxcbiAgICBzbXVnZ2xlUmlza0JvbnVzOiA4LFxuICAgIGluZm9ybWFudENoYW5jZTogMC40MCxcbiAgICBiYW5uZXJUZXh0OiAnMTk4NFx1MjAxMzE5ODg6IEtlZXAgdGhlIHVuZGVyZ3JvdW5kIHByZXNzIGFsaXZlIGFuZCB1bml0ZSBzb2NpZXR5IGZvciBwZWFjZWZ1bCB0YWxrcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyb3VuZF90YWJsZScsXG4gICAgbmFtZTogJzE5ODkgUm91bmQgVGFibGUnLFxuICAgIHllYXJzTGFiZWw6ICdTcHJpbmcgMTk4OScsXG4gICAgc3RhcnRNb250aDogOTgsICAvLyBPY3QgMTk4OFxuICAgIGVuZE1vbnRoOiAxMDYsICAgLy8gSnVuIDE5ODlcbiAgICBzb2xpZGFyaXR5RHJpZnRQZXJTZWM6IC0wLjE1LFxuICAgIHByb3ZvY2F0aW9uRHJpZnRQZXJTZWM6IDAuMTAsXG4gICAgc211Z2dsZVJpc2tCb251czogMCxcbiAgICBpbmZvcm1hbnRDaGFuY2U6IDAuMjUsXG4gICAgYmFubmVyVGV4dDogJzE5ODkgUm91bmQgVGFibGUgVGFsa3Mgb3BlbiEgQnJpbmcgeW91ciByYXRpZmllZCBkZW1hbmRzIGFuZCBDaXZpYyBTb2xpZGFyaXR5IHRvIHRoZSB0YWJsZS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNNVUdHTEVfUk9VVEVTOiBTbXVnZ2xlUm91dGVEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnY2FuYWxfYmFyZ2UnLFxuICAgIG5hbWU6ICdEZWFkIFZpc3R1bGEgQ2FuYWwgQmFyZ2UnLFxuICAgIHN1YnRpdGxlOiAnU2xvdyB0aW1iZXIgYmFyZ2UgaGlkZGVuIHVuZGVyIHNjcmFwIHRpbWJlciB0YXJwcy4nLFxuICAgIGZ1bmRDb3N0OiAxNSxcbiAgICBpbmtNaW46IDMsXG4gICAgaW5rTWF4OiA0LFxuICAgIGJhc2VSaXNrUGN0OiAxMixcbiAgICBwcm92b2NhdGlvbk9uRmFpbDogOSxcbiAgICBwcm92b2NhdGlvbk9uU3VjY2VzczogMSxcbiAgICBzdmdQYXRoOiAnTSAyNSAxMDIgUSAxNDAgMTEyIDI0NSA4NiBUIDQ3NSA3NCcsXG4gICAgY29sb3I6ICcjNGVhOGRlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29hbF9jb252b3knLFxuICAgIG5hbWU6ICdTaGlweWFyZCBDb2FsIFRydWNrJyxcbiAgICBzdWJ0aXRsZTogJ0NvbmNlYWxlZCBpbmsgdGlucyBpbnNpZGUgYm9pbGVyLWhvdXNlIGNvYWwgZGVsaXZlcmllcy4nLFxuICAgIGZ1bmRDb3N0OiAyNSxcbiAgICBpbmtNaW46IDUsXG4gICAgaW5rTWF4OiA3LFxuICAgIGJhc2VSaXNrUGN0OiAyNixcbiAgICBwcm92b2NhdGlvbk9uRmFpbDogMTQsXG4gICAgcHJvdm9jYXRpb25PblN1Y2Nlc3M6IDMsXG4gICAgc3ZnUGF0aDogJ00gMjUgNjUgTCAxNTUgNjIgTCAyNjUgNDQgTCAzODUgNTIgTCA0NzUgNjgnLFxuICAgIGNvbG9yOiAnI2RmYTYyOCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25pZ2h0X3JhaWwnLFxuICAgIG5hbWU6ICdNaWRuaWdodCBQb3J0IFJhaWwgU2lkaW5nJyxcbiAgICBzdWJ0aXRsZTogJ0hpZ2gtdm9sdW1lIHBhcGVyIHJvbGxzIHN3aXRjaGVkIHBhc3QgbWlsaXRpYSBjaGVja3BvaW50cy4nLFxuICAgIGZ1bmRDb3N0OiAzNSxcbiAgICBpbmtNaW46IDgsXG4gICAgaW5rTWF4OiAxMSxcbiAgICBiYXNlUmlza1BjdDogNDAsXG4gICAgcHJvdm9jYXRpb25PbkZhaWw6IDIwLFxuICAgIHByb3ZvY2F0aW9uT25TdWNjZXNzOiA1LFxuICAgIHN2Z1BhdGg6ICdNIDI1IDI2IFEgMTcwIDE4IDI5MCAyOCBUIDQ3NSA2MCcsXG4gICAgY29sb3I6ICcjZTA1YTQ3JyxcbiAgfSxcbl07XG5cbmludGVyZmFjZSBWaXNpdG9yVGVtcGxhdGUge1xuICBuYW1lOiBzdHJpbmc7XG4gIGNsYWltZWRSb2xlOiBzdHJpbmc7XG4gIHN1bW1hcnk6IHN0cmluZztcbiAgY2x1ZXM6IFtzdHJpbmcsIHN0cmluZywgc3RyaW5nXTtcbiAgaXNJbmZvcm1hbnQ6IGJvb2xlYW47XG4gIHJld2FyZEZ1bmRzOiBudW1iZXI7XG4gIHJld2FyZFNvbGlkYXJpdHk6IG51bWJlcjtcbn1cblxuY29uc3QgVklTSVRPUl9URU1QTEFURVM6IFZpc2l0b3JUZW1wbGF0ZVtdID0gW1xuICB7XG4gICAgbmFtZTogJ01hcmVrIEtvd2Fsc2tpJyxcbiAgICBjbGFpbWVkUm9sZTogJ0NyYW5lIEVsZWN0cmljaWFuIChEb2NrIEstMyknLFxuICAgIHN1bW1hcnk6ICdBc2tzIGZvciBmcmVzaCBzdHJpa2UgYnVsbGV0aW5zIHRvIHNoYXJlIHdpdGggdGhlIG5pZ2h0IHNoaWZ0LicsXG4gICAgY2x1ZXM6IFtcbiAgICAgICdIYW5kcyBzdGFpbmVkIHdpdGggY3JhbmUtZ3JlYXNlOyBjYXJyaWVzIGEgd29ybiBEb2NrIEstMyBicmFzcyB0YWcuJyxcbiAgICAgICdLbm93cyB0aGUgZXhhY3QgbHVuY2ggd2hpc3RsZSBzY2hlZHVsZSBhbmQgZm9yZW1hblx1MjAxOXMgbmlja25hbWUuJyxcbiAgICAgICdWb3VjaGVkIGZvciBieSB0d28gd2VsZGVycyBmcm9tIEh1bGwgQXNzZW1ibHkgSGFsbCBCLicsXG4gICAgXSxcbiAgICBpc0luZm9ybWFudDogZmFsc2UsXG4gICAgcmV3YXJkRnVuZHM6IDIyLFxuICAgIHJld2FyZFNvbGlkYXJpdHk6IDYsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnQW5uYSBaaWVsaW5za2EnLFxuICAgIGNsYWltZWRSb2xlOiAnR2RhbnNrIFVuaXZlcnNpdHkgSGlzdG9yaWFuJyxcbiAgICBzdW1tYXJ5OiAnT2ZmZXJzIGxlZ2FsIGRyYWZ0aW5nIG5vdGVzIGFuZCBhIG1vZGVzdCBjb2xsZWN0aW9uIGZyb20gZmFjdWx0eS4nLFxuICAgIGNsdWVzOiBbXG4gICAgICAnQ2FycmllcyB0eXBld3JpdHRlbiBsYWJvci1sYXcgY2l0YXRpb25zIGFuZCBhIHdvcm4gbGlicmFyeSBwYXNzLicsXG4gICAgICAnU3BlYWtzIGNhbG1seSBhYm91dCBub252aW9sZW50IGNvbnN0aXR1dGlvbmFsIHByZWNlZGVudC4nLFxuICAgICAgJ1JlY29nbml6ZWQgYnkgdGhlIGNhbnRlZW4gY29tbWl0dGVlIGZyb20gbGFzdCB3ZWVrXHUyMDE5cyBvcGVuIGZvcnVtLicsXG4gICAgXSxcbiAgICBpc0luZm9ybWFudDogZmFsc2UsXG4gICAgcmV3YXJkRnVuZHM6IDMwLFxuICAgIHJld2FyZFNvbGlkYXJpdHk6IDcsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnUGlvdHIgTm93YWsnLFxuICAgIGNsYWltZWRSb2xlOiAnRGVsaXZlcnkgRHJpdmVyIGZyb20gR2R5bmlhJyxcbiAgICBzdW1tYXJ5OiAnV2FudHMgYSBzdGFjayBvZiB1bmRlcmdyb3VuZCBsZWFmbGV0cyBhbmQgbmFtZXMgb2YgcHJlc3Mgb3BlcmF0b3JzLicsXG4gICAgY2x1ZXM6IFtcbiAgICAgICdDcmlzcCBzcG90bGVzcyBib290cyBhbmQgYnJhbmQtbmV3IGxlYXRoZXIgc2F0Y2hlbCBkZXNwaXRlIG11ZGR5IHJhaW4uJyxcbiAgICAgICdSZXBlYXRlZGx5IGFza3Mgd2hpY2ggZXhhY3QgYmFzZW1lbnQgcm9vbSBob3VzZXMgdGhlIG1pbWVvZ3JhcGggcHJlc3MuJyxcbiAgICAgICdDYW5ub3QgbmFtZSBhIHNpbmdsZSBHZHluaWEgZG9jayBnYXRlIG9yIGRpc3BhdGNoZXIuJyxcbiAgICBdLFxuICAgIGlzSW5mb3JtYW50OiB0cnVlLFxuICAgIHJld2FyZEZ1bmRzOiAwLFxuICAgIHJld2FyZFNvbGlkYXJpdHk6IDAsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnWm9maWEgTWFqZXdza2EnLFxuICAgIGNsYWltZWRSb2xlOiAnVHJhbXdheSBVbmlvbiBEZWxlZ2F0ZScsXG4gICAgc3VtbWFyeTogJ0JyaW5ncyBzb2xpZGFyaXR5IGdyZWV0aW5ncyBhbmQgcG9vbGVkIHN0cmlrZSBkdWVzIGZyb20gY2l0eSBkcml2ZXJzLicsXG4gICAgY2x1ZXM6IFtcbiAgICAgICdXZWFycyBhIGZhZGVkIG11bmljaXBhbCB0cmFuc2l0IGxhcGVsIHBpbiBhbmQgc21lbGxzIG9mIHJhaW4gYW5kIGNvZmZlZS4nLFxuICAgICAgJ1Nob3dzIGEgaGFuZHdyaXR0ZW4gbGlzdCBvZiB0cmFtIGRlcG90IHNoaWZ0IG51bWJlcnMgbWF0Y2hpbmcgbW9ybmluZyByb3V0ZXMuJyxcbiAgICAgICdDYXJyaWVzIGEgc2VhbGVkIGVudmVsb3BlIG9mIHNtYWxsLWJpbGwgc29saWRhcml0eSBjb250cmlidXRpb25zLicsXG4gICAgXSxcbiAgICBpc0luZm9ybWFudDogZmFsc2UsXG4gICAgcmV3YXJkRnVuZHM6IDM1LFxuICAgIHJld2FyZFNvbGlkYXJpdHk6IDYsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnVG9tYXN6IFdyb25hJyxcbiAgICBjbGFpbWVkUm9sZTogJ1Zpc2l0aW5nIEpvdXJuYWxpc3QnLFxuICAgIHN1bW1hcnk6ICdSZXF1ZXN0cyBmdWxsIG5hbWVzIG9mIGluayBzbXVnZ2xlcnMgZm9yIGFuIFwiaW50ZXJuYXRpb25hbCBmZWF0dXJlLlwiJyxcbiAgICBjbHVlczogW1xuICAgICAgJ05vIHByZXNzIGNyZWRlbnRpYWxzOyBuZXJ2b3VzbHkgY2hlY2tzIGEgc2hpbnkgd3Jpc3QgY2hyb25vZ3JhcGguJyxcbiAgICAgICdQdXNoZXMgYWdncmVzc2l2ZWx5IHRvIHBob3RvZ3JhcGggd29ya2Vyc1x1MjAxOSBmYWNlcyBuZWFyIHRoZSBwcmludGluZyBzaGVkLicsXG4gICAgICAnQSBnYXRlIHdhdGNobWFuIHNhdyBoaW0gc3RlcHBpbmcgb3V0IG9mIGFuIHVubWFya2VkIHNlZGFuIHR3byBibG9ja3MgYXdheS4nLFxuICAgIF0sXG4gICAgaXNJbmZvcm1hbnQ6IHRydWUsXG4gICAgcmV3YXJkRnVuZHM6IDAsXG4gICAgcmV3YXJkU29saWRhcml0eTogMCxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdKYW51c3ogQmlhbGVja2knLFxuICAgIGNsYWltZWRSb2xlOiAnUmV0aXJlZCBIdWxsIFdlbGRlcicsXG4gICAgc3VtbWFyeTogJ09mZmVycyBzcGFyZSBtaW1lb2dyYXBoIHN0ZW5jaWxzIHN0b3JlZCBpbiBoaXMgYXR0aWMgc2luY2UgMTk3Ni4nLFxuICAgIGNsdWVzOiBbXG4gICAgICAnT2xkIHdlbGRpbmcgc2NhcnMgb24gd3Jpc3RzOyBncmVldHMgdGhyZWUgc2hpcHlhcmQgZ3VhcmRzIGJ5IGZpcnN0IG5hbWUuJyxcbiAgICAgICdSZW1lbWJlcnMgdGhlIDE5NzAgd2ludGVyIG1hcmNoIGRvd24gdG8gdGhlIGV4YWN0IHN0cmVldCBjb3JuZXIuJyxcbiAgICAgICdIYW5kcyBvdmVyIGEgd3JhcHBlZCBwYXJjZWwgb2YgZ2VudWluZSB3YXgtcGFwZXIgc3RlbmNpbHMuJyxcbiAgICBdLFxuICAgIGlzSW5mb3JtYW50OiBmYWxzZSxcbiAgICByZXdhcmRGdW5kczogMTgsXG4gICAgcmV3YXJkU29saWRhcml0eTogNyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdXaWt0b3IgS3JvbCcsXG4gICAgY2xhaW1lZFJvbGU6ICdTdGVlbCBNaWxsIERlbGVnYXRlIGZyb20gS3Jha293JyxcbiAgICBzdW1tYXJ5OiAnVXJnZXMgd29ya2VycyB0byBtYXJjaCBvbiBtaWxpdGlhIGhlYWRxdWFydGVycyBpbW1lZGlhdGVseS4nLFxuICAgIGNsdWVzOiBbXG4gICAgICAnVGFsa3MgbG91ZGx5IGFib3V0IHNlaXppbmcgd2VhcG9uc1x1MjAxNHZpb2xhdGluZyB0aGUgc2hpcHlhcmRcdTIwMTlzIG5vbnZpb2xlbnQgcGxlZGdlLicsXG4gICAgICAnQ2FsbHMgdGhlIEdkYW5zayBjYW50ZWVuIGJ5IHRoZSB3cm9uZyBuYW1lIGFuZCBkb2RnZXMgcXVlc3Rpb25zIGFib3V0IEtyYWtvdy4nLFxuICAgICAgJ0hpcyByYWlsIHRpY2tldCBzdHViIGlzIGFjdHVhbGx5IGZyb20gYSBsb2NhbCBwcm92aW5jaWFsIG9mZmljZS4nLFxuICAgIF0sXG4gICAgaXNJbmZvcm1hbnQ6IHRydWUsXG4gICAgcmV3YXJkRnVuZHM6IDAsXG4gICAgcmV3YXJkU29saWRhcml0eTogMCxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdFd2EgRGFicm93c2thJyxcbiAgICBjbGFpbWVkUm9sZTogJ1NoaXB5YXJkIENsaW5pYyBOdXJzZScsXG4gICAgc3VtbWFyeTogJ0RlbGl2ZXJzIHdhcm0gdGhlcm1vcyBzb3VwIGFuZCBhc2tzIGZvciBsZWFmbGV0cyBmb3IgaG9zcGl0YWwgc3RhZmYuJyxcbiAgICBjbHVlczogW1xuICAgICAgJ0NhcnJpZXMgY2xpbmljIGJhbmRhZ2VzIGFuZCB3ZWFycyBhIHdvb2wgc2NhcmYga25pdCBpbiByZWQtYW5kLXdoaXRlLicsXG4gICAgICAnQ2hlY2tzIG9uIGFuIGluanVyZWQgcmlnZ2VyIGJ5IG5hbWUgYmVmb3JlIGFza2luZyBmb3IgYW55IGJ1bGxldGlucy4nLFxuICAgICAgJ1dlbGwga25vd24gYnkgZXZlcnkgZmFtaWx5IGluIHRoZSBzaGlweWFyZCBob3VzaW5nIGJsb2NrLicsXG4gICAgXSxcbiAgICBpc0luZm9ybWFudDogZmFsc2UsXG4gICAgcmV3YXJkRnVuZHM6IDI0LFxuICAgIHJld2FyZFNvbGlkYXJpdHk6IDYsXG4gIH0sXG5dO1xuXG5sZXQgdmlzaXRvckNvdW50ZXIgPSAwO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlUmFuZG9tVmlzaXRvcihpbmZvcm1hbnRDaGFuY2U6IG51bWJlcik6IFZpc2l0b3JEb3NzaWVyIHtcbiAgY29uc3Qgd2FudEluZm9ybWFudCA9IE1hdGgucmFuZG9tKCkgPCBpbmZvcm1hbnRDaGFuY2U7XG4gIGNvbnN0IHBvb2wgPSBWSVNJVE9SX1RFTVBMQVRFUy5maWx0ZXIoKHYpID0+IHYuaXNJbmZvcm1hbnQgPT09IHdhbnRJbmZvcm1hbnQpO1xuICBjb25zdCBwaWNrID0gcG9vbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCldID8/IFZJU0lUT1JfVEVNUExBVEVTWzBdO1xuICB2aXNpdG9yQ291bnRlciArPSAxO1xuICByZXR1cm4ge1xuICAgIGlkOiBgdmlzaXRvcl8ke3Zpc2l0b3JDb3VudGVyfWAsXG4gICAgbmFtZTogcGljay5uYW1lLFxuICAgIGNsYWltZWRSb2xlOiBwaWNrLmNsYWltZWRSb2xlLFxuICAgIHN1bW1hcnk6IHBpY2suc3VtbWFyeSxcbiAgICBjbHVlczogWy4uLnBpY2suY2x1ZXNdIGFzIFtzdHJpbmcsIHN0cmluZywgc3RyaW5nXSxcbiAgICBpc0luZm9ybWFudDogcGljay5pc0luZm9ybWFudCxcbiAgICByZXdhcmRGdW5kczogcGljay5yZXdhcmRGdW5kcyxcbiAgICByZXdhcmRTb2xpZGFyaXR5OiBwaWNrLnJld2FyZFNvbGlkYXJpdHksXG4gICAgcmV2ZWFsZWRFeHRyYUNsdWU6IGZhbHNlLFxuICB9O1xufVxuXG5leHBvcnQgY29uc3QgSElTVE9SSUNBTF9FVkVOVFM6IEhpc3RvcmljYWxFdmVudERlZltdID0gW1xuICB7XG4gICAgaWQ6ICdldnRfY3JhbmVfb3BlcmF0b3InLFxuICAgIGVyYTogJ3N0cmlrZV8xOTgwJyxcbiAgICBoZWFkbGluZTogJ1ZldGVyYW4gQ3JhbmUgT3BlcmF0b3IgRGlzbWlzc2VkIScsXG4gICAgYm9keTogJ01hbmFnZW1lbnQgYWJydXB0bHkgZmlyZWQgYSBiZWxvdmVkIHNoaXB5YXJkIGNyYW5lIG9wZXJhdG9yIG1vbnRocyBiZWZvcmUgcmV0aXJlbWVudC4gVGhvdXNhbmRzIGdhdGhlciBiZW5lYXRoIENyYW5lICM0IGRlbWFuZGluZyBzb2xpZGFyaXR5LicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ0hvbGQgUGVhY2VmdWwgU2l0LUluICYgRHJhZnQgRGVtYW5kcycsXG4gICAgICAgIGRldGFpbDogJysxMCBTb2xpZGFyaXR5LCAtMTAgRnVuZHMsICs0IFByb3ZvY2F0aW9uJyxcbiAgICAgICAgc29saWRhcml0eURlbHRhOiAxMCxcbiAgICAgICAgZnVuZHNEZWx0YTogLTEwLFxuICAgICAgICBpbmtEZWx0YTogMSxcbiAgICAgICAgbGVhZmxldHNEZWx0YTogMixcbiAgICAgICAgcHJvdm9jYXRpb25EZWx0YTogNCxcbiAgICAgICAgcmVzdWx0VGV4dDogJ1dvcmtlcnMgc3RheSBjYWxtbHkgaW5zaWRlIHRoZSBnYXRlc1x1MjAxNHRoZSBwZWFjZWZ1bCBzaXQtaW4gaW5zcGlyZXMgY29hc3RhbCBmYWN0b3JpZXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnSXNzdWUgUXVpZXQgTGVnYWwgUGV0aXRpb24nLFxuICAgICAgICBkZXRhaWw6ICcrNCBTb2xpZGFyaXR5LCAtNCBQcm92b2NhdGlvbicsXG4gICAgICAgIHNvbGlkYXJpdHlEZWx0YTogNCxcbiAgICAgICAgZnVuZHNEZWx0YTogNSxcbiAgICAgICAgaW5rRGVsdGE6IDAsXG4gICAgICAgIGxlYWZsZXRzRGVsdGE6IDAsXG4gICAgICAgIHByb3ZvY2F0aW9uRGVsdGE6IC00LFxuICAgICAgICByZXN1bHRUZXh0OiAnVGVuc2lvbnMgcmVtYWluIGxvdywgdGhvdWdoIGNyZXdzIHN0aWxsIHVyZ2UgYm9sZGVyIHVuaXR5LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2V2dF9iaXNob3BzX2FwcGVhbCcsXG4gICAgZXJhOiAnc3RyaWtlXzE5ODAnLFxuICAgIGhlYWRsaW5lOiAnQ2l2aWMgTWVkaWF0b3JzIFVyZ2UgTm9udmlvbGVudCBEaXNjaXBsaW5lJyxcbiAgICBib2R5OiAnQWxsaWVkIGludGVsbGVjdHVhbHMgYW5kIHBhcmlzaCBsZWFkZXJzIHJlbWluZCB0aGUgc2hpcHlhcmQgY29tbWl0dGVlIHRoYXQgc3RheWluZyBzdHJpY3RseSBub252aW9sZW50IHByZXZlbnRzIGFueSBwcmV0ZXh0IGZvciBhcm1lZCBpbnRlcnZlbnRpb24uJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUHVibGlzaCBOb252aW9sZW50IENoYXJ0ZXInLFxuICAgICAgICBkZXRhaWw6ICctMiBMZWFmbGV0cywgKzggU29saWRhcml0eSwgLTggUHJvdm9jYXRpb24nLFxuICAgICAgICBzb2xpZGFyaXR5RGVsdGE6IDgsXG4gICAgICAgIGZ1bmRzRGVsdGE6IDAsXG4gICAgICAgIGlua0RlbHRhOiAwLFxuICAgICAgICBsZWFmbGV0c0RlbHRhOiAtMixcbiAgICAgICAgcHJvdm9jYXRpb25EZWx0YTogLTgsXG4gICAgICAgIHJlc3VsdFRleHQ6ICdDbGVhciBub252aW9sZW50IHJ1bGVzIGNhbG0gbmVydmVzIGFjcm9zcyBHZGFuc2sgYW5kIHdpbiBicm9hZCBwdWJsaWMgdHJ1c3QuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQ29sbGVjdCBTb2xpZGFyaXR5IER1ZXMgRmlyc3QnLFxuICAgICAgICBkZXRhaWw6ICcrMzUgRnVuZHMsICszIFNvbGlkYXJpdHknLFxuICAgICAgICBzb2xpZGFyaXR5RGVsdGE6IDMsXG4gICAgICAgIGZ1bmRzRGVsdGE6IDM1LFxuICAgICAgICBpbmtEZWx0YTogMCxcbiAgICAgICAgbGVhZmxldHNEZWx0YTogMCxcbiAgICAgICAgcHJvdm9jYXRpb25EZWx0YTogMixcbiAgICAgICAgcmVzdWx0VGV4dDogJ0NvbW11bml0eSBkb25hdGlvbnMgYm9sc3RlciB0aGUgc2hpcHlhcmQgc3RyaWtlIGZ1bmQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZXZ0X21hcnRpYWxfY3JhY2tkb3duJyxcbiAgICBlcmE6ICdtYXJ0aWFsX2xhdycsXG4gICAgaGVhZGxpbmU6ICdXaW50ZXIgQ2hlY2twb2ludHMgU3Vycm91bmQgdGhlIEhhcmJvcicsXG4gICAgYm9keTogJ0FybW9yZWQgcGF0cm9scyBzZWFsIHRoZSBtYWluIGJvdWxldmFyZCBhbmQgY3V0IHBob25lIGxpbmVzLiBVbmRlcmdyb3VuZCBjb3VyaWVycyBhd2FpdCB5b3VyIGluc3RydWN0aW9ucy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdEaXNwZXJzZSBQcmVzc2VzIHRvIENlbGxhcnMnLFxuICAgICAgICBkZXRhaWw6ICctMjAgRnVuZHMsICs0IEluaywgLTYgUHJvdm9jYXRpb24nLFxuICAgICAgICBzb2xpZGFyaXR5RGVsdGE6IDUsXG4gICAgICAgIGZ1bmRzRGVsdGE6IC0yMCxcbiAgICAgICAgaW5rRGVsdGE6IDQsXG4gICAgICAgIGxlYWZsZXRzRGVsdGE6IDAsXG4gICAgICAgIHByb3ZvY2F0aW9uRGVsdGE6IC02LFxuICAgICAgICByZXN1bHRUZXh0OiAnUXVpZXQgY2VsbGFycyBrZWVwIHRoZSBwcmVzc2VzIHNhZmUgd2hpbGUgcGF0cm9scyBzZWFyY2ggZW1wdHkgaGFsbHMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnSGFuZyBCYW5uZXJzIG9uIEdhbnRyeSBDcmFuZXMnLFxuICAgICAgICBkZXRhaWw6ICcrMTEgU29saWRhcml0eSwgKzEwIFByb3ZvY2F0aW9uJyxcbiAgICAgICAgc29saWRhcml0eURlbHRhOiAxMSxcbiAgICAgICAgZnVuZHNEZWx0YTogMCxcbiAgICAgICAgaW5rRGVsdGE6IDAsXG4gICAgICAgIGxlYWZsZXRzRGVsdGE6IDAsXG4gICAgICAgIHByb3ZvY2F0aW9uRGVsdGE6IDEwLFxuICAgICAgICByZXN1bHRUZXh0OiAnVGhlIGJvbGQgeWVsbG93LWNyYW5lIGJhbm5lciBsaWZ0cyBzcGlyaXRzIGNpdHl3aWRlLCB0aG91Z2ggcGF0cm9scyB0aWdodGVuLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2V2dF91bmRlcmdyb3VuZF9yYWRpbycsXG4gICAgZXJhOiAndW5kZXJncm91bmQnLFxuICAgIGhlYWRsaW5lOiAnRml2ZS1NaW51dGUgVW5kZXJncm91bmQgUmFkaW8gQnJvYWRjYXN0JyxcbiAgICBib2R5OiAnRW5naW5lZXJzIGJ1aWx0IGEgcG9ydGFibGUgRk0gdHJhbnNtaXR0ZXIgaGlkZGVuIGluIGFuIGFwYXJ0bWVudCBhdHRpYy4gQSBicmllZiBicm9hZGNhc3QgY291bGQgcmVhY2ggdGhlIGVudGlyZSBCYWx0aWMgY29hc3QuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQnJvYWRjYXN0IFNvbGlkYXJpdHkgTmV3cycsXG4gICAgICAgIGRldGFpbDogJy0yNSBGdW5kcywgKzEyIFNvbGlkYXJpdHksICs1IFByb3ZvY2F0aW9uJyxcbiAgICAgICAgc29saWRhcml0eURlbHRhOiAxMixcbiAgICAgICAgZnVuZHNEZWx0YTogLTI1LFxuICAgICAgICBpbmtEZWx0YTogMCxcbiAgICAgICAgbGVhZmxldHNEZWx0YTogMyxcbiAgICAgICAgcHJvdm9jYXRpb25EZWx0YTogNSxcbiAgICAgICAgcmVzdWx0VGV4dDogJ0ZhbWlsaWVzIHR1bmUgaW4gYWNyb3NzIEdkYW5za1x1MjAxNG1vcmFsZSBzdXJnZXMgYmVmb3JlIHRoZSB2YW4gbW92ZXMgb24gc2FmZWx5LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1RyYWRlIFNwYXJlIFBhcnRzIGZvciBJbmsnLFxuICAgICAgICBkZXRhaWw6ICcrNSBJbmssICsxNSBGdW5kcywgLTMgUHJvdm9jYXRpb24nLFxuICAgICAgICBzb2xpZGFyaXR5RGVsdGE6IDIsXG4gICAgICAgIGZ1bmRzRGVsdGE6IDE1LFxuICAgICAgICBpbmtEZWx0YTogNSxcbiAgICAgICAgbGVhZmxldHNEZWx0YTogMCxcbiAgICAgICAgcHJvdm9jYXRpb25EZWx0YTogLTMsXG4gICAgICAgIHJlc3VsdFRleHQ6ICdUaGUgdW5kZXJncm91bmQgcHJlc3MgaXMgd2VsbC1zdG9ja2VkIGZvciB0aGUgY29taW5nIG1vbnRocy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdldnRfaW50ZXJuYXRpb25hbF9zdXBwb3J0JyxcbiAgICBlcmE6ICd1bmRlcmdyb3VuZCcsXG4gICAgaGVhZGxpbmU6ICdEb2Nrd29ya2VycyBBYnJvYWQgU2VuZCBBaWQgUGFyY2VsJyxcbiAgICBib2R5OiAnU3ltcGF0aGV0aWMgQmFsdGljIGFuZCBFdXJvcGVhbiBkb2Nrd29ya2VycyBxdWlldGx5IHJvdXRlIGZ1bmRzIGFuZCBwYXBlciByb2xscyB0aHJvdWdoIGhhcmJvciBzYWlsb3JzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ0ludmVzdCBpbiBQYXBlciAmIFByaW50aW5nIEluaycsXG4gICAgICAgIGRldGFpbDogJys2IEluaywgKzQgTGVhZmxldHMnLFxuICAgICAgICBzb2xpZGFyaXR5RGVsdGE6IDQsXG4gICAgICAgIGZ1bmRzRGVsdGE6IDEwLFxuICAgICAgICBpbmtEZWx0YTogNixcbiAgICAgICAgbGVhZmxldHNEZWx0YTogNCxcbiAgICAgICAgcHJvdm9jYXRpb25EZWx0YTogMixcbiAgICAgICAgcmVzdWx0VGV4dDogJ0ZyZXNoIHBhcGVyIGNyYXRlcyBhcnJpdmUgc2FmZWx5IGF0IHRoZSBwcmludGluZyBzaGVkLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1N1cHBvcnQgU3RyaWtlciBGYW1pbGllcyAmIENhbnRlZW4nLFxuICAgICAgICBkZXRhaWw6ICcrNDUgRnVuZHMsICs3IFNvbGlkYXJpdHksIC01IFByb3ZvY2F0aW9uJyxcbiAgICAgICAgc29saWRhcml0eURlbHRhOiA3LFxuICAgICAgICBmdW5kc0RlbHRhOiA0NSxcbiAgICAgICAgaW5rRGVsdGE6IDAsXG4gICAgICAgIGxlYWZsZXRzRGVsdGE6IDAsXG4gICAgICAgIHByb3ZvY2F0aW9uRGVsdGE6IC01LFxuICAgICAgICByZXN1bHRUZXh0OiAnRmFtaWxpZXMgYXJlIGZlZCBhbmQgY29tbXVuaXR5IGJvbmRzIGdyb3cgdW5icmVha2FibGUuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBST1VORF9UQUJMRV9ST1VORFM6IFJvdW5kVGFibGVSb3VuZERlZltdID0gW1xuICB7XG4gICAgaWQ6IDEsXG4gICAgdG9waWM6ICdBY2NvcmQgSTogUmUtTGVnYWxpemUgSW5kZXBlbmRlbnQgVHJhZGUgVW5pb25zJyxcbiAgICBkZXNjcmlwdGlvbjogJ1ByZXNlbnQgeW91ciByYXRpZmllZCB1bmlvbiBkZW1hbmRzIHRvIHJlc3RvcmUgU29saWRhcml0eSBhcyBhIGxhd2Z1bCwgaW5kZXBlbmRlbnQgY2l2aWMgdW5pb24uJyxcbiAgICByZXF1aXJlZERlbWFuZHM6IDUsXG4gICAgcmVxdWlyZWRTb2xpZGFyaXR5OiA0NSxcbiAgICBjaGlwQ29zdDogNCxcbiAgICBwcm92b2NhdGlvblJpc2s6IDYsXG4gIH0sXG4gIHtcbiAgICBpZDogMixcbiAgICB0b3BpYzogJ0FjY29yZCBJSTogUHJlc3MgQWNjZXNzICYgQ2l2aWMgVHJhbnNwYXJlbmN5JyxcbiAgICBkZXNjcmlwdGlvbjogJ05lZ290aWF0ZSBsZWdhbCBpbmRlcGVuZGVudCBuZXdzcGFwZXJzLCBjYW1wYWlnbiBicm9hZGNhc3RzLCBhbmQgYW1uZXN0eSBmb3IgcGVhY2VmdWwgb3JnYW5pemVycy4nLFxuICAgIHJlcXVpcmVkRGVtYW5kczogOSxcbiAgICByZXF1aXJlZFNvbGlkYXJpdHk6IDU4LFxuICAgIGNoaXBDb3N0OiA1LFxuICAgIHByb3ZvY2F0aW9uUmlzazogOCxcbiAgfSxcbiAge1xuICAgIGlkOiAzLFxuICAgIHRvcGljOiAnQWNjb3JkIElJSTogU2VtaS1GcmVlIFBhcmxpYW1lbnRhcnkgRWxlY3Rpb25zIChKdW5lIDE5ODkpJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NvbW1pdCB5b3VyIGJyb2FkIGNyb3NzLXNvY2lldHkgdW5pdHkgdG8gd2luIHBlYWNlZnVsLCBjb250ZXN0ZWQgbmF0aW9uYWwgZWxlY3Rpb25zIHdpdGhvdXQgYmxvb2RzaGVkLicsXG4gICAgcmVxdWlyZWREZW1hbmRzOiAxMixcbiAgICByZXF1aXJlZFNvbGlkYXJpdHk6IDY4LFxuICAgIGNoaXBDb3N0OiA2LFxuICAgIHByb3ZvY2F0aW9uUmlzazogNSxcbiAgfSxcbl07XG5cbmNvbnN0IE1PTlRIX05BTUVTID0gWydKQU4nLCAnRkVCJywgJ01BUicsICdBUFInLCAnTUFZJywgJ0pVTicsICdKVUwnLCAnQVVHJywgJ1NFUCcsICdPQ1QnLCAnTk9WJywgJ0RFQyddO1xuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0U2hpcHlhcmREYXRlKG1vbnRoSW5kZXg6IG51bWJlcik6IHN0cmluZyB7XG4gIC8vIG1vbnRoSW5kZXggMCA9IEF1ZyAxOTgwXG4gIGNvbnN0IHRvdGFsTW9udGhzID0gMTk4MCAqIDEyICsgNyArIE1hdGguZmxvb3IobW9udGhJbmRleCk7XG4gIGNvbnN0IHllYXIgPSBNYXRoLmZsb29yKHRvdGFsTW9udGhzIC8gMTIpO1xuICBjb25zdCBtb250aCA9IHRvdGFsTW9udGhzICUgMTI7XG4gIHJldHVybiBgJHtNT05USF9OQU1FU1ttb250aF19ICR7eWVhcn1gO1xufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAncHJlc3MnXG4gIHwgJ3dvb2QnXG4gIHwgJ2FwcGxhdXNlJ1xuICB8ICdhbGVydCdcbiAgfCAnc3RhbXAnXG4gIHwgJ2d1aXRhcidcbiAgfCAnc211Z2dsZSdcbiAgfCAndmljdG9yeSc7XG5cbmNsYXNzIFNoaXB5YXJkQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzb2xpZGFyaXR5X3NoaXB5YXJkX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNTUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBpbml0QW5kVW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fc2hpcHlhcmQubXAzJyxcbiAgICAgICAgcHJlc3M6ICdhc3NldHMvYXVkaW8vc2Z4X3ByZXNzLndhdicsXG4gICAgICAgIHdvb2Q6ICdhc3NldHMvYXVkaW8vc2Z4X3dvb2RfY2xpY2sud2F2JyxcbiAgICAgICAgYXBwbGF1c2U6ICdhc3NldHMvYXVkaW8vc2Z4X2FwcGxhdXNlLndhdicsXG4gICAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgICAgICAgZ3VpdGFyOiAnYXNzZXRzL2F1ZGlvL3NmeF9ndWl0YXIud2F2JyxcbiAgICAgICAgc211Z2dsZTogJ2Fzc2V0cy9hdWRpby9zZnhfc211Z2dsZS53YXYnLFxuICAgICAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNzAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3Qgc2hpcHlhcmRBdWRpbyA9IG5ldyBTaGlweWFyZEF1ZGlvKCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBUV0VOVFlfT05FX0RFTUFORFMgfSBmcm9tICcuLi9kYXRhL2RlbWFuZHMnO1xuaW1wb3J0IHtcbiAgRVJBUyxcbiAgSElTVE9SSUNBTF9FVkVOVFMsXG4gIFJPVU5EX1RBQkxFX1JPVU5EUyxcbiAgU01VR0dMRV9ST1VURVMsXG4gIGNyZWF0ZVJhbmRvbVZpc2l0b3IsXG4gIGZvcm1hdFNoaXB5YXJkRGF0ZSxcbn0gZnJvbSAnLi4vZGF0YS9zY2VuYXJpb3MnO1xuaW1wb3J0IHtcbiAgRGVtYW5kRGVmLFxuICBFcmFEZWYsXG4gIEVyYUlkLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgSGlzdG9yaWNhbEV2ZW50RGVmLFxuICBTY3JlZW5Nb2RlLFxuICBTdGF0aW9uSWQsXG4gIFZpc2l0b3JEb3NzaWVyLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBzaGlweWFyZEF1ZGlvIH0gZnJvbSAnLi9hdWRpb1N5c3RlbSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgV29ybGRFZmZlY3RQYXlsb2FkIHtcbiAgdHlwZTogJ3ByaW50JyB8ICdjb25jZXJ0JyB8ICdmb3J1bScgfCAnc211Z2dsZV9vaycgfCAnc211Z2dsZV9mYWlsJyB8ICdkZW1hbmQnIHwgJ3ZldF9nb29kJyB8ICd2ZXRfYmFkJyB8ICdlcmEnO1xuICBzdGF0aW9uPzogU3RhdGlvbklkO1xuICB0ZXh0Pzogc3RyaW5nO1xufVxuXG5jb25zdCBNT05USFNfUEVSX1NFQ09ORCA9IDAuNDI7IC8vIH40LjIgbWludXRlcyBmcm9tIEF1ZyAxOTgwIHRvIEp1biAxOTg5XG5cbmV4cG9ydCBjbGFzcyBHYW1lU3RvcmUgZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgbW9udGhJbmRleCA9IDA7IC8vIDAuLjEwNlxuICBwcml2YXRlIGVyYTogRXJhSWQgPSAnc3RyaWtlXzE5ODAnO1xuICBwcml2YXRlIHNvbGlkYXJpdHkgPSA0ODtcbiAgcHJpdmF0ZSBwcm92b2NhdGlvbiA9IDE0O1xuICBwcml2YXRlIGZ1bmRzID0gMTIwO1xuICBwcml2YXRlIGluayA9IDY7XG4gIHByaXZhdGUgbGVhZmxldHMgPSA1O1xuICBwcml2YXRlIHJhdGlmaWVkRGVtYW5kSWRzOiBudW1iZXJbXSA9IFtdO1xuICBwcml2YXRlIGJhcmdhaW5pbmdDaGlwcyA9IDA7XG4gIHByaXZhdGUgYWN0aXZlVmlzaXRvcjogVmlzaXRvckRvc3NpZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwZW5kaW5nRXZlbnQ6IEhpc3RvcmljYWxFdmVudERlZiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRyaWdnZXJlZEV2ZW50SWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgcm91bmRUYWJsZVN0YWdlID0gMDtcbiAgcHJpdmF0ZSByb3VuZFRhYmxlVW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbmRpbmc6IEdhbWVTdGF0ZVNuYXBzaG90WydlbmRpbmcnXSA9IG51bGw7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgYWN0aXZlTW9kYWw6IFN0YXRpb25JZCB8ICdldmVudCcgfCAnaGVscCcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwbGF5ZXJQb3MgPSB7IHg6IDgwMCwgeTogNTQwIH07XG4gIHByaXZhdGUgaGlnaFNjb3JlID0gMDtcblxuICBwcml2YXRlIHZpc2l0b3JDb29sZG93biA9IDc7XG4gIHByaXZhdGUgZHVlc1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBldmVudENoZWNrVGltZXIgPSAxNDtcblxuICBwcml2YXRlIHN0YXRzID0ge1xuICAgIGxlYWZsZXRzUHJpbnRlZDogMCxcbiAgICBzbXVnZ2xlU3VjY2Vzc2VzOiAwLFxuICAgIHNtdWdnbGVDYXVnaHQ6IDAsXG4gICAgYWxsaWVzVHJ1c3RlZDogMCxcbiAgICBpbmZvcm1hbnRzUmVqZWN0ZWQ6IDAsXG4gICAgaW5mb3JtYW50c01pc3NlZDogMCxcbiAgICBjb25jZXJ0c0hvc3RlZDogMCxcbiAgICBmb3J1bXNIb3N0ZWQ6IDAsXG4gIH07XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB2b2lkIGxvYWRTdGF0ZTxudW1iZXI+KCdzb2xpZGFyaXR5X2hpZ2hfc2NvcmUnLCAwKS50aGVuKCh2KSA9PiB7XG4gICAgICBpZiAoTnVtYmVyLmlzRmluaXRlKHYpKSB0aGlzLmhpZ2hTY29yZSA9IHY7XG4gICAgfSk7XG4gIH1cblxuICBnZXRFcmFEZWYoZXJhSWQ6IEVyYUlkID0gdGhpcy5lcmEpOiBFcmFEZWYge1xuICAgIHJldHVybiBFUkFTLmZpbmQoKGUpID0+IGUuaWQgPT09IGVyYUlkKSA/PyBFUkFTWzBdO1xuICB9XG5cbiAgY29tcHV0ZVNjb3JlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIE1hdGgucm91bmQoXG4gICAgICB0aGlzLnJhdGlmaWVkRGVtYW5kSWRzLmxlbmd0aCAqIDEwMCArXG4gICAgICAgIHRoaXMuc29saWRhcml0eSAqIDUgK1xuICAgICAgICB0aGlzLnJvdW5kVGFibGVTdGFnZSAqIDMwMCArXG4gICAgICAgIHRoaXMuc3RhdHMuYWxsaWVzVHJ1c3RlZCAqIDM1ICtcbiAgICAgICAgdGhpcy5zdGF0cy5pbmZvcm1hbnRzUmVqZWN0ZWQgKiA0NSArXG4gICAgICAgIHRoaXMuc3RhdHMuY29uY2VydHNIb3N0ZWQgKiAzMCxcbiAgICApO1xuICB9XG5cbiAgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IGVyYURlZiA9IHRoaXMuZ2V0RXJhRGVmKCk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5jb21wdXRlU2NvcmUoKSxcbiAgICAgIGxpdmVzOiB0aGlzLnByb3ZvY2F0aW9uID49IDEwMCA/IDAgOiAxLFxuICAgICAgbW9udGhJbmRleDogTWF0aC5mbG9vcih0aGlzLm1vbnRoSW5kZXgpLFxuICAgICAgZGF0ZUxhYmVsOiBmb3JtYXRTaGlweWFyZERhdGUodGhpcy5tb250aEluZGV4KSxcbiAgICAgIGVyYTogdGhpcy5lcmEsXG4gICAgICBlcmFOYW1lOiBlcmFEZWYubmFtZSxcbiAgICAgIHNvbGlkYXJpdHk6IE1hdGgucm91bmQodGhpcy5zb2xpZGFyaXR5KSxcbiAgICAgIHByb3ZvY2F0aW9uOiBNYXRoLnJvdW5kKHRoaXMucHJvdm9jYXRpb24pLFxuICAgICAgZnVuZHM6IE1hdGgucm91bmQodGhpcy5mdW5kcyksXG4gICAgICBpbms6IHRoaXMuaW5rLFxuICAgICAgbGVhZmxldHM6IHRoaXMubGVhZmxldHMsXG4gICAgICByYXRpZmllZERlbWFuZElkczogWy4uLnRoaXMucmF0aWZpZWREZW1hbmRJZHNdLFxuICAgICAgYmFyZ2FpbmluZ0NoaXBzOiB0aGlzLmJhcmdhaW5pbmdDaGlwcyxcbiAgICAgIGFjdGl2ZVZpc2l0b3I6IHRoaXMuYWN0aXZlVmlzaXRvciA/IHsgLi4udGhpcy5hY3RpdmVWaXNpdG9yIH0gOiBudWxsLFxuICAgICAgcGVuZGluZ0V2ZW50OiB0aGlzLnBlbmRpbmdFdmVudCxcbiAgICAgIHJvdW5kVGFibGVTdGFnZTogdGhpcy5yb3VuZFRhYmxlU3RhZ2UsXG4gICAgICByb3VuZFRhYmxlVW5sb2NrZWQ6IHRoaXMucm91bmRUYWJsZVVubG9ja2VkLFxuICAgICAgZW5kaW5nOiB0aGlzLmVuZGluZyA/IHsgLi4udGhpcy5lbmRpbmcgfSA6IG51bGwsXG4gICAgICBzdGF0czogeyAuLi50aGlzLnN0YXRzIH0sXG4gICAgICBwbGF5ZXI6IHsgLi4udGhpcy5wbGF5ZXJQb3MgfSxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBhY3RpdmVNb2RhbDogdGhpcy5hY3RpdmVNb2RhbCxcbiAgICB9O1xuICB9XG5cbiAgZ2V0SGlnaFNjb3JlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIE1hdGgubWF4KHRoaXMuaGlnaFNjb3JlLCB0aGlzLmNvbXB1dGVTY29yZSgpKTtcbiAgfVxuXG4gIHNldFBsYXllclBvc2l0aW9uKHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5wbGF5ZXJQb3MueCA9IE1hdGgucm91bmQoeCk7XG4gICAgdGhpcy5wbGF5ZXJQb3MueSA9IE1hdGgucm91bmQoeSk7XG4gIH1cblxuICBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5tb250aEluZGV4ID0gMDtcbiAgICB0aGlzLmVyYSA9ICdzdHJpa2VfMTk4MCc7XG4gICAgdGhpcy5zb2xpZGFyaXR5ID0gNDg7XG4gICAgdGhpcy5wcm92b2NhdGlvbiA9IDE0O1xuICAgIHRoaXMuZnVuZHMgPSAxMjA7XG4gICAgdGhpcy5pbmsgPSA2O1xuICAgIHRoaXMubGVhZmxldHMgPSA1O1xuICAgIHRoaXMucmF0aWZpZWREZW1hbmRJZHMgPSBbXTtcbiAgICB0aGlzLmJhcmdhaW5pbmdDaGlwcyA9IDA7XG4gICAgdGhpcy5hY3RpdmVWaXNpdG9yID0gbnVsbDtcbiAgICB0aGlzLnBlbmRpbmdFdmVudCA9IG51bGw7XG4gICAgdGhpcy50cmlnZ2VyZWRFdmVudElkcy5jbGVhcigpO1xuICAgIHRoaXMucm91bmRUYWJsZVN0YWdlID0gMDtcbiAgICB0aGlzLnJvdW5kVGFibGVVbmxvY2tlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW5kaW5nID0gbnVsbDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSBudWxsO1xuICAgIHRoaXMucGxheWVyUG9zID0geyB4OiA4MDAsIHk6IDU0MCB9O1xuICAgIHRoaXMudmlzaXRvckNvb2xkb3duID0gNjtcbiAgICB0aGlzLmR1ZXNUaW1lciA9IDA7XG4gICAgdGhpcy5ldmVudENoZWNrVGltZXIgPSAxNTtcbiAgICB0aGlzLnN0YXRzID0ge1xuICAgICAgbGVhZmxldHNQcmludGVkOiAwLFxuICAgICAgc211Z2dsZVN1Y2Nlc3NlczogMCxcbiAgICAgIHNtdWdnbGVDYXVnaHQ6IDAsXG4gICAgICBhbGxpZXNUcnVzdGVkOiAwLFxuICAgICAgaW5mb3JtYW50c1JlamVjdGVkOiAwLFxuICAgICAgaW5mb3JtYW50c01pc3NlZDogMCxcbiAgICAgIGNvbmNlcnRzSG9zdGVkOiAwLFxuICAgICAgZm9ydW1zSG9zdGVkOiAwLFxuICAgIH07XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHRoaXMuZW1pdFRvYXN0KCdBdWd1c3QgMTk4MDogUmF0aWZ5IHRoZSAyMSBkZW1hbmRzLCBwcmludCBsZWFmbGV0cywgYW5kIGtlZXAgUHJvdm9jYXRpb24gYmVsb3cgMTAwJSEnKTtcbiAgfVxuXG4gIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIG9wZW5Nb2RhbChtb2RhbDogU3RhdGlvbklkIHwgJ2V2ZW50JyB8ICdoZWxwJyB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyAmJiBtb2RhbCAhPT0gbnVsbCkgcmV0dXJuO1xuICAgIGlmIChtb2RhbCA9PT0gJ3JvdW5kdGFibGUnICYmICF0aGlzLnJvdW5kVGFibGVVbmxvY2tlZCkge1xuICAgICAgdGhpcy5lbWl0VG9hc3QoJ1RoZSAxOTg5IFJvdW5kIFRhYmxlIG9wZW5zIG9uY2UgeW91IHJlYWNoIFNwcmluZyAxOTg5IChvciByYXRpZnkgMTIrIGRlbWFuZHMpLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbW9kYWw7XG4gICAgdGhpcy5lbWl0KCdtb2RhbENoYW5nZWQnLCBtb2RhbCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgZW1pdFRvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIG1zZyk7XG4gIH1cblxuICBwcml2YXRlIGNsYW1wR2F1Z2VzKCk6IHZvaWQge1xuICAgIHRoaXMuc29saWRhcml0eSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5zb2xpZGFyaXR5KSk7XG4gICAgdGhpcy5wcm92b2NhdGlvbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5wcm92b2NhdGlvbikpO1xuICAgIHRoaXMuZnVuZHMgPSBNYXRoLm1heCgwLCB0aGlzLmZ1bmRzKTtcbiAgICB0aGlzLmluayA9IE1hdGgubWF4KDAsIHRoaXMuaW5rKTtcbiAgICB0aGlzLmxlYWZsZXRzID0gTWF0aC5tYXgoMCwgdGhpcy5sZWFmbGV0cyk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRW5kQ29uZGl0aW9ucygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMucHJvdm9jYXRpb24gPj0gMTAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAnbWlsaXRhcnlfaW50ZXJ2ZW50aW9uJyxcbiAgICAgICAgJ0V4dGVybmFsIE1pbGl0YXJ5IEludGVydmVudGlvbicsXG4gICAgICAgICdQcm92b2NhdGlvbiBjcm9zc2VkIHRoZSBicmVha2luZyBwb2ludC4gRXh0ZXJuYWwgYXJtb3JlZCBkaXZpc2lvbnMgaW50ZXJ2ZW5lZCB0byBjcnVzaCB0aGUgc3RyaWtlIGJlZm9yZSBwZWFjZWZ1bCB0YWxrcyBjb3VsZCB0YWtlIGhvbGQuIEtlZXAgbm9udmlvbGVudCBkaXNjaXBsaW5lLCB0dXJuIGF3YXkgaW5mb3JtYW50cywgYW5kIGNvb2wgdGVuc2lvbnMgaW4gdGhlIGNhbnRlZW4uJyxcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc29saWRhcml0eSA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAnc29saWRhcml0eV9jb2xsYXBzZWQnLFxuICAgICAgICAnTW92ZW1lbnQgRXhoYXVzdGVkJyxcbiAgICAgICAgJ0NpdmljIFNvbGlkYXJpdHkgZmFkZWQgdW5kZXIgZWNvbm9taWMgaGFyZHNoaXAgYW5kIGlzb2xhdGlvbi4gS2VlcCB0aGUgdW5kZXJncm91bmQgcHJpbnRpbmcgcHJlc3MgcnVubmluZyBhbmQgcmFsbHkgd29ya2VycyBpbiB0aGUgY2FudGVlbiB0byBob2xkIHNvY2lldHkgdG9nZXRoZXIuJyxcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucm91bmRUYWJsZVN0YWdlID49IFJPVU5EX1RBQkxFX1JPVU5EUy5sZW5ndGgpIHtcbiAgICAgIHNoaXB5YXJkQXVkaW8ucGxheSgndmljdG9yeScsIDAuOCk7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIHRydWUsXG4gICAgICAgICdyb3VuZF90YWJsZV92aWN0b3J5JyxcbiAgICAgICAgJzE5ODkgUm91bmQgVGFibGUgVmljdG9yeSEnLFxuICAgICAgICBgVGhyb3VnaCBuaW5lIHllYXJzIG9mIG5vbnZpb2xlbnQgc29saWRhcml0eSwgeW91IHJhdGlmaWVkICR7dGhpcy5yYXRpZmllZERlbWFuZElkcy5sZW5ndGh9IG9mIHRoZSAyMSBkZW1hbmRzIGFuZCB1bml0ZWQgc2hpcHlhcmQgd29ya2VycywgaW50ZWxsZWN0dWFscywgYW5kIGNpdGl6ZW5zIHRvIHdpbiBwZWFjZWZ1bCBzZW1pLWZyZWUgZWxlY3Rpb25zIGluIEp1bmUgMTk4OSFgLFxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEdhbWUodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcsIHRpdGxlOiBzdHJpbmcsIHN1bW1hcnk6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmVuZGluZyA9IHsgdmljdG9yeSwgcmVhc29uLCB0aXRsZSwgc3VtbWFyeSB9O1xuICAgIGNvbnN0IGZpbmFsU2NvcmUgPSB0aGlzLmNvbXB1dGVTY29yZSgpO1xuICAgIGlmIChmaW5hbFNjb3JlID4gdGhpcy5oaWdoU2NvcmUpIHtcbiAgICAgIHRoaXMuaGlnaFNjb3JlID0gZmluYWxTY29yZTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKCdzb2xpZGFyaXR5X2hpZ2hfc2NvcmUnLCB0aGlzLmhpZ2hTY29yZSk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnbW9kYWxDaGFuZ2VkJywgbnVsbCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgdGljayhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5hY3RpdmVNb2RhbCAhPT0gbnVsbCkgcmV0dXJuO1xuXG4gICAgY29uc3QgZXJhRGVmID0gdGhpcy5nZXRFcmFEZWYoKTtcblxuICAgIC8vIEFkdmFuY2UgaGlzdG9yaWNhbCBjYWxlbmRhciAoc3RvcHMgYXQgSnVuIDE5ODkgc28gcGxheWVyIGNhbiBmaW5pc2ggUm91bmQgVGFibGUpXG4gICAgaWYgKHRoaXMubW9udGhJbmRleCA8IDEwNikge1xuICAgICAgdGhpcy5tb250aEluZGV4ID0gTWF0aC5taW4oMTA2LCB0aGlzLm1vbnRoSW5kZXggKyBkdCAqIE1PTlRIU19QRVJfU0VDT05EKTtcbiAgICAgIHRoaXMuY2hlY2tFcmFUcmFuc2l0aW9uKCk7XG4gICAgfVxuXG4gICAgLy8gUGFzc2l2ZSBzb2xpZGFyaXR5ICYgcHJvdm9jYXRpb24gZHJpZnRcbiAgICBjb25zdCBkZW1hbmRCdWZmZXIgPSB0aGlzLnJhdGlmaWVkRGVtYW5kSWRzLmxlbmd0aCAqIDAuMDA4O1xuICAgIHRoaXMuc29saWRhcml0eSArPSAoZXJhRGVmLnNvbGlkYXJpdHlEcmlmdFBlclNlYyArIGRlbWFuZEJ1ZmZlcikgKiBkdDtcbiAgICB0aGlzLnByb3ZvY2F0aW9uICs9IGVyYURlZi5wcm92b2NhdGlvbkRyaWZ0UGVyU2VjICogZHQ7XG5cbiAgICAvLyBQZXJpb2RpYyB3b3JrZXIgdW5pb24gZHVlcyB0cmlja2xlIChzY2FsZXMgd2l0aCBTb2xpZGFyaXR5KVxuICAgIHRoaXMuZHVlc1RpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLmR1ZXNUaW1lciA+PSA1LjUpIHtcbiAgICAgIHRoaXMuZHVlc1RpbWVyID0gMDtcbiAgICAgIGNvbnN0IGR1ZXMgPSBNYXRoLm1heCg0LCBNYXRoLnJvdW5kKDQgKyB0aGlzLnNvbGlkYXJpdHkgKiAwLjE0KSk7XG4gICAgICB0aGlzLmZ1bmRzICs9IGR1ZXM7XG4gICAgfVxuXG4gICAgLy8gVmlzaXRvciBhcnJpdmFscyBhdCBHYXRlICMyXG4gICAgaWYgKCF0aGlzLmFjdGl2ZVZpc2l0b3IpIHtcbiAgICAgIHRoaXMudmlzaXRvckNvb2xkb3duIC09IGR0O1xuICAgICAgaWYgKHRoaXMudmlzaXRvckNvb2xkb3duIDw9IDApIHtcbiAgICAgICAgdGhpcy5hY3RpdmVWaXNpdG9yID0gY3JlYXRlUmFuZG9tVmlzaXRvcihlcmFEZWYuaW5mb3JtYW50Q2hhbmNlKTtcbiAgICAgICAgdGhpcy52aXNpdG9yQ29vbGRvd24gPSAxNCArIE1hdGgucmFuZG9tKCkgKiA4O1xuICAgICAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ2FsZXJ0JywgMC41NSk7XG4gICAgICAgIHRoaXMuZW1pdFRvYXN0KGBWaXNpdG9yIGFycml2ZWQgYXQgR2F0ZSAjMjogJHt0aGlzLmFjdGl2ZVZpc2l0b3IubmFtZX0gKCR7dGhpcy5hY3RpdmVWaXNpdG9yLmNsYWltZWRSb2xlfSkuYCk7XG4gICAgICAgIHRoaXMuZW1pdCgndmlzaXRvckFycml2ZWQnLCB0aGlzLmFjdGl2ZVZpc2l0b3IpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBlcmlvZGljIGhpc3RvcmljYWwgZGlzcGF0Y2hlc1xuICAgIGlmICghdGhpcy5wZW5kaW5nRXZlbnQpIHtcbiAgICAgIHRoaXMuZXZlbnRDaGVja1RpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuZXZlbnRDaGVja1RpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5ldmVudENoZWNrVGltZXIgPSAyNiArIE1hdGgucmFuZG9tKCkgKiAxMDtcbiAgICAgICAgY29uc3QgY2FuZGlkYXRlcyA9IEhJU1RPUklDQUxfRVZFTlRTLmZpbHRlcihcbiAgICAgICAgICAoZSkgPT4gZS5lcmEgPT09IHRoaXMuZXJhICYmICF0aGlzLnRyaWdnZXJlZEV2ZW50SWRzLmhhcyhlLmlkKSxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNvbnN0IHBpY2tlZCA9IGNhbmRpZGF0ZXNbMF07XG4gICAgICAgICAgdGhpcy50cmlnZ2VyZWRFdmVudElkcy5hZGQocGlja2VkLmlkKTtcbiAgICAgICAgICB0aGlzLnBlbmRpbmdFdmVudCA9IHBpY2tlZDtcbiAgICAgICAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ2FsZXJ0JywgMC42NSk7XG4gICAgICAgICAgdGhpcy5vcGVuTW9kYWwoJ2V2ZW50Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNsYW1wR2F1Z2VzKCk7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRXJhVHJhbnNpdGlvbigpOiB2b2lkIHtcbiAgICBjb25zdCBtID0gdGhpcy5tb250aEluZGV4O1xuICAgIGxldCBuZXh0RXJhOiBFcmFJZCA9ICdzdHJpa2VfMTk4MCc7XG4gICAgaWYgKG0gPj0gOTgpIG5leHRFcmEgPSAncm91bmRfdGFibGUnO1xuICAgIGVsc2UgaWYgKG0gPj0gNDApIG5leHRFcmEgPSAndW5kZXJncm91bmQnO1xuICAgIGVsc2UgaWYgKG0gPj0gMTYpIG5leHRFcmEgPSAnbWFydGlhbF9sYXcnO1xuXG4gICAgaWYgKG5leHRFcmEgIT09IHRoaXMuZXJhKSB7XG4gICAgICB0aGlzLmVyYSA9IG5leHRFcmE7XG4gICAgICBjb25zdCBkZWYgPSB0aGlzLmdldEVyYURlZihuZXh0RXJhKTtcbiAgICAgIHNoaXB5YXJkQXVkaW8ucGxheSgnYWxlcnQnLCAwLjcpO1xuICAgICAgdGhpcy5lbWl0VG9hc3QoZGVmLmJhbm5lclRleHQpO1xuICAgICAgdGhpcy5lbWl0KCd3b3JsZEVmZmVjdCcsIHsgdHlwZTogJ2VyYScsIHRleHQ6IGRlZi5uYW1lIH0gYXMgV29ybGRFZmZlY3RQYXlsb2FkKTtcbiAgICAgIGlmIChuZXh0RXJhID09PSAncm91bmRfdGFibGUnKSB7XG4gICAgICAgIHRoaXMucm91bmRUYWJsZVVubG9ja2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyAtLS0gUExBWUVSIEFDVElPTlMgLS0tXG5cbiAgcmF0aWZ5RGVtYW5kKGRlbWFuZElkOiBudW1iZXIpOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gICAgY29uc3QgZGVtYW5kOiBEZW1hbmREZWYgfCB1bmRlZmluZWQgPSBUV0VOVFlfT05FX0RFTUFORFMuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGVtYW5kSWQpO1xuICAgIGlmICghZGVtYW5kKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdEZW1hbmQgbm90IGZvdW5kLicgfTtcbiAgICBpZiAodGhpcy5yYXRpZmllZERlbWFuZElkcy5pbmNsdWRlcyhkZW1hbmRJZCkpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0FscmVhZHkgcmF0aWZpZWQgb24gdGhlIHBseXdvb2QgYm9hcmQuJyB9O1xuICAgIH1cbiAgICBpZiAodGhpcy5sZWFmbGV0cyA8IGRlbWFuZC5sZWFmbGV0Q29zdCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgTmVlZCAke2RlbWFuZC5sZWFmbGV0Q29zdH0gTGVhZmxldHMgKHByaW50IG1vcmUgYXQgdGhlIFByZXNzKS5gIH07XG4gICAgfVxuICAgIGlmICh0aGlzLmZ1bmRzIDwgZGVtYW5kLmZ1bmRDb3N0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7ZGVtYW5kLmZ1bmRDb3N0fSB6bCBTdHJpa2UgRnVuZHMuYCB9O1xuICAgIH1cblxuICAgIHRoaXMubGVhZmxldHMgLT0gZGVtYW5kLmxlYWZsZXRDb3N0O1xuICAgIHRoaXMuZnVuZHMgLT0gZGVtYW5kLmZ1bmRDb3N0O1xuICAgIHRoaXMuc29saWRhcml0eSArPSBkZW1hbmQuc29saWRhcml0eVJld2FyZDtcbiAgICB0aGlzLnByb3ZvY2F0aW9uICs9IDI7XG4gICAgdGhpcy5yYXRpZmllZERlbWFuZElkcy5wdXNoKGRlbWFuZElkKTtcbiAgICB0aGlzLmJhcmdhaW5pbmdDaGlwcyArPSBkZW1hbmQuY2hpcFZhbHVlO1xuXG4gICAgaWYgKHRoaXMucmF0aWZpZWREZW1hbmRJZHMubGVuZ3RoID49IDEyICYmICF0aGlzLnJvdW5kVGFibGVVbmxvY2tlZCkge1xuICAgICAgdGhpcy5yb3VuZFRhYmxlVW5sb2NrZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0VG9hc3QoJzEyKyBEZW1hbmRzIHJhdGlmaWVkISBFYXJseSBSb3VuZCBUYWJsZSBUYWxrcyB1bmxvY2tlZCEnKTtcbiAgICB9XG5cbiAgICB0aGlzLmNsYW1wR2F1Z2VzKCk7XG4gICAgc2hpcHlhcmRBdWRpby5wbGF5KCd3b29kJywgMC43NSk7XG4gICAgdGhpcy5lbWl0KCd3b3JsZEVmZmVjdCcsIHtcbiAgICAgIHR5cGU6ICdkZW1hbmQnLFxuICAgICAgc3RhdGlvbjogJ2JvYXJkJyxcbiAgICAgIHRleHQ6IGBEZW1hbmQgIyR7ZGVtYW5kLmlkfSBSYXRpZmllZCFgLFxuICAgIH0gYXMgV29ybGRFZmZlY3RQYXlsb2FkKTtcbiAgICB0aGlzLmVtaXRUb2FzdChgUmF0aWZpZWQgRGVtYW5kICMke2RlbWFuZC5pZH06ICR7ZGVtYW5kLnRpdGxlfSAoKyR7ZGVtYW5kLmNoaXBWYWx1ZX0gQ2hpcHMpLmApO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiAnRGVtYW5kIHJhdGlmaWVkIScgfTtcbiAgfVxuXG4gIHByaW50TGVhZmxldHMoYmF0Y2hTaXplOiAxIHwgMyA9IDEpOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gICAgY29uc3QgaW5rQ29zdCA9IGJhdGNoU2l6ZTtcbiAgICBpZiAodGhpcy5pbmsgPCBpbmtDb3N0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7aW5rQ29zdH0gSW5rIGNyYXRlcy4gU211Z2dsZSBtb3JlIGF0IHRoZSBIYXJib3IgRG9jayFgIH07XG4gICAgfVxuICAgIGNvbnN0IHByb2R1Y2VkID0gYmF0Y2hTaXplICogMjtcbiAgICB0aGlzLmluayAtPSBpbmtDb3N0O1xuICAgIHRoaXMubGVhZmxldHMgKz0gcHJvZHVjZWQ7XG4gICAgdGhpcy5zb2xpZGFyaXR5ICs9IGJhdGNoU2l6ZSAqIDM7XG4gICAgdGhpcy5wcm92b2NhdGlvbiArPSBiYXRjaFNpemUgKiAxLjU7XG4gICAgdGhpcy5zdGF0cy5sZWFmbGV0c1ByaW50ZWQgKz0gcHJvZHVjZWQ7XG5cbiAgICB0aGlzLmNsYW1wR2F1Z2VzKCk7XG4gICAgc2hpcHlhcmRBdWRpby5wbGF5KCdwcmVzcycsIDAuNzUpO1xuICAgIHRoaXMuZW1pdCgnd29ybGRFZmZlY3QnLCB7XG4gICAgICB0eXBlOiAncHJpbnQnLFxuICAgICAgc3RhdGlvbjogJ3ByZXNzJyxcbiAgICAgIHRleHQ6IGArJHtwcm9kdWNlZH0gTGVhZmxldHNgLFxuICAgIH0gYXMgV29ybGRFZmZlY3RQYXlsb2FkKTtcbiAgICB0aGlzLmVtaXRUb2FzdChgTWltZW9ncmFwaCBjbGF0dGVycyEgUHJpbnRlZCArJHtwcm9kdWNlZH0gTGVhZmxldHMgKCske2JhdGNoU2l6ZSAqIDN9IFNvbGlkYXJpdHkpLmApO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBgUHJpbnRlZCAke3Byb2R1Y2VkfSBsZWFmbGV0cy5gIH07XG4gIH1cblxuICBydW5TbXVnZ2xlUm91dGUocm91dGVJZDogc3RyaW5nKTogeyBvazogYm9vbGVhbjsgY2F1Z2h0OiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gICAgY29uc3Qgcm91dGUgPSBTTVVHR0xFX1JPVVRFUy5maW5kKChyKSA9PiByLmlkID09PSByb3V0ZUlkKTtcbiAgICBpZiAoIXJvdXRlKSByZXR1cm4geyBvazogZmFsc2UsIGNhdWdodDogZmFsc2UsIG1lc3NhZ2U6ICdVbmtub3duIHJvdXRlLicgfTtcbiAgICBpZiAodGhpcy5mdW5kcyA8IHJvdXRlLmZ1bmRDb3N0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIGNhdWdodDogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7cm91dGUuZnVuZENvc3R9IHpsIFN0cmlrZSBGdW5kcy5gIH07XG4gICAgfVxuXG4gICAgdGhpcy5mdW5kcyAtPSByb3V0ZS5mdW5kQ29zdDtcbiAgICBjb25zdCBlcmFEZWYgPSB0aGlzLmdldEVyYURlZigpO1xuICAgIGNvbnN0IHRvdGFsUmlzayA9IE1hdGgubWluKDgyLCByb3V0ZS5iYXNlUmlza1BjdCArIGVyYURlZi5zbXVnZ2xlUmlza0JvbnVzKTtcbiAgICBjb25zdCByb2xsID0gTWF0aC5yYW5kb20oKSAqIDEwMDtcblxuICAgIGlmIChyb2xsIDwgdG90YWxSaXNrKSB7XG4gICAgICAvLyBSb2FkYmxvY2sgaW50ZXJjZXB0IVxuICAgICAgdGhpcy5wcm92b2NhdGlvbiArPSByb3V0ZS5wcm92b2NhdGlvbk9uRmFpbDtcbiAgICAgIHRoaXMuc3RhdHMuc211Z2dsZUNhdWdodCArPSAxO1xuICAgICAgY29uc3Qgc2FsdmFnZWQgPSAxO1xuICAgICAgdGhpcy5pbmsgKz0gc2FsdmFnZWQ7XG4gICAgICB0aGlzLmNsYW1wR2F1Z2VzKCk7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ2FsZXJ0JywgMC43KTtcbiAgICAgIGNvbnN0IG1zZyA9IGBSb2FkYmxvY2sgc3BvdHRlZCBvbiAke3JvdXRlLm5hbWV9ISBTYWx2YWdlZCAke3NhbHZhZ2VkfSBJbmssICske3JvdXRlLnByb3ZvY2F0aW9uT25GYWlsfSBQcm92b2NhdGlvbi5gO1xuICAgICAgdGhpcy5lbWl0KCd3b3JsZEVmZmVjdCcsIHsgdHlwZTogJ3NtdWdnbGVfZmFpbCcsIHN0YXRpb246ICdkb2NrJywgdGV4dDogJ1JvYWRibG9jayEnIH0gYXMgV29ybGRFZmZlY3RQYXlsb2FkKTtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KG1zZyk7XG4gICAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIGNhdWdodDogdHJ1ZSwgbWVzc2FnZTogbXNnIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGdhaW5lZCA9IHJvdXRlLmlua01pbiArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChyb3V0ZS5pbmtNYXggLSByb3V0ZS5pbmtNaW4gKyAxKSk7XG4gICAgICB0aGlzLmluayArPSBnYWluZWQ7XG4gICAgICB0aGlzLnByb3ZvY2F0aW9uICs9IHJvdXRlLnByb3ZvY2F0aW9uT25TdWNjZXNzO1xuICAgICAgdGhpcy5zdGF0cy5zbXVnZ2xlU3VjY2Vzc2VzICs9IDE7XG4gICAgICB0aGlzLmNsYW1wR2F1Z2VzKCk7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ3NtdWdnbGUnLCAwLjcpO1xuICAgICAgY29uc3QgbXNnID0gYENhcmdvIHNsaXBwZWQgcGFzdCBjaGVja3BvaW50cyB2aWEgJHtyb3V0ZS5uYW1lfSEgKyR7Z2FpbmVkfSBJbmsgY3JhdGVzIGRlbGl2ZXJlZC5gO1xuICAgICAgdGhpcy5lbWl0KCd3b3JsZEVmZmVjdCcsIHsgdHlwZTogJ3NtdWdnbGVfb2snLCBzdGF0aW9uOiAnZG9jaycsIHRleHQ6IGArJHtnYWluZWR9IElua2AgfSBhcyBXb3JsZEVmZmVjdFBheWxvYWQpO1xuICAgICAgdGhpcy5lbWl0VG9hc3QobXNnKTtcbiAgICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm4geyBvazogdHJ1ZSwgY2F1Z2h0OiBmYWxzZSwgbWVzc2FnZTogbXNnIH07XG4gICAgfVxuICB9XG5cbiAgcXVlc3Rpb25WaXNpdG9yKCk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlVmlzaXRvcikgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTm8gdmlzaXRvciBhdCBHYXRlICMyLicgfTtcbiAgICBpZiAodGhpcy5hY3RpdmVWaXNpdG9yLnJldmVhbGVkRXh0cmFDbHVlKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdBbGwgY2x1ZXMgYWxyZWFkeSBnYXRoZXJlZC4nIH07XG4gICAgdGhpcy5hY3RpdmVWaXNpdG9yLnJldmVhbGVkRXh0cmFDbHVlID0gdHJ1ZTtcbiAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ3dvb2QnLCAwLjU1KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IHRoaXMuYWN0aXZlVmlzaXRvci5jbHVlc1syXSB9O1xuICB9XG5cbiAgZGVjaWRlVmlzaXRvcihzaGFyZUxlYWZsZXRzOiBib29sZWFuKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICAgIGNvbnN0IHYgPSB0aGlzLmFjdGl2ZVZpc2l0b3I7XG4gICAgaWYgKCF2KSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdObyB2aXNpdG9yIHdhaXRpbmcuJyB9O1xuXG4gICAgbGV0IG1zZyA9ICcnO1xuICAgIGlmIChzaGFyZUxlYWZsZXRzKSB7XG4gICAgICBpZiAodGhpcy5sZWFmbGV0cyA8IDEpIHtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTmVlZCBhdCBsZWFzdCAxIExlYWZsZXQgdG8gc2hhcmUuIFByaW50IHNvbWUgYXQgdGhlIFByZXNzIScgfTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGVhZmxldHMgLT0gMTtcbiAgICAgIGlmICh2LmlzSW5mb3JtYW50KSB7XG4gICAgICAgIHRoaXMucHJvdm9jYXRpb24gKz0gMTY7XG4gICAgICAgIHRoaXMuc29saWRhcml0eSAtPSA1O1xuICAgICAgICB0aGlzLnN0YXRzLmluZm9ybWFudHNNaXNzZWQgKz0gMTtcbiAgICAgICAgc2hpcHlhcmRBdWRpby5wbGF5KCdhbGVydCcsIDAuNzUpO1xuICAgICAgICBtc2cgPSBgSW5mb3JtYW50ISAke3YubmFtZX0gbGVha2VkIHByZXNzIHJ1bW9ycyB0byBtaWxpdGlhIHBhdHJvbHMgKCsxNiBQcm92b2NhdGlvbiwgLTUgU29saWRhcml0eSkuYDtcbiAgICAgICAgdGhpcy5lbWl0KCd3b3JsZEVmZmVjdCcsIHsgdHlwZTogJ3ZldF9iYWQnLCBzdGF0aW9uOiAnZ2F0ZScsIHRleHQ6ICdJbmZvcm1hbnQhJyB9IGFzIFdvcmxkRWZmZWN0UGF5bG9hZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNvbGlkYXJpdHkgKz0gdi5yZXdhcmRTb2xpZGFyaXR5O1xuICAgICAgICB0aGlzLmZ1bmRzICs9IHYucmV3YXJkRnVuZHM7XG4gICAgICAgIHRoaXMuc3RhdHMuYWxsaWVzVHJ1c3RlZCArPSAxO1xuICAgICAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ3N0YW1wJywgMC43KTtcbiAgICAgICAgbXNnID0gYFRydXN0ZWQgQWxseSEgJHt2Lm5hbWV9IHNwcmVhZCBidWxsZXRpbnMgYWNyb3NzIEdkYW5zayAoKyR7di5yZXdhcmRTb2xpZGFyaXR5fSBTb2xpZGFyaXR5LCArJHt2LnJld2FyZEZ1bmRzfSB6bCkuYDtcbiAgICAgICAgdGhpcy5lbWl0KCd3b3JsZEVmZmVjdCcsIHsgdHlwZTogJ3ZldF9nb29kJywgc3RhdGlvbjogJ2dhdGUnLCB0ZXh0OiAnK1NvbGlkYXJpdHkhJyB9IGFzIFdvcmxkRWZmZWN0UGF5bG9hZCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFBvbGl0ZWx5IHR1cm5lZCBhd2F5XG4gICAgICBpZiAodi5pc0luZm9ybWFudCkge1xuICAgICAgICB0aGlzLnByb3ZvY2F0aW9uIC09IDQ7XG4gICAgICAgIHRoaXMuc29saWRhcml0eSArPSAyO1xuICAgICAgICB0aGlzLnN0YXRzLmluZm9ybWFudHNSZWplY3RlZCArPSAxO1xuICAgICAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ3N0YW1wJywgMC42NSk7XG4gICAgICAgIG1zZyA9IGBTaGFycCBleWUhICR7di5uYW1lfSB3YXMgYSBzdGF0ZSBpbmZvcm1hbnRcdTIwMTR0dXJuZWQgYXdheSBzYWZlbHkgKC00IFByb3ZvY2F0aW9uKS5gO1xuICAgICAgICB0aGlzLmVtaXQoJ3dvcmxkRWZmZWN0JywgeyB0eXBlOiAndmV0X2dvb2QnLCBzdGF0aW9uOiAnZ2F0ZScsIHRleHQ6ICdJbmZvcm1hbnQgQmxvY2tlZCcgfSBhcyBXb3JsZEVmZmVjdFBheWxvYWQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zb2xpZGFyaXR5IC09IDI7XG4gICAgICAgIHNoaXB5YXJkQXVkaW8ucGxheSgnd29vZCcsIDAuNSk7XG4gICAgICAgIG1zZyA9IGBUdXJuZWQgYXdheSAke3YubmFtZX0gb3V0IG9mIGNhdXRpb24gKC0yIFNvbGlkYXJpdHkpLmA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5hY3RpdmVWaXNpdG9yID0gbnVsbDtcbiAgICB0aGlzLmNsYW1wR2F1Z2VzKCk7XG4gICAgdGhpcy5lbWl0VG9hc3QobXNnKTtcbiAgICB0aGlzLmVtaXQoJ3Zpc2l0b3JDbGVhcmVkJyk7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZyB9O1xuICB9XG5cbiAgaG9zdENhbnRlZW5BY3Rpb24oa2luZDogJ2ZvcnVtJyB8ICdjb25jZXJ0Jyk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBpZiAoa2luZCA9PT0gJ2ZvcnVtJykge1xuICAgICAgY29uc3QgY29zdCA9IDI1O1xuICAgICAgaWYgKHRoaXMuZnVuZHMgPCBjb3N0KSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7Y29zdH0gemwgU3RyaWtlIEZ1bmRzLmAgfTtcbiAgICAgIHRoaXMuZnVuZHMgLT0gY29zdDtcbiAgICAgIHRoaXMuc29saWRhcml0eSArPSA3O1xuICAgICAgdGhpcy5wcm92b2NhdGlvbiAtPSAxMDtcbiAgICAgIHRoaXMuc3RhdHMuZm9ydW1zSG9zdGVkICs9IDE7XG4gICAgICBzaGlweWFyZEF1ZGlvLnBsYXkoJ2FwcGxhdXNlJywgMC43KTtcbiAgICAgIGNvbnN0IG1zZyA9ICdPcGVuIFdvcmtlciBGb3J1bSBoZWxkIGluIHRoZSBjYW50ZWVuISAoKzcgU29saWRhcml0eSwgLTEwIFByb3ZvY2F0aW9uKSc7XG4gICAgICB0aGlzLmVtaXQoJ3dvcmxkRWZmZWN0JywgeyB0eXBlOiAnZm9ydW0nLCBzdGF0aW9uOiAnY2FudGVlbicsIHRleHQ6ICdPcGVuIEZvcnVtIScgfSBhcyBXb3JsZEVmZmVjdFBheWxvYWQpO1xuICAgICAgdGhpcy5lbWl0VG9hc3QobXNnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY29zdCA9IDQwO1xuICAgICAgaWYgKHRoaXMuZnVuZHMgPCBjb3N0KSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7Y29zdH0gemwgU3RyaWtlIEZ1bmRzLmAgfTtcbiAgICAgIHRoaXMuZnVuZHMgLT0gY29zdDtcbiAgICAgIHRoaXMuc29saWRhcml0eSArPSAxNDtcbiAgICAgIHRoaXMucHJvdm9jYXRpb24gLT0gNjtcbiAgICAgIHRoaXMuc3RhdHMuY29uY2VydHNIb3N0ZWQgKz0gMTtcbiAgICAgIHNoaXB5YXJkQXVkaW8ucGxheSgnZ3VpdGFyJywgMC44KTtcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4gc2hpcHlhcmRBdWRpby5wbGF5KCdhcHBsYXVzZScsIDAuNTUpLCAzNTApO1xuICAgICAgY29uc3QgbXNnID0gJ0Fjb3VzdGljIFNvbGlkYXJpdHkgQ29uY2VydCEgV29ya2VycyBzaW5nIGJlbmVhdGggdGhlIGNyYW5lcyAoKzE0IFNvbGlkYXJpdHksIC02IFByb3ZvY2F0aW9uKS4nO1xuICAgICAgdGhpcy5lbWl0KCd3b3JsZEVmZmVjdCcsIHsgdHlwZTogJ2NvbmNlcnQnLCBzdGF0aW9uOiAnY2FudGVlbicsIHRleHQ6ICdTb2xpZGFyaXR5IENvbmNlcnQhJyB9IGFzIFdvcmxkRWZmZWN0UGF5bG9hZCk7XG4gICAgICB0aGlzLmVtaXRUb2FzdChtc2cpO1xuICAgIH1cblxuICAgIHRoaXMuY2xhbXBHYXVnZXMoKTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogJ0NhbnRlZW4gbW9yYWxlIGJvb3N0ZWQhJyB9O1xuICB9XG5cbiAgcmVzb2x2ZUhpc3RvcmljYWxFdmVudChjaG9pY2VJZHg6IDAgfCAxKTogdm9pZCB7XG4gICAgY29uc3QgZXZ0ID0gdGhpcy5wZW5kaW5nRXZlbnQ7XG4gICAgaWYgKCFldnQpIHJldHVybjtcbiAgICBjb25zdCBjID0gZXZ0LmNob2ljZXNbY2hvaWNlSWR4XTtcbiAgICB0aGlzLnNvbGlkYXJpdHkgKz0gYy5zb2xpZGFyaXR5RGVsdGE7XG4gICAgdGhpcy5mdW5kcyArPSBjLmZ1bmRzRGVsdGE7XG4gICAgdGhpcy5pbmsgKz0gYy5pbmtEZWx0YTtcbiAgICB0aGlzLmxlYWZsZXRzICs9IGMubGVhZmxldHNEZWx0YTtcbiAgICB0aGlzLnByb3ZvY2F0aW9uICs9IGMucHJvdm9jYXRpb25EZWx0YTtcbiAgICB0aGlzLnBlbmRpbmdFdmVudCA9IG51bGw7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9IG51bGw7XG4gICAgdGhpcy5jbGFtcEdhdWdlcygpO1xuICAgIHNoaXB5YXJkQXVkaW8ucGxheSgnc3RhbXAnLCAwLjcpO1xuICAgIHRoaXMuZW1pdFRvYXN0KGMucmVzdWx0VGV4dCk7XG4gICAgdGhpcy5lbWl0KCdtb2RhbENoYW5nZWQnLCBudWxsKTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIGJhcmdhaW5Sb3VuZFRhYmxlKCk6IHsgb2s6IGJvb2xlYW47IG1lc3NhZ2U6IHN0cmluZyB9IHtcbiAgICBjb25zdCByb3VuZCA9IFJPVU5EX1RBQkxFX1JPVU5EU1t0aGlzLnJvdW5kVGFibGVTdGFnZV07XG4gICAgaWYgKCFyb3VuZCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnQWxsIFJvdW5kIFRhYmxlIGFjY29yZHMgYWxyZWFkeSBzaWduZWQhJyB9O1xuXG4gICAgaWYgKHRoaXMucmF0aWZpZWREZW1hbmRJZHMubGVuZ3RoIDwgcm91bmQucmVxdWlyZWREZW1hbmRzKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIG1lc3NhZ2U6IGBOZWVkIGF0IGxlYXN0ICR7cm91bmQucmVxdWlyZWREZW1hbmRzfSByYXRpZmllZCBkZW1hbmRzIG9uIHRoZSBwbHl3b29kIGJvYXJkLmAsXG4gICAgICB9O1xuICAgIH1cbiAgICBpZiAodGhpcy5zb2xpZGFyaXR5IDwgcm91bmQucmVxdWlyZWRTb2xpZGFyaXR5KSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIG1lc3NhZ2U6IGBOZWVkIGF0IGxlYXN0ICR7cm91bmQucmVxdWlyZWRTb2xpZGFyaXR5fSUgQ2l2aWMgU29saWRhcml0eS5gLFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYmFyZ2FpbmluZ0NoaXBzIDwgcm91bmQuY2hpcENvc3QpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG9rOiBmYWxzZSxcbiAgICAgICAgbWVzc2FnZTogYE5lZWQgJHtyb3VuZC5jaGlwQ29zdH0gQmFyZ2FpbmluZyBDaGlwcyAocmF0aWZ5IG1vcmUgZGVtYW5kcykuYCxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgdGhpcy5iYXJnYWluaW5nQ2hpcHMgLT0gcm91bmQuY2hpcENvc3Q7XG4gICAgdGhpcy5wcm92b2NhdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMucHJvdm9jYXRpb24gLSA1KTtcbiAgICB0aGlzLnJvdW5kVGFibGVTdGFnZSArPSAxO1xuICAgIHNoaXB5YXJkQXVkaW8ucGxheSgnc3RhbXAnLCAwLjgpO1xuICAgIGNvbnN0IG1zZyA9IGBTaWduZWQgJHtyb3VuZC50b3BpY30hYDtcbiAgICB0aGlzLmVtaXRUb2FzdChtc2cpO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBtc2cgfTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2FtZVN0b3JlID0gbmV3IEdhbWVTdG9yZSgpO1xuIiwgImltcG9ydCB7IFRXRU5UWV9PTkVfREVNQU5EUyB9IGZyb20gJy4uL2RhdGEvZGVtYW5kcyc7XG5pbXBvcnQgeyBST1VORF9UQUJMRV9ST1VORFMsIFNNVUdHTEVfUk9VVEVTIH0gZnJvbSAnLi4vZGF0YS9zY2VuYXJpb3MnO1xuaW1wb3J0IHsgc2hpcHlhcmRBdWRpbyB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW9TeXN0ZW0nO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vc3lzdGVtcy9nYW1lU3RvcmUnO1xuaW1wb3J0IHsgRGVtYW5kQ2F0ZWdvcnksIEdhbWVTdGF0ZVNuYXBzaG90LCBTdGF0aW9uSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRpbmdPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGluZy1vdmVybGF5JykhO1xuICBwcml2YXRlIG1vZGFsQmFja2Ryb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtYmFja2Ryb3AnKSE7XG4gIHByaXZhdGUgbW9kYWxTaGVldCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1zaGVldCcpITtcbiAgcHJpdmF0ZSBtb2RhbFN1YnRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXN1YnRpdGxlJykhO1xuICBwcml2YXRlIG1vZGFsVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtdGl0bGUnKSE7XG4gIHByaXZhdGUgbW9kYWxCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJvZHknKSE7XG4gIHByaXZhdGUgdG9hc3RCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYmFubmVyJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNsb3NlTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Sb3VuZFRhYmxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yb3VuZC10YWJsZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZGVtYW5kRmlsdGVyOiAnYWxsJyB8IERlbWFuZENhdGVnb3J5ID0gJ2FsbCc7XG4gIHByaXZhdGUgb25TdGF0aW9uSnVtcDogKHN0YXRpb246IFN0YXRpb25JZCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcihvblN0YXRpb25KdW1wOiAoc3RhdGlvbjogU3RhdGlvbklkKSA9PiB2b2lkKSB7XG4gICAgdGhpcy5vblN0YXRpb25KdW1wID0gb25TdGF0aW9uSnVtcDtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIG1hcmtTY2VuZVJlYWR5KCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gJ0VudGVyIFNoaXB5YXJkIChBdWcgMTk4MCknO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHNoaXB5YXJkQXVkaW8uaW5pdEFuZFVubG9jaygpO1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5KCd3b29kJywgMC42NSk7XG4gICAgICBnYW1lU3RvcmUuc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHNoaXB5YXJkQXVkaW8uaW5pdEFuZFVubG9jaygpO1xuICAgICAgc2hpcHlhcmRBdWRpby5wbGF5KCd3b29kJywgMC42NSk7XG4gICAgICBnYW1lU3RvcmUuc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHNoaXB5YXJkQXVkaW8uaW5pdEFuZFVubG9jaygpO1xuICAgICAgY29uc3QgbXV0ZWQgPSBzaGlweWFyZEF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ01VVEUnIDogJ1NGWCc7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lU3RvcmUub3Blbk1vZGFsKCdoZWxwJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlTW9kYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoZ2FtZVN0b3JlLmdldFNuYXBzaG90KCkuYWN0aXZlTW9kYWwgPT09ICdldmVudCcpIHJldHVybjsgLy8gTXVzdCBjaG9vc2UgZXZlbnQgb3B0aW9uXG4gICAgICBnYW1lU3RvcmUub3Blbk1vZGFsKG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5tb2RhbEJhY2tkcm9wICYmIGdhbWVTdG9yZS5nZXRTbmFwc2hvdCgpLmFjdGl2ZU1vZGFsICE9PSAnZXZlbnQnKSB7XG4gICAgICAgIGdhbWVTdG9yZS5vcGVuTW9kYWwobnVsbCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgIGNvbnN0IGFjdGl2ZSA9IGdhbWVTdG9yZS5nZXRTbmFwc2hvdCgpLmFjdGl2ZU1vZGFsO1xuICAgICAgICBpZiAoYWN0aXZlICYmIGFjdGl2ZSAhPT0gJ2V2ZW50Jykge1xuICAgICAgICAgIGdhbWVTdG9yZS5vcGVuTW9kYWwobnVsbCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIEJvdHRvbSBzdGF0aW9uIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnN0YXRpb24tYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0YXRpb24gPSBidG4uZGF0YXNldC5zdGF0aW9uIGFzIFN0YXRpb25JZCB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKCFzdGF0aW9uKSByZXR1cm47XG4gICAgICAgIGlmIChzdGF0aW9uID09PSAncm91bmR0YWJsZScpIHtcbiAgICAgICAgICBnYW1lU3RvcmUub3Blbk1vZGFsKCdyb3VuZHRhYmxlJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5vblN0YXRpb25KdW1wKHN0YXRpb24pO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGdhbWVTdG9yZS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB0aGlzLnJlbmRlclN0YXRlKHNuYXApKTtcbiAgICBnYW1lU3RvcmUub24oJ21vZGFsQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyTW9kYWwoZ2FtZVN0b3JlLmdldFNuYXBzaG90KCkpKTtcbiAgICBnYW1lU3RvcmUub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy50b2FzdEJhbm5lci50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgNDIwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclN0YXRlKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5lbmRpbmdPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcblxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiBzbmFwLmVuZGluZykge1xuICAgICAgdGhpcy5yZW5kZXJFbmRpbmcoc25hcCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCFpc1BsYXlpbmcpIHJldHVybjtcblxuICAgIC8vIFRvcCBIVUQgdmFsdWVzXG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF0ZScpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IHNuYXAuZGF0ZUxhYmVsO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWVyYScpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IHNuYXAuZXJhTmFtZTtcbiAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zb2xpZGFyaXR5LXZhbCcpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IGAke3NuYXAuc29saWRhcml0eX0lYDtcbiAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zb2xpZGFyaXR5LWJhcicpIGFzIEhUTUxFbGVtZW50KS5zdHlsZS53aWR0aCA9IGAke3NuYXAuc29saWRhcml0eX0lYDtcblxuICAgIGNvbnN0IHByb3ZWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXByb3ZvY2F0aW9uLXZhbCcpIGFzIEhUTUxFbGVtZW50O1xuICAgIGNvbnN0IHByb3ZCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXByb3ZvY2F0aW9uLWJhcicpIGFzIEhUTUxFbGVtZW50O1xuICAgIHByb3ZWYWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLnByb3ZvY2F0aW9ufSVgO1xuICAgIHByb3ZCYXIuc3R5bGUud2lkdGggPSBgJHtzbmFwLnByb3ZvY2F0aW9ufSVgO1xuICAgIHByb3ZCYXIuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgc25hcC5wcm92b2NhdGlvbiA+PSA3MCk7XG5cbiAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mdW5kcycpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IGAke3NuYXAuZnVuZHN9emxgO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWluaycpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IGAke3NuYXAuaW5rfWA7XG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbGVhZmxldHMnKSBhcyBIVE1MRWxlbWVudCkudGV4dENvbnRlbnQgPSBgJHtzbmFwLmxlYWZsZXRzfWA7XG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGVtYW5kcycpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IGAke3NuYXAucmF0aWZpZWREZW1hbmRJZHMubGVuZ3RofS8yMWA7XG5cbiAgICAvLyBHYXRlIGFsZXJ0IGRvdFxuICAgIGNvbnN0IGdhdGVCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtc3RhdGlvbj1cImdhdGVcIl0nKTtcbiAgICBpZiAoZ2F0ZUJ0bikgZ2F0ZUJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdoYXMtYWxlcnQnLCBzbmFwLmFjdGl2ZVZpc2l0b3IgIT09IG51bGwpO1xuXG4gICAgLy8gUm91bmQgVGFibGUgYnV0dG9uIHZpc2liaWxpdHlcbiAgICB0aGlzLmJ0blJvdW5kVGFibGUuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNuYXAucm91bmRUYWJsZVVubG9ja2VkKTtcbiAgICB0aGlzLmJ0blJvdW5kVGFibGUuY2xhc3NMaXN0LnRvZ2dsZSgncm91bmQtdGFibGUtcmVhZHknLCBzbmFwLnJvdW5kVGFibGVVbmxvY2tlZCk7XG4gICAgdGhpcy5idG5Sb3VuZFRhYmxlLmNsYXNzTGlzdC50b2dnbGUoJ2hhcy1hbGVydCcsIHNuYXAucm91bmRUYWJsZVVubG9ja2VkICYmIHNuYXAucm91bmRUYWJsZVN0YWdlIDwgMyk7XG5cbiAgICAvLyBSZWZyZXNoIG9wZW4gbW9kYWwgY29udGVudCBsaXZlIHdoZW4gc3RhdGUgY2hhbmdlc1xuICAgIGlmIChzbmFwLmFjdGl2ZU1vZGFsKSB7XG4gICAgICB0aGlzLnJlbmRlck1vZGFsKHNuYXApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTW9kYWwoc25hcDogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBtb2RhbCA9IHNuYXAuYWN0aXZlTW9kYWw7XG4gICAgaWYgKCFtb2RhbCkge1xuICAgICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1vZGFsU2hlZXQuY2xhc3NMaXN0LnRvZ2dsZSgncGx5d29vZC10aGVtZScsIG1vZGFsID09PSAnYm9hcmQnKTtcbiAgICB0aGlzLmJ0bkNsb3NlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgbW9kYWwgPT09ICdldmVudCcpO1xuXG4gICAgc3dpdGNoIChtb2RhbCkge1xuICAgICAgY2FzZSAnYm9hcmQnOlxuICAgICAgICB0aGlzLnJlbmRlckRlbWFuZEJvYXJkKHNuYXApO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3ByZXNzJzpcbiAgICAgICAgdGhpcy5yZW5kZXJQcmludGluZ1ByZXNzKHNuYXApO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2RvY2snOlxuICAgICAgICB0aGlzLnJlbmRlclNtdWdnbGVEb2NrKHNuYXApO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2dhdGUnOlxuICAgICAgICB0aGlzLnJlbmRlckdhdGVWZXR0aW5nKHNuYXApO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2NhbnRlZW4nOlxuICAgICAgICB0aGlzLnJlbmRlckNhbnRlZW4oc25hcCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncm91bmR0YWJsZSc6XG4gICAgICAgIHRoaXMucmVuZGVyUm91bmRUYWJsZShzbmFwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdldmVudCc6XG4gICAgICAgIHRoaXMucmVuZGVySGlzdG9yaWNhbEV2ZW50KHNuYXApO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2hlbHAnOlxuICAgICAgICB0aGlzLnJlbmRlckhlbHBNb2RhbCgpO1xuICAgICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRlbWFuZEJvYXJkKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbFN1YnRpdGxlLnRleHRDb250ZW50ID0gJ1BMWVdPT0QgQk9BUkQgXHUyMDIyIEdEQU5TSyBHQVRFICMyJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSBgMjEgTm9udmlvbGVudCBEZW1hbmRzICgke3NuYXAucmF0aWZpZWREZW1hbmRJZHMubGVuZ3RofS8yMSBSYXRpZmllZClgO1xuXG4gICAgY29uc3QgZmlsdGVyZWQgPVxuICAgICAgdGhpcy5kZW1hbmRGaWx0ZXIgPT09ICdhbGwnXG4gICAgICAgID8gVFdFTlRZX09ORV9ERU1BTkRTXG4gICAgICAgIDogVFdFTlRZX09ORV9ERU1BTkRTLmZpbHRlcigoZCkgPT4gZC5jYXRlZ29yeSA9PT0gdGhpcy5kZW1hbmRGaWx0ZXIpO1xuXG4gICAgY29uc3QgdGFiczogQXJyYXk8eyBpZDogJ2FsbCcgfCBEZW1hbmRDYXRlZ29yeTsgbGFiZWw6IHN0cmluZyB9PiA9IFtcbiAgICAgIHsgaWQ6ICdhbGwnLCBsYWJlbDogJ0FsbCAyMScgfSxcbiAgICAgIHsgaWQ6ICd1bmlvbnMnLCBsYWJlbDogJ1VuaW9ucyAoMVx1MjAxMzYpJyB9LFxuICAgICAgeyBpZDogJ3ByZXNzJywgbGFiZWw6ICdQcmVzcyAoN1x1MjAxMzExKScgfSxcbiAgICAgIHsgaWQ6ICdlY29ub215JywgbGFiZWw6ICdGb29kICYgUGF5ICgxMlx1MjAxMzE3KScgfSxcbiAgICAgIHsgaWQ6ICdqdXN0aWNlJywgbGFiZWw6ICdKdXN0aWNlICgxOFx1MjAxMzIxKScgfSxcbiAgICBdO1xuXG4gICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImJvYXJkLXN1bW1hcnlcIj5cbiAgICAgICAgPGRpdj48c3Ryb25nPkJhcmdhaW5pbmcgQ2hpcHM6PC9zdHJvbmc+ICR7c25hcC5iYXJnYWluaW5nQ2hpcHN9ICZidWxsOyA8c3Ryb25nPkxlYWZsZXRzOjwvc3Ryb25nPiAke3NuYXAubGVhZmxldHN9ICZidWxsOyA8c3Ryb25nPkZ1bmRzOjwvc3Ryb25nPiAke3NuYXAuZnVuZHN9emw8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhdC10YWJzXCI+XG4gICAgICAgICAgJHt0YWJzXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAodCkgPT5cbiAgICAgICAgICAgICAgICBgPGJ1dHRvbiBjbGFzcz1cImNhdC10YWIgJHt0aGlzLmRlbWFuZEZpbHRlciA9PT0gdC5pZCA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1jYXQ9XCIke3QuaWR9XCI+JHt0LmxhYmVsfTwvYnV0dG9uPmAsXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZGVtYW5kcy1ncmlkXCI+XG4gICAgICAgICR7ZmlsdGVyZWRcbiAgICAgICAgICAubWFwKChkKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBkb25lID0gc25hcC5yYXRpZmllZERlbWFuZElkcy5pbmNsdWRlcyhkLmlkKTtcbiAgICAgICAgICAgIGNvbnN0IGNhbkFmZm9yZCA9IHNuYXAubGVhZmxldHMgPj0gZC5sZWFmbGV0Q29zdCAmJiBzbmFwLmZ1bmRzID49IGQuZnVuZENvc3Q7XG4gICAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVtYW5kLWNhcmQgJHtkb25lID8gJ3JhdGlmaWVkJyA6ICcnfVwiPlxuICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVtYW5kLW51bVwiPkRFTUFORCAjJHtkLmlkfSAke2RvbmUgPyAnXHUyNzEzIFJBVElGSUVEJyA6IGBcdTIwMjIgKyR7ZC5jaGlwVmFsdWV9IENISVBTYH08L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZW1hbmQtdGl0bGVcIj4ke2QudGl0bGV9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVtYW5kLWRlc2NcIj4ke2QuZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRlbWFuZC1mb290ZXJcIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY29zdC10YWdcIj4ke2RvbmUgPyBgKyR7ZC5zb2xpZGFyaXR5UmV3YXJkfSUgU29saWRhcml0eSBnYWluZWRgIDogYCR7ZC5sZWFmbGV0Q29zdH0gTGVhZmxldHMsICR7ZC5mdW5kQ29zdH16bGB9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgICAgICAgZG9uZVxuICAgICAgICAgICAgICAgICAgICAgID8gYDxzcGFuIGNsYXNzPVwidGFnIHRhZy1yaXNrLWxvd1wiPlNpZ25lZDwvc3Bhbj5gXG4gICAgICAgICAgICAgICAgICAgICAgOiBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtcmF0aWZ5PVwiJHtkLmlkfVwiICR7Y2FuQWZmb3JkID8gJycgOiAnZGlzYWJsZWQnfT5SYXRpZnk8L2J1dHRvbj5gXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgYDtcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLm1vZGFsQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtY2F0XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmRlbWFuZEZpbHRlciA9IGJ0bi5kYXRhc2V0LmNhdCBhcyAnYWxsJyB8IERlbWFuZENhdGVnb3J5O1xuICAgICAgICB0aGlzLnJlbmRlckRlbWFuZEJvYXJkKGdhbWVTdG9yZS5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXJhdGlmeV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBOdW1iZXIoYnRuLmRhdGFzZXQucmF0aWZ5KTtcbiAgICAgICAgZ2FtZVN0b3JlLnJhdGlmeURlbWFuZChpZCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUHJpbnRpbmdQcmVzcyhzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxTdWJ0aXRsZS50ZXh0Q29udGVudCA9ICdXRVNUIFdPUktTSE9QIFx1MjAyMiBNSU1FT0dSQVBIIFJPT00nO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9ICdVbmRlcmdyb3VuZCBQcmludGluZyBQcmVzcyc7XG5cbiAgICB0aGlzLm1vZGFsQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiYm9hcmQtc3VtbWFyeVwiPlxuICAgICAgICA8ZGl2PjxzdHJvbmc+SW5rICZhbXA7IFBhcGVyIENyYXRlczo8L3N0cm9uZz4gJHtzbmFwLmlua30gJmJ1bGw7IDxzdHJvbmc+UHJpbnRlZCBMZWFmbGV0czo8L3N0cm9uZz4gJHtzbmFwLmxlYWZsZXRzfSAmYnVsbDsgPHN0cm9uZz5Ub3RhbCBQcmludGVkOjwvc3Ryb25nPiAke3NuYXAuc3RhdHMubGVhZmxldHNQcmludGVkfTwvZGl2PlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1nb2xkXCIgaWQ9XCJidG4tZ28tc211Z2dsZVwiPk9wZW4gU211Z2dsaW5nIE1hcCAmcmFycjs8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNhcmRzLXJvd1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGgzPlByaW50IFN0cmlrZSBCdWxsZXRpbjwvaDM+XG4gICAgICAgICAgICA8cD5IYW5kLWNyYW5rIGEgcXVpY2sgc3RhY2sgb2YgbmV3c3ByaW50IGxlYWZsZXRzIGZvciBzaGlweWFyZCBjcmV3cyBhbmQgZ2F0ZSB2aXNpdG9ycy48L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGEtdGFnc1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWdcIj5Db3N0OiAxIEluazwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnIHRhZy1yaXNrLWxvd1wiPisyIExlYWZsZXRzPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWcgdGFnLXJpc2stbG93XCI+KzMlIFNvbGlkYXJpdHk8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRhZyB0YWctcmlzay1tZWRcIj4rMiBQcm92b2NhdGlvbjwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tcHJpbnQtMVwiICR7c25hcC5pbmsgPj0gMSA/ICcnIDogJ2Rpc2FibGVkJ30+UHJpbnQgQmF0Y2ggKDEgSW5rKTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxoMz5OaWdodC1TaGlmdCBCcm9hZHNoZWV0IFJ1bjwvaDM+XG4gICAgICAgICAgICA8cD5SdW4gdGhlIG1pbWVvZ3JhcGggdGhyb3VnaCB0aGUgbmlnaHQgdG8gZmxvb2QgY29hc3RhbCBmYWN0b3JpZXMgd2l0aCAyMS1EZW1hbmQgc2hlZXRzLjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0YS10YWdzXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRhZ1wiPkNvc3Q6IDMgSW5rPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWcgdGFnLXJpc2stbG93XCI+KzYgTGVhZmxldHM8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRhZyB0YWctcmlzay1sb3dcIj4rOSUgU29saWRhcml0eTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnIHRhZy1yaXNrLW1lZFwiPis1IFByb3ZvY2F0aW9uPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1wcmludC0zXCIgJHtzbmFwLmluayA+PSAzID8gJycgOiAnZGlzYWJsZWQnfT5OaWdodCBSdW4gKDMgSW5rKTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLm1vZGFsQm9keS5xdWVyeVNlbGVjdG9yKCcjYnRuLXByaW50LTEnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBnYW1lU3RvcmUucHJpbnRMZWFmbGV0cygxKSk7XG4gICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvcignI2J0bi1wcmludC0zJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZ2FtZVN0b3JlLnByaW50TGVhZmxldHMoMykpO1xuICAgIHRoaXMubW9kYWxCb2R5LnF1ZXJ5U2VsZWN0b3IoJyNidG4tZ28tc211Z2dsZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGdhbWVTdG9yZS5vcGVuTW9kYWwoJ2RvY2snKSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNtdWdnbGVEb2NrKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgZXJhRGVmID0gZ2FtZVN0b3JlLmdldEVyYURlZihzbmFwLmVyYSk7XG4gICAgdGhpcy5tb2RhbFN1YnRpdGxlLnRleHRDb250ZW50ID0gJ1NPVVRILVdFU1QgSEFSQk9SIFx1MjAyMiBISURERU4gQ0FSR08gUk9VVEVTJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSAnU211Z2dsZSBJbmsgUGFzdCBSb2FkYmxvY2tzJztcblxuICAgIHRoaXMubW9kYWxCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzbXVnZ2xlLW1hcFwiPlxuICAgICAgICA8c3ZnIHZpZXdCb3g9XCIwIDAgNTAwIDEzMFwiIGFyaWEtbGFiZWw9XCJCYWx0aWMgY2FyZ28gc211Z2dsaW5nIHJvdXRlc1wiPlxuICAgICAgICAgIDxyZWN0IHg9XCIwXCIgeT1cIjBcIiB3aWR0aD1cIjUwMFwiIGhlaWdodD1cIjEzMFwiIGZpbGw9XCIjMjMzMDNiXCIgLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTSAwIDkyIFEgMTYwIDExNiAzMjAgOTYgVCA1MDAgMTA1IEwgNTAwIDEzMCBMIDAgMTMwIFpcIiBmaWxsPVwiIzFiM2E0YlwiIC8+XG4gICAgICAgICAgJHtTTVVHR0xFX1JPVVRFUy5tYXAoXG4gICAgICAgICAgICAocikgPT5cbiAgICAgICAgICAgICAgYDxwYXRoIGQ9XCIke3Iuc3ZnUGF0aH1cIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiR7ci5jb2xvcn1cIiBzdHJva2Utd2lkdGg9XCI0XCIgc3Ryb2tlLWRhc2hhcnJheT1cIjcgNVwiIC8+YCxcbiAgICAgICAgICApLmpvaW4oJycpfVxuICAgICAgICAgIDwhLS0gUm9hZGJsb2NrIGljb25zIC0tPlxuICAgICAgICAgIDxjaXJjbGUgY3g9XCIyNDVcIiBjeT1cIjg2XCIgcj1cIjZcIiBmaWxsPVwiI2I4MjkyNVwiIHN0cm9rZT1cIiNmZmZcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiAvPlxuICAgICAgICAgIDxjaXJjbGUgY3g9XCIyNjVcIiBjeT1cIjQ0XCIgcj1cIjdcIiBmaWxsPVwiI2I4MjkyNVwiIHN0cm9rZT1cIiNmZmZcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiAvPlxuICAgICAgICAgIDxjaXJjbGUgY3g9XCIyOTBcIiBjeT1cIjI4XCIgcj1cIjhcIiBmaWxsPVwiI2I4MjkyNVwiIHN0cm9rZT1cIiNmZmZcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiAvPlxuICAgICAgICAgIDx0ZXh0IHg9XCIxNlwiIHk9XCIxOFwiIGZpbGw9XCIjZWZlNmQ1XCIgZm9udC1mYW1pbHk9XCJTcGFjZU1vbm9cIiBmb250LXNpemU9XCIxMFwiPkdEWU5JQSBERVBPVDwvdGV4dD5cbiAgICAgICAgICA8dGV4dCB4PVwiNDA1XCIgeT1cIjE4XCIgZmlsbD1cIiNkZmE2MjhcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ub1wiIGZvbnQtc2l6ZT1cIjEwXCI+U0hJUFlBUkQgRE9DSzwvdGV4dD5cbiAgICAgICAgICA8dGV4dCB4PVwiMjE1XCIgeT1cIjEyMlwiIGZpbGw9XCIjZjZjZGNhXCIgZm9udC1mYW1pbHk9XCJTcGFjZU1vbm9cIiBmb250LXNpemU9XCIxMFwiPlx1MjVDRiBQT0xJQ0UgUk9BREJMT0NLUyAoJHtzbmFwLmVyYU5hbWUudG9VcHBlckNhc2UoKX0pPC90ZXh0PlxuICAgICAgICA8L3N2Zz5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNhcmRzLXJvd1wiPlxuICAgICAgICAke1NNVUdHTEVfUk9VVEVTLm1hcCgocikgPT4ge1xuICAgICAgICAgIGNvbnN0IHRvdGFsUmlzayA9IE1hdGgubWluKDgyLCByLmJhc2VSaXNrUGN0ICsgZXJhRGVmLnNtdWdnbGVSaXNrQm9udXMpO1xuICAgICAgICAgIGNvbnN0IHJpc2tDbGFzcyA9IHRvdGFsUmlzayA8PSAyMCA/ICd0YWctcmlzay1sb3cnIDogdG90YWxSaXNrIDw9IDM4ID8gJ3RhZy1yaXNrLW1lZCcgOiAndGFnLXJpc2staGlnaCc7XG4gICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tY2FyZFwiPlxuICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgIDxoMz4ke3IubmFtZX08L2gzPlxuICAgICAgICAgICAgICAgIDxwPiR7ci5zdWJ0aXRsZX08L3A+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0YS10YWdzXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWdcIj5Db3N0OiAke3IuZnVuZENvc3R9emw8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWcgdGFnLXJpc2stbG93XCI+KyR7ci5pbmtNaW59XHUyMDEzJHtyLmlua01heH0gSW5rPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnICR7cmlza0NsYXNzfVwiPiR7dG90YWxSaXNrfSUgUm9hZGJsb2NrIFJpc2s8L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1nb2xkXCIgZGF0YS1yb3V0ZT1cIiR7ci5pZH1cIiAke3NuYXAuZnVuZHMgPj0gci5mdW5kQ29zdCA/ICcnIDogJ2Rpc2FibGVkJ30+RGlzcGF0Y2ggQ2FyZ288L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIGA7XG4gICAgICAgIH0pLmpvaW4oJycpfVxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMubW9kYWxCb2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1yb3V0ZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3Qgcm91dGVJZCA9IGJ0bi5kYXRhc2V0LnJvdXRlITtcbiAgICAgICAgZ2FtZVN0b3JlLnJ1blNtdWdnbGVSb3V0ZShyb3V0ZUlkKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYXRlVmV0dGluZyhzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxTdWJ0aXRsZS50ZXh0Q29udGVudCA9ICdTSElQWUFSRCBHQVRFICMyIFx1MjAyMiBTRUNVUklUWSAmIFNPTElEQVJJVFkgREVTSyc7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gJ1ZldCBBcnJpdmluZyBWaXNpdG9ycyc7XG5cbiAgICBjb25zdCB2ID0gc25hcC5hY3RpdmVWaXNpdG9yO1xuICAgIGlmICghdikge1xuICAgICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1ib3hcIj5cbiAgICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowO2ZvbnQtc2l6ZToxNnB4O1wiPjxzdHJvbmc+Tm8gdmlzaXRvciBpcyBjdXJyZW50bHkgd2FpdGluZyBhdCBHYXRlICMyLjwvc3Ryb25nPjwvcD5cbiAgICAgICAgICA8cCBzdHlsZT1cIm1hcmdpbjowO2NvbG9yOnZhcigtLWluay1tdXRlZCk7XCI+QWxsaWVkIHdvcmtlcnMsIHN0dWRlbnRzLCBhbmQgb2NjYXNpb25hbCBzdGF0ZSBpbmZvcm1hbnRzIGFycml2ZSBwZXJpb2RpY2FsbHkuIFdhdGNoIGZvciB0aGUgcmVkIGFsZXJ0IGJhZGdlIG9uIEdhdGUgIzIgYW5kIHZldCB0aGVpciBjbHVlcyBjYXJlZnVsbHkgYmVmb3JlIHNoYXJpbmcgc2VjcmV0IGxlYWZsZXRzITwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHZpc2libGVDbHVlcyA9IHYucmV2ZWFsZWRFeHRyYUNsdWUgPyB2LmNsdWVzIDogdi5jbHVlcy5zbGljZSgwLCAyKTtcblxuICAgIHRoaXMubW9kYWxCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLWJveFwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZW1hbmQtbnVtXCI+VklTSVRPUiBBVCBHQVRFICMyPC9kaXY+XG4gICAgICAgICAgPGgzIHN0eWxlPVwibWFyZ2luOjJweCAwO2ZvbnQtc2l6ZToyMHB4O1wiPiR7di5uYW1lfSAmbWRhc2g7ICR7di5jbGFpbWVkUm9sZX08L2gzPlxuICAgICAgICAgIDxwIHN0eWxlPVwibWFyZ2luOjRweCAwIDA7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj4ke3Yuc3VtbWFyeX08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxzdHJvbmc+QmFja2dyb3VuZCBPYnNlcnZhdGlvbnM6PC9zdHJvbmc+XG4gICAgICAgICAgPHVsIGNsYXNzPVwiY2x1ZS1saXN0XCI+XG4gICAgICAgICAgICAke3Zpc2libGVDbHVlcy5tYXAoKGMpID0+IGA8bGk+JHtjfTwvbGk+YCkuam9pbignJyl9XG4gICAgICAgICAgPC91bD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuXCIgaWQ9XCJidG4tYXNrLWNsdWVcIiAke3YucmV2ZWFsZWRFeHRyYUNsdWUgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgJHt2LnJldmVhbGVkRXh0cmFDbHVlID8gJ0ZvbGxvdy1VcCBBc2tlZCcgOiAnQXNrIEZvbGxvdy1VcCBRdWVzdGlvbid9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ3JlZW5cIiBpZD1cImJ0bi1zaGFyZS1sZWFmbGV0XCIgJHtzbmFwLmxlYWZsZXRzID49IDEgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgU2hhcmUgTGVhZmxldCAoMSBMZWFmbGV0KVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi10dXJuLWF3YXlcIj5cbiAgICAgICAgICAgIFR1cm4gQXdheSBQb2xpdGVseVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLm1vZGFsQm9keS5xdWVyeVNlbGVjdG9yKCcjYnRuLWFzay1jbHVlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZ2FtZVN0b3JlLnF1ZXN0aW9uVmlzaXRvcigpKTtcbiAgICB0aGlzLm1vZGFsQm9keS5xdWVyeVNlbGVjdG9yKCcjYnRuLXNoYXJlLWxlYWZsZXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBnYW1lU3RvcmUuZGVjaWRlVmlzaXRvcih0cnVlKSk7XG4gICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvcignI2J0bi10dXJuLWF3YXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBnYW1lU3RvcmUuZGVjaWRlVmlzaXRvcihmYWxzZSkpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDYW50ZWVuKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbFN1YnRpdGxlLnRleHRDb250ZW50ID0gJ0VBU1QgSEFMTCBcdTIwMjIgV09SS0VSIE1PUkFMRSAmIFNPTElEQVJJVFkgU1RBR0UnO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9ICdGYWN0b3J5IENhbnRlZW4gJiBGb3J1bXMnO1xuXG4gICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImJvYXJkLXN1bW1hcnlcIj5cbiAgICAgICAgPGRpdj48c3Ryb25nPlN0cmlrZSBGdW5kczo8L3N0cm9uZz4gJHtzbmFwLmZ1bmRzfXpsICZidWxsOyA8c3Ryb25nPkNpdmljIFNvbGlkYXJpdHk6PC9zdHJvbmc+ICR7c25hcC5zb2xpZGFyaXR5fSUgJmJ1bGw7IDxzdHJvbmc+UHJvdm9jYXRpb246PC9zdHJvbmc+ICR7c25hcC5wcm92b2NhdGlvbn0lPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkcy1yb3dcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxoMz5PcGVuIFdvcmtlciBGb3J1bTwvaDM+XG4gICAgICAgICAgICA8cD5HYXRoZXIgd2VsZGVycywgY3JhbmUgb3BlcmF0b3JzLCBhbmQgaW50ZWxsZWN0dWFscyBmb3IgY2FsbSBub252aW9sZW50IGRlYmF0ZVx1MjAxNGRlLWVzY2FsYXRpbmcgcnVtb3JzIGFuZCBsb3dlcmluZyB0ZW5zaW9uLjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0YS10YWdzXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRhZ1wiPkNvc3Q6IDI1emw8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRhZyB0YWctcmlzay1sb3dcIj4rNyUgU29saWRhcml0eTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnIHRhZy1yaXNrLWxvd1wiPi0xMCUgUHJvdm9jYXRpb248L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ3JlZW5cIiBpZD1cImJ0bi1mb3J1bVwiICR7c25hcC5mdW5kcyA+PSAyNSA/ICcnIDogJ2Rpc2FibGVkJ30+SG9zdCBPcGVuIEZvcnVtPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGgzPkFjb3VzdGljIFNvbGlkYXJpdHkgQ29uY2VydDwvaDM+XG4gICAgICAgICAgICA8cD5JbnZpdGUgc2hpcHlhcmQgYmFsbGFkZWVycyBhbmQgYWNvdXN0aWMgZ3VpdGFyaXN0cyBvbnRvIHRoZSB0aW1iZXIgc3RhZ2UgdG8gbGlmdCBjb2xsZWN0aXZlIG1vcmFsZSBhY3Jvc3MgdGhlIGhhcmJvci48L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGEtdGFnc1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWdcIj5Db3N0OiA0MHpsPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWcgdGFnLXJpc2stbG93XCI+KzE0JSBTb2xpZGFyaXR5PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0YWcgdGFnLXJpc2stbG93XCI+LTYlIFByb3ZvY2F0aW9uPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWdvbGRcIiBpZD1cImJ0bi1jb25jZXJ0XCIgJHtzbmFwLmZ1bmRzID49IDQwID8gJycgOiAnZGlzYWJsZWQnfT5Ib3N0IEFjb3VzdGljIENvbmNlcnQ8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvcignI2J0bi1mb3J1bScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGdhbWVTdG9yZS5ob3N0Q2FudGVlbkFjdGlvbignZm9ydW0nKSk7XG4gICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvcignI2J0bi1jb25jZXJ0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZ2FtZVN0b3JlLmhvc3RDYW50ZWVuQWN0aW9uKCdjb25jZXJ0JykpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSb3VuZFRhYmxlKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbFN1YnRpdGxlLnRleHRDb250ZW50ID0gJ1NQUklORyAxOTg5IFx1MjAyMiBOQVRJT05BTCBCQVJHQUlOSU5HIFNVTU1JVCc7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gYDE5ODkgUm91bmQgVGFibGUgVGFsa3MgKCR7c25hcC5yb3VuZFRhYmxlU3RhZ2V9LzMgQWNjb3JkcyBTaWduZWQpYDtcblxuICAgIHRoaXMubW9kYWxCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJib2FyZC1zdW1tYXJ5XCI+XG4gICAgICAgIDxkaXY+PHN0cm9uZz5CYXJnYWluaW5nIENoaXBzOjwvc3Ryb25nPiAke3NuYXAuYmFyZ2FpbmluZ0NoaXBzfSAmYnVsbDsgPHN0cm9uZz5SYXRpZmllZCBEZW1hbmRzOjwvc3Ryb25nPiAke3NuYXAucmF0aWZpZWREZW1hbmRJZHMubGVuZ3RofS8yMSAmYnVsbDsgPHN0cm9uZz5DaXZpYyBTb2xpZGFyaXR5Ojwvc3Ryb25nPiAke3NuYXAuc29saWRhcml0eX0lPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkcy1yb3dcIj5cbiAgICAgICAgJHtST1VORF9UQUJMRV9ST1VORFMubWFwKChyLCBpZHgpID0+IHtcbiAgICAgICAgICBjb25zdCBzaWduZWQgPSBpZHggPCBzbmFwLnJvdW5kVGFibGVTdGFnZTtcbiAgICAgICAgICBjb25zdCBpc0N1cnJlbnQgPSBpZHggPT09IHNuYXAucm91bmRUYWJsZVN0YWdlO1xuICAgICAgICAgIGNvbnN0IG1lZXRzQWxsID1cbiAgICAgICAgICAgIHNuYXAucmF0aWZpZWREZW1hbmRJZHMubGVuZ3RoID49IHIucmVxdWlyZWREZW1hbmRzICYmXG4gICAgICAgICAgICBzbmFwLnNvbGlkYXJpdHkgPj0gci5yZXF1aXJlZFNvbGlkYXJpdHkgJiZcbiAgICAgICAgICAgIHNuYXAuYmFyZ2FpbmluZ0NoaXBzID49IHIuY2hpcENvc3Q7XG4gICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tY2FyZFwiIHN0eWxlPVwiJHtzaWduZWQgPyAnYmFja2dyb3VuZDojZTJmMGU0OycgOiAnJ31cIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVtYW5kLW51bVwiPlJPVU5EICR7ci5pZH0gJHtzaWduZWQgPyAnXHUyNzEzIFNJR05FRCcgOiAnJ308L2Rpdj5cbiAgICAgICAgICAgICAgICA8aDM+JHtyLnRvcGljfTwvaDM+XG4gICAgICAgICAgICAgICAgPHA+JHtyLmRlc2NyaXB0aW9ufTwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRhLXRhZ3NcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRhZ1wiPiR7ci5yZXF1aXJlZERlbWFuZHN9KyBEZW1hbmRzPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnXCI+JHtyLnJlcXVpcmVkU29saWRhcml0eX0lKyBTb2xpZGFyaXR5PC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnXCI+JHtyLmNoaXBDb3N0fSBDaGlwczwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICAgc2lnbmVkXG4gICAgICAgICAgICAgICAgICA/IGA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1ncmVlblwiIGRpc2FibGVkPkFjY29yZCBTaWduZWQ8L2J1dHRvbj5gXG4gICAgICAgICAgICAgICAgICA6IGlzQ3VycmVudFxuICAgICAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiYnRuLXNpZ24tYWNjb3JkXCIgJHttZWV0c0FsbCA/ICcnIDogJ2Rpc2FibGVkJ30+U2lnbiBOb252aW9sZW50IEFjY29yZDwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgICAgIDogYDxidXR0b24gY2xhc3M9XCJidG5cIiBkaXNhYmxlZD5Mb2NrZWQgKFNpZ24gUHJldmlvdXMpPC9idXR0b24+YFxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgO1xuICAgICAgICB9KS5qb2luKCcnKX1cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLm1vZGFsQm9keS5xdWVyeVNlbGVjdG9yKCcjYnRuLXNpZ24tYWNjb3JkJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZVN0b3JlLmJhcmdhaW5Sb3VuZFRhYmxlKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckhpc3RvcmljYWxFdmVudChzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGV2dCA9IHNuYXAucGVuZGluZ0V2ZW50O1xuICAgIGlmICghZXZ0KSByZXR1cm47XG4gICAgdGhpcy5tb2RhbFN1YnRpdGxlLnRleHRDb250ZW50ID0gYFNISVBZQVJEIERJU1BBVENIIFx1MjAyMiAke3NuYXAuZGF0ZUxhYmVsfWA7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gZXZ0LmhlYWRsaW5lO1xuXG4gICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgPHAgc3R5bGU9XCJtYXJnaW46MDtmb250LXNpemU6MTZweDtsaW5lLWhlaWdodDoxLjQ1O1wiPiR7ZXZ0LmJvZHl9PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cImNhcmRzLXJvd1wiPlxuICAgICAgICAke2V2dC5jaG9pY2VzXG4gICAgICAgICAgLm1hcChcbiAgICAgICAgICAgIChjLCBpZHgpID0+IGBcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tY2FyZFwiPlxuICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgIDxoMz4ke2MubGFiZWx9PC9oMz5cbiAgICAgICAgICAgICAgICA8cD4ke2MuZGV0YWlsfTwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBkYXRhLWV2dC1jaG9pY2U9XCIke2lkeH1cIj5DaG9vc2UgUG9saWN5PC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgLFxuICAgICAgICAgIClcbiAgICAgICAgICAuam9pbignJyl9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5tb2RhbEJvZHkucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWV2dC1jaG9pY2VdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihidG4uZGF0YXNldC5ldnRDaG9pY2UpIGFzIDAgfCAxO1xuICAgICAgICBnYW1lU3RvcmUucmVzb2x2ZUhpc3RvcmljYWxFdmVudChpZHgpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckhlbHBNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsU3VidGl0bGUudGV4dENvbnRlbnQgPSAnTkVHT1RJQVRPUiBIQU5EQk9PSyAoMTk4MFx1MjAxMzE5ODkpJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSAnSG93IHRvIFBsYXkgU29saWRhcml0eSBTaGlweWFyZCAxOTgwJztcblxuICAgIHRoaXMubW9kYWxCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkcy1yb3dcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGgzPjEuIE1vdmUgJmFtcDsgSW50ZXJhY3Q8L2gzPlxuICAgICAgICAgIDxwPlVzZSA8c3Ryb25nPldBU0QgLyBBcnJvdyBLZXlzPC9zdHJvbmc+ICsgPHN0cm9uZz5FPC9zdHJvbmc+LCBjbGljay90YXAgYW55d2hlcmUgaW4gdGhlIGNvdXJ0eWFyZCB0byB3YWxrLCBvciB0YXAgYW55IGJvdHRvbSBzdGF0aW9uIGJ1dHRvbiB0byB3YWxrIHN0cmFpZ2h0IHRoZXJlLjwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tY2FyZFwiPlxuICAgICAgICAgIDxoMz4yLiBTbXVnZ2xlIEluayAmYW1wOyBQcmludDwvaDM+XG4gICAgICAgICAgPHA+RGlzcGF0Y2ggaGlkZGVuIGNhcmdvIGF0IHRoZSA8c3Ryb25nPkhhcmJvciBEb2NrPC9zdHJvbmc+IHRvIGdldCBJbmsgcGFzdCByb2FkYmxvY2tzLiBVc2UgdGhlIDxzdHJvbmc+VW5kZXJncm91bmQgUHJlc3M8L3N0cm9uZz4gdG8gcHJpbnQgTGVhZmxldHMgJmFtcDsgYm9vc3QgU29saWRhcml0eS48L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8aDM+My4gVmV0IEdhdGUgIzIgVmlzaXRvcnM8L2gzPlxuICAgICAgICAgIDxwPldoZW4gYSByZWQgYWxlcnQgYXBwZWFycyBvbiA8c3Ryb25nPkdhdGUgIzI8L3N0cm9uZz4sIGluc3BlY3QgdGhlIHZpc2l0b3IncyBjbHVlcyBhbmQgYXNrIGEgZm9sbG93LXVwIHF1ZXN0aW9uLiBTaGFyZSBsZWFmbGV0cyB3aXRoIGdlbnVpbmUgYWxsaWVzOyB0dXJuIGF3YXkgaW5mb3JtYW50cyE8L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8aDM+NC4gMjEgRGVtYW5kcyAmYW1wOyAxOTg5IFdpbjwvaDM+XG4gICAgICAgICAgPHA+UmF0aWZ5IGRlbWFuZHMgb24gdGhlIDxzdHJvbmc+UGx5d29vZCBCb2FyZDwvc3Ryb25nPiBmb3IgQmFyZ2FpbmluZyBDaGlwcy4gS2VlcCA8c3Ryb25nPlByb3ZvY2F0aW9uICZsdDsgMTAwJTwvc3Ryb25nPiB2aWEgQ2FudGVlbiBGb3J1bXMsIHRoZW4gc2lnbiBhbGwgMyA8c3Ryb25nPjE5ODkgUm91bmQgVGFibGUgQWNjb3Jkczwvc3Ryb25nPiE8L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kaW5nKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgZW5kID0gc25hcC5lbmRpbmchO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLWtpY2tlcicpIGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IGVuZC52aWN0b3J5XG4gICAgICA/ICdKVU5FIDE5ODkgXHUyMDIyIFBFQUNFRlVMIERFTU9DUkFUSUMgUkVGT1JNJ1xuICAgICAgOiBgU0hJUFlBUkQgQVJDSElWRSBcdTIwMjIgJHtzbmFwLmRhdGVMYWJlbH1gO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLXRpdGxlJykgYXMgSFRNTEVsZW1lbnQpLnRleHRDb250ZW50ID0gZW5kLnRpdGxlO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLXN1bW1hcnknKSBhcyBIVE1MRWxlbWVudCkudGV4dENvbnRlbnQgPSBlbmQuc3VtbWFyeTtcblxuICAgIGNvbnN0IHN0YXRzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLXN0YXRzJykgYXMgSFRNTEVsZW1lbnQ7XG4gICAgc3RhdHNFbC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyXCI+PHN0cm9uZz5EZW1hbmRzIFJhdGlmaWVkPC9zdHJvbmc+JHtzbmFwLnJhdGlmaWVkRGVtYW5kSWRzLmxlbmd0aH0gLyAyMSBvbiBQbHl3b29kIEJvYXJkPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyXCI+PHN0cm9uZz5DaXZpYyBTb2xpZGFyaXR5PC9zdHJvbmc+JHtzbmFwLnNvbGlkYXJpdHl9JSAmYnVsbDsgU2NvcmU6ICR7c25hcC5zY29yZX08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXJcIj48c3Ryb25nPlVuZGVyZ3JvdW5kIFJlY29yZDwvc3Ryb25nPiR7c25hcC5zdGF0cy5sZWFmbGV0c1ByaW50ZWR9IExlYWZsZXRzICZidWxsOyAke3NuYXAuc3RhdHMuaW5mb3JtYW50c1JlamVjdGVkfSBJbmZvcm1hbnRzIEJsb2NrZWQ8L2Rpdj5cbiAgICBgO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ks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QUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsT0FBTztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsT0FBTztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsT0FBTztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsT0FBTztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsT0FBTztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGFBQWE7QUFBQSxNQUNiLGtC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
