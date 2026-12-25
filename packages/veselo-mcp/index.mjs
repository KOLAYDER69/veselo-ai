#!/usr/bin/env node
/**
 * Veselo AI Stdio MCP Server (zero dependencies, Node.js >= 18).
 *
 * - Starts cleanly without VESELO_API_KEY so registries (Glama, MCP Inspector)
 *   and clients can run initialize, tools/list, resources/list, and keyless
 *   catalog tools (list_models, get_model, list_voices) immediately.
 * - For authenticated generation/account tools, set VESELO_API_KEY="sk-vsl-..."
 *   (or connect directly to the remote OAuth 2.1 endpoint at https://veselo.ai/mcp).
 */
import readline from 'node:readline';

const SERVER_NAME = 'veselo-ai';
const SERVER_VERSION = '1.2.0';
const SUPPORTED_PROTOCOL_VERSIONS = [
  '2025-11-25',
  '2025-06-18',
  '2025-03-26',
  '2024-11-05',
];

const API_BASE = (process.env.VESELO_API_BASE || 'https://veselo.ai/v1').replace(/\/+$/, '');
const REMOTE_MCP_URL = (process.env.VESELO_MCP_URL || 'https://veselo.ai/mcp').replace(/\/+$/, '');
const SITE_BASE = 'https://veselo.ai';

const SERVER_INSTRUCTIONS =
  'Veselo AI MCP Server provides unified access to 210+ live AI models across text LLMs, image generation, video generation, text-to-speech, music composition, speech-to-text, and document reranking. ' +
  'Discovery tools (list_models, get_model, list_voices) work without an API key. ' +
  'Generation and account tools require VESELO_API_KEY (create one at https://veselo.ai/developer) or a keyless OAuth 2.1 connection to https://veselo.ai/mcp.';

