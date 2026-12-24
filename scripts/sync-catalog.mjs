#!/usr/bin/env node
/**
 * Sync the public model catalog from https://veselo.ai/v1/models
 * Updates:
 *   - catalog/models.summary.json
 *   - wiki/03-models-and-pricing.md
 *
 * Usage:
 *   node scripts/sync-catalog.mjs
 *   node scripts/sync-catalog.mjs --input /path/to/models.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const API_URL = 'https://veselo.ai/v1/models';

const VENDORS = {
  deepseek: 'DeepSeek',
  qwen: 'Qwen (Alibaba)',
  alibaba: 'Alibaba',
  moonshotai: 'Moonshot AI (Kimi)',
  'z-ai': 'Z.ai (GLM)',
  thudm: 'THUDM (GLM)',
  'x-ai': 'xAI (Grok)',
  'meta-llama': 'Meta Llama',
  meta: 'Meta',
  mistralai: 'Mistral AI',
  minimax: 'MiniMax',
  nvidia: 'NVIDIA',
  cohere: 'Cohere',
  perplexity: 'Perplexity',
  microsoft: 'Microsoft',
  amazon: 'Amazon',
  bytedance: 'ByteDance',
  kwaivgi: 'Kling (Kuaishou)',
  'bytedance-seed': 'ByteDance Seed',
  baidu: 'Baidu (ERNIE)',
  tencent: 'Tencent (Hunyuan)',
  'sand-ai': 'Sand AI',
  openai: 'OpenAI',
  google: 'Google',
  elevenlabs: 'ElevenLabs',
  deepgram: 'Deepgram',
  assemblyai: 'AssemblyAI',
  cartesia: 'Cartesia',
  fishaudio: 'Fish Audio',
  inworld: 'Inworld AI',
  soniox: 'Soniox',
  suno: 'Suno',
};

function normalizeModelName(name, id) {
  let s = String(name || id || '');
  // Strip any non-Latin suffix annotations and normalize from canonical model ID flags
  if (/[\u0400-\u04FF]/.test(s)) {
    const cleanPrefix = s.replace(/\s*\([^)]*[\u0400-\u04FF][^)]*\)/g, '').replace(/\s*[\u0400-\u04FF][\u0400-\u04FF\s-]*/g, ' ').trim();
    const parts = [cleanPrefix || String(id)];
    if (/-uncensored\b/i.test(id) && !/uncensored/i.test(cleanPrefix)) parts.push('Uncensored');
    if (/-non-reasoning\b/i.test(id) && !/non-reasoning/i.test(cleanPrefix)) parts.push('(Non-Reasoning)');
    if (String(id) === 'deepseek/deepseek-v4.1-flash-uncensored') parts.push('(Auto)');
    s = parts.join(' ');
  }
  return s.replace(/\s+/g, ' ').trim();
}

