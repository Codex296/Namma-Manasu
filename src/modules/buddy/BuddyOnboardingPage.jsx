import React, { useState } from 'react';
import { ShieldCheck, Sparkles, Check, Lock, Info } from 'lucide-react';
import {
  INTEREST_OPTIONS,
  BUDDY_TYPE_OPTIONS,
  INTERACTION_STYLE_OPTIONS,
  AVAILABILITY_OPTIONS,
  CAMPUS_MAP_CONFIG,
} from './services/sampleBuddyData';
import { suggestPreferencesFromLocalJournal } from './services/matchingEngine';

export default function BuddyOnboardingPage({ profile, onSaveProfile }) {
  const [form, setForm] = useState(
    profile || {
      displayName: '',
      department: '',
      yearOfStudy: '',
      shortIntro: '',
      collegeEmail: '',
      isVerifiedPreview: false,
      isDiscoverable: false,
      interests: [],
      buddyTypes: [],
      interactionStyles: [],
      availability: [],
      preferredSpotId: 'spot-library',
    }
  );

  const [journalConsent, setJournalConsent] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState('');

  const toggleItem = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((i) => i !== value) : [...prev[field], value],
      };
    });
  };

  const handleJournalConsentChange = (checked) => {
    setJournalConsent(checked);
    if (checked) {
      setSuggestions(suggestPreferencesFromLocalJournal());
    } else {
      setSuggestions([]);
    }
  };

  const applySuggestion = (sug) => {
    setForm((prev) => ({
      ...prev,
      interests: sug.addInterest && !prev.interests.includes(sug.addInterest)
        ? [...prev.interests, sug.addInterest]
        : prev.interests,
      buddyTypes: sug.addBuddyType && !prev.buddyTypes.includes(sug.addBuddyType)
        ? [...prev.buddyTypes, sug.addBuddyType]
        : prev.buddyTypes,
      interactionStyles: sug.addInteraction && !prev.interactionStyles.includes(sug.addInteraction)
        ? [...prev.interactionStyles, sug.addInteraction]
        : prev.interactionStyles,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.displayName.trim() || !form.shortIntro.trim()) {
      setError('Please enter a display name and a short introduction.');
      return;
    }
    if (!form.collegeEmail.includes('@') || !form.collegeEmail.includes('.')) {
      setError('Please enter a valid institutional college email address.');
      return;
    }
    setError('');
    onSaveProfile({ ...form, isVerifiedPreview: true });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-8">
      {/* College Verification Notice */}
      <div className="p-5 rounded-2xl bg-sky-pale/50 border border-sky-muted/60 space-y-2 text-xs text-slate-soft">
        <div className="flex items-center space-x-2 text-slate-deep font-semibold text-sm">
          <ShieldCheck className="w-4 h-4 text-lavender-periwinkle" />
          <span>College-Only Verification</span>
        </div>
        <p className="leading-relaxed">
          In production, MANASU BUDDY restricts access to verified students via institutional email authentication (Supabase Auth + RLS). In this local preview, entering your college email lets you explore the matching and discovery flow without transmitting data externally.
        </p>
      </div>

      {/* Basic Profile */}
      <div className="p-6 sm:p-8 rounded-2xl bg-pure/90 border border-lavender-lilac/70 shadow-calm-sm space-y-5">
        <h2 className="font-display font-semibold text-xl text-slate-deep">Basic Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-deep">
              Display Name or Nickname *
            </label>
            <input
              type="text"
              value={form.displayName}
              onChange={(e) => setForm({ ...form, displayName: e.target.value })}
              placeholder="e.g. Ananya"
              className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-deep">
              Institutional College Email *
            </label>
            <input
              type="email"
              value={form.collegeEmail}
              onChange={(e) => setForm({ ...form, collegeEmail: e.target.value })}
              placeholder="you@college.edu"
              className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-deep">
              Course or Department (Optional)
            </label>
            <input
              type="text"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              placeholder="e.g. Computer Science"
              className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-deep">
              Year of Study (Optional)
            </label>
            <input
              type="text"
              value={form.yearOfStudy}
              onChange={(e) => setForm({ ...form, yearOfStudy: e.target.value })}
              placeholder="e.g. 2nd Year"
              className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-deep">
            Short Introduction *
          </label>
          <textarea
            rows={3}
            value={form.shortIntro}
            onChange={(e) => setForm({ ...form, shortIntro: e.target.value })}
            placeholder="Share a little about what you enjoy or what kind of company feels comfortable..."
            className="w-full p-3 rounded-xl border border-lavender-lilac text-sm bg-cloud focus:outline-none"
          />
        </div>
      </div>

      {/* Optional Journal-Based Personalization */}
      <div className="p-6 sm:p-8 rounded-2xl bg-lavender-mist/60 border border-lavender-lilac space-y-4">
        <div className="flex items-start space-x-3">
          <input
            id="journal-opt-in"
            type="checkbox"
            checked={journalConsent}
            onChange={(e) => handleJournalConsentChange(e.target.checked)}
            className="mt-1 accent-lavender-periwinkle"
          />
          <label htmlFor="journal-opt-in" className="text-xs sm:text-sm text-slate-deep space-y-1 cursor-pointer">
            <span className="font-semibold flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-lavender-periwinkle" />
              <span>Optional: Suggest preferences from my on-device journal</span>
            </span>
            <span className="block text-xs text-slate-soft">
              Analyzed locally on your device only. Private journal entries are never shared, never transmitted, and never used for diagnoses.
            </span>
          </label>
        </div>

        {suggestions.length > 0 && (
          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold text-slate-deep">Optional suggestions (tap to apply):</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => applySuggestion(s)}
                  className="px-3 py-1.5 rounded-full bg-pure border border-lavender-lilac text-xs text-slate-deep hover:bg-sky-pale transition-calm"
                >
                  + {s.text}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interests, Buddy Types, Interaction, Availability */}
      <div className="p-6 sm:p-8 rounded-2xl bg-pure/90 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-slate-deep">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem('interests', item)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-calm ${
                  form.interests.includes(item)
                    ? 'bg-slate-deep text-pure'
                    : 'bg-cloud text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-slate-deep">What kind of buddy are you looking for?</h3>
          <div className="flex flex-wrap gap-2">
            {BUDDY_TYPE_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem('buddyTypes', item)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-calm ${
                  form.buddyTypes.includes(item)
                    ? 'bg-slate-deep text-pure'
                    : 'bg-cloud text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-slate-deep">Preferred interaction</h3>
          <div className="flex flex-wrap gap-2">
            {INTERACTION_STYLE_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem('interactionStyles', item)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-calm ${
                  form.interactionStyles.includes(item)
                    ? 'bg-slate-deep text-pure'
                    : 'bg-cloud text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-slate-deep">Availability</h3>
          <div className="flex flex-wrap gap-2">
            {AVAILABILITY_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem('availability', item)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-calm ${
                  form.availability.includes(item)
                    ? 'bg-slate-deep text-pure'
                    : 'bg-cloud text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-deep">
            Preferred Public Campus Meeting Spot (Optional)
          </label>
          <select
            value={form.preferredSpotId}
            onChange={(e) => setForm({ ...form, preferredSpotId: e.target.value })}
            className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud focus:outline-none"
          >
            {CAMPUS_MAP_CONFIG.spots.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.category})
              </option>
            ))}
          </select>
        </div>

        {/* Explicit Opt-In Discoverability */}
        <label className="flex items-start space-x-3 pt-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isDiscoverable}
            onChange={(e) => setForm({ ...form, isDiscoverable: e.target.checked })}
            className="mt-1 accent-lavender-periwinkle"
          />
          <span className="text-xs text-slate-soft leading-relaxed">
            <strong className="text-slate-deep">Opt in to be discoverable:</strong> Allow verified students from my college to see my buddy profile. You can pause or disable this anytime.
          </span>
        </label>
      </div>

      {error && (
        <p className="text-xs font-semibold text-slate-deep bg-pastel-pink/70 p-3 rounded-xl border border-lavender-lilac">
          {error}
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          className="px-7 py-3 rounded-full bg-slate-deep hover:bg-slate-soft text-pure font-semibold text-sm transition-calm flex items-center space-x-2 shadow-calm-sm"
        >
          <Check className="w-4 h-4" />
          <span>Save Buddy Profile</span>
        </button>
      </div>
    </form>
  );
}
