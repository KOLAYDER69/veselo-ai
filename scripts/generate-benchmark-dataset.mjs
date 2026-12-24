#!/usr/bin/env node
/**
 * Reproducible Open Dataset & Benchmark Generator for Veselo AI (https://veselo.ai/en/)
 *
 * Fetches the live public model catalog from https://veselo.ai/v1/models (no auth required)
 * and generates:
 *   1. datasets/models-catalog.json  — normalized JSON array of active models
 *   2. datasets/models-catalog.csv   — flat tabular CSV for Pandas / Polars / Hugging Face
 *   3. datasets/benchmark-summary.md — English empirical modality & capability summary
 *
 * Usage:
 *   node scripts/generate-benchmark-dataset.mjs
 *   node scripts/generate-benchmark-dataset.mjs --input /path/to/models.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const API_URL = 'https://veselo.ai/v1/models';

const VENDORS = {
  alibaba: 'Alibaba',
  amazon: 'Amazon',
  assemblyai: 'AssemblyAI',
  baidu: 'Baidu (ERNIE)',
  bytedance: 'ByteDance',
  'bytedance-seed': 'ByteDance Seed',
  cartesia: 'Cartesia',
  cohere: 'Cohere',
  deepgram: 'Deepgram',
  deepseek: 'DeepSeek',
  elevenlabs: 'ElevenLabs',
  fishaudio: 'Fish Audio',
  google: 'Google',
  hexgrad: 'Hexgrad',
  inworld: 'Inworld AI',
  kwaivgi: 'Kling (Kuaishou)',
  meta: 'Meta',
  'meta-llama': 'Meta Llama',
  microsoft: 'Microsoft',
  minimax: 'MiniMax',
  mistralai: 'Mistral AI',
  moonshotai: 'Moonshot AI (Kimi)',
  nvidia: 'NVIDIA',
  openai: 'OpenAI',
  perplexity: 'Perplexity',
  qwen: 'Qwen (Alibaba)',
  'sand-ai': 'Sand AI',
  soniox: 'Soniox',
  sprag: 'Sprag',
  suno: 'Suno',
  tencent: 'Tencent (Hunyuan)',
  thudm: 'THUDM (GLM)',
  'x-ai': 'xAI (Grok)',
  'z-ai': 'Z.ai (GLM)',
};

const TYPE_ORDER = ['text', 'tts', 'video', 'stt', 'image', 'embedding', 'rerank', 'music'];

function normalizeModelName(name, id) {
  let s = String(name || id || '');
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

function normalizeType(m) {
  if (m.type === 'audio') return m.audio?.kind === 'music' ? 'music' : 'tts';
  if (m.type === 'transcription') return 'stt';
  return String(m.type || 'unknown');
}

function billingUnit(type, p) {
  if (type === 'text' || type === 'embedding') return 'per_1m_tokens';
  if (type === 'image') return 'per_image';
  if (type === 'video') return 'per_video';
  if (type === 'tts') return typeof p.per_1k_chars === 'number' ? 'per_1k_chars' : 'per_clip';
  if (type === 'music') return 'per_track';
  if (type === 'stt') return 'per_minute';
  if (type === 'rerank') return typeof p.per_1k_searches === 'number' ? 'per_1k_searches' : 'per_1m_tokens';
  return 'unit';
}

function csvCell(v) {
  if (v === null || v === undefined) return '';
  const s = String(v);
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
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

async function main() {
  const rawModels = await loadModels();
  if (!Array.isArray(rawModels) || rawModels.length === 0) throw new Error('Empty models list');
  const isoDate = new Date().toISOString().slice(0, 10);

  const records = rawModels
    .map((m) => {
      const type = normalizeType(m);
      const params = new Set(m.supported_parameters || []);
      const inputs = new Set(m.input_modalities || []);
      const p = m.pricing_rub || {};
      return {
        id: m.id,
        name: normalizeModelName(m.name, m.id),
        vendor_slug: String(m.id).split('/')[0] || '',
        vendor: vendorName(m.id),
        type,
        context_length: m.context_length ?? null,
        max_output_tokens: m.max_output_tokens ?? null,
        input_modalities: (m.input_modalities || []).join('|'),
        output_modalities: (m.output_modalities || []).join('|'),
        supports_vision: inputs.has('image'),
        supports_tools: params.has('tools'),
        supports_reasoning: params.has('reasoning') || params.has('reasoning_effort'),
        supports_json: params.has('response_format'),
        supports_prompt_cache: p.cached_input_per_1m !== undefined,
        zdr: Boolean(Array.isArray(m.providers) && m.providers.some((x) => x.zdr)),
        uncensored: Boolean(m.uncensored),
        billing_unit: billingUnit(type, p),
        synced_at: isoDate,
      };
    })
    .sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type) || a.id.localeCompare(b.id));

  const counts = {};
  for (const r of records) counts[r.type] = (counts[r.type] || 0) + 1;
  const vendors = new Set(records.map((r) => r.vendor_slug));
  const textModels = records.filter((r) => r.type === 'text');
  const longCtx = textModels.filter((r) => (r.context_length || 0) >= 200_000).sort((a, b) => (b.context_length || 0) - (a.context_length || 0));

  const csvCols = [
    'id', 'name', 'vendor_slug', 'vendor', 'type', 'context_length', 'max_output_tokens',
    'input_modalities', 'output_modalities', 'supports_vision', 'supports_tools',
    'supports_reasoning', 'supports_json', 'supports_prompt_cache', 'zdr', 'uncensored',
    'billing_unit', 'synced_at',
  ];
  const csvLines = [csvCols.join(','), ...records.map((r) => csvCols.map((c) => csvCell(r[c])).join(','))];

  const md = [
    '# Veselo AI Open Model Catalog Benchmark',
    '',
    `> Reproducible snapshot generated from [\`GET https://veselo.ai/v1/models\`](https://veselo.ai/v1/models) on **${isoDate}**.`,
    '',
    '## Modality Distribution',
    '',
    '| Modality | Count | Share |',
    '|---|---:|---:|',
    ...TYPE_ORDER.map((t) => {
      const n = counts[t] || 0;
      const pct = ((n / records.length) * 100).toFixed(1);
      return `| \`${t}\` | ${n} | ${pct}% |`;
    }),
    `| **Total** | **${records.length}** (${vendors.size} vendors) | **100.0%** |`,
    '',
    '## Capability Coverage (Text LLMs)',
    '',
    `- Total active text LLMs: **${textModels.length}**`,
    `- Tool / function calling: **${textModels.filter((r) => r.supports_tools).length}**`,
    `- Vision (multimodal image input): **${textModels.filter((r) => r.supports_vision).length}**`,
    `- Reasoning / thinking modes: **${textModels.filter((r) => r.supports_reasoning).length}**`,
    `- Prompt caching support: **${textModels.filter((r) => r.supports_prompt_cache).length}**`,
    `- Zero Data Retention (ZDR) routes: **${textModels.filter((r) => r.zdr).length}**`,
    `- Uncensored (abliterated 18+) models: **${textModels.filter((r) => r.uncensored).length}**`,
    '',
    '## Longest-Context Text Models (200K+ Tokens)',
    '',
    '| Model | ID | Vendor | Context | Tools | Vision | ZDR |',
    '|---|---|---|---:|:---:|:---:|:---:|',
    ...longCtx.slice(0, 15).map((r) =>
      `| ${r.name} | \`${r.id}\` | ${r.vendor} | ${fmtCtx(r.context_length)} | ${r.supports_tools ? 'yes' : 'no'} | ${r.supports_vision ? 'yes' : 'no'} | ${r.zdr ? 'yes' : 'no'} |`,
    ),
    '',
    '## Reproducing This Dataset',
    '',
    '```bash',
    'node scripts/generate-benchmark-dataset.mjs',
    '```',
    '',
    '```python',
    'import pandas as pd',
    'df = pd.read_csv("datasets/models-catalog.csv")',
    'print(df.groupby("type")["id"].count())',
    '```',
    '',
  ].join('\n');

  fs.mkdirSync(path.join(ROOT, 'datasets'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'datasets', 'models-catalog.json'), `${JSON.stringify({ source: API_URL, synced_at: isoDate, total: records.length, data: records }, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'datasets', 'models-catalog.csv'), `${csvLines.join('\n')}\n`, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'datasets', 'benchmark-summary.md'), md, 'utf8');
  console.log(`Generated datasets (${records.length} models, ${isoDate}) -> datasets/models-catalog.{json,csv} & benchmark-summary.md`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
