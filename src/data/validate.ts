import { models } from "./models";
import { tokens } from "./tokens";
import { relatedTokens, tokenTags } from "./taxonomy";

/**
 * 数据层构建期校验：交叉引用错误（model id、tokenTags、relatedTokens）
 * 在类型层面无法捕获，SSG 构建时调用，出错直接终止构建。
 */
export function validateData(): void {
  const errors: string[] = [];

  const modelIds = new Set(models.map((m) => m.id));
  if (modelIds.size !== models.length) {
    errors.push("models.ts 存在重复的 model id");
  }

  const tokenIds = new Set<string>();
  for (const t of tokens) {
    if (tokenIds.has(t.id)) errors.push(`重复的 token id: ${t.id}`);
    tokenIds.add(t.id);

    for (const mid of t.models) {
      if (!modelIds.has(mid)) {
        errors.push(`token "${t.id}" 引用了不存在的 model: ${mid}`);
      }
    }
    for (const l of t.links ?? []) {
      try {
        new URL(l.url);
      } catch {
        errors.push(`token "${t.id}" 的链接不是合法 URL: ${l.url}`);
      }
    }

    // 展示形式与内容完整性
    if (t.token.startsWith(" ") && !t.displayToken?.startsWith("␣")) {
      errors.push(`token "${t.id}" 有前导空格但 displayToken 未用 ␣ 标出`);
    }
    if (/[\t\r\n]/.test(t.token) && t.displayToken === undefined) {
      errors.push(`token "${t.id}" 含控制字符但缺少 displayToken 转义展示`);
    }
    for (const loc of ["zh", "en"] as const) {
      if (!t.summary[loc]?.trim()) {
        errors.push(`token "${t.id}" 的 summary 缺少 ${loc} 文案`);
      }
      t.behaviors.forEach((b, i) => {
        if (!b.description[loc]?.trim()) {
          errors.push(`token "${t.id}" 的第 ${i + 1} 条 behavior 缺少 ${loc} 文案`);
        }
      });
    }
    t.behaviors.forEach((b, i) => {
      if (!b.repro) return;
      try {
        new URL(b.repro);
      } catch {
        errors.push(
          `token "${t.id}" 的第 ${i + 1} 条 behavior 的复现链接不是合法 URL: ${b.repro}`,
        );
      }
    });
    if (!t.behaviors.some((b) => b.link)) {
      errors.push(`token "${t.id}" 的所有 behavior 均无来源链接`);
    }
  }

  for (const [id, tags] of Object.entries(tokenTags)) {
    if (!tokenIds.has(id)) {
      errors.push(`tokenTags 引用了不存在的 token: ${id}`);
    }
    if (tags.length === 0) errors.push(`tokenTags["${id}"] 为空数组`);
  }

  for (const [id, related] of Object.entries(relatedTokens)) {
    if (!tokenIds.has(id)) {
      errors.push(`relatedTokens 引用了不存在的 token: ${id}`);
    }
    for (const rid of related) {
      if (!tokenIds.has(rid)) {
        errors.push(`relatedTokens["${id}"] 引用了不存在的 token: ${rid}`);
      }
      if (rid === id) {
        errors.push(`relatedTokens["${id}"] 包含自引用`);
      }
      if (!relatedTokens[rid]?.includes(id)) {
        errors.push(`relatedTokens 不对称: "${id}" -> "${rid}" 缺少反向映射`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `数据校验失败（${errors.length} 处）:\n${errors.map((e) => `  - ${e}`).join("\n")}`,
    );
  }
}
