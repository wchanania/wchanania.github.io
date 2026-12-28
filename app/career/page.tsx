import type { Metadata } from 'next';
import { CareerList } from '@/components/Lists';
export const metadata: Metadata = { title: 'Career' };
export default () => (
  <article className="wrap page"><h1>Career</h1><p className="lead">I’ve worked directly with customers in every role, from web hosting customers to law firm partners to enterprise clients.</p><CareerList /></article>
);
