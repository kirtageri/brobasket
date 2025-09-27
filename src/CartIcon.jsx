import React from 'react';
import { useNavigate } from 'react-router-dom';
import './assets/styles.css';

export function CartIcon({ count }) {
  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate('/userCartPage');
  };

  return (
    <div className="cart-icon" onClick={handleCartClick}>
      <svg
        xmlns="vite.svg"
        viewBox="0 0 24 24"
        className="cart-icon-svg"
      >
        <path d="M3 18H2v-2h1V5h18v11h-1v-2h1V4H3zM15 3h6v2h-6V3zm-2 2h-6v2h6V5zm-2 2h-6v2h6V7zm-2 2h-6v2h6V9zm-2 2h-6v2h6v-2zm-2 2h-6v2h6v-2zM15 11h6v2h-6v-2zM15 13h6v2h-6v-2zM15 15h6v2h-6v-2zM15 17h6v2h-6v-2zM15 19h6v2h-6v-2zM15 21h6v2h-6v-2z" />
      </svg>
      <span className="cart-badge">{count}</span>
    </div>
  );
}

export default CartIcon;