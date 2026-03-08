import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

export default function HomePage({ navigate }) {
  const { products, categories, storeInfo } = useStore();
  const featured = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <div className="hero-badge">معرض الأثاث الفاخر</div>
          <h1>
            <span className="hero-name">{storeInfo.name}</span>
            <br />
            <span className="hero-sub">أثاث يليق بأناقتك</span>
          </h1>
          <p>{storeInfo.tagline}</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => navigate("products")}>
              تصفح المنتجات
            </button>
            <button className="btn-secondary" onClick={() => navigate("contact")}>
              تواصل معنا
            </button>
          </div>
        </div>
        <div className="hero-scroll">
          <span>↓</span>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="section-header">
          <span className="section-badge">تصفح حسب</span>
          <h2>التصنيفات</h2>
          <div className="section-line"></div>
        </div>
        <div className="categories-grid">
          {categories.map(cat => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => { navigate("products-by-category", cat.id); }}
            >
              <span className="cat-icon">{cat.icon}</span>
              <h3>{cat.name}</h3>
              <span className="cat-count">{cat.count} قطعة</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section section-dark">
        <div className="section-header">
          <span className="section-badge">اختيارات مميزة</span>
          <h2>المنتجات المميزة</h2>
          <div className="section-line"></div>
        </div>
        <div className="products-grid">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} navigate={navigate} categories={categories} />
          ))}
        </div>
        <div className="section-cta">
          <button className="btn-primary" onClick={() => navigate("products")}>
            عرض جميع المنتجات
          </button>
        </div>
      </section>

      {/* Why Us */}
      <section className="section">
        <div className="section-header">
          <span className="section-badge">لماذا نحن؟</span>
          <h2>مميزاتنا</h2>
          <div className="section-line"></div>
        </div>
        <div className="features-grid">
          {[
            { icon: "🏆", title: "جودة عالية", desc: "نستخدم أجود الخامات والمواد في صناعة أثاثنا" },
            { icon: "🎨", title: "تصاميم عصرية", desc: "تصاميم متجددة تواكب أحدث صيحات الديكور العالمي" },
            { icon: "🚚", title: "توصيل وتركيب", desc: "خدمة توصيل وتركيب احترافية في جميع أنحاء العراق" },
            { icon: "💎", title: "ضمان الجودة", desc: "نضمن جودة منتجاتنا ونقدم خدمة ما بعد البيع" },
          ].map((f, i) => (
            <div key={i} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>هل أنت مستعد لتجديد منزلك؟</h2>
          <p>تواصل معنا اليوم واحصل على استشارة مجانية</p>
          <button className="btn-primary btn-large" onClick={() => navigate("contact")}>
            ابدأ الآن
          </button>
        </div>
      </section>
    </div>
  );
}
