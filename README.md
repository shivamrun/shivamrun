# Portfolio

A Next.js portfolio project using Tailwind CSS and Biome.

## Local development

Use Node.js 24 and the pnpm version pinned in `package.json`. If you use Corepack, run `corepack enable` to make pnpm available.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

## Personalize the site

1. Edit `src/lib/site.ts` to set your name, site title, bio, and profile links. Add a `currently` note if you want one on Home.
2. Set `NEXT_PUBLIC_SITE_URL` to your public origin before running a production build. Set it in `.env.local` for local builds and in your deployment's build environment for deployed builds. Development defaults to `http://localhost:3000`. The origin is used for canonical URLs, feed entries, the sitemap, and sharing previews. Optionally set `SITE_CONTACT_EMAIL` to show an Email link.
3. Put your favicon and sharing image in `public/`, then update `icon` and `previewImage` in the site configuration. The included preview is a 1200 × 630 PNG.
4. Remove the starter article and portfolio example when you have your own content. Remove the project entry and its matching MDX file together.

## Projects

Create a write-up in `src/content/projects/<slug>.mdx`, then add a matching entry to `src/lib/projects.ts`. The project configuration supplies the title, summary, and links on both the listing and case study. Use `featured: true` to show a selected project on Home. Write the long-form content in the MDX file, beginning with `##` for section headings. The case study is available at `/projects/<slug>`.

## Writing

Add a trusted `.mdx` file to `src/content/posts/`. Use a lowercase, hyphenated filename to set its URL under `/posts/`. Include `title`, `summary`, and `date` (`YYYY-MM-DD`) in the YAML frontmatter when publishing. Optional fields are `author`, `tags` (a list), and `coverImage` with `coverAlt`. Set `socialImage` to a path in `public/`, such as `/article-preview.png`, or an absolute HTTPS image URL to override the site preview. Set `draft: true` to keep the article off the published site, RSS feed, and sitemap. Drafts can omit publication fields and still need valid MDX and YAML. See `hello-world.mdx` for a working example.

If an added or renamed MDX file is missing from the local preview, restart `pnpm dev` so the development server reloads the content directory.

Use `##` and deeper Markdown headings for article sections. Markdown tables scroll when they exceed the reading column. Put a language after the opening fence of a code block for syntax highlighting and a language label.

These MDX components are available in articles and project write-ups:

```mdx
<Callout kind="tip">Put the short explanation next to the example.</Callout>

<Figure src="/site-icon.png" alt="Portfolio monogram" width={64} height={64} caption="The site icon." />

<Demo title="Try it">
  <details>
    <summary>Show the example</summary>
    The disclosure works with a keyboard or a pointer.
  </details>
</Demo>
```

## Checks

```sh
pnpm lint
pnpm build
```

After setting your public origin, check `/rss.xml`, `/sitemap.xml`, and `/robots.txt`. The feed and sitemap use published articles, and the sitemap also lists project write-ups.
