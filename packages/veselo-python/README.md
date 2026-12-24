# `veselo-ai` (Python)

Zero-dependency Python 3.9+ client and CLI (standard library only) for **[Veselo AI (veselo.ai)](https://veselo.ai/en/)** — 210+ AI models across text, image, video, speech, music, STT, embeddings, and reranking.

## Quick Example

```python
from veselo_ai import VeseloClient

client = VeseloClient()  # reads VESELO_API_KEY from environment
models = client.list_models(model_type="text")
print("Text models:", len(models))

reply = client.chat(
    model="deepseek/deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Explain MCP in two clear sentences."}],
    max_tokens=300,
)
print(reply["choices"][0]["message"]["content"])
```

## CLI

```bash
PYTHONPATH=packages/veselo-python/src python3 -m veselo_ai.cli models --type text --limit 10
```

Documentation: [github.com/KOLAYDER69/veselo-ai](https://github.com/KOLAYDER69/veselo-ai) · [veselo.ai/en/docs](https://veselo.ai/en/docs)
