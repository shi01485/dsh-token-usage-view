import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, utimes, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import zlib from 'node:zlib';
import {
  emptyTotals,
  normalizeTotals,
  addTotals,
  localDayKey,
  resolveDshHome,
  loadLedgerSnapshot,
  parseSessionLog,
  SessionLogScanner,
  UsageLedger,
  ownLedgerFile,
  legacyLedgerFile,
  readTokenUsage,
} from './usage.js';

test('normalizeTotals sums the four token buckets and ignores derived fields', () => {
  assert.deepEqual(normalizeTotals({
    inputTokens: 10, outputTokens: 20, cacheReadTokens: 30, cacheWriteTokens: 40,
    totalTokens: 999, reasoningTokens: 7, calls: 2.9,
  }), {
    totalTokens: 100, inputTokens: 10, outputTokens: 20, cacheReadTokens: 30, cacheWriteTokens: 40, calls: 2,
  });
  assert.deepEqual(normalizeTotals({ inputTokens: -1, outputTokens: '20', cacheReadTokens: NaN, calls: -3 }), emptyTotals());
  assert.deepEqual(normalizeTotals(null), emptyTotals());
  const target = emptyTotals();
  addTotals(target, normalizeTotals({ inputTokens: 1, outputTokens: 2, calls: 1 }));
  addTotals(target, normalizeTotals({ cacheReadTokens: 4, calls: 1 }));
  assert.equal(target.totalTokens, 7);
  assert.equal(target.calls, 2);
});

test('localDayKey uses local calendar time and resolveDshHome honors DSH_HOME', () => {
  const local = new Date(2026, 11, 18, 23, 30, 0).getTime();
  assert.equal(localDayKey(local), '2026-12-18');
  assert.equal(resolveDshHome({}, 'C:\\Users\\demo'), join('C:\\Users\\demo', '.dsh'));
  assert.equal(resolveDshHome({ DSH_HOME: '' }, '/home/demo'), join('/home/demo', '.dsh'));
  assert.equal(resolveDshHome({ DSH_HOME: '~/custom-dsh' }, '/home/demo'), join('/home/demo', 'custom-dsh'));
  assert.equal(resolveDshHome({ DSH_HOME: '/var/lib/dsh' }, '/home/demo'), '/var/lib/dsh');
});

async function tempDir(t) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-token-usage-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('loadLedgerSnapshot validates and aggregates the live ledger', async (t) => {
  const dir = await tempDir(t);
  const file = join(dir, 'ledger.json');
  const now = new Date(2026, 11, 18, 12, 0, 0).getTime();
  const document = {
    version: 1,
    days: {
      '2026-12-18': {
        alpha: {
          'model-a': { inputTokens: 10, outputTokens: 2, cacheReadTokens: 3, cacheWriteTokens: 1, calls: 1, reasoningTokens: 999, cost: 0.5 },
          'model-b': { inputTokens: 5, outputTokens: 4, cacheReadTokens: 0, cacheWriteTokens: 0, calls: 2 },
        },
        beta: {
          'model-a': { inputTokens: 100, outputTokens: 20, cacheReadTokens: 300, cacheWriteTokens: 0, calls: 3 },
        },
      },
      '2026-12-17': {
        alpha: { 'model-a': { inputTokens: 1, outputTokens: 1, cacheReadTokens: 1, cacheWriteTokens: 0, calls: 1 } },
      },
      '2026-02-31': { alpha: { 'model-a': { inputTokens: 1000, calls: 1 } } },
      'bad-day': { alpha: { 'model-a': { inputTokens: 1000, calls: 1 } } },
      '2026-12-16': { alpha: { 'model-a': { inputTokens: -10, calls: 0 } } },
    },
  };
  const raw = JSON.stringify(document);
  await writeFile(file, raw, 'utf8');
  const snapshot = await loadLedgerSnapshot(file, now);
  assert.equal(snapshot.source, 'usage-ledger');
  assert.equal(snapshot.todayKey, '2026-12-18');
  assert.deepEqual(snapshot.today, {
    totalTokens: 445, inputTokens: 115, outputTokens: 26, cacheReadTokens: 303, cacheWriteTokens: 1, calls: 6,
  });
  assert.deepEqual(snapshot.allTime, {
    totalTokens: 448, inputTokens: 116, outputTokens: 27, cacheReadTokens: 304, cacheWriteTokens: 1, calls: 7,
  });
  assert.deepEqual(snapshot.coverage, { from: '2026-12-17', to: '2026-12-18', activeDays: 2 });
  assert.equal(snapshot.models.today[0].provider, 'beta');
  assert.equal(snapshot.models.today[0].model, 'model-a');
  assert.equal(snapshot.models.today[0].totals.totalTokens, 420);
  assert.equal(snapshot.models.today[1].totals.totalTokens, 16);
  assert.equal(snapshot.models.today[2].totals.totalTokens, 9);
  assert.equal(snapshot.models.allTime.length, 3);
  assert.equal(await readFile(file, 'utf8'), raw);
});

