import { Skeleton, SkeletonText } from '../../components/Skeleton';

export default function Loading() {
  return (
    <div>
      {/* Banner */}
      <Skeleton className='w-full h-56 sm:h-72 md:h-96 lg:h-[500px] xl:h-[600px] rounded-none' />

      <div className='max-w-6xl mx-auto px-4 my-5 space-y-6'>
        {/* Intro card */}
        <div className='rounded-3xl border border-gray-100 bg-white p-5 md:p-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12'>
            <Skeleton className='h-64 w-full' />
            <div className='space-y-4'>
              <Skeleton className='h-8 w-3/4' />
              <Skeleton className='h-5 w-1/3' />
              <SkeletonText lines={3} />
              <div className='flex gap-3 mt-6'>
                <Skeleton className='h-11 w-32 rounded-full' />
                <Skeleton className='h-11 w-32 rounded-full' />
              </div>
            </div>
          </div>
        </div>

        {/* Title bar + spec cards */}
        <div>
          <Skeleton className='h-9 w-72 mb-4' />
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4'>
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className='h-28' />
            ))}
          </div>
        </div>

        {/* Spec accordion */}
        <div className='grid lg:grid-cols-2 gap-10'>
          <Skeleton className='h-96 w-full' />
          <div className='space-y-3'>
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className='h-14 w-full' />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
