"use client";

import { ImageGallery } from "@replicas/ui";

const scene = (sky: string, far: string, near: string, sun: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><rect width="160" height="120" fill="${sky}"/><circle cx="118" cy="34" r="12" fill="${sun}"/><path d="M0 84l40-30 30 20 26-18 64 40v24H0z" fill="${far}"/><path d="M0 98l48-20 36 14 30-10 46 18v20H0z" fill="${near}"/></svg>`,
  )}`;

const images = [
  { src: scene("#f6c9a8", "#8aa58c", "#5f7f63", "#fff3e6"), alt: "Hills at sunset", source: "unsplash.com" },
  { src: scene("#bcd7ee", "#7d97b5", "#4f6b8a", "#ffffff"), alt: "Lake in the morning", source: "flickr.com" },
  { src: scene("#d9cdea", "#9c8bb8", "#6e5e8c", "#fdf2ff"), alt: "Valley at dusk", source: "pexels.com" },
  { src: scene("#f2e2b8", "#c4a86b", "#8f7440", "#fffaf0"), alt: "Desert dunes", source: "unsplash.com", more: 8 },
];

export default function ImageGalleryDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 520 }}>
      <ImageGallery.Root>
        {images.map((image) => (
          <ImageGallery.Item key={image.alt} {...image} aria-label={image.more ? `Show ${image.more} more images` : image.alt} />
        ))}
      </ImageGallery.Root>
      <ImageGallery.Caption>Landscapes for the onboarding hero</ImageGallery.Caption>
    </div>
  );
}
