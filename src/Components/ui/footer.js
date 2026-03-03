export default function Footer() {
  return (
    <footer className="luxe-footer">
      <div className="footer-glow"></div>
      
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-card brand-card">
            <h2 className="logo-text">LUXE<span className="gold-dot">.</span>DRESS</h2>
            <p className="brand-mission">
              Redefining elegance through architectural silhouettes and 
              hand-stitched craftsmanship since 2026.
            </p>
            <div className="social-links">
              {/* Pinalitan ang # ng #! para mawala ang ESLint warning */}
              <a href="#!" className="social-icon">IG</a>
              <a href="#!" className="social-icon">FB</a>
              <a href="#!" className="social-icon">PIN</a>
            </div>
          </div>

          <div className="footer-links">
            <h3>COLLECTIONS</h3>
            <ul>
              <li><a href="#!" className="f-link">Evening Gowns</a></li>
              <li><a href="#!" className="f-link">Bridal Couture</a></li>
              <li><a href="#!" className="f-link">Cocktail Series</a></li>
              <li><a href="#!" className="f-link">Ready-to-Wear</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>CLIENT CARE</h3>
            <ul>
              <li><a href="#!" className="f-link">Book a Fitting</a></li>
              <li><a href="#!" className="f-link">Size Guide</a></li>
              <li><a href="#!" className="f-link">Shipping & Returns</a></li>
              <li><a href="#!" className="f-link">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-card newsletter-card">
            <h3>JOIN THE CLUB</h3>
            <p>Get early access to new drops and private gala invites.</p>
            <div className="input-group">
              <input type="email" placeholder="Your email address" aria-label="Email for newsletter" />
              <button className="join-btn" type="button">JOIN</button>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 LUXE DRESS COUTURE. ALL RIGHTS RESERVED.</p>
          <div className="legal-links">
            <a href="#!" className="f-link">Privacy Policy</a>
            <a href="#!" className="f-link">Terms of Service</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .luxe-footer {
          position: relative;
          padding: 100px 0 40px;
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          margin-top: 120px;
          color: #fff;
        }

        .footer-glow {
          position: absolute;
          top: -150px;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 300px;
          background: radial-gradient(circle, rgba(197, 160, 89, 0.08) 0%, transparent 70%);
          z-index: -1;
        }

        .container { max-width: 1300px; margin: 0 auto; padding: 0 30px; }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 0.7fr 0.7fr 1.2fr;
          gap: 40px;
          margin-bottom: 80px;
        }

        .footer-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 40px;
          border-radius: 30px;
        }

        .logo-text { font-family: 'Playfair Display', serif; font-size: 1.8rem; letter-spacing: 4px; }
        .gold-dot { color: #c5a059; }

        .brand-mission { color: #aaa; font-size: 14px; line-height: 1.8; margin: 25px 0; }

        .social-links { display: flex; gap: 15px; }
        .social-icon {
          width: 40px; height: 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: 800; color: #fff;
          text-decoration: none; transition: 0.4s;
        }
        .social-icon:hover { background: #c5a059; color: #000; transform: translateY(-5px); }

        .footer-links h3, .footer-card h3 {
          font-size: 11px; letter-spacing: 5px; color: #c5a059;
          margin-bottom: 30px; font-weight: 800;
        }

        .footer-links ul { list-style: none; padding: 0; }
        .footer-links li { margin-bottom: 18px; }
        
        .f-link {
          text-decoration: none; color: #888;
          font-size: 14px; transition: 0.3s;
        }
        .f-link:hover { color: #fff; padding-left: 5px; }

        .input-group {
          display: flex;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 6px;
        }

        .input-group input {
          background: transparent; border: none; padding: 12px;
          color: #fff; flex: 1; outline: none;
        }

        .join-btn {
          background: #c5a059; color: #000; border: none;
          padding: 0 20px; border-radius: 10px; font-weight: 800;
          cursor: pointer;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 40px;
          display: flex; justify-content: space-between;
          color: #666; font-size: 10px; letter-spacing: 2px;
        }

        .legal-links { display: flex; gap: 40px; }

        @media (max-width: 1100px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 650px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
}