import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  defaultLocale,
  localePrefixPattern,
  type Locale,
} from "@/data/types";

interface LanguagePreference {
  locale: Locale;
  quality: number;
  order: number;
}

/** 按 Accept-Language 的 q 权重协商语言，默认 defaultLocale */
function negotiateLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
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
      return locale ? { locale, quality, order } : null;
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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (localePrefixPattern.test(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${negotiateLocale(request)}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|json)$).*)",
  ],
};
