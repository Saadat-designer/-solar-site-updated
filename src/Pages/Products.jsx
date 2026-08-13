import React from "react";
import { Link } from "react-router-dom";
import { categories } from "../data/products";
import "../components/component.css";

// -----------------------------------------------------------------------
// Integ Product Range — product listing page.
// Styles live in ./Products.css (scoped via unique "ipr-" class names).
// Data comes from src/data/products.js (single source of truth shared
// with the ProductDetail page) so every card's id lines up with the
// /products/:id route.
// -----------------------------------------------------------------------

// Fallback vector icons for items that don't have a real product photo.
// Pass icon: "panel" on an item to use the panel variant instead of device.
function DeviceIcon({ fill }) {
  return (
    <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="5" width="100" height="130" rx="10" fill={fill} stroke="rgba(255,255,255,0.15)" />
      <rect x="25" y="20" width="70" height="35" rx="4" fill="rgba(255,255,255,0.15)" />
      <circle cx="60" cy="90" r="10" fill="rgba(255,255,255,0.3)" />
      <rect x="30" y="110" width="60" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
    </svg>
  );
}

function PanelIcon({ fill }) {
  return (
    <svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="10" width="130" height="100" rx="8" fill={fill} stroke="rgba(255,255,255,0.15)" />
      <line x1="5" y1="35" x2="135" y2="35" stroke="rgba(255,255,255,0.15)" />
      <line x1="5" y1="60" x2="135" y2="60" stroke="rgba(255,255,255,0.15)" />
      <line x1="5" y1="85" x2="135" y2="85" stroke="rgba(255,255,255,0.15)" />
      <line x1="35" y1="10" x2="35" y2="110" stroke="rgba(255,255,255,0.1)" />
      <line x1="70" y1="10" x2="70" y2="110" stroke="rgba(255,255,255,0.1)" />
      <line x1="105" y1="10" x2="105" y2="110" stroke="rgba(255,255,255,0.1)" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductCard({ item }) {
  const useIcon = item.icon === "panel";

  return (
    <div className="col-12 col-sm-6 col-lg-4 mb-4">
      <div className="ipr-product-card">
        <div className="ipr-product-model">
          {item.model} <span>{item.range}</span>
        </div>

        <div className="ipr-product-img-wrap">
          <div className="ipr-img-default">
            {item.img ? (
              <img src={item.img} alt={`${item.model} ${item.range}`} />
            ) : useIcon ? (
              <PanelIcon fill="#1f1a17" />
            ) : (
              <DeviceIcon fill="#1f1a17" />
            )}
          </div>
          <div className="ipr-img-hover">
            {item.img ? (
              <img src={item.img} alt={`${item.model} ${item.range}`} />
            ) : useIcon ? (
              <PanelIcon fill="#e8935a" />
            ) : (
              <DeviceIcon fill="#e8935a" />
            )}
          </div>
        </div>

        {/* Click navigates to this product's detail page */}
        <Link
          to={`/products/${item.id}`}
          className="ipr-arrow-btn"
          aria-label={`View ${item.model} ${item.range} details`}
        >
          <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}

function CategorySection({ category }) {
  return (
    <div className={`ipr-category-section${category.glow !== false ? " ipr-glow" : ""}`}>
      <div className="ipr-category-header">
        <img
          src={category.logo}
          alt={category.title}
          className="ipr-category-logo"
          style={category.logoHeight ? { height: category.logoHeight } : undefined}
        />
        <span className="ipr-category-sub">{category.sub}</span>
      </div>
      <div className="row">
        {category.items.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <div className="ipr-page">

      <div className="container">
        {categories.map((cat) => (
          <CategorySection key={cat.title} category={cat} />
        ))}
      </div>
    </div>
  );
}
