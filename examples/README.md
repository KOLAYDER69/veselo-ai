# Runnable API & MCP Examples

Copy-paste scripts and IDE/agent config templates for **[Veselo AI](https://veselo.ai/en/)**:

- **Python (`examples/python/`):**
  - `chat_streaming.py` — SSE streaming chat via the official `openai` SDK.
  - `structured_json_and_tools.py` — JSON mode (`response_format`) and function calling (`tools`).
  - `media_video_and_image.py` — text-to-image + async video generation with `Idempotency-Key` polling.
  - `speech_and_transcribe.py` — TTS MP3 synthesis (`/v1/audio/speech`) + STT transcription (`/v1/audio/transcriptions`).
  - `embeddings_and_rerank.py` — RAG embeddings (`cohere/embed-v4.0`) + cross-encoder reranking (`cohere/rerank-v5.0-fast`).
- **JavaScript / Node.js (`examples/javascript/`):**
  - `openai_chat.mjs` — streaming completion via `openai` Node SDK.
  - `anthropic_messages.mjs` — Anthropic Messages call (`POST /v1/messages`) via `@anthropic-ai/sdk`.
  - `video_async.mjs` — native `fetch` async video job with polling.
- **curl (`examples/curl/`):**
  - `quickstart.sh` — end-to-end health, catalog, balance, chat, and rerank smoke script.
- **IDE & Agent Configs (`examples/configs/`):**
  - `opencode.jsonc` · `claude-code.settings.json` · `cursor-mcp.json` · `openclaw.env.example` · `sillytavern-guide.md`.

Set your API key before running authenticated scripts:

```bash
export VESELO_API_KEY="sk-vsl-YOUR_API_KEY"
```
