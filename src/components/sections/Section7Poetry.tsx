import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sparkles, Heart } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { POETRY_VERSES } from '../../data/poetry';

export const Section7Poetry: React.FC = () => {
  return (
    <section
      id="poetry"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 bg-gradient-to-b from-midnight-950 via-burgundy-950/70 to-midnight-950 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-rose-900/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-20 max-w-4xl w-full mx-auto">
        <SectionHeader
          number="SECTION 07"
          badge="Little Poetry For You 📜"
          title="Verses Written For Aditi"
          subtitle="Shayari born from moments where thoughts naturally turned into poetry."
        />

        <div className="space-y-8 sm:space-y-12">
          {POETRY_VERSES.map((verse, index) => {
            // Card specific styling
            const isCard1 = verse.id === 1;
            const isCard2 = verse.id === 2;
            const isCard3 = verse.id === 3;

            return (
              <motion.div
                key={verse.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="relative group"
              >
                <div
                  className={`relative p-8 sm:p-10 rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-luxury overflow-hidden ${
                    isCard1
                      ? 'bg-gradient-to-br from-burgundy-900/40 via-burgundy-950/80 to-rose-950/30 border-dustyRose-400/30 group-hover:border-dustyRose-400/60'
                      : isCard2
                      ? 'bg-gradient-to-br from-[#241306]/40 via-burgundy-950/80 to-[#1e0714]/40 border-gold-400/35 group-hover:border-gold-400/70'
                      : 'bg-gradient-to-br from-[#1c0410]/50 via-midnight-950/90 to-burgundy-950/60 border-rose-400/30 group-hover:border-rose-400/60'
                  }`}
                >
                  {/* Distinct decorative corner badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-burgundy-950/70 border border-gold-400/20 text-gold-300">
                      {isCard1 && <Moon className="w-3 h-3 text-dustyRose-400" />}
                      {isCard2 && <Sparkles className="w-3 h-3 text-gold-400" />}
                      {isCard3 && <span className="text-xs">🧿</span>}
                      <span>{verse.theme}</span>
                    </span>

                    <span className="font-mono text-xs text-gold-400/60">
                      0{verse.id} / 03
                    </span>
                  </div>

                  {/* Hindi Poetry Lines with Animated Reveal */}
                  <div className="space-y-3 sm:space-y-4 my-4">
                    {verse.hindi.map((line, lineIdx) => (
                      <p
                        key={lineIdx}
                        className={`font-serif text-xl sm:text-2xl md:text-3xl leading-relaxed tracking-wide ${
                          lineIdx === 0
                            ? 'text-cream-50 font-normal'
                            : isCard2
                            ? 'gold-gradient-text font-semibold italic'
                            : isCard1
                            ? 'rose-gradient-text font-semibold italic'
                            : 'text-gold-200 font-semibold italic'
                        }`}
                      >
                        "{line}"
                      </p>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] w-24 my-6 bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

                  {/* English Emotion Interpretation */}
                  <div className="flex items-center justify-between text-xs sm:text-sm font-serif italic text-dustyRose-200/80">
                    <span>{verse.englishEmotion}</span>
                    <Heart className="w-3.5 h-3.5 text-dustyRose-400/60 fill-current ml-2 flex-shrink-0" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
