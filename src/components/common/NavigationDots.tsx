import React from 'react';
import { motion } from 'framer-motion';

interface NavigationDotsProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const SECTIONS = [
  { id: 'hero', label: 'Birthday Hero' },
  { id: 'universe', label: 'Her Universe' },
  { id: 'eyes', label: 'Those Eyes' },
  { id: 'gallery', label: 'Her World' },
  { id: 'letter', label: 'My Letter' },
  { id: 'poetry', label: 'Poetry' },
  { id: 'surprise', label: 'Last Surprise' },
];

export const NavigationDots: React.FC<NavigationDotsProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <aside
      aria-label="Section navigation"
      className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3 pointer-events-auto"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            onClick={() => onNavigate(sec.id)}
            className="group flex items-center gap-3 py-1 outline-none"
            title={sec.label}
            aria-label={`Scroll to ${sec.label}`}
          >
            {/* Hover tooltip label */}
            <span
              className={`text-xs font-serif italic tracking-wider transition-all duration-300 ${
                isActive
                  ? 'text-gold-300 opacity-100 translate-x-0'
                  : 'text-dustyRose-300/60 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
              }`}
            >
              {sec.label}
            </span>

            {/* Dot indicator */}
            <div className="relative flex items-center justify-center w-5 h-5">
              {isActive && (
                <motion.div
                  layoutId="activeDotRing"
                  className="absolute inset-0 rounded-full border border-gold-400/80 shadow-[0_0_12px_rgba(223,180,94,0.6)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <div
                className={`rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2 h-2 bg-gradient-to-r from-gold-300 to-dustyRose-400 scale-110'
                    : 'w-1.5 h-1.5 bg-dustyRose-300/40 group-hover:bg-gold-300/80 group-hover:scale-125'
                }`}
              />
            </div>
          </button>
        );
      })}
    </aside>
  );
};
