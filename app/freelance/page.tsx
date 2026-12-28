import type { Metadata } from 'next';
import Link from '@/components/Link';
export const metadata: Metadata = { title: 'Freelance', description: 'Upstart IT, Will Chanania’s freelance practice, builds and maintains websites and IT for small businesses.' };
const SITES = [
  ['edenfarmsllc.png', 'Eden Farms', 'rows of flowers outside the garden center'],
  ['joeb_moore.png', 'Joeb Moore & Partners', 'large architectural type'],
  ['central_jersey.png', 'Central Jersey Trucking & Rigging', 'a tank being lifted by crane'],
  ['revitalser.png', 'Revitalser', 'people on treadmills, with text in Spanish'],
];
export default () => (
  <article className="wrap page">
    <h1>Freelance</h1>
    <p className="lead">Through Upstart IT, I’ve built and looked after websites and technology for small businesses since 2016.</p>
    <ul className="shots">{SITES.map(([file, name, shows]) => <li key={file}><img src={`/img/${file}`} width={600} height={342} loading="lazy" alt={`${name} home page, showing ${shows}`} /><span>{name}</span></li>)}</ul>
    <h2>What I can help with</h2>
    <p className="dim">Full-stack web development, networking, hardware, and application support, including hosting, WordPress, databases, and phone systems.</p>
    <p><Link className="btn" href="/contact/">Ask about a project</Link></p>
  </article>
);
