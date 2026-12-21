# Рецепт 03. Внедрение LLM API в российской компании: 152-ФЗ, ZDR и безнал без НДС

Практическая схема для ООО и ИП, которым нужно внедрить нейросети в рабочие процессы, соблюсти требования к персональным данным, закрыть бухгалтерию документами и контролировать расходы сотрудников.

Подробный разбор в блоге: [veselo.ai/blog/llm-api-152-fz-obezlichivanie-zdr-beznal](https://veselo.ai/blog/llm-api-152-fz-obezlichivanie-zdr-beznal).

## Четыре слоя безопасного контура

### 1. Локальное обезличивание ПДн до отправки в модель
Никогда не передавайте во внешние LLM ФИО клиентов, телефоны, паспортные данные, ИНН физлиц и номера банковских карт:
- На своём бэкенде заменяйте ПДн на обратимые токены (`[CLIENT_1]`, `[PHONE_1]`, `[EMAIL_1]`) до вызова API, а в ответе модели выполняйте обратную подстановку.
- Проверить идею без кода можно через бесплатный серверный инструмент [обезличивания ПДн](https://veselo.ai/instrumenty/obezlichivanie-personalnyh-dannyh) (работает на сервере в РФ, текст не сохраняется).
- Проверить публичный сайт компании на внешние скрипты и риски 152-ФЗ — через [veselo.ai/instrumenty/proverka-sayta-na-152-fz](https://veselo.ai/instrumenty/proverka-sayta-na-152-fz).

### 2. Маршрутизация через ZDR-узлы (Zero Data Retention)
- На стороне шлюза `veselo.ai` тексты запросов и ответов **не сохраняются** в журналах, а данные аккаунта не передаются модели.
- Для моделей с выбором провайдера можно жёстко закрепить маршруты с флагом **`zdr: true`** (список маршрутов возвращает `GET /v1/models/{vendor}/{model}/endpoints`):

```python
import os
import requests
from openai import OpenAI

API_BASE = "https://veselo.ai/v1"
API_KEY = os.environ["VESELO_API_KEY"]
MODEL = "deepseek/deepseek-v4.1-flash-express"

# 1. Получаем актуальные ZDR-маршруты модели
endpoints = requests.get(f"{API_BASE}/models/{MODEL}/endpoints", timeout=30).json()
zdr_ids = [p["id"] for p in endpoints.get("providers", []) if p.get("zdr")]
if not zdr_ids:
    raise RuntimeError("Нет доступных ZDR-провайдеров для выбранной модели")

# 2. Запрещаем fallback на не-ZDR узлы
client = OpenAI(base_url=API_BASE, api_key=API_KEY)
response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Сделай краткое резюме обезличенного обращения [CLIENT_1]."}],
    max_tokens=500,
    extra_body={"provider": {"order": zdr_ids, "allow_fallbacks": False}},
)
print("Ответил ZDR-узел:", response.provider, "| Цена:", response.usage.cost_rub, "₽")
```

### 3. Командный счёт и лимиты сотрудников (RBAC)
В [veselo.ai/teams](https://veselo.ai/teams):
- Пригласите сотрудников бесплатно (без платы за рабочие места).
- Назначьте роли («Разработчик», «Контент», «Бухгалтер», «Наблюдатель») и ограничьте доступные виды моделей.
- Выставьте **рублёвые лимиты** на запрос, сутки и месяц для каждого участника — это защищает бюджет от зациклившихся скриптов и агентных циклов.

### 4. Безналичная оплата без НДС и закрывающие документы
- Выставление счёта от ООО или ИП за 1 минуту в кабинете ([veselo.ai/docs/business](https://veselo.ai/docs/business)): от **1 000 ₽** до **1 000 000 ₽**, **без НДС (АУСН)**.
- 1-го числа каждого месяца автоматически формируется акт `A-…` в PDF и уходит на почту бухгалтерии.

---

[← Назад: Голосовой Telegram-бот](02-telegram-bot-tts-stt.md) · [Все рецепты](README.md) · [Далее: Карточки для WB и Ozon →](04-wb-ozon-product-pipeline.md)
