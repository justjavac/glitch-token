import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n";
import { models } from "@/data/models";
import { tokens } from "@/data/tokens";
import { getRelated, getTags } from "@/data/taxonomy";
import { sortModelIds } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { tagChipClasses } from "@/lib/tag-styles";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CopyButton } from "@/components/copy-button";
import { JsonLd } from "@/components/json-ld";
import {
  CatalogBackLink,
  ContextualBackLink,
} from "@/components/contextual-back-link";

export function generateStaticParams() {
  return tokens.map((t) => ({ id: t.id }));
}

function findToken(id: string) {
  return tokens.find((t) => t.id === id);
}

/** 行为来源链接的锚文本：优先使用来源域名，便于识别 */
function sourceLabel(url: string, fallback: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "lesswrong.com") return "LessWrong";
    if (host === "arxiv.org") return "arXiv";
    if (host === "github.com") return "GitHub";
    return host;
  } catch {
    return fallback;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  const token = findToken(id);
  if (!token) return {};
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const title = token.displayToken ?? token.token;
  const description = token.summary[locale];
  const url = `/${locale}/tokens/${token.id}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": `/zh/tokens/${token.id}`,
        en: `/en/tokens/${token.id}`,
        "x-default": `/zh/tokens/${token.id}`,
      },
    },
    openGraph: {
      type: "article",
      title,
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

export default async function TokenDetailPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const token = findToken(id);
  if (!token) notFound();

  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const tokenModels = sortModelIds(token.models).map(
    (mid) => models.find((m) => m.id === mid) ?? { id: mid, name: mid },
  );
  const tags = getTags(token.id);
  const related = getRelated(token.id).flatMap((rid) => {
    const t = tokens.find((x) => x.id === rid);
    return t ? [t] : [];
  });

  const homeUrl = `${siteUrl}/${locale}`;
  const pageUrl = `${homeUrl}/tokens/${token.id}`;
  const headline = token.displayToken ?? token.token;
  const index = tokens.findIndex((t) => t.id === token.id);
  const prev = index > 0 ? tokens[index - 1] : null;
  const next = index >= 0 && index < tokens.length - 1 ? tokens[index + 1] : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dict.site.name, item: homeUrl },
          { "@type": "ListItem", position: 2, name: headline, item: pageUrl },
        ],
      },
      {
        "@type": "Article",
        headline,
        description: token.summary[locale],
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        url: pageUrl,
        isPartOf: { "@type": "WebSite", name: dict.site.name, url: homeUrl },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-10">
      <JsonLd data={jsonLd} />
      <Suspense
        fallback={
          <CatalogBackLink href={`/${locale}`} label={dict.token.back} />
        }
      >
        <ContextualBackLink locale={locale} label={dict.token.back} />
      </Suspense>

      <div className="space-y-3">
        <h1 className="break-all font-mono text-2xl font-semibold sm:text-3xl">
          {token.displayToken ?? token.token}
        </h1>
        <p className="leading-7 text-muted-foreground">
          {token.summary[locale]}
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-medium text-muted-foreground">
            {dict.token.rawToken}
          </h2>
          <CopyButton
            text={token.token}
            labels={{
              copy: dict.token.copy,
              copied: dict.token.copied,
              failed: dict.token.failed,
            }}
          />
        </div>
        <pre className="overflow-x-auto rounded-lg border bg-muted/50 p-3 font-mono text-sm break-all whitespace-pre-wrap select-all">
          {JSON.stringify(token.token)}
        </pre>
        {token.displayToken?.includes("␣") ? (
          <p className="text-xs leading-5 text-muted-foreground">
            <code className="mr-1 rounded bg-muted px-1 py-0.5 font-mono text-foreground">
              ␣
            </code>
            {dict.token.visibleSpaceHint}
          </p>
        ) : null}
      </div>

      <Separator />

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">{dict.token.behaviors}</h2>
        <ul className="space-y-3">
          {token.behaviors.map((b, i) => (
            <li key={i} className="flex gap-3">
              <span className="font-mono text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="leading-7">
                {b.description[locale]}
                {b.link ? (
                  <a
                    href={b.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1.5 inline-flex items-center gap-0.5 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    {sourceLabel(b.link, dict.token.source)}
                    <ExternalLink className="size-3" />
                  </a>
                ) : null}
                {b.repro ? (
                  <a
                    href={b.repro}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1.5 inline-flex items-center gap-0.5 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    {dict.token.repro}
                    <ExternalLink className="size-3" />
                  </a>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Separator />

      <dl className="grid gap-4 text-sm sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <dt className="text-muted-foreground">{dict.token.models}</dt>
          <dd className="flex flex-wrap gap-2">
            {tokenModels.map((m) => (
              <Badge
                key={m.id}
                variant="secondary"
                className="min-h-11 px-3 sm:min-h-7 sm:px-2.5"
                render={<Link href={`/${locale}/models/${m.id}`} />}
              >
                {m.name}
              </Badge>
            ))}
          </dd>
        </div>
        {tags.length > 0 ? (
          <div className="space-y-2 sm:col-span-2">
            <dt className="text-muted-foreground">{dict.token.types}</dt>
            <dd className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <Badge
                  key={t}
                  variant="outline"
                  title={dict.tagDescriptions[t]}
                  className={cn("min-h-7 px-2.5", tagChipClasses[t])}
                >
                  {dict.tags[t]}
                </Badge>
              ))}
            </dd>
          </div>
        ) : null}
        {token.tokenizer ? (
          <div className="space-y-1.5">
            <dt className="text-muted-foreground">{dict.token.tokenizer}</dt>
            <dd>
              <code className="font-mono text-xs">{token.tokenizer}</code>
            </dd>
          </div>
        ) : null}
        {token.discoveredBy ? (
          <div className="space-y-1.5">
            <dt className="text-muted-foreground">{dict.token.discoveredBy}</dt>
            <dd>{token.discoveredBy}</dd>
          </div>
        ) : null}
      </dl>

      {token.links && token.links.length > 0 ? (
        <>
          <Separator />
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">{dict.token.links}</h2>
            <ul className="space-y-2">
              {token.links.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4 hover:text-muted-foreground"
                  >
                    {l.label[locale]}
                    <ExternalLink className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}

      {related.length > 0 ? (
        <>
          <Separator />
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">{dict.token.related}</h2>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Badge
                  key={r.id}
                  variant="outline"
                  className="min-h-11 px-3 font-mono sm:min-h-7 sm:px-2.5"
                  render={<Link href={`/${locale}/tokens/${r.id}`} />}
                >
                  {r.displayToken ?? r.token}
                </Badge>
              ))}
            </div>
          </div>
        </>
      ) : null}

      <Separator />

      <nav
        aria-label={dict.token.prevNext}
        className="grid grid-cols-2 gap-3"
      >
        {prev ? (
          <Link
            href={`/${locale}/tokens/${prev.id}`}
            className="flex min-w-0 flex-col gap-1 rounded-lg border p-3 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              {dict.token.prev}
            </span>
            <span className="truncate font-mono text-sm">
              {prev.displayToken ?? prev.token}
            </span>
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={`/${locale}/tokens/${next.id}`}
            className="flex min-w-0 flex-col items-end gap-1 rounded-lg border p-3 text-right transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              {dict.token.next}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </span>
            <span className="max-w-full truncate font-mono text-sm">
              {next.displayToken ?? next.token}
            </span>
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
      </nav>
    </div>
  );
}
