import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ExternalLinkArrow } from "@/components/shared/external-link-arrow";
import { SiteAnchor } from "@/components/shared/site-anchor";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table as UITable } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export function ArticleBody({ children }: { children: ReactNode }) {
  return (
    <div
      className={[
        "mt-6 wrap-anywhere [&>*+*]:mt-4",
        "[&>*+:is(h1,h2,h3,h4,h5,h6)]:mt-8 [&>:is(h1,h2,h3,h4,h5,h6)+:not(h1,h2,h3,h4,h5,h6)]:mt-2.5",
        "[&_p]:text-base/[1.65] [&_p]:text-foreground/80",
        "[&_:is(strong,b)]:font-semibold dark:[&_:is(strong,b)]:text-white",
        "[&_:is(p:has(code),li:has(>code))]:leading-[1.9]",
        "[&_li]:text-muted-foreground",
        "[&_ul]:list-disc [&_ol]:list-decimal [&_:is(ol,ul)]:ps-5 [&_:is(ol,ul)>li+li]:mt-1.5",
        "[&_:is(iframe,img,video)]:max-w-full [&_:is(img,video)]:h-auto",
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
    <SiteAnchor
      {...props}
      className={cn("group link-underline", className)}
      href={href}
    >
      {children}
      <ExternalLinkArrow href={href} className="mb-[1.5px]" />
    </SiteAnchor>
  );
}

export function Blockquote({
  className,
  ...props
}: ComponentPropsWithoutRef<"blockquote">) {
  return (
    <blockquote
      {...props}
      className={cn(
        "rounded-e-md border-s-2 border-primary bg-muted/60 px-3.5 py-2 sm:px-4.5 [&>*+*]:mt-1",
        className,
      )}
    />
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
      <AlertTitle className="text-[1.0625rem] font-semibold">
        {title ?? (kind === "tip" ? "Tip" : "Note")}
      </AlertTitle>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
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
          <CardTitle className="text-[1.0625rem] font-semibold">
            {title}
          </CardTitle>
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
        className: "max-w-full rounded-lg border border-border/60 bg-muted/40",
        role: "region",
        tabIndex: 0,
      }}
    />
  );
}

const articleHeadingSizes = {
  h1: "text-2xl",
  h2: "text-xl",
  h3: "text-[1.0625rem]",
  h4: "text-[1.0625rem]",
  h5: "text-[1.0625rem]",
  h6: "text-[1.0625rem]",
};

export function articleHeading(Tag: keyof typeof articleHeadingSizes) {
  return function ArticleHeading({
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<"h2">) {
    return (
      <Tag
        {...props}
        className={cn(
          "font-semibold",
          articleHeadingSizes[Tag],
          id && "relative",
          props.className,
        )}
        id={id}
      >
        {id && (
          <a
            className="absolute inset-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            data-slot="heading-link"
            href={`#${encodeURIComponent(id)}`}
          >
            <span className="sr-only">Link to this heading</span>
          </a>
        )}
        {id ? <span className="[&_a]:relative">{children}</span> : children}
      </Tag>
    );
  };
}
