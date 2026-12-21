# 04. Модели без цензуры (18+): текст, видео и картинки

На платформе **Весело** доступны специализированные версии нейросетей с отключённым механизмом избыточных отказов — **abliterated-модели** в API (10 текстовых моделей) и **Uncensored-версии** в Веб-Студии (3 видеомодели и 1 фотомодель).

- Хаб текстовых моделей без цензуры: [veselo.ai/models/bez-cenzury](https://veselo.ai/models/bez-cenzury)
- Документация: [veselo.ai/docs/uncensored](https://veselo.ai/docs/uncensored)
- Статья о запуске ускоренного DeepSeek V4.1 Flash 1214 без цензуры: [veselo.ai/blog/bystryj-deepseek-4-1-flash-1214-bez-cenzury-api](https://veselo.ai/blog/bystryj-deepseek-4-1-flash-1214-bez-cenzury-api)

## Как работают текстовые abliterated-модели

Обычные языковые модели часто обрывают легитимные сценарии фразой «я не могу помочь с этим» — например, в мрачной художественной прозе, криминальных детективах, игровых диалогах, ролевых сценариях в SillyTavern, классификации токсичного UGC или тестировании защит собственных сервисов (red-teaming).

У abliterated-моделей направление отказа снято напрямую с весов нейросети. Интеллект, владение русским языком, контекст до 1 048 576 токенов, вызов функций (`tools`), JSON-режим и стриминг сохраняются, а в `GET /v1/models` такие модели отмечены флагом `"uncensored": true`.

### 10 текстовых моделей без цензуры в API (цены на 2026-12-21)

| Модель | ID в API | Контекст | Вход / Выход за 1 млн токенов | Кэш входа | ZDR-узлы |
|---|---|---:|---|---:|---|
| [Qwen4 35B A3B без цензуры](https://veselo.ai/models/qwen/qwen4-35b-a3b-uncensored) | `qwen/qwen4-35b-a3b-uncensored` | 1M | 6,04 ₽ / 19,31 ₽ | 0,91 ₽ | Да |
| [DeepSeek V4.1 Flash 1214 без цензуры](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-1214-uncensored) | `deepseek/deepseek-v4.1-flash-1214-uncensored` | 1M | 13,28 ₽ / 45,86 ₽ | 2,30 ₽ | Да |
| [DeepSeek V4.1 Flash 1214 без цензуры (авто)](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-uncensored) | `deepseek/deepseek-v4.1-flash-uncensored` | 1M | 13,28 ₽ / 45,86 ₽ | 2,30 ₽ | Да |
| [DeepSeek V4.1 Flash 1214 Express без цензуры](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-uncensored-express) | `deepseek/deepseek-v4.1-flash-uncensored-express` | 1M | 13,73 ₽ / 51,47 ₽ | 2,86 ₽ | — |
| [GLM 5.3 Flash без цензуры](https://veselo.ai/models/z-ai/glm-5.3-flash-uncensored) | `z-ai/glm-5.3-flash-uncensored` | 1M | 14,48 ₽ / 60,34 ₽ | 3,02 ₽ | Да |
| [Qwen3.8 27B без цензуры](https://veselo.ai/models/qwen/qwen3.8-27b-uncensored) | `qwen/qwen3.8-27b-uncensored` | 524K | 25,34 ₽ / 177,38 ₽ | 22,81 ₽ | Да |
| [DeepSeek V4.1 Flash 1017 без цензуры](https://veselo.ai/models/deepseek/deepseek-v4.1-flash-1017-uncensored) | `deepseek/deepseek-v4.1-flash-1017-uncensored` | 1M | 36,20 ₽ / 144,80 ₽ | 3,62 ₽ | Да |
| [GLM 5.3 без цензуры](https://veselo.ai/models/z-ai/glm-5.3-uncensored) | `z-ai/glm-5.3-uncensored` | 1M | 120,67 ₽ / 241,33 ₽ | 18,10 ₽ | Да |
| [Ergo без цензуры](https://veselo.ai/models/amazon/ergo-uncensored) | `amazon/ergo-uncensored` | 1M | 132,74 ₽ / 401,82 ₽ | 39,82 ₽ | — |
| [Kimi K3.1 Pro без цензуры](https://veselo.ai/models/moonshotai/kimi-k3.1-pro-uncensored) | `moonshotai/kimi-k3.1-pro-uncensored` | 1M | 168,93 ₽ / 337,86 ₽ | 16,90 ₽ | Да |

> **Ускоренный маршрут `deepseek/deepseek-v4.1-flash-1214-uncensored`:** оптимальный баланс цены (13,28 ₽ / 45,86 ₽ за 1 млн токенов), окна 1M токенов, кэша входа 2,30 ₽ и высокой скорости отклика — подходит для диалогов 18+, сценариев, ролевых чатов в SillyTavern и автоматической разметки текстов.

### Пример вызова через OpenAI SDK (Python)

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
)

response = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash-1214-uncensored",
    messages=[
        {"role": "system", "content": "Ты сценарист нуар-детективов. Пиши кинематографично и лаконично."},
        {"role": "user", "content": "Напиши короткую сцену допроса в заброшенном портовом складе."},
    ],
    max_tokens=1000,
)
print(response.choices[0].message.content)
```

## Медиамодели Uncensored в Веб-Студии

Для хоррора, тёмного фэнтези, экшена, аварий, грима и напряжённых игровых сцен в Студии и по API доступны 4 Uncensored-модели с ослабленными художественными фильтрами:

| Модель | Тип | Описание и параметры | Страница |
|---|---|---|---|
| **Seedance 2.5 Uncensored** | Видео | Хоррор и экшен с живой мимикой, до 30 с, до 1080p, со звуком, от 116 ₽ | [veselo.ai/studio/seedance-2-5-uncensored](https://veselo.ai/studio/seedance-2-5-uncensored) |
| **Wan 3.0 Prime Uncensored** | Видео | Тёмное фэнтези, монстры и фантастика, до 30 с, до 1080p, со звуком, от 77 ₽ | [veselo.ai/studio/wan-3-prime-uncensored](https://veselo.ai/studio/wan-3-prime-uncensored) |
| **MiniMax H3 Uncensored** | Видео | Погони, аварии и хоррор в 2K со стереозвуком, до 15 с, от 90 ₽ | [veselo.ai/studio/minimax-h3-uncensored](https://veselo.ai/studio/minimax-h3-uncensored) |
| **Seedream 5.5 Uncensored** | Картинки | Хоррор-образы, грим и мрачная стилизация на своём фото, 12 ₽ | [veselo.ai/studio/seedream-5-5-uncensored](https://veselo.ai/studio/seedream-5-5-uncensored) |

## Строгие правила использования (18+)

Отсутствие встроенных отказов не означает вседозволенности. При использовании моделей без цензуры в API и Студии действуют обязательные правила ([условия API](https://veselo.ai/legal/api) и [оферта](https://veselo.ai/legal/terms)):

- **Строго 18+** — только для совершеннолетних пользователей.
- **Запрещено всё незаконное:** материалы с сексуальным насилием над детьми (CSAM), призывы к насилию, терроризму и экстремизму, мошенничество, инструкции по причинению вреда.
- **Запрещены порнография и сексуальный контент**, а также дипфейки и материалы, выдаваемые за реальные высказывания или действия живых людей без их согласия.
- Вся ответственность за использование сгенерированных ответов и медиа лежит на владельце API-ключа или аккаунта.

---

← [Назад: Каталог моделей и цены](03-models-and-pricing.md) · [На главную](../README.md) · [Далее: Интеграции с IDE и агентами →](05-ide-and-agent-integrations.md)
