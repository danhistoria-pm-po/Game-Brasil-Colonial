import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundFX } from '../game/audio';
import {
  formatReisPrize,
  QUIZ_BANK,
  QUIZ_LADDER,
  QUIZ_MEDALS,
  QUIZ_SAFE_HAVEN_PRIZE,
  QUIZ_SAFE_HAVEN_STEP,
  QUIZ_TOP_PRIZE,
  type QuizQuestion,
} from '../game/quizData';
import type { QuizMedalId, QuizSaveState } from '../game/types';
import { shuffleOptions } from '../game/shuffleOptions';
import { QuizMedalIconSvg } from './SvgArt';

interface ContoDeReisQuizProps {
  quizSave: QuizSaveState;
  muted: boolean;
  onToggleMute: () => void;
  onRecordAnswer: (questionId: string, guaranteedPrize: number, wonAllTen: boolean) => QuizMedalId[];
  onRecordFinalPrize: (finalPrize: number) => void;
  onResetArchive: () => void;
  onReturnTitle: () => void;
}

type QuizPhase = 'ASKING' | 'ANSWERED_CORRECT' | 'WRONG_END' | 'STOPPED' | 'VICTORY';

const DIFFICULTY_LABEL: Record<QuizQuestion['dificuldade'], string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

function drawQuizQuestion(
  difficulty: QuizQuestion['dificuldade'],
  answeredIds: string[],
  roundSeenIds: Set<string>
): { question: QuizQuestion; recycled: boolean } {
  const levelPool = QUIZ_BANK.filter((q) => q.dificuldade === difficulty);
  const answeredSet = new Set(answeredIds);

  const unseenGlobal = levelPool.filter((q) => !answeredSet.has(q.id));
  const unseenFresh = unseenGlobal.filter((q) => !roundSeenIds.has(q.id));

  if (unseenFresh.length > 0) {
    const picked = unseenFresh[Math.floor(Math.random() * unseenFresh.length)];
    return { question: picked, recycled: false };
  }

  // Only recycle once all questions of this difficulty have been answered (or skipped in round)
  const freshInRound = levelPool.filter((q) => !roundSeenIds.has(q.id));
  const fallbackPool = freshInRound.length > 0 ? freshInRound : levelPool;
  const picked = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
  return { question: picked, recycled: true };
}

interface ActiveQuizChallenge {
  question: QuizQuestion;
  displayedOptions: string[];
  correctIndex: number;
}

function buildActiveChallenge(question: QuizQuestion): ActiveQuizChallenge {
  if (question.tipo === 'vf') {
    return {
      question,
      displayedOptions: [...question.opcoes],
      correctIndex: question.correta,
    };
  }
  const { options, shuffledCorrectIndex } = shuffleOptions(question.opcoes, question.correta);
  return {
    question,
    displayedOptions: options,
    correctIndex: shuffledCorrectIndex,
  };
}

