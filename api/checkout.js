export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const { block_id, buyer, payment_method } = req.body || {};
  const allowed = ['k0x2l5zwg2r7','gko2945on0l6','kyxoplwqgv8l'];
  if (!allowed.includes(block_id) || !buyer?.email) return res.status(400).json({ error: 'invalid' });
  const r = await fetch('https://api.lynk.id/v1/checkouts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.LYNK_API_KEY}`,
      'Idempotency-Key': crypto.randomUUID(),
    },
    body: JSON.stringify({ block_id, quantity: 1, payment_method: payment_method || 'QRIS', buyer }),
  });
  const data = await r.json().catch(() => ({}));
  return res.status(r.status).json(data);
}
