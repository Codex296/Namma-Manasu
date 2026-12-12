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
      <div className="bg-pure p-6 sm:p-8 rounded-3xl border border-lavender-lilac/70 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-deep">
              Restorative Biological Architecture
            </span>
            <h2 className="text-2xl font-display font-bold text-slate-deep">
              Hostel & Student Daily Rhythm Resources
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={resetAnchors}
              className="px-3 py-1.5 rounded-xl border border-lavender-lilac text-xs text-slate-soft hover:bg-white transition flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Daily Check-Ins</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-white border border-lavender-lilac/70 text-xs font-bold text-slate-deep hover:bg-cloud transition flex items-center space-x-1 shadow-calm-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Routine</span>
            </button>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-soft max-w-2xl leading-relaxed">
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
              className="bg-white rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-lavender-lilac/40 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="w-10 h-10 rounded-2xl bg-lavender-mist text-lavender-deep flex items-center justify-center shrink-0">
                    {rIdx === 0 && <Sun className="w-5 h-5 text-amber-600" />}
                    {rIdx === 1 && <Utensils className="w-5 h-5 text-slate-deep" />}
                    {rIdx === 2 && <Sparkles className="w-5 h-5 text-lavender-deep" />}
                    {rIdx === 3 && <Moon className="w-5 h-5 text-lavender-deep" />}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-deep">
                      {routine.period}
                    </h3>
                    <p className="text-xs text-lavender-deep font-semibold">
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
                          ? 'bg-sky-pale/50 border-sky-muted/60 text-slate-deep'
                          : 'bg-pure/50 border-lavender-lilac/40 hover:bg-cloud/60 text-slate-deep'
                      }`}
                    >
                      <button
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                          isChecked
                            ? 'text-slate-deep bg-sky-pale border-sky-muted text-white'
                            : 'border-lavender-lilac bg-white'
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
      <div className="p-6 sm:p-8 rounded-3xl bg-sky-pale/50 border border-sky-muted/60 space-y-4">
        <div className="flex items-center space-x-2.5 text-slate-deep">
          <Utensils className="w-5 h-5 text-slate-deep" />
          <h3 className="font-display font-bold text-lg">
            Low-Budget Student Nutrition & Hydration Hacks
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-deep leading-relaxed">
          Brain cells consume 20% of your body's glucose. When eating cheap hostel food, prioritize these high-efficiency staples:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-deep">
          <div className="p-4 bg-white rounded-2xl border border-sky-muted/60/60 space-y-1">
            <span className="font-bold text-slate-deep block">Peanuts & Roasted Chana</span>
            <p>Cost: ₹10-20. High in healthy fats, protein, and magnesium to steady blood glucose during evening study.</p>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-sky-muted/60/60 space-y-1">
            <span className="font-bold text-slate-deep block">Bananas & Seasonal Fruits</span>
            <p>Cost: ₹5-10. Rich in potassium and vitamin B6 to synthesize serotonin and dopamine naturally.</p>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-sky-muted/60/60 space-y-1">
            <span className="font-bold text-slate-deep block">Hydration Salt Trick</span>
            <p>A pinch of rock salt or lemon in water prevents dehydration-induced headaches during exam weeks.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
