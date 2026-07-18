'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { Loader2, Info, Monitor, Smartphone, Link2, Eye } from 'lucide-react';
import { ImageKitUploader } from './ImageKitUploader';

const inputClass =
  'w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white';

const emptyBanner = {
  title: '',
  desktopImage: '',
  mobileImage: '',
  link: '',
  order: 0,
  isPublished: false,
};

function SectionCard({ icon: Icon, title, subtitle, children }) {
  return (
    <section className='bg-white rounded-2xl border border-gray-200 shadow-sm p-6'>
      <div className='flex items-start gap-3 mb-5'>
        <div className='w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0'>
          <Icon size={18} className='text-indigo-600' />
        </div>
        <div>
          <h3 className='font-semibold text-lg text-gray-900 leading-tight'>{title}</h3>
          {subtitle && <p className='text-sm text-gray-500 mt-0.5'>{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function Switch({ checked, onChange }) {
  return (
    <button
      type='button'
      role='switch'
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors shrink-0 ${
        checked ? 'bg-green-500' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export default function BannerEditor({ banner }) {
  const isEdit = Boolean(banner?._id);
  const router = useRouter();

  const [form, setForm] = useState({ ...emptyBanner, ...banner });
  const [saving, setSaving] = useState(false);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const submit = async () => {
    if (!form.desktopImage) {
      toast.error('Desktop image is required');
      return;
    }

    const payload = { ...form, order: Number(form.order) || 0 };

    setSaving(true);
    try {
      const res = await fetch(isEdit ? `/api/banners/${banner._id}` : '/api/banners', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success(isEdit ? 'Banner updated' : 'Banner created');
        router.push('/admin/banners');
        router.refresh();
      } else {
        toast.error(data.error || 'Something went wrong');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    submit();
  };

  return (
    <form onSubmit={onSubmit} className='max-w-6xl'>
      <div className='grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6'>
        {/* Main column */}
        <div className='space-y-6 min-w-0'>
          <SectionCard icon={Info} title='Basic Info'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium'>
                  Internal Label <span className='text-gray-400 font-normal'>(admin only)</span>
                </label>
                <input
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => set('title', e.target.value)}
                  placeholder='e.g. Monsoon Offer Banner'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>
                  Display Order <span className='text-gray-400 font-normal'>(lowest first)</span>
                </label>
                <input
                  type='number'
                  className={inputClass}
                  value={form.order}
                  onChange={(e) => set('order', e.target.value)}
                />
              </div>
              <div className='md:col-span-2'>
                <label className='flex items-center gap-1.5 text-sm font-medium'>
                  <Link2 size={14} /> Link URL{' '}
                  <span className='text-gray-400 font-normal'>(optional)</span>
                </label>
                <input
                  className={inputClass}
                  value={form.link}
                  onChange={(e) => set('link', e.target.value)}
                  placeholder='/vehicles or https://example.com'
                />
                <p className='text-xs text-gray-400 mt-1'>
                  Clicking the banner will navigate here. Leave blank for a non-clickable banner.
                </p>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            icon={Monitor}
            title='Desktop Image'
            subtitle='Recommended size: 1920 × 800px (landscape). JPG or WebP, under 500KB for fast loading.'
          >
            <ImageKitUploader
              folder='banners'
              value={form.desktopImage}
              onChange={(url) => set('desktopImage', url)}
            />
          </SectionCard>

          <SectionCard
            icon={Smartphone}
            title='Mobile Image'
            subtitle='Recommended size: 750 × 1000px (portrait). Optional — falls back to the desktop image if left empty.'
          >
            <ImageKitUploader
              folder='banners'
              value={form.mobileImage}
              onChange={(url) => set('mobileImage', url)}
            />
          </SectionCard>
        </div>

        {/* Sticky sidebar: publish + preview */}
        <div className='space-y-6 lg:sticky lg:top-20 lg:self-start'>
          <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-5'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='font-semibold text-gray-900'>
                  {form.isPublished ? 'Published' : 'Draft'}
                </p>
                <p className='text-xs text-gray-500 mt-0.5'>
                  {form.isPublished
                    ? 'Showing in the homepage carousel.'
                    : 'Hidden from the homepage.'}
                </p>
              </div>
              <Switch checked={form.isPublished} onChange={(v) => set('isPublished', v)} />
            </div>

            <button
              type='submit'
              disabled={saving}
              className='w-full mt-4 inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 transition shadow-sm'
            >
              {saving && <Loader2 size={18} className='animate-spin' />}
              {saving
                ? 'Saving...'
                : isEdit
                ? form.isPublished
                  ? 'Save & Publish'
                  : 'Save Draft'
                : form.isPublished
                ? 'Create & Publish'
                : 'Create Draft'}
            </button>

            <a
              href='/'
              target='_blank'
              rel='noopener noreferrer'
              className='mt-3 flex items-center justify-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition'
            >
              <Eye size={14} /> View homepage
            </a>
          </div>

          {/* Preview */}
          <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-5'>
            <p className='text-xs font-bold uppercase tracking-wide text-gray-400 mb-3'>
              Preview
            </p>

            <p className='text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1'>
              <Monitor size={12} /> Desktop
            </p>
            <div className='rounded-xl border border-gray-100 bg-gray-50 overflow-hidden aspect-[1920/800] mb-4'>
              {form.desktopImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.desktopImage} alt='' className='w-full h-full object-cover' />
              ) : (
                <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>
                  No image yet
                </div>
              )}
            </div>

            <p className='text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1'>
              <Smartphone size={12} /> Mobile
            </p>
            <div className='rounded-xl border border-gray-100 bg-gray-50 overflow-hidden aspect-[750/1000] max-w-[160px]'>
              {form.mobileImage || form.desktopImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.mobileImage || form.desktopImage}
                  alt=''
                  className='w-full h-full object-cover'
                />
              ) : (
                <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs text-center px-2'>
                  No image yet
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
