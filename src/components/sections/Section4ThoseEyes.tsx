import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';

export const Section4ThoseEyes: React.FC = () => {
  return (
    <section
      id="eyes"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 bg-gradient-to-b from-midnight-950 via-[#16040e] to-midnight-950 overflow-hidden"
    >
      {/* Rose-Gold Ambient Backlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-950/30 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-gold-500/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative z-20 max-w-4xl w-full mx-auto text-center flex flex-col items-center">
        <SectionHeader
          number="SECTION 04"
          badge="Those Beautiful Eyes 🧿"
          title="Your Eyes, My Weakness."
          subtitle="There are glances that pass by, and then there are eyes that stay in memory forever."
        />

        {/* Artistic Celestial Eye Graphic / Nazar Protection Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="relative w-44 h-44 sm:w-56 sm:h-56 my-6 flex items-center justify-center"
        >
          {/* Orbital Outer Rings */}
          <div className="absolute inset-0 rounded-full border border-gold-400/25 animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-3 rounded-full border border-dustyRose-400/20 border-dashed animate-[spin_20s_linear_infinite_reverse]" />
          
          {/* Glowing Aura */}
          <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-burgundy-900/60 via-dustyRose-700/20 to-gold-400/20 blur-md" />

          {/* Eye Motif SVG */}
          <svg
            viewBox="0 0 160 100"
            className="w-36 sm:w-48 h-auto drop-shadow-[0_0_20px_rgba(223,180,94,0.4)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Eye Outline Eyelids */}
            <path
              d="M10 50 C45 10, 115 10, 150 50 C115 90, 45 90, 10 50 Z"
              stroke="url(#goldLashGrad)"
              strokeWidth="2.5"
              fill="rgba(18, 4, 11, 0.85)"
            />
            {/* Upper Lash Line Accent */}
            <path
              d="M20 48 C50 16, 110 16, 140 48"
              stroke="#dfb45e"
              strokeWidth="1.5"
              strokeDasharray="2 3"
            />
            {/* Sclera & Iris Outer */}
            <circle
              cx="80"
              cy="50"
              r="28"
              fill="url(#irisGrad)"
              stroke="#dfb45e"
              strokeWidth="1.5"
            />
            {/* Pupil Center */}
            <circle cx="80" cy="50" r="14" fill="#0b0307" />
            {/* Starlight Reflection inside Iris */}
            <circle cx="75" cy="45" r="4.5" fill="#ffffff" opacity="0.9" />
            <circle cx="87" cy="53" r="2" fill="#fff5eb" opacity="0.75" />
            <path
              d="M80 38 L81 41 L84 42 L81 43 L80 46 L79 43 L76 42 L79 41 Z"
              fill="#dfb45e"
              opacity="0.8"
            />

            <defs>
              <linearGradient id="goldLashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#cca041" />
                <stop offset="50%" stop-color="#fad2e1" />
                <stop offset="100%" stop-color="#dfb45e" />
              </linearGradient>
              <radialGradient id="irisGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#4a1532" />
                <stop offset="50%" stop-color="#1f091c" />
                <stop offset="85%" stop-color="#0e040c" />
                <stop offset="100%" stop-color="#dfb45e" />
              </radialGradient>
            </defs>
          </svg>

          {/* Tiny orbiting sparkle particles */}
          <div className="absolute top-2 left-6 text-gold-300 text-xs animate-ping">✦</div>
          <div className="absolute bottom-4 right-8 text-dustyRose-300 text-xs animate-pulse">✦</div>
        </motion.div>

        {/* The Emotional Hindi Shayari Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="w-full max-w-2xl px-4 mt-4"
        >
          <div className="glass-panel-glow p-8 sm:p-10 rounded-3xl border border-gold-400/40 relative shadow-luxury">
            {/* Corner Filigrees */}
            <span className="absolute top-4 left-4 text-gold-400/40 font-serif text-sm">✦</span>
            <span className="absolute top-4 right-4 text-gold-400/40 font-serif text-sm">✦</span>
            <span className="absolute bottom-4 left-4 text-gold-400/40 font-serif text-sm">✦</span>
            <span className="absolute bottom-4 right-4 text-gold-400/40 font-serif text-sm">✦</span>

            <div className="inline-flex items-center gap-2 mb-6 text-dustyRose-300 text-xs font-serif uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Nazariya • A Glance Like No Other</span>
            </div>

            {/* The exact Hindi text */}
            <div className="space-y-4 my-4">
              <p className="font-serif text-2xl sm:text-3xl text-cream-50 font-medium tracking-wide leading-relaxed">
                "Aditi, tumhari aankhon se thoda darr lagta hai mujhe...
              </p>
              <p className="font-serif text-2xl sm:text-3xl gold-gradient-text font-semibold italic tracking-wide leading-relaxed">
                Ek nazar jo dekh loon, toh khud par kabu nahi rehta."
              </p>
            </div>

            {/* Elegant Divider */}
            <div className="h-[1px] w-28 mx-auto my-6 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

            {/* The exact English supporting text */}
            <p className="font-serif italic text-base sm:text-lg text-dustyRose-200/90 leading-relaxed max-w-lg mx-auto">
              "I don't know what magic your eyes hold, but one glance from you can make me forget everything around me."
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-gold-400/70 text-xs font-serif">
              <span>🧿 Buri nazar se door rahein</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
