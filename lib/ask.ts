import { chatPrompt, triagePrompt } from './prompt.ts';

export type Message = { role: 'user' | 'assistant'; content: string };
export type Mode = 'chat' | 'triage';
type Sample = (input: Message[], opts: object) => Promise<{ text: string }>;
declare global { interface Window { claude?: { use(name: string): Promise<unknown> } } }

const API = process.env.NEXT_PUBLIC_CHAT_URL;
const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === '1';

// Streams an answer. onText gets the whole answer so far.
export async function ask(mode: Mode, messages: Message[], onText: (text: string) => void, signal: AbortSignal): Promise<void> {
  if (PREVIEW) {
    // In the private preview, Claude answers through the viewer's own account.
    const sample = (await window.claude?.use('sample')) as Sample | null | undefined;
    if (!sample) throw new Error('unavailable');
    const [first, ...rest] = messages;
    const system = mode === 'chat' ? chatPrompt : triagePrompt;
    const { text } = await sample([{ role: 'user', content: `${system}\n\nVisitor's message:\n${first.content}` }, ...rest], { cache: false, signal, onText: (e: { text: string }) => onText(e.text) });
    onText(text);
    return;
  }
  if (!API) throw new Error('unavailable');
  const res = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode, messages }), signal });
  if (res.status === 429) throw new Error('busy');
  if (!res.ok || !res.body) throw new Error('failed');
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += value;
    onText(text);
  }
  if (!text) throw new Error('failed');
}

export const explain = (e: unknown) =>
  e instanceof Error && e.message === 'busy' ? 'The assistant is getting a lot of questions. Try again in a few minutes.' : 'The assistant can’t be reached right now. The rest of the site has the same information.';
