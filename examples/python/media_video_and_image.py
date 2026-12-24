"""Image generation (/v1/images/generations) and async video generation (/v1/videos) on Veselo AI.

Usage:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/media_video_and_image.py
"""
import os
import time
import uuid
import requests

API_BASE = "https://veselo.ai/v1"
API_KEY = os.environ["VESELO_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}


def generate_image() -> str:
    res = requests.post(
        f"{API_BASE}/images/generations",
        headers={**HEADERS, "Idempotency-Key": f"demo-img-{uuid.uuid4()}"},
        json={
            "model": "openai/gpt-image-2.6-flare",
            "prompt": "Minimalist ceramic espresso cup on warm oak table, golden hour light, editorial photography",
            "aspect_ratio": "1:1",
            "quality": "1K",
        },
        timeout=300,
    )
    res.raise_for_status()
    return res.json()["data"][0]["url"]


def generate_video() -> str:
    start = requests.post(
        f"{API_BASE}/videos",
        headers={**HEADERS, "Idempotency-Key": f"demo-video-{uuid.uuid4()}"},
        json={
            "model": "kwaivgi/kling-4.0-flash",
            "prompt": "A cat wearing sunglasses skateboarding smoothly along a sunset boardwalk, warm golden light",
            "duration": 5,
            "resolution": "720p",
            "aspect_ratio": "16:9",
            "audio": True,
        },
        timeout=120,
    )
    start.raise_for_status()
    task = start.json()
    print("Job started:", task["id"], "status:", task["status"])

    while task["status"] in ("queued", "in_progress"):
        time.sleep(10)
        poll = requests.get(f"{API_BASE}/videos/{task['id']}", headers=HEADERS, timeout=30)
        poll.raise_for_status()
        task = poll.json()
        print("Status:", task["status"])

    if task["status"] != "completed":
        raise RuntimeError(task.get("error", {}).get("message", "Video generation failed"))
    return task["result"]["url"]


if __name__ == "__main__":
    print("Generated image:", generate_image())
    print("Generated video:", generate_video())
