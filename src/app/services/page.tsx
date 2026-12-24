import type { Metadata } from 'next';
import { ArrowRight, Check, Phone } from 'lucide-react';
import Link from 'next/link';
import { HOSPITAL_INFO, SERVICES } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Medical Services',
  description:
    'Explore General Medicine, 24x7 Emergency & Trauma, General Surgery, Maternity & Child Care, Diagnostics, and Orthopedics at Keerthi Hospitals, Sangareddy.',
};

export default function ServicesPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#d9e1eb] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
              Medical Specialties &amp; Services
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
              Six multispeciality departments serving patients and families in
              Sangareddy with accessible, affordable treatment under one roof.
            </p>
          </div>
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0c1b2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#17304d]"
          >
            <Phone className="h-4 w-4 text-[#6ae2b6]" aria-hidden="true" />
            <span>
              24x7 Emergency: <span className="font-mono-spec">{HOSPITAL_INFO.phoneDisplay}</span>
            </span>
          </a>
        </div>

        {/* Quick jump chips */}
        <nav
          aria-label="Jump to service department"
          className="mt-6 flex flex-wrap gap-2"
        >
          {SERVICES.map((svc) => (
            <a
              key={svc.id}
              href={`#${svc.id}`}
              className="rounded-full border border-[#d9e1eb] bg-white px-4 py-2 text-xs font-semibold text-[#0d1b2a] transition-colors hover:border-[#0a66a6] hover:text-[#0a66a6]"
            >
              {svc.title}
            </a>
          ))}
        </nav>

        <div className="mt-10 space-y-8">
          {SERVICES.map((svc) => (
            <section
              key={svc.id}
              id={svc.id}
              className="scroll-mt-28 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#d9e1eb] bg-white lg:grid-cols-12"
            >
              <div className="p-7 sm:p-9 lg:col-span-8">
                <h2 className="text-2xl font-bold tracking-tight text-[#0d1b2a] sm:text-3xl">
                  {svc.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3b4c61]">
                  {svc.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {svc.careFocus.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#25364a]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1c7c5c]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {svc.id === 'emergency-trauma' ? (
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a91c24]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call {HOSPITAL_INFO.phoneDisplay} (24x7)
                    </a>
                  ) : (
                    <Link
                      href={`/appointments?service=${encodeURIComponent(svc.title)}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0a66a6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#085186]"
                    >
                      {svc.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  <Link
                    href="/doctors"
                    className="rounded-lg border border-[#d9e1eb] px-4 py-2.5 text-sm font-medium text-[#0d1b2a] hover:border-[#0a66a6]"
                  >
                    Check Doctor Schedule via Desk
                  </Link>
                </div>
              </div>

              {svc.facilityImage && (
                <div className="relative min-h-[220px] border-t border-[#e5ebf2] bg-[#ebf0f6] lg:col-span-4 lg:border-l lg:border-t-0">
                  <img
                    src={svc.facilityImage}
                    alt={`${svc.title} environment at Keerthi Hospitals`}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
