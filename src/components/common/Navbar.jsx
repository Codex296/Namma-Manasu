import React, { useState } from 'react';
import { Heart, Menu, X, LifeBuoy } from 'lucide-react';

export default function Navbar({ currentRoute, onNavigate, onOpenCrisis }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'journal', label: 'Check-in' },
    { id: 'buddy', label: 'Manasu Buddy' },
    { id: 'helplines', label: 'Find Support' },
    { id: 'tools', label: 'Self-help' },
    { id: 'lifestyle', label: 'My Wellbeing' },
    { id: 'about', label: 'About' },
  ];

  const handleNavigate = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-pure/80 backdrop-blur-md border-b border-lavender-lilac/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center space-x-2 text-left group focus:outline-none shrink-0"
          >
            <div className="w-8 h-8 rounded-full bg-lavender-mist border border-lavender-lilac flex items-center justify-center">
              <Heart className="w-4 h-4 fill-lavender-periwinkle text-lavender-periwinkle" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-slate-deep">
              NAMMA MANASU
            </span>
          </button>

          {/* Minimal Floating White Navigation Pills */}
          <nav
            className="hidden lg:flex items-center space-x-1 bg-pure/90 px-2 py-1.5 rounded-full border border-lavender-lilac/60 shadow-calm-sm"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = currentRoute === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-calm ${
                    isActive
                      ? 'text-slate-deep bg-lavender-mist'
                      : 'text-slate-soft hover:text-slate-deep hover:bg-cloud'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Soft Periwinkle Get Help Button */}
          <div className="hidden sm:flex items-center">
            <button
              onClick={onOpenCrisis}
              className="px-4 py-2 rounded-full bg-lavender-periwinkle hover:bg-slate-deep text-pure font-semibold text-xs transition-calm flex items-center space-x-1.5 shadow-calm-sm"
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              <span>Get Help</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={onOpenCrisis}
              className="px-3 py-1.5 rounded-full bg-lavender-periwinkle text-pure text-xs font-semibold flex items-center space-x-1"
              aria-label="Get Help"
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              <span>Get Help</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-deep hover:bg-cloud transition-calm"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-pure border-b border-lavender-lilac/60 px-4 pt-2 pb-5 space-y-1">
          <nav className="space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-lavender-mist text-slate-deep font-semibold'
                      : 'text-slate-soft hover:bg-cloud'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-lavender-lilac/40 flex flex-wrap gap-2 px-2">
              <button
                onClick={() => handleNavigate('resources')}
                className="text-xs text-slate-soft hover:text-slate-deep underline py-1"
              >
                Guides & Stories
              </button>
              <span className="text-slate-muted">·</span>
              <button
                onClick={() => handleNavigate('early-support')}
                className="text-xs text-slate-soft hover:text-slate-deep underline py-1"
              >
                Early Support Research
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
