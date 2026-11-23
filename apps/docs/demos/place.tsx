"use client";

import { Button, Place } from "@replicas/ui";

const map = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 160"><rect width="480" height="160" fill="#eef0eb"/><path d="M0 52h480M0 118h480M96 0v160M248 0v160M392 0v160" stroke="#fff" stroke-width="10"/><path d="M0 86c120-20 240 30 480-6" stroke="#fff" stroke-width="16" fill="none"/><path d="M0 86c120-20 240 30 480-6" stroke="#f6d77a" stroke-width="6" fill="none"/><rect x="268" y="14" width="104" height="26" rx="4" fill="#cfe5c4"/><rect x="116" y="130" width="112" height="22" rx="4" fill="#cfe5c4"/><path d="M412 0h68v40h-68z" fill="#c9dcef"/></svg>',
)}`;

export default function PlaceDemo() {
  return (
    <Place.Root style={{ width: "100%", maxWidth: 480 }}>
      <Place.Media src={map} alt="Map around Tartine Bakery">
        <Place.Pin />
      </Place.Media>
      <Place.Content>
        <Place.Title>Tartine Bakery</Place.Title>
        <Place.Rating value={4.6} count={2140} />
        <Place.Meta>Bakery · $$ · 0.8 km</Place.Meta>
        <Place.Address>600 Guerrero St, San Francisco</Place.Address>
        <Place.Hours open>Open · Closes 7 PM</Place.Hours>
      </Place.Content>
      <Place.Actions>
        <Button variant="primary" size="small">
          Directions
        </Button>
        <Button size="small">Call</Button>
        <Button size="small">Website</Button>
      </Place.Actions>
    </Place.Root>
  );
}
