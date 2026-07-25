export const zh = {
  site: {
    name: "Glitch Token",
    tagline: "大模型故障 token 资料库",
    evidenceNote: "仅收录公开记录的案例，每个条目均附来源",
  },
  hero: {
    title: "Glitch Token 是什么？",
    definition:
      "Glitch Token 是模型词表中的异常 token。分词器语料与模型训练数据错位或编码冲突，可能让它触发乱码、复读、回避或无意义输出。本站整理公开记录的案例、实际表现和来源。",
    tokensCollected: (n: number) => `${n} 个故障 token`,
    modelsCovered: (n: number) => `${n} 个模型系列`,
  },
  catalog: {
    heading: "故障 token 目录",
    searchPlaceholder: "搜索 token、描述或模型…",
    filterAll: "全部",
    modelFilter: "按模型筛选",
    behaviorFilter: "按行为类型筛选",
    resultsCount: {
      one: "显示 {count} 个结果",
      other: "显示 {count} 个结果",
    },
    clearFilters: "清除筛选",
    behaviorsCount: (n: number) => `${n} 条表现`,
    empty: "没有匹配的故障 token，请调整筛选或搜索词。",
    visibleSpaceHint: "表示一个真实空格；符号本身不属于 token。",
    behaviorHelp: "这些行为标签是什么意思？",
    adjustFilters: "筛选",
  },
  tags: {
    undertrained: "欠训练验证",
    unspeakable: "不可说",
    polysemantic: "多义",
    fingerprint: "脏 token 指纹",
    all: "全部类型",
  },
  tagDescriptions: {
    undertrained: "复述或嵌入测试显示该 token 在模型训练中出现不足。",
    unspeakable: "模型会回避、替换，或无法准确复述该 token。",
    polysemantic: "同一 token 会被不稳定地解释成多个无关含义。",
    fingerprint: "可用于辨别 API 背后的模型系列或分词器。",
  },
  token: {
    back: "返回目录",
    rawToken: "原始 token",
    tokenizer: "分词器",
    models: "公开记录于",
    types: "行为类型",
    behaviors: "异常表现",
    links: "参考链接",
    discoveredBy: "发现者",
    source: "来源",
    copy: "复制",
    copied: "已复制",
    failed: "复制失败",
    related: "相关 token",
    visibleSpaceHint: "代表一个真实空格；符号本身不属于 token，复制时会保留原始空格。",
  },
  model: {
    scopeNote:
      "以下条目表示这些 token 曾在该模型或模型系列中被公开记录，不代表所有版本现在仍会出现相同行为。",
  },
  theme: {
    toggle: "切换主题",
    light: "明亮",
    dark: "黑暗",
    system: "跟随系统",
  },
  lang: {
    label: "语言",
    zh: "中文",
    en: "English",
  },
  navigation: {
    skipToContent: "跳到主要内容",
  },
  metadata: {
    title: "Glitch Token — 大模型故障 token 资料库",
    description:
      "收集各 LLM 分词器中已公开记录的故障 token（glitch token）：因训练数据异常或编码冲突导致模型产生乱码、重复或无意义输出的特殊标记，附具体表现与来源链接。",
  },
};

export type Dictionary = typeof zh;
