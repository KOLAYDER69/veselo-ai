#!/usr/bin/env node
/**
 * veselo-ai CLI — inspect the live model catalog, check API balance,
 * and generate ready-to-paste configs for Claude Code, Cursor/Cline MCP, and OpenClaw.
 *
 * Usage:
 *   npx veselo-ai help
 *   node packages/veselo-cli/bin/veselo.mjs models --type text
 */
const API_BASE = 'https://veselo.ai/v1';
const MCP_URL = 'https://veselo.ai/mcp';

const HELP = `veselo-ai CLI — developer utility for Veselo AI API & MCP (https://veselo.ai/en/)

Commands:
  models [--type text|image|video|audio|transcription|embedding|rerank] [--uncensored] [--limit 20]
      List active models and capabilities (no API key required).

  balance
      Check current API wallet balance (requires VESELO_API_KEY).

  config opencode [--oauth | --key]
      Print a ready-to-use opencode.json (OpenCode V2) with Veselo AI provider + remote MCP.

  config claude-code [--model z-ai/glm-5.4] [--fast deepseek/deepseek-v4.1-flash]
      Print a ready-to-use ~/.claude/settings.json for Claude Code.

  config mcp [--oauth | --key]
      Print a remote MCP config (${MCP_URL}) for Cursor, Cline, Roo Code, Windsurf, or VS Code.

  config openclaw
      Print a template ~/.openclaw/.env.

Docs: https://veselo.ai/en/docs · Repo: https://github.com/KOLAYDER69/veselo-ai
`;

function flag(args, name, fallback = undefined) {
  const idx = args.indexOf(name);
  if (idx >= 0 && args[idx + 1] && !args[idx + 1].startsWith('--')) return args[idx + 1];
  return fallback;
}

async function cmdModels(args) {
  const type = flag(args, '--type');
  const uncensoredOnly = args.includes('--uncensored');
  const limit = Number(flag(args, '--limit', '20')) || 20;

  const res = await fetch(`${API_BASE}/models`, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${API_BASE}/models`);
  const json = await res.json();
  let list = json.data || [];
  if (type) list = list.filter((m) => m.type === type);
  if (uncensoredOnly) list = list.filter((m) => m.uncensored);

  console.log(`Found ${list.length} models (showing up to ${limit}):\n`);
  for (const m of list.slice(0, limit)) {
    const tag = m.uncensored ? ' [uncensored 18+]' : '';
    const ctx = m.context_length ? ` (${Math.round(m.context_length / 1000)}K ctx)` : '';
    console.log(`- ${m.id} [${m.type}]${ctx}${tag}`);
  }
}

async function cmdBalance() {
  const key = process.env.VESELO_API_KEY;
  if (!key) {
    console.error('Set VESELO_API_KEY="sk-vsl-..." before checking balance.');
    process.exit(1);
  }
  const res = await fetch(`${API_BASE}/balance`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  const data = await res.json();
  if (!res.ok) {
    console.error(`HTTP ${res.status}:`, data.error?.message || data);
    process.exit(1);
  }
  console.log(JSON.stringify(data, null, 2));
}

function cmdConfig(args) {
  const target = args[0];
  const key = process.env.VESELO_API_KEY || 'sk-vsl-YOUR_API_KEY';

  if (target === 'opencode') {
    const useKey = args.includes('--key');
    const cfg = {
      $schema: 'https://opencode.ai/config.json',
      providers: {
        veselo: {
          name: 'Veselo AI',
          env: ['VESELO_API_KEY'],
          package: '@opencode/ai/providers/openai-compatible',
          settings: {
            baseURL: API_BASE,
          },
          models: {
            'anthropic/claude-sonnet-5-6': { name: 'Claude Sonnet 5.6' },
            'anthropic/claude-opus-5-6': { name: 'Claude Opus 5.6' },
            'google/gemini-4-neon': { name: 'Gemini 4 Neon' },
            'z-ai/glm-5.4': { name: 'GLM-5.4' },
            'qwen/qwen4-max': { name: 'Qwen4 Max' },
            'x-ai/grok-4.7': { name: 'Grok 4.7' },
            'moonshotai/kimi-k3.1-pro': { name: 'Kimi K3.1 Pro' },
            'deepseek/deepseek-v4.1-flash-1214': { name: 'DeepSeek V4.1 Flash 1214' },
            'deepseek/deepseek-v4.1-flash': { name: 'DeepSeek V4.1 Flash' },
            'minimax/minimax-m3.1-flash': { name: 'MiniMax M3.1 Flash' },
          },
        },
      },
      mcp: {
        servers: {
          veselo: useKey
            ? {
                type: 'remote',
                url: MCP_URL,
                headers: { Authorization: `Bearer ${key}` },
              }
            : {
                type: 'remote',
                url: MCP_URL,
              },
        },
      },
    };
    console.log(JSON.stringify(cfg, null, 2));
    return;
  }

  if (target === 'claude-code') {
    const mainModel = flag(args, '--model', 'z-ai/glm-5.4');
    const fastModel = flag(args, '--fast', 'deepseek/deepseek-v4.1-flash');
    const cfg = {
      env: {
        ANTHROPIC_BASE_URL: 'https://veselo.ai',
        ANTHROPIC_AUTH_TOKEN: key,
        ANTHROPIC_API_KEY: '',
        ANTHROPIC_MODEL: mainModel,
        ANTHROPIC_DEFAULT_OPUS_MODEL: mainModel,
        ANTHROPIC_DEFAULT_SONNET_MODEL: mainModel,
        ANTHROPIC_DEFAULT_HAIKU_MODEL: fastModel,
        CLAUDE_CODE_SUBAGENT_MODEL: fastModel,
        CLAUDE_CODE_MAX_CONTEXT_TOKENS: '1000000',
        CLAUDE_CODE_MAX_OUTPUT_TOKENS: '8192',
      },
    };
    console.log(JSON.stringify(cfg, null, 2));
    return;
  }

  if (target === 'mcp') {
    const useKey = args.includes('--key');
    const cfg = {
      mcpServers: {
        veselo: useKey
          ? {
              type: 'streamableHttp',
              url: MCP_URL,
              headers: { Authorization: `Bearer ${key}` },
            }
          : {
              url: MCP_URL,
            },
      },
    };
    console.log(JSON.stringify(cfg, null, 2));
    return;
  }

  if (target === 'openclaw') {
    console.log(
      [
        `OPENAI_BASE_URL=${API_BASE}`,
        `OPENAI_API_KEY=${key}`,
        'OPENCLAW_MODEL=z-ai/glm-5.4',
        'OPENCLAW_FAST_MODEL=deepseek/deepseek-v4.1-flash',
      ].join('\n'),
    );
    return;
  }

  console.log(HELP);
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
    console.log(HELP);
    return;
  }
  if (cmd === 'models') return cmdModels(rest);
  if (cmd === 'balance') return cmdBalance();
  if (cmd === 'config') return cmdConfig(rest);
  console.error(`Unknown command: ${cmd}\n`);
  console.log(HELP);
  process.exit(1);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
