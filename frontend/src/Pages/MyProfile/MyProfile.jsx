import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SignIn from '../SignIn/SignIn';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import PersonalDetails from '../../components/PersonalDetails/PersonalDetails';
import Button from '../../components/Button/Button';
import { useAuth } from '../../context/AuthContext';

function MyProfile() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const firstName = user.userInfo?.full_name?.split(' ')[0];

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    about_you: '',
    location: '',
    password: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user.userInfo) {
      setForm({
        full_name: user.userInfo.full_name ?? '',
        email: user.userInfo.email ?? '',
        about_you: user.userInfo.about_you ?? '',
        location: user.userInfo.location ?? '',
        password: '',
      });
    }
  }, [user.userInfo]);

  const onLogOut = () => {
    logout();
    navigate('/sign-in');
  };

  const onSaveChanges = async () => {
    setStatus({ type: '', text: '' });

    if (!form.full_name.trim() || !form.location.trim()) {
      setStatus({ type: 'error', text: 'Name and location are required.' });
      return;
    }
    if (form.password && form.password.length < 8) {
      setStatus({
        type: 'error',
        text: 'Password must have at least 8 characters.',
      });
      return;
    }

    const { password, ...rest } = form;
    const payload = password ? { ...rest, password } : rest;

    try {
      setSaving(true);
      await updateUser(payload);
      setStatus({ type: 'success', text: 'Your changes were saved.' });
      setForm((prev) => ({ ...prev, password: '' }));
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className='min-h-full bg-canvas flex flex-col justify-between px-6 py-10 md:px-12'>
      <div className='w-full max-w-[1128px] mx-auto flex flex-col gap-8'>
        <div>
          <h1>Hello, {firstName}.</h1>
          <p className='text-muted-text'>
            A little about you and the way you like to cook.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 items-start'>
          <div className='lg:col-span-1 flex flex-col gap-6'>
            <ProfileCard />
            <div className='bg-green-subtle rounded-2xl p-6 flex justify-between items-center gap-2'>
              <h2>1</h2>
              <span className='caption text-muted-text'>recipe shared</span>
            </div>
          </div>

          <form
            className='lg:col-span-2 flex flex-col gap-6'
            onSubmit={(e) => e.preventDefault()}>
            <PersonalDetails
              form={form}
              setForm={setForm}
            />

            {status.text && (
              <p
                className={
                  status.type === 'error' ? 'text-red-500' : 'text-green-600'
                }>
                {status.text}
              </p>
            )}

            <div className='flex flex-wrap items-center gap-3 pt-1'>
              <Button
                type='button'
                style='default'
                text={saving ? 'Saving...' : 'Save changes'}
                onClick={onSaveChanges}
              />
              <Button
                type='button'
                style='secondary'
                text='Log out'
                onClick={onLogOut}
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
