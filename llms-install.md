# Installing Veselo AI MCP Server (`ai.veselo/mcp`)

This guide provides machine-readable instructions for AI coding assistants (Cline, Roo Code, Cursor, Claude Code, Windsurf, VS Code) to configure the **Veselo AI remote MCP server** (`https://veselo.ai/mcp`).

## Recommended Setup: Streamable HTTP + OAuth 2.1 (No API Key Copying)

Veselo's remote MCP server supports **OAuth 2.1 (PKCE + Dynamic Client Registration)** via standard `.well-known/oauth-protected-resource` and `.well-known/oauth-authorization-server` discovery.

Add the following entry to the user's MCP settings JSON (e.g., `cline_mcp_settings.json`, `.cursor/mcp.json`, or VS Code MCP config):

```json
{
  "mcpServers": {
    "veselo": {
      "url": "https://veselo.ai/mcp"
    }
  }
}
```

When the client connects for the first time, it opens a browser authorization page on `https://veselo.ai` where the user approves access in one click.

## Alternative Setup: Bearer API Key

If the MCP client does not support OAuth 2.1 yet, ask the user for their Veselo API key (`sk-vsl-...`, created at https://veselo.ai/developer) and configure:

```json
{
  "mcpServers": {
    "veselo": {
      "type": "streamableHttp",
      "url": "https://veselo.ai/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VESELO_API_KEY"
      }
    }
  }
}
```

You can also generate ready-to-paste configs via the official zero-dependency CLI:

```bash
npx veselo-ai config mcp --oauth
npx veselo-ai config mcp --key
npx veselo-ai models --limit 20
```

## Available MCP Tools (13 Tools)

- Model discovery & pricing (`list_models`, `get_balance`)
- Text chat & reasoning across 88 LLMs
- Image generation & editing (16 models)
- Video generation (25 models)
- Speech synthesis / TTS (45 models) & music generation (3 models)
- Audio transcription / STT (21 models)
- Semantic embeddings & reranking (7 models)

## Verification & Links

- **MCP Endpoint:** `https://veselo.ai/mcp`
- **MCP Server Card:** `https://veselo.ai/mcp/server-card`
- **Official MCP Registry:** `ai.veselo/mcp`
- **Glama Connector:** https://glama.ai/mcp/connectors/ai.veselo/mcp
- **Documentation:** https://veselo.ai/docs/mcp
- **OpenAPI 3.1 Spec:** https://veselo.ai/v1/openapi.json
- **npm CLI:** https://www.npmjs.com/package/veselo-ai
