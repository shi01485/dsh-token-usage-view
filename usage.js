import { mkdir, readFile, readdir, rename, stat, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import zlib from 'node:zlib';

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
const SESSION_FILE = /^session\.v\d+\.jsonl(?:\.zstd)?$/;
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const LEDGER_FORMAT = 'dsh-token-usage-view';
const LEDGER_DIRECTORY = 'dsh-token-usage-view';
const LEDGER_FILENAME = 'usage-ledger.json';
const TREND_DAYS = 30;
const RANGE_KEYS = ['today', 'yesterday', 'week', 'month', 'last30', 'allTime'];

function nonNegative(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
}

export function emptyTotals() {
  return {
    totalTokens: 0,
    inputTokens: 0,
    outputTokens: 0,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    calls: 0,
  };
}

export function normalizeTotals(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const inputTokens = nonNegative(source.inputTokens);
  const outputTokens = nonNegative(source.outputTokens);
  const cacheReadTokens = nonNegative(source.cacheReadTokens);
  const cacheWriteTokens = nonNegative(source.cacheWriteTokens);
  return {
    totalTokens: inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens,
    inputTokens,
    outputTokens,
    cacheReadTokens,
    cacheWriteTokens,
    calls: Math.floor(nonNegative(source.calls)),
  };
}

export function addTotals(target, source) {
  target.totalTokens += nonNegative(source.totalTokens);
  target.inputTokens += nonNegative(source.inputTokens);
  target.outputTokens += nonNegative(source.outputTokens);
  target.cacheReadTokens += nonNegative(source.cacheReadTokens);
  target.cacheWriteTokens += nonNegative(source.cacheWriteTokens);
  target.calls += nonNegative(source.calls);
  return target;
}

export function localDayKey(ms) {
  const date = new Date(ms);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function isDayKey(value) {
  if (typeof value !== 'string' || !DAY_KEY.test(value)) return false;
  const ms = new Date(`${value}T12:00:00`).getTime();
  return Number.isFinite(ms) && localDayKey(ms) === value;
}

export function resolveDshHome(env = process.env, home = homedir()) {
  const configured = env && typeof env.DSH_HOME === 'string' ? env.DSH_HOME.trim() : '';
  if (configured === '') return join(home, '.dsh');
  let expanded = configured;
  if (expanded === '~') expanded = home;
  else if (expanded.startsWith('~/') || expanded.startsWith('~\\')) expanded = join(home, expanded.slice(2));
  return isAbsolute(expanded) ? expanded : resolve(process.cwd(), expanded);
}

function safeLabel(value) {
  const label = typeof value === 'string' ? value.trim() : '';
  return label !== '' && !UNSAFE_KEYS.has(label) ? label : 'unknown';
}

function addModel(map, provider, model, totals) {
  const key = `${provider}\u0000${model}`;
  let row = map.get(key);
  if (!row) {
    row = { provider, model, totals: emptyTotals() };
    map.set(key, row);
  }
  addTotals(row.totals, totals);
}

function modelRows(map) {
  return [...map.values()]
    .filter((row) => row.totals.totalTokens > 0 || row.totals.calls > 0)
    .sort((a, b) => b.totals.totalTokens - a.totals.totalTokens || b.totals.calls - a.totals.calls || a.model.localeCompare(b.model));
}

function shiftDayKey(dayKey, delta) {
  const [year, month, day] = dayKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + delta);
  return localDayKey(date.getTime());
}

// Calendar boundaries for the ranges offered by the UI. Every range ends today;
// "week" starts on Monday and "last30" counts today as one of its 30 days.
function rangeBounds(todayKey) {
  const weekday = (new Date(`${todayKey}T12:00:00`).getDay() + 6) % 7;
  const yesterdayKey = shiftDayKey(todayKey, -1);
  return {
    today: [todayKey, todayKey],
    yesterday: [yesterdayKey, yesterdayKey],
    week: [shiftDayKey(todayKey, -weekday), todayKey],
    month: [`${todayKey.slice(0, 8)}01`, todayKey],
    last30: [shiftDayKey(todayKey, -(TREND_DAYS - 1)), todayKey],
  };
}

function accumulateDays(entries) {
  const totals = emptyTotals();
  const models = new Map();
  for (const entry of entries) {
    addTotals(totals, entry.totals);
    for (const row of entry.models) addModel(models, row.provider, row.model, row.totals);
  }
  return { totals, models: modelRows(models), activeDays: entries.length };
}

function summarize(days, now, source, extra = {}) {
  const todayKey = localDayKey(now);
  const entries = [];
  for (const dayKey of [...days.keys()].sort()) {
    if (!isDayKey(dayKey)) continue;
    const totals = emptyTotals();
    const models = new Map();
    for (const row of days.get(dayKey).values()) {
      if (row.totals.totalTokens <= 0 && row.totals.calls <= 0) continue;
      addTotals(totals, row.totals);
      addModel(models, row.provider, row.model, row.totals);
    }
    if (totals.totalTokens <= 0 && totals.calls <= 0) continue;
    entries.push({ day: dayKey, totals, models: modelRows(models) });
  }
  const activeDays = entries.map((entry) => entry.day);
  const bounds = rangeBounds(todayKey);
  const ranges = {};
  for (const key of RANGE_KEYS) {
    if (key === 'allTime') {
      ranges[key] = {
        ...accumulateDays(entries),
        from: activeDays[0] || null,
        to: activeDays[activeDays.length - 1] || null,
      };
      continue;
    }
    const [from, to] = bounds[key];
    ranges[key] = {
      ...accumulateDays(entries.filter((entry) => entry.day >= from && entry.day <= to)),
      from,
      to,
    };
  }
  const byDay = new Map(entries.map((entry) => [entry.day, entry]));
  const trend = [];
  for (let offset = -(TREND_DAYS - 1); offset <= 0; offset += 1) {
    const date = shiftDayKey(todayKey, offset);
    const entry = byDay.get(date);
    trend.push({
      date,
      totals: entry ? { ...entry.totals } : emptyTotals(),
      models: entry ? entry.models : [],
    });
  }
  const today = ranges.today.totals;
  const allTime = ranges.allTime.totals;
  return {
    generatedAt: now,
    todayKey,
    source,
    today,
    allTime,
    ranges,
    trend,
    coverage: {
      from: activeDays[0] || null,
      to: activeDays[activeDays.length - 1] || null,
      activeDays: activeDays.length,
    },
    models: {
      today: ranges.today.models,
      allTime: ranges.allTime.models,
    },
    ...extra,
  };
}

function parseLedgerDays(rawDays) {
  const days = new Map();
  if (!rawDays || typeof rawDays !== 'object' || Array.isArray(rawDays)) return days;
  for (const [dayKey, providers] of Object.entries(rawDays)) {
    if (!isDayKey(dayKey) || !providers || typeof providers !== 'object' || Array.isArray(providers)) continue;
    const models = new Map();
    for (const [provider, modelBuckets] of Object.entries(providers)) {
      if (UNSAFE_KEYS.has(provider) || !modelBuckets || typeof modelBuckets !== 'object' || Array.isArray(modelBuckets)) continue;
      for (const [model, bucket] of Object.entries(modelBuckets)) {
        if (UNSAFE_KEYS.has(model)) continue;
        const totals = normalizeTotals(bucket);
        if (totals.totalTokens <= 0 && totals.calls <= 0) continue;
        const key = `${provider}\u0000${model}`;
        if (!models.has(key)) models.set(key, { provider, model, totals });
        else addTotals(models.get(key).totals, totals);
      }
    }
    if (models.size > 0) days.set(dayKey, models);
  }
  return days;
}

function parseLedgerDocument(raw, file) {
  let document;
  try {
    document = JSON.parse(raw);
  } catch (error) {
    throw new Error(`usage ledger is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!document || typeof document !== 'object' || Array.isArray(document)) return null;
  if (document.format !== undefined && document.format !== LEDGER_FORMAT) return null;
  if (document.format === LEDGER_FORMAT && document.version !== 2) return null;
  return document;
}

async function readLedgerFile(file) {
  let raw;
  try {
    raw = await readFile(file, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') return null;
    throw error;
  }
  const document = parseLedgerDocument(raw, file);
  if (!document) return null;
  const days = parseLedgerDays(document.days);
  if (document.format !== LEDGER_FORMAT && days.size === 0) return null;
  if (document.format === LEDGER_FORMAT && (!document.meta || typeof document.meta !== 'object' || Array.isArray(document.meta))) return null;
  let fileStats;
  try {
    fileStats = await stat(file);
  } catch {
    // A readable snapshot is still usable if its timestamps cannot be read.
  }
  return { document, days, mtimeMs: fileStats ? fileStats.mtimeMs : 0 };
}

/**
 * Read a v1 usage-ledger snapshot (the format used by dsh-usage and by this
 * plugin's migrated baseline). The file is only read, never modified.
 */
export async function loadLedgerSnapshot(file, now = Date.now()) {
  const ledger = await readLedgerFile(file);
  if (!ledger || ledger.days.size === 0) return null;
  const updatedAt = ledger.document.format === LEDGER_FORMAT
    ? (typeof ledger.document.persistedAt === 'string' ? ledger.document.persistedAt : new Date(ledger.mtimeMs).toISOString())
    : new Date(ledger.mtimeMs).toISOString();
  return summarize(ledger.days, now, 'usage-ledger', { ledgerUpdatedAt: updatedAt });
}

function eventRoute(provider, model) {
  return { provider: safeLabel(provider), model: safeLabel(model) };
}

function parseSessionEvents(text, fallbackSessionId = 'session') {
  const events = [];
  let route = null;
  let sessionId = safeLabel(fallbackSessionId);
  let anonymous = 0;
  for (const line of text.split(/\r?\n/)) {
    if (line === '') continue;
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      continue;
    }
    if (!event || typeof event !== 'object') continue;
    if (event.type === 'session' && typeof event.id === 'string' && event.id.trim() !== '') {
      sessionId = safeLabel(event.id);
    } else if (event.type === 'request/header') {
      const config = event.data && event.data.header && event.data.header.config;
      if (config && typeof config.provider === 'string' && config.provider.trim() !== '') {
        route = eventRoute(config.provider, config.model);
      }
    } else if (event.type === 'request/context') {
      const data = event.data || {};
      if (typeof data.provider === 'string' && data.provider.trim() !== '') {
        route = eventRoute(data.provider, data.model);
      }
    } else if (event.type === 'assistant/message') {
      const usage = event.data && event.data.usage;
      if (!usage || typeof usage !== 'object') continue;
      const totals = normalizeTotals({ ...usage, calls: 1 });
      if (totals.totalTokens <= 0 && totals.calls <= 0) continue;
      const rawTime = Number(event.time);
      const at = Number.isFinite(rawTime) && rawTime > 0 ? rawTime : Date.now();
      const activeRoute = route || { provider: 'unknown', model: 'unknown' };
      const rawSeq = Number(event.seq);
      const id = Number.isFinite(rawSeq)
        ? `${sessionId}:seq:${rawSeq}`
        : `${sessionId}:at:${at}:turn:${event.data && event.data.turn}:step:${event.data && event.data.step}:n:${anonymous++}`;
      events.push({ id, sessionId, at, provider: activeRoute.provider, model: activeRoute.model, totals });
    }
  }
  return events;
}

/** Parse usage events from one native session log. */
export function parseSessionLog(text) {
  return parseSessionEvents(text).map((event) => ({
    at: event.at, provider: event.provider, model: event.model, totals: event.totals,
  }));
}

async function listSessionFiles(root) {
  const files = [];
  async function walk(directory) {
    let entries;
    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
      if (error && error.code === 'ENOENT') return;
      return;
    }
    for (const entry of entries) {
      const file = join(directory, entry.name);
      if (entry.isDirectory()) await walk(file);
      else if (entry.isFile() && SESSION_FILE.test(entry.name)) files.push(file);
    }
  }
  await walk(root);
  return files;
}

function decodeSessionFile(buffer, file) {
  if (file.toLowerCase().endsWith('.zstd')) {
    if (typeof zlib.zstdDecompressSync !== 'function') throw new Error('zstd decoding is unavailable in this Node runtime');
    return zlib.zstdDecompressSync(buffer).toString('utf8');
  }
  return buffer.toString('utf8');
}

function sessionFolderId(file) {
  const parts = file.split(/[\\/]/);
  const directory = parts.length >= 2 ? parts[parts.length - 2] : '';
  return directory || 'session';
}

function daysFromEvents(events) {
  const days = new Map();
  for (const event of events) {
    const dayKey = localDayKey(event.at);
    let models = days.get(dayKey);
    if (!models) {
      models = new Map();
      days.set(dayKey, models);
    }
    const key = `${event.provider}\u0000${event.model}`;
    let row = models.get(key);
    if (!row) {
      row = { provider: event.provider, model: event.model, totals: emptyTotals() };
      models.set(key, row);
    }
    addTotals(row.totals, event.totals);
  }
  return days;
}

/**
 * Native session logs remain useful as immutable event history: they seed a
 * new plugin ledger and recover events that happened while DSH was not running.
 * Parses are cached by size and mtime.
 */
export class SessionLogScanner {
  constructor() {
    this.cache = new Map();
    this.lastUnreadableFiles = 0;
  }

  async collect({ dshHome, now = Date.now() } = {}) {
    const root = join(dshHome || resolveDshHome(), 'sessions');
    const files = await listSessionFiles(root);
    const seen = new Set(files);
    let unreadable = 0;
    for (const file of files) {
      let info;
      try {
        info = await stat(file);
      } catch {
        unreadable += 1;
        continue;
      }
      const signature = `${info.size}:${Math.trunc(info.mtimeMs)}`;
      const cached = this.cache.get(file);
      if (cached && cached.signature === signature) continue;
      try {
        const buffer = await readFile(file);
        const text = decodeSessionFile(buffer, file);
        this.cache.set(file, { signature, events: parseSessionEvents(text, sessionFolderId(file)) });
      } catch {
        unreadable += 1;
        // Keep the previous complete parse for a file that is mid-write.
        if (!cached) this.cache.delete(file);
      }
    }
    for (const file of [...this.cache.keys()]) {
      if (!seen.has(file)) this.cache.delete(file);
    }
    this.lastUnreadableFiles = unreadable;
    return { events: [...this.cache.values()].flatMap((entry) => entry.events), unreadableFiles: unreadable, scannedAt: now };
  }

  async scan({ dshHome, now = Date.now() } = {}) {
    const scanned = await this.collect({ dshHome, now });
    return summarize(daysFromEvents(scanned.events), now, 'session-logs', { unreadableFiles: scanned.unreadableFiles });
  }
}

function serializeDays(days) {
  const rawDays = {};
  for (const dayKey of [...days.keys()].sort()) {
    if (!isDayKey(dayKey)) continue;
    const providers = {};
    for (const row of days.get(dayKey).values()) {
      if (row.totals.totalTokens <= 0 && row.totals.calls <= 0) continue;
      let models = providers[row.provider];
      if (!models) models = providers[row.provider] = {};
      models[row.model] = {
        inputTokens: row.totals.inputTokens,
        outputTokens: row.totals.outputTokens,
        cacheReadTokens: row.totals.cacheReadTokens,
        cacheWriteTokens: row.totals.cacheWriteTokens,
        calls: row.totals.calls,
      };
    }
    if (Object.keys(providers).length > 0) rawDays[dayKey] = providers;
  }
  return rawDays;
}

function sessionIdOf(session) {
  if (!session || typeof session !== 'object') return '';
  for (const key of ['id', 'sessionId']) {
    if (typeof session[key] === 'string' && session[key].trim() !== '') return safeLabel(session[key]);
  }
  return '';
}

export function ownLedgerFile(dshHome) {
  return join(dshHome, LEDGER_DIRECTORY, LEDGER_FILENAME);
}

export function legacyLedgerFile(dshHome) {
  return join(dshHome, 'dsh-usage', LEDGER_FILENAME);
}

/**
 * Plugin-owned, self-updating token ledger.
 *
 * The old dsh-usage ledger (if present) is imported once as a historical
 * baseline. Native logs after that baseline's mtime, and every live usage event
 * received by this plugin, are then folded in exactly once by event identity.
 * The plugin never writes to dsh-usage's directory and does not require that
 * plugin to remain installed.
 */
export class UsageLedger {
  constructor({ dshHome = resolveDshHome(), now = Date.now, scanner = new SessionLogScanner(), file, legacyFile, debounceMs = 350 } = {}) {
    this.dshHome = dshHome;
    this.now = now;
    this.scanner = scanner;
    this.file = file || ownLedgerFile(dshHome);
    this.legacyFile = legacyFile || legacyLedgerFile(dshHome);
    this.debounceMs = debounceMs;
    this.days = new Map();
    this.seen = new Set();
    this.meta = {};
    this.routes = new WeakMap();
    this.routesById = new Map();
    this.ready = null;
    this.writeChain = Promise.resolve();
    this.timer = null;
    this.dirty = false;
    this.closed = false;
    this.lastPersistedAt = null;
    this.fallbackReason = null;
  }

  init() {
    if (!this.ready) this.ready = this.load();
    return this.ready;
  }

  async readOwn() {
    let raw;
    try {
      raw = await readFile(this.file, 'utf8');
    } catch (error) {
      if (error && error.code === 'ENOENT') return null;
      throw error;
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return null;
    }
    if (!parsed || typeof parsed !== 'object' || parsed.format !== LEDGER_FORMAT || parsed.version !== 2) return null;
    if (!parsed.meta || typeof parsed.meta !== 'object' || Array.isArray(parsed.meta)) return null;
    if (!parsed.meta.origin) return null;
    return {
      days: parseLedgerDays(parsed.days),
      seen: new Set(Array.isArray(parsed.seen) ? parsed.seen.filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 256) : []),
      meta: { ...parsed.meta },
      persistedAt: typeof parsed.persistedAt === 'string' ? parsed.persistedAt : null,
    };
  }

  async load() {
    const now = this.now();
    let own = null;
    try {
      own = await this.readOwn();
    } catch {
      own = null;
    }
    if (own) {
      this.days = own.days;
      this.seen = own.seen;
      this.meta = own.meta;
      this.lastPersistedAt = own.persistedAt;
    } else {
      this.days = new Map();
      this.seen = new Set();
      let legacy = null;
      try {
        legacy = await readLedgerFile(this.legacyFile);
      } catch (error) {
        this.fallbackReason = error instanceof Error ? error.message : String(error);
      }
      if (legacy && legacy.document.format === undefined && legacy.days.size > 0) {
        this.days = legacy.days;
        this.meta = {
          origin: 'legacy-ledger',
          cutoffMs: Math.trunc(legacy.mtimeMs),
          legacyUpdatedAt: new Date(legacy.mtimeMs).toISOString(),
          migratedAt: new Date(now).toISOString(),
        };
      } else {
        this.meta = {
          origin: 'session-logs',
          cutoffMs: 0,
          migratedAt: new Date(now).toISOString(),
        };
      }
    }
    const added = await this.backfill();
    if (!own || added > 0) {
      this.dirty = true;
      await this.persistNow();
    }
  }

  async backfill() {
    let scanned;
    try {
      scanned = await this.scanner.collect({ dshHome: this.dshHome, now: this.now() });
    } catch {
      return 0;
    }
    // The live event stream does not replay an earlier request/header after a
    // plugin reload. Learn the latest provider/model of each existing session
    // from its native log so subsequent live responses keep their attribution.
    for (const event of scanned.events) {
      if (event.sessionId && (event.provider !== 'unknown' || event.model !== 'unknown')) {
        this.routesById.set(event.sessionId, { provider: event.provider, model: event.model });
      }
    }
    const cutoff = Number.isFinite(this.meta.cutoffMs) ? this.meta.cutoffMs : 0;
    let added = 0;
    for (const event of scanned.events) {
      if (!(event.at > cutoff)) continue;
      if (this.seen.has(event.id)) continue;
      this.addEvent(event.id, event.at, event.provider, event.model, event.totals);
      added += 1;
    }
    return added;
  }

  addEvent(id, at, provider, model, totals) {
    const dayKey = localDayKey(at);
    let models = this.days.get(dayKey);
    if (!models) {
      models = new Map();
      this.days.set(dayKey, models);
    }
    const providerName = safeLabel(provider);
    const modelName = safeLabel(model);
    const key = `${providerName}\u0000${modelName}`;
    let row = models.get(key);
    if (!row) {
      row = { provider: providerName, model: modelName, totals: emptyTotals() };
      models.set(key, row);
    }
    addTotals(row.totals, totals);
    if (typeof id === 'string' && id !== '') this.seen.add(id);
    this.dirty = true;
  }

  serialize() {
    return JSON.stringify({
      version: 2,
      format: LEDGER_FORMAT,
      days: serializeDays(this.days),
      seen: [...this.seen].sort(),
      meta: this.meta,
      persistedAt: new Date(this.now()).toISOString(),
    });
  }

  async persistNow() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    const write = async () => {
      this.dirty = false;
      try {
        const payload = this.serialize();
        await mkdir(dirname(this.file), { recursive: true });
        const temporary = `${this.file}.${process.pid}.tmp`;
        await writeFile(temporary, payload, 'utf8');
        await rename(temporary, this.file);
        this.lastPersistedAt = new Date(this.now()).toISOString();
      } catch (error) {
        this.dirty = true;
        throw error;
      }
    };
    const next = this.writeChain.catch(() => {}).then(write);
    this.writeChain = next.catch(() => {});
    return next;
  }

  schedulePersist() {
    if (this.closed || this.timer) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.persistNow().catch(() => {});
    }, this.debounceMs);
    if (this.timer && typeof this.timer.unref === 'function') this.timer.unref();
  }

  async flush() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    await this.writeChain.catch(() => {});
    if (this.dirty) await this.persistNow();
  }

  async close() {
    this.closed = true;
    await this.flush();
  }

  /** Feed one live Session event. Route events update synchronously. */
  observe(session, event) {
    if (!event || typeof event !== 'object') return Promise.resolve(false);
    if (event.type === 'request/header') {
      const config = event.data && event.data.header && event.data.header.config;
      if (config && typeof config.provider === 'string' && config.provider.trim() !== '') {
        this.rememberRoute(session, eventRoute(config.provider, config.model));
      }
      return Promise.resolve(false);
    }
    if (event.type === 'request/context') {
      const data = event.data || {};
      if (typeof data.provider === 'string' && data.provider.trim() !== '') {
        this.rememberRoute(session, eventRoute(data.provider, data.model));
      }
      return Promise.resolve(false);
    }
    if (event.type !== 'assistant/message') return Promise.resolve(false);
    return this.recordAssistant(session, event);
  }

  rememberRoute(session, route) {
    if (session && typeof session === 'object') {
      this.routes.set(session, route);
      const id = sessionIdOf(session);
      if (id) this.routesById.set(id, route);
    }
  }

  async recordAssistant(session, event) {
    await this.init();
    const data = event.data && typeof event.data === 'object' ? event.data : {};
    const usage = data.usage;
    if (!usage || typeof usage !== 'object') return false;
    const totals = normalizeTotals({ ...usage, calls: 1 });
    if (totals.totalTokens <= 0) return false;
    const rawTime = Number(event.time);
    const at = Number.isFinite(rawTime) && rawTime > 0 ? rawTime : this.now();
    const cutoff = Number.isFinite(this.meta.cutoffMs) ? this.meta.cutoffMs : 0;
    if (at <= cutoff) return false;
    const sessionId = sessionIdOf(session);
    const rawSeq = Number(event.seq);
    let id;
    if (sessionId && Number.isFinite(rawSeq)) id = `${sessionId}:seq:${rawSeq}`;
    else if (data.message && typeof data.message.id === 'string') id = `message:${data.message.id}`;
    else id = `${sessionId || 'session'}:at:${at}:turn:${data.turn}:step:${data.step}`;
    if (this.seen.has(id)) return false;
    const fallback = data.provider && typeof data.provider === 'string'
      ? { provider: data.provider, model: data.model }
      : { provider: 'unknown', model: 'unknown' };
    const route = this.routes.get(session) || this.routesById.get(sessionId) || fallback;
    this.addEvent(id, at, route.provider, route.model, totals);
    this.schedulePersist();
    return true;
  }

  async snapshot(now = this.now()) {
    await this.init();
    return summarize(this.days, now, 'usage-ledger', {
      ledgerUpdatedAt: this.lastPersistedAt,
      ledgerOrigin: this.meta && this.meta.origin ? this.meta.origin : 'session-logs',
      liveTracking: true,
      ...(this.fallbackReason ? { fallbackReason: this.fallbackReason } : {}),
    });
  }
}

/**
 * One-shot helper used by tooling and tests. The running plugin holds a single
 * UsageLedger instance and passes it to its RPC handler instead.
 */
export async function readTokenUsage(options = {}) {
  const now = Number.isFinite(options.now) ? options.now : Date.now();
  const ledger = options.ledger || new UsageLedger({
    dshHome: options.dshHome,
    scanner: options.scanner,
    file: options.file,
    legacyFile: options.legacyFile,
    debounceMs: options.debounceMs,
    now: () => now,
  });
  const snapshot = await ledger.snapshot(now);
  if (!options.ledger && typeof ledger.close === 'function') await ledger.close();
  return snapshot;
}
