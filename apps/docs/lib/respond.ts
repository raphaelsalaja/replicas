import type { NextRequest } from "next/server";
import { defaultStyle, isStyleId } from "./styles";

export const markdown = (body: string) =>
  new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });

export function requestStyle(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get("style") ?? request.cookies.get("style")?.value;
  return isStyleId(requested ?? undefined) ? requested : defaultStyle;
}
