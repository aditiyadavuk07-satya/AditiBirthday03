import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { Heart, Sparkles } from 'lucide-react';
import { CinematicSceneConfig, SceneStagePhase } from './types';
import { VideoLoader } from './VideoLoader';

interface VideoSceneProps {
  scene: CinematicSceneConfig;
  isActive: boolean;
  shouldPreload: boolean;
  hasEntered: boolean;
  phase: SceneStagePhase;
  replayToken: number;
  onIntroFinished: () => void;
}

/**
 * Plays each scene's MP4 strictly as a cinematic opening transition and dissolves
 * cleanly (opacity 1 -> 0) into the persistent Three.js / R3F 3D interactive world.
 * Releases GPU video memory as soon as interactive phase settles or scene deactivates.
 */
export const VideoScene: React.FC<VideoSceneProps> = ({
  scene,
  isActive,
  shouldPreload,
  hasEntered,
  phase,
  replayToken,
  onIntroFinished,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const completedIntroRef = useRef(false);
  const prevReplayTokenRef = useRef(replayToken);
  const onIntroFinishedRef = useRef(onIntroFinished);
  onIntroFinishedRef.current = onIntroFinished;

  const [isLoading, setIsLoading] = useState(true);
  const [isSeekReady, setIsSeekReady] = useState(scene.clipStart === 0);
  const [hasError, setHasError] = useState(false);

  const clipStart = scene.clipStart;
  const introBlendAt = scene.introBlendAt;
  const playbackRate = scene.playbackRate ?? 1;
  const isShowingIntro = isActive && phase === 'intro';

  // Reset & release video resources cleanly when inactive or after transitioning into 3D interactive mode
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if ((!isActive && !shouldPreload) || (isActive && phase === 'interactive')) {
      const releaseTimer = window.setTimeout(() => {
        video.pause();
        if (!isActive && !shouldPreload && video.getAttribute('src')) {
          video.removeAttribute('src');
          video.load();
        }
      }, isActive ? 1400 : 50);
      return () => clearTimeout(releaseTimer);
    }
  }, [isActive, shouldPreload, phase]);

  // GSAP cinematic entrance & dissolve out when phase switches to interactive 3D world
  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (phase === 'intro') {
        if (containerRef.current) {
          containerRef.current.style.visibility = 'visible';
        }
        gsap.fromTo(
          containerRef.current,
          { opacity: 0, scale: 1.03 },
          { opacity: 1, scale: 1, duration: 0.75, ease: 'power2.out' }
        );
      } else {
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.03,
          duration: 0.75,
          ease: 'power2.out',
          onComplete: () => {
            if (containerRef.current) {
              containerRef.current.style.visibility = 'hidden';
            }
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isActive, phase]);

  // Intro video playback window -> hands off cleanly to interactive 3D scene
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isShowingIntro) {
      if (video && !isShowingIntro) video.pause();
      return;
    }

    let rafId: number | null = null;
    let isCancelled = false;
    const isManualReplay = replayToken !== prevReplayTokenRef.current;
    prevReplayTokenRef.current = replayToken;

    completedIntroRef.current = false;
    setHasError(false);
    setIsSeekReady(clipStart === 0 && !isManualReplay);

    const safePlay = async () => {
      if (isCancelled || !video || !hasEntered || completedIntroRef.current) return;
      video.muted = true;
      video.playbackRate = playbackRate;
      try {
        await video.play();
      } catch {
        // Ignore transient AbortError when switching scenes quickly
      }
    };

    const syncInitialSeekAndPlay = () => {
      if (isCancelled || !video) return;
      video.playbackRate = playbackRate;

      const needsSeek =
        isManualReplay ||
        video.currentTime < clipStart - 0.15 ||
        video.currentTime >= introBlendAt - 0.15;

      if (needsSeek) {
        try {
          video.currentTime = clipStart;
        } catch {
          // Wait for loadedmetadata
        }
        return;
      }

      setIsSeekReady(true);
      setIsLoading(false);
      safePlay();
    };

    const handleLoadedMetadata = () => {
      if (isCancelled) return;
      video.playbackRate = playbackRate;
      if (clipStart > 0 || isManualReplay) {
        video.currentTime = clipStart;
      } else {
        setIsSeekReady(true);
      }
    };

    const handleSeeked = () => {
      if (isCancelled) return;
      if (video.currentTime >= clipStart - 0.15) {
        setIsSeekReady(true);
        setIsLoading(false);
        safePlay();
      }
    };

    const handleCanPlay = () => {
      if (isCancelled) return;
      if (clipStart === 0 || video.currentTime >= clipStart - 0.15) {
        setIsSeekReady(true);
        setIsLoading(false);
        safePlay();
      }
    };

    const monitorIntroBlend = () => {
      if (isCancelled || !video) return;

      if (clipStart > 0 && video.readyState >= 1 && video.currentTime < clipStart - 0.15) {
        video.currentTime = clipStart;
      }

      if (!completedIntroRef.current && video.currentTime >= introBlendAt) {
        completedIntroRef.current = true;
        onIntroFinishedRef.current();
        return;
      }

      rafId = requestAnimationFrame(monitorIntroBlend);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('canplay', handleCanPlay);

    if (video.readyState >= 1) {
      syncInitialSeekAndPlay();
    } else {
      setIsLoading(true);
    }
    rafId = requestAnimationFrame(monitorIntroBlend);

    return () => {
      isCancelled = true;
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('canplay', handleCanPlay);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isShowingIntro, hasEntered, replayToken, clipStart, introBlendAt, playbackRate]);

  if (!isActive && !shouldPreload) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none ${
        isActive ? 'z-20' : '-z-10 opacity-0'
      }`}
      aria-hidden={!isShowingIntro}
    >
      {!hasError ? (
        <video
          ref={videoRef}
          src={isActive || shouldPreload ? scene.videoSrc : undefined}
          preload={isActive ? 'auto' : 'metadata'}
          muted
          playsInline
          autoPlay={isShowingIntro && hasEntered}
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          onWaiting={() => isShowingIntro && setIsLoading(true)}
          onPlaying={() => {
            if (isShowingIntro) {
              setIsLoading(false);
              if (clipStart === 0 || (videoRef.current?.currentTime ?? 0) >= clipStart - 0.15) {
                setIsSeekReady(true);
              }
            }
          }}
          onError={() => {
            if (isShowingIntro) {
              setIsLoading(false);
              setHasError(true);
              // Fallback straight into the 3D scene smoothly
              window.setTimeout(() => onIntroFinishedRef.current(), 1200);
            }
          }}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            isSeekReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#190C20] text-[#F9E8EF] px-6 text-center">
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md p-6 rounded-3xl bg-[#48172F]/40 border border-[#E7BD83]/30 backdrop-blur-md space-y-3"
          >
            <Heart className="w-6 h-6 mx-auto text-[#F27BA5] fill-current animate-pulse" />
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.25em] uppercase text-[#E7BD83]">
              <Sparkles className="w-3 h-3" />
              <span>Chapter {scene.romanNumeral}</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold">{scene.title}</h2>
          </motion.div>
        </div>
      )}

      {/* Subtle Vignette matching Deep Plum tones so dissolve into 3D scene feels seamless */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(25,12,32,0) 48%, rgba(25,12,32,0.52) 100%)',
        }}
      />

      <AnimatePresence>
        {isShowingIntro && (isLoading || !isSeekReady) && !hasError && (
          <VideoLoader sceneNumber={scene.numberStr} sceneTitle={scene.title} />
        )}
      </AnimatePresence>
    </div>
  );
};
