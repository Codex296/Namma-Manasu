import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, LifeBuoy, Heart } from 'lucide-react';
import AnimatedSky from './AnimatedSky';
import FloatingClouds from './FloatingClouds';
import AtmosphericParticles from './AtmosphericParticles';
import ParallaxArch from './ParallaxArch';
import WisteriaCanopy from './WisteriaCanopy';
import SoftButton from './SoftButton';

export default function DreamscapeHero({ onNavigate, onOpenCrisis }) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x, y });
  };

  return (
    <AnimatedSky className="min-h-[88vh] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-16 pb-12">
      <div
        onMouseMove={handleMouseMove}
        className="absolute inset-0"
      >
        <FloatingClouds />
        <AtmosphericParticles />
        <ParallaxArch mouseOffset={mouseOffset} />
        <WisteriaCanopy mouseOffset={mouseOffset} />
      </div>

      {/* Central Arched Composition */}
      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6 pt-6">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-pure/95 drop-shadow-sm"
        >
          NAMMA MANASU · STUDENT SANCTUARY
        </motion.p>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-[64px] font-display font-semibold text-pure leading-[1.08] tracking-tight drop-shadow-sm"
        >
          A little more understood.
          <br />
          A little less alone.
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-pure/95 max-w-lg mx-auto leading-relaxed font-medium drop-shadow-sm"
        >
          Your peaceful space to check in with yourself, find support and take things one day at a time.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <SoftButton variant="primary" onClick={() => onNavigate('journal')}>
            <span>Take a moment</span>
            <ArrowRight className="w-4 h-4" />
          </SoftButton>

          <SoftButton variant="secondary" onClick={onOpenCrisis}>
            <LifeBuoy className="w-4 h-4" />
            <span>Find support</span>
          </SoftButton>
        </motion.div>

        {/* Gentle Floating Check-In Preview Card */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="pt-6"
        >
          <button
            onClick={() => onNavigate('journal')}
            className="mx-auto w-full max-w-xs p-5 rounded-3xl bg-pure/75 hover:bg-pure/90 backdrop-blur-md border border-pure/80 shadow-glass transition-calm text-center space-y-2 animate-float-gentle"
          >
            <div className="flex items-center justify-center space-x-1.5 text-[11px] font-semibold uppercase tracking-wider text-lavender-periwinkle">
              <Heart className="w-3.5 h-3.5 fill-lavender-periwinkle" />
              <span>Gentle Check-In</span>
            </div>
            <p className="font-display font-semibold text-base text-slate-deep">
              How do you feel today?
            </p>
            <p className="text-xs text-slate-soft">
              Private · No login · Take your time
            </p>
          </button>
        </motion.div>
      </div>
    </AnimatedSky>
  );
}
