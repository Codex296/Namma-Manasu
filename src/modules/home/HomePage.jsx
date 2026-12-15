import React from 'react';
import { Smile, BookHeart, Users, LifeBuoy } from 'lucide-react';
import DreamscapeHero from '../../components/dreamscape/DreamscapeHero';
import DreamscapeSection from '../../components/dreamscape/DreamscapeSection';
import ComfortQuote from '../../components/common/ComfortQuote';

export default function HomePage({ onNavigate, onOpenCrisis }) {
  const primaryActions = [
    {
      id: 'checkin',
      title: 'Check In',
      desc: 'How am I feeling today?',
      icon: Smile,
      action: () => onNavigate('checkin'),
    },
    {
      id: 'journal',
      title: 'Write Privately',
      desc: 'A personal space to vent and journal.',
      icon: BookHeart,
      action: () => onNavigate('journal'),
    },
    {
      id: 'buddy',
      title: 'Find a Buddy',
      desc: 'Connect with another verified student.',
      icon: Users,
      action: () => onNavigate('buddy'),
    },
    {
      id: 'support',
      title: 'Find Support',
      desc: 'Access professional help and crisis resources.',
      icon: LifeBuoy,
      action: onOpenCrisis,
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-20 pb-14">
      {/* 1. Calm Dreamscape Hero */}
      <DreamscapeHero onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />

      {/* 2. Four Minimal Primary Actions */}
      <DreamscapeSection className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <p className="text-sm text-slate-soft leading-relaxed">
            You can take a breath here. You do not have to explain everything. Take things at your own pace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {primaryActions.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className="text-left p-6 rounded-2xl bg-pure/85 hover:bg-pure border border-lavender-lilac/60 hover:border-lavender-periwinkle transition-calm flex items-start space-x-4 shadow-calm-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-lavender-mist flex items-center justify-center text-slate-deep shrink-0">
                  <Icon className="w-5 h-5 text-lavender-periwinkle" />
                </div>
                <div>
                  <h2 className="font-display font-semibold text-lg text-slate-deep">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-soft mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </DreamscapeSection>

      {/* 3. A Thought to Hold On To */}
      <DreamscapeSection className="relative z-20 px-4 sm:px-6 lg:px-8">
        <ComfortQuote />
      </DreamscapeSection>
    </div>
  );
}
