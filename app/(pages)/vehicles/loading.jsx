import { Skeleton, SkeletonCard } from '../../components/Skeleton';

export default function Loading() {
  return (
    <div>
      <Skeleton className='w-full h-56 sm:h-72 md:h-96 lg:h-[500px] rounded-none' />
      <div className='max-w-7xl mx-auto px-4 py-14'>
        {[...Array(3)].map((_, section) => (
          <div key={section} className='mb-12'>
            <Skeleton className='h-7 w-56 mb-6' />
            <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
              {[...Array(4)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
