import type { Metadata } from 'next';
import Link from 'next/link';
import { FacilityGallery } from '@/components/FacilityGallery';
import { FACILITY_PHOTOS } from '@/data/hospital';

export const metadata: Metadata = {
  title: 'Infrastructure & Gallery',
  description:
    'Photographs of Keerthi Hospitals infrastructure, reception, entrance, CT Scan, Digital X-Ray, and ICU ward in Sangareddy.',
};

export default function GalleryPage() {
  return (
    <div className="bg-[#f6f8fb] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0d1b2a] sm:text-5xl">
              Infrastructure &amp; Gallery
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#3b4c61]">
              A verified visual glimpse of our Fasalwadi hospital exterior,
              reception, diagnostic imaging suites, and emergency ward.
            </p>
          </div>
          <Link
            href="/facilities"
            className="text-sm font-semibold text-[#0a66a6] underline-offset-4 hover:underline"
          >
            Watch Environment Walkthrough Video &rarr;
          </Link>
        </div>

        <div className="mt-10">
          <FacilityGallery photos={FACILITY_PHOTOS} />
        </div>
      </div>
    </div>
  );
}
