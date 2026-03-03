export default function Navbar() {
  return (
    <nav className="luxe-nav">
      <div className="nav-container">
        <div className="nav-logo">LUXE<span className="gold-dot">.</span>DRESS</div>
        
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#collection">Collections</a></li>
          <li><a href="#shop">Shop</a></li>
          <li><a href="#bridal">Bridal</a></li>
        </ul>

        <div className="nav-actions">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn">👜 <span className="cart-count">0</span></button>
          <button className="login-btn">LOG IN</button>
        </div>
      </div>

      <style jsx>{`
        .luxe-nav {
          position: fixed;
          top: 0; left: 0; width: 100%;
          height: 80px;
          background: rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          z-index: 1000;
          display: flex; align-items: center;
        }
        .nav-container {
          width: 90%; max-width: 1400px; margin: 0 auto;
          display: flex; justify-content: space-between; align-items: center;
        }
        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem; letter-spacing: 3px; color: #fff; font-weight: 700;
        }
        .gold-dot { color: #c5a059; }
        .nav-links { display: flex; list-style: none; gap: 40px; }
        .nav-links a {
          text-decoration: none; color: #ccc; font-size: 11px;
          letter-spacing: 2px; text-transform: uppercase; font-weight: 600;
          transition: 0.3s;
        }
        .nav-links a:hover { color: #c5a059; }
        .nav-actions { display: flex; align-items: center; gap: 20px; }
        .icon-btn { background: none; border: none; color: #fff; cursor: pointer; font-size: 18px; position: relative; }
        .cart-count {
          position: absolute; top: -5px; right: -8px;
          background: #c5a059; color: #000; font-size: 9px;
          width: 15px; height: 15px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; font-weight: 800;
        }
        .login-btn {
          background: transparent; border: 1px solid #c5a059; color: #c5a059;
          padding: 8px 20px; border-radius: 8px; font-size: 10px; font-weight: 700;
          cursor: pointer; transition: 0.3s;
        }
        .login-btn:hover { background: #c5a059; color: #000; }
      `}</style>
    </nav>
  );
}