import type { Metadata } from 'next';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { EnquiryForm } from '@/components/EnquiryForm';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Contact & Directions',
  description:
    'Contact Keerthi Hospitals in Fasalwadi, Sangareddy. Call 084650 00939 (Open 24 Hours) or get Google Maps directions.',
};

export default function ContactPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
            Contact &amp; Directions
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
            We are open 24 hours a day, 7 days a week near Fasalwadi X Roads,
            Sangareddy.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-2xl border border-[#d9e1eb] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#0d1b2a]">Get in Touch</h2>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0a66a6]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0d1b2a]">Hospital Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3b4c61]">
                    {HOSPITAL_INFO.addressFull}
                  </p>
                  <a
                    href={HOSPITAL_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0a66a6] underline-offset-4 hover:underline"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#e5ebf2] pt-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#c8232c]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0d1b2a]">24x7 Telephone</h3>
                  <a
                    href={HOSPITAL_INFO.phoneHref}
                    className="font-mono-spec mt-1 inline-block text-lg font-bold text-[#0a66a6] underline-offset-4 hover:underline"
                  >
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#e5ebf2] pt-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#1c7c5c]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0d1b2a]">Timings</h3>
                  <p className="mt-1 text-sm text-[#3b4c61]">{HOSPITAL_INFO.timingsFull}</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#d9e1eb] bg-white">
              <div className="border-b border-[#e5ebf2] px-5 py-3.5">
                <h2 className="text-sm font-bold text-[#0d1b2a]">
                  Campus Location Map (Fasalwadi, Sangareddy)
                </h2>
                <p className="font-mono-spec mt-0.5 text-xs text-[#5a6c82]">
                  17.6269° N, 77.9649° E &middot; J4G9+84H
                </p>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[#e6edf5]">
                <iframe
                  title="Keerthi Hospitals Location Map in Fasalwadi, Sangareddy"
                  src={HOSPITAL_INFO.mapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between gap-3 bg-[#f8fafc] px-5 py-3 text-xs text-[#3b4c61]">
                <span>Near Fasalwadi X Roads, Sangareddy Mandal</span>
                <a
                  href={HOSPITAL_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0a66a6] hover:underline"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d9e1eb] bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#0d1b2a]">Send an Enquiry</h2>
            <p className="mt-1 text-sm text-[#5a6c82]">
              Secure callback request—our desk responds directly by phone.
            </p>
            <div className="mt-6">
              <EnquiryForm mode="contact" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
