import React, { useEffect } from 'react';
import { BookOpen, CheckCircle2, Compass, Lock, Play, Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS, computeGlobalProgress, formatScorePtBR } from '../game/data';
import {
  computeMedalsSummary,
  formatReisPrize,
  isChapter6Unlocked,
  QUIZ_BANK,
} from '../game/quizData';
import type { AllChaptersSave, ChapterId, QuizSaveState } from '../game/types';
import { PWAInstallButton } from './PWAInstallButton';
import { TitleLockupSvg } from './SvgArt';

interface TitleOverlayProps {
  activeChapter: ChapterId;
  allSaves: AllChaptersSave;
  quizSave: QuizSaveState;
  selectedQuiz: boolean;
  teacherMode: boolean;
  onToggleTeacherMode: () => void;
  muted: boolean;
  onSelectChapter: (chapter: ChapterId) => void;
  onSelectQuiz: () => void;
  onStart: () => void;
  onStartQuiz: () => void;
  onOpenNotebook: () => void;
  onOpenMedals: () => void;
  onOpenHowTo: () => void;
  onOpenSupport: () => void;
  onToggleMute: () => void;
}

interface PlayableChapterSlot {
  id: ChapterId;
  title: string;
  badge?: string;
}

const EXPLORATION_SLOTS: PlayableChapterSlot[] = [
  {
    id: 'cap1',
    title: 'Os segredos da vila colonial',
  },
  {
    id: 'cap2',
    title: 'Expansão, Invasões e Interiorização',
  },
  {
    id: 'cap3',
    title: 'Os caminhos do ouro e das Minas',
  },
  {
    id: 'cap4',
    title: 'Revoltas Nativistas e Emancipacionistas',
  },
  {
    id: 'cap5',
    title: 'A Corte no Rio e os Caminhos da Independência',
  },
];

