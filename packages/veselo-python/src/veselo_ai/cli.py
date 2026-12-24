"""CLI entrypoint for `veselo-ai` Python package."""

from __future__ import annotations

import argparse
import json
import sys

from .client import VeseloClient


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="veselo-ai", description="CLI for the Veselo AI API (https://veselo.ai/en/)")
    sub = parser.add_subparsers(dest="cmd")

    p_models = sub.add_parser("models", help="List active models and capabilities")
    p_models.add_argument("--type", dest="model_type", default=None)
    p_models.add_argument("--uncensored", action="store_true")
    p_models.add_argument("--limit", type=int, default=20)

    sub.add_parser("balance", help="Check wallet balance (requires VESELO_API_KEY)")

    args = parser.parse_args(argv)
    client = VeseloClient()

    if args.cmd == "models":
        items = client.list_models(model_type=args.model_type, uncensored=args.uncensored)
        print(f"Found {len(items)} models (showing up to {args.limit}):\n")
        for m in items[: args.limit]:
            print(f"- {m['id']} ({m.get('type', '?')}) — ctx={m.get('context_length')}")
        return 0

    if args.cmd == "balance":
        print(json.dumps(client.balance(), ensure_ascii=False, indent=2))
        return 0

    parser.print_help()
    return 0


if __name__ == "__main__":
    sys.exit(main())
