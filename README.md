# Dot Studio Registration Form

## نظرة عامة

تطبيق واجهة مستخدم مبني باستخدام **Vite + React + TypeScript + Tailwind CSS** يجمع بيانات المهتمين بخدمات Dot Studio ويخزنها في قاعدة بيانات Supabase. صُمّم ليُستضاف على Vercel.

## محتويات المستودع

- `src/` يحتوي على جميع ملفات الواجهة:
  - `App.tsx`: الصفحة الرئيسية التي تعرض نموذج التسجيل.
  - `components/RegistrationForm.tsx`: المكوّن الرئيسي للنموذج.
  - `lib/supabase.ts`: تهيئة عميل Supabase باستخدام المتغيّرات البيئية.
  - `data/cities.ts`: قائمة المدن السعودية.
- `supabase/migrations/`: سكربتات إنشاء الجداول (مثل جدول `form_submissions`).
- ملفات الإعداد:
  - `package.json`, `tsconfig*.json`, `vite.config.ts`
  - `tailwind.config.js`, `postcss.config.js`
  - `.env` (لا يجب رفعه للمستودع العام)

## المتطلبات المسبقة

1. **Node.js** الإصدار 18 أو أحدث.
2. حساب Supabase مع إعداد قاعدة البيانات والجداول.
3. حساب Vercel للنشر.

## الإعداد المحلي

1. تثبيت الحزم:
   ```bash
   npm install
   ```
2. إنشاء ملف `.env` في جذر المشروع وإضافة القيم:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. تشغيل الخادم المحلي:
   ```bash
   npm run dev
   ```

## النشر على Vercel

1. **توصيل المستودع** بحساب Vercel (GitHub، GitLab، أو Bitbucket).
2. أثناء إعداد المشروع في Vercel، استخدم الإعدادات التالية:
   - **Framework Preset**: اختر `Vite`.
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. في صفحة *Environment Variables* أضف القيم:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. ابدأ عملية النشر وسيقوم Vercel بالبناء والتشغيل.

## ملاحظات أمان

- لا ترفع ملف `.env` إلى أنظمة التحكم بالنسخ.
- استخدم مفاتيح Supabase ذات صلاحيات محدودة (Anon).

## تطوير مستقبلي

- إضافة آلية تحقق OTP قبل إدراج البيانات.
- صفحة تأكيد مخصصة بعد النجاح.
- إدارة متعددة اللغات (عربي/إنجليزي).