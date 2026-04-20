# حل مشكلة PayPal "Payment processing failed"

## 🔴 المشكلة
عند محاولة الدفع ببايبال، تظهر رسالة:
```
Payment processing failed. Please try again.
```

## 🔍 الأسباب المحتملة

### 1. بيانات اعتماد PayPal غير مُعدّة
الخطوات التالية لم تُكمل:
- لم تضف PayPal Client ID و Secret
- أو أن البيانات غير صحيحة

### 2. PayPal معطل
- تم تعطيل PayPal من قاعدة البيانات بالخطأ
- تم تغيير الـ credentials

### 3. Sandbox vs Production
- الـ credentials من Production بينما الـ API في Sandbox
- أو العكس

### 4. مشاكل الشبكة أو الاتصال
- مشكلة في الـ API keys
- محاولة الاتصال للـ endpoint الخاطئ

## ✅ خطوات الحل

### الخطوة 1️⃣: تفعيل وتكوين PayPal

1. اذهب إلى لوحة التحكم:
   ```
   http://localhost:3000/auth1976-dashboard/payment-settings
   ```

2. من تبويب **PayPal**:
   - ✅ فعّل "PayPal Payment" (الزر الأخضر)
   - تأكد من أن الوضع على **Sandbox** (للاختبار)

### الخطوة 2️⃣: الحصول على بيانات PayPal

#### خوادم الـ Sandbox (للاختبار):
1. اذهب إلى [PayPal Sandbox Business Account](https://www.paypal.com/signin)
2. اذهب إلى **Apps & Credentials** → **Sandbox** tab
3. اختر **Merchant Accounts** أو **Business Account**
4. انسخ:
   - **Client ID**
   - **Secret** (انقر على "Show")

#### مثال على البيانات:
```
Client ID:  AWxHPNxU3g7y4X7yR...
Secret:     ABcDeFgHijKlMnOpQr...
```

### الخطوة 3️⃣: إدراج بيانات PayPal

في لوحة التحكم → Payment Settings → PayPal:

```
PayPal Client ID: [ALصق Client ID هنا]
PayPal Secret:    [الصق Secret هنا]
Sandbox Mode:     ✅ مفعّل (للاختبار)
```

ثم اضغط **Save** أخضر.

### الخطوة 4️⃣: التحقق من البيانات

افتح Console (F12) واكتب:

```javascript
// في Checkout page
fetch('/api/paypal/checkout', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [{ id: 'test-prod', quantity: 1 }],
    customerName: 'Test User',
    email: 'test@example.com'
  })
})
.then(r => r.json())
.then(data => {
  console.log('Response:', data)
  if (data.error) console.error('Error:', data.error)
})
```

### الخطوة 5️⃣: فحص السجلات (Logs)

افتح Server Console (Terminal):

ستجد الأخطاء التفصيلية:
```
❌ PayPal Access Token Error: ...
❌ PayPal API Request Error: ...
❌ PayPal Order Creation Error: ...
```

كل رسالة تحتوي على معلومات كاملة للعثور على المشكلة.

## 🐛 أمثلة على الأخطاء الشائعة

### ❌ خطأ: Invalid Credentials
```
PayPal Access Token Error: Failed to get PayPal access token
```
**الحل:** تحقق من أن Client ID و Secret صحيحة

### ❌ خطأ: Invalid Amount
```
PayPal Order Creation Error: INVALID_REQUEST_BODY
status: 400
details: "The request body is malformed"
```
**الحل:** تأكد من أن السعر أكبر من 0

### ❌ خطأ: Unauthorized
```
PayPal Access Token Error: Failed to get PayPal access token
status: 401
```
**الحل:** Client ID و Secret غير صحيحة

### ❌ خطأ: Cannot Connect
```
PayPal API Request Error: Failed to connect to PayPal
```
**الحل:** 
- تحقق من الإنترنت
- تأكد من أن Sandbox mode صحيح

## 📋 Checklist سريع

- [ ] PayPal مفعّل من Payment Settings
- [ ] Client ID مُدرج بشكل صحيح
- [ ] Secret مُدرج بشكل صحيح
- [ ] Sandbox mode ✅ (للاختبار)
- [ ] هناك منتجات نشطة (isActive: true)
- [ ] السعر أكبر من $0.01
- [ ] الإنترنت متصل
- [ ] لا توجد مسافات إضافية في Client ID/Secret

## 🔐 بيانات اختبار PayPal

بعد تفعيل PayPal، استخدم:

**حساب المشتري (Buyer Account):**
```
Email:    buyer@paypal.com
Password: 12345678
```

**حساب البائع (Merchant):**
- استخدم بيانات عملك الحقيقية

## 📞 إذا استمرت المشكلة

1. **افتح Browser Console (F12)** وركز على:
   - Status code (200, 400, 401, 500)
   - رسالة الخطأ الكاملة

2. **افتح Server Console** (Terminal) وابحث عن:
   ```
   PayPal Access Token Error
   PayPal Order Creation Error
   ```

3. انسخ الرسالة الكاملة وتحقق منها

## 🎯 ملخص الخطوات

```
1. اذهب إلى: /auth1976-dashboard/payment-settings
2. تبويب PayPal
3. فعّل PayPal (✅ الزر الأخضر)
4. أدخل Client ID و Secret
5. تأكد من Sandbox mode مفعّل
6. اضغط Save
7. جرب الدفع مرة أخرى
```

الآن يجب أن يعمل! ✅
