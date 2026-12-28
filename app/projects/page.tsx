import type { Metadata } from 'next';
import { ProjectList } from '@/components/Lists';
export const metadata: Metadata = { title: 'Projects' };
export default () => (
  <article className="wrap page"><h1>Projects</h1><p className="lead">Tools I’ve built for clients and the teams that support them, a trading card platform I run, and projects from my master’s program.</p><ProjectList /></article>
);
