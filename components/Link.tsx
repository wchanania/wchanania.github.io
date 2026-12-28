'use client';
import NextLink from 'next/link';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

// The private preview is served from a subfolder, so its links resolve against
// the folder named in <html data-base>. The real site uses Next's own link.
function PreviewLink({ href, onClick, ...rest }: Props) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const base = document.documentElement.dataset.base;
    if (base === undefined || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const [path, hash] = href.split('#');
    location.href = `${base}${path.slice(1)}index.html${hash ? `#${hash}` : ''}`;
  };
  return <a href={href} onClick={go} {...rest} />;
}

export default process.env.NEXT_PUBLIC_PREVIEW === '1' ? PreviewLink : (NextLink as unknown as typeof PreviewLink);
