import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleBody } from "@/components/mdx/mdx-content";
import { JsonLd } from "@/components/shared/json-ld";
import { buttonVariants } from "@/components/ui/button";
import {
  AdjacentArticles,
  ArticleContents,
} from "@/components/writing/article-navigation";
import { AskAboutArticle } from "@/components/writing/ask-about-article";
import { PostDetails } from "@/components/writing/post-list";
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
    <article className="max-w-[65ch]">
      <Link
        className={buttonVariants({ className: "mb-3", variant: "link" })}
        href="/writing"
      >
        <ArrowLeft aria-hidden="true" data-icon="inline-start" /> Back to
        Writing
      </Link>
      <Suspense fallback={<p role="status">Loading article…</p>}>
        <PostContent {...props} />
      </Suspense>
    </article>
  );
}

async function PostContent(props: PostPageProps) {
  const post = await requirePost(props);
  const { Content } = post;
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
      <header>
        <h1 className="text-2xl font-semibold wrap-anywhere">{post.title}</h1>
        <p className="mt-2">{post.summary}</p>
      </header>
      <PostDetails className="mt-4" post={post} showAuthor />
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
      <AskAboutArticle author={post.author} title={post.title} url={url} />
      <AdjacentArticles newer={posts[index - 1]} older={posts[index + 1]} />
    </>
  );
}
