// إحصائيات لوحة المشرف - محمية بتسجيل دخول (المستخدم وكلمة المرور من متغيرات البيئة)
import { kv } from '@vercel/kv';

function authed(req) {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ') || !process.env.ADMIN_PASS || !process.env.ADMIN_USER) return false;
  const [u, p] = Buffer.from(h.slice(6), 'base64').toString().split(':');
  return u === process.env.ADMIN_USER && p === process.env.ADMIN_PASS;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ ok: false });
  if (!authed(req)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="ddmin"');
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  try {
    const days = [];
    for (let i = 13; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
    const [visits, installs, unique, ...daily] = await Promise.all([
      kv.get('visits:total'), kv.get('installs:total'), kv.scard('visitors'),
      ...days.map((d) => kv.get('visits:' + d))
    ]);
    return res.status(200).json({
      ok: true,
      visits: Number(visits) || 0,
      installs: Number(installs) || 0,
      uniqueVisitors: Number(unique) || 0,
      daily: days.map((d, i) => ({ day: d, count: Number(daily[i]) || 0 }))
    });
  } catch (err) {
    console.error('[stats] storage error:', err);
    return res.status(500).json({ ok: false, error: 'storage_error' });
  }
}
