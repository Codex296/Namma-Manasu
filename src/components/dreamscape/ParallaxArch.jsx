import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ParallaxArch({ mouseOffset = { x: 0, y: 0 } }) {
  const shouldReduceMotion = useReducedMotion();
  const tx = shouldReduceMotion ? 0 : mouseOffset.x * 10;
  const ty = shouldReduceMotion ? 0 : mouseOffset.y * 6;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 flex justify-between items-stretch overflow-hidden"
      animate={{ x: tx, y: ty }}
      transition={{ type: 'spring', stiffness: 45, damping: 20 }}
      aria-hidden="true"
    >
      {/* Left Classical Fluted Column */}
      <div className="hidden md:block w-24 lg:w-40 xl:w-52 h-full relative shrink-0">
        <div
          className="h-full w-full opacity-90"
          style={{
            background:
              'linear-gradient(90deg, #9295C7 0%, #DCD3F0 35%, #EEE8F8 60%, #B8B5DC 100%)',
            boxShadow: 'inset -12px 0 24px rgba(70, 84, 109, 0.14)',
          }}
        >
          {/* Subtle vertical fluting lines */}
          <div
            className="h-full w-full opacity-35"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 14px, rgba(70,84,109,0.18) 14px, rgba(70,84,109,0.18) 18px)',
            }}
          />
        </div>
        {/* Column Capital */}
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-lavender-periwinkle/50 to-transparent border-b-4 border-pure/40" />
      </div>

      {/* Top Arch Curve */}
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="hidden md:block absolute top-0 left-0 w-full h-28 lg:h-40 text-lavender-mist/90"
        fill="none"
      >
        <path
          d="M0 0 L1200 0 L1200 60 C1020 60, 920 170, 600 170 C280 170, 180 60, 0 60 Z"
          fill="url(#archGrad)"
        />
        <path
          d="M0 60 C180 60, 280 170, 600 170 C920 170, 1020 60, 1200 60"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="3"
        />
        <defs>
          <linearGradient id="archGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9295C7" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#DCD3F0" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>

      {/* Right Classical Fluted Column */}
      <div className="hidden md:block w-24 lg:w-40 xl:w-52 h-full relative shrink-0">
        <div
          className="h-full w-full opacity-90"
          style={{
            background:
              'linear-gradient(270deg, #9295C7 0%, #DCD3F0 35%, #EEE8F8 60%, #B8B5DC 100%)',
            boxShadow: 'inset 12px 0 24px rgba(70, 84, 109, 0.14)',
          }}
        >
          <div
            className="h-full w-full opacity-35"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 14px, rgba(70,84,109,0.18) 14px, rgba(70,84,109,0.18) 18px)',
            }}
          />
        </div>
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-lavender-periwinkle/50 to-transparent border-b-4 border-pure/40" />
      </div>
    </motion.div>
  );
}