test('loadLedgerSnapshot exposes range summaries and a complete 30-day trend', async (t) => {
  const dir = await tempDir(t);
  const file = join(dir, 'ledger.json');
  const days = {
    '2026-12-18': { alpha: { 'model-a': { inputTokens: 10, outputTokens: 5, cacheReadTokens: 20, cacheWriteTokens: 5, calls: 1 } } },
    '2026-12-17': { alpha: { 'model-a': { inputTokens: 4, calls: 1 } } },
    '2026-12-14': { alpha: { 'model-b': { inputTokens: 7, calls: 1 } } },
    '2026-12-13': { alpha: { 'model-b': { inputTokens: 9, calls: 1 } } },
    '2026-12-01': { beta: { 'model-c': { inputTokens: 11, calls: 1 } } },
    '2026-11-30': { alpha: { 'model-b': { inputTokens: 13, calls: 1 } } },
    '2026-11-19': { alpha: { 'model-a': { inputTokens: 15, calls: 1 } } },
    '2026-11-18': { alpha: { 'model-a': { inputTokens: 17, calls: 1 } } },
    '2026-12-16': { alpha: { 'model-a': { calls: 0 } } },
  };
  await writeFile(file, JSON.stringify({ version: 1, days }), 'utf8');
  const snapshot = await loadLedgerSnapshot(file, new Date(2026, 11, 18, 12, 0, 0).getTime());

  assert.equal(new Date(2026, 11, 18).getDay(), 5, 'fixture date should be a Friday');
  assert.deepEqual(Object.keys(snapshot.ranges), ['today', 'yesterday', 'week', 'month', 'last30', 'allTime']);
  const expected = {
    today: { totalTokens: 40, calls: 1, activeDays: 1, from: '2026-12-18', to: '2026-12-18' },
    yesterday: { totalTokens: 4, calls: 1, activeDays: 1, from: '2026-12-17', to: '2026-12-17' },
    week: { totalTokens: 51, calls: 3, activeDays: 3, from: '2026-12-14', to: '2026-12-18' },
    month: { totalTokens: 71, calls: 5, activeDays: 5, from: '2026-12-01', to: '2026-12-18' },
    last30: { totalTokens: 99, calls: 7, activeDays: 7, from: '2026-11-19', to: '2026-12-18' },
    allTime: { totalTokens: 116, calls: 8, activeDays: 8, from: '2026-11-18', to: '2026-12-18' },
  };
  for (const [key, want] of Object.entries(expected)) {
    const range = snapshot.ranges[key];
    assert.equal(range.totals.totalTokens, want.totalTokens, `${key} tokens`);
    assert.equal(range.totals.calls, want.calls, `${key} calls`);
    assert.equal(range.activeDays, want.activeDays, `${key} activeDays`);
    assert.equal(range.from, want.from, `${key} from`);
    assert.equal(range.to, want.to, `${key} to`);
    assert.ok(Array.isArray(range.models));
  }
  assert.deepEqual(snapshot.ranges.today.totals, snapshot.today);
  assert.deepEqual(snapshot.ranges.allTime.totals, snapshot.allTime);
  assert.deepEqual(snapshot.ranges.allTime.models, snapshot.models.allTime);
  assert.deepEqual(snapshot.ranges.today.models, snapshot.models.today);
  assert.equal(snapshot.ranges.today.totals.cacheWriteTokens, 5);
  assert.equal(snapshot.ranges.week.models[0].model, 'model-a');
  assert.equal(snapshot.ranges.week.models[0].provider, 'alpha');
  assert.equal(snapshot.ranges.week.models[0].totals.totalTokens, 44);
  assert.equal(snapshot.ranges.month.models.length, 3);

  assert.equal(snapshot.trend.length, 30);
  assert.equal(snapshot.trend[0].date, '2026-11-19');
  assert.equal(snapshot.trend[29].date, '2026-12-18');
  assert.equal(snapshot.trend[0].totals.totalTokens, 15);
  assert.equal(snapshot.trend[0].models[0].model, 'model-a');
  assert.deepEqual(snapshot.trend[1], { date: '2026-11-20', totals: emptyTotals(), models: [] });
  assert.equal(snapshot.trend[29].totals.totalTokens, 40);
  assert.equal(snapshot.trend[29].models[0].model, 'model-a');
  assert.equal(snapshot.trend.reduce((sum, day) => sum + day.totals.totalTokens, 0), expected.last30.totalTokens);
});

