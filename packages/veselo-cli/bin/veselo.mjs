#!/usr/bin/env node
/**
 * veselo-ai CLI — просмотр живого каталога моделей в рублях, проверка баланса
 * и генерация готовых конфигов для Claude Code, Cursor/Cline MCP и OpenClaw.
 *
 * Запуск без установки (после публикации в npm):
 *   npx veselo-ai help
 * Или напрямую из этого репозитория:
 *   node packages/veselo-cli/bin/veselo.mjs models --type text
 */
const API_BASE = 'https://veselo.ai/v1';
const MCP_URL = 'https://veselo.ai/mcp';

const HELP = `veselo-ai CLI — утилита для API и MCP платформы Весело (https://veselo.ai)

Команды:
  models [--type text|image|video|audio|transcription|embedding|rerank] [--uncensored] [--limit 20]
      Показать актуальные модели и цены в рублях (без API-ключа).

  balance
      Проверить баланс счёта в ₽ (требует переменную VESELO_API_KEY).

  config claude-code [--model z-ai/glm-5.4] [--fast deepseek/deepseek-v4.1-flash]
      Вывести готовый ~/.claude/settings.json для Claude Code без VPN.

  config mcp [--oauth | --key]
      Вывести JSON-конфиг MCP-сервера (${MCP_URL}) для Cursor, Cline, Roo Code или VS Code.

  config openclaw
      Вывести шаблон ~/.openclaw/.env.

Справка: https://github.com/KOLAYDER69/veselo-ai · Документация: https://veselo.ai/docs
`;

function flag(args, name, fallback = undefined) {
  const idx = args.indexOf(name);
  if (idx >= 0 && args[idx + 1] && !args[idx + 1].startsWith('--')) return args[idx + 1];
  return fallback;
}

function fmtPrice(m) {
  const p = m.pricing_rub || {};
  if (p.input_per_1m !== undefined && p.output_per_1m !== undefined) {
    return `${p.input_per_1m} / ${p.output_per_1m} ₽ за 1M токенов`;
  }
  if (p.per_1k_chars !== undefined) return `${p.per_1k_chars} ₽ / 1K знаков`;
  if (p.per_minute !== undefined) return `${p.per_minute} ₽ / мин`;
  if (p.input_per_1m !== undefined) return `${p.input_per_1m} ₽ / 1M токенов`;
  if (p.per_image_quality) return `от ${Math.min(...Object.values(p.per_image_quality))} ₽ / фото`;
  if (p.per_image !== undefined) return `от ${p.per_image} ₽ / фото`;
  if (p.per_video) return `от ${Math.min(...Object.values(p.per_video).flatMap((r) => Object.values(r)))} ₽ / видео`;
  if (p.per_track !== undefined) return `${p.per_track} ₽ / трек`;
  if (p.per_speech) return `от ${Math.min(...Object.values(p.per_speech))} ₽ / озвучка`;
  if (p.per_1k_searches !== undefined) return `${p.per_1k_searches} ₽ / 1K поисков`;
  return 'см. /v1/models';
}

async function cmdModels(args) {
  const type = flag(args, '--type');
  const uncensoredOnly = args.includes('--uncensored');
  const limit = Number(flag(args, '--limit', '20')) || 20;

  const res = await fetch(`${API_BASE}/models`, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} от ${API_BASE}/models`);
  const json = await res.json();
  let list = json.data || [];
  if (type) list = list.filter((m) => m.type === type);
  if (uncensoredOnly) list = list.filter((m) => m.uncensored);

  console.log(`Найдено моделей: ${list.length} (показано до ${limit})\n`);
  for (const m of list.slice(0, limit)) {
    const tag = m.uncensored ? ' [18+ без цензуры]' : '';
    console.log(`- ${m.id}${tag} — ${fmtPrice(m)}`);
  }
}

async function cmdBalance() {
  const key = process.env.VESELO_API_KEY;
  if (!key) {
    console.error('Задайте переменную VESELO_API_KEY="sk-vsl-..."');
    process.exit(1);
  }
  const res = await fetch(`${API_BASE}/balance`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  const data = await res.json();
  if (!res.ok) {
    console.error(`Ошибка HTTP ${res.status}:`, data.error?.message || data);
    process.exit(1);
  }
  console.log(JSON.stringify(data, null, 2));
}

function cmdConfig(args) {
  const target = args[0];
  const key = process.env.VESELO_API_KEY || 'sk-vsl-YOUR_API_KEY';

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
  console.error(`Неизвестная команда: ${cmd}\n`);
  console.log(HELP);
  process.exit(1);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
