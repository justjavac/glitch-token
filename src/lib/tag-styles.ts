import type { BehaviorTag } from "@/data/types";

/**
 * 行为标签的配色编码：欠训练=琥珀、不可说=红、多义=紫、指纹=绿。
 * 用于筛选 chip、卡片标签、详情页标签三处，保持一致的视觉语义。
 */
export const tagChipClasses: Record<BehaviorTag, string> = {
  undertrained:
    "border-amber-500/40 bg-amber-500/8 text-amber-700 dark:text-amber-300",
  unspeakable:
    "border-red-500/40 bg-red-500/8 text-red-700 dark:text-red-300",
  polysemantic:
    "border-violet-500/40 bg-violet-500/8 text-violet-700 dark:text-violet-300",
  fingerprint:
    "border-emerald-500/40 bg-emerald-500/8 text-emerald-700 dark:text-emerald-300",
};

/** 行为帮助列表等处使用的小色点 */
export const tagDotClasses: Record<BehaviorTag, string> = {
  undertrained: "bg-amber-500",
  unspeakable: "bg-red-500",
  polysemantic: "bg-violet-500",
  fingerprint: "bg-emerald-500",
};
