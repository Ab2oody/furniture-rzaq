import { useStore } from "../context/StoreContext";

export default function CategoriesPage({ navigate }) {
  const { categories, products } = useStore();

  return (
    <div className="categories-page">
      <div className="page-hero">
        <h1>التصنيفات</h1>
        <p>اكتشف تشكيلتنا المتنوعة من الأثاث</p>
      </div>

      <div className="categories-full-grid">
        {categories.map(cat => {
          const catProducts = products.filter(p => p.category === cat.id);
          const preview = catProducts[0];
          return (
            <div
              key={cat.id}
              className="category-full-card"
              onClick={() => navigate("products-by-category", cat.id)}
            >
              <div className="cat-full-image">
                {preview ? (
                  <img src={preview.images[0]} alt={cat.name} />
                ) : (
                  <div className="cat-placeholder">{cat.icon}</div>
                )}
                <div className="cat-overlay">
                  <span>{cat.icon}</span>
                </div>
              </div>
              <div className="cat-full-info">
                <h2>{cat.name}</h2>
                <span>{catProducts.length} منتج</span>
                <button className="btn-primary">تصفح الآن</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
