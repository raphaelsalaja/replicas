import "../../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Document } from "@/components/document";
import { Sidebar } from "@/components/sidebar";
import { SiteFooter } from "@/components/site-footer";
import { isStyleId, styleIds } from "@/lib/styles";

export const metadata: Metadata = {
  title: {
    template: "%s · Replicas",
    default: "Replicas",
  },
};

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

export default async function DocsLayout({ children, params }: LayoutProps<"/[style]">) {
  const { style } = await params;
  if (!isStyleId(style)) notFound();

  return (
    <Document style={style}>
      <div className="shell">
        <Sidebar style={style} />
        <div className="page">{children}</div>
        <SiteFooter />
      </div>
    </Document>
  );
}
