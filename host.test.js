import test from 'node:test';
import assert from 'node:assert/strict';
import { apply } from './index.js';

function snapshot() {
  const totals = { totalTokens: 30, inputTokens: 10, outputTokens: 5, cacheReadTokens: 15, cacheWriteTokens: 0, calls: 2 };
  return {
    generatedAt: 1780000000000, todayKey: '2026-05-29', source: 'usage-ledger', today: totals, allTime: totals,
    coverage: { from: '2026-05-29', to: '2026-05-29', activeDays: 1 },
    models: { today: [], allTime: [] }, ledgerOrigin: 'session-logs', liveTracking: true,
  };
}

function loadRoute(ledger) {
  let route;
  let listener;
  let disposed = false;
  const ctx = {
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === 'function') ctx.cleanups.push(cleanup);
      return cleanup;
    },
    cleanups: [],
    on(name, fn) {
      assert.equal(name, 'session/event');
      listener = fn;
      return () => { disposed = true; };
    },
    connection: { fetch: { register(options) { route = options; return () => {}; } } },
  };
  apply(ctx, { ledger });
  return { route, ctx, listener, wasDisposed: () => disposed };
}

function fakeLedger() {
  const calls = { init: 0, snapshot: 0, observe: [], close: 0 };
  return {
    calls,
    async init() { calls.init += 1; },
    async snapshot() { calls.snapshot += 1; return snapshot(); },
    async observe(session, event) { calls.observe.push([session, event]); return true; },
    async close() { calls.close += 1; },
  };
}

test('host registers the token usage read route and returns a valid RPC envelope', async () => {
  const ledger = fakeLedger();
  const { route } = loadRoute(ledger);
  assert.equal(route.path, '/api/token-usage-view/read');
  assert.deepEqual(route.methods, ['POST']);
  assert.equal(route.requestBody, 'buffered');
  const response = await route.fetch(new Request('http://localhost/api/token-usage-view/read', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ method: 'token-usage-view/read', rpcId: 'req-1', args: null }),
  }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const envelope = await response.json();
  assert.equal(envelope.type, 'server-response');
  assert.equal(envelope.rpcId, 'req-1');
  assert.equal(envelope.result.ok, true);
  const value = envelope.result.value;
  assert.equal(value.source, 'usage-ledger');
  assert.equal(value.today.totalTokens, 30);
  assert.equal(value.allTime.totalTokens, 30);
  assert.ok(Array.isArray(value.models.today));
  assert.ok(Array.isArray(value.models.allTime));
  assert.equal(value.coverage.activeDays, 1);
  assert.equal(value.liveTracking, true);
  assert.equal(ledger.calls.snapshot, 1);
});

test('host streams session events into its ledger and flushes it on dispose', async () => {
  const ledger = fakeLedger();
  const { listener, wasDisposed, ctx } = loadRoute(ledger);
  assert.equal(typeof listener, 'function');
  const session = { id: 'session-a' };
  const event = { type: 'assistant/message', seq: 7, data: { usage: { inputTokens: 10 } } };
  listener(session, event);
  assert.equal(ledger.calls.observe.length, 1);
  assert.equal(ledger.calls.observe[0][0], session);
  assert.equal(ledger.calls.observe[0][1], event);
  for (const cleanup of [...ctx.cleanups].reverse()) cleanup();
  assert.equal(wasDisposed(), true);
  assert.equal(ledger.calls.close, 1);
});

test('host rejects malformed requests and reports ledger failures without leaking the error as a crash', async () => {
  const { route } = loadRoute(fakeLedger());
  const badJson = await route.fetch(new Request('http://localhost/api/token-usage-view/read', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: '{broken',
  }));
  assert.equal(badJson.status, 400);
  const wrongMethod = await route.fetch(new Request('http://localhost/api/token-usage-view/read', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ method: 'other/read', rpcId: 'req-2' }),
  }));
  assert.equal(wrongMethod.status, 400);
  const missingRpcId = await route.fetch(new Request('http://localhost/api/token-usage-view/read', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ method: 'token-usage-view/read' }),
  }));
  assert.equal(missingRpcId.status, 400);

  const failing = fakeLedger();
  failing.snapshot = async () => { throw new Error('ledger unavailable'); };
  const failingRoute = loadRoute(failing).route;
  const response = await failingRoute.fetch(new Request('http://localhost/api/token-usage-view/read', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ method: 'token-usage-view/read', rpcId: 'req-3' }),
  }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const envelope = await response.json();
  assert.equal(envelope.result.ok, false);
  assert.equal(envelope.result.error.code, 'token-usage-unavailable');
  assert.match(envelope.result.error.message, /ledger unavailable/);
});
