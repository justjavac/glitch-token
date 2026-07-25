import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n";
import { tokens } from "@/data/tokens";
import { buildCatalogModels, buildCatalogTokens } from "@/lib/catalog";
import { TokenCatalog } from "@/components/token-catalog";
import { Badge } from "@/components/ui/badge";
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
        isPartOf: { "@type": "WebSite", url: `${siteUrl}/${locale}` },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7 px-4 py-6 sm:space-y-10 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="space-y-3 sm:space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {dict.hero.title}
        </h1>
        <div aria-hidden="true" className="h-1 w-14 rounded-full bg-signal" />
        <p className="max-w-3xl leading-6 text-muted-foreground sm:leading-7">
          {dict.hero.definition}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            {dict.hero.tokensCollected(tokens.length)}
          </Badge>
          <Badge variant="secondary">
            {dict.hero.modelsCovered(catalogModels.length)}
          </Badge>
        </div>
      </section>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold tracking-tight">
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
            empty: dict.catalog.empty,
            behaviorHelp: dict.catalog.behaviorHelp,
            adjustFilters: dict.catalog.adjustFilters,
          }}
          tagLabels={dict.tags}
          tagDescriptions={dict.tagDescriptions}
        />
      </div>
    </div>
  );
}
