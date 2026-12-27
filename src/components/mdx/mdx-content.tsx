import { Link2 } from "lucide-react";
import Image from "next/image";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ExternalLinkArrow } from "@/components/shared/external-link-arrow";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table as UITable } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export function ArticleBody({ children }: { children: ReactNode }) {
  return (
    <div
      className={[
        "mt-4 space-y-3 wrap-anywhere",
        "[&_:is(p,li)]:text-muted-foreground",
        "[&_ul]:list-disc [&_ol]:list-decimal [&_:is(ol,ul)]:ps-5",
        "[&_blockquote]:ps-4",
        "[&_code:not(pre_*)]:rounded-sm [&_code:not(pre_*)]:bg-muted [&_code:not(pre_*)]:px-1 [&_code:not(pre_*)]:py-0.5 [&_code:not(pre_*)]:text-[0.875em] [&_code:not(pre_*)]:text-foreground",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

export function ArticleLink({
  children,
  className,
  href,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a {...props} className={cn("group link-underline", className)} href={href}>
      {children}
      <ExternalLinkArrow href={href} className="mb-[1.5px]" />
    </a>
  );
}

export function Callout({
  children,
  kind = "note",
  title,
}: {
  children: ReactNode;
  kind?: "note" | "tip";
  title?: string;
}) {
  return (
    <Alert role="note">
      <AlertTitle>{title ?? (kind === "tip" ? "Tip" : "Note")}</AlertTitle>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}

export function Figure({
  alt,
  caption,
  height,
  src,
  width,
}: {
  alt: string;
  caption?: ReactNode;
  height: number;
  src: string;
  width: number;
}) {
  return (
    <figure>
      <Image alt={alt} height={height} src={src} unoptimized width={width} />
      {caption && <figcaption className="text-sm">{caption}</figcaption>}
    </figure>
  );
}

export function Demo({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  return (
    <Card size="sm">
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function Table({
  className,
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <UITable
      {...props}
      className={cn(
        "leading-snug [&_thead]:bg-muted/50 [&_tr]:border-border/60",
        "[&_:is(th,td)]:h-auto [&_:is(th,td)]:px-2.5 [&_:is(th,td)]:py-2 [&_:is(th,td)]:whitespace-normal [&_:is(th,td)]:wrap-normal",
        "[&_:is(th,td):not(:last-child)]:border-e [&_:is(th,td)]:border-border/60",
        "[&_td]:align-top [&_td]:leading-relaxed [&_td]:text-muted-foreground",
        className,
      )}
      containerProps={{
        "aria-label": "Scrollable table",
        className:
          "max-w-full rounded-lg border border-border/60 bg-muted/20 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        role: "region",
        tabIndex: 0,
      }}
    />
  );
}

export function articleHeading(Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  return function ArticleHeading({
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<"h2">) {
    return (
      <Tag
        {...props}
        className={`font-semibold ${Tag === "h2" ? "text-xl" : ""} ${props.className ?? ""}`}
        id={id}
      >
        {children}
        {id && (
          <a
            aria-label="Link to this heading"
            className={buttonVariants({
              className: "ml-1 align-middle",
              size: "icon-xs",
              variant: "ghost",
            })}
            data-slot="button"
            href={`#${encodeURIComponent(id)}`}
          >
            <Link2 aria-hidden="true" />
          </a>
        )}
      </Tag>
    );
  };
}
