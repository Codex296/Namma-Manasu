import React, { useState, useEffect } from 'react';
import { 
  Wind, 
  Sparkles, 
  Clock, 
  Volume2, 
  Play, 
  Pause, 
  RotateCcw, 
  Eye, 
  Hand, 
  Ear, 
  Smile, 
  CheckCircle2, 
  Feather, 
  Flame, 
  Coffee,
  Check,
  ChevronRight,
  Music
} from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';
import SpotifyCalmPlayer from '../../components/dreamscape/SpotifyCalmPlayer';

export default function WellbeingToolsPage({ onNavigate, onOpenCrisis }) {
  const [activeTool, setActiveTool] = useState('breathing'); // 'breathing' | 'grounding' | 'defuser' | 'pomodoro' | 'soundscapes'

  // --- 1. Breathing Exercise State ---
  const [breathingMode, setBreathingMode] = useState('box'); // 'box' (4-4-4-4) | '478' (4-7-8) | 'coherent' (5-5)
  const [isBreathingRunning, setIsBreathingRunning] = useState(false);
  const [breathPhase, setBreathPhase] = useState('Ready');
  const [breathTimer, setBreathTimer] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);

  // Breathing configurations
  const breathingModes = {
    box: {
      name: 'Box Breathing (4-4-4-4)',
      description: 'Used by paramedics and high-stress performers to instantly regulate the central nervous system.',
      steps: [
        { label: 'Inhale gently through nose', duration: 4 },
        { label: 'Hold breath softly', duration: 4 },
        { label: 'Exhale slowly through mouth', duration: 4 },
        { label: 'Rest and hold empty', duration: 4 },
      ],
    },
    '478': {
      name: '4-7-8 Relaxing Breath',
      description: 'Dr. Andrew Weil’s natural tranquilizer for the nervous system, best for evening anxiety and panic.',
      steps: [
        { label: 'Inhale through nose', duration: 4 },
        { label: 'Hold breath with calm focus', duration: 7 },
        { label: 'Whoosh exhale through mouth', duration: 8 },
      ],
    },
    coherent: {
      name: 'Coherent 5-5 Heart Breath',
      description: 'Optimizes Heart Rate Variability (HRV) and induces deep cognitive coherence.',
      steps: [
        { label: 'Smooth inhale', duration: 5 },
        { label: 'Smooth exhale', duration: 5 },
      ],
    },
  };

  useEffect(() => {
    if (!isBreathingRunning) return;

    const currentModeSteps = breathingModes[breathingMode].steps;
    let stepIndex = 0;
    let seconds = currentModeSteps[0].duration;
    setBreathPhase(currentModeSteps[0].label);
    setBreathTimer(seconds);
    audioEngine.playChime(528, 1);

    const interval = setInterval(() => {
      seconds -= 1;
      if (seconds <= 0) {
        stepIndex = (stepIndex + 1) % currentModeSteps.length;
        if (stepIndex === 0) {
          setCompletedCycles((c) => c + 1);
        }
        seconds = currentModeSteps[stepIndex].duration;
        setBreathPhase(currentModeSteps[stepIndex].label);
        audioEngine.playChime(stepIndex === 0 ? 528 : 432, 1);
      }
      setBreathTimer(seconds);
    }, 1000);

    return () => clearInterval(interval);
  }, [isBreathingRunning, breathingMode]);

  // --- 2. 5-4-3-2-1 Sensory Grounding State ---
  const [groundingInputs, setGroundingInputs] = useState({
    sights: ['', '', '', '', ''],
    touches: ['', '', '', ''],
    sounds: ['', '', ''],
    smells: ['', ''],
    tastes: [''],
  });
  const [groundingStep, setGroundingStep] = useState(0); // 0 to 4
  const [groundingCompleted, setGroundingCompleted] = useState(false);

  const groundingConfig = [
    {
      level: 5,
      type: 'sights',
      title: '5 Things You Can See',
      description: 'Look around your room or desk right now. Name 5 specific things your eyes can land on.',
      placeholder: 'e.g. A pattern on the wall, the shape of the window, a pen cap...',
      count: 5,
      icon: Eye,
      color: 'terracotta',
    },
    {
      level: 4,
      type: 'touches',
      title: '4 Things You Can Physically Feel',
      description: 'Notice physical touch: the chair supporting your thighs, the cotton of your shirt, the texture of your desk.',
      placeholder: 'e.g. Cool air on my arms, feet flat on the floor, texture of my notebook...',
      count: 4,
      icon: Hand,
      color: 'sage',
    },
    {
      level: 3,
      type: 'sounds',
      title: '3 Things You Can Hear',
      description: 'Listen closely beyond your thoughts. What subtle sounds are in your environment?',
      placeholder: 'e.g. A ceiling fan humming, distant street traffic, bird chirping outside...',
      count: 3,
      icon: Ear,
      color: 'lavender',
    },
    {
      level: 2,
      type: 'smells',
      title: '2 Things You Can Smell',
      description: 'Breathe through your nose. What scents are present in the air or on your wrist?',
      placeholder: 'e.g. Scent of chai, rain on dry dust, freshly washed cotton...',
      count: 2,
      icon: Sparkles,
      color: 'dustyRose',
    },
    {
      level: 1,
      type: 'tastes',
      title: '1 Thing You Can Taste or Say to Yourself',
      description: 'A lingering taste, a sip of water, or a kind sentence to yourself.',
      placeholder: 'e.g. "I am safe in this moment. I can take it one breath at a time."',
      count: 1,
      icon: Smile,
      color: 'cocoa',
    },
  ];

  const handleGroundingInputChange = (type, index, value) => {
    setGroundingInputs((prev) => {
      const arr = [...prev[type]];
      arr[index] = value;
      return { ...prev, [type]: arr };
    });
  };

  const advanceGroundingStep = () => {
    if (groundingStep < 4) {
      setGroundingStep(groundingStep + 1);
      audioEngine.playChime(528, 1);
    } else {
      setGroundingCompleted(true);
      audioEngine.playChime(639, 2);
    }
  };

  // --- 3. Thought Defuser / Heavy Thought Release ---
  const [heavyThought, setHeavyThought] = useState('');
  const [isDissolving, setIsDissolving] = useState(false);
  const [dissolved, setDissolved] = useState(false);

  const handleReleaseThought = () => {
    if (!heavyThought.trim()) return;
    setIsDissolving(true);
    audioEngine.playChime(396, 2.5);
    setTimeout(() => {
      setIsDissolving(false);
      setDissolved(true);
      setHeavyThought('');
    }, 2500);
  };

  // --- 4. Mindful Pomodoro & Study Timer ---
  const [timerDuration, setTimerDuration] = useState(25 * 60);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState('focus'); // 'focus' | 'break'

  useEffect(() => {
    if (!isTimerRunning) return;

    const interval = setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          audioEngine.playChime(528, 3);
          if (timerMode === 'focus') {
            setTimerMode('break');
            setTimerDuration(5 * 60);
            return 5 * 60;
          } else {
            setTimerMode('focus');
            setTimerDuration(25 * 60);
            return 25 * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, timerMode]);

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerSecondsLeft(timerDuration);
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-fadeIn">
      
      {/* Page Header */}
      <section className="space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold">
          <Wind className="w-4 h-4" />
          <span>Somatic Grounding & Mindful Focus Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-deep">
          Gentle Somatic Tools for Anxious Minds
        </h1>
        <p className="text-sm sm:text-base text-slate-soft max-w-3xl">
          When exams, deadlines, or catastrophic thoughts overwhelm your nervous system, thinking harder doesn't help. 
          Use these somatic physical and audio tools to help your body feel safe again.
        </p>
      </section>

      {/* Tool Switcher Pills */}
      <div className="flex flex-wrap gap-2 border-b border-lavender-lilac/70 pb-4">
        {[
          { id: 'breathing', label: 'Breathing Pacer', icon: Wind },
          { id: 'grounding', label: '5-4-3-2-1 Sensory Grounding', icon: Eye },
          { id: 'defuser', label: 'Thought Release Chamber', icon: Feather },
          { id: 'pomodoro', label: 'Mindful Study Timer', icon: Clock },
          { id: 'music', label: 'Calming Music (Spotify)', icon: Music },
        ].map((t) => {
          const Icon = t.icon;
          const isActive = activeTool === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTool(t.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-warm ${
                isActive
                  ? 'bg-slate-deep text-pure shadow-calm-sm'
                  : 'bg-white hover:bg-lavender-mist/70 text-slate-deep border border-lavender-lilac/70'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* --- TOOL 1: Breathing Pacer --- */}
      {activeTool === 'breathing' && (
        <section className="bg-white rounded-3xl p-6 sm:p-12 border border-lavender-lilac/70 shadow-calm-sm text-center space-y-8">
          
          {/* Mode Selector */}
          <div className="flex flex-wrap justify-center gap-2">
            {Object.keys(breathingModes).map((key) => (
              <button
                key={key}
                onClick={() => {
                  setBreathingMode(key);
                  setIsBreathingRunning(false);
                  setBreathPhase('Ready');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  breathingMode === key
                    ? 'bg-lavender-lilac text-slate-deep border border-lavender-periwinkle'
                    : 'bg-cloud text-slate-soft hover:bg-lavender-mist'
                }`}
              >
                {breathingModes[key].name}
              </button>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-slate-soft max-w-lg mx-auto">
            {breathingModes[breathingMode].description}
          </p>

          {/* Interactive Breathing Visual Circle */}
          <div className="relative py-12 flex items-center justify-center">
            {/* Outer pulsating aura */}
            <div
              className={`w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center transition-all duration-1000 ${
                isBreathingRunning
                  ? breathPhase.includes('Inhale')
                    ? 'scale-125 bg-lavender-lilac/50 shadow-calm-md'
                    : breathPhase.includes('Hold')
                    ? 'scale-125 bg-lavender-lilac/40 shadow-calm-md'
                    : 'scale-90 bg-sky-pale/60'
                  : 'scale-100 bg-lavender-mist/60'
              }`}
            >
              {/* Inner core circle */}
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-peach-100 via-white to-cream-100 border-4 border-lavender-periwinkle flex flex-col items-center justify-center p-6 shadow-calm-md">
                <span className="text-xs uppercase font-bold tracking-widest text-lavender-deep mb-1">
                  {isBreathingRunning ? 'Breathe' : 'Paused'}
                </span>
                <span className="text-xl sm:text-2xl font-display font-bold text-slate-deep leading-tight">
                  {breathPhase}
                </span>
                {isBreathingRunning && (
                  <span className="text-3xl font-mono font-bold text-slate-deep mt-2">
                    00:0{breathTimer}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Controls & Cycle Tracker */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setIsBreathingRunning(!isBreathingRunning)}
              className="px-8 py-3.5 rounded-2xl bg-slate-deep hover:bg-slate-soft text-pure font-bold text-sm shadow-calm-md flex items-center space-x-2 transition transform hover:-translate-y-0.5"
            >
              {isBreathingRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isBreathingRunning ? 'Pause Breathing' : 'Start Paced Breath'}</span>
            </button>
            <div className="text-xs text-slate-soft font-medium">
              Completed cycles: <span className="font-bold text-slate-deep">{completedCycles}</span>
            </div>
          </div>
        </section>
      )}

      {/* --- TOOL 2: 5-4-3-2-1 Sensory Grounding --- */}
      {activeTool === 'grounding' && (
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-lavender-lilac/70 shadow-calm-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-lavender-lilac/70 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-deep">
                5-4-3-2-1 Sensory Grounding Exercise
              </h2>
              <p className="text-xs sm:text-sm text-slate-soft mt-0.5">
                Pulls your awareness out of anxious cognitive loops by activating your 5 physical senses.
              </p>
            </div>
            <div className="text-xs font-bold text-slate-soft px-3 py-1.5 rounded-xl bg-lavender-mist">
              Step {groundingStep + 1} of 5
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-lavender-mist h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-slate-deep h-full transition-all duration-500"
              style={{ width: `${((groundingStep + 1) / 5) * 100}%` }}
            />
          </div>

          {!groundingCompleted ? (
            <div className="space-y-6 max-w-2xl mx-auto py-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-lavender-mist text-lavender-deep flex items-center justify-center mx-auto mb-2">
                  {React.createElement(groundingConfig[groundingStep].icon, { className: 'w-6 h-6' })}
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-deep">
                  {groundingConfig[groundingStep].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-soft">
                  {groundingConfig[groundingStep].description}
                </p>
              </div>

              {/* Dynamic Inputs */}
              <div className="space-y-3">
                {Array.from({ length: groundingConfig[groundingStep].count }).map((_, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-full bg-lavender-mist text-slate-deep font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={groundingInputs[groundingConfig[groundingStep].type][idx]}
                      onChange={(e) => handleGroundingInputChange(groundingConfig[groundingStep].type, idx, e.target.value)}
                      placeholder={groundingConfig[groundingStep].placeholder}
                      className="flex-1 p-3 rounded-xl border border-lavender-lilac/70 text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-center pt-4">
                <button
                  onClick={advanceGroundingStep}
                  className="px-8 py-3 rounded-2xl bg-slate-deep hover:bg-slate-soft text-pure font-bold text-sm shadow-calm-sm flex items-center space-x-2 transition"
                >
                  <span>{groundingStep === 4 ? 'Complete Exercise' : 'Next Sense Step'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 space-y-4 max-w-lg mx-auto animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-sky-pale text-slate-deep flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-deep">
                You are firmly here. In this room. In this moment.
              </h3>
              <p className="text-xs sm:text-sm text-slate-soft leading-relaxed">
                Take a long, deep breath and feel your shoulders drop away from your ears. The catastrophe your mind was projecting is not happening right now.
              </p>
              <button
                onClick={() => {
                  setGroundingCompleted(false);
                  setGroundingStep(0);
                }}
                className="px-6 py-2.5 rounded-xl border border-lavender-lilac hover:bg-cloud text-xs font-bold text-slate-deep transition"
              >
                Reset Grounding Exercise
              </button>
            </div>
          )}
        </section>
      )}

      {/* --- TOOL 3: Thought Defuser / Heavy Thought Release --- */}
      {activeTool === 'defuser' && (
        <section className="bg-white rounded-3xl p-6 sm:p-12 border border-lavender-lilac/70 shadow-calm-sm text-center space-y-8">
          <div className="max-w-xl mx-auto space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-deep">
              Cognitive Defusion
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-deep">
              The Heavy Thought Release Chamber
            </h2>
            <p className="text-xs sm:text-sm text-slate-soft">
              Write down the harsh criticism, guilt, or fear that is tormenting your mind. Once typed, watch it dissolve into light.
            </p>
          </div>

          <div className="max-w-xl mx-auto space-y-4">
            <div className="relative">
              <textarea
                value={heavyThought}
                onChange={(e) => {
                  setHeavyThought(e.target.value);
                  setDissolved(false);
                }}
                disabled={isDissolving}
                placeholder="e.g. 'I am failing everyone,' 'I am not smart enough for this university,' 'I can't survive this semester'..."
                rows={4}
                className={`w-full p-5 rounded-2xl border border-lavender-lilac/70 text-sm bg-pure focus:ring-2 focus:ring-terracotta-300 focus:outline-none transition-all duration-1000 ${
                  isDissolving ? 'opacity-0 scale-95 blur-md' : 'opacity-100 scale-100'
                }`}
              />
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleReleaseThought}
                disabled={isDissolving || !heavyThought.trim()}
                className="px-8 py-3.5 rounded-2xl bg-slate-deep hover:bg-slate-deep disabled:opacity-50 text-pure font-bold text-sm shadow-calm-sm flex items-center space-x-2 transition"
              >
                <Feather className="w-4 h-4" />
                <span>{isDissolving ? 'Dissolving Thought...' : 'Release and Let Go'}</span>
              </button>
            </div>

            {dissolved && (
              <div className="p-4 rounded-2xl bg-sky-pale text-slate-deep text-xs sm:text-sm animate-fadeIn border border-sky-muted/60">
                <p className="font-semibold text-slate-deep mb-1">✓ The thought has dissolved.</p>
                Thoughts are neurological events, not immutable truths. You are the sky; the thoughts are just passing storms.
              </div>
            )}
          </div>
        </section>
      )}

      {/* --- TOOL 4: Mindful Pomodoro Study Timer --- */}
      {activeTool === 'pomodoro' && (
        <section className="bg-white rounded-3xl p-6 sm:p-12 border border-lavender-lilac/70 shadow-calm-sm text-center space-y-8">
          <div className="max-w-lg mx-auto space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-lavender-deep">
              Gentle Academic Rhythm
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-deep">
              Mindful Student Focus Timer
            </h2>
            <p className="text-xs sm:text-sm text-slate-soft">
              Break studying into humane, low-pressure blocks with mandatory mindful breaks.
            </p>
          </div>

          {/* Timer Display */}
          <div className="py-6">
            <div className="inline-block px-10 py-6 rounded-3xl bg-cloud border-2 border-lavender-lilac/70">
              <span className="text-5xl sm:text-7xl font-mono font-bold text-slate-deep">
                {formatTimer(timerSecondsLeft)}
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-lavender-deep mt-2">
                {timerMode === 'focus' ? '🎯 Mindful Focus Interval' : '☕ Gentle Micro-Break'}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-3">
            <button
              onClick={toggleTimer}
              className="px-8 py-3.5 rounded-2xl bg-slate-deep hover:bg-slate-soft text-pure font-bold text-sm shadow-calm-sm flex items-center space-x-2 transition"
            >
              {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isTimerRunning ? 'Pause' : 'Start Timer'}</span>
            </button>
            <button
              onClick={resetTimer}
              className="p-3.5 rounded-2xl border border-lavender-lilac hover:bg-cloud text-slate-deep transition"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Micro-Break Prompts */}
          <div className="max-w-md mx-auto p-4 rounded-2xl bg-pure border border-lavender-lilac/70 text-xs text-slate-deep text-left space-y-2">
            <p className="font-bold text-slate-deep">What to do during your 5-minute break:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-soft">
              <li>Drink half a glass of room-temperature water.</li>
              <li>Roll your shoulders backwards 5 times.</li>
              <li>Gaze out the window at the furthest point in the distance for 20 seconds.</li>
            </ul>
          </div>
        </section>
      )}

      {/* --- TOOL 5: Calming Spotify Music --- */}
      {activeTool === 'music' && <SpotifyCalmPlayer />}

    </div>
  );
}
