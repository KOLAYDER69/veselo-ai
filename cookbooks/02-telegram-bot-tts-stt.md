# Voice Telegram Bot (STT → LLM → TTS on One API Key)

Build a low-latency voice assistant bot where users send voice notes and receive spoken replies using three Veselo AI endpoints with one `VESELO_API_KEY`.

## Pipeline

1. **Transcribe voice message** (`POST /v1/audio/transcriptions`) with `deepgram/nova-3` (accepts OGG/Opus directly from Telegram).
2. **Generate reply** (`POST /v1/chat/completions`) with `deepseek/deepseek-v4.1-flash` (`max_tokens=250`, spoken-style prompt).
3. **Synthesize voice response** (`POST /v1/audio/speech`) with `cartesia/sonic-3.6` or `google/gemini-3.8-flash-tts` (`response_format="opus"` or `"mp3"`).

## Core Handler (Python)

```python
import io
import os
from openai import OpenAI

client = OpenAI(base_url="https://veselo.ai/v1", api_key=os.environ["VESELO_API_KEY"])

def handle_voice_bytes(ogg_bytes: bytes) -> bytes:
    # 1. Speech-to-Text
    audio_file = io.BytesIO(ogg_bytes)
    audio_file.name = "voice.ogg"
    transcript = client.audio.transcriptions.create(model="deepgram/nova-3", file=audio_file)

    # 2. LLM Completion
    chat = client.chat.completions.create(
        model="deepseek/deepseek-v4.1-flash",
        messages=[
            {"role": "system", "content": "Reply in 2-3 short, natural spoken sentences without markdown."},
            {"role": "user", "content": transcript.text},
        ],
        max_tokens=200,
    )
    answer = chat.choices[0].message.content or ""

    # 3. Text-to-Speech
    speech = client.audio.speech.create(
        model="google/gemini-3.8-flash-tts",
        voice="Kore",
        input=answer,
    )
    return speech.read()
```
