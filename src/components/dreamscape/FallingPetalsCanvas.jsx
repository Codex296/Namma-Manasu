import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const PETAL_PALETTES = [
  ['#FFC2DE', '#FFFFFF'],
  ['#F5D9E9', '#FFEBF3'],
  ['#F2A8C2', '#FFD6E7'],
  ['#FFD6E7', '#FFF5F9'],
];

export default function FallingPetalsCanvas() {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 768;
    const count = isMobile ? 20 : Math.min(48, Math.max(26, Math.floor((width * height) / 32000)));

    const spawnPetal = (initial = false) => {
      const z = Math.random();
      const palette = PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];
      // Half the petals drift inward from the left-side cherry blossom branches
      const fromLeftBranch = Math.random() < 0.55;
      return {
        x: fromLeftBranch ? Math.random() * (width * 0.36) : Math.random() * width,
        y: initial ? Math.random() * height : -20 - Math.random() * 120,
        z,
        size: 6 + z * z * 13,
        speedY: 16 + z * 30 + Math.random() * 8,
        breezeX: fromLeftBranch ? 12 + z * 18 : 4 + Math.random() * 10,
        swayAmp: 10 + Math.random() * 18,
        swayFreq: 0.5 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.8,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 1.0 + Math.random() * 1.6,
        colorA: palette[0],
        colorB: palette[1],
      };
    };

    const petals = Array.from({ length: count }, () => spawnPetal(true));
    let lastTime = performance.now();

    const drawPetal = (p) => {
      const scaleX = 0.35 + 0.65 * Math.abs(Math.cos(p.flip));
      const alpha = (0.42 + p.z * 0.42) * (0.6 + 0.4 * Math.abs(Math.cos(p.flip)));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(scaleX, 1);
      ctx.globalAlpha = alpha;

      const s = p.size;
      const grad = ctx.createLinearGradient(0, -s * 0.5, 0, s * 0.5);
      grad.addColorStop(0, p.colorB);
      grad.addColorStop(1, p.colorA);
      ctx.fillStyle = grad;

      // Cherry blossom petal with subtle tip notch
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.36);
      ctx.lineTo(s * 0.14, -s * 0.46);
      ctx.bezierCurveTo(s * 0.48, -s * 0.2, s * 0.36, s * 0.36, 0, s * 0.5);
      ctx.bezierCurveTo(-s * 0.36, s * 0.36, -s * 0.48, -s * 0.2, -s * 0.14, -s * 0.46);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      if (document.hidden) {
        lastTime = now;
        animId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.phase += p.swayFreq * dt;
        p.y += p.speedY * dt;
        p.x += (p.breezeX + Math.sin(p.phase) * p.swayAmp) * dt;
        p.rot += p.rotSpeed * dt;
        p.flip += p.flipSpeed * dt;

        if (p.y > height + 30 || p.x > width + 40) {
          petals[i] = spawnPetal(false);
        } else {
          drawPetal(p);
        }
      }

      animId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[5]"
      aria-hidden="true"
    />
  );
}
