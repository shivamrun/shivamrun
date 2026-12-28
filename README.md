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
4. Remove the starter article when you have your own writing.

## Projects

Create a write-up in `src/content/projects/<slug>.mdx` with YAML frontmatter containing `name` and `description`. The lowercase, hyphenated filename sets the URL under `/project/`. Add project tags to `categories`, including `Open Source` where applicable. Use `featured: true` to make a project eligible for Selected works on Home. Lower `order` values display first, followed by projects without an order. Projects with the same order sort by slug. Each entry in the optional `links` list has a `label` and an `href`. For `artwork.src`, use a root-relative path like `/icons/project.png` or an absolute HTTP or HTTPS URL.

## Writing

Add a `.md` file to `src/content/posts/`. Use `.mdx` for trusted articles that need React components on the site. Use a lowercase, hyphenated filename to set its URL under `/blog/`. Include `title`, `summary`, and `date` (`YYYY-MM-DD`) in the YAML frontmatter when publishing. Optional fields are `author`, `tags` (a list), and `coverImage` with `coverAlt`. Set `socialImage` to a path in `public/`, such as `/article-preview.png`, or an absolute HTTPS image URL to override the site preview. Set `draft: true` to keep the article off the published site, RSS feed, and sitemap. Drafts can omit publication fields and still need valid source and YAML. See `example-post.md` for a working example.

If an added or renamed article file is missing from the local preview, restart `pnpm dev` so the development server reloads the content directory.

Project and published article frontmatter is validated when the corresponding content loads. Errors include the filename and invalid fields.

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

After setting your public origin, check `/rss.xml`, `/sitemap.xml`, and `/robots.txt`. The feed includes each published article's summary and Markdown body as HTML, with absolute links and image URLs. For `.mdx` posts, Markdown inside components appears in the feed and interactive components are available on the article page. The sitemap also lists project write-ups.

## Static hosting

Run `pnpm build` and publish the contents of `out/` to your static host. Preview the export locally with `pnpm dlx serve out`.

Configure the host to serve extensionless URLs such as `/blogs` from their matching HTML files, redirect trailing slashes to the canonical URLs, and serve `404.html` with HTTP status 404 for missing routes.

Serve `out/rss.xml` at `/rss.xml` with `Content-Type: application/rss+xml; charset=utf-8`. The repository's `vercel.json` sets this header for Vercel, and the export includes an `_headers` file for Cloudflare Pages and Netlify. On other hosts, set the content type in the web server or the static file's metadata. After publishing, check the response with `curl -I https://your-domain.example/rss.xml`.

Configure permanent redirects for these legacy URLs if you need to preserve them.

| Old URL | Destination |
| --- | --- |
| `/blog` | `/blogs` |
| `/writing` | `/blogs` |
| `/posts/:slug` | `/blog/:slug` |
| `/project` | `/projects` |
