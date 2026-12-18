import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import { IoPricetagsOutline } from 'react-icons/io5';
import { FaTelegramPlane, FaRegEnvelope } from 'react-icons/fa';
import { MdPhoneInTalk } from 'react-icons/md';
import { serviceLocation } from '../../../constants/showrooms-outlets/service-location';
import StructuredData from '../../../components/StructuredData';
import {
  buildMetadata,
  breadcrumbSchema,
  extractGeo,
  absoluteUrl,
  PHONE_E164,
  EMAIL,
  ORGANIZATION_ID,
} from '../../../../lib/seo';

const serviceOutletsSchema = serviceLocation.map((loc) => ({
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: `Saboo AutoZone Service - ${loc.location}`,
  url: absoluteUrl('/service-outlets'),
  image: absoluteUrl('/img/og-image.jpg'),
  parentOrganization: { '@id': ORGANIZATION_ID },
  address: {
    '@type': 'PostalAddress',
    streetAddress: loc.address,
    addressLocality: loc.location,
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  geo: extractGeo(loc.link),
  telephone: PHONE_E164,
  email: EMAIL,
  hasMap: loc.direction,
  brand: { '@type': 'Brand', name: 'Ashok Leyland' },
}));

const breadcrumbs = breadcrumbSchema([
  { name: 'Home', path: '' },
  { name: 'Outlets', path: '/outlets' },
  { name: 'Service Centers', path: '/service-outlets' },
]);

export const metadata = buildMetadata({
  title: 'Ashok Leyland Service Centers in Hyderabad | Saboo AutoZone',
  description:
    'Find authorised Ashok Leyland service centers by Saboo AutoZone in Hyderabad & Telangana. Get address, contact details and book your service.',
  keywords:
    'Ashok Leyland service center near me, Ashok Leyland service Uppal, Ashok Leyland service Kukatpally, Ashok Leyland service Attapur, Saboo AutoZone service',
  path: '/service-outlets',
  image: '/img/outlets-banner.webp',
  imageAlt: 'Ashok Leyland Service Center Hyderabad',
});

const page = () => {
  return (
    <>
      <StructuredData data={[...serviceOutletsSchema, breadcrumbs]} />
      {/* Banner */}
      <Image
        src='/img/outlets-banner.webp'
        alt='Saboo AutoZone Ashok Leyland service centers in Hyderabad'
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
            <li className='text-gray-500 font-medium'>Service Centers</li>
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
      <h1 className='text-center text-2xl font-semibold mb-8'>
        Ashok Leyland Service Centers in Hyderabad &amp; Telangana
      </h1>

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
                title={`Map of Saboo AutoZone ${location.location} service center`}
                loading='lazy'
              ></iframe>
            </div>

            {/* Info Box */}
            <div className='p-4'>
              <h2 className='font-semibold text-lg mb-2'>
                Saboo Autozone - {location.location}
              </h2>
              <p className='text-sm text-gray-600 mb-2'>{location.address}</p>

              <div className='space-y-1 text-sm text-gray-700'>
                <p className='flex items-center gap-2'>
                  <MdPhoneInTalk className='text-blue-600' />
                  <a href='tel:+919100255555' className='hover:underline'>
                    +91 91002 55555
                  </a>
                </p>

                <p className='flex items-center gap-2'>
                  <FaRegEnvelope className='text-red-600' />
                  <a href='mailto:sales@sabooautozone.com' className='hover:underline'>
                    sales@sabooautozone.com
                  </a>
                </p>

                <p className='flex items-center gap-2'>
                  <IoPricetagsOutline className='text-green-600' />
                  Service Center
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
