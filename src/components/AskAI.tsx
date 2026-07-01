// The "use client" line at the very top marks this as a CLIENT component —
// it runs in the browser. It needs to, because it uses useState to remember
// what the user typed and interactive event handlers (onClick / onSubmit).
// Notice: this file NEVER touches the API key. It only talks to /api/ask.
"use client";

import { useState } from "react";

export default function AskAI() {
  // "state" = data that can change while the page is open. Each of these
  // triggers a re-render when it changes.
  const [question, setQuestion] = useState(""); // what the visitor typed
  const [answer, setAnswer] = useState(""); // Claude's reply
  const [loading, setLoading] = useState(false); // are we waiting on Claude?
  const [error, setError] = useState(""); // any error message to show

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault(); // stop the browser from reloading the page
    if (!question.trim()) return;

    // Reset the UI into its "thinking" state.
    setLoading(true);
    setError("");
    setAnswer("");

    try {
      // Ask OUR server route (which then asks Claude). The key stays server-side.
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      if (!res.ok) {
        // The server sent back an error message — show it.
        throw new Error(data.error || "Something went wrong.");
      }

      setAnswer(data.answer);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      // Runs whether we succeeded or failed — always stop the spinner.
      setLoading(false);
    }
  }

  return (
    <section id="ask" className="scroll-mt-20 border-t border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Ask AI</h2>
        <p className="mt-3 text-lg text-slate-600">
          Curious about IT, cybersecurity, or the cloud? Ask a question and my
          AI assistant (powered by Claude) will answer.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. What is the difference between IT support and cybersecurity?"
            rows={3}
            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {loading && (
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            )}
            {loading ? "Thinking..." : "Ask"}
          </button>
        </form>

        {/* Error message — only shown if something failed */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* The answer — only shown once we have one */}
        {answer && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-4 text-slate-700 shadow-sm">
            <p className="whitespace-pre-wrap leading-7">{answer}</p>
          </div>
        )}
      </div>
    </section>
  );
}
