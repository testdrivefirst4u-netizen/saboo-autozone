'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';

const baseStats = [
  { key: 'power', label: 'Power', icon: '/icons/power.svg' },
  { key: 'gvw', label: 'GVW', icon: '/img/gvw.webp' },
  { key: 'wheelbase', label: 'Wheel Base', icon: '/img/wheel-base.webp' },
  { key: 'engine', label: 'Engine', icon: '/img/engine.webp' },
  { key: 'fuel', label: 'Fuel Tank', icon: '/img/fuel.webp' },
  { key: 'payload', label: 'Payload', icon: '/icons/PAYLOAD.svg' },
];

export default function VehicleHighlights({ title, subtitle, values = {}, image }) {
  const stats = baseStats.filter((stat) => values[stat.key]);

  if (stats.length === 0) return null;

  return (
    <section className="py-14 relative">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            {title || 'Highlights'}
          </h2>
          {subtitle && <p className="text-gray-600 text-lg mt-2">{subtitle}</p>}
        </div>

        {/* Nav arrows */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            aria-label="Previous"
            className="highlights-prev w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Next"
            className="highlights-next w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{ prevEl: '.highlights-prev', nextEl: '.highlights-next' }}
        autoplay={{ delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true }}
        spaceBetween={16}
        slidesPerView={1.3}
        breakpoints={{
          480: { slidesPerView: 1.8 },
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3.2 },
          1280: { slidesPerView: 4 },
        }}
        className="!overflow-visible !pb-2"
      >
        {stats.map((stat, index) => {
          const isDark = index % 2 === 0;
          const showImage = image && index % 2 === 1;

          return (
            <SwiperSlide key={stat.key}>
              <div
                className={`relative h-[380px] rounded-3xl p-6 flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-gradient-to-b from-[#9E2A31] to-[#6E1D22] text-white'
                    : 'bg-[#faf5f3] text-gray-900 border border-gray-100'
                }`}
              >
                {/* Icon + label */}
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-white/20' : 'bg-[#9E2A31]/10'
                    }`}
                  >
                    <MapPin size={12} className={isDark ? 'text-white' : 'text-[#9E2A31]'} />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest">
                    {stat.label}
                  </span>
                </div>

                {/* Headline value */}
                <p
                  className="mt-4 text-2xl font-bold leading-snug"
                  dangerouslySetInnerHTML={{ __html: values[stat.key] }}
                />

                {/* Supporting image */}
                {showImage && (
                  <div className="relative mt-auto h-40 w-full">
                    <div className="absolute inset-0 rounded-full bg-white/40 blur-2xl" />
                    <Image
                      src={image}
                      alt={stat.label}
                      fill
                      className="object-contain relative"
                    />
                  </div>
                )}

                {!showImage && (
                  <div className="mt-auto flex items-center justify-center opacity-10">
                    <Image
                      src={stat.icon}
                      alt=""
                      width={120}
                      height={120}
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
