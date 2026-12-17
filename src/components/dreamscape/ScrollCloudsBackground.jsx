import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export default function ScrollCloudsBackground() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Gentle scroll-linked cloud movement (horizontal + subtle vertical)
  const cloud1X = useTransform(scrollY, [0, 1600], [0, 70]);
  const cloud1Y = useTransform(scrollY, [0, 1600], [0, -35]);

  const cloud2X = useTransform(scrollY, [0, 1600], [0, -65]);
  const cloud2Y = useTransform(scrollY, [0, 1600], [0, -25]);

  const cloud3X = useTransform(scrollY, [0, 1600], [0, 45]);
  const cloud3Y = useTransform(scrollY, [0, 1600], [0, -45]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #CDE7F5 0%, #E7F3FC 28%, #F8FAFD 60%, #F8E2D4 100%)',
      }}
      aria-hidden="true"
    >
      {/* Warm golden-peach horizon glow at bottom */}
      <div
        className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[900px] h-[340px] rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(252,230,200,0.85) 0%, rgba(248,226,212,0.45) 55%, transparent 80%)',
        }}
      />

      {/* Small Cloud 1 (Top Left) */}
      <motion.svg
        viewBox="0 0 260 100"
        className="absolute top-24 left-[6%] w-44 sm:w-56 opacity-65 will-change-transform"
        style={shouldReduceMotion ? undefined : { x: cloud1X, y: cloud1Y }}
        fill="none"
      >
        <path
          d="M25 78 C12 78 5 66 14 56 C12 40 30 28 46 36 C56 18 86 16 100 32 C116 20 144 26 150 44 C166 44 176 58 168 70 C164 76 154 78 144 78 Z"
          fill="#FFFFFF"
          fillOpacity="0.85"
        />
      </motion.svg>

      {/* Small Cloud 2 (Mid Right) */}
      <motion.svg
        viewBox="0 0 280 110"
        className="absolute top-[42%] right-[5%] w-48 sm:w-64 opacity-55 will-change-transform"
        style={shouldReduceMotion ? undefined : { x: cloud2X, y: cloud2Y }}
        fill="none"
      >
        <path
          d="M30 85 C15 85 8 70 18 58 C18 40 38 30 56 38 C70 18 104 18 118 36 C136 24 166 32 172 52 C190 52 200 68 190 80 C184 85 172 85 160 85 Z"
          fill="#FFFFFF"
          fillOpacity="0.8"
        />
      </motion.svg>

      {/* Small Cloud 3 (Lower Left) */}
      <motion.svg
        viewBox="0 0 240 96"
        className="hidden sm:block absolute bottom-28 left-[14%] w-44 opacity-60 will-change-transform"
        style={shouldReduceMotion ? undefined : { x: cloud3X, y: cloud3Y }}
        fill="none"
      >
        <path
          d="M22 72 C10 72 6 60 14 52 C14 36 32 28 46 34 C58 18 88 20 98 34 C114 24 138 30 142 46 C156 46 164 60 156 70 C152 72 142 72 132 72 Z"
          fill="#FFF8F0"
          fillOpacity="0.85"
        />
      </motion.svg>
    </div>
  );
}
