import React from 'react';
import { useNavigate } from 'react-router-dom';

import Hero from '../../components/Hero/Hero';
import SearchBar from '../../components/SearchBar/SearchBar';
import FeaturedGrid from '../../components/FeaturedGrid/FeaturedGrid';
import QuickCategories from '../../components/QuickCategories/QuickCategories';

function Home() {
  const navigate = useNavigate();

  const handleSearch = (term) => {
    navigate(term ? `/explore?search=${encodeURIComponent(term)}` : '/explore');
  };

  return (
    <>
      <Hero />
      <SearchBar
        label={'Find your next favorite'}
        placeholder={'Try “tomato”, “pasta” or “a quick dinner”'}
        buttonText={'Search Recipe'}
        onSearch={handleSearch}
      />
      <FeaturedGrid />
      <QuickCategories />
    </>
  );
}

export default Home;
