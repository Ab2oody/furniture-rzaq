import { useState, useEffect } from "react";
import AdminProducts from "./AdminProducts";
import AdminCategories from "./AdminCategories";
import AdminSettings from "./AdminSettings";
import AdminLogin from "./AdminLogin";
import { useStore } from "../context/StoreContext";
import { authAPI } from "../api";

export default function AdminLayout({ navigate }) {
  const [activeTab, setActiveTab] = useState("products");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const { products, categories } = useStore();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) { setChecking(false); return; }
    authAPI.verify()
      .then(() => setIsAuthenticated(true))
      .catch(() => { authAPI.logout(); })
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"100vh", background:"#0f0e0c", color:"#c9a84c", fontSize:"18px", direction:"rtl" }}>
        جاري التحقق...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  const handleLogout = () => {
    authAPI.logout();
    setIsAuthenticated(false);
  };

  const tabs = [
    { id: "products", label: "المنتجات", icon: "📦", count: products.length },
    { id: "categories", label: "التصنيفات", icon: "🗂️", count: categories.length },
    { id: "settings", label: "الإعدادات", icon: "⚙️" },
  ];

  return (
    <div className="admin-layout" dir="rtl">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>◈</span>
          <div>
            <span className="admin-brand-name">لوحة التحكم</span>
            <span className="admin-brand-sub">Admin Panel</span>
          </div>
        </div>
        <nav className="admin-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`admin-nav-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.count !== undefined && <span className="nav-count">{tab.count}</span>}
            </button>
          ))}
        </nav>
        <button className="admin-exit-btn" onClick={() => navigate("home")}>← العودة للموقع</button>
        <button className="admin-logout-btn" onClick={handleLogout}>🔒 تسجيل الخروج</button>
      </aside>
      <main className="admin-main">
        <div className="admin-topbar">
          <h1>{tabs.find(t => t.id === activeTab)?.label}</h1>
        </div>
        <div className="admin-content">
          {activeTab === "products" && <AdminProducts />}
          {activeTab === "categories" && <AdminCategories />}
          {activeTab === "settings" && <AdminSettings />}
        </div>
      </main>
    </div>
  );
}
