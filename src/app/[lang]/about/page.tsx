import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";

import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n";
import { behaviorTags } from "@/data/types";
import { getUniqueSources } from "@/lib/sources";
import { Separator } from "@/components/ui/separator";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const url = `/${locale}/about`;
  return {
    title: dict.about.title,
    description: dict.about.definition,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": "/zh/about",
        en: "/en/about",
        "x-default": "/zh/about",
      },
    },
    openGraph: { url },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const sources = getUniqueSources();

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-8">
      <div className="space-y-2">
        <h1 className="text-lg font-semibold tracking-tight">
          {dict.about.heading}
        </h1>
      </div>

      <div className="space-y-2">
        <h2 className="text-base font-semibold">
          {dict.about.definitionTitle}
        </h2>
        <p className="text-sm leading-6 text-muted-foreground">
          {dict.about.definition}
        </p>
        <p className="text-sm leading-6 text-muted-foreground">
          {dict.about.definitionDetail}
        </p>
      </div>

      <Separator />

      <div className="space-y-3">
        <h2 className="text-base font-semibold">{dict.about.tagsTitle}</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          {behaviorTags.map((tag) => (
            <div key={tag}>
              <dt className="text-sm font-medium">{dict.tags[tag]}</dt>
              <dd className="mt-0.5 text-sm leading-6 text-muted-foreground">
                {dict.tagDescriptions[tag]}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Separator />

      <div className="space-y-3">
        <h2 className="text-base font-semibold">
          {dict.about.principlesTitle}
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
          {dict.about.principles.map((principle, i) => (
            <li key={i}>{principle}</li>
          ))}
        </ul>
      </div>

      <Separator />

      <div className="space-y-3">
        <h2 className="text-base font-semibold">{dict.about.sourcesTitle}</h2>
        <ul className="space-y-2">
          {sources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4 hover:text-muted-foreground"
              >
                {s.label[locale]}
                <ExternalLink className="size-3" />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-6 text-muted-foreground">
          {dict.about.llmsNote}{" "}
          <a
            href="/llms.txt"
            className="font-mono underline underline-offset-4 hover:text-foreground"
          >
            /llms.txt
          </a>{" "}
          ·{" "}
          <a
            href="/llms-full.txt"
            className="font-mono underline underline-offset-4 hover:text-foreground"
          >
            /llms-full.txt
          </a>
        </p>
      </div>
    </div>
  );
}
