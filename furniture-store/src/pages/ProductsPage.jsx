import { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

export default function ProductsPage({ navigate, selectedCategory }) {
  const { products, categories } = useStore();
  const [activeCategory, setActiveCategory] = useState(selectedCategory || null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    if (selectedCategory) setActiveCategory(selectedCategory);
  }, [selectedCategory]);

  let filtered = products.filter(p => {
    const matchCat = activeCategory ? p.category === activeCategory : true;
    const matchSearch = p.name.includes(search) || p.description.includes(search);
    return matchCat && matchSearch;
  });

  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);

  return (
    <div className="products-page">
      <div className="page-hero">
        <h1>المنتجات</h1>
        <p>اكتشف مجموعتنا الواسعة من الأثاث الفاخر</p>
      </div>

      <div className="products-layout">
        {/* Sidebar */}
        <aside className="products-sidebar">
          <div className="sidebar-section">
            <h3>البحث</h3>
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="sidebar-section">
            <h3>التصنيفات</h3>
            <button
              className={`filter-btn ${!activeCategory ? "active" : ""}`}
              onClick={() => setActiveCategory(null)}
            >
              الكل ({products.length})
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.icon} {cat.name} ({products.filter(p => p.category === cat.id).length})
              </button>
            ))}
          </div>

          <div className="sidebar-section">
            <h3>الترتيب</h3>
            <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
              <option value="default">افتراضي</option>
              <option value="price-asc">السعر: الأقل أولاً</option>
              <option value="price-desc">السعر: الأعلى أولاً</option>
            </select>
          </div>
        </aside>

        {/* Products */}
        <div className="products-main">
          <div className="products-count">
            <span>يعرض {filtered.length} منتج</span>
          </div>
          {filtered.length > 0 ? (
            <div className="products-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} navigate={navigate} categories={categories} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>🔍</span>
              <p>لا توجد منتجات مطابقة</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
