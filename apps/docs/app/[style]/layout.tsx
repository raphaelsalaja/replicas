import "@replicas/aave/fonts.css";
import "@replicas/family/fonts.css";
import "@replicas/geist/fonts.css";
import "@replicas/grok/fonts.css";
import "@replicas/interfere/fonts.css";
import "@replicas/kumo/fonts.css";
import "@replicas/laravel/fonts.css";
import "@replicas/lens/fonts.css";
import "@replicas/linear/fonts.css";
import "@replicas/mintlify/fonts.css";
import "@replicas/notion/fonts.css";
import "@replicas/palermo/fonts.css";
import "@replicas/shopify/fonts.css";
import "@replicas/stripe/fonts.css";
import "@replicas/visitors/fonts.css";
import "../globals.css";
import "../view.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Sidebar } from "@/components/sidebar";
import { SiteFooter } from "@/components/site-footer";
import { StyleProvider } from "@/components/style-provider";
import { isStyleId, styleIds } from "@/lib/styles";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: {
    template: "%s · Replicas",
    default: "Replicas",
  },
};

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

export default async function RootLayout({ children, params }: LayoutProps<"/[style]">) {
  const { style } = await params;
  if (!isStyleId(style)) notFound();

  return (
    <html lang="en" data-style={style} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <link rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
        <NuqsAdapter>
          <StyleProvider style={style}>
            <div className="shell">
              <Sidebar />
              <div className="page">{children}</div>
              <SiteFooter />
            </div>
          </StyleProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
