# Рецепт 02. Голосовой Telegram-бот на одном API-ключе (STT → LLM → TTS)

Схема бота, который принимает голосовые сообщения `.ogg` / `.oga` из Telegram, расшифровывает их в текст, генерирует ответ и присылает озвученный ответ обратно — без VPN и без трёх разных подписок.

## Выбор моделей под голосовую петлю

| Этап | Эндпоинт | Рекомендуемые модели | Ориентир цены |
|---|---|---|---|
| **1. Распознавание речи (STT)** | `POST /v1/audio/transcriptions` | `deepgram/nova-3`, `assemblyai/universal-2`, `elevenlabs/scribe-v2`, `amazon/transcribe` | от **0,73 ₽** за минуту (списание по секундам) |
| **2. Логика и диалог (LLM)** | `POST /v1/chat/completions` | `deepseek/deepseek-v4.1-flash`, `deepseek/deepseek-v4.1-flash-express` | от **1,61 ₽ / 10,30 ₽** за 1 млн токенов |
| **3. Синтез речи (TTS)** | `POST /v1/audio/speech` | `fishaudio/s3-pro`, `elevenlabs/*`, `google/gemini-3.8-flash-tts`, `minimax/*` | от **3,62 ₽** за 1 000 букв кириллицы |

> Загруженные аудиофайлы для STT автоматически удаляются с сервера `veselo.ai` сразу после формирования ответа (в том числе при ошибке).

## Минимальный обработчик голосового сообщения (Python)

```python
import io
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
    timeout=300.0,
    max_retries=0,
)


def handle_voice_message(ogg_bytes: bytes) -> tuple[str, bytes]:
    # 1. STT: распознаём голосовое сообщение напрямую из памяти
    audio_file = io.BytesIO(ogg_bytes)
    audio_file.name = "voice.ogg"
    transcript = client.audio.transcriptions.create(
        model="deepgram/nova-3",
        file=audio_file,
        language="ru",
    )
    user_text = transcript.text.strip()

    # 2. LLM: формируем короткий разговорный ответ для озвучки
    reply = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        max_tokens=300,
        messages=[
            {
                "role": "system",
                "content": (
                    "Ты голосовой помощник. Отвечай естественно, кратко (2–4 предложения), "
                    "без markdown-разметки, списков и символов, мешающих чтению вслух."
                ),
            },
            {"role": "user", "content": user_text},
        ],
    )
    answer_text = reply.choices[0].message.content.strip()

    # 3. TTS: озвучиваем ответ в MP3 (список голосов — GET /v1/audio/voices)
    speech = client.audio.speech.create(
        model="google/gemini-3.8-flash-tts",
        voice="Kore",
        input=answer_text,
    )
    return answer_text, speech.read()
```

## Практические советы для продакшена

- **Ограничивайте `max_tokens` (250–400):** голосовые ответы длиннее 30 секунд редко дослушивают, а короткий потолок экономит на TTS и уменьшает удержание на балансе.
- **Прослушайте голоса заранее:** в [Студии голосов](https://veselo.ai/studio/voices) или через `GET https://veselo.ai/v1/audio/voices?language=ru` можно подобрать оптимальный тембр до запуска бота.
- **Защитите бюджет:** выпустите для бота отдельный ключ с месячным лимитом в [кабинете](https://veselo.ai/developer).

---

[← Назад: RAG на русском](01-rag-russian-cohere.md) · [Все рецепты](README.md) · [Далее: Внедрение по 152-ФЗ и ZDR →](03-152fz-zdr-b2b-architecture.md)
