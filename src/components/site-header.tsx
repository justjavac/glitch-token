import { Suspense } from "react";
import Link from "next/link";

import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangSwitcher } from "@/components/lang-switcher";
import { SiteNav } from "@/components/site-nav";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6">
        {/* 移动端隐藏 logo，首页入口由导航的“目录”承担 */}
        <Link
          href={`/${locale}`}
          className="hidden rounded-sm font-mono text-base font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40 sm:inline"
        >
          {dict.site.name}
          <span className="ml-2 hidden text-muted-foreground md:inline">
            {dict.site.tagline}
          </span>
        </Link>
        <SiteNav
          locale={locale}
          labels={{ menu: dict.navigation.menu, ...dict.navigation.nav }}
        />
        <div className="flex items-center gap-1">
          <Suspense
            fallback={
              <span
                aria-hidden="true"
                className="h-11 w-9 rounded-lg sm:h-7 sm:w-24"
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
