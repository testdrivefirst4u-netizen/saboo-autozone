import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import ServiceForm from '../../../components/Forms/ServiceForm';

export const metadata = {
  title: 'Book Ashok Leyland Service in Hyderabad | Saboo AutoZone',
  description:
    'Book your Ashok Leyland vehicle service online at Saboo AutoZone. Choose your nearest service center in Hyderabad & Telangana and schedule a slot.',
  keywords: [
    'Ashok Leyland service booking',
    'book vehicle service Hyderabad',
    'Ashok Leyland service appointment',
    'Saboo AutoZone service',
  ],
  openGraph: {
    title: 'Book Ashok Leyland Service in Hyderabad | Saboo AutoZone',
    description:
      'Book your Ashok Leyland vehicle service online at Saboo AutoZone. Choose your nearest service center in Hyderabad & Telangana and schedule a slot.',
    url: 'https://sabooautozone.com/book-a-service',
    siteName: 'Saboo AutoZone',
    images: [
      {
        url: 'https://sabooautozone.com/img/book-service-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Ashok Leyland Service Booking Online',
      },
    ],
    type: 'website',
  },
  alternates: {
    canonical: 'https://sabooautozone.com/book-a-service',
  },
};

export default function Page() {
  return (
    <div className='bg-gray-50 min-h-screen'>
      {/* Banner */}
      <div className='relative'>
        <Image
          src='/img/book-service-banner.webp'
          alt='Service Banner'
          width={1920}
          height={500}
          className='w-full h-[250px] object-cover'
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
            <h3 className='text-2xl font-semibold text-gray-800'>
              Book A Service
            </h3>
            <p className='text-gray-600 text-sm mt-1'>
              Please fill out the form and we'll get back to you right away!
            </p>

            <ServiceForm />
          </div>

          {/* Image Section */}
          <div className='hidden lg:block'>
            <Image
              src='/img/book-service-tyre.webp'
              alt='Service Illustration'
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
