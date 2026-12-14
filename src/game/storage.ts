import { CHAPTERS } from './data';
import { QUIZ_BANK } from './quizData';
import type {
  AchievementId,
  AllChaptersSave,
  ChapterId,
  GameSaveState,
  MissionId,
  QuizMedalId,
  QuizSaveState,
} from './types';

const STORAGE_KEYS: Record<ChapterId, string> = {
  cap1: 'missao_historia_brasil_colonial_cap1_v1',
  cap2: 'missao_historia_brasil_colonial_cap2_expansao_v1',
  cap3: 'missao_historia_brasil_colonial_cap3_minas_v1',
  cap4: 'missao_historia_brasil_colonial_cap4_revoltas_v1',
  cap5: 'missao_historia_brasil_colonial_cap5_corte_v1',
};

// Legacy storage keys prior to chronological reorganization:
// old cap2 was Mineração (now cap3) and old cap3 was Corte no Rio (now cap5).
const LEGACY_MIGRATION_KEYS: Partial<Record<ChapterId, string>> = {
  cap3: 'missao_historia_brasil_colonial_cap2_v1',
  cap5: 'missao_historia_brasil_colonial_cap3_v1',
};

const MUTE_KEY = 'missao_historia_audio_muted_v1';
const TEACHER_MODE_KEY = 'missao_historia_modo_professor_v1';
const QUIZ_ANSWERED_KEY = 'quizAnsweredIds';
const QUIZ_BEST_PRIZE_KEY = 'quizBestPrize';
const QUIZ_MEDALS_KEY = 'missao_historia_cap6_quiz_medals_v1';

export function cloneDefaultChapterState(chapter: ChapterId): GameSaveState {
  const cfg = CHAPTERS[chapter];
  return {
    score: 0,
    completedMissions: [],
    collectedDocs: [],
    firstTryWins: [],
    missionScores: {},
    achievements: [],
    playerX: cfg.defaultPlayerX,
    playerY: cfg.defaultPlayerY,
  };
}

export function loadChapterSaveState(chapter: ChapterId): GameSaveState {
  const cfg = CHAPTERS[chapter];
  const validMissions = new Set<string>(cfg.missions.map((m) => m.id));
  const validAchievements = new Set<string>(cfg.achievements.map((a) => a.id));

  try {
    let raw = window.localStorage.getItem(STORAGE_KEYS[chapter]);
    let migratedFromLegacy = false;

    if (!raw) {
      const legacyKey = LEGACY_MIGRATION_KEYS[chapter];
      if (legacyKey) {
        const legacyRaw = window.localStorage.getItem(legacyKey);
        if (legacyRaw) {
          raw = legacyRaw;
          migratedFromLegacy = true;
        }
      }
    }

    if (!raw) return cloneDefaultChapterState(chapter);
    const parsed = JSON.parse(raw) as Partial<GameSaveState>;

    const completedMissions = Array.isArray(parsed.completedMissions)
      ? parsed.completedMissions.filter((id): id is MissionId => validMissions.has(id))
      : [];
    const collectedDocs = Array.isArray(parsed.collectedDocs)
      ? parsed.collectedDocs.filter((id): id is MissionId => validMissions.has(id))
      : [];
    const firstTryWins = Array.isArray(parsed.firstTryWins)
      ? parsed.firstTryWins.filter((id): id is MissionId => validMissions.has(id))
      : [];
    const rawAchievements = Array.isArray(parsed.achievements)
      ? parsed.achievements.filter((id): id is AchievementId => validAchievements.has(id))
      : [];
    const totalMissions = cfg.missions.length;
    const achievements = rawAchievements.filter((id) => {
      if (
        (id === 'historiador' ||
          id === 'arquivista_missoes' ||
          id === 'arquivista_xviii' ||
          id === 'arquivista_liberdade' ||
          id === 'arquivista_1822') &&
        collectedDocs.length < totalMissions
      ) {
        return false;
      }
      if (
        (id === 'mestre_colonial' ||
          id === 'mestre_uti_possidetis' ||
          id === 'mestre_ouro_revoltas' ||
          id === 'guardiao_emancipacao' ||
          id === 'artifice_independencia') &&
        completedMissions.length < totalMissions
      ) {
        return false;
      }
      return true;
    });

    const missionScores: Partial<Record<MissionId, number>> = {};
    if (parsed.missionScores && typeof parsed.missionScores === 'object') {
      for (const [key, val] of Object.entries(parsed.missionScores)) {
        if (validMissions.has(key) && typeof val === 'number' && Number.isFinite(val) && val > 0) {
          missionScores[key as MissionId] = val;
        }
      }
    }
    // Backfill legacy saves that completed missions prior to per-mission score tracking
    for (const id of completedMissions) {
      if (missionScores[id] === undefined) {
        missionScores[id] = firstTryWins.includes(id) ? 100 : 70;
      }
    }

    const result: GameSaveState = {
      score: typeof parsed.score === 'number' && Number.isFinite(parsed.score) ? parsed.score : 0,
      completedMissions,
      collectedDocs,
      firstTryWins,
      missionScores,
      achievements,
      playerX:
        typeof parsed.playerX === 'number' && parsed.playerX > 100 && parsed.playerX < 1180
          ? parsed.playerX
          : cfg.defaultPlayerX,
      playerY:
        typeof parsed.playerY === 'number' && parsed.playerY > 100 && parsed.playerY < 790
          ? parsed.playerY
          : cfg.defaultPlayerY,
    };

    if (migratedFromLegacy) {
      persistChapterSaveState(chapter, result);
    }

    return result;
  } catch {
    return cloneDefaultChapterState(chapter);
  }
}

