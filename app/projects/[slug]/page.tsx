import type { Metadata } from 'next';
import Link from '@/components/Link';
import { AgentGraph } from '@/components/AgentGraph';
import { CardLabels } from '@/components/CardLabels';
import { projects } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
const find = async (params: Props['params']) => { const { slug } = await params; return projects.find((p) => p.slug === slug)!; };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const p = await find(params); return { title: p.title, description: p.summary }; }

export default async function ProjectPage({ params }: Props) {
  const p = await find(params);
  return (
    <article className="wrap page prose">
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <p className="dim">{p.context} {p.source && <a href={p.source}>{p.sourceLabel ?? 'View the source on GitHub'}</a>}</p>
      {p.slug === 'support-agent' && <AgentGraph />}
      {p.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((t) => <p key={t}>{t}</p>)}
          {s.figure === 'labels' && <CardLabels />}
          {s.table && <table><thead><tr>{s.table[0].map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{s.table.slice(1).map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table>}
        </section>
      ))}
      <p className="more"><Link href="/projects/">All projects</Link></p>
    </article>
  );
}
