import React, { useState, useMemo } from 'react';
import { UserPlus, Check, Info } from 'lucide-react';
import {
  SAMPLE_BUDDY_PROFILES,
  INTEREST_OPTIONS,
  BUDDY_TYPE_OPTIONS,
  AVAILABILITY_OPTIONS,
} from './services/sampleBuddyData';
import { computeCompatibility } from './services/matchingEngine';

export default function BuddyDiscoveryPage({ userProfile, sentRequests, onSendRequest }) {
  const [interestFilter, setInterestFilter] = useState('All');
  const [activityFilter, setActivityFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');

  const rankedBuddies = useMemo(() => {
    const baseProfile = userProfile || {
      interests: ['Music', 'Books'],
      buddyTypes: ['Study buddy'],
      interactionStyles: ['Quiet companionship'],
      availability: ['Weekdays', 'Evening'],
    };

    return SAMPLE_BUDDY_PROFILES.filter((b) => {
      if (interestFilter !== 'All' && !b.interests.includes(interestFilter)) return false;
      if (activityFilter !== 'All' && !b.buddyTypes.includes(activityFilter)) return false;
      if (availabilityFilter !== 'All' && !b.availability.includes(availabilityFilter)) return false;
      return true;
    })
      .map((b) => ({
        ...b,
        match: computeCompatibility(baseProfile, b),
      }))
      .sort((a, b) => b.match.score - a.match.score);
  }, [userProfile, interestFilter, activityFilter, availabilityFilter]);

  return (
    <div className="space-y-8">
      <div className="p-4 rounded-2xl bg-lavender-mist/70 border border-lavender-lilac text-xs text-slate-soft flex items-start space-x-2.5">
        <Info className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-deep">Sample Preview Data:</strong> These profiles are clearly labeled sample students for development preview. Compatibility percentages use initial configurable weights (30% interests, 30% activities, 20% availability, 20% interaction) and never measure friendship quality or mental health.
        </p>
      </div>

      {/* Filters */}
      <div className="p-5 rounded-2xl bg-pure/90 border border-lavender-lilac/60 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-slate-muted uppercase">Interest</label>
          <select
            value={interestFilter}
            onChange={(e) => setInterestFilter(e.target.value)}
            className="w-full p-2 rounded-xl border border-lavender-lilac text-xs bg-cloud"
          >
            <option value="All">All Interests</option>
            {INTEREST_OPTIONS.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-slate-muted uppercase">Activity</label>
          <select
            value={activityFilter}
            onChange={(e) => setActivityFilter(e.target.value)}
            className="w-full p-2 rounded-xl border border-lavender-lilac text-xs bg-cloud"
          >
            <option value="All">All Activities</option>
            {BUDDY_TYPE_OPTIONS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-slate-muted uppercase">Availability</label>
          <select
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
            className="w-full p-2 rounded-xl border border-lavender-lilac text-xs bg-cloud"
          >
            <option value="All">Any Time</option>
            {AVAILABILITY_OPTIONS.map((av) => (
              <option key={av} value={av}>{av}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Buddy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rankedBuddies.map((buddy) => {
          const isRequested = sentRequests.some((r) => r.receiverId === buddy.id);
          return (
            <div
              key={buddy.id}
              className="p-6 rounded-2xl bg-pure/95 border border-lavender-lilac/70 shadow-calm-sm flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-slate-deep">
                      {buddy.displayName}
                    </h3>
                    <p className="text-xs text-slate-soft">
                      {buddy.department} · {buddy.yearOfStudy}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold">
                    {buddy.match.score}% match
                  </span>
                </div>

                <p className="text-xs text-slate-soft leading-relaxed">
                  {buddy.shortIntro}
                </p>

                <p className="text-xs text-slate-deep bg-lavender-mist/60 p-3 rounded-xl">
                  {buddy.match.explanation}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {buddy.interests.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-cloud border border-lavender-lilac/60 text-slate-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                disabled={isRequested}
                onClick={() => onSendRequest(buddy)}
                className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center space-x-1.5 transition-calm ${
                  isRequested
                    ? 'bg-lavender-mist text-slate-soft cursor-default'
                    : 'bg-slate-deep hover:bg-slate-soft text-pure shadow-calm-sm'
                }`}
              >
                {isRequested ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Request Sent</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Send Buddy Request</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
