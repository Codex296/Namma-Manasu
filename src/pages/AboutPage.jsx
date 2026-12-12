import React from 'react';
import { 
  Heart, 
  ShieldCheck, 
  Users, 
  Code2, 
  Lock, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { BRAND, ARCHITECTURE_PILLARS } from '../constants/tokens';

export default function AboutPage({ onNavigate, onOpenCrisis }) {
  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 animate-fadeIn">
      
      {/* Hero */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-mist text-slate-deep text-xs font-semibold">
          <Heart className="w-4 h-4 fill-terracotta-500 text-lavender-deep" />
          <span>Our Vision & Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-deep leading-tight">
          About NAMMA MANASU
        </h1>
        <p className="text-lg text-slate-deep font-serif italic">
          "{BRAND.tagline}"
        </p>
        <p className="text-sm sm:text-base text-slate-soft leading-relaxed">
          NAMMA MANASU ("Our Mind" / "Our Heart") is a student-first mental wellness sanctuary engineered to provide instant, unencumbered emotional shelter, somatic grounding tools, and verified 24/7 lifelines for university and college students.
        </p>
      </section>

      {/* Why We Built This */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
        <h2 className="text-2xl font-display font-bold text-slate-deep">
          The Reality of Student Mental Health
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-slate-soft leading-relaxed">
          <p>
            Higher education environments across India and the globe have become intensely competitive crucibles. 
            Students carry the combined weight of academic backlogs, financial sacrifices from parents, hostel isolation, 
            and the silent dread of imposter syndrome. 
          </p>
          <p>
            Too often, existing mental health platforms resemble clinical, sterile hospital portals or require credit card logins, 
            cumbersome registrations, and tracking analytics. When a student is crying at 3:00 AM on a hostel terrace, they need 
            zero friction: immediate, warm reassurance, and a direct human connection.
          </p>
        </div>
      </section>

      {/* 4-Developer Architecture Blueprint */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold">
            <Code2 className="w-4 h-4" />
            <span>Modular Engineering Structure</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-deep">
            Engineered for 4 Independent Developers
          </h2>
          <p className="text-xs sm:text-sm text-slate-soft max-w-3xl">
            NAMMA MANASU is built as one unified website, not four fragmented apps. 
            Its architecture separates concerns cleanly into four modular pillars so four developers can independently refine, test, and expand features without merge conflicts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARCHITECTURE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg text-xs font-bold bg-lavender-mist text-slate-deep">
                  {pillar.dev}
                </span>
                <span className="text-xs font-mono text-slate-muted">
                  src/modules/{pillar.route}/
                </span>
              </div>

              <h3 className="text-xl font-display font-bold text-slate-deep">
                {pillar.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-soft leading-relaxed">
                {pillar.description}
              </p>

              <button
                onClick={() => onNavigate(pillar.route)}
                className="text-xs font-bold text-lavender-deep hover:text-slate-deep flex items-center space-x-1 pt-2"
              >
                <span>Explore This Module</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Ethics & Non-Diagnostic Charter */}
      <section className="bg-pure rounded-3xl p-6 sm:p-10 border border-lavender-lilac/70 space-y-6">
        <div className="flex items-center space-x-3 text-lavender-deep">
          <ShieldCheck className="w-6 h-6" />
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-deep">
            Ethical & Clinical Boundaries
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-deep">
          <div className="p-4 rounded-2xl bg-white border border-lavender-lilac/70 space-y-2">
            <h4 className="font-bold text-slate-deep text-sm">Non-Diagnostic Stance</h4>
            <p className="leading-relaxed">
              We never diagnose psychiatric disorders, assign medical labels, or predict suicide risk using algorithms. We respect that diagnosis belongs solely in the hands of licensed clinicians.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-lavender-lilac/70 space-y-2">
            <h4 className="font-bold text-slate-deep text-sm">No Commercial Monetization</h4>
            <p className="leading-relaxed">
              Crisis lifelines and mental wellness tools will never be locked behind subscriptions, signups, or paywalls. No student in crisis will ever see a paywall.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-lavender-lilac/70 space-y-2">
            <h4 className="font-bold text-slate-deep text-sm">No Self-Harm Instruction</h4>
            <p className="leading-relaxed">
              In accordance with ethical suicide prevention protocols, we never describe, discuss, or facilitate means or methods of self-harm.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
