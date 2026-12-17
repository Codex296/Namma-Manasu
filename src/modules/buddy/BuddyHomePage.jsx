import React, { useState, useEffect } from 'react';
import {
  Users,
  MapPin,
  MessageCircle,
  UserCheck,
  Settings,
  ShieldCheck,
  Radar,
  Bell,
  Lock,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/api';
import BuddyOnboardingPage from './BuddyOnboardingPage';
import BuddyDiscoveryPage from './BuddyDiscoveryPage';
import BuddyRadarPage from './BuddyRadarPage';
import BuddyMapPage from './BuddyMapPage';
import BuddyChatPage from './BuddyChatPage';

export default function BuddyHomePage({ onNavigate, onOpenCrisis }) {
  const { user, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState('discover'); // 'discover' | 'radar' | 'map' | 'connections' | 'chat' | 'profile'
  const [buddyProfile, setBuddyProfile] = useState(null);
  const [discoverProfiles, setDiscoverProfiles] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [connections, setConnections] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const loadBuddyData = async () => {
    if (!user) return;
    const [profRes, reqRes, connRes, notifRes] = await Promise.all([
      apiClient.getBuddyProfile(),
      apiClient.getFriendRequests(),
      apiClient.listConnections(),
      apiClient.getNotifications(),
    ]);

    if (profRes.ok) setBuddyProfile(profRes.data.profile);
    if (reqRes.ok) {
      setIncomingRequests(reqRes.data.incoming || []);
      setOutgoingRequests(reqRes.data.outgoing || []);
    }
    if (connRes.ok) setConnections(connRes.data.connections || []);
    if (notifRes.ok) {
      setNotifications(notifRes.data.notifications || []);
      setUnreadCount(notifRes.data.unread_count || 0);
    }

    const discRes = await apiClient.discoverBuddies();
    if (discRes.ok) setDiscoverProfiles(discRes.data.profiles || []);
  };

  useEffect(() => {
    loadBuddyData();
    if (!user) return;
    const interval = setInterval(loadBuddyData, 25000);
    return () => clearInterval(interval);
  }, [user]);

  const handleSaveProfile = async (form) => {
    const res = await apiClient.updateBuddyProfile(form);
    if (res.ok) {
      if (res.data?.profile) {
        setBuddyProfile(res.data.profile);
        if (user && res.data.profile.display_name && res.data.profile.display_name !== user.display_name) {
          setUser({ ...user, display_name: res.data.profile.display_name });
        }
      }
      await loadBuddyData();
      return { ok: true };
    }
    setFeedbackMsg(res.error);
    return { ok: false, error: res.error };
  };

  const handleToggleDiscoverable = async (nextVal) => {
    if (!buddyProfile) return;
    const res = await handleSaveProfile({
      display_name: buddyProfile.display_name || user?.display_name || 'Student',
      department: buddyProfile.department || '',
      year_of_study: buddyProfile.year_of_study || '',
      avatar_emoji: buddyProfile.avatar_emoji || '',
      short_intro: buddyProfile.short_intro || '',
      interests: buddyProfile.interests || [],
      buddy_types: buddyProfile.buddy_types || [],
      interaction_styles: buddyProfile.interaction_styles || [],
      availability: buddyProfile.availability || [],
      is_discoverable: nextVal,
    });
    if (res.ok) {
      setFeedbackMsg(
        nextVal
          ? 'Your Buddy profile is now discoverable to other students.'
          : 'Your Buddy profile is now hidden from discovery.'
      );
      setTimeout(() => setFeedbackMsg(''), 3500);
    }
  };

  const handleSendRequest = async (receiverId, introNote) => {
    const res = await apiClient.sendFriendRequest({ receiver_id: receiverId, intro_note: introNote });
    if (res.ok) {
      setFeedbackMsg('Friend request sent.');
      await loadBuddyData();
    } else {
      setFeedbackMsg(res.error);
    }
    setTimeout(() => setFeedbackMsg(''), 3500);
  };

  const handleRespondRequest = async (requestId, action) => {
    const res = await apiClient.respondToRequest(requestId, action);
    if (res.ok) {
      setFeedbackMsg(action === 'accept' ? 'Friend request accepted.' : 'Friend request declined.');
      await loadBuddyData();
    }
    setTimeout(() => setFeedbackMsg(''), 3500);
  };

  const handleCancelRequest = async (requestId) => {
    const res = await apiClient.cancelFriendRequest(requestId);
    if (res.ok) await loadBuddyData();
  };

  const handleDisconnect = async (connId) => {
    const res = await apiClient.removeConnection(connId);
    if (res.ok) await loadBuddyData();
  };

  const handleBlock = async (targetUserId) => {
    const res = await apiClient.blockUser(targetUserId);
    if (res.ok) {
      setFeedbackMsg('User blocked.');
      await loadBuddyData();
    }
  };

  const handleReport = async (targetUserId) => {
    await apiClient.reportUser({
      target_user_id: targetUserId,
      category: 'Safety / Conduct Concern',
      details: 'Reported via MANASU BUDDY.',
    });
  };

  if (!user) {
    return (
      <div className="py-14 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto text-center space-y-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-lavender-periwinkle">
          MANASU BUDDY · Find Your People
        </p>
        <h1 className="text-3xl sm:text-4xl font-display font-semibold text-slate-deep">
          Sometimes, having someone beside you changes everything.
        </h1>
        <p className="text-sm text-slate-soft leading-relaxed">
          To keep our community safe, MANASU BUDDY requires signing in with your Google account via Clerk before browsing peers or sending friend requests.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('auth')}
            className="px-6 py-3 rounded-full bg-slate-deep text-pure text-sm font-semibold flex items-center space-x-2"
          >
            <Lock className="w-4 h-4" />
            <span>Sign In / Create Account</span>
          </button>
          <button
            onClick={onOpenCrisis}
            className="px-6 py-3 rounded-full bg-sky-pale text-slate-deep text-sm font-semibold"
          >
            Need Immediate Support?
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-lavender-periwinkle">
          MANASU BUDDY · Find Your People
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-semibold text-slate-deep">
          Sometimes, having someone beside you changes everything.
        </h1>
        <p className="text-sm sm:text-base text-slate-soft leading-relaxed">
          Your buddy can offer companionship and support, but they are not a substitute for professional mental health care. Always meet in public campus locations.
        </p>
      </header>

      {feedbackMsg && (
        <div className="p-3.5 rounded-xl bg-sky-pale/60 border border-sky-muted text-xs font-semibold text-slate-deep">
          {feedbackMsg}
        </div>
      )}

      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-lavender-lilac/50 pb-4">
        {[
          { id: 'discover', label: 'Find your people', icon: Users },
          { id: 'radar', label: 'Buddy Radar (Optional)', icon: Radar },
          { id: 'map', label: 'Campus Spots', icon: MapPin },
          {
            id: 'connections',
            label: `Requests & Buddies (${incomingRequests.length + connections.length})`,
            icon: UserCheck,
          },
          { id: 'chat', label: 'Messages', icon: MessageCircle },
          { id: 'profile', label: 'My Profile & Privacy', icon: Settings },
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

        {unreadCount > 0 && (
          <button
            onClick={async () => {
              await apiClient.markNotificationsRead();
              setUnreadCount(0);
              setActiveTab('connections');
            }}
            className="ml-auto px-3.5 py-1.5 rounded-full bg-lavender-mist text-slate-deep text-xs font-semibold flex items-center space-x-1.5"
          >
            <Bell className="w-3.5 h-3.5 text-lavender-periwinkle" />
            <span>{unreadCount} new</span>
          </button>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === 'discover' && (
        <BuddyDiscoveryPage
          userProfile={buddyProfile}
          profiles={discoverProfiles}
          outgoingRequests={outgoingRequests}
          connections={connections}
          onSendRequest={handleSendRequest}
          onToggleDiscoverable={handleToggleDiscoverable}
          onOpenProfile={() => setActiveTab('profile')}
        />
      )}

      {activeTab === 'radar' && (
        <BuddyRadarPage
          userProfile={buddyProfile}
          sentRequests={outgoingRequests}
          onSendRequest={(b) => handleSendRequest(b.id, '')}
          onBrowseProfiles={() => setActiveTab('discover')}
        />
      )}

      {activeTab === 'map' && <BuddyMapPage />}

      {activeTab === 'connections' && (
        <div className="space-y-6">
          {/* Notifications */}
          {notifications.length > 0 && (
            <div className="p-5 rounded-2xl bg-lavender-mist/50 border border-lavender-lilac/60 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-deep">
                Recent Updates
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-soft">
                {notifications.slice(0, 5).map((n) => (
                  <li key={n.notification_id}>• {n.message}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Incoming Friend Requests */}
          <div className="p-6 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
            <h2 className="font-display font-semibold text-lg text-slate-deep">
              Incoming Friend Requests ({incomingRequests.length})
            </h2>
            {incomingRequests.length === 0 ? (
              <p className="text-xs text-slate-muted">No incoming friend requests.</p>
            ) : (
              <div className="space-y-3">
                {incomingRequests.map((req) => (
                  <div
                    key={req.request_id}
                    className="p-4 rounded-xl bg-cloud border border-lavender-lilac/50 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-deep">{req.display_name}</p>
                      {req.intro_note && <p className="text-slate-soft italic">"{req.intro_note}"</p>}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleRespondRequest(req.request_id, 'accept')}
                        className="px-3.5 py-1.5 rounded-full bg-slate-deep text-pure font-semibold"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleRespondRequest(req.request_id, 'decline')}
                        className="px-3.5 py-1.5 rounded-full border border-lavender-lilac text-slate-soft"
                      >
                        Decline
                      </button>
                      <button
                        onClick={() => handleBlock(req.sender_id)}
                        className="px-3 py-1.5 rounded-full text-slate-muted hover:text-slate-deep"
                      >
                        Block
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Outgoing Pending Requests */}
          <div className="p-6 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
            <h2 className="font-display font-semibold text-lg text-slate-deep">
              Sent Requests ({outgoingRequests.length})
            </h2>
            {outgoingRequests.length === 0 ? (
              <p className="text-xs text-slate-muted">No pending outgoing requests.</p>
            ) : (
              <div className="space-y-2.5">
                {outgoingRequests.map((req) => (
                  <div
                    key={req.request_id}
                    className="p-3.5 rounded-xl bg-cloud border border-lavender-lilac/50 flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-slate-deep">{req.display_name} (Pending)</span>
                    <button
                      onClick={() => handleCancelRequest(req.request_id)}
                      className="px-3 py-1 rounded-full border border-lavender-lilac text-slate-soft"
                    >
                      Cancel
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Accepted Connections */}
          <div className="p-6 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
            <h2 className="font-display font-semibold text-lg text-slate-deep">
              My Buddies ({connections.length})
            </h2>
            {connections.length === 0 ? (
              <p className="text-xs text-slate-muted">No accepted connections yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {connections.map((c) => (
                  <div
                    key={c.connection_id}
                    className="p-4 rounded-xl bg-cloud border border-lavender-lilac/60 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-deep">{c.display_name}</p>
                      {c.department && <p className="text-slate-soft">{c.department}</p>}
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
        <BuddyOnboardingPage profile={buddyProfile} onSaveProfile={handleSaveProfile} />
      )}
    </div>
  );
}
