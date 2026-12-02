import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart, Sparkles, Image as ImageIcon } from 'lucide-react';
import { GalleryPhoto } from '../../types';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  currentIndex,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = currentIndex !== null;
  const currentPhoto = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex < photos.length - 1) {
        onSelectIndex(currentIndex + 1);
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onSelectIndex(currentIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, photos.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-mauve-950/85 backdrop-blur-xl p-4 sm:p-8 select-none"
          onClick={onClose}
        >
          {/* Top Control Bar */}
          <div className="absolute top-4 inset-x-4 sm:inset-x-8 flex items-center justify-between z-50 pointer-events-auto">
            <div className="flex items-center gap-2 text-rosePink-200 font-serif text-sm">
              <Sparkles className="w-4 h-4 text-rosePink-300" />
              <span>
                {currentIndex + 1} / {photos.length}
              </span>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 border border-white/40 text-white flex items-center justify-center hover:bg-rosePink-500 transition-colors shadow-lg"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Left Arrow */}
          {currentIndex > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex(currentIndex - 1);
              }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-white/20 border border-white/40 text-white flex items-center justify-center hover:bg-rosePink-500 transition-colors shadow-lg pointer-events-auto"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Right Arrow */}
          {currentIndex < photos.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex(currentIndex + 1);
              }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-white/20 border border-white/40 text-white flex items-center justify-center hover:bg-rosePink-500 transition-colors shadow-lg pointer-events-auto"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Center Content Box */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative max-w-3xl w-full max-h-[85vh] flex flex-col items-center pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Elegant Picture Frame */}
            <div className="relative rounded-3xl p-3 bg-gradient-to-b from-rosePink-200 via-white to-rosePink-100 border-2 border-rosePink-300 shadow-2xl max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className="max-h-[62vh] w-auto max-w-full rounded-2xl object-contain shadow-md"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                  const fallbackEl = document.getElementById(`fallback-${currentPhoto.id}`);
                  if (fallbackEl) fallbackEl.style.display = 'flex';
                }}
              />

              {/* Graceful Fallback if image pending */}
              <div
                id={`fallback-${currentPhoto.id}`}
                className="hidden flex-col items-center justify-center p-10 text-center bg-white rounded-2xl min-w-[280px] sm:min-w-[380px] min-h-[280px]"
              >
                <div className="w-14 h-14 rounded-full bg-rosePink-100 border border-rosePink-300 flex items-center justify-center mb-3 text-rosePink-600">
                  <ImageIcon className="w-7 h-7" />
                </div>
                <h4 className="font-serif text-lg text-mauve-900 font-semibold mb-1">
                  {currentPhoto.title}
                </h4>
                <p className="text-xs text-mauve-600 font-sans max-w-xs mb-3">
                  Place this photo in <code className="text-rosePink-700 font-mono">public{currentPhoto.src}</code>
                </p>
                <div className="inline-flex items-center gap-1.5 text-xs text-rosePink-600 font-serif italic">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>A cherished memory of Aditi</span>
                </div>
              </div>
            </div>

            {/* Photo Caption Card */}
            <div className="mt-4 text-center max-w-lg px-4 text-white">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-rosePink-300">
                {currentPhoto.subtitle}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold mt-0.5">
                {currentPhoto.title}
              </h3>
              <p className="font-serif italic text-xs sm:text-sm text-rosePink-200 mt-1">
                "{currentPhoto.caption}"
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
