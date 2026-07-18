'use client';

import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

const reviews = [
  {
    message:
      'I am very satisfied with service of this showroom and I got early vehicle delivery with best price.',
    name: 'Jagan Yadav',
  },
  {
    message:
      'We are taken BADA DOST BS6 from Kukatpally I got nice experience good dealer please go on.',
    name: 'Rakesh Guptha',
  },
  {
    message:
      'I have purchased one Dost Plus. I got best price for my old vehicle and my new vehicle. good service by Ramesh',
    name: 'Suman',
  },
  {
    message:
      'Good place to get your Ashok Leylnd Dost, they try to give wide options with good suggestions.',
    name: 'Jagadish Kumar',
  },
  {
    message:
      'Good quality & Very fast service given here at Attapur branch when I visited for my Dost+ Vehicle service.',
    name: 'khusro chishty',
  },
];

const AVATAR_COLORS = ['#9E2A31', '#7f2127', '#B5464D', '#6E1D22', '#C25A61'];

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
}

export default function Testimonials() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className='py-16 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className='text-center max-w-2xl mx-auto mb-12'
        >
          <span className='text-xs font-bold uppercase tracking-widest text-[#9E2A31]'>
            Testimonials
          </span>
          <h2 className='text-3xl md:text-4xl font-semibold text-gray-900 mt-2'>
            What Our Customers Say
          </h2>
          <p className='text-gray-600 text-lg mt-3'>
            Real feedback from commercial vehicle owners across Hyderabad &amp; Telangana.
          </p>
        </motion.div>

        <div className='relative'>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              850: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            onSwiper={setSwiperInstance}
            loop
            className='!pb-2'
          >
            {reviews.map((review, i) => (
              <SwiperSlide key={i} className='h-auto py-2'>
                <div className='h-full bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow p-6 flex flex-col'>
                  <div className='w-10 h-10 rounded-full bg-[#9E2A31]/10 flex items-center justify-center mb-4'>
                    <Quote size={18} className='text-[#9E2A31]' />
                  </div>

                  <p className='text-gray-700 text-sm leading-relaxed flex-1'>
                    &ldquo;{review.message}&rdquo;
                  </p>

                  <div className='flex items-center gap-3 mt-6 pt-5 border-t border-gray-100'>
                    <div
                      className='w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0'
                      style={{ backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                    >
                      {initials(review.name)}
                    </div>
                    <div>
                      <p className='font-semibold text-gray-900 text-sm'>{review.name}</p>
                      <p className='text-xs text-gray-400'>Verified Customer</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation */}
          <button
            type='button'
            onClick={() => swiperInstance?.slidePrev()}
            aria-label='Previous testimonial'
            className='hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 items-center justify-center hover:bg-gray-50 transition'
          >
            <ChevronLeft size={20} className='text-gray-700' />
          </button>
          <button
            type='button'
            onClick={() => swiperInstance?.slideNext()}
            aria-label='Next testimonial'
            className='hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 items-center justify-center hover:bg-gray-50 transition'
          >
            <ChevronRight size={20} className='text-gray-700' />
          </button>
        </div>
      </div>
    </section>
  );
}
