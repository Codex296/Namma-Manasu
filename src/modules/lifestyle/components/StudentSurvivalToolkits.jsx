import React, { useState } from 'react';
import { 
  ShieldAlert, 
  BookOpen, 
  Heart, 
  Users, 
  Moon, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { SURVIVAL_TOOLKITS } from '../../../constants/lifestyleData';

export default function StudentSurvivalToolkits({ onNavigate, onOpenCrisis }) {
  const [selectedToolkitId, setSelectedToolkitId] = useState('exam-pressure');
  const [expandedIndex, setExpandedIndex] = useState(0);

  const activeToolkit = SURVIVAL_TOOLKITS.find((t) => t.id === selectedToolkitId) || SURVIVAL_TOOLKITS[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Intro */}
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta-600">
          Student Emergency Survival Guides
        </span>
        <h2 className="text-xl sm:text-2xl font-display font-bold text-cocoa-800">
          Actionable Tactics for High-Pressure Moments
        </h2>
        <p className="text-xs sm:text-sm text-cocoa-500">
          Tested strategies for real campus dilemmas: exam hall freeze, chronic exhaustion, toxic group chats, hostel isolation, and insomnia.
        </p>
      </div>

      {/* Toolkit Selection Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {SURVIVAL_TOOLKITS.map((toolkit) => {
          const isSelected = selectedToolkitId === toolkit.id;
          return (
            <button
              key={toolkit.id}
              onClick={() => {
                setSelectedToolkitId(toolkit.id);
                setExpandedIndex(0);
              }}
              className={`p-3 rounded-2xl text-left border transition flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'border-terracotta-500 bg-peach-100 shadow-warm-sm scale-[1.02]'
                  : 'border-peach-200 bg-white hover:bg-cream-50'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-cocoa-400">
                {toolkit.badge}
              </span>
              <span className="font-display font-bold text-xs sm:text-sm text-cocoa-800 leading-snug">
                {toolkit.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Toolkit Content */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-peach-200 shadow-warm-sm space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600">
            {activeToolkit.badge} Deep Guide
          </span>
          <h3 className="text-2xl font-display font-bold text-cocoa-800">
            {activeToolkit.title}
          </h3>
          <p className="text-xs sm:text-sm text-cocoa-600 mt-0.5">
            {activeToolkit.subtitle}
          </p>
        </div>

        {/* Strategies Accordion */}
        <div className="space-y-4">
          {activeToolkit.strategies.map((strategy, sIdx) => {
            const isExpanded = expandedIndex === sIdx;
            return (
              <div
                key={sIdx}
                className="rounded-2xl border border-peach-200 overflow-hidden transition"
              >
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : sIdx)}
                  className="w-full p-4 sm:p-5 text-left bg-cream-50 hover:bg-peach-50 flex items-center justify-between gap-4 font-bold text-cocoa-800 text-sm sm:text-base"
                >
                  <span className="flex items-center space-x-3">
                    <span className="w-6 h-6 rounded-full bg-peach-200 text-terracotta-700 text-xs flex items-center justify-center shrink-0">
                      {sIdx + 1}
                    </span>
                    <span>{strategy.title}</span>
                  </span>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-cocoa-400" /> : <ChevronDown className="w-5 h-5 text-cocoa-400" />}
                </button>

                {isExpanded && (
                  <div className="p-5 sm:p-6 bg-white border-t border-peach-100 space-y-4 text-xs sm:text-sm text-cocoa-700 animate-fadeIn">
                    <p className="leading-relaxed italic text-cocoa-600">
                      {strategy.description}
                    </p>

                    <div className="space-y-2 pt-1">
                      <p className="font-bold text-cocoa-800 text-xs uppercase tracking-wider">
                        Action Steps:
                      </p>
                      <ul className="space-y-2">
                        {strategy.steps.map((st, i) => (
                          <li key={i} className="flex items-start space-x-2 text-cocoa-700">
                            <span className="text-terracotta-500 font-bold shrink-0">•</span>
                            <span>{st}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Cross-Link Help Box */}
        <div className="p-4 rounded-2xl bg-cream-50 border border-peach-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-cocoa-700">
          <div>
            <span className="font-bold text-cocoa-800">Is this stress escalating into an unbearable crisis?</span>
            <p className="text-cocoa-500">Free 24/7 counselors are standing by to listen at Tele-MANAS (14416).</p>
          </div>
          <button
            onClick={onOpenCrisis}
            className="px-4 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-xs shrink-0 transition"
          >
            Emergency Lifelines
          </button>
        </div>
      </div>
    </div>
  );
}
