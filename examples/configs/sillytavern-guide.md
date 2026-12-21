# Подключение SillyTavern и JanitorAI к API Весело (18+)

Интерактивный генератор настроек и пресетов: [veselo.ai/instrumenty/janitor-ai-api](https://veselo.ai/instrumenty/janitor-ai-api)  
Подробная документация: [veselo.ai/docs/sillytavern](https://veselo.ai/docs/sillytavern)

## Поля подключения (SillyTavern)

1. Откройте **API Connections → Chat Completion**.
2. В поле **Chat Completion Source** выберите **Custom (OpenAI-compatible)**.
3. Заполните параметры:
   - **Custom Endpoint (Base URL):** `https://veselo.ai/v1`
   - **Custom API Key:** `sk-vsl-YOUR_API_KEY` (выпустите на [veselo.ai/developer](https://veselo.ai/developer) с месячным лимитом)
4. Нажмите **Connect** и выберите модель из списка.

## Рекомендуемые модели без встроенных отказов (18+)

| Модель | ID | Когда выбирать |
|---|---|---|
| DeepSeek V4.1 Flash 1214 без цензуры | `deepseek/deepseek-v4.1-flash-1214-uncensored` | Быстрые длинные диалоги, ролевые сценарии, контекст 1M, низкая цена |
| Qwen4 35B A3B без цензуры | `qwen/qwen4-35b-a3b-uncensored` | Максимальная экономия (6,04 ₽ / 19,31 ₽ за 1 млн токенов) |
| GLM 5.3 Flash без цензуры | `z-ai/glm-5.3-flash-uncensored` | Выразительный литературный стиль и стабильный диалог |
| Kimi K3.1 Pro без цензуры | `moonshotai/kimi-k3.1-pro-uncensored` | Сложные многоперсонажные сюжеты и длинная память |

## Рекомендуемые настройки

- **Streaming:** включён (ответ приходит сразу, лимит потока до 20 минут).
- **Max Response Length:** `1024`–`2048` токенов (уменьшает временное удержание на счёте).
- **Context Size:** `32768`–`131072` (у моделей окно до 1M токенов, но укороченный контекст экономит бюджет и ускоряет кэширование).
- **Правила (18+):** модели без цензуры предназначены строго для взрослых пользователей и законных творческих сценариев (запрещены незаконный контент, CSAM, порнография и дипфейки реальных людей — см. [veselo.ai/legal/api](https://veselo.ai/legal/api)).
