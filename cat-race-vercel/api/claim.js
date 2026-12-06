const { redis, catFor, getMeta, input, send, okId, wrap, TOTAL } = require('./_lib');
// Opening a button reveals the cat behind it. Opening the one that matches the target wins the round.
module.exports = wrap(async (req, res) => {
  const b = await input(req), n = Math.floor(+b.btn);
  if (!okId(b.id) || !(n >= 1 && n <= TOTAL)) return send(res, 400, { error: 'bad request' });
  const [me] = await redis([['HGET', 'cr:players', b.id]]); if (!me) return send(res, 400, { error: 'join first' });
  const meta = await getMeta();
  if (+b.round !== meta.round) return send(res, 200, { ok: false, stale: true });
  const [won0] = await redis([['GET', `cr:win:${meta.round}`]]); if (won0) return send(res, 200, { ok: false, over: true });
  const c = catFor(meta.seed, n), key = `cr:claims:${meta.round}`;
  const [got] = await redis([['HSETNX', key, String(n), `${b.id}:${c}`], ['EXPIRE', key, '7200']]);
  if (got !== 1) {
    const [who] = await redis([['HGET', key, String(n)]]); const wid = (who || '').slice(0, (who || '').lastIndexOf(':'));
    const [pj] = await redis([['HGET', 'cr:players', wid]]);
    return send(res, 200, { ok: false, by: pj ? JSON.parse(pj).name : 'someone' });
  }
  await redis([['HINCRBY', `cr:counts:${meta.round}`, b.id, '1'], ['EXPIRE', `cr:counts:${meta.round}`, '7200']]);
  let win = false;
  if (c === meta.target) {
    const [ok] = await redis([['SET', `cr:win:${meta.round}`, `${b.id}:${Date.now()}`, 'NX', 'EX', '7200']]);
    if (ok === 'OK') { win = true; await redis([['HINCRBY', 'cr:wins', b.id, '1']]); }
  }
  send(res, 200, { ok: true, c, win });
});
