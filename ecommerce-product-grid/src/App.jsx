import React, { useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";

const initialProducts = [
  { id: 1, name: "Wireless Headphones", price: 120, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Smart Watch", price: 200, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Bluetooth Speaker", price: 80, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Gaming Mouse", price: 60, image: "https://via.placeholder.com/150" }
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="app-container">
      <h1>🛍️ E-commerce Product Grid</h1>
      <div className="grid">
        {initialProducts.map(product => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
}
