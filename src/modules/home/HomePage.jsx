import React, { useState } from 'react';
import { 
  Heart, 
  ShieldAlert, 
  PhoneCall, 
  Wind, 
  BookHeart, 
  Headphones, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Users, 
  Lock, 
  ChevronRight,
  BookOpen,
  Smile,
  AlertTriangle,
  Smartphone,
  Clock,
  Moon,
  Sun
} from 'lucide-react';
import { BRAND } from '../../constants/tokens';
import { MOOD_LEVELS } from '../../constants/promptsData';
import { HELPLINES_DATA } from '../../constants/helplinesData';
import { STORIES_DATA } from '../../constants/storiesData';

export default function HomePage({ onNavigate, onOpenCrisis }) {
  const [activeMood, setActiveMood] = useState(null);

  return (
    <div className="space-y-16 sm:space-y-24 animate-fadeIn">
      
      {/* 1. Hero Section: Emotional Warmth & Direct Sanctuary */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-peach-100 text-terracotta-700 text-xs font-semibold shadow-warm-sm border border-peach-200">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 animate-pulse" />
              <span>A Safe Digital Sanctuary for Students</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-bold text-cocoa-900 leading-[1.15] tracking-tight">
              You don’t have to carry this all alone.
            </h1>

            <p className="text-lg sm:text-xl text-terracotta-700 font-serif italic">
              "{BRAND.tagline}"
            </p>

            <p className="text-base sm:text-lg text-cocoa-600 leading-relaxed max-w-2xl font-normal">
              Whether you are overwhelmed by exam backlogs, paralyzed by anxiety in your hostel room, or having thoughts of wanting to give up entirely—this space was built to hold you. Free, anonymous, and right here.
            </p>

            {/* Quick Hero Actions */}
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={onOpenCrisis}
                className="px-6 py-4 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-sm sm:text-base shadow-warm-md hover:shadow-glow-terracotta transition transform hover:-translate-y-0.5 flex items-center space-x-2.5 group"
              >
                <ShieldAlert className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Need Crisis Support Now</span>
              </button>

              <button
                onClick={() => onNavigate('lifestyle')}
                className="px-6 py-4 rounded-2xl bg-white hover:bg-peach-50 text-cocoa-800 font-bold text-sm sm:text-base border border-peach-200 shadow-warm-sm transition flex items-center space-x-2"
              >
                <Compass className="w-5 h-5 text-terracotta-500" />
                <span>Student Life & Habits</span>
              </button>

              <button
                onClick={() => onNavigate('journal')}
                className="px-5 py-4 rounded-2xl bg-peach-100 hover:bg-peach-200 text-cocoa-800 font-bold text-sm sm:text-base border border-peach-200 transition flex items-center space-x-2"
              >
                <BookHeart className="w-5 h-5 text-terracotta-600" />
                <span>Private Check-In</span>
              </button>

              <button
                onClick={() => onNavigate('early-support')}
                className="px-5 py-4 rounded-2xl bg-lavender-light hover:bg-lavender-soft text-lavender-dark font-bold text-sm sm:text-base border border-lavender-soft transition flex items-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Early Support Research</span>
              </button>
            </div>

            {/* Micro Trust Proof */}
            <div className="pt-3 flex flex-wrap items-center gap-6 text-xs text-cocoa-500">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-sage-dark" />
                <span>Zero login or signup</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-sage-dark" />
                <span>100% Client-side privacy</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-sage-dark" />
                <span>24/7 Verified free lifelines</span>
              </div>
            </div>
          </div>

          {/* Right Hero Graphic: Warm organic illustrative card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-gradient-to-br from-peach-100/90 via-cream-100 to-white rounded-3xl p-6 sm:p-8 border-2 border-peach-200 shadow-warm-lg">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600">
                    Gentle Check-In
                  </span>
                  <span className="text-xs text-cocoa-400">Anonymous & Private</span>
                </div>

                <h3 className="text-xl font-display font-bold text-cocoa-800">
                  How does your heart feel right now?
                </h3>
                <p className="text-xs text-cocoa-500">
                  Select your current emotional weather for an immediate comforting step:
                </p>

                {/* Mood chips */}
                <div className="grid grid-cols-5 gap-2 pt-2">
                  {MOOD_LEVELS.map((mood) => (
                    <button
                      key={mood.score}
                      onClick={() => setActiveMood(mood)}
                      className={`p-2.5 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1 ${
                        activeMood?.score === mood.score
                          ? 'border-terracotta-500 bg-terracotta-50 shadow-warm-sm scale-105'
                          : 'border-peach-200 hover:bg-white bg-cream-50'
                      }`}
                    >
                      <span className="text-2xl">{mood.emoji}</span>
                      <span className="text-[10px] font-bold text-cocoa-700 truncate w-full">
                        {mood.label.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Instant mood feedback response */}
                {activeMood && (
                  <div className="p-4 rounded-2xl bg-white border border-peach-200 space-y-2 animate-fadeIn">
                    <p className="text-xs font-semibold text-cocoa-800">
                      You selected: <span className="text-terracotta-600">{activeMood.label}</span>
                    </p>
                    <p className="text-xs text-cocoa-600 leading-relaxed">
                      {activeMood.score === 1 && (
                        "We know how heavy this feels. Please let someone hold you up. We recommend opening the Crisis Hub or calling 14416."
                      )}
                      {activeMood.score === 2 && (
                        "Your nervous system is under tension. A 2-minute box breathing cycle can gently slow your heart rate."
                      )}
                      {activeMood.score === 3 && (
                        "You are getting through. A 5-minute uncensored vent in your private journal might give your mind some room."
                      )}
                      {activeMood.score >= 4 && (
                        "We are so glad you are feeling steady. Explore our mindful study tools or read inspiring student stories."
                      )}
                    </p>
                    <button
                      onClick={() => {
                        if (activeMood.score === 1) onOpenCrisis();
                        else if (activeMood.score === 2) onNavigate('tools');
                        else onNavigate('journal');
                      }}
                      className="w-full mt-2 py-2 px-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-xs flex items-center justify-center space-x-1.5 transition"
                    >
                      <span>Take Recommended Step</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Decorative soothing banner */}
                <div className="p-3 bg-cream-50 rounded-xl border border-sage-soft/40 flex items-center space-x-3 text-xs text-cocoa-600">
                  <Heart className="w-4 h-4 text-rose-muted fill-rose-muted shrink-0" />
                  <span>"It's okay to put down what you cannot carry today."</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Immediate 24/7 Helpline Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-cocoa-800 via-cocoa-900 to-cocoa-800 rounded-3xl p-6 sm:p-8 text-cream-100 shadow-warm-lg flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 text-peach-200 text-xs font-bold uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 text-terracotta-400" />
              <span>Free Official Verified Lifelines • Available 24/7</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-cream-50">
              Need to hear a human voice right now?
            </h2>
            <p className="text-xs sm:text-sm text-cocoa-300">
              Free calls from any phone. Confidential, toll-free, and anonymous.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:14416"
              className="px-5 py-3 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-sm flex items-center space-x-2 shadow-warm-sm transition transform hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Tele-MANAS: 14416</span>
            </a>
            <a
              href="tel:9999666555"
              className="px-5 py-3 rounded-2xl bg-cocoa-700 hover:bg-cocoa-600 text-cream-50 font-bold text-sm flex items-center space-x-2 border border-cocoa-500 transition"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Vandrevala: 9999 666 555</span>
            </a>
            <button
              onClick={() => onNavigate('helplines')}
              className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-cream-100 font-semibold text-sm transition"
            >
              View All Helplines →
            </button>
          </div>
        </div>
      </section>

      {/* NEW: Feature Spotlight for Student Lifestyle, Digital Wellbeing & Daily Rhythm */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-cream-50 via-white to-peach-50 rounded-3xl p-8 sm:p-12 border-2 border-peach-200 shadow-warm-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sage-light text-sage-dark text-xs font-semibold">
                <Compass className="w-4 h-4" />
                <span>Restorative Student Lifestyle Architecture</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-cocoa-800 leading-tight">
                Study-Life Balance, Digital Wellbeing & Daily Rhythm
              </h2>
              <p className="text-xs sm:text-sm text-cocoa-600 leading-relaxed max-w-2xl">
                Real solutions for real college hurdles: an interactive 24-hour balance planner with biological sleep protection, 
                a screen time awareness mirror, 15-second doomscroll interrupters, native iOS/Android focus setup guides, 
                and low-budget hostel nutrition hacks.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="text-[11px] font-bold px-3 py-1 rounded-lg bg-peach-100 text-terracotta-700">
                  ✓ Humane 24h Planner
                </span>
                <span className="text-[11px] font-bold px-3 py-1 rounded-lg bg-sage-light text-sage-dark">
                  ✓ Screen-Time Mirror
                </span>
                <span className="text-[11px] font-bold px-3 py-1 rounded-lg bg-lavender-light text-lavender-dark">
                  ✓ Curated Micro-Lessons
                </span>
                <span className="text-[11px] font-bold px-3 py-1 rounded-lg bg-cream-200 text-cocoa-800">
                  ✓ Exam Survival Toolkits
                </span>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={() => onNavigate('lifestyle')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-sm shadow-warm-md flex items-center justify-center space-x-2 transition transform hover:-translate-y-0.5"
              >
                <span>Explore Student Lifestyle Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 4 Modular Pillars of NAMMA MANASU */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600">
            Four Modular Pillars of Care
          </span>
          <h2 className="text-3xl font-display font-bold text-cocoa-800">
            Support Designed for Every Moment of Your Journey
          </h2>
          <p className="text-xs sm:text-sm text-cocoa-500">
            From acute crisis intervention to quiet evening reflections and mindful study focus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Pillar 1 */}
          <div className="bg-white rounded-3xl p-6 border border-peach-200 shadow-warm-sm hover:shadow-warm-md hover:border-terracotta-300 transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-terracotta-100 text-terracotta-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-terracotta-600">
                Pillar 1 • Crisis Lifelines
              </span>
              <h3 className="font-display font-bold text-xl text-cocoa-800">
                Crisis Support & Safety
              </h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                Instant 1-tap connections to verified emergency lines, de-escalation breathing, and an evidence-based Stanley-Brown personal safety plan.
              </p>
            </div>
            <button
              onClick={() => onNavigate('crisis')}
              className="pt-6 mt-4 border-t border-peach-100 text-xs font-bold text-terracotta-600 flex items-center justify-between group-hover:text-terracotta-700"
            >
              <span>Access Crisis Hub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-3xl p-6 border border-peach-200 shadow-warm-sm hover:shadow-warm-md hover:border-lavender-dark transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-lavender-light text-lavender-dark flex items-center justify-center group-hover:scale-105 transition-transform">
                <BookHeart className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-lavender-dark">
                Pillar 2 • Reflection
              </span>
              <h3 className="font-display font-bold text-xl text-cocoa-800">
                Check-in & Journaling
              </h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                100% private client-side mood logs, guided student prompts, and shoulder-surfing privacy blur so you can write honestly anywhere.
              </p>
            </div>
            <button
              onClick={() => onNavigate('journal')}
              className="pt-6 mt-4 border-t border-peach-100 text-xs font-bold text-lavender-dark flex items-center justify-between"
            >
              <span>Start Private Journal</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-3xl p-6 border border-peach-200 shadow-warm-sm hover:shadow-warm-md hover:border-sage-dark transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sage-light text-sage-dark flex items-center justify-center group-hover:scale-105 transition-transform">
                <Wind className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-sage-dark">
                Pillar 3 • Somatic Tools
              </span>
              <h3 className="font-display font-bold text-xl text-cocoa-800">
                Wellbeing & Focus Tools
              </h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                Box breathing pacer, 5-4-3-2-1 sensory grounding, thought defuser chamber, and mindful study pomodoro with built-in micro-breaks.
              </p>
            </div>
            <button
              onClick={() => onNavigate('tools')}
              className="pt-6 mt-4 border-t border-peach-100 text-xs font-bold text-sage-dark flex items-center justify-between"
            >
              <span>Open Toolset</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white rounded-3xl p-6 border border-peach-200 shadow-warm-sm hover:shadow-warm-md hover:border-rose-dark transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-light text-rose-dark flex items-center justify-center group-hover:scale-105 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-dark">
                Pillar 4 • Awareness & Voices
              </span>
              <h3 className="font-display font-bold text-xl text-cocoa-800">
                Stories & Directory
              </h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                Verified helpline directory with live timestamps, practical student guides on burnout, and authentic lived-experience recovery stories.
              </p>
            </div>
            <button
              onClick={() => onNavigate('resources')}
              className="pt-6 mt-4 border-t border-peach-100 text-xs font-bold text-rose-dark flex items-center justify-between"
            >
              <span>Read Guides & Stories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. Student Realities We Address */}
      <section className="bg-peach-100/40 py-16 px-4 sm:px-6 lg:px-8 border-y border-peach-200/80">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600">
              The Realities of Student Life
            </span>
            <h2 className="text-3xl font-display font-bold text-cocoa-800">
              We know what you are actually dealing with.
            </h2>
            <p className="text-xs sm:text-sm text-cocoa-600">
              Campus mental health isn't about generic inspirational quotes. It’s about survival in high-pressure ecosystems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-peach-200 space-y-3">
              <span className="text-2xl">📚</span>
              <h3 className="font-bold text-cocoa-800 text-base">Academic Burnout & Backlogs</h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                When one bad semester feels like a life sentence. We provide concrete de-escalators and stories of students who rebuilt from backlogs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-peach-200 space-y-3">
              <span className="text-2xl">🏢</span>
              <h3 className="font-bold text-cocoa-800 text-base">Hostel & Dorm Loneliness</h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                Being surrounded by hundreds of peers while feeling entirely invisible. Practical routines to build micro-anchors of belonging.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-peach-200 space-y-3">
              <span className="text-2xl">🎭</span>
              <h3 className="font-bold text-cocoa-800 text-base">Imposter Syndrome</h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                The persistent dread that everyone else is smarter, more capable, and that you're about to be exposed.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-peach-200 space-y-3">
              <span className="text-2xl">👨‍👩‍👧</span>
              <h3 className="font-bold text-cocoa-800 text-base">Family Sacrifice & Guilt</h3>
              <p className="text-xs text-cocoa-600 leading-relaxed">
                Carrying the financial and emotional hopes of your entire family on your shoulders every single day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Peer Story Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-dark">
              Lived Experiences
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-cocoa-800">
              Voices From Those Who Made It Through
            </h2>
          </div>
          <button
            onClick={() => onNavigate('resources')}
            className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 flex items-center space-x-1"
          >
            <span>View All Stories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES_DATA.slice(0, 3).map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-3xl p-6 border border-peach-200 shadow-warm-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-terracotta-600 uppercase tracking-wider">
                  {story.faculty} • {story.city}
                </span>
                <h3 className="font-display font-bold text-lg text-cocoa-800 leading-snug">
                  "{story.title}"
                </h3>
                <p className="text-xs text-cocoa-600 leading-relaxed line-clamp-3 italic">
                  "{story.preview}"
                </p>
              </div>

              <div className="pt-4 border-t border-peach-100 mt-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-cocoa-700">{story.authorName}</span>
                <button
                  onClick={() => onNavigate('resources')}
                  className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700"
                >
                  Read Story →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Safety & Privacy Closing Sanctuary Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream-200/60 rounded-3xl p-8 sm:p-12 border border-peach-200 text-center space-y-4 max-w-3xl mx-auto">
          <Heart className="w-10 h-10 text-terracotta-500 mx-auto fill-terracotta-500" />
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-cocoa-800">
            A little more understood. A little less alone.
          </h2>
          <p className="text-xs sm:text-sm text-cocoa-600 leading-relaxed">
            NAMMA MANASU was built with profound respect for student dignity. No advertising. No tracking cookies. 
            No commercial monetization of student suffering. Just a safe place to land.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              onClick={() => onNavigate('about')}
              className="px-5 py-2.5 rounded-xl border border-peach-300 hover:bg-white text-xs font-bold text-cocoa-700 transition"
            >
              Read Our Ethics Charter
            </button>
            <button
              onClick={onOpenCrisis}
              className="px-5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 text-xs font-bold transition"
            >
              Emergency Lifelines
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
