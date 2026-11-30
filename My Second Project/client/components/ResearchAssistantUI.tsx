'use client';
import React, { useRef, useState } from 'react';

type Answer = {
  summary: string;
  confidence: number;
};

export function QuestionBubble({ text }: { text: string }) {
  return (
    <div className="self-end max-w-[85%] rounded-[18px_18px_4px_18px] bg-[#0f1b2d] px-4 py-2.5 text-[#eef3f8] dark:bg-[#e6edf6] dark:text-[#0b121c]">
      {text}
    </div>
  );
}

export function AnswerSkeleton() {
  return (
    <div className="rounded-2xl border border-[#d5deea] bg-white p-5 shadow-[0_1px_0_#d5deea] dark:border-[#223044] dark:bg-[#121b28] dark:shadow-[0_1px_0_#223044]">
      <Label>Answer · researching…</Label>
      <div className="mt-2.5 space-y-2.5">
        <div className="h-3 w-[95%] animate-pulse rounded-md bg-[#d5deea] dark:bg-[#223044]" />
        <div className="h-3 w-[80%] animate-pulse rounded-md bg-[#d5deea] dark:bg-[#223044]" />
        <div className="h-3 w-[60%] animate-pulse rounded-md bg-[#d5deea] dark:bg-[#223044]" />
      </div>
    </div>
  );
}

export function AnswerCard({
  children,
  sources = [],
}: {
  children: React.ReactNode;
  sources?: string[];
}) {
  return (
    <div className="rounded-2xl border border-[#d5deea] bg-white p-5 shadow-[0_1px_0_#d5deea] dark:border-[#223044] dark:bg-[#121b28] dark:shadow-[0_1px_0_#223044]">
      <Label>Answer</Label>
      <div className="mt-2.5 space-y-3 text-[15px] leading-relaxed">
        {children}
      </div>
      {sources.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-2 border-t border-dashed border-[#d5deea] pt-3.5 dark:border-[#223044]">
          {sources.map((s) => (
            <span
              key={s}
              className="rounded-md bg-[#d9f3ef] px-2.5 py-0.5 font-[JetBrains_Mono,monospace] text-xs text-[#0f766e] dark:bg-[#0f2e2c] dark:text-[#2dd4bf]">
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-[JetBrains_Mono,monospace] text-xs uppercase tracking-[0.12em] text-[#64748b] dark:text-[#8a99ad]">
      {children}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="rounded-full border border-[#d5deea] bg-white px-3.5 py-2 text-[13px] transition hover:border-[#0f766e] hover:bg-[#d9f3ef] dark:border-[#223044] dark:bg-[#121b28] dark:hover:border-[#2dd4bf] dark:hover:bg-[#0f2e2c]">
      {children}
    </button>
  );
}

/* ---------- Main layout ---------- */

export default function ResearchAssistantUI() {
  const [query, setQuery] = useState('');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim();

    if (!q || loading) return;

    setLoading(true);
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: q }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }
      const { summary, confidence } = data as Answer;
      setAnswers((prev) => [...prev, { summary, confidence }]);
      setQuery('');
      inputRef.current?.focus();
    } catch (err) {
      console.error('error', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="flex h-screen flex-col bg-[#eef3f8] font-[Inter,system-ui,sans-serif] text-[15px] text-[#0f1b2d] dark:bg-[#0b121c] dark:text-[#e6edf6]"
      style={{
        backgroundImage:
          'radial-gradient(rgba(100,116,139,.25) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}>
      {/* Header */}
      <header className="flex items-center gap-3 border-b border-[#d5deea] bg-[#eef3f8]/85 px-6 py-4 backdrop-blur dark:border-[#223044] dark:bg-[#0b121c]/85">
        <div className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-[#0f766e] font-[Fraunces,Georgia,serif] text-lg font-semibold text-white dark:bg-[#2dd4bf] dark:text-[#04201d]">
          R
        </div>
        <h1 className="font-[Fraunces,Georgia,serif] text-lg font-semibold">
          AI Research Assistant
        </h1>
        <div className="ml-auto flex items-center gap-1.5 font-[JetBrains_Mono,monospace] text-xs text-[#64748b] dark:text-[#8a99ad]">
          <span className="h-[7px] w-[7px] rounded-full bg-green-600" />
          ready
        </div>
      </header>

      {/* Answers area */}
      <main className="flex-1 overflow-y-auto px-5 py-7">
        <div className="mx-auto flex min-h-full max-w-3xl flex-col gap-4">
          {/* Empty state (jab answers.length === 0 ho tab dikha) */}
          {answers.length === 0 ? (
            <div className="m-auto py-10 text-center">
              <div className="mx-auto mb-[18px] grid h-[72px] w-[72px] -rotate-6 place-items-center rounded-[22px] border-[1.5px] border-dashed border-[#0f766e] font-[Fraunces,Georgia,serif] text-[32px] text-[#0f766e] dark:border-[#2dd4bf] dark:text-[#2dd4bf]">
                ?
              </div>
              <h2 className="mb-2 font-[Fraunces,Georgia,serif] text-3xl font-medium leading-tight">
                No answers yet
              </h2>
              <p className="mb-5 text-[#64748b] dark:text-[#8a99ad]">
                Ask a question below and your research will show up here.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Chip>What are the latest trends in renewable energy?</Chip>
                <Chip>Summarise how transformers work</Chip>
                <Chip>Compare REST and GraphQL</Chip>
              </div>
            </div>
          ) : (
            answers.map((answer, index) => (
              <div key={index}>
                <div className="mb-2 flex items-center gap-2">
                  {answer.summary}
                </div>
                <div className="text-sm text-[#64748b] dark:text-[#8a99ad]">
                  Confidence: {answer.confidence.toFixed(2)}
                </div>
              </div>
            ))
          )}
          {/* Jab answers ho, yahan map karke ye render kar:
              <QuestionBubble text={q} />
              <AnswerSkeleton />            // loading me
              <AnswerCard sources={[...]}>  // answer aane pe
                <p>...</p>
              </AnswerCard>
          */}
        </div>
      </main>

      {/* Composer */}
      <footer className="px-5 pb-[18px] pt-3">
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
          <div className="flex items-end gap-2.5 rounded-[20px] border border-[#d5deea] bg-white py-2.5 pl-[18px] pr-2.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,.25)] transition focus-within:border-[#0f766e] focus-within:ring-4 focus-within:ring-[#d9f3ef] dark:border-[#223044] dark:bg-[#121b28] dark:focus-within:border-[#2dd4bf] dark:focus-within:ring-[#0f2e2c]">
            <textarea
              rows={1}
              placeholder="Type your question…"
              ref={inputRef}
              value={query}
              disabled={loading}
              onChange={(e) => setQuery(e.target.value)}
              className="max-h-40 flex-1 resize-none bg-transparent py-2 outline-none placeholder:text-[#64748b] dark:placeholder:text-[#8a99ad]"
            />

            <button
              type="submit"
              aria-label="Send"
              disabled={loading}
              className="h-10 w-auto px-2 rounded-xl bg-[#0f766e] text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-[#2dd4bf] dark:text-[#04201d] text-sm">
              {loading ? 'Thinking...' : 'Ask'}
            </button>
          </div>
        </form>

        <p className="mx-auto mt-2 max-w-3xl text-center font-[JetBrains_Mono,monospace] text-[11px] text-[#64748b] dark:text-[#8a99ad]">
          Enter to send · Shift+Enter for new line
        </p>
      </footer>
    </div>
  );
}
