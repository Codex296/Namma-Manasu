import React, { useState, useEffect, useRef } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import {
  INTEREST_OPTIONS,
  BUDDY_TYPE_OPTIONS,
  INTERACTION_STYLE_OPTIONS,
  AVAILABILITY_OPTIONS,
} from './services/sampleBuddyData';

export default function BuddyOnboardingPage({ profile, onSaveProfile }) {
  const [form, setForm] = useState({
    display_name: '',
    department: '',
    year_of_study: '',
    short_intro: '',
    interests: [],
    buddy_types: [],
    interaction_styles: [],
    availability: [],
    is_discoverable: false,
  });
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const isDirtyRef = useRef(false);

  useEffect(() => {
    if (profile && !isDirtyRef.current) {
      setForm({
        display_name: profile.display_name || '',
        department: profile.department || '',
        year_of_study: profile.year_of_study || '',
        short_intro: profile.short_intro || '',
        interests: profile.interests || [],
        buddy_types: profile.buddy_types || [],
        interaction_styles: profile.interaction_styles || [],
        availability: profile.availability || [],
        is_discoverable: Boolean(profile.is_discoverable),
      });
    }
  }, [profile]);

  const updateField = (patch) => {
    isDirtyRef.current = true;
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const toggleItem = (field, value) => {
    isDirtyRef.current = true;
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((i) => i !== value) : [...prev[field], value],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    if (!form.display_name.trim()) {
      setErrorMsg('Display name is required.');
      return;
    }
    setSaving(true);
    const result = await onSaveProfile({
      ...form,
      display_name: form.display_name.trim(),
      department: form.department.trim(),
      year_of_study: form.year_of_study.trim(),
      short_intro: form.short_intro.trim(),
    });
    setSaving(false);
    if (result === true || result?.ok) {
      isDirtyRef.current = false;
      setStatusMsg(
        form.is_discoverable
          ? 'Profile saved. Your profile is now discoverable to other students.'
          : 'Profile saved. Discoverability is currently off.'
      );
      setTimeout(() => setStatusMsg(''), 4000);
    } else {
      setErrorMsg(result?.error || 'Could not save your Buddy profile. Please ensure you are signed in and the backend is running.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
      <div className="p-4 rounded-2xl bg-sky-pale/50 border border-sky-muted/60 text-xs text-slate-soft flex items-start space-x-2.5">
        <ShieldCheck className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
        <p>
          Only approved profile fields are shown to other students in MANASU BUDDY. Private journal entries are never shared or used here.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
        <h2 className="font-display font-semibold text-xl text-slate-deep">Buddy Profile</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-deep mb-1">Display Name *</label>
            <input
              type="text"
              required
              value={form.display_name}
              onChange={(e) => updateField({ display_name: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-deep mb-1">Department (Optional)</label>
            <input
              type="text"
              value={form.department}
              onChange={(e) => updateField({ department: e.target.value })}
              placeholder="e.g. Computer Science"
              className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-deep mb-1">Year of Study (Optional)</label>
            <input
              type="text"
              value={form.year_of_study}
              onChange={(e) => updateField({ year_of_study: e.target.value })}
              placeholder="e.g. 2nd Year"
              className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-deep mb-1">Short Introduction *</label>
          <textarea
            rows={3}
            required
            value={form.short_intro}
            onChange={(e) => updateField({ short_intro: e.target.value })}
            placeholder="Share a little about your interests or what kind of company feels comfortable..."
            className="w-full p-3 rounded-xl border border-lavender-lilac text-sm bg-cloud"
          />
        </div>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-5">
        <div className="space-y-2">
          <h3 className="font-semibold text-sm text-slate-deep">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem('interests', item)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium ${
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
                onClick={() => toggleItem('buddy_types', item)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                  form.buddy_types.includes(item)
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
                onClick={() => toggleItem('interaction_styles', item)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                  form.interaction_styles.includes(item)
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
                className={`px-3 py-1.5 rounded-full text-xs font-medium ${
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

        <label className="flex items-start space-x-3 pt-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.is_discoverable}
            onChange={(e) => updateField({ is_discoverable: e.target.checked })}
            className="mt-1 accent-lavender-periwinkle"
          />
          <span className="text-xs text-slate-soft leading-relaxed">
            <strong className="text-slate-deep">Opt in to be discoverable:</strong> Allow other students on MANASU BUDDY to discover your profile and send friend requests.
          </span>
        </label>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-pastel-pink/70 border border-lavender-lilac text-xs font-semibold text-slate-deep">
          {errorMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-lavender-periwinkle">{statusMsg}</span>
        <button
          type="submit"
          disabled={saving}
          className="px-7 py-2.5 rounded-full bg-slate-deep hover:bg-slate-soft text-pure text-sm font-semibold flex items-center space-x-1.5"
        >
          <Check className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Buddy Profile'}</span>
        </button>
      </div>
    </form>
  );
}
