import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import InputPassword from '../InputPassword/InputPassword';

function PersonalDetails({ form, setForm }) {
  const { user } = useAuth();

  const inputClasses =
    'label w-full px-4 py-3 rounded-xl border border-gray-200 text-ink placeholder:text-muted-text bg-white focus:outline-none focus:border-gray-400';

  const onChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className='w-full bg-white border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col gap-6'>
      <h2>Personal details</h2>

      <div className='flex flex-col gap-6'>
        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='fullName'
            className='text-ink'>
            Full name
          </label>
          <input
            id='fullName'
            type='text'
            value={form.fullName}
            onChange={onChange('fullName')}
            placeholder='Your full name'
            className={inputClasses}
          />
        </div>

        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='email'
            className='text-ink'>
            Email address
          </label>
          <input
            id='email'
            type='email'
            value={form.email}
            onChange={onChange('email')}
            placeholder='you@example.com'
            className={inputClasses}
          />
          <span className='caption text-muted-text'>
            Your email is private and never shown on recipes.
          </span>
        </div>

        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='about'
            className='text-ink'>
            About you
          </label>
          <textarea
            id='about'
            rows={4}
            value={form.aboutYou}
            onChange={onChange('aboutYou')}
            placeholder='Tell others a little about how you cook...'
            className={`${inputClasses} resize-none`}
          />
        </div>

        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='location'
            className='text-ink'>
            Location
          </label>
          <input
            id='location'
            type='text'
            value={form.location}
            onChange={onChange('location')}
            placeholder='City, Country'
            className={inputClasses}
          />
        </div>

        <InputPassword
          value={form.password}
          onChange={onChange('password')}
          label='Reset Password'
          inputId='reset-password'
          placeholder='new-password'
        />
      </div>
    </div>
  );
}

export default PersonalDetails;
