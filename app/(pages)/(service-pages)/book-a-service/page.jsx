import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import { buildMetadata } from '../../../../lib/seo';
import ServiceForm from '../../../components/Forms/ServiceForm';

export const metadata = buildMetadata({
  title: 'Book Ashok Leyland Service in Hyderabad | Saboo AutoZone',
  description:
    'Book your Ashok Leyland vehicle service online at Saboo AutoZone. Choose your nearest service center in Hyderabad & Telangana and schedule a slot.',
  keywords: [
    'Ashok Leyland service booking',
    'book vehicle service Hyderabad',
    'Ashok Leyland service appointment',
    'Saboo AutoZone service',
  ],
  path: '/book-a-service',
  image: '/img/book-service-banner.webp',
  imageAlt: 'Ashok Leyland Service Booking Online',
});

export default function Page() {
  return (
    <div className='bg-gray-50 min-h-screen'>
      {/* Banner */}
      <div className='relative'>
        <Image
          src='/img/book-service-banner.webp'
          alt='Book your Ashok Leyland vehicle service at Saboo AutoZone'
          width={1920}
          height={500}
          className='w-full h-[250px] object-cover'
          priority
        />
      </div>

      {/* Breadcrumb */}
      <div className='bg-white shadow-sm py-3'>
        <div className='container mx-auto px-4'>
          <ol className='flex items-center space-x-2 text-gray-600 text-sm'>
            <li>
              <Link href='/' className='flex items-center hover:text-red-600'>
                <IoIosHome className='mr-1' /> Home
              </Link>
            </li>
            <li>/</li>
            <li className='text-red-600 font-medium'>Book A Service</li>
          </ol>
        </div>
      </div>

      {/* Form Section */}
      <div className='container mx-auto my-10 bg-white shadow-lg rounded-lg overflow-hidden'>
        <div className='grid grid-cols-1 lg:grid-cols-2'>
          {/* Form */}
          <div className='p-6 lg:p-10'>
            <h1 className='text-2xl font-semibold text-gray-800'>
              Book an Ashok Leyland Service
            </h1>
            <p className='text-gray-600 text-sm mt-1'>
              Please fill out the form and we'll get back to you right away!
            </p>

            <ServiceForm />
          </div>

          {/* Image Section */}
          <div className='hidden lg:block'>
            <Image
              src='/img/book-service-tyre.webp'
              alt='Ashok Leyland commercial vehicle tyre and wheel service'
              width={600}
              height={500}
              className='w-full h-full object-cover'
            />
          </div>
        </div>
      </div>
    </div>
  );
}
