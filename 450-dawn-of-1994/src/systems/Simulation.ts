import EventEmitter from 'eventemitter3';
import {
  ACTIONS,
  DILEMMAS,
  FLASHPOINT_TEMPLATES,
  REGIONS,
  SECONDS_PER_MONTH,
  TOTAL_MONTHS,
  formatMonthDate,
  getPhaseForMonth,
} from '../data/content';
import type {
  ActionType,
  Dilemma,
  Flashpoint,
  FlashpointKind,
  GameMetrics,
  GameScreen,
  PillarId,
  RegionId,
  SafeZone,
  SimStateSnapshot,
} from '../types';

export interface DeployEvent {
  action: ActionType;
  regionId: RegionId;
  feedbackText: string;
  resolved: boolean;
}

export interface FlashpointEvent {
  flashpoint: Flashpoint;
}

export interface SimEvents {
  stateChanged: (snapshot: SimStateSnapshot) => void;
  deployed: (ev: DeployEvent) => void;
  flashpointSpawned: (ev: FlashpointEvent) => void;
  flashpointResolved: (ev: { regionId: RegionId; title: string }) => void;
  dilemmaOpened: (dilemma: Dilemma) => void;
  dilemmaResolved: (ev: { headline: string; positive: boolean }) => void;
  ended: (ev: { victory: boolean; reason: string }) => void;
}

