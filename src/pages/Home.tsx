import React from 'react';
import Hero from '../components/Hero';
import FeaturedProperties from '../components/FeaturedProperties';
import ServicesSection from '../components/ServicesSection';
import AboutSection from '../components/AboutSection';
import TestimonialsSection from '../components/TestimonialsSection';
import NewsSection from '../components/NewsSection';
import CTASection from '../components/CTASection';

const Home: React.FC = () => {
  return (
    <div className="home">
      <Hero />
      <FeaturedProperties />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <NewsSection />
      <CTASection />
    </div>
  );
};

export default Home;