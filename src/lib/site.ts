const DEVELOPMENT_SITE_URL = "http://localhost:3000";

/** 站点绝对 URL，用于 metadataBase / sitemap / robots。 */
function resolveSiteUrl(): string {
  const configured = process.env.SITE_URL?.trim();

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "SITE_URL is required for production builds so canonical and discovery URLs never point to localhost.",
      );
    }
    return DEVELOPMENT_SITE_URL;
  }

  let url: URL;
  try {
    url = new URL(configured);
  } catch {
    throw new Error(
      `SITE_URL must be an absolute http(s) URL. Received ${JSON.stringify(configured)}.`,
    );
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error(
      `SITE_URL must use http or https. Received ${JSON.stringify(configured)}.`,
    );
  }
  if (url.search || url.hash) {
    throw new Error("SITE_URL must not include a query string or hash.");
  }

  return url.toString().replace(/\/$/, "");
}

export const siteUrl = resolveSiteUrl();
