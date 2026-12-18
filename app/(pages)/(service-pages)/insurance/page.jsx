import Image from 'next/image';
import Link from 'next/link';
import { IoIosHome } from 'react-icons/io';
import { buildMetadata } from '../../../../lib/seo';
import InsuranceForm from '../../../components/Forms/insurance';

export default function page() {
  return (
    <>
      <InsuranceBanner />
      <InsuranceForm />
    </>
  );
}
export const metadata = buildMetadata({
  title: 'Ashok Leyland Vehicle Insurance Hyderabad | Saboo AutoZone',
  description:
    'Get insurance for your Ashok Leyland commercial vehicle through Saboo AutoZone in Hyderabad. Easy renewals and claim support for LCVs, trucks & buses.',
  keywords: [
    'commercial vehicle insurance Hyderabad',
    'Ashok Leyland insurance',
    'LCV insurance renewal',
    'truck insurance Hyderabad',
  ],
  path: '/insurance',
  image: '/img/insurance-banner.webp',
  imageAlt: 'Ashok Leyland commercial vehicle insurance in Hyderabad',
});

const InsuranceBanner = () => {
  return (
    <div>
      {/* Banner Image */}
      <div className='relative w-full h-64 md:h-80 lg:h-[400px]'>
        <Image
          src='/img/insurance-banner.webp'
          alt='Ashok Leyland commercial vehicle insurance at Saboo AutoZone'
          sizes='100vw'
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
