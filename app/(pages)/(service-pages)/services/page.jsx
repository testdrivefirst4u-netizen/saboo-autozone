import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';

export const metadata = {
  title:
    'Ashok Leyland Services in Hyderabad | Finance & Insurance | Saboo AutoZone',
  description:
    'Discover Ashok Leyland services in Hyderabad with Saboo AutoZone. Explore easy finance options and comprehensive insurance services for your commercial vehicles.',
  keywords:
    'Ashok Leyland Services Hyderabad, Ashok Leyland Finance Hyderabad, Ashok Leyland Insurance Hyderabad, Saboo AutoZone Services, Commercial Vehicle Finance, Commercial Vehicle Insurance',
  alternates: {
    canonical: 'https://sabooautozone.com/services',
  },
  openGraph: {
    title:
      'Ashok Leyland Services in Hyderabad | Finance & Insurance | Saboo AutoZone',
    description:
      'Get complete Ashok Leyland services in Hyderabad. Finance and Insurance solutions available at Saboo AutoZone for your commercial vehicles.',
    url: 'https://sabooautozone.com/services', // update with your real URL
    siteName: 'Saboo AutoZone',
    images: [
      {
        url: 'https://sabooautozone.com/img/services-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Ashok Leyland Services Hyderabad',
      },
    ],
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <ServiceBanner />

      {/* Services Section */}
      <div className='container mx-auto px-4 my-10'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
          <Link href='/finance' className='block'>
            <Image
              src='/img/services-finance.webp'
              alt='services-finance'
              width={600}
              height={400}
              className='w-full h-auto rounded-lg shadow-md hover:opacity-90 transition'
              priority
            />
          </Link>

          <Link href='/insurance' className='block'>
            <Image
              src='/img/services-insurance.webp'
              alt='services-insurance'
              width={600}
              height={400}
              className='w-full h-auto rounded-lg shadow-md hover:opacity-90 transition'
              priority
            />
          </Link>
        </div>
      </div>
    </>
  );
}

function ServiceBanner() {
  return (
    <>
      {/* Banner */}
      <div className='relative w-full'>
        <Image
          src='/img/services-banner.webp'
          alt='services-banner'
          width={1920}
          height={500}
          className='w-full h-auto object-cover'
          priority
        />
      </div>

      {/* Breadcrumb */}
      <div className='py-3 bg-white shadow-sm w-full'>
        <div className='container mx-auto px-4'>
          <ol className='flex flex-wrap items-center gap-2 text-gray-700 text-sm'>
            <li>
              <Link
                href='/'
                className='flex items-center gap-1 hover:text-red-600'
              >
                <IoIosHome size={16} />{' '}
                <span className='hidden sm:inline'>Home</span>
              </Link>
            </li>
            <li className='text-gray-500'>/</li>
            <li className='font-medium text-red-600'>Services</li>
          </ol>
        </div>
      </div>
    </>
  );
}
