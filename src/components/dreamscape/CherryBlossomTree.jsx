import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Full, lush, layered sakura canopy reaching across the upper-left & mid-left
const SAKURA_CLUSTERS = [
  // Deep underside lilac-rose shadow puffs for volume & depth
  { x: 140, y: 245, s: 1.55, fill: '#DDD0E6', opacity: 0.78 },
  { x: 270, y: 235, s: 1.45, fill: '#E4D5EA', opacity: 0.72 },
  { x: 395, y: 245, s: 1.25, fill: '#E8D9EC', opacity: 0.68 },
  { x: 500, y: 235, s: 1.05, fill: '#E4D5EA', opacity: 0.62 },
  { x: 65, y: 335, s: 1.35, fill: '#DDD0E6', opacity: 0.72 },

  // Massive upper & crown blush-pink blossom clouds (reaching to y <= 0)
  { x: 25, y: 25, s: 1.75, fill: '#F7BED3', opacity: 0.94 },
  { x: 145, y: 12, s: 1.9, fill: '#FFE4EE', opacity: 0.96 },
  { x: 275, y: 16, s: 1.8, fill: '#FAD4E2', opacity: 0.94 },
  { x: 395, y: 38, s: 1.55, fill: '#FFEBF3', opacity: 0.92 },
  { x: 495, y: 72, s: 1.25, fill: '#FAD4E2', opacity: 0.88 },

  // Lush mid-canopy fullness
  { x: 20, y: 145, s: 1.8, fill: '#F7BED3', opacity: 0.94 },
  { x: 135, y: 125, s: 1.95, fill: '#FFEBF3', opacity: 0.96 },
  { x: 265, y: 128, s: 1.8, fill: '#FFDCE9', opacity: 0.94 },
  { x: 385, y: 142, s: 1.55, fill: '#FFF5F8', opacity: 0.92 },
  { x: 485, y: 168, s: 1.3, fill: '#FAD4E2', opacity: 0.88 },
  { x: 560, y: 195, s: 1.0, fill: '#FFEBF3', opacity: 0.84 },

  // Sunlit cream-white top highlights
  { x: 85, y: 65, s: 1.45, fill: '#FFF8FA', opacity: 0.92 },
  { x: 215, y: 68, s: 1.5, fill: '#FFFFFF', opacity: 0.92 },
  { x: 335, y: 88, s: 1.35, fill: '#FFF8FA', opacity: 0.9 },
  { x: 445, y: 118, s: 1.15, fill: '#FFFFFF', opacity: 0.86 },
  { x: 175, y: 185, s: 1.35, fill: '#FFF8FA', opacity: 0.88 },
  { x: 315, y: 192, s: 1.25, fill: '#FFE4EE', opacity: 0.88 },

  // Lower-left & mid-trunk abundant blossom clusters
  { x: 42, y: 265, s: 1.45, fill: '#FAD4E2', opacity: 0.92 },
  { x: 135, y: 285, s: 1.25, fill: '#FFEBF3', opacity: 0.88 },
  { x: 225, y: 295, s: 1.05, fill: '#FFDCE9', opacity: 0.84 },
  { x: 32, y: 395, s: 1.25, fill: '#F7BED3', opacity: 0.88 },
  { x: 112, y: 412, s: 1.05, fill: '#FFF5F8', opacity: 0.86 },
  { x: 28, y: 520, s: 1.0, fill: '#FAD4E2', opacity: 0.84 },
];

const RIBBONS = [
  { d: 'M175 268 Q186 312 206 352', color: '#D46B84', width: 4.5 },
  { d: 'M248 252 Q264 298 288 338', color: '#E07E95', width: 4 },
  { d: 'M335 232 Q354 276 380 314', color: '#C95E78', width: 4.5 },
  { d: 'M422 208 Q440 246 464 278', color: '#E596A8', width: 3.5 },
  { d: 'M105 322 Q118 366 136 402', color: '#D46B84', width: 4 },
];

export default function CherryBlossomTree() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-y-0 left-0 z-[3] w-44 sm:w-80 md:w-[500px] lg:w-[640px] overflow-visible select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 900"
        preserveAspectRatio="xMinYMin slice"
        className="h-full w-full opacity-55 sm:opacity-80 md:opacity-95"
        fill="none"
      >
        <defs>
          <linearGradient id="sakuraBark" x1="0" y1="1" x2="0.6" y2="0">
            <stop offset="0%" stopColor="#4A303A" />
            <stop offset="50%" stopColor="#5E404C" />
            <stop offset="100%" stopColor="#775663" />
          </linearGradient>

          <path
            id="blossomCloud"
            d="M-55 18 C-72 16, -78 -4, -62 -16 C-64 -38, -42 -54, -20 -46 C-10 -66, 22 -66, 34 -46 C56 -52, 74 -32, 66 -12 C78 4, 68 26, 48 26 C34 38, 8 36, -4 28 C-22 36, -44 32, -55 18 Z"
          />
        </defs>

        {/* Grounded Grand Trunk & Flared Roots */}
        <path
          d="M-28 914 C20 885, 48 846, 54 770 C62 655, 42 535, 50 405 C58 290, 82 195, 134 115"
          stroke="url(#sakuraBark)"
          strokeWidth="56"
          strokeLinecap="round"
        />
        <path
          d="M42 795 C80 858, 128 892, 188 914"
          stroke="url(#sakuraBark)"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M22 825 C10 870, -4 894, -22 914"
          stroke="url(#sakuraBark)"
          strokeWidth="24"
          strokeLinecap="round"
        />

        {/* Flowing Bark Grain Highlights */}
        <path
          d="M32 872 C56 770, 60 662, 54 535 C48 432, 60 330, 86 232"
          stroke="#9E7E8B"
          strokeOpacity="0.45"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M52 855 C72 765, 72 672, 66 560"
          stroke="#C5A8B4"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Sweeping Main & Secondary Branches */}
        <path
          d="M58 345 C112 272, 196 228, 305 208 C382 194, 448 172, 508 138"
          stroke="url(#sakuraBark)"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M108 232 C148 158, 195 98, 265 48"
          stroke="url(#sakuraBark)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M205 228 C265 174, 328 138, 405 108"
          stroke="url(#sakuraBark)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M56 392 C104 345, 155 318, 215 308"
          stroke="url(#sakuraBark)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M52 515 C88 478, 122 462, 158 458"
          stroke="url(#sakuraBark)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Hanging Wish Ribbons */}
        <g opacity="0.82">
          {RIBBONS.map((r, i) => (
            <motion.path
              key={i}
              d={r.d}
              stroke={r.color}
              strokeWidth={r.width}
              strokeLinecap="round"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: [-1.5, 1.5, -1.5] }
              }
              transition={{
                duration: 4.5 + i * 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: 'top left' }}
            />
          ))}
        </g>

        {/* Lush Painterly Blossom Clouds */}
        {SAKURA_CLUSTERS.map((c, idx) => (
          <use
            key={idx}
            href="#blossomCloud"
            transform={`translate(${c.x}, ${c.y}) scale(${c.s})`}
            fill={c.fill}
            fillOpacity={c.opacity}
          />
        ))}

        {/* Fine Scattered Blossom Speckles */}
        {[
          [495, 92, 4], [548, 132, 3.5], [585, 188, 3.2], [432, 245, 3.5],
          [315, 275, 3], [225, 315, 3.2], [512, 228, 3], [368, 44, 3.5],
          [145, 425, 3], [92, 535, 2.8],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#FFE4EE" fillOpacity="0.9" />
        ))}
      </svg>
    </div>
  );
}
