(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AlFathAPI = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var D2R = Math.PI / 180, R2D = 180 / Math.PI;
function sin(d) { return Math.sin(d * D2R); }
function cos(d) { return Math.cos(d * D2R); }
function tan(d) { return Math.tan(d * D2R); }
function asin(x) { return R2D * Math.asin(x); }
function arccot(x) { return R2D * Math.atan(1 / x); }
function fixAngle(a) { a = a - 360 * Math.floor(a / 360); return a; }
function fixHour(a) { a = a - 24 * Math.floor(a / 24); return a; }

function julian(y, m, d) {
  if (m <= 2) { y -= 1; m += 12; }
  var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}
function sunPos(jd) {
  var D = jd - 2451545.0;
  var g = fixAngle(357.529 + 0.98560028 * D);
  var q = fixAngle(280.459 + 0.98564736 * D);
  var L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
  var e = 23.439 - 0.00000036 * D;
  var RA = fixHour(R2D * Math.atan2(cos(e) * sin(L), cos(L)) / 15);
  return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - RA };
}
var METHODS = {
  1: { name: 'جامعة العلوم الإسلامية — كراتشي', fajr: 18, isha: 18 },
  2: { name: 'الجمعية الإسلامية لأمريكا الشمالية', fajr: 15, isha: 15 },
  3: { name: 'رابطة العالم الإسلامي', fajr: 18, isha: 17 },
  4: { name: 'أم القرى — مكة المكرمة', fajr: 18.5, ishaMin: 90 },
  5: { name: 'الهيئة المصرية العامة للمساحة', fajr: 19.5, isha: 17.5 }
};

function isRamadan(y, m, d) {
  try {
    var parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' }).formatToParts(new Date(Date.UTC(y, m - 1, d, 12)));
    for (var i = 0; i < parts.length; i++) if (parts[i].type === 'month') return parts[i].value === '9';
  } catch (e) {}
  return false;
}

function tzOffsetHours(tz, date) {
  try {
    var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    var p = {};
    f.formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
    var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return (asUTC - Math.floor(date.getTime() / 1000) * 1000) / 3600000;
  } catch (e) { return -date.getTimezoneOffset() / 60; }
}

function hhmm(h) {
  var mins = Math.round(fixHour(h) * 60) % 1440;
  var hh = Math.floor(mins / 60), mm = mins % 60;
  return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
}

function calcTimes(y, m, d, lat, lon, tz, methodId) {
  var M = METHODS[methodId] || METHODS[5];
  var tzo = tzOffsetHours(tz, new Date(Date.UTC(y, m - 1, d, 12)));
  var jd0 = julian(y, m, d) - lon / (15 * 24);
  function sp(h) { return sunPos(jd0 + h / 24); }
  function midDay(h) { return fixHour(12 - sp(h).eqt); }
  function angleTime(angle, h, ccw) {
    var decl = sp(h).decl, noon = midDay(h);
    var x = (-sin(angle) - sin(lat) * sin(decl)) / (cos(lat) * cos(decl));
    if (x < -1 || x > 1) return NaN;
    var t = R2D * Math.acos(x) / 15;
    return noon + (ccw ? -t : t);
  }
  function asrTime(h) {
    var decl = sp(h).decl;
    return angleTime(-arccot(1 + tan(Math.abs(lat - decl))), h, false);
  }
  var g = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 }, T = g;
  for (var it = 0; it < 2; it++) {
    T = {
      fajr: angleTime(M.fajr, g.fajr, true),
      sunrise: angleTime(0.833, g.sunrise, true),
      dhuhr: midDay(g.dhuhr),
      asr: asrTime(g.asr),
      maghrib: angleTime(0.833, g.maghrib, false),
      isha: M.ishaMin ? NaN : angleTime(M.isha, g.isha, false)
    };
    Object.keys(T).forEach(function (k) { if (!isNaN(T[k])) g[k] = T[k]; });
  }
  if (M.ishaMin && !isNaN(T.maghrib)) T.isha = T.maghrib + (isRamadan(y, m, d) ? 120 : M.ishaMin) / 60;
  if (!isNaN(T.sunrise) && !isNaN(T.maghrib)) {
    var night = fixHour(T.sunrise - T.maghrib + 24);
    if (isNaN(T.fajr)) T.fajr = T.sunrise - night / 7;
    if (isNaN(T.isha)) T.isha = T.maghrib + night / 7;
  }
  Object.keys(T).forEach(function (k) { if (isNaN(T[k])) T[k] = g[k]; });
  var out = {};
  ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(function (k) {
    out[k] = hhmm(T[k] + tzo - lon / 15);
  });
  return out;
}


