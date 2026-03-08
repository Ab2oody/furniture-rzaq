# Backend - معرض عبد الرزاق العيساوي

## التثبيت والتشغيل

```bash
# 1. تثبيت المكتبات
npm install

# 2. تعديل ملف .env (اختياري - يوجد إعدادات افتراضية)
# غيّر JWT_SECRET لكلمة سرية خاصة بك
# غيّر ADMIN_EMAIL و ADMIN_PASSWORD لبيانات الأدمن

# 3. تشغيل السيرفر
npm run dev      # للتطوير (مع nodemon)
npm start        # للإنتاج
```

السيرفر سيعمل على: http://localhost:5000

## API Endpoints

### Auth
- POST /api/auth/login          - تسجيل الدخول
- GET  /api/auth/verify         - التحقق من الـ token
- POST /api/auth/change-password - تغيير كلمة المرور

### Products (عامة)
- GET /api/products             - جميع المنتجات
- GET /api/products?category=1  - فلترة بالتصنيف
- GET /api/products?featured=true
- GET /api/products?search=كنب
- GET /api/products/:id         - منتج واحد

### Products (أدمن - يحتاج token)
- POST   /api/products          - إضافة (FormData + images)
- PUT    /api/products/:id      - تعديل
- DELETE /api/products/:id      - حذف

### Categories
- GET    /api/categories        - جميع التصنيفات
- POST   /api/categories        - إضافة (أدمن)
- PUT    /api/categories/:id    - تعديل (أدمن)
- DELETE /api/categories/:id    - حذف (أدمن)

### Store Info
- GET /api/store                - معلومات المعرض
- PUT /api/store                - تحديث (أدمن)

## رفع الصور
الصور تُحفظ في مجلد /uploads وتُقدَّم على:
http://localhost:5000/uploads/filename.jpg

## على VPS
```bash
# تثبيت Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash -
sudo apt install -y nodejs

# تشغيل دائم مع PM2
npm install -g pm2
pm2 start server.js --name furniture-backend
pm2 startup
pm2 save
```
