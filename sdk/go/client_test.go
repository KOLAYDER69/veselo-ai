package veselo

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestListModelsAndFilter(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/models" {
			http.NotFound(w, r)
			return
		}
		_ = json.NewEncoder(w).Encode(map[string]any{
			"data": []map[string]any{
				{"id": "deepseek/deepseek-v4.1-flash", "type": "text"},
				{"id": "kling/kling-4.5", "type": "video"},
			},
		})
	}))
	defer srv.Close()

	client := NewClient("", WithBaseURL(srv.URL), WithHTTPClient(srv.Client()))
	all, err := client.ListModels(context.Background(), "")
	if err != nil {
		t.Fatalf("ListModels failed: %v", err)
	}
	if len(all) != 2 {
		t.Fatalf("expected 2 models, got %d", len(all))
	}
	textOnly, err := client.ListModels(context.Background(), "text")
	if err != nil {
		t.Fatalf("ListModels(text) failed: %v", err)
	}
	if len(textOnly) != 1 || textOnly[0].ID != "deepseek/deepseek-v4.1-flash" {
		t.Fatalf("unexpected filtered result: %+v", textOnly)
	}
}

func TestChatAndBalance(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer sk-vsl-test" {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		switch r.URL.Path {
		case "/balance":
			_ = json.NewEncoder(w).Encode(Balance{BalanceRUB: 420.5, Currency: "RUB"})
		case "/chat/completions":
			_ = json.NewEncoder(w).Encode(ChatResponse{
				ID:    "chatcmpl-1",
				Model: "deepseek/deepseek-v4.1-flash",
				Choices: []ChatChoice{
					{Index: 0, Message: ChatMessage{Role: "assistant", Content: "ok"}},
				},
			})
		default:
			http.NotFound(w, r)
		}
	}))
	defer srv.Close()

	client := NewClient("sk-vsl-test", WithBaseURL(srv.URL), WithHTTPClient(srv.Client()))
	bal, err := client.GetBalance(context.Background())
	if err != nil || bal.BalanceRUB != 420.5 {
		t.Fatalf("GetBalance failed: bal=%+v err=%v", bal, err)
	}
	chat, err := client.Chat(context.Background(), ChatRequest{
		Model:    "deepseek/deepseek-v4.1-flash",
		Messages: []ChatMessage{{Role: "user", Content: "hi"}},
	})
	if err != nil || len(chat.Choices) != 1 || chat.Choices[0].Message.Content != "ok" {
		t.Fatalf("Chat failed: chat=%+v err=%v", chat, err)
	}
}
