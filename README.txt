ملفات لوحة المشرف (ddmin)

1) في Vercel: من مشروع alfathplatform افتح Storage وأضف Upstash Redis أو KV (يعطيك متغيرات KV_REST_API_URL و KV_REST_API_TOKEN تلقائياً).
2) في Vercel: Settings > Environment Variables أضف:
   ADMIN_USER = roks
   ADMIN_PASS = (كلمة المرور الجديدة - لا تكتبها في الكود)
3) ارفع هذه الملفات مع الموقع: مجلد api/ وملف package.json ومجلد ddmin/ بجانب index.html.
4) الدخول: https://alfathplatform.vercel.app/ddmin/
