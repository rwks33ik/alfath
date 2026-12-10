const fs = require('fs');
const path = require('path');
const { calcTimes, METHODS } = require('./_lib/prayer.js');

const ROOT = process.cwd();
const jsonCache = {};
let quranCache = null;

function send(res, status, body, cache) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Cache-Control', cache || 'public, max-age=3600, s-maxage=86400');
  res.end(JSON.stringify(body));
}

function envelope(resource, data, extra) {
  return Object.assign({ api: 'Al-Fath API', version: 'v1', resource: resource }, extra || {}, { data: data });
}

function normAr(t) {
  return String(t || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[ٱأإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .trim().toLowerCase();
}

function readData(name) {
  if (!jsonCache[name]) jsonCache[name] = JSON.parse(fs.readFileSync(path.join(ROOT, 'apidata', 'v1', name), 'utf8'));
  return jsonCache[name];
}

async function loadQuran(req) {
  if (quranCache) return quranCache;
  let j;
  try {
    j = JSON.parse(fs.readFileSync(path.join(ROOT, 'quran.json'), 'utf8'));
  } catch (e) {
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const r = await fetch(proto + '://' + req.headers.host + '/quran.json');
    if (!r.ok) throw new Error('quran.json not found');
    j = await r.json();
  }
  quranCache = (j.data && j.data.surahs) || j.surahs || j;
  return quranCache;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function int(v) { const n = parseInt(v, 10); return Number.isFinite(n) ? n : NaN; }
function first(v) { return Array.isArray(v) ? v[0] : v; }

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') return send(res, 204, {}, 'no-store');
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'method_not_allowed' }, 'no-store');

  const q = req.query || {};
  const route = first(q.route);

  try {
    if (route === 'index') {
      const host = req.headers['x-forwarded-host'] || req.headers.host;
      const proto = req.headers['x-forwarded-proto'] || 'https';
      const origin = proto + '://' + host;
      const idx = JSON.parse(JSON.stringify(readData('index.json')));
      idx.baseUrl = origin + '/api/v1';
      idx.docs = origin + '/';
      idx.openapi = origin + '/api/v1/openapi.json';
      idx.sdk = origin + '/api/v1/sdk.js';
      return send(res, 200, idx);
    }

    if (route === 'ayah') {
      const s = int(first(q.s)), a = int(first(q.a));
      const quran = await loadQuran(req);
      const sr = quran[s - 1];
      const ay = sr && (sr.ayahs || []).find((x) => x.numberInSurah === a);
      if (!ay) return send(res, 404, { error: 'not_found', message: 'ayah not found' });
      return send(res, 200, envelope('ayah', { surah: s, surahName: sr.name, ayah: a, text: ay.text, page: ay.page }));
    }

    if (route === 'surah') {
      const n = int(first(q.n));
      const quran = await loadQuran(req);
      const sr = quran[n - 1];
      if (!sr) return send(res, 404, { error: 'not_found', message: 'surah not found' });
      return send(res, 200, envelope('surah', { number: n, name: sr.name, count: (sr.ayahs || []).length, ayahs: sr.ayahs }));
    }

    if (route === 'search') {
      const raw = first(q.q) || '';
      const term = normAr(raw).replace(/ا/g, '');
      if (term.length < 2) return send(res, 400, { error: 'bad_request', message: 'q must be at least 2 characters' }, 'no-store');
      const limit = Math.min(100, int(first(q.limit)) || 20);
      const quran = await loadQuran(req);
      const out = [];
      for (let i = 0; i < quran.length && out.length < limit; i++) {
        const ays = quran[i].ayahs || [];
        for (let j = 0; j < ays.length && out.length < limit; j++) {
          if (normAr(ays[j].text).replace(/ا/g, '').indexOf(term) > -1) out.push({ surah: quran[i].number || i + 1, surahName: quran[i].name, ayah: ays[j].numberInSurah, text: ays[j].text });
        }
      }
      return send(res, 200, envelope('search', out, { query: raw, count: out.length }));
    }

    if (route === 'random') {
      const type = first(q.type);
      const nocache = 'no-store';
      if (type === 'ayah') {
        const quran = await loadQuran(req);
        const sr = pick(quran), ay = pick(sr.ayahs);
        return send(res, 200, envelope('random/ayah', { surah: sr.number || quran.indexOf(sr) + 1, surahName: sr.name, ayah: ay.numberInSurah, text: ay.text, page: ay.page }), nocache);
      }
      if (type === 'hadith') return send(res, 200, envelope('random/hadith', pick(readData('hadith.json').data)), nocache);
      if (type === 'question') return send(res, 200, envelope('random/question', pick(readData('questions.json').data)), nocache);
      if (type === 'dua') {
        const items = readData('duas.json').data.items, all = [];
        Object.keys(items).forEach((k) => items[k].forEach((x) => all.push(Object.assign({ category: k }, x))));
        return send(res, 200, envelope('random/dua', pick(all)), nocache);
      }
      return send(res, 404, { error: 'not_found', message: 'type must be ayah, hadith, dua or question' }, 'no-store');
    }

    if (route === 'prayer') {
      const lat = parseFloat(first(q.lat)), lon = parseFloat(first(q.lon));
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return send(res, 400, { error: 'bad_request', message: 'lat and lon are required' }, 'no-store');
      const method = int(first(q.method)) || 5;
      if (!METHODS[method]) return send(res, 400, { error: 'bad_request', message: 'method must be 1-5' }, 'no-store');
      const date = first(q.date) || new Date().toISOString().slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return send(res, 400, { error: 'bad_request', message: 'date must be YYYY-MM-DD' }, 'no-store');
      const tz = first(q.tz) || 'UTC';
      try { new Intl.DateTimeFormat('en', { timeZone: tz }); } catch (e) { return send(res, 400, { error: 'bad_request', message: 'invalid tz' }, 'no-store'); }
      const times = calcTimes(+date.slice(0, 4), +date.slice(5, 7), +date.slice(8, 10), lat, lon, tz, method);
      return send(res, 200, envelope('prayer-times', { date: date, method: method, methodName: METHODS[method].name, timeZone: tz, latitude: lat, longitude: lon, times: times }));
    }
  } catch (e) {
    return send(res, 500, { error: 'server_error', message: String((e && e.message) || e) }, 'no-store');
  }

  return send(res, 404, { error: 'not_found', message: 'unknown endpoint' }, 'no-store');
};
