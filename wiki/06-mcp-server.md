# 06. Удалённый MCP-сервер (`https://veselo.ai/mcp`)

**MCP-сервер Весело** позволяет ИИ-помощникам (**Claude, ChatGPT, Claude Code, Cursor, VS Code, Codex, Cline, Roo Code**) напрямую генерировать видео, рисовать картинки, озвучивать текст, писать музыку, расшифровывать аудио, переранжировать документы, спрашивать другие языковые модели и проверять баланс с оплатой в рублях и без VPN.

- **Endpoint:** `https://veselo.ai/mcp`
- **Протокол:** Streamable HTTP, JSON-RPC 2.0, без сессий (`2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05`)
- **Карточка сервера (MCP Server Card):** [`https://veselo.ai/mcp/server-card`](https://veselo.ai/mcp/server-card)
- **Авторизация:**
  1. **Без ключа (OAuth 2.1)** — клиент открывает `veselo.ai`, вы входите (Telegram, Яндекс ID, VK ID или почта), выбираете личный или командный счёт, при желании ставите месячный лимит в ₽ и нажимаете «Разрешить».
  2. **По API-ключу** — заголовок `Authorization: Bearer sk-vsl-…` для клиентов без браузерного OAuth.
- **Быстрое подключение в один клик:** [veselo.ai/connect](https://veselo.ai/connect)
- **Официальная документация:** [veselo.ai/docs/mcp](https://veselo.ai/docs/mcp)

## Все 13 инструментов MCP-сервера

| Инструмент | Оплата | Аргументы | Что делает |
|---|---|---|---|
| `list_models` | Бесплатно | `type`, `query`, `limit` | Возвращает актуальные модели и цены в ₽ (`text`, `image`, `video`, `audio`, `transcription`, `embedding`, `rerank`) |
| `get_model` | Бесплатно | `id` | Подробная карточка модели: пределы, цены, голоса, форматы, ссылка на страницу |
| `list_voices` | Бесплатно | `model`, `language`, `gender`, `query`, `limit`, `cursor` | Каталог голосов озвучки с фильтрами по языку и полу |
| `get_balance` | Бесплатно | — | Доступный остаток счёта в ₽ |
| `get_usage` | Бесплатно | `days` (1–90, по умолчанию 30) | Сводка расхода по дням и моделям |
| `get_video` | Бесплатно | `id` | Проверка статуса видеозадачи и получение ссылки на готовый MP4 |
| `chat` | Платно | `model`; `prompt` или `messages`; `system`, `max_tokens`, `temperature`, `provider` | Запрос к любой текстовой модели каталога, возвращает ответ и цену в ₽ |
| `generate_image` | Платно | `model`, `prompt`; `aspect_ratio`, `quality`, `n`, `request_id` | Генерация изображений (GPT Image, Nano Banana, Seedream, Qwen Image, Grok Imagine) |
| `generate_video` | Платно | `model`, `prompt`; `duration`, `resolution`, `aspect_ratio`, `audio`, `request_id` | Запуск генерации видео (Seedance, Kling, Wan, Muse, HappyWan, MAGI-2, MiniMax H3) |
| `generate_speech` | Платно | `model`, `input`; `voice`, `response_format`, `instructions`, `request_id` | Синтез речи любой моделью TTS (ElevenLabs, Fish Audio, Gemini TTS, Seed TTS, MiniMax и др.) |
| `generate_music` | Платно | `model`, `prompt`, `request_id` | Генерация музыкального трека (Suno v6, Google Lyria 4 / 3.5) |
| `transcribe_audio` | Платно | `url`, `model`; `language`, `format` (`text`/`srt`/`vtt`), `request_id` | Распознавание речи по прямой `https://`-ссылке (до 25 МБ) |
| `rerank_documents` | Платно | `query`, `documents` (до 100); `top_n`, `model`, `request_id` | Сортировка документов по семантической релевантности (Cohere Rerank) |

## Защита от двойного списания (`request_id`)

Все платные медиа- и сервисные инструменты (кроме `chat`) принимают необязательный параметр `request_id` (строка до 200 символов, аналог `Idempotency-Key`):

- Повторный вызов после сетевого обрыва с тем же `request_id` и теми же аргументами вернёт готовый результат без повторной оплаты.
- Повторный вызов того же `request_id` с другими аргументами вернёт ошибку `idempotency_conflict`.
- Ошибки инструментов не списывают деньги со счёта.

## Примеры подключения

### Claude, ChatGPT и Codex (OAuth 2.1 без ключа)
Добавьте удалённый MCP-сервер с адресом `https://veselo.ai/mcp` в настройках интеграций/коннекторов приложения и подтвердите вход в браузере (подробные шаги и кнопки быстрого добавления — на [veselo.ai/connect](https://veselo.ai/connect)).

### Claude Code (CLI)
```bash
# Без ключа (через OAuth-вход в браузере):
claude mcp add --transport http veselo https://veselo.ai/mcp

# Или с API-ключом:
claude mcp add --transport http veselo https://veselo.ai/mcp \
  --header "Authorization: Bearer $VESELO_API_KEY"
```

### Cursor / Cline / Roo Code (`mcp.json`)
Готовый файл конфигурации лежит в [`examples/configs/cursor-mcp.json`](../examples/configs/cursor-mcp.json):

```json
{
  "mcpServers": {
    "veselo": {
      "type": "streamableHttp",
      "url": "https://veselo.ai/mcp",
      "headers": {
        "Authorization": "Bearer sk-vsl-ТВОЙ_КЛЮЧ"
      }
    }
  }
}
```

### Управление подключёнными приложениями

Все активные OAuth-подключения MCP отображаются в [кабинете API](https://veselo.ai/developer): для каждого клиента можно изменить месячный лимит расхода или мгновенно отозвать доступ кнопкой «Отключить».

---

← [Назад: Интеграции с IDE и агентами](05-ide-and-agent-integrations.md) · [На главную](../README.md) · [Далее: Веб-Студия ИИ →](07-ai-studio.md)
