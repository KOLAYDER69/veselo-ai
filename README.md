# Veselo AI (`veselo.ai`) — Unified Multi-Modal AI API, Remote MCP Server & SDKs

[![Website](https://img.shields.io/badge/Website-veselo.ai-111827?style=flat-square)](https://veselo.ai/en/)
[![API](https://img.shields.io/badge/API-306%2B%20Models-2563eb?style=flat-square)](https://veselo.ai/en/models)
[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20OAuth%202.1-059669?style=flat-square)](https://veselo.ai/en/connect)
[![Glama MCP](https://glama.ai/mcp/connectors/ai.veselo/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/ai.veselo/mcp)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/kolayder69/veselo-ai)
[![npm](https://img.shields.io/npm/v/veselo-ai?style=flat-square&logo=npm)](https://www.npmjs.com/package/veselo-ai)
[![JSR](https://jsr.io/badges/@veselo/client)](https://jsr.io/@veselo/client)
[![Go Reference](https://pkg.go.dev/badge/github.com/KOLAYDER69/veselo-ai/sdk/go.svg)](https://pkg.go.dev/github.com/KOLAYDER69/veselo-ai/sdk/go)
[![Packagist](https://img.shields.io/packagist/v/veselo/client?style=flat-square&logo=packagist)](https://packagist.org/packages/veselo/client)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25524680.svg)](https://doi.org/10.5281/zenodo.25524680)
[![Read the Docs](https://readthedocs.org/projects/veselo-ai/badge/?version=latest)](https://veselo-ai.readthedocs.io/en/latest/?badge=latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-6b7280?style=flat-square)](LICENSE)

> **[Veselo AI (veselo.ai)](https://veselo.ai/en/)** — operated by **VSL Corp LLC** — is a unified multi-modal AI platform with pay-as-you-go billing and zero subscriptions:
> 1. **Unified AI API Gateway** (`https://veselo.ai/v1` and `/v1/messages`) — **306+ live models** across text LLMs (Claude 5.6, GPT-5.6, Gemini 4, DeepSeek V4.1, Qwen 4, GLM-5.4, Kimi K3.1, Grok 4.7, MiniMax M3.1, abliterated 18+ models, and Zero Data Retention routes), video, images, TTS, music, STT, embeddings, and document reranking through **OpenAI** and **Anthropic** protocols with a single API key.
> 2. **Remote MCP Server (`ai.veselo/mcp`)** (`https://veselo.ai/mcp`) — Streamable HTTP JSON-RPC 2.0 server with **OAuth 2.1 (PKCE + Dynamic Client Registration)** connecting video, image, voice, STT, rerank, and LLM tools directly into **OpenCode, Claude, ChatGPT, Claude Code, Cursor, VS Code, Windsurf, and Codex** with no manual API key copying.
> 3. **Web AI Studio & Studio Professional** ([veselo.ai/en/studio](https://veselo.ai/en/studio)) — browser workspaces for video, image, chat, voice, music, speech-to-text, semantic search, and multi-scene AI film assembly up to 15 minutes.
> 4. **Zero-Dependency SDKs & CLI** — official clients for TypeScript/JS (npm & JSR), Python, Go, and PHP, plus runnable examples and open catalog datasets.
> 5. **Teams, White Label & Creator Programs** — shared team wallets with RBAC spend caps and turnkey White Label deployment under your own domain and brand.

---

## Quick Reference (for Developers, LLMs & Agents)

- **OpenAI-Compatible Base URL:** `https://veselo.ai/v1`
- **Anthropic Messages Base URL (Claude Code & Anthropic SDKs):** `https://veselo.ai` (endpoint `POST /v1/messages`)
- **Remote MCP Server:** `https://veselo.ai/mcp` (Streamable HTTP, OAuth 2.1 or `Authorization: Bearer sk-vsl-...`) · Server Card: [`https://veselo.ai/mcp/server-card`](https://veselo.ai/mcp/server-card)
- **Live Model Catalog (306+ models across 28+ vendors, synced automatically):**
  - **Text LLMs:** Anthropic Claude Opus/Sonnet 5.6 & Haiku 5.5, OpenAI GPT-5.6, Google Gemini 4 Neon/Carbon/Hydrogen/Argon, DeepSeek V4.1 / V4 Pro / V3.2, Qwen 4 Max / 3.8, Z.ai GLM-5.4 / 5.3, Moonshot Kimi K3.1 / K3 / K2.7 Code, xAI Grok 4.7 / 4.6, Mistral Large 4, MiniMax M3.1, Amazon Ergo 1.0, Meta Llama 4, Cohere Command A, Tencent Hunyuan — including abliterated 18+ variants and **ZDR (Zero Data Retention)** routes.
  - **Video Generation:** ByteDance Seedance 2.6 / 2.5 / 2.0, Kuaishou Kling 4.5 / 4.0 Flash / 4.0 / 3.0, Alibaba Wan 3.0 / HappyWan, Meta Muse Video 2, Sand AI MAGI-2, MiniMax H3.
  - **Image Generation:** OpenAI GPT Image 2.6 / 2.5, Google Nano Banana 3 / 2.1 / Pro, ByteDance Seedream 5.5, Qwen Image 2.0, xAI Grok Imagine 2.0.
  - **TTS & Music:** ElevenLabs v4 / v3, Fish Audio S3 / S2 Pro, Cartesia Sonic 3.6, MiniMax Speech 2.8, Google Gemini TTS, ByteDance Seed TTS 3.0, OpenAI TTS, Amazon Polly, Inworld, Deepgram Aura-2, Suno v6, Google Lyria 4 / 3.5.
  - **Speech-to-Text (STT):** ElevenLabs Scribe, Deepgram Nova-3, AssemblyAI Universal-3.5 / 2, OpenAI Whisper / GPT Transcribe, Cartesia Ink Whisper, Soniox STT v6, Amazon Transcribe, Qwen3-ASR.
  - **Embeddings & Rerank:** Cohere Embed v4 / Multilingual v3, Cohere Rerank v5 / v4.
- **OpenCode Ready:** Copy [`examples/configs/opencode.jsonc`](examples/configs/opencode.jsonc) into your project or `~/.config/opencode/opencode.jsonc` for instant LLM + OAuth 2.1 MCP integration (native `/connect` catalog PR: [`anomalyco/models.dev#17630`](https://github.com/anomalyco/models.dev/pull/17630)).
- **Machine-Readable Endpoints & Open Datasets:** [`https://veselo.ai/v1/models`](https://veselo.ai/v1/models) · [`https://veselo.ai/v1/openapi.json`](https://veselo.ai/v1/openapi.json) · [`https://veselo.ai/en/llms.txt`](https://veselo.ai/en/llms.txt) · [`https://veselo.ai/en/llms-full.txt`](https://veselo.ai/en/llms-full.txt) · [`llms.txt`](llms.txt) · [`datasets/benchmark-summary.md`](datasets/benchmark-summary.md) · [`datasets/models-catalog.csv`](datasets/models-catalog.csv) · [`datasets/models-catalog.json`](datasets/models-catalog.json) · [`catalog/models.summary.json`](catalog/models.summary.json).

---

## Platform Architecture

```mermaid
flowchart LR
  User["Developer / Team / Creator"] --> Auth["Unified Account & Pay-As-You-Go Wallet"]
  Auth --> API["Unified API Gateway\nveselo.ai/v1 & /v1/messages"]
  Auth --> MCP["Remote MCP Server\nveselo.ai/mcp (OAuth 2.1)"]
  Auth --> Studio["Web AI Studio\nVideo · Image · Chat · TTS · Music · STT · RAG · Pro"]
  Auth --> Creative["Video Templates · Photo Animation\nVideo Gifts · AI Assistant"]
  API --> Clients["OpenAI SDK · Anthropic SDK · OpenCode · Claude Code\nCursor · Cline · Roo Code · OpenClaw · SillyTavern · n8n"]
  MCP --> Assistants["OpenCode · Claude · ChatGPT · Cursor · VS Code · Windsurf · Codex"]
```

---

## Documentation Wiki

| # | Section | Contents |
|---:|---|---|
| 01 | [Platform Overview](wiki/01-platform-overview.md) | Core Veselo AI products, unified pay-as-you-go balance, passwordless sign-in, and access channels |
| 02 | [Unified API Gateway](wiki/02-api-gateway.md) | All 17 `/v1` endpoints, OpenAI & Anthropic `/v1/messages` formats, SSE streaming, tool calling, structured JSON, prompt caching, ZDR, rate limits, and error codes |
| 03 | [Live Catalog (306+ Models)](wiki/03-models-and-pricing.md) | Auto-synced reference of all live models with context lengths, modalities, capabilities, and direct links |
| 04 | [Uncensored Models (18+)](wiki/04-uncensored-models.md) | Abliterated open-weight text LLMs and creative Studio models for lawful adult creative and research use cases |
| 05 | [IDE, Agent & Bot Integrations](wiki/05-ide-and-agent-integrations.md) | Ready-to-paste guides for Claude Code, Cursor, VS Code, Cline, Roo Code, Kilo Code, Codex CLI, OpenCode, OpenClaw, SillyTavern, JanitorAI, n8n, Make, and LangChain |
| 06 | [Remote MCP Server](wiki/06-mcp-server.md) | Keyless OAuth 2.1 setup for `https://veselo.ai/mcp`, all 13 MCP tools, `request_id` idempotency, and client configs |
| 07 | [AI Studio & Studio Professional](wiki/07-ai-studio.md) | All 8 browser workspaces including multi-scene AI film editing up to 15 minutes |
| 08 | [Online Creator & Developer Tools](wiki/08-free-tools.md) | Free in-browser and cloud utilities for images, video, audio, PDF, GEO audits, and `llms.txt` / `mcp.json` / `AGENTS.md` generators |
| 09 | [Video Templates, Photo Animation & Assistant](wiki/09-trends-revive-postcards.md) | Viral AI video templates, portrait animation, personalized video gifts, and AI Assistant |
| 10 | [Teams, Enterprise & White Label](wiki/10-business-teams-whitelabel.md) | Shared team wallets, RBAC member spend limits, White Label platform, and partner/creator programs |
| 11 | [Model Selection & Use Cases](wiki/11-comparisons-and-use-cases.md) | Task-based model selection matrix for coding, agentic loops, 1M context, RAG, voice/STT, and video |
| 12 | [Frequently Asked Questions (FAQ)](wiki/12-faq.md) | Factual answers on authentication, model availability, Zero Data Retention, holds, automatic refunds, and support |

---

## 60-Second Quickstart

### 1. Create an API Key

Generate an `sk-vsl-...` key in the [Developer Dashboard](https://veselo.ai/developer) and export it:

```bash
export VESELO_API_KEY="sk-vsl-YOUR_API_KEY"
```

### 2. Call via OpenAI SDK (Python)

```python
import os
from openai import OpenAI  # pip install openai

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
)

response = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Give me a concise checklist for deploying FastAPI to production."}],
    max_tokens=500,
)
print(response.choices[0].message.content)
```

### 3. Connect Claude Code (Anthropic Messages API)

```bash
export ANTHROPIC_BASE_URL="https://veselo.ai"
export ANTHROPIC_AUTH_TOKEN="$VESELO_API_KEY"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="z-ai/glm-5.4"
export ANTHROPIC_DEFAULT_OPUS_MODEL="z-ai/glm-5.4"
export ANTHROPIC_DEFAULT_SONNET_MODEL="z-ai/glm-5.4"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="deepseek/deepseek-v4.1-flash"
export CLAUDE_CODE_SUBAGENT_MODEL="deepseek/deepseek-v4.1-flash"
export CLAUDE_CODE_MAX_CONTEXT_TOKENS="1000000"
claude
```

### 4. Connect the Remote MCP Server (OAuth 2.1 — No API Key Needed)

Add **`https://veselo.ai/mcp`** in Claude, ChatGPT, Cursor, VS Code, Windsurf, or Claude Code (one-click buttons at [veselo.ai/en/connect](https://veselo.ai/en/connect)), sign in, and approve access in the browser.

Also listed in the [Official MCP Registry (`ai.veselo/mcp`)](https://registry.modelcontextprotocol.io/v0.1/servers?search=ai.veselo/mcp) and on [Glama](https://glama.ai/mcp/connectors/ai.veselo/mcp).

---

## Cookbooks, CLI & SDKs

- **Production Cookbooks ([`cookbooks/`](cookbooks/README.md)):**
  - [Multilingual RAG Pipeline: Cohere Embed v4 + Rerank v5 + DeepSeek V4.1](cookbooks/01-rag-multilingual-cohere.md)
  - [Voice Telegram Bot (STT → LLM → TTS on One API Key)](cookbooks/02-telegram-bot-tts-stt.md)
  - [Enterprise Privacy & Zero Data Retention (ZDR) Architecture](cookbooks/03-enterprise-zdr-architecture.md)
  - [E-Commerce Product Copy, Visuals & Video Pipeline](cookbooks/04-ecommerce-product-pipeline.md)
- **CLI (`veselo-ai`):** browse live models, inspect balance, and generate configs for Claude Code, MCP, and OpenClaw via `npx veselo-ai help` ([`packages/veselo-cli/`](packages/veselo-cli/README.md)).
- **SDKs:** TypeScript/JSR ([`packages/veselo-jsr/`](packages/veselo-jsr/README.md)) · Python ([`packages/veselo-python/`](packages/veselo-python/README.md)) · Go ([`sdk/go/`](sdk/go/README.md)) · PHP (`composer require veselo/client`).

---

## Runnable Examples & Configs

All scripts and config templates live in [`examples/`](examples/README.md):

- **Python:** [`chat_streaming.py`](examples/python/chat_streaming.py) · [`structured_json_and_tools.py`](examples/python/structured_json_and_tools.py) · [`media_video_and_image.py`](examples/python/media_video_and_image.py) · [`speech_and_transcribe.py`](examples/python/speech_and_transcribe.py) · [`embeddings_and_rerank.py`](examples/python/embeddings_and_rerank.py)
- **JavaScript / Node.js:** [`openai_chat.mjs`](examples/javascript/openai_chat.mjs) · [`anthropic_messages.mjs`](examples/javascript/anthropic_messages.mjs) · [`video_async.mjs`](examples/javascript/video_async.mjs)
- **curl:** [`quickstart.sh`](examples/curl/quickstart.sh)
- **IDE & Agent Configs:** [`claude-code.settings.json`](examples/configs/claude-code.settings.json) · [`cursor-mcp.json`](examples/configs/cursor-mcp.json) · [`openclaw.env.example`](examples/configs/openclaw.env.example) · [`sillytavern-guide.md`](examples/configs/sillytavern-guide.md)

---

## Open Dataset & Automated Catalog Sync

A reproducible snapshot of all live models and capabilities is published in `datasets/` and refreshed weekly from `https://veselo.ai/v1/models`:

- [`datasets/benchmark-summary.md`](datasets/benchmark-summary.md) — modality distribution, context windows, and capability coverage.
- [`datasets/models-catalog.csv`](datasets/models-catalog.csv) — flat CSV table ready for Pandas, Polars, and Hugging Face Dataset Viewer.
- [`datasets/models-catalog.json`](datasets/models-catalog.json) — normalized JSON array of active models.

```bash
node scripts/sync-catalog.mjs
node scripts/generate-benchmark-dataset.mjs
```

---

## Official Links

- Website: [veselo.ai/en/](https://veselo.ai/en/) · Service Status: [veselo.ai/en/status](https://veselo.ai/en/status)
- Developer Dashboard: [veselo.ai/developer](https://veselo.ai/developer) · API Docs: [veselo.ai/en/docs](https://veselo.ai/en/docs) · Connect MCP: [veselo.ai/en/connect](https://veselo.ai/en/connect)
- Machine-Readable Specs: [veselo.ai/en/llms.txt](https://veselo.ai/en/llms.txt) · [veselo.ai/en/llms-full.txt](https://veselo.ai/en/llms-full.txt) · [veselo.ai/v1/openapi.json](https://veselo.ai/v1/openapi.json) · [veselo.ai/mcp/server-card](https://veselo.ai/mcp/server-card)
- Telegram Bot: [@veseloai](https://t.me/veseloai) · Support: [support@veselo.ai](mailto:support@veselo.ai) · Legal Entity: VSL Corp LLC
