"use client";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SendIcon, SparklesIcon } from "lucide-react";
import React from "react";

type Turn = { role: "visitor" | "assistant"; text: string };

const SUGGESTIONS = [
  "What does Patrick do at DTI?",
  "Has he worked with Supabase?",
  "What are his strongest projects?",
  "How can I contact him?",
];

const MAX_CHARS = 500;

export function AskAI({ firstName }: { firstName: string }) {
  const [turns, setTurns] = React.useState<Turn[]>([]);
  const [input, setInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [turns]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;

    const history = turns;
    setTurns([...history, { role: "visitor", text: q }, { role: "assistant", text: "" }]);
    setInput("");
    setBusy(true);

    const write = (text: string) =>
      setTurns((prev) => {
        const next = [...prev];
        next[next.length - 1] = { role: "assistant", text };
        return next;
      });

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history }),
      });

      if (!res.body) {
        write(await res.text());
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        write(answer);
      }
      answer += decoder.decode();
      write(answer.trim() || "Sorry, something went wrong. Please try again.");
    } catch {
      write("Sorry, I couldn't reach the assistant. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border bg-card p-4 sm:p-6 space-y-4">
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <SparklesIcon className="size-4" aria-hidden />
        </div>
        <div>
          <h2 className="text-xl font-bold">Ask about {firstName}</h2>
          <p className="text-sm text-muted-foreground">
            An AI assistant that answers from this portfolio. It can make
            mistakes, so check the details above.
          </p>
        </div>
      </div>

      {turns.length > 0 && (
        <div
          ref={listRef}
          className="max-h-80 space-y-3 overflow-y-auto pr-1"
          aria-live="polite"
        >
          {turns.map((turn, i) => (
            <div
              key={i}
              className={cn(
                "flex",
                turn.role === "visitor" ? "justify-end" : "justify-start"
              )}
            >
              <p
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm",
                  turn.role === "visitor"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                )}
              >
                {turn.text ||
                  (busy && i === turns.length - 1 ? (
                    <span className="inline-flex gap-1" aria-label="Thinking">
                      <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-current" />
                    </span>
                  ) : null)}
              </p>
            </div>
          ))}
        </div>
      )}

      {turns.length === 0 && (
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => ask(s)}
              disabled={busy}
              className="rounded-full border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex gap-2"
      >
        <label htmlFor="ask-ai-input" className="sr-only">
          Your question
        </label>
        <input
          id="ask-ai-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={MAX_CHARS}
          placeholder={`Ask anything about ${firstName}…`}
          disabled={busy}
          className="h-9 flex-1 rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className={buttonVariants({ size: "sm" })}
          aria-label="Send question"
        >
          <SendIcon className="size-4" />
        </button>
      </form>
    </div>
  );
}
