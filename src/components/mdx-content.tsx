import { Link2 } from "lucide-react";
import Image from "next/image";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table as UITable } from "@/components/ui/table";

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
    <figure className="mdx-figure">
      <Image alt={alt} height={height} src={src} unoptimized width={width} />
      {caption && <figcaption>{caption}</figcaption>}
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
        className: "mdx-table",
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
      <Tag {...props} id={id}>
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
