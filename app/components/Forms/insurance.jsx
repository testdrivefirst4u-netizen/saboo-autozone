'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';
import { validateRequired, validatePhone, validateEmail } from './validators';

const inputClass = (hasError) =>
  `w-full border rounded-lg p-2 focus:ring-2 focus:outline-none ${
    hasError
      ? 'border-red-400 focus:ring-red-400'
      : 'border-gray-300 focus:ring-blue-500'
  }`;

export default function InsuranceForm() {
  const [formData, setFormData] = useState({
    model: '',
    Registration_Number: '',
    Registration_Year: '',
    Policy_Number: '',
    Insurance_Company: '',
    Insurance_Expiry_Date: '',
    name: '',
    email: '',
    phone: '',
    Claim: '', // Will be converted to Boolean
    agree: false,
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
      model: validateRequired(formData.model, 'Please select a vehicle'),
      Registration_Number: validateRequired(
        formData.Registration_Number,
        'Please enter the registration number'
      ),
      Registration_Year: validateRequired(
        formData.Registration_Year,
        'Please enter the registration year'
      ),
      Policy_Number: validateRequired(
        formData.Policy_Number,
        'Please enter the policy number'
      ),
      Insurance_Company: validateRequired(
        formData.Insurance_Company,
        'Please enter the insurance company'
      ),
      Insurance_Expiry_Date: validateRequired(
        formData.Insurance_Expiry_Date,
        'Please enter the expiry date'
      ),
      name: validateRequired(formData.name, 'Please enter your name'),
      email: validateEmail(formData.email, false),
      phone: validatePhone(formData.phone),
      Claim: validateRequired(formData.Claim, 'Please select an option'),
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
      const payload = {
        ...formData,
        Claim: formData.Claim === 'Yes', // Convert to Boolean
      };

      const res = await fetch('/api/Insurance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success('Request submitted successfully!');
        setFormData({
          model: '',
          Registration_Number: '',
          Registration_Year: '',
          Policy_Number: '',
          Insurance_Company: '',
          Insurance_Expiry_Date: '',
          name: '',
          email: '',
          phone: '',
          Claim: '',
          agree: false,
        });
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
    <div className='max-w-5xl mx-auto my-10 bg-white border rounded-xl shadow p-6'>
      <h1 className='text-2xl font-semibold'>Ashok Leyland Vehicle Insurance</h1>
      <p className='text-gray-600 text-sm mb-6'>
        Please fill out the form and we'll get back to you right away!
      </p>

      <form onSubmit={handleSubmit} noValidate className='space-y-8'>
        {/* Car Details */}
        <section>
          <h2 className='font-semibold text-lg mb-4'>My Vehicle Details</h2>
          <div className='grid md:grid-cols-3 gap-4'>
            <div>
              <label className='block mb-1 font-medium'>
                Model <span className='text-red-600'>*</span>
              </label>
              <select
                name='model'
                value={formData.model}
                onChange={handleChange}
                className={inputClass(errors.model)}
              >
                <option value=''>Select Vehicle</option>
                <option value='Saathi'>Saathi</option>
                <option value='Bada Dost i2'>Bada Dost i2</option>
                <option value='Bada Dost i4'>Bada Dost i4</option>
                <option value='Bada Dost+'>Bada Dost+</option>
                <option value='Dost Lite'>Dost Lite</option>
                <option value='Dost CNG'>Dost CNG</option>
                <option value='Partner'>Partner</option>
                <option value='MiTR School Bus'>MiTR School Bus</option>
              </select>
              {errors.model && (
                <p className='text-red-600 text-xs mt-1'>{errors.model}</p>
              )}
            </div>

            <div>
              <label className='block mb-1 font-medium'>
                Registration Number <span className='text-red-600'>*</span>
              </label>
              <input
                type='text'
                name='Registration_Number'
                value={formData.Registration_Number}
                onChange={handleChange}
                className={inputClass(errors.Registration_Number)}
              />
              {errors.Registration_Number && (
                <p className='text-red-600 text-xs mt-1'>
                  {errors.Registration_Number}
                </p>
              )}
            </div>

            <div>
              <label className='block mb-1 font-medium'>
                Registration Year <span className='text-red-600'>*</span>
              </label>
              <input
                type='date'
                name='Registration_Year'
                value={formData.Registration_Year}
                onChange={handleChange}
                className={inputClass(errors.Registration_Year)}
              />
              {errors.Registration_Year && (
                <p className='text-red-600 text-xs mt-1'>
                  {errors.Registration_Year}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Existing Policy */}
        <section>
          <h2 className='font-semibold text-lg mb-4'>Existing Policy</h2>
          <div className='grid md:grid-cols-3 gap-4'>
            <div>
              <label className='block mb-1 font-medium'>
                Policy Number <span className='text-red-600'>*</span>
              </label>
              <input
                type='text'
                name='Policy_Number'
                value={formData.Policy_Number}
                onChange={handleChange}
                className={inputClass(errors.Policy_Number)}
              />
              {errors.Policy_Number && (
                <p className='text-red-600 text-xs mt-1'>
                  {errors.Policy_Number}
                </p>
              )}
            </div>

            <div>
              <label className='block mb-1 font-medium'>
                Insurance Company <span className='text-red-600'>*</span>
              </label>
              <input
                type='text'
                name='Insurance_Company'
                value={formData.Insurance_Company}
                onChange={handleChange}
                className={inputClass(errors.Insurance_Company)}
              />
              {errors.Insurance_Company && (
                <p className='text-red-600 text-xs mt-1'>
                  {errors.Insurance_Company}
                </p>
              )}
            </div>

            <div>
              <label className='block mb-1 font-medium'>
                Insurance Expiry Date <span className='text-red-600'>*</span>
              </label>
              <input
                type='date'
                name='Insurance_Expiry_Date'
                value={formData.Insurance_Expiry_Date}
                onChange={handleChange}
                className={inputClass(errors.Insurance_Expiry_Date)}
              />
              {errors.Insurance_Expiry_Date && (
                <p className='text-red-600 text-xs mt-1'>
                  {errors.Insurance_Expiry_Date}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Contact Details */}
        <section>
          <h2 className='font-semibold text-lg mb-4'>My Contact Details</h2>
          <div className='grid md:grid-cols-4 gap-4'>
            <div>
              <label className='block mb-1 font-medium'>
                Name <span className='text-red-600'>*</span>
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
              <label className='block mb-1 font-medium'>Email</label>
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

            <div>
              <label className='block mb-1 font-medium'>
                Phone <span className='text-red-600'>*</span>
              </label>
              <input
                type='text'
                inputMode='numeric'
                name='phone'
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                className={inputClass(errors.phone)}
              />
              {errors.phone && (
                <p className='text-red-600 text-xs mt-1'>{errors.phone}</p>
              )}
            </div>

            <div>
              <label className='block mb-1 font-medium'>
                Select Claim <span className='text-red-600'>*</span>
              </label>
              <select
                name='Claim'
                value={formData.Claim}
                onChange={handleChange}
                className={inputClass(errors.Claim)}
              >
                <option value=''>Select</option>
                <option value='Yes'>Yes</option>
                <option value='No'>No</option>
              </select>
              {errors.Claim && (
                <p className='text-red-600 text-xs mt-1'>{errors.Claim}</p>
              )}
            </div>
          </div>
        </section>

        {/* Agreement */}
        <div className='flex items-center'>
          <input
            type='checkbox'
            name='agree'
            checked={formData.agree}
            onChange={handleChange}
            className='mr-2'
            required
          />
          <label>I agree to Terms and Conditions</label>
        </div>

        {/* Submit */}
        <button
          type='submit'
          disabled={loading}
          className='flex items-center justify-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition'
        >
          {loading && <Loader2 size={18} className='animate-spin' />}
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
