'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ArrowRight, Scale } from 'lucide-react';
import Modal from '../Modal';
import VehicleForm from '../Forms/vehicleForm';
import VehicleExteriorInterior from './VehicleExteriorInterior';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'gallery', label: 'Gallery' },
];

// Only 'specifications' has its own large section further down the page (the
// full spec accordion) worth scrolling to. Overview and Gallery render inline
// right here instead, so clicking them shouldn't jump anywhere.
const SCROLLABLE_TABS = new Set(['specifications']);

export default function VehicleSpecsStrip({
  title,
  slug,
  brochureLink,
  specs = [],
  image,
  exteriorImages = [],
  interiorImages,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [bookingOpen, setBookingOpen] = useState(false);
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const section = document.getElementById('specifications');
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveTab('specifications');
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const selectTab = (id) => {
    setActiveTab(id);
    if (!SCROLLABLE_TABS.has(id)) return;

    isClickScrolling.current = true;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  };

  return (
    <div className="mb-6">
      {/* Title bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{title}</h2>

        <div className="flex items-center gap-4">
          {brochureLink && (
            <a
              href={brochureLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#9E2A31] transition underline underline-offset-2"
            >
              <FileText size={18} />
              Download Brochure
            </a>
          )}
          {slug && (
            <Link
              href={`/compare?vehicles=${slug}`}
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#9E2A31] transition"
            >
              <Scale size={18} />
              Compare
            </Link>
          )}
          <button
            onClick={() => setBookingOpen(true)}
            className="inline-flex items-center gap-2 bg-[#9E2A31] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#7f2127] transition"
          >
            Book Now
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 border-b border-gray-200">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            className={`pb-3 text-sm font-bold uppercase tracking-wide border-b-2 -mb-px transition-colors ${
              activeTab === tab.id
                ? 'border-[#9E2A31] text-[#9E2A31]'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'overview' && specs.length > 0 && (
          <motion.div
            key="overview-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {specs.map((spec, index) => (
              <div
                key={index}
                className="relative h-70 rounded-2xl border border-gray-200 bg-white p-4 flex flex-col shadow-sm hover:shadow-md transition"
              >
                <span className="text-[14px] font-bold uppercase tracking-wide text-gray-400">
                  {spec.label}
                </span>

                {spec.text ? (
                  <span className="font-bold text-gray-900 leading-snug">
                    {spec.text}
                  </span>
                ) : (
                  <span className="text-[48px] font-bold text-gray-900 mt-12">
                    {spec.value}
                    <span className="text-[18px] font-semibold text-gray-500 ml-0.5">
                      {spec.unit}
                    </span>
                  </span>
                )}

                {spec.icon && (
                  <Image
                    src={spec.icon}
                    alt=""
                    width={66}
                    height={56}
                    className="absolute bottom-4 right-4 object-contain opacity-100"
                  />
                )}
              </div>
            ))}

            <button
              onClick={() => selectTab('specifications')}
              className="h-70 rounded-2xl shadow-2xl border-2 border-[#9E2A31] bg-white p-4 flex flex-col justify-between text-left hover:bg-[#9E2A31]/5 transition"
            >
              <span className="text-[42px] font-bold text-[#9E2A31] leading-snug">
                Show
                <br /> all
                <br />
                Specs
              </span>
              <ArrowRight size={80} className="text-[#9E2A31] self-end" />
            </button>
          </motion.div>
        )}

        {activeTab === 'gallery' && (
          <motion.div
            key="gallery-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-6"
          >
            <VehicleExteriorInterior
              exteriorImages={exteriorImages}
              interiorImages={interiorImages}
              hideHeading
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Modal open={bookingOpen} onClose={() => setBookingOpen(false)} className="max-w-lg">
        <VehicleForm
          title={`Get On Road Price of ${title}`}
          image={image}
          vehicleName={title}
          compact
        />
      </Modal>
    </div>
  );
}
