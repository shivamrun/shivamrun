import "server-only";
import { z } from "zod";
import {
  contentSlug,
  httpUrl,
  nonEmptyText,
  parseFrontmatter,
  sitePath,
} from "./frontmatter";
import { momentFiles } from "./mdx";

const imageSource = z.union([sitePath, httpUrl]);
const linkHref = z.union([
  httpUrl,
  sitePath.refine((value) => !/[\\\t\r\n]/.test(value)),
  nonEmptyText.refine((value) => value.startsWith("#") && value.length > 1),
]);

const photo = z.strictObject({
  src: imageSource,
  width: z.int().positive(),
  height: z.int().positive(),
  alt: nonEmptyText,
  caption: nonEmptyText.optional(),
});

export type MomentPhoto = z.infer<typeof photo>;

const moment = photo.extend({
  draft: z.literal(false).optional(),
  title: nonEmptyText,
  description: nonEmptyText,
  people: z
    .array(z.strictObject({ name: nonEmptyText, avatar: imageSource }))
    .optional(),
  date: z.union([z.iso.date(), z.iso.datetime({ offset: true })]),
  featured: z.boolean().optional(),
  location: nonEmptyText.optional(),
  links: z
    .array(z.strictObject({ label: nonEmptyText, href: linkHref }))
    .optional(),
  photos: z.array(photo).optional(),
});

export type Moment = z.infer<typeof moment> & { slug: string };

function parseMoment(path: string) {
  const file = `src/content/moments/${path.slice(2)}`;
  const { default: Content, frontmatter } = momentFiles(path);
  if (z.object({ draft: z.literal(true) }).safeParse(frontmatter).success)
    return null;
  return {
    ...parseFrontmatter(moment, frontmatter, file),
    slug: contentSlug(file),
    Content,
  };
}

export async function getMoments(): Promise<
  (Moment & { Content: React.ComponentType })[]
> {
  return momentFiles
    .keys()
    .map(parseMoment)
    .filter((entry) => entry !== null)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
