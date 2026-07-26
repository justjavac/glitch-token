import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n";
import { tokens } from "@/data/tokens";
import { buildCatalogModels, buildCatalogTokens } from "@/lib/catalog";
import { TokenCatalog } from "@/components/token-catalog";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/site";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  const catalogModels = buildCatalogModels();
  const catalogTokens = buildCatalogTokens(
    locale,
    dict.catalog.behaviorsCount,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: dict.site.name,
        url: `${siteUrl}/${locale}`,
        inLanguage: locale === "zh" ? "zh-CN" : "en",
      },
      {
        "@type": "CollectionPage",
        name: dict.metadata.title,
        description: dict.metadata.description,
        url: `${siteUrl}/${locale}`,
        isPartOf: {
          "@type": "WebSite",
          name: dict.site.name,
          url: `${siteUrl}/${locale}`,
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:space-y-7 sm:px-6 sm:py-8">
      <JsonLd data={jsonLd} />
      <section className="space-y-2">
        <h1 className="text-lg font-semibold tracking-tight">
          {dict.hero.title}
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          {dict.hero.definition}
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          {dict.hero.tokensCollected(tokens.length)} ·{" "}
          {dict.hero.modelsCovered(catalogModels.length)}
        </p>
      </section>

      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-base font-semibold tracking-tight">
            {dict.catalog.heading}
          </h2>
          <p className="text-xs text-muted-foreground">
            <code className="mr-1 rounded bg-muted px-1 py-0.5 font-mono text-foreground">
              ␣
            </code>
            {dict.catalog.visibleSpaceHint}
          </p>
        </div>
        <TokenCatalog
          locale={locale}
          tokens={catalogTokens}
          models={catalogModels}
          labels={{
            searchPlaceholder: dict.catalog.searchPlaceholder,
            filterAll: dict.catalog.filterAll,
            modelFilter: dict.catalog.modelFilter,
            behaviorFilter: dict.catalog.behaviorFilter,
            resultsCount: dict.catalog.resultsCount,
            clearFilters: dict.catalog.clearFilters,
            clearSearch: dict.catalog.clearSearch,
            empty: dict.catalog.empty,
            behaviorHelp: dict.catalog.behaviorHelp,
            adjustFilters: dict.catalog.adjustFilters,
            copyToken: {
              copy: dict.token.copy,
              copied: dict.token.copied,
              failed: dict.token.failed,
            },
          }}
          tagLabels={dict.tags}
          tagDescriptions={dict.tagDescriptions}
        />
      </div>
    </div>
  );
}
