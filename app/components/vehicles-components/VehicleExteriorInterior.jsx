'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FILTERS = [
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
];

export default function VehicleExteriorInterior({
  title,
  exteriorImages = [],
  interiorImages,
  hideHeading = false,
}) {
  const hasRealInterior = Array.isArray(interiorImages) && interiorImages.length > 0;
  const interiorSet = hasRealInterior ? interiorImages : exteriorImages;

  const [filter, setFilter] = useState('exterior');
  const [activeIndex, setActiveIndex] = useState(0);

  const exteriorItems = exteriorImages.map((src) => ({ src, type: 'exterior' }));
  const interiorItems = interiorSet.map((src) => ({ src, type: 'interior' }));

  const items = filter === 'interior' ? interiorItems : exteriorItems;

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  if (exteriorImages.length === 0 || items.length === 0) return null;

  const active = items[Math.min(activeIndex, items.length - 1)];

  const goPrev = () => setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const goNext = () => setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <section className={hideHeading ? '' : 'py-14'}>
      {!hideHeading && (
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            {title || 'Exterior & Interior'}
          </h2>
          <p className="text-gray-600 text-lg mt-2">A closer look at every angle.</p>
        </div>
      )}

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
              filter === f.id
                ? 'bg-[#9E2A31] text-white border-[#9E2A31] shadow'
                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
            }`}
          >
            {f.label}
          </button>
        ))}
        {filter === 'interior' && !hasRealInterior && (
          <span className="text-xs text-gray-400">(preview — real interior photos coming soon)</span>
        )}
      </div>

      {/* Main image + thumbnail rail */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_140px] gap-4">
        {/* Main image */}
        <div className="relative h-[300px] sm:h-[420px] md:h-[520px] rounded-3xl overflow-hidden bg-gray-100">
          <Image
            key={active.src}
            src={active.src}
            alt={`${title || 'Vehicle'} ${active.type} view ${activeIndex + 1}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover animate-fadeIn"
          />

          {items.length > 1 && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
              >
                <ChevronRight size={20} />
              </button>
              <span className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full">
                {activeIndex + 1} / {items.length}
              </span>
            </>
          )}
        </div>

        {/* Thumbnail rail */}
        {items.length > 1 && (
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto lg:max-h-[520px] pb-2 lg:pb-0">
            {items.map((item, index) => (
              <button
                key={item.src + index}
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1}`}
                className={`relative shrink-0 w-24 h-20 lg:w-full lg:h-24 rounded-xl overflow-hidden transition-all duration-200 ${
                  index === activeIndex
                    ? 'ring-2 ring-[#9E2A31] ring-offset-2'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <Image
                  src={item.src}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
