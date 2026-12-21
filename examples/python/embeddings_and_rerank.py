"""RAG-пайплайн на API Весело: эмбеддинги Cohere Embed v4 + переранжирование Cohere Rerank v5.

Запуск:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/embeddings_and_rerank.py
"""
import math
import os
import requests
from openai import OpenAI

API_BASE = "https://veselo.ai/v1"
API_KEY = os.environ["VESELO_API_KEY"]

DOCUMENTS = [
    "Возврат неизрасходованных средств по счёту выполняется через поддержку по условиям оферты.",
    "Доставка заказов по Москве занимает 1–2 рабочих дня.",
    "Оплатить API Весело можно по СБП, картой российского банка или по безналичному счёту без НДС.",
    "Удалённый MCP-сервер доступен по адресу https://veselo.ai/mcp и поддерживает вход по OAuth 2.1.",
]
QUERY = "Как оплатить API от компании без НДС?"


def cosine_similarity(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    return dot / (norm_a * norm_b) if norm_a and norm_b else 0.0


def main() -> None:
    client = OpenAI(base_url=API_BASE, api_key=API_KEY)

    # 1. Получаем эмбеддинги запроса и документов
    emb = client.embeddings.create(
        model="cohere/embed-v4.0",
        input=[QUERY, *DOCUMENTS],
    )
    query_vec = emb.data[0].embedding
    doc_vecs = [item.embedding for item in emb.data[1:]]

    print("1) Косинусная близость (cohere/embed-v4.0):")
    for idx, vec in enumerate(doc_vecs):
        print(f"   [{idx}] score={cosine_similarity(query_vec, vec):.4f} — {DOCUMENTS[idx]}")

    # 2. Точное переранжирование топ-кандидатов через /v1/rerank
    res = requests.post(
        f"{API_BASE}/rerank",
        headers={"Authorization": f"Bearer {API_KEY}"},
        json={
            "model": "cohere/rerank-v5.0-fast",
            "query": QUERY,
            "documents": DOCUMENTS,
            "top_n": 2,
        },
        timeout=60,
    )
    res.raise_for_status()
    print("\n2) Переранжирование (cohere/rerank-v5.0-fast):")
    for item in res.json()["results"]:
        print(f"   [{item['index']}] score={item['relevance_score']:.4f} — {DOCUMENTS[item['index']]}")


if __name__ == "__main__":
    main()
