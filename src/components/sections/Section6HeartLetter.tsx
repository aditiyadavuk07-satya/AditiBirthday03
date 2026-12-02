import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, Heart } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSparkleSound } from '../../utils/soundEffects';

export const Section6HeartLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    setIsOpen(true);
    playSparkleSound();
  };

  const letterParagraphs = [
    "Dear Aditi,",
    "I don't really know where to begin because sometimes words are simply not enough to describe how special someone is.",
    "But today, I want to tell you something.",
    "There is something about you that makes ordinary moments feel extraordinary. Your smile, your presence, and especially your eyes... I don't know how you do it, but one glance from you is enough to make me forget everything else.",
    "Sometimes I wonder how someone can become so special without even realizing it.",
    "I may not always find the perfect words to express what I feel, but I hope you always know that you are someone incredibly special.",
    "On your birthday, I wish you endless happiness, countless reasons to smile, dreams that come true, and a life as beautiful as your heart.",
    "Never stop being the person you are.",
    "Happy Birthday, Aditi.",
    "With love,\nSatyam ❤️"
  ];

  return (
    <section
      id="letter"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 bg-gradient-to-b from-midnight-950 via-[#1b0612] to-midnight-950 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-950/25 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-20 max-w-4xl w-full mx-auto flex flex-col items-center">
        <SectionHeader
          number="SECTION 06"
          badge="A Letter From My Heart 💌"
          title="Something I've Always Wanted to Tell You..."
          subtitle="A personal handwritten letter written straight from feelings that words struggle to capture."
        />

        {/* Interactive Envelope / Letter Trigger */}
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
              className="w-full max-w-lg text-center"
            >
              {/* Sealed Letter Preview Card */}
              <div
                onClick={handleOpenLetter}
                className="group cursor-pointer glass-panel p-8 sm:p-12 rounded-3xl border border-gold-400/35 shadow-luxury hover:border-gold-400/70 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-burgundy-900/40 via-transparent to-gold-400/10 pointer-events-none" />

                <div className="w-16 h-16 rounded-full wax-seal flex items-center justify-center mx-auto mb-6 shadow-glow-rose group-hover:scale-110 transition-transform">
                  <Mail className="w-7 h-7 text-gold-300" />
                </div>

                <span className="text-xs uppercase tracking-[0.25em] text-gold-300 font-mono">
                  Personal & Confidential
                </span>

                <h3 className="text-2xl sm:text-3xl font-serif text-cream-50 font-bold mt-2 mb-3">
                  A Letter for Aditi
                </h3>

                <p className="text-sm text-dustyRose-200/80 font-serif italic max-w-xs mx-auto mb-8">
                  Folded with quiet thoughts, waiting for your touch to reveal what is inside.
                </p>

                <button
                  type="button"
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-gold-400 to-dustyRose-400 text-burgundy-950 font-serif font-bold text-xs tracking-widest uppercase shadow-glow-gold group-hover:scale-105 transition-transform inline-flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>READ MY LETTER</span>
                  <Heart className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full max-w-2xl parchment-card rounded-2xl p-6 sm:p-12 shadow-2xl relative overflow-hidden"
            >
              {/* Vintage Parchment Ornaments */}
              <div className="absolute top-4 left-4 text-gold-700/30 text-xs">✦</div>
              <div className="absolute top-4 right-4 text-gold-700/30 text-xs">✦</div>
              <div className="absolute bottom-4 left-4 text-gold-700/30 text-xs">✦</div>
              <div className="absolute bottom-4 right-4 text-gold-700/30 text-xs">✦</div>
              <div className="absolute inset-4 border border-burgundy-950/15 rounded-xl pointer-events-none" />

              {/* Letter Header */}
              <div className="flex items-center justify-between border-b border-burgundy-900/20 pb-4 mb-6">
                <div>
                  <span className="text-[11px] font-cinzel uppercase tracking-[0.2em] text-burgundy-900/60 block">
                    Special Birthday Edition
                  </span>
                  <span className="font-serif italic text-xs text-burgundy-900/80">
                    3 December 2026
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full wax-seal flex items-center justify-center shadow-md">
                  <Heart className="w-4 h-4 text-gold-300 fill-current" />
                </div>
              </div>

              {/* Progressively Animated Handwritten Paragraphs */}
              <div className="space-y-4 font-handwritten text-xl sm:text-2xl text-burgundy-950 leading-relaxed font-semibold">
                {letterParagraphs.map((para, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: idx * 0.18 }}
                  >
                    {idx === 0 ? (
                      <p className="text-3xl sm:text-4xl text-burgundy-900 font-bold mb-2">
                        {para}
                      </p>
                    ) : idx === letterParagraphs.length - 1 ? (
                      <div className="pt-4 mt-6 border-t border-burgundy-900/15 flex flex-col items-end">
                        <p className="text-right text-2xl sm:text-3xl text-burgundy-900 font-bold whitespace-pre-line">
                          {para}
                        </p>
                      </div>
                    ) : (
                      <p className="tracking-wide">
                        {para}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Bottom letter stamp */}
              <div className="mt-8 pt-4 flex items-center justify-between text-[11px] font-serif text-burgundy-900/60 italic border-t border-burgundy-900/10">
                <span>Preserved forever in code & emotion</span>
                <span>Satyam for Aditi</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
