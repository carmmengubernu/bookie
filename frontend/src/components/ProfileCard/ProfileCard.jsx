import React from 'react';
import { useAuth } from '../../context/AuthContext';

function ProfileCard() {
  const { user } = useAuth();
  const initials = user.userInfo?.full_name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  const yearJoined = new Date(user.userInfo?.createdAt).getFullYear();

  return (
    <div className='w-full bg-white border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col gap-5'>
      <div className='w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center'>
        <span className='font-heading text-2xl text-button-default'>
          {initials}
        </span>
      </div>

      <div className='flex flex-col gap-6'>
        <h2>{user.userInfo?.full_name}</h2>
        <p className='body text-muted-text'>{user.userInfo?.location}</p>
        <span className='caption text-muted-text'>
          Cooking with Bookie since {yearJoined}
        </span>
      </div>
    </div>
  );
}

export default ProfileCard;