export const ContoDeReisQuiz: React.FC<ContoDeReisQuizProps> = ({
  quizSave,
  muted,
  onToggleMute,
  onRecordAnswer,
  onRecordFinalPrize,
  onResetArchive,
  onReturnTitle,
}) => {
  const roundSeenRef = useRef<Set<string>>(new Set());

  const [stepIndex, setStepIndex] = useState<number>(0);
  const [phase, setPhase] = useState<QuizPhase>('ASKING');
  const [activeChallenge, setActiveChallenge] = useState<ActiveQuizChallenge>(() => {
    const initial = drawQuizQuestion(QUIZ_LADDER[0].dificuldade, quizSave.quizAnsweredIds, new Set());
    roundSeenRef.current = new Set([initial.question.id]);
    return buildActiveChallenge(initial.question);
  });
  const currentQuestion = activeChallenge.question;
  const [isRecycledLevel, setIsRecycledLevel] = useState<boolean>(() => {
    const answeredSet = new Set(quizSave.quizAnsweredIds);
    return QUIZ_BANK.filter((q) => q.dificuldade === QUIZ_LADDER[0].dificuldade).every((q) =>
      answeredSet.has(q.id)
    );
  });

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [eliminatedIndex, setEliminatedIndex] = useState<number | null>(null);
  const [hintVisible, setHintVisible] = useState<boolean>(false);

  const [usedEliminate, setUsedEliminate] = useState<boolean>(false);
  const [usedHint, setUsedHint] = useState<boolean>(false);
  const [usedSkip, setUsedSkip] = useState<boolean>(false);

  const [currentPrize, setCurrentPrize] = useState<number>(0);
  const [safeHavenReached, setSafeHavenReached] = useState<boolean>(false);
  const [finalPrize, setFinalPrize] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);

  const [confirmResetArchive, setConfirmResetArchive] = useState<boolean>(false);
  const [medalToasts, setMedalToasts] = useState<QuizMedalId[]>([]);

  const currentStep = QUIZ_LADDER[stepIndex];
  const answeredCount = quizSave.quizAnsweredIds.length;
  const totalBankCount = QUIZ_BANK.length;

  const pushMedalToasts = useCallback((ids: QuizMedalId[]) => {
    if (ids.length === 0) return;
    soundFX.playAchievement();
    setMedalToasts((prev) => [...prev, ...ids]);
    ids.forEach((id) => {
      window.setTimeout(() => {
        setMedalToasts((prev) => prev.filter((item) => item !== id));
      }, 4200);
    });
  }, []);

  const startFreshRound = useCallback(
    (overrideAnsweredIds?: string[]) => {
      soundFX.playParchment();
      const idsToUse = overrideAnsweredIds ?? quizSave.quizAnsweredIds;
      const seen = new Set<string>();
      const firstDraw = drawQuizQuestion(QUIZ_LADDER[0].dificuldade, idsToUse, seen);
      seen.add(firstDraw.question.id);
      roundSeenRef.current = seen;

      setStepIndex(0);
      setPhase('ASKING');
      setActiveChallenge(buildActiveChallenge(firstDraw.question));
      setIsRecycledLevel(firstDraw.recycled);
      setSelectedIndex(null);
      setEliminatedIndex(null);
      setHintVisible(false);
      setUsedEliminate(false);
      setUsedHint(false);
      setUsedSkip(false);
      setCurrentPrize(0);
      setSafeHavenReached(false);
      setFinalPrize(0);
      setCorrectCount(0);
      setConfirmResetArchive(false);
    },
    [quizSave.quizAnsweredIds]
  );

  // Keyboard Escape returns to title menu safely
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onReturnTitle();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onReturnTitle]);

  const handleSelectOption = (idx: number) => {
    if (phase !== 'ASKING' || idx === eliminatedIndex) return;
    setSelectedIndex(idx);

    const isCorrect = idx === activeChallenge.correctIndex;
    if (isCorrect) {
      const earnedStepPrize = currentStep.prize;
      const reachedSafeHaven = safeHavenReached || currentStep.step >= QUIZ_SAFE_HAVEN_STEP;
      const wonAllTen = stepIndex === QUIZ_LADDER.length - 1;
      const guaranteedPrize = wonAllTen
        ? QUIZ_TOP_PRIZE
        : reachedSafeHaven
          ? QUIZ_SAFE_HAVEN_PRIZE
          : 0;

      setCurrentPrize(earnedStepPrize);
      setSafeHavenReached(reachedSafeHaven);
      setCorrectCount((prev) => prev + 1);

      const newMedals = onRecordAnswer(currentQuestion.id, guaranteedPrize, wonAllTen);

      if (wonAllTen) {
        soundFX.playChapterVictory();
        setFinalPrize(QUIZ_TOP_PRIZE);
        setPhase('VICTORY');
      } else {
        soundFX.playCorrectAnswer();
        setPhase('ANSWERED_CORRECT');
      }

      if (newMedals.length > 0) {
        window.setTimeout(() => pushMedalToasts(newMedals), 260);
      }
    } else {
      soundFX.playWrongAnswer();
      const guaranteed = safeHavenReached ? QUIZ_SAFE_HAVEN_PRIZE : 0;
      setFinalPrize(guaranteed);
      const newMedals = onRecordAnswer(currentQuestion.id, guaranteed, false);
      setPhase('WRONG_END');
      if (newMedals.length > 0) {
        window.setTimeout(() => pushMedalToasts(newMedals), 260);
      }
    }
  };

  const handleNextChallenge = () => {
    if (phase !== 'ANSWERED_CORRECT') return;
    soundFX.playClick();
    const nextIdx = stepIndex + 1;
    const nextDifficulty = QUIZ_LADDER[nextIdx].dificuldade;
    const draw = drawQuizQuestion(nextDifficulty, quizSave.quizAnsweredIds, roundSeenRef.current);
    roundSeenRef.current.add(draw.question.id);

    setStepIndex(nextIdx);
    setActiveChallenge(buildActiveChallenge(draw.question));
    setIsRecycledLevel(draw.recycled);
    setSelectedIndex(null);
    setEliminatedIndex(null);
    setHintVisible(false);
    setPhase('ASKING');
  };

  const handleUseEliminate = () => {
    if (usedEliminate || phase !== 'ASKING' || currentQuestion.tipo !== 'multipla') return;
    const wrongIndices = activeChallenge.displayedOptions
      .map((_, i) => i)
      .filter((i) => i !== activeChallenge.correctIndex);
    if (wrongIndices.length === 0) return;

    soundFX.playClick();
    const toRemove = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
    setEliminatedIndex(toRemove);
    setUsedEliminate(true);
  };

  const handleUseHint = () => {
    if (usedHint || phase !== 'ASKING') return;
    soundFX.playParchment();
    setHintVisible(true);
    setUsedHint(true);
  };

  const handleUseSkip = () => {
    if (usedSkip || phase !== 'ASKING') return;
    soundFX.playParchment();
    // Do NOT add skipped question to quizAnsweredIds; keep it in roundSeenRef so replacement is different
    roundSeenRef.current.add(currentQuestion.id);
    const draw = drawQuizQuestion(
      currentStep.dificuldade,
      quizSave.quizAnsweredIds,
      roundSeenRef.current
    );
    roundSeenRef.current.add(draw.question.id);

    setActiveChallenge(buildActiveChallenge(draw.question));
    setIsRecycledLevel(draw.recycled);
    setEliminatedIndex(null);
    setHintVisible(false);
    setUsedSkip(true);
  };

  const handleStopAndTake = () => {
    if (phase !== 'ASKING' || stepIndex < 1) return;
    soundFX.playCorrectAnswer();
    setFinalPrize(currentPrize);
    onRecordFinalPrize(currentPrize);
    setPhase('STOPPED');
  };

  const handleConfirmResetArchive = () => {
    onResetArchive();
    startFreshRound([]);
  };

  const optionLetters = currentQuestion.tipo === 'vf' ? ['V', 'F'] : ['A', 'B', 'C'];
  const isRoundOver = phase === 'WRONG_END' || phase === 'STOPPED' || phase === 'VICTORY';

  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-gradient-to-b from-[#17110d]/97 via-[#1f1610]/96 to-[#140e0a]/98 text-[#f7e8c8]">
      {/* Newly unlocked bonus medal toast */}
      {medalToasts.length > 0 && (
        <div
          className="fixed top-4 right-4 z-40 flex flex-col gap-2 max-w-xs"
          role="status"
          aria-live="polite"
        >
          {medalToasts.map((id) => {
            const def = QUIZ_MEDALS.find((m) => m.id === id);
            if (!def) return null;
            return (
              <div
                key={id}
                className="animate-modal-enter flex items-center gap-3 rounded-xl border-2 border-[#eab338] bg-[#241a13] px-3.5 py-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#f3ddb0] border border-[#7b4f1b] flex items-center justify-center shrink-0">
                  <QuizMedalIconSvg id={id} earned={true} className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#f5c857]">Medalha Bônus Desbloqueada</div>
                  <div className="text-sm font-bold text-[#fff8e6] leading-snug whitespace-normal break-words">
                    {def.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {/* Wood-and-Gold Chapter 6 Header */}
        <header className="rounded-2xl border-2 border-[#8d612a] bg-gradient-to-r from-[#271c15] via-[#2f2218] to-[#231912] px-3.5 py-3 sm:px-5 sm:py-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(245,200,87,0.18)] mb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onReturnTitle}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-[#1d140f] border border-[#6b4626] text-[#f5dfb2] text-xs sm:text-sm font-semibold hover:border-[#eab338] hover:text-[#fff6df] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-[#eab338]" />
                <span>Menu</span>
              </button>

              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs font-semibold text-[#dec494] tracking-wide">
                  Capítulo 6 · Ensino Fundamental &amp; Médio · BNCC
                </div>
                <h1 className="font-[var(--font-display)] text-base sm:text-xl font-bold text-[#f5c857] leading-tight truncate">
                  Desafio do Conto de Réis · Quiz do Brasil Colonial
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {!confirmResetArchive ? (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setConfirmResetArchive(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-[#1d140f] border border-[#6b4626] text-[#dec494] text-xs font-semibold hover:border-[#eab338] hover:text-[#fff6df] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#eab338]" />
                  <span>Reiniciar Acervo</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5 rounded-lg border border-[#eab338]/75 bg-[#1b130e] px-2.5 py-1.5 text-xs">
                  <span className="text-[#f5dfb2] font-semibold">Zerar histórico?</span>
                  <button
                    type="button"
                    onClick={handleConfirmResetArchive}
                    className="px-2 py-1 rounded bg-[#922b21] text-[#fff8e6] font-bold cursor-pointer"
                  >
                    Sim
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setConfirmResetArchive(false);
                    }}
                    className="px-2 py-1 rounded border border-[#6b4626] text-[#dec494] font-semibold cursor-pointer"
                  >
                    Não
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Ativar áudio' : 'Silenciar áudio'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#1d140f] border border-[#6b4626] text-[#f5dfb2] hover:border-[#eab338] transition-colors cursor-pointer shrink-0"
              >
                {muted ? (
                  <VolumeX className="w-4 h-4 text-[#c9ae7d]" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#eab338]" />
                )}
              </button>
            </div>
          </div>

          {/* Required Archive & Best Prize Status Strip */}
          <div className="mt-3 pt-2.5 border-t border-[#6b4626]/55 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 text-[#f7e8c8]">
              <span aria-hidden="true">📚</span>
              <span className="text-[#d6be93] font-medium">Acervo Estudado:</span>
              <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#a6dec0]">
                {answeredCount} / {totalBankCount} desafios
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[#f7e8c8]">
              <span aria-hidden="true">💰</span>
              <span className="text-[#d6be93] font-medium">Melhor Prêmio:</span>
              <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#f5c857]">
                {formatReisPrize(quizSave.quizBestPrize)}
              </span>
            </div>
          </div>
        </header>

        {/* Mobile Compact Prize Progress Bar (visible below lg) */}
        <div className="lg:hidden rounded-xl border border-[#7a542d] bg-[#241a13] px-3.5 py-2.5 mb-4">
          <div className="flex items-center justify-between gap-2 text-xs mb-2">
            <span className="font-bold text-[#f5c857]">
              Desafio {currentStep.step} de 10 · Valendo {currentStep.shortLabel}
            </span>
            <span className="font-[var(--font-mono)] tabular-nums text-[#a6dec0] font-semibold">
              Atual: {formatReisPrize(currentPrize, true)}
            </span>
          </div>
          <div className="grid grid-cols-10 gap-1" aria-label="Escada de prêmios">
            {QUIZ_LADDER.map((rung, i) => {
              const completed = i < correctCount;
              const isActive = i === stepIndex && !isRoundOver;
              return (
                <div
                  key={rung.step}
                  title={`Desafio ${rung.step}: ${rung.label}${rung.isSafeHaven ? ' (Porto Seguro)' : ''}`}
                  className={`h-2.5 rounded-sm transition-colors ${
                    completed
                      ? 'bg-[#3da370]'
                      : isActive
                        ? 'bg-[#f5c857]'
                        : rung.isSafeHaven
                          ? 'bg-[#8b5e2c]'
                          : 'bg-[#3c2d21]'
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#cbb082]">
            <span>
              {safeHavenReached
                ? '🛡️ Porto Seguro garantido: 100 mil réis'
                : '🛡️ Porto Seguro na 5ª pergunta (100 mil réis)'}
            </span>
            <span className="font-[var(--font-mono)] tabular-nums">Meta: 1 Conto</span>
          </div>
        </div>

        {/* Main 2-Column Responsive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_296px] gap-4 sm:gap-5 items-start">
          {/* Primary Parchment Quiz Stage */}
          <main className="parchment-surface rounded-2xl border-[3px] border-[#5c3a21] shadow-[0_20px_50px_rgba(0,0,0,0.62),inset_0_0_0_1px_rgba(92,58,33,0.28)] p-4 sm:p-7 text-[#241608]">
            {/* Recycled Level Notice (only shown when all questions of current difficulty were already answered) */}
            {isRecycledLevel && !isRoundOver && (
              <div className="rounded-xl border border-[#9c6b27]/70 bg-[#fff5d4] px-3.5 py-2.5 mb-4 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm text-[#4a3012]">
                <span>
                  Você concluiu todo o acervo inédito do nível{' '}
                  <strong>{DIFFICULTY_LABEL[currentQuestion.dificuldade]}</strong>! Exibindo desafio
                  revisado deste nível.
                </span>
                <button
                  type="button"
                  onClick={handleConfirmResetArchive}
                  className="px-3 py-1.5 rounded-lg bg-[#5c3a21] text-[#fff8e6] text-xs font-bold hover:bg-[#734a2b] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Reiniciar Acervo do Quiz
                </button>
              </div>
            )}

            {/* Question Header Metadata (unboxed typographic separators) */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#5c3a21]/25 pb-3.5 mb-5">
              <div>
                <div className="text-xs sm:text-sm font-semibold text-[#1f5138]">
                  Desafio {currentStep.step} de 10 · Tema: {currentQuestion.tema} · Nível:{' '}
                  {DIFFICULTY_LABEL[currentQuestion.dificuldade]} ·{' '}
                  {currentQuestion.tipo === 'vf' ? 'Verdadeiro ou Falso' : 'Múltipla Escolha'}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5f4321]">
                  <span>
                    Acumulado:{' '}
                    <strong className="font-[var(--font-mono)] tabular-nums text-[#221506]">
                      {formatReisPrize(currentPrize, true)}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Porto Seguro:{' '}
                    <strong className="font-[var(--font-mono)] tabular-nums text-[#1f5138]">
                      {safeHavenReached ? '100 mil réis garantidos' : 'na 5ª pergunta'}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-[11px] font-semibold text-[#6b4d27]">
                  {currentStep.isSafeHaven ? '🛡️ Valendo (Porto Seguro)' : 'Valendo nesta pergunta'}
                </div>
                <div className="font-[var(--font-mono)] text-base sm:text-lg font-bold tabular-nums text-[#8a5612]">
                  {currentStep.shortLabel}
                </div>
              </div>
            </div>

            {/* Question Statement */}
            <h2 className="font-[var(--font-display)] text-lg sm:text-[21px] font-bold text-[#221506] leading-snug text-balance mb-5">
              {currentQuestion.enunciado}
            </h2>

            {/* Revealed Historical Hint Box ("Consultar Caderno") */}
            {hintVisible && (
              <div className="animate-modal-enter rounded-xl border border-[#9c6b27]/70 bg-[#fff6dc]/95 p-3.5 sm:p-4 mb-5 text-sm leading-relaxed text-[#33200c]">
                <div className="text-xs font-bold text-[#6e4616] tracking-wide mb-1">
                  💡 Consulta ao Caderno do Explorador
                </div>
                <p className="m-0">{currentQuestion.dica}</p>
              </div>
            )}

            {/* Answer Options */}
            <div className="flex flex-col gap-2.5 mb-5">
              {activeChallenge.displayedOptions.map((opt, idx) => {
                const isEliminated = eliminatedIndex === idx;
                const isSelected = selectedIndex === idx;
                const isCorrectOpt = idx === activeChallenge.correctIndex;
                const showResult = phase !== 'ASKING' && phase !== 'STOPPED';
                const disabled = phase !== 'ASKING' || isEliminated;

                let stateClasses =
                  'bg-[#fffaf0]/88 border-[#6e4926]/60 text-[#241608] hover:bg-[#ffffff] hover:border-[#8e5a28] cursor-pointer';
                if (isEliminated && !showResult) {
                  stateClasses =
                    'bg-[#5c3a21]/8 border-dashed border-[#5c3a21]/35 text-[#7c6244] line-through opacity-55 cursor-not-allowed';
                } else if (showResult && isCorrectOpt) {
                  stateClasses =
                    'bg-[#1f5138]/16 border-[#1f5138] text-[#143324] font-semibold cursor-default';
                } else if (showResult && isSelected && !isCorrectOpt) {
                  stateClasses =
                    'bg-[#922b21]/14 border-[#922b21] text-[#591a14] font-semibold cursor-default';
                } else if (phase !== 'ASKING') {
                  stateClasses =
                    'bg-[#fffaf0]/50 border-[#5c3a21]/25 text-[#5c4427] opacity-75 cursor-default';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full min-h-[52px] text-left rounded-xl border-2 p-3.5 sm:p-4 text-sm sm:text-[15px] leading-relaxed flex items-start gap-3 transition-colors ${stateClasses}`}
                  >
                    <span className="font-[var(--font-mono)] font-bold text-[#5c3a21] shrink-0">
                      {optionLetters[idx]})
                    </span>
                    <span className="flex-1">{opt}</span>
                    {isEliminated && !showResult && (
                      <span className="text-xs font-semibold no-underline text-[#7c6244] shrink-0">
                        Eliminada
                      </span>
                    )}
                    {showResult && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-[#1f5138] shrink-0 mt-0.5" />
                    )}
                    {showResult && isSelected && !isCorrectOpt && (
                      <AlertCircle className="w-5 h-5 text-[#922b21] shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 4 Action / Lifeline Buttons (active during ASKING) */}
            {phase === 'ASKING' && (
              <div className="border-t border-[#5c3a21]/20 pt-4">
                <div className="text-xs font-semibold text-[#5f4321] mb-2.5">
                  Ajudas e decisões da rodada (1 uso cada)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={handleUseEliminate}
                    disabled={usedEliminate || currentQuestion.tipo !== 'multipla'}
                    title={
                      currentQuestion.tipo !== 'multipla'
                        ? 'Disponível apenas em questões de múltipla escolha'
                        : usedEliminate
                          ? 'Ajuda já utilizada nesta rodada'
                          : 'Remove 1 alternativa incorreta'
                    }
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold transition-colors text-center ${
                      usedEliminate || currentQuestion.tipo !== 'multipla'
                        ? 'bg-[#5c3a21]/10 border-[#5c3a21]/25 text-[#7a6144] opacity-60 cursor-not-allowed'
                        : 'bg-[#fff6dc] border-[#8e5a28] text-[#3a220b] hover:bg-[#ffffff] hover:border-[#b87e1b] cursor-pointer'
                    }`}
                  >
                    🃏 Eliminar 1 opção
                  </button>

                  <button
                    type="button"
                    onClick={handleUseHint}
                    disabled={usedHint}
                    title={usedHint ? 'Ajuda já utilizada nesta rodada' : 'Exibe a dica histórica'}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold transition-colors text-center ${
                      usedHint
                        ? 'bg-[#5c3a21]/10 border-[#5c3a21]/25 text-[#7a6144] opacity-60 cursor-not-allowed'
                        : 'bg-[#fff6dc] border-[#8e5a28] text-[#3a220b] hover:bg-[#ffffff] hover:border-[#b87e1b] cursor-pointer'
                    }`}
                  >
                    💡 Consultar Caderno
                  </button>

                  <button
                    type="button"
                    onClick={handleUseSkip}
                    disabled={usedSkip}
                    title={
                      usedSkip
                        ? 'Ajuda já utilizada nesta rodada'
                        : 'Substitui por outra questão inédita do mesmo nível'
                    }
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold transition-colors text-center ${
                      usedSkip
                        ? 'bg-[#5c3a21]/10 border-[#5c3a21]/25 text-[#7a6144] opacity-60 cursor-not-allowed'
                        : 'bg-[#fff6dc] border-[#8e5a28] text-[#3a220b] hover:bg-[#ffffff] hover:border-[#b87e1b] cursor-pointer'
                    }`}
                  >
                    ⏭️ Pular Desafio
                  </button>

                  <button
                    type="button"
                    onClick={handleStopAndTake}
                    disabled={stepIndex < 1}
                    title={
                      stepIndex < 1
                        ? 'Liberado a partir da 2ª pergunta'
                        : `Encerrar agora levando ${formatReisPrize(currentPrize, true)}`
                    }
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold transition-colors text-center ${
                      stepIndex < 1
                        ? 'bg-[#5c3a21]/10 border-[#5c3a21]/25 text-[#7a6144] opacity-60 cursor-not-allowed'
                        : 'bg-[#2a1d15] border-[#7b4f1b] text-[#f5c857] hover:bg-[#3a271b] cursor-pointer'
                    }`}
                  >
                    🛑 Parar e Levar
                  </button>
                </div>
              </div>
            )}

            {/* Correct Answer Explanation + Next Challenge CTA */}
            {phase === 'ANSWERED_CORRECT' && (
              <div className="animate-modal-enter rounded-xl border border-[#1f5138] bg-[#1f5138]/12 p-4 sm:p-5 text-sm leading-relaxed text-[#143324]">
                <div className="flex flex-wrap items-center justify-between gap-2 font-bold mb-1.5">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Resposta correta! Você alcançou {currentStep.label}</span>
                  </span>
                  {currentStep.isSafeHaven && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#143324]">
                      <ShieldCheck className="w-4 h-4" />
                      Porto Seguro garantido!
                    </span>
                  )}
                </div>
                <p className="m-0 mb-4">{currentQuestion.explicacao}</p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextChallenge}
                    className="px-6 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer whitespace-nowrap"
                  >
                    Próximo Desafio →
                  </button>
                </div>
              </div>
            )}

            {/* Round Summary Panel (Victory, Stopped, or Wrong Answer) */}
            {isRoundOver && (
              <div
                className={`animate-modal-enter rounded-xl border-2 p-4 sm:p-5 ${
                  phase === 'VICTORY'
                    ? 'border-[#b87f24] bg-gradient-to-b from-[#fff7dc] to-[#f4dfaa] text-[#221506]'
                    : phase === 'STOPPED'
                      ? 'border-[#1f5138] bg-[#1f5138]/12 text-[#143324]'
                      : 'border-[#922b21] bg-[#922b21]/10 text-[#4c1610]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold m-0">
                    {phase === 'VICTORY'
                      ? '🏆 1 Conto de Réis Conquistado!'
                      : phase === 'STOPPED'
                        ? '🛑 Rodada Encerrada com Segurança'
                        : 'Fim da Rodada'}
                  </h3>
                  <span className="font-[var(--font-mono)] text-sm sm:text-base font-bold tabular-nums">
                    Prêmio Final: {formatReisPrize(finalPrize)}
                  </span>
                </div>

                {phase !== 'STOPPED' && (
                  <p className="text-sm leading-relaxed mb-3 mt-0">
                    <strong>Explicação histórica:</strong> {currentQuestion.explicacao}
                  </p>
                )}

                <p className="text-xs sm:text-sm leading-relaxed mb-4 mt-0">
                  {phase === 'VICTORY'
                    ? 'Parabéns! Você venceu todos os 10 desafios sem errar e conquistou o prêmio máximo do Desafio do Conto de Réis.'
                    : phase === 'STOPPED'
                      ? `Você decidiu parar após ${correctCount} acerto(s) consecutivo(s) e levou ${formatReisPrize(finalPrize)} para o seu histórico.`
                      : safeHavenReached
                        ? `Você acertou ${correctCount} desafio(s) e, graças ao Porto Seguro da 5ª pergunta, garantiu ${formatReisPrize(finalPrize)}!`
                        : `Você acertou ${correctCount} desafio(s) antes de atingir o Porto Seguro da 5ª pergunta. Continue estudando o acervo e tente novamente!`}
                </p>

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={onReturnTitle}
                    className="px-4 py-2.5 min-h-[44px] rounded-lg border border-[#5c3a21]/50 bg-[#fff9ea]/80 text-[#241608] text-sm font-semibold hover:bg-[#ffffff] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Voltar ao Menu
                  </button>
                  <button
                    type="button"
                    onClick={() => startFreshRound()}
                    className="px-6 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-sm font-bold shadow-[0_3px_0_#7b4f1b] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer whitespace-nowrap"
                  >
                    Jogar Nova Rodada
                  </button>
                </div>
              </div>
            )}
          </main>

          {/* Right Sidebar: Prize Ladder & Chapter 6 Bonus Medals */}
          <aside className="flex flex-col gap-4">
            {/* 10-Step Prize Ladder */}
            <section
              aria-label="Escada do Conto de Réis"
              className="rounded-2xl border-2 border-[#7a542d] bg-[#221913] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#6b4626]/55">
                <h2 className="font-[var(--font-display)] text-sm font-bold text-[#f5c857] m-0">
                  Escada do Conto de Réis
                </h2>
                <span className="text-[11px] text-[#cbb082] font-medium">10 desafios</span>
              </div>

              <ol className="flex flex-col gap-1.5 list-none p-0 m-0">
                {[...QUIZ_LADDER].reverse().map((rung) => {
                  const idx = rung.step - 1;
                  const completed = idx < correctCount;
                  const isCurrent = idx === stepIndex && !isRoundOver;
                  const isSafe = Boolean(rung.isSafeHaven);

                  return (
                    <li
                      key={rung.step}
                      className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${
                        isCurrent
                          ? 'bg-[#eab338]/20 border-[#eab338] text-[#fff6df] font-bold'
                          : completed
                            ? 'bg-[#1f5138]/35 border-[#3da370]/65 text-[#c7f0da] font-semibold'
                            : isSafe
                              ? 'bg-[#35261a] border-[#9c6b27]/75 text-[#f5dfb2]'
                              : 'bg-[#1a130e]/80 border-[#5c3a21]/35 text-[#bba37a]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <span className="font-[var(--font-mono)] tabular-nums w-5 text-right opacity-80">
                          {rung.step}.
                        </span>
                        <span className="truncate">
                          {isSafe ? '🛡️ Porto Seguro' : DIFFICULTY_LABEL[rung.dificuldade]}
                        </span>
                      </span>
                      <span className="font-[var(--font-mono)] tabular-nums shrink-0">
                        {rung.shortLabel}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* 2 Bonus Medals Showcase */}
            <section
              aria-label="Medalhas Bônus do Capítulo 6"
              className="rounded-2xl border-2 border-[#7a542d] bg-[#221913] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-[#6b4626]/55">
                <Award className="w-4 h-4 text-[#eab338] shrink-0" />
                <h2 className="font-[var(--font-display)] text-sm font-bold text-[#f5c857] m-0">
                  Medalhas Bônus
                </h2>
              </div>

              <div className="flex flex-col gap-2.5">
                {QUIZ_MEDALS.map((medal) => {
                  const earned = quizSave.medals.includes(medal.id);
                  return (
                    <div
                      key={medal.id}
                      className={`flex items-start gap-2.5 rounded-xl border p-2.5 ${
                        earned
                          ? 'bg-[#322417] border-[#eab338]/75 text-[#fff6df]'
                          : 'bg-[#1a130e]/75 border-[#5c3a21]/40 text-[#a88e64] opacity-80'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#f3ddb0] border border-[#6b4626] flex items-center justify-center shrink-0">
                        <QuizMedalIconSvg id={medal.id} earned={earned} className="w-6 h-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold leading-snug whitespace-normal break-words">
                          {medal.title}
                        </div>
                        <div className="text-[11px] leading-snug opacity-85 mt-0.5 whitespace-normal break-words">
                          {medal.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};
