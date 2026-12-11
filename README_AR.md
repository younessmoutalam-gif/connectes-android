# Connectés — بناء APK عبر GitHub Actions

## طريقة الاستخدام من الهاتف
1. أنشئ مستودعاً جديداً في GitHub باسم `connectes-android` واجعله Private.
2. ارفع **محتويات هذا المجلد** إلى جذر المستودع، مع الحفاظ على المجلد `.github/workflows` وداخله `build-android.yml`.
3. افتح تبويب Actions في المستودع.
4. وافق على تشغيل GitHub Actions إذا طلب ذلك، ثم اختر `Build Connectés Android APK` واضغط `Run workflow`.
5. انتظر حتى يصبح التشغيل أخضر (Success).
6. افتح نتيجة التشغيل (workflow run)، وانزل إلى Artifacts، ثم نزّل `Connectes-Android-APK`.
7. فك ضغط ملف Artifact؛ ستجد `app-debug.apk`. افتحه لتثبيت التطبيق على Android.

## ملاحظات
- هذا يبني APK تجريبياً موقّعاً بمفتاح debug؛ مناسب للتثبيت والاختبار والمشاركة المباشرة، وليس إصدار متجر Google Play.
- التطبيق يستخدم ملفات الويب المرفقة محلياً داخل حاوية Android، ويتصل بالإنترنت وSupabase من `www/config.js`.
- معرّف التطبيق `com.connectes.social` واسم العرض `Connectés`.
- لا تضع أي مفتاح Supabase سري أو service_role داخل التطبيق. المفتاح Publishable الموجود في config.js مخصص للواجهة.
- قبل اختبار الحسابات والرسائل والرفع، نفّذ `docs/supabase-migration.sql` في SQL Editor بمشروع Supabase، وفق تعليمات `docs/README_AR.md`.
- GitHub Actions يبني التطبيق ولا ينشره تلقائياً على Cloudflare.
