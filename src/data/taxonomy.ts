import type { BehaviorTag } from "./types";

/**
 * 行为分类标签（按 token id 映射，避免侵入 tokens.ts 条目）：
 * - undertrained: 经 Magikarp 等验证的欠训练 token
 * - unspeakable:  “不可说”——模型回避/无法复述
 * - polysemantic: “多义”——每次被理解成不同的词
 * - fingerprint:  脏 token 指纹（鉴别 API 背后模型）
 */
export const tokenTags: Record<string, BehaviorTag[]> = {
  solidgoldmagikarp: ["undertrained", "unspeakable"],
  petertodd: ["unspeakable"],
  thenitromefan: ["undertrained"],
  randomredditorwithno: ["undertrained"],
  davidjl: ["unspeakable"],
  adinida: ["undertrained"],
  tppstreamerbot: ["undertrained", "unspeakable"],
  psynetmessage: ["undertrained"],
  attrot: ["undertrained"],
  guiactiveun: ["unspeakable"],
  externaltoeva: ["undertrained", "unspeakable"],
  oreandonline: ["undertrained", "unspeakable"],
  rawdownloadcloneembedreportprint: ["undertrained", "unspeakable"],
  "mojibake-aa": ["unspeakable"],
  questionmarks: ["unspeakable"],
  smartyheadercode: ["unspeakable"],
  apolynomial: ["unspeakable"],
  forcanbeconverted: ["polysemantic", "undertrained"],
  yystack: ["polysemantic"],
  jsbracketaccess: ["polysemantic"],
  hexatrigesimal: ["polysemantic"],
  mediabestanden: ["undertrained"],
  oreferrer: ["undertrained"],
  portaly: ["undertrained"],
  postalcodesnl: ["polysemantic", "undertrained"],
  tokennameidentifier: ["undertrained"],
  "private-use-efc0": ["undertrained"],
  ndex: ["undertrained"],
  datagridviewcolumnheaders: ["fingerprint"],
  "japanese-blog-boilerplate": ["fingerprint"],
  "guonei-zhiwuyou": ["fingerprint"],
  "baike-qiye-tiaomu": ["fingerprint"],
  "baike-gongtongbianji": ["fingerprint"],
  "bahen-xunyicao": ["fingerprint"],
  "quote-rightbrace": ["fingerprint"],
  "earivg-question": ["fingerprint"],
  starsrvgroupbody: ["fingerprint"],
  intfragmentation: ["fingerprint"],
  "guestbook-liuyan": ["fingerprint"],
  "tianyan-shengyitong": ["fingerprint"],
  "zhuanzai-shengming": ["fingerprint"],
  "doubao-think-never-used": ["fingerprint"],
  forcanbeconvertedtof: ["polysemantic"],
  forcanbeconvertedtoforeach: ["polysemantic"],
  enumerablestream: ["polysemantic"],
  streamlazy: ["polysemantic"],
  clarsimp: ["polysemantic"],
  ablytyped: ["polysemantic"],
  "postalcodesnl-plain": ["polysemantic"],
  nuitka: ["unspeakable"],
  japgolly: ["unspeakable"],
  cppmethodintialized: ["unspeakable"],
  useral: ["unspeakable", "undertrained"],
  "gemma-hindi-shopping": ["undertrained"],
  "gemma-zwnj-persian": ["undertrained"],
  autorytatywna: ["undertrained"],
  tocguid: ["undertrained"],
  "commandr-chinese-boilerplate": ["undertrained"],
  rthook: ["undertrained"],
  "phone-number-placeholder": ["undertrained"],
  "yi-backslash-markup": ["undertrained"],
  "falcon-lexer-fragment": ["undertrained"],
};

/** 相关 token（家族/成对关系，对称维护） */
export const relatedTokens: Record<string, string[]> = {
  solidgoldmagikarp: ["thenitromefan", "randomredditorwithno", "adinida", "davidjl"],
  thenitromefan: ["solidgoldmagikarp", "randomredditorwithno", "adinida", "davidjl"],
  randomredditorwithno: ["solidgoldmagikarp", "thenitromefan", "adinida", "davidjl"],
  adinida: ["solidgoldmagikarp", "thenitromefan", "randomredditorwithno", "davidjl"],
  davidjl: ["solidgoldmagikarp", "thenitromefan", "randomredditorwithno", "adinida"],
  attrot: ["guiactiveun", "externaltoeva"],
  guiactiveun: ["attrot", "externaltoeva"],
  externaltoeva: ["attrot", "guiactiveun"],
  forcanbeconverted: ["forcanbeconvertedtof", "forcanbeconvertedtoforeach"],
  forcanbeconvertedtof: ["forcanbeconverted", "forcanbeconvertedtoforeach"],
  forcanbeconvertedtoforeach: ["forcanbeconverted", "forcanbeconvertedtof"],
  postalcodesnl: ["postalcodesnl-plain"],
  "postalcodesnl-plain": ["postalcodesnl"],
  rthook: ["tokennameidentifier"],
  tokennameidentifier: ["rthook"],
};

export function getTags(id: string): BehaviorTag[] {
  return tokenTags[id] ?? [];
}

export function getRelated(id: string): string[] {
  return relatedTokens[id] ?? [];
}
