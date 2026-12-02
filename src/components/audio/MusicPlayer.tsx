import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MusicPlayerProps {
  hasStarted: boolean;
  onUserInitiatedPlay?: () => void;
  positionClassName?: string;
}

const TRACK_SRC = '/audio/dilruba.mp3';
const TRACK_TITLE = 'Dilruba';

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  hasStarted,
  onUserInitiatedPlay,
  positionClassName = 'bottom-4 left-4',
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAutoStartedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolumePopup, setShowVolumePopup] = useState(false);

  const attemptPlay = useCallback(() => {
    onUserInitiatedPlay?.();
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = isMuted ? 0 : volume;
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [isMuted, volume, onUserInitiatedPlay]);

  useEffect(() => {
    if (hasStarted && !hasAutoStartedRef.current) {
      hasAutoStartedRef.current = true;
      attemptPlay();
    }
  }, [hasStarted, attemptPlay]);

  useEffect(() => {
    const currentVol = isMuted ? 0 : volume;
    if (audioRef.current) {
      audioRef.current.volume = currentVol;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      attemptPlay();
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={TRACK_SRC}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Floating Music Widget */}
      <div className={`fixed ${positionClassName} z-40 select-none`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative flex items-center"
        >
          <div className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full border border-[#E7BD83]/35 bg-[#190C20]/75 backdrop-blur-xl shadow-2xl">
            {/* Play/Pause Disc Button */}
            <button
              onClick={togglePlay}
              className="relative w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#48172F] to-[#F27BA5] text-[#F9E8EF] border border-[#E7BD83]/45 shadow-[0_0_14px_rgba(242,123,165,0.4)] hover:scale-105 transition-transform"
              aria-label={isPlaying ? 'Pause Dilruba' : 'Play Dilruba'}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>

            {/* Track Info & Visualizer */}
            <div className="flex flex-col cursor-pointer" onClick={togglePlay}>
              <div className="flex items-center gap-1.5">
                <Music className="w-3 h-3 text-[#E7BD83]" />
                <span className="text-[11px] font-serif font-semibold text-[#F9E8EF]">
                  {TRACK_TITLE}
                </span>
                {isPlaying && (
                  <span className="flex items-end gap-0.5 h-2.5 ml-1">
                    <span className="w-0.5 h-full bg-[#F27BA5] animate-[pulse_0.6s_ease-in-out_infinite]" />
                    <span className="w-0.5 h-2/3 bg-[#E7BD83] animate-[pulse_0.9s_ease-in-out_infinite]" />
                    <span className="w-0.5 h-4/5 bg-[#F9E8EF] animate-[pulse_0.75s_ease-in-out_infinite]" />
                  </span>
                )}
              </div>
              <p className="text-[9.5px] text-[#E7BD83]/85 font-sans">
                {isPlaying ? 'Playing for Aditi' : 'Tap to play Dilruba'}
              </p>
            </div>

            {/* Volume Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowVolumePopup(!showVolumePopup)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#E7BD83]/85 hover:text-[#F9E8EF] hover:bg-[#48172F]/60 transition-colors"
                aria-label="Volume settings"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5 text-[#F27BA5]" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>

              {/* Volume Slider Popup */}
              <AnimatePresence>
                {showVolumePopup && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 8 }}
                    className={`absolute ${
                      positionClassName.includes('top-')
                        ? 'top-10 sm:top-auto sm:bottom-10'
                        : 'bottom-10'
                    } left-1/2 -translate-x-1/2 bg-[#190C20]/95 border border-[#E7BD83]/45 rounded-2xl p-3 shadow-2xl backdrop-blur-xl flex flex-col items-center gap-1.5`}
                  >
                    <span className="text-[10px] text-[#E7BD83] font-mono font-bold">
                      {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setVolume(val);
                        if (isMuted && val > 0) setIsMuted(false);
                      }}
                      className="w-20 accent-[#F27BA5] cursor-pointer h-1.5 bg-[#48172F] rounded-lg"
                      aria-label="Volume slider"
                    />
                    <button
                      onClick={toggleMute}
                      className="text-[10px] text-[#E7BD83] underline mt-1"
                    >
                      {isMuted ? 'Unmute' : 'Mute'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};
