import type { ComponentPropsWithoutRef } from "react";
import { addSiteReferral, externalLinkUrl } from "@/lib/external-links.mjs";
import { getSiteOrigin } from "@/lib/site-origin";

export function SiteAnchor({
  href,
  rel,
  target,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  const externalUrl = externalLinkUrl(href, getSiteOrigin());
  if (externalUrl) {
    href = addSiteReferral(externalUrl);
    const relTokens = new Set(rel?.match(/\S+/g));
    relTokens.add("noopener");
    relTokens.add("noreferrer");
    rel = [...relTokens].join(" ");
    target = "_blank";
  }

  return <a {...props} href={href} rel={rel} target={target} />;
}
