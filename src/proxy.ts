import { type NextRequest, NextResponse } from "next/server";
import { getPublishedPosts } from "@/lib/posts";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";

export const config = { matcher: ["/posts/:slug", "/projects/:slug"] };

export function proxy(request: NextRequest) {
  const [, section, encodedSlug] = request.nextUrl.pathname.split("/");
  let slug: string;
  try {
    slug = decodeURIComponent(encodedSlug);
  } catch {
    return;
  }

  const entries =
    section === "posts" ? getPublishedPosts() : projectsWithCaseStudies;
  if (!entries.some((entry) => entry.slug === slug)) {
    // The unmatched destination uses the root not-found page before streaming.
    return NextResponse.rewrite(new URL("/_not-found/missing", request.url));
  }
}
