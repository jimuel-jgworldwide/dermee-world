import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MissionBanner } from "../site-components";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return <main>
    <section className="about-intro page-width"><h1>About Us</h1><p>Get to know the inspiration behind Dermee and our approach to everyday skin care.</p><Image src="/figma/flower-transparent.png" alt="Yellow flower" width={340} height={472} /></section>
    <MissionBanner />
    <section className="page-width story-row"><div className="story-panel"><h2>Our story</h2><p>This space is ready for Dermee’s founder story, ingredients, and brand values. Copy from the wireframe can be replaced with approved brand content.</p></div><Image src="/figma/founder.png" alt="Portrait from the supplied wireframe" width={527} height={633} /></section>
    <section className="page-width story-row"><Image src="/figma/founder.png" alt="Portrait from the supplied wireframe" width={527} height={633} /><div className="story-panel story-panel-light"><h2>Made with care</h2><p>Tell visitors what makes the collection special, how products are made, and what guides the choices behind them.</p></div></section>
    <section className="contact-panel page-width"><h2>Contact us</h2><p>Have a question or comment? We’d be happy to hear from you.</p><Link className="button button-dark" href="/contact">Get in touch</Link></section>
  </main>;
}
