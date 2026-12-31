# IDE, Agent & Bot Integrations

Because Veselo AI exposes standard **OpenAI (`/v1`)**, **Anthropic Messages (`/v1/messages`)**, and **MCP (`/mcp`)** interfaces, it plugs directly into virtually any modern coding IDE, agent framework, or chat frontend.

## Claude Code (`POST /v1/messages`)

Configure `~/.claude/settings.json` (or export environment variables) using the base URL **`https://veselo.ai`** (without `/v1`):

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://veselo.ai",
    "ANTHROPIC_AUTH_TOKEN": "sk-vsl-YOUR_API_KEY",
    "ANTHROPIC_API_KEY": "",
    "ANTHROPIC_MODEL": "z-ai/glm-5.4",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "z-ai/glm-5.4",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "z-ai/glm-5.4",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "deepseek/deepseek-v4.1-flash",
    "CLAUDE_CODE_SUBAGENT_MODEL": "deepseek/deepseek-v4.1-flash",
    "CLAUDE_CODE_MAX_CONTEXT_TOKENS": "1000000",
    "CLAUDE_CODE_MAX_OUTPUT_TOKENS": "8192"
  }
}
```

Or generate it automatically via the CLI:

```bash
npx veselo-ai config claude-code
```

## OpenCode (V2 & V1 + Remote MCP)

Save [`examples/configs/opencode.jsonc`](../examples/configs/opencode.jsonc) in your project root (`opencode.jsonc`) or globally (`~/.config/opencode/opencode.jsonc`):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "providers": {
    "veselo": {
      "name": "Veselo AI",
      "env": ["VESELO_API_KEY"],
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": { "baseURL": "https://veselo.ai/v1" },
      "models": {
        "anthropic/claude-sonnet-5-6": { "name": "Claude Sonnet 5.6" },
        "anthropic/claude-opus-5-6": { "name": "Claude Opus 5.6" },
        "google/gemini-4-neon": { "name": "Gemini 4 Neon" },
        "z-ai/glm-5.4": { "name": "GLM-5.4" },
        "qwen/qwen4-max": { "name": "Qwen4 Max" },
        "deepseek/deepseek-v4.1-flash-1214": { "name": "DeepSeek V4.1 Flash 1214" }
      }
    }
  },
  "mcp": {
    "servers": {
      "veselo": { "type": "remote", "url": "https://veselo.ai/mcp" }
    }
  }
}
```

Then export your key and launch OpenCode:

```bash
export VESELO_API_KEY="sk-vsl-YOUR_API_KEY"
opencode
# Optional: connect Remote MCP via OAuth 2.1 (no API key needed for MCP tools)
opencode mcp auth veselo
```

> Native catalog onboarding for `/connect` is tracked in [`anomalyco/models.dev#17630`](https://github.com/anomalyco/models.dev/pull/17630).

## Cursor, Cline, Roo Code, Kilo Code & Continue

1. Choose **OpenAI Compatible** as the provider.
2. Set **Base URL** to `https://veselo.ai/v1`.
3. Paste your `sk-vsl-...` API key.
4. Enter any active model ID from `GET /v1/models` (for example `z-ai/glm-5.4`, `deepseek/deepseek-v4.1-flash`, `moonshotai/kimi-k3.1-pro`, or `qwen/qwen4-max`).

## OpenClaw

```env
OPENAI_BASE_URL=https://veselo.ai/v1
OPENAI_API_KEY=sk-vsl-YOUR_API_KEY
OPENCLAW_MODEL=z-ai/glm-5.4
OPENCLAW_FAST_MODEL=deepseek/deepseek-v4.1-flash
```

## SillyTavern & JanitorAI

- **API Type:** Chat Completion → **Custom (OpenAI-compatible)**
- **Endpoint URL:** `https://veselo.ai/v1`
- **API Key:** `sk-vsl-...`
- **Model ID:** e.g. `deepseek/deepseek-v4.1-flash-uncensored` or `z-ai/glm-5.4-uncensored`

## LangChain, LlamaIndex, Vercel AI SDK & n8n

Point the standard OpenAI client / node `baseURL` to `https://veselo.ai/v1` and supply your `sk-vsl-...` key. No custom plugins or adapters are required.

---

← [Previous: Uncensored Models](04-uncensored-models.md) · [Next: Remote MCP Server →](06-mcp-server.md)
