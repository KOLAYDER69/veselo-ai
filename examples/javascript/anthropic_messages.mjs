/**
 * Вызов API Весело в формате Anthropic Messages (POST https://veselo.ai/v1/messages)
 *
 * Запуск:
 *   npm install @anthropic-ai/sdk
 *   export VESELO_API_KEY="sk-vsl-..."
 *   node examples/javascript/anthropic_messages.mjs
 */
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  baseURL: 'https://veselo.ai', // без /v1 — SDK сам допишет /v1/messages
  apiKey: process.env.VESELO_API_KEY,
});

const message = await client.messages.create({
  model: 'z-ai/glm-5.4',
  max_tokens: 512,
  messages: [
    { role: 'user', content: 'Напиши чистую функцию debounce на TypeScript с типами.' },
  ],
});

for (const block of message.content) {
  if (block.type === 'text') console.log(block.text);
}
