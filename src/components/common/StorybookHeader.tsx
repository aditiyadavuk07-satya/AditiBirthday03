import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Sparkles, BookOpen, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { ChapterId } from '../../types';
import { CHAPTERS_DATA } from '../../data/chapters';

interface StorybookHeaderProps {
  currentChapter: ChapterId;
  unlockedChapters: ChapterId[];
  onSelectChapter: (id: ChapterId) => void;
  onPrevChapter?: () => void;
  onNextChapter?: () => void;
}

export const StorybookHeader: React.FC<StorybookHeaderProps> = ({
  currentChapter,
  unlockedChapters,
  onSelectChapter,
  onPrevChapter,
  onNextChapter,
}) => {
  const [showIndexMenu, setShowIndexMenu] = useState(false);
  const currentMeta = CHAPTERS_DATA.find((c) => c.id === currentChapter) || CHAPTERS_DATA[0];

  return (
    <>
      {/* Top Fixed Romantic Rose Bar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#ffdbe6]/95 backdrop-blur-md border-b-2 border-rosePink-200/90 shadow-sm">
        {/* Progress Fill Line */}
        <div className="w-full h-1.5 bg-rosePink-200/70 relative">
          <motion.div
            className="h-full bg-gradient-to-r from-rosePink-500 via-rosePink-600 to-roseGold-500"
            initial={false}
            animate={{ width: `${(currentChapter / CHAPTERS_DATA.length) * 100}%` }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />
        </div>

        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Left: Previous Button or Storybook Brand */}
          <div className="flex items-center gap-2">
            {currentChapter > 1 && onPrevChapter ? (
              <button
                onClick={onPrevChapter}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-serif font-bold text-rosePink-800 hover:text-white bg-white/90 hover:bg-rosePink-500 border border-rosePink-300 transition-colors shadow-sm"
                aria-label="Previous chapter"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-rosePink-800">
                <Sparkles className="w-3.5 h-3.5 text-rosePink-600" />
                <span className="font-cinzel tracking-wider uppercase">Satyam & Aditi</span>
              </div>
            )}
          </div>

          {/* Center: Current Chapter Indicator & Dropdown Trigger */}
          <button
            onClick={() => setShowIndexMenu(!showIndexMenu)}
            className="group flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border border-rosePink-300 transition-all shadow-sm"
          >
            <BookOpen className="w-3.5 h-3.5 text-rosePink-600 group-hover:scale-110 transition-transform" />
            <div className="flex items-center gap-1.5 text-xs font-serif">
              <span className="font-mono font-bold text-rosePink-700">
                {currentMeta.numberStr}
              </span>
              <span className="text-rosePink-400">•</span>
              <span className="font-bold text-mauve-950 truncate max-w-[120px] sm:max-w-[200px]">
                {currentMeta.title}
              </span>
            </div>
            <span className="text-[10px] text-rosePink-500 font-sans font-bold">
              ▾
            </span>
          </button>

          {/* Right: Next Chapter or Chapter Progress */}
          <div className="flex items-center gap-2">
            {onNextChapter ? (
              <button
                onClick={onNextChapter}
                className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-serif font-bold text-white bg-rosePink-500 hover:bg-rosePink-600 shadow-sm transition-all"
                title="Go to next chapter"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="text-xs font-mono font-bold text-rosePink-800 tracking-wider">
                <span>{currentChapter}</span>
                <span className="text-rosePink-400"> / </span>
                <span>8</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Chapter Index Modal Menu */}
      <AnimatePresence>
        {showIndexMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-mauve-950/40 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setShowIndexMenu(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: -10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -10 }}
              className="w-full max-w-md bg-[#fff4f8] rounded-3xl p-5 border-2 border-rosePink-300 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-rosePink-200">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-rosePink-600" />
                  <h3 className="font-serif text-sm font-bold text-mauve-950">
                    Chapters of Aditi's World
                  </h3>
                </div>
                <button
                  onClick={() => setShowIndexMenu(false)}
                  className="text-xs text-rosePink-700 hover:text-rosePink-900 font-sans font-bold px-2 py-1 rounded-md"
                >
                  Close ✕
                </button>
              </div>

              <div className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1">
                {CHAPTERS_DATA.map((ch) => {
                  const isCurrent = ch.id === currentChapter;
                  const isUnlocked = unlockedChapters.includes(ch.id);

                  return (
                    <button
                      key={ch.id}
                      disabled={!isUnlocked}
                      onClick={() => {
                        onSelectChapter(ch.id);
                        setShowIndexMenu(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                        isCurrent
                          ? 'bg-rosePink-200/90 border border-rosePink-400 text-rosePink-950 font-bold'
                          : isUnlocked
                          ? 'bg-white hover:bg-rosePink-100 text-mauve-900 border border-rosePink-200'
                          : 'bg-white/50 opacity-45 text-mauve-400 cursor-not-allowed border border-dashed border-rosePink-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-rosePink-600 w-5">
                          {ch.numberStr}
                        </span>
                        <div>
                          <p className="font-serif text-xs font-bold">
                            {ch.title}
                          </p>
                          <p className="text-[10px] text-mauve-700 italic">
                            {ch.subtitle}
                          </p>
                        </div>
                      </div>

                      {isUnlocked ? (
                        <CheckCircle2 className="w-4 h-4 text-rosePink-600" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-mauve-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
