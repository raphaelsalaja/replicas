import "../globals.css";
import type { Metadata } from "next";
import { Document } from "@/components/document";

export const metadata: Metadata = {
  title: {
    template: "%s · Replicas",
    default: "Replicas",
  },
};

export default function DocsLayout({ children }: LayoutProps<"/">) {
  return <Document>{children}</Document>;
}
