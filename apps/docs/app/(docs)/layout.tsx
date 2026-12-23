import "../globals.css";
import type { Metadata } from "next";
import { Document } from "@/components/document";
import { Header } from "@/components/sidebar";

export const metadata: Metadata = {
  title: {
    template: "%s · Replicas",
    default: "Replicas",
  },
};

export default function DocsLayout({ children }: LayoutProps<"/">) {
  return (
    <Document>
      <div className="shell">
        <Header />
        {children}
      </div>
    </Document>
  );
}
