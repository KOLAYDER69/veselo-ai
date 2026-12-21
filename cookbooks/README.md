# Практические рецепты (Cookbooks) для Весело API и MCP

Готовые инженерные схемы для продакшена в России с оплатой в рублях и без VPN. Все примеры используют проверенные модели из живого каталога [`GET https://veselo.ai/v1/models`](https://veselo.ai/v1/models).

| № | Рецепт | Стек моделей | Ориентир цены |
|---:|---|---|---|
| 01 | [RAG на русском языке](01-rag-russian-cohere.md) | `cohere/embed-v4.0` + `cohere/rerank-v5.0-fast` + `deepseek/deepseek-v4.1-flash` | < 0,15 ₽ за поиск + ответ |
| 02 | [Голосовой Telegram-бот (STT → LLM → TTS)](02-telegram-bot-tts-stt.md) | `deepgram/nova-3` + `deepseek/deepseek-v4.1-flash` + `google/gemini-3.8-flash-tts` / `fishaudio/s3-pro` | от ~1–3 ₽ за голосовой обмен |
| 03 | [Внедрение LLM API в компании по 152-ФЗ](03-152fz-zdr-b2b-architecture.md) | Обезличивание ПДн + ZDR-маршрутизация (`provider.order`) + безнал без НДС + Команды | Безнал от 1 000 ₽ (АУСН, акты PDF) |
| 04 | [Конвейер карточек и видеообложек для WB и Ozon](04-wb-ozon-product-pipeline.md) | `bytedance/seedream-5.5` / `openai/gpt-image-2.6-sunburst` + `bytedance/seedance-2.5` + бесплатные инструменты | от 9 ₽ за кадр + бесплатные утилиты |

---

[← На главную](../README.md) · [Примеры кода](../examples/README.md) · [Документация API](https://veselo.ai/docs)
