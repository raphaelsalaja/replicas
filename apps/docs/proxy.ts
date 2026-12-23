import { type NextRequest, NextResponse } from "next/server";
import { defaultStyle, isStyleId } from "@/lib/styles";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [, first, ...rest] = url.pathname.split("/");

  if (isStyleId(first)) {
    url.pathname = `/${rest.join("/")}`;
    const response = NextResponse.redirect(url);
    response.cookies.set("style", first, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return response;
  }

  // These pages show every app, so they're built once.
  if (["", "all", "apps"].includes(first)) {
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
