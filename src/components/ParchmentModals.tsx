import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Compass,
  Lock,
  RotateCcw,
  ScrollText,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { soundFX } from '../game/audio';
import {
  ALL_MISSIONS_BY_ID,
  CHAPTERS,
  computeGlobalProgress,
  formatScorePtBR,
  PIX_CONFIG,
  PLAYABLE_CHAPTER_ORDER,
  type ExplorerRankTier,
} from '../game/data';
import {
  computeMedalsSummary,
  formatReisPrize,
  isChapter6Unlocked,
  QUIZ_BANK,
  QUIZ_MEDALS,
} from '../game/quizData';
import { loadTeacherMode } from '../game/storage';
import { shuffleOptions } from '../game/shuffleOptions';
import type {
  AllChaptersSave,
  ChapterId,
  GameSaveState,
  HistoricalMission,
  MissionId,
  ModalType,
  QuizSaveState,
} from '../game/types';
import { AchievementIconSvg, NpcPortraitSvg, QuizMedalIconSvg } from './SvgArt';

function getRankBadgeClass(tier: ExplorerRankTier): string {
  if (tier === 'gold') return 'bg-[#eab338]/16 border-[#eab338]/75 text-[#fce08b]';
  if (tier === 'silver') return 'bg-[#b8c7d9]/14 border-[#a5b5c8]/70 text-[#e4ecf5]';
  if (tier === 'bronze') return 'bg-[#c57b42]/16 border-[#bd763e]/75 text-[#ebb07e]';
  return 'bg-[#5c3a21]/25 border-[#7a542d]/55 text-[#cbb082]';
}

function getRankBarClass(tier: ExplorerRankTier): string {
  if (tier === 'gold') return 'from-[#d49626] to-[#f8cf63]';
  if (tier === 'silver') return 'from-[#8fa0b5] to-[#dce5f0]';
  if (tier === 'bronze') return 'from-[#9e5b2c] to-[#e09c64]';
  return 'from-[#6e5235] to-[#9b7a52]';
}

interface ParchmentModalsProps {
  modal: ModalType;
  activeChapter: ChapterId;
  allSaves: AllChaptersSave;
  quizSave: QuizSaveState;
  muted: boolean;
  onClose: () => void;
  onOpenChallenge: (missionId: MissionId) => void;
  onOpenDialogue: (missionId: MissionId) => void;
  onOpenNotebook: (tab?: 'conceitos' | 'documentos', chapter?: ChapterId) => void;
  onOpenMedals: (fromNotebook?: { tab: 'conceitos' | 'documentos'; chapter: ChapterId }) => void;
  onOpenCompletion: (chapter?: ChapterId) => void;
  onOpenHowTo: () => void;
  onOpenSupport: () => void;
  onCompleteMission: (missionId: MissionId, wrongAttempts: number) => { earnedPoints: number; allCompleted: boolean };
  onWrongAnswer: () => void;
  onResetChapter: (chapter: ChapterId) => void;
  onStartChapter: (chapter: ChapterId) => void;
  onStartQuiz: () => void;
  onReturnTitle: () => void;
  onToggleMute: () => void;
}

export const ParchmentModals: React.FC<ParchmentModalsProps> = ({
  modal,
  activeChapter,
  allSaves,
  quizSave,
  muted,
  onClose,
  onOpenChallenge,
  onOpenDialogue,
  onOpenNotebook,
  onOpenMedals,
  onOpenCompletion,
  onOpenHowTo,
  onOpenSupport,
  onCompleteMission,
  onWrongAnswer,
  onResetChapter,
  onStartChapter,
  onStartQuiz,
  onReturnTitle,
  onToggleMute,
}) => {
  if (!modal) return null;

  const activeSave = allSaves[activeChapter];

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#120d0a]/82 p-2.5 sm:p-5 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`animate-modal-enter parchment-surface parchment-scroll relative w-full ${
          modal.kind === 'medals' ? 'max-w-[780px]' : 'max-w-[680px]'
        } max-h-[92dvh] overflow-y-auto overscroll-contain scroll-smooth rounded-2xl border-[3px] border-[#5c3a21] shadow-[0_24px_60px_rgba(0,0,0,0.78),inset_0_0_0_1px_rgba(92,58,33,0.28)] p-4 sm:p-7 text-[#241608] select-text`}
      >
        {modal.kind === 'dialogue' && (() => {
          const mission = ALL_MISSIONS_BY_ID[modal.missionId];
          const save = allSaves[mission.chapter];
          return (
            <DialogueContent
              mission={mission}
              completed={save.completedMissions.includes(modal.missionId)}
              onClose={onClose}
              onContinue={() => onOpenChallenge(modal.missionId)}
            />
          );
        })()}

        {modal.kind === 'challenge' && (() => {
          const mission = ALL_MISSIONS_BY_ID[modal.missionId];
          const save = allSaves[mission.chapter];
          const alreadyCompleted = save.completedMissions.includes(modal.missionId);
          const savedPoints = alreadyCompleted
            ? save.missionScores[modal.missionId] ??
              (save.firstTryWins.includes(modal.missionId) ? 100 : 70)
            : undefined;
          return (
            <ChallengeContent
              key={modal.missionId}
              mission={mission}
              alreadyCompleted={alreadyCompleted}
              savedPoints={savedPoints}
              onClose={onClose}
              onBackToDialogue={() => onOpenDialogue(modal.missionId)}
              onCompleteMission={onCompleteMission}
              onWrongAnswer={onWrongAnswer}
              onOpenCompletion={() => onOpenCompletion(mission.chapter)}
            />
          );
        })()}

        {modal.kind === 'notebook' && (
          <NotebookContent
            initialTab={modal.tab}
            initialChapter={modal.chapter}
            allSaves={allSaves}
            quizSave={quizSave}
            onOpenMedals={(returnCtx) => onOpenMedals(returnCtx)}
            onClose={onClose}
          />
        )}

        {modal.kind === 'medals' && (
          <MedalsChestContent
            allSaves={allSaves}
            quizSave={quizSave}
            fromNotebook={modal.fromNotebook}
            onBackToNotebook={
              modal.fromNotebook
                ? () => onOpenNotebook(modal.fromNotebook!.tab, modal.fromNotebook!.chapter)
                : undefined
            }
            onClose={onClose}
          />
        )}

        {modal.kind === 'completion' && (
          <CompletionContent
            chapter={modal.chapter}
            saveState={allSaves[modal.chapter]}
            allSaves={allSaves}
            onClose={onClose}
            onOpenSupport={onOpenSupport}
            onStartChapter={onStartChapter}
            onStartQuiz={onStartQuiz}
            onReturnTitle={onReturnTitle}
            onResetGame={() => {
              onResetChapter(modal.chapter);
              onClose();
            }}
          />
        )}

        {modal.kind === 'howto' && <HowToContent onClose={onClose} />}

        {modal.kind === 'support' && <SupportContent onClose={onClose} />}

        {modal.kind === 'pause' && (
          <PauseContent
            chapter={activeChapter}
            saveState={activeSave}
            muted={muted}
            onClose={onClose}
            onOpenNotebook={() => onOpenNotebook('conceitos', activeChapter)}
            onOpenHowTo={onOpenHowTo}
            onOpenSupport={onOpenSupport}
            onToggleMute={onToggleMute}
            onResetGame={() => {
              onResetChapter(activeChapter);
              onClose();
            }}
            onReturnTitle={onReturnTitle}
          />
        )}
      </div>
    </div>
  );
};

const ModalHeader: React.FC<{
  title: string;
  subtitle: string;
  onClose: () => void;
}> = ({ title, subtitle, onClose }) => (
  <div className="flex items-start justify-between gap-4 border-b border-[#5c3a21]/25 pb-3.5 mb-5">
    <div className="min-w-0">
      <h2 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#221506] leading-tight text-balance">
        {title}
      </h2>
      <p className="mt-1 text-xs sm:text-sm font-semibold text-[#1f5138]">{subtitle}</p>
    </div>
    <button
      type="button"
      onClick={onClose}
      aria-label="Fechar janela"
      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#5c3a21]/45 bg-[#5c3a21]/10 text-[#241608] hover:bg-[#5c3a21]/20 transition-colors cursor-pointer shrink-0"
    >
      <X className="w-4 h-4" />
    </button>
  </div>
);

