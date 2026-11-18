import { stylesheet } from "@/lib/stylesheet";
import { isStyleId, styleIds } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ file: `${style}.css` }));

export async function GET(_: Request, { params }: RouteContext<"/styles/[file]">) {
  const style = (await params).file.replace(/\.css$/, "");
  if (!isStyleId(style)) return new Response("Not found", { status: 404 });
  return new Response(await stylesheet(style), { headers: { "Content-Type": "text/css; charset=utf-8" } });
}
