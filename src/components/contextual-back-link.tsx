"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import type { Locale } from "@/data/types";
import {
  getSafeReturnHref,
  navigationTargetStorageKey,
} from "@/lib/navigation-context";

interface ContextualBackLinkProps {
  locale: Locale;
  label: string;
}

export function ContextualBackLink({
  locale,
  label,
}: ContextualBackLinkProps) {
  const searchParams = useSearchParams();
  const href = getSafeReturnHref(searchParams.get("from") ?? undefined, locale);

  return <CatalogBackLink href={href} label={label} />;
}

interface CatalogBackLinkProps {
  href: string;
  label: string;
}

export function CatalogBackLink({ href, label }: CatalogBackLinkProps) {
  const router = useRouter();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    try {
      const rememberedTarget = window.sessionStorage.getItem(
        navigationTargetStorageKey,
      );
      const target = rememberedTarget
        ? new URL(rememberedTarget, window.location.origin)
        : null;
      const isCurrentTarget =
        target?.pathname === window.location.pathname &&
        target.search === window.location.search;

      window.sessionStorage.removeItem(navigationTargetStorageKey);

      if (isCurrentTarget && window.history.length > 1) {
        event.preventDefault();
        router.back();
      }
    } catch {
      // The regular Link remains a safe fallback when storage is unavailable.
    }
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40 sm:min-h-0"
    >
      <ArrowLeft className="size-4" />
      {label}
    </Link>
  );
}
