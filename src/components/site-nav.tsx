"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { localePrefixPattern, type Locale } from "@/data/types";
import { cn } from "@/lib/utils";

interface SiteNavProps {
  locale: Locale;
  labels: {
    menu: string;
    catalog: string;
    models: string;
    guide: string;
    about: string;
  };
}

/** 顶部主导航：当前栏目高亮（token 详情页归入“目录”） */
export function SiteNav({ locale, labels }: SiteNavProps) {
  const pathname = usePathname();
  const subpath = pathname.replace(localePrefixPattern, "") || "/";

  const items = [
    {
      href: `/${locale}`,
      label: labels.catalog,
      active: subpath === "/" || subpath.startsWith("/tokens/"),
    },
    {
      href: `/${locale}/models`,
      label: labels.models,
      active: subpath === "/models" || subpath.startsWith("/models/"),
    },
    {
      href: `/${locale}/guide`,
      label: labels.guide,
      active: subpath === "/guide" || subpath.startsWith("/guide/"),
    },
    {
      href: `/${locale}/about`,
      label: labels.about,
      active: subpath === "/about" || subpath.startsWith("/about/"),
    },
  ];

  return (
    <nav aria-label={labels.menu} className="flex items-center gap-0.5">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "true" : undefined}
          className={cn(
            "rounded-lg px-1.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40 sm:px-2.5 sm:text-base",
            item.active
              ? "bg-muted font-medium text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
