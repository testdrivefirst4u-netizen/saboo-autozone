import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import { IoPricetagsOutline } from 'react-icons/io5';
import { FaTelegramPlane, FaRegEnvelope } from 'react-icons/fa';
import { MdPhoneInTalk } from 'react-icons/md';
import { serviceLocation } from '../../../constants/showrooms-outlets/service-location';

export const metadata = {
  title: 'Ashok Leyland Service Centers in Hyderabad | Saboo AutoZone',
  description:
    'Find authorized Ashok Leyland commercial vehicle service centers in Hyderabad. Book service appointments, get genuine parts, and keep your trucks in top condition with Saboo AutoZone.',
  keywords:
    'Ashok Leyland service center Hyderabad, Ashok Leyland truck service, commercial vehicle service, Ashok Leyland spare parts, Saboo AutoZone service',
  alternates: {
    canonical: 'https://sabooautozone.com/service-outlets',
  },
  openGraph: {
    title: 'Ashok Leyland Service Centers in Hyderabad | Saboo AutoZone',
    description:
      'Locate Ashok Leyland authorized service outlets in Hyderabad. Reliable service, genuine parts, and expert support for your commercial vehicles.',
    url: 'https://sabooautozone.com/service-outlets',
    siteName: 'Saboo AutoZone',
    images: [
      {
        url: 'https://sabooautozone.com/img/outlets-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Ashok Leyland Service Center Hyderabad',
      },
    ],
    type: 'website',
  },
};

const page = () => {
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
            <li className='text-gray-500 font-medium'>Service</li>
          </ol>
        </div>
      </div>

      {/* Service Outlets */}
      <ServiceOutlet />
    </>
  );
};

const ServiceOutlet = () => {
  return (
    <div className='max-w-6xl mx-auto px-4 my-10'>
      <h3 className='text-center text-2xl font-semibold mb-8'>
        Service Outlets
      </h3>

      <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
        {serviceLocation.map((location, index) => (
          <div
            key={index}
            className='rounded-xl shadow-md overflow-hidden bg-white hover:shadow-lg transition'
          >
            {/* Map */}
            <div className='aspect-video w-full'>
              <iframe
                src={location.link}
                className='w-full h-full border-0'
                title={`map-${index}`}
                loading='lazy'
              ></iframe>
            </div>

            {/* Info Box */}
            <div className='p-4'>
              <h6 className='font-semibold text-lg mb-2'>
                Saboo Autozone - {location.location}
              </h6>
              <p className='text-sm text-gray-600 mb-2'>{location.address}</p>

              <div className='space-y-1 text-sm text-gray-700'>
                <p className='flex items-center gap-2'>
                  <MdPhoneInTalk className='text-blue-600' /> +91 91002 55555
                </p>

                <p className='flex items-center gap-2'>
                  <FaRegEnvelope className='text-red-600' />
                  sales@sabooautozone.com
                </p>

                <p className='flex items-center gap-2'>
                  <IoPricetagsOutline className='text-green-600' />
                  Showroom
                </p>

                <a
                  href={location.direction}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-2 text-blue-600 hover:underline'
                >
                  <FaTelegramPlane />
                  Direction
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default page;
