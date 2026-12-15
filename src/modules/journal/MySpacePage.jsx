import React, { useState, useEffect } from 'react';
import { BookHeart, Wind, Smile, Calendar } from 'lucide-react';
import JournalPage from './JournalPage';
import WellbeingToolsPage from '../tools/WellbeingToolsPage';
import StudentLifestylePage from '../lifestyle/StudentLifestylePage';

export default function MySpacePage({ onNavigate, onOpenCrisis, defaultSection = 'journal' }) {
  const [section, setSection] = useState(defaultSection); // 'journal' | 'checkin' | 'tools' | 'lifestyle'

  useEffect(() => {
    setSection(defaultSection);
  }, [defaultSection]);

  return (
    <div className="space-y-4">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-wrap gap-2">
        {[
          { id: 'journal', label: 'Private Journal', icon: BookHeart },
          { id: 'checkin', label: 'Emotional Check-in', icon: Smile },
          { id: 'tools', label: 'Self-Help', icon: Wind },
          { id: 'lifestyle', label: 'Planner & Daily Balance', icon: Calendar },
        ].map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-calm ${
                active
                  ? 'bg-slate-deep text-pure shadow-calm-sm'
                  : 'bg-pure/80 hover:bg-lavender-mist text-slate-soft border border-lavender-lilac/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {section === 'journal' && (
        <JournalPage onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} initialTab="journal" />
      )}
      {section === 'checkin' && (
        <JournalPage onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} initialTab="checkin" />
      )}
      {section === 'tools' && (
        <WellbeingToolsPage onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />
      )}
      {section === 'lifestyle' && (
        <StudentLifestylePage onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />
      )}
    </div>
  );
}
