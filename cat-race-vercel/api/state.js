const { redis, obj, getMeta, startRound, send, okId, wrap, TOTAL } = require('./_lib');
const PAUSE = 8000;                       // how long the win/lose screen shows before the next round
module.exports = wrap(async (req, res) => {
  const q = new URL(req.url, 'http://x').searchParams, id = q.get('id'), now = Date.now();
  const guess = +q.get('round') || 0, have = +q.get('have');
  const read = r => [['HLEN', `cr:claims:${r}`], ['HGETALL', 'cr:players'], ['HGETALL', 'cr:seen'], ['HGETALL', `cr:counts:${r}`], ['HGETALL', 'cr:wins'], ['GET', `cr:win:${r}`]];
  const pre = okId(id) ? [['HSET', 'cr:seen', id, String(now)]] : [];
  let r = await redis([...pre, ['HGETALL', 'cr:meta'], ...read(guess)]); r = r.slice(pre.length);
  let m = obj(r[0]); if (!m.round) m = await getMeta();
  const round = +m.round; let rest = r.slice(1);
  if (round !== guess) rest = await redis(read(round));      // client was on an older round: re-read for the right one
  const [len, pl, seen, counts, wins, win] = [rest[0], obj(rest[1]), obj(rest[2]), obj(rest[3]), obj(rest[4]), rest[5]];
  const players = Object.entries(pl).map(([pid, j]) => { const p = JSON.parse(j);
    return { id: pid, name: p.name, color: p.color, count: +counts[pid] || 0, wins: +wins[pid] || 0, online: now - (+seen[pid] || 0) < 8000 }; })
    .filter(p => p.online || p.count > 0 || p.wins > 0);
  const out = { round, total: TOTAL, target: +m.target, players, winner: null, nextIn: 0 };
  if (win) {
    const i = win.lastIndexOf(':'), wid = win.slice(0, i), at = +win.slice(i + 1);
    out.winner = { id: wid, name: pl[wid] ? JSON.parse(pl[wid]).name : 'someone' };
    out.nextIn = Math.max(0, PAUSE - (now - at));
    if (now - at > PAUSE) await startRound(round);           // auto-start the next round
  }
  if (round !== guess || have !== len) {
    const c = obj((await redis([['HGETALL', `cr:claims:${round}`]]))[0]); out.claims = {};
    for (const [b, v] of Object.entries(c)) { const k = v.lastIndexOf(':'); out.claims[b] = { p: v.slice(0, k), c: +v.slice(k + 1) }; }
  }
  send(res, 200, out);
});
