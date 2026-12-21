import React, { useState, useEffect } from 'react';
import Button from '../Button/Button';

function SearchBar({
  label,
  placeholder,
  buttonText,
  onSearch,
  initialValue = '',
}) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(value.trim());
  };

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <form
      onSubmit={handleSubmit}
      className='flex flex-col  gap-2'>
      {label && (
        <label
          htmlFor='SearchBar'
          className='label'>
          {label}
        </label>
      )}
      <div className='flex flex-col  gap-2  lg:flex-row lg:gap-4 '>
        <input
          id='SearchBar'
          name='SearchBar'
          type='text'
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder || 'Search'}
          className=' p-3 bg-surface border border-border rounded-lg w-full'
        />
        <Button
          type='submit'
          style='default'
          text={buttonText || 'Search'}
        />
      </div>
    </form>
  );
}

export default SearchBar;
