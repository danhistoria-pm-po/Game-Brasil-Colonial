export type ChapterId = 'cap1' | 'cap2' | 'cap3' | 'cap4' | 'cap5';

export type Cap1MissionId =
  | 'mercado'
  | 'engenho'
  | 'porto'
  | 'camara'
  | 'quilombo'
  | 'igreja_matriz';

export type Cap2MissionId =
  | 'uniao_iberica'
  | 'recife_holandes'
  | 'acampamento_sertanista'
  | 'missao_jesuitica'
  | 'curral_fluvial'
  | 'marco_fronteira';

export type Cap3MissionId =
  | 'lavra'
  | 'fundicao'
  | 'praca_arraial'
  | 'encosta_serra'
  | 'taberna'
  | 'igreja_barroca';

export type Cap4MissionId =
  | 'beckman'
  | 'emboabas'
  | 'mascates'
  | 'vila_rica'
  | 'inconfidencia'
  | 'conjuracao_baiana';

export type Cap5MissionId =
  | 'cais_porto'
  | 'paco_real'
  | 'imprensa_regia'
  | 'largo_comercio'
  | 'caminho_ipiranga'
  | 'real_biblioteca';

export type MissionId =
  | Cap1MissionId
  | Cap2MissionId
  | Cap3MissionId
  | Cap4MissionId
  | Cap5MissionId;

export type Cap1AchievementId =
  | 'explorador'
  | 'olhar_critico'
  | 'historiador'
  | 'mestre_colonial';

export type Cap2AchievementId =
  | 'desbravador_fronteiras'
  | 'cronista_recife_sertao'
  | 'arquivista_missoes'
  | 'mestre_uti_possidetis';

export type Cap3AchievementId =
  | 'desbravador_minas'
  | 'olhar_critico_gerais'
  | 'arquivista_xviii'
  | 'mestre_ouro_revoltas';

export type Cap4AchievementId =
  | 'cronista_revoltas'
  | 'voz_nativista'
  | 'arquivista_liberdade'
  | 'guardiao_emancipacao';

export type Cap5AchievementId =
  | 'cronista_corte'
  | 'olhar_constitucional'
  | 'arquivista_1822'
  | 'artifice_independencia';

export type AchievementId =
  | Cap1AchievementId
  | Cap2AchievementId
  | Cap3AchievementId
  | Cap4AchievementId
  | Cap5AchievementId;

export type QuizMedalId = 'vencedor_conto_reis' | 'estudioso_acervo';

export interface QuizSaveState {
  quizAnsweredIds: string[];
  quizBestPrize: number;
  medals: QuizMedalId[];
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export type ScreenMode = 'TITLE' | 'PLAYING' | 'QUIZ';

export type ModalType =
  | null
  | { kind: 'dialogue'; missionId: MissionId }
  | { kind: 'challenge'; missionId: MissionId }
  | { kind: 'notebook'; tab: 'conceitos' | 'documentos'; chapter: ChapterId }
  | { kind: 'medals'; fromNotebook?: { tab: 'conceitos' | 'documentos'; chapter: ChapterId } }
  | { kind: 'completion'; chapter: ChapterId }
  | { kind: 'howto' }
  | { kind: 'support' }
  | { kind: 'pause' };

export interface NpcProfile {
  name: string;
  role: string;
  x: number;
  y: number;
  coatColor: string;
  accentColor: string;
  hatColor: string;
  skinTone: string;
  speech: string;
}

export interface HistoricalMission {
  id: MissionId;
  chapter: ChapterId;
  siteName: string;
  shortLabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  doorX: number;
  doorY: number;
  npc: NpcProfile;
  context: string;
  sourceTitle: string;
  sourceQuote: string;
  historicalHint: string;
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  wrongFeedback: [string, string, string];
  successFeedback: string;
  conceptTitle: string;
  conceptSummary: string;
}

export interface AchievementDef {
  id: AchievementId;
  title: string;
  desc: string;
}

export interface GameSaveState {
  score: number;
  completedMissions: MissionId[];
  collectedDocs: MissionId[];
  firstTryWins: MissionId[];
  missionScores: Partial<Record<MissionId, number>>;
  achievements: AchievementId[];
  playerX: number;
  playerY: number;
}

export type AllChaptersSave = Record<ChapterId, GameSaveState>;

export interface ObstacleRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ChapterConfig {
  id: ChapterId;
  shortLabel: string;
  title: string;
  subtitle: string;
  periodLabel: string;
  centuryBadge: string;
  description: string;
  defaultPlayerX: number;
  defaultPlayerY: number;
  missions: HistoricalMission[];
  achievements: AchievementDef[];
  obstacles: ObstacleRect[];
  completionText: string;
  placeNoun: string;
}

export interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: 'dust' | 'sparkle' | 'smoke' | 'ripple' | 'splash';
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface AmbientCreature {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  kind: 'bird' | 'butterfly';
  color: string;
}
