/**
 * @param {string | undefined} href
 * @param {string} origin
 */
export function externalLinkUrl(href, origin) {
  const url = href ? URL.parse(href, origin) : null;
  if (
    !url ||
    (url.protocol !== "http:" && url.protocol !== "https:") ||
    url.origin === origin
  ) {
    return null;
  }

  return url;
}

/** @param {URL} url */
export function addSiteReferral(url) {
  url.searchParams.set("ref", "shivam.run");
  return url.href;
}
