import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Clock, Heart, PartyPopper } from 'lucide-react';
import { calculateTimeUntilBirthday, formatTimeDigit } from '../../utils/countdown';
import { CountdownTime } from '../../types';
import { fireRosePetals, fireHeartExplosion } from '../../utils/confetti';
import { playSparkleSound } from '../../utils/soundEffects';

export const Section2HeroCountdown: React.FC = () => {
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

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-20 overflow-hidden bg-gradient-to-b from-midnight-950 via-burgundy-950 to-midnight-950"
    >
      {/* Cinematic Radial Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] md:w-[850px] h-[550px] md:h-[850px] bg-gradient-to-tr from-burgundy-600/15 via-rose-500/10 to-gold-400/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Decorative Gold Filigrees */}
      <div className="absolute top-12 left-6 md:left-16 opacity-30 pointer-events-none hidden sm:block">
        <span className="font-serif text-gold-300 text-6xl">✦</span>
      </div>
      <div className="absolute bottom-16 right-6 md:right-16 opacity-30 pointer-events-none hidden sm:block">
        <span className="font-serif text-dustyRose-300 text-6xl">✦</span>
      </div>

      <div className="relative z-20 max-w-4xl w-full text-center flex flex-col items-center">
        {/* Date Display Pill: 03 DECEMBER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-gold-400/40 bg-burgundy-900/50 backdrop-blur-xl shadow-glow-gold mb-6"
        >
          <Calendar className="w-4 h-4 text-gold-400" />
          <span className="font-cinzel text-sm sm:text-base tracking-[0.3em] uppercase text-gold-200 font-semibold">
            03 DECEMBER
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-dustyRose-400 animate-ping" />
        </motion.div>

        {/* Main Heading: "HAPPY BIRTHDAY, ADITI" */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 }}
          className="relative mb-6"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-cream-50 leading-[1.1] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
            HAPPY BIRTHDAY, <br />
            <span className="gold-rose-text font-serif italic tracking-wide">
              ADITI
            </span>
          </h1>

          {/* Golden Subline glow */}
          <div className="h-[2px] w-36 sm:w-56 mx-auto mt-6 bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="text-lg sm:text-2xl md:text-2xl text-dustyRose-200/90 font-serif italic max-w-2xl px-4 leading-relaxed font-light mb-12"
        >
          "Some people make the world beautiful just by being in it. <br className="hidden sm:inline" />
          You are one of them."
        </motion.p>

        {/* Live Asia/Kolkata Birthday Countdown or Celebration Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="w-full max-w-2xl"
        >
          {timeLeft.isBirthday ? (
            /* Celebration State on & after December 3 */
            <div className="glass-panel-glow p-8 rounded-3xl border border-gold-400/50 shadow-luxury text-center relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-400/20 text-gold-200 text-xs font-serif uppercase tracking-widest mb-4">
                <PartyPopper className="w-4 h-4 text-gold-400" />
                <span>It's Your Special Day!</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif text-cream-50 mb-3">
                Celebration is Live! 🎉
              </h2>
              <p className="text-sm sm:text-base text-dustyRose-200 font-serif italic max-w-md mx-auto mb-6">
                Today the universe celebrates the arrival of someone truly precious. May all your dreams come true, Aditi.
              </p>
              <button
                onClick={handleCelebrateManual}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gold-400 to-dustyRose-400 text-burgundy-950 font-serif font-bold text-xs tracking-widest uppercase hover:scale-105 transition-transform shadow-glow-gold"
              >
                Send Birthday Petals 🌸
              </button>
            </div>
          ) : (
            /* Countdown State before December 3 */
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-gold-400/25 shadow-luxury">
              <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-300 font-serif mb-6">
                <Clock className="w-3.5 h-3.5 text-gold-400" />
                <span>Counting Down to 03 December (IST)</span>
              </div>

              {/* 4 Digit Boxes */}
              <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto">
                {[
                  { label: 'Days', val: timeLeft.days },
                  { label: 'Hours', val: timeLeft.hours },
                  { label: 'Minutes', val: timeLeft.minutes },
                  { label: 'Seconds', val: timeLeft.seconds },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-burgundy-950/70 border border-gold-400/20 shadow-inner"
                  >
                    <span className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-cream-50 tracking-tight">
                      {formatTimeDigit(item.val)}
                    </span>
                    <span className="text-[10px] sm:text-xs font-sans uppercase tracking-wider text-dustyRose-300/80 mt-1">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  onClick={handleCelebrateManual}
                  className="inline-flex items-center gap-2 text-xs text-gold-300 hover:text-gold-200 font-serif italic transition-colors py-1 px-3 rounded-full hover:bg-gold-400/10 border border-gold-400/20"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>Send early birthday love</span>
                  <Heart className="w-3.5 h-3.5 text-rose-400 fill-current" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
