import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return <main className="page-width">
    <div className="page-heading"><h1>Blog</h1><p>Stories and skin care notes from Dermee. Article content below is a placeholder for the finished blog.</p></div>
    <div className="blog-grid">{Array.from({ length: 4 }, (_, index) => <Link className="blog-card" href="/blog/skin-care-notes" key={index}><Image src="/figma/blog-feature.png" alt="Skin care product being held in a portrait" width={565} height={290} /><div><h2>Skin care notes</h2><time dateTime="2026-07-07">July 7, 2026</time><p>A place for product stories, routines, and skin care inspiration. Read the sample article to see the article layout.</p></div></Link>)}</div>
  </main>;
}
