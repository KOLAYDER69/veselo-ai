"""Вызов функций (tools) и структурированный JSON-ответ через API Весело.

Запуск:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/structured_json_and_tools.py
"""
import json
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
)


def demo_structured_json() -> None:
    response = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        messages=[
            {
                "role": "user",
                "content": (
                    "Извлеки из текста поля name, city и budget_rub в JSON: "
                    "«Иван из Казани планирует бюджет 45000 рублей на запуск чат-бота»."
                ),
            }
        ],
        response_format={"type": "json_object"},
        max_tokens=300,
    )
    data = json.loads(response.choices[0].message.content)
    print("Structured JSON:", json.dumps(data, ensure_ascii=False))


def demo_function_calling() -> None:
    tools = [
        {
            "type": "function",
            "function": {
                "name": "get_order_status",
                "description": "Возвращает статус заказа по его номеру.",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "order_id": {"type": "string", "description": "Номер заказа, например ORD-1042"},
                    },
                    "required": ["order_id"],
                },
            },
        }
    ]

    response = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        messages=[{"role": "user", "content": "Проверь, где сейчас заказ ORD-1042?"}],
        tools=tools,
        tool_choice="auto",
        max_tokens=300,
    )
    message = response.choices[0].message
    if message.tool_calls:
        call = message.tool_calls[0]
        print("Tool call:", call.function.name, call.function.arguments)
    else:
        print("Text reply:", message.content)


if __name__ == "__main__":
    demo_structured_json()
    demo_function_calling()
