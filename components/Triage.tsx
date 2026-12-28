'use client';
import { useRef, useState } from 'react';
import { ask, explain } from '@/lib/ask';
import { SAMPLES, triage } from '@/lib/triage';

export function Triage() {
  const [log, setLog] = useState(SAMPLES[0].log);
  const [second, setSecond] = useState<{ text: string; busy: boolean } | null>(null);
  const run = useRef<AbortController | null>(null);
  const { lines, best, errors, lastGood, firstBad } = triage(log);

  const change = (text: string) => { run.current?.abort(); setSecond(null); setLog(text); };
  const askClaude = async () => {
    const mine = (run.current = new AbortController());
    setSecond({ text: '', busy: true });
    try {
      let last = '';
      await ask('triage', [{ role: 'user', content: log.slice(0, 6000) }], (text) => { last = text; if (!mine.signal.aborted) setSecond({ text, busy: true }); }, mine.signal);
      if (!mine.signal.aborted) setSecond({ text: last, busy: false });
    } catch (e) { if (!mine.signal.aborted) setSecond({ text: explain(e), busy: false }); }
  };

  return (
    <div className="triage">
      <div className="tabs" role="group" aria-label="Sample failures">
        {SAMPLES.map((s) => <button key={s.name} type="button" aria-pressed={s.log === log} onClick={() => change(s.log)}>{s.name}</button>)}
      </div>
      <div className="bench">
        <div className="logpane">
          <label htmlFor="log">Integration log, editable</label>
          <textarea id="log" rows={12} spellCheck={false} wrap="off" value={log} onChange={(e) => change(e.target.value)} />
        </div>
        <div className="out">
          {best ? <>
            <h3>{best.rule.cause}</h3>
            {(lastGood || firstBad) && <p className="dim">{lastGood && `Last worked at ${lastGood}. `}{firstBad && `First sign of trouble at ${firstBad}.`}</p>}
            <ul className="evidence" aria-label="Evidence">{best.evidence.slice(0, 4).map((i) => <li key={i}>{lines[i].trim()}</li>)}</ul>
            <dl>
              <dt>Goes to</dt><dd>{best.rule.owner}</dd>
              <dt>Next step</dt><dd>{best.rule.next}</dd>
              <dt>Client note</dt><dd>{best.rule.note ?? 'Not needed. This can be fixed without them.'}</dd>
            </dl>
          </> : errors.length ? <><h3>No rule matches</h3><p className="dim">The rules don’t recognize this failure. Claude can take a look.</p></>
            : <><h3>No failure found</h3><p className="dim">Nothing in this log looks like an error.</p></>}
          {second ? <div className="second" aria-live="polite" aria-busy={second.busy}><h4>Claude’s read</h4><p className={second.text ? '' : 'thinking'}>{second.text || 'Reading the log'}</p></div>
            : <button type="button" className="ghost" disabled={!log.trim()} onClick={askClaude}>Get Claude’s read</button>}
        </div>
      </div>
      <p className="fine">Sample data. The building and systems are made up. Rules run in your browser; Claude only sees the log if you ask it to.</p>
    </div>
  );
}
