// إحصائيات لوحة المشرف - محمية بتسجيل دخول (المستخدم وكلمة المرور من متغيرات البيئة)
import { kv } from '@vercel/kv';

function authed(req) {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ') || !process.env.ADMIN_PASS) return false;
  const [u, p] = Buffer.from(h.slice(6), 'base64').toString().split(':');
  return u === process.env.ADMIN_USER && p === process.env.ADMIN_PASS;
}

export default async function handler(req, res) {
  if (!authed(req)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="ddmin"');
    return res.status(401).json({ ok: false });
  }
  const days = [];
  for (let i = 13; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));

  const [visits, installs, unique, ...daily] = await Promise.all([
    kv.get('visits:total'), kv.get('installs:total'), kv.scard('visitors'),
    ...days.map((d) => kv.get('visits:' + d))
  ]);

  res.status(200).json({
    visits: visits || 0,
    installs: installs || 0,
    uniqueVisitors: unique || 0,
    daily: days.map((d, i) => ({ day: d, count: daily[i] || 0 }))
  });
}
