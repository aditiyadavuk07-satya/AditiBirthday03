import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Eye, Smile, HeartHandshake } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';

interface Chapter04Props {
  onUnlockNext: () => void;
}

type ChoiceKey = 'eyes' | 'smile' | 'presence';

export const Chapter04EyesInteractive: React.FC<Chapter04Props> = ({ onUnlockNext }) => {
  const [selectedChoice, setSelectedChoice] = useState<ChoiceKey | null>(null);
  const [hasRevealedFinal, setHasRevealedFinal] = useState(false);

  const responses: Record<ChoiceKey, string> = {
    eyes: "The way you look... it paralyzes my thoughts in the most beautiful way possible.",
    smile: "That smile of yours literally lights up the darkest days in a single second.",
    presence: "Just being in the same space with you brings a calm, unspoken peace.",
  };

  const handleSelect = (choice: ChoiceKey) => {
    playSparkleSound();
    setSelectedChoice(choice);
    setTimeout(() => {
      setHasRevealedFinal(true);
    }, 700);
  };

  const handleProceed = () => {
    playSparkleSound();
    onUnlockNext();
  };

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Rose-Gold & Rose-Pink Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-rosePink-200/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-20 max-w-3xl w-full text-center flex flex-col items-center">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rosePink-300 bg-white/80 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-rosePink-700 font-serif mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Chapter 04 • Your Beautiful Eyes 🧿</span>
        </motion.div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-mauve-950 mb-3">
          Your Eyes, My Weakness.
        </h1>

        {/* Hindi Shayari Glass Card with Nazar Accent */}
        <div className="glass-pink-glow p-6 sm:p-8 rounded-3xl max-w-xl mx-auto my-4 border border-rosePink-300 shadow-romantic-card">
          <div className="space-y-3">
            <p className="font-serif text-xl sm:text-2xl text-mauve-950 font-medium leading-relaxed">
              "Aditi, tumhari aankhon se thoda darr lagta hai mujhe...
            </p>
            <p className="font-serif text-xl sm:text-2xl rose-gradient-title font-bold italic leading-relaxed">
              Ek nazar jo dekh loon, toh khud par kabu nahi rehta."
            </p>
          </div>

          <div className="h-[1px] w-24 mx-auto my-4 bg-gradient-to-r from-transparent via-rosePink-400 to-transparent" />

          <p className="font-serif italic text-xs sm:text-sm text-rosePink-900 leading-relaxed max-w-md mx-auto">
            "I don't know what magic your eyes hold, but one glance from you is enough to make me forget everything around me."
          </p>

          <span className="inline-block mt-3 text-xs text-rosePink-600 font-serif">
            🧿 Buri nazar se hamesha door rahein
          </span>
        </div>

        {/* Mini Interactive Question */}
        <div className="w-full max-w-lg mt-4">
          <p className="font-serif font-bold text-sm sm:text-base text-mauve-900 mb-3">
            "Do you know what makes me lose control?"
          </p>

          {/* 3 Interactive Choices */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { key: 'eyes' as ChoiceKey, label: 'Your Eyes', icon: Eye },
              { key: 'smile' as ChoiceKey, label: 'Your Smile', icon: Smile },
              { key: 'presence' as ChoiceKey, label: 'Your Presence', icon: HeartHandshake },
            ].map((item) => {
              const isSelected = selectedChoice === item.key;
              const Icon = item.icon;

              return (
                <button
                  key={item.key}
                  onClick={() => handleSelect(item.key)}
                  className={`p-3 rounded-2xl border text-xs font-serif font-semibold transition-all flex flex-col items-center gap-1.5 shadow-sm ${
                    isSelected
                      ? 'bg-rosePink-500 text-white border-rosePink-600 scale-105 shadow-glow-pink'
                      : 'bg-white/90 text-mauve-800 border-rosePink-200 hover:border-rosePink-400 hover:bg-rosePink-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-rosePink-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Choice Specific Response */}
          <AnimatePresence>
            {selectedChoice && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 rounded-2xl bg-white/80 border border-rosePink-200 text-xs font-serif italic text-rosePink-900"
              >
                "{responses[selectedChoice]}"
              </motion.div>
            )}
          </AnimatePresence>

          {/* The Final Universal Answer Reveal */}
          <AnimatePresence>
            {hasRevealedFinal && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="mt-5 flex flex-col items-center gap-3"
              >
                <div className="px-5 py-2.5 rounded-full bg-rosePink-100 border border-rosePink-300">
                  <p className="font-serif italic font-bold text-sm sm:text-base text-rosePink-800">
                    "Honestly, it's everything about you."
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleProceed}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-sm tracking-widest uppercase shadow-glow-pink hover:shadow-lg transition-all flex items-center gap-2 mt-2"
                >
                  <span>LET ME SHOW YOU SOMETHING ♡</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
