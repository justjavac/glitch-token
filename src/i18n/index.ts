import { defaultLocale, type Locale } from "@/data/types";
import { zh, type Dictionary } from "./dictionaries/zh";
import { en } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { zh, en };

/**
 * 未知语言段（如 /foo、/favicon.ico 命中 [lang]）回退到默认语言，
 * 由 [lang]/layout.tsx 的 notFound() 决定 404，避免取字典时直接崩溃。
 */
export function getDictionary(locale: Locale | string): Dictionary {
  return dictionaries[locale as Locale] ?? dictionaries[defaultLocale];
}

export type { Dictionary };
