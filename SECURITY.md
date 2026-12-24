# Security Policy

This repository contains public documentation, SDKs, CLI tools, and integration examples for **[Veselo AI (veselo.ai)](https://veselo.ai/en/)**, operated by VSL Corp LLC.

## Reporting a Vulnerability

If you discover a security issue in `veselo.ai`, the REST API (`https://veselo.ai/v1`), the remote MCP server (`https://veselo.ai/mcp`), or any SDK/example in this repository:

- **Do not** disclose vulnerability details in public GitHub Issues or Pull Requests.
- Email **[support@veselo.ai](mailto:support@veselo.ai)** with the subject line `Security` and clear reproduction steps.
- When referencing a specific API request, include its `x-request-id` header (`req_...`).

## Security Architecture Highlights

- **API keys (`sk-vsl-...`) and OAuth 2.1 tokens** are stored exclusively as SHA-256 hashes and redacted from application logs.
- **Remote MCP OAuth 2.1** enforces PKCE (`S256`), single-use authorization codes, refresh token rotation with reuse detection, and strict resource binding (`RFC 8707`).
- **Zero Data Retention (ZDR)** routing is available on supported endpoints via `"provider": {"zdr": true}`.
- **Ephemeral media processing:** audio uploaded to `/v1/audio/transcriptions` is deleted immediately after processing.
