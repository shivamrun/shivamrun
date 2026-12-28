import { externalLinkUrl } from "@/lib/external-links.mjs";
import { getSiteOrigin } from "@/lib/site-origin";

type SiteLink = { label: string; href: string };

type SiteConfig = {
  name: string;
  ownerName: string;
  bio: string;
  url: string;
  currently?: string;
  email?: string;
  profiles: SiteLink[];
  rss?: string;
  icon: string;
  previewImage: { src: string; alt: string };
};

export const rssPath = "/rss.xml";

export const site: SiteConfig = {
  name: "Shivam Gupta",
  ownerName: "Shivam",
  bio: "I build for the web and write about what I learn along the way.",
  url: getSiteOrigin(),
  email: process.env.SITE_CONTACT_EMAIL?.trim() || undefined,
  profiles: [
    { label: "Twitter", href: "https://x.com/shivamrun" },
    { label: "GitHub", href: "https://github.com/shivamrun" },
  ],
  rss: rssPath,
  icon: "/avatar.png",
  previewImage: {
    src: "/social-preview.png",
    alt: "The portfolio monogram on a light background",
  },
};

export function siteUrl(path: string) {
  return new URL(path, site.url).href;
}

export function isExternalLink(href?: string) {
  return externalLinkUrl(href, site.url) !== null;
}
