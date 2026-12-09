import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Contact Us" };
export default function ContactPage() {
  return <main className="page-width contact-panel"><h1>Contact us</h1><p>Have a question or comment? Email us directly:</p><a className="contact-email" href="mailto:dermeeworld@gmail.com">dermeeworld@gmail.com</a><form className="contact-form"><div><label>Name<input type="text" name="name" disabled /></label><label>Email<input type="email" name="email" disabled /></label></div><label>Phone number<input type="tel" name="phone" disabled /></label><label>Message<textarea name="message" rows={5} disabled /></label><button className="button button-dark" disabled>Send message</button></form><p className="form-note">Message sending is coming soon.</p><Link href="/about">Learn about Dermee</Link></main>;
}
