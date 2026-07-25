import { models } from "@/data/models";
import { tokens } from "@/data/tokens";
import { relatedTokens, tokenTags } from "@/data/taxonomy";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** /tokens.json —— 全部数据的双语 JSON 版本（与 llms.txt 同样面向程序消费） */
export function GET() {
  const payload = {
    site: siteUrl,
    generated: {
      tokens: tokens.length,
      models: models.length,
    },
    models,
    tokens: tokens.map((t) => ({
      ...t,
      url: `${siteUrl}/en/tokens/${t.id}`,
      tags: tokenTags[t.id] ?? [],
      related: relatedTokens[t.id] ?? [],
    })),
  };
  return Response.json(payload);
}