const MAX_TOKENS = 5;
const TOKEN_REGEN_SEC = 4.0;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export class Simulation extends EventEmitter<SimEvents> {
  private screen: GameScreen = 'title';
  private month = 0;
  private metrics: GameMetrics = {
    unity: 64,
    trust: 56,
    stability: 66,
    readiness: 10,
  };
  private tokens = 3;
  private tokenTimer = 0;
  private cooldowns: Record<ActionType, number> = {
    committee: 0,
    broadcast: 0,
    elder: 0,
    observer: 0,
  };
  private flashpoints: Flashpoint[] = [];
  private safeZones: SafeZone[] = [];
  private securedPillars: PillarId[] = [];
  private triggeredDilemmas = new Set<string>();
  private activeDilemma: Dilemma | null = null;
  private resolvedFlashpoints = 0;
  private dilemmasResolved = 0;
  private paused = false;
  private speed: 1 | 2 = 1;
  private defeatReason: string | null = null;
  private spawnTimer = 2.8;
  private nextFpSeq = 1;
  private bannerSeq = 1;
  private lastBanner: { text: string; isAlert: boolean; id: number } | null = null;
  private rngState = 19940427;

  private nextRandom(): number {
    // Deterministic LCG so sim(seconds) behaves reproducibly
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0xffffffff;
  }

  reset(toPlaying: boolean): void {
    this.screen = toPlaying ? 'playing' : 'title';
    this.month = 0;
    this.metrics = {
      unity: 64,
      trust: 56,
      stability: 66,
      readiness: 10,
    };
    this.tokens = 3;
    this.tokenTimer = 0;
    this.cooldowns = {
      committee: 0,
      broadcast: 0,
      elder: 0,
      observer: 0,
    };
    this.flashpoints = [];
    this.safeZones = [];
    this.securedPillars = [];
    this.triggeredDilemmas.clear();
    this.activeDilemma = null;
    this.resolvedFlashpoints = 0;
    this.dilemmasResolved = 0;
    this.paused = false;
    this.speed = 1;
    this.defeatReason = null;
    this.spawnTimer = 2.2;
    this.nextFpSeq = 1;
    this.rngState = 19940427;
    this.lastBanner = toPlaying
      ? {
          text: 'February 1990: Talks open. Defuse regional hotspots and build constitutional consensus.',
          isAlert: false,
          id: this.bannerSeq++,
        }
      : null;

    if (toPlaying) {
      // Seed one immediate gentle flashpoint so the player sees live map action right away
      this.spawnFlashpoint('rumor_panic', 'witwatersrand', 34);
    }

    this.emitSnapshot();
  }

  start(): void {
    this.reset(true);
  }

  setPaused(p: boolean): void {
    this.paused = p;
    this.emitSnapshot();
  }

  togglePause(): boolean {
    if (this.screen !== 'playing') return this.paused;
    this.paused = !this.paused;
    this.emitSnapshot();
    return this.paused;
  }

  toggleSpeed(): 1 | 2 {
    this.speed = this.speed === 1 ? 2 : 1;
    this.emitSnapshot();
    return this.speed;
  }

  getSnapshot(): SimStateSnapshot {
    const score = this.computeScore();
    return {
      screen: this.screen,
      month: this.month,
      dateText: formatMonthDate(this.month),
      phase: getPhaseForMonth(this.month),
      metrics: { ...this.metrics },
      tokens: this.tokens,
      maxTokens: MAX_TOKENS,
      tokenProgress: this.tokens >= MAX_TOKENS ? 1 : this.tokenTimer / TOKEN_REGEN_SEC,
      cooldowns: { ...this.cooldowns },
      flashpoints: this.flashpoints.map((f) => ({ ...f })),
      safeZones: this.safeZones.map((s) => ({ ...s })),
      securedPillars: [...this.securedPillars],
      activeDilemma: this.activeDilemma,
      score,
      resolvedFlashpoints: this.resolvedFlashpoints,
      dilemmasResolved: this.dilemmasResolved,
      paused: this.paused,
      speed: this.speed,
      defeatReason: this.defeatReason,
      lastBanner: this.lastBanner ? { ...this.lastBanner } : null,
    };
  }

  private computeScore(): number {
    const metricSum =
      this.metrics.unity * 10 +
      this.metrics.trust * 10 +
      this.metrics.stability * 10 +
      this.metrics.readiness * 12;
    return Math.round(
      metricSum + this.securedPillars.length * 450 + this.resolvedFlashpoints * 120,
    );
  }

  private setBanner(text: string, isAlert = false): void {
    this.lastBanner = { text, isAlert, id: this.bannerSeq++ };
  }

  step(rawDtSeconds: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    const dt = Math.min(rawDtSeconds, 0.25) * this.speed;
    if (dt <= 0) return;

    // 1. Advance timeline
    this.month = Math.min(TOTAL_MONTHS, this.month + dt / SECONDS_PER_MONTH);

    // 2. Regenerate action tokens
    if (this.tokens < MAX_TOKENS) {
      this.tokenTimer += dt;
      while (this.tokenTimer >= TOKEN_REGEN_SEC && this.tokens < MAX_TOKENS) {
        this.tokenTimer -= TOKEN_REGEN_SEC;
        this.tokens += 1;
      }
      if (this.tokens >= MAX_TOKENS) this.tokenTimer = 0;
    }

    // 3. Tick action cooldowns
    (Object.keys(this.cooldowns) as ActionType[]).forEach((k) => {
      if (this.cooldowns[k] > 0) {
        this.cooldowns[k] = Math.max(0, this.cooldowns[k] - dt);
      }
    });

    // 4. Tick Safe Zones & passive benefits
    for (let i = this.safeZones.length - 1; i >= 0; i--) {
      const sz = this.safeZones[i];
      sz.remainingSeconds -= dt;
      if (sz.kind === 'observer') {
        this.metrics.trust = clamp(this.metrics.trust + 0.35 * dt, 0, 100);
      } else {
        this.metrics.stability = clamp(this.metrics.stability + 0.25 * dt, 0, 100);
      }
      if (sz.remainingSeconds <= 0) {
        this.safeZones.splice(i, 1);
      }
    }

    // 5. Passive Election Readiness growth when calm & healthy
    const activeCount = this.flashpoints.length;
    if (activeCount === 0 && this.metrics.stability >= 45) {
      this.metrics.readiness = clamp(this.metrics.readiness + 0.65 * dt, 0, 100);
      this.metrics.unity = clamp(this.metrics.unity + 0.18 * dt, 0, 100);
    }

    // 6. Tick Flashpoints (escalation, drain, rumor spread)
    const phase = getPhaseForMonth(this.month);
    for (let i = this.flashpoints.length - 1; i >= 0; i--) {
      const fp = this.flashpoints[i];
      fp.age += dt;
      const hasSafeZone = this.safeZones.some((sz) => sz.regionId === fp.regionId);
      const escRate = (hasSafeZone ? 1.0 : 2.5 + phase.index * 0.45) * dt;
      fp.severity = clamp(fp.severity + escRate, 0, 100);

      // Metric drain proportional to severity
      const sevFactor = 0.4 + (fp.severity / 100) * 1.1;
      if (fp.kind === 'rumor_panic') {
        this.metrics.trust = clamp(this.metrics.trust - 0.85 * sevFactor * dt, 0, 100);
        this.metrics.stability = clamp(this.metrics.stability - 0.55 * sevFactor * dt, 0, 100);
      } else if (fp.kind === 'economic_strike') {
        this.metrics.stability = clamp(this.metrics.stability - 0.8 * sevFactor * dt, 0, 100);
        this.metrics.unity = clamp(this.metrics.unity - 0.65 * sevFactor * dt, 0, 100);
      } else if (fp.kind === 'disruptor_rally') {
        this.metrics.unity = clamp(this.metrics.unity - 0.9 * sevFactor * dt, 0, 100);
        this.metrics.stability = clamp(this.metrics.stability - 0.85 * sevFactor * dt, 0, 100);
      } else {
        this.metrics.stability = clamp(this.metrics.stability - 1.15 * sevFactor * dt, 0, 100);
        this.metrics.unity = clamp(this.metrics.unity - 0.75 * sevFactor * dt, 0, 100);
      }

      // Rumor / tension spread if unaddressed above 72 severity
      if (fp.severity >= 72) {
        fp.spreadTimer -= dt;
        if (fp.spreadTimer <= 0) {
          fp.spreadTimer = 11;
          this.trySpreadFrom(fp);
        }
      }
    }

    // 7. Spawn new flashpoints based on phase cadence
    this.spawnTimer -= dt;
    const maxConcurrent = phase.index >= 2 ? 3 : 2;
    if (this.spawnTimer <= 0 && this.flashpoints.length < maxConcurrent) {
      const baseInterval = Math.max(6.2, 10.2 - phase.index * 1.1);
      this.spawnTimer = baseInterval + this.nextRandom() * 3.0;
      this.spawnRandomFlashpoint(phase.index);
    }

    // 8. Check Constitutional Dilemmas
    for (const dilemma of DILEMMAS) {
      if (
        !this.triggeredDilemmas.has(dilemma.id) &&
        this.month >= dilemma.triggerMonth
      ) {
        this.triggeredDilemmas.add(dilemma.id);
        this.activeDilemma = dilemma;
        this.screen = 'dilemma';
        this.emit('dilemmaOpened', dilemma);
        this.emitSnapshot();
        return;
      }
    }

    // 9. Check Loss conditions
    if (this.metrics.stability <= 0) {
      this.screen = 'gameover';
      this.defeatReason =
        'Escalating regional flashpoints overwhelmed local peace structures, forcing talks to suspend.';
      this.emit('ended', { victory: false, reason: this.defeatReason });
      this.emitSnapshot();
      return;
    }
    if (this.metrics.unity <= 0) {
      this.screen = 'gameover';
      this.defeatReason =
        'Multi-party delegate consensus fractured before an inclusive constitutional accord could hold.';
      this.emit('ended', { victory: false, reason: this.defeatReason });
      this.emitSnapshot();
      return;
    }

    // 10. Check Election Day Victory (April 1994 reached!)
    if (this.month >= TOTAL_MONTHS) {
      // Ensure readiness reflects final milestone
      this.metrics.readiness = clamp(
        Math.max(this.metrics.readiness, 60 + this.securedPillars.length * 8),
        0,
        100,
      );
      this.screen = 'victory';
      this.emit('ended', {
        victory: true,
        reason: 'April 27, 1994: Millions queue peacefully across South Africa to cast their historic democratic ballot.',
      });
      this.emitSnapshot();
      return;
    }

    this.emitSnapshot();
  }

  private trySpreadFrom(source: Flashpoint): void {
    const reg = REGIONS.find((r) => r.id === source.regionId);
    if (!reg) return;
    const candidates = reg.neighbors.filter(
      (nId) =>
        !this.flashpoints.some((f) => f.regionId === nId) &&
        !this.safeZones.some((sz) => sz.regionId === nId),
    );
    if (candidates.length === 0) return;
    const targetId = candidates[Math.floor(this.nextRandom() * candidates.length)];
    this.spawnFlashpoint('rumor_panic', targetId, 38);
    const targetName = REGIONS.find((r) => r.id === targetId)?.name ?? targetId;
    this.setBanner(`Rumors spread into ${targetName}! Deploy an Emergency Broadcast.`, true);
  }

  private spawnRandomFlashpoint(phaseIdx: number): void {
    const freeRegions = REGIONS.filter(
      (r) => !this.flashpoints.some((f) => f.regionId === r.id),
    );
    if (freeRegions.length === 0) return;
    // Slightly prefer non-safe-zone regions
    const unprotected = freeRegions.filter(
      (r) => !this.safeZones.some((sz) => sz.regionId === r.id),
    );
    const pool = unprotected.length > 0 ? unprotected : freeRegions;
    const reg = pool[Math.floor(this.nextRandom() * pool.length)];

    const kinds: FlashpointKind[] =
      phaseIdx === 0
        ? ['rumor_panic', 'economic_strike']
        : phaseIdx === 1
          ? ['rumor_panic', 'economic_strike', 'disruptor_rally']
          : ['rumor_panic', 'economic_strike', 'disruptor_rally', 'regional_clash'];

    const kind = kinds[Math.floor(this.nextRandom() * kinds.length)];
    const initialSeverity = 34 + Math.floor(this.nextRandom() * 14) + phaseIdx * 4;
    this.spawnFlashpoint(kind, reg.id, initialSeverity);
  }

  private spawnFlashpoint(kind: FlashpointKind, regionId: RegionId, severity: number): void {
    if (this.flashpoints.some((f) => f.regionId === regionId)) return;
    const tpl = FLASHPOINT_TEMPLATES[kind];
    const title = tpl.titles[Math.floor(this.nextRandom() * tpl.titles.length)];
    const fp: Flashpoint = {
      id: `fp_${this.nextFpSeq++}`,
      regionId,
      kind,
      title,
      severity: clamp(severity, 20, 90),
      maxSeverity: 100,
      spreadTimer: 9,
      age: 0,
    };
    this.flashpoints.push(fp);
    const regionName = REGIONS.find((r) => r.id === regionId)?.name ?? regionId;
    this.setBanner(`${tpl.label} in ${regionName}: ${title}`, true);
    this.emit('flashpointSpawned', { flashpoint: { ...fp } });
  }

  deploy(actionId: ActionType, regionId: RegionId): boolean {
    if (this.screen !== 'playing') return false;
    const cfg = ACTIONS.find((a) => a.id === actionId);
    if (!cfg) return false;
    if (this.tokens < cfg.cost) return false;
    if (this.cooldowns[actionId] > 0) return false;

    const region = REGIONS.find((r) => r.id === regionId);
    if (!region) return false;

    this.tokens -= cfg.cost;
    this.cooldowns[actionId] = cfg.cooldownSec;

    let feedbackText = '';
    let resolved = false;
    const fpIdx = this.flashpoints.findIndex((f) => f.regionId === regionId);

    if (actionId === 'committee') {
      // Local Peace Committee: steady defusal + local Safe Zone
      this.addOrRefreshSafeZone(regionId, 16, 'committee');
      if (fpIdx >= 0) {
        const fp = this.flashpoints[fpIdx];
        fp.severity -= 58;
        if (fp.severity <= 0) {
          this.resolveFlashpointAt(fpIdx, 5, 3, 4);
          feedbackText = 'Peace Committee Resolved!';
          resolved = true;
        } else {
          this.metrics.stability = clamp(this.metrics.stability + 3, 0, 100);
          feedbackText = 'Tension Eased · Safe Zone';
        }
      } else {
        this.metrics.stability = clamp(this.metrics.stability + 4, 0, 100);
        this.metrics.unity = clamp(this.metrics.unity + 2, 0, 100);
        feedbackText = 'Safe Zone Established';
      }
      this.setBanner(`Local Peace Committee active in ${region.name}.`, false);
    } else if (actionId === 'broadcast') {
      // Emergency Broadcast: calms rumors in region + all neighbors
      const affectedIds: RegionId[] = [regionId, ...region.neighbors];
      let calmed = 0;
      for (let i = this.flashpoints.length - 1; i >= 0; i--) {
        const fp = this.flashpoints[i];
        if (affectedIds.includes(fp.regionId)) {
          const reduction = fp.kind === 'rumor_panic' ? 85 : 38;
          fp.severity -= reduction;
          fp.spreadTimer = 14;
          calmed++;
          if (fp.severity <= 0) {
            this.resolveFlashpointAt(i, 4, 5, 3);
            resolved = true;
          }
        }
      }
      this.metrics.trust = clamp(this.metrics.trust + 5, 0, 100);
      feedbackText = calmed > 0 ? 'Rumors Calmed Across Area' : '+5 Institutional Trust';
      this.setBanner(`Emergency Broadcast calms rumors across ${region.name} & neighbors.`, false);
    } else if (actionId === 'elder') {
      // Respected Elders: high-impact ceasefire + Unity boost
      if (fpIdx >= 0) {
        this.resolveFlashpointAt(fpIdx, 8, 5, 7);
        resolved = true;
        feedbackText = 'Ceasefire Brokered · +8 Unity';
      } else {
        this.metrics.unity = clamp(this.metrics.unity + 7, 0, 100);
        this.metrics.stability = clamp(this.metrics.stability + 4, 0, 100);
        feedbackText = '+7 National Unity';
      }
      this.setBanner(`Respected Elders broker calm and unity in ${region.name}.`, false);
    } else if (actionId === 'observer') {
      // International Observers: Trust boost + Observer Safe Zone + stabilize hotspot
      this.addOrRefreshSafeZone(regionId, 20, 'observer');
      this.metrics.trust = clamp(this.metrics.trust + 9, 0, 100);
      this.metrics.readiness = clamp(this.metrics.readiness + 5, 0, 100);
      if (fpIdx >= 0) {
        const fp = this.flashpoints[fpIdx];
        fp.severity -= 65;
        if (fp.severity <= 0) {
          this.resolveFlashpointAt(fpIdx, 5, 6, 5);
          resolved = true;
          feedbackText = 'Observers Stabilized · +9 Trust';
        } else {
          feedbackText = 'Observers Deployed · +9 Trust';
        }
      } else {
        feedbackText = 'Observers Shielding · +9 Trust';
      }
      this.setBanner(`Unarmed International Observers stationed in ${region.name}.`, false);
    }

    this.emit('deployed', { action: actionId, regionId, feedbackText, resolved });
    this.emitSnapshot();
    return true;
  }

  private resolveFlashpointAt(
    idx: number,
    unityGain: number,
    trustGain: number,
    stabilityGain: number,
  ): void {
    const [fp] = this.flashpoints.splice(idx, 1);
    this.resolvedFlashpoints += 1;
    this.metrics.unity = clamp(this.metrics.unity + unityGain, 0, 100);
    this.metrics.trust = clamp(this.metrics.trust + trustGain, 0, 100);
    this.metrics.stability = clamp(this.metrics.stability + stabilityGain, 0, 100);
    this.metrics.readiness = clamp(this.metrics.readiness + 3.5, 0, 100);
    this.emit('flashpointResolved', { regionId: fp.regionId, title: fp.title });
  }

  private addOrRefreshSafeZone(
    regionId: RegionId,
    durationSec: number,
    kind: 'committee' | 'observer',
  ): void {
    const existing = this.safeZones.find((s) => s.regionId === regionId);
    if (existing) {
      existing.remainingSeconds = Math.max(existing.remainingSeconds, durationSec);
      existing.kind = kind;
    } else {
      this.safeZones.push({ regionId, remainingSeconds: durationSec, kind });
    }
  }

  resolveDilemma(choiceIndex: number): boolean {
    if (this.screen !== 'dilemma' || !this.activeDilemma) return false;
    const choice = this.activeDilemma.choices[choiceIndex];
    if (!choice) return false;

    const eff = choice.effects;
    if (eff.unity) this.metrics.unity = clamp(this.metrics.unity + eff.unity, 0, 100);
    if (eff.trust) this.metrics.trust = clamp(this.metrics.trust + eff.trust, 0, 100);
    if (eff.stability) this.metrics.stability = clamp(this.metrics.stability + eff.stability, 0, 100);
    if (eff.readiness) this.metrics.readiness = clamp(this.metrics.readiness + eff.readiness, 0, 100);
    if (eff.tokens) this.tokens = clamp(this.tokens + eff.tokens, 0, MAX_TOKENS);
    if (eff.pillar && !this.securedPillars.includes(eff.pillar)) {
      this.securedPillars.push(eff.pillar);
    }
    if (eff.coolAllFlashpoints) {
      for (let i = this.flashpoints.length - 1; i >= 0; i--) {
        this.flashpoints[i].severity -= eff.coolAllFlashpoints;
        if (this.flashpoints[i].severity <= 0) {
          this.resolveFlashpointAt(i, 3, 2, 3);
        }
      }
    }
    if (eff.spawnStrike) {
      this.spawnFlashpoint('economic_strike', eff.spawnStrike, 52);
    }

    this.dilemmasResolved += 1;
    this.activeDilemma = null;
    this.screen = 'playing';
    this.setBanner(choice.outcomeHeadline, false);

    const positive = (eff.unity ?? 0) + (eff.trust ?? 0) + (eff.stability ?? 0) >= 0;
    this.emit('dilemmaResolved', { headline: choice.outcomeHeadline, positive });

    // Check immediate loss if a harsh choice dropped Unity or Stability to 0
    if (this.metrics.stability <= 0 || this.metrics.unity <= 0) {
      this.screen = 'gameover';
      this.defeatReason =
        this.metrics.stability <= 0
          ? 'Unrest overwhelmed the negotiations after a polarizing compromise.'
          : 'Delegate consensus collapsed during constitutional talks.';
      this.emit('ended', { victory: false, reason: this.defeatReason });
    }

    this.emitSnapshot();
    return true;
  }

  private emitSnapshot(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
