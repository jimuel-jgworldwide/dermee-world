export type Product = {
  slug: string;
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  tiktokUrl?: string;
};

const soapTiktokUrl = "https://vt.tiktok.com/ZS95qFaYP1NTc-VrCqW/";

export const featuredProducts: Product[] = [
  { slug: "english-bloom-single", name: "English Bloom", image: "/figma/product-english-bloom.png", price: "₱199.00", originalPrice: "₱399.00", badge: "Sale", tiktokUrl: soapTiktokUrl },
  { slug: "midnight-dusk-single", name: "Midnight Dusk", image: "/figma/product-midnight-dusk.png", price: "₱599.00", tiktokUrl: soapTiktokUrl },
  { slug: "english-bloom-b1t1", name: "English Bloom B1T1", image: "/figma/offer-english-bloom-b1t1.png", price: "Check price on TikTok", badge: "Best Value", tiktokUrl: soapTiktokUrl },
  { slug: "midnight-dusk-b1t1", name: "Midnight Dusk B1T1", image: "/figma/offer-midnight-dusk-b1t1.png", price: "Check price on TikTok", badge: "Best Value", tiktokUrl: soapTiktokUrl },
  { slug: "everything-body-soap", name: "Everything Body Soap", image: "/figma/product-english-bloom.png", price: "₱199.00" },
];

export const shopCatalogProducts = featuredProducts.filter((product) => product.slug !== "everything-body-soap");

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const values = [
  { title: "Vegan", body: "Our entire collection is vegan and cruelty free.", image: "/figma/icon-vegan.png" },
  { title: "Natural", body: "We only use the finest natural ingredients.", image: "/figma/icon-natural.png" },
  { title: "Recyclable", body: "All packaging is recyclable and eco conscious.", image: "/figma/icon-recyclable.png" },
  { title: "Compostable", body: "Orders are shipped with biodegradable peanuts.", image: "/figma/icon-compostable.png" },
];
