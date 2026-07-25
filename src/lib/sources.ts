import { tokens } from "@/data/tokens";
import type { Localized } from "@/data/types";

/** 全部 token 的来源链接（按 url 去重，保持首次出现顺序） */
export function getUniqueSources(): { label: Localized; url: string }[] {
  const seen = new Map<string, Localized>();
  for (const t of tokens) {
    for (const l of t.links ?? []) {
      if (!seen.has(l.url)) seen.set(l.url, l.label);
    }
  }
  return [...seen].map(([url, label]) => ({ label, url }));
}
