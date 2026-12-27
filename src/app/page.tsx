import { HomeIntro } from "@/components/home/home-intro";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { JsonLd } from "@/components/shared/json-ld";
import { RecentWriting } from "@/components/writing/recent-writing";
import { pageMetadata } from "@/lib/page-metadata";
import { site, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/",
  description: `${site.name} builds TypeScript and open-source developer tools, including Better Auth Referral and Upload SDK, and writes about what he learns.`,
});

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

// TODO: Configure SITE_CONTACT_EMAIL when the portfolio email address is ready.
export default function Home() {
  return (
    <div className="space-y-8">
      <JsonLd data={personJsonLd} />
      <HomeIntro />
      <div id="selected-work">
        <ProjectShowcase variant="home" />
      </div>
      <RecentWriting limit={3} />
    </div>
  );
}
