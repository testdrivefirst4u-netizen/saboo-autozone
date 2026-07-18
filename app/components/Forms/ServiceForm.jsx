'use client';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';
import { validateRequired, validatePhone, validateEmail } from './validators';

const inputClass = (hasError) =>
  `mt-1 w-full border rounded-md px-3 py-2 text-gray-700 focus:ring-2 focus:outline-none ${
    hasError
      ? 'border-red-400 focus:ring-red-400'
      : 'border-gray-300 focus:ring-red-500'
  }`;

export default function ServiceForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    vehicle: '',
    outlet: '',
    pick_up: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {
      name: validateRequired(formData.name, 'Please enter your name'),
      email: validateEmail(formData.email, true),
      number: validatePhone(formData.number),
      vehicle: validateRequired(formData.vehicle, 'Please select a vehicle'),
      outlet: validateRequired(formData.outlet, 'Please select an outlet'),
      pick_up: validateRequired(formData.pick_up, 'Please select an option'),
    };
    setErrors(nextErrors);
    return Object.values(nextErrors).every((msg) => !msg);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error('Please fix the highlighted fields');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/service', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        data = { error: 'Invalid server response' };
      }

      if (res.ok) {
        toast.success('Request submitted successfully!');
        setFormData({
          name: '',
          email: '',
          number: '',
          vehicle: '',
          outlet: '',
          pick_up: '',
        });
      } else {
        toast.error(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className='mt-6 space-y-4'>
      {/* Name & Email */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Name
          </label>
          <input
            type='text'
            name='name'
            value={formData.name}
            onChange={handleChange}
            className={inputClass(errors.name)}
          />
          {errors.name && (
            <p className='text-red-600 text-xs mt-1'>{errors.name}</p>
          )}
        </div>
        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Email
          </label>
          <input
            type='email'
            name='email'
            value={formData.email}
            onChange={handleChange}
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <p className='text-red-600 text-xs mt-1'>{errors.email}</p>
          )}
        </div>
      </div>

      {/* Phone & Vehicle */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Phone
          </label>
          <input
            type='text'
            inputMode='numeric'
            name='number'
            value={formData.number}
            onChange={handleChange}
            maxLength={10}
            className={inputClass(errors.number)}
          />
          {errors.number && (
            <p className='text-red-600 text-xs mt-1'>{errors.number}</p>
          )}
        </div>
        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Vehicle Model
          </label>
          <select
            name='vehicle'
            value={formData.vehicle}
            onChange={handleChange}
            className={inputClass(errors.vehicle) + ' bg-white'}
          >
            <option value=''>Select Vehicle</option>
            <option>Bada Dost i2</option>
            <option>Bada Dost i4</option>
            <option>Bada Dost+</option>
            <option>Bada Dost Strong</option>
            <option>Dost Lite</option>
            <option>Dost CNG</option>
            <option>Dost+ CNG</option>
            <option>Partner</option>
            <option>MiTR School Bus</option>
            <option>MiTR Staff Bus</option>
          </select>
          {errors.vehicle && (
            <p className='text-red-600 text-xs mt-1'>{errors.vehicle}</p>
          )}
        </div>
      </div>

      {/* Outlet & Pickup */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Outlet
          </label>
          <select
            name='outlet'
            value={formData.outlet}
            onChange={handleChange}
            className={inputClass(errors.outlet) + ' bg-white'}
          >
            <option value=''>Select</option>
            <option>Attapur</option>
            <option>Gadwal</option>
            <option>Jodimetla</option>
            <option>Kukatpally</option>
            <option>LB Nagar</option>
            <option>Mahbubnagar</option>
            <option>Nagaram</option>
            <option>Kalwakurthy</option>
            <option>Siddipet</option>
            <option>Sangareddy</option>
            <option>Uppal</option>
            <option>Vikarabad</option>
          </select>
          {errors.outlet && (
            <p className='text-red-600 text-xs mt-1'>{errors.outlet}</p>
          )}
        </div>
        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Pickup Required
          </label>
          <select
            name='pick_up'
            value={formData.pick_up}
            onChange={handleChange}
            className={inputClass(errors.pick_up) + ' bg-white'}
          >
            <option value=''>Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
          {errors.pick_up && (
            <p className='text-red-600 text-xs mt-1'>{errors.pick_up}</p>
          )}
        </div>
      </div>

      {/* Terms */}
      <div className='flex items-center gap-2'>
        <input
          type='checkbox'
          required
          id='service-form-terms'
          className='w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500'
        />
        <label htmlFor='service-form-terms' className='text-sm text-gray-600'>
          I agree to Terms and Conditions
        </label>
      </div>

      {/* Submit Button */}
      <button
        type='submit'
        disabled={loading}
        className='w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition disabled:opacity-50'
      >
        {loading && <Loader2 size={18} className='animate-spin' />}
        {loading ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
