# Каталог моделей и цены API в рублях

> Снимок публичного каталога [`GET https://veselo.ai/v1/models`](https://veselo.ai/v1/models) на **2026-12-24**.
> Актуальные цены в реальном времени всегда доступны на [veselo.ai/models](https://veselo.ai/models) и через API без авторизации.
> **Открытый датасет и бенчмарк (EN + RU):** [`datasets/models-catalog.csv`](../datasets/models-catalog.csv) · [`datasets/models-catalog.json`](../datasets/models-catalog.json) · [`datasets/benchmark-summary.md`](../datasets/benchmark-summary.md)

## Сводка по каталогу

| Категория | Моделей | Эндпоинт API | Хаб на сайте |
|---|---:|---|---|
| Текстовые модели (LLM) | 89 (вкл. 11 без цензуры, 9 с ZDR) | `POST /v1/chat/completions`, `POST /v1/messages` | [veselo.ai/models/llm-api](https://veselo.ai/models/llm-api) |
| Генерация изображений | 16 | `POST /v1/images/generations` | [veselo.ai/models/generaciya-izobrazhenij-api](https://veselo.ai/models/generaciya-izobrazhenij-api) |
| Генерация видео | 28 | `POST /v1/videos` + `GET /v1/videos/{id}` | [veselo.ai/models/generaciya-video-api](https://veselo.ai/models/generaciya-video-api) |
| Озвучка текста (TTS) | 45 | `POST /v1/audio/speech` | [veselo.ai/models/ozvuchka-teksta-api](https://veselo.ai/models/ozvuchka-teksta-api) |
| Генерация музыки | 3 | `POST /v1/audio/music` | [veselo.ai/studio/music](https://veselo.ai/studio/music) |
| Распознавание речи (STT) | 21 | `POST /v1/audio/transcriptions` | [veselo.ai/models/raspoznavanie-rechi-api](https://veselo.ai/models/raspoznavanie-rechi-api) |
| Эмбеддинги | 3 | `POST /v1/embeddings` | [veselo.ai/models/embeddings-api](https://veselo.ai/models/embeddings-api) |
| Переранжирование (Rerank) | 4 | `POST /v1/rerank` | [veselo.ai/models/embeddings-api](https://veselo.ai/models/embeddings-api) |
| **Всего** | **209** (28 вендоров) | **Базовый адрес: `https://veselo.ai/v1`** | **[veselo.ai/models](https://veselo.ai/models)** |

### Важно о доступности вендоров

- В API доступны текстовые модели **DeepSeek, Qwen (Alibaba), Z.ai (GLM), Moonshot AI (Kimi), xAI (Grok), Mistral AI, MiniMax, Amazon (Ergo), Meta Llama, Cohere, Tencent Hunyuan, ByteDance** и другие.
- Проприетарные текстовые модели **OpenAI (GPT), Anthropic (Claude) и Google (Gemini)** не продаются через API из-за ограничений их правообладателей для РФ; при этом доступны **медиамодели OpenAI и Google** (GPT Image, Nano Banana, Whisper, GPT Transcribe, OpenAI TTS, Gemini TTS, Lyria 4/3.5), а также протокол **Anthropic `/v1/messages`** и **MCP-сервер** для подключения к Claude, ChatGPT и Claude Code.

## Текстовые модели (LLM) (89)

| Модель | ID | Вендор | Контекст | Цена в ₽ (вход / выход) | Возможности |
|---|---|---|---:|---|---|
| [DeepSeek V4.1 Flash 1017](https://veselo.ai/models/deepseek/deepseek-v4.1-flash) | `deepseek/deepseek-v4.1-flash` | DeepSeek | 1,0M | 1,61 ₽ / 10,30 ₽ за 1 млн токенов (кэш 0,23 ₽) | vision, tools, reasoning, JSON, кэш |
| [MiniMax M3.1 Flash](https://veselo.ai/models/minimax/minimax-m3.1-flash) | `minimax/minimax-m3.1-flash` | MiniMax | 1,0M | 2,29 ₽ / 9,15 ₽ за 1 млн токенов (кэш 0,23 ₽) | vision, tools, reasoning, JSON, кэш |
| [DeepSeek V4.1 Flash 1214](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-1214) | `deepseek/deepseek-v4.1-flash-1214` | DeepSeek | 1,0M | 4,58 ₽ / 13,73 ₽ за 1 млн токенов (кэш 0,35 ₽) | vision, tools, reasoning, JSON, кэш |
| [Hy-MT2 Lite](https://veselo.ai/models/tencent/hy-mt2-lite) | `tencent/hy-mt2-lite` | Tencent (Hunyuan) | 8K | 5,04 ₽ / 20,25 ₽ за 1 млн токенов | — |
| [Qwen4 35B A3B без цензуры](https://veselo.ai/models/qwen/qwen4-35b-a3b-uncensored) | `qwen/qwen4-35b-a3b-uncensored` | Qwen (Alibaba) | 1,0M | 6,04 ₽ / 19,31 ₽ за 1 млн токенов (кэш 0,91 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш, ZDR |
| [GLM-4.7 FlashX](https://veselo.ai/models/z-ai/glm-4.7-flashx) | `z-ai/glm-4.7-flashx` | Z.ai (GLM) | 200K | 8,01 ₽ / 45,75 ₽ за 1 млн токенов (кэш 1,15 ₽) | tools, reasoning, JSON, кэш |
| [GLM-4 Air](https://veselo.ai/models/z-ai/glm-4-air) | `z-ai/glm-4-air` | Z.ai (GLM) | — | 8,17 ₽ / 8,17 ₽ за 1 млн токенов | — |
| [Hy-MT2 Plus](https://veselo.ai/models/tencent/hy-mt2-plus) | `tencent/hy-mt2-plus` | Tencent (Hunyuan) | 8K | 8,47 ₽ / 33,75 ₽ за 1 млн токенов | — |
| [Hy-MT2 Pro](https://veselo.ai/models/tencent/hy-mt2-pro) | `tencent/hy-mt2-pro` | Tencent (Hunyuan) | 8K | 8,47 ₽ / 33,75 ₽ за 1 млн токенов | — |
| [Mistral Small 3.1](https://veselo.ai/models/mistralai/mistral-small-2503) | `mistralai/mistral-small-2503` | Mistral AI | 131K | 11,44 ₽ / 34,32 ₽ за 1 млн токенов | vision, tools, JSON |
| [Qwen3.5 Flash](https://veselo.ai/models/qwen/qwen3.5-flash) | `qwen/qwen3.5-flash` | Qwen (Alibaba) | — | 11,44 ₽ / 45,75 ₽ за 1 млн токенов (кэш 1,15 ₽) | кэш |
| [DeepSeek V4.1 Flash 1214 без цензуры](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-1214-uncensored) | `deepseek/deepseek-v4.1-flash-1214-uncensored` | DeepSeek | 1,0M | 13,28 ₽ / 45,86 ₽ за 1 млн токенов (кэш 2,30 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш, ZDR |
| [DeepSeek V4.1 Flash 1214 без цензуры (авто)](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-uncensored) | `deepseek/deepseek-v4.1-flash-uncensored` | DeepSeek | 1,0M | 13,28 ₽ / 45,86 ₽ за 1 млн токенов (кэш 2,30 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш, ZDR |
| [DeepSeek V4.1 Flash 1214 Express без цензуры](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-uncensored-express) | `deepseek/deepseek-v4.1-flash-uncensored-express` | DeepSeek | 1,0M | 13,73 ₽ / 51,47 ₽ за 1 млн токенов (кэш 2,86 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш |
| [GLM 5.3 Flash без цензуры](https://veselo.ai/models/z-ai/glm-5.3-flash-uncensored) | `z-ai/glm-5.3-flash-uncensored` | Z.ai (GLM) | 1,0M | 14,48 ₽ / 60,34 ₽ за 1 млн токенов (кэш 3,02 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш, ZDR |
| [Tencent Hy3](https://veselo.ai/models/tencent/hy3) | `tencent/hy3` | Tencent (Hunyuan) | 256K | 15,10 ₽ / 60,39 ₽ за 1 млн токенов (кэш 3,78 ₽) | tools, reasoning, кэш |
| [GLM-4 Long](https://veselo.ai/models/z-ai/glm-4-long) | `z-ai/glm-4-long` | Z.ai (GLM) | — | 16,34 ₽ / 16,34 ₽ за 1 млн токенов | — |
| [GLM-5.3 Flash](https://veselo.ai/models/z-ai/glm-5.3-flash) | `z-ai/glm-5.3-flash` | Z.ai (GLM) | 1M | 17,16 ₽ / 57,19 ₽ за 1 млн токенов (кэш 3,44 ₽) | vision, tools, reasoning, JSON, кэш |
| [Dola Seed SC](https://veselo.ai/models/bytedance/dola-seed-sc) | `bytedance/dola-seed-sc` | ByteDance | — | 22,88 ₽ / 91,50 ₽ за 1 млн токенов (кэш 4,58 ₽) | tools, кэш |
| [Llama 4 Scout](https://veselo.ai/models/meta-llama/llama-4-scout-17b-16e-instruct) | `meta-llama/llama-4-scout-17b-16e-instruct` | Meta Llama | 10M | 22,88 ₽ / 89,22 ₽ за 1 млн токенов | vision |
| [Grok 4.1 Fast без рассуждений](https://veselo.ai/models/x-ai/grok-4-1-fast-non-reasoning) | `x-ai/grok-4-1-fast-non-reasoning` | xAI (Grok) | 2M | 22,88 ₽ / 57,19 ₽ за 1 млн токенов | tools |
| [Grok 4.1 Fast](https://veselo.ai/models/x-ai/grok-4-1-fast-reasoning) | `x-ai/grok-4-1-fast-reasoning` | xAI (Grok) | 2M | 22,88 ₽ / 57,19 ₽ за 1 млн токенов | tools, reasoning |
| [GLM-4.5 Air](https://veselo.ai/models/z-ai/glm-4.5-air) | `z-ai/glm-4.5-air` | Z.ai (GLM) | 128K | 22,88 ₽ / 125,82 ₽ за 1 млн токенов (кэш 3,44 ₽) | tools, reasoning, JSON, кэш |
| [Qwen3.8 27B без цензуры](https://veselo.ai/models/qwen/qwen3.8-27b-uncensored) | `qwen/qwen3.8-27b-uncensored` | Qwen (Alibaba) | 524K | 25,34 ₽ / 177,38 ₽ за 1 млн токенов (кэш 22,81 ₽) | без цензуры 18+, tools, reasoning, JSON, кэш, ZDR |
| [Llama 4 Maverick](https://veselo.ai/models/meta-llama/llama-4-maverick-17b-128e-instruct-fp8) | `meta-llama/llama-4-maverick-17b-128e-instruct-fp8` | Meta Llama | 1M | 28,60 ₽ / 114,38 ₽ за 1 млн токенов | vision |
| [Kimi K3.1 Pro](https://veselo.ai/models/moonshotai/kimi-k3.1-pro) | `moonshotai/kimi-k3.1-pro` | Moonshot AI (Kimi) | 1,0M | 28,60 ₽ / 285,94 ₽ за 1 млн токенов (кэш 17,16 ₽) | vision, tools, reasoning, JSON, кэш |
| [Qwen3.5 35B-A3B](https://veselo.ai/models/qwen/qwen3.5-35b-a3b) | `qwen/qwen3.5-35b-a3b` | Qwen (Alibaba) | 262K | 28,60 ₽ / 228,75 ₽ за 1 млн токенов | vision, tools, JSON |
| [Qwen3.6 Flash](https://veselo.ai/models/qwen/qwen3.6-flash) | `qwen/qwen3.6-flash` | Qwen (Alibaba) | 1M | 28,60 ₽ / 171,56 ₽ за 1 млн токенов (кэш 2,86 ₽) | vision, tools, JSON, кэш |
| [DeepSeek V4 Flash](https://veselo.ai/models/deepseek/deepseek-v4-flash) | `deepseek/deepseek-v4-flash` | DeepSeek | 1M | 34,32 ₽ / 137,25 ₽ за 1 млн токенов (кэш 0,69 ₽) | tools, reasoning, кэш |
| [DeepSeek V4 Flash Vision Exp](https://veselo.ai/models/deepseek/deepseek-v4-flash-vision-exp) | `deepseek/deepseek-v4-flash-vision-exp` | DeepSeek | 1M | 34,32 ₽ / 137,25 ₽ за 1 млн токенов (кэш 0,69 ₽) | vision, tools, кэш |
| [MiniMax M2.7](https://veselo.ai/models/minimax/minimax-m2.7) | `minimax/minimax-m2.7` | MiniMax | — | 34,32 ₽ / 137,25 ₽ за 1 млн токенов (кэш 6,87 ₽) | tools, кэш |
| [Qwen3.5 27B](https://veselo.ai/models/qwen/qwen3.5-27b) | `qwen/qwen3.5-27b` | Qwen (Alibaba) | 262K | 34,32 ₽ / 274,50 ₽ за 1 млн токенов | vision, tools, JSON |
| [DeepSeek V4.1 Flash 1017 без цензуры](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-1017-uncensored) | `deepseek/deepseek-v4.1-flash-1017-uncensored` | DeepSeek | 1,0M | 36,20 ₽ / 144,80 ₽ за 1 млн токенов (кэш 3,62 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш, ZDR |
| [GLM-5.3 FlashX](https://veselo.ai/models/z-ai/glm-5.3-flashx) | `z-ai/glm-5.3-flashx` | Z.ai (GLM) | 1M | 42,32 ₽ / 142,97 ₽ за 1 млн токенов (кэш 8,58 ₽) | vision, tools, reasoning, JSON, кэш |
| [Qwen3.6 35B-A3B](https://veselo.ai/models/qwen/qwen3.6-35b-a3b) | `qwen/qwen3.6-35b-a3b` | Qwen (Alibaba) | 262K | 42,89 ₽ / 257,34 ₽ за 1 млн токенов | vision, tools |
| [Mistral Medium 3](https://veselo.ai/models/mistralai/mistral-medium-2505) | `mistralai/mistral-medium-2505` | Mistral AI | 131K | 45,75 ₽ / 137,25 ₽ за 1 млн токенов | vision, tools, JSON |
| [Qwen3.5 122B-A10B](https://veselo.ai/models/qwen/qwen3.5-122b-a10b) | `qwen/qwen3.5-122b-a10b` | Qwen (Alibaba) | — | 45,75 ₽ / 366,00 ₽ за 1 млн токенов | — |
| [Qwen3.5 Plus](https://veselo.ai/models/qwen/qwen3.5-plus) | `qwen/qwen3.5-plus` | Qwen (Alibaba) | 1M | 45,75 ₽ / 274,50 ₽ за 1 млн токенов (кэш 4,58 ₽) | vision, tools, reasoning, JSON, кэш |
| [DeepSeek V4 Flash 0731](https://veselo.ai/models/deepseek/deepseek-v4-flash-0731) | `deepseek/deepseek-v4-flash-0731` | DeepSeek | — | 50,33 ₽ / 150,98 ₽ за 1 млн токенов (кэш 5,04 ₽) | кэш |
| [Mistral Large 3](https://veselo.ai/models/mistralai/mistral-large-3) | `mistralai/mistral-large-3` | Mistral AI | 262K | 57,19 ₽ / 171,56 ₽ за 1 млн токенов (кэш 5,72 ₽) | vision, tools, JSON, кэш |
| [Qwen3.6 Plus](https://veselo.ai/models/qwen/qwen3.6-plus) | `qwen/qwen3.6-plus` | Qwen (Alibaba) | 1M | 57,19 ₽ / 343,12 ₽ за 1 млн токенов (кэш 5,72 ₽) | vision, tools, reasoning, JSON, кэш |
| [GLM-4V Plus](https://veselo.ai/models/z-ai/glm-4v-plus) | `z-ai/glm-4v-plus` | Z.ai (GLM) | — | 65,36 ₽ / 65,36 ₽ за 1 млн токенов | vision |
| [MiniMax M3](https://veselo.ai/models/minimax/minimax-m3) | `minimax/minimax-m3` | MiniMax | 1M | 68,63 ₽ / 274,50 ₽ за 1 млн токенов (кэш 13,73 ₽) | tools, кэш |
| [Kimi K2.5](https://veselo.ai/models/moonshotai/kimi-k2.5) | `moonshotai/kimi-k2.5` | Moonshot AI (Kimi) | 262K | 68,63 ₽ / 343,12 ₽ за 1 млн токенов (кэш 11,44 ₽) | tools, reasoning, кэш |
| [Qwen3.5 397B-A17B](https://veselo.ai/models/qwen/qwen3.5-397b-a17b) | `qwen/qwen3.5-397b-a17b` | Qwen (Alibaba) | 262K | 68,63 ₽ / 411,75 ₽ за 1 млн токенов | vision, tools, reasoning, JSON |
| [Qwen3.6 27B](https://veselo.ai/models/qwen/qwen3.6-27b) | `qwen/qwen3.6-27b` | Qwen (Alibaba) | 262K | 68,63 ₽ / 68,63 ₽ за 1 млн токенов | vision, tools, JSON |
| [GLM-4.5](https://veselo.ai/models/z-ai/glm-4.5) | `z-ai/glm-4.5` | Z.ai (GLM) | 128K | 68,63 ₽ / 251,63 ₽ за 1 млн токенов (кэш 12,59 ₽) | tools, reasoning, JSON, кэш |
| [GLM-4.6](https://veselo.ai/models/z-ai/glm-4.6) | `z-ai/glm-4.6` | Z.ai (GLM) | 200K | 68,63 ₽ / 251,63 ₽ за 1 млн токенов (кэш 12,59 ₽) | reasoning, кэш |
| [GLM-4.7](https://veselo.ai/models/z-ai/glm-4.7) | `z-ai/glm-4.7` | Z.ai (GLM) | 200K | 68,63 ₽ / 251,63 ₽ за 1 млн токенов (кэш 12,59 ₽) | tools, reasoning, JSON, кэш |
| [DeepSeek V4.1 Flash 1214 Express](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-express) | `deepseek/deepseek-v4.1-flash-express` | DeepSeek | 1,0M | 78,20 ₽ / 312,77 ₽ за 1 млн токенов (кэш 1,57 ₽) | vision, tools, reasoning, JSON, кэш, ZDR |
| [Mistral Large 4](https://veselo.ai/models/mistralai/mistral-large-4) | `mistralai/mistral-large-4` | Mistral AI | 1M | 80,07 ₽ / 240,19 ₽ за 1 млн токенов (кэш 8,01 ₽) | vision, tools, reasoning, JSON, кэш |
| [Llama 3.3 70B](https://veselo.ai/models/meta-llama/llama-3.3-70b-instruct) | `meta-llama/llama-3.3-70b-instruct` | Meta Llama | 128K | 81,21 ₽ / 81,21 ₽ за 1 млн токенов | — |
| [GLM-4 Plus](https://veselo.ai/models/z-ai/glm-4-plus) | `z-ai/glm-4-plus` | Z.ai (GLM) | — | 81,70 ₽ / 81,70 ₽ за 1 млн токенов | — |
| [GLM-3 Turbo](https://veselo.ai/models/z-ai/glm-3-turbo) | `z-ai/glm-3-turbo` | Z.ai (GLM) | — | 81,71 ₽ / 81,71 ₽ за 1 млн токенов | — |
| [Tencent Hy4 Preview](https://veselo.ai/models/tencent/hy4-preview) | `tencent/hy4-preview` | Tencent (Hunyuan) | 1M | 95,39 ₽ / 286,05 ₽ за 1 млн токенов (кэш 4,81 ₽) | кэш |
| [Kimi K2.6](https://veselo.ai/models/moonshotai/kimi-k2.6) | `moonshotai/kimi-k2.6` | Moonshot AI (Kimi) | 262K | 108,66 ₽ / 457,50 ₽ за 1 млн токенов (кэш 18,30 ₽) | reasoning, кэш |
| [Kimi K2.7 Code](https://veselo.ai/models/moonshotai/kimi-k2.7-code) | `moonshotai/kimi-k2.7-code` | Moonshot AI (Kimi) | 262K | 108,66 ₽ / 457,50 ₽ за 1 млн токенов (кэш 21,74 ₽) | tools, reasoning, кэш |
| [Amazon Ergo 1.0](https://veselo.ai/models/amazon/ergo-1.0) | `amazon/ergo-1.0` | Amazon | 1,0M | 114,38 ₽ / 343,12 ₽ за 1 млн токенов (кэш 4,58 ₽) | vision, tools, reasoning, JSON, кэш |
| [Kimi K3.1 Pro Fast](https://veselo.ai/models/moonshotai/kimi-k3.1-pro-fast) | `moonshotai/kimi-k3.1-pro-fast` | Moonshot AI (Kimi) | 1,0M | 114,38 ₽ / 514,68 ₽ за 1 млн токенов (кэш 17,16 ₽) | vision, tools, reasoning, JSON, кэш |
| [GLM-5](https://veselo.ai/models/z-ai/glm-5) | `z-ai/glm-5` | Z.ai (GLM) | 200K | 114,38 ₽ / 366,00 ₽ за 1 млн токенов (кэш 22,88 ₽) | tools, reasoning, JSON, кэш |
| [GLM 5.3 без цензуры](https://veselo.ai/models/z-ai/glm-5.3-uncensored) | `z-ai/glm-5.3-uncensored` | Z.ai (GLM) | 1,0M | 120,67 ₽ / 241,33 ₽ за 1 млн токенов (кэш 18,10 ₽) | без цензуры 18+, tools, reasoning, JSON, кэш, ZDR |
| [GLM-4.5 AirX](https://veselo.ai/models/z-ai/glm-4.5-airx) | `z-ai/glm-4.5-airx` | Z.ai (GLM) | — | 125,82 ₽ / 514,68 ₽ за 1 млн токенов (кэш 25,17 ₽) | кэш |
| [Ergo без цензуры](https://veselo.ai/models/amazon/ergo-uncensored) | `amazon/ergo-uncensored` | Amazon | 1,0M | 132,74 ₽ / 401,82 ₽ за 1 млн токенов (кэш 39,82 ₽) | без цензуры 18+, tools, reasoning, JSON, кэш |
| [GLM-5 Turbo](https://veselo.ai/models/z-ai/glm-5-turbo) | `z-ai/glm-5-turbo` | Z.ai (GLM) | 200K | 137,25 ₽ / 457,50 ₽ за 1 млн токенов (кэш 27,45 ₽) | tools, reasoning, JSON, кэш |
| [GLM 5.4 без цензуры](https://veselo.ai/models/z-ai/glm-5.4-uncensored) | `z-ai/glm-5.4-uncensored` | Z.ai (GLM) | 1,0M | 137,25 ₽ / 251,63 ₽ за 1 млн токенов (кэш 18,30 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш |
| [GLM-5V Turbo](https://veselo.ai/models/z-ai/glm-5v-turbo) | `z-ai/glm-5v-turbo` | Z.ai (GLM) | 200K | 137,25 ₽ / 457,50 ₽ за 1 млн токенов (кэш 27,45 ₽) | vision, tools, reasoning, JSON, кэш |
| [Grok 4.20 без рассуждений](https://veselo.ai/models/x-ai/grok-4.20-0309-non-reasoning) | `x-ai/grok-4.20-0309-non-reasoning` | xAI (Grok) | 1M | 142,97 ₽ / 285,94 ₽ за 1 млн токенов (кэш 22,88 ₽) | vision, tools, JSON, кэш |
| [Grok 4.20 Reasoning](https://veselo.ai/models/x-ai/grok-4.20-0309-reasoning) | `x-ai/grok-4.20-0309-reasoning` | xAI (Grok) | 1M | 142,97 ₽ / 285,94 ₽ за 1 млн токенов (кэш 22,88 ₽) | vision, tools, reasoning, JSON, кэш |
| [Grok 4.3](https://veselo.ai/models/x-ai/grok-4.3) | `x-ai/grok-4.3` | xAI (Grok) | 1M | 142,97 ₽ / 285,94 ₽ за 1 млн токенов (кэш 22,88 ₽) | vision, tools, reasoning, JSON, кэш |
| [DeepSeek V4 Pro 0813](https://veselo.ai/models/deepseek/deepseek-v4-pro-0813) | `deepseek/deepseek-v4-pro-0813` | DeepSeek | — | 150,98 ₽ / 452,92 ₽ за 1 млн токенов (кэш 5,04 ₽) | кэш |
| [GLM-5.1](https://veselo.ai/models/z-ai/glm-5.1) | `z-ai/glm-5.1` | Z.ai (GLM) | 200K | 160,13 ₽ / 503,25 ₽ за 1 млн токенов (кэш 29,74 ₽) | tools, reasoning, JSON, кэш |
| [GLM-5.2](https://veselo.ai/models/z-ai/glm-5.2) | `z-ai/glm-5.2` | Z.ai (GLM) | 1M | 160,13 ₽ / 503,25 ₽ за 1 млн токенов (кэш 29,74 ₽) | tools, reasoning, JSON, кэш |
| [GLM-5.3](https://veselo.ai/models/z-ai/glm-5.3) | `z-ai/glm-5.3` | Z.ai (GLM) | 1M | 160,13 ₽ / 503,25 ₽ за 1 млн токенов (кэш 29,74 ₽) | tools, reasoning, JSON, кэш |
| [GLM-5.4](https://veselo.ai/models/z-ai/glm-5.4) | `z-ai/glm-5.4` | Z.ai (GLM) | 1M | 160,13 ₽ / 503,25 ₽ за 1 млн токенов (кэш 29,74 ₽) | tools, reasoning, JSON, кэш |
| [Qwen4 Max](https://veselo.ai/models/qwen/qwen4-max) | `qwen/qwen4-max` | Qwen (Alibaba) | 1M | 161,61 ₽ / 484,95 ₽ за 1 млн токенов (кэш 8,13 ₽) | vision, tools, reasoning, JSON, кэш |
| [GLM-4 AirX](https://veselo.ai/models/z-ai/glm-4-airx) | `z-ai/glm-4-airx` | Z.ai (GLM) | — | 163,40 ₽ / 163,40 ₽ за 1 млн токенов | — |
| [Kimi K3.1 Pro без цензуры](https://veselo.ai/models/moonshotai/kimi-k3.1-pro-uncensored) | `moonshotai/kimi-k3.1-pro-uncensored` | Moonshot AI (Kimi) | 1,0M | 168,93 ₽ / 337,86 ₽ за 1 млн токенов (кэш 16,90 ₽) | без цензуры 18+, vision, tools, reasoning, JSON, кэш, ZDR |
| [Mistral Medium 3.5](https://veselo.ai/models/mistralai/mistral-medium-3.5) | `mistralai/mistral-medium-3.5` | Mistral AI | 262K | 171,56 ₽ / 514,68 ₽ за 1 млн токенов | vision, tools, reasoning, JSON |
| [DeepSeek V4 Pro](https://veselo.ai/models/deepseek/deepseek-v4-pro) | `deepseek/deepseek-v4-pro` | DeepSeek | 1M | 199,01 ₽ / 398,02 ₽ за 1 млн токенов (кэш 1,66 ₽) | tools, reasoning, JSON, кэш |
| [Kimi K2.7 Code Highspeed](https://veselo.ai/models/moonshotai/kimi-k2.7-code-highspeed) | `moonshotai/kimi-k2.7-code-highspeed` | Moonshot AI (Kimi) | 262K | 217,31 ₽ / 914,99 ₽ за 1 млн токенов (кэш 43,47 ₽) | tools, reasoning, кэш |
| [Qwen3.8 Max](https://veselo.ai/models/qwen/qwen3.8-max) | `qwen/qwen3.8-max` | Qwen (Alibaba) | 1M | 228,75 ₽ / 686,24 ₽ за 1 млн токенов (кэш 19,45 ₽) | vision, tools, reasoning, JSON, кэш |
| [Grok 4.6](https://veselo.ai/models/x-ai/grok-4.6) | `x-ai/grok-4.6` | xAI (Grok) | 500K | 228,75 ₽ / 686,24 ₽ за 1 млн токенов (кэш 57,19 ₽) | vision, tools, reasoning, JSON, кэш |
| [Grok 4.7](https://veselo.ai/models/x-ai/grok-4.7) | `x-ai/grok-4.7` | xAI (Grok) | 500K | 228,75 ₽ / 686,24 ₽ за 1 млн токенов (кэш 57,19 ₽) | vision, tools, reasoning, JSON, кэш |
| [GLM-4.5 X](https://veselo.ai/models/z-ai/glm-4.5-x) | `z-ai/glm-4.5-x` | Z.ai (GLM) | — | 251,63 ₽ / 1 017,93 ₽ за 1 млн токенов (кэш 51,47 ₽) | кэш |
| [Command A](https://veselo.ai/models/cohere/command-a-03-2025) | `cohere/command-a-03-2025` | Cohere | 256K | 285,94 ₽ / 1 143,74 ₽ за 1 млн токенов | — |
| [Qwen3.7 Max](https://veselo.ai/models/qwen/qwen3.7-max) | `qwen/qwen3.7-max` | Qwen (Alibaba) | 1M | 285,94 ₽ / 857,80 ₽ за 1 млн токенов (кэш 28,60 ₽) | tools, reasoning, JSON, кэш |
| [Kimi K3](https://veselo.ai/models/moonshotai/kimi-k3) | `moonshotai/kimi-k3` | Moonshot AI (Kimi) | 1M | 343,12 ₽ / 1 715,60 ₽ за 1 млн токенов (кэш 34,32 ₽) | vision, tools, reasoning, JSON, кэш |
| [GLM-4V](https://veselo.ai/models/z-ai/glm-4v) | `z-ai/glm-4v` | Z.ai (GLM) | — | 816,96 ₽ / 816,96 ₽ за 1 млн токенов | vision |
| [GLM-4](https://veselo.ai/models/z-ai/glm-4) | `z-ai/glm-4` | Z.ai (GLM) | — | 1 633,94 ₽ / 1 633,94 ₽ за 1 млн токенов | — |

## Генерация изображений (16)

| Модель | ID | Вендор | Цена в ₽ |
|---|---|---|---|
| [Seedream 5.5](https://veselo.ai/models/bytedance/seedream-5.5) | `bytedance/seedream-5.5` | ByteDance | 10,00 ₽ за картинку |
| [Nano Banana](https://veselo.ai/models/google/nano-banana) | `google/nano-banana` | Google | 10,00 ₽ за картинку |
| [Nano Banana 2](https://veselo.ai/models/google/nano-banana-2) | `google/nano-banana-2` | Google | 10,00 ₽ за картинку |
| [Nano Banana 2 Lite](https://veselo.ai/models/google/nano-banana-2-lite) | `google/nano-banana-2-lite` | Google | 10,00 ₽ за картинку |
| [Nano Banana 2.1](https://veselo.ai/models/google/nano-banana-2.1) | `google/nano-banana-2.1` | Google | 10,00 ₽ за картинку |
| [Nano Banana 3](https://veselo.ai/models/google/nano-banana-3) | `google/nano-banana-3` | Google | от 10,00 ₽ до 32,00 ₽ за картинку |
| [Nano Banana Pro](https://veselo.ai/models/google/nano-banana-pro) | `google/nano-banana-pro` | Google | от 10,00 ₽ до 21,00 ₽ за картинку |
| [GPT Image 2](https://veselo.ai/models/openai/gpt-image-2) | `openai/gpt-image-2` | OpenAI | 10,00 ₽ за картинку |
| [GPT Image 2.5 Flare](https://veselo.ai/models/openai/gpt-image-2.5-flare) | `openai/gpt-image-2.5-flare` | OpenAI | 10,00 ₽ за картинку |
| [GPT Image 2.5 Sunburst](https://veselo.ai/models/openai/gpt-image-2.5-sunburst) | `openai/gpt-image-2.5-sunburst` | OpenAI | 10,00 ₽ за картинку |
| [GPT Image 2.6 Flare](https://veselo.ai/models/openai/gpt-image-2.6-flare) | `openai/gpt-image-2.6-flare` | OpenAI | 10,00 ₽ за картинку |
| [GPT Image 2.6 Sunburst](https://veselo.ai/models/openai/gpt-image-2.6-sunburst) | `openai/gpt-image-2.6-sunburst` | OpenAI | 10,00 ₽ за картинку |
| [Qwen Image 2.0](https://veselo.ai/models/qwen/qwen-image-2.0) | `qwen/qwen-image-2.0` | Qwen (Alibaba) | от 10,00 ₽ до 21,00 ₽ за картинку |
| [Grok Imagine](https://veselo.ai/models/x-ai/grok-imagine) | `x-ai/grok-imagine` | xAI (Grok) | 10,00 ₽ за картинку |
| [Seedream 5.5 Uncensored](https://veselo.ai/models/bytedance/seedream-5.5-uncensored) | `bytedance/seedream-5.5-uncensored` | ByteDance | 13,00 ₽ за картинку |
| [Grok Imagine 2.0](https://veselo.ai/models/x-ai/grok-imagine-2) | `x-ai/grok-imagine-2` | xAI (Grok) | 21,00 ₽ за картинку |

## Генерация видео (28)

| Модель | ID | Вендор | Цена в ₽ |
|---|---|---|---|
| [Grok Video 1.0](https://veselo.ai/models/x-ai/grok-video-1.0) | `x-ai/grok-video-1.0` | xAI (Grok) | от 10 ₽ за ролик |
| [Grok Video 1.5](https://veselo.ai/models/x-ai/grok-video-1.5) | `x-ai/grok-video-1.5` | xAI (Grok) | от 10 ₽ за ролик |
| [HappyWan](https://veselo.ai/models/alibaba/happywan) | `alibaba/happywan` | Alibaba | от 21 ₽ за ролик |
| [Muse Video 2](https://veselo.ai/models/meta/muse-video-2) | `meta/muse-video-2` | Meta | от 21 ₽ за ролик |
| [Seedance 2.0 Mini](https://veselo.ai/models/bytedance/seedance-2.0-mini) | `bytedance/seedance-2.0-mini` | ByteDance | от 32 ₽ за ролик |
| [Kling 4.5 Preview](https://veselo.ai/models/kwaivgi/kling-4.5-preview) | `kwaivgi/kling-4.5-preview` | Kling (Kuaishou) | от 32 ₽ за ролик |
| [Kling 2.6](https://veselo.ai/models/kwaivgi/kling-2.6) | `kwaivgi/kling-2.6` | Kling (Kuaishou) | от 43 ₽ за ролик |
| [Wan 3.0](https://veselo.ai/models/alibaba/wan-3.0) | `alibaba/wan-3.0` | Alibaba | от 53 ₽ за ролик |
| [Seedance 2.0 Fast](https://veselo.ai/models/bytedance/seedance-2.0-fast) | `bytedance/seedance-2.0-fast` | ByteDance | от 53 ₽ за ролик |
| [Seedance 2.5 Flash](https://veselo.ai/models/bytedance/seedance-2.5-flash) | `bytedance/seedance-2.5-flash` | ByteDance | от 53 ₽ за ролик |
| [Kling 4.0 Flash](https://veselo.ai/models/kwaivgi/kling-4.0-flash) | `kwaivgi/kling-4.0-flash` | Kling (Kuaishou) | от 53 ₽ за ролик |
| [Wan 3.0 Prime](https://veselo.ai/models/alibaba/wan-3.0-prime) | `alibaba/wan-3.0-prime` | Alibaba | от 64 ₽ за ролик |
| [Seedance 2.0](https://veselo.ai/models/bytedance/seedance-2.0) | `bytedance/seedance-2.0` | ByteDance | от 64 ₽ за ролик |
| [MAGI-2](https://veselo.ai/models/sand-ai/magi-2) | `sand-ai/magi-2` | Sand AI | от 64 ₽ за ролик |
| [Seedance 2.6 Flash](https://veselo.ai/models/bytedance/seedance-2.6-flash) | `bytedance/seedance-2.6-flash` | ByteDance | от 75 ₽ за ролик |
| [Kling O1](https://veselo.ai/models/kwaivgi/kling-o1) | `kwaivgi/kling-o1` | Kling (Kuaishou) | от 75 ₽ за ролик |
| [MiniMax H3](https://veselo.ai/models/minimax/minimax-h3) | `minimax/minimax-h3` | MiniMax | от 75 ₽ за ролик |
| [Wan 3.0 Prime Uncensored](https://veselo.ai/models/alibaba/wan-3.0-prime-uncensored) | `alibaba/wan-3.0-prime-uncensored` | Alibaba | от 84 ₽ за ролик |
| [Wan 2.6](https://veselo.ai/models/alibaba/wan-2.6) | `alibaba/wan-2.6` | Alibaba | от 97 ₽ за ролик |
| [Wan 2.7](https://veselo.ai/models/alibaba/wan-2.7) | `alibaba/wan-2.7` | Alibaba | от 97 ₽ за ролик |
| [Seedance 2.5](https://veselo.ai/models/bytedance/seedance-2.5) | `bytedance/seedance-2.5` | ByteDance | от 97 ₽ за ролик |
| [MiniMax H3 Uncensored](https://veselo.ai/models/minimax/minimax-h3-uncensored) | `minimax/minimax-h3-uncensored` | MiniMax | от 98 ₽ за ролик |
| [Kling 3.0 Omni](https://veselo.ai/models/kwaivgi/kling-3.0-omni) | `kwaivgi/kling-3.0-omni` | Kling (Kuaishou) | от 107 ₽ за ролик |
| [Kling 3.0 Turbo](https://veselo.ai/models/kwaivgi/kling-3.0-turbo) | `kwaivgi/kling-3.0-turbo` | Kling (Kuaishou) | от 107 ₽ за ролик |
| [Kling 3.0](https://veselo.ai/models/kwaivgi/kling-3.0) | `kwaivgi/kling-3.0` | Kling (Kuaishou) | от 118 ₽ за ролик |
| [Seedance 2.5 Uncensored](https://veselo.ai/models/bytedance/seedance-2.5-uncensored) | `bytedance/seedance-2.5-uncensored` | ByteDance | от 126 ₽ за ролик |
| [Kling 4.0](https://veselo.ai/models/kwaivgi/kling-4.0) | `kwaivgi/kling-4.0` | Kling (Kuaishou) | от 140 ₽ за ролик |
| [Seedance 2.6](https://veselo.ai/models/bytedance/seedance-2.6) | `bytedance/seedance-2.6` | ByteDance | от 183 ₽ за ролик |

## Озвучка текста (TTS) (45)

| Модель | ID | Вендор | Цена в ₽ |
|---|---|---|---|
| [Amazon Polly Standard](https://veselo.ai/models/amazon/polly-standard) | `amazon/polly-standard` | Amazon | 0,49 ₽ за 1 000 знаков |
| [Kokoro 82M](https://veselo.ai/models/hexgrad/kokoro-82m) | `hexgrad/kokoro-82m` | Hexgrad | 1,21 ₽ за 1 000 знаков |
| [Soniox TTS v2](https://veselo.ai/models/soniox/tts-rt-v2) | `soniox/tts-rt-v2` | Soniox | 1,71 ₽ за 1 000 знаков |
| [Deepgram Aura](https://veselo.ai/models/deepgram/aura) | `deepgram/aura` | Deepgram | 1,81 ₽ за 1 000 знаков |
| [Inworld TTS-2 Flash](https://veselo.ai/models/inworld/inworld-tts-2-flash) | `inworld/inworld-tts-2-flash` | Inworld AI | 1,81 ₽ за 1 000 знаков |
| [OpenAI TTS-1](https://veselo.ai/models/openai/tts-1) | `openai/tts-1` | OpenAI | 1,81 ₽ за 1 000 знаков |
| [Grok TTS](https://veselo.ai/models/x-ai/grok-tts) | `x-ai/grok-tts` | xAI (Grok) | 1,81 ₽ за 1 000 знаков |
| [Amazon Polly Neural](https://veselo.ai/models/amazon/polly-neural) | `amazon/polly-neural` | Amazon | 1,94 ₽ за 1 000 знаков |
| [Sprag Chorus](https://veselo.ai/models/sprag/chorus) | `sprag/chorus` | Sprag | 1,96 ₽ за 1 000 знаков |
| [Inworld TTS-2](https://veselo.ai/models/inworld/inworld-tts-2) | `inworld/inworld-tts-2` | Inworld AI | 3,02 ₽ за 1 000 знаков |
| [Amazon Polly Generative](https://veselo.ai/models/amazon/polly-generative) | `amazon/polly-generative` | Amazon | 3,62 ₽ за 1 000 знаков |
| [Deepgram Aura-2](https://veselo.ai/models/deepgram/aura-2) | `deepgram/aura-2` | Deepgram | 3,62 ₽ за 1 000 знаков |
| [Fish Audio S1](https://veselo.ai/models/fishaudio/s1) | `fishaudio/s1` | Fish Audio | 3,62 ₽ за 1 000 букв кириллицы |
| [Fish Audio S2 Pro](https://veselo.ai/models/fishaudio/s2-pro) | `fishaudio/s2-pro` | Fish Audio | 3,62 ₽ за 1 000 букв кириллицы |
| [Fish Audio S2.1 Pro](https://veselo.ai/models/fishaudio/s2.1-pro) | `fishaudio/s2.1-pro` | Fish Audio | 3,62 ₽ за 1 000 букв кириллицы |
| [Fish Audio S3 Pro](https://veselo.ai/models/fishaudio/s3-pro) | `fishaudio/s3-pro` | Fish Audio | 3,62 ₽ за 1 000 букв кириллицы |
| [OpenAI TTS-1 HD](https://veselo.ai/models/openai/tts-1-hd) | `openai/tts-1-hd` | OpenAI | 3,62 ₽ за 1 000 знаков |
| [Cartesia Sonic 3](https://veselo.ai/models/cartesia/sonic-3) | `cartesia/sonic-3` | Cartesia | 4,52 ₽ за 1 000 знаков |
| [Cartesia Sonic 3.5](https://veselo.ai/models/cartesia/sonic-3.5) | `cartesia/sonic-3.5` | Cartesia | 4,52 ₽ за 1 000 знаков |
| [Cartesia Sonic 3.6](https://veselo.ai/models/cartesia/sonic-3.6) | `cartesia/sonic-3.6` | Cartesia | 4,52 ₽ за 1 000 знаков |
| [Eleven v4 Turbo](https://veselo.ai/models/elevenlabs/eleven-v4-turbo) | `elevenlabs/eleven-v4-turbo` | ElevenLabs | 4,83 ₽ за 1 000 знаков |
| [Eleven Flash v2](https://veselo.ai/models/elevenlabs/eleven-flash-v2) | `elevenlabs/eleven-flash-v2` | ElevenLabs | 6,04 ₽ за 1 000 знаков |
| [Eleven Flash v2.5](https://veselo.ai/models/elevenlabs/eleven-flash-v2.5) | `elevenlabs/eleven-flash-v2.5` | ElevenLabs | 6,04 ₽ за 1 000 знаков |
| [Eleven Turbo v2](https://veselo.ai/models/elevenlabs/eleven-turbo-v2) | `elevenlabs/eleven-turbo-v2` | ElevenLabs | 6,04 ₽ за 1 000 знаков |
| [Eleven Turbo v2.5](https://veselo.ai/models/elevenlabs/eleven-turbo-v2.5) | `elevenlabs/eleven-turbo-v2.5` | ElevenLabs | 6,04 ₽ за 1 000 знаков |
| [MiniMax Speech-01 Turbo](https://veselo.ai/models/minimax/speech-01-turbo) | `minimax/speech-01-turbo` | MiniMax | 7,24 ₽ за 1 000 знаков |
| [MiniMax Speech-02 Turbo](https://veselo.ai/models/minimax/speech-02-turbo) | `minimax/speech-02-turbo` | MiniMax | 7,24 ₽ за 1 000 знаков |
| [MiniMax Speech 2.6 Turbo](https://veselo.ai/models/minimax/speech-2.6-turbo) | `minimax/speech-2.6-turbo` | MiniMax | 7,24 ₽ за 1 000 знаков |
| [MiniMax Speech 2.8 Turbo](https://veselo.ai/models/minimax/speech-2.8-turbo) | `minimax/speech-2.8-turbo` | MiniMax | 7,24 ₽ за 1 000 знаков |
| [Eleven v4](https://veselo.ai/models/elevenlabs/eleven-v4) | `elevenlabs/eleven-v4` | ElevenLabs | 9,66 ₽ за 1 000 знаков |
| [Seed TTS 3.0](https://veselo.ai/models/bytedance/seed-tts-3.0) | `bytedance/seed-tts-3.0` | ByteDance | от 10,00 ₽ за озвучку |
| [Gemini 2.5 Flash TTS](https://veselo.ai/models/google/gemini-2.5-flash-tts) | `google/gemini-2.5-flash-tts` | Google | от 10,00 ₽ за озвучку |
| [Gemini 2.5 Pro TTS](https://veselo.ai/models/google/gemini-2.5-pro-tts) | `google/gemini-2.5-pro-tts` | Google | от 10,00 ₽ за озвучку |
| [Gemini 3.1 Flash TTS](https://veselo.ai/models/google/gemini-3.1-flash-tts) | `google/gemini-3.1-flash-tts` | Google | от 10,00 ₽ за озвучку |
| [Gemini 3.8 Flash Lite TTS](https://veselo.ai/models/google/gemini-3.8-flash-lite-tts) | `google/gemini-3.8-flash-lite-tts` | Google | от 10,00 ₽ за озвучку |
| [Gemini 3.8 Flash TTS](https://veselo.ai/models/google/gemini-3.8-flash-tts) | `google/gemini-3.8-flash-tts` | Google | от 10,00 ₽ за озвучку |
| [Amazon Polly Long-Form](https://veselo.ai/models/amazon/polly-long-form) | `amazon/polly-long-form` | Amazon | 12,07 ₽ за 1 000 знаков |
| [Eleven Multilingual v2](https://veselo.ai/models/elevenlabs/eleven-multilingual-v2) | `elevenlabs/eleven-multilingual-v2` | ElevenLabs | 12,07 ₽ за 1 000 знаков |
| [Eleven v3](https://veselo.ai/models/elevenlabs/eleven-v3) | `elevenlabs/eleven-v3` | ElevenLabs | 12,07 ₽ за 1 000 знаков |
| [Fish Audio Drama 3](https://veselo.ai/models/fishaudio/drama-3) | `fishaudio/drama-3` | Fish Audio | 12,07 ₽ за 1 000 букв кириллицы |
| [MiniMax Speech-01 HD](https://veselo.ai/models/minimax/speech-01-hd) | `minimax/speech-01-hd` | MiniMax | 12,07 ₽ за 1 000 знаков |
| [MiniMax Speech-02 HD](https://veselo.ai/models/minimax/speech-02-hd) | `minimax/speech-02-hd` | MiniMax | 12,07 ₽ за 1 000 знаков |
| [MiniMax Speech 2.6 HD](https://veselo.ai/models/minimax/speech-2.6-hd) | `minimax/speech-2.6-hd` | MiniMax | 12,07 ₽ за 1 000 знаков |
| [MiniMax Speech 2.8 HD](https://veselo.ai/models/minimax/speech-2.8-hd) | `minimax/speech-2.8-hd` | MiniMax | 12,07 ₽ за 1 000 знаков |
| [Seed Audio 1.5](https://veselo.ai/models/bytedance/seed-audio-1.5) | `bytedance/seed-audio-1.5` | ByteDance | от 10,00 ₽ за озвучку |

## Генерация музыки (3)

| Модель | ID | Вендор | Цена в ₽ |
|---|---|---|---|
| [Lyria 3.5](https://veselo.ai/models/google/lyria-3.5) | `google/lyria-3.5` | Google | 21,00 ₽ за трек |
| [Lyria 4](https://veselo.ai/models/google/lyria-4) | `google/lyria-4` | Google | 21,00 ₽ за трек |
| [Suno v6](https://veselo.ai/models/suno/suno-v6) | `suno/suno-v6` | Suno | 21,00 ₽ за запрос |

## Распознавание речи (STT) (21)

| Модель | ID | Вендор | Цена в ₽ |
|---|---|---|---|
| [Qwen3-ASR 1.7B](https://veselo.ai/models/qwen/qwen3-asr-1.7b) | `qwen/qwen3-asr-1.7b` | Qwen (Alibaba) | 0,16 ₽ за минуту |
| [Soniox STT v5](https://veselo.ai/models/soniox/stt-async-v5) | `soniox/stt-async-v5` | Soniox | 0,21 ₽ за минуту |
| [Soniox STT v6](https://veselo.ai/models/soniox/stt-async-v6) | `soniox/stt-async-v6` | Soniox | 0,21 ₽ за минуту |
| [Grok STT](https://veselo.ai/models/x-ai/grok-stt) | `x-ai/grok-stt` | xAI (Grok) | 0,21 ₽ за минуту |
| [Gemini 2.5 Flash (распознавание речи)](https://veselo.ai/models/google/gemini-2.5-flash) | `google/gemini-2.5-flash` | Google | 0,24 ₽ за минуту |
| [Qwen3-ASR Flash](https://veselo.ai/models/qwen/qwen3-asr-flash) | `qwen/qwen3-asr-flash` | Qwen (Alibaba) | 0,26 ₽ за минуту |
| [Qwen3-ASR Flash Filetrans](https://veselo.ai/models/qwen/qwen3-asr-flash-filetrans) | `qwen/qwen3-asr-flash-filetrans` | Qwen (Alibaba) | 0,26 ₽ за минуту |
| [Cartesia Ink Whisper](https://veselo.ai/models/cartesia/ink-whisper) | `cartesia/ink-whisper` | Cartesia | 0,28 ₽ за минуту |
| [AssemblyAI Universal-2](https://veselo.ai/models/assemblyai/universal-2) | `assemblyai/universal-2` | AssemblyAI | 0,31 ₽ за минуту |
| [Inworld STT-1](https://veselo.ai/models/inworld/inworld-stt-1) | `inworld/inworld-stt-1` | Inworld AI | 0,31 ₽ за минуту |
| [ElevenLabs Scribe v2](https://veselo.ai/models/elevenlabs/scribe-v2) | `elevenlabs/scribe-v2` | ElevenLabs | 0,41 ₽ за минуту |
| [ElevenLabs Scribe v3](https://veselo.ai/models/elevenlabs/scribe-v3) | `elevenlabs/scribe-v3` | ElevenLabs | 0,41 ₽ за минуту |
| [AssemblyAI Universal-3.5 Pro](https://veselo.ai/models/assemblyai/universal-3.5-pro) | `assemblyai/universal-3.5-pro` | AssemblyAI | 0,43 ₽ за минуту |
| [Deepgram Nova-3](https://veselo.ai/models/deepgram/nova-3) | `deepgram/nova-3` | Deepgram | 0,58 ₽ за минуту |
| [Gemini 3.5 Transcribe](https://veselo.ai/models/google/gemini-3.5-transcribe) | `google/gemini-3.5-transcribe` | Google | 0,61 ₽ за минуту |
| [Deepgram Nova](https://veselo.ai/models/deepgram/nova) | `deepgram/nova` | Deepgram | 0,72 ₽ за минуту |
| [Deepgram Nova-2](https://veselo.ai/models/deepgram/nova-2) | `deepgram/nova-2` | Deepgram | 0,72 ₽ за минуту |
| [Amazon Transcribe](https://veselo.ai/models/amazon/transcribe) | `amazon/transcribe` | Amazon | 0,73 ₽ за минуту |
| [Fish Audio Transcribe 1](https://veselo.ai/models/fishaudio/transcribe-1) | `fishaudio/transcribe-1` | Fish Audio | 0,73 ₽ за минуту |
| [Deepgram Base](https://veselo.ai/models/deepgram/base) | `deepgram/base` | Deepgram | 1,51 ₽ за минуту |
| [Deepgram Enhanced](https://veselo.ai/models/deepgram/enhanced) | `deepgram/enhanced` | Deepgram | 1,75 ₽ за минуту |

## Эмбеддинги (Embeddings) (3)

| Модель | ID | Вендор | Цена в ₽ |
|---|---|---|---|
| [Cohere Embed English v3](https://veselo.ai/models/cohere/embed-english-v3.0) | `cohere/embed-english-v3.0` | Cohere | 11,44 ₽ за 1 млн токенов |
| [Cohere Embed Multilingual v3](https://veselo.ai/models/cohere/embed-multilingual-v3.0) | `cohere/embed-multilingual-v3.0` | Cohere | 11,44 ₽ за 1 млн токенов |
| [Cohere Embed v4](https://veselo.ai/models/cohere/embed-v4.0) | `cohere/embed-v4.0` | Cohere | 13,73 ₽ за 1 млн токенов |

## Переранжирование (Rerank) (4)

| Модель | ID | Вендор | Цена в ₽ |
|---|---|---|---|
| [Cohere Rerank v5 Fast](https://veselo.ai/models/cohere/rerank-v5.0-fast) | `cohere/rerank-v5.0-fast` | Cohere | 2,29 ₽ за 1 млн токенов |
| [Cohere Rerank v5 Pro](https://veselo.ai/models/cohere/rerank-v5.0-pro) | `cohere/rerank-v5.0-pro` | Cohere | 5,72 ₽ за 1 млн токенов |
| [Cohere Rerank v4 Fast](https://veselo.ai/models/cohere/rerank-v4.0-fast) | `cohere/rerank-v4.0-fast` | Cohere | 228,75 ₽ за 1 000 поисков |
| [Cohere Rerank v4 Pro](https://veselo.ai/models/cohere/rerank-v4.0-pro) | `cohere/rerank-v4.0-pro` | Cohere | 285,94 ₽ за 1 000 поисков |

## Как считать бюджет заранее

- Интерактивный калькулятор бюджета в рублях (с учётом кэширования промптов 0–90%): [veselo.ai/instrumenty/stoimost-api-neyrosetey](https://veselo.ai/instrumenty/stoimost-api-neyrosetey).
- Сравнение 2–4 моделей по живым ценам и параметрам: [veselo.ai/instrumenty/sravnit-neyroseti](https://veselo.ai/instrumenty/sravnit-neyroseti).
- Подсчёт токенов текста для GPT, Claude, DeepSeek и Llama: [veselo.ai/instrumenty/kalkulyator-tokenov](https://veselo.ai/instrumenty/kalkulyator-tokenov).
- Все цены округляются вверх до копейки; точная стоимость приходит в каждом ответе в `usage.cost_rub` и в заголовке `x-veselo-cost-rub`.

---

← [Назад: API-шлюз](02-api-gateway.md) · [Далее: Модели без цензуры →](04-uncensored-models.md)
