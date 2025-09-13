import React from "react";

export default function Cart({ cart, removeFromCart }) {
  return (
    <div className="cart">
      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.name} - 💲{item.price}
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <h3>
        Total: 💲{cart.reduce((sum, item) => sum + item.price, 0)}
      </h3>
    </div>
  );
}
