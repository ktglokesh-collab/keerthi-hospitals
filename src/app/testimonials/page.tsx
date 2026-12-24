import type { Metadata } from 'next';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import { HOSPITAL_INFO, TESTIMONIALS } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Patient Testimonials',
  description:
    'Read verified Google reviews from patients and families treated at Keerthi Hospitals, Sangareddy.',
};

export default function TestimonialsPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#d9e1eb] pb-10 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
              Patient Stories
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
              Real experiences preserved verbatim from Google reviews shared by
              patients and families at Keerthi Hospitals.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#d9e1eb] bg-white px-4 py-3 text-sm font-semibold text-[#0d1b2a]">
            <Star className="h-4 w-4 fill-[#eab308] text-[#eab308]" aria-hidden="true" />
            <span className="font-mono-spec">{HOSPITAL_INFO.rating}</span>
            <span className="font-normal text-[#5a6c82]">
              ({HOSPITAL_INFO.ratingSummary})
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#d9e1eb] bg-white p-7"
            >
              <p className="font-serif-editorial text-lg leading-relaxed text-[#0d1b2a]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3 border-t border-[#eef2f6] pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf3fb] text-xs font-bold text-[#0a66a6]">
                  {item.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0d1b2a]">{item.author}</p>
                  <p className="text-xs text-[#5a6c82]">{item.source}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#0c1b2c] p-8 text-white sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold">Why Patients Choose Keerthi Hospitals</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#c6d4e3]">
                Our patients consistently note clean, neat infrastructure, friendly
                nursing and support staff, reasonable fees, and doctors who listen
                attentively.
              </p>
            </div>
            <Link
              href="/appointments"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0a66a6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#085186]"
            >
              Request Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
