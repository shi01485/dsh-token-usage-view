import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

let definition;
globalThis.window = {
  __ModuleLoader__: {
    load(value) { definition = value; },
  },
};
await import('./client.js');

function applyClient() {
  const locales = {};
  let registration = null;
  const ctx = {
    effect(fn) { fn(); },
    locale: {
      register(ns, locale, dict) {
        assert.equal(ns, 'tokenUsageView');
        locales[locale] = dict;
        return () => {};
      },
      bind() {
        return (key) => key;
      },
      subscribe() { return () => {}; },
      getSnapshot() { return { active: 'zh' }; },
    },
    slots: {
      inject(name, fn) {
        assert.equal(name, 'sidebar.footer.action');
        return fn();
      },
      register(options, component) {
        registration = { options, component };
        return () => {};
      },
    },
  };
  const plugin = definition.factory((name) => {
    assert.equal(name, 'react');
    return {};
  });
  assert.deepEqual(plugin.inject, ['slots', 'locale', 'connection']);
  plugin.apply(ctx);
  return { locales, registration, internals: plugin.__internals };
}

test('client registers the localized usage widget in the sidebar footer', () => {
  assert.equal(definition.id, 'dsh-token-usage-view');
  const { locales, registration } = applyClient();
  assert.equal(typeof registration.component, 'function');
  assert.deepEqual(registration.options, {
    name: 'sidebar.footer.action',
    id: 'token-usage-widget',
    order: 15,
    locale: 'tokenUsageView',
    label: registration.options.label,
  });
  assert.equal(typeof registration.options.label, 'function');
  assert.equal(registration.options.label(), 'view.label');
  assert.deepEqual(Object.keys(locales).sort(), ['en', 'zh']);
  assert.deepEqual(Object.keys(locales.en).sort(), Object.keys(locales.zh).sort());
});

