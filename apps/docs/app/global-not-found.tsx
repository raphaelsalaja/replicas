import "./globals.css";
import type { Metadata } from "next";
import { defaultStyle } from "@/lib/styles";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = { title: "Not Found · Replicas" };

export default function GlobalNotFound() {
  return (
    <html lang="en" data-style={defaultStyle} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="stylesheet" href={`/styles/${defaultStyle}.css`} />
      </head>
      <body>
        <main className="content">
          <h1>Not Found</h1>
          <p className="subtitle">This page doesn't exist.</p>
          <a href="/overview/quick-start">Go to Quick Start</a>
        </main>
      </body>
    </html>
  );
}
