import React, { useState } from 'react';
import { 
  Heart, 
  ShieldAlert, 
  BookOpen, 
  Wind, 
  PhoneCall, 
  Menu, 
  X, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Info, 
  Lock,
  Headphones,
  Compass
} from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';

export default function Navbar({ currentRoute, onNavigate, onOpenCrisis }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeSound, setActiveSound] = useState(null); // 'rain' | 'drone' | 'alpha' | null

  const handleToggleSound = (type) => {
    if (activeSound === type) {
      audioEngine.stopAll();
      setActiveSound(null);
      setIsAudioPlaying(false);
    } else {
      if (type === 'rain') audioEngine.startRain();
      else if (type === 'drone') audioEngine.startWarmDrone();
      else if (type === 'alpha') audioEngine.startAlphaWaves();
      setActiveSound(type);
      setIsAudioPlaying(true);
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'crisis', label: 'Crisis Support', isEmergency: true },
    { id: 'journal', label: 'Check-In' },
    { id: 'tools', label: 'Somatic Tools' },
    { id: 'lifestyle', label: 'Student Life & Habits' },
    { id: 'early-support', label: 'Early Support (ML)' },
    { id: 'helplines', label: 'Helplines' },
    { id: 'resources', label: 'Guides & Stories' },
    { id: 'about', label: 'About' },
  ];

  const handleNavigate = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-cream-100/95 backdrop-blur-md border-b border-peach-200/80 transition-warm">
      {/* Top micro reassurance banner */}
      <div className="bg-peach-100/70 border-b border-peach-200/50 py-1 px-4 text-center text-xs text-cocoa-700 flex items-center justify-center space-x-2">
        <span className="w-1.5 h-1.5 rounded-full bg-sage-dark animate-pulse" />
        <span>You are safe here. Zero data tracking • No login required • Free student lifelines</span>
        <span className="hidden md:inline text-cocoa-400">|</span>
        <button 
          onClick={onOpenCrisis}
          className="hidden md:inline font-semibold text-terracotta-700 hover:text-terracotta-800 underline ml-1"
        >
          Need urgent help? Click for 24/7 counselors
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Warm Identity */}
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center space-x-3 text-left group focus:outline-none shrink-0"
          >
            <div className="w-11 h-11 rounded-2xl bg-terracotta-500 flex items-center justify-center text-cream-50 shadow-warm-sm group-hover:scale-105 transition-transform duration-200">
              <Heart className="w-6 h-6 fill-cream-100 text-cream-100" />
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-cocoa-800 block leading-tight">
                NAMMA MANASU
              </span>
              <span className="text-[11px] font-medium text-cocoa-500 tracking-wide block">
                A little more understood. A little less alone.
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.id;
              if (link.isEmergency) {
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavigate(link.id)}
                    className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-warm flex items-center space-x-1.5 ${
                      isActive 
                        ? 'bg-terracotta-500 text-cream-50 shadow-warm-sm' 
                        : 'text-terracotta-700 bg-peach-100/80 hover:bg-peach-200/80'
                    }`}
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-terracotta-600" />
                    <span>{link.label}</span>
                  </button>
                );
              }
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs xl:text-sm font-medium transition-warm ${
                    isActive
                      ? 'text-terracotta-700 bg-peach-100/90 font-semibold'
                      : 'text-cocoa-600 hover:text-cocoa-900 hover:bg-cream-200/60'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Header Actions: Quick Soundscape & Crisis CTA */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {/* Quick Calm Sound dropdown/button */}
            <div className="relative group">
              <button
                className={`p-2.5 rounded-xl border transition-warm flex items-center space-x-1.5 text-xs font-medium ${
                  isAudioPlaying
                    ? 'border-sage-dark bg-sage-light text-sage-dark'
                    : 'border-peach-200 bg-white/80 hover:bg-peach-50 text-cocoa-600'
                }`}
                title="Ambient soothing sounds for study and anxiety"
                aria-label="Soothing ambient sound options"
              >
                {isAudioPlaying ? (
                  <Headphones className="w-4 h-4 animate-pulse text-sage-dark" />
                ) : (
                  <Volume2 className="w-4 h-4 text-cocoa-500" />
                )}
                <span className="hidden xl:inline">
                  {isAudioPlaying ? `Playing ${activeSound}` : 'Calm Sounds'}
                </span>
              </button>
              
              {/* Dropdown for sound options */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-warm-md border border-peach-200 p-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity z-50">
                <p className="text-[10px] uppercase font-semibold text-cocoa-400 px-2 py-1">
                  Gentle Background Audio
                </p>
                <button
                  onClick={() => handleToggleSound('rain')}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                    activeSound === 'rain' ? 'bg-sage-light text-sage-dark font-semibold' : 'hover:bg-cream-100 text-cocoa-700'
                  }`}
                >
                  <span>🌧️ Window Rain</span>
                  {activeSound === 'rain' && <span className="text-[10px]">Active</span>}
                </button>
                <button
                  onClick={() => handleToggleSound('drone')}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                    activeSound === 'drone' ? 'bg-sage-light text-sage-dark font-semibold' : 'hover:bg-cream-100 text-cocoa-700'
                  }`}
                >
                  <span>🎵 Warm Drone</span>
                  {activeSound === 'drone' && <span className="text-[10px]">Active</span>}
                </button>
                <button
                  onClick={() => handleToggleSound('alpha')}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                    activeSound === 'alpha' ? 'bg-sage-light text-sage-dark font-semibold' : 'hover:bg-cream-100 text-cocoa-700'
                  }`}
                >
                  <span>✨ Alpha Focus Wave</span>
                  {activeSound === 'alpha' && <span className="text-[10px]">Active</span>}
                </button>
                {isAudioPlaying && (
                  <button
                    onClick={() => handleToggleSound(activeSound)}
                    className="w-full text-left px-3 py-1.5 mt-1 rounded-xl text-[11px] text-terracotta-700 hover:bg-peach-100 font-medium"
                  >
                    Mute Sound
                  </button>
                )}
              </div>
            </div>

            {/* Emergency Hotline Button */}
            <button
              onClick={onOpenCrisis}
              className="px-3.5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-semibold text-xs sm:text-sm shadow-warm-sm hover:shadow-glow-terracotta transition-warm flex items-center space-x-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
              <span>Get Crisis Help</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={onOpenCrisis}
              className="p-2 rounded-xl bg-terracotta-500 text-cream-50 text-xs font-semibold flex items-center space-x-1"
              aria-label="Urgent crisis help"
            >
              <PhoneCall className="w-4 h-4" />
              <span className="text-xs">Help</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-cocoa-700 hover:bg-peach-100 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cream-100 border-b border-peach-200 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <nav className="space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-base font-medium flex items-center justify-between ${
                    isActive
                      ? 'bg-peach-200 text-cocoa-900 font-semibold'
                      : 'text-cocoa-700 hover:bg-peach-100'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.isEmergency && (
                    <span className="text-xs px-2 py-0.5 rounded-md bg-terracotta-100 text-terracotta-700 font-bold">
                      24/7 Lifeline
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Sound Controls */}
          <div className="pt-4 border-t border-peach-200/60">
            <p className="text-xs font-semibold text-cocoa-500 uppercase tracking-wider mb-2">
              Calming Soundscapes
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleToggleSound('rain')}
                className={`py-2 px-3 rounded-xl text-xs text-center border ${
                  activeSound === 'rain' ? 'bg-sage-light text-sage-dark border-sage-dark font-bold' : 'bg-white border-peach-200'
                }`}
              >
                🌧️ Rain
              </button>
              <button
                onClick={() => handleToggleSound('drone')}
                className={`py-2 px-3 rounded-xl text-xs text-center border ${
                  activeSound === 'drone' ? 'bg-sage-light text-sage-dark border-sage-dark font-bold' : 'bg-white border-peach-200'
                }`}
              >
                🎵 Drone
              </button>
              <button
                onClick={() => handleToggleSound('alpha')}
                className={`py-2 px-3 rounded-xl text-xs text-center border ${
                  activeSound === 'alpha' ? 'bg-sage-light text-sage-dark border-sage-dark font-bold' : 'bg-white border-peach-200'
                }`}
              >
                ✨ Alpha
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
