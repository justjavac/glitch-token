"use client";

import { Check, ChevronDown } from "lucide-react";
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
  };
}

/** 模型筛选：下拉选项带 token 数量 */
export function ModelFilter({
  models,
  totalCount,
  value,
  onChange,
  labels,
}: ModelFilterProps) {
  const options: ModelFilterOption[] = [
    { id: "", name: labels.filterAll, count: totalCount },
    ...models,
  ];
  const current =
    options.find((o) => o.id === (value ?? "")) ?? options[0];

  return (
    <Select.Root
      value={value ?? ""}
      onValueChange={(v) => onChange((v as string) || null)}
    >
      <Select.Trigger
        aria-label={labels.filterLabel}
        className={cn(
          controlClass,
          "flex cursor-pointer items-center gap-2 text-left sm:w-52",
        )}
      >
        <span className="min-w-0 flex-1 truncate">{current.name}</span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {current.count}
        </span>
        <Select.Icon className="text-muted-foreground">
          <ChevronDown aria-hidden="true" className="size-4" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          sideOffset={4}
          className="z-50"
          alignItemWithTrigger={false}
        >
          <Select.Popup className={cn(popupClass, "w-56")}>
            {options.map((o) => (
              <Select.Item
                key={o.id || "__all__"}
                value={o.id}
                label={o.name}
                className={itemClass}
              >
                <span className="min-w-0 flex-1 truncate">{o.name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {o.count}
                </span>
                <Select.ItemIndicator className="text-signal">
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