test('both dictionaries cover every literal translation key used by the client', async () => {
  const source = await readFile(new URL('./client.js', import.meta.url), 'utf8');
  const { locales } = applyClient();
  const literalKeys = new Set();
  for (const match of source.matchAll(/\bt\('([a-zA-Z0-9.]+)'/g)) literalKeys.add(match[1]);
  for (const match of source.matchAll(/labelKey:\s*'([^']+)'/g)) literalKeys.add(match[1]);
  assert.ok(literalKeys.size > 30);
  for (const locale of ['zh', 'en']) {
    for (const key of literalKeys) {
      assert.equal(typeof locales[locale][key], 'string', `${locale} is missing ${key}`);
      assert.ok(locales[locale][key].length > 0, `${locale} has an empty ${key}`);
    }
  }
});

test('derived statistics use the four-bucket totals and stay empty without calls or active days', () => {
  const { internals } = applyClient();
  const stats = internals.derivedStats({
    totalTokens: 500, inputTokens: 100, outputTokens: 50, cacheReadTokens: 300, cacheWriteTokens: 50, calls: 4,
  }, 2);
  assert.deepEqual(stats, {
    total: 500,
    calls: 4,
    activeDays: 2,
    perCall: 125,
    perActiveDay: 250,
    cacheRead: 300,
    cacheBase: 400,
    cacheHit: 0.75,
  });
  const empty = internals.derivedStats({}, 0);
  assert.equal(empty.perCall, null);
  assert.equal(empty.perActiveDay, null);
  assert.equal(empty.cacheHit, null);
  assert.equal(internals.formatDeltaText(internals.percentChange(100, 0)), '—');
  assert.equal(internals.formatDeltaText(internals.percentChange(90, 100)), '−10.0%');
  assert.equal(internals.formatDeltaText(internals.percentChange(125, 100)), '+25.0%');
  assert.equal(internals.formatDeltaText(0.04), '0%');
  assert.equal(internals.averageParts(62717420, 'zh').num + internals.averageParts(62717420, 'zh').unit, '6271.74万');
  assert.deepEqual(internals.averageParts(1500, 'en'), { num: '1,500', unit: '' });
  assert.equal(internals.exactAverage(500 / 3, 'en'), '166.67');
  assert.equal(internals.dayTick('2026-12-24'), '12/24');
});

test('model sorting can prioritize calls or tokens without mutating the snapshot', () => {
  const { internals } = applyClient();
  const models = [
    { provider: 'p', model: 'large-few-calls', totals: { totalTokens: 900, calls: 1 } },
    { provider: 'p', model: 'small-many-calls', totals: { totalTokens: 100, calls: 3 } },
    { provider: 'p', model: 'medium', totals: { totalTokens: 500, calls: 1 } },
  ];
  assert.deepEqual(internals.sortModels(models, 'calls').map((row) => row.model), ['small-many-calls', 'large-few-calls', 'medium']);
  assert.deepEqual(internals.sortModels(models, 'tokens').map((row) => row.model), ['large-few-calls', 'medium', 'small-many-calls']);
  assert.deepEqual(models.map((row) => row.model), ['large-few-calls', 'small-many-calls', 'medium']);
});

test('pacing compares today with yesterday and with the inclusive seven-day window', () => {
  const { internals } = applyClient();
  const day = (date, tokens) => ({ date, totals: { totalTokens: tokens, calls: tokens > 0 ? 1 : 0 } });
  const trend = [
    day('2026-12-13', 50),
    day('2026-12-14', 100),
    day('2026-12-15', 100),
    day('2026-12-16', 100),
    day('2026-12-17', 100),
    day('2026-12-18', 100),
    day('2026-12-19', 100),
    day('2026-12-20', 350),
  ];
  const pace = internals.paceSummary(trend, '2026-12-20');
  assert.equal(pace.windowDays, 7);
  assert.equal(pace.avg7, 950 / 7);
  assert.equal(pace.vsYesterday, 250, '350 vs 100 is up 250%');
  assert.ok(Math.abs(pace.vsAvg7 - (350 - 950 / 7) / (950 / 7) * 100) < 1e-9);
  const withGap = internals.paceSummary([day('2026-12-19', 0), day('2026-12-20', 350)], '2026-12-20');
  assert.deepEqual([withGap.windowDays, withGap.avg7, withGap.vsYesterday, withGap.vsAvg7], [2, 175, null, 100]);
  const first = internals.paceSummary([day('2026-12-20', 10)], '2026-12-20');
  assert.equal(first.yesterdayTotal, null);
  assert.equal(first.vsYesterday, null);
  assert.equal(first.avg7, 10);
  assert.equal(first.windowDays, 1);
  assert.equal(internals.paceSummary(trend, '2026-12-21'), null);
});

test('a pinned trend day resolves to that day, including an empty one, and falls back to a valid range', () => {
  const { internals } = applyClient();
  const active = { totalTokens: 10, calls: 1 };
  const data = {
    ranges: {
      today: { totals: active, models: [], activeDays: 1, from: '2026-12-20', to: '2026-12-20' },
      week: { totals: active, models: [], activeDays: 1, from: '2026-12-14', to: '2026-12-20' },
    },
    trend: [
      { date: '2026-12-19', totals: { totalTokens: 0, calls: 0 }, models: [] },
      { date: '2026-12-20', totals: active, models: [] },
    ],
  };
  const pinned = internals.resolveScope(data, 'week', '2026-12-20');
  assert.deepEqual([pinned.kind, pinned.date, pinned.activeDays], ['day', '2026-12-20', 1]);
  const zero = internals.resolveScope(data, 'week', '2026-12-19');
  assert.deepEqual([zero.kind, zero.date, zero.activeDays], ['day', '2026-12-19', 0]);
  const fallback = internals.resolveScope(data, 'week', '2026-12-01');
  assert.deepEqual([fallback.kind, fallback.range, fallback.from, fallback.to], ['range', 'week', '2026-12-14', '2026-12-20']);
  assert.equal(internals.resolveScope(data, 'nonsense', null).range, 'today');
  assert.equal(internals.isActiveTotals({ totalTokens: 0, calls: 2 }), true);
  assert.equal(internals.isActiveTotals({}), false);
});
