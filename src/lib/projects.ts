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
  highlights?: readonly string[];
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
// Home shows up to two featured selected projects. The Projects page shows all projects.
// For an old URL, omit the redirect destination to send visitors to the project page.
export const projects: readonly Project[] = [
  {
    slug: "better-auth-referral",
    name: "Better Auth Referral",
    description:
      "A Better Auth plugin for referral codes, signup attribution, and referral tracking.",
    section: "selected",
    featured: true,
    highlights: ["17,000+ npm downloads"],
    categories: ["Better Auth", "TypeScript"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/evensurface/better-auth-referral/",
      },
      {
        label: "Tweet",
        href: "https://x.com/shivamrun/status/2076629291186671916",
      },
      {
        label: "npm",
        href: "https://www.npmjs.com/package/@evensurface/better-auth-referral",
      },
    ],
    artwork: { kind: "icon", src: "/icons/better-auth.com.jpg" },
  },
  {
    slug: "better-auth-context-dev",
    name: "Better Auth Context.dev",
    description:
      "A Better Auth plugin for Context.dev sign-in, account linking, and API calls using workspace credits.",
    section: "selected",
    featured: true,
    highlights: [
      "Building this plugin helped me become a Context.dev ambassador.",
    ],
    categories: ["Better Auth", "Context.dev", "TypeScript"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/evensurface/better-auth-context-dev/",
      },
      {
        label: "npm",
        href: "https://www.npmjs.com/package/@evensurface/better-auth-context-dev",
      },
    ],
    artwork: { kind: "icon", src: "/icons/context.dev.png" },
  },
  {
    slug: "portfolio",
    name: "Portfolio",
    description: "My personal site for sharing work and writing.",
    section: "selected",
    categories: ["Next.js", "TypeScript"],
    artwork: { kind: "icon", src: "/site-icon.png" },
  },
];
