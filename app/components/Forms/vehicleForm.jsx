'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { validateRequired, validatePhone, validateEmail } from './validators';

const inputClass = (hasError) =>
  `w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:outline-none ${
    hasError
      ? 'border-red-400 focus:ring-red-400'
      : 'border-gray-300 focus:ring-green-500'
  }`;

const VehicleForm = ({ title, image, compact = false, vehicleName = '' }) => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    number: '',
    vehicle: vehicleName,
    outlet: '',
    enquiry: '',
  });
  const [errors, setErrors] = useState({});
  const [buttonClick, setButtonClick] = useState(false);
  const router = useRouter();

  const { name, email, number, vehicle, outlet, enquiry } = user;

  const onInputChange = (e) => {
    const { name: field, value } = e.target;
    setUser((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {
      name: validateRequired(name, 'Please enter your name'),
      email: validateEmail(email, false),
      number: validatePhone(number),
      vehicle: validateRequired(vehicle, 'Please select a vehicle'),
      outlet: validateRequired(outlet, 'Please select an outlet'),
      enquiry: validateRequired(enquiry, 'Please select an enquiry type'),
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

    setButtonClick(true);

    try {
      const res = await fetch('/api/getOnRoadPrice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success('Your request has been submitted successfully');
        router.push('/thank-you');
      } else {
        toast.error(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setButtonClick(false);
    }
  };

  return (
    <div
      className={
        compact
          ? 'p-6'
          : 'container mx-auto my-10 border rounded-2xl shadow-lg p-6 bg-white'
      }
    >
      <div className={compact ? '' : 'grid grid-cols-1 lg:grid-cols-2 gap-6 items-center'}>
        {/* Left: Form */}
        <div>
          <h3 className='text-2xl font-semibold mb-2 pr-8'>{title}</h3>
          <p className='text-gray-500 text-sm mb-6'>
            Please fill out the form and we'll get back to you right away!
          </p>

          <form onSubmit={onSubmit} noValidate className='space-y-4'>
            {/* Name & Email */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium'>Name</label>
                <input
                  type='text'
                  placeholder='Name'
                  name='name'
                  value={name}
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
                  placeholder='Email'
                  name='email'
                  value={email}
                  onChange={onInputChange}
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
                <label className='block text-sm font-medium'>Phone</label>
                <input
                  type='text'
                  inputMode='numeric'
                  name='number'
                  placeholder='Enter your phone number'
                  value={number}
                  onChange={onInputChange}
                  maxLength='10'
                  className={inputClass(errors.number)}
                />
                {errors.number && (
                  <p className='text-red-600 text-xs mt-1'>{errors.number}</p>
                )}
              </div>

              <div>
                <label className='block text-sm font-medium'>Model</label>
                {vehicleName ? (
                  <div className='w-full border rounded-lg px-3 py-2 mt-1 bg-green-50 border-green-200 text-green-800 font-medium flex items-center gap-2'>
                    <CheckCircle2 size={16} className='shrink-0' />
                    {vehicleName}
                  </div>
                ) : (
                  <>
                    <select
                      name='vehicle'
                      value={vehicle}
                      onChange={onInputChange}
                      className={inputClass(errors.vehicle) + ' bg-white'}
                    >
                      <option value=''>Select Vehicle</option>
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
                    {errors.vehicle && (
                      <p className='text-red-600 text-xs mt-1'>{errors.vehicle}</p>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Enquiry Type */}
            <div>
              <label className='block text-sm font-medium'>Enquiry Type</label>
              <div className='flex gap-6 mt-2'>
                <label className='flex items-center gap-2'>
                  <input
                    type='radio'
                    name='enquiry'
                    value='Get On Road Price'
                    checked={enquiry === 'Get On Road Price'}
                    onChange={onInputChange}
                    className='w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500'
                  />
                  <span className='text-sm'>Get On Road Price</span>
                </label>
                <label className='flex items-center gap-2'>
                  <input
                    type='radio'
                    name='enquiry'
                    value='Book A Test Drive'
                    checked={enquiry === 'Book A Test Drive'}
                    onChange={onInputChange}
                    className='w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500'
                  />
                  <span className='text-sm'>Book A Test Drive</span>
                </label>
              </div>
              {errors.enquiry && (
                <p className='text-red-600 text-xs mt-1'>{errors.enquiry}</p>
              )}
            </div>

            {/* Outlet */}
            <div>
              <label className='block text-sm font-medium'>Outlet</label>
              <select
                name='outlet'
                value={outlet}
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

            {/* Terms */}
            <div className='flex items-center gap-2'>
              <input
                type='checkbox'
                required
                id='vehicle-form-terms'
                className='w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500'
              />
              <label htmlFor='vehicle-form-terms' className='text-sm text-gray-600'>
                I agree to Terms and Conditions
              </label>
            </div>

            {/* Submit */}
            <button
              type='submit'
              disabled={buttonClick}
              className='w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 px-5 rounded-lg font-semibold uppercase hover:bg-green-700 disabled:opacity-50 transition'
            >
              {buttonClick && <Loader2 size={18} className='animate-spin' />}
              {buttonClick ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>

        {/* Right: Vehicle Image */}
        {!compact && (
          <div className='w-full'>
            <img
              src={image}
              alt='vehicle'
              className='w-full h-auto rounded-lg shadow-md'
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleForm;
