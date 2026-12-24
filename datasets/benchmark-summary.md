# Veselo AI Open Model Catalog Benchmark

> Reproducible snapshot generated from [`GET https://veselo.ai/v1/models`](https://veselo.ai/v1/models) on **2026-12-24**.

## Modality Distribution

| Modality | Count | Share |
|---|---:|---:|
| `text` | 89 | 42.6% |
| `tts` | 45 | 21.5% |
| `video` | 28 | 13.4% |
| `stt` | 21 | 10.0% |
| `image` | 16 | 7.7% |
| `embedding` | 3 | 1.4% |
| `rerank` | 4 | 1.9% |
| `music` | 3 | 1.4% |
| **Total** | **209** (28 vendors) | **100.0%** |

## Capability Coverage (Text LLMs)

- Total active text LLMs: **89**
- Tool / function calling: **65**
- Vision (multimodal image input): **44**
- Reasoning / thinking modes: **53**
- Prompt caching support: **63**
- Zero Data Retention (ZDR) routes: **9**
- Uncensored (abliterated 18+) models: **11**

## Longest-Context Text Models (200K+ Tokens)

| Model | ID | Vendor | Context | Tools | Vision | ZDR |
|---|---|---|---:|:---:|:---:|:---:|
| Llama 4 Scout | `meta-llama/llama-4-scout-17b-16e-instruct` | Meta Llama | 10M | no | yes | no |
| Grok 4.1 Fast (Non-Reasoning) | `x-ai/grok-4-1-fast-non-reasoning` | xAI (Grok) | 2M | yes | no | no |
| Grok 4.1 Fast | `x-ai/grok-4-1-fast-reasoning` | xAI (Grok) | 2M | yes | no | no |
| Amazon Ergo 1.0 | `amazon/ergo-1.0` | Amazon | 1.0M | yes | yes | no |
| Ergo Uncensored | `amazon/ergo-uncensored` | Amazon | 1.0M | yes | no | no |
| DeepSeek V4.1 Flash 1017 | `deepseek/deepseek-v4.1-flash` | DeepSeek | 1.0M | yes | yes | no |
| DeepSeek V4.1 Flash 1017 Uncensored | `deepseek/deepseek-v4.1-flash-1017-uncensored` | DeepSeek | 1.0M | yes | yes | yes |
| DeepSeek V4.1 Flash 1214 | `deepseek/deepseek-v4.1-flash-1214` | DeepSeek | 1.0M | yes | yes | no |
| DeepSeek V4.1 Flash 1214 Uncensored | `deepseek/deepseek-v4.1-flash-1214-uncensored` | DeepSeek | 1.0M | yes | yes | yes |
| DeepSeek V4.1 Flash 1214 Express | `deepseek/deepseek-v4.1-flash-express` | DeepSeek | 1.0M | yes | yes | yes |
| DeepSeek V4.1 Flash 1214 Uncensored (Auto) | `deepseek/deepseek-v4.1-flash-uncensored` | DeepSeek | 1.0M | yes | yes | yes |
| DeepSeek V4.1 Flash 1214 Express Uncensored | `deepseek/deepseek-v4.1-flash-uncensored-express` | DeepSeek | 1.0M | yes | yes | no |
| MiniMax M3.1 Flash | `minimax/minimax-m3.1-flash` | MiniMax | 1.0M | yes | yes | no |
| Kimi K3.1 Pro | `moonshotai/kimi-k3.1-pro` | Moonshot AI (Kimi) | 1.0M | yes | yes | no |
| Kimi K3.1 Pro Fast | `moonshotai/kimi-k3.1-pro-fast` | Moonshot AI (Kimi) | 1.0M | yes | yes | no |

## Reproducing This Dataset

```bash
node scripts/generate-benchmark-dataset.mjs
```

```python
import pandas as pd
df = pd.read_csv("datasets/models-catalog.csv")
print(df.groupby("type")["id"].count())
```
