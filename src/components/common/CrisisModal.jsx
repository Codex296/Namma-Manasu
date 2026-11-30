import React, { useState, useEffect } from 'react';
import { PhoneCall, HeartHandshake, ShieldAlert, X, Wind, ArrowRight } from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';

export default function CrisisModal({ isOpen, onClose, onNavigate }) {
  const [breathePhase, setBreathePhase] = useState('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);

  // Calming 4-4-4 cycle for immediate de-escalation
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cocoa-900/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-cream-100 rounded-3xl shadow-warm-lg border border-terracotta-200 overflow-hidden text-cocoa-600"
        role="dialog"
        aria-modal="true"
        aria-labelledby="crisis-modal-title"
      >
        {/* Top Emergency Reassurance Strip */}
        <div className="bg-terracotta-500 text-cream-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ShieldAlert className="w-6 h-6 text-peach-200 animate-pulse" />
            <div>
              <h2 id="crisis-modal-title" className="font-semibold text-lg text-cream-50">
                You Are Not Alone. We Are Right Here With You.
              </h2>
              <p className="text-xs text-peach-100">
                100% Free • Confidential • No Login • No Judgment
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close crisis support popup"
            className="p-2 rounded-full hover:bg-terracotta-600 text-cream-200 hover:text-cream-50 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
          {/* Grounding Message */}
          <div className="bg-peach-100/60 p-4 rounded-2xl border border-peach-200">
            <p className="text-sm sm:text-base leading-relaxed text-cocoa-700">
              If your chest feels tight, your thoughts are racing, or you are thinking of ending your life, 
              <strong> please pause with us for just three minutes.</strong> You don't have to carry this immense weight by yourself.
            </p>
          </div>

          {/* Micro Grounding Pacer */}
          <div className="bg-cream-50 p-4 rounded-2xl border border-sage-soft/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center text-sage-dark animate-pulse">
                <Wind className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-cocoa-400 uppercase tracking-wider">Grounding Breath</p>
                <p className="text-base font-semibold text-cocoa-800">{breathePhase}</p>
              </div>
            </div>
            <div className="text-2xl font-mono font-bold text-terracotta-600 px-4 py-1 bg-peach-100 rounded-xl">
              00:0{secondsLeft}
            </div>
          </div>

          {/* Primary One-Tap Helplines */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-cocoa-500 uppercase tracking-wider">
              Immediate Free Helplines (Tap to Call Instantly)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="tel:14416"
                className="flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-terracotta-400 hover:border-terracotta-600 hover:bg-peach-50/50 shadow-warm-sm transition group"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-terracotta-100 text-terracotta-700 mb-1">
                    National Govt Lifeline
                  </span>
                  <h3 className="font-bold text-cocoa-800 group-hover:text-terracotta-700">Tele-MANAS</h3>
                  <p className="text-xs text-cocoa-500">24/7 • Free • NIMHANS Backed</p>
                </div>
                <div className="flex items-center space-x-2 text-terracotta-600 font-bold">
                  <PhoneCall className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>14416</span>
                </div>
              </a>

              <a
                href="tel:9999666555"
                className="flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-rose-muted/60 hover:border-rose-muted hover:bg-peach-50/50 shadow-warm-sm transition group"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-rose-light text-cocoa-800 mb-1">
                    Student Counseling
                  </span>
                  <h3 className="font-bold text-cocoa-800 group-hover:text-terracotta-700">Vandrevala Foundation</h3>
                  <p className="text-xs text-cocoa-500">24/7 • Free • Call or WhatsApp</p>
                </div>
                <div className="flex items-center space-x-2 text-terracotta-600 font-bold text-sm">
                  <PhoneCall className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>9999 666 555</span>
                </div>
              </a>
            </div>
          </div>

          {/* Immediate Danger Note */}
          <div className="p-3 bg-red-50/70 border border-red-200/80 rounded-xl flex items-center justify-between text-xs text-red-900">
            <span>If someone is in immediate physical danger or requires medical rescue:</span>
            <a href="tel:112" className="ml-2 font-bold underline flex items-center gap-1 hover:text-red-700">
              <PhoneCall className="w-3.5 h-3.5" /> Call 112 (National Emergency)
            </a>
          </div>

          {/* Action Links */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                onNavigate('crisis');
              }}
              className="flex-1 py-3 px-5 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-medium text-sm flex items-center justify-center space-x-2 shadow-warm-sm transition"
            >
              <span>Open Full Crisis Hub & Safety Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="py-3 px-5 rounded-2xl border border-cocoa-200 hover:bg-cream-200/60 text-cocoa-700 font-medium text-sm transition"
            >
              Return to Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
