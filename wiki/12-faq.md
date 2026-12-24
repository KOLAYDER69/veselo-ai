# Frequently Asked Questions (FAQ)

### 1. Which SDKs and protocols are supported?
Veselo AI supports standard **OpenAI SDKs** (`base_url="https://veselo.ai/v1"`), **Anthropic Messages SDKs & Claude Code** (`ANTHROPIC_BASE_URL="https://veselo.ai"`), **Cohere/Jina-compatible rerank** (`/v1/rerank`), and **Streamable HTTP MCP** (`https://veselo.ai/mcp`) with OAuth 2.1.

### 2. Which models are available — and which are not?
`GET https://veselo.ai/v1/models` exposes **210+ active models** across DeepSeek, Qwen, Z.ai GLM, Moonshot Kimi, xAI Grok, Mistral, MiniMax, Amazon Ergo, Meta Llama, Cohere, ByteDance Seedance/Seedream, Kling, Wan, ElevenLabs, Fish Audio, Cartesia, Deepgram, AssemblyAI, Suno, plus OpenAI and Google **media models** (image, TTS, STT, music). Proprietary text LLMs from OpenAI (GPT text), Anthropic (Claude text), and Google (Gemini text) are not listed in `/v1/models`.

### 3. How does balance holding and refunding work?
Before executing a request, the gateway places a temporary hold covering the worst-case token/media cost, then settles exact actual usage upon completion and releases any unused remainder immediately. Failed upstream requests that return no output are automatically refunded in full.

### 4. Does Veselo AI support Zero Data Retention (ZDR)?
Yes. Inspect `GET /v1/models/{vendor}/{model}/endpoints` for `"zdr": true` and pass `"provider": {"zdr": true}` in your request to guarantee routing exclusively through ZDR-compliant endpoints. Audio files uploaded to `/v1/audio/transcriptions` are deleted immediately after processing.

### 5. How do I avoid double-charging when retrying timed-out media calls?
Send an `Idempotency-Key` header (up to 200 characters) on REST media endpoints (`/v1/images/generations`, `/v1/audio/speech`, `/v1/audio/music`, `/v1/videos`), or pass `request_id` on paid MCP tools. Retrying with the same key and identical payload returns the same result without charging twice.

### 6. Who operates Veselo AI and how do I reach support?
Veselo AI is operated by **VSL Corp LLC**.
- General support: [support@veselo.ai](mailto:support@veselo.ai) (Daily 07:00–17:00 UTC)
- Billing & refunds: [payments@veselo.ai](mailto:payments@veselo.ai)
- Business & White Label: [business@veselo.ai](mailto:business@veselo.ai)
- Service status: [veselo.ai/en/status](https://veselo.ai/en/status)

---

← [Previous: Model Selection & Use Cases](11-comparisons-and-use-cases.md) · [Back to Wiki Home](index.md)
