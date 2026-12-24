# Connecting SillyTavern to Veselo AI

1. Open **API Connections** in SillyTavern.
2. Select **API:** `Chat Completion` → **Chat Completion Source:** `Custom (OpenAI-compatible)`.
3. Set **Custom Endpoint (Base URL):**
   ```text
   https://veselo.ai/v1
   ```
4. Paste your **Custom API Key** (`sk-vsl-...` from [veselo.ai/developer](https://veselo.ai/developer)).
5. Enter an active **Model ID** from `GET https://veselo.ai/v1/models`, for example:
   - `deepseek/deepseek-v4.1-flash-uncensored` (fast, high-throughput abliterated model)
   - `z-ai/glm-5.4-uncensored` (flagship uncensored model)
   - `moonshotai/kimi-k3.1-pro-uncensored` (long-context storytelling)
6. Click **Connect** and test a message.

> Note: Uncensored models are intended for adults (18+) and lawful creative workloads under the [Terms of Service](https://veselo.ai/en/legal/terms).
