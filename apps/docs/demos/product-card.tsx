"use client";

import { ProductCard } from "@replicas/ui";

const lens = (length: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="#fff"/><g transform="translate(80 80)"><rect x="${-length / 2}" y="-34" width="${length}" height="68" rx="8" fill="#1c1c1e"/><rect x="${-length / 2 + 6}" y="-38" width="10" height="76" rx="3" fill="#2c2c2e"/><rect x="${length / 2 - 18}" y="-36" width="14" height="72" rx="3" fill="#3a3a3c"/><g fill="#48484a">${Array.from({ length: Math.floor(length / 6) }, (_, i) => `<rect x="${-length / 2 + 22 + i * 4}" y="-34" width="1.5" height="68"/>`).join("")}</g></g></svg>`,
  )}`;

const products = [
  { title: "Prime 20mm f/2.8 Lens", src: lens(48), rating: 5, count: 1, price: "€142.95", was: "€189.00", seller: "Pergear", badge: "Biggest discount" },
  { title: "Prime 56mm f/1.7 Lens", src: lens(72), rating: 4.6, count: 128, price: "€219.00", seller: "Simply Shopping" },
  { title: "Prime 33mm f/1.4 Lens", src: lens(64), price: "€223.12", seller: "Meike" },
];

export default function ProductCardDemo() {
  return (
    <ProductCard.List style={{ width: "100%", maxWidth: 640 }}>
      {products.map((product) => (
        <ProductCard.Root key={product.title} href="#product">
          <ProductCard.Media src={product.src} alt="">
            {product.badge ? <ProductCard.Badge>{product.badge}</ProductCard.Badge> : null}
          </ProductCard.Media>
          <ProductCard.Body>
            <ProductCard.Title>{product.title}</ProductCard.Title>
            {product.rating ? <ProductCard.Rating value={product.rating} count={product.count} /> : null}
            <ProductCard.Price>
              {product.price}
              {product.was ? <ProductCard.OriginalPrice>{product.was}</ProductCard.OriginalPrice> : null}
            </ProductCard.Price>
            <ProductCard.Seller icon={product.seller.charAt(0)}>{product.seller}</ProductCard.Seller>
          </ProductCard.Body>
        </ProductCard.Root>
      ))}
    </ProductCard.List>
  );
}
