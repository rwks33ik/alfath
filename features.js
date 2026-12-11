/* =====================================================================
   منصة الفتح — features.js
   إشعار الآية العشوائية · أوقات الصلاة والموقع والأذان · التجويد · التفسير
   · تطوير الأحاديث والأسئلة
   يُحمَّل بعد script.js
   ===================================================================== */
window.AlFath = window.AlFath || {};

/* ---------------------------------------------------------------------
   1) أدوات مشتركة + التنسيقات
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';

  AF.$ = function (id) { return document.getElementById(id); };

  AF.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  AF.lsGet = function (key, def) {
    try {
      var v = localStorage.getItem(key);
      return v == null ? def : JSON.parse(v);
    } catch (e) { return def; }
  };
  AF.lsSet = function (key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  };

  AF.toAr = function (n) {
    return Number(n).toLocaleString('ar-EG', { useGrouping: false });
  };

  AF.fetchJSON = function (url, ms) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var t = ctrl ? setTimeout(function () { ctrl.abort(); }, ms || 9000) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : {}).then(function (r) {
      if (t) clearTimeout(t);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }, function (e) { if (t) clearTimeout(t); throw e; });
  };

  AF.copy = function (text, okMsg) {
    var done = function () { if (window.toast) toast(okMsg || 'تم النسخ ✅'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { AF.legacyCopy(text); done(); });
    } else { AF.legacyCopy(text); done(); }
  };
  AF.legacyCopy = function (text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  };

  AF.share = function (text) {
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); }
    else { AF.copy(text, 'تم نسخ النص للمشاركة ✅'); }
  };

  // إشعار نظام (يعمل على أندرويد عبر Service Worker)
  AF.systemNotify = function (title, body, tag) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      var opts = {
        body: body, tag: tag || 'alfath', dir: 'rtl', lang: 'ar',
        icon: 'https://i.ibb.co/Q3vhB1T7/f4ec39633936.jpg',
        vibrate: [200, 100, 200], requireInteraction: false
      };
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function (reg) {
          if (reg && reg.showNotification) reg.showNotification(title, opts);
          else new Notification(title, opts);
        }).catch(function () { try { new Notification(title, opts); } catch (e) {} });
      } else { new Notification(title, opts); }
    } catch (e) {}
  };

  // فتح قسم من داخل الكود
  AF.install = function () {
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (standalone) { if (window.toast) toast('✅ التطبيق مثبّت ويعمل الآن'); return; }
    if (typeof deferredPrompt !== 'undefined' && deferredPrompt) { installApp(); return; }
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (window.toast) toast(ios ? '📱 من Safari: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»' : '📱 من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»');
  };

  AF.go = function (id, title, desc, icon) {
    if (typeof window.showSection === 'function') window.showSection(id, title, desc, icon);
  };

  /* التنسيقات: تستخدم متغيرات الموقع (--primary, --surface ...) مع قيم احتياطية */
  var css = [
    '.ax-card{background:var(--surface,#111827);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:22px;padding:16px;margin-bottom:14px}',
    '.ax-hero{border-radius:26px;padding:20px 18px;text-align:center;margin-bottom:16px;border:1px solid var(--border,rgba(255,255,255,.1));background:linear-gradient(135deg,rgba(212,175,55,.16),rgba(212,175,55,.04))}',
    '.ax-hero i.ax-hero-ico{font-size:2.2rem;color:var(--primary,#D4AF37)}',
    '.ax-hero h2{margin:8px 0 4px;color:var(--primary,#D4AF37);font-size:1.25rem}',
    '.ax-hero p{margin:0;color:var(--text-muted,#94a3b8);font-size:.85rem;line-height:1.7}',
    '.ax-wrap{padding:0 20px 24px}',
    '.ax-chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;margin:0 -2px;scrollbar-width:none}',
    '.ax-chips::-webkit-scrollbar{display:none}',
    '.ax-chip{flex:0 0 auto;border:1px solid var(--border,rgba(255,255,255,.12));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);padding:8px 14px;border-radius:999px;font-size:.82rem;cursor:pointer;font-family:inherit;white-space:nowrap}',
    '.ax-chip[aria-pressed="true"],.ax-chip.on{background:var(--primary,#D4AF37);color:#000;border-color:transparent;font-weight:700}',
    '.ax-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--border,rgba(255,255,255,.12));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);padding:9px 16px;border-radius:999px;cursor:pointer;font-family:inherit;font-size:.85rem}',
    '.ax-btn.primary{background:var(--primary,#D4AF37);color:#000;border-color:transparent;font-weight:700}',
    '.ax-btn:disabled{opacity:.45;cursor:default}',
    '.ax-input{width:100%;box-sizing:border-box;padding:13px 15px;background:var(--surface-2,#1e293b);border:1px solid var(--border,rgba(255,255,255,.12));border-radius:16px;color:var(--text,#e2e8f0);font-family:inherit;font-size:.95rem;outline:none}',
    '.ax-input:focus{border-color:var(--primary,#D4AF37)}',
    '.ax-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
    '.ax-muted{color:var(--text-muted,#94a3b8);font-size:.8rem}',
    '.ax-ayah{font-family:"Amiri","Noto Naskh Arabic",serif;font-size:1.35rem;line-height:2.1;text-align:center;color:var(--primary,#D4AF37)}',
    '.ax-pill{display:inline-block;padding:3px 11px;border-radius:999px;background:rgba(212,175,55,.14);color:var(--primary,#D4AF37);font-family:"Amiri",serif;font-size:1.1rem;margin:3px}',
    '.ax-tag{display:inline-block;padding:2px 10px;border-radius:999px;background:var(--surface-2,#1e293b);color:var(--text-muted,#94a3b8);font-size:.72rem}',
    '.ax-title{font-weight:800;color:var(--text,#e2e8f0);margin:0 0 6px}',
    '.ax-loading{text-align:center;padding:26px;color:var(--text-muted,#94a3b8)}',
    '.ax-err{background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.35);color:#fca5a5;border-radius:16px;padding:12px 14px;font-size:.85rem;line-height:1.7}',
    '#mainHeader{display:none !important;padding:0}',
    '#dateBtn{position:relative}',
    '.dt-badge{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:var(--primary,#D4AF37);color:#1a1405;font-size:.6rem;font-weight:800;display:grid;place-items:center;line-height:1;box-sizing:border-box;border:2px solid var(--bg,#0B1220)}',
    '#dateBtn[aria-expanded="true"]{border-color:var(--primary,#D4AF37);color:var(--primary,#D4AF37)}',
    '.date-pop{position:fixed;z-index:335;width:min(270px,calc(100vw - 24px));box-sizing:border-box;background:var(--surface,#111827);border:1px solid var(--border,rgba(255,255,255,.12));border-radius:20px;padding:14px;box-shadow:0 18px 50px rgba(0,0,0,.45);direction:rtl;opacity:0;transform:translateY(-6px) scale(.97);transform-origin:var(--ox,50%) 0;transition:opacity .18s,transform .18s;pointer-events:none}',
    '.date-pop[hidden]{display:none}',
    '.date-pop.in{opacity:1;transform:none;pointer-events:auto}',
    '.date-pop::before{content:"";position:absolute;top:-7px;left:var(--cx,50%);width:12px;height:12px;margin-left:-6px;background:var(--surface,#111827);border-top:1px solid var(--border,rgba(255,255,255,.12));border-left:1px solid var(--border,rgba(255,255,255,.12));transform:rotate(45deg)}',
    '.dp-day{text-align:center;font-weight:800;font-size:1.05rem;color:var(--primary,#D4AF37);margin-bottom:10px}',
    '.dp-row{display:flex;align-items:center;gap:12px;padding:10px;border-radius:14px;background:var(--surface-2,#1e293b);margin-top:8px}',
    '.dp-ic{flex:0 0 34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(212,175,55,.14);color:var(--primary,#D4AF37)}',
    '.dp-txt small{display:block;font-size:.7rem;color:var(--text-muted,#94a3b8)}',
    '.dp-txt b{display:block;font-size:.95rem;font-weight:800;color:var(--text,#e2e8f0)}',
    '@media (prefers-reduced-motion:reduce){.date-pop{transition:opacity .1s}}',
    '.brand-footer-card.ax-bar{margin:0 20px 10px;padding:12px 16px;gap:0;border-radius:var(--r-lg,18px)}',
    '.ax-bar summary{cursor:pointer;font-weight:700;font-size:.9rem;color:var(--text,#e2e8f0);list-style-position:inside}',
    '.ax-bar code{font-family:ui-monospace,Menlo,Consolas,monospace}',
    /* إشعار الآية العشوائية */
    '.ax-notify{position:fixed;z-index:9999;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translate(-50%,-140%);width:min(94vw,440px);box-sizing:border-box;background:var(--surface,#111827);color:var(--text,#e2e8f0);border:1px solid var(--primary,#D4AF37);border-radius:22px;padding:14px 16px 16px;box-shadow:0 18px 50px rgba(0,0,0,.45);transition:transform .55s cubic-bezier(.2,.9,.25,1.1),opacity .4s;opacity:0;direction:rtl;overflow:hidden}',
    '.ax-notify.in{transform:translate(-50%,0);opacity:1}',
    '.ax-n-head{display:flex;align-items:center;gap:8px;margin-bottom:8px}',
    '.ax-n-day{font-weight:800;color:var(--primary,#D4AF37);font-size:.95rem;display:flex;align-items:center;gap:6px}',
    '.ax-n-wish{font-size:.72rem;color:var(--text-muted,#94a3b8)}',
    '.ax-n-close{margin-inline-start:auto;border:0;background:transparent;color:var(--text-muted,#94a3b8);font-size:1.05rem;cursor:pointer;padding:4px 6px}',
    '.ax-n-ayah{font-family:"Amiri","Noto Naskh Arabic",serif;font-size:1.22rem;line-height:2;text-align:center;margin:4px 0}',
    '.ax-n-ref{text-align:center;font-size:.76rem;color:var(--text-muted,#94a3b8);margin-bottom:10px}',
    '.ax-n-actions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}',
    '.ax-n-actions button{border:1px solid var(--border,rgba(255,255,255,.14));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);border-radius:999px;padding:7px 14px;font-size:.78rem;cursor:pointer;font-family:inherit}',
    '.ax-n-actions button.p{background:var(--primary,#D4AF37);color:#000;border-color:transparent;font-weight:700}',
    '.ax-n-barwrap{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.08)}',
    '.ax-n-bar{height:100%;width:100%;background:var(--primary,#D4AF37);float:right}',
    '@media (prefers-reduced-motion:reduce){.ax-notify{transition:opacity .2s}.ax-notify.in{transform:translate(-50%,0)}}',
    /* بانر تشغيل الأذان */
    '.ax-adhan-banner{position:fixed;z-index:10000;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 86px);transform:translateX(-50%);width:min(94vw,420px);box-sizing:border-box;background:linear-gradient(135deg,#0f766e,#115e59);color:#fff;border-radius:22px;padding:14px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 18px 50px rgba(0,0,0,.5);direction:rtl}',
    '.ax-adhan-banner .t{flex:1;line-height:1.5}',
    '.ax-adhan-banner b{display:block;font-size:1rem}',
    '.ax-adhan-banner small{opacity:.85}',
    '.ax-adhan-banner button{border:0;background:#fff;color:#0f766e;font-weight:800;border-radius:999px;padding:9px 16px;cursor:pointer;font-family:inherit}',
    /* بطاقات الصلاة */
    '.ax-pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}',
    '.ax-p{position:relative;background:var(--surface,#111827);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:20px;padding:12px 6px 10px;text-align:center}',
    '.ax-p.next{border-color:var(--primary,#D4AF37);box-shadow:0 0 0 1px var(--primary,#D4AF37) inset}',
    '.ax-p.done{opacity:.55}',
    '.ax-p .n{font-weight:800;margin:4px 0 2px}',
    '.ax-p .t{color:var(--primary,#D4AF37);font-weight:800;font-size:1.02rem;direction:ltr}',
    '.ax-p .bell{margin-top:6px;border:0;background:transparent;color:var(--text-muted,#94a3b8);cursor:pointer;font-size:.95rem;padding:4px 8px}',
    '.ax-p .bell.on{color:#10B981}',
    '.ax-next{border-radius:28px;padding:20px 16px;text-align:center;margin-bottom:16px;color:#000;background:linear-gradient(135deg,var(--primary,#D4AF37),#B49025)}',
    '.ax-next .lbl{font-size:.85rem;opacity:.8}',
    '.ax-next .nm{font-size:1.9rem;font-weight:900;margin:2px 0}',
    '.ax-next .tm{font-size:1.15rem;font-weight:800}',
    '.ax-next .cd{display:inline-block;margin-top:12px;background:rgba(0,0,0,.22);padding:8px 22px;border-radius:999px;font-size:1.7rem;font-weight:800;font-family:ui-monospace,Menlo,monospace;direction:ltr;letter-spacing:1px}',
    '.ax-sw{position:relative;width:52px;height:30px;border-radius:999px;border:0;background:#475569;cursor:pointer;transition:background .2s;flex:0 0 auto}',
    '.ax-sw::after{content:"";position:absolute;top:3px;right:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .2s}',
    '.ax-sw[aria-checked="true"]{background:#10B981}',
    '.ax-sw[aria-checked="true"]::after{transform:translateX(-22px)}',
    '.ax-line{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid var(--border,rgba(255,255,255,.08))}',
    '.ax-line:last-child{border-bottom:0}',
    '.ax-select{background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);border:1px solid var(--border,rgba(255,255,255,.12));border-radius:12px;padding:8px 10px;font-family:inherit}',
    /* التجويد / التفسير / الأحاديث */
    '.ax-acc{border:1px solid var(--border,rgba(255,255,255,.1));background:var(--surface,#111827);border-radius:20px;margin-bottom:10px;overflow:hidden}',
    '.ax-acc>button{width:100%;display:flex;align-items:center;gap:10px;text-align:right;background:transparent;border:0;color:var(--text,#e2e8f0);padding:14px 16px;cursor:pointer;font-family:inherit;font-size:.95rem;font-weight:700}',
    '.ax-acc>button .ico{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(212,175,55,.14);color:var(--primary,#D4AF37);flex:0 0 auto}',
    '.ax-acc>button .chev{margin-inline-start:auto;transition:transform .25s;color:var(--text-muted,#94a3b8)}',
    '.ax-acc.open>button .chev{transform:rotate(-90deg)}',
    '.ax-acc .body{display:none;padding:0 16px 16px;line-height:1.9;font-size:.9rem}',
    '.ax-acc.open .body{display:block}',
    '.ax-ex{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:8px 12px;margin-top:6px;background:var(--surface-2,#1e293b);border-radius:14px}',
    '.ax-ex .w{font-family:"Amiri",serif;font-size:1.2rem;color:var(--primary,#D4AF37)}',
    '.ax-ex .r{font-size:.74rem;color:var(--text-muted,#94a3b8);text-align:left}',
    '.ax-tip{margin-top:10px;padding:10px 12px;border-radius:14px;background:rgba(16,185,129,.1);border-right:3px solid #10B981;font-size:.82rem}',
    '.ax-opt{display:block;width:100%;text-align:right;margin-top:8px;padding:12px 14px;border-radius:16px;border:1px solid var(--border,rgba(255,255,255,.12));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);cursor:pointer;font-family:inherit;font-size:.92rem}',
    '.ax-opt.ok{background:rgba(16,185,129,.2);border-color:#10B981}',
    '.ax-opt.bad{background:rgba(239,68,68,.18);border-color:#EF4444}',
    '.ax-prog{height:6px;border-radius:999px;background:var(--surface-2,#1e293b);overflow:hidden;margin:10px 0}',
    '.ax-prog>i{display:block;height:100%;background:var(--primary,#D4AF37);transition:width .3s}',
    '.ax-tafbody{line-height:2;font-size:.95rem;white-space:normal;word-break:break-word}',
    '.ax-hit{padding:12px 14px;border-radius:16px;background:var(--surface-2,#1e293b);margin-top:8px;cursor:pointer}',
    '.ax-hit .a{font-family:"Amiri",serif;font-size:1.1rem;line-height:1.9}',
    '.ax-hit mark{background:var(--primary,#D4AF37);color:#000;border-radius:5px;padding:0 3px}'
  ].join('\n');

  var st = document.createElement('style');
  st.id = 'alfath-features-css';
  st.textContent = css;
  document.head.appendChild(st);

  // فتح/إغلاق الأكورديون
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ax-acc > button');
    if (b) b.parentElement.classList.toggle('open');
  });

  // فتح الصوت بعد أول لمسة (سياسة المتصفحات للتشغيل التلقائي)
  AF.audioUnlocked = false;
  var SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
  function unlock() {
    if (AF.audioUnlocked) return;
    AF.audioUnlocked = true;
    try {
      var a = new Audio(SILENT); a.volume = 0;
      var p = a.play(); if (p && p.catch) p.catch(function () {});
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) { AF._ctx = AF._ctx || new AC(); if (AF._ctx.resume) AF._ctx.resume(); }
    } catch (e) {}
  }
  ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(function (ev) {
    document.addEventListener(ev, unlock, { once: true, passive: true });
  });
})(window.AlFath);


(function (AF) {
  'use strict';
  var pop, btn;

  function place() {
    var r = btn.getBoundingClientRect(), w = pop.offsetWidth, vw = document.documentElement.clientWidth;
    var left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, vw - w - 12));
    var cx = r.left + r.width / 2 - left;
    pop.style.top = (r.bottom + 10) + 'px';
    pop.style.left = left + 'px';
    pop.style.setProperty('--cx', cx + 'px');
    pop.style.setProperty('--ox', cx + 'px');
  }

  function open() {
    if (typeof updateDates === 'function') updateDates();
    pop.hidden = false;
    place();
    requestAnimationFrame(function () { pop.classList.add('in'); });
    btn.setAttribute('aria-expanded', 'true');
  }

  function close() {
    if (pop.hidden) return;
    pop.classList.remove('in');
    btn.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (!pop.classList.contains('in')) pop.hidden = true; }, 200);
  }

  function boot() {
    pop = document.getElementById('datePop');
    btn = document.getElementById('dateBtn');
    if (!pop || !btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (pop.hidden || !pop.classList.contains('in')) open(); else close();
    });
    document.addEventListener('click', function (e) { if (!pop.hidden && !pop.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function () { if (!pop.hidden) place(); });
    window.addEventListener('scroll', close, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.AlFath);


/* ---------------------------------------------------------------------
   2) إشعار الآية العشوائية (بديل الرسائل اليومية)
      يظهر دقيقة كاملة ثم يختفي، ويكتب اسم اليوم (مثل: الجمعة)
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var KEY = 'alfath.notify.v2';
  var DURATION = 60000; // دقيقة
  var cfg = Object.assign({ on: false, every: 15, sys: false }, AF.lsGet(KEY, {}));
  var el = null, hideTimer = null, nextTimer = null, endAt = 0, remaining = DURATION, current = null;

  // آيات احتياطية إذا تعذّر قراءة quran.json
  var FALLBACK = [
    ['أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', 13, 28],
    ['فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا', 94, 5],
    ['وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ', 65, 2],
    ['فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', 2, 152],
    ['لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا', 2, 286],
    ['وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ', 93, 5],
    ['إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', 2, 153],
    ['وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', 65, 3],
    ['ادْعُونِي أَسْتَجِبْ لَكُمْ', 40, 60],
    ['وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ', 57, 4],
    ['قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ', 39, 53],
    ['وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ', 7, 156],
    ['وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ', 11, 115],
    ['وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ', 3, 139],
    ['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 2, 201],
    ['وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ', 2, 45],
    ['إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ', 26, 62],
    ['فَاصْبِرْ صَبْرًا جَمِيلًا', 70, 5],
    ['وَاللَّهُ خَيْرٌ حَافِظًا ۖ وَهُوَ أَرْحَمُ الرَّاحِمِينَ', 12, 64],
    ['أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ', 39, 36],
    ['وَقُل رَّبِّ زِدْنِي عِلْمًا', 20, 114],
    ['إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا', 4, 103],
    ['حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', 3, 173],
    ['وَأَقِمِ الصَّلَاةَ لِذِكْرِي', 20, 14],
    ['وَلَذِكْرُ اللَّهِ أَكْبَرُ', 29, 45]
  ];

  function surahName(n) {
    return (typeof SURAHS_FULL !== 'undefined' && SURAHS_FULL[n - 1] && SURAHS_FULL[n - 1].name) || ('سورة ' + n);
  }

  function pickFallback() {
    var f = FALLBACK[Math.floor(Math.random() * FALLBACK.length)];
    return { text: f[0], surah: f[1], ayah: f[2], page: null };
  }

  async function pickAyah() {
    try {
      if (typeof getLocalQuran !== 'function') throw new Error('no local quran');
      var data = await getLocalQuran();
      for (var i = 0; i < 25; i++) {
        var s = data[Math.floor(Math.random() * data.length)];
        if (!s || !s.ayahs || !s.ayahs.length) continue;
        var a = s.ayahs[Math.floor(Math.random() * s.ayahs.length)];
        var num = a.numberInSurah;
        var text = String(a.text || '').trim();
        var sn = s.number || (data.indexOf(s) + 1);
        if (num === 1 && sn !== 1 && typeof splitBismillah === 'function') {
          var sp = splitBismillah(text);
          if (sp) text = sp.rest;
        }
        if (!text || text.length > 210) continue;
        return { text: text, surah: sn, ayah: num, page: a.page || null };
      }
    } catch (e) { /* نستخدم الاحتياطي */ }
    return pickFallback();
  }

  function dayInfo() {
    var d = new Date();
    var day = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(d);
    var wd = d.getDay();
    var wish = 'يومٌ عامرٌ بذكر الله.';
    var icon = 'fa-sun';
    if (wd === 5) { wish = 'جمعة مباركة — أكثروا من الصلاة على النبي ﷺ'; icon = 'fa-mosque'; }
    else if (wd === 1 || wd === 4) { wish = 'من أيام صيام النافلة'; icon = 'fa-moon'; }
    var hijri = '';
    try {
      hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) {}
    return { day: day, wish: wish, icon: icon, hijri: hijri };
  }

  function sysAllowed() { return 'Notification' in window && Notification.permission === 'granted'; }

  function sendSystem(c) {
    var info = dayInfo();
    AF.systemNotify('﴿ آية ليوم ' + info.day + ' ﴾', c.text + '\n— سورة ' + surahName(c.surah) + ' · الآية ' + AF.toAr(c.ayah), 'alfath-ayah');
  }

  function build() {
    if (el) return el;
    el = document.createElement('div');
    el.className = 'ax-notify';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
    el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pause(); });
    el.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') resume(); });
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', resume);
    el.addEventListener('click', onClick);
    return el;
  }

  function render() {
    var info = dayInfo();
    var ref = 'سورة ' + surahName(current.surah) + ' · الآية ' + AF.toAr(current.ayah);
    el.innerHTML =
      '<div class="ax-n-head">' +
        '<span class="ax-n-day"><i class="fas ' + info.icon + '"></i> يوم ' + AF.esc(info.day) + '</span>' +
        '<span class="ax-n-wish">' + AF.esc(info.wish) + '</span>' +
        '<button class="ax-n-close" data-a="close" aria-label="إغلاق"><i class="fas fa-xmark"></i></button>' +
      '</div>' +
      '<div class="ax-n-ayah">﴿ ' + AF.esc(current.text) + ' ﴾</div>' +
      '<div class="ax-n-ref">' + AF.esc(ref) + (info.hijri ? ' &nbsp;•&nbsp; ' + AF.esc(info.hijri) : '') + '</div>' +
      '<div class="ax-n-barwrap"><div class="ax-n-bar" id="axNBar"></div></div>';
  }

  function arm(ms) {
    var bar = AF.$('axNBar');
    clearTimeout(hideTimer);
    remaining = ms;
    endAt = Date.now() + ms;
    if (bar) {
      bar.style.transition = 'none';
      bar.style.width = (ms / DURATION * 100) + '%';
      void bar.offsetWidth;
      bar.style.transition = 'width ' + ms + 'ms linear';
      bar.style.width = '0%';
    }
    hideTimer = setTimeout(hide, ms);
  }
  function pause() {
    if (!hideTimer || !el) return;
    clearTimeout(hideTimer); hideTimer = null;
    remaining = Math.max(500, endAt - Date.now());
    var bar = AF.$('axNBar');
    if (bar && bar.parentElement) {
      var w = bar.getBoundingClientRect().width / bar.parentElement.getBoundingClientRect().width * 100;
      bar.style.transition = 'none';
      bar.style.width = w + '%';
    }
  }
  function resume() {
    if (hideTimer || !el || !el.classList.contains('in')) return;
    arm(remaining);
  }

  function hide() {
    clearTimeout(hideTimer); hideTimer = null;
    if (el) {
      el.classList.remove('in');
      var node = el;
      setTimeout(function () { if (node && node.parentNode && !node.classList.contains('in')) node.innerHTML = ''; }, 700);
    }
    scheduleNext();
  }

  function scheduleNext() {
    clearTimeout(nextTimer);
    if (!cfg.on || !cfg.every) return;
    nextTimer = setTimeout(function () { show(false); }, cfg.every * 60000);
  }

  async function show(force) {
    if (!force && !cfg.on) return;
    if (!force && (document.getElementById('axChat') || document.querySelector('.ax-rd'))) { scheduleNext(); return; } // المساعد مفتوح
    if (document.hidden && !force) {
      if (cfg.sys && sysAllowed()) {
        var c0 = await pickAyah();
        sendSystem(c0);
        scheduleNext();
        return;
      }
      var onVis = function () {
        if (!document.hidden) { document.removeEventListener('visibilitychange', onVis); show(false); }
      };
      document.addEventListener('visibilitychange', onVis);
      return;
    }
    build();
    clearTimeout(nextTimer);
    current = await pickAyah();
    render();
    requestAnimationFrame(function () {
      el.classList.add('in');
      arm(DURATION);
    });
  }

  function onClick(e) {
    var b = e.target.closest('[data-a]');
    if (!b) return;
    var a = b.getAttribute('data-a');
    if (a === 'close') { hide(); }
    else if (a === 'next') { show(true); }
    else if (a === 'copy') {
      AF.copy('﴿ ' + current.text + ' ﴾\n[سورة ' + surahName(current.surah) + ' — الآية ' + current.ayah + ']\n\nمنصة الفتح', 'تم نسخ الآية ✅');
    } else if (a === 'tafseer') {
      var c = current;
      hide();
      if (AF.tafseer && AF.tafseer.open) AF.tafseer.open(c.surah, c.ayah);
    }
  }

  /* الإعدادات */
  function syncSettings() {
    document.querySelectorAll('[data-notify-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String((b.getAttribute('data-notify-set') === 'on') === !!cfg.on));
    });
    document.querySelectorAll('[data-notify-every]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-notify-every')) === Number(cfg.every)));
    });
    document.querySelectorAll('[data-notify-sys]').forEach(function (b) {
      b.setAttribute('aria-pressed', String((b.getAttribute('data-notify-sys') === 'on') === !!cfg.sys));
    });
    var grp = AF.$('notifyEveryGroup');
    if (grp) grp.style.opacity = cfg.on ? '1' : '.45';
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('[data-notify-set]');
    var ev = e.target.closest && e.target.closest('[data-notify-every]');
    var sy = e.target.closest && e.target.closest('[data-notify-sys]');
    if (sy) {
      if (sy.getAttribute('data-notify-sys') === 'off') {
        cfg.sys = false; AF.lsSet(KEY, cfg); syncSettings();
        return;
      }
      if (!('Notification' in window)) { if (window.toast) toast('متصفحك لا يدعم الإشعارات'); return; }
      var done = function (perm) {
        cfg.sys = perm === 'granted'; AF.lsSet(KEY, cfg); syncSettings();
        if (cfg.sys) {
          if (!cfg.on) { cfg.on = true; AF.lsSet(KEY, cfg); syncSettings(); scheduleNext(); }
          AF.systemNotify('منصة الفتح', 'تم تفعيل إشعارات الآيات على شاشة هاتفك 🌿', 'alfath-test');
          if (window.toast) toast('✅ تم التفعيل');
        } else if (window.toast) toast('لم يُمنح إذن الإشعارات. فعّله من إعدادات المتصفح ثم أعد المحاولة');
      };
      if (Notification.permission === 'granted') done('granted');
      else if (Notification.permission === 'denied') done('denied');
      else Notification.requestPermission().then(done);
      return;
    }
    if (s) {
      cfg.on = s.getAttribute('data-notify-set') === 'on';
      AF.lsSet(KEY, cfg); syncSettings();
      if (!cfg.on) { clearTimeout(nextTimer); if (el && el.classList.contains('in')) hide(); }
      else scheduleNext();
    } else if (ev) {
      cfg.every = Number(ev.getAttribute('data-notify-every'));
      AF.lsSet(KEY, cfg); syncSettings();
      if (cfg.on && !(el && el.classList.contains('in'))) scheduleNext();
    }
  });

  AF.notify = {
    showNow: function () { show(true); },
    hide: hide,
    config: cfg
  };

  function boot() {
    syncSettings();
    if (cfg.on) setTimeout(function () { show(false); }, 3500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.AlFath);

/* ---------------------------------------------------------------------
   3) الموقع + أوقات الصلاة (تعمل بدون إنترنت) + منبه الأذان + البوصلة
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  /* ============ الموقع ============ */
  var LOC_KEY = 'alfath.loc';
  var DEFAULT_LOC = { lat: 21.4225, lon: 39.8262, city: 'مكة المكرمة', country: 'السعودية', tz: 'Asia/Riyadh', source: 'default' };

  var CITIES = [
    ['مكة المكرمة', 'السعودية', 21.4225, 39.8262, 'Asia/Riyadh'], ['المدينة المنورة', 'السعودية', 24.4686, 39.6142, 'Asia/Riyadh'],
    ['الرياض', 'السعودية', 24.7136, 46.6753, 'Asia/Riyadh'], ['جدة', 'السعودية', 21.5433, 39.1728, 'Asia/Riyadh'],
    ['الدمام', 'السعودية', 26.4207, 50.0888, 'Asia/Riyadh'], ['أبها', 'السعودية', 18.2164, 42.5053, 'Asia/Riyadh'],
    ['تبوك', 'السعودية', 28.3838, 36.5662, 'Asia/Riyadh'], ['الخرطوم', 'السودان', 15.5007, 32.5599, 'Africa/Khartoum'],
    ['أم درمان', 'السودان', 15.6445, 32.4777, 'Africa/Khartoum'], ['بورتسودان', 'السودان', 19.6158, 37.2164, 'Africa/Khartoum'],
    ['ود مدني', 'السودان', 14.4012, 33.5199, 'Africa/Khartoum'], ['القاهرة', 'مصر', 30.0444, 31.2357, 'Africa/Cairo'],
    ['الإسكندرية', 'مصر', 31.2001, 29.9187, 'Africa/Cairo'], ['دبي', 'الإمارات', 25.2048, 55.2708, 'Asia/Dubai'],
    ['أبوظبي', 'الإمارات', 24.4539, 54.3773, 'Asia/Dubai'], ['الدوحة', 'قطر', 25.2854, 51.531, 'Asia/Qatar'],
    ['الكويت', 'الكويت', 29.3759, 47.9774, 'Asia/Kuwait'], ['المنامة', 'البحرين', 26.2285, 50.586, 'Asia/Bahrain'],
    ['مسقط', 'عُمان', 23.588, 58.3829, 'Asia/Muscat'], ['صنعاء', 'اليمن', 15.3694, 44.191, 'Asia/Aden'],
    ['عدن', 'اليمن', 12.7855, 45.0187, 'Asia/Aden'], ['عمّان', 'الأردن', 31.9454, 35.9284, 'Asia/Amman'],
    ['دمشق', 'سوريا', 33.5138, 36.2765, 'Asia/Damascus'], ['بيروت', 'لبنان', 33.8938, 35.5018, 'Asia/Beirut'],
    ['بغداد', 'العراق', 33.3152, 44.3661, 'Asia/Baghdad'], ['القدس', 'فلسطين', 31.7683, 35.2137, 'Asia/Jerusalem'],
    ['غزة', 'فلسطين', 31.5017, 34.4668, 'Asia/Gaza'], ['تونس', 'تونس', 36.8065, 10.1815, 'Africa/Tunis'],
    ['الجزائر', 'الجزائر', 36.7538, 3.0588, 'Africa/Algiers'], ['الرباط', 'المغرب', 34.0209, -6.8416, 'Africa/Casablanca'],
    ['الدار البيضاء', 'المغرب', 33.5731, -7.5898, 'Africa/Casablanca'], ['طرابلس', 'ليبيا', 32.8872, 13.1913, 'Africa/Tripoli'],
    ['نواكشوط', 'موريتانيا', 18.0735, -15.9582, 'Africa/Nouakchott'], ['مقديشو', 'الصومال', 2.0469, 45.3182, 'Africa/Mogadishu'],
    ['جيبوتي', 'جيبوتي', 11.5721, 43.1456, 'Africa/Djibouti'], ['إسطنبول', 'تركيا', 41.0082, 28.9784, 'Europe/Istanbul'],
    ['لندن', 'المملكة المتحدة', 51.5074, -0.1278, 'Europe/London'], ['باريس', 'فرنسا', 48.8566, 2.3522, 'Europe/Paris'],
    ['نيويورك', 'الولايات المتحدة', 40.7128, -74.006, 'America/New_York'], ['تورنتو', 'كندا', 43.6532, -79.3832, 'America/Toronto'],
    ['كراتشي', 'باكستان', 24.8607, 67.0011, 'Asia/Karachi'], ['كوالالمبور', 'ماليزيا', 3.139, 101.6869, 'Asia/Kuala_Lumpur'],
    ['جاكرتا', 'إندونيسيا', -6.2088, 106.8456, 'Asia/Jakarta']
  ];

  function deviceTz() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; }
  }

  function loadLoc() {
    var l = AF.lsGet(LOC_KEY, null);
    if (l && isFinite(l.lat) && isFinite(l.lon)) return l;
    // ترحيل من النسخة القديمة
    try {
      if (localStorage.getItem('locationDetected') === 'true') {
        var lat = parseFloat(localStorage.getItem('userLat')), lon = parseFloat(localStorage.getItem('userLon'));
        if (isFinite(lat) && isFinite(lon)) {
          l = { lat: lat, lon: lon, city: localStorage.getItem('userCity') || 'موقعي', country: localStorage.getItem('userCountry') || '', tz: deviceTz(), source: 'ip' };
          AF.lsSet(LOC_KEY, l);
          return l;
        }
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_LOC);
  }
  var loc = loadLoc();
  function saveLoc(l) { loc = l; AF.lsSet(LOC_KEY, l); snap = null; }

  function distKm(a, b, c, d) {
    var R = 6371, p = Math.PI / 180;
    var x = Math.sin((c - a) * p / 2), y = Math.sin((d - b) * p / 2);
    var h = x * x + Math.cos(a * p) * Math.cos(c * p) * y * y;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function reverseGeocode(lat, lon) {
    return AF.fetchJSON('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lon + '&localityLanguage=ar', 7000)
      .then(function (j) {
        var city = j.city || j.locality || j.principalSubdivision;
        if (!city) throw new Error('no city');
        return { city: city, country: j.countryName || '' };
      })
      .catch(function () {
        return AF.fetchJSON('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=ar&lat=' + lat + '&lon=' + lon, 7000)
          .then(function (j) {
            var a = j.address || {};
            return { city: a.city || a.town || a.village || a.state || 'موقعك الحالي', country: a.country || '' };
          });
      })
      .catch(function () { return { city: 'موقعك الحالي', country: '' }; });
  }

  function detectGPS(timeout) {
    return new Promise(function (resolve, reject) {
      if (!navigator.geolocation) return reject(new Error('unsupported'));
      navigator.geolocation.getCurrentPosition(function (p) {
        resolve({ lat: p.coords.latitude, lon: p.coords.longitude });
      }, function (err) { reject(err); }, { enableHighAccuracy: false, timeout: timeout || 12000, maximumAge: 10 * 60 * 1000 });
    }).then(function (pos) {
      return reverseGeocode(pos.lat, pos.lon).then(function (n) {
        return { lat: pos.lat, lon: pos.lon, city: n.city, country: n.country, tz: deviceTz(), source: 'gps' };
      });
    });
  }

  function detectIP() {
    function num(v) { return typeof v === 'string' ? parseFloat(v) : v; }
    return AF.fetchJSON('https://ipapi.co/json/', 7000).then(function (j) {
      if (!j || !j.latitude) throw new Error('bad');
      return { lat: num(j.latitude), lon: num(j.longitude), city: j.city || j.region || 'موقعك', country: j.country_name || '', tz: j.timezone || deviceTz(), source: 'ip' };
    }).catch(function () {
      return AF.fetchJSON('https://ipwho.is/?lang=ar', 7000).then(function (j) {
        if (!j || j.success === false || !j.latitude) throw new Error('bad');
        return { lat: num(j.latitude), lon: num(j.longitude), city: j.city || j.region || 'موقعك', country: j.country || '', tz: (j.timezone && j.timezone.id) || deviceTz(), source: 'ip' };
      });
    }).catch(function () {
      return AF.fetchJSON('https://get.geojs.io/v1/ip/geo.json', 7000).then(function (j) {
        if (!j || !j.latitude) throw new Error('bad');
        return { lat: num(j.latitude), lon: num(j.longitude), city: j.city || j.region || 'موقعك', country: j.country || '', tz: j.timezone || deviceTz(), source: 'ip' };
      });
    });
  }

  function applyDetected(l, quiet) {
    var changed = !loc || Math.abs(loc.lat - l.lat) > 0.01 || Math.abs(loc.lon - l.lon) > 0.01 || loc.source !== l.source;
    l.t = Date.now();
    saveLoc(l);
    if (changed) {
      if (!quiet && window.toast) toast('📍 تم تحديد موقعك: ' + l.city + (l.country ? '، ' + l.country : ''));
      renderIfOpen();
      refreshApi();
    }
  }

  /** تحديد الموقع عند أول فتح، وحفظه. لا يقيّد الواجهة ولا يحتاج إنترنت للعرض. */
  function initLocation() {
    if (loc.source === 'manual') return;
    var gpsAsked = AF.lsGet('alfath.gpsAsked', false);
    var gpsDenied = AF.lsGet('alfath.gpsDenied', false);

    function askGps(quiet) {
      if (!navigator.geolocation || gpsDenied) return Promise.resolve();
      AF.lsSet('alfath.gpsAsked', true);
      return detectGPS(12000).then(function (l) { applyDetected(l, quiet); }).catch(function (err) {
        if (err && err.code === 1) AF.lsSet('alfath.gpsDenied', true);
      });
    }

    if (loc.source === 'default') {
      // أول فتح: IP فوراً (بدون إذن) ثم GPS للدقة
      if (navigator.onLine) {
        detectIP().then(function (l) { applyDetected(l, true); }).catch(function () {}).then(function () { return askGps(true); });
      } else {
        // بدون نت: نبقى على الافتراضي ونعيد المحاولة عند عودة الاتصال
        window.addEventListener('online', function once() {
          window.removeEventListener('online', once);
          if (loc.source === 'default') initLocation();
        });
      }
      return;
    }
    if (loc.source === 'ip' && !gpsAsked) { askGps(true); return; }
    if (loc.source === 'gps' && navigator.permissions && navigator.permissions.query) {
      // تحديث صامت إذا السماح ممنوح مسبقاً وتغير موقعك
      navigator.permissions.query({ name: 'geolocation' }).then(function (st) {
        if (st.state === 'granted' && (!loc.t || Date.now() - loc.t > 6 * 3600 * 1000)) {
          detectGPS(10000).then(function (l) {
            if (distKm(loc.lat, loc.lon, l.lat, l.lon) > 15) applyDetected(l, true);
            else { loc.t = Date.now(); saveLoc(loc); }
          }).catch(function () {});
        }
      }).catch(function () {});
    }
  }

  /* ============ حساب المواقيت محلياً ============ */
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

  // 1 كراتشي · 2 أمريكا الشمالية · 3 رابطة العالم الإسلامي · 4 أم القرى · 5 الهيئة المصرية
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

  function nowIn(tz) {
    var d = new Date();
    try {
      var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
      var p = {};
      f.formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      var o = { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second };
      o.secs = o.h * 3600 + o.mi * 60 + o.s;
      o.key = o.y + '-' + (o.m < 10 ? '0' : '') + o.m + '-' + (o.d < 10 ? '0' : '') + o.d;
      return o;
    } catch (e) {
      var o2 = { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), h: d.getHours(), mi: d.getMinutes(), s: d.getSeconds() };
      o2.secs = o2.h * 3600 + o2.mi * 60 + o2.s;
      o2.key = o2.y + '-' + (o2.m < 10 ? '0' : '') + o2.m + '-' + (o2.d < 10 ? '0' : '') + o2.d;
      return o2;
    }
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
    // إن لم يكن حساب العشاء بالزاوية
    if (M.ishaMin && !isNaN(T.maghrib)) T.isha = T.maghrib + (isRamadan(y, m, d) ? 120 : M.ishaMin) / 60;
    // خطوط العرض العالية: قاعدة سُبع الليل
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

  /* ============ الكاش والجلب ============ */
  function methodId() {
    var saved = AF.lsGet('alfath.pmethod', null);
    if (saved && METHODS[saved]) return saved;
    return /سعود|saudi/i.test(loc.country || '') ? 4 : 5;
  }
  function cacheKey(key) {
    return 'alfath.pt.' + key + '.' + loc.lat.toFixed(2) + '.' + loc.lon.toFixed(2) + '.' + methodId();
  }
  function addDays(o, n) {
    var t = new Date(Date.UTC(o.y, o.m - 1, o.d + n));
    var m = t.getUTCMonth() + 1, d = t.getUTCDate();
    return { y: t.getUTCFullYear(), m: m, d: d, key: t.getUTCFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d };
  }
  function getDay(o) {
    var ck = cacheKey(o.key), c = AF.lsGet(ck, null);
    if (c && c.times && c.times.fajr) return c;
    var times = calcTimes(o.y, o.m, o.d, loc.lat, loc.lon, loc.tz || deviceTz(), methodId());
    c = { times: times, src: 'calc' };
    AF.lsSet(ck, c);
    return c;
  }
  function cleanCache() {
    try {
      var today = nowIn(loc.tz || deviceTz()).key;
      var yesterday = addDays(nowIn(loc.tz || deviceTz()), -1).key;
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (k && k.indexOf('alfath.pt.') === 0) {
          var dk = k.split('.')[2];
          if (dk < yesterday) localStorage.removeItem(k);
        }
      }
    } catch (e) {}
  }

  var apiBusy = false;
  function refreshApi() {
    if (!navigator.onLine || apiBusy) return;
    apiBusy = true;
    var o = nowIn(loc.tz || deviceTz());
    var days = [o, addDays(o, 1)];
    var mid = methodId();
    var chain = Promise.resolve(false);
    days.forEach(function (day) {
      chain = chain.then(function (changed) {
        var ck = cacheKey(day.key), cur = AF.lsGet(ck, null);
        if (cur && cur.src === 'api') return changed;
        var dd = (day.d < 10 ? '0' : '') + day.d, mm = (day.m < 10 ? '0' : '') + day.m;
        var url = 'https://api.aladhan.com/v1/timings/' + dd + '-' + mm + '-' + day.y + '?latitude=' + loc.lat + '&longitude=' + loc.lon + '&method=' + mid;
        return AF.fetchJSON(url, 9000).then(function (j) {
          var t = j.data.timings, cl = function (s) { return String(s).split(' ')[0]; };
          var times = { fajr: cl(t.Fajr), sunrise: cl(t.Sunrise), dhuhr: cl(t.Dhuhr), asr: cl(t.Asr), maghrib: cl(t.Maghrib), isha: cl(t.Isha) };
          var diff = !cur || JSON.stringify(cur.times) !== JSON.stringify(times);
          AF.lsSet(ck, { times: times, src: 'api' });
          return changed || diff;
        }).catch(function () { return changed; });
      });
    });
    chain.then(function (changed) {
      apiBusy = false;
      if (changed) { snap = null; renderIfOpen(); }
    });
  }

  /* ============ إعدادات الأذان ============ */
  var ADHAN_KEY = 'alfath.adhan';
  var adhan = Object.assign({
    on: false, sound: 'adhan', vol: 80, vibrate: true, notif: true, pre: 0,
    prayers: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true }
  }, AF.lsGet(ADHAN_KEY, {}));
  adhan.prayers = Object.assign({ fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true }, adhan.prayers || {});
  function saveAdhan() { AF.lsSet(ADHAN_KEY, adhan); }

  // ضع ملفات الأذان في مجلد audio/ ليعمل الأذان بدون إنترنت. الروابط التالية احتياطية.
  var ADHAN_SRC = {
    regular: ['audio/adhan.mp3', 'https://raw.githubusercontent.com/AalianKhan/adhans/master/adhan.mp3', 'https://www.islamcan.com/audio/adhan/azan1.mp3'],
    fajr: ['audio/adhan-fajr.mp3', 'https://raw.githubusercontent.com/AalianKhan/adhans/master/adhan_fajr.mp3', 'https://www.islamcan.com/audio/adhan/fajr-adhan.mp3']
  };

  var PRAYERS = [
    { k: 'fajr', n: 'الفجر', ico: 'fa-moon', adv: 'صلاة الفجر خير من الدنيا وما فيها' },
    { k: 'sunrise', n: 'الشروق', ico: 'fa-sun', adv: 'وقت الشروق، وبعده بنحو ربع ساعة يبدأ وقت صلاة الضحى', noAdhan: true },
    { k: 'dhuhr', n: 'الظهر', ico: 'fa-cloud-sun', adv: 'صلاة الظهر تفتح أبواب الرزق' },
    { k: 'asr', n: 'العصر', ico: 'fa-sun-plant-wilt', adv: 'حافظ على صلاة العصر فإنها الصلاة الوسطى' },
    { k: 'maghrib', n: 'المغرب', ico: 'fa-cloud-moon', adv: 'وقت إجابة الدعاء عند الغروب' },
    { k: 'isha', n: 'العشاء', ico: 'fa-star-and-crescent', adv: 'صلاة العشاء نور في الظلام' }
  ];
  function pInfo(k) { for (var i = 0; i < PRAYERS.length; i++) if (PRAYERS[i].k === k) return PRAYERS[i]; return null; }

  function toSecs(hm) { var p = String(hm).split(':'); return (+p[0]) * 3600 + (+p[1]) * 60; }
  function fmt12(hm) {
    var p = String(hm).split(':'), h = +p[0], m = p[1];
    var ap = h >= 12 ? 'م' : 'ص';
    h = h % 12; if (!h) h = 12;
    return h + ':' + m + ' ' + ap;
  }

  /* ============ تشغيل الأذان ============ */
  var adhanEl = null, tok = 0, banner = null;
  function getEl() {
    if (!adhanEl) { adhanEl = new Audio(); adhanEl.preload = 'none'; }
    adhanEl.volume = Math.max(0, Math.min(1, adhan.vol / 100));
    return adhanEl;
  }
  function removeBanner() { if (banner && banner.parentNode) banner.remove(); banner = null; }
  function stopAdhan() {
    tok++;
    if (adhanEl) { try { adhanEl.pause(); adhanEl.currentTime = 0; } catch (e) {} }
    removeBanner();
  }
  function showBanner(title, sub, needTap, onTap) {
    removeBanner();
    banner = document.createElement('div');
    banner.className = 'ax-adhan-banner';
    banner.innerHTML = '<i class="fas fa-mosque" style="font-size:1.6rem"></i><div class="t"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div><button type="button">' + (needTap ? 'اضغط للتشغيل' : 'إيقاف') + '</button>';
    banner.querySelector('button').addEventListener('click', function () {
      if (needTap && onTap) onTap(); else stopAdhan();
    });
    document.body.appendChild(banner);
  }

  function chime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = AF._ctx || (AF._ctx = new AC());
      if (ctx.resume) ctx.resume();
      var notes = [523.25, 659.25, 783.99, 659.25, 523.25, 783.99, 1046.5];
      var t0 = ctx.currentTime + 0.05;
      notes.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        var st = t0 + i * 0.55;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(Math.max(0.02, adhan.vol / 100 * 0.35), st + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.52);
        o.connect(g); g.connect(ctx.destination);
        o.start(st); o.stop(st + 0.55);
      });
      setTimeout(removeBanner, notes.length * 550 + 400);
    } catch (e) {}
  }

  function tryPlay(urls, i, label) {
    if (i >= urls.length) { chime(); return; }
    var my = ++tok, el = getEl();
    var advance = function () { if (my === tok) tryPlay(urls, i + 1, label); };
    el.onerror = advance;
    el.onended = function () { if (my === tok) removeBanner(); };
    el.src = urls[i];
    var p;
    try { el.load(); p = el.play(); } catch (e) { advance(); return; }
    if (p && p.catch) p.catch(function (err) {
      if (my !== tok) return;
      if (err && err.name === 'NotAllowedError') {
        showBanner('حان الآن ' + label, 'المتصفح منع التشغيل التلقائي — اضغط للتشغيل', true, function () { tryPlay(urls, i, label); showBanner('أذان ' + label, 'جارٍ التشغيل…', false); });
      } else advance();
    });
  }

  function playAdhan(key, label) {
    stopAdhan();
    showBanner('حان الآن موعد ' + label, 'اضغط لإيقاف الأذان', false);
    if (adhan.sound === 'off') { setTimeout(removeBanner, 8000); return; }
    if (adhan.sound === 'chime') { chime(); return; }
    var urls = (key === 'fajr' ? ADHAN_SRC.fajr.concat(ADHAN_SRC.regular) : ADHAN_SRC.regular).slice();
    tryPlay(urls, 0, label);
  }

  function triggerAdhan(k) {
    var p = pInfo(k), label = 'صلاة ' + p.n;
    if (window.toast) toast('🕌 حان وقت ' + label + ' — ' + loc.city + '\n' + p.adv);
    if (adhan.notif) AF.systemNotify('🕌 حان وقت ' + label, loc.city + ' — ' + p.adv, 'adhan-' + k);
    if (adhan.vibrate && navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
    playAdhan(k, label);
  }

  /* ============ المجدول (كل ثانية) ============ */
  var snap = null, schedTimer = null;
  function getSnap(n) {
    if (!snap || snap.key !== n.key) snap = { key: n.key, times: getDay(n).times };
    return snap;
  }
  function firedGet() {
    var f = AF.lsGet('alfath.adhan.fired', null), today = nowIn(loc.tz || deviceTz()).key;
    if (!f || f.key !== today) f = { key: today, list: [] };
    return f;
  }
  function tick() {
    if (!adhan.on) return;
    var n = nowIn(loc.tz || deviceTz()), s = getSnap(n);
    PRAYERS.forEach(function (p) {
      if (p.noAdhan || !adhan.prayers[p.k]) return;
      var t = toSecs(s.times[p.k]);
      var diff = n.secs - t;
      var f = firedGet();
      if (adhan.pre > 0) {
        var d2 = n.secs - (t - adhan.pre * 60), id2 = 'pre_' + p.k;
        if (d2 >= 0 && d2 < 90 && f.list.indexOf(id2) < 0) {
          f.list.push(id2); AF.lsSet('alfath.adhan.fired', f);
          var msg = 'بقي ' + AF.toAr(adhan.pre) + ' دقيقة على أذان ' + p.n;
          if (window.toast) toast('⏰ ' + msg);
          if (adhan.notif) AF.systemNotify('⏰ ' + msg, loc.city, 'pre-' + p.k);
        }
      }
      if (diff >= 0 && diff < 90 && f.list.indexOf(p.k) < 0) {
        f.list.push(p.k); AF.lsSet('alfath.adhan.fired', f);
        triggerAdhan(p.k);
      }
    });
  }
  function startScheduler() {
    clearInterval(schedTimer);
    schedTimer = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  }

  /* ============ واجهة أوقات الصلاة ============ */
  var viewTimer = null;
  var SRC_LABEL = { gps: '📍 GPS', ip: '🌐 حسب الإنترنت', manual: '✍️ يدوي', default: '⚠️ افتراضي — حدّد موقعك' };

  function isOpen() { return !!$('axPrayer'); }
  function renderIfOpen() { if (isOpen()) renderPrayer(); }

  function nextInfo(n, today) {
    var list = PRAYERS.map(function (p) { return { p: p, t: toSecs(today.times[p.k]) }; });
    for (var i = 0; i < list.length; i++) if (list[i].t > n.secs) return { idx: i, p: list[i].p, left: list[i].t - n.secs, time: today.times[list[i].p.k] };
    var tm = getDay(addDays(n, 1));
    var ft = tm.times.fajr;
    return { idx: -1, p: PRAYERS[0], left: 86400 - n.secs + toSecs(ft), time: ft, tomorrow: true };
  }

  function pad(x) { return (x < 10 ? '0' : '') + x; }
  function fmtLeft(sec) {
    sec = Math.max(0, sec);
    return pad(Math.floor(sec / 3600)) + ':' + pad(Math.floor(sec % 3600 / 60)) + ':' + pad(sec % 60);
  }

  function dateLine(n) {
    var g = '', h = '';
    try { g = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: loc.tz || undefined }).format(new Date()); } catch (e) {}
    try { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: loc.tz || undefined }).format(new Date()); } catch (e) {}
    return g + (h ? ' · ' + h : '');
  }

  function renderPrayer() {
    var c = $('dynamicView');
    if (!c) return;
    var n = nowIn(loc.tz || deviceTz());
    var day = getDay(n), nx = nextInfo(n, day);
    var offline = !navigator.onLine;
    var srcNote = day.src === 'api' ? 'مزامَنة من الإنترنت' : (offline ? 'محسوبة محلياً — بدون إنترنت' : 'محسوبة محلياً');
    qibla = bearingTo(loc.lat, loc.lon);

    var grid = PRAYERS.map(function (p, i) {
      var isNext = !nx.tomorrow && nx.idx === i || (nx.tomorrow && i === 0);
      var done = !nx.tomorrow && i < nx.idx;
      var bell = p.noAdhan ? '' :
        '<button type="button" class="bell ' + (adhan.prayers[p.k] ? 'on' : '') + '" data-px="bell:' + p.k + '" aria-label="تنبيه ' + p.n + '"><i class="fas ' + (adhan.prayers[p.k] ? 'fa-bell' : 'fa-bell-slash') + '"></i></button>';
      return '<div class="ax-p' + (isNext ? ' next' : '') + (done ? ' done' : '') + '">' +
        '<i class="fas ' + p.ico + '" style="color:var(--primary,#D4AF37)"></i>' +
        '<div class="n">' + p.n + '</div><div class="t">' + fmt12(day.times[p.k]) + '</div>' + bell + '</div>';
    }).join('');

    var perm = ('Notification' in window) ? Notification.permission : 'unsupported';
    var methodOpts = Object.keys(METHODS).map(function (id) {
      return '<option value="' + id + '"' + (+id === methodId() ? ' selected' : '') + '>' + METHODS[id].name + '</option>';
    }).join('');

    c.innerHTML =
      '<div class="ax-wrap" id="axPrayer">' +
        '<div class="ax-card" style="text-align:center">' +
          '<div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">' +
            '<i class="fas fa-location-dot" style="color:var(--primary,#D4AF37)"></i>' +
            '<strong style="color:var(--primary,#D4AF37)">' + esc(loc.city) + (loc.country ? '، ' + esc(loc.country) : '') + '</strong>' +
            '<span class="ax-tag">' + SRC_LABEL[loc.source] + '</span>' +
          '</div>' +
          '<div class="ax-muted" style="margin-top:6px">' + esc(dateLine(n)) + '</div>' +
          '<div class="ax-muted" style="margin-top:2px">' + (offline ? '🔌 ' : '✅ ') + srcNote + '</div>' +
          '<div class="ax-row" style="justify-content:center;margin-top:12px">' +
            '<button type="button" class="ax-btn" data-px="gps"><i class="fas fa-crosshairs"></i> تحديد تلقائي</button>' +
            '<button type="button" class="ax-btn" data-px="manual"><i class="fas fa-pen"></i> تغيير يدوي</button>' +
          '</div>' +
        '</div>' +

        '<div class="ax-next">' +
          '<div class="lbl">' + (nx.tomorrow ? 'الصلاة القادمة (غداً)' : 'الصلاة القادمة') + '</div>' +
          '<div class="nm">' + nx.p.n + '</div>' +
          '<div class="tm">' + fmt12(nx.time) + '</div>' +
          '<div class="cd" id="axCountdown">' + fmtLeft(nx.left) + '</div>' +
        '</div>' +

        '<div class="ax-pgrid">' + grid + '</div>' +

        '<div class="ax-card">' +
          '<div class="ax-line"><div><i class="fas fa-bell" style="color:var(--primary,#D4AF37)"></i> <b>منبه الأذان</b><div class="ax-muted">يعمل والموقع مفتوح في المتصفح</div></div>' +
            '<button type="button" class="ax-sw" role="switch" aria-checked="' + adhan.on + '" data-px="master" aria-label="تفعيل منبه الأذان"></button></div>' +
          '<div class="ax-line"><span>صوت التنبيه</span><select class="ax-select" data-pxs="sound">' +
            '<option value="adhan"' + (adhan.sound === 'adhan' ? ' selected' : '') + '>🕌 صوت الأذان</option>' +
            '<option value="chime"' + (adhan.sound === 'chime' ? ' selected' : '') + '>🔔 نغمة قصيرة</option>' +
            '<option value="off"' + (adhan.sound === 'off' ? ' selected' : '') + '>🔕 إشعار فقط</option></select></div>' +
          '<div class="ax-line"><span>مستوى الصوت</span><input type="range" min="10" max="100" step="5" value="' + adhan.vol + '" data-pxs="vol" style="width:55%"></div>' +
          '<div class="ax-line"><span>تذكير قبل الأذان</span><select class="ax-select" data-pxs="pre">' +
            [0, 5, 10, 15].map(function (v) { return '<option value="' + v + '"' + (adhan.pre === v ? ' selected' : '') + '>' + (v ? 'قبل ' + v + ' دقائق' : 'بدون') + '</option>'; }).join('') + '</select></div>' +
          '<div class="ax-line"><span>اهتزاز (للجوال)</span><button type="button" class="ax-sw" role="switch" aria-checked="' + adhan.vibrate + '" data-px="vibrate" aria-label="الاهتزاز"></button></div>' +
          '<div class="ax-line"><span>إشعارات النظام' + (perm === 'denied' ? ' <small style="color:#fca5a5">(محظورة من المتصفح)</small>' : '') + '</span><button type="button" class="ax-sw" role="switch" aria-checked="' + (adhan.notif && perm === 'granted') + '" data-px="notif" aria-label="إشعارات النظام"></button></div>' +
          '<div class="ax-line"><span>طريقة الحساب</span><select class="ax-select" data-pxs="method" style="max-width:62%">' + methodOpts + '</select></div>' +
          '<div class="ax-row" style="margin-top:12px"><button type="button" class="ax-btn primary" data-px="test"><i class="fas fa-play"></i> تجربة الأذان</button>' +
            '<button type="button" class="ax-btn" data-px="stop"><i class="fas fa-stop"></i> إيقاف</button></div>' +
          '<div class="ax-muted" style="margin-top:10px;line-height:1.8">⚠️ المنبه يعمل ما دام الموقع أو التطبيق مفتوحاً (حتى لو في الخلفية). متصفحات الجوال قد توقف الصفحات المغلقة تماماً.</div>' +
        '</div>' +

        '<div class="ax-card" style="text-align:center">' +
          '<div class="ax-title"><i class="fas fa-compass"></i> بوصلة القبلة</div>' +
          '<div id="qiblaCompass" style="position:relative;width:200px;height:200px;margin:12px auto;border-radius:50%;background:var(--surface-2,#1e293b);border:3px solid var(--primary,#D4AF37)">' +
            '<div id="compassNeedle" style="position:absolute;bottom:50%;left:50%;width:4px;height:88px;background:#EF4444;border-radius:4px;transform-origin:bottom center;transform:translateX(-50%) rotate(' + Math.round(qibla) + 'deg);transition:transform .25s"></div>' +
            '<div style="position:absolute;bottom:50%;left:50%;width:14px;height:14px;background:var(--primary,#D4AF37);border-radius:50%;transform:translate(-50%,50%);z-index:2"></div>' +
            '<div style="position:absolute;top:5px;left:50%;transform:translateX(-50%);font-size:.7rem;font-weight:700">شمال</div>' +
            '<div style="position:absolute;bottom:5px;left:50%;transform:translateX(-50%);font-size:.7rem;font-weight:700">جنوب</div>' +
            '<div style="position:absolute;right:6px;top:50%;transform:translateY(-50%);font-size:.7rem;font-weight:700">شرق</div>' +
            '<div style="position:absolute;left:6px;top:50%;transform:translateY(-50%);font-size:.7rem;font-weight:700">غرب</div>' +
          '</div>' +
          '<div id="qiblaDirection">اتجاه القبلة: ' + Math.round(qibla) + '° من الشمال</div>' +
          '<div class="ax-muted" style="margin-top:4px">السهم الأحمر يشير للكعبة. قبل التفعيل يدل على الزاوية من الشمال.</div>' +
          '<button type="button" class="ax-btn primary" style="margin-top:12px" data-px="compass"><i class="fas fa-location-arrow"></i> تفعيل البوصلة</button>' +
        '</div>' +
      '</div>';

    clearInterval(viewTimer);
    viewTimer = setInterval(function () {
      var cd = $('axCountdown');
      if (!cd) { clearInterval(viewTimer); return; }
      var nn = nowIn(loc.tz || deviceTz()), dd = getDay(nn), nxx = nextInfo(nn, dd);
      if (nxx.left <= 1 || nxx.p.k !== nx.p.k || !!nxx.tomorrow !== !!nx.tomorrow) { renderPrayer(); return; }
      cd.textContent = fmtLeft(nxx.left);
    }, 1000);
    window.countdownInterval = viewTimer; // goHome يوقفه
  }

  window.showPrayerView = function () {
    renderPrayer();
    refreshApi();
  };

  /* التفاعل (تفويض أحداث على #dynamicView) */
  function onClick(e) {
    var b = e.target.closest && e.target.closest('[data-px]');
    if (!b || !isOpen()) return;
    var a = b.getAttribute('data-px');
    if (a.indexOf('bell:') === 0) {
      var k = a.slice(5);
      adhan.prayers[k] = !adhan.prayers[k]; saveAdhan(); renderPrayer();
      if (adhan.prayers[k] && !adhan.on && window.toast) toast('فعّل «منبه الأذان» ليعمل التنبيه');
    } else if (a === 'master') {
      adhan.on = !adhan.on; saveAdhan();
      if (adhan.on) {
        if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(renderPrayer);
        if (window.toast) toast('🔔 تم تفعيل منبه الأذان');
      } else { stopAdhan(); if (window.toast) toast('🔕 تم إيقاف منبه الأذان'); }
      renderPrayer();
    } else if (a === 'vibrate') { adhan.vibrate = !adhan.vibrate; saveAdhan(); renderPrayer(); }
    else if (a === 'notif') {
      if (!('Notification' in window)) { if (window.toast) toast('متصفحك لا يدعم الإشعارات'); return; }
      if (Notification.permission === 'denied') { if (window.toast) toast('الإشعارات محظورة — فعّلها من إعدادات المتصفح'); return; }
      if (Notification.permission === 'granted') { adhan.notif = !adhan.notif; saveAdhan(); renderPrayer(); }
      else Notification.requestPermission().then(function (r) { adhan.notif = r === 'granted'; saveAdhan(); renderPrayer(); });
    } else if (a === 'test') { triggerAdhan('dhuhr'); }
    else if (a === 'stop') { stopAdhan(); }
    else if (a === 'gps') { locateNow(); }
    else if (a === 'manual') { openManual(); }
    else if (a === 'compass') { window.startCompass(); }
  }
  function onChange(e) {
    var s = e.target.closest && e.target.closest('[data-pxs]');
    if (!s || !isOpen()) return;
    var t = s.getAttribute('data-pxs');
    if (t === 'sound') { adhan.sound = s.value; saveAdhan(); }
    else if (t === 'vol') { adhan.vol = +s.value; saveAdhan(); if (adhanEl) adhanEl.volume = adhan.vol / 100; }
    else if (t === 'pre') { adhan.pre = +s.value; saveAdhan(); }
    else if (t === 'method') { AF.lsSet('alfath.pmethod', +s.value); snap = null; renderPrayer(); refreshApi(); }
  }
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);

  function locateNow() {
    if (window.toast) toast('🔍 جاري تحديد موقعك…');
    AF.lsSet('alfath.gpsDenied', false);
    var done = function (l) {
      if (loc.source === 'manual') loc.source = 'ip';
      applyDetected(l, false);
    };
    detectGPS(12000).then(done).catch(function () {
      if (!navigator.onLine) { if (window.toast) toast('⚠️ لا يوجد إنترنت — اختر مدينتك يدوياً'); return; }
      detectIP().then(done).catch(function () { if (window.toast) toast('⚠️ تعذر تحديد الموقع — اختر مدينتك يدوياً'); });
    });
  }

  /* ============ تحديد الموقع يدوياً ============ */
  function setManual(l) {
    l.source = 'manual'; l.t = Date.now();
    if (!l.tz) l.tz = deviceTz();
    saveLoc(l);
    var m = document.querySelector('.modal-overlay.ax-loc'); if (m) m.remove();
    if (window.toast) toast('✅ تم ضبط الموقع: ' + l.city);
    renderIfOpen(); refreshApi();
  }

  function openManual() {
    var m = document.createElement('div');
    m.className = 'modal-overlay ax-loc';
    m.innerHTML =
      '<div class="modal-content" style="max-width:430px">' +
        '<div class="modal-header"><h3>📍 تحديد الموقع يدوياً</h3><div class="btn-icon" data-close><i class="fas fa-times"></i></div></div>' +
        '<div class="modal-body">' +
          '<input class="ax-input" id="axCityQ" placeholder="اكتب اسم مدينتك…" autocomplete="off">' +
          '<div id="axCityRes" style="max-height:230px;overflow-y:auto;margin-top:10px"></div>' +
          '<div class="ax-muted" style="margin:12px 0 6px">أو أدخل الإحداثيات يدوياً:</div>' +
          '<div class="ax-row" style="flex-wrap:nowrap"><input class="ax-input" id="axLat" type="number" step="any" placeholder="خط العرض" value="' + loc.lat + '"><input class="ax-input" id="axLon" type="number" step="any" placeholder="خط الطول" value="' + loc.lon + '"></div>' +
        '</div>' +
        '<div class="modal-footer" style="display:flex;gap:8px;flex-wrap:wrap"><button class="cat-btn" id="axSaveCoords">حفظ الإحداثيات</button><button class="cat-btn" id="axAuto">تحديد تلقائي</button></div>' +
      '</div>';
    document.body.appendChild(m);
    var q = m.querySelector('#axCityQ'), res = m.querySelector('#axCityRes'), timer = null;

    m.addEventListener('click', function (e) {
      if (e.target === m || e.target.closest('[data-close]')) m.remove();
    });

    function row(city, country, lat, lon, tz, extra) {
      var d = document.createElement('div');
      d.className = 'ax-hit';
      d.innerHTML = '<b>' + esc(city) + '</b> <span class="ax-muted">' + esc(country || '') + (extra ? ' — ' + esc(extra) : '') + '</span>';
      d.addEventListener('click', function () { setManual({ lat: lat, lon: lon, city: city, country: country || '', tz: tz }); });
      return d;
    }
    function show(list, online) {
      res.innerHTML = '';
      list.forEach(function (x) { res.appendChild(x); });
      if (!list.length) res.innerHTML = '<div class="ax-muted" style="padding:8px">' + (online === false ? 'لا نتائج محلية — والبحث الموسّع يحتاج إنترنت. أدخل الإحداثيات بالأسفل.' : 'لا نتائج') + '</div>';
    }
    function localList(term) {
      var nt = (typeof normAr === 'function') ? normAr(term) : term;
      return CITIES.filter(function (c) {
        var n = (typeof normAr === 'function') ? normAr(c[0] + ' ' + c[1]) : c[0];
        return !nt || n.indexOf(nt) > -1;
      }).slice(0, 12).map(function (c) { return row(c[0], c[1], c[2], c[3], c[4]); });
    }
    show(localList(''), true);

    q.addEventListener('input', function () {
      clearTimeout(timer);
      var term = q.value.trim();
      var local = localList(term);
      show(local, true);
      if (term.length < 2 || !navigator.onLine) { if (!local.length) show(local, navigator.onLine); return; }
      timer = setTimeout(function () {
        AF.fetchJSON('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(term) + '&count=6&language=ar&format=json', 7000).then(function (j) {
          if (q.value.trim() !== term) return;
          var online = (j.results || []).map(function (r) { return row(r.name, r.country, r.latitude, r.longitude, r.timezone, r.admin1); });
          show(local.concat(online), true);
        }).catch(function () {});
      }, 400);
    });

    m.querySelector('#axSaveCoords').addEventListener('click', function () {
      var la = parseFloat(m.querySelector('#axLat').value), lo = parseFloat(m.querySelector('#axLon').value);
      if (!isFinite(la) || !isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) { if (window.toast) toast('أدخل إحداثيات صحيحة'); return; }
      setManual({ lat: la, lon: lo, city: 'موقع مخصص', country: '', tz: deviceTz() });
    });
    m.querySelector('#axAuto').addEventListener('click', function () { m.remove(); locateNow(); });
    setTimeout(function () { q.focus(); }, 80);
  }
  window.changeLocationManually = openManual;

  /* ============ البوصلة ============ */
  var qibla = 0, compassOn = false;
  function bearingTo(lat, lon) {
    var p1 = lat * D2R, p2 = 21.4225 * D2R, dl = (39.8262 - lon) * D2R;
    var y = Math.sin(dl) * Math.cos(p2), x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) * R2D + 360) % 360;
  }
  window.bearing = function (from, to) {
    var p1 = from.lat * D2R, p2 = to.lat * D2R, dl = (to.lon - from.lon) * D2R;
    var y = Math.sin(dl) * Math.cos(p2), x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) * R2D + 360) % 360;
  };
  function onOrient(e) {
    var heading = null;
    if (typeof e.webkitCompassHeading === 'number') heading = e.webkitCompassHeading;
    else if (e.alpha != null) heading = 360 - e.alpha;
    if (heading == null) return;
    var needle = $('compassNeedle');
    if (needle) needle.style.transform = 'translateX(-50%) rotate(' + (qibla - heading) + 'deg)';
  }
  window.startCompass = function () {
    if (compassOn) { if (window.toast) toast('🧭 البوصلة مفعّلة'); return; }
    var enable = function () {
      compassOn = true;
      var ev = ('ondeviceorientationabsolute' in window) ? 'deviceorientationabsolute' : 'deviceorientation';
      window.addEventListener(ev, onOrient, true);
      if (window.toast) toast('🧭 البوصلة مفعّلة — وجّه هاتفك أفقياً');
    };
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(function (r) {
        if (r === 'granted') enable(); else if (window.toast) toast('تم رفض إذن البوصلة');
      }).catch(function () { if (window.toast) toast('تعذر تفعيل البوصلة'); });
    } else if (window.DeviceOrientationEvent) enable();
    else if (window.toast) toast('⚠️ جهازك لا يدعم البوصلة');
  };

  /* ============ التشغيل ============ */
  AF.prayer = {
    stopAdhan: stopAdhan,
    getLocation: function () { return loc; },
    calc: calcTimes, // للاختبار
    // لقطة لليوم: تستخدمها واجهة المساعد
    today: function () {
      var n = nowIn(loc.tz || deviceTz()), day = getDay(n), nx = nextInfo(n, day);
      return {
        loc: loc, times: day.times, src: day.src,
        names: PRAYERS.map(function (p) { return { k: p.k, n: p.n }; }),
        next: { k: nx.p.k, n: nx.p.n, time: nx.time, left: nx.left, tomorrow: !!nx.tomorrow },
        fmt12: fmt12, fmtLeft: fmtLeft
      };
    }
  };
  window.toggleAdhan = function () { adhan.on = !adhan.on; saveAdhan(); renderIfOpen(); };

  function boot() {
    cleanCache();
    getDay(nowIn(loc.tz || deviceTz())); // يجهّز أوقات اليوم فوراً (للعرض بدون إنترنت)
    startScheduler();
    initLocation();
    refreshApi();
    window.addEventListener('online', function () { refreshApi(); renderIfOpen(); });
    window.addEventListener('offline', renderIfOpen);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.AlFath);

/* ---------------------------------------------------------------------
   4) قسم التفسير: اكتب آية (نصاً أو رقماً أو اسم سورة) واقرأ تفسيرها
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  var EDITIONS = [
    { id: 'muyassar', label: 'الميسر', ed: 'ar.muyassar', slug: 'ar-tafsir-muyassar', desc: 'تفسير مختصر وسهل العبارة' },
    { id: 'jalalayn', label: 'الجلالين', ed: 'ar.jalalayn', desc: 'تفسير موجز للمحلي والسيوطي' },
    { id: 'saadi', label: 'السعدي', slug: 'ar-tafseer-al-saddi', desc: 'تيسير الكريم الرحمن' },
    { id: 'kathir', label: 'ابن كثير', slug: 'ar-tafsir-ibn-kathir', desc: 'تفسير القرآن العظيم' },
    { id: 'qurtubi', label: 'القرطبي', slug: 'ar-tafseer-al-qurtubi', desc: 'الجامع لأحكام القرآن' },
    { id: 'baghawi', label: 'البغوي', slug: 'ar-tafsir-al-baghawi', desc: 'معالم التنزيل' },
    { id: 'tabari', label: 'الطبري', slug: 'ar-tafsir-al-tabari', desc: 'جامع البيان' },
    { id: 'waseet', label: 'الوسيط', slug: 'ar-tafsir-al-wasit', desc: 'التفسير الوسيط لطنطاوي' }
  ];
  function edById(id) { for (var i = 0; i < EDITIONS.length; i++) if (EDITIONS[i].id === id) return EDITIONS[i]; return EDITIONS[0]; }

  AF.data = AF.data || {};
  AF.data.tafsirEditions = EDITIONS.map(function (e) { return { id: e.id, name: e.label, description: e.desc, source: e.ed ? 'alquran.cloud:' + e.ed : 'spa5k/tafsir_api:' + e.slug }; });

  var ALIASES = {
    'ايه الكرسي': [2, 255, 255], 'اية الكرسي': [2, 255, 255], 'الكرسي': [2, 255, 255],
    'ايه النور': [24, 35, 35], 'اية النور': [24, 35, 35],
    'ايه الدين': [2, 282, 282], 'اية الدين': [2, 282, 282],
    'اخر ايتين من البقره': [2, 285, 286], 'اواخر البقره': [2, 285, 286], 'خواتيم البقره': [2, 285, 286]
  };

  var state = { s: 1, from: 1, to: 1, ed: AF.lsGet('alfath.taf.ed', 'muyassar'), page: {} };
  var cache = {};
  var IDX = null, counts = null;
  var TAF_DB = 'alfath_tafsir_offline_v1', TAF_STORE = 'entries', TAF_META = 'alfath.taf.dl';
  var dlMeta = AF.lsGet(TAF_META, {});
  var tafDlBusy = false;

  function openTafDb() {
    return new Promise(function (resolve, reject) {
      if (!('indexedDB' in window)) return reject(new Error('no idb'));
      var req = indexedDB.open(TAF_DB, 1);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(TAF_STORE)) db.createObjectStore(TAF_STORE);
      };
      req.onsuccess = function (e) { resolve(e.target.result); };
      req.onerror = function (e) { reject(e.target.error); };
    });
  }
  function idbGet(key) {
    return openTafDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(TAF_STORE, 'readonly');
        var st = tx.objectStore(TAF_STORE);
        var g = st.get(key);
        g.onsuccess = function () { resolve(g.result); };
        g.onerror = function () { resolve(undefined); };
      });
    }).catch(function () { return undefined; });
  }
  function idbPut(key, val) {
    return openTafDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(TAF_STORE, 'readwrite');
        var st = tx.objectStore(TAF_STORE);
        var p = st.put(val, key);
        p.onsuccess = function () { resolve(true); };
        p.onerror = function () { resolve(false); };
      });
    }).catch(function () { return false; });
  }
  function idbPutBulk(pairs) {
    return openTafDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(TAF_STORE, 'readwrite');
        var st = tx.objectStore(TAF_STORE);
        pairs.forEach(function (pair) { st.put(pair[1], pair[0]); });
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }
  function idbDeleteByPrefix(prefix) {
    return openTafDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(TAF_STORE, 'readwrite');
        var st = tx.objectStore(TAF_STORE);
        var cur = st.openCursor();
        cur.onsuccess = function (e) {
          var c = e.target.result;
          if (c) {
            if (String(c.key).indexOf(prefix) === 0) c.delete();
            c.continue();
          } else resolve(true);
        };
        cur.onerror = function () { resolve(false); };
      });
    }).catch(function () { return false; });
  }

  /* ---------- بيانات القرآن المحلية ---------- */
  var idxPromise = null;
  function ensureIndex() {
    if (IDX) return Promise.resolve(IDX);
    if (idxPromise) return idxPromise;
    if (typeof getLocalQuran !== 'function') return Promise.reject(new Error('no local'));
    idxPromise = getLocalQuran().then(function (data) {
      var flat = [], norm = [], map = {};
      counts = {};
      data.forEach(function (sr, si) {
        var sn = sr.number || (si + 1);
        counts[sn] = (sr.ayahs || []).length;
        (sr.ayahs || []).forEach(function (a) {
          var t = String(a.text || '');
          if (a.numberInSurah === 1 && sn !== 1 && typeof splitBismillah === 'function') {
            var sp = splitBismillah(t); if (sp) t = sp.rest;
          }
          var item = { s: sn, a: a.numberInSurah, text: t, page: a.page };
          map[sn * 1000 + a.numberInSurah] = item;
          flat.push(item);
          norm.push(normAr(t).replace(/ا/g, ''));
        });
      });
      IDX = { flat: flat, norm: norm, map: map };
      return IDX;
    });
    idxPromise.catch(function () { idxPromise = null; });
    return idxPromise;
  }

  function surahName(n) { return (typeof SURAHS_FULL !== 'undefined' && SURAHS_FULL[n - 1] && SURAHS_FULL[n - 1].name) || ('سورة ' + n); }

  function getAyah(s, a) {
    return ensureIndex().then(function (ix) {
      return ix.map[s * 1000 + a] || null;
    }).catch(function () {
      return AF.fetchJSON('https://api.alquran.cloud/v1/ayah/' + s + ':' + a + '/quran-uthmani', 9000).then(function (j) {
        return { s: s, a: a, text: j.data.text, page: j.data.page };
      }).catch(function () { return null; });
    });
  }

  /* ---------- فهم ما كتبه المستخدم ---------- */
  function digits(t) { return String(t).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }); }
  function stripAl(w) { return w.replace(/^ال/, ''); }

  function findSurah(name) {
    var n = stripAl(normAr(name).replace(/\s+/g, ' ').trim());
    if (!n) return 0;
    for (var i = 0; i < 114; i++) {
      var s = stripAl(normAr(SURAHS_FULL[i].name));
      if (s === n) return i + 1;
    }
    return 0;
  }

  /** يرجع {type:'ref', s, from, to} أو {type:'text', q} */
  function parseQuery(raw) {
    var q = digits(raw).trim();
    if (!q) return null;
    var nq = normAr(q).replace(/\s+/g, ' ');
    if (ALIASES[nq]) { var al = ALIASES[nq]; return { type: 'ref', s: al[0], from: al[1], to: al[2] }; }

    var m = q.match(/^\s*(\d{1,3})\s*[:：\-\s،.\/]\s*(\d{1,3})(?:\s*[-–إلىالي]+\s*(\d{1,3}))?\s*$/);
    if (m) {
      var s1 = +m[1], a1 = +m[2], a2 = m[3] ? +m[3] : +m[2];
      if (s1 >= 1 && s1 <= 114 && a1 >= 1) return { type: 'ref', s: s1, from: a1, to: Math.max(a1, a2) };
    }
    // "سورة البقرة آية 255" / "البقرة 255-257" / "الفاتحة"
    var STOP = ['سوره', 'ايه', 'ايات', 'الايه', 'اية', 'رقم', 'من'];
    var cleaned = nq.split(' ').filter(function (w) { return w && STOP.indexOf(w) < 0; }).join(' ');
    var m2 = cleaned.match(/^(.*?)[\s:،\-]*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/);
    if (m2 && m2[1]) {
      var sn = findSurah(m2[1]);
      if (sn) { var f = +m2[2], t = m2[3] ? +m2[3] : f; return { type: 'ref', s: sn, from: f, to: Math.max(f, t) }; }
    }
    var only = findSurah(cleaned);
    if (only) return { type: 'ref', s: only, from: 1, to: 0 }; // to=0 => اعرض أول نافذة
    return { type: 'text', q: q };
  }

  function searchText(q) {
    var nq = normAr(q).replace(/ا/g, '').replace(/\s+/g, ' ').trim();
    if (nq.length < 3) return Promise.resolve([]);
    var toks = nq.split(' ').filter(Boolean);
    return ensureIndex().then(function (ix) {
      var out = [];
      for (var i = 0; i < ix.norm.length; i++) {
        var t = ix.norm[i], score = 0;
        if (t.indexOf(nq) > -1) score = 100 + nq.length;
        else if (toks.length > 1) {
          var hit = 0, len = 0;
          toks.forEach(function (w) { if (t.indexOf(w) > -1) { hit++; len += w.length; } });
          if (hit === toks.length) score = 60 + len;
          else if (toks.length >= 3 && hit / toks.length >= 0.7) score = 20 + hit * 5;
        }
        if (score) out.push({ i: i, score: score });
      }
      out.sort(function (a, b) { return b.score - a.score; });
      return out.slice(0, 15).map(function (o) { return Object.assign({ score: o.score }, ix.flat[o.i]); });
    }).catch(function () {
      // بدون ملف محلي: بحث الخادم
      return AF.fetchJSON('https://api.alquran.cloud/v1/search/' + encodeURIComponent(q) + '/all/quran-simple', 9000).then(function (j) {
        return (j.data.matches || []).slice(0, 15).map(function (m) { return { s: m.surah.number, a: m.numberInSurah, text: m.text, score: 50 }; });
      });
    });
  }

  /* ---------- جلب التفسير ---------- */
  function cleanText(t) {
    return String(t || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  }
  function fromCloud(ed, s, a) {
    return AF.fetchJSON('https://api.alquran.cloud/v1/ayah/' + s + ':' + a + '/' + ed, 10000).then(function (j) { return j.data.text; });
  }
  function fromCdn(slug, s, a) {
    return AF.fetchJSON('https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/' + slug + '/' + s + '/' + a + '.json', 10000).then(function (j) {
      return j.text || (j.data && j.data.text) || j.tafsir || '';
    });
  }
  function fetchTafsir(edId, s, a) {
    var key = edId + ':' + s + ':' + a;
    if (cache[key] !== undefined) return Promise.resolve(cache[key]);
    return idbGet(key).then(function (saved) {
      if (saved !== undefined) {
        cache[key] = saved;
        return saved;
      }
      var ed = edById(edId), p;
      if (ed.ed) p = fromCloud(ed.ed, s, a).catch(function () { return ed.slug ? fromCdn(ed.slug, s, a) : Promise.reject(new Error('fail')); });
      else p = fromCdn(ed.slug, s, a);
      return p.then(function (t) {
        t = cleanText(t);
        cache[key] = t;
        idbPut(key, t);
        return t;
      });
    });
  }

  function downloadEditionFull(edId, onProgress) {
    if (!navigator.onLine) return Promise.reject(new Error('offline'));
    if (tafDlBusy) return Promise.reject(new Error('busy'));
    var ed = edById(edId);
    tafDlBusy = true;
    var url = ed.ed
      ? 'https://api.alquran.cloud/v1/quran/' + ed.ed
      : 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/' + ed.slug + '.json';

    return AF.fetchJSON(url, 30000).then(function (j) {
      var pairs = [];
      if (j && j.data && Array.isArray(j.data.surahs)) {
        j.data.surahs.forEach(function (sr, si) {
          var sn = sr.number || (si + 1);
          (sr.ayahs || []).forEach(function (ay) {
            var an = ay.numberInSurah;
            var txt = cleanText(ay.text || '');
            pairs.push([edId + ':' + sn + ':' + an, txt]);
          });
        });
      } else if (j && Array.isArray(j.ayahs)) {
        j.ayahs.forEach(function (ay) {
          var sn = ay.surah || ay.sura || (ay.verse_key && +ay.verse_key.split(':')[0]);
          var an = ay.ayah || ay.verse || (ay.verse_key && +ay.verse_key.split(':')[1]);
          if (sn && an) pairs.push([edId + ':' + sn + ':' + an, cleanText(ay.text || ay.tafsir || '')]);
        });
      }
      if (!pairs.length) throw new Error('empty');
      if (onProgress) onProgress(50, pairs.length);
      return idbPutBulk(pairs).then(function () {
        pairs.forEach(function (pair) { cache[pair[0]] = pair[1]; });
        dlMeta[edId] = { count: pairs.length, date: Date.now() };
        AF.lsSet(TAF_META, dlMeta);
        if (onProgress) onProgress(100, pairs.length);
        return pairs.length;
      });
    }).finally(function () {
      tafDlBusy = false;
    });
  }

  function deleteEditionOffline(edId) {
    return idbDeleteByPrefix(edId + ':').then(function () {
      Object.keys(cache).forEach(function (k) { if (k.indexOf(edId + ':') === 0) delete cache[k]; });
      delete dlMeta[edId];
      AF.lsSet(TAF_META, dlMeta);
    });
  }

  function tafOfflineBoxHtml() {
    var ed = edById(state.ed);
    var info = dlMeta[state.ed];
    return '<div class="ax-card" id="axTafOffBox" style="margin-top:12px">' +
      '<div class="ax-row" style="justify-content:space-between;align-items:center">' +
        '<div><div class="ax-title" style="margin:0"><i class="fas fa-download" style="color:var(--primary,#D4AF37)"></i> تنزيل «' + esc(ed.label) + '» بدون نت</div>' +
          '<div class="ax-muted" id="axTafOffStatus">' + (info ? '✅ محمّل بالكامل (' + AF.toAr(info.count) + ' آية) — يعمل بدون إنترنت' : 'غير محمّل بعد — حمّله مرة واحدة للقراءة بدون إنترنت') + '</div></div>' +
        '<div class="ax-row">' +
          '<button type="button" class="ax-btn primary" data-tafdl="dl"><i class="fas fa-download"></i> ' + (info ? 'تحديث' : 'تنزيل') + '</button>' +
          (info ? '<button type="button" class="ax-btn" data-tafdl="rm" style="color:#ef4444"><i class="fas fa-trash"></i></button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="ax-prog" id="axTafProg" style="display:none;margin-top:10px"><i style="width:0"></i></div>' +
    '</div>';
  }

  /* ---------- الواجهة ---------- */
  function out() { return $('axTafOut'); }

  function tafBody(s, a) {
    return '<div class="ax-tafbody" data-taf="' + s + ':' + a + '"><div class="ax-loading"><i class="fas fa-spinner fa-spin"></i> جاري تحميل التفسير…</div></div>';
  }

  function fillBodies() {
    var ed = edById(state.ed);
    document.querySelectorAll('#axTafOut [data-taf]').forEach(function (box) {
      var p = box.getAttribute('data-taf').split(':'), s = +p[0], a = +p[1];
      box.innerHTML = '<div class="ax-loading"><i class="fas fa-spinner fa-spin"></i> جاري تحميل التفسير…</div>';
      fetchTafsir(state.ed, s, a).then(function (t) {
        if (state.ed !== ed.id) return;
        box.innerHTML = t ? esc(t).replace(/\n/g, '<br>') :
          '<div class="ax-muted">هذا التفسير لا يفرد هذه الآية بشرح مستقل (قد يكون شرحها مع آيات مجاورة). جرّب تفسيراً آخر من الأعلى.</div>';
        box.setAttribute('data-loaded', '1');
      }).catch(function () {
        box.innerHTML = '<div class="ax-err">تعذر جلب «' + esc(ed.label) + '». ' + (navigator.onLine ? 'جرّب تفسيراً آخر أو أعد المحاولة.' : 'أنت بدون إنترنت — التفاسير التي فتحتها سابقاً فقط تعمل بدون اتصال.') + '</div>';
      });
    });
  }

  function renderChips() {
    return '<div class="ax-chips" role="group" aria-label="اختر التفسير">' + EDITIONS.map(function (e) {
      return '<button type="button" class="ax-chip" data-ed="' + e.id + '" aria-pressed="' + (e.id === state.ed) + '" title="' + esc(e.desc) + '">' + e.label + '</button>';
    }).join('') + '</div>';
  }

  function showRange(s, from, to) {
    var total = counts ? counts[s] : 286;
    return ensureIndex().catch(function () { return null; }).then(function () {
      total = counts ? counts[s] : null;
      if (total && from > total) from = total;
      if (!to || to < from) to = Math.min(from + 6, total || from + 6);
      if (to - from > 9) to = from + 9;
      if (total && to > total) to = total;
      state.s = s; state.from = from; state.to = to;
      AF.lsSet('alfath.taf.last', { s: s, from: from, to: to });

      var list = [];
      for (var a = from; a <= to; a++) list.push(a);
      return Promise.all(list.map(function (a) { return getAyah(s, a); })).then(function (ays) {
        var box = out(); if (!box) return;
        if (!ays.length || !ays[0]) {
          box.innerHTML = '<div class="ax-err">لم أجد هذه الآية. تأكد من الرقم (سورة ' + esc(surahName(s)) + (total ? ' فيها ' + AF.toAr(total) + ' آية' : '') + ').</div>';
          return;
        }
        state.page = {};
        var cards = ays.map(function (ay, i) {
          if (!ay) return '';
          state.page[ay.a] = ay.page;
          return '<div class="ax-card" data-ayc="' + ay.a + '">' +
            '<div class="ax-row" style="justify-content:space-between;margin-bottom:6px"><span class="ax-tag">سورة ' + esc(surahName(s)) + ' · الآية ' + AF.toAr(ay.a) + '</span>' +
            '<span class="ax-row">' +
              (typeof openQuranPage === 'function' && ay.page ? '<button type="button" class="ax-btn" data-act="mushaf" data-p="' + ay.page + '" title="افتح في المصحف"><i class="fas fa-book-quran"></i></button>' : '') +
              '<button type="button" class="ax-btn" data-act="copy" data-a="' + ay.a + '" title="نسخ"><i class="fas fa-copy"></i></button>' +
              '<button type="button" class="ax-btn" data-act="share" data-a="' + ay.a + '" title="مشاركة"><i class="fas fa-share-nodes"></i></button>' +
            '</span></div>' +
            '<div class="ax-ayah" data-ayt="' + ay.a + '">﴿ ' + esc(ay.text) + ' ﴾</div>' +
            '<div style="height:1px;background:var(--border,rgba(255,255,255,.1));margin:12px 0"></div>' +
            tafBody(s, ay.a) + '</div>';
        }).join('');

        var hasPrev = from > 1, hasNext = !total || to < total;
        box.innerHTML =
          cards +
          '<div class="ax-row" style="justify-content:center;margin-top:4px">' +
            '<button type="button" class="ax-btn" data-act="prev"' + (hasPrev ? '' : ' disabled') + '><i class="fas fa-chevron-right"></i> السابقة</button>' +
            '<button type="button" class="ax-btn" data-act="next"' + (hasNext ? '' : ' disabled') + '>التالية <i class="fas fa-chevron-left"></i></button>' +
          '</div>';
        fillBodies();
        var top = out(); if (top && top.scrollIntoView) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function showHits(hits, q) {
    var box = out(); if (!box) return;
    if (!hits.length) {
      box.innerHTML = '<div class="ax-card ax-muted" style="text-align:center;line-height:2">لم أجد آية تطابق «' + esc(q) + '».<br>جرّب كلمات أخرى من الآية، أو اكتب رقمها مثل <b>2:255</b> أو اسم السورة مع الرقم مثل <b>الكهف 10</b>.</div>';
      return;
    }
    var nq = normAr(q);
    box.innerHTML = '<div class="ax-title" style="margin:6px 4px">' + (hits.length === 1 ? 'وجدت آية واحدة' : 'وجدت ' + AF.toAr(hits.length) + ' نتيجة — اختر الآية') + '</div>' +
      hits.map(function (h) {
        return '<div class="ax-hit" data-hit="' + h.s + ':' + h.a + '"><div class="a">' + esc(h.text.length > 160 ? h.text.slice(0, 160) + '…' : h.text) + '</div>' +
          '<div class="ax-muted" style="margin-top:4px">سورة ' + esc(surahName(h.s)) + ' · الآية ' + AF.toAr(h.a) + '</div></div>';
      }).join('');
  }

  function run(raw) {
    var box = out(); if (!box) return;
    var pq = parseQuery(raw);
    if (!pq) { if (window.toast) toast('اكتب آية أو رقمها أولاً'); return; }
    box.innerHTML = '<div class="ax-loading"><i class="fas fa-spinner fa-spin"></i> جاري البحث…</div>';
    if (pq.type === 'ref') { showRange(pq.s, pq.from, pq.to); return; }
    searchText(pq.q).then(function (hits) {
      if (hits.length === 1 || (hits.length > 1 && hits[0].score >= 100 && hits[1].score < 100)) showRange(hits[0].s, hits[0].a, hits[0].a);
      else showHits(hits, pq.q);
    }).catch(function () {
      box.innerHTML = '<div class="ax-err">تعذر البحث الآن. ' + (navigator.onLine ? '' : 'أنت بدون إنترنت، ') + 'يمكنك كتابة رقم الآية مثل <b>2:255</b>.</div>';
    });
  }

  function copyAyah(a) {
    var ed = edById(state.ed);
    var box = document.querySelector('#axTafOut [data-taf="' + state.s + ':' + a + '"]');
    var ayt = document.querySelector('#axTafOut [data-ayt="' + a + '"]');
    var body = box && box.getAttribute('data-loaded') ? box.innerText : '';
    return '﴿ ' + (ayt ? ayt.innerText.replace(/^﴿\s*|\s*﴾$/g, '') : '') + ' ﴾\n[سورة ' + surahName(state.s) + ' — الآية ' + a + ']' +
      (body ? '\n\nتفسير ' + ed.label + ':\n' + body : '') + '\n\nمنصة الفتح';
  }

  window.showTafseerView = function () {
    var c = $('dynamicView'); if (!c) return;
    var surahOpts = SURAHS_FULL.map(function (s) { return '<option value="' + s.id + '">' + AF.toAr(s.id) + ' — ' + s.name + '</option>'; }).join('');
    c.innerHTML =
      '<div class="ax-wrap" id="axTafseer">' +
        '<div class="ax-hero"><i class="fas fa-book-open-reader ax-hero-ico"></i><h2>تفسير الآيات</h2>' +
          '<p>اختر التفسير أولاً أو بأي وقت، ثم اكتب الآية كما تحفظها أو رقمها أو اسم السورة مع الرقم.</p></div>' +
        '<div class="ax-card" id="axTafEdCard" style="padding:12px 12px 2px">' +
          '<div class="ax-title" style="padding:0 4px">اختر التفسير</div>' +
          renderChips() +
          '<div class="ax-muted" id="axEdDesc" style="padding:0 4px 10px">' + esc(edById(state.ed).desc) + '</div>' +
        '</div>' +
        '<div class="ax-card">' +
          '<textarea class="ax-input" id="axTafQ" rows="2" placeholder="مثال: إن مع العسر يسرا  ·  2:255  ·  الكهف 10  ·  آية الكرسي" style="resize:vertical"></textarea>' +
          '<div class="ax-row" style="margin-top:10px"><button type="button" class="ax-btn primary" id="axTafGo"><i class="fas fa-magnifying-glass"></i> فسّر الآية</button>' +
            '<button type="button" class="ax-btn" id="axTafClear"><i class="fas fa-eraser"></i> مسح</button></div>' +
          '<div class="ax-chips" style="margin-top:10px">' +
            ['آية الكرسي', '1:1-7', 'الإخلاص', 'الكهف 10', 'ألا بذكر الله تطمئن القلوب', 'آخر آيتين من البقرة'].map(function (x) { return '<button type="button" class="ax-chip" data-ex="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') +
          '</div>' +
        '</div>' +
        '<details class="ax-card" style="padding:12px 16px"><summary style="cursor:pointer;font-weight:700">أو اختر السورة والآية</summary>' +
          '<div class="ax-row" style="margin-top:12px;flex-wrap:nowrap">' +
            '<select class="ax-select" id="axTafS" style="flex:2;min-width:0">' + surahOpts + '</select>' +
            '<input class="ax-input" id="axTafA" type="number" min="1" placeholder="الآية" value="1" style="flex:1;min-width:0">' +
            '<button type="button" class="ax-btn primary" id="axTafPick">اعرض</button></div></details>' +
        tafOfflineBoxHtml() +
        '<div id="axTafOut"></div>' +
      '</div>';

    var q = $('axTafQ');
    $('axTafGo').addEventListener('click', function () { run(q.value); });
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); run(q.value); } });
    $('axTafClear').addEventListener('click', function () { q.value = ''; out().innerHTML = ''; q.focus(); });
    $('axTafPick').addEventListener('click', function () {
      var s = +$('axTafS').value, a = parseInt($('axTafA').value, 10) || 1;
      showRange(s, a, a);
    });

    var pend = AF.tafseer._pending; AF.tafseer._pending = null;
    if (pend) { $('axTafS').value = pend.s; $('axTafA').value = pend.a; q.value = pend.s + ':' + pend.a; showRange(pend.s, pend.a, pend.a); }
    else {
      var last = AF.lsGet('alfath.taf.last', null);
      if (last) { $('axTafS').value = last.s; $('axTafA').value = last.from; }
    }
    ensureIndex().catch(function () {});
  };

  // تفويض الأحداث داخل قسم التفسير
  document.addEventListener('click', function (e) {
    var root = $('axTafseer'); if (!root || !root.contains(e.target)) return;
    var t;
    if ((t = e.target.closest('[data-ex]'))) { var q = $('axTafQ'); q.value = t.getAttribute('data-ex'); run(q.value); return; }
    if ((t = e.target.closest('[data-hit]'))) { var p = t.getAttribute('data-hit').split(':'); showRange(+p[0], +p[1], +p[1]); return; }
    if ((t = e.target.closest('[data-ed]'))) {
      state.ed = t.getAttribute('data-ed'); AF.lsSet('alfath.taf.ed', state.ed);
      root.querySelectorAll('[data-ed]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ed') === state.ed)); });
      var d = $('axEdDesc'); if (d) d.textContent = edById(state.ed).desc;
      var boxOff = $('axTafOffBox');
      if (boxOff) {
        var tmp = document.createElement('div'); tmp.innerHTML = tafOfflineBoxHtml();
        boxOff.replaceWith(tmp.firstElementChild);
      }
      fillBodies(); return;
    }
    if ((t = e.target.closest('[data-tafdl]'))) {
      var actDl = t.getAttribute('data-tafdl');
      if (actDl === 'rm') {
        deleteEditionOffline(state.ed).then(function () {
          if (window.toast) toast('🗑 تم حذف التفسير المحمّل من الجهاز');
          var boxOff = $('axTafOffBox');
          if (boxOff) { var tmp = document.createElement('div'); tmp.innerHTML = tafOfflineBoxHtml(); boxOff.replaceWith(tmp.firstElementChild); }
        });
        return;
      }
      if (!navigator.onLine) {
        if (window.toast) toast('📡 تحتاج اتصالاً بالإنترنت لتنزيل التفسير أول مرة');
        return;
      }
      var progEl = $('axTafProg'), stEl = $('axTafOffStatus');
      if (progEl) { progEl.style.display = 'block'; progEl.firstChild.style.width = '20%'; }
      if (stEl) stEl.textContent = '⏳ جاري تنزيل التفسير وحفظه على جهازك…';
      downloadEditionFull(state.ed, function (pct) {
        if (progEl && progEl.firstChild) progEl.firstChild.style.width = pct + '%';
      }).then(function (cnt) {
        if (window.toast) toast('✅ تم تنزيل التفسير (' + AF.toAr(cnt) + ' آية) وسيعمل بدون نت');
        var boxOff = $('axTafOffBox');
        if (boxOff) { var tmp = document.createElement('div'); tmp.innerHTML = tafOfflineBoxHtml(); boxOff.replaceWith(tmp.firstElementChild); }
        fillBodies();
      }).catch(function () {
        if (progEl) progEl.style.display = 'none';
        if (stEl) stEl.textContent = '⚠️ تعذّر التنزيل الآن، أعد المحاولة.';
        if (window.toast) toast('⚠️ تعذّر تنزيل التفسير');
      });
      return;
    }
    if ((t = e.target.closest('[data-act]'))) {
      var act = t.getAttribute('data-act');
      if (act === 'copy') AF.copy(copyAyah(+t.getAttribute('data-a')), 'تم نسخ الآية مع التفسير ✅');
      else if (act === 'share') {
        var ayCard = t.closest('[data-ayc]');
        var ayTxt = ayCard && ayCard.querySelector('[data-ayt]');
        var ayTag = ayCard && ayCard.querySelector('.ax-tag');
        if (AF.ayahCard) AF.ayahCard(ayTxt ? ayTxt.textContent.replace(/[﴿﴾]/g, '').trim() : '', ayTag ? ayTag.textContent.trim() : '');
        else AF.share(copyAyah(+t.getAttribute('data-a')));
      }
      else if (act === 'mushaf') { if (typeof openQuranPage === 'function') { AF.go('quran', 'المصحف الشريف', 'قراءة واستماع', 'fa-book-quran'); setTimeout(function () { openQuranPage(+t.getAttribute('data-p')); }, 350); } }
      else if (act === 'prev' || act === 'next') {
        var n = state.to - state.from + 1;
        if (act === 'next') showRange(state.s, state.to + 1, state.to + n);
        else showRange(state.s, Math.max(1, state.from - n), state.from - 1);
      }
    }
  });

  setTimeout(function () { ensureIndex().catch(function () {}); }, 2500);

  AF.tafseer = {
    _pending: null,
    parse: parseQuery, search: searchText, getAyah: getAyah, surahName: surahName,
    fetchTafsir: fetchTafsir, edition: function () { return state.ed; },
    open: function (s, a) {
      if ($('axTafseer')) { $('axTafS').value = s; $('axTafA').value = a; $('axTafQ').value = s + ':' + a; showRange(s, a, a); return; }
      AF.tafseer._pending = { s: s, a: a };
      AF.go('tafseer', 'تفسير الآيات', 'اكتب آية أو رقمها واقرأ تفسيرها', 'fa-book-open-reader');
    }
  };
  window.openTafseerFor = AF.tafseer.open;
})(window.AlFath);

/* ---------------------------------------------------------------------
   5) قسم التجويد: دروس + مرجع سريع + اختبار
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  // كل درس: t عنوان، d تعريف، l حروف (اختياري)، e أمثلة [كلمة، توضيح]، tip نصيحة
  var CATS = [
    { id: 'noon', name: 'النون الساكنة والتنوين', ico: 'fa-n', lessons: [
      { t: 'تعريف النون الساكنة والتنوين',
        d: 'النون الساكنة: نون ساكنة تثبت لفظاً وخطاً ووصلاً ووقفاً، وتكون في الأسماء والأفعال والحروف. والتنوين: نون ساكنة زائدة تلحق آخر الاسم لفظاً لا خطاً، وتثبت وصلاً وتسقط وقفاً. ولهما أربعة أحكام: الإظهار، والإدغام، والإقلاب، والإخفاء.',
        e: [['مِنْ', 'نون ساكنة'], ['أَنْعَمْتَ', 'نون ساكنة وسط الكلمة'], ['كِتَابٌ', 'تنوين ضم']],
        tip: 'الحكم يتحدد بالحرف الذي يأتي بعد النون الساكنة أو التنوين.' },
      { t: 'الإظهار الحلقي',
        d: 'النطق بالنون الساكنة أو التنوين من مخرجهما واضحتين دون غنة زائدة، إذا جاء بعدهما حرف من حروف الحلق. وسُمّي حلقياً لأن حروفه تخرج من الحلق.',
        l: ['ء', 'هـ', 'ع', 'ح', 'غ', 'خ'],
        e: [['مَنْ آمَنَ', 'نون + همزة'], ['مِنْ هَادٍ', 'نون + هاء'], ['أَنْعَمْتَ', 'نون + عين'], ['عَلِيمٌ حَكِيمٌ', 'تنوين + حاء'], ['مِنْ غِلٍّ', 'نون + غين'], ['مِنْ خَيْرٍ', 'نون + خاء']],
        tip: 'حروفه ستة، تُحفظ: ء هـ ع ح غ خ.' },
      { t: 'الإدغام بغنة',
        d: 'إدخال النون الساكنة أو التنوين في الحرف الذي بعدهما حتى يصيرا حرفاً واحداً مشدداً، مع غنة مقدارها حركتان. حروفه أربعة تجمعها كلمة «يَنْمُو».',
        l: ['ي', 'ن', 'م', 'و'],
        e: [['مَنْ يَقُولُ', 'نون + ياء'], ['مِنْ مَالٍ', 'نون + ميم'], ['خَيْرًا يَرَهُ', 'تنوين + ياء'], ['يَوْمَئِذٍ نَاعِمَةٌ', 'تنوين + نون'], ['مِنْ وَالٍ', 'نون + واو']],
        tip: 'يشترط أن يكون الحرفان في كلمتين. إن اجتمعا في كلمة واحدة وجب الإظهار، ويُسمى «إظهاراً مطلقاً» مثل: الدُّنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ.' },
      { t: 'الإدغام بغير غنة',
        d: 'إدخال النون الساكنة أو التنوين في الحرف الذي بعدهما إدغاماً كاملاً دون غنة. وحروفه حرفان: اللام والراء.',
        l: ['ل', 'ر'],
        e: [['مِنْ رَبِّهِمْ', 'نون + راء'], ['هُدًى لِلْمُتَّقِينَ', 'تنوين + لام'], ['غَفُورٌ رَحِيمٌ', 'تنوين + راء']],
        tip: 'يُنطق الحرف مشدداً بلا غنة، فتبدو «مِنْ رَبِّهِمْ» كأنها «مِرَّبِّهِمْ».' },
      { t: 'الإقلاب',
        d: 'قلب النون الساكنة أو التنوين ميماً خالصة مع إخفائها عند الباء، وبغنة مقدارها حركتان. وله حرف واحد هو الباء.',
        l: ['ب'],
        e: [['مِنْ بَعْدِ', 'نون + باء'], ['سَمِيعٌ بَصِيرٌ', 'تنوين + باء'], ['أَنْبِئْهُمْ', 'نون + باء']],
        tip: 'تُطبق الشفتان بخفة عند النطق بالميم المخفاة مع الغنة.' },
      { t: 'الإخفاء الحقيقي',
        d: 'النطق بالنون الساكنة أو التنوين بصفة بين الإظهار والإدغام، عارية من التشديد، مع بقاء الغنة بمقدار حركتين. وحروفه خمسة عشر حرفاً.',
        l: ['ص', 'ذ', 'ث', 'ك', 'ج', 'ش', 'ق', 'س', 'د', 'ط', 'ز', 'ف', 'ت', 'ض', 'ظ'],
        e: [['مِنْ قَبْلُ', 'نون + قاف'], ['أَنْتُمْ', 'نون + تاء'], ['مِنْ شَيْءٍ', 'نون + شين'], ['رِيحًا صَرْصَرًا', 'تنوين + صاد'], ['قَوْمًا طَاغِينَ', 'تنوين + طاء'], ['كُنتُمْ', 'نون + تاء']],
        tip: 'يجمعها أول كلمات هذا البيت: «صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا، دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا». وتفخّم الغنة قليلاً مع حروف الاستعلاء (ص ض ط ظ ق) وترقّق مع غيرها.' }
    ] },
    { id: 'meem', name: 'الميم الساكنة', ico: 'fa-m', lessons: [
      { t: 'أحكام الميم الساكنة الثلاثة',
        d: 'للميم الساكنة (غير المشددة) ثلاثة أحكام بحسب الحرف الذي بعدها: الإخفاء الشفوي، والإدغام الشفوي (إدغام مثلين صغير)، والإظهار الشفوي.',
        e: [['تَرْمِيهِمْ بِحِجَارَةٍ', 'إخفاء شفوي (ميم + باء)'], ['لَهُمْ مَا', 'إدغام مثلين صغير (ميم + ميم)'], ['هُمْ فِيهَا', 'إظهار شفوي (ميم + فاء)']],
        tip: 'الإخفاء: غنة حركتان مع إطباق خفيف للشفتين. الإدغام: ميم مشددة بغنة. الإظهار: تُنطق الميم واضحة بلا غنة زائدة.' },
      { t: 'الإخفاء الشفوي',
        d: 'إخفاء الميم الساكنة عند الباء مع الغنة، لأنهما يخرجان من الشفتين. حرفه الباء فقط.',
        l: ['ب'],
        e: [['وَهُمْ بِالْآخِرَةِ', 'ميم + باء'], ['يَعْتَصِم بِاللَّهِ', 'ميم + باء']],
        tip: 'لا تُظهر الميم بقوة هنا، بل أخفِها بغنة لطيفة.' },
      { t: 'الإدغام الشفوي (مثلين صغير)',
        d: 'إدغام الميم الساكنة في ميم متحركة بعدها، فيصيران ميماً واحدة مشددة بغنة مقدارها حركتان.',
        l: ['م'],
        e: [['لَهُمْ مَا', 'ميم ساكنة + ميم'], ['أَمْ مَنْ', 'ميم + ميم']],
        tip: 'يُسمى «مثلين صغيراً» لأن الحرفين متماثلان والأول ساكن والثاني متحرك.' },
      { t: 'الإظهار الشفوي',
        d: 'إظهار الميم الساكنة إذا جاء بعدها أي حرف غير الباء والميم، وسمي شفوياً لأن الميم تخرج من الشفتين. ويجب الاحتراز من إخفائها عند الواو والفاء.',
        l: ['ما عدا ب و م'],
        e: [['الْحَمْدُ', 'ميم + دال'], ['هُمْ فِيهَا', 'ميم + فاء'], ['أَنْتُمْ وَ', 'ميم + واو']],
        tip: 'إذا جاء بعد الميم الساكنة واو أو فاء فاحرص على إظهارها جيداً لقرب المخرج.' }
    ] },
    { id: 'ghunna', name: 'الغنة', ico: 'fa-wave-square', lessons: [
      { t: 'النون والميم المشددتان',
        d: 'كل نون أو ميم مشددة تُنطق بغنة كاملة مقدارها حركتان، وتسمى حرف غنة مشدداً (أقوى مراتب الغنة).',
        e: [['إِنَّ', 'نون مشددة'], ['ثُمَّ', 'ميم مشددة'], ['الْجِنَّةِ', 'نون مشددة'], ['عَمَّ', 'ميم مشددة']],
        tip: 'الغنة صوت لطيف يخرج من الخيشوم، ومقدارها حركتان (قدر قبض الإصبع وبسطه).' }
    ] },
    { id: 'madd', name: 'أحكام المد', ico: 'fa-arrows-left-right', lessons: [
      { t: 'تعريف المد وحروفه',
        d: 'المد: إطالة الصوت بحرف من حروف المد. وحروفه ثلاثة: الألف الساكنة بعد فتح، والواو الساكنة بعد ضم، والياء الساكنة بعد كسر. وسببا المد: الهمز والسكون.',
        l: ['ا', 'و', 'ي'],
        e: [['قَالَ', 'ألف بعد فتح'], ['يَقُولُ', 'واو بعد ضم'], ['قِيلَ', 'ياء بعد كسر']],
        tip: 'يجمع حروف المد قولهم: «نُوحِيهَا».' },
      { t: 'المد الطبيعي (الأصلي)',
        d: 'هو المد الذي لا يتوقف على سبب (همز أو سكون)، ولا تقوم ذات الحرف بدونه. مقداره حركتان.',
        e: [['قَالَ', '٢ حركات'], ['يَقُولُ', '٢ حركات'], ['قِيلَ', '٢ حركات']],
        tip: 'الحركة: قدر قبض الإصبع أو بسطه، فالحركتان تقريباً بقدر قبض إصبعين متتاليين.' },
      { t: 'المد الواجب المتصل',
        d: 'أن يأتي بعد حرف المد همزة في كلمة واحدة. ويسمى واجباً لأن القراء أجمعوا على مدّه. مقداره ٤ أو ٥ حركات.',
        e: [['جَاءَ', '٤ أو ٥ حركات'], ['السَّمَاءِ', '٤ أو ٥ حركات'], ['سُوءَ', '٤ أو ٥ حركات']],
        tip: 'اختر مقداراً واحداً ثابتاً (٤ أو ٥) والزم عليه في التلاوة كلها.' },
      { t: 'المد الجائز المنفصل',
        d: 'أن يأتي حرف المد في آخر كلمة، ثم همزة في أول الكلمة التي بعدها. ويسمى جائزاً لجواز قصره في بعض الروايات. وعند حفص: ٤ أو ٥ حركات.',
        e: [['يَا أَيُّهَا', 'مد منفصل'], ['إِنَّا أَعْطَيْنَاكَ', 'مد منفصل'], ['بِمَا أُنزِلَ', 'مد منفصل']],
        tip: 'يجب أن يتساوى مقداره مع مقدار المد المتصل في القراءة الواحدة.' },
      { t: 'المد العارض للسكون',
        d: 'أن يأتي بعد حرف المد حرف متحرك في آخر الكلمة، فيسكَّن عند الوقف عليه. مقداره ٢ أو ٤ أو ٦ حركات.',
        e: [['الْعَالَمِينَ', 'عند الوقف'], ['نَسْتَعِينُ', 'عند الوقف'], ['الرَّحِيمِ', 'عند الوقف']],
        tip: 'يظهر فقط عند الوقف، فإذا وصلت القراءة زال المد الزائد وصار طبيعياً.' },
      { t: 'مد اللين',
        d: 'أن يأتي بعد واو ساكنة أو ياء ساكنة (مفتوح ما قبلهما) حرف متحرك في آخر الكلمة فيسكَّن عند الوقف. مقداره ٢ أو ٤ أو ٦ حركات.',
        e: [['خَوْفٍ', 'واو لين'], ['الْبَيْتِ', 'ياء لين'], ['قُرَيْشٍ', 'ياء لين']],
        tip: 'الفرق بينه وبين العارض: حرف اللين ساكن بعد فتح (لا حرف مد حقيقي).' },
      { t: 'المد اللازم',
        d: 'أن يأتي بعد حرف المد سكون أصلي ثابت وصلاً ووقفاً. مقداره ٦ حركات بإجماع القراء. وهو أربعة أنواع: كلمي مثقل، وكلمي مخفف، وحرفي مثقل، وحرفي مخفف.',
        e: [['الضَّالِّينَ', 'كلمي مثقل'], ['الْحَاقَّةُ', 'كلمي مثقل'], ['آلْآنَ', 'كلمي مخفف'], ['الم (اللام)', 'حرفي مثقل'], ['ق / ن', 'حرفي مخفف']],
        tip: 'إن كان السكون مشدداً فهو «مثقل»، وإن لم يكن مشدداً فهو «مخفف».' },
      { t: 'مد البدل',
        d: 'أن تتقدم الهمزة على حرف المد في كلمة واحدة. مقداره حركتان عند حفص.',
        e: [['آمَنُوا', 'همزة ثم مد'], ['أُوتُوا', 'همزة ثم مد'], ['إِيمَانًا', 'همزة ثم مد']],
        tip: 'أصل «آمَنُوا»: أَأْمَنُوا، أُبدلت الهمزة الثانية ألفاً.' },
      { t: 'مد الصلة',
        d: 'يتعلق بهاء الضمير (الغائب المفرد) إذا وقعت بين متحركين: فإن جاء بعدها حرف غير همزة مُدّت حركتين (صلة صغرى)، وإن جاء بعدها همزة مُدّت ٤ أو ٥ حركات (صلة كبرى).',
        e: [['إِنَّهُ بِهِ', 'صلة صغرى (٢ حركتان)'], ['لَهُ مَا فِي السَّمَاوَاتِ', 'صلة صغرى'], ['مَالَهُ أَخْلَدَهُ', 'صلة كبرى (٤-٥ حركات)']],
        tip: 'لا تُمدّ الهاء إذا كان قبلها ساكن، مثل: «مِنْهُ آيَاتٌ» فتبقى بلا صلة.' }
    ] },
    { id: 'qalqala', name: 'القلقلة', ico: 'fa-bolt', lessons: [
      { t: 'القلقلة',
        d: 'اضطراب الصوت عند النطق بالحرف الساكن حتى يُسمع له نبرة قوية. وحروفها خمسة تجمعها «قُطْبُ جَدٍّ». وهي قلقلة صغرى إن كان الحرف ساكناً وسط الكلمة أو الكلام، وكبرى إن جاء في آخر الكلمة عند الوقف عليه (وتكون أقوى).',
        l: ['ق', 'ط', 'ب', 'ج', 'د'],
        e: [['اقْرَأْ', 'صغرى (القاف ساكنة)'], ['يَجْعَلُونَ', 'صغرى (الجيم)'], ['يَدْخُلُونَ', 'صغرى (الدال)'], ['الْفَلَقِ', 'كبرى عند الوقف'], ['أَحَدٌ', 'كبرى عند الوقف']],
        tip: 'القلقلة نبرة خفيفة لا تتجاوز حدّ الحرف، فلا تُحرّكه بحركة كاملة.' }
    ] },
    { id: 'laam', name: 'اللامات والراءات', ico: 'fa-font', lessons: [
      { t: 'لام «أل» التعريف',
        d: 'تُظهر لام «ال» قبل الحروف القمرية (لام قمرية)، وتُدغم فيما بعدها إن كان بعدها حرف شمسي (لام شمسية) فتُنطق مشددة.',
        l: ['الشمسية: ت ث د ذ ر ز س ش ص ض ط ظ ل ن'],
        e: [['الشَّمْسِ', 'شمسية (الشين) — تُدغم'], ['النَّاسِ', 'شمسية (النون)'], ['الرَّحْمَنِ', 'شمسية (الراء)'], ['الْقَمَرِ', 'قمرية — تُظهر'], ['الْكِتَابِ', 'قمرية'], ['الْحَمْدُ', 'قمرية']],
        tip: 'الحروف القمرية أربعة عشر يجمعها: «ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ».' },
      { t: 'لام لفظ الجلالة',
        d: 'تُفخَّم لام لفظ الجلالة (اللَّه) إذا سبقها فتح أو ضم، وتُرقَّق إذا سبقها كسر.',
        e: [['قَالَ اللَّهُ', 'تفخيم بعد فتح'], ['يَعْلَمُ اللَّهُ', 'تفخيم بعد ضم'], ['بِسْمِ اللَّهِ', 'ترقيق بعد كسر'], ['قُلِ اللَّهُمَّ', 'ترقيق بعد كسر']],
        tip: 'التفخيم: يمتلئ الفم بصوت اللام. الترقيق: صوت رقيق نحيل.' },
      { t: 'أحكام الراء',
        d: 'تُفخَّم الراء في حالات منها: إذا كانت مفتوحة أو مضمومة، أو ساكنة بعد فتح أو ضم. وتُرقَّق إذا كانت مكسورة، أو ساكنة بعد كسر أصلي ولم يأتِ بعدها حرف استعلاء، أو بعد ياء ساكنة.',
        e: [['رَبِّ', 'تفخيم (مفتوحة)'], ['رُسُلٌ', 'تفخيم (مضمومة)'], ['أَرْسَلَ', 'تفخيم (ساكنة بعد فتح)'], ['رِجَالٌ', 'ترقيق (مكسورة)'], ['فِرْعَوْنَ', 'ترقيق (ساكنة بعد كسر)'], ['خَبِيرٌ', 'ترقيق (عند الوقف بعد ياء ساكنة)']],
        tip: 'هناك مسائل خاصة مثل «فِرْقٍ» و«مِصْرَ» اختلف فيها بالوجهين؛ ارجع لمعلّم مجاز في التجويد لتفصيلها.' }
    ] },
    { id: 'makharij', name: 'المخارج والصفات', ico: 'fa-mouth', lessons: [
      { t: 'مخارج الحروف (الخمسة الرئيسة)',
        d: 'مخارج الحروف خمسة: (١) الجوف: حروف المد الثلاثة (ا و ي). (٢) الحلق: أقصاه (ء هـ)، وسطه (ع ح)، أدناه (غ خ). (٣) اللسان: ثمانية عشر حرفاً في عشرة مواضع. (٤) الشفتان: الفاء (باطن الشفة السفلى مع أطراف الثنايا العليا)، والباء والميم والواو (من الشفتين). (٥) الخيشوم: الغنة.',
        e: [['ء هـ', 'أقصى الحلق'], ['ع ح', 'وسط الحلق'], ['غ خ', 'أدنى الحلق'], ['ف', 'الشفة السفلى والثنايا'], ['ب م و', 'الشفتان']],
        tip: 'تعلّم المخارج بالمشافهة وبترديد الحرف ساكناً بعد همزة وصل: «اِبْ، اِتْ، اِثْ…».' },
      { t: 'من الصفات المهمة',
        d: 'للحروف صفات لها ضد، وصفات لا ضد لها. من الصفات التي لها ضد: الهمس (فَحَثَّهُ شَخْصٌ سَكَتَ) وضده الجهر، والشدة (أَجِدُكَ قَطَبْتَ) وضدها الرخاوة، والاستعلاء (خُصَّ ضَغْطٍ قِظْ) وضده الاستفال، والإطباق (ص ض ط ظ) وضده الانفتاح.',
        l: ['الهمس: ف ح ث ه ش خ ص س ك ت', 'الاستعلاء: خ ص ض غ ط ق ظ', 'الإطباق: ص ض ط ظ'],
        e: [['ص ز س', 'صفة الصفير'], ['ق ط ب ج د', 'صفة القلقلة'], ['ل ر', 'صفة الانحراف'], ['ر', 'صفة التكرار (تُجتنب المبالغة فيه)'], ['ش', 'صفة التفشي'], ['ض', 'صفة الاستطالة']],
        tip: 'الصفات تُظهر الفرق بين الحروف المتقاربة مثل (س/ص) و(ت/ط) و(ذ/ظ) و(ه/ح).' }
    ] },
    { id: 'waqf', name: 'الوقف والابتداء', ico: 'fa-pause', lessons: [
      { t: 'علامات الوقف في المصحف',
        d: 'علامات الضبط في المصحف تدلك على الوقف أو الوصل: م (وقف لازم)، لا (لا يوقف عليه)، ج (جائز الوجهين)، قلى (الوقف أولى)، صلى (الوصل أولى)، ∴ (وقف المعانقة: إن وقفت على أحد الموضعين لم تقف على الآخر).',
        e: [['ۘ', 'م — وقف لازم'], ['ۙ', 'لا — لا يوقف'], ['ۚ', 'ج — جائز الوجهين'], ['ۗ', 'قلى — الوقف أولى'], ['ۖ', 'صلى — الوصل أولى'], ['ۛ', 'معانقة']],
        tip: 'إن اضطررت للتنفس عند «لا» فارجع للكلمة التي قبلها وابدأ منها ولا تبدأ مما بعد العلامة.' },
      { t: 'أنواع الوقف',
        d: 'الوقف التام: على كلام تمّ معناه ولا يتعلق بما بعده لفظاً ولا معنى. والكافي: تمّ لفظاً وتعلّق معنى. والحسن: يحسن الوقف عليه ولا يحسن الابتداء بما بعده. والقبيح: لا يتم به المعنى، ولا يجوز إلا لضرورة كانقطاع النفس.',
        e: [['وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ', 'وقف تام (آخر آية)'], ['الْحَمْدُ لِلَّهِ', 'وقف حسن'], ['إِنَّ اللَّهَ لَا يَسْتَحْيِي', 'وقف قبيح — لا تقف']],
        tip: 'ابدأ بما يتم به المعنى، وتجنب الوقف الذي يغيّر المعنى أو يوهم خلاف المقصود.' },
      { t: 'مواضع السكت في رواية حفص',
        d: 'السكت: قطع الصوت زمناً يسيراً دون تنفس. وفي رواية حفص أربعة مواضع: «عِوَجًا» (الكهف ١)، «مَرْقَدِنَا» (يس ٥٢)، «مَنْ رَاقٍ» (القيامة ٢٧)، «بَلْ رَانَ» (المطففين ١٤).',
        e: [['عِوَجًا ۜ', 'الكهف'], ['مَرْقَدِنَا ۜ', 'يس'], ['مَنْ ۜ رَاقٍ', 'القيامة'], ['بَلْ ۜ رَانَ', 'المطففين']],
        tip: 'علامة السكت في المصحف: سين صغيرة (ۜ) فوق الحرف.' }
    ] }
  ];

  /* ---------- أسئلة التدريب ---------- */
  var QUIZ = [
    ['كم عدد أحكام النون الساكنة والتنوين؟', ['ثلاثة', 'أربعة', 'خمسة', 'ستة'], 1, 'أربعة: الإظهار، الإدغام، الإقلاب، الإخفاء.'],
    ['حروف الإظهار الحلقي هي:', ['ء هـ ع ح غ خ', 'ي ن م و', 'ل ر', 'ب'], 0, 'ست حروف حلقية: ء هـ ع ح غ خ.'],
    ['حروف الإدغام بغنة تجمعها كلمة:', ['قُطْبُ جَدٍّ', 'يَنْمُو', 'نُوحِيهَا', 'يرملون'], 1, 'يَنْمُو: الياء والنون والميم والواو.'],
    ['حروف الإدغام بغير غنة هي:', ['ل ر', 'ي و', 'ن م', 'ب ف'], 0, 'اللام والراء.'],
    ['حرف الإقلاب هو:', ['الميم', 'الباء', 'الفاء', 'الواو'], 1, 'تقلب النون أو التنوين ميماً عند الباء.'],
    ['كم عدد حروف الإخفاء الحقيقي؟', ['٧', '١٠', '١٥', '١٨'], 2, 'خمسة عشر حرفاً.'],
    ['حكم النون في «مِنْ قَبْلُ»:', ['إظهار', 'إدغام بغنة', 'إقلاب', 'إخفاء'], 3, 'نون ساكنة بعدها قاف (من حروف الإخفاء).'],
    ['حكم التنوين في «سَمِيعٌ بَصِيرٌ»:', ['إقلاب', 'إظهار', 'إخفاء', 'إدغام بغير غنة'], 0, 'تنوين بعده باء فيُقلب ميماً.'],
    ['حكم النون في «مَنْ يَقُولُ»:', ['إدغام بغنة', 'إظهار', 'إخفاء', 'إقلاب'], 0, 'نون ساكنة بعدها ياء (من «يَنْمُو»).'],
    ['حكم النون في «مِنْ رَبِّهِمْ»:', ['إخفاء', 'إدغام بغير غنة', 'إظهار', 'إقلاب'], 1, 'نون ساكنة بعدها راء.'],
    ['حكم النون في «مَنْ آمَنَ»:', ['إظهار حلقي', 'إخفاء', 'إدغام', 'إقلاب'], 0, 'نون ساكنة بعدها همزة (حرف حلقي).'],
    ['حكم الميم في «تَرْمِيهِمْ بِحِجَارَةٍ»:', ['إظهار شفوي', 'إخفاء شفوي', 'إدغام شفوي', 'إقلاب'], 1, 'ميم ساكنة بعدها باء.'],
    ['حكم الميم في «لَهُمْ مَا»:', ['إخفاء شفوي', 'إظهار شفوي', 'إدغام مثلين صغير', 'إدغام متجانسين'], 2, 'ميم ساكنة بعدها ميم.'],
    ['مقدار المد الطبيعي:', ['حركتان', '٤ حركات', '٦ حركات', 'حركة واحدة'], 0, 'حركتان.'],
    ['«جَاءَ» مثال على المد:', ['المنفصل', 'المتصل', 'البدل', 'اللازم'], 1, 'همزة بعد حرف المد في كلمة واحدة.'],
    ['«يَا أَيُّهَا» مثال على المد:', ['المتصل', 'المنفصل', 'اللازم', 'العارض'], 1, 'حرف المد في كلمة والهمزة في الكلمة التي بعدها.'],
    ['«آمَنُوا» مثال على المد:', ['البدل', 'المتصل', 'اللين', 'الصلة'], 0, 'الهمزة قبل حرف المد.'],
    ['مقدار المد اللازم:', ['حركتان', '٤ حركات', '٦ حركات', '٢ أو ٤ أو ٦'], 2, 'ست حركات بالاتفاق.'],
    ['مثال على المد العارض للسكون:', ['جَاءَ', 'الْعَالَمِينَ عند الوقف', 'آمَنُوا', 'الضَّالِّينَ'], 1, 'السكون عارض للوقف.'],
    ['حروف القلقلة:', ['قُطْبُ جَدٍّ', 'يَنْمُو', 'صِفْ ذَا ثَنَا', 'ء هـ ع ح غ خ'], 0, 'ق ط ب ج د.'],
    ['القلقلة في «الْفَلَقِ» عند الوقف تسمى:', ['صغرى', 'كبرى', 'وسطى', 'لازمة'], 1, 'في آخر الكلمة عند الوقف تكون كبرى.'],
    ['لام «أل» في «الشَّمْسِ» تسمى:', ['قمرية', 'شمسية', 'جلالة', 'مفخمة'], 1, 'بعدها شين وهو حرف شمسي فتُدغم.'],
    ['لام «أل» في «الْقَمَرِ» تُنطق:', ['مدغمة', 'ظاهرة', 'مفخمة', 'محذوفة'], 1, 'القاف حرف قمري فتُظهر اللام.'],
    ['لفظ الجلالة في «بِسْمِ اللَّهِ»:', ['مفخّم', 'مرقّق', 'يجوز الوجهان', 'مدغم'], 1, 'سبقه كسر فترقّق اللام.'],
    ['لفظ الجلالة في «قَالَ اللَّهُ»:', ['مفخّم', 'مرقّق', 'ممدود', 'مهموس'], 0, 'سبقه فتح فتفخّم اللام.'],
    ['الراء في «رِجَالٌ»:', ['مفخمة', 'مرققة', 'مدغمة', 'مخفاة'], 1, 'الراء مكسورة فترقّق.'],
    ['الراء في «رَبِّ»:', ['مرققة', 'مفخمة', 'ساكنة', 'مشددة'], 1, 'الراء مفتوحة فتفخّم.'],
    ['مخرج حروف المد الثلاثة:', ['الحلق', 'الجوف', 'الشفتان', 'اللسان'], 1, 'الجوف.'],
    ['«ع ح» تخرجان من:', ['أقصى الحلق', 'وسط الحلق', 'أدنى الحلق', 'اللسان'], 1, 'وسط الحلق.'],
    ['الغنة في «إِنَّ» ومثيلاتها مقدارها:', ['حركتان', '٤ حركات', '٦ حركات', 'لا غنة'], 0, 'غنة حرف مشدد: حركتان.'],
    ['الحروف الشفوية:', ['ب م و ف', 'ق ك', 'ت د', 'ع ح'], 0, 'الفاء والباء والميم والواو.'],
    ['علامة «لا» في المصحف تعني:', ['وقف لازم', 'لا يوقف عليها', 'الوصل أولى', 'الوقف أولى'], 1, 'لا يُوقف على هذه العلامة.'],
    ['علامة «م» في المصحف تعني:', ['وقف لازم', 'لا يوقف', 'جائز', 'سكت'], 0, 'وقف لازم.'],
    ['«مَنْ رَاقٍ» من مواضع:', ['القلقلة', 'السكت', 'الإظهار', 'القصر'], 1, 'أحد مواضع السكت الأربعة لحفص.'],
    ['مثال على الإظهار المطلق في كلمة واحدة:', ['الدُّنْيَا', 'مِنْ رَبِّهِمْ', 'مَنْ يَقُولُ', 'أَنْبِئْهُمْ'], 0, 'اجتمعت النون والياء في كلمة واحدة فلا إدغام.']
  ];

  AF.data = AF.data || {};
  AF.data.tajweed = {
    categories: CATS.map(function (c) { return { id: c.id, name: c.name, lessons: c.lessons.map(function (l) { return { title: l.t, definition: l.d, letters: l.l || [], examples: (l.e || []).map(function (x) { return { text: x[0], note: x[1] }; }), tip: l.tip || '' }; }) }; }),
    quiz: QUIZ.map(function (q, i) { return { id: i + 1, question: q[0], options: q[1], correct: q[2], explanation: q[3] }; })
  };

  /* ---------- الحالة ---------- */
  var tab = 'lessons', cat = 'all';
  var qz = { list: [], i: 0, score: 0, done: false, answered: false, wrong: [] };
  var best = AF.lsGet('alfath.tajweed.best', 0);

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- الدروس ---------- */
  function lessonHtml(L, idx) {
    var letters = L.l ? '<div style="margin:6px 0">' + L.l.map(function (x) { return '<span class="ax-pill">' + esc(x) + '</span>'; }).join('') + '</div>' : '';
    var ex = (L.e || []).map(function (x) { return '<div class="ax-ex"><span class="w">' + esc(x[0]) + '</span><span class="r">' + esc(x[1]) + '</span></div>'; }).join('');
    return '<div class="ax-acc"><button type="button"><span class="ico"><i class="fas fa-book"></i></span><span>' + esc(L.t) + '</span><i class="fas fa-chevron-down chev"></i></button>' +
      '<div class="body"><div>' + esc(L.d) + '</div>' + letters +
      (ex ? '<div class="ax-muted" style="margin-top:10px">أمثلة:</div>' + ex : '') +
      (L.tip ? '<div class="ax-tip"><i class="fas fa-lightbulb"></i> ' + esc(L.tip) + '</div>' : '') + '</div></div>';
  }

  function lessonsView() {
    var chips = '<div class="ax-chips"><button type="button" class="ax-chip" data-cat="all" aria-pressed="' + (cat === 'all') + '">الكل</button>' +
      CATS.map(function (c) { return '<button type="button" class="ax-chip" data-cat="' + c.id + '" aria-pressed="' + (cat === c.id) + '">' + esc(c.name) + '</button>'; }).join('') + '</div>';
    var total = 0;
    var body = CATS.filter(function (c) { return cat === 'all' || cat === c.id; }).map(function (c) {
      total += c.lessons.length;
      return '<div class="ax-title" style="margin:14px 4px 8px"><i class="fas ' + c.ico + '" style="color:var(--primary,#D4AF37)"></i> ' + esc(c.name) + '</div>' +
        c.lessons.map(lessonHtml).join('');
    }).join('');
    return chips + body;
  }

  /* ---------- مرجع سريع ---------- */
  function refView() {
    function row(a, b) { return '<div class="ax-line"><span>' + a + '</span><span style="color:var(--primary,#D4AF37);font-family:Amiri,serif;font-size:1.05rem;text-align:left">' + b + '</span></div>'; }
    return '<div class="ax-card"><div class="ax-title">أحكام النون الساكنة والتنوين</div>' +
      row('الإظهار', 'ء هـ ع ح غ خ') + row('الإدغام بغنة', 'ي ن م و (يَنْمُو)') + row('الإدغام بغير غنة', 'ل ر') +
      row('الإقلاب', 'ب') + row('الإخفاء', '١٥ حرفاً') + '</div>' +
      '<div class="ax-card"><div class="ax-title">الميم الساكنة</div>' +
      row('إخفاء شفوي', 'ب') + row('إدغام مثلين', 'م') + row('إظهار شفوي', 'باقي الحروف') + '</div>' +
      '<div class="ax-card"><div class="ax-title">مقادير المدود (عند حفص)</div>' +
      row('طبيعي · بدل · صلة صغرى', '٢ حركتان') + row('متصل · منفصل · صلة كبرى', '٤ أو ٥') +
      row('عارض للسكون · لين', '٢ أو ٤ أو ٦') + row('لازم', '٦ حركات') + '</div>' +
      '<div class="ax-card"><div class="ax-title">أبيات تعين على الحفظ</div>' +
      row('القلقلة', 'قُطْبُ جَدٍّ') + row('الإدغام بغنة', 'يَنْمُو') + row('حروف المد', 'نُوحِيهَا') +
      row('اللام القمرية', 'ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ') + row('الإخفاء', 'صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا') + '</div>' +
      '<div class="ax-muted" style="text-align:center;line-height:1.9;padding:4px 10px">هذه المادة للتعلّم والمراجعة، والتجويد يؤخذ بالمشافهة والتلقي عن معلّم مجاز.</div>';
  }

  /* ---------- الاختبار ---------- */
  function startQuiz() {
    qz = { list: shuffle(QUIZ).slice(0, 10), i: 0, score: 0, done: false, answered: false, wrong: [] };
  }
  function quizView() {
    if (!qz.list.length) startQuiz();
    if (qz.done) {
      var pct = Math.round(qz.score / qz.list.length * 100);
      if (qz.score > best) { best = qz.score; AF.lsSet('alfath.tajweed.best', best); }
      var msg = pct >= 90 ? 'ما شاء الله! إتقان رائع 🌟' : pct >= 70 ? 'أحسنت! مستوى جيد 👏' : pct >= 50 ? 'بداية طيبة — راجع الدروس وأعد المحاولة' : 'لا بأس، ابدأ بالدروس ثم أعد الاختبار 📖';
      return '<div class="ax-card" style="text-align:center"><div style="font-size:2.4rem">' + (pct >= 70 ? '🏆' : '📚') + '</div>' +
        '<h3 style="color:var(--primary,#D4AF37);margin:6px 0">نتيجتك: ' + AF.toAr(qz.score) + ' من ' + AF.toAr(qz.list.length) + '</h3>' +
        '<div class="ax-muted">' + msg + '</div><div class="ax-muted" style="margin-top:6px">أفضل نتيجة لك: ' + AF.toAr(best) + ' / ١٠</div>' +
        (qz.wrong.length ? '<div style="text-align:right;margin-top:14px"><div class="ax-title">راجع أخطاءك:</div>' + qz.wrong.map(function (w) {
          return '<div class="ax-ex" style="display:block"><div>' + esc(w[0]) + '</div><div class="ax-muted" style="margin-top:4px">✔ ' + esc(w[1]) + ' — ' + esc(w[2]) + '</div></div>';
        }).join('') + '</div>' : '') +
        '<div class="ax-row" style="justify-content:center;margin-top:14px"><button type="button" class="ax-btn primary" data-q="restart"><i class="fas fa-rotate"></i> اختبار جديد</button></div></div>';
    }
    var q = qz.list[qz.i];
    return '<div class="ax-card"><div class="ax-row" style="justify-content:space-between"><span class="ax-tag">السؤال ' + AF.toAr(qz.i + 1) + ' من ' + AF.toAr(qz.list.length) + '</span><span class="ax-tag">النتيجة: ' + AF.toAr(qz.score) + '</span></div>' +
      '<div class="ax-prog"><i style="width:' + (qz.i / qz.list.length * 100) + '%"></i></div>' +
      '<div style="font-weight:800;line-height:1.9;margin-bottom:6px">' + esc(q[0]) + '</div>' +
      q[1].map(function (o, i) { return '<button type="button" class="ax-opt" data-q="ans:' + i + '">' + esc(o) + '</button>'; }).join('') +
      '<div id="axQzRes"></div></div>';
  }

  /* ---------- الإطار العام ---------- */
  function render() {
    var c = $('dynamicView'); if (!c) return;
    var tabs = [['lessons', 'الدروس', 'fa-book'], ['ref', 'مرجع سريع', 'fa-table-list'], ['quiz', 'اختبر نفسك', 'fa-circle-question']];
    var count = CATS.reduce(function (n, x) { return n + x.lessons.length; }, 0);
    c.innerHTML =
      '<div class="ax-wrap" id="axTajweed">' +
        '<div class="ax-hero"><i class="fas fa-microphone-lines ax-hero-ico"></i><h2>أحكام التجويد</h2>' +
          '<p>' + AF.toAr(count) + ' درساً مبسّطاً بأمثلة قرآنية، مع مرجع سريع واختبار تدريبي.</p></div>' +
        '<div class="ax-chips" style="justify-content:center">' + tabs.map(function (t) {
          return '<button type="button" class="ax-chip" data-tab="' + t[0] + '" aria-pressed="' + (tab === t[0]) + '"><i class="fas ' + t[2] + '"></i> ' + t[1] + '</button>';
        }).join('') + '</div>' +
        '<div id="axTajBody">' + (tab === 'lessons' ? lessonsView() : tab === 'ref' ? refView() : quizView()) + '</div>' +
      '</div>';
  }

  window.showTajweedView = function () { tab = 'lessons'; render(); };

  document.addEventListener('click', function (e) {
    var root = $('axTajweed'); if (!root || !root.contains(e.target)) return;
    var t;
    if ((t = e.target.closest('[data-tab]'))) {
      tab = t.getAttribute('data-tab');
      if (tab === 'quiz' && qz.done) startQuiz();
      render(); return;
    }
    if ((t = e.target.closest('[data-cat]'))) { cat = t.getAttribute('data-cat'); render(); return; }
    if ((t = e.target.closest('[data-q]'))) {
      var a = t.getAttribute('data-q');
      if (a === 'restart') { startQuiz(); render(); return; }
      if (a.indexOf('ans:') === 0 && !qz.answered) {
        qz.answered = true;
        var pick = +a.slice(4), q = qz.list[qz.i], ok = pick === q[2];
        if (ok) qz.score++; else qz.wrong.push([q[0], q[1][q[2]], q[3]]);
        root.querySelectorAll('.ax-opt').forEach(function (b, i) {
          b.style.pointerEvents = 'none';
          if (i === q[2]) b.classList.add('ok'); else if (i === pick) b.classList.add('bad');
        });
        var last = qz.i === qz.list.length - 1;
        $('axQzRes').innerHTML = '<div class="ax-tip" style="' + (ok ? '' : 'background:rgba(239,68,68,.1);border-color:#EF4444') + '">' + (ok ? '✅ صحيح! ' : '❌ الإجابة الصحيحة: ' + esc(q[1][q[2]]) + '. ') + esc(q[3]) + '</div>' +
          '<div style="text-align:center;margin-top:12px"><button type="button" class="ax-btn primary" data-q="next">' + (last ? 'عرض النتيجة' : 'السؤال التالي') + ' <i class="fas fa-chevron-left"></i></button></div>';
        return;
      }
      if (a === 'next') {
        qz.answered = false;
        if (qz.i >= qz.list.length - 1) qz.done = true; else qz.i++;
        render();
      }
    }
  });
})(window.AlFath);

/* ---------------------------------------------------------------------
   6) تطوير قسم الأحاديث: تصفح، حديث اليوم، مواضيع، مفضلة، مشاركة
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;
  var FAV_KEY = 'alfath.hadith.favs';

  var TOPICS = [
    { id: 'faith', n: 'الإيمان', re: /ايمان|توحيد|شهاده|الجنه|النار|القدر|الاخره|الملائكه|الاسلام|احسان/ },
    { id: 'worship', n: 'العبادات', re: /صلاه|وضوء|مسجد|اذان|قيام|صيام|صوم|حج|زكاه|الطهور|ركعتين|رمضان/ },
    { id: 'ethics', n: 'الأخلاق', re: /خلق|اخلاق|صدق|كذب|امانه|حياء|رحمه|تبسم|غضب|حلم|تواضع|كبر|غيبه|حسد|لسان|كلمه/ },
    { id: 'family', n: 'الأسرة والجيران', re: /والد|والدي|امك|ابويه|زوج|اهله|رحم|جار|ولد|عيال/ },
    { id: 'knowledge', n: 'العلم', re: /علم|تعلم|فقه|القران|قران|العلماء/ },
    { id: 'charity', n: 'الصدقة والإحسان', re: /صدقه|انفاق|مسكين|يتيم|بذل|اطعام|اعان/ },
    { id: 'dhikr', n: 'الذكر والدعاء', re: /ذكر|دعاء|الدعاء|تسبيح|استغفار|سبحان|الحمد|الصلاه علي/ },
    { id: 'patience', n: 'الصبر والتوبة', re: /صبر|توبه|ابتلاء|مصيبه|رضا|توكل|رزق|بلاء/ },
    { id: 'deal', n: 'المعاملات', re: /بيع|ربا|تجاره|غش|عهد|وفاء|ظلم|دين |قرض/ }
  ];

  var S = { ctx: [], pos: 0, mode: 'single', chip: 'all', title: '' };
  var normCache = null;

  function data() { return (typeof HADITHS_DATA !== 'undefined') ? HADITHS_DATA : []; }
  function norms() {
    if (!normCache || normCache.length !== data().length) {
      normCache = data().map(function (h) { return normAr(h.text + ' ' + h.explanation + ' ' + h.source); });
    }
    return normCache;
  }
  function key(h) { return normAr(h.text).slice(0, 60); }
  function favs() { return AF.lsGet(FAV_KEY, []); }
  function isFav(h) { return favs().indexOf(key(h)) > -1; }
  function toggleFav(h) {
    var f = favs(), k = key(h), i = f.indexOf(k);
    if (i > -1) f.splice(i, 1); else f.push(k);
    AF.lsSet(FAV_KEY, f);
    return i === -1;
  }
  function indicesAll() { return data().map(function (_, i) { return i; }); }

  function dayIndex() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % data().length;
  }

  function topicIdx(id) {
    var t = TOPICS.filter(function (x) { return x.id === id; })[0], N = norms();
    return indicesAll().filter(function (i) { return t.re.test(N[i]); });
  }
  function favIdx() {
    var f = favs();
    return indicesAll().filter(function (i) { return f.indexOf(key(data()[i])) > -1; });
  }
  function searchIdx(term) {
    var toks = normAr(term).split(/\s+/).filter(Boolean).map(function (w) { return w.length > 3 ? w.replace(/^ال/, '') : w; }), N = norms();
    return indicesAll().filter(function (i) { return toks.every(function (t) { return N[i].indexOf(t) > -1; }); });
  }

  function chipsHtml() {
    var n = favs().length;
    var list = [['all', 'الكل'], ['today', 'حديث اليوم'], ['favs', 'المحفوظة (' + AF.toAr(n) + ')']].concat(TOPICS.map(function (t) { return [t.id, t.n]; }));
    return '<div class="ax-chips">' + list.map(function (c) {
      return '<button type="button" class="ax-chip" data-hchip="' + c[0] + '" aria-pressed="' + (S.chip === c[0]) + '">' + esc(c[1]) + '</button>';
    }).join('') + '</div>';
  }

  function cardHtml() {
    var i = S.ctx[S.pos], h = data()[i];
    if (!h) return '<div class="ax-card ax-muted" style="text-align:center">لا توجد أحاديث هنا بعد.</div>';
    var fav = isFav(h);
    return '<div class="ax-card" id="axHCard" style="display:flex;flex-direction:column;height:66vh;min-height:380px;box-sizing:border-box">' +
      '<div class="ax-row" style="justify-content:space-between;margin-bottom:8px;flex:none"><span class="ax-tag">' + esc(S.title) + ' · ' + AF.toAr(S.pos + 1) + ' من ' + AF.toAr(S.ctx.length) + '</span>' +
      '<button type="button" class="ax-btn" data-hact="fav" aria-pressed="' + fav + '" style="' + (fav ? 'color:#f43f5e' : '') + '"><i class="' + (fav ? 'fas' : 'far') + ' fa-heart"></i> ' + (fav ? 'محفوظ' : 'حفظ') + '</button></div>' +
      '<div style="flex:1;min-height:0;overflow-y:auto;padding:4px 2px">' +
        '<div style="font-family:Amiri,serif;font-size:1.3rem;line-height:2.1;color:var(--primary,#D4AF37);text-align:center">' + esc(h.text) + '</div>' +
        '<div class="ax-muted" style="margin-top:10px;text-align:center">📚 ' + esc(h.source) + '</div>' +
        '<div class="ax-tip" style="margin-top:12px"><b>💡 الشرح:</b> ' + esc(h.explanation) + '</div>' +
      '</div>' +
      '<div style="flex:none;margin-top:10px;padding-top:10px;border-top:1px solid var(--border,rgba(255,255,255,.1))">' +
        '<div class="ax-row" style="justify-content:center">' +
          '<button type="button" class="ax-btn" data-hact="prev"' + (S.pos > 0 ? '' : ' disabled') + '><i class="fas fa-chevron-right"></i></button>' +
          '<button type="button" class="ax-btn primary" data-hact="rand"><i class="fas fa-shuffle"></i> عشوائي</button>' +
          '<button type="button" class="ax-btn" data-hact="next"' + (S.pos < S.ctx.length - 1 ? '' : ' disabled') + '><i class="fas fa-chevron-left"></i></button>' +
        '</div>' +
        '<div class="ax-row" style="justify-content:center;margin-top:8px"><button type="button" class="ax-btn" data-hact="copy"><i class="fas fa-copy"></i> نسخ</button>' +
          '<button type="button" class="ax-btn" data-hact="share"><i class="fas fa-share-nodes"></i> مشاركة</button>' +
          '<button type="button" class="ax-btn" data-hact="list"><i class="fas fa-list"></i> القائمة</button></div>' +
      '</div>' +
      '</div>';
  }

  function listHtml() {
    if (!S.ctx.length) return '<div class="ax-card ax-muted" style="text-align:center;line-height:2">' + (S.chip === 'favs' ? 'لم تحفظ أي حديث بعد. اضغط على ♡ داخل أي حديث.' : 'لا توجد نتائج. جرّب كلمة أخرى.') + '</div>';
    return '<div class="ax-title" style="margin:4px">' + esc(S.title) + ' — ' + AF.toAr(S.ctx.length) + ' حديث</div>' +
      S.ctx.map(function (i, p) {
        var h = data()[i];
        return '<div class="ax-hit" data-hopen="' + p + '"><div style="font-family:Amiri,serif;line-height:1.9">' + esc(h.text.length > 150 ? h.text.slice(0, 150) + '…' : h.text) + '</div><div class="ax-muted" style="margin-top:4px">' + esc(h.source) + '</div></div>';
      }).join('');
  }

  function paint() {
    var b = $('axHBody'); if (!b) return;
    var ch = $('axHChips'); if (ch) ch.innerHTML = chipsHtml();
    b.innerHTML = S.mode === 'single' ? cardHtml() : listHtml();
  }

  function setContext(ctx, title, mode, start) {
    S.ctx = ctx; S.title = title; S.mode = mode; S.pos = start || 0;
    paint();
  }

  function applyChip(id) {
    S.chip = id;
    var all = indicesAll();
    if (id === 'all') setContext(all, 'كل الأحاديث', 'single', Math.floor(Math.random() * all.length));
    else if (id === 'today') setContext([dayIndex()], 'حديث اليوم', 'single', 0);
    else if (id === 'favs') setContext(favIdx(), 'المحفوظة', 'list', 0);
    else { var t = TOPICS.filter(function (x) { return x.id === id; })[0]; setContext(topicIdx(id), t.n, 'list', 0); }
  }

  function cur() { return data()[S.ctx[S.pos]]; }
  function hText(h) { return h.text + '\n\nالمصدر: ' + h.source + '\n\nالشرح: ' + h.explanation + '\n\nمنصة الفتح'; }

  window.showHadithView = function () {
    var c = $('dynamicView'); if (!c) return;
    c.innerHTML =
      '<div class="ax-wrap" id="axHadith">' +
        '<div class="ax-card" style="padding:12px"><div class="ax-row" style="flex-wrap:nowrap"><input class="ax-input" id="axHQ" placeholder="ابحث: الرحمة، الصلاة، البخاري…" style="padding:11px 14px">' +
          '<button type="button" class="ax-btn primary" id="axHGo"><i class="fas fa-search"></i></button></div></div>' +
        '<div id="axHChips"></div><div id="axHBody"></div>' +
      '</div>';
    var q = $('axHQ');
    function go() {
      var t = q.value.trim();
      if (!t) { if (window.toast) toast('اكتب كلمة للبحث'); return; }
      S.chip = '';
      var r = searchIdx(t);
      setContext(r, 'نتائج «' + t + '»', 'list', 0);
    }
    $('axHGo').addEventListener('click', go);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    applyChip('all');
  };
  window.randomHadith = function () { if ($('axHadith')) applyChip('all'); };
  window.copyHadith = function () { var h = $('axHadith') ? cur() : null; if (h) AF.copy(hText(h), 'تم نسخ الحديث ✅'); };

  document.addEventListener('click', function (e) {
    var root = $('axHadith'); if (!root || !root.contains(e.target)) return;
    var t;
    if ((t = e.target.closest('[data-hchip]'))) { applyChip(t.getAttribute('data-hchip')); return; }
    if ((t = e.target.closest('[data-hopen]'))) { S.pos = +t.getAttribute('data-hopen'); S.mode = 'single'; paint(); root.scrollIntoView({ behavior: 'smooth' }); return; }
    if ((t = e.target.closest('[data-hact]'))) {
      var a = t.getAttribute('data-hact'), h = cur();
      if (a === 'prev' && S.pos > 0) { S.pos--; paint(); }
      else if (a === 'next' && S.pos < S.ctx.length - 1) { S.pos++; paint(); }
      else if (a === 'rand') { S.pos = Math.floor(Math.random() * S.ctx.length); paint(); }
      else if (a === 'copy' && h) AF.copy(hText(h), 'تم نسخ الحديث ✅');
      else if (a === 'share' && h) AF.share(hText(h));
      else if (a === 'list') { S.mode = 'list'; paint(); }
      else if (a === 'fav' && h) { var on = toggleFav(h); if (window.toast) toast(on ? '❤️ تمت إضافة الحديث للمحفوظات' : 'تم حذفه من المحفوظات'); paint(); }
    }
  });
})(window.AlFath);


/* ---------------------------------------------------------------------
   7) تطوير قسم الأسئلة الدينية: جولات، تقدّم، إحصائيات، مراجعة الأخطاء
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;
  var KEY = 'alfath.quiz.stats';
  var st = Object.assign({ answered: 0, correct: 0, best: 0, streak: 0, bestStreak: 0 }, AF.lsGet(KEY, {}));
  var R = null; // الجولة الحالية: {list, i, score, answered, wrong, open}

  function save() { AF.lsSet(KEY, st); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function all() { return (typeof ALL_QUESTIONS !== 'undefined') ? ALL_QUESTIONS : []; }

  // خلط الخيارات مع إبقاء «جميع ما سبق» ونحوها في آخر القائمة
  function prep(q) {
    var opts = q.options.map(function (o, i) { return { o: o, ok: i === q.correct }; });
    var pinned = opts.filter(function (x) { return /جميع|كل ما|كلها|كل الإجابات/.test(x.o); });
    var free = shuffle(opts.filter(function (x) { return pinned.indexOf(x) < 0; }));
    var arr = free.concat(pinned);
    return { question: q.question, explanation: q.explanation, options: arr.map(function (x) { return x.o; }), correct: arr.map(function (x) { return x.ok; }).indexOf(true) };
  }

  function startRound(n) {
    R = { list: shuffle(all()).slice(0, n || 10).map(prep), i: 0, score: 0, answered: false, wrong: [], open: !n };
    if (n === 0) { R.list = []; R.open = true; nextOpen(); }
  }
  function nextOpen() { R.list.push(prep(all()[Math.floor(Math.random() * all().length)])); R.i = R.list.length - 1; R.answered = false; }

  function statsCard() {
    var acc = st.answered ? Math.round(st.correct / st.answered * 100) : 0;
    return '<div class="ax-card"><div class="ax-row" style="justify-content:space-around;text-align:center">' +
      stat('🔥', st.streak, 'متتالية') + stat('✅', AF.toAr(acc) + '٪', 'الدقة') + stat('🏆', AF.toAr(st.best) + '/١٠', 'أفضل جولة') + stat('📝', st.answered, 'أجبت') + '</div></div>';
  }
  function stat(i, v, l) { return '<div><div style="font-size:1.3rem">' + i + '</div><div style="font-weight:800;color:var(--primary,#D4AF37)">' + (typeof v === 'number' ? AF.toAr(v) : v) + '</div><div class="ax-muted" style="font-size:.7rem">' + l + '</div></div>'; }

  function startScreen() {
    return '<div class="ax-hero"><i class="fas fa-circle-question ax-hero-ico"></i><h2>أسئلة دينية</h2><p>' + AF.toAr(all().length) + ' سؤالاً. اختر جولة أو تدريباً مفتوحاً.</p></div>' + statsCard() +
      '<div class="ax-row" style="justify-content:center;flex-direction:column;align-items:stretch">' +
        '<button type="button" class="ax-btn primary" style="justify-content:center;padding:14px" data-qz="round10"><i class="fas fa-flag-checkered"></i> جولة من ١٠ أسئلة</button>' +
        '<button type="button" class="ax-btn" style="justify-content:center;padding:14px" data-qz="round5"><i class="fas fa-bolt"></i> جولة سريعة (٥ أسئلة)</button>' +
        '<button type="button" class="ax-btn" style="justify-content:center;padding:14px" data-qz="open"><i class="fas fa-infinity"></i> تدريب مفتوح</button></div>';
  }

  function questionScreen() {
    var q = R.list[R.i], total = R.open ? null : R.list.length;
    return statsCard() + '<div class="ax-card">' +
      '<div class="ax-row" style="justify-content:space-between"><span class="ax-tag">' + (R.open ? 'تدريب مفتوح' : 'السؤال ' + AF.toAr(R.i + 1) + ' من ' + AF.toAr(total)) + '</span><span class="ax-tag">الجولة: ' + AF.toAr(R.score) + '</span></div>' +
      (R.open ? '' : '<div class="ax-prog"><i style="width:' + (R.i / total * 100) + '%"></i></div>') +
      '<div style="font-weight:800;line-height:1.9;margin:10px 0 4px">' + esc(q.question) + '</div>' +
      q.options.map(function (o, i) { return '<button type="button" class="ax-opt" data-qa="' + i + '">' + esc(o) + '</button>'; }).join('') +
      '<div id="axQRes"></div></div>' +
      '<div class="ax-row" style="justify-content:center"><button type="button" class="ax-btn" data-qz="menu"><i class="fas fa-house"></i> القائمة</button></div>';
  }

  function resultScreen() {
    var n = R.list.length, pct = Math.round(R.score / n * 100);
    if (n === 10 && R.score > st.best) { st.best = R.score; save(); }
    var msg = pct >= 90 ? 'ما شاء الله، مستوى ممتاز 🌟' : pct >= 70 ? 'أحسنت، استمر 👏' : pct >= 50 ? 'جيد، وبالمراجعة تتحسن' : 'لا بأس، المعرفة تُبنى بالتكرار 📖';
    return '<div class="ax-card" style="text-align:center"><div style="font-size:2.4rem">' + (pct >= 70 ? '🏆' : '📚') + '</div>' +
      '<h3 style="color:var(--primary,#D4AF37);margin:6px 0">' + AF.toAr(R.score) + ' من ' + AF.toAr(n) + '</h3><div class="ax-muted">' + msg + '</div>' +
      (R.wrong.length ? '<div style="text-align:right;margin-top:14px"><div class="ax-title">راجع أخطاءك:</div>' + R.wrong.map(function (w) {
        return '<div class="ax-ex" style="display:block"><div>' + esc(w.q) + '</div><div class="ax-muted" style="margin-top:4px">✔ ' + esc(w.a) + ' — ' + esc(w.e) + '</div></div>';
      }).join('') + '</div>' : '') +
      '<div class="ax-row" style="justify-content:center;margin-top:14px"><button type="button" class="ax-btn primary" data-qz="round' + (n === 5 ? '5' : '10') + '"><i class="fas fa-rotate"></i> جولة جديدة</button><button type="button" class="ax-btn" data-qz="menu">القائمة</button></div></div>';
  }

  function paint(done) {
    var c = $('axQuiz'); if (!c) return;
    c.innerHTML = !R ? startScreen() : (done ? resultScreen() : questionScreen());
  }

  window.showQuestionsView = function () {
    var c = $('dynamicView'); if (!c) return;
    c.innerHTML = '<div class="ax-wrap" id="axQuiz"></div>';
    R = null; paint();
  };
  window.loadRandomQuestion = function () { if ($('axQuiz')) { startRound(0); paint(); } };

  document.addEventListener('click', function (e) {
    var root = $('axQuiz'); if (!root || !root.contains(e.target)) return;
    var t;
    if ((t = e.target.closest('[data-qz]'))) {
      var a = t.getAttribute('data-qz');
      if (a === 'menu') { R = null; paint(); }
      else if (a === 'round10') { startRound(10); paint(); }
      else if (a === 'round5') { startRound(5); paint(); }
      else if (a === 'open') { startRound(0); paint(); }
      else if (a === 'next') {
        if (R.open) { nextOpen(); paint(); }
        else if (R.i >= R.list.length - 1) paint(true);
        else { R.i++; R.answered = false; paint(); }
      }
      return;
    }
    if ((t = e.target.closest('[data-qa]')) && R && !R.answered) {
      R.answered = true;
      var pick = +t.getAttribute('data-qa'), q = R.list[R.i], ok = pick === q.correct;
      st.answered++;
      if (ok) { st.correct++; st.streak++; R.score++; if (st.streak > st.bestStreak) st.bestStreak = st.streak; }
      else { st.streak = 0; R.wrong.push({ q: q.question, a: q.options[q.correct], e: q.explanation }); }
      save();
      root.querySelectorAll('.ax-opt').forEach(function (b, i) {
        b.style.pointerEvents = 'none';
        if (i === q.correct) b.classList.add('ok'); else if (i === pick) b.classList.add('bad');
      });
      var last = !R.open && R.i === R.list.length - 1;
      $('axQRes').innerHTML = '<div class="ax-tip" style="' + (ok ? '' : 'background:rgba(239,68,68,.1);border-color:#EF4444') + '">' + (ok ? '✅ صحيح! ' : '❌ الإجابة الصحيحة: ' + esc(q.options[q.correct]) + '. ') + esc(q.explanation) + '</div>' +
        '<div style="text-align:center;margin-top:12px"><button type="button" class="ax-btn primary" data-qz="next">' + (last ? 'عرض النتيجة' : 'التالي') + ' <i class="fas fa-chevron-left"></i></button></div>';
    }
  });
})(window.AlFath);

/* ---------------------------------------------------------------------
   8) مساعد الفتح — محرك ردود مطوّر وفهم أعمق لمحتوى المنصة
      يجيب من محتوى المنصة مباشرة (قرآن، أحاديث، أدعية، أذكار، أسماء،
      قصص أنبياء وقصص قرآن، سيرة، دروس، تجويد، رقية، أسئلة، أوقات صلاة،
      تاريخ، وفقه ميسّر) مع معالجة ذكية للمرادفات واللهجات وتعدد النتائج.
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;
  var HIST_KEY = 'alfath.chat.v2';

  var FAQ = [
    { k: ['أركان الإسلام', 'اركان الاسلام', 'خمسة أركان'], a: '🕋 **أركان الإسلام الخمسة** (حديث ابن عمر، متفق عليه):\n1. شهادة أن لا إله إلا الله وأن محمداً رسول الله\n2. إقام الصلاة\n3. إيتاء الزكاة\n4. صوم رمضان\n5. حج البيت لمن استطاع إليه سبيلاً', c: ['أركان الإيمان', 'ما هو الإحسان؟'] },
    { k: ['أركان الإيمان', 'اركان الايمان', 'ستة أركان'], a: '🌟 **أركان الإيمان الستة** (حديث جبريل، رواه مسلم):\n1. الإيمان بالله\n2. وملائكته\n3. وكتبه\n4. ورسله\n5. واليوم الآخر\n6. والإيمان بالقدر خيره وشره', c: ['أركان الإسلام', 'ما هو الإحسان؟'] },
    { k: ['ما هو الإحسان', 'تعريف الإحسان', 'مراتب الدين'], a: '✨ **الإحسان**: «أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك» (حديث جبريل، مسلم).\nومراتب الدين ثلاث: الإسلام، ثم الإيمان، ثم الإحسان.', c: ['أركان الإسلام', 'أركان الإيمان'] },
    { k: ['عدد ركعات الصلوات', 'كم ركعة', 'عدد الركعات', 'ركعات الصلاة', 'عدد ركعات'], a: '🕌 **عدد ركعات الفرائض**:\n• الفجر: ركعتان\n• الظهر: أربع\n• العصر: أربع\n• المغرب: ثلاث\n• العشاء: أربع\n\n**السنن الرواتب (12 ركعة)**: ركعتان قبل الفجر، وأربع قبل الظهر، وركعتان بعده، وركعتان بعد المغرب، وركعتان بعد العشاء (حديث أم حبيبة، مسلم).\n**الوتر**: ركعة فأكثر، وأقله ركعة.', c: ['كيف أصلي؟', 'أوقات الصلاة'] },
    { k: ['كيف أصلي', 'كيفية الصلاة', 'صفة الصلاة', 'خطوات الصلاة', 'أركان الصلاة'], a: '🕌 **صفة الصلاة باختصار**:\n1. النية والوقوف في القبلة ثم تكبيرة الإحرام\n2. دعاء الاستفتاح ثم الاستعاذة والبسملة\n3. قراءة الفاتحة وما تيسر من القرآن\n4. الركوع: «سبحان ربي العظيم»\n5. الرفع: «سمع الله لمن حمده، ربنا ولك الحمد»\n6. السجود: «سبحان ربي الأعلى» ثم الجلوس بين السجدتين ثم سجدة ثانية\n7. التشهد في الركعة الثانية والأخيرة، ثم الصلاة الإبراهيمية\n8. التسليم عن اليمين والشمال\n\nمع الطمأنينة في كل ركن. وللتعلّم الأفضل: درس الصلاة في قسم «دروس الإسلام».', c: ['كيف أتوضأ؟', 'عدد الركعات'], go: 'lessons' },
    { k: ['كيف أتوضأ', 'خطوات الوضوء', 'فروض الوضوء', 'صفة الوضوء', 'طريقة الوضوء'], a: '💧 **خطوات الوضوء** (قال تعالى: ﴿فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ…﴾):\n1. النية والتسمية\n2. غسل الكفين ثلاثاً\n3. المضمضة والاستنشاق ثلاثاً\n4. غسل الوجه ثلاثاً\n5. غسل اليدين إلى المرفقين ثلاثاً (اليمنى ثم اليسرى)\n6. مسح الرأس كاملاً ثم الأذنين\n7. غسل الرجلين إلى الكعبين ثلاثاً (اليمنى ثم اليسرى)\n\nويُراعى الترتيب والموالاة. ويُقال بعده: «أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله».', c: ['نواقض الوضوء', 'كيف أغتسل؟'] },
    { k: ['نواقض الوضوء', 'مبطلات الوضوء', 'ما ينقض الوضوء'], a: '⚠️ **نواقض الوضوء** المتفق عليها:\n• خروج شيء من السبيلين (بول، غائط، ريح)\n• زوال العقل بنوم مستغرق أو إغماء أو جنون\n\nوهناك أمور اختلف فيها الفقهاء، كلمس الفرج، وأكل لحم الإبل، ولمس المرأة؛ والأحوط الرجوع لقول مذهبك أو عالم موثوق.', c: ['كيف أتوضأ؟'] },
    { k: ['كيف أغتسل', 'غسل الجنابة', 'صفة الغسل', 'كيفية الغسل'], a: '🚿 **صفة الغسل من الجنابة** (حديث عائشة وميمونة):\n1. النية\n2. غسل الكفين ثم الفرج وما أصابه\n3. الوضوء كاملاً\n4. صبّ الماء على الرأس ثلاثاً مع تخليل الشعر\n5. تعميم الماء على سائر الجسد بدءاً بالأيمن\n\n**موجبات الغسل**: الجنابة، والحيض، والنفاس، وغسل الميت واجب على الأحياء.', c: ['كيف أتوضأ؟'] },
    { k: ['أوقات الصلوات الخمس', 'متى يدخل وقت', 'تعريف أوقات الصلاة', 'وقت الصلاة شرعا'], a: '⏰ **ضوابط أوقات الصلاة**:\n• الفجر: من طلوع الفجر الصادق إلى طلوع الشمس\n• الظهر: من زوال الشمس إلى أن يصير ظل كل شيء مثله\n• العصر: إلى غروب الشمس، ويُكره تأخيرها إلى الاصفرار\n• المغرب: من الغروب إلى مغيب الشفق الأحمر\n• العشاء: إلى منتصف الليل اختياراً، وإلى الفجر عند الحاجة\n\nولمعرفة مواقيت مدينتك اليوم اسألني: «الصلاة القادمة».', c: ['الصلاة القادمة', 'أوقات النهي'] },
    { k: ['أوقات النهي', 'اوقات النهي', 'وقت النهي عن الصلاة'], a: '🚫 **أوقات النهي عن النافلة المطلقة**:\n• من بعد صلاة الفجر حتى ترتفع الشمس قدر رمح\n• عند قيام الشمس في كبد السماء حتى تزول\n• من بعد صلاة العصر حتى تغرب الشمس\n\nويجوز فيها ما له سبب كصلاة الجنازة وركعتي الطواف عند كثير من العلماء، وقضاء الفرائض الفائتة.', c: ['أوقات الصلاة'] },
    { k: ['نصاب الزكاة', 'كم الزكاة', 'مقدار الزكاة', 'زكاة المال', 'شروط الزكاة', 'كيف أحسب زكاة'], a: '💰 **زكاة المال**:\n• المقدار: **ربع العشر (2.5%)** من المال الذي بلغ النصاب وحال عليه الحول\n• نصاب الذهب: **85 جراماً**، ونصاب الفضة: **595 جراماً** تقريباً\n• يُقدَّر نصاب النقود بما يعادل أحدهما بسعر اليوم، ويفضّل كثير من المعاصرين اعتماد الأحوط للفقراء\n\nولا أحسب لك الزكاة نيابة عنك لأن أحوال الأموال تختلف؛ استشر عالماً أو جهة موثوقة لحالتك.', c: ['مصارف الزكاة'] },
    { k: ['مصارف الزكاة', 'من يستحق الزكاة', 'الأصناف الثمانية', 'لمن تعطى الزكاة'], a: '🤲 **مصارف الزكاة الثمانية** (التوبة: 60):\nالفقراء، والمساكين، والعاملون عليها، والمؤلفة قلوبهم، وفي الرقاب، والغارمون، وفي سبيل الله، وابن السبيل.', c: ['نصاب الزكاة'] },
    { k: ['مفطرات الصيام', 'ما يفطر', 'مبطلات الصيام', 'ما يبطل الصيام'], a: '🌙 **مفطرات الصيام**:\n• الأكل والشرب عمداً\n• الجماع\n• القيء عمداً\n• خروج المني بشهوة\n• الحيض والنفاس\n• نية الإفطار\n\nمن أكل أو شرب **ناسياً** فصومه صحيح (متفق عليه). والمريض والمسافر يفطران ويقضيان، والعاجز عن الصيام لكبر سنه يطعم عن كل يوم مسكيناً.', c: ['صيام التطوع', 'ليلة القدر'] },
    { k: ['صيام التطوع', 'صيام النافلة', 'ايام الصيام المستحبة', 'صيام السنة', 'صيام الاثنين'], a: '🌙 **أيام يُستحب صيامها**:\n• الاثنين والخميس\n• ثلاثة أيام من كل شهر (الأيام البيض: 13، 14، 15)\n• ست من شوال\n• يوم عرفة لغير الحاج\n• عاشوراء مع صيام يوم قبله أو بعده\n• شهر المحرم وشعبان عموماً', c: ['مفطرات الصيام', 'ليلة القدر'] },
    { k: ['ليلة القدر'], a: '🌟 **ليلة القدر** خير من ألف شهر (سورة القدر)، وتُلتمس في **العشر الأواخر من رمضان**، وأرجاها الليالي الوتر.\nومن دعائها: «اللهم إنك عفوٌّ تحب العفو فاعف عني» (الترمذي).', c: ['صيام التطوع'] },
    { k: ['أركان الحج', 'اركان الحج', 'كيف أحج', 'مناسك الحج', 'خطوات الحج'], a: '🕋 **أركان الحج** عند الجمهور: الإحرام، والوقوف بعرفة، وطواف الإفاضة، والسعي بين الصفا والمروة.\n\n**أنواع النسك**: التمتع، والقِران، والإفراد.\n**التلبية**: «لبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك، لا شريك لك».\n\nو**أركان العمرة**: الإحرام، والطواف، والسعي. ويُنصح بالتعلّم من مرشد معتمد قبل السفر.', c: ['أنواع النسك'] },
    { k: ['صلاة الجمعة', 'آداب الجمعة', 'سنن الجمعة', 'فضل الجمعة', 'يوم الجمعة'], a: '🕌 **الجمعة**:\n• صلاتها ركعتان بعد خطبتين، وهي واجبة على الرجل المسلم المقيم\n• من سننها: الغسل، والتطيب، والتبكير، ولبس أحسن الثياب\n• قراءة سورة الكهف في يومها وليلتها\n• الإكثار من الصلاة على النبي ﷺ\n• تحري ساعة الإجابة، وأرجاها آخر ساعة بعد العصر', c: ['الصلاة على النبي'] },
    { k: ['صلاة المسافر', 'قصر الصلاة', 'جمع الصلاة', 'الصلاة في السفر'], a: '🧳 **صلاة المسافر**:\n• يُقصر الرباعي (الظهر والعصر والعشاء) إلى ركعتين\n• يجوز الجمع بين الظهر والعصر، وبين المغرب والعشاء\n• مسافة القصر عند جمهور العلماء نحو **80 كم** تقريباً\n• يبدأ القصر إذا فارق عمران بلده', c: ['عدد الركعات'] },
    { k: ['صلاة الاستخارة', 'الاستخارة', 'دعاء الاستخارة'], a: '🤲 **الاستخارة**: ركعتان من غير الفريضة، ثم الدعاء:\n\n«اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ»\n\n(رواه البخاري) ويسمّي حاجته عند قوله «هذا الأمر».', c: [] },
    { k: ['صلاة الجنازة', 'كيف نصلي على الميت'], a: '🕊️ **صلاة الجنازة** أربع تكبيرات بلا ركوع ولا سجود:\n1. تكبيرة الإحرام ثم الفاتحة\n2. تكبيرة ثم الصلاة الإبراهيمية\n3. تكبيرة ثم الدعاء للميت: «اللهم اغفر له وارحمه وعافه واعف عنه…»\n4. تكبيرة ثم دعاء قصير، ثم التسليم', c: [] },
    { k: ['سجود السهو'], a: '📌 **سجود السهو** يُشرع عند الزيادة في الصلاة أو النقص أو الشك: سجدتان، قبل السلام أو بعده بحسب الحال، وفي ذلك تفصيل بين المذاهب.\nوإن شككت فابنِ على الأقل المتيقَّن ثم اسجد للسهو.', c: [] },
    { k: ['سجود التلاوة'], a: '📖 **سجود التلاوة**: يُسن عند المرور بآية سجدة في القرآن؛ تكبّر وتسجد سجدة واحدة وتقول: «سبحان ربي الأعلى» وتدعو، وليس فيها تشهد ولا تسليم عند أكثر العلماء.', c: [] },
    { k: ['زكاة الفطر', 'صلاة العيد', 'العيد'], a: '🎉 **العيد**:\n• صلاة العيد ركعتان بتكبيرات زوائد، وتُسن الخطبة بعدها\n• يُسن التكبير من غروب ليلة العيد (وفي الأضحى أيام التشريق أيضاً)\n• **زكاة الفطر**: صاع من طعام البلد عن كل فرد، وتُخرج قبل صلاة العيد', c: [] },
    { k: ['الأذكار بعد الصلاة', 'اذكار بعد الصلاه', 'ما يقال بعد الصلاة'], a: '🌿 **بعد السلام من الفريضة**:\n• «أستغفر الله» ثلاثاً\n• «اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام»\n• التسبيح 33، والتحميد 33، والتكبير 34\n• آية الكرسي، والمعوذات\n• «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»', c: ['أذكار الصباح'], go: 'azkar' },
    { k: ['صيغة الصلاة على النبي', 'الصلاة الإبراهيمية', 'الصلاة على النبي', 'كيف اصلي على النبي'], a: '🌹 **الصلاة الإبراهيمية**:\n«اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ»\n\nومن صلى على النبي ﷺ مرة صلى الله عليه بها عشراً (مسلم).', c: [] },
    { k: ['دعاء دخول المسجد', 'دعاء الخروج من المسجد', 'دعاء المسجد'], a: '🕌 **دخول المسجد**: يقدّم رجله اليمنى ويقول: «اللهم افتح لي أبواب رحمتك».\n**الخروج**: يقدّم اليسرى ويقول: «اللهم إني أسألك من فضلك». ويسلّم على النبي ﷺ عند الدخول والخروج.', c: [] },
    { k: ['بر الوالدين', 'فضل بر الوالدين', 'حق الوالدين', 'حق الام'], a: '❤️ **بر الوالدين** قرينُ التوحيد في القرآن: ﴿وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا﴾ [الإسراء: 23].\nوجاء رجل يسأل: من أحق الناس بحسن صحابتي؟ قال: «أمك» ثلاثاً ثم قال: «ثم أبوك» (متفق عليه).', c: ['حديث عن بر الوالدين'] },
    { k: ['شروط التوبة', 'التوبة النصوح', 'كيف اتوب', 'كيف أتوب', 'شروط التوبه'], a: '🌿 **شروط التوبة النصوح**:\n1. الإقلاع عن الذنب فوراً\n2. الندم على ما مضى\n3. العزم على عدم العودة\n4. ردّ الحقوق لأصحابها إن كان الذنب متعلقاً بحق آدمي\n\nوتذكّر: ﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾ [الزمر: 53]. بابُ التوبة مفتوح ما لم تطلع الشمس من مغربها أو تبلغ الروح الحلقوم.', c: ['دعاء التوبة', 'سيد الاستغفار'] },
    { k: ['شروط لا إله إلا الله', 'شروط الشهادة', 'معنى لا إله إلا الله', 'معنى لا اله الا الله'], a: '☝️ **معنى «لا إله إلا الله»**: لا معبود بحق إلا الله.\n\n**شروطها** (كما ذكرها العلماء): العلم، واليقين، والإخلاص، والصدق، والمحبة، والانقياد، والقبول، والكفر بما يُعبد من دون الله.', c: ['أركان الإسلام'] },
    { k: ['الخلفاء الراشدون', 'الخلفاء الراشدين'], a: '👑 **الخلفاء الراشدون** بالترتيب: أبو بكر الصديق، ثم عمر بن الخطاب، ثم عثمان بن عفان، ثم علي بن أبي طالب رضي الله عنهم أجمعين.', c: ['العشرة المبشرون بالجنة'] },
    { k: ['العشرة المبشرون', 'المبشرين بالجنة'], a: '🌟 **العشرة المبشرون بالجنة**: أبو بكر، عمر، عثمان، علي، طلحة بن عبيد الله، الزبير بن العوام، عبد الرحمن بن عوف، سعد بن أبي وقاص، سعيد بن زيد، أبو عبيدة بن الجراح رضي الله عنهم.', c: ['الخلفاء الراشدون'] },
    { k: ['الأشهر الحرم', 'اشهر الحرم', 'أشهر السنة الهجرية', 'الأشهر الهجرية', 'شهور السنة الهجرية'], a: '📅 **الأشهر الهجرية**: محرّم، صفر، ربيع الأول، ربيع الآخر، جمادى الأولى، جمادى الآخرة، رجب، شعبان، رمضان، شوال، ذو القعدة، ذو الحجة.\n**الأشهر الحُرُم** أربعة: ذو القعدة، ذو الحجة، المحرم، ورجب.', c: ['كم باقي على رمضان'] },
    { k: ['عدد آيات القرآن', 'كم آية في القرآن', 'عدد سور القرآن', 'كم عدد السور', 'كم عدد اجزاء القرآن', 'أطول سورة', 'أقصر سورة', 'أطول آية', 'حقائق عن القرآن', 'أول ما نزل'], a: '📖 **عن القرآن الكريم**:\n• 114 سورة، و30 جزءاً، و60 حزباً\n• عدد الآيات 6236 على العدّ الكوفي المشهور\n• أطول سورة: البقرة (286 آية)، وأقصرها: الكوثر (3 آيات)\n• أطول آية: آية الدَّين (البقرة 282)\n• أول ما نزل: ﴿اقْرَأْ بِاسْمِ رَبِّكَ﴾ في سورة العلق\n• أعظم آية: آية الكرسي (البقرة 255)', c: ['تفسير آية الكرسي'] },
    { k: ['المرأة الحائض', 'الحائض', 'صلاة الحائض', 'صيام الحائض'], a: '🌸 **الحائض والنفساء**: لا تصلي ولا تصوم زمن الحيض، وتقضي **الصوم** دون **الصلاة** (حديث عائشة، متفق عليه). ولها الذكر والدعاء، ولا بأس بقراءة القرآن من غير مسّ المصحف عند كثير من العلماء، وللتفصيل راجع عالمة أو عالماً موثوقاً.', c: [] },
    { k: ['كيف أسلم', 'اريد ان اسلم', 'أريد أن أسلم', 'كيف ادخل الاسلام', 'كيف أصبح مسلم'], a: '🌙 **أهلاً بك، وهذه لحظة عظيمة.** الدخول في الإسلام يكون بنطق الشهادتين عن علمٍ ويقين:\n\n«أشهد أن لا إله إلا الله، وأشهد أن محمداً رسول الله»\n\nثم تتعلّم أركان الإسلام شيئاً فشيئاً. وأنصحك بالتواصل مع أقرب مركز إسلامي أو شخص مسلم تثق به ليعينك ويرافقك في بدايتك. ومن أسلم صدقاً غفر الله له ما مضى.', c: ['أركان الإسلام', 'كيف أصلي؟'], go: 'lessons' },
    { k: ['api للمطورين', 'api المنصة', 'كيف استخدم api', 'واجهة برمجية', 'للمطورين'], a: '👨‍💻 **API منصة الفتح** مجاني بصيغة JSON وبدون مفتاح، ويتيح لك استخدام القرآن والأحاديث والأذكار والأدعية وأسماء الله والتجويد والرقية ومواقيت الصلاة في تطبيقك.\n\nمثال: افتح الرابط `/api/v1/hadith.json` من موقعك. في قسم «API للمطورين» التوثيق الكامل وتجربة حيّة وأمثلة الكود وSDK.', c: ['افتح API للمطورين'], go: 'api' },
    { k: ['الرقية الشرعية', 'رقية شرعية', 'كيف ارقي نفسي', 'كيف أرقي نفسي', 'الرقية'], a: '🛡️ **الرقية الشرعية**: قراءة القرآن والأدعية الثابتة بقصد الاستشفاء والتحصين، والشافي هو الله.\n\n**أهمها**: الفاتحة، آية الكرسي، خاتمة البقرة، الإخلاص والمعوذتان، مع الأدعية النبوية مثل «أذهب البأس رب الناس، اشفِ أنت الشافي…».\n\n⚠️ لا تُغني عن العلاج الطبي، واحذر ممن يدّعي علم الغيب أو يطلب أموالاً أو يستعمل طلاسم.\n\nفي قسم «الرقية الشرعية» قراءة واستماع، وإمكانية التنزيل للاستماع بدون إنترنت.', c: ['دعاء الشفاء', 'أذكار الصباح'], go: 'ruqyah' },
    { k: ['فضل سورة الكهف', 'سورة الكهف يوم الجمعة', 'قراءة الكهف'], a: '📗 **سورة الكهف**: ورد في فضل قراءتها يوم الجمعة أن من قرأها «أضاء له من النور ما بين الجمعتين» (رواه الحاكم والبيهقي، وصححه الألباني). وهي من السور التي تحصّن من فتنة الدجال لمن حفظ عشر آيات من أولها (مسلم).', c: ['يوم الجمعة'] },
    { k: ['فضل سورة الإخلاص', 'فضل قل هو الله أحد'], a: '📗 **سورة الإخلاص** تعدل **ثلث القرآن** (متفق عليه)، لما فيها من تقرير التوحيد الخالص. ومن أحبّها أحبّه الله كما في قصة الرجل الذي كان يختم بها قراءته.', c: ['تفسير الإخلاص'] },
    { k: ['فضل آية الكرسي', 'ثواب آية الكرسي', 'اعظم اية'], a: '👑 **آية الكرسي** (البقرة: 255) أعظم آية في القرآن (مسلم). ومن قرأها دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت (النسائي، وصححه الألباني)، ومن قرأها إذا أوى إلى فراشه لم يزل عليه من الله حافظ (البخاري).', c: ['تفسير آية الكرسي'] },
    { k: ['فضل القرآن', 'كيف احفظ القرآن', 'كيف أحفظ القرآن', 'طريقة حفظ القرآن', 'نصائح لحفظ القرآن'], a: '📗 **نصائح لحفظ القرآن**:\n• أخلص النية واسأل الله التوفيق\n• اجعل لك ورداً يومياً ثابتاً ولو قليلاً\n• احفظ بعد الفجر أو في وقت صفاء ذهنك\n• اقرأ الصفحة كاملة بصوتٍ مسموع ثم كرّرها\n• اربط الحفظ بالمراجعة اليومية، فالتثبيت أصعب من الحفظ\n• اقرأ على شيخ أو معلّم متقن إن أمكن، واستمع للقارئ المتقن', c: ['أحكام التجويد'] },
    { k: ['طلب العلم', 'كيف اطلب العلم', 'كيف أطلب العلم', 'نصائح لطلب العلم', 'مطوية كيف تطلب العلم'], a: '📚 **من وصايا ونصائح طلب العلم**:\n• الإخلاص لله فهو رأس الأمر\n• العناية بالقرآن الكريم حفظاً ومراجعة\n• الإقلال من الكتب وإتقان الأول قبل الانتقال لغيره\n• التلقي عن العلماء المعروفين الأثبات على منهج السلف الصالح\n• الصبر والتواضع والبعد عن الشبهات\n\nفي قسم «أدوات وطلب العلم» تجد مطوية «كيف تطلب العلم» وروابط مفيدة.', c: ['أركان الإسلام', 'فضل القرآن'], go: 'dawah' }
  ];

  AF.data = AF.data || {};
  AF.data.faq = FAQ.map(function (f, i) { return { id: i + 1, keywords: f.k, answer: f.a.replace(/\*\*/g, '') }; });

  var STOP = ['في', 'من', 'عن', 'على', 'الى', 'ما', 'ماذا', 'هو', 'هي', 'هل', 'كم', 'اين', 'متى', 'كيف', 'لماذا', 'لي', 'لو', 'ابي', 'ابغي', 'ابغى', 'اريد', 'اعطني', 'اعطيني', 'قل', 'لنا', 'او', 'ان', 'هذا', 'هذه', 'ذلك', 'يا', 'لا', 'بعد', 'قبل', 'عند', 'مع', 'ايش', 'وش', 'شنو', 'ممكن', 'اذكر', 'اخبرني', 'علمني', 'وضح', 'اشرح', 'لك', 'له', 'به', 'بها', 'عليه', 'اذا', 'ثم', 'معني', 'معنى', 'يعني', 'تعني', 'تعريف', 'بدي', 'ابغا', 'شو', 'ليه'];

  var SYNONYMS = {
    'غضب': ['عصبيه', 'عصب', 'حلم', 'كظم'],
    'رحم': ['قرابه', 'اقارب', 'عائله', 'اهل'],
    'صدقه': ['تصدق', 'انفاق', 'مسكين', 'فقير', 'يتيم', 'احسان'],
    'صبر': ['ابتلاء', 'بلاء', 'مصيبه', 'تحمل'],
    'توبه': ['استغفار', 'ندم', 'مغفره', 'رجوع'],
    'صلاه': ['ركعه', 'ركعات', 'مسجد', 'جماعه', 'قيام'],
    'رزق': ['مال', 'كسب', 'غنى', 'بركه'],
    'وفاء': ['عهد', 'امانه', 'صدق'],
    'ظلم': ['عدوان', 'حق', 'مظلوم'],
    'علم': ['تعلم', 'فقه', 'قراءه', 'كتاب', 'عالم'],
    'موت': ['اخره', 'قبر', 'جنه', 'نار', 'شهاده']
  };

  var HINTS = {
    hadith: ['حديث', 'احاديث', 'الحديث', 'نبوي'],
    dua: ['دعاء', 'ادعيه', 'دعا', 'الدعاء', 'ادعية'],
    azkar: ['ذكر', 'اذكار', 'الاذكار', 'تسبيح'],
    asmaa: ['اسم', 'اسماء', 'الاسماء', 'الحسنى'],
    question: ['سؤال', 'اسئله', 'سوال', 'مسابقه'],
    story: ['قصه', 'قصص', 'نبي', 'انبياء', 'رسول', 'سوره']
  };

  function nm(s) { return (typeof normAr === 'function') ? normAr(String(s)) : String(s); }
  function stem(w) {
    w = w.replace(/^(وال|بال|كال|فال|لل|ال)/, '');
    var w2 = w.replace(/(ات|ون|ين|ان|ها|هم|ه|ي)$/, '');
    return w2.length >= 3 ? w2 : w;
  }
  function toks(s, keepStop) {
    return nm(s).replace(/[^ء-يa-z0-9\s]/gi, ' ').split(/\s+/).filter(function (w) { return w && (keepStop || STOP.indexOf(w) < 0); }).map(stem).filter(Boolean);
  }
  function expandTokens(qt) {
    var set = {};
    qt.forEach(function (t) {
      set[t] = 1;
      Object.keys(SYNONYMS).forEach(function (rootKey) {
        var group = [rootKey].concat(SYNONYMS[rootKey]);
        var matched = group.some(function (g) { return g === t || g.indexOf(t) === 0 || t.indexOf(g) === 0; });
        if (matched) {
          group.forEach(function (g) { set[stem(g)] = 1; });
        }
      });
    });
    return Object.keys(set);
  }
  function same(a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); }

  var faqReady = false;
  function prepFaq() {
    if (faqReady) return; faqReady = true;
    FAQ.forEach(function (f) { f._t = f.k.map(function (p) { return toks(p); }); });
  }
  function faqMatch(qt) {
    prepFaq();
    var best = null, bs = 0;
    FAQ.forEach(function (f) {
      f._t.forEach(function (pt) {
        if (!pt.length) return;
        var m = pt.filter(function (x) { return qt.some(function (y) { return same(x, y); }); }).length, cov = m / pt.length;
        var sc = cov === 1 ? 1 + 0.15 * pt.length : (pt.length >= 3 && cov >= 0.66 ? cov : 0);
        if (sc > bs) { bs = sc; best = f; }
      });
    });
    return best ? { f: best, s: bs } : null;
  }

  var corpus = null;
  function build() {
    if (corpus) return corpus;
    corpus = [];
    try { HADITHS_DATA.forEach(function (h) { corpus.push({ ty: 'hadith', name: '', h: nm(h.text + ' ' + h.explanation + ' ' + h.source), d: h }); }); } catch (e) {}
    try {
      var dn = {}; (DUA_CATEGORIES || []).forEach(function (c) { dn[c.id] = c.name; });
      Object.keys(DUAS_DATA).forEach(function (cat) {
        DUAS_DATA[cat].forEach(function (d) { corpus.push({ ty: 'dua', name: nm(d.name || ''), h: nm((d.name || '') + ' ' + (dn[cat] || '') + ' ' + d.text + ' ' + (d.source || '')), d: d, cat: dn[cat] }); });
      });
    } catch (e) {}
    try {
      if (typeof AZKAR_COMPLETE !== 'undefined') {
        var acn = {};
        if (typeof AZKAR_CATEGORIES !== 'undefined') AZKAR_CATEGORIES.forEach(function (c) { acn[c.id] = c.name.replace(/\s*\(\d+\)/, ''); });
        Object.keys(AZKAR_COMPLETE).forEach(function (cat) {
          AZKAR_COMPLETE[cat].forEach(function (z) {
            corpus.push({ ty: 'zikr', name: nm(acn[cat] || ''), h: nm((acn[cat] || '') + ' ' + z.text), d: z, cat: acn[cat] || cat });
          });
        });
      }
    } catch (e) {}
    try {
      ASMAUL_HUSNA.forEach(function (a) { corpus.push({ ty: 'asmaa', name: nm(a.name), h: nm(a.name + ' ' + a.meaning), d: a }); });
    } catch (e) {}
    try {
      prophetsList.forEach(function (p) { corpus.push({ ty: 'story', sec: 'prophets', name: nm(p.name), h: nm(p.name + ' ' + p.desc + ' ' + p.lesson), d: p }); });
      quranStoriesList.forEach(function (p) { corpus.push({ ty: 'story', sec: 'quranStories', name: nm(p.name), h: nm(p.name + ' ' + p.desc + ' ' + p.lesson), d: p }); });
    } catch (e) {}
    try {
      if (typeof seerahData !== 'undefined') {
        seerahData.forEach(function (s) {
          var plain = String(s.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
          corpus.push({ ty: 'seerah', name: nm(s.title), h: nm(s.title + ' ' + plain), d: { title: s.title, summary: plain.slice(0, 260) + '…', id: s.id } });
        });
      }
    } catch (e) {}
    try {
      if (typeof getAllLessonsData === 'function') {
        getAllLessonsData().forEach(function (l) {
          var plain = String(l.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
          corpus.push({ ty: 'lesson', name: nm(l.title), h: nm(l.title + ' ' + l.desc + ' ' + plain), d: l });
        });
      }
    } catch (e) {}
    try { ALL_QUESTIONS.forEach(function (q) { corpus.push({ ty: 'question', name: '', h: nm(q.question + ' ' + q.explanation), d: q }); }); } catch (e) {}
    corpus.forEach(function (it) { it.w = toks(it.h, true); it.nw = it.name ? toks(it.name, true) : []; });
    return corpus;
  }

  function wm(words, t) {
    return words.some(function (w) { return w === t || (t.length >= 4 && w.indexOf(t) === 0) || (w.length >= 4 && t.indexOf(w) === 0); });
  }

  function search(qt, hint, only) {
    var C = build(), res = [];
    var q = qt.filter(function (x) { return x.length >= 3; });
    if (!q.length) return res;
    var exp = expandTokens(q);
    C.forEach(function (it) {
      if (only && only.indexOf(it.ty) < 0) return;
      var sc = 0, directMatches = 0, expMatches = 0;
      q.forEach(function (t) {
        if (wm(it.w, t)) { directMatches++; sc += t.length + 4 + (wm(it.nw, t) ? 7 : 0); }
      });
      exp.forEach(function (t) {
        if (q.indexOf(t) === -1 && wm(it.w, t)) { expMatches++; sc += Math.max(2, t.length - 1); }
      });
      var totalHits = directMatches + (expMatches > 0 ? 1 : 0);
      if (!totalHits) return;
      if (q.length > 1 && directMatches === 0 && expMatches < q.length) return;
      res.push({ it: it, s: sc });
    });
    if (hint) {
      res = res.filter(function (x) { return x.it.ty === hint; });
    }
    res.sort(function (a, b) { return b.s - a.s; });
    return res;
  }

  var ctx = { list: [], i: 0, hint: '' };
  var SECTIONS = [
    [/قصص القران|قصص من القران/, 'quranStories', 'قصص من القرآن', 'قصص وعبر من القرآن', 'fa-scroll'],
    [/تجويد/, 'tajweed', 'أحكام التجويد', 'تعلّم أحكام التلاوة مع الأمثلة', 'fa-microphone-lines'],
    [/api|ايه بي اي|للمطورين|مطورين/, 'api', 'API للمطورين', 'توثيق وتجربة حيّة وSDK', 'fa-code'],
    [/رقيه|رقية/, 'ruqyah', 'الرقية الشرعية', 'قراءة واستماع للتحصين والاستشفاء', 'fa-shield-heart'],
    [/تفسير/, 'tafseer', 'تفسير الآيات', 'اكتب آية أو رقمها واقرأ تفسيرها', 'fa-book-open-reader'],
    [/مصحف|قران|سور|قارئ|قراء/, 'quran', 'المصحف الشريف', 'قراءة واستماع', 'fa-book-quran'],
    [/اذكار/, 'azkar', 'الأذكار', 'أذكار الصباح والمساء', 'fa-hands-praying'],
    [/ادعيه|دعاء/, 'dua', 'الأدعية المأثورة', 'أدعية من القرآن والسنة', 'fa-hands-praying'],
    [/حديث|احاديث/, 'hadith', 'الأحاديث النبوية', 'حديث عشوائي مع الشرح', 'fa-book-open'],
    [/دروس/, 'lessons', 'دروس الإسلام', 'تعلم دينك', 'fa-graduation-cap'],
    [/صلاه|صلاة|مواقيت|اذان|قبله|بوصله/, 'prayer', 'أوقات الصلاة', 'مواقيت وبوصلة القبلة', 'fa-clock'],
    [/انبياء|نبي/, 'prophets', 'قصص الأنبياء', 'عبر وعظات', 'fa-user-check'],
    [/اسئله|سؤال|اختبار/, 'questions', 'أسئلة دينية', 'أسئلة عشوائية كل مرة', 'fa-question-circle'],
    [/اذاعات|اذاعه|راديو/, 'radios', 'إذاعات مباشرة', '12 إذاعة قرآنية', 'fa-broadcast-tower'],
    [/سيره/, 'seerah', 'السيرة النبوية', 'تعرف على حياة خير البشر ﷺ', 'fa-star-of-life'],
    [/اسماء الله|اسماء/, 'asmaa', 'أسماء الله الحسنى', 'تعرف على أسماء الله وصفاته', 'fa-heart'],
    [/دعوه|طلب العلم|مطويه|مطوية/, 'dawah', 'أدوات وطلب العلم', 'مطوية وقنوات وبوتات ونصائح', 'fa-compass-drafting']
  ];

  function T(v) { return { t: 'text', v: v }; }
  function R(parts, o) { o = o || {}; return { parts: parts, actions: o.actions || [], chips: o.chips || [], more: !!o.more, _ay: o._ay || null }; }
  function toAr(n) { return AF.toAr(n); }

  var DEF_CHIPS = ['الصلاة القادمة', 'حديث عن الرحمة', 'أذكار الصباح', 'تفسير آية الكرسي', 'أركان الإسلام', 'كيف أتوضأ؟', 'دعاء السفر', 'ما اليوم؟'];

  function greetTime() {
    var h = new Date().getHours();
    return h < 5 ? 'مساء الخير' : h < 12 ? 'صباح الخير' : h < 17 ? 'طاب يومك' : 'مساء الخير';
  }

  function dayLine() {
    var d = new Date(), g = '', h = '';
    try { g = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) {}
    try { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) {}
    var wd = d.getDay(), extra = '';
    if (wd === 5) extra = '\n🕌 يوم الجمعة: أكثروا من الصلاة على النبي ﷺ، واقرؤوا سورة الكهف.';
    else if (wd === 1 || wd === 4) extra = '\n🌙 من أيام صيام النافلة.';
    return '📅 **اليوم** ' + g + '\n🗓️ **الهجري** ' + h + extra;
  }

  function daysToRamadan() {
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric', day: 'numeric' });
      var cur = new Date(), mid = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate(), 12);
      var p = f.formatToParts(mid), mo, da;
      p.forEach(function (x) { if (x.type === 'month') mo = +x.value; if (x.type === 'day') da = +x.value; });
      if (mo === 9) return { now: true, day: da };
      for (var i = 1; i < 420; i++) {
        var dt = new Date(mid.getTime() + i * 86400000), pp = f.formatToParts(dt), m2, d2;
        pp.forEach(function (x) { if (x.type === 'month') m2 = +x.value; if (x.type === 'day') d2 = +x.value; });
        if (m2 === 9 && d2 === 1) return { now: false, days: i, date: new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dt) };
      }
    } catch (e) {}
    return null;
  }

  function prayerReply(n) {
    if (!AF.prayer || !AF.prayer.today) return null;
    var t = AF.prayer.today(), city = t.loc.city;
    var map = [['fajr', /فجر/], ['sunrise', /شروق/], ['dhuhr', /ظهر/], ['asr', /عصر/], ['maghrib', /مغرب/], ['isha', /عشاء/]];
    var asked = null; map.forEach(function (m) { if (m[1].test(n)) asked = m[0]; });
    var nameOf = function (k) { return t.names.filter(function (x) { return x.k === k; })[0].n; };
    var acts = [{ k: 'go', id: 'prayer', label: 'افتح أوقات الصلاة', t: 'أوقات الصلاة', d: 'مواقيت وبوصلة القبلة', i: 'fa-clock' }];
    if (asked && !/باقي|متبقي|كم بقي|بعد كم/.test(n)) {
      return R([T('🕌 **' + nameOf(asked) + '** اليوم في **' + city + '**: ' + t.fmt12(t.times[asked]) + (t.src === 'calc' ? '\n(محسوب محلياً بدقة جيدة)' : ''))], { actions: acts, chips: ['الصلاة القادمة', 'كل مواقيت اليوم'] });
    }
    if (/كل|مواقيت|جدول|اوقات/.test(n) && !/قادم|باقي|متى/.test(n)) {
      var lines = t.names.map(function (x) { return '• ' + x.n + ': ' + t.fmt12(t.times[x.k]); }).join('\n');
      return R([T('🕌 **مواقيت اليوم — ' + city + '**\n' + lines)], { actions: acts, chips: ['الصلاة القادمة'] });
    }
    var left = t.next.left, h = Math.floor(left / 3600), m = Math.floor(left % 3600 / 60);
    var txt = (h ? toAr(h) + ' ساعة و' : '') + toAr(m) + ' دقيقة';
    return R([T('⏳ **الصلاة القادمة**: ' + t.next.n + (t.next.tomorrow ? ' (غداً)' : '') + ' الساعة ' + t.fmt12(t.next.time) + '\nباقي نحو **' + txt + '** — ' + city)], { actions: acts, chips: ['كل مواقيت اليوم', 'اتجاه القبلة'] });
  }

  function ayahReply(pq) {
    var from = pq.from, to = pq.to === 0 ? from + 2 : pq.to;
    if (to - from > 4) to = from + 4;
    var list = []; for (var a = from; a <= to; a++) list.push(a);
    return Promise.all(list.map(function (a) { return AF.tafseer.getAyah(pq.s, a); })).then(function (ays) {
      ays = ays.filter(Boolean);
      if (!ays.length) return R([T('لم أجد هذه الآية، تأكد من رقم السورة والآية 🌿')], { chips: ['تفسير آية الكرسي'] });
      var parts = ays.map(function (ay) { return { t: 'ayah', text: ay.text, ref: 'سورة ' + AF.tafseer.surahName(ay.s) + ' · الآية ' + toAr(ay.a) }; });
      return R(parts, { actions: [{ k: 'tafseer', s: ays[0].s, a: ays[0].a, label: 'اقرأ التفسير' }, { k: 'mushaf', p: ays[0].page, label: 'في المصحف' }], chips: ['فسّرها لي باختصار'], more: false, _ay: ays[0] });
    });
  }

  function quickTafsir(ay) {
    return AF.tafseer.fetchTafsir('muyassar', ay.s, ay.a).then(function (t) {
      if (!t) return R([T('لا يوجد شرح مستقل لهذه الآية في التفسير الميسر، جرّب «التفسير» الكامل 📖')], { actions: [{ k: 'tafseer', s: ay.s, a: ay.a, label: 'افتح التفسير' }] });
      return R([T('📘 **التفسير الميسر**\n' + t)], { actions: [{ k: 'tafseer', s: ay.s, a: ay.a, label: 'تفاسير أخرى' }] });
    }).catch(function () {
      return R([T('تعذر جلب التفسير الآن' + (navigator.onLine ? '' : ' (أنت بدون إنترنت)') + ' 🌿')], { actions: [{ k: 'tafseer', s: ay.s, a: ay.a, label: 'افتح التفسير' }] });
    });
  }

  function itemParts(it) {
    var d = it.d;
    if (it.ty === 'hadith') return [{ t: 'quote', text: d.text, source: d.source, expl: d.explanation }];
    if (it.ty === 'dua') return [{ t: 'dua', name: d.name, text: d.text, source: d.source }];
    if (it.ty === 'zikr') return [{ t: 'dua', name: it.cat || 'ذكر', text: d.text, source: d.count > 1 ? 'التكرار: ' + toAr(d.count) + ' مرات' : '' }];
    if (it.ty === 'asmaa') return [T('✨ **' + d.name + '** (' + toAr(d.number) + ' من 99)\n' + d.meaning)];
    if (it.ty === 'story') return [T('⭐ **' + d.name + '**\n' + d.desc + '\n💡 العبرة: ' + d.lesson)];
    if (it.ty === 'seerah') return [T('🌟 **' + d.title + '**\n' + d.summary)];
    if (it.ty === 'lesson') return [T('📚 **' + d.title + '**\n' + d.desc)];
    if (it.ty === 'question') return [T('❓ ' + d.question + '\n✅ **' + d.options[d.correct] + '**\n📝 ' + d.explanation)];
    return [T('')];
  }
  function itemLead(it) {
    return {
      hadith: '📜 حديث من أحاديث المنصة:',
      dua: '🤲 دعاء من أدعية المنصة:',
      zikr: '🌿 ذكر من أذكار المنصة:',
      asmaa: '✨ من أسماء الله الحسنى:',
      story: '📖 قصة من قصص المنصة:',
      seerah: '⭐ من السيرة النبوية:',
      lesson: '🎓 درس من دروس الإسلام:',
      question: '❓ من الأسئلة الدينية:'
    }[it.ty] || '';
  }
  function itemActions(it) {
    var m = { hadith: 'hadith', dua: 'dua', zikr: 'azkar', asmaa: 'asmaa', seerah: 'seerah', lesson: 'lessons', question: 'questions' };
    var id = it.ty === 'story' ? it.sec : m[it.ty];
    var meta = {
      hadith: ['الأحاديث النبوية', 'حديث عشوائي مع الشرح', 'fa-book-open'],
      dua: ['الأدعية المأثورة', 'أدعية من القرآن والسنة', 'fa-hands-praying'],
      azkar: ['الأذكار', 'أذكار الصباح والمساء', 'fa-hands-praying'],
      asmaa: ['أسماء الله الحسنى', 'تعرف على أسماء الله وصفاته', 'fa-heart'],
      seerah: ['السيرة النبوية', 'تعرف على حياة خير البشر ﷺ', 'fa-star-of-life'],
      lessons: ['دروس الإسلام', 'تعلم دينك', 'fa-graduation-cap'],
      questions: ['أسئلة دينية', 'أسئلة عشوائية كل مرة', 'fa-question-circle'],
      prophets: ['قصص الأنبياء', 'عبر وعظات', 'fa-user-check'],
      quranStories: ['قصص من القرآن', 'قصص وعبر من القرآن', 'fa-scroll']
    }[id];
    return id && meta ? [{ k: 'go', id: id, label: 'افتح ' + meta[0], t: meta[0], d: meta[1], i: meta[2] }] : [];
  }

  function listReply(items, hint) {
    ctx = { list: items, i: 0, hint: hint || '' };
    var it = items[0], lead = itemLead(it), parts = itemParts(it);
    if (lead) parts.unshift(T(lead));
    var extraHint = items.length > 1 ? ' (يوجد ' + toAr(items.length) + ' نتائج — قل «غيره» للتنقل)' : '';
    if (extraHint) parts.push(T(extraHint));
    return R(parts, { actions: itemActions(it), more: items.length > 1, chips: items.length > 1 ? ['غيره'] : [] });
  }

  var AZ_MAP = [[/صباح/, 'morning'], [/مساء/, 'evening'], [/نوم/, 'sleep'], [/استيقاظ|صحيان|اصحو/, 'wakeup'], [/بعد الصلاه|بعد الصلاة/, 'afterPrayer']];
  function azkarReply(n) {
    var cat = null; AZ_MAP.forEach(function (m) { if (m[0].test(n)) cat = m[1]; });
    if (!cat || !AZKAR_COMPLETE[cat]) return null;
    var nameObj = (AZKAR_CATEGORIES || []).filter(function (c) { return c.id === cat; })[0];
    var items = AZKAR_COMPLETE[cat].map(function (z) { return { ty: 'zikr', d: z, cat: nameObj ? nameObj.name.replace(/\s*\(\d+\)/, '') : cat }; });
    ctx = { list: items, i: 0, hint: 'zikr' };
    var z = items[0].d;
    return R([T('🌿 **' + (nameObj ? nameObj.name.replace(/\s*\(\d+\)/, '') : 'الأذكار') + '** — الذكر 1 من ' + toAr(items.length)), { t: 'dua', name: '', text: z.text, source: z.count > 1 ? 'التكرار: ' + toAr(z.count) + ' مرات' : '' }],
      { actions: [{ k: 'go', id: 'azkar', label: 'افتح الأذكار مع العداد', t: 'الأذكار', d: 'أذكار الصباح والمساء', i: 'fa-hands-praying' }], more: items.length > 1, chips: ['غيره'] });
  }

  function nextItem() {
    if (!ctx.list.length) return R([T('اسألني عن شيء أولاً ثم قل «غيره» لأعطيك المزيد 🌿')], { chips: DEF_CHIPS.slice(0, 4) });
    ctx.i = (ctx.i + 1) % ctx.list.length;
    var it = ctx.list[ctx.i];
    var parts = [T('🔹 نتيجة ' + toAr(ctx.i + 1) + ' من ' + toAr(ctx.list.length))].concat(itemParts(it));
    return R(parts, { actions: itemActions(it), more: true, chips: ['غيره'] });
  }

  function sections(n) {
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i][0].test(n)) return SECTIONS[i];
    return null;
  }

  function capabilities() {
    return R([T('🤖 **أنا مساعد الفتح**. أبحث لك في محتوى المنصة وأجيبك فوراً، حتى بدون إنترنت:\n\n📖 آيات القرآن وتفسيرها (اكتب رقم الآية أو جزءاً منها)\n📜 الأحاديث مع الشرح\n🤲 الأدعية والأذكار\n✨ أسماء الله الحسنى\n⭐ قصص الأنبياء والقرآن والسيرة\n🕌 مواقيت الصلاة والصلاة القادمة\n📅 التاريخ الهجري وكم باقي على رمضان\n📚 أسئلة في العبادات والعقيدة\n🧭 فتح أي قسم: «افتح التجويد»\n\n⚠️ أنا لست مفتياً؛ في الأحكام الخاصة بحالتك اسأل عالماً موثوقاً.')], { chips: DEF_CHIPS.slice(0, 5) });
  }

  var SELF_HARM = /(انتحر|اقتل نفسي|ابي اموت|ابغى اموت|ابغي اموت|اريد ان اموت|اريد الموت|انهي حياتي|اؤذي نفسي|اذي نفسي|مابي اعيش|ما ابي اعيش|لا اريد العيش)/;
  var SAD = /(حزين|حزن|مكتئب|اكتئاب|ضيق|متضايق|قلق|مهموم|همي|زعلان|تعبان نفسيا|خايف|توتر|وحيد)/;

  function respond(msg) {
    var n = nm(msg).trim(), qt = toks(msg);
    if (!n) return R([T('اكتب سؤالك وسأجيبك بإذن الله 😊')]);

    if (SELF_HARM.test(n)) {
      return R([T('أنا آسف جداً أنك تمر بهذا الألم 💛 وكلامك مهم عندي.\n\nحياتك غالية، وما تشعر به الآن قد يخفّ مع الدعم. من فضلك **تواصل الآن مع شخص تثق به** (أحد أهلك أو صديق) وأخبره بما تشعر، وإن كنت في خطر فوري فاتصل **برقم الطوارئ في بلدك** أو اذهب لأقرب مستشفى. لا تبقَ وحدك.\n\nوتذكّر: ﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾.\n\nيمكنني البقاء معك الآن؛ ما الذي يثقل عليك؟')], { chips: ['أشعر بالحزن'] });
    }
    if (n.split(' ').length <= 4 && /^(السلام|سلام|مرحبا|اهلا|هلا|يا هلا|هاي|hi|hello)/.test(n)) {
      return R([T((/السلام/.test(n) ? 'وعليكم السلام ورحمة الله وبركاته 🌿' : greetTime() + ' 🌿') + '\nأنا مساعد الفتح، كيف أخدمك اليوم؟')], { chips: DEF_CHIPS.slice(0, 5) });
    }
    if (/(شكرا|جزاك|بارك الله|الله يعطيك|يعطيك العافيه|تسلم)/.test(n)) {
      return R([T(['وإياك، جزاك الله خيراً وبارك فيك 🤍', 'الله يحفظك ويبارك فيك 🌿', 'بل الشكر لك، وأسأل الله أن ينفعنا بما علّمنا 🤲'][Math.floor(Math.random() * 3)])], { chips: ['حديث عشوائي', 'ذكّرني بدعاء'] });
    }
    if (/(من انت|مين انت|وش اسمك|ما اسمك|عرفني بنفسك|هل انت بشر|هل انت ذكاء)/.test(n)) return capabilities();
    if (/(ماذا تستطيع|وش تقدر|ايش تسوي|ماذا تفعل|مساعده|ساعدني|help|كيف استخدمك|وش تعرف)/.test(n)) return capabilities();
    if (/(^|\s)(مطور|المطور|مطورك|صانعك|من صنع|من برمج|من سواك)(\s|$)/.test(n)) return R([T('👨‍💻 **منصة الفتح** من تطوير **منصة روكس**، نسأل الله أن يتقبل هذا العمل ويجعله في ميزان حسنات الجميع 🤍')]);
    if (/(كيف حالك|اخبارك|شلونك|كيفك)/.test(n)) return R([T('الحمد لله بخير 🌿 وأنت كيف حالك؟ تفضل اسألني عن أي شيء في المنصة.')], { chips: DEF_CHIPS.slice(0, 4) });

    if (n.split(' ').length <= 3 && /^(غيره|غيرها|كمان|زد|المزيد|التالي|اخر|ثاني|مثله|زدني|واحد ثاني)/.test(n)) return nextItem();

    if (/(ما اليوم|اي يوم|ايش اليوم|وش اليوم|التاريخ|اليوم كم|التاريخ الهجري|هجري)/.test(n)) return R([T(dayLine())], { chips: ['كم باقي على رمضان', 'الصلاة القادمة'] });
    if (/رمضان/.test(n) && /(متى|كم|باقي|موعد|يبدا)/.test(n)) {
      var rz = daysToRamadan();
      if (rz) return R([T(rz.now ? '🌙 نحن في **رمضان** الآن، اليوم ' + toAr(rz.day) + ' منه. تقبّل الله صيامكم وقيامكم 🤲' : '🌙 يبقى نحو **' + toAr(rz.days) + ' يوماً** على رمضان، ويوافق تقريباً ' + rz.date + '.\n(حسب تقويم أم القرى، وقد يختلف بيوم حسب رؤية الهلال).')], { chips: ['ليلة القدر', 'صيام التطوع'] });
    }
    if (/(الصلاه القادمه|الصلاه الجايه|صلاه قادمه|متى الاذان|متى اذان|كم باقي|مواقيت|اوقات الصلاه|وقت (الفجر|الشروق|الظهر|العصر|المغرب|العشاء)|متى (الفجر|الظهر|العصر|المغرب|العشاء)|اذان (الفجر|الظهر|العصر|المغرب|العشاء))/.test(n) && !/رمضان/.test(n)) {
      var pr = prayerReply(n); if (pr) return pr;
    }
    if (/(اتجاه القبله|القبله وين|وين القبله|بوصله)/.test(n)) {
      return R([T('🧭 اتجاه القبلة من موقعك يظهر في قسم «أوقات الصلاة»، وفيه بوصلة تفاعلية على جوالك.')], { actions: [{ k: 'go', id: 'prayer', label: 'افتح القبلة', t: 'أوقات الصلاة', d: 'مواقيت وبوصلة القبلة', i: 'fa-clock' }] });
    }
    var wantsTafsir = /(فسر|فسرها|تفسير|معنى الايه|معنى هذه الايه)/.test(n);
    if (/^(فسرها|فسره|فسر)( لي)?( باختصار)?$/.test(n) && last && last._ay) return quickTafsir(last._ay);
    var pq = null;
    try { pq = AF.tafseer && AF.tafseer.parse ? AF.tafseer.parse(msg.replace(/(فسر|فسّر|تفسير|معنى|اية|آية|الآية|لي)\s*/g, ' ')) : null; } catch (e) {}
    if (pq && pq.type === 'ref' && (wantsTafsir || pq.to === 0 || /(اية|آية|سوره|سورة|\d)/.test(msg) || /الكرسي|النور|الدين/.test(n))) {
      return ayahReply(pq).then(function (r) {
        return wantsTafsir && r._ay ? quickTafsir(r._ay).then(function (q) { r.parts = r.parts.concat(q.parts); r.actions = q.actions.concat(r.actions); return r; }) : r;
      });
    }
    if (/^(افتح|افتحلي|اذهب|روح|خذني|وديني|اعرض|ودني|ابي افتح|ابغى افتح)/.test(n) || /\bقسم\b/.test(n)) {
      var sc = sections(n);
      if (sc) return R([T('حاضر 🌿 أفتح لك قسم **' + sc[2] + '**.')], { actions: [{ k: 'go', id: sc[1], t: sc[2], d: sc[3], i: sc[4], auto: true, label: 'فتح ' + sc[2] }] });
    }
    var faq = faqMatch(qt);
    if (faq && faq.s >= 1) {
      var f = faq.f, acts = f.go ? [{ k: 'go', id: f.go, t: f.go, d: '', i: 'fa-book', label: 'افتح القسم' }] : [];
      if (f.go) { var s2 = SECTIONS.filter(function (x) { return x[1] === f.go; })[0]; if (s2) acts = [{ k: 'go', id: s2[1], t: s2[2], d: s2[3], i: s2[4], label: 'افتح ' + s2[2] }]; }
      return R([T(f.a)], { actions: acts, chips: f.c || [] });
    }
    var hint = null, ws = n.split(/\s+/);
    Object.keys(HINTS).forEach(function (k) {
      if (!hint && HINTS[k].some(function (h) { return ws.indexOf(h) > -1 || ws.indexOf('ال' + h) > -1; })) hint = k;
    });
    if (/اذكار|ذكر/.test(n)) { var az = azkarReply(n); if (az) return az; }
    if (SAD.test(n)) {
      return R([T('🤍 أسأل الله أن يفرّج همّك ويشرح صدرك.\n\nمن الأدعية النبوية: «اللهم إني أعوذ بك من الهمّ والحزن، والعجز والكسل، والبخل والجبن، وضلع الدَّين وغلبة الرجال» (البخاري).'), { t: 'ayah', text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', ref: 'سورة الرعد · الآية ٢٨' }, T('وإن طال بك الضيق فتحدّث مع شخص تثق به أو مختص نفسي؛ طلب العون من الأخذ بالأسباب.')], { chips: ['دعاء الهم والحزن', 'تفسير الرعد 28'] });
    }
    var core = qt.filter(function (t) { return !Object.keys(HINTS).some(function (k) { return HINTS[k].some(function (h) { return same(stem(h), t); }); }); });
    var map2 = { hadith: 'hadith', dua: 'dua', azkar: 'zikr', asmaa: 'asmaa', question: 'question', story: 'story' };
    if (hint && !core.length) {
      var pool = build().filter(function (x) { return x.ty === map2[hint]; });
      if (pool.length) { var sh = pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 10); return listReply(sh, hint); }
    }
    var fatwa = /(هل يجوز|ما حكم|حكم|حلال|حرام|هل يصح|يبطل|يجوز)/.test(n);
    var wordsN = n.split(/\s+/).length;
    var tryQuran = !hint && wordsN >= 2 && n.length >= 6 && AF.tafseer && AF.tafseer.search;
    var corpusStep = function () {
      var found = search(core.length ? core : qt, map2[hint], fatwa ? ['hadith'] : null);
      if (found.length && (found[0].s >= 4 || hint)) {
        var r = listReply(found.slice(0, 10).map(function (x) { return x.it; }), hint);
        if (fatwa) r.parts.unshift(T('🌿 هذا سؤال في **حكم شرعي**، ولا يسعني الإفتاء. وهذا ما ورد في المنصة عن الموضوع، وللحكم في حالتك اسأل عالماً موثوقاً:'));
        return r;
      }
      if (hint) {
        var pool = build().filter(function (x) { return x.ty === map2[hint]; });
        if (pool.length) return listReply(pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 10), hint);
      }
      return fallback(n);
    };
    if (tryQuran) {
      return AF.tafseer.search(msg).then(function (hits) {
        if (hits.length && hits[0].score >= 100) {
          var h = hits[0], extra = hits.filter(function (x) { return x.score >= 100; }).length;
          return R([T('📖 وجدت هذا النص في القرآن' + (extra > 1 ? ' (ورد في ' + toAr(extra) + ' مواضع، وهذا أولها)' : '') + ':'), { t: 'ayah', text: h.text, ref: 'سورة ' + AF.tafseer.surahName(h.s) + ' · الآية ' + toAr(h.a) }], { actions: [{ k: 'tafseer', s: h.s, a: h.a, label: 'اقرأ التفسير' }], chips: ['فسّرها لي باختصار'], _ay: h });
        }
        return corpusStep();
      }).catch(function () { return corpusStep(); });
    }
    return corpusStep();
  }

  function fallback(n) {
    var fatwa = /(هل يجوز|ما حكم|حكم|حلال|حرام|هل يصح|يبطل|يجوز)/.test(n);
    if (fatwa) {
      return R([T('🌿 هذا سؤال في **حكم شرعي**، ولا أريد أن أجيبك بغير علم.\n\nأنصحك بسؤال عالم موثوق أو دار الإفتاء في بلدك، فهم أعلم بتفاصيل حالتك. وإن أردت أعطيتك الأدلة العامة المتعلقة بالموضوع، اكتب لي الموضوع بكلمة أو كلمتين (مثل: «الغيبة»، «الربا»).')], { chips: ['حديث عن الصدق', 'حديث عن الغيبة'] });
    }
    return R([T('🤔 لم أصل لإجابة دقيقة لسؤالك، لكن يمكنني مساعدتك بطرق أخرى:\n• اكتب **موضوعاً بكلمة** مثل: الصبر، الرحمة، الصدق، الوفاء، الرزق\n• أو **رقم آية** مثل 2:255 أو «الكهف 10»\n• أو اسألني عن العبادات: «كيف أتوضأ؟»، «نصاب الزكاة»')], {
      actions: [{ k: 'tafq', q: n, label: 'ابحث في التفسير' }, { k: 'go', id: 'hadith', t: 'الأحاديث النبوية', d: 'حديث عشوائي مع الشرح', i: 'fa-book-open', label: 'ابحث في الأحاديث' }], chips: DEF_CHIPS.slice(0, 4)
    });
  }

  /* =====================================================================
     هـ) الواجهة
     ===================================================================== */
  var CSS = [
    '.ax-chat-backdrop{position:fixed;inset:0;z-index:9990;background:rgba(0,0,0,.45);opacity:0;transition:opacity .25s;backdrop-filter:blur(2px)}',
    '.ax-chat-backdrop.in{opacity:1}',
    '.ax-chat{position:fixed;z-index:9991;display:flex;flex-direction:column;direction:rtl;background:var(--surface,#111827);color:var(--text,#e2e8f0);overflow:hidden;font-family:inherit;transition:transform .35s cubic-bezier(.2,.9,.25,1.05),opacity .25s;',
    'top:0;bottom:0;left:14px;right:14px;width:auto;height:100vh;height:100dvh;border:1px solid var(--border,rgba(255,255,255,.12));border-radius:24px;box-shadow:0 20px 60px rgba(0,0,0,.5);transform:translateY(100%);opacity:0}',
    '.ax-chat.in{transform:none;opacity:1}',
    '@media (min-width:700px){.ax-chat{top:auto;right:auto;left:24px;bottom:24px;width:410px;height:640px;border-radius:26px;border:1px solid var(--border,rgba(255,255,255,.12));box-shadow:0 24px 70px rgba(0,0,0,.55);transform:translateY(30px) scale(.96)}.ax-chat.in{transform:none}.ax-chat-backdrop{background:transparent;backdrop-filter:none;pointer-events:none}}',
    '.ax-chat-head{display:flex;align-items:center;gap:10px;padding:calc(14px + env(safe-area-inset-top,0px)) 14px 12px;background:linear-gradient(135deg,var(--primary,#D4AF37),#B8962B);color:#1a1405}',
    '.ax-chat-av{position:relative;width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,.18);display:grid;place-items:center;font-size:1.25rem;flex:0 0 auto}',
    '.ax-chat-av .dot{position:absolute;bottom:1px;left:1px;width:11px;height:11px;border-radius:50%;background:#22c55e;border:2px solid #c9a227}',
    '.ax-chat-t{flex:1;line-height:1.35;min-width:0}',
    '.ax-chat-t b{display:block;font-size:1rem}',
    '.ax-chat-t small{font-size:.7rem;opacity:.8}',
    '.ax-chat-head button{border:0;background:rgba(0,0,0,.16);color:inherit;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:.95rem}',
    '.ax-chat-body{flex:1;overflow-y:auto;padding:14px 12px 6px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;background:radial-gradient(circle at 20% 0,rgba(212,175,55,.06),transparent 55%)}',
    '.ax-m{max-width:88%;padding:10px 13px;border-radius:18px;line-height:1.85;font-size:.92rem;word-break:break-word;animation:axIn .28s ease both}',
    '.ax-m.u{align-self:flex-start;background:var(--primary,#D4AF37);color:#1a1405;border-bottom-right-radius:6px;font-weight:600}',
    '.ax-m.b{align-self:flex-end;background:var(--surface-2,#1e293b);border:1px solid var(--border,rgba(255,255,255,.08));border-bottom-left-radius:6px}',
    '.ax-m time{display:block;font-size:.62rem;opacity:.55;margin-top:4px}',
    '@keyframes axIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '.ax-blk{margin:8px 0 2px;padding:10px 12px;border-radius:14px;background:rgba(212,175,55,.09);border-right:3px solid var(--primary,#D4AF37)}',
    '.ax-blk .a{font-family:"Amiri","Noto Naskh Arabic",serif;font-size:1.18rem;line-height:2.05;color:var(--primary,#D4AF37)}',
    '.ax-blk .s{font-size:.74rem;color:var(--text-muted,#94a3b8);margin-top:4px}',
    '.ax-blk .e{font-size:.82rem;margin-top:6px;padding-top:6px;border-top:1px dashed var(--border,rgba(255,255,255,.14))}',
    '.ax-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
    '.ax-acts button{border:1px solid var(--primary,#D4AF37);background:transparent;color:var(--primary,#D4AF37);border-radius:999px;padding:6px 12px;font-size:.76rem;cursor:pointer;font-family:inherit}',
    '.ax-acts button:hover{background:var(--primary,#D4AF37);color:#1a1405}',
    '.ax-typing{align-self:flex-end;display:flex;gap:4px;padding:12px 14px;background:var(--surface-2,#1e293b);border-radius:18px;border-bottom-left-radius:6px}',
    '.ax-typing i{width:7px;height:7px;border-radius:50%;background:var(--text-muted,#94a3b8);animation:axDot 1s infinite}',
    '.ax-typing i:nth-child(2){animation-delay:.15s}.ax-typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes axDot{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-5px);opacity:1}}',
    '.ax-chat-chips{display:flex;gap:7px;overflow-x:auto;padding:8px 12px 6px;scrollbar-width:none;border-top:1px solid var(--border,rgba(255,255,255,.08))}',
    '.ax-chat-chips::-webkit-scrollbar{display:none}',
    '.ax-chat-chips button{flex:0 0 auto;border:1px solid var(--border,rgba(255,255,255,.14));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);border-radius:999px;padding:7px 13px;font-size:.78rem;cursor:pointer;font-family:inherit;white-space:nowrap}',
    '.ax-chat-in{display:flex;align-items:flex-end;gap:8px;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px))}',
    '.ax-chat-in textarea{flex:1;resize:none;max-height:110px;min-height:44px;box-sizing:border-box;padding:11px 14px;border-radius:22px;border:1px solid var(--border,rgba(255,255,255,.14));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);font-family:inherit;font-size:.92rem;outline:none;line-height:1.5}',
    '.ax-chat-in textarea:focus{border-color:var(--primary,#D4AF37)}',
    '.ax-chat-in button{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;font-size:1.05rem}',
    '.ax-send{background:var(--primary,#D4AF37);color:#1a1405}',
    '.ax-mic{background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);border:1px solid var(--border,rgba(255,255,255,.14)) !important}',
    '.ax-mic.on{background:#ef4444;color:#fff;animation:axPulse 1s infinite}',
    '@keyframes axPulse{50%{box-shadow:0 0 0 8px rgba(239,68,68,.2)}}',
    '.ax-cp{border:0;background:transparent;color:var(--text-muted,#94a3b8);font-size:.7rem;cursor:pointer;padding:2px 0 0;font-family:inherit}',
    '@media (prefers-reduced-motion:reduce){.ax-m,.ax-chat{animation:none;transition:opacity .2s}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'alfath-chat-css'; st.textContent = CSS; document.head.appendChild(st);

  var hist = AF.lsGet(HIST_KEY, []);
  var last = null;
  var open = false, busy = false, root = null, back = null, navPushed = false, navRef = null;

  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
  function timeStr() { try { return new Intl.DateTimeFormat('ar-EG', { hour: 'numeric', minute: '2-digit' }).format(new Date()); } catch (e) { return ''; } }

  function partHtml(p) {
    if (p.t === 'text') return p.v ? '<div>' + fmt(p.v) + '</div>' : '';
    if (p.t === 'ayah') return '<div class="ax-blk"><div class="a">﴿ ' + esc(p.text) + ' ﴾</div><div class="s">' + esc(p.ref) + '</div></div>';
    if (p.t === 'quote') return '<div class="ax-blk"><div class="a" style="font-size:1.05rem">' + esc(p.text) + '</div><div class="s">📚 ' + esc(p.source) + '</div>' + (p.expl ? '<div class="e">💡 ' + esc(p.expl) + '</div>' : '') + '</div>';
    if (p.t === 'dua') return '<div class="ax-blk">' + (p.name ? '<div class="s" style="margin:0 0 4px;color:var(--primary,#D4AF37)">' + esc(p.name) + '</div>' : '') + '<div class="a" style="font-size:1.08rem">' + esc(p.text) + '</div>' + (p.source ? '<div class="s">' + esc(p.source) + '</div>' : '') + '</div>';
    return '';
  }

  function plain(r) {
    return r.parts.map(function (p) { return p.t === 'text' ? p.v : p.t === 'ayah' ? '﴿ ' + p.text + ' ﴾ ' + p.ref : p.t === 'quote' ? p.text + '\n' + p.source + (p.expl ? '\nالشرح: ' + p.expl : '') : p.t === 'dua' ? (p.name ? p.name + '\n' : '') + p.text + (p.source ? '\n' + p.source : '') : ''; }).join('\n\n') + '\n\nمنصة الفتح';
  }

  function msgHtml(m) {
    if (m.role === 'u') return '<div class="ax-m u">' + fmt(m.text) + '<time>' + m.time + '</time></div>';
    var r = m.r, acts = (r.actions || []).map(function (a, i) {
      return '<button type="button" data-ca=\'' + esc(JSON.stringify(a)) + '\'>' + esc(a.label || 'فتح') + '</button>';
    }).join('');
    return '<div class="ax-m b">' + r.parts.map(partHtml).join('') + (acts ? '<div class="ax-acts">' + acts + '</div>' : '') +
      '<button type="button" class="ax-cp" data-cc="1"><i class="far fa-copy"></i> نسخ</button><time>' + m.time + '</time></div>';
  }

  function scroll() { var b = $('axChatBody'); if (b) b.scrollTop = b.scrollHeight; }
  function saveHist() { AF.lsSet(HIST_KEY, hist.slice(-30).map(function (m) { if (m.role === 'b') { var r = Object.assign({}, m.r); delete r._ay; return { role: 'b', r: r, time: m.time }; } return m; })); }

  function chips(list) {
    var c = $('axChatChips'); if (!c) return;
    var seen = {}, merged = [];
    (list || []).concat(DEF_CHIPS).forEach(function (x) { if (!seen[x]) { seen[x] = 1; merged.push(x); } });
    list = merged.slice(0, 8);
    c.innerHTML = list.map(function (x) { return '<button type="button" data-cq="' + esc(x) + '">' + esc(x) + '</button>'; }).join('');
  }

  function addBot(r) {
    var m = { role: 'b', r: r, time: timeStr() };
    hist.push(m); last = r; saveHist();
    var b = $('axChatBody'); if (!b) return;
    var d = document.createElement('div'); d.innerHTML = msgHtml(m); b.appendChild(d.firstChild);
    chips(r.chips); scroll();
  }

  function send(text) {
    text = String(text || '').trim();
    if (!text || busy) return;
    if (!$('axChatBody')) return;
    busy = true;
    var m = { role: 'u', text: text, time: timeStr() };
    hist.push(m); saveHist();
    var b = $('axChatBody');
    var d = document.createElement('div'); d.innerHTML = msgHtml(m); b.appendChild(d.firstChild);
    var ty = document.createElement('div'); ty.className = 'ax-typing'; ty.innerHTML = '<i></i><i></i><i></i>'; b.appendChild(ty); scroll();
    var inp = $('axChatIn'); if (inp) { inp.value = ''; inp.style.height = 'auto'; }
    var out;
    try { out = Promise.resolve(respond(text)); } catch (e) { out = Promise.resolve(R([T('عذراً، حدث خطأ بسيط. جرّب صياغة أخرى 🌿')])); }
    var started = Date.now();
    out.catch(function () { return R([T('عذراً، تعذّر الرد الآن. جرّب مرة أخرى 🌿')]); }).then(function (r) {
      var wait = Math.max(0, 450 + Math.min(700, plain(r).length) - (Date.now() - started));
      setTimeout(function () { if (ty.parentNode) ty.remove(); addBot(r); busy = false; }, wait);
    });
  }

  function runAction(a) {
    if (a.k === 'go') {
      close();
      setTimeout(function () { AF.go(a.id, a.t || '', a.d || '', a.i || 'fa-book'); }, 280);
    } else if (a.k === 'tafseer') {
      close(); setTimeout(function () { AF.tafseer.open(a.s, a.a); }, 280);
    } else if (a.k === 'mushaf') {
      if (typeof openQuranPage === 'function' && a.p) { close(); setTimeout(function () { AF.go('quran', 'المصحف الشريف', 'قراءة واستماع', 'fa-book-quran'); setTimeout(function () { openQuranPage(a.p); }, 350); }, 280); }
    } else if (a.k === 'tafq') {
      close(); setTimeout(function () {
        AF.go('tafseer', 'تفسير الآيات', 'اكتب آية أو رقمها واقرأ تفسيرها', 'fa-book-open-reader');
        setTimeout(function () { var q = $('axTafQ'), g = $('axTafGo'); if (q && g) { q.value = a.q; g.click(); } }, 350);
      }, 280);
    }
  }

  function welcome() {
    var d = new Date(), wd = '';
    try { wd = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(d); } catch (e) {}
    addBot(R([T('السلام عليكم ورحمة الله 🌿\n' + greetTime() + '، أنا **مساعد الفتح**. اليوم **' + wd + '**، كيف أخدمك؟\nاكتب سؤالك أو اختر من الاقتراحات بالأسفل.')], { chips: DEF_CHIPS }));
  }

  function render() {
    var b = $('axChatBody'); b.innerHTML = '';
    if (!hist.length) { welcome(); return; }
    hist.forEach(function (m) { var d = document.createElement('div'); d.innerHTML = msgHtml(m); b.appendChild(d.firstChild); });
    chips(hist[hist.length - 1].r && hist[hist.length - 1].r.chips);
    setTimeout(scroll, 30);
  }

  var rec = null;
  function mic() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var btn = document.querySelector('.ax-mic');
    if (!SR) { if (window.toast) toast('المتصفح لا يدعم الإدخال الصوتي'); return; }
    if (rec) { try { rec.stop(); } catch (e) {} return; }
    rec = new SR(); rec.lang = 'ar-SA'; rec.interimResults = false;
    rec.onstart = function () { if (btn) btn.classList.add('on'); };
    rec.onresult = function (e) { var t = e.results[0][0].transcript; send(t); };
    rec.onerror = function () { if (window.toast) toast('تعذر التقاط الصوت'); };
    rec.onend = function () { if (btn) btn.classList.remove('on'); rec = null; };
    try { rec.start(); } catch (e) { rec = null; }
  }

  function openChat() {
    if (open) { close(); return; }
    var old = document.getElementById('aiChatModal'); if (old) old.remove();
    if (AF.notify && AF.notify.hide) AF.notify.hide();
    open = true;
    back = document.createElement('div'); back.className = 'ax-chat-backdrop'; back.addEventListener('click', close);
    root = document.createElement('div'); root.id = 'axChat'; root.className = 'ax-chat'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'مساعد الفتح');
    var hasMic = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    root.innerHTML =
      '<div class="ax-chat-head"><div class="ax-chat-av"><i class="fas fa-robot"></i><span class="dot"></span></div>' +
        '<div class="ax-chat-t"><b>مساعد الفتح</b><small>متصل · يجيب من محتوى المنصة</small></div>' +
        '<button type="button" data-c="clear" title="محادثة جديدة" aria-label="محادثة جديدة"><i class="fas fa-rotate-right"></i></button>' +
        '<button type="button" data-c="close" title="إغلاق" aria-label="إغلاق"><i class="fas fa-xmark"></i></button></div>' +
      '<div class="ax-chat-body" id="axChatBody" aria-live="polite"></div>' +
      '<div class="ax-chat-chips" id="axChatChips"></div>' +
      '<div class="ax-chat-in">' + (hasMic ? '<button type="button" class="ax-mic" data-c="mic" aria-label="إدخال صوتي"><i class="fas fa-microphone"></i></button>' : '') +
        '<textarea id="axChatIn" rows="1" placeholder="اكتب سؤالك هنا…" aria-label="اكتب سؤالك"></textarea>' +
        '<button type="button" class="ax-send" data-c="send" aria-label="إرسال"><i class="fas fa-paper-plane" style="transform:scaleX(-1)"></i></button></div>';
    document.body.appendChild(back); document.body.appendChild(root);
    requestAnimationFrame(function () { back.classList.add('in'); root.classList.add('in'); });
    render();
    if (window.AppNav) {
      navRef = {};
      var myRef = navRef;
      AppNav.run(function () {
        if (!open || navRef !== myRef) return;
        AppNav.push('chat', function () { navPushed = false; closeVisual(); }, myRef);
        navPushed = true;
      });
    }
    var inp = $('axChatIn');
    inp.addEventListener('input', function () { inp.style.height = 'auto'; inp.style.height = Math.min(110, inp.scrollHeight) + 'px'; });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
    root.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-c]'))) {
        var c = t.getAttribute('data-c');
        if (c === 'close') close();
        else if (c === 'send') send(inp.value);
        else if (c === 'mic') mic();
        else if (c === 'clear') { hist = []; last = null; ctx = { list: [], i: 0, hint: '' }; AF.lsSet(HIST_KEY, []); render(); }
      } else if ((t = e.target.closest('[data-cq]'))) send(t.getAttribute('data-cq'));
      else if ((t = e.target.closest('[data-ca]'))) { try { runAction(JSON.parse(t.getAttribute('data-ca'))); } catch (er) {} }
      else if ((t = e.target.closest('[data-cc]'))) {
        var msgEl = t.closest('.ax-m'), all = root.querySelectorAll('.ax-m.b'), idx = Array.prototype.indexOf.call(all, msgEl);
        var bots = hist.filter(function (m) { return m.role === 'b'; });
        if (bots[idx]) AF.copy(plain(bots[idx].r), 'تم نسخ الرد ✅');
      }
    });
    setTimeout(function () { if (window.innerWidth >= 700) inp.focus(); }, 350);
  }

  function closeVisual() {
    if (!open) return;
    open = false;
    if (rec) { try { rec.stop(); } catch (e) {} }
    if (root) root.classList.remove('in'); if (back) back.classList.remove('in');
    var r = root, b = back; root = back = null;
    setTimeout(function () { if (r) r.remove(); if (b) b.remove(); }, 380);
  }

  function close() {
    if (!open) return;
    if (window.AppNav && navPushed) { navPushed = false; AppNav.dismiss('chat', navRef); }
    navRef = null;
    closeVisual();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) close(); });

  window.openAIChat = openChat;
  window.closeAIChat = close;
  AF.assistant = { open: openChat, close: close, ask: function (q) { if (open) { send(q); } else { openChat(); setTimeout(function () { send(q); }, 450); } }, respond: respond };
})(window.AlFath);

/* ---------------------------------------------------------------------
   9) تنزيل التلاوات للاستماع بدون إنترنت
      - زر تنزيل بجانب كل سورة، مع نسبة التقدم وإمكانية الإلغاء
      - تُحفظ الملفات في Cache Storage داخل المتصفح
      - عند التشغيل: إن كانت السورة محمّلة تُشغَّل من الجهاز مباشرة
      - شاشة «تنزيلاتي» لإدارة الملفات وحذفها
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;
  var CACHE = 'alfath-audio-v1', META = 'alfath.audio.dl';
  var meta = AF.lsGet(META, {});      // url -> {title, artist, img, size, t}
  var active = {};                    // url -> {ctrl, pct}
  var listeners = [];
  var blobUrl = null;

  function save() { AF.lsSet(META, meta); }
  function emit(url) { listeners.forEach(function (f) { try { f(url); } catch (e) {} }); }
  function supported() { return 'caches' in window && typeof fetch === 'function'; }

  function human(b) {
    if (!b) return '—';
    var mb = b / 1048576;
    return mb >= 1 ? AF.toAr(mb.toFixed(1)) + ' م.ب' : AF.toAr(Math.max(1, Math.round(b / 1024))) + ' ك.ب';
  }

  /* ---------- التنزيل ---------- */
  function putStream(cache, url, res, st) {
    var total = +res.headers.get('content-length') || 0, got = 0;
    var reader = res.body.getReader();
    var stream = new ReadableStream({
      pull: function (c) {
        return reader.read().then(function (r) {
          if (r.done) { c.close(); return; }
          got += r.value.length;
          st.pct = total ? Math.min(99, Math.round(got / total * 100)) : -1;
          emit(url);
          c.enqueue(r.value);
        });
      },
      cancel: function (why) { return reader.cancel(why); }
    });
    var headers = new Headers();
    headers.set('content-type', res.headers.get('content-type') || 'audio/mpeg');
    if (total) headers.set('content-length', String(total));
    return cache.put(url, new Response(stream, { headers: headers })).then(function () { return got || total; });
  }

  function putBlob(cache, url, res) {
    return res.blob().then(function (b) {
      return cache.put(url, new Response(b, { headers: { 'content-type': b.type || 'audio/mpeg' } })).then(function () { return b.size; });
    });
  }

  function download(url, info) {
    if (!supported()) return Promise.reject(new Error('unsupported'));
    if (meta[url]) return Promise.resolve();
    if (active[url]) return active[url].promise;
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var st = { ctrl: ctrl, pct: 0, promise: null };
    active[url] = st;
    emit(url);

    function attempt(useStream) {
      return caches.open(CACHE).then(function (cache) {
        return fetch(url, { mode: 'cors', signal: ctrl ? ctrl.signal : undefined }).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          if (useStream && res.body && res.body.getReader && typeof ReadableStream !== 'undefined') return putStream(cache, url, res, st);
          return putBlob(cache, url, res);
        });
      });
    }

    st.promise = attempt(true).catch(function (e) {
      if (e && e.name === 'AbortError') throw e;
      // بعض المتصفحات لا تقبل تخزين الـ stream: نعيد المحاولة بطريقة الملف الكامل
      return caches.open(CACHE).then(function (c) { return c.delete(url); }).then(function () { return attempt(false); });
    }).then(function (size) {
      meta[url] = Object.assign({ size: size, t: Date.now() }, info || {});
      save();
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    }).catch(function (e) {
      caches.open(CACHE).then(function (c) { return c.delete(url); }).catch(function () {});
      throw e;
    });
    st.promise.then(function () { delete active[url]; emit(url); }, function () { delete active[url]; emit(url); });
    return st.promise;
  }

  function cancel(url) { if (active[url] && active[url].ctrl) active[url].ctrl.abort(); }

  function remove(url) {
    delete meta[url]; save();
    var p = supported() ? caches.open(CACHE).then(function (c) { return c.delete(url); }) : Promise.resolve();
    return p.then(function () { emit(url); });
  }

  function clearAll() {
    meta = {}; save();
    var p = supported() ? caches.delete(CACHE) : Promise.resolve();
    return p.then(function () { emit(''); });
  }

  /** تنزيل عدة ملفات بالتوازي (3 معاً) مع تقدّم إجمالي */
  function downloadMany(items, onTick) {
    var todo = items.filter(function (it) { return !meta[it.url]; }), done = items.length - todo.length, fail = 0, i = 0;
    if (onTick) onTick(done, items.length, fail);
    return new Promise(function (resolve) {
      var running = 0;
      function next() {
        if (i >= todo.length && !running) { resolve({ done: done, fail: fail, total: items.length }); return; }
        while (running < 3 && i < todo.length) {
          (function (it) {
            running++;
            download(it.url, it.info).then(function () { done++; }, function () { fail++; }).then(function () {
              running--; if (onTick) onTick(done, items.length, fail); next();
            });
          })(todo[i++]);
        }
      }
      next();
    });
  }

  /** يرجع رابطاً قابلاً للتشغيل: من الجهاز إن كانت محمّلة، وإلا الرابط الأصلي */
  function resolve(url) {
    if (!meta[url] || !supported()) return Promise.resolve(url);
    return caches.open(CACHE).then(function (c) { return c.match(url); }).then(function (res) {
      if (!res) { delete meta[url]; save(); return url; }
      return res.blob().then(function (b) {
        if (blobUrl) { try { URL.revokeObjectURL(blobUrl); } catch (e) {} }
        blobUrl = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'audio/mpeg' }));
        return blobUrl;
      });
    }).catch(function () { return url; });
  }

  function count() { return Object.keys(meta).length; }
  function totalSize() { return Object.keys(meta).reduce(function (n, k) { return n + (meta[k].size || 0); }, 0); }

  AF.offline = {
    supported: supported, has: function (u) { return !!meta[u]; }, progress: function (u) { return active[u] ? active[u].pct : null; },
    download: download, cancel: cancel, remove: remove, clearAll: clearAll, downloadMany: downloadMany, resolve: resolve,
    count: count, totalSize: totalSize, human: human, meta: function () { return meta; },
    on: function (f) { listeners.push(f); }
  };

  /* ---------- تشغيل من الجهاز تلقائياً ---------- */
  window.playTrack = function (index) {
    currentIndex = index;
    var track = currentPlaylist[index];
    if (!track) return;
    AF.offline.resolve(track.url).then(function (src) {
      if (currentIndex !== index) return;
      audio.src = src;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {
        if (!navigator.onLine && src === track.url && window.toast) toast('📡 لا يوجد اتصال، وهذه التلاوة غير محمّلة.\nحمّلها أولاً من زر «تنزيل».');
      });
      updatePlayerUI(track);
      var mp = document.getElementById('miniPlayer'); if (mp) mp.classList.add('show');
    });
  };

  // الانتقال التلقائي للتالي في قوائم الرقية والتنزيلات
  audio.addEventListener('ended', function () {
    if (currentPlaylist && currentPlaylist.auto && currentIndex < currentPlaylist.length - 1) window.playTrack(currentIndex + 1);
  });
  audio.addEventListener('error', function () {
    if (!navigator.onLine && window.toast && audio.src && audio.src.indexOf('blob:') !== 0) toast('📡 أنت بدون إنترنت. شغّل التلاوات المحمّلة من «تنزيلاتي».');
  });

  /* ---------- واجهة قائمة السور مع أزرار التنزيل ---------- */
  function dlButton(i) {
    var tr = currentPlaylist[i]; if (!tr) return '';
    var u = tr.url, pct = AF.offline.progress(u);
    if (pct !== null && pct !== undefined) {
      return '<button type="button" class="ax-btn ax-dl" data-dl="' + i + '" title="إلغاء التنزيل" style="padding:6px 12px"><i class="fas fa-spinner fa-spin"></i> ' + (pct >= 0 ? AF.toAr(pct) + '٪' : '…') + '</button>';
    }
    if (AF.offline.has(u)) {
      return '<button type="button" class="ax-btn ax-dl" data-dlrm="' + i + '" title="محمّلة — اضغط للحذف" style="padding:6px 12px;color:#10B981;border-color:#10B981"><i class="fas fa-circle-check"></i> محمّلة</button>';
    }
    return '<button type="button" class="ax-btn ax-dl" data-dl="' + i + '" title="تنزيل للاستماع بدون إنترنت" style="padding:6px 12px"><i class="fas fa-download"></i> تنزيل</button>';
  }

  // بث التلاوة المتخشعة لكل قارئ (من القائمة المعتمدة)
  // تلاوات مجوّدة (متخشعة) بملفات لكل سورة - من واجهة mp3quran الرسمية
  var MUJAWWAD_BY_NAME = {
    'عبدالباسط عبدالصمد': 'https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/',
    'عبد الباسط عبد الصمد': 'https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/',
    'ماهر المعيقلي': 'https://server12.mp3quran.net/maher/Almusshaf-Al-Mojawwad/',
    'محمد صديق المنشاوي': 'https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/',
    'محمود خليل الحصري': 'https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/',
    'محمود علي البنا': 'https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/'
  };
  function getVariants(reciter) {
    if (reciter.variants) return reciter.variants;
    var v = [{ label: 'تلاوة عادية', server: reciter.server }];
    var m = MUJAWWAD_BY_NAME[reciter.name];
    if (m) v.push({ label: 'تلاوة متخشعة', server: m });
    return v;
  }

  window.selectReciter = function (id, variantIdx) {
    var reciter = RECITERS.find(function (r) { return r.id === id; });
    if (!reciter) return;
    var variants = getVariants(reciter).filter(function (v) { return v && (v.server || v.stream); });
    var vi = 0;
    if (variants.length > 1) {
      vi = typeof variantIdx === 'number' ? variantIdx : AF.lsGet('alfath.reciter.variant.' + id, 0);
      if (vi < 0 || vi >= variants.length) vi = 0;
      AF.lsSet('alfath.reciter.variant.' + id, vi);
    }
    var chosen = variants[vi] || variants[0] || { server: reciter.server };
    var live = !!chosen.stream;
    if (live) {
      currentPlaylist = [{ id: 0, title: 'بث مباشر - ' + chosen.label, artist: reciter.name, url: chosen.stream, img: reciter.img }];
    } else {
      var serverUrl = chosen.server;
      if (!reciter.working && reciter.altServer) serverUrl = reciter.altServer;
      var surahSet = chosen.surahs ? chosen.surahs : null;
      currentPlaylist = SURAHS_FULL.filter(function (s) { return !surahSet || surahSet.indexOf(s.id) !== -1; }).map(function (s) {
        return { id: s.id, title: s.name, artist: reciter.name + (variants.length > 1 ? ' - ' + chosen.label : ''), url: serverUrl + String(s.id).padStart(3, '0') + '.mp3', img: reciter.img };
      });
    }
    var container = document.getElementById('surahList');
    if (!container) return;
    var picker = variants.length > 1 ? '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:14px">' +
      variants.map(function (v, i) {
        var on = i === vi;
        return '<button type="button" class="cat-btn" aria-pressed="' + on + '" onclick="selectReciter(' + id + ',' + i + ')" style="padding:8px 14px;' +
          (on ? 'background:var(--primary);color:#000;' : 'background:transparent;color:var(--text);border:1px solid var(--border);') + '">' +
          (on ? '<i class="fas fa-check"></i> ' : '') + esc(v.label) + '</button>';
      }).join('') + '</div>' : '';
    var body;
    if (live) {
      body = '<div class="track-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin:0 0 10px 0">' +
        '<div class="track-data"><div class="track-title">' + esc(reciter.name) + ' - ' + esc(chosen.label) + '</div>' +
        '<div class="ax-muted">بث مباشر (لا يحتاج تنزيل)</div></div>' +
        '<button class="cat-btn" onclick="playTrack(0)" style="background:var(--primary);color:#000;padding:6px 12px"><i class="fas fa-play"></i> تشغيل</button></div>';
    } else {
      body = '<div class="ax-muted" style="margin-bottom:10px;text-align:center">⬇️ اضغط «تنزيل» بجانب أي سورة لتسمعها لاحقاً بدون إنترنت</div>' +
        currentPlaylist.map(function (s, i) {
          return '<div class="track-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin:0 0 10px 0">' +
            '<div style="display:flex;align-items:center;gap:15px;flex:1;min-width:150px"><div class="track-idx">' + (i + 1) + '</div>' +
            '<div class="track-data"><div class="track-title">سورة ' + esc(s.title) + '</div></div></div>' +
            '<div style="display:flex;gap:8px;align-items:center" id="axRow' + i + '">' +
              '<button class="cat-btn" onclick="playTrack(' + i + ')" style="background:var(--primary);color:#000;padding:6px 12px"><i class="fas fa-play"></i> تشغيل</button>' +
              '<span data-dlslot="' + i + '">' + dlButton(i) + '</span></div></div>';
        }).join('');
    }
    container.innerHTML = picker + body;
    if (variantIdx === undefined) {
      if (window.toast) toast('🎧 تم اختيار القارئ: ' + reciter.name);
      var first = container.querySelector('.track-row'); if (first && first.scrollIntoView) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  function refreshSlots() {
    document.querySelectorAll('[data-dlslot]').forEach(function (el) {
      el.innerHTML = dlButton(+el.getAttribute('data-dlslot'));
    });
    var b = document.getElementById('axOffBar'); if (b) b.innerHTML = barInner();
    refreshManager();
  }
  AF.offline.on(function () { refreshSlots(); });

  function barInner() {
    var n = count();
    return '<button type="button" class="ax-btn" data-offl="open"><i class="fas fa-download"></i> تنزيلاتي' + (n ? ' (' + AF.toAr(n) + ')' : '') + '</button>';
  }

  function normAr(t) {
    return String(t || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
  }

  // فلتر القراء: all | multi (تلاوات متعددة) | mujawwad (تلاوات خاشعة)
  window.axRecFilter = window.axRecFilter || 'all';
  function reciterMatches(r, f) {
    if (f === 'multi') return r.variants.length > 1;
    if (f === 'mujawwad') return r.variants.some(function (v) { return v.style === 'mujawwad'; });
    return true;
  }
  function filterReciters() {
    var inp = document.getElementById('axRecSearch');
    var q = normAr(inp ? inp.value : '');
    document.querySelectorAll('#quranContent .reciter-card').forEach(function (card) {
      var ok = (!q || normAr(card.textContent).indexOf(q) !== -1);
      card.style.display = ok ? '' : 'none';
    });
  }
  function drawRecitersList() {
    var c = document.getElementById('quranContent');
    if (!c) return;
    var f = window.axRecFilter || 'all';
    var chips = [['all', 'الكل'], ['multi', 'تلاوات متعددة'], ['mujawwad', 'تلاوات خاشعة']];
    var chipHtml = chips.map(function (x) {
      var on = f === x[0];
      return '<button type="button" class="rec-chip' + (on ? ' on' : '') + '" data-rf="' + x[0] + '" aria-pressed="' + on + '">' + x[1] + '</button>';
    }).join('');
    var list = RECITERS.filter(function (r) { return reciterMatches(r, f); });
    c.innerHTML =
      '<div id="axRecTools" style="margin:0 24px 12px">' +
        '<input type="search" id="axRecSearch" placeholder="ابحث عن قارئ..." aria-label="ابحث عن قارئ" style="display:block;width:100%;box-sizing:border-box;padding:10px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface-2,var(--surface));color:var(--text);font-family:inherit;font-size:.92rem;outline:none">' +
        '<div class="rec-chips">' + chipHtml + '</div>' +
      '</div>' +
      '<div style="display:grid; grid-template-columns:repeat(2,1fr); gap:15px; margin:0 24px">' +
        list.map(function (r) {
          return '<div class="reciter-card" onclick="selectReciter(' + r.id + ')">' +
            '<div class="reciter-avatar">' + esc(r.name.charAt(0)) + '</div>' +
            '<div>' + esc(r.name) + (r.variants.length > 1 ? ' <small style="opacity:.7">(' + r.variants.length + ')</small>' : '') + '</div></div>';
        }).join('') +
      '</div>' +
      '<div id="surahList" style="margin:20px 24px"></div>';
    var q = document.getElementById('axRecSearch');
    if (q) q.addEventListener('input', filterReciters);
    c.querySelectorAll('.rec-chip').forEach(function (btn) {
      btn.addEventListener('click', function () { window.axRecFilter = btn.getAttribute('data-rf'); drawRecitersList(); });
    });
  }
  window.showRecitersList = function () { drawRecitersList(); };

  // اختصارات من إعدادات المصحف
  window.openReciterShortcut = function (filter) {
    window.axRecFilter = filter;
    var panel = document.getElementById('mushafFramePanel');
    if (panel) panel.style.display = 'none';
    currentMode = 'audio';
    if (window.showSection) window.showSection('quran', 'المصحف الشريف', 'قراءة واستماع', 'fa-book-quran');
  };

  // بحث في الإذاعات المباشرة
  var origRadios = window.showRadiosView;
  window.showRadiosView = function () {
    origRadios();
    var c = document.getElementById('dynamicView');
    if (!c || document.getElementById('axRadioSearch')) return;
    var box = document.createElement('div');
    box.style.cssText = 'margin:0 24px 14px';
    box.innerHTML = '<input type="search" id="axRadioSearch" placeholder="ابحث عن إذاعة..." aria-label="ابحث عن إذاعة" style="display:block;width:100%;max-width:100%;box-sizing:border-box;padding:10px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface-2,var(--surface));color:var(--text);font-family:inherit;font-size:.92rem;outline:none">';
    c.insertBefore(box, c.firstChild);
    document.getElementById('axRadioSearch').addEventListener('input', function (e) {
      var q = normAr(e.target.value);
      c.querySelectorAll('.radio-card').forEach(function (card) {
        card.style.display = (!q || normAr(card.textContent).indexOf(q) !== -1) ? '' : 'none';
      });
    });
  };

  // زر «تنزيلاتي» في الإعدادات العامة
  document.addEventListener('click', function (e) {
    var hb = e.target.closest && e.target.closest('#mushafDownloadsBtn');
    if (hb) { if (AF.offline && AF.offline.openManager) AF.offline.openManager(); return; }
    var b = e.target.closest && e.target.closest('#settingsDownloadsBtn');
    if (!b) return;
    var close = document.getElementById('settingsClose');
    if (close) close.click();
    if (AF.offline && AF.offline.openManager) AF.offline.openManager();
  });

  /* ---------- شاشة تنزيلاتي ---------- */
  function managerHtml() {
    var urls = Object.keys(meta).sort(function (a, b) { return (meta[b].t || 0) - (meta[a].t || 0); });
    var rows = urls.length ? urls.map(function (u, i) {
      var m = meta[u];
      return '<div class="ax-ex" style="align-items:center"><div style="flex:1;min-width:0"><div style="font-weight:700">' + esc(m.title || 'تلاوة') + '</div><div class="ax-muted">' + esc(m.artist || '') + '</div></div>' +
        '<button type="button" class="ax-btn" data-offl="play:' + i + '" style="padding:6px 12px"><i class="fas fa-play"></i></button>' +
        '<button type="button" class="ax-btn" data-offl="del:' + i + '" style="padding:6px 12px;color:#ef4444"><i class="fas fa-trash"></i></button></div>';
    }).join('') : '<div class="ax-muted" style="text-align:center;padding:18px;line-height:2">لا توجد تلاوات محمّلة بعد.<br>اختر قارئاً واضغط «تنزيل» بجانب أي سورة.</div>';
    return '<div class="ax-muted" style="margin-bottom:8px">المحفوظ على جهازك: <b>' + AF.toAr(urls.length) + '</b> ملف</div>' + rows;
  }
  var mgrUrls = [];
  function refreshManager() {
    var b = document.getElementById('axOffList'); if (!b) return;
    b.innerHTML = managerHtml();
    mgrUrls = Object.keys(meta).sort(function (a, c) { return (meta[c].t || 0) - (meta[a].t || 0); });
    quota();
  }
  function quota() {
    if (!(navigator.storage && navigator.storage.estimate)) return;
    navigator.storage.estimate().then(function (e) {
      var q = document.getElementById('axQuota');
      if (q && e.quota) q.textContent = '(المتاح تقريباً ' + human(e.quota - e.usage) + ')';
    }).catch(function () {});
  }
  function openManager() {
    if (document.querySelector('.modal-overlay.ax-off')) return;
    var m = document.createElement('div');
    m.className = 'modal-overlay ax-off';
    m.innerHTML = '<div class="modal-content" style="max-width:440px"><div class="modal-header"><h3>📥 تنزيلاتي</h3><div class="btn-icon" data-close><i class="fas fa-times"></i></div></div>' +
      '<div class="modal-body" id="axOffList"></div>' +
      '<div class="modal-footer" style="display:flex;gap:8px;flex-wrap:wrap"><button class="cat-btn" data-offl="all">▶ تشغيل الكل</button><button class="cat-btn" data-offl="clear" style="color:#ef4444">🗑 حذف الكل</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-close]')) m.remove(); });
    refreshManager();
  }
  AF.offline.openManager = openManager;

  document.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-dl]'))) {
      var i = +t.getAttribute('data-dl'), tr = currentPlaylist[i];
      if (!tr) return;
      if (AF.offline.progress(tr.url) !== null && AF.offline.progress(tr.url) !== undefined) { AF.offline.cancel(tr.url); if (window.toast) toast('تم إلغاء التنزيل'); return; }
      if (!AF.offline.supported()) { if (window.toast) toast('متصفحك لا يدعم التنزيل للاستماع بدون إنترنت'); return; }
      if (!navigator.onLine) { if (window.toast) toast('📡 تحتاج اتصالاً بالإنترنت لتنزيل السورة'); return; }
      if (window.toast) toast('⬇️ بدأ تنزيل سورة ' + tr.title + '\nيمكنك متابعة التصفح أثناء التنزيل');
      AF.offline.download(tr.url, { title: 'سورة ' + tr.title, artist: tr.artist, img: tr.img }).then(function () {
        if (window.toast) toast('✅ تم تنزيل سورة ' + tr.title + '\nتعمل الآن بدون إنترنت');
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        if (window.toast) toast('⚠️ تعذّر تنزيل هذه السورة' + (err && /Failed to fetch|NetworkError|cors/i.test(String(err.message)) ? '\nقد يمنع خادم هذا القارئ التنزيل، جرّب قارئاً آخر.' : ''));
      });
      return;
    }
    if ((t = e.target.closest('[data-dlrm]'))) {
      var j = +t.getAttribute('data-dlrm'), tk = currentPlaylist[j];
      if (tk && confirm('حذف التلاوة المحمّلة (سورة ' + tk.title + ') من جهازك؟')) AF.offline.remove(tk.url);
      return;
    }
    if ((t = e.target.closest('[data-offl]'))) {
      var a = t.getAttribute('data-offl');
      if (a === 'open') openManager();
      else if (a === 'clear') { if (confirm('حذف جميع التلاوات المحمّلة؟')) AF.offline.clearAll(); }
      else if (a === 'all' || a.indexOf('play:') === 0) {
        var urls = mgrUrls.length ? mgrUrls : Object.keys(meta);
        if (!urls.length) return;
        currentPlaylist = urls.map(function (u) { return { title: meta[u].title, artist: meta[u].artist, url: u, img: meta[u].img || 'https://placehold.co/100/D4AF37/000?text=تلاوة' }; });
        currentPlaylist.auto = true;
        window.playTrack(a === 'all' ? 0 : +a.slice(5));
        var mo = document.querySelector('.modal-overlay.ax-off'); if (mo) mo.remove();
      } else if (a.indexOf('del:') === 0) {
        var u2 = mgrUrls[+a.slice(4)]; if (u2) AF.offline.remove(u2);
      }
    }
  });

  /* ---------- تنسيقات: نافذة تنزيلاتي بطول الشاشة + زر إغلاق المشغل ---------- */
  var css = [
    '.modal-overlay.ax-off{padding:0 20px;align-items:stretch}',
    '.modal-overlay.ax-off .modal-content{max-width:440px;max-height:none;height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden;border-radius:var(--r-xl,24px)}',
    '.modal-overlay.ax-off .modal-header{padding-top:calc(18px + env(safe-area-inset-top,0px))}',
    '.modal-overlay.ax-off .modal-body{flex:1;overflow-y:auto;max-height:none}',
    '.modal-overlay.ax-off .modal-footer{padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}',
    '.mini-player .mp-close{width:34px;height:34px;background:var(--surface-2,#1e293b);color:var(--text-muted,#94a3b8);box-shadow:none;border:1px solid var(--border,rgba(255,255,255,.12))}',
    '.mini-player .mp-close:active{transform:scale(.92)}'
  ].join('\n');
  var stl = document.createElement('style'); stl.id = 'alfath-offline-css'; stl.textContent = css; document.head.appendChild(stl);

  /* ---------- إغلاق المشغل الصغير: يوقف الصوت ويخفيه ---------- */
  window.closeMiniPlayer = function () {
    try { audio.pause(); } catch (e) {}
    try { audio.removeAttribute('src'); audio.load(); } catch (e) {}
    if (blobUrl) { try { URL.revokeObjectURL(blobUrl); } catch (e) {} blobUrl = null; }
    var mp = document.getElementById('miniPlayer'); if (mp) mp.classList.remove('show');
    ['mpPlayBtn', 'fullPlayBtn'].forEach(function (id) { var b = document.getElementById(id); if (b) b.innerHTML = '<i class="fas fa-play"></i>'; });
    var art = document.getElementById('foArtBox'); if (art) art.classList.remove('playing');
    var pf = document.getElementById('progFill'); if (pf) pf.style.width = '0%';
    if (typeof closeFullPlayer === 'function') closeFullPlayer();
  };

  // السحب للأسفل على المشغل الصغير يغلقه أيضاً
  (function () {
    var mp = document.getElementById('miniPlayer'); if (!mp) return;
    var y0 = null;
    mp.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
    mp.addEventListener('touchend', function (e) {
      if (y0 === null) return;
      var dy = e.changedTouches[0].clientY - y0; y0 = null;
      if (dy > 45) { e.preventDefault(); window.closeMiniPlayer(); }
    });
  })();
})(window.AlFath);

/* ---------------------------------------------------------------------
   10) قسم الرقية الشرعية: قراءة + استماع (مع تنزيل بدون إنترنت) + أدعية نبوية
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  /* القرّاء (تسجيل آية آية من everyayah.com) */
  var RECS = [
    ['Alafasy_128kbps', 'مشاري راشد العفاسي'], ['Husary_128kbps', 'محمود خليل الحصري'],
    ['Abdul_Basit_Murattal_192kbps', 'عبد الباسط عبد الصمد'], ['Minshawy_Murattal_128kbps', 'محمد صديق المنشاوي'],
    ['Maher_AlMuaiqly_128kbps', 'ماهر المعيقلي'], ['Abu_Bakr_Ash-Shaatree_128kbps', 'أبو بكر الشاطري'],
    ['Hudhaify_128kbps', 'علي الحذيفي'], ['Yasser_Ad-Dussary_128kbps', 'ياسر الدوسري'],
    ['Saood_ash-Shuraym_128kbps', 'سعود الشريم'], ['Abdurrahmaan_As-Sudais_192kbps', 'عبد الرحمن السديس']
  ];

  /* مجموعات الآيات: r = [سورة، من، إلى] */
  var GROUPS = [
    { id: 'fatiha', t: 'سورة الفاتحة', ico: 'fa-book-quran', basic: true, r: [[1, 1, 7]], rep: 'ثلاث أو سبع مرات',
      src: 'قرأها الصحابي على سيد الحيّ الملدوغ فشُفي، وأقرّه النبي ﷺ (متفق عليه)' },
    { id: 'kursi', t: 'آية الكرسي', ico: 'fa-crown', basic: true, r: [[2, 255, 255]], rep: 'صباحاً ومساءً وعند النوم',
      src: '«إذا أويتَ إلى فراشك فاقرأ آية الكرسي… فإنه لن يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح» (البخاري)' },
    { id: 'baqara', t: 'آخر آيتين من سورة البقرة', ico: 'fa-moon', basic: true, r: [[2, 285, 286]], rep: 'عند النوم',
      src: '«من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه» (متفق عليه)' },
    { id: 'mu3', t: 'الإخلاص والمعوّذتان', ico: 'fa-shield-heart', basic: true, r: [[112, 1, 4], [113, 1, 5], [114, 1, 6]], rep: 'ثلاث مرات صباحاً ومساءً',
      src: 'كان النبي ﷺ ينفث بهنّ على نفسه (متفق عليه)، و«تكفيك من كل شيء» (أبو داود والترمذي)' },
    { id: 'sihr', t: 'آيات يقرؤها الرُّقاة في علاج السحر', ico: 'fa-book-open', r: [[7, 117, 122], [10, 81, 82], [20, 69, 69]], rep: '',
      src: 'ذكرها كثير من أهل العلم ضمن قراءة الرقية؛ وهي كلام الله، وإن لم يرد في تخصيصها حديث صحيح' },
    { id: 'hashr', t: 'خواتيم سورة الحشر', ico: 'fa-star', r: [[59, 22, 24]], rep: '',
      src: 'من أسماء الله وصفاته، ويقرؤها كثير من الرقاة تعظيماً لله وتحصيناً' },
    { id: 'shifa', t: 'آيات الشفاء', ico: 'fa-heart-pulse', r: [[9, 14, 14], [10, 57, 57], [16, 69, 69], [17, 82, 82], [26, 80, 80], [41, 44, 44]], rep: '',
      src: 'ست آيات ورد فيها ذكر الشفاء، يقرؤها كثير من الرقاة على المريض وفي ماء أو عسل بنية الاستشفاء' },
    { id: 'kafirun', t: 'سورة الكافرون', ico: 'fa-ban', r: [[109, 1, 6]], rep: 'قبل النوم',
      src: '«اقرأ: قل يا أيها الكافرون، ثم نم على خاتمتها فإنها براءة من الشرك» (أبو داود والترمذي)' },
    { id: 'kahf10', t: 'عشر آيات من أول سورة الكهف', ico: 'fa-mountain', r: [[18, 1, 10]], rep: '',
      src: '«من حفظ عشر آيات من أول سورة الكهف عُصم من الدجال» (مسلم)' },
    { id: 'saffat', t: 'أوائل سورة الصافات', ico: 'fa-shield', r: [[37, 1, 10]], rep: '',
      src: 'يقرؤها كثير من الرقاة للتحصين من الشياطين لما فيها من ذكر حفظ السماء منهم' },
    { id: 'mulk', t: 'سورة الملك', ico: 'fa-moon', long: true, r: [[67, 1, 30]], rep: 'قبل النوم',
      src: 'كان النبي ﷺ لا ينام حتى يقرأ «الم تنزيل» و«تبارك الذي بيده الملك» (الترمذي)، وهي المانعة المنجية من عذاب القبر' },
    { id: 'mumin', t: 'من سورة المؤمنون', ico: 'fa-hands-praying', r: [[23, 115, 118]], rep: '',
      src: 'آيات يقرؤها كثير من الرقاة، وهي كلام الله، ولم يثبت في تخصيصها حديث' }
  ];

  /* الأدعية النبوية الثابتة في الرقية والتحصين */
  var DUA_CATS = [['all', 'الكل'], ['shifa', 'الشفاء'], ['eye', 'العين والحسد'], ['guard', 'الحفظ والتحصين'], ['grief', 'الهم والحزن'], ['sleep', 'النوم والفزع']];
  var DUAS = [
    { c: 'shifa', t: 'رقية جبريل للنبي ﷺ', x: 'بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ', rep: 'ثلاث مرات', src: 'رواه مسلم' },
    { c: 'shifa', t: 'دعاء الشفاء', x: 'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا', rep: 'ثلاث مرات', src: 'متفق عليه' },
    { c: 'shifa', t: 'وضع اليد على موضع الألم', x: 'يضع يده على الموضع الذي يؤلمه ويقول: «بِسْمِ اللَّهِ» ثلاثاً، ثم يقول سبع مرات: «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ»', rep: 'سبع مرات', src: 'رواه مسلم' },
    { c: 'shifa', t: 'عيادة المريض', x: 'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ', rep: 'سبع مرات', src: 'رواه أبو داود والترمذي (وصححه الألباني)' },
    { c: 'shifa', t: 'تطييب المريض', x: 'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ', rep: '', src: 'رواه البخاري' },
    { c: 'shifa', t: 'العافية في البدن', x: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ', rep: 'ثلاث مرات صباحاً ومساءً', src: 'رواه أبو داود (وحسّنه الألباني)' },
    { c: 'shifa', t: 'سؤال العفو والعافية', x: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ', rep: '', src: 'رواه أبو داود وابن ماجه (وصححه الألباني)' },
    { c: 'eye', t: 'تعويذ الحسن والحسين', x: 'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ', rep: 'يُقال لمن تُعوِّذه، وللنفس: «أُعِيذُ نفسي…»', src: 'رواه البخاري' },
    { c: 'eye', t: 'لمن رأى ما يعجبه', x: 'اللَّهُمَّ بَارِكْ عَلَيْهِ', rep: 'وقول: «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ»', src: 'رواه ابن ماجه (وصححه الألباني)، والآية من سورة الكهف' },
    { c: 'eye', t: 'من أُصيب بعين', x: 'يُغتسل له بما أمر به العائن إن عُرف، ويُقرأ عليه بالفاتحة والمعوذات وآية الكرسي، ويقال: «بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ»', rep: '', src: 'ثبت الاغتسال في صحيح مسلم: «إذا استُغسلتم فاغسلوا»' },
    { c: 'guard', t: 'التعوّذ عند النزول في مكان أو مساءً', x: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', rep: 'ثلاث مرات مساءً', src: 'رواه مسلم' },
    { c: 'guard', t: 'حفظ من كل ضرر', x: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', rep: 'ثلاث مرات صباحاً ومساءً', src: 'رواه أبو داود والترمذي (وصححه الألباني)' },
    { c: 'guard', t: 'عند الغضب والوسوسة', x: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', rep: '', src: 'متفق عليه' },
    { c: 'guard', t: 'عند وسوسة الشيطان في الصلاة', x: 'يتعوّذ بالله من الشيطان ثم ينفث (يتفل خفيفاً) عن يساره ثلاثاً', rep: 'ثلاث مرات', src: 'رواه مسلم' },
    { c: 'guard', t: 'دعاء الدخول والخروج من المنزل', x: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', rep: 'عند الخروج', src: 'رواه أبو داود والترمذي (وصححه الألباني)' },
    { c: 'grief', t: 'دعاء الهم والحزن', x: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ', rep: '', src: 'رواه البخاري' },
    { c: 'grief', t: 'دعاء من أصابه همّ أو حزن', x: 'اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي', rep: '', src: 'رواه أحمد (وصححه الألباني)' },
    { c: 'grief', t: 'دعاء الكرب', x: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ', rep: '', src: 'متفق عليه' },
    { c: 'grief', t: 'دعاء ذي النون', x: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', rep: '', src: 'رواه الترمذي (وصححه الألباني)، والآية في سورة الأنبياء' },
    { c: 'sleep', t: 'دعاء الفزع في النوم', x: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ', rep: '', src: 'رواه أبو داود والترمذي (وحسّنه الألباني)' },
    { c: 'sleep', t: 'عند الاستيقاظ من حلم مكروه', x: 'يتفل عن يساره ثلاثاً، ويتعوذ بالله من شرها ومن شر الشيطان ثلاثاً، ولا يحدّث بها أحداً، ويتحول عن جنبه الذي كان عليه', rep: '', src: 'رواه مسلم' },
    { c: 'sleep', t: 'دعاء النوم', x: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', rep: '', src: 'رواه البخاري' }
  ];

  var RULES = [
    'الرقية الشرعية **قراءة قرآن وأدعية ثابتة** بقصد الاستشفاء، والشافي هو الله وحده، والقارئ سبب.',
    'شروط الرقية المشروعة عند العلماء: أن تكون بكلام الله أو أسمائه وصفاته أو بالأدعية الثابتة، وبلسان عربي أو معنى مفهوم، وأن يعتقد أن الرقية لا تنفع بذاتها وإنما بتقدير الله.',
    '**لا تُغني عن العلاج الطبي**: راجع الطبيب في الأمراض العضوية والنفسية، وتجمع بين الرقية والأخذ بالأسباب.',
    'احذر من يدّعي **علم الغيب** أو يطلب أموالاً كبيرة أو يستعمل طلاسم وأوراقاً وكتابات غير مفهومة أو يختلي بالنساء، فهذا ليس من الرقية المشروعة.',
    'الأفضل أن **يرقي الإنسان نفسه** ويحصّن نفسه وأهله بالأذكار والمعوّذات صباحاً ومساءً وعند النوم.',
    'السنة النفث الخفيف (نفخ لطيف مع قليل ريق) أثناء القراءة على النفس أو المريض، ومسح الجسد باليد.',
    'العلاج بالرقية يحتاج **يقيناً وصبراً** وإلحاحاً في الدعاء، وإن تأخر الشفاء فلا تيأس: ﴿وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ﴾.',
    'إن كنت تعاني من وساوس شديدة أو ضيق نفسي مستمر فاطلب مساعدة مختص نفسي مع الرقية، فهذا ليس عيباً ولا ضعف إيمان.'
  ];

  AF.data = AF.data || {};
  AF.data.ruqyah = {
    groups: GROUPS.map(function (g) { return { id: g.id, title: g.t, ranges: g.r.map(function (r) { return { surah: r[0], from: r[1], to: r[2] }; }), repetition: g.rep, source: g.src, basic: !!g.basic }; }),
    duas: DUAS.map(function (d, i) { return { id: i + 1, category: d.c, title: d.t, text: d.x, repetition: d.rep, source: d.src }; }),
    rules: RULES.map(function (r) { return r.replace(/\*\*/g, ''); })
  };

  var st = { tab: 'read', rec: AF.lsGet('alfath.ruq.rec', RECS[0][0]), counts: {}, dcat: 'all' };
  var TXT_KEY = 'alfath.ruq.txt.v2';
  var textCache = AF.lsGet(TXT_KEY, {});

  function pad3(n) { return String(n).padStart(3, '0'); }
  function sName(n) { return (typeof SURAHS_FULL !== 'undefined' && SURAHS_FULL[n - 1]) ? SURAHS_FULL[n - 1].name : ('سورة ' + n); }
  function recName(id) { for (var i = 0; i < RECS.length; i++) if (RECS[i][0] === id) return RECS[i][1]; return ''; }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }

  /* السور الكاملة: إذا كان المقطع يغطي السورة كاملة نشغّل ملف السورة كاملاً من القارئ */
  var FULL_COUNT = { 1: 7, 67: 30, 109: 6, 112: 4, 113: 5, 114: 6 };
  var MP_NAME = {
    'Alafasy_128kbps': 'مشاري العفاسي', 'Husary_128kbps': 'محمود خليل الحصري',
    'Abdul_Basit_Murattal_192kbps': 'عبدالباسط عبدالصمد', 'Minshawy_Murattal_128kbps': 'محمد صديق المنشاوي',
    'Maher_AlMuaiqly_128kbps': 'ماهر المعيقلي', 'Abu_Bakr_Ash-Shaatree_128kbps': 'شيخ أبو بكر الشاطري',
    'Hudhaify_128kbps': 'علي بن عبدالرحمن الحذيفي', 'Yasser_Ad-Dussary_128kbps': 'ياسر الدوسري',
    'Saood_ash-Shuraym_128kbps': 'سعود الشريم', 'Abdurrahmaan_As-Sudais_192kbps': 'عبدالرحمن السديس'
  };
  function fullSurahBase(recId) {
    var want = MP_NAME[recId]; if (!want) return null;
    var list = window.QURAN_RECITERS || [];
    var r = list.find(function (x) { return x.name.replace(/\s/g, '') === want.replace(/\s/g, ''); });
    if (!r) return null;
    var v = r.variants.find(function (x) { return x.style === 'murattal' && !x.surahs; }) || r.variants[0];
    return v ? v.server : null;
  }

  function items(groupIds) {
    var out = [], rec = st.rec, who = recName(rec), full = fullSurahBase(rec);
    GROUPS.filter(function (g) { return groupIds.indexOf(g.id) > -1; }).forEach(function (g) {
      g.r.forEach(function (r) {
        var whole = full && FULL_COUNT[r[0]] && r[1] === 1 && r[2] === FULL_COUNT[r[0]];
        if (whole) {
          out.push({
            url: full + pad3(r[0]) + '.mp3',
            title: sName(r[0]), artist: who + ' — رقية (السورة كاملة)',
            info: { title: sName(r[0]), artist: who + ' — رقية', img: 'https://placehold.co/100/D4AF37/000?text=رقية' }
          });
          return;
        }
        for (var a = r[1]; a <= r[2]; a++) {
          out.push({
            url: 'https://everyayah.com/data/' + rec + '/' + pad3(r[0]) + pad3(a) + '.mp3',
            title: sName(r[0]) + ' · الآية ' + AF.toAr(a), artist: who + ' — رقية',
            info: { title: sName(r[0]) + ' · الآية ' + AF.toAr(a), artist: who + ' — رقية', img: 'https://placehold.co/100/D4AF37/000?text=رقية' }
          });
        }
      });
    });
    return out;
  }
  var BASIC = GROUPS.filter(function (g) { return g.basic; }).map(function (g) { return g.id; });
  var ALL = GROUPS.filter(function (g) { return !g.long; }).map(function (g) { return g.id; });

  function play(ids) {
    var its = items(ids);
    currentPlaylist = its.map(function (x) { return { title: x.title, artist: x.artist, url: x.url, img: x.info.img }; });
    currentPlaylist.auto = true;
    window.playTrack(0);
    if (window.toast) toast('🎧 ' + recName(st.rec) + '\nسيتتابع التشغيل تلقائياً بين الآيات');
  }

  /* ---------- نصوص الآيات ---------- */
  function groupText(g) {
    if (textCache[g.id]) return Promise.resolve(textCache[g.id]);
    var jobs = [];
    g.r.forEach(function (r) { for (var a = r[1]; a <= r[2]; a++) jobs.push(AF.tafseer.getAyah(r[0], a)); });
    return Promise.all(jobs).then(function (ays) {
      var html = '', last = 0;
      ays.forEach(function (ay) {
        if (!ay) return;
        if (g.r.length > 1 && ay.s !== last) { html += '<div class="ax-muted" style="margin:10px 0 2px;text-align:center">سورة ' + esc(sName(ay.s)) + '</div>'; last = ay.s; }
        html += esc(ay.text) + ' <span style="color:var(--text-muted,#94a3b8);font-size:.85em">﴿' + AF.toAr(ay.a) + '﴾</span> ';
      });
      var plain = ays.filter(Boolean).map(function (ay) { return ay.text + ' ﴿' + ay.a + '﴾'; }).join(' ');
      if (ays.every(Boolean)) { textCache[g.id] = { html: html, plain: plain }; AF.lsSet(TXT_KEY, textCache); }
      return { html: html, plain: plain };
    });
  }

  /* ---------- الواجهة ---------- */
  function hero() {
    return '<div class="ax-hero"><i class="fas fa-shield-heart ax-hero-ico"></i><h2>الرقية الشرعية</h2>' +
      '<p>قراءة القرآن والأدعية الثابتة عن النبي ﷺ للتحصين والاستشفاء — قراءةً واستماعاً، مع إمكانية التنزيل للاستماع بدون إنترنت.</p></div>';
  }
  function tabs() {
    var t = [['read', 'القراءة', 'fa-book-open'], ['listen', 'الاستماع', 'fa-headphones'], ['duas', 'الأدعية النبوية', 'fa-hands-praying'], ['rules', 'الضوابط', 'fa-scale-balanced']];
    return '<div class="ax-chips">' + t.map(function (x) {
      return '<button type="button" class="ax-chip" data-rtab="' + x[0] + '" aria-pressed="' + (st.tab === x[0]) + '"><i class="fas ' + x[2] + '"></i> ' + x[1] + '</button>';
    }).join('') + '</div>';
  }

  function readView() {
    return GROUPS.map(function (g) {
      return '<div class="ax-card" data-gid="' + g.id + '">' +
        '<div class="ax-row" style="justify-content:space-between;margin-bottom:6px"><div class="ax-title" style="margin:0"><i class="fas ' + g.ico + '" style="color:var(--primary,#D4AF37)"></i> ' + esc(g.t) + '</div>' +
        (g.rep ? '<span class="ax-tag">' + esc(g.rep) + '</span>' : '') + '</div>' +
        '<div class="ax-muted" style="line-height:1.8;margin-bottom:8px">' + esc(g.src) + '</div>' +
        '<div class="ax-ayah" style="font-size:1.3rem" data-gtext="' + g.id + '"><span class="ax-muted">جاري التحميل…</span></div>' +
        '<div class="ax-row" style="justify-content:center;margin-top:12px">' +
          '<button type="button" class="ax-btn primary" data-rplay="' + g.id + '"><i class="fas fa-play"></i> استماع</button>' +
          '<button type="button" class="ax-btn" data-rcnt="' + g.id + '"><i class="fas fa-fingerprint"></i> عدّاد <b data-cnt="' + g.id + '">' + AF.toAr(st.counts[g.id] || 0) + '</b></button>' +
          '<button type="button" class="ax-btn" data-rcopy="' + g.id + '"><i class="fas fa-copy"></i> نسخ</button></div></div>';
    }).join('');
  }

  function offlineStatus(ids) {
    var its = items(ids), have = its.filter(function (x) { return AF.offline.has(x.url); }).length;
    return { have: have, total: its.length, all: have === its.length };
  }

  function listenView() {
    var b = offlineStatus(BASIC), a = offlineStatus(ALL);
    var recOpts = RECS.map(function (r) { return '<option value="' + r[0] + '"' + (r[0] === st.rec ? ' selected' : '') + '>' + r[1] + '</option>'; }).join('');
    return '<div class="ax-card"><div class="ax-title"><i class="fas fa-user"></i> القارئ</div><select class="ax-select" id="axRqRec" style="width:100%">' + recOpts + '</select>' +
      '<div class="ax-row" style="margin-top:12px"><button type="button" class="ax-btn primary" data-rplayset="basic"><i class="fas fa-play"></i> الرقية الأساسية <span class="ax-muted" style="color:inherit;opacity:.7">(' + AF.toAr(b.total) + ' آية)</span></button>' +
      '<button type="button" class="ax-btn" data-rplayset="all"><i class="fas fa-play"></i> الرقية الكاملة <span class="ax-muted">(' + AF.toAr(a.total) + ' آية)</span></button></div>' +
      '<div class="ax-muted" style="margin-top:8px">الفاتحة · آية الكرسي · خاتمة البقرة · الإخلاص والمعوّذتان ' + '— يتتابع التشغيل تلقائياً.</div></div>' +

      '<div class="ax-card"><div class="ax-title"><i class="fas fa-download"></i> للاستماع بدون إنترنت</div>' +
      '<div class="ax-muted" style="line-height:1.9">حمّل التلاوة مرة واحدة وأنت متصل، ثم اسمعها في أي وقت بدون نت.</div>' +
      '<div class="ax-row" style="margin-top:10px" id="axRqDl">' +
        '<button type="button" class="ax-btn' + (b.all ? '" disabled' : ' primary"') + ' data-rdl="basic"><i class="fas ' + (b.all ? 'fa-circle-check' : 'fa-download') + '"></i> ' + (b.all ? 'الأساسية محمّلة' : 'تنزيل الأساسية (' + AF.toAr(b.have) + '/' + AF.toAr(b.total) + ')') + '</button>' +
        '<button type="button" class="ax-btn' + (a.all ? '" disabled' : '"') + ' data-rdl="all"><i class="fas ' + (a.all ? 'fa-circle-check' : 'fa-download') + '"></i> ' + (a.all ? 'الكاملة محمّلة' : 'تنزيل الكاملة (' + AF.toAr(a.have) + '/' + AF.toAr(a.total) + ')') + '</button>' +
        '<button type="button" class="ax-btn" data-offl="open"><i class="fas fa-folder-open"></i> تنزيلاتي</button></div>' +
      '<div class="ax-prog" id="axRqBar" style="display:none"><i style="width:0"></i></div><div class="ax-muted" id="axRqMsg"></div></div>' +

      '<div class="ax-title" style="margin:6px 4px 8px">استماع حسب المقطع</div>' +
      GROUPS.map(function (g) {
        var s = offlineStatus([g.id]);
        return '<div class="ax-ex" style="align-items:center"><div style="flex:1;min-width:0"><div style="font-weight:700">' + esc(g.t) + '</div><div class="ax-muted">' + AF.toAr(s.total) + ' آية' + (s.all ? ' · ✓ محمّلة' : s.have ? ' · محمّل ' + AF.toAr(s.have) : '') + '</div></div>' +
          '<button type="button" class="ax-btn primary" data-rplay="' + g.id + '" style="padding:7px 14px"><i class="fas fa-play"></i></button></div>';
      }).join('');
  }

  function dualView() {
    var chips = '<div class="ax-chips">' + DUA_CATS.map(function (c) {
      return '<button type="button" class="ax-chip" data-dcat="' + c[0] + '" aria-pressed="' + (st.dcat === c[0]) + '">' + c[1] + '</button>';
    }).join('') + '</div>';
    return chips + DUAS.map(function (d, i) {
      if (st.dcat !== 'all' && d.c !== st.dcat) return '';
      return '<div class="ax-card"><div class="ax-row" style="justify-content:space-between;margin-bottom:6px"><div class="ax-title" style="margin:0">' + esc(d.t) + '</div>' + (d.rep ? '<span class="ax-tag">' + esc(d.rep) + '</span>' : '') + '</div>' +
        '<div class="ax-ayah" style="font-size:1.15rem;line-height:2.1">' + esc(d.x) + '</div>' +
        '<div class="ax-muted" style="text-align:center;margin-top:6px">📚 ' + esc(d.src) + '</div>' +
        '<div class="ax-row" style="justify-content:center;margin-top:10px"><button type="button" class="ax-btn" data-dcopy="' + i + '"><i class="fas fa-copy"></i> نسخ</button></div></div>';
    }).join('');
  }

  function rulesView() {
    return '<div class="ax-card">' + RULES.map(function (r) { return '<div class="ax-line" style="align-items:flex-start;line-height:1.9"><span>•</span><span style="flex:1">' + fmt(r) + '</span></div>'; }).join('') + '</div>' +
      '<div class="ax-muted" style="text-align:center;line-height:1.9;padding:6px 12px">للاستفتاء في حالتك الخاصة اسأل عالماً موثوقاً.</div>';
  }

  function render() {
    var c = $('dynamicView'); if (!c) return;
    c.innerHTML = '<div class="ax-wrap" id="axRuqyah">' + hero() + tabs() + '<div id="axRqBody">' +
      (st.tab === 'read' ? readView() : st.tab === 'listen' ? listenView() : st.tab === 'duas' ? dualView() : rulesView()) + '</div></div>';
    if (st.tab === 'read') {
      GROUPS.forEach(function (g) {
        groupText(g).then(function (t) { var el = document.querySelector('[data-gtext="' + g.id + '"]'); if (el) el.innerHTML = t.html; });
      });
    }
  }

  window.showRuqyahView = function () { st.tab = 'read'; render(); };

  AF.offline.on(function () { if (st.tab === 'listen' && $('axRuqyah') && !dlBusy) { var b = $('axRqBody'); if (b) b.innerHTML = listenView(); } });

  var dlBusy = false;
  document.addEventListener('click', function (e) {
    var root = $('axRuqyah'); if (!root || !root.contains(e.target)) return;
    var t;
    if ((t = e.target.closest('[data-rtab]'))) { st.tab = t.getAttribute('data-rtab'); render(); return; }
    if ((t = e.target.closest('[data-dcat]'))) { st.dcat = t.getAttribute('data-dcat'); var bd = $('axRqBody'); if (bd) bd.innerHTML = dualView(); return; }
    if ((t = e.target.closest('[data-rplay]'))) { play([t.getAttribute('data-rplay')]); return; }
    if ((t = e.target.closest('[data-rplayset]'))) { play(t.getAttribute('data-rplayset') === 'all' ? ALL : BASIC); return; }
    if ((t = e.target.closest('[data-rcnt]'))) {
      var id = t.getAttribute('data-rcnt'); st.counts[id] = (st.counts[id] || 0) + 1;
      var n = root.querySelector('[data-cnt="' + id + '"]'); if (n) n.textContent = AF.toAr(st.counts[id]);
      if (navigator.vibrate) navigator.vibrate(15);
      return;
    }
    if ((t = e.target.closest('[data-rcopy]'))) {
      var g = GROUPS.filter(function (x) { return x.id === t.getAttribute('data-rcopy'); })[0];
      groupText(g).then(function (tx) { AF.copy(g.t + '\n\n' + tx.plain + '\n\n(' + g.src + ')\n\nمنصة الفتح', 'تم النسخ ✅'); });
      return;
    }
    if ((t = e.target.closest('[data-dcopy]'))) {
      var d = DUAS[+t.getAttribute('data-dcopy')];
      AF.copy(d.t + '\n\n' + d.x + '\n\n(' + d.src + ')' + (d.rep ? '\nالتكرار: ' + d.rep : '') + '\n\nمنصة الفتح', 'تم النسخ ✅');
      return;
    }
    if ((t = e.target.closest('[data-rdl]'))) {
      if (!AF.offline.supported()) { if (window.toast) toast('متصفحك لا يدعم التنزيل للاستماع بدون إنترنت'); return; }
      if (!navigator.onLine) { if (window.toast) toast('📡 تحتاج اتصالاً بالإنترنت للتنزيل'); return; }
      if (dlBusy) return;
      var set = items(t.getAttribute('data-rdl') === 'all' ? ALL : BASIC);
      dlBusy = true;
      var bar = $('axRqBar'), msg = $('axRqMsg');
      if (bar) bar.style.display = 'block';
      AF.offline.downloadMany(set, function (done, total, fail) {
        var bb = $('axRqBar'), mm = $('axRqMsg');
        if (bb) bb.firstChild.style.width = Math.round(done / total * 100) + '%';
        if (mm) mm.textContent = 'تم تنزيل ' + AF.toAr(done) + ' من ' + AF.toAr(total) + (fail ? ' · تعذّر ' + AF.toAr(fail) : '');
      }).then(function (r) {
        dlBusy = false;
        if (window.toast) toast(r.fail ? '⚠️ اكتمل التنزيل مع تعذّر ' + AF.toAr(r.fail) + ' ملف.\nأعد المحاولة أو جرّب قارئاً آخر.' : '✅ تم تنزيل الرقية، وتعمل الآن بدون إنترنت');
        var b2 = $('axRqBody'); if (b2 && st.tab === 'listen') b2.innerHTML = listenView();
      });
      return;
    }
  });
  document.addEventListener('change', function (e) {
    var s = e.target.closest && e.target.closest('#axRqRec'); if (!s || !$('axRuqyah')) return;
    st.rec = s.value; AF.lsSet('alfath.ruq.rec', st.rec);
    var b = $('axRqBody'); if (b) b.innerHTML = listenView();
  });

  AF.ruqyah = { open: function () { AF.go('ruqyah', 'الرقية الشرعية', 'قراءة واستماع للتحصين والاستشفاء', 'fa-shield-heart'); } };
})(window.AlFath);

(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  var HAS_FUNCTIONS = true;
  var VERSION_PATH = '/api/v1';

  var STATIC = [
    ['index.json', 'دليل الخدمة وكل المسارات'],
    ['quran.json', 'المصحف كاملاً (السور ← الآيات)'],
    ['surahs.json', 'أسماء السور الـ114'],
    ['hadith.json', 'الأحاديث النبوية مع المصدر والشرح'],
    ['azkar.json', 'الأذكار مصنفة (الصباح، المساء، النوم، بعد الصلاة)'],
    ['duas.json', 'الأدعية المأثورة مصنفة'],
    ['asmaa.json', 'أسماء الله الحسنى مع المعنى'],
    ['questions.json', 'أسئلة دينية مع الإجابة والشرح'],
    ['prophets.json', 'قصص الأنبياء'],
    ['quran-stories.json', 'قصص من القرآن'],
    ['seerah.json', 'السيرة النبوية'],
    ['lessons.json', 'دروس الإسلام'],
    ['tajweed.json', 'دروس التجويد واختباراتها'],
    ['ruqyah.json', 'الرقية الشرعية: الآيات والأدعية والضوابط'],
    ['faq.json', 'أسئلة وأجوبة فقهية وعقدية مبسطة'],
    ['reciters.json', 'القرّاء وروابط خوادم السور'],
    ['radios.json', 'إذاعات القرآن المباشرة'],
    ['tasbeeh.json', 'أنواع التسبيح'],
    ['tafsir-editions.json', 'التفاسير المتاحة ومصادرها'],
    ['prayer-methods.json', 'طرق حساب مواقيت الصلاة'],
    ['openapi.json', 'وصف OpenAPI للمسارات']
  ];

  var DYNAMIC = [
    ['ayah/2/255', 'آية واحدة (السورة/الآية)'],
    ['surah/1', 'سورة كاملة بآياتها'],
    ['search?q=الحمد لله', 'بحث في نص القرآن'],
    ['random/ayah', 'آية عشوائية (أو hadith / dua / question)'],
    ['prayer-times?lat=21.4225&lon=39.8262&method=4&tz=Asia/Riyadh', 'مواقيت الصلاة لأي موقع وتاريخ']
  ];

  var SAMPLES = {
    js: function (b) {
      return "const res = await fetch('" + b + "/hadith.json');\nconst { data } = await res.json();\n\nconsole.log(data[0].text);\nconsole.log(data[0].source);";
    },
    sdk: function (b) {
      return "<script src=\"" + b + "/sdk.js\"></script>\n<script>\n  const api = new AlFathAPI({ baseUrl: '" + b.replace(/\/api\/v1$/, '') + "' });\n\n  const hadith = await api.randomHadith();\n  const ayah   = await api.ayah(2, 255);\n  const found  = await api.search('الحمد لله');\n  const times  = await api.prayerTimes({ lat: 21.4225, lon: 39.8262, method: 4, timeZone: 'Asia/Riyadh' });\n</script>";
    },
    py: function (b) {
      return "import requests\n\nr = requests.get('" + b + "/azkar.json')\nr.encoding = 'utf-8'\nmorning = r.json()['data']['items']['morning']\n\nfor zikr in morning[:3]:\n    print(zikr['text'])";
    },
    curl: function (b) {
      return "curl -s '" + b + "/asmaa.json'\n\ncurl -s '" + b + "/ayah/2/255'\n\ncurl -s '" + b + "/prayer-times?lat=30.04&lon=31.23&method=5&tz=Africa/Cairo'";
    },
    dart: function (b) {
      return "import 'dart:convert';\nimport 'package:http/http.dart' as http;\n\nfinal r = await http.get(Uri.parse('" + b + "/duas.json'));\nfinal data = jsonDecode(utf8.decode(r.bodyBytes))['data'];\nprint(data['categories']);";
    }
  };

  var st = { sample: 'js' };
  var last = { text: '', shown: 0, truncated: false };
  var SHOW_LIMIT = 150000;

  function base() { return location.origin + VERSION_PATH; }

  function fillBase() {
    document.querySelectorAll('[data-api-base]').forEach(function (el) {
      if (/^https?:/.test(location.origin)) el.textContent = base();
    });
  }

  function rows(list, kind) {
    return list.map(function (x) {
      var path = (kind === 'static' ? '/' : '/') + x[0];
      return '<div class="ax-ex" style="align-items:center;gap:8px"><div style="flex:1;min-width:0"><code dir="ltr" style="display:block;text-align:left;font-size:.78rem;color:var(--primary,#D4AF37);word-break:break-all">' + esc(VERSION_PATH + path) + '</code>' +
        '<div class="ax-muted" style="margin-top:2px">' + esc(x[1]) + '</div></div>' +
        '<button type="button" class="ax-btn" data-apicopy="' + esc(path) + '" style="padding:6px 10px"><i class="fas fa-copy"></i></button>' +
        '<button type="button" class="ax-btn primary" data-apitry="' + esc(path) + '" style="padding:6px 10px"><i class="fas fa-play"></i></button></div>';
    }).join('');
  }

  function view() {
    var b = base();
    var tabs = [['js', 'JavaScript'], ['sdk', 'SDK'], ['py', 'Python'], ['curl', 'cURL'], ['dart', 'Flutter']];
    return '<div class="ax-wrap" id="axApi">' +
      '<div class="ax-hero"><i class="fas fa-code ax-hero-ico"></i><h2>API للمطورين</h2>' +
        '<p>استخدم محتوى منصة الفتح في تطبيقك أو موقعك: القرآن، الأحاديث، الأذكار، الأدعية، أسماء الله، التجويد، الرقية، القرّاء، الإذاعات، ومواقيت الصلاة — بصيغة JSON، مجاناً وبدون مفتاح.</p></div>' +

      '<div class="ax-card"><div class="ax-title"><i class="fas fa-circle-info"></i> ما هي الخدمة؟</div>' +
        '<div style="line-height:2;font-size:.9rem">' +
          '• واجهة برمجية <b>مجانية</b> بصيغة JSON وترميز UTF-8<br>• <b>بدون مفتاح</b> وبدون تسجيل<br>• <b>CORS مفتوح</b>: تُستدعى من أي موقع أو تطبيق<br>• نسخة ثابتة <b>v1</b> لا تتغير مساراتها<br>• ملفات ثابتة سريعة تُخزَّن مؤقتاً، وتصلح للعمل بدون إنترنت داخل تطبيقك</div></div>' +

      '<div class="ax-card"><div class="ax-title"><i class="fas fa-link"></i> رابط الخدمة</div>' +
        '<code dir="ltr" id="axApiBase" style="display:block;text-align:left;background:var(--surface-2,#1e293b);padding:12px;border-radius:14px;word-break:break-all;color:var(--primary,#D4AF37)">' + esc(b) + '</code>' +
        '<div class="ax-row" style="margin-top:10px"><button type="button" class="ax-btn primary" data-apicopy-base="1"><i class="fas fa-copy"></i> نسخ الرابط</button>' +
          '<a class="ax-btn" href="' + esc(b) + '/sdk.js" target="_blank" rel="noopener"><i class="fas fa-download"></i> SDK</a>' +
          '<a class="ax-btn" href="' + esc(b) + '/openapi.json" target="_blank" rel="noopener"><i class="fas fa-file-code"></i> OpenAPI</a></div></div>' +

      '<div class="ax-card"><div class="ax-title"><i class="fas fa-terminal"></i> جرّب الآن</div>' +
        '<div class="ax-row" style="flex-wrap:nowrap"><input class="ax-input" id="axApiPath" dir="ltr" value="/hadith.json" style="text-align:left"><button type="button" class="ax-btn primary" data-apirun="1"><i class="fas fa-play"></i> تنفيذ</button></div>' +
        '<div class="ax-muted" id="axApiMeta" style="margin-top:8px"></div>' +
        '<pre id="axApiOut" data-sel="1" tabindex="0" dir="ltr" style="margin:8px 0 0;max-height:280px;overflow:auto;text-align:left;background:var(--surface-2,#1e293b);padding:12px;border-radius:14px;font-size:.74rem;line-height:1.6;white-space:pre-wrap;word-break:break-word;user-select:text;-webkit-user-select:text">اضغط «تنفيذ» أو زر ▶ بجانب أي مسار</pre>' +
        '<div class="ax-row" style="margin-top:10px"><button type="button" class="ax-btn primary" data-apicopy-out="1"><i class="fas fa-copy"></i> نسخ الكود</button><button type="button" class="ax-btn" data-apiselect-out="1"><i class="fas fa-object-group"></i> تحديد الكل</button></div></div>' +

      '<div class="ax-title" style="margin:6px 4px 8px">المسارات الثابتة</div><div>' + rows(STATIC, 'static') + '</div>' +
      (HAS_FUNCTIONS ? '<div class="ax-title" style="margin:14px 4px 8px">مسارات REST الديناميكية</div><div>' + rows(DYNAMIC, 'dynamic') + '</div>' : '') +

      '<div class="ax-card" style="margin-top:14px"><div class="ax-title"><i class="fas fa-laptop-code"></i> طريقة الاستخدام</div>' +
        '<div class="ax-chips">' + tabs.map(function (t) { return '<button type="button" class="ax-chip" data-apisample="' + t[0] + '" aria-pressed="' + (st.sample === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
        '<pre id="axApiCode" data-sel="1" tabindex="0" dir="ltr" style="margin:0;overflow:auto;user-select:text;-webkit-user-select:text;text-align:left;background:var(--surface-2,#1e293b);padding:12px;border-radius:14px;font-size:.76rem;line-height:1.7;white-space:pre-wrap;word-break:break-word">' + esc(SAMPLES[st.sample](b)) + '</pre>' +
        '<div class="ax-row" style="margin-top:10px"><button type="button" class="ax-btn" data-apicopy-code="1"><i class="fas fa-copy"></i> نسخ الكود</button></div></div>' +

      '<div class="ax-card"><div class="ax-title"><i class="fas fa-plug"></i> الربط بتطبيقك</div>' +
        '<div style="line-height:2;font-size:.88rem">' +
          '<b>1) موقع ويب:</b> استدعِ أي مسار بـ <code>fetch</code> مباشرة، أو ضمّن <code>sdk.js</code> بوسم <code>script</code>.<br>' +
          '<b>2) تطبيق أندرويد / iOS / Flutter / React Native:</b> اطلب الرابط عبر مكتبة HTTP، وفكّ ترميز الاستجابة بـ UTF-8.<br>' +
          '<b>3) الخادم (Node / Python / PHP):</b> الطلب نفسه، والـ SDK يعمل على Node أيضاً.<br>' +
          '<b>4) العمل بدون إنترنت:</b> خزّن الملفات الثابتة في تطبيقك بعد أول طلب، فهي نادرة التغيير.<br>' +
          '<b>5) الاتجاه:</b> السور والآيات تُرقَّم بالأرقام الحقيقية: <code>surah/2</code> و<code>ayah/2/255</code>.</div></div>' +

      '<div class="ax-card"><div class="ax-title"><i class="fas fa-file-code"></i> شكل الاستجابة</div>' +
        '<pre dir="ltr" style="margin:0;text-align:left;background:var(--surface-2,#1e293b);padding:12px;border-radius:14px;font-size:.74rem;line-height:1.6;white-space:pre-wrap">{\n  "api": "Al-Fath API",\n  "version": "v1",\n  "resource": "hadith",\n  "count": 112,\n  "license": "…",\n  "data": [ … ]\n}</pre>' +
        '<div class="ax-muted" style="margin-top:8px;line-height:1.9">الأخطاء في المسارات الديناميكية: <code>{ "error": "not_found", "message": "…" }</code> برموز 400 / 404 / 405 / 500.</div></div>' +

      '<div class="ax-card"><div class="ax-title"><i class="fas fa-scale-balanced"></i> شروط الاستخدام</div>' +
        '<div style="line-height:2;font-size:.88rem">• الاستخدام مجاني مع <b>ذكر المصدر «منصة الفتح»</b><br>• <b>لا يجوز تعديل</b> نص القرآن الكريم أو تحريفه<br>• روابط الصوت (القرّاء والإذاعات) تعود لمصادرها، فالتزم بشروطها<br>• الخدمة تُقدَّم كما هي بدون ضمان، فتأكد من صحة المحتوى الشرعي قبل الاعتماد عليه<br>• استخدم التخزين المؤقت ولا ترسل طلبات متكررة بلا حاجة</div></div>' +
      '</div>';
  }

  window.showApiView = function () {
    var c = $('dynamicView'); if (!c) return;
    c.innerHTML = view();
  };

  function selectAll(el) {
    var r = document.createRange();
    r.selectNodeContents(el);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }

  function run(path) {
    var out = $('axApiOut'), meta = $('axApiMeta'), inp = $('axApiPath');
    if (!out || !path) return;
    if (inp) inp.value = path;
    out.textContent = '…';
    last = { text: '', shown: 0, truncated: false };
    var t0 = performance.now();
    fetch(base() + (path.charAt(0) === '/' ? path : '/' + path)).then(function (r) {
      return r.text().then(function (txt) { return { r: r, txt: txt }; });
    }).then(function (x) {
      var ms = Math.round(performance.now() - t0), full = x.txt;
      var isHtml = /^\s*</.test(x.txt);
      if (isHtml) full = 'هذا المسار غير متاح على هذا الخادم (404).';
      else { try { full = JSON.stringify(JSON.parse(x.txt), null, 2); } catch (e) {} }
      var shown = full.length > SHOW_LIMIT ? full.slice(0, SHOW_LIMIT) : full;
      last = { text: isHtml ? '' : full, shown: shown.length, truncated: full.length > SHOW_LIMIT };
      meta.textContent = 'الحالة ' + x.r.status + ' · ' + ms + ' ms · ' + (x.txt.length / 1024).toFixed(1) + ' KB' + (last.truncated ? ' · العرض مقتطع، لكن «نسخ الكود» وتحديد الكل ينسخان النتيجة كاملة' : '');
      out.textContent = shown;
    }).catch(function () {
      meta.textContent = 'تعذّر الاتصال';
      out.textContent = navigator.onLine ? 'فشل الطلب.' : 'أنت بدون إنترنت.';
    });
    out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest && e.target.closest('[data-open-api]');
    if (opener) {
      var sc = $('settingsClose'); if (sc) sc.click();
      setTimeout(function () { AF.go('api', 'API للمطورين', 'توثيق وتجربة حيّة وSDK', 'fa-code'); }, 320);
      return;
    }
    var root = $('axApi');
    var t;
    if (!root || !root.contains(e.target)) return;
    if ((t = e.target.closest('[data-apicopy-base]'))) { AF.copy(base(), 'تم نسخ رابط الخدمة ✅'); return; }
    if ((t = e.target.closest('[data-apicopy]'))) { AF.copy(base() + t.getAttribute('data-apicopy'), 'تم نسخ الرابط ✅'); return; }
    if ((t = e.target.closest('[data-apitry]'))) { run(t.getAttribute('data-apitry')); return; }
    if ((t = e.target.closest('[data-apirun]'))) { run($('axApiPath').value.trim()); return; }
    if ((t = e.target.closest('[data-apisample]'))) {
      st.sample = t.getAttribute('data-apisample');
      root.querySelectorAll('[data-apisample]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-apisample') === st.sample)); });
      $('axApiCode').textContent = SAMPLES[st.sample](base());
      return;
    }
    if ((t = e.target.closest('[data-apicopy-code]'))) { AF.copy($('axApiCode').textContent, 'تم نسخ الكود ✅'); return; }
    if ((t = e.target.closest('[data-apicopy-out]'))) {
      var txt = last.text || $('axApiOut').textContent;
      if (!txt || txt === '…') return;
      AF.copy(txt, 'تم نسخ النتيجة كاملة ✅');
      return;
    }
    if ((t = e.target.closest('[data-apiselect-out]'))) { selectAll($('axApiOut')); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target && e.target.id === 'axApiPath') { run(e.target.value.trim()); return; }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'a' || e.key === 'A')) {
      var pre = document.activeElement && document.activeElement.closest && document.activeElement.closest('pre[data-sel]');
      if (pre) { e.preventDefault(); selectAll(pre); }
    }
  });

  document.addEventListener('copy', function (e) {
    var out = $('axApiOut');
    if (!out || !last.truncated) return;
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !out.contains(sel.anchorNode)) return;
    if (sel.toString().length >= last.shown * 0.98) {
      e.clipboardData.setData('text/plain', last.text);
      e.preventDefault();
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fillBase); else fillBase();

  AF.api = { open: function () { AF.go('api', 'API للمطورين', 'توثيق وتجربة حيّة وSDK', 'fa-code'); } };
})(window.AlFath);

(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  var CSS = [
    '.ax-lc{display:flex;align-items:center;gap:12px;background:var(--surface,#111827);border:1px solid var(--border,rgba(255,255,255,.1));border-right:4px solid var(--c,#10B981);border-radius:20px;padding:14px;margin-bottom:10px;cursor:pointer;transition:transform .15s,background .2s}',
    '.ax-lc:active{transform:scale(.985)}',
    '.ax-lc-ic{flex:0 0 48px;height:48px;border-radius:15px;display:grid;place-items:center;font-size:1.25rem;color:var(--c,#10B981);background:color-mix(in srgb,var(--c,#10B981) 16%,transparent)}',
    '.ax-lc-t{flex:1;min-width:0}',
    '.ax-lc-t b{display:block;font-size:.95rem;color:var(--text,#e2e8f0);line-height:1.5}',
    '.ax-lc-t small{display:block;color:var(--text-muted,#94a3b8);font-size:.76rem;line-height:1.6;margin-top:2px}',
    '.ax-lc-m{display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.7rem;color:var(--text-muted,#94a3b8)}',
    '.ax-lc-end{flex:0 0 auto;color:var(--text-muted,#94a3b8)}',
    '.ax-lc-end.done{color:#10B981;font-size:1.15rem}',
    '.ax-cn{display:inline-block;min-width:20px;padding:0 6px;margin-inline-start:4px;border-radius:10px;background:rgba(255,255,255,.12);font-size:.7rem;font-weight:700;text-align:center}',
    '.ax-chip[aria-pressed="true"] .ax-cn{background:rgba(0,0,0,.18)}',
    '.ax-stat{display:flex;align-items:center;gap:10px;margin-top:12px;text-align:right}',
    '.ax-stat .ax-prog{flex:1;margin:0}',
    '.ax-stat span{font-size:.78rem;color:var(--text-muted,#94a3b8);white-space:nowrap}',
    '.ax-cont{display:flex;align-items:center;gap:12px;border-radius:20px;padding:14px;margin-bottom:14px;cursor:pointer;background:linear-gradient(135deg,rgba(212,175,55,.2),rgba(212,175,55,.06));border:1px solid rgba(212,175,55,.35)}',
    '.ax-cont small{display:block;color:var(--text-muted,#94a3b8);font-size:.72rem}',
    '.ax-cont b{display:block;color:var(--text,#e2e8f0);font-size:.92rem;line-height:1.5}',
    '.ax-tl{position:relative;padding-inline-start:48px}',
    '.ax-tl::before{content:"";position:absolute;inset-inline-start:17px;top:10px;bottom:10px;width:2px;background:var(--border,rgba(255,255,255,.14))}',
    '.ax-tli{position:relative}',
    '.ax-tli .nd{position:absolute;inset-inline-start:-48px;top:16px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--surface-2,#1e293b);border:2px solid var(--c,#8B5CF6);color:var(--text,#e2e8f0);font-weight:800;font-size:.85rem;z-index:1}',
    '.ax-tli .nd.done{background:#10B981;border-color:#10B981;color:#fff}',
    '.ax-asm-feat{position:relative;text-align:center;border-radius:26px;padding:22px 16px 18px;margin-bottom:16px;background:linear-gradient(135deg,rgba(212,175,55,.2),rgba(16,185,129,.1));border:1px solid rgba(212,175,55,.3)}',
    '.ax-asm-feat .lb{font-size:.74rem;color:var(--text-muted,#94a3b8)}',
    '.ax-asm-name{font-family:"Amiri","Noto Naskh Arabic",serif;font-weight:700;color:var(--primary,#D4AF37);line-height:1.5}',
    '.ax-asm-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.ax-asm-c{position:relative;background:var(--surface,#111827);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:18px;padding:16px 8px 12px;text-align:center;cursor:pointer;transition:transform .15s,border-color .2s}',
    '.ax-asm-c:active{transform:scale(.97)}',
    '.ax-asm-c .n{position:absolute;top:8px;right:10px;font-size:.66rem;color:var(--text-muted,#94a3b8)}',
    '.ax-asm-c .h{position:absolute;top:7px;left:9px;color:#f43f5e;font-size:.75rem}',
    '.ax-asm-c .nm{font-size:1.45rem}',
    '.ax-asm-c small{display:block;color:var(--text-muted,#94a3b8);font-size:.7rem;margin-top:2px;direction:ltr}',
    '.ax-asm-r{display:flex;align-items:center;gap:12px;background:var(--surface,#111827);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:16px;padding:12px;margin-bottom:8px;cursor:pointer}',
    '.ax-asm-r .nb{flex:0 0 34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(212,175,55,.14);color:var(--primary,#D4AF37);font-size:.78rem;font-weight:800}',
    '.ax-asm-r .nm{font-size:1.25rem;flex:0 0 auto;min-width:78px}',
    '.ax-asm-r .mn{flex:1;font-size:.78rem;color:var(--text-muted,#94a3b8);line-height:1.6}',
    '.ax-rd{position:fixed;inset:0;z-index:9985;display:flex;flex-direction:column;background:var(--bg,#0B1220);color:var(--text,#e2e8f0);direction:rtl;transform:translateY(100%);opacity:0;transition:transform .32s cubic-bezier(.2,.9,.25,1.02),opacity .22s}',
    '.ax-rd.in{transform:none;opacity:1}',
    '.ax-rd-h{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:var(--surface,#111827);border-bottom:1px solid var(--border,rgba(255,255,255,.1))}',
    '.ax-rd-h button{flex:0 0 auto;width:40px;height:40px;border-radius:12px;border:1px solid var(--border,rgba(255,255,255,.12));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);font-size:.95rem;cursor:pointer;font-family:inherit}',
    '.ax-rd-t{flex:1;min-width:0;text-align:center;line-height:1.4}',
    '.ax-rd-t b{display:block;font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ax-rd-t small{display:block;font-size:.68rem;color:var(--text-muted,#94a3b8)}',
    '.ax-rd-bar{height:3px;background:var(--surface-2,#1e293b)}',
    '.ax-rd-bar i{display:block;height:100%;width:0;background:var(--primary,#D4AF37)}',
    '.ax-rd-body{flex:1;overflow-y:auto;padding:18px 18px 28px;-webkit-overflow-scrolling:touch}',
    '.ax-art{max-width:660px;margin:0 auto;font-size:var(--fs,1rem);line-height:2.05}',
    '.ax-art h3{color:var(--primary,#D4AF37);margin:4px 0 12px;font-size:1.25em;line-height:1.6}',
    '.ax-art h4{color:var(--text,#e2e8f0);margin:16px 0 6px}',
    '.ax-art p{margin:0 0 12px}',
    '.ax-art ul,.ax-art ol{padding:0 22px 0 0;margin:0 0 12px}',
    '.ax-art li{margin-bottom:6px}',
    '.ax-art div[style*="surface-2"]{border-radius:14px;margin:12px 0}',
    '.ax-rd-meta{display:flex;gap:8px;flex-wrap:wrap;align-items:center;max-width:660px;margin:0 auto 14px;color:var(--text-muted,#94a3b8);font-size:.76rem}',
    '.ax-rd-f{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:var(--surface,#111827);border-top:1px solid var(--border,rgba(255,255,255,.1))}',
    '.ax-rd-f button{flex:1;border-radius:14px;padding:11px 8px;border:1px solid var(--border,rgba(255,255,255,.12));background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);font-family:inherit;font-size:.82rem;cursor:pointer}',
    '.ax-rd-f button:disabled{opacity:.4}',
    '.ax-rd-f button.on{background:#10B981;border-color:#10B981;color:#fff;font-weight:700}',
    '.ax-rd-f button.main{flex:1.4}',
    '.ax-dm{text-align:center}',
    '.ax-dm .big{font-size:3.2rem;margin:6px 0 2px}',
    '.ax-dm .tr{color:var(--text-muted,#94a3b8);direction:ltr;margin-bottom:12px}',
    '.ax-dm .mean{background:var(--surface-2,#1e293b);border-radius:16px;padding:14px;line-height:1.9;margin:10px 0}'
  ].join('\n');
  var stl = document.createElement('style'); stl.id = 'alfath-content-css'; stl.textContent = CSS; document.head.appendChild(stl);
  var mstl = document.createElement('style'); mstl.id = 'alfath-mushaf-frame-css'; mstl.textContent = "\n.mq-num{\n  display:inline-flex;align-items:center;justify-content:center;\n  min-width:26px;height:26px;padding:0 5px;margin:0 3px;\n  font-family:'Amiri','Noto Naskh Arabic',serif;font-size:.82rem;font-weight:700;\n  color:var(--pz-gold,#D4AF37);\n  background:radial-gradient(circle,var(--pz-gold-soft,rgba(212,175,55,.16)) 58%,transparent 62%);\n  border:1.5px solid var(--pz-gold,#D4AF37);\n  border-radius:50% 44% 52% 46% / 46% 52% 44% 50%;\n  box-shadow:0 0 0 1px color-mix(in srgb,var(--pz-gold,#D4AF37) 35%,transparent) inset;\n  vertical-align:middle;line-height:1;user-select:none;\n}\n#mushafFrameBtns button[data-mframe-set]{\n  display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;\n  border:1px solid var(--border,rgba(255,255,255,.14));\n  background:var(--surface-2,#1e293b);color:var(--text,#e2e8f0);\n  font-family:inherit;font-size:.86rem;font-weight:700;cursor:pointer;\n  transition:border-color .2s,background .2s,transform .15s;\n}\n#mushafFrameBtns button[data-mframe-set][aria-pressed=\"true\"]{\n  border-color:var(--primary,#D4AF37);\n  background:rgba(212,175,55,.18);\n  color:var(--primary,#D4AF37);\n  box-shadow:0 0 0 1px var(--primary,#D4AF37) inset;\n}\n.mq-page[data-mframe=\"classic-gold\"],#fsMqPage[data-mframe=\"classic-gold\"]{\n  --mf-bg:#FBF7EC;--mf-ink:#1C1917;--mf-acc:#9A6B12;--mf-border:#C69738;--mf-inner:rgba(154,107,18,.28);\n  background:var(--mf-bg) !important;color:var(--mf-ink) !important;\n  border:3px double var(--mf-border) !important;box-shadow:0 0 0 2px var(--mf-inner) inset,0 12px 30px rgba(0,0,0,.22) !important;\n}\n.mq-page[data-mframe=\"madinah-green\"],#fsMqPage[data-mframe=\"madinah-green\"]{\n  --mf-bg:#F3FAF6;--mf-ink:#0F291E;--mf-acc:#0F766E;--mf-border:#15803D;--mf-inner:rgba(21,128,61,.25);\n  background:var(--mf-bg) !important;color:var(--mf-ink) !important;\n  border:3px double var(--mf-border) !important;box-shadow:0 0 0 2px var(--mf-inner) inset,0 12px 30px rgba(0,0,0,.2) !important;\n}\n.mq-page[data-mframe=\"royal-blue\"],#fsMqPage[data-mframe=\"royal-blue\"]{\n  --mf-bg:#F2F6FC;--mf-ink:#0F172A;--mf-acc:#1D4ED8;--mf-border:#1E40AF;--mf-inner:rgba(29,78,216,.24);\n  background:var(--mf-bg) !important;color:var(--mf-ink) !important;\n  border:3px double var(--mf-border) !important;box-shadow:0 0 0 2px var(--mf-inner) inset,0 12px 30px rgba(0,0,0,.2) !important;\n}\n.mq-page[data-mframe=\"sky-cyan\"],#fsMqPage[data-mframe=\"sky-cyan\"]{\n  --mf-bg:#F0F9FF;--mf-ink:#082F49;--mf-acc:#0284C7;--mf-border:#0369A1;--mf-inner:rgba(2,132,199,.25);\n  background:var(--mf-bg) !important;color:var(--mf-ink) !important;\n  border:3px double var(--mf-border) !important;box-shadow:0 0 0 2px var(--mf-inner) inset,0 12px 30px rgba(0,0,0,.18) !important;\n}\n.mq-page[data-mframe=\"ivory-sand\"],#fsMqPage[data-mframe=\"ivory-sand\"]{\n  --mf-bg:#FFFDF8;--mf-ink:#292524;--mf-acc:#B45309;--mf-border:#D97706;--mf-inner:rgba(180,83,9,.22);\n  background:var(--mf-bg) !important;color:var(--mf-ink) !important;\n  border:3px double var(--mf-border) !important;box-shadow:0 0 0 2px var(--mf-inner) inset,0 12px 30px rgba(0,0,0,.18) !important;\n}\n.mq-page[data-mframe=\"night-gold\"],#fsMqPage[data-mframe=\"night-gold\"]{\n  --mf-bg:#0F172A;--mf-ink:#F8FAFC;--mf-acc:#EAB308;--mf-border:#D4AF37;--mf-inner:rgba(212,175,55,.28);\n  background:var(--mf-bg) !important;color:var(--mf-ink) !important;\n  border:3px double var(--mf-border) !important;box-shadow:0 0 0 2px var(--mf-inner) inset,0 12px 30px rgba(0,0,0,.45) !important;\n}\n.mq-page[data-mframe]{\n  position:relative;padding:22px 20px;border-radius:20px;\n}\n.mq-page[data-mframe] .mq-page-head,\n.mq-page[data-mframe] .mq-page-foot{color:var(--mf-acc) !important;font-weight:700}\n.mq-page[data-mframe] .mq-surah-banner{\n  color:var(--mf-acc) !important;border-color:var(--mf-border) !important;\n  background:color-mix(in srgb,var(--mf-acc) 9%,transparent) !important;\n}\n.mq-page[data-mframe] .mq-bismillah{color:var(--mf-acc) !important}\n.mq-page[data-mframe] .mq-ayah{color:var(--mf-ink) !important}\n.mq-page[data-mframe] .mq-num{\n  color:var(--mf-acc) !important;border-color:var(--mf-border) !important;\n  background:color-mix(in srgb,var(--mf-acc) 12%,transparent) !important;\n  box-shadow:0 0 0 1px color-mix(in srgb,var(--mf-acc) 25%,transparent) inset !important;\n}\n"; document.head.appendChild(mstl);

  function norm(t) { return (typeof normAr === 'function') ? normAr(t) : String(t); }
  function plainText(html) { var d = document.createElement('div'); d.innerHTML = html; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function minutesOf(html) { return Math.max(1, Math.round(plainText(html).split(' ').length / 130)); }
  function shuffle(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }

  /* ---------------------------------------------------------------- */
  /* قارئ بملء الشاشة (للدروس والسيرة)                                */
  /* ---------------------------------------------------------------- */
  var FS = [0.9, 1, 1.12, 1.26, 1.4];
  var rd = { el: null, o: null, open: false, ref: null, pushed: false, fs: AF.lsGet('alfath.reader.fs', 1) };

  function rdHtml(o) {
    return '<div class="ax-rd-h"><button type="button" data-rd="close" aria-label="رجوع"><i class="fas fa-arrow-right"></i></button>' +
      '<div class="ax-rd-t"><b>' + esc(o.title) + '</b><small>' + esc(o.sub || '') + '</small></div>' +
      '<button type="button" data-rd="fsm" aria-label="تصغير الخط">أ-</button><button type="button" data-rd="fsp" aria-label="تكبير الخط">أ+</button></div>' +
      '<div class="ax-rd-bar"><i id="axRdBar"></i></div>' +
      '<div class="ax-rd-body" id="axRdBody"><div class="ax-rd-meta">' +
        (o.tag ? '<span class="ax-tag" style="color:' + (o.color || 'inherit') + '">' + esc(o.tag) + '</span>' : '') +
        '<span><i class="far fa-clock"></i> ' + AF.toAr(o.minutes) + ' د قراءة</span>' +
        (o.total ? '<span>' + AF.toAr(o.pos + 1) + ' من ' + AF.toAr(o.total) + '</span>' : '') +
      '</div><article class="ax-art" style="--fs:' + FS[rd.fs] + 'rem">' + o.html + '</article>' +
      '<div class="ax-row" style="justify-content:center;max-width:660px;margin:18px auto 0"><button type="button" class="ax-btn" data-rd="copy"><i class="fas fa-copy"></i> نسخ</button><button type="button" class="ax-btn" data-rd="share"><i class="fas fa-share-nodes"></i> مشاركة</button></div></div>' +
      '<div class="ax-rd-f"><button type="button" data-rd="prev"' + (o.prev ? '' : ' disabled') + '><i class="fas fa-chevron-right"></i> السابق</button>' +
      '<button type="button" class="main' + (o.done ? ' on' : '') + '" data-rd="done"><i class="fas fa-circle-check"></i> ' + (o.done ? 'تمت القراءة' : 'تحديد كمقروء') + '</button>' +
      '<button type="button" data-rd="next"' + (o.next ? '' : ' disabled') + '>التالي <i class="fas fa-chevron-left"></i></button></div>';
  }

  function rdPaint() {
    rd.el.innerHTML = rdHtml(rd.o);
    var body = $('axRdBody');
    body.addEventListener('scroll', function () {
      var max = body.scrollHeight - body.clientHeight, bar = $('axRdBar');
      if (bar) bar.style.width = (max > 0 ? Math.min(100, body.scrollTop / max * 100) : 100) + '%';
    });
  }

  function rdOpen(o) {
    rd.o = o;
    if (AF.notify && AF.notify.hide) AF.notify.hide();
    if (rd.open) { rdPaint(); return; }
    rd.open = true;
    rd.el = document.createElement('div');
    rd.el.className = 'ax-rd'; rd.el.setAttribute('role', 'dialog');
    document.body.appendChild(rd.el);
    rdPaint();
    requestAnimationFrame(function () { rd.el.classList.add('in'); });
    if (window.AppNav) {
      rd.ref = {};
      var my = rd.ref;
      AppNav.run(function () {
        if (!rd.open || rd.ref !== my) return;
        AppNav.push('reader', function () { rd.pushed = false; rdVisualClose(); }, my);
        rd.pushed = true;
      });
    }
  }

  function rdVisualClose() {
    if (!rd.open) return;
    rd.open = false;
    var el = rd.el, cb = rd.o && rd.o.onClose;
    rd.el = null;
    if (el) { el.classList.remove('in'); setTimeout(function () { el.remove(); }, 340); }
    if (cb) cb();
  }

  function rdClose() {
    if (!rd.open) return;
    if (window.AppNav && rd.pushed) { rd.pushed = false; AppNav.dismiss('reader', rd.ref); }
    rd.ref = null;
    rdVisualClose();
  }

  function rdGo(fn) { if (!fn) return; var n = fn(); if (n) { rd.o = n; rdPaint(); var b = $('axRdBody'); if (b) b.scrollTop = 0; } }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rd]');
    if (!b || !rd.open || !rd.el || !rd.el.contains(b)) return;
    var a = b.getAttribute('data-rd'), o = rd.o;
    if (a === 'close') rdClose();
    else if (a === 'prev') rdGo(o.prev);
    else if (a === 'next') rdGo(o.next);
    else if (a === 'fsm' || a === 'fsp') {
      rd.fs = Math.max(0, Math.min(FS.length - 1, rd.fs + (a === 'fsp' ? 1 : -1)));
      AF.lsSet('alfath.reader.fs', rd.fs);
      var art = rd.el.querySelector('.ax-art'); if (art) art.style.setProperty('--fs', FS[rd.fs] + 'rem');
    } else if (a === 'done') {
      var st = o.toggleDone(); o.done = st; rd.o = o;
      var btn = rd.el.querySelector('[data-rd="done"]');
      btn.className = 'main' + (st ? ' on' : '');
      btn.innerHTML = '<i class="fas fa-circle-check"></i> ' + (st ? 'تمت القراءة' : 'تحديد كمقروء');
      if (st && window.toast) toast('✅ أحسنت، تم تحديده كمقروء');
    } else if (a === 'copy' || a === 'share') {
      var art2 = rd.el.querySelector('.ax-art'), txt = o.title + '\n\n' + (art2 ? art2.innerText : '') + '\n\nمنصة الفتح';
      if (a === 'copy') AF.copy(txt, 'تم نسخ الدرس ✅'); else AF.share(txt);
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && rd.open) rdClose(); });

  /* ---------------------------------------------------------------- */
  /* دروس الإسلام                                                      */
  /* ---------------------------------------------------------------- */
  var CATS = {
    aqeedah: { n: 'العقيدة', c: '#10B981' },
    worship: { n: 'العبادات', c: '#D4AF37' },
    ethics: { n: 'الأخلاق والآداب', c: '#EC4899' },
    stories: { n: 'قصص وعبر', c: '#8B5CF6' },
    books: { n: 'كتب مهمة', c: '#3B82F6' }
  };
  var lessons = null, lessonText = {}, LS = { cat: 'all', q: '' };

  function getLessons() {
    if (!lessons) lessons = (typeof getAllLessonsData === 'function' ? getAllLessonsData() : []).map(function (l) {
      return Object.assign({ min: minutesOf(l.content) }, l);
    });
    return lessons;
  }
  function doneSet(key) { return AF.lsGet(key, []); }
  function toggleIn(key, id) {
    var a = doneSet(key), i = a.indexOf(id);
    if (i > -1) a.splice(i, 1); else a.push(id);
    AF.lsSet(key, a);
    return i === -1;
  }
  function hay(l) {
    if (!lessonText[l.id]) lessonText[l.id] = norm(l.title + ' ' + l.desc + ' ' + plainText(l.content));
    return lessonText[l.id];
  }
  function lessonFiltered() {
    var q = norm(LS.q).split(/\s+/).filter(Boolean);
    return getLessons().filter(function (l) {
      if (LS.cat !== 'all' && l.category !== LS.cat) return false;
      if (!q.length) return true;
      var h = hay(l);
      return q.every(function (t) { return h.indexOf(t) > -1; });
    });
  }
  function lessonCard(l, done) {
    var c = CATS[l.category] || { n: '', c: '#10B981' };
    return '<div class="ax-lc" data-lid="' + esc(l.id) + '" style="--c:' + c.c + '"><div class="ax-lc-ic"><i class="fas ' + esc(l.icon || 'fa-graduation-cap') + '"></i></div>' +
      '<div class="ax-lc-t"><b>' + esc(l.title) + '</b><small>' + esc(l.desc) + '</small><div class="ax-lc-m"><span class="ax-tag">' + esc(c.n) + '</span><span><i class="far fa-clock"></i> ' + AF.toAr(l.min) + ' د</span></div></div>' +
      (done.indexOf(l.id) > -1 ? '<span class="ax-lc-end done"><i class="fas fa-circle-check"></i></span>' : '<i class="fas fa-chevron-left ax-lc-end"></i>') + '</div>';
  }
  function lessonsList() {
    var done = doneSet('alfath.lessons.done'), list = lessonFiltered();
    return list.length ? list.map(function (l) { return lessonCard(l, done); }).join('') :
      '<div class="ax-card ax-muted" style="text-align:center;line-height:2">لا توجد دروس تطابق بحثك.</div>';
  }
  function lessonsChips() {
    var all = getLessons(), done = doneSet('alfath.lessons.done');
    var items = [['all', 'الكل', all.length]].concat(Object.keys(CATS).map(function (k) { return [k, CATS[k].n, all.filter(function (l) { return l.category === k; }).length]; }));
    return '<div class="ax-chips">' + items.map(function (x) {
      return '<button type="button" class="ax-chip" data-lcat="' + x[0] + '" aria-pressed="' + (LS.cat === x[0]) + '">' + esc(x[1]) + ' <b class="ax-cn">' + AF.toAr(x[2]) + '</b></button>';
    }).join('') + '</div>';
  }
  function lessonsTop() {
    var all = getLessons(), done = doneSet('alfath.lessons.done').filter(function (id) { return all.some(function (l) { return l.id === id; }); });
    var lastId = AF.lsGet('alfath.lessons.last', ''), last = all.filter(function (l) { return l.id === lastId; })[0];
    var pct = all.length ? Math.round(done.length / all.length * 100) : 0;
    return '<div class="ax-hero"><i class="fas fa-graduation-cap ax-hero-ico"></i><h2>دروس الإسلام</h2>' +
      '<p>تعلّم دينك: العقيدة، العبادات، الأخلاق، القصص، والكتب المهمة</p>' +
      '<div class="ax-stat"><div class="ax-prog"><i style="width:' + pct + '%"></i></div><span>أنهيت ' + AF.toAr(done.length) + ' من ' + AF.toAr(all.length) + '</span></div></div>' +
      (last && done.indexOf(last.id) < 0 ? '<div class="ax-cont" data-lid="' + esc(last.id) + '"><i class="fas fa-play" style="color:var(--primary,#D4AF37)"></i><div style="flex:1"><small>تابع من حيث توقفت</small><b>' + esc(last.title) + '</b></div><i class="fas fa-chevron-left ax-lc-end"></i></div>' : '');
  }

  function renderLessons() {
    var c = $('dynamicView'); if (!c) return;
    c.innerHTML = '<div class="ax-wrap" id="axLessons"><div id="axLTop">' + lessonsTop() + '</div>' +
      '<input class="ax-input" id="axLQ" placeholder="ابحث في الدروس…" value="' + esc(LS.q) + '" style="margin-bottom:10px">' +
      '<div id="axLChips">' + lessonsChips() + '</div><div id="axLList">' + lessonsList() + '</div></div>';
    $('axLQ').addEventListener('input', function (e) { LS.q = e.target.value; $('axLList').innerHTML = lessonsList(); });
  }
  function refreshLessons() {
    if (!$('axLessons')) return;
    $('axLTop').innerHTML = lessonsTop(); $('axLList').innerHTML = lessonsList();
  }

  function openLesson(id) {
    var list = lessonFiltered(), all = getLessons();
    if (!list.some(function (l) { return l.id === id; })) list = all;
    function build(idx) {
      var l = list[idx], c = CATS[l.category] || { n: '', c: '#10B981' };
      AF.lsSet('alfath.lessons.last', l.id);
      return {
        title: l.title, sub: 'دروس الإسلام', tag: c.n, color: c.c, html: l.content, minutes: l.min, pos: idx, total: list.length,
        done: doneSet('alfath.lessons.done').indexOf(l.id) > -1,
        prev: idx > 0 ? function () { return build(idx - 1); } : null,
        next: idx < list.length - 1 ? function () { return build(idx + 1); } : null,
        toggleDone: function () { return toggleIn('alfath.lessons.done', l.id); },
        onClose: refreshLessons
      };
    }
    rdOpen(build(list.findIndex(function (l) { return l.id === id; })));
  }

  window.showLessonsView = function () { LS.cat = 'all'; LS.q = ''; renderLessons(); };
  window.showLessonContentById = openLesson;

  document.addEventListener('click', function (e) {
    var root = $('axLessons'); if (!root || !root.contains(e.target)) return;
    var t;
    if ((t = e.target.closest('[data-lcat]'))) {
      LS.cat = t.getAttribute('data-lcat'); $('axLChips').innerHTML = lessonsChips(); $('axLList').innerHTML = lessonsList(); return;
    }
    if ((t = e.target.closest('[data-lid]'))) openLesson(t.getAttribute('data-lid'));
  });

  /* ---------------------------------------------------------------- */
  /* السيرة النبوية                                                    */
  /* ---------------------------------------------------------------- */
  var seerah = null;

  /* بيانات إضافية لكل مرحلة من السيرة: الزمن التقريبي وأهم العبر */
  var SEERAH_EXTRA = {
    birth: ['حوالي سنة 570م، عام الفيل، في مكة المكرمة', ['وُلد يتيم الأب، فكفله الله برعايته وعنايته', 'شرف النسب الطيب والبيت الكريم']],
    childhood: ['قبل البعثة (من الطفولة حتى سن الأربعين)', ['اشتهر بالصدق والأمانة حتى لقّبه قومه "الصادق الأمين"', 'العمل برعي الغنم وأثره في الصبر والتواضع', 'كفالة عمّه أبي طالب ورعاية الضعفاء']],
    marriage: ['حوالي سنة 595م، وعمره ﷺ نحو 25 عاماً', ['اختيار الزوجة الصالحة والوفية، فقد وقفت خديجة رضي الله عنها معه بالمال والنفس', 'الكفاءة في الأخلاق والدين أساس الزواج الناجح']],
    revelation: ['حوالي سنة 610م، في غار حراء', ['أول ما نزل من القرآن: «اقْرَأْ»، فالعلم أول طريق الإيمان', 'الخلوة والتفكر وسيلة لمعرفة الحق', 'الثبات عند أول الوحي بعد الخوف والقلق']],
    early_dawah: ['من حوالي سنة 613م إلى الهجرة', ['التدرج في الدعوة: بدأت سراً ثم جهراً بأمر من الله', 'الحكمة في الدعوة واختيار الأولويات', 'الصبر على الأذى وثبات المؤمنين']],
    migration_abyssinia: ['حوالي سنة 615م', ['الهجرة طلباً للنجاة بالدين عند الضرورة', 'عدل النجاشي مع المستضعفين، وفيه درس في إنصاف المظلوم', 'الحرص على حماية الأصحاب وتوفير الأمن لهم']],
    year_of_sorrow: ['حوالي سنة 619م', ['فقد النبي ﷺ زوجته خديجة وعمه أبا طالب في عام واحد', 'الصبر على الابتلاء، وأن الله يسلّي عبده المؤمن', 'التوكل على الله عند اشتداد الكرب']],
    isra_miraj: ['حوالي سنة 620م–621م، قبل الهجرة بنحو عام', ['فُرضت الصلاة في هذه الرحلة، فهي عماد الدين', 'عظمة معراج النبي ﷺ وقربه من ربه', 'اليقين بالغيب والتسليم لأمر الله']],
    migration_madinah: ['سنة 622م (الهجرة النبوية)', ['التخطيط والأخذ بالأسباب مع التوكل على الله', 'المؤاخاة بين المهاجرين والأنصار، وبناء المجتمع المسلم', 'بناء المسجد النبوي مركزاً للعبادة والعلم والشورى']],
    battles: ['من سنة 2هـ (624م) حتى السنة السادسة للهجرة', ['الشورى واتخاذ القرار بعد المشاورة', 'الأخذ بالأسباب مع الثقة بنصر الله', 'الوفاء بالعهود والرحمة بالأسرى']],
    farewell_pilgrimage: ['سنة 10هـ (632م)', ['خطبة الوداع تضمنت حرمة الدماء والأموال والأعراض', 'المساواة بين الناس، ولا فضل لعربي على أعجمي إلا بالتقوى', 'الاعتصام بكتاب الله وسنة نبيه ﷺ']],
    death: ['سنة 11هـ (632م)، في شهر ربيع الأول', ['محبة النبي ﷺ واتباعه سبيل النجاة', 'الاستعداد للآخرة وعدم الاغترار بالدنيا', 'الصبر عند المصيبة كما صبر النبي ﷺ']]
  };
  function seerahExtra(id) {
    var e = SEERAH_EXTRA[id]; if (!e) return '';
    return '<div style="margin-top:18px;padding:14px 16px;border-radius:14px;background:var(--surface-2,rgba(0,0,0,.04))">' +
      '<div style="font-weight:700;color:var(--primary,#D4AF37);margin-bottom:6px">📅 الزمن التقريبي</div>' +
      '<div style="margin-bottom:12px">' + e[0] + '</div>' +
      '<div style="font-weight:700;color:var(--primary,#D4AF37);margin-bottom:6px">💡 أهم العبر</div>' +
      '<ul style="margin:0;padding-inline-start:20px;line-height:1.9">' + e[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
  }
  function getSeerah() {
    if (!seerah && typeof seerahData !== 'undefined') seerah = seerahData.map(function (s) { var full = Object.assign({}, s, { content: s.content + seerahExtra(s.id) }); return Object.assign({ min: minutesOf(full.content) }, full); });
    return seerah || [];
  }

  function renderSeerah() {
    var c = $('dynamicView'); if (!c) return;
    var all = getSeerah(), done = doneSet('alfath.seerah.done').filter(function (id) { return all.some(function (s) { return s.id === id; }); });
    var pct = all.length ? Math.round(done.length / all.length * 100) : 0;
    var next = all.filter(function (s) { return done.indexOf(s.id) < 0; })[0];
    c.innerHTML = '<div class="ax-wrap" id="axSeerah">' +
      '<div class="ax-hero"><i class="fas fa-star-of-life ax-hero-ico" style="color:#8B5CF6"></i><h2>السيرة النبوية</h2>' +
        '<p>حياة خير البشر محمد ﷺ: مولده، نشأته، بعثته، هجرته، غزواته، ووفاته</p>' +
        '<div class="ax-stat"><div class="ax-prog"><i style="width:' + pct + '%"></i></div><span>أنهيت ' + AF.toAr(done.length) + ' من ' + AF.toAr(all.length) + '</span></div>' +
        (next ? '<div style="margin-top:12px"><button type="button" class="ax-btn primary" data-sid="' + esc(next.id) + '"><i class="fas fa-play"></i> ' + (done.length ? 'تابع القراءة' : 'ابدأ من البداية') + '</button></div>' : '<div style="margin-top:12px;color:#10B981;font-weight:700">🎉 أتممت السيرة كاملة، بارك الله فيك</div>') + '</div>' +
      '<div class="ax-tl">' + all.map(function (s, i) {
        var d = done.indexOf(s.id) > -1;
        return '<div class="ax-tli"><span class="nd' + (d ? ' done' : '') + '" style="--c:#8B5CF6">' + (d ? '<i class="fas fa-check"></i>' : AF.toAr(i + 1)) + '</span>' +
          '<div class="ax-lc" data-sid="' + esc(s.id) + '" style="--c:#8B5CF6"><div class="ax-lc-ic"><i class="fas ' + esc(s.icon || 'fa-star') + '"></i></div>' +
          '<div class="ax-lc-t"><b>' + esc(s.title) + '</b><div class="ax-lc-m"><span><i class="far fa-clock"></i> ' + AF.toAr(s.min) + ' د قراءة</span></div></div>' +
          (d ? '<span class="ax-lc-end done"><i class="fas fa-circle-check"></i></span>' : '<i class="fas fa-chevron-left ax-lc-end"></i>') + '</div></div>';
      }).join('') + '</div></div>';
  }

  function openSeerah(id) {
    var all = getSeerah();
    function build(idx) {
      var s = all[idx];
      return {
        title: s.title, sub: 'السيرة النبوية', tag: 'المرحلة ' + AF.toAr(idx + 1), color: '#8B5CF6', html: s.content, minutes: s.min, pos: idx, total: all.length,
        done: doneSet('alfath.seerah.done').indexOf(s.id) > -1,
        prev: idx > 0 ? function () { return build(idx - 1); } : null,
        next: idx < all.length - 1 ? function () { return build(idx + 1); } : null,
        toggleDone: function () { return toggleIn('alfath.seerah.done', s.id); },
        onClose: function () { if ($('axSeerah')) renderSeerah(); }
      };
    }
    var i = all.findIndex(function (s) { return s.id === id; });
    if (i > -1) rdOpen(build(i));
  }

  window.showSeerahView = renderSeerah;
  window.showSeerahContent = openSeerah;

  document.addEventListener('click', function (e) {
    var root = $('axSeerah'); if (!root || !root.contains(e.target)) return;
    var t = e.target.closest('[data-sid]');
    if (t) openSeerah(t.getAttribute('data-sid'));
  });

  /* ---------------------------------------------------------------- */
  /* أسماء الله الحسنى                                                  */
  /* ---------------------------------------------------------------- */
  var AS = { q: '', f: 'all', view: AF.lsGet('alfath.asma.view', 'grid') };

  function asmaList() { return typeof ASMAUL_HUSNA !== 'undefined' ? ASMAUL_HUSNA : []; }
  function isFav(num) { return favoriteAsma.some(function (f) { return String(f.number) === String(num); }); }
  function toggleFav(a) {
    var i = favoriteAsma.findIndex(function (f) { return String(f.number) === String(a.number); });
    if (i === -1) { favoriteAsma.push({ number: a.number, name: a.name, meaning: a.meaning }); if (window.toast) toast('❤️ أُضيف «' + a.name + '» للمفضلة'); }
    else { favoriteAsma.splice(i, 1); if (window.toast) toast('تم حذفه من المفضلة'); }
    localStorage.setItem('favoriteAsma', JSON.stringify(favoriteAsma));
  }
  function asmaOfDay() {
    var d = new Date(), n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return asmaList()[n % asmaList().length];
  }
  function asmaFiltered() {
    var q = norm(AS.q).replace(/^ال/, '').trim();
    return asmaList().filter(function (a) {
      if (AS.f === 'fav' && !isFav(a.number)) return false;
      if (!q) return true;
      return norm(a.name).indexOf(q) > -1 || norm(a.meaning).indexOf(q) > -1 || String(a.transliteration || '').toLowerCase().indexOf(q) > -1 || String(a.number) === q;
    });
  }
  function asmaItems() {
    var list = asmaFiltered();
    if (!list.length) return '<div class="ax-card ax-muted" style="text-align:center;line-height:2">' + (AS.f === 'fav' ? 'لم تضف أسماء للمفضلة بعد. افتح أي اسم واضغط ❤.' : 'لا نتائج.') + '</div>';
    if (AS.view === 'list') return list.map(function (a) {
      return '<div class="ax-asm-r" data-asm="' + esc(a.number) + '"><span class="nb">' + AF.toAr(a.number) + '</span><span class="nm ax-asm-name">' + esc(a.name) + '</span><span class="mn">' + esc(a.meaning) + '</span>' + (isFav(a.number) ? '<i class="fas fa-heart" style="color:#f43f5e"></i>' : '') + '</div>';
    }).join('');
    return '<div class="ax-asm-grid">' + list.map(function (a) {
      return '<div class="ax-asm-c" data-asm="' + esc(a.number) + '"><span class="n">' + AF.toAr(a.number) + '</span>' + (isFav(a.number) ? '<i class="fas fa-heart h"></i>' : '') +
        '<div class="nm ax-asm-name">' + esc(a.name) + '</div><small>' + esc(a.transliteration || '') + '</small></div>';
    }).join('') + '</div>';
  }
  function asmaChips() {
    return '<div class="ax-chips"><button type="button" class="ax-chip" data-af="all" aria-pressed="' + (AS.f === 'all') + '">الكل</button>' +
      '<button type="button" class="ax-chip" data-af="fav" aria-pressed="' + (AS.f === 'fav') + '"><i class="fas fa-heart"></i> المفضلة <b class="ax-cn">' + AF.toAr(favoriteAsma.length) + '</b></button>' +
      '<button type="button" class="ax-chip" data-av="grid" aria-pressed="' + (AS.view === 'grid') + '"><i class="fas fa-table-cells-large"></i> بطاقات</button>' +
      '<button type="button" class="ax-chip" data-av="list" aria-pressed="' + (AS.view === 'list') + '"><i class="fas fa-list"></i> قائمة</button></div>';
  }
  function featHtml() {
    var a = asmaOfDay();
    return '<div class="ax-asm-feat"><div class="lb">اسم اليوم</div><div class="ax-asm-name" style="font-size:2.6rem;margin:2px 0">' + esc(a.name) + '</div>' +
      '<div class="ax-muted" style="direction:ltr">' + esc(a.transliteration || '') + '</div>' +
      '<div style="line-height:1.9;font-size:.9rem;margin:10px 0 12px">' + esc(a.meaning) + '</div>' +
      '<div class="ax-row" style="justify-content:center"><button type="button" class="ax-btn primary" data-asm="' + esc(a.number) + '"><i class="fas fa-expand"></i> التفاصيل</button>' +
      '<button type="button" class="ax-btn" data-asm-rand="1"><i class="fas fa-shuffle"></i> اسم عشوائي</button></div></div>';
  }

  window.showAsmaulHusnaView = function () {
    var c = $('dynamicView'); if (!c) return;
    AS.q = ''; AS.f = 'all';
    c.innerHTML = '<div class="ax-wrap" id="axAsma"><div class="ax-hero"><i class="fas fa-heart ax-hero-ico"></i><h2>أسماء الله الحسنى</h2>' +
      '<p class="ax-ayah" style="font-size:1.05rem;line-height:2;color:var(--text-muted,#94a3b8)">﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا﴾ <span style="font-size:.75rem">[الأعراف: 180]</span></p></div>' +
      featHtml() + '<input class="ax-input" id="axAQ" placeholder="ابحث بالاسم أو المعنى…" style="margin-bottom:10px">' +
      '<div id="axAChips">' + asmaChips() + '</div><div id="axAItems">' + asmaItems() + '</div></div>';
    $('axAQ').addEventListener('input', function (e) { AS.q = e.target.value; $('axAItems').innerHTML = asmaItems(); });
  };

  var dm = { list: [], i: 0 };
  function dmHtml() {
    var a = dm.list[dm.i], fav = isFav(a.number);
    return '<div class="modal-content" style="max-width:420px"><div class="modal-header"><h3>الاسم ' + AF.toAr(a.number) + '</h3><div class="btn-icon" data-dm="close"><i class="fas fa-times"></i></div></div>' +
      '<div class="modal-body ax-dm"><div class="big ax-asm-name">' + esc(a.name) + '</div><div class="tr">' + esc(a.transliteration || '') + '</div>' +
      '<div class="mean"><b>المعنى:</b><br>' + esc(a.meaning) + '</div>' +
      '<div class="ax-row" style="justify-content:center"><button type="button" class="ax-btn' + (fav ? '" style="color:#f43f5e;border-color:#f43f5e"' : '"') + ' data-dm="fav"><i class="' + (fav ? 'fas' : 'far') + ' fa-heart"></i> ' + (fav ? 'في المفضلة' : 'إضافة للمفضلة') + '</button>' +
      '<button type="button" class="ax-btn" data-dm="copy"><i class="fas fa-copy"></i> نسخ</button><button type="button" class="ax-btn" data-dm="share"><i class="fas fa-share-nodes"></i> مشاركة</button></div></div>' +
      '<div class="modal-footer" style="display:flex;gap:8px"><button class="cat-btn" data-dm="prev"' + (dm.i === 0 ? ' disabled' : '') + '><i class="fas fa-chevron-right"></i> السابق</button><button class="cat-btn" data-dm="next"' + (dm.i === dm.list.length - 1 ? ' disabled' : '') + '>التالي <i class="fas fa-chevron-left"></i></button></div></div>';
  }
  function openAsma(num) {
    var list = asmaFiltered(); if (!list.length) list = asmaList();
    var i = list.findIndex(function (a) { return String(a.number) === String(num); });
    if (i < 0) { list = asmaList(); i = list.findIndex(function (a) { return String(a.number) === String(num); }); }
    if (i < 0) return;
    dm = { list: list, i: i };
    var m = document.createElement('div'); m.className = 'modal-overlay ax-dmo'; m.innerHTML = dmHtml();
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      if (e.target === m) { m.remove(); return; }
      var b = e.target.closest('[data-dm]'); if (!b) return;
      var act = b.getAttribute('data-dm'), a = dm.list[dm.i];
      if (act === 'close') { m.remove(); return; }
      if (act === 'prev' && dm.i > 0) dm.i--;
      else if (act === 'next' && dm.i < dm.list.length - 1) dm.i++;
      else if (act === 'fav') { toggleFav(a); var it = $('axAItems'), ch = $('axAChips'); if (it) it.innerHTML = asmaItems(); if (ch) ch.innerHTML = asmaChips(); }
      else if (act === 'copy' || act === 'share') {
        var txt = '📿 من أسماء الله الحسنى: ' + a.name + '\nالمعنى: ' + a.meaning + '\n\nمنصة الفتح';
        if (act === 'copy') AF.copy(txt, 'تم النسخ ✅'); else AF.share(txt);
        return;
      }
      m.innerHTML = dmHtml();
    });
  }

  document.addEventListener('click', function (e) {
    var root = $('axAsma'); if (!root || !root.contains(e.target)) return;
    var t;
    if ((t = e.target.closest('[data-asm-rand]'))) { var l = asmaList(); openAsma(l[Math.floor(Math.random() * l.length)].number); return; }
    if ((t = e.target.closest('[data-asm]'))) { openAsma(t.getAttribute('data-asm')); return; }
    if ((t = e.target.closest('[data-af]'))) { AS.f = t.getAttribute('data-af'); $('axAChips').innerHTML = asmaChips(); $('axAItems').innerHTML = asmaItems(); return; }
    if ((t = e.target.closest('[data-av]'))) { AS.view = t.getAttribute('data-av'); AF.lsSet('alfath.asma.view', AS.view); $('axAChips').innerHTML = asmaChips(); $('axAItems').innerHTML = asmaItems(); }
  });
})(window.AlFath);

/* ---------------------------------------------------------------------
   11) تطوير قسم الأذكار: تصميم تفاعلي فاخر، شريط إنجاز، بحث، عدّاد ذكي،
       حفظ التقدّم اليومي تلقائياً، نسخ ومشاركة
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  var AZ_CSS = [
    '.az-wrap{padding:0 16px 32px;max-width:880px;margin:0 auto}',
    '.az-hero{position:relative;overflow:hidden;border-radius:28px;padding:24px 18px 20px;text-align:center;color:#fff;margin-bottom:16px;background:radial-gradient(120% 90% at 85% -10%,rgba(255,255,255,.22),transparent 55%),linear-gradient(135deg,#059669,#047857);box-shadow:0 18px 36px -16px rgba(5,150,105,.55)}',
    '.az-hero h2{font-family:"Amiri",serif;font-size:1.65rem;margin:6px 0 4px;color:#fff}',
    '.az-hero p{font-family:"Amiri",serif;font-size:1.1rem;margin:0;color:rgba(255,255,255,.92)}',
    '.az-top-bar{display:flex;gap:10px;align-items:center;margin-bottom:14px}',
    '.az-tasbeeh-cta{flex:1;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 18px;border-radius:20px;border:1px solid rgba(212,175,55,.4);background:linear-gradient(135deg,rgba(212,175,55,.22),rgba(212,175,55,.06));color:var(--text,#F8FAFC);cursor:pointer;font-family:inherit;transition:transform .18s}',
    '.az-tasbeeh-cta:active{transform:scale(.98)}',
    '.az-tasbeeh-cta .ic{width:42px;height:42px;border-radius:14px;background:var(--primary,#D4AF37);color:#0B1220;display:grid;place-items:center;font-size:1.2rem;flex:0 0 auto}',
    '.az-tasbeeh-cta .bd{background:var(--primary,#D4AF37);color:#0B1220;padding:4px 12px;border-radius:999px;font-weight:800;font-size:.82rem}',
    '.az-cats{display:flex;gap:8px;overflow-x:auto;margin:0 -16px 12px;padding:4px 16px 10px;scrollbar-width:none}',
    '.az-cats::-webkit-scrollbar{display:none}',
    '.az-cat{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:10px 15px;border-radius:999px;border:1px solid var(--border,rgba(255,255,255,.1));background:var(--surface,#131C2E);color:var(--text,#F8FAFC);font:inherit;font-size:.84rem;cursor:pointer;white-space:nowrap;transition:all .2s}',
    '.az-cat i{color:#10B981}',
    '.az-cat small{font-size:.7rem;padding:1px 7px;border-radius:999px;background:rgba(16,185,129,.15);color:#10B981;font-weight:700}',
    '.az-cat.active{background:linear-gradient(135deg,#10B981,#059669);color:#fff;border-color:transparent;font-weight:700;box-shadow:0 8px 18px -8px rgba(16,185,129,.6)}',
    '.az-cat.active i{color:#fff}',
    '.az-cat.active small{background:rgba(255,255,255,.22);color:#fff}',
    '.az-cat.cat-done{border-color:rgba(16,185,129,.45)}',
    '.az-prog-card{background:var(--surface,#131C2E);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:20px;padding:14px 16px;margin-bottom:14px}',
    '.az-prog-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:.84rem}',
    '.az-prog-bar{height:8px;border-radius:999px;background:var(--surface-2,#1E2A42);overflow:hidden}',
    '.az-prog-bar>i{display:block;height:100%;background:linear-gradient(90deg,#10B981,#D4AF37);border-radius:999px;transition:width .3s ease}',
    '.az-item{position:relative;overflow:hidden;background:var(--surface,#131C2E);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:22px;padding:18px 18px 14px;margin-bottom:12px;cursor:pointer;transition:transform .16s,border-color .2s,opacity .25s;-webkit-tap-highlight-color:transparent;user-select:none}',
    '.az-item::before{content:"";position:absolute;top:0;bottom:0;right:0;width:4px;background:linear-gradient(180deg,#10B981,#D4AF37);opacity:.85}',
    '.az-item:active{transform:scale(.988)}',
    '.az-item.done{opacity:.62;border-color:rgba(16,185,129,.4);background:color-mix(in srgb,var(--surface,#131C2E) 92%,#10B981)}',
    '.az-item-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}',
    '.az-idx{width:30px;height:30px;border-radius:10px;background:rgba(16,185,129,.14);color:#10B981;font-weight:800;font-size:.8rem;display:grid;place-items:center}',
    '.az-item.done .az-idx{background:#10B981;color:#fff}',
    '.az-txt{font-family:var(--read-font,"Amiri",serif);font-size:1.22rem;line-height:2.1;color:var(--text,#F8FAFC);text-align:justify;margin-bottom:14px}',
    '.az-bot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px dashed var(--border,rgba(255,255,255,.1))}',
    '.az-counter-pill{display:inline-flex;align-items:center;gap:8px;padding:7px 18px;border-radius:999px;background:linear-gradient(135deg,var(--primary,#D4AF37),#B49025);color:#0B1220;font-weight:800;font-size:.9rem;box-shadow:0 4px 12px rgba(212,175,55,.25)}',
    '.az-item.done .az-counter-pill{background:linear-gradient(135deg,#10B981,#059669);color:#fff;box-shadow:none}',
    '.az-mini-acts{display:flex;gap:6px}',
    '.az-ibtn{width:36px;height:36px;border-radius:11px;border:1px solid var(--border,rgba(255,255,255,.1));background:transparent;color:var(--text-muted,#94A3B8);display:grid;place-items:center;cursor:pointer;font-size:.85rem}',
    '.az-ibtn:hover{border-color:var(--primary,#D4AF37);color:var(--primary,#D4AF37)}',
    '.az-done-banner{text-align:center;padding:22px 16px;border-radius:22px;background:linear-gradient(135deg,rgba(16,185,129,.18),rgba(212,175,55,.12));border:1px solid rgba(16,185,129,.4);margin-bottom:14px}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'alfath-azkar-css';
  stEl.textContent = AZ_CSS;
  document.head.appendChild(stEl);

  var CATS_META = [
    { id: 'morning',     name: 'أذكار الصباح',        icon: 'fa-sun' },
    { id: 'evening',     name: 'أذكار المساء',        icon: 'fa-moon' },
    { id: 'afterPrayer', name: 'بعد الصلاة',          icon: 'fa-mosque' },
    { id: 'sleep',       name: 'أذكار النوم',         icon: 'fa-bed' },
    { id: 'wakeup',      name: 'الاستيقاظ',           icon: 'fa-cloud-sun' },
    { id: 'distress',    name: 'الكرب والهم',         icon: 'fa-heart-pulse' },
    { id: 'food',        name: 'الطعام والشراب',      icon: 'fa-utensils' },
    { id: 'home',        name: 'الدخول والخروج',      icon: 'fa-door-open' },
    { id: 'mosque',      name: 'المسجد',              icon: 'fa-place-of-worship' },
    { id: 'wudu',        name: 'الوضوء',              icon: 'fa-droplet' },
    { id: 'adhan',       name: 'الأذان',              icon: 'fa-volume-high' },
    { id: 'general',     name: 'أذكار عامة',          icon: 'fa-hands-praying' }
  ];

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  var PROG_KEY = 'alfath.azkar.prog';
  function loadProg() {
    var p = AF.lsGet(PROG_KEY, null);
    if (!p || p.day !== todayKey()) return { day: todayKey(), done: {} };
    return p;
  }
  var prog = loadProg();
  function saveProg() { prog.day = todayKey(); AF.lsSet(PROG_KEY, prog); }

  function defaultCatByTime() {
    var h = new Date().getHours();
    if (h >= 4 && h < 15) return 'morning';
    if (h >= 15 && h < 21) return 'evening';
    return 'sleep';
  }

  var state = { cat: defaultCatByTime(), q: '' };

  function getDoneCount(cat, idx) {
    return (prog.done[cat] && prog.done[cat][idx]) || 0;
  }
  function setDoneCount(cat, idx, val) {
    if (!prog.done[cat]) prog.done[cat] = {};
    prog.done[cat][idx] = val;
    saveProg();
  }
  function catCompletedCount(cat) {
    var list = (typeof AZKAR_COMPLETE !== 'undefined' && AZKAR_COMPLETE[cat]) || [];
    var c = 0;
    for (var i = 0; i < list.length; i++) {
      if (getDoneCount(cat, i) >= (list[i].count || 1)) c++;
    }
    return c;
  }

  function renderCats() {
    var box = $('axAzCats');
    if (!box) return;
    box.innerHTML = CATS_META.map(function (c) {
      var list = (typeof AZKAR_COMPLETE !== 'undefined' && AZKAR_COMPLETE[c.id]) || [];
      var doneN = catCompletedCount(c.id);
      var allDone = list.length > 0 && doneN === list.length;
      return '<button type="button" class="az-cat' + (state.cat === c.id ? ' active' : '') + (allDone ? ' cat-done' : '') + '" data-azcat="' + c.id + '">' +
        '<i class="fas ' + c.icon + '"></i><span>' + esc(c.name) + '</span>' +
        '<small>' + (allDone ? '✓' : AF.toAr(doneN) + '/' + AF.toAr(list.length)) + '</small>' +
      '</button>';
    }).join('');
  }

  function renderBody() {
    var body = $('axAzBody');
    if (!body) return;
    var q = (typeof normAr === 'function') ? normAr(state.q) : state.q.trim().toLowerCase();
    var rows = [];

    if (q) {
      CATS_META.forEach(function (c) {
        var list = (typeof AZKAR_COMPLETE !== 'undefined' && AZKAR_COMPLETE[c.id]) || [];
        list.forEach(function (z, idx) {
          var hay = (typeof normAr === 'function') ? normAr(z.text + ' ' + c.name) : (z.text + ' ' + c.name).toLowerCase();
          if (hay.indexOf(q) > -1) rows.push({ cat: c.id, catName: c.name, idx: idx, z: z });
        });
      });
    } else {
      var list = (typeof AZKAR_COMPLETE !== 'undefined' && AZKAR_COMPLETE[state.cat]) || [];
      var cObj = CATS_META.filter(function (x) { return x.id === state.cat; })[0];
      list.forEach(function (z, idx) {
        rows.push({ cat: state.cat, catName: cObj ? cObj.name : '', idx: idx, z: z });
      });
    }

    if (!rows.length) {
      body.innerHTML = '<div class="ax-card ax-muted" style="text-align:center;padding:28px">لا توجد أذكار مطابقة لبحثك.</div>';
      return;
    }

    var progHtml = '';
    if (!q) {
      var total = rows.length;
      var completed = catCompletedCount(state.cat);
      var pct = total ? Math.round((completed / total) * 100) : 0;
      progHtml =
        '<div class="az-prog-card">' +
          '<div class="az-prog-head">' +
            '<span><b>إنجاز اليوم:</b> ' + AF.toAr(completed) + ' من ' + AF.toAr(total) + ' (' + AF.toAr(pct) + '٪)</span>' +
            (completed > 0 ? '<button type="button" class="ax-btn" data-azresetcat="1" style="padding:4px 10px;font-size:.75rem"><i class="fas fa-rotate-right"></i> تصفير</button>' : '') +
          '</div>' +
          '<div class="az-prog-bar"><i style="width:' + pct + '%"></i></div>' +
        '</div>' +
        (completed === total && total > 0
          ? '<div class="az-done-banner"><div style="font-size:1.8rem">🌿✨</div><b style="color:var(--primary,#D4AF37);display:block;margin:4px 0">تقبّل الله طاعتك! أتممت جميع أذكار هذا القسم</b><span class="ax-muted">يمكنك تصفير العداد أعلاه لإعادة القراءة في أي وقت</span></div>'
          : '');
    } else {
      progHtml = '<div class="ax-title" style="margin:4px 4px 10px">نتائج البحث (' + AF.toAr(rows.length) + ')</div>';
    }

    var cardsHtml = rows.map(function (r, displayIdx) {
      var max = r.z.count || 1;
      var cur = getDoneCount(r.cat, r.idx);
      var rem = Math.max(0, max - cur);
      var isDone = rem === 0;
      return '<div class="az-item' + (isDone ? ' done' : '') + '" data-aztap="' + r.cat + ':' + r.idx + '">' +
        '<div class="az-item-top">' +
          '<span class="az-idx">' + (isDone ? '<i class="fas fa-check"></i>' : AF.toAr(displayIdx + 1)) + '</span>' +
          (q ? '<span class="ax-tag">' + esc(r.catName) + '</span>' : '<span class="ax-muted">التكرار: ' + AF.toAr(max) + (max === 1 ? ' مرة' : ' مرات') + '</span>') +
        '</div>' +
        '<div class="az-txt">' + esc(r.z.text) + '</div>' +
        '<div class="az-bot">' +
          '<span class="az-counter-pill">' +
            (isDone
              ? '<i class="fas fa-circle-check"></i> اكتمل (' + AF.toAr(max) + '/' + AF.toAr(max) + ')'
              : '<i class="fas fa-fingerprint"></i> المتبقي: ' + AF.toAr(rem) + ' / ' + AF.toAr(max)) +
          '</span>' +
          '<div class="az-mini-acts">' +
            (cur > 0 ? '<button type="button" class="az-ibtn" data-azundo="' + r.cat + ':' + r.idx + '" title="إعادة عدّاد الذكر"><i class="fas fa-rotate-right"></i></button>' : '') +
            '<button type="button" class="az-ibtn" data-azcopy="' + r.cat + ':' + r.idx + '" title="نسخ"><i class="fas fa-copy"></i></button>' +
            '<button type="button" class="az-ibtn" data-azshare="' + r.cat + ':' + r.idx + '" title="مشاركة"><i class="fas fa-share-nodes"></i></button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    body.innerHTML = progHtml + cardsHtml;
  }

  window.showAzkarView = function () {
    var c = $('dynamicView');
    if (!c) return;
    prog = loadProg();
    state.q = '';
    var totalTasbeeh = (typeof getTotalTasbeehCount === 'function') ? getTotalTasbeehCount() : 0;

    c.innerHTML =
      '<div class="az-wrap" id="axAzkar">' +
        '<div class="az-hero">' +
          '<i class="fas fa-hands-praying" style="font-size:2rem;color:#FFE9A6"></i>' +
          '<h2>حصن المسلم والأذكار</h2>' +
          '<p>﴿ فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ ﴾</p>' +
        '</div>' +
        '<div class="az-top-bar">' +
          '<button type="button" class="az-tasbeeh-cta" onclick="showTasbeehCounter()">' +
            '<span class="ic"><i class="fas fa-circle-dot"></i></span>' +
            '<span style="flex:1;text-align:right"><b>عداد التسبيح الإلكتروني</b><small class="ax-muted" style="display:block">سبّح واحفظ مجموع تسبيحاتك</small></span>' +
            '<span class="bd">' + AF.toAr(totalTasbeeh) + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="pz-search"><i class="fas fa-search"></i><input id="axAzSearch" type="search" placeholder="ابحث في جميع الأذكار..." autocomplete="off"></div>' +
        '<div class="az-cats" id="axAzCats"></div>' +
        '<div id="axAzBody"></div>' +
      '</div>';

    renderCats();
    renderBody();

    var inp = $('axAzSearch');
    if (inp) {
      inp.addEventListener('input', function () {
        state.q = inp.value;
        renderBody();
      });
    }
  };

  window.loadAzkar = function (cat) {
    state.cat = cat;
    state.q = '';
    var inp = $('axAzSearch');
    if (inp) inp.value = '';
    renderCats();
    renderBody();
  };

  document.addEventListener('click', function (e) {
    var root = $('axAzkar');
    if (!root || !root.contains(e.target)) return;
    var t;

    if ((t = e.target.closest('[data-azcat]'))) {
      state.cat = t.getAttribute('data-azcat');
      state.q = '';
      var inp = $('axAzSearch');
      if (inp) inp.value = '';
      renderCats();
      renderBody();
      t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      return;
    }

    if ((t = e.target.closest('[data-azresetcat]'))) {
      prog.done[state.cat] = {};
      saveProg();
      renderCats();
      renderBody();
      if (window.toast) toast('🔄 تم تصفير عداد القسم');
      return;
    }

    if ((t = e.target.closest('[data-azundo]'))) {
      e.stopPropagation();
      var p0 = t.getAttribute('data-azundo').split(':');
      setDoneCount(p0[0], +p0[1], 0);
      renderCats();
      renderBody();
      return;
    }

    if ((t = e.target.closest('[data-azcopy]'))) {
      e.stopPropagation();
      var p1 = t.getAttribute('data-azcopy').split(':');
      var z1 = AZKAR_COMPLETE[p1[0]][+p1[1]];
      if (z1) AF.copy(z1.text + '\n\nمنصة الفتح', 'تم نسخ الذكر ✅');
      return;
    }

    if ((t = e.target.closest('[data-azshare]'))) {
      e.stopPropagation();
      var p2 = t.getAttribute('data-azshare').split(':');
      var z2 = AZKAR_COMPLETE[p2[0]][+p2[1]];
      if (z2) AF.share(z2.text + '\n\nمنصة الفتح');
      return;
    }

    if ((t = e.target.closest('[data-aztap]'))) {
      var p3 = t.getAttribute('data-aztap').split(':');
      var cat = p3[0], idx = +p3[1];
      var z3 = AZKAR_COMPLETE[cat] && AZKAR_COMPLETE[cat][idx];
      if (!z3) return;
      var max = z3.count || 1;
      var cur = getDoneCount(cat, idx);
      if (cur < max) {
        cur++;
        setDoneCount(cat, idx, cur);
        if (navigator.vibrate) navigator.vibrate(cur === max ? [30, 40, 30] : 18);
        if (cur === max && window.toast) toast('✅ أحسنت! اكتمل الذكر');
        renderCats();
        renderBody();
      }
    }
  });
})(window.AlFath);

/* ---------------------------------------------------------------------
   12) قسم أدوات وطلب العلم: مطوية علمية، روابط القنوات والبوتات، ونصائح
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  var DW_CSS = [
    '.dw-wrap{padding:0 16px 32px;max-width:880px;margin:0 auto}',
    '.dw-hero{position:relative;overflow:hidden;border-radius:28px;padding:24px 18px 20px;text-align:center;color:#fff;margin-bottom:16px;background:radial-gradient(120% 90% at 85% -10%,rgba(255,255,255,.22),transparent 55%),linear-gradient(135deg,#0f766e,#065f46);box-shadow:0 18px 36px -16px rgba(15,118,110,.55)}',
    '.dw-hero h2{font-family:"Amiri",serif;font-size:1.65rem;margin:8px 0 4px;color:#fff}',
    '.dw-hero p{margin:0;color:rgba(255,255,255,.9);font-size:.88rem}',
    '.dw-matwiya{background:linear-gradient(145deg,var(--surface,#131C2E),color-mix(in srgb,var(--surface,#131C2E) 85%,#D4AF37));border:1px solid rgba(212,175,55,.38);border-radius:24px;padding:20px 18px;margin-bottom:14px;text-align:center;box-shadow:0 10px 28px -16px rgba(0,0,0,.4)}',
    '.dw-matwiya-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 14px;border-radius:999px;background:rgba(212,175,55,.16);color:var(--primary,#D4AF37);font-size:.78rem;font-weight:800;margin-bottom:10px}',
    '.dw-matwiya-title{font-family:"Amiri",serif;font-size:1.42rem;font-weight:700;color:var(--primary,#D4AF37);line-height:1.7;margin-bottom:8px}',
    '.dw-matwiya-sheikh{font-size:1rem;font-weight:700;color:var(--text,#F8FAFC);line-height:1.8;margin-bottom:14px}',
    '.dw-link-card{display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--surface,#131C2E);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:18px;padding:14px 16px;margin-bottom:10px;text-decoration:none;color:var(--text,#F8FAFC);transition:transform .16s,border-color .2s}',
    '.dw-link-card:active{transform:scale(.985)}',
    '.dw-link-card:hover{border-color:var(--primary,#D4AF37)}',
    '.dw-link-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:1.1rem;flex:0 0 auto;background:rgba(34,158,217,.16);color:#229ED9}',
    '.dw-link-ic.gold{background:rgba(212,175,55,.16);color:var(--primary,#D4AF37)}',
    '.dw-link-ic.green{background:rgba(16,185,129,.16);color:#10B981}',
    '.dw-link-ic.wa{background:rgba(37,211,102,.16);color:#25D366}',
    '.dw-link-info{flex:1;min-width:0;text-align:right}',
    '.dw-link-info b{display:block;font-size:.92rem;color:var(--text,#F8FAFC)}',
    '.dw-link-info small{display:block;font-size:.76rem;color:var(--text-muted,#94A3B8);direction:ltr;text-align:right;margin-top:2px;word-break:break-all}',
    '.dw-sec-title{display:flex;align-items:center;gap:8px;font-weight:800;font-size:1rem;color:var(--primary,#D4AF37);margin:18px 4px 10px}',
    '.dw-advice-card{background:var(--surface,#131C2E);border:1px solid var(--border,rgba(255,255,255,.1));border-radius:22px;padding:16px;margin-bottom:14px}',
    '.dw-subhead{font-weight:800;font-size:.94rem;color:var(--primary,#D4AF37);margin:10px 0 6px}',
    '.dw-subhead:first-child{margin-top:0}',
    '.dw-adv-item{display:flex;align-items:flex-start;gap:12px;padding:11px 0;border-bottom:1px dashed var(--border,rgba(255,255,255,.08));line-height:1.95;font-size:.9rem}',
    '.dw-adv-item:last-child{border-bottom:0}',
    '.dw-adv-num{flex:0 0 28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(212,175,55,.16);color:var(--primary,#D4AF37);font-weight:800;font-size:.8rem;margin-top:2px}'
  ].join('\n');

  var stEl = document.createElement('style');
  stEl.id = 'alfath-dawah-css';
  stEl.textContent = DW_CSS;
  document.head.appendChild(stEl);

  var ADVICE = [
    'اسأل من الله الإخلاص فهو رأس الأمر.',
    'اهتم بالقرآن الكريم فهو مشروع حياة.',
    'ضع لك دروس يسيرة ولا تكثر فيها، واهتم بمراجعتها بين الحين والآخر.',
    'لا تدخل كتاب أو درس آخر إلى وقد اتقنت الأول وتستطيع شرحه ولو تأخرت المدة.',
    'اسأل المشايخ فيما استصعب عليك.',
    'استمع للمحاضرات والخطب التي تلين القلب.',
    'اعرف فضل العلم واقرأ عنه بين فترة وأخرى.',
    'اصبر على الطريق فإنك ستلقى المصاعب فيه.',
    'اسأل من الله الثبات فقد زل كم من عابد وكم من جاهل أعاذنا الله من ذلك.',
    'تواضع للناس.',
    'خذ العلم من العلماء المعروفون الأثبات الذين هم على طريقة السلف الصالح.',
    'خذ الفائدة من أي شخص صغيرًا كان أو كبيرًا المهم أنه على منهج صحيح.',
    'ابتعد عن الشبهات وحصن نفسك.',
    'لا تجادل الناس وتناقش أي شخص.',
    'لا بد أن تحفظ في كل قسم متن واحد أو اثنين أو ثلاثة وتكتفي وتهتم بفهم المتون الأخرى وشرحها.',
    'إن لم تستطع حفظ الأحاديث فأقل شيء اقرأها، ولو أن تضع لك كتابا واحدًا في السنة.',
    'لا بد في يومك ألا يخلو من:\nأ- حفظ القرآن ومراجعته.\nب- حفظ الحديث ومراجعته.',
    'دل غيرك على العلم والخير فالدال على الخير كفاعله.'
  ];

  var QURAN_VIRTUE = [
    'قال تعالى: {يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ} [المجادلة: 11].',
    'وقال تعالى: {قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ} [الزمر: 9].',
    'وقال تعالى: {إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ} [فاطر: 28].',
    'وقال تعالى: {فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ} [النحل: 43].',
    'وقال تعالى: {وَقُل رَّبِّ زِدْنِي عِلْمًا} [طه: 114].'
  ];

  var HADITH_VIRTUE = [
    'قال النبي ﷺ: «طلبُ العلمِ فريضةٌ على كلِّ مسلمٍ ، وإِنَّ طالبَ العلمِ يستغفِرُ له كلُّ شيءٍ ، حتى الحيتانِ في البحرِ».',
    'قال النبي ﷺ: «الدُّنيا ملعونةٌ ملعونٌ ما فيها إلا ذكرُ اللهِ وما والاهُ، وعالمٌ، أو متعلمٌ».',
    'قال النبي ﷺ: «من سلك طريقاً يطلب فيه علماً سهل الله له طريقاً إلى الجنة وأن الملائكة لتضع أجنحتها رضى لطالب العلم وأن العالم ليستغفر له من في السموات ومن في الأرض حتى الحيتان في الماء وفضل العالم على العابد كفضل القمر ليلة البدر على سائر الكواكب وأن العلماء ورثة الأنبياء وأن الأنبياء عليهم السلام لم يورثوا ديناراً ولا درهماً وإنما ورثوا العلم فمن أخذه أخذ بحظ وافر».',
    'قال النبي ﷺ: «مَن يُرِدِ اللَّهُ به خَيْرًا يُفَقِّهْهُ في الدِّينِ».',
    'قال النبي ﷺ: «خَرَجَ رَسولُ اللهِ صَلَّى اللَّهُ عليه وسلَّمَ وَنَحْنُ في الصُّفَّةِ، فَقالَ: أَيُّكُمْ يُحِبُّ أَنْ يَغْدُوَ كُلَّ يَومٍ إلى بُطْحَانَ، أَوْ إلى العَقِيقِ، فَيَأْتِيَ منه بنَاقَتَيْنِ كَوْمَاوَيْنِ في غيرِ إثْمٍ، وَلَا قَطْعِ رَحِمٍ؟ فَقُلْنَا: يا رَسولَ اللهِ، نُحِبُّ ذلكَ، قالَ: أَفلا يَغْدُو أَحَدُكُمْ إلى المَسْجِدِ فَيَعْلَمُ، أَوْ يَقْرَأُ آيَتَيْنِ مِن كِتَابِ اللهِ عَزَّ وَجَلَّ، خَيْرٌ له مِن نَاقَتَيْنِ، وَثَلَاثٌ خَيْرٌ له مِن ثَلَاثٍ، وَأَرْبَعٌ خَيْرٌ له مِن أَرْبَعٍ، وَمِنْ أَعْدَادِهِنَّ مِنَ الإبِلِ».',
    'قال النبي ﷺ: «خَيْرُكُمْ مَن تَعَلَّمَ القُرْآنَ وعَلَّمَهُ».',
    'قال النبي ﷺ: «إنَّ أفْضَلَكُمْ مَن تَعَلَّمَ القُرْآنَ وعَلَّمَهُ».',
    'قال النبي ﷺ: «وإنَّ العُلَمَاءَ وَرَثَةُ الأَنْبِيَاءِ، وَإِنَّ الأَنْبِيَاءَ لَمْ يُوَرِّثُوا دِينَارًا وَلَا دِرْهَمًا، وَرَّثُوا العِلْمَ، فَمَنْ أَخَذَهُ أَخَذَ بِحَظٍّ وَافِرٍ».'
  ];

  var QURAN_RIZQ = [
    'قال تعالى: ﴿وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ  (56) مَا أُرِيدُ مِنْهُم مِّن رِّزْقٍ وَمَا أُرِيدُ أَن يُطْعِمُونِ (57) إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ (58) ﴾ سورة الذاريات.',
    'قال تعالى: ﴿وَأْمُرْ أَهْلَكَ بِالصَّلَاةِ وَاصْطَبِرْ عَلَيْهَا لَا نَسْأَلُكَ رِزْقًا نَحْنُ نَرْزُقُكَ وَالْعَاقِبَةُ لِلتَّقْوَى﴾ [طه - 132].',
    'قال تعالى: «اقْرَأْ وَرَبُّكَ الْأَكْرَمُ».',
    'قال تعالى: {وَلَوْ أَنَّهُمْ أَقَامُوا التَّوْرَاةَ وَالْإِنْجِيلَ وَمَا أُنْزِلَ إِلَيْهِمْ مِنْ رَبِّهِمْ لَأَكَلُوا مِنْ فَوْقِهِمْ وَمِنْ تَحْتِ أَرْجُلِهِمْ} [المائدة: 66].',
    'قال تعالى: {يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تَتَّقُوا اللَّهَ يَجْعَلْ لَكُمْ فُرْقَانًا وَيُكَفِّرْ عَنْكُمْ سَيِّئَاتِكُمْ وَيَغْفِرْ لَكُمْ وَاللَّهُ ذُو الْفَضْلِ الْعَظِيمِ} [الأنفال: 29].',
    'قال تعالى: ﴿وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا * وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ﴾ [الطلاق: 2-3].',
    'قال تعالى: ﴿يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ﴾ [المجادلة: 11].',
    'قال تعالى: ﴿مَنْ عَمِلَ صَالِحًا مِنْ ذَكَرٍ أَوْ أُنْثَى وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً وَلَنَجْزِيَنَّهُمْ أَجْرَهُمْ بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ﴾ [النحل: 97].'
  ];

  var HADITH_RIZQ = [
    'قال النبي ﷺ: «مَنْ خَرَجَ فِي طَلَبِ الْعِلْمِ فَهُوَ فِي سَبِيلِ اللَّهِ حَتَّى يَرْجِعَ».',
    'في الحديث القدسي قال تعالى: «يَا ابْنَ آدَمَ ‌تَفَرَّغْ ‌لِعِبَادَتِي أَمْلَأْ قَلْبَكَ غِنًى وَأَمْلَأْ يَدَيْكَ رِزْقًا.»',
    'كَانَ أَخَوَانِ عَلَى عَهْدِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فَكَانَ أَحَدُهُمَا يَأْتِي النَّبِيَّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَالْآخَرُ ‌يَحْتَرِفُ، فَشَكَا المُحْتَرِفُ أَخَاهُ إِلَى النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ أي: قال: أنا أعمل، وهذا عندك يا رسول الله، قال: فَقَالَ رسول الله ﷺ: «لَعَلَّكَ تُرْزَقُ بِهِ».'
  ];

  var FULL_TEXT = [
    'مجموعة أدوات',
    'مطوية علمية',
    '📚 🔷 كيف تطلب العلم 🏝🔷',
    '🌿لشيخنا💺/أبي اليمان عدنان بن حسين المصقري🌿',
    '💡للاستفادة من قناة الشيخ اضغط هنا: https://t.me/AbulYamman',
    'تابع قناة كُن للخير داعياً🩵 في واتساب: https://whatsapp.com/channel/0029VasAYqn5kg767DyLX53A',
    'ليطمئن قلبك: https://t.me/KKK9K',
    'احاديث الرسول: https://t.me/TheIslamicProphet',
    'مجموعة فيها بعض كتب أهل العلم: https://t.me/ktb_dmag',
    'بعض قنوات أهل السنة والجماعة الطيبة: https://t.me/addlist/mi2QRk6cGoMzMDJk',
    'بوت قرآن كريم: https://t.me/Qur_anBot',
    'بوت الدعوة السلفية: https://t.me/eilmshareiun777bot',
    '',
    'العلم وفضله وما علاقته بالرزق وهل يسافر لأجله؟',
    '• الآيات في فضل العلم والعلماء:',
    QURAN_VIRTUE.join('\n'),
    '• الأحاديث في فضل العلم والعلماء:',
    HADITH_VIRTUE.join('\n'),
    '• الآيات في أن العلم سبب الرزق:',
    QURAN_RIZQ.join('\n'),
    '• الأحاديث في أن العلم سبب الرزق:',
    HADITH_RIZQ.join('\n'),
    '',
    'نصائح وطرق لطلب العلم:',
    ADVICE.map(function (item, idx) { return AF.toAr(idx + 1) + '- ' + item; }).join('\n')
  ].join('\n');

  window.showDawahView = function () {
    var c = $('dynamicView');
    if (!c) return;

    c.innerHTML =
      '<div class="dw-wrap" id="axDawah">' +
        '<div class="dw-hero">' +
          '<i class="fas fa-compass-drafting" style="font-size:2.1rem;color:#FFE9A6"></i>' +
          '<h2>مجموعة أدوات وطلب العلم</h2>' +
          '<p>مطوية علمية، قنوات وبوتات مفيدة، فضل العلم والرزق، ونصائح لطالب العلم</p>' +
        '</div>' +

        '<div class="dw-matwiya">' +
          '<span class="dw-matwiya-badge"><i class="fas fa-scroll"></i> مطوية علمية</span>' +
          '<div class="dw-matwiya-title">📚 🔷 كيف تطلب العلم 🏝🔷</div>' +
          '<div class="dw-matwiya-sheikh">🌿 لشيخنا 💺 / أبي اليمان عدنان بن حسين المصقري 🌿</div>' +
          '<div class="ax-row" style="justify-content:center">' +
            '<a class="ax-btn primary" href="https://t.me/AbulYamman" target="_blank" rel="noopener noreferrer" style="text-decoration:none">' +
              '<i class="fab fa-telegram"></i> للاستفادة من قناة الشيخ اضغط هنا (@AbulYamman)' +
            '</a>' +
          '</div>' +
        '</div>' +

        '<div class="dw-sec-title"><i class="fas fa-toolbox"></i> قنوات وبوتات مفيدة</div>' +

        '<a class="dw-link-card" href="https://whatsapp.com/channel/0029VasAYqn5kg767DyLX53A" target="_blank" rel="noopener noreferrer">' +
          '<span class="dw-link-ic wa"><i class="fab fa-whatsapp"></i></span>' +
          '<span class="dw-link-info"><b>تابع قناة كُن للخير داعياً🩵 في واتساب</b><small>https://whatsapp.com/channel/0029VasAYqn5kg767DyLX53A</small></span>' +
          '<i class="fas fa-chevron-left" style="color:var(--text-muted)"></i>' +
        '</a>' +

        '<a class="dw-link-card" href="https://t.me/KKK9K" target="_blank" rel="noopener noreferrer">' +
          '<span class="dw-link-ic"><i class="fab fa-telegram"></i></span>' +
          '<span class="dw-link-info"><b>ليطمئن قلبك</b><small>https://t.me/KKK9K</small></span>' +
          '<i class="fas fa-chevron-left" style="color:var(--text-muted)"></i>' +
        '</a>' +

        '<a class="dw-link-card" href="https://t.me/TheIslamicProphet" target="_blank" rel="noopener noreferrer">' +
          '<span class="dw-link-ic"><i class="fab fa-telegram"></i></span>' +
          '<span class="dw-link-info"><b>احاديث الرسول</b><small>https://t.me/TheIslamicProphet</small></span>' +
          '<i class="fas fa-chevron-left" style="color:var(--text-muted)"></i>' +
        '</a>' +

        '<a class="dw-link-card" href="https://t.me/ktb_dmag" target="_blank" rel="noopener noreferrer">' +
          '<span class="dw-link-ic gold"><i class="fas fa-book"></i></span>' +
          '<span class="dw-link-info"><b>مجموعة فيها بعض كتب أهل العلم</b><small>https://t.me/ktb_dmag</small></span>' +
          '<i class="fas fa-chevron-left" style="color:var(--text-muted)"></i>' +
        '</a>' +

        '<a class="dw-link-card" href="https://t.me/addlist/mi2QRk6cGoMzMDJk" target="_blank" rel="noopener noreferrer">' +
          '<span class="dw-link-ic green"><i class="fas fa-layer-group"></i></span>' +
          '<span class="dw-link-info"><b>بعض قنوات أهل السنة والجماعة الطيبة</b><small>https://t.me/addlist/mi2QRk6cGoMzMDJk</small></span>' +
          '<i class="fas fa-chevron-left" style="color:var(--text-muted)"></i>' +
        '</a>' +

        '<a class="dw-link-card" href="https://t.me/Qur_anBot" target="_blank" rel="noopener noreferrer">' +
          '<span class="dw-link-ic"><i class="fas fa-book-quran"></i></span>' +
          '<span class="dw-link-info"><b>بوت قرآن كريم</b><small>@Qur_anBot</small></span>' +
          '<i class="fas fa-chevron-left" style="color:var(--text-muted)"></i>' +
        '</a>' +

        '<a class="dw-link-card" href="https://t.me/eilmshareiun777bot" target="_blank" rel="noopener noreferrer">' +
          '<span class="dw-link-ic"><i class="fas fa-robot"></i></span>' +
          '<span class="dw-link-info"><b>بوت الدعوة السلفية</b><small>@eilmshareiun777bot</small></span>' +
          '<i class="fas fa-chevron-left" style="color:var(--text-muted)"></i>' +
        '</a>' +

        '<div class="dw-sec-title"><i class="fas fa-book-open-reader"></i> العلم وفضله وما علاقته بالرزق وهل يسافر لأجله؟</div>' +
        '<div class="dw-advice-card">' +
          '<div class="dw-subhead">• الآيات في فضل العلم والعلماء:</div>' +
          QURAN_VIRTUE.map(function (txt, idx) {
            return '<div class="dw-adv-item"><span class="dw-adv-num">' + AF.toAr(idx + 1) + '</span><span style="flex:1">' + esc(txt) + '</span></div>';
          }).join('') +
          '<div class="dw-subhead">• الأحاديث في فضل العلم والعلماء:</div>' +
          HADITH_VIRTUE.map(function (txt, idx) {
            return '<div class="dw-adv-item"><span class="dw-adv-num">' + AF.toAr(idx + 1) + '</span><span style="flex:1">' + esc(txt) + '</span></div>';
          }).join('') +
          '<div class="dw-subhead">• الآيات في أن العلم سبب الرزق:</div>' +
          QURAN_RIZQ.map(function (txt, idx) {
            return '<div class="dw-adv-item"><span class="dw-adv-num">' + AF.toAr(idx + 1) + '</span><span style="flex:1">' + esc(txt) + '</span></div>';
          }).join('') +
          '<div class="dw-subhead">• الأحاديث في أن العلم سبب الرزق:</div>' +
          HADITH_RIZQ.map(function (txt, idx) {
            return '<div class="dw-adv-item"><span class="dw-adv-num">' + AF.toAr(idx + 1) + '</span><span style="flex:1">' + esc(txt) + '</span></div>';
          }).join('') +
        '</div>' +

        '<div class="dw-sec-title"><i class="fas fa-lightbulb"></i> نصائح وطرق لطلب العلم</div>' +
        '<div class="dw-advice-card">' +
          ADVICE.map(function (txt, idx) {
            return '<div class="dw-adv-item">' +
              '<span class="dw-adv-num">' + AF.toAr(idx + 1) + '</span>' +
              '<span style="flex:1;white-space:pre-line">' + esc(txt) + '</span>' +
            '</div>';
          }).join('') +
        '</div>' +

        '<div class="ax-row" style="justify-content:center;margin-top:16px">' +
          '<button type="button" class="ax-btn primary" onclick="AlFath.copy(decodeURIComponent(\'' + encodeURIComponent(FULL_TEXT) + '\'),\'تم نسخ المحتوى بالكامل ✅\')"><i class="fas fa-copy"></i> نسخ المحتوى كاملاً</button>' +
          '<button type="button" class="ax-btn" onclick="AlFath.share(decodeURIComponent(\'' + encodeURIComponent(FULL_TEXT) + '\'))"><i class="fas fa-share-nodes"></i> مشاركة</button>' +
        '</div>' +
      '</div>';
  };
})(window.AlFath);
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-mframe-set]') : null;
    if (!b) return;
    var fid = b.getAttribute('data-mframe-set');
    if (typeof window.setMushafFrame === 'function') {
      window.setMushafFrame(fid);
    } else {
      try { localStorage.setItem('alfath.mushaf.frame', fid); } catch (er) {}
      var mp = document.getElementById('mqPage');
      if (mp) mp.setAttribute('data-mframe', fid);
      document.querySelectorAll('[data-mframe-set]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-mframe-set') === fid));
      });
    }
  });


/* ---------------------------------------------------------------------
   10) بطاقة الآية: صورة للمشاركة أو الحفظ في الجهاز
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var FONT = 'Amiri, "Noto Naskh Arabic", serif';

  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (cur && ctx.measureText(t).width > maxW) { lines.push(cur); cur = w; }
      else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function draw(text, ref) {
    var W = 1080, H = 1350, c = document.createElement('canvas');
    c.width = W; c.height = H;
    var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0f2a22'); g.addColorStop(1, '#1c3d31');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#D4AF37'; x.lineWidth = 6; x.strokeRect(40, 40, W - 80, H - 80);
    x.lineWidth = 2; x.strokeRect(62, 62, W - 124, H - 124);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#D4AF37'; x.font = '600 46px ' + FONT;
    x.fillText(ref || 'القرآن الكريم', W / 2, 170);

    var size = 84, lines = [], lh = 0;
    for (; size >= 46; size -= 4) {
      x.font = '700 ' + size + 'px ' + FONT;
      lines = wrap(x, text, W - 260);
      lh = size * 1.9;
      if (lines.length * lh <= H - 440) break;
    }
    var y = H / 2 - (lines.length * lh) / 2 + lh / 2;
    x.fillStyle = '#F5F1E6';
    lines.forEach(function (ln) { x.fillText(ln, W / 2, y); y += lh; });

    x.fillStyle = '#D4AF37'; x.font = '500 40px ' + FONT;
    x.fillText('منصة الفتح', W / 2, H - 130);
    return c;
  }

  function makeBlob(text, ref) {
    var go = function () {
      return new Promise(function (res) { draw(text, ref).toBlob(res, 'image/png'); });
    };
    if (document.fonts && document.fonts.load) {
      return Promise.all([document.fonts.load('700 84px Amiri'), document.fonts.load('600 46px Amiri')])
        .catch(function () {}).then(go);
    }
    return go();
  }

  AF.ayahCard = function (text, ref) {
    if (!text) { if (window.toast) toast('تعذر إنشاء البطاقة'); return; }
    var old = document.querySelector('.modal-overlay.ax-card-share'); if (old) old.remove();
    var m = document.createElement('div');
    m.className = 'modal-overlay ax-card-share';
    m.style.zIndex = '10010';
    m.innerHTML = '<div class="modal-content" style="max-width:420px">' +
      '<div class="modal-header"><h3>🖼️ بطاقة الآية</h3><div class="btn-icon" data-close><i class="fas fa-times"></i></div></div>' +
      '<div class="modal-body" style="text-align:center">' +
        '<img id="axCardImg" alt="بطاقة الآية" style="width:100%;border-radius:14px;display:block;min-height:160px;background:var(--surface-2,#eee)">' +
      '</div>' +
      '<div class="modal-footer" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">' +
        '<button class="cat-btn" data-cs="save"><i class="fas fa-download"></i> حفظ الصورة</button>' +
        '<button class="cat-btn" data-cs="share"><i class="fas fa-share-nodes"></i> مشاركة</button>' +
      '</div></div>';
    document.body.appendChild(m);

    var blob = null, url = null;
    function close() { if (url) URL.revokeObjectURL(url); m.remove(); }
    m.addEventListener('click', function (e) {
      if (e.target === m || e.target.closest('[data-close]')) return close();
      var b = e.target.closest('[data-cs]'); if (!b || !blob) return;
      var fname = 'alfath-ayah.png';
      var file = new File([blob], fname, { type: 'image/png' });
      if (b.getAttribute('data-cs') === 'save') {
        var a = document.createElement('a'); a.href = url; a.download = fname;
        document.body.appendChild(a); a.click(); a.remove();
        if (window.toast) toast('✅ تم حفظ الصورة');
      } else {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: ref || 'منصة الفتح' }).catch(function () {});
        } else {
          var a2 = document.createElement('a'); a2.href = url; a2.download = fname;
          document.body.appendChild(a2); a2.click(); a2.remove();
          if (window.toast) toast('📥 تم تنزيل الصورة لمشاركتها');
        }
      }
    });

    makeBlob(text, ref).then(function (bl) {
      blob = bl; url = URL.createObjectURL(bl);
      var img = document.getElementById('axCardImg'); if (img) img.src = url;
    });
  };
})(window.AlFath);


/* ---------------------------------------------------------------------
   11) الآية العشوائية في الواجهة، فتح المصحف، ومشاركة آية
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var $ = AF.$, esc = AF.esc;

  function clean(t) { return String(t || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function surahName(n) { return (typeof SURAHS_FULL !== 'undefined' && SURAHS_FULL[n - 1] && SURAHS_FULL[n - 1].name) || ('سورة ' + n); }

  /* فهرس الآيات (يُبنى مرة واحدة من المصحف المحلي) */
  var index = null, indexing = null;
  function buildIndex() {
    if (index) return Promise.resolve(index);
    if (indexing) return indexing;
    indexing = getLocalQuran().then(function (data) {
      var out = [];
      data.forEach(function (s, si) {
        var sn = s.number || (si + 1);
        (s.ayahs || []).forEach(function (a) {
          var text = String(a.text || '').trim();
          if (!text) return;
          out.push({ s: sn, a: a.numberInSurah, text: text, norm: clean(text) });
        });
      });
      index = out; return out;
    });
    return indexing;
  }

  /* آية عشوائية في الواجهة الرئيسية (تتغير مع كل فتح للصفحة) */
  function heroAyah() {
    var el = $('heroAyah'); if (!el) return;
    buildIndex().then(function (list) {
      var pick = null;
      for (var i = 0; i < 400 && !pick; i++) {
        var c = list[Math.floor(Math.random() * list.length)];
        if (c.text.length <= 34) pick = c;
      }
      if (pick && $('heroAyah')) $('heroAyah').textContent = '﴿ ' + pick.text + ' ﴾';
    }).catch(function () {});
  }

  /* فتح المصحف (قراءة قرآن) من الواجهة */
  window.openMushafFromHero = function () {
    window.currentMode = 'read';
    try { currentMode = 'read'; } catch (e) {}
    if (window.showSection) window.showSection('quran', 'المصحف الشريف', 'قراءة واستماع', 'fa-book-quran');
  };

  /* نافذة مشاركة آية: يكتب المستخدم الآية أو جزءاً منها، ويطلع له الموقع السورة والرقم */
  function surahOptions() {
    var list = (typeof SURAHS_FULL !== 'undefined' && SURAHS_FULL) ? SURAHS_FULL : [];
    return list.map(function (x, i) { return '<option value="' + (i + 1) + '">' + (i + 1) + '. ' + esc(x.name) + '</option>'; }).join('');
  }

  function renderHits(m, hits, emptyMsg) {
    var res = m.querySelector('#axAsRes');
    if (!hits.length) { res.innerHTML = '<div class="ax-muted" style="text-align:center;padding:14px">' + esc(emptyMsg || 'لم أجد آية بهذا النص') + '</div>'; return; }
    res.innerHTML = hits.map(function (h) {
      return '<div class="ax-card" data-as="' + h.s + ':' + h.a + '" style="cursor:pointer;margin-bottom:10px">' +
        '<div class="ax-tag" style="margin-bottom:6px">سورة ' + esc(surahName(h.s)) + ' · الآية ' + AF.toAr(h.a) + '</div>' +
        '<div style="font-family:Amiri,serif;font-size:1.1rem;line-height:1.9">﴿ ' + esc(h.text) + ' ﴾</div>' +
        '<div style="margin-top:8px;font-size:.8rem;color:var(--primary,#D4AF37)"><i class="fas fa-share-nodes"></i> اضغط لإنشاء بطاقة الصورة</div></div>';
    }).join('');
  }

  function openShare() {
    var old = document.querySelector('.modal-overlay.ax-ayshare'); if (old) old.remove();
    var m = document.createElement('div');
    m.className = 'modal-overlay ax-ayshare';
    m.style.cssText = 'position:fixed;left:0;right:0;top:0;height:100vh;z-index:10000;display:flex;align-items:flex-start;justify-content:center;padding:10px;box-sizing:border-box;background:rgba(0,0,0,.55)';
    m.innerHTML = '<div class="ax-as-sheet" style="width:100%;max-width:460px;margin-top:3vh;max-height:calc(100% - 3vh - 8px);display:flex;flex-direction:column;background:var(--surface,#111827);color:var(--text,#e2e8f0);border:1px solid var(--border,rgba(255,255,255,.12));border-radius:20px;overflow:hidden;box-sizing:border-box">' +
      '<div style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--border,rgba(255,255,255,.12))">' +
        '<b style="font-size:1.05rem;flex:1">🕊️ مشاركة آية</b>' +
        '<button type="button" data-close aria-label="إغلاق" style="border:1px solid var(--border,rgba(255,255,255,.14));background:transparent;color:inherit;border-radius:12px;width:38px;height:38px;cursor:pointer"><i class="fas fa-times"></i></button>' +
      '</div>' +
      '<div style="padding:12px 14px 0">' +
        '<input id="axAsQ" type="search" placeholder="اكتب الآية أو جزءاً منها، أو مثال 2:255" autocomplete="off" style="display:block;width:100%;box-sizing:border-box;padding:11px 14px;font-size:16px;border-radius:14px;border:1px solid var(--primary,#D4AF37);background:var(--surface-2,#1e293b);color:inherit;font-family:inherit;outline:none">' +
        '<div id="axAsTools">' +
        '<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700;color:var(--primary,#D4AF37)">أو اختر السورة والآية</summary>' +
          '<div style="display:flex;gap:8px;margin-top:10px;align-items:stretch">' +
            '<select id="axAsS" style="flex:2;min-width:0;padding:10px;border-radius:12px;border:1px solid var(--border,rgba(255,255,255,.14));background:var(--surface-2,#1e293b);color:inherit;font-family:inherit">' + surahOptions() + '</select>' +
            '<input id="axAsA" type="number" min="1" value="1" placeholder="الآية" inputmode="numeric" style="flex:1;min-width:0;padding:10px;border-radius:12px;border:1px solid var(--border,rgba(255,255,255,.14));background:var(--surface-2,#1e293b);color:inherit;font-family:inherit">' +
            '<button type="button" id="axAsPick" style="padding:0 14px;border-radius:12px;border:0;background:var(--primary,#D4AF37);color:#000;font-weight:700;cursor:pointer;font-family:inherit">اعرض</button>' +
          '</div>' +
        '</details>' +
        '<div class="ax-muted" style="margin-top:10px;font-size:.84rem;line-height:1.9;text-align:center">' +
          'شارك آية من القرآن كبطاقة صورة جميلة تحفظها على جهازك أو تشاركها.<br>' +
          'اكتب كلمات من الآية أو رقمها مثل <b>2:255</b>، أو اختر السورة والآية، ثم اضغط الآية لإنشاء بطاقتها.' +
        '</div>' +
        '</div>' +
      '</div>' +
      '<div id="axAsRes" style="flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 16px"><div class="ax-muted" style="text-align:center;padding:14px">اكتب كلمتين من الآية للبحث، أو اختر السورة والآية</div></div>' +
      '</div>';
    document.body.appendChild(m);
    var input = m.querySelector('#axAsQ');

    /* ارتفاع النافذة يساوي المساحة الظاهرة فوق لوحة المفاتيح */
    function fit() {
      var vv = window.visualViewport;
      m.style.height = (vv ? vv.height : window.innerHeight) + 'px';
      m.style.top = (vv ? vv.offsetTop : 0) + 'px';
    }
    fit();
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', fit);
      window.visualViewport.addEventListener('scroll', fit);
    }
    var cleanup = function () {
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', fit);
        window.visualViewport.removeEventListener('scroll', fit);
      }
      m.remove();
    };

    setTimeout(function () { input.focus(); }, 50);
    m.addEventListener('click', function (e) {
      if (e.target === m || e.target.closest('[data-close]')) { cleanup(); return; }
      if (e.target.closest('#axAsPick')) {
        var sn = +m.querySelector('#axAsS').value;
        var an = +m.querySelector('#axAsA').value;
        buildIndex().then(function (list) {
          var hits = list.filter(function (x) { return x.s === sn && x.a === an; });
          renderHits(m, hits, 'هذه الآية غير موجودة، تأكد من رقمها');
        });
        return;
      }
      var r = e.target.closest('[data-as]'); if (!r) return;
      var parts = r.getAttribute('data-as').split(':');
      buildIndex().then(function (list) {
        var hit = list.filter(function (x) { return x.s === +parts[0] && x.a === +parts[1]; })[0];
        if (!hit) return;
        AF.ayahCard(hit.text, 'سورة ' + surahName(hit.s) + ' · الآية ' + AF.toAr(hit.a));
      });
    });
    var t = null;
    input.addEventListener('input', function () {
      var tools = m.querySelector('#axAsTools');
      if (tools) tools.style.display = input.value.trim() ? 'none' : '';
      clearTimeout(t);
      t = setTimeout(function () { runSearch(m, input.value); }, 180);
    });
  }

  function runSearch(m, raw) {
    var q = (raw || '').trim();
    if (q.length < 2) { renderHits(m, [], 'اكتب كلمتين من الآية للبحث'); m.querySelector('#axAsRes').innerHTML = '<div class="ax-muted" style="text-align:center;padding:14px">اكتب كلمتين من الآية للبحث، أو اختر السورة والآية</div>'; return; }
    buildIndex().then(function (list) {
      var ref = q.match(/^(\d{1,3})\s*[:：]\s*(\d{1,3})$/);
      var hits = [];
      if (ref) {
        hits = list.filter(function (x) { return x.s === +ref[1] && x.a === +ref[2]; });
      } else {
        var nq = clean(q);
        for (var i = 0; i < list.length && hits.length < 30; i++) {
          if (list[i].norm.indexOf(nq) !== -1) hits.push(list[i]);
        }
      }
      renderHits(m, hits);
    });
  }

  window.openAyahShare = openShare;

  // الآية في بطاقة «أرح قلبك» ثابتة كما في الصفحة (ألا بذكر الله تطمئن القلوب)
  function boot() { }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.AlFath);

/* إحصائيات: الزيارة تُحتسب فقط بعد تأكيد نجاح الخادم، مع إعادة المحاولة */
(function () {
  var ENDPOINT = '/api/track';
  var vid = '';
  try {
    vid = localStorage.getItem('alfath.vid') || '';
    if (!/^[a-z0-9]{8,64}$/i.test(vid)) {
      var raw = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Math.random().toString(36).slice(2) + Date.now().toString(36));
      vid = raw.replace(/-/g, '');
      localStorage.setItem('alfath.vid', vid);
    }
  } catch (e) { vid = ''; }

  function sleep(ms) { return new Promise(function (res) { setTimeout(res, ms); }); }

  /* يرجع true فقط إذا أكّد الخادم نجاح التسجيل */
  function send(type, retries) {
    return fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: type, vid: vid }),
      keepalive: true
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || d.ok !== true) throw new Error('server rejected');
      return true;
    }).catch(function (err) {
      if (retries > 0) return sleep(2000).then(function () { return send(type, retries - 1); });
      console.warn('[tracking] ' + type + ' failed:', err && err.message);
      return false;
    });
  }

  var visitPending = false;
  function trackVisit() {
    if (visitPending) return;
    try { if (sessionStorage.getItem('alfath.visit') === 'ok') return; } catch (e) {}
    visitPending = true;
    send('visit', 2).then(function (ok) {
      visitPending = false;
      if (ok) { try { sessionStorage.setItem('alfath.visit', 'ok'); } catch (e) {} }
    });
  }

  window.addEventListener('appinstalled', function () { send('install', 2); });
  if (document.readyState === 'complete') trackVisit();
  else window.addEventListener('load', trackVisit);
})();


/* ---------------------------------------------------------------------
   12) الإذاعات والقنوات: أقسام حسب النوع، وقنوات الفيديو، وإذاعات داخل
   قسم الحديث والأذكار أيضاً.
   --------------------------------------------------------------------- */
(function (AF) {
  'use strict';
  var esc = AF.esc;
  var QURANGO = 'https://backup.qurango.net/radio/';

  var RAW_RADIOS = [["إبراهيم الأخضر", "ibrahim_alakdar"], ["شيخ أبو بكر الشاطري", "shaik_abu_bakr_al_shatri"], ["أحمد العجمي", "ahmad_alajmy"], ["أحمد الحواشي", "ahmad_alhawashi"], ["أحمد صابر", "ahmad_saber"], ["أحمد نعينع", "ahmad_nauina"], ["أكرم العلاقمي", "akram_alalaqmi"], ["إدريس أبكر", "idrees_abkr"], ["الزين محمد أحمد", "alzain_mohammad_ahmad"], ["القارئ ياسين", "alqaria_yassen"], ["العيون الكوشي", "aloyoon_alkoshi"], ["توفيق الصايغ", "tawfeeq_assayegh"], ["جمال شاكر عبدالله", "jamal_shaker_abdullah"], ["خالد القحطاني", "khaled_alqahtani"], ["خالد عبدالكافي", "khalid_abdulkafi"], ["خليفة الطنيجي", "khalifa_altunaiji"], ["سعد الغامدي", "saad_alghamdi"], ["سعود الشريم", "saud_alshuraim"], ["سهل ياسين", "sahl_yassin"], ["زكي داغستاني", "zaki_daghistani"], ["سيد رمضان", "sayeed_ramadan"], ["شيرزاد عبدالرحمن طاهر", "shirazad_taher"], ["صابر عبدالحكم", "saber_abdulhakm"], ["صلاح البدير", "salah_albudair"], ["صلاح الهاشم", "salah_alhashim"], ["صلاح بو خاطر", "slaah_bukhatir"], ["عادل ريان", "adel_ryyan"], ["عبدالبارئ الثبيتي", "abdelbari_altoubayti"], ["عبدالبارئ محمد", "abdulbari_mohammad"], ["عبدالباسط عبدالصمد - مجوّدة", "abdulbasit_abdulsamad_mojawwad"], ["عبدالباسط عبدالصمد - ورش", "abdulbasit_abdulsamad_warsh"], ["عبدالباسط عبدالصمد", "abdulbasit_abdulsamad"], ["عبدالرحمن السديس", "abdulrahman_alsudaes"], ["عبدالعزيز الأحمد", "abdul_aziz_alahmad"], ["عبدالله المطرود", "abdullah_almattrod"], ["عبدالله بصفر", "abdullah_basfer"], ["عبدالله خياط", "abdullah_khayyat"], ["عبدالله عواد الجهني", "abdullah_aljohany"], ["عبدالرشيد صوفي - خلف", "abdulrasheed_soufi_khalaf"], ["عبدالرشيد صوفي - عاصي", "abdulrasheed_soufi_assosi"], ["عبدالمحسن الحارثي", "abdulmohsin_alharthy"], ["عبدالمحسن القاسم", "abdulmohsen_alqasim"], ["عبدالمحسن العبيكان", "abdulmohsin_alobaikan"], ["عبدالهادي أحمد كناكري", "abdulhadi_kanakeri"], ["عبدالودود حنيف", "abdulwadood_haneef"], ["علي بن عبدالرحمن الحذيفي", "ali_alhuthaifi"], ["علي الحذيفي - قالون", "ali_alhuthaifi_qalon"], ["علي جابر", "ali_jaber"], ["علي حجاج السويسي", "ali_hajjaj_alsouasi"], ["عماد زهير حافظ", "emad_hafez"], ["عمر القزابري", "omar_alqazabri"], ["فارس عباد", "fares_abbad"], ["ناصر القطامي", "nasser_alqatami"], ["نبيل الرفاعي", "nabil_al_rifay"], ["نعمة الحسان", "neamah_alhassan"], ["هاني الرفاعي", "hani_arrifai"], ["وليد النائحي", "waleed_alnaehi"], ["ياسر الدوسري", "yasser_aldosari"], ["ياسر القرشي", "yasser_alqurashi"], ["ياسر المزروعي", "yasser_almazroyee"], ["يحيى حوا", "yahya_hawwa"], ["يوسف الشويعي", "yousef_alshoaey"], ["ماهر المعيقلي", "maher"], ["محمد الطبلاوي", "mohammad_altablaway"], ["محمد اللحيدان", "mohammed_allohaidan"], ["محمد أيوب", "mohammed_ayyub"], ["محمد صالح عالم شاه", "mohammad_saleh_alim_shah"], ["محمد جبريل", "mohammed_jibreel"], ["محمد صديق المنشاوي", "mohammed_siddiq_alminshawi"], ["محمد صديق المنشاوي - مجوّدة", "mohammed_siddiq_alminshawi_mojawwad"], ["محمد عبدالكريم", "mohammad_abdullkarem"], ["محمد عبدالحكيم سعيد العبدالله - البيزي", "mohammad_alabdullah_albizi"], ["محمد عبدالحكيم سعيد العبدالله - الدوري", "mohammad_alabdullah_aldorai"], ["محمود خليل الحصري", "mahmoud_khalil_alhussary"], ["محمود خليل الحصري - مجوّدة", "mahmoud_khalil_alhussary_mojawwad"], ["محمود خليل الحصري - ورش", "mahmoud_khalil_alhussary_warsh"], ["محمود علي البنا", "mahmoud_ali__albanna"], ["محمود علي البنا - مجوّدة", "mahmoud_ali__albanna_mojawwad"], ["مشاري العفاسي", "mishary_alafasi"], ["مصطفى إسماعيل", "mustafa_ismail"], ["مصطفى اللاهوني", "mustafa_allahoni"], ["مصطفى رعد العزاوي", "mustafa_raad_alazawy"], ["مفتاح السلطني - الدوري عن أبي عمرو", "muftah_alsaltany_aldori_an_abi_amr"], ["ماهر شخاشيرو", "maher_shakhashero"], ["محمود الشيمي", "mahmood_alsheimy"], ["خالد المهنا", "khalid_almohana"], ["عادل الكلباني", "adel_alkhalbany"], ["موسى بلال", "mousa_bilal"], ["حاتم فريد الواعر", "hatem_fareed_alwaer"], ["محمود الرفاعي", "mahmood_al_rifai"], ["ابراهيم الدوسري", "ibrahim_aldosari"], ["مفتاح السلطني - الدوري", "muftah_alsaltany_aldorai"], ["جمعان العصيمي", "jamaan_alosaimi"], ["مفتاح السلطني", "muftah_alsaltany"], ["يوسف بن نوح أحمد", "yousef_bin_noah_ahmad"], ["مفتاح السلطني - ابن ذكوان", "muftah_alsaltany_ibn_thakwan_an_ibn_amr"], ["معيض الحارثي", "moeedh_alharthi"], ["محمد رشاد الشريف", "mohammad_rashad_alshareef"], ["أحمد خضر الطرابلسي", "ahmad_khader_altarabulsi"], ["أحمد الطرابلسي", "ahmed_altrabulsi"], ["عبدالله الكندري", "abdullah_alkandari"], ["أحمد عامر", "ahmed_amer"], ["محمد عثمان خان", "mohammed_osman_khan"], ["الدوكالي محمد العالم", "addokali_mohammad_alalim"], ["محمد عبدالكريم - الأصبحاني", "mohammad_abdullkarem_alasbahani"], ["الفاتح محمد الزبير", "alfateh_alzubair"], ["طارق عبدالغني دعوب", "tareq_abdulgani_daawob"], ["العامة - متنوعة لمختلف القراء", "mix"], ["تلاوات خاشعة", "salma"], ["تكبيرات العيد", "eid"], ["عبدالرحمن الماجد", "abdulrahman_almajed"], ["الفتاوى العامة", "fatwa"], ["الرقية الشرعية", "roqiah"], ["سورة البقرة - لعدد من القراء", "albaqarah"], ["تفسير القران الكريم", "tafseer"], ["خالد الجليل", "khalid_aljileel"], ["ناصر الماجد", "nasser_almajed"], ["هيثم الجدعاني", "hitham_aljadani"], ["أحمد خليل شاهين", "ahmad_shaheen"], ["عبدالله الموسى", "abdullah_almousa"], ["عبدالله الخلف", "abdullah_alkhalaf"], ["تراتيل قصيرة متميزة", "tarateel"], ["ماجد الزامل", "majed_alzamel"], ["بندر بليلة", "bandar_balilah"], ["ناصر العصفور", "nasser_alosfor"], ["محمد أيوب - قراءة مميزة", "ayyoub2"], ["أحمد ديابان", "ahmad_deban"], ["أذاعة محمد أبوسنينة", "sneineh"], ["محمد الأمين قنيوة", "qeniwa"], ["عبدالرحمن الشحات", "a_alshahhat"], ["عبدالعزيز سحيم", "a_sheim"], ["آيات السكينة", "sakeenah"], ["صور من حياة الصحابة والتابعين رضوان الله عليهم", "sahabah"], ["المختصر في تفسير القرآن الكريم", "mukhtasartafsir"], ["أذكار الصباح", "athkar_sabah"], ["أذكار المساء", "athkar_masa"], ["في ظلال السيرة النبوية - 400 حلقة", "fi_zilal_alsiyra"], ["المختصر في السيرة النبوية", "almukhtasar_fi_alsiyra"], ["كتاب الاختيارات الفقهية في مسائل العبادات والمعاملات", "alaikhtiarat_alfiqhayh_bin_baz"], ["تفسير القران الكريم - الخلاصة من تفسير الطبري", "tabri"], ["صالح الهبدان", "saleh_alhabdan"], ["ترجمة معاني القرآن باللغة الأوردية - عبدالباسط عبدالصمد", "translation_quran_urdu_basit"], ["ترجمة معاني القرآن باللغة الإسبانية", "translation_quran_spanish_afs"], ["ترجمة معاني القرآن باللغة الألبانية", "translation_quran_albanian"], ["ترجمة معاني القرآن باللغة الألمانية", "translation_quran_german"], ["ترجمة معاني القرآن باللغة الأمازيغية", "translation_quran_tamazight"], ["ترجمة معاني القرآن باللغة الأوردية - شُرَيم", "translation_quran_urdu_sds_shur"], ["ترجمة معاني القرآن باللغة الأوردية - المنشاوي", "translation_quran_urdu_minsh"], ["ترجمة معاني القرآن باللغة الإنجليزية - عبدالباسط", "translation_quran_english_basit"], ["ترجمة معاني القرآن باللغة الإنجليزية - بصفر", "translation_quran_english_bsfr"], ["ترجمة معاني القرآن باللغة الإنجليزية - والك", "translation_quran_english_walk_basit"], ["ترجمة معاني القرآن باللغة البرتغالية", "translation_quran_portuguese"], ["ترجمة معاني القرآن باللغة البوسنية", "translation_quran_bosnia"], ["ترجمة معاني القرآن باللغة التركية", "translation_quran_turkish"], ["ترجمة معاني القرآن باللغة الروسية", "translation_quran_Russia"], ["ترجمة معاني القرآن باللغة الصينية", "translation_quran_chinese"], ["ترجمة معاني القرآن باللغة الفارسية", "translation_quran_farsi"], ["ترجمة معاني القرآن باللغة الفرنسية", "translation_quran_french"], ["ترجمة معاني القرآن باللغة الكردية", "translation_quran_kurdish"], ["ترجمة معاني القرآن باللغة الكورية", "translation_quran_Korean"], ["ترجمة معاني القرآن باللغة المجرية", "translation_quran_hungarian"], ["ترجمة معاني القرآن باللغة اليونانية", "translation_quran_greek"], ["ترجمة معاني القرآن باللغة الهوسا", "Translation_Quran_Hausa"], ["سورة الملك", "Surah_Al-Mulk"], ["فضل شهر رمضان", "ramadan"], ["صحيح مسلم", "saheh-muslim"], ["صحيح البخاري", "saheh-bokharee"], ["قصص الأنبياء", "alanbiya"], ["رياض الصالحين", "riyad"], ["عبدالله البعيجان", "buajan"], ["أحمد طالب بن حميد", "a_binhameed"], ["تفسير غريب القرآن", "gareeb-quran"], ["بدر التركي", "bader"], ["هزاع البلوشي", "hazza"], ["الشمائل المحمدية", "shmaeel"], ["نورين محمد صديق", "nourin_siddig"], ["إذاعة القرآن الكريم - السعودية", "https://stream.radiojar.com/0tpy1h0kxtzuv"]];  // اسم، ومعرف البث في backup.qurango.net

  /* إذاعات أُضيفت من المصادر الجديدة (بث صوتي مباشر) */
  var EXTRA_RADIOS = [
    { name: 'فتاوى الشيخ محمد بن صالح العثيمين', url: 'https://serverkw.quran-uni.com:8254/;stream.mp3', cat: 'fatwa' },
    { name: 'فتاوى ابن عثيمين', url: 'https://serverkw.quran-uni.com:8254/;', cat: 'fatwa' },
    { name: 'الشيخ شايع التميمي', url: 'https://serverkw.quran-uni.com:8264/;stream.mp3', cat: 'fatwa' },
    { name: 'تفسير الشعراوي', url: 'https://serverkw.quran-uni.com:8202/;', cat: 'tafsir' },
    { name: 'رياض الصالحين (إذاعة مباشرة)', url: 'https://serverkw.quran-uni.com:8308/;', cat: 'hadith' },
    { name: 'الأدب المفرد', url: 'https://serverkw.quran-uni.com:8366/;', cat: 'hadith' },
    { name: 'مسند الإمام أحمد', url: 'https://serverkw.quran-uni.com:8348/;', cat: 'hadith' },
    { name: 'سنن أبي داود', url: 'https://serverkw.quran-uni.com:8310/;', cat: 'hadith' },
    { name: 'الرقية الشرعية (إذاعة مباشرة)', url: 'https://serverkw.quran-uni.com:8028/;stream.mp3', cat: 'azkar' },
    { name: 'المصحف المعلم للمنشاوي', url: 'https://serverkw.quran-uni.com:8242/;stream.mp3', cat: 'quran' },
    { name: 'القرآن بترجمة معانيه للأورومية', url: 'https://serverkw.quran-uni.com:8034/;stream.mp3', cat: 'translation' }
  ];

  /* قنوات الفيديو (بث HLS) */
  var TV_CHANNELS = [
    { name: 'قناة القرآن الكريم', url: 'https://win.holol.com/live/quran/playlist.m3u8' },
    { name: 'قناة السنة النبوية', url: 'https://win.holol.com/live/sunnah/playlist.m3u8' },
    { name: 'قناة القرآن الكريم (بديل)', url: 'https://www.elahmad.com/tv/m3u8/online_live_14_tv.m3u8?id=qoran_tv&t=11111111' },
    { name: 'قناة السنة النبوية (بديل)', url: 'https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8' }
  ];

  var CATS = [
    ['quran', 'القرآن'], ['azkar', 'الأذكار والرقية'], ['hadith', 'الحديث'], ['fatwa', 'الفتاوى'],
    ['tafsir', 'التفسير'], ['lessons', 'الدروس والسيرة'], ['translation', 'ترجمة المعاني'], ['tv', 'القنوات']
  ];

  function classify(n) {
    if (/ترجمة/.test(n)) return 'translation';
    if (/تفسير|الخلاصة/.test(n)) return 'tafsir';
    if (/فتاوى|الفتاوى|الاختيارات/.test(n)) return 'fatwa';
    if (/أذكار|الرقية|تكبيرات/.test(n)) return 'azkar';
    if (/صحيح|رياض الصالحين|الأدب المفرد|مسند|سنن|الشمائل/.test(n)) return 'hadith';
    if (/السيرة|قصص|صور من حياة|ظلال|فضل شهر/.test(n)) return 'lessons';
    return 'quran';
  }

  /* القائمة الموحدة (بدون تكرار الرابط) */
  var ALL = [], seen = {};
  function push(r) {
    if (!r.url || seen[r.url]) return;
    seen[r.url] = 1; ALL.push(r);
  }
  (window.RADIOS_DATA || []).forEach(function (r) {
    push({ name: r.name, url: r.url, desc: '', cat: classify(r.name), kind: 'audio' });
  });
  RAW_RADIOS.forEach(function (p) {
    var url = p[1].indexOf('http') === 0 ? p[1] : QURANGO + p[1];
    push({ name: p[0], url: url, desc: '', cat: classify(p[0]), kind: 'audio' });
  });
  EXTRA_RADIOS.forEach(function (r) { push({ name: r.name, url: r.url, desc: '', cat: r.cat, kind: 'audio' }); });
  TV_CHANNELS.forEach(function (r) { push({ name: r.name, url: r.url, desc: 'بث مباشر', cat: 'tv', kind: 'tv' }); });
  window.AF_RADIOS = ALL;

  function norm(t) { return String(t || '').toLowerCase().replace(/\s+/g, ' ').trim(); }

  function card(r, i) {
    var icon = r.kind === 'tv' ? 'fa-tv' : 'fa-broadcast-tower';
    return '<div class="radio-card" data-ri="' + i + '">' +
      '<div class="radio-icon"><i class="fas ' + icon + '"></i></div>' +
      '<div class="radio-info"><div class="radio-name">' + esc(r.name) + '</div>' +
      '<div class="radio-desc">' + esc(r.desc || (r.kind === 'tv' ? 'بث مباشر' : 'بث مباشر للصوت')) + '</div></div>' +
      '<div><i class="fas fa-play"></i></div></div>';
  }

  var tab = 'quran';
  function render() {
    var c = document.getElementById('dynamicView');
    if (!c) return;
    var tabs = CATS.map(function (t) {
      var on = tab === t[0];
      return '<button type="button" class="rad-tab' + (on ? ' on' : '') + '" data-rt="' + t[0] + '" aria-pressed="' + on + '">' + esc(t[1]) + '</button>';
    }).join('');
    var list = ALL.map(function (r, i) { return { r: r, i: i }; }).filter(function (x) { return x.r.cat === tab; });
    c.innerHTML =
      '<div style="margin:0 24px 12px">' +
        '<div class="rad-tabs">' + tabs + '</div>' +
        '<input type="search" id="axRadioSearch" placeholder="ابحث عن إذاعة..." aria-label="ابحث عن إذاعة" style="display:block;width:100%;box-sizing:border-box;margin-top:10px;padding:10px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface-2,var(--surface));color:var(--text);font-family:inherit;font-size:.92rem;outline:none">' +
      '</div>' +
      '<div id="axRadioList">' +
        (list.length ? list.map(function (x) { return card(x.r, x.i); }).join('') :
          '<div class="ax-muted" style="text-align:center;padding:30px 24px">لا توجد إذاعات في هذا القسم بعد</div>') +
      '</div>';

    c.querySelectorAll('.rad-tab').forEach(function (b) {
      b.addEventListener('click', function () { tab = b.getAttribute('data-rt'); render(); });
    });
    var q = document.getElementById('axRadioSearch');
    q.addEventListener('input', function () {
      var v = norm(q.value);
      c.querySelectorAll('#axRadioList .radio-card').forEach(function (el) {
        el.style.display = (!v || norm(el.textContent).indexOf(v) !== -1) ? '' : 'none';
      });
    });
  }
  window.showRadiosView = render;

  /* تشغيل: الصوت من مشغّل الموقع، والقنوات بمشغّل فيديو */
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-ri]');
    if (!el) return;
    var r = ALL[+el.getAttribute('data-ri')];
    if (!r) return;
    if (r.kind === 'tv') openTv(r);
    else if (window.playRadio) window.playRadio(r.url, r.name);
  });

  /* مشغّل القنوات (HLS) */
  var hlsLoading = null;
  function loadHls() {
    if (window.Hls) return Promise.resolve(window.Hls);
    if (!hlsLoading) hlsLoading = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1';
      s.onload = function () { res(window.Hls); };
      s.onerror = function () { rej(new Error('hls')); };
      document.head.appendChild(s);
    });
    return hlsLoading;
  }

  function openTv(r) {
    var old = document.querySelector('.ax-tv-overlay'); if (old) old.remove();
    var box = document.createElement('div');
    box.className = 'ax-tv-overlay';
    box.style.cssText = 'position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;box-sizing:border-box';
    box.innerHTML = '<div style="width:100%;max-width:760px">' +
      '<div style="display:flex;align-items:center;gap:10px;color:#fff;margin-bottom:10px">' +
        '<b style="flex:1">' + esc(r.name) + '</b>' +
        '<button type="button" data-tvclose style="border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;border-radius:12px;width:38px;height:38px;cursor:pointer"><i class="fas fa-times"></i></button>' +
      '</div>' +
      '<video id="axTvVideo" controls playsinline autoplay style="width:100%;border-radius:14px;background:#000"></video>' +
      '</div>';
    document.body.appendChild(box);
    var video = box.querySelector('#axTvVideo');
    var hls = null;
    function close() { if (hls) hls.destroy(); video.pause(); box.remove(); }
    box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('[data-tvclose]')) close(); });

    if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = r.url; return; }
    loadHls().then(function (H) {
      if (!H.isSupported()) { if (window.toast) toast('هذا المتصفح لا يدعم تشغيل القناة'); return; }
      hls = new H();
      hls.loadSource(r.url);
      hls.attachMedia(video);
      hls.on(H.Events.ERROR, function (ev, d) { if (d && d.fatal && window.toast) toast('تعذر تشغيل القناة الآن'); });
    }).catch(function () { if (window.toast) toast('تعذر تحميل مشغّل الفيديو'); });
  }

  /* إذاعات داخل قسم الحديث والأذكار */
  function addStrip(cat, title) {
    var c = document.getElementById('dynamicView');
    if (!c) return;
    var items = ALL.map(function (r, i) { return { r: r, i: i }; }).filter(function (x) { return x.r.cat === cat; });
    if (!items.length) return;
    var wrap = document.createElement('details');
    wrap.className = 'ax-radio-strip';
    wrap.style.cssText = 'margin:0 16px 12px;border:1px solid var(--border);border-radius:16px;padding:10px 12px;background:var(--surface,transparent)';
    wrap.innerHTML = '<summary style="cursor:pointer;font-weight:700;color:var(--primary,#D4AF37);padding:4px 2px">🔊 ' + esc(title) + ' (' + items.length + ')</summary>' +
      '<div style="margin-top:8px">' + items.map(function (x) { return card(x.r, x.i); }).join('') + '</div>';
    c.insertBefore(wrap, c.firstChild);
  }

  var _hadith = window.showHadithView;
  window.showHadithView = function () { _hadith && _hadith(); addStrip('hadith', 'إذاعات الحديث'); };
  var _azkar = window.showAzkarView;
  window.showAzkarView = function () { _azkar && _azkar(); addStrip('azkar', 'إذاعات الأذكار والرقية'); };
})(window.AlFath);
