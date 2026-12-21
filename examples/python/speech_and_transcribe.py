"""Озвучка текста в MP3 (/v1/audio/speech) и распознавание речи (/v1/audio/transcriptions).

Запуск:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/speech_and_transcribe.py
"""
import os
from pathlib import Path
from openai import OpenAI

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
    timeout=600.0,
    max_retries=0,
)


def main() -> None:
    audio_path = Path("sample_veselo.mp3")

    # 1. Озвучиваем текст моделью Gemini 3.8 Flash TTS (доступные голоса — GET /v1/audio/voices)
    with client.audio.speech.with_streaming_response.create(
        model="google/gemini-3.8-flash-tts",
        voice="Kore",
        input="Добрый день! Это тест озвучки и распознавания речи через единый API Весело.",
    ) as response:
        response.stream_to_file(audio_path)
    print(f"Озвучка сохранена: {audio_path} ({audio_path.stat().st_size} байт)")

    # 2. Распознаём созданный MP3-файл обратно в текст
    with audio_path.open("rb") as f:
        transcript = client.audio.transcriptions.create(
            model="deepgram/nova-3",
            file=f,
            language="ru",
        )
    print("Распознанный текст:", transcript.text)


if __name__ == "__main__":
    main()
