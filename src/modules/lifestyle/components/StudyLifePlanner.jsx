import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Moon, 
  BookOpen, 
  Coffee, 
  Heart, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  Printer, 
  Download, 
  ShieldCheck, 
  HelpCircle,
  RotateCcw
} from 'lucide-react';

export default function StudyLifePlanner() {
  const [schedule, setSchedule] = useState({
    sleepHours: 7.5,
    classHours: 5,
    studyHours: 4,
    socialMealsHours: 3.5,
    downtimeHours: 2.5,
    boundaries: [
      'No college WhatsApp groups checked after 10:00 PM',
      'At least 45 minutes of daily screen-free cognitive white space',
      'Eat at least one meal a day without looking at study notes or a screen',
    ],
    customBoundary: '',
    wakeTime: '07:30',
    sleepTime: '23:30',
  });

  const [savedStatus, setSavedStatus] = useState('');

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('namma_manasu_balance_plan');
      if (saved) {
        setSchedule(JSON.parse(saved));
      }
    } catch {}
  }, []);

  const totalAllocated = 
    Number(schedule.sleepHours) + 
    Number(schedule.classHours) + 
    Number(schedule.studyHours) + 
    Number(schedule.socialMealsHours) + 
    Number(schedule.downtimeHours);

  const hoursRemaining = 24 - totalAllocated;

  const handleSave = () => {
    try {
      localStorage.setItem('namma_manasu_balance_plan', JSON.stringify(schedule));
      setSavedStatus('Plan saved privately on your device!');
      setTimeout(() => setSavedStatus(''), 3000);
    } catch {}
  };

  const handlePrint = () => {
    window.print();
  };

  const addBoundary = () => {
    if (!schedule.customBoundary.trim()) return;
    setSchedule({
      ...schedule,
      boundaries: [...schedule.boundaries, schedule.customBoundary.trim()],
      customBoundary: '',
    });
  };

  const removeBoundary = (index) => {
    setSchedule({
      ...schedule,
      boundaries: schedule.boundaries.filter((_, i) => i !== index),
    });
  };

  const resetToRecommended = () => {
    setSchedule({
      sleepHours: 7.5,
      classHours: 5,
      studyHours: 4,
      socialMealsHours: 3.5,
      downtimeHours: 4,
      boundaries: [
        'No college WhatsApp groups checked after 10:00 PM',
        'At least 45 minutes of daily screen-free cognitive white space',
        'Eat at least one meal a day without looking at study notes or a screen',
      ],
      customBoundary: '',
      wakeTime: '07:30',
      sleepTime: '23:30',
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Intro Header */}
      <div className="bg-cream-50 p-6 sm:p-8 rounded-3xl border border-peach-200 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-2xl font-display font-bold text-cocoa-800">
            The Humane 24-Hour Balance Planner
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={resetToRecommended}
              className="px-3 py-1.5 rounded-xl border border-peach-300 text-xs text-cocoa-600 hover:bg-white transition flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Humane Baseline</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-white border border-peach-200 text-xs font-bold text-cocoa-700 hover:bg-peach-50 transition flex items-center space-x-1 shadow-warm-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Plan</span>
            </button>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-cocoa-600 max-w-2xl leading-relaxed">
          Productivity advice often tells students to sleep 4 hours and grind nonstop. That is a recipe for medical and psychological collapse. 
          This tool audits your day based on biological sanity: <strong>sleep and rest are protected non-negotiables</strong>, not luxuries.
        </p>
      </div>

      {/* Main Interactive Allocator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Sliders */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-6">
          <div className="flex items-center justify-between border-b border-peach-100 pb-3">
            <h3 className="font-display font-bold text-lg text-cocoa-800">
              Daily Time Allocation (24 Hours Total)
            </h3>
            <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
              totalAllocated === 24 
                ? 'bg-sage-light text-sage-dark' 
                : totalAllocated > 24 
                ? 'bg-rose-light text-cocoa-800' 
                : 'bg-peach-100 text-terracotta-700'
            }`}>
              {totalAllocated} / 24 hrs allocated
            </span>
          </div>

          {/* Allocation Sliders */}
          <div className="space-y-5">
            {/* 1. Sleep */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold text-cocoa-800">
                <span className="flex items-center space-x-1.5">
                  <Moon className="w-4 h-4 text-lavender-dark" />
                  <span>Sleep & Bedtime Rest</span>
                </span>
                <span className="font-mono text-sm text-lavender-dark">{schedule.sleepHours} hrs</span>
              </div>
              <input
                type="range"
                min="4"
                max="10"
                step="0.5"
                value={schedule.sleepHours}
                onChange={(e) => setSchedule({ ...schedule, sleepHours: parseFloat(e.target.value) })}
                className="w-full accent-lavender-muted cursor-pointer"
              />
              <p className="text-[11px] text-cocoa-400">
                Minimum biological requirement for adult cognitive function: 7 to 8 hours.
              </p>
            </div>

            {/* 2. Classes & Labs */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold text-cocoa-800">
                <span className="flex items-center space-x-1.5">
                  <BookOpen className="w-4 h-4 text-terracotta-500" />
                  <span>Classes, Lectures & Labs</span>
                </span>
                <span className="font-mono text-sm text-terracotta-600">{schedule.classHours} hrs</span>
              </div>
              <input
                type="range"
                min="0"
                max="9"
                step="0.5"
                value={schedule.classHours}
                onChange={(e) => setSchedule({ ...schedule, classHours: parseFloat(e.target.value) })}
                className="w-full accent-terracotta-500 cursor-pointer"
              />
            </div>

            {/* 3. Deep Self-Study & Assignments */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold text-cocoa-800">
                <span className="flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-terracotta-700" />
                  <span>Deep Self-Study & Problem Sets</span>
                </span>
                <span className="font-mono text-sm text-terracotta-700">{schedule.studyHours} hrs</span>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                step="0.5"
                value={schedule.studyHours}
                onChange={(e) => setSchedule({ ...schedule, studyHours: parseFloat(e.target.value) })}
                className="w-full accent-terracotta-600 cursor-pointer"
              />
              <p className="text-[11px] text-cocoa-400">
                Quality beats quantity. 3 to 4 hours of focused study beats 8 hours of distracted fatigue.
              </p>
            </div>

            {/* 4. Social, Meals & Personal Care */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold text-cocoa-800">
                <span className="flex items-center space-x-1.5">
                  <Coffee className="w-4 h-4 text-sage-dark" />
                  <span>Meals, Hygiene, Chai & Peer Time</span>
                </span>
                <span className="font-mono text-sm text-sage-dark">{schedule.socialMealsHours} hrs</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="0.5"
                value={schedule.socialMealsHours}
                onChange={(e) => setSchedule({ ...schedule, socialMealsHours: parseFloat(e.target.value) })}
                className="w-full accent-sage-muted cursor-pointer"
              />
            </div>

            {/* 5. Pure Cognitive Downtime / Non-Productive Rest */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold text-cocoa-800">
                <span className="flex items-center space-x-1.5">
                  <Heart className="w-4 h-4 text-rose-muted" />
                  <span>Rest, Hobbies & Cognitive White Space</span>
                </span>
                <span className="font-mono text-sm text-rose-dark">{schedule.downtimeHours} hrs</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="6"
                step="0.5"
                value={schedule.downtimeHours}
                onChange={(e) => setSchedule({ ...schedule, downtimeHours: parseFloat(e.target.value) })}
                className="w-full accent-rose-muted cursor-pointer"
              />
              <p className="text-[11px] text-cocoa-400">
                Crucial for neural recovery: walking, music, calling family, reading non-academic books.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Balance Audit & Diagnostic Health Warnings */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Balance Health Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-peach-200 shadow-warm-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-cocoa-800 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-terracotta-500" />
              <span>Biological Balance Audit</span>
            </h3>

            {/* Sleep Audit Message */}
            {schedule.sleepHours < 6.5 ? (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-900 space-y-1">
                <p className="font-bold flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>Sleep Deprivation Risk Detected</span>
                </p>
                <p>
                  Allocating only {schedule.sleepHours} hours of sleep impairs hippocampus memory consolidation by up to 40% and elevates cortisol. Please protect at least 7 hours.
                </p>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-sage-light/60 border border-sage-soft text-xs text-cocoa-800 space-y-1">
                <p className="font-bold text-sage-dark flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Rest Baseline Protected ({schedule.sleepHours}h)</span>
                </p>
                <p>
                  Your brain has sufficient time to clear metabolic waste and synthesize memories during slow-wave sleep.
                </p>
              </div>
            )}

            {/* Downtime Audit */}
            {schedule.downtimeHours < 1.5 ? (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                <p className="font-bold">⚠️ Cognitive Exhaustion Alert</p>
                <p>
                  With under 1.5h of cognitive white space, your prefrontal cortex has zero time to decompress, leading to rapid burnout within 2-3 weeks.
                </p>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-cream-50 border border-peach-200 text-xs text-cocoa-700">
                <p className="font-bold text-terracotta-700 mb-0.5">✓ Humane Margin Included</p>
                <p>You have reserved space for being a human being, not an academic machine.</p>
              </div>
            )}

            {/* Total 24 Hour Balance Status */}
            {totalAllocated !== 24 && (
              <div className="p-3 rounded-xl bg-peach-100 text-xs text-cocoa-700">
                {totalAllocated > 24 
                  ? `You are over-allocated by ${(totalAllocated - 24).toFixed(1)} hours. Something needs to be gently reduced.`
                  : `You have ${(24 - totalAllocated).toFixed(1)} unassigned hours in your day. Treat this as flexible breathing room.`}
              </div>
            )}
          </div>

          {/* Non-Negotiable Boundaries */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-peach-200 shadow-warm-sm space-y-4">
            <h3 className="font-display font-bold text-base text-cocoa-800">
              My Non-Negotiable Boundaries
            </h3>
            <p className="text-xs text-cocoa-500">
              Rules you set to protect your nervous system from academic pressure and peer anxiety.
            </p>

            <ul className="space-y-2">
              {schedule.boundaries.map((b, idx) => (
                <li key={idx} className="flex items-start justify-between p-2.5 rounded-xl bg-cream-50 border border-peach-100 text-xs text-cocoa-800 gap-2">
                  <span>• {b}</span>
                  <button 
                    onClick={() => removeBoundary(idx)}
                    className="text-cocoa-400 hover:text-red-500 text-[11px] shrink-0 font-bold"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={schedule.customBoundary}
                onChange={(e) => setSchedule({ ...schedule, customBoundary: e.target.value })}
                placeholder="Add a new boundary..."
                className="flex-1 p-2 rounded-xl border border-peach-200 text-xs focus:outline-none focus:ring-1 focus:ring-terracotta-400"
              />
              <button
                onClick={addBoundary}
                className="px-3 py-2 rounded-xl bg-terracotta-500 text-cream-50 text-xs font-bold hover:bg-terracotta-600 transition"
              >
                Add
              </button>
            </div>

            <div className="pt-2 flex justify-between items-center">
              <span className="text-xs text-sage-dark font-medium">{savedStatus}</span>
              <button
                onClick={handleSave}
                className="px-5 py-2.5 rounded-xl bg-cocoa-700 hover:bg-cocoa-800 text-cream-50 text-xs font-bold transition shadow-warm-sm"
              >
                Save Plan Privately
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
