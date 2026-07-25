import type { Locale } from "@/data/types";

export const navigationTargetStorageKey =
  "glitch-token:navigation-target";

export function buildTokenDetailHref(
  locale: Locale,
  tokenId: string,
  returnTo?: string,
): string {
  const pathname = `/${locale}/tokens/${tokenId}`;
  if (!returnTo) return pathname;

  const params = new URLSearchParams({ from: returnTo });
  return `${pathname}?${params.toString()}`;
}

export function getSafeReturnHref(
  value: string | null | undefined,
  locale: Locale,
): string {
  const fallback = `/${locale}`;
  if (!value?.startsWith("/")) return fallback;

  try {
    const origin = "https://glitch-token.local";
    const url = new URL(value, origin);
    const homePath = `/${locale}`;
    const modelPathPrefix = `${homePath}/models/`;

    if (
      url.origin !== origin ||
      (url.pathname !== homePath &&
        !url.pathname.startsWith(modelPathPrefix))
    ) {
      return fallback;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
