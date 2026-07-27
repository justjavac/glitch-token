import { models } from "@/data/models";
import { tokens } from "@/data/tokens";
import { getTags } from "@/data/taxonomy";
import type { Locale } from "@/data/types";
import type { CatalogModel, CatalogToken } from "@/components/token-card";

/** 目录筛选用模型列表：只保留至少关联一个 token 的模型 */
export function buildCatalogModels(): CatalogModel[] {
  return models
    .filter((m) => tokens.some((t) => t.models.includes(m.id)))
    .map(({ id, name }) => ({ id, name }));
}

/** 某个模型关联的 token 数量 */
export function countTokensForModel(modelId: string): number {
  return tokens.filter((t) => t.models.includes(modelId)).length;
}

const modelOrder = new Map(models.map((m, i) => [m.id, i]));

/** 按 models.ts 的编排顺序（流行度）排序模型 id 列表 */
export function sortModelIds(ids: string[]): string[] {
  return [...ids].sort(
    (a, b) => (modelOrder.get(a) ?? Infinity) - (modelOrder.get(b) ?? Infinity),
  );
}

/** TokenCard 视图模型；传 modelId 时只保留该模型关联的 token */
export function buildCatalogTokens(
  locale: Locale,
  behaviorsLabel: (count: number) => string,
  modelId?: string,
): CatalogToken[] {
  return tokens
    .filter((t) => !modelId || t.models.includes(modelId))
    .map((t) => ({
      id: t.id,
      token: t.token,
      displayToken: t.displayToken,
      summary: t.summary[locale],
      models: sortModelIds(t.models),
      tags: getTags(t.id),
      behaviorsLabel: behaviorsLabel(t.behaviors.length),
    }));
}
