import {
  loadState,
  saveState,
  deleteState,
  registerAutoSave,
} from '@pillowfort/web-kit/platform';
import type { CampaignSave, CaseId } from './types';
import { GRADUATE_CASE_IDS } from './data/cases';

const SAVE_KEY = 'chain_of_precedent_save_v1';
const RECORD_KEY = 'chain_of_precedent_records_v1';

export const DEFAULT_SAVE: CampaignSave = {
  schemaVersion: 1,
  wonPrecedents: [],
  score: 0,
  attempts: 0,
  bestUnanimity: 0,
  bestScore: 0,
};

function sanitizePrecedents(raw: unknown): CaseId[] {
  if (!Array.isArray(raw)) return [];
  const valid = new Set<CaseId>([...GRADUATE_CASE_IDS, 'brown']);
  const out: CaseId[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && valid.has(item as CaseId) && !out.includes(item as CaseId)) {
      out.push(item as CaseId);
    }
  }
  return out;
}

export async function loadCampaignSave(): Promise<CampaignSave> {
  const [rawSave, rawRec] = await Promise.all([
    loadState<Partial<CampaignSave> | null>(SAVE_KEY, null),
    loadState<{ bestUnanimity?: number; bestScore?: number } | null>(RECORD_KEY, null),
  ]);

  const base: CampaignSave = { ...DEFAULT_SAVE, wonPrecedents: [] };
  if (rawSave && typeof rawSave === 'object') {
    base.wonPrecedents = sanitizePrecedents(rawSave.wonPrecedents);
    base.score = Number.isFinite(rawSave.score) ? Number(rawSave.score) : 0;
    base.attempts = Number.isFinite(rawSave.attempts) ? Number(rawSave.attempts) : 0;
  }
  if (rawRec && typeof rawRec === 'object') {
    base.bestUnanimity = Number.isFinite(rawRec.bestUnanimity) ? Number(rawRec.bestUnanimity) : 0;
    base.bestScore = Number.isFinite(rawRec.bestScore) ? Number(rawRec.bestScore) : 0;
  }
  return base;
}

export async function saveCampaignCheckpoint(save: CampaignSave): Promise<void> {
  await Promise.all([
    saveState(SAVE_KEY, {
      schemaVersion: save.schemaVersion,
      wonPrecedents: save.wonPrecedents,
      score: save.score,
      attempts: save.attempts,
    }),
    saveState(RECORD_KEY, {
      bestUnanimity: save.bestUnanimity,
      bestScore: save.bestScore,
    }),
  ]);
}

export async function clearActiveRun(records: { bestUnanimity: number; bestScore: number }): Promise<void> {
  await deleteState(SAVE_KEY);
  await saveState(RECORD_KEY, records);
}

export function bindCampaignAutoSave(getSnapshot: () => CampaignSave): () => void {
  return registerAutoSave(
    () => {
      const snap = getSnapshot();
      return {
        [SAVE_KEY]: {
          schemaVersion: snap.schemaVersion,
          wonPrecedents: snap.wonPrecedents,
          score: snap.score,
          attempts: snap.attempts,
        },
        [RECORD_KEY]: {
          bestUnanimity: snap.bestUnanimity,
          bestScore: snap.bestScore,
        },
      };
    },
    { intervalMs: 12000 },
  );
}
