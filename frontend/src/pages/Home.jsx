import React from 'react';
import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import QuizSection from '../components/QuizSection';

function Home({ user }) {
  return (
    <div>
      <HeroSection />
      <CategoriesSection />
      <QuizSection user={user} />
    </div>
  );
}

export default Home;
