import type { Metadata } from 'next';
import { ProjectList } from '@/components/Lists';
export const metadata: Metadata = { title: 'Projects' };
export default () => (
  <article className="wrap page"><h1>Projects</h1><p className="lead">Tools I’ve built at work, and team projects from my master’s program that you can read on GitHub.</p><ProjectList /></article>
);
