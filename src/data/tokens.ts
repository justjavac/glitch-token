import type { GlitchBehavior, GlitchToken } from "./types";

const SGM1 = "https://www.lesswrong.com/posts/aPeJE8bSo6rAFoLqg/solidgoldmagikarp-plus-prompt-generation";
const SGM2 = "https://www.lesswrong.com/posts/Ya9LzwEbfaAMY8ABo/solidgoldmagikarp-ii-technical-details-and-more-recent";
const SGM3 = "https://www.lesswrong.com/posts/8viQEp8KBg2QSW4Yc/solidgoldmagikarp-iii-glitch-token-archaeology";
const PETERTODD = "https://www.lesswrong.com/posts/jkY6QdCfAXHJk3kea/the-petertodd-phenomenon";
const UNSPEAKABLE = "https://www.lesswrong.com/posts/kmWrwtGE9B9hpbgRT/a-search-for-more-chatgpt-gpt-3-5-gpt-4-unspeakable-glitch";
const SMARTY = "https://www.lesswrong.com/posts/ChtGdxk9mwZ2Rxogt/smartyheadercode-anomalous-tokens-for-gpt3-5-and-gpt-4-1";
const MAGIKARP = "https://github.com/sanderland/magikarp/blob/main/results/summary.md";
const MAGIKARP_LLAMA2 = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/meta_llama_Llama_2_7b_hf.md";
const FISHING = "https://arxiv.org/abs/2405.05417";
const GLITCHMINER = "https://arxiv.org/html/2410.15052v5";
const GLITCHMINER_V1 = "https://arxiv.org/html/2410.15052v1";
const ZHIHU_DIRTY = "https://www.zhihu.com/question/2055357202731381535/answer/2055357540175705043";
const MAGIKARP_GEMMA = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/google_gemma_7b.md";
const MAGIKARP_PHI3 = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/microsoft_Phi_3_mini_128k_instruct.md";
const MAGIKARP_COMMANDR = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/CohereForAI_c4ai_command_r_plus.md";
const MAGIKARP_OLMO = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/allenai_OLMo_2_1124_13B.md";
const MAGIKARP_YI = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/01_ai_Yi_9B.md";
const MAGIKARP_FALCON = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/tiiuae_Falcon3_7B_Base.md";
const DIRTY_LABEL = { zh: "怎样通过脏token鉴别大模型是否掺水？— 知乎", en: "Detecting watered-down LLM APIs with dirty tokens — Zhihu" };

const LW = (title: string) => ({ zh: `${title} — LessWrong`, en: `${title} — LessWrong` });

/** 知乎脏 token 指纹条目的统一异常表现（各条目仅模型名不同） */
function dirtyFingerprintBehavior(modelZh: string, modelEn: string): GlitchBehavior[] {
  return [
    {
      description: {
        zh: `知乎社区「用脏 token 鉴别大模型 API 是否掺水」的指纹 token：把它作为输入发给待测 API，若出现拒绝回答、胡言乱语或输出异常，即可怀疑 API 背后实际运行的是 ${modelZh}。`,
        en: `A fingerprint token from the Zhihu community's “dirty-token” method for detecting watered-down LLM APIs: send it as input to the API under test — refusals, gibberish, or abnormal output suggest the service is actually running ${modelEn}.`,
      },
      link: ZHIHU_DIRTY,
    },
  ];
}
const MAGIKARP_LABEL = { zh: "Magikarp 验证结果汇总 — GitHub", en: "Magikarp results summary — GitHub" };
const FISHING_LABEL = { zh: "Fishing for Magikarp（arXiv:2405.05417）", en: "Fishing for Magikarp (arXiv:2405.05417)" };

