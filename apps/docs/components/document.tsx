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
import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { ReactNode } from "react";
import type { StyleId } from "@/lib/styles";
import { themeScript } from "@/lib/theme";
import { DemoStateProvider } from "./demo-state";
import { StyleProvider } from "./style-provider";

// A `style` here is on the whole page, which only the fixtures want. Docs pages put it on each preview.
export function Document({ style, children }: { style?: StyleId; children: ReactNode }) {
  return (
    <html lang="en" data-style={style} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {style && <link rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />}
        <NuqsAdapter>
          <StyleProvider>
            <DemoStateProvider>{children}</DemoStateProvider>
          </StyleProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
