# Contributing

This repository hosts the official public documentation, wiki, SDKs, CLI, and runnable integration examples for **[Veselo AI (veselo.ai)](https://veselo.ai/en/)**, operated by VSL Corp LLC.

## How You Can Help

- Fix typos, outdated parameters, or broken links in `wiki/`, `cookbooks/`, and `examples/`.
- Add runnable examples for new SDKs, frameworks, IDEs, or MCP clients.
- Improve integration guides for Claude Code, Cursor, Cline, Roo Code, Windsurf, VS Code, Codex CLI, OpenCode, n8n, LangChain, LlamaIndex, and Vercel AI SDK.

## Pull Request Guidelines

1. **No API keys or secrets.** Always use the `VESELO_API_KEY` environment variable or a placeholder like `sk-vsl-YOUR_API_KEY`.
2. **Verifiable facts only.** Keep model lists and capabilities synchronized with the live public endpoint `https://veselo.ai/v1/models`:
   ```bash
   node scripts/sync-catalog.mjs
   node scripts/generate-benchmark-dataset.mjs
   ```
3. **Validate syntax before opening a PR** (`node --check` for JS/MJS, `python3 -m py_compile` for Python, `go test ./...` for Go, and valid JSON for configs).
4. **Accurate model coverage.** The API gateway provides open-weight and partner text LLMs (DeepSeek, Qwen, Z.ai GLM, Moonshot Kimi, xAI Grok, Mistral, MiniMax, Amazon Ergo, Meta Llama, Cohere, Tencent Hunyuan) plus multimodal media models (image, video, TTS, music, STT), Anthropic `/v1/messages` compatibility, and an OAuth 2.1 remote MCP server (`/mcp`). Proprietary text LLMs from OpenAI (GPT text), Anthropic (Claude text), and Google (Gemini text) are not listed in `/v1/models`.

## Support & Feedback

- General and API support: [support@veselo.ai](mailto:support@veselo.ai) or [veselo.ai/en/help](https://veselo.ai/en/help) (Daily 07:00–17:00 UTC).
- Live operational status: [veselo.ai/en/status](https://veselo.ai/en/status).
