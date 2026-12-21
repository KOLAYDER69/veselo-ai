# `veselo-ai` CLI

[![Website](https://img.shields.io/badge/website-veselo.ai-111111)](https://veselo.ai)
[![MCP Registry](https://img.shields.io/badge/MCP-ai.veselo%2Fmcp-2563eb)](https://veselo.ai/docs/mcp)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/KOLAYDER69/veselo-ai/blob/main/LICENSE)

Zero-dependency CLI (Node.js 18+) for **[Veselo AI (veselo.ai)](https://veselo.ai)** — a unified OpenAI & Anthropic-compatible AI API gateway, remote MCP server (`https://veselo.ai/mcp`), AI Studio, and browser-based creative tools with access to **200+ text, image, video, audio, speech, and embedding models** billed transparently in RUB without VPN.

## Quick Start

Run directly with `npx` — no installation required:

```bash
# List live models and prices (no API key required)
npx veselo-ai models --type text --limit 15
npx veselo-ai models --type image --limit 10
npx veselo-ai models --type video --limit 10

# Generate ready-to-paste IDE & agent configs
npx veselo-ai config claude-code
npx veselo-ai config mcp --oauth
npx veselo-ai config mcp --key
npx veselo-ai config openclaw

# Check your account balance
export VESELO_API_KEY="sk-vsl-..."
npx veselo-ai balance
```

## Global Installation

```bash
npm install -g veselo-ai
veselo-ai help
```

## Remote MCP Server (`ai.veselo/mcp`)

Connect Cursor, Claude Code, Cline, Roo Code, Windsurf, or VS Code to `https://veselo.ai/mcp` via OAuth 2.1 (PKCE + Dynamic Client Registration) or API key:

```json
{
  "mcpServers": {
    "veselo": {
      "url": "https://veselo.ai/mcp"
    }
  }
}
```

## Links & Documentation

- **Platform:** [veselo.ai](https://veselo.ai)
- **Unified API & Live Pricing:** [veselo.ai/api](https://veselo.ai/api)
- **Developer Docs:** [veselo.ai/docs](https://veselo.ai/docs)
- **Remote MCP Server Guide:** [veselo.ai/docs/mcp](https://veselo.ai/docs/mcp) · [Glama Connector](https://glama.ai/mcp/connectors/ai.veselo/mcp)
- **AI Studio:** [veselo.ai/studio](https://veselo.ai/studio)
- **Free Online Tools:** [veselo.ai/instrumenty](https://veselo.ai/instrumenty)
- **Knowledge Base & Recipes:** [github.com/KOLAYDER69/veselo-ai](https://github.com/KOLAYDER69/veselo-ai)

---

### По-русски

Официальная утилита без внешних зависимостей для платформы **[Весело (veselo.ai)](https://veselo.ai)** — единый OpenAI/Anthropic-совместимый API и удалённый MCP-сервер с доступом к 200+ ИИ-моделям за рубли без VPN. Команды `npx veselo-ai models`, `npx veselo-ai balance` и `npx veselo-ai config` помогают за секунду проверить цены, баланс и настроить Claude Code, Cursor, Cline, Roo Code и OpenClaw.
