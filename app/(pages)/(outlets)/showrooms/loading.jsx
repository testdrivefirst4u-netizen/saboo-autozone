import { Skeleton } from '../../../components/Skeleton';

export default function Loading() {
  return (
    <div>
      <Skeleton className='w-full h-[300px] rounded-none' />
      <div className='max-w-6xl mx-auto px-4 my-10'>
        <Skeleton className='h-7 w-52 mx-auto mb-8' />
        <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {[...Array(6)].map((_, i) => (
            <div key={i} className='rounded-xl overflow-hidden bg-white'>
              <Skeleton className='w-full aspect-video rounded-none' />
              <div className='p-4 space-y-2'>
                <Skeleton className='h-5 w-2/3' />
                <Skeleton className='h-3.5 w-full' />
                <Skeleton className='h-3.5 w-1/2' />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
