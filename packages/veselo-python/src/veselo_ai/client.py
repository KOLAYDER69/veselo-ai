"""Minimal standard-library client for https://veselo.ai/v1."""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from typing import Any

API_BASE = "https://veselo.ai/v1"
MCP_URL = "https://veselo.ai/mcp"


class VeseloClient:
    """Thin stdlib wrapper for the OpenAI-compatible Veselo API."""

    def __init__(self, api_key: str | None = None, base_url: str = API_BASE, timeout: float = 120.0) -> None:
        self.api_key = api_key if api_key is not None else os.environ.get("VESELO_API_KEY", "")
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout

    def _request(self, method: str, path: str, payload: dict[str, Any] | None = None, auth: bool = True) -> Any:
        headers = {"Accept": "application/json"}
        if auth:
            if not self.api_key:
                raise ValueError("Set VESELO_API_KEY or pass api_key to VeseloClient")
            headers["Authorization"] = f"Bearer {self.api_key}"
        data = None
        if payload is not None:
            data = json.dumps(payload).encode("utf-8")
            headers["Content-Type"] = "application/json"
        req = urllib.request.Request(f"{self.base_url}{path}", data=data, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", errors="replace")
            raise RuntimeError(f"Veselo API HTTP {exc.code}: {body}") from exc

    def list_models(self, model_type: str | None = None, uncensored: bool = False) -> list[dict[str, Any]]:
        models = self._request("GET", "/models", auth=False).get("data", [])
        if model_type:
            models = [m for m in models if m.get("type") == model_type]
        if uncensored:
            models = [m for m in models if m.get("uncensored")]
        return models

    def balance(self) -> dict[str, Any]:
        return self._request("GET", "/balance", auth=True)

    def usage(self, days: int = 30) -> dict[str, Any]:
        return self._request("GET", f"/usage?days={int(days)}", auth=True)

    def chat(
        self,
        model: str,
        messages: list[dict[str, Any]],
        max_tokens: int = 1024,
        **extra: Any,
    ) -> dict[str, Any]:
        payload: dict[str, Any] = {"model": model, "messages": messages, "max_tokens": max_tokens, **extra}
        return self._request("POST", "/chat/completions", payload=payload, auth=True)

    def rerank(self, query: str, documents: list[str], model: str = "cohere/rerank-v5.0-fast", top_n: int = 5) -> dict[str, Any]:
        return self._request(
            "POST",
            "/rerank",
            payload={"model": model, "query": query, "documents": documents, "top_n": top_n},
            auth=True,
        )
