'use client';

import type React from 'react';

import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();
  const isAuthRoute = pathname.startsWith('/auth');

  return (
    <>
      {!isAuthRoute && <Navbar />}
      <main className={!isAuthRoute ? 'pt-16' : ''}>{children}</main>
      {!isAuthRoute && <Footer />}
    </>
  );
}
