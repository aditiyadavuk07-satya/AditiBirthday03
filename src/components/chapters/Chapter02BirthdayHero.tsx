import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, PartyPopper, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { calculateTimeUntilBirthday, formatTimeDigit } from '../../utils/countdown';
import { CountdownTime } from '../../types';
import { fireRosePetals, fireHeartExplosion } from '../../utils/confetti';
import { playSparkleSound } from '../../utils/soundEffects';

interface Chapter02Props {
  onUnlockNext: () => void;
}

export const Chapter02BirthdayHero: React.FC<Chapter02Props> = ({ onUnlockNext }) => {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>(calculateTimeUntilBirthday());
  const [hasCelebrated, setHasCelebrated] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const updated = calculateTimeUntilBirthday();
      setTimeLeft(updated);
      if (updated.isBirthday && !hasCelebrated) {
        setHasCelebrated(true);
        fireRosePetals();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [hasCelebrated]);

  const handleCelebrateManual = () => {
    playSparkleSound();
    fireRosePetals();
    fireHeartExplosion();
  };

  const handleContinue = () => {
    playSparkleSound();
    onUnlockNext();
  };

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Background radial blush halos */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[700px] h-[500px] md:h-[700px] bg-rosePink-200/40 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-20 max-w-3xl w-full text-center flex flex-col items-center">
        {/* Date Display Pill: 03 DECEMBER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-rosePink-300 bg-white/80 backdrop-blur-md shadow-sm mb-6"
        >
          <Calendar className="w-4 h-4 text-rosePink-600" />
          <span className="font-cinzel text-sm sm:text-base tracking-[0.25em] uppercase text-rosePink-800 font-bold">
            03 DECEMBER
          </span>
          <span className="w-2 h-2 rounded-full bg-rosePink-500 animate-ping" />
        </motion.div>

        {/* Main Heading: "HAPPY BIRTHDAY, ADITI" */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mb-4"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight text-mauve-950 leading-[1.1]">
            HAPPY BIRTHDAY, <br />
            <span className="rose-gradient-title font-serif italic tracking-wide">
              ADITI
            </span>
          </h1>

          <div className="h-[2px] w-32 sm:w-48 mx-auto mt-4 bg-gradient-to-r from-transparent via-rosePink-400 to-transparent" />
        </motion.div>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-base sm:text-xl text-rosePink-900/90 font-serif italic max-w-xl mx-auto px-4 leading-relaxed font-light mb-8"
        >
          "The world became a little more beautiful on December 3rd, 2007."
        </motion.p>

        {/* Asia/Kolkata Birthday Countdown or Celebration Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="w-full max-w-xl mb-8"
        >
          {timeLeft.isBirthday ? (
            /* Celebration State on & after December 3 */
            <div className="glass-pink-glow p-6 sm:p-8 rounded-3xl text-center relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rosePink-500 text-white text-xs font-serif uppercase tracking-widest mb-3 shadow-sm">
                <PartyPopper className="w-4 h-4" />
                <span>Today Is Your Special Day!</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-mauve-950 font-bold mb-2">
                Celebration is Live! 🎉
              </h2>
              <p className="text-xs sm:text-sm text-rosePink-800 font-serif italic max-w-md mx-auto mb-5">
                Today the universe celebrates someone truly precious. May all your dreams unfold beautifully, Aditi.
              </p>
              <button
                onClick={handleCelebrateManual}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs tracking-widest uppercase hover:scale-105 transition-transform shadow-glow-pink"
              >
                Shower Birthday Petals 🌸
              </button>
            </div>
          ) : (
            /* Countdown State before December 3 */
            <div className="glass-pink-card p-6 rounded-3xl">
              <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-rosePink-700 font-serif mb-5">
                <Clock className="w-3.5 h-3.5 text-rosePink-500" />
                <span>Counting Down to 03 December (IST)</span>
              </div>

              {/* 4 Digit Boxes */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
                {[
                  { label: 'Days', val: timeLeft.days },
                  { label: 'Hours', val: timeLeft.hours },
                  { label: 'Minutes', val: timeLeft.minutes },
                  { label: 'Seconds', val: timeLeft.seconds },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center p-2.5 sm:p-3.5 rounded-2xl bg-white/90 border border-rosePink-200/70 shadow-sm"
                  >
                    <span className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-rosePink-700 tracking-tight">
                      {formatTimeDigit(item.val)}
                    </span>
                    <span className="text-[10px] font-sans uppercase tracking-wider text-mauve-600 mt-1">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-center">
                <button
                  onClick={handleCelebrateManual}
                  className="inline-flex items-center gap-1.5 text-xs text-rosePink-600 hover:text-rosePink-800 font-serif italic py-1 px-3 rounded-full hover:bg-rosePink-50 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
                  <span>Send early love</span>
                  <Heart className="w-3.5 h-3.5 text-rosePink-500 fill-current" />
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Interaction Gate to Chapter 03 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col items-center gap-3"
        >
          <p className="text-sm sm:text-base font-serif italic text-mauve-800">
            "READY TO EXPLORE YOUR LITTLE WORLD?"
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleContinue}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-sm tracking-widest uppercase shadow-glow-pink hover:shadow-lg transition-all flex items-center gap-2"
          >
            <span>CONTINUE ♡</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};
