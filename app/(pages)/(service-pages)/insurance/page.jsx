import Image from 'next/image';
import Link from 'next/link';
import { IoIosHome } from 'react-icons/io';
import InsuranceForm from '../../../components/Forms/insurance';

export default function page() {
  return (
    <>
      <InsuranceBanner />
      <InsuranceForm />
    </>
  );
}
export const metadata = {
  title: 'Ashok Leyland Truck Insurance | Commercial Vehicle Coverage',
  description:
    'Get Ashok Leyland truck insurance with comprehensive coverage, affordable premiums, and hassle-free claim settlement. Apply online today.',
  keywords: [
    'Ashok Leyland Insurance',
    'Truck Insurance Hyderabad',
    'Commercial Vehicle Insurance',
    'Ashok Leyland Insurance Claim',
  ],
  alternates: {
    canonical: 'https://sabooautozone.com/insurance',
  },
  openGraph: {
    title: 'Ashok Leyland Truck Insurance',
    description:
      'Apply for Ashok Leyland commercial vehicle insurance with hassle-free claim support.',
    url: 'https://sabooautozone.com/insurance',
    images: ['/img/insurance-banner.webp'],
  },
};

const InsuranceBanner = () => {
  return (
    <div>
      {/* Banner Image */}
      <div className='relative w-full h-64 md:h-80 lg:h-[400px]'>
        <Image
          src='/img/insurance-banner.webp'
          alt='Insurance Banner'
          fill
          className='object-cover'
          priority
        />
      </div>

      {/* Breadcrumb */}
      <div className='py-3 bg-white shadow-sm'>
        <div className='max-w-6xl mx-auto px-4'>
          <nav className='flex text-sm text-gray-600'>
            <Link
              href='/'
              className='flex items-center gap-1 text-gray-700 hover:text-blue-600'
            >
              <IoIosHome size={18} /> Home
            </Link>
            <span className='mx-2'>/</span>
            <span className='text-gray-900 font-medium'>Insurance</span>
          </nav>
        </div>
      </div>
    </div>
  );
};
