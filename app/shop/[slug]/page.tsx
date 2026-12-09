import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard, Values } from "../../site-components";
import { featuredProducts } from "../../site-data";
import { AddToCartButton } from "../../cart-actions";

export function generateStaticParams() { return featuredProducts.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: featuredProducts.find((product) => product.slug === slug)?.name ?? "Product" };
}

export default function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  return <Suspense fallback={<main className="page-width product-detail"><div className="product-loading" /><div><h1>Loading product…</h1><p>Preparing the product details.</p></div></main>}><ProductContent params={params} /></Suspense>;
}

async function ProductContent({ params }: { params: PageProps<"/shop/[slug]">["params"] }) {
  const { slug } = await params;
  const product = featuredProducts.find((item) => item.slug === slug);
  if (!product) notFound();
  return <main>
    <section className="page-width product-detail">
      <div className="product-detail-media"><Image className="product-detail-image" src={product.image} alt={product.name} fill sizes="(max-width: 850px) 100vw, 50vw" /></div>
      <div><Link href="/shop">← Back to Shop</Link><h1>{product.name}</h1><div className="detail-price">{product.originalPrice && <s>{product.originalPrice}</s>} {product.price} {product.badge && <span className="sale-badge" style={{ position: "static", marginLeft: 12 }}>{product.badge}</span>}</div><h2>About this product</h2><p>{product.tiktokUrl ? "Find current details, price, and availability on TikTok Shop." : "More product details are coming soon."}</p><div className="product-actions"><AddToCartButton slug={product.slug} />{product.tiktokUrl && <a className="button button-dark" href={product.tiktokUrl} target="_blank" rel="noopener noreferrer">Buy on TikTok Shop</a>}</div><p className="detail-note">Your bag is saved in this browser. {product.tiktokUrl && "Purchases happen on TikTok Shop."}</p></div>
    </section>
    <Values />
    <section className="page-width section-space related-products"><div className="section-heading"><h2>Other Offers</h2><Link href="/shop">Shop all</Link></div><div className="product-grid">{featuredProducts.filter((item) => item.slug !== slug).map((item) => <ProductCard key={item.slug} product={item} />)}</div></section>
  </main>;
}
