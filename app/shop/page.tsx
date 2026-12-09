import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CategoryCards } from "../site-components";
import { ShopCatalog } from "../shop-catalog";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return <main>
    <header className="page-width shop-page-heading"><h1>Shop</h1><p>Explore the Dermee collection, browse our bar soap offers, and find a favorite for your everyday routine.</p></header>
    <section className="page-width shop-catalog" aria-label="Products"><ShopCatalog /></section>
    <section className="page-width editorial-grid shop-editorial-grid" aria-label="Featured collection">
      <div className="editorial-stack"><Link className="product-card" href="/shop/english-bloom-single"><span className="product-photo"><Image src="/figma/hero-soap.png" alt="English Bloom soap with flowers and citrus" width={275} height={290} /></span><span className="product-info"><strong>English Bloom</strong><span className="price">₱199.00</span></span></Link><Link className="product-card" href="/shop/everything-body-soap"><span className="product-photo"><Image src="/figma/product-english-bloom.png" alt="Dermee body soap packaging" width={275} height={290} /></span><span className="product-info"><strong>Everything Body Soap</strong><span className="price">₱199.00</span></span></Link></div>
      <Link href="/shop/english-bloom-single" className="editorial-feature"><Image src="/figma/hero-soap.png" alt="Dermee soap bar with flowers and citrus" width={855} height={728} /><span className="editorial-feature-caption"><strong>English Bloom</strong><span>₱199.00</span></span></Link>
    </section>
    <div id="categories" className="shop-categories"><CategoryCards /></div>
  </main>;
}
