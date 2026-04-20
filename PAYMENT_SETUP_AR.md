# 🚀 دليل الإعداد الكامل لنظام الدفع - Production Ready

## 📋 نظرة عامة

تم تكوين نظام الدفع في متجرك ليكون جاهزاً للإنتاج مع دعم كامل لـ:
- ✅ **Stripe** - بطاقات الائتمان (Visa, Mastercard, AMEX)
- ✅ **PayPal** - مدفوعات PayPal
- ✅ **التنزيلات المجانية** - للمنتجات المجانية

---

## 🔐 الخطوة 1: إنشاء مفاتيح أمان قوية

### توليد مفاتيح عشوائية آمنة:

افتح Terminal ونفّذ هذه الأوامر:

```bash
# مفتاح sesión المسؤول (64 حرف)
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# مفتاح التشفير (32 حرف)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**انسخ المفاتيح الناتجة** - ستحتاجها في الخطوة التالية.

---

## 💳 الخطوة 2: إعداد Stripe

### أ. إنشاء حساب Stripe:

1. اذهب إلى: https://dashboard.stripe.com/register
2. سجّل حساب جديد
3. فعّل الحساب عبر البريد الإلكتروني

### ب. الحصول على مفاتيح API:

#### للاختبار (Sandbox):
1. اذهب إلى: https://dashboard.stripe.com/test/apikeys
2. انسخ **Secret Key** (يبدأ بـ `sk_test_`)
3. انسخ **Publishable Key** (يبدأ بـ `pk_test_`)

#### للإنتاج (Live):
1. فعّل حسابك للإنتاج في Stripe
2. اذهب إلى: https://dashboard.stripe.com/apikeys
3. انسخ **Secret Key** (يبدأ بـ `sk_live_`)
4. انسخ **Publishable Key** (يبدأ بـ `pk_live_`)

### ج. إعداد Webhook:

#### للاختبار المحلي:
1. ثبّت Stripe CLI: https://docs.stripe.com/stripe-cli
2. سجّل الدخول: `stripe login`
3. شغّل: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
4. انسخ Webhook Secret الناتج

#### للإنتاج:
1. اذهب إلى: https://dashboard.stripe.com/webhooks
2. انقر **Add endpoint**
3. أدخل URL: `https://yourdomain.com/api/stripe/webhook`
4. اختر الأحداث:
   - ✅ `checkout.session.completed`
   - ✅ `payment_intent.payment_failed`
   - ✅ `charge.dispute.created`
5. انسخ **Signing Secret** (يبدأ بـ `whsec_`)

---

## 🅿️ الخطوة 3: إعداد PayPal

### أ. إنشاء حساب PayPal Developer:

1. اذهب إلى: https://developer.paypal.com/
2. سجّل الدخول بحساب PayPal
3. اذهب إلى Dashboard

### ب. إنشاء تطبيق PayPal:

1. اذهب إلى: https://developer.paypal.com/dashboard/applications
2. انقر **Create App**
3. سمّه: "N8N Store"
4. اختر **Sandbox** للاختبار أو **Live** للإنتاج

### ج. الحصول على المفاتيح:

بعد إنشاء التطبيق:
- **Client ID**: انسخه مباشرة
- **Client Secret**: انقر "Show" ثم انسخه

### د. إعداد Webhook:

1. في صفحة التطبيق، اذهب لقسم **Webhooks**
2. انقر **Add Webhook**
3. أدخل URL:
   - للاختبار: `https://your-ngrok-url.ngrok.io/api/paypal/webhook`
   - للإنتاج: `https://yourdomain.com/api/paypal/webhook`
4. اختر الأحداث:
   - ✅ `PAYMENT.CAPTURE.COMPLETED`
   - ✅ `PAYMENT.CAPTURE.DENIED`
   - ✅ `CHECKOUT.ORDER.APPROVED`
5. انقر **Save**
6. انسخ **Webhook ID**

---

## ⚙️ الخطوة 4: تحديث ملف .env

### أ. نسخ الملف:

```bash
cp .env.example .env
```

### ب. تحديث القيم:

افتح ملف `.env` واملأ القيم:

