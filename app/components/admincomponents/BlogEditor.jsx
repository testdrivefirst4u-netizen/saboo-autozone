'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import {
  Loader2,
  Info,
  Image as ImageIcon,
  FileText,
  Search,
  Globe,
  Eye,
  Tag,
} from 'lucide-react';
import { ImageKitUploader } from './ImageKitUploader';

const inputClass =
  'w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white';

const emptyBlog = {
  slug: '',
  title: '',
  excerpt: '',
  content: '',
  coverImage: '',
  author: 'Saboo AutoZone',
  category: 'General',
  tagsText: '',
  seo: { title: '', description: '', keywords: '' },
  isPublished: false,
};

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function SectionCard({ id, icon: Icon, title, subtitle, children }) {
  return (
    <section id={id} className='bg-white rounded-2xl border border-gray-200 shadow-sm p-6'>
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

export default function BlogEditor({ blog }) {
  const isEdit = Boolean(blog?._id);
  const router = useRouter();

  const [form, setForm] = useState({
    ...emptyBlog,
    ...blog,
    tagsText: (blog?.tags || []).join(', '),
    seo: { ...emptyBlog.seo, ...blog?.seo },
  });
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEdit);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const setSeo = (field, value) =>
    setForm((prev) => ({ ...prev, seo: { ...prev.seo, [field]: value } }));

  const onTitleChange = (title) => {
    set('title', title);
    if (!slugTouched) set('slug', slugify(title));
  };

  const submit = async () => {
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }

    const { tagsText, ...rest } = form;
    const payload = {
      ...rest,
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };

    setSaving(true);
    try {
      const res = await fetch(isEdit ? `/api/blogs/${blog._id}` : '/api/blogs', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success(isEdit ? 'Blog post updated' : 'Blog post created');
        router.push('/admin/blogs');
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

  const seoTitle = form.seo.title || form.title || 'Blog Title';
  const seoDescription =
    form.seo.description || form.excerpt || 'A description will appear here once you add one.';

  return (
    <form onSubmit={onSubmit} className='max-w-6xl'>
      <div className='grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6'>
        {/* Main column */}
        <div className='space-y-6 min-w-0'>
          <SectionCard id='basic-info' icon={Info} title='Basic Info'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='md:col-span-2'>
                <label className='block text-sm font-medium'>
                  Title <span className='text-red-500'>*</span>
                </label>
                <input
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => onTitleChange(e.target.value)}
                  placeholder='e.g. How to Choose the Right LCV for Your Business'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>
                  URL Slug <span className='text-gray-400 font-normal'>(page URL)</span>
                </label>
                <input
                  className={inputClass}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set('slug', e.target.value);
                  }}
                  placeholder='choosing-right-lcv-for-your-business'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Category</label>
                <input
                  className={inputClass}
                  value={form.category}
                  onChange={(e) => set('category', e.target.value)}
                  placeholder='Buying Guide, Maintenance, Finance...'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Author</label>
                <input
                  className={inputClass}
                  value={form.author}
                  onChange={(e) => set('author', e.target.value)}
                />
              </div>
              <div>
                <label className='flex items-center gap-1.5 text-sm font-medium'>
                  <Tag size={14} /> Tags
                </label>
                <input
                  className={inputClass}
                  value={form.tagsText}
                  onChange={(e) => set('tagsText', e.target.value)}
                  placeholder='comma, separated, tags'
                />
              </div>
            </div>
            <div className='mt-4'>
              <label className='block text-sm font-medium'>Excerpt</label>
              <textarea
                className={inputClass}
                rows={2}
                value={form.excerpt}
                onChange={(e) => set('excerpt', e.target.value)}
                placeholder='A short summary shown on cards and previews.'
              />
            </div>
          </SectionCard>

          <SectionCard id='cover' icon={ImageIcon} title='Cover Image'>
            <ImageKitUploader
              folder='blogs'
              value={form.coverImage}
              onChange={(url) => set('coverImage', url)}
            />
            <p className='text-xs text-gray-400 mt-2'>
              This image is also used as the social-share (Open Graph) image — see the preview on
              the right.
            </p>
          </SectionCard>

          <SectionCard id='content' icon={FileText} title='Content'>
            <textarea
              className={`${inputClass} font-mono text-sm`}
              rows={16}
              value={form.content}
              onChange={(e) => set('content', e.target.value)}
              placeholder='Write the blog post content here. Leave a blank line between paragraphs.'
            />
          </SectionCard>

          <SectionCard
            id='seo'
            icon={Search}
            title='SEO'
            subtitle='Controls how this post appears in search results and when shared on social media.'
          >
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium'>Meta Title</label>
                <input
                  className={inputClass}
                  value={form.seo.title}
                  onChange={(e) => setSeo('title', e.target.value)}
                  placeholder='Falls back to an auto-generated title if left blank'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Meta Description</label>
                <textarea
                  className={inputClass}
                  rows={3}
                  value={form.seo.description}
                  onChange={(e) => setSeo('description', e.target.value)}
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Meta Keywords</label>
                <input
                  className={inputClass}
                  value={form.seo.keywords}
                  onChange={(e) => setSeo('keywords', e.target.value)}
                  placeholder='comma, separated, keywords'
                />
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Sticky sidebar: publish + previews */}
        <div className='space-y-6 lg:sticky lg:top-20 lg:self-start'>
          <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-5'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='font-semibold text-gray-900'>
                  {form.isPublished ? 'Published' : 'Draft'}
                </p>
                <p className='text-xs text-gray-500 mt-0.5'>
                  {form.isPublished
                    ? 'Live on the site right now.'
                    : 'Hidden from the public site.'}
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

            {isEdit && form.slug && (
              <a
                href={`/blogs/${form.slug}`}
                target='_blank'
                rel='noopener noreferrer'
                className='mt-3 flex items-center justify-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition'
              >
                <Eye size={14} /> View live page
              </a>
            )}
          </div>

          {/* Card preview */}
          <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-5'>
            <p className='text-xs font-bold uppercase tracking-wide text-gray-400 mb-3'>
              Card Preview
            </p>
            <div className='rounded-2xl border border-gray-100 bg-[#eee] overflow-hidden'>
              <div className='h-36 bg-gray-200 relative'>
                {form.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.coverImage} alt='' className='w-full h-full object-cover' />
                ) : (
                  <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>
                    No image yet
                  </div>
                )}
              </div>
              <div className='bg-white p-4'>
                <span className='text-[10px] font-bold uppercase tracking-wide text-[#9E2A31]'>
                  {form.category || 'General'}
                </span>
                <p className='font-semibold mt-1 line-clamp-2'>{form.title || 'Blog Title'}</p>
                <p className='text-gray-500 text-xs mt-1.5 line-clamp-2'>
                  {form.excerpt || 'Excerpt will appear here.'}
                </p>
              </div>
            </div>
          </div>

          {/* Social share preview */}
          <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-5'>
            <p className='text-xs font-bold uppercase tracking-wide text-gray-400 mb-3'>
              Social Share Preview
            </p>
            <div className='rounded-xl border border-gray-200 overflow-hidden'>
              <div className='h-32 bg-gray-100 relative'>
                {form.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.coverImage} alt='' className='w-full h-full object-cover' />
                ) : (
                  <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>
                    No image yet
                  </div>
                )}
              </div>
              <div className='p-3 bg-gray-50'>
                <p className='flex items-center gap-1 text-[11px] text-gray-400 uppercase tracking-wide'>
                  <Globe size={11} /> sabooautozone.com
                </p>
                <p className='font-semibold text-sm text-gray-900 mt-1 truncate'>{seoTitle}</p>
                <p className='text-xs text-gray-500 mt-0.5 line-clamp-2'>{seoDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
