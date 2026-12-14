# TechBook API

واجهة REST API لإدارة حجوزات مواعيد الصيانة في عيادة الدعم الفني بالكلية باستخدام Node.js وExpress.js، مع تخزين مؤقت في الذاكرة (In-Memory).

## المتطلبات
- Node.js إصدار 18 أو أحدث
- npm

## تشغيل المشروع
```bash
npm install
npm start
```
يعمل الخادم على المنفذ `3000` وتظهر رسالة تأكيد في الطرفية:
```text
TechBook API is running on http://localhost:3000
```

## مسارات API

### عرض جميع الحجوزات
- **Method:** `GET`
- **URL:** `/api/bookings`
- **الاستجابة:** `200 OK` مع قائمة الحجوزات بصيغة JSON.

### إضافة حجز جديد
- **Method:** `POST`
- **URL:** `/api/bookings`
- **Content-Type:** `application/json`
- **Body:**
```json
{
  "studentName": "عبدالله أحمد",
  "deviceType": "حاسب محمول"
}
```
عند اكتمال الحقلين يعاد `201 Created` مع الحجز ورقم `id` تلقائي. عند فقدان أحد الحقلين أو كونه فارغاً يعاد `400 Bad Request` برسالة JSON واضحة.

### حذف حجز
- **Method:** `DELETE`
- **URL:** `/api/bookings/:id`
- مثال: `DELETE /api/bookings/1`
- عند نجاح الحذف يعاد `200 OK` مع رسالة والحجز المحذوف. إذا لم يوجد المعرف يعاد `404 Not Found`.

## أمثلة curl
```bash
curl http://localhost:3000/api/bookings

curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"studentName":"عبدالله أحمد","deviceType":"حاسب محمول"}'

curl -X DELETE http://localhost:3000/api/bookings/1
```

## هيكل المشروع
```text
techbook-api/
├── data/
│   └── bookings.js
├── tests/
│   └── api.test.js
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## ملاحظة
البيانات مخزنة في الذاكرة فقط، وتعود البيانات الأولية عند إعادة تشغيل الخادم. تم فصل طبقة البيانات عن طبقة التوجيه.
