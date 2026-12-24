/**
 * Asynchronous AI video generation via native fetch (Node.js 20+) with Idempotency-Key.
 *
 * Usage:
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
    model: 'kwaivgi/kling-4.0-flash',
    prompt: 'Calm sunrise over an alpine lake, soft mist drifting above mirror-like water, smooth aerial dolly shot',
    duration: 5,
    resolution: '720p',
    aspect_ratio: '16:9',
    audio: true,
  }),
});

let task = await startRes.json();
if (!startRes.ok) throw new Error(task.error?.message || `HTTP ${startRes.status}`);
console.log('Job created:', task.id, 'status:', task.status);

while (task.status === 'queued' || task.status === 'in_progress') {
  await new Promise((resolve) => setTimeout(resolve, 10_000));
  const pollRes = await fetch(`${API}/videos/${task.id}`, { headers });
  task = await pollRes.json();
  if (!pollRes.ok) throw new Error(task.error?.message || `HTTP ${pollRes.status}`);
  console.log('Status:', task.status, task.progress ?? '');
}

if (task.status !== 'completed') {
  throw new Error(task.error?.message || 'Video generation failed');
}
console.log('Completed video URL:', task.result?.url);
