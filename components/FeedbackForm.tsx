"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { feedbackThanks, questions, type Question } from "@/lib/feedback";

type Answers = Record<string, string>;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function FeedbackForm() {
  const [step, setStep] = useState(0); // question index
  const [answers, setAnswers] = useState<Answers>({});
  const [dir, setDir] = useState<1 | -1>(1);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [anim, setAnim] = useState(false); // starts hidden, eases in on first paint

  // First question glides in when the page opens (same motion as moving between questions)
  useEffect(() => {
    const t = window.setTimeout(() => setAnim(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  const visible = useMemo(() => questions.filter((q) => !q.showIf || answers[q.showIf.id] === q.showIf.equals), [answers]);
  const q = step >= 0 ? visible[step] : null;
  const progress = sent ? 100 : Math.round(((step + 1) / (visible.length + 1)) * 100);

  const go = useCallback((to: number, d: 1 | -1) => {
    setDir(d);
    setAnim(false); // fade the current question out
    setError(null);
    window.setTimeout(() => {
      setStep(to); // swap content while invisible
      requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true))); // ease the new one in
    }, 380);
  }, []);

  const submit = useCallback(async () => {
    setSending(true);
    try {
      await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers, page: typeof window !== "undefined" ? document.referrer : "" }) });
    } catch {}
    setSending(false);
    setSent(true);
  }, [answers]);

  const next = useCallback(() => {
    if (!q) return;
    if (q.required && !answers[q.id]) return setError("Please choose an answer to continue.");
    if (step + 1 >= visible.length) return void submit();
    go(step + 1, 1);
  }, [q, answers, step, visible.length, go, submit]);

  const back = useCallback(() => {
    if (step > 0) go(step - 1, -1);
  }, [step, go]);

  const set = (id: string, v: string) => setAnswers((a) => ({ ...a, [id]: v }));

  // Keyboard: Enter = OK, number/letter shortcuts, Y/N
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sent) return;
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (e.key === "Enter" && !(typing && tag === "TEXTAREA" && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault();
        next();
        return;
      }
      if (typing || !q) return;
      const k = e.key.toUpperCase();
      if (q.type === "scale" && /^[0-9]$/.test(k)) set(q.id, k);
      if (q.type === "choice" && q.options) {
        const i = LETTERS.indexOf(k);
        if (i >= 0 && i < q.options.length) set(q.id, q.options[i]);
      }
      if (q.type === "yesno" && (k === "Y" || k === "N")) set(q.id, k === "Y" ? "Yes" : "No");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q, next, sent]);

  const slide = anim ? "translate-y-0 opacity-100 blur-0" : dir === 1 ? "translate-y-10 opacity-0 blur-[2px]" : "-translate-y-10 opacity-0 blur-[2px]";

  return (
    <div className="flex min-h-[calc(100vh-180px)] flex-col">
      {/* Progress */}
      <div className="h-[3px] w-full bg-petal">
        <div className="h-full bg-rose transition-[width] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ width: `${progress}%` }} />
      </div>

      <div className="container-site flex flex-1 items-center justify-center py-16">
        <div className={`w-full max-w-2xl transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${slide}`}>
          {sent ? (
            <Screen title={feedbackThanks.title} hint={feedbackThanks.body}>
              <Link href={feedbackThanks.href} className="btn-primary mt-8 inline-block rounded-md px-8 py-3.5 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
                {feedbackThanks.cta}
              </Link>
            </Screen>
          ) : q ? (
            <Screen number={step + 1} title={q.title} hint={q.hint} required={q.required}>
              {q.type === "scale" && (
                <div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 11 }, (_, i) => String(i)).map((n) => (
                      <Choice key={n} active={answers[q.id] === n} onClick={() => set(q.id, n)} className="h-14 w-[calc((100%-2.5rem)/6)] justify-center sm:w-14">
                        {n}
                      </Choice>
                    ))}
                  </div>
                  {q.labels && (
                    <div className="mt-2 flex justify-between font-detail text-[13px] font-medium text-ink/60">
                      <span>{q.labels[0]}</span>
                      <span>{q.labels[1]}</span>
                      <span>{q.labels[2]}</span>
                    </div>
                  )}
                </div>
              )}

              {q.type === "choice" && q.options && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((o, i) => (
                    <Choice key={o} active={answers[q.id] === o} onClick={() => set(q.id, o)} keyHint={LETTERS[i]}>
                      {o}
                    </Choice>
                  ))}
                </div>
              )}

              {q.type === "yesno" && (
                <div className="grid max-w-xs gap-2">
                  {["Yes", "No"].map((o) => (
                    <Choice key={o} active={answers[q.id] === o} onClick={() => set(q.id, o)} keyHint={o[0]}>
                      {o}
                    </Choice>
                  ))}
                </div>
              )}

              {q.type === "text" && (
                <textarea
                  autoFocus
                  rows={3}
                  value={answers[q.id] ?? ""}
                  onChange={(e) => set(q.id, e.target.value)}
                  placeholder="Type your answer here…"
                  className="w-full resize-none border-0 border-b-2 border-ink/30 bg-transparent px-0 py-2 font-detail text-[20px] font-medium placeholder:text-ink/35 focus:border-rose focus:outline-none focus:ring-0"
                />
              )}

              {q.type === "contact" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <input autoFocus value={answers.name ?? ""} onChange={(e) => set("name", e.target.value)} placeholder="Your name" className="border-0 border-b-2 border-ink/30 bg-transparent px-0 py-2 font-detail text-[20px] font-medium placeholder:text-ink/35 focus:border-rose focus:outline-none focus:ring-0" />
                  <input type="email" value={answers.email ?? ""} onChange={(e) => set("email", e.target.value)} placeholder="Email address" className="border-0 border-b-2 border-ink/30 bg-transparent px-0 py-2 font-detail text-[20px] font-medium placeholder:text-ink/35 focus:border-rose focus:outline-none focus:ring-0" />
                </div>
              )}

              {error && <p className="mt-3 font-detail text-[14px] font-semibold text-rose">{error}</p>}
              <div className="mt-7 flex items-center gap-4">
                <OkButton onClick={next} label={step + 1 >= visible.length ? (sending ? "Sending…" : "Submit") : "OK"} />
                <span className="hidden font-detail text-[13px] font-medium text-ink/55 sm:inline">press Enter ↵</span>
              </div>
            </Screen>
          ) : null}
        </div>
      </div>

      {/* Up / down */}
      {!sent && (
        <div className="fixed bottom-6 right-6 flex overflow-hidden rounded-md shadow-lg">
          <button type="button" onClick={back} disabled={step === 0} aria-label="Previous" className="grid h-10 w-10 place-items-center bg-ink text-white disabled:opacity-40">
            <Chevron up />
          </button>
          <button type="button" onClick={next} aria-label="Next" className="grid h-10 w-10 place-items-center border-l border-white/20 bg-ink text-white">
            <Chevron />
          </button>
        </div>
      )}
    </div>
  );
}

