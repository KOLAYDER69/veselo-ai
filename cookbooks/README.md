# Production Cookbooks

End-to-end architectural blueprints using a single Veselo AI API key (`https://veselo.ai/v1`):

1. **[Multilingual RAG Pipeline (`01-rag-multilingual-cohere.md`)](01-rag-multilingual-cohere.md)** — semantic indexing with `cohere/embed-v4.0`, cross-encoder reranking with `cohere/rerank-v5.0-fast`, and grounded generation with `deepseek/deepseek-v4.1-flash`.
2. **[Voice Telegram Bot (`02-telegram-bot-tts-stt.md`)](02-telegram-bot-tts-stt.md)** — transcribe voice messages (`deepgram/nova-3`), generate concise answers (`deepseek/deepseek-v4.1-flash`), and synthesize natural voice replies (`google/gemini-3.8-flash-tts` / `elevenlabs`).
3. **[Enterprise Privacy & Zero Data Retention Architecture (`03-enterprise-zdr-architecture.md`)](03-enterprise-zdr-architecture.md)** — PII scrubbing, strict `"provider": {"zdr": true}` routing, team RBAC spend caps, and audit logging.
4. **[E-Commerce Product Media Pipeline (`04-ecommerce-product-pipeline.md`)](04-ecommerce-product-pipeline.md)** — automated catalog copy, studio product images, and short promotional video loops with idempotent retries.