```env
# ==========================================
# Database Configuration
# ==========================================
DATABASE_URL=file:./db/custom.db

# ==========================================
# Admin Authentication
# ==========================================
# الصق هنا المفتاح الأول الذي ولّدته (64 حرف)
ADMIN_SESSION_SECRET=الصق_المفتاح_هنا

# ==========================================
# Stripe Payment Gateway
# ==========================================
# للاختبار - استخدم مفاتيح Test
STRIPE_SECRET_KEY=sk_test_الصق_المفتاح_هنا
STRIPE_WEBHOOK_SECRET=whsec_الصق_المفتاح_هنا
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_الصق_المفتاح_هنا

# للإنتاج - استخدم مفاتيح Live (علّق أسطر Test أعلاه)
# STRIPE_SECRET_KEY=sk_live_your_live_key
# STRIPE_WEBHOOK_SECRET=whsec_your_live_webhook
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_live_key

# ==========================================
# PayPal Payment Gateway
# ==========================================
PAYPAL_CLIENT_ID=الصق_Client_ID_هنا
PAYPAL_CLIENT_SECRET=الصق_Client_Secret_هنا
PAYPAL_SANDBOX=true  # غيّرها إلى false للإنتاج
PAYPAL_WEBHOOK_ID=الصق_Webhook_ID_هنا

# ==========================================
# Encryption Key
# ==========================================
# الصق هنا المفتاح الثاني الذي ولّدته (32 حرف)
ENCRYPTION_KEY=الصق_المفتاح_هنا

# ==========================================
# Application URL
# ==========================================
# للاختبار المحلي
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# للإنتاج - غيّر هذا إلى دومينك
# NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

---

## 🧪 الخطوة 5: الاختبار

### أ. تشغيل السيرفر:

```bash
npm run dev
```

### ب. اختبار Stripe:

1. افتح: http://localhost:3000/admin
2. سجّل الدخول
3. اذهب إلى **Payment Settings**
4. انقر على تبويب **Stripe**
5. فعّل Stripe
6. تأكد من المفاتيح
7. انقر **Test Stripe**
8. يجب أن ترى رسالة نجاح

#### اختبار عملية دفع:
1. أضف منتج للسلة
2. اذهب للدفع
3. اختر **Credit/Debit Card (via Stripe)**
4. انقر **Pay Now**
5. استخدم بطاقة اختبار Stripe:
   - رقم البطاقة: `4242 4242 4242 4242`
   - تاريخ الانتهاء: أي تاريخ في المستقبل
   - CVV: `123`
   - الاسم: أي اسم
6. اكمل الدفع

### ج. اختبار PayPal:

1. في Payment Settings، انقر تبويب **PayPal**
2. فعّل PayPal
3. أدخل Client ID و Client Secret
4. فعّل Sandbox Mode
5. انقر **Save Settings**
6. انقر **Test PayPal**

#### اختبار عملية دفع:
1. أضف منتج للسلة
2. اذهب للدفع
3. اختر **PayPal**
4. انقر **Pay Now**
5. سجّل الدخول بحساب PayPal Sandbox
   - أنشئ حساب اختبار من: https://developer.paypal.com/dashboard/accounts
6. أكمل الدفع

---

## ✅ الخطوة 6: قائمة المراجعة قبل الإنتاج

### الأمان:
- [ ] تغيير `ADMIN_SESSION_SECRET` لمفتاح قوي عشوائي
- [ ] تغيير `ENCRYPTION_KEY` لمفتاح قوي عشوائي
- [ ] استبدال مفاتيح Stripe Test بـ Live
- [ ] استبدال مفاتيح PayPal Sandbox بـ Live
- [ ] تعيين `PAYPAL_SANDBOX=false`
- [ ] إنشاء Webhooks للإنتاج
- [ ] تحديث `NEXT_PUBLIC_BASE_URL` للدومين الحقيقي

### الاختبار:
- [ ] اختبار دفع حقيقي بـ Stripe (مبلغ صغير)
- [ ] اختبار دفع حقيقي بـ PayPal (مبلغ صغير)
- [ ] التحقق من إنشاء الطلبات
- [ ] التحقق من استلام Webhooks
- [ ] اختبار صفحة النجاح
- [ ] اختبار التنزيلات المجانية

### المراقبة:
- [ ] إعداد logging للأخطاء
- [ ] مراقبة Webhook delivery في Stripe
- [ ] مراقبة Webhook delivery في PayPal
- [ ] إعداد تنبيهات للأخطاء

---

## 🔍 الخطوة 7: التحقق من الإعداد

### من لوحة التحكم:

1. افتح: http://localhost:3000/admin/payment-settings
2. تحقق من المؤشرات:
   - 🟢 **Live** = جاهز للإنتاج
   - 🟡 **Test Mode** = وضع الاختبار
   - 🔴 **Not Configured** = يحتاج إعداد

3. انقر **Test Stripe** و **Test PayPal**
4. تحقق من Console للحصول على تفاصيل الاختبار

### من Terminal:

```bash
# اختبار Stripe
curl "http://localhost:3000/api/admin/test-payment?method=stripe" \
  -H "Cookie: admin_session=your_session_token"

