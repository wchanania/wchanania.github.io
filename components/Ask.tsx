'use client';
import Link from '@/components/Link';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ask, explain, type Message } from '@/lib/ask';
import { pages } from '@/lib/content';

const SUGGESTIONS = ['What has Will built with AI?', 'How does the support agent work?', 'Where has Will saved money?'];
type Turn = Message & { failed?: boolean };
const Ctx = createContext<(question?: string) => void>(() => {});
export const useAsk = () => useContext(Ctx);

// Splits the "PAGES: ..." line off an answer, including while it is still arriving.
export function split(answer: string) {
  const at = answer.search(/\n\s*P(A(G(E(S(:.*)?)?)?)?)?$/s);
  if (at < 0) return { text: answer, links: [] as string[] };
  const found = answer.slice(at).match(/\/[a-z0-9/-]+\//g) ?? [];
  return { text: answer.slice(0, at).trimEnd(), links: [...new Set(found)].filter((p) => p in pages) };
}

export function AskProvider({ children }: { children: ReactNode }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const run = useRef<AbortController | null>(null);

  const send = useCallback(async (question: string, before: Turn[]) => {
    const q = question.trim().slice(0, 6000);
    if (!q) return;
    run.current?.abort();
    const mine = (run.current = new AbortController());
    // Failed questions stay on screen but are not sent again.
    const history: Message[] = [];
    for (let i = 0; i + 1 < before.length; i += 2) if (!before[i + 1].failed && before[i + 1].content) history.push({ role: 'user', content: before[i].content }, { role: 'assistant', content: before[i + 1].content });
    const next: Turn[] = [...before, { role: 'user', content: q }, { role: 'assistant', content: '' }];
    const answer = (content: string, failed = false) => { if (run.current === mine) setTurns([...next.slice(0, -1), { role: 'assistant', content, failed }]); };
    setTurns(next); setDraft(''); setBusy(true);
    try { await ask('chat', [...history.slice(-14), { role: 'user', content: q }], (t) => answer(t), mine.signal); }
    catch (e) { if (!mine.signal.aborted) answer(explain(e), true); }
    if (run.current === mine) setBusy(false);
  }, []);

  const open = useCallback((question?: string) => {
    if (!dialog.current?.open) dialog.current?.showModal();
    if (question) void send(question, turns);
    input.current?.focus();
  }, [send, turns]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (dialog.current?.open) dialog.current.close(); else open(); } };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [turns]);

  const submit = (e?: FormEvent) => { e?.preventDefault(); if (!busy) void send(draft, turns); };

  return (
    <Ctx value={open}>
      {children}
      <dialog ref={dialog} className="chat" aria-labelledby="chat-title" onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="chat-in">
          <header><h2 id="chat-title">Ask about my work</h2><button type="button" className="quiet" onClick={() => dialog.current?.close()}>Close</button></header>
          <div className="log" aria-live="polite" aria-busy={busy}>
            {!turns.length && <>
              <p className="dim">An AI assistant answers from what’s on this site. You can also paste a job description or a problem.</p>
              <Suggestions pick={(q) => void send(q, turns)} />
            </>}
            {turns.map((t, i) => {
              if (t.role === 'user') return <p key={i} className="you">{t.content}</p>;
              const { text, links } = split(t.content);
              return <div key={i} className={t.failed ? 'answer failed' : 'answer'}>
                {text ? <p>{text}</p> : <p className="thinking">Looking through Will’s work</p>}
                {links.length > 0 && <p className="chips">{links.map((l) => <Link key={l} href={l} onClick={() => dialog.current?.close()}>{pages[l]}</Link>)}</p>}
              </div>;
            })}
            <div ref={end} />
          </div>
          <form onSubmit={submit}>
            <label className="sr" htmlFor="chat-q">Your question</label>
            <textarea id="chat-q" ref={input} rows={1} value={draft} placeholder="Ask a question" onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit(); } }} />
            <button type="submit" disabled={busy || !draft.trim()}>Ask</button>
          </form>
          <p className="fine">Answers come from Claude and can be wrong.</p>
        </div>
      </dialog>
    </Ctx>
  );
}

function Suggestions({ pick }: { pick: (q: string) => void }) {
  return <ul className="suggest">{SUGGESTIONS.map((q) => <li key={q}><button type="button" onClick={() => pick(q)}>{q}</button></li>)}</ul>;
}

export function AskBox() {
  const open = useAsk();
  const [q, setQ] = useState('');
  return (
    <div className="askbox">
      <form onSubmit={(e) => { e.preventDefault(); open(q); setQ(''); }}>
        <label className="sr" htmlFor="hero-q">Ask about my work</label>
        <input id="hero-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about my work" autoComplete="off" />
        <button type="submit">Ask</button>
      </form>
      <Suggestions pick={open} />
    </div>
  );
}

export function AskButton() {
  const open = useAsk();
  return <button type="button" className="askbtn" onClick={() => open()}>Ask <kbd>⌘K</kbd></button>;
}
