/**
 * api.js — CloudCatalog frontend API client
 * Connects the frontend to the Express backend at /api/*
 * Used when running with a real backend (not standalone HTML mode).
 */

const BASE_URL = 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Request failed');
  return json;
}

export const api = {
  // Apps
  getApps:   (params = {}) => request('/apps?' + new URLSearchParams(params)),
  getApp:    (id)          => request(`/apps/${id}`),
  createApp: (data)        => request('/apps', { method: 'POST', body: JSON.stringify(data) }),
  updateApp: (id, data)    => request(`/apps/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteApp: (id)          => request(`/apps/${id}`, { method: 'DELETE' }),

  // Analytics & Recommendations
  getAnalytics:      ()     => request('/analytics'),
  getRecommendations:(role) => request(`/recommendations?role=${role}`),

  // Health
  health: () => request('/health'),
};
