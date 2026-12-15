import React from 'react';

const FALLBACK_SVG = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='400' height='220' viewBox='0 0 400 220'><rect width='400' height='220' fill='%23fdf6f5'/><path d='M60 140 L90 90 L260 90 L320 130 L350 140 L350 165 L50 165 Z' fill='%23d19c97'/></svg>";

export default function ProductCard({ toy, qty, updateQty, onSelectToy, onOrder }) {
  const stock = toy.stock !== undefined ? Number(toy.stock) : 20;

  return (
    <div className="toy-card">
      <div className="toy-img-box" onClick={() => onSelectToy(toy)} style={{ cursor: 'pointer' }}>
        <img src={toy.image} onError={(e) => { e.target.src = FALLBACK_SVG; }} alt={toy.name} />
      </div>
      <div className="toy-card-body">
        <h4 onClick={() => onSelectToy(toy)} style={{ cursor: 'pointer' }}>{toy.name}</h4>
        <div style={{ fontSize: '12.5px', fontWeight: '600', color: stock > 0 ? '#16a34a' : '#dc2626' }}>
          {stock > 0 ? `Available Stock: ${stock} pcs` : 'Out of Stock'}
        </div>
        <div className="price-tag">Rs.{Number(toy.price) * qty}</div>
        <div className="qty-controls">
          <button onClick={() => updateQty(toy.id, -1, stock)}>-</button>
          <span>{qty}</span>
          <button onClick={() => updateQty(toy.id, 1, stock)}>+</button>
        </div>
      </div>
      <button className="add-cart-btn" onClick={() => onOrder(toy)}>
        {stock > 0 ? 'Order Now' : 'Out of Stock'}
      </button>
    </div>
  );
}
