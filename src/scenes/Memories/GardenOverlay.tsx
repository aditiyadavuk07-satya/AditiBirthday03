import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Heart, X } from 'lucide-react';
import { GalleryPhoto } from '../../types';

interface GardenOverlayProps {
  selectedPhoto: GalleryPhoto | null;
  exploredPhotos: number[];
  onClosePhoto: () => void;
  onNextScene: () => void;
}

export const GardenOverlay: React.FC<GardenOverlayProps> = ({
  selectedPhoto,
  exploredPhotos,
  onClosePhoto,
  onNextScene,
}) => {
  const isGateUnlocked = exploredPhotos.length >= 2;
  const [hasImgError, setHasImgError] = useState(false);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 z-20 select-none">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Scene 04 • The Garden of Memories 📸</span>
        </div>
      </motion.div>

      {/* Cinematic Photograph Lightbox Modal */}
      <div className="pointer-events-auto max-w-lg mx-auto my-auto text-center">
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-pink-glow p-5 sm:p-7 rounded-3xl border-2 border-white shadow-2xl relative"
            >
              <button
                onClick={() => {
                  setHasImgError(false);
                  onClosePhoto();
                }}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white text-rosePink-700 flex items-center justify-center shadow-md hover:bg-rosePink-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-h-[50vh] bg-rosePink-100 mx-auto mb-4 border border-rosePink-200">
                {!hasImgError ? (
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.title}
                    className="w-full h-full object-cover"
                    onError={() => setHasImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#ffe0ea] via-[#ffd3df] to-[#f9c4d5] text-center">
                    <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center shadow-md mb-3 border border-rosePink-300">
                      <Heart className="w-8 h-8 text-rosePink-500 fill-current animate-pulse" />
                    </div>
                    <span className="text-[11px] font-mono tracking-widest text-rosePink-700 uppercase font-bold mb-1">
                      {selectedPhoto.subtitle}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-mauve-950">
                      {selectedPhoto.title}
                    </h4>
                    <p className="text-xs text-rosePink-900 italic mt-2 max-w-xs font-serif">
                      "{selectedPhoto.caption}"
                    </p>
                  </div>
                )}
              </div>

              <span className="text-[10px] font-mono tracking-widest text-rosePink-700 uppercase">
                {selectedPhoto.subtitle}
              </span>
              <h3 className="font-serif text-xl text-mauve-950 font-bold mt-0.5 mb-1">
                {selectedPhoto.title}
              </h3>
              <p className="font-serif italic text-xs sm:text-sm text-rosePink-900">
                "{selectedPhoto.caption}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Garden Gate Prompt */}
      <div className="text-center mx-auto pointer-events-auto">
        {isGateUnlocked ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2"
          >
            <p className="text-xs sm:text-sm font-serif italic text-rosePink-950 font-bold bg-white/90 px-4 py-1.5 rounded-full shadow-sm border border-rosePink-200">
              "Some moments are beautiful because they have someone special in them."
            </p>
            <button
              onClick={onNextScene}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2 border-2 border-white/80 animate-pulse"
            >
              <span>OPEN THE CASTLE GATE</span>
              <ArrowRight className="w-4 h-4 animate-pulse" />
            </button>
          </motion.div>
        ) : (
          <div className="bg-white/90 backdrop-blur-md px-5 py-2 rounded-full border border-rosePink-200 text-xs font-serif font-semibold text-mauve-900 shadow-sm">
            Click floating frames in the garden to view her cherished memories ({exploredPhotos.length}/6 viewed)
          </div>
        )}
      </div>
    </div>
  );
};