export function loadAllChaptersSave(): AllChaptersSave {
  return {
    cap1: loadChapterSaveState('cap1'),
    cap2: loadChapterSaveState('cap2'),
    cap3: loadChapterSaveState('cap3'),
    cap4: loadChapterSaveState('cap4'),
    cap5: loadChapterSaveState('cap5'),
  };
}

export function persistChapterSaveState(chapter: ChapterId, state: GameSaveState): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS[chapter], JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function clearChapterSaveState(chapter: ChapterId): GameSaveState {
  try {
    window.localStorage.removeItem(STORAGE_KEYS[chapter]);
    const legacyKey = LEGACY_MIGRATION_KEYS[chapter];
    if (legacyKey) {
      window.localStorage.removeItem(legacyKey);
    }
  } catch {
    // Ignore storage restrictions
  }
  return cloneDefaultChapterState(chapter);
}

export function loadMutedPref(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveMutedPref(muted: boolean): void {
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // Ignore
  }
}

const VALID_QUIZ_IDS = new Set<string>(QUIZ_BANK.map((q) => q.id));
const VALID_QUIZ_MEDALS = new Set<string>(['vencedor_conto_reis', 'estudioso_acervo']);

export function loadQuizSaveState(): QuizSaveState {
  try {
    const rawIds = window.localStorage.getItem(QUIZ_ANSWERED_KEY);
    const parsedIds = rawIds ? (JSON.parse(rawIds) as unknown) : [];
    const uniqueIds = new Set<string>();
    if (Array.isArray(parsedIds)) {
      for (const item of parsedIds) {
        if (typeof item === 'string' && VALID_QUIZ_IDS.has(item)) {
          uniqueIds.add(item);
        }
      }
    }
    const quizAnsweredIds = Array.from(uniqueIds);

    const rawBest = window.localStorage.getItem(QUIZ_BEST_PRIZE_KEY);
    const parsedBest = rawBest ? Number(rawBest) : 0;
    const quizBestPrize = Number.isFinite(parsedBest) && parsedBest > 0 ? parsedBest : 0;

    const rawMedals = window.localStorage.getItem(QUIZ_MEDALS_KEY);
    const parsedMedals = rawMedals ? (JSON.parse(rawMedals) as unknown) : [];
    const medalsSet = new Set<QuizMedalId>();
    if (Array.isArray(parsedMedals)) {
      for (const m of parsedMedals) {
        if (typeof m === 'string' && VALID_QUIZ_MEDALS.has(m)) {
          medalsSet.add(m as QuizMedalId);
        }
      }
    }
    // Reconcile automatic medals from saved progress
    if (quizBestPrize >= 1000000) {
      medalsSet.add('vencedor_conto_reis');
    }
    if (quizAnsweredIds.length >= QUIZ_BANK.length) {
      medalsSet.add('estudioso_acervo');
    }

    return {
      quizAnsweredIds,
      quizBestPrize,
      medals: Array.from(medalsSet),
    };
  } catch {
    return {
      quizAnsweredIds: [],
      quizBestPrize: 0,
      medals: [],
    };
  }
}

export function persistQuizSaveState(state: QuizSaveState): void {
  try {
    window.localStorage.setItem(QUIZ_ANSWERED_KEY, JSON.stringify(state.quizAnsweredIds));
    window.localStorage.setItem(QUIZ_BEST_PRIZE_KEY, String(state.quizBestPrize));
    window.localStorage.setItem(QUIZ_MEDALS_KEY, JSON.stringify(state.medals));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function resetQuizAnsweredArchive(current: QuizSaveState): QuizSaveState {
  const next: QuizSaveState = {
    quizAnsweredIds: [],
    quizBestPrize: current.quizBestPrize,
    medals: current.medals,
  };
  persistQuizSaveState(next);
  return next;
}

export function loadTeacherMode(): boolean {
  try {
    return window.localStorage.getItem(TEACHER_MODE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveTeacherMode(enabled: boolean): void {
  try {
    window.localStorage.setItem(TEACHER_MODE_KEY, enabled ? '1' : '0');
  } catch {
    // armazenamento indisponível: Modo Professor vale só nesta sessão
  }
}
