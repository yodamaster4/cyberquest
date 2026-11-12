import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../dist/sw.js', import.meta.url), 'utf8');
const origin = 'https://cyberquest.test';
const html = '<main id="offline-status">CyberQuest</main>';

function setup() {
  const handlers = new Map();
  const cache = new Map();
  const self = { location: { origin }, addEventListener: (type, handler) => handlers.set(type, handler), clients: { claim: async () => {} } };
  let connection = 'online';
  function requestKey(request) {
    return typeof request === 'string' ? new URL(request, origin).pathname : new URL(request.url).pathname;
  }
  const fetch = async request => {
    if (connection === 'offline') throw new TypeError('Offline');
    const path = requestKey(request);
    const denied = connection === 'denied';
    const invalidModule = connection === 'bad-module' && path.endsWith('.mjs');
    const response = new Response(denied ? 'Sign in' : html, {
      headers: { 'content-type': path.endsWith('.mjs') && !invalidModule ? 'text/javascript' : 'text/html' },
    });
    Object.defineProperty(response, 'url', { value: origin + path });
    return response;
  };
  const caches = {
    open: async () => ({
      match: async request => cache.get(requestKey(request))?.clone(),
      put: async (request, response) => cache.set(requestKey(request), response.clone()),
    }),
    keys: async () => [], delete: async () => true,
  };
  runInNewContext(source, { self, caches, fetch, Response, Request, URL });
  return {
    cache,
    setConnection: value => { connection = value; },
    call(type, extra = {}) {
      let pending;
      handlers.get(type)({ ...extra, waitUntil: value => { pending = value; }, respondWith: value => { pending = value; } });
      return pending;
    },
  };
}

test('offline navigation and code use the complete cached shell', async () => {
  const worker = setup();
  await worker.call('install');
  let ready;
  await worker.call('message', { data: { type: 'check-offline' }, source: { postMessage: message => { ready = message.ready; } } });
  assert.equal(ready, true);
  worker.setConnection('offline');
  const response = await worker.call('fetch', { request: { method: 'GET', mode: 'navigate', url: origin + '/' } });
  assert.equal(await response.text(), html);
  const code = await worker.call('fetch', { request: new Request(origin + '/app.mjs') });
  assert.equal(code.headers.get('content-type'), 'text/javascript');
});

test('an online sign-in response wins over a locally cached shell', async () => {
  const worker = setup();
  await worker.call('install');
  worker.setConnection('denied');
  const response = await worker.call('fetch', { request: { method: 'GET', mode: 'navigate', url: origin + '/' } });
  assert.equal(await response.text(), 'Sign in');
  assert.equal(worker.call('fetch', { request: { method: 'GET', mode: 'navigate', url: origin + '/signin-with-chatgpt' } }), undefined);
});

test('a missing or wrongly served module prevents offline readiness', async () => {
  const worker = setup();
  worker.setConnection('bad-module');
  await assert.rejects(worker.call('install'), /Unexpected module response/);
  assert.equal(worker.cache.size, 0);
});