test('range and trend boundaries follow local Monday and month starts', async (t) => {
  const dir = await tempDir(t);
  const file = join(dir, 'ledger.json');
  const days = {
    '2026-12-13': { alpha: { 'model-a': { inputTokens: 5, calls: 1 } } },
    '2026-12-14': { alpha: { 'model-a': { inputTokens: 7, calls: 1 } } },
    '2026-12-20': { alpha: { 'model-a': { inputTokens: 11, calls: 1 } } },
    '2026-12-21': { alpha: { 'model-a': { inputTokens: 13, calls: 1 } } },
    '2026-12-31': { alpha: { 'model-a': { inputTokens: 17, calls: 1 } } },
    '2027-01-01': { alpha: { 'model-a': { inputTokens: 19, calls: 1 } } },
  };
  await writeFile(file, JSON.stringify({ version: 1, days }), 'utf8');
  assert.equal(new Date(2026, 11, 13).getDay(), 0, 'fixture date should be a Sunday');
  assert.equal(new Date(2026, 11, 14).getDay(), 1, 'fixture date should be a Monday');

  const sunday = await loadLedgerSnapshot(file, new Date(2026, 11, 20, 12, 0, 0).getTime());
  assert.deepEqual(
    [sunday.ranges.week.totals.totalTokens, sunday.ranges.week.from, sunday.ranges.week.to, sunday.ranges.week.activeDays],
    [18, '2026-12-14', '2026-12-20', 2],
  );
  assert.equal(sunday.ranges.month.totals.totalTokens, 23);
  assert.equal(sunday.ranges.last30.from, '2026-11-21');
  assert.equal(sunday.ranges.last30.totals.totalTokens, 23);
  assert.equal(sunday.ranges.allTime.totals.totalTokens, 72);

  const monday = await loadLedgerSnapshot(file, new Date(2026, 11, 21, 12, 0, 0).getTime());
  assert.deepEqual([monday.ranges.week.totals.totalTokens, monday.ranges.week.from, monday.ranges.week.activeDays], [13, '2026-12-21', 1]);
  assert.equal(monday.ranges.month.totals.totalTokens, 36);
  assert.equal(monday.ranges.last30.from, '2026-11-22');

  const newYear = await loadLedgerSnapshot(file, new Date(2027, 0, 1, 12, 0, 0).getTime());
  assert.deepEqual([newYear.ranges.week.from, newYear.ranges.week.totals.totalTokens], ['2026-12-28', 36]);
  assert.deepEqual([newYear.ranges.month.from, newYear.ranges.month.totals.totalTokens], ['2027-01-01', 19]);
  assert.deepEqual([newYear.ranges.last30.from, newYear.ranges.last30.totals.totalTokens], ['2026-12-03', 72]);
  assert.deepEqual(newYear.trend.map((day) => day.date).slice(-2), ['2026-12-31', '2027-01-01']);
});

test('loadLedgerSnapshot returns null for missing or empty ledgers and rejects malformed JSON', async (t) => {
  const dir = await tempDir(t);
  assert.equal(await loadLedgerSnapshot(join(dir, 'missing.json')), null);
  await writeFile(join(dir, 'empty.json'), JSON.stringify({ version: 1, days: {} }));
  assert.equal(await loadLedgerSnapshot(join(dir, 'empty.json')), null);
  await writeFile(join(dir, 'bad.json'), '{not json');
  await assert.rejects(loadLedgerSnapshot(join(dir, 'bad.json')), /not valid JSON/);
});

