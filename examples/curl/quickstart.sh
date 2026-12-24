#!/usr/bin/env bash
# Quick verification script for the Veselo AI API (https://veselo.ai/v1) using curl.
# Usage:
#   export VESELO_API_KEY="sk-vsl-..."
#   bash examples/curl/quickstart.sh
set -euo pipefail

API_BASE="https://veselo.ai/v1"

echo "==> 1. Public model catalog (no auth required)"
curl -sS "${API_BASE}/models" | head -c 500
echo -e "\n"

if [ -z "${VESELO_API_KEY:-}" ]; then
  echo "Set VESELO_API_KEY to run authenticated endpoints:"
  echo '  export VESELO_API_KEY="sk-vsl-..."'
  exit 0
fi

echo "==> 2. Account balance check (free read endpoint)"
curl -sS "${API_BASE}/balance" \
  -H "Authorization: Bearer ${VESELO_API_KEY}"
echo -e "\n"

echo "==> 3. Chat completion (POST /v1/chat/completions)"
curl -sS "${API_BASE}/chat/completions" \
  -H "Authorization: Bearer ${VESELO_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek/deepseek-v4.1-flash",
    "max_tokens": 200,
    "messages": [
      {"role": "user", "content": "Give 3 key benefits of using a unified multi-modal AI gateway."}
    ]
  }'
echo -e "\n"

echo "==> 4. Semantic document rerank (POST /v1/rerank)"
curl -sS "${API_BASE}/rerank" \
  -H "Authorization: Bearer ${VESELO_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "cohere/rerank-v5.0-fast",
    "query": "How does remote MCP authentication work?",
    "top_n": 2,
    "documents": [
      "Veselo AI MCP uses Streamable HTTP with OAuth 2.1 PKCE and Dynamic Client Registration.",
      "Video jobs return HTTP 202 and can be polled via GET /v1/videos/{id}.",
      "Embeddings return float or base64 vectors compatible with OpenAI SDKs."
    ]
  }'
echo -e "\n"
