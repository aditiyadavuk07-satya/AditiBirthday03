import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  number?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  badge,
  title,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`relative mb-10 md:mb-16 ${
        isCenter ? 'text-center mx-auto' : 'text-left'
      } max-w-3xl ${className}`}
    >
      {/* Decorative Top Tag */}
      {(badge || number) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full border border-gold-400/25 bg-burgundy-900/60 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-gold-300 font-medium ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
          {number && <span className="text-gold-400/80 font-mono">{number}</span>}
          {badge && <span>{badge}</span>}
        </motion.div>
      )}

      {/* Main Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-cream-50 leading-[1.2]"
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-dustyRose-200/85 font-light leading-relaxed max-w-2xl mx-auto italic font-serif"
        >
          {subtitle}
        </motion.p>
      )}

      {/* Ornamental Divider with Heart */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`flex items-center justify-center gap-3 mt-6 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
        <span className="text-gold-400/80 text-xs">✦</span>
        <span className="text-dustyRose-400 text-sm">♥</span>
        <span className="text-gold-400/80 text-xs">✦</span>
        <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-gold-400/40 to-transparent" />
      </motion.div>
    </div>
  );
};
