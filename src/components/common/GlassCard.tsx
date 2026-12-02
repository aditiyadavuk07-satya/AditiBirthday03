import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'default' | 'glow' | 'subtle';
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'default',
  className = '',
  hoverEffect = true,
  ...rest
}) => {
  const variantStyles = {
    default: 'glass-panel',
    glow: 'glass-panel-glow',
    subtle: 'glass-panel-subtle',
  };

  return (
    <motion.div
      whileHover={
        hoverEffect
          ? {
              y: -4,
              boxShadow: '0 25px 60px -10px rgba(0, 0, 0, 0.8), 0 0 35px -5px rgba(223, 180, 94, 0.25)',
              borderColor: 'rgba(223, 180, 94, 0.4)',
              transition: { duration: 0.3 }
            }
          : undefined
      }
      className={`rounded-2xl relative overflow-hidden transition-colors ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      {/* Subtle top light sheen */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold-300/40 to-transparent pointer-events-none" />
      {children}
    </motion.div>
  );
};
