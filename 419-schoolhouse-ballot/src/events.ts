import EventEmitter from 'eventemitter3';
import type { CountyId, FloatingFeedback, GameSnapshot } from './types';

export interface GameEvents {
  'state:changed': (snapshot: GameSnapshot) => void;
  'county:selected': (countyId: CountyId) => void;
  'feedback:spawn': (feedback: FloatingFeedback) => void;
  'sfx:play': (key: 'select' | 'fund' | 'injunction' | 'volunteer' | 'turn' | 'alert') => void;
  'audio:unlock': () => void;
  'game:started': () => void;
}

export const bus = new EventEmitter<GameEvents>();
