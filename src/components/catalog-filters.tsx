"use client";

import * as React from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { Combobox } from "@base-ui/react/combobox";
import { Select } from "@base-ui/react/select";

import { behaviorTags, type BehaviorTag } from "@/data/types";
import { tagDotClasses } from "@/lib/tag-styles";
import { cn } from "@/lib/utils";

const controlClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 text-base transition-colors outline-none sm:h-8 md:text-sm dark:bg-input/30";
const popupClass =
  "z-50 max-h-72 min-w-56 overflow-y-auto rounded-lg border bg-background p-1 shadow-md";
const itemClass =
  "flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-muted";

export interface ModelFilterOption {
  id: string;
  name: string;
  count: number;
}

interface ModelFilterProps {
  models: ModelFilterOption[];
  totalCount: number;
  value: string | null;
  onChange: (id: string | null) => void;
  labels: {
    filterLabel: string;
    filterAll: string;
    searchPlaceholder: string;
    noMatch: string;
  };
}

/** 模型筛选：带搜索的 combobox（输入即过滤，选项带 token 数量） */
export function ModelFilter({
  models,
  totalCount,
  value,
  onChange,
  labels,
}: ModelFilterProps) {
  const ALL = "";
  const [query, setQuery] = React.useState("");
  const options = React.useMemo(
    () => [
      { id: ALL, name: labels.filterAll, count: totalCount },
      ...models,
    ],
    [models, labels.filterAll, totalCount],
  );
  const nameById = React.useMemo(
    () => new Map(options.map((o) => [o.id, `${o.name} (${o.count})`])),
    [options],
  );
  const normalized = query.trim().toLowerCase();
  const visible = normalized
    ? options.filter((o) => o.name.toLowerCase().includes(normalized))
    : options;

  return (
    <Combobox.Root
      value={value ?? ALL}
      onValueChange={(v) => {
        onChange(v === ALL ? null : (v as string));
        setQuery("");
      }}
      onInputValueChange={(v) => setQuery(v)}
      itemToStringLabel={(id) => nameById.get(id as string) ?? labels.filterAll}
      autoHighlight
    >
      <div className="relative sm:w-52">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
        />
        <Combobox.Input
          aria-label={labels.filterLabel}
          placeholder={labels.searchPlaceholder}
          className={cn(controlClass, "pr-7 pl-8")}
        />
        <Combobox.Trigger
          aria-label={labels.filterLabel}
          className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
        >
          <ChevronDown aria-hidden="true" className="size-4" />
        </Combobox.Trigger>
      </div>
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={4} className="z-50">
          <Combobox.Popup className={popupClass}>
            {visible.map((o) => (
              <Combobox.Item key={o.id || "__all__"} value={o.id} className={itemClass}>
                <span className="min-w-0 flex-1 truncate">{o.name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {o.count}
                </span>
                <Combobox.ItemIndicator className="text-signal">
                  <Check aria-hidden="true" className="size-4" />
                </Combobox.ItemIndicator>
              </Combobox.Item>
            ))}
            {visible.length === 0 ? (
              <Combobox.Empty className="px-2 py-3 text-center text-sm text-muted-foreground">
                {labels.noMatch}
              </Combobox.Empty>
            ) : null}
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

interface TagFilterProps {
  value: BehaviorTag | null;
  onChange: (tag: BehaviorTag | null) => void;
  labels: { filterLabel: string };
  tagLabels: Record<BehaviorTag, string> & { all: string };
  tagDescriptions: Record<BehaviorTag, string>;
}

/** 行为类型筛选：下拉选项内附含义说明 */
export function TagFilter({
  value,
  onChange,
  labels,
  tagLabels,
  tagDescriptions,
}: TagFilterProps) {
  return (
    <Select.Root
      value={value ?? ""}
      onValueChange={(v) => onChange((v || null) as BehaviorTag | null)}
    >
      <Select.Trigger
        aria-label={labels.filterLabel}
        className={cn(
          controlClass,
          "flex cursor-pointer items-center gap-2 text-left sm:w-48",
        )}
      >
        {value ? (
          <span
            aria-hidden="true"
            className={cn("size-1.5 shrink-0 rounded-full", tagDotClasses[value])}
          />
        ) : null}
        <span className="min-w-0 flex-1 truncate">
          {value ? tagLabels[value] : tagLabels.all}
        </span>
        <Select.Icon className="ml-auto text-muted-foreground">
          <ChevronDown aria-hidden="true" className="size-4" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={4} className="z-50" alignItemWithTrigger={false}>
          <Select.Popup className={cn(popupClass, "w-72")}>
            <Select.Item value="" label={tagLabels.all} className={itemClass}>
              <span className="size-1.5 shrink-0" />
              <span className="min-w-0 flex-1">{tagLabels.all}</span>
              <Select.ItemIndicator className="text-signal">
                <Check aria-hidden="true" className="size-4" />
              </Select.ItemIndicator>
            </Select.Item>
            {behaviorTags.map((tag) => (
              <Select.Item
                key={tag}
                value={tag}
                label={tagLabels[tag]}
                className={cn(itemClass, "items-start")}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-1.5 size-1.5 shrink-0 rounded-full",
                    tagDotClasses[tag],
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span className="block">{tagLabels[tag]}</span>
                  <span className="block text-xs leading-5 text-muted-foreground">
                    {tagDescriptions[tag]}
                  </span>
                </span>
                <Select.ItemIndicator className="mt-0.5 text-signal">
                  <Check aria-hidden="true" className="size-4" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
