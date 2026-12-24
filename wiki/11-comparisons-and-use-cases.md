# Model Selection & Use-Case Matrix

Use this quick decision matrix to pick active models from `GET https://veselo.ai/v1/models` by workload:

| Workload | Recommended Models | Endpoint |
|---|---|---|
| **Agentic Coding & Claude Code** | `z-ai/glm-5.4`, `deepseek/deepseek-v4.1-flash`, `moonshotai/kimi-k3.1-pro`, `qwen/qwen4-max` | `POST /v1/messages` or `/v1/chat/completions` |
| **Fast High-Volume Chat & Extraction** | `deepseek/deepseek-v4.1-flash`, `qwen/qwen3.8-flash`, `z-ai/glm-5.3-flash` | `POST /v1/chat/completions` |
| **Deep Reasoning & Architecture** | `deepseek/deepseek-v4-pro`, `x-ai/grok-4.7`, `mistralai/mistral-large-4`, `qwen/qwen4-max` | `POST /v1/chat/completions` |
| **Long Context (200K–1M Tokens)** | Check `context_length` in `GET /v1/models` (e.g., Qwen, Kimi, Grok, Llama 4) | `POST /v1/chat/completions` |
| **Uncensored Creative Writing (18+)** | `deepseek/deepseek-v4.1-flash-uncensored`, `z-ai/glm-5.4-uncensored`, `moonshotai/kimi-k3.1-pro-uncensored` | `POST /v1/chat/completions` |
| **Zero Data Retention (Enterprise)** | Filter models where `providers[].zdr == true` and pass `"provider": {"zdr": true}` | `POST /v1/chat/completions` |
| **RAG Embeddings & Reranking** | `cohere/embed-v4.0` + `cohere/rerank-v5.0-fast` / `cohere/rerank-v5.0-pro` | `POST /v1/embeddings`, `POST /v1/rerank` |
| **Image Generation** | `openai/gpt-image-2.6-flare`, `google/nano-banana-3`, `bytedance-seed/seedream-5.5` | `POST /v1/images/generations` |
| **Video Generation** | `kwaivgi/kling-4.0-flash`, `kwaivgi/kling-4.5-preview`, `bytedance/seedance-2.6`, `meta/muse-video-2` | `POST /v1/videos` |
| **Text-to-Speech (TTS)** | `elevenlabs/eleven-v3`, `cartesia/sonic-3.6`, `fishaudio/s3`, `google/gemini-3.8-flash-tts` | `POST /v1/audio/speech` |
| **Speech-to-Text (STT)** | `deepgram/nova-3`, `elevenlabs/scribe-v2`, `assemblyai/universal-3.5`, `openai/whisper-1` | `POST /v1/audio/transcriptions` |
| **Music Generation** | `suno/v6`, `google/lyria-4` | `POST /v1/audio/music` |

Always verify exact live IDs via `GET https://veselo.ai/v1/models` before pinning models in production.

---

← [Previous: Teams, Enterprise & White Label](10-business-teams-whitelabel.md) · [Next: FAQ →](12-faq.md)
