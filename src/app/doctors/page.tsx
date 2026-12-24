import type { Metadata } from 'next';
import { ArrowRight, Info, Phone, Stethoscope } from 'lucide-react';
import Link from 'next/link';
import { HOSPITAL_INFO, SERVICES } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Doctors Directory',
  description:
    'Consultation availability and verified department directory information for Keerthi Hospitals, Sangareddy.',
};

export default function DoctorsPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
            Doctors &amp; Consultation Directory
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
            Confirm specialist consultation timings directly with our 24x7 hospital
            desk before visiting.
          </p>
        </div>

        {/* Strict anti-fabrication verification notice */}
        <div className="mt-8 rounded-2xl border border-[#cde0f0] bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3.5">
            <Info className="mt-0.5 h-6 w-6 shrink-0 text-[#0a66a6]" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-bold text-[#0d1b2a]">
                Individual Doctor Roster Verification Status
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#3b4c61]">
                While Keerthi Hospitals’ published service pages confirm experienced
                physicians, surgeons, gynecologists, pediatricians, and on-duty
                emergency doctors across six specialties, individual doctor names,
                medical registration numbers, photographs, and daily OPD hours are{' '}
                <strong>not published on the hospital’s existing website</strong>. To
                maintain accuracy, we never display unverified names or stock profiles.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0a66a6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#085186]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Call <span className="font-mono-spec">{HOSPITAL_INFO.phoneDisplay}</span> for OPD Roster
                  </span>
                </a>
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#cad5e2] bg-white px-5 py-2.5 text-sm font-semibold text-[#0d1b2a] hover:border-[#0a66a6]"
                >
                  Request Specialist Callback
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-[#0d1b2a]">
          Available Clinical Departments
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((dept) => (
            <div
              key={dept.id}
              className="flex flex-col justify-between rounded-2xl border border-[#d9e1eb] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Stethoscope className="h-5 w-5 text-[#0a66a6]" aria-hidden="true" />
                  <span className="rounded-full bg-[#f2f5f9] px-2.5 py-1 text-[11px] font-medium text-[#3b4c61]">
                    OPD roster via desk
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0d1b2a]">{dept.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
                  {dept.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#e5ebf2] pt-4">
                <Link
                  href={`/appointments?service=${encodeURIComponent(dept.title)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a66a6] underline-offset-4 hover:underline"
                >
                  Request {dept.title} consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
