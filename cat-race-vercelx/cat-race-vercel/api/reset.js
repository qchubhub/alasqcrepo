const { redis, getMeta, input, send, okId, wrap } = require('./_lib');
module.exports = wrap(async (req, res) => {
  const b = await input(req); if (!okId(b.id)) return send(res, 400, { error: 'bad id' });
  const meta = await getMeta();
  if (+b.round === meta.round)            // only the first "new round" click counts
    await redis([['HSET', 'cr:meta', 'round', String(meta.round + 1), 'seed', String(Math.floor(Math.random() * 2 ** 31))], ['DEL', 'cr:claims'], ['DEL', 'cr:counts']]);
  send(res, 200, { ok: true });
});
