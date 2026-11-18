import * as ui from "@replicas/ui";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import { getComponent, getComponents, getDemoCode, getExamples } from "@/lib/docs";
import { Variants } from "./variants";
import "./prototype.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif" });

export const metadata: Metadata = { title: "Docs Style Prototype" };

const exportName = (slug: string) => slug.replace(/(^|-)([a-z])/g, (_, __, letter: string) => letter.toUpperCase());

const exported = (slug: string, part: string) => {
  const name = exportName(slug);
  const value = (ui as Record<string, unknown>)[name];
  if (typeof value === "function") return part.startsWith(name) || part === "Root";
  return part === name || (typeof value === "object" && value !== null && part in value);
};

export default async function DocsStylePrototype({ searchParams }: { searchParams: Promise<{ slug?: string }> }) {
  const { slug: requested } = await searchParams;
  const components = await getComponents();
  const slug = components.some((component) => component.slug === requested) ? requested! : "button";
  const [doc, demoCode, examples] = await Promise.all([getComponent(slug), getDemoCode(slug), getExamples(slug)]);

  return (
    <div className={`proto ${inter.variable} ${geist.variable} ${geistMono.variable} ${serif.variable}`}>
      <Variants
        components={components.map(({ slug, title }) => ({ slug, title }))}
        doc={{ ...doc, parts: doc.parts.filter(({ name }) => exported(slug, name)) }}
        demoCode={demoCode}
        examples={examples}
      />
    </div>
  );
}
