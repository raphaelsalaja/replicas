import "@replicas/linear/styles.css";
import "@replicas/geist/styles.css";
import "@replicas/palermo/styles.css";
import "@replicas/cursor/styles.css";
import "@replicas/codex/styles.css";
import "@replicas/interfere/styles.css";
import "@replicas/github/styles.css";
import "@replicas/stripe/styles.css";
import "@replicas/supabase/styles.css";
import "@replicas/resend/styles.css";
import "@replicas/raycast/styles.css";
import "@replicas/notion/styles.css";
import "@replicas/figma/styles.css";
import "@replicas/dia/styles.css";
import "./globals.css";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";
import { StyleProvider } from "@/components/style-provider";
import { defaultStyle, isStyleId } from "@/lib/styles";

export const metadata: Metadata = {
  title: {
    template: "%s · Replicas",
    default: "Replicas",
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const store = await cookies();
  const requested = store.get("style")?.value;
  const style = isStyleId(requested) ? requested : defaultStyle;
  const theme = store.get("theme")?.value === "dark" ? "dark" : "light";

  return (
    <html lang="en" data-style={style} data-theme={theme}>
      <body>
        <StyleProvider initialStyle={style} initialTheme={theme}>
          <div className="shell">
            <Sidebar />
            {children}
          </div>
        </StyleProvider>
      </body>
    </html>
  );
}