function fmtCtx(n) {
  if (!n || typeof n !== 'number') return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

function vendorName(id) {
  const slug = String(id).split('/')[0] || '';
  return (
    VENDORS[slug] ||
    slug
      .split(/[-_]/)
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
      .join(' ')
  );
}

function modelKind(m) {
  if (m.type === 'audio') return m.audio?.kind === 'music' ? 'music' : 'tts';
  return m.type;
}

function billingUnit(m) {
  const p = m.pricing_rub || {};
  if (p.input_per_1m !== undefined && p.output_per_1m !== undefined) {
    return p.cached_input_per_1m !== undefined ? 'per 1M tokens (prompt caching)' : 'per 1M tokens';
  }
  if (p.per_1k_chars !== undefined) return 'per 1K chars';
  if (p.per_minute !== undefined) return 'per audio minute';
  if (p.input_per_1m !== undefined) return 'per 1M tokens';
  if (p.per_1k_searches !== undefined) return 'per 1K searches';
  if (p.per_request !== undefined) return 'per request';
  if (p.per_image_quality || p.per_image !== undefined) return 'per image';
  if (p.per_track !== undefined) return 'per track';
  if (p.per_speech_seconds || p.per_speech) return 'per clip';
  if (p.per_video) return 'per video';
  return 'see /v1/models';
}

function modelUrl(id) {
  if (id.includes(':') || !/^[a-z0-9][\w.-]*\/[\w.-]+$/i.test(id)) return null;
  return `https://veselo.ai/en/models`;
}

function mdCell(text) {
  return String(text ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function featuresOf(m) {
  const tags = [];
  if (m.uncensored) tags.push('uncensored 18+');
  const params = new Set(m.supported_parameters || []);
  const inputs = new Set(m.input_modalities || []);
  if (inputs.has('image')) tags.push('vision');
  if (params.has('tools')) tags.push('tools');
  if (params.has('reasoning_effort') || params.has('reasoning')) tags.push('reasoning');
  if (params.has('response_format')) tags.push('JSON');
  if (m.pricing_rub?.cached_input_per_1m !== undefined) tags.push('prompt-cache');
  if (Array.isArray(m.providers) && m.providers.some((p) => p.zdr)) tags.push('ZDR');
  return tags.length ? tags.join(', ') : '—';
}

async function loadModels() {
  const idx = process.argv.indexOf('--input');
  if (idx > 0 && process.argv[idx + 1]) {
    const raw = fs.readFileSync(process.argv[idx + 1], 'utf8');
    return JSON.parse(raw).data || [];
  }
  const res = await fetch(API_URL, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${API_URL}`);
  const json = await res.json();
  return json.data || [];
}

function buildMarkdown(models, isoDate) {
  const groups = {
    text: [],
    image: [],
    video: [],
    tts: [],
    music: [],
    transcription: [],
    embedding: [],
    rerank: [],
  };
  for (const m of models) {
    const k = modelKind(m);
    if (groups[k]) groups[k].push(m);
  }
  for (const k of Object.keys(groups)) {
    groups[k].sort((a, b) => a.id.localeCompare(b.id));
  }

  const uncensoredCount = models.filter((m) => m.uncensored).length;
  const zdrCount = models.filter((m) => Array.isArray(m.providers) && m.providers.some((p) => p.zdr)).length;
  const vendorsCount = new Set(models.map((m) => m.id.split('/')[0])).size;

  const lines = [
    '# Live Model Catalog',
    '',
    `> Snapshot of the public catalog [\`GET https://veselo.ai/v1/models\`](https://veselo.ai/v1/models) synced on **${isoDate}**.`,
    '> Live pricing and real-time availability are served directly at [veselo.ai/en/models](https://veselo.ai/en/models) and via `GET /v1/models` (no authentication required).',
    '> **Open Dataset:** [`datasets/models-catalog.csv`](../datasets/models-catalog.csv) · [`datasets/models-catalog.json`](../datasets/models-catalog.json) · [`datasets/benchmark-summary.md`](../datasets/benchmark-summary.md)',
    '',
    '## Catalog Summary',
    '',
    '| Category | Models | REST Endpoint |',
    '|---|---:|---|',
    `| Text LLMs | ${groups.text.length} (${uncensoredCount} uncensored, ${zdrCount} ZDR) | \`POST /v1/chat/completions\`, \`POST /v1/messages\` |`,
    `| Image Generation | ${groups.image.length} | \`POST /v1/images/generations\` |`,
    `| Video Generation | ${groups.video.length} | \`POST /v1/videos\` + \`GET /v1/videos/{id}\` |`,
    `| Text-to-Speech (TTS) | ${groups.tts.length} | \`POST /v1/audio/speech\` |`,
    `| Music Generation | ${groups.music.length} | \`POST /v1/audio/music\` |`,
    `| Speech-to-Text (STT) | ${groups.transcription.length} | \`POST /v1/audio/transcriptions\` |`,
    `| Embeddings | ${groups.embedding.length} | \`POST /v1/embeddings\` |`,
    `| Rerank | ${groups.rerank.length} | \`POST /v1/rerank\` |`,
    `| **Total** | **${models.length}** (${vendorsCount} vendors) | **Base URL: \`https://veselo.ai/v1\`** |`,
    '',
    '### Vendor Coverage Note',
    '',
    '- Active text LLM families include **DeepSeek, Qwen (Alibaba), Z.ai (GLM), Moonshot AI (Kimi), xAI (Grok), Mistral AI, MiniMax, Amazon (Ergo), Meta Llama, Cohere, Tencent Hunyuan**, and more.',
    '- Proprietary text LLMs from **OpenAI (GPT text), Anthropic (Claude text), and Google (Gemini text)** are not sold through `/v1/models`. OpenAI and Google **media models** (GPT Image, Nano Banana, Whisper, GPT Transcribe, OpenAI TTS, Gemini TTS, Lyria) are available, and the Anthropic `/v1/messages` protocol + OAuth 2.1 MCP server integrate seamlessly with Claude Code, Claude, ChatGPT, and Cursor.',
    '',
  ];

  const section = (title, items, cols) => {
    lines.push(`## ${title} (${items.length})`, '');
    if (cols === 'text') {
      lines.push('| Model | ID | Vendor | Context | Billing Unit | Capabilities |');
      lines.push('|---|---|---|---:|---|---|');
      for (const m of items) {
        const cleanName = normalizeModelName(m.name, m.id);
        lines.push(`| ${mdCell(cleanName)} | \`${mdCell(m.id)}\` | ${mdCell(vendorName(m.id))} | ${fmtCtx(m.context_length)} | ${mdCell(billingUnit(m))} | ${mdCell(featuresOf(m))} |`);
      }
    } else {
      lines.push('| Model | ID | Vendor | Billing Unit |');
      lines.push('|---|---|---|---|');
      for (const m of items) {
        const cleanName = normalizeModelName(m.name, m.id);
        lines.push(`| ${mdCell(cleanName)} | \`${mdCell(m.id)}\` | ${mdCell(vendorName(m.id))} | ${mdCell(billingUnit(m))} |`);
      }
    }
    lines.push('');
  };

  section('Text LLMs', groups.text, 'text');
  section('Image Generation', groups.image, 'media');
  section('Video Generation', groups.video, 'media');
  section('Text-to-Speech (TTS)', groups.tts, 'media');
  section('Music Generation', groups.music, 'media');
  section('Speech-to-Text (STT)', groups.transcription, 'media');
  section('Embeddings', groups.embedding, 'media');
  section('Rerank', groups.rerank, 'media');

  lines.push(
    '## Checking Live Pricing Programmatically',
    '',
    'Fetch live unit rates for every model at runtime without authentication:',
    '',
    '```bash',
    'curl -s https://veselo.ai/v1/models | jq \'.data[] | {id, type, context_length}\'',
    '```',
    '',
    '---',
    '',
    '← [Previous: Unified API Gateway](02-api-gateway.md) · [Next: Uncensored Models →](04-uncensored-models.md)',
    '',
  );

  return lines.join('\n');
}

async function main() {
  const models = await loadModels();
  if (!Array.isArray(models) || models.length === 0) {
    throw new Error('Empty models list received');
  }
  const isoDate = new Date().toISOString().slice(0, 10);

  const byKind = {};
  for (const m of models) {
    const k = modelKind(m);
    byKind[k] = (byKind[k] || 0) + 1;
  }

  const summary = {
    source: API_URL,
    updated_at: isoDate,
    total_models: models.length,
    counts_by_kind: byKind,
    models: models.map((m) => ({
      id: m.id,
      name: normalizeModelName(m.name, m.id),
      vendor: vendorName(m.id),
      kind: modelKind(m),
      context_length: m.context_length ?? null,
      max_output_tokens: m.max_output_tokens ?? null,
      uncensored: Boolean(m.uncensored),
      zdr: Boolean(Array.isArray(m.providers) && m.providers.some((p) => p.zdr)),
      billing_unit: billingUnit(m),
      url: modelUrl(m.id),
    })),
  };

  fs.mkdirSync(path.join(ROOT, 'catalog'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'wiki'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'catalog', 'models.summary.json'), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'wiki', '03-models-and-pricing.md'), buildMarkdown(models, isoDate), 'utf8');
  console.log(`Synced ${models.length} models (${isoDate}) -> catalog/models.summary.json & wiki/03-models-and-pricing.md`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
