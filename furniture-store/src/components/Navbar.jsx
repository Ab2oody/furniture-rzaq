import { useState } from "react";
import { useStore } from "../context/StoreContext";

export default function Navbar({ currentPage, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { storeInfo } = useStore();

  const links = [
    { id: "home", label: "الرئيسية" },
    { id: "products", label: "المنتجات" },
    { id: "categories", label: "التصنيفات" },
    { id: "contact", label: "تواصل معنا" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => navigate("home")}>
          <span className="logo-icon">◈</span>
          <div className="logo-text">
            <span className="logo-main">{storeInfo.name}</span>
            <span className="logo-sub">للأثاث الفاخر</span>
          </div>
        </div>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map(link => (
            <button
              key={link.id}
              className={`nav-link ${currentPage === link.id ? "active" : ""}`}
              onClick={() => { navigate(link.id); setMenuOpen(false); }}
            >
              {link.label}
            </button>
          ))}
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
