"use client";

import Link from "next/link";

import type { BehaviorTag, Locale } from "@/data/types";
import {
  buildTokenDetailHref,
  navigationTargetStorageKey,
} from "@/lib/navigation-context";
import { tagChipClasses } from "@/lib/tag-styles";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/copy-button";

/** 已在 Server 侧本地化的 token 视图模型（可序列化传给 client 组件） */
export interface CatalogToken {
  id: string;
  token: string;
  displayToken?: string;
  summary: string;
  models: string[];
  tags: BehaviorTag[];
  behaviorsLabel: string;
}

export interface CatalogModel {
  id: string;
  name: string;
}

interface TokenCardProps {
  token: CatalogToken;
  models: CatalogModel[];
  locale: Locale;
  tagLabels: Record<BehaviorTag, string>;
  tagDescriptions: Record<BehaviorTag, string>;
  copyLabels: {
    copy: string;
    copied: string;
    failed: string;
  };
  returnTo?: string;
  headingLevel?: "h2" | "h3";
}

export function TokenCard({
  token,
  models,
  locale,
  tagLabels,
  tagDescriptions,
  copyLabels,
  returnTo,
  headingLevel = "h3",
}: TokenCardProps) {
  const modelNames = token.models.map(
    (id) => models.find((m) => m.id === id)?.name ?? id,
  );
  const Heading = headingLevel;
  const href = buildTokenDetailHref(locale, token.id, returnTo);

  return (
    <Card
      id={`token-${token.id}`}
      className="relative h-full scroll-mt-40 transition-colors target:ring-3 target:ring-signal/70 hover:bg-muted/40 hover:ring-foreground/20 sm:scroll-mt-24"
    >
      <CardHeader>
        <Heading className="font-mono text-sm leading-snug font-medium break-all">
          <Link
            href={href}
            prefetch={false}
            onNavigate={() => {
              try {
                if (returnTo) {
                  window.history.replaceState(
                    window.history.state,
                    "",
                    returnTo,
                  );
                }
                window.sessionStorage.setItem(
                  navigationTargetStorageKey,
                  href,
                );
              } catch {
                // Navigation still works when storage is unavailable.
              }
            }}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-inset focus-visible:after:ring-signal/40"
          >
            {token.displayToken ?? token.token}
          </Link>
        </Heading>
        <CardAction className="relative z-10">
          <CopyButton iconOnly text={token.token} labels={copyLabels} />
        </CardAction>
        <CardDescription className="line-clamp-2">
          {token.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-wrap items-center gap-1.5">
        {modelNames.map((name) => (
          <Badge key={name} variant="secondary">
            {name}
          </Badge>
        ))}
        <span className="relative z-10 ml-auto inline-flex flex-wrap items-center gap-1.5">
          {token.tags.length > 0 ? (
            token.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                title={tagDescriptions[tag]}
                className={tagChipClasses[tag]}
              >
                {tagLabels[tag]}
              </Badge>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">
              {token.behaviorsLabel}
            </span>
          )}
        </span>
      </CardContent>
    </Card>
  );
}
