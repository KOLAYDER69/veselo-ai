# E-Commerce Product Copy, Visuals & Video Pipeline

Automate high-converting product listings — structured copy, studio hero images, and short vertical showcase clips — through one unified API.

## Pipeline Stages

1. **Structured Product Copy (`POST /v1/chat/completions`):** extract structured JSON (`title`, `bullets`, `seo_description`, `image_prompt`, `video_prompt`) using `response_format={"type": "json_object"}`.
2. **Studio Product Imagery (`POST /v1/images/generations`):** render 1K/2K lifestyle scenes with `openai/gpt-image-2.6-flare` or `google/nano-banana-3` using an `Idempotency-Key` per SKU.
3. **Short Product Video Loop (`POST /v1/videos` + `GET /v1/videos/{id}`):** generate a 5-second vertical 9:16 showcase clip with `kwaivgi/kling-4.0-flash` or `bytedance/seedance-2.6`.

## Example Step: Idempotent Image + Video Trigger (Node.js)

```javascript
import crypto from 'node:crypto';

const API = 'https://veselo.ai/v1';
const headers = {
  Authorization: `Bearer ${process.env.VESELO_API_KEY}`,
  'Content-Type': 'application/json',
};

const sku = 'SKU-4092';

// 1. Generate hero product image
const imgRes = await fetch(`${API}/images/generations`, {
  method: 'POST',
  headers: { ...headers, 'Idempotency-Key': `img-${sku}-v1` },
  body: JSON.stringify({
    model: 'openai/gpt-image-2.6-flare',
    prompt: 'Minimalist matte ceramic pour-over coffee dripper on warm oak counter, soft morning window light, studio product photography',
    aspect_ratio: '1:1',
    quality: '2K',
  }),
});
const imgData = await imgRes.json();
console.log('Image URL:', imgData.data?.[0]?.url);

// 2. Start 5-second showcase video job
const vidRes = await fetch(`${API}/videos`, {
  method: 'POST',
  headers: { ...headers, 'Idempotency-Key': `vid-${sku}-v1` },
  body: JSON.stringify({
    model: 'kwaivgi/kling-4.0-flash',
    prompt: 'Slow cinematic orbit around a ceramic pour-over coffee dripper with rising steam in soft morning sunlight',
    duration: 5,
    resolution: '720p',
    aspect_ratio: '9:16',
    audio: false,
  }),
});
const job = await vidRes.json();
console.log('Video job:', job.id, job.status);
```
