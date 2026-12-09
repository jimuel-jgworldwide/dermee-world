import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./site-components";
import { CartProvider } from "./cart-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Dermee | Naturally radiant skin care", template: "%s | Dermee" },
  description: "Explore Dermee skin care, body care, and the stories behind the collection.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body><CartProvider><SiteHeader />{children}<SiteFooter /></CartProvider></body></html>;
}
