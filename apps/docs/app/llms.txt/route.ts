import type { NextRequest } from "next/server";
import { llmsTxt } from "@/lib/markdown";
import { markdown } from "@/lib/respond";

export async function GET(request: NextRequest) {
  return markdown(await llmsTxt(request.nextUrl.origin));
}
