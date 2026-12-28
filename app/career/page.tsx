import type { Metadata } from 'next';
import { CareerList } from '@/components/Lists';
export const metadata: Metadata = { title: 'Career' };
export default () => (
  <article className="wrap page"><h1>Career</h1><p className="lead">Every job I’ve had has been about helping customers. They’ve just changed over time: website owners, law firm partners, and now enterprise clients.</p><CareerList /></article>
);
