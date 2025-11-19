import React from 'react';
import Header from './components/Main';
import Categories from './components/Categories';
import Card from './components/Card';
import Hits from './components/Hits';
import Discounts from './components/Discount';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="w-full min-h-screen bg-gray-50 font-sans">
      <Header />
      <Categories />
      <Card />
      <Hits />
      <Discounts />
      <Footer />
    </div>
  );
}
