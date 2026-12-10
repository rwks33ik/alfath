// يسجل زيارة أو تثبيت التطبيق
import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const day = new Date().toISOString().slice(0, 10);

  if (body.type === 'visit') {
    await kv.incr('visits:total');
    await kv.incr('visits:' + day);
    if (body.vid) await kv.sadd('visitors', String(body.vid).slice(0, 64));
  } else if (body.type === 'install') {
    await kv.incr('installs:total');
  } else {
    return res.status(400).json({ ok: false });
  }
  res.status(200).json({ ok: true });
}
