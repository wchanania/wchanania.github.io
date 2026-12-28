import type { Metadata } from 'next';
import { ProjectList } from '@/components/Lists';
export const metadata: Metadata = { title: 'Projects' };
export default () => (
  <article className="wrap page"><h1>Projects</h1><p className="lead">A trading card platform I run, tools I’ve built at work, and team projects from my master’s program.</p><ProjectList /></article>
);