function normAr(t) {
  return String(t || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[ٱأإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
    .trim().toLowerCase();
}

function AlFathAPI(opts) {
  opts = opts || {};
  this.baseUrl = String(opts.baseUrl || (typeof location !== 'undefined' && /^https?:/.test(location.origin) ? location.origin : 'https://alfathplatform.vercel.app')).replace(/\/+$/, '');
  this.api = this.baseUrl + '/api/v1';
  this.fetch = opts.fetch || (typeof fetch === 'function' ? fetch.bind(typeof self !== 'undefined' ? self : globalThis) : null);
  this._cache = {};
  this._quran = null;
}

AlFathAPI.prototype.get = function (path) {
  var self = this, url = path.indexOf('http') === 0 ? path : self.api + '/' + path.replace(/^\/+/, '');
  if (!self._cache[url]) {
    self._cache[url] = self.fetch(url).then(function (r) {
      if (!r.ok) throw new Error('AlFathAPI: HTTP ' + r.status + ' for ' + url);
      return r.json();
    }).catch(function (e) { delete self._cache[url]; throw e; });
  }
  return self._cache[url];
};

AlFathAPI.prototype.resource = function (name) {
  return this.get(name.replace(/\.json$/, '') + '.json').then(function (j) { return j.data; });
};

AlFathAPI.prototype.index = function () { return this.get('index.json'); };
AlFathAPI.prototype.surahs = function () { return this.resource('surahs'); };
AlFathAPI.prototype.asmaa = function () { return this.resource('asmaa'); };
AlFathAPI.prototype.reciters = function () { return this.resource('reciters'); };
AlFathAPI.prototype.radios = function () { return this.resource('radios'); };
AlFathAPI.prototype.prophets = function () { return this.resource('prophets'); };
AlFathAPI.prototype.ruqyah = function () { return this.resource('ruqyah'); };
AlFathAPI.prototype.tajweed = function () { return this.resource('tajweed'); };

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

AlFathAPI.prototype.hadith = function (o) {
  o = o || {};
  return this.resource('hadith').then(function (list) {
    if (o.q) {
      var toks = normAr(o.q).split(/\s+/).filter(Boolean);
      list = list.filter(function (h) {
        var n = normAr(h.text + ' ' + h.explanation + ' ' + h.source);
        return toks.every(function (t) { return n.indexOf(t) > -1; });
      });
    }
    return o.limit ? list.slice(0, o.limit) : list;
  });
};
AlFathAPI.prototype.randomHadith = function () { return this.resource('hadith').then(pick); };

AlFathAPI.prototype.azkar = function (category) {
  return this.get('azkar.json').then(function (j) {
    return category ? (j.data.items[category] || []) : j.data;
  });
};

AlFathAPI.prototype.duas = function (category) {
  return this.get('duas.json').then(function (j) {
    return category ? (j.data.items[category] || []) : j.data;
  });
};
AlFathAPI.prototype.randomDua = function () {
  return this.get('duas.json').then(function (j) {
    var all = [];
    Object.keys(j.data.items).forEach(function (k) { j.data.items[k].forEach(function (d) { all.push(Object.assign({ category: k }, d)); }); });
    return pick(all);
  });
};

AlFathAPI.prototype.questions = function (o) {
  o = o || {};
  return this.resource('questions').then(function (list) {
    list = list.slice().sort(function () { return Math.random() - 0.5; });
    return o.count ? list.slice(0, o.count) : list;
  });
};

AlFathAPI.prototype.quran = function () {
  var self = this;
  if (!self._quran) {
    self._quran = self.get('quran.json').then(function (j) { return j.data && j.data.surahs ? j.data.surahs : (j.surahs || j); })
      .catch(function () { return self.get(self.baseUrl + '/quran.json').then(function (j) { return j.data && j.data.surahs ? j.data.surahs : (j.surahs || j); }); });
    self._quran.catch(function () { self._quran = null; });
  }
  return self._quran;
};

AlFathAPI.prototype.surah = function (n) {
  return this.quran().then(function (s) {
    var sr = s[n - 1];
    if (!sr) throw new Error('AlFathAPI: surah ' + n + ' not found');
    return sr;
  });
};

AlFathAPI.prototype.ayah = function (surah, ayah) {
  return this.surah(surah).then(function (sr) {
    var a = (sr.ayahs || []).filter(function (x) { return x.numberInSurah === ayah; })[0];
    if (!a) throw new Error('AlFathAPI: ayah ' + surah + ':' + ayah + ' not found');
    return { surah: surah, surahName: sr.name, ayah: ayah, text: a.text, page: a.page };
  });
};

AlFathAPI.prototype.randomAyah = function () {
  return this.quran().then(function (s) {
    var sr = pick(s), a = pick(sr.ayahs);
    return { surah: sr.number || (s.indexOf(sr) + 1), surahName: sr.name, ayah: a.numberInSurah, text: a.text, page: a.page };
  });
};

AlFathAPI.prototype.search = function (q, o) {
  o = o || {};
  var nq = normAr(q).replace(/ا/g, '');
  return this.quran().then(function (s) {
    var out = [];
    for (var i = 0; i < s.length && out.length < (o.limit || 20); i++) {
      var ay = s[i].ayahs || [];
      for (var j = 0; j < ay.length && out.length < (o.limit || 20); j++) {
        if (normAr(ay[j].text).replace(/ا/g, '').indexOf(nq) > -1) out.push({ surah: s[i].number || (i + 1), surahName: s[i].name, ayah: ay[j].numberInSurah, text: ay[j].text });
      }
    }
    return out;
  });
};

AlFathAPI.prototype.prayerTimes = function (o) {
  o = o || {};
  var d = o.date ? new Date(o.date + 'T12:00:00Z') : new Date();
  var y = o.date ? +o.date.slice(0, 4) : d.getFullYear(), m = o.date ? +o.date.slice(5, 7) : d.getMonth() + 1, day = o.date ? +o.date.slice(8, 10) : d.getDate();
  var tz = o.timeZone || (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'UTC');
  return Promise.resolve({ date: y + '-' + String(m).padStart(2, '0') + '-' + String(day).padStart(2, '0'), method: o.method || 5, timeZone: tz, times: calcTimes(y, m, day, +o.lat, +o.lon, tz, o.method || 5) });
};

AlFathAPI.METHODS = METHODS;
AlFathAPI.calcPrayerTimes = calcTimes;
return AlFathAPI;
});
