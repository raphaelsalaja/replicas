import { type NextRequest, NextResponse } from "next/server";
import { defaultStyle, isStyleId } from "@/lib/styles";

// Pages live under a style, but the address leaves it out and the cookie says which one to show. A link can pick a
// style with `?style=`. The older links that start with one still work.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [, first, ...rest] = url.pathname.split("/");
  const legacy = isStyleId(first);
  const picked = legacy ? first : url.searchParams.get("style");

  if (isStyleId(picked)) {
    if (legacy) url.pathname = `/${rest.join("/")}`;
    url.searchParams.delete("style");
    const response = NextResponse.redirect(url);
    response.cookies.set("style", picked, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return response;
  }

  // The comparison shows every style, so it is the same page whichever was picked last.
  if (first === "all") {
    url.pathname = `/${defaultStyle}${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  const cookie = request.cookies.get("style")?.value;
  url.pathname = `/${isStyleId(cookie) ? cookie : defaultStyle}${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|styles/|md/|skills/|.*\\..*).*)"],
};
