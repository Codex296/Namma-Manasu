import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const WISTERIA_STRANDS = [
  { id: 1, left: '3%', height: 185, delay: 0, colors: ['#CBB8F0', '#D9C9F5', '#F5D9E9'] },
  { id: 2, left: '9%', height: 140, delay: 0.4, colors: ['#D9C9F5', '#E9DFF9', '#F8E3D5'] },
  { id: 3, left: '16%', height: 105, delay: 0.8, colors: ['#F5D9E9', '#D9C9F5', '#FFFFFF'] },
  { id: 4, left: '80%', height: 110, delay: 0.6, colors: ['#F5D9E9', '#D9C9F5', '#FFFFFF'] },
  { id: 5, left: '87%', height: 150, delay: 0.2, colors: ['#D9C9F5', '#E9DFF9', '#F8E3D5'] },
  { id: 6, left: '93%', height: 195, delay: 0.5, colors: ['#CBB8F0', '#D9C9F5', '#F5D9E9'] },
];

export default function WisteriaCanopy({ mouseOffset = { x: 0, y: 0 } }) {
  const shouldReduceMotion = useReducedMotion();
  const tx = shouldReduceMotion ? 0 : mouseOffset.x * -12;

  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden z-[4]"
      animate={{ x: tx }}
      transition={{ type: 'spring', stiffness: 40, damping: 22 }}
      aria-hidden="true"
    >
      {WISTERIA_STRANDS.map((strand) => (
        <div
          key={strand.id}
          className={`absolute top-0 origin-top ${shouldReduceMotion ? '' : 'animate-wisteria-sway'}`}
          style={{
            left: strand.left,
            animationDelay: `${strand.delay}s`,
          }}
        >
          <svg
            width="44"
            height={strand.height}
            viewBox={`0 0 44 ${strand.height}`}
            fill="none"
          >
            {/* Delicate vine stem */}
            <path
              d={`M22 0 Q18 ${strand.height * 0.4} 22 ${strand.height * 0.9}`}
              stroke="#8585B5"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            {/* Cascading wisteria blossoms */}
            {Array.from({ length: Math.floor(strand.height / 18) }).map((_, idx) => {
              const y = 10 + idx * 17;
              const taper = Math.max(0.45, 1 - idx / (strand.height / 15));
              const r = 8 * taper;
              const cx = 22 + (idx % 2 === 0 ? -4 : 4) * taper;
              const fill = strand.colors[idx % strand.colors.length];
              return (
                <g key={idx} opacity={0.88 - idx * 0.04}>
                  <circle cx={cx} cy={y} r={r} fill={fill} />
                  <circle cx={cx + 3} cy={y + 4} r={r * 0.72} fill="#FFFFFF" fillOpacity="0.45" />
                </g>
              );
            })}
          </svg>
        </div>
      ))}
    </motion.div>
  );
}
