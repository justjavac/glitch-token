"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Languages } from "lucide-react";

import { localePrefixPattern, type Locale } from "@/data/types";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LangSwitcherProps {
  locale: Locale;
  labels: {
    label: string;
    zh: string;
    en: string;
  };
}

/** 两种语言互切：渲染为真实链接（可抓取），指向同一页面的另一语言版本 */
export function LangSwitcher({ locale, labels }: LangSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const target: Locale = locale === "zh" ? "en" : "zh";
  const baseHref = `/${target}${pathname.replace(localePrefixPattern, "")}`;
  const query = searchParams.toString();
  const href = query ? `${baseHref}?${query}` : baseHref;

  return (
    <Link
      href={href}
      hrefLang={target === "zh" ? "zh-CN" : "en"}
      aria-label={`${labels.label}: ${labels[target]}`}
      className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-base")}
    >
      <Languages />
      <span className="hidden sm:inline">{labels[target]}</span>
    </Link>
  );
}
