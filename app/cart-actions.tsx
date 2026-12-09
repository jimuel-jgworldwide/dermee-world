"use client";

import { useState } from "react";
import { useCart } from "./cart-provider";

export function AddToCartButton({ slug }: { slug: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return <div className="cart-add-action">
    <button className="button button-dark" type="button" onClick={() => { addItem(slug); setAdded(true); }}>
      Add to bag
    </button>
    <span role="status" aria-live="polite">{added ? "Added to your bag." : ""}</span>
  </div>;
}
