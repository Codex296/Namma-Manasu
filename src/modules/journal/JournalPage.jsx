import React, { useState, useEffect, useRef } from 'react';
import {
  BookHeart,
  Eye,
  EyeOff,
  Trash2,
  Download,
  Lock,
  Search,
  Edit3,
  Check,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/api';
import { MOOD_LEVELS } from '../../constants/promptsData';

export default function JournalPage({ onNavigate, onOpenCrisis, initialTab = 'journal' }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(initialTab); // 'journal' | 'checkin'

  // --- Account-Isolated Private Journal State ---
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [entries, setEntries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPrivacyBlur, setIsPrivacyBlur] = useState(false);
  const [journalStatus, setJournalStatus] = useState('');
  const [journalError, setJournalError] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const autosaveTimerRef = useRef(null);
  const lastSavedSnapshotRef = useRef('');

  // --- Voluntary Check-In & Mood Calendar State ---
  const [selectedMood, setSelectedMood] = useState(3);
  const [checkinSaved, setCheckinSaved] = useState('');
  const [moodHistory, setMoodHistory] = useState({}); // { 'YYYY-MM-DD': score }
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  });

  const formatDateKey = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const todayKey = formatDateKey(new Date());

  const loadMoodCheckins = async () => {
    let localMap = {};
    try {
      const raw = localStorage.getItem('namma_manasu_mood_checkins');
      if (raw) localMap = JSON.parse(raw);
    } catch {}

    if (user) {
      const res = await apiClient.listMoodCheckins();
      if (res.ok && Array.isArray(res.data?.checkins)) {
        const remoteMap = {};
        for (const item of res.data.checkins) {
          remoteMap[item.checkin_date] = item.mood_score;
        }
        setMoodHistory({ ...localMap, ...remoteMap });
        return;
      }
    }
    setMoodHistory(localMap);
  };

  const handleSaveMoodCheckin = async () => {
    const targetDate = selectedCalendarDate || todayKey;
    const updated = { ...moodHistory, [targetDate]: selectedMood };
    setMoodHistory(updated);
    try {
      localStorage.setItem('namma_manasu_mood_checkins', JSON.stringify(updated));
    } catch {}

    if (user) {
      const res = await apiClient.saveMoodCheckin({
        checkin_date: targetDate,
        mood_score: selectedMood,
      });
      if (!res.ok) {
        setCheckinSaved('Saved locally on this device (sign in or check backend to sync).');
        setTimeout(() => setCheckinSaved(''), 3500);
        return;
      }
    }
    setCheckinSaved('Check-in saved. Take care of yourself today.');
    setTimeout(() => setCheckinSaved(''), 3000);
  };

  const getWeeklyReflection = () => {
    const scores = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = formatDateKey(d);
      if (moodHistory[key]) scores.push(moodHistory[key]);
    }
    if (scores.length === 0) {
      return {
        tone: 'neutral',
        text: 'Whenever you feel ready to check in, your past moods will gently appear here.',
      };
    }
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    if (avg <= 2.2) {
      return {
        tone: 'heavy',
        text: 'This past week has carried a lot of heavy moments. Please be gentle with yourself—you do not have to carry everything alone, and reaching out to a trusted friend, counsellor, or helpline is always okay.',
      };
    }
    if (avg <= 3.4) {
      return {
        tone: 'mixed',
        text: "You've had some tiring or mixed days this week. Getting through each day at your own pace still counts—remember to protect small moments of rest.",
      };
    }
    return {
      tone: 'steady',
      text: 'Things have felt a bit steadier or gentler over the past week. Notice what helped bring you breathing room, and keep caring for yourself at your own pace.',
    };
  };

  const loadAccountEntries = async () => {
    if (!user) {
      setEntries([]);
      return;
    }
    setLoadingEntries(true);
    const res = await apiClient.listJournal();
    if (res.ok && res.data?.entries) {
      setEntries(res.data.entries);
    }
    setLoadingEntries(false);
  };

  useEffect(() => {
    loadAccountEntries();
    loadMoodCheckins();
  }, [user]);

  const saveToBackend = async ({ isAuto = false } = {}) => {
    if (!user) return;
    const trimmedContent = content.trim();
    const trimmedTitle = title.trim() || null;
    if (!trimmedContent) {
      if (!isAuto) setJournalError('Please write something before saving.');
      return;
    }

    const snapshot = `${editingId || 'new'}::${trimmedTitle || ''}::${trimmedContent}`;
    if (isAuto && snapshot === lastSavedSnapshotRef.current) return;

    setSaving(true);
    setJournalError('');
    setJournalStatus(isAuto ? 'Autosaving...' : 'Saving...');

    if (editingId) {
      const res = await apiClient.updateJournal(editingId, { title: trimmedTitle, content: trimmedContent });
      setSaving(false);
      if (res.ok) {
        lastSavedSnapshotRef.current = `${editingId}::${trimmedTitle || ''}::${trimmedContent}`;
        setJournalStatus(isAuto ? 'Autosaved privately.' : 'Entry updated privately.');
        if (!isAuto) {
          setEditingId(null);
          setTitle('');
          setContent('');
          lastSavedSnapshotRef.current = '';
        }
        await loadAccountEntries();
      } else {
        setJournalStatus('');
        setJournalError(res.error || 'Could not update journal entry.');
      }
    } else {
      const res = await apiClient.createJournal({ title: trimmedTitle, content: trimmedContent });
      setSaving(false);
      if (res.ok) {
        const newId = res.data?.entry?.entry_id || null;
        setJournalStatus(isAuto ? 'Autosaved privately.' : 'Saved privately to your account.');
        if (isAuto && newId) {
          setEditingId(newId);
          lastSavedSnapshotRef.current = `${newId}::${trimmedTitle || ''}::${trimmedContent}`;
        } else {
          setTitle('');
          setContent('');
          lastSavedSnapshotRef.current = '';
        }
        await loadAccountEntries();
      } else {
        setJournalStatus('');
        setJournalError(res.error || 'Could not save journal entry.');
      }
    }
    setTimeout(() => setJournalStatus(''), 3000);
  };

  useEffect(() => {
    if (!user || !content.trim()) return;
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = setTimeout(() => {
      saveToBackend({ isAuto: true });
    }, 2000);
    return () => {
      if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    };
  }, [title, content, user]);

  const handleSaveEntry = async (e) => {
    e.preventDefault();
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    await saveToBackend({ isAuto: false });
  };

  const handleEditEntry = (entry) => {
    setEditingId(entry.entry_id);
    setTitle(entry.title || '');
    setContent(entry.content);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteEntry = async (entryId) => {
    const res = await apiClient.deleteJournal(entryId);
    if (res.ok) {
      setEntries((prev) => prev.filter((e) => e.entry_id !== entryId));
      if (editingId === entryId) {
        setEditingId(null);
        setTitle('');
        setContent('');
      }
    }
  };

  const handleExportEntries = async () => {
    if (!user) return;
    const res = await apiClient.exportJournal();
    if (!res.ok) return;
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(res.data, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute('download', `namma_manasu_journal_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const filteredEntries = entries.filter(
    (e) =>
      (e.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-lavender-periwinkle">
          My Space · Private & Unjudged
        </p>
        <h1 className="text-3xl sm:text-4xl font-display font-semibold text-slate-deep">
          Take a breath. Write at your own pace.
        </h1>
        <p className="text-sm text-slate-soft max-w-2xl leading-relaxed">
          Your journal is strictly private to your account. Entries are never shared with other students, Buddy profiles, administrators, or machine-learning models.
        </p>
      </header>

      {/* Mode Switcher */}
      <div className="flex gap-2 border-b border-lavender-lilac/50 pb-3">
        <button
          onClick={() => setActiveTab('journal')}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-calm ${
            activeTab === 'journal'
              ? 'bg-slate-deep text-pure'
              : 'bg-pure/80 text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
          }`}
        >
          Write Privately (Journal)
        </button>
        <button
          onClick={() => setActiveTab('checkin')}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-calm ${
            activeTab === 'checkin'
              ? 'bg-slate-deep text-pure'
              : 'bg-pure/80 text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
          }`}
        >
          Emotional Check-In
        </button>
      </div>

      {activeTab === 'journal' && (
        <div className="space-y-8">
          {!user ? (
            <div className="p-8 rounded-3xl bg-pure/90 border border-lavender-lilac/70 text-center space-y-4">
              <Lock className="w-8 h-8 text-lavender-periwinkle mx-auto" />
              <h2 className="font-display font-semibold text-xl text-slate-deep">
                Sign in for Account-Isolated Private Journaling
              </h2>
              <p className="text-xs sm:text-sm text-slate-soft max-w-md mx-auto leading-relaxed">
                To keep your entries isolated to your own account across sessions—and never rely on unencrypted browser storage—please sign in or create a simple account.
              </p>
              <button
                onClick={() => onNavigate('auth')}
                className="px-6 py-2.5 rounded-full bg-slate-deep text-pure text-xs font-semibold"
              >
                Sign In / Create Account
              </button>
            </div>
          ) : (
            <>
              {/* Distraction-Free Writing Area */}
              <form
                onSubmit={handleSaveEntry}
                className="p-6 sm:p-8 rounded-3xl bg-pure/95 border border-lavender-lilac/70 shadow-calm-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-slate-muted">
                    {new Date().toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPrivacyBlur(!isPrivacyBlur)}
                    className="px-3 py-1 rounded-full bg-cloud border border-lavender-lilac text-xs font-semibold text-slate-deep flex items-center space-x-1.5"
                  >
                    {isPrivacyBlur ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{isPrivacyBlur ? 'Unblur Text' : 'Privacy Blur'}</span>
                  </button>
                </div>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Optional title..."
                  className={`w-full p-2.5 rounded-xl border border-lavender-lilac/60 text-sm bg-cloud focus:outline-none ${
                    isPrivacyBlur ? 'blur-sm select-none' : ''
                  }`}
                />

                <textarea
                  rows={9}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write whatever is on your mind. Nobody else can read this..."
                  className={`w-full p-4 rounded-2xl border border-lavender-lilac/60 text-sm bg-cloud leading-relaxed focus:outline-none ${
                    isPrivacyBlur ? 'blur-sm select-none' : ''
                  }`}
                />

                {journalError && (
                  <div className="p-3 rounded-xl bg-pastel-pink/70 border border-lavender-lilac text-xs font-semibold text-slate-deep">
                    {journalError}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-lavender-periwinkle font-semibold">
                    {journalStatus}
                  </span>
                  <div className="flex items-center space-x-2">
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setTitle('');
                          setContent('');
                          lastSavedSnapshotRef.current = '';
                        }}
                        className="px-4 py-2 rounded-full border border-lavender-lilac text-xs font-semibold text-slate-soft"
                      >
                        New Entry
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-6 py-2.5 rounded-full bg-slate-deep hover:bg-slate-soft text-pure text-xs font-semibold flex items-center space-x-1.5 transition-calm disabled:opacity-60"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{saving ? 'Saving...' : editingId ? 'Save & Finish' : 'Save Privately'}</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Previous Entries */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="font-display font-semibold text-xl text-slate-deep">
                    Your Past Entries ({entries.length})
                  </h2>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-muted absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search entries..."
                        className="pl-8 pr-3 py-1.5 rounded-full border border-lavender-lilac text-xs bg-pure focus:outline-none"
                      />
                    </div>
                    {entries.length > 0 && (
                      <button
                        onClick={handleExportEntries}
                        className="px-3 py-1.5 rounded-full border border-lavender-lilac bg-pure text-xs font-semibold text-slate-deep flex items-center space-x-1 hover:bg-cloud"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export</span>
                      </button>
                    )}
                  </div>
                </div>

                {loadingEntries ? (
                  <p className="text-xs text-slate-muted">Loading your private entries...</p>
                ) : filteredEntries.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-pure/80 border border-lavender-lilac/60 text-center space-y-2">
                    <BookHeart className="w-7 h-7 text-lavender-periwinkle mx-auto" />
                    <p className="text-xs text-slate-soft">
                      {entries.length === 0
                        ? 'Your private journal is empty. Whenever you are ready, your thoughts are safe here.'
                        : 'No entries match your search.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredEntries.map((entry) => (
                      <div
                        key={entry.entry_id}
                        className="p-5 rounded-2xl bg-pure/90 border border-lavender-lilac/60 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            {entry.title && (
                              <h3 className="font-semibold text-sm text-slate-deep">{entry.title}</h3>
                            )}
                            <p className="text-[11px] text-slate-muted">
                              {new Date(entry.updated_at).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <button
                              onClick={() => handleEditEntry(entry)}
                              className="p-1.5 rounded-lg hover:bg-cloud text-slate-soft"
                              title="Edit entry"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteEntry(entry.entry_id)}
                              className="p-1.5 rounded-lg hover:bg-pastel-pink/50 text-slate-soft"
                              title="Delete entry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-soft whitespace-pre-line leading-relaxed">
                          {entry.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'checkin' && (() => {
        const year = calendarMonth.getFullYear();
        const month = calendarMonth.getMonth();
        const firstDayOfWeek = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const monthLabel = calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        const weeklyReflection = getWeeklyReflection();
        const selectedDayScore = moodHistory[selectedCalendarDate];
        const selectedDayMood = MOOD_LEVELS.find((m) => m.score === selectedDayScore);

        return (
          <div className="space-y-6">
            <section className="p-6 sm:p-8 rounded-3xl bg-pure/95 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
              <div className="space-y-1">
                <h2 className="font-display font-semibold text-xl text-slate-deep">
                  How are you feeling {selectedCalendarDate === todayKey ? 'today' : `on ${selectedCalendarDate}`}?
                </h2>
                <p className="text-xs text-slate-soft">
                  A gentle check-in just for you. You can skip anything you don't want to answer.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {MOOD_LEVELS.map((level) => (
                  <button
                    key={level.score}
                    onClick={() => setSelectedMood(level.score)}
                    className={`p-4 rounded-2xl border text-center transition-calm space-y-1 ${
                      selectedMood === level.score
                        ? 'border-slate-deep bg-lavender-mist'
                        : 'border-lavender-lilac/60 bg-cloud hover:bg-pure'
                    }`}
                  >
                    <span className="text-2xl block">{level.emoji}</span>
                    <span className="text-xs font-semibold text-slate-deep block">{level.label}</span>
                  </button>
                ))}
              </div>

              {selectedMood === 1 && (
                <div className="p-4 rounded-2xl bg-pastel-pink/50 border border-lavender-lilac flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-deep">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-lavender-periwinkle shrink-0" />
                    <span>You don't have to carry this alone. Verified 24/7 support is available right now.</span>
                  </div>
                  <button
                    onClick={onOpenCrisis}
                    className="px-4 py-2 rounded-full bg-slate-deep text-pure font-semibold shrink-0"
                  >
                    Get Help Now
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-lavender-periwinkle font-semibold">{checkinSaved}</span>
                <button
                  onClick={handleSaveMoodCheckin}
                  className="px-6 py-2.5 rounded-full bg-slate-deep text-pure text-xs font-semibold"
                >
                  Save Check-In
                </button>
              </div>
            </section>

            {/* Past Moods Calendar + Weekly Reflection */}
            <section className="p-6 sm:p-8 rounded-3xl bg-pure/95 border border-lavender-lilac/70 shadow-calm-sm space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-lavender-periwinkle" />
                  <h3 className="font-display font-semibold text-lg text-slate-deep">
                    Past Moods
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
                    aria-label="Previous month"
                    className="p-1.5 rounded-full border border-lavender-lilac/60 hover:bg-lavender-mist text-slate-deep"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-semibold text-slate-deep min-w-[120px] text-center">
                    {monthLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
                    aria-label="Next month"
                    className="p-1.5 rounded-full border border-lavender-lilac/60 hover:bg-lavender-mist text-slate-deep"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-slate-muted">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <div key={d} className="py-1">{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                  <div key={`empty-${idx}`} className="h-12 sm:h-14" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const dayNum = idx + 1;
                  const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const score = moodHistory[dateKey];
                  const mood = MOOD_LEVELS.find((m) => m.score === score);
                  const isToday = dateKey === todayKey;
                  const isSelected = dateKey === selectedCalendarDate;

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      onClick={() => {
                        setSelectedCalendarDate(dateKey);
                        if (score) setSelectedMood(score);
                      }}
                      title={mood ? `${dateKey}: ${mood.label}` : dateKey}
                      className={`h-12 sm:h-14 rounded-xl border flex flex-col items-center justify-center transition-calm ${
                        isSelected
                          ? 'border-slate-deep bg-lavender-mist/80'
                          : isToday
                          ? 'border-lavender-periwinkle bg-sky-pale/40'
                          : 'border-lavender-lilac/40 bg-cloud/70 hover:bg-lavender-mist/40'
                      }`}
                    >
                      <span className="text-[11px] font-semibold text-slate-deep">{dayNum}</span>
                      <span className="text-sm leading-none mt-0.5">
                        {mood ? mood.emoji : <span className="text-[10px] text-slate-muted">·</span>}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedDayMood && (
                <p className="text-xs text-slate-soft">
                  <strong>{selectedCalendarDate}:</strong> {selectedDayMood.emoji} {selectedDayMood.label}
                </p>
              )}

              {/* Past-Week Reflection Message */}
              <div className="p-4 rounded-2xl bg-sky-pale/50 border border-sky-muted/60 text-xs sm:text-sm text-slate-deep leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p>{weeklyReflection.text}</p>
                {weeklyReflection.tone === 'heavy' && (
                  <button
                    type="button"
                    onClick={onOpenCrisis}
                    className="px-4 py-1.5 rounded-full bg-slate-deep text-pure text-xs font-semibold shrink-0 self-start sm:self-auto"
                  >
                    Find Support
                  </button>
                )}
              </div>
            </section>
          </div>
        );
      })()}
    </div>
  );
}
