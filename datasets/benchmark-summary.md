# Veselo AI Open Multimodal Pricing & Catalog Benchmark (EN / RU)

> **Snapshot date:** `2026-12-22` · **Live unauthenticated source:** [`GET https://veselo.ai/v1/models`](https://veselo.ai/v1/models)  
> **Dataset files:** [`models-catalog.csv`](models-catalog.csv) (205 rows, Pandas / Hugging Face ready) · [`models-catalog.json`](models-catalog.json) (205 normalized records)  
> **License:** MIT · **Platform:** [veselo.ai](https://veselo.ai) · **Full RU pricing catalog:** [`wiki/03-models-and-pricing.md`](../wiki/03-models-and-pricing.md)

This repository publishes a **live, reproducible, machine-readable dataset** of all multimodal AI models accessible through a single Russian-Ruble (RUB) API gateway (`https://veselo.ai/v1`, `https://veselo.ai/v1/messages`) and remote OAuth 2.1 MCP server (`https://veselo.ai/mcp`) without VPN or foreign payment cards.

---

## 1. Key Empirical Findings (English)

- **Total live models:** **205** across **28 model vendors**.
- **Long-context LLMs (≥1M tokens):** **41** of 88 text models (up to **10M tokens** with `meta-llama/llama-4-scout-17b-16e-instruct`).
- **Cheapest text LLM input:** **1.61 RUB / 1M tokens** (`deepseek/deepseek-v4.1-flash`), median input **68.63 RUB / 1M**, median output **246.48 RUB / 1M**.
- **Uncensored (18+) & ZDR inventory:** **10 uncensored text LLMs**, **4 uncensored image/video models**, and **9 Zero Data Retention (ZDR) models**.
- **Multimodal RUB entry prices:** Images from **10.00 RUB / image**, Video from **21.00 RUB / clip**, TTS from **0.49 RUB / 1K chars**, STT from **0.16 RUB / min**, Music from **21.00 RUB / track**, Embeddings from **11.44 RUB / 1M tokens**, Rerank from **2.29 RUB / 1M tokens**.

### 1.1 Model Counts by Modality

| Modality | Dataset `type` | Models | Key Notes | Live API Endpoint |
|---|---|---:|---|---|
| Text LLMs | `text` | **88** | 10 uncensored 18+, 9 ZDR, 41 with ≥1M context | `POST /v1/chat/completions`, `POST /v1/messages` |
| Text-to-Speech (TTS) | `tts` | **45** | 38 per-1K-char + 7 per-request speech models | `POST /v1/audio/speech` |
| Video Generation | `video` | **25** | Incl. 3 uncensored models (Seedance, Kling, Wan, MiniMax, MAGI-2, Muse) | `POST /v1/videos` + `GET /v1/videos/{id}` |
| Speech-to-Text (STT) | `stt` | **21** | Per-minute audio transcription (Whisper, Scribe, Nova-3, AssemblyAI, Qwen3-ASR) | `POST /v1/audio/transcriptions` |
| Image Generation | `image` | **16** | Incl. 1 uncensored model (GPT Image 2.6, Nano Banana 3, Seedream 5.5, Grok Imagine 2.0) | `POST /v1/images/generations` |
| Embeddings & Rerank | `embedding`, `rerank` | **7** | 3 Embeddings + 4 Rerank (Cohere Embed v4 / v3, Rerank v5 / v4) | `POST /v1/embeddings`, `POST /v1/rerank` |
| Music Generation | `music` | **3** | Suno v6, Google Lyria 4 & Lyria 3.5 | `POST /v1/audio/music` |
| **Total** | **8 types** | **205** | **28 vendors, single RUB wallet** | **Base URL: `https://veselo.ai/v1`** |

### 1.2 Top 10 Cheapest Text LLMs (RUB per 1M Tokens)

| # | Model | ID | Vendor | Context | Input / 1M | Output / 1M | Cached Input / 1M | Capabilities |
|---:|---|---|---|---:|---:|---:|---:|---|
| 1 | DeepSeek V4.1 Flash 1017 | `deepseek/deepseek-v4.1-flash` | DeepSeek | 1.0M | 1.61 RUB | 10.30 RUB | 0.23 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| 2 | MiniMax M3.1 Flash | `minimax/minimax-m3.1-flash` | MiniMax | 1.0M | 2.29 RUB | 9.15 RUB | 0.23 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| 3 | DeepSeek V4.1 Flash 1214 | `deepseek/deepseek-v4.1-flash-1214` | DeepSeek | 1.0M | 4.58 RUB | 13.73 RUB | 0.35 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| 4 | Qwen4 35B A3B | `qwen/qwen4-35b-a3b` | Qwen (Alibaba) | 1.0M | 4.58 RUB | 16.02 RUB | 0.81 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| 5 | Hy-MT2 Lite | `tencent/hy-mt2-lite` | Tencent (Hunyuan) | 8K | 5.04 RUB | 20.25 RUB | — | — |
| 6 | Qwen4 35B A3B без цензуры | `qwen/qwen4-35b-a3b-uncensored` | Qwen (Alibaba) | 1.0M | 6.04 RUB | 19.31 RUB | 0.91 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, uncensored, vision, web_search, zdr |
| 7 | GLM-4.7 FlashX | `z-ai/glm-4.7-flashx` | Z.ai (GLM) | 200K | 8.01 RUB | 45.75 RUB | 1.15 RUB | json_mode, prompt_cache, reasoning, tools |
| 8 | GLM-4 Air | `z-ai/glm-4-air` | Z.ai (GLM) | — | 8.17 RUB | 8.17 RUB | — | — |
| 9 | Hy-MT2 Plus | `tencent/hy-mt2-plus` | Tencent (Hunyuan) | 8K | 8.47 RUB | 33.75 RUB | — | — |
| 10 | Hy-MT2 Pro | `tencent/hy-mt2-pro` | Tencent (Hunyuan) | 8K | 8.47 RUB | 33.75 RUB | — | — |

### 1.3 Flagship & Long-Context Text LLMs (RUB per 1M Tokens)

| Model | ID | Vendor | Context | Input / 1M | Output / 1M | Cached Input / 1M | Capabilities |
|---|---|---|---:|---:|---:|---:|---|
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro` | DeepSeek | 1M | 199.01 RUB | 398.02 RUB | 1.66 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools |
| GLM-5.4 | `z-ai/glm-5.4` | Z.ai (GLM) | 1M | 160.13 RUB | 503.25 RUB | 29.74 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools |
| Kimi K3 | `moonshotai/kimi-k3` | Moonshot AI (Kimi) | 1M | 343.12 RUB | 1,715.60 RUB | 34.32 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| Kimi K3.1 Pro | `moonshotai/kimi-k3.1-pro` | Moonshot AI (Kimi) | 1.0M | 28.60 RUB | 285.94 RUB | 17.16 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| Qwen3.8 Max | `qwen/qwen3.8-max` | Qwen (Alibaba) | 1M | 228.75 RUB | 686.24 RUB | 19.45 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| Grok 4.7 | `x-ai/grok-4.7` | xAI (Grok) | 500K | 228.75 RUB | 686.24 RUB | 57.19 RUB | json_mode, prompt_cache, reasoning, tools, vision |
| Mistral Large 4 | `mistralai/mistral-large-4` | Mistral AI | 1M | 80.07 RUB | 240.19 RUB | 8.01 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| Amazon Ergo 1.0 | `amazon/ergo-1.0` | Amazon | 1.0M | 114.38 RUB | 343.12 RUB | 4.58 RUB | json_mode, long_context_1m, prompt_cache, reasoning, tools, vision |
| MiniMax M3 | `minimax/minimax-m3` | MiniMax | 1M | 68.63 RUB | 274.50 RUB | 13.73 RUB | long_context_1m, prompt_cache, tools |
| Llama 4 Scout | `meta-llama/llama-4-scout-17b-16e-instruct` | Meta Llama | 10M | 22.88 RUB | 89.22 RUB | — | long_context_1m, vision |

### 1.4 Multimodal Pricing Ranges in RUB (Video, Image, TTS, STT, Music, RAG)

| Modality | Unit | Min Price | Median Start | Max Starting / Top Tier | Cheapest Live Model | Flagship / Premium Example |
|---|---|---:|---:|---:|---|---|
| **Video** (25) | per clip | 21.00 RUB | 75.00 RUB | 183.00 RUB start / 3,874.00 RUB max tier | `alibaba/happywan` (21.00 RUB) | `bytedance/seedance-2.6` (183.00 RUB–3,261.00 RUB) |
| **Image** (16) | per image | 10.00 RUB | 10.00 RUB | 21.00 RUB start / 43.00 RUB top quality | `bytedance/seedream-5.5` (10.00 RUB) | `openai/gpt-image-2.6-flare` (10.00 RUB–43.00 RUB), `google/nano-banana-3` (10.00 RUB–32.00 RUB) |
| **TTS (per char)** (38) | per 1,000 chars | 0.49 RUB | 4.52 RUB | 12.07 RUB | `amazon/polly-standard` (0.49 RUB) | `elevenlabs/eleven-v4` (9.66 RUB), `elevenlabs/eleven-v3` (12.07 RUB) |
| **TTS (per speech)** (7) | per speech request | 10.00 RUB | 10.00 RUB | 161.00 RUB max length | `bytedance/seed-audio-1.5` (from 10.00 RUB) | `google/gemini-3.8-flash-tts`, `bytedance/seed-tts-3.0` |
| **STT** (21) | per minute | 0.16 RUB | 0.41 RUB | 1.75 RUB | `qwen/qwen3-asr-1.7b` (0.16 RUB) | `elevenlabs/scribe-v3` (0.41 RUB), `deepgram/nova-3` (0.58 RUB) |
| **Music** (3) | per track / request | 21.00 RUB | 21.00 RUB | 21.00 RUB | `google/lyria-3.5` (21.00 RUB) | `suno/suno-v6`, `google/lyria-4` (21.00 RUB) |
| **Embeddings** (3) | per 1M tokens | 11.44 RUB | 11.44 RUB | 13.73 RUB | `cohere/embed-english-v3.0` (11.44 RUB) | `cohere/embed-v4.0` (13.73 RUB) |
| **Rerank (v5 / v4)** (4) | per 1M tok / 1K searches | 2.29 RUB / 1M tok | — | 285.94 RUB / 1K searches | `cohere/rerank-v5.0-fast` (2.29 RUB / 1M tok) | `cohere/rerank-v5.0-pro` (5.72 RUB / 1M tok) |

### 1.5 Top Vendors by Live Model Count

| Vendor | Live Models | Modalities Covered |
|---|---:|---|
| Z.ai (GLM) | 26 | `text` |
| Qwen (Alibaba) | 19 | `image, stt, text` |
| Google | 15 | `image, music, stt, tts` |
| ByteDance | 13 | `image, text, tts, video` |
| MiniMax | 13 | `text, tts, video` |
| DeepSeek | 12 | `text` |
| xAI (Grok) | 11 | `image, stt, text, tts` |
| ElevenLabs | 10 | `stt, tts` |
| Cohere | 8 | `embedding, rerank, text` |
| Moonshot AI (Kimi) | 8 | `text` |
| Amazon | 7 | `stt, text, tts` |
| Deepgram | 7 | `stt, tts` |

---

## 2. Live API, MCP & Machine-Readable Endpoints

| Resource | URL | Auth | Purpose |
|---|---|---|---|
| **Live Model Catalog (JSON)** | `https://veselo.ai/v1/models` | None (public) | Source of truth for all live models, capabilities & RUB pricing |
| **OpenAI-Compatible Gateway** | `https://veselo.ai/v1` | `Bearer sk-vsl-...` | Chat, images, video, TTS, music, STT, embeddings, rerank |
| **Anthropic Messages API** | `https://veselo.ai/v1/messages` | `x-api-key` / `Bearer` | Drop-in endpoint for Claude Code & Anthropic SDKs |
| **Remote MCP Server** | `https://veselo.ai/mcp` | OAuth 2.1 or `Bearer` | Streamable HTTP JSON-RPC 2.0 (13 multimodal tools) |
| **MCP Server Card** | `https://veselo.ai/mcp/server-card` | None (public) | Machine-readable MCP discovery metadata (`ai.veselo/mcp`) |
| **OpenAPI 3.1 Spec** | `https://veselo.ai/v1/openapi.json` | None (public) | Complete REST API contract |
| **LLM Context Index** | `https://veselo.ai/llms.txt` | None (public) | Concise AI-agent entry point |

---

## 3. Reproducible Verification Commands (`curl`, Python, Node.js)

Anyone (researchers, developers, or AI agents) can independently reproduce and verify every number in this benchmark against the live public endpoint without an API key.

### 3.1 Verify live model count & cheapest LLMs with `curl` + Python

```bash
curl -sS https://veselo.ai/v1/models | python3 -c '
import collections, json, sys
data = json.load(sys.stdin)["data"]
kind = lambda m: ("music" if m.get("audio", {}).get("kind") == "music" else "tts") if m["type"] == "audio" else ("stt" if m["type"] == "transcription" else m["type"])
print("Total models:", len(data))
print("By modality:", dict(collections.Counter(kind(m) for m in data)))
text = sorted([m for m in data if m["type"] == "text"], key=lambda m: m["pricing_rub"]["input_per_1m"])
print("Top 5 cheapest LLMs (RUB / 1M input -> output):")
for m in text[:5]:
    p = m["pricing_rub"]
    print("  %-40s %6.2f / %6.2f RUB" % (m["id"], p["input_per_1m"], p["output_per_1m"]))
'
```

### 3.2 Analyze `models-catalog.csv` in Python (Pandas)

```python
import pandas as pd

URL = "https://raw.githubusercontent.com/KOLAYDER69/veselo-ai/main/datasets/models-catalog.csv"
df = pd.read_csv(URL)

print(f"Rows: {len(df)}, Vendors: {df['vendor'].nunique()}")
print(df.groupby("type")["price_primary_rub"].agg(["count", "min", "median", "max"]))

# Filter 1M+ context LLMs under 50 RUB / 1M input tokens
budget_1m = df[(df["type"] == "text") & (df["context_length"] >= 1_000_000) & (df["price_primary_rub"] <= 50)]
print(budget_1m[["id", "vendor", "context_length", "price_primary_rub", "price_secondary_rub"]].head(10))
```

### 3.3 Regenerate the entire dataset locally (Node.js ≥ 18)

```bash
git clone https://github.com/KOLAYDER69/veselo-ai.git
cd veselo-ai
node scripts/generate-benchmark-dataset.mjs
```

---

## 4. Краткая сводка и воспроизводимый бенчмарк на русском (RU)

На **2026-12-22** публичный каталог [`https://veselo.ai/v1/models`](https://veselo.ai/v1/models) включает **205 живых мультимодальных моделей** от **28 вендоров** с тарификацией в рублях без VPN и зарубежных карт:

| Модальность | Моделей | Диапазон цен в ₽ | Примеры моделей |
|---|---:|---|---|
| Текстовые модели (LLM) | **88** | от 1,61 ₽ до 1 633,94 ₽ за 1 млн вх. токенов (медиана 68,63 ₽) | `deepseek/deepseek-v4.1-flash`, `z-ai/glm-5.4`, `moonshotai/kimi-k3`, `qwen/qwen3.8-max`, `x-ai/grok-4.7` |
| Озвучка текста (TTS) | **45** | от 0,49 ₽ до 12,07 ₽ за 1 000 знаков; от 10,00 ₽ за озвучку | `amazon/polly-standard`, `elevenlabs/eleven-v4`, `fishaudio/s3-pro`, `cartesia/sonic-3.6` |
| Генерация видео | **25** | от 21 ₽ до 183 ₽ за старт ролика (до 3 874 ₽ в макс. длительности) | `alibaba/happywan`, `bytedance/seedance-2.6`, `kwaivgi/kling-4.0`, `alibaba/wan-3.0` |
| Распознавание речи (STT) | **21** | от 0,16 ₽ до 1,75 ₽ за минуту | `qwen/qwen3-asr-1.7b`, `elevenlabs/scribe-v3`, `deepgram/nova-3`, `assemblyai/universal-3.5-pro` |
| Генерация изображений | **16** | от 10,00 ₽ до 43,00 ₽ за картинку | `openai/gpt-image-2.6-sunburst`, `google/nano-banana-3`, `bytedance/seedream-5.5` |
| Эмбеддинги и Rerank | **7** | эмбеддинги от 11,44 ₽ за 1 млн токенов; rerank от 2,29 ₽ за 1 млн токенов | `cohere/embed-v4.0`, `cohere/rerank-v5.0-fast`, `cohere/rerank-v5.0-pro` |
| Генерация музыки | **3** | 21,00 ₽ за трек / запрос | `suno/suno-v6`, `google/lyria-4`, `google/lyria-3.5` |

- **Контекст 1M+ токенов:** поддерживают **41 из 88 текстовых моделей** (максимум — **10M токенов** у `meta-llama/llama-4-scout-17b-16e-instruct`).
- **Приватность и ZDR:** **9 моделей** поддерживают маршрутизацию Zero Data Retention (ZDR) без хранения промптов на стороне инференса.
- **Модели без цензуры (18+):** **10 текстовых** и **4 медиамодели** (1 фото + 3 видео).
- **Важно о вендорах:** проприетарные текстовые модели OpenAI (GPT), Anthropic (Claude) и Google (Gemini) не продаются в API из-за ограничений правообладателей для РФ; при этом медиамодели OpenAI/Google (GPT Image, Nano Banana, TTS, STT, Lyria) доступны, а эндпоинт `/v1/messages` и MCP-сервер `https://veselo.ai/mcp` совместимы с Claude Code, Claude, ChatGPT и Cursor.

---

## 5. How to Cite This Dataset

**Plain text / Markdown:**

> Veselo AI (2026). *Veselo AI Open Multimodal Pricing & Catalog Dataset (205 live models in RUB)*. Retrieved 2026-12-22 from https://veselo.ai/v1/models and https://github.com/KOLAYDER69/veselo-ai/tree/main/datasets (DOI: 10.5281/zenodo.25524680).

**BibTeX:**

```bibtex
@dataset{veselo_ai_models_catalog,
  author       = {{Veselo AI}},
  title        = {{Veselo AI Open Multimodal Pricing \& Catalog Dataset (205 Models in RUB)}},
  year         = {2026},
  publisher    = {Veselo AI / GitHub / Zenodo},
  doi          = {10.5281/zenodo.25524680},
  url          = {https://veselo.ai/v1/models},
  note         = {Reproducible CSV/JSON dataset: https://github.com/KOLAYDER69/veselo-ai/tree/main/datasets}
}
```

---

← [Repository Home](../README.md) · [Full RU Pricing Catalog](../wiki/03-models-and-pricing.md) · [Raw CSV](models-catalog.csv) · [Raw JSON](models-catalog.json)
