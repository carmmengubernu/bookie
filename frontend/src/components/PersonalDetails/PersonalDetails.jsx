import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

function PersonalDetails() {
  const { user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const inputClasses =
    'label w-full px-4 py-3 rounded-xl border border-gray-200 text-ink placeholder:text-muted-text bg-white focus:outline-none focus:border-gray-400';

  const onTogglePassword = () => setShowPassword((prev) => !prev);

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
            value={user.userInfo?.fullName}
            onChange={(e) => setFullName(e.target.value)}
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
            value={user.userInfo?.email}
            onChange={(e) => setEmail(e.target.value)}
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
            value={user.userInfo?.about}
            onChange={(e) => setAbout(e.target.value)}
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
            value={user.userInfo?.location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder='City, Country'
            className={inputClasses}
          />
        </div>

        <div className='flex flex-col gap-1.5 relative'>
          <label
            htmlFor='location'
            className='text-ink'>
            Reset Password
          </label>
          <div className='relative'>
            <input
              id='password'
              type={showPassword ? 'text' : 'password'}
              placeholder='password'
              className={inputClasses}
            />
            <button
              className='absolute top-1/2 right-4 cursor-pointer -translate-y-1/2'
              type='button'
              onClick={onTogglePassword}>
              {!showPassword ? (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='w-6 h-6'
                  version='1.1'
                  viewBox='0 0 1024 1024'>
                  <path
                    d='M100.864 100.864a38.336 38.336 0 0 1 54.272 0l768 768a38.336 38.336 0 1 1-54.272 54.272l-768-768a38.336 38.336 0 0 1 0-54.272z'
                    fill='#232323'
                  />
                  <path
                    d='M424.448 424.512a38.4 38.4 0 0 1 54.272 54.4 46.976 46.976 0 1 0 66.368 66.368 38.4 38.4 0 0 1 54.272 54.4 123.776 123.776 0 0 1-174.912-175.168z'
                    fill='#232323'
                  />
                  <path
                    d='M284.288 275.2a38.4 38.4 0 1 1 43.136 63.488C272 376.32 220.288 433.472 172.8 512c95.936 158.592 209.216 230.4 339.2 230.4a321.856 321.856 0 0 0 184.32-56.832 38.4 38.4 0 0 1 42.88 63.68A398.592 398.592 0 0 1 512 819.2c-171.968 0-310.656-101.632-417.28-288.128a38.4 38.4 0 0 1 0-38.08c54.592-95.488 117.504-168.896 189.632-217.856z m227.776-70.272c171.968 0 310.656 101.568 417.28 288a38.4 38.4 0 0 1 0 38.144c-31.104 54.336-64.768 101.44-101.312 140.928a38.4 38.4 0 0 1-56.32-52.096c27.712-30.08 54.272-65.92 79.616-107.776C755.328 353.536 642.048 281.6 512 281.6h-0.128a325.12 325.12 0 0 0-90.56 12.544 38.4 38.4 0 0 1-21.12-73.792A401.856 401.856 0 0 1 512.128 204.8H512z'
                    fill='#232323'
                  />
                </svg>
              ) : (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='w-6 h-6'
                  version='1.1'
                  viewBox='0 0 1024 1024'>
                  <path
                    d='M558.912 512a46.976 46.976 0 1 0-93.888 0 46.976 46.976 0 0 0 93.888 0z m76.8 0a123.776 123.776 0 1 1-247.488-0.064 123.776 123.776 0 0 1 247.488 0z'
                    fill='#232323'
                  />
                  <path
                    d='M512 204.8c172.032 0 310.72 101.696 417.28 288.192a38.4 38.4 0 0 1 0 38.08C822.72 717.568 684.032 819.2 512 819.2c-172.032 0-310.72-101.632-417.28-288.128a38.4 38.4 0 0 1 0-38.08C201.216 306.496 339.904 204.8 512 204.8z m0 76.8C381.952 281.6 268.672 353.472 172.8 512c95.872 158.592 209.152 230.4 339.2 230.4S755.2 670.528 851.2 512C755.2 353.472 642.048 281.6 512 281.6z'
                    fill='#232323'
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PersonalDetails;
