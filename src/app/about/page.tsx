import type { Metadata } from 'next';
import { ArrowRight, Check, Info, Phone } from 'lucide-react';
import Link from 'next/link';
import { ABOUT_CONTENT, HOSPITAL_INFO, UNVERIFIED_RECORDS_NOTE } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Keerthi Hospitals in Fasalwadi, Sangareddy—our patient-first philosophy, clean infrastructure, and mission.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
            About Keerthi Hospitals
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
            {ABOUT_CONTENT.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 rounded-2xl border border-[#d9e1eb] bg-white p-7 sm:p-10 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-[#0d1b2a]">
              Our Story &amp; Care Philosophy
            </h2>
            {ABOUT_CONTENT.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-[#3b4c61]">
                {p}
              </p>
            ))}

            <div className="border-t border-[#e5ebf2] pt-6">
              <h3 className="text-base font-bold text-[#0d1b2a]">Core Commitments</h3>
              <ul className="mt-4 space-y-3">
                {ABOUT_CONTENT.pillars.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-3 text-sm font-medium text-[#0d1b2a]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eaf3fb] text-[#0a66a6]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {pillar}
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="rounded-xl bg-[#0c1b2c] p-6 text-white">
              <p className="font-serif-editorial text-lg leading-relaxed italic text-[#e5eef7]">
                &ldquo;{ABOUT_CONTENT.mission}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-medium text-[#86cbff]">
                Hospital Mission Statement &middot; Keerthi Hospitals, Sangareddy
              </footer>
            </blockquote>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-[#d9e1eb] bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/facility/hospital-building.webp"
                  alt="Keerthi Hospitals exterior building in Fasalwadi, Sangareddy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm font-medium text-[#0d1b2a]">
                Keerthi Hospitals campus near Fasalwadi X Roads, Sangareddy
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#d9e1eb] bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/facility/hospital-entrance.webp"
                  alt="Main glass entrance doors and clean corridor at Keerthi Hospitals"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm font-medium text-[#0d1b2a]">
                Main entrance doors and inpatient corridor
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Verification & Factual Transparency Record */}
        <section className="mt-14 rounded-2xl border border-[#cde0f0] bg-white p-7 sm:p-9">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0a66a6]" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-bold text-[#0d1b2a]">
                Hospital Information &amp; Verification Transparency
              </h2>
              <p className="mt-1 text-sm text-[#3b4c61]">
                Every medical claim, service, address, and review on this website comes
                strictly from verified Keerthi Hospitals records. Pending items are listed
                openly rather than assumed:
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {UNVERIFIED_RECORDS_NOTE.map((item) => (
              <div
                key={item.area}
                className="rounded-xl border border-[#e3eaf2] bg-[#f8fafc] p-5"
              >
                <p className="text-xs font-semibold text-[#0a66a6]">{item.status}</p>
                <h3 className="mt-1 text-base font-bold text-[#0d1b2a]">{item.area}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#3b4c61]">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0c1b2c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#17304d]"
            >
              View Doctors Directory Status
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="font-mono-spec inline-flex items-center gap-2 rounded-lg border border-[#cad5e2] px-4 py-2.5 text-sm font-semibold text-[#0d1b2a] hover:border-[#0a66a6]"
            >
              <Phone className="h-4 w-4 text-[#0a66a6]" aria-hidden="true" />
              {HOSPITAL_INFO.phoneDisplay}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
