# Рецепт 04. Конвейер карточек, описаний и видеообложек для Wildberries и Ozon

Гибридный пайплайн для селлеров и e-commerce агентств: часть операций выполняется **бесплатно** через инструменты `veselo.ai/instrumenty`, а генерация фонов, текстов и видео — по рублёвому API с себестоимостью от десятков рублей на SKU.

## Пошаговый конвейер на один SKU

| Шаг | Инструмент / Модель | Что происходит | Стоимость |
|---|---|---|---|
| **1. Вырезка товара и белый фон** | [Удалить фон](https://veselo.ai/instrumenty/udalit-fon) / [Белый фон](https://veselo.ai/instrumenty/belyj-fon) | Чистый PNG без фона или `#FFFFFF` на BiRefNet до 24 МП | **0 ₽** |
| **2. Продающая сцена / инфографика** | `bytedance/seedream-5.5`, `openai/gpt-image-2.6-sunburst`, `google/nano-banana-pro` | Постановка товара в интерьер, лайфстайл-фон, баннеры с кириллицей | от **9 ₽** за кадр |
| **3. SEO-описание и характеристики** | `deepseek/deepseek-v4.1-flash` (`response_format: json_object`) | Заголовок, буллиты, ответы на вопросы покупателей в JSON | **< 0,05 ₽** |
| **4. Проверка требований WB / Ozon** | [Проверка карточки WB и Ozon](https://veselo.ai/instrumenty/proverka-kartochki-wb-ozon) | Пропорции 3:4 и 1:1, маска безопасных зон бейджей, стоп-слова инфографики | **0 ₽** (в браузере) |
| **5. Видеообложка** | [Видеообложка WB/Ozon из фото](https://veselo.ai/instrumenty/videooblozhka-dlya-wb-ozon) **или** `bytedance/seedance-2.5` / `alibaba/wan-3.0` | Бесплатная плавная сборка MP4 из 1–6 фото **или** ИИ-анимация товара в движении | **0 ₽** (сборка) или от **19–89 ₽** (ИИ-видео) |
| **6. Рекламная маркировка (если нужна)** | [Плашка erid на фото](https://veselo.ai/instrumenty/plashka-erid-na-foto) / [на видео](https://veselo.ai/instrumenty/plashka-erid-na-video) | Читаемая плашка «Реклама · ИНН · erid» с проверкой контрольной суммы ИНН | **0 ₽** |

## Пример генерации структурированной карточки товара (Python)

```python
import json
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://veselo.ai/v1",
    api_key=os.environ["VESELO_API_KEY"],
)

raw_specs = "Термокружка из стали 304, объём 450 мл, держит тепло до 8 часов, матовый графит, клапан с блокировкой."

resp = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash",
    response_format={"type": "json_object"},
    max_tokens=700,
    messages=[
        {
            "role": "system",
            "content": (
                "Ты копирайтер маркетплейсов WB и Ozon. Верни JSON с ключами: "
                "title (до 60 символов), bullets (массив из 5 коротких выгод для инфографики), "
                "description (без стоп-слов и капса, 400–600 символов)."
            ),
        },
        {"role": "user", "content": f"Подготовь карточку товара по характеристикам: {raw_specs}"},
    ],
)

card = json.loads(resp.choices[0].message.content)
print(json.dumps(card, ensure_ascii=False, indent=2))
print("Стоимость текста:", resp.usage.cost_rub, "₽")
```

---

[← Назад: 152-ФЗ и ZDR](03-152fz-zdr-b2b-architecture.md) · [Все рецепты](README.md) · [На главную](../README.md)
