# `@veselo/client`

[![Website](https://img.shields.io/badge/website-veselo.ai-111111)](https://veselo.ai)
[![MCP](https://img.shields.io/badge/MCP-ai.veselo%2Fmcp-2563eb)](https://veselo.ai/docs/mcp)
[![npm CLI](https://img.shields.io/npm/v/veselo-ai)](https://www.npmjs.com/package/veselo-ai)

Zero-dependency TypeScript client for **[Veselo AI (veselo.ai)](https://veselo.ai)** — a unified OpenAI & Anthropic-compatible AI API gateway (205 text, image, video, TTS, STT, music, embedding, and rerank models), OAuth 2.1 remote MCP server (`https://veselo.ai/mcp`), web AI Studio, and 83 free browser/server tools under one pay-as-you-go balance.

## Installation

```bash
# Deno
deno add jsr:@veselo/client

# Node.js / npm
npx jsr add @veselo/client

# Bun
bunx jsr add @veselo/client
```

## Quick Start

```ts
import { VeseloClient } from "@veselo/client";

// Public model catalog (no API key required)
const publicClient = new VeseloClient();
const textModels = await publicClient.listModels({ type: "text" });
console.log(`Available text models: ${textModels.length}`);

// Chat completion & balance check
const client = new VeseloClient({ apiKey: process.env.VESELO_API_KEY });
const balance = await client.getBalance();
const reply = await client.chat({
  model: "deepseek/deepseek-v4.1-flash",
  messages: [{ role: "user", content: "Hello from @veselo/client!" }],
});
console.log(reply.choices[0]?.message.content, balance);
```

## Links

- **Platform:** [veselo.ai](https://veselo.ai)
- **Unified API & Live Pricing:** [veselo.ai/api](https://veselo.ai/api)
- **Developer Docs:** [veselo.ai/docs](https://veselo.ai/docs)
- **Remote MCP Server (`ai.veselo/mcp`):** [veselo.ai/docs/mcp](https://veselo.ai/docs/mcp) · [Glama Connector](https://glama.ai/mcp/connectors/ai.veselo/mcp)
- **AI Studio:** [veselo.ai/studio](https://veselo.ai/studio)
- **83 Free Online Tools:** [veselo.ai/instrumenty](https://veselo.ai/instrumenty)
- **GitHub Knowledge Base & CLI:** [github.com/KOLAYDER69/veselo-ai](https://github.com/KOLAYDER69/veselo-ai)
- **npm CLI:** [npmjs.com/package/veselo-ai](https://www.npmjs.com/package/veselo-ai)
