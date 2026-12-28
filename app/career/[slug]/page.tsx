import type { Metadata } from 'next';
import Link from '@/components/Link';
import { jobs } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => jobs.map(({ slug }) => ({ slug }));
const find = async (params: Props['params']) => { const { slug } = await params; return jobs.find((j) => j.slug === slug)!; };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const j = await find(params); return { title: j.company, description: j.summary }; }

export default async function JobPage({ params }: Props) {
  const job = await find(params);
  return (
    <article className="wrap page">
      <h1>{job.company}</h1>
      <p className="lead">{job.summary}</p>
      {job.roles.map((r) => (
        <section key={r.title} className="role">
          <header><h2>{r.title}</h2><p className="when">{r.dates}</p></header>
          <dl>{r.points.map((p) => <div key={p.h} id={p.id}><dt>{p.h}</dt><dd>{p.t}</dd></div>)}</dl>
        </section>
      ))}
      <p className="more"><Link href="/career/">All roles</Link></p>
    </article>
  );
}
