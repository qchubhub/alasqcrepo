const { redis, catFor, getMeta, input, send, okId, wrap, TOTAL } = require('./_lib');
module.exports = wrap(async (req, res) => {
  const b = await input(req), n = Math.floor(+b.btn);
  if (!okId(b.id) || !(n >= 1 && n <= TOTAL)) return send(res, 400, { error: 'bad request' });
  const [me] = await redis([['HGET', 'cr:players', b.id]]); if (!me) return send(res, 400, { error: 'join first' });
  const meta = await getMeta();
  if (+b.round !== meta.round) return send(res, 200, { ok: false, stale: true });
  const c = catFor(meta.seed, n);
  const [won] = await redis([['HSETNX', 'cr:claims', String(n), `${b.id}:${c}`]]);
  if (won === 1) { await redis([['HINCRBY', 'cr:counts', b.id, '1']]); return send(res, 200, { ok: true, c }); }
  const [who] = await redis([['HGET', 'cr:claims', String(n)]]);
  const [pj] = await redis([['HGET', 'cr:players', (who || '').slice(0, (who || '').lastIndexOf(':'))]]);
  send(res, 200, { ok: false, by: pj ? JSON.parse(pj).name : 'someone' });
});
