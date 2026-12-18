import React from 'react';

import MyTabs from './MyTab';

const CardSlider = () => {
  return (
    <div className='section py-5 bg-white text-gray-800 mt-10'>
      <div className='max-w-7xl mx-auto px-4 '>
        <h2 className='text-3xl font-bold mb-4 '>Trending Products</h2>
        <MyTabs />
      </div>
    </div>
  );
};

export default CardSlider;
