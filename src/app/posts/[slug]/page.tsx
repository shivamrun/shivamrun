import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AdjacentArticles,
  ArticleContents,
} from "@/components/article-navigation";
import { AskAboutArticle } from "@/components/ask-about-article";
import { JsonLd } from "@/components/json-ld";
import { PostDetails } from "@/components/post-list";
import { buttonVariants } from "@/components/ui/button";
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

export default async function PostPage(props: PostPageProps) {
  const post = await requirePost(props);
  const { Content } = post;
  const url = siteUrl(postHref(post.slug));
  const posts = getPublishedPosts();
  const index = posts.indexOf(post);

  return (
    <article className="article-page writing-article">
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
      <Link
        className={buttonVariants({ className: "mb-5 px-0", variant: "link" })}
        href="/writing"
      >
        <ArrowLeft aria-hidden="true" data-icon="inline-start" /> Back to
        Writing
      </Link>
      <header className="page-intro article-intro">
        <h1>{post.title}</h1>
        <p>{post.summary}</p>
      </header>
      <PostDetails post={post} showAuthor />
      {post.cover && (
        <div className="article-cover">
          <Image alt={post.cover.alt} fill src={post.cover.src} unoptimized />
        </div>
      )}
      <ArticleContents post={post} />
      <div className="article-body">
        <Content />
      </div>
      <AskAboutArticle author={post.author} title={post.title} url={url} />
      <AdjacentArticles newer={posts[index - 1]} older={posts[index + 1]} />
    </article>
  );
}
