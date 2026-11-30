import React, { useState, useEffect } from 'react';
import { 
  BookHeart, 
  Smile, 
  Eye, 
  EyeOff, 
  Trash2, 
  Download, 
  Lock, 
  Sparkles, 
  Calendar, 
  Heart, 
  HelpCircle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  MOOD_LEVELS, 
  EMOTIONAL_TAGS, 
  PHYSICAL_SENSATIONS, 
  GUIDED_JOURNAL_PROMPTS 
} from '../../constants/promptsData';

export default function JournalPage({ onNavigate, onOpenCrisis }) {
  const [selectedMood, setSelectedMood] = useState(3);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedSensations, setSelectedSensations] = useState([]);
  const [energyLevel, setEnergyLevel] = useState(5);
  const [checkinNotes, setCheckinNotes] = useState('');
  
  // Guided prompt state
  const [activePrompt, setActivePrompt] = useState(GUIDED_JOURNAL_PROMPTS[0]);
  const [promptResponse, setPromptResponse] = useState('');

  // Freeform Journal state
  const [journalText, setJournalText] = useState('');
  const [isPrivacyShieldActive, setIsPrivacyShieldActive] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  // History state
  const [history, setHistory] = useState([]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('namma_manasu_journal_history');
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
      const draftJournal = localStorage.getItem('namma_manasu_current_draft');
      if (draftJournal) {
        setJournalText(draftJournal);
      }
    } catch {}
  }, []);

  const toggleTag = (tag) => {
    setSelectedTags((prev) => 
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleSensation = (sensation) => {
    setSelectedSensations((prev) => 
      prev.includes(sensation) ? prev.filter((s) => s !== sensation) : [...prev, sensation]
    );
  };

  const handleSaveCheckin = () => {
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      displayDate: new Date().toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      mood: selectedMood,
      moodObj: MOOD_LEVELS.find((m) => m.score === selectedMood),
      tags: selectedTags,
      sensations: selectedSensations,
      energy: energyLevel,
      notes: checkinNotes,
      promptTitle: activePrompt?.title,
      promptResponse: promptResponse,
      freeformSnippet: journalText.slice(0, 100),
    };

    const updated = [newEntry, ...history];
    setHistory(updated);
    try {
      localStorage.setItem('namma_manasu_journal_history', JSON.stringify(updated));
      setSaveStatus('Check-in recorded privately.');
      setTimeout(() => setSaveStatus(''), 3000);
      setCheckinNotes('');
      setPromptResponse('');
    } catch {}
  };

  const handleJournalChange = (text) => {
    setJournalText(text);
    try {
      localStorage.setItem('namma_manasu_current_draft', text);
    } catch {}
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      exportedAt: new Date().toISOString(),
      journalDraft: journalText,
      history: history
    }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `namma_manasu_journal_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleClearAllData = () => {
    if (window.confirm("Are you sure you want to delete all local check-in entries and journal drafts from this device? This cannot be undone.")) {
      localStorage.removeItem('namma_manasu_journal_history');
      localStorage.removeItem('namma_manasu_current_draft');
      setHistory([]);
      setJournalText('');
      setSaveStatus('All local data cleared.');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 animate-fadeIn">
      
      {/* Header with Privacy Guarantee */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lavender-light text-lavender-dark text-xs font-semibold">
              <BookHeart className="w-4 h-4" />
              <span>Emotional Check-In & Private Journal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-cocoa-800">
              A private space to breathe and untangle your mind.
            </h1>
            <p className="text-sm sm:text-base text-cocoa-600 max-w-3xl">
              No judgment. No scoreboards. Everything you write stays strictly in your browser's private local storage. 
              Nothing is ever sent to a server.
            </p>
          </div>

          {/* Privacy Badge */}
          <div className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-white border border-peach-200 text-xs text-cocoa-600 shadow-warm-sm shrink-0">
            <Lock className="w-4 h-4 text-sage-dark" />
            <div>
              <p className="font-bold text-cocoa-800">100% Client-Side Privacy</p>
              <p className="text-[10px] text-cocoa-400">Zero external transmission</p>
            </div>
          </div>
        </div>

        {/* Crisis Recommendation Alert if user selects Deeply Overwhelmed */}
        {selectedMood === 1 && (
          <div className="p-4 rounded-2xl bg-rose-light/60 border border-rose-muted flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
            <div className="flex items-center space-x-3 text-cocoa-800">
              <AlertCircle className="w-5 h-5 text-terracotta-600 shrink-0" />
              <p className="text-xs sm:text-sm">
                <strong>We hear how much pain you are carrying right now.</strong> Please remember you don't have to face this alone.
              </p>
            </div>
            <button
              onClick={onOpenCrisis}
              className="px-4 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 text-xs font-bold shrink-0 transition"
            >
              Connect to 24/7 Lifeline (Free)
            </button>
          </div>
        )}
      </section>

      {/* Section 1: Multi-Dimensional Emotional Check-in */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-peach-200 shadow-warm-sm space-y-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-cocoa-800">
            Step 1: How does your mind feel right now?
          </h2>
          <p className="text-xs sm:text-sm text-cocoa-500 mt-1">
            Tap a mood that matches your current state. Be as honest as you need to be.
          </p>
        </div>

        {/* 5-Level Mood Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {MOOD_LEVELS.map((level) => {
            const isSelected = selectedMood === level.score;
            return (
              <button
                key={level.score}
                onClick={() => setSelectedMood(level.score)}
                className={`p-4 rounded-2xl border-2 text-center transition-warm flex flex-col items-center justify-between gap-2 ${
                  isSelected
                    ? 'border-terracotta-500 bg-peach-100/70 shadow-warm-sm scale-[1.02]'
                    : 'border-peach-200/80 hover:border-peach-300 hover:bg-cream-50'
                }`}
              >
                <span className="text-3xl">{level.emoji}</span>
                <div>
                  <span className="block font-bold text-xs sm:text-sm text-cocoa-800">
                    {level.label}
                  </span>
                  <span className="text-[10px] text-cocoa-500 line-clamp-2 mt-0.5">
                    {level.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Emotional Stressors Tags */}
        <div className="space-y-3 pt-2">
          <label className="block text-xs sm:text-sm font-bold text-cocoa-700">
            What are the primary emotions or pressures present? (Select all that fit)
          </label>
          <div className="flex flex-wrap gap-2">
            {EMOTIONAL_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-warm ${
                    isSelected
                      ? 'bg-terracotta-500 text-cream-50 shadow-warm-sm'
                      : 'bg-peach-100/70 text-cocoa-700 hover:bg-peach-200/80 border border-peach-200'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Physical Sensations in the Body */}
        <div className="space-y-3 pt-2">
          <label className="block text-xs sm:text-sm font-bold text-cocoa-700">
            Where is this sitting in your body?
          </label>
          <div className="flex flex-wrap gap-2">
            {PHYSICAL_SENSATIONS.map((sensation) => {
              const isSelected = selectedSensations.includes(sensation);
              return (
                <button
                  key={sensation}
                  onClick={() => toggleSensation(sensation)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-warm ${
                    isSelected
                      ? 'bg-sage-dark text-white shadow-warm-sm'
                      : 'bg-cream-200/60 text-cocoa-700 hover:bg-sage-light border border-sage-soft/60'
                  }`}
                >
                  {sensation}
                </button>
              );
            })}
          </div>
        </div>

        {/* Energy Level Slider */}
        <div className="space-y-2 pt-2 max-w-md">
          <div className="flex justify-between items-center text-xs font-bold text-cocoa-700">
            <span>Current Energy Level:</span>
            <span className="text-terracotta-600 text-sm font-mono">{energyLevel} / 10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={energyLevel}
            onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
            className="w-full accent-terracotta-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-cocoa-400">
            <span>Depleted (1)</span>
            <span>Neutral (5)</span>
            <span>Energized (10)</span>
          </div>
        </div>

        {/* Quick check-in note */}
        <div className="space-y-2 pt-2">
          <label className="block text-xs sm:text-sm font-bold text-cocoa-700">
            One short line to capture this moment (Optional)
          </label>
          <input
            type="text"
            value={checkinNotes}
            onChange={(e) => setCheckinNotes(e.target.value)}
            placeholder="e.g. Trying to finish assignment 3 while fighting a headache..."
            className="w-full p-3 rounded-xl border border-peach-200 text-sm focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-peach-100">
          <span className="text-xs text-sage-dark font-medium">
            {saveStatus}
          </span>
          <button
            onClick={handleSaveCheckin}
            className="px-6 py-3 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 font-bold text-sm shadow-warm-sm transition"
          >
            Save Check-In Entry
          </button>
        </div>
      </section>

      {/* Section 2: Student Guided Prompts & Freeform Journal */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left: Guided Prompts */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta-600">
              Gentle Prompts
            </span>
            <h3 className="text-xl font-display font-bold text-cocoa-800">
              Guided Student Reflections
            </h3>
            <p className="text-xs text-cocoa-500">
              Select a prompt that speaks to where you feel stuck today.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {GUIDED_JOURNAL_PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                onClick={() => setActivePrompt(prompt)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                  activePrompt?.id === prompt.id
                    ? 'bg-lavender-muted text-cocoa-900 font-bold'
                    : 'bg-peach-100/60 hover:bg-peach-200/80 text-cocoa-700'
                }`}
              >
                {prompt.title}
              </button>
            ))}
          </div>

          {activePrompt && (
            <div className="p-4 rounded-2xl bg-cream-50 border border-lavender-soft/60 space-y-3">
              <p className="text-xs font-bold text-lavender-dark uppercase tracking-wider">
                {activePrompt.category}
              </p>
              <p className="text-sm font-medium text-cocoa-800 leading-relaxed italic">
                "{activePrompt.prompt}"
              </p>
              <textarea
                value={promptResponse}
                onChange={(e) => setPromptResponse(e.target.value)}
                placeholder="Write your reflection here..."
                rows={5}
                className="w-full p-3 rounded-xl border border-peach-200 text-sm bg-white focus:ring-2 focus:ring-terracotta-300 focus:outline-none"
              />
              <button
                onClick={handleSaveCheckin}
                className="px-4 py-2 rounded-xl bg-cocoa-700 hover:bg-cocoa-800 text-cream-50 text-xs font-bold transition"
              >
                Save Reflection to History
              </button>
            </div>
          )}
        </div>

        {/* Right: Freeform Journal with Shoulder-Shield Privacy Blur */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-peach-200 shadow-warm-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sage-dark">
                  Freeform Thought Sanctuary
                </span>
                <h3 className="text-xl font-display font-bold text-cocoa-800">
                  Uncensored Thought Vent
                </h3>
              </div>

              {/* Privacy Shield Toggle */}
              <button
                onClick={() => setIsPrivacyShieldActive(!isPrivacyShieldActive)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition ${
                  isPrivacyShieldActive
                    ? 'bg-terracotta-500 text-cream-50 shadow-warm-sm'
                    : 'bg-cream-200 text-cocoa-700 hover:bg-cream-300'
                }`}
                title="Blurs your text on screen to protect from shoulder surfing"
              >
                {isPrivacyShieldActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{isPrivacyShieldActive ? 'Shield Active' : 'Privacy Blur'}</span>
              </button>
            </div>

            <p className="text-xs text-cocoa-500">
              Type anything without filtering. Auto-saves locally as you type. Toggle Privacy Blur if in a campus library or shared hostel room.
            </p>

            <div className="relative">
              <textarea
                value={journalText}
                onChange={(e) => handleJournalChange(e.target.value)}
                placeholder="Pour your thoughts out here. What is hurting? What are you afraid of? Nobody else is watching..."
                rows={10}
                className={`w-full p-4 rounded-2xl border border-peach-200 text-sm bg-cream-50/50 leading-relaxed focus:ring-2 focus:ring-terracotta-300 focus:outline-none transition-all ${
                  isPrivacyShieldActive ? 'filter blur-sm select-none' : ''
                }`}
              />
            </div>

            <div className="flex justify-between items-center text-[11px] text-cocoa-400">
              <span>{journalText.split(/\s+/).filter(Boolean).length} words</span>
              <span>Saved locally to your device</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Check-in History & Privacy Controls */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-peach-200 shadow-warm-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-peach-200 pb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-cocoa-800">
              Your Past Check-In History
            </h3>
            <p className="text-xs text-cocoa-500">
              Stored locally on this device. Review past patterns with gentle self-compassion.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportData}
              className="px-3.5 py-2 rounded-xl border border-peach-300 hover:bg-peach-50 text-xs font-bold text-cocoa-700 flex items-center space-x-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export (JSON)</span>
            </button>
            <button
              onClick={handleClearAllData}
              className="px-3.5 py-2 rounded-xl border border-red-200 hover:bg-red-50 text-xs font-bold text-red-700 flex items-center space-x-1.5 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Wipe Data</span>
            </button>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <BookHeart className="w-10 h-10 text-peach-300 mx-auto" />
            <p className="text-sm font-semibold text-cocoa-700">No check-in entries yet.</p>
            <p className="text-xs text-cocoa-400 max-w-sm mx-auto">
              Your completed check-ins will appear here in chronological order. They never leave this browser.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((entry) => (
              <div
                key={entry.id}
                className="p-5 rounded-2xl bg-cream-50 border border-peach-200/80 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{entry.moodObj?.emoji || '⛅'}</span>
                    <span className="font-bold text-xs text-cocoa-800">
                      {entry.moodObj?.label || 'Mood'}
                    </span>
                  </div>
                  <span className="text-[10px] text-cocoa-400">
                    {entry.displayDate}
                  </span>
                </div>

                {entry.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {entry.tags.map((t, i) => (
                      <span key={i} className="text-[9px] px-2 py-0.5 rounded-md bg-peach-200 text-cocoa-800 font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {entry.notes && (
                  <p className="text-xs text-cocoa-700 italic border-l-2 border-terracotta-400 pl-2">
                    "{entry.notes}"
                  </p>
                )}

                {entry.promptTitle && (
                  <div className="text-[11px] text-cocoa-600 bg-white p-2 rounded-lg border border-peach-100">
                    <span className="font-semibold text-lavender-dark block">{entry.promptTitle}:</span>
                    <span className="line-clamp-2">{entry.promptResponse}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
