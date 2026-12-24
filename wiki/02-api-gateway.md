# Unified API Gateway

The Veselo AI gateway exposes **17 REST endpoints** under `https://veselo.ai/v1`, compatible with both **OpenAI SDKs** and **Anthropic Messages SDKs / Claude Code**.

- **OpenAI-compatible base URL:** `https://veselo.ai/v1`
- **Anthropic Messages base URL:** `https://veselo.ai` (SDK appends `/v1/messages`)
- **OpenAPI 3.1 schema:** [`https://veselo.ai/v1/openapi.json`](https://veselo.ai/v1/openapi.json)

## Authentication

Send your API key (`sk-vsl-...`, created in [veselo.ai/developer](https://veselo.ai/developer)) via either:

- `Authorization: Bearer sk-vsl-...` (all endpoints)
- `x-api-key: sk-vsl-...` (`POST /v1/messages` Anthropic compatibility)

Public discovery endpoints (`GET /v1/models`, `GET /v1/models/{vendor}/{model}`, `GET /v1/models/{vendor}/{model}/endpoints`, `GET /v1/audio/voices`, `GET /v1/openapi.json`) require no authentication.

## Endpoint Reference

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/v1/models` | List all 210+ live models, capabilities, modalities, and unit rates |
| `GET` | `/v1/models/{vendor}/{model}` | Inspect metadata for a single model |
| `GET` | `/v1/models/{vendor}/{model}/endpoints` | List routing endpoints and ZDR flags |
| `POST` | `/v1/chat/completions` | OpenAI-compatible chat completions (JSON or SSE stream) |
| `POST` | `/v1/messages` | Anthropic Messages completions for Claude Code & Anthropic SDKs |
| `POST` | `/v1/images/generations` | Text-to-image generation (`url` or `b64_json`) |
| `POST` | `/v1/videos` | Start an asynchronous AI video job (`202 Accepted`) |
| `GET` | `/v1/videos/{id}` | Poll job progress and retrieve final video & poster URLs |
| `POST` | `/v1/audio/speech` | Text-to-speech binary audio (`mp3`, `wav`, `opus`, `aac`, `flac`, `pcm`) |
| `GET` | `/v1/audio/voices` | Search TTS voices by model, ISO 639-1 language, and gender |
| `POST` | `/v1/audio/music` | Generate AI music tracks (`url` or `b64_json`) |
| `POST` | `/v1/audio/transcriptions` | Speech-to-text & subtitle generation (`json`, `verbose_json`, `diarized_json`, `text`, `srt`, `vtt`) |
| `POST` | `/v1/embeddings` | Semantic text embeddings (`float` or `base64`) |
| `POST` | `/v1/rerank` | Cohere/Jina-compatible document reranking |
| `GET` | `/v1/balance` | Inspect available balance, active holds, and team wallet info |
| `GET` | `/v1/usage` | Daily spend and token breakdown by model (`days=1..90`) |
| `GET` | `/v1/openapi.json` | OpenAPI 3.1 specification |

## Key Gateway Features

- **Streaming (SSE):** pass `"stream": true` on `/v1/chat/completions` or `/v1/messages`. Pass `"stream_options": {"include_usage": true}` to receive token usage in the final chunk.
- **Tool Calling & Structured JSON:** full OpenAI `tools` / `tool_choice` / `response_format` and Anthropic `tools` / `thinking` block support on capable models.
- **Prompt Caching:** models exposing cached input pricing automatically discount cache hits (`prompt_tokens_details.cached_tokens`).
- **Zero Data Retention (ZDR) & Routing:** pass `"provider": {"zdr": true}` to restrict execution strictly to Zero Data Retention endpoints, or control routing with `order`, `only`, `ignore`, and `allow_fallbacks`.
- **Idempotency:** pass `Idempotency-Key` (up to 200 chars) on `/v1/images/generations`, `/v1/audio/speech`, `/v1/audio/music`, and `/v1/videos` so retries after network drops never double-charge.
- **Response Headers:** every call returns `x-request-id` (`req_...`) and standard `x-ratelimit-*` headers.

---

← [Previous: Platform Overview](01-platform-overview.md) · [Next: Live Model Catalog →](03-models-and-pricing.md)
