"""Streaming chat completion via the OpenAI Python SDK on Veselo AI (https://veselo.ai/v1).

Usage:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/chat_streaming.py
"""
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
)


def main() -> None:
    stream = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        messages=[
            {"role": "system", "content": "Be concise, structured, and practical."},
            {"role": "user", "content": "List 5 essential rules for tuning PostgreSQL under heavy write load."},
        ],
        max_tokens=800,
        stream=True,
        stream_options={"include_usage": True},
    )

    for chunk in stream:
        if chunk.choices and chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()


if __name__ == "__main__":
    main()
