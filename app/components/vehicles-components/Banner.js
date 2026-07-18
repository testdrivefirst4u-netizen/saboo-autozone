'use client';

import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';

export default function Banner({ imageSrc, altText, breadcrumbTitle }) {
  return (
    <div className='w-full'>
      {/* Banner Image */}
      <div className='relative w-full h-56 sm:h-72 md:h-96 lg:h-[500px] xl:h-[600px]'>
        <Image
          src={imageSrc}
          alt={altText}
          fill
          priority
          className='object-cover object-center'
        />
      </div>
      {/* Breadcrumb */}
      <div className='py-3 bg-white shadow-sm'>
        <div className='max-w-7xl mx-auto px-4'>
          <ol className='flex items-center text-sm text-gray-700'>
            <li>
              <Link
                href='/'
                className='flex items-center gap-1 text-black hover:text-gray-600'
              >
                <IoIosHome className='text-lg' />
                Home
              </Link>
            </li>
            <li className='mx-2 text-gray-400'>/</li>
            <li className='text-gray-500'>{breadcrumbTitle}</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
