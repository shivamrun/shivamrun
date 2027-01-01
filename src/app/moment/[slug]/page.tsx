import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/mdx/mdx-content";
import {
  MomentAvatars,
  MomentDate,
  MomentLinks,
} from "@/components/moments/metadata";
import { getMoments } from "@/lib/moments";
import { pageMetadata } from "@/lib/page-metadata";
import { StoryPhotos } from "./story-photos";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export async function generateStaticParams() {
  const moments = await getMoments();
  return moments.length
    ? moments.map(({ slug }) => ({ slug }))
    : [{ slug: "_empty" }];
}

async function requireMoment({ params }: Props) {
  const { slug } = await params;
  const moment = (await getMoments()).find((entry) => entry.slug === slug);
  if (!moment) notFound();
  return moment;
}

export async function generateMetadata(props: Props) {
  const { slug, title, description, src } = await requireMoment(props);
  return pageMetadata({
    path: `/moment/${slug}`,
    title,
    description,
    socialImage: src,
  });
}

export default async function MomentPage(props: Props) {
  const {
    Content,
    title,
    description,
    date,
    location,
    links,
    people,
    photos = [],
    src,
    width,
    height,
    alt,
    caption,
  } = await requireMoment(props);
  return (
    <article>
      <header className="mb-6 flex flex-col wrap-anywhere sm:mb-8">
        <div className="mb-1 flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:mb-4">
          <MomentDate date={date} location={location} />
          <MomentLinks links={links} />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl leading-normal">
          {title}
        </h1>
        <div className="mt-1 flex flex-col gap-3 sm:mt-3">
          <p className="leading-normal text-muted-foreground sm:leading-relaxed">
            {description}
          </p>
          <MomentAvatars people={people} />
        </div>
      </header>
      <ArticleBody>
        <Content />
      </ArticleBody>
      <StoryPhotos photos={[{ src, width, height, alt, caption }, ...photos]} />
    </article>
  );
}
