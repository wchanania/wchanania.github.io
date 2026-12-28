'use client';
import { useState, type FormEvent } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setStatus('Sending…');
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); setStatus('Message sent. I’ll reply by email.');
    } catch { setStatus('Your message wasn’t sent. Check your connection and try again, or reach me on LinkedIn.'); }
    setBusy(false);
  }
  return (
    <form className="contact" action="https://api.web3forms.com/submit" method="POST" onSubmit={submit}>
      <input type="hidden" name="access_key" value="c98a177c-7fd0-49c7-bc1b-79e72b9a8e01" />
      <input type="hidden" name="from_name" value="willchanania.com" />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
      <label htmlFor="c-name">Name</label><input id="c-name" name="Name" autoComplete="name" required />
      <label htmlFor="c-email">Email</label><input id="c-email" type="email" name="email" autoComplete="email" required />
      <label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" rows={6} required />
      <button type="submit" className="btn" disabled={busy}>Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
