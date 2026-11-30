import React, { useState } from 'react';
import { 
  Sun, 
  Coffee, 
  Sparkles, 
  Moon, 
  CheckCircle2, 
  Printer, 
  Utensils, 
  Droplets, 
  RotateCcw,
  Clock
} from 'lucide-react';
import { HEALTHY_DAILY_ROUTINES } from '../../../constants/lifestyleData';

export default function DailyRhythmBuilder() {
  const [completedAnchors, setCompletedAnchors] = useState({});

  const toggleAnchor = (periodIndex, stepIndex) => {
    const key = `${periodIndex}-${stepIndex}`;
    setCompletedAnchors((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const resetAnchors = () => {
    setCompletedAnchors({});
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Intro */}
      <div className="bg-cream-50 p-6 sm:p-8 rounded-3xl border border-peach-200 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sage-dark">
              Restorative Biological Architecture
            </span>
            <h2 className="text-2xl font-display font-bold text-cocoa-800">
              Hostel & Student Daily Rhythm Resources
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={resetAnchors}
              className="px-3 py-1.5 rounded-xl border border-peach-300 text-xs text-cocoa-600 hover:bg-white transition flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Daily Check-Ins</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-white border border-peach-200 text-xs font-bold text-cocoa-700 hover:bg-peach-50 transition flex items-center space-x-1 shadow-warm-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Routine</span>
            </button>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-cocoa-600 max-w-2xl leading-relaxed">
          Irregular sleep, chaotic hostel meals, and random all-nighters confuse your brain's master circadian pacemaker. 
          Use these gentle anchors to establish a predictable biological rhythm without rigid, stressful scheduling.
        </p>
      </div>

      {/* Routine Cards Grid */}
      <div className="space-y-6">
        {HEALTHY_DAILY_ROUTINES.map((routine, rIdx) => {
          return (
            <div
              key={rIdx}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-peach-100 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="w-10 h-10 rounded-2xl bg-peach-100 text-terracotta-600 flex items-center justify-center shrink-0">
                    {rIdx === 0 && <Sun className="w-5 h-5 text-amber-600" />}
                    {rIdx === 1 && <Utensils className="w-5 h-5 text-sage-dark" />}
                    {rIdx === 2 && <Sparkles className="w-5 h-5 text-terracotta-600" />}
                    {rIdx === 3 && <Moon className="w-5 h-5 text-lavender-dark" />}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-cocoa-800">
                      {routine.period}
                    </h3>
                    <p className="text-xs text-terracotta-600 font-semibold">
                      {routine.time} • {routine.focus}
                    </p>
                  </div>
                </div>
              </div>

              {/* Steps Checklist */}
              <div className="space-y-3 pt-2">
                {routine.steps.map((step, sIdx) => {
                  const isChecked = !!completedAnchors[`${rIdx}-${sIdx}`];
                  return (
                    <div
                      key={sIdx}
                      onClick={() => toggleAnchor(rIdx, sIdx)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-start space-x-3 ${
                        isChecked
                          ? 'bg-sage-light/50 border-sage-soft text-cocoa-800'
                          : 'bg-cream-50/50 border-peach-100 hover:bg-cream-100/60 text-cocoa-700'
                      }`}
                    >
                      <button
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                          isChecked
                            ? 'bg-sage-dark border-sage-dark text-white'
                            : 'border-peach-300 bg-white'
                        }`}
                        aria-label="Toggle step completion"
                      >
                        {isChecked && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                      <span className="text-xs sm:text-sm leading-relaxed">
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Low-Budget Hostel Nutrition Spotlight */}
      <div className="p-6 sm:p-8 rounded-3xl bg-sage-light/50 border border-sage-soft space-y-4">
        <div className="flex items-center space-x-2.5 text-cocoa-800">
          <Utensils className="w-5 h-5 text-sage-dark" />
          <h3 className="font-display font-bold text-lg">
            Low-Budget Student Nutrition & Hydration Hacks
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-cocoa-700 leading-relaxed">
          Brain cells consume 20% of your body's glucose. When eating cheap hostel food, prioritize these high-efficiency staples:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-cocoa-700">
          <div className="p-4 bg-white rounded-2xl border border-sage-soft/60 space-y-1">
            <span className="font-bold text-cocoa-900 block">Peanuts & Roasted Chana</span>
            <p>Cost: ₹10-20. High in healthy fats, protein, and magnesium to steady blood glucose during evening study.</p>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-sage-soft/60 space-y-1">
            <span className="font-bold text-cocoa-900 block">Bananas & Seasonal Fruits</span>
            <p>Cost: ₹5-10. Rich in potassium and vitamin B6 to synthesize serotonin and dopamine naturally.</p>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-sage-soft/60 space-y-1">
            <span className="font-bold text-cocoa-900 block">Hydration Salt Trick</span>
            <p>A pinch of rock salt or lemon in water prevents dehydration-induced headaches during exam weeks.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
