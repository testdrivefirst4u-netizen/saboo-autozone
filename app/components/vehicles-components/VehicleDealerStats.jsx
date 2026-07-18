import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';

const STATS = [
  { value: '15,000+', label: 'Vehicles Delivered' },
  { value: '13', label: 'Dealerships' },
  { value: '6', label: 'Service Outlets' },
];

export default function VehicleDealerStats({ brochureLink }) {
  return (
    <section className="py-14">
      {/* CTA banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#2b0d0f] via-[#6E1D22] to-[#9E2A31] px-6 md:px-10 py-8 flex flex-wrap items-center justify-between gap-6">
        <p className="text-xl md:text-2xl italic font-medium text-amber-100">
          Learn more about our products
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {brochureLink && (
            <a
              href={brochureLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/60 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white/10 transition"
            >
              Download Brochure
              <ArrowRight size={16} />
            </a>
          )}
          <a
            href="#specifications"
            className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-100 transition"
          >
            View Specs
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Dealership info + locate card */}
      <div className="mt-6 rounded-3xl border border-gray-100 bg-white shadow-sm p-6 md:p-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Dealership Information
          </span>

          <div className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-extrabold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-gray-700 font-medium">
            <MapPin size={16} className="text-[#9E2A31]" />
            Hyderabad &amp; Telangana Presence
          </div>
        </div>

        <div className="w-full lg:w-[320px] rounded-2xl bg-gradient-to-br from-[#2b0d0f] to-[#9E2A31] p-6 text-white">
          <h3 className="text-lg font-bold leading-snug">
            Contact our showrooms across Hyderabad &amp; Telangana
          </h3>
          <Link
            href="/outlets"
            className="mt-4 inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition"
          >
            Locate Nearby Dealer
            <ArrowRight size={14} />
          </Link>
          <p className="mt-4 text-xs text-white/70">
            15,000+ vehicles delivered since 2013
          </p>
        </div>
      </div>
    </section>
  );
}
