import { Skeleton, SkeletonCard } from '../../components/Skeleton';

export default function Loading() {
  return (
    <div>
      <div className='bg-gradient-to-br from-[#9E2A31] to-[#7f2127] py-14'>
        <div className='max-w-7xl mx-auto px-4'>
          <Skeleton className='h-4 w-40 mb-4 bg-white/20' />
          <Skeleton className='h-9 w-72 mb-3 bg-white/20' />
          <Skeleton className='h-5 w-96 bg-white/20' />
        </div>
      </div>
      <div className='max-w-7xl mx-auto px-4 py-14'>
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} imageClassName='h-48' />
          ))}
        </div>
      </div>
    </div>
  );
}