function eventLine(value) {
  return JSON.stringify(value);
}

test('parseSessionLog follows header/context routes and counts usage events', () => {
  const lines = [
    eventLine({ type: 'request/header', data: { header: { config: { provider: 'p1', model: 'm1' } } } }),
    eventLine({ type: 'request/context', data: { provider: 'p2', model: 'm2' } }),
    '{broken json',
    eventLine({ type: 'assistant/message', time: 1000, data: { usage: { inputTokens: 10, outputTokens: 5, cacheReadTokens: 20, cacheWriteTokens: 1, totalTokens: 36 } } }),
    eventLine({ type: 'assistant/message', time: 2000, data: {} }),
    eventLine({ type: 'assistant/message', time: 3000, data: { usage: { inputTokens: 1, outputTokens: 2 } } }),
  ];
  const events = parseSessionLog(lines.join('\n'));
  assert.equal(events.length, 2);
  assert.deepEqual(events[0], {
    at: 1000, provider: 'p2', model: 'm2',
    totals: { totalTokens: 36, inputTokens: 10, outputTokens: 5, cacheReadTokens: 20, cacheWriteTokens: 1, calls: 1 },
  });
  assert.equal(events[1].totals.totalTokens, 3);
  const unknown = parseSessionLog(eventLine({ type: 'assistant/message', time: 5000, data: { usage: { inputTokens: 4 } } }));
  assert.equal(unknown[0].provider, 'unknown');
  assert.equal(unknown[0].model, 'unknown');
});

function sessionLog(events) {
  return events.map((event) => JSON.stringify(event)).join('\n') + '\n';
}

test('SessionLogScanner aggregates native session logs and caches unchanged files', async (t) => {
  const home = await tempDir(t);
  const sessionDir = join(home, 'sessions', 'workspace-a', 'session-one');
  await mkdir(sessionDir, { recursive: true });
  const juneDay = new Date(2026, 5, 10, 23, 30, 0).getTime();
  const priorDay = new Date(2026, 5, 9, 10, 0, 0).getTime();
  const log = sessionLog([
    { type: 'request/header', data: { header: { config: { provider: 'acme', model: 'fast' } } } },
    { type: 'assistant/message', time: juneDay, data: { usage: { inputTokens: 100, outputTokens: 20, cacheReadTokens: 50, cacheWriteTokens: 5 } } },
    { type: 'request/context', data: { provider: 'acme', model: 'deep' } },
    { type: 'assistant/message', time: priorDay, data: { usage: { inputTokens: 10, outputTokens: 2 } } },
  ]);
  const file = join(sessionDir, 'session.v4.jsonl');
  await writeFile(file, log, 'utf8');
  const scanner = new SessionLogScanner();
  const now = new Date(2026, 5, 10, 23, 45, 0).getTime();
  const first = await scanner.scan({ dshHome: home, now });
  assert.equal(first.source, 'session-logs');
  assert.equal(first.todayKey, '2026-06-10');
  assert.deepEqual(first.today, { totalTokens: 175, inputTokens: 100, outputTokens: 20, cacheReadTokens: 50, cacheWriteTokens: 5, calls: 1 });
  assert.equal(first.allTime.totalTokens, 187);
  assert.deepEqual(first.coverage, { from: '2026-06-09', to: '2026-06-10', activeDays: 2 });
  assert.equal(first.models.allTime.length, 2);
  assert.equal(scanner.cache.size, 1);
  const marker = scanner.cache.get(file).events[0];
  const second = await scanner.scan({ dshHome: home, now: now + 5000 });
  assert.equal(scanner.cache.get(file).events[0], marker);
  assert.equal(second.allTime.totalTokens, 187);

  await writeFile(file, log.replace('"inputTokens":100', '"inputTokens":200'), 'utf8');
  const future = new Date(Date.now() + 5000);
  await utimes(file, future, future);
  const third = await scanner.scan({ dshHome: home, now });
  assert.notEqual(scanner.cache.get(file).events[0], marker);
  assert.equal(third.today.totalTokens, 275);
  await rm(file);
  const fourth = await scanner.scan({ dshHome: home, now });
  assert.equal(fourth.allTime.totalTokens, 0);
  assert.equal(scanner.cache.size, 0);
});

