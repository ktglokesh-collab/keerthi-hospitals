'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HOSPITAL_INFO } from '@/data/hospital';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/about', label: 'About' },
  { href: '/patient-info', label: 'Patient Info' },
  { href: '/contact', label: 'Contact' },
];

export function InnerHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#dde4ee] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src={HOSPITAL_INFO.logoSrc}
              alt="Keerthi Hospitals emblem"
              width={40}
              height={32}
              className="h-8 w-auto object-contain"
            />
            <span className="text-sm font-bold tracking-tight text-[#0d1b2a] sm:text-base">
              Keerthi Hospitals
            </span>
          </Link>
          <Link
            href="/"
            className="hidden rounded-full border border-[#d9e1eb] px-3 py-1 text-xs font-medium text-[#3b4c61] hover:border-[#0a66a6] hover:text-[#0a66a6] xl:inline-flex"
          >
            Cinema Tour
          </Link>
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#eaf3fb] text-[#0a66a6]'
                    : 'text-[#3b4c61] hover:bg-[#f2f5f9] hover:text-[#0d1b2a]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="hidden items-center gap-1.5 text-xs font-semibold text-[#0d1b2a] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#c8232c]" aria-hidden="true" />
            <span className="font-mono-spec">{HOSPITAL_INFO.phoneDisplay}</span>
          </a>
          <Link
            href="/appointments"
            className="hidden rounded-lg bg-[#0a66a6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#085186] sm:inline-flex"
          >
            Request Appointment
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="inner-mobile-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d9e1eb] text-[#0d1b2a] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="inner-mobile-drawer"
          className="border-t border-[#e4eaf1] bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-medium text-[#0d1b2a]">
              Cinema Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  pathname === item.href ? 'bg-[#eaf3fb] text-[#0a66a6]' : 'text-[#0d1b2a]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/testimonials"
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#0d1b2a]"
            >
              Patient Stories
            </Link>
          </nav>
          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#e4eaf1] pt-3 sm:grid-cols-2">
            <Link
              href="/appointments"
              className="inline-flex items-center justify-center rounded-lg bg-[#0a66a6] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Request Appointment
            </Link>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="font-mono-spec inline-flex items-center justify-center gap-2 rounded-lg border border-[#d9e1eb] px-4 py-2.5 text-sm font-semibold text-[#0d1b2a]"
            >
              <Phone className="h-4 w-4 text-[#0a66a6]" aria-hidden="true" />
              {HOSPITAL_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
