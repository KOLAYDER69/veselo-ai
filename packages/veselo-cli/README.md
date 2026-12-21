# `veselo-ai` CLI

Нулевые зависимости (Node.js 18+). Помогает за секунду посмотреть актуальные модели и цены **[Весело (veselo.ai)](https://veselo.ai)** в рублях, проверить баланс и сгенерировать готовые конфиги для **Claude Code**, **Cursor / Cline / Roo Code (MCP)** и **OpenClaw**.

## Использование

```bash
# Из репозитория:
node packages/veselo-cli/bin/veselo.mjs models --type text --limit 15
node packages/veselo-cli/bin/veselo.mjs models --uncensored
node packages/veselo-cli/bin/veselo.mjs config claude-code
node packages/veselo-cli/bin/veselo.mjs config mcp --oauth
node packages/veselo-cli/bin/veselo.mjs config mcp --key

# Проверка баланса:
export VESELO_API_KEY="sk-vsl-..."
node packages/veselo-cli/bin/veselo.mjs balance
```

## Публикация в npm (для мейнтейнера)

```bash
cd packages/veselo-cli
npm login
npm publish --access public
```

После публикации пакет будет доступен глобально одной командой `npx veselo-ai models`.
