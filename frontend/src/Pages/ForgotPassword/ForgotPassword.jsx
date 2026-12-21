import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Button from '../../components/Button/Button';

function ForgotPassword() {
  const inputClasses =
    'label w-full px-4 py-3 rounded-xl border border-gray-200 text-ink placeholder:text-muted-text bg-white focus:outline-none focus:border-gray-400';
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  async function onPasswordReset(e) {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    if (!email.trim()) {
      setStatus({ type: 'error', text: 'Please enter your email address.' });
      return;
    }

    try {
      setSending(true);
      const res = await fetch('/api/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({ type: 'error', text: data.message });
        return;
      }
      setStatus({ type: 'success', text: data.message });
      setEmail('');
    } catch {
      setStatus({ type: 'error', text: 'Could not connect to the server.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className='flex flex-col py-6 lg:py-10 px-6 lg:px-8 bg-butter  gap-2  rounded-xl relative'>
      <div className='flex flex-col gap-10'>
        <h1>Forgot password?</h1>
        <p>Enter your accunt email and we will send you a temporary one.</p>
      </div>
      <form
        className='flex md:flex-col lg:flex-row gap-2'
        onSubmit={onPasswordReset}>
        <input
          id='email'
          type='email'
          placeholder='my@email.com'
          className={inputClasses}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button
          type='submit'
          style='success'
          text='Send password'
          disable={sending}
        />
      </form>
      {status.text && (
        <p
          className={
            status.type === 'error' ? 'text-red-500' : 'text-green-700'
          }>
          {status.text}
        </p>
      )}
      <Link
        to='/sign-in'
        className='label hover:underline'>
        Back to sign in
      </Link>
    </div>
  );
}

export default ForgotPassword;
