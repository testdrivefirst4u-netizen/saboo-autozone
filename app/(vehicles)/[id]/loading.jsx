'use client';

import Image from 'next/image';

export default function Loading() {
  return (
    <div className='relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 overflow-hidden'>
      {/* Floating Background Shapes */}
      <div className='absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob'></div>
      <div className='absolute top-1/2 right-0 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000'></div>
      <div className='absolute bottom-0 left-1/4 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000'></div>

      {/* Logo with bounce animation */}
      <div className='mb-8 animate-bounce'>
        <Image
          src='/img/logo.webp'
          alt='Company Logo'
          width={140}
          height={140}
          className='object-contain'
        />
      </div>

      {/* Spinner and text */}
      <div className='flex flex-col items-center'>
        <div className='relative w-16 h-16 mb-4'>
          <div className='absolute inset-0 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin'></div>
          <div className='absolute inset-0 rounded-full border-l-4 border-r-4 border-purple-500 animate-spin animation-delay-500'></div>
        </div>
        <p className='text-gray-800 text-xl font-semibold tracking-wide'>
          Loading vehicle details...
        </p>
      </div>

      {/* Optional slogan or tagline */}
      <p className='mt-6 text-gray-400 italic animate-pulse'>
        Sit back, we’re getting your vehicle ready!
      </p>

      <style jsx>{`
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
      `}</style>
    </div>
  );
}
