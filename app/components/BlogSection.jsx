'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !Array.isArray(data.data)) return;
        setBlogs(data.data.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!loading && blogs.length === 0) return null;

  return (
    <section className='py-16 bg-white'>
      <div className='max-w-7xl mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12'
        >
          <div className='text-center sm:text-left max-w-2xl mx-auto sm:mx-0'>
            <span className='text-xs font-bold uppercase tracking-widest text-[#9E2A31]'>
              Blog
            </span>
            <h2 className='text-3xl md:text-4xl font-semibold text-gray-900 mt-2'>
              Insights &amp; Guides
            </h2>
            <p className='text-gray-600 text-lg mt-3'>
              Practical advice on buying, financing, and maintaining commercial vehicles.
            </p>
          </div>
          <Link
            href='/blogs'
            className='hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E2A31] shrink-0'
          >
            View All Articles
            <ArrowRight size={15} />
          </Link>
        </motion.div>

        {loading ? (
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
            {[...Array(4)].map((_, i) => (
              <div key={i} className='rounded-3xl border border-gray-100 overflow-hidden'>
                <div className='h-40 bg-gray-100 animate-pulse' />
                <div className='p-5 space-y-2'>
                  <div className='h-3 w-16 bg-gray-100 rounded animate-pulse' />
                  <div className='h-4 w-full bg-gray-100 rounded animate-pulse' />
                  <div className='h-4 w-2/3 bg-gray-100 rounded animate-pulse' />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
            {blogs.map((post, index) => (
              <motion.div
                key={post._id || post.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  href={`/blogs/${post.slug}`}
                  className='group h-full flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden'
                >
                  <div className='relative h-40 bg-gray-100 overflow-hidden'>
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes='(max-width: 768px) 100vw, 25vw'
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
                    <h3 className='font-semibold text-gray-900 leading-snug line-clamp-2'>
                      {post.title}
                    </h3>
                    <p className='text-gray-500 text-sm mt-2 line-clamp-2 flex-1'>
                      {post.excerpt}
                    </p>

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
              </motion.div>
            ))}
          </div>
        )}

        <div className='sm:hidden text-center mt-8'>
          <Link
            href='/blogs'
            className='inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E2A31]'
          >
            View All Articles
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
