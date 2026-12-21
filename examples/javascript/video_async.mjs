/**
 * Асинхронная генерация видео через нативный fetch (Node.js 20+) с Idempotency-Key.
 *
 * Запуск:
 *   export VESELO_API_KEY="sk-vsl-..."
 *   node examples/javascript/video_async.mjs
 */
import crypto from 'node:crypto';

const API = 'https://veselo.ai/v1';
const API_KEY = process.env.VESELO_API_KEY;
if (!API_KEY) throw new Error('Set VESELO_API_KEY environment variable');

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

const idempotencyKey = `veselo-demo-${crypto.randomUUID()}`;

const startRes = await fetch(`${API}/videos`, {
  method: 'POST',
  headers: { ...headers, 'Idempotency-Key': idempotencyKey },
  body: JSON.stringify({
    model: 'bytedance/seedance-2.5',
    prompt: 'Спокойный рассвет над горным озером, лёгкий туман над водой, плавный пролёт камеры',
    duration: 5,
    resolution: '720p',
    aspect_ratio: '16:9',
    audio: true,
  }),
});

let task = await startRes.json();
if (!startRes.ok) throw new Error(task.error?.message || `HTTP ${startRes.status}`);
console.log('Задача создана:', task.id, 'статус:', task.status);

while (task.status === 'queued' || task.status === 'in_progress') {
  await new Promise((resolve) => setTimeout(resolve, 10_000));
  const pollRes = await fetch(`${API}/videos/${task.id}`, { headers });
  task = await pollRes.json();
  if (!pollRes.ok) throw new Error(task.error?.message || `HTTP ${pollRes.status}`);
  console.log('Статус:', task.status);
}

if (task.status !== 'completed') {
  throw new Error(task.error?.message || 'Generation failed');
}
console.log('Готовое видео:', task.result.url);
