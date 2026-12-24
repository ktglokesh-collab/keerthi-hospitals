import type { Metadata } from 'next';
import { ArrowRight, Car, Clock, FileCheck2, Phone } from 'lucide-react';
import Link from 'next/link';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FAQS, HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Patient Information & FAQs',
  description:
    'Visiting guidance, 24x7 emergency access, parking, and frequently asked questions for patients visiting Keerthi Hospitals, Sangareddy.',
};

export default function PatientInfoPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
            Patient Information &amp; Visit Guide
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
            Practical guidance before you visit our Fasalwadi campus, plus clear
            answers on appointment requests, diagnostics, and 24x7 emergency access.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#d9e1eb] bg-white p-6">
            <Clock className="h-6 w-6 text-[#1c7c5c]" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-[#0d1b2a]">
              {HOSPITAL_INFO.timingsFull}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
              Emergency &amp; trauma intake remains open 24 hours a day. Call{' '}
              <a href={HOSPITAL_INFO.phoneHref} className="font-mono-spec font-semibold text-[#0a66a6] underline">
                {HOSPITAL_INFO.phoneDisplay}
              </a>{' '}
              for specialist OPD consultation timings.
            </p>
          </div>

          <div className="rounded-2xl border border-[#d9e1eb] bg-white p-6">
            <Car className="h-6 w-6 text-[#0a66a6]" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-[#0d1b2a]">
              Arrival &amp; Campus Parking
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
              Located near Fasalwadi X Roads in peaceful surroundings with dedicated
              vehicle parking on campus as noted by visiting families.
            </p>
          </div>

          <div className="rounded-2xl border border-[#d9e1eb] bg-white p-6">
            <FileCheck2 className="h-6 w-6 text-[#0a66a6]" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-[#0d1b2a]">
              What to Bring In Person
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
              Carry previous prescriptions, diagnostic films, and ID directly to your
              doctor consultation—do not submit medical records through online forms.
            </p>
          </div>
        </div>

        <section className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#0d1b2a] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3b4c61]">
              Have a question not answered here? Call our desk at{' '}
              <a href={HOSPITAL_INFO.phoneHref} className="font-mono-spec font-semibold text-[#0a66a6] underline">
                {HOSPITAL_INFO.phoneDisplay}
              </a>{' '}
              or send a non-clinical callback enquiry.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0a66a6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#085186]"
              >
                Request Appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="font-mono-spec inline-flex items-center gap-2 rounded-lg border border-[#cad5e2] bg-white px-4 py-2.5 text-sm font-semibold text-[#0d1b2a]"
              >
                <Phone className="h-4 w-4 text-[#c8232c]" aria-hidden="true" />
                Call Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS} />
          </div>
        </section>
      </div>
    </div>
  );
}
