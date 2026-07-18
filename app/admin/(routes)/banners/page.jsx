'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, Loader2, Link2 } from 'lucide-react';
import { SkeletonTableRows } from '../../../components/Skeleton';

export default function AdminBannersPage() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/banners?all=true');
      const data = await res.json();
      if (res.ok) {
        setBanners(data.data || []);
      } else {
        toast.error(data.error || 'Failed to load banners');
      }
    } catch {
      toast.error('Network error loading banners');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title || 'this banner'}"? This cannot be undone.`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/banners/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Banner deleted');
        setBanners((prev) => prev.filter((b) => b._id !== id));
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
          <h1 className='text-3xl font-extrabold text-gray-900'>Homepage Banners</h1>
          <p className='text-gray-500 mt-1'>
            Manage the hero carousel shown at the top of the homepage.
          </p>
        </div>
        <Link
          href='/admin/banners/new'
          className='inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition'
        >
          <Plus size={18} /> Add Banner
        </Link>
      </div>

      {loading ? (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Banner</th>
                <th className='text-left px-4 py-3'>Order</th>
                <th className='text-left px-4 py-3'>Link</th>
                <th className='text-left px-4 py-3'>Status</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <SkeletonTableRows rows={5} cols={5} />
          </table>
        </div>
      ) : banners.length === 0 ? (
        <div className='text-center py-20 text-gray-400'>
          No banners yet.{' '}
          <Link href='/admin/banners/new' className='text-indigo-600 font-medium'>
            Add your first one
          </Link>
          . Until then, the homepage shows a default fallback banner.
        </div>
      ) : (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Banner</th>
                <th className='text-left px-4 py-3'>Order</th>
                <th className='text-left px-4 py-3'>Link</th>
                <th className='text-left px-4 py-3'>Status</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {banners.map((b) => (
                <tr key={b._id} className='hover:bg-gray-50'>
                  <td className='px-4 py-3'>
                    <div className='flex items-center gap-3'>
                      <div className='relative w-20 h-11 rounded border border-gray-200 bg-gray-50 overflow-hidden shrink-0'>
                        {b.desktopImage && (
                          <Image src={b.desktopImage} alt='' fill className='object-cover' />
                        )}
                      </div>
                      <span className='font-medium text-gray-800'>
                        {b.title || 'Untitled banner'}
                      </span>
                    </div>
                  </td>
                  <td className='px-4 py-3 text-gray-500'>{b.order ?? 0}</td>
                  <td className='px-4 py-3 text-gray-500'>
                    {b.link ? (
                      <span className='inline-flex items-center gap-1'>
                        <Link2 size={13} /> {b.link}
                      </span>
                    ) : (
                      <span className='text-gray-300'>—</span>
                    )}
                  </td>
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
                      <Link
                        href={`/admin/banners/${b._id}`}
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
