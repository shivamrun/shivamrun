import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { JsonLd } from "@/components/json-ld";
import { PostList } from "@/components/post-list";
import { ProjectShowcase } from "@/components/project-showcase";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedPosts } from "@/lib/posts";
import { site, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.ownerName,
          description: site.bio,
          url: siteUrl("/"),
          sameAs: site.profiles.length
            ? site.profiles.map(({ href }) => siteUrl(href))
            : undefined,
        }}
      />
      <div className="home-intro">
        <h1>Hi, I’m {site.ownerName}.</h1>
        <p className="home-bio">{site.bio}</p>
        {site.currently && (
          <p className="home-currently">
            <strong>Currently</strong> {site.currently}
          </p>
        )}
        <ContactLinks />
      </div>
      <ProjectShowcase variant="home" />
      <section className="home-writing">
        <h2>Recent writing</h2>
        <PostList heading="h3" posts={getPublishedPosts().slice(0, 4)} />
        <Link
          className={buttonVariants({
            className: "mt-3.5 px-0",
            variant: "link",
          })}
          href="/writing"
        >
          All writing <ArrowRight aria-hidden="true" data-icon="inline-end" />
        </Link>
      </section>
    </>
  );
}
