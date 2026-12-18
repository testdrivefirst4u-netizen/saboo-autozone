import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import { buildMetadata } from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Ashok Leyland Service Center in Hyderabad | Saboo AutoZone',
  description:
    'Genuine spare parts, trained technicians and complete service support for your Ashok Leyland vehicle in Hyderabad & Telangana at Saboo AutoZone.',
  keywords:
    'Ashok Leyland service center Hyderabad, Ashok Leyland spare parts Hyderabad, commercial vehicle service Hyderabad, Ashok Leyland genuine parts',
  path: '/services',
  image: '/img/services-banner.webp',
  imageAlt: 'Ashok Leyland Services Hyderabad',
});

export default function Page() {
  return (
    <>
      <ServiceBanner />

      {/* Services Section */}
      <div className='container mx-auto px-4 my-10'>
        <h1 className='text-3xl font-bold text-gray-800'>
          Ashok Leyland Services in Hyderabad
        </h1>
        <p className='text-gray-600 mt-2 mb-8 max-w-3xl'>
          Finance, insurance, genuine spare parts and workshop support for your Ashok Leyland
          commercial vehicle — all under one roof at Saboo AutoZone.{' '}
          <Link href='/book-a-service' className='text-[#9E2A31] font-semibold hover:underline'>
            Book a service
          </Link>{' '}
          or find your nearest{' '}
          <Link href='/service-outlets' className='text-[#9E2A31] font-semibold hover:underline'>
            service center
          </Link>
          .
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
          <Link href='/finance' className='block'>
            <Image
              src='/img/services-finance.webp'
              alt='Ashok Leyland commercial vehicle finance at Saboo AutoZone'
              width={600}
              height={400}
              className='w-full h-auto rounded-lg shadow-md hover:opacity-90 transition'
            />
          </Link>

          <Link href='/insurance' className='block'>
            <Image
              src='/img/services-insurance.webp'
              alt='Ashok Leyland commercial vehicle insurance at Saboo AutoZone'
              width={600}
              height={400}
              className='w-full h-auto rounded-lg shadow-md hover:opacity-90 transition'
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
          alt='Ashok Leyland service and support at Saboo AutoZone, Hyderabad'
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
