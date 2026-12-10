const env = import.meta.env || {};

export const API_BASE_URL = String(env.VITE_API_BASE_URL || 'http://localhost:8000/api').replace(/\/+$/, '');
export const ENABLE_SEED_DATA = env.VITE_ENABLE_SEED_DATA === 'true';
export const API_TIMEOUT_MS = 12000;

export const API_ENDPOINTS = Object.freeze({
  bootstrap: '/bootstrap',
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    session: '/auth/me',
    logout: '/auth/logout',
    forgotPassword: '/auth/forgot-password',
  },
  bookings: '/bookings',
  members: '/members',
  equipment: '/equipment',
  attendance: '/attendance',
  macros: '/nutrition/macros',
});
