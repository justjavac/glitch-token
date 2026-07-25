import { Suspense } from "react";
import Link from "next/link";

import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangSwitcher } from "@/components/lang-switcher";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="rounded-sm font-mono text-sm font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40"
        >
          {dict.site.name}
          <span className="ml-2 hidden text-muted-foreground sm:inline">
            {dict.site.tagline}
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <Suspense
            fallback={
              <span
                aria-hidden="true"
                className="h-11 w-24 rounded-lg sm:h-7"
              />
            }
          >
            <LangSwitcher locale={locale} labels={dict.lang} />
          </Suspense>
          <ThemeToggle labels={dict.theme} />
        </div>
      </div>
    </header>
  );
}
