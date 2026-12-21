# 11. Выбор модели под задачу, сравнения и расчёт стоимости в рублях

В каталоге [veselo.ai/models](https://veselo.ai/models) доступно **205 моделей**. Ниже приведена практическая матрица выбора под типовые инженерные, продуктовые и контентные задачи с актуальными ценами на **21 декабря 2026 года**.

## Матрица выбора нейросети по задаче

| Задача | Рекомендуемые модели (ID в API) | Почему именно они | Ориентир цены |
|---|---|---|---|
| **Массовые чаты, классификация, боты, дешёвые агенты** | `deepseek/deepseek-v4.1-flash`, `minimax/minimax-m3.1-flash`, `qwen/qwen4-35b-a3b` | Минимальная стоимость токенов, контекст до 1M, поддержка `tools` и vision | от **1,61 ₽ / 10,30 ₽** за 1 млн токенов |
| **Сложный код, рефакторинг, Claude Code / Cline / Cursor** | `z-ai/glm-5.4`, `moonshotai/kimi-k2.7-code`, `moonshotai/kimi-k3.1-pro`, `x-ai/grok-4.7`, `qwen/qwen3.8-max` | Сильные агентные цепочки, работа с крупными репозиториями на 1M токенов, кэш промптов | от **28,60 ₽** за 1 млн входных токенов |
| **Максимальная скорость первого токена (чат-боты, реалтайм)** | `deepseek/deepseek-v4.1-flash-express`, `x-ai/grok-4-1-fast-reasoning`, `z-ai/glm-5.3-flash` | Короткая пауза перед ответом и высокая скорость стриминга | от **17,16 ₽ / 57,19 ₽** за 1 млн токенов |
| **Документы, договоры, скриншоты, многошаговые рассуждения** | `amazon/ergo-1.0`, `moonshotai/kimi-k3.1-pro`, `mistralai/mistral-large-4` | Окно до 1M токенов, многоуровневый reasoning, чтение изображений | от **28,60 ₽** до **114,38 ₽** за 1 млн входных |
| **Без цензуры (18+, SillyTavern, нуар-проза, red-teaming)** | `deepseek/deepseek-v4.1-flash-1214-uncensored`, `qwen/qwen4-35b-a3b-uncensored`, `z-ai/glm-5.3-flash-uncensored` | Нет встроенных отказов, окно 1M, кэш промптов, наличие ZDR-узлов | от **6,04 ₽ / 19,31 ₽** за 1 млн токенов |
| **Поиск по базе знаний (RAG)** | `cohere/embed-v4.0` + `cohere/rerank-v5.0-fast` или `cohere/rerank-v5.0-pro` | Мультиязычные векторы с отличным русским + точное переранжирование топ-кандидатов | Embed **13,73 ₽**, Rerank от **2,29 ₽** за 1 млн токенов |
| **Перевод текстов и локализация** | Модели `tencent/hy-mt2-*` и быстрые LLM (`deepseek-v4.1-flash`, `mistral-large-4`) | Специализированные переводчики с глоссарием и сохранением разметки | см. [veselo.ai/models/perevod-api](https://veselo.ai/models/perevod-api) |
| **Выразительная русская озвучка (TTS)** | `elevenlabs/*`, `fishaudio/s3-pro`, `google/gemini-3.8-flash-tts`, `bytedance/seed-tts-3.0`, `minimax/*` | Естественные русские голоса, интонации и эмоции, выдача в MP3 | от **3,62 ₽** за 1 000 букв / от **9 ₽** в Студии |
| **Расшифровка звонков, встреч и подкастов (STT)** | `deepgram/nova-3`, `assemblyai/universal-2`, `elevenlabs/scribe-v2`, `amazon/transcribe` | Высокая точность на русской речи, субтитры SRT/VTT, посекундный биллинг | от **0,73 ₽** за минуту аудио |
| **Карточки товаров, баннеры с кириллицей, правка фото** | `openai/gpt-image-2.6-sunburst`, `google/nano-banana-3`, `google/nano-banana-pro`, `bytedance/seedream-5.5`, `qwen/qwen-image-2.0` | Точная работа с надписями, редактирование по референсам, разрешение до 4K–8K | от **9 ₽** за картинку |
| **Генерация видео со звуком** | `bytedance/seedance-2.6`, `bytedance/seedance-2.5`, `kwaivgi/kling-4.5-preview`, `kwaivgi/kling-4.0`, `alibaba/happywan`, `alibaba/wan-3.0` | До 30–45 секунд, до 1080p–4K, нативный звук и диалоги | от **19 ₽** за ролик |
| **Музыка и песни на русском** | `suno/suno-v6`, `google/lyria-4`, `google/lyria-3.5` | Полноценные песни с вокалом или инструментальные треки в MP3 | **19 ₽** за трек (Suno v6 — 2 варианта) |

## Примеры реальной стоимости сценариев в рублях

1. **Чат-бот поддержки (10 000 обращений/месяц):** средний вход 1 500 токенов (с 50% кэшем системного промпта), ответ 400 токенов на `deepseek/deepseek-v4.1-flash` (1,61 ₽ / 10,30 ₽ за 1 млн) → **≈ 65 ₽ в месяц** за все 10 000 диалогов.
2. **Расшифровка и резюме 1-часового созвона:** STT `amazon/transcribe` (60 мин × 0,73 ₽ = 43,80 ₽) + структурированный протокол через `deepseek/deepseek-v4.1-flash` (~15K вход / 2K выход ≈ 0,05 ₽) → **≈ 44 ₽** (либо бесплатно через [Протокол встречи из записи](https://veselo.ai/instrumenty/protokol-vstrechi-iz-zapisi) в пределах дневного лимита).
3. **Серия из 50 карточек товара для WB/Ozon:** генерация фонов и композиций на `bytedance/seedream-5.5` или `openai/gpt-image-2.6-flare` (от 9 ₽ × 50) → **от 450 ₽** + бесплатная проверка безопасных зон и стоп-слов в [инструменте WB/Ozon](https://veselo.ai/instrumenty/proverka-kartochki-wb-ozon).
4. **RAG-поиск по 1 000 фрагментов:** индексация 1 млн токенов через `cohere/embed-v4.0` — **13,73 ₽** один раз; переранжирование 50 кандидатов на запрос через `cohere/rerank-v5.0-fast` — менее **0,10 ₽**.

## Интерактивные инструменты сравнения и попарные обзоры

- **Сравнить 2–4 любые модели в реальном времени:** [veselo.ai/instrumenty/sravnit-neyroseti](https://veselo.ai/instrumenty/sravnit-neyroseti)
- **Калькулятор бюджета API с кэшированием 0–90%:** [veselo.ai/instrumenty/stoimost-api-neyrosetey](https://veselo.ai/instrumenty/stoimost-api-neyrosetey)
- **Популярные попарные сравнения (28 страниц на сайте):**
  - [DeepSeek V4 Pro vs Grok 4.7](https://veselo.ai/models/compare/deepseek-v4-pro-vs-grok-4.7)
  - [DeepSeek V4 Pro vs Kimi K3.1 Pro](https://veselo.ai/models/compare/deepseek-v4-pro-vs-kimi-k3.1-pro)
  - [DeepSeek V4 Pro vs Qwen3.8 Max](https://veselo.ai/models/compare/deepseek-v4-pro-vs-qwen3.8-max)
  - [DeepSeek V4 Pro vs GLM-5.3](https://veselo.ai/models/compare/deepseek-v4-pro-vs-glm-5.3)
  - [Grok 4.7 vs Kimi K3.1 Pro](https://veselo.ai/models/compare/grok-4.7-vs-kimi-k3.1-pro)
  - [GLM-5.3 vs Grok 4.7](https://veselo.ai/models/compare/glm-5.3-vs-grok-4.7)
  - [Kimi K3.1 Pro vs Qwen3.8 Max](https://veselo.ai/models/compare/kimi-k3.1-pro-vs-qwen3.8-max)
  - [Сравнение DeepSeek V4.1, Kimi K3.1 и GLM-5.4 в блоге](https://veselo.ai/blog/deepseek-v4-1-kimi-k3-1-glm-5-4-sravnenie)

---

← [Назад: Бизнес, команды и White Label](10-business-teams-whitelabel.md) · [На главную](../README.md) · [Далее: Частые вопросы (FAQ) →](12-faq.md)
