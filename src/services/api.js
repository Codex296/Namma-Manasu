/**
 * Frontend API Client for NAMMA MANASU FastAPI Backend
 * Communicates with the Python FastAPI service via VITE_API_BASE_URL.
 * Never stores secrets in frontend code.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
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
    return { ok: false, error: msg };
  }
}

export const apiClient = {
  getHealth: () => request('/health'),
  getMlStatus: () => request('/ml/status'),
  getMlModelInfo: () => request('/ml/model-info'),
  submitConsent: (payload) =>
    request('/consent', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitCheckin: (payload) =>
    request('/checkins', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitFollowup: (payload) =>
    request('/support/followup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  requestPrediction: (payload) =>
    request('/ml/predict', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateBuddyLocation: (payload) =>
    request('/buddy/location', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  scanNearbyBuddies: (payload) =>
    request('/buddy/radar/scan', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
