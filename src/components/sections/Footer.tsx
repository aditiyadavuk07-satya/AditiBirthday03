import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full py-16 px-4 bg-midnight-950 border-t border-gold-400/20 text-center overflow-hidden z-20">
      {/* Top ambient gold accent line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        {/* Back to Top Pill */}
        <button
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gold-400/30 bg-burgundy-950/80 text-gold-300 text-xs font-serif tracking-widest uppercase hover:bg-gold-400 hover:text-burgundy-950 transition-all duration-300 shadow-md"
        >
          <span>Return to Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

        {/* The Exact Footer Line Requested by User */}
        <div className="py-2 px-4 max-w-2xl">
          <p className="font-serif italic text-base sm:text-lg md:text-xl text-dustyRose-200/90 leading-relaxed font-light">
            "Some websites are built with code. This one was built with feelings. — Satyam ❤️"
          </p>
        </div>

        {/* Sub-details */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono tracking-wider text-dustyRose-300/60 pt-4 border-t border-gold-400/10">
          <span>A LITTLE WORLD FOR ADITI</span>
          <span>•</span>
          <span>03 DECEMBER 2026</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            CRAFTED WITH <Heart className="w-3 h-3 text-rose-500 fill-current inline" /> BY SATYAM
          </span>
        </div>
      </div>
    </footer>
  );
};
