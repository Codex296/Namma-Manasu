import React from 'react';
import { ArrowRight, BookHeart, LifeBuoy, Wind, Compass, BookOpen, BrainCircuit } from 'lucide-react';
import { BRAND } from '../../constants/tokens';

export default function HomePage({ onNavigate, onOpenCrisis }) {
  return (
    <div className="space-y-20 sm:space-y-28 pb-12">
      {/* 1. Spacious, Calm Hero Section */}
      <section className="relative pt-14 pb-16 sm:pt-24 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-lavender-mist/60 via-cloud to-cloud border-b border-lavender-lilac/40">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-lavender-deep">
            Student Mental Wellness Space
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-semibold text-slate-deep leading-[1.15]">
            A quiet place to pause, breathe, and feel heard.
          </h1>

          <p className="text-lg sm:text-xl font-serif italic text-slate-soft">
            {BRAND.tagline}
          </p>

          <p className="text-base text-slate-soft max-w-xl mx-auto leading-relaxed">
            Whatever you are carrying today—exam pressure, loneliness, or quiet exhaustion—you are welcome here. No judgment, no login, and free support whenever you need it.
          </p>

          {/* One primary action for Check-in, one clear way to Find Support */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onNavigate('journal')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-deep hover:bg-slate-soft text-pure font-semibold text-sm transition-calm flex items-center justify-center space-x-2 shadow-calm-sm"
            >
              <BookHeart className="w-4 h-4" />
              <span>Start Emotional Check-in</span>
            </button>

            <button
              onClick={onOpenCrisis}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-sky-pale hover:bg-sky-light text-slate-deep border border-sky-muted/70 font-semibold text-sm transition-calm flex items-center justify-center space-x-2"
            >
              <LifeBuoy className="w-4 h-4 text-lavender-deep" />
              <span>Find Support Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Calm Editorial Selection of Wellbeing Resources */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-deep">
            Gentle tools for your day
          </h2>
          <p className="text-sm text-slate-soft leading-relaxed">
            Take what helps right now, at your own pace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => onNavigate('tools')}
            className="text-left p-6 rounded-2xl bg-pure border border-lavender-lilac/60 hover:border-lavender-periwinkle transition-calm space-y-3 shadow-calm-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-pale flex items-center justify-center text-slate-deep">
              <Wind className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-lg text-slate-deep">
              Self-help & Grounding
            </h3>
            <p className="text-xs text-slate-soft leading-relaxed">
              Paced breathing, 5-4-3-2-1 sensory grounding, and a quiet study timer.
            </p>
            <span className="inline-flex items-center text-xs font-semibold text-lavender-deep pt-1">
              Open tools <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </button>

          <button
            onClick={() => onNavigate('lifestyle')}
            className="text-left p-6 rounded-2xl bg-pure border border-lavender-lilac/60 hover:border-lavender-periwinkle transition-calm space-y-3 shadow-calm-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-lavender-mist flex items-center justify-center text-lavender-deep">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-lg text-slate-deep">
              Student Wellbeing
            </h3>
            <p className="text-xs text-slate-soft leading-relaxed">
              Study-life balance planner, digital wellbeing habits, and daily rhythm guides.
            </p>
            <span className="inline-flex items-center text-xs font-semibold text-lavender-deep pt-1">
              Explore habits <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </button>

          <button
            onClick={() => onNavigate('resources')}
            className="text-left p-6 rounded-2xl bg-pure border border-lavender-lilac/60 hover:border-lavender-periwinkle transition-calm space-y-3 shadow-calm-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-pale flex items-center justify-center text-slate-deep">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-lg text-slate-deep">
              Guides & Stories
            </h3>
            <p className="text-xs text-slate-soft leading-relaxed">
              Practical articles on exam stress, burnout, and anonymized student voices.
            </p>
            <span className="inline-flex items-center text-xs font-semibold text-lavender-deep pt-1">
              Read library <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </button>
        </div>
      </section>

      {/* 3. Subtle Introduction to MANASU EARLY SUPPORT */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-lavender-mist/60 border border-lavender-lilac/70 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-lavender-deep">
              <BrainCircuit className="w-4 h-4" />
              <span>Research Prototype</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-slate-deep">
              MANASU EARLY SUPPORT
            </h2>
            <p className="text-sm text-slate-soft leading-relaxed">
              An explainable, privacy-first research module exploring whether changes in voluntary weekly check-ins can help identify when students may want additional support.
            </p>
          </div>
          <button
            onClick={() => onNavigate('early-support')}
            className="px-5 py-2.5 rounded-xl bg-pure hover:bg-cloud text-slate-deep border border-lavender-lilac font-semibold text-sm transition-calm shrink-0 self-start md:self-center"
          >
            Learn about the research
          </button>
        </div>
      </section>
    </div>
  );
}
