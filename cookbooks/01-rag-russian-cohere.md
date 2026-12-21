# Рецепт 01. Продакшен-RAG на русском языке: Cohere Embed v4 + Rerank v5 + DeepSeek V4.1

Двухэтапный семантический поиск по корпоративной базе знаний, договорам или справке с единым API-ключом и оплатой в рублях.

## Архитектура

```mermaid
flowchart LR
  Docs["Документы / Чанки"] --> Embed["POST /v1/embeddings\ncohere/embed-v4.0"]
  Embed --> VDB["Векторный индекс\n(pgvector / Qdrant)"]
  Q["Вопрос пользователя"] --> Embed
  VDB --> TopK["Топ-30 кандидатов"]
  TopK --> Rerank["POST /v1/rerank\ncohere/rerank-v5.0-fast"]
  Rerank --> Top5["Топ-5 релевантных чанков"]
  Top5 --> LLM["POST /v1/chat/completions\ndeepseek/deepseek-v4.1-flash"]
  LLM --> Answer["Ответ со ссылками на источники"]
```

## Почему два этапа работают заметно точнее

1. **Эмбеддинги (`cohere/embed-v4.0`, 13,73 ₽ за 1 млн токенов):** быстро находят 20–50 семантически близких фрагментов по всей базе на русском и английском языках (до 96 строк за один запрос).
2. **Переранжирование (`cohere/rerank-v5.0-fast`, 2,29 ₽ за 1 млн токенов или `cohere/rerank-v5.0-pro`, 5,72 ₽):** кросс-энкодер оценивает точную смысловую связь пары `(вопрос, фрагмент)` и поднимает 3–5 действительно точных ответов вверх (до 1 000 документов за один вызов).
3. **Генерация ответа (`deepseek/deepseek-v4.1-flash`, 1,61 ₽ / 10,30 ₽ за 1 млн токенов):** формулирует ответ строго по переданным фрагментам с минимальной задержкой и стоимостью копейки за запрос.

## Код (Python)

```python
import os
import requests
from openai import OpenAI

API_BASE = "https://veselo.ai/v1"
API_KEY = os.environ["VESELO_API_KEY"]
client = OpenAI(base_url=API_BASE, api_key=API_KEY)


def answer_from_knowledge_base(question: str, candidate_chunks: list[str]) -> str:
    # Шаг 1: точное переранжирование топ-кандидатов из векторного индекса
    rerank_res = requests.post(
        f"{API_BASE}/rerank",
        headers={"Authorization": f"Bearer {API_KEY}"},
        json={
            "model": "cohere/rerank-v5.0-fast",
            "query": question,
            "documents": candidate_chunks,
            "top_n": 4,
        },
        timeout=60,
    )
    rerank_res.raise_for_status()
    top_docs = [
        candidate_chunks[item["index"]]
        for item in rerank_res.json()["results"]
        if item["relevance_score"] >= 0.25
    ]

    if not top_docs:
        return "В базе знаний не найдено точного ответа на этот вопрос."

    context = "\n\n---\n\n".join(top_docs)

    # Шаг 2: генерация ответа строго по контексту
    completion = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        max_tokens=600,
        temperature=0.1,
        messages=[
            {
                "role": "system",
                "content": (
                    "Отвечай строго по предоставленному контексту на русском языке. "
                    "Если ответа в контексте нет, честно скажи об этом."
                ),
            },
            {"role": "user", "content": f"Контекст:\n{context}\n\nВопрос: {question}"},
        ],
    )
    return completion.choices[0].message.content
```

## Попробовать без кода

Проверить косинусную близость и сортировку документов в браузере можно в разделе Студии [veselo.ai/studio/search](https://veselo.ai/studio/search).

---

[← Все рецепты](README.md) · [Далее: Голосовой Telegram-бот →](02-telegram-bot-tts-stt.md)
