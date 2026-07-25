'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import Modal from './Modal';
import QuickBookForm from './Forms/quickBookForm';

const BRAND = '#9E2A31';
const SESSION_KEY = 'sabooPromoPopupShown';

const SECTIONS = [
  {
    key: 'scv-goods',
    title: 'SCV Goods Carrier',
    match: (v) => (v.category || 'LCV') === 'LCV' && (v.type || 'SCV Goods Carrier') === 'SCV Goods Carrier',
  },
  {
    key: 'lcv-goods',
    title: 'LCV Goods Carrier',
    match: (v) => (v.category || 'LCV') === 'LCV' && v.type === 'LCV Goods Carrier',
  },
  {
    key: 'lcv-passenger',
    title: 'LCV Passenger',
    match: (v) => (v.category || 'LCV') === 'LCV' && v.type === 'LCV Passenger',
  },
  {
    key: 'electric',
    title: 'Electric',
    match: (v) => v.category === 'Electric',
  },
];

export default function HomePromoPopup() {
  const [settings, setSettings] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [open, setOpen] = useState(false);
  const [bookingVehicle, setBookingVehicle] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined' || sessionStorage.getItem(SESSION_KEY)) return;

    let cancelled = false;
    let timer;

    Promise.all([
      fetch('/api/popup').then((res) => res.json()),
      fetch('/api/vehicles').then((res) => res.json()),
    ])
      .then(([popupRes, vehiclesRes]) => {
        if (cancelled || !popupRes?.data?.isEnabled) return;

        setSettings(popupRes.data);
        setVehicles(Array.isArray(vehiclesRes.data) ? vehiclesRes.data : []);

        const delay = Math.max(0, Number(popupRes.data.delaySeconds) || 0) * 1000;
        timer = setTimeout(() => {
          if (cancelled) return;
          setOpen(true);
          sessionStorage.setItem(SESSION_KEY, '1');
        }, delay);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!settings) return null;

  const sections = SECTIONS.map((s) => ({ ...s, vehicles: vehicles.filter(s.match) })).filter(
    (s) => s.vehicles.length > 0
  );

  const close = () => setOpen(false);

  return (
    <Modal open={open} onClose={close} className="max-w-2xl w-full">
      {bookingVehicle ? (
        <div className="p-2">
          <button
            type="button"
            onClick={() => setBookingVehicle(null)}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-800 px-4 pt-4"
          >
            <ChevronLeft size={16} /> Back to vehicles
          </button>
          <QuickBookForm vehicleName={bookingVehicle} onSuccess={close} />
        </div>
      ) : (
        <div>
          {/* Header */}
          <div
            className="sticky top-0 z-[5] p-6 pr-12 rounded-t-2xl bg-gradient-to-br from-[#9E2A31] to-[#7f2127]"
          >
            <Image
              src="/img/logo.webp"
              alt="Saboo AutoZone"
              width={130}
              height={34}
              className="h-8 w-auto brightness-0 invert mb-4"
            />
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {settings.headline}
            </h2>
            {settings.offerText && (
              <p className="text-white/80 text-sm mt-1.5">{settings.offerText}</p>
            )}
          </div>

          {/* Vehicle catalog */}
          <div className="px-6 py-5 space-y-6">
            {sections.map((section) => (
              <div key={section.key}>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                  {section.title}
                </p>
                <div className="space-y-2">
                  {section.vehicles.map((v) => (
                    <div
                      key={v.slug}
                      className="flex items-center gap-3 rounded-2xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition p-2.5"
                    >
                      <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        {v.image && (
                          <Image src={v.image} alt={v.title} fill className="object-cover" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-sm text-gray-900 truncate">{v.title}</p>
                        <p className="text-xs font-medium" style={{ color: BRAND }}>
                          {v.price || 'Price on request'}
                        </p>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setBookingVehicle(v.title)}
                          className="px-3 py-1.5 rounded-full text-[11px] font-bold text-white transition hover:opacity-90"
                          style={{ backgroundColor: BRAND }}
                        >
                          Test Drive
                        </button>
                        <Link
                          href={`/${v.slug}`}
                          onClick={close}
                          className="px-3 py-1.5 rounded-full text-[11px] font-bold border transition hover:bg-gray-50"
                          style={{ borderColor: BRAND, color: BRAND }}
                        >
                          Know More
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {sections.length === 0 && (
              <p className="text-center text-sm text-gray-400 py-10">
                No vehicles to show right now.
              </p>
            )}
          </div>

          {/* Footer CTA */}
          <div className="sticky bottom-0 z-[5] p-4 bg-white border-t border-gray-100 rounded-b-2xl">
            <Link
              href="/vehicles"
              onClick={close}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white transition hover:opacity-90"
              style={{ backgroundColor: BRAND }}
            >
              View Full Catalog
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}
