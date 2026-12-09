"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "./site-data";
import { navLinks, values } from "./site-data";
import { useCart } from "./cart-provider";

export function SiteHeader() {
  const [visible, setVisible] = useState(true);
  const { itemCount } = useCart();

  useEffect(() => {
    let previousY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - previousY;
        if (currentY < 100) setVisible(true);
        else if (Math.abs(delta) > 6) setVisible(delta < 0);
        previousY = currentY;
        frame = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <>
    <div className="announcement">Save 15% on orders over $50 ♡ Use code <strong>15OFF</strong> at checkout</div>
    <header className={`site-header${visible ? " site-header-visible" : " site-header-hidden"}`}>
      <div className="header-main page-width">
        <Link className="header-icon" href="/shop#product-search" aria-label="Search products"><Image src="/figma/icon-search.svg" alt="" width={32} height={32} /></Link>
        <Link className="brand" href="/" aria-label="Dermee home"><Image src="/figma/logo.png" alt="Dermee" width={200} height={40} priority /></Link>
        <Link className="header-icon bag-link" href="/cart" aria-label={`Shopping bag${itemCount ? `, ${itemCount} items` : ""}`}><Image src="/figma/icon-bag.svg" alt="" width={32} height={32} />{itemCount > 0 && <span className="bag-count">{itemCount}</span>}</Link>
      </div>
      <nav className="primary-nav page-width" aria-label="Main navigation">{navLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-inner page-width">
      <div className="newsletter"><h2>Get 20% off your first order</h2><p>Join our email list for exclusive offers and the latest news.</p><div className="newsletter-control"><input aria-label="Email address" type="email" placeholder="Email" disabled /><button aria-label="Newsletter signup coming soon" disabled>→</button></div><p className="newsletter-note">Newsletter signup is coming soon.</p></div>
      <div className="footer-columns">
        <div><h3>Menu</h3><Link href="/shop">Skin Care</Link><Link href="/shop">Hair Care</Link><Link href="/shop">Body Care</Link><Link href="/blog">Blog</Link><Link href="/about">About Us</Link></div>
        <div><h3>Our Store</h3><p>Find our latest updates and product information here.</p><Link href="/contact">Contact us</Link></div>
        <Image className="footer-flower" src="/figma/flower-transparent.png" alt="Yellow flower" width={115} height={160} />
        <div><h3>Our Promise</h3><p>To create high quality, plant-based products that are safe for people and the planet.</p></div>
      </div>
      <div className="footer-bottom">© 2027 Dermee. All rights reserved.</div>
    </div>
  </footer>;
}

export function ProductCard({ product }: { product: Product }) {
  return <Link className="product-card" href={`/shop/${product.slug}`}>
    <span className="product-photo"><Image src={product.image} alt={product.name} width={290} height={290} />{product.badge && <span className="sale-badge">{product.badge}</span>}</span>
    <span className="product-info"><strong>{product.name}</strong><span className="price">{product.originalPrice && <s>{product.originalPrice}</s>} {product.price}</span></span>
  </Link>;
}

export function MissionBanner() {
  return <section className="mission-banner" aria-label="Our mission"><div className="page-width"><blockquote>“Our mission is to provide high quality products that are not tested on animals and are completely safe for the environment.”</blockquote><span>Draft mission statement from the wireframe</span></div></section>;
}

export function Values() {
  return <section className="page-width values-grid section-space" aria-label="Our values">{values.map((value) => <div className="value" key={value.title}><Image src={value.image} alt="" width={90} height={90} /><h3>{value.title}</h3><p>{value.body}</p></div>)}</section>;
}

export function CategoryCards() {
  const categories = [
    { name: "Body Wash", image: "/figma/category-body-wash.png" },
    { name: "Body Oil", image: "/figma/category-body-oil.png" },
    { name: "Gift Sets", image: "/figma/category-gift-boxes.png" },
  ];
  return <section className="page-width category-grid section-space" aria-label="Shop by category">{categories.map((category) => <Link href="/shop" className="category-card" key={category.name}><Image src={category.image} alt="" width={384} height={406} /><span>{category.name}<Image src="/figma/icon-arrow.svg" alt="" width={28} height={22} /></span></Link>)}</section>;
}
