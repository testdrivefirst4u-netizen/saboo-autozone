'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

// Renders the right image for the viewport via a native <picture> element
// (art direction) instead of next/image, so the browser only ever downloads
// the crop it actually needs rather than fetching both.
function BannerImage({ banner, priority }) {
  const desktop = banner.desktopImage;
  const mobile = banner.mobileImage || banner.desktopImage;

  const img = (
    <picture>
      <source media='(max-width: 767px)' srcSet={mobile} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={desktop}
        alt={banner.title || 'Saboo AutoZone — Ashok Leyland Commercial Vehicles'}
        fetchPriority={priority ? 'high' : 'low'}
        loading={priority ? 'eager' : 'lazy'}
        className='absolute inset-0 w-full h-full object-cover object-center'
      />
    </picture>
  );

  return banner.link ? (
    <Link href={banner.link} className='absolute inset-0 block' aria-label={banner.title}>
      {img}
    </Link>
  ) : (
    <div className='absolute inset-0'>{img}</div>
  );
}

export default function Hero({ banners }) {
  const slides = banners && banners.length > 0 ? banners : [];
  const [swiperInstance, setSwiperInstance] = useState(null);

  if (slides.length === 0) return null;

  return (
    <section className='relative h-[92vh] min-h-[600px] w-full overflow-hidden bg-gray-900'>
      {slides.length === 1 ? (
        <motion.div
          className='absolute inset-0'
          initial={{ scale: 1 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <BannerImage banner={slides[0]} priority />
        </motion.div>
      ) : (
        <>
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect='fade'
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            loop
            onSwiper={setSwiperInstance}
            className='hero-swiper absolute inset-0 w-full h-full'
          >
            {slides.map((banner, i) => (
              <SwiperSlide key={banner._id || i} className='relative w-full h-full'>
                <BannerImage banner={banner} priority={i === 0} />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type='button'
            onClick={() => swiperInstance?.slidePrev()}
            aria-label='Previous slide'
            className='absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white transition'
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type='button'
            onClick={() => swiperInstance?.slideNext()}
            aria-label='Next slide'
            className='absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white transition'
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      <style jsx global>{`
        .hero-swiper .swiper-pagination {
          bottom: 24px;
        }
        .hero-swiper .swiper-pagination-bullet {
          width: 9px;
          height: 9px;
          background: #fff;
          opacity: 0.5;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: #9e2a31;
        }
      `}</style>
    </section>
  );
}
