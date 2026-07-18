import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';

export const metadata = {
  title:
    'Ashok Leyland Showrooms & Service Centers in Hyderabad | Saboo AutoZone',
  description:
    'Explore Saboo AutoZone’s network of Ashok Leyland showrooms and service centers in Hyderabad. Find nearby outlets, book service appointments, and locate authorized sales and service facilities.',
  keywords:
    'Ashok Leyland showrooms Hyderabad, Ashok Leyland service centers Hyderabad, Ashok Leyland outlets, Saboo AutoZone showrooms, Saboo AutoZone service centers',
  alternates: {
    canonical: 'https://sabooautozone.com/outlets',
  },
  openGraph: {
    title:
      'Ashok Leyland Showrooms & Service Centers in Hyderabad | Saboo AutoZone',
    description:
      'Discover authorized Ashok Leyland showrooms and service outlets by Saboo AutoZone in Hyderabad. Book service or find the nearest showroom easily.',
    url: 'https://sabooautozone.com/outlets', // replace with your actual URL
    siteName: 'Saboo AutoZone',
    images: [
      {
        url: 'https://sabooautozone.com/img/outlets-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Ashok Leyland Outlets Hyderabad',
      },
    ],
    type: 'website',
  },
};

const Page = () => {
  return (
    <>
      <OutletsBanner />

      {/* Main Section */}
      <div className='max-w-6xl mx-auto px-4 my-10'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* Showrooms */}
          <Link
            href='/showrooms'
            className='block text-center group rounded-lg overflow-hidden shadow hover:shadow-lg transition'
          >
            <Image
              src='/img/outlets-sales.webp'
              alt='outlets-sales'
              width={600}
              height={400}
              className='w-full h-auto object-cover'
            />
            <h4 className='py-3 bg-gray-700 text-white text-lg font-semibold group-hover:bg-gray-900 transition'>
              Showrooms
            </h4>
          </Link>

          {/* Service Centers */}
          <Link
            href='/service-outlets'
            className='block text-center group rounded-lg overflow-hidden shadow hover:shadow-lg transition'
          >
            <Image
              src='/img/outlets-services.webp'
              alt='outlets-services'
              width={600}
              height={400}
              className='w-full h-auto object-cover'
            />
            <h4 className='py-3 bg-gray-700 text-white text-lg font-semibold group-hover:bg-gray-900 transition'>
              Service Centers
            </h4>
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
        alt='outlets-banner'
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
