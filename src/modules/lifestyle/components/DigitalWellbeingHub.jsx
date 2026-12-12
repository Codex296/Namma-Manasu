import React, { useState } from 'react';
import { 
  Smartphone, 
  ShieldAlert, 
  Info, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  BellOff, 
  Moon, 
  Wind, 
  Layers, 
  ArrowRight,
  ExternalLink,
  Laptop
} from 'lucide-react';
import { DIGITAL_WELLBEING_GUIDES } from '../../../constants/lifestyleData';
import { audioEngine } from '../../../utils/audioEngine';

export default function DigitalWellbeingHub() {
  const [dailyScreenHours, setDailyScreenHours] = useState(5.5);
  const [selectedPlatform, setSelectedPlatform] = useState(0); // 0: Android, 1: iOS, 2: Laptop
  
  // Doomscroll barrier simulation state
  const [barrierActive, setBarrierActive] = useState(false);
  const [barrierSeconds, setBarrierSeconds] = useState(15);
  const [barrierIntention, setBarrierIntention] = useState('');
  const [barrierCompleted, setBarrierCompleted] = useState(false);

  const startBarrier = () => {
    setBarrierActive(true);
    setBarrierCompleted(false);
    setBarrierSeconds(15);
    audioEngine.playChime(528, 2);

    let sec = 15;
    const interval = setInterval(() => {
      sec -= 1;
      setBarrierSeconds(sec);
      if (sec <= 0) {
        clearInterval(interval);
        setBarrierCompleted(true);
        audioEngine.playChime(639, 2);
      }
    }, 1000);
  };

  // Calculations for reflection
  const annualHours = Math.round(dailyScreenHours * 365);
  const annualWakingDays = (annualHours / 16).toFixed(1); // Assuming 16 waking hours/day
  const reclaimedHoursYear = Math.round(0.75 * 365); // 45 mins/day reclaimed

  return (
    <div className="space-y-10 animate-fadeIn">
      
      {/* 1. Technical Transparency Disclosure Banner */}
      <section className="p-5 rounded-2xl bg-lavender-mist/60/80 border border-lavender-lilac text-xs text-slate-deep flex items-start space-x-3.5">
        <Info className="w-5 h-5 text-lavender-deep shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-slate-deep text-sm">
            Website vs. Native Operating System Capability Notice
          </p>
          <p className="leading-relaxed">
            Standard web browsers run in a secure sandbox and <strong>cannot inspect your other apps, monitor your system-wide battery/screen time, or block background phone notifications</strong> without native mobile OS integration and elevated root permissions. 
            The interactive tools below are self-reflective exercises and intentional mindfulness anchors. For actual device-level app locking and grayscale screen enforcement, use our step-by-step native OS configuration guides below.
          </p>
        </div>
      </section>

      {/* 2. Interactive Screen-Time Awareness & Reclaiming Calculator */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-deep">
            Compassionate Awareness Mirror
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-deep">
            What is Your Screen Time Actually Costing You?
          </h2>
          <p className="text-xs sm:text-sm text-slate-soft">
            Adjust the slider to your approximate daily leisure screen time (social media, short-form video, infinite feeds).
          </p>
        </div>

        <div className="space-y-4 max-w-xl">
          <div className="flex justify-between items-center text-xs font-bold text-slate-deep">
            <span>Estimated Daily Recreational Screen Time:</span>
            <span className="text-lavender-deep font-mono text-base">{dailyScreenHours} hours / day</span>
          </div>
          <input
            type="range"
            min="1"
            max="12"
            step="0.5"
            value={dailyScreenHours}
            onChange={(e) => setDailyScreenHours(parseFloat(e.target.value))}
            className="w-full accent-lavender-periwinkle cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-muted">
            <span>1 hr (Minimal)</span>
            <span>5 hrs (Average Student)</span>
            <span>12 hrs (Heavy)</span>
          </div>
        </div>

        {/* Reframing Perspective Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-pure border border-lavender-lilac/40 text-center space-y-1">
            <span className="text-2xl font-mono font-bold text-slate-deep">{annualHours}</span>
            <p className="text-xs font-semibold text-slate-soft">Hours per Year</p>
            <p className="text-[10px] text-slate-muted">Equivalent to {annualWakingDays} full waking days.</p>
          </div>

          <div className="p-4 rounded-2xl bg-sky-pale/60 border border-sky-muted/60 text-center space-y-1">
            <span className="text-2xl font-mono font-bold text-slate-deep">273 hrs</span>
            <p className="text-xs font-semibold text-slate-deep">Reclaimed with 45m/day</p>
            <p className="text-[10px] text-slate-soft">Shifting just 45 minutes of scroll time.</p>
          </div>

          <div className="p-4 rounded-2xl bg-lavender-mist/60 border border-lavender-lilac/70 text-center space-y-1">
            <span className="text-2xl font-mono font-bold text-slate-deep">+1 hr</span>
            <p className="text-xs font-semibold text-slate-deep">Daily Rest Restored</p>
            <p className="text-[10px] text-slate-soft">Enough to eliminate chronic exam sleep debt.</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-cloud border border-lavender-lilac/70 text-xs text-slate-deep leading-relaxed italic">
          "The goal is not puritanical perfection or living like a monk. Digital devices connect us to loved ones and learning. 
          The goal is simply ending unconscious, numbing consumption so you have enough energy left to live your actual life."
        </div>
      </section>

      {/* 3. The 15-Second Doomscroll Interrupter Simulation */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-deep">
            Mindful Pause Simulation
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-deep">
            The "Before-You-Scroll" Breath Barrier
          </h2>
          <p className="text-xs sm:text-sm text-slate-soft">
            Whenever you catch your hand reflexively reaching to open Instagram, YouTube Shorts, or Reddit during study hours, 
            trigger this 15-second conscious pause first.
          </p>
        </div>

        {!barrierActive ? (
          <div className="text-center py-6 space-y-4 max-w-md mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-lavender-mist text-lavender-deep flex items-center justify-center mx-auto">
              <Smartphone className="w-7 h-7" />
            </div>
            <button
              onClick={startBarrier}
              className="px-6 py-3.5 rounded-2xl bg-slate-deep hover:bg-slate-soft text-pure font-bold text-sm shadow-calm-sm flex items-center justify-center space-x-2 mx-auto transition"
            >
              <Wind className="w-4 h-4" />
              <span>Simulate 15-Second Pause Barrier</span>
            </button>
            <p className="text-[11px] text-slate-muted">
              Creates intentional cognitive friction between impulse and action.
            </p>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-pure border border-lavender-lilac/70 text-center space-y-4 max-w-md mx-auto animate-fadeIn">
            {!barrierCompleted ? (
              <>
                <p className="text-xs uppercase font-bold text-lavender-deep tracking-wider">
                  Pause • Take One Deep Physiological Sigh
                </p>
                <div className="text-4xl font-mono font-bold text-slate-deep">
                  00:{barrierSeconds.toString().padStart(2, '0')}
                </div>
                <p className="text-xs text-slate-soft italic">
                  "Am I opening this app because I am genuinely resting, or because I am avoiding feeling uncomfortable or tired?"
                </p>
              </>
            ) : (
              <div className="space-y-3">
                <CheckCircle2 className="w-10 h-10 text-slate-deep mx-auto" />
                <h4 className="font-bold text-slate-deep text-sm">You paused. You reclaimed control.</h4>
                <p className="text-xs text-slate-soft">
                  You now have a conscious choice:
                </p>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => setBarrierActive(false)}
                    className="p-2.5 rounded-xl bg-sky-pale text-slate-deep text-xs font-bold hover:bg-sky-light transition"
                  >
                    Put Phone Down & Breathe
                  </button>
                  <button
                    onClick={() => setBarrierActive(false)}
                    className="p-2.5 rounded-xl border border-lavender-lilac text-slate-deep text-xs font-bold hover:bg-cloud transition"
                  >
                    Proceed with 10m Timer
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. Native OS Step-by-Step Configuration Guides */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-deep">
            Actionable Device Adjustments
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-deep">
            How to Set Up Your Real Devices for Calm
          </h2>
          <p className="text-xs sm:text-sm text-slate-soft">
            Step-by-step instructions to turn off hyper-stimulating dopamine loops directly on your phone or laptop.
          </p>
        </div>

        {/* Platform Tabs */}
        <div className="flex gap-2 border-b border-lavender-lilac/70 pb-2">
          {DIGITAL_WELLBEING_GUIDES.map((guide, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedPlatform(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                selectedPlatform === idx
                  ? 'bg-slate-deep text-pure'
                  : 'bg-lavender-mist/60 hover:bg-lavender-lilac text-slate-deep'
              }`}
            >
              {guide.platform}
            </button>
          ))}
        </div>

        {/* Selected Guide Details */}
        <div className="p-5 rounded-2xl bg-pure border border-lavender-lilac/70/80 space-y-4">
          <h3 className="font-display font-bold text-base text-slate-deep">
            {DIGITAL_WELLBEING_GUIDES[selectedPlatform].title}
          </h3>
          <ul className="space-y-3">
            {DIGITAL_WELLBEING_GUIDES[selectedPlatform].steps.map((step, sIdx) => (
              <li key={sIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-deep leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-lavender-lilac text-slate-deep font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {sIdx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  );
}
