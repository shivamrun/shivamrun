import { HomeIntro } from "@/components/home/home-intro";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { JsonLd } from "@/components/shared/json-ld";
import { RecentWriting } from "@/components/writing/recent-writing";
import { pageMetadata } from "@/lib/page-metadata";
import { site, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.ownerName,
  description: site.bio,
  url: siteUrl("/"),
  sameAs: site.profiles.length
    ? site.profiles.map(({ href }) => siteUrl(href))
    : undefined,
};

export default function Home() {
  return (
    <div className="space-y-8">
      <JsonLd data={personJsonLd} />
      <HomeIntro />
      <div id="selected-work">
        <ProjectShowcase variant="home" />
      </div>
      <RecentWriting />
    </div>
  );
}
