import type { Metadata } from "next";
import Link from "next/link";

import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n";
import { tokens } from "@/data/tokens";
import { buildCatalogModels } from "@/lib/catalog";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const url = `/${locale}/models`;
  return {
    title: dict.modelsIndex.title,
    description: dict.modelsIndex.description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": "/zh/models",
        en: "/en/models",
        "x-default": "/zh/models",
      },
    },
    openGraph: { url },
  };
}

export default async function ModelsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  const catalogModels = buildCatalogModels()
    .map((m) => ({
      ...m,
      count: tokens.filter((t) => t.models.includes(m.id)).length,
    }))
    // 收录数降序（稳定排序，相同数量保持 models.ts 中的编排顺序）
    .sort((a, b) => b.count - a.count);

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-8">
      <div className="space-y-2">
        <h1 className="text-lg font-semibold tracking-tight">
          {dict.modelsIndex.heading}
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          {dict.modelsIndex.description}
        </p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {catalogModels.map((m) => (
          <li key={m.id}>
            <Link
              href={`/${locale}/models/${m.id}`}
              className="flex items-center justify-between gap-3 rounded-xl bg-card p-4 text-sm ring-1 ring-foreground/10 transition-colors hover:bg-muted/40 hover:ring-foreground/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40"
            >
              <span className="font-medium">{m.name}</span>
              <Badge variant="secondary">
                {dict.modelsIndex.tokensCount(m.count)}
              </Badge>
            </Link>
          </li>
        ))}
      </ul>

      <p className="max-w-3xl text-xs leading-5 text-muted-foreground">
        {dict.model.scopeNote}
      </p>
    </div>
  );
}
