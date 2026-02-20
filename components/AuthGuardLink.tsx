'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface AuthGuardLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export default function AuthGuardLink({ href, children, className }: AuthGuardLinkProps) {
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
