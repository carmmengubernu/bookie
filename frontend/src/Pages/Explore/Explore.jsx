import React from 'react';
import IntroText from '../../components/IntroText/IntroText';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterChip from '../../components/Filter/FilterChip/FilterChip';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import Pagination from '../../components/Pagination/Pagination';
import { useSearchParams } from 'react-router-dom';
import { mockRecipes } from '../../mock-data/recipes';

function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('search') ?? '';

  const handleSearch = (term) => {
    if (term) setSearchParams({ search: term });
    else setSearchParams({});
  };

  const normalizedQuery = query.trim().toLowerCase();

  const results = normalizedQuery
    ? mockRecipes.filter((r) =>
        [r.recipeTitle, ...r.recipeCategories]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : mockRecipes;

  const categories = [
    { label: 'All recipes', value: '' },
    { label: 'Breakfast', value: 'breakfast' },
    { label: 'Dinner', value: 'dinner' },
    { label: 'Baking', value: 'baking' },
    { label: 'Vegetarian', value: 'vegetarian' },
  ];

  return (
    <>
      <IntroText
        pretitle={'the recipe collection'}
        title={'Find something delicious'}
        subtitle={'Fresh ideas for every craving, season and kind of day.'}
      />
      <div className='flex flex-col gap-6 bg-surface p-6 rounded-xl'>
        <SearchBar
          onSearch={handleSearch}
          initialValue={query}
          label={'Search recipes'}
          placeholder={'Recipe name'}
          buttonText={'Search'}
        />

        <div className='flex flex-wrap gap-2'>
          {categories.map((cat) => (
            <FilterChip
              key={cat.label}
              label={cat.label}
              link={cat.value ? `/explore?search=${cat.value}` : '/explore'}
              isSelected={normalizedQuery === cat.value}
            />
          ))}
        </div>
      </div>
      {normalizedQuery && (
        <p className='text-muted-text'>
          {results.length} result{results.length !== 1 && 's'} for “{query}”
        </p>
      )}
      {results.length === 0 ? (
        <p>No recipes found. Try another search.</p>
      ) : (
        <>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 pagination'>
            {results.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                {...recipe}
                recipeUrl={`/recipe/${recipe.id}`}
              />
            ))}
          </div>
          <Pagination />
        </>
      )}
    </>
  );
}

export default Explore;
