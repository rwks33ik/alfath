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


module.exports = { METHODS: METHODS, calcTimes: calcTimes, tzOffsetHours: tzOffsetHours };
