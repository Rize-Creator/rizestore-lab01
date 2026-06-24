import React, { useState } from "react";

function ProductCard({
  image,
  name,
  description,
  price,
  rating,
  category,
  onAddToCart,
}) {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(quantity);
  };

  return (
    <div className="card">
      <div className="image-box">
        <img src={image} alt={name} />
      </div>

      <div className="info">
        <p>
          <strong>Name:</strong> {name}
        </p>

        <p style={{ color: "#444" }}>{description}</p>

        <p>
          <strong>Category:</strong> {category}
        </p>

        <p>
          <strong>Price:</strong> {price}
        </p>

        <p>
          <strong>Rating:</strong> {rating}
        </p>
      </div>

      <div className="quantity-controls">
        <button
          onClick={decreaseQuantity}
          disabled={quantity === 0}
        >
          -
        </button>

        <span>{quantity}</span>

        <button onClick={increaseQuantity}>
          +
        </button>
      </div>

      <button
        className="add-btn"
        onClick={handleAddToCart}
        disabled={quantity === 0}
      >
        🛒 Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;