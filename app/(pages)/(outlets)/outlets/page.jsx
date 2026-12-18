import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import { buildMetadata } from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Ashok Leyland Showrooms & Service Centers | Saboo AutoZone',
  description:
    'Find Saboo AutoZone Ashok Leyland showrooms and service centers across Hyderabad and Telangana. Get addresses, contact details & directions.',
  keywords:
    'Ashok Leyland showrooms Hyderabad, Ashok Leyland service centers Hyderabad, Ashok Leyland outlets, Saboo AutoZone showrooms',
  path: '/outlets',
  image: '/img/outlets-banner.webp',
  imageAlt: 'Ashok Leyland Outlets Hyderabad',
});

const Page = () => {
  return (
    <>
      <OutletsBanner />

      {/* Main Section */}
      <div className='max-w-6xl mx-auto px-4 my-10'>
        <h1 className='text-center text-2xl font-semibold mb-8'>
          Saboo AutoZone Showrooms &amp; Service Centers
        </h1>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* Showrooms */}
          <Link
            href='/showrooms'
            className='block text-center group rounded-lg overflow-hidden shadow hover:shadow-lg transition'
          >
            <Image
              src='/img/outlets-sales.webp'
              alt='Saboo AutoZone Ashok Leyland showrooms'
              width={600}
              height={400}
              className='w-full h-auto object-cover'
            />
            <h2 className='py-3 bg-gray-700 text-white text-lg font-semibold group-hover:bg-gray-900 transition'>
              Showrooms
            </h2>
          </Link>

          {/* Service Centers */}
          <Link
            href='/service-outlets'
            className='block text-center group rounded-lg overflow-hidden shadow hover:shadow-lg transition'
          >
            <Image
              src='/img/outlets-services.webp'
              alt='Saboo AutoZone Ashok Leyland service centers'
              width={600}
              height={400}
              className='w-full h-auto object-cover'
            />
            <h2 className='py-3 bg-gray-700 text-white text-lg font-semibold group-hover:bg-gray-900 transition'>
              Service Centers
            </h2>
          </Link>
        </div>
      </div>
    </>
  );
};

const OutletsBanner = () => {
  return (
    <>
      {/* Banner */}
      <Image
        src='/img/outlets-banner.webp'
        alt='Saboo AutoZone Ashok Leyland outlets in Hyderabad and Telangana'
        width={1600}
        height={500}
        className='w-full h-auto object-cover'
        priority
      />

      {/* Breadcrumb */}
      <div className='bg-white shadow-sm py-3'>
        <div className='max-w-6xl mx-auto px-4'>
          <ol className='flex items-center space-x-2 text-sm text-gray-600'>
            <li>
              <Link
                href='/'
                className='flex items-center gap-1 text-gray-800 hover:text-blue-600'
              >
                <IoIosHome className='text-lg' /> Home
              </Link>
            </li>
            <li>/</li>
            <li className='text-gray-500 font-medium'>Outlets</li>
          </ol>
        </div>
      </div>
    </>
  );
};

export default Page;
