"""Structured JSON output and function calling (tools) via the Veselo AI API.

Usage:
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
                    "Extract name, city, and budget_usd as JSON from this text: "
                    "'Alex from Berlin plans a $1,200 budget to launch a support chatbot.'"
                ),
            }
        ],
        response_format={"type": "json_object"},
        max_tokens=300,
    )
    data = json.loads(response.choices[0].message.content)
    print("Structured JSON:", json.dumps(data))


def demo_function_calling() -> None:
    tools = [
        {
            "type": "function",
            "function": {
                "name": "get_order_status",
                "description": "Returns the current status of an order by its ID.",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "order_id": {"type": "string", "description": "Order identifier, e.g. ORD-1042"},
                    },
                    "required": ["order_id"],
                },
            },
        }
    ]

    response = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        messages=[{"role": "user", "content": "Check the current status of order ORD-1042."}],
        tools=tools,
        tool_choice="auto",
        max_tokens=300,
    )
    print("Tool calls:", response.choices[0].message.tool_calls)


if __name__ == "__main__":
    demo_structured_json()
    demo_function_calling()
