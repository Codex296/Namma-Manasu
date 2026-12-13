import React from 'react';
import { ArrowRight, Wind, Compass, BookOpen, BrainCircuit, Users } from 'lucide-react';
import DreamscapeHero from '../../components/dreamscape/DreamscapeHero';
import DreamscapeSection from '../../components/dreamscape/DreamscapeSection';

export default function HomePage({ onNavigate, onOpenCrisis }) {
  return (
    <div className="space-y-20 sm:space-y-24 pb-12">
      {/* 1. Immersive Dreamscape Arch Hero */}
      <DreamscapeHero onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />

      {/* 2. Calm Editorial Selection of Wellbeing Resources */}
      <DreamscapeSection className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
            <span className="inline-flex items-center text-xs font-semibold text-lavender-periwinkle pt-1">
              Open tools <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </button>

          <button
            onClick={() => onNavigate('lifestyle')}
            className="text-left p-6 rounded-2xl bg-pure border border-lavender-lilac/60 hover:border-lavender-periwinkle transition-calm space-y-3 shadow-calm-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-lavender-mist flex items-center justify-center text-slate-deep">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-lg text-slate-deep">
              Student Wellbeing
            </h3>
            <p className="text-xs text-slate-soft leading-relaxed">
              Study-life balance planner, digital wellbeing habits, and daily rhythm guides.
            </p>
            <span className="inline-flex items-center text-xs font-semibold text-lavender-periwinkle pt-1">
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
            <span className="inline-flex items-center text-xs font-semibold text-lavender-periwinkle pt-1">
              Read library <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </button>
        </div>
      </DreamscapeSection>

      {/* MANASU BUDDY Feature Section */}
      <DreamscapeSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-sky-pale/55 border border-sky-muted/70 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-lavender-periwinkle">
              <Users className="w-4 h-4" />
              <span>MANASU BUDDY</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-slate-deep">
              Find Your People. Feel Less Alone.
            </h2>
            <p className="text-sm text-slate-soft leading-relaxed">
              Sometimes, having someone beside you changes everything. Connect with verified college peers who share your interests, study habits, and campus spaces.
            </p>
          </div>
          <button
            onClick={() => onNavigate('buddy')}
            className="px-6 py-3 rounded-full bg-slate-deep hover:bg-slate-soft text-pure font-semibold text-sm transition-calm shrink-0 self-start md:self-center shadow-calm-sm"
          >
            Explore Manasu Buddy
          </button>
        </div>
      </DreamscapeSection>

      {/* 3. Subtle Introduction to MANASU EARLY SUPPORT */}
      <DreamscapeSection className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-lavender-mist/70 border border-lavender-lilac/70 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-lavender-periwinkle">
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
            className="px-5 py-2.5 rounded-full bg-pure hover:bg-cloud text-slate-deep border border-lavender-lilac font-semibold text-sm transition-calm shrink-0 self-start md:self-center shadow-calm-sm"
          >
            Learn about the research
          </button>
        </div>
      </DreamscapeSection>

      {/* MANASU BUDDY Feature Section */}
      <DreamscapeSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-sky-pale/55 border border-sky-muted/70 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-lavender-periwinkle">
              <Users className="w-4 h-4" />
              <span>MANASU BUDDY</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-slate-deep">
              Find Your People. Feel Less Alone.
            </h2>
            <p className="text-sm text-slate-soft leading-relaxed">
              Sometimes, having someone beside you changes everything. Connect with verified college peers who share your interests, study habits, and campus spaces.
            </p>
          </div>
          <button
            onClick={() => onNavigate('buddy')}
            className="px-6 py-3 rounded-full bg-slate-deep hover:bg-slate-soft text-pure font-semibold text-sm transition-calm shrink-0 self-start md:self-center shadow-calm-sm"
          >
            Explore Manasu Buddy
          </button>
        </div>
      </DreamscapeSection>
    </div>
  );
}
