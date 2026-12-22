#!/usr/bin/env node
/**
 * Синхронизация публичного каталога моделей из https://veselo.ai/v1/models
 * Обновляет:
 *   - catalog/models.summary.json
 *   - wiki/03-models-and-pricing.md
 *
 * Запуск:
 *   node scripts/sync-catalog.mjs
 *   node scripts/sync-catalog.mjs --input /path/to/models.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const API_URL = 'https://veselo.ai/v1/models';
const NB = '\u00A0';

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

const rub2 = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const intRu = new Intl.NumberFormat('ru-RU');

function fmtRub(n) {
  return `${rub2.format(n).replace(/\s/g, NB)}${NB}₽`;
}

function fmtInt(n) {
  return intRu.format(n).replace(/\s/g, NB);
}

function fmtCtx(n) {
  if (!n || typeof n !== 'number') return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1).replace('.', ',')}M`;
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

function priceText(m) {
  const p = m.pricing_rub || {};
  if (p.input_per_1m !== undefined && p.output_per_1m !== undefined) {
    let s = `${fmtRub(p.input_per_1m)} / ${fmtRub(p.output_per_1m)} за 1 млн токенов`;
    if (p.cached_input_per_1m !== undefined) s += ` (кэш ${fmtRub(p.cached_input_per_1m)})`;
    return s;
  }
  if (p.per_1k_chars !== undefined) {
    const unit = m.audio?.price_note ? '1 000 букв кириллицы' : '1 000 знаков';
    return `${fmtRub(p.per_1k_chars)} за ${unit}`;
  }
  if (p.per_minute !== undefined) return `${fmtRub(p.per_minute)} за минуту`;
  if (p.input_per_1m !== undefined) return `${fmtRub(p.input_per_1m)} за 1 млн токенов`;
  if (p.per_1k_searches !== undefined) return `${fmtRub(p.per_1k_searches)} за 1 000 поисков`;
  if (p.per_request !== undefined) return `${fmtRub(p.per_request)} за запрос`;
  if (p.per_image_quality) {
    const vals = Object.values(p.per_image_quality).filter((x) => typeof x === 'number');
    if (vals.length) {
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      return min === max ? `${fmtRub(min)} за картинку` : `от ${fmtRub(min)} до ${fmtRub(max)} за картинку`;
    }
  }
  if (p.per_image !== undefined) return `от ${fmtRub(p.per_image)} за картинку`;
  if (p.per_track !== undefined) return `${fmtRub(p.per_track)} за трек`;
  const speech = Object.values(p.per_speech_seconds || p.per_speech || {}).filter((x) => typeof x === 'number');
  if (speech.length) return `от ${fmtRub(Math.min(...speech))} за озвучку`;
  const video = Object.values(p.per_video || {})
    .flatMap((row) => Object.values(row || {}))
    .filter((x) => typeof x === 'number');
  if (video.length) return `от ${fmtInt(Math.min(...video))}${NB}₽ за ролик`;
  return 'см. `/v1/models`';
}

function modelUrl(id) {
  if (id.includes(':') || !/^[a-z0-9][\w.-]*\/[\w.-]+$/i.test(id)) return null;
  return `https://veselo.ai/models/${id}`;
}

function mdCell(text) {
  return String(text ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function featuresOf(m) {
  const tags = [];
  if (m.uncensored) tags.push('без цензуры 18+');
  const params = new Set(m.supported_parameters || []);
  const inputs = new Set(m.input_modalities || []);
  if (inputs.has('image')) tags.push('vision');
  if (params.has('tools')) tags.push('tools');
  if (params.has('reasoning_effort') || params.has('reasoning')) tags.push('reasoning');
  if (params.has('response_format')) tags.push('JSON');
  if (m.pricing_rub?.cached_input_per_1m !== undefined) tags.push('кэш');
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

function sortPrice(m) {
  const p = m.pricing_rub || {};
  if (typeof p.input_per_1m === 'number') return p.input_per_1m;
  if (typeof p.per_1k_chars === 'number') return p.per_1k_chars;
  if (typeof p.per_minute === 'number') return p.per_minute;
  if (typeof p.per_image === 'number') return p.per_image;
  if (p.per_image_quality) return Math.min(...Object.values(p.per_image_quality));
  if (p.per_video) return Math.min(...Object.values(p.per_video).flatMap((r) => Object.values(r)));
  if (typeof p.per_track === 'number') return p.per_track;
  if (p.per_speech) return Math.min(...Object.values(p.per_speech));
  if (typeof p.per_1k_searches === 'number') return p.per_1k_searches;
  return 999_999;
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
    groups[k].sort((a, b) => sortPrice(a) - sortPrice(b) || a.id.localeCompare(b.id));
  }

  const uncensoredCount = models.filter((m) => m.uncensored).length;
  const zdrCount = models.filter((m) => Array.isArray(m.providers) && m.providers.some((p) => p.zdr)).length;
  const vendorsCount = new Set(models.map((m) => m.id.split('/')[0])).size;

  const lines = [
    '# Каталог моделей и цены API в рублях',
    '',
    `> Снимок публичного каталога [\`GET https://veselo.ai/v1/models\`](https://veselo.ai/v1/models) на **${isoDate}**.`,
    '> Актуальные цены в реальном времени всегда доступны на [veselo.ai/models](https://veselo.ai/models) и через API без авторизации.',
    '> **Открытый датасет и бенчмарк (EN + RU):** [`datasets/models-catalog.csv`](../datasets/models-catalog.csv) · [`datasets/models-catalog.json`](../datasets/models-catalog.json) · [`datasets/benchmark-summary.md`](../datasets/benchmark-summary.md)',
    '',
    '## Сводка по каталогу',
    '',
    '| Категория | Моделей | Эндпоинт API | Хаб на сайте |',
    '|---|---:|---|---|',
    `| Текстовые модели (LLM) | ${groups.text.length} (вкл. ${uncensoredCount} без цензуры, ${zdrCount} с ZDR) | \`POST /v1/chat/completions\`, \`POST /v1/messages\` | [veselo.ai/models/llm-api](https://veselo.ai/models/llm-api) |`,
    `| Генерация изображений | ${groups.image.length} | \`POST /v1/images/generations\` | [veselo.ai/models/generaciya-izobrazhenij-api](https://veselo.ai/models/generaciya-izobrazhenij-api) |`,
    `| Генерация видео | ${groups.video.length} | \`POST /v1/videos\` + \`GET /v1/videos/{id}\` | [veselo.ai/models/generaciya-video-api](https://veselo.ai/models/generaciya-video-api) |`,
    `| Озвучка текста (TTS) | ${groups.tts.length} | \`POST /v1/audio/speech\` | [veselo.ai/models/ozvuchka-teksta-api](https://veselo.ai/models/ozvuchka-teksta-api) |`,
    `| Генерация музыки | ${groups.music.length} | \`POST /v1/audio/music\` | [veselo.ai/studio/music](https://veselo.ai/studio/music) |`,
    `| Распознавание речи (STT) | ${groups.transcription.length} | \`POST /v1/audio/transcriptions\` | [veselo.ai/models/raspoznavanie-rechi-api](https://veselo.ai/models/raspoznavanie-rechi-api) |`,
    `| Эмбеддинги | ${groups.embedding.length} | \`POST /v1/embeddings\` | [veselo.ai/models/embeddings-api](https://veselo.ai/models/embeddings-api) |`,
    `| Переранжирование (Rerank) | ${groups.rerank.length} | \`POST /v1/rerank\` | [veselo.ai/models/embeddings-api](https://veselo.ai/models/embeddings-api) |`,
    `| **Всего** | **${models.length}** (${vendorsCount} вендоров) | **Базовый адрес: \`https://veselo.ai/v1\`** | **[veselo.ai/models](https://veselo.ai/models)** |`,
    '',
    '### Важно о доступности вендоров',
    '',
    '- В API доступны текстовые модели **DeepSeek, Qwen (Alibaba), Z.ai (GLM), Moonshot AI (Kimi), xAI (Grok), Mistral AI, MiniMax, Amazon (Ergo), Meta Llama, Cohere, Tencent Hunyuan, ByteDance** и другие.',
    '- Проприетарные текстовые модели **OpenAI (GPT), Anthropic (Claude) и Google (Gemini)** не продаются через API из-за ограничений их правообладателей для РФ; при этом доступны **медиамодели OpenAI и Google** (GPT Image, Nano Banana, Whisper, GPT Transcribe, OpenAI TTS, Gemini TTS, Lyria 4/3.5), а также протокол **Anthropic `/v1/messages`** и **MCP-сервер** для подключения к Claude, ChatGPT и Claude Code.',
    '',
  ];

  const section = (title, items, cols) => {
    lines.push(`## ${title} (${items.length})`, '');
    if (cols === 'text') {
      lines.push('| Модель | ID | Вендор | Контекст | Цена в ₽ (вход / выход) | Возможности |');
      lines.push('|---|---|---|---:|---|---|');
      for (const m of items) {
        const u = modelUrl(m.id);
        const nameCell = u ? `[${mdCell(m.name)}](${u})` : mdCell(m.name);
        lines.push(`| ${nameCell} | \`${mdCell(m.id)}\` | ${mdCell(vendorName(m.id))} | ${fmtCtx(m.context_length)} | ${mdCell(priceText(m))} | ${mdCell(featuresOf(m))} |`);
      }
    } else {
      lines.push('| Модель | ID | Вендор | Цена в ₽ |');
      lines.push('|---|---|---|---|');
      for (const m of items) {
        const u = modelUrl(m.id);
        const nameCell = u ? `[${mdCell(m.name)}](${u})` : mdCell(m.name);
        lines.push(`| ${nameCell} | \`${mdCell(m.id)}\` | ${mdCell(vendorName(m.id))} | ${mdCell(priceText(m))} |`);
      }
    }
    lines.push('');
  };

  section('Текстовые модели (LLM)', groups.text, 'text');
  section('Генерация изображений', groups.image, 'media');
  section('Генерация видео', groups.video, 'media');
  section('Озвучка текста (TTS)', groups.tts, 'media');
  section('Генерация музыки', groups.music, 'media');
  section('Распознавание речи (STT)', groups.transcription, 'media');
  section('Эмбеддинги (Embeddings)', groups.embedding, 'media');
  section('Переранжирование (Rerank)', groups.rerank, 'media');

  lines.push(
    '## Как считать бюджет заранее',
    '',
    '- Интерактивный калькулятор бюджета в рублях (с учётом кэширования промптов 0–90%): [veselo.ai/instrumenty/stoimost-api-neyrosetey](https://veselo.ai/instrumenty/stoimost-api-neyrosetey).',
    '- Сравнение 2–4 моделей по живым ценам и параметрам: [veselo.ai/instrumenty/sravnit-neyroseti](https://veselo.ai/instrumenty/sravnit-neyroseti).',
    '- Подсчёт токенов текста для GPT, Claude, DeepSeek и Llama: [veselo.ai/instrumenty/kalkulyator-tokenov](https://veselo.ai/instrumenty/kalkulyator-tokenov).',
    '- Все цены округляются вверх до копейки; точная стоимость приходит в каждом ответе в `usage.cost_rub` и в заголовке `x-veselo-cost-rub`.',
    '',
    '---',
    '',
    '← [Назад: API-шлюз](02-api-gateway.md) · [Далее: Модели без цензуры →](04-uncensored-models.md)',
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
      name: m.name,
      vendor: vendorName(m.id),
      kind: modelKind(m),
      context_length: m.context_length ?? null,
      max_output_tokens: m.max_output_tokens ?? null,
      uncensored: Boolean(m.uncensored),
      zdr: Boolean(Array.isArray(m.providers) && m.providers.some((p) => p.zdr)),
      pricing_rub: m.pricing_rub ?? {},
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
