const DEVELOPMENT_SITE_URL = "http://localhost:3000";
/** 正式域名：生产构建未显式配置 SITE_URL 时的兜底，保证 canonical 永远不会是 localhost */
const PRODUCTION_SITE_URL = "https://glitch-token.denohub.com";

/** 站点绝对 URL，用于 metadataBase / sitemap / robots。 */
function resolveSiteUrl(): string {
  const configured = process.env.SITE_URL?.trim();

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      // 构建平台（如 EdgeOne Makers）可能没有配置环境变量：回退正式域名而不是中断构建。
      return PRODUCTION_SITE_URL;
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
