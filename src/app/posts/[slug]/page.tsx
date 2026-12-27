import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleBody } from "@/components/mdx/mdx-content";
import { DetailHeader } from "@/components/shared/detail-header";
import { JsonLd } from "@/components/shared/json-ld";
import {
  AdjacentArticles,
  ArticleContents,
} from "@/components/writing/article-navigation";
import { pageMetadata, previewImageUrl } from "@/lib/page-metadata";
import { getPublishedPosts, postHref } from "@/lib/posts";
import { site, siteUrl } from "@/lib/site";

type PostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const posts = getPublishedPosts();
  // Cache Components needs a sample even when there are no published posts.
  return posts.length
    ? posts.map(({ slug }) => ({ slug }))
    : [{ slug: "_empty" }];
}

async function requirePost({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPublishedPosts().find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(
  props: PostPageProps,
): Promise<Metadata> {
  const post = await requirePost(props);
  return {
    ...pageMetadata({
      path: postHref(post.slug),
      title: post.title,
      description: post.summary,
      socialImage: post.socialImage,
      article: { date: post.date, tags: post.tags },
    }),
    authors: [{ name: post.author }],
  };
}

export default function PostPage(props: PostPageProps) {
  return (
    <article>
      <Suspense fallback={<p role="status">Loading article…</p>}>
        <PostContent {...props} />
      </Suspense>
    </article>
  );
}

async function PostContent(props: PostPageProps) {
  const post = await requirePost(props);
  const { Content, ...frontmatter } = post;
  const url = siteUrl(postHref(post.slug));
  const posts = getPublishedPosts();
  const index = posts.indexOf(post);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          image: previewImageUrl(post.socialImage),
          url,
          mainEntityOfPage: url,
          author: {
            "@type": "Person",
            name: post.author,
            url: post.author === site.ownerName ? siteUrl("/") : undefined,
          },
          keywords: post.tags.length ? post.tags : undefined,
        }}
      />
      <DetailHeader frontmatter={frontmatter} />
      {post.cover && (
        <div className="relative mt-4 aspect-video">
          <Image
            alt={post.cover.alt}
            className="object-contain"
            fill
            src={post.cover.src}
            unoptimized
          />
        </div>
      )}
      <ArticleContents post={post} />
      <ArticleBody>
        <Content />
      </ArticleBody>
      <AdjacentArticles newer={posts[index - 1]} older={posts[index + 1]} />
    </>
  );
}
