"""Потоковый чат через OpenAI SDK с API Весело (https://veselo.ai/v1).

Запуск:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/chat_streaming.py
"""
import os
from openai import OpenAI

API_KEY = os.environ["VESELO_API_KEY"]

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=API_KEY,
)


def main() -> None:
    stream = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        messages=[
            {"role": "system", "content": "Отвечай кратко, структурно и по делу на русском языке."},
            {"role": "user", "content": "Назови 5 главных правил оптимизации PostgreSQL под высокую нагрузку."},
        ],
        max_tokens=800,
        stream=True,
        stream_options={"include_usage": True},
    )

    cost_rub = None
    for chunk in stream:
        if chunk.choices and chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
        if getattr(chunk, "usage", None) is not None:
            cost_rub = getattr(chunk.usage, "cost_rub", None)

    print()
    if cost_rub is not None:
        print(f"\nСтоимость запроса: {cost_rub} ₽")


if __name__ == "__main__":
    main()
