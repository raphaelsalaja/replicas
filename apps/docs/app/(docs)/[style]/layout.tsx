import { notFound } from "next/navigation";
import { isStyleId, styleIds } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

export default async function StyleLayout({ children, params }: LayoutProps<"/[style]">) {
  const { style } = await params;
  if (!isStyleId(style)) notFound();

  return (
    <>
      <link rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      {children}
    </>
  );
}
