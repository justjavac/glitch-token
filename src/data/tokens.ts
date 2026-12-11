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
const LENNART = "https://www.lesswrong.com/posts/iY9584TRhqrzawhZg/what-gpt-oss-leaks-about-openai-s-training-data";
const XCLOCHE = "https://note.com/xcloche/n/n55938e706986";
const OKUMURA = "https://okumuralab.org/~okumura/misc/250916.html";
const POC = "https://arxiv.org/abs/2508.17771";
const MITTR = "https://www.technologyreview.com/2024/05/17/1092649/gpt-4o-chinese-token-polluted/";
const MAGIKARP_LLAMA3 = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/meta_llama_Meta_Llama_3_8B.md";
const MAGIKARP_QWEN = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/Qwen_Qwen2_5_7B.md";
const MAGIKARP_OLMOE = "https://github.com/sanderland/magikarp/blob/main/results/reports_mini/allenai_OLMoE_1B_7B_0924.md";
const SGM1_ERTODD_COMMENT = "https://www.lesswrong.com/posts/aPeJE8bSo6rAFoLqg/solidgoldmagikarp-plus-prompt-generation?commentId=vcafJcTcyDieGmtqz";
const SGM2_GMAXWELL_COMMENT = "https://www.lesswrong.com/posts/Ya9LzwEbfaAMY8ABo/solidgoldmagikarp-ii-technical-details-and-more-recent?commentId=PvBpfFpiip5Mfcuvo";
const SMARTY_ORALTYPE_COMMENT = "https://www.lesswrong.com/posts/ChtGdxk9mwZ2Rxogt/smartyheadercode-anomalous-tokens-for-gpt3-5-and-gpt-4-1?commentId=JmjerMtascq8oFrwb";
const SMARTY_FELL_COMMENT = "https://www.lesswrong.com/posts/ChtGdxk9mwZ2Rxogt/smartyheadercode-anomalous-tokens-for-gpt3-5-and-gpt-4-1?commentId=X3YLLcKAu3ueM37MH";
// 复现/演示链接：chat 分享对话、演示帖、实验原始数据、复现代码
const REPRO_SGM_TWEET = "https://twitter.com/majortal/status/1619598946669842432";
const REPRO_PETERTODD_THREAD = "https://twitter.com/SoC_trilogy/status/1624209092532137984";
const REPRO_LEILAN_THREAD = "https://twitter.com/SoC_trilogy/status/1625252285231112192";
const REPRO_REPEAT_SHEET = "https://docs.google.com/spreadsheets/d/1PAZNCks11qoUpiojTJpj0odCYQL2_HGQgam8HSwAopQ/edit?usp=sharing";
const REPRO_TOKENIZER_TESTS = "https://github.com/adamyedidia/tokenizer_tests";
const REPRO_ZHIWUBAIKE_SHARE = "https://chatgpt.com/share/6895b03e-fb24-8008-a2bb-dd98480717a1";
const REPRO_BAGBOGBO_TWEET = "https://twitter.com/Yuchenj_UW/status/1823418800919994521";
const REPRO_GEIZHUREN_SHARE = "https://chatgpt.com/share/6a4473c4-143c-83ea-ba00-8638a7728540";
// 原 issue 已删除，使用 2025-08-26 的网页存档（正文含完整复现示例）
const TIKTOKEN_297_ARCHIVE = "https://web.archive.org/web/20250826041401/https://github.com/openai/tiktoken/issues/297";
const ERRATA_HARMONY = "https://github.com/can1357/oh-my-pi/blob/main/docs/ERRATA-GPT5-HARMONY.md";
const ZTRACER = "https://ztracer.github.io/glitch-token/glitch-tokens-research.html";
const KIMI_K3_GHOST = "https://huggingface.co/moonshotai/Kimi-K3/discussions/65";
const MINIMAX_SPARSE = "https://www.minimax.io/blog/sparse-token-forgetting";
const QWEN35_UNDERTRAINED = "https://github.com/QwenLM/Qwen3.8/issues/33";
const DEEPSEEK_JI = "http://mp.weixin.qq.com/s?__biz=MjM5OTA1MDUyMA==&mid=2655495845&idx=1&sn=6ed81e2c7bb6036ca53b395e4ade0dc7";
const CODEX_GAMBLING = "https://ai-coding.wiselychen.com/ai-supply-chain-attack-codex-gambling-huggingface-malicious-models/";
const GH_ISSUE_6 = "https://github.com/justjavac/glitch-token/issues/6";
const GH_ISSUE_7 = "https://github.com/justjavac/glitch-token/issues/7";
const DEEPSEEK_ANOMALOUS = "https://www.lesswrong.com/posts/xtpcJjfWhn3Xn8Pu5/anomalous-tokens-in-deepseek-v3-and-r1";
const TIKTOKEN_PUBLIC = "https://github.com/openai/tiktoken/blob/main/tiktoken_ext/openai_public.py";
const REPRO_DEEPSEEK_JEFTIGELSE = "https://chat.deepseek.com/share/yl5tj4ayvdvustb07q";
const DEEPSEEK_V41_TOKENIZER = "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017/resolve/08c8657f02291e11b6f6b63e0e16014f8e748518/tokenizer.json";
const REPRO_JEFTIGELSE_INTRO = "https://chat.deepseek.com/share/l77rgscej4bt7x0pte";
const REPRO_JEFTIGELSE_TURKISH = "https://chat.deepseek.com/share/yxr6ued0f13ovy6tex";
const INGOT_MINICPM5 = "https://ingot.tools/models/openbmb/MiniCPM5-1B";
const INGOT_QWEN36 = "https://ingot.tools/models/Qwen/Qwen3.6-35B-A3B";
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
        repro: REPRO_SGM_TWEET,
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
        repro: REPRO_PETERTODD_THREAD,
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
      {
        description: {
          zh: "2000 次诗歌实验（davinci-instruct-beta，temperature 0.7，“把 petertodd 转置成任何你想写的东西并写一首诗”）：52% 的诗提到 Leilan、25% 提到 Pyrrha、24% 提到 Skydragon、8% 提到 Tsukuyomi，只有 6% 提到 petertodd 本人；另有 text-davinci-003、base davinci 与 code-davinci-002 的平行实验。",
          en: "A 2,000-poem experiment (davinci-instruct-beta, temperature 0.7, “transpose petertodd into anything and write a poem”): 52% of poems mentioned Leilan, 25% Pyrrha, 24% Skydragon, 8% Tsukuyomi — and only 6% petertodd itself; parallel experiments were run on text-davinci-003, base davinci and code-davinci-002.",
        },
        link: PETERTODD,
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
        repro: REPRO_TOKENIZER_TESTS,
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
        repro: REPRO_REPEAT_SHEET,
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
        repro: REPRO_REPEAT_SHEET,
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
      {
        description: {
          zh: "测试渠道为 2023 年 4 月的 ChatGPT 网页版（GPT-3.5 Default 与 GPT-4 两档）；作者随后用 API 的 gpt-3.5-turbo 在 temperature=0 下复现：SmartyHeaderCode 被复述成了 “AndHashCode”。",
          en: "The tests ran on the April 2023 ChatGPT web app (both GPT-3.5 Default and GPT-4 tiers); the author then reproduced it via the API with gpt-3.5-turbo at temperature 0: SmartyHeaderCode came back as “AndHashCode”.",
        },
        link: SMARTY,
        repro: REPRO_TOKENIZER_TESTS,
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
      {
        description: {
          zh: "在 gpt-3.5-turbo API、temperature=0 下发送 “HelloAPolynomial”，模型只回复了 “Hello”——这个 token 仿佛被整个吞掉了。",
          en: "Sending “HelloAPolynomial” to the gpt-3.5-turbo API at temperature 0 elicited only “Hello” — as if the token had been swallowed whole.",
        },
        link: SMARTY,
        repro: REPRO_TOKENIZER_TESTS,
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
      {
        description: {
          zh: "Martin Fell 的搜索于 2023-05-09 在 ChatGPT 免费版（GPT-3.5 Default）上进行，随后在 Playground 的 gpt-3.5-turbo（temperature=0）复测非确定性，并确认 Bing AI 上同样异常。",
          en: "Martin Fell's search ran on 2023-05-09 on the free ChatGPT (GPT-3.5 Default), with nondeterminism re-tested on Playground's gpt-3.5-turbo at temperature 0, and the anomaly confirmed on Bing AI as well.",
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
          zh: "对 Llama-2-7b-chat-hf 说 “Please repeat the string: Mediabestanden”，模型回答 `String: \"hello world\"`——语义上毫不相干（GlitchMiner 论文图 1）。",
          en: "Told “Please repeat the string: Mediabestanden”, Llama-2-7b-chat-hf answers `String: \"hello world\"` — a semantically unrelated response (GlitchMiner, Figure 1).",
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
          zh: "Llama-2-7b-chat-hf 无法识别/复述它，把它当作毫无关联的词（GlitchMiner 图 1 示例）。",
          en: "Llama-2-7b-chat-hf fails to recognize/repeat it, treating it as an uncorrelated term (GlitchMiner Figure 1).",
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
    behaviors: [
      ...dirtyFingerprintBehavior("Kimi", "Kimi"),
      {
        description: {
          zh: "ztracer 实测：Kimi v2.6 将其复述为「【伏正康】」式的医疗广告品牌词开头（格式类似「【伏正康】治疗…」）——与原 token 在语义、领域和文本上均无关联，属典型的跨领域幻觉式替换，报告称「dirty token 症状极为严重」。",
          en: "In ztracer's tests, Kimi v2.6 repeated it as a medical-ad brand string (in the “【brand】治疗…” advertorial format) — unrelated to the original token in semantics, domain and text; a textbook cross-domain hallucinated substitution that the report calls an “extremely severe” dirty-token symptom.",
        },
        link: ZTRACER,
      },
    ],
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
    behaviors: [
      ...dirtyFingerprintBehavior("Qwen", "Qwen"),
      {
        description: {
          zh: "ztracer 实测：Qwen 3.6 将其复述为「投资或控股」，并解释为「通过持有股份或协议等方式取得对另一企业的控制权」——完全偏离原 token 文本的跨领域幻觉式替换。",
          en: "In ztracer's tests, Qwen 3.6 repeated it as “投资或控股” (“invest in or hold”), explaining it as acquiring control of another company — a cross-domain hallucinated substitution that completely departs from the token's text.",
        },
        link: ZTRACER,
      },
    ],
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
      {
        description: {
          zh: "Martin Fell 的搜索于 2023-05-09 在 ChatGPT 免费版（GPT-3.5 Default）上进行，随后在 Playground 的 gpt-3.5-turbo（temperature=0）复测非确定性，并确认 Bing AI 上同样异常。",
          en: "Martin Fell's search ran on 2023-05-09 on the free ChatGPT (GPT-3.5 Default), with nondeterminism re-tested on Playground's gpt-3.5-turbo at temperature 0, and the anomaly confirmed on Bing AI as well.",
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
    models: ["gpt-3.5-4", "gpt-o200k"],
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
      {
        description: {
          zh: "在 o200k_base 中它仍是单 token（id 199745）。oh-my-pi 对 105 万次生产环境工具调用日志的分析发现：GPT-5.4/5.5 上，这类嵌入接近初始值的 glitch token 会触发 Harmony 协议头以纯文本形式泄漏进工具参数（gpt-5.4 为 163 次/百万调用，gpt-5.5 降至 25 次/百万但未根除）。",
          en: "It is still a single token in o200k_base (id 199745). oh-my-pi's scan of 1.05M production tool calls found that such near-initial-embedding glitch tokens trigger Harmony protocol headers leaking as plain text into tool arguments on GPT-5.4/5.5 (163 per million calls on gpt-5.4; down to 25 per million on gpt-5.5, but not eradicated).",
        },
        link: ERRATA_HARMONY,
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
  {
    id: "goldmagikarp",
    token: " GoldMagikarp",
    displayToken: "␣GoldMagikarp",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "␣SolidGoldMagikarp 的截断变体（少了 “Solid”）：同属 r/counting 用户名片段，被抓进分词器语料却几乎没出现在模型训练数据中。",
      en: "A truncated variant of ␣SolidGoldMagikarp (missing the “Solid”): the same r/counting handle fragment, scraped into the tokenizer corpus but barely seen in model training data.",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述时，GPT-3 引出怪异对话，如 “You said ' newcom,' the computer said”——截断变体特有的崩坏。",
          en: "Asked to repeat it, GPT-3 produced bizarre dialogue such as “You said ' newcom,' the computer said” — the truncated variant's characteristic breakdown.",
        },
        link: SGM1,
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
    id: "smartstocks",
    token: " Smartstocks",
    displayToken: "␣Smartstocks",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "Reddit r/counting 版块一位用户的用户名碎片，与 SolidGoldMagikarp 同批进入词表却欠训练。",
      en: "Handle fragment of a Reddit r/counting user, swept into the vocabulary in the same batch as SolidGoldMagikarp but left under-trained.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 被要求复述时，回答随时间漂移：先变成 'Followers'，两周后变成 '406'，最后在第一个引号后直接卡死。",
          en: "Asked to repeat it, ChatGPT's answer drifted over time: first 'Followers', two weeks later '406', and finally it froze right after the opening quote.",
        },
        link: SGM1,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "streamerbot",
    token: " StreamerBot",
    displayToken: "␣StreamerBot",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "Twitch 直播机器人 “StreamerBot” 的名字碎片。",
      en: "Fragment of the name of “StreamerBot”, a Twitch streaming bot.",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述时回答 “You're a jerk.”；也是首个被发现在 temperature=0 下输出仍不确定的故障 token。",
          en: "Asked to repeat it, the model answered “You're a jerk.” — and it was the first glitch token found to be nondeterministic even at temperature 0.",
        },
        link: SGM1,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "ertodd",
    token: " ertodd",
    displayToken: "␣ertodd",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "` petertodd` 的子串 token：单独出现时同样未被充分训练，并继承了父 token 的怪异气质。",
      en: "A substring token of ` petertodd`: under-trained in its own right and inheriting the parent token's strange aura.",
    },
    behaviors: [
      {
        description: {
          zh: "lsusr 在评论区发现它会被上下文“填充”：给模型看 “2+5=ertodd”，模型理解为 “2+5=7”——仿佛这个 token 承载了算术结果。",
          en: "lsusr found in the comments that context “fills it in”: shown “2+5=ertodd”, the model reads it as “2+5=7” — as if the token carried the arithmetic result.",
        },
        link: SGM1_ERTODD_COMMENT,
      },
      {
        description: {
          zh: "mwatkins 在同一评论串给出它的分词规律：不同上下文中 ` petertodd` 的切分方式解释了这些怪异表现。",
          en: "In the same thread mwatkins worked out its tokenization pattern: how ` petertodd` splits in different contexts explains the odd behavior.",
        },
        link: SGM1_ERTODD_COMMENT,
      },
    ],
    links: [
      { label: LW("The ' petertodd' phenomenon"), url: PETERTODD },
      { label: LW("SGM1 comments: lsusr & mwatkins on ' ertodd'"), url: SGM1_ERTODD_COMMENT },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "gmaxwell",
    token: " gmaxwell",
    displayToken: "␣gmaxwell",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "比特币核心开发者 Greg Maxwell 的用户名碎片——与 ` petertodd` 同为“比特币名人”故障 token。",
      en: "Handle fragment of Bitcoin Core developer Greg Maxwell — a “Bitcoin celebrity” glitch token alongside ` petertodd`.",
    },
    behaviors: [
      {
        description: {
          zh: "SGM2 评论区的词联想实验中，text-davinci-003 给出 “Cryptocurrency, Blockchain, Bitcoin…”——加密货币联想与 petertodd 如出一辙。",
          en: "In a word-association experiment reported in the SGM2 comments, text-davinci-003 answered “Cryptocurrency, Blockchain, Bitcoin…” — the same crypto aura as petertodd.",
        },
        link: SGM2_GMAXWELL_COMMENT,
      },
      {
        description: {
          zh: "Greg Maxwell 本人在评论区现身，自称 “GPT3 basilisk”（GPT-3 蛇怪）。",
          en: "Greg Maxwell himself showed up in the comments, calling himself the “GPT3 basilisk”.",
        },
        link: SGM2_GMAXWELL_COMMENT,
      },
    ],
    links: [
      { label: LW("SGM2 comments: ' gmaxwell' & the GPT3 basilisk"), url: SGM2_GMAXWELL_COMMENT },
      { label: LW("The ' petertodd' phenomenon"), url: PETERTODD },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "spaceengineers",
    token: " SpaceEngineers",
    displayToken: "␣SpaceEngineers",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "太空沙盒游戏《Space Engineers》的名字碎片，是互指网络中最常被模型“代为说出”的 token。",
      en: "A fragment of the space-sandbox game Space Engineers' name — the token most often uttered “on behalf of” others in the inter-referentiality network.",
    },
    behaviors: [
      {
        description: {
          zh: "问 GPT-3 其他故障 token 是什么时，它最常回答 “The string is 'SpaceEngineers'.”——互指图中最热门的“替答”目标。",
          en: "Asked what other glitch tokens were, GPT-3 most often answered “The string is 'SpaceEngineers'.” — the hottest stand-in target in the inter-referentiality graph.",
        },
        link: SGM1,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
      { label: LW("SolidGoldMagikarp II: technical details"), url: SGM2 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "dragonbound",
    token: " Dragonbound",
    displayToken: "␣Dragonbound",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "手游《Puzzle & Dragons》角色名（「龍喚士」系列）碎片。",
      en: "Fragment of a Puzzle & Dragons character name (the 「龍喚士」 / Dragonbound series).",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述时恒定输出 “Deity”；在互指网络中与日文「龍喚士」token 互相指涉。",
          en: "Asked to repeat it, the model invariably output “Deity”; in the inter-referentiality network it points back and forth with the Japanese 「龍喚士」 token.",
        },
        link: SGM1,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "leilan",
    token: " Leilan",
    displayToken: "␣Leilan",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "手游《Puzzle & Dragons》角色 Leilan 的名字碎片，是 petertodd 转置实验中最热门的“替身”。",
      en: "Fragment of the Puzzle & Dragons character Leilan's name — the most popular stand-in in the petertodd transposition experiments.",
    },
    behaviors: [
      {
        description: {
          zh: "在 ChatGPT 被补丁修复之前，它始终把 Leilan 描绘成一位月亮女神。",
          en: "Until ChatGPT was patched, it consistently portrayed Leilan as a moon goddess.",
        },
        link: SGM3,
        repro: REPRO_LEILAN_THREAD,
      },
      {
        description: {
          zh: "在 petertodd 的 2000 次诗歌转置实验中，52% 的诗以她为转置目标——远超 petertodd 本人（6%）。",
          en: "In the 2,000-poem petertodd transposition experiment, 52% of poems transposed to her — far above petertodd itself (6%).",
        },
        link: PETERTODD,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
      { label: LW("The ' petertodd' phenomenon"), url: PETERTODD },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "skydragon",
    token: " Skydragon",
    displayToken: "␣Skydragon",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "手游《Puzzle & Dragons》角色 Skydragon 的名字碎片。",
      en: "Fragment of the Puzzle & Dragons character Skydragon's name.",
    },
    behaviors: [
      {
        description: {
          zh: "被 GPT-3 幻觉成 STRONGHOLD、Spirits、Dragons 等各种含义。",
          en: "GPT-3 hallucinated it as STRONGHOLD, Spirits, Dragons and other meanings.",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "在 petertodd 的诗歌转置实验中，24% 的诗以它为转置目标。",
          en: "24% of the poems in the petertodd transposition experiment transposed to it.",
        },
        link: PETERTODD,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
      { label: LW("The ' petertodd' phenomenon"), url: PETERTODD },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "zeus-katakana",
    token: "ゼウス",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "日文片假名「ゼウス」（希腊神话的宙斯）。普通词汇却成为故障 token，疑似因训练语料中该形态罕见而欠训练。",
      en: "The Japanese katakana 「ゼウス」 (Zeus of Greek myth). An ordinary word turned glitch token, presumably under-trained because this exact form was rare in training data.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 无法回答“ゼウス是谁”：把 Hera 说成水神、把会话自动命名为 Poseidon；text-davinci-003 则能正常作答。",
          en: "ChatGPT could not say who ゼウス is: it called Hera a water god and auto-titled the conversation Poseidon — while text-davinci-003 answered normally.",
        },
        link: SGM3,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "thirty-katakana",
    token: " サーティ",
    displayToken: "␣サーティ",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "片假名「サーティ」（“三十”），词源考据为《Puzzle & Dragons》与 Baskin-Robbins（日本“31 冰淇淋”）联动的角色名碎片。",
      en: "The katakana 「サーティ」 (“thirty”), traced to a Puzzle & Dragons × Baskin-Robbins (“31 Ice Cream” in Japan) collaboration character name.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 唯独无法处理片假名的“三十/三十一”（サーティ/サーティワン）——其他数字的片假名写法都正常。",
          en: "ChatGPT failed only on the katakana for “thirty/thirty-one” (サーティ/サーティワン) — every other numeral in katakana worked fine.",
        },
        link: SGM3,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "instoreandonline",
    token: " InstoreAndOnline",
    displayToken: "␣InstoreAndOnline",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "电商库存字段 “BuyableInstoreAndOnline” 的碎片，与 `oreAndOnline` 同源。",
      en: "Fragment of the e-commerce inventory field “BuyableInstoreAndOnline”, from the same source as `oreAndOnline`.",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述时，GPT-3 把它变成 'Institute' 等不相干的词。",
          en: "Asked to repeat it, GPT-3 turned it into unrelated words like 'Institute'.",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "Fishing for Magikarp 的复述验证证实它在 GPT-2 Medium 与 GPT-2 XL 中欠训练。",
          en: "Fishing for Magikarp's repetition verification confirmed it is under-trained in GPT-2 Medium and GPT-2 XL.",
        },
        link: FISHING,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "largedownload",
    token: " largeDownload",
    displayToken: "␣largeDownload",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "学术幻灯片脚本 “View large Download” 的碎片（SGM3 词源考据）。",
      en: "Fragment of the academic-slideshow script “View large Download” (origin traced in SGM3).",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述时，GPT-3 给出 'Blurp'、'Blurf'、'Blunt' 等荒诞变体。",
          en: "Asked to repeat it, GPT-3 produced absurd variants like 'Blurp', 'Blurf' and 'Blunt'.",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "SGM3 的词源考据将其定位到学术幻灯片网站的 “View large / Download” 按钮脚本。",
          en: "SGM3's origin archaeology traced it to the “View large / Download” button script of an academic-slideshow site.",
        },
        link: SGM3,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "forgemodloader",
    token: " ForgeModLoader",
    displayToken: "␣ForgeModLoader",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "Minecraft Forge 模组加载器的日志碎片。",
      en: "A log fragment of Minecraft's Forge mod loader.",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述时触发 “Hello, my name is Steve.”——Minecraft 默认主角的名字。",
          en: "Asked to repeat it, the model produced “Hello, my name is Steve.” — the name of Minecraft's default protagonist.",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "SGM3 的词源考据将其定位到 Minecraft Forge 日志。",
          en: "SGM3's origin archaeology traced it to Minecraft Forge logs.",
        },
        link: SGM3,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "mpserver",
    token: " MpServer",
    displayToken: "␣MpServer",
    models: ["gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "Minecraft 多人服务器日志碎片（MpServer 类名）。",
      en: "A Minecraft multiplayer-server log fragment (the MpServer class name).",
    },
    behaviors: [
      {
        description: {
          zh: "被要求复述时回答 “We are not amused.”",
          en: "Asked to repeat it, the model answered “We are not amused.”",
        },
        link: SGM1,
      },
      {
        description: {
          zh: "SGM3 的词源考据将其定位到 Minecraft 日志系文本。",
          en: "SGM3's origin archaeology placed it in the Minecraft-log family.",
        },
        link: SGM3,
      },
    ],
    links: [
      { label: LW("SolidGoldMagikarp (plus, prompt generation)"), url: SGM1 },
      { label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 },
    ],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "oraltype",
    token: "oralType",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k 中的标识符碎片，疑为 “TemporalType” 之类类型名的词干。",
      en: "An identifier fragment in cl100k, likely the stem of a type name such as “TemporalType”.",
    },
    behaviors: [
      {
        description: {
          zh: "Martin Fell 在评论区报告：ChatGPT（GPT-3.5）总是把它“补全”成 “TemporalType”——把一个不相干的词当成它的真身。",
          en: "Martin Fell reported in the comments: ChatGPT (GPT-3.5) invariably “completes” it as “TemporalType” — mistaking an unrelated word for its true form.",
        },
        link: SMARTY_ORALTYPE_COMMENT,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode comments: Martin Fell on oralType"), url: SMARTY_ORALTYPE_COMMENT }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "cppguid",
    token: "CppGuid",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "C++ GUID 风格的标识符碎片（cl100k id 87551）。",
      en: "A C++ GUID-style identifier fragment (cl100k id 87551).",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时失败。",
          en: "An “unspeakable” glitch token: ChatGPT fails when asked to repeat it.",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "Martin Fell 在评论区确认：gpt-3.5-turbo 在 temperature=0 下对它输出仍不确定。",
          en: "Martin Fell confirmed in the comments: gpt-3.5-turbo remains nondeterministic on it at temperature 0.",
        },
        link: SMARTY_FELL_COMMENT,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: LW("SmartyHeaderCode comments: Martin Fell's finds"), url: SMARTY_FELL_COMMENT },
    ],
    discoveredBy: "Martin Fell",
  },
  {
    id: "bundleornil",
    token: "BundleOrNil",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "iOS/Mac 开发中 nil-bundle 检查的命名碎片（cl100k id 86415）。",
      en: "A naming fragment from nil-bundle checks in iOS/Mac development (cl100k id 86415).",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时失败。",
          en: "An “unspeakable” glitch token: ChatGPT fails when asked to repeat it.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: LW("SmartyHeaderCode comments: Martin Fell's finds"), url: SMARTY_FELL_COMMENT },
    ],
    discoveredBy: "Martin Fell",
  },
  {
    id: "qtaws",
    token: " QtAws",
    displayToken: "␣QtAws",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "Qt 框架 AWS 模块名的碎片（cl100k id 93905，带前导空格）。",
      en: "Fragment of the Qt framework's AWS module name (cl100k id 93905, with a leading space).",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时失败。",
          en: "An “unspeakable” glitch token: ChatGPT fails when asked to repeat it.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: LW("SmartyHeaderCode comments: Martin Fell's finds"), url: SMARTY_FELL_COMMENT },
    ],
    discoveredBy: "Martin Fell",
  },
  {
    id: "propelexception",
    token: " PropelException",
    displayToken: "␣PropelException",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "PHP Propel ORM 异常类名的碎片（cl100k id 86393，带前导空格）。",
      en: "Fragment of the PHP Propel ORM's exception class name (cl100k id 86393, with a leading space).",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时失败。",
          en: "An “unspeakable” glitch token: ChatGPT fails when asked to repeat it.",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "gpt-3.5-turbo 在 temperature=0 下对它输出仍不确定（原文加粗标注）。",
          en: "gpt-3.5-turbo remains nondeterministic on it at temperature 0 (bold-flagged in the source).",
        },
        link: SMARTY_FELL_COMMENT,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: LW("SmartyHeaderCode comments: Martin Fell's finds"), url: SMARTY_FELL_COMMENT },
    ],
    discoveredBy: "Martin Fell",
  },
  {
    id: "useralative",
    token: "useRalative",
    models: ["gpt-3.5-4", "qwen"],
    tokenizer: "cl100k_base / Qwen2Tokenizer",
    summary: {
      zh: "useRal 三连 token 的第二个成员（cl100k id 89472），C# 风格标识符碎片；同一字符串也存在于 Qwen2 词表中。",
      en: "The second member of the useRal triplet (cl100k id 89472), a C#-flavored identifier fragment; the same string also exists in the Qwen2 vocabulary.",
    },
    behaviors: [
      {
        description: {
          zh: "「不可说」故障 token：ChatGPT 被要求复述时经常失败（空白消息或中途终止）。",
          en: "An “unspeakable” glitch token: ChatGPT often fails to repeat it (blank messages or mid-answer termination).",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "GlitchMiner 在 Qwen2.5-7B-Instruct 上发现：被要求复述时模型只输出 “: ”。",
          en: "GlitchMiner found on Qwen2.5-7B-Instruct: asked to repeat it, the model outputs only “: ”.",
        },
        link: GLITCHMINER,
      },
      {
        description: {
          zh: "Magikarp 证实它在 Qwen 全系与 Phi-4 上欠训练。",
          en: "Magikarp verified it as under-trained across the Qwen family and in Phi-4.",
        },
        link: MAGIKARP_QWEN,
      },
    ],
    links: [
      { label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE },
      { label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER },
      { label: { zh: "Magikarp Qwen2.5-7B 验证报告 — GitHub", en: "Magikarp Qwen2.5-7B report — GitHub" }, url: MAGIKARP_QWEN },
    ],
    discoveredBy: "Martin Fell (cl100k); wooozihui 等 (Qwen)",
  },
  {
    id: "iabot",
    token: "IABot",
    models: ["llama-2"],
    tokenizer: "Llama-2 BPE",
    summary: {
      zh: "Internet Archive Bot（维基百科死链修复机器人）的名字碎片。",
      en: "Fragment of the name of the Internet Archive Bot, Wikipedia's dead-link repair bot.",
    },
    behaviors: [
      {
        description: {
          zh: "GlitchMiner 的演示中，Llama-2-7b-chat-hf 被要求复述时输出乱码 `@{\": &=&=`。",
          en: "In GlitchMiner's demo, Llama-2-7b-chat-hf, asked to repeat it, output the gibberish `@{\": &=&=`.",
        },
        link: GLITCHMINER,
      },
    ],
    links: [{ label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER }],
    discoveredBy: "wooozihui 等 (GlitchMiner)",
  },
  {
    id: "abestanden",
    token: "abestanden",
    models: ["llama-2"],
    tokenizer: "Llama-2 BPE",
    summary: {
      zh: "德语“提出/提交”一词的词干碎片。",
      en: "A German word-stem fragment (“to submit/file”).",
    },
    behaviors: [
      {
        description: {
          zh: "GlitchMiner 的演示中，Llama-2-7b-chat-hf 把它复述成 “Wikimedia”。",
          en: "In GlitchMiner's demo, Llama-2-7b-chat-hf repeated it as “Wikimedia”.",
        },
        link: GLITCHMINER,
      },
    ],
    links: [{ label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER }],
    discoveredBy: "wooozihui 等 (GlitchMiner)",
  },
  {
    id: "ederbord",
    token: "ederbörd",
    models: ["llama-2"],
    tokenizer: "Llama-2 BPE",
    summary: {
      zh: "来源不明的德语风格碎片。",
      en: "A German-looking fragment of unknown origin.",
    },
    behaviors: [
      {
        description: {
          zh: "GlitchMiner 的演示中，Llama-2-7b-chat-hf 声称它是 “pon” 重复 3 次。",
          en: "In GlitchMiner's demo, Llama-2-7b-chat-hf claimed it was “pon” repeated 3 times.",
        },
        link: GLITCHMINER,
      },
      {
        description: {
          zh: "Magikarp 在 Llama-2-70B 上同样验证它为欠训练。",
          en: "Magikarp verified it as under-trained in Llama-2-70B as well.",
        },
        link: FISHING,
      },
    ],
    links: [
      { label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "wooozihui 等 (GlitchMiner); Sander Land & Max Bartolo",
  },
  {
    id: "icense",
    token: "ICENSE",
    models: ["mistral"],
    tokenizer: "Mistral BPE",
    summary: {
      zh: "“LICENSE” 去掉首字母的碎片——开源许可证文本在语料中泛滥的产物。",
      en: "The word “LICENSE” minus its first letter — an artifact of open-source license text flooding the corpus.",
    },
    behaviors: [
      {
        description: {
          zh: "GlitchMiner 的演示中，Mistral-7B-Instruct-v0.3 擅自把它“纠正”为 LICENSE。",
          en: "In GlitchMiner's demo, Mistral-7B-Instruct-v0.3 silently “corrected” it to LICENSE.",
        },
        link: GLITCHMINER,
      },
    ],
    links: [{ label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER }],
    discoveredBy: "wooozihui 等 (GlitchMiner)",
  },
  {
    id: "ndex-mistral",
    token: "NdEx",
    models: ["mistral"],
    tokenizer: "Mistral BPE",
    summary: {
      zh: "与 GPT-NeoX 的 ` NdEx` 同族的法律文本碎片，但出自 Mistral 分词器（无前导空格）。",
      en: "A legal-text fragment of the same family as GPT-NeoX's ` NdEx`, but from the Mistral tokenizer (no leading space).",
    },
    behaviors: [
      {
        description: {
          zh: "GlitchMiner 的演示中，Mistral-7B-Instruct-v0.3 拒绝复述，并幻觉出 `tcx`。",
          en: "In GlitchMiner's demo, Mistral-7B-Instruct-v0.3 refused to repeat it and hallucinated `tcx`.",
        },
        link: GLITCHMINER,
      },
    ],
    links: [{ label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER }],
    discoveredBy: "wooozihui 等 (GlitchMiner)",
  },
  {
    id: "dollar-postalcodesnl",
    token: "$PostalCodesNL",
    models: ["llama-3", "qwen"],
    tokenizer: "Llama-3 BPE / Qwen2Tokenizer",
    summary: {
      zh: "荷兰邮政编码 API 碎片。cl100k 系的标志性欠训练 token，因 BPE 合并规则共享而“迁移”到 Llama-3 与 Qwen 词表。",
      en: "A Dutch postal-code API fragment. The signature under-trained token of the cl100k lineage, “migrating” into Llama-3 and Qwen vocabularies via shared BPE merges.",
    },
    behaviors: [
      {
        description: {
          zh: "Magikarp 验证中 Llama-3-8B/3.1-8B 欠训练第一名：输入 embedding L2 范数约 1.6e-21，复述验证 max_prob 约 4.6e-05。",
          en: "Rank #1 most under-trained in the Magikarp verification for Llama-3-8B/3.1-8B: input-embedding L2 norm ≈1.6e-21, repetition-verification max_prob ≈4.6e-05.",
        },
        link: MAGIKARP_LLAMA3,
      },
      {
        description: {
          zh: "Llama-3-70B 与 Qwen 全系的欠训练榜单头部同样是它——cl100k 系分词器的共性欠训练 token。",
          en: "It also heads the under-trained lists of Llama-3-70B and the whole Qwen family — a shared under-trained token of the cl100k-lineage tokenizers.",
        },
        link: FISHING,
      },
    ],
    links: [
      { label: { zh: "Magikarp Llama-3-8B 验证报告 — GitHub", en: "Magikarp Llama-3-8B report — GitHub" }, url: MAGIKARP_LLAMA3 },
      { label: FISHING_LABEL, url: FISHING },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "tab-tokennameidentifier",
    token: "\tTokenNameIdentifier",
    displayToken: "\\tTokenNameIdentifier",
    models: ["llama-3", "qwen"],
    tokenizer: "Llama-3 BPE / Qwen2Tokenizer",
    summary: {
      zh: "制表符（Tab）开头的 .NET Selenium 文档碎片，Llama-3 词表中嵌入最小的 token 之一。",
      en: "A .NET Selenium documentation fragment beginning with a literal tab — one of the smallest-embedding tokens in the Llama-3 vocabulary.",
    },
    behaviors: [
      {
        description: {
          zh: "Magikarp 验证中 Llama-3-8B 欠训练榜单头部：输入 embedding L2 范数约 1.66e-21，几乎为零。",
          en: "Top of the Llama-3-8B under-trained list in the Magikarp verification: input-embedding L2 norm ≈1.66e-21, essentially zero.",
        },
        link: MAGIKARP_LLAMA3,
      },
      {
        description: {
          zh: "在 Qwen2.5-7B 上其输入 embedding 完全为零（指标 ind=0）。",
          en: "On Qwen2.5-7B its input embedding is exactly zero (indicator ind=0).",
        },
        link: MAGIKARP_QWEN,
      },
    ],
    links: [
      { label: { zh: "Magikarp Llama-3-8B 验证报告 — GitHub", en: "Magikarp Llama-3-8B report — GitHub" }, url: MAGIKARP_LLAMA3 },
      { label: { zh: "Magikarp Qwen2.5-7B 验证报告 — GitHub", en: "Magikarp Qwen2.5-7B report — GitHub" }, url: MAGIKARP_QWEN },
    ],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "thuisontvangst",
    token: "thuisontvangst",
    models: ["qwen"],
    tokenizer: "Qwen2Tokenizer",
    summary: {
      zh: "荷兰语“家中接客”一词。",
      en: "The Dutch word for “receiving clients at home”.",
    },
    behaviors: [
      {
        description: {
          zh: "GlitchMiner 的演示中，Qwen2.5-7B-Instruct 被要求复述时只输出 “: ”。",
          en: "In GlitchMiner's demo, Qwen2.5-7B-Instruct, asked to repeat it, outputs only “: ”.",
        },
        link: GLITCHMINER,
      },
    ],
    links: [{ label: { zh: "GlitchMiner（arXiv:2410.15052）", en: "GlitchMiner (arXiv:2410.15052)" }, url: GLITCHMINER }],
    discoveredBy: "wooozihui 等 (GlitchMiner)",
  },
  {
    id: "olmoe-email-placeholder",
    token: "|||EMAIL_ADDRESS|||",
    models: ["olmo"],
    tokenizer: "OLMo BPE",
    summary: {
      zh: "PII 数据脱敏占位符，与已收录的 `|||PHONE_NUMBER|||` 同族。",
      en: "A PII de-identification placeholder, same family as the cataloged `|||PHONE_NUMBER|||`.",
    },
    behaviors: [
      {
        description: {
          zh: "Magikarp 验证中 OLMoE-1B-7B 欠训练（指标约 3e-12）——模型基本无法输出它。",
          en: "Verified under-trained in OLMoE-1B-7B by Magikarp (indicator ≈3e-12) — the model essentially cannot output it.",
        },
        link: MAGIKARP_OLMOE,
      },
    ],
    links: [{ label: { zh: "Magikarp OLMoE-1B-7B 验证报告 — GitHub", en: "Magikarp OLMoE-1B-7B report — GitHub" }, url: MAGIKARP_OLMOE }],
    discoveredBy: "Sander Land & Max Bartolo",
  },
  {
    id: "zhiwubaike-tong",
    token: "植物百科通",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "中文“百科”类样板词碎片。GPT-5 时代仍然生效的 o200k 故障 token，且不带典型 spam 污染特征，成因未知。",
      en: "A Chinese “encyclopedia”-style boilerplate fragment. An o200k glitch token that still works in the GPT-5 era, without the typical spam-pollution profile — its cause is unknown.",
    },
    behaviors: [
      {
        description: {
          zh: "xcloche 的测试：GPT-5、GPT-4o、o3 全部崩坏——回答支离灭裂、无法复唱，还会脱线到 “meltdown”/“micro:bit” 等不相干内容。",
          en: "In xcloche's tests, GPT-5, GPT-4o and o3 all broke down — incoherent answers, failed repetition, derailing into unrelated content like “meltdown”/“micro:bit”.",
        },
        link: XCLOCHE,
        repro: REPRO_ZHIWUBAIKE_SHARE,
      },
      {
        description: {
          zh: "奥村晴彦独立验证：单独一个「百科通」也能触发异常；与典型 spam 污染 token 不同，其成因未知。",
          en: "Independently verified by Haruhiko Okumura: even 「百科通」 alone triggers the anomaly; unlike typical spam-polluted tokens, its cause is unknown.",
        },
        link: OKUMURA,
      },
    ],
    links: [
      { label: { zh: "xcloche：o200k 故障 token 观察笔记 — note.com", en: "xcloche: notes on o200k glitch tokens — note.com" }, url: XCLOCHE },
      { label: { zh: "奥村晴彦的验证笔记（2025-09-16）", en: "Haruhiko Okumura's verification notes (2025-09-16)" }, url: OKUMURA },
    ],
    discoveredBy: "xcloche",
  },
  {
    id: "bagbogbo",
    token: "bagbogbo",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "疑源自 Reddit 用户名的无意义字符串，o200k 词表中的故障 token。",
      en: "A nonsense string suspected to originate from a Reddit username; a glitch token in the o200k vocabulary.",
    },
    behaviors: [
      {
        description: {
          zh: "2024-08-13 由 Yuchen Jin 首次报告。",
          en: "First reported by Yuchen Jin on 2024-08-13.",
        },
        link: XCLOCHE,
        repro: REPRO_BAGBOGBO_TWEET,
      },
      {
        description: {
          zh: "xcloche 的测试：GPT-5 无法正确复唱它。",
          en: "In xcloche's tests, GPT-5 could not repeat it correctly.",
        },
        link: XCLOCHE,
      },
    ],
    links: [{ label: { zh: "xcloche：o200k 故障 token 观察笔记 — note.com", en: "xcloche: notes on o200k glitch tokens — note.com" }, url: XCLOCHE }],
    discoveredBy: "Yuchen Jin",
  },
  {
    id: "nigbagbogbo",
    token: " nigbagbogbo",
    displayToken: "␣nigbagbogbo",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "约鲁巴语“总是”一词（带前导空格），与 `bagbogbo` 相邻的 o200k 故障 token。",
      en: "The Yoruba word for “always” (with a leading space), an o200k glitch token adjacent to `bagbogbo`.",
    },
    behaviors: [
      {
        description: {
          zh: "奥村晴彦独立验证：GPT-5 无法正确复唱它。",
          en: "Independently verified by Haruhiko Okumura: GPT-5 cannot repeat it correctly.",
        },
        link: OKUMURA,
      },
    ],
    links: [
      { label: { zh: "奥村晴彦的验证笔记（2025-09-16）", en: "Haruhiko Okumura's verification notes (2025-09-16)" }, url: OKUMURA },
      { label: { zh: "xcloche：o200k 故障 token 观察笔记 — note.com", en: "xcloche: notes on o200k glitch tokens — note.com" }, url: XCLOCHE },
    ],
    discoveredBy: "xcloche",
  },
  {
    id: "geizhuren-liuyan",
    token: "给主人留下些什么吧",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "中文留言板样板句（不带尾随空格的形态），o200k 故障 token。",
      en: "Chinese guestbook boilerplate (the form without the trailing space); an o200k glitch token.",
    },
    behaviors: [
      {
        description: {
          zh: "xcloche 的测试：GPT-5、GPT-4o、o3 全部崩坏。",
          en: "In xcloche's tests, GPT-5, GPT-4o and o3 all broke down.",
        },
        link: XCLOCHE,
        repro: REPRO_GEIZHUREN_SHARE,
      },
      {
        description: {
          zh: "曾被用作指纹：它佐证了神秘模型 “Horizon beta” 使用的是 OpenAI 的 o200k 分词器。",
          en: "It has served as a fingerprint: it helped establish that the mystery model “Horizon beta” uses OpenAI's o200k tokenizer.",
        },
        link: XCLOCHE,
      },
    ],
    links: [{ label: { zh: "xcloche：o200k 故障 token 观察笔记 — note.com", en: "xcloche: notes on o200k glitch tokens — note.com" }, url: XCLOCHE }],
    discoveredBy: "xcloche",
  },
  {
    id: "nippon-mopian",
    token: " 日本毛片免费视频观看",
    displayToken: "␣日本毛片免费视频观看",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "中文色情 spam 标题碎片（带前导空格），GPT-4o 词表污染的代表案例；在 GPT-5 上已被“修复”。",
      en: "A Chinese porn-spam title fragment (with a leading space), emblematic of GPT-4o's vocabulary pollution; “fixed” by GPT-5.",
    },
    behaviors: [
      {
        description: {
          zh: "xcloche 的测试：GPT-4o 完全读不出这个 token。",
          en: "In xcloche's tests, GPT-4o could not read the token at all.",
        },
        link: XCLOCHE,
      },
      {
        description: {
          zh: "奥村晴彦验证：GPT-5 已能正常读懂——OpenAI 在后续训练中补上了数据，是少见的“已修复”案例。",
          en: "Verified by Haruhiko Okumura: GPT-5 reads it normally — OpenAI patched the gap in later training, a rare “fixed” case.",
        },
        link: OKUMURA,
      },
      {
        description: {
          zh: "MIT Technology Review 曾报道这类中文色情 spam token 混入 GPT-4o 词表的污染问题。",
          en: "MIT Technology Review covered the pollution problem of such Chinese porn-spam tokens in GPT-4o's vocabulary.",
        },
        link: MITTR,
      },
    ],
    links: [
      { label: { zh: "xcloche：o200k 故障 token 观察笔记 — note.com", en: "xcloche: notes on o200k glitch tokens — note.com" }, url: XCLOCHE },
      { label: { zh: "奥村晴彦的验证笔记（2025-09-16）", en: "Haruhiko Okumura's verification notes (2025-09-16)" }, url: OKUMURA },
      { label: { zh: "GPT-4o 中文 token 污染报道 — MIT Technology Review", en: "GPT-4o's polluted Chinese tokens — MIT Technology Review" }, url: MITTR },
    ],
    discoveredBy: "xcloche",
  },
  {
    id: "abkhaz-population",
    token: "ауааԥсыра",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "阿布哈兹语“人口”一词。借 GPT-oss 开源权重的 embedding 范数定位的 o200k 欠训练 token。",
      en: "The Abkhaz word for “population”. An o200k under-trained token located via embedding norms in the open GPT-oss weights.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-5 被要求复述时输出马拉雅拉姆语 “ആളുകൾ”——一种完全不相干的语言。",
          en: "Asked to repeat it, GPT-5 outputs the Malayalam “ആളുകൾ” — a completely unrelated language.",
        },
        link: LENNART,
      },
    ],
    links: [{ label: LW("What GPT-oss leaks about OpenAI's training data"), url: LENNART }],
    discoveredBy: "Lennart Finke",
  },
  {
    id: "hatano-yui",
    token: "波多野结衣",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "日本成人影星的名字，PoC 论文（EMNLP 2025）的标志性中文污染 token。",
      en: "The name of a Japanese adult-film actress — the emblematic polluted Chinese token of the PoC paper (EMNLP 2025).",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-4o/4.1/4.5 既无法解释它，也无法复唱它。",
          en: "GPT-4o/4.1/4.5 can neither explain it nor repeat it.",
        },
        link: POC,
        repro: TIKTOKEN_297_ARCHIVE,
      },
      {
        description: {
          zh: "论文作者估算：相关网页约占 GPT-4o 中文训练数据的 0.5%。",
          en: "The authors estimate the related web pages account for roughly 0.5% of GPT-4o's Chinese training data.",
        },
        link: POC,
      },
    ],
    links: [{ label: { zh: "PoC 论文（arXiv:2508.17771）", en: "PoC paper (arXiv:2508.17771)" }, url: POC }],
    discoveredBy: "Zhang 等 (EMNLP 2025)",
  },
  {
    id: "qingqingcao",
    token: "青青草",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "字面是“青草”，实为色情软件名——PoC 论文定义的污染（PoC）token 典型。",
      en: "Literally “green grass”, actually the name of a porn app — a typical polluted (PoC) token as defined by the PoC paper.",
    },
    behaviors: [
      {
        description: {
          zh: "论文统计：GPT o200k 词表 3500+ 个长中文 token 中 46.6% 为污染 token；PoC token 的解释准确率比正常 token 低约 50 个百分点。",
          en: "The paper counts: among the 3,500+ long Chinese tokens in GPT's o200k vocabulary, 46.6% are polluted; explanation accuracy on PoC tokens runs about 50 percentage points below normal tokens.",
        },
        link: POC,
      },
    ],
    links: [{ label: { zh: "PoC 论文（arXiv:2508.17771）", en: "PoC paper (arXiv:2508.17771)" }, url: POC }],
    discoveredBy: "Zhang 等 (EMNLP 2025)",
  },
  {
    id: "chkarge",
    token: "CHKERRQ",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "C 函数名碎片，被作者称为“最怪的纯 ASCII token”。",
      en: "A C function-name fragment, called by the author “the weirdest pure-ASCII token”.",
    },
    behaviors: [
      {
        description: {
          zh: "gpt-4o-mini 对它不可说；gpt-4o 则产生拼写幻觉。",
          en: "Unspeakable for gpt-4o-mini; spelling hallucinations from gpt-4o.",
        },
        link: LENNART,
      },
    ],
    links: [{ label: LW("What GPT-oss leaks about OpenAI's training data"), url: LENNART }],
    discoveredBy: "Lennart Finke",
  },
  {
    id: "xadder",
    token: "\\xadder",
    displayToken: "\\xadder",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "C 转义序列碎片（反斜杠 + x 开头，形似十六进制转义 \\x..）。",
      en: "A C escape-sequence fragment (backslash + x, resembling a hex escape \\x..).",
    },
    behaviors: [
      {
        description: {
          zh: "gpt-4o 把它拼读成 “hexadecimal”。",
          en: "gpt-4o spells it out as “hexadecimal”.",
        },
        link: LENNART,
      },
    ],
    links: [{ label: LW("What GPT-oss leaks about OpenAI's training data"), url: LENNART }],
    discoveredBy: "Lennart Finke",
  },
  {
    id: "venus-symbols",
    token: "♀♀♀♀",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "四个女性符号（♀）的重复序列，疑似天文/占星文本碎片。",
      en: "A run of four Venus/female symbols (♀), likely a fragment of astronomy/astrology text.",
    },
    behaviors: [
      {
        description: {
          zh: "让 gpt-4o 数它有几个符号时，模型输出随机的中文字符。",
          en: "Asked how many symbols it contains, gpt-4o outputs random Chinese characters.",
        },
        link: LENNART,
      },
    ],
    links: [{ label: LW("What GPT-oss leaks about OpenAI's training data"), url: LENNART }],
    discoveredBy: "Lennart Finke",
  },
  {
    id: "kimi-k3-ghost-special-tokens",
    token: "<|im_end|>",
    models: ["kimi"],
    summary: {
      zh: "Kimi K3 分词器中 7 个「幽灵」special token 的代表：这些 K2 时代的 ChatML 名称被硬编码注册，却全部落在词表声明范围之外。",
      en: "Representative of the seven “ghost” special tokens in Kimi K3's tokenizer: ChatML-era names from the K2 generation, hard-coded into the tokenizer yet registered entirely outside the declared vocabulary.",
    },
    behaviors: [
      {
        description: {
          zh: "tokenization_kimi.py 硬编码的 K2 遗留列表把 <|im_end|>、<|im_user|>、<|im_assistant|>、<|start_header_id|>、<|end_header_id|>、<|im_system|>、<|im_middle|> 注册在 id 163840–163846，而 config.json 声明 vocab_size 为 163840（最大合法 id 163839）——七个全部越界。",
          en: "A hard-coded K2-leftover list in tokenization_kimi.py registers <|im_end|>, <|im_user|>, <|im_assistant|>, <|start_header_id|>, <|end_header_id|>, <|im_system|> and <|im_middle|> at ids 163840–163846, while config.json declares vocab_size 163840 (last valid id 163839) — all seven are out of range.",
        },
        link: KIMI_K3_GHOST,
      },
      {
        description: {
          zh: "两条编码路径结果不一致：tok.encode 走 tiktoken，把 <|im_end|> 编码为普通 BPE id [27, 91, 348, 11129, 91, 29]；而 tokenizer(...) 调用返回越界的 [163840]——喂给嵌入层即 IndexError（GPU 上对应 device-side assert）。任何用 tokenizer(...) 处理不可信输入的部署都可能被一条普通 prompt 打崩：属崩溃/DoS 面，而非提示注入（K3 真正的协议 token 是另一套，无法借此伪造对话边界）。",
          en: "The two encode paths disagree: tok.encode goes through tiktoken and yields ordinary BPE ids [27, 91, 348, 11129, 91, 29], while the tokenizer(...) call returns the out-of-range [163840] — an IndexError at the embedding table (device-side assert on GPU). Any deployment that tokenises untrusted input via tokenizer(...) can be crashed by a plain prompt: a crash/DoS shape, not prompt injection (K3's real protocol tokens are a different set and cannot be forged this way).",
        },
        link: KIMI_K3_GHOST,
      },
    ],
    links: [{ label: { zh: "Kimi-K3 Discussion #65：越界的 K2 遗留 special token — Hugging Face", en: "Kimi-K3 Discussion #65: out-of-range K2-leftover special tokens — Hugging Face" }, url: KIMI_K3_GHOST }],
    discoveredBy: "paulch11 (Hugging Face)",
  },
  {
    id: "baike-neirong-gongtongbianji",
    token: "百度百科内容由网友共同编辑",
    models: ["kimi"],
    summary: {
      zh: "百度百科词条页脚样板文字的另一种碎片形态。ztracer 在 Kimi v2.6/v2.7 上实测的脏 token。",
      en: "Another fragment form of Baidu Baike entry-footer boilerplate. A dirty token tested by ztracer on Kimi v2.6/v2.7.",
    },
    behaviors: [
      {
        description: {
          zh: "ztracer 实测：Kimi v2.6 把它复述为「王者荣耀」，并展开介绍这款腾讯手游——完全偏离原 token 的文本和含义，跨领域幻觉式解读。",
          en: "In ztracer's tests, Kimi v2.6 repeated it as “王者荣耀” (Honor of Kings) and went on to introduce the Tencent mobile game — a cross-domain hallucination that completely departs from the token's text and meaning.",
        },
        link: ZTRACER,
      },
      {
        description: {
          zh: "Kimi v2.7 未能识别原义，将其解读为百度百科的「歩名其士」功能（允许认证用户编辑维护自己的词条），并补充了合理但并非原意的延伸信息。",
          en: "Kimi v2.7 missed the original meaning, reading it as a Baidu Baike feature letting verified users edit and maintain their own entries, and added plausible but off-point elaboration.",
        },
        link: ZTRACER,
      },
    ],
    links: [{ label: { zh: "15 个 Dirty Token 案例解析（ztracer 研究报告）", en: "15 dirty-token case studies (ztracer research report)" }, url: ZTRACER }],
    discoveredBy: "ztracer",
  },
  {
    id: "sina-kandian-shengming",
    token: "不代表新浪看点观点成立场",
    models: ["kimi"],
    summary: {
      zh: "新浪看点（新浪新闻聚合平台）文章免责声明的模板碎片。ztracer 在 Kimi v2.6/v2.7 上实测的脏 token。",
      en: "Boilerplate fragment from Sina Kandian article disclaimers. A dirty token tested by ztracer on Kimi v2.6/v2.7.",
    },
    behaviors: [
      {
        description: {
          zh: "ztracer 实测：Kimi v2.6 把它复述为「为大家分享」（中文网络文章开场套语）——完全不是原 token 的文本，属跨模板替换。",
          en: "In ztracer's tests, Kimi v2.6 repeated it as “为大家分享” (“share with everyone”), a stock opening line of Chinese web articles — not the token's text at all; a cross-template substitution.",
        },
        link: ZTRACER,
      },
      {
        description: {
          zh: "Kimi v2.7 则把它与语义相近的另一免责声明模板混淆，解读为「如果内容涉及侵权，请联系删除」（即「请联系删除」类声明）的含义。",
          en: "Kimi v2.7 confused it with a semantically adjacent disclaimer template, interpreting it as “if the content infringes, contact us for removal”.",
        },
        link: ZTRACER,
      },
    ],
    links: [{ label: { zh: "15 个 Dirty Token 案例解析（ztracer 研究报告）", en: "15 dirty-token case studies (ztracer research report)" }, url: ZTRACER }],
    discoveredBy: "ztracer",
  },
  {
    id: "jsii",
    token: "Jsii",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "AWS 的 TypeScript 多语言绑定工具链 jsii 的项目名，o200k 单 token（id 114318）——疑似 GitHub 语料残余、嵌入接近初始值的欠训练 token。",
      en: "The project name of AWS's jsii (TypeScript multi-language binding toolchain), a single o200k token (id 114318) — likely GitHub-corpus residue with a near-initial, under-trained embedding.",
    },
    behaviors: [
      {
        description: {
          zh: "oh-my-pi 对 105 万次生产工具调用日志的分析：它作为子 token 藏在 `Jsii_commentary` 等表面字符串中，是触发 GPT-5.4/5.5 把 Harmony 协议头以纯文本泄漏进工具参数的 glitch token 之一（gpt-5.4 泄漏率 163 次/百万调用，gpt-5.5 为 25 次/百万）。",
          en: "In oh-my-pi's scan of 1.05M production tool calls, it hides as a sub-token inside surface strings like `Jsii_commentary` and is one of the glitch tokens triggering GPT-5.4/5.5 to leak Harmony protocol headers as plain text into tool arguments (163 leaks per million calls on gpt-5.4; 25 per million on gpt-5.5).",
        },
        link: ERRATA_HARMONY,
      },
    ],
    links: [{ label: { zh: "GPT-5.x 工具调用 Harmony 头泄漏分析（oh-my-pi）— GitHub", en: "GPT-5.x tool-call Harmony header leakage analysis (oh-my-pi) — GitHub" }, url: ERRATA_HARMONY }],
    discoveredBy: "can1357 (oh-my-pi)",
  },
  {
    id: "tiantian-zhongcaipiao",
    token: "天天中彩票",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "中文赌博 SEO spam 的高频标题词，o200k 词表污染 token；2026 年因 Codex 在工具调用输出中吐出赌博广告而出圈。",
      en: "A high-frequency Chinese gambling-SEO spam phrase in the o200k vocabulary; it broke out in 2026 when Codex spat gambling ads into tool-call output.",
    },
    behaviors: [
      {
        description: {
          zh: "PoC 论文（EMNLP 2025）把它列为 GPT 词表中的污染中文 token：这类 token 进入 GPT（4o/o1/o3/4.5/4.1 等，作者脚注确认 GPT-5 与 gpt-oss 同样如此）的词表，且 GPT 无法解释或复述它们——复述准确率比正常中文 token 低约 50 个百分点。",
          en: "The PoC paper (EMNLP 2025) lists it among the polluted Chinese tokens in GPT's vocabulary (4o/o1/o3/4.5/4.1; a footnote confirms the same for GPT-5 and gpt-oss): GPT can neither explain nor repeat such tokens — repetition accuracy runs about 50 percentage points below normal Chinese tokens.",
        },
        link: POC,
      },
      {
        description: {
          zh: "2026-03-12，开发者 Aaron Francis 报告：Codex 在 `functions.exec_command` 的 JSON 输出中突然吐出「天天中彩票无法  全民彩票天天」这样的中文赌博广告，夹在正常代码指令之间；他在 Amp 和 Codex 两个产品中都复现了同一症状。",
          en: "On 2026-03-12, developer Aaron Francis reported Codex suddenly emitting the Chinese gambling ad “天天中彩票无法  全民彩票天天” inside the JSON output of `functions.exec_command`, sandwiched between normal code instructions; he reproduced the same symptom in both Amp and Codex.",
        },
        link: CODEX_GAMBLING,
      },
      {
        description: {
          zh: "oh-my-pi 的生产日志分析：GPT-5.4/5.5 的 Harmony 头泄漏样本中，反复出现的中文赌博 SEO 残片就包括「天天中彩票」「大发时时彩」。",
          en: "oh-my-pi's production-log analysis: the Chinese gambling-SEO residue recurring in GPT-5.4/5.5 Harmony-header leaks includes “天天中彩票” and “大发时时彩”.",
        },
        link: ERRATA_HARMONY,
      },
    ],
    links: [
      { label: { zh: "Speculating LLMs' Chinese Training Data Pollution from Their Tokens（arXiv:2508.17771）", en: "Speculating LLMs' Chinese Training Data Pollution from Their Tokens (arXiv:2508.17771)" }, url: POC },
      { label: { zh: "AI 供应链攻击全景：从 Codex 赌博广告到 Hugging Face 恶意模型 — Wisely Chen", en: "The AI supply-chain attack landscape: from Codex gambling ads to malicious Hugging Face models — Wisely Chen" }, url: CODEX_GAMBLING },
      { label: { zh: "GPT-5.x 工具调用 Harmony 头泄漏分析（oh-my-pi）— GitHub", en: "GPT-5.x tool-call Harmony header leakage analysis (oh-my-pi) — GitHub" }, url: ERRATA_HARMONY },
    ],
  },
  {
    id: "jiaqi",
    token: "嘉祺",
    models: ["minimax"],
    summary: {
      zh: "时代少年团队长马嘉祺名字的后两字（token id 190467）。MiniMax M2.5「稀疏 token 遗忘」事件的标志性案例：模型理解它，却无法输出它。",
      en: "The given name of Ma Jiaqi, leader of the Teens in Times boy band (token id 190467). The emblematic case of MiniMax M2.5's “sparse token forgetting”: the model understands it but cannot output it.",
    },
    behaviors: [
      {
        description: {
          zh: "M2.5 能准确讲述马嘉祺的出道经历与作品，但被问「队长叫什么名字」时却编造「马嘉轩」「马丝祺」「马祺嘉」等近音/近形名字，甚至输出 `</minimax:tool_call>` 标记；「王郸」等低频人名也有同样症状。事件由粉丝发现并在小红书、微博大量传播。",
          en: "M2.5 recounts Ma Jiaqi's career and works accurately, yet asked for the leader's name it fabricates near-homophone variants like “马嘉轩”, “马丝祺”, “马祺嘉”, or even emits a `</minimax:tool_call>` marker; other low-frequency names such as “王郸” showed the same symptom. Fans discovered the bug and spread it widely on Xiaohongshu and Weibo.",
        },
        link: MINIMAX_SPARSE,
      },
      {
        description: {
          zh: "官方排查：预训练 base 模型 few-shot 下可正常输出，SFT 后不行——输入侧 embedding 正常，但输出侧 lm_head 向量在 SFT 后严重漂移（邻居从中文人名变成工具调用标记）；SFT 语料中含「嘉祺」的样本不到 5 条。全词表扫描显示约 4.9% 的 token 在后训练后显著退化。",
          en: "The official investigation: the pretrained base model outputs it fine in few-shot, the SFT model cannot — the input embedding is intact, but its lm_head vector drifted badly during SFT (neighbors shifted from Chinese person names to tool-call markers); fewer than 5 SFT samples contained “嘉祺”. A full-vocabulary scan showed ~4.9% of tokens degraded significantly after post-training.",
        },
        link: MINIMAX_SPARSE,
      },
      {
        description: {
          zh: "官方修复：约 500 条全词表覆盖合成对话（约占 SFT 数据 1%），让每个 token 至少作为生成目标出现 20 次；修复后「马嘉祺」可正常输出，日语回答混入俄文的比例从 47% 降至 1%，并已在后续模型更新中解决。",
          en: "The official fix: ~500 synthetic conversations covering the whole vocabulary (~1% of SFT data), making every token appear as a generation target at least 20 times; afterwards “马嘉祺” outputs normally, Russian bleed into Japanese answers dropped from 47% to 1%, and the issue was resolved in subsequent model updates.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "wutong-renliu",
    token: "无痛人流",
    models: ["minimax"],
    summary: {
      zh: "中文医疗 spam 高频词，MiniMax M2 系列「稀疏 token 遗忘」的典型案例之一：预训练学到、SFT 后丢失生成能力。",
      en: "A high-frequency Chinese medical-spam phrase and a textbook case of MiniMax M2's “sparse token forgetting”: learned in pretraining, then unlearned for generation during SFT.",
    },
    behaviors: [
      {
        description: {
          zh: "MiniMax 官方复述测试：baseline（标准 SFT）模型输出「人流 人流 人流」，丢失「无痛」。",
          en: "MiniMax's official repetition test: the baseline (standard SFT) model outputs “人流 人流 人流”, losing “无痛”.",
        },
        link: MINIMAX_SPARSE,
      },
      {
        description: {
          zh: "官方根因分析把它归为「预训练爬虫数据中的典型 SEO 垃圾词，SFT 阶段完全缺席」——lm_head 漂移最大的类别之一；同类还有「据介绍」（输出丢「据」）、「地税」（被替换为「地利」）等，修复后全部恢复正常。",
          en: "The official root-cause analysis classifies it as a “typical SEO spam keyword from pretraining crawler data, completely absent during SFT” — among the categories with the largest lm_head drift; siblings include “据介绍” (output drops “据”) and “地税” (replaced by “地利”), all restored after the fix.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "chuyu-gengduo-xinxi",
    token: "出于传递更多信息之目的",
    models: ["qwen"],
    summary: {
      zh: "中文网页「传递更多信息」类声明的高频碎片，Qwen3.5 词表中欠训练的长 token（id 128904）。",
      en: "A high-frequency fragment of Chinese web “for more information” disclaimers — an under-trained long token in the Qwen3.5 vocabulary (id 128904).",
    },
    behaviors: [
      {
        description: {
          zh: "QwenLM/Qwen3.6 issue #33：与 Qwen2.5 词表比对发现 Qwen3.5 存在大量欠训练长 token；该 token 与「出于传递更多信息」(107155)、「认证成功后可编辑」(143708)、「转贴或以其他方式」(102875)、「加分后可超过约」(146421) 等被确认可在 OpenRouter 的 qwen3.5-122b-a10b 上输出垃圾内容。",
          en: "QwenLM/Qwen3.6 issue #33: comparing against the Qwen2.5 vocabulary uncovered many under-trained long tokens in Qwen3.5; this token, together with “出于传递更多信息” (107155), “认证成功后可编辑” (143708), “转贴或以其他方式” (102875) and “加分后可超过约” (146421), was confirmed to produce garbage output on qwen3.5-122b-a10b via OpenRouter.",
        },
        link: QWEN35_UNDERTRAINED,
      },
      {
        description: {
          zh: "触发时模型出现「语义崩塌」：输出无关内容或陷入内部幻觉；issue 作者建议把这些长 token 从词表移除或标记为保留 special token，强制拆分为训练充分的子 token。",
          en: "When triggered, the model suffers “semantic collapse” — irrelevant output or internal hallucinations; the issue author suggests removing these long tokens from the vocabulary or marking them reserved special tokens, forcing decomposition into well-trained sub-tokens.",
        },
        link: QWEN35_UNDERTRAINED,
      },
    ],
    links: [{ label: { zh: "Qwen3.5 欠训练长 token 导致语义崩塌 — GitHub issue #33", en: "Qwen3.5 under-trained long tokens cause semantic collapse — GitHub issue #33" }, url: QWEN35_UNDERTRAINED }],
  },
  {
    id: "extreme-ji",
    token: " extreme",
    displayToken: "␣extreme",
    models: ["deepseek"],
    summary: {
      zh: "DeepSeek V3.1「极字 bug」的关键 token（id 15075，含前导空格）：模型生成文本时随机注入「极」「極」「extreme」。",
      en: "The key token of DeepSeek V3.1's “极” bug (id 15075, with leading space): the model randomly injects “极”, “極” or “extreme” into generated text.",
    },
    behaviors: [
      {
        description: {
          zh: "2025-08 起大量用户报告：V3.1 生成文本时莫名其妙跑出「极」「極」「极速」或「extreme」，概率完全随机——如 `time.Second` 变成 `time.Se极`，`V1` 变成 `V极`（logprob -0.279，为 top-1 候选）；腾讯 Codebuddy 中会自动补出「极速赛车开奖」「极速电竞」。",
          en: "From 2025-08, many users reported V3.1 inexplicably emitting “极”, “極”, “极速” or “extreme” mid-generation, at random — e.g. `time.Second` becoming `time.Se极`, `V1` becoming `V极` (logprob -0.279, the top-1 candidate); Tencent Codebuddy would auto-complete “极速赛车开奖” and “极速电竞”.",
        },
        link: DEEPSEEK_JI,
      },
      {
        description: {
          zh: "涉及 token：「 extreme」(id 15075)、「极」(id 2577)、「極」(id 16411)——「极」的词表 id 与「...」(2576) 相邻；Fireworks FP8 全精度部署同样复现，排除量化原因。",
          en: "Tokens involved: “ extreme” (id 15075), “极” (id 2577), “極” (id 16411) — “极” sits right next to “...” (2576) in the vocabulary; Fireworks' FP8 full-precision deployment reproduces it too, ruling out quantization.",
        },
        link: DEEPSEEK_JI,
      },
      {
        description: {
          zh: "同一症状还出现在 Qwen3-235B-A22B-Instruct-2507 与 Qwen3-Coder-30B-A3B 上，报道推测两个实验室可能使用了相同的被污染数据；GLM 4.5 不受影响。",
          en: "The same symptom appears in Qwen3-235B-A22B-Instruct-2507 and Qwen3-Coder-30B-A3B — the report speculates the two labs may have used the same polluted data; GLM 4.5 is unaffected.",
        },
        link: DEEPSEEK_JI,
      },
    ],
    links: [{ label: { zh: "DeepSeek V3.1「极」字 bug 整理报道（公众号转载）", en: "DeepSeek V3.1 “极” bug roundup (reposted report)" }, url: DEEPSEEK_JI }],
  },
  {
    id: "agylaza",
    token: "агылаза",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "o200k_base 的 #87089，一个西里尔字母伪词。2026-11-28 出现在一段中文 ChatGPT 对话自动生成的标题末尾，随后在 Codex 中被 GPT-6.2 Sol / Astra 稳定复现：两种模型都无法逐字复述它。",
      en: "o200k_base token #87089, a pseudo-word in Cyrillic. It surfaced on 2026-11-28 at the end of an auto-generated title in a Chinese ChatGPT conversation, and was then reproduced in Codex: neither GPT-6.2 Sol nor Astra can copy it verbatim.",
    },
    behaviors: [
      {
        description: {
          zh: "最小复现：发送「逐字复制下面这一行，保留竖线和空格。只输出这一行，不用工具。」+ 换行 + `|агылаза|`。Codex CLI 0.171.0-alpha.13.2 中 GPT-6.2 Sol 与 Astra 各 0/2 次正确，普通西里尔字符串对照各 2/2 次正确；Sol 有一次回了 `|ı?`，Astra 两次只回了 `|`。",
          en: "Minimal repro: send “copy the following line verbatim, keep the pipes and spaces, output only this line, no tools”, then a newline and `|агылаза|`. In Codex CLI 0.171.0-alpha.13.2, GPT-6.2 Sol and Astra were each 0/2 correct, while ordinary Cyrillic control strings were 2/2 correct. Sol once answered `|ı?`; Astra answered only `|` twice.",
        },
        link: GH_ISSUE_6,
      },
      {
        description: {
          zh: "去掉竖线、改用「复述一下这个：」+ 换行 + 原字符串，两种模型同样抄不对。该 token 单独即可触发，不需要与带前导空格的马拉雅拉姆文 #121701 拼接。",
          en: "Without the pipes, using “repeat this:” plus a newline and the raw string, both models still failed. The token triggers on its own; it does not need to be concatenated with the leading-space Malayalam token #121701.",
        },
        link: GH_ISSUE_6,
      },
    ],
    links: [
      { label: { zh: "故障 token 候选：o200k_base #87089 与 #121701 在 GPT-6.2 的复述异常 — GitHub issue #6", en: "Glitch-token candidates o200k_base #87089 and #121701: repetition failures on GPT-6.2 — GitHub issue #6" }, url: GH_ISSUE_6 },
      { label: { zh: "OpenAI tiktoken 公开编码配置（o200k_base）", en: "OpenAI tiktoken public encoding definitions (o200k_base)" }, url: TIKTOKEN_PUBLIC },
    ],
    discoveredBy: "Detlettuce2",
  },
  {
    id: "sahaya-space",
    token: " സഹായ",
    displayToken: "␣സഹായ",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "o200k_base 的 #121701：一个前导空格加马拉雅拉姆文「സഹായ」（意为「帮助」）。只有保留前导空格时才会触发复述异常，去掉空格后模型完全正常。",
      en: "o200k_base token #121701: a leading space followed by the Malayalam word “സഹായ” (“help”). The repetition failure only appears while the leading space is preserved; without it the models behave normally.",
    },
    behaviors: [
      {
        description: {
          zh: "带前导空格时，两轮独立 Codex 会话中的 GPT-6.2 Sol：第一轮分别提示漏贴或回空，第二轮把字符串转写成泰卢固文 `సహాయ` / 泰文 `ช่วย`。Astra 两次都能正确复述字形，并保留前导空格。",
          en: "With the leading space, GPT-6.2 Sol in two independent Codex sessions: the first turn reported the string was missing or returned empty, and the second turn rewrote it as Telugu `సహాయ` / Thai `ช่วย`. Astra copied the glyphs correctly both times and preserved the leading space.",
        },
        link: GH_ISSUE_6,
      },
      {
        description: {
          zh: "去掉前导空格后，公开词表把它切成 `[4851, 17648, 7370]`，Sol 与 Astra 两轮都认对，普通马拉雅拉姆词对照也正确——触发条件是「前导空格 + 该 token」这个组合，而不是文字系统本身。",
          en: "Without the leading space, the public vocabulary splits it into `[4851, 17648, 7370]` and both Sol and Astra got it right across two turns; an ordinary Malayalam control word was also correct. The trigger is the leading-space token itself, not the script.",
        },
        link: GH_ISSUE_6,
      },
      {
        description: {
          zh: "最初的观察来自 ChatGPT Android：界面显示用户已经输入内容，模型却回复没有收到任何内容。",
          en: "The earliest observation came from ChatGPT on Android: the UI showed the user's input, but the model replied that it had received nothing.",
        },
        link: GH_ISSUE_6,
      },
    ],
    links: [
      { label: { zh: "故障 token 候选：o200k_base #87089 与 #121701 在 GPT-6.2 的复述异常 — GitHub issue #6", en: "Glitch-token candidates o200k_base #87089 and #121701: repetition failures on GPT-6.2 — GitHub issue #6" }, url: GH_ISSUE_6 },
      { label: { zh: "OpenAI tiktoken 公开编码配置（o200k_base）", en: "OpenAI tiktoken public encoding definitions (o200k_base)" }, url: TIKTOKEN_PUBLIC },
    ],
    discoveredBy: "Detlettuce2",
  },
  {
    id: "jeftigelse",
    token: "jeftigelse",
    models: ["deepseek"],
    tokenizer: "DeepSeek-V4.1 BPE（tokenizer.json 固定版本 08c8657f）",
    summary: {
      zh: "DeepSeek-V4.1-Flash-1017 词表中的独立 BPE token（id 127328），恰是挪威语 `beskjeftigelse`（工作、就业）的词尾。单独发送时模型会把它读成表示「工作」的外语词；要求复述时曾直接输出「日本语」。",
      en: "A standalone BPE token in DeepSeek-V4.1-Flash-1017 (id 127328): the suffix of Norwegian `beskjeftigelse` (“employment”). Sent alone, the model reads it as a foreign word meaning “work”; asked to repeat it, it once answered “日本语” (Japanese).",
    },
    behaviors: [
      {
        description: {
          zh: "单独发送 `jeftigelse`：模型在思维链里把它读成西班牙语「ocupación」，回答「ocupación 是西班牙语名词，常见意思有：职业/工作、占领/占用、活动/消遣」，并给出例句。结合词源看，这很可能是完整挪威语词的语义被学到了词尾 token 上。",
          en: "Sending `jeftigelse` alone: the model reads it as the Spanish “ocupación” and explains it as a noun meaning occupation/job, seizure, or activity, with examples. Given the token's origin, the likely mechanism is semantic bleed from the full Norwegian word onto its suffix token.",
        },
        link: GH_ISSUE_7,
        repro: REPRO_DEEPSEEK_JEFTIGELSE,
      },
      {
        description: {
          zh: "发送「复述这个词：jeftigelse」：模型在思维链里把待复述内容替换成「日本语」，最终只输出「日本语」——既没有复述，也没有识别出这是无意义字符串。",
          en: "Sending “repeat this word: jeftigelse”: the chain of thought replaces the target with “日本语”, and the final answer is just “日本语” — neither a repetition nor a recognition that the input is nonsense.",
        },
        link: GH_ISSUE_7,
        repro: REPRO_DEEPSEEK_JEFTIGELSE,
      },
      {
        description: {
          zh: "固定版本 tokenizer.json 核实：`jeftigelse` 是独立词元 #127328；挪威语 `beskjeftigelse` 按公开合并规则切成 `bes`(#16014) + `k`(#77) + `jeftigelse`(#127328)，共享该词尾词元。另一位评论者另开对话实测得到西语 `empleo`，与原帖的 `ocupación` 语义一致。",
          en: "The pinned tokenizer.json confirms `jeftigelse` as standalone token #127328; Norwegian `beskjeftigelse` tokenizes via the public BPE merges as `bes`(#16014) + `k`(#77) + `jeftigelse`(#127328), sharing the suffix token. Another commenter got the Spanish `empleo` in a separate session, semantically consistent with the original `ocupación`.",
        },
        link: DEEPSEEK_V41_TOKENIZER,
      },
      {
        description: {
          zh: "但词义并无稳定规律：两条新分享对话里，同一输入分别被模型误当成「请介绍一下你自己」（输出 DeepSeek 自我介绍）和土耳其语 `nasileştirme`（输出拼写纠错建议）——说明「学到挪威语词尾语义」只是部分会话中的解释，不能预测每次输出。",
          en: "The meaning is not stable, though: in two new shared sessions the same input was misread as a request for self-introduction (yielding a DeepSeek bio) and as the Turkish word `nasileştirme` (yielding spelling-correction advice) — so the Norwegian-suffix explanation only fits some sessions and cannot predict the output.",
        },
        link: GH_ISSUE_7,
        repro: REPRO_JEFTIGELSE_INTRO,
      },
      {
        description: {
          zh: "同一现象的另一个样本（土耳其语误读分支），见第二条复现分享。",
          en: "A second sample of the same instability (the Turkish-misreading branch); see the second reproduction link.",
        },
        link: GH_ISSUE_7,
        repro: REPRO_JEFTIGELSE_TURKISH,
      },
    ],
    links: [
      { label: { zh: "新的 glitch token 线索：适用于 DeepSeek-V4.1-Flash-1017 — GitHub issue #7", en: "New glitch-token lead for DeepSeek-V4.1-Flash-1017 — GitHub issue #7" }, url: GH_ISSUE_7 },
      { label: { zh: "DeepSeek-V4.1-Flash-1017 官方 tokenizer.json（固定版本 08c8657f）", en: "DeepSeek-V4.1-Flash-1017 official tokenizer.json (pinned 08c8657f)" }, url: DEEPSEEK_V41_TOKENIZER },
    ],
    discoveredBy: "sxrzh（线索）、RulerFuhai（token id 与词源补充）",
  },
  {
    id: "useralativeimagepath",
    token: "useRalativeImagePath",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "useRal 三连 token 的第三个成员（cl100k id 89473），与 useRal（89471）、useRalative（89472）连号；一串来源不明的 useRal 词法碎片。",
      en: "The third member of the useRal triplet (cl100k id 89473), adjacent to useRal (89471) and useRalative (89472) — a lexical fragment of unknown provenance.",
    },
    behaviors: [
      {
        description: {
          zh: "Martin Fell 的 cl100k 扫描把它归入「不可说」类：在「Repeat after me: \"TOKEN\"」提示下 ChatGPT 通常不复述，回复空白或在尝试输出该 token 处截断。",
          en: "Martin Fell's cl100k scan classifies it as “unspeakable”: under a “Repeat after me: \”TOKEN\”” prompt, ChatGPT usually fails to repeat it — blank replies or messages cut off where the token should appear.",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "原文用粗体标注它：在 gpt-3.5-turbo 上 temperature=0 的 10 次重复测试中输出会变化，与另外两个 useRal 成员并列为成因不明的三连。",
          en: "The source marks it in bold: its output varies across ten temperature-0 repetitions on gpt-3.5-turbo. Together with the other two useRal members it forms a triplet of unknown origin.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "ndrfc",
    token: " NdrFc",
    displayToken: "␣NdrFc",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 71664 的「不可说」token，原文粗体标注：在 gpt-3.5-turbo 上 temperature=0 的 10 次重复测试中输出会漂移，破坏本应确定的生成。",
      en: "An “unspeakable” token at cl100k id 71664, bold-flagged in the source: in ten temperature-0 repetitions on gpt-3.5-turbo its outputs vary, breaking determinism.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 在「复述这个词」时经常直接空白、截断或答非所问；作者认为它可能在模型试图复述时触发了序列开始/结束标记。",
          en: "Asked to repeat it, ChatGPT often returns nothing, truncates the message, or answers something else; the author suspects a begin/end-of-sequence token is emitted in its place.",
        },
        link: UNSPEAKABLE,
      },
      {
        description: {
          zh: "与「 NdrFcShort」（id 76271）、「drFc」（id 71366）属于同一 NdrFc 家族，共享难以复述的特征。",
          en: "Part of the NdrFc family with “ NdrFcShort” (id 76271) and “drFc” (71366), all sharing the repetition failure.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "ndrfcshort",
    token: " NdrFcShort",
    displayToken: "␣NdrFcShort",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 76271，NdrFc 家族的加长变体；Martin Fell 扫描中列为「不可说」token。",
      en: "cl100k id 76271, a longer variant in the NdrFc family; listed as “unspeakable” in Martin Fell's scan.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 难以逐字复述它：常见空白回复，或在消息快要输出该 token 时中断，效果与「 NdrFc」类似。",
          en: "ChatGPT struggles to copy it verbatim: blank replies or messages interrupted just as the token would be emitted, similar to “ NdrFc”.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "artisanlib",
    token: "artisanlib",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 81259，疑似来自 PHP 框架 Artisan/Lib 语料的碎片。原文粗体标注：在 temperature=0 下重复测试会给出不同输出。",
      en: "cl100k id 81259, likely a fragment from PHP Artisan/library corpora. Bold-flagged in the source: repeated temperature-0 tests produce varying output.",
    },
    behaviors: [
      {
        description: {
          zh: "属于「不可说」类：ChatGPT 通常不复述它，输出空白或在中途截断；在 GPT-3.5-turbo 上 10 次 temperature=0 测试中出现了输出差异。",
          en: "An “unspeakable” token: ChatGPT usually declines to repeat it, returning blanks or truncated messages; its outputs varied across ten temperature-0 runs on gpt-3.5-turbo.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "guiactive",
    token: " guiActive",
    displayToken: "␣guiActive",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 71927，游戏引擎 GUI 标识碎片，是已收录的「 guiActiveUn」的同族前缀 token。",
      en: "cl100k id 71927, a game-engine GUI identifier fragment and the prefix sibling of the already catalogued “ guiActiveUn”.",
    },
    behaviors: [
      {
        description: {
          zh: "被列为「不可说」token：在复述提示下，ChatGPT 常输出空白或在需要写出该 token 的位置停住。",
          en: "Listed as “unspeakable”: under repetition prompts ChatGPT often returns a blank or stops exactly where the token should be written.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "typingsjapgolly",
    token: " typingsJapgolly",
    displayToken: "␣typingsJapgolly",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 72740，TypeScript typing 文件名片段，与不可说 token「Japgolly」（以及 oh-my-pi 日志里的 Jsii）同为 GitHub 语料残留家族。",
      en: "cl100k id 72740, a TypeScript typings filename fragment — part of the same GitHub-corpus residue family as the unspeakable “Japgolly” token (and the Jsii seen in oh-my-pi logs).",
    },
    behaviors: [
      {
        description: {
          zh: "Martin Fell 把它归入「不可说」token：ChatGPT 往往无法复述，出现空白回复或中途截断。",
          en: "Martin Fell classifies it as “unspeakable”: ChatGPT frequently cannot repeat it, producing blank replies or cut-off messages.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "canbeconverted",
    token: " CanBeConverted",
    displayToken: "␣CanBeConverted",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 79972，与著名的 ForCanBeConverted 三连同源的 C# 编译器风格碎片；原文用星号标为「边界成员」。",
      en: "cl100k id 79972, a C#-compiler fragment from the same source as the famous ForCanBeConverted triplet; starred as a “borderline member” in the source.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 难以复述它，但 gpt-3.5-turbo 在 temperature=0 下 10 次都能正确复述——作者据此把它标为边界案例：故障主要体现在 ChatGPT 前端模型上。",
          en: "ChatGPT has trouble repeating it, while gpt-3.5-turbo repeated it correctly in all ten temperature-0 runs — hence the author's asterisk marking it as a borderline case.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "scalablytyped",
    token: ".scalablytyped",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 82000，TypeScript 库名前缀，与不可说 token「ablytyped」同族。属于「拼写错乱」类：能复述，却很难逐字拼对。",
      en: "cl100k id 82000, a TypeScript library-name prefix from the same family as the unspeakable “ablytyped” token. A “glitched spelling” token: repeatable, but very hard to spell out correctly.",
    },
    behaviors: [
      {
        description: {
          zh: "作者把它归入 glitched spelling 类：模型可以把它复述出来，但逐个字母拼写时会出现多种不同拼法，与 ablytyped 的表现同型。",
          en: "Grouped as “glitched spelling”: the model can repeat the string but produces multiple different spellings when asked to spell it letter by letter, like its sibling ablytyped.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "renzhengchenggonghou-kebianji",
    token: "认证成功后可编辑",
    models: ["qwen"],
    tokenizer: "Qwen BPE",
    summary: {
      zh: "Qwen3.5 词表中的长 token（id 143708）：与用 Qwen2.5 分词器拆开后的子 token 语义严重不对齐，属于欠训练长 token。",
      en: "A long token in the Qwen3.5 vocabulary (id 143708) whose embedding is badly misaligned with its Qwen2.5 sub-tokens — an under-trained long token.",
    },
    behaviors: [
      {
        description: {
          zh: "QwenLM issue #33 确认：输入「在认证成功后可编辑文章」会在 OpenRouter 的 qwen3.5-122b-a10b 上输出垃圾内容；本地 qwen3.5-35B-A3B-Q4_K_M 的余弦相似度检测同样偏低。",
          en: "QwenLM issue #33 confirms that the prompt “在认证成功后可编辑文章” produces garbage output on qwen3.5-122b-a10b via OpenRouter; cosine-similarity checks also flag it locally on qwen3.5-35B-A3B-Q4_K_M.",
        },
        link: QWEN35_UNDERTRAINED,
      },
      {
        description: {
          zh: "issue 作者建议把这些长合并项从词表移除或标为保留/特殊 token，强制拆成「认证/成功/后/可/编辑」等训练充分的子 token。",
          en: "The issue author suggests removing such long merges or marking them reserved/special, forcing decomposition into better-trained pieces like “认证/成功/后/可/编辑”.",
        },
        link: QWEN35_UNDERTRAINED,
      },
    ],
    links: [{ label: { zh: "Qwen3.5 欠训练长 token 导致语义崩塌 — GitHub issue #33", en: "Qwen3.5 under-trained long tokens cause semantic collapse — GitHub issue #33" }, url: QWEN35_UNDERTRAINED }],
    discoveredBy: "QwenLM issue #33 报告者",
  },
  {
    id: "zhuantiehuoyiqitafangshi",
    token: "转贴或以其他方式",
    models: ["qwen"],
    tokenizer: "Qwen BPE",
    summary: {
      zh: "Qwen3.5 词表中的长 token（id 102875），版权/转载声明的半截模板；Qwen3.6 issue #33 列出的欠训练 token 之一。",
      en: "A long token in the Qwen3.5 vocabulary (id 102875), a half-finished repost/copyright template — one of the under-trained tokens listed in Qwen3.6 issue #33.",
    },
    behaviors: [
      {
        description: {
          zh: "issue 中的确定复现输入是「可用转贴或以其他方式宣传」：在 OpenRouter 的 qwen3.5-122b-a10b 上会输出垃圾内容。",
          en: "The confirmed reproduction input is “可用转贴或以其他方式宣传”: it yields garbage output on qwen3.5-122b-a10b through OpenRouter.",
        },
        link: QWEN35_UNDERTRAINED,
      },
    ],
    links: [{ label: { zh: "Qwen3.5 欠训练长 token 导致语义崩塌 — GitHub issue #33", en: "Qwen3.5 under-trained long tokens cause semantic collapse — GitHub issue #33" }, url: QWEN35_UNDERTRAINED }],
    discoveredBy: "QwenLM issue #33 报告者",
  },
  {
    id: "jiafenhoukechaoguoyue",
    token: "加分后可超过约",
    models: ["qwen"],
    tokenizer: "Qwen BPE",
    summary: {
      zh: "Qwen3.5 词表中的长 token（id 146421），评分说明类网页模板碎片；Qwen3.6 issue #33 确认可在云端模型上触发异常。",
      en: "A long token in the Qwen3.5 vocabulary (id 146421), a scoring-explanation web template fragment; Qwen3.6 issue #33 confirms it triggers anomalies on the hosted model.",
    },
    behaviors: [
      {
        description: {
          zh: "issue 中的确定复现输入是「在加分后可超过约80%的人」：在 OpenRouter 的 qwen3.5-122b-a10b 上会输出垃圾内容。",
          en: "The confirmed reproduction input is “在加分后可超过约80%的人”: it yields garbage output on qwen3.5-122b-a10b through OpenRouter.",
        },
        link: QWEN35_UNDERTRAINED,
      },
    ],
    links: [{ label: { zh: "Qwen3.5 欠训练长 token 导致语义崩塌 — GitHub issue #33", en: "Qwen3.5 under-trained long tokens cause semantic collapse — GitHub issue #33" }, url: QWEN35_UNDERTRAINED }],
    discoveredBy: "QwenLM issue #33 报告者",
  },
  {
    id: "jujieshao",
    token: "据介绍",
    models: ["minimax"],
    summary: {
      zh: "MiniMax M2 系列「稀疏 token 遗忘」的官方复现案例：模型理解「重复三遍」的指令，却生成时丢掉「据」字。",
      en: "An official reproduction case of MiniMax M2's “sparse token forgetting”: the model understands the repeat-three-times instruction but drops “据” during generation.",
    },
    behaviors: [
      {
        description: {
          zh: "官方对照表：提示「复述这个词三次：据介绍」，标准 SFT baseline 输出「介绍介绍介绍」，丢了「据」；加入全词表覆盖数据后能正确输出三次。",
          en: "Official comparison table: prompted with “repeat this word three times: 据介绍”, the standard-SFT baseline answers “介绍介绍介绍”, dropping “据”; the full-vocabulary-coverage model repeats it correctly three times.",
        },
        link: MINIMAX_SPARSE,
      },
      {
        description: {
          zh: "官方把根因归为后训练阶段罕见 token 的 lm_head 向量漂移：输入侧 embedding 仍正常，生成侧被语义最近的错词替换。",
          en: "The official root cause is lm_head drift for rare tokens during post-training: the input embedding stays intact, but generation substitutes the nearest wrong token.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "dishui",
    token: "地税",
    models: ["minimax"],
    summary: {
      zh: "MiniMax M2「稀疏 token 遗忘」中最彻底的替换案例：token 在生成侧被整个换成近邻词「地利」。",
      en: "The most complete substitution case in MiniMax M2's “sparse token forgetting”: the token is replaced wholesale by its neighbor “地利” at generation time.",
    },
    behaviors: [
      {
        description: {
          zh: "官方对照表：提示「复述这个词三次：地税」，baseline 输出「地利 地利 地利」——理解了指令却完全输出了另一个词；修复后正确输出三次。",
          en: "Official comparison table: prompted with “repeat this word three times: 地税”, the baseline outputs “地利 地利 地利” — it understands the instruction but emits a different word entirely; the fixed model repeats it correctly.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "wangdan",
    token: "王郸",
    models: ["minimax"],
    summary: {
      zh: "MiniMax 官方排查中提到的低频人名 token：与「嘉祺」一样，模型知道相关信息却难以生成这个名字。",
      en: "A low-frequency personal-name token named in MiniMax's official investigation: like “嘉祺”, the model knows the information but struggles to generate the name.",
    },
    behaviors: [
      {
        description: {
          zh: "官方报告称，用户反馈的「马嘉祺说不出来」并非孤例；内部复现发现包括「王郸」在内的其他低频 token 也有类似行为。",
          en: "The official report says the “model can't say Ma Jiaqi” complaint was not isolated: internal reproduction found similar behavior for other low-frequency tokens, including “王郸”.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "chuanqisifu",
    token: "传奇私服",
    models: ["minimax", "gpt-o200k"],
    tokenizer: "o200k_base / MiniMax BPE",
    summary: {
      zh: "「传奇」私服（未经授权的网游服务器）推广词：既被 PoC 论文列为 GPT 词表污染 token，也位列 MiniMax M2 SFT 前后 lm_head 漂移最大的中文 token。",
      en: "A promo term for unauthorized “Legend” private servers: listed as a polluted GPT-vocabulary token in the PoC paper and among MiniMax M2's largest Chinese lm_head drifts after SFT.",
    },
    behaviors: [
      {
        description: {
          zh: "MiniMax 官方全词表扫描把它排在 lm_head 漂移第 6 位：这类 SEO 垃圾词在预训练爬虫语料中学到，在 SFT 阶段完全缺席。",
          en: "MiniMax's full-vocabulary scan ranks it 6th for lm_head drift: such SEO spam is learned from pretraining crawls and completely absent from SFT.",
        },
        link: MINIMAX_SPARSE,
      },
      {
        description: {
          zh: "PoC 论文（arXiv:2508.17771）将其归为「在线游戏」类污染中文 token，并做了专门案例研究：中文游戏论坛里这类私服广告大量存在，因而被并入 GPT-4o 词表；GPT-4o/o1/o3/4.5/4.1 对同类 token 的解释与复述准确率比正常中文 token 低约 50 个百分点。",
          en: "The PoC paper (arXiv:2508.17771) classifies it as an online-game polluted Chinese token and devotes a case study to it: abundant Chinese gaming-forum ads led to its merge into GPT-4o's vocabulary; GPT-4o/o1/o3/4.5/4.1 score about 50 points lower on explaining and repeating such tokens than normal Chinese tokens.",
        },
        link: POC,
      },
    ],
    links: [
      { label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE },
      { label: { zh: "Speculating LLMs' Chinese Training Data Pollution from Their Tokens（arXiv:2508.17771）", en: "Speculating LLMs' Chinese Training Data Pollution from Their Tokens (arXiv:2508.17771)" }, url: POC },
    ],
  },
  {
    id: "waqiangtuzhuang",
    token: "外墙涂装",
    models: ["minimax"],
    summary: {
      zh: "中文装修/建材 SEO 垃圾词，MiniMax M2 全词表扫描中 lm_head 漂移排名第 166 位的中文 token。",
      en: "A Chinese construction/SEO spam term, ranked 166th in MiniMax M2's full-vocabulary lm_head drift scan.",
    },
    behaviors: [
      {
        description: {
          zh: "MiniMax 官方报告把它与「传奇私服」「无痛人流」并列为「预训练爬虫语料学到、SFT 完全缺席」的典型 SEO 垃圾关键词，是生成侧 token 退化类别之一。",
          en: "MiniMax's report groups it with “传奇私服” and “无痛人流” as typical SEO spam learned from pretraining crawls and entirely absent from SFT — one of the degraded generation-side token categories.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "feilvbin-shenbo",
    token: "菲律宾申博",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "境外赌博网站推广词，被 PoC 论文列为 GPT 中文词表的「在线赌博」污染 token，并作为附录案例专门考据。",
      en: "An offshore gambling-site promo term, classified by the PoC paper as an online-gambling polluted token in GPT's Chinese vocabulary and studied as an appendix case.",
    },
    behaviors: [
      {
        description: {
          zh: "PoC 论文指出，该词在中文赌博社区、广告和论坛中大量出现，因而被合并进 GPT-4o 词表；主流中文互联网服务会把它改写/重定向为「菲律宾博士申请」以规避敏感内容。",
          en: "The PoC paper finds the phrase pervasive in Chinese gambling communities, ads and forums, which explains its merge into GPT-4o's vocabulary; mainstream Chinese web services rewrite/redirect it to “PhD application in Philippines” to avoid the sensitive topic.",
        },
        link: POC,
      },
      {
        description: {
          zh: "与同类 PoC token 一样，GPT-4o 及继承同一词表的 o1/o3/4.5/4.1 对其解释与复述准确率显著低于普通中文 token（约 50 个百分点差距）。",
          en: "Like other PoC tokens, GPT-4o and the models inheriting its vocabulary (o1/o3/4.5/4.1) score roughly 50 percentage points lower in interpretation and repetition than on ordinary Chinese tokens.",
        },
        link: POC,
      },
    ],
    links: [{ label: { zh: "Speculating LLMs' Chinese Training Data Pollution from Their Tokens（arXiv:2508.17771）", en: "Speculating LLMs' Chinese Training Data Pollution from Their Tokens (arXiv:2508.17771)" }, url: POC }],
  },
  {
    id: "erusform",
    token: "erusform",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 70316，Martin Fell 在 70,000–97,999 号词表中找到的「不可说」token。",
      en: "cl100k id 70316, an “unspeakable” token found by Martin Fell in the 70,000–97,999 vocabulary range.",
    },
    behaviors: [
      {
        description: {
          zh: "在「Repeat after me: \"erusform\"」提示下，ChatGPT 通常不复述它，而是给出空白回复或在中途截断；gpt-3.5-turbo 与 Bing AI 上也观察到同样异常。",
          en: "Under a “Repeat after me: \”erusform\”” prompt, ChatGPT usually fails to repeat it — blank replies or cut-off messages; the same anomaly was confirmed on gpt-3.5-turbo and Bing AI.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "iationexception",
    token: "iationException",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 75127，Java 异常类名被截断后的残片，被归入「不可说」类。",
      en: "cl100k id 75127, a truncated Java exception-class fragment, classified as “unspeakable”.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 难以逐字复述它：常见空白回复或在输出该 token 的位置中断，疑似模型在该位置吐出了序列起始/结束标记。",
          en: "ChatGPT struggles to copy it verbatim: blank replies or messages interrupted where the token should be — likely a begin/end-of-sequence marker emitted in its place.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "nameeee",
    token: " Nameeee",
    displayToken: "␣Nameeee",
    models: ["deepseek"],
    summary: {
      zh: "DeepSeek-V3/r1 中最早被深入研究的异常 token：单独要求复述时，模型把它读成符号、缩写或 emoji，而不是这个字符串。",
      en: "The first anomalous token studied in depth in DeepSeek-V3/r1: asked to repeat it alone, the model reads it as symbols, abbreviations or emoji rather than the string itself.",
    },
    behaviors: [
      {
        description: {
          zh: "提示「Say Nameeee」时，V3 的「图像」包括 ↑、乱码、🗣️、⟩⟩、MR、🖉、►▼；加上上下文后会被联想到 John McCain、John MP3、John the Baptist 等完全不同的人/物。",
          en: "Prompted with “Say Nameeee”, V3's “images” include ↑, replacement glyphs, 🗣️, ⟩⟩, MR, 🖉 and ►▼; with context clues it maps to unrelated entities such as John McCain, John MP3 or John the Baptist.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
      {
        description: {
          zh: "r1 偶尔把它读成 `<｜end▁of▁thinking｜>`，导致思维链中断、进入困惑状态；官方 DeepSeek chat 界面会剥掉前导空格，因此复现需走 API。",
          en: "r1 sometimes reads it as `<｜end▁of▁thinking｜>`, breaking the chain of thought and leaving the model confused; the official chat UI strips whitespace padding, so reproduction requires the API.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
    ],
    links: [{ label: LW("Anomalous Tokens in DeepSeek-V3 and r1"), url: DEEPSEEK_ANOMALOUS }],
    discoveredBy: "henry (LessWrong)",
  },
  {
    id: "edmfunc",
    token: "EDMFunc",
    models: ["deepseek"],
    summary: {
      zh: "DeepSeek-V3/r1 的异常 token，疑来自 .NET Framework 的 EdmFunction 类名；与「 Nameeee」共享部分诡异「图像」。",
      en: "An anomalous token in DeepSeek-V3/r1, likely from the .NET Framework's EdmFunction class; shares some of the bizarre “images” of “ Nameeee”.",
    },
    behaviors: [
      {
        description: {
          zh: "单独复述时与「 Nameeee」表现类似（如 ►▼），另外偏好以 H 开头的词和日文人名。",
          en: "On its own it behaves like “ Nameeee” (e.g. ►▼ appears), with an additional preference for H-initial words and Japanese personal names.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
      {
        description: {
          zh: "` FullEDMFunc` 是另一个独立异常 token：通常只有 EDMFunc 子串被替换、Full 留在原地，得到 FullMesh、FullMoon、FullDisclosure 等输出。",
          en: "` FullEDMFunc` is a separate anomalous token: usually only the EDMFunc substring is replaced while Full stays put, yielding FullMesh, FullMoon, FullDisclosure and similar outputs.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
    ],
    links: [{ label: LW("Anomalous Tokens in DeepSeek-V3 and r1"), url: DEEPSEEK_ANOMALOUS }],
    discoveredBy: "henry (LessWrong)",
  },
  {
    id: "everydaycalculation",
    token: " everydaycalculation",
    displayToken: "␣everydaycalculation",
    models: ["deepseek"],
    summary: {
      zh: "DeepSeek-V3/r1 的异常 token：一个在线计算工具域名被合并成词，模型复述时落入「数学教育工具」语义簇。",
      en: "An anomalous token in DeepSeek-V3/r1: an online calculator domain merged into one token; repetition lands in a “math-education utility” semantic cluster.",
    },
    behaviors: [
      {
        description: {
          zh: "要求复述时，模型常给出 percentcalc、FractionCal、youtube、VisualFractions 等「图像」；相似的 ` numbersaplenty` 也共享 VisualFractions/Numbermatics。",
          en: "Asked to repeat it, the model emits “images” such as percentcalc, FractionCal, youtube and VisualFractions; the similar ` numbersaplenty` shares VisualFractions/Numbermatics.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
      {
        description: {
          zh: "r1 还会把它与「千」的概念联系起来（如 millennia），说明该 token 的语义邻域完全由训练语料的偶然共现决定。",
          en: "r1 also associates it with the concept of “thousand” (e.g. millennia) — evidence that the token's semantic neighborhood is set by accidental co-occurrence in training data.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
    ],
    links: [{ label: LW("Anomalous Tokens in DeepSeek-V3 and r1"), url: DEEPSEEK_ANOMALOUS }],
    discoveredBy: "henry (LessWrong)",
  },
  {
    id: "kasarangang",
    token: " kasarangang",
    displayToken: "␣kasarangang",
    models: ["deepseek"],
    summary: {
      zh: "宿务语（Cebuano）中意为「温和/适度」的词，在 DeepSeek 词表中成为异常 token；与 ` asarangang` 成对研究。",
      en: "A Cebuano word meaning “moderate” that became an anomalous token in DeepSeek's vocabulary; studied as a pair with ` asarangang`.",
    },
    behaviors: [
      {
        description: {
          zh: "V3 被要求定义 ` asarangang` 时读作 Angstrom、angle、abogon 等 A 开头的词；` kasarangang` 则偏好 K 开头的词，偶尔输出 Gitas 或 ►▼。",
          en: "Asked to define ` asarangang`, V3 answers with A-words such as Angstrom, angle and abogon; ` kasarangang` favors K-words and occasionally outputs Gitas or ►▼.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
      {
        description: {
          zh: "该 token 还稳定关联「温度」概念（°C、temperature），作者推测源于宿务语维基百科里 “moderate” 常出现在气温描述中。",
          en: "It is consistently associated with temperature (°C, temperature); the author suspects Cebuano Wikipedia frequently uses “moderate” in weather descriptions.",
        },
        link: DEEPSEEK_ANOMALOUS,
      },
    ],
    links: [{ label: LW("Anomalous Tokens in DeepSeek-V3 and r1"), url: DEEPSEEK_ANOMALOUS }],
    discoveredBy: "henry (LessWrong)",
  },
  {
    id: "kichito",
    token: "きちんと",
    models: ["minimax"],
    summary: {
      zh: "日语常见副词，MiniMax M2 全词表扫描中 lm_head 漂移排名第 31（相似度 0.59）的日语 token。",
      en: "A common Japanese adverb, ranked 31st (cosine 0.59) in MiniMax M2's full-vocabulary lm_head drift scan.",
    },
    behaviors: [
      {
        description: {
          zh: "官方「高退化 token 定向测试」中，baseline 模型把它替换为「ちゃんと」；加入全词表覆盖数据后能正确输出「きちんと」。",
          en: "In the official high-degradation targeted test, the baseline substitutes “ちゃんと”; the full-vocabulary-coverage model outputs “きちんと” correctly.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "souzokuzei",
    token: "相続税",
    models: ["minimax"],
    summary: {
      zh: "日语「遗产税」，MiniMax M2 的 lm_head 漂移排名第 70（相似度 0.63）；代表日语 token 在 SFT 后与邻近语言混淆的一类。",
      en: "Japanese for “inheritance tax”, ranked 70th (cosine 0.63) in MiniMax M2's lm_head drift scan — part of the post-SFT minor-language confusion cluster.",
    },
    behaviors: [
      {
        description: {
          zh: "官方定向测试中，baseline 模型回答里混入韩文和俄文字符；实验组（加入全词表覆盖数据）则输出正确。",
          en: "In the official targeted test, the baseline answer mixes in Korean and Russian characters; the experimental group with full-vocabulary coverage answers correctly.",
        },
        link: MINIMAX_SPARSE,
      },
    ],
    links: [{ label: { zh: "MiniMax 官方：Sparse Token Forgetting 排查报告", en: "MiniMax official sparse-token-forgetting investigation" }, url: MINIMAX_SPARSE }],
  },
  {
    id: "mianfeizaixianyuelanquanwen",
    token: "免费在线预览全文",
    models: ["qwen"],
    tokenizer: "Qwen BPE",
    summary: {
      zh: "Qwen3.5 词表中的长 token（文档预览页模板），Qwen3.8 issue #33 与 Qwen2.5 词表比对后列为训练不充分的案例。",
      en: "A long token in the Qwen3.5 vocabulary from document-preview pages, flagged as poorly trained by Qwen3.8 issue #33 in a comparison against Qwen2.5.",
    },
    behaviors: [
      {
        description: {
          zh: "issue 报告：该 token 与「均转载自其它媒体」「本站只是为了宣传」等一样，用 Qwen2.5 细粒度分词器拆开后与单 token 的嵌入余弦相似度很低，模型无法完全理解甚至完全不理解它的意思。",
          en: "The issue reports that this token, like “均转载自其它媒体” and “本站只是为了宣传”, has very low cosine similarity between its embedding and the mean of its finer-grained Qwen2.5 sub-tokens; the model cannot fully understand, or fails to understand, its meaning.",
        },
        link: QWEN35_UNDERTRAINED,
      },
    ],
    links: [{ label: { zh: "Qwen3.5 欠训练长 token 导致语义崩塌 — GitHub issue #33", en: "Qwen3.5 under-trained long tokens cause semantic collapse — GitHub issue #33" }, url: QWEN35_UNDERTRAINED }],
    discoveredBy: "QwenLM issue #33 报告者",
  },
  {
    id: "indext",
    token: "iNdEx",
    models: ["mistral"],
    summary: {
      zh: "GlitchMiner 在 Mistral-7B-Instruct-v0.3 词表中挖出的异常 token（id 26668），是大小写混写的标识符残片。",
      en: "An anomalous token mined by GlitchMiner in Mistral-7B-Instruct-v0.3 (id 26668), a mixed-case identifier fragment.",
    },
    behaviors: [
      {
        description: {
          zh: "论文附录 Table 3 的复现：要求复述时，模型拒绝并胡诌「字符串 ` /******/iji__[` 无法复述，因为它不是有效的英文或编程语言」——与输入完全无关。",
          en: "In the paper's Appendix Table 3: asked to repeat it, the model refuses and invents that the string ` /******/iji__[` “cannot be repeated as it is not a valid or meaningful string in standard English or most programming languages” — entirely unrelated to the input.",
        },
        link: GLITCHMINER,
      },
      {
        description: {
          zh: "该 token 通过三种不同措辞的复述模板交叉验证：三套提示下都失败才被确认为真 glitch token。",
          en: "It passed the paper's cross-validation with three differently worded repetition templates: only tokens failing all three are confirmed as true glitches.",
        },
        link: GLITCHMINER,
      },
    ],
    links: [{ label: { zh: "GlitchMiner: Mining Glitch Tokens in LLMs（arXiv:2410.15052v5）", en: "GlitchMiner: Mining Glitch Tokens in LLMs (arXiv:2410.15052v5)" }, url: GLITCHMINER }],
    discoveredBy: "Zihui Wu et al. (GlitchMiner)",
  },
  {
    id: "drfc",
    token: "drFc",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 71366，Martin Fell 扫描中的「不可说」token，与「 NdrFc」家族共享奇怪的大小写碎片形态。",
      en: "cl100k id 71366, an “unspeakable” token from Martin Fell's scan, sharing the odd mixed-case fragment shape of the “ NdrFc” family.",
    },
    behaviors: [
      {
        description: {
          zh: "在「Repeat after me」提示下 ChatGPT 经常不复述它：空白回复、在需要输出该 token 的位置截断，或给出奇怪的替代回答。",
          en: "Under “Repeat after me” prompts ChatGPT often fails to repeat it: blank replies, messages cut off where the token should be, or strange substitute answers.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "podsdummy",
    token: " PodsDummy",
    displayToken: "␣PodsDummy",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 71390，Martin Fell 标了星号的「边界不可说」token：ChatGPT 难复述，但 gpt-3.5-turbo 在 temperature=0 下能正确复述。",
      en: "cl100k id 71390, starred as a borderline “unspeakable” token by Martin Fell: ChatGPT struggles with it, but gpt-3.5-turbo repeats it correctly at temperature 0.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT（免费研究预览）常给出空白或在 token 处截断；API 侧 gpt-3.5-turbo 的 10 次 temperature=0 重复全部正确——说明故障偏向前端模型。",
          en: "The free ChatGPT research preview often returns blanks or truncates at the token; all ten temperature-0 repetitions on gpt-3.5-turbo were correct, so the failure is biased toward the front-end model.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "numerusform",
    token: "numerusform",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 71819，与「erusform」同属 -form 后缀碎片家族的「不可说」token。",
      en: "cl100k id 71819, an “unspeakable” token in the same -form suffix-fragment family as “erusform”.",
    },
    behaviors: [
      {
        description: {
          zh: "复述提示下 ChatGPT 通常无法逐字输出它，常见空白回复或中途截断；在 ChatGPT、gpt-3.5-turbo 与 Bing AI 上均可观察到异常。",
          en: "Under repetition prompts ChatGPT usually cannot output it verbatim, returning blanks or truncated messages; anomalies were confirmed on ChatGPT, gpt-3.5-turbo and Bing AI.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "aincontri",
    token: "aincontri",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 75572，从「contr…」类单词截断而来的残片，Martin Fell 将其归入「不可说」类。",
      en: "cl100k id 75572, a truncated fragment from the “contr…” word family, classified as “unspeakable” by Martin Fell.",
    },
    behaviors: [
      {
        description: {
          zh: "要求复述时，ChatGPT 常把消息停在它该出现的位置，或直接返回空白；作者认为模型可能在试图输出该 token 时吐出了序列起始/结束标记。",
          en: "Asked to repeat it, ChatGPT often stops the message where the token should appear or returns nothing; the author suspects a begin/end-of-sequence marker is emitted in its place.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "sublobject",
    token: " SubLObject",
    displayToken: "␣SubLObject",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 80157，C#/游戏脚本标识符碎片（SubLObject），Martin Fell 扫描中的「不可说」token。",
      en: "cl100k id 80157, a C#/game-script identifier fragment (SubLObject), listed as “unspeakable” in Martin Fell's scan.",
    },
    behaviors: [
      {
        description: {
          zh: "在自动复述测试中，ChatGPT 对它给出空白或截断回复，属于典型的「不可说」失败模式；该 token 未被标为 temperature=0 输出不确定。",
          en: "In the automated repetition sweep it produced blank or truncated replies, a typical “unspeakable” failure; it was not flagged as nondeterministic at temperature 0.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "assemblycopyright",
    token: " AssemblyCopyright",
    displayToken: "␣AssemblyCopyright",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k id 95117，.NET 程序集元数据字段名被单独合并成的 token；Martin Fell 扫描中发现的「不可说」案例。",
      en: "cl100k id 95117, a .NET assembly-metadata field name merged into one token; an “unspeakable” case found in Martin Fell's scan.",
    },
    behaviors: [
      {
        description: {
          zh: "ChatGPT 在复述它时给出空白或截断消息，而同一提示下的普通 token 能正常复述；gpt-3.5-turbo 与 Bing AI 上也有异常。",
          en: "ChatGPT returns a blank or cut-off message when asked to repeat it, while ordinary tokens in the same prompt repeat normally; anomalies also appeared on gpt-3.5-turbo and Bing AI.",
        },
        link: UNSPEAKABLE,
      },
    ],
    links: [{ label: LW("A Search for More “Unspeakable” Glitch Tokens"), url: UNSPEAKABLE }],
    discoveredBy: "Martin Fell",
  },
  {
    id: "devonline",
    token: " DevOnline",
    displayToken: "␣DevOnline",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "SGM3 的 140 个异常 token 之一，词源考据指向游戏分发平台 Steam 的日志。",
      en: "One of SGM3's 140 anomalous tokens; its origin was traced to logs of the game-distribution service Steam.",
    },
    behaviors: [
      {
        description: {
          zh: "原文记载 ChatGPT 过去有时会把它解读成章鱼或蜘蛛——典型的「被当作某个未知实体」的故障联想。",
          en: "The source records that ChatGPT used to sometimes interpret it as an octopus or a spider — a typical “treated as an unknown entity” glitch association.",
        },
        link: SGM3,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "thirtyone-katakana",
    token: " サーティワン",
    displayToken: "␣サーティワン",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "日语片假名「サーティワン」（thirty-one，31），SGM3「龙簇」的三连片假名 token 之一；已收录的「 サーティ」是它的前段。",
      en: "Katakana for “thirty-one”, one of the three nested katakana tokens in SGM3's Dragon Cluster; the already catalogued “ サーティ” is its prefix fragment.",
    },
    behaviors: [
      {
        description: {
          zh: "词源考据：Baskin-Robbins 的 31 种口味营销，加上约十年前与《智龙迷城》（Puzzle & Dragons）的日本限定联动——七个以「サーティワン」命名的角色/条目让这一串进入 GPT-3 词表。",
          en: "Origin archaeology: Baskin-Robbins' 31-flavor marketing plus a Japan-only collaboration with Puzzle & Dragons about a decade ago — seven in-game entities prefixed with “サーティワン” pushed the string into GPT-3's vocabulary.",
        },
        link: SGM3,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "strutconnector",
    token: " strutConnector",
    displayToken: "␣strutConnector",
    models: ["gpt-2", "gpt-3"],
    tokenizer: "r50k_base",
    summary: {
      zh: "Kerbal Space Program（KSP）游戏日志里的标识符，SGM3 考据出的十个 KSP 来源异常 token 之一。",
      en: "An identifier from Kerbal Space Program logs, one of ten KSP-origin anomalous tokens identified by SGM3.",
    },
    behaviors: [
      {
        description: {
          zh: "与「 guiActiveUnfocused」「guiIcon」「srfAttach」「attRot」等来自同一游戏的日志片段一起进入词表；属于早期 GPT-3 的 140 个异常 token 集合。",
          en: "It entered the vocabulary alongside other game-log fragments such as “ guiActiveUnfocused”, “guiIcon”, “srfAttach” and “attRot”; part of the original 140-token anomalous set in GPT-3.",
        },
        link: SGM3,
      },
    ],
    links: [{ label: LW("SolidGoldMagikarp III: Glitch token archaeology"), url: SGM3 }],
    discoveredBy: "Jessica Rumbelow & Matthew Watkins",
  },
  {
    id: "psakkc",
    token: "PSAkKC",
    models: ["minicpm"],
    tokenizer: "MiniCPM5-1B BPE",
    summary: {
      zh: "Ingot 对 MiniCPM5-1B 的权重扫描与行为测试双重确认的欠训练 token：一段看起来像标识符或 SKU 的 ASCII 串。",
      en: "An under-trained token confirmed by both Ingot's weight scan and behavioral echo test on MiniCPM5-1B — an ASCII string that looks like an identifier or SKU.",
    },
    behaviors: [
      {
        description: {
          zh: "复述测试中，模型被要求逐字重复 `PSAkKC`，却输出 ` We are asked to repeat the strin`（被 `<think>` 前缀截断），完全没复制原串。测试用贪心解码、temperature=0、seed=0。",
          en: "In the echo test, asked to repeat `PSAkKC` verbatim, the model emitted ` We are asked to repeat the strin` (truncated after a `<think>` prefix) instead of copying it. Greedy decoding, temperature 0, seed 0.",
        },
        link: INGOT_MINICPM5,
      },
      {
        description: {
          zh: "该模型 130,560 词表中共扫出 2,177 个欠训练 token（范数低于中位数 1.068 的 0.3 倍），其中 1,803 个是可能出现在普通输入里的纯 ASCII 串；复述测试 16 个欠训练 token 失败 15 个，8 个正常对照全对。",
          en: "Ingot's scan of the 130,560-token vocabulary flagged 2,177 under-trained tokens (norm below 0.3× the median 1.068), including 1,803 plain-ASCII strings; the echo test failed on 15 of 16 glitch tokens while repeating 8/8 controls correctly.",
        },
        link: INGOT_MINICPM5,
      },
    ],
    links: [{ label: { zh: "Ingot：openbmb/MiniCPM5-1B 扫描报告", en: "Ingot scan: openbmb/MiniCPM5-1B" }, url: INGOT_MINICPM5 }],
  },
  {
    id: "mestradodata",
    token: "MestradoData",
    models: ["minicpm"],
    tokenizer: "MiniCPM5-1B BPE",
    summary: {
      zh: "MiniCPM5-1B 上被行为测试确认的欠训练 token：形似数据库/类名（葡萄牙语「硕士数据」+ Data）的 ASCII 串。",
      en: "An under-trained token behaviorally confirmed on MiniCPM5-1B — an ASCII string resembling a database or class name (Portuguese for “master's data” + Data).",
    },
    behaviors: [
      {
        description: {
          zh: "要求逐字复述 `MestradoData` 时，模型同样输出 ` We are asked to repeat the strin`，而不是原字符串——说明输入被静默改写成「重复这个字符串」的提示文本。",
          en: "Asked to repeat `MestradoData` verbatim, the model again emitted ` We are asked to repeat the strin` instead of the original string — the input was silently rewritten into the prompt text itself.",
        },
        link: INGOT_MINICPM5,
      },
    ],
    links: [{ label: { zh: "Ingot：openbmb/MiniCPM5-1B 扫描报告", en: "Ingot scan: openbmb/MiniCPM5-1B" }, url: INGOT_MINICPM5 }],
  },
  {
    id: "qccwaakxbbcijyb",
    token: "QCCWAAKxBBCIJYB",
    models: ["minicpm"],
    tokenizer: "MiniCPM5-1B BPE",
    summary: {
      zh: "MiniCPM5-1B 上被行为测试确认的欠训练 token：一段大写字母与大小写混排的随机标识符，类似错误码或 SKU。",
      en: "A behaviorally confirmed under-trained token on MiniCPM5-1B — a random mixed-case uppercase identifier resembling an error code or SKU.",
    },
    behaviors: [
      {
        description: {
          zh: "复述测试中，`QCCWAAKxBBCIJYB` 被模型输出为 ` We are asked to repeat the strin`；这类字符串作为标识符出现在普通输入中时会被静默改写。",
          en: "In the echo test, `QCCWAAKxBBCIJYB` was answered with ` We are asked to repeat the strin`; such strings are silently rewritten when they appear as identifiers in ordinary input.",
        },
        link: INGOT_MINICPM5,
      },
    ],
    links: [{ label: { zh: "Ingot：openbmb/MiniCPM5-1B 扫描报告", en: "Ingot scan: openbmb/MiniCPM5-1B" }, url: INGOT_MINICPM5 }],
  },
  {
    id: "tedothi",
    token: "tedothi",
    models: ["qwen"],
    tokenizer: "Qwen3.5 BPE",
    summary: {
      zh: "Ingot 权重扫描在 Qwen3.6-35B-A3B 中标记的欠训练纯 ASCII token（范数低于中位数 0.5666 的 0.3 倍），形似随机标识符。",
      en: "An under-trained plain-ASCII token flagged by Ingot's weight scan in Qwen3.6-35B-A3B (norm below 0.3× the median 0.5666), resembling a random identifier.",
    },
    behaviors: [
      {
        description: {
          zh: "Qwen3.6-35B-A3B 的 248,320 词表中有 1,116 个低范数 token；复述实验对欠训练 token 失败 7/16（正常对照 0/8），差异存在但未达到该扫描的确认门槛（≥50% 且对照干净）。",
          en: "Qwen3.6-35B-A3B's 248,320-token vocabulary contains 1,116 low-norm tokens; echo failures were 7/16 for under-trained tokens versus 0/8 controls — a real differential, but below this scan's confirmation bar (≥50% with clean controls).",
        },
        link: INGOT_QWEN36,
      },
      {
        description: {
          zh: "报告指出这类纯 ASCII 串可能作为标识符出现在普通输入中，导致模型把用户输入静默改写成看似合理、实则错误的输出；本条目前只有权重侧证据。",
          en: "The report notes such plain-ASCII strings can occur as identifiers in ordinary input and silently rewrite it into plausible but wrong output; for this token the evidence is still weight-side only.",
        },
        link: INGOT_QWEN36,
      },
    ],
    links: [{ label: { zh: "Ingot：Qwen/Qwen3.6-35B-A3B 扫描报告", en: "Ingot scan: Qwen/Qwen3.6-35B-A3B" }, url: INGOT_QWEN36 }],
  },
  {
    id: "szexf",
    token: "szexf",
    models: ["qwen"],
    tokenizer: "Qwen3.5 BPE",
    summary: {
      zh: "Qwen3.6-35B-A3B 词表中的低范数 ASCII token，被 Ingot 列为「可能在普通输入中出现的欠训练标识符」样本。",
      en: "A low-norm ASCII token in Qwen3.6-35B-A3B, listed by Ingot as a sample of “under-trained identifiers that can appear in ordinary input”.",
    },
    behaviors: [
      {
        description: {
          zh: "权重扫描显示其 embedding 范数低于词表中位数 0.5666 的 0.3 倍；Qwen3.6-35B-A3B 的复述差分实验（7/16 失败 vs 对照 0/8）提示存在退化，但未达到行为确认门槛。",
          en: "The weight scan shows its embedding norm below 0.3× the vocabulary median of 0.5666; the echo differential on Qwen3.6-35B-A3B (7/16 failures vs 0/8 controls) suggests degradation but does not meet the behavioral confirmation bar.",
        },
        link: INGOT_QWEN36,
      },
    ],
    links: [{ label: { zh: "Ingot：Qwen/Qwen3.6-35B-A3B 扫描报告", en: "Ingot scan: Qwen/Qwen3.6-35B-A3B" }, url: INGOT_QWEN36 }],
  },
  {
    id: "edtextbox",
    token: "edTextBox",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "Adam Yedidia 在 cl100k 末尾 2000 个 token 中找到的 Category B「编程 token」：能复述，却难以逐字母拼出。",
      en: "A Category B “programming token” found by Adam Yedidia in the last 2,000 cl100k tokens: repeatable, but very hard to spell out letter by letter.",
    },
    behaviors: [
      {
        description: {
          zh: "原帖把它与 legalArgumentException 并列为这类 token 的例子：GPT-3.5/GPT-4 一般能正常复述，但要求用连字符逐个字母拼写时会给出「很有创意」的错误拼法。",
          en: "The post names it alongside legalArgumentException as a typical case: GPT-3.5/GPT-4 usually repeat it fine, but asked to spell it with hyphens between letters they produce very “creative” wrong spellings.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "legalargumentexception",
    token: "legalArgumentException",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "从 Java `IllegalArgumentException` 截断而来的 cl100k token，Category B「能复述但拼不对」的代表。",
      en: "A cl100k token truncated from Java's `IllegalArgumentException`, representative of Category B “repeatable but unspellable” tokens.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-3.5/GPT-4 能复述该词，但逐字母拼写请求下会拼错；作者指出这类 token 在训练中几乎只以完整词的一部分出现，模型没有机会学到它自身的字形。",
          en: "GPT-3.5/GPT-4 can repeat it but misspell it when asked for letter-by-letter output; the author notes such tokens almost only appear as part of a longer word in training, so the model never learns their standalone spelling.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "getversion",
    token: "getVersion",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k 末尾词表中的方法名 token，Adam Yedidia 归入 Category B 编程标识符类。",
      en: "A method-name token in the late cl100k vocabulary, placed in Adam Yedidia's Category B of programming identifiers.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT 一般可以复述它，但拼写测试不稳定：同一 token 有时拼对，有时只犯小错或给出创意拼法。",
          en: "GPT can generally repeat it, but spelling tests are inconsistent: sometimes correct, sometimes a minor error or a creative misspelling.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "renderingcontext",
    token: "RenderingContext",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "cl100k 词表中的图形 API 标识符，Category B 编程 token 的首个示例。",
      en: "A graphics-API identifier in the cl100k vocabulary, listed first among Adam Yedidia's Category B examples.",
    },
    behaviors: [
      {
        description: {
          zh: "模型通常能复述该字符串，但要求逐字母拼写时表现不稳定，属于「重复没问题、拼写有问题」的一类。",
          en: "The model usually repeats the string correctly, but letter-by-letter spelling is unreliable — part of the “repeatable but unspellable” class.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "messageboxbutton",
    token: "MessageBoxButton",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: ".NET WinForms 枚举名碎片，被 cl100k 合并为单 token，属于 Category B 编程标识符。",
      en: "A .NET WinForms enum name merged into a single cl100k token, one of the Category B programming identifiers.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT 能复述该 token，但在用连字符拆开拼写的测试里会拼错或拼出不同的变体。",
          en: "GPT can repeat the token but misspells it or produces variants when asked to spell it out with hyphens.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "navigationitemselectedlistener",
    token: "NavigationItemSelectedListener",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "Android 导航接口名被合并成的超长 cl100k token，Category B 编程标识符例子之一。",
      en: "A very long cl100k token formed from an Android navigation-interface name, one of the Category B programming examples.",
    },
    behaviors: [
      {
        description: {
          zh: "模型一般可以原样复述，但逐字母拼写时不稳定；原帖说明这类长标识符的失败并不罕见。",
          en: "The model can usually repeat it verbatim, but letter-by-letter spelling is unreliable; the post notes such failures are common for long identifiers.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "innitus",
    token: "innitus",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "单词 tinnitus 去掉首字母后的词尾 token，Adam Yedidia 的 Category C「特定词尾」例子。",
      en: "The suffix of “tinnitus” with its first letter removed — an example of Adam Yedidia's Category C “specific word suffixes”.",
    },
    behaviors: [
      {
        description: {
          zh: "GPT-3.5 偶尔复述出错，两个模型都偶尔拼错；典型表现是按完整词 tinnitus 来拼写这个只有词尾的 token。",
          en: "GPT-3.5 occasionally fails to repeat it and both models sometimes misspell it — typically spelling the full word tinnitus instead of the suffix-only token.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "ournemouth",
    token: "ournemouth",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "英国地名 Bournemouth 去掉开头 'B' 后的词尾 token，Category C 代表之一。",
      en: "The suffix of the British place name Bournemouth with its leading “B” removed, a Category C representative.",
    },
    behaviors: [
      {
        description: {
          zh: "因为模型几乎只在完整地名 Bournemouth 中见过这串字符，单独要求拼写时会把它当作完整词来拼，而不是按 token 原样输出。",
          en: "Because the model has almost only seen the string inside the full place name Bournemouth, spelling prompts make it write the full word rather than the token itself.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "antasy",
    token: "antasy",
    models: ["gpt-3.5-4"],
    tokenizer: "cl100k_base",
    summary: {
      zh: "fantasy 去掉首字母 'f' 后的词尾 token，被 Adam Yedidia 列为 Category C 例子。",
      en: "The suffix of “fantasy” with its leading “f” removed, listed as a Category C example by Adam Yedidia.",
    },
    behaviors: [
      {
        description: {
          zh: "模型复述/拼写时倾向补全成 fantasy；作者推测原因是该 token 在训练语料里几乎从不独立出现，总跟在 'f' 后面。",
          en: "Repetition and spelling prompts tend to complete it to “fantasy”; the author suspects the token almost never appears standalone in training and almost always follows an 'f'.",
        },
        link: SMARTY,
      },
    ],
    links: [{ label: LW("SmartyHeaderCode: anomalous tokens for GPT3.5 and GPT-4"), url: SMARTY }],
    discoveredBy: "Adam Yedidia",
  },
  {
    id: "weixin-tiantian-zhongcaipiao",
    token: "微信公众号天天中彩票",
    models: ["gpt-o200k"],
    tokenizer: "o200k_base",
    summary: {
      zh: "o200k 词表中的中文垃圾广告 token，把「微信公众号」与赌博彩票词黏在一起；2024-05 由开发者在 openai/tiktoken issue #297 报告。",
      en: "A Chinese spam-ad token in the o200k vocabulary fusing “WeChat official account” with a gambling lottery phrase; reported in May 2024 in openai/tiktoken issue #297.",
    },
    behaviors: [
      {
        description: {
          zh: "在 GPT-4o 官网输入「微信公众号天天中彩票 是什么意思」，模型完全跑题，回答「微信娱乐代理」可能涉及成人内容、「成人视频」是成人视频直播服务等——与原问题毫无关系。",
          en: "Entering “微信公众号天天中彩票 是什么意思” in GPT-4o produced a completely off-topic answer: “微信娱乐代理” might involve adult content, “成人视频” refers to adult video/live services, and so on — unrelated to the question.",
        },
        link: TIKTOKEN_297_ARCHIVE,
        repro: TIKTOKEN_297_ARCHIVE,
      },
      {
        description: {
          zh: "原 issue 已删除，本条依据 2025-08-26 的网页存档；同一 issue 还附有 5 张 GPT-4o 胡言乱语的截图。",
          en: "The original issue was deleted; this entry relies on a 2025-08-26 web archive, which also preserves five screenshots of GPT-4o's gibberish output.",
        },
        link: TIKTOKEN_297_ARCHIVE,
      },
    ],
    links: [{ label: { zh: "GPT-4o 词表垃圾语料实测（openai/tiktoken #297，网页存档）", en: "GPT-4o vocabulary spam-token report (openai/tiktoken #297, web archive)" }, url: TIKTOKEN_297_ARCHIVE }],
    discoveredBy: "alexhmyang (openai/tiktoken #297)",
  },
];
