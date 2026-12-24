window.__ModuleLoader__.load({
  id: 'dsh-token-usage-view',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'tokenUsageView';
    const REFRESH_MS = 5000;

    const dictionaries = {
      zh: {
        'view.label': '用量',
        'dock.label': 'Token 用量',
        'dock.today': '今日',
        'dock.total': '累计',
        'dock.open': '查看用量详情',
        'dock.aria': 'Token 用量：今日 {today}，累计 {total}。点击查看详情',
        'dock.loading': '读取中…',
        'dock.unavailable': '暂不可用',
        'close': '关闭用量详情',
        'kicker': '用量概览',
        'title': 'Token 用量',
        'subtitle': '多区间用量、30 天趋势与构成，一屏看清。',
        'region': 'Token 用量面板',
        'refresh': '刷新用量',
        'retry': '重试',
        'status.loading': '读取中…',
        'status.live': '实时数据',
        'status.stale': '连接中断',
        'status.unavailable': '暂不可用',
        'today.title': '今日消耗',
        'total.title': '累计消耗',
        'hero.tokens': '{value} tokens',
        'hero.share': '占累计用量',
        'hero.since': '自 {date}',
        'hero.noRange': '暂无记录',
        'hero.region': 'Token 用量与平均消耗',
        'total.window': '统计窗口',
        'unit.call': '次调用',
        'unit.calls': '次调用',
        'unit.model': '个模型',
        'unit.models': '个模型',
        'unit.activeDay': '个活跃日',
        'unit.activeDays': '个活跃日',
        'detail.heading': '用量拆解',
        'detail.subheading': '所选区间的 Token 构成与模型分布',
        'scope.label': '统计范围',
        'scope.today': '今日',
        'scope.total': '累计',
        'composition.title': '用量构成',
        'composition.total': '合计 {value}',
        'comp.input': '输入',
        'comp.output': '输出',
        'comp.cacheRead': '缓存读取',
        'comp.cacheWrite': '缓存写入',
        'insight.title': '主要来源',
        'insight.value': '{label} · {percent}',
        'models.title': '模型分布',
        'models.more': '其余 {count} {models} · {percent}',
        'empty.today.title': '今天还没有用量记录',
        'empty.today.hint': '发起一次对话后，Token 消耗会自动统计。你也可以切换到「累计」查看历史用量。',
        'empty.total.title': '还没有累计用量',
        'empty.total.hint': '发起一次对话后，这里会开始记录 Token 消耗。',
        'loading.label': '正在读取用量数据',
        'error.title': '暂时无法读取用量数据',
        'error.body': '请稍后重试，或检查与 DSH 主机的连接。',
        'stale.message': '刷新失败，当前显示 {time} 的上次数据。',
        'footer.method': '统计口径：模型上报的 Token 用量。总消耗 = 输入 + 输出 + 缓存读取 + 缓存写入；各分项仅计入一次。',
        'footer.source': '数据来源：{source}',
        'source.ledger': '本机用量账本',
        'source.logs': 'DSH 会话日志',
        'footer.coverage': '覆盖 {from} 至 {to} · {days} {dayWord}',
        'footer.coverageEmpty': '尚无用量记录',
        'footer.updated': '更新于 {time} · 每 {seconds} 秒刷新',
        'range.label': '时间区间',
        'range.today': '今日',
        'range.yesterday': '昨日',
        'range.week': '本周',
        'range.month': '本月',
        'range.last30': '近 30 天',
        'range.allTime': '累计',
        'rangeTitle.yesterday': '昨日消耗',
        'rangeTitle.week': '本周消耗',
        'rangeTitle.month': '本月消耗',
        'rangeTitle.last30': '近 30 天消耗',
        'day.title': '当日消耗',
        'empty.day.title': '这一天没有用量记录',
        'empty.day.hint': '点击其他柱子，或切换上方时间范围查看用量。',
        'empty.range.title': '这个区间还没有用量记录',
        'empty.range.hint': '切换其他时间范围，或在趋势图中选择有记录的日期。',
        'avg.title': '平均消耗',
        'avg.perCall': '每次调用平均',
        'avg.perCallHint': '总消耗 ÷ 调用次数',
        'avg.perActiveDay': '每活跃日平均',
        'avg.perActiveDayHint': '总消耗 ÷ 活跃天数',
        'avg.unit': 'tokens',
        'trend.title': '近 30 天趋势',
        'trend.hint': '点击柱子查看当日构成与模型分布，再次点击取消。',
        'trend.total': '合计 {value}',
        'trend.chartAria': '近 30 天每日 Token 用量',
        'trend.barAria': '{date}：{value} tokens。点击查看当日详情',
        'trend.empty': '近 30 天暂无用量记录',
        'pace.vsYesterday': '今日 vs 昨日全天',
        'pace.vsYesterdayDetail': '今日 {today} · 昨日 {yesterday}',
        'pace.vsAvg7': '今日 vs 近 7 天日均',
        'pace.vsAvg7Detail': '近 7 天日均 {avg}（含今日）',
        'pace.note': '今日尚未结束，比较仅供参考；近 7 天含今日，缺失日按 0 计。',
        'cache.title': '缓存命中率',
        'cache.formula': '缓存读取 ÷（输入 + 缓存读取）',
        'models.sortLabel': '模型排序方式',
        'models.sortTokens': '按 Token',
        'models.sortCalls': '按调用数',
        'models.expand': '展开全部',
        'models.collapse': '收起列表',
        'models.showDetail': '查看 {model} 的 Token 构成',
        'models.hideDetail': '收起 {model} 的 Token 构成',
        'detail.scope': '当前范围：{scope}',
      },
      en: {
        'view.label': 'Usage',
        'dock.label': 'Token usage',
        'dock.today': 'Today',
        'dock.total': 'Total',
        'dock.open': 'View usage details',
        'dock.aria': 'Token usage: {today} today, {total} all time. Open details.',
        'dock.loading': 'Loading…',
        'dock.unavailable': 'Unavailable',
        'close': 'Close usage details',
        'kicker': 'Usage overview',
        'title': 'Token usage',
        'subtitle': 'Ranges, a 30-day trend, and composition at a glance.',
        'region': 'Token usage dashboard',
        'refresh': 'Refresh usage',
        'retry': 'Retry',
        'status.loading': 'Loading…',
        'status.live': 'Live data',
        'status.stale': 'Offline',
        'status.unavailable': 'Unavailable',
        'today.title': 'Consumed today',
        'total.title': 'All-time total',
        'hero.tokens': '{value} tokens',
        'hero.share': 'Of cumulative usage',
        'hero.since': 'Since {date}',
        'hero.noRange': 'No data yet',
        'hero.region': 'Token usage and averages',
        'total.window': 'Coverage',
        'unit.call': 'call',
        'unit.calls': 'calls',
        'unit.model': 'model',
        'unit.models': 'models',
        'unit.activeDay': 'active day',
        'unit.activeDays': 'active days',
        'detail.heading': 'Usage breakdown',
        'detail.subheading': 'Token composition and model distribution for the selected range',
        'scope.label': 'Usage scope',
        'scope.today': 'Today',
        'scope.total': 'All time',
        'composition.title': 'Token composition',
        'composition.total': 'Total {value}',
        'comp.input': 'Input',
        'comp.output': 'Output',
        'comp.cacheRead': 'Cache read',
        'comp.cacheWrite': 'Cache write',
        'insight.title': 'Top contributor',
        'insight.value': '{label} · {percent}',
        'models.title': 'Model distribution',
        'models.more': '{count} more {models} · {percent}',
        'empty.today.title': 'No usage today yet',
        'empty.today.hint': 'Start a conversation and its token usage will appear here. Switch to All time to review earlier usage.',
        'empty.total.title': 'No cumulative usage yet',
        'empty.total.hint': 'Start a conversation and your token usage will begin accumulating here.',
        'loading.label': 'Loading usage data',
        'error.title': 'Unable to load usage data',
        'error.body': 'Try again in a moment, or check the connection to the DSH host.',
        'stale.message': 'Refresh failed. Showing the last data from {time}.',
        'footer.method': 'Method: provider-reported usage. Total = input + output + cache read + cache write; each bucket is counted once.',
        'footer.source': 'Source: {source}',
        'source.ledger': 'local usage ledger',
        'source.logs': 'DSH session logs',
        'footer.coverage': 'Coverage {from} – {to} · {days} {dayWord}',
        'footer.coverageEmpty': 'No usage recorded yet',
        'footer.updated': 'Updated {time} · every {seconds}s',
        'range.label': 'Time range',
        'range.today': 'Today',
        'range.yesterday': 'Yesterday',
        'range.week': 'This week',
        'range.month': 'This month',
        'range.last30': 'Last 30 days',
        'range.allTime': 'All time',
        'rangeTitle.yesterday': 'Consumed yesterday',
        'rangeTitle.week': 'Consumed this week',
        'rangeTitle.month': 'Consumed this month',
        'rangeTitle.last30': 'Consumed in the last 30 days',
        'day.title': 'Consumed on that day',
        'empty.day.title': 'No usage on this day',
        'empty.day.hint': 'Select another bar, or switch the time range above to see usage.',
        'empty.range.title': 'No usage in this range yet',
        'empty.range.hint': 'Switch to another time range, or select a day with usage in the trend chart.',
        'avg.title': 'Averages',
        'avg.perCall': 'Average per call',
        'avg.perCallHint': 'Total tokens ÷ calls',
        'avg.perActiveDay': 'Average per active day',
        'avg.perActiveDayHint': 'Total tokens ÷ active days',
        'avg.unit': 'tokens',
        'trend.title': '30-day trend',
        'trend.hint': 'Select a bar to inspect that day; select it again to clear.',
        'trend.total': 'Total {value}',
        'trend.chartAria': 'Daily token usage over the last 30 days',
        'trend.barAria': '{date}: {value} tokens. Open that day.',
        'trend.empty': 'No usage in the last 30 days',
        'pace.vsYesterday': 'Today vs yesterday (full day)',
        'pace.vsYesterdayDetail': 'Today {today} · Yesterday {yesterday}',
        'pace.vsAvg7': 'Today vs 7-day daily average',
        'pace.vsAvg7Detail': '7-day average {avg} (including today)',
        'pace.note': "Today isn't over yet, so these comparisons are for reference only. The 7-day average includes today and counts missing days as zero.",
        'cache.title': 'Cache hit rate',
        'cache.formula': 'Cache read ÷ (input + cache read)',
        'models.sortLabel': 'Sort models by',
        'models.sortTokens': 'By tokens',
        'models.sortCalls': 'By calls',
        'models.expand': 'Show all',
        'models.collapse': 'Collapse list',
        'models.showDetail': 'Show token composition for {model}',
        'models.hideDetail': 'Hide token composition for {model}',
        'detail.scope': 'Current scope: {scope}',
      },
    };

    const COMPONENTS = [
      { key: 'inputTokens', labelKey: 'comp.input', tint: 'tuv-tint-1' },
      { key: 'outputTokens', labelKey: 'comp.output', tint: 'tuv-tint-2' },
      { key: 'cacheReadTokens', labelKey: 'comp.cacheRead', tint: 'tuv-tint-3' },
      { key: 'cacheWriteTokens', labelKey: 'comp.cacheWrite', tint: 'tuv-tint-4' },
    ];
    const RANGES = [
      { key: 'today', labelKey: 'range.today', titleKey: 'today.title', icon: 'sun' },
      { key: 'yesterday', labelKey: 'range.yesterday', titleKey: 'rangeTitle.yesterday', icon: 'calendar' },
      { key: 'week', labelKey: 'range.week', titleKey: 'rangeTitle.week', icon: 'calendar' },
      { key: 'month', labelKey: 'range.month', titleKey: 'rangeTitle.month', icon: 'calendar' },
      { key: 'last30', labelKey: 'range.last30', titleKey: 'rangeTitle.last30', icon: 'calendar' },
      { key: 'allTime', labelKey: 'range.allTime', titleKey: 'total.title', icon: 'layers' },
    ];
    const RANGE_KEYS = RANGES.map((range) => range.key);
    const MODEL_PREVIEW = 5;

    const css = `
      .tuv-overlay { position:fixed; inset:0; z-index:1200; display:flex; align-items:center; justify-content:center; padding:clamp(10px,3vw,32px); background:color-mix(in srgb, var(--dsw-alias-bg-base) 68%, transparent); backdrop-filter:blur(4px); }
      .tuv-root { --tuv-accent:var(--dsw-alias-state-business-primary); --tuv-accent-text:var(--tuv-accent); box-sizing:border-box; position:relative; width:min(1080px, 100%); max-height:100%; min-height:0; overflow-y:auto; overscroll-behavior:contain; isolation:isolate; border:1px solid var(--dsw-alias-border-l2); border-radius:24px; background:var(--dsw-alias-bg-base); background:linear-gradient(155deg, color-mix(in srgb, var(--tuv-accent) 6%, var(--dsw-alias-bg-base)) 0%, var(--dsw-alias-bg-base) 42%); color:var(--dsw-alias-label-primary); box-shadow:0 24px 72px rgba(0,0,0,.24); font-family:inherit; font-size:13px; line-height:20px; text-align:left; outline:none; }
      .tuv-dock { --tuv-accent:var(--dsw-alias-state-business-primary); --tuv-accent-text:var(--tuv-accent); appearance:none; box-sizing:border-box; flex:1 1 180px; width:100%; min-width:0; margin:6px 0 4px; padding:10px 12px 11px; display:flex; flex-direction:column; gap:7px; border:1px solid var(--dsw-alias-border-l1); border-radius:14px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-primary); font:inherit; font-size:12px; line-height:17px; text-align:left; cursor:pointer; transition:background .15s ease, border-color .15s ease; isolation:isolate; }
      .tuv-dock:hover { background:var(--dsw-alias-interactive-bg-hover); border-color:var(--dsw-alias-border-l2); }
      .tuv-dock:focus-visible { outline:var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--tuv-accent)); outline-offset:2px; }
      .tuv-dock-head { display:flex; align-items:center; gap:6px; min-width:0; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:15px; font-weight:550; }
      .tuv-dock-mark { flex:none; display:inline-flex; color:var(--tuv-accent); }
      .tuv-dock-title { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .tuv-dock-open { flex:none; color:var(--dsw-alias-label-secondary); }
      .tuv-dock-values { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr); gap:10px; min-width:0; }
      .tuv-dock-col { display:flex; flex-direction:column; gap:1px; min-width:0; }
      .tuv-dock-col + .tuv-dock-col { padding-left:10px; border-left:1px solid var(--dsw-alias-border-l1); }
      .tuv-dock-key { color:var(--dsw-alias-label-secondary); font-size:10.5px; line-height:15px; font-weight:500; }
      .tuv-dock-val { display:flex; align-items:baseline; flex-wrap:wrap; gap:3px; min-width:0; color:var(--dsw-alias-label-primary); font-size:16px; line-height:21px; font-weight:650; letter-spacing:-.01em; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
      .tuv-dock-val--today { color:var(--tuv-accent-text); }
      .tuv-dock-unit { font-size:10.5px; line-height:15px; font-weight:550; letter-spacing:0; color:var(--dsw-alias-label-secondary); }
      .tuv-dock--loading .tuv-dock-val { opacity:.55; }
      .tuv-dock--rail { flex:none; width:40px; height:40px; padding:0; margin:4px 0; align-items:center; justify-content:center; border-radius:12px; }
      @supports (color: color-mix(in srgb, white, black)) { .tuv-root, .tuv-dock { --tuv-accent-text:color-mix(in srgb, var(--tuv-accent) 68%, var(--dsw-alias-label-primary)); } }
      .tuv-root *, .tuv-root *::before, .tuv-root *::after { box-sizing:border-box; }
      .tuv-shell { container-type:inline-size; container-name:tuv; width:100%; max-width:1000px; margin:0 auto; padding:clamp(22px,3vw,34px) clamp(16px,4vw,32px) 32px; }
      .tuv-head { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; }
      .tuv-heading { display:flex; align-items:center; gap:14px; min-width:0; }
      .tuv-mark { flex:none; width:48px; height:48px; border-radius:15px; display:grid; place-items:center; color:var(--tuv-accent); background:linear-gradient(140deg, color-mix(in srgb, var(--tuv-accent) 18%, var(--dsw-alias-bg-layer-1)), var(--dsw-alias-bg-layer-1)); border:1px solid color-mix(in srgb, var(--tuv-accent) 22%, var(--dsw-alias-border-l1)); }
      .tuv-mark svg { display:block; }
      .tuv-kicker { margin:0 0 3px; font-size:10.5px; font-weight:650; letter-spacing:.11em; text-transform:uppercase; color:var(--tuv-accent-text); line-height:14px; }
      .tuv-title { margin:0; font-size:26px; line-height:32px; font-weight:650; letter-spacing:-.02em; color:var(--dsw-alias-label-primary); }
      .tuv-subtitle { margin:9px 0 0; max-width:620px; color:var(--dsw-alias-label-secondary); font-size:13px; line-height:21px; }
      .tuv-head-actions { display:flex; align-items:center; gap:8px; flex:none; padding-top:5px; }
      .tuv-status { display:inline-flex; align-items:center; gap:7px; min-height:32px; padding:0 12px; border:1px solid var(--dsw-alias-border-l1); border-radius:999px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); color:var(--dsw-alias-label-secondary); font-size:12px; font-weight:500; line-height:16px; white-space:nowrap; }
      .tuv-status-dot { flex:none; width:6px; height:6px; border-radius:50%; background:var(--tuv-accent); }
      .tuv-status[data-tone="live"] .tuv-status-dot { box-shadow:0 0 0 3px color-mix(in srgb, var(--tuv-accent) 18%, transparent); }
      .tuv-status[data-tone="loading"] .tuv-status-dot { animation:tuv-pulse 1.3s ease-in-out infinite; }
      .tuv-status[data-tone="warn"] { color:var(--dsw-alias-state-warn-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-warn-primary) 30%, var(--dsw-alias-border-l1)); }
      .tuv-status[data-tone="warn"] .tuv-status-dot { background:var(--dsw-alias-state-warn-primary); box-shadow:none; }
      .tuv-status[data-tone="error"] { color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, var(--dsw-alias-border-l1)); }
      .tuv-status[data-tone="error"] .tuv-status-dot { background:var(--dsw-alias-state-error-primary); box-shadow:none; }
      .tuv-refresh { appearance:none; flex:none; width:34px; height:34px; padding:0; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--dsw-alias-border-l1); border-radius:50%; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-secondary); cursor:pointer; transition:background .15s ease, color .15s ease, border-color .15s ease; }
      .tuv-refresh:hover:not(:disabled) { background:var(--dsw-alias-interactive-bg-hover); color:var(--dsw-alias-label-primary); border-color:var(--dsw-alias-border-l2); }
      .tuv-refresh:disabled { cursor:default; opacity:.72; }
      .tuv-spin { animation:tuv-spin .9s linear infinite; }
      .tuv-refresh:focus-visible, .tuv-seg button:focus-visible, .tuv-retry:focus-visible, .tuv-linkbtn:focus-visible { outline:var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--tuv-accent)); outline-offset:2px; }

      .tuv-hero-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:16px; margin-top:20px; }
      .tuv-hero { position:relative; isolation:isolate; overflow:hidden; min-width:0; min-height:236px; display:flex; flex-direction:column; padding:20px 22px 18px; border:1px solid var(--dsw-alias-border-l1); border-radius:18px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-hero::after { content:""; position:absolute; z-index:-1; top:-92px; right:-66px; width:200px; height:200px; border-radius:50%; pointer-events:none; background:radial-gradient(circle, color-mix(in srgb, var(--tuv-accent) 14%, transparent) 0%, transparent 68%); opacity:.75; }
      .tuv-hero--today { border-color:color-mix(in srgb, var(--tuv-accent) 28%, var(--dsw-alias-border-l1)); background:linear-gradient(145deg, color-mix(in srgb, var(--tuv-accent) 11%, var(--dsw-alias-bg-layer-1)) 0%, var(--dsw-alias-bg-layer-1) 60%); }
      .tuv-hero--total { background:linear-gradient(145deg, var(--dsw-alias-bg-layer-2), var(--dsw-alias-bg-layer-1) 72%); }
      .tuv-hero--total::after { opacity:.42; }
      .tuv-hero-top { display:flex; align-items:center; justify-content:space-between; gap:12px; }
      .tuv-hero-title { display:flex; align-items:center; gap:8px; min-width:0; margin:0; font-size:13px; font-weight:600; line-height:20px; color:var(--dsw-alias-label-primary); }
      .tuv-hero-ico { flex:none; width:24px; height:24px; display:inline-flex; align-items:center; justify-content:center; border-radius:8px; color:var(--tuv-accent); background:color-mix(in srgb, var(--tuv-accent) 11%, transparent); }
      .tuv-hero--total .tuv-hero-ico { color:var(--dsw-alias-label-secondary); background:var(--dsw-alias-bg-layer-3); }
      .tuv-chip { flex:none; display:inline-flex; align-items:center; min-height:24px; padding:0 9px; border:1px solid var(--dsw-alias-border-l1); border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-3) 82%, transparent); color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; white-space:nowrap; font-variant-numeric:tabular-nums; }
      .tuv-amount { display:flex; align-items:baseline; flex-wrap:wrap; gap:7px; min-width:0; margin-top:16px; max-width:100%; }
      .tuv-amount-num { font-size:42px; line-height:1.08; font-weight:680; letter-spacing:-.035em; font-variant-numeric:tabular-nums; color:var(--dsw-alias-label-primary); overflow-wrap:anywhere; max-width:100%; }
      .tuv-hero--today .tuv-amount-num { color:var(--tuv-accent); }
      .tuv-amount-unit { font-size:15px; line-height:1; font-weight:600; color:var(--dsw-alias-label-secondary); letter-spacing:0; }
      .tuv-hero-exact { margin-top:6px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
      .tuv-hero-stats { display:flex; align-items:center; flex-wrap:wrap; gap:4px 10px; margin-top:13px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; font-variant-numeric:tabular-nums; }
      .tuv-stat { white-space:nowrap; }
      .tuv-stat strong { color:var(--dsw-alias-label-primary); font-weight:600; }
      .tuv-stat-sep { flex:none; width:3px; height:3px; border-radius:50%; background:var(--dsw-alias-label-tertiary); opacity:.72; }
      .tuv-hero-bottom { margin-top:auto; padding-top:16px; }
      .tuv-share-head { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:7px; color:var(--dsw-alias-label-secondary); font-size:11.5px; line-height:16px; }
      .tuv-share-value { color:var(--dsw-alias-label-primary); font-weight:600; font-variant-numeric:tabular-nums; }
      .tuv-share-track { height:6px; width:100%; overflow:hidden; border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-3) 88%, transparent); }
      .tuv-share-fill { display:block; height:100%; border-radius:inherit; background:var(--tuv-accent); transition:width .3s ease; }
      .tuv-window { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:auto; padding-top:16px; min-height:29px; color:var(--dsw-alias-label-secondary); font-size:11.5px; line-height:16px; }
      .tuv-window-value { color:var(--dsw-alias-label-secondary); font-variant-numeric:tabular-nums; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

      .tuv-detail-head { display:flex; align-items:flex-end; justify-content:space-between; gap:16px; margin:28px 0 12px; }
      .tuv-detail-title { margin:0; font-size:15px; line-height:22px; font-weight:650; color:var(--dsw-alias-label-primary); }
      .tuv-detail-sub { margin:3px 0 0; font-size:12px; line-height:18px; color:var(--dsw-alias-label-secondary); }
      .tuv-seg { flex:none; display:inline-flex; align-items:center; gap:2px; padding:3px; border:1px solid var(--dsw-alias-border-l1); border-radius:10px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); }
      .tuv-seg button { appearance:none; border:0; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:12px; line-height:16px; font-weight:550; padding:6px 14px; border-radius:7px; cursor:pointer; transition:background .15s ease, color .15s ease; }
      .tuv-seg button:hover { color:var(--dsw-alias-label-primary); }
      .tuv-seg button[aria-pressed="true"] { color:var(--tuv-accent-text); background:color-mix(in srgb, var(--tuv-accent) 13%, var(--dsw-alias-bg-layer-1)); box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--tuv-accent) 20%, transparent); }
      .tuv-cards { display:grid; grid-template-columns:minmax(0, .95fr) minmax(0, 1.05fr); gap:16px; align-items:stretch; }
      .tuv-card { min-width:0; display:flex; flex-direction:column; padding:18px 20px 20px; border:1px solid var(--dsw-alias-border-l1); border-radius:16px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-card-head { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px; }
      .tuv-card-title { margin:0; font-size:13.5px; line-height:20px; font-weight:650; color:var(--dsw-alias-label-primary); }
      .tuv-card-aside { min-width:0; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-variant-numeric:tabular-nums; }

      .tuv-tint-1 { background:var(--tuv-accent); }
      .tuv-tint-2 { background:color-mix(in srgb, var(--tuv-accent) 76%, var(--dsw-alias-bg-layer-1)); }
      .tuv-tint-3 { background:color-mix(in srgb, var(--tuv-accent) 52%, var(--dsw-alias-bg-layer-1)); }
      .tuv-tint-4 { background:color-mix(in srgb, var(--tuv-accent) 30%, var(--dsw-alias-bg-layer-1)); }
      .tuv-stack { display:flex; width:100%; height:10px; margin-bottom:15px; overflow:hidden; border-radius:999px; background:var(--dsw-alias-bg-layer-3); }
      .tuv-stack-seg { display:block; height:100%; min-width:0; }
      .tuv-comp-list { margin:0 0 16px; padding:0; list-style:none; }
      .tuv-comp-row { padding:8px 0; }
      .tuv-comp-row:first-child { padding-top:2px; }
      .tuv-comp-line { display:flex; align-items:baseline; justify-content:space-between; gap:12px; min-width:0; }
      .tuv-comp-key { display:flex; align-items:center; gap:9px; min-width:0; color:var(--dsw-alias-label-secondary); font-size:12.5px; line-height:18px; }
      .tuv-swatch { flex:none; width:8px; height:8px; border-radius:3px; }
      .tuv-comp-vals { flex:none; display:flex; align-items:baseline; gap:12px; white-space:nowrap; font-variant-numeric:tabular-nums; }
      .tuv-comp-amount { color:var(--dsw-alias-label-primary); font-size:12.5px; line-height:18px; font-weight:550; }
      .tuv-comp-pct { min-width:46px; text-align:right; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; }
      .tuv-comp-track { height:4px; margin-top:6px; overflow:hidden; border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-3) 72%, transparent); }
      .tuv-comp-fill { display:block; height:100%; border-radius:inherit; transition:width .3s ease; }
      .tuv-insight { display:flex; align-items:center; gap:10px; min-width:0; margin-top:auto; padding:10px 12px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-bg-layer-2); }
      .tuv-insight-icon { flex:none; width:28px; height:28px; display:grid; place-items:center; border-radius:9px; color:var(--tuv-accent); background:color-mix(in srgb, var(--tuv-accent) 11%, transparent); }
      .tuv-insight-body { display:flex; flex-direction:column; gap:1px; min-width:0; }
      .tuv-insight-title { color:var(--dsw-alias-label-secondary); font-size:10.5px; line-height:15px; }
      .tuv-insight-value { color:var(--dsw-alias-label-primary); font-size:12px; line-height:18px; font-weight:550; overflow-wrap:anywhere; }

      .tuv-model-list { margin:0; padding:0; list-style:none; }
      .tuv-model + .tuv-model { margin-top:14px; }
      .tuv-model-top { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; min-width:0; }
      .tuv-model-info { flex:1; min-width:0; }
      .tuv-model-name-line { display:flex; align-items:flex-start; flex-wrap:wrap; gap:4px 7px; min-width:0; }
      .tuv-model-name { min-width:0; overflow-wrap:anywhere; color:var(--dsw-alias-label-primary); font-size:13px; line-height:19px; font-weight:600; }
      .tuv-provider { flex:none; max-width:100%; min-height:18px; padding:0 6px; overflow-wrap:anywhere; border:1px solid var(--dsw-alias-border-l1); border-radius:5px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); font-size:10.5px; line-height:16px; font-weight:500; }
      .tuv-model-calls { margin-top:1px; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; font-variant-numeric:tabular-nums; }
      .tuv-model-amount { flex:none; display:flex; align-items:baseline; gap:8px; padding-left:4px; white-space:nowrap; font-variant-numeric:tabular-nums; }
      .tuv-model-value { color:var(--dsw-alias-label-primary); font-size:13px; line-height:19px; font-weight:600; }
      .tuv-model-pct { min-width:40px; text-align:right; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; }
      .tuv-model-track { height:6px; margin-top:9px; overflow:hidden; border-radius:999px; background:var(--dsw-alias-bg-layer-3); }
      .tuv-model-fill { display:block; height:100%; border-radius:inherit; background:var(--tuv-accent); transition:width .3s ease; }
      .tuv-model:nth-child(2) .tuv-model-fill { opacity:.84; }
      .tuv-model:nth-child(3) .tuv-model-fill { opacity:.70; }
      .tuv-model:nth-child(4) .tuv-model-fill { opacity:.56; }
      .tuv-model:nth-child(n+5) .tuv-model-fill { opacity:.42; }
      .tuv-more { margin:14px 0 0; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:17px; }

      .tuv-empty { display:flex; flex-direction:column; align-items:center; padding:38px 24px; text-align:center; border:1px solid var(--dsw-alias-border-l1); border-radius:16px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-empty-art { width:52px; height:52px; margin-bottom:14px; display:grid; place-items:center; border-radius:16px; border:1px dashed color-mix(in srgb, var(--tuv-accent) 30%, var(--dsw-alias-border-l1)); color:var(--tuv-accent); background:color-mix(in srgb, var(--tuv-accent) 8%, transparent); }
      .tuv-empty-title { margin:0 0 6px; color:var(--dsw-alias-label-primary); font-size:14px; line-height:22px; font-weight:600; }
      .tuv-empty-text { margin:0; max-width:360px; color:var(--dsw-alias-label-secondary); font-size:12.5px; line-height:20px; }

      .tuv-stale { display:flex; align-items:center; gap:10px; margin-top:16px; padding:10px 12px; border:1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 30%, var(--dsw-alias-border-l1)); border-radius:12px; background:color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, var(--dsw-alias-bg-layer-1)); color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; }
      .tuv-stale > svg { flex:none; color:var(--dsw-alias-state-warn-primary); }
      .tuv-stale-text { flex:1; min-width:0; overflow-wrap:anywhere; }
      .tuv-stale + .tuv-hero-grid { margin-top:12px; }
      .tuv-linkbtn { appearance:none; flex:none; margin:0; padding:2px 6px; border:0; border-radius:5px; background:transparent; color:var(--tuv-accent-text); font:inherit; font-size:12px; line-height:18px; font-weight:600; white-space:nowrap; cursor:pointer; }
      .tuv-linkbtn:hover { background:var(--dsw-alias-interactive-bg-hover); }
      .tuv-linkbtn:disabled { opacity:.55; cursor:default; background:transparent; }
      .tuv-retry { appearance:none; margin-top:18px; padding:8px 18px; border:1px solid color-mix(in srgb, var(--tuv-accent) 28%, var(--dsw-alias-border-l1)); border-radius:999px; background:color-mix(in srgb, var(--tuv-accent) 10%, var(--dsw-alias-bg-layer-1)); color:var(--tuv-accent-text); font:inherit; font-size:12.5px; line-height:18px; font-weight:600; cursor:pointer; transition:background .15s ease, border-color .15s ease; }
      .tuv-retry:hover { background:color-mix(in srgb, var(--tuv-accent) 16%, var(--dsw-alias-bg-layer-1)); border-color:color-mix(in srgb, var(--tuv-accent) 34%, var(--dsw-alias-border-l1)); }
      .tuv-error { display:flex; flex-direction:column; align-items:center; margin-top:22px; padding:38px 24px; text-align:center; border:1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, var(--dsw-alias-border-l1)); border-radius:18px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-error-icon { width:52px; height:52px; margin-bottom:14px; display:grid; place-items:center; border-radius:16px; color:var(--dsw-alias-state-error-primary); background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
      .tuv-error-title { margin:0 0 6px; color:var(--dsw-alias-label-primary); font-size:15px; line-height:22px; font-weight:650; }
      .tuv-error-body { margin:0; max-width:420px; color:var(--dsw-alias-label-secondary); font-size:12.5px; line-height:20px; }
      .tuv-error-detail { margin:10px 0 0; max-width:560px; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:17px; overflow-wrap:anywhere; word-break:break-word; }

      .tuv-loading { margin-top:22px; }
      .tuv-skel-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:16px; }
      .tuv-skel-card { min-height:236px; display:flex; flex-direction:column; padding:22px; border:1px solid var(--dsw-alias-border-l1); border-radius:18px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-skel-panel { min-height:210px; margin-top:16px; padding:20px; border:1px solid var(--dsw-alias-border-l1); border-radius:16px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-skel-line { height:12px; border-radius:7px; background:var(--dsw-alias-bg-skeleton, var(--dsw-alias-bg-layer-2)); animation:tuv-skel-pulse 1.55s ease-in-out infinite; }
      .tuv-skel-lg { width:58%; height:40px; margin-top:22px; border-radius:12px; }
      .tuv-skel-md { width:42%; height:11px; margin-top:13px; }
      .tuv-skel-bar { width:100%; height:6px; margin-top:auto; border-radius:999px; }
      .tuv-skel-chart { width:100%; height:8px; margin-top:18px; border-radius:999px; }
      .tuv-skel-row { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-top:18px; }
      .tuv-skel-row .tuv-skel-line { margin-top:0; }
      .tuv-sr { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0, 0, 0, 0); white-space:nowrap; border:0; }

      .tuv-footer { display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:12px 24px; margin-top:24px; padding-top:16px; border-top:1px solid var(--dsw-alias-border-l1); color:var(--dsw-alias-label-secondary); font-size:11px; line-height:18px; }
      .tuv-foot-note { flex:1 1 420px; display:flex; align-items:flex-start; gap:8px; min-width:0; max-width:600px; }
      .tuv-foot-icon { flex:none; margin-top:2px; color:var(--dsw-alias-label-secondary); }
      .tuv-foot-text { margin:0; color:var(--dsw-alias-label-secondary); overflow-wrap:anywhere; }
      .tuv-foot-meta { flex:1 1 320px; display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; gap:5px 14px; min-width:0; font-variant-numeric:tabular-nums; }
      .tuv-foot-source { display:inline-flex; align-items:center; gap:5px; color:var(--dsw-alias-label-secondary); white-space:nowrap; }
      .tuv-foot-source-dot { flex:none; width:5px; height:5px; border-radius:50%; background:var(--tuv-accent); }
      .tuv-foot-item { overflow-wrap:anywhere; }
      .tuv-foot-updated { white-space:nowrap; }

      @keyframes tuv-spin { to { transform:rotate(360deg); } }
      @keyframes tuv-pulse { 0%, 100% { opacity:1; } 50% { opacity:.35; } }
      @keyframes tuv-skel-pulse { 0%, 100% { opacity:1; } 50% { opacity:.5; } }

      @container tuv (max-width: 880px) {
        .tuv-cards { grid-template-columns:minmax(0, 1fr); }
        .tuv-foot-meta { justify-content:flex-start; }
      }
      @container tuv (max-width: 720px) {
         .tuv-foot-meta { gap:4px 12px; }
      }
      @container tuv (max-width: 640px) {
        .tuv-hero-grid { grid-template-columns:minmax(0, 1fr); }
        .tuv-hero { min-height:0; padding:18px 20px 16px; }
        .tuv-skel-grid { grid-template-columns:minmax(0, 1fr); }
        .tuv-skel-card:nth-child(2) { display:none; }
        .tuv-detail-head { align-items:flex-start; flex-direction:column; gap:12px; }
        .tuv-seg { align-self:stretch; }
        .tuv-seg button { flex:1; padding:7px 12px; }
      }
      @container tuv (max-width: 480px) {
        .tuv-head { flex-direction:column; align-items:stretch; gap:12px; }
        .tuv-head-actions { justify-content:space-between; padding-top:0; }
        .tuv-mark { width:42px; height:42px; border-radius:13px; }
        .tuv-title { font-size:23px; line-height:29px; }
        .tuv-amount-num { font-size:36px; }
        .tuv-hero { border-radius:16px; padding:17px 16px 16px; }
        .tuv-card { padding:16px; }
        .tuv-chip { max-width:62%; overflow:hidden; text-overflow:ellipsis; }
        .tuv-stale { flex-wrap:wrap; }
        .tuv-foot-meta { flex-direction:column; align-items:flex-start; gap:4px; }
        .tuv-foot-updated { white-space:normal; }
      }
      @media (prefers-reduced-motion: reduce) {
        .tuv-root *, .tuv-root *::before, .tuv-root *::after { animation:none !important; transition:none !important; }
      }

      .tuv-ranges { display:flex; flex-wrap:wrap; align-items:center; gap:4px; width:fit-content; max-width:100%; margin-top:18px; padding:3px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); }
      .tuv-ranges button { appearance:none; flex:0 0 auto; margin:0; padding:6px 13px; border:0; border-radius:8px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:12px; line-height:16px; font-weight:550; white-space:nowrap; cursor:pointer; transition:background .15s ease, color .15s ease; }
      .tuv-ranges button:hover { color:var(--dsw-alias-label-primary); }
      .tuv-ranges button[aria-pressed="true"] { color:var(--tuv-accent-text); background:color-mix(in srgb, var(--tuv-accent) 13%, var(--dsw-alias-bg-layer-1)); box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--tuv-accent) 20%, transparent); }
      .tuv-ranges button:focus-visible, .tuv-trend-col:focus-visible, .tuv-miniseg button:focus-visible, .tuv-model-toggle:focus-visible { outline:var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--tuv-accent)); outline-offset:2px; }
      .tuv-ranges + .tuv-hero-grid { margin-top:14px; }
      .tuv-stale + .tuv-ranges { margin-top:12px; }

      .tuv-hero-grid { grid-template-columns:minmax(0, 1.14fr) minmax(0, .86fr); }
      .tuv-avg-card { min-height:236px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-avg-head { margin-bottom:8px; }
      .tuv-avg-list { display:flex; flex-direction:column; flex:1; justify-content:center; gap:16px; min-height:0; }
      .tuv-avg-item { min-width:0; }
      .tuv-avg-item + .tuv-avg-item { padding-top:14px; border-top:1px solid var(--dsw-alias-border-l1); }
      .tuv-avg-label { color:var(--dsw-alias-label-secondary); font-size:11.5px; line-height:16px; font-weight:550; }
      .tuv-avg-value { display:flex; align-items:baseline; flex-wrap:wrap; gap:4px; min-width:0; margin-top:3px; color:var(--dsw-alias-label-primary); font-variant-numeric:tabular-nums; }
      .tuv-avg-num { font-size:25px; line-height:31px; font-weight:650; letter-spacing:-.02em; overflow-wrap:anywhere; }
      .tuv-avg-scale { color:var(--dsw-alias-label-secondary); font-size:13px; line-height:16px; font-weight:600; }
      .tuv-avg-unit { color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; font-weight:550; }
      .tuv-avg-empty { color:var(--dsw-alias-label-secondary); font-size:25px; line-height:31px; font-weight:550; }
      .tuv-avg-hint { margin-top:3px; color:var(--dsw-alias-label-secondary); font-size:10.5px; line-height:15px; }

      .tuv-trend { margin-top:16px; padding:18px 20px 16px; }
      .tuv-trend-head { align-items:flex-start; margin-bottom:14px; gap:16px; }
      .tuv-trend-heading { min-width:0; }
      .tuv-trend-hint { margin:3px 0 0; color:var(--dsw-alias-label-secondary); font-size:11.5px; line-height:17px; }
      .tuv-trend-head .tuv-card-aside { flex:none; padding-top:2px; white-space:normal; text-align:right; overflow:visible; }
      .tuv-trend-chart { display:flex; align-items:flex-end; gap:3px; width:100%; min-width:0; }
      .tuv-trend-col { appearance:none; flex:1 1 0; min-width:0; display:flex; flex-direction:column; align-items:stretch; margin:0; padding:0; border:0; border-radius:8px; background:transparent; color:inherit; font:inherit; text-align:center; cursor:pointer; }
      .tuv-trend-col:hover { background:color-mix(in srgb, var(--tuv-accent) 6%, transparent); }
      .tuv-trend-col[aria-pressed="true"] { background:color-mix(in srgb, var(--tuv-accent) 10%, transparent); }
      .tuv-trend-col:focus-visible { outline-offset:1px; }
      .tuv-trend-bar-wrap { display:flex; align-items:flex-end; height:118px; padding:0 2px; }
      .tuv-trend-bar { display:block; width:100%; border-radius:4px 4px 2px 2px; background:color-mix(in srgb, var(--tuv-accent) 36%, var(--dsw-alias-bg-layer-2)); transition:height .3s ease, background .15s ease; }
      .tuv-trend-col--today .tuv-trend-bar { background:color-mix(in srgb, var(--tuv-accent) 72%, var(--dsw-alias-bg-layer-1)); }
      .tuv-trend-col:hover .tuv-trend-bar { background:color-mix(in srgb, var(--tuv-accent) 62%, var(--dsw-alias-bg-layer-1)); }
      .tuv-trend-col[aria-pressed="true"] .tuv-trend-bar { background:var(--tuv-accent); }
      .tuv-trend-tick { display:block; height:16px; margin-top:7px; color:var(--dsw-alias-label-secondary); font-size:10px; line-height:16px; white-space:nowrap; font-variant-numeric:tabular-nums; }
      .tuv-trend-col[aria-pressed="true"] .tuv-trend-tick { color:var(--tuv-accent-text); font-weight:650; }
      .tuv-trend-empty { display:flex; align-items:center; justify-content:center; min-height:118px; margin:0; padding:0 16px; text-align:center; border:1px dashed var(--dsw-alias-border-l1); border-radius:12px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; background:var(--dsw-alias-bg-layer-2); }

      .tuv-pace-wrap { margin-top:16px; padding-top:14px; border-top:1px solid var(--dsw-alias-border-l1); }
      .tuv-pace { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px; }
      .tuv-pace-item { min-width:0; padding:10px 12px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-bg-layer-2); }
      .tuv-pace-top { display:flex; align-items:baseline; justify-content:space-between; gap:10px; }
      .tuv-pace-label { min-width:0; color:var(--dsw-alias-label-secondary); font-size:11.5px; line-height:17px; font-weight:550; }
      .tuv-pace-value { flex:none; color:var(--dsw-alias-label-primary); font-size:14px; line-height:19px; font-weight:650; font-variant-numeric:tabular-nums; white-space:nowrap; }
      .tuv-pace-detail { margin-top:3px; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:17px; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
      .tuv-pace-note { margin:8px 0 0; color:var(--dsw-alias-label-secondary); font-size:10.5px; line-height:16px; }

      .tuv-comp-list { margin-bottom:6px; }
      .tuv-cache { margin-top:6px; padding-top:12px; border-top:1px solid var(--dsw-alias-border-l1); }
      .tuv-cache-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:2px 10px; margin-bottom:6px; }
      .tuv-cache-title { margin:0; color:var(--dsw-alias-label-primary); font-size:12px; line-height:18px; font-weight:650; }
      .tuv-cache-formula { color:var(--dsw-alias-label-secondary); font-size:10px; line-height:15px; }
      .tuv-cache-row { display:grid; grid-template-columns:80px minmax(0, 1fr) 52px; align-items:center; gap:10px; padding:4px 0; }
      .tuv-cache-label { min-width:0; color:var(--dsw-alias-label-secondary); font-size:11.5px; line-height:17px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .tuv-cache-row--current .tuv-cache-label { color:var(--dsw-alias-label-primary); font-weight:600; }
      .tuv-cache-track { display:block; height:5px; overflow:hidden; border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-3) 88%, transparent); }
      .tuv-cache-fill { display:block; height:100%; border-radius:inherit; background:color-mix(in srgb, var(--tuv-accent) 62%, var(--dsw-alias-bg-layer-1)); transition:width .3s ease; }
      .tuv-cache-pct { text-align:right; color:var(--dsw-alias-label-primary); font-size:11.5px; line-height:17px; font-weight:600; font-variant-numeric:tabular-nums; white-space:nowrap; }
      .tuv-cache-row--current .tuv-cache-pct { color:var(--tuv-accent-text); }
      .tuv-comp-tail { margin-top:auto; padding-top:14px; }
      .tuv-comp-tail .tuv-insight { margin-top:0; }
      .tuv-cache-standalone { margin-top:16px; }
      .tuv-cache-standalone .tuv-cache { margin-top:0; padding-top:0; border-top:0; }

      .tuv-sortbar { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px 12px; margin:-4px 0 14px; }
      .tuv-sort-label { color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; }
      .tuv-miniseg { display:inline-flex; align-items:center; gap:2px; padding:2px; border:1px solid var(--dsw-alias-border-l1); border-radius:8px; background:var(--dsw-alias-bg-layer-2); }
      .tuv-miniseg button { appearance:none; margin:0; padding:4px 9px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:11px; line-height:16px; font-weight:550; cursor:pointer; white-space:nowrap; transition:background .15s ease, color .15s ease; }
      .tuv-miniseg button:hover { color:var(--dsw-alias-label-primary); }
      .tuv-miniseg button[aria-pressed="true"] { color:var(--tuv-accent-text); background:color-mix(in srgb, var(--tuv-accent) 13%, var(--dsw-alias-bg-layer-1)); }
      .tuv-model-toggle { appearance:none; display:block; width:100%; margin:0; padding:0; border:0; border-radius:8px; background:transparent; color:inherit; font:inherit; text-align:left; cursor:pointer; }
      .tuv-model-toggle:hover .tuv-model-name { color:var(--tuv-accent-text); }
      .tuv-model-calls { display:block; }
      .tuv-model-track { display:block; }
      .tuv-model-chevron { flex:none; align-self:center; display:inline-flex; margin-left:-2px; color:var(--dsw-alias-label-secondary); transition:transform .15s ease; }
      .tuv-model-toggle[aria-expanded="true"] .tuv-model-chevron { transform:rotate(180deg); }
      .tuv-model-panel { margin-top:10px; padding:10px; border:1px solid var(--dsw-alias-border-l1); border-radius:12px; background:var(--dsw-alias-bg-layer-2); }
      .tuv-bucket-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; }
      .tuv-bucket { min-width:0; padding:8px 10px; border:1px solid var(--dsw-alias-border-l1); border-radius:9px; background:var(--dsw-alias-bg-layer-1); }
      .tuv-bucket-head { display:flex; align-items:center; justify-content:space-between; gap:8px; }
      .tuv-bucket-label { display:flex; align-items:center; gap:6px; min-width:0; color:var(--dsw-alias-label-secondary); font-size:11px; line-height:16px; }
      .tuv-bucket-pct { flex:none; color:var(--dsw-alias-label-secondary); font-size:10.5px; line-height:15px; font-variant-numeric:tabular-nums; white-space:nowrap; }
      .tuv-bucket-value { margin-top:3px; color:var(--dsw-alias-label-primary); font-size:13px; line-height:18px; font-weight:600; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
      .tuv-models-foot { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px 12px; margin-top:14px; }
      .tuv-models-foot .tuv-more { flex:1 1 160px; min-width:0; margin:0; }
      .tuv-more-btn { flex:none; padding:3px 8px; }

      @container tuv (max-width: 760px) {
        .tuv-hero-grid { grid-template-columns:minmax(0, 1fr); }
        .tuv-hero, .tuv-avg-card { min-height:0; }
        .tuv-avg-list { flex-direction:row; align-items:flex-start; gap:18px; }
        .tuv-avg-item { flex:1 1 0; }
        .tuv-avg-item + .tuv-avg-item { padding-top:0; padding-left:18px; border-top:0; border-left:1px solid var(--dsw-alias-border-l1); }
        .tuv-pace { grid-template-columns:minmax(0, 1fr); }
      }
      @container tuv (max-width: 640px) {
        .tuv-trend-head { flex-direction:column; gap:4px; }
        .tuv-trend-head .tuv-card-aside { padding-top:0; text-align:left; }
        .tuv-ranges { width:auto; }
        .tuv-ranges button { flex:1 1 auto; padding:7px 8px; }
      }
      @container tuv (max-width: 480px) {
        .tuv-ranges { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); }
        .tuv-ranges button { padding:7px 4px; }
        .tuv-avg-list { flex-direction:column; gap:14px; }
        .tuv-avg-item + .tuv-avg-item { padding-top:12px; padding-left:0; border-top:1px solid var(--dsw-alias-border-l1); border-left:0; }
        .tuv-trend { padding:16px 14px 14px; }
        .tuv-trend-bar-wrap { height:96px; padding:0 1px; }
        .tuv-trend-chart { gap:2px; }
        .tuv-cache-row { grid-template-columns:68px minmax(0, 1fr) 48px; gap:8px; }
        .tuv-pace-top { flex-wrap:wrap; }
        .tuv-model-panel { padding:8px; }
        .tuv-bucket-grid { gap:6px; }
        .tuv-bucket { padding:7px 8px; }
        .tuv-model-amount { gap:6px; }
      }
    `;

    function Glyph(props) {
      const size = props.size || 16;
      const common = {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
      };
      if (props.className) common.className = props.className;
      if (props.name === 'sun') {
        return h('svg', common,
          h('circle', { key: 'c', cx: 12, cy: 12, r: 4 }),
          h('path', { key: 'a', d: 'M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4' }));
      }
      if (props.name === 'layers') {
        return h('svg', common,
          h('path', { key: 'a', d: 'm12 3 9 5-9 5-9-5 9-5Z' }),
          h('path', { key: 'b', d: 'm3 12 9 5 9-5' }),
          h('path', { key: 'c', d: 'm3 16 9 5 9-5' }));
      }
      if (props.name === 'refresh') {
        return h('svg', common,
          h('path', { key: 'a', d: 'M20 11a8 8 0 0 0-14.6-4.1L3.5 9' }),
          h('path', { key: 'b', d: 'M3 4.5V9h4.5' }),
          h('path', { key: 'c', d: 'M4 13a8 8 0 0 0 14.6 4.1l1.9-2.1' }),
          h('path', { key: 'd', d: 'M21 19.5V15h-4.5' }));
      }
      if (props.name === 'close') {
        return h('svg', common, h('path', { d: 'M6.5 6.5l11 11M17.5 6.5l-11 11' }));
      }
      if (props.name === 'arrow') {
        return h('svg', common,
          h('path', { key: 'a', d: 'M8 16 16 8' }),
          h('path', { key: 'b', d: 'M9 8h7v7' }));
      }
      if (props.name === 'alert') {
        return h('svg', common,
          h('path', { key: 'a', d: 'M12 3.8 21 19.5H3L12 3.8Z' }),
          h('path', { key: 'b', d: 'M12 9.5v4.8' }),
          h('circle', { key: 'c', cx: 12, cy: 17, r: 0.8, fill: 'currentColor', stroke: 'none' }));
      }
      if (props.name === 'spark') {
        return h('svg', common,
          h('path', { key: 'a', d: 'M12 3.5c.6 5 3 7.4 8 8.5-5 1.1-7.4 3.5-8 8.5-.6-5-3-7.4-8-8.5 5-1.1 7.4-3.5 8-8.5Z' }));
      }
      if (props.name === 'calendar') {
        return h('svg', common,
          h('rect', { key: 'a', x: 3.5, y: 5, width: 17, height: 15.5, rx: 3 }),
          h('path', { key: 'b', d: 'M3.5 9.5h17M8 3.5v3M16 3.5v3' }));
      }
      if (props.name === 'chevron') {
        return h('svg', common, h('path', { d: 'm6.5 9.5 5.5 5.5 5.5-5.5' }));
      }
      return h('svg', common,
        h('circle', { key: 'a', cx: 12, cy: 12, r: 9 }),
        h('path', { key: 'b', d: 'M12 11v5' }),
        h('circle', { key: 'c', cx: 12, cy: 7.8, r: 0.85, fill: 'currentColor', stroke: 'none' }));
    }

    function TokenMark(props) {
      const size = props.size || 24;
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M12 2.8 20.2 7v9.4L12 21.2 3.8 16.4V7L12 2.8Z', stroke: 'currentColor', strokeWidth: 1.55, strokeLinejoin: 'round' }),
        h('path', { d: 'M8.2 9.6h7.6M12 9.6v6.2', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' }),
        h('circle', { cx: 18.4, cy: 6.2, r: 1.25, fill: 'currentColor' }));
    }

    function positive(value) {
      return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
    }

    function groupInteger(value, lang) {
      const rounded = Math.max(0, Math.round(positive(value)));
      try {
        return rounded.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US');
      } catch {
        return String(rounded);
      }
    }

    function compactParts(value, lang) {
      const n = positive(value);
      if (lang === 'zh') {
        if (n >= 1e8) return { num: (n / 1e8).toFixed(2), unit: '亿' };
        if (n >= 1e4) {
          const scaled = (n / 1e4).toFixed(2);
          if (Number(scaled) >= 10000) return { num: (n / 1e8).toFixed(2), unit: '亿' };
          return { num: scaled, unit: '万' };
        }
        return { num: groupInteger(n, lang), unit: '' };
      }
      if (n >= 1e12) return { num: (n / 1e12).toFixed(2), unit: 'T' };
      const units = [['B', 1e9, 'T', 1e12], ['M', 1e6, 'B', 1e9], ['K', 1e3, 'M', 1e6]];
      for (const [unit, divisor, nextUnit, nextDivisor] of units) {
        if (n >= divisor) {
          const scaled = (n / divisor).toFixed(2);
          if (Number(scaled) >= 1000) return { num: (n / nextDivisor).toFixed(2), unit: nextUnit };
          return { num: scaled, unit };
        }
      }
      return { num: groupInteger(n, lang), unit: '' };
    }

    function compactText(value, lang) {
      const parts = compactParts(value, lang);
      return parts.unit ? parts.num + (lang === 'zh' ? ' ' : '') + parts.unit : parts.num;
    }

    function percentOf(part, total) {
      if (!(total > 0) || !(part > 0)) return '0%';
      const pct = Math.min(100, part / total * 100);
      if (pct < 0.1) return '<0.1%';
      return pct.toFixed(1) + '%';
    }

    function formatTime(ms, lang) {
      try {
        const date = new Date(ms);
        if (Number.isNaN(date.getTime())) return '—';
        return date.toLocaleTimeString(lang === 'zh' ? 'zh-CN' : 'en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
      } catch {
        return '—';
      }
    }

    function shortDay(dayKey, lang, todayKey) {
      if (typeof dayKey !== 'string') return '';
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dayKey);
      if (!match) return dayKey;
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const todayYear = typeof todayKey === 'string' ? Number(todayKey.slice(0, 4)) : year;
      if (lang === 'zh') {
        const base = month + '月' + day + '日';
        return year === todayYear ? base : year + '年' + base;
      }
      try {
        const date = new Date(year, month - 1, day, 12);
        const options = year === todayYear ? { month: 'short', day: 'numeric' } : { year: 'numeric', month: 'short', day: 'numeric' };
        return new Intl.DateTimeFormat('en-US', options).format(date);
      } catch {
        return dayKey;
      }
    }

    function unitLabel(count, oneKey, manyKey, t, lang) {
      return groupInteger(count, lang) + ' ' + t(count === 1 ? oneKey : manyKey);
    }

    function dayTick(dayKey) {
      const match = /^\d{4}-(\d{2})-(\d{2})$/.exec(typeof dayKey === 'string' ? dayKey : '');
      return match ? Number(match[1]) + '/' + Number(match[2]) : String(dayKey || '');
    }

    function sortModels(models, sortBy) {
      const list = Array.isArray(models) ? models.slice() : [];
      const byCalls = sortBy === 'calls';
      const metric = (row, calls) => positive(row && row.totals && row.totals[calls ? 'calls' : 'totalTokens']);
      return list.sort((a, b) => {
        const primary = byCalls ? metric(b, true) - metric(a, true) : metric(b, false) - metric(a, false);
        const secondary = byCalls ? metric(b, false) - metric(a, false) : metric(b, true) - metric(a, true);
        if (primary) return primary;
        if (secondary) return secondary;
        const nameA = String(a && a.model != null ? a.model : '');
        const nameB = String(b && b.model != null ? b.model : '');
        const providerA = String(a && a.provider != null ? a.provider : '');
        const providerB = String(b && b.provider != null ? b.provider : '');
        return nameA.localeCompare(nameB) || providerA.localeCompare(providerB);
      });
    }

    function derivedStats(totals, activeDays) {
      const safe = totals && typeof totals === 'object' ? totals : {};
      const total = positive(safe.totalTokens);
      const calls = positive(safe.calls);
      const cacheRead = positive(safe.cacheReadTokens);
      const cacheBase = positive(safe.inputTokens) + cacheRead;
      const active = positive(activeDays);
      return {
        total,
        calls,
        activeDays: active,
        perCall: calls > 0 ? total / calls : null,
        perActiveDay: active > 0 ? total / active : null,
        cacheRead,
        cacheBase,
        cacheHit: cacheBase > 0 ? cacheRead / cacheBase : null,
      };
    }

    function percentChange(current, baseline) {
      if (!(baseline > 0)) return null;
      return (positive(current) - baseline) / baseline * 100;
    }

    function formatDeltaText(change) {
      if (change === null || change === undefined || !Number.isFinite(change)) return '—';
      const rounded = Math.round(change * 10) / 10;
      if (rounded === 0) return '0%';
      return (rounded > 0 ? '+' : '−') + Math.abs(rounded).toFixed(1) + '%';
    }

    function averageParts(value, lang) {
      const n = positive(value);
      if (n >= 10000) return compactParts(n, lang);
      const digits = n >= 1000 ? 1 : 2;
      const rounded = Math.round(n * Math.pow(10, digits)) / Math.pow(10, digits);
      try {
        return { num: rounded.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US', { maximumFractionDigits: digits }), unit: '' };
      } catch {
        return { num: String(rounded), unit: '' };
      }
    }

    function exactAverage(value, lang) {
      const n = positive(value);
      try {
        return n.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US', { maximumFractionDigits: 2 });
      } catch {
        return String(n);
      }
    }

    function paceSummary(trend, todayKey) {
      const days = Array.isArray(trend) ? trend : [];
      const index = days.findIndex((day) => day && day.date === todayKey);
      if (index < 0) return null;
      const totalOf = (day) => positive(day && day.totals && day.totals.totalTokens);
      const todayTotal = totalOf(days[index]);
      const yesterdayTotal = index > 0 ? totalOf(days[index - 1]) : null;
      const window = days.slice(Math.max(0, index - 6), index + 1);
      const sum = window.reduce((acc, day) => acc + totalOf(day), 0);
      const avg7 = window.length > 0 ? sum / window.length : null;
      return {
        todayTotal,
        yesterdayTotal,
        avg7,
        windowDays: window.length,
        vsYesterday: yesterdayTotal === null ? null : percentChange(todayTotal, yesterdayTotal),
        vsAvg7: avg7 === null ? null : percentChange(todayTotal, avg7),
      };
    }

    function isActiveTotals(totals) {
      return Boolean(totals && (positive(totals.totalTokens) > 0 || positive(totals.calls) > 0));
    }

    function resolveScope(data, range, pickedDay) {
      if (typeof pickedDay === 'string' && pickedDay) {
        const day = Array.isArray(data && data.trend)
          ? data.trend.find((entry) => entry && entry.date === pickedDay)
          : null;
        if (day) {
          const totals = day.totals && typeof day.totals === 'object' ? day.totals : {};
          return {
            kind: 'day',
            date: day.date,
            totals,
            models: Array.isArray(day.models) ? day.models : [],
            activeDays: isActiveTotals(totals) ? 1 : 0,
            from: day.date,
            to: day.date,
          };
        }
      }
      const safeRange = RANGE_KEYS.includes(range) ? range : 'today';
      const entry = data && data.ranges && data.ranges[safeRange] ? data.ranges[safeRange] : null;
      const totals = entry && entry.totals && typeof entry.totals === 'object' ? entry.totals : {};
      return {
        kind: 'range',
        range: safeRange,
        totals,
        models: entry && Array.isArray(entry.models) ? entry.models : [],
        activeDays: entry ? positive(entry.activeDays) : 0,
        from: entry && entry.from ? entry.from : null,
        to: entry && entry.to ? entry.to : null,
      };
    }

    function validSnapshot(value) {
      if (!(value && typeof value === 'object'
        && value.today && typeof value.today === 'object'
        && value.allTime && typeof value.allTime === 'object'
        && value.models && Array.isArray(value.models.today) && Array.isArray(value.models.allTime)
        && typeof value.todayKey === 'string')) return false;
      if (!value.ranges || typeof value.ranges !== 'object') return false;
      for (const key of RANGE_KEYS) {
        const range = value.ranges[key];
        if (!range || typeof range !== 'object' || !range.totals || typeof range.totals !== 'object' || !Array.isArray(range.models)) return false;
      }
      if (!Array.isArray(value.trend) || value.trend.length !== 30) return false;
      for (const day of value.trend) {
        if (!day || typeof day !== 'object' || typeof day.date !== 'string'
          || !day.totals || typeof day.totals !== 'object' || !Array.isArray(day.models)) return false;
      }
      return true;
    }

    const plugin = {
      inject: ['slots', 'locale', 'connection'],
      apply(ctx) {
        for (const [locale, dict] of Object.entries(dictionaries)) {
          ctx.effect(() => ctx.locale.register(NS, locale, dict));
        }
        const t = ctx.locale.bind(NS);

        function UsageView(props) {
          const localeSnapshot = React.useSyncExternalStore(
            (listener) => ctx.locale.subscribe(listener),
            () => ctx.locale.getSnapshot(),
          );
          const lang = String(localeSnapshot && localeSnapshot.active || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en';
          const [range, setRange] = React.useState('today');
          const [pickedDay, setPickedDay] = React.useState(null);
          const [sortBy, setSortBy] = React.useState('tokens');
          const [expanded, setExpanded] = React.useState(false);
          const [openModel, setOpenModel] = React.useState(null);
          const [refreshKey, setRefreshKey] = React.useState(0);
          const [open, setOpen] = React.useState(false);
          const [state, setState] = React.useState({ data: null, loading: true, refreshing: false, failed: false, error: null });
          const dockRef = React.useRef(null);
          const dialogRef = React.useRef(null);
          const wasOpen = React.useRef(false);

          React.useEffect(() => {
            if (open) {
              wasOpen.current = true;
              const focusTimer = setTimeout(() => {
                if (dialogRef.current && typeof dialogRef.current.focus === 'function') dialogRef.current.focus();
              }, 0);
              return () => clearTimeout(focusTimer);
            }
            if (wasOpen.current) {
              wasOpen.current = false;
              if (dockRef.current && typeof dockRef.current.focus === 'function') dockRef.current.focus();
            }
            return undefined;
          }, [open]);

          React.useEffect(() => {
            if (!open) return undefined;
            function onKeyDown(event) {
              if (event.key === 'Escape') {
                event.preventDefault();
                setOpen(false);
                return;
              }
              if (event.key !== 'Tab' || !dialogRef.current) return;
              const nodes = dialogRef.current.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
              if (!nodes.length) return;
              const first = nodes[0];
              const last = nodes[nodes.length - 1];
              const focused = document.activeElement;
              if (event.shiftKey && (focused === first || !dialogRef.current.contains(focused))) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && (focused === last || !dialogRef.current.contains(focused))) {
                event.preventDefault();
                first.focus();
              }
            }
            document.addEventListener('keydown', onKeyDown);
            return () => document.removeEventListener('keydown', onKeyDown);
          }, [open]);

          React.useEffect(() => {
            let stopped = false;
            let timer = null;
            let active = null;

            async function load(manual = false) {
              if (stopped || active) return;
              const controller = new AbortController();
              active = controller;
              setState((previous) => ({
                ...previous,
                loading: !previous.data,
                refreshing: manual,
                error: null,
              }));
              const timeout = setTimeout(() => controller.abort(), 8000);
              try {
                const result = await ctx.connection.rpc.call('/api', 'token-usage-view/read', null, controller.signal);
                if (stopped) return;
                if (!result || !result.ok) {
                  const detail = result && result.error && result.error.message ? String(result.error.message) : '';
                  throw new Error(detail || t('error.body'));
                }
                if (!validSnapshot(result.value)) throw new Error(t('error.body'));
                setState({ data: result.value, loading: false, refreshing: false, failed: false, error: null });
              } catch (error) {
                if (stopped) return;
                setState((previous) => ({
                  ...previous,
                  loading: false,
                  refreshing: false,
                  failed: true,
                  error: error && error.message ? String(error.message) : t('error.body'),
                }));
              } finally {
                clearTimeout(timeout);
                if (active === controller) active = null;
              }
            }

            load(refreshKey > 0);
            timer = setInterval(() => {
              if (!stopped && (typeof document === 'undefined' || !document.hidden)) load(false);
            }, REFRESH_MS);
            return () => {
              stopped = true;
              clearInterval(timer);
              if (active) { active.abort(); active = null; }
            };
          }, [refreshKey]);

          const data = state.data;
          const manualRefresh = () => setRefreshKey((key) => key + 1);
          const busy = state.refreshing || (state.loading && !data);
          let statusTone = 'loading';
          let statusText = t('status.loading');
          if (state.failed) {
            statusTone = data ? 'warn' : 'error';
            statusText = data ? t('status.stale') : t('status.unavailable');
          } else if (data) {
            statusTone = 'live';
            statusText = t('status.live');
          }

          function renderSkeleton() {
            return h('div', { className: 'tuv-loading', role: 'status', 'aria-live': 'polite', 'aria-busy': 'true' },
              h('span', { className: 'tuv-sr' }, t('loading.label')),
              h('div', { className: 'tuv-skeleton', 'aria-hidden': 'true' },
                h('div', { className: 'tuv-skel-grid' },
                  [0, 1].map((index) => h('div', { key: index, className: 'tuv-skel-card' },
                    h('div', { className: 'tuv-skel-line', style: { width: '32%' } }),
                    h('div', { className: 'tuv-skel-line tuv-skel-lg' }),
                    h('div', { className: 'tuv-skel-line tuv-skel-md' }),
                    h('div', { className: 'tuv-skel-line tuv-skel-bar' })))),
                h('div', { className: 'tuv-skel-panel' },
                  h('div', { className: 'tuv-skel-line', style: { width: '22%' } }),
                  h('div', { className: 'tuv-skel-line tuv-skel-chart' }),
                  [0, 1, 2, 3].map((index) => h('div', { key: index, className: 'tuv-skel-row' },
                    h('div', { className: 'tuv-skel-line', style: { width: '30%' } }),
                    h('div', { className: 'tuv-skel-line', style: { width: '15%' } }))))));
          }

          function renderError() {
            return h('div', { className: 'tuv-error', role: 'alert' },
              h('div', { className: 'tuv-error-icon' }, h(Glyph, { name: 'alert', size: 24 })),
              h('h2', { className: 'tuv-error-title' }, t('error.title')),
              h('p', { className: 'tuv-error-body' }, t('error.body')),
              state.error && state.error !== t('error.body') ? h('p', { className: 'tuv-error-detail' }, state.error) : null,
              h('button', { type: 'button', className: 'tuv-retry', onClick: manualRefresh, disabled: busy }, t('retry')));
          }

          function renderStale() {
            const time = formatTime(data.generatedAt, lang);
            return h('div', { className: 'tuv-stale', role: 'alert' },
              h(Glyph, { name: 'alert', size: 16 }),
              h('span', { className: 'tuv-stale-text' }, t('stale.message', { time })),
              h('button', { type: 'button', className: 'tuv-linkbtn', onClick: manualRefresh, disabled: busy }, t('retry')));
          }

          function rangeLabelOf(view) {
            if (view.kind === 'day') return shortDay(view.date, lang, data.todayKey);
            const entry = RANGES.find((item) => item.key === view.range) || RANGES[0];
            return t(entry.labelKey);
          }

          function chooseRange(key) {
            setRange(key);
            setPickedDay(null);
            setOpenModel(null);
          }

          function chooseDay(date) {
            setPickedDay((previous) => (previous === date ? null : date));
            setOpenModel(null);
          }

          function renderRanges(view) {
            const pinned = view.kind === 'day' ? view.date : null;
            return h('div', { className: 'tuv-ranges', role: 'group', 'aria-label': t('range.label') },
              RANGES.map((item) => h('button', {
                key: item.key,
                type: 'button',
                'aria-pressed': !pinned && view.kind === 'range' && view.range === item.key ? 'true' : 'false',
                onClick: () => chooseRange(item.key),
              }, t(item.labelKey))));
          }

          function renderAverage(view, stats) {
            const scopeText = rangeLabelOf(view);
            const metric = (labelKey, hintKey, value) => {
              let valueNode;
              if (value === null) {
                valueNode = h('span', { className: 'tuv-avg-empty' }, '—');
              } else {
                const parts = averageParts(value, lang);
                valueNode = h(React.Fragment, null,
                  h('span', { className: 'tuv-avg-num' }, parts.num),
                  parts.unit ? h('span', { className: 'tuv-avg-scale' }, parts.unit) : null,
                  h('span', { className: 'tuv-avg-unit' }, t('avg.unit')));
              }
              return h('div', { className: 'tuv-avg-item' },
                h('div', { className: 'tuv-avg-label' }, t(labelKey)),
                h('div', {
                  className: 'tuv-avg-value',
                  title: value === null ? undefined : t('hero.tokens', { value: exactAverage(value, lang) }),
                }, valueNode),
                h('div', { className: 'tuv-avg-hint' }, t(hintKey)));
            };
            return h('section', { className: 'tuv-card tuv-avg-card', 'aria-labelledby': 'tuv-avg-title' },
              h('div', { className: 'tuv-card-head tuv-avg-head' },
                h('h2', { id: 'tuv-avg-title', className: 'tuv-card-title' }, t('avg.title')),
                h('span', { className: 'tuv-card-aside' }, scopeText)),
              h('div', { className: 'tuv-avg-list' },
                metric('avg.perCall', 'avg.perCallHint', stats.perCall),
                metric('avg.perActiveDay', 'avg.perActiveDayHint', stats.perActiveDay)));
          }

          function renderHero(view, stats) {
            const allTotal = positive(data.allTime && data.allTime.totalTokens);
            const coverage = data.coverage || {};
            const allTimeScope = view.kind === 'range' && view.range === 'allTime';
            const rangeEntry = view.kind === 'range' ? (RANGES.find((item) => item.key === view.range) || RANGES[0]) : null;
            const title = view.kind === 'day' ? t('day.title') : t(rangeEntry.titleKey);
            const icon = view.kind === 'day' ? 'sun' : rangeEntry.icon;
            const compact = compactParts(stats.total, lang);
            const modelCount = Array.isArray(view.models) ? view.models.length : 0;

            let chip;
            if (view.kind === 'day') chip = shortDay(view.date, lang, data.todayKey);
            else if (allTimeScope) chip = coverage.from ? t('hero.since', { date: shortDay(coverage.from, lang, data.todayKey) }) : t('hero.noRange');
            else if (view.from && view.to) chip = view.from === view.to ? shortDay(view.from, lang, data.todayKey) : shortDay(view.from, lang, data.todayKey) + ' → ' + shortDay(view.to, lang, data.todayKey);
            else chip = t('hero.noRange');
            const chipTitle = view.from && view.to ? view.from + (view.from === view.to ? '' : ' → ' + view.to) : undefined;
            const multiDay = view.kind === 'range' && (view.range === 'week' || view.range === 'month' || view.range === 'last30' || view.range === 'allTime');

            const statsNodes = [
              h('span', { key: 'calls', className: 'tuv-stat' }, h('strong', null, groupInteger(stats.calls, lang)), ' ', t(stats.calls === 1 ? 'unit.call' : 'unit.calls')),
              h('span', { key: 'sep1', className: 'tuv-stat-sep', 'aria-hidden': 'true' }),
              h('span', { key: 'models', className: 'tuv-stat' }, h('strong', null, groupInteger(modelCount, lang)), ' ', t(modelCount === 1 ? 'unit.model' : 'unit.models')),
            ];
            if (multiDay) {
              statsNodes.push(h('span', { key: 'sep2', className: 'tuv-stat-sep', 'aria-hidden': 'true' }));
              statsNodes.push(h('span', { key: 'days', className: 'tuv-stat' }, h('strong', null, groupInteger(stats.activeDays, lang)), ' ', t(stats.activeDays === 1 ? 'unit.activeDay' : 'unit.activeDays')));
            }

            let bottom;
            if (allTimeScope) {
              bottom = h('div', { className: 'tuv-window' },
                h('span', null, t('total.window')),
                h('span', { className: 'tuv-window-value' }, coverage.from && coverage.to ? coverage.from + ' → ' + coverage.to : '—'));
            } else {
              const shareRatio = allTotal > 0 ? Math.min(100, Math.max(0, stats.total / allTotal * 100)) : 0;
              bottom = h('div', { className: 'tuv-hero-bottom' },
                h('div', { className: 'tuv-share-head' },
                  h('span', null, t('hero.share')),
                  h('span', { className: 'tuv-share-value' }, percentOf(stats.total, allTotal))),
                h('div', { className: 'tuv-share-track', 'aria-hidden': 'true' },
                  h('span', { className: 'tuv-share-fill', style: { width: shareRatio + '%', minWidth: stats.total > 0 ? '3px' : '0' } })));
            }

            return h('div', { className: 'tuv-hero-grid' },
              h('article', { className: 'tuv-hero ' + (allTimeScope ? 'tuv-hero--total' : 'tuv-hero--today'), 'aria-labelledby': 'tuv-scope-title' },
                h('div', { className: 'tuv-hero-top' },
                  h('h2', { id: 'tuv-scope-title', className: 'tuv-hero-title' },
                    h('span', { className: 'tuv-hero-ico' }, h(Glyph, { name: icon, size: 14 })),
                    title),
                  h('span', { className: 'tuv-chip', title: chipTitle }, chip)),
                h('div', { className: 'tuv-amount' },
                  h('span', { className: 'tuv-amount-num' }, compact.num),
                  compact.unit ? h('span', { className: 'tuv-amount-unit' }, compact.unit) : null),
                h('div', { className: 'tuv-hero-exact' }, t('hero.tokens', { value: groupInteger(stats.total, lang) })),
                h('div', { className: 'tuv-hero-stats' }, statsNodes),
                bottom),
              renderAverage(view, stats));
          }

          function renderPace(pace) {
            const compactDay = (value) => value === null || value === undefined ? '—' : compactText(value, lang);
            return h('div', { className: 'tuv-pace-wrap' },
              h('div', { className: 'tuv-pace' },
                h('div', { className: 'tuv-pace-item' },
                  h('div', { className: 'tuv-pace-top' },
                    h('span', { className: 'tuv-pace-label' }, t('pace.vsYesterday')),
                    h('span', { className: 'tuv-pace-value' }, formatDeltaText(pace.vsYesterday))),
                  h('div', { className: 'tuv-pace-detail' }, t('pace.vsYesterdayDetail', {
                    today: compactText(pace.todayTotal, lang),
                    yesterday: compactDay(pace.yesterdayTotal),
                  }))),
                h('div', { className: 'tuv-pace-item' },
                  h('div', { className: 'tuv-pace-top' },
                    h('span', { className: 'tuv-pace-label' }, t('pace.vsAvg7')),
                    h('span', { className: 'tuv-pace-value' }, formatDeltaText(pace.vsAvg7))),
                  h('div', { className: 'tuv-pace-detail' }, t('pace.vsAvg7Detail', { avg: compactDay(pace.avg7) })))),
              h('p', { className: 'tuv-pace-note' }, t('pace.note')));
          }

          function renderTrend() {
            const trend = Array.isArray(data.trend) ? data.trend : [];
            const totalOfDay = (day) => positive(day && day.totals && day.totals.totalTokens);
            const max = trend.reduce((peak, day) => Math.max(peak, totalOfDay(day)), 0);
            const sum = trend.reduce((acc, day) => acc + totalOfDay(day), 0);
            const pinned = pickedDay && trend.some((day) => day && day.date === pickedDay) ? pickedDay : null;
            const pace = paceSummary(trend, data.todayKey);
            const tickIndexes = new Set([0, 7, 14, 21, trend.length - 1].filter((index) => index >= 0 && index < trend.length));

            const chart = max > 0 && trend.length > 0
              ? h('div', { className: 'tuv-trend-chart', role: 'group', 'aria-label': t('trend.chartAria') },
                trend.map((day, index) => {
                  const total = totalOfDay(day);
                  const height = total > 0 ? Math.max(4, Math.round(total / max * 1000) / 10) + '%' : '0%';
                  const isPicked = pinned === day.date;
                  const isToday = day.date === data.todayKey;
                  const label = t('trend.barAria', { date: shortDay(day.date, lang, data.todayKey), value: groupInteger(total, lang) });
                  return h('button', {
                    key: day.date,
                    type: 'button',
                    className: 'tuv-trend-col' + (isToday ? ' tuv-trend-col--today' : ''),
                    'aria-pressed': isPicked ? 'true' : 'false',
                    'aria-label': label,
                    title: label,
                    onClick: () => chooseDay(day.date),
                  },
                    h('span', { className: 'tuv-trend-bar-wrap' },
                      h('span', { className: 'tuv-trend-bar', style: { height } })),
                    h('span', { className: 'tuv-trend-tick', 'aria-hidden': 'true' }, tickIndexes.has(index) ? dayTick(day.date) : ''));
                }))
              : h('p', { className: 'tuv-trend-empty' }, t('trend.empty'));

            return h('section', { className: 'tuv-card tuv-trend', 'aria-labelledby': 'tuv-trend-title' },
              h('div', { className: 'tuv-card-head tuv-trend-head' },
                h('div', { className: 'tuv-trend-heading' },
                  h('h3', { id: 'tuv-trend-title', className: 'tuv-card-title' }, t('trend.title')),
                  h('p', { className: 'tuv-trend-hint' }, t('trend.hint'))),
                h('span', { className: 'tuv-card-aside' }, max > 0 ? t('trend.total', { value: compactText(sum, lang) }) : '')),
              chart,
              pace ? renderPace(pace) : null);
          }

          function renderCache(view, stats) {
            const todayStats = derivedStats(data.ranges && data.ranges.today ? data.ranges.today.totals : null, 1);
            const allStats = derivedStats(data.allTime || null, 1);
            const currentIsToday = (view.kind === 'range' && view.range === 'today') || (view.kind === 'day' && view.date === data.todayKey);
            const currentIsAll = view.kind === 'range' && view.range === 'allTime';
            const rows = [];
            const addRow = (key, label, entry, current) => rows.push({
              key, label, value: entry.cacheRead, base: entry.cacheBase, hit: entry.cacheHit, current: Boolean(current),
            });
            if (!currentIsToday && !currentIsAll) addRow('current', rangeLabelOf(view), stats, true);
            addRow('today', t('range.today'), todayStats, currentIsToday);
            addRow('allTime', t('range.allTime'), allStats, currentIsAll);
            return h('div', { className: 'tuv-cache' },
              h('div', { className: 'tuv-cache-head' },
                h('h4', { className: 'tuv-cache-title' }, t('cache.title')),
                h('span', { className: 'tuv-cache-formula' }, t('cache.formula'))),
              h('div', { className: 'tuv-cache-rows' },
                rows.map((row) => {
                  const pct = row.hit === null ? 0 : Math.min(100, Math.max(0, row.hit * 100));
                  return h('div', { key: row.key, className: 'tuv-cache-row' + (row.current ? ' tuv-cache-row--current' : '') },
                    h('span', { className: 'tuv-cache-label' }, row.label),
                    h('span', { className: 'tuv-cache-track', 'aria-hidden': 'true' },
                      h('span', { className: 'tuv-cache-fill', style: { width: pct + '%', minWidth: pct > 0 ? '2px' : '0' } })),
                    h('span', { className: 'tuv-cache-pct' }, row.hit === null ? '—' : percentOf(row.value, row.base)));
                })));
          }

          function renderModelRow(row, index, totalTokens) {
            const totals = row && row.totals ? row.totals : {};
            const value = positive(totals.totalTokens);
            const calls = positive(totals.calls);
            const ratio = totalTokens > 0 ? Math.min(100, value / totalTokens * 100) : 0;
            const provider = row && row.provider ? String(row.provider) : '—';
            const model = row && row.model ? String(row.model) : '—';
            const key = provider + '\u0000' + model;
            const panelId = 'tuv-model-panel-' + index;
            const isOpen = openModel === key;
            const exact = t('hero.tokens', { value: groupInteger(value, lang) });
            return h('li', { key: key + '/' + index, className: 'tuv-model' + (isOpen ? ' tuv-model--open' : '') },
              h('button', {
                type: 'button',
                className: 'tuv-model-toggle',
                'aria-expanded': isOpen ? 'true' : 'false',
                'aria-controls': panelId,
                title: t(isOpen ? 'models.hideDetail' : 'models.showDetail', { model }),
                onClick: () => setOpenModel((previous) => (previous === key ? null : key)),
              },
                h('span', { className: 'tuv-model-top' },
                  h('span', { className: 'tuv-model-info' },
                    h('span', { className: 'tuv-model-name-line' },
                      h('span', { className: 'tuv-model-name', title: model }, model),
                      h('span', { className: 'tuv-provider', title: provider }, provider)),
                    h('span', { className: 'tuv-model-calls' }, unitLabel(calls, 'unit.call', 'unit.calls', t, lang))),
                  h('span', { className: 'tuv-model-amount' },
                    h('span', { className: 'tuv-model-value' },
                      h('span', { 'aria-hidden': 'true', title: exact }, compactText(value, lang)),
                      h('span', { className: 'tuv-sr' }, exact)),
                    h('span', { className: 'tuv-model-pct' }, percentOf(value, totalTokens)),
                    h('span', { className: 'tuv-model-chevron' }, h(Glyph, { name: 'chevron', size: 14 })))),
                h('span', { className: 'tuv-model-track', 'aria-hidden': 'true' },
                  h('span', { className: 'tuv-model-fill', style: { width: ratio + '%', minWidth: value > 0 ? '2px' : '0' } }))),
              isOpen ? h('div', { id: panelId, className: 'tuv-model-panel' },
                h('div', { className: 'tuv-bucket-grid' },
                  COMPONENTS.map((component) => {
                    const part = positive(totals[component.key]);
                    return h('div', { key: component.key, className: 'tuv-bucket' },
                      h('div', { className: 'tuv-bucket-head' },
                        h('span', { className: 'tuv-bucket-label' },
                          h('span', { className: 'tuv-swatch ' + component.tint, 'aria-hidden': 'true' }),
                          t(component.labelKey)),
                        h('span', { className: 'tuv-bucket-pct' }, percentOf(part, value))),
                      h('div', { className: 'tuv-bucket-value', title: t('hero.tokens', { value: groupInteger(part, lang) }) }, compactText(part, lang)));
                  }))) : null);
          }

          function renderDetails(view, stats) {
            const totalTokens = stats.total;
            const scopedModels = Array.isArray(view.models) ? view.models : [];
            const components = COMPONENTS.map((component) => ({
              ...component,
              value: positive(view.totals && view.totals[component.key]),
            }));
            const largest = components.reduce((best, component) => component.value > best.value ? component : best, components[0]);
            const sorted = sortModels(scopedModels, sortBy);
            const shown = sorted.slice(0, MODEL_PREVIEW);
            const rest = sorted.slice(MODEL_PREVIEW);
            const restTotal = rest.reduce((sum, row) => sum + positive(row && row.totals && row.totals.totalTokens), 0);
            const visibleModels = expanded ? sorted : shown;
            const scopeText = rangeLabelOf(view);

            let content = null;
            if (totalTokens <= 0) {
              let titleKey;
              let hintKey;
              if (view.kind === 'day') { titleKey = 'empty.day.title'; hintKey = 'empty.day.hint'; }
              else if (view.range === 'today') { titleKey = 'empty.today.title'; hintKey = 'empty.today.hint'; }
              else if (view.range === 'allTime') { titleKey = 'empty.total.title'; hintKey = 'empty.total.hint'; }
              else { titleKey = 'empty.range.title'; hintKey = 'empty.range.hint'; }
              content = h(React.Fragment, null,
                h('div', { className: 'tuv-empty' },
                  h('div', { className: 'tuv-empty-art' }, h(TokenMark, { size: 26 })),
                  h('h3', { className: 'tuv-empty-title' }, t(titleKey)),
                  h('p', { className: 'tuv-empty-text' }, t(hintKey))),
                h('section', { className: 'tuv-card tuv-cache-standalone', 'aria-label': t('cache.title') },
                  renderCache(view, stats)));
            } else {
              content = h('div', { className: 'tuv-cards' },
                h('section', { className: 'tuv-card', 'aria-labelledby': 'tuv-composition-title' },
                  h('div', { className: 'tuv-card-head' },
                    h('h3', { id: 'tuv-composition-title', className: 'tuv-card-title' }, t('composition.title')),
                    h('span', { className: 'tuv-card-aside' }, t('composition.total', { value: compactText(totalTokens, lang) }))),
                  h('div', { className: 'tuv-stack', 'aria-hidden': 'true' },
                    components.filter((component) => component.value > 0).map((component) => h('span', {
                      key: component.key, className: 'tuv-stack-seg ' + component.tint,
                      style: { flexGrow: component.value, flexBasis: '0', minWidth: '2px' },
                    }))),
                  h('ul', { className: 'tuv-comp-list' },
                    components.map((component) => h('li', { key: component.key, className: 'tuv-comp-row' },
                      h('div', { className: 'tuv-comp-line' },
                        h('div', { className: 'tuv-comp-key' },
                          h('span', { className: 'tuv-swatch ' + component.tint, 'aria-hidden': 'true' }),
                          h('span', null, t(component.labelKey))),
                        h('div', { className: 'tuv-comp-vals' },
                          h('span', { className: 'tuv-comp-amount' },
                            h('span', { 'aria-hidden': 'true', title: t('hero.tokens', { value: groupInteger(component.value, lang) }) }, compactText(component.value, lang)),
                            h('span', { className: 'tuv-sr' }, t('hero.tokens', { value: groupInteger(component.value, lang) }))),
                          h('span', { className: 'tuv-comp-pct' }, percentOf(component.value, totalTokens)))),
                      h('div', { className: 'tuv-comp-track', 'aria-hidden': 'true' },
                        h('span', {
                          className: 'tuv-comp-fill ' + component.tint,
                          style: { width: (component.value > 0 ? Math.min(100, component.value / totalTokens * 100) : 0) + '%', minWidth: component.value > 0 ? '2px' : '0' },
                        }))))),
                  renderCache(view, stats),
                  h('div', { className: 'tuv-comp-tail' },
                    h('div', { className: 'tuv-insight' },
                      h('span', { className: 'tuv-insight-icon' }, h(Glyph, { name: 'spark', size: 14 })),
                      h('div', { className: 'tuv-insight-body' },
                        h('span', { className: 'tuv-insight-title' }, t('insight.title')),
                        h('span', { className: 'tuv-insight-value' }, t('insight.value', { label: t(largest.labelKey), percent: percentOf(largest.value, totalTokens) })))))),
                h('section', { className: 'tuv-card', 'aria-labelledby': 'tuv-models-title' },
                  h('div', { className: 'tuv-card-head' },
                    h('h3', { id: 'tuv-models-title', className: 'tuv-card-title' }, t('models.title')),
                    h('span', { className: 'tuv-card-aside' }, unitLabel(sorted.length, 'unit.model', 'unit.models', t, lang))),
                  sorted.length > 1 ? h('div', { className: 'tuv-sortbar' },
                    h('span', { className: 'tuv-sort-label' }, t('models.sortLabel')),
                    h('div', { className: 'tuv-miniseg', role: 'group', 'aria-label': t('models.sortLabel') },
                      h('button', { type: 'button', 'aria-pressed': sortBy === 'tokens' ? 'true' : 'false', onClick: () => setSortBy('tokens') }, t('models.sortTokens')),
                      h('button', { type: 'button', 'aria-pressed': sortBy === 'calls' ? 'true' : 'false', onClick: () => setSortBy('calls') }, t('models.sortCalls')))) : null,
                  h('ul', { id: 'tuv-model-list', className: 'tuv-model-list' },
                    visibleModels.map((row, index) => renderModelRow(row, index, totalTokens))),
                  sorted.length > MODEL_PREVIEW ? h('div', { className: 'tuv-models-foot' },
                    !expanded ? h('span', { className: 'tuv-more' }, t('models.more', {
                      count: rest.length,
                      models: t(rest.length === 1 ? 'unit.model' : 'unit.models'),
                      percent: percentOf(restTotal, totalTokens),
                    })) : null,
                    h('button', {
                      type: 'button', className: 'tuv-linkbtn tuv-more-btn',
                      'aria-expanded': expanded ? 'true' : 'false', 'aria-controls': 'tuv-model-list',
                      onClick: () => setExpanded((value) => !value),
                    }, t(expanded ? 'models.collapse' : 'models.expand'))) : null));
            }

            return h(React.Fragment, null,
              h('div', { className: 'tuv-detail-head' },
                h('div', null,
                  h('h2', { className: 'tuv-detail-title' }, t('detail.heading')),
                  h('p', { className: 'tuv-detail-sub' }, t('detail.subheading'))),
                h('span', { className: 'tuv-chip', title: t('detail.scope', { scope: scopeText }) }, scopeText)),
              h('div', { id: 'tuv-usage-panels' }, content));
          }

          function renderFooter() {
            const coverage = data.coverage || {};
            const sourceLabel = data.source === 'usage-ledger' ? t('source.ledger') : t('source.logs');
            const days = positive(coverage.activeDays);
            const coverageText = coverage.from && coverage.to
              ? t('footer.coverage', {
                from: coverage.from, to: coverage.to,
                days: groupInteger(days, lang),
                dayWord: t(days === 1 ? 'unit.activeDay' : 'unit.activeDays'),
              })
              : t('footer.coverageEmpty');
            const updatedText = t('footer.updated', { time: formatTime(data.generatedAt, lang), seconds: REFRESH_MS / 1000 });
            return h('footer', { className: 'tuv-footer' },
              h('div', { className: 'tuv-foot-note' },
                h('span', { className: 'tuv-foot-icon' }, h(Glyph, { name: 'info', size: 14 })),
                h('p', { className: 'tuv-foot-text' }, t('footer.method'))),
              h('div', { className: 'tuv-foot-meta' },
                h('span', { className: 'tuv-foot-source' },
                  h('span', { className: 'tuv-foot-source-dot', 'aria-hidden': 'true' }),
                  t('footer.source', { source: sourceLabel })),
                h('span', { className: 'tuv-foot-item' }, coverageText),
                h('span', { className: 'tuv-foot-item tuv-foot-updated' }, updatedText)));
          }

          let body;
          if (!data && state.failed) body = renderError();
          else if (!data) body = renderSkeleton();
          else {
            const view = resolveScope(data, range, pickedDay);
            const stats = derivedStats(view.totals, view.activeDays);
            body = h(React.Fragment, null,
              state.failed ? renderStale() : null,
              renderRanges(view),
              renderHero(view, stats),
              renderTrend(),
              renderDetails(view, stats),
              renderFooter());
          }

          const wide = !props || props.wide !== false;
          const todayParts = data ? compactParts(positive(data.today && data.today.totalTokens), lang) : null;
          const totalParts = data ? compactParts(positive(data.allTime && data.allTime.totalTokens), lang) : null;
          const todayExact = t('hero.tokens', { value: groupInteger(data ? positive(data.today && data.today.totalTokens) : 0, lang) });
          const totalExact = t('hero.tokens', { value: groupInteger(data ? positive(data.allTime && data.allTime.totalTokens) : 0, lang) });
          const dockAria = data
            ? t('dock.aria', { today: todayExact, total: totalExact })
            : t('dock.aria', { today: state.failed ? t('dock.unavailable') : t('dock.loading'), total: state.failed ? t('dock.unavailable') : t('dock.loading') });
          const dockClass = 'tuv-dock' + (wide ? '' : ' tuv-dock--rail') + (!data && !state.failed ? ' tuv-dock--loading' : '');
          const openDetails = () => {
            setRefreshKey((key) => key + 1);
            setOpen(true);
          };
          const closeDetails = () => setOpen(false);

          function dockAmount(parts) {
            if (!parts) return state.failed ? t('dock.unavailable') : t('dock.loading');
            return h(React.Fragment, null,
              parts.num,
              parts.unit ? h('span', { className: 'tuv-dock-unit' }, parts.unit) : null);
          }

          const dock = h('button', {
            ref: dockRef, type: 'button', className: dockClass, onClick: openDetails,
            'aria-haspopup': 'dialog', 'aria-expanded': open ? 'true' : 'false',
            'aria-label': dockAria, title: wide ? t('dock.open') : dockAria,
          }, wide
            ? [
              h('span', { key: 'head', className: 'tuv-dock-head' },
                h('span', { className: 'tuv-dock-mark' }, h(TokenMark, { size: 15 })),
                h('span', { className: 'tuv-dock-title' }, t('dock.label')),
                h('span', { className: 'tuv-dock-open' }, h(Glyph, { name: 'arrow', size: 13 }))),
              h('span', { key: 'values', className: 'tuv-dock-values' },
                h('span', { className: 'tuv-dock-col' },
                  h('span', { className: 'tuv-dock-key' }, t('dock.today')),
                  h('span', { className: 'tuv-dock-val tuv-dock-val--today' }, dockAmount(todayParts))),
                h('span', { className: 'tuv-dock-col' },
                  h('span', { className: 'tuv-dock-key' }, t('dock.total')),
                  h('span', { className: 'tuv-dock-val' }, dockAmount(totalParts)))),
            ]
            : h(TokenMark, { size: 18 }));

          let dialog = null;
          if (open) {
            const panel = h('div', {
              ref: dialogRef, className: 'tuv-root', role: 'dialog', 'aria-modal': 'true',
              'aria-labelledby': 'tuv-title', tabIndex: -1,
            },
            h('div', { className: 'tuv-shell', 'aria-busy': !data && state.loading ? 'true' : undefined },
              h('header', { className: 'tuv-head' },
                h('div', { className: 'tuv-heading' },
                  h('div', { className: 'tuv-mark' }, h(TokenMark, { size: 26 })),
                  h('div', null,
                    h('p', { className: 'tuv-kicker' }, t('kicker')),
                    h('h1', { id: 'tuv-title', className: 'tuv-title' }, t('title')))),
                h('div', { className: 'tuv-head-actions' },
                  h('span', { className: 'tuv-status', 'data-tone': statusTone, role: 'status', 'aria-live': 'polite' },
                    h('span', { className: 'tuv-status-dot', 'aria-hidden': 'true' }),
                    statusText),
                  h('button', {
                    type: 'button', className: 'tuv-refresh', onClick: manualRefresh,
                    disabled: busy, 'aria-label': t('refresh'), title: t('refresh'),
                  }, h(Glyph, { name: 'refresh', size: 16, className: busy ? 'tuv-spin' : undefined })),
                  h('button', {
                    type: 'button', className: 'tuv-refresh tuv-close', onClick: closeDetails,
                    'aria-label': t('close'), title: t('close'),
                  }, h(Glyph, { name: 'close', size: 16 })))),
              h('p', { className: 'tuv-subtitle' }, t('subtitle')),
              body));
            const overlay = h('div', {
              className: 'tuv-overlay',
              onMouseDown: (event) => { if (event.target === event.currentTarget) closeDetails(); },
            }, panel);
            const Portal = typeof props.useDocumentPortal === 'function' ? props.useDocumentPortal() : null;
            dialog = Portal ? h(Portal, null, overlay) : overlay;
          }

          return h(React.Fragment, null,
            h('style', null, css),
            dock,
            dialog);
        }

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'token-usage-widget',
          order: 15,
          locale: NS,
          label: () => t('view.label'),
        }, UsageView));
      },
    };
    // Pure helpers are attached for unit tests only; this is not part of the plugin contract.
    Object.defineProperty(plugin, '__internals', {
      value: {
        dayTick, sortModels, derivedStats, percentChange, formatDeltaText,
        averageParts, exactAverage, paceSummary, isActiveTotals, resolveScope, validSnapshot,
      },
    });
    return plugin;
  },
});
