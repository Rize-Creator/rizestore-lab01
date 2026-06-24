import React from "react";

export default function Navbar({ storeName, logo, cartQuantity, onToggleCart, disabled }) {
  return (
    <header className="page-header navbar">
      <div className="brand">
        {logo ? (
          <img className="brand-logo" src={logo} alt={`${storeName} logo`} />
        ) : (
          <span className="brand-logo">😋</span>
        )}
        <h1>{storeName}</h1>
      </div>

      <div className="nav-actions">
        <button className="cart-toggle-btn" onClick={onToggleCart} disabled={disabled}>
          🛒 Cart {cartQuantity > 0 ? `(${cartQuantity})` : ""}
        </button>
      </div>
    </header>
  );
}
