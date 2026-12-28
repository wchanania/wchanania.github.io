import Link from '@/components/Link';
import { featured, jobs } from '@/lib/content';

export const CareerList = () => (
  <ol className="jobs">{jobs.map((j) => (
    <li key={j.slug}><Link href={`/career/${j.slug}/`}><span className="when">{j.dates}</span><span><strong>{j.headline}</strong><span className="dim">{j.company}</span></span></Link></li>
  ))}</ol>
);

export const ProjectList = () => (
  <div className="projects">{featured.map((p) => (
    <Link key={p.title} href={p.href}>
      <h3>{p.title} <span className="dim">{p.where}</span></h3>
      <p>{p.text}</p>
      <p className="result">{p.result}</p>
      <p className="tech">{p.tech.join(', ')}</p>
    </Link>
  ))}</div>
);