test('SessionLogScanner decodes zstd session logs when the runtime provides zstd', async (t) => {
  if (typeof zlib.zstdCompressSync !== 'function') {
    t.skip('zstd unavailable in this Node runtime');
    return;
  }
  const home = await tempDir(t);
  const dir = join(home, 'sessions', 'ws', 'session-z');
  await mkdir(dir, { recursive: true });
  const at = new Date(2026, 5, 11, 9, 0, 0).getTime();
  const text = sessionLog([
    { type: 'request/header', data: { header: { config: { provider: 'z', model: 'zip' } } } },
    { type: 'assistant/message', time: at, data: { usage: { inputTokens: 7, outputTokens: 3, cacheReadTokens: 5 } } },
  ]);
  await writeFile(join(dir, 'session.v4.jsonl.zstd'), zlib.zstdCompressSync(Buffer.from(text, 'utf8')));
  const scanner = new SessionLogScanner();
  const result = await scanner.scan({ dshHome: home, now: at });
  assert.equal(result.today.totalTokens, 15);
  assert.equal(result.today.calls, 1);
});

test('readTokenUsage builds its own ledger and stays independent from the legacy plugin', async (t) => {
  const home = await tempDir(t);
  const dir = join(home, 'sessions', 'ws', 'session-s');
  await mkdir(dir, { recursive: true });
  const at = new Date(2026, 5, 12, 9, 0, 0).getTime();
  await writeFile(join(dir, 'session.v4.jsonl'), sessionLog([
    { type: 'session', version: 4, id: 'session-s' },
    { type: 'request/context', data: { provider: 'fallback', model: 'm' } },
    { type: 'assistant/message', seq: 7, time: at, data: { usage: { inputTokens: 1, outputTokens: 2 } } },
  ]));
  const scanner = new SessionLogScanner();
  const first = await readTokenUsage({ dshHome: home, now: at, scanner });
  assert.equal(first.source, 'usage-ledger');
  assert.equal(first.ledgerOrigin, 'session-logs');
  assert.equal(first.liveTracking, true);
  assert.equal(first.today.totalTokens, 3);
  const ownFile = ownLedgerFile(home);
  const own = JSON.parse(await readFile(ownFile, 'utf8'));
  assert.equal(own.version, 2);
  assert.equal(own.format, 'dsh-token-usage-view');
  assert.equal(own.meta.origin, 'session-logs');
  assert.deepEqual(own.seen, ['session-s:seq:7']);

  const legacy = legacyLedgerFile(home);
  await mkdir(join(home, 'dsh-usage'), { recursive: true });
  await writeFile(legacy, JSON.stringify({
    version: 1,
    days: { '2026-06-12': { ledger: { big: { inputTokens: 100, outputTokens: 50, cacheReadTokens: 25, cacheWriteTokens: 5, calls: 4 } } } },
  }));
  const second = await readTokenUsage({ dshHome: home, now: at, scanner });
  assert.equal(second.today.totalTokens, 3);
  assert.equal(second.ledgerOrigin, 'session-logs');
  assert.equal(second.models.allTime[0].provider, 'fallback');

  await writeFile(legacy, '{broken');
  const third = await readTokenUsage({ dshHome: home, now: at, scanner });
  assert.equal(third.today.totalTokens, 3);
  assert.equal(third.ledgerOrigin, 'session-logs');
});

