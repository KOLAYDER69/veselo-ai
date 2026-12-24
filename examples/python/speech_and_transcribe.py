"""Text-to-speech (/v1/audio/speech) and speech-to-text (/v1/audio/transcriptions) on Veselo AI.

Usage:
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

    # 1. Synthesize speech with Gemini 3.8 Flash TTS (browse voices via GET /v1/audio/voices)
    with client.audio.speech.with_streaming_response.create(
        model="google/gemini-3.8-flash-tts",
        voice="Kore",
        input="Hello! This is a quick round-trip test of text-to-speech and transcription via Veselo AI.",
    ) as response:
        response.stream_to_file(audio_path)
    print(f"Saved audio: {audio_path} ({audio_path.stat().st_size} bytes)")

    # 2. Transcribe the generated MP3 back into text
    with audio_path.open("rb") as f:
        transcript = client.audio.transcriptions.create(
            model="deepgram/nova-3",
            file=f,
            language="en",
        )
    print("Transcript:", transcript.text)


if __name__ == "__main__":
    main()
