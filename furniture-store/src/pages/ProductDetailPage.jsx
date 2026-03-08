import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { getImageUrl } from "../api";

export default function ProductDetailPage({ product, navigate }) {
  const { categories, storeInfo } = useStore();
  const [activeImg, setActiveImg] = useState(0);

  if (!product) { navigate("products"); return null; }

  const category = categories.find(c => c.id === product.category_id);
  const formatPrice = (price) => new Intl.NumberFormat("ar-IQ").format(price) + " د.ع";
  const images = product.images || [];

  return (
    <div className="product-detail">
      <div className="breadcrumb">
        <button onClick={() => navigate("home")}>الرئيسية</button>
        <span>›</span>
        <button onClick={() => navigate("products")}>المنتجات</button>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      <div className="detail-grid">
        <div className="detail-images">
          <div className="main-image">
            {images[activeImg] ? (
              <img src={getImageUrl(images[activeImg].url)} alt={product.name} />
            ) : (
              <div className="no-image-large">لا توجد صورة</div>
            )}
            {!product.in_stock && <div className="out-overlay">نفذ المخزون</div>}
          </div>
          {images.length > 1 && (
            <div className="thumb-row">
              {images.map((img, i) => (
                <img key={img.id} src={getImageUrl(img.url)} alt="" className={`thumb ${i === activeImg ? "active" : ""}`} onClick={() => setActiveImg(i)} />
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          {category && <span className="detail-category">{category.icon} {category.name}</span>}
          <h1>{product.name}</h1>
          <div className="detail-price">{formatPrice(product.price)}</div>
          <div className={`stock-badge ${product.in_stock ? "in" : "out"}`}>
            {product.in_stock ? "✓ متوفر في المخزون" : "✗ نفذ المخزون"}
          </div>
          <div className="detail-divider"></div>
          <h3>الوصف</h3>
          <p className="detail-desc">{product.description}</p>
          <div className="detail-divider"></div>
          <div className="detail-actions">
            <a href={`https://wa.me/964${storeInfo.whatsapp}?text=السلام عليكم، أريد الاستفسار عن: ${product.name}`}
              target="_blank" rel="noreferrer" className="btn-whatsapp">
              <span>💬</span> استفسر عبر واتساب
            </a>
            <a href={`tel:${storeInfo.phone}`} className="btn-call">
              <span>📞</span> اتصل بنا
            </a>
          </div>
        </div>
      </div>
      <div className="detail-back">
        <button className="btn-secondary" onClick={() => navigate("products")}>← العودة للمنتجات</button>
      </div>
    </div>
  );
}
