"use client";

import * as React from "react";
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
  /**
   * 目录页专用：持有实时目录 URL 的 ref（筛选状态每次键击都变）。
   * 传入后 href 不再携带 ?from=（避免每次键击改写全部卡片 href、击穿 memo），
   * 返回目标在点击瞬间从 ref 读取；新标签页打开等无 sessionStorage 场景下，
   * 详情页返回链接回退到目录首页。
   */
  returnToBaseRef?: React.RefObject<string>;
  headingLevel?: "h2" | "h3";
}

export const TokenCard = React.memo(function TokenCard({
  token,
  models,
  locale,
  tagLabels,
  tagDescriptions,
  copyLabels,
  returnTo,
  returnToBaseRef,
  headingLevel = "h3",
}: TokenCardProps) {
  const modelNames = token.models.map(
    (id) => models.find((m) => m.id === id)?.name ?? id,
  );
  const Heading = headingLevel;
  // ref 模式下 href 保持恒定（不含 ?from=），memo 才不会被筛选状态击穿
  const href = buildTokenDetailHref(
    locale,
    token.id,
    returnToBaseRef ? undefined : returnTo,
  );

  function resolveReturnTo(): string | undefined {
    if (returnToBaseRef) {
      return `${returnToBaseRef.current}#token-${token.id}`;
    }
    return returnTo;
  }

  return (
    <Card
      id={`token-${token.id}`}
      className="relative h-full scroll-mt-40 transition-colors [content-visibility:auto] [contain-intrinsic-size:auto_240px] target:ring-3 target:ring-signal/70 hover:bg-muted/40 hover:ring-foreground/20 sm:scroll-mt-24"
    >
      <CardHeader>
        <Heading className="font-mono text-sm leading-snug font-medium break-all">
          <Link
            href={href}
            prefetch={false}
            onNavigate={() => {
              try {
                const target = resolveReturnTo();
                if (target) {
                  window.history.replaceState(
                    window.history.state,
                    "",
                    target,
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
});
