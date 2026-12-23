/**
 * Frontend API Client for NAMMA MANASU FastAPI Backend
 * Uses Clerk session tokens via setClerkTokenGetter().
 * Never stores passwords or secret keys in frontend code.
 */

const ENV_API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const isLocalEnvUrl =
  !ENV_API_BASE ||
  ENV_API_BASE.startsWith('http://localhost') ||
  ENV_API_BASE.startsWith('http://127.0.0.1');
// In Vite dev mode, proxy /api -> FastAPI (127.0.0.1:8000) so LAN/mobile/tunnel devices reach the same backend without CORS issues.
const API_BASE_URL = import.meta.env.DEV && isLocalEnvUrl ? '/api' : ENV_API_BASE || 'http://localhost:8000';

let clerkTokenGetter = null;

export function setClerkTokenGetter(fn) {
  clerkTokenGetter = fn;
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  let token = null;
  if (typeof clerkTokenGetter === 'function') {
    try {
      token = await clerkTokenGetter();
    } catch {
      token = null;
    }
  }

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
      signal: controller.signal,
      ...options,
    });
    clearTimeout(timeoutId);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.detail || `Request failed with status ${response.status}`);
    }
    return { ok: true, data };
  } catch (error) {
    clearTimeout(timeoutId);
    const msg =
      error.name === 'AbortError'
        ? 'Request timed out. Please check if the FastAPI backend is running.'
        : error.message || 'Backend service unreachable';
    console.warn(`[API] ${options.method || 'GET'} ${path} failed:`, msg);
    return { ok: false, error: msg };
  }
}

export const apiClient = {
  // Health & ML
  getHealth: () => request('/health'),
  getMlStatus: () => request('/ml/status'),
  getMlModelInfo: () => request('/ml/model-info'),
  submitConsent: (payload) => request('/consent', { method: 'POST', body: JSON.stringify(payload) }),
  submitCheckin: (payload) => request('/checkins', { method: 'POST', body: JSON.stringify(payload) }),
  submitFollowup: (payload) => request('/support/followup', { method: 'POST', body: JSON.stringify(payload) }),
  requestPrediction: (payload) => request('/ml/predict', { method: 'POST', body: JSON.stringify(payload) }),

  // Clerk-Authenticated Account Profile & College Verification
  getMe: () => request('/auth/me'),
  updateAccountProfile: (payload) => request('/auth/profile', { method: 'PATCH', body: JSON.stringify(payload) }),

  // Account-Isolated Private Journal & Mood Check-ins
  listJournal: () => request('/journal'),
  createJournal: (payload) => request('/journal', { method: 'POST', body: JSON.stringify(payload) }),
  updateJournal: (id, payload) => request(`/journal/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteJournal: (id) => request(`/journal/${id}`, { method: 'DELETE' }),
  exportJournal: () => request('/journal/export'),
  listMoodCheckins: () => request('/mood-checkins'),
  saveMoodCheckin: (payload) => request('/mood-checkins', { method: 'POST', body: JSON.stringify(payload) }),

  // Real MANASU BUDDY
  getBuddyProfile: () => request('/buddy/profile'),
  updateBuddyProfile: (payload) => request('/buddy/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  discoverBuddies: () => request('/buddy/discover'),
  sendFriendRequest: (payload) => request('/buddy/requests', { method: 'POST', body: JSON.stringify(payload) }),
  getFriendRequests: () => request('/buddy/requests'),
  respondToRequest: (requestId, action) =>
    request(`/buddy/requests/${requestId}/respond`, { method: 'POST', body: JSON.stringify({ action }) }),
  cancelFriendRequest: (requestId) => request(`/buddy/requests/${requestId}`, { method: 'DELETE' }),
  listConnections: () => request('/buddy/connections'),
  removeConnection: (connectionId) => request(`/buddy/connections/${connectionId}`, { method: 'DELETE' }),
  getMessages: (connectionId) => request(`/buddy/conversations/${connectionId}/messages`),
  sendMessage: (connectionId, body) =>
    request(`/buddy/conversations/${connectionId}/messages`, { method: 'POST', body: JSON.stringify({ body }) }),
  blockUser: (targetUserId) =>
    request('/buddy/block', { method: 'POST', body: JSON.stringify({ target_user_id: targetUserId }) }),
  reportUser: (payload) => request('/buddy/report', { method: 'POST', body: JSON.stringify(payload) }),
  getNotifications: () => request('/notifications'),
  markNotificationsRead: () => request('/notifications/read', { method: 'POST' }),

  // Buddy Radar
  getBuddyLocationStatus: () => request('/buddy/location'),
  updateBuddyLocation: (payload) => request('/buddy/location', { method: 'POST', body: JSON.stringify(payload) }),
  scanNearbyBuddies: (payload) => request('/buddy/radar/scan', { method: 'POST', body: JSON.stringify(payload) }),

  // Stories of Hope (User Submissions & Moderation)
  listPublishedStories: () => request('/stories'),
  submitStory: (payload) => request('/stories', { method: 'POST', body: JSON.stringify(payload) }),
  listMyStories: () => request('/stories/mine'),
  deleteMyStory: (storyId) => request(`/stories/${storyId}`, { method: 'DELETE' }),
  reportStory: (storyId, payload) =>
    request(`/stories/${storyId}/report`, { method: 'POST', body: JSON.stringify(payload) }),
};
