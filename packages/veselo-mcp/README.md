# Veselo AI Stdio MCP Server (`@veselo/mcp-server`)

Zero-dependency **Model Context Protocol (MCP)** stdio server for [Veselo AI](https://veselo.ai/en/) (`210+` text LLM, image, video, TTS, music, STT, embedding, and rerank models).

## Quick Start

### Run with Node.js (Node >= 18)

```bash
# Discovery tools (list_models, get_model, list_voices) work without an API key:
node packages/veselo-mcp/index.mjs

# Enable generation and account tools with your API key:
VESELO_API_KEY="sk-vsl-YOUR_API_KEY" node packages/veselo-mcp/index.mjs
```

### Run with Docker

```bash
docker build -t veselo-mcp .
docker run --rm -i -e VESELO_API_KEY="sk-vsl-YOUR_API_KEY" veselo-mcp
```

### Prefer Keyless OAuth 2.1 (Remote Streamable HTTP)?

Connect directly to `https://veselo.ai/mcp` — see [`wiki/06-mcp-server.md`](../../wiki/06-mcp-server.md) or [veselo.ai/en/connect](https://veselo.ai/en/connect).