function Screen({ number, title, hint, required, children }: { number?: number; title: string; hint?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-4">
      <span className="mt-2 grid h-6 min-w-6 place-items-center rounded bg-rose px-1 font-detail text-[12px] font-semibold text-white" style={{ visibility: number ? "visible" : "hidden" }}>
        {number}
      </span>
      <div>
        <h1 className="font-heading text-[28px] font-semibold leading-tight tracking-heading text-rose sm:text-[36px]">
          {title}
          {required && <span className="text-rose/60">*</span>}
        </h1>
        {hint && <p className="mt-2 font-detail text-[16px] font-medium italic text-ink/70">{hint}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

function Choice({ active, onClick, keyHint, className = "", children }: { active: boolean; onClick: () => void; keyHint?: string; className?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 rounded-md border px-3 py-3 text-left font-detail text-[16px] font-medium transition-all duration-300 ease-out ${
        active ? "border-rose bg-rose text-white shadow-[0_0_0_3px_rgba(176,58,106,0.2)]" : "border-ink/15 bg-petal/60 hover:border-rose hover:bg-petal"
      } ${className}`}
    >
      {keyHint && <span className={`grid h-6 w-6 shrink-0 place-items-center rounded border text-[12px] font-semibold ${active ? "border-white/60" : "border-ink/30 bg-white"}`}>{keyHint}</span>}
      {children}
    </button>
  );
}

function OkButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} className="btn-primary rounded-md px-7 py-3 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
      {label}
    </button>
  );
}

function Chevron({ up = false }: { up?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={up ? "rotate-180" : ""} aria-hidden>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
