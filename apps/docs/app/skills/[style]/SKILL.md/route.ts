import type { NextRequest } from "next/server";
import { skillMarkdown } from "@/lib/markdown";
import { markdown } from "@/lib/respond";
import { isStyleId } from "@/lib/styles";

export async function GET(request: NextRequest, { params }: RouteContext<"/skills/[style]/SKILL.md">) {
  const { style } = await params;
  if (!isStyleId(style)) return new Response("Not found", { status: 404 });
  return markdown(await skillMarkdown(style, request.nextUrl.origin));
}
