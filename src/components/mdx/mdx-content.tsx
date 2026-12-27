import { Link2 } from "lucide-react";
import Image from "next/image";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table as UITable } from "@/components/ui/table";

export function ArticleBody({ children }: { children: ReactNode }) {
  return (
    <div
      className={[
        "mt-4 space-y-3 wrap-anywhere",
        "[&_:is(p,li)]:text-muted-foreground",
        "[&_ul]:list-disc [&_ol]:list-decimal [&_:is(ol,ul)]:ps-5",
        "[&_blockquote]:ps-4 [&_a:not([data-slot=button])]:underline",
      ].join(" ")}
    >
      {children}
    </div>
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

export function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <UITable
      {...props}
      containerProps={{
        "aria-label": "Scrollable table",
        className: "max-w-full overflow-x-auto",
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
