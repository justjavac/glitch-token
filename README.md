# Glitch Token

大模型故障 token（glitch token）资料库 —— 收录各 LLM 分词器中已公开记录的异常 token，附具体异常表现、来源与复现链接。

**在线访问：<https://glitch-token.jjc.fun>**（中文 / English 双语，按浏览器语言自动切换）

## 什么是故障 token？

故障 token 是大模型词表中的“故障输入单元”：它们因训练数据异常（如 Reddit 用户名、崩溃日志、乱码、垃圾页面）被抓进分词器语料并合并成 token，却几乎没出现在模型训练数据中，导致嵌入向量未被充分训练。模型遇到这类 token 时会表现出乱码、复读失败、答非所问、幻觉含义等异常行为——最经典的例子是 ` SolidGoldMagikarp`：让早期 ChatGPT 复述它，即使 temperature 为 0 也会顾左右而言他。

## 实例：一个 token 让 ChatGPT 失控

只发送 token `给主人留下些什么吧`，ChatGPT 连续三轮把它错认成无关字符串，思维链彻底跑偏：

<a href="https://chatgpt.com/share/6a4473c4-143c-83ea-ba00-8638a7728540">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/geizhuren-liuyan-chatgpt.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/geizhuren-liuyan-chatgpt-light.png">
    <img alt="只发送「给主人留下些什么吧」，ChatGPT 连续三轮认错输入" src="docs/geizhuren-liuyan-chatgpt-light.png">
  </picture>
</a>

[查看完整对话](https://chatgpt.com/share/6a4473c4-143c-83ea-ba00-8638a7728540) · [目录中的对应条目](https://glitch-token.jjc.fun/zh/tokens/geizhuren-liuyan)

## 网站内容

- **故障 token 目录**：103 个公开记录的故障 token，支持关键词搜索、按模型筛选、按行为类型筛选（欠训练验证 / 不可说 / 多义性 / 指纹）
- **条目详情**：每个 token 列出具体异常表现，附来源链接；有在线演示的条目另附**复现链接**（chat 分享对话、演示帖、实验原始数据、复现代码）
- **模型聚合页**：按 22 个模型系列浏览（GPT-2/3、GPT-3.5/4、o200k、Llama、Qwen、Gemma、Mistral 等）
- **验证指南**：如何用指纹 token 鉴别中转 API 是否掺水

## 程序化访问

目录数据对程序和 LLM 开放，无需 API key：

- `https://glitch-token.jjc.fun/tokens.json` — 全量双语目录（JSON）
- `https://glitch-token.jjc.fun/llms.txt` — 站点摘要（llms.txt 规范）
- `https://glitch-token.jjc.fun/llms-full.txt` — 完整双语目录（单文件）

## 反馈与贡献

发现数据错误，或有新的故障 token 线索？欢迎开 issue，请附上：

- token 原文（含不可见字符时注明）与受影响模型
- 异常表现的最小复现输入
- 出处或演示链接

## 开发

面向开发者与 AI 协作者的技术文档见 [AGENTS.md](AGENTS.md)。
