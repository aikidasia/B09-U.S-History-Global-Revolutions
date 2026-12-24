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

  // ../tmp/pf-build-phaser-shim-wYpRDO/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-wYpRDO/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/DeskScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/cases.ts
  var GRADUATE_CASE_IDS = ["gaines", "sweatt", "mclaurin"];
  var LEGAL_CASES = {
    plessy: {
      id: "plessy",
      stepLabel: "Entrenched Hurdle \u2022 1896",
      shortName: "Plessy v. Ferguson",
      fullName: "Plessy v. Ferguson (1896)",
      year: 1896,
      hurdleLabel: "\u201CSeparate but Equal\u201D Doctrine",
      context: "In 1896, the Supreme Court upheld Louisiana\u2019s segregation law in a 7\u20131 decision, ruling that racially separate facilities did not violate the Fourteenth Amendment so long as they were nominally \u201Cequal.\u201D For decades, states used Plessy to defend segregated schools across the nation.",
      precedentRule: "Must be dismantled step by step through graduate-school precedents before bringing Brown.",
      justiceWeight: 0,
      requiredSelections: 0,
      isHurdleOnly: true,
      arguments: [],
      victorySummary: "",
      historicalImpact: "Justice John Marshall Harlan\u2019s lone dissent declared: \u201COur Constitution is color-blind.\u201D Thurgood Marshall\u2019s NAACP Legal Defense team set out to make that dissent the law of the land."
    },
    gaines: {
      id: "gaines",
      stepLabel: "Step I \u2022 1938",
      shortName: "Gaines v. Canada",
      fullName: "Missouri ex rel. Gaines v. Canada (1938)",
      year: 1938,
      hurdleLabel: "Out-of-State Tuition Loophole",
      context: "Lloyd Gaines, a qualified Black graduate, was denied admission to the University of Missouri Law School solely because of his race. Missouri argued it satisfied Plessy by offering to pay his tuition at a law school in a neighboring state.",
      precedentRule: "States must provide equal legal education within their own borders.",
      justiceWeight: 1,
      requiredSelections: 2,
      arguments: [
        {
          id: "gaines_equal_protection",
          tag: "14th Amendment",
          title: "In-State Constitutional Duty",
          description: "Under the Fourteenth Amendment, Missouri\u2019s duty to provide equal protection applies inside its own borders and cannot be exported to neighboring states.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "gaines_personal_right",
          tag: "Equal Protection",
          title: "Individual Right to Equal Access",
          description: "If a state provides a law school for white residents, it must furnish a substantially equal law school for Black residents within the state\u2014or admit them.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "gaines_stipend_audit",
          tag: "Funding Proposal",
          title: "Increase Out-of-State Stipends",
          description: "Accept Missouri\u2019s out-of-state tuition voucher program if the legislature adds travel and housing allowances.",
          isDecisive: false,
          objectionNote: "Accepting higher out-of-state stipends leaves Missouri\u2019s segregation loophole intact instead of enforcing equal rights within the state."
        },
        {
          id: "gaines_immediate_k12",
          tag: "Premature Leap",
          title: "Demand Immediate K-12 Overturn",
          description: "Bypass graduate-school facts and ask the 1938 Court to immediately strike down Plessy in every elementary school nationwide.",
          isDecisive: false,
          objectionNote: "The 1938 Court rejected sweeping challenges to Plessy without incremental legal groundwork in higher education."
        }
      ],
      victorySummary: "The Supreme Court ruled 6\u20132 for Lloyd Gaines, holding that Missouri could not outsource its Fourteenth Amendment obligations to neighboring states.",
      historicalImpact: "Precedent Link Forged (+1 Justice): Forced states to confront the untenable cost of duplicating graduate schools, opening the first crack in Plessy."
    },
    sweatt: {
      id: "sweatt",
      stepLabel: "Step II \u2022 1950",
      shortName: "Sweatt v. Painter",
      fullName: "Sweatt v. Painter (1950)",
      year: 1950,
      hurdleLabel: "Hasty \u201CSeparate\u201D Law School",
      context: "When Heman Sweatt applied to the University of Texas Law School, Texas hastily created a tiny separate law school for Black students in rented basement rooms and claimed it satisfied Plessy\u2019s \u201Cseparate but equal\u201D test.",
      precedentRule: "Intangible factors make separate professional schools inherently unequal.",
      justiceWeight: 2,
      requiredSelections: 2,
      arguments: [
        {
          id: "sweatt_intangibles",
          tag: "Intangible Equality",
          title: "Reputation, Faculty & Alumni Network",
          description: "Equal legal education depends on intangible qualities\u2014faculty prestige, library depth, traditions, and alumni influence\u2014that a makeshift segregated school cannot replicate.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "sweatt_community",
          tag: "Legal Community",
          title: "Exclusion from the Legal Profession",
          description: "A law school cannot operate in an academic vacuum; isolating Sweatt from 85% of Texas\u2019s future lawyers and judges denies him equal legal training.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "sweatt_brick_mortar",
          tag: "Physical Parity",
          title: "Demand Matching Buildings Only",
          description: "Limit the claim to physical square footage, textbooks, and classroom desks at the separate Texas law school.",
          isDecisive: false,
          objectionNote: "Focusing only on bricks and mortar invites states to fund separate buildings while keeping segregation legally insulated."
        },
        {
          id: "sweatt_tuition_refund",
          tag: "Tax Remedy",
          title: "Petition for State Tax Rebates",
          description: "Request state tax refunds for Black taxpayers rather than seeking Sweatt\u2019s admission to the University of Texas.",
          isDecisive: false,
          objectionNote: "Financial rebates do not dismantle segregated admissions or establish a constitutional precedent on intangible equality."
        }
      ],
      victorySummary: "In a unanimous 9\u20130 opinion, the Supreme Court ordered Heman Sweatt admitted to the University of Texas Law School, recognizing that intangible factors define true equality.",
      historicalImpact: "Precedent Link Forged (+2 Justices): Proved that \u201Cseparate\u201D facilities fail the Fourteenth Amendment even when states promise physical funding."
    },
    mclaurin: {
      id: "mclaurin",
      stepLabel: "Step III \u2022 1950",
      shortName: "McLaurin v. Oklahoma",
      fullName: "McLaurin v. Oklahoma State Regents (1950)",
      year: 1950,
      hurdleLabel: "In-School Academic Isolation",
      context: "Admitted to the University of Oklahoma\u2019s doctoral program under court order, George McLaurin was forced to sit in an alcove outside the classroom, at a roped-off library desk, and at a separate cafeteria table.",
      precedentRule: "State-enforced separation impairs learning and imposes unconstitutional stigma.",
      justiceWeight: 2,
      requiredSelections: 2,
      arguments: [
        {
          id: "mclaurin_exchange",
          tag: "Academic Isolation",
          title: "Impaired Scholarly Exchange",
          description: "Forcing McLaurin into hallway alcoves and separate tables handicaps his ability to study, engage in discussion, and exchange ideas with fellow scholars.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "mclaurin_stigma",
          tag: "14th Amendment",
          title: "State-Sanctioned Badge of Inferiority",
          description: "Even inside the same building, state-mandated segregation marks a student as inferior, violating the Equal Protection Clause.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "mclaurin_furniture",
          tag: "Facility Upgrade",
          title: "Improve Alcove Seating & Lighting",
          description: "Ask the Regents to equip McLaurin\u2019s hallway alcove with an identical desk, lamp, and clearer sightline to the chalkboard.",
          isDecisive: false,
          objectionNote: "Upgrading the segregated alcove misses the core constitutional injury: forced separation itself impairs education."
        },
        {
          id: "mclaurin_remote",
          tag: "Administrative Compromise",
          title: "Complete Degree by Mail",
          description: "Offer to finish doctoral seminars via written correspondence to avoid campus conflict.",
          isDecisive: false,
          objectionNote: "Correspondence courses sever McLaurin from the classroom dialogue central to graduate study."
        }
      ],
      victorySummary: "Decided the same day as Sweatt, the Court ruled 9\u20130 that Oklahoma\u2019s in-school restrictions unconstitutionally impaired McLaurin\u2019s right to an equal education.",
      historicalImpact: "Precedent Link Forged (+2 Justices): Established that separation itself\u2014even with shared buildings and professors\u2014causes tangible educational harm."
    },
    brown: {
      id: "brown",
      stepLabel: "Consolidated Finale \u2022 1954",
      shortName: "Brown v. Board",
      fullName: "Brown v. Board of Education (1954)",
      year: 1954,
      hurdleLabel: "Overturning Plessy in K-12 Schools",
      context: "Consolidating five cases from Kansas, South Carolina, Virginia, Delaware, and D.C., Thurgood Marshall\u2019s NAACP team brings the decisive challenge to segregated K-12 public schools before Chief Justice Earl Warren\u2019s Court.",
      precedentRule: "Separate educational facilities are inherently unequal under the 14th Amendment.",
      justiceWeight: 4,
      requiredSelections: 3,
      isFinale: true,
      arguments: [
        {
          id: "brown_doll_test",
          tag: "Sociological Evidence",
          title: "Clark Doll Test Psychological Study",
          description: "Present Drs. Kenneth and Mamie Clark\u2019s Doll Test findings proving segregated schooling inflicts measurable psychological harm and feelings of inferiority on young children.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "brown_inherently_unequal",
          tag: "14th Amendment",
          title: "Separate Is Inherently Unequal",
          description: "Bridge social science with the Equal Protection Clause: state-mandated segregation in public education is inherently unequal, regardless of budgets or buildings.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "brown_graduate_chain",
          tag: "Precedent Bridge",
          title: "Extend Graduate Intangible-Harm Rulings to K-12",
          description: "Argue that the intangible-equality and academic-isolation principles established in graduate school apply with even greater force to impressionable K-12 children.",
          isDecisive: true,
          objectionNote: ""
        },
        {
          id: "brown_equalize_funding",
          tag: "Gradualism Trap",
          title: "Equalize Budgets Under Plessy",
          description: "Leave Plessy standing and ask the Court to order equal funding for segregated Black and white elementary schools over a decade.",
          isDecisive: false,
          objectionNote: "Merely equalizing budgets preserves \u201Cseparate but equal\u201D instead of striking down segregation itself."
        },
        {
          id: "brown_state_discretion",
          tag: "States\u2019 Rights",
          title: "Defer to Local School Boards",
          description: "Allow each state legislature to evaluate whether local school segregation causes educational harm.",
          isDecisive: false,
          objectionNote: "Deferring to state segregation laws surrenders the Fourteenth Amendment\u2019s nationwide guarantee of equal protection."
        }
      ],
      victorySummary: "On May 17, 1954, Chief Justice Earl Warren delivered a unanimous 9\u20130 opinion declaring that \u201Cin the field of public education the doctrine of \u2018separate but equal\u2019 has no place.\u201D",
      historicalImpact: "By methodically winning Gaines, Sweatt, and McLaurin before bringing Brown with sociological Doll Test evidence, Thurgood Marshall\u2019s team achieved the historic 9\u20130 unanimity needed to overturn Plessy in public schools."
    }
  };
  var CASE_ORDER = ["plessy", "gaines", "sweatt", "mclaurin", "brown"];
  function computePrecedentJusticeBonus(wonPrecedents) {
    let bonus = 0;
    for (const id of GRADUATE_CASE_IDS) {
      if (wonPrecedents.includes(id)) {
        bonus += LEGAL_CASES[id].justiceWeight;
      }
    }
    return bonus;
  }
  function computeProjectedUnanimity(wonPrecedents) {
    return Math.min(9, 4 + computePrecedentJusticeBonus(wonPrecedents));
  }

  // src/scenes/DeskScene.ts
  var DeskScene = class extends import_phaser.default.Scene {
    bridge;
    bg;
    propGavel;
    propScales;
    propBriefs;
    linkGraphics;
    pulseGraphics;
    bypassLabel;
    nodes = /* @__PURE__ */ new Map();
    dustMotes = [];
    focusedIndex = 1;
    // Defaults to Gaines (index 1)
    elapsed = 0;
    hoveredId = null;
    gamepadCooldown = 0;
    resizeHandler;
    constructor() {
      super({ key: "DeskScene" });
    }
    setBridge(bridge) {
      this.bridge = bridge;
    }
    preload() {
      this.load.image("desk_bg", "assets/backgrounds/desk_bg.png");
      this.load.image("law_volume", "assets/sprites/law_volume.png");
      this.load.image("law_volume_brown", "assets/sprites/law_volume_brown.png");
      this.load.image("law_volume_plessy", "assets/sprites/law_volume_plessy.png");
      this.load.image("gavel", "assets/sprites/gavel.png");
      this.load.image("scales_justice", "assets/sprites/scales_justice.png");
      this.load.image("brief_stack", "assets/sprites/brief_stack.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
    }
    create() {
      this.nodes.clear();
      this.dustMotes = [];
      this.elapsed = 0;
      this.hoveredId = null;
      this.focusedIndex = 1;
      this.bg = this.add.image(0, 0, "desk_bg").setOrigin(0.5);
      this.propScales = this.add.image(0, 0, "scales_justice").setOrigin(0.5).setAlpha(0.92);
      this.propGavel = this.add.image(0, 0, "gavel").setOrigin(0.5).setAlpha(0.94);
      this.propBriefs = this.add.image(0, 0, "brief_stack").setOrigin(0.5).setAlpha(0.92);
      this.linkGraphics = this.add.graphics();
      this.pulseGraphics = this.add.graphics();
      this.bypassLabel = this.add.text(0, 0, "DIRECT K-12 CHALLENGE (RISKS FRACTURED RULING)", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f2b880",
        backgroundColor: "rgba(42, 16, 12, 0.84)",
        padding: { left: 8, right: 8, top: 3, bottom: 3 }
      }).setOrigin(0.5).setDepth(5);
      for (const id of CASE_ORDER) {
        this.createCaseNode(id);
      }
      for (let i = 0; i < 22; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(60, Math.max(200, this.scale.width - 60)),
          import_phaser.default.Math.Between(60, Math.max(200, this.scale.height - 60)),
          import_phaser.default.Math.FloatBetween(1.2, 2.8),
          16242827,
          0.22
        ).setDepth(20);
        this.dustMotes.push({
          sprite: mote,
          vx: import_phaser.default.Math.FloatBetween(-6, 6),
          vy: import_phaser.default.Math.FloatBetween(-5, -1.5),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2),
          baseAlpha: import_phaser.default.Math.FloatBetween(0.12, 0.34)
        });
      }
      this.input.keyboard?.on("keydown-LEFT", () => this.shiftFocus(-1));
      this.input.keyboard?.on("keydown-A", () => this.shiftFocus(-1));
      this.input.keyboard?.on("keydown-RIGHT", () => this.shiftFocus(1));
      this.input.keyboard?.on("keydown-D", () => this.shiftFocus(1));
      this.input.keyboard?.on("keydown-ENTER", () => this.activateFocused());
      this.input.keyboard?.on("keydown-SPACE", () => this.activateFocused());
      this.layoutScene(this.scale.width, this.scale.height);
      this.refreshVisualStates();
      this.resizeHandler = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
        this.refreshVisualStates();
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
      this.bridge?.onSceneReady();
    }
    createCaseNode(id) {
      const def = LEGAL_CASES[id];
      const container = this.add.container(0, 0).setDepth(10);
      const glowRing = this.add.graphics();
      container.add(glowRing);
      const texKey = id === "brown" ? "law_volume_brown" : id === "plessy" ? "law_volume_plessy" : "law_volume";
      const volume = this.add.image(0, -14, texKey).setOrigin(0.5);
      container.add(volume);
      const seal = this.add.image(24, 14, "wax_seal").setOrigin(0.5).setScale(0.24).setVisible(false);
      container.add(seal);
      const plateBg = this.add.graphics();
      container.add(plateBg);
      const titleText = this.add.text(0, 56, def.shortName, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#f6edd9",
        align: "center"
      }).setOrigin(0.5);
      container.add(titleText);
      const yearText = this.add.text(0, 74, `${def.year}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#e5be67",
        align: "center"
      }).setOrigin(0.5);
      container.add(yearText);
      const statusText = this.add.text(0, -76, def.stepLabel.split("\u2022")[0].trim().toUpperCase(), {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f5e8cc",
        backgroundColor: "rgba(28, 15, 10, 0.88)",
        padding: { left: 7, right: 7, top: 2, bottom: 2 }
      }).setOrigin(0.5);
      container.add(statusText);
      const hitZone = this.add.zone(0, 0, 152, 184).setInteractive({ useHandCursor: true });
      container.add(hitZone);
      hitZone.on("pointerover", () => {
        if (!this.bridge?.isInteractiveAllowed()) return;
        this.hoveredId = id;
        this.focusedIndex = CASE_ORDER.indexOf(id);
        this.tweens.add({
          targets: volume,
          y: -20,
          duration: 140,
          ease: "Sine.easeOut"
        });
      });
      hitZone.on("pointerout", () => {
        if (this.hoveredId === id) this.hoveredId = null;
        this.tweens.add({
          targets: volume,
          y: -14,
          duration: 150,
          ease: "Sine.easeOut"
        });
      });
      hitZone.on("pointerdown", () => {
        if (!this.bridge?.isInteractiveAllowed()) return;
        this.focusedIndex = CASE_ORDER.indexOf(id);
        this.tweens.add({
          targets: container,
          scaleX: 0.95,
          scaleY: 0.95,
          duration: 70,
          yoyo: true,
          ease: "Quad.easeOut"
        });
        this.bridge.onSelectCase(id);
      });
      this.nodes.set(id, {
        id,
        container,
        volume,
        seal,
        glowRing,
        plateBg,
        titleText,
        yearText,
        statusText,
        hitZone,
        x: 0,
        y: 0,
        baseScale: 0.34
      });
    }
    shiftFocus(delta) {
      if (!this.bridge?.isInteractiveAllowed()) return;
      this.focusedIndex = (this.focusedIndex + delta + CASE_ORDER.length) % CASE_ORDER.length;
      this.hoveredId = CASE_ORDER[this.focusedIndex];
      this.bridge?.onFocusChanged?.(this.hoveredId);
    }
    activateFocused() {
      if (!this.bridge?.isInteractiveAllowed()) return;
      const id = CASE_ORDER[this.focusedIndex];
      if (id) this.bridge.onSelectCase(id);
    }
    layoutScene(w, h) {
      if (!this.bg) return;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w * 0.5, h * 0.5).setScale(bgScale);
      const compact = w < 880 || h < 480;
      const portrait = h > w * 1.05;
      const propScale = import_phaser.default.Math.Clamp(Math.min(w, h) / 1450, 0.22, 0.44);
      this.propScales.setPosition(w * 0.14, h * 0.85).setScale(propScale * 1.05).setVisible(!portrait);
      this.propGavel.setPosition(w * 0.86, h * 0.84).setScale(propScale * 0.92).setVisible(!portrait);
      this.propBriefs.setPosition(w * 0.87, h * 0.24).setScale(propScale * 0.82).setVisible(!compact && !portrait);
      const nodeScale = portrait ? import_phaser.default.Math.Clamp(w / 1050, 0.24, 0.34) : import_phaser.default.Math.Clamp(Math.min(w / 1380, h / 720), 0.24, 0.41);
      const leftMargin = portrait ? w * 0.15 : w * 0.13;
      const rightMargin = portrait ? w * 0.85 : w * 0.87;
      const spanX = rightMargin - leftMargin;
      const centerY = h * (compact ? 0.54 : 0.52);
      const arcLift = portrait ? h * 0.08 : h * 0.07;
      const yOffsets = [0.25, -0.45, -0.85, -0.45, 0.25];
      CASE_ORDER.forEach((id, idx) => {
        const node = this.nodes.get(id);
        if (!node) return;
        const t = idx / (CASE_ORDER.length - 1);
        const nx = leftMargin + spanX * t;
        const ny = centerY + yOffsets[idx] * arcLift;
        node.x = nx;
        node.y = ny;
        node.container.setPosition(nx, ny);
        const bodyRatio = id === "plessy" ? 317 / 327 : 1;
        node.baseScale = nodeScale * bodyRatio;
        node.volume.setScale(node.baseScale);
        node.seal.setPosition(nodeScale * 76, nodeScale * 44).setScale(nodeScale * 0.72);
        const plateW = Math.round(import_phaser.default.Math.Clamp(spanX * 0.21, 108, 172));
        const plateH = compact ? 36 : 42;
        const plateY = nodeScale * 172;
        node.plateBg.clear();
        node.plateBg.fillStyle(1641993, 0.9);
        node.plateBg.lineStyle(1.5, id === "brown" ? 15780980 : 10253355, 0.9);
        node.plateBg.fillRoundedRect(-plateW / 2, plateY, plateW, plateH, 5);
        node.plateBg.strokeRoundedRect(-plateW / 2, plateY, plateW, plateH, 5);
        node.titleText.setFontSize(compact ? "12px" : "14px").setPosition(0, plateY + (compact ? 11 : 13));
        node.yearText.setFontSize(compact ? "10.5px" : "12px").setPosition(0, plateY + (compact ? 25 : 29));
        node.statusText.setFontSize(compact ? "9.5px" : "10.5px").setPosition(0, -nodeScale * 208);
        node.hitZone.setSize(Math.max(100, plateW), nodeScale * 460);
      });
      this.bypassLabel.setPosition(w * 0.5, centerY + arcLift * 1.95 + (compact ? 22 : 34));
      this.bypassLabel.setFontSize(compact ? "10px" : "11.5px");
    }
    refreshVisualStates() {
      const won = this.bridge ? this.bridge.getWonPrecedents() : [];
      const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;
      const brownWon = won.includes("brown");
      const projected = computeProjectedUnanimity(won);
      for (const id of CASE_ORDER) {
        const node = this.nodes.get(id);
        if (!node) continue;
        const isWon = won.includes(id);
        node.seal.setVisible(isWon);
        if (id === "plessy") {
          if (brownWon) {
            node.statusText.setText("OVERTURNED (1954)");
            node.statusText.setColor("#8fd4a4");
            node.volume.setAlpha(0.55);
          } else if (gradCount === 3) {
            node.statusText.setText("SEVERELY ERODED");
            node.statusText.setColor("#f0c074");
            node.volume.setAlpha(0.8);
          } else if (gradCount > 0) {
            node.statusText.setText("CRACKING HURDLE");
            node.statusText.setColor("#f0a874");
            node.volume.setAlpha(0.92);
          } else {
            node.statusText.setText("ENTRENCHED HURDLE");
            node.statusText.setColor("#f29b9b");
            node.volume.setAlpha(1);
          }
        } else if (id === "brown") {
          if (brownWon) {
            node.statusText.setText("9\u20130 UNANIMOUS");
            node.statusText.setColor("#f5d682");
          } else if (gradCount === 3) {
            node.statusText.setText("FINALE \u2022 9\u20130 READY");
            node.statusText.setColor("#9bf0b3");
          } else {
            node.statusText.setText(`FINALE \u2022 ${projected}\u2013${9 - projected} RISK`);
            node.statusText.setColor("#f5b482");
          }
        } else {
          if (isWon) {
            node.statusText.setText("PRECEDENT WON");
            node.statusText.setColor("#f5d682");
          } else {
            node.statusText.setText(LEGAL_CASES[id].stepLabel.split("\u2022")[0].trim().toUpperCase());
            node.statusText.setColor("#f5e8cc");
          }
        }
      }
      this.bypassLabel.setVisible(!brownWon && gradCount < 3);
      this.drawPrecedentLinks();
    }
    playCaseWonEffect(caseId) {
      const node = this.nodes.get(caseId);
      if (!node) return;
      node.seal.setVisible(true);
      const targetScale = node.seal.scaleX;
      node.seal.setScale(targetScale * 1.9).setAlpha(0.2);
      this.tweens.add({
        targets: node.seal,
        scaleX: targetScale,
        scaleY: targetScale,
        alpha: 1,
        duration: 320,
        ease: "Back.easeOut"
      });
      for (let i = 0; i < 16; i++) {
        const angle = Math.PI * 2 * i / 16 + import_phaser.default.Math.FloatBetween(-0.1, 0.1);
        const dist = import_phaser.default.Math.FloatBetween(45, 95);
        const p = this.add.circle(node.x, node.y, import_phaser.default.Math.FloatBetween(2.5, 5), 16111234, 0.95).setDepth(25);
        this.tweens.add({
          targets: p,
          x: node.x + Math.cos(angle) * dist,
          y: node.y + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.2,
          duration: 580,
          ease: "Cubic.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    drawPrecedentLinks() {
      if (!this.linkGraphics) return;
      const won = this.bridge ? this.bridge.getWonPrecedents() : [];
      const brownWon = won.includes("brown");
      const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;
      this.linkGraphics.clear();
      for (let i = 0; i < CASE_ORDER.length - 1; i++) {
        const a = this.nodes.get(CASE_ORDER[i]);
        const b = this.nodes.get(CASE_ORDER[i + 1]);
        const linkActive = i === 0 && won.includes("gaines") || i === 1 && won.includes("gaines") && won.includes("sweatt") || i === 2 && won.includes("sweatt") && won.includes("mclaurin") || i === 3 && gradCount === 3;
        if (linkActive || brownWon) {
          this.linkGraphics.lineStyle(9, 15251796, 0.22);
          this.linkGraphics.beginPath();
          this.linkGraphics.moveTo(a.x, a.y - 12);
          this.linkGraphics.lineTo(b.x, b.y - 12);
          this.linkGraphics.strokePath();
          this.linkGraphics.lineStyle(3.2, 16242818, 0.95);
          this.linkGraphics.beginPath();
          this.linkGraphics.moveTo(a.x, a.y - 12);
          this.linkGraphics.lineTo(b.x, b.y - 12);
          this.linkGraphics.strokePath();
        } else {
          this.drawDashedLine(this.linkGraphics, a.x, a.y - 12, b.x, b.y - 12, 13936202, 0.35, 8, 7);
        }
      }
      if (!brownWon && gradCount < 3) {
        const plessy = this.nodes.get("plessy");
        const brown = this.nodes.get("brown");
        const curve = new import_phaser.default.Curves.QuadraticBezier(
          new import_phaser.default.Math.Vector2(plessy.x, plessy.y + 72),
          new import_phaser.default.Math.Vector2((plessy.x + brown.x) * 0.5, this.bypassLabel.y + 4),
          new import_phaser.default.Math.Vector2(brown.x, brown.y + 72)
        );
        const pts = curve.getPoints(42);
        this.linkGraphics.lineStyle(2.2, 14250830, 0.62);
        for (let i = 0; i < pts.length - 1; i += 2) {
          this.linkGraphics.beginPath();
          this.linkGraphics.moveTo(pts[i].x, pts[i].y);
          this.linkGraphics.lineTo(pts[i + 1].x, pts[i + 1].y);
          this.linkGraphics.strokePath();
        }
      }
    }
    drawDashedLine(g, x1, y1, x2, y2, color, alpha, dashLen, gapLen) {
      const dist = import_phaser.default.Math.Distance.Between(x1, y1, x2, y2);
      const steps = Math.max(1, Math.floor(dist / (dashLen + gapLen)));
      const dx = (x2 - x1) / dist;
      const dy = (y2 - y1) / dist;
      g.lineStyle(2, color, alpha);
      for (let i = 0; i <= steps; i++) {
        const start = i * (dashLen + gapLen);
        const end = Math.min(dist, start + dashLen);
        if (end <= start) break;
        g.beginPath();
        g.moveTo(x1 + dx * start, y1 + dy * start);
        g.lineTo(x1 + dx * end, y1 + dy * end);
        g.strokePath();
      }
    }
    stepSimulation(dtSec) {
      this.elapsed += dtSec;
      if (this.gamepadCooldown > 0) {
        this.gamepadCooldown -= dtSec;
      } else if (this.bridge?.isInteractiveAllowed() && navigator.getGamepads) {
        const pads = navigator.getGamepads();
        const pad = pads?.[0];
        if (pad) {
          const ax = pad.axes[0] ?? 0;
          if (ax < -0.5 || pad.buttons[14]?.pressed) {
            this.shiftFocus(-1);
            this.gamepadCooldown = 0.22;
          } else if (ax > 0.5 || pad.buttons[15]?.pressed) {
            this.shiftFocus(1);
            this.gamepadCooldown = 0.22;
          } else if (pad.buttons[0]?.pressed) {
            this.activateFocused();
            this.gamepadCooldown = 0.32;
          }
        }
      }
      const w = this.scale.width;
      const h = this.scale.height;
      for (const m of this.dustMotes) {
        m.sprite.x += m.vx * dtSec;
        m.sprite.y += m.vy * dtSec;
        m.sprite.alpha = m.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 1.6 + m.phase));
        if (m.sprite.y < 10) m.sprite.y = h - 10;
        if (m.sprite.x < 10) m.sprite.x = w - 10;
        if (m.sprite.x > w - 10) m.sprite.x = 10;
      }
      const won = this.bridge ? this.bridge.getWonPrecedents() : [];
      const nextRecommended = GRADUATE_CASE_IDS.find((id) => !won.includes(id)) ?? (won.includes("brown") ? null : "brown");
      const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 3.2);
      for (const id of CASE_ORDER) {
        const node = this.nodes.get(id);
        if (!node) continue;
        node.glowRing.clear();
        const isRecommended = id === nextRecommended;
        const isHovered = id === this.hoveredId;
        const isWon = won.includes(id);
        if (isRecommended || isHovered) {
          const radius = node.baseScale * 195 + pulse * 6;
          node.glowRing.lineStyle(isHovered ? 3.5 : 2.5, 16242818, isHovered ? 0.85 : 0.45 + pulse * 0.35);
          node.glowRing.strokeCircle(0, -14, radius);
        } else if (isWon) {
          node.glowRing.lineStyle(2, 13936202, 0.38);
          node.glowRing.strokeCircle(0, -14, node.baseScale * 182);
        }
      }
      this.pulseGraphics.clear();
      const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;
      const brownWon = won.includes("brown");
      for (let i = 0; i < CASE_ORDER.length - 1; i++) {
        const linkActive = i === 0 && won.includes("gaines") || i === 1 && won.includes("gaines") && won.includes("sweatt") || i === 2 && won.includes("sweatt") && won.includes("mclaurin") || i === 3 && gradCount === 3 || brownWon;
        if (!linkActive) continue;
        const a = this.nodes.get(CASE_ORDER[i]);
        const b = this.nodes.get(CASE_ORDER[i + 1]);
        const t = (this.elapsed * 0.42 + i * 0.25) % 1;
        const px = import_phaser.default.Math.Linear(a.x, b.x, t);
        const py = import_phaser.default.Math.Linear(a.y - 12, b.y - 12, t);
        this.pulseGraphics.fillStyle(16773569, 0.9);
        this.pulseGraphics.fillCircle(px, py, 4.5);
        this.pulseGraphics.fillStyle(15780980, 0.32);
        this.pulseGraphics.fillCircle(px, py, 10);
      }
    }
    update(_time, delta) {
      this.stepSimulation(Math.min(delta / 1e3, 0.1));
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
  async function deleteState(key) {
    const storage = getPillowfort()?.storage;
    if (storage?.delete) {
      try {
        await callHostStorage(storage, () => storage.delete(key));
        return;
      } catch {
      }
    }
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
    }
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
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
  var TRACKS = {
    bgm: "assets/audio/bgm_courtroom.mp3",
    paper: "assets/audio/sfx_paper.wav",
    click: "assets/audio/sfx_click.wav",
    gavel: "assets/audio/sfx_gavel.wav",
    link: "assets/audio/sfx_link.wav",
    stamp: "assets/audio/sfx_stamp.wav",
    objection: "assets/audio/sfx_objection.wav",
    victory: "assets/audio/sfx_victory.wav"
  };
  var SoundController = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "chain_of_precedent_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async unlockAndStartBgm() {
      await this.manager.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.manager.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    play(key, opts) {
      if (!this.loaded) return;
      this.manager.playSfx(key, {
        volume: opts?.volume ?? 0.78,
        rate: opts?.rate ?? 1,
        jitter: 0.03
      });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var sound = new SoundController();

  // src/ui/BriefController.ts
  var BriefController = class {
    callbacks;
    activeCaseId = null;
    selectedArgs = /* @__PURE__ */ new Set();
    hudBar;
    deskHint;
    hudPrecedents;
    hudJustices;
    hudScore;
    justicePips;
    btnMute;
    btnRestartHud;
    titleOverlay;
    btnStart;
    btnContinue;
    briefOverlay;
    briefKicker;
    briefTitle;
    briefHurdle;
    briefContext;
    briefWarning;
    briefPrecedents;
    briefPromptRow;
    briefSlotCounter;
    argumentGrid;
    btnCloseBrief;
    btnArgue;
    rulingOverlay;
    rulingBadge;
    rulingHeading;
    rulingVoteBar;
    rulingVoteText;
    rulingPips;
    rulingBody;
    rulingList;
    rulingActions;
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.hudBar = document.getElementById("hud-bar");
      this.deskHint = document.getElementById("desk-hint");
      this.hudPrecedents = document.getElementById("hud-precedents");
      this.hudJustices = document.getElementById("hud-justices");
      this.hudScore = document.getElementById("hud-score");
      this.justicePips = document.getElementById("justice-pips");
      this.btnMute = document.getElementById("btn-mute");
      this.btnRestartHud = document.getElementById("btn-restart-hud");
      this.titleOverlay = document.getElementById("title-overlay");
      this.btnStart = document.getElementById("btn-start");
      this.btnContinue = document.getElementById("btn-continue");
      this.briefOverlay = document.getElementById("brief-overlay");
      this.briefKicker = document.getElementById("brief-kicker");
      this.briefTitle = document.getElementById("brief-case-title");
      this.briefHurdle = document.getElementById("brief-hurdle");
      this.briefContext = document.getElementById("brief-context");
      this.briefWarning = document.getElementById("brief-warning");
      this.briefPrecedents = document.getElementById("brief-precedents");
      this.briefPromptRow = document.getElementById("brief-prompt-row");
      this.briefSlotCounter = document.getElementById("brief-slot-counter");
      this.argumentGrid = document.getElementById("argument-grid");
      this.btnCloseBrief = document.getElementById("btn-close-brief");
      this.btnArgue = document.getElementById("btn-argue");
      this.rulingOverlay = document.getElementById("ruling-overlay");
      this.rulingBadge = document.getElementById("ruling-badge");
      this.rulingHeading = document.getElementById("ruling-heading");
      this.rulingVoteBar = document.getElementById("ruling-vote-bar");
      this.rulingVoteText = document.getElementById("ruling-vote-text");
      this.rulingPips = document.getElementById("ruling-pips");
      this.rulingBody = document.getElementById("ruling-body");
      this.rulingList = document.getElementById("ruling-list");
      this.rulingActions = document.getElementById("ruling-actions");
      this.bindEvents();
      this.syncMuteLabel();
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        void sound.unlockAndStartBgm();
        sound.play("paper");
        this.callbacks.onStartNew();
      });
      this.btnContinue.addEventListener("click", () => {
        void sound.unlockAndStartBgm();
        sound.play("paper");
        this.callbacks.onContinue();
      });
      this.btnMute.addEventListener("click", () => {
        void sound.unlockAndStartBgm();
        sound.toggleMute();
        this.syncMuteLabel();
      });
      this.btnRestartHud.addEventListener("click", () => {
        sound.play("click");
        this.closeAllModals();
        this.callbacks.onResetCampaign();
      });
      this.btnCloseBrief.addEventListener("click", () => {
        sound.play("paper");
        this.closeBrief();
      });
      this.btnArgue.addEventListener("click", () => {
        this.submitBrief();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.briefOverlay.classList.contains("visible")) {
          sound.play("paper");
          this.closeBrief();
        }
      });
    }
    syncMuteLabel() {
      this.btnMute.textContent = sound.isMuted() ? "Sound: Off" : "Sound: On";
    }
    setContinueVisible(visible) {
      this.btnContinue.style.display = visible ? "inline-block" : "none";
    }
    setScreen(screen) {
      const isTitle = screen === "title";
      this.titleOverlay.classList.toggle("visible", isTitle);
      this.hudBar.classList.toggle("visible", !isTitle);
      this.deskHint.classList.toggle("visible", screen === "playing" && !this.isModalOpen());
      if (isTitle) {
        this.closeAllModals();
      }
    }
    isModalOpen() {
      return this.briefOverlay.classList.contains("visible") || this.rulingOverlay.classList.contains("visible") || this.titleOverlay.classList.contains("visible");
    }
    getActiveCaseId() {
      return this.activeCaseId;
    }
    updateHud() {
      const won = this.callbacks.getWonPrecedents();
      const gradCount = GRADUATE_CASE_IDS.filter((id) => won.includes(id)).length;
      const projected = computeProjectedUnanimity(won);
      const brownWon = won.includes("brown");
      this.hudPrecedents.textContent = `${gradCount} / 3 Precedents`;
      this.hudJustices.textContent = brownWon ? "9 / 9 Unanimous" : `${projected} / 9 Projected`;
      this.hudScore.textContent = String(this.callbacks.getScore());
      this.renderJusticePips(this.justicePips, brownWon ? 9 : computePrecedentJusticeBonus(won), projected);
      if (brownWon) {
        this.deskHint.innerHTML = "<strong>9\u20130 Unanimous Victory!</strong> Plessy v. Ferguson overturned in public education. Inspect any volume or click Reset to replay.";
      } else if (gradCount === 0) {
        this.deskHint.innerHTML = "Tap a case volume on the desk. Start with <strong>Gaines (1938)</strong>\u2014or jump straight to <strong>Brown (1954)</strong> to test Court skepticism.";
      } else if (gradCount < 3) {
        const nextId = GRADUATE_CASE_IDS.find((id) => !won.includes(id));
        const nextCase = LEGAL_CASES[nextId];
        this.deskHint.innerHTML = `Precedent chain growing! Next recommended step: <strong>${nextCase.shortName} (${nextCase.year})</strong> \u2014 or challenge <strong>Brown</strong> early (${projected}\u2013${9 - projected} forecast).`;
      } else {
        this.deskHint.innerHTML = "All 3 graduate precedents secured! Select <strong>Brown v. Board of Education (1954)</strong> to pursue a <strong>9\u20130 unanimous ruling</strong>.";
      }
    }
    renderJusticePips(container, committed, projected) {
      container.innerHTML = "";
      for (let i = 1; i <= 9; i++) {
        const pip = document.createElement("span");
        pip.className = "justice-pip";
        if (i <= committed) {
          pip.classList.add("committed");
          pip.textContent = "\u2605";
        } else if (i <= projected) {
          pip.classList.add("projected");
          pip.textContent = "\u2022";
        } else {
          pip.textContent = "\xB7";
        }
        pip.title = i <= committed ? `Justice ${i}: Secured by precedent` : i <= projected ? `Justice ${i}: Persuadable in Brown` : `Justice ${i}: Skeptical without graduate precedents`;
        container.appendChild(pip);
      }
    }
    openCase(caseId) {
      const def = LEGAL_CASES[caseId];
      const won = this.callbacks.getWonPrecedents();
      const alreadyWon = won.includes(caseId);
      this.activeCaseId = caseId;
      this.selectedArgs.clear();
      sound.play("paper");
      this.briefKicker.textContent = def.stepLabel;
      this.briefTitle.textContent = def.fullName;
      this.briefHurdle.textContent = def.hurdleLabel;
      this.briefContext.textContent = def.context;
      this.briefWarning.style.display = "none";
      this.briefPrecedents.style.display = "none";
      this.briefPrecedents.innerHTML = "";
      if (def.isHurdleOnly) {
        this.briefPromptRow.style.display = "none";
        this.argumentGrid.innerHTML = `
        <div class="arg-card" style="cursor:default; grid-column: 1 / -1;">
          <div class="arg-tag">Historical Dossier</div>
          <div class="arg-title">Why Plessy Must Be Dismantled Step by Step</div>
          <div class="arg-desc">${def.historicalImpact}</div>
        </div>
      `;
        this.btnArgue.style.display = "none";
        this.briefOverlay.classList.add("visible");
        this.hudBar.classList.remove("visible");
        this.deskHint.classList.remove("visible");
        return;
      }
      if (alreadyWon) {
        this.briefPromptRow.style.display = "none";
        this.argumentGrid.innerHTML = `
        <div class="arg-card selected" style="cursor:default; grid-column: 1 / -1;">
          <div class="arg-tag">Precedent Established</div>
          <div class="arg-title">${def.precedentRule}</div>
          <div class="arg-desc">${def.victorySummary} ${def.historicalImpact}</div>
        </div>
      `;
        this.btnArgue.style.display = "none";
        this.briefOverlay.classList.add("visible");
        this.hudBar.classList.remove("visible");
        this.deskHint.classList.remove("visible");
        return;
      }
      this.briefPromptRow.style.display = "flex";
      this.btnArgue.style.display = "inline-block";
      if (def.isFinale) {
        const missingGrads = GRADUATE_CASE_IDS.filter((id) => !won.includes(id));
        const projected = computeProjectedUnanimity(won);
        this.briefPrecedents.style.display = "flex";
        for (const gid of GRADUATE_CASE_IDS) {
          const gdef = LEGAL_CASES[gid];
          const chip = document.createElement("span");
          const hasIt = won.includes(gid);
          chip.className = hasIt ? "precedent-chip" : "precedent-chip missing";
          chip.textContent = hasIt ? `\u2713 ${gdef.shortName} (+${gdef.justiceWeight} Justices)` : `\u2715 Missing: ${gdef.shortName} (-${gdef.justiceWeight})`;
          this.briefPrecedents.appendChild(chip);
        }
        if (missingGrads.length > 0) {
          this.briefWarning.style.display = "block";
          this.briefWarning.textContent = `Strategic Risk: Advancing straight to K-12 without all 3 graduate-school precedents caps Court support at ${projected} / 9 Justices. You may proceed now or return to the desk to strengthen the chain first.`;
        }
      } else if (won.length > 0) {
        this.briefPrecedents.style.display = "flex";
        for (const wid of won) {
          if (wid === "brown") continue;
          const wdef = LEGAL_CASES[wid];
          const chip = document.createElement("span");
          chip.className = "precedent-chip";
          chip.textContent = `\u2713 Cited Precedent: ${wdef.shortName} (${wdef.year})`;
          this.briefPrecedents.appendChild(chip);
        }
      }
      this.argumentGrid.classList.toggle("cols-2", def.arguments.length === 4);
      this.argumentGrid.innerHTML = "";
      for (const arg of def.arguments) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "arg-card";
        btn.dataset.argId = arg.id;
        btn.innerHTML = `
        <div class="arg-card-top">
          <span class="arg-tag">${arg.tag}</span>
          <span class="arg-check" aria-hidden="true"></span>
        </div>
        <div class="arg-title">${arg.title}</div>
        <div class="arg-desc">${arg.description}</div>
      `;
        btn.addEventListener("click", () => {
          this.toggleArgument(arg.id, def.requiredSelections, btn);
        });
        this.argumentGrid.appendChild(btn);
      }
      this.syncBriefSelectionState(def.requiredSelections);
      this.briefOverlay.classList.add("visible");
      this.hudBar.classList.remove("visible");
      this.deskHint.classList.remove("visible");
    }
    toggleArgument(argId, maxRequired, el) {
      sound.play("click");
      if (this.selectedArgs.has(argId)) {
        this.selectedArgs.delete(argId);
        el.classList.remove("selected");
        const check = el.querySelector(".arg-check");
        if (check) check.textContent = "";
      } else {
        if (this.selectedArgs.size >= maxRequired) {
          const firstId = this.selectedArgs.values().next().value;
          if (firstId) {
            this.selectedArgs.delete(firstId);
            const oldEl = this.argumentGrid.querySelector(`[data-arg-id="${firstId}"]`);
            if (oldEl) {
              oldEl.classList.remove("selected");
              const oldCheck = oldEl.querySelector(".arg-check");
              if (oldCheck) oldCheck.textContent = "";
            }
          }
        }
        this.selectedArgs.add(argId);
        el.classList.add("selected");
        const check = el.querySelector(".arg-check");
        if (check) check.textContent = "\u2713";
      }
      this.syncBriefSelectionState(maxRequired);
    }
    syncBriefSelectionState(required) {
      const count = this.selectedArgs.size;
      this.briefSlotCounter.textContent = `${count} / ${required} Selected`;
      this.btnArgue.disabled = count !== required;
    }
    submitBrief() {
      if (!this.activeCaseId) return;
      const def = LEGAL_CASES[this.activeCaseId];
      const chosen = def.arguments.filter((a) => this.selectedArgs.has(a.id));
      const decisiveChosen = chosen.filter((a) => a.isDecisive);
      const weakChosen = chosen.filter((a) => !a.isDecisive);
      this.briefOverlay.classList.remove("visible");
      sound.play("gavel");
      if (def.isFinale) {
        this.resolveBrownArgument(decisiveChosen.length, weakChosen);
        return;
      }
      if (weakChosen.length === 0 && decisiveChosen.length === def.requiredSelections) {
        sound.play("stamp");
        setTimeout(() => sound.play("link"), 180);
        const points = 250;
        this.callbacks.onCaseWon(def.id, points);
        this.showRulingModal({
          victory: true,
          badge: `Precedent Established \u2022 ${def.year}`,
          heading: `${def.fullName} \u2014 Victory!`,
          voteText: `+${def.justiceWeight} Justice${def.justiceWeight > 1 ? "s" : ""} Added to Precedent Chain`,
          committed: computePrecedentJusticeBonus(this.callbacks.getWonPrecedents()),
          projected: computeProjectedUnanimity(this.callbacks.getWonPrecedents()),
          body: def.victorySummary,
          bullets: [
            `<strong>Legal Rule Forged:</strong> ${def.precedentRule}`,
            `<strong>Strategic Impact:</strong> ${def.historicalImpact}`
          ],
          actions: [
            {
              label: "Return to Desk",
              primary: true,
              onClick: () => this.closeRuling()
            }
          ]
        });
      } else {
        sound.play("objection");
        this.callbacks.onAttemptPenalty(40);
        this.showRulingModal({
          victory: false,
          badge: "Judicial Objection",
          heading: `The Court Skeptically Questions Your ${def.shortName} Brief`,
          voteText: "Brief Needs Revision",
          committed: computePrecedentJusticeBonus(this.callbacks.getWonPrecedents()),
          projected: computeProjectedUnanimity(this.callbacks.getWonPrecedents()),
          body: "Several Justices pushed back during oral argument. Review the objections below and strengthen your constitutional brief:",
          bullets: weakChosen.map(
            (w) => `<strong>${w.title}:</strong> ${w.objectionNote}`
          ),
          actions: [
            {
              label: "Return to Desk",
              primary: false,
              onClick: () => this.closeRuling()
            },
            {
              label: "Revise Brief",
              primary: true,
              onClick: () => {
                this.rulingOverlay.classList.remove("visible");
                this.openCase(def.id);
              }
            }
          ]
        });
      }
    }
    resolveBrownArgument(decisiveCount, weakChosen) {
      const won = this.callbacks.getWonPrecedents();
      const precedentBonus = computePrecedentJusticeBonus(won);
      const missingGrads = GRADUATE_CASE_IDS.filter((id) => !won.includes(id));
      const briefJustices = decisiveCount === 3 ? 4 : decisiveCount;
      const totalJustices = Math.min(9, briefJustices + precedentBonus);
      if (totalJustices === 9) {
        sound.play("stamp");
        setTimeout(() => sound.play("victory"), 220);
        const points = 600;
        this.callbacks.onBrownResolved(9, points, true);
        this.showRulingModal({
          victory: true,
          badge: "Historic Unanimous Ruling \u2022 May 17, 1954",
          heading: "Brown v. Board of Education \u2014 9\u20130 Unanimous!",
          voteText: "9\u20130 Unanimous Supreme Court Ruling",
          committed: 9,
          projected: 9,
          body: LEGAL_CASES.brown.victorySummary,
          bullets: [
            "<strong>Missouri ex rel. Gaines (1938):</strong> Established states cannot outsource Fourteenth Amendment equality across state lines.",
            "<strong>Sweatt v. Painter (1950):</strong> Proved intangible factors\u2014prestige, faculty, and alumni networks\u2014make separate schools inherently unequal.",
            "<strong>McLaurin v. Oklahoma (1950):</strong> Established that state-enforced isolation inside a school causes academic and constitutional harm.",
            "<strong>Brown v. Board (1954):</strong> Bridged Kenneth & Mamie Clark\u2019s Doll Test psychological evidence with the Fourteenth Amendment to overturn Plessy in public schools."
          ],
          actions: [
            {
              label: "Inspect Completed Desk",
              primary: false,
              onClick: () => this.closeRuling()
            },
            {
              label: "Play Again",
              primary: true,
              onClick: () => {
                this.closeAllModals();
                this.callbacks.onResetCampaign();
              }
            }
          ]
        });
        return;
      }
      sound.play("objection");
      this.callbacks.onBrownResolved(totalJustices, 0, false);
      const bullets = [];
      for (const gid of missingGrads) {
        const g = LEGAL_CASES[gid];
        bullets.push(
          `<strong>Missing Link \u2014 ${g.fullName} (-${g.justiceWeight} Justice${g.justiceWeight > 1 ? "s" : ""}):</strong> Without this precedent, skeptical Justices questioned whether ${g.precedentRule.toLowerCase()}`
        );
      }
      for (const w of weakChosen) {
        bullets.push(`<strong>Weak Brief Argument (${w.title}):</strong> ${w.objectionNote}`);
      }
      const isMajority = totalJustices >= 5;
      const headline = isMajority ? `Fractured ${totalJustices}\u2013${9 - totalJustices} Ruling \u2014 Unanimity Lost` : `Failed ${totalJustices}\u2013${9 - totalJustices} Vote \u2014 Plessy Survives`;
      const summary = isMajority ? `You won a narrow ${totalJustices}\u2013${9 - totalJustices} majority, but Chief Justice Warren warned that a split Court on K-12 desegregation would invite massive defiance. Backtrack to build the full graduate-school precedent chain for a unanimous 9\u20130 decision!` : `Jumping to K-12 without the full appellate foundation left the Court unconvinced (${totalJustices}\u2013${9 - totalJustices}). Backtrack to the desk to win the missing graduate-school precedents first.`;
      this.showRulingModal({
        victory: false,
        badge: isMajority ? "Fractured Opinion" : "Appeal Rejected",
        heading: headline,
        voteText: `${totalJustices}\u2013${9 - totalJustices} Supreme Court Vote (9\u20130 Needed)`,
        committed: totalJustices,
        projected: totalJustices,
        body: summary,
        bullets,
        actions: [
          {
            label: "Restart Campaign",
            primary: false,
            onClick: () => {
              this.closeAllModals();
              this.callbacks.onResetCampaign();
            }
          },
          {
            label: "Backtrack & Strengthen Chain",
            primary: true,
            onClick: () => this.closeRuling()
          }
        ]
      });
    }
    showRulingModal(opts) {
      this.rulingBadge.textContent = opts.badge;
      this.rulingBadge.className = `ruling-badge ${opts.victory ? "victory" : "fractured"}`;
      this.rulingHeading.textContent = opts.heading;
      this.rulingVoteBar.style.display = "flex";
      this.rulingVoteText.textContent = opts.voteText;
      this.renderJusticePips(this.rulingPips, opts.committed, opts.projected);
      this.rulingBody.textContent = opts.body;
      this.rulingList.innerHTML = "";
      for (const html of opts.bullets) {
        const li = document.createElement("li");
        li.innerHTML = html;
        this.rulingList.appendChild(li);
      }
      this.rulingActions.innerHTML = "";
      for (const act of opts.actions) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = act.primary ? "brass-btn" : "secondary-btn";
        btn.textContent = act.label;
        btn.addEventListener("click", () => {
          sound.play("click");
          act.onClick();
        });
        this.rulingActions.appendChild(btn);
      }
      this.rulingOverlay.classList.add("visible");
      this.hudBar.classList.remove("visible");
      this.deskHint.classList.remove("visible");
    }
    closeBrief() {
      this.activeCaseId = null;
      this.briefOverlay.classList.remove("visible");
      this.callbacks.onBriefClosed();
      this.hudBar.classList.add("visible");
      this.deskHint.classList.add("visible");
    }
    closeRuling() {
      this.activeCaseId = null;
      this.rulingOverlay.classList.remove("visible");
      this.callbacks.onBriefClosed();
      this.hudBar.classList.add("visible");
      this.deskHint.classList.add("visible");
    }
    closeAllModals() {
      this.activeCaseId = null;
      this.briefOverlay.classList.remove("visible");
      this.rulingOverlay.classList.remove("visible");
    }
  };

  // src/storage.ts
  var SAVE_KEY = "chain_of_precedent_save_v1";
  var RECORD_KEY = "chain_of_precedent_records_v1";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    wonPrecedents: [],
    score: 0,
    attempts: 0,
    bestUnanimity: 0,
    bestScore: 0
  };
  function sanitizePrecedents(raw) {
    if (!Array.isArray(raw)) return [];
    const valid = /* @__PURE__ */ new Set([...GRADUATE_CASE_IDS, "brown"]);
    const out = [];
    for (const item of raw) {
      if (typeof item === "string" && valid.has(item) && !out.includes(item)) {
        out.push(item);
      }
    }
    return out;
  }
  async function loadCampaignSave() {
    const [rawSave, rawRec] = await Promise.all([
      loadState(SAVE_KEY, null),
      loadState(RECORD_KEY, null)
    ]);
    const base = { ...DEFAULT_SAVE, wonPrecedents: [] };
    if (rawSave && typeof rawSave === "object") {
      base.wonPrecedents = sanitizePrecedents(rawSave.wonPrecedents);
      base.score = Number.isFinite(rawSave.score) ? Number(rawSave.score) : 0;
      base.attempts = Number.isFinite(rawSave.attempts) ? Number(rawSave.attempts) : 0;
    }
    if (rawRec && typeof rawRec === "object") {
      base.bestUnanimity = Number.isFinite(rawRec.bestUnanimity) ? Number(rawRec.bestUnanimity) : 0;
      base.bestScore = Number.isFinite(rawRec.bestScore) ? Number(rawRec.bestScore) : 0;
    }
    return base;
  }
  async function saveCampaignCheckpoint(save) {
    await Promise.all([
      saveState(SAVE_KEY, {
        schemaVersion: save.schemaVersion,
        wonPrecedents: save.wonPrecedents,
        score: save.score,
        attempts: save.attempts
      }),
      saveState(RECORD_KEY, {
        bestUnanimity: save.bestUnanimity,
        bestScore: save.bestScore
      })
    ]);
  }
  async function clearActiveRun(records) {
    await deleteState(SAVE_KEY);
    await saveState(RECORD_KEY, records);
  }
  function bindCampaignAutoSave(getSnapshot) {
    return registerAutoSave(
      () => {
        const snap = getSnapshot();
        return {
          [SAVE_KEY]: {
            schemaVersion: snap.schemaVersion,
            wonPrecedents: snap.wonPrecedents,
            score: snap.score,
            attempts: snap.attempts
          },
          [RECORD_KEY]: {
            bestUnanimity: snap.bestUnanimity,
            bestScore: snap.bestScore
          }
        };
      },
      { intervalMs: 12e3 }
    );
  }

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 1200))
        ]);
      } catch {
      }
    }
    let screen = "title";
    let save = { ...DEFAULT_SAVE, wonPrecedents: [] };
    let outcome = "none";
    let focusedCaseId = "gaines";
    let paused = false;
    const deskScene = new DeskScene();
    const updatePublicState = () => {
      if (!window.game) return;
      window.game.state = {
        screen,
        score: save.score,
        lives: Math.max(0, 9 - computeProjectedUnanimity(save.wonPrecedents)),
        player: {
          wonPrecedents: [...save.wonPrecedents],
          projectedUnanimity: computeProjectedUnanimity(save.wonPrecedents),
          activeCaseId: ui.getActiveCaseId(),
          focusedCaseId,
          outcome
        }
      };
    };
    const ui = new BriefController({
      onStartNew: () => {
        save = {
          ...DEFAULT_SAVE,
          wonPrecedents: [],
          bestUnanimity: save.bestUnanimity,
          bestScore: save.bestScore
        };
        outcome = "none";
        void clearActiveRun({ bestUnanimity: save.bestUnanimity, bestScore: save.bestScore });
        screen = "playing";
        ui.setScreen("playing");
        ui.updateHud();
        deskScene.refreshVisualStates();
        updatePublicState();
      },
      onContinue: () => {
        screen = "playing";
        ui.setScreen("playing");
        ui.updateHud();
        deskScene.refreshVisualStates();
        updatePublicState();
      },
      onResetCampaign: () => {
        save = {
          ...DEFAULT_SAVE,
          wonPrecedents: [],
          bestUnanimity: save.bestUnanimity,
          bestScore: save.bestScore
        };
        outcome = "none";
        void clearActiveRun({ bestUnanimity: save.bestUnanimity, bestScore: save.bestScore });
        screen = "playing";
        ui.setScreen("playing");
        ui.updateHud();
        deskScene.refreshVisualStates();
        updatePublicState();
      },
      onCaseWon: (caseId, pointsEarned) => {
        if (!save.wonPrecedents.includes(caseId)) {
          save.wonPrecedents.push(caseId);
          save.score += pointsEarned;
          save.bestScore = Math.max(save.bestScore, save.score);
        }
        save.attempts += 1;
        ui.updateHud();
        deskScene.refreshVisualStates();
        deskScene.playCaseWonEffect(caseId);
        void saveCampaignCheckpoint(save);
        updatePublicState();
      },
      onBrownResolved: (unanimity, pointsEarned, won) => {
        save.attempts += 1;
        save.bestUnanimity = Math.max(save.bestUnanimity, unanimity);
        if (won) {
          if (!save.wonPrecedents.includes("brown")) {
            save.wonPrecedents.push("brown");
            save.score += pointsEarned;
          }
          save.bestScore = Math.max(save.bestScore, save.score);
          outcome = "unanimous";
          screen = "gameover";
          deskScene.playCaseWonEffect("brown");
        } else {
          outcome = "fractured";
          screen = "playing";
        }
        ui.updateHud();
        deskScene.refreshVisualStates();
        void saveCampaignCheckpoint(save);
        updatePublicState();
      },
      onBriefClosed: () => {
        if (outcome === "unanimous") {
          screen = "gameover";
        }
        updatePublicState();
      },
      onAttemptPenalty: (penalty) => {
        save.attempts += 1;
        save.score = Math.max(0, save.score - penalty);
        ui.updateHud();
        updatePublicState();
      },
      getWonPrecedents: () => save.wonPrecedents,
      getScore: () => save.score
    });
    deskScene.setBridge({
      getWonPrecedents: () => save.wonPrecedents,
      isInteractiveAllowed: () => screen !== "title" && !ui.isModalOpen(),
      onSelectCase: (caseId) => {
        void sound.unlockAndStartBgm();
        focusedCaseId = caseId;
        ui.openCase(caseId);
        updatePublicState();
      },
      onFocusChanged: (caseId) => {
        focusedCaseId = caseId;
        updatePublicState();
      },
      onSceneReady: () => {
        ui.updateHud();
        updatePublicState();
      }
    });
    save = await loadCampaignSave();
    ui.setContinueVisible(save.wonPrecedents.length > 0 && !save.wonPrecedents.includes("brown"));
    ui.updateHud();
    bindCampaignAutoSave(() => save);
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#190e0a",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        roundPixels: false
      },
      scene: [deskScene]
    });
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const handle = {
      state: {
        screen,
        score: save.score,
        lives: 5,
        player: {
          wonPrecedents: [...save.wonPrecedents],
          projectedUnanimity: computeProjectedUnanimity(save.wonPrecedents),
          activeCaseId: null,
          focusedCaseId,
          outcome: "none"
        }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          deskScene.stepSimulation(dt);
        }
        updatePublicState();
      },
      pause() {
        if (!paused) {
          paused = true;
          phaserGame.scene.pause("DeskScene");
        }
      },
      resume() {
        if (paused) {
          paused = false;
          phaserGame.scene.resume("DeskScene");
        }
      },
      openCase(caseId) {
        if (screen === "title") {
          screen = "playing";
          ui.setScreen("playing");
        }
        ui.openCase(caseId);
        updatePublicState();
      },
      startCampaign() {
        screen = "playing";
        ui.setScreen("playing");
        ui.updateHud();
        deskScene.refreshVisualStates();
        updatePublicState();
      }
    };
    window.game = handle;
    updatePublicState();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXdZcFJETy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvRGVza1NjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2Nhc2VzLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3VpL0JyaWVmQ29udHJvbGxlci50cyIsICIuLi9zcmMvc3RvcmFnZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBEZXNrU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9EZXNrU2NlbmUnO1xuaW1wb3J0IHsgQnJpZWZDb250cm9sbGVyIH0gZnJvbSAnLi91aS9CcmllZkNvbnRyb2xsZXInO1xuaW1wb3J0IHsgY29tcHV0ZVByb2plY3RlZFVuYW5pbWl0eSB9IGZyb20gJy4vZGF0YS9jYXNlcyc7XG5pbXBvcnQge1xuICBERUZBVUxUX1NBVkUsXG4gIGJpbmRDYW1wYWlnbkF1dG9TYXZlLFxuICBjbGVhckFjdGl2ZVJ1bixcbiAgbG9hZENhbXBhaWduU2F2ZSxcbiAgc2F2ZUNhbXBhaWduQ2hlY2twb2ludCxcbn0gZnJvbSAnLi9zdG9yYWdlJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IENhbXBhaWduU2F2ZSwgQ2FzZUlkLCBHYW1lSGFuZGxlLCBTY3JlZW5TdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIG9mZmxpbmUgU3BlY3RyYWwgZm9udCBmYWNlcyBiZWZvcmUgUGhhc2VyIHJlbmRlcnMgY2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIGRvY3VtZW50LmZvbnRzLnJlYWR5LFxuICAgICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCAxMjAwKSksXG4gICAgICBdKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgZ3JhY2VmdWxseSB3aXRoIEdlb3JnaWEgZmFsbGJhY2tcbiAgICB9XG4gIH1cblxuICBsZXQgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIGxldCBzYXZlOiBDYW1wYWlnblNhdmUgPSB7IC4uLkRFRkFVTFRfU0FWRSwgd29uUHJlY2VkZW50czogW10gfTtcbiAgbGV0IG91dGNvbWU6ICdub25lJyB8ICd1bmFuaW1vdXMnIHwgJ2ZyYWN0dXJlZCcgPSAnbm9uZSc7XG4gIGxldCBmb2N1c2VkQ2FzZUlkOiBDYXNlSWQgPSAnZ2FpbmVzJztcbiAgbGV0IHBhdXNlZCA9IGZhbHNlO1xuXG4gIGNvbnN0IGRlc2tTY2VuZSA9IG5ldyBEZXNrU2NlbmUoKTtcblxuICBjb25zdCB1cGRhdGVQdWJsaWNTdGF0ZSA9ICgpOiB2b2lkID0+IHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW4sXG4gICAgICBzY29yZTogc2F2ZS5zY29yZSxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCA5IC0gY29tcHV0ZVByb2plY3RlZFVuYW5pbWl0eShzYXZlLndvblByZWNlZGVudHMpKSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB3b25QcmVjZWRlbnRzOiBbLi4uc2F2ZS53b25QcmVjZWRlbnRzXSxcbiAgICAgICAgcHJvamVjdGVkVW5hbmltaXR5OiBjb21wdXRlUHJvamVjdGVkVW5hbmltaXR5KHNhdmUud29uUHJlY2VkZW50cyksXG4gICAgICAgIGFjdGl2ZUNhc2VJZDogdWkuZ2V0QWN0aXZlQ2FzZUlkKCksXG4gICAgICAgIGZvY3VzZWRDYXNlSWQsXG4gICAgICAgIG91dGNvbWUsXG4gICAgICB9LFxuICAgIH07XG4gIH07XG5cbiAgY29uc3QgdWkgPSBuZXcgQnJpZWZDb250cm9sbGVyKHtcbiAgICBvblN0YXJ0TmV3OiAoKSA9PiB7XG4gICAgICBzYXZlID0ge1xuICAgICAgICAuLi5ERUZBVUxUX1NBVkUsXG4gICAgICAgIHdvblByZWNlZGVudHM6IFtdLFxuICAgICAgICBiZXN0VW5hbmltaXR5OiBzYXZlLmJlc3RVbmFuaW1pdHksXG4gICAgICAgIGJlc3RTY29yZTogc2F2ZS5iZXN0U2NvcmUsXG4gICAgICB9O1xuICAgICAgb3V0Y29tZSA9ICdub25lJztcbiAgICAgIHZvaWQgY2xlYXJBY3RpdmVSdW4oeyBiZXN0VW5hbmltaXR5OiBzYXZlLmJlc3RVbmFuaW1pdHksIGJlc3RTY29yZTogc2F2ZS5iZXN0U2NvcmUgfSk7XG4gICAgICBzY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB1aS5zZXRTY3JlZW4oJ3BsYXlpbmcnKTtcbiAgICAgIHVpLnVwZGF0ZUh1ZCgpO1xuICAgICAgZGVza1NjZW5lLnJlZnJlc2hWaXN1YWxTdGF0ZXMoKTtcbiAgICAgIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG4gICAgfSxcblxuICAgIG9uQ29udGludWU6ICgpID0+IHtcbiAgICAgIHNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHVpLnNldFNjcmVlbigncGxheWluZycpO1xuICAgICAgdWkudXBkYXRlSHVkKCk7XG4gICAgICBkZXNrU2NlbmUucmVmcmVzaFZpc3VhbFN0YXRlcygpO1xuICAgICAgdXBkYXRlUHVibGljU3RhdGUoKTtcbiAgICB9LFxuXG4gICAgb25SZXNldENhbXBhaWduOiAoKSA9PiB7XG4gICAgICBzYXZlID0ge1xuICAgICAgICAuLi5ERUZBVUxUX1NBVkUsXG4gICAgICAgIHdvblByZWNlZGVudHM6IFtdLFxuICAgICAgICBiZXN0VW5hbmltaXR5OiBzYXZlLmJlc3RVbmFuaW1pdHksXG4gICAgICAgIGJlc3RTY29yZTogc2F2ZS5iZXN0U2NvcmUsXG4gICAgICB9O1xuICAgICAgb3V0Y29tZSA9ICdub25lJztcbiAgICAgIHZvaWQgY2xlYXJBY3RpdmVSdW4oeyBiZXN0VW5hbmltaXR5OiBzYXZlLmJlc3RVbmFuaW1pdHksIGJlc3RTY29yZTogc2F2ZS5iZXN0U2NvcmUgfSk7XG4gICAgICBzY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB1aS5zZXRTY3JlZW4oJ3BsYXlpbmcnKTtcbiAgICAgIHVpLnVwZGF0ZUh1ZCgpO1xuICAgICAgZGVza1NjZW5lLnJlZnJlc2hWaXN1YWxTdGF0ZXMoKTtcbiAgICAgIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG4gICAgfSxcblxuICAgIG9uQ2FzZVdvbjogKGNhc2VJZDogQ2FzZUlkLCBwb2ludHNFYXJuZWQ6IG51bWJlcikgPT4ge1xuICAgICAgaWYgKCFzYXZlLndvblByZWNlZGVudHMuaW5jbHVkZXMoY2FzZUlkKSkge1xuICAgICAgICBzYXZlLndvblByZWNlZGVudHMucHVzaChjYXNlSWQpO1xuICAgICAgICBzYXZlLnNjb3JlICs9IHBvaW50c0Vhcm5lZDtcbiAgICAgICAgc2F2ZS5iZXN0U2NvcmUgPSBNYXRoLm1heChzYXZlLmJlc3RTY29yZSwgc2F2ZS5zY29yZSk7XG4gICAgICB9XG4gICAgICBzYXZlLmF0dGVtcHRzICs9IDE7XG4gICAgICB1aS51cGRhdGVIdWQoKTtcbiAgICAgIGRlc2tTY2VuZS5yZWZyZXNoVmlzdWFsU3RhdGVzKCk7XG4gICAgICBkZXNrU2NlbmUucGxheUNhc2VXb25FZmZlY3QoY2FzZUlkKTtcbiAgICAgIHZvaWQgc2F2ZUNhbXBhaWduQ2hlY2twb2ludChzYXZlKTtcbiAgICAgIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG4gICAgfSxcblxuICAgIG9uQnJvd25SZXNvbHZlZDogKHVuYW5pbWl0eTogbnVtYmVyLCBwb2ludHNFYXJuZWQ6IG51bWJlciwgd29uOiBib29sZWFuKSA9PiB7XG4gICAgICBzYXZlLmF0dGVtcHRzICs9IDE7XG4gICAgICBzYXZlLmJlc3RVbmFuaW1pdHkgPSBNYXRoLm1heChzYXZlLmJlc3RVbmFuaW1pdHksIHVuYW5pbWl0eSk7XG4gICAgICBpZiAod29uKSB7XG4gICAgICAgIGlmICghc2F2ZS53b25QcmVjZWRlbnRzLmluY2x1ZGVzKCdicm93bicpKSB7XG4gICAgICAgICAgc2F2ZS53b25QcmVjZWRlbnRzLnB1c2goJ2Jyb3duJyk7XG4gICAgICAgICAgc2F2ZS5zY29yZSArPSBwb2ludHNFYXJuZWQ7XG4gICAgICAgIH1cbiAgICAgICAgc2F2ZS5iZXN0U2NvcmUgPSBNYXRoLm1heChzYXZlLmJlc3RTY29yZSwgc2F2ZS5zY29yZSk7XG4gICAgICAgIG91dGNvbWUgPSAndW5hbmltb3VzJztcbiAgICAgICAgc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgZGVza1NjZW5lLnBsYXlDYXNlV29uRWZmZWN0KCdicm93bicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgb3V0Y29tZSA9ICdmcmFjdHVyZWQnO1xuICAgICAgICBzY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB9XG4gICAgICB1aS51cGRhdGVIdWQoKTtcbiAgICAgIGRlc2tTY2VuZS5yZWZyZXNoVmlzdWFsU3RhdGVzKCk7XG4gICAgICB2b2lkIHNhdmVDYW1wYWlnbkNoZWNrcG9pbnQoc2F2ZSk7XG4gICAgICB1cGRhdGVQdWJsaWNTdGF0ZSgpO1xuICAgIH0sXG5cbiAgICBvbkJyaWVmQ2xvc2VkOiAoKSA9PiB7XG4gICAgICBpZiAob3V0Y29tZSA9PT0gJ3VuYW5pbW91cycpIHtcbiAgICAgICAgc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIH1cbiAgICAgIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG4gICAgfSxcblxuICAgIG9uQXR0ZW1wdFBlbmFsdHk6IChwZW5hbHR5OiBudW1iZXIpID0+IHtcbiAgICAgIHNhdmUuYXR0ZW1wdHMgKz0gMTtcbiAgICAgIHNhdmUuc2NvcmUgPSBNYXRoLm1heCgwLCBzYXZlLnNjb3JlIC0gcGVuYWx0eSk7XG4gICAgICB1aS51cGRhdGVIdWQoKTtcbiAgICAgIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG4gICAgfSxcblxuICAgIGdldFdvblByZWNlZGVudHM6ICgpID0+IHNhdmUud29uUHJlY2VkZW50cyxcbiAgICBnZXRTY29yZTogKCkgPT4gc2F2ZS5zY29yZSxcbiAgfSk7XG5cbiAgZGVza1NjZW5lLnNldEJyaWRnZSh7XG4gICAgZ2V0V29uUHJlY2VkZW50czogKCkgPT4gc2F2ZS53b25QcmVjZWRlbnRzLFxuICAgIGlzSW50ZXJhY3RpdmVBbGxvd2VkOiAoKSA9PiBzY3JlZW4gIT09ICd0aXRsZScgJiYgIXVpLmlzTW9kYWxPcGVuKCksXG4gICAgb25TZWxlY3RDYXNlOiAoY2FzZUlkOiBDYXNlSWQpID0+IHtcbiAgICAgIHZvaWQgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGZvY3VzZWRDYXNlSWQgPSBjYXNlSWQ7XG4gICAgICB1aS5vcGVuQ2FzZShjYXNlSWQpO1xuICAgICAgdXBkYXRlUHVibGljU3RhdGUoKTtcbiAgICB9LFxuICAgIG9uRm9jdXNDaGFuZ2VkOiAoY2FzZUlkOiBDYXNlSWQpID0+IHtcbiAgICAgIGZvY3VzZWRDYXNlSWQgPSBjYXNlSWQ7XG4gICAgICB1cGRhdGVQdWJsaWNTdGF0ZSgpO1xuICAgIH0sXG4gICAgb25TY2VuZVJlYWR5OiAoKSA9PiB7XG4gICAgICB1aS51cGRhdGVIdWQoKTtcbiAgICAgIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgLy8gSHlkcmF0ZSBzYXZlZCBjYW1wYWlnbiBwcm9ncmVzcyBpZiBhbnkgZXhpc3RzXG4gIHNhdmUgPSBhd2FpdCBsb2FkQ2FtcGFpZ25TYXZlKCk7XG4gIHVpLnNldENvbnRpbnVlVmlzaWJsZShzYXZlLndvblByZWNlZGVudHMubGVuZ3RoID4gMCAmJiAhc2F2ZS53b25QcmVjZWRlbnRzLmluY2x1ZGVzKCdicm93bicpKTtcbiAgdWkudXBkYXRlSHVkKCk7XG5cbiAgYmluZENhbXBhaWduQXV0b1NhdmUoKCkgPT4gc2F2ZSk7XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxOTBlMGEnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICByb3VuZFBpeGVsczogZmFsc2UsXG4gICAgfSxcbiAgICBzY2VuZTogW2Rlc2tTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEdyYWNlZnVsIFdlYkdMIGNvbnRleHQgbG9zcyBoYW5kbGluZ1xuICBwaGFzZXJHYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgc3RhdGU6IHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHNjb3JlOiBzYXZlLnNjb3JlLFxuICAgICAgbGl2ZXM6IDUsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgd29uUHJlY2VkZW50czogWy4uLnNhdmUud29uUHJlY2VkZW50c10sXG4gICAgICAgIHByb2plY3RlZFVuYW5pbWl0eTogY29tcHV0ZVByb2plY3RlZFVuYW5pbWl0eShzYXZlLndvblByZWNlZGVudHMpLFxuICAgICAgICBhY3RpdmVDYXNlSWQ6IG51bGwsXG4gICAgICAgIGZvY3VzZWRDYXNlSWQsXG4gICAgICAgIG91dGNvbWU6ICdub25lJyxcbiAgICAgIH0sXG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBkZXNrU2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgICAgdXBkYXRlUHVibGljU3RhdGUoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgaWYgKCFwYXVzZWQpIHtcbiAgICAgICAgcGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnRGVza1NjZW5lJyk7XG4gICAgICB9XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBpZiAocGF1c2VkKSB7XG4gICAgICAgIHBhdXNlZCA9IGZhbHNlO1xuICAgICAgICBwaGFzZXJHYW1lLnNjZW5lLnJlc3VtZSgnRGVza1NjZW5lJyk7XG4gICAgICB9XG4gICAgfSxcbiAgICBvcGVuQ2FzZShjYXNlSWQ6IENhc2VJZCkge1xuICAgICAgaWYgKHNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBzY3JlZW4gPSAncGxheWluZyc7XG4gICAgICAgIHVpLnNldFNjcmVlbigncGxheWluZycpO1xuICAgICAgfVxuICAgICAgdWkub3BlbkNhc2UoY2FzZUlkKTtcbiAgICAgIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG4gICAgfSxcbiAgICBzdGFydENhbXBhaWduKCkge1xuICAgICAgc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgdWkuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gICAgICB1aS51cGRhdGVIdWQoKTtcbiAgICAgIGRlc2tTY2VuZS5yZWZyZXNoVmlzdWFsU3RhdGVzKCk7XG4gICAgICB1cGRhdGVQdWJsaWNTdGF0ZSgpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG4gIHVwZGF0ZVB1YmxpY1N0YXRlKCk7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQ0FTRV9PUkRFUixcbiAgR1JBRFVBVEVfQ0FTRV9JRFMsXG4gIExFR0FMX0NBU0VTLFxuICBjb21wdXRlUHJvamVjdGVkVW5hbmltaXR5LFxufSBmcm9tICcuLi9kYXRhL2Nhc2VzJztcbmltcG9ydCB0eXBlIHsgQ2FzZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgQ2FzZU5vZGVWaXN1YWwge1xuICBpZDogQ2FzZUlkO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHZvbHVtZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBzZWFsOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGdsb3dSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHBsYXRlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgdGl0bGVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgeWVhclRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0dXNUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgaGl0Wm9uZTogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIER1c3RNb3RlIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBiYXNlQWxwaGE6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBEZXNrU2NlbmVCcmlkZ2Uge1xuICBnZXRXb25QcmVjZWRlbnRzOiAoKSA9PiBDYXNlSWRbXTtcbiAgaXNJbnRlcmFjdGl2ZUFsbG93ZWQ6ICgpID0+IGJvb2xlYW47XG4gIG9uU2VsZWN0Q2FzZTogKGNhc2VJZDogQ2FzZUlkKSA9PiB2b2lkO1xuICBvbkZvY3VzQ2hhbmdlZD86IChjYXNlSWQ6IENhc2VJZCkgPT4gdm9pZDtcbiAgb25TY2VuZVJlYWR5OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgRGVza1NjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBicmlkZ2UhOiBEZXNrU2NlbmVCcmlkZ2U7XG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcHJvcEdhdmVsITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHByb3BTY2FsZXMhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcHJvcEJyaWVmcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsaW5rR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcHVsc2VHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBieXBhc3NMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgbm9kZXMgPSBuZXcgTWFwPENhc2VJZCwgQ2FzZU5vZGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgZHVzdE1vdGVzOiBEdXN0TW90ZVtdID0gW107XG4gIHByaXZhdGUgZm9jdXNlZEluZGV4ID0gMTsgLy8gRGVmYXVsdHMgdG8gR2FpbmVzIChpbmRleCAxKVxuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIGhvdmVyZWRJZDogQ2FzZUlkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZ2FtZXBhZENvb2xkb3duID0gMDtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdEZXNrU2NlbmUnIH0pO1xuICB9XG5cbiAgc2V0QnJpZGdlKGJyaWRnZTogRGVza1NjZW5lQnJpZGdlKTogdm9pZCB7XG4gICAgdGhpcy5icmlkZ2UgPSBicmlkZ2U7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZGVza19iZycsICdhc3NldHMvYmFja2dyb3VuZHMvZGVza19iZy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xhd192b2x1bWUnLCAnYXNzZXRzL3Nwcml0ZXMvbGF3X3ZvbHVtZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xhd192b2x1bWVfYnJvd24nLCAnYXNzZXRzL3Nwcml0ZXMvbGF3X3ZvbHVtZV9icm93bi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xhd192b2x1bWVfcGxlc3N5JywgJ2Fzc2V0cy9zcHJpdGVzL2xhd192b2x1bWVfcGxlc3N5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2F2ZWwnLCAnYXNzZXRzL3Nwcml0ZXMvZ2F2ZWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzY2FsZXNfanVzdGljZScsICdhc3NldHMvc3ByaXRlcy9zY2FsZXNfanVzdGljZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JyaWVmX3N0YWNrJywgJ2Fzc2V0cy9zcHJpdGVzL2JyaWVmX3N0YWNrLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2F4X3NlYWwnLCAnYXNzZXRzL3Nwcml0ZXMvd2F4X3NlYWwucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ub2Rlcy5jbGVhcigpO1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLmhvdmVyZWRJZCA9IG51bGw7XG4gICAgdGhpcy5mb2N1c2VkSW5kZXggPSAxO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBkZXNrXG4gICAgdGhpcy5iZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdkZXNrX2JnJykuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyAyLiBBbWJpZW50IGRlc2sgcHJvcHMgKHBvc2l0aW9uZWQgbmVhciBjb3JuZXJzIGluIGxheW91dClcbiAgICB0aGlzLnByb3BTY2FsZXMgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnc2NhbGVzX2p1c3RpY2UnKS5zZXRPcmlnaW4oMC41KS5zZXRBbHBoYSgwLjkyKTtcbiAgICB0aGlzLnByb3BHYXZlbCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdnYXZlbCcpLnNldE9yaWdpbigwLjUpLnNldEFscGhhKDAuOTQpO1xuICAgIHRoaXMucHJvcEJyaWVmcyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdicmllZl9zdGFjaycpLnNldE9yaWdpbigwLjUpLnNldEFscGhhKDAuOTIpO1xuXG4gICAgLy8gMy4gUHJlY2VkZW50LWxpbmsgZGlhZ3JhbSBncmFwaGljcyBsYXllcnNcbiAgICB0aGlzLmxpbmtHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5wdWxzZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgIHRoaXMuYnlwYXNzTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ0RJUkVDVCBLLTEyIENIQUxMRU5HRSAoUklTS1MgRlJBQ1RVUkVEIFJVTElORyknLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjJiODgwJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg0MiwgMTYsIDEyLCAwLjg0KScsXG4gICAgICAgIHBhZGRpbmc6IHsgbGVmdDogOCwgcmlnaHQ6IDgsIHRvcDogMywgYm90dG9tOiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNSk7XG5cbiAgICAvLyA0LiBDcmVhdGUgdGhlIDUgaW50ZXJhY3RpdmUgY2FzZSB2b2x1bWUgbm9kZXNcbiAgICBmb3IgKGNvbnN0IGlkIG9mIENBU0VfT1JERVIpIHtcbiAgICAgIHRoaXMuY3JlYXRlQ2FzZU5vZGUoaWQpO1xuICAgIH1cblxuICAgIC8vIDUuIFN1YnRsZSB3YXJtIGR1c3QgbW90ZXMgZmxvYXRpbmcgaW4gYmFua2VyJ3MgbGFtcCBsaWdodFxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjI7IGkrKykge1xuICAgICAgY29uc3QgbW90ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2Vlbig2MCwgTWF0aC5tYXgoMjAwLCB0aGlzLnNjYWxlLndpZHRoIC0gNjApKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDYwLCBNYXRoLm1heCgyMDAsIHRoaXMuc2NhbGUuaGVpZ2h0IC0gNjApKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS4yLCAyLjgpLFxuICAgICAgICAgIDB4ZjdkODhiLFxuICAgICAgICAgIDAuMjIsXG4gICAgICAgIClcbiAgICAgICAgLnNldERlcHRoKDIwKTtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IG1vdGUsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIDYpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC01LCAtMS41KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICAgIGJhc2VBbHBoYTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMTIsIDAuMzQpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gNi4gS2V5Ym9hcmQgbmF2aWdhdGlvbiAoTGVmdC9SaWdodCArIEVudGVyL1NwYWNlKVxuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUxFRlQnLCAoKSA9PiB0aGlzLnNoaWZ0Rm9jdXMoLTEpKTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1BJywgKCkgPT4gdGhpcy5zaGlmdEZvY3VzKC0xKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tUklHSFQnLCAoKSA9PiB0aGlzLnNoaWZ0Rm9jdXMoMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUQnLCAoKSA9PiB0aGlzLnNoaWZ0Rm9jdXMoMSkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUVOVEVSJywgKCkgPT4gdGhpcy5hY3RpdmF0ZUZvY3VzZWQoKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tU1BBQ0UnLCAoKSA9PiB0aGlzLmFjdGl2YXRlRm9jdXNlZCgpKTtcblxuICAgIC8vIDcuIFJlc3BvbnNpdmUgbGF5b3V0ICYgY2xlYW4gc2h1dGRvd24gdW5zdWJzY3JpYmVcbiAgICB0aGlzLmxheW91dFNjZW5lKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlZnJlc2hWaXN1YWxTdGF0ZXMoKTtcblxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICAgIHRoaXMucmVmcmVzaFZpc3VhbFN0YXRlcygpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgICAgdGhpcy5yZXNpemVIYW5kbGVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5icmlkZ2U/Lm9uU2NlbmVSZWFkeSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVDYXNlTm9kZShpZDogQ2FzZUlkKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gTEVHQUxfQ0FTRVNbaWRdO1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMCk7XG5cbiAgICBjb25zdCBnbG93UmluZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29udGFpbmVyLmFkZChnbG93UmluZyk7XG5cbiAgICBjb25zdCB0ZXhLZXkgPVxuICAgICAgaWQgPT09ICdicm93bidcbiAgICAgICAgPyAnbGF3X3ZvbHVtZV9icm93bidcbiAgICAgICAgOiBpZCA9PT0gJ3BsZXNzeSdcbiAgICAgICAgICA/ICdsYXdfdm9sdW1lX3BsZXNzeSdcbiAgICAgICAgICA6ICdsYXdfdm9sdW1lJztcblxuICAgIGNvbnN0IHZvbHVtZSA9IHRoaXMuYWRkLmltYWdlKDAsIC0xNCwgdGV4S2V5KS5zZXRPcmlnaW4oMC41KTtcbiAgICBjb250YWluZXIuYWRkKHZvbHVtZSk7XG5cbiAgICBjb25zdCBzZWFsID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgyNCwgMTQsICd3YXhfc2VhbCcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRTY2FsZSgwLjI0KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnRhaW5lci5hZGQoc2VhbCk7XG5cbiAgICBjb25zdCBwbGF0ZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb250YWluZXIuYWRkKHBsYXRlQmcpO1xuXG4gICAgY29uc3QgdGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDU2LCBkZWYuc2hvcnROYW1lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjZlZGQ5JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb250YWluZXIuYWRkKHRpdGxlVGV4dCk7XG5cbiAgICBjb25zdCB5ZWFyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCA3NCwgYCR7ZGVmLnllYXJ9YCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2U1YmU2NycsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZCh5ZWFyVGV4dCk7XG5cbiAgICBjb25zdCBzdGF0dXNUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC03NiwgZGVmLnN0ZXBMYWJlbC5zcGxpdCgnXHUyMDIyJylbMF0udHJpbSgpLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmNWU4Y2MnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI4LCAxNSwgMTAsIDAuODgpJyxcbiAgICAgICAgcGFkZGluZzogeyBsZWZ0OiA3LCByaWdodDogNywgdG9wOiAyLCBib3R0b206IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZChzdGF0dXNUZXh0KTtcblxuICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgLnpvbmUoMCwgMCwgMTUyLCAxODQpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGNvbnRhaW5lci5hZGQoaGl0Wm9uZSk7XG5cbiAgICBoaXRab25lLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5icmlkZ2U/LmlzSW50ZXJhY3RpdmVBbGxvd2VkKCkpIHJldHVybjtcbiAgICAgIHRoaXMuaG92ZXJlZElkID0gaWQ7XG4gICAgICB0aGlzLmZvY3VzZWRJbmRleCA9IENBU0VfT1JERVIuaW5kZXhPZihpZCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB2b2x1bWUsXG4gICAgICAgIHk6IC0yMCxcbiAgICAgICAgZHVyYXRpb246IDE0MCxcbiAgICAgICAgZWFzZTogJ1NpbmUuZWFzZU91dCcsXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5ob3ZlcmVkSWQgPT09IGlkKSB0aGlzLmhvdmVyZWRJZCA9IG51bGw7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB2b2x1bWUsXG4gICAgICAgIHk6IC0xNCxcbiAgICAgICAgZHVyYXRpb246IDE1MCxcbiAgICAgICAgZWFzZTogJ1NpbmUuZWFzZU91dCcsXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmJyaWRnZT8uaXNJbnRlcmFjdGl2ZUFsbG93ZWQoKSkgcmV0dXJuO1xuICAgICAgdGhpcy5mb2N1c2VkSW5kZXggPSBDQVNFX09SREVSLmluZGV4T2YoaWQpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogY29udGFpbmVyLFxuICAgICAgICBzY2FsZVg6IDAuOTUsXG4gICAgICAgIHNjYWxlWTogMC45NSxcbiAgICAgICAgZHVyYXRpb246IDcwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5icmlkZ2Uub25TZWxlY3RDYXNlKGlkKTtcbiAgICB9KTtcblxuICAgIHRoaXMubm9kZXMuc2V0KGlkLCB7XG4gICAgICBpZCxcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIHZvbHVtZSxcbiAgICAgIHNlYWwsXG4gICAgICBnbG93UmluZyxcbiAgICAgIHBsYXRlQmcsXG4gICAgICB0aXRsZVRleHQsXG4gICAgICB5ZWFyVGV4dCxcbiAgICAgIHN0YXR1c1RleHQsXG4gICAgICBoaXRab25lLFxuICAgICAgeDogMCxcbiAgICAgIHk6IDAsXG4gICAgICBiYXNlU2NhbGU6IDAuMzQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNoaWZ0Rm9jdXMoZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5icmlkZ2U/LmlzSW50ZXJhY3RpdmVBbGxvd2VkKCkpIHJldHVybjtcbiAgICB0aGlzLmZvY3VzZWRJbmRleCA9ICh0aGlzLmZvY3VzZWRJbmRleCArIGRlbHRhICsgQ0FTRV9PUkRFUi5sZW5ndGgpICUgQ0FTRV9PUkRFUi5sZW5ndGg7XG4gICAgdGhpcy5ob3ZlcmVkSWQgPSBDQVNFX09SREVSW3RoaXMuZm9jdXNlZEluZGV4XTtcbiAgICB0aGlzLmJyaWRnZT8ub25Gb2N1c0NoYW5nZWQ/Lih0aGlzLmhvdmVyZWRJZCk7XG4gIH1cblxuICBwcml2YXRlIGFjdGl2YXRlRm9jdXNlZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYnJpZGdlPy5pc0ludGVyYWN0aXZlQWxsb3dlZCgpKSByZXR1cm47XG4gICAgY29uc3QgaWQgPSBDQVNFX09SREVSW3RoaXMuZm9jdXNlZEluZGV4XTtcbiAgICBpZiAoaWQpIHRoaXMuYnJpZGdlLm9uU2VsZWN0Q2FzZShpZCk7XG4gIH1cblxuICBsYXlvdXRTY2VuZSh3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZykgcmV0dXJuO1xuXG4gICAgLy8gQ292ZXIgZnVsbCB2aWV3cG9ydCBjbGVhbmx5XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHcgLyAyMDQ4LCBoIC8gMTAyNCk7XG4gICAgdGhpcy5iZy5zZXRQb3NpdGlvbih3ICogMC41LCBoICogMC41KS5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIGNvbnN0IGNvbXBhY3QgPSB3IDwgODgwIHx8IGggPCA0ODA7XG4gICAgY29uc3QgcG9ydHJhaXQgPSBoID4gdyAqIDEuMDU7XG5cbiAgICAvLyBQb3NpdGlvbiBkZWNvcmF0aXZlIG1pZC1jZW50dXJ5IGNvdXJ0cm9vbSBwcm9wcyBpbiBzYWZlIGRlc2sgY29ybmVyc1xuICAgIGNvbnN0IHByb3BTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKHcsIGgpIC8gMTQ1MCwgMC4yMiwgMC40NCk7XG4gICAgdGhpcy5wcm9wU2NhbGVzXG4gICAgICAuc2V0UG9zaXRpb24odyAqIDAuMTQsIGggKiAwLjg1KVxuICAgICAgLnNldFNjYWxlKHByb3BTY2FsZSAqIDEuMDUpXG4gICAgICAuc2V0VmlzaWJsZSghcG9ydHJhaXQpO1xuICAgIHRoaXMucHJvcEdhdmVsXG4gICAgICAuc2V0UG9zaXRpb24odyAqIDAuODYsIGggKiAwLjg0KVxuICAgICAgLnNldFNjYWxlKHByb3BTY2FsZSAqIDAuOTIpXG4gICAgICAuc2V0VmlzaWJsZSghcG9ydHJhaXQpO1xuICAgIHRoaXMucHJvcEJyaWVmc1xuICAgICAgLnNldFBvc2l0aW9uKHcgKiAwLjg3LCBoICogMC4yNClcbiAgICAgIC5zZXRTY2FsZShwcm9wU2NhbGUgKiAwLjgyKVxuICAgICAgLnNldFZpc2libGUoIWNvbXBhY3QgJiYgIXBvcnRyYWl0KTtcblxuICAgIC8vIFBvc2l0aW9uIHRoZSA1IGNocm9ub2xvZ2ljYWwgY2FzZSBub2RlcyBhbG9uZyBhIHN0YXRlbHkgYXJjIGFjcm9zcyB0aGUgZ3JlZW4gbGVhdGhlciBibG90dGVyXG4gICAgY29uc3Qgbm9kZVNjYWxlID0gcG9ydHJhaXRcbiAgICAgID8gUGhhc2VyLk1hdGguQ2xhbXAodyAvIDEwNTAsIDAuMjQsIDAuMzQpXG4gICAgICA6IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKHcgLyAxMzgwLCBoIC8gNzIwKSwgMC4yNCwgMC40MSk7XG5cbiAgICBjb25zdCBsZWZ0TWFyZ2luID0gcG9ydHJhaXQgPyB3ICogMC4xNSA6IHcgKiAwLjEzO1xuICAgIGNvbnN0IHJpZ2h0TWFyZ2luID0gcG9ydHJhaXQgPyB3ICogMC44NSA6IHcgKiAwLjg3O1xuICAgIGNvbnN0IHNwYW5YID0gcmlnaHRNYXJnaW4gLSBsZWZ0TWFyZ2luO1xuICAgIGNvbnN0IGNlbnRlclkgPSBoICogKGNvbXBhY3QgPyAwLjU0IDogMC41Mik7XG4gICAgY29uc3QgYXJjTGlmdCA9IHBvcnRyYWl0ID8gaCAqIDAuMDggOiBoICogMC4wNztcblxuICAgIC8vIE5vcm1hbGl6ZWQgY3VydmUgb2Zmc2V0cyBmb3IgUGxlc3N5LCBHYWluZXMsIFN3ZWF0dCwgTWNMYXVyaW4sIEJyb3duXG4gICAgY29uc3QgeU9mZnNldHMgPSBbMC4yNSwgLTAuNDUsIC0wLjg1LCAtMC40NSwgMC4yNV07XG5cbiAgICBDQVNFX09SREVSLmZvckVhY2goKGlkLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChpZCk7XG4gICAgICBpZiAoIW5vZGUpIHJldHVybjtcbiAgICAgIGNvbnN0IHQgPSBpZHggLyAoQ0FTRV9PUkRFUi5sZW5ndGggLSAxKTtcbiAgICAgIGNvbnN0IG54ID0gbGVmdE1hcmdpbiArIHNwYW5YICogdDtcbiAgICAgIGNvbnN0IG55ID0gY2VudGVyWSArIHlPZmZzZXRzW2lkeF0gKiBhcmNMaWZ0O1xuICAgICAgbm9kZS54ID0gbng7XG4gICAgICBub2RlLnkgPSBueTtcbiAgICAgIG5vZGUuY29udGFpbmVyLnNldFBvc2l0aW9uKG54LCBueSk7XG5cbiAgICAgIC8vIEtlZXAgYWxsIGxlYXRoZXIgdm9sdW1lcyB2aXN1YWxseSBtYXRjaGVkIGluIGJvZHkgaGVpZ2h0ICh+MzE3cHggYmFzZSB2cyAzMjdweCBQbGVzc3kpXG4gICAgICBjb25zdCBib2R5UmF0aW8gPSBpZCA9PT0gJ3BsZXNzeScgPyAzMTcgLyAzMjcgOiAxO1xuICAgICAgbm9kZS5iYXNlU2NhbGUgPSBub2RlU2NhbGUgKiBib2R5UmF0aW87XG4gICAgICBub2RlLnZvbHVtZS5zZXRTY2FsZShub2RlLmJhc2VTY2FsZSk7XG4gICAgICBub2RlLnNlYWwuc2V0UG9zaXRpb24obm9kZVNjYWxlICogNzYsIG5vZGVTY2FsZSAqIDQ0KS5zZXRTY2FsZShub2RlU2NhbGUgKiAwLjcyKTtcblxuICAgICAgY29uc3QgcGxhdGVXID0gTWF0aC5yb3VuZChQaGFzZXIuTWF0aC5DbGFtcChzcGFuWCAqIDAuMjEsIDEwOCwgMTcyKSk7XG4gICAgICBjb25zdCBwbGF0ZUggPSBjb21wYWN0ID8gMzYgOiA0MjtcbiAgICAgIGNvbnN0IHBsYXRlWSA9IG5vZGVTY2FsZSAqIDE3MjtcbiAgICAgIG5vZGUucGxhdGVCZy5jbGVhcigpO1xuICAgICAgbm9kZS5wbGF0ZUJnLmZpbGxTdHlsZSgweDE5MGUwOSwgMC45KTtcbiAgICAgIG5vZGUucGxhdGVCZy5saW5lU3R5bGUoMS41LCBpZCA9PT0gJ2Jyb3duJyA/IDB4ZjBjYzc0IDogMHg5Yzc0MmIsIDAuOSk7XG4gICAgICBub2RlLnBsYXRlQmcuZmlsbFJvdW5kZWRSZWN0KC1wbGF0ZVcgLyAyLCBwbGF0ZVksIHBsYXRlVywgcGxhdGVILCA1KTtcbiAgICAgIG5vZGUucGxhdGVCZy5zdHJva2VSb3VuZGVkUmVjdCgtcGxhdGVXIC8gMiwgcGxhdGVZLCBwbGF0ZVcsIHBsYXRlSCwgNSk7XG5cbiAgICAgIG5vZGUudGl0bGVUZXh0XG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEycHgnIDogJzE0cHgnKVxuICAgICAgICAuc2V0UG9zaXRpb24oMCwgcGxhdGVZICsgKGNvbXBhY3QgPyAxMSA6IDEzKSk7XG4gICAgICBub2RlLnllYXJUZXh0XG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEwLjVweCcgOiAnMTJweCcpXG4gICAgICAgIC5zZXRQb3NpdGlvbigwLCBwbGF0ZVkgKyAoY29tcGFjdCA/IDI1IDogMjkpKTtcbiAgICAgIG5vZGUuc3RhdHVzVGV4dFxuICAgICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/ICc5LjVweCcgOiAnMTAuNXB4JylcbiAgICAgICAgLnNldFBvc2l0aW9uKDAsIC1ub2RlU2NhbGUgKiAyMDgpO1xuXG4gICAgICBub2RlLmhpdFpvbmUuc2V0U2l6ZShNYXRoLm1heCgxMDAsIHBsYXRlVyksIG5vZGVTY2FsZSAqIDQ2MCk7XG4gICAgfSk7XG5cbiAgICAvLyBQb3NpdGlvbiB0aGUgZGlyZWN0IGJ5cGFzcyB3YXJuaW5nIGxhYmVsIGJlbmVhdGggdGhlIGJvdHRvbSBhcmMgYmV0d2VlbiBQbGVzc3kgYW5kIEJyb3duXG4gICAgdGhpcy5ieXBhc3NMYWJlbC5zZXRQb3NpdGlvbih3ICogMC41LCBjZW50ZXJZICsgYXJjTGlmdCAqIDEuOTUgKyAoY29tcGFjdCA/IDIyIDogMzQpKTtcbiAgICB0aGlzLmJ5cGFzc0xhYmVsLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTBweCcgOiAnMTEuNXB4Jyk7XG4gIH1cblxuICByZWZyZXNoVmlzdWFsU3RhdGVzKCk6IHZvaWQge1xuICAgIGNvbnN0IHdvbiA9IHRoaXMuYnJpZGdlID8gdGhpcy5icmlkZ2UuZ2V0V29uUHJlY2VkZW50cygpIDogW107XG4gICAgY29uc3QgZ3JhZENvdW50ID0gR1JBRFVBVEVfQ0FTRV9JRFMuZmlsdGVyKChpZCkgPT4gd29uLmluY2x1ZGVzKGlkKSkubGVuZ3RoO1xuICAgIGNvbnN0IGJyb3duV29uID0gd29uLmluY2x1ZGVzKCdicm93bicpO1xuICAgIGNvbnN0IHByb2plY3RlZCA9IGNvbXB1dGVQcm9qZWN0ZWRVbmFuaW1pdHkod29uKTtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgQ0FTRV9PUkRFUikge1xuICAgICAgY29uc3Qgbm9kZSA9IHRoaXMubm9kZXMuZ2V0KGlkKTtcbiAgICAgIGlmICghbm9kZSkgY29udGludWU7XG4gICAgICBjb25zdCBpc1dvbiA9IHdvbi5pbmNsdWRlcyhpZCk7XG5cbiAgICAgIG5vZGUuc2VhbC5zZXRWaXNpYmxlKGlzV29uKTtcblxuICAgICAgaWYgKGlkID09PSAncGxlc3N5Jykge1xuICAgICAgICBpZiAoYnJvd25Xb24pIHtcbiAgICAgICAgICBub2RlLnN0YXR1c1RleHQuc2V0VGV4dCgnT1ZFUlRVUk5FRCAoMTk1NCknKTtcbiAgICAgICAgICBub2RlLnN0YXR1c1RleHQuc2V0Q29sb3IoJyM4ZmQ0YTQnKTtcbiAgICAgICAgICBub2RlLnZvbHVtZS5zZXRBbHBoYSgwLjU1KTtcbiAgICAgICAgfSBlbHNlIGlmIChncmFkQ291bnQgPT09IDMpIHtcbiAgICAgICAgICBub2RlLnN0YXR1c1RleHQuc2V0VGV4dCgnU0VWRVJFTFkgRVJPREVEJyk7XG4gICAgICAgICAgbm9kZS5zdGF0dXNUZXh0LnNldENvbG9yKCcjZjBjMDc0Jyk7XG4gICAgICAgICAgbm9kZS52b2x1bWUuc2V0QWxwaGEoMC44KTtcbiAgICAgICAgfSBlbHNlIGlmIChncmFkQ291bnQgPiAwKSB7XG4gICAgICAgICAgbm9kZS5zdGF0dXNUZXh0LnNldFRleHQoJ0NSQUNLSU5HIEhVUkRMRScpO1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRDb2xvcignI2YwYTg3NCcpO1xuICAgICAgICAgIG5vZGUudm9sdW1lLnNldEFscGhhKDAuOTIpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRUZXh0KCdFTlRSRU5DSEVEIEhVUkRMRScpO1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRDb2xvcignI2YyOWI5YicpO1xuICAgICAgICAgIG5vZGUudm9sdW1lLnNldEFscGhhKDEpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGlkID09PSAnYnJvd24nKSB7XG4gICAgICAgIGlmIChicm93bldvbikge1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRUZXh0KCc5XHUyMDEzMCBVTkFOSU1PVVMnKTtcbiAgICAgICAgICBub2RlLnN0YXR1c1RleHQuc2V0Q29sb3IoJyNmNWQ2ODInKTtcbiAgICAgICAgfSBlbHNlIGlmIChncmFkQ291bnQgPT09IDMpIHtcbiAgICAgICAgICBub2RlLnN0YXR1c1RleHQuc2V0VGV4dCgnRklOQUxFIFx1MjAyMiA5XHUyMDEzMCBSRUFEWScpO1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRDb2xvcignIzliZjBiMycpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRUZXh0KGBGSU5BTEUgXHUyMDIyICR7cHJvamVjdGVkfVx1MjAxMyR7OSAtIHByb2plY3RlZH0gUklTS2ApO1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRDb2xvcignI2Y1YjQ4MicpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAoaXNXb24pIHtcbiAgICAgICAgICBub2RlLnN0YXR1c1RleHQuc2V0VGV4dCgnUFJFQ0VERU5UIFdPTicpO1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRDb2xvcignI2Y1ZDY4MicpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG5vZGUuc3RhdHVzVGV4dC5zZXRUZXh0KExFR0FMX0NBU0VTW2lkXS5zdGVwTGFiZWwuc3BsaXQoJ1x1MjAyMicpWzBdLnRyaW0oKS50b1VwcGVyQ2FzZSgpKTtcbiAgICAgICAgICBub2RlLnN0YXR1c1RleHQuc2V0Q29sb3IoJyNmNWU4Y2MnKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuYnlwYXNzTGFiZWwuc2V0VmlzaWJsZSghYnJvd25Xb24gJiYgZ3JhZENvdW50IDwgMyk7XG4gICAgdGhpcy5kcmF3UHJlY2VkZW50TGlua3MoKTtcbiAgfVxuXG4gIHBsYXlDYXNlV29uRWZmZWN0KGNhc2VJZDogQ2FzZUlkKTogdm9pZCB7XG4gICAgY29uc3Qgbm9kZSA9IHRoaXMubm9kZXMuZ2V0KGNhc2VJZCk7XG4gICAgaWYgKCFub2RlKSByZXR1cm47XG4gICAgbm9kZS5zZWFsLnNldFZpc2libGUodHJ1ZSk7XG4gICAgY29uc3QgdGFyZ2V0U2NhbGUgPSBub2RlLnNlYWwuc2NhbGVYO1xuICAgIG5vZGUuc2VhbC5zZXRTY2FsZSh0YXJnZXRTY2FsZSAqIDEuOSkuc2V0QWxwaGEoMC4yKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogbm9kZS5zZWFsLFxuICAgICAgc2NhbGVYOiB0YXJnZXRTY2FsZSxcbiAgICAgIHNjYWxlWTogdGFyZ2V0U2NhbGUsXG4gICAgICBhbHBoYTogMSxcbiAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIC8vIEdvbGRlbiBpbmstYW5kLWJyYXNzIGNlbGVicmF0b3J5IGJ1cnN0IHBhcnRpY2xlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDE2ICsgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0wLjEsIDAuMSk7XG4gICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDQ1LCA5NSk7XG4gICAgICBjb25zdCBwID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShub2RlLngsIG5vZGUueSwgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDIuNSwgNSksIDB4ZjVkNjgyLCAwLjk1KVxuICAgICAgICAuc2V0RGVwdGgoMjUpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogcCxcbiAgICAgICAgeDogbm9kZS54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCxcbiAgICAgICAgeTogbm9kZS55ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCxcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIHNjYWxlOiAwLjIsXG4gICAgICAgIGR1cmF0aW9uOiA1ODAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdQcmVjZWRlbnRMaW5rcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubGlua0dyYXBoaWNzKSByZXR1cm47XG4gICAgY29uc3Qgd29uID0gdGhpcy5icmlkZ2UgPyB0aGlzLmJyaWRnZS5nZXRXb25QcmVjZWRlbnRzKCkgOiBbXTtcbiAgICBjb25zdCBicm93bldvbiA9IHdvbi5pbmNsdWRlcygnYnJvd24nKTtcbiAgICBjb25zdCBncmFkQ291bnQgPSBHUkFEVUFURV9DQVNFX0lEUy5maWx0ZXIoKGlkKSA9PiB3b24uaW5jbHVkZXMoaWQpKS5sZW5ndGg7XG5cbiAgICB0aGlzLmxpbmtHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgLy8gMS4gU2VxdWVudGlhbCBhcHBlbGxhdGUgY2hhaW4gbGlua3M6IFBsZXNzeSAtPiBHYWluZXMgLT4gU3dlYXR0IC0+IE1jTGF1cmluIC0+IEJyb3duXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBDQVNFX09SREVSLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3QgYSA9IHRoaXMubm9kZXMuZ2V0KENBU0VfT1JERVJbaV0pITtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLm5vZGVzLmdldChDQVNFX09SREVSW2kgKyAxXSkhO1xuICAgICAgY29uc3QgbGlua0FjdGl2ZSA9XG4gICAgICAgIChpID09PSAwICYmIHdvbi5pbmNsdWRlcygnZ2FpbmVzJykpIHx8XG4gICAgICAgIChpID09PSAxICYmIHdvbi5pbmNsdWRlcygnZ2FpbmVzJykgJiYgd29uLmluY2x1ZGVzKCdzd2VhdHQnKSkgfHxcbiAgICAgICAgKGkgPT09IDIgJiYgd29uLmluY2x1ZGVzKCdzd2VhdHQnKSAmJiB3b24uaW5jbHVkZXMoJ21jbGF1cmluJykpIHx8XG4gICAgICAgIChpID09PSAzICYmIGdyYWRDb3VudCA9PT0gMyk7XG5cbiAgICAgIGlmIChsaW5rQWN0aXZlIHx8IGJyb3duV29uKSB7XG4gICAgICAgIC8vIE91dGVyIGdvbGRlbiBnbG93XG4gICAgICAgIHRoaXMubGlua0dyYXBoaWNzLmxpbmVTdHlsZSg5LCAweGU4Yjk1NCwgMC4yMik7XG4gICAgICAgIHRoaXMubGlua0dyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLmxpbmtHcmFwaGljcy5tb3ZlVG8oYS54LCBhLnkgLSAxMik7XG4gICAgICAgIHRoaXMubGlua0dyYXBoaWNzLmxpbmVUbyhiLngsIGIueSAtIDEyKTtcbiAgICAgICAgdGhpcy5saW5rR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIC8vIENyaXNwIGJyYXNzLWdvbGQgY29yZSBsaW5rXG4gICAgICAgIHRoaXMubGlua0dyYXBoaWNzLmxpbmVTdHlsZSgzLjIsIDB4ZjdkODgyLCAwLjk1KTtcbiAgICAgICAgdGhpcy5saW5rR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMubGlua0dyYXBoaWNzLm1vdmVUbyhhLngsIGEueSAtIDEyKTtcbiAgICAgICAgdGhpcy5saW5rR3JhcGhpY3MubGluZVRvKGIueCwgYi55IC0gMTIpO1xuICAgICAgICB0aGlzLmxpbmtHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBEb3JtYW50IGRhc2hlZCBibHVlcHJpbnQgbGluZVxuICAgICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMubGlua0dyYXBoaWNzLCBhLngsIGEueSAtIDEyLCBiLngsIGIueSAtIDEyLCAweGQ0YTY0YSwgMC4zNSwgOCwgNyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gRGlyZWN0IEstMTIgQnlwYXNzIEFyYyAoUGxlc3N5IC0+IEJyb3duKSB3aGVuIGdyYWR1YXRlIGNoYWluIGlzIGluY29tcGxldGVcbiAgICBpZiAoIWJyb3duV29uICYmIGdyYWRDb3VudCA8IDMpIHtcbiAgICAgIGNvbnN0IHBsZXNzeSA9IHRoaXMubm9kZXMuZ2V0KCdwbGVzc3knKSE7XG4gICAgICBjb25zdCBicm93biA9IHRoaXMubm9kZXMuZ2V0KCdicm93bicpITtcbiAgICAgIGNvbnN0IGN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwbGVzc3kueCwgcGxlc3N5LnkgKyA3MiksXG4gICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKChwbGVzc3kueCArIGJyb3duLngpICogMC41LCB0aGlzLmJ5cGFzc0xhYmVsLnkgKyA0KSxcbiAgICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoYnJvd24ueCwgYnJvd24ueSArIDcyKSxcbiAgICAgICk7XG4gICAgICBjb25zdCBwdHMgPSBjdXJ2ZS5nZXRQb2ludHMoNDIpO1xuICAgICAgdGhpcy5saW5rR3JhcGhpY3MubGluZVN0eWxlKDIuMiwgMHhkOTczNGUsIDAuNjIpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwdHMubGVuZ3RoIC0gMTsgaSArPSAyKSB7XG4gICAgICAgIHRoaXMubGlua0dyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLmxpbmtHcmFwaGljcy5tb3ZlVG8ocHRzW2ldLngsIHB0c1tpXS55KTtcbiAgICAgICAgdGhpcy5saW5rR3JhcGhpY3MubGluZVRvKHB0c1tpICsgMV0ueCwgcHRzW2kgKyAxXS55KTtcbiAgICAgICAgdGhpcy5saW5rR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZExpbmUoXG4gICAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICB4MjogbnVtYmVyLFxuICAgIHkyOiBudW1iZXIsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICBhbHBoYTogbnVtYmVyLFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlcixcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeDEsIHkxLCB4MiwgeTIpO1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihkaXN0IC8gKGRhc2hMZW4gKyBnYXBMZW4pKSk7XG4gICAgY29uc3QgZHggPSAoeDIgLSB4MSkgLyBkaXN0O1xuICAgIGNvbnN0IGR5ID0gKHkyIC0geTEpIC8gZGlzdDtcbiAgICBnLmxpbmVTdHlsZSgyLCBjb2xvciwgYWxwaGEpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IHN0ZXBzOyBpKyspIHtcbiAgICAgIGNvbnN0IHN0YXJ0ID0gaSAqIChkYXNoTGVuICsgZ2FwTGVuKTtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGRpc3QsIHN0YXJ0ICsgZGFzaExlbik7XG4gICAgICBpZiAoZW5kIDw9IHN0YXJ0KSBicmVhaztcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyh4MSArIGR4ICogc3RhcnQsIHkxICsgZHkgKiBzdGFydCk7XG4gICAgICBnLmxpbmVUbyh4MSArIGR4ICogZW5kLCB5MSArIGR5ICogZW5kKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHN0ZXBTaW11bGF0aW9uKGR0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHRTZWM7XG5cbiAgICAvLyAxLiBIYXJkd2FyZSBnYW1lcGFkIHBvbGxpbmdcbiAgICBpZiAodGhpcy5nYW1lcGFkQ29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLmdhbWVwYWRDb29sZG93biAtPSBkdFNlYztcbiAgICB9IGVsc2UgaWYgKHRoaXMuYnJpZGdlPy5pc0ludGVyYWN0aXZlQWxsb3dlZCgpICYmIG5hdmlnYXRvci5nZXRHYW1lcGFkcykge1xuICAgICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpO1xuICAgICAgY29uc3QgcGFkID0gcGFkcz8uWzBdO1xuICAgICAgaWYgKHBhZCkge1xuICAgICAgICBjb25zdCBheCA9IHBhZC5heGVzWzBdID8/IDA7XG4gICAgICAgIGlmIChheCA8IC0wLjUgfHwgcGFkLmJ1dHRvbnNbMTRdPy5wcmVzc2VkKSB7XG4gICAgICAgICAgdGhpcy5zaGlmdEZvY3VzKC0xKTtcbiAgICAgICAgICB0aGlzLmdhbWVwYWRDb29sZG93biA9IDAuMjI7XG4gICAgICAgIH0gZWxzZSBpZiAoYXggPiAwLjUgfHwgcGFkLmJ1dHRvbnNbMTVdPy5wcmVzc2VkKSB7XG4gICAgICAgICAgdGhpcy5zaGlmdEZvY3VzKDEpO1xuICAgICAgICAgIHRoaXMuZ2FtZXBhZENvb2xkb3duID0gMC4yMjtcbiAgICAgICAgfSBlbHNlIGlmIChwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCkge1xuICAgICAgICAgIHRoaXMuYWN0aXZhdGVGb2N1c2VkKCk7XG4gICAgICAgICAgdGhpcy5nYW1lcGFkQ29vbGRvd24gPSAwLjMyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gRHVzdCBtb3RlcyBnZW50bGUgZHJpZnRcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdE1vdGVzKSB7XG4gICAgICBtLnNwcml0ZS54ICs9IG0udnggKiBkdFNlYztcbiAgICAgIG0uc3ByaXRlLnkgKz0gbS52eSAqIGR0U2VjO1xuICAgICAgbS5zcHJpdGUuYWxwaGEgPSBtLmJhc2VBbHBoYSAqICgwLjY1ICsgMC4zNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEuNiArIG0ucGhhc2UpKTtcbiAgICAgIGlmIChtLnNwcml0ZS55IDwgMTApIG0uc3ByaXRlLnkgPSBoIC0gMTA7XG4gICAgICBpZiAobS5zcHJpdGUueCA8IDEwKSBtLnNwcml0ZS54ID0gdyAtIDEwO1xuICAgICAgaWYgKG0uc3ByaXRlLnggPiB3IC0gMTApIG0uc3ByaXRlLnggPSAxMDtcbiAgICB9XG5cbiAgICAvLyAzLiBQdWxzaW5nIGhhbG9zIG9uIHJlY29tbWVuZGVkIG5leHQgY2FzZSAmIGhvdmVyZWQgY2FzZSArIHRyYXZlbGluZyBsaWdodCBvcmJzIGFsb25nIHdvbiBsaW5rc1xuICAgIGNvbnN0IHdvbiA9IHRoaXMuYnJpZGdlID8gdGhpcy5icmlkZ2UuZ2V0V29uUHJlY2VkZW50cygpIDogW107XG4gICAgY29uc3QgbmV4dFJlY29tbWVuZGVkID1cbiAgICAgIEdSQURVQVRFX0NBU0VfSURTLmZpbmQoKGlkKSA9PiAhd29uLmluY2x1ZGVzKGlkKSkgPz9cbiAgICAgICh3b24uaW5jbHVkZXMoJ2Jyb3duJykgPyBudWxsIDogJ2Jyb3duJyk7XG5cbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDMuMik7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIENBU0VfT1JERVIpIHtcbiAgICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChpZCk7XG4gICAgICBpZiAoIW5vZGUpIGNvbnRpbnVlO1xuICAgICAgbm9kZS5nbG93UmluZy5jbGVhcigpO1xuXG4gICAgICBjb25zdCBpc1JlY29tbWVuZGVkID0gaWQgPT09IG5leHRSZWNvbW1lbmRlZDtcbiAgICAgIGNvbnN0IGlzSG92ZXJlZCA9IGlkID09PSB0aGlzLmhvdmVyZWRJZDtcbiAgICAgIGNvbnN0IGlzV29uID0gd29uLmluY2x1ZGVzKGlkKTtcblxuICAgICAgaWYgKGlzUmVjb21tZW5kZWQgfHwgaXNIb3ZlcmVkKSB7XG4gICAgICAgIGNvbnN0IHJhZGl1cyA9IG5vZGUuYmFzZVNjYWxlICogMTk1ICsgcHVsc2UgKiA2O1xuICAgICAgICBub2RlLmdsb3dSaW5nLmxpbmVTdHlsZShpc0hvdmVyZWQgPyAzLjUgOiAyLjUsIDB4ZjdkODgyLCBpc0hvdmVyZWQgPyAwLjg1IDogMC40NSArIHB1bHNlICogMC4zNSk7XG4gICAgICAgIG5vZGUuZ2xvd1Jpbmcuc3Ryb2tlQ2lyY2xlKDAsIC0xNCwgcmFkaXVzKTtcbiAgICAgIH0gZWxzZSBpZiAoaXNXb24pIHtcbiAgICAgICAgbm9kZS5nbG93UmluZy5saW5lU3R5bGUoMiwgMHhkNGE2NGEsIDAuMzgpO1xuICAgICAgICBub2RlLmdsb3dSaW5nLnN0cm9rZUNpcmNsZSgwLCAtMTQsIG5vZGUuYmFzZVNjYWxlICogMTgyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUcmF2ZWxpbmcgZ29sZGVuIHNwYXJrcyBhbG9uZyBmb3JnZWQgbGlua3NcbiAgICB0aGlzLnB1bHNlR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBjb25zdCBncmFkQ291bnQgPSBHUkFEVUFURV9DQVNFX0lEUy5maWx0ZXIoKGlkKSA9PiB3b24uaW5jbHVkZXMoaWQpKS5sZW5ndGg7XG4gICAgY29uc3QgYnJvd25Xb24gPSB3b24uaW5jbHVkZXMoJ2Jyb3duJyk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBDQVNFX09SREVSLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3QgbGlua0FjdGl2ZSA9XG4gICAgICAgIChpID09PSAwICYmIHdvbi5pbmNsdWRlcygnZ2FpbmVzJykpIHx8XG4gICAgICAgIChpID09PSAxICYmIHdvbi5pbmNsdWRlcygnZ2FpbmVzJykgJiYgd29uLmluY2x1ZGVzKCdzd2VhdHQnKSkgfHxcbiAgICAgICAgKGkgPT09IDIgJiYgd29uLmluY2x1ZGVzKCdzd2VhdHQnKSAmJiB3b24uaW5jbHVkZXMoJ21jbGF1cmluJykpIHx8XG4gICAgICAgIChpID09PSAzICYmIGdyYWRDb3VudCA9PT0gMykgfHxcbiAgICAgICAgYnJvd25Xb247XG4gICAgICBpZiAoIWxpbmtBY3RpdmUpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgYSA9IHRoaXMubm9kZXMuZ2V0KENBU0VfT1JERVJbaV0pITtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLm5vZGVzLmdldChDQVNFX09SREVSW2kgKyAxXSkhO1xuICAgICAgY29uc3QgdCA9ICh0aGlzLmVsYXBzZWQgKiAwLjQyICsgaSAqIDAuMjUpICUgMTtcbiAgICAgIGNvbnN0IHB4ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCB0KTtcbiAgICAgIGNvbnN0IHB5ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueSAtIDEyLCBiLnkgLSAxMiwgdCk7XG4gICAgICB0aGlzLnB1bHNlR3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZmMWMxLCAwLjkpO1xuICAgICAgdGhpcy5wdWxzZUdyYXBoaWNzLmZpbGxDaXJjbGUocHgsIHB5LCA0LjUpO1xuICAgICAgdGhpcy5wdWxzZUdyYXBoaWNzLmZpbGxTdHlsZSgweGYwY2M3NCwgMC4zMik7XG4gICAgICB0aGlzLnB1bHNlR3JhcGhpY3MuZmlsbENpcmNsZShweCwgcHksIDEwKTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQ2FzZUlkLCBMZWdhbENhc2VEZWYgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUkFEVUFURV9DQVNFX0lEUzogQ2FzZUlkW10gPSBbJ2dhaW5lcycsICdzd2VhdHQnLCAnbWNsYXVyaW4nXTtcblxuZXhwb3J0IGNvbnN0IExFR0FMX0NBU0VTOiBSZWNvcmQ8Q2FzZUlkLCBMZWdhbENhc2VEZWY+ID0ge1xuICBwbGVzc3k6IHtcbiAgICBpZDogJ3BsZXNzeScsXG4gICAgc3RlcExhYmVsOiAnRW50cmVuY2hlZCBIdXJkbGUgXHUyMDIyIDE4OTYnLFxuICAgIHNob3J0TmFtZTogJ1BsZXNzeSB2LiBGZXJndXNvbicsXG4gICAgZnVsbE5hbWU6ICdQbGVzc3kgdi4gRmVyZ3Vzb24gKDE4OTYpJyxcbiAgICB5ZWFyOiAxODk2LFxuICAgIGh1cmRsZUxhYmVsOiAnXHUyMDFDU2VwYXJhdGUgYnV0IEVxdWFsXHUyMDFEIERvY3RyaW5lJyxcbiAgICBjb250ZXh0OlxuICAgICAgJ0luIDE4OTYsIHRoZSBTdXByZW1lIENvdXJ0IHVwaGVsZCBMb3Vpc2lhbmFcdTIwMTlzIHNlZ3JlZ2F0aW9uIGxhdyBpbiBhIDdcdTIwMTMxIGRlY2lzaW9uLCBydWxpbmcgdGhhdCByYWNpYWxseSBzZXBhcmF0ZSBmYWNpbGl0aWVzIGRpZCBub3QgdmlvbGF0ZSB0aGUgRm91cnRlZW50aCBBbWVuZG1lbnQgc28gbG9uZyBhcyB0aGV5IHdlcmUgbm9taW5hbGx5IFx1MjAxQ2VxdWFsLlx1MjAxRCBGb3IgZGVjYWRlcywgc3RhdGVzIHVzZWQgUGxlc3N5IHRvIGRlZmVuZCBzZWdyZWdhdGVkIHNjaG9vbHMgYWNyb3NzIHRoZSBuYXRpb24uJyxcbiAgICBwcmVjZWRlbnRSdWxlOiAnTXVzdCBiZSBkaXNtYW50bGVkIHN0ZXAgYnkgc3RlcCB0aHJvdWdoIGdyYWR1YXRlLXNjaG9vbCBwcmVjZWRlbnRzIGJlZm9yZSBicmluZ2luZyBCcm93bi4nLFxuICAgIGp1c3RpY2VXZWlnaHQ6IDAsXG4gICAgcmVxdWlyZWRTZWxlY3Rpb25zOiAwLFxuICAgIGlzSHVyZGxlT25seTogdHJ1ZSxcbiAgICBhcmd1bWVudHM6IFtdLFxuICAgIHZpY3RvcnlTdW1tYXJ5OiAnJyxcbiAgICBoaXN0b3JpY2FsSW1wYWN0OlxuICAgICAgJ0p1c3RpY2UgSm9obiBNYXJzaGFsbCBIYXJsYW5cdTIwMTlzIGxvbmUgZGlzc2VudCBkZWNsYXJlZDogXHUyMDFDT3VyIENvbnN0aXR1dGlvbiBpcyBjb2xvci1ibGluZC5cdTIwMUQgVGh1cmdvb2QgTWFyc2hhbGxcdTIwMTlzIE5BQUNQIExlZ2FsIERlZmVuc2UgdGVhbSBzZXQgb3V0IHRvIG1ha2UgdGhhdCBkaXNzZW50IHRoZSBsYXcgb2YgdGhlIGxhbmQuJyxcbiAgfSxcblxuICBnYWluZXM6IHtcbiAgICBpZDogJ2dhaW5lcycsXG4gICAgc3RlcExhYmVsOiAnU3RlcCBJIFx1MjAyMiAxOTM4JyxcbiAgICBzaG9ydE5hbWU6ICdHYWluZXMgdi4gQ2FuYWRhJyxcbiAgICBmdWxsTmFtZTogJ01pc3NvdXJpIGV4IHJlbC4gR2FpbmVzIHYuIENhbmFkYSAoMTkzOCknLFxuICAgIHllYXI6IDE5MzgsXG4gICAgaHVyZGxlTGFiZWw6ICdPdXQtb2YtU3RhdGUgVHVpdGlvbiBMb29waG9sZScsXG4gICAgY29udGV4dDpcbiAgICAgICdMbG95ZCBHYWluZXMsIGEgcXVhbGlmaWVkIEJsYWNrIGdyYWR1YXRlLCB3YXMgZGVuaWVkIGFkbWlzc2lvbiB0byB0aGUgVW5pdmVyc2l0eSBvZiBNaXNzb3VyaSBMYXcgU2Nob29sIHNvbGVseSBiZWNhdXNlIG9mIGhpcyByYWNlLiBNaXNzb3VyaSBhcmd1ZWQgaXQgc2F0aXNmaWVkIFBsZXNzeSBieSBvZmZlcmluZyB0byBwYXkgaGlzIHR1aXRpb24gYXQgYSBsYXcgc2Nob29sIGluIGEgbmVpZ2hib3Jpbmcgc3RhdGUuJyxcbiAgICBwcmVjZWRlbnRSdWxlOiAnU3RhdGVzIG11c3QgcHJvdmlkZSBlcXVhbCBsZWdhbCBlZHVjYXRpb24gd2l0aGluIHRoZWlyIG93biBib3JkZXJzLicsXG4gICAganVzdGljZVdlaWdodDogMSxcbiAgICByZXF1aXJlZFNlbGVjdGlvbnM6IDIsXG4gICAgYXJndW1lbnRzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZ2FpbmVzX2VxdWFsX3Byb3RlY3Rpb24nLFxuICAgICAgICB0YWc6ICcxNHRoIEFtZW5kbWVudCcsXG4gICAgICAgIHRpdGxlOiAnSW4tU3RhdGUgQ29uc3RpdHV0aW9uYWwgRHV0eScsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdVbmRlciB0aGUgRm91cnRlZW50aCBBbWVuZG1lbnQsIE1pc3NvdXJpXHUyMDE5cyBkdXR5IHRvIHByb3ZpZGUgZXF1YWwgcHJvdGVjdGlvbiBhcHBsaWVzIGluc2lkZSBpdHMgb3duIGJvcmRlcnMgYW5kIGNhbm5vdCBiZSBleHBvcnRlZCB0byBuZWlnaGJvcmluZyBzdGF0ZXMuJyxcbiAgICAgICAgaXNEZWNpc2l2ZTogdHJ1ZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTogJycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2dhaW5lc19wZXJzb25hbF9yaWdodCcsXG4gICAgICAgIHRhZzogJ0VxdWFsIFByb3RlY3Rpb24nLFxuICAgICAgICB0aXRsZTogJ0luZGl2aWR1YWwgUmlnaHQgdG8gRXF1YWwgQWNjZXNzJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0lmIGEgc3RhdGUgcHJvdmlkZXMgYSBsYXcgc2Nob29sIGZvciB3aGl0ZSByZXNpZGVudHMsIGl0IG11c3QgZnVybmlzaCBhIHN1YnN0YW50aWFsbHkgZXF1YWwgbGF3IHNjaG9vbCBmb3IgQmxhY2sgcmVzaWRlbnRzIHdpdGhpbiB0aGUgc3RhdGVcdTIwMTRvciBhZG1pdCB0aGVtLicsXG4gICAgICAgIGlzRGVjaXNpdmU6IHRydWUsXG4gICAgICAgIG9iamVjdGlvbk5vdGU6ICcnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdnYWluZXNfc3RpcGVuZF9hdWRpdCcsXG4gICAgICAgIHRhZzogJ0Z1bmRpbmcgUHJvcG9zYWwnLFxuICAgICAgICB0aXRsZTogJ0luY3JlYXNlIE91dC1vZi1TdGF0ZSBTdGlwZW5kcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdBY2NlcHQgTWlzc291cmlcdTIwMTlzIG91dC1vZi1zdGF0ZSB0dWl0aW9uIHZvdWNoZXIgcHJvZ3JhbSBpZiB0aGUgbGVnaXNsYXR1cmUgYWRkcyB0cmF2ZWwgYW5kIGhvdXNpbmcgYWxsb3dhbmNlcy4nLFxuICAgICAgICBpc0RlY2lzaXZlOiBmYWxzZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTpcbiAgICAgICAgICAnQWNjZXB0aW5nIGhpZ2hlciBvdXQtb2Ytc3RhdGUgc3RpcGVuZHMgbGVhdmVzIE1pc3NvdXJpXHUyMDE5cyBzZWdyZWdhdGlvbiBsb29waG9sZSBpbnRhY3QgaW5zdGVhZCBvZiBlbmZvcmNpbmcgZXF1YWwgcmlnaHRzIHdpdGhpbiB0aGUgc3RhdGUuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZ2FpbmVzX2ltbWVkaWF0ZV9rMTInLFxuICAgICAgICB0YWc6ICdQcmVtYXR1cmUgTGVhcCcsXG4gICAgICAgIHRpdGxlOiAnRGVtYW5kIEltbWVkaWF0ZSBLLTEyIE92ZXJ0dXJuJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0J5cGFzcyBncmFkdWF0ZS1zY2hvb2wgZmFjdHMgYW5kIGFzayB0aGUgMTkzOCBDb3VydCB0byBpbW1lZGlhdGVseSBzdHJpa2UgZG93biBQbGVzc3kgaW4gZXZlcnkgZWxlbWVudGFyeSBzY2hvb2wgbmF0aW9ud2lkZS4nLFxuICAgICAgICBpc0RlY2lzaXZlOiBmYWxzZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTpcbiAgICAgICAgICAnVGhlIDE5MzggQ291cnQgcmVqZWN0ZWQgc3dlZXBpbmcgY2hhbGxlbmdlcyB0byBQbGVzc3kgd2l0aG91dCBpbmNyZW1lbnRhbCBsZWdhbCBncm91bmR3b3JrIGluIGhpZ2hlciBlZHVjYXRpb24uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICB2aWN0b3J5U3VtbWFyeTpcbiAgICAgICdUaGUgU3VwcmVtZSBDb3VydCBydWxlZCA2XHUyMDEzMiBmb3IgTGxveWQgR2FpbmVzLCBob2xkaW5nIHRoYXQgTWlzc291cmkgY291bGQgbm90IG91dHNvdXJjZSBpdHMgRm91cnRlZW50aCBBbWVuZG1lbnQgb2JsaWdhdGlvbnMgdG8gbmVpZ2hib3Jpbmcgc3RhdGVzLicsXG4gICAgaGlzdG9yaWNhbEltcGFjdDpcbiAgICAgICdQcmVjZWRlbnQgTGluayBGb3JnZWQgKCsxIEp1c3RpY2UpOiBGb3JjZWQgc3RhdGVzIHRvIGNvbmZyb250IHRoZSB1bnRlbmFibGUgY29zdCBvZiBkdXBsaWNhdGluZyBncmFkdWF0ZSBzY2hvb2xzLCBvcGVuaW5nIHRoZSBmaXJzdCBjcmFjayBpbiBQbGVzc3kuJyxcbiAgfSxcblxuICBzd2VhdHQ6IHtcbiAgICBpZDogJ3N3ZWF0dCcsXG4gICAgc3RlcExhYmVsOiAnU3RlcCBJSSBcdTIwMjIgMTk1MCcsXG4gICAgc2hvcnROYW1lOiAnU3dlYXR0IHYuIFBhaW50ZXInLFxuICAgIGZ1bGxOYW1lOiAnU3dlYXR0IHYuIFBhaW50ZXIgKDE5NTApJyxcbiAgICB5ZWFyOiAxOTUwLFxuICAgIGh1cmRsZUxhYmVsOiAnSGFzdHkgXHUyMDFDU2VwYXJhdGVcdTIwMUQgTGF3IFNjaG9vbCcsXG4gICAgY29udGV4dDpcbiAgICAgICdXaGVuIEhlbWFuIFN3ZWF0dCBhcHBsaWVkIHRvIHRoZSBVbml2ZXJzaXR5IG9mIFRleGFzIExhdyBTY2hvb2wsIFRleGFzIGhhc3RpbHkgY3JlYXRlZCBhIHRpbnkgc2VwYXJhdGUgbGF3IHNjaG9vbCBmb3IgQmxhY2sgc3R1ZGVudHMgaW4gcmVudGVkIGJhc2VtZW50IHJvb21zIGFuZCBjbGFpbWVkIGl0IHNhdGlzZmllZCBQbGVzc3lcdTIwMTlzIFx1MjAxQ3NlcGFyYXRlIGJ1dCBlcXVhbFx1MjAxRCB0ZXN0LicsXG4gICAgcHJlY2VkZW50UnVsZTogJ0ludGFuZ2libGUgZmFjdG9ycyBtYWtlIHNlcGFyYXRlIHByb2Zlc3Npb25hbCBzY2hvb2xzIGluaGVyZW50bHkgdW5lcXVhbC4nLFxuICAgIGp1c3RpY2VXZWlnaHQ6IDIsXG4gICAgcmVxdWlyZWRTZWxlY3Rpb25zOiAyLFxuICAgIGFyZ3VtZW50czogW1xuICAgICAge1xuICAgICAgICBpZDogJ3N3ZWF0dF9pbnRhbmdpYmxlcycsXG4gICAgICAgIHRhZzogJ0ludGFuZ2libGUgRXF1YWxpdHknLFxuICAgICAgICB0aXRsZTogJ1JlcHV0YXRpb24sIEZhY3VsdHkgJiBBbHVtbmkgTmV0d29yaycsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdFcXVhbCBsZWdhbCBlZHVjYXRpb24gZGVwZW5kcyBvbiBpbnRhbmdpYmxlIHF1YWxpdGllc1x1MjAxNGZhY3VsdHkgcHJlc3RpZ2UsIGxpYnJhcnkgZGVwdGgsIHRyYWRpdGlvbnMsIGFuZCBhbHVtbmkgaW5mbHVlbmNlXHUyMDE0dGhhdCBhIG1ha2VzaGlmdCBzZWdyZWdhdGVkIHNjaG9vbCBjYW5ub3QgcmVwbGljYXRlLicsXG4gICAgICAgIGlzRGVjaXNpdmU6IHRydWUsXG4gICAgICAgIG9iamVjdGlvbk5vdGU6ICcnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzd2VhdHRfY29tbXVuaXR5JyxcbiAgICAgICAgdGFnOiAnTGVnYWwgQ29tbXVuaXR5JyxcbiAgICAgICAgdGl0bGU6ICdFeGNsdXNpb24gZnJvbSB0aGUgTGVnYWwgUHJvZmVzc2lvbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdBIGxhdyBzY2hvb2wgY2Fubm90IG9wZXJhdGUgaW4gYW4gYWNhZGVtaWMgdmFjdXVtOyBpc29sYXRpbmcgU3dlYXR0IGZyb20gODUlIG9mIFRleGFzXHUyMDE5cyBmdXR1cmUgbGF3eWVycyBhbmQganVkZ2VzIGRlbmllcyBoaW0gZXF1YWwgbGVnYWwgdHJhaW5pbmcuJyxcbiAgICAgICAgaXNEZWNpc2l2ZTogdHJ1ZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTogJycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3N3ZWF0dF9icmlja19tb3J0YXInLFxuICAgICAgICB0YWc6ICdQaHlzaWNhbCBQYXJpdHknLFxuICAgICAgICB0aXRsZTogJ0RlbWFuZCBNYXRjaGluZyBCdWlsZGluZ3MgT25seScsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdMaW1pdCB0aGUgY2xhaW0gdG8gcGh5c2ljYWwgc3F1YXJlIGZvb3RhZ2UsIHRleHRib29rcywgYW5kIGNsYXNzcm9vbSBkZXNrcyBhdCB0aGUgc2VwYXJhdGUgVGV4YXMgbGF3IHNjaG9vbC4nLFxuICAgICAgICBpc0RlY2lzaXZlOiBmYWxzZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTpcbiAgICAgICAgICAnRm9jdXNpbmcgb25seSBvbiBicmlja3MgYW5kIG1vcnRhciBpbnZpdGVzIHN0YXRlcyB0byBmdW5kIHNlcGFyYXRlIGJ1aWxkaW5ncyB3aGlsZSBrZWVwaW5nIHNlZ3JlZ2F0aW9uIGxlZ2FsbHkgaW5zdWxhdGVkLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3N3ZWF0dF90dWl0aW9uX3JlZnVuZCcsXG4gICAgICAgIHRhZzogJ1RheCBSZW1lZHknLFxuICAgICAgICB0aXRsZTogJ1BldGl0aW9uIGZvciBTdGF0ZSBUYXggUmViYXRlcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdSZXF1ZXN0IHN0YXRlIHRheCByZWZ1bmRzIGZvciBCbGFjayB0YXhwYXllcnMgcmF0aGVyIHRoYW4gc2Vla2luZyBTd2VhdHRcdTIwMTlzIGFkbWlzc2lvbiB0byB0aGUgVW5pdmVyc2l0eSBvZiBUZXhhcy4nLFxuICAgICAgICBpc0RlY2lzaXZlOiBmYWxzZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTpcbiAgICAgICAgICAnRmluYW5jaWFsIHJlYmF0ZXMgZG8gbm90IGRpc21hbnRsZSBzZWdyZWdhdGVkIGFkbWlzc2lvbnMgb3IgZXN0YWJsaXNoIGEgY29uc3RpdHV0aW9uYWwgcHJlY2VkZW50IG9uIGludGFuZ2libGUgZXF1YWxpdHkuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICB2aWN0b3J5U3VtbWFyeTpcbiAgICAgICdJbiBhIHVuYW5pbW91cyA5XHUyMDEzMCBvcGluaW9uLCB0aGUgU3VwcmVtZSBDb3VydCBvcmRlcmVkIEhlbWFuIFN3ZWF0dCBhZG1pdHRlZCB0byB0aGUgVW5pdmVyc2l0eSBvZiBUZXhhcyBMYXcgU2Nob29sLCByZWNvZ25pemluZyB0aGF0IGludGFuZ2libGUgZmFjdG9ycyBkZWZpbmUgdHJ1ZSBlcXVhbGl0eS4nLFxuICAgIGhpc3RvcmljYWxJbXBhY3Q6XG4gICAgICAnUHJlY2VkZW50IExpbmsgRm9yZ2VkICgrMiBKdXN0aWNlcyk6IFByb3ZlZCB0aGF0IFx1MjAxQ3NlcGFyYXRlXHUyMDFEIGZhY2lsaXRpZXMgZmFpbCB0aGUgRm91cnRlZW50aCBBbWVuZG1lbnQgZXZlbiB3aGVuIHN0YXRlcyBwcm9taXNlIHBoeXNpY2FsIGZ1bmRpbmcuJyxcbiAgfSxcblxuICBtY2xhdXJpbjoge1xuICAgIGlkOiAnbWNsYXVyaW4nLFxuICAgIHN0ZXBMYWJlbDogJ1N0ZXAgSUlJIFx1MjAyMiAxOTUwJyxcbiAgICBzaG9ydE5hbWU6ICdNY0xhdXJpbiB2LiBPa2xhaG9tYScsXG4gICAgZnVsbE5hbWU6ICdNY0xhdXJpbiB2LiBPa2xhaG9tYSBTdGF0ZSBSZWdlbnRzICgxOTUwKScsXG4gICAgeWVhcjogMTk1MCxcbiAgICBodXJkbGVMYWJlbDogJ0luLVNjaG9vbCBBY2FkZW1pYyBJc29sYXRpb24nLFxuICAgIGNvbnRleHQ6XG4gICAgICAnQWRtaXR0ZWQgdG8gdGhlIFVuaXZlcnNpdHkgb2YgT2tsYWhvbWFcdTIwMTlzIGRvY3RvcmFsIHByb2dyYW0gdW5kZXIgY291cnQgb3JkZXIsIEdlb3JnZSBNY0xhdXJpbiB3YXMgZm9yY2VkIHRvIHNpdCBpbiBhbiBhbGNvdmUgb3V0c2lkZSB0aGUgY2xhc3Nyb29tLCBhdCBhIHJvcGVkLW9mZiBsaWJyYXJ5IGRlc2ssIGFuZCBhdCBhIHNlcGFyYXRlIGNhZmV0ZXJpYSB0YWJsZS4nLFxuICAgIHByZWNlZGVudFJ1bGU6ICdTdGF0ZS1lbmZvcmNlZCBzZXBhcmF0aW9uIGltcGFpcnMgbGVhcm5pbmcgYW5kIGltcG9zZXMgdW5jb25zdGl0dXRpb25hbCBzdGlnbWEuJyxcbiAgICBqdXN0aWNlV2VpZ2h0OiAyLFxuICAgIHJlcXVpcmVkU2VsZWN0aW9uczogMixcbiAgICBhcmd1bWVudHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtY2xhdXJpbl9leGNoYW5nZScsXG4gICAgICAgIHRhZzogJ0FjYWRlbWljIElzb2xhdGlvbicsXG4gICAgICAgIHRpdGxlOiAnSW1wYWlyZWQgU2Nob2xhcmx5IEV4Y2hhbmdlJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0ZvcmNpbmcgTWNMYXVyaW4gaW50byBoYWxsd2F5IGFsY292ZXMgYW5kIHNlcGFyYXRlIHRhYmxlcyBoYW5kaWNhcHMgaGlzIGFiaWxpdHkgdG8gc3R1ZHksIGVuZ2FnZSBpbiBkaXNjdXNzaW9uLCBhbmQgZXhjaGFuZ2UgaWRlYXMgd2l0aCBmZWxsb3cgc2Nob2xhcnMuJyxcbiAgICAgICAgaXNEZWNpc2l2ZTogdHJ1ZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTogJycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21jbGF1cmluX3N0aWdtYScsXG4gICAgICAgIHRhZzogJzE0dGggQW1lbmRtZW50JyxcbiAgICAgICAgdGl0bGU6ICdTdGF0ZS1TYW5jdGlvbmVkIEJhZGdlIG9mIEluZmVyaW9yaXR5JyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0V2ZW4gaW5zaWRlIHRoZSBzYW1lIGJ1aWxkaW5nLCBzdGF0ZS1tYW5kYXRlZCBzZWdyZWdhdGlvbiBtYXJrcyBhIHN0dWRlbnQgYXMgaW5mZXJpb3IsIHZpb2xhdGluZyB0aGUgRXF1YWwgUHJvdGVjdGlvbiBDbGF1c2UuJyxcbiAgICAgICAgaXNEZWNpc2l2ZTogdHJ1ZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTogJycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21jbGF1cmluX2Z1cm5pdHVyZScsXG4gICAgICAgIHRhZzogJ0ZhY2lsaXR5IFVwZ3JhZGUnLFxuICAgICAgICB0aXRsZTogJ0ltcHJvdmUgQWxjb3ZlIFNlYXRpbmcgJiBMaWdodGluZycsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdBc2sgdGhlIFJlZ2VudHMgdG8gZXF1aXAgTWNMYXVyaW5cdTIwMTlzIGhhbGx3YXkgYWxjb3ZlIHdpdGggYW4gaWRlbnRpY2FsIGRlc2ssIGxhbXAsIGFuZCBjbGVhcmVyIHNpZ2h0bGluZSB0byB0aGUgY2hhbGtib2FyZC4nLFxuICAgICAgICBpc0RlY2lzaXZlOiBmYWxzZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTpcbiAgICAgICAgICAnVXBncmFkaW5nIHRoZSBzZWdyZWdhdGVkIGFsY292ZSBtaXNzZXMgdGhlIGNvcmUgY29uc3RpdHV0aW9uYWwgaW5qdXJ5OiBmb3JjZWQgc2VwYXJhdGlvbiBpdHNlbGYgaW1wYWlycyBlZHVjYXRpb24uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWNsYXVyaW5fcmVtb3RlJyxcbiAgICAgICAgdGFnOiAnQWRtaW5pc3RyYXRpdmUgQ29tcHJvbWlzZScsXG4gICAgICAgIHRpdGxlOiAnQ29tcGxldGUgRGVncmVlIGJ5IE1haWwnLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnT2ZmZXIgdG8gZmluaXNoIGRvY3RvcmFsIHNlbWluYXJzIHZpYSB3cml0dGVuIGNvcnJlc3BvbmRlbmNlIHRvIGF2b2lkIGNhbXB1cyBjb25mbGljdC4nLFxuICAgICAgICBpc0RlY2lzaXZlOiBmYWxzZSxcbiAgICAgICAgb2JqZWN0aW9uTm90ZTpcbiAgICAgICAgICAnQ29ycmVzcG9uZGVuY2UgY291cnNlcyBzZXZlciBNY0xhdXJpbiBmcm9tIHRoZSBjbGFzc3Jvb20gZGlhbG9ndWUgY2VudHJhbCB0byBncmFkdWF0ZSBzdHVkeS4nLFxuICAgICAgfSxcbiAgICBdLFxuICAgIHZpY3RvcnlTdW1tYXJ5OlxuICAgICAgJ0RlY2lkZWQgdGhlIHNhbWUgZGF5IGFzIFN3ZWF0dCwgdGhlIENvdXJ0IHJ1bGVkIDlcdTIwMTMwIHRoYXQgT2tsYWhvbWFcdTIwMTlzIGluLXNjaG9vbCByZXN0cmljdGlvbnMgdW5jb25zdGl0dXRpb25hbGx5IGltcGFpcmVkIE1jTGF1cmluXHUyMDE5cyByaWdodCB0byBhbiBlcXVhbCBlZHVjYXRpb24uJyxcbiAgICBoaXN0b3JpY2FsSW1wYWN0OlxuICAgICAgJ1ByZWNlZGVudCBMaW5rIEZvcmdlZCAoKzIgSnVzdGljZXMpOiBFc3RhYmxpc2hlZCB0aGF0IHNlcGFyYXRpb24gaXRzZWxmXHUyMDE0ZXZlbiB3aXRoIHNoYXJlZCBidWlsZGluZ3MgYW5kIHByb2Zlc3NvcnNcdTIwMTRjYXVzZXMgdGFuZ2libGUgZWR1Y2F0aW9uYWwgaGFybS4nLFxuICB9LFxuXG4gIGJyb3duOiB7XG4gICAgaWQ6ICdicm93bicsXG4gICAgc3RlcExhYmVsOiAnQ29uc29saWRhdGVkIEZpbmFsZSBcdTIwMjIgMTk1NCcsXG4gICAgc2hvcnROYW1lOiAnQnJvd24gdi4gQm9hcmQnLFxuICAgIGZ1bGxOYW1lOiAnQnJvd24gdi4gQm9hcmQgb2YgRWR1Y2F0aW9uICgxOTU0KScsXG4gICAgeWVhcjogMTk1NCxcbiAgICBodXJkbGVMYWJlbDogJ092ZXJ0dXJuaW5nIFBsZXNzeSBpbiBLLTEyIFNjaG9vbHMnLFxuICAgIGNvbnRleHQ6XG4gICAgICAnQ29uc29saWRhdGluZyBmaXZlIGNhc2VzIGZyb20gS2Fuc2FzLCBTb3V0aCBDYXJvbGluYSwgVmlyZ2luaWEsIERlbGF3YXJlLCBhbmQgRC5DLiwgVGh1cmdvb2QgTWFyc2hhbGxcdTIwMTlzIE5BQUNQIHRlYW0gYnJpbmdzIHRoZSBkZWNpc2l2ZSBjaGFsbGVuZ2UgdG8gc2VncmVnYXRlZCBLLTEyIHB1YmxpYyBzY2hvb2xzIGJlZm9yZSBDaGllZiBKdXN0aWNlIEVhcmwgV2FycmVuXHUyMDE5cyBDb3VydC4nLFxuICAgIHByZWNlZGVudFJ1bGU6ICdTZXBhcmF0ZSBlZHVjYXRpb25hbCBmYWNpbGl0aWVzIGFyZSBpbmhlcmVudGx5IHVuZXF1YWwgdW5kZXIgdGhlIDE0dGggQW1lbmRtZW50LicsXG4gICAganVzdGljZVdlaWdodDogNCxcbiAgICByZXF1aXJlZFNlbGVjdGlvbnM6IDMsXG4gICAgaXNGaW5hbGU6IHRydWUsXG4gICAgYXJndW1lbnRzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYnJvd25fZG9sbF90ZXN0JyxcbiAgICAgICAgdGFnOiAnU29jaW9sb2dpY2FsIEV2aWRlbmNlJyxcbiAgICAgICAgdGl0bGU6ICdDbGFyayBEb2xsIFRlc3QgUHN5Y2hvbG9naWNhbCBTdHVkeScsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdQcmVzZW50IERycy4gS2VubmV0aCBhbmQgTWFtaWUgQ2xhcmtcdTIwMTlzIERvbGwgVGVzdCBmaW5kaW5ncyBwcm92aW5nIHNlZ3JlZ2F0ZWQgc2Nob29saW5nIGluZmxpY3RzIG1lYXN1cmFibGUgcHN5Y2hvbG9naWNhbCBoYXJtIGFuZCBmZWVsaW5ncyBvZiBpbmZlcmlvcml0eSBvbiB5b3VuZyBjaGlsZHJlbi4nLFxuICAgICAgICBpc0RlY2lzaXZlOiB0cnVlLFxuICAgICAgICBvYmplY3Rpb25Ob3RlOiAnJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYnJvd25faW5oZXJlbnRseV91bmVxdWFsJyxcbiAgICAgICAgdGFnOiAnMTR0aCBBbWVuZG1lbnQnLFxuICAgICAgICB0aXRsZTogJ1NlcGFyYXRlIElzIEluaGVyZW50bHkgVW5lcXVhbCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdCcmlkZ2Ugc29jaWFsIHNjaWVuY2Ugd2l0aCB0aGUgRXF1YWwgUHJvdGVjdGlvbiBDbGF1c2U6IHN0YXRlLW1hbmRhdGVkIHNlZ3JlZ2F0aW9uIGluIHB1YmxpYyBlZHVjYXRpb24gaXMgaW5oZXJlbnRseSB1bmVxdWFsLCByZWdhcmRsZXNzIG9mIGJ1ZGdldHMgb3IgYnVpbGRpbmdzLicsXG4gICAgICAgIGlzRGVjaXNpdmU6IHRydWUsXG4gICAgICAgIG9iamVjdGlvbk5vdGU6ICcnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdicm93bl9ncmFkdWF0ZV9jaGFpbicsXG4gICAgICAgIHRhZzogJ1ByZWNlZGVudCBCcmlkZ2UnLFxuICAgICAgICB0aXRsZTogJ0V4dGVuZCBHcmFkdWF0ZSBJbnRhbmdpYmxlLUhhcm0gUnVsaW5ncyB0byBLLTEyJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0FyZ3VlIHRoYXQgdGhlIGludGFuZ2libGUtZXF1YWxpdHkgYW5kIGFjYWRlbWljLWlzb2xhdGlvbiBwcmluY2lwbGVzIGVzdGFibGlzaGVkIGluIGdyYWR1YXRlIHNjaG9vbCBhcHBseSB3aXRoIGV2ZW4gZ3JlYXRlciBmb3JjZSB0byBpbXByZXNzaW9uYWJsZSBLLTEyIGNoaWxkcmVuLicsXG4gICAgICAgIGlzRGVjaXNpdmU6IHRydWUsXG4gICAgICAgIG9iamVjdGlvbk5vdGU6ICcnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdicm93bl9lcXVhbGl6ZV9mdW5kaW5nJyxcbiAgICAgICAgdGFnOiAnR3JhZHVhbGlzbSBUcmFwJyxcbiAgICAgICAgdGl0bGU6ICdFcXVhbGl6ZSBCdWRnZXRzIFVuZGVyIFBsZXNzeScsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdMZWF2ZSBQbGVzc3kgc3RhbmRpbmcgYW5kIGFzayB0aGUgQ291cnQgdG8gb3JkZXIgZXF1YWwgZnVuZGluZyBmb3Igc2VncmVnYXRlZCBCbGFjayBhbmQgd2hpdGUgZWxlbWVudGFyeSBzY2hvb2xzIG92ZXIgYSBkZWNhZGUuJyxcbiAgICAgICAgaXNEZWNpc2l2ZTogZmFsc2UsXG4gICAgICAgIG9iamVjdGlvbk5vdGU6XG4gICAgICAgICAgJ01lcmVseSBlcXVhbGl6aW5nIGJ1ZGdldHMgcHJlc2VydmVzIFx1MjAxQ3NlcGFyYXRlIGJ1dCBlcXVhbFx1MjAxRCBpbnN0ZWFkIG9mIHN0cmlraW5nIGRvd24gc2VncmVnYXRpb24gaXRzZWxmLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Jyb3duX3N0YXRlX2Rpc2NyZXRpb24nLFxuICAgICAgICB0YWc6ICdTdGF0ZXNcdTIwMTkgUmlnaHRzJyxcbiAgICAgICAgdGl0bGU6ICdEZWZlciB0byBMb2NhbCBTY2hvb2wgQm9hcmRzJyxcbiAgICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICAgJ0FsbG93IGVhY2ggc3RhdGUgbGVnaXNsYXR1cmUgdG8gZXZhbHVhdGUgd2hldGhlciBsb2NhbCBzY2hvb2wgc2VncmVnYXRpb24gY2F1c2VzIGVkdWNhdGlvbmFsIGhhcm0uJyxcbiAgICAgICAgaXNEZWNpc2l2ZTogZmFsc2UsXG4gICAgICAgIG9iamVjdGlvbk5vdGU6XG4gICAgICAgICAgJ0RlZmVycmluZyB0byBzdGF0ZSBzZWdyZWdhdGlvbiBsYXdzIHN1cnJlbmRlcnMgdGhlIEZvdXJ0ZWVudGggQW1lbmRtZW50XHUyMDE5cyBuYXRpb253aWRlIGd1YXJhbnRlZSBvZiBlcXVhbCBwcm90ZWN0aW9uLicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgdmljdG9yeVN1bW1hcnk6XG4gICAgICAnT24gTWF5IDE3LCAxOTU0LCBDaGllZiBKdXN0aWNlIEVhcmwgV2FycmVuIGRlbGl2ZXJlZCBhIHVuYW5pbW91cyA5XHUyMDEzMCBvcGluaW9uIGRlY2xhcmluZyB0aGF0IFx1MjAxQ2luIHRoZSBmaWVsZCBvZiBwdWJsaWMgZWR1Y2F0aW9uIHRoZSBkb2N0cmluZSBvZiBcdTIwMThzZXBhcmF0ZSBidXQgZXF1YWxcdTIwMTkgaGFzIG5vIHBsYWNlLlx1MjAxRCcsXG4gICAgaGlzdG9yaWNhbEltcGFjdDpcbiAgICAgICdCeSBtZXRob2RpY2FsbHkgd2lubmluZyBHYWluZXMsIFN3ZWF0dCwgYW5kIE1jTGF1cmluIGJlZm9yZSBicmluZ2luZyBCcm93biB3aXRoIHNvY2lvbG9naWNhbCBEb2xsIFRlc3QgZXZpZGVuY2UsIFRodXJnb29kIE1hcnNoYWxsXHUyMDE5cyB0ZWFtIGFjaGlldmVkIHRoZSBoaXN0b3JpYyA5XHUyMDEzMCB1bmFuaW1pdHkgbmVlZGVkIHRvIG92ZXJ0dXJuIFBsZXNzeSBpbiBwdWJsaWMgc2Nob29scy4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IENBU0VfT1JERVI6IENhc2VJZFtdID0gWydwbGVzc3knLCAnZ2FpbmVzJywgJ3N3ZWF0dCcsICdtY2xhdXJpbicsICdicm93biddO1xuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVByZWNlZGVudEp1c3RpY2VCb251cyh3b25QcmVjZWRlbnRzOiBDYXNlSWRbXSk6IG51bWJlciB7XG4gIGxldCBib251cyA9IDA7XG4gIGZvciAoY29uc3QgaWQgb2YgR1JBRFVBVEVfQ0FTRV9JRFMpIHtcbiAgICBpZiAod29uUHJlY2VkZW50cy5pbmNsdWRlcyhpZCkpIHtcbiAgICAgIGJvbnVzICs9IExFR0FMX0NBU0VTW2lkXS5qdXN0aWNlV2VpZ2h0O1xuICAgIH1cbiAgfVxuICByZXR1cm4gYm9udXM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlUHJvamVjdGVkVW5hbmltaXR5KHdvblByZWNlZGVudHM6IENhc2VJZFtdKTogbnVtYmVyIHtcbiAgLy8gQmFzZSA0IEp1c3RpY2VzIGFjaGlldmFibGUgZnJvbSBhIHN0cm9uZyBCcm93biBicmllZiArIHVwIHRvIDUgZnJvbSBncmFkdWF0ZSBwcmVjZWRlbnRzID0gOVxuICByZXR1cm4gTWF0aC5taW4oOSwgNCArIGNvbXB1dGVQcmVjZWRlbnRKdXN0aWNlQm9udXMod29uUHJlY2VkZW50cykpO1xufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAncGFwZXInXG4gIHwgJ2NsaWNrJ1xuICB8ICdnYXZlbCdcbiAgfCAnbGluaydcbiAgfCAnc3RhbXAnXG4gIHwgJ29iamVjdGlvbidcbiAgfCAndmljdG9yeSc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9jb3VydHJvb20ubXAzJyxcbiAgcGFwZXI6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcGVyLndhdicsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICBnYXZlbDogJ2Fzc2V0cy9hdWRpby9zZnhfZ2F2ZWwud2F2JyxcbiAgbGluazogJ2Fzc2V0cy9hdWRpby9zZnhfbGluay53YXYnLFxuICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgb2JqZWN0aW9uOiAnYXNzZXRzL2F1ZGlvL3NmeF9vYmplY3Rpb24ud2F2JyxcbiAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxufTtcblxuY2xhc3MgU291bmRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY2hhaW5fb2ZfcHJlY2VkZW50X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyB1bmxvY2tBbmRTdGFydEJnbSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoVFJBQ0tTKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgcmF0ZT86IG51bWJlciB9KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwge1xuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC43OCxcbiAgICAgIHJhdGU6IG9wdHM/LnJhdGUgPz8gMSxcbiAgICAgIGppdHRlcjogMC4wMyxcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuIiwgImltcG9ydCB7XG4gIEdSQURVQVRFX0NBU0VfSURTLFxuICBMRUdBTF9DQVNFUyxcbiAgY29tcHV0ZVByZWNlZGVudEp1c3RpY2VCb251cyxcbiAgY29tcHV0ZVByb2plY3RlZFVuYW5pbWl0eSxcbn0gZnJvbSAnLi4vZGF0YS9jYXNlcyc7XG5pbXBvcnQgdHlwZSB7IENhc2VJZCwgU2NyZWVuU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcblxuZXhwb3J0IGludGVyZmFjZSBCcmllZkNvbnRyb2xsZXJDYWxsYmFja3Mge1xuICBvblN0YXJ0TmV3OiAoKSA9PiB2b2lkO1xuICBvbkNvbnRpbnVlOiAoKSA9PiB2b2lkO1xuICBvblJlc2V0Q2FtcGFpZ246ICgpID0+IHZvaWQ7XG4gIG9uQ2FzZVdvbjogKGNhc2VJZDogQ2FzZUlkLCBwb2ludHNFYXJuZWQ6IG51bWJlcikgPT4gdm9pZDtcbiAgb25Ccm93blJlc29sdmVkOiAodW5hbmltaXR5OiBudW1iZXIsIHBvaW50c0Vhcm5lZDogbnVtYmVyLCB3b246IGJvb2xlYW4pID0+IHZvaWQ7XG4gIG9uQnJpZWZDbG9zZWQ6ICgpID0+IHZvaWQ7XG4gIG9uQXR0ZW1wdFBlbmFsdHk6IChwZW5hbHR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIGdldFdvblByZWNlZGVudHM6ICgpID0+IENhc2VJZFtdO1xuICBnZXRTY29yZTogKCkgPT4gbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQnJpZWZDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IEJyaWVmQ29udHJvbGxlckNhbGxiYWNrcztcbiAgcHJpdmF0ZSBhY3RpdmVDYXNlSWQ6IENhc2VJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNlbGVjdGVkQXJncyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gIHByaXZhdGUgaHVkQmFyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkZXNrSGludDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkUHJlY2VkZW50czogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkSnVzdGljZXM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZFNjb3JlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBqdXN0aWNlUGlwczogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzdGFydEh1ZDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0blN0YXJ0OiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Db250aW51ZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBicmllZk92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJyaWVmS2lja2VyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBicmllZlRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBicmllZkh1cmRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnJpZWZDb250ZXh0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBicmllZldhcm5pbmc6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJyaWVmUHJlY2VkZW50czogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnJpZWZQcm9tcHRSb3c6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJyaWVmU2xvdENvdW50ZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGFyZ3VtZW50R3JpZDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ2xvc2VCcmllZjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQXJndWU6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgcnVsaW5nT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcnVsaW5nQmFkZ2U6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJ1bGluZ0hlYWRpbmc6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJ1bGluZ1ZvdGVCYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJ1bGluZ1ZvdGVUZXh0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBydWxpbmdQaXBzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBydWxpbmdCb2R5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBydWxpbmdMaXN0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBydWxpbmdBY3Rpb25zOiBIVE1MRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihjYWxsYmFja3M6IEJyaWVmQ29udHJvbGxlckNhbGxiYWNrcykge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuXG4gICAgdGhpcy5odWRCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJhcicpITtcbiAgICB0aGlzLmRlc2tIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rlc2staGludCcpITtcbiAgICB0aGlzLmh1ZFByZWNlZGVudHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXByZWNlZGVudHMnKSE7XG4gICAgdGhpcy5odWRKdXN0aWNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtanVzdGljZXMnKSE7XG4gICAgdGhpcy5odWRTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2NvcmUnKSE7XG4gICAgdGhpcy5qdXN0aWNlUGlwcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdqdXN0aWNlLXBpcHMnKSE7XG4gICAgdGhpcy5idG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5SZXN0YXJ0SHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWh1ZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLmJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuQ29udGludWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLmJyaWVmT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdicmllZi1vdmVybGF5JykhO1xuICAgIHRoaXMuYnJpZWZLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnJpZWYta2lja2VyJykhO1xuICAgIHRoaXMuYnJpZWZUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdicmllZi1jYXNlLXRpdGxlJykhO1xuICAgIHRoaXMuYnJpZWZIdXJkbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnJpZWYtaHVyZGxlJykhO1xuICAgIHRoaXMuYnJpZWZDb250ZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JyaWVmLWNvbnRleHQnKSE7XG4gICAgdGhpcy5icmllZldhcm5pbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnJpZWYtd2FybmluZycpITtcbiAgICB0aGlzLmJyaWVmUHJlY2VkZW50cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdicmllZi1wcmVjZWRlbnRzJykhO1xuICAgIHRoaXMuYnJpZWZQcm9tcHRSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnJpZWYtcHJvbXB0LXJvdycpITtcbiAgICB0aGlzLmJyaWVmU2xvdENvdW50ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnJpZWYtc2xvdC1jb3VudGVyJykhO1xuICAgIHRoaXMuYXJndW1lbnRHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FyZ3VtZW50LWdyaWQnKSE7XG4gICAgdGhpcy5idG5DbG9zZUJyaWVmID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1icmllZicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuQXJndWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFyZ3VlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLnJ1bGluZ092ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncnVsaW5nLW92ZXJsYXknKSE7XG4gICAgdGhpcy5ydWxpbmdCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdydWxpbmctYmFkZ2UnKSE7XG4gICAgdGhpcy5ydWxpbmdIZWFkaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3J1bGluZy1oZWFkaW5nJykhO1xuICAgIHRoaXMucnVsaW5nVm90ZUJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdydWxpbmctdm90ZS1iYXInKSE7XG4gICAgdGhpcy5ydWxpbmdWb3RlVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdydWxpbmctdm90ZS10ZXh0JykhO1xuICAgIHRoaXMucnVsaW5nUGlwcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdydWxpbmctcGlwcycpITtcbiAgICB0aGlzLnJ1bGluZ0JvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncnVsaW5nLWJvZHknKSE7XG4gICAgdGhpcy5ydWxpbmdMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3J1bGluZy1saXN0JykhO1xuICAgIHRoaXMucnVsaW5nQWN0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdydWxpbmctYWN0aW9ucycpITtcblxuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuc3luY011dGVMYWJlbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzb3VuZC5wbGF5KCdwYXBlcicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydE5ldygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db250aW51ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNvdW5kLnBsYXkoJ3BhcGVyJyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkNvbnRpbnVlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnN5bmNNdXRlTGFiZWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmVzdGFydEh1ZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlQWxsTW9kYWxzKCk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc2V0Q2FtcGFpZ24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2xvc2VCcmllZi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3BhcGVyJyk7XG4gICAgICB0aGlzLmNsb3NlQnJpZWYoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQXJndWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnN1Ym1pdEJyaWVmKCk7XG4gICAgfSk7XG5cbiAgICAvLyBFc2NhcGUgY2xvc2VzIGFjdGl2ZSBicmllZiBtb2RhbCBjbGVhbmx5XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGUua2V5ID09PSAnRXNjYXBlJyAmJiB0aGlzLmJyaWVmT3ZlcmxheS5jbGFzc0xpc3QuY29udGFpbnMoJ3Zpc2libGUnKSkge1xuICAgICAgICBzb3VuZC5wbGF5KCdwYXBlcicpO1xuICAgICAgICB0aGlzLmNsb3NlQnJpZWYoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY011dGVMYWJlbCgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBzb3VuZC5pc011dGVkKCkgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgfVxuXG4gIHNldENvbnRpbnVlVmlzaWJsZSh2aXNpYmxlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5Db250aW51ZS5zdHlsZS5kaXNwbGF5ID0gdmlzaWJsZSA/ICdpbmxpbmUtYmxvY2snIDogJ25vbmUnO1xuICB9XG5cbiAgc2V0U2NyZWVuKHNjcmVlbjogU2NyZWVuU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBpc1RpdGxlID0gc2NyZWVuID09PSAndGl0bGUnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBpc1RpdGxlKTtcbiAgICB0aGlzLmh1ZEJhci5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuZGVza0hpbnQuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLmlzTW9kYWxPcGVuKCkpO1xuICAgIGlmIChpc1RpdGxlKSB7XG4gICAgICB0aGlzLmNsb3NlQWxsTW9kYWxzKCk7XG4gICAgfVxuICB9XG5cbiAgaXNNb2RhbE9wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIChcbiAgICAgIHRoaXMuYnJpZWZPdmVybGF5LmNsYXNzTGlzdC5jb250YWlucygndmlzaWJsZScpIHx8XG4gICAgICB0aGlzLnJ1bGluZ092ZXJsYXkuY2xhc3NMaXN0LmNvbnRhaW5zKCd2aXNpYmxlJykgfHxcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5jb250YWlucygndmlzaWJsZScpXG4gICAgKTtcbiAgfVxuXG4gIGdldEFjdGl2ZUNhc2VJZCgpOiBDYXNlSWQgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVDYXNlSWQ7XG4gIH1cblxuICB1cGRhdGVIdWQoKTogdm9pZCB7XG4gICAgY29uc3Qgd29uID0gdGhpcy5jYWxsYmFja3MuZ2V0V29uUHJlY2VkZW50cygpO1xuICAgIGNvbnN0IGdyYWRDb3VudCA9IEdSQURVQVRFX0NBU0VfSURTLmZpbHRlcigoaWQpID0+IHdvbi5pbmNsdWRlcyhpZCkpLmxlbmd0aDtcbiAgICBjb25zdCBwcm9qZWN0ZWQgPSBjb21wdXRlUHJvamVjdGVkVW5hbmltaXR5KHdvbik7XG4gICAgY29uc3QgYnJvd25Xb24gPSB3b24uaW5jbHVkZXMoJ2Jyb3duJyk7XG5cbiAgICB0aGlzLmh1ZFByZWNlZGVudHMudGV4dENvbnRlbnQgPSBgJHtncmFkQ291bnR9IC8gMyBQcmVjZWRlbnRzYDtcbiAgICB0aGlzLmh1ZEp1c3RpY2VzLnRleHRDb250ZW50ID0gYnJvd25Xb25cbiAgICAgID8gJzkgLyA5IFVuYW5pbW91cydcbiAgICAgIDogYCR7cHJvamVjdGVkfSAvIDkgUHJvamVjdGVkYDtcbiAgICB0aGlzLmh1ZFNjb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuY2FsbGJhY2tzLmdldFNjb3JlKCkpO1xuXG4gICAgdGhpcy5yZW5kZXJKdXN0aWNlUGlwcyh0aGlzLmp1c3RpY2VQaXBzLCBicm93bldvbiA/IDkgOiBjb21wdXRlUHJlY2VkZW50SnVzdGljZUJvbnVzKHdvbiksIHByb2plY3RlZCk7XG5cbiAgICAvLyBVcGRhdGUgY29udGV4dHVhbCBib3R0b20gZ3VpZGFuY2UgaGludFxuICAgIGlmIChicm93bldvbikge1xuICAgICAgdGhpcy5kZXNrSGludC5pbm5lckhUTUwgPVxuICAgICAgICAnPHN0cm9uZz45XHUyMDEzMCBVbmFuaW1vdXMgVmljdG9yeSE8L3N0cm9uZz4gUGxlc3N5IHYuIEZlcmd1c29uIG92ZXJ0dXJuZWQgaW4gcHVibGljIGVkdWNhdGlvbi4gSW5zcGVjdCBhbnkgdm9sdW1lIG9yIGNsaWNrIFJlc2V0IHRvIHJlcGxheS4nO1xuICAgIH0gZWxzZSBpZiAoZ3JhZENvdW50ID09PSAwKSB7XG4gICAgICB0aGlzLmRlc2tIaW50LmlubmVySFRNTCA9XG4gICAgICAgICdUYXAgYSBjYXNlIHZvbHVtZSBvbiB0aGUgZGVzay4gU3RhcnQgd2l0aCA8c3Ryb25nPkdhaW5lcyAoMTkzOCk8L3N0cm9uZz5cdTIwMTRvciBqdW1wIHN0cmFpZ2h0IHRvIDxzdHJvbmc+QnJvd24gKDE5NTQpPC9zdHJvbmc+IHRvIHRlc3QgQ291cnQgc2tlcHRpY2lzbS4nO1xuICAgIH0gZWxzZSBpZiAoZ3JhZENvdW50IDwgMykge1xuICAgICAgY29uc3QgbmV4dElkID0gR1JBRFVBVEVfQ0FTRV9JRFMuZmluZCgoaWQpID0+ICF3b24uaW5jbHVkZXMoaWQpKSE7XG4gICAgICBjb25zdCBuZXh0Q2FzZSA9IExFR0FMX0NBU0VTW25leHRJZF07XG4gICAgICB0aGlzLmRlc2tIaW50LmlubmVySFRNTCA9IGBQcmVjZWRlbnQgY2hhaW4gZ3Jvd2luZyEgTmV4dCByZWNvbW1lbmRlZCBzdGVwOiA8c3Ryb25nPiR7bmV4dENhc2Uuc2hvcnROYW1lfSAoJHtuZXh0Q2FzZS55ZWFyfSk8L3N0cm9uZz4gXHUyMDE0IG9yIGNoYWxsZW5nZSA8c3Ryb25nPkJyb3duPC9zdHJvbmc+IGVhcmx5ICgke3Byb2plY3RlZH1cdTIwMTMkezkgLSBwcm9qZWN0ZWR9IGZvcmVjYXN0KS5gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRlc2tIaW50LmlubmVySFRNTCA9XG4gICAgICAgICdBbGwgMyBncmFkdWF0ZSBwcmVjZWRlbnRzIHNlY3VyZWQhIFNlbGVjdCA8c3Ryb25nPkJyb3duIHYuIEJvYXJkIG9mIEVkdWNhdGlvbiAoMTk1NCk8L3N0cm9uZz4gdG8gcHVyc3VlIGEgPHN0cm9uZz45XHUyMDEzMCB1bmFuaW1vdXMgcnVsaW5nPC9zdHJvbmc+Lic7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJKdXN0aWNlUGlwcyhjb250YWluZXI6IEhUTUxFbGVtZW50LCBjb21taXR0ZWQ6IG51bWJlciwgcHJvamVjdGVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb250YWluZXIuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gOTsgaSsrKSB7XG4gICAgICBjb25zdCBwaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBwaXAuY2xhc3NOYW1lID0gJ2p1c3RpY2UtcGlwJztcbiAgICAgIGlmIChpIDw9IGNvbW1pdHRlZCkge1xuICAgICAgICBwaXAuY2xhc3NMaXN0LmFkZCgnY29tbWl0dGVkJyk7XG4gICAgICAgIHBpcC50ZXh0Q29udGVudCA9ICdcdTI2MDUnO1xuICAgICAgfSBlbHNlIGlmIChpIDw9IHByb2plY3RlZCkge1xuICAgICAgICBwaXAuY2xhc3NMaXN0LmFkZCgncHJvamVjdGVkJyk7XG4gICAgICAgIHBpcC50ZXh0Q29udGVudCA9ICdcdTIwMjInO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcGlwLnRleHRDb250ZW50ID0gJ1x1MDBCNyc7XG4gICAgICB9XG4gICAgICBwaXAudGl0bGUgPVxuICAgICAgICBpIDw9IGNvbW1pdHRlZFxuICAgICAgICAgID8gYEp1c3RpY2UgJHtpfTogU2VjdXJlZCBieSBwcmVjZWRlbnRgXG4gICAgICAgICAgOiBpIDw9IHByb2plY3RlZFxuICAgICAgICAgICAgPyBgSnVzdGljZSAke2l9OiBQZXJzdWFkYWJsZSBpbiBCcm93bmBcbiAgICAgICAgICAgIDogYEp1c3RpY2UgJHtpfTogU2tlcHRpY2FsIHdpdGhvdXQgZ3JhZHVhdGUgcHJlY2VkZW50c2A7XG4gICAgICBjb250YWluZXIuYXBwZW5kQ2hpbGQocGlwKTtcbiAgICB9XG4gIH1cblxuICBvcGVuQ2FzZShjYXNlSWQ6IENhc2VJZCk6IHZvaWQge1xuICAgIGNvbnN0IGRlZiA9IExFR0FMX0NBU0VTW2Nhc2VJZF07XG4gICAgY29uc3Qgd29uID0gdGhpcy5jYWxsYmFja3MuZ2V0V29uUHJlY2VkZW50cygpO1xuICAgIGNvbnN0IGFscmVhZHlXb24gPSB3b24uaW5jbHVkZXMoY2FzZUlkKTtcbiAgICB0aGlzLmFjdGl2ZUNhc2VJZCA9IGNhc2VJZDtcbiAgICB0aGlzLnNlbGVjdGVkQXJncy5jbGVhcigpO1xuXG4gICAgc291bmQucGxheSgncGFwZXInKTtcblxuICAgIHRoaXMuYnJpZWZLaWNrZXIudGV4dENvbnRlbnQgPSBkZWYuc3RlcExhYmVsO1xuICAgIHRoaXMuYnJpZWZUaXRsZS50ZXh0Q29udGVudCA9IGRlZi5mdWxsTmFtZTtcbiAgICB0aGlzLmJyaWVmSHVyZGxlLnRleHRDb250ZW50ID0gZGVmLmh1cmRsZUxhYmVsO1xuICAgIHRoaXMuYnJpZWZDb250ZXh0LnRleHRDb250ZW50ID0gZGVmLmNvbnRleHQ7XG5cbiAgICAvLyBTaG93IHByZWNlZGVudCBjaXRhdGlvbnMgJiBzdHJhdGVnaWMgd2FybmluZyBmb3IgQnJvd24gb3Igc3Vic2VxdWVudCBjYXNlc1xuICAgIHRoaXMuYnJpZWZXYXJuaW5nLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgdGhpcy5icmllZlByZWNlZGVudHMuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB0aGlzLmJyaWVmUHJlY2VkZW50cy5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmIChkZWYuaXNIdXJkbGVPbmx5KSB7XG4gICAgICB0aGlzLmJyaWVmUHJvbXB0Um93LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgICB0aGlzLmFyZ3VtZW50R3JpZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJhcmctY2FyZFwiIHN0eWxlPVwiY3Vyc29yOmRlZmF1bHQ7IGdyaWQtY29sdW1uOiAxIC8gLTE7XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFyZy10YWdcIj5IaXN0b3JpY2FsIERvc3NpZXI8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYXJnLXRpdGxlXCI+V2h5IFBsZXNzeSBNdXN0IEJlIERpc21hbnRsZWQgU3RlcCBieSBTdGVwPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFyZy1kZXNjXCI+JHtkZWYuaGlzdG9yaWNhbEltcGFjdH08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5idG5Bcmd1ZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgICAgdGhpcy5icmllZk92ZXJsYXkuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgdGhpcy5odWRCYXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5kZXNrSGludC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGFscmVhZHlXb24pIHtcbiAgICAgIHRoaXMuYnJpZWZQcm9tcHRSb3cuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgIHRoaXMuYXJndW1lbnRHcmlkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImFyZy1jYXJkIHNlbGVjdGVkXCIgc3R5bGU9XCJjdXJzb3I6ZGVmYXVsdDsgZ3JpZC1jb2x1bW46IDEgLyAtMTtcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYXJnLXRhZ1wiPlByZWNlZGVudCBFc3RhYmxpc2hlZDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhcmctdGl0bGVcIj4ke2RlZi5wcmVjZWRlbnRSdWxlfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhcmctZGVzY1wiPiR7ZGVmLnZpY3RvcnlTdW1tYXJ5fSAke2RlZi5oaXN0b3JpY2FsSW1wYWN0fTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLmJ0bkFyZ3VlLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgICB0aGlzLmJyaWVmT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmh1ZEJhci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmRlc2tIaW50LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmJyaWVmUHJvbXB0Um93LnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gICAgdGhpcy5idG5Bcmd1ZS5zdHlsZS5kaXNwbGF5ID0gJ2lubGluZS1ibG9jayc7XG5cbiAgICBpZiAoZGVmLmlzRmluYWxlKSB7XG4gICAgICBjb25zdCBtaXNzaW5nR3JhZHMgPSBHUkFEVUFURV9DQVNFX0lEUy5maWx0ZXIoKGlkKSA9PiAhd29uLmluY2x1ZGVzKGlkKSk7XG4gICAgICBjb25zdCBwcm9qZWN0ZWQgPSBjb21wdXRlUHJvamVjdGVkVW5hbmltaXR5KHdvbik7XG4gICAgICB0aGlzLmJyaWVmUHJlY2VkZW50cy5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgICAgZm9yIChjb25zdCBnaWQgb2YgR1JBRFVBVEVfQ0FTRV9JRFMpIHtcbiAgICAgICAgY29uc3QgZ2RlZiA9IExFR0FMX0NBU0VTW2dpZF07XG4gICAgICAgIGNvbnN0IGNoaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIGNvbnN0IGhhc0l0ID0gd29uLmluY2x1ZGVzKGdpZCk7XG4gICAgICAgIGNoaXAuY2xhc3NOYW1lID0gaGFzSXQgPyAncHJlY2VkZW50LWNoaXAnIDogJ3ByZWNlZGVudC1jaGlwIG1pc3NpbmcnO1xuICAgICAgICBjaGlwLnRleHRDb250ZW50ID0gaGFzSXRcbiAgICAgICAgICA/IGBcdTI3MTMgJHtnZGVmLnNob3J0TmFtZX0gKCske2dkZWYuanVzdGljZVdlaWdodH0gSnVzdGljZXMpYFxuICAgICAgICAgIDogYFx1MjcxNSBNaXNzaW5nOiAke2dkZWYuc2hvcnROYW1lfSAoLSR7Z2RlZi5qdXN0aWNlV2VpZ2h0fSlgO1xuICAgICAgICB0aGlzLmJyaWVmUHJlY2VkZW50cy5hcHBlbmRDaGlsZChjaGlwKTtcbiAgICAgIH1cblxuICAgICAgaWYgKG1pc3NpbmdHcmFkcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIHRoaXMuYnJpZWZXYXJuaW5nLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xuICAgICAgICB0aGlzLmJyaWVmV2FybmluZy50ZXh0Q29udGVudCA9XG4gICAgICAgICAgYFN0cmF0ZWdpYyBSaXNrOiBBZHZhbmNpbmcgc3RyYWlnaHQgdG8gSy0xMiB3aXRob3V0IGFsbCAzIGdyYWR1YXRlLXNjaG9vbCBwcmVjZWRlbnRzIGNhcHMgQ291cnQgc3VwcG9ydCBhdCAke3Byb2plY3RlZH0gLyA5IEp1c3RpY2VzLiBZb3UgbWF5IHByb2NlZWQgbm93IG9yIHJldHVybiB0byB0aGUgZGVzayB0byBzdHJlbmd0aGVuIHRoZSBjaGFpbiBmaXJzdC5gO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAod29uLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuYnJpZWZQcmVjZWRlbnRzLnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gICAgICBmb3IgKGNvbnN0IHdpZCBvZiB3b24pIHtcbiAgICAgICAgaWYgKHdpZCA9PT0gJ2Jyb3duJykgY29udGludWU7XG4gICAgICAgIGNvbnN0IHdkZWYgPSBMRUdBTF9DQVNFU1t3aWRdO1xuICAgICAgICBjb25zdCBjaGlwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBjaGlwLmNsYXNzTmFtZSA9ICdwcmVjZWRlbnQtY2hpcCc7XG4gICAgICAgIGNoaXAudGV4dENvbnRlbnQgPSBgXHUyNzEzIENpdGVkIFByZWNlZGVudDogJHt3ZGVmLnNob3J0TmFtZX0gKCR7d2RlZi55ZWFyfSlgO1xuICAgICAgICB0aGlzLmJyaWVmUHJlY2VkZW50cy5hcHBlbmRDaGlsZChjaGlwKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmFyZ3VtZW50R3JpZC5jbGFzc0xpc3QudG9nZ2xlKCdjb2xzLTInLCBkZWYuYXJndW1lbnRzLmxlbmd0aCA9PT0gNCk7XG4gICAgdGhpcy5hcmd1bWVudEdyaWQuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBhcmcgb2YgZGVmLmFyZ3VtZW50cykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdhcmctY2FyZCc7XG4gICAgICBidG4uZGF0YXNldC5hcmdJZCA9IGFyZy5pZDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJhcmctY2FyZC10b3BcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImFyZy10YWdcIj4ke2FyZy50YWd9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYXJnLWNoZWNrXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImFyZy10aXRsZVwiPiR7YXJnLnRpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYXJnLWRlc2NcIj4ke2FyZy5kZXNjcmlwdGlvbn08L2Rpdj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMudG9nZ2xlQXJndW1lbnQoYXJnLmlkLCBkZWYucmVxdWlyZWRTZWxlY3Rpb25zLCBidG4pO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmFyZ3VtZW50R3JpZC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIHRoaXMuc3luY0JyaWVmU2VsZWN0aW9uU3RhdGUoZGVmLnJlcXVpcmVkU2VsZWN0aW9ucyk7XG4gICAgdGhpcy5icmllZk92ZXJsYXkuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIHRoaXMuaHVkQmFyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLmRlc2tIaW50LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgdG9nZ2xlQXJndW1lbnQoYXJnSWQ6IHN0cmluZywgbWF4UmVxdWlyZWQ6IG51bWJlciwgZWw6IEhUTUxCdXR0b25FbGVtZW50KTogdm9pZCB7XG4gICAgc291bmQucGxheSgnY2xpY2snKTtcbiAgICBpZiAodGhpcy5zZWxlY3RlZEFyZ3MuaGFzKGFyZ0lkKSkge1xuICAgICAgdGhpcy5zZWxlY3RlZEFyZ3MuZGVsZXRlKGFyZ0lkKTtcbiAgICAgIGVsLmNsYXNzTGlzdC5yZW1vdmUoJ3NlbGVjdGVkJyk7XG4gICAgICBjb25zdCBjaGVjayA9IGVsLnF1ZXJ5U2VsZWN0b3IoJy5hcmctY2hlY2snKTtcbiAgICAgIGlmIChjaGVjaykgY2hlY2sudGV4dENvbnRlbnQgPSAnJztcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRBcmdzLnNpemUgPj0gbWF4UmVxdWlyZWQpIHtcbiAgICAgICAgLy8gRGVzZWxlY3QgdGhlIG9sZGVzdCBzZWxlY3RlZCBjYXJkIHNvIG1vYmlsZS9kZXNrdG9wIHVzZXJzIGNhbiBzd2FwIGVmZm9ydGxlc3NseVxuICAgICAgICBjb25zdCBmaXJzdElkID0gdGhpcy5zZWxlY3RlZEFyZ3MudmFsdWVzKCkubmV4dCgpLnZhbHVlIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKGZpcnN0SWQpIHtcbiAgICAgICAgICB0aGlzLnNlbGVjdGVkQXJncy5kZWxldGUoZmlyc3RJZCk7XG4gICAgICAgICAgY29uc3Qgb2xkRWwgPSB0aGlzLmFyZ3VtZW50R3JpZC5xdWVyeVNlbGVjdG9yKGBbZGF0YS1hcmctaWQ9XCIke2ZpcnN0SWR9XCJdYCk7XG4gICAgICAgICAgaWYgKG9sZEVsKSB7XG4gICAgICAgICAgICBvbGRFbC5jbGFzc0xpc3QucmVtb3ZlKCdzZWxlY3RlZCcpO1xuICAgICAgICAgICAgY29uc3Qgb2xkQ2hlY2sgPSBvbGRFbC5xdWVyeVNlbGVjdG9yKCcuYXJnLWNoZWNrJyk7XG4gICAgICAgICAgICBpZiAob2xkQ2hlY2spIG9sZENoZWNrLnRleHRDb250ZW50ID0gJyc7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLnNlbGVjdGVkQXJncy5hZGQoYXJnSWQpO1xuICAgICAgZWwuY2xhc3NMaXN0LmFkZCgnc2VsZWN0ZWQnKTtcbiAgICAgIGNvbnN0IGNoZWNrID0gZWwucXVlcnlTZWxlY3RvcignLmFyZy1jaGVjaycpO1xuICAgICAgaWYgKGNoZWNrKSBjaGVjay50ZXh0Q29udGVudCA9ICdcdTI3MTMnO1xuICAgIH1cbiAgICB0aGlzLnN5bmNCcmllZlNlbGVjdGlvblN0YXRlKG1heFJlcXVpcmVkKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0JyaWVmU2VsZWN0aW9uU3RhdGUocmVxdWlyZWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNvdW50ID0gdGhpcy5zZWxlY3RlZEFyZ3Muc2l6ZTtcbiAgICB0aGlzLmJyaWVmU2xvdENvdW50ZXIudGV4dENvbnRlbnQgPSBgJHtjb3VudH0gLyAke3JlcXVpcmVkfSBTZWxlY3RlZGA7XG4gICAgdGhpcy5idG5Bcmd1ZS5kaXNhYmxlZCA9IGNvdW50ICE9PSByZXF1aXJlZDtcbiAgfVxuXG4gIHByaXZhdGUgc3VibWl0QnJpZWYoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZUNhc2VJZCkgcmV0dXJuO1xuICAgIGNvbnN0IGRlZiA9IExFR0FMX0NBU0VTW3RoaXMuYWN0aXZlQ2FzZUlkXTtcbiAgICBjb25zdCBjaG9zZW4gPSBkZWYuYXJndW1lbnRzLmZpbHRlcigoYSkgPT4gdGhpcy5zZWxlY3RlZEFyZ3MuaGFzKGEuaWQpKTtcbiAgICBjb25zdCBkZWNpc2l2ZUNob3NlbiA9IGNob3Nlbi5maWx0ZXIoKGEpID0+IGEuaXNEZWNpc2l2ZSk7XG4gICAgY29uc3Qgd2Vha0Nob3NlbiA9IGNob3Nlbi5maWx0ZXIoKGEpID0+ICFhLmlzRGVjaXNpdmUpO1xuXG4gICAgdGhpcy5icmllZk92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHNvdW5kLnBsYXkoJ2dhdmVsJyk7XG5cbiAgICBpZiAoZGVmLmlzRmluYWxlKSB7XG4gICAgICB0aGlzLnJlc29sdmVCcm93bkFyZ3VtZW50KGRlY2lzaXZlQ2hvc2VuLmxlbmd0aCwgd2Vha0Nob3Nlbik7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHdlYWtDaG9zZW4ubGVuZ3RoID09PSAwICYmIGRlY2lzaXZlQ2hvc2VuLmxlbmd0aCA9PT0gZGVmLnJlcXVpcmVkU2VsZWN0aW9ucykge1xuICAgICAgc291bmQucGxheSgnc3RhbXAnKTtcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4gc291bmQucGxheSgnbGluaycpLCAxODApO1xuICAgICAgY29uc3QgcG9pbnRzID0gMjUwO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25DYXNlV29uKGRlZi5pZCwgcG9pbnRzKTtcbiAgICAgIHRoaXMuc2hvd1J1bGluZ01vZGFsKHtcbiAgICAgICAgdmljdG9yeTogdHJ1ZSxcbiAgICAgICAgYmFkZ2U6IGBQcmVjZWRlbnQgRXN0YWJsaXNoZWQgXHUyMDIyICR7ZGVmLnllYXJ9YCxcbiAgICAgICAgaGVhZGluZzogYCR7ZGVmLmZ1bGxOYW1lfSBcdTIwMTQgVmljdG9yeSFgLFxuICAgICAgICB2b3RlVGV4dDogYCske2RlZi5qdXN0aWNlV2VpZ2h0fSBKdXN0aWNlJHtkZWYuanVzdGljZVdlaWdodCA+IDEgPyAncycgOiAnJ30gQWRkZWQgdG8gUHJlY2VkZW50IENoYWluYCxcbiAgICAgICAgY29tbWl0dGVkOiBjb21wdXRlUHJlY2VkZW50SnVzdGljZUJvbnVzKHRoaXMuY2FsbGJhY2tzLmdldFdvblByZWNlZGVudHMoKSksXG4gICAgICAgIHByb2plY3RlZDogY29tcHV0ZVByb2plY3RlZFVuYW5pbWl0eSh0aGlzLmNhbGxiYWNrcy5nZXRXb25QcmVjZWRlbnRzKCkpLFxuICAgICAgICBib2R5OiBkZWYudmljdG9yeVN1bW1hcnksXG4gICAgICAgIGJ1bGxldHM6IFtcbiAgICAgICAgICBgPHN0cm9uZz5MZWdhbCBSdWxlIEZvcmdlZDo8L3N0cm9uZz4gJHtkZWYucHJlY2VkZW50UnVsZX1gLFxuICAgICAgICAgIGA8c3Ryb25nPlN0cmF0ZWdpYyBJbXBhY3Q6PC9zdHJvbmc+ICR7ZGVmLmhpc3RvcmljYWxJbXBhY3R9YCxcbiAgICAgICAgXSxcbiAgICAgICAgYWN0aW9uczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnUmV0dXJuIHRvIERlc2snLFxuICAgICAgICAgICAgcHJpbWFyeTogdHJ1ZSxcbiAgICAgICAgICAgIG9uQ2xpY2s6ICgpID0+IHRoaXMuY2xvc2VSdWxpbmcoKSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNvdW5kLnBsYXkoJ29iamVjdGlvbicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25BdHRlbXB0UGVuYWx0eSg0MCk7XG4gICAgICB0aGlzLnNob3dSdWxpbmdNb2RhbCh7XG4gICAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgICBiYWRnZTogJ0p1ZGljaWFsIE9iamVjdGlvbicsXG4gICAgICAgIGhlYWRpbmc6IGBUaGUgQ291cnQgU2tlcHRpY2FsbHkgUXVlc3Rpb25zIFlvdXIgJHtkZWYuc2hvcnROYW1lfSBCcmllZmAsXG4gICAgICAgIHZvdGVUZXh0OiAnQnJpZWYgTmVlZHMgUmV2aXNpb24nLFxuICAgICAgICBjb21taXR0ZWQ6IGNvbXB1dGVQcmVjZWRlbnRKdXN0aWNlQm9udXModGhpcy5jYWxsYmFja3MuZ2V0V29uUHJlY2VkZW50cygpKSxcbiAgICAgICAgcHJvamVjdGVkOiBjb21wdXRlUHJvamVjdGVkVW5hbmltaXR5KHRoaXMuY2FsbGJhY2tzLmdldFdvblByZWNlZGVudHMoKSksXG4gICAgICAgIGJvZHk6XG4gICAgICAgICAgJ1NldmVyYWwgSnVzdGljZXMgcHVzaGVkIGJhY2sgZHVyaW5nIG9yYWwgYXJndW1lbnQuIFJldmlldyB0aGUgb2JqZWN0aW9ucyBiZWxvdyBhbmQgc3RyZW5ndGhlbiB5b3VyIGNvbnN0aXR1dGlvbmFsIGJyaWVmOicsXG4gICAgICAgIGJ1bGxldHM6IHdlYWtDaG9zZW4ubWFwKFxuICAgICAgICAgICh3KSA9PiBgPHN0cm9uZz4ke3cudGl0bGV9Ojwvc3Ryb25nPiAke3cub2JqZWN0aW9uTm90ZX1gLFxuICAgICAgICApLFxuICAgICAgICBhY3Rpb25zOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICdSZXR1cm4gdG8gRGVzaycsXG4gICAgICAgICAgICBwcmltYXJ5OiBmYWxzZSxcbiAgICAgICAgICAgIG9uQ2xpY2s6ICgpID0+IHRoaXMuY2xvc2VSdWxpbmcoKSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAnUmV2aXNlIEJyaWVmJyxcbiAgICAgICAgICAgIHByaW1hcnk6IHRydWUsXG4gICAgICAgICAgICBvbkNsaWNrOiAoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMucnVsaW5nT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICAgICAgICAgIHRoaXMub3BlbkNhc2UoZGVmLmlkKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVzb2x2ZUJyb3duQXJndW1lbnQoXG4gICAgZGVjaXNpdmVDb3VudDogbnVtYmVyLFxuICAgIHdlYWtDaG9zZW46IEFycmF5PHsgdGl0bGU6IHN0cmluZzsgb2JqZWN0aW9uTm90ZTogc3RyaW5nIH0+LFxuICApOiB2b2lkIHtcbiAgICBjb25zdCB3b24gPSB0aGlzLmNhbGxiYWNrcy5nZXRXb25QcmVjZWRlbnRzKCk7XG4gICAgY29uc3QgcHJlY2VkZW50Qm9udXMgPSBjb21wdXRlUHJlY2VkZW50SnVzdGljZUJvbnVzKHdvbik7XG4gICAgY29uc3QgbWlzc2luZ0dyYWRzID0gR1JBRFVBVEVfQ0FTRV9JRFMuZmlsdGVyKChpZCkgPT4gIXdvbi5pbmNsdWRlcyhpZCkpO1xuXG4gICAgLy8gUGVyZmVjdCBCcm93biBicmllZiAoMy8zIGRlY2lzaXZlKSBjb250cmlidXRlcyA0IEp1c3RpY2VzOyBwYXJ0aWFsIGJyaWVmIGNvbnRyaWJ1dGVzIDEgcGVyIGRlY2lzaXZlIGNhcmRcbiAgICBjb25zdCBicmllZkp1c3RpY2VzID0gZGVjaXNpdmVDb3VudCA9PT0gMyA/IDQgOiBkZWNpc2l2ZUNvdW50O1xuICAgIGNvbnN0IHRvdGFsSnVzdGljZXMgPSBNYXRoLm1pbig5LCBicmllZkp1c3RpY2VzICsgcHJlY2VkZW50Qm9udXMpO1xuXG4gICAgaWYgKHRvdGFsSnVzdGljZXMgPT09IDkpIHtcbiAgICAgIHNvdW5kLnBsYXkoJ3N0YW1wJyk7XG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHNvdW5kLnBsYXkoJ3ZpY3RvcnknKSwgMjIwKTtcbiAgICAgIGNvbnN0IHBvaW50cyA9IDYwMDtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQnJvd25SZXNvbHZlZCg5LCBwb2ludHMsIHRydWUpO1xuICAgICAgdGhpcy5zaG93UnVsaW5nTW9kYWwoe1xuICAgICAgICB2aWN0b3J5OiB0cnVlLFxuICAgICAgICBiYWRnZTogJ0hpc3RvcmljIFVuYW5pbW91cyBSdWxpbmcgXHUyMDIyIE1heSAxNywgMTk1NCcsXG4gICAgICAgIGhlYWRpbmc6ICdCcm93biB2LiBCb2FyZCBvZiBFZHVjYXRpb24gXHUyMDE0IDlcdTIwMTMwIFVuYW5pbW91cyEnLFxuICAgICAgICB2b3RlVGV4dDogJzlcdTIwMTMwIFVuYW5pbW91cyBTdXByZW1lIENvdXJ0IFJ1bGluZycsXG4gICAgICAgIGNvbW1pdHRlZDogOSxcbiAgICAgICAgcHJvamVjdGVkOiA5LFxuICAgICAgICBib2R5OiBMRUdBTF9DQVNFUy5icm93bi52aWN0b3J5U3VtbWFyeSxcbiAgICAgICAgYnVsbGV0czogW1xuICAgICAgICAgICc8c3Ryb25nPk1pc3NvdXJpIGV4IHJlbC4gR2FpbmVzICgxOTM4KTo8L3N0cm9uZz4gRXN0YWJsaXNoZWQgc3RhdGVzIGNhbm5vdCBvdXRzb3VyY2UgRm91cnRlZW50aCBBbWVuZG1lbnQgZXF1YWxpdHkgYWNyb3NzIHN0YXRlIGxpbmVzLicsXG4gICAgICAgICAgJzxzdHJvbmc+U3dlYXR0IHYuIFBhaW50ZXIgKDE5NTApOjwvc3Ryb25nPiBQcm92ZWQgaW50YW5naWJsZSBmYWN0b3JzXHUyMDE0cHJlc3RpZ2UsIGZhY3VsdHksIGFuZCBhbHVtbmkgbmV0d29ya3NcdTIwMTRtYWtlIHNlcGFyYXRlIHNjaG9vbHMgaW5oZXJlbnRseSB1bmVxdWFsLicsXG4gICAgICAgICAgJzxzdHJvbmc+TWNMYXVyaW4gdi4gT2tsYWhvbWEgKDE5NTApOjwvc3Ryb25nPiBFc3RhYmxpc2hlZCB0aGF0IHN0YXRlLWVuZm9yY2VkIGlzb2xhdGlvbiBpbnNpZGUgYSBzY2hvb2wgY2F1c2VzIGFjYWRlbWljIGFuZCBjb25zdGl0dXRpb25hbCBoYXJtLicsXG4gICAgICAgICAgJzxzdHJvbmc+QnJvd24gdi4gQm9hcmQgKDE5NTQpOjwvc3Ryb25nPiBCcmlkZ2VkIEtlbm5ldGggJiBNYW1pZSBDbGFya1x1MjAxOXMgRG9sbCBUZXN0IHBzeWNob2xvZ2ljYWwgZXZpZGVuY2Ugd2l0aCB0aGUgRm91cnRlZW50aCBBbWVuZG1lbnQgdG8gb3ZlcnR1cm4gUGxlc3N5IGluIHB1YmxpYyBzY2hvb2xzLicsXG4gICAgICAgIF0sXG4gICAgICAgIGFjdGlvbnM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ0luc3BlY3QgQ29tcGxldGVkIERlc2snLFxuICAgICAgICAgICAgcHJpbWFyeTogZmFsc2UsXG4gICAgICAgICAgICBvbkNsaWNrOiAoKSA9PiB0aGlzLmNsb3NlUnVsaW5nKCksXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ1BsYXkgQWdhaW4nLFxuICAgICAgICAgICAgcHJpbWFyeTogdHJ1ZSxcbiAgICAgICAgICAgIG9uQ2xpY2s6ICgpID0+IHtcbiAgICAgICAgICAgICAgdGhpcy5jbG9zZUFsbE1vZGFscygpO1xuICAgICAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc2V0Q2FtcGFpZ24oKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEZyYWN0dXJlZCBvciBGYWlsZWQgUnVsaW5nIVxuICAgIHNvdW5kLnBsYXkoJ29iamVjdGlvbicpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uQnJvd25SZXNvbHZlZCh0b3RhbEp1c3RpY2VzLCAwLCBmYWxzZSk7XG5cbiAgICBjb25zdCBidWxsZXRzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgZ2lkIG9mIG1pc3NpbmdHcmFkcykge1xuICAgICAgY29uc3QgZyA9IExFR0FMX0NBU0VTW2dpZF07XG4gICAgICBidWxsZXRzLnB1c2goXG4gICAgICAgIGA8c3Ryb25nPk1pc3NpbmcgTGluayBcdTIwMTQgJHtnLmZ1bGxOYW1lfSAoLSR7Zy5qdXN0aWNlV2VpZ2h0fSBKdXN0aWNlJHtnLmp1c3RpY2VXZWlnaHQgPiAxID8gJ3MnIDogJyd9KTo8L3N0cm9uZz4gV2l0aG91dCB0aGlzIHByZWNlZGVudCwgc2tlcHRpY2FsIEp1c3RpY2VzIHF1ZXN0aW9uZWQgd2hldGhlciAke2cucHJlY2VkZW50UnVsZS50b0xvd2VyQ2FzZSgpfWAsXG4gICAgICApO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHcgb2Ygd2Vha0Nob3Nlbikge1xuICAgICAgYnVsbGV0cy5wdXNoKGA8c3Ryb25nPldlYWsgQnJpZWYgQXJndW1lbnQgKCR7dy50aXRsZX0pOjwvc3Ryb25nPiAke3cub2JqZWN0aW9uTm90ZX1gKTtcbiAgICB9XG5cbiAgICBjb25zdCBpc01ham9yaXR5ID0gdG90YWxKdXN0aWNlcyA+PSA1O1xuICAgIGNvbnN0IGhlYWRsaW5lID0gaXNNYWpvcml0eVxuICAgICAgPyBgRnJhY3R1cmVkICR7dG90YWxKdXN0aWNlc31cdTIwMTMkezkgLSB0b3RhbEp1c3RpY2VzfSBSdWxpbmcgXHUyMDE0IFVuYW5pbWl0eSBMb3N0YFxuICAgICAgOiBgRmFpbGVkICR7dG90YWxKdXN0aWNlc31cdTIwMTMkezkgLSB0b3RhbEp1c3RpY2VzfSBWb3RlIFx1MjAxNCBQbGVzc3kgU3Vydml2ZXNgO1xuXG4gICAgY29uc3Qgc3VtbWFyeSA9IGlzTWFqb3JpdHlcbiAgICAgID8gYFlvdSB3b24gYSBuYXJyb3cgJHt0b3RhbEp1c3RpY2VzfVx1MjAxMyR7OSAtIHRvdGFsSnVzdGljZXN9IG1ham9yaXR5LCBidXQgQ2hpZWYgSnVzdGljZSBXYXJyZW4gd2FybmVkIHRoYXQgYSBzcGxpdCBDb3VydCBvbiBLLTEyIGRlc2VncmVnYXRpb24gd291bGQgaW52aXRlIG1hc3NpdmUgZGVmaWFuY2UuIEJhY2t0cmFjayB0byBidWlsZCB0aGUgZnVsbCBncmFkdWF0ZS1zY2hvb2wgcHJlY2VkZW50IGNoYWluIGZvciBhIHVuYW5pbW91cyA5XHUyMDEzMCBkZWNpc2lvbiFgXG4gICAgICA6IGBKdW1waW5nIHRvIEstMTIgd2l0aG91dCB0aGUgZnVsbCBhcHBlbGxhdGUgZm91bmRhdGlvbiBsZWZ0IHRoZSBDb3VydCB1bmNvbnZpbmNlZCAoJHt0b3RhbEp1c3RpY2VzfVx1MjAxMyR7OSAtIHRvdGFsSnVzdGljZXN9KS4gQmFja3RyYWNrIHRvIHRoZSBkZXNrIHRvIHdpbiB0aGUgbWlzc2luZyBncmFkdWF0ZS1zY2hvb2wgcHJlY2VkZW50cyBmaXJzdC5gO1xuXG4gICAgdGhpcy5zaG93UnVsaW5nTW9kYWwoe1xuICAgICAgdmljdG9yeTogZmFsc2UsXG4gICAgICBiYWRnZTogaXNNYWpvcml0eSA/ICdGcmFjdHVyZWQgT3BpbmlvbicgOiAnQXBwZWFsIFJlamVjdGVkJyxcbiAgICAgIGhlYWRpbmc6IGhlYWRsaW5lLFxuICAgICAgdm90ZVRleHQ6IGAke3RvdGFsSnVzdGljZXN9XHUyMDEzJHs5IC0gdG90YWxKdXN0aWNlc30gU3VwcmVtZSBDb3VydCBWb3RlICg5XHUyMDEzMCBOZWVkZWQpYCxcbiAgICAgIGNvbW1pdHRlZDogdG90YWxKdXN0aWNlcyxcbiAgICAgIHByb2plY3RlZDogdG90YWxKdXN0aWNlcyxcbiAgICAgIGJvZHk6IHN1bW1hcnksXG4gICAgICBidWxsZXRzLFxuICAgICAgYWN0aW9uczogW1xuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6ICdSZXN0YXJ0IENhbXBhaWduJyxcbiAgICAgICAgICBwcmltYXJ5OiBmYWxzZSxcbiAgICAgICAgICBvbkNsaWNrOiAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLmNsb3NlQWxsTW9kYWxzKCk7XG4gICAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc2V0Q2FtcGFpZ24oKTtcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6ICdCYWNrdHJhY2sgJiBTdHJlbmd0aGVuIENoYWluJyxcbiAgICAgICAgICBwcmltYXJ5OiB0cnVlLFxuICAgICAgICAgIG9uQ2xpY2s6ICgpID0+IHRoaXMuY2xvc2VSdWxpbmcoKSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dSdWxpbmdNb2RhbChvcHRzOiB7XG4gICAgdmljdG9yeTogYm9vbGVhbjtcbiAgICBiYWRnZTogc3RyaW5nO1xuICAgIGhlYWRpbmc6IHN0cmluZztcbiAgICB2b3RlVGV4dDogc3RyaW5nO1xuICAgIGNvbW1pdHRlZDogbnVtYmVyO1xuICAgIHByb2plY3RlZDogbnVtYmVyO1xuICAgIGJvZHk6IHN0cmluZztcbiAgICBidWxsZXRzOiBzdHJpbmdbXTtcbiAgICBhY3Rpb25zOiBBcnJheTx7IGxhYmVsOiBzdHJpbmc7IHByaW1hcnk6IGJvb2xlYW47IG9uQ2xpY2s6ICgpID0+IHZvaWQgfT47XG4gIH0pOiB2b2lkIHtcbiAgICB0aGlzLnJ1bGluZ0JhZGdlLnRleHRDb250ZW50ID0gb3B0cy5iYWRnZTtcbiAgICB0aGlzLnJ1bGluZ0JhZGdlLmNsYXNzTmFtZSA9IGBydWxpbmctYmFkZ2UgJHtvcHRzLnZpY3RvcnkgPyAndmljdG9yeScgOiAnZnJhY3R1cmVkJ31gO1xuICAgIHRoaXMucnVsaW5nSGVhZGluZy50ZXh0Q29udGVudCA9IG9wdHMuaGVhZGluZztcbiAgICB0aGlzLnJ1bGluZ1ZvdGVCYXIuc3R5bGUuZGlzcGxheSA9ICdmbGV4JztcbiAgICB0aGlzLnJ1bGluZ1ZvdGVUZXh0LnRleHRDb250ZW50ID0gb3B0cy52b3RlVGV4dDtcbiAgICB0aGlzLnJlbmRlckp1c3RpY2VQaXBzKHRoaXMucnVsaW5nUGlwcywgb3B0cy5jb21taXR0ZWQsIG9wdHMucHJvamVjdGVkKTtcbiAgICB0aGlzLnJ1bGluZ0JvZHkudGV4dENvbnRlbnQgPSBvcHRzLmJvZHk7XG5cbiAgICB0aGlzLnJ1bGluZ0xpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBodG1sIG9mIG9wdHMuYnVsbGV0cykge1xuICAgICAgY29uc3QgbGkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdsaScpO1xuICAgICAgbGkuaW5uZXJIVE1MID0gaHRtbDtcbiAgICAgIHRoaXMucnVsaW5nTGlzdC5hcHBlbmRDaGlsZChsaSk7XG4gICAgfVxuXG4gICAgdGhpcy5ydWxpbmdBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgYWN0IG9mIG9wdHMuYWN0aW9ucykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGFjdC5wcmltYXJ5ID8gJ2JyYXNzLWJ0bicgOiAnc2Vjb25kYXJ5LWJ0bic7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBhY3QubGFiZWw7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIGFjdC5vbkNsaWNrKCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMucnVsaW5nQWN0aW9ucy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIHRoaXMucnVsaW5nT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5odWRCYXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuZGVza0hpbnQuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICB9XG5cbiAgY2xvc2VCcmllZigpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZUNhc2VJZCA9IG51bGw7XG4gICAgdGhpcy5icmllZk92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uQnJpZWZDbG9zZWQoKTtcbiAgICB0aGlzLmh1ZEJhci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5kZXNrSGludC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBjbG9zZVJ1bGluZygpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZUNhc2VJZCA9IG51bGw7XG4gICAgdGhpcy5ydWxpbmdPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vbkJyaWVmQ2xvc2VkKCk7XG4gICAgdGhpcy5odWRCYXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIHRoaXMuZGVza0hpbnQuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICB9XG5cbiAgY2xvc2VBbGxNb2RhbHMoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVDYXNlSWQgPSBudWxsO1xuICAgIHRoaXMuYnJpZWZPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnJ1bGluZ092ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgbG9hZFN0YXRlLFxuICBzYXZlU3RhdGUsXG4gIGRlbGV0ZVN0YXRlLFxuICByZWdpc3RlckF1dG9TYXZlLFxufSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB0eXBlIHsgQ2FtcGFpZ25TYXZlLCBDYXNlSWQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEdSQURVQVRFX0NBU0VfSURTIH0gZnJvbSAnLi9kYXRhL2Nhc2VzJztcblxuY29uc3QgU0FWRV9LRVkgPSAnY2hhaW5fb2ZfcHJlY2VkZW50X3NhdmVfdjEnO1xuY29uc3QgUkVDT1JEX0tFWSA9ICdjaGFpbl9vZl9wcmVjZWRlbnRfcmVjb3Jkc192MSc7XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NBVkU6IENhbXBhaWduU2F2ZSA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgd29uUHJlY2VkZW50czogW10sXG4gIHNjb3JlOiAwLFxuICBhdHRlbXB0czogMCxcbiAgYmVzdFVuYW5pbWl0eTogMCxcbiAgYmVzdFNjb3JlOiAwLFxufTtcblxuZnVuY3Rpb24gc2FuaXRpemVQcmVjZWRlbnRzKHJhdzogdW5rbm93bik6IENhc2VJZFtdIHtcbiAgaWYgKCFBcnJheS5pc0FycmF5KHJhdykpIHJldHVybiBbXTtcbiAgY29uc3QgdmFsaWQgPSBuZXcgU2V0PENhc2VJZD4oWy4uLkdSQURVQVRFX0NBU0VfSURTLCAnYnJvd24nXSk7XG4gIGNvbnN0IG91dDogQ2FzZUlkW10gPSBbXTtcbiAgZm9yIChjb25zdCBpdGVtIG9mIHJhdykge1xuICAgIGlmICh0eXBlb2YgaXRlbSA9PT0gJ3N0cmluZycgJiYgdmFsaWQuaGFzKGl0ZW0gYXMgQ2FzZUlkKSAmJiAhb3V0LmluY2x1ZGVzKGl0ZW0gYXMgQ2FzZUlkKSkge1xuICAgICAgb3V0LnB1c2goaXRlbSBhcyBDYXNlSWQpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gb3V0O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZENhbXBhaWduU2F2ZSgpOiBQcm9taXNlPENhbXBhaWduU2F2ZT4ge1xuICBjb25zdCBbcmF3U2F2ZSwgcmF3UmVjXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBsb2FkU3RhdGU8UGFydGlhbDxDYW1wYWlnblNhdmU+IHwgbnVsbD4oU0FWRV9LRVksIG51bGwpLFxuICAgIGxvYWRTdGF0ZTx7IGJlc3RVbmFuaW1pdHk/OiBudW1iZXI7IGJlc3RTY29yZT86IG51bWJlciB9IHwgbnVsbD4oUkVDT1JEX0tFWSwgbnVsbCksXG4gIF0pO1xuXG4gIGNvbnN0IGJhc2U6IENhbXBhaWduU2F2ZSA9IHsgLi4uREVGQVVMVF9TQVZFLCB3b25QcmVjZWRlbnRzOiBbXSB9O1xuICBpZiAocmF3U2F2ZSAmJiB0eXBlb2YgcmF3U2F2ZSA9PT0gJ29iamVjdCcpIHtcbiAgICBiYXNlLndvblByZWNlZGVudHMgPSBzYW5pdGl6ZVByZWNlZGVudHMocmF3U2F2ZS53b25QcmVjZWRlbnRzKTtcbiAgICBiYXNlLnNjb3JlID0gTnVtYmVyLmlzRmluaXRlKHJhd1NhdmUuc2NvcmUpID8gTnVtYmVyKHJhd1NhdmUuc2NvcmUpIDogMDtcbiAgICBiYXNlLmF0dGVtcHRzID0gTnVtYmVyLmlzRmluaXRlKHJhd1NhdmUuYXR0ZW1wdHMpID8gTnVtYmVyKHJhd1NhdmUuYXR0ZW1wdHMpIDogMDtcbiAgfVxuICBpZiAocmF3UmVjICYmIHR5cGVvZiByYXdSZWMgPT09ICdvYmplY3QnKSB7XG4gICAgYmFzZS5iZXN0VW5hbmltaXR5ID0gTnVtYmVyLmlzRmluaXRlKHJhd1JlYy5iZXN0VW5hbmltaXR5KSA/IE51bWJlcihyYXdSZWMuYmVzdFVuYW5pbWl0eSkgOiAwO1xuICAgIGJhc2UuYmVzdFNjb3JlID0gTnVtYmVyLmlzRmluaXRlKHJhd1JlYy5iZXN0U2NvcmUpID8gTnVtYmVyKHJhd1JlYy5iZXN0U2NvcmUpIDogMDtcbiAgfVxuICByZXR1cm4gYmFzZTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVDYW1wYWlnbkNoZWNrcG9pbnQoc2F2ZTogQ2FtcGFpZ25TYXZlKTogUHJvbWlzZTx2b2lkPiB7XG4gIGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBzYXZlU3RhdGUoU0FWRV9LRVksIHtcbiAgICAgIHNjaGVtYVZlcnNpb246IHNhdmUuc2NoZW1hVmVyc2lvbixcbiAgICAgIHdvblByZWNlZGVudHM6IHNhdmUud29uUHJlY2VkZW50cyxcbiAgICAgIHNjb3JlOiBzYXZlLnNjb3JlLFxuICAgICAgYXR0ZW1wdHM6IHNhdmUuYXR0ZW1wdHMsXG4gICAgfSksXG4gICAgc2F2ZVN0YXRlKFJFQ09SRF9LRVksIHtcbiAgICAgIGJlc3RVbmFuaW1pdHk6IHNhdmUuYmVzdFVuYW5pbWl0eSxcbiAgICAgIGJlc3RTY29yZTogc2F2ZS5iZXN0U2NvcmUsXG4gICAgfSksXG4gIF0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY2xlYXJBY3RpdmVSdW4ocmVjb3JkczogeyBiZXN0VW5hbmltaXR5OiBudW1iZXI7IGJlc3RTY29yZTogbnVtYmVyIH0pOiBQcm9taXNlPHZvaWQ+IHtcbiAgYXdhaXQgZGVsZXRlU3RhdGUoU0FWRV9LRVkpO1xuICBhd2FpdCBzYXZlU3RhdGUoUkVDT1JEX0tFWSwgcmVjb3Jkcyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiaW5kQ2FtcGFpZ25BdXRvU2F2ZShnZXRTbmFwc2hvdDogKCkgPT4gQ2FtcGFpZ25TYXZlKTogKCkgPT4gdm9pZCB7XG4gIHJldHVybiByZWdpc3RlckF1dG9TYXZlKFxuICAgICgpID0+IHtcbiAgICAgIGNvbnN0IHNuYXAgPSBnZXRTbmFwc2hvdCgpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgW1NBVkVfS0VZXToge1xuICAgICAgICAgIHNjaGVtYVZlcnNpb246IHNuYXAuc2NoZW1hVmVyc2lvbixcbiAgICAgICAgICB3b25QcmVjZWRlbnRzOiBzbmFwLndvblByZWNlZGVudHMsXG4gICAgICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICAgICAgYXR0ZW1wdHM6IHNuYXAuYXR0ZW1wdHMsXG4gICAgICAgIH0sXG4gICAgICAgIFtSRUNPUkRfS0VZXToge1xuICAgICAgICAgIGJlc3RVbmFuaW1pdHk6IHNuYXAuYmVzdFVuYW5pbWl0eSxcbiAgICAgICAgICBiZXN0U2NvcmU6IHNuYXAuYmVzdFNjb3JlLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHsgaW50ZXJ2YWxNczogMTIwMDAgfSxcbiAgKTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDQW5CLHNCQUFtQjs7O0FDRVosTUFBTSxvQkFBOEIsQ0FBQyxVQUFVLFVBQVUsVUFBVTtBQUVuRSxNQUFNLGNBQTRDO0FBQUEsSUFDdkQsUUFBUTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsU0FDRTtBQUFBLE1BQ0YsZUFBZTtBQUFBLE1BQ2YsZUFBZTtBQUFBLE1BQ2Ysb0JBQW9CO0FBQUEsTUFDcEIsY0FBYztBQUFBLE1BQ2QsV0FBVyxDQUFDO0FBQUEsTUFDWixnQkFBZ0I7QUFBQSxNQUNoQixrQkFDRTtBQUFBLElBQ0o7QUFBQSxJQUVBLFFBQVE7QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxNQUNYLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLGFBQWE7QUFBQSxNQUNiLFNBQ0U7QUFBQSxNQUNGLGVBQWU7QUFBQSxNQUNmLGVBQWU7QUFBQSxNQUNmLG9CQUFvQjtBQUFBLE1BQ3BCLFdBQVc7QUFBQSxRQUNUO0FBQUEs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
