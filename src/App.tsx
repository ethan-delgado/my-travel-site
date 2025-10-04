import React from 'react';
import HeroMap from './components/HeroMap';
import AboutSection from './components/AboutSection';
import TravelStories from './components/TravelStories';
import Footer from './components/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div>
      <HeroMap />
      <AboutSection />
      <TravelStories />
      <Footer />
    </div>
  );
};

export default App;