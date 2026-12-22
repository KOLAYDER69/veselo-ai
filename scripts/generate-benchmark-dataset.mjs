#!/usr/bin/env node
/**
 * Reproducible Open Dataset & Benchmark Generator for Veselo AI (https://veselo.ai)
 *
 * Fetches the live public model catalog from https://veselo.ai/v1/models (no auth required)
 * and generates:
 *   1. datasets/models-catalog.json   — normalized, allowlisted JSON array of all live models
 *   2. datasets/models-catalog.csv    — flat tabular CSV for Pandas / Excel / Hugging Face
 *   3. datasets/benchmark-summary.md  — bilingual (EN + RU) empirical pricing & modality benchmark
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
const NB = '\u00A0';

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

const FLAGSHIP_IDS = [
  'deepseek/deepseek-v4-pro',
  'z-ai/glm-5.4',
  'moonshotai/kimi-k3',
  'moonshotai/kimi-k3.1-pro',
  'qwen/qwen3.8-max',
  'x-ai/grok-4.7',
  'mistralai/mistral-large-4',
  'amazon/ergo-1.0',
  'minimax/minimax-m3',
  'meta-llama/llama-4-scout-17b-16e-instruct',
];

const enNum2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ruNum2 = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ruInt = new Intl.NumberFormat('ru-RU');

function fmtEnRub(n) {
  return `${enNum2.format(n)} RUB`;
}

function fmtRuRub(n) {
  return `${ruNum2.format(n).replace(/\s/g, NB)}${NB}₽`;
}

function fmtRuInt(n) {
  return ruInt.format(n).replace(/\s/g, NB);
}

function fmtCtxEn(n) {
  if (!n || typeof n !== 'number') return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

function fmtCtxRu(n) {
  return fmtCtxEn(n).replace('.', ',');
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

function modelUrl(id) {
  if (!id || id.includes(':') || !/^[a-z0-9][\w.-]*\/[\w.-]+$/i.test(id)) return '';
  return `https://veselo.ai/models/${id}`;
}

function sanitizePricing(raw) {
  const p = raw || {};
  const out = {};
  const scalarKeys = [
    'input_per_1m',
    'output_per_1m',
    'cached_input_per_1m',
    'cache_write_per_1m',
    'per_image',
    'per_1k_chars',
    'per_track',
    'per_request',
    'per_minute',
    'per_1k_searches',
  ];
  for (const k of scalarKeys) {
    if (typeof p[k] === 'number') out[k] = p[k];
  }
  if (p.per_image_quality && typeof p.per_image_quality === 'object') {
    const clean = {};
    for (const [k, v] of Object.entries(p.per_image_quality)) {
      if (typeof v === 'number') clean[k] = v;
    }
    if (Object.keys(clean).length) out.per_image_quality = clean;
  }
  if (p.per_speech && typeof p.per_speech === 'object') {
    const clean = {};
    for (const [k, v] of Object.entries(p.per_speech)) {
      if (typeof v === 'number') clean[k] = v;
    }
    if (Object.keys(clean).length) out.per_speech = clean;
  }
  if (p.per_speech_seconds && typeof p.per_speech_seconds === 'object') {
    const clean = {};
    for (const [k, v] of Object.entries(p.per_speech_seconds)) {
      if (typeof v === 'number') clean[k] = v;
    }
    if (Object.keys(clean).length) out.per_speech_seconds = clean;
  }
  if (p.per_video && typeof p.per_video === 'object') {
    const clean = {};
    for (const [res, durations] of Object.entries(p.per_video)) {
      if (durations && typeof durations === 'object') {
        const cleanDur = {};
        for (const [sec, price] of Object.entries(durations)) {
          if (typeof price === 'number') cleanDur[sec] = price;
        }
        if (Object.keys(cleanDur).length) clean[res] = cleanDur;
      }
    }
    if (Object.keys(clean).length) out.per_video = clean;
  }
  if (Array.isArray(p.tiers) && p.tiers.length) {
    out.tiers = p.tiers
      .filter((t) => t && typeof t === 'object')
      .map((t) => {
        const tier = {};
        for (const k of ['above_tokens', 'input_per_1m', 'output_per_1m', 'cached_input_per_1m']) {
          if (typeof t[k] === 'number') tier[k] = t[k];
        }
        return tier;
      });
  }
  return out;
}

function extractFlatPrice(type, p) {
  if (type === 'text') {
    return {
      price_unit: 'per_1m_tokens',
      price_primary_rub: typeof p.input_per_1m === 'number' ? p.input_per_1m : null,
      price_secondary_rub: typeof p.output_per_1m === 'number' ? p.output_per_1m : null,
      cached_input_per_1m_rub: typeof p.cached_input_per_1m === 'number' ? p.cached_input_per_1m : null,
    };
  }
  if (type === 'image') {
    const vals = p.per_image_quality
      ? Object.values(p.per_image_quality).filter((v) => typeof v === 'number')
      : typeof p.per_image === 'number'
        ? [p.per_image]
        : [];
    return {
      price_unit: 'per_image',
      price_primary_rub: vals.length ? Math.min(...vals) : null,
      price_secondary_rub: vals.length ? Math.max(...vals) : null,
      cached_input_per_1m_rub: null,
    };
  }
  if (type === 'video') {
    const vals = Object.values(p.per_video || {})
      .flatMap((row) => Object.values(row || {}))
      .filter((v) => typeof v === 'number');
    return {
      price_unit: 'per_video',
      price_primary_rub: vals.length ? Math.min(...vals) : null,
      price_secondary_rub: vals.length ? Math.max(...vals) : null,
      cached_input_per_1m_rub: null,
    };
  }
  if (type === 'tts') {
    if (typeof p.per_1k_chars === 'number') {
      return {
        price_unit: 'per_1k_chars',
        price_primary_rub: p.per_1k_chars,
        price_secondary_rub: null,
        cached_input_per_1m_rub: null,
      };
    }
    const vals = Object.values(p.per_speech_seconds || p.per_speech || {}).filter((v) => typeof v === 'number');
    return {
      price_unit: 'per_speech',
      price_primary_rub: vals.length ? Math.min(...vals) : null,
      price_secondary_rub: vals.length ? Math.max(...vals) : null,
      cached_input_per_1m_rub: null,
    };
  }
  if (type === 'music') {
    if (typeof p.per_track === 'number') {
      return {
        price_unit: 'per_track',
        price_primary_rub: p.per_track,
        price_secondary_rub: null,
        cached_input_per_1m_rub: null,
      };
    }
    return {
      price_unit: 'per_request',
      price_primary_rub: typeof p.per_request === 'number' ? p.per_request : null,
      price_secondary_rub: null,
      cached_input_per_1m_rub: null,
    };
  }
  if (type === 'stt') {
    return {
      price_unit: 'per_minute',
      price_primary_rub: typeof p.per_minute === 'number' ? p.per_minute : null,
      price_secondary_rub: null,
      cached_input_per_1m_rub: null,
    };
  }
  if (type === 'embedding') {
    return {
      price_unit: 'per_1m_tokens',
      price_primary_rub: typeof p.input_per_1m === 'number' ? p.input_per_1m : null,
      price_secondary_rub: null,
      cached_input_per_1m_rub: null,
    };
  }
  if (type === 'rerank') {
    if (typeof p.input_per_1m === 'number') {
      return {
        price_unit: 'per_1m_tokens',
        price_primary_rub: p.input_per_1m,
        price_secondary_rub: null,
        cached_input_per_1m_rub: null,
      };
    }
    return {
      price_unit: 'per_1k_searches',
      price_primary_rub: typeof p.per_1k_searches === 'number' ? p.per_1k_searches : null,
      price_secondary_rub: null,
      cached_input_per_1m_rub: null,
    };
  }
  return {
    price_unit: 'unknown',
    price_primary_rub: null,
    price_secondary_rub: null,
    cached_input_per_1m_rub: null,
  };
}

function extractCapabilities(m, type, isZdr) {
  const caps = new Set();
  const inputs = new Set(m.input_modalities || []);
  const params = new Set(m.supported_parameters || []);
  if (inputs.has('image')) caps.add('vision');
  if (params.has('tools')) caps.add('tools');
  if (params.has('reasoning') || params.has('reasoning_effort')) caps.add('reasoning');
  if (type === 'text' && params.has('response_format')) caps.add('json_mode');
  if (params.has('structured_outputs')) caps.add('structured_outputs');
  if (m.pricing_rub?.cached_input_per_1m !== undefined) caps.add('prompt_cache');
  if (params.has('web_search_options')) caps.add('web_search');
  if (m.uncensored || m.uncensored_of) caps.add('uncensored');
  if (isZdr) caps.add('zdr');
  if (type === 'video' && m.video?.audio) caps.add('audio_output');
  if (type === 'stt' && params.has('timestamp_granularities')) caps.add('timestamps');
  if (type === 'text' && typeof m.context_length === 'number' && m.context_length >= 1_000_000) {
    caps.add('long_context_1m');
  }
  return [...caps].sort();
}

function csvEscape(val) {
  if (val === null || val === undefined) return '';
  const s = String(val);
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function median(nums) {
  if (!nums.length) return null;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function mdCell(text) {
  return String(text ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

async function loadRawModels() {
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

function buildSummaryMarkdown(records, flatRows, isoDate) {
  const byType = Object.fromEntries(TYPE_ORDER.map((t) => [t, []]));
  const flatById = new Map(flatRows.map((r) => [r.id, r]));
  for (const rec of records) {
    if (!byType[rec.type]) byType[rec.type] = [];
    byType[rec.type].push(rec);
  }

  const vendorCounts = new Map();
  for (const rec of records) {
    vendorCounts.set(rec.vendor, (vendorCounts.get(rec.vendor) || 0) + 1);
  }
  const sortedVendors = [...vendorCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const textModels = byType.text;
  const textUncensored = textModels.filter((m) => m.capabilities.includes('uncensored')).length;
  const mediaUncensored = records.filter((m) => m.type !== 'text' && m.capabilities.includes('uncensored')).length;
  const zdrCount = records.filter((m) => m.zdr).length;
  const longCtxCount = textModels.filter((m) => typeof m.context_length === 'number' && m.context_length >= 1_000_000).length;
  const embedRerankCount = byType.embedding.length + byType.rerank.length;

  const cheapestText = [...textModels]
    .filter((m) => typeof m.pricing_rub.input_per_1m === 'number')
    .sort((a, b) => a.pricing_rub.input_per_1m - b.pricing_rub.input_per_1m || a.id.localeCompare(b.id))
    .slice(0, 10);

  const byId = new Map(records.map((r) => [r.id, r]));
  const flagshipText = FLAGSHIP_IDS.map((id) => byId.get(id)).filter(Boolean);

  const textInputs = textModels.map((m) => m.pricing_rub.input_per_1m).filter((v) => typeof v === 'number');
  const textOutputs = textModels.map((m) => m.pricing_rub.output_per_1m).filter((v) => typeof v === 'number');

  const videoPrices = byType.video.map((m) => flatById.get(m.id).price_primary_rub).filter((v) => typeof v === 'number');
  const videoMaxPrices = byType.video.map((m) => flatById.get(m.id).price_secondary_rub).filter((v) => typeof v === 'number');
  const imagePrices = byType.image.map((m) => flatById.get(m.id).price_primary_rub).filter((v) => typeof v === 'number');
  const imageMaxPrices = byType.image.map((m) => flatById.get(m.id).price_secondary_rub).filter((v) => typeof v === 'number');
  const ttsPer1k = byType.tts
    .filter((m) => typeof m.pricing_rub.per_1k_chars === 'number')
    .sort((a, b) => a.pricing_rub.per_1k_chars - b.pricing_rub.per_1k_chars);
  const ttsPerSpeech = byType.tts
    .filter((m) => m.pricing_rub.per_1k_chars === undefined)
    .sort((a, b) => flatById.get(a.id).price_primary_rub - flatById.get(b.id).price_primary_rub);
  const sttSorted = [...byType.stt].sort((a, b) => a.pricing_rub.per_minute - b.pricing_rub.per_minute);
  const musicSorted = [...byType.music].sort(
    (a, b) => flatById.get(a.id).price_primary_rub - flatById.get(b.id).price_primary_rub,
  );
  const embedSorted = [...byType.embedding].sort((a, b) => a.pricing_rub.input_per_1m - b.pricing_rub.input_per_1m);
  const rerankToken = byType.rerank
    .filter((m) => typeof m.pricing_rub.input_per_1m === 'number')
    .sort((a, b) => a.pricing_rub.input_per_1m - b.pricing_rub.input_per_1m);
  const rerankSearch = byType.rerank
    .filter((m) => typeof m.pricing_rub.per_1k_searches === 'number')
    .sort((a, b) => a.pricing_rub.per_1k_searches - b.pricing_rub.per_1k_searches);

  const cheapestVideo = [...byType.video].sort(
    (a, b) => flatById.get(a.id).price_primary_rub - flatById.get(b.id).price_primary_rub,
  );
  const cheapestImage = [...byType.image].sort(
    (a, b) => flatById.get(a.id).price_primary_rub - flatById.get(b.id).price_primary_rub,
  );

  const lines = [
    '# Veselo AI Open Multimodal Pricing & Catalog Benchmark (EN / RU)',
    '',
    `> **Snapshot date:** \`${isoDate}\` · **Live unauthenticated source:** [\`GET https://veselo.ai/v1/models\`](https://veselo.ai/v1/models)  `,
    `> **Dataset files:** [\`models-catalog.csv\`](models-catalog.csv) (${records.length} rows, Pandas / Hugging Face ready) · [\`models-catalog.json\`](models-catalog.json) (${records.length} normalized records)  `,
    '> **License:** MIT · **Platform:** [veselo.ai](https://veselo.ai) · **Full RU pricing catalog:** [`wiki/03-models-and-pricing.md`](../wiki/03-models-and-pricing.md)',
    '',
    'This repository publishes a **live, reproducible, machine-readable dataset** of all multimodal AI models accessible through a single Russian-Ruble (RUB) API gateway (`https://veselo.ai/v1`, `https://veselo.ai/v1/messages`) and remote OAuth 2.1 MCP server (`https://veselo.ai/mcp`) without VPN or foreign payment cards.',
    '',
    '---',
    '',
    '## 1. Key Empirical Findings (English)',
    '',
    `- **Total live models:** **${records.length}** across **${sortedVendors.length} model vendors**.`,
    `- **Long-context LLMs (≥1M tokens):** **${longCtxCount}** of ${textModels.length} text models (up to **10M tokens** with \`meta-llama/llama-4-scout-17b-16e-instruct\`).`,
    `- **Cheapest text LLM input:** **${fmtEnRub(Math.min(...textInputs))} / 1M tokens** (\`${cheapestText[0].id}\`), median input **${fmtEnRub(median(textInputs))} / 1M**, median output **${fmtEnRub(median(textOutputs))} / 1M**.`,
    `- **Uncensored (18+) & ZDR inventory:** **${textUncensored} uncensored text LLMs**, **${mediaUncensored} uncensored image/video models**, and **${zdrCount} Zero Data Retention (ZDR) models**.`,
    `- **Multimodal RUB entry prices:** Images from **${fmtEnRub(Math.min(...imagePrices))} / image**, Video from **${fmtEnRub(Math.min(...videoPrices))} / clip**, TTS from **${fmtEnRub(ttsPer1k[0].pricing_rub.per_1k_chars)} / 1K chars**, STT from **${fmtEnRub(sttSorted[0].pricing_rub.per_minute)} / min**, Music from **${fmtEnRub(flatById.get(musicSorted[0].id).price_primary_rub)} / track**, Embeddings from **${fmtEnRub(embedSorted[0].pricing_rub.input_per_1m)} / 1M tokens**, Rerank from **${fmtEnRub(rerankToken[0].pricing_rub.input_per_1m)} / 1M tokens**.`,
    '',
    '### 1.1 Model Counts by Modality',
    '',
    '| Modality | Dataset `type` | Models | Key Notes | Live API Endpoint |',
    '|---|---|---:|---|---|',
    `| Text LLMs | \`text\` | **${byType.text.length}** | ${textUncensored} uncensored 18+, ${zdrCount} ZDR, ${longCtxCount} with ≥1M context | \`POST /v1/chat/completions\`, \`POST /v1/messages\` |`,
    `| Text-to-Speech (TTS) | \`tts\` | **${byType.tts.length}** | ${ttsPer1k.length} per-1K-char + ${ttsPerSpeech.length} per-request speech models | \`POST /v1/audio/speech\` |`,
    `| Video Generation | \`video\` | **${byType.video.length}** | Incl. 3 uncensored models (Seedance, Kling, Wan, MiniMax, MAGI-2, Muse) | \`POST /v1/videos\` + \`GET /v1/videos/{id}\` |`,
    `| Speech-to-Text (STT) | \`stt\` | **${byType.stt.length}** | Per-minute audio transcription (Whisper, Scribe, Nova-3, AssemblyAI, Qwen3-ASR) | \`POST /v1/audio/transcriptions\` |`,
    `| Image Generation | \`image\` | **${byType.image.length}** | Incl. 1 uncensored model (GPT Image 2.6, Nano Banana 3, Seedream 5.5, Grok Imagine 2.0) | \`POST /v1/images/generations\` |`,
    `| Embeddings & Rerank | \`embedding\`, \`rerank\` | **${embedRerankCount}** | ${byType.embedding.length} Embeddings + ${byType.rerank.length} Rerank (Cohere Embed v4 / v3, Rerank v5 / v4) | \`POST /v1/embeddings\`, \`POST /v1/rerank\` |`,
    `| Music Generation | \`music\` | **${byType.music.length}** | Suno v6, Google Lyria 4 & Lyria 3.5 | \`POST /v1/audio/music\` |`,
    `| **Total** | **8 types** | **${records.length}** | **${sortedVendors.length} vendors, single RUB wallet** | **Base URL: \`https://veselo.ai/v1\`** |`,
    '',
    '### 1.2 Top 10 Cheapest Text LLMs (RUB per 1M Tokens)',
    '',
    '| # | Model | ID | Vendor | Context | Input / 1M | Output / 1M | Cached Input / 1M | Capabilities |',
    '|---:|---|---|---|---:|---:|---:|---:|---|',
  ];

  cheapestText.forEach((m, i) => {
    const cached =
      typeof m.pricing_rub.cached_input_per_1m === 'number' ? fmtEnRub(m.pricing_rub.cached_input_per_1m) : '—';
    lines.push(
      `| ${i + 1} | ${mdCell(m.name)} | \`${mdCell(m.id)}\` | ${mdCell(m.vendor)} | ${fmtCtxEn(m.context_length)} | ${fmtEnRub(m.pricing_rub.input_per_1m)} | ${fmtEnRub(m.pricing_rub.output_per_1m)} | ${cached} | ${mdCell(m.capabilities.join(', ') || '—')} |`,
    );
  });

  lines.push(
    '',
    '### 1.3 Flagship & Long-Context Text LLMs (RUB per 1M Tokens)',
    '',
    '| Model | ID | Vendor | Context | Input / 1M | Output / 1M | Cached Input / 1M | Capabilities |',
    '|---|---|---|---:|---:|---:|---:|---|',
  );

  for (const m of flagshipText) {
    const cached =
      typeof m.pricing_rub.cached_input_per_1m === 'number' ? fmtEnRub(m.pricing_rub.cached_input_per_1m) : '—';
    lines.push(
      `| ${mdCell(m.name)} | \`${mdCell(m.id)}\` | ${mdCell(m.vendor)} | ${fmtCtxEn(m.context_length)} | ${fmtEnRub(m.pricing_rub.input_per_1m)} | ${fmtEnRub(m.pricing_rub.output_per_1m)} | ${cached} | ${mdCell(m.capabilities.join(', ') || '—')} |`,
    );
  }

  lines.push(
    '',
    '### 1.4 Multimodal Pricing Ranges in RUB (Video, Image, TTS, STT, Music, RAG)',
    '',
    '| Modality | Unit | Min Price | Median Start | Max Starting / Top Tier | Cheapest Live Model | Flagship / Premium Example |',
    '|---|---|---:|---:|---:|---|---|',
    `| **Video** (${byType.video.length}) | per clip | ${fmtEnRub(Math.min(...videoPrices))} | ${fmtEnRub(median(videoPrices))} | ${fmtEnRub(Math.max(...videoPrices))} start / ${fmtEnRub(Math.max(...videoMaxPrices))} max tier | \`${cheapestVideo[0].id}\` (${fmtEnRub(flatById.get(cheapestVideo[0].id).price_primary_rub)}) | \`bytedance/seedance-2.6\` (${fmtEnRub(flatById.get('bytedance/seedance-2.6').price_primary_rub)}–${fmtEnRub(flatById.get('bytedance/seedance-2.6').price_secondary_rub)}) |`,
    `| **Image** (${byType.image.length}) | per image | ${fmtEnRub(Math.min(...imagePrices))} | ${fmtEnRub(median(imagePrices))} | ${fmtEnRub(Math.max(...imagePrices))} start / ${fmtEnRub(Math.max(...imageMaxPrices))} top quality | \`${cheapestImage[0].id}\` (${fmtEnRub(flatById.get(cheapestImage[0].id).price_primary_rub)}) | \`openai/gpt-image-2.6-flare\` (${fmtEnRub(flatById.get('openai/gpt-image-2.6-flare').price_primary_rub)}–${fmtEnRub(flatById.get('openai/gpt-image-2.6-flare').price_secondary_rub)}), \`google/nano-banana-3\` (${fmtEnRub(flatById.get('google/nano-banana-3').price_primary_rub)}–${fmtEnRub(flatById.get('google/nano-banana-3').price_secondary_rub)}) |`,
    `| **TTS (per char)** (${ttsPer1k.length}) | per 1,000 chars | ${fmtEnRub(ttsPer1k[0].pricing_rub.per_1k_chars)} | ${fmtEnRub(median(ttsPer1k.map((m) => m.pricing_rub.per_1k_chars)))} | ${fmtEnRub(ttsPer1k[ttsPer1k.length - 1].pricing_rub.per_1k_chars)} | \`${ttsPer1k[0].id}\` (${fmtEnRub(ttsPer1k[0].pricing_rub.per_1k_chars)}) | \`elevenlabs/eleven-v4\` (${fmtEnRub(byId.get('elevenlabs/eleven-v4').pricing_rub.per_1k_chars)}), \`elevenlabs/eleven-v3\` (${fmtEnRub(byId.get('elevenlabs/eleven-v3').pricing_rub.per_1k_chars)}) |`,
    `| **TTS (per speech)** (${ttsPerSpeech.length}) | per speech request | ${fmtEnRub(Math.min(...ttsPerSpeech.map((m) => flatById.get(m.id).price_primary_rub)))} | ${fmtEnRub(median(ttsPerSpeech.map((m) => flatById.get(m.id).price_primary_rub)))} | ${fmtEnRub(Math.max(...ttsPerSpeech.map((m) => flatById.get(m.id).price_secondary_rub)))} max length | \`${ttsPerSpeech[0].id}\` (from ${fmtEnRub(flatById.get(ttsPerSpeech[0].id).price_primary_rub)}) | \`google/gemini-3.8-flash-tts\`, \`bytedance/seed-tts-3.0\` |`,
    `| **STT** (${byType.stt.length}) | per minute | ${fmtEnRub(sttSorted[0].pricing_rub.per_minute)} | ${fmtEnRub(median(sttSorted.map((m) => m.pricing_rub.per_minute)))} | ${fmtEnRub(sttSorted[sttSorted.length - 1].pricing_rub.per_minute)} | \`${sttSorted[0].id}\` (${fmtEnRub(sttSorted[0].pricing_rub.per_minute)}) | \`elevenlabs/scribe-v3\` (${fmtEnRub(byId.get('elevenlabs/scribe-v3').pricing_rub.per_minute)}), \`deepgram/nova-3\` (${fmtEnRub(byId.get('deepgram/nova-3').pricing_rub.per_minute)}) |`,
    `| **Music** (${byType.music.length}) | per track / request | ${fmtEnRub(flatById.get(musicSorted[0].id).price_primary_rub)} | ${fmtEnRub(median(musicSorted.map((m) => flatById.get(m.id).price_primary_rub)))} | ${fmtEnRub(flatById.get(musicSorted[musicSorted.length - 1].id).price_primary_rub)} | \`${musicSorted[0].id}\` (${fmtEnRub(flatById.get(musicSorted[0].id).price_primary_rub)}) | \`suno/suno-v6\`, \`google/lyria-4\` (${fmtEnRub(21)}) |`,
    `| **Embeddings** (${byType.embedding.length}) | per 1M tokens | ${fmtEnRub(embedSorted[0].pricing_rub.input_per_1m)} | ${fmtEnRub(median(embedSorted.map((m) => m.pricing_rub.input_per_1m)))} | ${fmtEnRub(embedSorted[embedSorted.length - 1].pricing_rub.input_per_1m)} | \`${embedSorted[0].id}\` (${fmtEnRub(embedSorted[0].pricing_rub.input_per_1m)}) | \`cohere/embed-v4.0\` (${fmtEnRub(byId.get('cohere/embed-v4.0').pricing_rub.input_per_1m)}) |`,
    `| **Rerank (v5 / v4)** (${byType.rerank.length}) | per 1M tok / 1K searches | ${fmtEnRub(rerankToken[0].pricing_rub.input_per_1m)} / 1M tok | — | ${fmtEnRub(rerankSearch[rerankSearch.length - 1].pricing_rub.per_1k_searches)} / 1K searches | \`${rerankToken[0].id}\` (${fmtEnRub(rerankToken[0].pricing_rub.input_per_1m)} / 1M tok) | \`cohere/rerank-v5.0-pro\` (${fmtEnRub(byId.get('cohere/rerank-v5.0-pro').pricing_rub.input_per_1m)} / 1M tok) |`,
    '',
    '### 1.5 Top Vendors by Live Model Count',
    '',
    '| Vendor | Live Models | Modalities Covered |',
    '|---|---:|---|',
  );

  for (const [vendor, count] of sortedVendors.slice(0, 12)) {
    const mods = [...new Set(records.filter((r) => r.vendor === vendor).map((r) => r.type))].sort().join(', ');
    lines.push(`| ${mdCell(vendor)} | ${count} | \`${mods}\` |`);
  }

  lines.push(
    '',
    '---',
    '',
    '## 2. Live API, MCP & Machine-Readable Endpoints',
    '',
    '| Resource | URL | Auth | Purpose |',
    '|---|---|---|---|',
    '| **Live Model Catalog (JSON)** | `https://veselo.ai/v1/models` | None (public) | Source of truth for all live models, capabilities & RUB pricing |',
    '| **OpenAI-Compatible Gateway** | `https://veselo.ai/v1` | `Bearer sk-vsl-...` | Chat, images, video, TTS, music, STT, embeddings, rerank |',
    '| **Anthropic Messages API** | `https://veselo.ai/v1/messages` | `x-api-key` / `Bearer` | Drop-in endpoint for Claude Code & Anthropic SDKs |',
    '| **Remote MCP Server** | `https://veselo.ai/mcp` | OAuth 2.1 or `Bearer` | Streamable HTTP JSON-RPC 2.0 (13 multimodal tools) |',
    '| **MCP Server Card** | `https://veselo.ai/mcp/server-card` | None (public) | Machine-readable MCP discovery metadata (`ai.veselo/mcp`) |',
    '| **OpenAPI 3.1 Spec** | `https://veselo.ai/v1/openapi.json` | None (public) | Complete REST API contract |',
    '| **LLM Context Index** | `https://veselo.ai/llms.txt` | None (public) | Concise AI-agent entry point |',
    '',
    '---',
    '',
    '## 3. Reproducible Verification Commands (`curl`, Python, Node.js)',
    '',
    'Anyone (researchers, developers, or AI agents) can independently reproduce and verify every number in this benchmark against the live public endpoint without an API key.',
    '',
    '### 3.1 Verify live model count & cheapest LLMs with `curl` + Python',
    '',
    '```bash',
    "curl -sS https://veselo.ai/v1/models | python3 -c '",
    'import collections, json, sys',
    'data = json.load(sys.stdin)["data"]',
    'kind = lambda m: ("music" if m.get("audio", {}).get("kind") == "music" else "tts") if m["type"] == "audio" else ("stt" if m["type"] == "transcription" else m["type"])',
    'print("Total models:", len(data))',
    'print("By modality:", dict(collections.Counter(kind(m) for m in data)))',
    'text = sorted([m for m in data if m["type"] == "text"], key=lambda m: m["pricing_rub"]["input_per_1m"])',
    'print("Top 5 cheapest LLMs (RUB / 1M input -> output):")',
    'for m in text[:5]:',
    '    p = m["pricing_rub"]',
    '    print("  %-40s %6.2f / %6.2f RUB" % (m["id"], p["input_per_1m"], p["output_per_1m"]))',
    "'",
    '```',
    '',
    '### 3.2 Analyze `models-catalog.csv` in Python (Pandas)',
    '',
    '```python',
    'import pandas as pd',
    '',
    'URL = "https://raw.githubusercontent.com/KOLAYDER69/veselo-ai/main/datasets/models-catalog.csv"',
    'df = pd.read_csv(URL)',
    '',
    'print(f"Rows: {len(df)}, Vendors: {df[\'vendor\'].nunique()}")',
    'print(df.groupby("type")["price_primary_rub"].agg(["count", "min", "median", "max"]))',
    '',
    '# Filter 1M+ context LLMs under 50 RUB / 1M input tokens',
    'budget_1m = df[(df["type"] == "text") & (df["context_length"] >= 1_000_000) & (df["price_primary_rub"] <= 50)]',
    'print(budget_1m[["id", "vendor", "context_length", "price_primary_rub", "price_secondary_rub"]].head(10))',
    '```',
    '',
    '### 3.3 Regenerate the entire dataset locally (Node.js ≥ 18)',
    '',
    '```bash',
    'git clone https://github.com/KOLAYDER69/veselo-ai.git',
    'cd veselo-ai',
    'node scripts/generate-benchmark-dataset.mjs',
    '```',
    '',
    '---',
    '',
    '## 4. Краткая сводка и воспроизводимый бенчмарк на русском (RU)',
    '',
    `На **${isoDate}** публичный каталог [\`https://veselo.ai/v1/models\`](https://veselo.ai/v1/models) включает **${records.length} живых мультимодальных моделей** от **${sortedVendors.length} вендоров** с тарификацией в рублях без VPN и зарубежных карт:`,
    '',
    '| Модальность | Моделей | Диапазон цен в ₽ | Примеры моделей |',
    '|---|---:|---|---|',
    `| Текстовые модели (LLM) | **${byType.text.length}** | от ${fmtRuRub(Math.min(...textInputs))} до ${fmtRuRub(Math.max(...textInputs))} за 1${NB}млн вх. токенов (медиана ${fmtRuRub(median(textInputs))}) | \`deepseek/deepseek-v4.1-flash\`, \`z-ai/glm-5.4\`, \`moonshotai/kimi-k3\`, \`qwen/qwen3.8-max\`, \`x-ai/grok-4.7\` |`,
    `| Озвучка текста (TTS) | **${byType.tts.length}** | от ${fmtRuRub(ttsPer1k[0].pricing_rub.per_1k_chars)} до ${fmtRuRub(ttsPer1k[ttsPer1k.length - 1].pricing_rub.per_1k_chars)} за 1${NB}000 знаков; от ${fmtRuRub(10)} за озвучку | \`amazon/polly-standard\`, \`elevenlabs/eleven-v4\`, \`fishaudio/s3-pro\`, \`cartesia/sonic-3.6\` |`,
    `| Генерация видео | **${byType.video.length}** | от ${fmtRuInt(Math.min(...videoPrices))}${NB}₽ до ${fmtRuInt(Math.max(...videoPrices))}${NB}₽ за старт ролика (до ${fmtRuInt(Math.max(...videoMaxPrices))}${NB}₽ в макс. длительности) | \`alibaba/happywan\`, \`bytedance/seedance-2.6\`, \`kwaivgi/kling-4.0\`, \`alibaba/wan-3.0\` |`,
    `| Распознавание речи (STT) | **${byType.stt.length}** | от ${fmtRuRub(sttSorted[0].pricing_rub.per_minute)} до ${fmtRuRub(sttSorted[sttSorted.length - 1].pricing_rub.per_minute)} за минуту | \`qwen/qwen3-asr-1.7b\`, \`elevenlabs/scribe-v3\`, \`deepgram/nova-3\`, \`assemblyai/universal-3.5-pro\` |`,
    `| Генерация изображений | **${byType.image.length}** | от ${fmtRuRub(Math.min(...imagePrices))} до ${fmtRuRub(Math.max(...imageMaxPrices))} за картинку | \`openai/gpt-image-2.6-sunburst\`, \`google/nano-banana-3\`, \`bytedance/seedream-5.5\` |`,
    `| Эмбеддинги и Rerank | **${embedRerankCount}** | эмбеддинги от ${fmtRuRub(embedSorted[0].pricing_rub.input_per_1m)} за 1${NB}млн токенов; rerank от ${fmtRuRub(rerankToken[0].pricing_rub.input_per_1m)} за 1${NB}млн токенов | \`cohere/embed-v4.0\`, \`cohere/rerank-v5.0-fast\`, \`cohere/rerank-v5.0-pro\` |`,
    `| Генерация музыки | **${byType.music.length}** | ${fmtRuRub(21)} за трек / запрос | \`suno/suno-v6\`, \`google/lyria-4\`, \`google/lyria-3.5\` |`,
    '',
    `- **Контекст 1M+ токенов:** поддерживают **${longCtxCount} из ${textModels.length} текстовых моделей** (максимум — **10M токенов** у \`meta-llama/llama-4-scout-17b-16e-instruct\`).`,
    `- **Приватность и ZDR:** **${zdrCount} моделей** поддерживают маршрутизацию Zero Data Retention (ZDR) без хранения промптов на стороне инференса.`,
    `- **Модели без цензуры (18+):** **${textUncensored} текстовых** и **${mediaUncensored} медиамодели** (1 фото + 3 видео).`,
    '- **Важно о вендорах:** проприетарные текстовые модели OpenAI (GPT), Anthropic (Claude) и Google (Gemini) не продаются в API из-за ограничений правообладателей для РФ; при этом медиамодели OpenAI/Google (GPT Image, Nano Banana, TTS, STT, Lyria) доступны, а эндпоинт `/v1/messages` и MCP-сервер `https://veselo.ai/mcp` совместимы с Claude Code, Claude, ChatGPT и Cursor.',
    '',
    '---',
    '',
    '## 5. How to Cite This Dataset',
    '',
    '**Plain text / Markdown:**',
    '',
    `> Veselo AI (${isoDate.slice(0, 4)}). *Veselo AI Open Multimodal Pricing & Catalog Dataset (${records.length} live models in RUB)*. Retrieved ${isoDate} from https://veselo.ai/v1/models and https://github.com/KOLAYDER69/veselo-ai/tree/main/datasets (DOI: 10.5281/zenodo.25524680).`,
    '',
    '**BibTeX:**',
    '',
    '```bibtex',
    '@dataset{veselo_ai_models_catalog,',
    '  author       = {{Veselo AI}},',
    `  title        = {{Veselo AI Open Multimodal Pricing \\& Catalog Dataset (${records.length} Models in RUB)}},`,
    `  year         = {${isoDate.slice(0, 4)}},`,
    '  publisher    = {Veselo AI / GitHub / Zenodo},',
    '  doi          = {10.5281/zenodo.25524680},',
    '  url          = {https://veselo.ai/v1/models},',
    '  note         = {Reproducible CSV/JSON dataset: https://github.com/KOLAYDER69/veselo-ai/tree/main/datasets}',
    '}',
    '```',
    '',
    '---',
    '',
    '← [Repository Home](../README.md) · [Full RU Pricing Catalog](../wiki/03-models-and-pricing.md) · [Raw CSV](models-catalog.csv) · [Raw JSON](models-catalog.json)',
    '',
  );

  return lines.join('\n');
}

async function main() {
  const rawModels = await loadRawModels();
  if (!Array.isArray(rawModels) || rawModels.length === 0) {
    throw new Error('Empty models list received from API');
  }

  const isoDate = new Date().toISOString().slice(0, 10);

  const enriched = rawModels.map((m) => {
    const type = normalizeType(m);
    const isZdr = Boolean(Array.isArray(m.providers) && m.providers.some((p) => p.zdr));
    const pricing_rub = sanitizePricing(m.pricing_rub);
    const capabilities = extractCapabilities(m, type, isZdr);
    const flatPrice = extractFlatPrice(type, pricing_rub);

    if (flatPrice.price_primary_rub === null) {
      throw new Error(`Missing normalized primary RUB price for model ${m.id} (type=${type})`);
    }

    const record = {
      id: String(m.id),
      type,
      name: String(m.name || m.id),
      vendor: vendorName(m.id),
      context_length: typeof m.context_length === 'number' ? m.context_length : null,
      pricing_rub,
      capabilities,
      zdr: isZdr,
      updated_at: isoDate,
    };

    const flatRow = {
      id: record.id,
      type: record.type,
      name: record.name,
      vendor: record.vendor,
      context_length: record.context_length ?? '',
      max_output_tokens: typeof m.max_output_tokens === 'number' ? m.max_output_tokens : '',
      price_unit: flatPrice.price_unit,
      price_primary_rub: flatPrice.price_primary_rub,
      price_secondary_rub: flatPrice.price_secondary_rub ?? '',
      cached_input_per_1m_rub: flatPrice.cached_input_per_1m_rub ?? '',
      capabilities: record.capabilities.join(';'),
      uncensored: record.capabilities.includes('uncensored'),
      zdr: record.zdr,
      url: modelUrl(record.id),
      updated_at: isoDate,
    };

    return { record, flatRow };
  });

  enriched.sort((a, b) => {
    const ti = TYPE_ORDER.indexOf(a.record.type);
    const tj = TYPE_ORDER.indexOf(b.record.type);
    if (ti !== tj) return (ti === -1 ? 99 : ti) - (tj === -1 ? 99 : tj);
    if (a.flatRow.price_primary_rub !== b.flatRow.price_primary_rub) {
      return a.flatRow.price_primary_rub - b.flatRow.price_primary_rub;
    }
    return a.record.id.localeCompare(b.record.id);
  });

  const records = enriched.map((e) => e.record);
  const flatRows = enriched.map((e) => e.flatRow);

  const csvColumns = [
    'id',
    'type',
    'name',
    'vendor',
    'context_length',
    'max_output_tokens',
    'price_unit',
    'price_primary_rub',
    'price_secondary_rub',
    'cached_input_per_1m_rub',
    'capabilities',
    'uncensored',
    'zdr',
    'url',
    'updated_at',
  ];

  const csvLines = [
    csvColumns.join(','),
    ...flatRows.map((row) => csvColumns.map((col) => csvEscape(row[col])).join(',')),
  ];

  const summaryMd = buildSummaryMarkdown(records, flatRows, isoDate);

  const outDir = path.join(ROOT, 'datasets');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'models-catalog.json'), `${JSON.stringify(records, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(outDir, 'models-catalog.csv'), `${csvLines.join('\n')}\n`, 'utf8');
  fs.writeFileSync(path.join(outDir, 'benchmark-summary.md'), summaryMd, 'utf8');

  const counts = {};
  for (const r of records) counts[r.type] = (counts[r.type] || 0) + 1;
  console.log(`Generated datasets (${isoDate}): ${records.length} models`, counts);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
