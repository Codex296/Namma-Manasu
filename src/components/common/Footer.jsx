import React from 'react';
import { Heart } from 'lucide-react';
import { BRAND } from '../../constants/tokens';

export default function Footer({ onNavigate, onOpenCrisis }) {
  return (
    <footer className="relative z-20 bg-pure/90 backdrop-blur-sm border-t border-lavender-lilac/60 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-2">
              <Heart className="w-4 h-4 fill-lavender-periwinkle text-lavender-periwinkle" />
              <span className="font-display text-lg font-semibold text-slate-deep">
                {BRAND.name}
              </span>
            </div>
            <p className="text-sm text-slate-soft italic font-serif">
              "{BRAND.tagline}"
            </p>
            <p className="text-xs text-slate-muted max-w-sm leading-relaxed">
              A quiet, student-focused mental wellness space. Private by design, non-diagnostic, and free to use.
            </p>
          </div>

          {/* Support */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-deep">
              Support
            </h4>
            <ul className="space-y-2 text-xs text-slate-soft">
              <li>
                <button onClick={onOpenCrisis} className="hover:text-slate-deep transition-calm">
                  Immediate Crisis Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('helplines')} className="hover:text-slate-deep transition-calm">
                  Verified Helpline Directory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('resources')} className="hover:text-slate-deep transition-calm">
                  Guides & Student Stories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('buddy')} className="hover:text-slate-deep transition-calm">
                  MANASU BUDDY
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tools')} className="hover:text-slate-deep transition-calm">
                  Self-Help Tools
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lifestyle')} className="hover:text-slate-deep transition-calm">
                  Study-Life Planner
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('early-support')} className="hover:text-slate-deep transition-calm">
                  MANASU EARLY SUPPORT (ML)
                </button>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-deep">
              Information
            </h4>
            <ul className="space-y-2 text-xs text-slate-soft">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-slate-deep transition-calm">
                  About NAMMA MANASU
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-slate-deep transition-calm">
                  Privacy & Data Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-slate-deep transition-calm">
                  Contact & Feedback
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-lavender-lilac/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-muted">
          <p>Educational & peer-support platform. Not a substitute for professional medical or psychiatric care.</p>
          <p>© {new Date().getFullYear()} NAMMA MANASU</p>
        </div>
      </div>
    </footer>
  );
}
