export default function CollectionGrid() {
  return (
    <section className="homepage-collections">
      {/* Main Feature with Glass Info Box */}
      <div className="main-feature" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1539008835657-9e8e9680ec0a?w=1200)'}}>
        <div className="feature-overlay"></div>
        <div className="feature-info glass-box">
          <small className="glow-tag">COUTURE 2026</small>
          <h2>The Ethereal <br/> <span className="gold-text">Gown Series</span></h2>
          <p>Hand-stitched masterpieces for your most unforgettable moments.</p>
          <button className="luxe-button">VIEW LOOKBOOK</button>
        </div>
      </div>

      <div className="sub-features">
        {/* Evening Wear Box with Glass Overlay */}
        <div className="side-box" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800)'}}>
          <div className="box-overlay"></div>
          <div className="glass-content">
            <h3>Evening Wear</h3>
            <a href="#!" className="discover-link">Explore Styles</a>
          </div>
        </div>
        
        {/* Bridal Box with Glass Overlay */}
        <div className="side-box" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=800)'}}>
          <div className="box-overlay"></div>
          <div className="glass-content">
            <h3>Couture Bridal</h3>
            <a href="#!" className="discover-link">Book Consultation</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .homepage-collections { 
          display: grid; 
          grid-template-columns: 1.5fr 1fr; 
          min-height: 90vh; 
          gap: 25px; 
          padding: 60px 5%; 
          /* Ginawang Deep Black ang background */
          background: #0a0a0a; 
          position: relative;
        }

        /* Main Feature Styling */
        .main-feature { 
          position: relative; 
          background-size: cover; 
          background-position: center 20%; 
          display: flex; 
          align-items: flex-end; 
          padding: 60px; 
          border-radius: 40px; 
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0,0,0,0.8);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .feature-overlay {
          position: absolute;
          inset: 0;
          /* Mas dark na gradient para sa black theme */
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%);
        }

        /* Glassmorphism Box for Main Feature */
        .glass-box {
          position: relative;
          z-index: 2;
          padding: 50px;
          background: rgba(255, 255, 255, 0.03); /* Mas manipis na white para sa black bg */
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 30px;
          max-width: 500px;
        }

        .glow-tag { 
          letter-spacing: 5px; 
          font-size: 10px; 
          color: #c5a059; 
          font-weight: 800;
          margin-bottom: 20px; 
          display: block; 
        }

        .feature-info h2 { 
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 55px); 
          line-height: 1.1; 
          margin-bottom: 20px; 
          color: #fff;
        }

        .gold-text { color: #c5a059; font-style: italic; }

        .feature-info p { 
          color: rgba(255, 255, 255, 0.6);
          font-weight: 300; 
          margin-bottom: 35px; 
          line-height: 1.6;
        }

        /* Sub Features Styling */
        .sub-features { display: grid; grid-template-rows: 1fr 1fr; gap: 25px; }

        .side-box { 
          position: relative; 
          background-size: cover; 
          background-position: center; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          border-radius: 30px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .box-overlay { 
          position: absolute; 
          inset: 0; 
          background: rgba(0,0,0,0.4); /* Mas dark para mas visible ang glass */
          transition: 0.5s; 
        }

        /* Glass Cards for Sub Features */
        .glass-content {
          position: relative;
          z-index: 1;
          padding: 30px 50px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          text-align: center;
        }

        .glass-content h3 { 
          font-family: 'Playfair Display', serif;
          font-size: 26px; 
          color: #fff;
          margin-bottom: 12px; 
        }

        .discover-link { 
          color: #c5a059; 
          font-size: 10px; 
          letter-spacing: 3px; 
          text-transform: uppercase; 
          font-weight: 800; 
          text-decoration: none; 
          border-bottom: 1px solid rgba(197, 160, 89, 0.3);
          padding-bottom: 4px;
        }

        .luxe-button { 
          background: #c5a059; 
          color: #000; 
          border: none; 
          padding: 16px 45px; 
          border-radius: 12px;
          font-size: 11px; 
          letter-spacing: 3px; 
          font-weight: 800; 
          cursor: pointer;
          transition: 0.4s;
        }

        .luxe-button:hover { 
          background: #fff; 
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) { 
          .homepage-collections { grid-template-columns: 1fr; height: auto; }
          .main-feature { height: 550px; }
          .side-box { height: 400px; }
        }
      `}</style>
    </section>
  );
}