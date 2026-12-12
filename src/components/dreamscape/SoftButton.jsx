import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SoftButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}) {
  const shouldReduceMotion = useReducedMotion();

  const baseStyles =
    'px-7 py-3.5 rounded-full font-semibold text-sm transition-calm inline-flex items-center justify-center space-x-2 focus:outline-none';
  const variants = {
    primary: 'bg-pure text-slate-deep hover:bg-lavender-mist shadow-calm-md',
    secondary:
      'bg-pure/30 hover:bg-pure/45 text-pure border border-pure/60 backdrop-blur-md',
    slate: 'bg-slate-deep hover:bg-slate-soft text-pure shadow-calm-sm',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02, y: -2 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </motion.button>
  );
}
