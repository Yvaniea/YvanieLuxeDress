import Navbar from './Components/navbar_section';
import Hero from './Components/hero';
import CollectionGrid from './Components/collection_grid';
import CardList from './Components/cardlist';
import DealOfTheWeek from './Components/deal_of_the_week';
import Footer from './Components/footer';

export default function LuxeDressesPage() {
  return (
    <main className="luxe-app">
      {/* Import Google Fonts for Luxury Feel */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;700&display=swap');
        
        body {
          margin: 0;
          padding: 0;
          background-color: #0a0a0a;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <Navbar />
      <Hero />
      <CollectionGrid />
      
      <div id="shop" className="section-divider">
         <span className="divider-tag">— NEW ARRIVALS</span>
         <h2 className="divider-title">The Silk & Satin Series</h2>
      </div>
      
      <CardList />
      <DealOfTheWeek />
      <Footer />

      <style jsx>{`
        .luxe-app { overflow-x: hidden; }
        .section-divider {
          text-align: center;
          padding: 80px 0 40px;
          background: #0a0a0a;
        }
        .divider-tag { color: #c5a059; letter-spacing: 5px; font-size: 10px; font-weight: 700; }
        .divider-title { 
          font-family: 'Playfair Display', serif; 
          font-size: 2.5rem; 
          margin-top: 10px;
        }
      `}</style>
    </main>
  );
}