import Link from 'next/link';
import { Clock, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { HOSPITAL_INFO } from '@/data/hospital';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1d3147] bg-[#0c1b2c] text-[#d9e4f0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white p-1.5">
                <img
                  src={HOSPITAL_INFO.logoSrc}
                  alt="Keerthi Hospitals emblem"
                  width={36}
                  height={28}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-white">
                  {HOSPITAL_INFO.name}
                </h2>
                <p className="text-xs text-[#9fb2c8]">{HOSPITAL_INFO.motto}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b7c6d8]">
              Compassionate care with a family-like touch. Serving Sangareddy with
              dedication, 24x7 emergency readiness, and affordable multispeciality medical
              care.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={HOSPITAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/35 hover:bg-white/10"
              >
                Instagram (@keerthihospitals_)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Hospital</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#b7c6d8]">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-white">
                  Doctors Directory
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white">
                  Facilities &amp; Tour
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-white">
                  Patient Stories
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Patient Support</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#b7c6d8]">
              <li>
                <Link href="/appointments" className="hover:text-white">
                  Request Appointment
                </Link>
              </li>
              <li>
                <Link href="/patient-info" className="hover:text-white">
                  Patient Information
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact &amp; Directions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Notice
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-white">Location &amp; 24x7 Desk</h3>
            <ul className="mt-3 space-y-3 text-sm text-[#b7c6d8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6ec2ff]" aria-hidden="true" />
                <span>{HOSPITAL_INFO.addressFull}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#6ec2ff]" aria-hidden="true" />
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="font-mono-spec font-medium text-white underline-offset-4 hover:underline"
                >
                  {HOSPITAL_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#34d399]" aria-hidden="true" />
                <span>{HOSPITAL_INFO.timingsFull}</span>
              </li>
            </ul>
            <a
              href={HOSPITAL_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#7cc8ff] underline-offset-4 hover:underline"
            >
              Open directions in Google Maps
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9fb2c8] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Keerthi Hospitals, Sangareddy. All rights reserved.</p>
          <p>
            Clinical details and appointments are confirmed directly by the hospital front desk at{' '}
            <a href={HOSPITAL_INFO.phoneHref} className="text-white underline">
              {HOSPITAL_INFO.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
