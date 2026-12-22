export function getSiteOrigin(requireConfiguredOrigin = false) {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) {
    if (requireConfiguredOrigin) {
      throw new Error(
        "Set NEXT_PUBLIC_SITE_URL before building the portfolio.",
      );
    }
    return "http://localhost:3000";
  }

  const url = URL.parse(value);
  if (
    !url ||
    !["http:", "https:"].includes(url.protocol) ||
    url.href !== `${url.origin}/`
  ) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP or HTTPS origin.");
  }

  return url.origin;
}
