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
    clearSearch: "清除搜索",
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
    prev: "上一个",
    next: "下一个",
    prevNext: "浏览相邻 token",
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
    menu: "主导航",
    backToTop: "回到顶部",
    nav: {
      catalog: "目录",
      models: "模型",
      guide: "指南",
      about: "关于",
    },
  },
  footer: {
    siteNav: "栏目",
    resources: "资源",
  },
  modelsIndex: {
    title: "模型家族",
    heading: "按模型家族浏览",
    description: "全部模型家族及其收录的故障 token 数量。",
    tokensCount: (n: number) => `${n} 个 token`,
  },
  guide: {
    title: "验证指南",
    heading: "如何验证中转 API 是否掺假",
    intro:
      "一些中转 API 声称提供某个模型，实际背后运行的却是更便宜的模型。故障 token 来自真实的分词器词表，不同模型家族对同一个故障 token 的反应截然不同——可以据此做指纹验证。",
    stepsTitle: "验证步骤",
    steps: [
      {
        title: "按模型筛选",
        description:
          "在目录页选择你怀疑的模型，优先挑选带「脏 token 指纹」标签的 token——它们正是为这类验证收集的。",
      },
      {
        title: "复制原始 token",
        description:
          "在卡片或详情页一键复制原始 token。注意 ␣ 代表真实空格，复制会原样保留——空格也是指纹的一部分，不要手动删改。",
      },
      {
        title: "发给中转 API",
        description:
          "把 token 原样粘贴给待测 API：让它复述这个字符串，或直接把 token 作为消息发送。",
      },
      {
        title: "观察输出",
        description:
          "如果出现拒绝回答、乱码、复读失败或明显异常，说明 API 背后很可能就是该模型。表现正常也不能完全排除——该行为可能已被修复，或不同部署之间存在差异。",
      },
    ],
    caveatsTitle: "注意事项",
    caveats: [
      "指纹验证只是参考证据之一，不宜单独作为定论。",
      "模型提供商会持续修复已知的故障 token，旧的案例可能在新版本上失效。",
      "部分故障 token 会触发内容审核或系统提示，判读时以「是否出现异常反应」为准，而非具体话术。",
    ],
    cta: "返回目录，开始验证",
  },
  about: {
    title: "关于",
    heading: "关于本站",
    definitionTitle: "什么是 glitch token",
    definition:
      "Glitch Token 是模型词表中的异常 token。分词器语料与模型训练数据错位或编码冲突，可能让它触发乱码、复读、回避或无意义输出。",
    definitionDetail:
      "本站收录的每个条目都包含原始 token 字符串、公开记录的异常表现、关联的模型家族与来源链接，可以复制后自行验证。",
    tagsTitle: "行为类型",
    principlesTitle: "收录原则",
    principles: [
      "仅收录有公开记录的案例，每个条目均附来源链接。",
      "记录的行为来自特定时期的公开测试，不代表该模型的当前版本仍会出现相同行为。",
      "本站不提供实时检测服务；如需验证某个 API，请使用目录中的 token 自行测试。",
    ],
    sourcesTitle: "数据来源",
    llmsNote: "本站同时提供面向 LLM 的纯文本版本：",
  },
  metadata: {
    title: "Glitch Token — 大模型故障 token 资料库",
    description:
      "收集各 LLM 分词器中已公开记录的故障 token（glitch token）：因训练数据异常或编码冲突导致模型产生乱码、重复或无意义输出的特殊标记，附具体表现与来源链接。",
  },
};

export type Dictionary = typeof zh;
