"use client";

import { useState } from "react";
import PendingActionCard from "./components/PendingActionCard";

const SAMPLE_TEXT = `Artificial intelligence (AI) is transforming higher education in profound ways. Institutions are now using AI-powered tools to personalize learning pathways for students. These systems analyze performance data to identify knowledge gaps and recommend targeted resources. The result is a more adaptive and efficient educational experience that meets each learner where they are.

Faculty members are also benefiting from AI assistance in course design and assessment. Automated grading tools can handle repetitive evaluation tasks, freeing instructors to focus on high-value interactions with students. Natural language processing enables instant feedback on written assignments, helping students improve their writing in real time.

Beyond the classroom, AI is streamlining administrative workflows. Enrollment forecasting, advising chatbots, and early-alert systems for at-risk students are all now powered by machine learning models trained on institutional data. These tools allow universities to allocate resources more effectively and intervene earlier when students struggle. The integration of AI into higher education is still in its early stages, but the potential to improve outcomes at scale is immense.`;

type ChunkResult = {
  totalChunks: number;
  chunks: string[];
};

export default function Home() {
  const [docText, setDocText] = useState(SAMPLE_TEXT);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ChunkResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState<number | null>(null);

  async function handleProcess() {
    setLoading(true);
    setResult(null);
    setError(null);
    setElapsed(null);

    const start = Date.now();

    try {
      const res = await fetch("/api/process-document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentText: docText }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setResult(data as ChunkResult);
        setElapsed(Math.round((Date.now() - start) / 1000));
      }
    } catch {
      setError("Network error. Is the dev server running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-12">
      <div className="mx-auto max-w-3xl space-y-10">

        {/* ── Page header ── */}
        <header className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white text-lg font-bold">
              A
            </div>
            <h1 className="text-2xl font-bold text-white">Athene AI</h1>
          </div>
          <p className="text-sm text-gray-500 pl-[52px]">Core mechanics demo</p>
        </header>

        {/* 
            TASK 1 — RAG Data Splitter
         */}
        <section className="space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="rounded-md bg-indigo-600/20 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Task 1
            </span>
            <h2 className="text-lg font-semibold text-white">
              RAG Data Splitter
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            POST to{" "}
            <code className="rounded bg-gray-800 px-1.5 py-0.5 text-xs text-indigo-300">
              /api/process-document
            </code>{" "}
            — splits text into ≈50-word chunks with a 10-word overlap, then
            simulates saving each chunk to a database (1 s per chunk).
          </p>

          <textarea
            value={docText}
            onChange={(e) => setDocText(e.target.value)}
            rows={7}
            className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/40 resize-y"
            placeholder="Paste document text here…"
          />

          <button
            onClick={handleProcess}
            disabled={loading || !docText.trim()}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading && (
              <svg
                className="h-4 w-4 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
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
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
            )}
            {loading ? "Processing…" : "Process Document"}
          </button>

          {/* Results */}
          {result && (
            <div className="space-y-3 rounded-xl border border-emerald-500/20 bg-emerald-950/30 p-5">
              <div className="flex flex-wrap gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Total chunks</span>
                  <p className="text-2xl font-bold text-emerald-400">
                    {result.totalChunks}
                  </p>
                </div>
                {elapsed !== null && (
                  <div>
                    <span className="text-gray-500">Time elapsed</span>
                    <p className="text-2xl font-bold text-emerald-400">
                      {elapsed}s
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                {result.chunks.map((chunk, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-white/5 bg-gray-900 px-4 py-3"
                  >
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                      Chunk {i + 1}
                    </p>
                    <p className="text-sm leading-relaxed text-gray-300">
                      {chunk}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-xl border border-red-500/20 bg-red-950/30 px-4 py-3 text-sm text-red-400">
              {error}
            </p>
          )}
        </section>

        {/* ════════════════════════════════════════
            TASK 2 — HITL Approval Card
        ════════════════════════════════════════ */}
        <section className="space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="rounded-md bg-indigo-600/20 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Task 2
            </span>
            <h2 className="text-lg font-semibold text-white">
              HITL Approval Card
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            When Athene AI drafts an email, it surfaces a card in the chat UI.
            Click <strong className="text-gray-400">Approve & Send</strong> to
            trigger the 2-second send simulation.
          </p>

          <PendingActionCard />
        </section>

        <footer className="border-t border-white/5 pt-6 text-center text-xs text-gray-700">
          Athene AI — take-home assessment
        </footer>
      </div>
    </main>
  );
}