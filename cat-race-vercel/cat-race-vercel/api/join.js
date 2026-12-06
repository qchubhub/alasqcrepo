const { redis, input, send, okId, wrap, COLORS } = require('./_lib');
module.exports = wrap(async (req, res) => {
  const b = await input(req); if (!okId(b.id)) return send(res, 400, { error: 'bad id' });
  const name = String(b.name || 'Cat Fan').replace(/[<>]/g, '').trim().slice(0, 16) || 'Cat Fan';
  const [old, n] = await redis([['HGET', 'cr:players', b.id], ['HLEN', 'cr:players']]);
  const color = old ? JSON.parse(old).color : COLORS[n % COLORS.length];
  await redis([['HSET', 'cr:players', b.id, JSON.stringify({ name, color })], ['HSET', 'cr:seen', b.id, String(Date.now())]]);
  send(res, 200, { ok: true, color });
});
