import { useStore } from "../context/StoreContext";

export default function Footer({ navigate }) {
  const { storeInfo } = useStore();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="footer-logo-icon">◈</span>
          <h3>{storeInfo.name}</h3>
          <p>{storeInfo.tagline}</p>
          <div className="footer-socials">
            <a href={storeInfo.facebook} className="social-btn">
              ف
            </a>
            <a href={storeInfo.instagram} className="social-btn">
              إ
            </a>
            <a
              href={`https://wa.me/${storeInfo.whatsapp}`}
              className="social-btn"
            >
              و
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h4>روابط سريعة</h4>
          <button onClick={() => navigate("home")}>الرئيسية</button>
          <button onClick={() => navigate("products")}>المنتجات</button>
          <button onClick={() => navigate("categories")}>التصنيفات</button>
          <button onClick={() => navigate("about")}>من نحن</button>
          <button onClick={() => navigate("contact")}>تواصل معنا</button>
        </div>

        <div className="footer-contact">
          <h4>تواصل معنا</h4>
          <p>📍 {storeInfo.address}</p>
          <p>📞 {storeInfo.phone}</p>
          <p>📧 {storeInfo.email}</p>
          <p>🕐 {storeInfo.workHours}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} معرض {storeInfo.name} - جميع الحقوق
          محفوظة
        </p>
      </div>
    </footer>
  );
}
