export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

/** 匹配语言前缀路径（如 /zh、/en/...），proxy 重定向与语言切换共用 */
export const localePrefixPattern = new RegExp(
  `^/(${locales.join("|")})(?=/|$)`,
);

export type Localized = Record<Locale, string>;

export const behaviorTags = [
  "undertrained",
  "unspeakable",
  "polysemantic",
  "fingerprint",
] as const;
export type BehaviorTag = (typeof behaviorTags)[number];

export interface GlitchBehavior {
  description: Localized;
  /** 该条表现的来源链接（可选） */
  link?: string;
  /** 该条表现的在线复现/演示链接（可选）：chat 分享对话、演示帖、实验原始数据等 */
  repro?: string;
}

export interface GlitchToken {
  /** 手工 slug，用于路由，如 "gpt3-solidgoldmagikarp" */
  id: string;
  /** 原始 token 字符串（语言无关） */
  token: string;
  /**
   * 含不可见/怪 Unicode 字符时的转义展示形式（可选）：
   * 空格用 ␣ 标出（可能在开头或结尾），其他不可见字符用 \t、\u200C 等转义写法。
   */
  displayToken?: string;
  /** 关联 models.ts 中的 ModelInfo.id */
  models: string[];
  /** 分词器，如 r50k_base / cl100k_base / Llama-3 BPE */
  tokenizer?: string;
  summary: Localized;
  /** 1..n 条具体异常表现，可带来源链接 */
  behaviors: GlitchBehavior[];
  links?: { label: Localized; url: string }[];
  discoveredBy?: string;
}

export interface ModelInfo {
  id: string;
  name: string;
}
