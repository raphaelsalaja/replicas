import { type NextRequest, NextResponse } from "next/server";
import { defaultStyle, isStyleId, styledPath } from "@/lib/styles";

// The style is the first part of every path. One without it goes to the last style used.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (isStyleId(url.pathname.split("/")[1])) return NextResponse.next();

  const last = request.cookies.get("style")?.value;
  const home = url.pathname === "/";
  url.pathname = styledPath(isStyleId(last) ? last : defaultStyle, url.pathname);
  return home ? NextResponse.rewrite(url) : NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/|styles/|md/|skills/|.*\\..*).*)"],
};
