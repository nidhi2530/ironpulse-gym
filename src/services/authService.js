import { API_ENDPOINTS, ENABLE_SEED_DATA } from '../config/api.js';
import { api, setApiToken, ApiError } from './apiClient.js';

let seedAccounts = [];
const readLocal = (key) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : null; } catch { return null; } };
const writeLocal = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* local demo storage is optional */ } };
const removeLocal = (key) => { try { localStorage.removeItem(key); } catch { /* local demo storage is optional */ } };

export function configureSeedAccounts(accounts) {
  seedAccounts = Array.isArray(accounts) ? accounts : [];
}

async function hashDemoPassword(email, password) {
  if (!globalThis.crypto?.subtle) throw new ApiError('Secure password hashing is unavailable in this browser.', { code: 'CRYPTO_UNAVAILABLE' });
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(email + password));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function readSeedUsers() {
  const users = readLocal('ip-users') || [];
  const additions = await Promise.all(seedAccounts.filter((demo) => !users.some((user) => user.email === demo[2])).map(async ([role, name, email, password]) => ({ role, name, email, hash: await hashDemoPassword(email, password) })));
  const all = users.concat(additions);
  if (additions.length) writeLocal('ip-users', all);
  return all;
}

function normalizeAuthResponse(response) {
  if (!response || !response.user) throw new ApiError('The server returned an invalid account response.', { code: 'INVALID_RESPONSE' });
  setApiToken(response.accessToken || response.token || null);
  return response.user;
}

export const authService = Object.freeze({
  async login(credentials) {
    if (ENABLE_SEED_DATA) {
      const users = await readSeedUsers();
      const user = users.find((item) => item.email === credentials.email);
      if (!user) throw new ApiError('No account found with this email. Try signing up.', { status: 404, code: 'ACCOUNT_NOT_FOUND' });
      if (user.hash !== await hashDemoPassword(credentials.email, credentials.password)) throw new ApiError('Incorrect password.', { status: 401, code: 'INVALID_CREDENTIALS' });
      return user;
    }
    return normalizeAuthResponse(await api.post(API_ENDPOINTS.auth.login, credentials));
  },
  async register(account) {
    if (ENABLE_SEED_DATA) {
      if (account.role === 'admin') throw new ApiError('Admin accounts cannot be created in demo mode.', { status: 403, code: 'ROLE_NOT_ALLOWED' });
      const users = await readSeedUsers();
      if (users.some((user) => user.email === account.email)) throw new ApiError('An account with this email already exists. Log in instead.', { status: 409, code: 'ACCOUNT_EXISTS' });
      const user = { ...account, hash: await hashDemoPassword(account.email, account.password) };
      writeLocal('ip-users', users.concat(user));
      return user;
    }
    return normalizeAuthResponse(await api.post(API_ENDPOINTS.auth.register, account));
  },
  async currentUser() {
    if (ENABLE_SEED_DATA) {
      const session = readLocal('ip-session');
      if (!session?.email) return null;
      const user = (await readSeedUsers()).find((item) => item.email === session.email);
      return user || null;
    }
    try {
      const response = await api.get(API_ENDPOINTS.auth.session);
      if (response?.accessToken || response?.token) setApiToken(response.accessToken || response.token);
      return response?.user || response || null;
    } catch (error) {
      if (error.status === 401) return null;
      throw error;
    }
  },
  async logout() {
    if (ENABLE_SEED_DATA) {
      removeLocal('ip-session');
      return;
    }
    try {
      await api.post(API_ENDPOINTS.auth.logout, {});
    } finally {
      setApiToken(null);
    }
  },
  resetPassword(email) {
    return api.post(API_ENDPOINTS.auth.forgotPassword, { email });
  },
});
