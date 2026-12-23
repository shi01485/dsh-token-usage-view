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
  return { locales, registration };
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
