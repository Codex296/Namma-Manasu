import React, { useState } from 'react';
import { Users, MapPin, MessageCircle, UserCheck, Settings, ShieldCheck, Radar } from 'lucide-react';
import BuddyRadarPage from './BuddyRadarPage';
import BuddyOnboardingPage from './BuddyOnboardingPage';
import BuddyDiscoveryPage from './BuddyDiscoveryPage';
import BuddyMapPage from './BuddyMapPage';
import BuddyChatPage from './BuddyChatPage';

export default function BuddyHomePage({ onOpenCrisis }) {
  const [activeTab, setActiveTab] = useState('radar'); // 'radar' | 'discover' | 'map' | 'connections' | 'chat' | 'profile'
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('namma_manasu_buddy_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [sentRequests, setSentRequests] = useState([]);
  const [connections, setConnections] = useState([]);
  const [showSafetyReminder, setShowSafetyReminder] = useState(false);

  const handleSaveProfile = (profileData) => {
    setUserProfile(profileData);
    try {
      localStorage.setItem('namma_manasu_buddy_profile', JSON.stringify(profileData));
    } catch {}
    setActiveTab('discover');
  };

  const handleSendRequest = (buddy) => {
    if (sentRequests.length === 0 && connections.length === 0) {
      setShowSafetyReminder(true);
    }
    setSentRequests((prev) => [
      ...prev,
      { id: `req-${Date.now()}`, receiverId: buddy.id, buddy, status: 'pending' },
    ]);
  };

  const handleAcceptSampleRequest = (req) => {
    setSentRequests((prev) => prev.filter((r) => r.id !== req.id));
    setConnections((prev) => [...prev, req.buddy]);
  };

  const handleCancelRequest = (reqId) => {
    setSentRequests((prev) => prev.filter((r) => r.id !== reqId));
  };

  const handleDisconnect = (buddyId) => {
    setConnections((prev) => prev.filter((c) => c.id !== buddyId));
  };

  const handleBlock = (buddy) => {
    setConnections((prev) => prev.filter((c) => c.id !== buddy.id));
  };

  const handleReport = () => {
    // Recorded in moderation queue when backend is connected
  };

  const toggleDiscoverable = () => {
    if (!userProfile) return;
    const updated = { ...userProfile, isDiscoverable: !userProfile.isDiscoverable };
    setUserProfile(updated);
    try {
      localStorage.setItem('namma_manasu_buddy_profile', JSON.stringify(updated));
    } catch {}
  };

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-lavender-periwinkle">
          MANASU BUDDY · Find Your People
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-semibold text-slate-deep">
          Sometimes, having someone beside you changes everything.
        </h1>
        <p className="text-sm sm:text-base text-slate-soft leading-relaxed">
          Find someone who understands your interests, shares your activities and makes college feel a little less lonely.
        </p>
      </header>

      {/* First-Connection Safety Reminder */}
      {showSafetyReminder && (
        <div className="p-4 rounded-2xl bg-lavender-mist border border-lavender-lilac text-xs text-slate-deep flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start space-x-2.5">
            <ShieldCheck className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
            <p>
              <strong>Safety Reminder:</strong> Your buddy can offer companionship and support, but they are not a substitute for professional mental health care.
            </p>
          </div>
          <button
            onClick={onOpenCrisis}
            className="text-xs font-semibold underline text-slate-deep shrink-0"
          >
            Need urgent support?
          </button>
        </div>
      )}

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-lavender-lilac/50 pb-4">
        {[
          { id: 'radar', label: 'Buddy Radar', icon: Radar },
          { id: 'discover', label: 'Browse Profiles', icon: Users },
          { id: 'map', label: 'Campus Map', icon: MapPin },
          { id: 'connections', label: `My Buddies (${connections.length})`, icon: UserCheck },
          { id: 'chat', label: 'Messages', icon: MessageCircle },
          { id: 'profile', label: userProfile ? 'My Profile & Privacy' : 'Create Buddy Profile', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-calm ${
                isActive
                  ? 'bg-slate-deep text-pure shadow-calm-sm'
                  : 'bg-pure/80 hover:bg-lavender-mist text-slate-soft border border-lavender-lilac/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'radar' && (
        <BuddyRadarPage
          userProfile={userProfile}
          sentRequests={sentRequests}
          onSendRequest={handleSendRequest}
          onBrowseProfiles={() => setActiveTab('discover')}
        />
      )}

      {activeTab === 'discover' && (
        <BuddyDiscoveryPage
          userProfile={userProfile}
          sentRequests={sentRequests}
          onSendRequest={handleSendRequest}
        />
      )}

      {activeTab === 'map' && <BuddyMapPage />}

      {activeTab === 'connections' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
            <h2 className="font-display font-semibold text-lg text-slate-deep">
              Pending Sent Requests ({sentRequests.length})
            </h2>
            {sentRequests.length === 0 ? (
              <p className="text-xs text-slate-muted">No pending requests.</p>
            ) : (
              <div className="space-y-2.5">
                {sentRequests.map((req) => (
                  <div key={req.id} className="p-3.5 rounded-xl bg-cloud border border-lavender-lilac/50 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-semibold text-slate-deep">{req.buddy.displayName}</p>
                      <p className="text-slate-soft">Status: Pending mutual acceptance</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAcceptSampleRequest(req)}
                        className="px-3 py-1.5 rounded-full bg-sky-pale text-slate-deep font-semibold hover:bg-sky-light transition-calm"
                      >
                        Simulate Mutual Accept
                      </button>
                      <button
                        onClick={() => handleCancelRequest(req.id)}
                        className="px-3 py-1.5 rounded-full border border-lavender-lilac text-slate-soft hover:bg-pure transition-calm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
            <h2 className="font-display font-semibold text-lg text-slate-deep">
              My Connections ({connections.length})
            </h2>
            {connections.length === 0 ? (
              <p className="text-xs text-slate-muted">No accepted connections yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {connections.map((c) => (
                  <div key={c.id} className="p-4 rounded-xl bg-cloud border border-lavender-lilac/60 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-slate-deep">{c.displayName}</p>
                      <p className="text-slate-soft">{c.department}</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('chat')}
                      className="px-3.5 py-1.5 rounded-full bg-slate-deep text-pure font-semibold"
                    >
                      Message
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'chat' && (
        <BuddyChatPage
          connections={connections}
          onDisconnect={handleDisconnect}
          onBlock={handleBlock}
          onReport={handleReport}
        />
      )}

      {activeTab === 'profile' && (
        <div className="space-y-6">
          {userProfile && (
            <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-pure/90 border border-lavender-lilac/70 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-slate-deep">
                  Discoverability: {userProfile.isDiscoverable ? 'Active' : 'Paused'}
                </p>
                <p className="text-slate-soft">
                  Pause anytime to hide your profile from new buddy discovery.
                </p>
              </div>
              <button
                onClick={toggleDiscoverable}
                className="px-4 py-2 rounded-full bg-lavender-mist hover:bg-lavender-lilac text-slate-deep font-semibold transition-calm"
              >
                {userProfile.isDiscoverable ? 'Pause Discoverability' : 'Resume Discoverability'}
              </button>
            </div>
          )}
          <BuddyOnboardingPage profile={userProfile} onSaveProfile={handleSaveProfile} />
        </div>
      )}
    </div>
  );
}
