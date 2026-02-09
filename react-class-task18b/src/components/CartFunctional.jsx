import React, { useState } from "react";
import "./Cart.css";

const CartFunctional = () => {
  const [quantity, setQuantity] = useState(0);

  const increment = () => {
    setQuantity(quantity + 1);
  };

  const decrement = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  const reset = () => {
    setQuantity(0);
  };

  return (
    <div className="cart-container">
      <h2>Functional Cart (useState)</h2>
      <div className="quantity">{quantity}</div>

      <div className="btn-group">
        <button className="increment" onClick={increment}>+</button>
        <button className="decrement" onClick={decrement}>-</button>
        <button className="reset" onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default CartFunctional;