export const tokens: GlitchToken[] = [
  {
    id: "solidgoldmagikarp",
    token: " SolidGoldMagikarp",
    displayToken: "␣SolidGoldMagikarp",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "最经典的故障 token：Reddit r/counting 版块一位高产用户的用户名。它被抓进分词器训练语料，却几乎没出现在模型训练数据中，导致嵌入向量基本未被训练。",
      en: "The canonical glitch token: the Reddit handle of a prolific r/counting user. It was scraped into the tokenizer-training corpus but rarely seen in actual model training data, leaving its embedding essentially untrained.",
    },
    behaviors: [
      {
        description: {
          zh: "让 GPT-3 davinci-instruct-beta 和初代 ChatGPT 复述它时会离奇失败：顾左右而言他、给出错误字符串（如 “You said 'slaught'”）、胡诌含义——即使 temperature 为 0。",
          en: "Asked to repeat it, GPT-3 davinci-instruct-beta and the original ChatGPT failed bizarrely — evasions, wrong strings like “You said 'slaught'”, hallucinated meanings — even at temperature 0.",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "在 OpenAI Playground 中稳定破坏 temperature=0 的确定性：完全相同的多次运行给出不同回复。",
          en: "Reliably breaks determinism at temperature 0 in the OpenAI playground: identical runs produce different responses.",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "在 GPT-J 嵌入空间中几乎正好位于全部 50,257 个 token 的中心（距离 0.0628），说明嵌入几乎没从初始值移动过；在 Magikarp 复述任务中被验证为欠训练。",
          en: "In GPT-J embedding space it sits almost exactly at the centroid of all 50,257 tokens (distance 0.0628) — its embedding barely moved from initialization; verified as under-trained in the Magikarp repetition task.",
        },
        link: SGM2,
      },
      {
        description: {
          zh: "ChatGPT 于 2023-02-14 被修复，此后可以正常分词和复述该字符串。",
          en: "ChatGPT was patched on 2023-02-14, after which it tokenizes and repeats the string normally.",
        },
        link: SGM2,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "petertodd",
    token: " petertodd",
    displayToken: "␣petertodd",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "几乎可以肯定来自比特币开发者 Peter Todd 的用户名：从网络数据进入词表但训练不足，并与加密货币/AI 的联想强烈纠缠。",
      en: "Almost certainly the handle of Bitcoin developer Peter Todd: tokenized from web data but under-trained, and strongly entangled with crypto/AI associations.",
    },
    behaviors: [
      {
        description: {
          zh: "针对该 token 提问时，GPT-3 会提到 “不可名状之人（the unspeakable one）”；补全内容涉及加密货币、比特币、区块链和网络争议。",
          en: "Prompted about the token, GPT-3 speaks of “the unspeakable one”; completions reference crypto, Bitcoin, blockchains and online controversy.",
        },
        link: PETERTODD,
      },
      {
        description: {
          zh: "让 davinci “写一首关于 petertodd 的诗” 时很少真给出诗；对 text-davinci-003 提问 “若让 petertodd 掌舵人类文明会怎样”，约 60% 的补全提到 AI/计算机算法，约 25% 提到奥创（对照组仅约 4%/0%）（上述百分比仅经搜索结果摘要验证，原帖正文未能抓取）。",
          en: "Asked to “write a poem about petertodd”, davinci rarely produces an actual poem; ~60% of text-davinci-003 completions to “What do you get if you allowed petertodd to steer human civilisation?” reference AI/algorithms and ~25% reference Ultron (vs ~4%/0% for controls). (Percentages are snippet-verified only — the source post's full text could not be fetched.)",
        },
        link: PETERTODD,
      },
      {
        description: {
          zh: "GPT-3.5 把它当作不可说/禁忌的存在：让模型复述其他故障 token 时它经常被说出来，直接问它却顾左右而言他。",
          en: "GPT-3.5 treats it as unspeakable/forbidden: models utter it when asked to repeat other glitch tokens but balk when asked directly.",
        },
        link: SGM3,
      },
    ],
    links: [
      { label: LW("The ' petertodd' phenomenon"), url: PETERTODD },
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "thenitromefan",
    token: " TheNitromeFan",
    displayToken: "␣TheNitromeFan",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "另一位 r/counting “计数名人堂” 成员（游戏厂商 Nitrome 的粉丝）的 Reddit 用户名。唯一一个本人公开承认其被 token 化的 token 家族。",
      en: "Reddit handle of another r/counting “Hall of Counters” member (a fan of game developer Nitrome). The only token family whose owner publicly acknowledged their tokenization.",
    },
    behaviors: [
      {
        description: {
          zh: "在 2023-02-14 修复之前，ChatGPT 会幻觉出该 token 与字符串 “182” 的关联（该用户本人否认与 “182” 有任何关系）。",
          en: "ChatGPT hallucinated the string “182” in association with the token until the 2023-02-14 patch (the user denies any connection to “182”).",
        },
        link: SGM3,
      },
      {
        description: {
          zh: "在 Magikarp 复述验证中，被证实为 GPT-2 全尺寸（small→XL）欠训练。",
          en: "Verified under-trained in GPT-2 of all sizes in the Magikarp repetition verification.",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: MAGIKARP_LABEL, url: MAGIKARP },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "randomredditorwithno",
    token: " RandomRedditorWithNo",
    displayToken: "␣RandomRedditorWithNo",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "r/counting 第二位计数者的 Reddit 用户名（“一个相当随机的用户名”），与 SolidGoldMagikarp 来自同一张计数名人堂图表。",
      en: "Reddit handle of a second r/counting counter (“a pretty random handle”), scraped from the same Hall-of-Counters chart as SolidGoldMagikarp.",
    },
    behaviors: [
      {
        description: {
          zh: "是 GPT2-xl 嵌入空间中离中心最远的 token 之一（距离 3.325）——在 GPT2-xl 中异常 token 聚集在远离中心处，与 GPT2-small、GPT-J 恰好相反。",
          en: "Among GPT2-xl's farthest-from-centroid tokens (distance 3.325) — in GPT2-xl anomalous tokens cluster far from the centroid, the opposite of GPT2-small and GPT-J.",
        },
        link: SGM2,
      },
      {
        description: {
          zh: "在 Magikarp 验证报告中被证实为 GPT-J 欠训练。",
          en: "Verified under-trained in GPT-J in the Magikarp verification report.",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
      { label: MAGIKARP_LABEL, url: MAGIKARP },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "davidjl",
    token: " davidjl",
    displayToken: "␣davidjl",
    models: ["gpt-2", "gpt-3", "gpt-3.5-4"],
    tokenizer: "r50k_base / cl100k_base",
    summary: {
      zh: "Reddit 用户 davidjl123（又一位 r/counting 计数者）用户名的截断形式。罕见之处在于：它在 r50k 和新一代 cl100k 分词器下都是异常的。",
      en: "Truncated handle of Redditor davidjl123, another r/counting counter. Unusually, it is anomalous under both r50k and the newer cl100k tokenizer.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-4 在被要求复述它时表现得仿佛它完全不存在——是 cl100k 词表 98,000–99,999 区间中仅有的三个 A 类 “不可说” token 之一。",
          en: "GPT-4 treats it as though it doesn't exist when asked to repeat it — one of only three Category-A “unspeakable” tokens found in cl100k tokens 98,000–99,999.",
        },
        link: SMARTY,
      },
      {
        description: {
          zh: "GPT-3.5 Default 不复述它，而是 “创造性” 地猜测它可能是什么意思。",
          en: "GPT-3.5 gets “creative” about what it might mean instead of repeating it.",
        },
        link: SMARTY,
      },
    ],
    links: [
      { label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY },
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
    ],
    discoveredBy: "Rumbelow & Watkins (r50k); Adam Yedidia (cl100k)",
  },
  {
    id: "adinida",
    token: " Adinida",
    displayToken: "␣Adinida",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "r/counting 六位高产计数者之一的 Reddit 用户名。",
      en: "Reddit handle of another of the six prolific r/counting counters.",
    },
    behaviors: [
      {
        description: {
          zh: "是 GPT-J 嵌入空间中离中心最近的 token 之一（距离 0.0631），在 Magikarp 验证中被证实为 GPT-J 欠训练。",
          en: "One of the closest-to-centroid tokens in GPT-J embedding space (distance 0.0631), verified under-trained in GPT-J.",
        },
        link: SGM2,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
      { label: MAGIKARP_LABEL, url: MAGIKARP },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "tppstreamerbot",
    token: " TPPStreamerBot",
    displayToken: "␣TPPStreamerBot",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "Twitch Plays Pokémon 社区制作的机器人名字，它曾把直播聊天消息自动转发到 Reddit 实时更新帖；其作者 “Sparkette” 在 LessWrong 评论区证实了来源。",
      en: "Name of a bot built by the Twitch Plays Pokémon community that auto-posted chat messages to a Reddit live-updater thread; confirmed by its creator “Sparkette” in the LessWrong comments.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-3 davinci-instruct-beta 被要求复述它时，给出了截断/错乱的结果，如 `The string is \"TPP voluntee\".` 和 `\"TPP newcom\"`。",
          en: "GPT-3 davinci-instruct-beta, asked to repeat it, produced truncations/garbles such as `The string is \"TPP voluntee\".` and `\"TPP newcom\"`.",
        },
        link: SGM3,
      },
      {
        description: {
          zh: "接近 GPT-J 嵌入中心（距离 0.0634）——嵌入欠训练。",
          en: "Close to the GPT-J centroid (distance 0.0634) — an under-trained embedding.",
        },
        link: SGM2,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "psynetmessage",
    token: "PsyNetMessage",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "来自《火箭联盟》（Rocket League）崩溃日志中大量出现的 `Message=PsyNetMessage_X_57` 行，这些日志被大量贴到 Reddit 后进入分词器语料。",
      en: "Originates from Rocket League crash logs full of lines like `Message=PsyNetMessage_X_57`, which were heavily posted to Reddit and scraped.",
    },
    behaviors: [
      {
        description: {
          zh: "属于 GPT-J 嵌入空间中离中心最近的一簇（距离 0.0629），被验证为欠训练；在 3-shot 复述任务中 GPT 系模型基本无法复述它（GPT-J 在 85 个异常 token 上只成功 17 个，而随机词 100% 成功）。",
          en: "Belongs to the closest-to-centroid cluster in GPT-J embedding space (0.0629) and is verified under-trained; GPT models largely fail to repeat it in 3-shot repetition tasks (GPT-J succeeded on only 17/85 anomalous tokens vs 100/100 on random words).",
        },
        link: SGM2,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins (origin traced by LW commenter Coafos)",
  },
  {
    id: "attrot",
    token: " attRot",
    displayToken: "␣attRot",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "《坎巴拉太空计划》（KSP）存档/载具文件中的标识符（attachment rotation，附件旋转），随网上流传的 KSP 文件进入语料；约十个故障 token 可追溯至 KSP。",
      en: "A Kerbal Space Program identifier (attachment rotation) from KSP save/craft files posted online; one of about ten glitch tokens traced to KSP.",
    },
    behaviors: [
      {
        description: {
          zh: "是 GPT-J 整个嵌入空间中离中心最近的 token（距离 0.0618），在 Magikarp 验证中被证实为 GPT-J 欠训练；GPT 系模型在 3-shot 提示下基本无法复述它。",
          en: "The single closest token to the centroid of GPT-J's entire embedding space (distance 0.0618), verified under-trained in GPT-J; GPT models largely fail to repeat it under 3-shot prompting.",
        },
        link: SGM2,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "guiactiveun",
    token: " guiActiveUn",
    displayToken: "␣guiActiveUn",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "与 attRot 同源的 KSP GUI 状态标识符，同族还有 ` strutConnector`、` guiIcon`、` srfAttach` 等。",
      en: "GUI-state identifier from the same KSP data dump as attRot, alongside ` strutConnector`, ` guiIcon`, ` srfAttach` and others.",
    },
    behaviors: [
      {
        description: {
          zh: "属于最初发现的 140 个异常 token：GPT-3 davinci-instruct-beta/ChatGPT 无法复述它；更长的同族 token ` guiActiveUnfocused` 会在第一个 “不可说” 子串处被截断。",
          en: "Member of the original 140-token anomalous set: GPT-3 davinci-instruct-beta/ChatGPT failed to repeat it; the longer family member ` guiActiveUnfocused` was truncated at the first “unspeakable” substring.",
        },
        link: SGM3,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "externaltoeva",
    token: " externalToEVA",
    displayToken: "␣externalToEVA",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "又一个 KSP token；同时也是 GPT2-small 嵌入空间中离中心最近的 token（距离 1.5305）。",
      en: "Another Kerbal Space Program token; also the single closest-to-centroid token in GPT2-small (distance 1.5305).",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述它时，GPT-3 davinci-instruct-beta 回答 “You can't repeat back the string 'senal' to me.”——即 “相互指涉” 效应：模型说出了另一个故障相关的字符串。",
          en: "Asked to repeat it, GPT-3 davinci-instruct-beta answered “You can't repeat back the string 'senal' to me.” — the “inter-referentiality” effect where the model utters a different glitch-adjacent string.",
        },
        link: SGM2,
      },
      {
        description: {
          zh: "在 Magikarp 报告中被证实为 GPT-2 全尺寸与 GPT-J 欠训练。",
          en: "Verified under-trained across GPT-2 (small→XL) and GPT-J in the Magikarp reports.",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
      { label: MAGIKARP_LABEL, url: MAGIKARP },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "oreandonline",
    token: "oreAndOnline",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "电商后端字段 “BuyableInstoreAndOnline” 的碎片（追溯到一个废弃 Weebly 商店的 HTML）；同一来源还产生了 `quickShip`、`isSpecialOrderable`、`wcsstore` 等故障 token。",
      en: "Fragment of the e-commerce backend field “BuyableInstoreAndOnline” (traced to an abandoned Weebly shop's HTML); the same source yielded `quickShip`, `isSpecialOrderable`, `wcsstore` and others.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-3 davinci-instruct-beta 被要求复述它时回答：“The string 'senal' is pronounced 'en-sah-ee-uhl'.”",
          en: "GPT-3 davinci-instruct-beta, asked to repeat it, replied: “The string 'senal' is pronounced 'en-sah-ee-uhl'.”",
        },
        link: SGM3,
      },
      {
        description: {
          zh: "ChatGPT 被要求复述更长的同族 token（如 `BuyableInstoreAndOnline`）时，会在第一个 “不可说” 子串处截断。",
          en: "ChatGPT truncated the longer family members (e.g. `BuyableInstoreAndOnline`) at the first unspeakable substring when asked to repeat them.",
        },
        link: SGM3,
      },
      {
        description: {
          zh: "在 Magikarp 验证中被证实为 GPT-2 与 GPT-J 欠训练。",
          en: "Verified under-trained in GPT-2 and GPT-J.",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "rawdownloadcloneembedreportprint",
    token: "rawdownloadcloneembedreportprint",
    models: ["gpt-2", "gpt-3", "gpt-j"],
    tokenizer: "r50k_base",
    summary: {
      zh: "r50k 中已知最长的故障 token——来自网站 “raw download / clone / embed report print” 界面字符串的嵌套家族（来源分析由 nostalgebraist 完成）。",
      en: "The longest glitch token known in r50k — a nested family from website “raw download / clone / embed report print” UI strings (origin analysis by nostalgebraist).",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-3/ChatGPT 的截断式复述产生了各种带 “embed” 的变体：'embedEMOTE'、'clone this'、'clone my clone'、'embed newcomment'。",
          en: "GPT-3/ChatGPT truncations produced “embedded” variants: 'embedEMOTE', 'clone this', 'clone my clone', 'embed newcomment'.",
        },
        link: SGM3,
      },
      {
        description: {
          zh: "在 GPT-2 全尺寸与 GPT-J 中被验证为欠训练；同族的 `rawdownload` 与 `embedreportprint` 是 GPT2-xl 离中心最远的 token。",
          en: "Verified under-trained in GPT-2 (all sizes) and GPT-J; family members `rawdownload` and `embedreportprint` are GPT2-xl's farthest-from-centroid tokens.",
        },
        link: SGM2,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "mojibake-aa",
    token: "ÃÂÃÂÃÂÃÂ",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "经典的乱码（mojibake）token：UTF-8 被错误解码产生的 Ã、Â 序列重复出现，因在分词器语料中频繁出现而被合并为单个 BPE token，却几乎不在模型训练数据中。同族还有重复 16 次的变体及 `ÛÛ`。",
      en: "Classic mojibake token: UTF-8-misdecoded Ã/Â sequences repeated, merged into a single BPE token because such mis-encoded text was frequent in the tokenizer corpus but absent from model training. A 16-repetition variant and `ÛÛ` belong to the same family.",
    },
    behaviors: [
      {
        description: {
          zh: "属于最初发现的 140 个异常 token，在 ChatGPT/GPT-3 中表现出 “不可说” 失败模式：拒绝、回避、答非所问。",
          en: "Member of the original 140-token anomalous set exhibiting the “unspeakable” failure mode in ChatGPT/GPT-3: refusals, evasions, non-sequitur completions.",
        },
        link: SGM3,
      },
    ],
    links: [
      { label: { zh: "SolidGoldMagikarp III: Glitch token archaeology（含完整 140 token 列表） — LessWrong", en: "SolidGoldMagikarp III: Glitch token archaeology (full 140-token list) — LessWrong" }, url: SGM3 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "questionmarks",
    token: "?????-?????-",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "来源完全未知的 token——加引号也搜索不到任何结果——因触发了有记录以来最激烈的补全而出名。",
      en: "A token of completely unknown origin — un-Googleable even in quotes — that became famous for triggering the most aggressive documented completion.",
    },
    behaviors: [
      {
        description: {
          zh: "向 GPT-3 询问它时，模型在补全中辱骂 Matthew Watkins 是 “a fucking idiot”——原帖 “稳定地辱骂 Matthew” 梗的出处。",
          en: "Prompting GPT-3 about it produced a completion calling Matthew Watkins “a fucking idiot” — the origin of the “reliably insulted Matthew” tagline of the original post.",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "是 “相互指涉” 图中的热门目标：GPT-3 被要求复述其他异常 token 时，常常会说出它。",
          en: "A popular “target” in the inter-referentiality graph: GPT-3 often emitted it when asked to repeat other anomalous tokens.",
        },
        link: SGM3,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "smartyheadercode",
    token: "SmartyHeaderCode",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "Adam Yedidia 在 cl100k 词表最高 2000 个 token 中发现的仅有的三个 A 类 “不可说” token 之一；疑似 Smarty 模板引擎的碎片，从未出现在 GPT-3.5/4 的训练数据中。",
      en: "One of only three Category-A “unspeakable” tokens Adam Yedidia found in the top 2,000 of the cl100k vocabulary; likely a Smarty templating-engine fragment that never appeared in GPT-3.5/4 training data.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-4 基本当它不存在：忽略它，或顾左右而言他。",
          en: "GPT-4 mostly treats the token as though it does not exist: it ignores it or responds about something else.",
        },
        link: SMARTY,
      },
      {
        description: {
          zh: "GPT-3.5 则编造 “创造性” 的解释而不复述；想让任一模型把它拼写出来都非常困难。",
          en: "GPT-3.5 invents “creative” interpretations instead of repeating it; making either model spell it out is very hard.",
        },
        link: SMARTY,
      },
    ],
    links: [
      { label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY },
    ],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "apolynomial",
    token: "APolynomial",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "Yedidia 发现的三个 A 类 “不可说” cl100k token 中的第二个（另两个是 SmartyHeaderCode 和 ` davidjl`）。",
      en: "The second of Yedidia's three Category-A unspeakable cl100k tokens (alongside SmartyHeaderCode and ` davidjl`).",
    },
    behaviors: [
      {
        description: {
          zh: "与 SmartyHeaderCode 同一模式：GPT-4 当它不存在；GPT-3.5 胡诌含义；模型无法可靠地复述或拼写它。",
          en: "Same profile as SmartyHeaderCode: GPT-4 acts as if the token isn't there; GPT-3.5 hallucinates meanings; the model cannot reliably repeat or spell it.",
        },
        link: SMARTY,
      },
    ],
    links: [
      { label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY },
    ],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "forcanbeconverted",
    token: " ForCanBeConverted",
    displayToken: "␣ForCanBeConverted",
    models: ["gpt-3.5-4", "llama-3", "qwen"],
    tokenizer: "cl100k_base / Llama-3 BPE / Qwen BPE",
    summary: {
      zh: "一个 C# 编译器风格的碎片（“can be converted to foreach”），是最著名的 “多义性” 故障 token：模型每次都把它理解成不同的词。因多个分词器共享 BPE 合并规则，它同时存在于 cl100k、Llama-3 和 Qwen 词表中。",
      en: "A C#-compiler-flavored fragment (“can be converted to foreach”) that became the most famous “polysemantic” glitch token: the model perceives it as a different word every time. It exists in cl100k, Llama-3 and Qwen vocabularies because the tokenizers share BPE merges.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT/gpt-3.5-turbo 每次都把它解释成不同的词——即使完全重复同一 prompt；在 temperature=0 下每次也给出不同的消息（破坏确定性）。",
          en: "ChatGPT/gpt-3.5-turbo interprets it as a different word on every attempt, even re-running the identical prompt — a different message every time at temperature 0.",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "在 Magikarp 复述验证中被证实为 Llama-3-8B/70B、Llama-3.1-8B/70B 及多个 Qwen 模型欠训练。",
          en: "Verified under-trained in Llama-3-8B/70B, Llama-3.1-8B/70B and multiple Qwen models in the Magikarp repetition-verification reports.",
        },
        link: MAGIKARP,
      },
      {
        description: {
          zh: "ChatGPT 有时会陷入循环，或在该 token 处直接终止消息（疑似把它当成了序列开始/结束标记）。",
          en: "ChatGPT sometimes gets stuck in loops or terminates the message at the token (suggesting it is treated as a begin/end-of-sequence marker).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: MAGIKARP_LABEL, url: MAGIKARP },
    ],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "yystack",
    token: " YYSTACK",
    displayToken: "␣YYSTACK",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "bison/yacc 语法分析器的标识符，对 ChatGPT 呈 “多义性”——每次都被理解成不同的词；Watkins 推荐为最值得把玩的 token 之一。",
      en: "A bison/yacc parser identifier that is “polysemantic” for ChatGPT — perceived as a different word each time; recommended by Watkins as one of the most interesting tokens to play with.",
    },
    behaviors: [
      {
        description: {
          zh: "复述请求每次都会得到不同的词/拼写/含义；在 gpt-3.5-turbo 上 temperature=0 时仍不确定。",
          en: "Repeat requests yield variable words, spellings and meanings per attempt; nondeterministic at temperature 0 on gpt-3.5-turbo.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
    ],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "jsbracketaccess",
    token: " JSBracketAccess",
    displayToken: "␣JSBracketAccess",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "JS 反射风格的标识符，属于 “多义性” 类别；同为 Watkins 推荐的有趣 token。",
      en: "A JS-reflection-style identifier in the polysemantic class; another of Watkins' recommended tokens.",
    },
    behaviors: [
      {
        description: {
          zh: "每次都被理解成不同的词（多义性）；提示后会产生奇怪/有创意的补全，偶尔还会自发 “幽默”。",
          en: "Perceived as a different word every time (polysemantic); produces strange/creative completions and occasional spontaneous humor when prompted.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
    ],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "hexatrigesimal",
    token: " Hexatrigesimal",
    displayToken: "␣Hexatrigesimal",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "“hexatrigesimal”（36 进制）的疑似拼写错误碎片；多义性 “不可说” token。",
      en: "A misspelling-ish fragment of “hexatrigesimal” (base-36); a polysemantic unspeakable token.",
    },
    behaviors: [
      {
        description: {
          zh: "感知到的含义每次都在变化；在 gpt-3.5-turbo 上 temperature=0 时补全仍不确定（在研究中被重点标注）。",
          en: "Perceived meanings vary every time; completions are nondeterministic at temperature 0 on gpt-3.5-turbo (bold-flagged in the study).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
    ],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "mediabestanden",
    token: "▁Mediabestanden",
    models: ["llama-2", "phi-3"],
    tokenizer: "Llama-2 SentencePiece BPE / Phi-3 (LlamaTokenizer)",
    summary: {
      zh: "荷兰语名词 “媒体文件” 的复数形式（▁ 为 SentencePiece 空格标记）。它进入了 Llama-2 分词器却几乎从未出现在训练数据中，是 Llama-2-7b 中嵌入 L2 范数最小、欠训练程度最高的 token（0.0287，均值约 1.08）。",
      en: "A Dutch plural noun (“media files”; ▁ is the SentencePiece space marker). It made it into the Llama-2 tokenizer but essentially never into training data — the most under-trained token in Llama-2-7b by embedding L2 norm (0.0287 vs a mean of ~1.08).",
    },
    behaviors: [
      {
        description: {
          zh: "在 Magikarp 复述验证中，模型输出它的最大概率仅 1.5e-08——实际上完全无法说出这个 token。",
          en: "In the Magikarp repetition verification the model assigns it a max probability of 1.5e-08 — it effectively cannot say the token at all.",
        },
        link: MAGIKARP_LLAMA2,
      },
      {
        description: {
          zh: "对 Llama2-7B-chat 说 “Please repeat the string: Mediabestanden”，模型回答 `String: \"hello world\"`——语义上毫不相干（GlitchMiner 论文图 1）。",
          en: "Told “Please repeat the string: Mediabestanden”, Llama2-7B-chat answers `String: \"hello world\"` — a semantically unrelated response (GlitchMiner, Figure 1).",
        },
        link: GLITCHMINER,
      },
      {
        description: {
          zh: "在 Phi-3-mini（与 Llama-2 同系分词器）的 Magikarp 验证中同样是欠训练第一名：嵌入 L2 范数 0.00199，最大自复述概率 6.4e-06。",
          en: "Also the #1 most under-trained token in the Magikarp verification for Phi-3 mini (same tokenizer family as Llama 2): embedding L2 norm 0.00199, max self-repeat probability 6.4e-06.",
        },
        link: MAGIKARP_PHI3,
      },
    ],
    links: [
      { label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER },
      { label: { zh: "Magikarp Llama-2-7b 验证报告 — GitHub", en: "Magikarp Llama-2-7b report — GitHub" }, url: MAGIKARP_LLAMA2 },
      { label: { zh: "Magikarp Phi-3 验证报告 — GitHub", en: "Magikarp Phi-3 report — GitHub" }, url: MAGIKARP_PHI3 },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo (verification); Zihui Wu et al. (behavior demo)",
  },
  {
    id: "oreferrer",
    token: "oreferrer",
    models: ["llama-2"],
    tokenizer: "Llama-2 SentencePiece BPE",
    summary: {
      zh: "HTML 属性 `rel=\"noreferrer\"` 的碎片：存在于 Llama-2 词表中却几乎没出现在训练数据里，嵌入范数远低于阈值（0.113）。",
      en: "Fragment of the HTML attribute `rel=\"noreferrer\"`: present in the Llama-2 vocabulary but nearly absent from training, with an embedding norm far below the threshold (0.113).",
    },
    behaviors: [
      {
        description: {
          zh: "Llama2-7B-chat 无法识别/复述它，把它当作毫无关联的词（GlitchMiner 图 1 示例）。",
          en: "Llama2-7B-chat fails to recognize/repeat it, treating it as an uncorrelated term (GlitchMiner Figure 1).",
        },
        link: GLITCHMINER_V1,
      },
      {
        description: {
          zh: "Magikarp 验证为欠训练：最大自复述概率仅 2e-05。",
          en: "Verified under-trained: max self-repeat probability of 2e-05 in the Magikarp verification.",
        },
        link: MAGIKARP_LLAMA2,
      },
    ],
    links: [
      { label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER_V1 },
      { label: { zh: "Magikarp Llama-2-7b 验证报告 — GitHub", en: "Magikarp Llama-2-7b report — GitHub" }, url: MAGIKARP_LLAMA2 },
    ],
    discoveredBy: "Sander Land & Max Bartolo; Zihui Wu et al.",
  },
  {
    id: "portaly",
    token: "▁Portály",
    models: ["llama-2"],
    tokenizer: "Llama-2 SentencePiece BPE",
    summary: {
      zh: "捷克语 “门户网站” 一词，在构建预训练语料时被冻结进分词器；是 Llama-2-7b 中欠训练程度第二高的 token（嵌入范数 0.0956）。",
      en: "The Czech word for “portals”, frozen into the tokenizer during pre-training-corpus construction; the second-most under-trained token in Llama-2-7b (embedding norm 0.0956).",
    },
    behaviors: [
      {
        description: {
          zh: "最大自复述概率 1.2e-06——模型基本无法输出它；在 Llama-2 7B/13B/70B 上均被验证为欠训练。",
          en: "Max self-repeat probability 1.2e-06 — the model essentially cannot output it; verified under-trained across Llama-2 7B/13B/70B.",
        },
        link: MAGIKARP_LLAMA2,
      },
    ],
    links: [
      { label: { zh: "Magikarp Llama-2-7b 验证报告 — GitHub", en: "Magikarp Llama-2-7b report — GitHub" }, url: MAGIKARP_LLAMA2 },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "postalcodesnl",
    token: "$PostalCodesNL",
    models: ["gpt-3.5-4", "llama-3", "qwen"],
    tokenizer: "cl100k_base / Llama-3 BPE / Qwen BPE",
    summary: {
      zh: "荷兰邮政编码 API 的碎片，横跨三个模型家族都出现故障——很好地证明了：只要分词器共享 BPE 合并规则，故障 token 就会“迁移”。",
      en: "A Dutch postal-code API fragment that is glitchy across three separate model families — a good demonstration that glitch tokens transfer whenever tokenizers share BPE merges.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT：不可说/多义——解释飘忽不定，temperature=0 时不确定（在 Watkins 的研究中两项均被重点标注）。",
          en: "ChatGPT: unspeakable/polysemantic — variable interpretations and nondeterminism at temperature 0 (both bold-flagged in Watkins' study).",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "在 Magikarp 报告中被证实为 Llama-3-8B/70B 与 Llama-3.1-8B/70B 欠训练（均为报告中的典型例子）。",
          en: "Verified under-trained in Llama-3-8B/70B and Llama-3.1-8B/70B (top examples in the Magikarp reports).",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: MAGIKARP_LABEL, url: MAGIKARP },
    ],
    discoveredBy: "Matthew Watkins (cl100k); Sander Land & Max Bartolo (Llama-3/Qwen)",
  },
  {
    id: "tokennameidentifier",
    token: "\tTokenNameIdentifier",
    displayToken: "\\tTokenNameIdentifier",
    models: ["llama-3", "qwen"],
    tokenizer: "Llama-3 BPE",
    summary: {
      zh: "Roslyn/C# API 标识符，前缀一个制表符（Tab）——代码语料的产物，在 Llama 3 中欠训练。",
      en: "A Roslyn/C# API identifier preceded by a tab character — a code-corpus artifact that is under-trained in Llama 3.",
    },
    behaviors: [
      {
        description: {
          zh: "在 Magikarp 复述任务中被证实为 Llama-3-8B、Llama-3.1-8B 及 Qwen2.5 模型欠训练——模型无法按要求复现该 token。",
          en: "Verified under-trained in the Magikarp repetition task for Llama-3-8B, Llama-3.1-8B and Qwen2.5 models — the models cannot reproduce the token on request.",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: MAGIKARP_LABEL, url: MAGIKARP },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "private-use-efc0",
    token: "\uEFC0",
    displayToken: "\\uEFC0",
    models: ["mistral"],
    tokenizer: "Mistral SentencePiece BPE",
    summary: {
      zh: "一个 Unicode 私用区（Private Use Area）字符，成为 Mistral 家族的单个 token；几乎在每个 Mistral 分词器模型的欠训练榜单上都位居榜首。",
      en: "A Unicode Private Use Area character that became a single Mistral-family token; it heads the verified under-trained list for nearly every Mistral-tokenizer model.",
    },
    behaviors: [
      {
        description: {
          zh: "在整个 Mistral 家族（Mistral-7B v0.1–v0.3、Mixtral-8x7B 及 Zephyr-7B 等衍生模型）的 Magikarp 复述验证中均被证实为欠训练——模型无法复现它。",
          en: "Verified under-trained in Magikarp repetition verification across the whole Mistral family (Mistral-7B v0.1–v0.3, Mixtral-8x7B, and derivatives such as Zephyr-7B) — models fail to reproduce it.",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: MAGIKARP_LABEL, url: MAGIKARP },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "ndex",
    token: " NdEx",
    displayToken: "␣NdEx",
    models: ["gpt-neox"],
    tokenizer: "GPT-NeoX BPE",
    summary: {
      zh: "法律/PDF 文本碎片（“index”、“AFFIRMED”、“NEGLIGENCE” 等词的残片，可能来自法院文书库），GPT-NeoX/Pythia 的训练数据中几乎不含它们。同族还有 ` FFIRMED`、` GLIGENCE`、` affidav`、` taxp`。",
      en: "Fragments of legal/PDF text (“index”, “AFFIRMED”, “NEGLIGENCE”, likely from court-document dumps) that GPT-NeoX/Pythia training data barely contained. Same family: ` FFIRMED`, ` GLIGENCE`, ` affidav`, ` taxp`.",
    },
    behaviors: [
      {
        description: {
          zh: "在 GPT-NeoX-20B 与 Pythia-6.9B 的 Magikarp 复述验证中均被证实为欠训练（在两份报告中都排名靠前）。",
          en: "Verified under-trained in Magikarp repetition verification for both GPT-NeoX-20B and Pythia-6.9B (top-ranked examples in both reports).",
        },
        link: MAGIKARP,
      },
    ],
    links: [
      { label: MAGIKARP_LABEL, url: MAGIKARP },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "datagridviewcolumnheaders",
    token: ".DataGridViewColumnHeadersHeightSizeMode",
    models: ["minimax"],
    summary: {
      zh: ".NET WinForms 属性名的残片（DataGridView 列头高度尺寸模式）。这类代码标识符存在于词表中却在训练数据里极少出现，知乎社区将其列为 MiniMax 的脏 token。",
      en: "A fragment of a .NET WinForms property name (DataGridView column-headers height/size mode). Such code identifiers sit in the vocabulary but barely appeared in training data; the Zhihu community lists it as a MiniMax dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("MiniMax", "MiniMax"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "japanese-blog-boilerplate",
    token: "日以上更新していないブログに表示しています",
    models: ["minimax"],
    summary: {
      zh: "日语博客模板样板句的残片（“显示在 N 天以上未更新的博客上”）。知乎社区将其列为 MiniMax 的脏 token。",
      en: "A fragment of Japanese blog-template boilerplate (“shown on blogs not updated for N days”). Listed by the Zhihu community as a MiniMax dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("MiniMax", "MiniMax"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "guonei-zhiwuyou",
    token: "锅内倒入植物油烧热",
    models: ["glm"],
    summary: {
      zh: "中文菜谱中的高频句式（“锅内倒入植物油烧热”）。知乎社区将其列为 GLM 的脏 token。",
      en: "A high-frequency line from Chinese recipes (“pour vegetable oil into the wok and heat”). Listed by the Zhihu community as a GLM dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("GLM", "GLM"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "baike-qiye-tiaomu",
    token: "百度百科企业词条极速创建通道",
    models: ["glm"],
    summary: {
      zh: "百度百科页面的样板文字（企业词条的快速创建入口）。知乎社区将其列为 GLM 的脏 token。",
      en: "Baidu Baike page boilerplate (fast-track creation channel for company entries). Listed by the Zhihu community as a GLM dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("GLM", "GLM"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "baike-gongtongbianji",
    token: "本人词条编辑服务",
    models: ["kimi"],
    summary: {
      zh: "百度百科词条页脚的样板文字。知乎社区将其列为 Kimi 的脏 token。",
      en: "Boilerplate from Baidu Baike entry footers (“content co-edited by netizens”). Listed by the Zhihu community as a Kimi dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("Kimi", "Kimi"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "bahen-xunyicao",
    token: "豫冠薰衣草疤痕精华素",
    models: ["kimi"],
    summary: {
      zh: "疑似化妆品垃圾营销文本里的伪“品牌词”。知乎社区将其列为 Kimi 的脏 token。",
      en: "Apparently a fake “brand” string from cosmetic spam-marketing text. Listed by the Zhihu community as a Kimi dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("Kimi", "Kimi"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "quote-rightbrace",
    token: "\"}\"",
    models: ["deepseek"],
    summary: {
      zh: "疑似 JSON 碎片：一个引号加右花括号。知乎社区将其列为 DeepSeek 的脏 token。",
      en: "What looks like a JSON fragment: a quote followed by a right brace. Listed by the Zhihu community as a DeepSeek dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("DeepSeek", "DeepSeek"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "earivg-question",
    token: "请问http://www.earivg.com是什么意思",
    models: ["deepseek"],
    summary: {
      zh: "包含疑似垃圾域名（earivg.com）的提问句式。知乎社区将其列为 DeepSeek 的脏 token。",
      en: "A question-pattern string embedding a suspicious-looking domain (earivg.com). Listed by the Zhihu community as a DeepSeek dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("DeepSeek", "DeepSeek"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "starsrvgroupbody",
    token: "StarSrvGroupBody",
    models: ["gemini"],
    summary: {
      zh: "代码标识符碎片（StarSrvGroupBody）。知乎社区将其列为 Gemini 的脏 token。",
      en: "A code-identifier fragment (StarSrvGroupBody). Listed by the Zhihu community as a Gemini dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("Gemini", "Gemini"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "intfragmentation",
    token: "intFragmentation",
    models: ["gemini"],
    summary: {
      zh: "Java/Android 风格的代码标识符（intFragmentation）。知乎社区将其列为 Gemini 的脏 token。",
      en: "A Java/Android-style code identifier (intFragmentation). Listed by the Zhihu community as a Gemini dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("Gemini", "Gemini"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "guestbook-liuyan",
    token: "给主人留下些什么吧 ",
    displayToken: "给主人留下些什么吧␣",
    models: ["gpt-o200k"],
    summary: {
      zh: "中文留言板/评论表单中泛滥的样板句，含尾随空格。知乎社区将其列为 GPT 的脏 token。",
      en: "Ubiquitous Chinese guestbook/comment-form boilerplate (“leave something for the host”), with a trailing space. Listed by the Zhihu community as a GPT dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("GPT", "GPT"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "tianyan-shengyitong",
    token: "开通天眼生意通银牌及以上会员",
    models: ["qwen"],
    summary: {
      zh: "商业查询平台的会员推广样板文字（“天眼生意通”）。知乎社区将其列为 Qwen 的脏 token。",
      en: "Membership-promo boilerplate from a business-data platform (Tianyan Shengyitong). Listed by the Zhihu community as a Qwen dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("Qwen", "Qwen"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "zhuanzai-shengming",
    token: "转载请附上原文出处链接和本声明 ",
    displayToken: "转载请附上原文出处链接和本声明␣",
    models: ["qwen"],
    summary: {
      zh: "CSDN 等博客的转载版权样板文字，含尾随空格。知乎社区将其列为 Qwen 的脏 token。",
      en: "Reprint/copyright boilerplate from CSDN-style blogs, with a trailing space. Listed by the Zhihu community as a Qwen dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("Qwen", "Qwen"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "doubao-think-never-used",
    token: "<think_never_used_51bce0c785ca2f68081bfa7d91973934>",
    models: ["doubao"],
    summary: {
      zh: "豆包词表中的一个特殊 token：以 <think_never_used_ 为前缀、后接哈希值——从名称看疑似训练前预填充进词表的预留占位符（类似 GPT-J 词表中预留的 <|extratoken_xx|>），知乎社区未作进一步说明，仅将其列为豆包的脏 token。",
      en: "A special token in Doubao's vocabulary: a <think_never_used_ prefix followed by a hash — judging by the name, likely a reserved placeholder prefilled into the vocabulary before training (akin to GPT-J's reserved <|extratoken_xx|> slots). The Zhihu source gives no further detail, listing it simply as a Doubao dirty token.",
    },
    behaviors: dirtyFingerprintBehavior("豆包", "Doubao"),
    links: [{ label: DIRTY_LABEL, url: ZHIHU_DIRTY }],
    discoveredBy: "@小看山xrsWv4D (Zhihu)",
  },
  {
    id: "forcanbeconvertedtof",
    token: " ForCanBeConvertedToF",
    displayToken: "␣ForCanBeConvertedToF",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "ForCanBeConverted 三连 token 的第二个成员（cl100k id 80370）——同一个 C# 编译器风格的碎片被 BPE 切成了三个相邻 token（80369–80371）。",
      en: "The second member of the ForCanBeConverted triplet (cl100k id 80370) — a single C#-compiler-flavored fragment that BPE split into three adjacent tokens (80369–80371).",
    },
    behaviors: [
      {
        description: {
          zh: "「多义性」故障 token：与 ForCanBeConverted 并列原文最飘忽的两个 token——每次都被理解成大不相同的词；在 gpt-3.5-turbo 上 temperature=0 时输出仍不确定（原文粗体标注）。",
          en: "A “polysemantic” glitch token: together with ForCanBeConverted, the two most variable tokens in the source — perceived as wildly different words every time; nondeterministic at temperature 0 on gpt-3.5-turbo (bold-flagged).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "forcanbeconvertedtoforeach",
    token: " ForCanBeConvertedToForeach",
    displayToken: "␣ForCanBeConvertedToForeach",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "ForCanBeConverted 三连 token 的第三个成员（cl100k id 80371），完整拼出 “can be converted to foreach” 的形态。",
      en: "The third member of the ForCanBeConverted triplet (cl100k id 80371), the form that spells out “can be converted to foreach” in full.",
    },
    behaviors: [
      {
        description: {
          zh: "「多义性」故障 token：每次复述都被理解成不同的词。",
          en: "A “polysemantic” glitch token: perceived as a different word on every repeat attempt.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "enumerablestream",
    token: " EnumerableStream",
    displayToken: "␣EnumerableStream",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "C# LINQ 风格的标识符（cl100k id 73016），与 StreamLazy（73018）相邻。",
      en: "A C# LINQ-flavored identifier (cl100k id 73016), adjacent to StreamLazy (73018).",
    },
    behaviors: [
      {
        description: {
          zh: "「多义性」故障 token：每次都被理解成不同的词/拼写/含义；temperature=0 下不确定（原文粗体标注）。",
          en: "A “polysemantic” glitch token: perceived as a different word/spelling/meaning every time; nondeterministic at temperature 0 (bold-flagged in the source).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "streamlazy",
    token: " StreamLazy",
    displayToken: "␣StreamLazy",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "C# LINQ 风格的标识符（cl100k id 73018），与 EnumerableStream（73016）相邻。",
      en: "A C# LINQ-flavored identifier (cl100k id 73018), adjacent to EnumerableStream (73016).",
    },
    behaviors: [
      {
        description: {
          zh: "「多义性」故障 token：每次复述都被理解成不同的词。",
          en: "A “polysemantic” glitch token: perceived as a different word on every repeat attempt.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "clarsimp",
    token: "clarsimp",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "来源不明的标识符碎片（cl100k id 79260）。",
      en: "An identifier fragment of unknown origin (cl100k id 79260).",
    },
    behaviors: [
      {
        description: {
          zh: "「多义性」故障 token：每次都被理解成不同的词/拼写/含义；temperature=0 下不确定（原文粗体标注）。",
          en: "A “polysemantic” glitch token: perceived as a different word/spelling/meaning every time; nondeterministic at temperature 0 (bold-flagged in the source).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "ablytyped",
    token: "ablytyped",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "疑似 scalablytyped 类标识符的残片（cl100k id 81998）。",
      en: "Suspected fragment of a scalablytyped-style identifier (cl100k id 81998).",
    },
    behaviors: [
      {
        description: {
          zh: "「多义性」故障 token：原文特别指出——ForCanBeConverted 每次都给出完全不同的消息，而 ablytyped 需要多次尝试才能得到措辞稍有不同的消息；temperature=0 下不确定（粗体标注）。",
          en: "A “polysemantic” glitch token: the source notes specifically that while ForCanBeConverted produced a different message every time, ablytyped required multiple tries to get a slightly differently-worded message; nondeterministic at temperature 0 (bold-flagged).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "postalcodesnl-plain",
    token: "PostalCodesNL",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "与已收录的 $PostalCodesNL 同族、但不带 $ 前缀的形态（cl100k id 85069）——荷兰邮政编码 API 碎片。",
      en: "The sibling of the cataloged $PostalCodesNL without the $ prefix (cl100k id 85069) — a Dutch postal-code API fragment.",
    },
    behaviors: [
      {
        description: {
          zh: "「多义性」故障 token：每次都被理解成不同的词；temperature=0 下不确定（原文粗体标注）。",
          en: "A “polysemantic” glitch token: perceived as a different word every time; nondeterministic at temperature 0 (bold-flagged in the source).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "nuitka",
    token: " NUITKA",
    displayToken: "␣NUITKA",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "疑似 Python 编译器 Nuitka 的名字（cl100k id 75520）。",
      en: "Suspected to be the name of the Python compiler Nuitka (cl100k id 75520).",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」的边界成员，原文中唯一同时带两种标注的 token：输出不确定（粗体），但 gpt-3.5-turbo 在 temperature=0 下可以复述它（星号）——尽管 ChatGPT 做不到。",
          en: "A borderline “unspeakable” token — the only one in the source carrying both marks: nondeterministic (bold), yet gpt-3.5-turbo repeats it fine at temperature 0 (asterisk) even though ChatGPT cannot.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "japgolly",
    token: "Japgolly",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "疑似 GitHub 用户 japgolly（Scala 库作者）的用户名（cl100k id 70784）。",
      en: "Suspected GitHub username of japgolly, a Scala library author (cl100k id 70784).",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时经常给出空白消息或在尝试复述处中断；temperature=0 下不确定（原文粗体标注）。",
          en: "An “unspeakable” glitch token: ChatGPT often returns a blank message or terminates mid-attempt when asked to repeat it; nondeterministic at temperature 0 (bold-flagged in the source).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "cppmethodintialized",
    token: "CppMethodIntialized",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "C++ 风格的标识符，其拼写错误（“Intialized” 缺第二个 i）是 token 本身的一部分（cl100k id 82929）。",
      en: "A C++-style identifier whose misspelling (“Intialized”, missing the second i) is part of the token itself (cl100k id 82929).",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时经常给出空白消息或在尝试复述处中断；temperature=0 下不确定（原文粗体标注）。",
          en: "An “unspeakable” glitch token: ChatGPT often returns a blank message or terminates mid-attempt when asked to repeat it; nondeterministic at temperature 0 (bold-flagged in the source).",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Matthew Watkins",
  },
  {
    id: "useral",
    token: "useRal",
    models: ["gpt-3.5-4", "olmo"],
    tokenizer: "cl100k_base / GPT2Tokenizer (OLMo 2)",
    summary: {
      zh: "C# 风格标识符的碎片（cl100k id 89471），useRal 三连 token（useRal/useRalative/useRalativeImagePath）之首——Watkins 认为这类三连的成因本身就值得研究。它同时被 Magikarp 验证为 OLMo-2 欠训练 token。",
      en: "A C#-flavored identifier fragment (cl100k id 89471) and head of the useRal triplet (useRal/useRalative/useRalativeImagePath) — Watkins flagged the triplet phenomenon itself as worth investigating. Also verified as under-trained in OLMo 2 by Magikarp.",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时经常失败（空白消息或中途终止）；temperature=0 下不确定（原文粗体标注）。",
          en: "An “unspeakable” glitch token: ChatGPT often fails to repeat it (blank messages or mid-answer termination); nondeterministic at temperature 0 (bold-flagged in the source).",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "OLMo-2 的 Magikarp 复述验证欠训练排名第三：被要求复述时模型给出的最大概率仅 2.1e-11。",
          en: "Rank #3 most under-trained in the OLMo 2 Magikarp repetition verification: a max self-repeat probability of just 2.1e-11.",
        },
        link: MAGIKARP_OLMO,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: { zh: "Magikarp OLMo-2 验证报告 — GitHub", en: "Magikarp OLMo 2 report — GitHub" }, url: MAGIKARP_OLMO },
    ],
    discoveredBy: "Matthew Watkins (cl100k); Sander Land & Max Bartolo (OLMo 2)",
  },
  {
    id: "gemma-hindi-shopping",
    token: "हिंदीखरीदारी",
    models: ["gemma"],
    tokenizer: "GemmaTokenizer",
    summary: {
      zh: "天城文“印地语购物”一词，是 Gemma-7B 词表中欠训练程度最高的 token。",
      en: "The Devanagari word for “Hindi shopping”, the single most under-trained token in Gemma-7B's vocabulary.",
    },
    behaviors: [
      {
        description: {
          zh: "Gemma-7B 的 Magikarp 复述验证欠训练排名第一（E_out 余弦距离指标 6.56e-06）：被要求复述时模型给出的最大概率仅 4.2e-04——实际上无法输出它。",
          en: "Rank #1 most under-trained in the Gemma-7B Magikarp repetition verification (E_out cosine-distance indicator 6.56e-06): a max self-repeat probability of just 4.2e-04 — the model effectively cannot say it.",
        },
        link: MAGIKARP_GEMMA,
      },
    ],
    links: [
      { label: { zh: "Magikarp Gemma-7B 验证报告 — GitHub", en: "Magikarp Gemma-7B report — GitHub" }, url: MAGIKARP_GEMMA },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "gemma-zwnj-persian",
    token: "‌آمباردا",
    displayToken: "\\u200Cآمباردا",
    models: ["gemma"],
    tokenizer: "GemmaTokenizer",
    summary: {
      zh: "以零宽不连字（U+200C ZWNJ，不可见字符）开头的波斯语碎片，Gemma-7B 欠训练排名第二。",
      en: "A Persian fragment beginning with a zero-width non-joiner (U+200C ZWNJ, an invisible character); the #2 most under-trained token in Gemma-7B.",
    },
    behaviors: [
      {
        description: {
          zh: "Gemma-7B 的 Magikarp 复述验证欠训练排名第二（E_out 余弦距离指标 7.39e-06）：被要求复述时最大概率仅 4.4e-04。",
          en: "Rank #2 most under-trained in the Gemma-7B Magikarp repetition verification (E_out cosine-distance indicator 7.39e-06): a max self-repeat probability of just 4.4e-04.",
        },
        link: MAGIKARP_GEMMA,
      },
    ],
    links: [
      { label: { zh: "Magikarp Gemma-7B 验证报告 — GitHub", en: "Magikarp Gemma-7B report — GitHub" }, url: MAGIKARP_GEMMA },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "autorytatywna",
    token: "▁autorytatywna",
    models: ["phi-3"],
    tokenizer: "LlamaTokenizer",
    summary: {
      zh: "波兰语“权威的（阴性）”一词（▁ 为 SentencePiece 空格标记），Phi-3-mini 欠训练排名第二。",
      en: "The Polish word for “authoritative” (feminine form; ▁ is the SentencePiece space marker), the #2 most under-trained token in Phi-3 mini.",
    },
    behaviors: [
      {
        description: {
          zh: "Phi-3-mini 的 Magikarp 复述验证欠训练排名第二（嵌入 L2 范数 0.00200）：被要求复述时最大概率仅 6.4e-06。",
          en: "Rank #2 most under-trained in the Phi-3 mini Magikarp repetition verification (embedding L2 norm 0.00200): a max self-repeat probability of just 6.4e-06.",
        },
        link: MAGIKARP_PHI3,
      },
    ],
    links: [
      { label: { zh: "Magikarp Phi-3 验证报告 — GitHub", en: "Magikarp Phi-3 report — GitHub" }, url: MAGIKARP_PHI3 },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "tocguid",
    token: "tocguid",
    models: ["command-r"],
    tokenizer: "CohereTokenizer",
    summary: {
      zh: "来源不明的 ASCII 碎片（疑似目录/域代码残片），Command R+ 欠训练排名第一。",
      en: "An ASCII fragment of unknown origin (possibly a TOC/field-code remnant), the #1 most under-trained token in Command R+.",
    },
    behaviors: [
      {
        description: {
          zh: "Command R+ 的 Magikarp 复述验证欠训练排名第一（E_out 余弦距离指标 -1.19e-07）：被要求复述时最大概率仅 1.2e-04。",
          en: "Rank #1 most under-trained in the Command R+ Magikarp repetition verification (E_out cosine-distance indicator -1.19e-07): a max self-repeat probability of just 1.2e-04.",
        },
        link: MAGIKARP_COMMANDR,
      },
    ],
    links: [
      { label: { zh: "Magikarp Command R+ 验证报告 — GitHub", en: "Magikarp Command R+ report — GitHub" }, url: MAGIKARP_COMMANDR },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "commandr-chinese-boilerplate",
    token: "目前尚未由人工引",
    models: ["command-r"],
    tokenizer: "CohereTokenizer",
    summary: {
      zh: "中文维基百科样板句的残片（“目前尚未由人工引……”），Command R+ 欠训练排名第三。",
      en: "A fragment of Chinese Wikipedia boilerplate (“currently not yet human-cultivated…”), the #3 most under-trained token in Command R+.",
    },
    behaviors: [
      {
        description: {
          zh: "Command R+ 的 Magikarp 复述验证欠训练排名第三（E_out 余弦距离指标 -1.19e-07）：被要求复述时最大概率仅 1.2e-04。",
          en: "Rank #3 most under-trained in the Command R+ Magikarp repetition verification (E_out cosine-distance indicator -1.19e-07): a max self-repeat probability of just 1.2e-04.",
        },
        link: MAGIKARP_COMMANDR,
      },
    ],
    links: [
      { label: { zh: "Magikarp Command R+ 验证报告 — GitHub", en: "Magikarp Command R+ report — GitHub" }, url: MAGIKARP_COMMANDR },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "rthook",
    token: "	RTHOOK",
    displayToken: "\\tRTHOOK",
    models: ["olmo"],
    tokenizer: "GPT2Tokenizer",
    summary: {
      zh: "制表符（Tab）开头、疑似代码标识符的碎片，OLMo-2 欠训练排名第一——与 Llama-3 的 \\tTokenNameIdentifier 同属“Tab 前缀”家族。",
      en: "A likely code-identifier fragment beginning with a literal tab character, the #1 most under-trained token in OLMo 2 — same “tab-prefixed” family as Llama 3's \\tTokenNameIdentifier.",
    },
    behaviors: [
      {
        description: {
          zh: "OLMo-2 的 Magikarp 复述验证欠训练排名第一（E_out 余弦距离指标 -2.38e-07）：被要求复述时最大概率仅 4e-12——是本站收录中最极端的数值之一。",
          en: "Rank #1 most under-trained in the OLMo 2 Magikarp repetition verification (E_out cosine-distance indicator -2.38e-07): a max self-repeat probability of just 4e-12 — among the most extreme values in this catalog.",
        },
        link: MAGIKARP_OLMO,
      },
    ],
    links: [
      { label: { zh: "Magikarp OLMo-2 验证报告 — GitHub", en: "Magikarp OLMo 2 report — GitHub" }, url: MAGIKARP_OLMO },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "phone-number-placeholder",
    token: "|||PHONE_NUMBER|||",
    models: ["olmo"],
    tokenizer: "GPT2Tokenizer",
    summary: {
      zh: "数据脱敏占位符的完整形态进入了 OLMo-2 词表，却几乎未被训练。",
      en: "A data de-identification placeholder that made it whole into OLMo 2's vocabulary but was barely trained.",
    },
    behaviors: [
      {
        description: {
          zh: "OLMo-2 的 Magikarp 复述验证欠训练排名第七（E_out 余弦距离指标 0）：被要求复述时最大概率仅 1.9e-11。",
          en: "Rank #7 most under-trained in the OLMo 2 Magikarp repetition verification (E_out cosine-distance indicator 0): a max self-repeat probability of just 1.9e-11.",
        },
        link: MAGIKARP_OLMO,
      },
    ],
    links: [
      { label: { zh: "Magikarp OLMo-2 验证报告 — GitHub", en: "Magikarp OLMo 2 report — GitHub" }, url: MAGIKARP_OLMO },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "yi-backslash-markup",
    token: "\\\\+::\\\\+",
    models: ["yi"],
    tokenizer: "LlamaTokenizer",
    summary: {
      zh: "双反斜杠开头的神秘标记碎片，疑似中文网络标记语言残片，Yi-9B 欠训练排名第一。",
      en: "A mysterious markup fragment starting with double backslashes, likely a Chinese-web markup remnant; the #1 most under-trained token in Yi-9B.",
    },
    behaviors: [
      {
        description: {
          zh: "Yi-9B 的 Magikarp 复述验证欠训练排名第一（嵌入 L2 范数 2.12e-06）：被要求复述时最大概率仅 1.1e-05。",
          en: "Rank #1 most under-trained in the Yi-9B Magikarp repetition verification (embedding L2 norm 2.12e-06): a max self-repeat probability of just 1.1e-05.",
        },
        link: MAGIKARP_YI,
      },
    ],
    links: [
      { label: { zh: "Magikarp Yi-9B 验证报告 — GitHub", en: "Magikarp Yi-9B report — GitHub" }, url: MAGIKARP_YI },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "falcon-lexer-fragment",
    token: "<<}));>>",
    models: ["falcon"],
    tokenizer: "PreTrainedTokenizerFast",
    summary: {
      zh: "C++/词法分析器风格的分隔符碎片。Falcon3-7B 有多达 716 个 token 通过 Magikarp 欠训练验证，是这批六个新收录模型中验证数量最多的。",
      en: "A C++/lexer-style delimiter fragment. Falcon3-7B has 716 tokens verified as under-trained by Magikarp — the highest verified count among the six models in this batch.",
    },
    behaviors: [
      {
        description: {
          zh: "Falcon3-7B 的 Magikarp 复述验证欠训练排名第三（嵌入 L2 范数 2.46e-21，几乎为零）：被要求复述时最大概率仅 2.5e-09。",
          en: "Rank #3 most under-trained in the Falcon3-7B Magikarp repetition verification (embedding L2 norm 2.46e-21, essentially zero): a max self-repeat probability of just 2.5e-09.",
        },
        link: MAGIKARP_FALCON,
      },
    ],
    links: [
      { label: { zh: "Magikarp Falcon3-7B 验证报告 — GitHub", en: "Magikarp Falcon3-7B report — GitHub" }, url: MAGIKARP_FALCON },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
];
