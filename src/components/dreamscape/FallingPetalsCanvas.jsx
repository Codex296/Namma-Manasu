import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const PETAL_PALETTES = [
  ['#D9C9F5', '#F5D9E9'],
  ['#CBB8F0', '#FFFFFF'],
  ['#F5D9E9', '#F8E3D5'],
  ['#D7ECFA', '#E9DFF9'],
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
    const count = isMobile ? 18 : Math.min(42, Math.max(22, Math.floor((width * height) / 36000)));

    const petals = Array.from({ length: count }, () => {
      const z = Math.random();
      const palette = PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: 7 + z * z * 16,
        speedY: 16 + z * 34 + Math.random() * 8,
        swayAmp: 12 + Math.random() * 22,
        swayFreq: 0.5 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.7,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 1.0 + Math.random() * 1.8,
        colorA: palette[0],
        colorB: palette[1],
      };
    });

    let lastTime = performance.now();

    const drawPetal = (p) => {
      const scaleX = 0.35 + 0.65 * Math.abs(Math.cos(p.flip));
      const alpha = (0.45 + p.z * 0.4) * (0.6 + 0.4 * Math.abs(Math.cos(p.flip)));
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

      ctx.beginPath();
      ctx.moveTo(0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.45, -s * 0.25, s * 0.35, s * 0.35, 0, s * 0.5);
      ctx.bezierCurveTo(-s * 0.35, s * 0.35, -s * 0.45, -s * 0.25, 0, -s * 0.45);
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.phase += p.swayFreq * dt;
        p.y += p.speedY * dt;
        p.x += Math.sin(p.phase) * p.swayAmp * dt;
        p.rot += p.rotSpeed * dt;
        p.flip += p.flipSpeed * dt;

        if (p.y > height + 30) {
          p.y = -30 - Math.random() * 80;
          p.x = Math.random() * width;
        }
        if (p.x > width + 30) p.x = -30;
        if (p.x < -30) p.x = width + 30;

        drawPetal(p);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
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
