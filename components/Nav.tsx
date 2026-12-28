'use client';
import Link from '@/components/Link';
import { usePathname } from 'next/navigation';
import { AskButton } from './Ask';

const LINKS = [['/career/', 'Career'], ['/projects/', 'Projects'], ['/freelance/', 'Freelance'], ['/resume/', 'Resume'], ['/contact/', 'Contact']];

export function Nav() {
  const path = usePathname();
  return (
    <header className="bar"><div>
      <Link className="brand" href="/">Will Chanania</Link>
      <nav aria-label="Main">{LINKS.map(([href, name]) => <Link key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>{name}</Link>)}</nav>
      <AskButton />
    </div></header>
  );
}
