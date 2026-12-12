import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PARTICLES = [
  { id: 1, size: 12, x: '18%', y: '28%', duration: 9, delay: 0 },
  { id: 2, size: 18, x: '78%', y: '22%', duration: 11, delay: 1.2 },
  { id: 3, size: 10, x: '32%', y: '62%', duration: 10, delay: 0.6 },
  { id: 4, size: 14, x: '68%', y: '56%', duration: 12, delay: 2.0 },
  { id: 5, size: 8, x: '50%', y: '18%', duration: 8.5, delay: 0.8 },
];

export default function AtmosphericParticles() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-pure/50 blur-[1px]"
          style={{
            width: p.size,
            height: p.size,
            left: p.x,
            top: p.y,
          }}
          animate={{
            y: [0, -16, 0],
            opacity: [0.25, 0.6, 0.25],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
