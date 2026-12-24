"""RAG retrieval pipeline on Veselo AI: Cohere Embed v4 embeddings + Cohere Rerank v5.

Usage:
    export VESELO_API_KEY="sk-vsl-..."
    python3 examples/python/embeddings_and_rerank.py
"""
import math
import os
import requests
from openai import OpenAI

API_BASE = "https://veselo.ai/v1"
API_KEY = os.environ["VESELO_API_KEY"]

DOCUMENTS = [
    "Unused balance refunds are handled via support according to the Payment Terms.",
    "Standard express shipping arrives within 1-2 business days.",
    "Team wallets let administrators set per-member monthly API spend caps.",
    "The remote MCP server at https://veselo.ai/mcp supports keyless OAuth 2.1 login.",
]
QUERY = "How can I connect Veselo MCP without pasting an API key?"


def cosine_similarity(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    return dot / (norm_a * norm_b) if norm_a and norm_b else 0.0


def main() -> None:
    client = OpenAI(base_url=API_BASE, api_key=API_KEY)

    emb = client.embeddings.create(
        model="cohere/embed-v4.0",
        input=[QUERY, *DOCUMENTS],
    )
    query_vec = emb.data[0].embedding
    doc_vecs = [item.embedding for item in emb.data[1:]]

    print("1) Cosine similarity (cohere/embed-v4.0):")
    for idx, vec in enumerate(doc_vecs):
        print(f"   [{idx}] score={cosine_similarity(query_vec, vec):.4f} -- {DOCUMENTS[idx]}")

    rerank = requests.post(
        f"{API_BASE}/rerank",
        headers={"Authorization": f"Bearer {API_KEY}"},
        json={
            "model": "cohere/rerank-v5.0-fast",
            "query": QUERY,
            "documents": DOCUMENTS,
            "top_n": 2,
            "return_documents": True,
        },
        timeout=30,
    )
    rerank.raise_for_status()
    print("\n2) Cross-encoder rerank (cohere/rerank-v5.0-fast):")
    for item in rerank.json()["results"]:
        print(f"   [{item['index']}] score={item['relevance_score']:.4f} -- {item['document']['text']}")


if __name__ == "__main__":
    main()
