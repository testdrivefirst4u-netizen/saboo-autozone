import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { IoIosHome } from 'react-icons/io';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { getBlogBySlug, getAllBlogs } from '../../../../lib/getBlogs';
import StructuredData from '../../../components/StructuredData';
import {
  buildMetadata,
  breadcrumbSchema as buildBreadcrumbSchema,
  absoluteUrl,
  ORGANIZATION_ID,
  SITE_NAME,
} from '../../../../lib/seo';

// Blog content only changes via the admin CMS, which already calls
// revalidatePath() on save/delete — this time-based window is just a
// safety net. Without it the page had no cache config at all, so every
// visit re-ran the Mongoose lookup and re-rendered from scratch.
export const revalidate = 3600;

// Pre-render every published post at build time (see the same note on the
// vehicle page) — posts published later render on first request.
export async function generateStaticParams() {
  const blogs = await getAllBlogs();
  return blogs.filter((b) => b.slug).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return {
      title: 'Page Not Found | Saboo AutoZone',
      robots: { index: false, follow: true },
    };
  }

  const title = post.seo?.title || `${post.title} | Saboo AutoZone Blog`;
  const description = post.seo?.description || post.excerpt;

  return buildMetadata({
    title,
    description,
    keywords: post.seo?.keywords,
    path: `/blogs/${post.slug}`,
    image: post.coverImage,
    imageAlt: post.title,
    type: 'article',
    article: {
      ...(post.createdAt && { publishedTime: new Date(post.createdAt).toISOString() }),
      ...((post.updatedAt || post.createdAt) && {
        modifiedTime: new Date(post.updatedAt || post.createdAt).toISOString(),
      }),
      authors: [post.author || SITE_NAME],
      ...(post.category && { section: post.category }),
      ...(post.tags?.length > 0 && { tags: post.tags }),
    },
  });
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const allBlogs = await getAllBlogs();
  const related = allBlogs.filter((b) => b.slug !== slug).slice(0, 3);

  const paragraphs = (post.content || '').split(/\n{2,}/).filter(Boolean);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seo?.description || post.excerpt,
    image: post.coverImage ? [absoluteUrl(post.coverImage)] : undefined,
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    inLanguage: 'en-IN',
    ...(post.category && { articleSection: post.category }),
    ...(post.tags?.length > 0 && { keywords: post.tags.join(', ') }),
    author: { '@type': 'Organization', name: post.author || SITE_NAME, url: absoluteUrl('') },
    publisher: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/img/logo.webp') },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/blogs/${post.slug}`) },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '' },
    { name: 'Blog', path: '/blogs' },
    { name: post.title, path: `/blogs/${post.slug}` },
  ]);

  return (
    <div>
      <StructuredData data={[articleSchema, breadcrumbSchema]} />
      {/* Header */}
      <div className='bg-gradient-to-br from-[#9E2A31] to-[#7f2127] py-14'>
        <div className='max-w-4xl mx-auto px-4'>
          <ol className='flex items-center text-sm text-white/70 mb-4'>
            <li>
              <Link href='/' className='flex items-center gap-1 hover:text-white'>
                <IoIosHome className='text-lg' />
                Home
              </Link>
            </li>
            <li className='mx-2'>/</li>
            <li>
              <Link href='/blogs' className='hover:text-white'>
                Blog
              </Link>
            </li>
            <li className='mx-2'>/</li>
            <li className='text-white line-clamp-1'>{post.title}</li>
          </ol>

          {post.category && (
            <span className='inline-block bg-white/15 text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-3'>
              {post.category}
            </span>
          )}
          <h1 className='text-2xl md:text-4xl font-bold text-white leading-tight'>
            {post.title}
          </h1>

          <div className='flex flex-wrap items-center gap-5 mt-5 text-white/80 text-sm'>
            {post.author && (
              <span className='inline-flex items-center gap-1.5'>
                <User size={14} /> {post.author}
              </span>
            )}
            {post.createdAt && (
              <span className='inline-flex items-center gap-1.5'>
                <Calendar size={14} /> {formatDate(post.createdAt)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className='max-w-4xl mx-auto px-4 py-12'>
        {post.coverImage && (
          <div className='relative w-full h-56 sm:h-80 md:h-96 rounded-3xl overflow-hidden mb-10'>
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes='(max-width: 896px) 100vw, 896px'
              className='object-cover'
            />
          </div>
        )}

        <article className='prose prose-lg max-w-none text-gray-700 space-y-5'>
          {paragraphs.length > 0 ? (
            paragraphs.map((para, i) => (
              <p key={i} className='leading-relaxed'>
                {para}
              </p>
            ))
          ) : (
            <p className='text-gray-400'>Content coming soon.</p>
          )}
        </article>

        {post.tags?.length > 0 && (
          <div className='flex flex-wrap gap-2 mt-10 pt-6 border-t border-gray-100'>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className='text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full'
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <Link
          href='/blogs'
          className='inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E2A31] mt-10'
        >
          <ArrowLeft size={15} />
          Back to all articles
        </Link>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <div className='bg-gray-50 py-14'>
          <div className='max-w-7xl mx-auto px-4'>
            <h2 className='text-2xl font-semibold text-gray-900 mb-8'>More Articles</h2>
            <div className='grid gap-6 md:grid-cols-3'>
              {related.map((rp) => (
                <Link
                  key={rp._id || rp.slug}
                  href={`/blogs/${rp.slug}`}
                  className='group flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden'
                >
                  <div className='relative h-40 bg-gray-100 overflow-hidden'>
                    {rp.coverImage ? (
                      <Image
                        src={rp.coverImage}
                        alt={rp.title}
                        fill
                        sizes='(max-width: 768px) 100vw, 33vw'
                        className='object-cover group-hover:scale-105 transition-transform duration-300'
                      />
                    ) : (
                      <div className='w-full h-full flex items-center justify-center text-gray-300 text-xs'>
                        No image
                      </div>
                    )}
                  </div>
                  <div className='p-5'>
                    <h3 className='font-semibold text-gray-900 leading-snug line-clamp-2'>
                      {rp.title}
                    </h3>
                    <p className='text-gray-500 text-sm mt-2 line-clamp-2'>{rp.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
