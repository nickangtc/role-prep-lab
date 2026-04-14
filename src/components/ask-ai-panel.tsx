"use client";

import { useState } from "react";

const models = ["gpt-5.4-mini", "gpt-5.4"];

type Props = {
  roleSlug: string;
  section: string;
  contextTitle: string;
};

export function AskAiPanel({ roleSlug, section, contextTitle }: Props) {
  const [question, setQuestion] = useState("");
  const [model, setModel] = useState(models[0]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAsk() {
    if (!question.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ask-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleSlug, section, contextTitle, question, model }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setAnswer(data.answer || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-zinc-950">Ask AI</h3>
          <p className="text-sm text-zinc-600">
            Grounded in the role packet and the section you are viewing.
          </p>
        </div>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="rounded-xl border border-black/10 bg-zinc-50 px-3 py-2 text-sm"
        >
          {models.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about likely interviews, what to study next, how to answer a question, or how to position your background."
          className="min-h-32 w-full rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none ring-0 placeholder:text-zinc-500"
        />
        <button
          onClick={handleAsk}
          disabled={loading}
          className="rounded-2xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50"
        >
          {loading ? "Thinking…" : "Ask AI"}
        </button>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {answer ? (
          <div className="rounded-2xl bg-zinc-50 p-4 text-sm leading-7 whitespace-pre-wrap text-zinc-800">
            {answer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
