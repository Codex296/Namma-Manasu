import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { COMFORT_QUOTES } from '../../constants/quotesData';

export default function ComfortQuote() {
  const [index, setIndex] = useState(0);
  const quote = COMFORT_QUOTES[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % COMFORT_QUOTES.length);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-pure/80 border border-lavender-lilac/60 text-center space-y-3 max-w-2xl mx-auto">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-lavender-periwinkle">
        A Thought to Hold On To
      </p>
      <p className="text-base sm:text-lg font-serif italic text-slate-deep leading-relaxed">
        "{quote.text}"
      </p>
      <div className="flex items-center justify-center space-x-3 pt-1">
        <span className="text-xs text-slate-muted">— {quote.attribution}</span>
        <button
          onClick={handleNext}
          className="text-xs font-semibold text-lavender-periwinkle hover:text-slate-deep inline-flex items-center space-x-1 transition-calm"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Another thought</span>
        </button>
      </div>
    </div>
  );
}
