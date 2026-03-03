import React, { useState, useEffect } from 'react';

export default function DealOfTheWeek() {
  const [timeLeft, setTimeLeft] = useState({ hrs: 12, mins: 45, secs: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hrs, mins, secs } = prev;
        if (secs > 0) secs--;
        else {
          secs = 59;
          if (mins > 0) mins--;
          else {
            mins = 59;
            if (hrs > 0) hrs--;
          }
        }
        return { hrs, mins, secs };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => num.toString().padStart(2, '0');

  return (
    <section className="deal-glass-section">
      {/* Dynamic Background matching the theme */}
      <div className="luxury-bg"></div>
      <div className="luxury-overlay"></div>

      <div className="container">
        <div className="deal-wrapper glass-effect">
          <div className="floating-badge">30% OFF</div>
          
          {/* Left Side: Dress Spotlight Content */}
          <div className="deal-text-side">
            <span className="deal-tag">— EXCLUSIVE COUTURE</span>
            <h2 className="deal-title">
              Midnight Silk <br /> 
              <span className="italic-accent">Mermaid Gown</span>
            </h2>
            <p className="deal-desc">
              An architectural masterpiece in pure heavy silk. Designed to contour 
              the silhouette with effortless grace and high-fashion drama.
            </p>

            <div className="deal-timer">
              <div className="t-item">
                <span className="t-num">{formatNumber(timeLeft.hrs)}</span>
                <span className="t-unit">HRS</span>
              </div>
              <span className="t-sep">:</span>
              <div className="t-item">
                <span className="t-num">{formatNumber(timeLeft.mins)}</span>
                <span className="t-unit">MINS</span>
              </div>
              <span className="t-sep">:</span>
              <div className="t-item">
                <span className="t-num">{formatNumber(timeLeft.secs)}</span>
                <span className="t-unit">SECS</span>
              </div>
            </div>

            <button className="deal-action-btn">SECURE THIS PIECE</button>
          </div>

          {/* Right Side: Dress Image Side */}
          <div className="deal-image-side">
            <div className="image-frame">
              <img 
                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800" 
                alt="Midnight Silk Gown" 
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .deal-glass-section {
          position: relative;
          padding: 120px 0;
          min-height: 70vh;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        .luxury-bg {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1509048191080-d2984bad6ad5?q=80&w=1600');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          z-index: -2;
        }

        .luxury-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.95) 100%);
          z-index: -1;
        }

        .container { max-width: 1100px; margin: 0 auto; padding: 0 20px; width: 100%; }

        .glass-effect {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 40px;
          box-shadow: 0 40px 100px rgba(0,0,0,0.6);
        }

        .deal-wrapper {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          padding: 80px;
          position: relative;
        }

        .deal-tag {
          font-size: 10px;
          letter-spacing: 6px;
          color: #c5a059;
          font-weight: 700;
          margin-bottom: 20px;
          display: block;
        }

        .deal-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 5vw, 3.8rem);
          line-height: 1.1;
          color: #fff;
          margin-bottom: 25px;
        }

        .italic-accent {
          font-style: italic;
          color: #c5a059;
          font-weight: 400;
        }

        .deal-desc {
          font-size: 15px;
          color: #aaa;
          line-height: 1.8;
          margin-bottom: 45px;
          max-width: 450px;
          font-weight: 300;
        }

        .deal-timer {
          display: flex;
          align-items: center;
          gap: 25px;
          margin-bottom: 50px;
        }

        .t-num {
          font-size: 38px;
          font-family: 'Playfair Display', serif;
          color: #fff;
          font-weight: bold;
        }

        .t-unit {
          font-size: 9px;
          letter-spacing: 3px;
          color: #c5a059;
          display: block;
          margin-top: 5px;
        }

        .t-sep { color: rgba(197, 160, 89, 0.3); font-size: 30px; margin-bottom: 20px; }

        .deal-action-btn {
          background: #c5a059;
          color: #000;
          border: none;
          padding: 20px 50px;
          font-size: 11px;
          letter-spacing: 4px;
          font-weight: 900;
          border-radius: 15px;
          cursor: pointer;
          transition: 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .deal-action-btn:hover {
          background: #fff;
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(197, 160, 89, 0.4);
        }

        .image-frame {
          width: 100%;
          aspect-ratio: 3 / 4; /* Better for showing full gowns */
          overflow: hidden;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .image-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 1.2s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .deal-wrapper:hover .image-frame img { transform: scale(1.08); }

        .floating-badge {
          position: absolute;
          top: -25px;
          right: 60px;
          background: #c5a059;
          color: #000;
          padding: 25px 20px;
          font-size: 13px;
          font-weight: 900;
          border-radius: 0 0 15px 15px;
          box-shadow: 0 15px 30px rgba(0,0,0,0.4);
          z-index: 5;
        }

        @media (max-width: 900px) {
          .deal-wrapper { grid-template-columns: 1fr; text-align: center; padding: 50px 30px; }
          .deal-image-side { order: 1; display: flex; justify-content: center; margin-bottom: 40px; }
          .deal-text-side { order: 2; }
          .deal-timer { justify-content: center; }
          .deal-desc { margin: 0 auto 40px; }
          .image-frame { max-width: 400px; }
        }
      `}</style>
    </section>
  );
}