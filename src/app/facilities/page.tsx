import type { Metadata } from 'next';
import { ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';
import { FacilityGallery } from '@/components/FacilityGallery';
import { VideoShowcase } from '@/components/VideoShowcase';
import { FACILITY_PHOTOS, HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Facilities & Campus Tour',
  description:
    'Tour Keerthi Hospitals infrastructure in Sangareddy: CT Scan suite, Digital X-Ray, ICU & Emergency Ward, Reception, and modern interior spaces.',
};

export default function FacilitiesPage() {
  return (
    <div className="bg-[#f6f8fb]">
      {/* Sequence 4: Independent HTML5 Video Showcase with Play/Pause & Speed Controls */}
      <section className="bg-[#0c1b2c] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Facilities &amp; Care Environment
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c6d4e3] sm:text-lg">
                Clean, calm interiors designed for patient comfort alongside verified
                in-house CT Scan, Digital X-Ray, and 24x7 ICU &amp; Emergency care.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0a66a6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#085186]"
              >
                Request Diagnostic / OPD Visit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="font-mono-spec inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#6ae2b6]" aria-hidden="true" />
                {HOSPITAL_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/15">
            <VideoShowcase
              mp4Src="/media/videos/atrium-walk.mp4"
              mobileMp4Src="/media/videos/atrium-walk-mobile.mp4"
              webmSrc="/media/videos/atrium-walk.webm"
              posterSrc="/media/videos/atrium-walk-poster.webp"
              title="Architectural hospital interior walkthrough film"
              allowSpeedControl={true}
              className="aspect-video w-full"
            />
          </div>
          <p className="mt-3 text-xs text-[#9fb2c8]">
            Use the video controls at bottom-right to pause or adjust playback speed
            (0.75x / 1x / 1.25x). Architectural interior concept sequence paired below
            with verified on-site hospital photography.
          </p>
        </div>
      </section>

      {/* Verified 6-Photo Hospital Infrastructure Gallery */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0d1b2a] sm:text-4xl">
              Verified On-Site Infrastructure Gallery
            </h2>
            <p className="mt-3 text-base text-[#3b4c61]">
              Actual photographs of our Fasalwadi hospital exterior, reception, main
              entrance corridor, CT scan room, Digital X-ray suite, and ICU ward. Click
              any photograph to inspect full size.
            </p>
          </div>

          <div className="mt-8">
            <FacilityGallery photos={FACILITY_PHOTOS} />
          </div>
        </div>
      </section>
    </div>
  );
}
