import React, { useState } from 'react';
import { Heart, Menu, X, LifeBuoy, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ currentRoute, onNavigate, onOpenCrisis }) {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'myspace', label: 'My Space' },
    { id: 'buddy', label: 'Manasu Buddy' },
    { id: 'resources', label: 'Stories of Hope' },
    { id: 'helplines', label: 'Find Support' },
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

          {/* Simplified 5-item Navigation */}
          <nav
            className="hidden lg:flex items-center space-x-1 bg-pure/90 px-2 py-1.5 rounded-full border border-lavender-lilac/60 shadow-calm-sm"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive =
                currentRoute === link.id ||
                (link.id === 'myspace' && ['checkin', 'journal', 'tools', 'lifestyle'].includes(currentRoute));
              if (link.id === 'myspace') {
                return (
                  <div key={link.id} className="relative group">
                    <button
                      onClick={() => handleNavigate(link.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-calm inline-flex items-center space-x-1 ${
                        isActive
                          ? 'text-slate-deep bg-lavender-mist'
                          : 'text-slate-soft hover:text-slate-deep hover:bg-cloud'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    <div className="absolute left-0 mt-2 w-48 bg-pure/95 backdrop-blur-md rounded-2xl shadow-calm-md border border-lavender-lilac/70 p-1.5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50">
                      <button
                        onClick={() => handleNavigate('journal')}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-deep hover:bg-lavender-mist"
                      >
                        Private Journal
                      </button>
                      <button
                        onClick={() => handleNavigate('checkin')}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-deep hover:bg-lavender-mist"
                      >
                        Emotional Check-in
                      </button>
                      <button
                        onClick={() => handleNavigate('tools')}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-deep hover:bg-lavender-mist"
                      >
                        Self-Help Tools
                      </button>
                      <button
                        onClick={() => handleNavigate('lifestyle')}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-deep hover:bg-lavender-mist"
                      >
                        Study-Life Planner
                      </button>
                    </div>
                  </div>
                );
              }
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

          {/* Account + Get Help */}
          <div className="hidden sm:flex items-center space-x-2">
            <button
              onClick={() => handleNavigate('auth')}
              className="px-3.5 py-2 rounded-full bg-pure hover:bg-lavender-mist text-slate-deep border border-lavender-lilac/70 font-semibold text-xs transition-calm flex items-center space-x-1.5"
            >
              <User className="w-3.5 h-3.5 text-lavender-periwinkle" />
              <span>{user ? user.display_name : 'Sign In'}</span>
            </button>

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
            <button
              onClick={() => handleNavigate('auth')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-deep bg-cloud"
            >
              {user ? `Account (${user.display_name})` : 'Sign In / Create Account'}
            </button>
            <div className="pt-2 mt-2 border-t border-lavender-lilac/40 flex flex-wrap gap-2 px-2">
              <button
                onClick={() => handleNavigate('tools')}
                className="text-xs text-slate-soft hover:text-slate-deep underline py-1"
              >
                Self-Help
              </button>
              <span className="text-slate-muted">·</span>
              <button
                onClick={() => handleNavigate('lifestyle')}
                className="text-xs text-slate-soft hover:text-slate-deep underline py-1"
              >
                Planner
              </button>
              <span className="text-slate-muted">·</span>
              <button
                onClick={() => handleNavigate('about')}
                className="text-xs text-slate-soft hover:text-slate-deep underline py-1"
              >
                About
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
