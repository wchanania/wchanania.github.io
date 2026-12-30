'use client';
import HCaptcha from '@hcaptcha/react-hcaptcha';
import { useRef, useState, type FormEvent } from 'react';
import { looksLikePitch } from '@/lib/spam';

// Web3Forms' shared hCaptcha key. Web3Forms checks the answer on its side once
// hCaptcha is chosen as the form's Block Spam option at app.web3forms.com.
const SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

export function ContactForm() {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState('');
  const captcha = useRef<HCaptcha>(null);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (looksLikePitch(String(data.get('message')))) {
      setStatus('This reads like a sales pitch, so it wasn’t sent. If it isn’t one, reach me on LinkedIn.');
      return;
    }
    if (!token) { setStatus('Check the “I am human” box, then send your message.'); return; }
    data.set('h-captcha-response', token);
    setBusy(true); setStatus('Sending…');
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); setStatus('Message sent. I’ll reply by email.');
    } catch { setStatus('Your message wasn’t sent. Check your connection and try again, or reach me on LinkedIn.'); }
    // Each answer works once.
    captcha.current?.resetCaptcha(); setToken('');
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
      <div className="captcha">
        <HCaptcha ref={captcha} sitekey={SITEKEY} theme="dark" reCaptchaCompat={false} sentry={false}
          onVerify={(t) => { setToken(t); setStatus(''); }} onExpire={() => setToken('')}
          onError={(e) => { setToken(''); if (!e?.toString().startsWith('challenge-')) setStatus('The spam check didn’t load. Turn off any blocker and reload, or reach me on LinkedIn.'); }} />
      </div>
      <button type="submit" className="btn" disabled={busy}>Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
