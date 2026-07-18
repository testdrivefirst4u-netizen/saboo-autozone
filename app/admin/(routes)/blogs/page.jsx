'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, Loader2, ExternalLink } from 'lucide-react';
import { SkeletonTableRows } from '../../../components/Skeleton';

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/blogs?all=true');
      const data = await res.json();
      if (res.ok) {
        setBlogs(data.data || []);
      } else {
        toast.error(data.error || 'Failed to load blog posts');
      }
    } catch {
      toast.error('Network error loading blog posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Blog post deleted');
        setBlogs((prev) => prev.filter((b) => b._id !== id));
      } else {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error || 'Failed to delete');
      }
    } catch {
      toast.error('Network error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className='p-6'>
      <div className='flex items-center justify-between mb-6'>
        <div>
          <h1 className='text-3xl font-extrabold text-gray-900'>Blogs</h1>
          <p className='text-gray-500 mt-1'>Manage blog posts and SEO.</p>
        </div>
        <Link
          href='/admin/blogs/new'
          className='inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition'
        >
          <Plus size={18} /> Add Blog Post
        </Link>
      </div>

      {loading ? (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Post</th>
                <th className='text-left px-4 py-3'>Category</th>
                <th className='text-left px-4 py-3'>Status</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <SkeletonTableRows rows={6} cols={4} />
          </table>
        </div>
      ) : blogs.length === 0 ? (
        <div className='text-center py-20 text-gray-400'>
          No blog posts yet.{' '}
          <Link href='/admin/blogs/new' className='text-indigo-600 font-medium'>
            Add your first one
          </Link>
          .
        </div>
      ) : (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Post</th>
                <th className='text-left px-4 py-3'>Category</th>
                <th className='text-left px-4 py-3'>Status</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {blogs.map((b) => (
                <tr key={b._id} className='hover:bg-gray-50'>
                  <td className='px-4 py-3'>
                    <div className='flex items-center gap-3'>
                      <div className='relative w-14 h-10 rounded border border-gray-200 bg-gray-50 overflow-hidden shrink-0'>
                        {b.coverImage && (
                          <Image src={b.coverImage} alt='' fill className='object-cover' />
                        )}
                      </div>
                      <span className='font-medium text-gray-800 line-clamp-1'>{b.title}</span>
                    </div>
                  </td>
                  <td className='px-4 py-3 text-gray-500'>{b.category || 'General'}</td>
                  <td className='px-4 py-3'>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        b.isPublished
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {b.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className='px-4 py-3'>
                    <div className='flex items-center justify-end gap-3'>
                      <a
                        href={`/blogs/${b.slug}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        aria-label='View live page'
                        className='text-gray-400 hover:text-gray-700'
                      >
                        <ExternalLink size={16} />
                      </a>
                      <Link
                        href={`/admin/blogs/${b._id}`}
                        aria-label='Edit'
                        className='text-indigo-600 hover:text-indigo-800'
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(b._id, b.title)}
                        disabled={deletingId === b._id}
                        aria-label='Delete'
                        className='text-red-500 hover:text-red-700 disabled:opacity-50'
                      >
                        {deletingId === b._id ? (
                          <Loader2 size={16} className='animate-spin' />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
