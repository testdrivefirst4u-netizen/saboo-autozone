import Link from 'next/link';
import Image from 'next/image';
import { IoIosHome } from 'react-icons/io';
import { ArrowRight, Calendar } from 'lucide-react';
import { getAllBlogs } from '../../../lib/getBlogs';
import { buildMetadata } from '../../../lib/seo';

// Blog content only changes via the admin CMS, which already calls
// revalidatePath('/blogs') on save/delete — this time-based window is
// just a safety net. Without it, every visit re-fetched every post.
export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Commercial Vehicle Tips & Guides | Saboo AutoZone',
  description:
    'Practical advice on buying, financing and maintaining commercial vehicles. Read expert guides and insights from Saboo AutoZone, Hyderabad.',
  keywords:
    'commercial vehicle buying guide, LCV maintenance tips, truck finance guide, Ashok Leyland blog, CNG commercial vehicle benefits',
  path: '/blogs',
});

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default async function BlogsPage() {
  const blogs = await getAllBlogs();

  return (
    <div>
      {/* Header */}
      <div className='bg-gradient-to-br from-[#9E2A31] to-[#7f2127] py-14'>
        <div className='max-w-7xl mx-auto px-4'>
          <ol className='flex items-center text-sm text-white/70 mb-4'>
            <li>
              <Link href='/' className='flex items-center gap-1 hover:text-white'>
                <IoIosHome className='text-lg' />
                Home
              </Link>
            </li>
            <li className='mx-2'>/</li>
            <li className='text-white'>Blog</li>
          </ol>
          <h1 className='text-3xl md:text-4xl font-bold text-white'>Insights &amp; Guides</h1>
          <p className='text-white/80 mt-2 max-w-xl'>
            Practical advice on buying, financing, and maintaining commercial vehicles.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className='max-w-7xl mx-auto px-4 py-14'>
        {blogs.length === 0 ? (
          <p className='text-center text-gray-400 py-20'>No blog posts yet.</p>
        ) : (
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {blogs.map((post) => (
              <Link
                key={post._id || post.slug}
                href={`/blogs/${post.slug}`}
                className='group flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden'
              >
                <div className='relative h-48 bg-gray-100 overflow-hidden'>
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes='(max-width: 768px) 100vw, 33vw'
                      className='object-cover group-hover:scale-105 transition-transform duration-300'
                    />
                  ) : (
                    <div className='w-full h-full flex items-center justify-center text-gray-300 text-xs'>
                      No image
                    </div>
                  )}
                  {post.category && (
                    <span className='absolute top-3 left-3 bg-white/95 text-[#9E2A31] text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full'>
                      {post.category}
                    </span>
                  )}
                </div>

                <div className='p-5 flex flex-col flex-1'>
                  <h2 className='font-semibold text-lg text-gray-900 leading-snug line-clamp-2'>
                    {post.title}
                  </h2>
                  <p className='text-gray-500 text-sm mt-2 line-clamp-3 flex-1'>{post.excerpt}</p>

                  <div className='flex items-center justify-between mt-5 pt-4 border-t border-gray-100'>
                    {post.createdAt && (
                      <span className='inline-flex items-center gap-1.5 text-xs text-gray-400'>
                        <Calendar size={12} />
                        {formatDate(post.createdAt)}
                      </span>
                    )}
                    <span className='inline-flex items-center gap-1 text-xs font-semibold text-[#9E2A31] group-hover:gap-1.5 transition-all'>
                      Read More
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
