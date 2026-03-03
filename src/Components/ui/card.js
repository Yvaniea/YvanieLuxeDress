import './card.css';

export default function Card({ dress }) {
  return (
    <div className="glass-card">
      <div className="badge-new">New Arrival</div>
      <div className="image-box">
        <img src={dress.image} alt={dress.name} loading="lazy" />
      </div>
      <div className="item-info">
        <span className="brand-tag">{dress.brand}</span>
        <h3 className="dress-name">{dress.name}</h3>
        <p className="dress-price">₱{dress.price}</p>
      </div>
      <button className="add-cart-btn">ADD TO BAG</button>
    </div>
  );
}