const DialogueContent: React.FC<{
  mission: HistoricalMission;
  completed: boolean;
  onClose: () => void;
  onContinue: () => void;
}> = ({ mission, completed, onClose, onContinue }) => {
  const chapterCfg = CHAPTERS[mission.chapter];

  return (
    <>
      <ModalHeader
        title={mission.siteName}
        subtitle={
          mission.chapter === 'cap1'
            ? 'Encontro na Vila Colonial'
            : mission.chapter === 'cap2'
              ? 'Encontro nas Fronteiras Coloniais'
              : mission.chapter === 'cap3'
                ? 'Encontro no Arraial Minerador'
                : mission.chapter === 'cap4'
                  ? 'Encontro nas Praças das Revoltas'
                  : 'Encontro no Rio de Janeiro Joanino'
        }
        onClose={onClose}
      />

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start rounded-xl border border-[#5c3a21]/30 bg-[#fff9ea]/55 p-4 sm:p-5 mb-6">
        <div className="rounded-xl overflow-hidden border-2 border-[#5c3a21] shadow-sm shrink-0">
          <NpcPortraitSvg missionId={mission.id} className="w-20 h-20 sm:w-24 sm:h-24" />
        </div>

        <div className="min-w-0">
          <div className="text-xs font-semibold text-[#1f5138] tracking-wide mb-1">
            {chapterCfg.centuryBadge}
          </div>
          <div className="font-[var(--font-display)] text-lg font-bold text-[#221506] mb-2">
            {mission.npc.name} — {mission.npc.role}
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#2c1c0b]">
            “{mission.npc.speech}”
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-lg border border-[#5c3a21]/50 bg-[#5c3a21]/10 text-[#241608] text-sm font-semibold hover:bg-[#5c3a21]/20 transition-colors cursor-pointer whitespace-nowrap"
        >
          Voltar ao mapa
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1f4f37] border border-[#143524] text-[#fff8e6] text-sm font-bold shadow-[0_3px_0_#133122] hover:bg-[#276145] active:translate-y-0.5 transition-transform cursor-pointer whitespace-nowrap"
        >
          <ScrollText className="w-4 h-4 text-[#f5c857]" />
          <span>{completed ? 'Rever Fonte e Desafio' : 'Analisar Fonte e Responder'}</span>
        </button>
      </div>
    </>
  );
};

const ChallengeContent: React.FC<{
  mission: HistoricalMission;
  alreadyCompleted: boolean;
  savedPoints?: number;
  onClose: () => void;
  onBackToDialogue: () => void;
  onCompleteMission: (missionId: MissionId, wrongAttempts: number) => { earnedPoints: number; allCompleted: boolean };
  onWrongAnswer: () => void;
  onOpenCompletion: () => void;
}> = ({
  mission,
  alreadyCompleted,
  savedPoints,
  onClose,
  onBackToDialogue,
  onCompleteMission,
  onWrongAnswer,
  onOpenCompletion,
}) => {
  const chapterCfg = CHAPTERS[mission.chapter];
  const [shuffled] = useState(() => shuffleOptions(mission.options, mission.correctIndex));
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [lastWrongIdx, setLastWrongIdx] = useState<number | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [solvedResult, setSolvedResult] = useState<{
    earnedPoints: number;
    allCompleted: boolean;
  } | null>(null);

  const isSolved = alreadyCompleted || solvedResult !== null;
  const letters = ['A', 'B', 'C'];

  const handleToggleHint = () => {
    if (!showHint) {
      soundFX.playParchment();
    } else {
      soundFX.playClick();
    }
    setShowHint((prev) => !prev);
  };

  const handleSelectOption = (idx: number) => {
    if (isSolved || wrongIndices.includes(idx)) return;

    if (idx === shuffled.shuffledCorrectIndex) {
      const wrongAttempts = wrongIndices.length;
      const result = onCompleteMission(mission.id, wrongAttempts);
      setLastWrongIdx(null);
      setSolvedResult(result);
    } else {
      onWrongAnswer();
      setWrongIndices((prev) => [...prev, idx]);
      setLastWrongIdx(idx);
    }
  };

  return (
    <>
      <ModalHeader
        title={mission.siteName}
        subtitle={
          alreadyCompleted && !solvedResult
            ? `Missão concluída${savedPoints ? ` · +${savedPoints} pts` : ''} · Modo Revisão`
            : `Missão Histórica · ${chapterCfg.shortLabel} · Ensino Fundamental & Médio (BNCC)`
        }
        onClose={onClose}
      />

      <p className="text-sm sm:text-[15px] leading-relaxed text-[#2c1c0b] mb-4">
        {mission.context}
      </p>

      {/* Archival Primary Source Box (clean double-hairline border, no thick left bar) */}
      <figure className="rounded-xl border border-[#7c562c] ring-1 ring-inset ring-[#5c3a21]/20 bg-[#fff8e6]/88 p-4 sm:p-5 mb-3.5">
        <div className="flex items-center gap-2 text-xs font-bold text-[#1f5138] tracking-wide mb-1">
          <ScrollText className="w-4 h-4 shrink-0" />
          <span>Fonte Histórica para Análise</span>
        </div>
        <figcaption className="text-xs font-semibold text-[#5f4321] mb-2.5">
          {mission.sourceTitle}
        </figcaption>
        <blockquote className="font-[var(--font-display)] italic text-[15px] sm:text-base leading-relaxed text-[#221506] m-0">
          {mission.sourceQuote}
        </blockquote>
      </figure>

      {/* Discreet Historical Hint Toggle + Pedagogical Guidance Box */}
      <div className="mb-4">
        <button
          type="button"
          onClick={handleToggleHint}
          aria-expanded={showHint}
          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#7c562c]/55 bg-[#fff5d8]/75 text-[#4a3012] text-xs sm:text-sm font-semibold hover:bg-[#fff9ea] hover:border-[#8e5a28] transition-colors cursor-pointer"
        >
          <span>{showHint ? '💡 Ocultar Dica Histórica' : '💡 Pedir Dica Histórica'}</span>
        </button>

        {showHint && (
          <div className="animate-modal-enter mt-2.5 rounded-xl border border-[#9c6b27]/65 bg-[#fff6dc]/92 p-3.5 sm:p-4 text-sm leading-relaxed text-[#33200c]">
            <div className="text-xs font-bold text-[#6e4616] tracking-wide mb-1">
              Orientação de Análise Histórica
            </div>
            <p className="m-0">{mission.historicalHint}</p>
          </div>
        )}
      </div>

      <p className="font-bold text-[15px] sm:text-base leading-snug text-[#221506] mb-3">
        {mission.question}
      </p>

      <div className="flex flex-col gap-2.5 mb-4">
        {shuffled.options.map((opt, idx) => {
          const isWrong = wrongIndices.includes(idx);
          const isCorrectChoice = isSolved && idx === shuffled.shuffledCorrectIndex;
          const disabled = isSolved || isWrong;

          return (
            <button
              key={idx}
              type="button"
              disabled={disabled}
              onClick={() => handleSelectOption(idx)}
              className={`w-full min-h-[48px] text-left rounded-xl border-2 p-3.5 sm:p-4 text-sm sm:text-[15px] leading-relaxed flex items-start gap-3 transition-colors ${
                isCorrectChoice
                  ? 'bg-[#1f5138]/16 border-[#1f5138] text-[#143324] font-semibold'
                  : isWrong
                    ? 'bg-[#922b21]/10 border-[#922b21]/70 text-[#591a14] opacity-75 cursor-default'
                    : 'bg-[#fffaf0]/80 border-[#6e4926]/60 text-[#241608] hover:bg-[#ffffff] hover:border-[#8e5a28] cursor-pointer'
              }`}
            >
              <span className="font-[var(--font-mono)] font-bold text-[#5c3a21] shrink-0">
                {letters[idx]})
              </span>
              <span className="flex-1">{opt}</span>
              {isCorrectChoice && <CheckCircle2 className="w-5 h-5 text-[#1f5138] shrink-0 mt-0.5" />}
              {isWrong && <AlertCircle className="w-5 h-5 text-[#922b21] shrink-0 mt-0.5" />}
            </button>
          );
        })}
      </div>

      {/* Non-blocking pedagogical feedback */}
      {lastWrongIdx !== null && !isSolved && (
        <div className="rounded-xl border border-[#922b21] bg-[#922b21]/10 p-4 mb-4 text-sm leading-relaxed text-[#521610]">
          <div className="flex items-center gap-2 font-bold mb-1">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Ainda não é essa alternativa — continue investigando</span>
          </div>
          <p className="m-0">
            {mission.wrongFeedback[shuffled.items[lastWrongIdx].originalIndex]}
          </p>
        </div>
      )}

      {isSolved && (
        <div className="rounded-xl border border-[#1f5138] bg-[#1f5138]/12 p-4 mb-4 text-sm leading-relaxed text-[#143324]">
          <div className="flex items-center gap-2 font-bold mb-1">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {solvedResult
                ? `Resposta correta (+${solvedResult.earnedPoints} pts)`
                : savedPoints
                  ? `Explicação Pedagógica (+${savedPoints} pts conquistados)`
                  : 'Explicação Pedagógica'}
            </span>
          </div>
          <p className="m-0">{mission.successFeedback}</p>
          {solvedResult && (
            <p className="mt-2 mb-0 text-xs font-bold text-[#1f5138]">
              Conceito, fonte histórica e selo de +{solvedResult.earnedPoints} pts registrados no Caderno do Jhow.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        {!isSolved ? (
          <button
            type="button"
            onClick={onBackToDialogue}
            className="px-4 py-2.5 rounded-lg border border-[#5c3a21]/50 bg-[#5c3a21]/10 text-[#241608] text-sm font-semibold hover:bg-[#5c3a21]/20 transition-colors cursor-pointer whitespace-nowrap"
          >
            Voltar ao diálogo
          </button>
        ) : solvedResult?.allCompleted ? (
          <button
            type="button"
            onClick={onOpenCompletion}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 cursor-pointer whitespace-nowrap"
          >
            Ver Conclusão do {chapterCfg.shortLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#1f4f37] border border-[#143524] text-[#fff8e6] text-sm font-bold shadow-[0_3px_0_#133122] hover:bg-[#276145] cursor-pointer whitespace-nowrap"
          >
            {solvedResult
              ? 'Continuar Exploração'
              : mission.chapter === 'cap1'
                ? 'Voltar à Vila'
                : mission.chapter === 'cap2'
                  ? 'Voltar às Fronteiras'
                  : mission.chapter === 'cap3'
                    ? 'Voltar ao Arraial'
                    : mission.chapter === 'cap4'
                      ? 'Voltar às Praças'
                      : 'Voltar ao Rio'}
          </button>
        )}
      </div>
    </>
  );
};

const HISTORICAL_NOTE_TEXT =
  'Nota histórica: Os personagens, diálogos e ilustrações deste jogo são recriações fictícias com fins didáticos, inspiradas em fatos e fontes históricas (BNCC).';

type NotebookChapterTab = ChapterId | 'cap6';

const NotebookContent: React.FC<{
  initialTab: 'conceitos' | 'documentos';
  initialChapter: ChapterId;
  allSaves: AllChaptersSave;
  quizSave: QuizSaveState;
  onOpenMedals: (fromNotebook: { tab: 'conceitos' | 'documentos'; chapter: ChapterId }) => void;
  onClose: () => void;
}> = ({ initialTab, initialChapter, allSaves, quizSave, onOpenMedals, onClose }) => {
  const [tab, setTab] = useState<'conceitos' | 'documentos'>(initialTab);
  const [selectedChapter, setSelectedChapter] = useState<NotebookChapterTab>(initialChapter);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setSelectedChapter(initialChapter);
  }, [initialChapter]);

  const isCap6Tab = selectedChapter === 'cap6';
  const explorationChapter: ChapterId = isCap6Tab ? 'cap5' : selectedChapter;
  const chapterCfg = CHAPTERS[explorationChapter];
  const saveState = allSaves[explorationChapter];
  const globalProgress = computeGlobalProgress(allSaves);
  const medalsSummary = computeMedalsSummary(allSaves, quizSave);
  const cap6Unlocked = isChapter6Unlocked(globalProgress, loadTeacherMode());
  const getEarnedPts = (missionId: MissionId): number =>
    saveState.missionScores[missionId] ??
    (saveState.firstTryWins.includes(missionId) ? 100 : 70);

  return (
    <>
      <div className="flex items-start justify-between gap-3 border-b border-[#5c3a21]/25 pb-3.5 mb-5">
        <div className="min-w-0">
          <h2 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#221506] leading-tight text-balance">
            Caderno do Jhow
          </h2>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-[#1f5138]">
            {isCap6Tab
              ? `Capítulo 6 · Desafio do Conto de Réis · Acervo: ${quizSave.quizAnsweredIds.length}/${QUIZ_BANK.length} desafios · Melhor: ${formatReisPrize(quizSave.quizBestPrize, true)}`
              : `${chapterCfg.shortLabel} · Ensino Fundamental & Médio (BNCC) · ${saveState.completedMissions.length}/${chapterCfg.missions.length} concluídos · ${saveState.score}/${chapterCfg.missions.length * 100} pts`}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenMedals({ tab, chapter: explorationChapter })}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border border-[#7b4f1b] text-[#221506] text-[11px] sm:text-xs font-bold shadow-[0_2px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer whitespace-nowrap"
          >
            <span aria-hidden="true">🏆</span>
            <span>
              Baú das Medalhas ({medalsSummary.earnedCount}/{medalsSummary.totalCount})
            </span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#5c3a21]/45 bg-[#5c3a21]/10 text-[#241608] hover:bg-[#5c3a21]/20 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Global Scoreboard + Chapter Filter Switcher (Caps. 1–5 + Cap. 6 Bônus) */}
      <div className="flex flex-col gap-2.5 mb-4">
        <div className="rounded-xl border border-[#8d612a] bg-[#241a14] text-[#f7e8c8] px-3 py-2 sm:px-3.5 sm:py-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true">🏆</span>
            <span className="text-[#d6be93] font-medium">Placar Geral:</span>
            <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#f5c857]">
              {formatScorePtBR(globalProgress.totalScore)} / {formatScorePtBR(globalProgress.maxScore)} pts
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true">📜</span>
            <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#a6dec0]">
              {globalProgress.totalCompleted} / {globalProgress.totalMissions} missões
            </span>
          </div>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold ${getRankBadgeClass(
              globalProgress.rankTier
            )}`}
          >
            {globalProgress.rankFullLabel}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 p-1 rounded-xl bg-[#5c3a21]/14 border border-[#5c3a21]/30">
          {PLAYABLE_CHAPTER_ORDER.map((chapId) => {
            const cfg = CHAPTERS[chapId];
            const chapSave = allSaves[chapId];
            const active = selectedChapter === chapId;
            return (
              <button
                key={chapId}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setSelectedChapter(chapId);
                }}
                className={`px-2 py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-colors cursor-pointer text-center leading-tight ${
                  active
                    ? 'bg-[#5c3a21] text-[#fff8e6] shadow-sm'
                    : 'text-[#3a2510] hover:bg-[#5c3a21]/10'
                }`}
              >
                Cap. {chapId.slice(3)} ({chapSave.completedMissions.length}/{cfg.missions.length})
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setSelectedChapter('cap6');
            }}
            className={`px-2 py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-colors cursor-pointer text-center leading-tight ${
              isCap6Tab
                ? 'bg-[#5c3a21] text-[#fff8e6] shadow-sm'
                : 'text-[#3a2510] hover:bg-[#5c3a21]/10'
            }`}
          >
            Cap. 6 ({quizSave.medals.length}/{QUIZ_MEDALS.length})
          </button>
        </div>
      </div>

      {isCap6Tab ? (
        /* Chapter 6 Bonus Medals & Quiz Archive Tab */
        <div className="flex flex-col gap-4 mb-5">
          <div className="rounded-xl border border-[#7c562c]/50 bg-[#fff8e6]/88 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] m-0">
                Capítulo 6 · Desafio do Conto de Réis
              </h3>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                  cap6Unlocked
                    ? 'bg-[#1f5138]/14 border-[#1f5138]/55 text-[#143b27]'
                    : 'bg-[#5c3a21]/12 border-[#5c3a21]/40 text-[#5a3f1e]'
                }`}
              >
                {cap6Unlocked ? 'Desbloqueado' : 'Bloqueado (requer 30/30 e Patente Prata)'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#5c3a21]/25 bg-[#fffdf6] px-3 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#5a3f1e] font-semibold">📚 Acervo Estudado</span>
                <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#1f5138]">
                  {quizSave.quizAnsweredIds.length} / {QUIZ_BANK.length} desafios
                </span>
              </div>
              <div className="rounded-lg border border-[#5c3a21]/25 bg-[#fffdf6] px-3 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[#5a3f1e] font-semibold">💰 Melhor Prêmio</span>
                <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#8a5612]">
                  {formatReisPrize(quizSave.quizBestPrize, true)}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] mb-2.5">
              Medalhas Bônus do Capítulo 6
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {QUIZ_MEDALS.map((m) => {
                const earned = quizSave.medals.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className={`flex items-center gap-3 rounded-xl border p-3.5 ${
                      earned
                        ? 'bg-[#fff6dc] border-[#9c6b27] text-[#241608]'
                        : 'bg-[#5c3a21]/8 border-[#5c3a21]/25 text-[#5c4427] opacity-80'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#f3ddb0] border border-[#5c3a21]/30 flex items-center justify-center shrink-0">
                      <QuizMedalIconSvg id={m.id} earned={earned} className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold leading-snug whitespace-normal break-words text-[#221506]">
                        {m.title}
                      </div>
                      <div className="text-xs leading-snug whitespace-normal break-words opacity-90 mt-0.5">
                        {m.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Full-text Achievements grid for the selected chapter (zero truncation) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
            {chapterCfg.achievements.map((a) => {
              const earned = saveState.achievements.includes(a.id);
              return (
                <div
                  key={a.id}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                    earned
                      ? 'bg-[#fff7df]/92 border-[#9c6b27] text-[#241608]'
                      : 'bg-[#5c3a21]/8 border-[#5c3a21]/25 text-[#6b5336] opacity-75'
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#f3ddb0] border border-[#5c3a21]/25 flex items-center justify-center shrink-0">
                    <AchievementIconSvg id={a.id} earned={earned} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-[13px] font-bold leading-snug whitespace-normal break-words">
                      {a.title}
                    </div>
                    <div className="text-[11px] leading-snug opacity-85 whitespace-normal break-words mt-0.5">
                      {a.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Functional Segmented Tab Bar */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#5c3a21]/14 border border-[#5c3a21]/30 mb-5">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setTab('conceitos');
              }}
              className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer leading-snug whitespace-normal ${
                tab === 'conceitos'
                  ? 'bg-[#1f4f37] text-[#fff8e6] shadow-sm'
                  : 'text-[#3a2510] hover:bg-[#5c3a21]/10'
              }`}
            >
              Conceitos Aprendidos ({saveState.completedMissions.length}/{chapterCfg.missions.length})
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setTab('documentos');
              }}
              className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer leading-snug whitespace-normal ${
                tab === 'documentos'
                  ? 'bg-[#1f4f37] text-[#fff8e6] shadow-sm'
                  : 'text-[#3a2510] hover:bg-[#5c3a21]/10'
              }`}
            >
              Documentos Coletados ({saveState.collectedDocs.length}/{chapterCfg.missions.length})
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex flex-col gap-3 mb-5">
            {tab === 'conceitos'
              ? chapterCfg.missions.map((m) => {
                  const unlocked = loadTeacherMode() || saveState.completedMissions.includes(m.id);
                  const pts = unlocked ? getEarnedPts(m.id) : 0;
                  return (
                    <div
                      key={m.id}
                      className={`rounded-xl border p-4 ${
                        unlocked
                          ? 'bg-[#fff9ea]/78 border-[#5c3a21]/35'
                          : 'bg-[#5c3a21]/8 border-dashed border-[#5c3a21]/35 text-[#664d2f]'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] m-0">
                              {m.conceptTitle}
                            </h3>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-xs font-semibold text-[#1f5138]">{m.siteName}</span>
                              <span
                                className={`font-[var(--font-mono)] text-xs font-bold tabular-nums px-2 py-0.5 rounded-md border ${
                                  pts === 100
                                    ? 'bg-[#1f5138]/14 border-[#1f5138]/55 text-[#143b27]'
                                    : pts === 70
                                      ? 'bg-[#b87e1b]/16 border-[#9c6b27]/60 text-[#5c3a0e]'
                                      : 'bg-[#5c3a21]/12 border-[#5c3a21]/45 text-[#3d2511]'
                                }`}
                              >
                                +{pts} pts
                              </span>
                            </div>
                          </div>
                          <p className="text-sm leading-relaxed text-[#2f1e0c] m-0">
                            {m.conceptSummary}
                          </p>
                        </>
                      ) : (
                        <div className="flex items-start gap-3">
                          <Lock className="w-4 h-4 mt-0.5 shrink-0 text-[#7c5d39]" />
                          <div>
                            <h3 className="font-[var(--font-display)] text-base font-semibold m-0">
                              {m.siteName} — Conceito Bloqueado
                            </h3>
                            <p className="text-xs sm:text-sm mt-1 mb-0">
                              Visite {m.siteName} e conclua o desafio com {m.npc.name} para registrar este conceito histórico.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              : chapterCfg.missions.map((m) => {
                  const unlocked = loadTeacherMode() || saveState.collectedDocs.includes(m.id);
                  const pts = unlocked ? getEarnedPts(m.id) : 0;
                  return (
                    <div
                      key={m.id}
                      className={`rounded-xl border p-4 ${
                        unlocked
                          ? 'bg-[#fff8e6]/88 border-[#7c562c]/55'
                          : 'bg-[#5c3a21]/8 border-dashed border-[#5c3a21]/35 text-[#664d2f]'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-bold text-[#1f5138]">
                              {m.siteName} · Fonte Arquivada
                            </span>
                            <span
                              className={`font-[var(--font-mono)] text-xs font-bold tabular-nums px-2 py-0.5 rounded-md border ${
                                pts === 100
                                  ? 'bg-[#1f5138]/14 border-[#1f5138]/55 text-[#143b27]'
                                  : pts === 70
                                    ? 'bg-[#b87e1b]/16 border-[#9c6b27]/60 text-[#5c3a0e]'
                                    : 'bg-[#5c3a21]/12 border-[#5c3a21]/45 text-[#3d2511]'
                              }`}
                            >
                              +{pts} pts
                            </span>
                          </div>
                          <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] mb-1.5">
                            {m.sourceTitle}
                          </h3>
                          <p className="font-[var(--font-display)] italic text-sm sm:text-[15px] leading-relaxed text-[#2b1a09] m-0">
                            {m.sourceQuote}
                          </p>
                        </>
                      ) : (
                        <div className="flex items-start gap-3">
                          <Lock className="w-4 h-4 mt-0.5 shrink-0 text-[#7c5d39]" />
                          <div>
                            <h3 className="font-[var(--font-display)] text-base font-semibold m-0">
                              Documento Selado — {m.siteName}
                            </h3>
                            <p className="text-xs sm:text-sm mt-1 mb-0">
                              Complete a análise em {m.siteName} para arquivar esta fonte histórica.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
          </div>
        </>
      )}

      {/* Pedagogical & Historical Disclaimer Note */}
      <p className="text-[11px] sm:text-xs leading-relaxed text-[#5c4324] border-t border-[#5c3a21]/20 pt-3 mb-4">
        {HISTORICAL_NOTE_TEXT}
      </p>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-lg bg-[#1f4f37] border border-[#143524] text-[#fff8e6] text-sm font-bold shadow-[0_3px_0_#133122] hover:bg-[#276145] cursor-pointer whitespace-nowrap"
        >
          Fechar Caderno
        </button>
      </div>
    </>
  );
};

const MedalsChestContent: React.FC<{
  allSaves: AllChaptersSave;
  quizSave: QuizSaveState;
  fromNotebook?: { tab: 'conceitos' | 'documentos'; chapter: ChapterId };
  onBackToNotebook?: () => void;
  onClose: () => void;
}> = ({ allSaves, quizSave, fromNotebook, onBackToNotebook, onClose }) => {
  const medalsSummary = computeMedalsSummary(allSaves, quizSave);
  const globalProgress = computeGlobalProgress(allSaves);
  const cap6Unlocked = isChapter6Unlocked(globalProgress, loadTeacherMode());

  return (
    <>
      <ModalHeader
        title="🏆 Baú das Medalhas"
        subtitle="Coleção completa de conquistas da expedição"
        onClose={onClose}
      />

      {/* Overall Medals Progress Banner (Wood & Gold) */}
      <div className="rounded-xl border-2 border-[#8d612a] bg-gradient-to-r from-[#271c15] via-[#2f2218] to-[#231912] text-[#f7e8c8] p-3.5 sm:p-4 mb-5 shadow-[0_8px_20px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(245,200,87,0.2)]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-2">
          <span className="font-bold text-[#f5c857]">
            Conquistas Desbloqueadas:{' '}
            <span className="font-[var(--font-mono)] tabular-nums text-[#fff8e6]">
              {medalsSummary.earnedCount} / {medalsSummary.totalCount} ({medalsSummary.percentage}%)
            </span>
          </span>
          <span className="text-[11px] sm:text-xs text-[#dec494]">
            {medalsSummary.earnedCount === medalsSummary.totalCount
              ? '✨ Coleção 100% completa!'
              : `Faltam ${medalsSummary.totalCount - medalsSummary.earnedCount} medalha(s) para completar o baú`}
          </span>
        </div>
        <div
          className="h-2.5 w-full rounded-full bg-[#3a2a1e] overflow-hidden border border-[#6b4626]/70"
          role="progressbar"
          aria-valuenow={medalsSummary.earnedCount}
          aria-valuemin={0}
          aria-valuemax={medalsSummary.totalCount}
          aria-label="Progresso de medalhas conquistadas"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#c9881e] via-[#eab338] to-[#ffe184] transition-all duration-300"
            style={{ width: `${medalsSummary.percentage}%` }}
          />
        </div>
      </div>

      {/* All 22 Medals Grouped by Chapter Section (Caps. 1–5 + Cap. 6 Bonus) */}
      <div className="flex flex-col gap-5 mb-5">
        {PLAYABLE_CHAPTER_ORDER.map((chapId) => {
          const cfg = CHAPTERS[chapId];
          const chapSave = allSaves[chapId];
          const sectionEarned = cfg.achievements.filter((a) =>
            chapSave.achievements.includes(a.id)
          ).length;

          return (
            <section key={chapId} aria-label={`${cfg.shortLabel} — Medalhas`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#5c3a21]/25 pb-1.5 mb-2.5">
                <h3 className="font-[var(--font-display)] text-sm sm:text-base font-bold text-[#221506] m-0">
                  {cfg.shortLabel} · {cfg.subtitle}
                </h3>
                <span className="font-[var(--font-mono)] text-xs font-bold tabular-nums text-[#1f5138] shrink-0">
                  {sectionEarned}/{cfg.achievements.length} conquistadas
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-3">
                {cfg.achievements.map((a) => {
                  const earned = chapSave.achievements.includes(a.id);
                  return (
                    <div
                      key={a.id}
                      className={`h-full flex items-start gap-3 rounded-xl p-3.5 transition-all ${
                        earned
                          ? 'bg-gradient-to-br from-[#fff9e4] via-[#fdf0c3] to-[#f7e097] border-2 border-[#b87f24] shadow-[0_6px_16px_rgba(184,127,36,0.24),inset_0_1px_0_rgba(255,255,255,0.85)] text-[#221506]'
                          : 'bg-[#d9c7a6]/45 border border-dashed border-[#5c3a21]/40 text-[#5c462b]'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          earned
                            ? 'bg-gradient-to-b from-[#fff6d2] to-[#f0ce74] border-2 border-[#b87f24] shadow-[0_2px_8px_rgba(184,127,36,0.3)]'
                            : 'bg-[#5c3a21]/14 border border-[#5c3a21]/25'
                        }`}
                      >
                        <AchievementIconSvg
                          id={a.id}
                          earned={earned}
                          className={
                            earned
                              ? 'w-7 h-7'
                              : 'w-7 h-7 grayscale brightness-50 opacity-45'
                          }
                        />
                      </div>

                      <div className="min-w-0 flex-1 flex flex-col text-left">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div
                            className={`flex-1 min-w-0 text-sm font-bold leading-snug whitespace-normal break-words ${
                              earned ? 'text-[#221506]' : 'text-[#5a452b]'
                            }`}
                          >
                            {a.title}
                          </div>
                          <span
                            className={`shrink-0 self-start whitespace-nowrap text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                              earned
                                ? 'bg-[#1f5138]/14 border-[#1f5138]/55 text-[#143b27]'
                                : 'bg-[#5c3a21]/12 border-[#5c3a21]/30 text-[#664e32]'
                            }`}
                          >
                            {earned ? '✨ Conquistada' : '🔒 Bloqueada'}
                          </span>
                        </div>
                        <p
                          className={`text-left text-xs leading-snug whitespace-normal break-words m-0 ${
                            earned ? 'text-[#422c11]' : 'text-[#664e32]'
                          }`}
                        >
                          {earned ? a.desc : `Como conquistar (${cfg.shortLabel}): ${a.desc}`}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Section 6: Chapter 6 Bonus Medals */}
        <section aria-label="Capítulo 6 · Desafio Bônus — Medalhas">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#5c3a21]/25 pb-1.5 mb-2.5">
            <h3 className="font-[var(--font-display)] text-sm sm:text-base font-bold text-[#221506] m-0">
              Capítulo 6 · Desafio Bônus (Conto de Réis)
            </h3>
            <span className="font-[var(--font-mono)] text-xs font-bold tabular-nums text-[#1f5138] shrink-0">
              {QUIZ_MEDALS.filter((m) => quizSave.medals.includes(m.id)).length}/{QUIZ_MEDALS.length}{' '}
              conquistadas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-3">
            {QUIZ_MEDALS.map((m) => {
              const earned = quizSave.medals.includes(m.id);
              const lockHint =
                m.id === 'vencedor_conto_reis'
                  ? `Complete as 10 perguntas de uma rodada no Capítulo 6${cap6Unlocked ? '' : ' (desbloqueado com 30/30 missões e Patente Prata ≥ 70%)'}.`
                  : `Responda 100% das ${QUIZ_BANK.length} questões históricas do acervo do Capítulo 6${cap6Unlocked ? ` (atual: ${quizSave.quizAnsweredIds.length}/${QUIZ_BANK.length})` : ' (desbloqueado com 30/30 missões e Patente Prata ≥ 70%)'}.`;

              return (
                <div
                  key={m.id}
                  className={`h-full flex items-start gap-3 rounded-xl p-3.5 transition-all ${
                    earned
                      ? 'bg-gradient-to-br from-[#fff9e4] via-[#fdf0c3] to-[#f7e097] border-2 border-[#b87f24] shadow-[0_6px_16px_rgba(184,127,36,0.24),inset_0_1px_0_rgba(255,255,255,0.85)] text-[#221506]'
                      : 'bg-[#d9c7a6]/45 border border-dashed border-[#5c3a21]/40 text-[#5c462b]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      earned
                        ? 'bg-gradient-to-b from-[#fff6d2] to-[#f0ce74] border-2 border-[#b87f24] shadow-[0_2px_8px_rgba(184,127,36,0.3)]'
                        : 'bg-[#5c3a21]/14 border border-[#5c3a21]/25'
                    }`}
                  >
                    <QuizMedalIconSvg
                      id={m.id}
                      earned={earned}
                      className={
                        earned
                          ? 'w-7 h-7'
                          : 'w-7 h-7 grayscale brightness-50 opacity-45'
                      }
                    />
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col text-left">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div
                        className={`flex-1 min-w-0 text-sm font-bold leading-snug whitespace-normal break-words ${
                          earned ? 'text-[#221506]' : 'text-[#5a452b]'
                        }`}
                      >
                        {m.title}
                      </div>
                      <span
                        className={`shrink-0 self-start whitespace-nowrap text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                          earned
                            ? 'bg-[#1f5138]/14 border-[#1f5138]/55 text-[#143b27]'
                            : 'bg-[#5c3a21]/12 border-[#5c3a21]/30 text-[#664e32]'
                        }`}
                      >
                        {earned ? '✨ Conquistada' : '🔒 Bloqueada'}
                      </span>
                    </div>
                    <p
                      className={`text-left text-xs leading-snug whitespace-normal break-words m-0 ${
                        earned ? 'text-[#422c11]' : 'text-[#664e32]'
                      }`}
                    >
                      {earned ? m.desc : `Como conquistar (Cap. 6): ${lockHint}`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#5c3a21]/20">
        {fromNotebook && onBackToNotebook && (
          <button
            type="button"
            onClick={onBackToNotebook}
            className="px-4 py-2.5 rounded-lg border border-[#5c3a21]/50 bg-[#5c3a21]/10 text-[#241608] text-sm font-semibold hover:bg-[#5c3a21]/20 transition-colors cursor-pointer whitespace-nowrap"
          >
            ← Voltar ao Caderno
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-lg bg-[#1f4f37] border border-[#143524] text-[#fff8e6] text-sm font-bold shadow-[0_3px_0_#133122] hover:bg-[#276145] cursor-pointer whitespace-nowrap"
        >
          Fechar Baú
        </button>
      </div>
    </>
  );
};

const CompletionContent: React.FC<{
  chapter: ChapterId;
  saveState: GameSaveState;
  allSaves: AllChaptersSave;
  onClose: () => void;
  onOpenSupport: () => void;
  onStartChapter: (chapter: ChapterId) => void;
  onStartQuiz: () => void;
  onReturnTitle: () => void;
  onResetGame: () => void;
}> = ({
  chapter,
  saveState,
  allSaves,
  onClose,
  onOpenSupport,
  onStartChapter,
  onStartQuiz,
  onReturnTitle,
  onResetGame,
}) => {
  const cfg = CHAPTERS[chapter];
  const maxScore = cfg.missions.length * 100;
  const globalProgress = computeGlobalProgress(allSaves);
  const accuracyBarWidth = Math.min(100, Math.max(0, globalProgress.accuracyPct));
  const cap6Unlocked = isChapter6Unlocked(globalProgress, loadTeacherMode());

  return (
    <>
      <ModalHeader
        title={`${cfg.shortLabel} Concluído!`}
        subtitle={`${cfg.subtitle} · Brasil Colonial (${cfg.periodLabel})`}
        onClose={onClose}
      />

      <p className="text-sm sm:text-[15px] leading-relaxed text-[#2c1c0b] mb-5">
        {cfg.completionText}
      </p>

      {/* Tabular Chapter Stats */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-4">
        <div className="rounded-xl border border-[#5c3a21]/40 bg-[#fff9ea]/75 p-3 text-center">
          <div className="font-[var(--font-mono)] text-xl sm:text-2xl font-bold tabular-nums text-[#1f5138]">
            {saveState.score}/{maxScore}
          </div>
          <div className="text-xs font-semibold text-[#5a3f1e] mt-0.5">
            Pontos do {cfg.shortLabel}
          </div>
        </div>
        <div className="rounded-xl border border-[#5c3a21]/40 bg-[#fff9ea]/75 p-3 text-center">
          <div className="font-[var(--font-mono)] text-xl sm:text-2xl font-bold tabular-nums text-[#1f5138]">
            {saveState.completedMissions.length}/{cfg.missions.length}
          </div>
          <div className="text-xs font-semibold text-[#5a3f1e] mt-0.5">Missões Completas</div>
        </div>
        <div className="rounded-xl border border-[#5c3a21]/40 bg-[#fff9ea]/75 p-3 text-center">
          <div className="font-[var(--font-mono)] text-xl sm:text-2xl font-bold tabular-nums text-[#1f5138]">
            {saveState.firstTryWins.length}/{cfg.missions.length}
          </div>
          <div className="text-xs font-semibold text-[#5a3f1e] mt-0.5">Acertos de 1ª</div>
        </div>
      </div>

      {/* Updated Cumulative Global Scoreboard Card */}
      <div className="rounded-xl border-2 border-[#8d612a] bg-[#241a14] text-[#f7e8c8] p-3.5 sm:p-4 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true">🏆</span>
            <span className="text-[#d6be93] font-medium">Placar Geral Acumulado:</span>
            <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#f5c857]">
              {formatScorePtBR(globalProgress.totalScore)} / {formatScorePtBR(globalProgress.maxScore)} pts
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true">📜</span>
            <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#a6dec0]">
              {globalProgress.totalCompleted} / {globalProgress.totalMissions} missões
            </span>
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#dec79c] font-medium">Patente atual:</span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold ${getRankBadgeClass(
                globalProgress.rankTier
              )}`}
            >
              {globalProgress.rankFullLabel}
            </span>
          </div>
          <span className="font-[var(--font-mono)] tabular-nums text-[#cbb082]">
            Aproveitamento: {globalProgress.accuracyFormatted}
          </span>
        </div>
        <div className="mt-2 h-2 w-full rounded-full bg-[#3a2a1e] overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${getRankBarClass(
              globalProgress.rankTier
            )} transition-all duration-300`}
            style={{ width: `${accuracyBarWidth}%` }}
          />
        </div>
      </div>

      {/* Per-source earned points summary */}
      <div className="rounded-xl border border-[#5c3a21]/35 bg-[#fff9ea]/70 p-3.5 mb-6">
        <div className="text-xs font-bold text-[#5a3f1e] mb-2">
          Pontuação conquistada por fonte histórica
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {cfg.missions.map((m) => {
            const done = saveState.completedMissions.includes(m.id);
            const pts = done
              ? saveState.missionScores[m.id] ?? (saveState.firstTryWins.includes(m.id) ? 100 : 70)
              : 0;
            return (
              <div
                key={m.id}
                className="flex items-center justify-between gap-2 text-xs sm:text-[13px] px-2.5 py-1.5 rounded-lg bg-[#5c3a21]/8"
              >
                <span className="font-semibold text-[#241608] truncate">{m.siteName}</span>
                <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#1f5138] shrink-0">
                  {done ? `+${pts} pts` : '—'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <h3 className="font-[var(--font-display)] text-lg font-bold text-[#221506] mb-3">
        Medalhas e Conquistas
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
        {cfg.achievements.map((a) => {
          const earned = saveState.achievements.includes(a.id);
          return (
            <div
              key={a.id}
              className={`flex items-center gap-3 rounded-xl border p-3 ${
                earned
                  ? 'bg-[#fff6dc] border-[#9c6b27]'
                  : 'bg-[#5c3a21]/10 border-[#5c3a21]/25 opacity-65'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-[#f3ddb0] border border-[#5c3a21]/30 flex items-center justify-center shrink-0">
                {earned ? (
                  <AchievementIconSvg id={a.id} earned={true} className="w-6 h-6" />
                ) : (
                  <Lock className="w-4 h-4 text-[#735634]" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-[#221506] leading-snug whitespace-normal break-words">
                  {a.title}
                </div>
                <div className="text-xs text-[#593e1e] leading-snug whitespace-normal break-words mt-0.5">
                  {a.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chapter 1 -> Unlocked Chapter 2 Play CTA */}
      {chapter === 'cap1' && (
        <div className="rounded-xl border-2 border-[#eab338] bg-[#211814] text-[#f7e8c8] p-4 sm:p-5 mb-6">
          <div className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#f5c857]">
            Próxima Expedição Desbloqueada
          </div>
          <p className="text-xs sm:text-sm text-[#dec79c] leading-relaxed mt-1 mb-3.5">
            Explore a expansão territorial e os conflitos da América Portuguesa (1580–1750): União Ibérica, Recife holandês, Entradas e Bandeiras, missões jesuíticas, pecuária, Drogas do Sertão e o Tratado de Madri.
          </p>
          <button
            type="button"
            onClick={() => onStartChapter('cap2')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm sm:text-[15px] font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer"
          >
            <span>▶ Jogar Capítulo 2: Expansão, Invasões e Interiorização</span>
          </button>
        </div>
      )}

      {/* Chapter 2 -> Unlocked Chapter 3 Play CTA */}
      {chapter === 'cap2' && (
        <div className="rounded-xl border-2 border-[#eab338] bg-[#211814] text-[#f7e8c8] p-4 sm:p-5 mb-6">
          <div className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#f5c857]">
            Próxima Expedição Desbloqueada
          </div>
          <p className="text-xs sm:text-sm text-[#dec79c] leading-relaxed mt-1 mb-3.5">
            Explore um arraial nas Minas Gerais do século XVIII: ouro de aluvião, Casa de Fundição, sociedade urbana, irmandades leigas e Barroco Mineiro, coartação e a Inconfidência Mineira.
          </p>
          <button
            type="button"
            onClick={() => onStartChapter('cap3')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm sm:text-[15px] font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer"
          >
            <span>▶ Jogar Capítulo 3: Os caminhos do ouro e das Minas</span>
          </button>
        </div>
      )}

      {/* Chapter 3 -> Unlocked Chapter 4 Play CTA */}
      {chapter === 'cap3' && (
        <div className="rounded-xl border-2 border-[#eab338] bg-[#211814] text-[#f7e8c8] p-4 sm:p-5 mb-6">
          <div className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#f5c857]">
            Próxima Expedição Desbloqueada
          </div>
          <p className="text-xs sm:text-sm text-[#dec79c] leading-relaxed mt-1 mb-3.5">
            Investigue as revoltas que agitaram a América Portuguesa entre 1684 e 1798: Beckman, Emboabas, Mascates, Vila Rica, Inconfidência Mineira e Conjuração Baiana (Revolta dos Alfaiates).
          </p>
          <button
            type="button"
            onClick={() => onStartChapter('cap4')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm sm:text-[15px] font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer"
          >
            <span>▶ Jogar Capítulo 4: Revoltas Nativistas e Emancipacionistas</span>
          </button>
        </div>
      )}

      {/* Chapter 4 -> Unlocked Chapter 5 Play CTA */}
      {chapter === 'cap4' && (
        <div className="rounded-xl border-2 border-[#eab338] bg-[#211814] text-[#f7e8c8] p-4 sm:p-5 mb-6">
          <div className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#f5c857]">
            Próxima Expedição Desbloqueada
          </div>
          <p className="text-xs sm:text-sm text-[#dec79c] leading-relaxed mt-1 mb-3.5">
            Explore o Rio de Janeiro sede da Corte Portuguesa (1808–1822): Abertura dos Portos, Reino Unido, Real Biblioteca, Imprensa Régia, escravidão urbana e os caminhos da Independência.
          </p>
          <button
            type="button"
            onClick={() => onStartChapter('cap5')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm sm:text-[15px] font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer"
          >
            <span>▶ Jogar Capítulo 5: A Corte no Rio e os Caminhos da Independência</span>
          </button>
        </div>
      )}

      {/* Chapter 5 -> Chapter 6 (Unlocked Play CTA or Locked Progress Notice) */}
      {chapter === 'cap5' &&
        (cap6Unlocked ? (
          <div className="rounded-xl border-2 border-[#eab338] bg-[#211814] text-[#f7e8c8] p-4 sm:p-5 mb-6 shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
            <div className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#f5c857]">
              🏆 Capítulo 6 Desbloqueado: Desafio do Conto de Réis!
            </div>
            <p className="text-xs sm:text-sm text-[#dec79c] leading-relaxed mt-1 mb-3.5">
              Você completou as 30 missões dos Capítulos 1 a 5 com Patente Prata ou superior! Enfrente agora a escada de 10 perguntas do Quiz do Brasil Colonial valendo até 1.000.000 de réis (1 Conto de Réis).
            </p>
            <button
              type="button"
              onClick={onStartQuiz}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm sm:text-[15px] font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer"
            >
              <span>▶ Jogar Capítulo 6: Desafio do Conto de Réis</span>
            </button>
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-[#eab338] bg-[#211814] text-[#f7e8c8] p-4 flex items-start gap-3.5 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#32241d] border border-[#6b4626] flex items-center justify-center shrink-0 mt-0.5">
              <Lock className="w-5 h-5 text-[#eab338]" />
            </div>
            <div>
              <div className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#f5c857]">
                Capítulo 6: Desafio do Conto de Réis · Quiz do Brasil Colonial
              </div>
              <p className="text-xs sm:text-sm text-[#dec79c] leading-relaxed mt-1 mb-1">
                Conclua as 30 missões dos Capítulos 1 a 5 com no mínimo Patente Prata (≥ 70% de aproveitamento) para desbloquear o desafio final.
              </p>
              <p className="font-[var(--font-mono)] text-xs tabular-nums text-[#f5c857] m-0">
                Seu progresso atual: {globalProgress.totalCompleted}/{globalProgress.totalMissions}{' '}
                missões · Aproveitamento: {globalProgress.accuracyFormatted}
              </p>
            </div>
          </div>
        ))}

      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onOpenSupport}
          className="px-3.5 py-2.5 rounded-lg border border-[#9c6b27]/50 bg-[#fff5d8]/75 text-[#4a3012] text-xs sm:text-sm font-semibold hover:bg-[#fff9ea] hover:border-[#8e5a28] transition-colors cursor-pointer whitespace-nowrap"
        >
          ☕ Apoiar o Professor
        </button>

        <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3 ml-auto">
          <button
            type="button"
            onClick={onReturnTitle}
            className="px-4 py-2.5 rounded-lg border border-[#5c3a21]/50 bg-[#5c3a21]/10 text-[#241608] text-sm font-semibold hover:bg-[#5c3a21]/20 cursor-pointer whitespace-nowrap"
          >
            Menu de Capítulos
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg border border-[#5c3a21]/50 bg-[#5c3a21]/10 text-[#241608] text-sm font-semibold hover:bg-[#5c3a21]/20 cursor-pointer whitespace-nowrap"
          >
            Continuar {cfg.placeNoun}
          </button>
          <button
            type="button"
            onClick={onResetGame}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Jogar Novamente</span>
          </button>
        </div>
      </div>
    </>
  );
};

const HowToContent: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <>
    <ModalHeader
      title="Como Jogar"
      subtitle="Guia rápido de exploração histórica"
      onClose={onClose}
    />

    <div className="flex flex-col gap-3.5 mb-6 text-sm leading-relaxed text-[#2c1c0b]">
      <div className="rounded-xl border border-[#5c3a21]/30 bg-[#fff9ea]/70 p-4">
        <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] mb-1.5">
          Movimentação e Interação
        </h3>
        <p className="m-0">
          <strong>No computador:</strong> use as <strong>Setas</strong> ou <strong>W, A, S, D</strong> para caminhar pelo mapa — ou clique diretamente no chão e nos personagens. Ao se aproximar de um local, aperte <strong>Espaço, Enter ou E</strong>.
        </p>
        <p className="mt-2 mb-0">
          <strong>No celular:</strong> toque diretamente no mapa para caminhar ou utilize o direcional virtual (D-pad) no canto inferior esquerdo e toque em <strong>Interagir</strong>.
        </p>
      </div>

      <div className="rounded-xl border border-[#5c3a21]/30 bg-[#fff9ea]/70 p-4">
        <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] mb-1.5">
          Personagens, Fontes e Dicas Históricas
        </h3>
        <p className="m-0">
          Em cada capítulo jogável (Vila Colonial do séc. XVII, Expansão e Fronteiras dos sécs. XVI–XVIII, Arraial Minerador do séc. XVIII, Revoltas Nativistas e Emancipacionistas de 1684–1798 e Rio de Janeiro Joanino de 1808–1822), os 6 moradores de cada capítulo são <strong>personagens fictícios contextualizados na época</strong>. Converse com eles, leia a <strong>Fonte Histórica para Análise</strong> e, se precisar de orientação conceitual, use o botão <strong>💡 Pedir Dica Histórica</strong>.
        </p>
      </div>

      <div className="rounded-xl border border-[#5c3a21]/30 bg-[#fff9ea]/70 p-4">
        <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] mb-1.5">
          Aprendizagem sem Bloqueio e Pontuação
        </h3>
        <p className="m-0">
          Se você errar uma alternativa, o jogo explica o porquê com base histórica e permite tentar novamente. Em cada fonte histórica dos Capítulos 1 a 5, acertar de primeira (0 erros) rende <strong>+100 pontos</strong>, acertar na 2ª tentativa (1 erro) rende <strong>+70 pontos</strong> e acertar na 3ª tentativa (2 erros) rende <strong>+50 pontos</strong>. Todo progresso é salvo automaticamente.
        </p>
      </div>

      <div className="rounded-xl border border-[#5c3a21]/30 bg-[#fff9ea]/70 p-4">
        <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] mb-1.5">
          Patentes por Aproveitamento e Capítulo 6 (Conto de Réis)
        </h3>
        <p className="m-0">
          Sua patente no Placar Geral é calculada automaticamente pelo percentual de aproveitamento sobre as missões já concluídas: <strong>🥉 Bronze · Aprendiz de Historiador</strong> (até 69,99%), <strong>🥈 Prata · Pesquisador Histórico</strong> (de 70% a 94,99%) e <strong>🥇 Dourada · Mestre Historiador</strong> (de 95% a 100%). Ao concluir as 30 missões dos Capítulos 1 a 5 com no mínimo Patente Prata (≥ 70%), você desbloqueia o <strong>Capítulo 6: Desafio do Conto de Réis</strong>.
        </p>
      </div>
    </div>

    <div className="flex justify-end">
      <button
        type="button"
        onClick={onClose}
        className="px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 cursor-pointer whitespace-nowrap"
      >
        Entendi
      </button>
    </div>
  </>
);

const SupportContent: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const fallbackCopyText = (text: string): boolean => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    } finally {
      document.body.removeChild(textarea);
    }
    return ok;
  };

  const handleCopyPix = async () => {
    const keyToCopy = PIX_CONFIG.chave.trim();
    let success = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(keyToCopy);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      success = fallbackCopyText(keyToCopy);
    }

    if (success) {
      soundFX.playCorrectAnswer();
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 3000);
    }
  };

  return (
    <>
      <ModalHeader
        title="🎓 Apoiar o Professor"
        subtitle="Sobre a proposta pedagógica deste jogo"
        onClose={onClose}
      />

      {/* Highlighted Parchment-and-Gold PIX Donation Card */}
      <div className="rounded-xl border-2 border-[#b87f24] bg-gradient-to-b from-[#fff8e2] to-[#f6e3b4] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_18px_rgba(92,58,33,0.16)] p-4 sm:p-5 mb-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold text-[#221506] m-0">
            Apoie este Projeto Educacional
          </h3>
          <span className="font-[var(--font-mono)] text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#241a14] text-[#f5c857] shrink-0">
            PIX
          </span>
        </div>

        <p className="text-xs sm:text-sm leading-relaxed text-[#3b250e] mb-3.5">
          {PIX_CONFIG.mensagemApoio}
        </p>

        <div className="rounded-lg border border-[#9c6b27]/55 bg-[#fffdf7]/95 p-3 mb-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[#6e4616] mb-1">
            Chave PIX (Aleatória)
          </div>
          <div className="font-[var(--font-mono)] text-xs sm:text-sm font-bold text-[#221506] break-all select-all leading-snug">
            {PIX_CONFIG.chave}
          </div>
          <div className="mt-2 pt-2 border-t border-[#9c6b27]/25 text-xs text-[#4a3012]">
            <span className="font-semibold text-[#6e4616]">Recebedor:</span>{' '}
            <strong className="text-[#221506]">{PIX_CONFIG.recebedor}</strong>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyPix}
          className={`w-full min-h-[48px] px-4 py-3 rounded-xl border-2 text-sm sm:text-[15px] font-bold transition-all cursor-pointer ${
            copied
              ? 'bg-[#1f5138] border-[#143524] text-[#fff8e6] shadow-[0_3px_0_#133122]'
              : 'bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-[#7b4f1b] text-[#221506] shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5'
          }`}
        >
          {copied ? '✅ Chave PIX Copiada!' : '📋 Copiar Chave PIX'}
        </button>

        <p className="mt-2.5 mb-0 text-[11px] sm:text-xs leading-relaxed text-[#5c3e1b] text-center">
          Contribuição 100% voluntária. Todos os capítulos e recursos pedagógicos permanecem gratuitos para estudantes e professores.
        </p>
      </div>

      <p className="text-sm sm:text-[15px] leading-relaxed text-[#2c1c0b] mb-4">
        <strong>Missão História: Brasil Colonial</strong> é uma iniciativa educacional voltada ao <strong>Ensino Fundamental &amp; Médio (BNCC)</strong>, pensada para estimular a leitura crítica de fontes históricas sobre a sociedade açucareira dos séculos XVI–XVII, a mineração nas Minas Gerais do século XVIII e a Corte no Rio de Janeiro até a Independência (1808–1822), valorizando também o protagonismo e a resistência de africanos escravizados e povos indígenas.
      </p>

      <div className="rounded-xl border border-[#5c3a21]/30 bg-[#fff9ea]/70 p-4 mb-6 text-sm leading-relaxed text-[#2c1c0b]">
        <h3 className="font-[var(--font-display)] text-base font-bold text-[#221506] mb-2">
          Como apoiar o projeto em sala de aula
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li>Compartilhe este jogo com outros estudantes e professores de História;</li>
          <li>Utilize os documentos coletados nos Capítulos 1 a 5 no <em>Caderno do Jhow</em> para debates sobre fontes primárias;</li>
          <li>Compare em aula as permanências e rupturas entre a vila açucareira, as fronteiras coloniais, o arraial minerador, as revoltas de 1684–1798 e o Rio de Janeiro joanino de 1808–1822.</li>
        </ul>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-lg bg-[#1f4f37] border border-[#143524] text-[#fff8e6] text-sm font-bold shadow-[0_3px_0_#133122] hover:bg-[#276145] cursor-pointer whitespace-nowrap"
        >
          Voltar
        </button>
      </div>
    </>
  );
};

const PauseContent: React.FC<{
  chapter: ChapterId;
  saveState: GameSaveState;
  muted: boolean;
  onClose: () => void;
  onOpenNotebook: () => void;
  onOpenHowTo: () => void;
  onOpenSupport: () => void;
  onToggleMute: () => void;
  onResetGame: () => void;
  onReturnTitle: () => void;
}> = ({
  chapter,
  saveState,
  muted,
  onClose,
  onOpenNotebook,
  onOpenHowTo,
  onOpenSupport,
  onToggleMute,
  onResetGame,
  onReturnTitle,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const cfg = CHAPTERS[chapter];

  return (
    <>
      <ModalHeader
        title="Jogo Pausado"
        subtitle={`${cfg.shortLabel} · ${saveState.completedMissions.length}/${cfg.missions.length} missões · ${saveState.score} pontos`}
        onClose={onClose}
      />

      <div className="flex flex-col gap-2.5 mb-5">
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 cursor-pointer"
        >
          Retomar Exploração
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOpenNotebook}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#5c3a21]/45 bg-[#fff9ea]/75 text-[#241608] text-sm font-semibold hover:bg-[#ffffff] cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#1f5138]" />
            <span>Caderno do Jhow</span>
          </button>

          <button
            type="button"
            onClick={onOpenHowTo}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#5c3a21]/45 bg-[#fff9ea]/75 text-[#241608] text-sm font-semibold hover:bg-[#ffffff] cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#1f5138]" />
            <span>Como Jogar</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#5c3a21]/45 bg-[#fff9ea]/75 text-[#241608] text-sm font-semibold hover:bg-[#ffffff] cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-[#7c5d39]" /> : <Volume2 className="w-4 h-4 text-[#1f5138]" />}
            <span>{muted ? 'Áudio: Desligado' : 'Áudio: Ligado'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSupport}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#5c3a21]/45 bg-[#fff9ea]/75 text-[#241608] text-sm font-semibold hover:bg-[#ffffff] cursor-pointer"
          >
            <span>🎓 Apoiar o Professor</span>
          </button>
        </div>
      </div>

      <div className="border-t border-[#5c3a21]/25 pt-4 flex flex-wrap items-center justify-between gap-3">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8b261d] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar {cfg.shortLabel}</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#8b261d]">
              Apagar progresso do {cfg.shortLabel}?
            </span>
            <button
              type="button"
              onClick={onResetGame}
              className="px-2.5 py-1 rounded-md bg-[#8b261d] text-[#fff8e6] text-xs font-bold cursor-pointer"
            >
              Confirmar
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-2.5 py-1 rounded-md border border-[#5c3a21]/40 text-xs font-semibold text-[#241608] cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onReturnTitle}
          className="px-4 py-2 rounded-lg border border-[#5c3a21]/50 bg-[#5c3a21]/10 text-[#241608] text-xs sm:text-sm font-semibold hover:bg-[#5c3a21]/20 cursor-pointer whitespace-nowrap"
        >
          Menu de Capítulos
        </button>
      </div>
    </>
  );
};
