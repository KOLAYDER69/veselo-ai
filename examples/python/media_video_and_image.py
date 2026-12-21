"""Генерация картинки и асинхронного видео с Idempotency-Key через API Весело.

Запуск:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/media_video_and_image.py
"""
import os
import time
import uuid
import requests
from openai import OpenAI

API_BASE = "https://veselo.ai/v1"
API_KEY = os.environ["VESELO_API_KEY"]


def generate_image() -> str:
    # Отключаем автоматические ретраи SDK OpenAI для платных медиазапросов
    client = OpenAI(base_url=API_BASE, api_key=API_KEY, timeout=600.0, max_retries=0)
    result = client.images.generate(
        model="openai/gpt-image-2.6-sunburst",
        prompt="Минималистичная кофейня в скандинавском стиле, утренний солнечный свет, 35mm фото",
    )
    return result.data[0].url


def generate_video_async() -> str:
    headers = {"Authorization": f"Bearer {API_KEY}"}
    idempotency_key = f"demo-video-{uuid.uuid4()}"

    start = requests.post(
        f"{API_BASE}/videos",
        headers={**headers, "Idempotency-Key": idempotency_key},
        json={
            "model": "bytedance/seedance-2.5",
            "prompt": "Кот в солнечных очках неспешно катится на скейте по набережной на закате, мягкий тёплый свет",
            "duration": 5,
            "resolution": "720p",
            "aspect_ratio": "16:9",
            "audio": True,
        },
        timeout=120,
    )
    start.raise_for_status()
    task = start.json()
    print("Задача запущена:", task["id"], "статус:", task["status"])

    while task["status"] in ("queued", "in_progress"):
        time.sleep(10)
        poll = requests.get(f"{API_BASE}/videos/{task['id']}", headers=headers, timeout=30)
        poll.raise_for_status()
        task = poll.json()
        print("Статус:", task["status"])

    if task["status"] != "completed":
        raise RuntimeError(task.get("error", {}).get("message", "Video generation failed"))
    return task["result"]["url"]


if __name__ == "__main__":
    print("Image URL:", generate_image())
    print("Video URL:", generate_video_async())
