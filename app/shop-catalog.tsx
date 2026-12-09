"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./site-components";
import { featuredProducts, shopCatalogProducts } from "./site-data";

export function ShopCatalog() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    const matches = normalized
      ? featuredProducts.filter((product) => `${product.name} ${product.slug}`.toLocaleLowerCase().includes(normalized))
      : shopCatalogProducts;
    return sort === "name" ? [...matches].sort((a, b) => a.name.localeCompare(b.name)) : matches;
  }, [query, sort]);

  return <>
    <div className="shop-toolbar">
      <div className="shop-toolbar-left">
        <div className="shop-filter-group"><span>Filter:</span>
          <details className="shop-filter"><summary>Availability</summary><p>Check current stock on TikTok Shop.</p></details>
          <details className="shop-filter"><summary>Price</summary><p>Offer prices are shown on TikTok Shop.</p></details>
        </div>
        <label className="shop-search"><span className="visually-hidden">Search products</span><input id="product-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" /></label>
      </div>
      <div className="shop-toolbar-right">
        <label>Sort by:
          <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="name">Name</option></select>
        </label>
        <span>{results.length} Products</span>
      </div>
    </div>
    {query.trim() && <p className="search-status" role="status" aria-live="polite">Search is working — {results.length} {results.length === 1 ? "result" : "results"} for “{query.trim()}”.</p>}
    {results.length
      ? <div className="product-grid shop-product-grid" id="products">{results.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      : <p className="search-empty">No products match “{query.trim()}”. Try another name.</p>}
  </>;
}
