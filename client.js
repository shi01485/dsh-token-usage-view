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
        'subtitle': '今日消耗与历史累计，一目了然。',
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
        'hero.region': '今日与累计 Token 用量',
        'total.window': '统计窗口',
        'unit.call': '次调用',
        'unit.calls': '次调用',
        'unit.model': '个模型',
        'unit.models': '个模型',
        'unit.activeDay': '个活跃日',
        'unit.activeDays': '个活跃日',
        'detail.heading': '用量拆解',
        'detail.subheading': '按 Token 消耗查看构成与模型分布',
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
        'subtitle': "Today's consumption and cumulative usage at a glance.",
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
        'hero.region': 'Today and cumulative token usage',
        'total.window': 'Coverage',
        'unit.call': 'call',
        'unit.calls': 'calls',
        'unit.model': 'model',
        'unit.models': 'models',
        'unit.activeDay': 'active day',
        'unit.activeDays': 'active days',
        'detail.heading': 'Usage breakdown',
        'detail.subheading': 'Token composition and model distribution',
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
      },
    };

    const COMPONENTS = [
      { key: 'inputTokens', labelKey: 'comp.input', tint: 'tuv-tint-1' },
      { key: 'outputTokens', labelKey: 'comp.output', tint: 'tuv-tint-2' },
      { key: 'cacheReadTokens', labelKey: 'comp.cacheRead', tint: 'tuv-tint-3' },
      { key: 'cacheWriteTokens', labelKey: 'comp.cacheWrite', tint: 'tuv-tint-4' },
    ];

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

    function validSnapshot(value) {
      return Boolean(value && typeof value === 'object'
        && value.today && typeof value.today === 'object'
        && value.allTime && typeof value.allTime === 'object'
        && value.models && Array.isArray(value.models.today) && Array.isArray(value.models.allTime)
        && typeof value.todayKey === 'string');
    }

    return {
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
          const [scope, setScope] = React.useState('today');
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

          function renderHero() {
            const today = data.today || {};
            const total = data.allTime || {};
            const todayTotal = positive(today.totalTokens);
            const allTotal = positive(total.totalTokens);
            const todayCalls = positive(today.calls);
            const allCalls = positive(total.calls);
            const todayModels = Array.isArray(data.models.today) ? data.models.today.length : 0;
            const allModels = Array.isArray(data.models.allTime) ? data.models.allTime.length : 0;
            const todayCompact = compactParts(todayTotal, lang);
            const totalCompact = compactParts(allTotal, lang);
            const shareRatio = allTotal > 0 ? Math.min(100, Math.max(0, todayTotal / allTotal * 100)) : 0;
            const shareText = percentOf(todayTotal, allTotal);
            const coverage = data.coverage || {};
            return h('section', { className: 'tuv-hero-grid', 'aria-label': t('hero.region') },
              h('article', { className: 'tuv-hero tuv-hero--today', 'aria-labelledby': 'tuv-today-title' },
                h('div', { className: 'tuv-hero-top' },
                  h('h2', { id: 'tuv-today-title', className: 'tuv-hero-title' },
                    h('span', { className: 'tuv-hero-ico' }, h(Glyph, { name: 'sun', size: 14 })),
                    t('today.title')),
                  h('span', { className: 'tuv-chip' }, data.todayKey || '—')),
                h('div', { className: 'tuv-amount' },
                  h('span', { className: 'tuv-amount-num' }, todayCompact.num),
                  todayCompact.unit ? h('span', { className: 'tuv-amount-unit' }, todayCompact.unit) : null),
                h('div', { className: 'tuv-hero-exact' }, t('hero.tokens', { value: groupInteger(todayTotal, lang) })),
                h('div', { className: 'tuv-hero-stats' },
                  h('span', { className: 'tuv-stat' }, h('strong', null, groupInteger(todayCalls, lang)), ' ', t(todayCalls === 1 ? 'unit.call' : 'unit.calls')),
                  h('span', { className: 'tuv-stat-sep', 'aria-hidden': 'true' }),
                  h('span', { className: 'tuv-stat' }, h('strong', null, groupInteger(todayModels, lang)), ' ', t(todayModels === 1 ? 'unit.model' : 'unit.models'))),
                h('div', { className: 'tuv-hero-bottom' },
                  h('div', { className: 'tuv-share-head' },
                    h('span', null, t('hero.share')),
                    h('span', { className: 'tuv-share-value' }, shareText)),
                  h('div', { className: 'tuv-share-track', 'aria-hidden': 'true' },
                    h('span', { className: 'tuv-share-fill', style: { width: shareRatio + '%', minWidth: todayTotal > 0 ? '3px' : '0' } })))),
              h('article', { className: 'tuv-hero tuv-hero--total', 'aria-labelledby': 'tuv-total-title' },
                h('div', { className: 'tuv-hero-top' },
                  h('h2', { id: 'tuv-total-title', className: 'tuv-hero-title' },
                    h('span', { className: 'tuv-hero-ico' }, h(Glyph, { name: 'layers', size: 14 })),
                    t('total.title')),
                  h('span', { className: 'tuv-chip' }, coverage.from ? t('hero.since', { date: shortDay(coverage.from, lang, data.todayKey) }) : t('hero.noRange'))),
                h('div', { className: 'tuv-amount' },
                  h('span', { className: 'tuv-amount-num' }, totalCompact.num),
                  totalCompact.unit ? h('span', { className: 'tuv-amount-unit' }, totalCompact.unit) : null),
                h('div', { className: 'tuv-hero-exact' }, t('hero.tokens', { value: groupInteger(allTotal, lang) })),
                h('div', { className: 'tuv-hero-stats' },
                  h('span', { className: 'tuv-stat' }, h('strong', null, groupInteger(allCalls, lang)), ' ', t(allCalls === 1 ? 'unit.call' : 'unit.calls')),
                  h('span', { className: 'tuv-stat-sep', 'aria-hidden': 'true' }),
                  h('span', { className: 'tuv-stat' }, h('strong', null, groupInteger(allModels, lang)), ' ', t(allModels === 1 ? 'unit.model' : 'unit.models'))),
                h('div', { className: 'tuv-window' },
                  h('span', null, t('total.window')),
                  h('span', { className: 'tuv-window-value' }, coverage.from && coverage.to ? coverage.from + ' → ' + coverage.to : '—'))));
          }

          function renderDetails() {
            const isToday = scope === 'today';
            const scoped = isToday ? (data.today || {}) : (data.allTime || {});
            const totalTokens = positive(scoped.totalTokens);
            const scopedModels = (isToday ? data.models.today : data.models.allTime) || [];
            const components = COMPONENTS.map((component) => ({
              ...component,
              value: positive(scoped[component.key]),
            }));
            const largest = components.reduce((best, component) => component.value > best.value ? component : best, components[0]);
            const shown = scopedModels.slice(0, 5);
            const rest = scopedModels.slice(5);
            const restTotal = rest.reduce((sum, row) => sum + positive(row && row.totals && row.totals.totalTokens), 0);

            let content = null;
            if (totalTokens <= 0) {
              content = h('div', { className: 'tuv-empty' },
                h('div', { className: 'tuv-empty-art' }, h(TokenMark, { size: 26 })),
                h('h3', { className: 'tuv-empty-title' }, t(isToday ? 'empty.today.title' : 'empty.total.title')),
                h('p', { className: 'tuv-empty-text' }, t(isToday ? 'empty.today.hint' : 'empty.total.hint')));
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
                  h('div', { className: 'tuv-insight' },
                    h('span', { className: 'tuv-insight-icon' }, h(Glyph, { name: 'spark', size: 14 })),
                    h('div', { className: 'tuv-insight-body' },
                      h('span', { className: 'tuv-insight-title' }, t('insight.title')),
                      h('span', { className: 'tuv-insight-value' }, t('insight.value', { label: t(largest.labelKey), percent: percentOf(largest.value, totalTokens) }))))),
                h('section', { className: 'tuv-card', 'aria-labelledby': 'tuv-models-title' },
                  h('div', { className: 'tuv-card-head' },
                    h('h3', { id: 'tuv-models-title', className: 'tuv-card-title' }, t('models.title')),
                    h('span', { className: 'tuv-card-aside' }, unitLabel(scopedModels.length, 'unit.model', 'unit.models', t, lang))),
                  h('ul', { className: 'tuv-model-list' },
                    shown.map((row, index) => {
                      const totals = row && row.totals ? row.totals : {};
                      const value = positive(totals.totalTokens);
                      const calls = positive(totals.calls);
                      const ratio = totalTokens > 0 ? Math.min(100, value / totalTokens * 100) : 0;
                      const provider = row && row.provider ? String(row.provider) : '—';
                      const model = row && row.model ? String(row.model) : '—';
                      return h('li', { key: provider + '/' + model + '/' + index, className: 'tuv-model' },
                        h('div', { className: 'tuv-model-top' },
                          h('div', { className: 'tuv-model-info' },
                            h('div', { className: 'tuv-model-name-line' },
                              h('span', { className: 'tuv-model-name', title: model }, model),
                              h('span', { className: 'tuv-provider', title: provider }, provider)),
                            h('div', { className: 'tuv-model-calls' }, unitLabel(calls, 'unit.call', 'unit.calls', t, lang))),
                          h('div', { className: 'tuv-model-amount' },
                            h('span', { className: 'tuv-model-value' },
                              h('span', { 'aria-hidden': 'true', title: t('hero.tokens', { value: groupInteger(value, lang) }) }, compactText(value, lang)),
                              h('span', { className: 'tuv-sr' }, t('hero.tokens', { value: groupInteger(value, lang) }))),
                            h('span', { className: 'tuv-model-pct' }, percentOf(value, totalTokens)))),
                        h('div', { className: 'tuv-model-track', 'aria-hidden': 'true' },
                          h('span', { className: 'tuv-model-fill', style: { width: ratio + '%', minWidth: value > 0 ? '2px' : '0' } })));
                    })),
                  rest.length > 0 ? h('p', { className: 'tuv-more' }, t('models.more', {
                    count: rest.length,
                    models: t(rest.length === 1 ? 'unit.model' : 'unit.models'),
                    percent: percentOf(restTotal, totalTokens),
                  })) : null));
            }

            return h(React.Fragment, null,
              h('div', { className: 'tuv-detail-head' },
                h('div', null,
                  h('h2', { className: 'tuv-detail-title' }, t('detail.heading')),
                  h('p', { className: 'tuv-detail-sub' }, t('detail.subheading'))),
                h('div', { className: 'tuv-seg', role: 'group', 'aria-label': t('scope.label') },
                  h('button', { type: 'button', 'aria-pressed': isToday ? 'true' : 'false', 'aria-controls': 'tuv-usage-panels', onClick: () => setScope('today') }, t('scope.today')),
                  h('button', { type: 'button', 'aria-pressed': isToday ? 'false' : 'true', 'aria-controls': 'tuv-usage-panels', onClick: () => setScope('total') }, t('scope.total')))),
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
            body = h(React.Fragment, null,
              state.failed ? renderStale() : null,
              renderHero(),
              renderDetails(),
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
  },
});
