import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { PortfolioIcon } from "@/components/shared/portfolio-icon";
import { SiteAnchor } from "@/components/shared/site-anchor";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { projectHref } from "@/lib/projects";
import { site } from "@/lib/site";
import { ProjectNavIcon } from "./project-nav-icon";

const navLinkClass =
  "inline-flex min-h-11 items-center gap-0.5 whitespace-nowrap rounded-sm px-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0 sm:gap-1 sm:px-0";

const projectIcons = Object.fromEntries(
  projectsWithCaseStudies.flatMap(({ artwork, slug }) =>
    artwork?.kind === "icon" ? [[projectHref(slug), artwork.src]] : [],
  ),
);

export function HomeNav() {
  const siteIcon = <PortfolioIcon src={site.icon} />;

  return (
    <nav
      aria-label="Primary"
      className="flex items-center justify-between gap-2 pb-2 text-xs min-[380px]:text-sm sm:items-start sm:gap-4 sm:pb-0"
    >
      <Link
        aria-label="Home"
        className="inline-flex size-11 pt-1 shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 [&_img]:size-9 sm:mt-1 sm:size-auto sm:[&_img]:size-[75px]"
        href="/"
      >
        <Suspense fallback={siteIcon}>
          <ProjectNavIcon avatarSrc={site.icon} icons={projectIcons} />
        </Suspense>
      </Link>

      <div className="flex min-w-0 flex-wrap items-center justify-end gap-x-1 sm:gap-x-5 sm:gap-y-2">
        <Link href="/projects" className={navLinkClass}>
          Projects
        </Link>
        <Link href="/blogs" className={navLinkClass}>
          Writing
        </Link>
        {site.profiles.map(({ href, label }) => (
          <SiteAnchor
            className={`group ${navLinkClass}`}
            href={href}
            key={href}
          >
            {label}
            <ArrowUpRight
              aria-hidden="true"
              className="size-3 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:size-3.5"
            />
          </SiteAnchor>
        ))}
      </div>
    </nav>
  );
}
