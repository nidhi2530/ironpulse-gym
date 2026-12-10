import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { api, apiRequest, ApiError, setApiToken } from '../src/services/apiClient.js';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  setApiToken(null);
});

test('GET requests send cookies and parse JSON responses', async () => {
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } });
  };

  assert.deepEqual(await api.get('/members'), { ok: true });
  assert.equal(request.url, 'http://localhost:8000/api/members');
  assert.equal(request.options.credentials, 'include');
  assert.equal(request.options.headers.get('Accept'), 'application/json');
});

test('JSON bodies and in-memory authorization tokens are applied', async () => {
  let request;
  globalThis.fetch = async (_url, options) => {
    request = options;
    return new Response(null, { status: 204 });
  };
  setApiToken('short-lived-test-token');

  await api.post('/auth/login', { email: 'user@example.test' });
  assert.equal(request.headers.get('Authorization'), 'Bearer short-lived-test-token');
  assert.equal(request.headers.get('Content-Type'), 'application/json');
  assert.equal(request.body, JSON.stringify({ email: 'user@example.test' }));
});

test('multipart requests do not set a manual content type', async () => {
  let request;
  globalThis.fetch = async (_url, options) => {
    request = options;
    return new Response(null, { status: 204 });
  };
  const form = new FormData();
  form.append('avatar', new Blob(['test']), 'avatar.txt');

  await api.post('/profile/avatar', form);
  assert.equal(request.headers.has('Content-Type'), false);
  assert.equal(request.body, form);
});

test('HTTP failures become structured API errors', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ message: 'Invalid password' }), {
    status: 401,
    headers: { 'content-type': 'application/json' },
  });

  await assert.rejects(api.get('/private'), (error) => {
    assert.ok(error instanceof ApiError);
    assert.equal(error.status, 401);
    assert.equal(error.message, 'Invalid password');
    return true;
  });
});

test('malformed JSON responses are distinguished from network failures', async () => {
  globalThis.fetch = async () => new Response('{not-json', {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });

  await assert.rejects(api.get('/bootstrap'), (error) => {
    assert.ok(error instanceof ApiError);
    assert.equal(error.code, 'INVALID_RESPONSE');
    assert.equal(error.status, 200);
    assert.match(error.message, /invalid JSON/i);
    return true;
  });
});

test('network and timeout errors are understandable', async () => {
  globalThis.fetch = async () => { throw new TypeError('Failed to fetch'); };
  await assert.rejects(api.get('/bootstrap'), { code: 'NETWORK_ERROR' });

  globalThis.fetch = (_url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason), { once: true });
  });
  await assert.rejects(apiRequest('/slow', { timeout: 5 }), { code: 'TIMEOUT' });
});
