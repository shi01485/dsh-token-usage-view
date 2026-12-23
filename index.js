import { UsageLedger } from './usage.js';

export const inject = ['connection'];

export function apply(ctx, options = {}) {
  const ledger = options.ledger || new UsageLedger({ dshHome: options.dshHome });
  void ledger.init().catch(() => {});

  ctx.effect(() => {
    if (typeof ctx.on !== 'function') return () => {};
    const dispose = ctx.on('session/event', (session, event) => {
      void ledger.observe(session, event).catch(() => {});
    });
    return () => {
      if (typeof dispose === 'function') dispose();
      void ledger.close().catch(() => {});
    };
  });

  ctx.effect(() => ctx.connection.fetch.register({
    path: '/api/token-usage-view/read',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request) {
      let body;
      try {
        body = await request.json();
      } catch {
        return new Response('Invalid request', { status: 400 });
      }
      if (!body || body.method !== 'token-usage-view/read' || typeof body.rpcId !== 'string') {
        return new Response('Invalid request', { status: 400 });
      }
      const headers = { 'Cache-Control': 'no-store' };
      try {
        const value = await ledger.snapshot();
        return Response.json({ type: 'server-response', rpcId: body.rpcId, result: { ok: true, value } }, { headers });
      } catch (error) {
        return Response.json({
          type: 'server-response',
          rpcId: body.rpcId,
          result: { ok: false, error: { code: 'token-usage-unavailable', message: error instanceof Error ? error.message : 'Unable to read token usage.' } },
        }, { headers });
      }
    },
  }));
}
