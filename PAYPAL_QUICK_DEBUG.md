# 🚀 تشخيص المشاكل - PayPal "Payment processing failed"

## المشكلة
عند النقر على "Pay Now" بايبال:
```
❌ Payment processing failed. Please try again.
```

## ✅ الحل السريع (5 دقائق)

### 1️⃣ تشغيل فحص تكوين PayPal
```bash
npm run check-paypal
```

هذا سيظهر:
- ✅ أو ❌ حالة PayPal الحالية
- ⚠️ التحذيرات إن وجدت

### 2️⃣ القائمة الدقيقة
إذا ظهر "❌ Not Set"، اتبع هذه الخطوات:

**الخطوة A: احصل على بيانات PayPal**
1. اذهب إلى: https://www.paypal.com/signin
2. سجل دخول حسابك الـ Developer
3. اذهب إلى: **Apps & Credentials**
4. تأكد من أن التبويب على **"Sandbox"**
5. انسخ:
   - **Client ID** (أزرق)
   - **Secret** (أحمر) - انقر "Show"

**مثال:**
```
Client ID: AV1qPn3w9S5f8X...
Secret:    EA7nK2jQ4xH6M...
```

**الخطوة B: أضفها إلى المتجر**
1. اذهب إلى: http://localhost:3000/auth1976-dashboard/payment-settings
2. انقر على تبويب **"PayPal"**
3. فعّل **"PayPal Payment"** (الزر الأخضر)
4. الصق Client ID
5. الصق Secret
6. تأكد من **"Sandbox Mode"** مفعّل
7. اضغط **"Save"** (أخضر)

**الخطوة C: اختبر الآن**
```bash
npm run dev
# قم بفتح المتجر واختبر الدفع
```

## 🔧 إذا استمرت المشكلة

### افتح الـ Browser Console (F12)
انسخ والصق هذا:
```javascript
fetch('/api/paypal/checkout', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [{ id: 'test', quantity: 1 }],
    customerName: 'Test',
    email: 'test@test.com'
  })
})
.then(r => r.json())
.then(d => console.log(JSON.stringify(d, null, 2)))
```

**ماذا تبحث عنه:**
- إذا كانت النتيجة فيها `error`:
  ```json
  {
    "error": "PayPal credentials are invalid..."
  }
  ```
  → بيانات PayPal خاطئة

- إذا كانت النتيجة فيها `approvalUrl`:
  ```json
  {
    "approvalUrl": "https://www.sandbox.paypal.com...",
    "orderId": "..."
  }
  ```
  → PayPal يعمل! ✅

### افتح الـ Server Console (Terminal)
ابحث عن الأسطر التي تبدأ بـ:
```
❌ PayPal Access Token Error
❌ PayPal Order Creation Error
❌ PayPal Checkout Error
```

انسخ الرسالة الكاملة.

## 📋 Checklist

- [ ] `npm run check-paypal` أظهر ✅ أو ❌
- [ ] ذهبت إلى Payment Settings
- [ ] فعّلت PayPal
- [ ] أدخلت Client ID و Secret
- [ ] تأكدت من Sandbox mode
- [ ] اضغط Save
- [ ] أعدت تحميل الصفحة
- [ ] جربت الدفع مرة أخرى

## 🎯 إذا أردت الوضوح الكامل

اقرأ: [PAYPAL_SETUP_FIX.md](PAYPAL_SETUP_FIX.md)

الآن يجب أن يعمل! ✅
