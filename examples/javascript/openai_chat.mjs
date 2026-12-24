/**
 * Streaming chat completion via the official OpenAI Node SDK against https://veselo.ai/v1
 *
 * Usage:
 *   npm install openai
 *   export VESELO_API_KEY="sk-vsl-..."
 *   node examples/javascript/openai_chat.mjs
 */
import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: 'https://veselo.ai/v1',
  apiKey: process.env.VESELO_API_KEY,
});

const stream = await client.chat.completions.create({
  model: 'deepseek/deepseek-v4.1-flash',
  messages: [
    { role: 'system', content: 'Answer concisely and clearly.' },
    { role: 'user', content: 'Explain the difference between a REST API and an MCP server in three sentences.' },
  ],
  max_tokens: 400,
  stream: true,
  stream_options: { include_usage: true },
});

for await (const chunk of stream) {
  const delta = chunk.choices?.[0]?.delta?.content;
  if (delta) process.stdout.write(delta);
}
process.stdout.write('\n');
