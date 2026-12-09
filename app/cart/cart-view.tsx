"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredProducts } from "../site-data";
import { useCart } from "../cart-provider";

export function CartView() {
  const { lines, hydrated, setQuantity, removeItem } = useCart();

  if (!hydrated) return <main className="page-width empty-state"><h1>Shopping bag</h1><p>Loading your saved items…</p></main>;

  const items = lines.flatMap((line) => {
    const product = featuredProducts.find((item) => item.slug === line.slug);
    return product ? [{ ...line, product }] : [];
  });

  return <main className="page-width cart-page">
    <h1>Shopping bag</h1>
    <p className="cart-intro">Your bag is saved in this browser. Complete your purchase on TikTok Shop.</p>
    {items.length === 0 ? <div className="cart-empty"><p>Your bag is empty for now.</p><Link className="button button-dark" href="/shop">Browse products</Link></div> : <>
      <div className="cart-list">{items.map(({ slug, variantId, quantity, product }) => <article className="cart-row" key={`${slug}:${variantId}`}>
        <Link className="cart-thumb" href={`/shop/${slug}`}><Image src={product.image} alt={product.name} width={120} height={120} /></Link>
        <div className="cart-product-copy"><Link href={`/shop/${slug}`}><h2>{product.name}</h2></Link><p>{product.price}</p>
          <div className="cart-quantity" aria-label={`Quantity for ${product.name}`}>
            <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(slug, variantId, quantity - 1)}>−</button>
            <span>{quantity}</span>
            <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(slug, variantId, quantity + 1)}>+</button>
          </div>
          <button className="cart-remove" type="button" onClick={() => removeItem(slug, variantId)}>Remove</button>
        </div>
        <div className="cart-purchase">{product.tiktokUrl
          ? <a className="button button-dark" href={product.tiktokUrl} target="_blank" rel="noopener noreferrer">Buy on TikTok Shop</a>
          : <span className="cart-unavailable">TikTok Shop link coming soon</span>}</div>
      </article>)}</div>
      <p className="cart-note">Your bag is a saved list. Ordering, payment, and delivery are handled by TikTok Shop.</p>
    </>}
  </main>;
}
