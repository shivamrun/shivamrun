"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { ArticleImage } from "@/components/mdx/article-image";
import { PhotoCaption } from "@/components/moments/metadata";
import { Button } from "@/components/ui/button";
import type { MomentPhoto } from "@/lib/moments";

export function StoryPhotos({ photos }: { photos: MomentPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const active = index === null ? null : photos[index];
  const start = useRef<{ x: number; y: number } | null>(null);
  const multiple = photos.length > 1;

  function step(delta: number) {
    setIndex((current) =>
      current === null
        ? null
        : (current + delta + photos.length) % photos.length,
    );
  }

  return (
    <>
      <section
        id="photos"
        aria-label="Photo album"
        className="mt-6 space-y-4 sm:mt-8"
      >
        {photos.map((photo, i) => (
          <figure key={photo.src}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Enlarge photo: ${photo.alt}`}
              className="group block w-full cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true });
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <ArticleImage
                alt={photo.alt}
                src={photo.src}
                width={photo.width}
                height={photo.height}
                draggable={false}
                className="block w-full motion-safe:transition-colors group-hover:border-muted-foreground/60"
              />
            </button>

            <PhotoCaption caption={photo.caption} />
          </figure>
        ))}
      </section>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="m-auto h-dvh max-h-none w-full max-w-none bg-background text-foreground backdrop:bg-background open:flex open:flex-col p-4 sm:p-6 [html:has(&[open])]:overflow-hidden"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="flex items-center justify-end gap-1">
          {multiple && (
            <>
              <Button
                variant="ghost"
                size="icon-lg"
                className="size-11"
                aria-label="Previous photo"
                onClick={() => step(-1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="ghost"
                size="icon-lg"
                className="size-11"
                aria-label="Next photo"
                onClick={() => step(1)}
              >
                <ChevronRight />
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="icon-lg"
            className="size-11"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </Button>
        </div>
        {active && (
          <figure
            className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col items-center justify-center py-3"
            onTouchStart={({ touches }) => {
              start.current =
                touches.length === 1
                  ? { x: touches[0].clientX, y: touches[0].clientY }
                  : null;
            }}
            onTouchEnd={({ changedTouches }) => {
              if (!start.current) return;
              const dx = changedTouches[0].clientX - start.current.x;
              const dy = changedTouches[0].clientY - start.current.y;
              start.current = null;
              if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5))
                step(dx < 0 ? 1 : -1);
            }}
          >
            <ArticleImage
              key={active.src}
              alt={active.alt}
              src={active.src}
              width={active.width}
              height={active.height}
              loading="eager"
              draggable={false}
              className="min-h-0 w-auto object-contain border-0 bg-transparent p-0 sm:p-0 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150"
            />
            <span className="sr-only" aria-live="polite">
              {index !== null && index + 1} of {photos.length}. {active.alt}
            </span>
            <PhotoCaption caption={active.caption} />
          </figure>
        )}
      </dialog>
    </>
  );
}
