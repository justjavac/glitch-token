"use client";

import * as React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { behaviorTags, type BehaviorTag, type Locale } from "@/data/types";
import { tagChipClasses, tagDotClasses } from "@/lib/tag-styles";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  TokenCard,
  type CatalogModel,
  type CatalogToken,
} from "@/components/token-card";

interface TokenCatalogProps {
  locale: Locale;
  tokens: CatalogToken[];
  models: CatalogModel[];
  labels: {
    searchPlaceholder: string;
    filterAll: string;
    modelFilter: string;
    behaviorFilter: string;
    resultsCount: {
      one: string;
      other: string;
    };
    clearFilters: string;
    clearSearch: string;
    empty: string;
    behaviorHelp: string;
    adjustFilters: string;
    copyToken: {
      copy: string;
      copied: string;
      failed: string;
    };
  };
  tagLabels: Record<BehaviorTag, string> & { all: string };
  tagDescriptions: Record<BehaviorTag, string>;
}

function normalizeSearchValue(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\-_/\.]+/g, "");
}

function matchesSearch(
  value: string,
  rawQuery: string,
  normalizedQuery: string,
): boolean {
  const lowercaseValue = value.toLowerCase();
  return (
    lowercaseValue.includes(rawQuery) ||
    Boolean(
      normalizedQuery &&
        normalizeSearchValue(lowercaseValue).includes(normalizedQuery),
    )
  );
}

