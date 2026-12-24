# Multilingual RAG Pipeline: Cohere Embed v4 + Rerank v5 + DeepSeek V4.1

Combine dense retrieval (`POST /v1/embeddings`), cross-encoder reranking (`POST /v1/rerank`), and grounded answer synthesis (`POST /v1/chat/completions`) behind a single API key.

## Architecture

1. **Index documents:** embed knowledge-base chunks with `cohere/embed-v4.0` (`input_type="search_document"`).
2. **Retrieve top-30 candidates:** embed user queries (`input_type="search_query"`) and run vector search in pgvector / Qdrant / Milvus.
3. **Rerank top-30 → top-5:** call `POST /v1/rerank` with `cohere/rerank-v5.0-fast` to dramatically boost precision.
4. **Synthesize grounded answer:** send only the top-5 passages to `deepseek/deepseek-v4.1-flash` with strict citation instructions.

## Example (Python)

```python
import os
import requests
from openai import OpenAI

API_BASE = "https://veselo.ai/v1"
API_KEY = os.environ["VESELO_API_KEY"]
client = OpenAI(base_url=API_BASE, api_key=API_KEY)

query = "How do I connect Veselo MCP without copying an API key?"
candidates = [
    "Veselo AI supports OAuth 2.1 on https://veselo.ai/mcp with browser approval and zero key copying.",
    "Async video jobs return HTTP 202 and can be polled via GET /v1/videos/{id}.",
    "Pass provider.zdr=true to route requests exclusively to Zero Data Retention endpoints.",
]

# Step 1: Rerank retrieved passages
rr = requests.post(
    f"{API_BASE}/rerank",
    headers={"Authorization": f"Bearer {API_KEY}"},
    json={"model": "cohere/rerank-v5.0-fast", "query": query, "documents": candidates, "top_n": 2, "return_documents": True},
    timeout=30,
)
rr.raise_for_status()
top_passages = [r["document"]["text"] for r in rr.json()["results"]]

# Step 2: Generate grounded answer
resp = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash",
    messages=[
        {"role": "system", "content": "Answer using only the provided context."},
        {"role": "user", "content": f"Context:\n" + "\n".join(top_passages) + f"\n\nQuestion: {query}"},
    ],
    max_tokens=300,
)
print(resp.choices[0].message.content)
```
