'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Loader2, PhoneCall, Clock } from 'lucide-react';
import { toast } from 'react-toastify';
import { validateRequired, validatePhone, validateEmail } from './validators';

const inputClass = (hasError) =>
  `w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition ${
    hasError
      ? 'border-red-400 focus:ring-red-400'
      : 'border-gray-200 focus:ring-[#9E2A31] focus:border-[#9E2A31]'
  }`;

const RequestCallback = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const onInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {
      name: validateRequired(formData.name, 'Please enter your name'),
      email: validateEmail(formData.email, true),
      number: validatePhone(formData.number),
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

    setLoading(true);

    try {
      const res = await fetch('/api/home', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success('Request submitted successfully!');
        setFormData({ name: '', email: '', number: '' });
      } else {
        toast.error(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id='homepageEnquiry'
      className='py-16 bg-gradient-to-br from-[#fdf4f0] via-white to-white scroll-mt-24'
    >
      <div className='max-w-5xl mx-auto px-4'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className='bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-10'
        >
          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8'>
            <div>
              <div className='w-12 h-12 rounded-2xl bg-[#9E2A31]/10 flex items-center justify-center mb-4'>
                <PhoneCall size={22} className='text-[#9E2A31]' />
              </div>
              <h2 className='text-2xl sm:text-3xl font-bold text-gray-900'>
                Request a Call Back
              </h2>
              <p className='text-gray-500 mt-2 max-w-md'>
                Share your details and our team will reach out to help with pricing, finance, or
                a test drive.
              </p>
            </div>
            <span className='inline-flex items-center gap-2 text-sm font-medium text-gray-500 bg-gray-50 border border-gray-100 rounded-full px-4 py-2 self-start sm:self-auto shrink-0'>
              <Clock size={15} className='text-[#9E2A31]' />
              Response within 24 hours
            </span>
          </div>

          <form onSubmit={onSubmit} noValidate>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
              {/* Name */}
              <div className='flex flex-col'>
                <label htmlFor='Name' className='text-sm font-medium text-gray-700 mb-1.5'>
                  Name
                </label>
                <div className='relative'>
                  <User size={17} className='absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400' />
                  <input
                    placeholder='Your name'
                    id='Name'
                    name='name'
                    value={formData.name}
                    onChange={onInputChange}
                    className={inputClass(errors.name)}
                  />
                </div>
                {errors.name && <p className='text-red-600 text-xs mt-1'>{errors.name}</p>}
              </div>

              {/* Email */}
              <div className='flex flex-col'>
                <label htmlFor='Email' className='text-sm font-medium text-gray-700 mb-1.5'>
                  Email
                </label>
                <div className='relative'>
                  <Mail size={17} className='absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400' />
                  <input
                    placeholder='you@example.com'
                    type='email'
                    id='Email'
                    name='email'
                    value={formData.email}
                    onChange={onInputChange}
                    className={inputClass(errors.email)}
                  />
                </div>
                {errors.email && <p className='text-red-600 text-xs mt-1'>{errors.email}</p>}
              </div>

              {/* number */}
              <div className='flex flex-col'>
                <label htmlFor='Phone' className='text-sm font-medium text-gray-700 mb-1.5'>
                  Phone Number
                </label>
                <div className='relative'>
                  <Phone size={17} className='absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400' />
                  <input
                    placeholder='10-digit mobile number'
                    type='text'
                    inputMode='numeric'
                    id='Phone'
                    name='number'
                    value={formData.number}
                    onChange={onInputChange}
                    maxLength={10}
                    className={inputClass(errors.number)}
                  />
                </div>
                {errors.number && <p className='text-red-600 text-xs mt-1'>{errors.number}</p>}
              </div>

              {/* Submit */}
              <div className='flex flex-col justify-end'>
                <button
                  type='submit'
                  className='w-full py-3 px-4 rounded-xl text-white font-semibold bg-[#9E2A31] hover:bg-[#7f2127] focus:outline-none focus:ring-2 focus:ring-[#9E2A31]/40 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
                  disabled={loading}
                >
                  {loading && <Loader2 size={18} className='animate-spin' />}
                  {loading ? 'Submitting...' : 'Submit Now'}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default RequestCallback;
