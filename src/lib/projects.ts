import { z } from "zod";
import { httpUrl, nonEmptyText, sitePath } from "./frontmatter";

const artworkSource = z.union(
  [sitePath.refine((value) => !/[\\\t\r\n]/.test(value)), httpUrl],
  { error: "Expected a root-relative path or an absolute HTTP or HTTPS URL" },
);

const projectArtwork = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("icon"), src: artworkSource }),
  z.strictObject({
    kind: z.literal("image"),
    src: artworkSource,
    alt: nonEmptyText,
    width: z.int().positive(),
    height: z.int().positive(),
  }),
]);

export const projectFrontmatter = z.strictObject({
  name: nonEmptyText,
  description: nonEmptyText,
  date: nonEmptyText.pipe(z.iso.date()).optional(),
  section: z.enum(["selected", "open-source"]),
  order: z.int().nonnegative().default(Number.MAX_SAFE_INTEGER),
  featured: z.boolean().optional(),
  highlights: z.array(nonEmptyText).optional(),
  categories: z.array(nonEmptyText).optional(),
  links: z
    .array(z.strictObject({ label: nonEmptyText, href: nonEmptyText }))
    .optional(),
  artwork: projectArtwork.optional(),
  milestone: z
    .strictObject({
      value: nonEmptyText,
      period: nonEmptyText,
      source: nonEmptyText,
    })
    .optional(),
  redirects: z
    .array(
      z.strictObject({ source: sitePath, destination: httpUrl.optional() }),
    )
    .optional(),
});

export type Project = z.infer<typeof projectFrontmatter> & { slug: string };

export function compareProjectOrder(
  a: Pick<Project, "order" | "slug">,
  b: Pick<Project, "order" | "slug">,
) {
  return a.order - b.order || a.slug.localeCompare(b.slug);
}

export function projectHref(slug: string) {
  return `/projects/${encodeURIComponent(slug)}`;
}
