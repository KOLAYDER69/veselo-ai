# Live Model Catalog

> Snapshot of the public catalog [`GET https://veselo.ai/v1/models`](https://veselo.ai/v1/models) synced on **2026-12-31**.
> Live pricing and real-time availability are served directly at [veselo.ai/en/models](https://veselo.ai/en/models) and via `GET /v1/models` (no authentication required).
> **Open Dataset:** [`datasets/models-catalog.csv`](../datasets/models-catalog.csv) · [`datasets/models-catalog.json`](../datasets/models-catalog.json) · [`datasets/benchmark-summary.md`](../datasets/benchmark-summary.md)

## Catalog Summary

| Category | Models | REST Endpoint |
|---|---:|---|
| Text LLMs | 144 (11 uncensored, 9 ZDR) | `POST /v1/chat/completions`, `POST /v1/messages` |
| Image Generation | 30 | `POST /v1/images/generations` |
| Video Generation | 39 | `POST /v1/videos` + `GET /v1/videos/{id}` |
| Text-to-Speech (TTS) | 48 | `POST /v1/audio/speech` |
| Music Generation | 9 | `POST /v1/audio/music` |
| Speech-to-Text (STT) | 24 | `POST /v1/audio/transcriptions` |
| Embeddings | 8 | `POST /v1/embeddings` |
| Rerank | 4 | `POST /v1/rerank` |
| **Total** | **306** (40 vendors) | **Base URL: `https://veselo.ai/v1`** |

### Vendor Coverage Note

- Active text LLM families include **DeepSeek, Qwen (Alibaba), Z.ai (GLM), Moonshot AI (Kimi), xAI (Grok), Mistral AI, MiniMax, Amazon (Ergo), Meta Llama, Cohere, Tencent Hunyuan**, and more.
- Proprietary text LLMs from **OpenAI (GPT text), Anthropic (Claude text), and Google (Gemini text)** are not sold through `/v1/models`. OpenAI and Google **media models** (GPT Image, Nano Banana, Whisper, GPT Transcribe, OpenAI TTS, Gemini TTS, Lyria) are available, and the Anthropic `/v1/messages` protocol + OAuth 2.1 MCP server integrate seamlessly with Claude Code, Claude, ChatGPT, and Cursor.

## Text LLMs (144)

| Model | ID | Vendor | Context | Billing Unit | Capabilities |
|---|---|---|---:|---|---|
| Amazon Ergo 1.0 | `amazon/ergo-1.0` | Amazon | 1.0M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Ergo Uncensored | `amazon/ergo-uncensored` | Amazon | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, tools, reasoning, JSON, prompt-cache |
| Claude Fable 5 | `anthropic/claude-fable-5` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Fable 5.1 | `anthropic/claude-fable-5-1` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Fable 5.2 | `anthropic/claude-fable-5-2` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Haiku 4.5 | `anthropic/claude-haiku-4-5` | Anthropic | 200K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Haiku 5.5 | `anthropic/claude-haiku-5-5` | Anthropic | 200K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Opus 4.5 | `anthropic/claude-opus-4-5` | Anthropic | 200K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Opus 4.6 | `anthropic/claude-opus-4-6` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Opus 4.7 | `anthropic/claude-opus-4-7` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Opus 4.8 | `anthropic/claude-opus-4-8` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Opus 5 | `anthropic/claude-opus-5` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Opus 5.5 | `anthropic/claude-opus-5-5` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Opus 5.6 | `anthropic/claude-opus-5-6` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Sonnet 4.6 | `anthropic/claude-sonnet-4-6` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Sonnet 5 | `anthropic/claude-sonnet-5` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Sonnet 5.5 | `anthropic/claude-sonnet-5-5` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Claude Sonnet 5.6 | `anthropic/claude-sonnet-5-6` | Anthropic | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Dola Seed SC | `bytedance/dola-seed-sc` | ByteDance | — | per 1M tokens (prompt caching) | tools, prompt-cache |
| Command A | `cohere/command-a-03-2025` | Cohere | 256K | per 1M tokens | — |
| DeepSeek V4 Flash | `deepseek/deepseek-v4-flash` | DeepSeek | 1M | per 1M tokens (prompt caching) | tools, reasoning, prompt-cache |
| DeepSeek V4 Flash 0731 | `deepseek/deepseek-v4-flash-0731` | DeepSeek | — | per 1M tokens (prompt caching) | prompt-cache |
| DeepSeek V4 Flash Vision Exp | `deepseek/deepseek-v4-flash-vision-exp` | DeepSeek | 1M | per 1M tokens (prompt caching) | vision, tools, prompt-cache |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro` | DeepSeek | 1M | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| DeepSeek V4 Pro 0813 | `deepseek/deepseek-v4-pro-0813` | DeepSeek | — | per 1M tokens (prompt caching) | prompt-cache |
| DeepSeek V4.1 Flash 1017 | `deepseek/deepseek-v4.1-flash` | DeepSeek | 1.0M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| DeepSeek V4.1 Flash 1017 Uncensored | `deepseek/deepseek-v4.1-flash-1017-uncensored` | DeepSeek | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache, ZDR |
| DeepSeek V4.1 Flash 1214 | `deepseek/deepseek-v4.1-flash-1214` | DeepSeek | 1.0M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| DeepSeek V4.1 Flash 1214 Uncensored | `deepseek/deepseek-v4.1-flash-1214-uncensored` | DeepSeek | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache, ZDR |
| DeepSeek V4.1 Flash 1214 Express | `deepseek/deepseek-v4.1-flash-express` | DeepSeek | 1.0M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache, ZDR |
| DeepSeek V4.1 Flash 1214 Uncensored (Auto) | `deepseek/deepseek-v4.1-flash-uncensored` | DeepSeek | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache, ZDR |
| DeepSeek V4.1 Flash 1214 Express Uncensored | `deepseek/deepseek-v4.1-flash-uncensored-express` | DeepSeek | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3 Flash | `google/gemini-3-flash` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3.1 Flash Lite | `google/gemini-3.1-flash-lite` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3.1 Pro | `google/gemini-3.1-pro` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3.5 Flash | `google/gemini-3.5-flash` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3.5 Flash Lite | `google/gemini-3.5-flash-lite` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3.6 Flash | `google/gemini-3.6-flash` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3.7 Flash | `google/gemini-3.7-flash` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 3.8 Flash | `google/gemini-3.8-flash` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 4 Argon | `google/gemini-4-argon` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 4 Carbon | `google/gemini-4-carbon` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 4 Hydrogen | `google/gemini-4-hydrogen` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini 4 Neon | `google/gemini-4-neon` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini Helium | `google/gemini-helium` | Google | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Gemini Pro Latest | `google/gemini-pro-latest` | Google | 1M | per 1M tokens | vision, tools, reasoning, JSON |
| Gemma 4 26B-A4B | `google/gemma-4-26b-a4b-it` | Google | 262K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Llama 3.3 70B | `meta-llama/llama-3.3-70b-instruct` | Meta Llama | 128K | per 1M tokens | — |
| Llama 4 Maverick | `meta-llama/llama-4-maverick-17b-128e-instruct-fp8` | Meta Llama | 1M | per 1M tokens | vision |
| Llama 4 Scout | `meta-llama/llama-4-scout-17b-16e-instruct` | Meta Llama | 10M | per 1M tokens | vision |
| MiniMax M2.7 | `minimax/minimax-m2.7` | MiniMax | — | per 1M tokens (prompt caching) | tools, prompt-cache |
| MiniMax M3 | `minimax/minimax-m3` | MiniMax | 1M | per 1M tokens (prompt caching) | tools, prompt-cache |
| MiniMax M3.1 Flash | `minimax/minimax-m3.1-flash` | MiniMax | 1.0M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Mistral Large 3 | `mistralai/mistral-large-3` | Mistral AI | 262K | per 1M tokens (prompt caching) | vision, tools, JSON, prompt-cache |
| Mistral Large 4 | `mistralai/mistral-large-4` | Mistral AI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Mistral Medium 3 | `mistralai/mistral-medium-2505` | Mistral AI | 131K | per 1M tokens | vision, tools, JSON |
| Mistral Medium 3.5 | `mistralai/mistral-medium-3.5` | Mistral AI | 262K | per 1M tokens | vision, tools, reasoning, JSON |
| Mistral Small 3.1 | `mistralai/mistral-small-2503` | Mistral AI | 131K | per 1M tokens | vision, tools, JSON |
| Kimi K2.5 | `moonshotai/kimi-k2.5` | Moonshot AI (Kimi) | 262K | per 1M tokens (prompt caching) | tools, reasoning, prompt-cache |
| Kimi K2.6 | `moonshotai/kimi-k2.6` | Moonshot AI (Kimi) | 262K | per 1M tokens (prompt caching) | reasoning, prompt-cache |
| Kimi K2.7 Code | `moonshotai/kimi-k2.7-code` | Moonshot AI (Kimi) | 262K | per 1M tokens (prompt caching) | tools, reasoning, prompt-cache |
| Kimi K2.7 Code Highspeed | `moonshotai/kimi-k2.7-code-highspeed` | Moonshot AI (Kimi) | 262K | per 1M tokens (prompt caching) | tools, reasoning, prompt-cache |
| Kimi K3 | `moonshotai/kimi-k3` | Moonshot AI (Kimi) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Kimi K3.1 Pro | `moonshotai/kimi-k3.1-pro` | Moonshot AI (Kimi) | 1.0M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Kimi K3.1 Pro Fast | `moonshotai/kimi-k3.1-pro-fast` | Moonshot AI (Kimi) | 1.0M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Kimi K3.1 Pro Uncensored | `moonshotai/kimi-k3.1-pro-uncensored` | Moonshot AI (Kimi) | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache, ZDR |
| GPT-4.1 | `openai/gpt-4.1` | OpenAI | 1.0M | per 1M tokens (prompt caching) | vision, tools, JSON, prompt-cache |
| GPT-4.1 Mini | `openai/gpt-4.1-mini` | OpenAI | 1.0M | per 1M tokens (prompt caching) | vision, tools, JSON, prompt-cache |
| GPT-4.1 Nano | `openai/gpt-4.1-nano` | OpenAI | 1.0M | per 1M tokens (prompt caching) | vision, tools, JSON, prompt-cache |
| GPT-4o | `openai/gpt-4o` | OpenAI | 128K | per 1M tokens (prompt caching) | vision, tools, JSON, prompt-cache |
| GPT-5 | `openai/gpt-5` | OpenAI | 400K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5 Mini | `openai/gpt-5-mini` | OpenAI | 400K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5 Nano | `openai/gpt-5-nano` | OpenAI | 400K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5.1 | `openai/gpt-5.1` | OpenAI | 400K | per 1M tokens | vision, tools, reasoning, JSON |
| GPT-5.2 | `openai/gpt-5.2` | OpenAI | 400K | per 1M tokens | vision, tools, reasoning, JSON |
| GPT-5.4 | `openai/gpt-5.4` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5.4 Mini | `openai/gpt-5.4-mini` | OpenAI | 400K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5.4 Nano | `openai/gpt-5.4-nano` | OpenAI | 400K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5.5 | `openai/gpt-5.5` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5.6 Luna | `openai/gpt-5.6-luna` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5.6 Sol | `openai/gpt-5.6-sol` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-5.6 Terra | `openai/gpt-5.6-terra` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6 Astra | `openai/gpt-6-astra` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6 Luna | `openai/gpt-6-luna` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6 Sol | `openai/gpt-6-sol` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6.1 Sol | `openai/gpt-6.1-sol` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6.1 Terra | `openai/gpt-6.1-terra` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6.2 Astra | `openai/gpt-6.2-astra` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GPT-6.3 Astra | `openai/gpt-6.3-astra` | OpenAI | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Qwen3.5 122B-A10B | `qwen/qwen3.5-122b-a10b` | Qwen (Alibaba) | — | per 1M tokens | — |
| Qwen3.5 27B | `qwen/qwen3.5-27b` | Qwen (Alibaba) | 262K | per 1M tokens | vision, tools, JSON |
| Qwen3.5 35B-A3B | `qwen/qwen3.5-35b-a3b` | Qwen (Alibaba) | 262K | per 1M tokens | vision, tools, JSON |
| Qwen3.5 397B-A17B | `qwen/qwen3.5-397b-a17b` | Qwen (Alibaba) | 262K | per 1M tokens | vision, tools, reasoning, JSON |
| Qwen3.5 Flash | `qwen/qwen3.5-flash` | Qwen (Alibaba) | — | per 1M tokens (prompt caching) | prompt-cache |
| Qwen3.5 Plus | `qwen/qwen3.5-plus` | Qwen (Alibaba) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Qwen3.6 27B | `qwen/qwen3.6-27b` | Qwen (Alibaba) | 262K | per 1M tokens | vision, tools, JSON |
| Qwen3.6 35B-A3B | `qwen/qwen3.6-35b-a3b` | Qwen (Alibaba) | 262K | per 1M tokens | vision, tools |
| Qwen3.6 Flash | `qwen/qwen3.6-flash` | Qwen (Alibaba) | 1M | per 1M tokens (prompt caching) | vision, tools, JSON, prompt-cache |
| Qwen3.6 Plus | `qwen/qwen3.6-plus` | Qwen (Alibaba) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Qwen3.7 Max | `qwen/qwen3.7-max` | Qwen (Alibaba) | 1M | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| Qwen3.8 27B Uncensored | `qwen/qwen3.8-27b-uncensored` | Qwen (Alibaba) | 524K | per 1M tokens (prompt caching) | uncensored 18+, tools, reasoning, JSON, prompt-cache, ZDR |
| Qwen3.8 Max | `qwen/qwen3.8-max` | Qwen (Alibaba) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Qwen4 35B A3B Uncensored | `qwen/qwen4-35b-a3b-uncensored` | Qwen (Alibaba) | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache, ZDR |
| Qwen4 Max | `qwen/qwen4-max` | Qwen (Alibaba) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Hy-MT2 Lite | `tencent/hy-mt2-lite` | Tencent (Hunyuan) | 8K | per 1M tokens | — |
| Hy-MT2 Plus | `tencent/hy-mt2-plus` | Tencent (Hunyuan) | 8K | per 1M tokens | — |
| Hy-MT2 Pro | `tencent/hy-mt2-pro` | Tencent (Hunyuan) | 8K | per 1M tokens | — |
| Tencent Hy3 | `tencent/hy3` | Tencent (Hunyuan) | 256K | per 1M tokens (prompt caching) | tools, reasoning, prompt-cache |
| Tencent Hy4 Preview | `tencent/hy4-preview` | Tencent (Hunyuan) | 1M | per 1M tokens (prompt caching) | prompt-cache |
| Grok 4.1 Fast (Non-Reasoning) | `x-ai/grok-4-1-fast-non-reasoning` | xAI (Grok) | 2M | per 1M tokens | tools |
| Grok 4.1 Fast | `x-ai/grok-4-1-fast-reasoning` | xAI (Grok) | 2M | per 1M tokens | tools, reasoning |
| Grok 4.20 (Non-Reasoning) | `x-ai/grok-4.20-0309-non-reasoning` | xAI (Grok) | 1M | per 1M tokens (prompt caching) | vision, tools, JSON, prompt-cache |
| Grok 4.20 Reasoning | `x-ai/grok-4.20-0309-reasoning` | xAI (Grok) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Grok 4.3 | `x-ai/grok-4.3` | xAI (Grok) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Grok 4.6 | `x-ai/grok-4.6` | xAI (Grok) | 500K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| Grok 4.7 | `x-ai/grok-4.7` | xAI (Grok) | 500K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GLM-3 Turbo | `z-ai/glm-3-turbo` | Z.ai (GLM) | — | per 1M tokens | — |
| GLM-4 | `z-ai/glm-4` | Z.ai (GLM) | — | per 1M tokens | — |
| GLM-4 Air | `z-ai/glm-4-air` | Z.ai (GLM) | — | per 1M tokens | — |
| GLM-4 AirX | `z-ai/glm-4-airx` | Z.ai (GLM) | — | per 1M tokens | — |
| GLM-4 Long | `z-ai/glm-4-long` | Z.ai (GLM) | — | per 1M tokens | — |
| GLM-4 Plus | `z-ai/glm-4-plus` | Z.ai (GLM) | — | per 1M tokens | — |
| GLM-4.5 | `z-ai/glm-4.5` | Z.ai (GLM) | 128K | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-4.5 Air | `z-ai/glm-4.5-air` | Z.ai (GLM) | 128K | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-4.5 AirX | `z-ai/glm-4.5-airx` | Z.ai (GLM) | — | per 1M tokens (prompt caching) | prompt-cache |
| GLM-4.5 X | `z-ai/glm-4.5-x` | Z.ai (GLM) | — | per 1M tokens (prompt caching) | prompt-cache |
| GLM-4.6 | `z-ai/glm-4.6` | Z.ai (GLM) | 200K | per 1M tokens (prompt caching) | reasoning, prompt-cache |
| GLM-4.7 | `z-ai/glm-4.7` | Z.ai (GLM) | 200K | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-4.7 FlashX | `z-ai/glm-4.7-flashx` | Z.ai (GLM) | 200K | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-4V | `z-ai/glm-4v` | Z.ai (GLM) | — | per 1M tokens | vision |
| GLM-4V Plus | `z-ai/glm-4v-plus` | Z.ai (GLM) | — | per 1M tokens | vision |
| GLM-5 | `z-ai/glm-5` | Z.ai (GLM) | 200K | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-5 Turbo | `z-ai/glm-5-turbo` | Z.ai (GLM) | 200K | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-5.1 | `z-ai/glm-5.1` | Z.ai (GLM) | 200K | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-5.2 | `z-ai/glm-5.2` | Z.ai (GLM) | 1M | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-5.3 | `z-ai/glm-5.3` | Z.ai (GLM) | 1M | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM-5.3 Flash | `z-ai/glm-5.3-flash` | Z.ai (GLM) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GLM 5.3 Flash Uncensored | `z-ai/glm-5.3-flash-uncensored` | Z.ai (GLM) | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache, ZDR |
| GLM-5.3 FlashX | `z-ai/glm-5.3-flashx` | Z.ai (GLM) | 1M | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |
| GLM 5.3 Uncensored | `z-ai/glm-5.3-uncensored` | Z.ai (GLM) | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, tools, reasoning, JSON, prompt-cache, ZDR |
| GLM-5.4 | `z-ai/glm-5.4` | Z.ai (GLM) | 1M | per 1M tokens (prompt caching) | tools, reasoning, JSON, prompt-cache |
| GLM 5.4 Uncensored | `z-ai/glm-5.4-uncensored` | Z.ai (GLM) | 1.0M | per 1M tokens (prompt caching) | uncensored 18+, vision, tools, reasoning, JSON, prompt-cache |
| GLM-5V Turbo | `z-ai/glm-5v-turbo` | Z.ai (GLM) | 200K | per 1M tokens (prompt caching) | vision, tools, reasoning, JSON, prompt-cache |

## Image Generation (30)

| Model | ID | Vendor | Billing Unit |
|---|---|---|---|
| Z-Image Turbo | `alibaba/z-image-turbo` | Alibaba | per image |
| FLUX.2 Klein 9B | `bfl/flux-2-klein` | Bfl | per image |
| FLUX.2 Max | `bfl/flux-2-max` | Bfl | per image |
| FLUX.2 Pro | `bfl/flux-2-pro` | Bfl | per image |
| FLUX 3.1 | `bfl/flux-3.1` | Bfl | per image |
| FLUX 3.1 Fast | `bfl/flux-3.1-fast` | Bfl | per image |
| FLUX.1 Kontext Pro | `bfl/flux-kontext-pro` | Bfl | per image |
| Seedream 5.5 | `bytedance/seedream-5.5` | ByteDance | per image |
| Seedream 5.5 Uncensored | `bytedance/seedream-5.5-uncensored` | ByteDance | per image |
| Nano Banana | `google/nano-banana` | Google | per image |
| Nano Banana 2 | `google/nano-banana-2` | Google | per image |
| Nano Banana 2 Lite | `google/nano-banana-2-lite` | Google | per image |
| Nano Banana 2.1 | `google/nano-banana-2.1` | Google | per image |
| Nano Banana 3 | `google/nano-banana-3` | Google | per image |
| Nano Banana Pro | `google/nano-banana-pro` | Google | per image |
| Ideogram 4.6 | `ideogram/ideogram-4.6` | Ideogram | per image |
| Krea 3 | `krea/krea-3` | Krea | per image |
| Kling Image 4.0 | `kwaivgi/kling-image-4.0` | Kling (Kuaishou) | per image |
| Muse Image 2 | `meta/muse-image-2` | Meta | per image |
| GPT Image 2 | `openai/gpt-image-2` | OpenAI | per image |
| GPT Image 2.5 Flare | `openai/gpt-image-2.5-flare` | OpenAI | per image |
| GPT Image 2.5 Sunburst | `openai/gpt-image-2.5-sunburst` | OpenAI | per image |
| GPT Image 2.6 Flare | `openai/gpt-image-2.6-flare` | OpenAI | per image |
| GPT Image 2.6 Sunburst | `openai/gpt-image-2.6-sunburst` | OpenAI | per image |
| Qwen Image 2.0 | `qwen/qwen-image-2.0` | Qwen (Alibaba) | per image |
| Qwen Image 3.0 | `qwen/qwen-image-3.0` | Qwen (Alibaba) | per image |
| Qwen Image 3.5 | `qwen/qwen-image-3.5` | Qwen (Alibaba) | per image |
| Recraft V4.1 | `recraft/recraft-4.1` | Recraft | per image |
| Grok Imagine | `x-ai/grok-imagine` | xAI (Grok) | per image |
| Grok Imagine 2.0 | `x-ai/grok-imagine-2` | xAI (Grok) | per image |

## Video Generation (39)

| Model | ID | Vendor | Billing Unit |
|---|---|---|---|
| HappyWan | `alibaba/happywan` | Alibaba | per video |
| HappyWan Prime | `alibaba/happywan-prime` | Alibaba | per video |
| Wan 2.6 | `alibaba/wan-2.6` | Alibaba | per video |
| Wan 2.7 | `alibaba/wan-2.7` | Alibaba | per video |
| Wan 3.0 | `alibaba/wan-3.0` | Alibaba | per video |
| Wan 3.0 Prime | `alibaba/wan-3.0-prime` | Alibaba | per video |
| Wan 3.0 Prime Uncensored | `alibaba/wan-3.0-prime-uncensored` | Alibaba | per video |
| FLUX 3.1 Video | `bfl/flux-3.1-video` | Bfl | per video |
| Seedance 2.0 | `bytedance/seedance-2.0` | ByteDance | per video |
| Seedance 2.0 Fast | `bytedance/seedance-2.0-fast` | ByteDance | per video |
| Seedance 2.0 Mini | `bytedance/seedance-2.0-mini` | ByteDance | per video |
| Seedance 2.5 | `bytedance/seedance-2.5` | ByteDance | per video |
| Seedance 2.5 Flash | `bytedance/seedance-2.5-flash` | ByteDance | per video |
| Seedance 2.5 Uncensored | `bytedance/seedance-2.5-uncensored` | ByteDance | per video |
| Seedance 2.6 | `bytedance/seedance-2.6` | ByteDance | per video |
| Seedance 2.6 Flash | `bytedance/seedance-2.6-flash` | ByteDance | per video |
| Veo 3.1 | `google/veo-3.1` | Google | per video |
| Veo 3.1 Fast | `google/veo-3.1-fast` | Google | per video |
| Veo 3.1 Lite | `google/veo-3.1-lite` | Google | per video |
| Kling 2.6 | `kwaivgi/kling-2.6` | Kling (Kuaishou) | per video |
| Kling 3.0 | `kwaivgi/kling-3.0` | Kling (Kuaishou) | per video |
| Kling 3.0 Omni | `kwaivgi/kling-3.0-omni` | Kling (Kuaishou) | per video |
| Kling 3.0 Turbo | `kwaivgi/kling-3.0-turbo` | Kling (Kuaishou) | per video |
| Kling 4.0 | `kwaivgi/kling-4.0` | Kling (Kuaishou) | per video |
| Kling 4.0 Flash | `kwaivgi/kling-4.0-flash` | Kling (Kuaishou) | per video |
| Kling 4.5 Preview | `kwaivgi/kling-4.5-preview` | Kling (Kuaishou) | per video |
| Kling O1 | `kwaivgi/kling-o1` | Kling (Kuaishou) | per video |
| Kling O3 | `kwaivgi/kling-o3` | Kling (Kuaishou) | per video |
| LTX 2.5 Fast | `lightricks/ltx-2.5` | Lightricks | per video |
| Muse Video 2 | `meta/muse-video-2` | Meta | per video |
| MiniMax H3 | `minimax/minimax-h3` | MiniMax | per video |
| MiniMax H3 Max | `minimax/minimax-h3-max` | MiniMax | per video |
| MiniMax H3 Max Turbo | `minimax/minimax-h3-max-turbo` | MiniMax | per video |
| MiniMax H3 Uncensored | `minimax/minimax-h3-uncensored` | MiniMax | per video |
| PixVerse v7 | `pixverse/pixverse-v7` | Pixverse | per video |
| MAGI-2 | `sand-ai/magi-2` | Sand AI | per video |
| MAGI-2.5 | `sand-ai/magi-2.5` | Sand AI | per video |
| Grok Video 1.0 | `x-ai/grok-video-1.0` | xAI (Grok) | per video |
| Grok Video 1.5 | `x-ai/grok-video-1.5` | xAI (Grok) | per video |

## Text-to-Speech (TTS) (48)

| Model | ID | Vendor | Billing Unit |
|---|---|---|---|
| Amazon Polly Generative | `amazon/polly-generative` | Amazon | per 1K chars |
| Amazon Polly Long-Form | `amazon/polly-long-form` | Amazon | per 1K chars |
| Amazon Polly Neural | `amazon/polly-neural` | Amazon | per 1K chars |
| Amazon Polly Standard | `amazon/polly-standard` | Amazon | per 1K chars |
| Seed Audio 1.5 | `bytedance/seed-audio-1.5` | ByteDance | per clip |
| Seed TTS 3.0 | `bytedance/seed-tts-3.0` | ByteDance | per clip |
| Cartesia Sonic 3 | `cartesia/sonic-3` | Cartesia | per 1K chars |
| Cartesia Sonic 3.5 | `cartesia/sonic-3.5` | Cartesia | per 1K chars |
| Cartesia Sonic 3.6 | `cartesia/sonic-3.6` | Cartesia | per 1K chars |
| Deepgram Aura | `deepgram/aura` | Deepgram | per 1K chars |
| Deepgram Aura-2 | `deepgram/aura-2` | Deepgram | per 1K chars |
| Eleven Flash v2 | `elevenlabs/eleven-flash-v2` | ElevenLabs | per 1K chars |
| Eleven Flash v2.5 | `elevenlabs/eleven-flash-v2.5` | ElevenLabs | per 1K chars |
| Eleven Multilingual v2 | `elevenlabs/eleven-multilingual-v2` | ElevenLabs | per 1K chars |
| Eleven Turbo v2 | `elevenlabs/eleven-turbo-v2` | ElevenLabs | per 1K chars |
| Eleven Turbo v2.5 | `elevenlabs/eleven-turbo-v2.5` | ElevenLabs | per 1K chars |
| Eleven v3 | `elevenlabs/eleven-v3` | ElevenLabs | per 1K chars |
| Eleven v4 | `elevenlabs/eleven-v4` | ElevenLabs | per 1K chars |
| Eleven v4 Turbo | `elevenlabs/eleven-v4-turbo` | ElevenLabs | per 1K chars |
| Fish Audio Drama 3 | `fishaudio/drama-3` | Fish Audio | per 1K chars |
| Fish Audio S1 | `fishaudio/s1` | Fish Audio | per 1K chars |
| Fish Audio S2 Pro | `fishaudio/s2-pro` | Fish Audio | per 1K chars |
| Fish Audio S2.1 Pro | `fishaudio/s2.1-pro` | Fish Audio | per 1K chars |
| Fish Audio S3 Pro | `fishaudio/s3-pro` | Fish Audio | per 1K chars |
| Gemini 2.5 Flash TTS | `google/gemini-2.5-flash-tts` | Google | per clip |
| Gemini 2.5 Pro TTS | `google/gemini-2.5-pro-tts` | Google | per clip |
| Gemini 3.1 Flash TTS | `google/gemini-3.1-flash-tts` | Google | per clip |
| Gemini 3.8 Flash Lite TTS | `google/gemini-3.8-flash-lite-tts` | Google | per clip |
| Gemini 3.8 Flash TTS | `google/gemini-3.8-flash-tts` | Google | per clip |
| Kokoro 82M | `hexgrad/kokoro-82m` | Hexgrad | per 1K chars |
| Inworld TTS-2 | `inworld/inworld-tts-2` | Inworld AI | per 1K chars |
| Inworld TTS-2 Flash | `inworld/inworld-tts-2-flash` | Inworld AI | per 1K chars |
| MiniMax Speech-01 HD | `minimax/speech-01-hd` | MiniMax | per 1K chars |
| MiniMax Speech-01 Turbo | `minimax/speech-01-turbo` | MiniMax | per 1K chars |
| MiniMax Speech-02 HD | `minimax/speech-02-hd` | MiniMax | per 1K chars |
| MiniMax Speech-02 Turbo | `minimax/speech-02-turbo` | MiniMax | per 1K chars |
| MiniMax Speech 2.6 HD | `minimax/speech-2.6-hd` | MiniMax | per 1K chars |
| MiniMax Speech 2.6 Turbo | `minimax/speech-2.6-turbo` | MiniMax | per 1K chars |
| MiniMax Speech 2.8 HD | `minimax/speech-2.8-hd` | MiniMax | per 1K chars |
| MiniMax Speech 2.8 Turbo | `minimax/speech-2.8-turbo` | MiniMax | per 1K chars |
| OpenAI TTS-1 | `openai/tts-1` | OpenAI | per 1K chars |
| OpenAI TTS-1 HD | `openai/tts-1-hd` | OpenAI | per 1K chars |
| Qwen Audio 3.1 TTS | `qwen/qwen-audio-3.1-tts` | Qwen (Alibaba) | per clip |
| Qwen3-TTS 1.7B | `qwen/qwen3-tts` | Qwen (Alibaba) | per clip |
| Chatterbox Multilingual | `resemble/chatterbox-tts` | Resemble | per clip |
| Soniox TTS v2 | `soniox/tts-rt-v2` | Soniox | per 1K chars |
| Sprag Chorus | `sprag/chorus` | Sprag | per 1K chars |
| Grok TTS | `x-ai/grok-tts` | xAI (Grok) | per 1K chars |

## Music Generation (9)

| Model | ID | Vendor | Billing Unit |
|---|---|---|---|
| ACE-Step 1.5 | `ace-step/ace-step-1.5` | Ace Step | per track |
| ElevenLabs Music | `elevenlabs/music` | ElevenLabs | per track |
| ElevenLabs Music v2.5 | `elevenlabs/music-2.5` | ElevenLabs | per track |
| Lyria 3.5 | `google/lyria-3.5` | Google | per track |
| Lyria 4 | `google/lyria-4` | Google | per track |
| MiniMax Music 3 | `minimax/music-3` | MiniMax | per track |
| Mureka 9.5 | `mureka/mureka-9.5` | Mureka | per track |
| Stable Audio 3 | `stability/stable-audio-3` | Stability | per track |
| Suno v6 | `suno/suno-v6` | Suno | per request |

## Speech-to-Text (STT) (24)

| Model | ID | Vendor | Billing Unit |
|---|---|---|---|
| GigaAM v4 | `ai-sage/gigaam-v4` | Ai Sage | per audio minute |
| Amazon Transcribe | `amazon/transcribe` | Amazon | per audio minute |
| AssemblyAI Universal-2 | `assemblyai/universal-2` | AssemblyAI | per audio minute |
| AssemblyAI Universal-3.5 Pro | `assemblyai/universal-3.5-pro` | AssemblyAI | per audio minute |
| Cartesia Ink Whisper | `cartesia/ink-whisper` | Cartesia | per audio minute |
| Deepgram Base | `deepgram/base` | Deepgram | per audio minute |
| Deepgram Enhanced | `deepgram/enhanced` | Deepgram | per audio minute |
| Deepgram Nova | `deepgram/nova` | Deepgram | per audio minute |
| Deepgram Nova-2 | `deepgram/nova-2` | Deepgram | per audio minute |
| Deepgram Nova-3 | `deepgram/nova-3` | Deepgram | per audio minute |
| ElevenLabs Scribe v2 | `elevenlabs/scribe-v2` | ElevenLabs | per audio minute |
| ElevenLabs Scribe v3 | `elevenlabs/scribe-v3` | ElevenLabs | per audio minute |
| Fish Audio Transcribe 1 | `fishaudio/transcribe-1` | Fish Audio | per audio minute |
| Gemini 2.5 Flash | `google/gemini-2.5-flash` | Google | per audio minute |
| Gemini 3.5 Transcribe | `google/gemini-3.5-transcribe` | Google | per audio minute |
| Inworld STT-1 | `inworld/inworld-stt-1` | Inworld AI | per audio minute |
| Whisper Large v3 | `openai/whisper-large-v3` | OpenAI | per audio minute |
| Whisper Large v3 Turbo | `openai/whisper-large-v3-turbo` | OpenAI | per audio minute |
| Qwen3-ASR 1.7B | `qwen/qwen3-asr-1.7b` | Qwen (Alibaba) | per audio minute |
| Qwen3-ASR Flash | `qwen/qwen3-asr-flash` | Qwen (Alibaba) | per audio minute |
| Qwen3-ASR Flash Filetrans | `qwen/qwen3-asr-flash-filetrans` | Qwen (Alibaba) | per audio minute |
| Soniox STT v5 | `soniox/stt-async-v5` | Soniox | per audio minute |
| Soniox STT v6 | `soniox/stt-async-v6` | Soniox | per audio minute |
| Grok STT | `x-ai/grok-stt` | xAI (Grok) | per audio minute |

## Embeddings (8)

| Model | ID | Vendor | Billing Unit |
|---|---|---|---|
| Cohere Embed English v3 | `cohere/embed-english-v3.0` | Cohere | per 1M tokens |
| Cohere Embed Multilingual v3 | `cohere/embed-multilingual-v3.0` | Cohere | per 1M tokens |
| Cohere Embed v4 | `cohere/embed-v4.0` | Cohere | per 1M tokens |
| Gemini Embedding 001 | `google/gemini-embedding-001` | Google | per 1M tokens |
| Gemini Embedding 2 Preview | `google/gemini-embedding-2-preview` | Google | per 1M tokens |
| OpenAI Text Embedding 3 Large | `openai/text-embedding-3-large` | OpenAI | per 1M tokens |
| OpenAI Text Embedding 3 Small | `openai/text-embedding-3-small` | OpenAI | per 1M tokens |
| OpenAI Ada 002 Embedding | `openai/text-embedding-ada-002` | OpenAI | per 1M tokens |

## Rerank (4)

| Model | ID | Vendor | Billing Unit |
|---|---|---|---|
| Cohere Rerank v4 Fast | `cohere/rerank-v4.0-fast` | Cohere | per 1K searches |
| Cohere Rerank v4 Pro | `cohere/rerank-v4.0-pro` | Cohere | per 1K searches |
| Cohere Rerank v5 Fast | `cohere/rerank-v5.0-fast` | Cohere | per 1M tokens |
| Cohere Rerank v5 Pro | `cohere/rerank-v5.0-pro` | Cohere | per 1M tokens |

## Checking Live Pricing Programmatically

Fetch live unit rates for every model at runtime without authentication:

```bash
curl -s https://veselo.ai/v1/models | jq '.data[] | {id, type, context_length}'
```

---

← [Previous: Unified API Gateway](02-api-gateway.md) · [Next: Uncensored Models →](04-uncensored-models.md)
