import React from 'react';

export default function AnimatedSky({ children, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          'linear-gradient(180deg, #F8E2D4 0%, #F6DDE7 28%, #CDE7F5 62%, #BBD7EE 82%, #DCD3F0 100%)',
      }}
    >
      {/* Subtle warm sunlight glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full opacity-70 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(248,226,212,0.35) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
