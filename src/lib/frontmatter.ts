import { z } from "zod";

export const nonEmptyText = z.string().trim().min(1);

export const httpUrl = nonEmptyText.refine(
  (value) => /^https?:\/\//i.test(value) && URL.canParse(value),
  "Expected an absolute HTTP or HTTPS URL",
);

export const sitePath = nonEmptyText.refine(
  (value) => value.startsWith("/") && !value.startsWith("//"),
  "Expected a path starting with a single slash",
);

export function contentSlug(file: string) {
  const slug = file.slice(file.lastIndexOf("/") + 1).replace(/\.mdx?$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${file}: use a lowercase, hyphenated filename.`);
  }
  return slug;
}

export function parseFrontmatter<Schema extends z.ZodType>(
  schema: Schema,
  value: unknown,
  file: string,
): z.output<Schema> {
  const result = schema.safeParse(value);
  if (result.success) return result.data;

  const issues = result.error.issues.map(({ path, message }) =>
    path.length ? `${path.join(".")}: ${message}` : message,
  );
  throw new Error(`${file}: invalid frontmatter\n${issues.join("\n")}`);
}
