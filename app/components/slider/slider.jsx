'use client';

import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { GrFormNext, GrFormPrevious } from 'react-icons/gr';
import Link from 'next/link';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Image from 'next/image';

const Banner = ({ sliders }) => {
  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  return (
    <div className="relative">
      <Swiper
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation={{
          nextEl: navigationNextRef.current,
          prevEl: navigationPrevRef.current,
        }}
        onBeforeInit={(swiper) => {
          if (swiper.params.navigation) {
            swiper.params.navigation.prevEl = navigationPrevRef.current;
            swiper.params.navigation.nextEl = navigationNextRef.current;
          }
        }}
        modules={[Navigation, Autoplay]}
        loop={true}
        className="mySwiper "
      >
        {sliders.map((item, index) => (
          <SwiperSlide key={index}>
            <Link href={item.link} className="select-none block">
              {/* Desktop Banner */}
              <Image
                src={item.desktopImg}
                alt={item.alt}
                width={1920}
                height={600}
                priority={index === 0} // preload first banner
                className="hidden w-full h-full md:block"
              />

              {/* Mobile Banner */}
              <Image
                src={item.mobileImg}
                alt={item.alt}
                width={768}
                height={400}
                className="block w-full h-full md:hidden"
              />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons (desktop only) */}
      <div
        ref={navigationPrevRef}
        className="absolute z-10 hidden p-3 bg-white rounded-full cursor-pointer lg:flex left-6 top-1/2 -translate-y-1/2 shadow-md"
      >
        <GrFormPrevious className="text-2xl" />
      </div>
      <div
        ref={navigationNextRef}
        className="absolute z-10 hidden p-3 bg-white rounded-full cursor-pointer lg:flex right-6 top-1/2 -translate-y-1/2 shadow-md"
      >
        <GrFormNext className="text-2xl" />
      </div>
    </div>
  );
};

export default Banner;