const TOOLS = [
  {
    name: 'list_models',
    title: 'List Active AI Models',
    description:
      'List active models available on Veselo AI with optional filtering by modality type, search query, or uncensored flag. Works without an API key.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        type: {
          type: 'string',
          enum: ['text', 'image', 'video', 'audio', 'transcription', 'embedding', 'rerank'],
          description: 'Filter models by modality type.',
        },
        query: {
          type: 'string',
          description: 'Case-insensitive substring search against model ID, name, or vendor.',
        },
        uncensored: {
          type: 'boolean',
          description: 'When true, return only abliterated/uncensored models.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 250,
          default: 50,
          description: 'Maximum number of models to return (default 50).',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'get_model',
    title: 'Get Model Details',
    description:
      'Retrieve full parameters, context window, modalities, supported features, and pricing for a single Veselo AI model ID. Works without an API key.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model'],
      properties: {
        model: {
          type: 'string',
          description: 'Exact model ID (e.g. "deepseek/deepseek-v4.1-flash" or "z-ai/glm-5.4").',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'list_voices',
    title: 'List TTS Voices',
    description:
      'Browse available text-to-speech voices on Veselo AI, optionally filtered by TTS model, language, or gender. Works without an API key.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        model: {
          type: 'string',
          description: 'Filter voices by TTS model ID.',
        },
        language: {
          type: 'string',
          description: 'Optional ISO 639-1 language code filter (e.g. "en", "ru").',
        },
        gender: {
          type: 'string',
          enum: ['female', 'male', 'neutral'],
          description: 'Filter voices by gender.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 200,
          default: 50,
          description: 'Maximum number of voices to return (default 50).',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'chat',
    title: 'Run Text LLM Completion',
    description:
      'Run a chat completion on any active Veselo AI text LLM (DeepSeek, Qwen, GLM, Kimi, Grok, Mistral, MiniMax, Llama, and more). Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model', 'messages'],
      properties: {
        model: {
          type: 'string',
          description: 'Text LLM model ID from list_models (e.g. "deepseek/deepseek-v4.1-flash").',
        },
        messages: {
          type: 'array',
          minItems: 1,
          description: 'Ordered chat messages in OpenAI role/content format.',
          items: {
            type: 'object',
            required: ['role', 'content'],
            properties: {
              role: { type: 'string', enum: ['system', 'user', 'assistant'] },
              content: { type: 'string' },
            },
          },
        },
        temperature: {
          type: 'number',
          minimum: 0,
          maximum: 2,
          description: 'Sampling temperature.',
        },
        max_tokens: {
          type: 'integer',
          minimum: 1,
          description: 'Maximum tokens to generate.',
        },
      },
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
  },
  {
    name: 'generate_image',
    title: 'Generate Image',
    description:
      'Generate one or more images from a text prompt using models such as GPT Image, Nano Banana, Seedream, or Qwen Image. Supports request_id idempotency. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model', 'prompt'],
      properties: {
        model: {
          type: 'string',
          description: 'Image model ID from list_models(type="image").',
        },
        prompt: {
          type: 'string',
          description: 'Text description of the image to generate.',
        },
        aspect_ratio: {
          type: 'string',
          description: 'Optional aspect ratio (e.g. "1:1", "16:9", "9:16").',
        },
        request_id: {
          type: 'string',
          description: 'Optional idempotency key to prevent duplicate billing on retries.',
        },
      },
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'generate_video',
    title: 'Start Video Generation Job',
    description:
      'Start an asynchronous AI video generation job (Seedance, Kling, Wan, Muse Video, MAGI-2, MiniMax). Poll completion with get_video. Supports request_id idempotency. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model', 'prompt'],
      properties: {
        model: {
          type: 'string',
          description: 'Video model ID from list_models(type="video").',
        },
        prompt: {
          type: 'string',
          description: 'Text prompt describing the video scene and motion.',
        },
        image_url: {
          type: 'string',
          description: 'Optional public HTTPS source image URL for image-to-video models.',
        },
        duration: {
          type: 'integer',
          minimum: 1,
          description: 'Optional target video duration in seconds.',
        },
        aspect_ratio: {
          type: 'string',
          description: 'Optional aspect ratio (e.g. "16:9", "9:16", "1:1").',
        },
        request_id: {
          type: 'string',
          description: 'Optional idempotency key to prevent duplicate billing on retries.',
        },
      },
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'get_video',
    title: 'Get Video Job Status',
    description:
      'Poll the status of an asynchronous video generation job and retrieve its download URL once completed. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['id'],
      properties: {
        id: {
          type: 'string',
          description: 'Video job ID returned by generate_video.',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'generate_speech',
    title: 'Synthesize Speech (TTS)',
    description:
      'Convert text to natural speech using ElevenLabs, Fish Audio, Cartesia, MiniMax Speech, Gemini TTS, Seed TTS, OpenAI TTS, or Polly. Supports request_id idempotency. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model', 'input'],
      properties: {
        model: {
          type: 'string',
          description: 'TTS model ID from list_models(type="audio").',
        },
        input: {
          type: 'string',
          description: 'Text to synthesize into speech.',
        },
        voice: {
          type: 'string',
          description: 'Voice ID from list_voices.',
        },
        request_id: {
          type: 'string',
          description: 'Optional idempotency key to prevent duplicate billing on retries.',
        },
      },
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'generate_music',
    title: 'Compose Music Track',
    description:
      'Generate an AI music track from a text prompt using Suno or Lyria models. Supports request_id idempotency. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model', 'prompt'],
      properties: {
        model: {
          type: 'string',
          description: 'Music model ID from list_models(type="audio").',
        },
        prompt: {
          type: 'string',
          description: 'Description of genre, mood, instruments, or lyrics.',
        },
        instrumental: {
          type: 'boolean',
          description: 'When true, generate an instrumental track without vocals.',
        },
        request_id: {
          type: 'string',
          description: 'Optional idempotency key to prevent duplicate billing on retries.',
        },
      },
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'transcribe_audio',
    title: 'Transcribe Audio (STT)',
    description:
      'Transcribe a public HTTPS audio or video URL using ElevenLabs Scribe, Deepgram Nova-3, AssemblyAI, Whisper, Cartesia Ink, or Soniox. Supports request_id idempotency. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model', 'audio_url'],
      properties: {
        model: {
          type: 'string',
          description: 'Speech-to-text model ID from list_models(type="transcription").',
        },
        audio_url: {
          type: 'string',
          description: 'Public HTTPS URL of the audio or video file to transcribe.',
        },
        language: {
          type: 'string',
          description: 'Optional ISO 639-1 language hint.',
        },
        request_id: {
          type: 'string',
          description: 'Optional idempotency key to prevent duplicate billing on retries.',
        },
      },
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'rerank_documents',
    title: 'Rerank Documents',
    description:
      'Rerank up to 100 candidate documents against a search query using Cohere Rerank models for RAG pipelines. Supports request_id idempotency. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['model', 'query', 'documents'],
      properties: {
        model: {
          type: 'string',
          description: 'Rerank model ID from list_models(type="rerank").',
        },
        query: {
          type: 'string',
          description: 'Search query to rank documents against.',
        },
        documents: {
          type: 'array',
          minItems: 1,
          maxItems: 100,
          items: { type: 'string' },
          description: 'Candidate document strings to rank.',
        },
        top_n: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          description: 'Optional number of top-ranked documents to return.',
        },
        request_id: {
          type: 'string',
          description: 'Optional idempotency key to prevent duplicate billing on retries.',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'get_balance',
    title: 'Get Wallet Balance',
    description:
      'Check the current available pay-as-you-go wallet balance for the authenticated Veselo AI account or team. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {},
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'get_usage',
    title: 'Get Recent API Usage',
    description:
      'Inspect recent API and MCP token/media spend and request logs for the authenticated Veselo AI account. Requires VESELO_API_KEY.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        days: {
          type: 'integer',
          minimum: 1,
          maximum: 90,
          default: 7,
          description: 'Number of recent days to summarize (default 7).',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
];

