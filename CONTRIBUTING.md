# Участие в развитии документации / Contributing

Этот репозиторий — открытая база знаний и коллекция рабочих примеров для платформы **[Весело (veselo.ai)](https://veselo.ai)**.

## Чем можно помочь

- Исправить неточность, опечатку или устаревший параметр в файлах `wiki/` и `examples/`.
- Добавить рабочий пример интеграции с новым SDK, фреймворком, IDE или MCP-клиентом.
- Улучшить инструкции по настройке агентных систем (Claude Code, Cursor, Cline, Roo Code, Codex CLI, OpenClaw, n8n, LangChain, LlamaIndex, Vercel AI SDK).

## Правила для Pull Requests

1. **Без ключей и секретов.** В примерах используйте переменную окружения `VESELO_API_KEY` или заглушку `sk-vsl-YOUR_KEY`.
2. **Только проверяемые факты.** Не добавляйте неподтверждённые характеристики и цены. Живой каталог моделей всегда берётся из `https://veselo.ai/v1/models` — обновить его локально можно командой:
   ```bash
   node scripts/sync-catalog.mjs
   ```
3. **Проверяйте синтаксис примеров** перед отправкой PR (`node --check` для JS/MJS, `python3 -m py_compile` для Python, валидный JSON для конфигов).
4. **Честное описание доступности.** API предоставляет открытые и доступные текстовые модели (DeepSeek, Qwen, GLM, Kimi, Grok, Mistral, MiniMax, Amazon Ergo, Meta Llama, Cohere, Tencent Hunyuan), а также медиамодели (картинки, видео, TTS, музыка, STT). Не указывайте проприетарные текстовые модели OpenAI GPT, Anthropic Claude или Google Gemini как продаваемые через API (поддерживается протокол Anthropic `/v1/messages` и MCP для работы с доступными моделями).

## Поддержка и обратная связь

- Вопросы по сервису, оплате, счетам и API: [support@veselo.ai](mailto:support@veselo.ai) и чат на [veselo.ai/help](https://veselo.ai/help) (ежедневно с 10:00 до 20:00 по МСК).
- Статус сервисов в реальном времени: [veselo.ai/status](https://veselo.ai/status).
