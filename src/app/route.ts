import { defaultLocale, locales, type Locale } from "@/data/types";

/**
 * 根路径 `/` 的语言协商。
 *
 * 这里刻意用 Route Handler 而不是 proxy/middleware：
 * 根路径在 App Router 里没有对应的 page，若只靠 proxy 重定向，
 * 部分托管平台（如 EdgeOne Makers）会在路由阶段直接返回 404，
 * 请求根本到不了 proxy。做成真实路由后，任何平台都能命中。
 */

interface LanguagePreference {
  locale: Locale;
  quality: number;
  order: number;
}

const SUPPORTED_LOCALES = new Set<string>(locales);

/** 按 Accept-Language 的 q 权重协商语言，默认 defaultLocale */
function negotiateLocale(header: string): Locale {
  const preferences = header
    .split(",")
    .map((part, order): LanguagePreference | null => {
      const [rawTag, ...parameters] = part.trim().split(";");
      const tag = rawTag.toLowerCase();
      const qualityParameter = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.toLowerCase().startsWith("q="));
      const parsedQuality = qualityParameter
        ? Number(qualityParameter.slice(2))
        : 1;
      const quality =
        Number.isFinite(parsedQuality) &&
        parsedQuality >= 0 &&
        parsedQuality <= 1
          ? parsedQuality
          : 0;

      if (quality === 0) return null;

      let locale: Locale | null = null;
      if (tag === "*" || tag.startsWith("zh")) locale = "zh";
      if (tag.startsWith("en")) locale = "en";
      return locale && SUPPORTED_LOCALES.has(locale)
        ? { locale, quality, order }
        : null;
    })
    .filter((preference): preference is LanguagePreference =>
      Boolean(preference),
    )
    .sort(
      (left, right) =>
        right.quality - left.quality || left.order - right.order,
    );

  return preferences[0]?.locale ?? defaultLocale;
}

export function GET(request: Request) {
  const locale = negotiateLocale(request.headers.get("accept-language") ?? "");
  return new Response(null, {
    status: 307,
    headers: {
      Location: `/${locale}`,
      Vary: "Accept-Language",
    },
  });
}
