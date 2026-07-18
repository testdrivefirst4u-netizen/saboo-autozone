import { Skeleton, SkeletonText } from '../../../components/Skeleton';

export default function Loading() {
  return (
    <div>
      <div className='bg-gradient-to-br from-[#9E2A31] to-[#7f2127] py-14'>
        <div className='max-w-4xl mx-auto px-4'>
          <Skeleton className='h-4 w-56 mb-4 bg-white/20' />
          <Skeleton className='h-6 w-24 mb-3 rounded-full bg-white/20' />
          <Skeleton className='h-10 w-full max-w-lg bg-white/20' />
          <Skeleton className='h-4 w-48 mt-5 bg-white/20' />
        </div>
      </div>
      <div className='max-w-4xl mx-auto px-4 py-12'>
        <Skeleton className='w-full h-56 sm:h-80 md:h-96 rounded-3xl mb-10' />
        <SkeletonText lines={10} />
      </div>
    </div>
  );
}
