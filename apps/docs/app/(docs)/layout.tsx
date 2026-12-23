import "../globals.css";
import type { Metadata } from "next";
import { Document } from "@/components/document";
import { Sidebar } from "@/components/sidebar";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    template: "%s · Replicas",
    default: "Replicas",
  },
};

// Sits above [style], so switching style swaps the page and leaves the sidebar as it was.
export default function DocsLayout({ children }: LayoutProps<"/">) {
  return (
    <Document>
      <div className="shell">
        <Sidebar />
        <div className="page">{children}</div>
        <SiteFooter />
      </div>
    </Document>
  );
}
