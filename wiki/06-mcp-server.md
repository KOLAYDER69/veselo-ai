# Remote MCP Server (`ai.veselo/mcp`)

Veselo AI provides a stateless **Streamable HTTP** Model Context Protocol (MCP) server at **`https://veselo.ai/mcp`** supporting **OAuth 2.1** (PKCE `S256` + RFC 7591 Dynamic Client Registration) as well as standard Bearer API keys.

- **Endpoint:** `https://veselo.ai/mcp`
- **Server Card (SEP-2127):** [`https://veselo.ai/mcp/server-card`](https://veselo.ai/mcp/server-card)
- **OAuth Protected Resource Metadata (RFC 9728):** `https://veselo.ai/.well-known/oauth-protected-resource/mcp`
- **OAuth Authorization Server Metadata (RFC 8414):** `https://veselo.ai/.well-known/oauth-authorization-server`
- **One-Click Connect Page:** [`https://veselo.ai/en/connect`](https://veselo.ai/en/connect)
- **Official MCP Registry:** `ai.veselo/mcp` (`v1.2.0`) · [Glama Listing](https://glama.ai/mcp/connectors/ai.veselo/mcp)

## Recommended Setup: OAuth 2.1 (Keyless)

Add the remote URL to your MCP client configuration (Claude, ChatGPT, Claude Code, Cursor, VS Code, Windsurf, or Codex):

```json
{
  "mcpServers": {
    "veselo": {
      "url": "https://veselo.ai/mcp"
    }
  }
}
```

On first connection, the server responds with `401 Unauthorized` + `WWW-Authenticate: Bearer resource_metadata="..."`. Your client opens the browser approval screen where you sign in, set an optional monthly spend cap, and approve access.

## Alternative Setup: Bearer API Key

For MCP clients without OAuth 2.1 support:

```json
{
  "mcpServers": {
    "veselo": {
      "type": "streamableHttp",
      "url": "https://veselo.ai/mcp",
      "headers": {
        "Authorization": "Bearer sk-vsl-YOUR_API_KEY"
      }
    }
  }
}
```

## Available MCP Tools (13 Tools)

| Tool | Description | Idempotent (`request_id`) |
|---|---|---|
| `list_models` | Filter active models by type (`text`, `image`, `video`, `audio`, `transcription`, `embedding`, `rerank`) or search query | — |
| `get_model` | Retrieve full parameters, modalities, and rates for a model | — |
| `list_voices` | Browse TTS voices by model, ISO 639-1 language, and gender | — |
| `chat` | Run a completion on any active text LLM | — |
| `generate_image` | Generate images from a prompt | Yes |
| `generate_video` | Start an async AI video generation job | Yes |
| `get_video` | Poll status and retrieve video download URL | — |
| `generate_speech` | Synthesize text-to-speech audio | Yes |
| `generate_music` | Compose an AI music track | Yes |
| `transcribe_audio` | Transcribe a public HTTPS audio/video URL | Yes |
| `rerank_documents` | Rerank up to 100 documents against a query | Yes |
| `get_balance` | Check available account/team balance | — |
| `get_usage` | Inspect recent API and MCP spend | — |

---

← [Previous: IDE & Agent Integrations](05-ide-and-agent-integrations.md) · [Next: AI Studio & Studio Pro →](07-ai-studio.md)
