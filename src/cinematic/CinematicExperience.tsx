import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { CINEMATIC_SCENES } from './scenesConfig';
import { SceneStagePhase } from './types';
import { VideoScene } from './VideoScene';
import { SceneProgress } from './SceneProgress';
import { SceneNavigation } from './SceneNavigation';
import { Scene01PetalBloomStage } from './scenes/Scene01PetalBloomStage';
import { Scene02UniverseStage } from './scenes/Scene02UniverseStage';
import { Scene03EyesStage } from './scenes/Scene03EyesStage';
import { Scene04MemoryGardenStage } from './scenes/Scene04MemoryGardenStage';
import { Scene05PoetryStage } from './scenes/Scene05PoetryStage';
import { Scene06LoveLetterStage } from './scenes/Scene06LoveLetterStage';
import { Scene07BirthdayFinaleStage } from './scenes/Scene07BirthdayFinaleStage';
import { SceneStoryOverlay } from './scenes/SceneStoryOverlay';
import { fireHeartExplosion, fireRosePetals } from '../utils/confetti';
import { playEnvelopeOpenSound, playSparkleSound } from '../utils/soundEffects';

interface CinematicExperienceProps {
  onStartMusic?: () => void;
  onSwitchClassicMode?: () => void;
}

const NOOP = () => {};
const IDLE_DIM_TIMEOUT_MS = 5000;

