import { models } from "@/data/models";
import { tokens } from "@/data/tokens";
import type { GlitchToken } from "@/data/types";
import { getUniqueSources } from "./sources";
import { siteUrl } from "./site";

function displayOf(t: GlitchToken): string {
  return t.displayToken ?? t.token;
}

function modelNames(t: GlitchToken): string {
  return t.models
    .map((id) => models.find((m) => m.id === id)?.name ?? id)
    .join(", ");
}

function urlFor(locale: string, t: GlitchToken): string {
  return `${siteUrl}/${locale}/tokens/${t.id}`;
}

const SUMMARY_EN =
  "A curated catalog of LLM glitch tokens — special tokens in large language model vocabularies that act as faulty input units, causing garbled, repetitive, or meaningless output due to training-data anomalies or encoding conflicts. Bilingual site (中文/English); every token entry lists its concrete observed behaviors with source links.";

function uniqueSources(): { label: string; url: string }[] {
  return getUniqueSources().map((s) => ({ label: s.label.en, url: s.url }));
}

/** /llms.txt —— 站点摘要 + 双语目录链接（llmstxt.org 约定格式） */
export function buildLlmsTxt(): string {
  return [
    "# Glitch Token",
    "",
    `> ${SUMMARY_EN}`,
    "",
    `This site documents ${tokens.length} glitch tokens across ${models.length} model families (${models.map((m) => m.name).join(", ")}). All pages are static. The complete catalog with full behavior descriptions is available as a single bilingual file at ${siteUrl}/llms-full.txt.`,
    "",
    "## Pages",
    "",
    `- [Verification guide](${siteUrl}/en/guide): how to test whether a relay API is watered down using fingerprint tokens`,
    `- [Model families](${siteUrl}/en/models): browse the catalog by model family`,
    `- [About](${siteUrl}/en/about): what glitch tokens are, behavior types, and editorial principles`,
    `- [tokens.json](${siteUrl}/tokens.json): the full bilingual catalog as machine-readable JSON`,
    "",
    "## Catalog (English)",
    "",
    ...tokens.map((t) => `- [\`${displayOf(t)}\`](${urlFor("en", t)}): ${t.summary.en}`),
    "",
    "## 目录（中文）",
    "",
    ...tokens.map((t) => `- [\`${displayOf(t)}\`](${urlFor("zh", t)}): ${t.summary.zh}`),
    "",
    "## Sources",
    "",
    ...uniqueSources().map((l) => `- [${l.label}](${l.url})`),
    "",
  ].join("\n");
}

const FULL_LABELS = {
  en: {
    models: "Models",
    tokenizer: "Tokenizer",
    discoveredBy: "Discovered by",
    behaviors: "Observed behaviors",
    links: "References",
    source: "Source",
    repro: "Demo",
  },
  zh: {
    models: "受影响模型",
    tokenizer: "分词器",
    discoveredBy: "发现者",
    behaviors: "异常表现",
    links: "参考链接",
    source: "来源",
    repro: "复现",
  },
} as const;

function fullEntry(t: GlitchToken, locale: "en" | "zh"): string {
  const L = FULL_LABELS[locale];
  const lines = [
    `## \`${displayOf(t)}\``,
    "",
    `- Token: \`${JSON.stringify(t.token)}\``,
    `- ${L.models}: ${modelNames(t)}`,
  ];
  if (t.tokenizer) lines.push(`- ${L.tokenizer}: ${t.tokenizer}`);
  if (t.discoveredBy) lines.push(`- ${L.discoveredBy}: ${t.discoveredBy}`);
  lines.push("", t.summary[locale], "", `**${L.behaviors}:**`, "");
  t.behaviors.forEach((b, i) => {
    lines.push(
      `${i + 1}. ${b.description[locale]}${b.link ? ` ([${L.source}](${b.link}))` : ""}${b.repro ? ` ([${L.repro}](${b.repro}))` : ""}`,
    );
  });
  if (t.links && t.links.length > 0) {
    lines.push("", `**${L.links}:**`, "");
    t.links.forEach((l) => lines.push(`- [${l.label[locale]}](${l.url})`));
  }
  lines.push("");
  return lines.join("\n");
}

/** /llms-full.txt —— 全部 token 的完整双语内容 */
export function buildLlmsFullTxt(): string {
  return [
    "# Glitch Token — Full Catalog / 完整目录",
    "",
    `> ${SUMMARY_EN}`,
    "",
    `Bilingual full catalog of ${tokens.length} glitch tokens. Source site: ${siteUrl} (English: ${siteUrl}/en, 中文: ${siteUrl}/zh).`,
    "",
    "# English",
    "",
    ...tokens.map((t) => fullEntry(t, "en")),
    "# 中文",
    "",
    ...tokens.map((t) => fullEntry(t, "zh")),
    "",
  ].join("\n");
}
