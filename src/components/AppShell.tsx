'use client';

import { usePathname } from 'next/navigation';
import { InnerHeader } from '@/components/InnerHeader';
import { SiteFooter } from '@/components/SiteFooter';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  if (isHome) {
    return (
      <div className="min-h-screen">
        <main id="main-content">{children}</main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <InnerHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
