import { Skeleton } from '../../components/Skeleton';

export default function Loading() {
  return (
    <div>
      <div className='bg-gradient-to-br from-[#9E2A31] to-[#7f2127] py-14'>
        <div className='max-w-7xl mx-auto px-4'>
          <Skeleton className='h-4 w-32 mb-4 bg-white/20' />
          <Skeleton className='h-9 w-64 mb-3 bg-white/20' />
          <Skeleton className='h-5 w-80 bg-white/20' />
        </div>
      </div>
      <div className='max-w-7xl mx-auto px-4 py-10'>
        <Skeleton className='h-48 w-full mb-8' />
        <Skeleton className='h-80 w-full' />
      </div>
    </div>
  );
}
