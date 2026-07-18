'use client';

import { Tab } from '@headlessui/react';
import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { GrFormNext, GrFormPrevious } from 'react-icons/gr';
import Link from 'next/link';
import Image from 'next/image';
import { Zap } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';

import Modal from '../Modal';
import QuickBookForm from '../Forms/quickBookForm';
import { Skeleton } from '../Skeleton';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const ProductCarousel = ({ products, onBookNow }) => {
  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  return (
    <div className='relative'>
      <Swiper
        navigation={{
          nextEl: navigationNextRef.current,
          prevEl: navigationPrevRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = navigationPrevRef.current;
          swiper.params.navigation.nextEl = navigationNextRef.current;
        }}
        modules={[Navigation, Autoplay]}
        slidesPerView={1}
        loop={products.length > 4}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 40 },
          1024: { slidesPerView: 4, spaceBetween: 20 },
        }}
        className='mySwiper'
      >
        {products.map((item) => (
          <SwiperSlide key={item.slug}>
            <div className='w-full max-w-lg flex flex-col bg-[#eee] border relative overflow-hidden rounded-3xl'>
              {/* Image */}
              <div className='flex-auto overflow-hidden'>
                <Link href={`/${item.slug}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={250}
                    className='mx-auto lg:h-[250px] h-[250px] w-full object-cover object-center'
                  />
                </Link>
              </div>

              {/* Content */}
              <div className='flex-auto bg-white'>
                <div className='p-5 pb-2'>
                  <p className='text-xl font-semibold truncate'>{item.title}</p>
                  <p className='text-gray-600 text-sm mt-1'>{item.price}</p>
                </div>
                <div className='flex items-center gap-2 p-5 pt-3'>
                  <Link
                    href={`/${item.slug}`}
                    className='flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-[#9E2A31] border border-[#9E2A31] rounded-full hover:bg-[#9E2A31]/5 transition'
                  >
                    Explore
                  </Link>
                  <button
                    type='button'
                    onClick={() => onBookNow(item.title)}
                    className='flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-white bg-[#9E2A31] rounded-full hover:bg-[#7f2127] transition'
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Navigation */}
        <div
          ref={navigationPrevRef}
          className='absolute left-3 top-1/2 z-10 bg-[#9E2A31] rounded-full p-3 cursor-pointer'
        >
          <GrFormPrevious />
        </div>
        <div
          ref={navigationNextRef}
          className='absolute right-3 top-1/2 z-10 bg-[#9E2A31] rounded-full p-3 cursor-pointer'
        >
          <GrFormNext />
        </div>
      </Swiper>
    </div>
  );
};

const MyTabs = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingVehicle, setBookingVehicle] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/vehicles')
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.data)) setVehicles(data.data);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const tabs = [
    { name: 'LCV', products: vehicles.filter((v) => (v.category || 'LCV') === 'LCV') },
    { name: 'Electric', products: vehicles.filter((v) => v.category === 'Electric') },
  ];

  return (
    <div className='w-full'>
      <Tab.Group>
        <Tab.List className='flex space-x-1 border-b-2 border-gray-300'>
          {tabs.map((tab) => (
            <Tab
              key={tab.name}
              className={({ selected }) =>
                classNames(
                  'w-full py-2.5 text-sm font-medium leading-5 text-gray-700 focus:outline-none',
                  selected
                    ? 'border-b-4 border-[#9E2A31] font-bold'
                    : 'hover:text-[#9E2A31]'
                )
              }
            >
              {tab.name}
            </Tab>
          ))}
        </Tab.List>

        <Tab.Panels className='mt-2'>
          {tabs.map((tab) => (
            <Tab.Panel key={tab.name} className='rounded-xl bg-white p-3'>
              {tab.name === 'LCV' && loading ? (
                <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className='rounded-3xl border border-gray-100 overflow-hidden'>
                      <Skeleton className='h-[250px] rounded-none' />
                      <div className='p-4 space-y-2'>
                        <Skeleton className='h-4 w-3/4' />
                        <Skeleton className='h-3.5 w-1/2' />
                      </div>
                    </div>
                  ))}
                </div>
              ) : tab.products.length > 0 ? (
                <ProductCarousel products={tab.products} onBookNow={setBookingVehicle} />
              ) : (
                <div className='flex flex-col items-center justify-center text-center py-16'>
                  <Zap size={32} className='mb-3 text-gray-300' />
                  <p className='font-semibold text-gray-500'>Electric vehicles coming soon</p>
                  <p className='text-sm text-gray-400 mt-1'>
                    We&apos;ll showcase our electric lineup here as it launches.
                  </p>
                </div>
              )}
            </Tab.Panel>
          ))}
        </Tab.Panels>
      </Tab.Group>

      <Modal open={Boolean(bookingVehicle)} onClose={() => setBookingVehicle(null)} className='max-w-lg'>
        <QuickBookForm vehicleName={bookingVehicle} onSuccess={() => setBookingVehicle(null)} />
      </Modal>
    </div>
  );
};

export default MyTabs;
