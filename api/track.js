// تسجيل الزيارات والتثبيتات
import { kv } from '@vercel/kv';

const TYPES = new Set(['visit', 'install']);
const VID_RE = /^[a-z0-9]{8,64}$/i;

function readBody(req) {
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    return (b && typeof b === 'object') ? b : null;
  } catch (e) { return null; }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });

  const body = readBody(req);
  if (!body || !TYPES.has(body.type)) return res.status(400).json({ ok: false, error: 'bad_request' });

  const vid = typeof body.vid === 'string' && VID_RE.test(body.vid) ? body.vid : '';
  if (body.type === 'visit' && !vid) return res.status(400).json({ ok: false, error: 'missing_vid' });

  try {
    // حماية بسيطة من الإرسال المتكرر: حد 30 طلب بالدقيقة لكل عنوان IP
    const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
    const bucket = 'rl:' + ip + ':' + Math.floor(Date.now() / 60000);
    const hits = await kv.incr(bucket);
    if (hits === 1) await kv.expire(bucket, 70);
    if (hits > 30) return res.status(429).json({ ok: false, error: 'rate_limited' });

    const day = new Date().toISOString().slice(0, 10);
    if (body.type === 'visit') {
      await kv.incr('visits:total');
      await kv.incr('visits:' + day);
      await kv.sadd('visitors', vid);
    } else {
      await kv.incr('installs:total');
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[track] storage error:', err);
    return res.status(500).json({ ok: false, error: 'storage_error' });
  }
}
