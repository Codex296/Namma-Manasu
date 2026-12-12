import React, { useState } from 'react';
import { 
  Sparkles, 
  Smartphone, 
  Clock, 
  BookOpen, 
  Sun, 
  Moon, 
  Heart, 
  ShieldAlert, 
  Layers, 
  HelpCircle,
  Compass
} from 'lucide-react';
import StudyLifePlanner from './components/StudyLifePlanner';
import DigitalWellbeingHub from './components/DigitalWellbeingHub';
import MicroLearningDeck from './components/MicroLearningDeck';
import StudentSurvivalToolkits from './components/StudentSurvivalToolkits';
import DailyRhythmBuilder from './components/DailyRhythmBuilder';

export default function StudentLifestylePage({ onNavigate, onOpenCrisis }) {
  const [activeTab, setActiveTab] = useState('planner'); // 'planner' | 'digital' | 'micro' | 'toolkits' | 'routine'

  const tabs = [
    { id: 'planner', label: 'Study-Life Balance Planner', icon: Clock },
    { id: 'digital', label: 'Digital Wellbeing & Screen Habits', icon: Smartphone },
    { id: 'micro', label: 'Curated Wellness Micro-Cards', icon: Sparkles },
    { id: 'toolkits', label: 'Student Survival Toolkits', icon: Layers },
    { id: 'routine', label: 'Daily Rhythm & Hostel Nutrition', icon: Sun },
  ];

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-fadeIn">
      
      {/* Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-mist text-slate-deep text-xs font-semibold">
          <Compass className="w-4 h-4" />
          <span>Student Lifestyle, Digital Habits & Awareness</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-deep tracking-tight">
          Restorative Living for High-Pressure Student Life
        </h1>
        <p className="text-sm sm:text-base text-slate-soft max-w-3xl leading-relaxed">
          Real college challenges require practical, non-punitive solutions. Reclaim your time from endless screens, 
          protect your sleep, set healthy boundaries with overbearing peers, and build a sustainable rhythm that supports your mental health.
        </p>
      </section>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-lavender-lilac/70 pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-warm ${
                isActive
                  ? 'bg-slate-deep text-pure shadow-calm-sm'
                  : 'bg-white hover:bg-lavender-mist text-slate-deep border border-lavender-lilac/70'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <main>
        {activeTab === 'planner' && <StudyLifePlanner />}
        {activeTab === 'digital' && <DigitalWellbeingHub />}
        {activeTab === 'micro' && <MicroLearningDeck />}
        {activeTab === 'toolkits' && <StudentSurvivalToolkits onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />}
        {activeTab === 'routine' && <DailyRhythmBuilder />}
      </main>

    </div>
  );
}
