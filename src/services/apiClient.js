import { API_BASE_URL, API_TIMEOUT_MS } from '../config/api.js';

let bearerToken = null;

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function setApiToken(token) {
  bearerToken = token || null;
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, headers = {}, timeout = API_TIMEOUT_MS, signal } = options;
  const controller = new AbortController();
  const abortFromCaller = () => controller.abort(signal?.reason);
  if (signal?.aborted) abortFromCaller();
  else signal?.addEventListener('abort', abortFromCaller, { once: true });
  const timeoutId = setTimeout(() => controller.abort(new Error('Request timed out')), timeout);
  const requestHeaders = new Headers(headers);
  requestHeaders.set('Accept', 'application/json');
  if (bearerToken) requestHeaders.set('Authorization', `Bearer ${bearerToken}`);

  let requestBody = body;
  if (body !== undefined && !(typeof FormData !== 'undefined' && body instanceof FormData)) {
    requestHeaders.set('Content-Type', 'application/json');
    requestBody = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, {
      method,
      headers: requestHeaders,
      body: requestBody,
      credentials: 'include',
      signal: controller.signal,
    });
    const contentType = response.headers.get('content-type') || '';
    let payload = null;
    if (response.status !== 204) {
      if (contentType.includes('application/json')) {
        try {
          payload = await response.json();
        } catch {
          throw new ApiError('The server returned an invalid JSON response.', {
            status: response.status,
            code: 'INVALID_RESPONSE',
          });
        }
      } else {
        payload = await response.text();
      }
    }

    if (!response.ok) {
      const message = payload && typeof payload === 'object' && (payload.message || payload.error)
        ? payload.message || payload.error
        : `The request failed (${response.status}).`;
      throw new ApiError(message, { status: response.status, code: 'HTTP_ERROR', details: payload });
    }
    return payload;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (controller.signal.aborted) {
      const timedOut = !signal?.aborted;
      throw new ApiError(timedOut ? 'The server took too long to respond. Please try again.' : 'The request was cancelled.', {
        code: timedOut ? 'TIMEOUT' : 'ABORTED',
      });
    }
    throw new ApiError('Could not reach the backend. Check that it is running and allows this site through CORS.', {
      code: 'NETWORK_ERROR',
    });
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', abortFromCaller);
  }
}

export const api = Object.freeze({
  get: (path, options) => apiRequest(path, options),
  post: (path, body, options = {}) => apiRequest(path, { ...options, method: 'POST', body }),
  put: (path, body, options = {}) => apiRequest(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options = {}) => apiRequest(path, { ...options, method: 'PATCH', body }),
  delete: (path, options = {}) => apiRequest(path, { ...options, method: 'DELETE' }),
});
