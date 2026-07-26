import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangSwitcher } from "@/components/lang-switcher";
import { GithubLink } from "@/components/github-link";
import { SiteNav } from "@/components/site-nav";
import logo from "../../public/logo.svg";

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
          className="hidden items-center gap-2 rounded-sm font-mono text-base font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40 sm:inline-flex"
        >
          <Image
            src={logo}
            alt=""
            width={22}
            height={22}
            className="rounded-[6px]"
          />
          {dict.site.name}
        </Link>
        <SiteNav
          locale={locale}
          labels={{ menu: dict.navigation.menu, ...dict.navigation.nav }}
        />
        <div className="flex items-center gap-1">
          <Suspense
            fallback={
              <span aria-hidden="true" className="size-9 rounded-lg sm:size-8" />
            }
          >
            <LangSwitcher locale={locale} labels={dict.lang} />
          </Suspense>
          <GithubLink label={dict.navigation.sourceCode} />
          <ThemeToggle labels={dict.theme} />
        </div>
      </div>
    </header>
  );
}