# اختبار PayPal
curl "http://localhost:3000/api/admin/test-payment?method=paypal" \
  -H "Cookie: admin_session=your_session_token"
```

---

## 🚨 استكشاف الأخطاء

### مشكلة: "Payment is not configured"
**الحل**: 
- تحقق من أن المفاتيح في `.env` صحيحة
- أعد تشغيل السيرفر بعد تغيير `.env`
- تحقق من لوحة التحكم - Payment Settings

### مشكلة: Webhook لا يعمل
**الحل**:
- للاختبار المحلي، تأكد من أن `stripe listen` يعمل
- للإنتاج، تحقق من URL في Stripe Dashboard
- تحقق من logs في Terminal

### مشكلة: الدفع يفشل
**الحل**:
- تحقق من Console في المتصفح
- تحقق من logs في Terminal
- اختبر باستخدام Test Keys أولاً
- تحقق من أن المنتجات نشطة في قاعدة البيانات

---

## 📊 مراقبة المدفوعات

### في Stripe Dashboard:
- https://dashboard.stripe.com/payments - جميع المدفوعات
- https://dashboard.stripe.com/webhooks - حالة Webhooks
- https://dashboard.stripe.com/test/logs - Logs للاختبار

### في PayPal Dashboard:
- https://developer.paypal.com/dashboard - نظرة عامة
- https://www.sandbox.paypal.com/myaccount/transactions - معاملات Sandbox
- Webhook events في تطبيقك

---

## 🎯 الميزات المُفعّلة

### ✅ في نظام الدفع:
- دعم Stripe و PayPal
- التحقق من الأسعار من قاعدة البيانات
- منع التلاعب بالأسعار
- تحديد معدل الطلبات (10/دقيقة)
- تشفير المفاتيح السرية
- منع الطلبات المكررة
- التحقق من صحة البيانات
- تتبع المبيعات تلقائياً

### ✅ في لوحة التحكم:
- إعداد Stripe و PayPal
- مؤشرات حالة الدفع
- أزرار اختبار الدفع
- تشفير المفاتيح
- إخفاء/إظهار المفاتيح
- وضع الاختبار/الإنتاج

### ✅ في صفحة الدفع:
- معلومات العميل (اسم، بريد، هاتف)
- التحقق من صحة البيانات
- رسائل خطأ واضحة
- تنسيق رقم الهاتف تلقائياً
- واجهة مستخدم محسّنة

---

## 📞 الدعم

### Stripe:
- Docs: https://docs.stripe.com
- Support: https://support.stripe.com

### PayPal:
- Docs: https://developer.paypal.com/docs/
- Support: https://www.paypal.com/smarthelp

### للمشاكل التقنية:
- تحقق من logs في Terminal
- تحقق من Console في المتصفح
- استخدم أزرار Test في لوحة التحكم
- راجع هذا الدليل

---

## 🎉 تهانينا!

نظام الدفع الآن جاهز للإنتاج! 

تأكد من:
1. ✅ اختبار جميع طرق الدفع
2. ✅ مراقبة المعاملات الأولى
3. ✅ إعداد النسخ الاحتياطية
4. ✅ تحديث `NEXT_PUBLIC_BASE_URL` للإنتاج

**بالتوفيق في متجرك!** 🚀
