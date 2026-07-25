'use client';

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Loader2, Bell, Eye } from 'lucide-react';

const inputClass =
  'w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white';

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

export default function AdminPopupPage() {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/popup')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setForm(data.data);
        else toast.error(data.error || 'Failed to load popup settings');
      })
      .catch(() => toast.error('Network error loading popup settings'))
      .finally(() => setLoading(false));
  }, []);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/popup', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success('Popup settings saved');
        setForm(data.data);
      } else {
        toast.error(data.error || 'Something went wrong');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return (
      <div className='p-6 flex items-center justify-center py-24 text-gray-400'>
        <Loader2 className='animate-spin mr-2' /> Loading...
      </div>
    );
  }

  return (
    <div className='p-6 max-w-2xl'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Homepage Popup</h1>
        <p className='text-gray-500 mt-1'>
          A promo popup that shows the vehicle catalog with quick Test Drive / Know More actions,
          shortly after someone lands on the homepage.
        </p>
      </div>

      <form onSubmit={submit} className='space-y-6'>
        <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-6'>
          <div className='flex items-start gap-3 mb-5'>
            <div className='w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0'>
              <Bell size={18} className='text-indigo-600' />
            </div>
            <div className='flex-1'>
              <div className='flex items-center justify-between'>
                <div>
                  <h3 className='font-semibold text-lg text-gray-900'>
                    {form.isEnabled ? 'Enabled' : 'Disabled'}
                  </h3>
                  <p className='text-sm text-gray-500 mt-0.5'>
                    {form.isEnabled
                      ? 'Shows once per visitor session on the homepage.'
                      : 'Hidden — the homepage will not show a popup.'}
                  </p>
                </div>
                <Switch checked={form.isEnabled} onChange={(v) => set('isEnabled', v)} />
              </div>
            </div>
          </div>

          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium'>Headline</label>
              <input
                className={inputClass}
                value={form.headline}
                onChange={(e) => set('headline', e.target.value)}
                placeholder='Drive Home Your Next Ashok Leyland'
              />
            </div>
            <div>
              <label className='block text-sm font-medium'>Offer / Subtext</label>
              <textarea
                className={inputClass}
                rows={2}
                value={form.offerText}
                onChange={(e) => set('offerText', e.target.value)}
                placeholder='Explore our full commercial vehicle range with special offers.'
              />
            </div>
            <div>
              <label className='block text-sm font-medium'>
                Delay Before Showing{' '}
                <span className='text-gray-400 font-normal'>(seconds)</span>
              </label>
              <input
                type='number'
                min={0}
                className={`${inputClass} max-w-[140px]`}
                value={form.delaySeconds}
                onChange={(e) => set('delaySeconds', Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        <div className='flex items-center gap-4'>
          <button
            type='submit'
            disabled={saving}
            className='inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 transition shadow-sm'
          >
            {saving && <Loader2 size={18} className='animate-spin' />}
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
          <a
            href='/'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition'
          >
            <Eye size={14} /> View homepage
          </a>
        </div>
      </form>
    </div>
  );
}
