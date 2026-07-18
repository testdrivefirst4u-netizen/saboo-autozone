'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { validateRequired, validatePhone } from './validators';

const inputClass = (hasError) =>
  `w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:outline-none ${
    hasError
      ? 'border-red-400 focus:ring-red-400'
      : 'border-gray-300 focus:ring-[#9E2A31]'
  }`;

const OUTLETS = [
  'Attapur',
  'Gadwal',
  'Jodimetla',
  'Kukatpally',
  'LB Nagar',
  'Mahbubnagar',
  'Nagaram',
  'Kalwakurthy',
  'Siddipet',
  'Sangareddy',
  'Uppal',
  'Vikarabad',
];

export default function QuickBookForm({ vehicleName, onSuccess }) {
  const [form, setForm] = useState({ name: '', number: '', outlet: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {
      name: validateRequired(form.name, 'Please enter your name'),
      number: validatePhone(form.number),
      outlet: validateRequired(form.outlet, 'Please select a branch'),
    };
    setErrors(nextErrors);
    return Object.values(nextErrors).every((msg) => !msg);
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error('Please fix the highlighted fields');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/getOnRoadPrice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          number: form.number,
          vehicle: vehicleName,
          outlet: form.outlet,
          enquiry: 'Book Now',
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success('Thanks! Our team will call you shortly.');
        onSuccess?.();
      } else {
        toast.error(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className='p-6'>
      <h3 className='text-2xl font-semibold mb-1 pr-8'>Book Now</h3>

      {vehicleName && (
        <div className='mt-3 w-full border rounded-lg px-3 py-2 bg-green-50 border-green-200 text-green-800 font-medium flex items-center gap-2 text-sm'>
          <CheckCircle2 size={16} className='shrink-0' />
          {vehicleName}
        </div>
      )}

      <p className='text-gray-500 text-sm mt-3 mb-5'>
        Share your details and our team will call you back shortly.
      </p>

      <form onSubmit={onSubmit} noValidate className='space-y-4'>
        <div>
          <label className='block text-sm font-medium'>Name</label>
          <input
            type='text'
            placeholder='Your name'
            value={form.name}
            onChange={(e) => onChange('name', e.target.value)}
            className={inputClass(errors.name)}
          />
          {errors.name && <p className='text-red-600 text-xs mt-1'>{errors.name}</p>}
        </div>

        <div>
          <label className='block text-sm font-medium'>Phone Number</label>
          <input
            type='text'
            inputMode='numeric'
            placeholder='Enter your phone number'
            maxLength={10}
            value={form.number}
            onChange={(e) => onChange('number', e.target.value)}
            className={inputClass(errors.number)}
          />
          {errors.number && <p className='text-red-600 text-xs mt-1'>{errors.number}</p>}
        </div>

        <div>
          <label className='block text-sm font-medium'>Branch</label>
          <select
            value={form.outlet}
            onChange={(e) => onChange('outlet', e.target.value)}
            className={inputClass(errors.outlet) + ' bg-white'}
          >
            <option value=''>Select a branch</option>
            {OUTLETS.map((outlet) => (
              <option key={outlet} value={outlet}>
                {outlet}
              </option>
            ))}
          </select>
          {errors.outlet && <p className='text-red-600 text-xs mt-1'>{errors.outlet}</p>}
        </div>

        <button
          type='submit'
          disabled={submitting}
          className='w-full flex items-center justify-center gap-2 bg-[#9E2A31] text-white py-2.5 px-5 rounded-lg font-semibold uppercase hover:bg-[#7f2127] disabled:opacity-50 transition'
        >
          {submitting && <Loader2 size={18} className='animate-spin' />}
          {submitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
