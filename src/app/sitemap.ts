import type { MetadataRoute } from "next";

import { locales } from "@/data/types";
import { models } from "@/data/models";
import { tokens } from "@/data/tokens";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/models", "/guide", "/about"];
  return locales.flatMap((lang) => [
    ...staticPages.map((path) => ({
      url: `${siteUrl}/${lang}${path}`,
      alternates: {
        languages: {
          "zh-CN": `${siteUrl}/zh${path}`,
          en: `${siteUrl}/en${path}`,
          "x-default": `${siteUrl}/zh${path}`,
        },
      },
    })),
    ...models.map((m) => ({
      url: `${siteUrl}/${lang}/models/${m.id}`,
      alternates: {
        languages: {
          "zh-CN": `${siteUrl}/zh/models/${m.id}`,
          en: `${siteUrl}/en/models/${m.id}`,
          "x-default": `${siteUrl}/zh/models/${m.id}`,
        },
      },
    })),
    ...tokens.map((t) => ({
      url: `${siteUrl}/${lang}/tokens/${t.id}`,
      alternates: {
        languages: {
          "zh-CN": `${siteUrl}/zh/tokens/${t.id}`,
          en: `${siteUrl}/en/tokens/${t.id}`,
          "x-default": `${siteUrl}/zh/tokens/${t.id}`,
        },
      },
    })),
  ]);
}