const RESOURCES = [
  {
    uri: 'veselo://catalog/models',
    name: 'Veselo AI Live Model Catalog',
    description: 'Live JSON catalog of all active Veselo AI models from https://veselo.ai/v1/models.',
    mimeType: 'application/json',
  },
  {
    uri: 'veselo://docs/llms-txt',
    name: 'Veselo AI llms.txt Documentation',
    description: 'Concise machine-readable API & MCP documentation from https://veselo.ai/en/llms.txt.',
    mimeType: 'text/plain',
  },
];

function send(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function sendResult(id, result) {
  send({ jsonrpc: '2.0', id, result });
}

function sendError(id, code, message, data) {
  const error = data === undefined ? { code, message } : { code, message, data };
  send({ jsonrpc: '2.0', id, error });
}

function toolText(text, isError = false) {
  return {
    content: [{ type: 'text', text }],
    ...(isError ? { isError: true } : {}),
  };
}

async function fetchJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = null;
  }
  if (!res.ok) {
    const detail = parsed?.error?.message || text.slice(0, 300) || `HTTP ${res.status}`;
    throw new Error(`HTTP ${res.status}: ${detail}`);
  }
  if (parsed === null) {
    throw new Error(`Unexpected non-JSON response from ${url}`);
  }
  return parsed;
}

async function callRemoteMcpTool(name, args, apiKey) {
  const res = await fetch(REMOTE_MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name, arguments: args || {} },
    }),
  });

  const contentType = res.headers.get('content-type') || '';
  const bodyText = await res.text();
  if (!res.ok) {
    throw new Error(`Remote MCP HTTP ${res.status}: ${bodyText.slice(0, 300)}`);
  }

  let payload = null;
  if (contentType.includes('text/event-stream')) {
    const dataLines = bodyText
      .split(/\r?\n/)
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).trim())
      .filter(Boolean);
    for (let i = dataLines.length - 1; i >= 0; i -= 1) {
      try {
        payload = JSON.parse(dataLines[i]);
        break;
      } catch {
        // Keep scanning previous SSE frames.
      }
    }
  } else {
    payload = JSON.parse(bodyText);
  }

  if (!payload) {
    throw new Error('Empty response from remote Veselo MCP server.');
  }
  if (payload.error) {
    return toolText(payload.error.message || JSON.stringify(payload.error), true);
  }
  return payload.result || toolText(JSON.stringify(payload, null, 2));
}

async function handleToolCall(name, args = {}) {
  if (name === 'list_models') {
    const json = await fetchJson(`${API_BASE}/models`);
    let list = Array.isArray(json.data) ? json.data : [];
    if (args.type) {
      list = list.filter((m) => m.type === args.type);
    }
    if (args.uncensored === true) {
      list = list.filter((m) => Boolean(m.uncensored));
    }
    if (args.query) {
      const q = String(args.query).toLowerCase();
      list = list.filter(
        (m) =>
          String(m.id || '').toLowerCase().includes(q) ||
          String(m.name || '').toLowerCase().includes(q) ||
          String(m.owned_by || '').toLowerCase().includes(q),
      );
    }
    const limit = Math.min(Math.max(Number(args.limit) || 50, 1), 250);
    const items = list.slice(0, limit).map((m) => ({
      id: m.id,
      name: m.name,
      owned_by: m.owned_by,
      type: m.type,
      context_length: m.context_length ?? null,
      max_output_tokens: m.max_output_tokens ?? null,
      input_modalities: m.input_modalities ?? [],
      output_modalities: m.output_modalities ?? [],
      uncensored: Boolean(m.uncensored),
    }));
    return toolText(JSON.stringify({ total_matched: list.length, returned: items.length, models: items }, null, 2));
  }

  if (name === 'get_model') {
    if (!args.model || typeof args.model !== 'string') {
      return toolText('Missing required parameter: model', true);
    }
    const json = await fetchJson(`${API_BASE}/models`);
    const list = Array.isArray(json.data) ? json.data : [];
    const found = list.find((m) => m.id === args.model);
    if (!found) {
      return toolText(`Model not found: ${args.model}. Call list_models to inspect active model IDs.`, true);
    }
    return toolText(JSON.stringify(found, null, 2));
  }

  if (name === 'list_voices') {
    const json = await fetchJson(`${API_BASE}/audio/voices`);
    let list = Array.isArray(json.data) ? json.data : [];
    if (args.model) {
      const q = String(args.model).toLowerCase();
      list = list.filter((v) => String(v.model || '').toLowerCase().includes(q));
    }
    if (args.gender) {
      const g = String(args.gender).toLowerCase();
      list = list.filter((v) => String(v.gender || '').toLowerCase() === g);
    }
    if (args.language) {
      const lang = String(args.language).toLowerCase();
      list = list.filter((v) =>
        String(v.language || v.lang || v.note || '')
          .toLowerCase()
          .includes(lang),
      );
    }
    const limit = Math.min(Math.max(Number(args.limit) || 50, 1), 200);
    return toolText(
      JSON.stringify({ total_matched: list.length, returned: Math.min(list.length, limit), voices: list.slice(0, limit) }, null, 2),
    );
  }

  const known = TOOLS.some((t) => t.name === name);
  if (!known) {
    return toolText(`Unknown tool: ${name}`, true);
  }

  const apiKey = process.env.VESELO_API_KEY;
  if (!apiKey) {
    return toolText(
      `VESELO_API_KEY is required to run "${name}". ` +
        `Create an API key at ${SITE_BASE}/developer and pass VESELO_API_KEY="sk-vsl-...", ` +
        `or connect keyless via OAuth 2.1 using the remote MCP endpoint ${REMOTE_MCP_URL}.`,
      true,
    );
  }

  return callRemoteMcpTool(name, args, apiKey);
}

