import type { Dictionary } from "./zh";

export const en: Dictionary = {
  site: {
    name: "Glitch Token",
    tagline: "A catalog of LLM glitch tokens",
    evidenceNote: "Publicly documented cases, with sources on every entry",
  },
  hero: {
    title: "What is a glitch token?",
    definition:
      "Glitch tokens are vocabulary entries that behave like faulty input units. Training-data gaps or encoding conflicts can make a model garble, repeat, evade, or invent output. This catalog collects publicly documented cases, observed behaviors, and sources.",
    tokensCollected: (n: number) => `${n} glitch tokens`,
    modelsCovered: (n: number) => `${n} model families`,
  },
  catalog: {
    heading: "Glitch token catalog",
    searchPlaceholder: "Search tokens, descriptions, or models…",
    filterAll: "All",
    modelFilter: "Filter by model",
    behaviorFilter: "Filter by behavior",
    resultsCount: {
      one: "Showing {count} result",
      other: "Showing {count} results",
    },
    clearFilters: "Clear filters",
    behaviorsCount: (n: number) => (n === 1 ? "1 behavior" : `${n} behaviors`),
    empty: "No glitch tokens match your filters — try adjusting the filter or search term.",
    visibleSpaceHint: "marks a real space; the symbol itself is not part of the token.",
    behaviorHelp: "What do these behavior labels mean?",
    adjustFilters: "Filters",
  },
  tags: {
    undertrained: "Under-trained",
    unspeakable: "Unspeakable",
    polysemantic: "Polysemantic",
    fingerprint: "Fingerprint",
    all: "All types",
  },
  tagDescriptions: {
    undertrained:
      "Repetition or embedding tests indicate that the token received too little model training.",
    unspeakable:
      "The model evades, substitutes, or cannot accurately repeat the token.",
    polysemantic:
      "The same token is inconsistently interpreted as several unrelated meanings.",
    fingerprint:
      "The token can help identify the model family or tokenizer behind an API.",
  },
  token: {
    back: "Back to catalog",
    rawToken: "Raw token",
    tokenizer: "Tokenizer",
    models: "Observed or documented on",
    types: "Behavior types",
    behaviors: "Observed behaviors",
    links: "References",
    discoveredBy: "Discovered by",
    source: "Source",
    copy: "Copy",
    copied: "Copied",
    failed: "Copy failed",
    related: "Related tokens",
    visibleSpaceHint:
      "marks a real space; the symbol itself is not part of the token, and copying preserves it.",
  },
  model: {
    scopeNote:
      "These tokens have been publicly documented on this model or model family. Inclusion does not mean that every version still shows the same behavior.",
  },
  theme: {
    toggle: "Toggle theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  lang: {
    label: "Language",
    zh: "中文",
    en: "English",
  },
  navigation: {
    skipToContent: "Skip to main content",
  },
  metadata: {
    title: "Glitch Token — A catalog of LLM glitch tokens",
    description:
      "A curated catalog of publicly documented glitch tokens in LLM vocabularies: special tokens that cause garbled, repetitive, or meaningless output due to training-data anomalies or encoding conflicts, with concrete behaviors and sources.",
  },
};
