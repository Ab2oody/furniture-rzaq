import { getImageUrl } from "../api";

export default function ProductCard({ product, navigate, categories }) {
  const category = categories?.find(c => c.id === product.category_id);
  const primaryImg = product.images?.find(i => i.is_primary) || product.images?.[0];
  const formatPrice = (price) => new Intl.NumberFormat("ar-IQ").format(price) + " د.ع";

  return (
    <div className="product-card" onClick={() => navigate("product", product)}>
      <div className="product-image-wrap">
        {primaryImg ? (
          <img src={getImageUrl(primaryImg.url)} alt={product.name} loading="lazy" />
        ) : (
          <div className="no-image">لا توجد صورة</div>
        )}
        {!product.in_stock && <span className="out-of-stock-badge">نفذ المخزون</span>}
        {product.featured && <span className="featured-badge">مميز</span>}
        <div className="product-overlay">
          <button className="view-btn">عرض التفاصيل</button>
        </div>
      </div>
      <div className="product-info">
        {category && <span className="product-category">{category.icon} {category.name}</span>}
        <h3>{product.name}</h3>
        <p className="product-desc">{(product.description || "").substring(0, 80)}{product.description?.length > 80 ? "..." : ""}</p>
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button
            className="contact-btn"
            onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/964${product.whatsapp || "7801234567"}?text=أريد الاستفسار عن ${product.name}`); }}
          >
            استفسار
          </button>
        </div>
      </div>
    </div>
  );
}
