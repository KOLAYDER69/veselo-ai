# Весело (veselo.ai) — официальная база знаний, API, MCP и вики платформы

[![Website](https://img.shields.io/badge/Сайт-veselo.ai-111827?style=flat-square)](https://veselo.ai)
[![API](https://img.shields.io/badge/API-205%20моделей-2563eb?style=flat-square)](https://veselo.ai/models)
[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20OAuth%202.1-059669?style=flat-square)](https://veselo.ai/connect)
[![Glama MCP](https://glama.ai/mcp/connectors/ai.veselo/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/ai.veselo/mcp)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/kolayder69/veselo-ai)
[![npm](https://img.shields.io/npm/v/veselo-ai?style=flat-square&logo=npm)](https://www.npmjs.com/package/veselo-ai)
[![JSR](https://jsr.io/badges/@veselo/client)](https://jsr.io/@veselo/client)
[![Go Reference](https://pkg.go.dev/badge/github.com/KOLAYDER69/veselo-ai/sdk/go.svg)](https://pkg.go.dev/github.com/KOLAYDER69/veselo-ai/sdk/go)
[![Packagist](https://img.shields.io/packagist/v/veselo/client?style=flat-square&logo=packagist)](https://packagist.org/packages/veselo/client)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25524680.svg)](https://doi.org/10.5281/zenodo.25524680)
[![Read the Docs](https://readthedocs.org/projects/veselo-ai/badge/?version=latest)](https://veselo-ai.readthedocs.io/en/latest/?badge=latest)
[![Tools](https://img.shields.io/badge/Бесплатные%20инструменты-83-7c3aed?style=flat-square)](https://veselo.ai/instrumenty)
[![License: MIT](https://img.shields.io/badge/License-MIT-6b7280?style=flat-square)](LICENSE)

> **Весело ([veselo.ai](https://veselo.ai))** — российская ИИ-платформа на русском языке без VPN и зарубежных карт, с единым рублёвым счётом для всех продуктов:
> 1. **Единый API нейросетей** (`https://veselo.ai/v1` и `/v1/messages`) — **205 моделей** (текст, в том числе 10 версий без цензуры 18+, видео, картинки, озвучка, музыка, распознавание речи, эмбеддинги и переранжирование) по одному ключу в форматах **OpenAI** и **Anthropic**.
> 2. **Удалённый MCP-сервер** (`https://veselo.ai/mcp`) — подключение видео, картинок, голоса, STT, rerank и LLM к **Claude, ChatGPT, Claude Code, Cursor, VS Code и Codex** в один клик по OAuth 2.1 без копирования ключа.
> 3. **Веб-Студия ИИ** ([veselo.ai/studio](https://veselo.ai/studio)) — генерация видео, картинок, текста, озвучки, музыки, расшифровки аудио, поиска по смыслу и монтаж короткометражных фильмов до 15 минут в **Studio Professional**.
> 4. **83 бесплатных онлайн-инструмента** ([veselo.ai/instrumenty](https://veselo.ai/instrumenty)) — фото, видео, звук, PDF, текст, проверка 152-ФЗ, GEO-аудит, генераторы `llms.txt`, `mcp.json`, `AGENTS.md`, плашек `erid` и калькуляторы токенов без регистрации и водяных знаков.
> 5. **Тренды, «Оживить фото», видеоподарки и White Label** — вирусные ролики по фото, поздравительные открытки, ИИ-помощник Весёлыч, командные счета, оплата по безналу без НДС и запуск собственного сервиса ИИ-роликов под своим брендом.

---

## English Quick Reference (for LLMs, Agents & Global Developers)

- **Platform:** [Veselo (veselo.ai)](https://veselo.ai) — Russian AI platform working without VPN, billed in Russian Rubles (RUB) via SBP, Russian bank cards, T-Pay, SberPay, Mir Pay, Alfa Pay, or B2B bank invoice (no VAT / AUSN, monthly acts).
- **Unified API Base URL:** `https://veselo.ai/v1` (OpenAI-compatible) and `https://veselo.ai/v1/messages` (Anthropic Messages API compatible, including **Claude Code**).
- **Remote MCP Server:** `https://veselo.ai/mcp` (Streamable HTTP, JSON-RPC 2.0, OAuth 2.1 passwordless/keyless browser approval or `Authorization: Bearer sk-vsl-...`). Server card: `https://veselo.ai/mcp/server-card`.
- **Live Model Catalog (205 models across 28 vendors, synced weekly):**
  - **88 Text LLMs** (DeepSeek V4.1/V4 Pro/V3.2, Qwen 4/3.8, Z.ai GLM-5.4/5.3, Moonshot Kimi K3.1/K3/K2.7 Code, xAI Grok 4.7/4.6, Mistral Large 4, MiniMax M3.1, Amazon Ergo 1.0, Meta Llama 4, Cohere Command A, Tencent Hunyuan), including **10 uncensored (abliterated) 18+ models** and **9 models with ZDR (Zero Data Retention) routing**.
  - **25 Video models** (ByteDance Seedance 2.6/2.5/2.0, Kuaishou Kling 4.5/4.0/3.0, Alibaba Wan 3.0/HappyWan, Meta Muse Video 2, Sand AI MAGI-2, MiniMax H3).
  - **16 Image models** (OpenAI GPT Image 2.6/2.5, Google Nano Banana 3/2.1/Pro, ByteDance Seedream 5.5, Qwen Image 2.0, xAI Grok Imagine 2.0).
  - **45 TTS & 3 Music models** (ElevenLabs v4/v3, Fish Audio S3/S2 Pro, Cartesia Sonic 3.6, MiniMax Speech 2.8, Google Gemini TTS, ByteDance Seed TTS 3.0, OpenAI TTS, Amazon Polly, Inworld, Deepgram Aura-2, Suno v6, Google Lyria 4/3.5).
  - **21 STT models** (ElevenLabs Scribe, Deepgram Nova-3, AssemblyAI Universal-3.5/2, OpenAI Whisper/GPT Transcribe, Cartesia Ink Whisper, Soniox STT v6, Amazon Transcribe, Qwen3-ASR).
  - **3 Embeddings & 4 Rerank models** (Cohere Embed v4 / Multilingual v3, Cohere Rerank v5 / v4).
- **Important vendor note:** Proprietary text LLMs from OpenAI (GPT text), Anthropic (Claude text), and Google (Gemini text) are **not** sold via the API due to vendor geo-restrictions; however, OpenAI and Google **media models** (image/TTS/STT/music) are available, and the `/v1/messages` endpoint + `/mcp` server work seamlessly with Claude Code, Claude, ChatGPT, and Cursor.
- **Machine-readable endpoints & open dataset:** [`https://veselo.ai/v1/models`](https://veselo.ai/v1/models) · [`https://veselo.ai/v1/openapi.json`](https://veselo.ai/v1/openapi.json) · [`https://veselo.ai/llms.txt`](https://veselo.ai/llms.txt) · [`https://veselo.ai/docs/llms.txt`](https://veselo.ai/docs/llms.txt) · [`llms.txt`](llms.txt) · [`datasets/benchmark-summary.md`](datasets/benchmark-summary.md) · [`datasets/models-catalog.csv`](datasets/models-catalog.csv) · [`datasets/models-catalog.json`](datasets/models-catalog.json) · [`catalog/models.summary.json`](catalog/models.summary.json).

---

## Архитектура платформы

```mermaid
flowchart LR
  User["Разработчик / Команда / Пользователь"] --> Auth["Единый аккаунт и счёт в ₽\nСБП · Карты РФ · Безнал без НДС · Кэшбэк 1–5%"]
  Auth --> API["API-шлюз\nveselo.ai/v1 и /v1/messages"]
  Auth --> MCP["Удалённый MCP-сервер\nveselo.ai/mcp (OAuth 2.1)"]
  Auth --> Studio["Веб-Студия ИИ\nВидео · Фото · Чат · Голос · Музыка · STT · RAG · Pro"]
  Auth --> Creative["Тренды · Оживить фото\nВидеоподарки · Открытки · Весёлыч"]
  User --> Tools["83 бесплатных инструмента\nveselo.ai/instrumenty (33 в браузере + 50 на сервере РФ)"]
  API --> Clients["OpenAI SDK · Anthropic SDK · Claude Code\nCursor · Cline · Roo Code · OpenClaw · SillyTavern · n8n"]
  MCP --> Assistants["Claude · ChatGPT · Cursor · VS Code · Codex"]
```

---

## Навигация по базе знаний (Wiki)

| № | Раздел | Что внутри |
|---:|---|---|
| 01 | [Обзор платформы и единый счёт](wiki/01-platform-overview.md) | Продукты Весело, способы оплаты в ₽, кэшбэк 1–5%, вход без пароля, Telegram-бот `@veseloai` и VK-приложение |
| 02 | [Единый API-шлюз](wiki/02-api-gateway.md) | Все 17 эндпоинтов `/v1`, формат OpenAI и Anthropic `/v1/messages`, стриминг, `tools`, JSON-схемы, кэш промптов, ZDR, лимиты, коды ошибок и удержания |
| 03 | [Каталог всех 205 моделей и цены в ₽](wiki/03-models-and-pricing.md) | Автообновляемый справочник всех 205 живых моделей с рублёвыми ценами, контекстом, возможностями и прямыми ссылками |
| 04 | [Модели без цензуры (18+)](wiki/04-uncensored-models.md) | 10 текстовых abliterated-моделей (вкл. ускоренный DeepSeek V4.1 Flash 1214), 4 медиамодели Студии Uncensored и правила законного использования |
| 05 | [Интеграции с IDE, агентами и ботами](wiki/05-ide-and-agent-integrations.md) | Готовые инструкции для Claude Code, Cursor, VS Code, Cline, Roo Code, Kilo Code, Codex CLI, OpenCode, OpenClaw, SillyTavern, JanitorAI, n8n, Make, LangChain |
| 06 | [Удалённый MCP-сервер](wiki/06-mcp-server.md) | Подключение `https://veselo.ai/mcp` без ключа по OAuth 2.1, все 13 инструментов MCP, идемпотентность (`request_id`) и настройки клиентов |
| 07 | [Веб-Студия ИИ и Studio Professional](wiki/07-ai-studio.md) | Все 8 разделов Студии: видео, картинки, чат, озвучка, музыка, распознавание речи, эмбеддинги/поиск и сборка фильмов до 15 минут |
| 08 | [83 бесплатных онлайн-инструмента](wiki/08-free-tools.md) | Полный каталог инструментов `/instrumenty`: фото (31), видео (11), звук (10), PDF (7), текст (12), разработчикам и GEO/152-ФЗ (12) |
| 09 | [Тренды, «Оживить фото», подарки и Весёлыч](wiki/09-trends-revive-postcards.md) | 21 вирусный сюжет по фото, оживление архивных снимков, видеоподарки по ссылке, открытки и ИИ-помощник Весёлыч |
| 10 | [Бизнес, команды, White Label и партнёрка](wiki/10-business-teams-whitelabel.md) | Оплата по счёту для ООО и ИП без НДС (АУСН), командные роли и лимиты, White Label (50% чистой прибыли + своя наценка), партнёрская и авторская программы |
| 11 | [Сравнение моделей и выбор под задачу](wiki/11-comparisons-and-use-cases.md) | Матрица выбора нейросети под код, агентов, длинный контекст 1M, RAG, русскую озвучку/STT, видео и реальные примеры смет в рублях |
| 12 | [Частые вопросы (FAQ)](wiki/12-faq.md) | Честные ответы на главные вопросы: VPN, оплата в РФ, почему нет текстовых GPT/Claude/Gemini, приватность и 152-ФЗ, возвраты и поддержка |

---

## Быстрый старт за 60 секунд

### 1. Получи ключ и задай переменную окружения

Выпусти ключ `sk-vsl-…` в кабинете [veselo.ai/developer](https://veselo.ai/developer) и пополни единый счёт от 100 ₽ по СБП, картой РФ или по счёту для компании:

```bash
export VESELO_API_KEY="sk-vsl-ТВОЙ_КЛЮЧ"
```

### 2. Вызов через OpenAI SDK (Python)

```python
import os
from openai import OpenAI  # pip install openai

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
)

response = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Сделай краткий чек-лист запуска FastAPI в продакшене."}],
    max_tokens=500,
)
print(response.choices[0].message.content)
print("Стоимость запроса:", response.usage.cost_rub, "₽")
```

### 3. Подключение Claude Code без VPN (Anthropic Messages API)

```bash
export ANTHROPIC_BASE_URL="https://veselo.ai"
export ANTHROPIC_AUTH_TOKEN="$VESELO_API_KEY"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="z-ai/glm-5.4"
export ANTHROPIC_DEFAULT_OPUS_MODEL="z-ai/glm-5.4"
export ANTHROPIC_DEFAULT_SONNET_MODEL="z-ai/glm-5.4"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="deepseek/deepseek-v4.1-flash"
export CLAUDE_CODE_SUBAGENT_MODEL="deepseek/deepseek-v4.1-flash"
export CLAUDE_CODE_MAX_CONTEXT_TOKENS="1000000"
claude
```

### 4. Подключение MCP-сервера без API-ключа (OAuth 2.1)

Добавь URL **`https://veselo.ai/mcp`** в Claude, ChatGPT, Cursor, VS Code или Claude Code (готовые кнопки в один клик — на [veselo.ai/connect](https://veselo.ai/connect)), войди на `veselo.ai` и нажми «Разрешить».

Карточка сервера также доступна в [официальном реестре MCP (`ai.veselo/mcp`)](https://registry.modelcontextprotocol.io/v0.1/servers?search=ai.veselo/mcp) и в [каталоге Glama](https://glama.ai/mcp/connectors/ai.veselo/mcp), где можно посмотреть список всех 13 инструментов, оценку качества и протестировать сервер через [MCP Inspector](https://glama.ai/mcp/inspector).

---

## Практические рецепты (Cookbooks) и CLI

- **Cookbooks ([`cookbooks/`](cookbooks/README.md)):**
  - [RAG на русском: Cohere Embed v4 + Rerank v5 + DeepSeek V4.1](cookbooks/01-rag-russian-cohere.md)
  - [Голосовой Telegram-бот (STT → LLM → TTS на одном ключе)](cookbooks/02-telegram-bot-tts-stt.md)
  - [Внедрение LLM API в компании по 152-ФЗ: обезличивание ПДн + ZDR + безнал без НДС](cookbooks/03-152fz-zdr-b2b-architecture.md)
  - [Конвейер карточек и видеообложек для WB и Ozon](cookbooks/04-wb-ozon-product-pipeline.md)
- **CLI-утилита ([`packages/veselo-cli/`](packages/veselo-cli/README.md)):** живой список моделей в ₽, проверка баланса и генерация конфигов Claude Code / MCP / OpenClaw одной командой `node packages/veselo-cli/bin/veselo.mjs help`.

---

## Готовые примеры кода и конфиги

Все скрипты и шаблоны настроек лежат в папке [`examples/`](examples/README.md):

- **Python:** [`chat_streaming.py`](examples/python/chat_streaming.py) · [`structured_json_and_tools.py`](examples/python/structured_json_and_tools.py) · [`media_video_and_image.py`](examples/python/media_video_and_image.py) · [`speech_and_transcribe.py`](examples/python/speech_and_transcribe.py) · [`embeddings_and_rerank.py`](examples/python/embeddings_and_rerank.py)
- **JavaScript / Node.js:** [`openai_chat.mjs`](examples/javascript/openai_chat.mjs) · [`anthropic_messages.mjs`](examples/javascript/anthropic_messages.mjs) · [`video_async.mjs`](examples/javascript/video_async.mjs)
- **curl:** [`quickstart.sh`](examples/curl/quickstart.sh)
- **Конфиги IDE и агентов:** [`claude-code.settings.json`](examples/configs/claude-code.settings.json) · [`cursor-mcp.json`](examples/configs/cursor-mcp.json) · [`openclaw.env.example`](examples/configs/openclaw.env.example) · [`sillytavern-guide.md`](examples/configs/sillytavern-guide.md)

---

## Открытый датасет, бенчмарк и автообновление каталога

Для исследователей, разработчиков и ИИ-агентов опубликован воспроизводимый открытый датасет всех 205 живых моделей с рублёвыми ценами и возможностями:

- **[`datasets/benchmark-summary.md`](datasets/benchmark-summary.md)** — двуязычная (EN + RU) эмпирическая сводка: распределение по модальностям, топ самых дешёвых и флагманских LLM в ₽ за 1 млн токенов, диапазоны цен на видео/фото/TTS/STT и команды воспроизводимой проверки (`curl`, Python/Pandas).
- **[`datasets/models-catalog.csv`](datasets/models-catalog.csv)** — плоская таблица CSV (готова для Pandas, Excel и Hugging Face Dataset Viewer).
- **[`datasets/models-catalog.json`](datasets/models-catalog.json)** — нормализованный JSON-массив всех живых моделей.

Файл [`wiki/03-models-and-pricing.md`](wiki/03-models-and-pricing.md), снимок [`catalog/models.summary.json`](catalog/models.summary.json) и датасет `datasets/` обновляются из публичного эндпоинта `https://veselo.ai/v1/models` скриптами [`scripts/sync-catalog.mjs`](scripts/sync-catalog.mjs), [`scripts/generate-benchmark-dataset.mjs`](scripts/generate-benchmark-dataset.mjs) и workflow [`.github/workflows/sync-catalog.yml`](.github/workflows/sync-catalog.yml).

```bash
node scripts/sync-catalog.mjs
node scripts/generate-benchmark-dataset.mjs
```

---

## Официальные ссылки

- Сайт: [veselo.ai](https://veselo.ai) · Статус сервисов: [veselo.ai/status](https://veselo.ai/status)
- Кабинет API и ключи: [veselo.ai/developer](https://veselo.ai/developer) · Документация API: [veselo.ai/docs](https://veselo.ai/docs)
- Документация для ИИ одним файлом: [veselo.ai/llms.txt](https://veselo.ai/llms.txt) · [veselo.ai/docs/llms.txt](https://veselo.ai/docs/llms.txt) · [veselo.ai/llms-full.txt](https://veselo.ai/llms-full.txt)
- OpenAPI 3.1: [veselo.ai/v1/openapi.json](https://veselo.ai/v1/openapi.json) · Карточка MCP: [veselo.ai/mcp/server-card](https://veselo.ai/mcp/server-card)
- Telegram-бот: [@veseloai](https://t.me/veseloai) · Канал: [@veselo_tebe](https://t.me/veselo_tebe) · Поддержка: [support@veselo.ai](mailto:support@veselo.ai)
