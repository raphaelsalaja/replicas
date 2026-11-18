import { llmsTxt } from "@/lib/markdown";
import { markdown } from "@/lib/respond";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  return markdown(await llmsTxt(siteUrl));
}
