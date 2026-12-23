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
        <main className="not-found">
          <h1>Not Found</h1>
          <p>This page doesn't exist.</p>
          <a href="/">Go to the Canvas</a>
        </main>
      </body>
    </html>
  );
}
