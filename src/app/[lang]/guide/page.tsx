import type { Metadata } from "next";
import Link from "next/link";

import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const url = `/${locale}/guide`;
  return {
    title: dict.guide.title,
    description: dict.guide.intro,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": "/zh/guide",
        en: "/en/guide",
        "x-default": "/zh/guide",
      },
    },
    openGraph: { url },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-8">
      <div className="space-y-2">
        <h1 className="text-lg font-semibold tracking-tight">
          {dict.guide.heading}
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          {dict.guide.intro}
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold">{dict.guide.stepsTitle}</h2>
        <ol className="space-y-4">
          {dict.guide.steps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="font-mono text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-medium">{step.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <Separator />

      <div className="space-y-3">
        <h2 className="text-base font-semibold">{dict.guide.caveatsTitle}</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
          {dict.guide.caveats.map((caveat, i) => (
            <li key={i}>{caveat}</li>
          ))}
        </ul>
      </div>

      <Button render={<Link href={`/${locale}`} />}>{dict.guide.cta}</Button>
    </div>
  );
}
