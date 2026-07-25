import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n";
import { models } from "@/data/models";
import { tokens } from "@/data/tokens";
import { buildCatalogModels, buildCatalogTokens } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { TokenCard } from "@/components/token-card";
import { JsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  return models.map((m) => ({ id: m.id }));
}

function findModel(id: string) {
  return models.find((m) => m.id === id);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  const model = findModel(id);
  if (!model) return {};
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const count = tokens.filter((t) => t.models.includes(model.id)).length;
  const description = `${model.name} — ${dict.hero.tokensCollected(count)} — ${dict.site.name}`;
  const url = `/${locale}/models/${model.id}`;
  return {
    title: model.name,
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": `/zh/models/${model.id}`,
        en: `/en/models/${model.id}`,
        "x-default": `/zh/models/${model.id}`,
      },
    },
    openGraph: {
      type: "website",
      title: model.name,
      description,
      siteName: dict.site.name,
      url,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? "en_US" : "zh_CN",
      images: [
        { url: "/og.png", width: 1200, height: 630, alt: dict.site.name },
      ],
    },
  };
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const model = findModel(id);
  if (!model) notFound();

  const locale = lang as Locale;
  const dict = getDictionary(locale);

  // TokenCard 需要全量模型列表来解析每个 token 的模型徽标
  const catalogModels = buildCatalogModels();
  const catalogTokens = buildCatalogTokens(
    locale,
    dict.catalog.behaviorsCount,
    model.id,
  );

  const homeUrl = `${siteUrl}/${locale}`;
  const modelsUrl = `${homeUrl}/models`;
  const pageUrl = `${modelsUrl}/${model.id}`;
  const description = `${model.name} — ${dict.hero.tokensCollected(catalogTokens.length)} — ${dict.site.name}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dict.site.name, item: homeUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: dict.modelsIndex.title,
            item: modelsUrl,
          },
          { "@type": "ListItem", position: 3, name: model.name, item: pageUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        name: model.name,
        description,
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        url: pageUrl,
        isPartOf: { "@type": "WebSite", name: dict.site.name, url: homeUrl },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={jsonLd} />
      <Link
        href={`/${locale}`}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40 sm:min-h-0"
      >
        <ArrowLeft className="size-4" />
        {dict.token.back}
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {model.name}
        </h1>
        <Badge variant="secondary">
          {dict.hero.tokensCollected(catalogTokens.length)}
        </Badge>
      </div>

      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
        {dict.model.scopeNote}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {catalogTokens.map((t) => (
          <TokenCard
            key={t.id}
            token={t}
            models={catalogModels}
            locale={locale}
            tagLabels={dict.tags}
            tagDescriptions={dict.tagDescriptions}
            copyLabels={{
              copy: dict.token.copy,
              copied: dict.token.copied,
              failed: dict.token.failed,
            }}
            returnTo={`/${locale}/models/${model.id}#token-${t.id}`}
            headingLevel="h2"
          />
        ))}
      </div>
    </div>
  );
}
