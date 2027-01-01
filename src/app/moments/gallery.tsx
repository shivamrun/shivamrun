import Link from "next/link";
import { MomentAvatars, MomentDate } from "@/components/moments/metadata";
import type { Moment } from "@/lib/moments";

export function Gallery({ moments }: { moments: Moment[] }) {
  return (
    <ul className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
      {moments.map(
        ({ slug, title, description, date, location, people, featured }) => (
          <li key={slug} className={featured ? "sm:col-span-2" : undefined}>
            <Link
              href={`/moment/${slug}`}
              className="group flex flex-col items-start gap-3 rounded-lg wrap-anywhere hover:text-foreground! focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-4"
            >
              <MomentDate date={date} location={location} />
              <MomentAvatars people={people} />
              <div className="space-y-2">
                <h2 className="text-xl font-semibold sm:text-2xl">
                  <span className="link-underline group-hover:decoration-solid group-hover:decoration-link">
                    {title}
                  </span>
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}
