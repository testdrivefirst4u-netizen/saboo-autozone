'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import {
  Loader2,
  Plus,
  Trash2,
  Info,
  Image as ImageIcon,
  Palette,
  Gauge,
  ListChecks,
  FileText,
  Search,
  Globe,
  Eye,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Layers,
} from 'lucide-react';
import { ImageKitUploader, ImageKitMultiUploader } from './ImageKitUploader';

const inputClass =
  'w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white';

const emptyVehicle = {
  slug: '',
  title: '',
  category: 'LCV',
  type: 'SCV Goods Carrier',
  price: '',
  variants: [],
  desc: '',
  banner: '',
  image: '',
  alt: '',
  breadcrumb: '',
  brochure: '',
  colors: [],
  exteriorImages: [],
  interiorImages: [],
  values: { power: '', gvw: '', wheelbase: '', engine: '', fuel: '', payload: '' },
  specs: [],
  specsData: [],
  seo: { title: '', description: '', keywords: '' },
  isPublished: false,
};

const VALUE_ICONS = {
  power: '/icons/power.svg',
  gvw: '/img/gvw.webp',
  wheelbase: '/img/wheel-base.webp',
  engine: '/img/engine.webp',
  fuel: '/img/fuel.webp',
  payload: '/icons/PAYLOAD.svg',
};

