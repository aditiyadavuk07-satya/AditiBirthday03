import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Eye, EyeOff, Heart, Mail, PartyPopper, Sparkles, X } from 'lucide-react';
import { CinematicSceneConfig, SceneStagePhase } from '../types';
import { POETRY_VERSES } from '../../data/poetry';
import { calculateTimeUntilBirthday, formatTimeDigit } from '../../utils/countdown';
import { playSparkleSound } from '../../utils/soundEffects';

interface SceneStoryOverlayProps {
  scene: CinematicSceneConfig;
  phase: SceneStagePhase;
  isIdleDimmed: boolean;
  isLetterModalOpen: boolean;
  onOpenLetter: () => void;
  onCloseLetter: () => void;
  isFinaleSurpriseRevealed: boolean;
  onRevealFinaleSurprise: () => void;
}

export const SceneStoryOverlay: React.FC<SceneStoryOverlayProps> = ({
  scene,
  phase,
  isIdleDimmed,
  isLetterModalOpen,
  onOpenLetter,
  onCloseLetter,
  isFinaleSurpriseRevealed,
  onRevealFinaleSurprise,
}) => {
  const [showEyesCard, setShowEyesCard] = useState(true);
  const [activePoetryIdx, setActivePoetryIdx] = useState(0);
  const [countdown, setCountdown] = useState(() => calculateTimeUntilBirthday());

  useEffect(() => {
    setShowEyesCard(true);
    setActivePoetryIdx(0);
  }, [scene.id]);

  useEffect(() => {
    if (scene.id !== 'grand-birthday-finale') return;
    setCountdown(calculateTimeUntilBirthday());
    const id = window.setInterval(() => {
      setCountdown(calculateTimeUntilBirthday());
    }, 1000);
    return () => clearInterval(id);
  }, [scene.id]);

  // Keep intro transitions clean and unobstructed; Scene 04 renders its own Memory Garden HUD
  if (phase === 'intro' || scene.id === 'garden-of-memories') {
    return null;
  }

  const idleFadeClass =
    isIdleDimmed && !isLetterModalOpen
      ? 'opacity-45 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-700'
      : 'opacity-100 transition-opacity duration-500';

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-20 sm:bottom-24 z-20 pointer-events-none px-4 flex flex-col items-center ${idleFadeClass}`}
      >
      {/* SCENE 01: THE PETAL BLOOM */}
      {scene.id === 'petal-bloom' && (
        <motion.div
          key="overlay-01"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl text-center space-y-1.5"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#190C20]/70 backdrop-blur-md border border-[#E7BD83]/35 text-[#F9E8EF] text-xs font-serif italic shadow-2xl">
            <Heart className="w-3.5 h-3.5 text-[#F27BA5] fill-current animate-pulse shrink-0" />
            <span>"{scene.quote}"</span>
          </div>
          <div>
            <p className="inline-block px-3.5 py-0.5 rounded-full bg-[#190C20]/60 backdrop-blur-sm border border-[#E7BD83]/20 text-[10px] sm:text-[11px] font-cinzel uppercase tracking-[0.2em] text-[#E7BD83]/90">
              Drag to orbit • Tap the Crystal Heart • 03 December
            </p>
          </div>
        </motion.div>
      )}

      {/* SCENE 02: A UNIVERSE MADE FOR ADITI (Discreet whisper; planets have native click toast) */}
      {scene.id === 'universe-for-aditi' && (
        <motion.div
          key="overlay-02"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl text-center"
        >
          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#190C20]/60 backdrop-blur-md border border-[#E7BD83]/25 text-[11px] sm:text-xs font-serif italic text-[#F9E8EF]/90 shadow-lg">
            <Sparkles className="w-3 h-3 text-[#E7BD83] shrink-0" />
            <span>
              In a cosmos of countless stars, every orbit gently bends around you. • Tap an orbiting jewel
            </span>
          </p>
        </motion.div>
      )}

      {/* SCENE 03: THE BEAUTY OF HER EYES */}
      {scene.id === 'beauty-of-her-eyes' && (
        <motion.div
          key="overlay-03"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-auto max-w-md w-full flex flex-col items-center gap-2"
        >
          <AnimatePresence>
            {showEyesCard && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="w-full bg-[#190C20]/75 backdrop-blur-xl rounded-2xl p-4 border border-[#E7BD83]/35 text-center shadow-2xl text-[#F9E8EF]"
              >
                <p className="font-serif italic text-sm sm:text-base text-[#F9E8EF] leading-relaxed">
                  "Aditi, tumhari aankhon se thoda darr lagta hai mujhe... <br />
                  <span className="text-[#E7BD83] font-semibold">
                    Ek nazar jo dekh loon, toh khud par kabu nahi rehta.
                  </span>
                  "
                </p>
                <p className="text-[11px] font-sans text-[#F9E8EF]/75 mt-1.5">{scene.quote}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => {
              setShowEyesCard((prev) => !prev);
              playSparkleSound();
            }}
            className="px-3.5 py-1 rounded-full bg-[#190C20]/70 hover:bg-[#48172F]/85 text-[#F9E8EF] border border-[#E7BD83]/35 backdrop-blur-md text-[11px] font-serif flex items-center gap-1.5 shadow transition-colors"
          >
            {showEyesCard ? <EyeOff className="w-3 h-3 text-[#E7BD83]" /> : <Eye className="w-3 h-3 text-[#E7BD83]" />}
            <span>{showEyesCard ? 'Hide Words' : 'Read Shayari'}</span>
          </button>
        </motion.div>
      )}

      {/* SCENE 05: POETRY & EMOTIONS */}
      {scene.id === 'poetry-and-emotions' && (
        <motion.div
          key="overlay-05"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-auto max-w-lg w-full flex flex-col items-center gap-2.5"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={POETRY_VERSES[activePoetryIdx].id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="w-full bg-[#190C20]/75 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-[#E7BD83]/35 text-center shadow-2xl text-[#F9E8EF]"
            >
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#E7BD83] mb-1.5">
                <BookOpen className="w-3 h-3" />
                <span>{POETRY_VERSES[activePoetryIdx].theme}</span>
              </div>
              <div className="space-y-1 font-serif text-sm sm:text-base">
                <p className="text-[#F9E8EF]">"{POETRY_VERSES[activePoetryIdx].hindi[0]}"</p>
                <p className="italic text-[#F27BA5] font-semibold">
                  "{POETRY_VERSES[activePoetryIdx].hindi[1]}"
                </p>
              </div>
              <p className="text-[11px] font-serif italic text-[#E7BD83]/85 mt-1.5">
                {POETRY_VERSES[activePoetryIdx].englishEmotion}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-1.5">
            {POETRY_VERSES.map((verse, idx) => (
              <button
                key={verse.id}
                onClick={() => {
                  setActivePoetryIdx(idx);
                  playSparkleSound();
                }}
                className={`px-3.5 py-1 rounded-full text-xs font-serif font-semibold border transition-all ${
                  activePoetryIdx === idx
                    ? 'bg-gradient-to-r from-[#48172F] to-[#F27BA5] text-[#F9E8EF] border-[#E7BD83] shadow-[0_0_16px_rgba(242,123,165,0.45)]'
                    : 'bg-[#190C20]/70 text-[#F9E8EF]/85 border-[#E7BD83]/30 hover:bg-[#48172F]/75'
                }`}
              >
                Verse 0{verse.id}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* SCENE 06: THE LOVE LETTER */}
      {scene.id === 'the-love-letter' && (
        <motion.div
          key="overlay-06"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-auto flex flex-col items-center gap-2 text-center"
        >
          <p className="text-[11px] font-serif italic text-[#F9E8EF]/90 bg-[#190C20]/65 px-3.5 py-1 rounded-full border border-[#E7BD83]/25 backdrop-blur-sm">
            Tap the floating 3D wax-sealed envelope or click below
          </p>

          <button
            onClick={onOpenLetter}
            className="px-6 py-2.5 rounded-full bg-[#190C20]/85 hover:bg-[#48172F] text-[#F9E8EF] font-serif font-semibold text-xs sm:text-sm tracking-wider uppercase border border-[#E7BD83]/70 shadow-2xl hover:scale-105 transition-all flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-[#E7BD83]" />
            <span>Unseal Love Letter From Satyam</span>
          </button>
        </motion.div>
      )}

      {/* SCENE 07: THE GRAND BIRTHDAY FINALE */}
      {scene.id === 'grand-birthday-finale' && (
        <motion.div
          key="overlay-07"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-auto max-w-lg w-full flex flex-col items-center gap-2.5 text-center"
        >
          <div className="w-full bg-[#190C20]/75 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-[#E7BD83]/40 text-[#F9E8EF] shadow-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#48172F]/70 border border-[#E7BD83]/45 text-[10px] font-mono uppercase tracking-[0.25em] text-[#E7BD83]">
              <Sparkles className="w-3 h-3" />
              <span>03 December • Celebrating Aditi</span>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F9E8EF] tracking-wide">
              HAPPY 19TH BIRTHDAY, ADITI ❤️
            </h2>

            {!countdown.isBirthday ? (
              <div className="flex items-center justify-center gap-3 text-xs font-mono text-[#E7BD83]">
                <span>{formatTimeDigit(countdown.days)}d</span>
                <span>:</span>
                <span>{formatTimeDigit(countdown.hours)}h</span>
                <span>:</span>
                <span>{formatTimeDigit(countdown.minutes)}m</span>
                <span>:</span>
                <span>{formatTimeDigit(countdown.seconds)}s</span>
              </div>
            ) : (
              <p className="text-xs sm:text-sm font-serif italic text-[#F27BA5]">
                Happy Birthday! Today the whole universe celebrates you!
              </p>
            )}

            <AnimatePresence>
              {isFinaleSurpriseRevealed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="bg-[#48172F]/60 border border-[#E7BD83]/45 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-serif italic text-[#F9E8EF]"
                >
                  "In a universe full of billions of stars, you will always be my favourite one. Stay radiant forever, Aditi." ❤️🧿
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={onRevealFinaleSurprise}
              className="px-5 py-1.5 rounded-full bg-gradient-to-r from-[#48172F] via-[#F27BA5] to-[#E7BD83] text-white font-serif font-bold text-xs tracking-wider uppercase shadow-[0_0_24px_rgba(242,123,165,0.45)] hover:scale-105 transition-transform inline-flex items-center gap-1.5 border border-[#F9E8EF]/60"
            >
              <PartyPopper className="w-3.5 h-3.5" />
              <span>
                {isFinaleSurpriseRevealed
                  ? 'Shower More Petals & Wishes'
                  : 'Open 3D Gift Surprise 🎁'}
              </span>
            </button>

            <p className="font-serif italic text-[11px] sm:text-xs text-[#E7BD83]/90 pt-1.5 border-t border-[#E7BD83]/20">
              "Some websites are built with code. This one was built with feelings. — Satyam ❤️"
            </p>
          </div>
        </motion.div>
      )}
    </div>

      <AnimatePresence>
        {isLetterModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseLetter}
            className="fixed inset-0 z-50 bg-[#190C20]/82 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full glass-cream-letter rounded-3xl p-6 sm:p-8 text-left max-h-[80vh] overflow-y-auto shadow-2xl border-2 border-[#E7BD83]"
            >
              <button
                onClick={onCloseLetter}
                aria-label="Close letter"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border border-rosePink-200 text-rosePink-700 hover:bg-rosePink-500 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-between border-b border-rosePink-200 pb-2 mb-4 pr-8">
                <span className="text-[11px] font-cinzel uppercase tracking-[0.2em] text-rosePink-700 font-bold">
                  From Satyam's Heart
                </span>
                <span className="text-xs font-serif italic text-mauve-600">03 December</span>
              </div>

              <div className="space-y-3 font-serif text-sm sm:text-base text-mauve-950 leading-relaxed font-light">
                <p className="font-handwritten text-2xl sm:text-3xl text-rosePink-800 font-bold">
                  Dear Aditi,
                </p>
                <p>
                  I don't really know where to begin, because sometimes words feel too small for how special someone is.
                </p>
                <p>
                  There is something effortless about you that turns ordinary moments into memories worth holding onto — your warmth, your smile, and those unforgettable eyes.
                </p>
                <p>
                  On your birthday, I wish you endless happiness, countless reasons to smile, dreams that unfold gently, and a life as radiant as your heart.
                </p>
                <p className="text-rosePink-800 font-bold">
                  Happy Birthday, Aditi. Never stop being who you are.
                </p>
                <p className="text-right font-handwritten text-2xl text-rosePink-800 font-bold pt-2">
                  Always with love,
                  <br />
                  Satyam ❤️
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
