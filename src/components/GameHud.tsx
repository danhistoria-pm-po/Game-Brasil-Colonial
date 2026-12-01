import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Gamepad2,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS } from '../game/data';
import type { AchievementId, ChapterId, Direction, GameSaveState, MissionId } from '../game/types';
import { AchievementIconSvg } from './SvgArt';

interface GameHudProps {
  chapter: ChapterId;
  saveState: GameSaveState;
  nearbyMissionId: MissionId | null;
  muted: boolean;
  showTouchControls: boolean;
  modalOpen: boolean;
  toasts: AchievementId[];
  onPause: () => void;
  onOpenNotebook: () => void;
  onOpenCompletion: () => void;
  onToggleMute: () => void;
  onToggleTouchControls: () => void;
  onInteract: () => void;
  onTouchDir: (dir: Direction | null) => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  chapter,
  saveState,
  nearbyMissionId,
  muted,
  showTouchControls,
  modalOpen,
  toasts,
  onPause,
  onOpenNotebook,
  onOpenCompletion,
  onToggleMute,
  onToggleTouchControls,
  onInteract,
  onTouchDir,
}) => {
  const chapterCfg = CHAPTERS[chapter];
  const missions = chapterCfg.missions;
  const achievements = chapterCfg.achievements;

  const nearbyMission = nearbyMissionId
    ? missions.find((m) => m.id === nearbyMissionId) ?? null
    : null;
  const nearbyDone = nearbyMission ? saveState.completedMissions.includes(nearbyMission.id) : false;
  const allCompleted = saveState.completedMissions.length === missions.length;

  const bindDir = (dir: Direction) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      onTouchDir(dir);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      onTouchDir(null);
    },
    onPointerCancel: () => onTouchDir(null),
    onPointerLeave: () => onTouchDir(null),
  });

  const controlsVisible = showTouchControls && !modalOpen;

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between px-2.5 pt-2.5 sm:px-4 sm:pt-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {/* Top Perimeter HUD + Compact Proximity Banner Directly Below */}
      <div className="w-full max-w-full flex flex-col min-w-0">
        <div className="w-full max-w-full flex items-center justify-between gap-1.5 sm:gap-2 min-w-0">
          {/* Top-Left Cluster: Menu/Pause + Compact Telemetry + Audio + Always-Visible Gamepad Toggle */}
          <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 bg-[#1c1512]/94 border-2 border-[#684323] rounded-xl px-1.5 sm:px-2.5 py-1 sm:py-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.45)] min-w-0">
            <button
              type="button"
              onClick={onPause}
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#2e231d] border border-[#5c3a21] text-[#f5dfb2] hover:border-[#eab338] hover:text-[#ffffff] transition-colors cursor-pointer shrink-0"
              title="Menu e Pausa (Esc)"
              aria-label="Menu e Pausa"
            >
              <Pause className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-3 px-1 sm:px-2 text-[11px] sm:text-sm whitespace-nowrap min-w-0">
              <div className="flex items-baseline gap-1">
                <span className="sm:hidden text-[#cbb082] font-semibold">Pts:</span>
                <span className="hidden sm:inline text-[#cbb082] font-medium">Pontos</span>
                <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#f5c857]">
                  {saveState.score}
                </span>
              </div>

              <span aria-hidden="true" className="text-[#6b4626]">
                ·
              </span>

              <div className="flex items-center gap-1" title="Missões concluídas">
                <Compass className="w-3.5 h-3.5 sm:hidden text-[#eab338] shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline text-[#cbb082] font-medium">Missões</span>
                <span className="font-[var(--font-mono)] font-bold tabular-nums text-[#fbf0d6]">
                  {saveState.completedMissions.length}/{missions.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#2e231d] border border-[#5c3a21] text-[#f5dfb2] hover:border-[#eab338] transition-colors cursor-pointer shrink-0"
              title={muted ? 'Ativar áudio' : 'Silenciar áudio'}
              aria-label={muted ? 'Ativar áudio' : 'Silenciar áudio'}
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-[#a8906b]" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#eab338]" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTouchControls}
              className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                showTouchControls
                  ? 'bg-[#25513c] border-[#4f8f6e] text-[#fff6df]'
                  : 'bg-[#2e231d] border-[#5c3a21] text-[#cbb082] hover:border-[#eab338]'
              }`}
              title="Mostrar ou ocultar controles virtuais"
              aria-label="Alternar controles virtuais"
            >
              <Gamepad2 className="w-4 h-4" />
            </button>
          </div>

          {/* Top-Right Cluster: Conclusion (when complete) + Explorer's Notebook */}
          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
            {allCompleted && (
              <button
                type="button"
                onClick={onOpenCompletion}
                className="inline-flex items-center gap-1.5 px-2 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-2 border-[#7b4f1b] text-[#221506] text-xs sm:text-sm font-bold shadow-[0_4px_14px_rgba(0,0,0,0.45)] hover:brightness-105 transition-transform cursor-pointer whitespace-nowrap shrink-0"
                title={`Ver Conclusão do ${chapterCfg.shortLabel}`}
                aria-label={`Ver Conclusão do ${chapterCfg.shortLabel}`}
              >
                <Award className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Conclusão</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenNotebook}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-[#1f4e37]/95 border-2 border-[#468263] text-[#fff7e2] text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(0,0,0,0.45)] hover:bg-[#276045] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f5c857] shrink-0" />
              <span className="hidden sm:inline">Caderno do Explorador</span>
              <span className="sm:hidden">Caderno</span>
              <span className="font-[var(--font-mono)] tabular-nums text-[#f5c857]">
                {saveState.collectedDocs.length}/{missions.length}
              </span>
            </button>
          </div>
        </div>

        {/* Compact Proximity Prompt Positioned Directly Below Top Bar (never collides with minimap or bottom buildings) */}
        {nearbyMission && !modalOpen && (
          <div className="mt-2 self-start max-w-[calc(100%-110px)] sm:max-w-[calc(100%-170px)]">
            <button
              type="button"
              onClick={onInteract}
              className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1c1512]/92 border border-[#eab338] text-[#fbf0d6] text-xs sm:text-sm font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.5)] hover:bg-[#2a1f1a] transition-colors cursor-pointer max-w-full"
            >
              <span className="truncate">
                {nearbyMission.npc.name} · {nearbyMission.siteName}
                {nearbyDone ? ' (Revisar)' : ''}
              </span>
              {!nearbyDone && (
                <span className="hidden sm:inline text-[#f5c857] text-xs font-bold shrink-0">
                  · Pressione E
                </span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Achievement Toast Notifications */}
      {toasts.length > 0 && (
        <div
          className="fixed top-28 sm:top-44 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-4 z-20 flex flex-col gap-2 pointer-events-none max-w-xs w-full px-3 sm:px-0"
          aria-live="polite"
        >
          {toasts.map((id) => {
            const ach = achievements.find((a) => a.id === id);
            if (!ach) return null;
            return (
              <div
                key={id}
                className="animate-toast-enter flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#1f1713]/96 border-2 border-[#eab338] shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#fbf0d6] flex items-center justify-center shrink-0">
                  <AchievementIconSvg id={id} earned={true} className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#f5c857] tracking-wide">
                    Conquista desbloqueada
                  </div>
                  <div className="text-sm font-bold text-[#fbf0d6] leading-snug whitespace-normal break-words">
                    {ach.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Perimeter: Ergonomic Corner Touch Controls or Quiet Desktop Hint */}
      <div className="flex items-end justify-between gap-3">
        {/* Corner D-Pad (auto-shown < 850px or toggled on, hidden while modal is open) */}
        <div
          className={`${controlsVisible ? 'pointer-events-auto grid' : 'hidden'} grid-cols-3 grid-rows-2 gap-1.5 select-none touch-none`}
          aria-label="Direcional virtual"
        >
          <button
            type="button"
            {...bindDir('up')}
            aria-label="Mover para cima"
            className="col-start-2 row-start-1 w-11 h-11 sm:w-12 sm:h-12 [@media(max-height:480px)]:w-10 [@media(max-height:480px)]:h-10 rounded-xl bg-[#241b16]/90 border-2 border-[#684323] text-[#f5dfb2] font-bold text-base sm:text-lg active:bg-[#eab338] active:text-[#221506] shadow-[0_3px_0_#120c09] cursor-pointer"
          >
            ▲
          </button>
          <button
            type="button"
            {...bindDir('left')}
            aria-label="Mover para esquerda"
            className="col-start-1 row-start-2 w-11 h-11 sm:w-12 sm:h-12 [@media(max-height:480px)]:w-10 [@media(max-height:480px)]:h-10 rounded-xl bg-[#241b16]/90 border-2 border-[#684323] text-[#f5dfb2] font-bold text-base sm:text-lg active:bg-[#eab338] active:text-[#221506] shadow-[0_3px_0_#120c09] cursor-pointer"
          >
            ◀
          </button>
          <button
            type="button"
            {...bindDir('down')}
            aria-label="Mover para baixo"
            className="col-start-2 row-start-2 w-11 h-11 sm:w-12 sm:h-12 [@media(max-height:480px)]:w-10 [@media(max-height:480px)]:h-10 rounded-xl bg-[#241b16]/90 border-2 border-[#684323] text-[#f5dfb2] font-bold text-base sm:text-lg active:bg-[#eab338] active:text-[#221506] shadow-[0_3px_0_#120c09] cursor-pointer"
          >
            ▼
          </button>
          <button
            type="button"
            {...bindDir('right')}
            aria-label="Mover para direita"
            className="col-start-3 row-start-2 w-11 h-11 sm:w-12 sm:h-12 [@media(max-height:480px)]:w-10 [@media(max-height:480px)]:h-10 rounded-xl bg-[#241b16]/90 border-2 border-[#684323] text-[#f5dfb2] font-bold text-base sm:text-lg active:bg-[#eab338] active:text-[#221506] shadow-[0_3px_0_#120c09] cursor-pointer"
          >
            ▶
          </button>
        </div>

        {/* Subtle Desktop Control Hint when virtual controls are off */}
        {!controlsVisible && !modalOpen && (
          <div className="flex-1 hidden md:flex justify-center">
            <div className="px-3.5 py-1.5 rounded-lg bg-[#181210]/76 text-[#cbb082] text-xs tracking-wide">
              WASD / Setas Mover · Clique no mapa para caminhar · E / Espaço Interagir
            </div>
          </div>
        )}

        {/* Corner Golden Interact Button */}
        <div className={controlsVisible ? 'pointer-events-auto' : 'hidden'}>
          <button
            type="button"
            disabled={!nearbyMission}
            onClick={onInteract}
            className={`min-w-[104px] sm:min-w-[118px] h-12 sm:h-14 [@media(max-height:480px)]:h-11 px-4 sm:px-5 rounded-xl border-2 font-bold text-sm sm:text-base transition-transform cursor-pointer touch-none whitespace-nowrap ${
              nearbyMission
                ? 'bg-gradient-to-b from-[#f8cf63] to-[#e4a626] border-[#7b4f1b] text-[#221506] shadow-[0_4px_0_#7b4f1b,0_8px_18px_rgba(0,0,0,0.5)] active:translate-y-0.5'
                : 'bg-[#2a201b]/85 border-[#5c3a21] text-[#8f7a5a] opacity-70 cursor-default'
            }`}
          >
            Interagir
          </button>
        </div>
      </div>
    </div>
  );
};
