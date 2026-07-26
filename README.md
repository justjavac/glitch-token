# Glitch Token

大模型故障 token（glitch token）资料库：收集各 LLM 分词器中已公开记录的异常 token —— 因训练数据异常或编码冲突，导致模型产生乱码、重复或无意义输出的“故障输入单元”，附具体表现与来源链接。

## 技术栈

- Next.js `16.3.0-preview.6`（App Router，全静态生成）+ React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui
- 暗色/明亮双主题（next-themes）、中英双语（`/zh`、`/en`，`src/proxy.ts` 按 Accept-Language 重定向）
- 数据：`src/data/tokens.ts`（内置静态数据，无后端）

## 开发

```bash
# 本机通过 corepack 使用 pnpm（如 pnpm 不在 PATH，可用 corepack pnpm 代替）
corepack pnpm install
corepack pnpm dev      # 开发
corepack pnpm build    # 构建（全部页面静态预渲染）
corepack pnpm start    # 生产模式
corepack pnpm lint     # ESLint
```

生产构建必须设置 `SITE_URL` 环境变量为站点域名（用于 canonical/hreflang/sitemap/OG 的绝对 URL）。正式域名为 <https://glitch-token.jjc.fun>（Vercel 项目已配置该环境变量）：

```bash
SITE_URL=https://glitch-token.jjc.fun corepack pnpm build
```

开发环境未设置时使用 `http://localhost:3000`；生产环境缺失或格式无效会直接终止构建，避免搜索引擎收录 localhost URL。

## 结构

- `src/app/[lang]/` — 双语言路由（首页目录 + `tokens/[id]` token 详情页 + `models/[id]` 模型聚合页，全部 SSG）
- `src/app/llms.txt/`、`src/app/llms-full.txt/` — 面向 LLM 的站点摘要与完整双语目录（静态 route handler，由数据层生成）
- `src/app/sitemap.ts`、`src/app/robots.ts`、`src/app/icon.svg`、`public/og.png` — SEO 与站点图标/分享图
- `src/proxy.ts` — Next 16 的 proxy（原 middleware）：语言协商与重定向
- `src/data/` — `types.ts` / `models.ts` / `tokens.ts` / `taxonomy.ts`（行为标签与相关 token 映射）数据层
- `src/i18n/` — UI 文案字典（zh/en）
- `src/components/` — 目录筛选、卡片、主题/语言切换、复制按钮等组件
