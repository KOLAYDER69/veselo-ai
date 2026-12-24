/**
 * Calling Veselo AI in Anthropic Messages format (POST https://veselo.ai/v1/messages)
 *
 * Usage:
 *   npm install @anthropic-ai/sdk
 *   export VESELO_API_KEY="sk-vsl-..."
 *   node examples/javascript/anthropic_messages.mjs
 */
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  baseURL: 'https://veselo.ai', // omit /v1 — the SDK appends /v1/messages automatically
  apiKey: process.env.VESELO_API_KEY,
});

const message = await client.messages.create({
  model: 'z-ai/glm-5.4',
  max_tokens: 512,
  messages: [
    { role: 'user', content: 'Write a clean, strictly typed debounce helper in TypeScript.' },
  ],
});

for (const block of message.content) {
  if (block.type === 'text') console.log(block.text);
}
