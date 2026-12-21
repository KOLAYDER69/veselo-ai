#!/usr/bin/env bash
# Быстрая проверка API Весело (https://veselo.ai/v1) через curl.
# Использование:
#   export VESELO_API_KEY="sk-vsl-..."
#   bash examples/curl/quickstart.sh
set -euo pipefail

API_BASE="https://veselo.ai/v1"

echo "==> 1. Публичный каталог моделей (без авторизации, первые 5)"
curl -sS "${API_BASE}/models" | head -c 500
echo -e "\n"

if [ -z "${VESELO_API_KEY:-}" ]; then
  echo "Установите переменную VESELO_API_KEY для авторизованных запросов:"
  echo '  export VESELO_API_KEY="sk-vsl-..."'
  exit 0
fi

echo "==> 2. Проверка баланса (бесплатный запрос)"
curl -sS "${API_BASE}/balance" \
  -H "Authorization: Bearer ${VESELO_API_KEY}"
echo -e "\n"

echo "==> 3. Текстовый запрос (POST /v1/chat/completions)"
curl -sS "${API_BASE}/chat/completions" \
  -H "Authorization: Bearer ${VESELO_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek/deepseek-v4.1-flash",
    "max_tokens": 200,
    "messages": [
      {"role": "user", "content": "Привет! Назови 3 преимущества оплаты API в рублях."}
    ]
  }'
echo -e "\n"

echo "==> 4. Семантическое переранжирование (POST /v1/rerank)"
curl -sS "${API_BASE}/rerank" \
  -H "Authorization: Bearer ${VESELO_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "cohere/rerank-v5.0-fast",
    "query": "Как оплатить API от ООО без НДС?",
    "documents": [
      "Оплата для юрлиц и ИП по счёту от 1 000 ₽ без НДС (АУСН).",
      "Доставка товаров по Москве занимает один день."
    ],
    "top_n": 1
  }'
echo ""
