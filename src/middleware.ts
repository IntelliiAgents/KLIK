import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { FESTIVAL_SUSPENDED } from "@/lib/config";

export function middleware(request: NextRequest) {
  if (!FESTIVAL_SUSPENDED) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Keep landing page and unlinked organiser admin routes accessible
  if (pathname === "/" || pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Temporary redirect (307) so browsers do not permanently cache the redirect
  const homeUrl = new URL("/", request.url);
  return NextResponse.redirect(homeUrl, 307);
}

export const config = {
  matcher: [
    /*
     * Match all page routes while skipping Next.js internals and static public files.
     */
    "/((?!_next/static|_next/image|assets/|icons/|qr-codes/|screenshots/|favicon\\.ico|manifest\\.webmanifest|sw\\.js|og-image\\.jpg|og-square\\.jpg|robots\\.txt|sitemap\\.xml|.*\\.(?:png|jpg|jpeg|svg|webp|ico|pdf|json|js|css|woff2?)$).*)",
  ],
};
