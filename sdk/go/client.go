package veselo

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"
)

const (
	// DefaultBaseURL is the OpenAI-compatible API endpoint for Veselo AI.
	DefaultBaseURL = "https://veselo.ai/v1"
	// DefaultMCPURL is the remote Streamable HTTP MCP server endpoint (OAuth 2.1 + API key).
	DefaultMCPURL = "https://veselo.ai/mcp"
)

// Client communicates with the Veselo AI REST API using only the Go standard library.
type Client struct {
	apiKey     string
	baseURL    string
	httpClient *http.Client
}

// Option configures a Client instance.
type Option func(*Client)

// WithBaseURL overrides the default API base URL (https://veselo.ai/v1).
func WithBaseURL(baseURL string) Option {
	return func(c *Client) {
		if trimmed := strings.TrimRight(strings.TrimSpace(baseURL), "/"); trimmed != "" {
			c.baseURL = trimmed
		}
	}
}

// WithHTTPClient provides a custom *http.Client.
func WithHTTPClient(hc *http.Client) Option {
	return func(c *Client) {
		if hc != nil {
			c.httpClient = hc
		}
	}
}

// NewClient creates a Veselo AI API client. Pass an empty apiKey for public
// unauthenticated endpoints such as ListModels.
func NewClient(apiKey string, opts ...Option) *Client {
	c := &Client{
		apiKey:  strings.TrimSpace(apiKey),
		baseURL: DefaultBaseURL,
		httpClient: &http.Client{
			Timeout: 60 * time.Second,
		},
	}
	for _, opt := range opts {
		if opt != nil {
			opt(c)
		}
	}
	return c
}

// Model represents a live AI model entry returned by GET /v1/models.
type Model struct {
	ID            string         `json:"id"`
	Type          string         `json:"type,omitempty"`
	Name          string         `json:"name,omitempty"`
	ContextLength int            `json:"context_length,omitempty"`
	PricingRUB    map[string]any `json:"pricing_rub,omitempty"`
}

type modelsEnvelope struct {
	Data []Model `json:"data"`
}

// ListModels fetches the live Veselo model catalog. Works without an API key.
// If modelType is non-empty (e.g. "text", "image", "video", "audio", "transcription",
// "embedding", "rerank"), results are filtered client-side by Type.
func (c *Client) ListModels(ctx context.Context, modelType string) ([]Model, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.baseURL+"/models", nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/json")

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 1024))
		return nil, fmt.Errorf("veselo: GET /models returned HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(body)))
	}

	var env modelsEnvelope
	if err := json.NewDecoder(resp.Body).Decode(&env); err != nil {
		return nil, err
	}
	if modelType == "" {
		return env.Data, nil
	}
	filtered := make([]Model, 0, len(env.Data))
	for _, m := range env.Data {
		if m.Type == modelType {
			filtered = append(filtered, m)
		}
	}
	return filtered, nil
}

// Balance represents the account balance response from GET /v1/balance.
type Balance struct {
	BalanceRUB float64 `json:"balance_rub"`
	Currency   string  `json:"currency,omitempty"`
}

// GetBalance fetches the current pay-as-you-go balance in RUB. Requires an API key.
func (c *Client) GetBalance(ctx context.Context) (*Balance, error) {
	if c.apiKey == "" {
		return nil, errors.New("veselo: apiKey is required for GetBalance")
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.baseURL+"/balance", nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+c.apiKey)

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 1024))
		return nil, fmt.Errorf("veselo: GET /balance returned HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(body)))
	}

	var bal Balance
	if err := json.NewDecoder(resp.Body).Decode(&bal); err != nil {
		return nil, err
	}
	return &bal, nil
}

// ChatMessage is a single message in a chat completion request or response.
type ChatMessage struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

// ChatRequest configures POST /v1/chat/completions.
type ChatRequest struct {
	Model       string        `json:"model"`
	Messages    []ChatMessage `json:"messages"`
	Temperature *float64      `json:"temperature,omitempty"`
	MaxTokens   *int          `json:"max_tokens,omitempty"`
}

// ChatChoice is a single model choice returned in ChatResponse.
type ChatChoice struct {
	Index        int         `json:"index"`
	Message      ChatMessage `json:"message"`
	FinishReason string      `json:"finish_reason,omitempty"`
}

// ChatResponse is an OpenAI-compatible chat completion response.
type ChatResponse struct {
	ID      string       `json:"id"`
	Model   string       `json:"model"`
	Choices []ChatChoice `json:"choices"`
}

// Chat executes an OpenAI-compatible chat completion via POST /v1/chat/completions.
func (c *Client) Chat(ctx context.Context, payload ChatRequest) (*ChatResponse, error) {
	if c.apiKey == "" {
		return nil, errors.New("veselo: apiKey is required for Chat")
	}
	raw, err := json.Marshal(payload)
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.baseURL+"/chat/completions", bytes.NewReader(raw))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+c.apiKey)

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 1024))
		return nil, fmt.Errorf("veselo: POST /chat/completions returned HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(body)))
	}

	var out ChatResponse
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		return nil, err
	}
	return &out, nil
}
