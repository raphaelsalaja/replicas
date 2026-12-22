import "../../fixture.css";
import { notFound } from "next/navigation";
import { Document } from "@/components/document";
import { isStyleId, styleIds } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

export default async function FixtureLayout({ children, params }: LayoutProps<"/[style]">) {
  const { style } = await params;
  if (!isStyleId(style)) notFound();

  return (
    <Document style={style} dressed>
      {children}
    </Document>
  );
}
