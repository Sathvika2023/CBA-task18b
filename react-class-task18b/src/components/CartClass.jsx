import React, { Component } from "react";
import "./Cart.css";

class CartClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      quantity: 0
    };
  }

  increment = () => {
    this.setState({ quantity: this.state.quantity + 1 });
  };

  decrement = () => {
    if (this.state.quantity > 0) {
      this.setState({ quantity: this.state.quantity - 1 });
    }
  };

  reset = () => {
    this.setState({ quantity: 0 });
  };

  render() {
    return (
      <div className="cart-container">
        <h2>Class Cart (State)</h2>
        <div className="quantity">{this.state.quantity}</div>

        <div className="btn-group">
          <button className="increment" onClick={this.increment}>+</button>
          <button className="decrement" onClick={this.decrement}>-</button>
          <button className="reset" onClick={this.reset}>Reset</button>
        </div>
      </div>
    );
  }
}

export default CartClass;
