import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../Button/Button';
import ForgotPasssword from '../../Pages/ForgotPassword/ForgotPassword';
import InputPassword from '../InputPassword/InputPassword';

function SignInForm() {
  const inputClasses =
    'label w-full px-4 py-3 rounded-xl border border-gray-200 text-ink placeholder:text-muted-text bg-white focus:outline-none focus:border-gray-400';
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/my-profile';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Please fill in al required fields.');
      return;
    }

    try {
      const res = await fetch('/api/users/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      login(data.token, data.user);

      navigate(redirectTo, { replace: true });
    } catch (error) {
      setError('Could not connect to the server');
    }
  }

  return (
    <div className='w-full max-w-md flex flex-col justify-center gap-6'>
      <div className='flex flex-col gap-1.5'>
        <h2>Welcome back, cook.</h2>
        <p className='text-muted-text'>
          Log in to open your personal cookbook.
        </p>
      </div>

      <form
        className='flex flex-col gap-5'
        onSubmit={handleSubmit}>
        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='email'
            className='text-ink'>
            Email address
          </label>
          <input
            id='email'
            type='email'
            placeholder='my@email.com'
            className={inputClasses}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <InputPassword
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          label='Password'
          inputId='password'
          placeholder='your password'
        />

        <div className='flex items-center justify-between'>
          <a
            href='/forgot-password'
            className='caption text-button-default hover:underline'>
            Forgot password?
          </a>
        </div>

        {error && <p className='text-red-500'>{error}</p>}

        <Button
          type='submit'
          style='default'
          text='Log in'
        />

        <div className='flex flex-col gap-2'>
          <span className='caption text-muted-text'>New to the kitchen?</span>
          <Button
            type='button'
            style='secondary'
            text='Create an account'
            onClick={() => navigate('/sign-up')}
          />
        </div>

        <label
          htmlFor='terms'
          className='caption text-muted-text'>
          By continuing, you agree to our{' '}
          <a
            href='/privacy-policy'
            target='_blank'
            className='underline'>
            Terms of Service and Privacy Policy.
          </a>
        </label>
      </form>
    </div>
  );
}

export default SignInForm;
