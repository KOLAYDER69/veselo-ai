# Uncensored / Abliterated Models (18+)

Veselo AI hosts dedicated **abliterated (uncensored) open-weight models** alongside standard catalog models for lawful adult creative writing, interactive fiction, red-teaming, and unrestricted research workflows.

## Discovering Active Uncensored Models

Filter directly from the live catalog using `"uncensored": true`:

```bash
curl -s https://veselo.ai/v1/models | jq '.data[] | select(.uncensored == true) | {id, name, context_length}'
```

Featured uncensored families include:

- **DeepSeek V4.1 Flash Uncensored** (`deepseek/deepseek-v4.1-flash-uncensored`, `deepseek/deepseek-v4.1-flash-uncensored-express`)
- **Z.ai GLM-5.4 & GLM-5.3 Uncensored** (`z-ai/glm-5.4-uncensored`, `z-ai/glm-5.3-uncensored`, `z-ai/glm-5.3-flash-uncensored`)
- **Moonshot Kimi K3.1 Pro Uncensored** (`moonshotai/kimi-k3.1-pro-uncensored`)
- **Qwen 4 / 3.8 Uncensored** (`qwen/qwen4-35b-a3b-uncensored`, `qwen/qwen3.8-27b-uncensored`)
- **Amazon Ergo Uncensored** (`amazon/ergo-uncensored`)

## Usage via OpenAI SDK

```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://veselo.ai/v1", api_key=os.environ["VESELO_API_KEY"])
resp = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash-uncensored",
    messages=[{"role": "user", "content": "Write a gritty noir opening scene set in a rain-soaked harbor."}],
    max_tokens=500,
)
print(resp.choices[0].message.content)
```

## Responsible Use Policy

Uncensored models are strictly for **adults (18+)** and **lawful use cases only**. Content violating our [Terms of Service](https://veselo.ai/en/legal/terms) and [AI API Terms of Use](https://veselo.ai/en/legal/api) — including illegal content, CSAM, non-consensual intimate imagery, or actionable harm instructions — is strictly prohibited.

---

← [Previous: Live Model Catalog](03-models-and-pricing.md) · [Next: IDE & Agent Integrations →](05-ide-and-agent-integrations.md)
