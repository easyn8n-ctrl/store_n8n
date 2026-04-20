# نظام تعدد اللغات - i18n Implementation Guide

## نظرة عامة
تم إضافة دعم اللغات المتعددة إلى المتجر مع جعل الإنجليزية هي اللغة الأساسية، والعربية كلغة ثانية.

## ✅ التثبيت الصحيح

### الملفات المضافة:
1. **ملفات الترجمة:**
   - `/src/locales/en.json` - الترجمات الإنجليزية
   - `/src/locales/ar.json` - الترجمات العربية

2. **ملفات الإعدادات:**
   - `next-intl.config.ts` - إعدادات next-intl
   - `/src/lib/locale-provider.tsx` - مزود اللغة
   - `/src/lib/use-translations.ts` - Hook للترجمات

3. **المكونات:**
   - `/src/components/language-switcher.tsx` - زر تغيير اللغة

4. **التحديثات:**
   - `/src/app/layout.tsx` - إضافة LocaleProvider
   - `/src/components/header.tsx` - إضافة زر اللغة
   - `/src/app/admin/admin-header.tsx` - إضافة زر اللغة

## 🚀 كيفية الاستخدام

### 1. استخدام الترجمات في المكونات

```tsx
'use client';

import { useCurrentLocale } from '@/lib/locale-provider';
import { useTranslations } from '@/lib/use-translations';

export function MyComponent() {
  const locale = useCurrentLocale();
  const t = useTranslations(locale);

  return (
    <div>
      <h1>{t('Hero', 'title')}</h1>
      <p>{t('Hero', 'subtitle')}</p>
    </div>
  );
}
```

### 2. إضافة نصوص جديدة

#### في `en.json`:
```json
{
  "MySection": {
    "title": "My Title",
    "description": "My Description"
  }
}
```

#### في `ar.json`:
```json
{
  "MySection": {
    "title": "عنواني",
    "description": "وصفي"
  }
}
```

### 3. تغيير اللغة

يتم تغيير اللغة من خلال زر في الهيدر (متوفر في الصفحة الرئيسية ولوحة التحكم).

## 📝 بنية ملفات الترجمة

الأقسام المتاحة:
- `Common` - النصوص المشتركة
- `Header` - نصوص الهيدر
- `Hero` - قسم الواجهة
- `Products` - صفحة المنتجات
- `ProductCard` - بطاقة المنتج
- `Footer` - التذييل
- `Stats` - الإحصائيات
- `CTA` - دعوة للإجراء

## 🎯 الميزات

| الميزة | الوصف |
|--------|-------|
| **اللغة الأساسية** | الإنجليزية (en) |
| **اللغات الإضافية** | العربية (ar) |
| **الاتجاه** | تلقائي (LTR/RTL) |
| **الحفظ** | في localStorage |
| **الحجم** | ~5 KB فقط |

## 💾 حفظ تفضيل المستخدم

يتم حفظ اللغة في `localStorage` ويتم:
- تغيير اتجاه الصفحة (RTL/LTR)
- تغيير سمة اللغة في HTML
- إعادة تحميل الصفحة لتطبيق الترجمة

## 🔄 إضافة لغات جديدة

1. أنشئ ملف `fr.json` في `/src/locales/`
2. أضف الترجمات
3. حدّث `LocaleProvider` لإضافة `'fr'`
4. أضف الخيار في LanguageSwitcher

## 📊 استهلاك المساحة

- **قبل الضغط**: ~5.2 KB
- **بعد gzip**: ~1.5-2 KB
- **النسبة**: أقل من 0.1%

## ⚠️ ملاحظات مهمة

1. **المحتوى الديناميكي**: فقط واجهة الموقع مترجمة حاليًا
2. **Client-Side**: النظام يعمل على Client Components
3. **SEO**: يمكن تحسينه مستقبلاً بمسارات `/en`, `/ar`

---

**آخر تحديث:** 2026-02-25