export const CinematicExperience: React.FC<CinematicExperienceProps> = ({
  onStartMusic,
  onSwitchClassicMode,
}) => {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);
  const [scenePhase, setScenePhase] = useState<SceneStagePhase>('intro');
  const [replayToken, setReplayToken] = useState(0);
  const [isIdleDimmed, setIsIdleDimmed] = useState(false);

  // Interactive Scene 06 & Scene 07 modal/surprise states shared with 3D stages
  const [isLetterModalOpen, setIsLetterModalOpen] = useState(false);
  const [isFinaleSurpriseRevealed, setIsFinaleSurpriseRevealed] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const activeScene = CINEMATIC_SCENES[activeIndex];

  // Reset transient modal/reveal state when switching scenes
  useEffect(() => {
    setIsLetterModalOpen(false);
    if (activeScene.id !== 'grand-birthday-finale') {
      setIsFinaleSurpriseRevealed(false);
    }
  }, [activeScene.id]);

  // Gently auto-dim chrome after 3.5s of inactivity once inside interactive 3D world
  useEffect(() => {
    if (!hasEntered || scenePhase !== 'interactive' || isLetterModalOpen) {
      setIsIdleDimmed(false);
      return;
    }

    let timeoutId: number | null = null;

    const resetIdleTimer = () => {
      setIsIdleDimmed(false);
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      timeoutId = window.setTimeout(() => {
        setIsIdleDimmed(true);
      }, IDLE_DIM_TIMEOUT_MS);
    };

    resetIdleTimer();

    window.addEventListener('pointermove', resetIdleTimer, { passive: true });
    window.addEventListener('pointerdown', resetIdleTimer, { passive: true });
    window.addEventListener('keydown', resetIdleTimer);
    window.addEventListener('touchstart', resetIdleTimer, { passive: true });
    window.addEventListener('wheel', resetIdleTimer, { passive: true });

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      window.removeEventListener('pointermove', resetIdleTimer);
      window.removeEventListener('pointerdown', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
      window.removeEventListener('touchstart', resetIdleTimer);
      window.removeEventListener('wheel', resetIdleTimer);
    };
  }, [hasEntered, scenePhase, activeIndex, isLetterModalOpen]);

  const handleEnterExperience = () => {
    setHasEntered(true);
    setScenePhase('intro');
    setIsIdleDimmed(false);
    playEnvelopeOpenSound();
    onStartMusic?.();
  };

  const goToSceneIndex = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= CINEMATIC_SCENES.length || nextIdx === activeIndex) {
        return;
      }
      setActiveIndex(nextIdx);
      setScenePhase('intro');
      setIsIdleDimmed(false);
      setVisitedIndices((prev) => (prev.includes(nextIdx) ? prev : [...prev, nextIdx]));
      playSparkleSound();
    },
    [activeIndex]
  );

  const handlePrev = useCallback(() => {
    goToSceneIndex(activeIndex - 1);
  }, [activeIndex, goToSceneIndex]);

  const handleNext = useCallback(() => {
    goToSceneIndex(activeIndex + 1);
  }, [activeIndex, goToSceneIndex]);

  const handleIntroFinished = useCallback(() => {
    setScenePhase('interactive');
  }, []);

  const handleSkipIntro = useCallback(() => {
    setScenePhase('interactive');
    setIsIdleDimmed(false);
    playSparkleSound();
  }, []);

  const handleReplayIntro = useCallback(() => {
    setScenePhase('intro');
    setIsIdleDimmed(false);
    setReplayToken((prev) => prev + 1);
    playSparkleSound();
  }, []);

  const handleReplayJourney = useCallback(() => {
    setActiveIndex(0);
    setScenePhase('intro');
    setIsIdleDimmed(false);
    setReplayToken((prev) => prev + 1);
    playSparkleSound();
  }, []);

  const handleOpenLetter = useCallback(() => {
    setIsLetterModalOpen(true);
    setIsIdleDimmed(false);
    playEnvelopeOpenSound();
  }, []);

  const handleRevealFinaleSurprise = useCallback(() => {
    setIsFinaleSurpriseRevealed(true);
    setIsIdleDimmed(false);
    fireRosePetals();
    fireHeartExplosion();
    playEnvelopeOpenSound();
  }, []);

  // Keyboard arrow navigation once user has entered
  useEffect(() => {
    if (!hasEntered) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasEntered, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement)?.closest('canvas, button, a, input')) {
      touchStartXRef.current = null;
      return;
    }
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || !hasEntered) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 75) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-[#190C20] select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Layer 1 (z-10): Persistent Interactive 3D World Behind Intro Transition */}
      {hasEntered && activeScene.id === 'petal-bloom' && <Scene01PetalBloomStage />}

      {hasEntered && activeScene.id === 'universe-for-aditi' && <Scene02UniverseStage />}

      {hasEntered && activeScene.id === 'beauty-of-her-eyes' && <Scene03EyesStage />}

      {hasEntered && activeScene.id === 'garden-of-memories' && (
        <Scene04MemoryGardenStage isIdleDimmed={isIdleDimmed} />
      )}

      {hasEntered && activeScene.id === 'poetry-and-emotions' && <Scene05PoetryStage />}

      {hasEntered && activeScene.id === 'the-love-letter' && (
        <Scene06LoveLetterStage onOpenLetter={handleOpenLetter} />
      )}

      {hasEntered && activeScene.id === 'grand-birthday-finale' && (
        <Scene07BirthdayFinaleStage
          onRevealSurprise={handleRevealFinaleSurprise}
          isSurpriseRevealed={isFinaleSurpriseRevealed}
        />
      )}

      {/* Layer 2 (z-20): MP4 Intro Scene Transition -> GSAP Dissolve Out to 3D World */}
      {CINEMATIC_SCENES.map((scene, idx) => {
        const isActive = idx === activeIndex;
        const shouldPreload = hasEntered && idx === activeIndex + 1;

        return (
          <VideoScene
            key={scene.id}
            scene={scene}
            isActive={isActive}
            shouldPreload={shouldPreload}
            hasEntered={hasEntered}
            phase={isActive ? scenePhase : 'intro'}
            replayToken={isActive ? replayToken : 0}
            onIntroFinished={isActive ? handleIntroFinished : NOOP}
          />
        );
      })}

      {/* Layer 3 (z-20 / z-50): Minimal Scene Story Overlay */}
      {hasEntered && (
        <SceneStoryOverlay
          scene={activeScene}
          phase={scenePhase}
          isIdleDimmed={isIdleDimmed}
          isLetterModalOpen={isLetterModalOpen}
          onOpenLetter={handleOpenLetter}
          onCloseLetter={() => setIsLetterModalOpen(false)}
          isFinaleSurpriseRevealed={isFinaleSurpriseRevealed}
          onRevealFinaleSurprise={handleRevealFinaleSurprise}
        />
      )}

      {/* Layer 4 (z-40): Top Minimal Constellation Scene Indicator */}
      {hasEntered && (
        <SceneProgress
          scenes={CINEMATIC_SCENES}
          activeIndex={activeIndex}
          visitedIndices={visitedIndices}
          isIdleDimmed={scenePhase === 'interactive' && isIdleDimmed}
          onSelectScene={goToSceneIndex}
          onSwitchClassicMode={onSwitchClassicMode}
        />
      )}

      {/* Layer 5 (z-30): Discreet Bottom Navigation */}
      {hasEntered && (
        <footer className="fixed bottom-4 sm:bottom-6 inset-x-0 z-30 pointer-events-none flex justify-center px-4">
          <SceneNavigation
            activeIndex={activeIndex}
            totalScenes={CINEMATIC_SCENES.length}
            ctaLabel={activeScene.ctaLabel}
            phase={scenePhase}
            isIdleDimmed={isIdleDimmed}
            onPrev={handlePrev}
            onNext={handleNext}
            onSkipIntro={handleSkipIntro}
            onReplayIntro={handleReplayIntro}
            onReplayJourney={handleReplayJourney}
          />
        </footer>
      )}

      {/* Layer 6 (z-50): Deep Plum Luxury Entrance Curtain (unlocks autoplay + audio) */}
      <AnimatePresence>
        {!hasEntered && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#190C20]/96 via-[#48172F]/90 to-[#190C20]/98 backdrop-blur-xl text-[#F9E8EF] p-6 text-center"
          >
            <div className="absolute w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-[#F27BA5]/18 blur-[110px] pointer-events-none" />
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#E7BD83]/12 blur-[90px] pointer-events-none translate-y-12" />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 max-w-lg space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#190C20]/60 border border-[#E7BD83]/45 text-xs font-serif uppercase tracking-[0.25em] text-[#E7BD83]">
                <Sparkles className="w-3.5 h-3.5 text-[#F27BA5]" />
                <span>03 December • For Aditi</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide text-[#F9E8EF] drop-shadow-lg">
                ADITI
              </h1>

              <p className="font-cinzel text-xs sm:text-sm uppercase tracking-[0.35em] text-[#E7BD83]">
                A Universe Made For You
              </p>

              <p className="font-serif italic text-base sm:text-lg text-[#F9E8EF]/90 leading-relaxed max-w-md mx-auto">
                "Seven chapters sculpted out of petals, starlight, poetry, and feelings — created especially by Satyam."
              </p>

              <div className="pt-3 flex flex-col items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEnterExperience}
                  className="px-9 py-4 rounded-full bg-gradient-to-r from-[#48172F] via-[#F27BA5] to-[#E7BD83] text-white font-serif font-bold text-sm tracking-widest uppercase shadow-[0_0_35px_rgba(242,123,165,0.45)] border border-[#E7BD83]/80 flex items-center gap-2.5"
                >
                  <span>Enter Your Surprise</span>
                  <Heart className="w-4 h-4 fill-current" />
                </motion.button>

                {onSwitchClassicMode && (
                  <button
                    onClick={onSwitchClassicMode}
                    className="text-xs font-serif text-[#E7BD83]/85 hover:text-[#F9E8EF] underline underline-offset-4 transition-colors pt-1"
                  >
                    Or explore Classic 3D Interactive Worlds
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
