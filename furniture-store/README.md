# معرض عبد الرزاق العيساوي للأثاث الفاخر

موقع React كامل لمعرض أثاث فاخر مع لوحة تحكم للأدمن.

## طريقة التشغيل

```bash
# 1. تثبيت المكتبات
npm install

# 2. تشغيل المشروع محلياً
npm run dev

# 3. بناء المشروع للرفع
npm run build
```

## هيكل المشروع

```
src/
├── components/
│   ├── Navbar.jsx          # شريط التنقل
│   ├── Footer.jsx          # الفوتر
│   └── ProductCard.jsx     # بطاقة المنتج
├── pages/
│   ├── HomePage.jsx        # الصفحة الرئيسية
│   ├── ProductsPage.jsx    # صفحة المنتجات مع فلترة
│   ├── ProductDetailPage.jsx # تفاصيل المنتج
│   ├── CategoriesPage.jsx  # التصنيفات
│   ├── AboutPage.jsx       # من نحن
│   └── ContactPage.jsx     # تواصل معنا
├── admin/
│   ├── AdminLayout.jsx     # هيكل لوحة الأدمن
│   ├── AdminProducts.jsx   # إدارة المنتجات
│   ├── AdminCategories.jsx # إدارة التصنيفات
│   └── AdminSettings.jsx   # إعدادات المعرض
├── context/
│   └── StoreContext.jsx    # إدارة الحالة العامة
├── data/
│   └── mockData.js         # البيانات المؤقتة
├── App.jsx
├── main.jsx
└── index.css
```

## المميزات

### الموقع الرئيسي
- ✅ صفحة رئيسية مع Hero و إحصائيات وتصنيفات ومنتجات مميزة
- ✅ صفحة منتجات مع فلترة بالتصنيف والبحث والترتيب
- ✅ صفحة تفاصيل المنتج مع معرض صور
- ✅ صفحة التصنيفات
- ✅ صفحة من نحن مع timeline
- ✅ صفحة تواصل مع واتساب
- ✅ تصميم RTL عربي كامل
- ✅ تصميم متجاوب (Responsive)

### لوحة الأدمن (الرابط: اضغط "لوحة التحكم" في الـ Navbar)
- ✅ إضافة/تعديل/حذف المنتجات
- ✅ رفع صور من الجهاز أو روابط خارجية
- ✅ إدارة التصنيفات مع أيقونات
- ✅ تعديل معلومات المعرض كاملة

## الخطوة القادمة: ربط قاعدة البيانات

عند جاهزيتك، نربط المشروع بـ:
- **Backend:** Node.js + Express
- **Database:** MongoDB أو PostgreSQL
- **Storage:** مجلد `/uploads` على VPS (يدعم الصور عالية الدقة)
- **Deployment:** أي VPS يدعم Node.js
