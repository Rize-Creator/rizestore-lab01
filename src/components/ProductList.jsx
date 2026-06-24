import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart }) {
  return (
    <div className="container product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          name={product.name}
          description={product.description}
          category={product.category}
          price={`₱${product.price}`}
          rating={product.rating}
          onAddToCart={(quantity) => onAddToCart(product, quantity)}
        />
      ))}
    </div>
  );
}
