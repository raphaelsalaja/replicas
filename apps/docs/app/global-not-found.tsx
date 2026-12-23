import "./globals.css";
import type { Metadata } from "next";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = { title: "Not Found · Replicas" };

export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="content not-found">
          <h1>Not Found</h1>
          <p className="subtitle">This page doesn't exist.</p>
          <a href="/overview/quick-start">Go to Quick Start</a>
        </main>
      </body>
    </html>
  );
}
