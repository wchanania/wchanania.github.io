import type { Metadata } from 'next';
import { PrintButton } from '@/components/PrintButton';
import { education, jobs, site } from '@/lib/content';
export const metadata: Metadata = { title: 'Resume' };
export default () => (
  <article className="wrap page resume">
    <header><div><h1>{site.name}</h1><p className="dim">Customer success engineering, integrations, automation, and AI</p>
      <p className="links"><a href={site.linkedin}>linkedin.com/in/will-chanania</a><a href={site.github}>github.com/wchanania</a></p></div><PrintButton /></header>
    <h2>Experience</h2>
    {jobs.flatMap((j) => j.roles.map((r) => (
      <section key={j.slug + r.title}><h3>{r.title}, {j.company} <span className="when">{r.dates}</span></h3><ul>{r.points.map((p) => <li key={p.h}>{p.t}</li>)}</ul></section>
    )))}
    <h2>Education</h2>
    {education.map((e) => <p key={e.school}><strong>{e.school}.</strong> {e.detail}.</p>)}
  </article>
);
