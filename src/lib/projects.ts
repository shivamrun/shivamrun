type ProjectLink = { label: string; href: string };

type ProjectArtwork =
  | { kind: "icon"; src: string }
  | { kind: "image"; src: string; alt: string; width: number; height: number };

type ProjectRedirect = {
  source: `/${string}`;
  destination?: `http://${string}` | `https://${string}`;
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  section: "selected" | "open-source";
  featured?: boolean;
  categories?: readonly string[];
  links?: readonly ProjectLink[];
  artwork?: ProjectArtwork;
  milestone?: { value: string; period: string; source: string };
  redirects?: readonly ProjectRedirect[];
};

export function projectHref(slug: string) {
  return `/projects/${encodeURIComponent(slug)}`;
}

// Array order controls display order. Keep slugs unique and stable for shared links.
// Every project needs a matching src/content/projects/<slug>.mdx file.
// Mark selected projects as featured to show them on Home. Open-source projects appear on both pages.
// For an old URL, omit the redirect destination to send visitors to the project page.
export const projects: readonly Project[] = [
  {
    slug: "portfolio",
    name: "Portfolio",
    description: "My personal site for sharing work and writing.",
    section: "selected",
    featured: true,
    categories: ["Next.js", "TypeScript"],
    artwork: { kind: "icon", src: "/site-icon.png" },
  },
];
