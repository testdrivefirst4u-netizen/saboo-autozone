import Image from 'next/image';
import Link from 'next/link';
import { IoIosHome } from 'react-icons/io';
import { FiPhoneCall, FiMapPin } from 'react-icons/fi';
import RequestCallback from '../../components/Forms/homepageForm';
import { showroomLocation } from '../../constants/showrooms-outlets/showrooms';
import { SeoData } from '../../meta';

export const metadata = {
  title: SeoData.Contact.title,
  description: SeoData.Contact.description,
  keywords: SeoData.Contact.keywords,
  alternates: {
    canonical: 'https://sabooautozone.com/contact',
  },
  openGraph: {
    title: SeoData.Contact.title,
    description: SeoData.Contact.description,
    url: 'https://sabooautozone.com/contact',
    siteName: 'Saboo AutoZone',
    images: [{ url: SeoData.Contact.image, width: 1200, height: 630 }],
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <>
      <Image
        src='/img/contact-banner.webp'
        alt='Contact Saboo AutoZone'
        width={1600}
        height={500}
        className='w-full h-auto object-cover'
        priority
      />

      <div className='bg-white shadow-sm py-3'>
        <div className='max-w-6xl mx-auto px-4'>
          <ol className='flex items-center space-x-2 text-sm text-gray-600'>
            <li>
              <Link href='/' className='flex items-center gap-1 text-gray-800 hover:text-blue-600'>
                <IoIosHome className='text-lg' /> Home
              </Link>
            </li>
            <li>/</li>
            <li className='text-gray-500 font-medium'>Contact Us</li>
          </ol>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-10'>
        <h1 className='text-3xl font-bold text-gray-800 mb-2'>Get in Touch</h1>
        <p className='text-gray-600 mb-8'>
          Reach out to any of our Saboo AutoZone outlets across Hyderabad for sales,
          service, finance or insurance enquiries. Call{' '}
          <a href='tel:+919100255555' className='text-[#9E2A31] font-semibold'>
            +91 91002 55555
          </a>{' '}
          or visit your nearest showroom below.
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {showroomLocation.map((outlet) => (
            <div
              key={outlet.location}
              className='border border-gray-200 rounded-lg shadow-sm p-5 hover:shadow-md transition'
            >
              <h3 className='text-lg font-semibold text-gray-800 mb-2'>
                {outlet.location}
              </h3>
              <p className='flex items-start gap-2 text-sm text-gray-600 mb-2'>
                <FiMapPin className='mt-0.5 shrink-0 text-[#9E2A31]' />
                {outlet.address}
              </p>
              <p className='flex items-center gap-2 text-sm text-gray-600 mb-3'>
                <FiPhoneCall className='text-[#9E2A31]' />
                <a href={`tel:${outlet.number.replace(/\s/g, '')}`} className='hover:text-blue-600'>
                  {outlet.number}
                </a>
              </p>
              <a
                href={outlet.direction}
                target='_blank'
                rel='noopener noreferrer'
                className='text-sm font-medium text-blue-600 hover:underline'
              >
                Get Directions
              </a>
            </div>
          ))}
        </div>
      </div>

      <RequestCallback />
    </>
  );
}
