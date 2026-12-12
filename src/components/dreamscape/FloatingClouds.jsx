import React from 'react';

export default function FloatingClouds() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Back layer cloud - slow */}
      <svg
        viewBox="0 0 1200 320"
        className="absolute top-12 -left-16 w-[115%] opacity-55 animate-cloud-slow"
        fill="none"
      >
        <path
          d="M0 240 C120 190, 240 210, 360 175 C470 140, 560 175, 680 160 C820 142, 920 190, 1060 168 C1130 156, 1175 180, 1200 195 L1200 320 L0 320 Z"
          fill="url(#cloudGrad1)"
        />
        <defs>
          <linearGradient id="cloudGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#EEE8F8" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Mid layer cloud - reverse drift */}
      <svg
        viewBox="0 0 1200 300"
        className="absolute bottom-24 -right-12 w-[112%] opacity-65 animate-cloud-reverse"
        fill="none"
      >
        <path
          d="M0 210 C150 165, 290 210, 440 160 C560 120, 680 185, 810 150 C940 115, 1080 175, 1200 155 L1200 300 L0 300 Z"
          fill="url(#cloudGrad2)"
        />
        <defs>
          <linearGradient id="cloudGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F6DDE7" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#DCD3F0" stopOpacity="0.25" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft foreground mist */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(248, 250, 253, 0.85) 100%)',
        }}
      />
    </div>
  );
}
