import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Moon, Flame } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { UNIVERSE_HIGHLIGHTS } from '../../data/universeMoments';

export const Section3LittleUniverse: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-gold-400" />;
      case 'Heart':
        return <Heart className="w-5 h-5 text-dustyRose-400 fill-current" />;
      case 'Moon':
        return <Moon className="w-5 h-5 text-gold-300" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-rose-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-gold-400" />;
    }
  };

  return (
    <section
      id="universe"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 bg-gradient-to-b from-midnight-950 via-burgundy-900/40 to-midnight-950 overflow-hidden"
    >
      {/* Soft ambient cosmic clouds */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-rose-900/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] bg-gold-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-20 max-w-5xl w-full mx-auto">
        <SectionHeader
          number="SECTION 03"
          badge="A Little Universe Called Aditi"
          title="Do you know how special you are?"
          subtitle="A quiet reminder of the light you carry into this world without even realizing it."
        />

        {/* Central Highlight Glassmorphism Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mb-14"
        >
          <GlassCard
            variant="glow"
            className="p-8 sm:p-12 text-center max-w-3xl mx-auto border border-gold-400/40"
          >
            <div className="w-12 h-12 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center mx-auto mb-6 text-gold-300">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>

            <p className="font-serif text-xl sm:text-2xl md:text-3xl text-cream-50 italic leading-relaxed font-light">
              "Aditi, I don't think you realize how beautiful your presence is. Sometimes, even a small moment becomes special just because you are a part of it."
            </p>

            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="h-[1px] w-12 bg-gold-400/40" />
              <span className="text-xs uppercase tracking-[0.25em] text-gold-300 font-cinzel">
                Written From The Heart
              </span>
              <span className="h-[1px] w-12 bg-gold-400/40" />
            </div>
          </GlassCard>
        </motion.div>

        {/* 4 Emotional Universe Micro-Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {UNIVERSE_HIGHLIGHTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
            >
              <GlassCard
                variant="default"
                className="p-6 h-full flex flex-col justify-between group hover:border-gold-400/50"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-burgundy-950/80 border border-gold-400/25 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                      {getIcon(item.iconName)}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-gold-400/80 border border-gold-400/20 px-2 py-0.5 rounded-full">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl text-cream-100 font-semibold mb-2 group-hover:text-gold-200 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-dustyRose-200/80 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gold-400/10 flex items-center text-[11px] text-gold-300/60 font-serif italic">
                  <span>A glimpse of Aditi</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
