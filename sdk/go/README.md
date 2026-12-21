# Veselo AI Go SDK (`github.com/KOLAYDER69/veselo-ai/sdk/go`)

[![Go Reference](https://pkg.go.dev/badge/github.com/KOLAYDER69/veselo-ai/sdk/go.svg)](https://pkg.go.dev/github.com/KOLAYDER69/veselo-ai/sdk/go)
[![Website](https://img.shields.io/badge/website-veselo.ai-111111)](https://veselo.ai)
[![MCP](https://img.shields.io/badge/MCP-ai.veselo%2Fmcp-2563eb)](https://veselo.ai/docs/mcp)

Zero-dependency Go client for **[Veselo AI (veselo.ai)](https://veselo.ai)** — unified OpenAI- & Anthropic-compatible AI API gateway (205 models), OAuth 2.1 remote MCP server (`https://veselo.ai/mcp`), web AI Studio, and 83 free tools under one pay-as-you-go balance.

## Installation

```bash
go get github.com/KOLAYDER69/veselo-ai/sdk/go@v1.0.0
```

## Quick Start

```go
package main

import (
	"context"
	"fmt"
	"os"

	veselo "github.com/KOLAYDER69/veselo-ai/sdk/go"
)

func main() {
	client := veselo.NewClient(os.Getenv("VESELO_API_KEY"))
	models, err := client.ListModels(context.Background(), "text")
	if err != nil {
		panic(err)
	}
	fmt.Printf("Available text models: %d\n", len(models))
}
```

## Links

- **Platform:** [veselo.ai](https://veselo.ai)
- **Unified API & Live Pricing:** [veselo.ai/api](https://veselo.ai/api)
- **Developer Docs:** [veselo.ai/docs](https://veselo.ai/docs)
- **Remote MCP Server:** [veselo.ai/docs/mcp](https://veselo.ai/docs/mcp)
- **npm CLI:** [npmjs.com/package/veselo-ai](https://www.npmjs.com/package/veselo-ai)
- **JSR TypeScript Client:** [jsr.io/@veselo/client](https://jsr.io/@veselo/client)
