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
    clearSearch: "Clear search",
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
    prev: "Previous",
    next: "Next",
    prevNext: "Browse neighboring tokens",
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
    menu: "Main navigation",
    backToTop: "Back to top",
    nav: {
      catalog: "Catalog",
      models: "Models",
      guide: "Guide",
      about: "About",
    },
  },
  footer: {
    siteNav: "Sections",
    resources: "Resources",
  },
  modelsIndex: {
    title: "Model families",
    heading: "Browse by model family",
    description:
      "Every model family and how many glitch tokens are documented for it.",
    tokensCount: (n: number) => (n === 1 ? "1 token" : `${n} tokens`),
  },
  guide: {
    title: "Verification guide",
    heading: "How to test whether a relay API is watered down",
    intro:
      "Some relay APIs claim to serve one model while actually running a cheaper one. Glitch tokens come from real tokenizer vocabularies, and different model families react to the same glitch token in dramatically different ways — which makes them useful as fingerprints.",
    stepsTitle: "Steps",
    steps: [
      {
        title: "Filter by model",
        description:
          "On the catalog page, pick the model you suspect and prefer tokens tagged “Fingerprint” — they were collected for exactly this kind of test.",
      },
      {
        title: "Copy the raw token",
        description:
          "Copy the raw token from a card or the detail page. ␣ marks a real space and copying preserves it — the space is part of the fingerprint, so don't trim it.",
      },
      {
        title: "Send it to the relay",
        description:
          "Paste the token verbatim into the API under test: ask it to repeat the string, or simply send the token as a message.",
      },
      {
        title: "Read the output",
        description:
          "Refusals, gibberish, or failed repetition strongly suggest the service really runs that model. A normal response doesn't rule it out — the behavior may have been patched, or deployments may differ.",
      },
    ],
    caveatsTitle: "Caveats",
    caveats: [
      "A fingerprint test is one piece of evidence, not a verdict on its own.",
      "Providers keep patching known glitch tokens, so older cases may stop reproducing on newer versions.",
      "Some tokens trip safety filters or system prompts — judge by whether the reaction is abnormal, not by the exact wording.",
    ],
    cta: "Back to the catalog and start testing",
  },
  about: {
    title: "About",
    heading: "About this site",
    definitionTitle: "What is a glitch token",
    definition:
      "Glitch tokens are vocabulary entries that behave like faulty input units. Training-data gaps or encoding conflicts can make a model garble, repeat, evade, or invent output.",
    definitionDetail:
      "Every entry lists the raw token string, its publicly documented behaviors, the affected model families, and source links — ready to copy and test yourself.",
    tagsTitle: "Behavior types",
    principlesTitle: "Editorial principles",
    principles: [
      "Only publicly documented cases are included, with source links on every entry.",
      "Recorded behaviors come from public tests at a point in time; current model versions may no longer show them.",
      "This site runs no live detection — to test an API, use the tokens from the catalog yourself.",
    ],
    sourcesTitle: "Sources",
    llmsNote: "Plain-text versions for LLMs are also available:",
  },
  metadata: {
    title: "Glitch Token — A catalog of LLM glitch tokens",
    description:
      "A curated catalog of publicly documented glitch tokens in LLM vocabularies: special tokens that cause garbled, repetitive, or meaningless output due to training-data anomalies or encoding conflicts, with concrete behaviors and sources.",
  },
};
