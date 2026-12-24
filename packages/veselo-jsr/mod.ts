/**
 * Official zero-dependency TypeScript client for **Veselo AI** (`https://veselo.ai`).
 *
 * Provides typed helpers for browsing the live 205-model catalog (`GET /v1/models`),
 * checking pay-as-you-go account balance (`GET /v1/balance`), running OpenAI-compatible
 * chat completions (`POST /v1/chat/completions`), and generating MCP client configs
 * for `https://veselo.ai/mcp`.
 *
 * @example
 * ```ts
 * import { VeseloClient } from "@veselo/client";
 *
 * const veselo = new VeseloClient({ apiKey: "sk-vsl-..." });
 * const models = await veselo.listModels({ type: "text" });
 * console.log(models.length);
 * ```
 *
 * @module
 */

/** Base URL of the Veselo OpenAI-compatible API gateway. */
export const DEFAULT_BASE_URL = "https://veselo.ai/v1";

/** Remote Streamable HTTP endpoint of the Veselo MCP server (OAuth 2.1 + API key). */
export const DEFAULT_MCP_URL = "https://veselo.ai/mcp";

/** Configuration options for {@link VeseloClient}. */
export interface VeseloClientOptions {
  /** Bearer API key (`sk-vsl-...`). Optional for public catalog calls like {@link VeseloClient.listModels}. */
  apiKey?: string;
  /** Override base API URL (defaults to `https://veselo.ai/v1`). */
  baseUrl?: string;
  /** Custom fetch implementation (defaults to global `fetch`). */
  fetch?: typeof globalThis.fetch;
}

/** Public model metadata returned by `GET /v1/models`. */
export interface VeseloModel {
  /** Unique model identifier (e.g. `deepseek/deepseek-v4.1-flash`). */
  id: string;
  /** Model modality (`text`, `image`, `video`, `audio`, `transcription`, `embedding`, `rerank`). */
  type?: string;
  /** Human-readable display name. */
  name?: string;
  /** Context window size in tokens when applicable. */
  context_length?: number;
  /** Model unit pricing map in account billing currency. */
  pricing_rub?: Record<string, unknown>;
  /** Additional provider-specific metadata. */
  [key: string]: unknown;
}

/** Account balance summary returned by `GET /v1/balance`. */
export interface VeseloBalance {
  /** Current account balance in RUB. */
  balance_rub?: number;
  /** Currency code (typically `RUB`). */
  currency?: string;
  /** Additional fields returned by the API. */
  [key: string]: unknown;
}

/** Chat message item for {@link VeseloClient.chat}. */
export interface ChatMessage {
  /** Message role. */
  role: "system" | "user" | "assistant" | "tool";
  /** Text message content. */
  content: string;
}

/** Parameters for {@link VeseloClient.chat}. */
export interface ChatCompletionRequest {
  /** Model identifier from `listModels({ type: "text" })`. */
  model: string;
  /** Conversation messages. */
  messages: ChatMessage[];
  /** Sampling temperature. */
  temperature?: number;
  /** Maximum output tokens. */
  max_tokens?: number;
}

/** OpenAI-compatible chat completion response. */
export interface ChatCompletionResponse {
  /** Completion identifier. */
  id: string;
  /** Model used for generation. */
  model: string;
  /** Generated choices. */
  choices: Array<{
    index: number;
    message: { role: string; content: string | null };
    finish_reason?: string | null;
  }>;
  /** Token usage statistics. */
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

/** Filter parameters for {@link VeseloClient.listModels}. */
export interface ListModelsOptions {
  /** Filter by modality (`text`, `image`, `video`, `audio`, `transcription`, `embedding`, `rerank`). */
  type?: string;
}

/** MCP server JSON configuration snippet for IDE and agent clients. */
export interface McpConfig {
  mcpServers: {
    veselo:
      | { url: string }
      | {
        type: "streamableHttp";
        url: string;
        headers: { Authorization: string };
      };
  };
}

/**
 * Lightweight zero-dependency client for the Veselo AI API (`https://veselo.ai/v1`)
 * and remote MCP server (`https://veselo.ai/mcp`).
 */
export class VeseloClient {
  private readonly apiKey?: string;
  private readonly baseUrl: string;
  private readonly fetchImpl: typeof globalThis.fetch;

  /** Create a new Veselo API client instance. */
  constructor(options: VeseloClientOptions = {}) {
    this.apiKey = options.apiKey;
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.fetchImpl = options.fetch ?? globalThis.fetch;
  }

  /**
   * Fetch the live Veselo model catalog with transparent RUB pricing.
   * Works without an API key.
   */
  async listModels(options: ListModelsOptions = {}): Promise<VeseloModel[]> {
    const res = await this.fetchImpl(`${this.baseUrl}/models`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      throw new Error(`Veselo API error: HTTP ${res.status} on GET /models`);
    }
    const payload = (await res.json()) as { data?: VeseloModel[] };
    const list = payload.data ?? [];
    if (options.type) {
      return list.filter((m) => m.type === options.type);
    }
    return list;
  }

  /**
   * Fetch current account balance in RUB. Requires `apiKey`.
   */
  async getBalance(): Promise<VeseloBalance> {
    if (!this.apiKey) {
      throw new Error("VeseloClient requires apiKey for getBalance()");
    }
    const res = await this.fetchImpl(`${this.baseUrl}/balance`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
    });
    if (!res.ok) {
      throw new Error(`Veselo API error: HTTP ${res.status} on GET /balance`);
    }
    return (await res.json()) as VeseloBalance;
  }

  /**
   * Execute an OpenAI-compatible chat completion request (`POST /v1/chat/completions`).
   * Requires `apiKey`.
   */
  async chat(request: ChatCompletionRequest): Promise<ChatCompletionResponse> {
    if (!this.apiKey) {
      throw new Error("VeseloClient requires apiKey for chat()");
    }
    const res = await this.fetchImpl(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(request),
    });
    if (!res.ok) {
      throw new Error(`Veselo API error: HTTP ${res.status} on POST /chat/completions`);
    }
    return (await res.json()) as ChatCompletionResponse;
  }

  /**
   * Build a ready-to-paste MCP server configuration for Claude Code, Cursor,
   * Cline, Roo Code, Windsurf, or VS Code.
   */
  getMcpConfig(mode: "oauth" | "apiKey" = "oauth"): McpConfig {
    if (mode === "apiKey") {
      return {
        mcpServers: {
          veselo: {
            type: "streamableHttp",
            url: DEFAULT_MCP_URL,
            headers: {
              Authorization: `Bearer ${this.apiKey ?? "sk-vsl-YOUR_API_KEY"}`,
            },
          },
        },
      };
    }
    return {
      mcpServers: {
        veselo: {
          url: DEFAULT_MCP_URL,
        },
      },
    };
  }
}
