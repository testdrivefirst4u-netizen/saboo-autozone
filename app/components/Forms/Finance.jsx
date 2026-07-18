'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';
import { validateRequired, validatePhone, validateEmail } from './validators';

const inputClass = (hasError) =>
  `w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:outline-none ${
    hasError
      ? 'border-red-400 focus:ring-red-400'
      : 'border-gray-300 focus:ring-green-500'
  }`;

export default function FinanceForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    number: '',
    outlet: '',
    message: '',
    model: '',
    time: '',
    amount: '',
    duration: '',
  });
  const [errors, setErrors] = useState({});
  const [buttonloader, setButtonloader] = useState(false);

  const onInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {
      name: validateRequired(form.name, 'Please enter your name'),
      email: validateEmail(form.email, true),
      number: validatePhone(form.number),
      outlet: validateRequired(form.outlet, 'Please select an outlet'),
      model: validateRequired(form.model, 'Please select a model'),
      time: validateRequired(form.time, 'Please select a purchase time'),
      amount: validateRequired(form.amount, 'Please enter the loan amount'),
      duration: validateRequired(form.duration, 'Please select a loan duration'),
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

    setButtonloader(true);

    try {
      const res = await fetch('/api/Finance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        toast.success('Form submitted successfully!');
        setForm({
          name: '',
          email: '',
          number: '',
          outlet: '',
          message: '',
          model: '',
          time: '',
          amount: '',
          duration: '',
        });
      } else {
        toast.error(data.error || 'Failed to submit. Please try again.');
      }
    } catch (err) {
      console.error('Error:', err);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setButtonloader(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      {/* My Contact Details */}
      <h6 className='my-4 font-semibold'>My Contact Details</h6>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium'>Name</label>
          <input
            type='text'
            name='name'
            value={form.name}
            onChange={onInputChange}
            className={inputClass(errors.name)}
          />
          {errors.name && (
            <p className='text-red-600 text-xs mt-1'>{errors.name}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium'>Email</label>
          <input
            type='email'
            name='email'
            value={form.email}
            onChange={onInputChange}
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <p className='text-red-600 text-xs mt-1'>{errors.email}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium'>Phone</label>
          <input
            type='text'
            inputMode='numeric'
            name='number'
            value={form.number}
            onChange={onInputChange}
            maxLength='10'
            className={inputClass(errors.number)}
          />
          {errors.number && (
            <p className='text-red-600 text-xs mt-1'>{errors.number}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium'>Outlet</label>
          <select
            name='outlet'
            value={form.outlet}
            onChange={onInputChange}
            className={inputClass(errors.outlet) + ' bg-white'}
          >
            <option value=''>Select</option>
            <option value='Attapur'>Attapur</option>
            <option value='Gadwal'>Gadwal</option>
            <option value='Jodimetla'>Jodimetla</option>
            <option value='Kukatpally'>Kukatpally</option>
            <option value='LB Nagar'>LB Nagar</option>
            <option value='Mahbubnagar'>Mahbubnagar</option>
            <option value='Nagaram'>Nagaram</option>
            <option value='Kalwakurthy'>Kalwakurthy</option>
            <option value='Siddipet'>Siddipet</option>
            <option value='Sangareddy'>Sangareddy</option>
            <option value='Uppal'>Uppal</option>
            <option value='Vikarabad'>Vikarabad</option>
          </select>
          {errors.outlet && (
            <p className='text-red-600 text-xs mt-1'>{errors.outlet}</p>
          )}
        </div>
      </div>

      <div className='mt-3'>
        <label className='block text-sm font-medium'>Message</label>
        <textarea
          name='message'
          value={form.message}
          onChange={onInputChange}
          rows='3'
          className={inputClass(false)}
        ></textarea>
      </div>

      {/* Loan Requirements */}
      <h6 className='my-4 font-semibold'>Share Loan Requirements</h6>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium'>Model</label>
          <select
            name='model'
            value={form.model}
            onChange={onInputChange}
            className={inputClass(errors.model) + ' bg-white'}
          >
            <option value=''>Select model</option>
            <option value='Saathi'>Saathi</option>
            <option value='Bada Dost i2'>Bada Dost i2</option>
            <option value='Bada Dost i4'>Bada Dost i4</option>
            <option value='Bada Dost+'>Bada Dost+</option>
            <option value='Bada Dost Strong'>Bada Dost Strong</option>
            <option value='Dost Lite'>Dost Lite</option>
            <option value='Dost CNG'>Dost CNG</option>
            <option value='Dost+ CNG'>Dost+ CNG</option>
            <option value='Partner'>Partner</option>
            <option value='MiTR School Bus'>MiTR School Bus</option>
            <option value='MiTR Staff Bus'>MiTR Staff Bus</option>
          </select>
          {errors.model && (
            <p className='text-red-600 text-xs mt-1'>{errors.model}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium'>Purchase Time</label>
          <select
            name='time'
            value={form.time}
            onChange={onInputChange}
            className={inputClass(errors.time) + ' bg-white'}
          >
            <option value=''>Select</option>
            <option value='Immediately'>Immediately</option>
            <option value='1 Week'>1 Week</option>
            <option value='2 Week'>2 Week</option>
            <option value='3 Week'>3 Week</option>
            <option value='1 Month'>1 Month</option>
            <option value='Other'>Other</option>
          </select>
          {errors.time && (
            <p className='text-red-600 text-xs mt-1'>{errors.time}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium'>Loan Amount</label>
          <input
            type='text'
            inputMode='numeric'
            name='amount'
            value={form.amount}
            onChange={onInputChange}
            maxLength='10'
            className={inputClass(errors.amount)}
          />
          {errors.amount && (
            <p className='text-red-600 text-xs mt-1'>{errors.amount}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium'>
            Loan Duration (Years)
          </label>
          <select
            name='duration'
            value={form.duration}
            onChange={onInputChange}
            className={inputClass(errors.duration) + ' bg-white'}
          >
            <option value=''>Select</option>
            <option value='1 Year'>1 Year</option>
            <option value='2 Years'>2 Years</option>
            <option value='3 Years'>3 Years</option>
            <option value='4 Years'>4 Years</option>
            <option value='Other'>Other</option>
          </select>
          {errors.duration && (
            <p className='text-red-600 text-xs mt-1'>{errors.duration}</p>
          )}
        </div>
      </div>

      {/* Terms */}
      <div className='mt-3'>
        <label className='flex items-center gap-2 text-sm text-gray-600'>
          <input
            type='checkbox'
            required
            className='w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500'
          />
          I agree to Terms and Conditions
        </label>
      </div>

      <button
        type='submit'
        disabled={buttonloader}
        className='flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg mt-4 uppercase font-semibold hover:bg-green-700 disabled:opacity-50 transition'
      >
        {buttonloader && <Loader2 size={18} className='animate-spin' />}
        {buttonloader ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
