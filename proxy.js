import { NextResponse } from "next/server";
import { canonicalPath } from "./app/canonical.mjs";
import { SITE_URL } from "./app/publication.mjs";

export function proxy(request) {
  const host = request.headers.get("host")?.split(":")[0].toLowerCase();
  const production = host === "theglamgaze.com" || host === "www.theglamgaze.com";
  const url = request.nextUrl;
  const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0] ?? url.protocol.slice(0, -1);
  const changeOrigin = production && (host !== "www.theglamgaze.com" || protocol !== "https");
  const path = canonicalPath(url.pathname);
  if (!changeOrigin && path === url.pathname) return NextResponse.next();

  const destination = new URL(production ? SITE_URL : url.origin);
  destination.pathname = path;
  destination.search = url.search;
  return NextResponse.redirect(destination, 308);
}

export const config = { matcher: ["/((?!_next/|api/).*)"] };
