const { PRIZES, PRIZE_OF, redis, catFor, getMeta, input, send, okId, wrap, TOTAL } = require('./_lib');
// Opening a button reveals the cat behind it. If that cat is on the prize list, the opener wins that prize.
module.exports = wrap(async (req, res) => {
  const b = await input(req), n = Math.floor(+b.btn);
  if (!okId(b.id) || !(n >= 1 && n <= TOTAL)) return send(res, 400, { error: 'bad request' });
  const [me] = await redis([['HGET', 'cr:players', b.id]]); if (!me) return send(res, 400, { error: 'join first' });
  const meta = await getMeta();
  if (+b.round !== meta.round) return send(res, 200, { ok: false, stale: true });
  const pk = `cr:prizes:${meta.round}`;
  const [found] = await redis([['HLEN', pk]]); if (found >= PRIZES.length) return send(res, 200, { ok: false, over: true });
  const c = catFor(meta.seed, n), key = `cr:claims:${meta.round}`;
  const [got] = await redis([['HSETNX', key, String(n), `${b.id}:${c}`], ['EXPIRE', key, '7200']]);
  if (got !== 1) {
    const [who] = await redis([['HGET', key, String(n)]]); const wid = (who || '').slice(0, (who || '').lastIndexOf(':'));
    const [pj] = await redis([['HGET', 'cr:players', wid]]);
    return send(res, 200, { ok: false, by: pj ? JSON.parse(pj).name : 'someone' });
  }
  await redis([['HINCRBY', `cr:counts:${meta.round}`, b.id, '1'], ['EXPIRE', `cr:counts:${meta.round}`, '7200']]);
  const prize = PRIZE_OF[c];
  if (prize) {
    const [ok] = await redis([['HSETNX', pk, String(prize.rank), `${b.id}:${Date.now()}`], ['EXPIRE', pk, '7200']]);
    if (ok === 1) { await redis([['HINCRBY', 'cr:wins', b.id, '1']]); return send(res, 200, { ok: true, c, win: true, rank: prize.rank, name: prize.name }); }
  }
  send(res, 200, { ok: true, c, win: false });
});
