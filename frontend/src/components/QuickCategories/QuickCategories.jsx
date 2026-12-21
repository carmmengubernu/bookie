import React from 'react';
import IntroText from '../IntroText/IntroText';
import { Link } from 'react-router-dom';
import FilterChip from '../Filter/FilterChip/FilterChip';

function QuickCategories() {
  const categories = [
    { label: 'All recipes', value: '' },
    { label: 'Breakfast', value: 'breakfast' },
    { label: 'Dinner', value: 'dinner' },
    { label: 'Baking', value: 'baking' },
    { label: 'Vegetarian', value: 'vegetarian' },
  ];

  return (
    <div className='flex flex-col gap-8'>
      <IntroText title={'Follow your cravings'} />
      <div className='flex flex-wrap gap-2'>
        {categories.map((cat) => (
          <FilterChip
            key={cat.label}
            label={cat.label}
            link={`/explore?search=${cat.value}`}
          />
        ))}
      </div>
    </div>
  );
}

export default QuickCategories;