export const TitleOverlay: React.FC<TitleOverlayProps> = ({
  activeChapter,
  allSaves,
  quizSave,
  selectedQuiz,
  teacherMode,
  onToggleTeacherMode,
  muted,
  onSelectChapter,
  onSelectQuiz,
  onStart,
  onStartQuiz,
  onOpenNotebook,
  onOpenMedals,
  onOpenHowTo,
  onOpenSupport,
  onToggleMute,
}) => {
  const currentConfig = CHAPTERS[activeChapter];
  const currentSave = allSaves[activeChapter];
  const hasProgress = currentSave.completedMissions.length > 0 || currentSave.score > 0;
  const globalProgress = computeGlobalProgress(allSaves);
  const medalsSummary = computeMedalsSummary(allSaves, quizSave);
  const cap6Unlocked = isChapter6Unlocked(globalProgress, teacherMode);
  const isQuizSelected = cap6Unlocked && selectedQuiz;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        if (isQuizSelected) {
          onStartQuiz();
        } else {
          onStart();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isQuizSelected, onStart, onStartQuiz]);

  return (
    <div className="fixed inset-0 z-10 overflow-y-auto flex flex-col justify-between bg-gradient-to-r from-[#181210]/95 via-[#181210]/85 to-[#181210]/32 p-4 sm:p-7 md:p-9 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      {/* Top quiet header row */}
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-sm font-medium tracking-wide text-[#dec494] min-w-0">
          <span>Ensino Fundamental &amp; Médio · BNCC</span>
          <span aria-hidden="true" className="text-[#8b5e2c]">
            ·
          </span>
          <span className="whitespace-nowrap">Capítulos 1 a 6</span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#241b16]/90 border border-[#6b4626] text-[#f5dfb2] text-xs font-semibold hover:border-[#eab338] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label={muted ? 'Ativar áudio' : 'Silenciar áudio'}
        >
          {muted ? <VolumeX className="w-4 h-4 text-[#c9ae7d]" /> : <Volume2 className="w-4 h-4 text-[#eab338]" />}
          <span className="hidden sm:inline">{muted ? 'Som desligado' : 'Som ligado'}</span>
        </button>
      </div>

      {/* Main focal title column over calm negative space */}
      <div className="max-w-5xl my-auto py-2.5 sm:py-3">
        <TitleLockupSvg />

        {/* Compact Wood-and-Gold Global Scoreboard Banner */}
        <div
          className="mt-2.5 rounded-xl border-2 border-[#8d612a] bg-gradient-to-r from-[#271c15]/96 via-[#2f2218]/96 to-[#241913]/96 px-3 py-2 sm:px-4 sm:py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(245,200,87,0.18)]"
          aria-label="Placar Geral da Expedição"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs sm:text-[13px]">
            <div className="flex items-center gap-1.5 text-[#f7e8c8]">
              <span aria-hidden="true">🏆</span>
              <span className="text-[#d6be93] font-medium">Placar Geral:</span>
              <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#f5c857]">
                {formatScorePtBR(globalProgress.totalScore)} / {formatScorePtBR(globalProgress.maxScore)} pts
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[#f7e8c8]">
              <span aria-hidden="true">📜</span>
              <span className="text-[#d6be93] font-medium">Progresso Total:</span>
              <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#a6dec0]">
                {globalProgress.totalCompleted} / {globalProgress.totalMissions} missões
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[#d6be93] font-medium">Patente:</span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold ${
                  globalProgress.rankTier === 'gold'
                    ? 'bg-[#eab338]/16 border-[#eab338]/75 text-[#fce08b]'
                    : globalProgress.rankTier === 'silver'
                      ? 'bg-[#b8c7d9]/14 border-[#a5b5c8]/70 text-[#e4ecf5]'
                      : globalProgress.rankTier === 'bronze'
                        ? 'bg-[#c57b42]/16 border-[#bd763e]/75 text-[#ebb07e]'
                        : 'bg-[#5c3a21]/25 border-[#7a542d]/55 text-[#cbb082]'
                }`}
              >
                {globalProgress.rankFullLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Primary CTA logo abaixo do placar (visível sem rolar no celular) */}
        <div className="mt-3 flex">
          <button
            type="button"
            onClick={isQuizSelected ? onStartQuiz : onStart}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3 sm:py-3.5 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] text-[#221506] font-bold text-base sm:text-lg border-2 border-[#7b4f1b] shadow-[0_4px_0_#7b4f1b,0_12px_28px_rgba(0,0,0,0.5)] hover:brightness-105 active:translate-y-0.5 transition-transform cursor-pointer whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current shrink-0" />
            <span>
              {isQuizSelected
                ? quizSave.quizAnsweredIds.length > 0
                  ? 'Jogar Nova Rodada · Capítulo 6'
                  : 'Jogar Capítulo 6 · Conto de Réis'
                : hasProgress
                  ? `Continuar ${currentConfig.shortLabel}`
                  : `Jogar ${currentConfig.shortLabel}`}
            </span>
          </button>
        </div>

        {/* Chronological 6-Chapter Selector */}
        <div className="mt-3">
          <div className="text-xs font-semibold tracking-wide text-[#dec494] mb-2">
            Escolha a expedição histórica (ordem cronológica)
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
            role="radiogroup"
            aria-label="Seletor de capítulos"
          >
            {EXPLORATION_SLOTS.map((slot) => {
              const chapterId = slot.id;
              const cfg = CHAPTERS[chapterId];
              const save = allSaves[chapterId];
              const selected = !isQuizSelected && activeChapter === chapterId;
              const completedCount = save.completedMissions.length;
              const isFinished = completedCount === cfg.missions.length;

              return (
                <button
                  key={chapterId}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onSelectChapter(chapterId)}
                  className={`flex flex-col justify-between text-left rounded-xl border-2 p-3 sm:p-3.5 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#2a1f18]/96 border-[#eab338] shadow-[0_8px_22px_rgba(0,0,0,0.5)]'
                      : 'bg-[#1f1713]/88 border-[#6b4626]/80 hover:border-[#c89238] hover:bg-[#261c16]/94'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[11px] sm:text-xs font-bold tracking-wide ${
                          selected ? 'text-[#f5c857]' : 'text-[#cbb082]'
                        }`}
                      >
                        {cfg.shortLabel} · {cfg.periodLabel}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {slot.badge && !isFinished && (
                          <span className="px-1.5 py-0.5 rounded bg-[#eab338]/20 border border-[#eab338]/70 text-[10px] font-bold tracking-wide text-[#fce08b]">
                            {slot.badge}
                          </span>
                        )}
                        {isFinished && (
                          <CheckCircle2 className="w-4 h-4 text-[#6dd19c]" aria-label="Capítulo concluído" />
                        )}
                      </div>
                    </div>

                    <div className="font-[var(--font-display)] text-sm sm:text-[15px] font-bold text-[#fbf0d6] leading-snug">
                      {slot.title}
                    </div>

                    <div className="text-[11px] sm:text-xs text-[#d6be93] mt-0.5">
                      {cfg.subtitle}
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-[#6b4626]/45 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
                    {completedCount > 0 || save.score > 0 ? (
                      <span className="font-[var(--font-mono)] tabular-nums text-[#a6dec0] font-semibold">
                        {completedCount}/{cfg.missions.length} missões · {save.score} pts
                      </span>
                    ) : (
                      <span className="text-[#cbb082]">
                        {cfg.missions.length} missões · {cfg.missions.length * 100} pts
                      </span>
                    )}
                    <span
                      className={`font-bold shrink-0 ${
                        selected ? 'text-[#f5c857]' : 'text-[#9e845c]'
                      }`}
                    >
                      {selected ? 'Selecionado' : 'Escolher'}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Capítulo 6 — Desafio do Conto de Réis (Desbloqueio condicional: 30/30 missões + Patente Prata >= 70%) */}
            {cap6Unlocked ? (
              <button
                type="button"
                role="radio"
                aria-checked={isQuizSelected}
                onClick={onSelectQuiz}
                className={`flex flex-col justify-between text-left rounded-xl border-2 p-3 sm:p-3.5 transition-colors cursor-pointer ${
                  isQuizSelected
                    ? 'bg-[#2a1f18]/96 border-[#eab338] shadow-[0_8px_22px_rgba(0,0,0,0.5)]'
                    : 'bg-[#1f1713]/88 border-[#8d612a] hover:border-[#eab338] hover:bg-[#261c16]/94'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[11px] sm:text-xs font-bold tracking-wide ${
                        isQuizSelected ? 'text-[#f5c857]' : 'text-[#e2be73]'
                      }`}
                    >
                      Capítulo 6 · Síntese Geral
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {quizSave.medals.includes('vencedor_conto_reis') ? (
                        <CheckCircle2
                          className="w-4 h-4 text-[#6dd19c]"
                          aria-label="Vencedor do Conto de Réis"
                        />
                      ) : (
                        <span className="px-1.5 py-0.5 rounded bg-[#eab338]/20 border border-[#eab338]/70 text-[10px] font-bold tracking-wide text-[#fce08b]">
                          LIBERADO
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="font-[var(--font-display)] text-sm sm:text-[15px] font-bold text-[#fbf0d6] leading-snug">
                    Desafio do Conto de Réis · Quiz do Brasil Colonial
                  </div>

                  <div className="text-[11px] sm:text-xs text-[#d6be93] mt-0.5">
                    Escada de 10 desafios · até 1.000.000 de réis
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-[#6b4626]/45 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
                  <span className="font-[var(--font-mono)] tabular-nums text-[#a6dec0] font-semibold truncate">
                    {quizSave.quizAnsweredIds.length}/{QUIZ_BANK.length} acervo ·{' '}
                    {formatReisPrize(quizSave.quizBestPrize, true)}
                  </span>
                  <span
                    className={`font-bold shrink-0 ${
                      isQuizSelected ? 'text-[#f5c857]' : 'text-[#c5a365]'
                    }`}
                  >
                    {isQuizSelected ? 'Selecionado' : 'Escolher'}
                  </span>
                </div>
              </button>
            ) : (
              <div
                aria-disabled="true"
                className="flex flex-col justify-between text-left rounded-xl border-2 border-dashed border-[#6b4626]/70 bg-[#1b1410]/82 p-3 sm:p-3.5 opacity-90"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] sm:text-xs font-bold tracking-wide text-[#a88e64]">
                      Capítulo 6 · Síntese Geral
                    </span>
                    <Lock className="w-3.5 h-3.5 text-[#c5a365] shrink-0" aria-hidden="true" />
                  </div>

                  <div className="font-[var(--font-display)] text-sm sm:text-[15px] font-bold text-[#d8c39b] leading-snug">
                    Desafio do Conto de Réis · Quiz do Brasil Colonial
                  </div>

                  <div className="text-[11px] text-[#cbb082] leading-snug mt-1">
                    Conclua as 30 missões dos Caps. 1–5 com Patente Prata (≥ 70%) para desbloquear.
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-[#6b4626]/35 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px]">
                  <span className="font-[var(--font-mono)] tabular-nums text-[#c5a365] font-semibold">
                    {globalProgress.totalCompleted}/{globalProgress.totalMissions} missões ·{' '}
                    {globalProgress.accuracyFormatted}
                  </span>
                  <span className="text-[#a88e64] font-semibold">Bloqueado</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-[#dfcaa2] leading-relaxed max-w-3xl">
          {isQuizSelected
            ? 'Enfrente a escada de 10 perguntas do Desafio do Conto de Réis (de 10 mil réis até 1.000.000 de réis), com Porto Seguro na 5ª pergunta, ajudas estratégicas e acervo histórico sem repetição.'
            : currentConfig.description}
        </p>

        {/* Primary CTA + clean secondary links */}
        <div className="mt-4 flex flex-col items-start gap-3">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenNotebook}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#261d18]/92 border border-[#6b4626] text-[#f5dfb2] text-sm font-semibold hover:border-[#eab338] hover:text-[#fff6df] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4 text-[#eab338]" />
              <span>Caderno do Jhow</span>
            </button>

            <button
              type="button"
              onClick={onOpenMedals}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-b from-[#352619]/96 to-[#241912]/96 border border-[#c99535] text-[#fce39c] text-sm font-bold shadow-[0_4px_12px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(248,207,99,0.22)] hover:border-[#f8cf63] hover:text-[#fff8e6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span aria-hidden="true">🏆</span>
              <span>
                Baú das Medalhas ({medalsSummary.earnedCount}/{medalsSummary.totalCount})
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenHowTo}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#261d18]/92 border border-[#6b4626] text-[#f5dfb2] text-sm font-semibold hover:border-[#eab338] hover:text-[#fff6df] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4 text-[#eab338]" />
              <span>Como Jogar</span>
            </button>

            <PWAInstallButton />

            <button
              type="button"
              onClick={onToggleTeacherMode}
              aria-pressed={teacherMode}
              title={teacherMode ? 'Modo Professor ativo: Capítulo 6 liberado' : 'Ativar Modo Professor (libera o Capítulo 6 para uso em sala)'}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                teacherMode
                  ? 'bg-[#eab338]/20 border-[#eab338] text-[#fce08b]'
                  : 'bg-[#261d18]/92 border-[#6b4626] text-[#f5dfb2] hover:border-[#eab338] hover:text-[#fff6df]'
              }`}
            >
              <span aria-hidden="true">🎓</span>
              <span>{teacherMode ? 'Modo Professor: Ativo' : 'Modo Professor'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenSupport}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[#cfb586] text-sm font-medium hover:text-[#fbf0d6] underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>🎓 Apoiar o Professor</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer: control hints + discreet historical & pedagogical note */}
      <footer className="mt-4 pt-2.5 border-t border-[#6b4626]/35 flex flex-col gap-1.5">
        <div className="text-xs sm:text-sm text-[#cdb386] tracking-wide">
          WASD / Setas Mover · Espaço / E Interagir · Clique no mapa para caminhar · Esc Pausa
        </div>
        <p className="text-[11px] sm:text-xs text-[#bfa477]/90 leading-relaxed max-w-4xl m-0">
          Nota histórica: Os personagens, diálogos e ilustrações deste jogo são recriações fictícias com fins didáticos, inspiradas em fatos e fontes históricas (BNCC).
        </p>
        <p className="text-[11px] sm:text-xs text-[#bfa477]/90 text-center m-0 pt-1">
          Desenvolvido por Danny Bustamante, especialista em História do Brasil
        </p>
      </footer>
    </div>
  );
};
