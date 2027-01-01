import { getMoments } from "@/lib/moments";
import { pageMetadata } from "@/lib/page-metadata";
import { Gallery } from "./gallery";

const description = "Proof that i occasionally touch grass.";

export const metadata = pageMetadata({
  path: "/moments",
  title: "Moments",
  description,
});

export default async function MomentsPage() {
  const moments = await getMoments();
  return (
    <>
      <header className="mb-8 sm:mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold wrap-anywhere leading-normal">
          Moments
        </h1>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </header>
      {moments.length ? <Gallery moments={moments} /> : <p>No moments yet.</p>}
    </>
  );
}
