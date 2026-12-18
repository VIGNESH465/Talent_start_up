import axios from 'axios';

/**
 * Pre-configured Axios client ready to connect the frontend to any REST backend.
 * When VITE_API_BASE_URL is unset, requests resolve cleanly through local mock
 * fallbacks so the frontend works out-of-the-box for demos and UI review.
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('tb_auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Submit a contact inquiry via Axios. Falls back to a simulated successful
 * API response when no backend server is connected yet.
 */
export async function submitContactInquiry(payload) {
  try {
    if (import.meta.env.VITE_API_BASE_URL) {
      const response = await apiClient.post('/contact', payload);
      return response.data;
    }
    // Simulated network delay for realistic front-end feedback
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ok: true,
      referenceId: `TB-${Math.floor(100000 + Math.random() * 900000)}`,
      receivedAt: new Date().toISOString(),
      payload,
    };
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Unable to send message. Please try again.');
  }
}

/**
 * Post a candidate/recruiter comment via Axios with local fallback storage.
 */
export async function postRecruitmentComment(payload) {
  try {
    if (import.meta.env.VITE_API_BASE_URL) {
      const response = await apiClient.post('/comments', payload);
      return response.data;
    }
    await new Promise((resolve) => setTimeout(resolve, 350));
    return {
      id: `cmt-${Date.now()}`,
      createdAt: 'Just now',
      helpfulCount: 0,
      verified: true,
      ...payload,
    };
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Unable to publish comment.');
  }
}
