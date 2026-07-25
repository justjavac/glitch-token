"use client";

import Link from "next/link";

import type { BehaviorTag, Locale } from "@/data/types";
import {
  buildTokenDetailHref,
  navigationTargetStorageKey,
} from "@/lib/navigation-context";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
  returnTo?: string;
  headingLevel?: "h2" | "h3";
}

export function TokenCard({
  token,
  models,
  locale,
  tagLabels,
  tagDescriptions,
  returnTo,
  headingLevel = "h3",
}: TokenCardProps) {
  const modelNames = token.models.map(
    (id) => models.find((m) => m.id === id)?.name ?? id,
  );
  const Heading = headingLevel;
  const href = buildTokenDetailHref(locale, token.id, returnTo);

  return (
    <Link
      id={`token-${token.id}`}
      href={href}
      prefetch={false}
      onNavigate={() => {
        try {
          if (returnTo) {
            window.history.replaceState(window.history.state, "", returnTo);
          }
          window.sessionStorage.setItem(navigationTargetStorageKey, href);
        } catch {
          // Navigation still works when storage is unavailable.
        }
      }}
      className="group block scroll-mt-40 rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-signal/40 sm:scroll-mt-24"
    >
      <Card className="h-full transition-colors group-hover:border-signal/40 group-hover:bg-muted/40">
        <CardHeader>
          <Heading className="font-mono text-sm leading-snug font-medium break-all">
            {token.displayToken ?? token.token}
          </Heading>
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
          <span
            title={token.tags.map((tag) => tagDescriptions[tag]).join(" ")}
            className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
            {token.tags.length > 0
              ? token.tags.map((tag) => tagLabels[tag]).join(" · ")
              : token.behaviorsLabel}
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
