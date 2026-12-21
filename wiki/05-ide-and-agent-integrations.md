# 05. Интеграции с IDE, ИИ-агентами, SillyTavern и n8n

Благодаря полной совместимости с **OpenAI API (`/v1`)**, **Anthropic Messages API (`/v1/messages`)** и **MCP (`/mcp`)**, API Весело подключается к популярным редакторам кода, автономным агентам, конструкторам автоматизаций и ролевым клиентам без VPN.

> **Генераторы готовых конфигов в браузере (бесплатно):**
> - [Claude Code без VPN (`settings.json` / bash / PowerShell)](https://veselo.ai/instrumenty/claude-code-bez-vpn)
> - [Roo Code, Kilo Code и Cline (JSON-профиль)](https://veselo.ai/instrumenty/roo-code-kilo-code-api)
> - [OpenClaw (`~/.openclaw/.env` и `openclaw.json`)](https://veselo.ai/instrumenty/openclaw-api)
> - [JanitorAI и SillyTavern (Custom Endpoint + пресеты)](https://veselo.ai/instrumenty/janitor-ai-api)
> - [Генератор `mcp.json` под 6 клиентов](https://veselo.ai/instrumenty/generator-mcp-json)
> - [Генератор `AGENTS.md`, `CLAUDE.md` и `.cursor/rules`](https://veselo.ai/instrumenty/generator-agents-md)

---

## 1. Claude Code (через `/v1/messages`)

Claude Code поддерживает произвольный endpoint формата Anthropic. Задайте переменные окружения или запишите блок `env` в `~/.claude/settings.json` (готовый файл — [`examples/configs/claude-code.settings.json`](../examples/configs/claude-code.settings.json)):

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://veselo.ai",
    "ANTHROPIC_AUTH_TOKEN": "sk-vsl-ТВОЙ_КЛЮЧ",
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

**Важные нюансы Claude Code:**
- `ANTHROPIC_BASE_URL` указывается **без `/v1`** — Claude Code сам дописывает `/v1/messages`.
- Задавайте все 5 переменных моделей (`MODEL`, `OPUS`, `SONNET`, `HAIKU`, `SUBAGENT`), иначе фоновые шаги попытаются вызвать проприетарный Claude и получат `404 model_not_found`.
- Пустая строка `ANTHROPIC_API_KEY: ""` предотвращает конфликт с глобальными переменными среды.
- Реальную стоимость в рублях смотрите в [кабинете](https://veselo.ai/developer) или через `GET /v1/usage` (встроенный `/cost` считает по чужим долларовым тарифам).
- Серверный инструмент Anthropic `WebSearch` и `/v1/messages/count_tokens` не поддерживаются; текст, код, `tools` и картинки работают полностью.

Подробный гайд: [veselo.ai/docs/anthropic](https://veselo.ai/docs/anthropic).

---

## 2. Cursor, VS Code и Continue

### Cursor (Custom OpenAI API)
1. Откройте **Settings → Models → OpenAI API Key**.
2. Включите **Override OpenAI Base URL** и укажите `https://veselo.ai/v1`.
3. Вставьте ключ `sk-vsl-…` и добавьте нужные ID моделей (например, `z-ai/glm-5.4`, `moonshotai/kimi-k2.7-code`, `deepseek/deepseek-v4.1-flash`, `x-ai/grok-4.7`).

### Continue (VS Code / JetBrains)
Добавьте модель в `~/.continue/config.yaml`:

```yaml
models:
  - name: DeepSeek V4.1 Flash (Veselo)
    provider: openai
    apiBase: https://veselo.ai/v1
    apiKey: sk-vsl-ТВОЙ_КЛЮЧ
    model: deepseek/deepseek-v4.1-flash
  - name: GLM-5.4 (Veselo)
    provider: openai
    apiBase: https://veselo.ai/v1
    apiKey: sk-vsl-ТВОЙ_КЛЮЧ
    model: z-ai/glm-5.4
```

Подробный гайд: [veselo.ai/docs/cursor](https://veselo.ai/docs/cursor).

---

## 3. Cline, Roo Code и Kilo Code

1. Выберите провайдер **OpenAI Compatible**.
2. **Base URL:** `https://veselo.ai/v1`
3. **API Key:** `sk-vsl-…`
4. **Model ID:** например, `z-ai/glm-5.4`, `moonshotai/kimi-k3.1-pro` или `deepseek/deepseek-v4.1-flash`.
5. Задайте **Max Output Tokens** `4096`–`8192` и обязательно установите месячный лимит на ключ в кабинете API, поскольку агентные задачи делают 10–30 шагов за один промпт.

Дополнительно в Cline и Roo Code можно подключить [MCP-сервер Весело](06-mcp-server.md) для генерации видео, картинок, голоса и проверки баланса прямо из чата агента. Подробный гайд: [veselo.ai/docs/cline](https://veselo.ai/docs/cline).

---

## 4. Codex CLI, OpenCode и OpenClaw

- **OpenAI-совместимые CLI-агенты** используют стандартные переменные среды:
  ```bash
  export OPENAI_BASE_URL="https://veselo.ai/v1"
  export OPENAI_API_KEY="sk-vsl-ТВОЙ_КЛЮЧ"
  ```
- Для **OpenClaw** шаблон окружения приведён в [`examples/configs/openclaw.env.example`](../examples/configs/openclaw.env.example), а пошаговый конструктор конфигов — на [veselo.ai/instrumenty/openclaw-api](https://veselo.ai/instrumenty/openclaw-api).
- Подробная инструкция для Codex CLI и OpenCode: [veselo.ai/blog/codex-cli-opencode-cline-kilo-code-api](https://veselo.ai/blog/codex-cli-opencode-cline-kilo-code-api).

---

## 5. SillyTavern и JanitorAI

1. В **SillyTavern** откройте **API Connections → Chat Completion → Custom (OpenAI-compatible)**.
2. **Custom Endpoint (Base URL):** `https://veselo.ai/v1`
3. **API Key:** `sk-vsl-…`
4. Нажмите **Connect** и выберите модель (для ролевых сценариев 18+ без встроенных отказов чаще выбирают `deepseek/deepseek-v4.1-flash-1214-uncensored`, `qwen/qwen4-35b-a3b-uncensored`, `z-ai/glm-5.3-flash-uncensored` или `moonshotai/kimi-k3.1-pro-uncensored`).
5. Включите **Streaming** и ограничьте **Response Length (tokens)** до 1 000–2 000 токенов.

Подробнее: [veselo.ai/docs/sillytavern](https://veselo.ai/docs/sillytavern) и [`examples/configs/sillytavern-guide.md`](../examples/configs/sillytavern-guide.md).

---

## 6. n8n, Make и SDK-фреймворки

- **n8n:** в узле **OpenAI Chat Model** создайте учётные данные OpenAI, задайте свой ключ `sk-vsl-…` и замените **Base URL** на `https://veselo.ai/v1`. Для видео (`/v1/videos`), озвучки (`/v1/audio/speech`) и переранжирования (`/v1/rerank`) используйте узел **HTTP Request** с заголовком `Authorization: Bearer sk-vsl-…` и `Idempotency-Key`. Гайд: [veselo.ai/docs/n8n](https://veselo.ai/docs/n8n).
- **Make (Integromat):** модуль **HTTP → Make a request** к `https://veselo.ai/v1/chat/completions` или любым медиаэндпоинтам.
- **LangChain (Python):** `ChatOpenAI(base_url="https://veselo.ai/v1", api_key=os.environ["VESELO_API_KEY"], model="deepseek/deepseek-v4.1-flash")`.
- **Vercel AI SDK (TypeScript):** `createOpenAI({ baseURL: 'https://veselo.ai/v1', apiKey: process.env.VESELO_API_KEY })`.
- **LlamaIndex:** `OpenAILike(api_base="https://veselo.ai/v1", api_key=os.environ["VESELO_API_KEY"], model="deepseek/deepseek-v4.1-flash", is_chat_model=True)`.

---

← [Назад: Модели без цензуры](04-uncensored-models.md) · [На главную](../README.md) · [Далее: Удалённый MCP-сервер →](06-mcp-server.md)
