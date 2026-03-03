import React from 'react';

export default function Hero() {
  return (
    <div className="hero-container">
      {/* Background Image: Centered Focus */}
      <div className="hero-bg"></div>
      
      {/* Spotlight Overlay: Dark on edges, clearer in the middle */}
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="glass-info-card">
          <span className="hero-tag">ESTABLISHED 2026</span>
          <h1 className="hero-title">
            The Art of <br />
            <span className="gold-text">Haute Couture</span>
          </h1>
          <p className="hero-subtitle">
            Where architectural silhouettes meet the world's finest silks. 
            Discover a collection designed for the modern muse.
          </p>
          
          <div className="hero-btns">
            <button className="btn-primary">SHOP THE COLLECTION</button>
            <button className="btn-secondary">BOOK A FITTING</button>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="scroll-down">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>SCROLL TO EXPLORE</span>
      </div>

      <style jsx>{`
        .hero-container {
          position: relative;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center; /* Centered content */
          padding: 0 20px;
          overflow: hidden;
          background: #050505; /* Black base para walang puti */
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          /* High-end luxury gown image */
          background-image: url('https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=2000');
          background-size: cover;
          background-position: center; /* Eto ang nag-center sa image */
          z-index: 1;
          opacity: 0.9;
          transform: scale(1.05);
          animation: slowZoom 20s infinite alternate;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          /* Radial gradient para magmukhang spotlight ang gitna */
          background: radial-gradient(
            circle at center, 
            rgba(5, 5, 5, 0.1) 0%, 
            rgba(5, 5, 5, 0.6) 50%, 
            rgba(5, 5, 5, 0.9) 100%
          );
          z-index: 2;
        }

        .hero-content {
          position: relative;
          z-index: 3;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .glass-info-card {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(25px) saturate(140%);
          -webkit-backdrop-filter: blur(25px) saturate(140%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 60px 40px;
          border-radius: 40px;
          max-width: 600px;
          text-align: center;
          box-shadow: 0 40px 100px rgba(0,0,0,0.6);
        }

        .hero-tag {
          font-size: 10px;
          letter-spacing: 6px;
          color: #c5a059;
          font-weight: 800;
          display: block;
          margin-bottom: 25px;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          line-height: 1.1;
          color: #fff;
          margin-bottom: 25px;
        }

        .gold-text { 
          color: #c5a059; 
          font-style: italic; 
          font-weight: 400; 
        }

        .hero-subtitle {
          font-size: 16px;
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.7);
          margin: 0 auto 40px auto;
          max-width: 480px;
          font-weight: 300;
        }

        .hero-btns { 
          display: flex; 
          gap: 20px; 
          justify-content: center; 
        }

        .btn-primary {
          background: #c5a059;
          color: #000;
          border: none;
          padding: 18px 35px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          border-radius: 12px;
          cursor: pointer;
          transition: 0.4s;
        }

        .btn-primary:hover {
          background: #fff;
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(197, 160, 89, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.3);
          padding: 18px 35px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          border-radius: 12px;
          cursor: pointer;
          transition: 0.4s;
        }

        .btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          border-color: #fff;
        }

        .scroll-down {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: rgba(255, 255, 255, 0.4);
          font-size: 9px;
          letter-spacing: 4px;
          z-index: 10;
        }

        .mouse {
          width: 22px;
          height: 38px;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }

        .wheel {
          width: 2px;
          height: 6px;
          background: #c5a059;
          border-radius: 2px;
          animation: scrollWheel 1.5s infinite;
        }

        @keyframes slowZoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }

        @keyframes scrollWheel {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(12px); }
        }

        @media (max-width: 800px) {
          .glass-info-card { padding: 40px 20px; }
          .hero-btns { flex-direction: column; width: 100%; }
          .btn-primary, .btn-secondary { width: 100%; }
        }
      `}</style>
    </div>
  );
}