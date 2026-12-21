# Рабочие примеры кода и конфиги для API Весело

Все примеры используют единый ключ из переменной окружения `VESELO_API_KEY` (выпускается на [veselo.ai/developer](https://veselo.ai/developer)).

```bash
export VESELO_API_KEY="sk-vsl-ТВОЙ_КЛЮЧ"
```

## Python (`examples/python/`)

Установка зависимостей:
```bash
pip install openai requests
```

| Файл | Что показывает |
|---|---|
| [`chat_streaming.py`](python/chat_streaming.py) | Потоковый ответ (`stream=True`), `max_tokens`, расчёт цены в рублях (`usage.cost_rub`) |
| [`structured_json_and_tools.py`](python/structured_json_and_tools.py) | Вызов функций (`tools`) и гарантированный ответ в JSON (`response_format`) |
| [`media_video_and_image.py`](python/media_video_and_image.py) | Генерация картинки и асинхронный запуск видео с `Idempotency-Key` и опросом статуса |
| [`speech_and_transcribe.py`](python/speech_and_transcribe.py) | Озвучка текста в MP3 (`/v1/audio/speech`) и расшифровка аудио в текст/SRT (`/v1/audio/transcriptions`) |
| [`embeddings_and_rerank.py`](python/embeddings_and_rerank.py) | Полный цикл RAG: векторы `cohere/embed-v4.0` + переранжирование `cohere/rerank-v5.0-fast` |

## JavaScript / Node.js (`examples/javascript/`)

Установка зависимостей (Node.js 20+):
```bash
npm install openai @anthropic-ai/sdk
```

| Файл | Что показывает |
|---|---|
| [`openai_chat.mjs`](javascript/openai_chat.mjs) | Чат и стриминг через официальный `openai` SDK с `baseURL: 'https://veselo.ai/v1'` |
| [`anthropic_messages.mjs`](javascript/anthropic_messages.mjs) | Вызов через `@anthropic-ai/sdk` на эндпоинт `https://veselo.ai` (`/v1/messages`) |
| [`video_async.mjs`](javascript/video_async.mjs) | Асинхронная генерация видео на нативном `fetch` с `Idempotency-Key` |

## curl (`examples/curl/`)

- [`quickstart.sh`](curl/quickstart.sh) — проверка баланса, список моделей, чат, картинка, озвучка и rerank из командной строки.

## Конфиги для IDE, агентов и ролевых клиентов (`examples/configs/`)

- [`claude-code.settings.json`](configs/claude-code.settings.json) — готовый `~/.claude/settings.json` для Claude Code без VPN
- [`cursor-mcp.json`](configs/cursor-mcp.json) — подключение MCP-сервера `https://veselo.ai/mcp` в Cursor, Cline, Roo Code и VS Code
- [`openclaw.env.example`](configs/openclaw.env.example) — шаблон переменных окружения `~/.openclaw/.env`
- [`sillytavern-guide.md`](configs/sillytavern-guide.md) — пошаговое подключение SillyTavern и JanitorAI к моделям без цензуры (18+)

---

[← На главную](../README.md) · [Документация API на veselo.ai](https://veselo.ai/docs)
