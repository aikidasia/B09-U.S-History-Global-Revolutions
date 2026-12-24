import EventEmitter from 'eventemitter3';
import type { GameStateSnapshot, RoundOutcome, SealId } from './types';

export interface GameEvents {
  'state:changed': (snapshot: GameStateSnapshot) => void;
  'seal:focused': (sealId: SealId | null) => void;
  'accord:ratified': (outcome: RoundOutcome, snapshot: GameStateSnapshot) => void;
  'event:alert': (kind: 'march' | 'strike' | 'festival' | 'foreign') => void;
  'foreign:exposed': () => void;
  'game:started': () => void;
  'game:ended': (collapsedEarly: boolean) => void;
  'scene:ready': () => void;
}

export const bus = new EventEmitter<GameEvents>();
