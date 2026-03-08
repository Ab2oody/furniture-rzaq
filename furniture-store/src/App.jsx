import { useState } from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CategoriesPage from "./pages/CategoriesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import AdminLayout from "./admin/AdminLayout";

const ADMIN_SECRET_PATH = "manage-2024";

function AppContent() {
  const { loading, error } = useStore();

  const getInitialPage = () => {
    const hash = window.location.hash.replace("#", "").replace("/", "");
    if (hash === ADMIN_SECRET_PATH) return "admin";
    return "home";
  };

  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const navigate = (page, data = null) => {
    if (page === "product") setSelectedProduct(data);
    if (page === "products-by-category") setSelectedCategory(data);
    setCurrentPage(page);
    if (page === "admin") window.location.hash = ADMIN_SECRET_PATH;
    else if (currentPage === "admin") window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (currentPage === "admin") {
    return <AdminLayout navigate={navigate} />;
  }

  if (loading) {
    return (
      <div className="app" dir="rtl">
        <Navbar currentPage={currentPage} navigate={navigate} />
        <div className="page-loading">
          <div className="spinner"></div>
          <span>جاري تحميل البيانات...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app" dir="rtl">
        <Navbar currentPage={currentPage} navigate={navigate} />
        <div className="error-banner">
          <p>⚠️ {error}</p>
          <p style={{ fontSize: 13, marginTop: 8, opacity: 0.7 }}>تأكد أن السيرفر يعمل على المنفذ 5000</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app" dir="rtl">
      <Navbar currentPage={currentPage} navigate={navigate} />
      <main>
        {currentPage === "home" && <HomePage navigate={navigate} />}
        {currentPage === "products" && <ProductsPage navigate={navigate} selectedCategory={selectedCategory} />}
        {currentPage === "products-by-category" && <ProductsPage navigate={navigate} selectedCategory={selectedCategory} />}
        {currentPage === "product" && <ProductDetailPage product={selectedProduct} navigate={navigate} />}
        {currentPage === "categories" && <CategoriesPage navigate={navigate} />}
        {currentPage === "about" && <AboutPage navigate={navigate} />}
        {currentPage === "contact" && <ContactPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
