// Shared helpers. Talks to Upstash Redis over REST (no npm packages needed).
const DB = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const TOTAL = 1000;
const PRIZES = require('./_catalog.json').prizes;                 // built from cats.csv
const PRIZE_OF = Object.fromEntries(PRIZES.map(p => [p.cat, p]));
const COLORS = ['#ff5d73','#ff9f1c','#ffd23f','#2ec27e','#00b4d8','#4361ee','#9d4edd','#f72585','#80b918','#06d6a0','#ff7b00','#7209b7'];

async function redis(cmds) {
  if (!DB || !TOKEN) throw new Error('NO_DB');
  const r = await fetch(DB + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('db ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result; });
}
const obj = a => { const o = {}; for (let i = 0; i < (a || []).length; i += 2) o[a[i]] = a[i + 1]; return o; };

function catFor(seed, btn) {            // same seed -> same shuffle, so no need to store 1000 numbers
  let s = seed >>> 0; const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const a = Array.from({ length: TOTAL }, (_, i) => i + 1);
  for (let i = TOTAL - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a[btn - 1];
}
const rand = () => String(Math.floor(Math.random() * 2 ** 31));
async function getMeta() {
  let m = obj((await redis([['HGETALL', 'cr:meta']]))[0]);
  if (!m.round) {
    await redis([['HSETNX', 'cr:meta', 'round', '1'], ['HSETNX', 'cr:meta', 'seed', rand()]]);
    m = obj((await redis([['HGETALL', 'cr:meta']]))[0]);
  }
  return { round: +m.round, seed: +m.seed };
}
async function startRound(prev) {       // only the first caller for a given round actually starts the next one
  const [first] = await redis([['HSETNX', 'cr:adv', String(prev), '1']]);
  if (first !== 1) return false;
  await redis([['HSET', 'cr:meta', 'round', String(prev + 1), 'seed', rand()]]);
  return true;
}
async function input(req) {             // works whether or not Vercel already parsed the body
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  let s = ''; for await (const c of req) s += c; try { return JSON.parse(s || '{}'); } catch { return {}; }
}
const send = (res, code, o) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
const okId = id => typeof id === 'string' && /^[a-z0-9]{6,40}$/.test(id);
const wrap = fn => async (req, res) => { try { await fn(req, res); } catch (e) { send(res, 500, { error: e.message === 'NO_DB' ? 'NO_DB' : 'server error' }); } };
module.exports = { PRIZES, PRIZE_OF, redis, obj, catFor, getMeta, startRound, input, send, okId, wrap, TOTAL, COLORS };
