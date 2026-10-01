import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import { IoPricetagsOutline } from 'react-icons/io5';
import { FaTelegramPlane, FaRegEnvelope } from 'react-icons/fa';
import { MdPhoneInTalk } from 'react-icons/md';
import { showroomLocation } from '../../../constants/showrooms-outlets/showrooms';
import StructuredData from '../../../components/StructuredData';

// Pulls the real lat/lng already embedded in each outlet's Google Maps
// iframe URL (params 3d=lat, 2d=lng) instead of hand-transcribing them.
function extractGeo(embedUrl) {
  const lat = embedUrl.match(/!3d(-?\d+\.?\d*)/)?.[1];
  const lng = embedUrl.match(/!2d(-?\d+\.?\d*)/)?.[1];
  if (!lat || !lng) return undefined;
  return { '@type': 'GeoCoordinates', latitude: Number(lat), longitude: Number(lng) };
}

const showroomsSchema = showroomLocation.map((loc) => ({
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  name: `Saboo AutoZone - ${loc.location}`,
  parentOrganization: { '@type': 'AutoDealer', name: 'Saboo AutoZone' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: loc.address,
    addressLocality: loc.location,
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  geo: extractGeo(loc.link),
  telephone: loc.number,
  email: 'sales@sabooautozone.com',
  hasMap: loc.direction,
  brand: { '@type': 'Brand', name: 'Ashok Leyland' },
}));

export const metadata = {
  title: 'Ashok Leyland Showrooms in Hyderabad | Saboo AutoZone',
  description:
    'Visit Saboo AutoZone Ashok Leyland showrooms in Uppal, Kukatpally, LB Nagar, Attapur & more. Explore LCVs, trucks, offers and finance options.',
  keywords: [
    'Ashok Leyland showroom Hyderabad',
    'Ashok Leyland showroom Uppal',
    'Ashok Leyland showroom Kukatpally',
    'Ashok Leyland showroom LB Nagar',
    'Ashok Leyland showroom Attapur',
    'Ashok Leyland dealers Telangana',
  ],
  openGraph: {
    title: 'Ashok Leyland Showrooms in Hyderabad | Saboo AutoZone',
    description:
      'Visit Saboo AutoZone Ashok Leyland showrooms in Uppal, Kukatpally, LB Nagar, Attapur & more. Explore LCVs, trucks, offers and finance options.',
    url: 'https://sabooautozone.com/showrooms',
    siteName: 'Saboo Autozone',
    images: [
      {
        url: 'https://sabooautozone.com/img/outlets-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Ashok Leyland Showrooms in Hyderabad',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  alternates: {
    canonical: 'https://sabooautozone.com/showrooms',
  },
};

const Page = () => {
  return (
    <>
      <StructuredData data={showroomsSchema} />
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
            <li className='text-gray-500 font-medium'>Showrooms</li>
          </ol>
        </div>
      </div>

      {/* Showroom Outlets */}
      <ShowroomOutlets />
    </>
  );
};

const ShowroomOutlets = () => {
  return (
    <div className='max-w-6xl mx-auto px-4 my-10'>
      <h3 className='mb-8 text-center text-2xl font-semibold'>
        Showroom Outlets
      </h3>

      <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
        {showroomLocation.map((location, index) => (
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
                  <MdPhoneInTalk className='text-blue-600' />
                  {location.number}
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

export default Page;