const NAV_SECTIONS = [
  { id: 'basic-info', label: 'Basic Info' },
  { id: 'images', label: 'Images' },
  { id: 'variants', label: 'Variants' },
  { id: 'colors', label: 'Colors' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'spec-strip', label: 'Spec Cards' },
  { id: 'tech-specs', label: 'Tech Specs' },
  { id: 'seo', label: 'SEO' },
];

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function SectionCard({ id, icon: Icon, title, subtitle, action, children }) {
  return (
    <section id={id} className='bg-white rounded-2xl border border-gray-200 shadow-sm p-6 scroll-mt-20'>
      <div className='flex items-start justify-between mb-5 gap-4'>
        <div className='flex items-start gap-3'>
          <div className='w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0'>
            <Icon size={18} className='text-indigo-600' />
          </div>
          <div>
            <h3 className='font-semibold text-lg text-gray-900 leading-tight'>{title}</h3>
            {subtitle && <p className='text-sm text-gray-500 mt-0.5'>{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function EmptyRow({ children }) {
  return (
    <div className='w-full border-2 border-dashed border-gray-200 rounded-xl py-6 flex items-center justify-center text-sm text-gray-400'>
      {children}
    </div>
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

export default function VehicleEditor({ vehicle }) {
  const isEdit = Boolean(vehicle?._id);
  const router = useRouter();

  const [form, setForm] = useState({
    ...emptyVehicle,
    ...vehicle,
    // Older vehicles may still have colors as plain hex strings — normalize
    // to { name, hex } so the form always has both fields to edit.
    colors: (vehicle?.colors ?? []).map((c) =>
      typeof c === 'string' ? { name: '', hex: c } : c
    ),
    values: { ...emptyVehicle.values, ...vehicle?.values },
    seo: { ...emptyVehicle.seo, ...vehicle?.seo },
    specsDataText: JSON.stringify(vehicle?.specsData ?? [], null, 2),
  });
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [activeSection, setActiveSection] = useState(NAV_SECTIONS[0].id);
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goToSection = (id) => {
    setActiveSection(id);
    isClickScrolling.current = true;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  };

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const setValues = (field, value) =>
    setForm((prev) => ({ ...prev, values: { ...prev.values, [field]: value } }));
  const setSeo = (field, value) =>
    setForm((prev) => ({ ...prev, seo: { ...prev.seo, [field]: value } }));

  const onTitleChange = (title) => {
    set('title', title);
    if (!slugTouched) set('slug', slugify(title));
  };

  // --- Variants ---
  const addVariant = () => set('variants', [...form.variants, { name: '', price: '' }]);
  const updateVariant = (i, field, value) =>
    set(
      'variants',
      form.variants.map((v, idx) => (idx === i ? { ...v, [field]: value } : v))
    );
  const removeVariant = (i) => set('variants', form.variants.filter((_, idx) => idx !== i));

  // --- Colors ---
  const addColor = () => set('colors', [...form.colors, { name: '', hex: '#ffffff' }]);
  const updateColor = (i, field, value) =>
    set(
      'colors',
      form.colors.map((c, idx) => (idx === i ? { ...c, [field]: value } : c))
    );
  const removeColor = (i) => set('colors', form.colors.filter((_, idx) => idx !== i));

  // --- Spec strip rows ---
  const addSpec = () =>
    set('specs', [...form.specs, { label: '', value: '', unit: '', icon: '' }]);
  const updateSpec = (i, field, value) =>
    set(
      'specs',
      form.specs.map((s, idx) => (idx === i ? { ...s, [field]: value } : s))
    );
  const removeSpec = (i) => set('specs', form.specs.filter((_, idx) => idx !== i));

  // --- Technical specs JSON ---
  let specsJsonValid = true;
  try {
    JSON.parse(form.specsDataText || '[]');
  } catch {
    specsJsonValid = false;
  }

  const formatSpecsJson = () => {
    try {
      const parsed = JSON.parse(form.specsDataText || '[]');
      set('specsDataText', JSON.stringify(parsed, null, 2));
    } catch {
      toast.error('Fix the JSON syntax before formatting');
    }
  };

  const submit = async () => {
    if (!form.title.trim()) {
      toast.error('Title is required');
      goToSection('basic-info');
      return;
    }

    let specsData;
    try {
      specsData = JSON.parse(form.specsDataText || '[]');
    } catch {
      toast.error('Technical Specifications JSON is invalid — please fix it before saving');
      goToSection('tech-specs');
      return;
    }

    const { specsDataText, ...rest } = form;
    const payload = { ...rest, specsData };

    setSaving(true);
    try {
      const res = await fetch(isEdit ? `/api/vehicles/${vehicle._id}` : '/api/vehicles', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success(isEdit ? 'Vehicle updated' : 'Vehicle created');
        router.push('/admin/vehicles');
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

  const seoTitle = form.seo.title || form.title || 'Vehicle Title';
  const seoDescription =
    form.seo.description || form.desc || 'A description will appear here once you add one.';

  return (
    <form onSubmit={onSubmit} className='max-w-6xl'>
      {/* Section quick-nav */}
      <div className='sticky top-0 z-10 -mx-6 px-6 py-3 mb-6 bg-white/90 backdrop-blur border-b border-gray-100'>
        <div className='flex items-center gap-1 overflow-x-auto'>
          {NAV_SECTIONS.map((s) => (
            <button
              key={s.id}
              type='button'
              onClick={() => goToSection(s.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeSection === s.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6'>
        {/* Main column */}
        <div className='space-y-6 min-w-0'>
          <SectionCard id='basic-info' icon={Info} title='Basic Info'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium'>
                  Title <span className='text-red-500'>*</span>
                </label>
                <input
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => onTitleChange(e.target.value)}
                  placeholder='e.g. Bada Dost i2'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Category</label>
                <select
                  className={inputClass}
                  value={form.category}
                  onChange={(e) => set('category', e.target.value)}
                >
                  <option value='LCV'>LCV</option>
                  <option value='Electric'>Electric</option>
                </select>
                <p className='text-xs text-gray-400 mt-1'>
                  Controls which tab this vehicle appears under on the site.
                </p>
              </div>
              {form.category === 'LCV' && (
                <div>
                  <label className='block text-sm font-medium'>Type</label>
                  <select
                    className={inputClass}
                    value={form.type}
                    onChange={(e) => set('type', e.target.value)}
                  >
                    <option value='SCV Goods Carrier'>SCV Goods Carrier</option>
                    <option value='LCV Goods Carrier'>LCV Goods Carrier</option>
                    <option value='LCV Passenger'>LCV Passenger</option>
                  </select>
                  <p className='text-xs text-gray-400 mt-1'>
                    Controls which section this vehicle appears in on the /vehicles catalog page.
                  </p>
                </div>
              )}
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
                  placeholder='bada-dost-i2-on-road-price-in-hyderabad'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Price</label>
                <input
                  className={inputClass}
                  value={form.price}
                  onChange={(e) => set('price', e.target.value)}
                  placeholder='Starting from ₹ 9 Lakh'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Brochure URL</label>
                <input
                  className={inputClass}
                  value={form.brochure}
                  onChange={(e) => set('brochure', e.target.value)}
                  placeholder='https://.../brochure.pdf'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Breadcrumb Text</label>
                <input
                  className={inputClass}
                  value={form.breadcrumb}
                  onChange={(e) => set('breadcrumb', e.target.value)}
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Image Alt Text</label>
                <input
                  className={inputClass}
                  value={form.alt}
                  onChange={(e) => set('alt', e.target.value)}
                />
              </div>
            </div>
            <div className='mt-4'>
              <label className='block text-sm font-medium'>Description</label>
              <textarea
                className={inputClass}
                rows={4}
                value={form.desc}
                onChange={(e) => set('desc', e.target.value)}
              />
            </div>
          </SectionCard>

          <SectionCard id='images' icon={ImageIcon} title='Images'>
            <div className='space-y-5'>
              <ImageKitUploader
                label='Banner (top of page)'
                value={form.banner}
                onChange={(url) => set('banner', url)}
              />
              <div>
                <ImageKitUploader
                  label='Primary Image (used in cards, forms, highlights)'
                  value={form.image}
                  onChange={(url) => set('image', url)}
                />
                <p className='text-xs text-gray-400 mt-1.5'>
                  This image is used automatically as your social-share (Open Graph) image — no
                  separate upload needed. See the preview on the right.
                </p>
              </div>
              <ImageKitMultiUploader
                label='Exterior Gallery'
                values={form.exteriorImages}
                onChange={(urls) => set('exteriorImages', urls)}
              />
              <ImageKitMultiUploader
                label='Interior Gallery (optional)'
                values={form.interiorImages}
                onChange={(urls) => set('interiorImages', urls)}
              />
            </div>
          </SectionCard>

          <SectionCard
            id='variants'
            icon={Layers}
            title='Variants'
            subtitle='Only needed if this model is sold as multiple distinct configurations, each with its own price — e.g. Partner 4 Tyre (CBC/FSD/HSD) or MiTR (CBC/Fully Built). Leave empty for single-configuration vehicles.'
            action={
              <button
                type='button'
                onClick={addVariant}
                className='inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 shrink-0'
              >
                <Plus size={16} /> Add variant
              </button>
            }
          >
            {form.variants.length > 0 ? (
              <div className='space-y-2'>
                {form.variants.map((variant, i) => (
                  <div key={i} className='grid grid-cols-12 gap-2 items-center bg-gray-50 rounded-xl p-2'>
                    <input
                      className={`${inputClass} col-span-6 mt-0`}
                      placeholder='Variant name (e.g. FSD)'
                      value={variant.name}
                      onChange={(e) => updateVariant(i, 'name', e.target.value)}
                    />
                    <input
                      className={`${inputClass} col-span-5 mt-0`}
                      placeholder='Price (e.g. ₹ 16.50 Lakh* onwards)'
                      value={variant.price}
                      onChange={(e) => updateVariant(i, 'price', e.target.value)}
                    />
                    <button
                      type='button'
                      onClick={() => removeVariant(i)}
                      aria-label='Remove variant'
                      className='col-span-1 flex justify-center'
                    >
                      <Trash2 size={16} className='text-gray-400 hover:text-red-600' />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyRow>No variants added — click &quot;Add variant&quot; if this model needs them.</EmptyRow>
            )}
          </SectionCard>

          <SectionCard
            id='colors'
            icon={Palette}
            title='Available Colors'
            action={
              <button
                type='button'
                onClick={addColor}
                className='inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 shrink-0'
              >
                <Plus size={16} /> Add color
              </button>
            }
          >
            {form.colors.length > 0 ? (
              <div className='flex flex-wrap gap-3'>
                {form.colors.map((color, i) => (
                  <div key={i} className='flex items-center gap-2 border rounded-lg px-2 py-1.5'>
                    <input
                      type='color'
                      value={/^#[0-9a-fA-F]{3,8}$/.test(color.hex) ? color.hex : '#ffffff'}
                      onChange={(e) => updateColor(i, 'hex', e.target.value)}
                      className='w-8 h-8 border-0 p-0 bg-transparent shrink-0'
                    />
                    <input
                      className='w-28 text-sm border-0 focus:outline-none placeholder:text-gray-300'
                      placeholder='Name (e.g. Ruby Red)'
                      value={color.name || ''}
                      onChange={(e) => updateColor(i, 'name', e.target.value)}
                    />
                    <input
                      className='w-24 text-sm border-0 border-l border-gray-100 pl-2 focus:outline-none'
                      value={color.hex}
                      onChange={(e) => updateColor(i, 'hex', e.target.value)}
                    />
                    <button type='button' onClick={() => removeColor(i)} aria-label='Remove color'>
                      <Trash2 size={14} className='text-gray-400 hover:text-red-600' />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyRow>No colors added yet — click "Add color" to add one.</EmptyRow>
            )}
          </SectionCard>

          <SectionCard
            id='highlights'
            icon={Gauge}
            title='Highlight Stats'
            subtitle='Used in the Highlights carousel and spec cards on the vehicle page.'
          >
            <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
              {Object.keys(emptyVehicle.values).map((key) => (
                <div key={key}>
                  <label className='flex items-center gap-1.5 text-sm font-medium uppercase'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={VALUE_ICONS[key]} alt='' className='w-4 h-4 object-contain opacity-70' />
                    {key}
                  </label>
                  <input
                    className={inputClass}
                    value={form.values[key] || ''}
                    onChange={(e) => setValues(key, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id='spec-strip'
            icon={ListChecks}
            title='Spec Strip Cards'
            subtitle='The Power / Torque / Payload cards shown under the vehicle title. Leave empty to fall back to Highlight Stats automatically.'
            action={
              <button
                type='button'
                onClick={addSpec}
                className='inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 shrink-0'
              >
                <Plus size={16} /> Add card
              </button>
            }
          >
            {form.specs.length > 0 ? (
              <div className='space-y-3'>
                {form.specs.map((spec, i) => (
                  <div
                    key={i}
                    className='grid grid-cols-12 gap-2 items-center bg-gray-50 rounded-xl p-2'
                  >
                    <input
                      className={`${inputClass} col-span-3 mt-0`}
                      placeholder='Label (POWER)'
                      value={spec.label}
                      onChange={(e) => updateSpec(i, 'label', e.target.value)}
                    />
                    <input
                      className={`${inputClass} col-span-3 mt-0`}
                      placeholder='Value (58)'
                      value={spec.value}
                      onChange={(e) => updateSpec(i, 'value', e.target.value)}
                    />
                    <input
                      className={`${inputClass} col-span-2 mt-0`}
                      placeholder='Unit (HP)'
                      value={spec.unit}
                      onChange={(e) => updateSpec(i, 'unit', e.target.value)}
                    />
                    <input
                      className={`${inputClass} col-span-3 mt-0`}
                      placeholder='Icon URL (optional)'
                      value={spec.icon}
                      onChange={(e) => updateSpec(i, 'icon', e.target.value)}
                    />
                    <button
                      type='button'
                      onClick={() => removeSpec(i)}
                      aria-label='Remove card'
                      className='col-span-1 flex justify-center'
                    >
                      <Trash2 size={16} className='text-gray-400 hover:text-red-600' />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyRow>No spec cards added yet — click "Add card" to add one.</EmptyRow>
            )}
          </SectionCard>

          <SectionCard
            id='tech-specs'
            icon={FileText}
            title='Technical Specifications'
            subtitle={
              <>
                Advanced: the full spec-accordion table, as JSON —{' '}
                <code>{'[{ "title": "Engine", "rows": [{ "label": "...", "value": "..." }] }]'}</code>
                .
              </>
            }
            action={
              <button
                type='button'
                onClick={formatSpecsJson}
                className='inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 shrink-0'
              >
                <Sparkles size={14} /> Format
              </button>
            }
          >
            <textarea
              spellCheck={false}
              className={`w-full rounded-lg px-3 py-2 mt-1 font-mono text-xs bg-gray-900 text-gray-100 focus:outline-none focus:ring-2 ${
                specsJsonValid ? 'focus:ring-indigo-500' : 'ring-2 ring-red-500'
              }`}
              rows={10}
              value={form.specsDataText}
              onChange={(e) => set('specsDataText', e.target.value)}
            />
            <div className='mt-2'>
              {specsJsonValid ? (
                <span className='inline-flex items-center gap-1 text-xs text-green-600'>
                  <CheckCircle2 size={13} /> Valid JSON
                </span>
              ) : (
                <span className='inline-flex items-center gap-1 text-xs text-red-500'>
                  <AlertCircle size={13} /> Invalid JSON — check for missing commas or quotes
                </span>
              )}
            </div>
          </SectionCard>

          <SectionCard
            id='seo'
            icon={Search}
            title='SEO'
            subtitle='Controls how this page appears in search results and when shared on social media.'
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
          {/* Publish */}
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
                href={`/${form.slug}`}
                target='_blank'
                rel='noopener noreferrer'
                className='mt-3 flex items-center justify-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition'
              >
                <Eye size={14} /> View live page
              </a>
            )}
          </div>

          {/* Vehicle card preview */}
          <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-5'>
            <p className='text-xs font-bold uppercase tracking-wide text-gray-400 mb-3'>
              Card Preview
            </p>
            <div className='rounded-2xl border border-gray-100 bg-[#eee] overflow-hidden'>
              <div className='h-36 bg-gray-200 relative'>
                {form.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.image} alt='' className='w-full h-full object-cover' />
                ) : (
                  <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>
                    No image yet
                  </div>
                )}
              </div>
              <div className='bg-white p-4'>
                <p className='font-semibold truncate'>{form.title || 'Vehicle Title'}</p>
                <p className='text-gray-500 text-sm mt-0.5'>{form.price || 'Price on request'}</p>
                <div className='flex gap-2 mt-3'>
                  <span className='flex-1 text-center text-xs font-bold text-[#9E2A31] border border-[#9E2A31] rounded-full py-1.5'>
                    Explore
                  </span>
                  <span className='flex-1 text-center text-xs font-bold text-white bg-[#9E2A31] rounded-full py-1.5'>
                    Book Now
                  </span>
                </div>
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
                {form.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.image} alt='' className='w-full h-full object-cover' />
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
            <p className='text-xs text-gray-400 mt-2'>
              How this vehicle looks when shared on WhatsApp, Facebook, or search results.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
