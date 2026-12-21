/**
 * Чат со стримингом через официальный OpenAI Node SDK на https://veselo.ai/v1
 *
 * Запуск:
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
    { role: 'system', content: 'Отвечай кратко и по делу на русском.' },
    { role: 'user', content: 'Объясни разницу между REST API и MCP за три предложения.' },
  ],
  max_tokens: 400,
  stream: true,
  stream_options: { include_usage: true },
});

let costRub;
for await (const chunk of stream) {
  const delta = chunk.choices?.[0]?.delta?.content;
  if (delta) process.stdout.write(delta);
  if (chunk.usage?.cost_rub !== undefined) costRub = chunk.usage.cost_rub;
}
process.stdout.write('\n');
if (costRub !== undefined) {
  console.log(`\nСтоимость запроса: ${costRub} ₽`);
}
