import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Camera, Heart, Maximize2, ArrowRight } from 'lucide-react';
import { GALLERY_PHOTOS } from '../../data/gallery';
import { PhotoLightbox } from '../lightbox/PhotoLightbox';
import { playSparkleSound } from '../../utils/soundEffects';

interface Chapter05Props {
  onUnlockNext: () => void;
}

export const Chapter05GalleryMemories: React.FC<Chapter05Props> = ({ onUnlockNext }) => {
  // Start with 1 photo unlocked, clicking "UNLOCK A MEMORY" reveals up to 6!
  const [unlockedCount, setUnlockedCount] = useState(1);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [erroredImages, setErroredImages] = useState<Record<number, boolean>>({});

  const handleUnlockNextMemory = () => {
    if (unlockedCount < GALLERY_PHOTOS.length) {
      playSparkleSound();
      setUnlockedCount((prev) => prev + 1);
    }
  };

  const handleProceed = () => {
    playSparkleSound();
    onUnlockNext();
  };

  const isAllUnlocked = unlockedCount >= GALLERY_PHOTOS.length;

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-rosePink-200/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-20 max-w-4xl w-full text-center flex flex-col items-center">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rosePink-300 bg-white/80 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-rosePink-700 font-serif mb-3"
        >
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Chapter 05 • Your Memories 📸</span>
        </motion.div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-mauve-950 mb-2">
          Her Beautiful World
        </h1>

        <p className="font-serif italic text-sm sm:text-base text-mauve-800 leading-relaxed max-w-md mx-auto mb-6">
          "A little collection of someone who makes everything beautiful."
        </p>

        {/* Unlock Button Banner if not all unlocked */}
        {!isAllUnlocked && (
          <div className="mb-6 flex items-center justify-center gap-3">
            <button
              onClick={handleUnlockNextMemory}
              className="px-6 py-2.5 rounded-full bg-rosePink-500 hover:bg-rosePink-600 text-white font-serif font-semibold text-xs tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>UNLOCK A MEMORY ({unlockedCount}/{GALLERY_PHOTOS.length})</span>
            </button>
          </div>
        )}

        {/* Gallery Grid of Unlocked Photos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5 w-full max-w-3xl mb-6">
          {GALLERY_PHOTOS.slice(0, unlockedCount).map((photo, index) => {
            const isError = erroredImages[photo.id];

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={() => setSelectedPhotoIndex(index)}
                className="group relative cursor-pointer"
              >
                <div className="relative rounded-2xl p-2 bg-white/90 border border-rosePink-300 shadow-sm group-hover:border-rosePink-500 group-hover:shadow-glow-pink transition-all overflow-hidden">
                  <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-rosePink-50">
                    {!isError ? (
                      <img
                        src={photo.src}
                        alt={photo.title}
                        onError={() => setErroredImages((prev) => ({ ...prev, [photo.id]: true }))}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      /* Elegant Pink Placeholder Card */
                      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-rosePink-50 via-blush-50 to-rosePink-100">
                        <Camera className="w-6 h-6 text-rosePink-400 mb-1" />
                        <span className="text-[9px] font-mono tracking-widest text-rosePink-700 uppercase">
                          {photo.subtitle}
                        </span>
                        <h4 className="font-serif text-xs text-mauve-900 font-semibold mt-1">
                          {photo.title}
                        </h4>
                        <p className="text-[9px] text-mauve-600 mt-1">
                          {photo.src}
                        </p>
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-mauve-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                      <div className="text-left">
                        <p className="text-white font-serif text-xs font-semibold">
                          {photo.title}
                        </p>
                        <p className="text-rosePink-200 text-[10px] italic line-clamp-1">
                          "{photo.caption}"
                        </p>
                      </div>
                      <Maximize2 className="w-3.5 h-3.5 text-white ml-auto flex-shrink-0" />
                    </div>
                  </div>

                  <div className="pt-2 px-1 flex items-center justify-between text-[10px] font-serif text-mauve-700">
                    <span className="truncate">{photo.title}</span>
                    <Heart className="w-3 h-3 text-rosePink-400 fill-current ml-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Completion Message after all photos unlocked */}
        <AnimatePresence>
          {isAllUnlocked && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center gap-3 mt-4"
            >
              <div className="px-6 py-2.5 rounded-full bg-rosePink-100 border border-rosePink-300">
                <p className="font-serif italic font-bold text-xs sm:text-sm text-rosePink-900 tracking-wider">
                  "EVERY PICTURE HAS SOMETHING BEAUTIFUL ABOUT YOU."
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleProceed}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-sm tracking-widest uppercase shadow-glow-pink hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span>READ SOMETHING FROM MY HEART</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox for full-screen viewing */}
      <PhotoLightbox
        photos={GALLERY_PHOTOS}
        currentIndex={selectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
        onSelectIndex={(index) => setSelectedPhotoIndex(index)}
      />
    </div>
  );
};
