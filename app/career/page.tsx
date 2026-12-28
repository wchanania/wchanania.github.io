import type { Metadata } from 'next';
import { CareerList } from '@/components/Lists';
export const metadata: Metadata = { title: 'Career' };
export default () => (
  <article className="wrap page"><h1>Career</h1><p className="lead">From repairing Linux servers to leading integration strategy.</p><CareerList /></article>
);
