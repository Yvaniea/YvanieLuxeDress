import React from 'react';
import './App.css';

// Kailangang dumaan sa App -> Main -> HomePage -> Components
import NavbarSection from './App/Main/HomePage/Components/navbar_section';
import Hero from './App/Main/HomePage/Components/hero';
import CollectionGrid from './App/Main/HomePage/Components/CollectionGrid';
import CardList from './App/Main/HomePage/Components/cardlist';
import DealOfTheWeek from './App/Main/HomePage/Components/deal_of_the_week';

// Ang Footer ay nasa loob pa ng 'ui' folder
import Footer from './Components/ui/footer';

function App() {
  return (
    <div className="App">
      <NavbarSection />
      <main>
        <Hero />
        <CollectionGrid />
        <CardList />
        <DealOfTheWeek />
      </main>
      <Footer />
    </div>
  );
}

export default App;