async function handleResourceRead(uri) {
  if (uri === 'veselo://catalog/models') {
    const json = await fetchJson(`${API_BASE}/models`);
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(json, null, 2),
        },
      ],
    };
  }
  if (uri === 'veselo://docs/llms-txt') {
    const res = await fetch(`${SITE_BASE}/en/llms.txt`);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${SITE_BASE}/en/llms.txt`);
    }
    return {
      contents: [
        {
          uri,
          mimeType: 'text/plain',
          text: await res.text(),
        },
      ],
    };
  }
  return null;
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') {
    sendError(msg?.id ?? null, -32600, 'Invalid Request');
    return;
  }

  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id');
  const { id, method, params } = msg;

  // JSON-RPC notifications have no "id" and must not receive a response.
  if (!hasId) {
    return;
  }

  try {
    if (method === 'initialize') {
      const requestedVersion = params?.protocolVersion;
      const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion)
        ? requestedVersion
        : SUPPORTED_PROTOCOL_VERSIONS[0];
      sendResult(id, {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: {
          name: SERVER_NAME,
          version: SERVER_VERSION,
        },
        instructions: SERVER_INSTRUCTIONS,
      });
      return;
    }

    if (method === 'ping') {
      sendResult(id, {});
      return;
    }

    if (method === 'tools/list') {
      sendResult(id, { tools: TOOLS });
      return;
    }

    if (method === 'tools/call') {
      const name = params?.name;
      const args = params?.arguments || {};
      if (!name || typeof name !== 'string') {
        sendError(id, -32602, 'Invalid params: tool name is required');
        return;
      }
      const result = await handleToolCall(name, args);
      sendResult(id, result);
      return;
    }

    if (method === 'resources/list') {
      sendResult(id, { resources: RESOURCES });
      return;
    }

    if (method === 'resources/templates/list') {
      sendResult(id, { resourceTemplates: [] });
      return;
    }

    if (method === 'resources/read') {
      const uri = params?.uri;
      if (!uri || typeof uri !== 'string') {
        sendError(id, -32602, 'Invalid params: uri is required');
        return;
      }
      const readResult = await handleResourceRead(uri);
      if (!readResult) {
        sendError(id, -32002, `Resource not found: ${uri}`);
        return;
      }
      sendResult(id, readResult);
      return;
    }

    if (method === 'prompts/list') {
      sendResult(id, { prompts: [] });
      return;
    }

    sendError(id, -32601, `Method not found: ${method}`);
  } catch (err) {
    sendError(id, -32603, err instanceof Error ? err.message : String(err));
  }
}

let pendingRequests = 0;
let stdinClosed = false;

function maybeExit() {
  if (stdinClosed && pendingRequests === 0) {
    process.exit(0);
  }
}

function dispatch(item) {
  pendingRequests += 1;
  Promise.resolve()
    .then(() => handleRequest(item))
    .finally(() => {
      pendingRequests -= 1;
      maybeExit();
    });
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    sendError(null, -32700, 'Parse error');
    return;
  }
  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      dispatch(item);
    }
  } else {
    dispatch(parsed);
  }
});

rl.on('close', () => {
  stdinClosed = true;
  maybeExit();
});
