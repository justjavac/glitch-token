import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n";
import logo from "../../public/logo.svg";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const nav = dict.navigation.nav;
  const sections = [
    { href: `/${locale}`, label: nav.catalog },
    { href: `/${locale}/models`, label: nav.models },
    { href: `/${locale}/guide`, label: nav.guide },
    { href: `/${locale}/about`, label: nav.about },
  ];
  const resources = [
    { href: "/llms.txt", label: "llms.txt" },
    { href: "/llms-full.txt", label: "llms-full.txt" },
    { href: "/tokens.json", label: "tokens.json" },
  ];
  const linkClass =
    "rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40";

  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-sm sm:grid-cols-3 sm:px-6">
        <div className="space-y-1.5">
          <p className="flex items-center gap-2 font-mono font-medium text-foreground">
            <Image
              src={logo}
              alt=""
              width={20}
              height={20}
              className="rounded-[5px]"
            />
            {dict.site.name}
          </p>
          <p className="text-muted-foreground">{dict.site.evidenceNote}</p>
        </div>
        <nav aria-label={dict.footer.siteNav} className="space-y-1.5">
          <h2 className="text-xs font-medium text-muted-foreground">
            {dict.footer.siteNav}
          </h2>
          <ul className="space-y-1.5">
            {sections.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-1.5">
          <h2 className="text-xs font-medium text-muted-foreground">
            {dict.footer.resources}
          </h2>
          <ul className="space-y-1.5">
            {resources.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`font-mono ${linkClass}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
