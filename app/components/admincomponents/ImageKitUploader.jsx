'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { Loader2, Upload, X } from 'lucide-react';

async function uploadFile(file, folder) {
  const authRes = await fetch('/api/imagekit-auth');
  if (!authRes.ok) {
    throw new Error(
      authRes.status === 401
        ? 'Your session has expired. Please log in again.'
        : 'Failed to get upload authorization'
    );
  }
  const auth = await authRes.json();

  const formData = new FormData();
  formData.append('file', file);
  formData.append('fileName', file.name);
  formData.append('publicKey', process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY);
  formData.append('signature', auth.signature);
  formData.append('expire', auth.expire);
  formData.append('token', auth.token);
  if (folder) formData.append('folder', folder);

  const uploadRes = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    body: formData,
  });

  if (!uploadRes.ok) {
    const err = await uploadRes.json().catch(() => ({}));
    throw new Error(err.message || 'Upload failed');
  }

  const data = await uploadRes.json();
  return data.url;
}

/** Single-image uploader: shows the current image and lets you replace it. */
export function ImageKitUploader({ value, onChange, folder = 'vehicles', label }) {
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setLoading(true);
    try {
      const url = await uploadFile(file, folder);
      onChange(url);
      toast.success('Image uploaded');
    } catch (err) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {label && <label className='block text-sm font-medium mb-1'>{label}</label>}
      <div className='flex items-center gap-3'>
        <div className='relative w-24 h-20 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden shrink-0'>
          {value ? (
            <Image src={value} alt='' fill className='object-cover' />
          ) : (
            <div className='w-full h-full flex items-center justify-center text-gray-300 text-xs'>
              No image
            </div>
          )}
        </div>
        <button
          type='button'
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className='inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50 transition'
        >
          {loading ? <Loader2 size={16} className='animate-spin' /> : <Upload size={16} />}
          {value ? 'Replace' : 'Upload'}
        </button>
        <input
          ref={inputRef}
          type='file'
          accept='image/*'
          className='hidden'
          onChange={handleFile}
        />
      </div>
    </div>
  );
}

/** Multi-image uploader: shows a thumbnail grid with add/remove. */
export function ImageKitMultiUploader({ values = [], onChange, folder = 'vehicles', label }) {
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setLoading(true);
    try {
      const urls = await Promise.all(files.map((file) => uploadFile(file, folder)));
      onChange([...values, ...urls]);
      toast.success(`${urls.length} image${urls.length > 1 ? 's' : ''} uploaded`);
    } catch (err) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const removeAt = (index) => {
    onChange(values.filter((_, i) => i !== index));
  };

  return (
    <div>
      {label && <label className='block text-sm font-medium mb-1'>{label}</label>}
      <div className='flex flex-wrap gap-3'>
        {values.map((src, index) => (
          <div
            key={src + index}
            className='relative w-24 h-20 rounded-lg border border-gray-200 overflow-hidden group'
          >
            <Image src={src} alt='' fill className='object-cover' />
            <button
              type='button'
              onClick={() => removeAt(index)}
              aria-label='Remove image'
              className='absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition'
            >
              <X size={12} />
            </button>
          </div>
        ))}

        <button
          type='button'
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className='w-24 h-20 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 text-gray-400 hover:border-gray-400 hover:text-gray-500 disabled:opacity-50 transition'
        >
          {loading ? <Loader2 size={18} className='animate-spin' /> : <Upload size={18} />}
          <span className='text-[10px]'>Add</span>
        </button>
        <input
          ref={inputRef}
          type='file'
          accept='image/*'
          multiple
          className='hidden'
          onChange={handleFiles}
        />
      </div>
    </div>
  );
}