export function TokenCatalog({
  locale,
  tokens,
  models,
  labels,
  tagLabels,
  tagDescriptions,
}: TokenCatalogProps) {
  const [query, setQuery] = React.useState("");
  const [modelId, setModelId] = React.useState<string | null>(null);
  const [tag, setTag] = React.useState<BehaviorTag | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const didInitializeUrlSync = React.useRef(false);

  // 挂载时从 URL 恢复一次筛选状态（可分享的筛选链接）
  /* eslint-disable react-hooks/set-state-in-effect -- 仅在挂载时从 URL 恢复一次 */
  React.useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q = p.get("q");
    const m = p.get("model");
    const t = p.get("tag");
    if (q) setQuery(q);
    if (m && models.some((model) => model.id === m)) setModelId(m);
    if (t && (behaviorTags as readonly string[]).includes(t)) {
      setTag(t as BehaviorTag);
    }
  }, [models]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // 状态变化时写回 URL（不触发路由，仅替换历史记录）
  React.useEffect(() => {
    if (!didInitializeUrlSync.current) {
      didInitializeUrlSync.current = true;
      return;
    }

    const p = new URLSearchParams(window.location.search);
    p.delete("q");
    p.delete("model");
    p.delete("tag");
    if (query) p.set("q", query);
    if (modelId) p.set("model", modelId);
    if (tag) p.set("tag", tag);
    const qs = p.toString();
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`,
    );
  }, [query, modelId, tag]);

  // “/” 快捷键聚焦搜索框
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // 从详情页返回后，在筛选状态恢复完成时对齐一次原卡片（之后不再跟随筛选变化滚动）。
  const didAlignHash = React.useRef(false);
  React.useEffect(() => {
    if (didAlignHash.current) return;

    let targetId: string;
    try {
      targetId = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      // 畸形 hash（如 %#）没有可对齐的目标，放弃对齐。
      didAlignHash.current = true;
      return;
    }
    if (!targetId.startsWith("token-")) {
      didAlignHash.current = true;
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ block: "start" });
        didAlignHash.current = true;
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [query, modelId, tag]);

  const modelNameById = React.useMemo(
    () => new Map(models.map((model) => [model.id, model.name])),
    [models],
  );

  const modelCountById = React.useMemo(
    () =>
      new Map(
        models.map((model) => [
          model.id,
          tokens.filter((t) => t.models.includes(model.id)).length,
        ]),
      ),
    [models, tokens],
  );

  const filtered = React.useMemo(() => {
    const rawQuery = query.trim().toLowerCase();
    const normalizedQuery = normalizeSearchValue(rawQuery);
    return tokens.filter((t) => {
      if (modelId && !t.models.includes(modelId)) return false;
      if (tag && !t.tags.includes(tag)) return false;
      if (!rawQuery) return true;
      return (
        matchesSearch(t.token, rawQuery, normalizedQuery) ||
        (t.displayToken
          ? matchesSearch(t.displayToken, rawQuery, normalizedQuery)
          : false) ||
        matchesSearch(t.summary, rawQuery, normalizedQuery) ||
        t.models.some((id) =>
          matchesSearch(
            modelNameById.get(id) ?? id,
            rawQuery,
            normalizedQuery,
          ),
        )
      );
    });
  }, [tokens, modelNameById, query, modelId, tag]);
  const hasFilters = Boolean(query || modelId || tag);
  const resultsMessage = (
    filtered.length === 1
      ? labels.resultsCount.one
      : labels.resultsCount.other
  ).replace("{count}", String(filtered.length));
  const catalogHref = React.useMemo(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (modelId) params.set("model", modelId);
    if (tag) params.set("tag", tag);
    const search = params.toString();
    return `/${locale}${search ? `?${search}` : ""}`;
  }, [locale, query, modelId, tag]);
  const activeFilters = [
    query ? { key: "query", label: `“${query}”` } : null,
    modelId
      ? { key: "model", label: modelNameById.get(modelId) ?? modelId }
      : null,
    tag ? { key: "tag", label: tagLabels[tag] } : null,
  ].filter(
    (value): value is { key: string; label: string } => Boolean(value),
  );

  function clearFilters() {
    setQuery("");
    setModelId(null);
    setTag(null);
  }

  return (
    <section className="min-w-0 space-y-4">
      <div id="catalog-controls" className="relative scroll-mt-20">
        <Search
          aria-hidden="true"
          className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.searchPlaceholder}
          aria-label={labels.searchPlaceholder}
          aria-controls="token-results"
          autoComplete="off"
          spellCheck={false}
          className="pr-9 pl-9"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={labels.clearSearch}
            className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        ) : (
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border bg-muted px-1.5 font-mono text-xs text-muted-foreground sm:inline-flex"
          >
            /
          </kbd>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:block sm:space-y-4">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-xs font-medium text-muted-foreground">
            {labels.modelFilter}
          </legend>
          <select
            value={modelId ?? ""}
            onChange={(event) => setModelId(event.target.value || null)}
            aria-label={labels.modelFilter}
            aria-controls="token-results"
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:hidden"
          >
            <option value="">{labels.filterAll}</option>
            {models.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name} ({modelCountById.get(model.id) ?? 0})
              </option>
            ))}
          </select>
          <div className="hidden gap-2 sm:flex sm:flex-wrap">
            <Button
              size="sm"
              variant={modelId === null ? "signal" : "outline"}
              aria-pressed={modelId === null}
              aria-controls="token-results"
              onClick={() => setModelId(null)}
            >
              {labels.filterAll}
            </Button>
            {models.map((m) => (
              <Button
                key={m.id}
                size="sm"
                variant={modelId === m.id ? "signal" : "outline"}
                aria-pressed={modelId === m.id}
                aria-controls="token-results"
                onClick={() => setModelId(m.id)}
              >
                {m.name} ({modelCountById.get(m.id) ?? 0})
              </Button>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-xs font-medium text-muted-foreground">
            {labels.behaviorFilter}
          </legend>
          <select
            value={tag ?? ""}
            onChange={(event) =>
              setTag((event.target.value || null) as BehaviorTag | null)
            }
            aria-label={labels.behaviorFilter}
            aria-controls="token-results"
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:hidden"
          >
            <option value="">{tagLabels.all}</option>
            {behaviorTags.map((behaviorTag) => (
              <option key={behaviorTag} value={behaviorTag}>
                {tagLabels[behaviorTag]}
              </option>
            ))}
          </select>
          <div className="hidden flex-wrap gap-2 sm:flex">
            <Button
              size="sm"
              variant={tag === null ? "signal" : "outline"}
              aria-pressed={tag === null}
              aria-controls="token-results"
              onClick={() => setTag(null)}
            >
              {tagLabels.all}
            </Button>
            {behaviorTags.map((behaviorTag) => (
              <Button
                key={behaviorTag}
                size="sm"
                variant={tag === behaviorTag ? "signal" : "outline"}
                aria-pressed={tag === behaviorTag}
                aria-controls="token-results"
                aria-describedby={`tag-description-${behaviorTag}`}
                title={tagDescriptions[behaviorTag]}
                className={
                  tag === behaviorTag ? undefined : tagChipClasses[behaviorTag]
                }
                onClick={() => setTag(behaviorTag)}
              >
                {tagLabels[behaviorTag]}
              </Button>
            ))}
          </div>
        </fieldset>
      </div>

      <details className="rounded-lg border bg-muted/25 px-3 py-2 text-xs">
        <summary className="min-h-11 cursor-pointer content-center font-medium text-muted-foreground hover:text-foreground sm:min-h-7">
          {labels.behaviorHelp}
        </summary>
        <dl className="mt-2 grid gap-2 border-t pt-3 sm:grid-cols-2">
          {behaviorTags.map((behaviorTag) => (
            <div key={behaviorTag}>
              <dt className="flex items-center gap-1.5 font-medium text-foreground">
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${tagDotClasses[behaviorTag]}`}
                />
                {tagLabels[behaviorTag]}
              </dt>
              <dd
                id={`tag-description-${behaviorTag}`}
                className="mt-0.5 leading-5 text-muted-foreground"
              >
                {tagDescriptions[behaviorTag]}
              </dd>
            </div>
          ))}
        </dl>
      </details>

      <div className="sticky top-14 z-30 -mx-4 border-y bg-background/95 px-4 py-2 shadow-sm backdrop-blur-sm sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none">
        <div className="flex min-h-7 items-center justify-between gap-2">
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-xs text-muted-foreground"
          >
            {resultsMessage}
          </p>
          <div className="flex items-center gap-1">
            <a
              href="#catalog-controls"
              className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:hidden"
            >
              <SlidersHorizontal className="size-3.5" />
              {labels.adjustFilters}
            </a>
            {hasFilters ? (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                {labels.clearFilters}
              </Button>
            ) : null}
          </div>
        </div>
        {activeFilters.length > 0 ? (
          <div className="mt-1.5 flex gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
            {activeFilters.map((activeFilter) => (
              <Badge
                key={activeFilter.key}
                variant="outline"
                className="max-w-44 truncate border-signal/35 bg-signal/8"
              >
                {activeFilter.label}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div
          id="token-results"
          className="space-y-3 py-12 text-center"
        >
          <p className="text-sm text-muted-foreground">{labels.empty}</p>
          {hasFilters ? (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              {labels.clearFilters}
            </Button>
          ) : null}
        </div>
      ) : (
        <div id="token-results" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((t) => (
            <TokenCard
              key={t.id}
              token={t}
              models={models}
              locale={locale}
              tagLabels={tagLabels}
              tagDescriptions={tagDescriptions}
              copyLabels={labels.copyToken}
              returnTo={`${catalogHref}#token-${t.id}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
