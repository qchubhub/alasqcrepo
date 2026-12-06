const { redis, obj, getMeta, send, okId, wrap, TOTAL } = require('./_lib');
module.exports = wrap(async (req, res) => {
  const q = new URL(req.url, 'http://x').searchParams, id = q.get('id'), now = Date.now();
  const cmds = [['HGETALL', 'cr:meta'], ['HLEN', 'cr:claims'], ['HGETALL', 'cr:players'], ['HGETALL', 'cr:seen'], ['HGETALL', 'cr:counts']];
  if (okId(id)) cmds.unshift(['HSET', 'cr:seen', id, String(now)]);
  const r = await redis(cmds); if (okId(id)) r.shift();
  let m = obj(r[0]); if (!m.round) { const g = await getMeta(); m = { round: g.round }; }
  const len = r[1], pl = obj(r[2]), seen = obj(r[3]), counts = obj(r[4]);
  const players = Object.entries(pl).map(([pid, j]) => { const p = JSON.parse(j); return { id: pid, name: p.name, color: p.color, count: +counts[pid] || 0, online: now - (+seen[pid] || 0) < 8000 }; })
    .filter(p => p.online || p.count > 0);
  const out = { round: +m.round, total: TOTAL, players };
  if (+q.get('round') !== +m.round || +q.get('have') !== len) {
    const c = obj((await redis([['HGETALL', 'cr:claims']]))[0]); out.claims = {};
    for (const [b, v] of Object.entries(c)) { const i = v.lastIndexOf(':'); out.claims[b] = { p: v.slice(0, i), c: +v.slice(i + 1) }; }
  }
  send(res, 200, out);
});
