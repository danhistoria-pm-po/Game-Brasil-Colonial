import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ContoDeReisQuiz } from './components/ContoDeReisQuiz';
import { GameHud } from './components/GameHud';
import { ParchmentModals } from './components/ParchmentModals';
import { OfflineIndicator } from './components/PWAInstallButton';
import { TitleOverlay } from './components/TitleOverlay';
import { soundFX } from './game/audio';
import { ALL_MISSIONS_BY_ID, CHAPTERS, computeGlobalProgress, getPointsForErrors } from './game/data';
import { ColonialVillageEngine } from './game/engine';
import { isChapter6Unlocked, QUIZ_BANK } from './game/quizData';
import {
  clearChapterSaveState,
  loadAllChaptersSave,
  loadQuizSaveState,
  loadTeacherMode,
  saveTeacherMode,
  persistChapterSaveState,
  persistQuizSaveState,
  resetQuizAnsweredArchive,
} from './game/storage';
import type {
  AchievementId,
  AllChaptersSave,
  ChapterId,
  Direction,
  GameSaveState,
  MissionId,
  ModalType,
  QuizMedalId,
  QuizSaveState,
  ScreenMode,
} from './game/types';

export function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<ColonialVillageEngine | null>(null);
  const hasMountedChapterRef = useRef(false);

  const [activeChapter, setActiveChapter] = useState<ChapterId>('cap1');
  const [allSaves, setAllSaves] = useState<AllChaptersSave>(() => loadAllChaptersSave());
  const [quizSave, setQuizSave] = useState<QuizSaveState>(() => loadQuizSaveState());
  const [selectedQuizOnTitle, setSelectedQuizOnTitle] = useState<boolean>(false);
  const [screenMode, setScreenMode] = useState<ScreenMode>('TITLE');
  const [modal, setModal] = useState<ModalType>(null);
  const [nearbyMissionId, setNearbyMissionId] = useState<MissionId | null>(null);
  const [muted, setMuted] = useState<boolean>(() => soundFX.isMuted());
  const [teacherMode, setTeacherMode] = useState<boolean>(() => loadTeacherMode());
  const [toasts, setToasts] = useState<AchievementId[]>([]);
  const [showTouchControls, setShowTouchControls] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 850 || window.matchMedia('(pointer: coarse)').matches;
  });

  const activeSave = allSaves[activeChapter];
  const quizSaveRef = useRef<QuizSaveState>(quizSave);
  quizSaveRef.current = quizSave;

  // Automatically enable virtual controls when crossing below 850px (supports browser mobile simulators too)
  useEffect(() => {
    let wasNarrow = window.innerWidth < 850;
    const onResize = () => {
      const isNarrow = window.innerWidth < 850;
      if (isNarrow !== wasNarrow) {
        wasNarrow = isNarrow;
        if (isNarrow) {
          setShowTouchControls(true);
        } else if (!window.matchMedia('(pointer: coarse)').matches) {
          setShowTouchControls(false);
        }
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Refs for stable callbacks inside isolated 60fps engine
  const activeChapterRef = useRef<ChapterId>(activeChapter);
  activeChapterRef.current = activeChapter;
  const allSavesRef = useRef<AllChaptersSave>(allSaves);
  allSavesRef.current = allSaves;

  const pushAchievementToasts = useCallback((ids: AchievementId[]) => {
    if (ids.length === 0) return;
    soundFX.playAchievement();
    setToasts((prev) => [...prev, ...ids]);
    ids.forEach((id) => {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item !== id));
      }, 3800);
    });
  }, []);

  // Mount isolated 60fps Canvas engine once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const initialChapter = activeChapterRef.current;
    const initialSave = allSavesRef.current[initialChapter];

    const engine = new ColonialVillageEngine(
      canvas,
      initialChapter,
      initialSave.playerX,
      initialSave.playerY,
      initialSave.completedMissions,
      {
        onNearbyChange: (id) => {
          setNearbyMissionId(id);
        },
        onInteractRequest: (missionId) => {
          soundFX.playNpcGreet();
          setModal({ kind: 'dialogue', missionId });
        },
        onPositionRest: (x, y) => {
          const chap = activeChapterRef.current;
          setAllSaves((prev) => {
            const chapSave = prev[chap];
            if (chapSave.playerX === x && chapSave.playerY === y) return prev;
            const nextChapSave: GameSaveState = { ...chapSave, playerX: x, playerY: y };
            persistChapterSaveState(chap, nextChapSave);
            return { ...prev, [chap]: nextChapSave };
          });
        },
      }
    );

    engineRef.current = engine;
    engine.start();

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // Switch live 2D Canvas world whenever activeChapter changes (including live preview on Title Screen!)
  useEffect(() => {
    if (!hasMountedChapterRef.current) {
      hasMountedChapterRef.current = true;
      return;
    }
    const save = allSavesRef.current[activeChapter];
    setToasts([]);
    engineRef.current?.setChapter(
      activeChapter,
      save.playerX,
      save.playerY,
      save.completedMissions
    );
  }, [activeChapter]);

  // Sync React shell state into isolated engine without restarting RAF loop
  useEffect(() => {
    engineRef.current?.setScreenMode(screenMode);
  }, [screenMode]);

  useEffect(() => {
    engineRef.current?.setModalOpen(modal !== null);
  }, [modal]);

  useEffect(() => {
    engineRef.current?.setCompletedMissions(activeSave.completedMissions);
  }, [activeSave.completedMissions]);

  // Global Esc shortcut for modal close / pause toggle
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (modal !== null) {
        soundFX.playClick();
        setModal(null);
      } else if (screenMode === 'PLAYING') {
        soundFX.playClick();
        setModal({ kind: 'pause' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, screenMode]);

  const handleSelectChapter = useCallback((chapter: ChapterId) => {
    soundFX.playClick();
    setSelectedQuizOnTitle(false);
    setActiveChapter(chapter);
  }, []);

  const handleToggleTeacherMode = useCallback(() => {
    soundFX.playClick();
    setTeacherMode((prev) => {
      const next = !prev;
      saveTeacherMode(next);
      if (!next) setSelectedQuizOnTitle(false);
      return next;
    });
  }, []);

  const handleSelectQuiz = useCallback(() => {
    const unlocked = isChapter6Unlocked(computeGlobalProgress(allSavesRef.current), loadTeacherMode());
    if (!unlocked) return;
    soundFX.playClick();
    setSelectedQuizOnTitle(true);
  }, []);

  const handleStartGame = useCallback(() => {
    soundFX.playParchment();
    setModal(null);
    setScreenMode('PLAYING');
  }, []);

  const handleStartChapter = useCallback((chapter: ChapterId) => {
    soundFX.playParchment();
    setSelectedQuizOnTitle(false);
    setActiveChapter(chapter);
    setModal(null);
    setScreenMode('PLAYING');
  }, []);

  const handleStartQuiz = useCallback(() => {
    const unlocked = isChapter6Unlocked(computeGlobalProgress(allSavesRef.current), loadTeacherMode());
    if (!unlocked) return;
    soundFX.playParchment();
    setSelectedQuizOnTitle(true);
    setModal(null);
    setScreenMode('QUIZ');
  }, []);

  const handleRecordQuizAnswer = useCallback(
    (questionId: string, guaranteedPrize: number, wonAllTen: boolean): QuizMedalId[] => {
      const current = quizSaveRef.current;
      const quizAnsweredIds = current.quizAnsweredIds.includes(questionId)
        ? current.quizAnsweredIds
        : [...current.quizAnsweredIds, questionId];
      const quizBestPrize = Math.max(current.quizBestPrize, guaranteedPrize);

      const newlyUnlocked: QuizMedalId[] = [];
      const medals = [...current.medals];
      const grant = (id: QuizMedalId) => {
        if (!medals.includes(id)) {
          medals.push(id);
          newlyUnlocked.push(id);
        }
      };

      if (wonAllTen) grant('vencedor_conto_reis');
      if (quizAnsweredIds.length >= QUIZ_BANK.length) grant('estudioso_acervo');

      const next: QuizSaveState = {
        quizAnsweredIds,
        quizBestPrize,
        medals,
      };
      quizSaveRef.current = next;
      setQuizSave(next);
      persistQuizSaveState(next);
      return newlyUnlocked;
    },
    []
  );

  const handleRecordQuizFinalPrize = useCallback((finalPrize: number) => {
    const current = quizSaveRef.current;
    if (finalPrize <= current.quizBestPrize) return;
    const next: QuizSaveState = {
      ...current,
      quizBestPrize: finalPrize,
    };
    quizSaveRef.current = next;
    setQuizSave(next);
    persistQuizSaveState(next);
  }, []);

  const handleResetQuizArchive = useCallback(() => {
    const next = resetQuizAnsweredArchive(quizSaveRef.current);
    quizSaveRef.current = next;
    setQuizSave(next);
  }, []);

  const handleReturnTitle = useCallback(() => {
    soundFX.playClick();
    setModal(null);
    setScreenMode('TITLE');
  }, []);

  const handleToggleMute = useCallback(() => {
    const nextMuted = soundFX.toggleMute();
    setMuted(nextMuted);
  }, []);

  const handleOpenNotebook = useCallback(
    (tab: 'conceitos' | 'documentos' = 'conceitos', chapter?: ChapterId) => {
      soundFX.playParchment();
      setModal({ kind: 'notebook', tab, chapter: chapter ?? activeChapterRef.current });
    },
    []
  );

  const handleOpenMedals = useCallback(
    (fromNotebook?: { tab: 'conceitos' | 'documentos'; chapter: ChapterId }) => {
      soundFX.playParchment();
      setModal({ kind: 'medals', fromNotebook });
    },
    []
  );

  const handleOpenHowTo = useCallback(() => {
    soundFX.playParchment();
    setModal({ kind: 'howto' });
  }, []);

  const handleOpenSupport = useCallback(() => {
    soundFX.playParchment();
    setModal({ kind: 'support' });
  }, []);

  const handleOpenCompletion = useCallback((chapter?: ChapterId) => {
    soundFX.playChapterVictory();
    setModal({ kind: 'completion', chapter: chapter ?? activeChapterRef.current });
  }, []);

  const handleOpenDialogue = useCallback((missionId: MissionId) => {
    soundFX.playNpcGreet();
    setModal({ kind: 'dialogue', missionId });
  }, []);

  const handleOpenChallenge = useCallback((missionId: MissionId) => {
    soundFX.playParchment();
    setModal({ kind: 'challenge', missionId });
  }, []);

  const handleCloseModal = useCallback(() => {
    soundFX.playClick();
    setModal(null);
  }, []);

  const handleCompleteMission = useCallback(
    (missionId: MissionId, wrongAttempts: number): { earnedPoints: number; allCompleted: boolean } => {
      const mission = ALL_MISSIONS_BY_ID[missionId];
      const chap = mission.chapter;
      const chapCfg = CHAPTERS[chap];
      const current = allSavesRef.current[chap];

      const earnedPoints = getPointsForErrors(wrongAttempts);
      const firstTry = wrongAttempts === 0;
      const alreadyDone = current.completedMissions.includes(missionId);

      const completedMissions = alreadyDone
        ? current.completedMissions
        : [...current.completedMissions, missionId];
      const collectedDocs = current.collectedDocs.includes(missionId)
        ? current.collectedDocs
        : [...current.collectedDocs, missionId];
      const firstTryWins =
        firstTry && !current.firstTryWins.includes(missionId)
          ? [...current.firstTryWins, missionId]
          : current.firstTryWins;
      const missionScores: Partial<Record<MissionId, number>> = alreadyDone
        ? current.missionScores
        : { ...current.missionScores, [missionId]: earnedPoints };
      const score = alreadyDone ? current.score : current.score + earnedPoints;

      const newlyUnlocked: AchievementId[] = [];
      const nextAchievements = [...current.achievements];
      const grant = (id: AchievementId) => {
        if (!nextAchievements.includes(id)) {
          nextAchievements.push(id);
          newlyUnlocked.push(id);
        }
      };

      const totalMissions = chapCfg.missions.length;
      if (chap === 'cap1') {
        if (completedMissions.length >= 1) grant('explorador');
        if (firstTry) grant('olhar_critico');
        if (collectedDocs.length >= totalMissions) grant('historiador');
        if (completedMissions.length >= totalMissions) grant('mestre_colonial');
      } else if (chap === 'cap2') {
        if (completedMissions.length >= 1) grant('desbravador_fronteiras');
        if (firstTry) grant('cronista_recife_sertao');
        if (collectedDocs.length >= totalMissions) grant('arquivista_missoes');
        if (completedMissions.length >= totalMissions) grant('mestre_uti_possidetis');
      } else if (chap === 'cap3') {
        if (completedMissions.length >= 1) grant('desbravador_minas');
        if (firstTry) grant('olhar_critico_gerais');
        if (collectedDocs.length >= totalMissions) grant('arquivista_xviii');
        if (completedMissions.length >= totalMissions) grant('mestre_ouro_revoltas');
      } else if (chap === 'cap4') {
        if (completedMissions.length >= 1) grant('cronista_revoltas');
        if (firstTry) grant('voz_nativista');
        if (collectedDocs.length >= totalMissions) grant('arquivista_liberdade');
        if (completedMissions.length >= totalMissions) grant('guardiao_emancipacao');
      } else {
        if (completedMissions.length >= 1) grant('cronista_corte');
        if (firstTry) grant('olhar_constitucional');
        if (collectedDocs.length >= totalMissions) grant('arquivista_1822');
        if (completedMissions.length >= totalMissions) grant('artifice_independencia');
      }

      const nextState: GameSaveState = {
        ...current,
        score,
        completedMissions,
        collectedDocs,
        firstTryWins,
        missionScores,
        achievements: nextAchievements,
      };

      setAllSaves((prev) => ({ ...prev, [chap]: nextState }));
      persistChapterSaveState(chap, nextState);

      const allCompleted = completedMissions.length === totalMissions;
      if (allCompleted) {
        soundFX.playChapterVictory();
      } else {
        soundFX.playCorrectAnswer();
      }

      engineRef.current?.celebrateMission(missionId, earnedPoints);

      if (newlyUnlocked.length > 0) {
        window.setTimeout(() => pushAchievementToasts(newlyUnlocked), 260);
      }

      return { earnedPoints, allCompleted };
    },
    [pushAchievementToasts]
  );

  const handleWrongAnswer = useCallback(() => {
    soundFX.playWrongAnswer();
  }, []);

  const handleResetChapter = useCallback((chapter: ChapterId) => {
    soundFX.playClick();
    const fresh = clearChapterSaveState(chapter);
    setAllSaves((prev) => ({ ...prev, [chapter]: fresh }));
    setToasts([]);
    if (chapter === activeChapterRef.current) {
      engineRef.current?.teleportPlayer(fresh.playerX, fresh.playerY);
    }
  }, []);

  const handleTouchDir = useCallback((dir: Direction | null) => {
    engineRef.current?.setTouchDirection(dir);
  }, []);

  const handleInteractButton = useCallback(() => {
    engineRef.current?.triggerNearbyInteract();
  }, []);

  return (
    <div className="relative w-full h-dvh overflow-hidden bg-[#181210]">
      {/* Isolated Full-Viewport 60fps Canvas Container */}
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          className="block w-full h-full touch-none"
          aria-label={
            activeChapter === 'cap1'
              ? 'Mapa 2D interativo da vila colonial do século XVII'
              : activeChapter === 'cap2'
                ? 'Mapa 2D interativo da expansão, invasões e fronteiras da América Portuguesa (1580–1750)'
                : activeChapter === 'cap3'
                  ? 'Mapa 2D interativo do arraial minerador das Minas Gerais do século XVIII'
                  : activeChapter === 'cap4'
                    ? 'Mapa 2D interativo das praças e oficinas das revoltas nativistas e emancipacionistas (1684–1798)'
                    : 'Mapa 2D interativo do Rio de Janeiro sede da Corte Portuguesa (1808–1822)'
          }
        />
      </div>

      {/* Title Screen Overlay over Live Panning Colonial World */}
      {screenMode === 'TITLE' && (
        <TitleOverlay
          activeChapter={activeChapter}
          allSaves={allSaves}
          quizSave={quizSave}
          selectedQuiz={selectedQuizOnTitle}
          teacherMode={teacherMode}
          onToggleTeacherMode={handleToggleTeacherMode}
          muted={muted}
          onSelectChapter={handleSelectChapter}
          onSelectQuiz={handleSelectQuiz}
          onStart={handleStartGame}
          onStartQuiz={handleStartQuiz}
          onOpenNotebook={() => handleOpenNotebook('conceitos', activeChapter)}
          onOpenMedals={() => handleOpenMedals()}
          onOpenHowTo={handleOpenHowTo}
          onOpenSupport={handleOpenSupport}
          onToggleMute={handleToggleMute}
        />
      )}

      {/* Chapter 6 — Desafio do Conto de Réis Quiz Arena */}
      {screenMode === 'QUIZ' && (
        <ContoDeReisQuiz
          quizSave={quizSave}
          muted={muted}
          onToggleMute={handleToggleMute}
          onRecordAnswer={handleRecordQuizAnswer}
          onRecordFinalPrize={handleRecordQuizFinalPrize}
          onResetArchive={handleResetQuizArchive}
          onReturnTitle={handleReturnTitle}
        />
      )}

      {/* Low-Occlusion Perimeter HUD during Active Exploration */}
      {screenMode === 'PLAYING' && (
        <GameHud
          chapter={activeChapter}
          saveState={activeSave}
          nearbyMissionId={nearbyMissionId}
          muted={muted}
          showTouchControls={showTouchControls}
          modalOpen={modal !== null}
          toasts={toasts}
          onPause={() => {
            soundFX.playClick();
            setModal({ kind: 'pause' });
          }}
          onOpenNotebook={() => handleOpenNotebook('conceitos', activeChapter)}
          onOpenCompletion={() => handleOpenCompletion(activeChapter)}
          onToggleMute={handleToggleMute}
          onToggleTouchControls={() => {
            soundFX.playClick();
            setShowTouchControls((prev) => !prev);
          }}
          onInteract={handleInteractButton}
          onTouchDir={handleTouchDir}
        />
      )}

      {/* Parchment Modals Layer */}
      <ParchmentModals
        modal={modal}
        activeChapter={activeChapter}
        allSaves={allSaves}
        quizSave={quizSave}
        muted={muted}
        onClose={handleCloseModal}
        onOpenChallenge={handleOpenChallenge}
        onOpenDialogue={handleOpenDialogue}
        onOpenNotebook={handleOpenNotebook}
        onOpenMedals={handleOpenMedals}
        onOpenCompletion={handleOpenCompletion}
        onOpenHowTo={handleOpenHowTo}
        onOpenSupport={handleOpenSupport}
        onCompleteMission={handleCompleteMission}
        onWrongAnswer={handleWrongAnswer}
        onResetChapter={handleResetChapter}
        onStartChapter={handleStartChapter}
        onStartQuiz={handleStartQuiz}
        onReturnTitle={handleReturnTitle}
        onToggleMute={handleToggleMute}
      />

      <OfflineIndicator />
    </div>
  );
}

export default App;
