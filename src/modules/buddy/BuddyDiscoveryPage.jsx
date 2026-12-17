import React, { useState, useMemo } from 'react';
import { UserPlus, Check, Users } from 'lucide-react';
import {
  INTEREST_OPTIONS,
  BUDDY_TYPE_OPTIONS,
  AVAILABILITY_OPTIONS,
} from './services/sampleBuddyData';
import { computeCompatibility } from './services/matchingEngine';

export default function BuddyDiscoveryPage({
  userProfile,
  profiles,
  outgoingRequests,
  connections,
  onSendRequest,
  onToggleDiscoverable,
  onOpenProfile,
}) {
  const [interestFilter, setInterestFilter] = useState('All');
  const [activityFilter, setActivityFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [introNotes, setIntroNotes] = useState({});

  const rankedBuddies = useMemo(() => {
    const baseProfile = {
      interests: userProfile?.interests || [],
      buddyTypes: userProfile?.buddy_types || [],
      interactionStyles: userProfile?.interaction_styles || [],
      availability: userProfile?.availability || [],
    };

    return (profiles || [])
      .filter((b) => {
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
  }, [profiles, userProfile, interestFilter, activityFilter, availabilityFilter]);

  return (
    <div className="space-y-6">
      {/* Discoverability Status Banner */}
      {userProfile && (
        <div className="p-4 rounded-2xl bg-pure/90 border border-lavender-lilac/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <p className="font-semibold text-slate-deep">
              {userProfile.is_discoverable
                ? 'Your profile is currently discoverable to other students.'
                : 'Your profile is currently hidden from Buddy discovery.'}
            </p>
            <p className="text-slate-soft">
              {userProfile.is_discoverable
                ? 'Other students can see your public Buddy profile and send you friend requests.'
                : 'Turn on discoverability so other students can find you and send friend requests.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onToggleDiscoverable && (
              <button
                onClick={() => onToggleDiscoverable(!userProfile.is_discoverable)}
                className={`px-4 py-1.5 rounded-full font-semibold transition-calm ${
                  userProfile.is_discoverable
                    ? 'bg-cloud border border-lavender-lilac text-slate-deep hover:bg-lavender-mist'
                    : 'bg-slate-deep text-pure hover:bg-slate-soft'
                }`}
              >
                {userProfile.is_discoverable ? 'Pause Discoverability' : 'Turn On Discoverability'}
              </button>
            )}
            {onOpenProfile && (
              <button
                onClick={onOpenProfile}
                className="px-3.5 py-1.5 rounded-full border border-lavender-lilac text-slate-deep font-semibold hover:bg-lavender-mist transition-calm"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      )}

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

      {/* Real Profiles or Honest Empty State */}
      {rankedBuddies.length === 0 ? (
        <div className="p-10 rounded-3xl bg-pure/90 border border-lavender-lilac/70 text-center space-y-2">
          <Users className="w-8 h-8 text-lavender-periwinkle mx-auto" />
          <h3 className="font-display font-semibold text-lg text-slate-deep">
            No matching students found yet
          </h3>
          <p className="text-xs text-slate-soft max-w-md mx-auto">
            As other students opt in to Buddy discovery, their profiles will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rankedBuddies.map((buddy) => {
            const isConnected = connections.some((c) => c.buddy_id === buddy.id);
            const isRequested = outgoingRequests.some((r) => r.receiver_id === buddy.id);

            return (
              <div
                key={buddy.id}
                className="p-6 rounded-2xl bg-pure/95 border border-lavender-lilac/70 shadow-calm-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display font-semibold text-lg text-slate-deep">
                        {buddy.displayName}
                      </h3>
                      {(buddy.department || buddy.yearOfStudy) && (
                        <p className="text-xs text-slate-soft">
                          {[buddy.department, buddy.yearOfStudy].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold">
                      {buddy.match.score}% match
                    </span>
                  </div>

                  <p className="text-xs text-slate-soft leading-relaxed">{buddy.shortIntro}</p>
                  <p className="text-xs text-slate-deep bg-lavender-mist/60 p-3 rounded-xl">
                    {buddy.match.explanation}
                  </p>

                  {buddy.interests?.length > 0 && (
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
                  )}
                </div>

                {!isConnected && !isRequested && (
                  <div className="space-y-2 pt-2">
                    <input
                      type="text"
                      value={introNotes[buddy.id] || ''}
                      onChange={(e) => setIntroNotes({ ...introNotes, [buddy.id]: e.target.value })}
                      placeholder="Optional intro note..."
                      className="w-full px-3 py-1.5 rounded-xl border border-lavender-lilac/60 text-xs bg-cloud"
                    />
                    <button
                      onClick={() => onSendRequest(buddy.id, introNotes[buddy.id] || '')}
                      className="w-full py-2.5 px-4 rounded-full bg-slate-deep hover:bg-slate-soft text-pure text-xs font-semibold flex items-center justify-center space-x-1.5 transition-calm"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Send Friend Request</span>
                    </button>
                  </div>
                )}

                {isRequested && (
                  <div className="w-full py-2.5 px-4 rounded-full bg-lavender-mist text-slate-soft text-xs font-semibold flex items-center justify-center space-x-1.5">
                    <Check className="w-3.5 h-3.5" />
                    <span>Request Pending</span>
                  </div>
                )}

                {isConnected && (
                  <div className="w-full py-2.5 px-4 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold text-center">
                    Connected Buddy
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
