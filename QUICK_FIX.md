# خطوات سريعة لحل مشكلة الدفع

## 🚀 إذا حصلت على خطأ "One or more products not found":

### 1️⃣ تحقق من المنتجات
```bash
npm run check-products
```

### 2️⃣ إذا لم يكن هناك منتجات نشطة
```bash
npm run seed
```
ثم أعد تحديث الصفحة

### 3️⃣ إذا كانت هناك منتجات معطلة
- اذهب إلى لوحة التحكم: `/auth1976-dashboard/products`
- اختر المنتج المعطل
- قم بتفعيله (تأكد من أن `isActive` = true)

### 4️⃣ نظّف السلة (إذا استمرت المشكلة)
في console الـ browser:
```javascript
localStorage.removeItem('cart-storage')
window.location.reload()
```

## 📞 إذا استمرت المشكلة

1. افتح DevTools (F12)
2. افتح Network tab
3. حاول الدفع مرة أخرى
4. ابحث عن الطلب الفاشل (red request)
5. شاهد الـ response للحصول على رسالة خطأ تفصيلية

تم تحسين رسائل الخطأ لتساعدك على معرفة المشكلة بالضبط!
