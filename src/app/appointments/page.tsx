import type { Metadata } from 'next';
import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { EnquiryForm } from '@/components/EnquiryForm';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Request Appointment',
  description:
    'Request an OPD consultation or specialist callback from Keerthi Hospitals, Sangareddy. For urgent 24x7 emergencies, call 084650 00939.',
};

interface AppointmentsPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function AppointmentsPage({ searchParams }: AppointmentsPageProps) {
  const params = await searchParams;
  const initialService = typeof params?.service === 'string' ? params.service : '';

  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
            Request an Appointment
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
            Share your preferred department and callback window. Our desk will call
            you back to confirm specialist availability and visit timing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#d9e1eb] bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#0d1b2a]">
              Consultation Callback Request
            </h2>
            <p className="mt-1 text-sm text-[#5a6c82]">
              Only essential contact details are requested—no medical records needed.
            </p>
            <div className="mt-6">
              <EnquiryForm mode="appointment" initialDepartment={initialService} />
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-[#0c1b2c] p-6 text-white sm:p-7">
              <h2 className="text-lg font-bold">Need Immediate Emergency Care?</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#c6d4e3]">
                Do not wait for an appointment callback during a medical emergency.
                Contact our 24x7 emergency desk or visit Fasalwadi directly.
              </p>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#a91c24]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>
                  Call <span className="font-mono-spec">{HOSPITAL_INFO.phoneDisplay}</span> Now
                </span>
              </a>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#d9e1eb] bg-white p-6">
              <h3 className="text-base font-bold text-[#0d1b2a]">Visit Details</h3>
              <div className="flex items-start gap-3 text-sm text-[#3b4c61]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0a66a6]" aria-hidden="true" />
                <span>{HOSPITAL_INFO.addressFull}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#3b4c61]">
                <Clock className="h-4 w-4 shrink-0 text-[#1c7c5c]" aria-hidden="true" />
                <span>{HOSPITAL_INFO.timingsFull}</span>
              </div>
              <div className="flex items-start gap-3 border-t border-[#e5ebf2] pt-4 text-xs leading-relaxed text-[#5a6c82]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1c7c5c]" aria-hidden="true" />
                <span>
                  Read our{' '}
                  <Link href="/privacy" className="font-semibold text-[#0a66a6] underline">
                    Privacy Notice
                  </Link>{' '}
                  for how callback requests are handled.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
