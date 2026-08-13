import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById, getRelatedProducts } from "../data/products";
import { deviceIcon, panelIcon } from "../utils/productIcons";
import "../components/component.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const related = getRelatedProducts(product, 3);

  const svgFor = (p, fill) => {
    const useIcon = p?.icon === "panel";
    return useIcon ? panelIcon(fill) : deviceIcon(fill);
  };

  return (
    <>

      <div className="pd-root">
        <div className="container">
          <div className="pd-breadcrumb">
            <Link to="/">Home</Link>
            <span className="pd-crumb-sep">/</span>
            <Link to="/products">Products</Link>
            {product && (
              <>
                <span className="pd-crumb-sep">/</span>
                <span className="pd-crumb-current">
                  {product.model} {product.range}
                </span>
              </>
            )}
          </div>

          {!product ? (
            <div className="pd-not-found">
              <h2>Product not found</h2>
              <p>The product you're looking for doesn't exist or may have been removed.</p>
              <Link to="/products" className="pd-cta-btn" style={{ textDecoration: "none" }}>
                Back to Products
              </Link>
            </div>
          ) : (
            <>
              <div className="pd-section">
                <div className="pd-grid">
                  {product.img ? (
                    <div className="pd-visual">
                      <img src={product.img} alt={`${product.model} ${product.range}`} />
                    </div>
                  ) : (
                    <div
                      className="pd-visual"
                      dangerouslySetInnerHTML={{ __html: svgFor(product, "#f0975a") }}
                    />
                  )}

                  <div>
                    <span className="pd-badge">{product.category}</span>
                    <h1 className="pd-title">
                      {product.model} <span>{product.range}</span>
                    </h1>
                    <p className="pd-tagline">{product.categorySub}</p>

                    <div className="pd-specs-card">
                      <div className="pd-specs-row">
                        <span className="pd-specs-label">Model</span>
                        <span className="pd-specs-value">{product.model}</span>
                      </div>
                      <div className="pd-specs-row">
                        <span className="pd-specs-label">Range</span>
                        <span className="pd-specs-value">{product.range}</span>
                      </div>
                      <div className="pd-specs-row">
                        <span className="pd-specs-label">Category</span>
                        <span className="pd-specs-value">{product.category}</span>
                      </div>
                      <div className="pd-specs-row">
                        <span className="pd-specs-label">Type</span>
                        <span className="pd-specs-value">{product.categorySub}</span>
                      </div>
                    </div>

                    <div className="pd-cta-row">
                      <button type="button" className="pd-cta-btn">
                        Request Quote
                      </button>
                      <button
                        type="button"
                        className="pd-cta-outline"
                        onClick={() => navigate("/products")}
                      >
                        Back to Products
                      </button>
                    </div>
                  </div>
                </div>

                {related.length > 0 && (
                  <div className="pd-related">
                    <h2 className="pd-related-heading">
                      More from {product.category}
                    </h2>
                    <div className="pd-related-grid">
                      {related.map((r) => (
                        <Link key={r.id} to={`/products/${r.id}`} className="pd-related-card">
                          {r.img ? (
                            <img src={r.img} alt={`${r.model} ${r.range}`} />
                          ) : (
                            <div
                              dangerouslySetInnerHTML={{ __html: svgFor(r, "#f0975a") }}
                            />
                          )}
                          <div className="pd-related-name">
                            {r.model} <span>{r.range}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
