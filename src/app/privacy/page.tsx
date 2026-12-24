import type { Metadata } from 'next';
import Link from 'next/link';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Privacy & Data Handling Policy',
  description:
    'How Keerthi Hospitals handles appointment requests, enquiry data minimization, and medical confidentiality.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
          Privacy &amp; Enquiry Notice
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
          How contact details submitted on this website are used and how we protect
          patient clinical privacy.
        </p>

        <div className="mt-10 space-y-8 rounded-2xl border border-[#d9e1eb] bg-white p-7 sm:p-10">
          <section>
            <h2 className="text-xl font-bold text-[#0d1b2a]">
              1. Minimal Enquiry Information
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
              Our appointment and contact forms request only the basic details needed
              to arrange a callback: contact name, telephone number, department of
              interest, and preferred callback window. Forms submit via POST rather than
              exposing personal fields in browser URLs.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0d1b2a]">
              2. No Collection of Medical Records Online
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
              We intentionally do not ask for or accept diagnostic reports, lab files,
              symptoms, or medical history through public web forms. Please bring
              medical documents directly to your in-person doctor consultation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0d1b2a]">
              3. Appointment Requests vs. Confirmed Bookings
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
              Submitting an online appointment request does not create an automatic
              confirmed slot. A member of our hospital desk will follow up via phone
              at {HOSPITAL_INFO.phoneDisplay} to confirm availability.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0d1b2a]">
              4. Third-Party Embeds &amp; Links
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3b4c61]">
              The Contact &amp; Directions page includes an interactive Google Maps
              embed and external links to Google Maps and our official Instagram profile
              (@keerthihospitals_). Those external services operate under their own
              respective privacy terms.
            </p>
          </section>

          <div className="border-t border-[#e5ebf2] pt-6">
            <Link
              href="/contact"
              className="text-sm font-semibold text-[#0a66a6] underline-offset-4 hover:underline"
            >
              Return to Contact &amp; Directions &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
