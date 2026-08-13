// src/data/products.js
// Single source of truth for the product catalog. Both the Products
// listing page and the ProductDetail page import from here, so data
// never goes out of sync. Every item gets a stable, URL-safe `id`
// (used as the /products/:id route param) generated automatically.

function slugify(...parts) {
  return parts
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const rawCategories = [
  {
    title: "PylonTech",
    logo: "/imgs/pylontech.png",
    sub: "Energy Storage",
    items: [
      { model: "Pylontech", range: "1", img: "/imgs/pylontech-1.png" },
      { model: "Pylontech", range: "2", img: "/imgs/pylontech-2.png" },
    ],
  },
  {
    title: "Solis",
    logo: "/imgs/solis.png",
    sub: "Solar Inverter",
    items: [
      { model: "Solis", range: "1", img: "/imgs/solis-1.png" },
      { model: "Solis", range: "2", img: "/imgs/solis-2.png" },
      { model: "Solis", range: "3", img: "/imgs/solis-3.png" },
      { model: "Solis", range: "4", img: "/imgs/solis-4.png" },
    ],
  },
  {
    title: "Goodwe",
    logo: "/imgs/goodwe.png",
    sub: "Solar Inverter",
    items: [
      { model: "Goodwe", range: "1", img: "/imgs/goodwe-1.png" },
      { model: "Goodwe", range: "2", img: "/imgs/goodwe-2.png" },
      { model: "Goodwe", range: "3", img: "/imgs/goodwe-3.png" },
      { model: "Goodwe", range: "4", img: "/imgs/goodwe-4.png" },
      { model: "Goodwe", range: "5", img: "/imgs/goodwe-5.png" },
      { model: "Goodwe", range: "6", img: "/imgs/goodwe-6.png" },
    ],
  },
  {
    title: "AlpSolar",
    logo: "/imgs/alpsolar.png",
    sub: "Solar Inverter",
    items: [
      { model: "AlpSolar", range: "1", img: "/imgs/alpsolar-1.png" },
      { model: "AlpSolar", range: "2", img: "/imgs/alpsolar-2.png" },
      { model: "AlpSolar", range: "3", img: "/imgs/alpsolar-3.png" },
      { model: "AlpSolar", range: "4", img: "/imgs/alpsolar-4.png" },
      { model: "AlpSolar", range: "5", img: "/imgs/alpsolar-5.png" },
      { model: "AlpSolar", range: "6", img: "/imgs/alpsolar-6.png" },
    ],
  },
];

// Attach a stable id + back-reference to the parent category on every item.
export const categories = rawCategories.map((cat) => ({
  ...cat,
  items: cat.items.map((item) => ({
    ...item,
    id: slugify(cat.title, item.model, item.range),
    category: cat.title,
    categorySub: cat.sub,
    categoryLogo: cat.logo,
  })),
}));

// Flat list — handy for the detail page, related products, search, etc.
export const allProducts = categories.flatMap((cat) => cat.items);

export function getProductById(id) {
  return allProducts.find((p) => p.id === id) || null;
}

export function getRelatedProducts(product, limit = 3) {
  if (!product) return [];
  return allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
