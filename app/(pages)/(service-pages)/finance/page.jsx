import Image from 'next/image';
import Link from 'next/link';
import { IoIosHome } from 'react-icons/io';
import FinanceForm from '../../../components/Forms/Finance'; // adjust path as per your folder structure

export const metadata = {
  title: 'Ashok Leyland Truck & LCV Finance Hyderabad | Saboo AutoZone',
  description:
    'Get simple, hassle-free finance for Ashok Leyland trucks and LCVs in Hyderabad with high funding options. Apply through Saboo AutoZone today.',
  keywords: [
    'Ashok Leyland truck finance',
    'LCV finance Hyderabad',
    'commercial vehicle loan Hyderabad',
    'Dost finance',
    'truck loan EMI',
  ],
  alternates: {
    canonical: 'https://sabooautozone.com/finance',
  },
  openGraph: {
    title: 'Ashok Leyland Truck & LCV Finance Hyderabad | Saboo AutoZone',
    description:
      'Get simple, hassle-free finance for Ashok Leyland trucks and LCVs in Hyderabad with high funding options. Apply through Saboo AutoZone today.',
    url: 'https://sabooautozone.com/finance',
    images: ['/img/finance-banner.webp'],
  },
};

export default function FinancePage() {
  return (
    <>
      {/* Banner */}
      <div className='relative w-full h-[250px] md:h-[350px]'>
        <Image
          src='/img/finance-banner.webp'
          alt='Finance Banner'
          fill
          className='object-cover'
          priority
        />
      </div>

      {/* Breadcrumb */}
      <div className='w-full bg-white shadow-sm py-3'>
        <div className='container mx-auto px-3'>
          <ol className='flex items-center gap-2 text-sm text-gray-600'>
            <li>
              <Link
                href='/'
                className='flex items-center gap-1 text-black hover:underline'
              >
                <IoIosHome /> Home
              </Link>
            </li>
            <li className="before:content-['/'] before:mx-2 text-gray-500">
              Finance
            </li>
          </ol>
        </div>
      </div>

      {/* Finance Section */}
      <div className='container mx-auto my-5 border rounded shadow bg-white'>
        <div className='p-5 grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* Left Section - Form */}
          <div className='pr-5 border-r'>
            <h3 className='text-xl font-bold mb-1'>
              Ashok Leyland Commercial Trucks Financial Services
            </h3>
            <p className='text-sm text-gray-600 mb-4'>
              Please fill out the form and we'll get back to you right away!
            </p>

            <FinanceForm />
          </div>

          {/* Right Section - Image */}
          <div className='flex justify-center items-center'>
            <Image
              src='/img/finance-images.webp'
              alt='Finance Services'
              width={600}
              height={400}
              className='rounded shadow'
            />
          </div>
        </div>
      </div>
    </>
  );
}
