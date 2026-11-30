import React from 'react';
import { Heart, ShieldAlert, PhoneCall, Lock, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { BRAND } from '../../constants/tokens';

export default function Footer({ onNavigate, onOpenCrisis }) {
  return (
    <footer className="bg-cocoa-900 text-cream-100 border-t border-cocoa-700 mt-24">
      {/* Emergency Lifeline Strip */}
      <div className="bg-terracotta-600 px-4 py-4 sm:py-5 border-b border-terracotta-700">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-cream-100 text-terracotta-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-cream-50">In crisis or experiencing thoughts of suicide?</p>
              <p className="text-xs text-peach-100">
                You never have to suffer alone. Free, confidential support is available 24/7.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:14416"
              className="px-4 py-2 rounded-xl bg-cream-100 hover:bg-cream-50 text-terracotta-700 font-bold text-xs sm:text-sm flex items-center space-x-2 shadow-warm-sm transition"
            >
              <PhoneCall className="w-4 h-4 text-terracotta-600" />
              <span>Tele-MANAS: 14416</span>
            </a>
            <a
              href="tel:9999666555"
              className="px-4 py-2 rounded-xl bg-terracotta-700 hover:bg-terracotta-800 text-cream-50 font-bold text-xs sm:text-sm flex items-center space-x-2 border border-terracotta-400 transition"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Vandrevala: 9999 666 555</span>
            </a>
            <button
              onClick={onOpenCrisis}
              className="px-4 py-2 rounded-xl bg-peach-200 hover:bg-peach-300 text-cocoa-900 font-bold text-xs sm:text-sm transition"
            >
              More Lifelines
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Identity Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-terracotta-500 flex items-center justify-center text-cream-50">
                <Heart className="w-5 h-5 fill-cream-100 text-cream-100" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-cream-50">
                {BRAND.name}
              </span>
            </div>
            <p className="text-sm italic text-peach-200">
              "{BRAND.tagline}"
            </p>
            <p className="text-xs text-cocoa-200 leading-relaxed max-w-sm">
              A gentle, warm, student-first sanctuary built to hold you when academia and life feel suffocating.
              Private journaling, evidence-based grounding, and direct connections to verified lifelines.
            </p>
            <div className="flex items-center space-x-2 text-xs text-sage-soft pt-2">
              <Lock className="w-4 h-4 text-sage-muted" />
              <span>100% Client-Side Privacy • Zero Server Data Retention</span>
            </div>
          </div>

          {/* Core Support Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-peach-200 mb-4">
              Crisis & Helplines
            </h4>
            <ul className="space-y-2.5 text-xs text-cocoa-200">
              <li>
                <button onClick={() => onNavigate('crisis')} className="hover:text-cream-50 transition">
                  Emergency Support Hub
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('helplines')} className="hover:text-cream-50 transition">
                  Verified Helpline Directory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('crisis')} className="hover:text-cream-50 transition">
                  Personal Safety Plan Builder
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('helplines')} className="hover:text-cream-50 transition">
                  What Happens When You Call
                </button>
              </li>
            </ul>
          </div>

          {/* Student Lifestyle & Wellbeing */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-peach-200 mb-4">
              Student Life & Habits
            </h4>
            <ul className="space-y-2.5 text-xs text-cocoa-200">
              <li>
                <button onClick={() => onNavigate('lifestyle')} className="hover:text-cream-50 transition">
                  Study-Life Balance Planner
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lifestyle')} className="hover:text-cream-50 transition">
                  Digital Wellbeing & Screen Mirror
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lifestyle')} className="hover:text-cream-50 transition">
                  Wellness Micro-Cards
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lifestyle')} className="hover:text-cream-50 transition">
                  Student Survival Toolkits
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lifestyle')} className="hover:text-cream-50 transition">
                  Daily Rhythm & Hostel Nutrition
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tools')} className="hover:text-cream-50 transition">
                  Box Breathing & Somatic Tools
                </button>
              </li>
            </ul>
          </div>

          {/* Ethics & Project Pillars */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-peach-200 mb-4">
              About & Trust
            </h4>
            <ul className="space-y-2.5 text-xs text-cocoa-200">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-cream-50 transition">
                  Our Mission & Team Pillars
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('resources')} className="hover:text-cream-50 transition">
                  Student Stories & Guides
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-cream-50 transition">
                  Privacy Policy (Client-Only)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-cream-50 transition">
                  Contact & Peer Feedback
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Modular Architecture Banner */}
        <div className="mt-12 pt-8 border-t border-cocoa-800">
          <p className="text-[11px] font-semibold text-peach-200/90 uppercase tracking-wider mb-3">
            Modular Architecture Prepared for 4-Developer Independent Expansion:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-cocoa-300">
            <div className="p-3 bg-cocoa-800/60 rounded-xl border border-cocoa-700/60">
              <span className="text-terracotta-400 font-bold block mb-1">Pillar 1</span>
              <span>Crisis Support & Lifelines</span>
            </div>
            <div className="p-3 bg-cocoa-800/60 rounded-xl border border-cocoa-700/60">
              <span className="text-lavender-soft font-bold block mb-1">Pillar 2</span>
              <span>Emotional Check-in & Journal</span>
            </div>
            <div className="p-3 bg-cocoa-800/60 rounded-xl border border-cocoa-700/60">
              <span className="text-sage-soft font-bold block mb-1">Pillar 3</span>
              <span>Somatic Tools & Soundscapes</span>
            </div>
            <div className="p-3 bg-cocoa-800/60 rounded-xl border border-cocoa-700/60">
              <span className="text-rose-soft font-bold block mb-1">Pillar 4</span>
              <span>Student Life, Habits & Stories</span>
            </div>
          </div>
        </div>

        {/* Important Ethical & Medical Disclaimer */}
        <div className="mt-8 p-4 rounded-2xl bg-cocoa-950/60 border border-cocoa-800 text-[11px] text-cocoa-400 leading-relaxed">
          <p className="font-semibold text-cocoa-300 mb-1">Medical & Safety Notice:</p>
          NAMMA MANASU is an educational and peer-support digital platform. We do not provide clinical psychiatric diagnosis, predict suicidal risk, prescribe medications, or replace certified clinical psychologists or physicians. We never provide self-harm instructions. In case of immediate physical emergency or medical crisis, please call 112 or visit the nearest hospital emergency department immediately.
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 pt-6 border-t border-cocoa-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-cocoa-400 gap-2">
          <p>© {new Date().getFullYear()} NAMMA MANASU. Dedicated to student mental wellness across all institutions.</p>
          <p className="text-peach-200/80">All UI Text in English Only • Built with care.</p>
        </div>
      </div>
    </footer>
  );
}
