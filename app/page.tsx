import Link from "next/link";
import Image from "next/image";
import { CategoryCards, MissionBanner, ProductCard, Values } from "./site-components";
import { featuredProducts } from "./site-data";

export default function HomePage() {
  return (
    <main>
      <section className="hero page-width" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">Glowing skin, naturally</h1>
          <p>Indulge in plant-based skin care for naturally radiant results.</p>
          <Link className="button button-dark" href="/shop">Shop now</Link>
        </div>
        <Image className="hero-image" src="/figma/hero-soap.png" alt="Dermee green soap with flowers and citrus" width={750} height={633} priority />
      </section>
      <section className="page-width section-space" aria-labelledby="trusted-title">
        <div className="section-heading"><h2 id="trusted-title">Shop our most trusted formulas</h2><Link href="/shop">View all products <span aria-hidden="true">↗</span></Link></div>
        <div className="product-grid">{featuredProducts.slice(0, 2).map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      </section>
      <MissionBanner />
      <section className="page-width editorial-grid section-space" aria-label="Featured products">
        <div className="editorial-stack"><ProductCard product={featuredProducts[0]} /><ProductCard product={featuredProducts[1]} /></div>
        <Link href="/shop/english-bloom-single" className="editorial-feature">
          <Image src="/figma/hero-soap.png" alt="Dermee bar soap" width={855} height={855} />
          <span className="editorial-feature-caption"><strong>English Bloom</strong><span>Shop bar soap <span aria-hidden="true">↗</span></span></span>
        </Link>
      </section>
      <Values />
      <CategoryCards />
    </main>
  );
}
