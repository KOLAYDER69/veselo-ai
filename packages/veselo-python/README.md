# `veselo-ai` (Python)

Лёгкий клиент и CLI без внешних зависимостей (только стандартная библиотека Python 3.9+) для платформы **[Весело (veselo.ai)](https://veselo.ai)** — 205 ИИ-моделей за рубли без VPN.

## Быстрый пример

```python
from veselo_ai import VeseloClient

client = VeseloClient()  # читает VESELO_API_KEY из окружения
models = client.list_models(model_type="text")
print("Текстовых моделей:", len(models))

reply = client.chat(
    model="deepseek/deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Привет! Объясни MCP в двух предложениях."}],
    max_tokens=300,
)
print(reply["choices"][0]["message"]["content"])
print("Цена:", reply["usage"]["cost_rub"], "₽")
```

## CLI

```bash
PYTHONPATH=packages/veselo-python/src python3 -m veselo_ai.cli models --type text --limit 10
```

## Публикация в PyPI (для мейнтейнера)

```bash
cd packages/veselo-python
python3 -m pip install --upgrade build twine
python3 -m build
python3 -m twine upload dist/*
```

Документация и полная вики: [github.com/KOLAYDER69/veselo-ai](https://github.com/KOLAYDER69/veselo-ai) · [veselo.ai/docs](https://veselo.ai/docs)
