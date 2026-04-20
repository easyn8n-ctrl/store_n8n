# 📝 رسائل الخطأ المحسّنة - PayPal API

تم تحسين رسائل الخطأ في PayPal Checkout API لتكون أكثر وضوحاً وفائدة.

## 🎯 الرسائل الجديدة

### ✅ عند النجاح
```json
{
  "orderId": "7HN12345678",
  "approvalUrl": "https://www.sandbox.paypal.com/checkoutnow?token=EC-..."
}
```
الآن يمكنك إعادة توجيه المستخدم للموافقة على الدفع.

---

## ❌ رسائل الخطأ الشاملة

### 1. خطأ: منتج غير موجود
```
One or more products not found or are not available. 
2 product(s) have been disabled. 1 product(s) no longer exist.
```
**السبب:** المنتج معطل أو محذوف
**الحل:** تفعيل المنتج أو إضافة منتج جديد

---

### 2. خطأ: مبلغ غير صحيح
```
Invalid purchase amount. Please check your cart.
```
**السبب:** المبلغ الإجمالي 0 أو سالب
**الحل:** تأكد من أن السعر موجب

**Server Log:**
```
PayPal Checkout Error - Invalid total amount: 
{
  "totalAmount": 0,
  "itemsCount": 3,
  "products": [...]
}
```

---

### 3. خطأ: بيانات PayPal خاطئة
```
PayPal authentication failed. Please contact support.
```
**السبب:** Client ID أو Secret غير صحيح
**الحل:** تحقق من بيانات PayPal من Payment Settings

**Server Log:**
```
PayPal Access Token Error: 
{
  "error": "Failed to get PayPal access token",
  "sandbox": true,
  "clientIdLength": 0
}
```

---

### 4. خطأ: مشكلة الاتصال بـ PayPal
```
Failed to connect to PayPal. Please try again.
```
**السبب:** مشكلة شبكة أو خادم PayPal معطل
**الحل:** جرب مرة أخرى أو تحقق من الإنترنت

**Server Log:**
```
PayPal API Request Error: 
{
  "error": "Network timeout",
  "baseUrl": "https://api-m.sandbox.paypal.com",
  "totalAmount": 49.99
}
```

---

### 5. خطأ: طلب غير صحيح إلى PayPal
```
PayPal validation error: Item total mismatch. 
Total: $49.99
```
**السبب:** مشكلة في تنسيق الطلب المُرسل
**الحل:** جرب مرة أخرى أو اتصل بـ Support

**Server Log:**
```
PayPal Order Creation Error: 
{
  "status": 400,
  "statusText": "Bad Request",
  "error": {
    "details": [
      {
        "issue": "ITEM_TOTAL_MISMATCH"
      }
    ]
  }
}
```

---

### 6. خطأ: بيانات PayPal غير صحيحة (401)
```
PayPal credentials are invalid. Please contact support.
```
**السبب:** Client ID و Secret غير متطابقة
**الحل:** تحقق من بيانات اعتماد PayPal مرة أخرى

---

### 7. خطأ: رابط الموافقة غير موجود
```
Unable to generate PayPal payment link. Please try again.
```
**السبب:** استجابة PayPal لم تحتوي على رابط الموافقة
**الحل:** جرب مرة أخرى

**Server Log:**
```
PayPal Approval URL Missing: 
{
  "orderId": "7HN12345678",
  "links": [...]
}
```

---

### 8. خطأ: مشاكل غير متوقعة
```
Payment processing failed. Please try again or contact support.
```
**السبب:** خطأ غير معروف
**الحل:** افتح Console وابحث عن التفاصيل

**Server Log:**
```
PayPal Checkout Error - Unexpected: 
{
  "error": "Error message",
  "stack": "Full stack trace",
  "timestamp": "2026-04-16T12:30:45.123Z"
}
```

---

## 🔍 كيفية التشخيص

### 1. افتح Browser Console (F12)
انظر إلى الطلب الفاشل (Red):
```
Network → /api/paypal/checkout → Response
```

### 2. افتح Server Console (Terminal)
ابحث عن رسائل الخطأ:
```
❌ PayPal Access Token Error
❌ PayPal API Request Error
❌ PayPal Order Creation Error
```

### 3. استخدم الأمر:
```bash
npm run check-paypal
```

---

## 🎯 ملخص الأسباب الشائعة

| الخطأ | السبب | الحل |
|------|------|------|
| Invalid total amount | السعر = 0 | أضف منتج بسعر موجب |
| auth failed | بيانات خاطئة | تحقق من Client ID/Secret |
| Failed to connect | شبكة معطلة | جرب مرة أخرى أو Check Internet |
| validation error | طلب خاطئ | جرب مع منتج مختلف |
| credentials invalid | بيانات غير متطابقة | أعد نسخ البيانات من PayPal |
| Product not found | منتج معطل | فعّل المنتج من لوحة التحكم |

---

## 📚 المراجع

- [PAYPAL_SETUP_FIX.md](PAYPAL_SETUP_FIX.md) - دليل التثبيت الكامل
- [PAYPAL_QUICK_DEBUG.md](PAYPAL_QUICK_DEBUG.md) - تشخيص سريع
