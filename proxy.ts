
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicPageRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
]);

const publicResourcePaths = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/privacy",
  "/terms",
]);

export default clerkMiddleware(async (auth, req) => {
  const currentUrl = new URL(req.url);
  const pathname = currentUrl.pathname;
  const isApiRequest = pathname.startsWith("/api");

  // Public SEO resources and legal pages
  if (publicResourcePaths.has(pathname)) {
    return NextResponse.next();
  }

  // Cron routes validate CRON_SECRET independently
  if (pathname.startsWith("/api/cron/")) {
    return NextResponse.next();
  }

  const { userId } = await auth();

  // Redirect signed-in users to their workspace
  if (userId && isPublicPageRoute(req)) {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  if (!userId) {
    // Protected APIs return JSON instead of redirecting
    if (isApiRequest) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          message: "Authentication required",
        }),
        {
          status: 401,
          headers: { "content-type": "application/json" },
        }
      );
    }

    const isClerkInternal = pathname.startsWith("/__clerk");

    if (!isPublicPageRoute(req) && !isClerkInternal) {
      return NextResponse.redirect(new URL("/sign-in", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
