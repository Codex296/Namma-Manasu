import React from 'react';
import { ShieldAlert, PhoneCall } from 'lucide-react';

export default function CrisisBeacon({ onOpenCrisis }) {
  return (
    <aside aria-label="Crisis Support Quick Access" className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2">
      {/* Quick reassurance tooltip / pill on desktop */}
      <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/95 border border-terracotta-200 text-xs text-cocoa-700 shadow-warm-md backdrop-blur-sm pointer-events-none animate-bounce">
        <span className="w-2 h-2 rounded-full bg-terracotta-500 animate-ping" />
        <span>Overwhelmed? Free 24/7 help is right here</span>
      </div>

      {/* High-visibility warm crisis beacon button */}
      <button
        onClick={onOpenCrisis}
        className="flex items-center space-x-2.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-cream-100 font-semibold shadow-warm-lg hover:shadow-glow-terracotta transition-all transform hover:scale-105 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-terracotta-200"
        aria-label="Open emergency crisis support and verified helplines"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-peach-200 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cream-50"></span>
        </span>
        <ShieldAlert className="w-5 h-5 text-cream-100" />
        <span className="text-sm font-medium tracking-wide">Crisis Support</span>
        <PhoneCall className="w-4 h-4 text-peach-200 group-hover:rotate-12 transition-transform" />
      </button>
    </aside>
  );
}
