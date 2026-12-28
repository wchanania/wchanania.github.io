// The site's only server code: a small function that holds the API key and
// streams Claude's answers. Runs on Cloudflare Workers.
import Anthropic from '@anthropic-ai/sdk';
import { chatPrompt, triagePrompt } from '../lib/prompt.ts';

type RateLimit = { limit(options: { key: string }): Promise<{ success: boolean }> };
type Env = { PER_VISITOR: RateLimit; EVERYONE: RateLimit; ANTHROPIC_API_KEY: string; ALLOWED_ORIGINS: string; MODEL?: string; ANTHROPIC_BASE_URL?: string };
type Message = { role: 'user' | 'assistant'; content: string };

// Per-minute limits live in wrangler.toml. This hourly one is only a rough extra
// check, because each running copy of the function keeps its own count.
const LIMIT = 20;
const seen = new Map<string, number[]>();

function overLimit(ip: string) {
  const now = Date.now();
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  const over = recent.length >= LIMIT;
  if (!over) recent.push(now);
  if (seen.size > 5000) seen.clear();
  seen.set(ip, recent);
  return over;
}

function valid(body: unknown): body is { mode: 'chat' | 'triage'; messages: Message[] } {
  const b = body as { mode?: unknown; messages?: unknown };
  if (!b || (b.mode !== 'chat' && b.mode !== 'triage') || !Array.isArray(b.messages)) return false;
  const m = b.messages as Message[];
  return m.length % 2 === 1 && m.length <= (b.mode === 'triage' ? 1 : 15)
    && m.every((x, i) => x?.role === (i % 2 ? 'assistant' : 'user') && typeof x.content === 'string' && x.content.trim() !== '' && x.content.length <= 6000);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin') ?? '';
    if (!env.ALLOWED_ORIGINS.split(',').includes(origin)) return new Response('Forbidden', { status: 403 });
    const headers = { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST', vary: 'origin' };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return new Response('Use POST', { status: 405, headers });

    const body: unknown = await request.json().catch(() => null);
    if (!valid(body)) return new Response('Bad request', { status: 400, headers });
    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    const allowed = !overLimit(ip) && (await env.PER_VISITOR.limit({ key: ip })).success && (await env.EVERYONE.limit({ key: 'all' })).success;
    if (!allowed) return new Response('Too many questions', { status: 429, headers });

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL });
    const model = env.MODEL ?? 'claude-opus-5-6';
    const stream = client.beta.messages.stream({
      model,
      max_tokens: 4000, // answers are short; this caps the cost of any one question
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: body.mode === 'chat' ? chatPrompt : triagePrompt, cache_control: { type: 'ephemeral' } }],
      messages: body.messages,
      // Haiku has no server-side fallback.
      ...(model.includes('haiku') ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }),
    }, { signal: request.signal });

    const encoder = new TextEncoder();
    const out = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') controller.enqueue(encoder.encode(event.delta.text));
            if (event.type === 'message_delta' && event.delta.stop_reason === 'refusal') controller.enqueue(encoder.encode('I can’t help with that one. Ask me about Will’s work instead.'));
          }
          controller.close();
        } catch (e) {
          console.error(e instanceof Anthropic.APIError ? `Claude API ${e.status}` : e);
          controller.error(e);
        }
      },
      cancel() { stream.abort(); },
    });
    return new Response(out, { headers: { ...headers, 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  },
};
