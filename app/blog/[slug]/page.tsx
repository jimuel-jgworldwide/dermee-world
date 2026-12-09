import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Skin care notes" };
export function generateStaticParams() { return [{ slug: "skin-care-notes" }]; }

export default function BlogArticle({ params }: PageProps<"/blog/[slug]">) {
  return <Suspense fallback={<main className="page-width blog-article"><h1>Loading article…</h1><p>Preparing the story.</p></main>}><ArticleContent params={params} /></Suspense>;
}

async function ArticleContent({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  if (slug !== "skin-care-notes") notFound();
  return <main className="page-width blog-article"><Link href="/blog">← Back to Blog</Link><h1>Skin care notes</h1><time dateTime="2026-07-07">July 7, 2026</time><p>This sample article shows the structure of a Dermee blog post. Replace it with approved stories and editorial content when available.</p><Image src="/figma/blog-feature.png" alt="Skin care product being held in a portrait" width={1100} height={573} /><p>Here you can share a routine, product story, ingredient guide, or behind-the-scenes update. The article template is ready for headings, images, and links to related products.</p><Link className="button button-dark" href="/shop">Explore products</Link></main>;
}
