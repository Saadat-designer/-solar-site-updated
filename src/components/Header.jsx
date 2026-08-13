import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Globe, Cloud, Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import "./component.css";

const NAV_ITEMS = ["Products", "Solution", "IntegAlliance", "Resources", "About Solinteg", "Community"];
const ITEMS_WITH_DROPDOWN = ["Products", "Solution", "Resources"];

// path for every nav item (dropdown items ke liye ye tab kaam aayega jab user seedha label pe click kare, ya "Explore All" jaisi links ke liye)
const NAV_PATHS = {
  Products: "/products",
  Solution: "/solution",
  IntegAlliance: "/integ-alliance",
  Resources: "/resources",
  "About Solinteg": "/about",
  Community: "/community",
};

const PRODUCTS_SIDEBAR = ["Integ M", "Integ O", "Integ R", "Integ E", "IntegOne", "Explore All"];

const GEN2_PRODUCTS = [
  { name: "M2HT 5-10kW", badge: "NEW" },
  { name: "M2HS 3-6kW", badge: null },
  { name: "M2HT 25-50kW", badge: null },
];

const GEN1_PRODUCTS = [
  { name: "Integ HS 3-6kW", badge: null },
  { name: "Integ HT 5-10kW", badge: null },
  { name: "Integ HT 25-50kW", badge: null },
];

const SOLUTION_ITEMS = ["IntegEco Home", "IntegEco Business"];
const RESOURCES_LINKS = ["DownLoad", "News & Blog", "Case Study"];

const Header = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${isSticky ? "header-sticky" : ""}`}>
      <div className="header-bar">
        <Link to="/" className="header-logo">
          <span className="logo-icon" />
          <span className="logo-text">SOLINTEG</span>
        </Link>

        {/* Desktop nav */}
        <nav className="header-nav desktop-only" onMouseLeave={() => setOpenMenu(null)}>
          {NAV_ITEMS.map((item) => (
            <div key={item} className="nav-item-wrap" onMouseEnter={() => setOpenMenu(item)}>
              <Link
                to={NAV_PATHS[item] || "/"}
                className={`nav-item ${openMenu === item ? "active" : ""}`}
                onClick={() => setOpenMenu(null)}
              >
                {item}
                {item === "Community" && <span className="new-badge">NEW</span>}
                {ITEMS_WITH_DROPDOWN.includes(item) && (
                  <ChevronDown size={14} className={`chevron ${openMenu === item ? "rotated" : ""}`} />
                )}
              </Link>
            </div>
          ))}

          {openMenu && ITEMS_WITH_DROPDOWN.includes(openMenu) && (
            <div className="dropdown-panel" onMouseEnter={() => setOpenMenu(openMenu)}>
              <div className="dropdown-inner">
                <DropdownContent menu={openMenu} onNavigate={() => setOpenMenu(null)} />
              </div>
            </div>
          )}
        </nav>

        <div className="header-actions desktop-only">
          <Search size={20} className="header-icon" onClick={() => setSearchOpen(true)} />
          <Globe size={20} className="header-icon" />
          <button className="integos-btn">
            <FaWhatsapp size={23} />
          </button>
        </div>

        {/* Mobile buttons */}
        <div className="header-actions mobile-only">
          <Search size={22} className="header-icon" onClick={() => setSearchOpen(true)} />
          <Menu size={26} className="header-icon" onClick={() => setMobileOpen(true)} />
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-header">
            <span className="logo-text">SOLINTEG</span>
            <X size={24} className="header-icon" onClick={() => { setMobileOpen(false); setMobileSubmenu(null); }} />
          </div>

          <div className="mobile-menu-body">
            {!mobileSubmenu ? (
              <div className="mobile-menu-list">
                {NAV_ITEMS.map((item) =>
                  ITEMS_WITH_DROPDOWN.includes(item) ? (
                    <button
                      key={item}
                      className="mobile-menu-item"
                      onClick={() => setMobileSubmenu(item)}
                    >
                      <span>
                        {item}
                        {item === "Community" && <span className="new-badge">NEW</span>}
                      </span>
                      <ArrowRight size={18} />
                    </button>
                  ) : (
                    <Link
                      key={item}
                      to={NAV_PATHS[item] || "/"}
                      className="mobile-menu-item"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>
                        {item}
                        {item === "Community" && <span className="new-badge">NEW</span>}
                      </span>
                    </Link>
                  )
                )}
              </div>
            ) : (
              <div className="mobile-submenu">
                <button className="mobile-back-btn" onClick={() => setMobileSubmenu(null)}>
                  ← {mobileSubmenu}
                </button>
                <DropdownContent menu={mobileSubmenu} onNavigate={() => { setMobileOpen(false); setMobileSubmenu(null); }} />
              </div>
            )}
          </div>

          <div className="btn-wrap">
            <button className="integos-btn mobile-integos-btn">
              <Cloud size={15} />
              IntegOS
            </button>
            <button className="audit-btn">
              Contact Us
              <span className="icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div className="search-overlay">
          <button className="search-close" onClick={() => setSearchOpen(false)}>
            <X size={26} />
          </button>
          <div className="search-box">
            <Search size={20} className="header-icon" />
            <input autoFocus type="text" placeholder="Search products, solutions, resources..." className="search-input" />
          </div>
        </div>
      )}
    </header>
  );
};

function DropdownContent({ menu, onNavigate }) {
  const [activeSidebar, setActiveSidebar] = useState("Integ M");

  if (menu === "Products") {
    return (
      <div className="products-menu">
        <div className="products-sidebar">
          {PRODUCTS_SIDEBAR.map((label) =>
            label === "Explore All" ? (
              <Link
                key={label}
                to="/products"
                className={`sidebar-btn ${activeSidebar === label ? "active" : ""}`}
                onClick={onNavigate}
              >
                {label}
                <ArrowRight size={16} className="sidebar-arrow" />
              </Link>
            ) : (
              <button
                key={label}
                onMouseEnter={() => setActiveSidebar(label)}
                onClick={() => setActiveSidebar(label)}
                className={`sidebar-btn ${activeSidebar === label ? "active" : ""}`}
              >
                {label}
                {activeSidebar === label && <ArrowRight size={16} className="sidebar-arrow" />}
              </button>
            )
          )}
        </div>

        <div className="products-grid-wrap">
          <p className="products-label">Gen 2 product</p>
          <div className="products-grid">
            {GEN2_PRODUCTS.map((p) => (
              <ProductCard key={p.name} product={p} onNavigate={onNavigate} />
            ))}
          </div>
          <p className="products-label">Gen 1 product</p>
          <div className="products-grid">
            {GEN1_PRODUCTS.map((p) => (
              <ProductCard key={p.name} product={p} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (menu === "Solution") {
    return (
      <div className="solution-menu">
        <p className="solution-text">
          Tailored solutions for every need — from households to enterprises, cities to remote communities.
        </p>
        <div className="solution-cards">
          {SOLUTION_ITEMS.map((title) => (
            <Link key={title} to="/solution" className="solution-card" onClick={onNavigate}>
              <span className="solution-title">{title}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (menu === "Resources") {
    return (
      <div className="resources-menu">
        {RESOURCES_LINKS.map((label) => (
          <Link key={label} to="/resources" className="resources-link" onClick={onNavigate}>
            {label}
          </Link>
        ))}
      </div>
    );
  }

  return null;
}

function ProductCard({ product, onNavigate }) {
  return (
    <Link to="/products" className="product-card" onClick={onNavigate}>
      <div className="product-thumb">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <div className="product-icon" />
      </div>
      <p className="product-name">{product.name}</p>
    </Link>
  );
}

export default Header;