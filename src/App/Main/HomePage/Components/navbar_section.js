import React, { useState, useEffect } from 'react';

export default function NavbarSection() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-section ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Left Side: Navigation Links */}
        <nav className="nav-side">
          <ul className="nav-menu">
            <li><a href="#collections" className="hover-underline">COLLECTIONS</a></li>
            <li><a href="#atelier" className="hover-underline">THE ATELIER</a></li>
          </ul>
        </nav>

        {/* Center: Branding - Yvanie Luxe Dress */}
        <div className="nav-logo">
          <h1 className="brand-name">
            YVANIE<span className="dot">.</span>LUXE<span className="brand-sub">DRESS</span>
          </h1>
          <div className="brand-divider">
            <span className="line"></span>
            <p className="tagline">COUTURE HOUSE</p>
            <span className="line"></span>
          </div>
        </div>

        {/* Right Side: Actions */}
        <div className="nav-side nav-actions">
          <ul className="nav-menu">
            <li><a href="#search">SEARCH</a></li>
            <li><a href="#cart" className="bag-link">BAG <span className="bag-count">(0)</span></a></li>
            <li className="client-login">
              <a href="#login" className="login-btn">CLIENT ACCESS</a>
            </li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .navbar-section {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 40px 0;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          background: transparent;
        }

        .navbar-section.scrolled {
          padding: 15px 0;
          background: rgba(5, 5, 5, 0.85); /* Black matching your App.css */
          backdrop-filter: blur(20px) saturate(160%);
          -webkit-backdrop-filter: blur(20px) saturate(160%);
          border-bottom: 1px solid rgba(197, 160, 89, 0.2); /* Subtle gold border */
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .nav-inner {
          max-width: 1600px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 5%;
        }

        .nav-side {
          display: flex;
          align-items: center;
        }

        .nav-actions {
          justify-content: flex-end;
        }

        .nav-menu {
          display: flex;
          list-style: none;
          gap: 40px;
          padding: 0;
          margin: 0;
        }

        .nav-menu li a {
          text-decoration: none;
          color: #fff;
          font-size: 11px;
          letter-spacing: 4px;
          font-weight: 600;
          text-transform: uppercase;
          transition: 0.4s;
          opacity: 0.7;
        }

        .nav-menu li a:hover {
          color: #c5a059;
          opacity: 1;
        }

        /* Maangas Hover Effect */
        .hover-underline {
          position: relative;
        }
        .hover-underline::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -5px;
          left: 0;
          background-color: #c5a059;
          transition: 0.3s;
        }
        .hover-underline:hover::after {
          width: 100%;
        }

        .client-login {
          border-left: 1px solid rgba(197, 160, 89, 0.3);
          padding-left: 40px;
        }

        .login-btn {
          border: 1px solid rgba(197, 160, 89, 0.5);
          padding: 10px 20px !important;
          border-radius: 4px;
          background: rgba(197, 160, 89, 0.05);
        }

        .login-btn:hover {
          background: #c5a059 !important;
          color: #000 !important;
        }

        /* Branding: Yvanie Luxe Dress */
        .nav-logo {
          text-align: center;
          padding: 0 40px;
        }

        .brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          letter-spacing: 8px;
          color: #fff;
          margin: 0;
          font-weight: 400;
          text-transform: uppercase;
        }

        .brand-sub {
          font-weight: 800;
          color: #c5a059; /* Gold for "DRESS" */
          margin-left: 5px;
        }

        .dot { color: #c5a059; }

        .brand-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-top: 5px;
        }

        .line {
          height: 1px;
          width: 20px;
          background: rgba(197, 160, 89, 0.4);
        }

        .tagline {
          font-size: 8px;
          letter-spacing: 5px;
          color: rgba(255,255,255,0.5);
          margin: 0;
          font-weight: 800;
          text-transform: uppercase;
        }

        .bag-count {
          color: #c5a059;
          font-weight: 800;
        }

        /* Mobile Viewports */
        @media (max-width: 1024px) {
          .nav-menu { display: none; }
          .nav-inner { grid-template-columns: 1fr; }
          .brand-name { font-size: 22px; letter-spacing: 4px; }
          .navbar-section { padding: 20px 0; }
        }
      `}</style>
    </header>
  );
}