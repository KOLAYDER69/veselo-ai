"""Zero-dependency Python helper for the Veselo AI API (https://veselo.ai/v1)."""

from .client import API_BASE, MCP_URL, VeseloClient

__all__ = ["API_BASE", "MCP_URL", "VeseloClient"]
__version__ = "1.0.0"
