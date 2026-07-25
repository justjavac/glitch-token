import type { Locale } from "@/data/types";
import { zh, type Dictionary } from "./dictionaries/zh";
import { en } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { zh, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
