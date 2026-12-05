import type { ModelInfo } from "./types";

/**
 * 模型列表的唯一权威顺序：按流行度/现实相关性人工编排。
 * 当前主流模型在前，已淘汰的历史模型在后。
 * 目录筛选下拉、模型索引页、token 卡片徽标、tokens.json 均继承此顺序。
 */
export const models: ModelInfo[] = [
  {
    id: "gpt-o200k",
    name: "GPT (OpenAI)",
  },
  {
    id: "gpt-3.5-4",
    name: "GPT-3.5 / GPT-4",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
  },
  {
    id: "qwen",
    name: "Qwen",
  },
  {
    id: "kimi",
    name: "Kimi (Moonshot)",
  },
  {
    id: "doubao",
    name: "Doubao (ByteDance)",
  },
  {
    id: "glm",
    name: "GLM (Zhipu)",
  },
  {
    id: "gemini",
    name: "Gemini",
  },
  {
    id: "llama-3",
    name: "Llama 3",
  },
  {
    id: "mistral",
    name: "Mistral",
  },
  {
    id: "gemma",
    name: "Gemma (Google)",
  },
  {
    id: "minimax",
    name: "MiniMax",
  },
  {
    id: "minicpm",
    name: "MiniCPM (OpenBMB)",
  },
  {
    id: "phi-3",
    name: "Phi-3 (Microsoft)",
  },
  {
    id: "command-r",
    name: "Command R+ (Cohere)",
  },
  {
    id: "llama-2",
    name: "Llama 2",
  },
  {
    id: "gpt-3",
    name: "GPT-3",
  },
  {
    id: "gpt-2",
    name: "GPT-2",
  },
  {
    id: "gpt-j",
    name: "GPT-J-6B",
  },
  {
    id: "gpt-neox",
    name: "GPT-NeoX / Pythia",
  },
  {
    id: "olmo",
    name: "OLMo 2 (AI2)",
  },
  {
    id: "yi",
    name: "Yi (01.AI)",
  },
  {
    id: "falcon",
    name: "Falcon 3 (TII)",
  },
];
