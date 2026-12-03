import React from 'react';
import './homeAnimations.css';
import HeroSanctuary from './components/HeroSanctuary';
import FirstTimeOrientation from './components/FirstTimeOrientation';
import QuickAccessStrip from './components/QuickAccessStrip';
import WellbeingShowcase from './components/WellbeingShowcase';
import FeaturedGuidesAndStories from './components/FeaturedGuidesAndStories';

/**
 * Refined Homepage & First-Time User Experience for NAMMA MANASU.
 * Reuses shared App routing (`onNavigate`, `onOpenCrisis`), design tokens, and constants
 * without modifying shared files outside `src/modules/home/`.
 */
export default function HomePage({ onNavigate, onOpenCrisis }) {
  return (
    <div className="space-y-16 sm:space-y-24 pb-6 animate-fadeIn">
      {/* 1. Hero Section + Gentle Emotional Weather Check-In */}
      <HeroSanctuary onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />

      {/* 2 & 3. Welcoming Introduction + Easy Navigation & First-Time Compass */}
      <FirstTimeOrientation onNavigate={onNavigate} />

      {/* 5 & 4. Prominent Crisis Support Strip + Quick Access Launchpad */}
      <QuickAccessStrip onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />

      {/* 6. Student Wellbeing Features, Pillars & Campus Realities */}
      <WellbeingShowcase onNavigate={onNavigate} />

      {/* 7 & 8. Featured Mental Health Articles, Peer Stories & Sanctuary Trust Links */}
      <FeaturedGuidesAndStories onNavigate={onNavigate} onOpenCrisis={onOpenCrisis} />
    </div>
  );
}
