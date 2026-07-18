'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, Loader2, ExternalLink } from 'lucide-react';
import { SkeletonTableRows } from '../../../components/Skeleton';

export default function AdminVehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/vehicles?all=true');
      const data = await res.json();
      if (res.ok) {
        setVehicles(data.data || []);
      } else {
        toast.error(data.error || 'Failed to load vehicles');
      }
    } catch {
      toast.error('Network error loading vehicles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/vehicles/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Vehicle deleted');
        setVehicles((prev) => prev.filter((v) => v._id !== id));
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
          <h1 className='text-3xl font-extrabold text-gray-900'>Vehicles</h1>
          <p className='text-gray-500 mt-1'>Manage the vehicle catalog and SEO.</p>
        </div>
        <Link
          href='/admin/vehicles/new'
          className='inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition'
        >
          <Plus size={18} /> Add Vehicle
        </Link>
      </div>

      {loading ? (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Vehicle</th>
                <th className='text-left px-4 py-3'>Slug</th>
                <th className='text-left px-4 py-3'>Status</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <SkeletonTableRows rows={6} cols={4} />
          </table>
        </div>
      ) : vehicles.length === 0 ? (
        <div className='text-center py-20 text-gray-400'>
          No vehicles yet.{' '}
          <Link href='/admin/vehicles/new' className='text-indigo-600 font-medium'>
            Add your first one
          </Link>
          , or run the migration script to import the existing catalog (see{' '}
          <code>scripts/seedVehicles.mjs</code>).
        </div>
      ) : (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Vehicle</th>
                <th className='text-left px-4 py-3'>Slug</th>
                <th className='text-left px-4 py-3'>Status</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {vehicles.map((v) => (
                <tr key={v._id} className='hover:bg-gray-50'>
                  <td className='px-4 py-3'>
                    <div className='flex items-center gap-3'>
                      <div className='relative w-14 h-10 rounded border border-gray-200 bg-gray-50 overflow-hidden shrink-0'>
                        {v.image && <Image src={v.image} alt='' fill className='object-cover' />}
                      </div>
                      <span className='font-medium text-gray-800'>{v.title}</span>
                    </div>
                  </td>
                  <td className='px-4 py-3 text-gray-500'>{v.slug}</td>
                  <td className='px-4 py-3'>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        v.isPublished
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {v.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className='px-4 py-3'>
                    <div className='flex items-center justify-end gap-3'>
                      <a
                        href={`/${v.slug}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        aria-label='View live page'
                        className='text-gray-400 hover:text-gray-700'
                      >
                        <ExternalLink size={16} />
                      </a>
                      <Link
                        href={`/admin/vehicles/${v._id}`}
                        aria-label='Edit'
                        className='text-indigo-600 hover:text-indigo-800'
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(v._id, v.title)}
                        disabled={deletingId === v._id}
                        aria-label='Delete'
                        className='text-red-500 hover:text-red-700 disabled:opacity-50'
                      >
                        {deletingId === v._id ? (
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
