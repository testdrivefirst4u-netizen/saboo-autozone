'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Plus, Scale, ArrowLeftRight, Download, ArrowRight } from 'lucide-react';
import Modal from '../Modal';
import VehicleForm from '../Forms/vehicleForm';

const BRAND = '#9E2A31';
const MAX_COMPARE = 4;

const SPEC_ROWS = [
  { key: 'power', label: 'Power' },
  { key: 'payload', label: 'Payload' },
  { key: 'gvw', label: 'GVW' },
  { key: 'wheelbase', label: 'Wheelbase' },
  { key: 'engine', label: 'Engine' },
  { key: 'fuel', label: 'Fuel Type' },
];

function updateUrl(router, slugs) {
  const query = slugs.length > 0 ? `?vehicles=${slugs.join(',')}` : '';
  router.replace(`/compare${query}`, { scroll: false });
}

export default function CompareClient({ allVehicles, initialSelectedSlugs }) {
  const router = useRouter();
  const [selected, setSelected] = useState(
    initialSelectedSlugs
      .map((slug) => allVehicles.find((v) => v.slug === slug))
      .filter(Boolean)
  );
  const [search, setSearch] = useState('');
  const [pickerOpen, setPickerOpen] = useState(selected.length < 2);
  const [bookingVehicle, setBookingVehicle] = useState(null);

  const selectedSlugs = new Set(selected.map((v) => v.slug));

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return allVehicles
      .filter((v) => !selectedSlugs.has(v.slug))
      .filter((v) => !term || v.title.toLowerCase().includes(term));
  }, [allVehicles, search, selectedSlugs]);

  const addVehicle = (vehicle) => {
    if (selected.length >= MAX_COMPARE) return;
    const next = [...selected, vehicle];
    setSelected(next);
    updateUrl(router, next.map((v) => v.slug));
    setSearch('');
  };

  const removeVehicle = (slug) => {
    const next = selected.filter((v) => v.slug !== slug);
    setSelected(next);
    updateUrl(router, next.map((v) => v.slug));
    if (next.length < 2) setPickerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Selected chips */}
      {selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {selected.map((v) => (
            <span
              key={v.slug}
              className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full pl-1.5 pr-3 py-1.5 shadow-sm"
            >
              <span className="relative w-7 h-7 rounded-full overflow-hidden bg-gray-100 shrink-0">
                {v.image && <Image src={v.image} alt={v.title} fill className="object-cover" />}
              </span>
              <span className="text-sm font-medium text-gray-800">{v.title}</span>
              <button
                onClick={() => removeVehicle(v.slug)}
                aria-label={`Remove ${v.title}`}
                className="text-gray-400 hover:text-red-600 transition"
              >
                <X size={14} />
              </button>
            </span>
          ))}
          {selected.length < MAX_COMPARE && (
            <button
              onClick={() => setPickerOpen(true)}
              className="inline-flex items-center gap-1.5 border border-dashed border-gray-300 rounded-full px-4 py-1.5 text-sm font-medium text-gray-500 hover:border-[#9E2A31] hover:text-[#9E2A31] transition"
            >
              <Plus size={14} /> Add Vehicle
            </button>
          )}
        </div>
      )}

      {/* Picker */}
      <AnimatePresence>
        {pickerOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">
                  {selected.length === 0
                    ? 'Select at least 2 vehicles to compare'
                    : `Add another vehicle (${selected.length}/${MAX_COMPARE})`}
                </h2>
                {selected.length >= 2 && (
                  <button
                    onClick={() => setPickerOpen(false)}
                    className="text-sm text-gray-400 hover:text-gray-600"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              <div className="relative mb-4">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search vehicles..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#9E2A31]/30 focus:border-[#9E2A31] transition"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 max-h-80 overflow-y-auto pr-1">
                {filtered.map((v) => (
                  <button
                    key={v.slug}
                    onClick={() => addVehicle(v)}
                    disabled={selected.length >= MAX_COMPARE}
                    className="flex items-center gap-3 text-left rounded-xl border border-gray-100 hover:border-[#9E2A31] hover:bg-[#9E2A31]/5 active:bg-[#9E2A31]/10 p-2.5 transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="relative w-12 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      {v.image && <Image src={v.image} alt={v.title} fill className="object-cover" />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-gray-800 truncate">{v.title}</span>
                      <span className="block text-xs text-gray-400">{v.category}</span>
                    </span>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="col-span-full text-center text-sm text-gray-400 py-6">
                    No vehicles found.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison table */}
      {selected.length >= 2 ? (
        <div>
          {/* Swipe hint — only relevant once content overflows, i.e. on small screens */}
          {selected.length > 1 && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-gray-400 mb-2 sm:hidden">
              <ArrowLeftRight size={13} />
              Swipe sideways to compare
            </p>
          )}

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {/* Sticky label column so it stays visible while scrolling through vehicles */}
                  <th className="sticky left-0 z-10 bg-white w-24 sm:w-40 p-2.5 sm:p-4 text-left align-bottom border-r border-gray-100" />
                  {selected.map((v) => (
                    <th key={v.slug} className="p-2.5 sm:p-4 align-bottom min-w-[160px] sm:min-w-[220px]">
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-100 mb-2 sm:mb-3">
                        {v.image && (
                          <Image src={v.image} alt={v.title} fill className="object-cover" />
                        )}
                      </div>
                      <p className="font-bold text-gray-900 text-left text-sm sm:text-base leading-snug">
                        {v.title}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-left" style={{ color: BRAND }}>
                        {v.price || 'Price on request'}
                      </p>

                      {/* Book Now — primary action, centered between the secondary links */}
                      <button
                        type="button"
                        onClick={() => setBookingVehicle(v)}
                        className="w-full flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-bold text-white rounded-full py-2 sm:py-2.5 mt-2 sm:mt-3 hover:opacity-90 transition"
                        style={{ backgroundColor: BRAND }}
                      >
                        Book Now
                        <ArrowRight size={13} />
                      </button>

                      <div className="flex gap-2 mt-2">
                        {v.brochure && (
                          <a
                            href={v.brochure}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-1 text-center text-[11px] sm:text-xs font-bold text-gray-600 border border-gray-200 rounded-full py-1.5 sm:py-2 hover:bg-gray-50 transition"
                          >
                            <Download size={12} />
                            Brochure
                          </a>
                        )}
                        <Link
                          href={`/${v.slug}`}
                          className="flex-1 text-center text-[11px] sm:text-xs font-bold text-[#9E2A31] border border-[#9E2A31] rounded-full py-1.5 sm:py-2 hover:bg-[#9E2A31]/5 transition"
                        >
                          View Details
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="bg-gray-50">
                  <td className="sticky left-0 z-10 bg-gray-50 p-2.5 sm:p-4 text-[11px] sm:text-sm font-semibold text-gray-500 uppercase tracking-wide border-r border-gray-100">
                    Category
                  </td>
                  {selected.map((v) => (
                    <td key={v.slug} className="p-2.5 sm:p-4 text-xs sm:text-sm text-gray-700">
                      {v.category === 'Electric' ? 'Electric' : v.type || 'LCV'}
                    </td>
                  ))}
                </tr>
                {SPEC_ROWS.map((row, i) => (
                  <tr key={row.key} className={i % 2 === 0 ? '' : 'bg-gray-50'}>
                    <td
                      className={`sticky left-0 z-10 p-2.5 sm:p-4 text-[11px] sm:text-sm font-semibold text-gray-500 uppercase tracking-wide border-r border-gray-100 ${
                        i % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      }`}
                    >
                      {row.label}
                    </td>
                    {selected.map((v) => (
                      <td key={v.slug} className="p-2.5 sm:p-4 text-xs sm:text-sm text-gray-700">
                        {v.values?.[row.key] || <span className="text-gray-300">—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        !pickerOpen && (
          <div className="flex flex-col items-center justify-center text-center py-16 text-gray-400">
            <Scale size={32} className="mb-3 text-gray-300" />
            <p className="font-medium text-gray-500">Pick two or more vehicles to see a side-by-side comparison.</p>
          </div>
        )
      )}

      <Modal open={Boolean(bookingVehicle)} onClose={() => setBookingVehicle(null)} className="max-w-lg">
        {bookingVehicle && (
          <VehicleForm
            title={`Get On Road Price of ${bookingVehicle.title}`}
            image={bookingVehicle.image}
            vehicleName={bookingVehicle.title}
            compact
          />
        )}
      </Modal>
    </div>
  );
}
