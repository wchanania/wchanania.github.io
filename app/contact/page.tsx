import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
export const metadata: Metadata = { title: 'Contact' };
export default () => (
  <article className="wrap page"><h1>Contact</h1><p className="lead">Tell me what you’re working on. Your message goes straight to my inbox.</p><ContactForm /></article>
);