test('UsageLedger migrates the legacy baseline once, records live events, and recovers log events on restart', async (t) => {
  const home = await tempDir(t);
  const sessionDir = join(home, 'sessions', 'ws', 'session-a');
  await mkdir(sessionDir, { recursive: true });
  const base = new Date(2026, 5, 12, 9, 0, 0).getTime();
  const logFile = join(sessionDir, 'session.v4.jsonl');
  const lines = [
    { type: 'session', version: 4, id: 'session-a' },
    { type: 'request/header', data: { header: { config: { provider: 'p1', model: 'm1' } } } },
    { type: 'assistant/message', seq: 1, time: base - 1000, data: { usage: { inputTokens: 900, outputTokens: 900 } } },
    { type: 'assistant/message', seq: 2, time: base + 1000, data: { usage: { inputTokens: 10, outputTokens: 5 } } },
  ];
  await writeFile(logFile, sessionLog(lines));
  const legacy = legacyLedgerFile(home);
  await mkdir(join(home, 'dsh-usage'), { recursive: true });
  const legacyRaw = JSON.stringify({
    version: 1,
    days: {
      [localDayKey(base)]: { ledger: { big: { inputTokens: 100, outputTokens: 50, cacheReadTokens: 25, cacheWriteTokens: 5, calls: 4 } } },
    },
  });
  await writeFile(legacy, legacyRaw);
  const legacyTime = new Date(base);
  await utimes(legacy, legacyTime, legacyTime);

  const first = new UsageLedger({ dshHome: home, now: () => base + 2000, debounceMs: 5 });
  await first.init();
  const migrated = await first.snapshot();
  assert.equal(migrated.ledgerOrigin, 'legacy-ledger');
  assert.equal(migrated.liveTracking, true);
  assert.equal(migrated.today.totalTokens, 195);
  assert.equal(migrated.today.calls, 5);
  assert.equal(migrated.models.today.length, 2);
  assert.equal(migrated.models.allTime[0].provider, 'ledger');
  assert.equal(await readFile(legacy, 'utf8'), legacyRaw);
  const ownFile = ownLedgerFile(home);
  let own = JSON.parse(await readFile(ownFile, 'utf8'));
  assert.equal(own.meta.origin, 'legacy-ledger');
  assert.deepEqual(own.seen, ['session-a:seq:2']);

  const session = { id: 'session-a' };
  await first.observe(session, { type: 'request/header', data: { header: { config: { provider: 'p1', model: 'm1' } } } });
  const duplicate = await first.observe(session, {
    type: 'assistant/message', seq: 2, time: base + 1000,
    data: { usage: { inputTokens: 10, outputTokens: 5 } },
  });
  assert.equal(duplicate, false);
  const recorded = await first.observe(session, {
    type: 'assistant/message', seq: 3, time: base + 2000,
    data: { usage: { inputTokens: 1, outputTokens: 2, cacheReadTokens: 4 } },
  });
  assert.equal(recorded, true);
  assert.equal((await first.snapshot()).today.totalTokens, 202);
  await first.close();
  own = JSON.parse(await readFile(ownFile, 'utf8'));
  assert.equal(own.meta.origin, 'legacy-ledger');
  assert.deepEqual(own.seen, ['session-a:seq:2', 'session-a:seq:3']);
  assert.equal(own.days[localDayKey(base)].p1.m1.inputTokens, 11);
  assert.equal(own.persistedAt, new Date(base + 2000).toISOString());

  // A new event written to the native log while the plugin was stopped is
  // recovered on the next start. The legacy baseline and live events stay counted once.
  lines.push({ type: 'assistant/message', seq: 4, time: base + 3000, data: { usage: { inputTokens: 3, outputTokens: 6 } } });
  await writeFile(logFile, sessionLog(lines));
  const second = new UsageLedger({ dshHome: home, now: () => base + 4000, debounceMs: 5 });
  await second.init();
  const restored = await second.snapshot();
  assert.equal(restored.ledgerOrigin, 'legacy-ledger');
  assert.equal(restored.today.totalTokens, 211);
  assert.equal(restored.today.calls, 7);
  // After a reload the live stream has no earlier request/header. The route
  // learned from the native log must still attribute the next response.
  const attributed = await second.observe({ id: 'session-a' }, {
    type: 'assistant/message', seq: 5, time: base + 3500,
    data: { usage: { inputTokens: 1 } },
  });
  assert.equal(attributed, true);
  const afterLive = await second.snapshot();
  assert.equal(afterLive.today.totalTokens, 212);
  assert.equal(afterLive.models.today.some((row) => row.provider === 'unknown'), false);
  assert.equal(afterLive.models.today.find((row) => row.provider === 'p1').totals.inputTokens, 15);
  await second.close();
  own = JSON.parse(await readFile(ownFile, 'utf8'));
  assert.deepEqual(own.seen, ['session-a:seq:2', 'session-a:seq:3', 'session-a:seq:4', 'session-a:seq:5']);
  assert.equal(own.days[localDayKey(base)].p1.m1.outputTokens, 13);
});
