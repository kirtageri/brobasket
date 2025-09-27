import React from 'react';
import placeholderImg from './assets/placeholder.png';
import './assets/styles.css';

export default function ProductList({ products, onAddToCart }) {
  if (!products || products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.product_id} className="product-card">
          <img
            src={product.images && product.images.length > 0 ? product.images[0] : placeholderImg}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.target.src = placeholderImg; // fallback to local placeholder
            }}
          />
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <button onClick={() => onAddToCart(product.product_id)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
