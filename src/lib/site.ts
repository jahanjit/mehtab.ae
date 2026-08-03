export const SITE_URL = "https://almehtabae.netlify.app";

/** Turns a bundled/relative asset path into an absolute URL for social crawlers. */
export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
