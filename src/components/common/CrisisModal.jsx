import React, { useState, useEffect } from 'react';
import { PhoneCall, X, Wind, ArrowRight, LifeBuoy } from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';

export default function CrisisModal({ isOpen, onClose, onNavigate }) {
  const [breathePhase, setBreathePhase] = useState('Inhale gently');
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    if (!isOpen) return;
    const phases = [
      { name: 'Inhale gently...', duration: 4 },
      { name: 'Hold softly...', duration: 4 },
      { name: 'Exhale slowly...', duration: 4 },
    ];
    let currentIdx = 0;
    let timer = 4;

    const interval = setInterval(() => {
      timer -= 1;
      if (timer <= 0) {
        currentIdx = (currentIdx + 1) % phases.length;
        timer = phases[currentIdx].duration;
        setBreathePhase(phases[currentIdx].name);
        audioEngine.playChime(currentIdx === 0 ? 528 : 432, 1.5);
      }
      setSecondsLeft(timer);
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-deep/40 backdrop-blur-sm">
      <div
        className="relative w-full max-w-xl bg-pure rounded-2xl shadow-calm-md border border-lavender-lilac overflow-hidden text-slate-deep"
        role="dialog"
        aria-modal="true"
        aria-labelledby="crisis-modal-title"
      >
        {/* Calm Header */}
        <div className="bg-lavender-mist px-6 py-4 flex items-center justify-between border-b border-lavender-lilac/60">
          <div className="flex items-center space-x-3">
            <LifeBuoy className="w-5 h-5 text-lavender-deep" />
            <div>
              <h2 id="crisis-modal-title" className="font-display font-semibold text-lg text-slate-deep">
                You Are Not Alone
              </h2>
              <p className="text-xs text-slate-soft">
                Free · Confidential · No login required
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close crisis support dialog"
            className="p-2 rounded-lg hover:bg-pure text-slate-soft hover:text-slate-deep transition-calm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <p className="text-sm leading-relaxed text-slate-deep">
            If things feel overwhelming right now, please take a slow breath. Verified human counselors are available 24/7 to listen without judgment.
          </p>

          {/* Gentle Breathing Pacer */}
          <div className="bg-cloud p-4 rounded-xl border border-sky-muted/50 flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-sky-pale flex items-center justify-center text-slate-deep">
                <Wind className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-muted uppercase tracking-wider">Pause & Breathe</p>
                <p className="text-sm font-semibold text-slate-deep">{breathePhase}</p>
              </div>
            </div>
            <div className="text-xl font-mono font-semibold text-lavender-deep px-3 py-1 bg-pure rounded-lg border border-lavender-lilac/50">
              00:0{secondsLeft}
            </div>
          </div>

          {/* Verified Helplines */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-muted uppercase tracking-wider">
              24/7 Verified Helplines
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="tel:14416"
                className="flex items-center justify-between p-4 bg-cloud rounded-xl border border-sky-muted/60 hover:bg-sky-pale/40 transition-calm"
              >
                <div>
                  <h3 className="font-semibold text-sm text-slate-deep">Tele-MANAS</h3>
                  <p className="text-xs text-slate-soft">Govt. of India · 24/7</p>
                </div>
                <div className="flex items-center space-x-1.5 text-lavender-deep font-semibold text-sm">
                  <PhoneCall className="w-4 h-4" />
                  <span>14416</span>
                </div>
              </a>

              <a
                href="tel:9999666555"
                className="flex items-center justify-between p-4 bg-cloud rounded-xl border border-lavender-lilac hover:bg-lavender-mist/60 transition-calm"
              >
                <div>
                  <h3 className="font-semibold text-sm text-slate-deep">Vandrevala Foundation</h3>
                  <p className="text-xs text-slate-soft">24/7 · Call / WhatsApp</p>
                </div>
                <div className="flex items-center space-x-1.5 text-lavender-deep font-semibold text-sm">
                  <PhoneCall className="w-4 h-4" />
                  <span>9999 666 555</span>
                </div>
              </a>
            </div>
          </div>

          {/* Emergency */}
          <div className="p-3.5 bg-sky-pale/40 border border-sky-muted/60 rounded-xl flex items-center justify-between text-xs text-slate-deep">
            <span>In immediate physical danger?</span>
            <a href="tel:112" className="font-semibold underline flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" /> Call 112 (Emergency)
            </a>
          </div>

          {/* Actions */}
          <div className="pt-1 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                onNavigate('crisis');
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-slate-deep hover:bg-slate-soft text-pure font-medium text-sm flex items-center justify-center space-x-2 transition-calm"
            >
              <span>Open Full Support & Safety Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl border border-lavender-lilac hover:bg-cloud text-slate-deep font-medium text-sm transition-calm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
