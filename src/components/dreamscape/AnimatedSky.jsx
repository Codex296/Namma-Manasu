import React from 'react';

export default function AnimatedSky({ children, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          'linear-gradient(180deg, #9ECDF5 0%, #CDE7F5 32%, #F8FAFD 66%, #FCE6C8 90%, #F8E2D4 100%)',
      }}
    >
      {/* Subtle warm sunlight glow near the horizon */}
      <div
        className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-[680px] h-[320px] rounded-full opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,224,0.95) 0%, rgba(248,226,212,0.5) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
