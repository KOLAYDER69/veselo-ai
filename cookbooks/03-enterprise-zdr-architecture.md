# Enterprise Privacy & Zero Data Retention (ZDR) Architecture

Deploy Veselo AI across engineering teams with strict privacy controls, Zero Data Retention routing, and centralized spend governance.

## Recommended Controls

1. **Discover ZDR-eligible models:** query `GET https://veselo.ai/v1/models` and select models where at least one endpoint in `providers[]` has `"zdr": true`.
2. **Enforce strict ZDR routing:** include `"provider": {"zdr": true, "allow_fallbacks": false}` on every `/v1/chat/completions` or `/v1/messages` request so prompts are never routed to non-ZDR endpoints.
3. **Scrub PII before inference:** mask emails, tokens, and internal identifiers in an application gateway before dispatching prompts.
4. **Enforce per-key spend caps:** issue isolated team API keys in [veselo.ai/developer](https://veselo.ai/developer) with monthly limits and inspect usage via `GET /v1/usage`.
5. **Ephemeral audio processing:** files uploaded to `/v1/audio/transcriptions` are deleted immediately after the transcription response is returned.

## Strict ZDR Request Example

```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://veselo.ai/v1", api_key=os.environ["VESELO_API_KEY"])

resp = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Summarize the attached release notes in 3 bullet points."}],
    extra_body={"provider": {"zdr": True, "allow_fallbacks": False}},
)
print("Served by ZDR endpoint:", getattr(resp, "provider", "verified"))
print(resp.choices[0].message.content)
```
