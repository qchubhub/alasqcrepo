const { getMeta, startRound, input, send, okId, wrap } = require('./_lib');
module.exports = wrap(async (req, res) => {
  const b = await input(req); if (!okId(b.id)) return send(res, 400, { error: 'bad id' });
  const meta = await getMeta();
  if (+b.round === meta.round) await startRound(meta.round);   // only the first click counts
  send(res, 200, { ok: true });
});
